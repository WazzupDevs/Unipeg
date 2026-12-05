export type Language = 'tr' | 'en' | 'de';
export type Period = 'month' | 'term';
export type EventKind = 'transport' | 'bill' | 'grant' | 'essentials' | 'rent' | 'social';

type Day = `${number}-${number}-${number}`;
export type Entry = { id: string; day: Day; kind: EventKind; amount: number };

export type Preferences = {
  language: Language;
  expense: number;
  delayed: boolean;
  period: Period;
};

export const initial: Preferences = { language: 'tr', expense: 0, delayed: false, period: 'month' };
export const today: Day = '2027-01-01';
export const shortEnd: Day = '2027-01-08';
export const monthEnd: Day = '2027-01-31';
export const termEnd: Day = '2027-03-31';
export const opening = 32_000;

const demo: readonly Entry[] = [
  { id: 'transport', day: '2027-01-03', kind: 'transport', amount: -12_000 },
  { id: 'bill', day: '2027-01-05', kind: 'bill', amount: -15_000 },
  { id: 'grant-1', day: '2027-01-06', kind: 'grant', amount: 40_000 },
  { id: 'food-1', day: '2027-01-08', kind: 'essentials', amount: -18_000 },
  { id: 'rent', day: '2027-02-04', kind: 'rent', amount: -45_000 },
  { id: 'grant-2', day: '2027-02-07', kind: 'grant', amount: 30_000 },
  { id: 'social', day: '2027-02-12', kind: 'social', amount: -8_000 },
  { id: 'food-2', day: '2027-03-02', kind: 'essentials', amount: -11_000 },
  { id: 'grant-3', day: '2027-03-05', kind: 'grant', amount: 25_000 },
  { id: 'food-3', day: '2027-03-25', kind: 'essentials', amount: -11_000 },
];

export function scenarioEntries(delayed: boolean): Entry[] {
  return demo
    .map((entry): Entry => delayed && entry.id === 'grant-1' ? { ...entry, day: '2027-01-09' } : entry)
    .sort((left, right) => left.day.localeCompare(right.day));
}

export function forecast(entries: readonly Entry[], end: Day, expense = 0, startingBalance = opening) {
  // All amounts are integer kuruş. Entries are in chronological order.
  let balance = startingBalance - expense;
  let minimum = { day: today, balance };
  let firstShortfall = balance < 0 ? { day: today, amount: -balance } : null;
  let income = 0;
  let outgoings = expense;
  for (const entry of entries) {
    if (entry.day > end) break;
    balance += entry.amount;
    if (balance < minimum.balance) minimum = { day: entry.day, balance };
    if (balance < 0 && !firstShortfall) firstShortfall = { day: entry.day, amount: -balance };
    income += Math.max(0, entry.amount);
    outgoings += Math.max(0, -entry.amount);
  }
  return { balance, minimum, firstShortfall, safeSpend: Math.max(0, minimum.balance), income, outgoings };
}

export function parseExpense(input: string): number | null {
  const value = input.trim();
  if (value === '') return 0;
  if (!/^\d{1,6}([.,]\d{1,2})?$/.test(value)) return null;
  const [lira, kuruş = '0'] = value.split(/[.,]/);
  return Number(lira) * 100 + Number(kuruş.padEnd(2, '0'));
}

export function restorePreferences(raw: string | null): Preferences {
  if (raw === null) return { ...initial };
  const item: unknown = JSON.parse(raw);
  if (typeof item !== 'object' || item === null) throw new Error('Invalid prototype state');
  const data = item as Partial<Preferences>;
  if (
    (data.language !== 'tr' && data.language !== 'en' && data.language !== 'de') ||
    (data.period !== 'month' && data.period !== 'term') ||
    typeof data.delayed !== 'boolean' || typeof data.expense !== 'number' ||
    !Number.isSafeInteger(data.expense) || data.expense < 0 || data.expense > 99_999_999
  ) throw new Error('Invalid prototype state');
  return { language: data.language, period: data.period, delayed: data.delayed, expense: data.expense };
}
