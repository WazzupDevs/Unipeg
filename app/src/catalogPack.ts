import { directoryCampuses, directoryPlaces, placeKinds, type Place } from './campus.ts';
import { addDays, currencies, maximumAmount, parseDay, type Day } from './ledger.ts';

export const maxCatalogBytes = 128_000;
const maxPackEntries = 150;
const sources: Record<string, readonly string[]> = {
  esentepe: ['sakarya.edu.tr', 'serdivan.bel.tr', 'serdivanavm.com.tr', 'www.serdivanavm.com.tr', 'www.paribucineverse.com'],
  westend: ['www.uni-frankfurt.de', 'www.swffm.de', 'www.mggu.de', 'datadialogue.eu'],
};

export type CatalogPack = {
  schema: 1;
  revision: number;
  issuedOn: Day;
  entries: Place[];
  withdrawn: string[];
};

const id = (value: unknown): value is string => typeof value === 'string' && /^[a-z][a-z0-9-]{0,49}$/.test(value);
const day = (value: unknown): value is Day => typeof value === 'string' && parseDay(value) !== null;
function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function label(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= 80 && !/[\x00-\x1f\x7f]/.test(value);
}
function fixedFields(value: Record<string, unknown>, names: readonly string[]) {
  return Object.keys(value).every((key) => names.includes(key));
}

function validSource(value: unknown, campusId: string) {
  if (typeof value !== 'string' || value.length > 350) return false;
  const host = /^https:\/\/([a-z0-9.-]+)(?:\/[^\s\\\x00-\x1f\x7f]*)?$/.exec(value)?.[1];
  if (!host) return false;
  return sources[campusId]?.includes(host) || (campusId === 'esentepe' && host.endsWith('.sakarya.edu.tr'));
}

function validEntry(value: unknown, issuedOn: Day): value is Place {
  if (!record(value) || !fixedFields(value, ['id', 'campusId', 'title', 'kind', 'area', 'day', 'price', 'currency',
    'observedOn', 'condition', 'source', 'bulletin', 'admission']) || !id(value.id) || !label(value.title) || !label(value.area) ||
    typeof value.campusId !== 'string' || !directoryCampuses.some((campus) => campus.id === value.campusId) ||
    !validSource(value.source, value.campusId) || !placeKinds.some((kind) => kind === value.kind) ||
    !currencies.some((currency) => currency === value.currency) || value.price !== null ||
    value.observedOn !== null || value.condition !== '') return false;
  const { bulletin, admission } = value;
  if (value.kind === 'event') {
    if (!day(value.day) || !record(bulletin) ||
        !fixedFields(bulletin, ['reviewedOn', 'startTime', 'endOn', 'registerBy', 'noRegistration']) ||
        !day(bulletin.reviewedOn) || bulletin.reviewedOn > issuedOn || !day(bulletin.endOn) ||
        bulletin.endOn < value.day || bulletin.endOn > addDays(value.day, 30) ||
        (bulletin.startTime !== undefined && (typeof bulletin.startTime !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(bulletin.startTime))) ||
        (bulletin.registerBy !== undefined && (!day(bulletin.registerBy) || bulletin.registerBy > value.day)) ||
        (bulletin.noRegistration !== undefined && (bulletin.noRegistration !== true || bulletin.registerBy !== undefined))) return false;
  } else if (value.day !== null || bulletin !== undefined) return false;
  return admission === undefined || (record(admission) &&
    fixedFields(admission, ['amount', 'audience', 'observedOn', 'validThrough']) &&
    typeof admission.amount === 'number' && Number.isSafeInteger(admission.amount) && admission.amount >= 0 && admission.amount <= maximumAmount &&
    (admission.audience === 'everyone' || admission.audience === 'campusStudents') &&
    day(admission.observedOn) && admission.observedOn <= issuedOn && day(admission.validThrough) &&
    admission.validThrough >= admission.observedOn && admission.validThrough <= addDays(admission.observedOn, 30) &&
    (!record(bulletin) || (day(bulletin.endOn) && admission.validThrough <= bulletin.endOn)));
}

export function parseCatalogPack(raw: string): CatalogPack | null {
  if (raw.length > maxCatalogBytes) return null;
  let value: unknown;
  try { value = JSON.parse(raw); } catch { return null; }
  if (!record(value) || !fixedFields(value, ['schema', 'revision', 'issuedOn', 'entries', 'withdrawn']) || value.schema !== 1 ||
    typeof value.revision !== 'number' || !Number.isSafeInteger(value.revision) || value.revision <= 0 ||
    !day(value.issuedOn) || !Array.isArray(value.entries) || !Array.isArray(value.withdrawn) ||
    value.entries.length + value.withdrawn.length > maxPackEntries) return null;
  const seen = new Set<string>();
  const bundledCampus = new Map(directoryPlaces.map((place) => [place.id, place.campusId]));
  for (const item of value.entries) {
    if (!validEntry(item, value.issuedOn) || seen.has(item.id) ||
        (bundledCampus.has(item.id) && bundledCampus.get(item.id) !== item.campusId)) return null;
    seen.add(item.id);
  }
  for (const key of value.withdrawn) {
    if (!id(key) || seen.has(key)) return null;
    seen.add(key);
  }
  return value as CatalogPack;
}

export function publicPlaces(pack: CatalogPack | null, privateIds: ReadonlySet<string> = new Set()): Place[] {
  if (!pack) return [...directoryPlaces];
  const rows = new Map(directoryPlaces.map((place) => [place.id, place]));
  for (const place of pack.entries) {
    if (!privateIds.has(place.id)) rows.set(place.id, place);
  }
  const withdrawn = new Set(pack.withdrawn);
  return [...rows.values()].filter((place) => !withdrawn.has(place.id));
}
