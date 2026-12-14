# @truenas/api-client

The TypeScript client for the TrueNAS JSON-RPC 2.0 WebSocket API, published to
npm. This file is the project's conventions and is authoritative: keep it true
with every change, and fix anything here a change makes false. `README.md` is
the user-facing documentation; `RELEASING.md` is how releases happen.

## Stack

- TypeScript ~5.9, strict (`noImplicitOverride`, `noPropertyAccessFromIndexSignature`,
  `useDefineForClassFields: false`), ESM source (`"type": "module"`).
- RxJS 7 as a **peer** dependency. Every request is a cold `Observable`, built
  with `defer`: nothing is sent until someone subscribes. Keep it that way.
- Yarn 4 through Corepack, `nodeLinker: node-modules`. Install with
  `yarn install --immutable`; never let an install rewrite `yarn.lock`.
- Node 22+ (`engines`); CI verifies on Node 22 and 24.
- tsup builds ESM and CJS with declarations into `dist/`, from two entries:
  `src/index.ts` (the package) and `src/testing/index.ts` (`@truenas/api-client/testing`).
- Vitest 3 (node environment, globals on, 20 s test timeout), ESLint 9 flat
  config, TypeDoc for the published reference.

## Commands

| Command | What it checks |
|---|---|
| `yarn typecheck` | three projects: `tsconfig.json` (sources), `tsconfig.spec.json` (specs), `tsconfig.scripts.json` (scripts) |
| `yarn lint` | `eslint .` |
| `yarn test` | `vitest run`; one file: `yarn test src/path/to/file.spec.ts` |
| `yarn build` | `tsup`, then `scripts/fix-namespace-enums.mjs` |
| `yarn check:dist` | no `@/` import left in `dist/`, both entries load, enums are values in the declarations |
| `yarn check:package` | publint and are-the-types-wrong on the packed tarball |
| `yarn docs:check` | a real TypeDoc render into `.typedoc-validate/`, which catches broken `{@link}`s |
| `yarn generate:api` | regenerates `src/generated/` (below) |

CI (`.github/workflows/ci.yml`) runs all but the last, in that order. On a
shared machine pass `--maxWorkers=2` to `yarn test`.

## Layout

```
src/
├── factory.ts              createTrueNasClient: version discovery, then the client for that version
├── version-discovery.ts    GET /api/versions on every hostname at once
├── config/                 the supported version range
├── client/                 TrueNasApiClient and one subclass per client version (v25-10, v27, v28)
├── api/truenas-api.ts      client.api: call, query, queryOne, queryCount, job, trackJob, events
├── connection/             TrueNasConnection (reconnect, ping, interceptor), CallLimiter, and the
│                           default transport: webSocketTransport building a TrueNasSocket
├── auth/                   TrueNasAuthenticator: logins, and logging back in after a reconnect
├── types/                  hand-written types, *.type.ts and *.interface.ts
├── enums/ errors/ utils/   *.enum.ts, *.errors.ts, *.utils.ts
├── generated/              per-version API types from middleware's dump; see below
├── testing/                the ./testing export: fakes for consumers' specs
└── index.ts                the public barrel
scripts/
├── generate-api-interface/ the generator and its fixtures and specs
├── fix-namespace-enums.mjs puts enum values back into the bundled .d.ts namespaces
└── check-dist.mjs          the post-build checks
test-data/                  JSON frames that specs import as test-data/…
```

Files are kebab-case. Specs sit beside their source as `*.spec.ts` (`*.spec.mts`
under `scripts/`). Import across `src/` with the `@/` alias; tsup bundles it
away and `check:dist` fails if one leaks into `dist/`.

## How a client is built

`createTrueNasClient` either takes a named `version` or discovers one, then
picks the client class from `CLIENT_BY_VERSION_KEY` in `src/factory.ts`. The key
is `year.month` up to v25 and the year alone from v27, so v27.1.0 runs on the
v27 client. `TrueNasApiClient` builds connection, authenticator, `api`, then
`ops`, in that order. Subclasses implement only `createOperations()`, which is
`client.ops`: the calls in `OperationMappings`
(`src/types/operation-mappings.interface.ts`) mapped onto whatever that version
offers. Adding a member there must be implemented by every client.

The version range lives in `src/config/api-version.config.ts`. The minimum is
the oldest generated version, so it moves only through `--min-version` in the
`generate:api` script. The maximum is written by hand and is the newest version
that has a client; a factory spec checks they agree. A new patch or minor
version needs only regenerated types. A new year also needs a client class and
its spec, an entry in `CLIENT_BY_VERSION_KEY`, and a raised maximum.

## Generated code

`src/generated/vX_Y_Z/` holds each version's types, call, job and event
directories. Later versions declare what changed and inherit the rest.
`src/generated/index.ts` lists `SUPPORTED_API_VERSIONS`. `MANIFEST.md` records
each method's history across versions and is generated too.

- **Do not hand-edit generated files**; change the generator in
  `scripts/generate-api-interface/` and regenerate. The CI review flags a hand
  edit.
- **Except the frozen ones.** Every file under `src/generated/v25_10_*/` starts
  with `FROZEN — generated once, then hand-maintained.` The generator skips any
  file carrying it. They hold entries no dump reproduces (`virt.*`,
  `pool.dataset.encryption_algorithm_choices`), guarded by
  `src/generated-*.spec.ts`. Never remove the marker. If the dump's slice for a
  frozen version drifts from `frozen-hashes.json`, the generator stops until a
  person reconciles it.
- `hand-removed.json` lists what is removed by hand at later versions;
  `manifest-appendix.md` adds MANIFEST rows the generator cannot see.
- `yarn generate:api` takes `--schema <dump.json>`. Without it, it runs
  middleware's `--dump-api` in Docker (`ghcr.io/truenas/middleware:master`),
  which this machine may not have. Regenerations ship as
  `feat(types)!: regenerate from the <date> middleware dump`.

For what a middleware method accepts or returns, read
[truenas/middleware](https://github.com/truenas/middleware) rather than
inferring it from this repository's types.

## Specs that pin things

A change to any of these is a change to the spec as well:

- `src/index.spec.ts` pins the exact runtime export list of the package and one
  namespace per generated version. `src/testing/index.spec.ts` does the same for
  `./testing`.
- `src/readme.spec.ts` holds type-level copies of the README's examples. It is
  hand-maintained: a README example you change or add gets its copy changed or
  added there. `ops.smbStatus` examples live in `src/client/smb-status-ops.spec.ts`.
- `scripts/release-config.spec.mts` reads the title pattern out of the comment in
  `.github/workflows/pr-title.yml` and checks `.releaserc.json` agrees.

Connection specs replace the socket with `vi.mock('@/connection/truenas-socket')`,
which loads `src/connection/__mocks__/truenas-socket.ts` (`simulateOpen`,
`simulateClose`, the frames sent), and fix request ids by mocking `randomUUID`
from `@/utils/utils`. That mock is the default transport's; a connection given
its own `transport` (`ConnectionOptions.transport`) uses neither, and
`truenas-connection-transport.spec.ts` drives one through an in-memory transport.

## Public API

Everything exported from `src/index.ts` and `src/testing/index.ts` is under
semver, and the package is past 1.0, so a breaking change releases a major.
`./testing` is public too: `createFakeClient`, `FakeConnection` and the other
fakes subclass the real classes so the real dispatch code runs, and they must
keep behaving like the real connection when it changes. Errors are classes:
`TrueNasApiError` for a refused call, `AuthError` with an `AuthErrorCode` for a
login, and `VersionDiscoveryError` subclasses from `createTrueNasClient`.
Logging goes through the `Logger` interface (`src/logger.ts`); the default logs
nothing.

When a change alters what a user of the package sees, update the README section
for it in the same pull request.

## Comments

Exported symbols carry JSDoc that says what they do and why, and TypeDoc
publishes it. ESLint's `truenas/max-comment-lines` caps any one comment at 10
non-blank lines (off for `src/generated/`). Split a longer explanation, or move
history into the commit message.

## Pull requests and releases

A squash merge uses the pull request title as the commit subject, and
semantic-release reads it. Two required checks read the title:

- `pr-title`: a Conventional Commit, `type(scope)!: subject`. `feat`, `fix`,
  `perf` and `refactor` release a patch, `!` a major, the rest nothing.
- `check-ticket`: a Jira key `TNC-<n>`, in the prefix the parser strips:
  `TNC-2692 / v2.3 / fix(auth)!: report a wrong one-time code the same way`.

A board ticket here has no TNC key, and none may be invented. Open the pull
request with the Conventional Commit title alone and ask the default responder
for the key; `check-ticket` stays red until the title carries one.

`package.json` keeps `"version": "0.0.0"`; never edit it.
