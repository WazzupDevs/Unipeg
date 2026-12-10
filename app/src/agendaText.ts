import type { Language } from './budget';

const copy = {
  agenda: ['Takvim', 'Calendar', 'Kalender'],
  allVisits: ['Takvime dön', 'Back to calendar', 'Zurück zum Kalender'],
  weekly: ['Önümüzdeki 7 gün', 'Next 7 days', 'Nächste 7 Tage'],
  upcoming: ['Tüm planlar', 'All plans', 'Alle Pläne'],
  history: ['Geçmiş', 'History', 'Verlauf'],
  budget: ['Bütçe planı', 'Budget plan', 'Budgetplan'],
  weekEmpty: ['Bu hafta takviminde etkinlik yok.', 'Your calendar is clear this week.', 'Diese Woche stehen keine Termine im Kalender.'],
  historyEmpty: ['Tamamlanan ve iptal edilen planlar burada görünür.', 'Completed and canceled plans appear here.', 'Hier erscheinen abgeschlossene und abgesagte Pläne.'],
  discover: ['Etkinlik ve mekân keşfet', 'Explore events and places', 'Orte und Veranstaltungen entdecken'],
  planDay: ['Ziyaret tarihi', 'Visit date', 'Besuchsdatum'],
  open: ['Planı aç', 'Open plan', 'Plan öffnen'],
  freeSave: ['Takvime ekle', 'Add to calendar', 'Zum Kalender hinzufügen'],
  free: ['Ücretsiz plan', 'Free outing', 'Kostenloser Besuch'],
  planned: ['Planlandı', 'Scheduled', 'Geplant'],
  completed: ['Tamamlandı', 'Completed', 'Abgeschlossen'],
  canceled: ['İptal edildi', 'Canceled', 'Abgesagt'],
  waiting: ['Ödeme kaydı bekliyor', 'Payment needs checking', 'Zahlung prüfen'],
  actual: ['Gerçekleşen harcama', 'Actual spending', 'Tatsächliche Ausgabe'],
  estimate: ['İlk planlanan tutar', 'Original estimate', 'Ursprünglicher Betrag'],
  statement: ['Kart ekstresine işlendi', 'Added to card statement', 'In Kartenabrechnung erfasst'],
  cash: ['Nakit ödemeyi işle', 'Record cash payment', 'Barzahlung erfassen'],
  card: ['Kart ödemesini işle', 'Record card payment', 'Kartenzahlung erfassen'],
  cardExplain: ['Bugün yapılan alışverişi ekstreye yaz. Bekleyen nakit ödemesi bu işlemle kapanır.', 'Record today’s purchase on a statement. This closes the pending cash payment.', 'Buche den heutigen Einkauf auf eine Kartenabrechnung. Die geplante Barzahlung wird dadurch erledigt.'],
  completeFree: ['Katıldım, tamamla', 'Mark as attended', 'Teilnahme bestätigen'],
  editPayment: ['Ödeme planını düzenle', 'Edit payment plan', 'Zahlungsplan ändern'],
  move: ['Ziyaret tarihini değiştir', 'Move the visit date', 'Besuchsdatum ändern'],
  moveHint: ['Ödeme gününü ayrıca düzenleyebilirsin.', 'The payment date can be edited separately.', 'Das Zahlungsdatum lässt sich separat ändern.'],
  cancel: ['Planı iptal et', 'Cancel plan', 'Plan absagen'],
  keep: ['Vazgeç', 'Keep plan', 'Plan behalten'],
  paidCancelHint: ['Etkinlik iptal edilir, gerçekleşen ödeme defterde kalır.', 'The visit is canceled. The recorded payment stays in your ledger.', 'Der Besuch wird abgesagt. Die erfasste Zahlung bleibt im Haushaltsbuch.'],
  cancelHint: ['İptal edersen planlanan ödeme bütçeden çıkar.', 'Canceling removes the scheduled payment from your budget.', 'Beim Absagen entfällt die geplante Zahlung im Budget.'],
  restore: ['Planı yeniden aç', 'Reopen plan', 'Plan erneut öffnen'],
  share: ['Davet hazırla', 'Prepare invitation', 'Einladung vorbereiten'],
  shareHint: ['Davette yalnız yer adı, tarih ve konum notu var.', 'The invitation includes the place, date and location note.', 'Die Einladung enthält den Ort, das Datum und die Ortsnotiz.'],
  shareAction: ['Daveti paylaş', 'Share invitation', 'Einladung teilen'],
  shareError: ['Paylaşım açılamadı.', 'Sharing could not be opened.', 'Teilen konnte nicht geöffnet werden.'],
  dateInvalid: ['Bugün veya ileride bir tarih gir.', 'Enter today or a later date.', 'Gib heute oder ein späteres Datum ein.'],
  planAgain: ['Bu yeri yeniden planla', 'Plan another visit here', 'Weiteren Besuch planen'],
  allEmpty: ['Takviminde bekleyen plan yok.', 'There are no open plans on your calendar.', 'Im Kalender sind keine offenen Pläne.'],
  firstStart: ['Kampüs çevresini keşfet', 'Explore campus life', 'Campusleben entdecken'],
} as const;

const index = { tr: 0, en: 1, de: 2 };
export function agendaWord(language: Language, key: keyof typeof copy): string {
  return copy[key][index[language]];
}
