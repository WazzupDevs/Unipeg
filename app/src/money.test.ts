import assert from 'node:assert/strict';
import test from 'node:test';
import { currencies, digits, maximumAmount, moneyInput, moneyNumber, parseMoney, type Currency } from './money.ts';
import { newLedger } from './ledger.ts';
import { replaceLedger, restoreWorkspace } from './ledgerState.ts';

test('all supported currency scales round trip exactly in the three supported languages', () => {
  for (const currency of currencies) {
    for (const value of [0, 1, 1250, -341, maximumAmount]) {
      for (const language of ['tr', 'en', 'de'] as const) {
        assert.equal(parseMoney(moneyInput(value, language, currency), currency, true), value, currency);
      }
    }
  }
});

test('0, 2 and 3 decimal currencies reject wrong precision without altering ledger units', () => {
  const roundTrips: [string, Currency, number | undefined][] = [
    ['1250', 'JPY', 1250], ['12,50', 'TRY', 1250], ['1,250', 'KWD', 1250],
    ['1,250', 'TRY', undefined], ['1,5', 'JPY', undefined], ['1,1234', 'KWD', undefined],
  ];
  for (const [input, currency, value] of roundTrips) assert.equal(parseMoney(input, currency), value);
  assert.equal(digits('USD'), 2);
  assert.equal(moneyNumber('en', 1250, 'JPY'), '1,250');
  assert.equal(moneyNumber('de', 1250, 'KWD'), '1,25');
  assert.equal(parseMoney('-1', 'JPY'), undefined);
  assert.equal(parseMoney('', 'JPY'), null);
});

test('a new foreign ledger never converts the balance of a preexisting TRY ledger', () => {
  const start = '2026-12-05';
  const local = replaceLedger(restoreWorkspace(null), { ...newLedger('local', 'Local', 'TRY', start), opening: 1250 });
  const both = replaceLedger(local, { ...newLedger('japan', 'Japan', 'JPY', start), opening: 1250 });
  const restored = restoreWorkspace(JSON.stringify(both));
  assert.deepEqual(restored.ledgers.map(({ currency, opening }) => [currency, opening]), [['TRY', 1250], ['JPY', 1250]]);
});
