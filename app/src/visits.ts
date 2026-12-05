import { addDays, occurrenceFor, occurrenceId, type Day, type Ledger, type Occurrence, type VisitPlan } from './ledger.ts';
import { changeOccurrence, previousPlan } from './ledgerState.ts';

export function visitAgenda(ledger: Ledger) {
  const cardVisits = new Map(ledger.cardPurchases?.flatMap((purchase) =>
    purchase.visitRuleId ? [[purchase.visitRuleId, purchase] as const] : []) ?? []);
  return ledger.rules.flatMap((rule) => {
    if (!rule.visit || !rule.date) return [];
    const entry = occurrenceFor(ledger, occurrenceId(rule.id, rule.date));
    if (!entry) return [];
    const card = cardVisits.get(rule.id);
    const paid = card !== undefined || entry.status === 'posted';
    const status = rule.visit.canceledOn || (entry.status === 'skipped' && !paid) ? 'canceled' :
      rule.visit.attendedOn ? 'completed' : 'scheduled';
    return [{ id: rule.id, name: rule.name, visit: rule.visit, entry, card, paid, status } as const];
  }).sort((left, right) => left.visit.day.localeCompare(right.visit.day) || left.name.localeCompare(right.name));
}

export type AgendaEntry = ReturnType<typeof visitAgenda>[number];
export type AgendaFilter = 'week' | 'upcoming' | 'history';

export function agendaFor(entries: AgendaEntry[], current: Day, range: AgendaFilter) {
  const needsPayment = (item: AgendaEntry) =>
    !item.paid && item.status !== 'canceled' && item.entry.terms.amount !== 0;
  if (range === 'history') return entries.filter((item) => item.status !== 'scheduled').reverse();
  if (range === 'upcoming') return entries.filter((item) => item.status === 'scheduled' || needsPayment(item));
  const last = addDays(current, 6);
  const due = entries.filter((item) => needsPayment(item) && item.entry.date && item.entry.date <= current);
  const dueIds = new Set(due.map((item) => item.id));
  const week = entries.filter((item) => !dueIds.has(item.id) && item.status === 'scheduled' &&
    item.visit.day >= current && item.visit.day <= last);
  return [...due, ...week];
}

function updateVisit(ledger: Ledger, entry: Occurrence, visit: VisitPlan): Ledger {
  return { ...ledger, rules: ledger.rules.map((rule) => rule.id === entry.ruleId ? { ...rule, visit } : rule) };
}

export function closeVisit(ledger: Ledger, entry: Occurrence, action: 'cancel' | 'restore' | 'attend', current: Day): Ledger {
  const visit = entry.visit;
  if (!visit) return ledger;
  const previous = previousPlan(ledger.changes[entry.id]);
  const paid = entry.status === 'posted' || ledger.cardPurchases?.some((purchase) => purchase.visitRuleId === entry.ruleId);
  if (action === 'cancel' && !visit.attendedOn) {
    if (paid) return updateVisit(ledger, entry, { ...visit, canceledOn: current });
    if (entry.status === 'planned') return changeOccurrence(ledger, entry.id, { status: 'skipped', previous });
  }
  if (action === 'restore') {
    if (visit.canceledOn) {
      const { canceledOn, ...restored } = visit;
      return updateVisit(ledger, entry, restored);
    }
    if (!paid && entry.status === 'skipped') return changeOccurrence(ledger, entry.id, previous);
  }
  if (action === 'attend' && !visit.canceledOn && (paid || entry.status === 'planned') && visit.day <= current) {
    return updateVisit(ledger, entry, { ...visit, attendedOn: current });
  }
  return ledger;
}

export function moveVisit(ledger: Ledger, entry: Occurrence, day: Day): Ledger {
  if (!entry.visit || entry.visit.attendedOn || entry.visit.canceledOn || entry.visit.day === day) return ledger;
  return updateVisit(ledger, entry, { ...entry.visit, day });
}

export function finishCardVisit(original: Ledger, converted: Ledger, entry: Occurrence, purchaseId: string): Ledger {
  const latest = occurrenceFor(original, entry.id);
  const purchase = converted.cardPurchases?.find((item) => item.id === purchaseId);
  if (!latest?.visit || latest.visit.canceledOn || latest.status !== 'planned' || !purchase ||
      original.cardPurchases?.some((item) => item.id === purchaseId || item.visitRuleId === latest.ruleId)) return original;
  const previous = previousPlan(original.changes[entry.id]);
  return changeOccurrence({ ...converted, trial: original.trial,
    cardPurchases: converted.cardPurchases?.map((item) => item.id === purchaseId ? { ...item, visitRuleId: entry.ruleId } : item) },
  entry.id, { status: 'skipped', previous });
}

export function invitationDetails(name: string, visit: VisitPlan, formattedDate: string): string {
  return [name, formattedDate, visit.area].filter(Boolean).join('\n');
}
