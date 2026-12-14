import { afterAll, describe, expect, it } from 'vitest';
import { TrueNasConnection } from '@/connection/truenas-connection';
import type { ConnectionClose } from '@/types/transport.type';
import { FakeConnection } from './fake-connection';

/**
 * The inventory that ends the guessing.
 *
 * Six review rounds on this class each found one more member of
 * `TrueNasConnection` that the fake left attached to a `connection$` which
 * never emits — values, then transitions, then terminations, then level versus
 * edge semantics. Each was found by someone thinking of the next thing to
 * measure, which is not a method that terminates.
 *
 * So the public surface is enumerated instead, and every member is classified:
 * driven by the fake, or deliberately inert. A member added to
 * `TrueNasConnection` fails this test until someone decides which it is. That
 * is the whole point — the failure is the question being asked.
 */
const DRIVEN = [
  'close',
  'closeConnection',
  'closed',
  'closed$',
  'closes$',
  'closesSubject',
  'isClosed',
  'lost',
  'lostRequests',
  'messages',
  'messages$',
  'opened',
  'opened$',
  'send',
  'systemUuid',
  'websocketPath',
] as const;

/**
 * Inert, and safe to be: nothing in the client reads them for behaviour, and a
 * fake that pretended would be inventing appliance state.
 *
 * `ws` is the sharp one — typed `TrueNasTransport` and never assigned, so it is
 * not even an own property until a socket exists, and
 * `connection.ws.next(…)`, the line the hand-rolled doubles were written
 * around, throws. Frames go in through `receive` and come out through `sent`.
 */
const INERT = [
  'attempt',
  'connect',
  'connection$',
  'connectionAttempts',
  'createSocket',
  'enabled$',
  'enabledChange$',
  'endpoint',
  'endpoint$',
  // Each socket's frames, read once and shared; the fake has no socket.
  'framesOf',
  'hasConnectionError$',
  'hasExhaustedRetries',
  'hostname',
  'hostname$',
  // The real connection's traffic seam. The fake's frames are scripted
  // through `receive` and read through `sent`, which serves the same purpose.
  'interceptor',
  'lastAttempted',
  'lastErrorMessage',
  'lastErrorMessage$',
  // The call limit is the real connection's, and the fake has none: with no
  // limit, both of its methods are documented no-ops, which is what they are here.
  'limiter',
  'logger',
  'maxConcurrentCalls',
  'maxRetry',
  // What the real connection builds its sockets with, and how long it waits
  // for one to open; the fake builds none.
  'openTimeout',
  'protocol',
  'refusals$',
  'refuseHeldCalls',
  'releaseHeldCalls',
  'retryDelay',
  // Reachable and silently inert: the package's own docs point apps at
  // `setEnabled`, and a fake has no socket to enable. Driving it changes
  // nothing here, which is the one entry on this list a downstream spec might
  // reasonably reach for.
  'setEnabled',
  // As `setEnabled`: it records the endpoint, and there is no socket to re-point.
  'setEndpoint',
  'sharedFrames',
  'socketMessages$',
  'systemName',
  // The real connection's record of what each socket was given; the fake keeps
  // its own, `unanswered`, and reports its losses through `lostRequests`.
  'trackWrittenRequests',
  'transport',
  'writeToNextSocket',
  'written',
  'ws',
  'ws$',
] as const;

/**
 * Every member reachable on an instance at runtime, own and inherited.
 *
 * TypeScript's `private` is compile-time only, so the base's internals show up
 * here too. They are listed as inert rather than filtered, because the point of
 * the list is that nothing on the class is unaccounted for.
 *
 * The two halves have complementary blind spots, and one shape falls through
 * both: a `private` or `protected` member that is declared and never assigned
 * is invisible to the walk, because it never becomes an own property, and to
 * `keyof`, which drops non-public members. Nothing on the class today is that
 * shape, and one that appeared would not be a member a consumer could reach.
 */
function publicMembers(instance: object): string[] {
  const seen = new Set<string>();
  for (
    let level: object | null = instance;
    level && level !== Object.prototype;
    level = Object.getPrototypeOf(level) as object | null
  ) {
    for (const name of Object.getOwnPropertyNames(level)) {
      if (name !== 'constructor') seen.add(name);
    }
  }
  return [...seen].sort();
}

/**
 * The half the runtime walk cannot do.
 *
 * `ws` is declared `ws!: TrueNasTransport` and never assigned, so it is not an own
 * property of a constructed instance and the walk below cannot see it — the
 * member the `INERT` note calls "the sharp one" was, until this line, the one
 * member the inventory did not classify. Anything else declared that way lands
 * here as a compile error rather than passing unnoticed.
 */
type Unclassified = Exclude<
  keyof TrueNasConnection,
  (typeof DRIVEN)[number] | (typeof INERT)[number]
>;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _unclassified: Unclassified extends never ? true : Unclassified = true;

describe('FakeConnection surface', () => {
  const real = new TrueNasConnection(false, [], 'uuid', '/api/current');
  const fake = new FakeConnection();

  it('classifies every public member of the real connection', () => {
    const classified = new Set<string>([...DRIVEN, ...INERT]);
    const unclassified = publicMembers(real).filter(name => !classified.has(name));

    expect(unclassified).toEqual([]);
  });

  it('adds only its own driving methods to that surface', () => {
    const added = publicMembers(fake).filter(
      name => !publicMembers(real).includes(name)
    );

    expect(added.sort()).toEqual([
      'answerHousekeeping',
      'autoReplies',
      'autoReply',
      'frames',
      'idOf',
      'incoming',
      'queued',
      'receive',
      'reply',
      'replyError',
      'sent',
      'simulateClose',
      'simulateOpen',
      'strict',
      'terminated',
      'unanswered',
      'write',
    ]);
  });

  it('keeps the two classifications disjoint', () => {
    const both = DRIVEN.filter(name => (INERT as readonly string[]).includes(name));

    expect(both).toEqual([]);
  });

  afterAll(() => {
    real.close();
    fake.close();
  });
});

describe('FakeConnection.simulateClose', () => {
  it('reports the close on closes$, so a spec can script a refusal', () => {
    const fake = new FakeConnection();
    const closes: ConnectionClose[] = [];
    fake.closes$.subscribe(close => closes.push(close));

    fake.simulateClose(1008, 'You are not allowed to access this resource');

    expect(closes).toEqual([expect.objectContaining({
      code: 1008,
      reason: 'You are not allowed to access this resource',
      wasOpen: true,
      refused: true,
    })]);
    fake.close();
  });

  it('renders the message as the real connection does, HTTP status first', () => {
    const fake = new FakeConnection();
    const closes: ConnectionClose[] = [];
    fake.closes$.subscribe(close => closes.push(close));

    fake.simulateClose(1006, '503 Service Unavailable');

    expect(closes[0].message).toBe('Service Unavailable - System may be overloaded');
    fake.close();
  });

  it('defaults to an abnormal closure', () => {
    const fake = new FakeConnection();
    const closes: ConnectionClose[] = [];
    fake.closes$.subscribe(close => closes.push(close));

    fake.simulateClose();

    expect(closes).toEqual([expect.objectContaining({ code: 1006, refused: false })]);
    fake.close();
  });
});
