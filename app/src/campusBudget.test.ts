import assert from 'node:assert/strict';
import test from 'node:test';
import { directoryPlaces, type Place } from './campus.ts';
import { campusBudgetOptions } from './campusBudget.ts';

const today = '2026-12-06';
const base = { campusId: 'westend', today, currency: 'EUR' as const, limit: 500, transport: 300, extras: 150 } as const;
const museum = directoryPlaces.find((place) => place.id === 'frankfurt-mggu-art-dec26')!;

test('total matching includes entry, transport and extras and excludes unconfirmed discounts', () => {
  const rows = campusBudgetOptions(directoryPlaces, base);
  assert.equal(rows.find((row) => row.place.id === museum.id)?.total, 450);
  assert.equal(rows.find((row) => row.place.id === museum.id)?.status, 'fits');
  assert.equal(rows.find((row) => row.place.id === 'frankfurt-mggu')?.status, 'unknown');
  assert.equal(rows.find((row) => row.place.id === 'westend-goethe-salon-dec26')?.status, 'unknown');
  assert.equal(campusBudgetOptions([museum], { ...base, transport: 400 })[0].status, 'over');
  assert.equal(campusBudgetOptions([museum], { ...base, transport: null })[0].status, 'unknown');
  assert.equal(campusBudgetOptions([museum], { ...base, currency: 'TRY' })[0].status, 'unknown');
});

test('the quote uses the event day for expiring admission and scopes options to seven days', () => {
  const limited: Place = { ...museum, admission: { ...museum.admission!, validThrough: '2026-12-11' } };
  assert.equal(campusBudgetOptions([limited], base)[0].status, 'unknown');
  assert.deepEqual(campusBudgetOptions([museum], { ...base, today: '2026-12-05' }), []);
  assert.equal(campusBudgetOptions([museum], { ...base, limit: 450 })[0].status, 'fits');
});
