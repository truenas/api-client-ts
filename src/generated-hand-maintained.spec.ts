/**
 * Guards what v25.10 holds by hand: `virt.*` and
 * `pool.dataset.encryption_algorithm_choices`, which no current dump describes
 * (removed in middleware b9c330ee94 / 22ce5eac51), plus an event payload the
 * dump gets wrong. The patch directories' re-export blocks can vanish on
 * regeneration with `tsc` still green, so they are read as text: every name
 * is checked, and text catches a re-export shadowing a local declaration,
 * which `toEqualTypeOf` cannot.
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, expectTypeOf, it } from 'vitest';

import type {
  v25_10_0,
  v25_10_1,
  v25_10_2,
  v25_10_3,
  v25_10_4,
  v25_10_5,
  v27_0_0,
  v28_0_0,
} from '@/generated';
import type { TrueNasCalendarDate, TrueNasDate } from '@/types/truenas-date.type';

const generatedDir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  'generated'
);

// Derived, not listed: the day a v25.10.6 lands, a hardcoded list checks every
// directory except the new one — the same silence, one directory over. The
// sibling guard derives its list for exactly this reason.
const patchVersions = readdirSync(generatedDir)
  .filter((d) => /^v25_10_\d+$/.test(d) && d !== 'v25_10_0')
  .sort();

/** Identifiers a version re-exports from another version's `api-types`. */
function inheritedNames(version: string): Set<string> {
  const text = readFileSync(path.join(generatedDir, version, 'index.ts'), 'utf8');
  const names = new Set<string>();
  // Both halves: the generator emits an `export {` block for an ancestor
  // group's enums and an `export type {` block for its types. Matching only the
  // second leaves every enum re-export invisible, which is the same shadowing
  // this guard exists to catch.
  //
  // `[^}]` rather than `[\s\S]`, so a match cannot run past its own block
  // terminator and swallow the next one — which silently dropped later groups
  // and pulled literal `export {` text into the result.
  for (const block of text.matchAll(
    /export (?:type )?\{\n([^}]*?)\n\} from '\.\.\/(v25_10_\d+)\/api-types';/g
  )) {
    for (const line of block[1].split('\n')) {
      const name = line.trim().replace(/,$/, '');
      if (name) names.add(name);
    }
  }
  return names;
}

/** Identifiers a version declares in its own `api-types`. */
function ownNames(version: string): Set<string> {
  const text = readFileSync(path.join(generatedDir, version, 'api-types.ts'), 'utf8');
  return new Set(
    [...text.matchAll(/^export (?:interface|type|const) ([A-Za-z0-9_]+)/gm)].map(
      (m) => m[1]
    )
  );
}

/** The keys a version's directory file declares, in source order. */
function directoryKeys(version: string, file: string): string[] {
  const text = readFileSync(path.join(generatedDir, version, file), 'utf8');
  return [...text.matchAll(/^ {2}'([^']+)':/gm)].map((m) => m[1]);
}

/** The hand-maintained names, taken from the root rather than listed here. */
const handMaintained = [...ownNames('v25_10_0')]
  .filter((n) => n.startsWith('Virt') || n === 'PoolDatasetEncryptionAlgorithmChoicesResult')
  .sort();

describe('hand-maintained v25.10 surface', () => {
  /**
   * `it.each([])` registers no tests and reports success, so an empty list would
   * retire every check below without a word — and the list is derived now, so it
   * can empty on a rename or a change to the version-directory scheme. The
   * sibling guard pins its own derived list for the same reason.
   */
  it('finds the patch directories to check', () => {
    expect(patchVersions).toContain('v25_10_1');
    expect(patchVersions.length).toBeGreaterThan(0);
  });

  it('declares them at the chain root', () => {
    // 39 virt models plus the pool result type. A floor rather than an equality:
    // what this needs to catch is the set shrinking, which would make the two
    // checks below trivially satisfiable. Adding a 40th virt model to the root
    // and to the re-export blocks is a correct change and should not fail here.
    expect(handMaintained.length).toBeGreaterThanOrEqual(40);
  });

  it.each(patchVersions)('re-exports every one of them from %s', (version) => {
    const inherited = inheritedNames(version);
    const missing = handMaintained.filter((n) => !inherited.has(n));
    expect(missing).toEqual([]);
  });

  /**
   * The other half of the failure. An explicit named re-export beats the
   * `export *` beside it, so re-exporting an ancestor's copy of a name the
   * version redeclares makes the ancestor's shape win — silently, and not as a
   * duplicate-identifier error.
   */
  it.each(patchVersions)('does not re-export anything %s redeclares', (version) => {
    const own = ownNames(version);
    const shadowed = [...inheritedNames(version)].filter((n) => own.has(n));
    expect(shadowed.sort()).toEqual([]);
  });

  /**
   * The models are covered above. The directory entries that reference them are
   * covered thinly and unevenly: five are held by the compiler rather than by
   * any test, because `truenas-api-client-v25-10.ts` calls
   * `virt.instance.query`, `start`, `stop`, `restart` and `delete` through the
   * typed directory, and ten of the thirty-five distinct keys are named in some
   * other spec. `virt.global.update` was in neither set — dropping it, entry
   * and import together, left every gate green.
   *
   * Floors rather than equalities, for the reason the model count gives: adding
   * an entry is a correct change and losing one is not.
   */
  it.each([
    ['api-call-directory.ts', 22],
    ['api-job-directory.ts', 11],
    ['api-event-directory.ts', 2],
  ] as const)('keeps every virt.* entry in v25_10_0/%s', (file, count) => {
    const virt = directoryKeys('v25_10_0', file).filter((k) => k.startsWith('virt.'));
    expect(virt.length).toBeGreaterThanOrEqual(count);
  });

  /**
   * The one hand-restored entry that is not in the `virt.` namespace, so the
   * derived check above cannot see it. `generated-hand-removed.spec.ts` asserts
   * v27 omits it; nothing else asserted v25.10 still has it.
   */
  it('keeps pool.dataset.encryption_algorithm_choices at the root', () => {
    expect(directoryKeys('v25_10_0', 'api-call-directory.ts')).toContain(
      'pool.dataset.encryption_algorithm_choices'
    );
  });
});

describe('the core.get_jobs event payload', () => {
  /**
   * Same leak, one version later: the dump gives 25.10's `core.get_jobs`
   * events v27's `exc_info.errname`, which this version does not send. The
   * frozen files keep the correct shape, so generation's divergent payload
   * names are declared as aliases of it — this fails if either stops pointing
   * at the shape the call side uses.
   */
  it('names the same object the call side uses', () => {
    expectTypeOf<v25_10_0.CoreGetJobsItemInput>().toEqualTypeOf<
      v25_10_0.CoreGetJobsItem
    >();
    expectTypeOf<v25_10_0.CoreGetJobsItemExcInfoInput>().toEqualTypeOf<
      v25_10_0.CoreGetJobsItemExcInfo
    >();
  });

  /**
   * The equality above would hold if `CoreGetJobsItemExcInfo` itself acquired
   * `errname`, since both sides would move together. This names the field.
   */
  it('keeps errname off the 25.10 exception', () => {
    expectTypeOf<v25_10_0.CoreGetJobsItemExcInfo>().not.toHaveProperty('errname');
  });

  /** The event arms themselves, which is what a consumer actually reads. */
  it('describes the same object as the call side', () => {
    expectTypeOf<
      v25_10_0.ApiEventDirectory['core.get_jobs']['added']['fields']
    >().toEqualTypeOf<v25_10_0.CoreGetJobsItem>();
    expectTypeOf<
      v25_10_0.ApiEventDirectory['core.get_jobs']['changed']['fields']
    >().toEqualTypeOf<v25_10_0.CoreGetJobsItem>();
  });

  /**
   * The root declares the aliases and each patch directory re-exports them by
   * name from the root — not from its predecessor — so there is no chain to
   * propagate a failure along and every version has to be named. A name
   * missing from one of them is a version `MANIFEST.md` is wrong about, and
   * nothing else would say so.
   */
  it('carries the aliases to every version of the 25.10 chain', () => {
    expectTypeOf<v25_10_1.CoreGetJobsItemInput>().toEqualTypeOf<v25_10_1.CoreGetJobsItem>();
    expectTypeOf<v25_10_2.CoreGetJobsItemInput>().toEqualTypeOf<v25_10_2.CoreGetJobsItem>();
    expectTypeOf<v25_10_3.CoreGetJobsItemInput>().toEqualTypeOf<v25_10_3.CoreGetJobsItem>();
    expectTypeOf<v25_10_4.CoreGetJobsItemInput>().toEqualTypeOf<v25_10_4.CoreGetJobsItem>();
    expectTypeOf<v25_10_5.CoreGetJobsItemInput>().toEqualTypeOf<v25_10_5.CoreGetJobsItem>();

    expectTypeOf<v25_10_1.CoreGetJobsItemExcInfoInput>().toEqualTypeOf<v25_10_1.CoreGetJobsItemExcInfo>();
    expectTypeOf<v25_10_2.CoreGetJobsItemExcInfoInput>().toEqualTypeOf<v25_10_2.CoreGetJobsItemExcInfo>();
    expectTypeOf<v25_10_3.CoreGetJobsItemExcInfoInput>().toEqualTypeOf<v25_10_3.CoreGetJobsItemExcInfo>();
    expectTypeOf<v25_10_4.CoreGetJobsItemExcInfoInput>().toEqualTypeOf<v25_10_4.CoreGetJobsItemExcInfo>();
    expectTypeOf<v25_10_5.CoreGetJobsItemExcInfoInput>().toEqualTypeOf<v25_10_5.CoreGetJobsItemExcInfo>();
  });
});

describe('the sharing.smb.query legacy options', () => {
  /**
   * Middleware #20256 took `streams` off master's SMB share model, and the
   * dump gives 25.10's events master's models, so generation names a second,
   * `streams`-less legacy options type and later versions import both names
   * from 25.10. The frozen files keep the correct shape, so both are aliases
   * of it — this fails if either stops pointing at what 25.10 sends.
   */
  it('names the shape this version sends', () => {
    expectTypeOf<v25_10_0.SharingSmbLegacyOptInput>().toEqualTypeOf<v25_10_0.LegacyOptInput>();
    expectTypeOf<v25_10_0.SharingSmbLegacyOptInput2>().toEqualTypeOf<v25_10_0.LegacyOptInput>();
    expectTypeOf<v25_10_0.SharingSmbLegacyOptInput2>().toHaveProperty('streams');
  });

  /** v27.0.0 reads its event payload through them, so it keeps the shape too. */
  it('keeps streams in the v27.0.0 event payload', () => {
    expectTypeOf<v27_0_0.SharingSmbLegacyOptInput2>().toHaveProperty('streams');
  });

  /** As with `core.get_jobs`, each patch directory re-exports them by name. */
  it('carries the aliases to every version of the 25.10 chain', () => {
    expectTypeOf<v25_10_1.SharingSmbLegacyOptInput2>().toEqualTypeOf<v25_10_1.LegacyOptInput>();
    expectTypeOf<v25_10_2.SharingSmbLegacyOptInput2>().toEqualTypeOf<v25_10_2.LegacyOptInput>();
    expectTypeOf<v25_10_3.SharingSmbLegacyOptInput2>().toEqualTypeOf<v25_10_3.LegacyOptInput>();
    expectTypeOf<v25_10_4.SharingSmbLegacyOptInput2>().toEqualTypeOf<v25_10_4.LegacyOptInput>();
    expectTypeOf<v25_10_5.SharingSmbLegacyOptInput2>().toEqualTypeOf<v25_10_5.LegacyOptInput>();

    expectTypeOf<v25_10_1.SharingSmbLegacyOptInput>().toEqualTypeOf<v25_10_1.LegacyOptInput>();
    expectTypeOf<v25_10_2.SharingSmbLegacyOptInput>().toEqualTypeOf<v25_10_2.LegacyOptInput>();
    expectTypeOf<v25_10_3.SharingSmbLegacyOptInput>().toEqualTypeOf<v25_10_3.LegacyOptInput>();
    expectTypeOf<v25_10_4.SharingSmbLegacyOptInput>().toEqualTypeOf<v25_10_4.LegacyOptInput>();
    expectTypeOf<v25_10_5.SharingSmbLegacyOptInput>().toEqualTypeOf<v25_10_5.LegacyOptInput>();
  });
});

describe('the pool.scrub.query event payload', () => {
  /**
   * Master's scrub task model moved on, and the dump gives 25.10's events
   * master's models, so generation names 25.10's event payload
   * `PoolScrubEntryInput` and v27.0.0 / v27.1.0 re-export it from 25.10. The
   * frozen file keeps the correct shape, so the name is an alias of it.
   */
  it('names the shape this version sends', () => {
    expectTypeOf<v25_10_0.PoolScrubEntryInput>().toEqualTypeOf<v25_10_0.PoolScrubEntry>();
    expectTypeOf<v27_0_0.PoolScrubEntryInput>().toEqualTypeOf<v27_0_0.PoolScrubEntry>();
  });

  it('carries the alias to every version of the 25.10 chain', () => {
    expectTypeOf<v25_10_1.PoolScrubEntryInput>().toEqualTypeOf<v25_10_1.PoolScrubEntry>();
    expectTypeOf<v25_10_2.PoolScrubEntryInput>().toEqualTypeOf<v25_10_2.PoolScrubEntry>();
    expectTypeOf<v25_10_3.PoolScrubEntryInput>().toEqualTypeOf<v25_10_3.PoolScrubEntry>();
    expectTypeOf<v25_10_4.PoolScrubEntryInput>().toEqualTypeOf<v25_10_4.PoolScrubEntry>();
    expectTypeOf<v25_10_5.PoolScrubEntryInput>().toEqualTypeOf<v25_10_5.PoolScrubEntry>();
  });
});

describe('the event payload "Input" names of the 2026-12-10 dump', () => {
  /**
   * Master split these models' input and output schemas, and the dump gives
   * 25.10's events master's models, so generation names 25.10's event payloads
   * `<Model>Input` and v27.0.0 / v27.1.0 re-export them from 25.10. The frozen
   * file keeps the correct shapes, so each name is an alias of its model.
   */
  it('names the shapes this version sends', () => {
    expectTypeOf<v25_10_0.BootEnvironmentEntryInput>().toEqualTypeOf<v25_10_0.BootEnvironmentEntry>();
    expectTypeOf<v25_10_0.GroupEntryInput>().toEqualTypeOf<v25_10_0.GroupEntry>();
    expectTypeOf<v25_10_0.PrivilegeEntryInput>().toEqualTypeOf<v25_10_0.PrivilegeEntry>();
    expectTypeOf<v25_10_0.AlertServiceEntryInput>().toEqualTypeOf<v25_10_0.AlertServiceEntry>();
    expectTypeOf<v25_10_0.AlertserviceAWSSNSServiceModelInput2>().toEqualTypeOf<v25_10_0.AWSSNSServiceModel>();
    expectTypeOf<v25_10_0.AcmeDnsAuthenticatorOVHSchemaInput>().toEqualTypeOf<v25_10_0.OVHSchema>();
    expectTypeOf<v25_10_0.ReportingExportersGraphiteExporterInput2>().toEqualTypeOf<v25_10_0.GraphiteExporter>();
  });

  it('carries the aliases to every version of the 25.10 chain', () => {
    expectTypeOf<v25_10_1.GroupEntryInput>().toEqualTypeOf<v25_10_1.GroupEntry>();
    expectTypeOf<v25_10_2.GroupEntryInput>().toEqualTypeOf<v25_10_2.GroupEntry>();
    expectTypeOf<v25_10_3.GroupEntryInput>().toEqualTypeOf<v25_10_3.GroupEntry>();
    expectTypeOf<v25_10_4.GroupEntryInput>().toEqualTypeOf<v25_10_4.GroupEntry>();
    expectTypeOf<v25_10_5.GroupEntryInput>().toEqualTypeOf<v25_10_5.GroupEntry>();
  });
});

describe('the pool.dataset event payload', () => {
  /**
   * The dump gives every version's events master's models, so v25.10's
   * `pool.dataset.query` event wrongly nests `comments` and friends under
   * `user_properties`. The call side is correct; this fails if a regeneration
   * reintroduces the event side's shape. (Unlike `generated-known-gaps.spec.ts`,
   * this pins a disagreement we decline to ship.)
   */
  it('describes the same object as the call side', () => {
    expectTypeOf<
      v25_10_0.ApiEventDirectory['pool.dataset.query']['added']['fields']
    >().toEqualTypeOf<v25_10_0.PoolDatasetEntry>();
    expectTypeOf<
      v25_10_0.ApiEventDirectory['pool.dataset.query']['changed']['fields']
    >().toEqualTypeOf<v25_10_0.PoolDatasetEntry>();
  });

  /**
   * The equality above would still hold if `PoolDatasetEntry` itself acquired
   * the nested shape, since both sides would move together. This names the
   * property whose access broke.
   */
  it('keeps the dataset properties at the top level', () => {
    expectTypeOf<v25_10_0.PoolDatasetEntry['comments']>().toEqualTypeOf<
      v25_10_0.PoolDatasetEntryProperty | undefined
    >();
  });

  /**
   * The patch directories inherit the root's event directory rather than
   * redeclaring it, so this is the assertion that notices the day one of them
   * starts redeclaring it.
   */
  it('holds at the end of the 25.10 chain too', () => {
    expectTypeOf<
      v25_10_5.ApiEventDirectory['pool.dataset.query']['added']['fields']
    >().toEqualTypeOf<v25_10_5.PoolDatasetEntry>();
  });
});

/**
 * Middleware redacts a `Secret[...]` field's default to a string whatever the
 * field's type, and the emitter used to read that default as a second type:
 * `boolean & string`, which is `never`, so no value could be written to the
 * field. The generator drops defaults now; v25.10.0 is frozen, so its copies
 * were corrected by hand, and these hold both the frozen and the regenerated
 * side to the field's real type.
 */
describe('Secret fields with a redacted default', () => {
  it('types the S3 credentials by their field type', () => {
    expectTypeOf<v25_10_0.S3CredentialsModel['skip_region']>().toEqualTypeOf<boolean | undefined>();
    expectTypeOf<v25_10_0.S3CredentialsModel['max_upload_parts']>().toEqualTypeOf<number | undefined>();
    expectTypeOf<v27_0_0.S3CredentialsModel['signatures_v2']>().toEqualTypeOf<boolean | undefined>();
    expectTypeOf<v28_0_0.S3CredentialsModel['skip_region']>().toEqualTypeOf<boolean | undefined>();
  });

  it('types the FTP and SFTP ports as numbers', () => {
    expectTypeOf<v25_10_0.FTPCredentialsModel['port']>().toEqualTypeOf<number | undefined>();
    expectTypeOf<v25_10_0.SFTPCredentialsModel['port']>().toEqualTypeOf<number | undefined>();
  });
});

/**
 * Middleware's encoder sends a `datetime` as `{ $date }` and a `date` as
 * `{ $type: 'date', $value }`; the dump calls both `string`. The generator
 * types them by their format now. v25.10.0 is frozen, so its copies were
 * corrected by hand, and these hold the frozen and the regenerated side alike.
 */
describe('date fields', () => {
  it('types a date-time as the $date envelope', () => {
    expectTypeOf<v25_10_0.SystemInfoResult['boottime']>().toEqualTypeOf<TrueNasDate>();
    expectTypeOf<v27_0_0.SystemInfoResult['boottime']>().toEqualTypeOf<TrueNasDate>();
    expectTypeOf<v28_0_0.SystemInfoResult['boottime']>().toEqualTypeOf<TrueNasDate>();
  });

  it('types a date as the $type/$value envelope', () => {
    expectTypeOf<v28_0_0.LicenseFeatureEntry['expires_at']>().toEqualTypeOf<TrueNasCalendarDate | null>();
  });
});
