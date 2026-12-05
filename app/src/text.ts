import type { EventKind, Language } from './budget';

const words = {
  tr: {
    today: 'Bugün', plan: 'Plan', settings: 'Ayarlar', sample: 'Örnek defter',
    safe: 'Bugün açık vermeden harcayabileceğin', covered: 'Bu planda açık yok', available: 'Eldeki para',
    through: 'Hesap bitişi', tryExpense: 'Harcama dene', editExpense: 'Harcamayı değiştir',
    upcoming: 'Yaklaşan işlemler', all: 'Planı gör', expected: 'Beklenen gelir', required: 'Planlı ödeme',
    shortfall: 'Ödeme açığı', periodRisk: 'Dönemde ilk açık', scenario: 'Harcama senaryosu',
    month: 'Ocak', term: 'Okul dönemi', monthRange: '1–31 Ocak', termRange: '1 Ocak – 31 Mart',
    cashFlow: 'Bakiye değişimi', finalBalance: 'Dönem sonu bakiye', income: 'Beklenen gelir',
    outgoings: 'Planlanan gider', entries: 'İşlem takvimi', language: 'Uygulama dili', contents: 'Örnek veri',
    delay: 'Burs 9 Ocak’ta gelsin', delayHint: '6 Ocak’taki beklenen girişi üç gün ötele.',
    reset: 'Örnek defteri sıfırla', currency: 'Defter para birimi',
    titleSheet: 'Bir harcama dene', field: 'Harcama tutarı', preview: 'Harcama sonrası kalan pay',
    apply: 'Senaryoyu kaydet', cancel: 'Vazgeç', loading: 'Defter açılıyor…', retry: 'Tekrar dene',
    readError: 'Defter açılamadı. Mevcut kayıt korundu.', saveError: 'Değişiklik kaydedilemedi.',
    invalid: 'Tutarı 50 veya 50,50 şeklinde gir.', assumed: 'Beklenen gelirler girilen tarihlerde gerçekleşirse.',
    simulated: 'Bugünkü senaryo', simulatedNote: 'Gerçek ödeme yapılmaz.',
    transport: 'Ulaşım', bill: 'Fatura', grant: 'Burs', essentials: 'Temel giderler', rent: 'Kira', social: 'Etkinlik',
    deviceOnly: 'Örnek defter bu cihazda saklanır.',
  },
  en: {
    today: 'Today', plan: 'Plan', settings: 'Settings', sample: 'Sample ledger',
    safe: 'Available to spend today', covered: 'Planned payments are covered', available: 'Cash on hand',
    through: 'Calculated through', tryExpense: 'Try an expense', editExpense: 'Edit expense',
    upcoming: 'Upcoming transactions', all: 'View plan', expected: 'Expected income', required: 'Planned payment',
    shortfall: 'Payment shortfall', periodRisk: 'First shortfall this term', scenario: 'Expense scenario',
    month: 'January', term: 'Academic term', monthRange: '1–31 January', termRange: '1 January – 31 March',
    cashFlow: 'Balance changes', finalBalance: 'Closing balance', income: 'Expected income',
    outgoings: 'Planned expenses', entries: 'Transaction schedule', language: 'App language', contents: 'Sample data',
    delay: 'Move grant to 9 January', delayHint: 'Move the expected 6 January payment back three days.',
    reset: 'Reset sample ledger', currency: 'Ledger currency',
    titleSheet: 'Try an expense', field: 'Expense amount', preview: 'Spending room after expense',
    apply: 'Save scenario', cancel: 'Cancel', loading: 'Opening ledger…', retry: 'Try again',
    readError: 'The ledger could not be opened. The existing record was kept.', saveError: 'Changes could not be saved.',
    invalid: 'Enter an amount such as 50 or 50.50.', assumed: 'Assumes expected income arrives on the dates shown.',
    simulated: 'Today’s scenario', simulatedNote: 'No payment is made.',
    transport: 'Transport', bill: 'Bill', grant: 'Grant', essentials: 'Essentials', rent: 'Rent', social: 'Event',
    deviceOnly: 'This sample ledger stays on this device.',
  },
  de: {
    today: 'Heute', plan: 'Plan', settings: 'Einstellungen', sample: 'Beispielbuch',
    safe: 'Heute verfügbar', covered: 'Geplante Zahlungen sind gedeckt', available: 'Aktuelles Guthaben',
    through: 'Berechnet bis', tryExpense: 'Ausgabe testen', editExpense: 'Ausgabe ändern',
    upcoming: 'Anstehende Buchungen', all: 'Plan ansehen', expected: 'Erwartete Einnahme', required: 'Geplante Zahlung',
    shortfall: 'Fehlbetrag', periodRisk: 'Erster Fehlbetrag im Semester', scenario: 'Ausgabeszenario',
    month: 'Januar', term: 'Semester', monthRange: '1.–31. Januar', termRange: '1. Januar – 31. März',
    cashFlow: 'Kontostand im Verlauf', finalBalance: 'Endsaldo', income: 'Erwartete Einnahmen',
    outgoings: 'Geplante Ausgaben', entries: 'Buchungsplan', language: 'App-Sprache', contents: 'Beispieldaten',
    delay: 'Stipendium am 9. Januar', delayHint: 'Den erwarteten Eingang vom 6. Januar um drei Tage verschieben.',
    reset: 'Beispielbuch zurücksetzen', currency: 'Währung des Haushaltsbuchs',
    titleSheet: 'Ausgabe testen', field: 'Betrag der Ausgabe', preview: 'Verfügbar nach der Ausgabe',
    apply: 'Szenario speichern', cancel: 'Abbrechen', loading: 'Haushaltsbuch wird geöffnet…', retry: 'Erneut versuchen',
    readError: 'Das Haushaltsbuch konnte nicht geöffnet werden. Die Daten bleiben erhalten.', saveError: 'Änderung konnte nicht gespeichert werden.',
    invalid: 'Gib einen Betrag wie 50 oder 50,50 ein.', assumed: 'Vorausgesetzt, die Einnahmen gehen wie angegeben ein.',
    simulated: 'Heutiges Szenario', simulatedNote: 'Es erfolgt keine Zahlung.',
    transport: 'Verkehr', bill: 'Rechnung', grant: 'Stipendium', essentials: 'Grundbedarf', rent: 'Miete', social: 'Veranstaltung',
    deviceOnly: 'Dieses Beispielbuch bleibt auf diesem Gerät.',
  },
} satisfies Record<Language, Record<EventKind | string, string>>;

const locale = { tr: 'tr-TR', en: 'en-GB', de: 'de-DE' };
const dates = {
  short: { day: 'numeric', month: 'short', timeZone: 'UTC' },
  full: { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
} as const;
type DateStyle = keyof typeof dates;
type WordKey = keyof typeof words.tr;

const dateFormatters = new Map<string, Intl.DateTimeFormat>();
const formatters = {
  tr: new Intl.NumberFormat(locale.tr, { maximumFractionDigits: 2 }),
  en: new Intl.NumberFormat(locale.en, { maximumFractionDigits: 2 }),
  de: new Intl.NumberFormat(locale.de, { maximumFractionDigits: 2 }),
};

export function t(language: Language, key: WordKey): string {
  return words[language][key];
}

export function figure(language: Language, amount: number): string {
  return formatters[language].format(amount / 100);
}

export function unit(language: Language): string {
  return language === 'tr' ? 'TL' : 'TRY';
}

export function money(language: Language, amount: number): string {
  return `${figure(language, amount)} ${unit(language)}`;
}

export function date(language: Language, value: string, style: DateStyle = 'short'): string {
  const key = `${language}-${style}`;
  let formatter = dateFormatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale[language], dates[style]);
    dateFormatters.set(key, formatter);
  }
  return formatter.format(new Date(`${value}T00:00:00Z`));
}
