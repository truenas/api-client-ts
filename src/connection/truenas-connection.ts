import {
  EMPTY,
  BehaviorSubject,
  Observable,
  Subject,
  timeout,
  TimeoutError,
  takeUntil,
  retry,
  race,
  take,
  timer,
  interval,
  tap,
  filter,
  switchMap,
  catchError,
  of,
  startWith,
  map,
  concat,
  throwError,
  shareReplay,
  distinctUntilChanged,
  skip,
  merge,
  share,
  observeOn,
  asapScheduler,
  Subscription,
  defer,
} from 'rxjs';
import { ClientClosedError, ConnectionLostError } from '@/errors/connection.errors';
import { Logger, noopLogger } from '@/logger';
import { TrueNasMessage } from '@/types/truenas-message.type';
import { createJsonRpcMessage } from '@/utils/jsonrpc.utils';
import { getCloseMessage, policyViolationCloseCode } from '@/utils/truenas-connection.utils';
import { CallLimiter } from '@/connection/call-limiter';
import { webSocketTransport } from '@/connection/web-socket-transport';
import type {
  ApplianceProtocol,
  ConnectionInterceptor,
  ConnectionClose,
  ConnectionEndpoint,
  TransportFactory,
  TrueNasTransport,
} from '@/types/transport.type';

// helper types
interface ActiveConnection {
  ws: TrueNasTransport;
  hostname: string;
}

interface ConnectionError extends Error {
  hostname?: string;
  /** The transport's close code, when the failure came from a close rather than a timeout. */
  closeCode?: number;
  /**
   * The server's own reason text, verbatim. `message` is this client's rendering
   * of the code and loses what the appliance actually said — for a policy close
   * that is the difference between "policy violation" and which policy.
   */
  closeReason?: string;
  /** Whether the socket had opened; a lost live socket reconnects without waiting. */
  wasOpen?: boolean;
}

/** Frozen, with its own copy of the hostnames: see `resolveEndpoint`. */
type ResolvedEndpoint = Readonly<Required<ConnectionEndpoint>>;

type Connection =
  | ActiveConnection & { state: 'active' }
  | ConnectionError & { state: 'error' }
  | { state: 'closed' };

const tenSeconds = 10 * 1000;
/** The longest delay `setTimeout` and `setInterval` honour. */
const maxTimerDelay = 2_147_483_647;
const twentySeconds = 20 * 1000;

export class TrueNasConnection {
  // compatibility properties
  opened = new BehaviorSubject(false);
  closed = new Subject<void>();
  hostname = new BehaviorSubject<string>('');
  ws!: TrueNasTransport;
  connectionAttempts = new BehaviorSubject<number>(0);
  lastErrorMessage = new BehaviorSubject<string | null>(null);

  /**
   * emits when the connection is manually closed.
   */
  closeConnection = new Subject<void>();

  /**
   * the connection only establishes a socket while this gate is `true`. consumers
   * flip it via `setEnabled()` (the app maps `SystemState.Active -> true`).
   */
  private enabled$ = new BehaviorSubject<boolean>(false);

  /** Replaced in the constructor, before anything subscribes. See `setEndpoint()`. */
  private endpoint$ = new BehaviorSubject<ResolvedEndpoint>(resolveEndpoint([], 'https:'));

  /** The endpoint the last attempt raced; a different one starts with `closed`. */
  private lastAttempted: ResolvedEndpoint | null = null;

  /** Protected so the testing entry's `FakeConnection` can script closes. */
  protected readonly closesSubject = new Subject<ConnectionClose>();

  /**
   * Every socket close this client did not cause itself: failed attempts, lost
   * connections and refusals, each with its code. Tearing a socket down through
   * `setEnabled(false)`, `setEndpoint()` or `close()` does not report one, nor
   * does an attempt that times out unanswered after `openTimeout`, as nothing closed.
   */
  closes$: Observable<ConnectionClose> = this.closesSubject.asObservable();

  /**
   * observable which emits the current gate value and only emits again when it changes.
   */
  enabledChange$ = this.enabled$.pipe(distinctUntilChanged());

  /**
   * observable that handles the entire connection lifecycle.
   */
  connection$ = this.enabledChange$.pipe(
    switchMap(enabled => {
      if (!enabled) {
        return of(closedConnection);
      }
      // Each endpoint change tears down the current attempt and starts one on the
      // new endpoint. `closed` goes first, so the old socket is not reported open
      // and the old endpoint's error is cleared; compared against the last
      // attempt rather than the last emission, as `retry` resubscribes here.
      return this.endpoint$.pipe(
        distinctUntilChanged(sameEndpoint),
        switchMap(endpoint => {
          const changed = this.lastAttempted !== null && !sameEndpoint(this.lastAttempted, endpoint);
          this.lastAttempted = endpoint;
          const attempt = this.attempt(endpoint);
          return changed ? attempt.pipe(startWith(closedConnection)) : attempt;
        }),
      );
    }),
    switchMap((connection): Observable<Connection> => {
      // if the connection we received is a closed connection from upstream,
      // we just need to pass that along.
      if (connection.state !== 'active') {
        return of(connection);
      }

      // initialize the websocket if it's active and, upon
      // receiving confirmation that it's active, return it.
      const initMessage = createJsonRpcMessage('core.set_options', [
        { legacy_jobs: false },
      ]);

      // Listening before writing, so an answer given from inside `next()` is
      // not lost; the open would otherwise hang with no timeout left to end it.
      const answered = this.framesOf(connection.ws).pipe(
        filter(msg => msg.id === initMessage.id && !msg.method),
        take(1),
        map(() => connection),
      );
      const write = defer(() => {
        this.interceptor?.outgoing?.(initMessage);
        connection.ws.next(initMessage);
        return EMPTY;
      });
      return merge(answered, write);
    }),
    // in the event of an error, do two things:
    //   1. emit an errored connection downstream to inform consumers that
    //      the connection is dead.
    //   2. re-throw an error so the downstream `retry` will re-subscribe.
    catchError((err: ConnectionError): Observable<Connection> => {
      this.logger.error('All connections failed - retrying', { message: err?.message, hostname: err?.hostname });
      return concat(
        of<Connection>(
          makeConnectionError(
            err.message,
            err.hostname,
            err.closeCode,
            err.closeReason
          )
        ),
        throwError(() => err)
      );
    }),
    // A lost live socket reconnects at once. A cycle that never opened waits
    // `retryDelay` like any other attempt; without it the next cycle's first
    // attempt followed the last one back to back. Nothing upstream is
    // subscribed during the wait, so a gate or endpoint change ends it early.
    retry({
      delay: (err: ConnectionError | null) =>
        err?.wasOpen
          ? of(null)
          : race(
              timer(this.retryDelay),
              this.enabledChange$.pipe(skip(1)),
              this.endpoint$.pipe(skip(1)),
            ),
    }),
    // start with a closed connection.
    startWith<Connection>(closedConnection),
    // Above `shareReplay`, whose `refCount: false` subscription would otherwise
    // outlive `close()` and let a pending retry wait open another socket.
    takeUntil(this.closeConnection),
    // prevent multiple subscriptions from re-evaluating the entire pipeline.
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  /**
   * observable which is either the current transport used for the connection (a WebSocket
   * unless `transport` says otherwise) or `null` if the connection is closed or errored for any reason.
   */
  ws$: Observable<TrueNasTransport | null> = this.connection$.pipe(
    map(conn => conn.state === 'active' ? conn.ws : null),
  );

  /**
   * current hostname we used to build the URL for this connection.
   */
  hostname$: Observable<string | null> = this.connection$.pipe(
    map(conn => conn.state === 'active' ? conn.hostname : null),
  );

  /**
   * emits error messages from the connection pipeline. this is used to derive the
   * corresponding compatibility property.
   */
  lastErrorMessage$: Observable<string | null> = this.connection$.pipe(
    map(conn => conn.state === 'error' ? conn.message : null),
  );

  /**
   * emits when the connection state *changes*, so it'll never emit `true` twice
   * in a row nor `false` twice in a row.
   */
  opened$: Observable<boolean> = this.connection$.pipe(
    map(conn => conn.state),
    distinctUntilChanged(),
    map(state => state === 'active'),
  );

  /**
   * emits when the connection state goes from open to closed.
   */
  closed$: Observable<void> = this.connection$.pipe(
    map(conn => conn.state),
    distinctUntilChanged(),
    filter(state => state === 'closed' || state === 'error'),
    map(() => { }),
  );

  /**
   * whether to display a connection error to the user — the **live** signal.
   *
   * `true` only while `connection$` is currently a `ConnectionError`, meaning the entire race +
   * retry cycle has been exhausted for all hostnames right now; it flips back to `false` once a
   * connection is re-established. individual socket losses during a race are expected and not surfaced.
   *
   * NOTE: this is NOT the same as the `hasExhaustedRetries()` method, which is a **cumulative**
   * snapshot (see there). The two can disagree — prefer this observable for "is the connection
   * errored right now?".
   */
  hasConnectionError$: Observable<boolean> = this.connection$.pipe(
    map(conn => conn.state === 'error'),
    takeUntil(this.closeConnection),
  );

  /** What the appliance sends, on whichever socket is current. */
  private readonly socketMessages$ = this.ws$.pipe(
    filter(ws => ws !== null),
    switchMap(ws => this.framesOf(ws).pipe(
      catchError(() => EMPTY),
    )),
  );

  /** Answers given here, to calls ended without being sent. See `refuseHeldCalls()`. */
  private readonly refusals$ = new Subject<TrueNasMessage>();

  /**
   * Each transport's `messages()`, subscribed once and shared by every reader,
   * so a transport whose subscriptions replace one another (a DataChannel's
   * `onmessage`) still reaches them all. See `framesOf()`.
   */
  private readonly sharedFrames = new WeakMap<TrueNasTransport, Observable<TrueNasMessage>>();

  /** Each request written to a socket and not answered yet, by id: that socket. */
  private readonly written = new Map<string, TrueNasTransport>();

  /**
   * The ids of requests whose socket closed before they were answered. See
   * `lost()`. Protected so the testing entry's `FakeConnection` can report its
   * own simulated closes.
   */
  protected readonly lostRequests = new Subject<string>();

  /** Set by `close()`; nothing is written after it. */
  private isClosed = false;

  /**
   * observable which always emits messages from the current socket, the
   * refusals `refuseHeldCalls()` gives, and the frames an `interceptor`
   * injects. Completes on `close()`. Assigned in the constructor, which has it.
   */
  messages$: Observable<TrueNasMessage>;

  /** Set when `maxConcurrentCalls` is; see there. */
  private readonly limiter: CallLimiter | null;

  constructor(
    initialEnabled: boolean,
    hostnames: string[],
    readonly systemUuid: string,
    readonly websocketPath: string,
    readonly systemName?: string,
    readonly retryDelay: number = tenSeconds,
    readonly maxRetry: number = 3,
    readonly logger: Logger = noopLogger,
    protocol: ApplianceProtocol = 'https:',
    /** Sees every frame in and out, and can answer in the appliance's place. */
    private readonly interceptor?: ConnectionInterceptor,
    /**
     * How many requests may await an answer at once; the rest wait their turn.
     * Unset, nothing is held back. See `ConnectionOptions.maxConcurrentCalls`.
     */
    readonly maxConcurrentCalls?: number,
    /** What carries the frames; a WebSocket by default. See `ConnectionOptions.transport`. */
    private readonly transport: TransportFactory = webSocketTransport,
    /** How long a transport has to open before the attempt fails. */
    readonly openTimeout: number = tenSeconds,
  ) {
    if (maxConcurrentCalls !== undefined && !(Number.isInteger(maxConcurrentCalls) && maxConcurrentCalls > 0)) {
      throw new Error(`maxConcurrentCalls must be a positive integer, got ${String(maxConcurrentCalls)}`);
    }
    // Timers clamp a delay past 2^31 - 1 ms to 1 ms, which would time out every attempt.
    if (!(Number.isFinite(openTimeout) && openTimeout > 0 && openTimeout <= maxTimerDelay)) {
      throw new Error(
        `openTimeout must be a positive number of milliseconds up to ${maxTimerDelay}, got ${String(openTimeout)}`,
      );
    }
    this.limiter = maxConcurrentCalls === undefined
      ? null
      : new CallLimiter(maxConcurrentCalls, message => this.writeToNextSocket(message));
    // Injected frames arrive on a later tick, as the appliance's would: a verb
    // writes its call before it listens for the answer, so an answer given
    // inside `outgoing` would be lost.
    const messages = interceptor?.injected$
      ? merge(this.socketMessages$, this.refusals$, interceptor.injected$.pipe(observeOn(asapScheduler), share()))
      : merge(this.socketMessages$, this.refusals$);
    // Ended by `close()` rather than left to its inputs: `refusals$` and
    // `injected$` never complete on their own.
    this.messages$ = defer(() => this.isClosed ? EMPTY : messages.pipe(takeUntil(this.closeConnection)));
    this.endpoint$.next(resolveEndpoint(hostnames, protocol));

    this.trackWrittenRequests();

    // Ping while a socket exists, and only then: a socket arriving starts a
    // fresh 20-second interval, a socket going away (or the gate closing) ends
    // it, and `closeConnection` ends everything. The timer is derived from
    // `ws$` rather than run alongside it because the old always-on interval,
    // filtered at each tick, pinged identically but pended for the
    // connection's whole life, socket or not — invisible against an appliance,
    // and inside a test harness's zone the reason a fixture never settled: the
    // testing entry's `FakeConnection` never yields a socket, so every one held
    // a live timer.
    this.ws$.pipe(
      switchMap(ws => ws ? interval(twentySeconds).pipe(map(() => ws)) : EMPTY),
      takeUntil(this.closeConnection),
    ).subscribe(ws => {
      const ping = createJsonRpcMessage('core.ping');
      // Middleware counts the ping among the calls it holds. With every place
      // taken it is skipped rather than queued: the calls in flight keep the
      // socket busy, and a ping queued behind them could outlive its socket.
      if (this.limiter && !this.limiter.tryTrack(ping.id ?? '')) {
        this.logger.debug('Skipping core.ping: every concurrent call place is taken');
        return;
      }
      this.interceptor?.outgoing?.(ping);
      ws.next(ping);
    });

    if (this.limiter) {
      const limiter = this.limiter;
      this.socketMessages$.pipe(takeUntil(this.closeConnection)).subscribe(message => {
        limiter.received(message);
      });
      let wasOpen = false;
      this.opened$.pipe(takeUntil(this.closeConnection)).subscribe(isOpen => {
        if (wasOpen && !isOpen) {
          limiter.socketLost();
        }
        wasOpen = isOpen;
      });
    }

    if (interceptor?.incoming) {
      const incoming = interceptor.incoming.bind(interceptor);
      this.messages$.pipe(takeUntil(this.closeConnection)).subscribe(message => incoming(message));
    }

    // compatibility property subscriptions
    this.opened$.subscribe(val => this.opened.next(val));
    this.closed$.subscribe(() => this.closed.next());
    this.hostname$.pipe(filter(Boolean)).subscribe(name => this.hostname.next(name));
    // we assign `ws` here for compatibility with downstream consumers, since they expect
    // a plain property. ideally, this would be reactive, but this is a compat property.
    //
    // `ws` and `hostname` hold their last good value: both are taken through
    // `filter(Boolean)`, so nothing clears them when a connection ends. That used
    // to be temporary because a reconnect replaced them; after a refusal there is
    // no reconnect, so `ws` names a completed socket until the caller connects
    // again. Read `opened` for whether either still means anything.
    this.ws$.pipe(filter(Boolean)).subscribe(ws => this.ws = ws);
    this.lastErrorMessage$.subscribe(msg => this.lastErrorMessage.next(msg));

    this.enabled$.next(initialEnabled);
  }

  /** The hostnames and protocol the connection currently points at. */
  get endpoint(): ResolvedEndpoint {
    return this.endpoint$.value;
  }

  /** The appliance's scheme; changed through `setEndpoint()`. */
  get protocol(): ApplianceProtocol {
    return this.endpoint$.value.protocol;
  }

  /**
   * Re-points the connection, e.g. after the appliance's GUI address or
   * protocol changes. Any open socket is closed and, while enabled, the new
   * hostnames are raced at once; an unchanged endpoint does nothing. The
   * websocket path stays, so a different API version needs a new client.
   */
  setEndpoint(endpoint: ConnectionEndpoint): void {
    if (endpoint.hostnames.length === 0) {
      throw new Error('Cannot point the connection at an empty hostnames array');
    }
    const next = resolveEndpoint(endpoint.hostnames, endpoint.protocol ?? this.protocol);
    if (sameEndpoint(next, this.endpoint$.value)) return;

    // The retry budget belongs to the old endpoint.
    this.connectionAttempts.next(0);
    this.endpoint$.next(next);
  }

  /**
   * whether the connection has exhausted its retries — the **cumulative** snapshot, read
   * synchronously. (Formerly `hasConnectionError()`; renamed to disambiguate it from the
   * live `hasConnectionError$` observable, with which it can disagree.)
   *
   * `true` when the lifetime `connectionAttempts` count exceeds `hostnames.length * maxRetry`,
   * OR when an error message is currently set. Ported from the source (tncui) behavior.
   */
  hasExhaustedRetries(): boolean {
    const attemptsExhausted =
      this.connectionAttempts.value > this.endpoint.hostnames.length * this.maxRetry;

    const hasErrorMessage = this.lastErrorMessage.value !== null;

    return attemptsExhausted || hasErrorMessage;
  }

  /**
   * enables or disables the connection gate. the app calls this when its `SystemState`
   * changes (mapping `SystemState.Active -> true`, everything else -> `false`).
   *
   * This is also how a caller asks for another attempt after the appliance has
   * refused the client — nothing reconnects on its own from there. The gate is
   * `distinctUntilChanged`, so re-asserting `true` while it is already `true`
   * does nothing: the round trip through `false` is what asks again.
   */
  setEnabled(enabled: boolean): void {
    this.enabled$.next(enabled);
  }

  /**
   * compatibility method which just returns the public `messages$` observable.
   * this is used in a few places in the codebase that relied upon the old implementation.
   */
  messages() {
    return this.messages$;
  }

  /**
   * sends a message over the current websocket OR queues it to send once
   * the next websocket is opened. messages sent via `send` will not be lost until after
   * the next `closed$` emission.
   *
   * With `maxConcurrentCalls` set, a request beyond the limit waits for an
   * answer to make room. Unsubscribing the returned handle takes back a frame
   * not written yet, waiting or queued.
   */
  send(message: TrueNasMessage): Subscription {
    // A frame the interceptor keeps is never written, so there is nothing left
    // for a caller to give up on: an already-closed handle says so. Nor is one
    // sent after `close()`.
    if (this.isClosed || this.interceptor?.outgoing?.(message) === false) {
      return Subscription.EMPTY;
    }
    // Asked before the limiter: a kept frame is answered through `injected$`,
    // never by the socket, so it must not hold a place nothing would free.
    return this.limiter ? this.limiter.send(message) : this.writeToNextSocket(message);
  }

  /**
   * Lets calls held from a lost socket go out again. The client calls this
   * whenever the session is authenticated, so a consumer does not need to;
   * a no-op without `maxConcurrentCalls`, or with nothing held.
   *
   * Calls waiting for a place when a socket is lost are held, not sent on the
   * next one: a new socket starts signed out, so middleware would refuse them
   * with `ENOTAUTHENTICATED`.
   */
  releaseHeldCalls(): void {
    this.limiter?.release();
  }

  /**
   * Ends every call held from a lost socket without sending it, answering each
   * on `messages()` with the refusal middleware would have given it on a socket
   * that is not signed in: `ENOTAUTHENTICATED`. Returns how many it ended.
   *
   * For an app whose next sign-in may be a different user than the one who made
   * those calls, e.g. a password prompt after the session was lost. Call it
   * before that sign-in; otherwise the calls go out once it succeeds. A no-op
   * while nothing is held, so a healthy session's waiting calls are not touched.
   */
  refuseHeldCalls(): number {
    const ids = this.limiter?.takeHeld() ?? [];
    ids.forEach(id => this.refusals$.next(notAuthenticatedRefusal(id)));
    return ids.length;
  }

  /**
   * Never emits; errors once the request `requestId` is lost with the socket it
   * was written to, with a `ConnectionLostError`, or once the connection is
   * closed, with a `ClientClosedError`, at once if it already was. Without
   * `requestId`, only the close ends it.
   *
   * A request not written yet when a socket closes is not lost: it goes out on
   * the next one. Subscribe in the same synchronous tick as `send`, as a reply
   * is listened for, since a loss is only reported to whoever listens when it
   * happens.
   */
  lost(method: string, requestId?: string): Observable<never> {
    return defer(() => {
      if (this.isClosed) {
        return throwError(() => new ClientClosedError(method));
      }
      const closed = this.closeConnection.pipe(
        map((): never => { throw new ClientClosedError(method); }),
      );
      if (requestId === undefined) {
        return closed;
      }
      const lostWithSocket = this.lostRequests.pipe(
        filter(id => id === requestId),
        map((): never => { throw new ConnectionLostError(method); }),
      );
      return merge(lostWithSocket, closed);
    });
  }

  /** What `ws` receives, through the one subscription `createSocket` shares. */
  private framesOf(ws: TrueNasTransport): Observable<TrueNasMessage> {
    return this.sharedFrames.get(ws) ?? ws.messages();
  }

  /** Writes to the current socket, or to the next one once it opens. */
  private writeToNextSocket(message: TrueNasMessage): Subscription {
    return this.ws$.pipe(
      filter(ws => ws !== null),
      take(1),
    ).subscribe(ws => {
      if (isRequest(message)) {
        this.written.set(String(message.id), ws);
      }
      ws.next(message);
    })
  }

  /**
   * Keeps `written` in step with the sockets: an answer removes its request,
   * and a socket going away, whether lost or torn down by the gate or an
   * endpoint change, reports every request written to it as lost.
   */
  private trackWrittenRequests(): void {
    this.socketMessages$.pipe(takeUntil(this.closeConnection)).subscribe(message => {
      if (message.id !== undefined && message.id !== null && !message.method) {
        this.written.delete(String(message.id));
      }
    });

    let current: TrueNasTransport | null = null;
    this.ws$.pipe(takeUntil(this.closeConnection)).subscribe(ws => {
      const gone = current;
      current = ws;
      if (gone && gone !== ws) {
        const lostIds = [...this.written].filter(([, socket]) => socket === gone).map(([id]) => id);
        lostIds.forEach(id => this.written.delete(id));
        lostIds.forEach(id => this.lostRequests.next(id));
      }
    });
  }

  /**
   * manually closes this connection and prevents it from retrying/opening any more.
   * Every call still pending fails with a `ClientClosedError` (see `lost()`),
   * and `messages()` completes.
   */
  close() {
    if (this.isClosed) return;
    this.isClosed = true;
    this.written.clear();
    this.closeConnection.next();
    this.closeConnection.complete();
    this.closesSubject.complete();
  }

  /**
   * helper method which creates an `Observable` which emits an `ActiveConnection`
   * after it establishes a connection to the given hostname. the observable will emit an
   * error if the connection is never established and will not complete until unsubscribed from or closed.
   */
  private createSocket(hostname: string, protocol: ApplianceProtocol): Observable<ActiveConnection> {
    // track whether a socket has actually been opened and emitted by the observable.
    // this controls the `retry` operator at the end of this pipeline.
    let hasOpened = false;

    return new Observable<ActiveConnection>(subscriber => {
      // A transport may report itself open from inside the factory, before
      // there is a `ws` to hand on; that open is announced once it returns.
      let built = false;
      let openedEarly = false;
      const announceOpen = (transport: TrueNasTransport) => {
        hasOpened = true;
        // a successful open means we're no longer in an error state, so reset the
        // running attempt count. otherwise it climbs across reboots and
        // eventually fixes `hasExhaustedRetries` to `true` permanently.
        this.connectionAttempts.next(0);
        subscriber.next({ ws: transport, hostname, });
      };

      const ws = this.transport({ hostname, protocol, path: this.websocketPath }, {
        opened: () => {
          // Torn down already (lost race, timeout, gate): an open now is not
          // this attempt's, and must not reset the count or stop its retries.
          if (subscriber.closed) return;
          if (built) {
            announceOpen(ws);
          } else {
            openedEarly = true;
          }
        },
        closed: event => {
          const reason = event.reason || '';
          const errorMessage = getCloseMessage(event.code, reason);

          // A closed subscriber means this client tore the socket down itself
          // (lost race, gate, endpoint, `close()`): neither an attempt to count
          // nor news to report. Sockets count individually, in parallel, because
          // `hasExhaustedRetries` wants the *total* number.
          if (!subscriber.closed) {
            this.connectionAttempts.next(this.connectionAttempts.value + 1);
            this.closesSubject.next({
              code: event.code,
              reason,
              message: errorMessage,
              hostname,
              wasOpen: hasOpened,
              refused: event.code === policyViolationCloseCode,
            });
          }

          subscriber.error({
            ...makeConnectionError(errorMessage, hostname, event.code, reason),
            wasOpen: hasOpened,
          });
        },
      });

      // create a subscription to get the transport to open, since a websocket is lazy,
      // but ignore all errors since this is just to kick `opened` off.
      // when the transport dies, this will complete.
      built = true;
      const frames = ws.messages().pipe(share());
      this.sharedFrames.set(ws, frames);
      const startupSub = frames.subscribe({
        error: () => { }
      });
      if (openedEarly && !subscriber.closed) {
        announceOpen(ws);
      }

      return () => {
        // make sure we clean up the startup subscription here
        startupSub.unsubscribe();
        ws.complete();
      }
    }).pipe(
      // retry logic:
      //   * if a connection is not established in `openTimeout`, consider that an error.
      //     Counted here: rxjs never closes a socket still connecting, so no
      //     close event reliably follows, and one that does finds `subscriber`
      //     closed. Nothing on `closes$` either: nothing closed.
      timeout({
        first: this.openTimeout,
        with: info => {
          this.connectionAttempts.next(this.connectionAttempts.value + 1);
          return throwError(() => new TimeoutError(info));
        },
      }),
      retry({
        //   * while still *establishing*: wait `retryDelay` before trying again, giving up
        //     after `maxRetry` retries.
        count: this.maxRetry,
        //   * we use a custom `delay` function here to ensure no retries are performed
        //     once a socket is *opened*.
        //     basically: a later death must propagate out rather than being retried
        //     so it can be handled by the `connection$` observable.
        delay: (error: unknown) => {
          if (hasOpened) {
            return throwError(() => error);
          }
          return timer(this.retryDelay);
        }
      }),
    );
  }

  /** One attempt at `endpoint`: the race, with a refusal turned into a value. */
  private attempt(endpoint: ResolvedEndpoint): Observable<Connection> {
    return this.connect(endpoint).pipe(
      map((conn) => makeActiveConnection(conn.ws, conn.hostname)),
      // A refusal becomes a value here rather than an error, so it never
      // reaches the `retry` in `connection$` and nothing reconnects on its own.
      //
      // Handled at this depth on purpose: letting it out completes the
      // pipeline and unsubscribes `enabledChange$`, and `setEnabled` (or
      // `setEndpoint`) is how an app asks for another attempt once the network
      // changes. Not retrying is a statement about what this client does on
      // its own; it is not a reason to refuse the caller asking again.
      catchError((err: ConnectionError) =>
        isTerminalClose(err)
          ? of<Connection>(
              makeConnectionError(
                err.message,
                err.hostname,
                err.closeCode,
                err.closeReason
              )
            )
          : throwError(() => err)
      )
    );
  }

  /**
   * helper function which actually performs the parallel connection `race`.
   */
  private connect(endpoint: ResolvedEndpoint): Observable<ActiveConnection> {
    return race(
      endpoint.hostnames.map(hostname => this.createSocket(hostname, endpoint.protocol))
    ).pipe(
      tap(conn => this.logger.debug(`TrueNas socket opened to ${conn.hostname}.`)),
      takeUntil(this.closeConnection),
    );
  }
}

/**
 * helper function which wraps a socket and hostname into an active `Connection`.
 */
const makeActiveConnection = (ws: TrueNasTransport, hostname: string): Connection => ({
  ws,
  hostname,
  state: 'active',
});

/**
 * helper function which wraps a message and hostname into an errored `Connection`.
 */
const makeConnectionError = (
  message: string,
  hostname?: string,
  closeCode?: number,
  closeReason?: string
): Connection => ({
  name: 'ConnectionError',
  message,
  hostname,
  closeCode,
  closeReason,
  state: 'error',
});

/**
 * Whether this failure is the appliance refusing the client outright, rather
 * than something a later attempt could succeed at.
 */
const isTerminalClose = (err: ConnectionError | null | undefined): boolean =>
  err?.closeCode === policyViolationCloseCode;

/** A frozen copy, so neither the caller's array nor `endpoint`'s can move it. */
const resolveEndpoint = (hostnames: readonly string[], protocol: ApplianceProtocol): ResolvedEndpoint =>
  Object.freeze({ hostnames: Object.freeze([...hostnames]), protocol });

const sameEndpoint = (a: ResolvedEndpoint, b: ResolvedEndpoint): boolean =>
  a.protocol === b.protocol
  && a.hostnames.length === b.hostnames.length
  && a.hostnames.every((hostname, i) => hostname === b.hostnames[i]);

/**
 * The answer middleware gives a call on a socket that is not signed in: the
 * versioned endpoint's error frame, `ENOTAUTHENTICATED` in `data`.
 */
const notAuthenticatedRefusal = (id: string): TrueNasMessage => ({
  jsonrpc: '2.0',
  id,
  error: {
    code: -32001,
    message: 'Method call error',
    data: {
      // `ErrnoMixin.ENOTAUTHENTICATED` in truenas_api_client.
      error: 207,
      errname: 'ENOTAUTHENTICATED',
      reason: 'The session this call was made in ended before it could be sent.',
      extra: null,
      trace: null,
    },
  },
});

/** A frame that expects an answer: one with an `id` and a `method`. */
const isRequest = (message: TrueNasMessage): boolean =>
  message.id !== undefined && message.id !== null && Boolean(message.method);

/**
 * the canonical closed connection.
 */
const closedConnection: Connection = { state: 'closed' };
