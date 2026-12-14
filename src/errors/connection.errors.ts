/**
 * A call, job start or tracked job that ended without an answer because its
 * socket closed after the request was written. Its outcome is unknown:
 * middleware may or may not have run it.
 *
 * Contrast `TrueNasApiError`, which is middleware refusing the call, so
 * nothing was done. A caller that resumes after a dropped socket checks for
 * this, reads the appliance's state again, and decides from that.
 *
 * Calls not yet written when a socket closes do not fail with this; they go
 * out on the next socket, as before.
 */
export class ConnectionLostError extends Error {
  constructor(
    /** The method whose answer was lost. */
    readonly method: string,
    message = `The connection was lost before '${method}' was answered; it may or may not have run`,
  ) {
    super(message);
    this.name = 'ConnectionLostError';
    // Preserve `instanceof` across down-level compilation targets.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * A call, job start or tracked job still pending when the client was closed
 * with `close()`, or made after. A `ConnectionLostError`, as its outcome is
 * just as unknown: it may have been written before the close.
 */
export class ClientClosedError extends ConnectionLostError {
  constructor(method: string) {
    super(method, `The client was closed before '${method}' was answered; it may or may not have run`);
    this.name = 'ClientClosedError';
  }
}
