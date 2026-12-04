# Beta hesap ve ekran taslağı çapraz kontrolü

**Tarih** — 4 Aralık 2026. İnceleme tabanı `87b8dde`. Phase 0. Sonuçlar mevcut tasarımın sentetik masa başı kontrolünden gelir. 5 Aralık 2026’da bağımsız hesap incelemesi çıktısı proje sahibi tarafından iletildi. Cihaz, mimari denetim, pilot ve ürün kararı açık.

## Doğrulanan sonuçlar

| Görev | Masa başı beklenen |
|---|---|
| BT01 | Bugünkü para 140 TL. Burs önce olursa 300 TL ödeme karşılanır. Ödeme önce olursa vade anında 160 TL eksik. İki koşulda gün sonu 140 TL. |
| BT02 | Kira → burs → hizmet sırası en düşük −20 TL. Kira → hizmet → burs ve hizmet → kira → burs sıraları en düşük −100 TL. Üçünde de 100 TL kapanış. Kiranın burstan önce olduğu bilgisiyle, en elverişli sırada bile açık var. |
| BT03 | Ödeme önce olursa 2. gün vade anında 30 TL açık. Gelir önce olursa 2. günde açık yok. 2. gün sonu 70 TL ve 3. gün 20 TL açık her iki sırada da. Olası ilk açık 2. gün, verilen koşullarda en geç 3. gün. |
| BT04 | 6. gün gerçek bakiye 650 TL. 8. gün 530 TL. Doğrulanıp açılışa giren burs ayrıca eklenirse yanlış sonuç 1.130 TL. |
| BT05 | 8 Ocak dahil kısa planda pay 50 TL ve kapanış 270 TL. 31 Mart dahil planda ilk ve en büyük açık 4 Şubat'ta 180 TL, kapanış 70 TL. Uzun planda 0 TL ek harcamada da açık var. |
| BT06 | 1.010 − 20 = 990 kuruş. Üç dil ve kampüs değişikliğinde TRY defteri, tutar ve olay tarihi aynı. Gösterim biçimi değişebilir. |

## Tasarım değişikliğine dönüşen bulgular

| Bulgu | Etki | Taslakta yapılan düzeltme |
|---|---|---|
| Kısa ufku “gelir öncesi” diye tarif etmek aynı günkü bir vadeyi kapsam dışında bırakabiliyor. | Tarih seçilse bile öğrenci vadenin hesaba katıldığını sanabilir. | Kesin saat bilinmediğinde vade görünür tutulur; gelir önce ve gider önce ayrı sonuç. İlk kart hangi tarihe ve hangi vadeye baktığını söyler. |
| İlk ekran ve dönem belgelerinde tüm aynı gün durumları “iki koşul”la tarif edilmişti. | Birden çok işlem ve bilinen kısmi sıra varsa yanlış olumlu sonuç çıkabilir. BT02'de tüm geçerli sıralarda açık var. | İki olay için alternatif sıralar, çok olay için mümkün aralık ve bilinen öncelik. İlk olası açık ve her sırada gerçekleşen açık ayrı. |
| Kısa plandaki olumlu pay ile daha sonraki açık aynı anda doğru olabiliyor. | Öğrenci 50 TL'yi tüm yıl için geçerli sanabilir. | İlk kartın tarihi korunur. Seçilen daha uzun planda bilinen ilk açık varsa ayrı metinde görünür. |

Öneri, ilk kesin ödeme riski gizlenmedikçe kısa ekranı sade tutmak ve senaryo farklarının ayrıntısını aynı deftere bağlamaktır. Varsayılan ufuk, aralık gösterimi ve kesin prototip kapsamı tasarım adayı. [Girdi paketi](../testing/BETA_REVIEW_TASKS.md) · [Kapsam önerisi](../design/V1_BETA_PROPOSAL.md)


## Proje sahibinin ilettiği bağımsız hesap incelemesi

İncelenen sürüm `2433b8bdb3894c24c956167900bc6b7f4e979c9c`, masa başı inceleme tabanı `87b8dde`. Rapora göre önce görevler cevap anahtarı görülmeden hesaplandı, sonra beklenenlerle çapraz kontrol edildi. BT01–BT06 ve beta girişindeki altı ek örnek sayısal olarak örtüşüyor. Kaynak, proje sahibinin 5 Aralık 2026'da ilettiği rapor metnidir. İnceleyen kimliği raporda belirtilmedi. Rapor kapsamı hesap, ilk ekran ve test hazırlığıdır. Mimari denetim ve gerçek cihaz kanıtı açık.

| İnceleme bulgusu | Öneriye ve teste dönüşüm |
|---|---|
| BT01 sıralama belirsizken harcama payı etiketi | Ana kartta tarihli açık riski. 140 TL yalnız önce gerçekleşen burs senaryosunda koşullu pay. |
| BT03 gelir gecikmesi | 2. gün 30 TL ve 3. gün 120 TL açık karşı örneği. Beklenen gelir varsayımı gösterilir. |
| BT04 yeni bakiyeye giren burs | Tek olayı kullanıcı eşler, açılışla birlikte işlenir ve tekrar onayla çoğalmaz. |
| BT05 gelirlerin niteliği ve sonraki açık | Gelir tarihleri koşullu, 8 Ocak kapanışı +270 veya 6 Ocak geliri gecikirse −130 TL. Uzunda 4 Şubat ve 2 Mart açıkları ayrı. |
| BT06 kuruş, dil, kampüs | Tutar ve para birimi en küçük birimle korunur. Dil ve kampüs olay tarihini ya da TRY'yi değiştirmez. |

[Ekran kuralları](../design/BETA_BALANCE_RULES.md), [ilk cihaz kabul listesi](../testing/FIRST_DEVICE_ACCEPTANCE.md) ve [kodlama öncesi karar öncelikleri](ROADMAP.md#kodlama-öncesinde-ilk-beş-karar) rapordaki açık başlıkları izler.
