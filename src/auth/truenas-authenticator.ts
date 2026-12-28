import {
  BehaviorSubject,
  EMPTY,
  catchError,
  filter,
  finalize,
  map,
  of,
  switchMap,
  take,
  tap,
  throwError,
} from 'rxjs';
import { TrueNasConnection } from '@/connection/truenas-connection';
import { ApiVersion } from '@/types/api-version.type';
import { legacyCutoffYear } from '@/utils/api-version.utils';
import { TrueNasAuthMechanism } from '@/enums/truenas-auth-mechanism.enum';
import { AuthError, AuthErrorCode } from '@/errors/auth.errors';
import { TrueNasErrorFrame, getApiErrorMessage } from '@/types/api-error.type';
import { ApiKeyCreate } from '@/types/api-key-create.type';
import { AuthResponse, AuthResponseType } from '@/types/auth.type';
import { createJsonRpcMessage } from '@/utils/jsonrpc.utils';
import { randomUUID, withId } from '@/utils/utils';

/** Options for `client.authenticator.loginWithUserPass`. */
export interface PasswordLoginOptions {
  /**
   * Whether to keep the password once the login succeeds, so that the session logs
   * itself back in with it after a reconnect. Defaults to `true`.
   *
   * Pass `false` when the password should not outlive the login: it is then never
   * stored, and nothing logs in on reconnect. Restore the session with
   * `loginWithToken` and the `reconnect_token` the login
   * returned instead. Note what keeping it means: a session an administrator ended
   * with `auth.terminate_session` is logged straight back in on the next reconnect.
   */
  rememberPassword?: boolean;
}

const throwOnAuthenticationFailure = (code: AuthErrorCode, message: string) =>
  switchMap((response: AuthResponse) => {
    if (response.response_type === AuthResponseType.AuthErr) {
      return throwError(() => new AuthError(code, message, response));
    }

    return of(response);
  });

/**
 * Whether an error frame is middleware refusing a one-time code because no
 * login is waiting for one: `CallError('OTP_TOKEN: no authentication in
 * progress', EINVAL)`, raised the same way on 25.10 and 27+. On 27+ it is what
 * a second code after a wrong one gets, since the first refusal drops the login.
 */
const isOtpLoginNotPending = (error: TrueNasErrorFrame): boolean =>
  error.data?.errname === 'EINVAL' &&
  typeof error.data.reason === 'string' &&
  error.data.reason.includes('OTP_TOKEN: no authentication in progress');

/**
 * TrueNAS authenticator using the JSON-RPC 2.0 protocol.
 *
 * It handles authentication using the JSON-RPC 2.0 message format.
 *
 * Authentication only: any credential middleware accepts logs in here, whatever
 * roles it carries. No path checks privilege, and that is the design — the
 * appliance authorizes every privileged call on its own, and which roles a given
 * product requires is that product's policy, not this client's. Consumers who
 * need one read `user_info.privilege.roles` off the response and enforce it
 * themselves; embedding a rule here would impose it on every consumer at once.
 */
export class TrueNasAuthenticator {
  static readonly DefaultSessionLifetime = 300; // in seconds (5 minutes)

  /**
   * whether or not the system is currently authenticated and accessible.
   * this is a `BehaviorSubject` instead of a signal, since we use its `getValue` method
   * throughout a lot of the codebase.
   */
  authenticated$ = new BehaviorSubject(false);

  /**
   * `true` when the system is currently being authenticated to, and `false` otherwise.
   * does not indicate whatsoever if authentication is successful or not, just whether the process
   * is ongoing.
   */
  authenticating$ = new BehaviorSubject(false);

  credentials = { username: '', password: '', key: '' };
  sessionLifetime = TrueNasAuthenticator.DefaultSessionLifetime;

  /**
   * Claimed by each login when it sends and checked when its answer lands: a
   * difference means another login or a logout was issued in between, so this
   * answer is stale and must not write session state. Responses on one socket
   * are not ordered, which is why arrival is not enough to make an answer
   * current.
   *
   * `logout()` bumps it without claiming one. It has no answer to guard —
   * it settles its own state at the call — and bumping is what invalidates the
   * logins already on the wire that a logout is meant to override.
   */
  private authEpoch = 0;

  /**
   * Caller-issued logins still awaiting an answer, keyed by the epoch each
   * claimed; the value is whether its frame has been written to a socket yet.
   *
   * Auto-relogin defers while any entry exists: `TrueNasConnection.send` holds
   * frames through an outage, so a login sent while the socket is down is still
   * pending when `opened` fires, and a relogin claiming a newer epoch would
   * supersede it with the cached account. Keyed rather than counted so a login
   * torn down by its caller cannot retire another login's slot.
   */
  private liveCallerLogins = new Map<number, boolean>();

  /** True only while the constructor's relogin is being constructed. */
  private reloginInProgress = false;

  constructor(
    private connection: TrueNasConnection,
    private readonly version?: ApiVersion,
  ) {
    this.connection.opened.subscribe(isOpen => {
      // A login that was waiting for a socket has been written to this one, so
      // from here it dies with it like any other. Without this it would keep its
      // slot through every later drop and block reconnection permanently.
      if (!isOpen) return;
      for (const epoch of this.liveCallerLogins.keys()) {
        this.liveCallerLogins.set(epoch, true);
      }
    });

    this.connection.opened
      .pipe(
        filter(
          isOpen =>
            !!(
              isOpen &&
              this.credentials?.username &&
              (this.credentials.password || this.credentials.key) &&
              // An explicit login already on the wire outranks this retry.
              this.liveCallerLogins.size === 0
            )
        ),
        switchMap(() => {
          // Bracketed synchronously: the login methods do their claiming in the
          // call itself, not on subscribe, so the flag is only ever set across
          // that call.
          this.reloginInProgress = true;
          let relogin;
          try {
            relogin = this.credentials.password
              ? this.loginWithUserPass(
                  this.credentials.username,
                  this.credentials.password
                )
              : this.loginWithApiKey({
                  username: this.credentials.username,
                  key: this.credentials.key,
                });
          } finally {
            // Stuck true, every later caller login is misclassified as internal
            // and never tracked, silently disabling the guard above.
            this.reloginInProgress = false;
          }

          // Decided once, when the socket opens. A retry that stands down for
          // an explicit login does not re-arm if that login then fails: the
          // caller is at a prompt and is the one retrying, so the client waits
          // for the next reconnect rather than logging in behind them.
          //
          // This subscriber has no error handler, and an error reaching it
          // would tear down `opened` for good — no reconnect would ever log in
          // again, including after a later successful login. A relogin can fail
          // for ordinary reasons: superseded by a logout mid-flight, or refused
          // outright because the password changed server-side. Neither is a
          // reason to stop trying on the next reconnect.
          return relogin.pipe(catchError(() => EMPTY));
        })
      )
      .subscribe();
    connection.closed.subscribe(() => {
      // A login whose frame went out on the socket that just died can never be
      // answered, so it is retired here — otherwise one that is never
      // unsubscribed would block reconnection for good. One still waiting for a
      // socket keeps its slot: `send` will deliver it on the next one, and it is
      // exactly the login the retry must not overtake.
      for (const [epoch, flushed] of this.liveCallerLogins) {
        if (flushed) this.liveCallerLogins.delete(epoch);
      }
      this.sessionLifetime = TrueNasAuthenticator.DefaultSessionLifetime;
      this.authenticated$.next(false);
    });
  }

  /**
   * `login_options` asking for a reconnect token, when the server understands it.
   *
   * Omitted below v27. `AuthCommonOptions` is `additionalProperties: false`
   * there and has only `user_info`, so sending the member is a validation
   * error, not an ignored field — it would fail login outright on the oldest
   * version this client supports.
   */
  /**
   * Two things this does not do, both deliberate and both worth knowing.
   *
   * There is no way for a consumer to decline: every v27+ password, two-factor
   * and token login now mints a single-use credential carrying that session's
   * roles, whether or not the caller wants one. And the auto-relogin in the constructor subscribes
   * with no observer, so the token it mints is dropped — a caller reconnecting
   * repeatedly holds an ageing token while the appliance mints fresh ones
   * nobody reads. Tokens are single-use with a 600s TTL, so that is the
   * reconnect case the feature is named for.
   */
  private reconnectTokenOption(): { login_options: { reconnect_token: true } } | undefined {
    if (!this.version || this.version.year <= legacyCutoffYear) return undefined;
    return { login_options: { reconnect_token: true } };
  }

  /**
   * Throws when another login or a logout was issued after this one was sent,
   * so a stale answer cannot be reported to its caller as a successful login.
   */
  private assertNotSuperseded(sentDuring: number): void {
    if (this.authEpoch === sentDuring) return;
    throw new AuthError(
      AuthErrorCode.LoginSuperseded,
      'Login was superseded by a later logout or login and was discarded.'
    );
  }

  /** Claim the next epoch for a login, and record it if a caller asked for it. */
  private beginLogin(): { sentDuring: number; callerInitiated: boolean } {
    const callerInitiated = !this.reloginInProgress;
    const sentDuring = ++this.authEpoch;
    if (callerInitiated) {
      this.liveCallerLogins.set(sentDuring, this.connection.opened.value);
    }
    return { sentDuring, callerInitiated };
  }

  private endLogin(
    sentDuring: number,
    callerInitiated: boolean,
    answered: boolean
  ): void {
    // A login abandoned by its caller before its frame reached a socket keeps
    // its slot: `send` still delivers it, so the appliance's session will change
    // and the retry must not race it. Unsubscribing is not cancellation. It is
    // retired the same way a never-subscribed one is — marked carried when a
    // socket takes it, then dropped when that socket does.
    const flushed = this.liveCallerLogins.get(sentDuring);
    if (callerInitiated && (answered || flushed)) {
      this.liveCallerLogins.delete(sentDuring);
    }
    this.authenticating$.next(false);
  }

  loginWithUserPass(
    username: string,
    password: string,
    options: PasswordLoginOptions = {}
  ) {
    const { rememberPassword = true } = options;
    const { sentDuring, callerInitiated } = this.beginLogin();
    let answered = false;
    // Versioned API uses auth.login_ex with a single object parameter
    const message = createJsonRpcMessage('auth.login_ex', [
      {
        mechanism: TrueNasAuthMechanism.Password,
        username,
        password,
        ...this.reconnectTokenOption(),
      },
    ]);

    this.authenticating$.next(true);
    this.connection.send(message);

    // createJsonRpcMessage always returns a message with an id
    const messageId = message.id ?? '';

    return this.connection.messages().pipe(
      withId(messageId),
      tap(() => {
        answered = true;
      }),
      map(msg => {
        if (msg.error) {
          const errorMessage = getApiErrorMessage(
            msg.error,
            'Authentication failed'
          );
          throw new Error(errorMessage);
        }
        return msg.result as AuthResponse;
      }),
      throwOnAuthenticationFailure(
        AuthErrorCode.PasswordAuthFailed,
        'TrueNAS authentication failed. Please verify your TrueNAS user credentials and try again.'
      ),
      tap(res => {
        if (res.response_type === AuthResponseType.Success) {
          this.assertNotSuperseded(sentDuring);
          // Whole record: a field-by-field update leaves the other mechanism's
          // credential behind, and the relogin prefers `password`, so an api-key
          // login after a password login would replay the old password under the
          // new username on every reconnect. Cleared rather than kept when the
          // caller declined, for the same reason: an earlier login's password or
          // key would otherwise be replayed for this session.
          this.credentials = rememberPassword
            ? { username, password, key: '' }
            : { username: '', password: '', key: '' };
          this.sessionLifetime =
            res.user_info?.attributes?.preferences?.lifetime ??
            TrueNasAuthenticator.DefaultSessionLifetime;
          this.authenticated$.next(true);
        } else if (
          res.response_type === AuthResponseType.OtpRequired &&
          !rememberPassword &&
          this.authEpoch === sentDuring
        ) {
          // A two-factor login finishes in `loginWithOtp`, which never writes the
          // record, so a declined password has to clear it here; otherwise an
          // earlier login's key would be replayed for the session the code opens.
          this.credentials = { username: '', password: '', key: '' };
        }
      }),
      finalize(() => {
        this.endLogin(sentDuring, callerInitiated, answered);
      }),
      take(1)
    );
  }

  /**
   * The second step of a two-factor login, after `loginWithUserPass` answered
   * `OTP_REQUIRED`.
   *
   * Emits the answer when the code is accepted (`SUCCESS`), or when middleware
   * refuses the account outright (`EXPIRED`, `DENIED`, `REDIRECT`); never
   * `OTP_REQUIRED`. A refused code errors with `AuthError`, the same way on
   * every release:
   *
   * - `OtpAuthFailed` with `loginPending: true`: ask for another code.
   * - `OtpAuthFailed` with `loginPending: false`: start over with the password.
   * - `OtpLoginNotPending`: no login was waiting for a code; start over.
   */
  loginWithOtp(code: string) {
    const { sentDuring, callerInitiated } = this.beginLogin();
    let answered = false;
    // Versioned API uses auth.login_ex with a single object parameter
    const message = createJsonRpcMessage('auth.login_ex', [
      {
        mechanism: TrueNasAuthMechanism.Otp,
        otp_token: code,
        // Middleware reads `login_options` off the step that finishes the
        // login, not off the password step that started it, so a two-factor
        // session only gets a reconnect token when this step asks for one.
        ...this.reconnectTokenOption(),
      },
    ]);

    this.authenticating$.next(true);
    this.connection.send(message);

    // createJsonRpcMessage always returns a message with an id
    const messageId = message.id ?? '';

    return this.connection.messages().pipe(
      withId(messageId),
      tap(() => {
        answered = true;
      }),
      map(msg => {
        if (msg.error) {
          if (isOtpLoginNotPending(msg.error)) {
            throw new AuthError(
              AuthErrorCode.OtpLoginNotPending,
              'TrueNAS is no longer waiting for a one-time passcode for this ' +
                'login. Please sign in with your password again.'
            );
          }
          const errorMessage = getApiErrorMessage(
            msg.error,
            'Authentication failed'
          );
          throw new Error(errorMessage);
        }
        return msg.result as AuthResponse;
      }),
      // A wrong code is answered differently by release, and the API version
      // does not say which: 25.10 answers `OTP_REQUIRED` and keeps the login
      // for another code, 27+ answers `AUTH_ERR` and drops it. Both are the
      // same failure to the caller, told apart only by `loginPending`, so no
      // caller has to read `OTP_REQUIRED` as "wrong code".
      map(res => {
        const loginPending = res?.response_type === AuthResponseType.OtpRequired;
        if (loginPending || res?.response_type === AuthResponseType.AuthErr) {
          throw new AuthError(
            AuthErrorCode.OtpAuthFailed,
            loginPending
              ? 'TrueNAS rejected the one-time passcode. Please verify it and try again.'
              : 'TrueNAS rejected the one-time passcode. Please sign in with your password again.',
            res,
            { loginPending }
          );
        }
        return res;
      }),
      tap(res => {
        if (res?.response_type === AuthResponseType.Success) {
          this.assertNotSuperseded(sentDuring);
          this.sessionLifetime =
            res.user_info?.attributes?.preferences?.lifetime ??
            TrueNasAuthenticator.DefaultSessionLifetime;
          this.authenticated$.next(true);
        }
      }),
      finalize(() => {
        this.endLogin(sentDuring, callerInitiated, answered);
      }),
      take(1)
    );
  }

  /**
   * Re-authenticate with a token from a previous login's `reconnect_token`,
   * e.g. to open another connection without asking for the password again.
   *
   * Tokens are single-use, short-lived, and voided by a `middlewared` restart.
   * On v27+ each successful login mints a new one; store the newest. Token
   * sessions are not re-logged automatically on reconnect — the caller must.
   */
  loginWithToken(token: string) {
    const { sentDuring, callerInitiated } = this.beginLogin();
    let answered = false;
    const message = createJsonRpcMessage('auth.login_ex', [
      {
        mechanism: TrueNasAuthMechanism.Token,
        token,
        ...this.reconnectTokenOption(),
      },
    ]);

    this.authenticating$.next(true);
    this.connection.send(message);

    const messageId = message.id ?? '';

    return this.connection.messages().pipe(
      withId(messageId),
      tap(() => {
        answered = true;
      }),
      map(msg => {
        if (msg.error) {
          const errorMessage = getApiErrorMessage(
            msg.error,
            'Authentication failed'
          );
          throw new Error(errorMessage);
        }
        return msg.result as AuthResponse;
      }),
      // Password login lets non-`AUTH_ERR` answers through because it has to
      // hand `OTP_REQUIRED` back to the caller. Token login has no such case:
      // middleware answers `EXPIRED` for an account locked or expired between
      // minting and spending, and `DENIED` for a permission refusal, so letting
      // those reach `next` would report a failed login as a successful one.
      map(res => {
        if (res.response_type !== AuthResponseType.Success) {
          throw new AuthError(
            AuthErrorCode.TokenAuthFailed,
            `TrueNAS token authentication failed (${res.response_type}). The ` +
              'token may have expired or been used, or the account may no longer ' +
              'be permitted to log in.',
            res
          );
        }
        return res;
      }),
      tap(res => {
        if (res.response_type === AuthResponseType.Success) {
          this.assertNotSuperseded(sentDuring);
          this.sessionLifetime =
            res.user_info?.attributes?.preferences?.lifetime ??
            TrueNasAuthenticator.DefaultSessionLifetime;
          this.authenticated$.next(true);
        }
      }),
      finalize(() => {
        this.endLogin(sentDuring, callerInitiated, answered);
      }),
      take(1)
    );
  }

  /**
   * No reconnect token is requested here, though v27+ would mint one: an
   * api-key session already reconnects without a prompt, since the key is held
   * and replayed. The token exists for the credential that cannot be.
   */
  loginWithApiKey(credentials: { username: string; key: string }) {
    const { sentDuring, callerInitiated } = this.beginLogin();
    let answered = false;
    const { username, key } = credentials;
    // Versioned API uses auth.login_ex with a single object parameter
    const message = createJsonRpcMessage('auth.login_ex', [
      {
        mechanism: TrueNasAuthMechanism.ApiKey,
        username,
        api_key: key,
      },
    ]);

    this.authenticating$.next(true);
    this.connection.send(message);

    // createJsonRpcMessage always returns a message with an id
    const messageId = message.id ?? '';

    return this.connection.messages().pipe(
      withId(messageId),
      tap(() => {
        answered = true;
      }),
      map(msg => {
        if (msg.error) {
          const errorMessage = getApiErrorMessage(
            msg.error,
            'Authentication failed'
          );
          throw new Error(errorMessage);
        }
        return msg.result as AuthResponse;
      }),
      throwOnAuthenticationFailure(
        AuthErrorCode.ApiKeyAuthFailed,
        'TrueNAS authentication failed. Has the TrueNAS Connect API key been removed from your TrueNAS server?'
      ),
      tap(res => {
        this.assertNotSuperseded(sentDuring);
        this.credentials = { username, password: '', key };
        this.sessionLifetime =
          res.user_info?.attributes?.preferences?.lifetime ??
          TrueNasAuthenticator.DefaultSessionLifetime;
        this.authenticated$.next(true);
      }),
      finalize(() => {
        this.endLogin(sentDuring, callerInitiated, answered);
      }),
      take(1)
    );
  }

  newApiKey(username: string) {
    const message = createJsonRpcMessage('api_key.create', [
      { name: `tnc-${randomUUID()}`, username },
    ]);

    this.connection.send(message);

    // createJsonRpcMessage always returns a message with an id
    const messageId = message.id ?? '';

    return this.connection.messages().pipe(
      withId(messageId),
      map(msg => {
        if (msg.error) {
          const errorMessage = getApiErrorMessage(
            msg.error,
            'Failed to create API key'
          );
          throw new Error(errorMessage);
        }
        return msg.result as ApiKeyCreate;
      }),
      take(1)
    );
  }

  logout() {
    // Settled here, unconditionally, not when the answer arrives (which could
    // land after a login issued meanwhile). Auto-relogin consults only
    // `credentials`, so leaving them set would re-authenticate on the next
    // `opened`. `authenticated$` says whether this client holds a session, and
    // it no longer does, whatever the server did with its own.
    this.credentials = { username: '', password: '', key: '' };
    this.sessionLifetime = TrueNasAuthenticator.DefaultSessionLifetime;
    this.authEpoch += 1;
    this.authenticated$.next(false);

    const message = createJsonRpcMessage('auth.logout');

    this.connection.send(message);

    // createJsonRpcMessage always returns a message with an id
    const messageId = message.id ?? '';

    return this.connection.messages().pipe(
      withId(messageId),
      map(msg => {
        if (msg.error) {
          return false;
        }
        return msg.result as boolean;
      }),
      take(1)
    );
  }
}
