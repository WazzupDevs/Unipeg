import type { Language } from './budget.ts';

export const currencies = [
  'TRY', 'EUR', 'USD', 'GBP', 'CAD', 'AUD', 'NZD', 'CHF', 'SEK', 'NOK', 'DKK', 'PLN', 'CZK',
  'HUF', 'RON', 'UAH', 'RUB', 'GEL', 'AZN', 'AED', 'SAR', 'QAR', 'KWD', 'BHD', 'OMR', 'JOD',
  'EGP', 'MAD', 'NGN', 'KES', 'ZAR', 'GHS', 'XOF', 'XAF', 'INR', 'PKR', 'BDT', 'CNY', 'HKD',
  'SGD', 'MYR', 'THB', 'IDR', 'PHP', 'VND', 'JPY', 'KRW', 'BRL', 'MXN', 'PEN', 'CLP', 'COP',
] as const;
export type Currency = typeof currencies[number];

export const maximumAmount = 99_999_999;
const withoutFraction: ReadonlySet<Currency> = new Set(['JPY', 'KRW', 'VND', 'CLP', 'XOF', 'XAF']);
const thousandths: ReadonlySet<Currency> = new Set(['KWD', 'BHD', 'OMR', 'JOD']);
const locales = { tr: 'tr-TR', en: 'en-GB', de: 'de-DE' } as const;

export function digits(currency: Currency): number {
  return withoutFraction.has(currency) ? 0 : thousandths.has(currency) ? 3 : 2;
}

export function parseMoney(input: string, currency: Currency, allowNegative = false): number | null | undefined {
  const text = input.trim();
  if (!text) return null;
  const negative = text.startsWith('-');
  if (negative && !allowNegative) return undefined;
  const precision = digits(currency);
  const match = /^(\d+)(?:[.,](\d+))?$/.exec(negative ? text.slice(1) : text);
  if (!match || match[1].length > 8 - precision || (match[2]?.length ?? 0) > precision) return undefined;
  const amount = Number(match[1]) * 10 ** precision + Number((match[2] ?? '').padEnd(precision, '0'));
  return negative && amount > 0 ? -amount : amount;
}

export function moneyInput(amount: number | null | undefined, language: Language, currency: Currency): string {
  if (amount == null) return '';
  return String(amount / 10 ** digits(currency)).replace('.', language === 'en' ? '.' : ',');
}

const formats = new Map<string, Intl.NumberFormat>();

export function moneyNumber(language: Language, amount: number, currency: Currency): string {
  const precision = digits(currency);
  const key = `${language}-${precision}`;
  let format = formats.get(key);
  if (!format) {
    format = new Intl.NumberFormat(locales[language], { maximumFractionDigits: precision });
    formats.set(key, format);
  }
  return format.format(amount / 10 ** precision);
}

export function currencyLabel(language: Language, currency: Currency): string {
  try {
    const name = new Intl.DisplayNames(locales[language], { type: 'currency' }).of(currency);
    return name && name !== currency ? `${currency} · ${name}` : currency;
  } catch {
    return currency;
  }
}
