# R07 — UX/UI ve kullanıcı deneyimi

- **Durum** — IN_PROGRESS
- **Çalışma tarihi (TSİ)** — 2026-12-03
- **Kararlar** — D02, D03, D05, D07.
- **İnceleme** — Metin kartları ve karşılaştırma protokolü hazır. Öğrenci, cihaz ve bağımsız inceleme açık.

## 1. Yönetici özeti

Önce bugünkü harcama payı ve hesap süresi, sonra aday harcamanın ödeme etkisi görünür. Kullanılabilirlik taslağı durum cümlesiyle, aynı cümlenin uygulanabilir seçeneklerle gösterilmesini karşılaştırıyor. İlk doğru cevap ve finansal anlam yanlışları, etkileşim ve beğeniden ayrı izlenir.

## 2. Araştırmanın kapsamı

İlk karar, açığı açıklama, kısa/uzun ufuk, iade ve borç ifadesi, erişilebilirlik ve hatırlatma. Bu turda ekran metinleri ve değerlendirme taslağı hazırlandı. Gerçek mobil ekran, kullanıcı verisi, prototip ve bildirim gönderimi yok.

## 3. Araştırma soruları

- Kullanıcı hesabın bitişini ve paranın gerçekleşme durumunu ilk bakışta anlayabiliyor mu?
- İlk açığı, 0 TL harcama payını ve bilinmeyen tutarı ayrı açıklayabiliyor mu?
- Seçenek eklenmesi ilk doğru cevabı kolaylaştırıyor mu, yoksa yönlendirme ihtiyacını artırıyor mu?
- Tercih edilmiş bir hatırlatma basit ve kapatılabilir bulunuyor mu?
- Renk, ekran okuyucu, büyütülmüş yazı, farklı yerel biçim ve çevrimdışı kullanım aynı anlayışı koruyor mu?

## 4. Mevcut çözümler

R01’de tarihli defter ve masaüstü Actual Budget gözlemi karşılaştırıldı. İlk sonuçta görülen kurulum yolu kullanıcının gerçek hızı olarak ölçülmedi. [R01 kıyas raporu](R01-repeatable-benchmark.md)

## 5. Bilimsel, teknik veya ticari kaynaklar

R02 S027–S031 davranış bağlamını, S032 bilgi taşıyan rengin görünür bir ikinci işaretle desteklenmesini açıklar. İlgili standart açıklaması gerçek mobil uygunluk kanıtı olarak kullanılmaz. [Kaynak sicili](../evidence/SOURCE_REGISTER.md)

## 6. Doğrulanmış bulgular

Sentetik açık, sıfır ve bilinmeyen durumlarının metin/tarih/tutar karşılıkları R04 defteriyle kontrol edildi. A/B için başlangıç durumu, metin ve kart sırası kâğıt ortamında eşlenebilir. Bu turda öğrenci anlaşılırlığı, mobil davranış ve süre ölçümü yapılmadı. [Ortak ekran kartları ve kıyas](../design/FIRST_DECISION_OPTIONS_AND_TEST.md)

## 7. Alternatif yaklaşımlar

A — Durum cümlesi ve “Planı düzenle”. B — Aynı cümle ve uygulanabilir/koşullu seçenekler. Alternatif olarak kullanıcı seçtiğinde vade ve hedef hatırlatma deneyleri ayrı değerlendirilir.

## 8. Avantajlar ve dezavantajlar

A hızlı taranabilir ancak eylem yükü kullanıcıda kalabilir. B bir sonraki adımı gösterebilir ancak karar ekranını uzatabilir. Bildirim önceki niyeti hatırlatabilir, fazla sayıda veya zamansız bildirim kullanıcıyı yorabilir. Bu farklar ölçüm hipotezidir.

## 9. Maliyet etkileri

Metin kartı kıyası için ücretli ürün veya servis gerekmedi. Uygulama testinde cihaz, ekran okuyucu, çeviri, tarih/sayı biçimleri ve ayarlar ek çalışma gerektirir.

## 10. Teknik ve ticari riskler

Renk dışında anlam işareti olmaması, tarihi gizleyen kısa metin, beklenen paranın kesin gelir gibi okunması ve “akışı tamamladı” metriğinin doğru anlamayı gölgelemesi. K02, K03 ve ilgili kabul kriterleri izlenir.

## 11. Sınır durumları

E03 çevrimdışı, E05 eksik fiyat, E08–E09 beklenen gelir, E12 temel açık, E13 birikim istemeyen, E18 kart ve nakit. Ekran metninde değer ve tarih renk olmadan da anlaşılmalı. [Sınır kaydı](../testing/EDGE_CASE_REGISTER.md)

## 12. Önerilen yaklaşım

[İlk karar protokolünü](../design/FIRST_DECISION_OPTIONS_AND_TEST.md#öğrenciyle-karşılaştırma-protokolü) R01 ile ortak uygula. Aynı başlangıç ve cihaz, eşdeğer kartlar, dengeli sıra ve aynı hesap kontrolü kullan. Yanlış kesinlik ve tercih baskısı ayrı kodlansın.

## 13. Önerinin gerekçeleri

R04 aynı ay kapanışında farklı açık günü oluşabildiğini gösterdi. Bu nedenle katılımcıdan tutar kadar tarih ve koşul da istenir. Kullanıcı metni harcama yasağı veya kesin gelir gibi algılarsa daha kısa bir akışın faydası doğrulanmış sayılmaz.

## 14. Diğer araştırmalarla bağımlılıklar

R03 giriş alanları, R05 uygulanabilir seçenekler, R02 bildirim ve baskı varsayımları, R10/R11 veri ve cihaz sınırları. Sentez, kullanıcı araştırması ile ekran denetiminden sonra yapılır.

## 15. Proje sahibinin karar vermesi gereken konular

İlk ekranda opsiyonların genişliği, içerik ve bildirim kapsamı, ilk kayıt akışının varsayılan yolu. Sahip tarafından onaylanan ilk harcama tutarı önceliği halen geçerli.

## 16. Kabul kriterleri

- [x] Ekran metinleri, yanlış anlamayı sınayan A/B protokolü ve değerlendirme alanları hazır.
- [ ] Aynı koşul ve dönüşümlü sırada öğrenci testi. Doğru ilk cevap, süre ve kritik hata kaydı.
- [ ] Görsel erişilebilirlik, klavye/ekran okuyucu, mobil, yazı büyütme ve çevrimdışı ilk açılış.
- [ ] Bağımsız inceleme ve dil onayı.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Soru süresi, seçenek eklemenin faydası, yanlış kesinlik oranı, algılanan baskı ve bildirim kapatma davranışı açık. Erişilebilirlik ve gerçek cihazlar uygulama/prototip yetkisiyle ayrıca sınanmalı.

## 18. Kaynakça

S032, [kaynak sicili](../evidence/SOURCE_REGISTER.md). [R02 davranış kanıtı](R02-behavioral-economics.md), [R04 hesap taslağı](R04-financial-simulation.md), [R01 görüşme protokolü](R01-student-interview-protocol.md) ve [ortak karar kartları](../design/FIRST_DECISION_OPTIONS_AND_TEST.md).
