import { createRequire } from 'node:module';
import { afterEach, describe, expect, it } from 'vitest';
import { filter, firstValueFrom, lastValueFrom, toArray } from 'rxjs';
import { createTrueNasClient } from '@/factory';
import { ClientClosedError, ConnectionLostError } from '@/errors/connection.errors';
import { TrueNasApiError } from '@/errors/api.errors';
import { JobState } from '@/types/job.type';
import type { TrueNasApiClient } from '@/client/truenas-api-client';
import type { TrueNasMessage } from '@/types/truenas-message.type';

/**
 * Calls whose socket goes away, against a real `ws` server and the client's
 * real sockets: the close has to be seen the way the browser's `WebSocket`
 * reports it, not as a mock scripts it.
 */

// `ws` ships no types and `@types/ws` drags in a second `@types/node`; this
// is the little of it the specs use.
interface ServerSocket {
  on(event: 'message', listener: (raw: Buffer) => void): void;
  send(data: string): void;
  terminate(): void;
}
interface Server {
  on(event: 'connection', listener: (socket: ServerSocket) => void): void;
  on(event: 'listening', listener: () => void): void;
  address(): { port: number };
  close(): void;
}
const { WebSocketServer } = createRequire(import.meta.url)('ws') as {
  WebSocketServer: new (options: { port: number }) => Server;
};

/** What the server does with a request: answer it, or `'drop'` the socket, or `'ignore'` it. */
type Handler = (request: TrueNasMessage, connection: number) => unknown;
const drop = Symbol('drop');
const ignore = Symbol('ignore');

const servers: Server[] = [];
const clients: TrueNasApiClient[] = [];

afterEach(() => {
  clients.splice(0).forEach(client => client.close());
  servers.splice(0).forEach(server => server.close());
});

/** A server answering `core.set_options` itself and every other request through `handle`. */
async function serve(handle: Handler): Promise<{ port: number; received: string[] }> {
  const received: string[] = [];
  const server = new WebSocketServer({ port: 0 });
  servers.push(server);
  let connections = 0;
  server.on('connection', socket => {
    const connection = connections++;
    socket.on('message', raw => {
      const request = JSON.parse(raw.toString()) as TrueNasMessage;
      received.push(String(request.method));
      const answer = request.method === 'core.set_options' ? null : handle(request, connection);
      if (answer === drop) return socket.terminate();
      if (answer === ignore) return;
      socket.send(JSON.stringify({ jsonrpc: '2.0', id: request.id, result: answer ?? null }));
    });
  });
  await new Promise<void>(resolve => server.on('listening', resolve));
  return { port: server.address().port, received };
}

async function connect(port: number): Promise<TrueNasApiClient> {
  const client = await createTrueNasClient({
    uuid: 'u',
    hostnames: [`127.0.0.1:${port}`],
    version: 'v25.10.0',
    protocol: 'http:',
    enabled: true,
    retryDelay: 50,
    maxRetry: 3,
  });
  clients.push(client);
  await firstValueFrom(client.connection.opened$.pipe(filter(Boolean)));
  return client;
}

/** Settles `promise` into what it did, or `'pending'` after `ms`. */
async function outcome<T>(promise: Promise<T>, ms = 2000): Promise<T | Error | 'pending'> {
  return Promise.race([
    promise.catch((error: Error) => error),
    new Promise<'pending'>(resolve => setTimeout(() => resolve('pending'), ms)),
  ]);
}

const authSuccess = {
  response_type: 'SUCCESS',
  user_info: { pw_name: 'root', attributes: { preferences: {} } },
};

describe('a call whose socket is lost', () => {
  it('fails with ConnectionLostError, not TrueNasApiError', async () => {
    const { port } = await serve((request, connection) =>
      request.method === 'system.info' && connection === 0 ? drop : 'info'
    );
    const client = await connect(port);

    const result = await outcome(firstValueFrom(client.api.call('system.info')));

    expect(result).toBeInstanceOf(ConnectionLostError);
    expect(result).not.toBeInstanceOf(ClientClosedError);
    expect(result).not.toBeInstanceOf(TrueNasApiError);
    expect((result as ConnectionLostError).method).toBe('system.info');
  });

  it('fails a job start written before its id was known', async () => {
    const { port } = await serve((request, connection) =>
      request.method === 'pool.dataset.export_key' && connection === 0 ? drop : null
    );
    const client = await connect(port);

    const result = await outcome(firstValueFrom(client.api.job('pool.dataset.export_key', ['tank/encrypted'])));

    expect(result).toBeInstanceOf(ConnectionLostError);
    expect((result as ConnectionLostError).method).toBe('pool.dataset.export_key');
  });

  it('still sends a call made while no socket is open, on the next one', async () => {
    const { port } = await serve(request => (request.method === 'system.info' ? 'info' : null));
    const client = await connect(port);
    client.connection.setEnabled(false);
    await firstValueFrom(client.connection.ws$.pipe(filter(ws => ws === null)));

    const call = firstValueFrom(client.api.call('system.info'));
    client.connection.setEnabled(true);

    expect(await outcome(call)).toBe('info');
  });
});

describe('client.close()', () => {
  it('fails a pending call with ClientClosedError and completes messages()', async () => {
    const { port, received } = await serve(() => ignore);
    const client = await connect(port);
    const messages = lastValueFrom(client.connection.messages().pipe(toArray()));

    const call = outcome(firstValueFrom(client.api.call('system.info')));
    await waitFor(() => received.includes('system.info'));
    client.close();

    const result = await call;
    expect(result).toBeInstanceOf(ClientClosedError);
    expect(result).toBeInstanceOf(ConnectionLostError);
    expect(await outcome(messages)).toEqual(expect.any(Array));
  });

  it('fails a call made after it at once', async () => {
    const { port } = await serve(() => 'info');
    const client = await connect(port);
    client.close();

    expect(await outcome(firstValueFrom(client.api.call('system.info')), 200)).toBeInstanceOf(ClientClosedError);
  });

  it('fails a tracked job', async () => {
    const { port } = await serve(request =>
      request.method === 'core.get_jobs' ? [{ id: 7, state: JobState.Running }] : ignore
    );
    const client = await connect(port);
    const tracked = outcome(lastValueFrom(client.api.trackJob(7)));
    await new Promise(resolve => setTimeout(resolve, 100));

    client.close();

    expect(await tracked).toBeInstanceOf(ClientClosedError);
  });
});

describe('trackJob() across a reconnect', () => {
  it('reads the job again after re-login and completes', async () => {
    const { port } = await serve((request, connection) => {
      if (request.method === 'auth.login_ex') return authSuccess;
      if (request.method === 'core.subscribe') return 'subscription';
      if (request.method === 'core.get_jobs') {
        // The opening read is lost with the first socket.
        return connection === 0 ? drop : [{ id: 7, state: JobState.Success, result: 'done' }];
      }
      return null;
    });
    const client = await connect(port);
    await firstValueFrom(client.authenticator.loginWithUserPass('root', 'pw'));

    const states = await outcome(lastValueFrom(client.api.trackJob(7).pipe(toArray())), 5000);

    expect(states).toEqual([expect.objectContaining({ id: 7, state: JobState.Success })]);
  });
});

async function waitFor(condition: () => boolean): Promise<void> {
  while (!condition()) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
}
