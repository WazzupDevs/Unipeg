# Düzenli gelir ve gider girişi

3 Aralık 2026 (TSİ). [Dönem planının](BUDGET_PLANNING_PERIODS.md) ve [ilk kullanım akışının](FIRST_USE_QUESTION_FLOW.md) devamı. Alanlar, düzenleme davranışı ve takvim seçenekleri D03/D04/D14 kapsamında sınanacak. Bütün örnekler sentetiktir.

## Bir kalemi bir kez gir

| Ekrandaki alan | İlk cevap ve gerektiğinde açılan ayrıntı |
|---|---|
| **Ne geliyor veya ödüyorsun?** | Burs, aile desteği, kira, yurt, ulaşım gibi kullanıcının verdiği ad ve gelir/gider türü. Ödeme esnekse kullanıcı bunu ayrıca işaretleyebilir. |
| **Ne kadar ve hangi para biriminde?** | Bir ödeme veya girişin tutarı. Tutar bilinmiyorsa bilinmiyor olarak kalır. Aralık girilirse sonuç varsayımlarıyla gösterilir. |
| **Ne zaman?** | Tek seferde tarih. Aylık tekrarda gün ve ilk geçerli ay. Hafta, dönem veya düzensiz tarihler için kural çıkarılamıyorsa kullanıcı bildiği tarihleri ekleyebilir. |
| **Hangi aylarda devam ediyor?** | Son ay biliniyorsa seçilir. Duraklayan aylar istenirse eklenir. Süre bilinmiyorsa kısa görünüm bilinen kısmı gösterir. Uzun görünümde devam ettiği varsayılan tarih aralığı açıkça belirtilir veya belirsiz kalem ayrı gösterilir. |

Örnek girişler: “Kira, 2.400 TL, her ayın 5’i” ve “Burs, 4.000 TL, her ayın 10’u, ekim–mayıs.” Dönem başındaki depozito tek seferlik kalem olarak eklenebilir. Plan ekranları tek takvimden beslenir. Öğrenci bir sonraki ödeme veya gelirle ilgili kısa cevaba gelmek için yılın kalan aylarını doldurmak zorunda kalmaz.

## Ödeme veya gelir değiştiğinde

| Öğrencinin seçimi | Hangi kayıt etkilenir? |
|---|---|
| **Sadece bu tarih** | Tek bir planlı tutar veya tarih güncellenir. Örneğin mart bursu 10’u yerine 20’sinde beklendiğinde nisan bursu 10’unda kalır. |
| **Bu tarihten itibaren** | Aynı kalemin seçilen tarihteki ve daha sonraki planlı oluşumları yeni tutar veya geçerlilikle hesaplanır. Örneğin temmuzdan itibaren kira 2.800 TL. |
| **Bu ödemeyi atla** | Seçilen oluşum takvimde atlanmış olarak izlenir. Diğer aylar korunur ve aynı oluşum yeni bir hesapta yeniden üretilmez. |
| **Gerçekleşti** | Gerçek tarih ve tutar, ilgili planla eşleştirilir. Beklenen ile gerçekleşen aynı bakiye hesabına iki kez girmez. Önceki gerçekleşen kayıt, gelecek planı düzenleyerek değiştirilemez. Hatalı gerçekleşme için izlenebilir düzeltme kullanılır. |

Tek seferlik değişiklik, başlangıçta hedeflediği oluşuma bağlı kalır. Mart ayındaki bir ödeme 10 Nisan’a kayarsa, nisanın kendi ödemesi de aynı tarihte durabilir. Bunlar iki ayrı vadedir. Gelecek kuralı değişirse, daha önceki tek seferlik düzeltmenin etkilenip etkilenmediği önizlemede belirtilir. Kullanıcı değişiklik kapsamını onaylayınca plan güncellenir. Gerçekleşme ayrıca kaydedilir.

### Takvim günü bulunmadığında

Ayın 29–31’i seçildiyse “Ayın son günü” ve “Bu ay tarihi ben gireceğim” seçenekleri sınanacak. Örnek: Ayın son günü kuralıyla ocak 31, şubat 28 veya 29, mart 31 oluşur. Şubat için elle tarih girilecekse, günü belli olmayan bir ödeme olarak kalır ve kesin harcama payı bu vade atlanarak üretilmez. Tatil veya hafta sonu için otomatik banka tarihi varsayılmaz. Sağlayıcıya özgü gün kaydırması kullanıcı beyanıyla veya doğrulanmış kuralla ayrı değerlendirilir.

## Sentetik kontroller

Başlangıç, [dönem planındaki](BUDGET_PLANNING_PERIODS.md#sentetik-kontrol--yıl-sonunda-para-var-ekimde-açık-var) 3.000 TL, her ayın 5’inde 2.400 TL kira ve ekim–mayıs arasında her ayın 10’unda 4.000 TL burs takvimidir. Başlangıçta yıllık kapanış 6.200 TL.

| Değişiklik | Beklenen sonuç |
|---|---|
| Burs sekiz ay, kira on iki ay | 8 burs ve 12 kira oluşumu. Temmuz ve ağustosta burs yok. |
| Mart bursunu 10’undan 20’sine taşı | 10 Mart’ta burs girişi yok, 20 Mart’ta 4.000 TL gelir. Nisan bursu 10 Nisan’da. Başka değişiklik yapılmazsa yıllık kapanış 6.200 TL. |
| Sadece nisanda kira 2.700 TL, temmuzdan itibaren 2.800 TL | Mayıs ve haziran 2.400 TL. Yalnız nisan ve temmuz–ağustos değişir. Akademik yıl kapanışı 10.700 TL, 12 aylık kapanış 5.100 TL. |
| Mayıs bursunu atla | Diğer yedi burs kalır. Başka değişiklik yapılmazsa yıllık kapanış 2.200 TL. |
| Beklenen mart bursu aynı tutarla gerçekten yattı | 4.000 TL bir kez sayılır. Tek bu değişiklikle yıllık tahmin aynı kalır, ilgili bakiyenin gerçekleşme durumu güncellenir. |
| Ayın son gününü kullan | Şubat 2027’de 28, şubat 2028’de 29, ikisini izleyen mart aylarında 31. |

R07’de şu soru sınanır: Öğrenci “sadece bu tarih” ile “bu tarihten itibaren” arasındaki farkı önizleme sonrasında doğru anlatabiliyor mu? Gerçekleşen kayıt düzeltmesi, takvim kuralı ve hangi tekrar türlerinin V1’e gireceği açık.
