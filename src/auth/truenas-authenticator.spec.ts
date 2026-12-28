import { BehaviorSubject, Subject } from 'rxjs';
import { beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { TrueNasConnection } from '@/connection/truenas-connection';
import type { ApiVersion } from '@/types/api-version.type';
import { UserRole, UserRoleName } from '@/enums/user-role.enum';
import type { UserRoleName as PublicUserRoleName } from '@/index';
import { AuthError, AuthErrorCode } from '@/errors/auth.errors';
import { TrueNasAuthMechanism } from '@/enums/truenas-auth-mechanism.enum';
import { AuthResponse, AuthResponseType } from '@/types/auth.type';
import { TrueNasMessage } from '@/types/truenas-message.type';
import { TrueNasAuthenticator } from './truenas-authenticator';

function successResponse(
  roles: UserRoleName[],
  lifetime = 600
): AuthResponse {
  return {
    response_type: AuthResponseType.Success,
    user_info: {
      privilege: { roles: { $set: roles } },
      attributes: { preferences: { lifetime } },
    },
  } as unknown as AuthResponse;
}

const authErrResponse = {
  response_type: AuthResponseType.AuthErr,
} as AuthResponse;

describe('TrueNasAuthenticator', () => {
  let authenticator: TrueNasAuthenticator;
  let messages$: Subject<TrueNasMessage>;
  let opened$: BehaviorSubject<boolean>;
  let closed$: Subject<void>;
  let sendSpy: ReturnType<typeof vi.fn>;
  let makeAuthenticator: (version?: ApiVersion) => TrueNasAuthenticator;

  const v27: ApiVersion = {
    version: 'v27.0.0', year: 27, minor: 0, patch: 0,
    websocketPath: '/api/v27.0.0',
  };
  const v25: ApiVersion = {
    version: 'v25.10.0', year: 25, minor: 10, patch: 0,
    websocketPath: '/api/v25.10.0',
  };

  /**
   * The real connection cannot answer a request while `opened` is false — a
   * message only arrives from a live socket — and cannot fire `closed` without
   * `opened` dropping first, since both derive from the same `connection$`
   * emission. The fake did both, which is what let a mis-recorded `flushed`
   * stay invisible: every login looked queued.
   */
  function dropSocket(): void {
    opened$.next(false);
    closed$.next();
  }

  beforeEach(() => {
    messages$ = new Subject<TrueNasMessage>();
    opened$ = new BehaviorSubject(false);
    closed$ = new Subject<void>();
    sendSpy = vi.fn();

    const connection = {
      opened: opened$,
      closed: closed$,
      send: sendSpy,
      messages: () => messages$,
    } as unknown as TrueNasConnection;

    makeAuthenticator = (version?: ApiVersion) =>
      new TrueNasAuthenticator(connection, version);
    authenticator = makeAuthenticator(v27);
  });

  /**
   * Echo the id of a specific earlier request. `respondWith` always answers the
   * most recent send, which cannot express a response arriving out of order —
   * the shape of the logout-during-login race.
   */
  function respondToCall(index: number, result: unknown): void {
    const sent = sendSpy.mock.calls[index]?.[0] as TrueNasMessage;
    messages$.next({ id: sent.id, result } as unknown as TrueNasMessage);
  }

  /** Echo the id of the most recently sent message back as a response `result`. */
  function respondWith(result: unknown): void {
    const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
    messages$.next({ id: sent.id, result } as unknown as TrueNasMessage);
  }

  it('password login succeeds for a full admin and sets authenticated$', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithUserPass('admin', 'pw').subscribe({
        next: () => {
          try {
            expect(authenticator.authenticated$.value).toBe(true);
            const sent = sendSpy.mock.calls[0][0] as TrueNasMessage;
            expect(sent.method).toBe('auth.login_ex');
            expect(sent.params).toEqual([
              {
                mechanism: TrueNasAuthMechanism.Password,
                username: 'admin',
                password: 'pw',
                login_options: { reconnect_token: true },
              },
            ]);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        error: reject,
      });

      respondWith(successResponse([UserRole.FullAdmin]));
    }));

  it('password auth failure throws AuthError(PasswordAuthFailed)', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithUserPass('admin', 'bad').subscribe({
        next: () => reject(new Error('should have errored')),
        error: (err: unknown) => {
          try {
            expect(err).toBeInstanceOf(AuthError);
            expect((err as AuthError).code).toBe(
              AuthErrorCode.PasswordAuthFailed
            );
            resolve();
          } catch (e) {
            reject(e);
          }
        },
      });

      respondWith(authErrResponse);
    }));

  it('password login authenticates a non-admin and reports its roles', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithUserPass('user', 'pw').subscribe({
        next: res => {
          try {
            expect(authenticator.authenticated$.value).toBe(true);
            // The roles the consumer needs in order to apply its own policy.
            // Typed through the barrel rather than the enum module: the public
            // re-export is the thing consumers import, so that is what to pin.
            const roles: PublicUserRoleName[] =
              res.user_info?.privilege.roles.$set ?? [];
            expect(roles).toEqual(['SHARING_ADMIN']);
            // Stored only inside the admin branch before, so a non-admin got no
            // automatic reconnect. It reconnects like any other session now.
            expect(authenticator.credentials.username).toBe('user');
            resolve();
          } catch (e) {
            reject(e);
          }
        },
        error: reject,
      });

      respondWith(successResponse(['SHARING_ADMIN']));
    }));

  /**
   * A type assertion, stated as one. The guarantee is that `$set` admits roles
   * beyond `FullAdmin` — the cast consumers were forced into when this client
   * handed them roles as their authorization hook — and nothing about it is
   * observable at runtime, so `npm run typecheck` is the gate. Narrowing `$set`
   * back to `UserRole[]` fails here.
   */
  it('hands back a role list a consumer can test without a cast', () => {
    type Roles = NonNullable<
      AuthResponse['user_info']
    >['privilege']['roles']['$set'];

    expectTypeOf<Roles>().toEqualTypeOf<UserRoleName[]>();
    expectTypeOf<'SHARING_ADMIN'>().toMatchTypeOf<Roles[number]>();
  });

  it('password login authenticates an account with no roles at all', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithUserPass('user', 'pw').subscribe({
        next: () => {
          try {
            expect(authenticator.authenticated$.value).toBe(true);
            resolve();
          } catch (e) {
            reject(e);
          }
        },
        error: reject,
      });

      respondWith(successResponse([]));
    }));

  /**
   * A wrong code is answered `OTP_REQUIRED` by 25.10 (login kept) and
   * `AUTH_ERR` by 27+ (login dropped, and the next code refused with EINVAL).
   * The connection negotiates the same version either way, so each case is
   * run against both a v25.10 and a v27 authenticator: only the answer may
   * decide.
   */
  describe('loginWithOtp: a wrong code', () => {
    const noLoginInProgress = {
      code: -32001,
      message: 'Method call error',
      data: {
        error: 22,
        errname: 'EINVAL',
        reason: '[EINVAL] OTP_TOKEN: no authentication in progress',
        extra: null,
        trace: null,
      },
    };

    function respondWithError(error: unknown): void {
      const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
      messages$.next({ id: sent.id, error } as unknown as TrueNasMessage);
    }

    /** Subscribe, answer, and hand back what the login settled with. */
    function settle(
      answer: () => void
    ): { emitted: AuthResponse[]; error: unknown } {
      const outcome = { emitted: [] as AuthResponse[], error: undefined as unknown };
      authenticator.loginWithOtp('000000').subscribe({
        next: res => outcome.emitted.push(res),
        error: err => {
          outcome.error = err;
        },
      });
      answer();
      return outcome;
    }

    // v25.10 refuses `login_options` it does not declare; v27 mints the
    // two-factor session's reconnect token only when the OTP step asks.
    const cases = [
      ['v25.10', v25, {}],
      ['v27', v27, { login_options: { reconnect_token: true } }],
    ] as const;
    for (const [label, version, loginOptions] of cases) {
      describe(`on a ${label} connection`, () => {
        beforeEach(() => {
          authenticator = makeAuthenticator(version);
        });

        it('OTP_REQUIRED errors OtpAuthFailed with the login still pending', () => {
          const answer = { response_type: AuthResponseType.OtpRequired } as AuthResponse;
          const { emitted, error } = settle(() => respondWith(answer));

          expect(emitted).toEqual([]);
          expect(error).toBeInstanceOf(AuthError);
          expect((error as AuthError).code).toBe(AuthErrorCode.OtpAuthFailed);
          expect((error as AuthError).loginPending).toBe(true);
          expect((error as AuthError).response).toBe(answer);
          expect(authenticator.authenticated$.value).toBe(false);
          expect(authenticator.authenticating$.value).toBe(false);
        });

        it('a code after OTP_REQUIRED is sent and can succeed', () => {
          settle(() => respondWith({ response_type: AuthResponseType.OtpRequired }));

          const second = settle(() => respondWith(successResponse([])));

          expect(sendSpy).toHaveBeenCalledTimes(2);
          expect((sendSpy.mock.calls[1][0] as TrueNasMessage).params).toEqual([
            { mechanism: TrueNasAuthMechanism.Otp, otp_token: '000000', ...loginOptions },
          ]);
          expect(second.error).toBeUndefined();
          expect(second.emitted.map(r => r.response_type)).toEqual([
            AuthResponseType.Success,
          ]);
          expect(authenticator.authenticated$.value).toBe(true);
        });

        it('AUTH_ERR errors OtpAuthFailed with the login gone', () => {
          const { emitted, error } = settle(() => respondWith(authErrResponse));

          expect(emitted).toEqual([]);
          expect(error).toBeInstanceOf(AuthError);
          expect((error as AuthError).code).toBe(AuthErrorCode.OtpAuthFailed);
          expect((error as AuthError).loginPending).toBe(false);
          expect((error as AuthError).response).toBe(authErrResponse);
        });

        it('EINVAL "no authentication in progress" errors OtpLoginNotPending', () => {
          const { emitted, error } = settle(() => respondWithError(noLoginInProgress));

          expect(emitted).toEqual([]);
          expect(error).toBeInstanceOf(AuthError);
          expect((error as AuthError).code).toBe(AuthErrorCode.OtpLoginNotPending);
          expect((error as AuthError).loginPending).toBe(false);
          expect(authenticator.authenticating$.value).toBe(false);
        });

        it('SUCCESS emits and sets authenticated$', () => {
          const { emitted, error } = settle(() => respondWith(successResponse([])));

          expect(error).toBeUndefined();
          expect(emitted.map(r => r.response_type)).toEqual([AuthResponseType.Success]);
          expect(authenticator.authenticated$.value).toBe(true);
        });
      });
    }

    it('any other error frame stays a plain Error', () => {
      const { error } = settle(() =>
        respondWithError({
          ...noLoginInProgress,
          data: {
            ...noLoginInProgress.data,
            error: 95,
            errname: 'EOPNOTSUPP',
            reason: '[EOPNOTSUPP] OTP_TOKEN: mechanism is not supported at current authenticator level.',
          },
        })
      );

      expect(error).toBeInstanceOf(Error);
      expect(error).not.toBeInstanceOf(AuthError);
    });

    it('EXPIRED is still emitted, not thrown', () => {
      const { emitted, error } = settle(() =>
        respondWith({ response_type: AuthResponseType.Expired })
      );

      expect(error).toBeUndefined();
      expect(emitted.map(r => r.response_type)).toEqual([AuthResponseType.Expired]);
      expect(authenticator.authenticated$.value).toBe(false);
    });
  });

  it('AuthError defaults loginPending to false', () => {
    expect(new AuthError(AuthErrorCode.PasswordAuthFailed, 'x').loginPending).toBe(false);
  });

  it('API-key auth failure throws AuthError(ApiKeyAuthFailed)', () =>
    new Promise<void>((resolve, reject) => {
      authenticator
        .loginWithApiKey({ username: 'admin', key: 'bad-key' })
        .subscribe({
          next: () => reject(new Error('should have errored')),
          error: (err: unknown) => {
            try {
              expect(err).toBeInstanceOf(AuthError);
              expect((err as AuthError).code).toBe(
                AuthErrorCode.ApiKeyAuthFailed
              );
              resolve();
            } catch (e) {
              reject(e);
            }
          },
        });

      respondWith(authErrResponse);
    }));

  it('logout clears authentication', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.authenticated$.next(true);

      authenticator.logout().subscribe({
        next: () => {
          try {
            expect(authenticator.authenticated$.value).toBe(false);
            const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
            expect(sent.method).toBe('auth.logout');
            resolve();
          } catch (e) {
            reject(e);
          }
        },
        error: reject,
      });

      respondWith(true);
    }));

  /**
   * The case this guards is a consumer refusing a login it does not want —
   * webui logging out an account without `webui_access`. Auto-relogin consults
   * only `credentials`, so retaining them would re-authenticate the refused
   * session on the next reconnect and re-arm its events and jobs. Storing them
   * for every successful login is what made this reachable; before that they
   * were only ever set for a full admin.
   */
  it('does not re-login after logout, even on reconnect', () => {
    authenticator.loginWithUserPass('user', 'pw').subscribe();
    respondWith(successResponse(['SHARING_ADMIN']));
    expect(authenticator.credentials.username).toBe('user');

    authenticator.logout().subscribe();
    expect(authenticator.credentials).toEqual({
      username: '',
      password: '',
      key: '',
    });

    sendSpy.mockClear();
    opened$.next(true);

    expect(sendSpy).not.toHaveBeenCalled();
  });

  /**
   * The gap a plain `logout()` clear leaves open. Clearing `credentials` is
   * undone by any login still in flight, because its `tap` writes them back on
   * arrival — so a consumer that refuses a session during a reconnect has the
   * refusal quietly reversed by the response to a request it never made.
   *
   * The earlier logout tests cannot see this: they answer the login before
   * logging out, which is the ordering where no race exists.
   */
  it('ignores a password login response that lands after logout', () => {
    let code: AuthErrorCode | undefined;
    authenticator
      .loginWithUserPass('user', 'pw')
      .subscribe({ error: (err: AuthError) => (code = err.code) });
    authenticator.logout().subscribe();

    // Only now does the login answer arrive.
    respondToCall(0, successResponse(['SHARING_ADMIN']));

    expect(code).toBe(AuthErrorCode.LoginSuperseded);
    expect(authenticator.credentials.username).toBe('');
    expect(authenticator.authenticated$.value).toBe(false);

    sendSpy.mockClear();
    opened$.next(true);
    expect(sendSpy).not.toHaveBeenCalled();
  });

  it('ignores an api-key login response that lands after logout', () => {
    let code: AuthErrorCode | undefined;
    authenticator
      .loginWithApiKey({ username: 'admin', key: 'k' })
      .subscribe({ error: (err: AuthError) => (code = err.code) });
    authenticator.logout().subscribe();

    respondToCall(0, successResponse([UserRole.FullAdmin]));

    expect(code).toBe(AuthErrorCode.LoginSuperseded);
    expect(authenticator.credentials.username).toBe('');
    expect(authenticator.authenticated$.value).toBe(false);

    sendSpy.mockClear();
    opened$.next(true);
    expect(sendSpy).not.toHaveBeenCalled();
  });

  /**
   * A token session is never auto-relogged in, so there are no credentials to
   * restore — but the response would still flip `authenticated$` true and
   * reopen the API gate on a session the caller refused.
   */
  it('ignores a token login response that lands after logout', () => {
    authenticator.loginWithToken('tok-1').subscribe({ error: () => {} });
    authenticator.logout().subscribe();

    respondToCall(0, successResponse([UserRole.FullAdmin]));

    expect(authenticator.authenticated$.value).toBe(false);
  });

  it('ignores an OTP login response that lands after logout', () => {
    authenticator.loginWithOtp('123456').subscribe({ error: () => {} });
    authenticator.logout().subscribe();

    respondToCall(0, successResponse([UserRole.FullAdmin]));

    expect(authenticator.authenticated$.value).toBe(false);
  });

  it('clears credentials even when the logout response never arrives', () => {
    authenticator.loginWithApiKey({ username: 'admin', key: 'k' }).subscribe();
    respondWith(successResponse([UserRole.FullAdmin]));

    // Subscribe but never respond: the socket dropped mid-logout.
    authenticator.logout().subscribe();

    sendSpy.mockClear();
    opened$.next(true);

    expect(sendSpy).not.toHaveBeenCalled();
  });

  it('re-logs in on reconnect using cached credentials (auto-login)', () =>
    new Promise<void>((resolve, reject) => {
      // First, a successful login to cache credentials.
      authenticator.loginWithUserPass('admin', 'pw').subscribe();
      respondWith(successResponse([UserRole.FullAdmin]));

      // Now simulate the socket re-opening; the authenticator should re-login.
      sendSpy.mockClear();
      opened$.next(true);

      try {
        expect(sendSpy).toHaveBeenCalled();
        const sent = sendSpy.mock.calls[0][0] as TrueNasMessage;
        expect(sent.method).toBe('auth.login_ex');
        expect(sent.params).toEqual([
          {
            mechanism: TrueNasAuthMechanism.Password,
            username: 'admin',
            password: 'pw',
            login_options: { reconnect_token: true },
          },
        ]);
        resolve();
      } catch (err) {
        reject(err);
      }
    }));

  it('does not re-log in on reconnect when the password login declined to keep it', () => {
    authenticator.loginWithUserPass('admin', 'pw', { rememberPassword: false }).subscribe();
    respondWith(successResponse([UserRole.FullAdmin]));

    expect(authenticator.authenticated$.value).toBe(true);
    expect(authenticator.credentials).toEqual({ username: '', password: '', key: '' });

    sendSpy.mockClear();
    opened$.next(true);

    expect(sendSpy).not.toHaveBeenCalled();
  });

  it('a password login that declines to keep it drops an earlier login\'s key too', () => {
    authenticator.loginWithApiKey({ username: 'svc', key: 'k' }).subscribe();
    respondWith(successResponse([UserRole.FullAdmin]));

    authenticator.loginWithUserPass('admin', 'pw', { rememberPassword: false }).subscribe();
    respondWith(successResponse([UserRole.FullAdmin]));

    sendSpy.mockClear();
    opened$.next(true);

    expect(sendSpy).not.toHaveBeenCalled();
  });

  it('a two-factor login that declines to keep the password drops an earlier key too', () => {
    authenticator.loginWithApiKey({ username: 'svc', key: 'k' }).subscribe();
    respondWith(successResponse([UserRole.FullAdmin]));

    authenticator.loginWithUserPass('admin', 'pw', { rememberPassword: false }).subscribe();
    respondWith({ response_type: AuthResponseType.OtpRequired });
    authenticator.loginWithOtp('123456').subscribe();
    respondWith(successResponse([UserRole.FullAdmin]));

    expect(authenticator.authenticated$.value).toBe(true);
    sendSpy.mockClear();
    opened$.next(true);

    expect(sendSpy).not.toHaveBeenCalled();
  });

  it('OTP login succeeds and sets authenticated$ (no full-admin gate)', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithOtp('123456').subscribe({
        next: () => {
          try {
            expect(authenticator.authenticated$.value).toBe(true);
            const sent = sendSpy.mock.calls[0][0] as TrueNasMessage;
            expect(sent.method).toBe('auth.login_ex');
            expect(sent.params).toEqual([
              {
                mechanism: TrueNasAuthMechanism.Otp,
                otp_token: '123456',
                login_options: { reconnect_token: true },
              },
            ]);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        error: reject,
      });

      respondWith(successResponse([]));
    }));

  /**
   * Middleware reads `login_options` off the request that finishes the login.
   * Asking on the password step alone leaves a two-factor session without a
   * token, so a consumer that restores sessions from it (the web UI on a page
   * refresh) signs the user out instead.
   */
  it('surfaces the reconnect token a two-factor login was given', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithOtp('123456').subscribe({
        next: (res) => {
          try {
            expect(res.reconnect_token).toBe('tok-otp');
            resolve();
          } catch (e) { reject(e as Error); }
        },
        error: reject,
      });
      respondWith({ ...successResponse([UserRole.FullAdmin]), reconnect_token: 'tok-otp' });
    }));

  it('newApiKey creates a tnc-prefixed API key for the user', () =>
    new Promise<void>((resolve, reject) => {
      const created = { id: 1, name: 'tnc-generated', key: 'secret-key' };

      authenticator.newApiKey('admin').subscribe({
        next: result => {
          try {
            expect(result).toEqual(created);
            const sent = sendSpy.mock.calls[0][0] as TrueNasMessage;
            expect(sent.method).toBe('api_key.create');
            expect(sent.params).toEqual([
              { name: expect.stringMatching(/^tnc-/), username: 'admin' },
            ]);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        error: reject,
      });

      respondWith(created);
    }));

  it('re-logs in on reconnect using a cached API key', () =>
    new Promise<void>((resolve, reject) => {
      // First, a successful API-key login to cache the key.
      authenticator.loginWithApiKey({ username: 'admin', key: 'k1' }).subscribe();
      respondWith(successResponse([]));

      // Simulate the socket re-opening — should re-login via the API-key branch.
      sendSpy.mockClear();
      opened$.next(true);

      try {
        expect(sendSpy).toHaveBeenCalled();
        const sent = sendSpy.mock.calls[0][0] as TrueNasMessage;
        expect(sent.params).toEqual([
          { mechanism: TrueNasAuthMechanism.ApiKey, username: 'admin', api_key: 'k1' },
        ]);
        resolve();
      } catch (err) {
        reject(err);
      }
    }));

  it('a superseded login does not report success to its caller', () => {
    const seen: string[] = [];
    authenticator.loginWithUserPass('u', 'p').subscribe({
      next: () => seen.push('next'),
      error: (err: AuthError) => seen.push(`error:${err.code}`),
    });
    authenticator.logout().subscribe();

    respondToCall(0, successResponse([UserRole.FullAdmin]));

    expect(seen).toEqual([`error:${AuthErrorCode.LoginSuperseded}`]);
    expect(authenticator.authenticated$.value).toBe(false);
  });

  it('a failed login after logout leaves the client unauthenticated', () => {
    authenticator.loginWithUserPass('u', 'p').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));
    expect(authenticator.authenticated$.value).toBe(true);

    authenticator.logout().subscribe();                       // send 1
    authenticator
      .loginWithUserPass('u', 'wrong')
      .subscribe({ error: () => {} });                        // send 2
    respondToCall(1, true);                                   // logout answers
    respondToCall(2, authErrResponse);                        // login fails

    expect(authenticator.authenticated$.value).toBe(false);
    expect(authenticator.credentials.username).toBe('');
  });

  it('logout never raises authenticated$ from false', () => {
    expect(authenticator.authenticated$.value).toBe(false);

    authenticator.logout().subscribe();
    respondToCall(0, false);                                  // server says no

    expect(authenticator.authenticated$.value).toBe(false);
  });

  /**
   * `TrueNasConnection.send` queues a frame through an outage rather than
   * dropping it, so a login submitted while the socket is down is still pending
   * when it reopens — and reopening is exactly what arms the auto-relogin. The
   * retry must not outrank the login the user actually asked for: it would be
   * answered `LoginSuperseded` while the client authenticated as the previous
   * account, and if the cached credential is the stale one, the client would end
   * up unauthenticated with the wrong credential replayed on every reconnect.
   */
  it('a caller login on the wire outranks the auto-relogin', () => {
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    dropSocket();

    let code: AuthErrorCode | undefined;
    authenticator
      .loginWithUserPass('u2', 'p2')
      .subscribe({ error: (err: AuthError) => (code = err.code) });

    // Counted rather than cleared: `respondToCall` indexes into these calls.
    const sentBefore = sendSpy.mock.calls.length;
    opened$.next(true);
    expect(sendSpy.mock.calls.length).toBe(sentBefore); // no competing relogin

    respondToCall(1, successResponse([UserRole.FullAdmin]));

    expect(code).toBeUndefined();
    expect(authenticator.credentials.username).toBe('u2');
    expect(authenticator.authenticated$.value).toBe(true);
  });

  /**
   * A count cannot say which login a removal belongs to. With one, a login torn
   * down by its caller — component destroyed, `takeUntil`, a consumer-side
   * `timeout()` — retired a slot belonging to a *different* login still waiting
   * for the socket, and the retry overtook it: the user's login answered
   * `LoginSuperseded` while the client authenticated as the cached account.
   */
  it('a cancelled login does not retire a queued login for the auto-relogin', () => {
    opened$.next(true);
    authenticator.loginWithUserPass('u0', 'p0').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    const cancelled = authenticator
      .loginWithUserPass('u1', 'p1')
      .subscribe({ error: () => {} });

    dropSocket();

    let code: AuthErrorCode | undefined;
    authenticator
      .loginWithUserPass('u2', 'p2')
      .subscribe({ error: (err: AuthError) => (code = err.code) });

    cancelled.unsubscribe();

    const before = sendSpy.mock.calls.length;
    opened$.next(true);
    expect(sendSpy.mock.calls.length).toBe(before);

    respondToCall(2, successResponse([UserRole.FullAdmin]));
    expect(code).toBeUndefined();
    expect(authenticator.credentials.username).toBe('u2');
  });

  it('an api-key login does not leave the previous password behind', () => {
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    authenticator.loginWithApiKey({ username: 'u2', key: 'k' }).subscribe();
    respondToCall(1, successResponse([UserRole.FullAdmin]));

    expect(authenticator.credentials).toEqual({
      username: 'u2',
      password: '',
      key: 'k',
    });
  });

  /**
   * Unsubscribing is not cancellation. `send` holds the frame for the next
   * socket regardless, so the appliance's session will still change and the
   * retry must not race it — the same rule the `closed` sweep and the
   * never-subscribed case already follow. `endLogin` was the one removal path
   * that did not, so a caller walking away handed its slot back.
   */
  it('a queued login abandoned by its caller still defers the relogin', () => {
    opened$.next(true);
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    dropSocket();

    authenticator
      .loginWithUserPass('u2', 'p2')
      .subscribe({ error: () => {} })
      .unsubscribe();

    const before = sendSpy.mock.calls.length;
    opened$.next(true);
    expect(sendSpy.mock.calls.length).toBe(before);
  });

  /**
   * The mirror of the above: a login whose frame did reach a socket cannot be
   * answered once that socket dies, so it must not keep deferring the retry.
   * Mis-recording `flushed` costs a whole reconnect cycle of no relogin.
   */
  it('a login carried by a socket is retired when that socket drops', () => {
    opened$.next(true);
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    authenticator.loginWithUserPass('u2', 'p2'); // on the live socket, unanswered

    dropSocket();

    const before = sendSpy.mock.calls.length;
    opened$.next(true);
    expect(sendSpy.mock.calls.length).toBeGreaterThan(before);
  });

  it('auto-relogin resumes once the caller login has settled', () => {
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    dropSocket();
    authenticator.loginWithUserPass('u2', 'p2').subscribe();
    respondToCall(1, successResponse([UserRole.FullAdmin]));

    sendSpy.mockClear();
    opened$.next(true);
    expect(sendSpy).toHaveBeenCalled();
  });

  /**
   * A login is sent eagerly, so one whose observable is never subscribed is on
   * the wire with nothing to retire it. It cannot block reconnection for good:
   * it holds its slot only until the socket carrying it drops. Queued while the
   * socket is down, it keeps the slot across that drop — it will still be
   * delivered, and it is precisely the login the retry must not overtake — and
   * is retired on the next one.
   */
  it('an unsubscribed caller login is retired with the socket that carries it', () => {
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    authenticator.loginWithUserPass('u2', 'p2'); // never subscribed

    dropSocket();
    let before = sendSpy.mock.calls.length;
    opened$.next(true);
    // Still pending delivery, so the retry stands down.
    expect(sendSpy.mock.calls.length).toBe(before);

    dropSocket();
    before = sendSpy.mock.calls.length;
    opened$.next(true);
    // Carried by the socket that just died, so it is retired and the retry runs.
    expect(sendSpy.mock.calls.length).toBeGreaterThan(before);
  });

  /**
   * A login that is answered after its socket has already gone is retired
   * normally, leaving nothing behind to defer the retry.
   */
  it('a login answered after closed still lets the relogin fire', () => {
    authenticator.loginWithUserPass('u1', 'p1').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    authenticator.loginWithUserPass('u2', 'p2').subscribe({ error: () => {} });
    dropSocket();                       // count reset to 0 while it is in flight
    respondToCall(1, authErrResponse);    // now it settles -> decrements below 0

    sendSpy.mockClear();
    opened$.next(true);
    expect(sendSpy).toHaveBeenCalled();   // auto-relogin must still work
  });

  it('auto-relogin survives a superseded relogin', () => {
    authenticator.loginWithUserPass('u', 'p').subscribe();
    respondToCall(0, successResponse([UserRole.FullAdmin]));

    opened$.next(true);                       // auto-relogin, send 1
    authenticator.logout().subscribe();       // supersedes it, send 2
    respondToCall(1, successResponse([UserRole.FullAdmin]));

    authenticator.loginWithUserPass('u', 'p').subscribe();  // send 3
    respondToCall(3, successResponse([UserRole.FullAdmin]));

    sendSpy.mockClear();
    opened$.next(true);
    expect(sendSpy).toHaveBeenCalled();      // auto-relogin still alive
  });

  it('a late logout answer does not undo a login sent after it', () => {
    authenticator.logout().subscribe();                       // send 0
    authenticator.loginWithUserPass('u', 'p').subscribe();    // send 1

    respondToCall(1, successResponse([UserRole.FullAdmin]));  // login answers
    expect(authenticator.authenticated$.value).toBe(true);

    respondToCall(0, true);                                   // logout answers late

    expect(authenticator.authenticated$.value).toBe(true);
    expect(authenticator.credentials.username).toBe('u');
  });

  /**
   * This used to assert the opposite, because the answer set the flag as
   * `next(!success)`. A logout the server refuses does not put the caller back
   * in an authenticated session: the credentials are gone, nothing will
   * re-offer them, and the flag gates this client's own API access. It reports
   * whether this client holds a session, not whether the appliance does.
   */
  it('logout that fails still leaves the client unauthenticated', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.authenticated$.next(true);

      authenticator.logout().subscribe({
        next: () => {
          try {
            expect(authenticator.authenticated$.value).toBe(false);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        error: reject,
      });

      const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
      messages$.next({
        id: sent.id,
        error: { code: -1, message: 'logout failed' },
      } as unknown as TrueNasMessage);
    }));

  it('resets authentication when the connection closes', () => {
    authenticator.authenticated$.next(true);

    dropSocket();

    expect(authenticator.authenticated$.value).toBe(false);
  });
  /**
   * v25.10's `AuthCommonOptions` declares only `user_info` and is
   * `additionalProperties: false`, so asking it for a reconnect token is a
   * validation error rather than an ignored field — it would fail login on the
   * oldest version this client supports.
   */
  it('omits login_options against v25.10, which cannot accept it', () =>
    new Promise<void>((resolve, reject) => {
      const legacy = makeAuthenticator(v25);
      legacy.loginWithUserPass('admin', 'pw').subscribe({
        next: () => {
          try {
            const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
            expect(sent.params).toEqual([
              {
                mechanism: TrueNasAuthMechanism.Password,
                username: 'admin',
                password: 'pw',
              },
            ]);
            resolve();
          } catch (e) { reject(e as Error); }
        },
        error: reject,
      });
      respondWith(successResponse([UserRole.FullAdmin]));
    }));

  it('omits login_options when no version is known', () =>
    new Promise<void>((resolve, reject) => {
      // The authenticator is constructible without a version. Guessing that a
      // server supports the newer option is the guess that breaks login.
      const unknown = makeAuthenticator(undefined);
      unknown.loginWithUserPass('admin', 'pw').subscribe({
        next: () => {
          try {
            const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
            expect((sent.params as unknown[])[0]).not.toHaveProperty(
              'login_options'
            );
            resolve();
          } catch (e) { reject(e as Error); }
        },
        error: reject,
      });
      respondWith(successResponse([UserRole.FullAdmin]));
    }));

  it('token login sends TOKEN_PLAIN and asks for the next token', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithToken('tok-1').subscribe({
        next: () => {
          try {
            const sent = sendSpy.mock.calls.at(-1)?.[0] as TrueNasMessage;
            expect(sent.method).toBe('auth.login_ex');
            expect(sent.params).toEqual([
              {
                mechanism: TrueNasAuthMechanism.Token,
                token: 'tok-1',
                login_options: { reconnect_token: true },
              },
            ]);
            expect(authenticator.authenticated$.value).toBe(true);
            resolve();
          } catch (e) { reject(e as Error); }
        },
        error: reject,
      });
      respondWith(successResponse([UserRole.FullAdmin]));
    }));

  it('surfaces the reconnect token the server returned', () =>
    new Promise<void>((resolve, reject) => {
      // The point of the whole option: a caller needs the value to open a
      // second authenticated connection later.
      authenticator.loginWithToken('tok-1').subscribe({
        next: (res) => {
          try {
            expect(res.reconnect_token).toBe('tok-2');
            resolve();
          } catch (e) { reject(e as Error); }
        },
        error: reject,
      });
      respondWith({ ...successResponse([UserRole.FullAdmin]), reconnect_token: 'tok-2' });
    }));

  it('token auth failure throws AuthError(TokenAuthFailed)', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithToken('stale').subscribe({
        next: () => reject(new Error('expected a failure')),
        error: (err: AuthError) => {
          try {
            expect(err).toBeInstanceOf(AuthError);
            expect(err.code).toBe(AuthErrorCode.TokenAuthFailed);
            resolve();
          } catch (e) { reject(e as Error); }
        },
      });
      respondWith(authErrResponse);
    }));

  it('a refused login carries the response it was refused with', () => {
    const errors: unknown[] = [];
    authenticator.loginWithUserPass('admin', 'bad').subscribe({ error: e => errors.push(e) });
    respondWith(authErrResponse);

    expect((errors[0] as AuthError).response).toEqual(authErrResponse);
  });

  it('a refused token login says which refusal it was', () => {
    const errors: unknown[] = [];
    const expired = { response_type: AuthResponseType.Expired } as AuthResponse;
    authenticator.loginWithToken('old').subscribe({ error: e => errors.push(e) });
    respondWith(expired);

    expect(errors[0]).toBeInstanceOf(AuthError);
    expect((errors[0] as AuthError).code).toBe(AuthErrorCode.TokenAuthFailed);
    expect((errors[0] as AuthError).response?.response_type).toBe(AuthResponseType.Expired);
  });

  it('token login authenticates a non-admin, as password login does', () =>
    new Promise<void>((resolve, reject) => {
      authenticator.loginWithToken('tok-1').subscribe({
        next: res => {
          try {
            expect(authenticator.authenticated$.value).toBe(true);
            expect(res.user_info?.privilege.roles.$set).toEqual([]);
            resolve();
          } catch (e) { reject(e as Error); }
        },
        error: (err: AuthError) => reject(err),
      });
      respondWith(successResponse([]));
    }));

  /**
   * `AUTH_ERR` is not the only way token login fails. Middleware answers
   * `EXPIRED` when the account was locked or expired between minting and
   * spending the token, and `DENIED` on a permission refusal. Password login
   * lets non-`AUTH_ERR` answers through because it must return `OTP_REQUIRED`;
   * token login has no such case, so anything but success is a failure.
   */
  it.each(['DENIED', 'EXPIRED', 'REDIRECT'])(
    'token login treats %s as a failure, not a login',
    (responseType) =>
      new Promise<void>((resolve, reject) => {
        authenticator.loginWithToken('tok-1').subscribe({
          next: () => reject(new Error(`${responseType} reached next()`)),
          error: (err: AuthError) => {
            try {
              expect(err.code).toBe(AuthErrorCode.TokenAuthFailed);
              expect(authenticator.authenticated$.value).toBe(false);
              resolve();
            } catch (e) { reject(e as Error); }
          },
        });
        respondWith({ response_type: responseType });
      })
  );

});
