import { Observable, Subject, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConnectionLostError } from '@/errors/connection.errors';
import { createTrueNasClient } from '@/factory';
import type { TrueNasMessage } from '@/types/truenas-message.type';
import type {
  ConnectionClose,
  TransportEvents,
  TransportFactory,
  TransportTarget,
  TrueNasTransport,
} from '@/types/transport.type';
import { TrueNasConnection } from './truenas-connection';

/** A transport that is a pair of in-memory queues, driven by the spec. */
class MemoryTransport implements TrueNasTransport {
  readonly written: TrueNasMessage[] = [];
  completed = false;
  private readonly fromAppliance = new Subject<TrueNasMessage>();

  constructor(readonly target: TransportTarget, readonly events: TransportEvents) {}

  messages() {
    return this.fromAppliance.asObservable();
  }

  next(message: TrueNasMessage) {
    this.written.push(message);
  }

  complete() {
    this.completed = true;
    this.fromAppliance.complete();
  }

  /** Frames written for `method`, in order. */
  sent(method: string): TrueNasMessage[] {
    return this.written.filter(frame => frame.method === method);
  }

  /** Answers the most recent frame for `method`. */
  reply(method: string, result: unknown) {
    const frame = this.sent(method).at(-1);
    if (!frame) throw new Error(`nothing written for ${method}`);
    this.fromAppliance.next({ jsonrpc: '2.0', id: frame.id, result });
  }

  /** Reports the channel open and answers the connection's `core.set_options`. */
  open() {
    this.events.opened();
    this.reply('core.set_options', null);
  }

  lose(code = 1006, reason = '') {
    this.events.closed({ code, reason });
  }
}

const path = '/api/v27.0.0';
const retryDelay = 10_000;

describe('TrueNasConnection over a custom transport', () => {
  let transports: MemoryTransport[];
  let factory: TransportFactory & ReturnType<typeof vi.fn>;

  const latest = () => transports[transports.length - 1];

  function connect(hostnames = ['peer'], openTimeout?: number): TrueNasConnection {
    return new TrueNasConnection(
      true, hostnames, 'uuid', path, undefined, retryDelay, 3, undefined, 'https:',
      undefined, undefined, factory, openTimeout,
    );
  }

  beforeEach(() => {
    vi.useFakeTimers();
    transports = [];
    factory = vi.fn((target: TransportTarget, events: TransportEvents) => {
      const transport = new MemoryTransport(target, events);
      transports.push(transport);
      return transport;
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('is built from the target and carries frames both ways', async () => {
    const connection = connect();

    expect(factory).toHaveBeenCalledTimes(1);
    expect(latest().target).toEqual({ hostname: 'peer', protocol: 'https:', path });

    latest().events.opened();
    expect(latest().sent('core.set_options')).toHaveLength(1);
    expect(connection.opened.value).toBe(false);
    latest().reply('core.set_options', null);
    expect(connection.opened.value).toBe(true);

    const answer = firstValueFrom(connection.messages$);
    connection.send({ jsonrpc: '2.0', id: 'call-1', method: 'system.info' });
    expect(latest().sent('system.info')).toHaveLength(1);
    latest().reply('system.info', { hostname: 'nas' });
    await expect(answer).resolves.toEqual({ jsonrpc: '2.0', id: 'call-1', result: { hostname: 'nas' } });
    connection.close();
  });

  it('takes an open reported from inside the factory', () => {
    factory.mockImplementationOnce((target: TransportTarget, events: TransportEvents) => {
      const transport = new MemoryTransport(target, events);
      transports.push(transport);
      events.opened();
      return transport;
    });
    const connection = connect();

    latest().reply('core.set_options', null);
    expect(connection.opened.value).toBe(true);
    connection.close();
  });

  it('races one transport per hostname and completes the losers', () => {
    const connection = connect(['peer-a', 'peer-b']);
    expect(transports.map(t => t.target.hostname)).toEqual(['peer-a', 'peer-b']);

    transports[1].open();

    expect(connection.hostname.value).toBe('peer-b');
    expect(transports[0].completed).toBe(true);
    expect(transports[1].completed).toBe(false);
    connection.close();
  });

  it('reconnects at once after a lost channel, failing the calls written to it', () => {
    const connection = connect();
    const closes: ConnectionClose[] = [];
    connection.closes$.subscribe(close => closes.push(close));
    latest().open();
    const lost = vi.fn();
    connection.lost('system.info', 'call-1').subscribe({ error: lost });
    connection.send({ jsonrpc: '2.0', id: 'call-1', method: 'system.info' });

    const first = latest();
    first.lose(1006);

    expect(closes).toEqual([expect.objectContaining({ code: 1006, wasOpen: true, refused: false, hostname: 'peer' })]);
    expect(first.completed).toBe(true);
    expect(lost).toHaveBeenCalledWith(expect.any(ConnectionLostError));
    expect(connection.opened.value).toBe(false);
    expect(transports).toHaveLength(2);

    latest().open();
    expect(connection.opened.value).toBe(true);
    connection.close();
  });

  it('stops after a 1008 refusal until the caller asks again', () => {
    const connection = connect();
    const closes: ConnectionClose[] = [];
    connection.closes$.subscribe(close => closes.push(close));
    latest().open();

    latest().lose(1008, 'refused by the peer');
    vi.advanceTimersByTime(retryDelay * 5);

    expect(closes).toEqual([expect.objectContaining({ code: 1008, reason: 'refused by the peer', refused: true })]);
    expect(transports).toHaveLength(1);
    expect(transports[0].completed).toBe(true);
    expect(connection.lastErrorMessage.value).toBe('Connection terminated due to policy violation');

    connection.setEnabled(false);
    connection.setEnabled(true);
    expect(transports).toHaveLength(2);
    connection.close();
  });

  it('gives up on a transport that does not open within openTimeout, then retries', () => {
    const connection = connect(['peer'], 30_000);

    vi.advanceTimersByTime(29_999);
    expect(transports[0].completed).toBe(false);
    vi.advanceTimersByTime(1);
    expect(transports[0].completed).toBe(true);
    expect(connection.connectionAttempts.value).toBe(1);

    vi.advanceTimersByTime(retryDelay);
    expect(transports).toHaveLength(2);
    connection.close();
  });

  it('ignores an open reported after the attempt gave up on the transport', () => {
    const connection = connect(['peer'], 1_000);
    vi.advanceTimersByTime(1_000);
    expect(connection.connectionAttempts.value).toBe(1);

    transports[0].events.opened();

    expect(transports[0].written).toEqual([]);
    expect(connection.connectionAttempts.value).toBe(1);
    vi.advanceTimersByTime(retryDelay);
    transports[1].lose(1006);
    vi.advanceTimersByTime(retryDelay);
    expect(transports).toHaveLength(3);
    expect(connection.lastErrorMessage.value).toBeNull();
    connection.close();
  });

  it('completes the transport on setEnabled(false), setEndpoint and close()', () => {
    const connection = connect(['peer-a']);
    latest().open();

    connection.setEnabled(false);
    expect(transports[0].completed).toBe(true);

    connection.setEnabled(true);
    transports[1].open();
    connection.setEndpoint({ hostnames: ['peer-b'] });
    expect(transports[1].completed).toBe(true);
    expect(transports[2].target.hostname).toBe('peer-b');

    connection.close();
    expect(transports[2].completed).toBe(true);
  });

  it('reads a transport that serves one subscriber at a time, as onmessage does', async () => {
    let onmessage: ((frame: TrueNasMessage) => void) | null = null;
    let subscriptions = 0;
    factory.mockImplementationOnce((target: TransportTarget, events: TransportEvents) => {
      const transport = new MemoryTransport(target, events);
      transport.messages = () => new Observable<TrueNasMessage>(subscriber => {
        subscriptions += 1;
        onmessage = frame => subscriber.next(frame);
        return () => { onmessage = null; };
      });
      transports.push(transport);
      return transport;
    });
    const deliver = (method: string, result: unknown) => {
      const frame = latest().sent(method).at(-1);
      onmessage?.({ jsonrpc: '2.0', id: frame?.id, result });
    };
    const connection = connect();

    latest().events.opened();
    deliver('core.set_options', null);
    expect(connection.opened.value).toBe(true);

    const answer = firstValueFrom(connection.messages$);
    connection.send({ jsonrpc: '2.0', id: 'call-1', method: 'system.info' });
    deliver('system.info', { hostname: 'nas' });
    await expect(answer).resolves.toEqual({ jsonrpc: '2.0', id: 'call-1', result: { hostname: 'nas' } });
    expect(subscriptions).toBe(1);
    connection.close();
  });

  it('opens when the transport answers core.set_options from inside next()', () => {
    factory.mockImplementationOnce((target: TransportTarget, events: TransportEvents) => {
      const transport = new MemoryTransport(target, events);
      const write = transport.next.bind(transport);
      transport.next = message => {
        write(message);
        if (message.method === 'core.set_options') transport.reply('core.set_options', null);
      };
      transports.push(transport);
      return transport;
    });
    const connection = connect();

    latest().events.opened();

    expect(connection.opened.value).toBe(true);
    connection.close();
  });

  it('refuses an openTimeout that is not a positive number', () => {
    expect(() => connect(['peer'], 0)).toThrow('openTimeout must be a positive number');
    expect(() => connect(['peer'], Infinity)).toThrow('openTimeout must be a positive number');
  });

  it('refuses an openTimeout longer than a timer can wait', () => {
    expect(() => connect(['peer'], 2_147_483_647)).not.toThrow();
    expect(() => connect(['peer'], 2_147_483_648)).toThrow('up to 2147483647');
    expect(() => connect(['peer'], Number.MAX_SAFE_INTEGER)).toThrow('up to 2147483647');
  });
});

describe('a client over a custom transport', () => {
  let transports: MemoryTransport[];
  const transport: TransportFactory = (target, events) => {
    const created = new MemoryTransport(target, events);
    transports.push(created);
    return created;
  };
  const latest = () => transports[transports.length - 1];

  beforeEach(() => {
    transports = [];
  });

  it('logs in, intercepts, paces calls and logs in again after a reconnect', async () => {
    const outgoing = vi.fn();
    const client = await createTrueNasClient({
      uuid: 'uuid', hostnames: ['peer'], enabled: true, version: 'v27.0.0',
      transport, interceptor: { outgoing }, maxConcurrentCalls: 1,
    });
    expect(latest().target.path).toBe('/api/v27.0.0');
    latest().open();

    const login = firstValueFrom(client.authenticator.loginWithUserPass('root', 'secret'));
    await Promise.resolve();
    latest().reply('auth.login_ex', { response_type: 'SUCCESS', authenticator: 'LEVEL_1' });
    await login;
    expect(client.authenticated).toBe(true);
    expect(outgoing).toHaveBeenCalledWith(expect.objectContaining({ method: 'auth.login_ex' }));

    // One place, taken by the job stream the login started; the calls wait their turn.
    const first = firstValueFrom(client.api.call('system.version'));
    const second = firstValueFrom(client.api.call('system.version'));
    expect(latest().sent('system.version')).toHaveLength(0);
    latest().reply('core.subscribe', 'jobs');
    expect(latest().sent('system.version')).toHaveLength(1);
    latest().reply('system.version', '27.0.0');
    await expect(first).resolves.toBe('27.0.0');
    expect(latest().sent('system.version')).toHaveLength(2);
    latest().reply('system.version', '27.0.0');
    await expect(second).resolves.toBe('27.0.0');

    latest().lose(1006);
    expect(client.authenticated).toBe(false);
    latest().open();
    expect(latest().sent('auth.login_ex')).toHaveLength(1);
    client.close();
  });

  it('is refused without a version, as discovery cannot go through it', async () => {
    await expect(createTrueNasClient({
      uuid: 'uuid', hostnames: ['peer'], enabled: true, transport,
    })).rejects.toThrow('a custom transport needs \'version\'');
    expect(transports).toHaveLength(0);
  });

  it('reaches the connection with its openTimeout', async () => {
    const client = await createTrueNasClient({
      uuid: 'uuid', hostnames: ['peer'], enabled: false, version: 'v27.0.0',
      transport, openTimeout: 45_000,
    });
    expect(client.connection.openTimeout).toBe(45_000);
    client.close();
  });
});
