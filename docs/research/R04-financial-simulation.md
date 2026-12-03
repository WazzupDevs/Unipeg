# R04 — Finansal simülasyon motoru

- **Durum** — IN_PROGRESS
- **Çalışma tarihi (TSİ)** — 2026-12-03
- **Öncül ve kararlar** — R03 sentezi bekleniyor. D03, D04, D05, D14.
- **İnceleme** — Sentetik aritmetik kontrolü tamamlandı. Bağımsız inceleme açık.

## 1. Yönetici özeti

İlk ekrandaki tutar, seçilen süre boyunca paranın en düşük kaldığı ana bağlıdır. Aynı günün sonunda 140 TL bakiye varken, burs ödemeden sonra gelirse gün içinde 160 TL açık oluşabilir. Kartlı harcamada ilk açık bugün yerine ekstre vadesinde başlayabilir. Birikim hedefi sığmadığında zorunlu ödemelerle hedefin eksik kalan kısmı ayrı hesaplanabilir. [Sentetik defterler](R04-first-screen-ledgers.md) bu sonuçları tekrar etmeyi sağlar.

## 2. Araştırmanın kapsamı

Bireysel ve sentetik nakit akışı. İlk defterler tek para biriminde, ek kontroller ayrı para birimi ve tarihli dönüşüm senaryosunda. Günlük ve ay geçişli vadeler, gelir belirsizliği, kart kapasitesi ve tek ekstre, ayrılmış birikim payı, bilinmeyen harcama, asgari plan ve dönem kapanışı ele alındı. Canlı öğrenci verisi, banka ürünü ve kart sözleşmesi incelenmedi.

## 3. Araştırma soruları

- İlk sonuç için hangi hesap ufku ve asgari başlangıç bilgisi yeterli?
- Aynı gün gelir ve ödeme sırası bilinmiyorsa ilk açık, minimum bakiye ve senaryo farkı nasıl anlatılır?
- Başlangıç bakiyesi ve daha önce içerdiği hareketler nasıl uzlaştırılır? Burs gerçekleştiğinde planlanan olay bir kez mi sayılır?
- Ekstre, kısmi ödeme, faiz ve ücret, kullanıcı verisiyle ayrı olaylar olarak nasıl gösterilir?
- Eksik tarih/tutar, aylık tekrar, kısa ay, tatil, saat dilimi, çoklu para ve iade hangi sonuçların kesinliğini değiştirir?

## 4. Mevcut çözümler

R01’de Actual Budget’ın tarihli tahmini gerçek bakiye ile planlı geliri ayrı tuttu. Etkinlik fiyatı boşaltılınca 0,00 kaydedildi. Tarihli manuel defter bilinmeyen tutarı değişken olarak taşıdı. CFPB haftalık bütçe örneğinde hafta içi açık haftalık kapanışın içinde kaybolabiliyor. [R01 tekrar ve defter kontrolü](R01-repeatable-benchmark.md)

## 5. Bilimsel, teknik veya ticari kaynaklar

Önceki R01’deki S013, S021 ve S022 yeniden kullanıldı. Bunlar yöntem ve ürün akışı kanıtı sağlıyor. Yeni sonuçlar, sentetik defter aritmetiği ve önceki görev girdilerinin kontrollü değişiminden geliyor. İnsan davranışı, banka kuralı ve ülke uygunluğu bu geçişte ölçülmedi. [Kaynak sicili](../evidence/SOURCE_REGISTER.md)

## 6. Doğrulanmış bulgular

| Kontrol | Sentetik sonuç |
|---|---|
| Aynı gün, sıra değişiyor | Burs ödemeden önceyse ilk açık yok. Ödeme önceyse o anda 160 TL eksik. İki kapanış da 140 TL. |
| Kartla 120 TL harcama | Bugünkü nakit 100 TL, kartın boş limiti 30 TL. 2. aya taşınan 120 TL ekstre vadesinde 70 TL açık oluşuyor. |
| Bugün 80 TL birikim | Temel ödemeler korunuyorsa bugün 50 TL ayrılabiliyor, hedefte 30 TL eksik kalıyor. |
| Nakit zaten açık | Esnek etkinlik ertelendikten sonra temel giderlerle 8. gün 30 TL açık kalıyor. |

Dönem örneğinde 12 aylık kapanış 6.200 TL iken 5 Ekim’de 1.800 TL açık oluştu. Gelir düzenli olsa da ödeme tarihi ilk açığı değiştirebilir. [Dönem kontrolü](../design/BUDGET_PLANNING_PERIODS.md#sentetik-kontrol--yıl-sonunda-para-var-ekimde-açık-var)

Bunlar seçilen sentetik girdiler ve sıralar için kontrol edildi. Tüm zaman, borç veya ürün kuralları doğrulanmış sayılmaz. [Defterler ve beklenen çıktılar](R04-first-screen-ledgers.md#sentetik-kontrol-defterleri)

Düzenli kira ve burs takvimine iki tutar değişikliği uygulanan sentetik örnekte, akademik yıl kapanışı 10.700 TL ve 12 aylık kapanış 5.100 TL oldu. Tek seferlik tarih değişikliği, etkilediği ayın nakit akışını değiştirdi. [Tekrar kontrolleri](../design/RECURRING_BUDGET_ITEMS.md#sentetik-kontroller)

Kısmi ödeme sentetiğinde 10 TL nakit kalırken 80 TL kart borcu devretti. 20 € dönüşüm örneğinde işlem vadesinden önce gerçekleştiğinde açık 10 TL, sonra gerçekleştiğinde 800 TL kaldı. [Ek hesap kontrolleri](R04-card-refunds-currencies.md#sentetik-kontrol-defterleri)

## 7. Alternatif yaklaşımlar

| Aday | Çıktı | Varsayım |
|---|---|---|
| Bilinen gelirlerle seçili süre | Geçerli olay sırasına göre tek tutar | Girilen tarih ve tutarlar yeterli, farklı senaryolar ayrıca açılır. |
| Temel görünüm ve ayrı olasılıklar | Henüz gerçekleşmeyen gelir hariç görünüm ve zamanında/gecikmeli sonuçlar | Aynı hesap ufku korunur, beklenen gelir gerçek bakiyeye yazılmaz. |
| Tarih aralığı veya iki işlem sırası | İlk açığın değiştiği uç durumlar ve koşul | Tutar ve olası tarihler biliniyor. Sınır dışında kalan belirsizlik ayrıca belirtilir. |

## 8. Avantajlar ve dezavantajlar

Tek tutar hızlı okunur ve varsayım gizlenirse güven yanıltabilir. İki görünüm farkı elle kontrol etmeyi kolaylaştırır ve ek açıklama gerektirir. Aralık, aynı gün ve tarih belirsizliğine uygun olabilir. Çok sayıda belirsiz girdi olduğunda okunabilirlik ve hesap yükü R05/R07’de ölçülür.

## 9. Maliyet etkileri

İlk geçiş 8 kısa elle doğrulanabilir defter kullandı. Kart, iade ve farklı para birimi için beş kontrol grubu eklendi. Çoklu para, kart sağlayıcıları, farklı ödeme kuralları ve yeniden hesaplama süresi için maliyet veya altyapı tahmini açık. Sentetik çekirdek hesabı yerel olarak sınanabilir.

## 10. Teknik ve ticari riskler

- Sıra bilinmediğinde gün sonu toplamı gün içi açığı saklayabilir.
- Kart limiti nakde dahil edilirse açık olduğundan küçük görünür. Kart kapanışı ve ödeme aynı nakit borcunu iki kez düşürebilir.
- Gerçekleşen burs hem açılışa hem geleceğe yazılırsa harcama payı şişer.
- Ayrılmış birikimin çift düşülmesi ve hedefin karşılanamadığı durumun temel ihtiyaç açığına dönüşmesi kullanıcıya yanlış sonuç verir.
- Dönem kapanışlarını toplamak taşınan açığı tekrar sayar.

## 11. Sınır durumları

[Mevcut kayıt](../testing/EDGE_CASE_REGISTER.md) ile bağlantı: E05 eksik fiyat, E08/E09 tarih ve gecikme, E10 gerçekleşen gelir uzlaştırması, E11 ilk açık ve etkilenen vade, E12 uygun temel planın olmaması, E13 birikimin isteğe bağlı olması, E18 nakit ve kart ayrımı. E17 çoklu para ile E19 iade ve iptal [ek sentetik kontrollerde](R04-card-refunds-currencies.md) işlendi. R11 uygulama dayanıklılığı ayrıca açık.

## 12. Önerilen yaklaşım

Araştırma adayı olarak önce tarihli olay defterini, sonra seçili süre için en düşük harcanabilir bakiyeyi hesapla. Nakit ve kartlı aday harcama için ayrı koşulları izle. Tarih veya tutar belirsizse açık sonuçların hangi koşula göre üretildiğini, gerçekten hesaplanabilen kısmı ve varsa ilk kesin olay tarihini göster. [Girdi ve hesap taslağı](R04-first-screen-ledgers.md#hesap-taslağı)

## 13. Önerinin gerekçeleri

Gün sonu toplamı iki sıra için eşit olsa bile ödemeyi zamanında yapabilmek değişti. Benzer biçimde kart boşluğu bulunması ekstre vadesini karşılamaya yetmedi. Kullanıcı iki görünümü karıştırırsa, tarihli alt sınır veya farklı açıklama düzeni yeniden sınanmalı. [İlk ekran tasarımı](../design/FIRST_SCREEN_SPENDING_PLANS.md)

## 14. Diğer araştırmalarla bağımlılıklar

R03 hesaplanabilir en az girdi ve durum sözlüğünü sağlar. R02 belirsizlik ve uyarı dilinin anlaşılmasını, R05 uygulanabilir seçenek sıralamasını, R07 okunabilirliği inceler. R10/R11 finansal veri saklama ve çalıştırma koşullarını değerlendirir. Bu ilk geçiş R03 sentezinden önce yapılan ön aritmetik çalışmasıdır.

## 15. Proje sahibinin karar vermesi gereken konular

D04 için ufuk ve hangi belirsizlik görünümünün varsayılan olacağı, D03 için ilk kullanımda ne zaman ayrıntı isteneceği, D05 için seçenek sırası, D14 için çoklu para ve takvim kapsamı açık. Aynı gün, kart ve birikim örnekleri bu kararların girdisidir.

## 16. Kabul kriterleri

- [x] R01 tabanı ve 8 sentetik defter için tarihler, tutarlar, koşullar ve sonuçlar aritmetik olarak doğrulandı.
- [x] Beklenen/gerçekleşen gelir, sıfır/bilinmeyen tutar, kart/nakit, hedef eksiği/temel gider açığı ve taşınan bakiye ayrı gösterildi.
- [ ] R03 veri modeliyle ilişki ve eksik girdi politikası sentezlendi.
- [x] Kısmi ödeme, iade/iptal, bilinmeyen iade tarihi ve tarihli kur için beş ek sentetik kontrol grubu doğrulandı.
- [ ] Gerçek kart ürünü kuralları, uç takvim/düzeltme durumları, yuvarlama ve çoklu para kapsamı incelendi.
- [ ] Bağımsız inceleyen ve öğrenci anlaşılırlığı kaydı tamamlandı.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

- Ekranın varsayılan süre sonu, ilk kullanım soruları ve koşullu sonuç sunumu davranış/UX testine açık.
- Gerçek kart ekstreleri, çoklu para, tekrar, kısmi ödeme, faiz/ücret, aynı gün gerçek saatler, yerel takvim ve eksik geçmiş ayrı çalışılacak.
- Öğrenci görüşmesi ve bağımsız inceleme yürütülmedi. Ürün geliştirme ve kod testi bu kapsama dahil değil.

## 18. Kaynakça

- [S013, S021, S022](../evidence/SOURCE_REGISTER.md) — 2 Aralık 2026’da erişilen mevcut R01 kayıtları.
- [R01 görev kartı ve sonuç örneği](R01-competitor-tasks.md#test-kartı-ve-beklenen-sonuç) ve [ilk ekran tasarım yönü](../design/FIRST_SCREEN_SPENDING_PLANS.md).
- [R04 hesap taslağı ve defterleri](R04-first-screen-ledgers.md) — 3 Aralık 2026, proje içi sentetik aritmetik.
