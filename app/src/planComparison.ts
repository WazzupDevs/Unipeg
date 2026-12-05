import {
  addDays, analyze, horizon, maximumAmount, maximumRules, newLedger, occurrenceId, occurrences, parseDay, scenarioRisk, validVisitPlan, yearEnd,
  type Analysis, type Day, type Ledger, type Occurrence, type Rule, type SpendingCategory, type VisitPlan,
} from './ledger.ts';
import { changeOccurrence } from './ledgerState.ts';

export type PlanEdit =
  | { kind: 'existing'; id: string; date: Day; amount: number | null }
  | { kind: 'event'; id: string; name: string; date: Day; amount: number; category?: SpendingCategory; visit?: VisitPlan };

function plannedRule(id: string, name: string, date: Day, amount: number, kind: Rule['kind']): Rule {
  return { id, name, date, amount, kind, assumed: kind === 'income', order: null,
    repeat: 'once', until: null, stopFrom: null, amendments: [] };
}

export function availablePlanEntries(ledger: Ledger, current: Day): Occurrence[] {
  const limit = yearEnd(current);
  return occurrences(ledger, limit).filter((item) => item.status === 'planned' && !item.visit?.canceledOn && (!item.date || item.date <= limit));
}

export function availableSpending(result: Analysis): number | null {
  if (result.available === null || result.missing.length > 0) return null;
  return result.safe ?? 0;
}

export function comparePlan(ledger: Ledger, current: Day, edit: PlanEdit, deferredId: string | null, useExpected = true) {
  const upper = yearEnd(current);
  if (!parseDay(edit.date) || edit.date < current || edit.date > upper ||
      (edit.amount !== null && (!Number.isSafeInteger(edit.amount) || edit.amount < 0 || edit.amount > maximumAmount))) return null;

  let changed: Ledger;
  let item: Occurrence | undefined;
  if (edit.kind === 'existing') {
    item = availablePlanEntries(ledger, current).find((entry) => entry.id === edit.id);
    if (!item || (item.visit && edit.amount === null) || (item.date === edit.date && item.terms.amount === edit.amount)) return null;
    changed = changeOccurrence(ledger, edit.id, {
      status: 'planned',
      date: edit.date,
      terms: { ...item.terms, amount: edit.amount, order: item.date === edit.date ? item.terms.order : null },
    });
  } else {
    const name = edit.name.trim();
    const visit = edit.visit;
    if (!name || name.length > 80 || (!visit && edit.amount === 0) || ledger.rules.length >= maximumRules ||
        (visit && (!validVisitPlan(visit, edit.amount) || visit.day < current || visit.day > upper)) ||
      !/^[a-zA-Z0-9_-]{1,50}$/.test(edit.id) || ledger.rules.some((rule) => rule.id === edit.id)) return null;
    const rule = plannedRule(edit.id, name, edit.date, edit.amount, 'flexible');
    if (edit.category) rule.category = edit.category;
    if (visit) rule.visit = visit;
    changed = { ...ledger, rules: [...ledger.rules, rule] };
  }

  // Both plans count the same days, including the moved payment date or new income date.
  const latest = [horizon(ledger, current, 'short'), horizon(changed, current, 'short'), item?.date, edit.date]
    .reduce<Day>((last, day) => day && day > last ? day : last, current);
  const through = latest > upper ? upper : latest;
  const options = { useExpected, trial: null };
  const before = analyze(ledger, current, through, options);
  const after = analyze(changed, current, through, options);
  const deferredDate = parseDay(addDays(through, 1));
  const editedId = edit.kind === 'event' ? occurrenceId(edit.id, edit.date) : edit.id;
  const eligible = deferredDate ? after.entries.filter((entry) => entry.status === 'planned' && !entry.visit?.canceledOn && entry.terms.kind === 'flexible' &&
    entry.id !== editedId && entry.date && entry.date >= current && entry.date <= through && (entry.terms.amount ?? 0) > 0) : [];
  const selected = eligible.find((entry) => entry.id === deferredId) ?? null;
  const deferredPlan = selected && deferredDate ? changeOccurrence(changed, selected.id, {
    status: 'planned', date: deferredDate, terms: { ...selected.terms, order: null },
  }) : null;
  const without = deferredPlan ? analyze(deferredPlan, current, through, options) : null;
  return { through, before, after, risk: scenarioRisk(before, after), eligible, selected, deferredDate, without,
    ledger: deferredPlan ?? changed };
}

export const delayExampleDay: Day = '2027-01-01';

export function delayExample(labels: {
  plan: string; transport: string; bill: string; income: string; event: string; groceries: string;
}): { ledger: Ledger; edit: PlanEdit; deferredId: string } {
  const ledger = { ...newLedger('delay-example', labels.plan, 'TRY', delayExampleDay),
    opening: 32_000, shortEnd: '2027-01-08' as const, rules: [
      plannedRule('transport', labels.transport, '2027-01-03', 12_000, 'essential'),
      plannedRule('bill', labels.bill, '2027-01-05', 15_000, 'essential'),
      plannedRule('grant', labels.income, '2027-01-06', 40_000, 'income'),
      plannedRule('event', labels.event, '2027-01-07', 8_000, 'flexible'),
      plannedRule('groceries', labels.groceries, '2027-01-08', 18_000, 'essential'),
    ],
  };
  return { ledger, edit: { kind: 'existing', id: occurrenceId('grant', '2027-01-06'), date: '2027-01-09', amount: 40_000 },
    deferredId: occurrenceId('event', '2027-01-07') };
}
