import {
  addDays, maximumAmount, maximumRules, occurrenceFor, occurrenceId, occurrences, parseDay, spendingCategories,
  type Day, type Ledger, type Rule, type SpendingCategory,
} from './ledger.ts';
import { changeOccurrence } from './ledgerState.ts';

export type StatementChoice = { type: 'new'; name: string } | { type: 'existing'; id: string; included: boolean };

export function linkedStatement(ledger: Ledger, id: string): boolean {
  return ledger.cardPurchases?.some((purchase) => purchase.statement === id) ?? false;
}

export function cardStatements(ledger: Ledger, due: Day) {
  return occurrences(ledger, due).filter((item) => item.status === 'planned' && item.date === due &&
    item.terms.kind === 'debt' && item.terms.amount !== null);
}

export function statementPurchaseTotal(ledger: Ledger, id: string): number {
  return (ledger.cardPurchases ?? []).reduce((sum, purchase) => purchase.statement === id ? sum + purchase.amount : sum, 0);
}

export function recordCardTrial(ledger: Ledger, current: Day, id: string, name: string, statement: StatementChoice,
    includeInUsed: boolean, category?: SpendingCategory): Ledger | null {
  const trial = ledger.trial;
  const label = name.trim();
  if (!trial || trial.method !== 'card' || trial.day !== current || !trial.due || trial.due < current ||
      !parseDay(trial.due) || !parseDay(current) || current < ledger.asOf ||
      !Number.isSafeInteger(trial.amount) || trial.amount <= 0 || trial.amount > maximumAmount ||
      !/^[A-Za-z0-9_-]{1,48}$/.test(id) || !label || label.length > 80 ||
      ledger.cardPurchases?.some((purchase) => purchase.id === id)) return null;
  const used = ledger.card && (includeInUsed ? ledger.card.used : ledger.card.used + trial.amount);
  if (used !== null && used > maximumAmount) return null;

  let base = ledger;
  let statementId: string;
  if (statement.type === 'new') {
    const statementName = statement.name.trim();
    if (!statementName || statementName.length > 80 || ledger.rules.length >= maximumRules ||
        ledger.rules.some((rule) => rule.id === id)) return null;
    const rule: Rule = { id, name: statementName, date: trial.due, kind: 'debt', amount: trial.amount, assumed: false,
      order: null, repeat: 'once', until: null, stopFrom: null, amendments: [] };
    statementId = occurrenceId(id, trial.due);
    base = { ...ledger, rules: [...ledger.rules, rule] };
  } else {
    const item = occurrenceFor(ledger, statement.id);
    if (!item || item.status !== 'planned' || item.date !== trial.due || item.terms.kind !== 'debt' || item.terms.amount === null) return null;
    statementId = item.id;
    if (statement.included) {
      if (statementPurchaseTotal(ledger, item.id) + trial.amount > item.terms.amount) return null;
    } else {
      const amount = item.terms.amount + trial.amount;
      if (amount > maximumAmount) return null;
      base = changeOccurrence(base, item.id, { status: 'planned', date: item.date, terms: { ...item.terms, amount } });
    }
  }
  return { ...base, trial: null, card: ledger.card && used !== null ? { ...ledger.card, used } : null,
    cardPurchases: [...(ledger.cardPurchases ?? []), { id, name: label, date: current, amount: trial.amount,
      statement: statementId, ...(category ? { category } : {}) }] };
}

export function weeklySpending(ledger: Ledger, current: Day) {
  const weekday = new Date(current + 'T00:00:00Z').getUTCDay();
  const from = addDays(current, -((weekday + 6) % 7));
  const through = addDays(from, 6);
  const spent = { food: 0, transport: 0, social: 0 };
  for (const item of Object.values(ledger.changes)) {
    if (item.status === 'posted' && item.date >= from && item.date <= current && item.terms.category &&
        (item.terms.kind === 'essential' || item.terms.kind === 'flexible')) spent[item.terms.category] += item.terms.amount;
  }
  for (const item of ledger.cardPurchases ?? []) {
    if (item.category && item.date >= from && item.date <= current) spent[item.category] += item.amount;
  }
  const categories = spendingCategories.flatMap((category) => {
    const target = ledger.weeklyTargets?.[category];
    return target === undefined ? [] : [{ category, target, used: spent[category], remaining: target - spent[category] }];
  });
  return { from, through, categories };
}
