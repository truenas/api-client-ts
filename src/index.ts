/**
 * `@truenas/api-client` — a framework-agnostic, RxJS-first client for the
 * TrueNAS JSON-RPC 2.0 (versioned) API.
 *
 * The curated public API. Everything exported here is the package's contract
 * under semver; connection/socket internals are intentionally not re-exported
 * (reach them via `client.connection` / `client.api` / `client.authenticator`).
 *
 * @module @truenas/api-client
 */

// ── Factory (primary entry point) ────────────────────────────────────────────
export { createTrueNasClient } from '@/factory';
export type { CreateClientOptions, DefaultApiDirectory } from '@/factory';

// ── Generated API types (from `middlewared --dump-api --keep-refs`) ──────────
// Version namespaces (v25_10_5, v27_0_0, v28_0_0, …), version-suffixed
// directory aliases (ApiCallDirectoryV28_0_0, ApiDirectoryV28_0_0, …), and the
// query grammar re-exported per version. Regenerate with `yarn generate:api`.
export * from '@/generated';

// ── Clients ──────────────────────────────────────────────────────────────────
export { TrueNasApiClient } from '@/client/truenas-api-client';
export { TrueNasApiClientV2510 } from '@/client/truenas-api-client-v25-10';
export { TrueNasApiClientV27 } from '@/client/truenas-api-client-v27';
export { TrueNasApiClientV28 } from '@/client/truenas-api-client-v28';

// ── Version discovery (advanced) ─────────────────────────────────────────────
export { VersionDiscovery } from '@/version-discovery';
export {
  VersionDiscoveryError,
  VersionTooOldError,
  VersionTooNewError,
  VersionEndpointNotFoundError,
  VersionDiscoveryTimeoutError,
  VersionDiscoveryNetworkError,
  NoCompatibleVersionsError,
  InvalidVersionResponseError,
} from '@/errors/version-discovery.errors';

// ── Auth ─────────────────────────────────────────────────────────────────────
export { AuthError, AuthErrorCode } from '@/errors/auth.errors';
export type { PasswordLoginOptions } from '@/auth/truenas-authenticator';
export { TrueNasAuthMechanism } from '@/enums/truenas-auth-mechanism.enum';
export { UserRole } from '@/enums/user-role.enum';
export type { UserRoleName } from '@/enums/user-role.enum';

// ── Logging ──────────────────────────────────────────────────────────────────
export { consoleLogger, noopLogger } from '@/logger';
export type { Logger } from '@/logger';

// ── Version-agnostic operations ──────────────────────────────────────────────
export type { OperationMappings } from '@/types/operation-mappings.interface';

// The unified shapes `ops.smbStatus` speaks in. Deliberately distinct from the
// generated `SMBStatusOptions`, which describes one version's dump; these
// describe the contract v25.10 and v27+ both honour. Named `Smb…` rather than
// `SMB…` so the two cannot be confused at a call site, and so neither shadows
// the other through `export * from '@/generated'`.
//
// `SmbStatusParams` is deliberately not among them. It is the positional wire
// tuple, built internally and accepted by nothing on this surface, so exporting
// it would add a semver commitment for a type no consumer can pass anywhere.
export type {
  SmbStatusInfoLevel,
  SmbStatusOptions,
  SmbStatusRequest,
  SmbStatusResponse,
  SmbStatusRow,
} from '@/types/smb-status.type';

// ── Reading a version's surface ──────────────────────────────────────────────
// The method names a client accepts come from the generated directories, so
// there is no separate list of endpoint constants to import: pass the method
// name as a string literal and the surface decides whether it exists.
export type {
  ApiDirectoryShape,
  ArgsOf,
  BaseApiDirectory,
  CallMethod,
  CallParams,
  CallResponse,
  EventKind,
  EventName,
  EventSourceName,
  EventUnion,
  JobMethod,
  JobParams,
  JobResult,
  SubscribableEvent,
  SubscriptionArgs,
  SubscriptionParams,
} from '@/types/api-directory.type';
export type {
  QueryDirectory,
  QueryEntity,
  QueryListOptions,
  QueryMethod,
  QueryRow,
  QuerySingleOptions,
} from '@/types/query.type';

// ── Core types ───────────────────────────────────────────────────────────────
export { VersionCompatibility } from '@/types/api-version.type';
export type { ApiVersion, ApiVersionResponse } from '@/types/api-version.type';
export { isJobFinished, JobState } from '@/types/job.type';
export type { Job, JobProgress } from '@/types/job.type';
export type { TrueNasCalendarDate, TrueNasDate } from '@/types/truenas-date.type';
export { TrueNasApiError } from '@/errors/api.errors';
export { ClientClosedError, ConnectionLostError } from '@/errors/connection.errors';
export { getApiErrorMessage } from '@/types/api-error.type';
export type {
  ApiError,
  TrueNasErrorData,
  TrueNasErrorFrame,
} from '@/types/api-error.type';
// Value export for the same reason as `AppState` below: `response_type` is a
// string enum, which rejects its own literals, so without it a consumer cannot
// name any arm — nor script one through `fakeAuthResponse` or `failNextLogin`.
export { AuthResponseType } from '@/types/auth.type';
export type { AuthResponse } from '@/types/auth.type';
// A wire frame. Exported because a `ConnectionInterceptor` is handed them and
// injects them, so a consumer writing one has to name the type.
export type { TrueNasMessage } from '@/types/truenas-message.type';
export type {
  ApplianceProtocol,
  ConnectionClose,
  ConnectionEndpoint,
  ConnectionInterceptor,
  ConnectionOptions,
  ReconnectOptions,
  TransportEvents,
  TransportFactory,
  TransportTarget,
  TrueNasTransport,
} from '@/types/transport.type';
export type { Container } from '@/types/container.type';
// Value export, not type-only: `Container.status` is an `AppState`, and
// without the enum itself a consumer has nothing to compare it against —
// they would have to re-declare the string literals and hope they match.
export { AppState } from '@/types/app-query.type';
export type { ApiKeyCreate } from '@/types/api-key-create.type';
