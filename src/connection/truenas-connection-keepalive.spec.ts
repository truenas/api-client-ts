import { createRequire } from 'node:module';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { filter, firstValueFrom } from 'rxjs';
import { createTrueNasClient } from '@/factory';
import { ConnectionLostError } from '@/errors/connection.errors';
import type { TrueNasApiClient } from '@/client/truenas-api-client';
import type { ConnectionClose } from '@/types/transport.type';
import type { TrueNasMessage } from '@/types/truenas-message.type';

/**
 * The keepalive against a real `ws` server that stops answering without
 * closing, as a half-open connection does: no close event ever arrives, so
 * only the unanswered `core.ping` can end the socket. Only `setInterval` is
 * faked, which is what rxjs schedules its timers on; the sockets run for real.
 */

// The little of `ws` the spec uses; see truenas-connection-lost.spec.ts.
interface ServerSocket {
  on(event: 'message', listener: (raw: Buffer) => void): void;
  send(data: string): void;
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

const pingDelay = 20_000;

const servers: Server[] = [];
const clients: TrueNasApiClient[] = [];

afterEach(() => {
  clients.splice(0).forEach(client => client.close());
  servers.splice(0).forEach(server => server.close());
  vi.useRealTimers();
});

interface Served {
  port: number;
  /** Each socket's requests, by method, in the order the server read them. */
  received: string[][];
  /** Whether the server answers anything but `core.set_options`; flip to go silent. */
  answering: { value: boolean };
}

/** A server answering `core.set_options` always, and every other request while `answering`. */
async function serve(): Promise<Served> {
  const served: Served = { port: 0, received: [], answering: { value: true } };
  const server = new WebSocketServer({ port: 0 });
  servers.push(server);
  server.on('connection', socket => {
    const received: string[] = [];
    served.received.push(received);
    socket.on('message', raw => {
      const request = JSON.parse(raw.toString()) as TrueNasMessage;
      received.push(String(request.method));
      if (request.method === 'core.set_options' || served.answering.value) {
        socket.send(JSON.stringify({ jsonrpc: '2.0', id: request.id, result: null }));
      }
    });
  });
  await new Promise<void>(resolve => server.on('listening', resolve));
  served.port = server.address().port;
  return served;
}

async function connect(port: number, maxConcurrentCalls?: number): Promise<TrueNasApiClient> {
  const client = await createTrueNasClient({
    uuid: 'u',
    hostnames: [`127.0.0.1:${port}`],
    version: 'v25.10.0',
    protocol: 'http:',
    enabled: true,
    retryDelay: 50,
    maxRetry: 3,
    maxConcurrentCalls,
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

async function waitFor(condition: () => boolean): Promise<void> {
  while (!condition()) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
}

/** Advances one ping interval, then waits for `socket`'s server side to have read `pings` pings. */
async function tick(served: Served, socket: number, pings: number): Promise<void> {
  vi.advanceTimersByTime(pingDelay);
  await waitFor(() => served.received[socket].filter(method => method === 'core.ping').length >= pings);
}

describe('a server that stops answering without closing', () => {
  it('closes the socket, fails the pending call and reconnects', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const served = await serve();
    const client = await connect(served.port);
    const closes: ConnectionClose[] = [];
    client.connection.closes$.subscribe(close => closes.push(close));

    served.answering.value = false;
    const call = outcome(firstValueFrom(client.api.call('system.info')), 5000);
    await waitFor(() => served.received[0].includes('system.info'));
    await tick(served, 0, 1);
    vi.advanceTimersByTime(pingDelay);
    expect(client.connection.opened.value).toBe(true);
    vi.advanceTimersByTime(pingDelay);

    const result = await call;
    expect(result).toBeInstanceOf(ConnectionLostError);
    expect((result as ConnectionLostError).method).toBe('system.info');
    expect(closes).toEqual([expect.objectContaining({ code: 1006, wasOpen: true })]);
    await waitFor(() => served.received.length === 2 && client.connection.opened.value);
  });

  it('keeps a socket whose pings are answered', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const served = await serve();
    const client = await connect(served.port);

    for (let pings = 1; pings <= 4; pings++) {
      await tick(served, 0, pings);
      await new Promise(resolve => setTimeout(resolve, 20));
    }

    expect(client.connection.opened.value).toBe(true);
    expect(served.received).toHaveLength(1);
  });

  it('does not count pings skipped while every place is taken', async () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const served = await serve();
    const client = await connect(served.port, 1);

    served.answering.value = false;
    const call = outcome(firstValueFrom(client.api.call('system.info')), 200);
    await waitFor(() => served.received[0].includes('system.info'));
    vi.advanceTimersByTime(pingDelay * 4);

    expect(await call).toBe('pending');
    expect(served.received[0]).not.toContain('core.ping');
    expect(client.connection.opened.value).toBe(true);
  });
});
