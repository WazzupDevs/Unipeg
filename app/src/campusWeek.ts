import type { Place } from './campus.ts';
import { addDays, type Day } from './ledger.ts';

export function eventEnd(place: Place): Day | null {
  return place.bulletin?.endOn ?? place.day;
}

export function discoverable(place: Place, today: Day): boolean {
  const end = eventEnd(place);
  const review = place.bulletin?.reviewedOn;
  return !place.bulletin?.withdrawn && (!end || end >= today) && (!review || (review <= today && today <= addDays(review, 21)));
}

export function weekEvents(places: readonly Place[], campusId: string | null, today: Day): Place[] {
  const through = addDays(today, 6);
  return places.filter((item) => item.campusId === campusId && item.kind === 'event' &&
    item.day !== null && item.day <= through && discoverable(item, today))
    .sort((left, right) => (left.day ?? '').localeCompare(right.day ?? '') || left.title.localeCompare(right.title));
}

export function registrationClosed(place: Place, today: Day): boolean {
  return Boolean(place.bulletin?.registerBy && place.bulletin.registerBy < today);
}

export function publicAdmission(place: Place, today: Day, on = today) {
  const admission = place.admission;
  if (!place.source || !discoverable(place, today) || !admission || admission.observedOn > today || admission.validThrough < today || admission.validThrough < on) return null;
  return admission;
}

export function entryPrice(place: Place, today: Day, on = today): number | null {
  if (!place.source) return place.price;
  const offer = publicAdmission(place, today, on);
  return offer?.audience === 'everyone' && !registrationClosed(place, today) ? offer.amount : null;
}

export function eventDayAllowed(place: Place, today: Day, selected: Day): boolean {
  if (!place.bulletin || !place.day) return true;
  return discoverable(place, today) && selected >= today && selected >= place.day && selected <= place.bulletin.endOn;
}
