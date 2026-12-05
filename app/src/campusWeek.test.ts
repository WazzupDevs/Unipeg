import assert from 'node:assert/strict';
import test from 'node:test';
import { directoryPlaces, emptyCampus, validCampusState, type Place } from './campus.ts';
import { campusCatalog } from './campusCatalogData.ts';
import { discoverable, entryPrice, eventDayAllowed, publicAdmission, registrationClosed, weekEvents } from './campusWeek.ts';
import { parseDay } from './ledger.ts';

const today = '2026-12-06';
function place(id: string): Place {
  const item = campusCatalog.find((entry) => entry.id === id);
  assert.ok(item);
  return item;
}

test('catalogue IDs, source URLs, date windows and fee attribution are complete', () => {
  assert.equal(new Set(directoryPlaces.map((item) => item.id)).size, directoryPlaces.length);
  for (const item of campusCatalog) {
    assert.equal(new URL(item.source!).protocol, 'https:');
    assert.ok(item.title.length <= 80);
    assert.ok(item.area.length <= 80);
    assert.equal(item.price, null);
    assert.equal(item.observedOn, null);
    if (item.bulletin) {
      assert.ok(item.day && parseDay(item.day));
      assert.ok(parseDay(item.bulletin.reviewedOn));
      assert.ok(parseDay(item.bulletin.endOn) && item.bulletin.endOn >= item.day);
      assert.ok(!item.bulletin.startTime || /^([01]\d|2[0-3]):[0-5]\d$/.test(item.bulletin.startTime));
    }
    if (item.admission) {
      assert.ok(parseDay(item.admission.observedOn));
      assert.ok(parseDay(item.admission.validThrough) && item.admission.validThrough >= item.admission.observedOn);
    }
  }
});

test('next seven days are campus scoped, include ongoing multi-day events and exclude expired events', () => {
  const events = weekEvents(directoryPlaces, 'esentepe', today);
  assert.deepEqual(events.map((item) => item.id), ['esentepe-deyisler-dec26', 'esentepe-folk-congress-dec26']);
  const congress = place('esentepe-folk-congress-dec26');
  assert.ok(weekEvents(directoryPlaces, 'esentepe', '2026-12-11').includes(congress));
  assert.equal(discoverable(congress, '2026-12-12'), false);
  assert.equal(discoverable(congress, '2026-12-05'), false);
  assert.equal(eventDayAllowed(congress, '2026-12-11', '2026-12-10'), false);
  assert.equal(eventDayAllowed(congress, '2026-12-11', '2026-12-11'), true);
  assert.equal(eventDayAllowed(congress, today, '2026-12-12'), false);
  assert.deepEqual(weekEvents(directoryPlaces, 'independent-campus', today), []);
});

test('withdrawn or stale tracked events disappear from discovery, but public place records remain', () => {
  const congress = place('esentepe-folk-congress-dec26');
  const future: Place = { ...congress, day: '2027-01-01',
    bulletin: { reviewedOn: today, endOn: '2027-01-02' } };
  const withdrawn: Place = { ...congress, bulletin: { ...congress.bulletin!, withdrawn: true } };
  assert.equal(discoverable(future, '2026-12-28'), false);
  assert.equal(discoverable(withdrawn, today), false);
  assert.equal(discoverable(place('frankfurt-mggu'), '2027-01-01'), true);
});

test('confirmed public free admission, conditional student offers and unknown prices remain distinct', () => {
  const museum = place('frankfurt-mggu'), talk = place('frankfurt-mggu-art-dec26');
  assert.equal(entryPrice(talk, today), 0);
  assert.equal(entryPrice(museum, today), null);
  assert.equal(publicAdmission(museum, today)?.audience, 'campusStudents');
  assert.equal(publicAdmission(museum, '2026-12-21'), null);
  assert.equal(publicAdmission(museum, today, '2026-12-21'), null);
  assert.equal(publicAdmission(talk, '2026-12-13'), null);
  assert.equal(entryPrice(place('esentepe-deyisler-dec26'), today), null);
  assert.equal(registrationClosed(place('westend-goethe-salon-dec26'), today), true);
});

test('private campus entries do not claim published pricing or event status', () => {
  const item = { ...place('frankfurt-mggu-art-dec26'), id: 'custom', source: undefined };
  assert.equal(validCampusState({ ...emptyCampus, places: [item] }), false);
  assert.equal(validCampusState({ ...emptyCampus, places: [{ ...item, admission: undefined, bulletin: undefined }] }), true);
});
