import { firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TrueNasMessage } from '@/types/truenas-message.type';
import { randomUUID } from '@/utils/utils';
import type { ApplianceProtocol, ConnectionClose } from '@/types/transport.type';
import { TrueNasConnection } from './truenas-connection';
// Import the mock's exports from the `__mocks__` file directly: `tsc` can't see the
// runtime `vi.mock` redirect, and only the mock exports `mockSocketInstances`. At
// runtime this is the same module instance vitest substitutes for the socket.
import {
  mockSocketInstances,
  TrueNasSocket as MockSocket,
} from './__mocks__/truenas-socket';

// Use the manual mock in __mocks__/truenas-socket.ts for the socket transport.
vi.mock('@/connection/truenas-socket');

// Make message ids deterministic ('test-uuid') so the handshake filter matches.
vi.mock('@/utils/utils', async importOriginal => ({
  ...(await importOriginal<typeof import('@/utils/utils')>()),
  randomUUID: vi.fn(),
}));

type ConnectionOptions = Partial<{
  enabled: boolean;
  hostnames: string[];
  retryDelay: number;
  maxRetry: number;
  closeCode: number;
  closeReason: string;
  protocol: ApplianceProtocol;
}>;

type Established = {
  connection: TrueNasConnection;
  socket: MockSocket;
};

const websocketPath = '/api/v25.10.0';
const retryDelay = 10_000;
const pingDelay = 20_000;
const handshakeResponse: TrueNasMessage = { id: 'test-uuid', result: {} };
/** Every id is 'test-uuid', so this answers whichever ping is awaited. */
const pong: TrueNasMessage = { id: 'test-uuid', result: 'pong' };

function createConnection(opts: ConnectionOptions = {}): TrueNasConnection {
  return new TrueNasConnection(
    opts.enabled ?? true,
    opts.hostnames ?? ['truenas.test'],
    'test-uuid-1234',
    websocketPath,
    'Test System',
    opts.retryDelay ?? retryDelay,
    opts.maxRetry ?? 3,
    undefined,
    opts.protocol
  );
}

/** Creates a connection, opens the first socket, completes the handshake. */
function establishConnection(opts: ConnectionOptions = {}): Established {
  const connection = createConnection(opts);
  const socket = mockSocketInstances[mockSocketInstances.length - 1];
  socket.simulateOpen();
  socket.next(handshakeResponse);
  return { connection, socket };
}

/** Creates a connection whose sockets all fail until per-socket retries are exhausted. */
function exhaustRetries(opts: ConnectionOptions = {}): TrueNasConnection {
  const hostnames = opts.hostnames ?? ['truenas.test'];
  const maxRetry = opts.maxRetry ?? 3;
  const code = opts.closeCode ?? 1006;
  const reason = opts.closeReason ?? '';
  const totalAttempts = hostnames.length * (1 + maxRetry);

  const startIdx = mockSocketInstances.length;
  const connection = createConnection({ hostnames, maxRetry });

  for (let i = 0; i < totalAttempts; i++) {
    mockSocketInstances[startIdx + i].simulateClose(code, reason);
    if (i < totalAttempts - 1) {
      vi.advanceTimersByTime(retryDelay);
    }
  }

  return connection;
}

describe('TrueNasConnection', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(randomUUID).mockReturnValue('test-uuid');
    mockSocketInstances.length = 0;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  describe('initial state', () => {
    it('has opened set to false before connection is established', () => {
      const connection = createConnection({ enabled: false });
      expect(connection.opened.getValue()).toBe(false);
      connection.close();
    });

    it('emits a closed connection while disabled', async () => {
      const connection = createConnection({ enabled: false });
      const initialState = await firstValueFrom(connection.opened$);
      const initialConnection = await firstValueFrom(connection.connection$);
      const initialWebsocket = await firstValueFrom(connection.ws$);

      expect(initialState).toBe(false);
      expect(initialWebsocket).toBeNull();
      expect(initialConnection.state).toBe('closed');
      expect(mockSocketInstances.length).toBe(0);
      connection.close();
    });
  });

  describe('connection lifecycle', () => {
    it('sends JSON-RPC 2.0 handshake on connection open', () => {
      const connection = createConnection();
      const socket = mockSocketInstances[0];
      const nextSpy = vi.spyOn(socket, 'next');

      socket.simulateOpen();

      expect(nextSpy).toHaveBeenCalledWith({
        jsonrpc: '2.0',
        method: 'core.set_options',
        params: [{ legacy_jobs: false }],
        id: 'test-uuid',
      });
      connection.close();
    });

    it('updates opened state after handshake response', () => {
      const { connection } = establishConnection();

      expect(connection.opened.getValue()).toBe(true);
      connection.close();
    });

    it('sets hostname after connection is established', () => {
      const { connection } = establishConnection();

      expect(connection.hostname.value).toBe('truenas.test');
      connection.close();
    });

    it('uses correct WebSocket URL with versioned path', () => {
      const connection = createConnection();
      const socket = mockSocketInstances[0];

      expect(socket.config.url).toBe(`wss://truenas.test${websocketPath}`);
      connection.close();
    });

    it('uses ws:// when the appliance is reached over http', () => {
      const connection = createConnection({ protocol: 'http:' });
      const socket = mockSocketInstances[mockSocketInstances.length - 1];

      expect(socket.config.url).toBe(`ws://truenas.test${websocketPath}`);
      connection.close();
    });

    it('clears error on successful reconnection', () => {
      // first, exhaust all retries so an error message is set
      const connection = exhaustRetries({ closeCode: 1006 });
      expect(connection.lastErrorMessage.value).not.toBeNull();

      // the next cycle starts after `retryDelay` — open it and handshake to clear the error
      vi.advanceTimersByTime(retryDelay);
      const recoverySocket = mockSocketInstances[mockSocketInstances.length - 1];
      recoverySocket.simulateOpen();
      recoverySocket.next(handshakeResponse);

      expect(connection.lastErrorMessage.value).toBeNull();
      connection.close();
    });
  });

  describe('policy-violation close (1008)', () => {
    const refusal = 'You are not allowed to access this resource';

    it('does not reconnect', () => {
      const connection = createConnection();
      const socketsBefore = mockSocketInstances.length;

      // Middleware accepts the socket and only then refuses, so the client sees
      // `open` before `close(1008)`. Driving a close on a socket that never
      // opened exercises a path production does not take.
      mockSocketInstances[socketsBefore - 1].simulateOpen();
      mockSocketInstances[socketsBefore - 1].simulateClose(1008, refusal);
      // Well past every retry the establishing path would otherwise spend.
      vi.advanceTimersByTime(retryDelay * 10);

      expect(mockSocketInstances.length).toBe(socketsBefore);
      connection.close();
    });

    it('reports the close code and the server reason', () => {
      const connection = createConnection();
      const errors: { closeCode?: number; closeReason?: string }[] = [];
      const sub = connection.connection$.subscribe(conn => {
        if (conn.state === 'error') {
          errors.push({ closeCode: conn.closeCode, closeReason: conn.closeReason });
        }
      });

      const socket = mockSocketInstances[mockSocketInstances.length - 1];
      socket.simulateOpen();
      socket.simulateClose(1008, refusal);

      expect(errors).toHaveLength(1);
      // The reason verbatim: `message` renders the code and cannot say which policy.
      expect(errors[0]).toEqual({ closeCode: 1008, closeReason: refusal });
      sub.unsubscribe();
      connection.close();
    });

    it('still reports an error message for existing consumers', () => {
      const connection = createConnection();

      const socket = mockSocketInstances[mockSocketInstances.length - 1];
      socket.simulateOpen();
      socket.simulateClose(1008, refusal);

      expect(connection.lastErrorMessage.value).not.toBeNull();
      connection.close();
    });

    /**
     * With several hostnames the first socket to open wins the race and the
     * others are torn down, so a refusal that arrives after that open has no
     * peer left to fall back to and the attempt ends.
     *
     * That is the same reachable outcome as before this change — `main` also
     * never reaches the peer, it just loops trying — and middleware only ever
     * refuses after accepting the socket (`ws.prepare` runs before the access
     * check), so the peer is always already gone. Whether a second hostname
     * *should* be tried when one path's source address is refused is a real
     * question, but it is a different one from this issue.
     */
    it('ends the attempt when the hostname that won the race is refused', () => {
      const connection = createConnection({ hostnames: ['host-a', 'host-b'] });

      mockSocketInstances[0].simulateOpen();
      const socketsBefore = mockSocketInstances.length;
      mockSocketInstances[0].simulateClose(1008, refusal);
      vi.advanceTimersByTime(retryDelay * 10);

      expect(mockSocketInstances.length).toBe(socketsBefore);
      expect(connection.opened.value).toBe(false);
      connection.close();
    });

    /**
     * Not reconnecting describes what this client does on its own. `setEnabled`
     * is the documented way an app asks for another attempt — after joining a
     * VPN, say — and the appliance genuinely may answer differently, so the
     * refusal must not disable the gate.
     */
    it('setEnabled can still try again after a refusal', () => {
      const connection = createConnection();
      const refused = mockSocketInstances[mockSocketInstances.length - 1];
      refused.simulateOpen();
      refused.simulateClose(1008, refusal);

      const before = mockSocketInstances.length;
      connection.setEnabled(false);
      connection.setEnabled(true);

      expect(mockSocketInstances.length).toBeGreaterThan(before);
      connection.close();
    });

    it('leaves other close codes reconnecting', () => {
      const connection = createConnection();
      const socketsBefore = mockSocketInstances.length;

      // Opened first, like the sibling tests: closing a socket that never opened
      // is retried by the establishing path whatever the code, so the assertion
      // below would hold even if 1006 were classified terminal.
      mockSocketInstances[socketsBefore - 1].simulateOpen();
      mockSocketInstances[socketsBefore - 1].simulateClose(1006, '');
      vi.advanceTimersByTime(retryDelay);

      expect(mockSocketInstances.length).toBeGreaterThan(socketsBefore);
      connection.close();
    });
  });

  describe('enable gate transitions', () => {
    it('disabled -> enabled triggers a connection attempt', () => {
      const connection = createConnection({ enabled: false });

      expect(mockSocketInstances.length).toBe(0);
      connection.setEnabled(true);
      expect(mockSocketInstances.length).toBeGreaterThan(0);
      connection.close();
    });

    it('enabled -> disabled tears down the connection', () => {
      const { connection } = establishConnection();
      expect(connection.opened.getValue()).toBe(true);

      connection.setEnabled(false);

      expect(connection.opened.getValue()).toBe(false);
      connection.close();
    });
  });

  describe('race parallelism', () => {
    it('first socket to open wins among multiple hostnames', () => {
      const connection = createConnection({ hostnames: ['host-a', 'host-b'] });

      expect(mockSocketInstances.length).toBe(2);
      expect(mockSocketInstances[0].config.url).toBe(
        `wss://host-a${websocketPath}`
      );
      expect(mockSocketInstances[1].config.url).toBe(
        `wss://host-b${websocketPath}`
      );

      // Open host-b first (index 1)
      mockSocketInstances[1].simulateOpen();
      mockSocketInstances[1].next(handshakeResponse);
      vi.advanceTimersByTime(0);

      expect(connection.hostname.value).toBe('host-b');
      connection.close();
    });

    it('all sockets failing triggers a retry cycle', () => {
      const connection = createConnection({
        hostnames: ['host-a', 'host-b'],
        maxRetry: 1,
      });

      const initialCount = mockSocketInstances.length;
      expect(initialCount).toBe(2);

      mockSocketInstances[0].simulateClose();
      mockSocketInstances[1].simulateClose();
      vi.advanceTimersByTime(retryDelay);

      expect(mockSocketInstances.length).toBeGreaterThan(initialCount);
      connection.close();
    });
  });

  describe('ping behavior', () => {
    it('starts pinging when connection is opened', () => {
      const { connection, socket } = establishConnection();
      const nextSpy = vi.spyOn(socket, 'next');
      nextSpy.mockClear();

      vi.advanceTimersByTime(pingDelay);

      expect(nextSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          jsonrpc: '2.0',
          method: 'core.ping',
        })
      );
      connection.close();
    });

    it('sends ping every 20 seconds while connected', () => {
      const { connection, socket } = establishConnection();
      const nextSpy = vi.spyOn(socket, 'next');

      for (let pings = 1; pings <= 3; pings++) {
        nextSpy.mockClear();
        vi.advanceTimersByTime(pingDelay);
        expect(nextSpy).toHaveBeenCalledWith(expect.objectContaining({ method: 'core.ping' }));
        socket.next(pong);
      }
      connection.close();
    });

    describe('a ping that goes unanswered', () => {
      it('sends no second ping while the first is awaited', () => {
        const { connection, socket } = establishConnection();
        vi.advanceTimersByTime(pingDelay);
        const nextSpy = vi.spyOn(socket, 'next');

        vi.advanceTimersByTime(pingDelay);

        expect(nextSpy).not.toHaveBeenCalled();
        connection.close();
      });

      it('drops the socket after two intervals, reporting a 1006, and reconnects', () => {
        const { connection, socket } = establishConnection();
        const closes: ConnectionClose[] = [];
        connection.closes$.subscribe(close => closes.push(close));
        const sockets = mockSocketInstances.length;

        vi.advanceTimersByTime(pingDelay * 2);
        expect(connection.opened.value).toBe(true);

        vi.advanceTimersByTime(pingDelay);

        expect(connection.opened.value).toBe(false);
        expect(closes).toEqual([expect.objectContaining({ code: 1006, reason: '', wasOpen: true, refused: false })]);
        expect(mockSocketInstances.length).toBe(sockets + 1);
        // The close event that follows the teardown reports nothing more.
        socket.simulateClose(1006, '');
        expect(closes).toHaveLength(1);
        connection.close();
      });

      it('keeps a socket whose ping is answered late but within the limit', () => {
        const { connection, socket } = establishConnection();

        vi.advanceTimersByTime(pingDelay * 2);
        socket.next(pong);
        vi.advanceTimersByTime(pingDelay * 2);

        expect(connection.opened.value).toBe(true);
        connection.close();
      });
    });

    it('stops pinging when connection is manually closed', () => {
      const { connection, socket } = establishConnection();
      const nextSpy = vi.spyOn(socket, 'next');
      nextSpy.mockClear();

      vi.advanceTimersByTime(pingDelay);
      expect(nextSpy).toHaveBeenCalledTimes(1);

      connection.close();

      vi.advanceTimersByTime(pingDelay * 2);
      expect(nextSpy).toHaveBeenCalledTimes(1);
    });

    // The timer's *lifetime*, not just its output. A ping that never fires is
    // indistinguishable from a timer that never ran — until the timer is the
    // thing keeping a test harness from settling.
    it('holds no timer while disabled', () => {
      const connection = createConnection({ enabled: false });

      expect(vi.getTimerCount()).toBe(0);

      vi.advanceTimersByTime(pingDelay * 2);
      expect(mockSocketInstances).toHaveLength(0);
      connection.close();
    });

    it('holds no timer once closed', () => {
      const { connection } = establishConnection();
      expect(vi.getTimerCount()).toBeGreaterThan(0);

      connection.close();

      expect(vi.getTimerCount()).toBe(0);
    });

    it('drops the timer with the socket and starts a fresh one for the next', () => {
      const { connection, socket } = establishConnection();
      const firstNext = vi.spyOn(socket, 'next');
      firstNext.mockClear();

      // Ten seconds into the interval the socket drops: the pending ping
      // must not fire on the dead socket, and the timer must not survive it.
      vi.advanceTimersByTime(pingDelay / 2);
      socket.simulateClose(1006, '');
      vi.advanceTimersByTime(pingDelay);
      expect(firstNext).not.toHaveBeenCalledWith(expect.objectContaining({ method: 'core.ping' }));

      // The retry lands a new socket; its interval starts from its own open.
      const replacement = mockSocketInstances[mockSocketInstances.length - 1];
      expect(replacement).not.toBe(socket);
      replacement.simulateOpen();
      replacement.next(handshakeResponse);
      const secondNext = vi.spyOn(replacement, 'next');
      secondNext.mockClear();

      vi.advanceTimersByTime(pingDelay - 1);
      expect(secondNext).not.toHaveBeenCalled();
      vi.advanceTimersByTime(1);
      expect(secondNext).toHaveBeenCalledWith(expect.objectContaining({ method: 'core.ping' }));
      connection.close();
    });
  });

  describe('error handling', () => {
    let connection: TrueNasConnection | null;
    afterEach(() => {
      connection?.close();
      connection = null;
    });

    it('produces correct error message for 404 errors', () => {
      connection = exhaustRetries({ closeCode: 1002, closeReason: '404 Not Found' });
      expect(connection.lastErrorMessage.value).toBe(
        'API endpoint not found - System may not support versioned API'
      );
    });

    it('produces correct error message for abnormal closure (1006)', () => {
      connection = exhaustRetries({ closeCode: 1006 });
      expect(connection.lastErrorMessage.value).toBe(
        'Connection lost unexpectedly - Check network connectivity'
      );
    });

    it('produces correct error message for TLS errors (1015)', () => {
      connection = exhaustRetries({ closeCode: 1015 });
      expect(connection.lastErrorMessage.value).toBe(
        'TLS/Certificate error - Certificate may be expired'
      );
    });

    it('produces correct error message for 502 errors', () => {
      connection = exhaustRetries({ closeCode: 1006, closeReason: '502 Bad Gateway' });
      expect(connection.lastErrorMessage.value).toBe(
        'Bad Gateway - System may be starting up'
      );
    });

    it('produces correct error message for 503 errors', () => {
      connection = exhaustRetries({
        closeCode: 1006,
        closeReason: '503 Service Unavailable',
      });
      expect(connection.lastErrorMessage.value).toBe(
        'Service Unavailable - System may be overloaded'
      );
    });

    it('produces correct error message for protocol error (1002)', () => {
      connection = exhaustRetries({ closeCode: 1002 });
      expect(connection.lastErrorMessage.value).toBe(
        'Protocol error - Invalid WebSocket communication'
      );
    });

    it('produces correct error message for normal closure (1000)', () => {
      connection = exhaustRetries({ closeCode: 1000 });
      expect(connection.lastErrorMessage.value).toBe('Connection closed normally');
    });
  });

  describe('connection error detection', () => {
    let connection: TrueNasConnection | null;
    afterEach(() => {
      connection?.close();
      connection = null;
    });

    it('hasExhaustedRetries() is true after failed connection attempts', () => {
      connection = exhaustRetries();
      expect(connection.hasExhaustedRetries()).toBe(true);
    });

    it('connectionAttempts increments on each socket failure', () => {
      connection = exhaustRetries({ maxRetry: 1 });

      // 1 hostname * (1 initial + 1 retry) = 2 attempts
      expect(connection.connectionAttempts.value).toBe(2);
    });

    it('hasConnectionError$ emits true once retries are exhausted', () => {
      const maxRetry = 3;
      const hostnames = ['truenas.test'];
      const totalAttempts = hostnames.length * (1 + maxRetry);
      const startIdx = mockSocketInstances.length;

      connection = createConnection({ maxRetry });

      // Subscribe early to capture the error emission.
      const errors: boolean[] = [];
      connection.hasConnectionError$.subscribe(val => errors.push(val));

      for (let i = 0; i < totalAttempts; i++) {
        mockSocketInstances[startIdx + i].simulateClose();
        if (i < totalAttempts - 1) vi.advanceTimersByTime(retryDelay);
      }

      expect(errors).toContain(true);
    });

    it('resets connectionAttempts to 0 on successful open', () => {
      // exhaust retries on one socket first to increment `connectionAttempts`.
      connection = createConnection({ maxRetry: 1 });
      mockSocketInstances[0].simulateClose();
      vi.advanceTimersByTime(retryDelay);
      mockSocketInstances[1].simulateClose();

      expect(connection.connectionAttempts.value).toBeGreaterThan(0);

      // retries are exhausted, so the next cycle starts after `retryDelay` and succeeds.
      vi.advanceTimersByTime(retryDelay);
      const recoverySocket = mockSocketInstances[mockSocketInstances.length - 1];
      recoverySocket.simulateOpen();

      // so, we expect the connection attempts to have been reset.
      expect(connection.connectionAttempts.value).toBe(0);
    });

    it('does not permanently fix hasExhaustedRetries() after a successful reconnect', () => {
      connection = exhaustRetries({ maxRetry: 1 });
      expect(connection.hasExhaustedRetries()).toBe(true);

      vi.advanceTimersByTime(retryDelay);
      const recoverySocket = mockSocketInstances[mockSocketInstances.length - 1];
      recoverySocket.simulateOpen();
      recoverySocket.next(handshakeResponse);

      expect(connection.hasExhaustedRetries()).toBe(false);
    });
  });

  describe('post-open connection death', () => {
    let connection: TrueNasConnection | null;
    afterEach(() => {
      connection?.close();
      connection = null;
    });

    it('propagates an error immediately (without per-socket retry delay) when an already-open socket dies', () => {
      const { connection: conn, socket } = establishConnection({ maxRetry: 3 });
      connection = conn;

      const errors: boolean[] = [];
      connection.hasConnectionError$.subscribe(val => errors.push(val));

      socket.simulateClose(1006, '');
      // no `vi.advanceTimersByTime(retryDelay)` - the fix ensures this propagates
      // immediately rather than waiting out the per-socket retry delay.

      expect(errors).toContain(true);
    });

    it('reconnects (does not re-run the per-socket retry loop) after an already-open socket dies', () => {
      const { connection: conn, socket } = establishConnection();
      connection = conn;
      const priorInstanceCount = mockSocketInstances.length;

      socket.simulateClose(1006, '');
      vi.advanceTimersByTime(0);

      // connection$'s own `retry()` re-subscribes to `connect()`, creating a fresh socket
      expect(mockSocketInstances.length).toBeGreaterThan(priorInstanceCount);

      const newSocket = mockSocketInstances[mockSocketInstances.length - 1];
      newSocket.simulateOpen();
      newSocket.next(handshakeResponse);

      expect(connection.opened.getValue()).toBe(true);
      expect(connection.hostname.value).toBe('truenas.test');
    });
  });

  describe('send()', () => {
    /**
     * The queueing path carries every request the API client makes — it routes
     * through `send()` precisely so a call made before the handshake finishes
     * is not lost — and only the already-connected case was covered.
     */
    const frame = (id: string): TrueNasMessage => ({
      method: 'test.method',
      id,
      params: [],
    });

    /**
     * Ids of the frames we queued, in send order. Filtered by method because
     * the connection sends its own handshake frame on open, which is not what
     * these are about.
     */
    const queuedIds = (nextSpy: { mock: { calls: unknown[][] } }) =>
      nextSpy.mock.calls
        .map(([m]) => m as TrueNasMessage)
        .filter(m => m.method === 'test.method')
        .map(m => m.id);

    it('queues while disconnected and flushes in order once open', () => {
      const connection = createConnection();
      const socket = mockSocketInstances[mockSocketInstances.length - 1];
      const nextSpy = vi.spyOn(socket, 'next');

      connection.send(frame('msg-1'));
      connection.send(frame('msg-2'));
      connection.send(frame('msg-3'));

      // Nothing on the wire: the socket has not opened yet.
      expect(queuedIds(nextSpy)).toEqual([]);

      socket.simulateOpen();
      socket.next(handshakeResponse);

      expect(queuedIds(nextSpy)).toEqual(['msg-1', 'msg-2', 'msg-3']);
      connection.close();
    });

    it('drops a queued message when its send is unsubscribed', () => {
      const connection = createConnection();
      const socket = mockSocketInstances[mockSocketInstances.length - 1];
      const nextSpy = vi.spyOn(socket, 'next');

      connection.send(frame('kept-1'));
      const abandoned = connection.send(frame('abandoned'));
      connection.send(frame('kept-2'));

      abandoned.unsubscribe();

      socket.simulateOpen();
      socket.next(handshakeResponse);

      expect(queuedIds(nextSpy)).toEqual(['kept-1', 'kept-2']);
      connection.close();
    });

    it('never flushes a message queued before close', () => {
      const connection = createConnection();
      const socket = mockSocketInstances[mockSocketInstances.length - 1];
      const nextSpy = vi.spyOn(socket, 'next');

      connection.send(frame('msg-1'));
      connection.close();
      socket.simulateOpen();

      expect(queuedIds(nextSpy)).toEqual([]);
    });

    /**
     * `send` delivers to the *next* socket, once. Without the `take(1)` that
     * makes that true, the queued frame would be re-delivered to every socket
     * the connection opens afterwards, so a request would silently repeat on
     * every reconnect — for a job method, that is the job running again.
     */
    it('delivers a queued message once, not again on the next socket', () => {
      const connection = createConnection();
      const socket = mockSocketInstances[mockSocketInstances.length - 1];
      const firstSpy = vi.spyOn(socket, 'next');

      connection.send(frame('msg-1'));
      socket.simulateOpen();
      socket.next(handshakeResponse);
      expect(queuedIds(firstSpy)).toEqual(['msg-1']);

      // The socket dies and the connection replaces it.
      socket.simulateClose(1006, '');
      vi.advanceTimersByTime(0);
      const newSocket = mockSocketInstances[mockSocketInstances.length - 1];
      const secondSpy = vi.spyOn(newSocket, 'next');
      newSocket.simulateOpen();
      newSocket.next(handshakeResponse);

      expect(queuedIds(secondSpy)).toEqual([]);
      connection.close();
    });

    it('delivers message to active socket', () => {
      const { connection, socket } = establishConnection();
      const nextSpy = vi.spyOn(socket, 'next');

      const message: TrueNasMessage = {
        method: 'test.method',
        id: 'msg-1',
        params: [],
      };
      connection.send(message);

      expect(nextSpy).toHaveBeenCalledWith(message);
      connection.close();
    });
  });

  describe('messages$', () => {
    it('emits messages from the active socket', () => {
      const { connection, socket } = establishConnection();

      const received: TrueNasMessage[] = [];
      connection.messages$.subscribe(msg => received.push(msg));

      const testMessage: TrueNasMessage = { id: 'resp-1', result: { data: 'test' } };
      socket.next(testMessage);

      expect(received).toContainEqual(testMessage);
      connection.close();
    });

    it('keeps emitting after the underlying socket stream errors and a new socket opens', () => {
      const { connection, socket } = establishConnection();

      const received: TrueNasMessage[] = [];
      const completions: number[] = [];
      connection.messages$.subscribe({
        next: msg => received.push(msg),
        complete: () => completions.push(1),
      });

      // an error on the raw socket stream must not complete/kill the `messages$` subscription
      socket.socket.error(new Error('mock socket error'));
      vi.advanceTimersByTime(0);

      expect(completions).toHaveLength(0);

      // now drive an actual reconnect (post-open death -> new socket) and confirm
      // `messages$` is still alive to deliver messages from the replacement socket.
      socket.simulateClose(1006, '');
      vi.advanceTimersByTime(0);

      const newSocket = mockSocketInstances[mockSocketInstances.length - 1];
      newSocket.simulateOpen();
      newSocket.next(handshakeResponse);

      const testMessage: TrueNasMessage = { id: 'resp-2', result: { data: 'after-error' } };
      newSocket.next(testMessage);

      expect(completions).toHaveLength(0);
      expect(received).toContainEqual(testMessage);
      connection.close();
    });
  });

  describe('close()', () => {
    it('tears down the entire pipeline', () => {
      const { connection, socket } = establishConnection();
      const completeSpy = vi.spyOn(socket, 'complete');

      connection.close();
      vi.advanceTimersByTime(0);

      expect(completeSpy).toHaveBeenCalled();
    });

    it('stops ping interval on close', () => {
      const { connection, socket } = establishConnection();
      const nextSpy = vi.spyOn(socket, 'next');
      nextSpy.mockClear();

      connection.close();
      vi.advanceTimersByTime(40_000);

      expect(nextSpy).not.toHaveBeenCalled();
    });
  });

  describe('reconnect pacing', () => {
    it('counts an attempt that times out unanswered, without reporting a close', () => {
      const connection = createConnection({ maxRetry: 3 });
      const closes: ConnectionClose[] = [];
      connection.closes$.subscribe(close => closes.push(close));

      // A dropped-packet hostname: nothing answers, only the 10 s timeout ends
      // each attempt. One cycle is four attempts with three waits between.
      vi.advanceTimersByTime(4 * 10_000 + 3 * retryDelay);

      expect(connection.connectionAttempts.value).toBe(4);
      expect(connection.hasExhaustedRetries()).toBe(true);
      expect(closes).toEqual([]);
      connection.close();
    });

    it('still reports an error when a live socket is lost, even with maxRetry Infinity', () => {
      const { connection, socket } = establishConnection({ maxRetry: Infinity });
      const errors: boolean[] = [];
      connection.hasConnectionError$.subscribe(val => errors.push(val));

      socket.simulateClose(1006, '');

      expect(errors.at(-1)).toBe(true);
      connection.close();
    });

    it('keeps retrying at retryDelay, with no ceiling, when maxRetry is Infinity', () => {
      const connection = createConnection({ retryDelay: 5_000, maxRetry: Infinity });
      const errors: boolean[] = [];
      connection.hasConnectionError$.subscribe(val => errors.push(val));

      // An appliance reboot: an hour of refused attempts, one every 5 seconds.
      for (let i = 0; i < 720; i++) {
        const count = mockSocketInstances.length;
        mockSocketInstances[count - 1].simulateClose();
        vi.advanceTimersByTime(4_999);
        expect(mockSocketInstances.length).toBe(count);
        vi.advanceTimersByTime(1);
        expect(mockSocketInstances.length).toBe(count + 1);
      }

      expect(errors).not.toContain(true);
      const last = mockSocketInstances[mockSocketInstances.length - 1];
      last.simulateOpen();
      last.next(handshakeResponse);
      expect(connection.opened.value).toBe(true);
      connection.close();
    });

    it('waits retryDelay between cycles, not only within one', () => {
      const connection = createConnection({ maxRetry: 1 });
      mockSocketInstances[0].simulateClose();
      vi.advanceTimersByTime(retryDelay);
      mockSocketInstances[1].simulateClose();

      // The cycle is exhausted and reported; the next one is not started at once.
      expect(connection.hasExhaustedRetries()).toBe(true);
      expect(mockSocketInstances).toHaveLength(2);
      vi.advanceTimersByTime(retryDelay - 1);
      expect(mockSocketInstances).toHaveLength(2);
      vi.advanceTimersByTime(1);
      expect(mockSocketInstances).toHaveLength(3);
      connection.close();
    });
  });

  describe('the wait between cycles', () => {
    it('ends with close(), rather than opening another socket when it runs out', () => {
      const connection = exhaustRetries({ maxRetry: 1 });
      const before = mockSocketInstances.length;

      connection.close();
      vi.advanceTimersByTime(retryDelay * 3);

      expect(mockSocketInstances).toHaveLength(before);
    });

    it('ends when the gate closes, rather than reporting an error until it runs out', () => {
      const connection = exhaustRetries({ maxRetry: 1 });
      expect(connection.lastErrorMessage.value).not.toBeNull();

      connection.setEnabled(false);

      expect(connection.lastErrorMessage.value).toBeNull();
      vi.advanceTimersByTime(retryDelay * 3);
      expect(mockSocketInstances).toHaveLength(2);
      connection.close();
    });
  });

  describe('closes$', () => {
    const refusal = 'You are not allowed to access this resource';

    function record(connection: TrueNasConnection): ConnectionClose[] {
      const closes: ConnectionClose[] = [];
      connection.closes$.subscribe(close => closes.push(close));
      return closes;
    }

    it('reports a failed attempt with its code', () => {
      const connection = createConnection();
      const closes = record(connection);

      mockSocketInstances[0].simulateClose(1015, '');

      expect(closes).toEqual([{
        code: 1015,
        reason: '',
        message: 'TLS/Certificate error - Certificate may be expired',
        hostname: 'truenas.test',
        wasOpen: false,
        refused: false,
      }]);
      connection.close();
    });

    it('reports a live socket lost', () => {
      const { connection, socket } = establishConnection();
      const closes = record(connection);

      socket.simulateClose(1001, '');

      expect(closes).toEqual([expect.objectContaining({ code: 1001, wasOpen: true, refused: false })]);
      connection.close();
    });

    it('marks a 1008 as refused, with the server reason verbatim', () => {
      const connection = createConnection();
      const closes = record(connection);

      mockSocketInstances[0].simulateOpen();
      mockSocketInstances[0].simulateClose(1008, refusal);

      expect(closes).toEqual([expect.objectContaining({ code: 1008, reason: refusal, refused: true })]);
      connection.close();
    });

    it('does not report sockets the client tore down itself', () => {
      const connection = createConnection({ hostnames: ['host-a', 'host-b'] });
      const closes = record(connection);

      // host-b loses the race and is torn down; its close event arrives after.
      mockSocketInstances[0].simulateOpen();
      mockSocketInstances[0].next(handshakeResponse);
      mockSocketInstances[1].simulateClose(1000, '');
      // The gate closes the winner.
      connection.setEnabled(false);
      mockSocketInstances[0].simulateClose(1000, '');

      expect(closes).toEqual([]);
      connection.close();
    });

    it('completes on close()', () => {
      const connection = createConnection();
      let completed = false;
      connection.closes$.subscribe({ complete: () => completed = true });

      connection.close();

      expect(completed).toBe(true);
    });
  });

  describe('setEndpoint()', () => {
    it('re-points a live connection at the new hostnames and protocol', () => {
      const { connection, socket } = establishConnection();
      const completeSpy = vi.spyOn(socket, 'complete');
      let closedCount = 0;
      connection.closed.subscribe(() => closedCount++);

      connection.setEndpoint({ hostnames: ['new.test'], protocol: 'http:' });

      expect(completeSpy).toHaveBeenCalled();
      // Not still reported open on the old socket while the new one connects.
      expect(connection.opened.value).toBe(false);
      expect(closedCount).toBe(1);
      const next = mockSocketInstances[mockSocketInstances.length - 1];
      expect(next.config.url).toBe(`ws://new.test${websocketPath}`);

      next.simulateOpen();
      next.next(handshakeResponse);
      expect(connection.opened.value).toBe(true);
      expect(connection.hostname.value).toBe('new.test');
      expect(connection.endpoint).toEqual({ hostnames: ['new.test'], protocol: 'http:' });
      connection.close();
    });

    it('accepts its own endpoint back, spread with a change', () => {
      const connection = createConnection();

      connection.setEndpoint({ ...connection.endpoint, protocol: 'http:' });

      const next = mockSocketInstances[mockSocketInstances.length - 1];
      expect(next.config.url).toBe(`ws://truenas.test${websocketPath}`);
      connection.close();
    });

    it('does not count the socket it tore down as an attempt', () => {
      const { connection, socket } = establishConnection();

      connection.setEndpoint({ hostnames: ['new.test'] });
      // A real socket reports its close after `complete()`, from `onclose`.
      socket.simulateClose(1000, '');

      expect(connection.connectionAttempts.value).toBe(0);
      connection.close();
    });

    it('keeps the current protocol when none is given', () => {
      const connection = createConnection({ protocol: 'http:' });

      connection.setEndpoint({ hostnames: ['new.test'] });

      const next = mockSocketInstances[mockSocketInstances.length - 1];
      expect(next.config.url).toBe(`ws://new.test${websocketPath}`);
      connection.close();
    });

    it('does nothing for an unchanged endpoint', () => {
      const { connection } = establishConnection();
      const before = mockSocketInstances.length;

      connection.setEndpoint({ hostnames: ['truenas.test'], protocol: 'https:' });

      expect(mockSocketInstances).toHaveLength(before);
      expect(connection.opened.value).toBe(true);
      connection.close();
    });

    it('only records the endpoint while disabled, and connects there once enabled', () => {
      const connection = createConnection({ enabled: false });

      connection.setEndpoint({ hostnames: ['new.test'] });
      expect(mockSocketInstances).toHaveLength(0);

      connection.setEnabled(true);
      expect(mockSocketInstances[0].config.url).toBe(`wss://new.test${websocketPath}`);
      connection.close();
    });

    it('stays on the new endpoint through later retries', () => {
      const connection = createConnection({ maxRetry: 0 });
      connection.setEndpoint({ hostnames: ['new.test'] });

      mockSocketInstances[mockSocketInstances.length - 1].simulateClose();
      vi.advanceTimersByTime(retryDelay);

      const next = mockSocketInstances[mockSocketInstances.length - 1];
      expect(next.config.url).toBe(`wss://new.test${websocketPath}`);
      connection.close();
    });

    it('tries again after a refusal', () => {
      const connection = createConnection();
      mockSocketInstances[0].simulateOpen();
      mockSocketInstances[0].simulateClose(1008, 'refused');
      const before = mockSocketInstances.length;

      connection.setEndpoint({ hostnames: ['other.test'] });

      expect(mockSocketInstances.length).toBeGreaterThan(before);
      connection.close();
    });

    it('starts a fresh retry budget', () => {
      const connection = exhaustRetries({ maxRetry: 1 });
      expect(connection.hasExhaustedRetries()).toBe(true);

      connection.setEndpoint({ hostnames: ['new.test'] });

      expect(connection.connectionAttempts.value).toBe(0);
      // The old endpoint's error message is part of that budget too.
      expect(connection.lastErrorMessage.value).toBeNull();
      expect(connection.hasExhaustedRetries()).toBe(false);
      connection.close();
    });

    it('races the new endpoint at once, even while waiting between cycles', () => {
      const connection = exhaustRetries({ maxRetry: 1 });
      const before = mockSocketInstances.length;

      connection.setEndpoint({ hostnames: ['new.test'] });

      expect(mockSocketInstances).toHaveLength(before + 1);
      expect(mockSocketInstances[before].config.url).toBe(`wss://new.test${websocketPath}`);
      connection.close();
    });

    it('does not share its hostnames array with the caller', () => {
      const hostnames = ['truenas.test'];
      const connection = createConnection({ hostnames });

      hostnames.push('other.test');

      expect(connection.endpoint.hostnames).toEqual(['truenas.test']);
      expect(Object.isFrozen(connection.endpoint.hostnames)).toBe(true);
      expect(() => (connection.endpoint.hostnames as string[]).push('x')).toThrow();
      connection.close();
    });

    it('rejects an empty hostnames array', () => {
      const connection = createConnection();

      expect(() => connection.setEndpoint({ hostnames: [] })).toThrow(/empty/);
      connection.close();
    });
  });
});
