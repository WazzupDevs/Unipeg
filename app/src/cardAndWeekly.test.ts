import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, newLedger, occurrenceFor, occurrenceId, remainingCard, type Ledger, type Rule } from './ledger.ts';
import { changeOccurrence, replaceLedger, restoreWorkspace, undoLedger } from './ledgerState.ts';
import { cardStatements, recordCardTrial, weeklySpending } from './cardAndWeekly.ts';

const today = '2027-01-04';
const due = '2027-01-08';
const ledger = (): Ledger => ({
  ...newLedger('card-test', 'Bütçe', 'TRY', today), opening: 30_000, card: { limit: 100_000, used: 20_000 },
  trial: { day: today, method: 'card', due, amount: 8000 },
});

function existingStatement(amount: number): Ledger {
  const rule: Rule = {
    id: 'statement', kind: 'debt', name: 'Ekstre', date: due, amount, order: null, assumed: false,
    repeat: 'once', until: null, stopFrom: null, amendments: [],
  };
  return { ...ledger(), rules: [rule] };
}

test('recording a card purchase updates card use and upcoming statement without deducting cash today', () => {
  const initial = ledger();
  const created = recordCardTrial(initial, today, 'market', 'Market', { type: 'new', name: 'Ekstre' }, false, 'food')!;
  assert.equal(created.trial, null);
  assert.equal(initial.rules.length, 0);
  assert.equal(remainingCard(created), 72_000);
  assert.equal(analyze(created, today, today).available, 30_000);
  assert.equal(analyze(created, today, today).closing, 30_000);
  assert.equal(analyze(created, today, due).closing, 22_000);
  assert.equal(created.cardPurchases?.[0].statement, occurrenceId('market', due));
  assert.equal(recordCardTrial(created, today, 'market', 'Market', { type: 'new', name: 'Ekstre' }, false), null);
});

test('an already included purchase changes neither the selected statement nor reported used credit', () => {
  const initial = existingStatement(15_000);
  const id = occurrenceId('statement', due);
  assert.deepEqual(cardStatements(initial, due).map((item) => item.id), [id]);
  const recorded = recordCardTrial(initial, today, 'book', 'Kitap', { type: 'existing', id, included: true }, true)!;
  assert.equal(remainingCard(recorded), 80_000);
  assert.equal(analyze(recorded, today, due).closing, 15_000);
  assert.equal(recorded.cardPurchases?.[0].statement, id);
  const second = { ...recorded, trial: initial.trial };
  assert.equal(recordCardTrial(second, today, 'second-book', 'İkinci kitap', { type: 'existing', id, included: true }, true), null);
});

test('adding to a selected statement preserves its identity, increments the plan once and reopens with undo', () => {
  const initial = existingStatement(15_000);
  const id = occurrenceId('statement', due);
  const after = recordCardTrial(initial, today, 'book', 'Kitap', { type: 'existing', id, included: false }, true)!;
  assert.equal(occurrenceFor(after, id)?.terms.amount, 23_000);
  assert.equal(after.rules.length, 1);
  assert.equal(analyze(after, today, due).closing, 7000);
  const workspace = replaceLedger(replaceLedger(restoreWorkspace(null), initial), after);
  const reopened = restoreWorkspace(JSON.stringify(workspace));
  assert.equal(occurrenceFor(reopened.ledgers[0], id)?.terms.amount, 23_000);
  assert.deepEqual(undoLedger(reopened, initial.id).ledgers[0], initial);
});

test('stale trials, wrong statement dates and already paid statements are rejected', () => {
  const initial = existingStatement(15_000);
  const id = occurrenceId('statement', due);
  const choice = { type: 'existing', id, included: true } as const;
  assert.equal(recordCardTrial(initial, '2027-01-05', 'book', 'Kitap', choice, false), null);
  assert.equal(recordCardTrial({ ...initial, trial: { ...initial.trial!, due: '2027-01-09' } }, today, 'book', 'Kitap', choice, false), null);
  const paid = changeOccurrence(initial, id, { status: 'posted', date: today,
    terms: { ...initial.rules[0], amount: 15_000 }, included: false });
  assert.equal(recordCardTrial(paid, today, 'book', 'Kitap', choice, false), null);
});

test('weekly targets count card and already counted cash purchases once and ignore their statement payment', () => {
  const initial = existingStatement(15_000);
  const id = occurrenceId('statement', due);
  let after = recordCardTrial(initial, today, 'cafe', 'Kafe', { type: 'existing', id, included: true }, true, 'food')!;
  after = { ...after, weeklyTargets: { food: 10_000, social: 0 } };
  const cashRule: Rule = { ...after.rules[0], id: 'market', date: today, amount: 4000, kind: 'essential', category: 'food' };
  after = changeOccurrence({ ...after, rules: [...after.rules, cashRule] }, occurrenceId('market', today), {
    status: 'posted', date: today, terms: { ...cashRule, amount: 4000 }, included: true,
  });
  const paid = changeOccurrence(after, id, { status: 'posted', date: due,
    terms: { ...after.rules[0], amount: 15_000 }, included: false });
  assert.deepEqual(weeklySpending(paid, due), { from: today, through: '2027-01-10', categories: [
    { category: 'food', target: 10_000, used: 12_000, remaining: -2000 },
    { category: 'social', target: 0, used: 0, remaining: 0 },
  ] });
  assert.equal(analyze(paid, due, due).available, 15_000);
  assert.equal(weeklySpending(paid, '2027-01-11').categories[0]?.used, 0);
  assert.throws(() => restoreWorkspace(JSON.stringify(replaceLedger(restoreWorkspace(null),
    changeOccurrence(after, id, { status: 'skipped' })))), /Invalid ledger/);
});

test('0.5 ledgers open without card purchase or weekly fields; malformed optional fields fail before saving', () => {
  const previous = { version: 1, active: 'card-test', ledgers: [ledger()] };
  assert.deepEqual(restoreWorkspace(JSON.stringify(previous)), previous);
  assert.throws(() => restoreWorkspace(JSON.stringify({ ...previous, ledgers: [{ ...ledger(), weeklyTargets: { food: -1 } }] })));
  assert.throws(() => restoreWorkspace(JSON.stringify({ ...previous, ledgers: [{ ...ledger(), weeklyTargets: { other: 1 } }] })));
});

test('adding optional weekly targets and an already included purchase creates the correct successive undo snapshots', () => {
  const initial = existingStatement(15_000);
  const work = replaceLedger(restoreWorkspace(null), initial);
  const weekly = { ...initial, weeklyTargets: { food: 10_000 } };
  const weekSaved = replaceLedger(work, weekly);
  assert.deepEqual(undoLedger(weekSaved, initial.id).ledgers[0], initial);
  const id = occurrenceId('statement', due);
  const included = recordCardTrial(weekly, today, 'included', 'Yemek', { type: 'existing', id, included: true }, true, 'food')!;
  const cardSaved = restoreWorkspace(JSON.stringify(replaceLedger(weekSaved, included)));
  assert.deepEqual(undoLedger(cardSaved, initial.id).ledgers[0], weekly);
});
