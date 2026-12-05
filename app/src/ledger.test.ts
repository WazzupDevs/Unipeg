import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyze, dailyRoom, dayBounds, horizon, localDay, monthlyGaps, newLedger, occurrenceId, occurrences,
  parseDay, remainingCard, scenarioRisk, yearEnd, type Day, type Ledger, type OccurrenceChange, type Rule,
} from './ledger.ts';
import { changeOccurrence, previousPlan, replaceLedger, restoreWorkspace } from './ledgerState.ts';

const first = '2027-01-01';
const second = '2027-01-02';
const third = '2027-01-03';
const fourth = '2027-01-04';
const last = '2027-01-31';

function plan(lira: number | null, rules: Rule[] = []): Ledger {
  return { ...newLedger('plan', 'Plan', 'TRY', first), opening: lira === null ? null : lira * 100, rules };
}

function event(id: string, date: Day | null, lira: number | null, kind: Rule['kind'], overrides: Partial<Rule> = {}): Rule {
  return { id, name: id, date, amount: lira === null ? null : lira * 100, kind,
    order: null, repeat: 'once', until: null, stopFrom: null, assumed: kind === 'income', amendments: [], ...overrides };
}

test('BT01: ambiguous same-day grant leaves an intraday risk without a certain deficit', () => {
  const ledger = plan(140, [event('grant', third, 300, 'income'), event('due', third, 300, 'debt')]);
  const result = analyze(ledger, first, third);
  assert.equal(result.available, 14_000);
  assert.equal(result.closing, 14_000);
  assert.deepEqual(result.firstPossible, { day: third, amount: 16_000 });
  assert.equal(result.firstCertain, null);
  assert.equal(result.safe, null);
  assert.deepEqual(analyze(ledger, first, third, { useExpected: false }).firstCertain, { day: third, amount: 16_000 });
  ledger.rules[0].order = 1;
  ledger.rules[1].order = 2;
  assert.equal(analyze(ledger, first, third).safe, 14_000);
});

test('BT02: known partial order preserves a 20 to 100 TL interval', () => {
  const ledger = plan(100, [
    event('rent', fourth, 120, 'essential', { order: 1 }),
    event('grant', fourth, 200, 'income', { order: 2 }),
    event('utilities', fourth, 80, 'essential'),
  ]);
  const result = analyze(ledger, first, fourth);
  assert.deepEqual(result.firstCertain, { day: fourth, amount: 2_000 });
  assert.deepEqual(result.firstPossible, { day: fourth, amount: 10_000 });
  assert.equal(result.closing, 10_000);
});

test('BT03: earliest possible and earliest definite shortfalls differ', () => {
  const ledger = plan(50, [
    event('income', second, 100, 'income'),
    event('bill', second, 80, 'essential'),
    event('rent', third, 90, 'essential'),
  ]);
  const result = analyze(ledger, first, third);
  assert.deepEqual(result.firstPossible, { day: second, amount: 3_000 });
  assert.deepEqual(result.firstCertain, { day: third, amount: 2_000 });
  assert.equal(analyze(ledger, first, third, { useExpected: false }).closing, -12_000);
});

test('day bounds match all valid orderings for mixed signs, ranks and free events', () => {
  let seed = 29;
  const draw = (limit: number) => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed % limit;
  };
  for (let index = 0; index < 350; index++) {
    const balance = draw(301) - 100;
    const events = Array.from({ length: 2 + draw(5) }, () => ({
      amount: draw(251) - 125,
      order: [null, 1, 2, 3][draw(4)],
    }));
    let best = -Infinity, worst = Infinity;
    function enumerate(left: typeof events, cash: number, minimum: number) {
      if (!left.length) {
        best = Math.max(best, minimum);
        worst = Math.min(worst, minimum);
        return;
      }
      for (const [at, entry] of left.entries()) {
        if (entry.order !== null && left.some((item) => item.order !== null && item.order < entry.order!)) continue;
        enumerate(left.filter((_, i) => i !== at), cash + entry.amount, Math.min(minimum, cash + entry.amount));
      }
    }
    enumerate(events, balance, balance);
    assert.deepEqual(dayBounds(balance, events), {
      worst, best, closing: events.reduce((total, item) => total + item.amount, balance),
    });
  }
});

test('BT04: matched grant is counted exactly once in either opening-balance workflow', () => {
  const burs = event('grant', second, 600, 'income');
  const ledger = plan(50, [burs, event('fee', fourth, 120, 'essential')]);
  const key = occurrenceId(burs.id, second);
  const moved = changeOccurrence(ledger, key, { status: 'planned', date: third, terms: burs });
  const change: OccurrenceChange = { status: 'posted', date: second, terms: { ...burs, amount: 60_000 },
    included: false, previous: previousPlan(moved.changes[key]) };
  const withoutSnapshot = changeOccurrence(moved, key, change);
  const withSnapshot = changeOccurrence({ ...moved, opening: 65_000 }, key, { ...change, included: true });
  assert.equal(analyze(withoutSnapshot, second, last).closing, 53_000);
  assert.equal(analyze(withSnapshot, second, last).closing, 53_000);
  assert.equal(analyze(changeOccurrence(withSnapshot, key, { ...change, included: true }), second, last).closing, 53_000);
  const restored = changeOccurrence(withoutSnapshot, key, previousPlan(withoutSnapshot.changes[key]));
  assert.equal(occurrences(restored, last).find(({ id }) => id === key)?.date, third);
});

test('BT05: month, configured academic term and year use one dated balance', () => {
  const ledger = { ...plan(320, [
    event('ride', third, 120, 'essential'), event('bill', '2027-01-05', 150, 'essential'),
    event('grant1', '2027-01-06', 400, 'income'), event('food1', '2027-01-08', 180, 'essential'),
    event('rent', '2027-02-04', 450, 'essential'), event('grant2', '2027-02-07', 300, 'income'),
    event('flex', '2027-02-12', 80, 'flexible'), event('food2', '2027-03-02', 110, 'essential'),
    event('grant3', '2027-03-05', 250, 'income'), event('food3', '2027-03-25', 110, 'essential'),
  ]), shortEnd: '2027-01-08' as const, termEnd: '2027-03-31' as const };
  const short = analyze(ledger, first, horizon(ledger, first, 'short')!);
  const term = analyze(ledger, first, horizon(ledger, first, 'term')!);
  assert.equal(short.safe, 5_000);
  assert.equal(short.closing, 27_000);
  assert.deepEqual(term.firstCertain, { day: '2027-02-04', amount: 18_000 });
  assert.equal(term.closing, 7_000);
  assert.equal(horizon(ledger, first, 'month'), last);
  assert.equal(horizon(ledger, first, 'year'), '2027-12-31');
  assert.equal(monthlyGaps(term).find(({ month }) => month === '2027-03')?.peak, 7_000);
  ledger.changes[occurrenceId('grant1', '2027-01-06')] = { status: 'planned', date: '2027-01-09', terms: ledger.rules[2] };
  assert.equal(analyze(ledger, first, ledger.shortEnd).closing, -13_000);
});

test('BT06: cents and independent currencies survive reopening', () => {
  const ledger = { ...plan(0, [event('cost', second, 0, 'essential', { amount: 20 })]), opening: 1010 };
  const separate = { ...plan(99), id: 'euro', currency: 'EUR' as const };
  const saved = restoreWorkspace(JSON.stringify({ version: 1, active: ledger.id, ledgers: [ledger, separate] }));
  assert.equal(analyze(saved.ledgers[0], first, last).safe, 990);
  assert.equal(saved.ledgers[0].currency, 'TRY');
  assert.equal(saved.ledgers[1].currency, 'EUR');
  assert.equal(analyze(saved.ledgers[1], first, last).available, 9900);
});

test('reaching exactly zero is safe, missing data remains distinct', () => {
  const base = plan(300, [event('rent', third, 300, 'essential')]);
  assert.equal(analyze(base, first, last).safe, 0);
  assert.equal(analyze(base, first, last).covered, true);
  base.rules.push(event('fee', null, null, 'essential'));
  const missing = analyze(base, first, last);
  assert.equal(missing.safe, null);
  assert.equal(missing.missing[0].reason, 'date');
  assert.equal(analyze({ ...base, opening: null }, first, last).closing, null);
});

test('unknown amounts and unresolved past planned items block safe spending', () => {
  const base = plan(300, [event('rent', first, 100, 'essential'), event('price', third, null, 'essential')]);
  const result = analyze(base, second, last);
  assert.deepEqual(result.missing.map(({ reason }) => reason), ['overdue', 'amount']);
  assert.equal(result.safe, null);
});

test('minimum plan preserves essential expenses and leaves the actual ledger untouched', () => {
  const base = plan(300, [event('rent', second, 400, 'essential'), event('event', second, 70, 'flexible')]);
  assert.equal(analyze(base, first, last).firstCertain?.amount, 17_000);
  assert.equal(analyze(base, first, last, { keepFlexible: false }).firstCertain?.amount, 10_000);
  assert.equal(base.rules.length, 2);
});

test('daily savings allocates the exact remaining goal and never books it as consumption', () => {
  const base: Ledger = { ...plan(300, [event('rent', third, 250, 'essential')]), savings: { amount: 3001, until: third } };
  const result = analyze(base, first, third);
  assert.equal(result.reserved, 3001);
  assert.equal(result.safe, 1999);
  assert.equal(result.outgoings, 25_000);
  assert.equal(result.available, 30_000);
  assert.deepEqual(dailyRoom(result).map((item) => item.reserved), [1000, 1000, 1001]);
  assert.equal(analyze(base, fourth, last).reserved, 0);
});

test('weekly, month-end and leap-day recurrence keep the original day of month', () => {
  const base = plan(0, [
    event('monthly', '2027-01-31', 1, 'income', { repeat: 'monthly', until: '2027-03-31' }),
    event('weekly', first, 1, 'income', { repeat: 'weekly', until: '2027-01-20' }),
    event('yearly', '2028-02-29', 1, 'income', { repeat: 'annual' }),
  ]);
  const all = occurrences(base, '2029-03-01');
  const dates = (id: string) => all.filter(({ ruleId }) => ruleId === id).map(({ date }) => date);
  assert.deepEqual(dates('monthly'), ['2027-01-31', '2027-02-28', '2027-03-31']);
  assert.deepEqual(dates('weekly'), [first, '2027-01-08', '2027-01-15']);
  assert.deepEqual(dates('yearly'), ['2028-02-29', '2029-02-28']);
  assert.equal(parseDay('2027-02-29'), null);
  assert.equal(yearEnd('2028-02-29'), '2029-02-28');
  assert.equal(localDay(new Date(2027, 0, 1, 23, 30)), first);
});

test('series amendments, skipped occurrences and shifted dates retain stable identities', () => {
  const monthly = event('burs', '2027-01-10', 400, 'income', { repeat: 'monthly', until: '2027-04-10' });
  monthly.amendments = [{ from: '2027-03-10', terms: { ...monthly, amount: 50_000 } }];
  const base = plan(0, [monthly]);
  base.changes[occurrenceId('burs', '2027-02-10')] = {
    status: 'planned', date: '2027-01-10', terms: { ...monthly, amount: 55_000 },
  };
  base.changes[occurrenceId('burs', '2027-04-10')] = { status: 'skipped' };
  const january = occurrences(base, last);
  assert.deepEqual(january.map(({ id, terms }) => [id, terms.amount]), [
    ['burs@2027-01-10', 40_000], ['burs@2027-02-10', 55_000],
  ]);
  assert.equal(analyze(base, first, '2027-04-30').closing, 145_000);
});

test('pausing a series preserves posted transactions and undo restores its future schedule', () => {
  const monthly = event('rent', '2027-01-10', 50, 'essential', { repeat: 'monthly', stopFrom: '2027-02-10' });
  const base = plan(300, [monthly]);
  const key = occurrenceId('rent', '2027-02-10');
  base.changes[key] = { status: 'posted', date: '2027-01-08', terms: { ...monthly, amount: 5000 }, included: false };
  assert.deepEqual(occurrences(base, '2027-04-30').map((entry) => entry.id), [key, 'rent@2027-01-10']);
  assert.equal(analyze(base, '2027-01-08', '2027-04-30').closing, 20_000);
  monthly.stopFrom = null;
  assert.equal(analyze(base, '2027-01-08', '2027-04-30').closing, 10_000);
});

test('an over-limit card scenario keeps cash intact and projects the separate statement due date', () => {
  const base: Ledger = { ...plan(140), card: { limit: 10_000, used: 9000 },
    trial: { day: first, amount: 15_000, method: 'card', due: '2027-02-01' } };
  assert.equal(remainingCard(base), 1000);
  assert.equal(analyze(base, first, last).available, 14_000);
  assert.equal(analyze(base, first, last).outgoings, 0);
  const term = analyze(base, first, '2027-02-28');
  assert.deepEqual(term.firstCertain, { day: '2027-02-01', amount: 1000 });
  assert.equal(term.outgoings, 15_000);
  assert.equal(monthlyGaps(term)[1].extra, 1000);
  assert.equal(analyze(base, second, '2027-02-28').outgoings, 0);
});

test('monthly gaps do not count the same cumulative shortage again', () => {
  const base = plan(100, [event('rent1', '2027-01-10', 150, 'essential'), event('rent2', '2027-03-10', 20, 'essential')]);
  assert.deepEqual(monthlyGaps(analyze(base, first, '2027-03-31')).map(({ peak, extra }) => [peak, extra]), [
    [5000, 5000], [5000, 0], [7000, 2000],
  ]);
});

test('an 80 TL trial identifies the payment on the newly affected date without editing the baseline', () => {
  const ledger = plan(140, [event('rent', third, 100, 'essential'), event('grant', fourth, 300, 'income')]);
  const baseline = analyze(ledger, first, last);
  const result = analyze(ledger, first, last, { trial: { amount: 8000, method: 'cash', day: first, due: null } });
  const risk = scenarioRisk(baseline, result);
  assert.equal(baseline.safe, 4000);
  assert.equal(risk?.day, third);
  assert.equal(risk?.before, 0);
  assert.equal(risk?.after, 4000);
  assert.deepEqual(risk?.payments.map((item) => item.terms.name), ['rent']);
  assert.equal(ledger.trial, null);
});

test('trial risk distinguishes an existing cash shortage from later named bills and an unchanged card horizon', () => {
  const ledger = plan(-10, [event('utilities', third, 30, 'essential')]);
  const baseline = analyze(ledger, first, last);
  const provisional = analyze(ledger, first, last, { trial: { amount: 8000, method: 'cash', day: first, due: null } });
  const risk = scenarioRisk(baseline, provisional);
  assert.equal(risk?.day, first);
  assert.equal(risk?.before, 1000);
  assert.equal(risk?.after, 9000);
  assert.equal(risk?.paymentDay, third);
  assert.deepEqual(risk?.payments.map((item) => item.terms.name), ['utilities']);
  const outOfRange = { amount: 8000, method: 'card', day: first, due: '2027-02-01' } as const;
  assert.equal(scenarioRisk(baseline, analyze(ledger, first, last, { trial: outOfRange })), null);
});

test('empty workspace, atomic replacement and invalid saved data', () => {
  const initial = restoreWorkspace(null);
  const first = replaceLedger(initial, plan(null, [event('fee', null, null, 'essential')]));
  const next = replaceLedger(first, plan(10));
  assert.equal(next.ledgers.length, 1);
  assert.equal(first.ledgers[0].opening, null);
  assert.deepEqual(restoreWorkspace(JSON.stringify(next)), next);
  for (const state of [
    { ...next, version: 2 },
    { ...next, active: 'missing' },
    { ...next, ledgers: [next.ledgers[0], next.ledgers[0]] },
    replaceLedger(next, { ...next.ledgers[0], opening: 0.1 }),
    replaceLedger(next, { ...next.ledgers[0], changes: { 'missing@2027-02-10': { status: 'skipped' } } }),
  ]) assert.throws(() => restoreWorkspace(JSON.stringify(state)));
});
