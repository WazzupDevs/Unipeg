import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, newLedger, occurrenceId, type Day, type Ledger, type Rule } from './ledger.ts';
import { removeLedger, replaceLedger, restoreWorkspace, undoLedger } from './ledgerState.ts';
import { compareSpending, explainSpendingRoom, proposedSpendingDay, recordCashTrial, scheduleAlternative } from './spendingDecision.ts';

const first = '2027-01-01';
const third = '2027-01-03';
const fourth = '2027-01-04';
const fifth = '2027-01-05';
const seventh = '2027-01-07';
const last = '2027-01-31';

function entry(id: string, date: Day, amount: number, kind: Rule['kind']): Rule {
  return { id, name: id, date, amount, kind, repeat: 'once', until: null, stopFrom: null, assumed: kind === 'income',
    order: null, amendments: [] };
}

function example(id = 'example'): Ledger {
  return { ...newLedger(id, 'Örnek', 'TRY', first), opening: 14_000, rules: [
    entry('kira', third, 10_000, 'essential'), entry('burs', fourth, 30_000, 'income'), entry('internet', seventh, 10_000, 'essential'),
  ] };
}

function withTrial(ledger = example()): Ledger {
  return { ...ledger, trial: { amount: 8000, method: 'cash', due: null, day: first } };
}

test('cash trial posts exactly once and clears its hypothetical debit', () => {
  const original = withTrial();
  const posted = recordCashTrial(original, first, 'cash-80', 'Kahve', false)!;
  const key = occurrenceId('cash-80', first);
  assert.equal(posted.trial, null);
  assert.equal(posted.changes[key]?.status, 'posted');
  assert.equal(analyze(original, first, last, { trial: null }).available, 14_000);
  assert.equal(analyze(posted, first, last).available, 6000);
  assert.equal(analyze(posted, first, last).firstPossible?.amount, 4000);
  assert.equal(recordCashTrial(posted, first, 'cash-80', 'Kahve', false), null);
  assert.equal(recordCashTrial(posted, first, 'other', 'Kahve', false), null);
});

test('an already counted expense keeps cash unchanged and invalid or card trials are refused', () => {
  const original = withTrial();
  const recorded = recordCashTrial(original, first, 'counted-80', 'Etkinlik', true)!;
  assert.equal(analyze(recorded, first, last).available, original.opening);
  assert.equal(recordCashTrial(original, third, 'late-80', 'Etkinlik', false), null);
  assert.equal(recordCashTrial(original, first, 'kira', 'Etkinlik', false), null);
  assert.equal(recordCashTrial(original, first, 'valid', ' ', false), null);
  assert.equal(recordCashTrial({ ...original, trial: { amount: 8000, method: 'card', due: third, day: first } },
    first, 'card', 'Etkinlik', false), null);
});

test('a persisted undo restores the saved trial and the balance after conversion', () => {
  const original = withTrial();
  const workspace = replaceLedger(restoreWorkspace(null), original);
  const posted = recordCashTrial(original, first, 'cash-80', 'Kahve', false)!;
  const reopened = restoreWorkspace(JSON.stringify(replaceLedger(workspace, posted)));
  assert.equal(analyze(reopened.ledgers[0], first, last).available, 6000);
  const undone = undoLedger(reopened, original.id);
  assert.deepEqual(undone.ledgers[0], original);
  assert.equal(Object.hasOwn(undone.undo!, original.id), false);
  assert.equal(undoLedger(undone, original.id), undone);
});

test('trial-only edits preserve the financial undo and a later trial stays after undo', () => {
  const base = withTrial();
  const posted = recordCashTrial(base, first, 'cash-80', 'Kahve', false)!;
  const workspace = replaceLedger(replaceLedger(restoreWorkspace(null), base), posted);
  const laterTrial = { amount: 9000, method: 'cash', day: first, due: null } as const;
  const changed = replaceLedger(workspace, { ...posted, trial: laterTrial });
  const undo = undoLedger(restoreWorkspace(JSON.stringify(changed)), base.id);
  assert.deepEqual(undo.ledgers[0], { ...base, trial: laterTrial });
});

test('undo is per ledger, keeps only the latest mutation, and is removed with a deleted ledger', () => {
  const firstLedger = example('one');
  const other = example('two');
  let workspace = replaceLedger(replaceLedger(restoreWorkspace(null), firstLedger), other);
  workspace = replaceLedger(workspace, { ...firstLedger, opening: 6000 });
  workspace = replaceLedger(workspace, { ...firstLedger, opening: 7000 });
  workspace = replaceLedger(workspace, { ...other, opening: 3000 });
  const undone = undoLedger(workspace, 'one');
  assert.equal(undone.active, 'two');
  assert.equal(undone.ledgers.find((item) => item.id === 'one')?.opening, 6000);
  assert.equal(undone.ledgers.find((item) => item.id === 'two')?.opening, 3000);
  const removed = removeLedger(workspace, 'two');
  assert.equal(removed.active, null);
  assert.equal(Object.hasOwn(removed.undo!, 'two'), false);
  assert.ok(restoreWorkspace(JSON.stringify(removed)).undo?.one);
});

test('legacy JSON opens without changing the ledger and corrupt undo snapshots are rejected', () => {
  const legacy = { version: 1, active: 'example', ledgers: [withTrial()] };
  assert.deepEqual(restoreWorkspace(JSON.stringify(legacy)), legacy);
  const bad = { ...legacy, undo: { example: { previous: example('wrong'), restoreTrial: true } } };
  assert.throws(() => restoreWorkspace(JSON.stringify(bad)), /Invalid undo snapshot/);
});

test('three cash options compare a common horizon, identify the new shortfall and keep trials separate', () => {
  const ledger = withTrial();
  const comparison = compareSpending(ledger, first, 8000, 4000, fifth, true)!;
  assert.equal(comparison.through, seventh);
  assert.equal(comparison.base.safe, 4000);
  assert.deepEqual(comparison.options.map((option) => option.result.days.at(-1)?.day), [seventh, seventh, seventh]);
  const [today, less, later] = comparison.options;
  assert.deepEqual(today.result.firstPossible, { day: third, amount: 4000 });
  assert.deepEqual(today.risk?.payments.map((item) => item.terms.name), ['kira']);
  assert.equal(less.result.safe, 0);
  assert.equal(less.result.covered, true);
  assert.equal(later.result.safe, 4000);
  assert.equal(later.result.available, 14_000);
  assert.equal(today.result.outgoings - comparison.base.outgoings, 8000);
  assert.equal(ledger.trial?.amount, 8000);
  assert.equal(compareSpending(ledger, first, 8000, 8000, fifth, true), null);
  assert.equal(compareSpending(ledger, first, 8000, 4000, first, true), null);
});

test('the proposed date follows a known usable income and scheduling is explicit, dated and idempotent', () => {
  const ledger = withTrial();
  assert.equal(proposedSpendingDay(ledger, first, true), fifth);
  assert.equal(proposedSpendingDay(ledger, first, false), null);
  const planned = scheduleAlternative(ledger, first, 'later-80', 'Etkinlik', fifth, 8000)!;
  assert.equal(planned.trial, null);
  assert.equal(planned.rules.at(-1)?.date, fifth);
  assert.equal(analyze(planned, first, fourth).available, ledger.opening);
  assert.equal(analyze(planned, first, fourth).outgoings, 10_000);
  assert.equal(scheduleAlternative(planned, first, 'later-80', 'Etkinlik', fifth, 8000), null);
  assert.equal(scheduleAlternative(ledger, first, 'today', 'Etkinlik', first, 8000), null);
});

test('the amount explanation uses the binding balance and honors the income and missing-data assumptions', () => {
  const ledger = withTrial();
  const result = analyze(ledger, first, fourth, { trial: null });
  const explanation = explainSpendingRoom(result, true);
  assert.equal(explanation.tightest?.day, third);
  assert.equal(explanation.tightest?.worst, result.safe);
  assert.deepEqual(explanation.dueOnTightest.map((item) => item.terms.name), ['kira']);
  assert.deepEqual(explanation.includedIncome.map((item) => item.terms.name), ['burs']);
  const noExpected = analyze(ledger, first, fourth, { trial: null, useExpected: false });
  assert.deepEqual(explainSpendingRoom(noExpected, false).includedIncome, []);
  const unknown = analyze({ ...ledger, opening: null }, first, fourth, { trial: null });
  assert.equal(explainSpendingRoom(unknown, true).tightest, null);
  assert.equal(explainSpendingRoom(unknown, true).incomplete, true);
});
