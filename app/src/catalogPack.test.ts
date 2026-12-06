import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { directoryPlaces } from './campus.ts';
import { maxCatalogBytes, parseCatalogPack, publicPlaces } from './catalogPack.ts';

const raw = readFileSync(new URL('../catalog-packs/unipeg-campus-01.json', import.meta.url), 'utf8');
const firstPack = () => {
  const pack = parseCatalogPack(raw);
  assert.ok(pack);
  return pack;
};

test('the release pack adds three source-linked events without mutating the bundled catalogue', () => {
  const pack = firstPack();
  assert.equal(publicPlaces(pack).length, directoryPlaces.length + 3);
  assert.equal(directoryPlaces.some((entry) => entry.id === pack.entries[0].id), false);
});

test('invalid dates, invalid source origins, credential URLs and private fields reject the entire pack', () => {
  const pack = firstPack();
  for (const invalid of [
    { ...pack.entries[0], day: '2026-02-30' },
    { ...pack.entries[0], source: 'http://etkinlik.sakarya.edu.tr/event' },
    { ...pack.entries[0], source: 'https://etkinlik.sakarya.edu.tr@other.example/event' },
    { ...pack.entries[0], source: 'https://etkinlik.sakarya.edu.tr.other.example/event' },
    { ...pack.entries[0], source: 'https://etkinlik.sakarya.edu.tr\\other.example/event' },
    { ...pack.entries[0], price: 0 },
    { ...pack.entries[0], privateBudget: 999 },
    { ...pack.entries[0], bulletin: { ...pack.entries[0].bulletin, registerBy: '2026-12-19' } },
  ]) {
    assert.equal(parseCatalogPack(JSON.stringify({ ...pack, entries: [invalid, ...pack.entries.slice(1)] })), null);
  }
  assert.equal(parseCatalogPack(' '.repeat(maxCatalogBytes + 1)), null);
});

test('withdrawals hide records, and private IDs take precedence over imported records', () => {
  const pack = firstPack();
  const withdrawn = directoryPlaces[0].id;
  const duplicate = pack.entries[0].id;
  const rows = publicPlaces({ ...pack, withdrawn: [withdrawn] }, new Set([duplicate]));
  assert.equal(rows.some((item) => item.id === withdrawn || item.id === duplicate), false);
  assert.equal(parseCatalogPack(JSON.stringify({ ...pack, withdrawn: [duplicate] })), null);
  assert.equal(parseCatalogPack(JSON.stringify({ ...pack, entries: [...pack.entries, pack.entries[0]] })), null);
});
