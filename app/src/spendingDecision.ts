import {
  addDays, analyze, horizon, isCredit, maximumAmount, maximumRules, occurrenceId, occurrences, parseDay, scenarioRisk, yearEnd,
  type Analysis, type Day, type Ledger, type Rule, type SpendingCategory, type Trial,
} from './ledger.ts';
import { changeOccurrence } from './ledgerState.ts';

function flexibleExpense(id: string, name: string, date: Day, amount: number): Rule {
  return { id, name, date, amount, kind: 'flexible', assumed: false, order: null,
    repeat: 'once', until: null, stopFrom: null, amendments: [] };
}

function canAddExpense(ledger: Ledger, id: string, name: string, day: Day, amount: number) {
  return ledger.rules.length < maximumRules && /^[A-Za-z0-9_-]{1,50}$/.test(id) &&
    !ledger.rules.some((item) => item.id === id) && name.trim().length > 0 && name.length <= 80 &&
    parseDay(day) !== null && day >= ledger.asOf && Number.isSafeInteger(amount) && amount > 0 && amount <= maximumAmount;
}

export function recordCashTrial(ledger: Ledger, current: Day, id: string, name: string, included: boolean, category?: SpendingCategory): Ledger | null {
  const trial = ledger.trial;
  if (!trial || trial.method !== 'cash' || trial.day !== current || !canAddExpense(ledger, id, name, current, trial.amount)) return null;
  const item = flexibleExpense(id, name.trim(), current, trial.amount);
  return changeOccurrence({ ...ledger, rules: [...ledger.rules, item], trial: null },
    occurrenceId(id, current), { status: 'posted', date: current,
      terms: { name: item.name, kind: item.kind, amount: trial.amount, order: null, assumed: false, ...(category ? { category } : {}) }, included });
}

export function proposedSpendingDay(ledger: Ledger, current: Day, useExpected: boolean): Day | null {
  const last = yearEnd(current);
  const next = occurrences(ledger, last).find((item) => item.status === 'planned' && item.terms.kind === 'income' &&
    (useExpected || !item.terms.assumed) && item.terms.amount && item.date && item.date >= current && item.date < last);
  return next?.date ? addDays(next.date, 1) : null;
}

export function scheduleAlternative(ledger: Ledger, current: Day, id: string, name: string, date: Day, amount: number): Ledger | null {
  if (date <= current || date > yearEnd(current) || !canAddExpense(ledger, id, name, date, amount)) return null;
  return { ...ledger, trial: ledger.trial?.method === 'card' ? ledger.trial : null,
    rules: [...ledger.rules, flexibleExpense(id, name.trim(), date, amount)] };
}

export function compareSpending(ledger: Ledger, current: Day, amount: number, smaller: number, later: Day, useExpected: boolean) {
  const last = yearEnd(current);
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > maximumAmount ||
      !Number.isSafeInteger(smaller) || smaller < 0 || smaller >= amount ||
      !parseDay(later) || later <= current || later > last) return null;
  const nextPayment = occurrences(ledger, last).find((item) => item.status === 'planned' && item.date && item.date >= later &&
    !isCredit(item.terms.kind));
  const short = horizon(ledger, current, 'short') ?? current;
  const end = [later, short, nextPayment?.date ?? later].sort().at(-1)!;
  const through = end > last ? last : end;
  const base = analyze(ledger, current, through, { trial: null, useExpected });
  const cash = (value: number): Trial => ({ amount: value, method: 'cash', day: current, due: null });
  const today = analyze(ledger, current, through, { trial: cash(amount), useExpected });
  const reduced = analyze(ledger, current, through, { trial: cash(smaller), useExpected });
  const laterResult = analyze(ledger, current, through, { trial: null, datedExpense: { day: later, amount }, useExpected });
  return { through, base, options: [
    { kind: 'today' as const, date: current, amount, result: today, risk: scenarioRisk(base, today) },
    { kind: 'reduced' as const, date: current, amount: smaller, result: reduced, risk: scenarioRisk(base, reduced) },
    { kind: 'later' as const, date: later, amount, result: laterResult, risk: scenarioRisk(base, laterResult) },
  ] };
}

export function explainSpendingRoom(result: Analysis, useExpected: boolean) {
  const tightest = result.days.reduce<(typeof result.days)[number] | null>(
    (worst, day) => worst === null || day.worst < worst.worst ? day : worst, null);
  const from = result.days[0]?.day, through = result.days.at(-1)?.day;
  const entries = result.entries.filter((item) => from && through && item.date && item.date >= from &&
    item.date <= through && item.status === 'planned' && item.terms.amount !== null && (useExpected ||
      !item.terms.assumed || !isCredit(item.terms.kind)));
  return {
    tightest, through, incomplete: result.available === null || result.missing.length > 0,
    dueOnTightest: entries.filter((item) => item.date === tightest?.day && !isCredit(item.terms.kind) && item.terms.amount),
    includedIncome: entries.filter((item) => isCredit(item.terms.kind) && item.terms.amount),
  };
}
