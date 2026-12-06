import { visitTotal, type Place } from './campus.ts';
import { discoverable, entryPrice } from './campusWeek.ts';
import { addDays, type Currency, type Day } from './ledger.ts';

export type VisitEstimate = { currency: Currency; transport: number | null; extras: number | null };

export function campusBudgetOptions(places: readonly Place[], set: VisitEstimate & {
  campusId: string | null; today: Day; limit: number;
}) {
  const last = addDays(set.today, 6);
  const candidates = places.filter((item) => item.campusId === set.campusId && discoverable(item, set.today) &&
    (!item.day || item.day <= last));
  return candidates.map((place) => {
    if (place.currency !== set.currency) return { place, status: 'unknown', total: null, reason: 'differentMoney' } as const;
    const day = place.day && place.day > set.today ? place.day : set.today;
    const admission = entryPrice(place, set.today, day);
    if (admission === null) return { place, status: 'unknown', total: null, reason: 'needsAdmission' } as const;
    if (set.transport === null || set.extras === null) return { place, status: 'unknown', total: null, reason: 'needsTravel' } as const;
    const total = visitTotal(admission, set.transport, set.extras);
    if (total === null) return { place, status: 'unknown', total: null, reason: 'moneyInvalid' } as const;
    return { place, status: total <= set.limit ? 'fits' : 'over', total, reason: null } as const;
  }).sort((left, right) =>
    (left.total ?? Number.MAX_SAFE_INTEGER) - (right.total ?? Number.MAX_SAFE_INTEGER) ||
    (left.place.day ?? '').localeCompare(right.place.day ?? '') || left.place.title.localeCompare(right.place.title));
}
