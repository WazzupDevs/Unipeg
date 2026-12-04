# İkinci yöntemle ürün ve hesap incelemesi

**Tarih** — 4 Aralık 2026. İnceleme tabanı `3b32233`. Veri sentetik. Önceki belgeleri hazırlayan asistan, girdileri yeniden kurup sonuçları ayrı bir hesap yöntemiyle kontrol etti. Bağımsız insan veya kurum imzası ve cihaz üzerinde doğrulama açık.

## Uygulanan kontrol

Olay listesini alternatif sırayla oluşturan ayrı bir masa başı hesap kullanıldı. Başlangıç 0–8 birim ve üç olayın her biri −8, −4, 0, 4 veya 8 birim alınarak 1.125 küçük defter oluşturuldu. Her birinde bugünkü harcamayı 0 ile açılış tutarı arasında birer birer denemek, en düşük bakiye kuralıyla aynı izinli üst sınırı verdi. Sıfır ek harcamada da negatif bakiyeye düşen defterler, açık vermeden ek harcama yapılabilen defterlerden ayrı çıktı. Bu kontrol sabit, tek para birimli ve sırası bilinen olaylar içindir.

| Alan | Tekrar sonucu | Durum |
|---|---|---|
| İlk harcama cevabı | 600 TL'lik kartta 50 TL üst sınır, 100 TL aday harcamada ilk açık 5. gün 50 TL, burs gecikirse aday harcama olmadan 8. gün 70 TL açık. | Aritmetik tekrarlandı. Ekran anlaşılırlığı beta. |
| Dönem kapanışı | Ocak kısa görünüm 50 TL. Mart ufkunda 4 Şubat'ta 180 TL açık, kapanış 70 TL. Ayrı yıllık örnekte akademik yıl 11.000 TL ve 12 ay 6.200 TL kapanış. | Aritmetik tekrarlandı. Varsayılan süre açık. |
| Kart, iade ve kur | 120 TL örnek kart işleminde 30 TL kart limiti ve vadede 70 TL nakit açığı. Kısmi ödemede 10 TL nakit ve 80 TL kalan borç. İade erken gerçekleşirse ayrı senaryoda 40 TL nakit açığı. Kur zamanında 10 TL, geçse 800 TL açık. | Sentetik hesap tekrarlandı. Gerçek sözleşme, ücret ve politika kapsamı açık. |
| Ürün ekonomisi | 1.000 aktif ve 20 ödeyende 240 TL örnek katkı. Mağaza kesintisi %30 olursa 60 TL kalır, ek operasyon maliyeti katkıyı negatife çevirebilir. | Hesap tekrarlandı. Varsayımlar talep veya piyasa teklifi olarak kullanılmaz. |

## Bulgular ve gerekli kanıt

| Bulgu | Etki ve işlem | Kapanış |
|---|---|---|
| Aynı günde üç belirsiz olay iki olası sıraya indirgenemez | 80 TL açılış, +100 TL gelir, −100 ve −90 TL ödeme. Altı sıranın gün sonu −10 TL. Gün içi asgari bakiyeler −10, −20 veya −110 TL. “En erken vade ve en büyük açık” yalnız bilinen sıra veya açık uç durumlarla sunulmalı. Bilinen kısmi sıra korunmalı. | R04'te iki olay örneğinin sınırı ve çok olay kontrolü eklendi. Kesin ürün kuralı ve motor testi açık. |
| İlk kartta süre veya varsayım kaybolursa 50 TL tüm döneme ait sanılabilir | Aynı defter bir haftada olumlu, sonraki ayda açık. İlk kartın tutar ve açıklamasında bitiş tarihi, mevcut/planlı para ve ufuk görünür olmalı. Alınan miktar 0 iken de ilk açığın olup olmadığı ayrı metinle yazılır. | [Arayüz tablosu](../design/V1_INTERFACE_AND_LOCALIZATION.md) ve [beta testi](CLOSED_BETA_PLAN.md). |
| Dönem yeri ve uygulama dili birbirinden bağımsız | Frankfurt seçimiyle EUR'ya veya Almancaya sessiz geçiş, planı ya da biçimi karıştırır. Kullanıcı dili, defter para birimi, kampüs ve plan tarihleri ayrı seçenekler. | Aynı defterin üç dilde, aynı sayısal sonuçla görünmesi ve dil değişiminde kaydın korunması kontrolü eklendi. |
| “Yerel saklanır” iddiası yedek/telemetriyi kanıtlamaz | Kişisel hesap, işletim sistemi yedeği, dosya dışa aktarma ve istekleri ayrı incele. Veri kaybı, şifre ve yeniden açılış kontrolü ilk davet öncesi gerekir. | Cihaz derlemesi ve bağımsız cihaz incelemesi açık. Katılımcı formu bu teknik kanıtı üretmez. |
| Ücretli talep sinyali karışabilir | Formda geçmişte kullanılan ücretli araç, gelecekte ilgi ve gerçek satın alma ayrı. Tek kampüs/kanal örneği satış veya tutundurma iddiasına dönüştürülemez. | [Gelir modeli](../finance/REVENUE_OPTIONS.md) ve beta ölçümünde ayrı payda. |

Yol haritasında beta öncesi ürün ve mimari incelemesi ile beta sırasında öğrenci davranışı ayrı kayıtlar. Bu rapor, ürün sahibi onayı veya bağımsız değerlendirici imzası yerine geçmez. [İnceleme paketi](RESEARCH_REVIEW.md) · [Yol haritası](ROADMAP.md)
