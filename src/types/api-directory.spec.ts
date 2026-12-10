/**
 * Type-level tests for the API surface a client is parameterised with.
 *
 * The parameter used to be a single *call* directory. It is now the whole
 * surface — `call`, `job`, `event` — because the three are facets of one
 * version, and the verbs added in later phases each read a different facet.
 * These pin the two things that change silently if the parameter drifts back:
 * what the constraint rejects, and what a client that names no version reaches.
 *
 * The assertions are compile-time; the `it` blocks exist so the file is picked
 * up by `tsconfig.spec.json` and the runtime suite.
 */
import type { Observable } from 'rxjs';
import { describe, expectTypeOf, it } from 'vitest';
import { TrueNasApi } from '@/api/truenas-api';
import { TrueNasApiClient } from '@/client/truenas-api-client';
import type {
  ApiCallDirectoryV27_0_0,
  ApiDirectoryByVersion,
  ApiDirectoryV27_0_0,
  SUPPORTED_API_VERSIONS,
  v25_10_0,
} from '@/generated';
import type {
  BaseApiDirectory,
  EventName,
  EventSourceName,
  EventUnion,
  SubscriptionParams,
} from '@/types/api-directory.type';
import type { Job, JobProgress, JobState } from '@/types/job.type';
import type { QueryEntity, QueryRow } from '@/types/query.type';
import type { TrueNasDate } from '@/types/truenas-date.type';

describe('the surface a client is typed against', () => {
  /**
   * The migration hazard, and the reason the parameter is constrained rather
   * than left open: a call directory is the thing every caller passed before,
   * and it is structurally close enough that an unconstrained parameter would
   * accept it. It would then resolve `D['call']` to nothing, and every query
   * verb would silently accept no method at all.
   */
  it('rejects a bare call directory', () => {
    // @ts-expect-error a call directory is one facet, not a whole surface.
    expectTypeOf<TrueNasApi<ApiCallDirectoryV27_0_0>>().not.toBeNever();
    // @ts-expect-error same, through the client.
    expectTypeOf<TrueNasApiClient<ApiCallDirectoryV27_0_0>>().not.toBeNever();

    expectTypeOf<TrueNasApi<ApiDirectoryV27_0_0>>().not.toBeNever();
  });

  /**
   * The default is the intersection of every generated version, so it is sound
   * against any server and genuinely small. Both halves are asserted: a test
   * that only checked what the default *reaches* would pass just as happily
   * against a default that reaches everything, which is the unsound direction.
   */
  it('defaults to the entries every version shares, and no more', () => {
    const api = {
      query: () => undefined,
    } as unknown as TrueNasApi;

    expectTypeOf<TrueNasApi>().toEqualTypeOf<TrueNasApi<BaseApiDirectory>>();

    // In the shared base. `core.get_jobs` used to stand here and no longer
    // can: v27 added `exc_info.errname`, so its shape is not identical across
    // versions any more and the base dropped it.
    // `alertservice.query` stood here too, until v28 changed its alert service models.
    api.query('cronjob.query');
    api.query('service.query');

    // @ts-expect-error not in the shared base — naming a version is the fix.
    api.query('pool.query');
    // @ts-expect-error likewise.
    api.query('user.query');
  });

  /**
   * `call`, `job` and `event` have to travel together. Pairing one version's
   * calls with another's events describes no server that exists, and the
   * failure would be invisible — every individual method would type-check.
   */
  it('carries all three facets of one version', () => {
    expectTypeOf<
      ApiDirectoryV27_0_0['call']
    >().toEqualTypeOf<ApiCallDirectoryV27_0_0>();
    expectTypeOf<keyof ApiDirectoryV27_0_0>().toEqualTypeOf<
      'call' | 'job' | 'event'
    >();
  });
});

describe('call and callAndGetJobId', () => {
  const api = {
    call: () => undefined,
    callAndGetJobId: () => undefined,
  } as unknown as TrueNasApi;

  const v27 = {
    call: () => undefined,
  } as unknown as TrueNasApi<ApiDirectoryV27_0_0>;

  /**
   * The property that replaces the endpoint constants this package used to
   * export. A misspelled or non-existent method was previously a runtime
   * error — the constant list was hand-maintained and covered 65 of 641
   * methods, so anything outside it went as a bare string.
   */
  it('rejects a method the surface does not have', () => {
    // @ts-expect-error no such method anywhere.
    api.call('unknown.endpoint');
    // @ts-expect-error a real method, but not in the shared base.
    api.call('container.start', [5]);

    // The same name against a surface that does have it.
    v27.call('container.start', [5]);
  });

  it('takes params and response from the directory entry', () => {
    expectTypeOf(api.call('alert.list_policies')).toEqualTypeOf<
      Observable<string[]>
    >();
    expectTypeOf(api.call('alert.dismiss', ['uuid-1'])).toEqualTypeOf<
      Observable<null>
    >();

    // @ts-expect-error `uuid` is a string, not a number.
    api.call('alert.dismiss', [7]);
  });

  /**
   * The reason `call` takes a rest parameter rather than an optional one. A
   * single `params?` let a method that needs an argument be called without
   * one, because whether the directory said params were required was never
   * consulted.
   */
  it('requires params exactly when the method takes them', () => {
    api.call('alert.list_policies');
    api.call('system.info');

    // @ts-expect-error `alert.dismiss` needs a uuid.
    api.call('alert.dismiss');
  });

  /**
   * Two disjoint key spaces, not one with a flag. Which directory a method
   * lives in is a fact about the method — `app.start` runs as a job and
   * `app.query` does not — so neither verb accepts the other's names.
   */
  it('keeps the call and job key spaces apart', () => {
    expectTypeOf(api.callAndGetJobId('app.start', ['my-app'])).toEqualTypeOf<
      Observable<number>
    >();

    // @ts-expect-error `app.start` is a job, not a call.
    api.call('app.start', ['my-app']);
    // @ts-expect-error `system.info` is a call, not a job.
    api.callAndGetJobId('system.info');
    // @ts-expect-error a job's params are checked the same way.
    api.callAndGetJobId('app.start', [7]);
  });
});

describe('job results', () => {
  const api = {
    job: () => undefined,
    trackJob: () => undefined,
  } as unknown as TrueNasApi;

  /**
   * `result` is nullable on every arm, not just typed by method. `job()` emits
   * while the job is still running, and a running job has no result — measured
   * on a live appliance, a `RUNNING` emission carries `result: null`. A failed
   * job ends with `null` too, so a terminal state is not enough either.
   */
  it('keeps the result nullable, because progress emissions have none', () => {
    type ImportResult = Job<v25_10_0.PoolImportFind[]>['result'];

    expectTypeOf<Job<string>['result']>().toEqualTypeOf<string | null>();
    expectTypeOf<ImportResult>().toEqualTypeOf<
      v25_10_0.PoolImportFind[] | null
    >();
    // Still the method's own result once the caller has narrowed.
    expectTypeOf<NonNullable<ImportResult>>().toEqualTypeOf<
      v25_10_0.PoolImportFind[]
    >();
  });

  /**
   * The reason `job` exists rather than leaving callers to compose
   * `callAndGetJobId` with `trackJob`: composing them by hand throws away the
   * link between the method and its result.
   */
  it('carries the result type from the job directory', () => {
    expectTypeOf(api.job('pool.import_find')).toEqualTypeOf<
      Observable<Job<v25_10_0.PoolImportFind[]>>
    >();
    expectTypeOf(api.job('pool.dataset.export_key', ['tank/enc'])).toEqualTypeOf<
      Observable<Job<string | null>>
    >();
    expectTypeOf(api.job('app.start', ['my-app'])).toEqualTypeOf<
      Observable<Job<null>>
    >();
  });

  /**
   * A job id says nothing about which method produced it, so `trackJob` cannot
   * infer the result and must not pretend to. `unknown` forces the caller to
   * narrow; naming `R` explicitly is their assertion, not an inference.
   */
  it('degrades to unknown when a job is reached by id alone', () => {
    expectTypeOf(api.trackJob(42)).toEqualTypeOf<Observable<Job<unknown>>>();
    expectTypeOf(api.trackJob<string>(42)).toEqualTypeOf<
      Observable<Job<string>>
    >();
  });

  /**
   * `Job` is the generated `core.get_jobs` entity with named overrides, so
   * fields nobody overrode must still arrive from the dump — otherwise the
   * refinement has quietly become a hand-written type again, and stops
   * tracking the generated surface.
   */
  it('refines the generated shape rather than replacing it', () => {
    // Overridden, because the dump is weaker than what the server sends.
    expectTypeOf<Job['state']>().toEqualTypeOf<JobState>();
    // NOT overridden: the dump says `percent` may be null and nothing observed
    // disproves it, so narrowing would invent a guarantee rather than correct
    // one. `extra` survives for the same reason.
    expectTypeOf<Job['progress']['percent']>().toEqualTypeOf<number | null>();
    expectTypeOf<Job['progress']['description']>().toEqualTypeOf<string>();
    // Never null: middleware stamps it in `Job.__init__`, before the job waits.
    expectTypeOf<Job['time_started']>().toEqualTypeOf<TrueNasDate>();
    expectTypeOf<Job['time_finished']>().toEqualTypeOf<TrueNasDate | null>();
    expectTypeOf<Job['progress']>().toEqualTypeOf<JobProgress>();
    expectTypeOf<Job['description']>().toEqualTypeOf<string | null>();

    // Inherited from the generated entity, untouched.
    expectTypeOf<Job['id']>().toEqualTypeOf<number>();
    expectTypeOf<Job['transient']>().toEqualTypeOf<boolean>();
    expectTypeOf<Job['exception']>().toEqualTypeOf<string | null>();
  });

  /**
   * The tripwire that deriving from a frozen version took away.
   *
   * `Job` used to come from the shared base, so any divergence in
   * `core.get_jobs` deleted the key and `job.type.ts` stopped compiling —
   * which is how `exc_info.errname` was caught. A frozen entry cannot diverge,
   * so this is what fails instead.
   *
   * It compares the *shapes*, not the key lists. A key-list version passed the
   * very drift that started this: `errname` is nested inside `exc_info`, and
   * the top-level keys never moved. The newest version is derived from
   * `SUPPORTED_API_VERSIONS` rather than named, so adding one does not quietly
   * retire the guard.
   */
  it('matches the newest version everywhere it does not override', () => {
    type Newest = typeof SUPPORTED_API_VERSIONS extends readonly [
      ...unknown[],
      infer Last,
    ]
      ? Last
      : never;
    type NewestJob = QueryEntity<
      ApiDirectoryByVersion[Newest & keyof ApiDirectoryByVersion]['call'],
      'core.get_jobs'
    >;

    // The keys `job.type.ts` deliberately replaces. Everything else has to be
    // the newest version's shape, all the way down.
    type Overridden =
      | 'state'
      | 'result'
      | 'progress'
      | 'time_started'
      | 'time_finished'
      | 'message_ids'
      | 'exc_info';

    expectTypeOf<Omit<Job, Overridden>>().toEqualTypeOf<
      Omit<NewestJob, Overridden>
    >();
  });

  /**
   * The overridden keys, one level in: their own shapes are replaced, so the
   * assertion above cannot see a field appearing inside them — which is
   * exactly where `errname` appeared.
   */
  it('carries every field the newest version nests inside an override', () => {
    type Newest = typeof SUPPORTED_API_VERSIONS extends readonly [
      ...unknown[],
      infer Last,
    ]
      ? Last
      : never;
    type NewestJob = QueryEntity<
      ApiDirectoryByVersion[Newest & keyof ApiDirectoryByVersion]['call'],
      'core.get_jobs'
    >;

    type MissingFrom<Override extends keyof Job & keyof NewestJob> = Exclude<
      keyof NonNullable<NewestJob[Override]>,
      keyof NonNullable<Job[Override]>
    >;

    expectTypeOf<MissingFrom<'exc_info'>>().toEqualTypeOf<never>();
    expectTypeOf<MissingFrom<'progress'>>().toEqualTypeOf<never>();
  });

  /**
   * The half of that the `Exclude` cannot see: a field `Job` declares only
   * because it was added by hand. v27 sends `errname` and v25.10 does not, so
   * it is optional — and nothing else in the tree pins it.
   */
  it('keeps the hand-added errname optional', () => {
    expectTypeOf<NonNullable<Job['exc_info']>['errname']>().toEqualTypeOf<
      string | null | undefined
    >();
  });
});

describe('events', () => {
  const api = { events: () => undefined } as unknown as TrueNasApi;

  it('rejects an event the surface does not have', () => {
    // @ts-expect-error no such collection.
    api.events('unknown.collection');
    // @ts-expect-error a real event, but not in the shared base.
    api.events('alert.list');
  });

  /**
   * The arms are not interchangeable, which is the reason for a union rather
   * than one shape with optional fields: a removal carries an id and no
   * fields. Typing `fields` as optional across all three would let a caller
   * reach it on a removal and get `undefined` at runtime with no warning.
   */
  it('emits a union discriminated on msg', () => {
    type AppEvent = EventUnion<BaseApiDirectory, 'app.query'>;

    expectTypeOf(api.events('app.query')).toEqualTypeOf<Observable<AppEvent>>();
    expectTypeOf<AppEvent>().toEqualTypeOf<
      | ({ msg: 'added' } & v25_10_0.AppAddedEvent)
      | ({ msg: 'changed' } & v25_10_0.AppChangedEvent)
      | ({ msg: 'removed' } & v25_10_0.AppRemovedEvent)
    >();

    // `fields` is reachable once narrowed, and absent on a removal.
    expectTypeOf<Extract<AppEvent, { msg: 'changed' }>['fields']>().toEqualTypeOf<
      v25_10_0.AppEntryInput
    >();
    expectTypeOf<Extract<AppEvent, { msg: 'removed' }>>().not.toHaveProperty(
      'fields'
    );
  });

  /**
   * The runtime filter forwards any of the three kinds; the directory lists
   * only some for 16 of v25.10's collections. Without an arm for the rest, a
   * `changed` frame on `auth.sessions` — which declares only `added` and
   * `removed` — would arrive typed as carrying whatever those two carry.
   *
   * `core.get_jobs` was the example until v27 added `exc_info.errname` and the
   * base stopped carrying it; `auth.sessions` is the same shape of gap with a
   * different kind missing.
   */
  it('leaves an arm for kinds the directory does not declare', () => {
    type SessionEvent = EventUnion<BaseApiDirectory, 'auth.sessions'>;

    expectTypeOf<SessionEvent['msg']>().toEqualTypeOf<
      'added' | 'changed' | 'removed'
    >();
    expectTypeOf<
      Extract<SessionEvent, { msg: 'changed' }>
    >().not.toHaveProperty('fields');

    // Collections that declare all three gain nothing: no extra arm.
    type AppEvent = EventUnion<BaseApiDirectory, 'app.query'>;
    expectTypeOf<Extract<AppEvent, { msg: 'removed' }>>().toEqualTypeOf<
      { msg: 'removed' } & v25_10_0.AppRemovedEvent
    >();
  });

  /**
   * Event sources take their arguments after the name, typed from the
   * directory's `subscriptionParams`: required when any field is, omissible
   * when none is. A collection takes none.
   */
  it('types an event source\'s arguments from its subscription params', () => {
    api.events('filesystem.file_tail_follow', { path: '/var/log/messages' });
    api.events('app.stats');
    api.events('app.stats', { interval: 5 });

    // @ts-expect-error `path` is required.
    api.events('filesystem.file_tail_follow');
    // @ts-expect-error no such argument.
    api.events('filesystem.file_tail_follow', { file: '/var/log/messages' });
    // @ts-expect-error a collection takes no arguments.
    api.events('app.query', {});

    expectTypeOf<'app.stats'>().toExtend<EventSourceName<BaseApiDirectory>>();
    expectTypeOf<'app.stats'>().not.toExtend<EventName<BaseApiDirectory>>();
    expectTypeOf<'app.query'>().not.toExtend<EventSourceName<BaseApiDirectory>>();
    expectTypeOf<
      SubscriptionParams<BaseApiDirectory, 'filesystem.file_tail_follow'>
    >().toEqualTypeOf<v25_10_0.FileFollowTailEventSourceArgs>();
  });

  /**
   * A source declaring an empty argument model — `Record<string, never>` —
   * is subscribed by name alone. Checking for an empty tuple, as `ArgsOf`
   * does, would have made its arguments required.
   */
  it('lets a source with no arguments be subscribed by name alone', () => {
    const v27 = api as unknown as TrueNasApi<ApiDirectoryV27_0_0>;

    v27.events('zfs.tier.rewrite_job_query');
    v27.events('zfs.tier.rewrite_job_status', { tier_job_id: 'job-1' });
    // @ts-expect-error `tier_job_id` is required.
    v27.events('zfs.tier.rewrite_job_status');
  });

  /**
   * Consumers wrap `events` in their own verb, generic over the name. Taking
   * a source's arguments must not cost them that: a single signature with a
   * conditional rest tuple stays unresolved for a generic `E`, and refused
   * webui's wrapper outright.
   */
  it('stays callable from a wrapper generic over the collection name', () => {
    function follow<E extends EventName<BaseApiDirectory>>(event: E) {
      return api.events(event);
    }

    expectTypeOf(follow('app.query')).toEqualTypeOf<
      Observable<EventUnion<BaseApiDirectory, 'app.query'>>
    >();
  });

  it('emits the source\'s declared payload', () => {
    type TailEvent = EventUnion<BaseApiDirectory, 'filesystem.file_tail_follow'>;

    expectTypeOf(
      api.events('filesystem.file_tail_follow', { path: '/var/log/messages' })
    ).toEqualTypeOf<Observable<TailEvent>>();
    expectTypeOf<Extract<TailEvent, { msg: 'added' }>>().toHaveProperty('fields');
  });
});

/**
 * A job reached through a subscription or a query is the object `job()` emits,
 * so it is typed as one: the dump's `state: string` and string timestamps are
 * what the wire does not send.
 */
describe('jobs read outside job()', () => {
  const api = {
    events: () => undefined,
    query: () => undefined,
    queryOne: () => undefined,
  } as unknown as TrueNasApi<ApiDirectoryV27_0_0>;

  it('types core.get_jobs updates as Job', () => {
    type JobEvent = EventUnion<ApiDirectoryV27_0_0, 'core.get_jobs'>;

    expectTypeOf<Extract<JobEvent, { msg: 'added' }>['fields']>().toEqualTypeOf<Job>();
    expectTypeOf<Extract<JobEvent, { msg: 'changed' }>['fields']>().toEqualTypeOf<Job>();
    expectTypeOf<Extract<JobEvent, { msg: 'changed' }>['id']>().toEqualTypeOf<number>();
    // Not declared by the dump, so it is the payload-less arm every collection gets.
    expectTypeOf<Extract<JobEvent, { msg: 'removed' }>>().toEqualTypeOf<{ msg: 'removed'; id?: unknown }>();
  });

  it('leaves a core.get_jobs arm declared without fields as declared', () => {
    interface RemovedOnly {
      call: object;
      job: object;
      event: { 'core.get_jobs': { removed: { id: number } } };
    }

    expectTypeOf<Extract<EventUnion<RemovedOnly, 'core.get_jobs'>, { msg: 'removed' }>>()
      .toEqualTypeOf<{ msg: 'removed' } & { id: number }>();
  });

  it('keeps core.get_jobs fields that Job does not know', () => {
    interface NewerJob {
      id: number;
      state: string;
      added_later: string;
    }
    interface NewerVersion {
      call: { 'core.get_jobs': { entity: NewerJob } };
      job: object;
      event: { 'core.get_jobs': { changed: { id: number; fields: NewerJob } } };
    }

    type Row = QueryRow<NewerVersion['call'], 'core.get_jobs'>;
    expectTypeOf<Row['added_later']>().toEqualTypeOf<string>();
    expectTypeOf<Row['state']>().toEqualTypeOf<Job['state']>();

    type Changed = Extract<EventUnion<NewerVersion, 'core.get_jobs'>, { msg: 'changed' }>['fields'];
    expectTypeOf<Changed['added_later']>().toEqualTypeOf<string>();
    expectTypeOf<Changed['state']>().toEqualTypeOf<Job['state']>();
  });

  it('types core.get_jobs rows as Job, projections included', () => {
    expectTypeOf(api.query('core.get_jobs')).toEqualTypeOf<Observable<Job[]>>();
    expectTypeOf(api.queryOne('core.get_jobs', [['id', '=', 1]])).toEqualTypeOf<Observable<Job>>();
    expectTypeOf(api.query('core.get_jobs', [], { select: ['id', 'state'] })).toEqualTypeOf<
      Observable<Pick<Job, 'id' | 'state'>[]>
    >();
  });

  it('leaves every other query method on its entity', () => {
    expectTypeOf(api.query('user.query')).toEqualTypeOf<
      Observable<QueryEntity<ApiCallDirectoryV27_0_0, 'user.query'>[]>
    >();
  });
});
