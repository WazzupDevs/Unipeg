import test from 'node:test';
import assert from 'node:assert/strict';
import { forecast, initial, monthEnd, parseExpense, restorePreferences, scenarioEntries, shortEnd, termEnd } from './budget.ts';

test('short and term views use the same ledger with different boundaries', () => {
  const entries = scenarioEntries(false);
  const short = forecast(entries, shortEnd);
  assert.equal(short.safeSpend, 5_000);
  assert.equal(short.balance, 27_000);
  assert.equal(short.firstShortfall, null);
  assert.equal(forecast(entries, monthEnd).balance, 27_000);
  const term = forecast(entries, termEnd);
  assert.deepEqual(term.firstShortfall, { day: '2027-02-04', amount: 18_000 });
  assert.equal(term.balance, 7_000);
});

test('reaching zero and missing a payment are distinct', () => {
  const entries = scenarioEntries(false);
  const exact = forecast(entries, shortEnd, 5_000);
  assert.equal(exact.minimum.balance, 0);
  assert.equal(exact.firstShortfall, null);
  assert.deepEqual(forecast(entries, shortEnd, 8_000).firstShortfall, { day: '2027-01-05', amount: 3_000 });
});

test('a delayed grant is moved once and excluded from the short horizon', () => {
  const entries = scenarioEntries(true);
  assert.equal(entries.filter((entry) => entry.id === 'grant-1').length, 1);
  const short = forecast(entries, shortEnd);
  assert.equal(short.income, 0);
  assert.deepEqual(short.firstShortfall, { day: '2027-01-08', amount: 13_000 });
  assert.equal(forecast(entries, monthEnd).balance, 27_000);
});

test('monetary input avoids floating-point arithmetic and ambiguous grouping', () => {
  assert.equal(parseExpense('10,10'), 1010);
  assert.equal(parseExpense('0.20'), 20);
  assert.equal(parseExpense('9,9'), 990);
  assert.equal(parseExpense('1.000'), null);
  assert.equal(parseExpense('-1'), null);
});

test('stored preferences reopen without silently overwriting malformed data', () => {
  const saved = { ...initial, expense: 8_000, language: 'de', delayed: true };
  assert.deepEqual(restorePreferences(JSON.stringify(saved)), saved);
  assert.throws(() => restorePreferences('{"expense":0}'));
});
