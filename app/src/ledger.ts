import { type Currency, maximumAmount } from './money.ts';

export { currencies, maximumAmount, type Currency } from './money.ts';
export type Day = `${number}-${number}-${number}`;
export type Kind = 'income' | 'essential' | 'flexible' | 'debt' | 'refund';
export type Repeat = 'once' | 'weekly' | 'monthly' | 'annual';
export type Period = 'short' | 'month' | 'term' | 'year';

export const kinds = ['income', 'essential', 'flexible', 'debt', 'refund'] as const;
export const repeats = ['once', 'weekly', 'monthly', 'annual'] as const;
export const periods = ['short', 'month', 'term', 'year'] as const;
export const spendingCategories = ['food', 'transport', 'social'] as const;
export type SpendingCategory = typeof spendingCategories[number];
export const maximumRules = 200;
export const maximumPlans = 12;
const millisecondsPerDay = 86_400_000;

export type Terms = {
  name: string;
  kind: Kind;
  amount: number | null;
  assumed: boolean;
  order: number | null;
  category?: SpendingCategory;
};

export type VisitPlan = { placeId: string; area: string; day: Day; entry: number; transport: number; extras: number; attendedOn?: Day; canceledOn?: Day };

export function validVisitPlan(candidate: unknown, amount: number | null): candidate is VisitPlan {
  if (typeof candidate !== 'object' || !candidate || Array.isArray(candidate)) return false;
  const visit = candidate as Partial<VisitPlan>;
  const costs = [visit.entry, visit.transport, visit.extras];
  return typeof visit.placeId === 'string' && /^[a-zA-Z0-9_-]{1,50}$/.test(visit.placeId) &&
    typeof visit.area === 'string' && visit.area.length <= 80 && typeof visit.day === 'string' && parseDay(visit.day) !== null &&
    (visit.attendedOn === undefined || (typeof visit.attendedOn === 'string' && parseDay(visit.attendedOn) !== null && visit.attendedOn >= visit.day)) &&
    (visit.canceledOn === undefined || (visit.attendedOn === undefined && typeof visit.canceledOn === 'string' && parseDay(visit.canceledOn) !== null)) &&
    costs.every((cost) => typeof cost === 'number' && Number.isSafeInteger(cost) && cost >= 0 && cost <= maximumAmount) &&
    costs.reduce<number>((sum, cost) => sum + (cost ?? 0), 0) === amount;
}

export type Amendment = { from: Day; terms: Terms };
export type Rule = Terms & {
  id: string;
  date: Day | null;
  repeat: Repeat;
  until: Day | null;
  stopFrom: Day | null;
  amendments: Amendment[];
  visit?: VisitPlan;
};

export type PlanOverride = { status: 'planned'; date: Day | null; terms: Terms };
export type OccurrenceChange =
  | PlanOverride
  | { status: 'skipped'; previous?: PlanOverride }
  | { status: 'posted'; date: Day; terms: Terms & { amount: number }; included: boolean; previous?: PlanOverride };

export type Occurrence = {
  id: string;
  ruleId: string;
  original: Day | null;
  date: Day | null;
  terms: Terms;
  status: OccurrenceChange['status'];
  included: boolean;
  visit?: VisitPlan;
};
export type Savings = { amount: number; until: Day };
export type Card = { limit: number; used: number };
export type CardPurchase = { id: string; name: string; date: Day; amount: number; statement: string; category?: SpendingCategory; visitRuleId?: string };
export type Trial = { amount: number; method: 'cash' | 'card'; due: Day | null; day: Day };
export type Ledger = {
  id: string;
  name: string;
  currency: Currency;
  asOf: Day;
  opening: number | null;
  shortEnd: Day | null;
  termEnd: Day | null;
  rules: Rule[];
  changes: Record<string, OccurrenceChange>;
  savings: Savings | null;
  riskLimit: number | null;
  card: Card | null;
  cardPurchases?: CardPurchase[];
  weeklyTargets?: Partial<Record<SpendingCategory, number>>;
  trial: Trial | null;
};

export function parseDay(value: string): Day | null {
  if (!/^20\d\d-\d\d-\d\d$/.test(value)) return null;
  const instant = new Date(value + 'T00:00:00Z');
  return Number.isNaN(instant.valueOf()) || instant.toISOString().slice(0, 10) !== value ? null : value as Day;
}

function fromDate(date: Date): Day {
  return date.toISOString().slice(0, 10) as Day;
}

export function localDay(date = new Date()): Day {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}` as Day;
}

function epoch(day: Day): number {
  return Date.parse(day + 'T00:00:00Z');
}

export function addDays(day: Day, count: number): Day {
  return fromDate(new Date(epoch(day) + count * millisecondsPerDay));
}

function addMonths(day: Day, count: number): Day {
  const start = new Date(epoch(day));
  const desired = start.getUTCDate();
  start.setUTCDate(1);
  start.setUTCMonth(start.getUTCMonth() + count);
  const last = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
  start.setUTCDate(Math.min(desired, last));
  return fromDate(start);
}

function dayCount(first: Day, last: Day): number {
  return (epoch(last) - epoch(first)) / millisecondsPerDay + 1;
}

export function monthEnd(day: Day): Day {
  return addDays(addMonths(`${day.slice(0, 7)}-01` as Day, 1), -1);
}

export function yearEnd(day: Day): Day {
  // February 29 through February 28 is a complete twelve-month window.
  const next = addMonths(day, 12);
  return next.slice(-2) === day.slice(-2) ? addDays(next, -1) : next;
}

export function newLedger(id: string, name: string, currency: Currency, asOf: Day): Ledger {
  return { id, name, currency, asOf, opening: null, shortEnd: null, termEnd: null, rules: [], changes: {},
    savings: null, riskLimit: null, card: null, trial: null };
}

export function occurrenceId(ruleId: string, original: Day | null): string {
  return `${ruleId}@${original ?? 'unscheduled'}`;
}

function occurrenceDate(rule: Rule, index: number): Day | null {
  if (!rule.date) return null;
  switch (rule.repeat) {
    case 'once': return index === 0 ? rule.date : null;
    case 'weekly': return addDays(rule.date, 7 * index);
    case 'monthly': return addMonths(rule.date, index);
    case 'annual': return addMonths(rule.date, index * 12);
  }
}

export function includesOccurrence(rule: Rule, day: Day | null): boolean {
  if (day === null || rule.date === null) return day === rule.date && rule.repeat === 'once';
  if (day < rule.date || (rule.until && day > rule.until)) return false;
  if (rule.repeat === 'once') return day === rule.date;
  if (rule.repeat === 'weekly') return (dayCount(rule.date, day) - 1) % 7 === 0;
  const months = (Number(day.slice(0, 4)) - Number(rule.date.slice(0, 4))) * 12 +
    Number(day.slice(5, 7)) - Number(rule.date.slice(5, 7));
  return (rule.repeat === 'monthly' || months % 12 === 0) && addMonths(rule.date, months) === day;
}

function termsAt(rule: Rule, original: Day | null): Terms {
  let terms: Terms = rule;
  if (original) {
    for (const item of rule.amendments) {
      if (item.from > original) break;
      terms = item.terms;
    }
  }
  const { name, kind, amount, assumed, order, category } = terms;
  return { name, kind, amount, assumed, order, ...(category ? { category } : {}) };
}

function resolve(rule: Rule, original: Day | null, change: OccurrenceChange | undefined): Occurrence {
  const meta = { id: occurrenceId(rule.id, original), ruleId: rule.id, original, ...(rule.visit ? { visit: rule.visit } : {}) };
  if (change?.status === 'posted') {
    return { ...meta, date: change.date, terms: change.terms, status: 'posted', included: change.included };
  }
  if (change?.status === 'planned') {
    return { ...meta, date: change.date, terms: change.terms, status: 'planned', included: false };
  }
  return { ...meta, date: original, terms: termsAt(rule, original), status: change?.status ?? 'planned', included: false };
}

export function occurrenceFor(ledger: Ledger, key: string): Occurrence | null {
  const [ruleId, slot, extra] = key.split('@');
  const rule = ledger.rules.find((item) => item.id === ruleId);
  if (!rule || !slot || extra !== undefined) return null;
  const original = slot === 'unscheduled' ? null : parseDay(slot);
  if ((!original && slot !== 'unscheduled') || !includesOccurrence(rule, original)) return null;
  const change = ledger.changes[key];
  if (original && rule.stopFrom && original >= rule.stopFrom && change?.status !== 'posted') return null;
  return resolve(rule, original, change);
}

export function occurrences(ledger: Ledger, end: Day): Occurrence[] {
  const result = new Map<string, Occurrence>();
  const ruleById = new Map(ledger.rules.map((rule) => [rule.id, rule]));
  for (const rule of ledger.rules) {
    // Schedules begin at the balance snapshot. An explicit exception can move an event.
    for (let index = 0; ; index++) {
      const original = occurrenceDate(rule, index);
      if (original === null && index > 0) break;
      if (original && (original > end || (rule.until && original > rule.until) ||
        (rule.stopFrom && original >= rule.stopFrom))) break;
      const id = occurrenceId(rule.id, original);
      result.set(id, resolve(rule, original, ledger.changes[id]));
      if (!original) break;
    }
  }
  // A later slot can have been moved or posted before the selected horizon.
  for (const [id, change] of Object.entries(ledger.changes)) {
    if (result.has(id) || change.status === 'skipped' || (change.date && change.date > end)) continue;
    const [ruleId, slot] = id.split('@');
    const rule = ruleById.get(ruleId);
    if (rule?.stopFrom && slot >= rule.stopFrom && change.status !== 'posted') continue;
    if (rule) result.set(id, resolve(rule, slot === 'unscheduled' ? null : slot as Day, change));
  }
  return Array.from(result.values()).sort((left, right) => (left.date ?? '').localeCompare(right.date ?? '') ||
    (left.terms.order ?? Infinity) - (right.terms.order ?? Infinity) || left.id.localeCompare(right.id));
}

export function forecastDay(ledger: Ledger, current: Day): Day {
  return current < ledger.asOf ? ledger.asOf : current;
}

export function horizon(ledger: Ledger, current: Day, period: Period): Day | null {
  switch (period) {
    case 'month': return monthEnd(current);
    case 'term': return ledger.termEnd && ledger.termEnd >= current ? ledger.termEnd : null;
    case 'year': return yearEnd(current);
    case 'short': {
      if (ledger.shortEnd && ledger.shortEnd >= current) return ledger.shortEnd;
      const next = occurrences(ledger, yearEnd(current)).find((item) => item.status === 'planned' &&
        item.date && item.date >= current && isCredit(item.terms.kind) && item.terms.kind !== 'refund');
      return next?.date ?? monthEnd(current);
    }
  }
}

export function isCredit(kind: Kind): boolean {
  return kind === 'income' || kind === 'refund';
}

function signed(terms: Terms & { amount: number }): number {
  return isCredit(terms.kind) ? terms.amount : -terms.amount;
}

type Movement = { amount: number; order: number | null };
type DayBounds = { worst: number; best: number; closing: number };

export function dayBounds(open: number, movements: Movement[]): DayBounds {
  const groups = new Map<number, { debit: number; credit: number }>();
  let freeDebit = 0, freeCredit = 0;
  for (const { amount, order } of movements) {
    if (order === null) {
      if (amount < 0) freeDebit += amount; else freeCredit += amount;
    } else {
      const group = groups.get(order) ?? { debit: 0, credit: 0 };
      if (amount < 0) group.debit += amount; else group.credit += amount;
      groups.set(order, group);
    }
  }
  // Unranked payments can fall before every ranked event; unranked receipts can
  // fall after them. Reversing those placements gives the best possible minimum.
  let pessimistic = open + freeDebit, optimistic = open + freeCredit;
  let worst = Math.min(open, pessimistic), best = open;
  for (const rank of [...groups.keys()].sort((a, b) => a - b)) {
    const { debit, credit } = groups.get(rank)!;
    worst = Math.min(worst, pessimistic + debit);
    pessimistic += debit + credit;
    optimistic += credit + debit;
    best = Math.min(best, optimistic);
  }
  const closing = pessimistic + freeCredit;
  return { worst: Math.min(worst, closing), best: Math.min(best, closing), closing };
}

type Gap = { day: Day; amount: number };
export type Daily = DayBounds & { day: Day; opening: number; reserved: number };
export type Analysis = {
  available: number | null;
  closing: number | null;
  firstPossible: Gap | null;
  firstCertain: Gap | null;
  largest: Gap | null;
  safe: number | null;
  covered: boolean;
  missing: { id: string; name: string; reason: 'date' | 'amount' | 'overdue' }[];
  expected: number;
  income: number;
  outgoings: number;
  reserved: number;
  days: Daily[];
  entries: Occurrence[];
};

type Options = { useExpected?: boolean; keepFlexible?: boolean; savings?: boolean; trial?: Trial | null;
  datedExpense?: { day: Day; amount: number } };

export function remainingCard(ledger: Ledger): number | null {
  if (!ledger.card) return null;
  return Math.max(0, ledger.card.limit - ledger.card.used);
}

function savingForDay(goal: Savings, first: Day, day: Day): number {
  if (day > goal.until) return 0;
  const duration = dayCount(first, goal.until);
  const elapsed = dayCount(first, day);
  return Math.floor(goal.amount * elapsed / duration) - Math.floor(goal.amount * (elapsed - 1) / duration);
}

export function analyze(ledger: Ledger, current: Day, end: Day, options: Options = {}): Analysis {
  const entries = occurrences(ledger, end);
  const missing: Analysis['missing'] = [];
  const schedule = new Map<Day, Movement[]>();
  let available = ledger.opening, income = 0, outgoings = 0, expected = 0, reserved = 0;
  const trial = options.trial === undefined ? ledger.trial : options.trial;
  const activeTrial = trial?.day === current ? trial : null;

  function enqueue(day: Day, amount: number, order: number | null) {
    const events = schedule.get(day) ?? [];
    events.push({ amount, order });
    schedule.set(day, events);
  }
  for (const entry of entries) {
    const { date, status, terms } = entry;
    if (status === 'skipped' || (date && date > end)) continue;
    if (status === 'posted') {
      if (date && date <= current && !entry.included && terms.amount !== null && available !== null) {
        available += signed({ ...terms, amount: terms.amount });
      }
      continue;
    }
    if (entry.visit && (terms.amount === 0 || entry.visit.canceledOn)) continue;
    if (options.keepFlexible === false && terms.kind === 'flexible') continue;
    if (options.useExpected === false && terms.assumed && isCredit(terms.kind)) continue;
    const reason = !date ? 'date' : date < current ? 'overdue' : terms.amount === null ? 'amount' : null;
    if (reason) {
      missing.push({ id: entry.id, name: terms.name, reason });
      continue;
    }
    if (date && terms.amount !== null) {
      const amount = signed({ ...terms, amount: terms.amount });
      enqueue(date, amount, terms.order);
      if (amount > 0) {
        income += amount;
        if (terms.assumed) expected += amount;
      } else outgoings -= amount;
    }
  }

  if (activeTrial?.method === 'card' && activeTrial.due && activeTrial.due >= current && activeTrial.due <= end) {
    enqueue(activeTrial.due, -activeTrial.amount, null);
    outgoings += activeTrial.amount;
  }
  if (options.datedExpense && options.datedExpense.day >= current && options.datedExpense.day <= end) {
    enqueue(options.datedExpense.day, -options.datedExpense.amount, null);
    outgoings += options.datedExpense.amount;
  }
  const immediate = activeTrial?.method === 'cash' ? activeTrial.amount : 0;
  outgoings += immediate;

  const days: Daily[] = [];
  let firstPossible: Gap | null = null, firstCertain: Gap | null = null, largest: Gap | null = null;
  let closing = available === null ? null : available - immediate;
  let minimum = closing;
  if (closing !== null) {
    for (let day = current; day <= end; day = addDays(day, 1)) {
      const saving = options.savings !== false && ledger.savings ? savingForDay(ledger.savings, current, day) : 0;
      const opening: number = closing - saving;
      const bounds = dayBounds(opening, schedule.get(day) ?? []);
      closing = bounds.closing;
      reserved += saving;
      days.push({ day, ...bounds, opening, reserved: saving });
      if (bounds.worst < 0) {
        firstPossible ??= { day, amount: -bounds.worst };
        if (!largest || bounds.worst < -largest.amount) largest = { day, amount: -bounds.worst };
      }
      if (bounds.best < 0) firstCertain ??= { day, amount: -bounds.best };
      minimum = Math.min(minimum ?? 0, bounds.worst);
    }
  }
  return {
    available, closing, firstPossible, firstCertain, largest, covered: minimum !== null && minimum >= 0 && !missing.length,
    safe: minimum === null || missing.length || minimum < 0 ? null : minimum,
    missing, expected, income, outgoings, reserved, days, entries,
  };
}

export function dailyRoom(result: Analysis) {
  let minimum = Infinity;
  return result.days.map(({ day, worst, reserved }) => ({ day, worst, reserved })).reverse().map((item) => {
    minimum = Math.min(minimum, item.worst);
    return { day: item.day, reserved: item.reserved, amount: result.missing.length || minimum < 0 ? null : minimum };
  }).reverse();
}

export function scenarioRisk(baseline: Analysis, scenario: Analysis) {
  const beforeByDay = new Map(baseline.days.map((day) => [day.day, Math.max(0, -day.worst)]));
  const worsened = scenario.days.filter((day) => {
    const before = beforeByDay.get(day.day);
    return before !== undefined && -day.worst > before;
  });
  const affected = worsened[0];
  if (!affected) return null;
  const { day, worst } = affected;
  const affectedDays = new Set(worsened.map((item) => item.day));
  const debits = scenario.entries.filter((item) => item.date && affectedDays.has(item.date) &&
    item.status === 'planned' && !isCredit(item.terms.kind) && item.terms.amount !== null && item.terms.amount > 0);
  const paymentDay = debits[0]?.date ?? null;
  return { day, before: beforeByDay.get(day)!, after: -worst, paymentDay, payments: debits.filter((item) => item.date === paymentDay) };
}

export function monthlyGaps(result: Analysis) {
  const months = new Map<string, { month: string; peak: number; closing: number; extra: number }>();
  let moneyNeededSoFar = 0;
  for (const day of result.days) {
    const month = day.day.slice(0, 7);
    const metric = months.get(month) ?? { month, peak: 0, closing: 0, extra: 0 };
    metric.peak = Math.max(metric.peak, -day.worst);
    metric.closing = day.closing;
    if (-day.worst > moneyNeededSoFar) {
      metric.extra += -day.worst - moneyNeededSoFar;
      moneyNeededSoFar = -day.worst;
    }
    months.set(month, metric);
  }
  return Array.from(months.values());
}
