# R08 — Sosyal yaşam ve topluluk sistemi

- **Durum** — IN_PROGRESS
- **Tarih (TSİ)** — 2026-12-03
- **Kararlar** — D08, D09, D10. R02 ve R10 sentezi açık.

## 1. Yönetici özeti

Tek kullanıcı bütçesinin dışarıya çıkmadığı etkinlik bağlantısı, özel davet ve açık sosyal alan kıyaslandı. Mahremiyet açısından, bütçeden hesaplanan uygunluk etiketleri de mali bilgi sızdırabilir. Açık yayın daha geniş moderasyon ve erişim denetimi gerektirir.

## 2. Araştırmanın kapsamı

Etkinlik keşfi, seçilen kişiye davet, katılım cevabı, engelleme ve açık yayın. Gerçek kişi, hesap, mesaj veya davet üzerinde test yok.

## 3. Araştırma soruları

- Kullanıcı bütçe bilgisini açmadan etkinlik organize edebiliyor mu?
- Davetliler ödemeye uygunluk veya gelir düzeni çıkarabiliyor mu?
- Paylaşım, engelleme, sona erme ve bildirim silme nasıl çalışmalı?
- Yaş ve ülke koşulları kapsamı ve moderasyon yükünü nasıl değiştiriyor?

## 4. Mevcut çözümler

Splitwise ortak gider kaydına odaklanır (S011). Apple ve Google mağaza politikaları UGC kapsamındaki ürünlerde raporlama, engelleme ve moderasyonu ele alır.

## 5. Bilimsel, teknik veya ticari kaynaklar

S011, S038–S039 ve [R02](R02-behavioral-economics.md). [Kaynak sicili](../evidence/SOURCE_REGISTER.md)

## 6. Doğrulanmış bulgular

Mağaza politikaları açık içerik gibi UGC yüzeylerinin operasyon gerektirdiğini gösteriyor. Finans etiketinin paylaşılmaması AP03 ve ürün ilkelerinden gelir. Öğrenci sosyal özelliği veya davet kullanım oranı ölçülmedi.

## 7. Alternatif yaklaşımlar

İzinli etkinlik bağlantısı, seçilen kişiye özel davet veya açık paylaşım/sohbet. Özel davet için öğrencinin seçtiği düz katılım cevabı ile finansal sonuç ayrı kalır.

## 8. Avantajlar ve dezavantajlar

Bağlantı düşük operasyonla keşif sağlar. Davet birlikte planlamayı kolaylaştırabilir ancak erişim ve dağıtım sınırları gerekir. Açık alan keşif sunar, moderasyon ve güvenlik maliyeti artar.

## 9. Maliyet etkileri

Özel davette erişim ve iptal doğrulaması; açık alanda rapor kuyruğu, inceleyici ve geri bildirim süresi. Hacim ve operasyon henüz ölçülmedi.

## 10. Teknik ve ticari riskler

Özel mali durum çıkarımı, davetin izin dışı kişiye açılması, iptal edilen davetin geri görünmesi, konum ifşası, yaş ve kötüye kullanım. [Amaç bazlı veri sınırı](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#amaç-bazında-veri-akışı)

## 11. Sınır durumları

Davetin süresi doldu, gönderen iptal etti, alıcı engellendi, katalog yok, katılımcı özel veri vermek istemiyor. Bildirim ve paylaşım önizlemesi mali alan taşımamalı.

## 12. Önerilen yaklaşım

Üç sosyal alternatifi aynı etkinlik görevinde kıyasla. Paylaşım görünümü ile kişisel nakit akışı arasında veri alanı eşleşmesi kurma. Seçeneklerin gerçek öğrenci ihtiyacı R01/R07 ile ölçülsün. [Sosyal seçenekler](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#sosyal-kapsam-seçenekleri)

## 13. Önerinin gerekçeleri

Sosyal kolaylık ve nakit mahremiyeti aynı paylaşımda korunmalı. Kullanıcının seçtiği yanıt paylaşımı anlamlı kılar, bütçe bilgisini açıklamayı gerektirmez.

## 14. Diğer araştırmalarla bağımlılıklar

R02 sosyal baskı, R03 özel veri, R06 etkinlik verisinin hakları, R10 yaş ve gizlilik, R11 erişim ve maliyet.

## 15. Proje sahibinin karar vermesi gereken konular

D08 sosyal ilk sürüm kapsamı, D09 yaş ve moderasyon, D10 veri katmanları. Açık alan veya yaş politikası kesinleşmedi.

## 16. Kabul kriterleri

- [x] Üç sosyal kapsam, mali çıkış sınırı ve test önkoşulları yazıldı.
- [ ] İptal, alıcı erişimi, bildirim ve engel davranışı bağımsız doğrulandı.
- [ ] Öğrenci ihtiyacı ve moderasyon operasyonu ölçüldü.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Gizlilik saldırı yüzeyi güvenlik incelemesi, kurum moderasyon sorumluluğu, katılımcı deneyimi ve yaşa bağlı ülke şartları açık.

## 18. Kaynakça

[S011, S038–S039](../evidence/SOURCE_REGISTER.md) ve [ortak taslak](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md).
