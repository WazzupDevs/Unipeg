import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, newLedger, occurrenceId, occurrences, type Day, type Ledger, type Rule } from './ledger.ts';
import { replaceLedger, restoreWorkspace } from './ledgerState.ts';
import { availablePlanEntries, availableSpending, comparePlan, delayExample, delayExampleDay } from './planComparison.ts';

const example = () => delayExample({ plan: 'Örnek', transport: 'Ulaşım', bill: 'Fatura', income: 'Burs', event: 'Etkinlik', groceries: 'Market' });

test('grant delay and optional postponement use the same dates without changing the original plan', () => {
  const { ledger, edit, deferredId } = example();
  const original = structuredClone(ledger);
  const result = comparePlan(ledger, delayExampleDay, edit, deferredId)!;
  assert.equal(result.through, '2027-01-09');
  assert.equal(availableSpending(result.before), 5000);
  assert.equal(availableSpending(result.after), 0);
  assert.deepEqual(result.after.firstPossible, { day: '2027-01-07', amount: 3000 });
  assert.equal(result.after.largest?.amount, 21_000);
  assert.equal(result.risk?.paymentDay, '2027-01-07');
  assert.deepEqual(result.risk?.payments.map((item) => item.terms.name), ['Etkinlik']);
  assert.equal(result.without?.largest?.amount, 13_000);
  assert.equal(result.deferredDate, '2027-01-10');
  assert.deepEqual(ledger, original);
  assert.equal(occurrences(result.ledger, '2027-01-31').find((item) => item.id === deferredId)?.date, '2027-01-10');
  assert.equal(result.ledger.changes[edit.id].status, 'planned');
  const reopened = restoreWorkspace(JSON.stringify(replaceLedger(restoreWorkspace(null), result.ledger))).ledgers[0];
  assert.equal(analyze(reopened, delayExampleDay, result.through).largest?.amount, 13_000);
});

test('a later event extends the common horizon and preserves the audit of the prior balance', () => {
  const base: Ledger = { ...newLedger('simple', 'EUR', 'EUR', '2027-01-01'), opening: 10_000, shortEnd: '2027-01-03' };
  const date = '2027-02-03';
  const result = comparePlan(base, '2027-01-01', { kind: 'event', id: 'party', date, amount: 12_000, name: 'Trip' }, null)!;
  assert.equal(result.through, date);
  assert.equal(result.before.days.at(-1)?.day, date);
  assert.equal(result.after.days.at(-1)?.day, date);
  assert.equal(result.after.closing, -2000);
  assert.equal(result.risk?.payments[0]?.terms.name, 'Trip');
  assert.equal(result.eligible.length, 0);
  assert.equal(result.ledger.currency, base.currency);
  assert.deepEqual(base.rules, []);
});

test('posting, amount edits and date edits preserve the identity of a recurring occurrence', () => {
  const start = '2027-01-01';
  const firstRent = '2027-01-08';
  const monthly: Rule = {
    id: 'rent', name: 'Kira', kind: 'essential', date: firstRent, amount: 5000,
    order: 2, repeat: 'monthly', assumed: false, until: null, stopFrom: null, amendments: [],
  };
  const ledger: Ledger = { ...newLedger('user', 'Kişisel', 'TRY', start), rules: [monthly], opening: 10_000 };
  const id = occurrenceId(monthly.id, firstRent);
  const amountEdit = comparePlan(ledger, start, { kind: 'existing', id, date: firstRent, amount: 8000 }, null)!;
  const amountChange = amountEdit.ledger.changes[id];
  assert.equal(amountChange.status === 'planned' && amountChange.terms.order, 2);
  const shifted = comparePlan(ledger, start, { kind: 'existing', id, date: '2027-01-10', amount: 8000 }, null)!;
  const shift = shifted.ledger.changes[id];
  assert.equal(shift.status === 'planned' && shift.terms.order, null);
  const stillPlanned = occurrences(shifted.ledger, '2027-02-28').find((item) => item.date === '2027-02-08');
  assert.equal(stillPlanned?.terms.amount, monthly.amount);
  ledger.changes[id] = { status: 'posted', included: false, date: start, terms: { ...monthly, amount: 5000 } };
  assert(!availablePlanEntries(ledger, start).some((item) => item.id === id));
  assert.equal(comparePlan(ledger, start, { kind: 'existing', id, date: firstRent, amount: 8000 }, null), null);
});

test('comparison preserves incomplete status, income assumptions and ignores separately saved spending trials', () => {
  const { ledger, edit } = example();
  ledger.opening = null;
  ledger.trial = { amount: 8000, method: 'cash', day: delayExampleDay, due: null };
  const result = comparePlan(ledger, delayExampleDay, edit, 'transport@2027-01-03', false)!;
  assert.equal(availableSpending(result.before), null);
  assert.equal(availableSpending(result.after), null);
  assert.equal(result.before.expected, 0);
  assert.equal(result.after.expected, 0);
  assert.equal(result.before.outgoings, 53_000);
  assert.equal(result.selected, null);
  assert.equal(result.without, null);
  assert.equal(result.ledger.trial, ledger.trial);
});

test('no-op, invalid dates, invalid amounts and duplicate event IDs cannot be applied', () => {
  const { ledger, edit } = example();
  assert.equal(comparePlan(ledger, delayExampleDay, { ...edit, date: '2027-01-06' }, null), null);
  assert.equal(comparePlan(ledger, delayExampleDay, { ...edit, date: '2027-02-30' as Day }, null), null);
  assert.equal(comparePlan(ledger, delayExampleDay, { ...edit, amount: 0.1 }, null), null);
  assert.equal(comparePlan(ledger, delayExampleDay, {
    kind: 'event', id: 'event', date: '2027-01-09', name: 'Name', amount: 300,
  }, null), null);
});
