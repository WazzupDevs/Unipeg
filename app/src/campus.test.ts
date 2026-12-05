import assert from 'node:assert/strict';
import test from 'node:test';
import { directoryPlaces, emptyCampus, matchesSearch, visitTotal, type CampusState } from './campus.ts';
import { maximumAmount, newLedger } from './ledger.ts';
import { replaceLedger, restoreWorkspace, undoLedger } from './ledgerState.ts';
import { comparePlan } from './planComparison.ts';

const today = '2026-12-05';
const campus: CampusState = {
  selected: 'my-campus',
  campuses: [{ id: 'my-campus', name: 'South Campus', university: 'Example University', city: 'Montréal', country: 'Canada' }],
  places: [{ id: 'my-event', campusId: 'my-campus', kind: 'event', title: 'Student film night', area: 'Student Union', day: today,
    price: 0, currency: 'USD', observedOn: today, condition: 'Student card' }],
  favorites: ['my-event', 'esentepe-dining'],
};

test('0.6 workspaces reopen without a campus and custom campus records survive financial undo', () => {
  const original = { ...newLedger('east', 'Campus ledger', 'USD', today), opening: 30_000 };
  const saved = replaceLedger(restoreWorkspace(null), original);
  assert.equal(restoreWorkspace(JSON.stringify(saved)).campus, undefined);
  const withCampus = { ...saved, campus };
  const changed = replaceLedger(withCampus, { ...original, opening: 26_000 });
  const restored = restoreWorkspace(JSON.stringify(undoLedger(changed, original.id)));
  assert.deepEqual(restored.campus, campus);
  assert.equal(restored.ledgers[0]?.opening, 30_000);
});

test('personal campus records reject duplicate ids, implicit price dates and source links', () => {
  const raw = restoreWorkspace(null);
  const [place] = campus.places;
  for (const places of [[place, place], [{ ...place, observedOn: null }], [{ ...place, source: 'https://example.com' }]]) {
    assert.throws(() => restoreWorkspace(JSON.stringify({ ...raw, campus: { ...campus, places } })));
  }
  assert.deepEqual(restoreWorkspace(JSON.stringify({ ...raw, campus: emptyCampus })).campus, emptyCampus);
});

test('search matches accents and multiple terms, and source-only listings do not guess a price', () => {
  assert.equal(matchesSearch('sakarYa universitesi', 'Sakarya Üniversitesi', 'Esentepe'), true);
  assert.equal(matchesSearch('montreal south', 'Montréal', 'South Campus'), true);
  assert.equal(matchesSearch('frankfurt', 'Sakarya Üniversitesi'), false);
  assert.ok(directoryPlaces.every((place) => place.price === null && place.source?.startsWith('https://')));
});

test('visit totals distinguish unknown, free and explicit transport, and reject excessive totals', () => {
  assert.equal(visitTotal(null, 6_000, 12_000), null);
  assert.equal(visitTotal(0, null, null), 0);
  assert.equal(visitTotal(0, 6_000, null), 6_000);
  assert.equal(visitTotal(18_000, 6_000, 12_000), 36_000);
  assert.equal(visitTotal(18_000, undefined, null), null);
  assert.equal(visitTotal(maximumAmount, 1, null), null);
});

test('a campus visit uses the cash-flow engine and posts exactly one categorized planned expense', () => {
  const ledger = { ...newLedger('campus-ledger', 'Campus', 'TRY', today), opening: 30_000 };
  const amount = visitTotal(18_000, 6_000, 12_000)!;
  const edit = { kind: 'event', id: 'cinema', name: 'Cinema', date: today, amount, category: 'social' } as const;
  const result = comparePlan(ledger, today, edit, null)!;
  assert.equal(result.before.closing, 30_000);
  assert.equal(result.after.closing, -6_000);
  assert.equal(result.risk?.day, today);
  assert.equal(result.ledger.rules[0]?.category, 'social');
  assert.equal(ledger.rules.length, 0);
  assert.equal(comparePlan(result.ledger, today, edit, null), null);
});
