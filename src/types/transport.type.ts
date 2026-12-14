import type { Observable } from 'rxjs';
import type { TrueNasMessage } from '@/types/truenas-message.type';

/**
 * The scheme used to reach the appliance, in `location.protocol` form.
 *
 * Colon included, so a caller served *by the appliance* can pass
 * `location.protocol` unchanged. That equivalence only holds same-origin: this
 * value is spliced onto the hostname the client connects to, so a page served
 * from somewhere else must say what the appliance uses, not what it uses.
 */
export type ApplianceProtocol = 'http:' | 'https:';

/**
 * Both schemes fall back to the encrypted option rather than the plaintext one.
 *
 * TypeScript admits only the two members, but `createTrueNasClient` is a
 * published entry point and `location.protocol` is a `string` — genuinely
 * `file:` for a locally opened page, `chrome-extension:` in an extension.
 * Written the other way round, those would select `ws://` for credentials and
 * plaintext `http://` for discovery.
 */
export function httpScheme(protocol: ApplianceProtocol): 'http:' | 'https:' {
  return protocol === 'http:' ? 'http:' : 'https:';
}

/** As {@link httpScheme}, for the websocket half. */
export function socketScheme(protocol: ApplianceProtocol): 'ws:' | 'wss:' {
  return protocol === 'http:' ? 'ws:' : 'wss:';
}

/**
 * Where the connection points: the hostnames it races and the appliance's scheme.
 * Passed to `connection.setEndpoint()` to re-point a live client.
 */
export interface ConnectionEndpoint {
  /**
   * Hostnames to race, as for `createTrueNasClient`. Must not be empty.
   * Readonly so `connection.endpoint` can be spread back into `setEndpoint`.
   */
  hostnames: readonly string[];
  /** Defaults to the connection's current protocol. */
  protocol?: ApplianceProtocol;
}

/**
 * How the connection retries. Reconnecting never stops on its own — only a
 * refusal (1008), `setEnabled(false)` or `close()` stops it; these set its pace.
 */
export interface ReconnectOptions {
  /** Milliseconds between attempts that failed to open. Defaults to 10 000. */
  retryDelay?: number;
  /**
   * Retries per hostname before the connection reports an error state
   * (`hasConnectionError$`) and starts the next cycle. Defaults to 3.
   * `Infinity` reports none for attempts that fail to open; losing a live
   * socket still reports one until a socket opens again.
   */
  maxRetry?: number;
}

/**
 * A seam over the connection's traffic, for a debug panel or for mocking calls
 * in a running app. It sees what every part of the client writes and reads.
 */
export interface ConnectionInterceptor {
  /**
   * Called with every frame before it is written, the connection's own
   * `core.set_options` and `core.ping` included. Return `false` to keep a frame
   * given to `send` off the socket and answer it through `injected$` instead;
   * the connection's own frames are written regardless.
   */
  outgoing?(message: TrueNasMessage): boolean | void;
  /** Called with every frame `messages()` emits, injected ones included. */
  incoming?(message: TrueNasMessage): void;
  /** Frames read as if the appliance sent them; delivered on a later tick. */
  injected$?: Observable<TrueNasMessage>;
}

/**
 * What carries the connection's JSON-RPC frames: a WebSocket by default, or
 * whatever a {@link TransportFactory} builds, such as a WebRTC DataChannel.
 */
export interface TrueNasTransport {
  /**
   * The frames the appliance sends, parsed. The connection subscribes once, as
   * soon as it builds the transport, and that subscription starts it; every
   * reader inside the client shares it, so it need not be multicast.
   */
  messages(): Observable<TrueNasMessage>;
  /**
   * Writes one frame. Only called once the transport has reported `opened()`.
   * Deliver its answer after `next()` returns, as a network would: a call is
   * written before the client listens for the answer, so one given from
   * inside `next()` is lost.
   */
  next(message: TrueNasMessage): void;
  /**
   * Closes it. Called on every teardown: a lost race, a close or timeout,
   * `setEnabled(false)`, `setEndpoint()` and `close()`.
   */
  complete(): void;
}

/** Where a {@link TransportFactory} connects: one of the endpoint's hostnames. */
export interface TransportTarget {
  /** One entry of the endpoint's `hostnames`, as the caller gave it. */
  hostname: string;
  protocol: ApplianceProtocol;
  /** The path the default WebSocket would open, e.g. `/api/v27.0.0`. */
  path: string;
}

/**
 * How a transport tells the connection what happened to it. Call `opened()`
 * once, when frames can flow, and `closed()` once, when they no longer can.
 */
export interface TransportEvents {
  opened(): void;
  /**
   * `code` is read as a WebSocket close code, which decides what the connection
   * does next. A transport without codes of its own reports 1006 for a channel
   * lost or failed to open, and 1008 when the remote side refuses the client:
   * that one is terminal, and nothing reconnects until the caller asks.
   */
  closed(event: { code: number; reason: string }): void;
}

/**
 * Builds a transport to one target. The connection calls it once per hostname
 * on every attempt, races them as it does WebSockets, and keeps the first to
 * report `opened()`.
 */
export type TransportFactory = (target: TransportTarget, events: TransportEvents) => TrueNasTransport;

/** How the connection is set up, beside how it reconnects. */
export interface ConnectionOptions extends ReconnectOptions {
  /** See {@link ConnectionInterceptor}. Unset (the default), nothing is intercepted. */
  interceptor?: ConnectionInterceptor;
  /**
   * What carries the frames; see {@link TransportFactory}. Unset (the default),
   * a WebSocket to `ws://` or `wss://` + hostname + path. `createTrueNasClient`
   * requires `version` alongside it, as version discovery is plain HTTP.
   */
  transport?: TransportFactory;
  /**
   * Milliseconds a transport has to report `opened()` before the attempt counts
   * as failed. Defaults to 10 000; a DataChannel set up through TURN may need longer.
   * At most 2 147 483 647 (about 24.8 days), the longest delay a timer honours.
   */
  openTimeout?: number;
  /**
   * How many requests may await an answer at once; beyond it they wait, in
   * order, for an answer to make room. Unset (the default), nothing waits.
   * Middleware refuses calls past 20 per connection on current releases, so an
   * app that bursts past that sets 20. Every frame the client writes counts, its
   * `core.ping` included (skipped, not queued, while every place is taken).
   * Calls waiting when a socket is lost are held until the session is
   * authenticated again; `connection.refuseHeldCalls()` ends them instead.
   */
  maxConcurrentCalls?: number;
}

/** One socket closing, as `connection.closes$` reports it. */
export interface ConnectionClose {
  /** The WebSocket close code, or the one a custom transport reported; see {@link TransportEvents}. */
  code: number;
  /** The server's reason text, verbatim; often empty. */
  reason: string;
  /** This client's rendering of the code (or of an HTTP status in the reason). */
  message: string;
  hostname: string;
  /** `false` for an attempt that never opened, `true` for a live socket lost. */
  wasOpen: boolean;
  /**
   * The appliance refused this client (1008, e.g. not in Allowed IP Addresses).
   * The connection does not retry after it; `setEnabled` or `setEndpoint` asks again.
   */
  refused: boolean;
}
