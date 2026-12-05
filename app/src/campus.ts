import { campusCatalog } from './campusCatalogData.ts';
import { currencies, maximumAmount, parseDay, type Currency, type Day } from './ledger.ts';

export const placeKinds = ['dining', 'cafe', 'market', 'sport', 'event', 'nightlife'] as const;
export type PlaceKind = typeof placeKinds[number];
export type Campus = { id: string; university: string; name: string; city: string; country: string };
export type PersonalPlace = {
  id: string;
  campusId: string | null;
  title: string;
  kind: PlaceKind;
  area: string;
  day: Day | null;
  price: number | null;
  currency: Currency;
  observedOn: Day | null;
  condition: string;
};
export type CatalogBulletin = {
  reviewedOn: Day; endOn: Day; startTime?: string; registerBy?: Day; noRegistration?: true; withdrawn?: true;
};
export type CatalogAdmission = {
  amount: number; audience: 'everyone' | 'campusStudents'; observedOn: Day; validThrough: Day;
};
export type Place = PersonalPlace & { source?: string; bulletin?: CatalogBulletin; admission?: CatalogAdmission };
export type CampusState = { selected: string | null; campuses: Campus[]; places: PersonalPlace[]; favorites: string[] };

export const maxPersonalCampuses = 40;
export const maxPersonalPlaces = 250;
export const emptyCampus: CampusState = { selected: null, campuses: [], places: [], favorites: [] };

export const directoryCampuses: readonly Campus[] = [
  { id: 'esentepe', university: 'Sakarya Üniversitesi', name: 'Esentepe', city: 'Sakarya', country: 'Türkiye' },
  { id: 'westend', university: 'Goethe-Universität Frankfurt', name: 'Campus Westend', city: 'Frankfurt am Main', country: 'Deutschland' },
];

export function campusLocation(campus: Campus): string {
  return [campus.name, campus.city, campus.country].filter(Boolean).join(' · ');
}

const sakarya = { campusId: 'esentepe', area: 'Esentepe', currency: 'TRY', day: null, price: null, observedOn: null, condition: '' } as const;
export const directoryPlaces: readonly Place[] = [
  { ...sakarya, id: 'esentepe-dining', kind: 'dining', title: 'Merkez Öğrenci Yemekhanesi',
    source: 'https://isletmeler.sakarya.edu.tr/tr/icerik/12650/57632/sube-mudurlugu' },
  { ...sakarya, id: 'esentepe-cafeterya', kind: 'cafe', title: 'Kampüs Kafeterya',
    source: 'https://iletisim.sakarya.edu.tr/tr/icerik/20122/103212/yemekhane-ve-kafeteryalar' },
  { ...sakarya, id: 'esentepe-sport', kind: 'sport', title: 'Açık Spor Tesisleri',
    source: 'https://yapi.sakarya.edu.tr/sites/yapi.sakarya.edu.tr/file/Sakarya-Universitesi-Yapi-Isleri-ve-Teknik-Daire-Baskanligi__2_.pdf#page=5' },
  { ...sakarya, id: 'serdivan-kahve-dunyasi', area: 'Serdivan AVM', kind: 'cafe', title: 'Kahve Dünyası',
    source: 'https://www.serdivanavm.com.tr/kafe-listesi' },
  { ...sakarya, id: 'serdivan-cineverse', area: 'Serdivan AVM', kind: 'nightlife', title: 'Paribu Cineverse Serdivan',
    source: 'https://www.paribucineverse.com/sinemalar/serdivan' },
  { ...sakarya, id: 'serdivan-planetaryum', area: 'Arabacıalanı, Serdivan', kind: 'nightlife', title: 'Serdivan Planetaryum',
    source: 'https://serdivan.bel.tr/planetaryum' },
  { ...sakarya, id: 'westend-casino', campusId: 'westend', currency: 'EUR', area: 'Campus Westend',
    kind: 'dining', title: 'Mensa Casino',
    source: 'https://www.swffm.de/essen-trinken/einrichtungen/goethe-universitaet/campus-westend/mensa-casino' },
  ...campusCatalog,
];

export function matchesSearch(query: string, ...fields: string[]): boolean {
  const fold = (value: string) => value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
  const text = fold(fields.join(' '));
  return fold(query).split(/\s+/).every((word) => text.includes(word));
}

export function visitTotal(price: number | null | undefined, transport: number | null | undefined, extras: number | null | undefined): number | null {
  if (price == null || transport === undefined || extras === undefined) return null;
  const amounts = [price, transport ?? 0, extras ?? 0];
  const total = amounts.reduce((sum, amount) => sum + amount, 0);
  return amounts.every((amount) => validPrice(amount)) && total <= maximumAmount ? total : null;
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function validId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,50}$/.test(value);
}

function label(value: unknown, required = false): value is string {
  return typeof value === 'string' && value.length <= 80 && (!required || value.trim().length > 0);
}

function validPrice(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= maximumAmount;
}

function validDay(value: unknown): value is Day {
  return typeof value === 'string' && parseDay(value) !== null;
}

export function validCampusState(value: unknown): value is CampusState {
  if (!record(value) || (value.selected !== null && !validId(value.selected)) ||
      !Array.isArray(value.campuses) || value.campuses.length > maxPersonalCampuses ||
      !Array.isArray(value.places) || value.places.length > maxPersonalPlaces ||
      !Array.isArray(value.favorites) || value.favorites.length > maxPersonalPlaces + 100) return false;
  const campusIds = new Set(directoryCampuses.map((campus) => campus.id));
  for (const campus of value.campuses) {
    if (!record(campus) || !validId(campus.id) || campusIds.has(campus.id) ||
        !label(campus.university, true) || !label(campus.name) || !label(campus.city, true) ||
        !label(campus.country, true)) return false;
    campusIds.add(campus.id);
  }
  const placeIds = new Set(directoryPlaces.map((place) => place.id));
  for (const place of value.places) {
    if (!record(place) || place.source !== undefined || place.bulletin !== undefined || place.admission !== undefined || !validId(place.id) || placeIds.has(place.id) ||
        (place.campusId !== null && !validId(place.campusId)) || !label(place.title, true) ||
        !placeKinds.some((kind) => kind === place.kind) || !label(place.area) || !label(place.condition) ||
        !(place.day === null || (place.kind === 'event' && validDay(place.day))) ||
        (place.price !== null && !validPrice(place.price)) || !currencies.some((currency) => currency === place.currency) ||
        !(place.price === null ? place.observedOn === null : validDay(place.observedOn))) return false;
    placeIds.add(place.id);
  }
  return value.favorites.every(validId) && new Set(value.favorites).size === value.favorites.length;
}
