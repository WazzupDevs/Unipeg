import {
  currencies, includesOccurrence, kinds, maximumAmount, maximumPlans, maximumRules, occurrenceFor, parseDay, repeats, spendingCategories, validVisitPlan,
  type Day, type Ledger, type OccurrenceChange, type PlanOverride, type Rule, type Terms,
} from './ledger.ts';

import { validCampusState, type CampusState } from './campus.ts';

type UndoEntry = { previous: Ledger; restoreTrial: boolean };
export type Workspace = { version: 1; active: string | null; ledgers: Ledger[]; undo?: Record<string, UndoEntry>; campus?: CampusState };
export const emptyWorkspace: Workspace = { version: 1, active: null, ledgers: [] };

export function replaceLedger(workspace: Workspace, ledger: Ledger): Workspace {
  const existing = workspace.ledgers.find((item) => item.id === ledger.id);
  if (!existing) return { ...workspace, active: ledger.id, ledgers: [...workspace.ledgers, ledger] };
  const trialChanged = JSON.stringify(existing.trial) !== JSON.stringify(ledger.trial);
  const keys = new Set([...Object.keys(existing), ...Object.keys(ledger)] as (keyof Ledger)[]);
  const financialChanged = [...keys].some((key) =>
    key !== 'trial' && !Object.is(existing[key], ledger[key]) && JSON.stringify(existing[key]) !== JSON.stringify(ledger[key]));
  let undo = { ...workspace.undo };
  if (financialChanged) undo = { ...undo, [ledger.id]: { previous: existing, restoreTrial: trialChanged } };
  else if (trialChanged && Object.hasOwn(undo, ledger.id) && undo[ledger.id].restoreTrial) {
    undo = { ...undo, [ledger.id]: { ...undo[ledger.id], restoreTrial: false } };
  }
  return { ...workspace, active: ledger.id, undo, ledgers: workspace.ledgers.map((item) => item.id === ledger.id ? ledger : item) };
}

export function undoLedger(workspace: Workspace, ledgerId: string): Workspace {
  if (!workspace.undo || !Object.hasOwn(workspace.undo, ledgerId)) return workspace;
  const entry = workspace.undo[ledgerId];
  const undo = { ...workspace.undo };
  delete undo[ledgerId];
  return { ...workspace, undo, ledgers: workspace.ledgers.map((item) =>
    item.id === ledgerId ? { ...entry.previous, trial: entry.restoreTrial ? entry.previous.trial : item.trial } : item) };
}

export function removeLedger(workspace: Workspace, ledgerId: string): Workspace {
  const undo = { ...workspace.undo };
  delete undo[ledgerId];
  return { ...workspace, active: workspace.active === ledgerId ? null : workspace.active, undo,
    ledgers: workspace.ledgers.filter((item) => item.id !== ledgerId) };
}

export function previousPlan(change: OccurrenceChange | undefined): PlanOverride | undefined {
  if (!change) return undefined;
  return change.status === 'planned' ? change : change.previous;
}

export function changeOccurrence(ledger: Ledger, id: string, change: OccurrenceChange | undefined): Ledger {
  const changes = { ...ledger.changes };
  if (change) changes[id] = change;
  else delete changes[id];
  return { ...ledger, changes };
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function id(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,50}$/.test(value);
}

function name(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= 80;
}

function day(value: unknown): value is Day {
  return typeof value === 'string' && parseDay(value) !== null;
}

function integer(value: unknown, min: number, max: number): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= min && value <= max;
}

function terms(value: unknown): value is Terms {
  return record(value) && name(value.name) && kinds.some((item) => item === value.kind) &&
    (value.amount === null || integer(value.amount, 0, maximumAmount)) && typeof value.assumed === 'boolean' &&
    (value.order === null || integer(value.order, 1, 99)) &&
    (value.category === undefined || ((value.kind === 'essential' || value.kind === 'flexible') && spendingCategories.some((category) => category === value.category)));
}

function rule(value: unknown, asOf: Day): value is Rule {
  if (!record(value) || !id(value.id) || !repeats.some((item) => item === value.repeat) ||
      !(value.date === null || (day(value.date) && value.date >= asOf)) ||
      (value.repeat !== 'once' && !day(value.date)) ||
      !(value.until === null || (day(value.date) && day(value.until) && value.until >= value.date)) ||
      !Array.isArray(value.amendments) || !terms(value)) return false;
  const candidate = value as Rule;
  if (candidate.visit !== undefined && (candidate.repeat !== 'once' || !candidate.date || candidate.kind !== 'flexible' ||
      !validVisitPlan(candidate.visit, candidate.amount) || candidate.visit.day < asOf)) return false;
  if (candidate.stopFrom !== null && (!day(candidate.stopFrom) || candidate.repeat === 'once' ||
    !includesOccurrence(candidate, candidate.stopFrom))) return false;
  let previous = '';
  for (const item of candidate.amendments) {
    if (!record(item) || !day(item.from) || item.from <= previous || !includesOccurrence(candidate, item.from) || !terms(item.terms)) return false;
    previous = item.from;
  }
  return true;
}

function planOverride(value: unknown): boolean {
  return record(value) && value.status === 'planned' && (value.date === null || day(value.date)) && terms(value.terms);
}

function validChange(value: unknown): boolean {
  if (!record(value)) return false;
  if (value.status === 'planned') return planOverride(value);
  if (value.previous !== undefined && !planOverride(value.previous)) return false;
  if (value.status === 'skipped') return true;
  return value.status === 'posted' && day(value.date) && typeof value.included === 'boolean' &&
    terms(value.terms) && value.terms.amount !== null;
}

function ledger(value: unknown): value is Ledger {
  if (!record(value) || !id(value.id) || !name(value.name) ||
      !currencies.some((item) => item === value.currency) || !day(value.asOf) ||
      !(value.opening === null || integer(value.opening, -maximumAmount, maximumAmount)) ||
      !(value.shortEnd === null || (day(value.shortEnd) && value.shortEnd >= value.asOf)) ||
      !(value.termEnd === null || (day(value.termEnd) && value.termEnd >= value.asOf)) ||
      !(value.riskLimit === null || integer(value.riskLimit, 0, maximumAmount)) ||
      !Array.isArray(value.rules) || value.rules.length > maximumRules || !record(value.changes)) return false;

  const asOf = value.asOf;
  const rules = new Map<string, Rule>();
  for (const item of value.rules) {
    if (!rule(item, asOf) || rules.has(item.id)) return false;
    rules.set(item.id, item);
  }
  for (const [key, change] of Object.entries(value.changes)) {
    const [ruleId, slot, extra] = key.split('@');
    const parent = rules.get(ruleId);
    if (!parent || !slot || extra !== undefined || !validChange(change)) return false;
    if (parent.visit && record(change)) {
      const planned = change.status === 'planned' ? change : change.previous;
      if (planned !== undefined && !(record(planned) && day(planned.date) &&
            record(planned.terms) && planned.terms.kind === 'flexible' && planned.terms.amount !== null)) return false;
      if (change.status === 'posted' && !(record(change.terms) && change.terms.kind === 'flexible')) return false;
    }
    if (slot === 'unscheduled' ? !includesOccurrence(parent, null) : !day(slot) || !includesOccurrence(parent, slot)) return false;
  }
  const { savings, card, trial } = value;
  if (savings !== null && !(record(savings) && integer(savings.amount, 1, maximumAmount) && day(savings.until) && savings.until >= asOf)) return false;
  if (card !== null && !(record(card) && integer(card.limit, 0, maximumAmount) && integer(card.used, 0, maximumAmount))) return false;
  if (trial !== null && !(record(trial) && day(trial.day) && trial.day >= asOf && integer(trial.amount, 1, maximumAmount) &&
    ((trial.method === 'cash' && trial.due === null) || (trial.method === 'card' && day(trial.due) && trial.due >= trial.day)))) return false;
  if (value.weeklyTargets !== undefined && (!record(value.weeklyTargets) || Object.entries(value.weeklyTargets).some(([key, amount]) =>
    !spendingCategories.some((category) => category === key) || !integer(amount, 0, maximumAmount)))) return false;
  if (value.cardPurchases !== undefined) {
    if (!Array.isArray(value.cardPurchases)) return false;
    const purchases = new Set<string>();
    const paidVisits = new Set<string>();
    for (const purchase of value.cardPurchases) {
      if (!record(purchase) || !id(purchase.id) || purchases.has(purchase.id) || !name(purchase.name) || !day(purchase.date) ||
          purchase.date < asOf || !integer(purchase.amount, 1, maximumAmount) || typeof purchase.statement !== 'string' ||
          (purchase.category !== undefined && !spendingCategories.some((category) => category === purchase.category))) return false;
      const statement = occurrenceFor(value as Ledger, purchase.statement);
      if (!statement || statement.status === 'skipped' || statement.terms.kind !== 'debt') return false;
      if (purchase.visitRuleId !== undefined) {
        if (!id(purchase.visitRuleId) || paidVisits.has(purchase.visitRuleId)) return false;
        const agendaRule = rules.get(purchase.visitRuleId);
        if (!agendaRule?.visit || !agendaRule.date ||
            occurrenceFor(value as Ledger, `${agendaRule.id}@${agendaRule.date}`)?.status !== 'skipped') return false;
        paidVisits.add(purchase.visitRuleId);
      }
      purchases.add(purchase.id);
    }
  }
  return true;
}

export function restoreWorkspace(raw: string | null): Workspace {
  if (raw === null) return { ...emptyWorkspace, ledgers: [] };
  const data: unknown = JSON.parse(raw);
  if (!record(data) || data.version !== 1 || !Array.isArray(data.ledgers) || data.ledgers.length > maximumPlans ||
      !(data.active === null || data.active === 'demo' || id(data.active))) throw new Error('Invalid ledger workspace');
  const plans = new Set<string>();
  for (const item of data.ledgers) {
    if (!ledger(item) || item.id === 'demo' || plans.has(item.id)) throw new Error('Invalid ledger');
    plans.add(item.id);
  }
  if (data.active && data.active !== 'demo' && !plans.has(data.active)) throw new Error('Unknown active ledger');
  if (data.campus !== undefined && !validCampusState(data.campus)) throw new Error('Invalid campus workspace');
  if (data.undo !== undefined) {
    if (!record(data.undo)) throw new Error('Invalid undo history');
    for (const [key, snapshot] of Object.entries(data.undo)) {
      if (!plans.has(key) || !record(snapshot) || typeof snapshot.restoreTrial !== 'boolean' ||
          !ledger(snapshot.previous) || snapshot.previous.id !== key) throw new Error('Invalid undo snapshot');
    }
  }
  return data as Workspace;
}
