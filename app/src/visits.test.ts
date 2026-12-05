import assert from 'node:assert/strict';
import test from 'node:test';
import { recordCardTrial, weeklySpending } from './cardAndWeekly.ts';
import { analyze, newLedger, occurrenceId, type Ledger, type VisitPlan } from './ledger.ts';
import { changeOccurrence, replaceLedger, restoreWorkspace, undoLedger } from './ledgerState.ts';
import { comparePlan } from './planComparison.ts';
import { agendaFor, closeVisit, finishCardVisit, invitationDetails, moveVisit, visitAgenda } from './visits.ts';

const current = '2026-12-05';
const visitDay = '2026-12-08';
const statementDay = '2026-12-19';
const empty: Ledger = { ...newLedger('student', 'Student', 'TRY', current), opening: 40_000 };
const visit: VisitPlan = { placeId: 'cinema', area: 'Serdivan', day: visitDay, entry: 18_000, transport: 6_000, extras: 12_000 };

function planned(base = empty, amount = 36_000, details = visit) {
  const result = comparePlan(base, current, { kind: 'event', id: 'film', name: 'Film', amount,
    date: current, category: 'social', visit: details }, null);
  assert.ok(result);
  return result.ledger;
}

test('a prepaid activity stays on the weekly calendar until attendance is separately recorded', () => {
  const ledger = planned();
  const [scheduled] = visitAgenda(ledger);
  assert.equal(scheduled.entry.date, current);
  assert.equal(scheduled.visit.day, visitDay);
  const paid = changeOccurrence(ledger, scheduled.entry.id, { status: 'posted', date: current, included: false,
    terms: { ...scheduled.entry.terms, amount: 34_000 } });
  assert.equal(analyze(paid, current, visitDay).available, 6_000);
  const [checkout] = agendaFor(visitAgenda(paid), current, 'week');
  assert.equal(checkout.status, 'scheduled');
  assert.equal(checkout.paid, true);
  assert.equal(closeVisit(paid, checkout.entry, 'attend', current), paid);
  const completed = closeVisit(paid, checkout.entry, 'attend', visitDay);
  assert.equal(agendaFor(visitAgenda(completed), visitDay, 'history')[0]?.status, 'completed');
  assert.equal(analyze(completed, visitDay, visitDay).available, 6_000);
});

test('canceling a pending visit frees the planned amount and canceling a prepaid visit keeps the actual payment', () => {
  const ledger = planned(), [item] = visitAgenda(ledger);
  const canceled = closeVisit(ledger, item.entry, 'cancel', current);
  assert.equal(analyze(canceled, current, visitDay).closing, 40_000);
  assert.equal(visitAgenda(canceled)[0]?.status, 'canceled');
  const reopened = closeVisit(canceled, visitAgenda(canceled)[0].entry, 'restore', current);
  assert.equal(analyze(reopened, current, visitDay).closing, 4_000);
  const paid = changeOccurrence(ledger, item.entry.id, { status: 'posted', date: current, included: false,
    terms: { ...item.entry.terms, amount: 34_000 } });
  const canceledPaid = closeVisit(paid, visitAgenda(paid)[0].entry, 'cancel', current);
  assert.equal(visitAgenda(canceledPaid)[0]?.status, 'canceled');
  assert.equal(analyze(canceledPaid, current, visitDay).available, 6_000);
  const revertedPayment = changeOccurrence(canceledPaid, item.entry.id, undefined);
  assert.equal(visitAgenda(revertedPayment)[0]?.status, 'canceled');
  assert.equal(analyze(revertedPayment, current, visitDay).closing, 40_000);
  assert.equal(visitAgenda(closeVisit(canceledPaid, visitAgenda(canceledPaid)[0].entry, 'restore', current))[0]?.paid, true);
});

test('a free event stays on the calendar without introducing an overdue payment or recording a transaction', () => {
  const ledger = planned(empty, 0, { ...visit, entry: 0, transport: 0, extras: 0 });
  assert.equal(analyze(ledger, visitDay, visitDay).missing.length, 0);
  const completed = closeVisit(ledger, visitAgenda(ledger)[0].entry, 'attend', visitDay);
  assert.equal(visitAgenda(completed)[0]?.status, 'completed');
  assert.deepEqual(completed.changes, {});
  assert.equal(analyze(completed, visitDay, visitDay).available, 40_000);
});

test('card checkout replaces planned cash, keeps the original trial, and is one atomic undo', () => {
  const originalTrial = { amount: 7_000, day: current, method: 'cash', due: null } as const;
  const ledger = planned({ ...empty, trial: originalTrial, weeklyTargets: { social: 50_000 } });
  const [item] = visitAgenda(ledger);
  const staged = recordCardTrial({ ...ledger, trial: { amount: 34_000, day: current, method: 'card', due: statementDay } },
    current, 'receipt', 'Film', { type: 'new', name: 'Ekstre' }, false, 'social')!;
  const next = finishCardVisit(ledger, staged, item.entry, 'receipt');
  assert.equal(next.changes[occurrenceId('film', current)].status, 'skipped');
  assert.equal(visitAgenda(next)[0]?.paid, true);
  assert.deepEqual(next.trial, originalTrial);
  assert.equal(analyze(next, current, visitDay, { trial: null }).closing, 40_000);
  assert.equal(analyze(next, current, statementDay, { trial: null }).closing, 6_000);
  assert.equal(weeklySpending(next, current).categories[0]?.used, 34_000);
  const previous = replaceLedger(restoreWorkspace(null), ledger);
  const saved = restoreWorkspace(JSON.stringify(replaceLedger(previous, next)));
  assert.deepEqual(undoLedger(saved, ledger.id).ledgers[0], ledger);
});

test('calendar changes preserve cash dates and invitation text contains only visit details', () => {
  const ledger = planned(), [item] = visitAgenda(ledger);
  const moved = moveVisit(ledger, item.entry, '2026-12-10');
  const [next] = visitAgenda(moved);
  assert.equal(next.visit.day, '2026-12-10');
  assert.equal(next.entry.date, current);
  assert.equal(invitationDetails(next.entry.terms.name, next.visit, '10 December'), 'Film\n10 December\nSerdivan');
});

test('legacy defter and malformed visit metadata are distinguished on reload', () => {
  const legacy = restoreWorkspace(JSON.stringify(replaceLedger(restoreWorkspace(null), empty)));
  assert.equal(visitAgenda(legacy.ledgers[0]).length, 0);
  const ledger = planned();
  const invalid = { ...ledger, rules: [{ ...ledger.rules[0], visit: { ...visit, extras: -1 } }] };
  assert.throws(() => restoreWorkspace(JSON.stringify(replaceLedger(legacy, invalid))));
  const invalidPayment = changeOccurrence(ledger, occurrenceId('film', current),
    { status: 'planned', date: null, terms: ledger.rules[0] });
  assert.throws(() => restoreWorkspace(JSON.stringify(replaceLedger(legacy, invalidPayment))));
});
