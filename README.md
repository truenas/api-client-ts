# @truenas/api-client

The TypeScript client for the TrueNAS API. Every method, parameter and response
middleware exposes is checked at compile time, and every request travels over
one self-healing WebSocket.

```typescript
const users = await firstValueFrom(
  client.api.query('user.query', [['builtin', '=', false]], { select: ['id', 'username'] })
);
// users: Pick<UserEntry, 'id' | 'username'>[]
```

## Why this client

- **Typed from the source.** Types are generated from `middlewared --dump-api`
  for every supported release. A misspelled method, a missing parameter or a
  filter on a field that doesn't exist fails the build, not the user.
- **Version-aware.** The client asks the appliance which API it speaks and
  builds the matching implementation. API versions v25.10.0 through v28.0.0
  are supported side by side.
- **One call across releases.** `client.ops` keeps working when middleware
  renames or reshapes an endpoint between versions.
- **Queries that know their shape.** List, single entry or count is chosen by
  the method you call, and `select` narrows the result to the fields you asked
  for.
- **Jobs and events as streams.** Jobs report progress until they finish.
  Collection subscriptions deliver typed changes and come back after a
  reconnect.
- **Built to stay connected.** It races every hostname you give it, retries,
  keeps the socket alive, holds requests made while it reconnects, and logs
  password and API-key sessions back in.
- **Framework-agnostic.** Plain RxJS, no framework. ESM and CommonJS, Node 22+
  or any modern browser, and your own logger.

## Install

```bash
npm install @truenas/api-client rxjs
```

`rxjs` ^7.8 is a peer dependency.

## Quick start

```typescript
import { createTrueNasClient } from '@truenas/api-client';
import { firstValueFrom } from 'rxjs';

const client = await createTrueNasClient({
  uuid: systemUuid,
  hostnames: ['truenas.local', '192.168.1.50'],
  enabled: true,
});

await firstValueFrom(
  client.authenticator.loginWithApiKey({ username: 'admin', key: apiKey })
);

const info = await firstValueFrom(client.api.call('system.info'));
console.log(`${info.hostname} runs ${info.version}`);

client.close();
```

Every request is a cold `Observable`: nothing is sent until you subscribe, so
requests compose with the rest of RxJS. `firstValueFrom` turns one into a
promise.

## Logging in

| Method | Use it for |
|---|---|
| `loginWithUserPass(username, password, options?)` | Interactive logins. Resolves with `response_type: 'OTP_REQUIRED'` when two-factor is on. Pass `{ rememberPassword: false }` to keep the password out of memory once the login succeeds. |
| `loginWithOtp(code)` | The second step of a two-factor login. On v27 and later, its answer carries the session's `reconnect_token`. |
| `loginWithApiKey({ username, key })` | Services and scripts. |
| `loginWithToken(token)` | Opening another session from a previous login's `reconnect_token`. |

All four live on `client.authenticator`. Password and API-key sessions log back
in by themselves after a reconnect, unless the password login passed
`rememberPassword: false`; a token session is the caller's to restore.
`authenticated$` tracks the session, `logout()` ends it, and a rejected login
errors with an `AuthError` carrying an `AuthErrorCode`, plus the refusing
`response` when middleware answered with one (`response.response_type` tells
`EXPIRED`, `DENIED` and `REDIRECT` apart from `AUTH_ERR`).

A wrong one-time code errors from `loginWithOtp(code)`; it never emits
`OTP_REQUIRED`. Releases differ on whether the login survives a wrong code
(25.10 keeps it for up to three tries, 27 and later drop it), and the API
version does not tell them apart, so read `loginPending` off the error instead:

```typescript
client.authenticator.loginWithOtp(code).subscribe({
  next: () => { /* signed in */ },
  error: (err: unknown) => {
    if (!(err instanceof AuthError)) throw err;
    if (err.loginPending) askForAnotherCode();  // OtpAuthFailed, login still open
    else startOverWithPassword();               // OtpAuthFailed or OtpLoginNotPending
  },
});
```

## Calls

```typescript
client.api.call('system.info');                 // Observable<SystemInfoResult>
client.api.call('alert.dismiss', ['uuid-1']);   // params checked against the method
client.api.call('nope.nope');                   // ✗ compile error
```

A failed call errors with a `TrueNasApiError`. Its `message` is middleware's own
reason, and the rest of the error is there too: `errname` (such as `EINVAL`),
and `data.extra`, where a validation error names the fields it rejected.

A call whose socket closes after the request was written errors with a
`ConnectionLostError` instead, and one still pending when the client is closed
errors with a `ClientClosedError`, which is a kind of `ConnectionLostError`.
The two errors mean different things. A `TrueNasApiError` means middleware
refused the call and did nothing. A `ConnectionLostError` means the outcome is
unknown: the call may or may not have run, so read the state again before
retrying it:

```typescript
client.api.call('pool.dataset.create', [{ name: 'tank/media' }]).subscribe({
  error: (error) => {
    if (error instanceof ConnectionLostError) return checkWhetherItExists();
    if (error instanceof TrueNasApiError) return showRefusal(error.message);
  },
});
```

A call made while no socket is open is still sent on the next one. Job starts
behave the same way. A job already started and followed with `trackJob` or
`job` is read again after a reconnect, and fails only when the client is closed.

## Queries

```typescript
client.api.query('user.query', [['uid', '>', 1000]]);                // UserEntry[]
client.api.query('user.query', [], { select: ['id', 'username'] });  // Pick<UserEntry, 'id' | 'username'>[]
client.api.queryOne('user.query', [['username', '=', 'root']]);      // UserEntry
client.api.queryCount('user.query');                                 // number
client.api.query('user.query', [['uidd', '>', 1000]]);               // ✗ no such field
```

When you build options in a variable, write `satisfies QueryListOptions<…>`
rather than a type annotation, so the result keeps its precise type.

## Jobs

```typescript
client.api.job('pool.dataset.export_key', ['tank/encrypted']).subscribe(job => {
  progress.set(job.progress.percent ?? 0);

  if (job.state === JobState.Success) save(job.result);
  if (job.state === JobState.Failed) report(job.error);
});
```

The stream emits each state and completes when the job finishes. A failed job
completes too, with `state` and `error` set. A job method refused before it
starts a job, such as for a validation error, errors with a `TrueNasApiError`
instead, because there is no job to report.

## Events

```typescript
client.api.events('app.query').subscribe(change => {
  if (change.msg === 'removed') return removeRow(change.id);
  upsertRow(change.fields);
});
```

Changes are typed per collection and discriminated on `msg`. One server
subscription is shared by every subscriber and re-registered after each
reconnect. When the last subscriber leaves, it is released with
`core.unsubscribe`. If middleware refuses the subscription because the
connection already has as many calls in flight as it allows, the client asks
again a second later. If the session lacks the role, the stream stays silent.

Event sources take their arguments after the name, typed from the method's
`subscriptionParams`:

```typescript
client.api.events('filesystem.file_tail_follow', { path: '/var/log/messages' })
  .subscribe(line => append(line.fields.data));
```

A source with different arguments is a separate subscription. If middleware
ends a source, the stream completes. If it rejects the arguments, the stream
errors with a `TrueNasApiError`.

## Working across versions

Without a hint, the client is typed as the oldest supported version, since that
is a safe floor against any appliance. Reach newer methods one of two ways:

```typescript
// Discover the version, and write against v27:
const client = await createTrueNasClient<ApiDirectoryV27_0_0>(options);
client.api.query('container.query');

// Or skip discovery, and let the types follow the version:
const pinned = await createTrueNasClient({ ...options, version: 'v28.0.0' });
pinned.api.query('container.query');
```

A type argument is a claim about the appliance. Discovery still decides which
client you get. A named `version` skips discovery and also selects the
WebSocket endpoint, so name the version the appliance actually runs. The types
follow it when the version is a literal.

To be written against one version but run against whatever the appliance
serves, as an appliance's own UI is, keep the `version` and move the socket:

```typescript
const client = await createTrueNasClient({
  ...options,
  version: 'v28.0.0',            // the surface you compile against
  websocketPath: '/api/current', // the appliance's newest version, whichever it is
});
```

The client then works against an older or newer release call for call; a
method or field that release lacks fails when it is called rather than at
compile time.

Each version's models are under its namespace, and its enums are values there
as well as types, so a request can be built from them:

```typescript
import { v28_0_0 } from '@truenas/api-client';

const type: v28_0_0.KeychainCredentialEntryType = v28_0_0.KeychainCredentialEntryType.SshKeyPair;
```

For code that must run against any supported release, use `client.ops`. It
offers the same calls on every version and maps them onto whatever that version
provides:

```typescript
client.ops.containerQuery();                    // Observable<Container[]>
client.ops.containerStop(id, { force: true });  // Observable<Job | null>
client.ops.smbStatus({ infoLevel: 'SESSIONS' });
```

Per-version details, such as permissions that differ between releases, are in
the `OperationMappings` reference.

Some behaviour differs between versions in ways no type can express, because a
default is not part of a TypeScript signature. One worth knowing: at v28.0.0,
`config.save()` with no arguments includes the secret seed in the backup, where
at v25.10 and v27.0 the same call left it out. That seed decrypts every
password, private key and API key the backup contains, so treat such a backup
as a secret; pass `{ secretseed: false }` for the old behaviour, bearing in mind
a backup saved without it cannot be uploaded. These are recorded as they are
found in
[`src/generated/MANIFEST.md`](https://github.com/truenas/api-client-ts/blob/main/src/generated/MANIFEST.md),
which is in the repository rather than the published package.

## Connection

```typescript
client.connection.opened.subscribe(open => indicator.set(open));
client.connection.setEnabled(false);   // disconnect; true connects again
client.close();                        // disconnect for good
```

The connection reconnects on its own and never gives up, so an appliance
rebooting or failing over just comes back. `retryDelay` (default 10 s) sets the
pause between failed attempts. `maxRetry` (default 3) sets how many retries run
before `hasConnectionError$` reports an error; retrying carries on after that.
Pass `maxRetry: Infinity` so failed attempts never report one. Losing a live
socket still does, until a socket opens again:

```typescript
const client = await createTrueNasClient({
  uuid, hostnames, enabled: true, retryDelay: 5_000, maxRetry: Infinity,
});
```

The one close that stops retrying is 1008: the appliance refusing this client,
for example because its address is not in Allowed IP Addresses. `closes$`
reports every socket close with its code, so the two cases can be told apart:

```typescript
client.connection.closes$.subscribe(({ code, reason, refused }) => {
  if (refused) showAccessDeniedDialog(reason);
});
```

`setEndpoint` re-points a live client at new hostnames or a new protocol, for
example after the GUI address changes. The socket reconnects there; the API
version stays the same, so a different version needs a new client:

```typescript
client.connection.setEndpoint({ hostnames: ['10.0.0.5'], protocol: 'http:' });
```

Middleware holds 20 calls per connection on current releases and refuses the
next one, so a client that can put more than that in flight at once (an app
loading a dashboard, say) should cap itself with `maxConcurrentCalls`. Calls
beyond the cap wait, in order, for an answer to make room. Every frame counts,
the client's own `core.ping` included:

```typescript
const client = await createTrueNasClient({ uuid, hostnames, enabled: true, maxConcurrentCalls: 20 });
```

Calls still waiting when a socket is lost are held until the session is
authenticated again, since a new socket starts signed out. If the next person to
sign in may not be the one who made those calls, end them first:
`client.connection.refuseHeldCalls()` answers each with `ENOTAUTHENTICATED`.

An `interceptor` sees the connection's traffic, for a debug panel or for
mocking calls in a running app. `outgoing` gets every frame before it is
written, including the client's own `core.set_options` and `core.ping`, and
returning `false` keeps a frame from `send` off the socket. `injected$` frames
are read as if the appliance had sent them, one tick later. `incoming` gets
every frame read:

```typescript
const mocked$ = new Subject<TrueNasMessage>();
const client = await createTrueNasClient({
  uuid, hostnames, enabled: true,
  interceptor: {
    outgoing: (frame) => {
      if (frame.method !== 'system.info') return;
      mocked$.next({ jsonrpc: '2.0', id: frame.id, result: fakeInfo });
      return false;
    },
    incoming: (frame) => console.debug('<-', frame),
    injected$: mocked$,
  },
});
```

A `transport` replaces the WebSocket with anything else that carries the same
JSON-RPC frames, such as a WebRTC DataChannel for an appliance outside the
network. The factory is called once per hostname on every attempt, with that
hostname, the protocol and the path the WebSocket would have opened. What it
returns has `messages()`, `next(frame)` and `complete()`; it calls
`events.opened()` once frames can flow and `events.closed({ code, reason })`
once they cannot. The client subscribes to `messages()` once and shares it, so
it need not be multicast, and an answer must arrive after the `next()` that
asked for it returns, as over a network. Everything above it works as it does over a WebSocket: the
race between hostnames, reconnecting, the interceptor, `maxConcurrentCalls` and
logging in. Close codes are read as WebSocket ones: report 1006 for a channel
lost or failed to open, and 1008 when the remote side refuses the client, which
stops retrying as it does for an appliance's own refusal. Version discovery is
plain HTTP, so a client with a `transport` must also be given `version`.
`openTimeout` (default 10 s, at most 2 147 483 647 ms) is how long each
transport has to open:

```typescript
const client = await createTrueNasClient({
  uuid,
  hostnames: [systemUuid],   // whatever your transport understands as a target
  enabled: true,
  version: 'v27.0.0',
  openTimeout: 30_000,
  transport: (target, events) => createDataChannelTransport(peer, target, events),
});
```

An appliance served without TLS needs `protocol: 'http:'`, which switches
discovery to `http` and the socket to `ws`. It describes the appliance, not the
page, and defaults to `https:`.

Pass `logger: consoleLogger`, or any object implementing `Logger`, to see what
the client is doing.

## Errors

- **Calls, queries and job starts** error with `TrueNasApiError`. Its `message`
  is middleware's reason, and `errname`, `code` and `data` carry the rest.
- **Calls, queries and job starts** error with `ConnectionLostError` when their
  socket closes before they are answered. They, and tracked jobs, error with its
  subclass `ClientClosedError` when the client is closed. Its `method` names the
  call, or `core.get_jobs` for a tracked job. Unlike a `TrueNasApiError`, the
  outcome is unknown.
- **Logins** error with `AuthError`. Check `code` against `AuthErrorCode`.
- **`createTrueNasClient`** rejects with a `VersionDiscoveryError` subclass, such
  as `VersionTooOldError`, `VersionTooNewError` or
  `VersionDiscoveryNetworkError`.

## Documentation

The full API reference is at <https://truenas.github.io/api-client-ts/>,
generated from the source with each release.

## Development

```bash
corepack enable          # once, for Yarn 4
yarn install
yarn build               # ESM + CJS + .d.ts into dist/
yarn typecheck           # sources, specs and scripts
yarn test
yarn lint
yarn generate:api        # regenerate src/generated from middleware dumps
```

Releases are automated from commit titles. See [RELEASING.md](RELEASING.md).
