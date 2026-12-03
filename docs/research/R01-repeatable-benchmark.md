# R01 — İlk harcama kararı için tekrarlanabilir kıyas

**Çalışma tarihi** — 2 Aralık 2026 (TSİ). Aynı sentetik TL kartı, tarihli defter hesabı ve Actual Budget v26.12.0 üzerinde tekrarlandı. Actual Budget Chrome masaüstü web oturumunda, çevrimiçi ve sunucusuz, yeni boş bütçede açıldı. Para birimi test kartında TL, web raporunda etiketsiz sayısal değer. Kaynaklar [S013, S021 ve S022](../evidence/SOURCE_REGISTER.md). FlyBudget gözlemi ve diğer rakiplerin erişim sınırları [ilk görev raporunda](R01-competitor-tasks.md).

**Hipotez.** Bir öğrenci, gerekli kişisel tutarları ve vadeleri girerek mevcut yöntemindeki kadar güvenilir bir cevaba daha az emekle ulaşabilir. Tarihli defter doğru cevabı bu kadar kolay veriyorsa veya aday akış belirsizliği gizliyorsa hipotez zayıflar. Aşağıdaki çalışma araştırmacı provasıdır. Öğrenci süresi, mobil erişim ve bağımsız inceleme açık.

## Hazırlık ve sayım

- Orijinal kartta 1. gün 2 Aralık, 5. gün 6 Aralık ve 8. gün 9 Aralık. Başlangıçta 600 TL, ulaşım 100 TL (2. gün), etkinlik 150 TL (4. gün), zorunlu ödeme 300 TL (5. gün), beklenen burs 600 TL (6. gün), temel gider 120 TL (8. gün) girildi. Kahve 100 TL ve isteğe bağlı. Aynı güne birden çok farklı olay sıralaması bu kartta sınanmadı.
- Defterde açılış bakiyesi, tarihe göre tek satırda her olay ve gün sonu bakiyesi var. Varsayım değişince hesap 1. günden kopyalanabilir. Eksik tutar `x` olarak kalır. Eksi bakiye gerçekleşmiş borç kaydı olarak yorumlanmaz.
- Actual’da duran bakiye ve beş tek seferlik planlı kalem girildi. Otomatik işlem oluşturma kapalıydı. Settings → Experimental → Balance Forecast Report etkinleştirildi. Reports → Balance forecast → Daily → tarih aralığı ile sonuç okundu. Tarih seçici kapanıp sağlanan tutar ile tarih güncellenene kadar beklenir. Kayıtlı rapor, sonraki düzenlemede aynı aralığı yeniden açmak için kullanılır.
- T1’de 2–6 Aralık aralığını kahve hariç oku, raporu kaydet ve kahveyi 2 Aralık tek seferlik gider olarak ekle. T2’de kahveyi gözlem ufku dışındaki 12 Aralık’a taşı, 2–9 Aralık aralığını kaydet ve bursu 7 Aralık’tan 11 Aralık’a al. T3’te bursu 7 Aralık’a geri koy, etkinliğin tutar alanını boş bırak, odaktan çık ve kaydet. Tarihli çizelge ile raporun son değerini ayrı kontrol et.
- Her başarılı tıklama, kutuya değer girme veya seçim bir arayüz işlemi sayıldı. Fare hareketleri, ekran okumaları, ağ beklemeleri ve araştırmacının tarayıcı çağrıları hariç. Başlangıç noktası boş bütçe ekranı. Defter satırı, aritmetik işlemi ve uygulama tıklaması farklı yükleri ölçer. Öğrenci süresi kıyası için aşağıdaki saha düzeni kullanılır.

## Üç görevin sonucu

| Görev ve kontrol | Tarihli defter | Actual Budget gözlemi |
|---|---|---|
| T1. Kahveli ve kahvesiz 5. gün | Kahvesiz 2, 4 ve 5. gün bakiyeleri 500, 350, 50. Kahve eklendiğinde 1, 2, 4 ve 5. gün 500, 400, 250, −50. İlk açık 5. gün 50 TL. | Kahvesiz kapanış +50, kahveli −50. Yeni bütçeden ilk kahvesiz sonuç 76 arayüz işlemi içerdi. Bu sayıda yanlışlıkla açılan tekrar seçeneğinin iki tıklaması da var. Kahveyi ekleyip aynı aralıkta sonucu yeniden açmak, raporu kaydetme dahil 15 işlem. |
| T2. Kahvesiz, burs gününde veya gecikmeli | Zamanında 6. gün kapanış 650 ve 8. gün 530. Gecikirse 8. gün 50 − 120 = −70 ve 10. gün 530. İlk açık 8. gün. Başlangıç bakiyesi her iki durumda 600. | 8. gün +530 veya −70 gösterildi. Gerçek bakiye iki durumda 600 kaldı. Sekizinci gün raporu açıkken burs tarihini değiştirme ve aynı raporu tekrar açma, raporu kaydetme dahil 8 işlem. Kahveyi ufuk dışına alma ve aralığı 8. güne uzatma bu sayının başlangıcından önce yapıldı. |
| T3. Etkinliğin fiyatı bilinmiyor | 2. gün 500 TL kesin. 5. gün `200 − x`, 8. gün burs zamanındaysa `680 − x`. Etkinliğin 5. güne kadar yapılması halinde bedel 200 TL’yi aşarsa o gün açık oluşur. Bedel 500 TL’yi aşarsa açık etkinlik gününde başlar. | Etkinlik tutarını boşaltıp alandan çıkınca 0,00 kaydoldu. Rapor 5. gün için +200 ve 8. gün için +680 kesin sayıları gösterdi. Bu sayılar gerçek bedelin 0 olduğu varsayımıyla geçerli. Düzenleme, çizelge listesi açıkken 6 işlem sürdü. |

T1’de deftere üç gideri yazıp çıkarmak, 5. gün için kahvesiz sonucu verir. Aynı tarihte kahveyi karşılaştırmak için 100 daha çıkarılır. İlk açık iddiası için kahveli ara günler de kontrol edilir. T2’de iki sütun 5. güne kadar aynı dengeyi paylaşabilir. 6. günde planlı burs sadece zamanında senaryosuna eklenir. T3’te defter 500 TL’lik kesin bakiyeyi korur ve sonraki sonuç için değişkeni taşır. Referans defter, mevcut yöntem olarak öğrencilerin hangisini kullandığına dair saha kanıtı sunmaz.

## İlk cevap için sınanacak girdi adayları

| Soru | Bu görevde aritmetik için gerekli bilgi | Bekletilebilecek bilgi veya eksikliğin sonucu |
|---|---|---|
| Bugün kahve alırsam zorunlu ödemeye yeter mi? | Şu anki kullanılabilir 600 TL, aday harcama 100 TL ve karar vadesine kadarki planlı giderler. Bu örnekte üç giderin tutarı ve günü. O ufukta gelir bekleniyorsa onun tutarı ve günü. | 5. günden sonraki gider veya gelir ilk cevabı değiştirmez. Kullanıcının kişisel tutarlarıyla görev çözülebildi. Kampüs, katalog, hesap adı ve kategori hesap için gerekmiyor. |
| Burs dört gün gecikirse ne olur? | Mevcut bakiye, tahmin ufkuna kadarki planlı giderler ve beklenen gelir. Bursun tutarı, normal ve gecikmiş tarihi ayrı varsayım olur. | Tarih veya tutar bilinmiyorsa son kesin bakiyeyi ve hangi sonuçların koşullu kaldığını gösteren metin taslağı sınanabilir. |
| Etkinliğin fiyatı belli değilse? | Etkinliğin günü, bilinmeyen tutar durumu ve diğer tarihli kalemler. Önceden girilmiş fiyat varsa kullanıcıya tekrar doğrulatma ihtiyacı test edilir. | Etkinliğin ücretsiz olduğu ancak açıkça 0 TL beyan edilirse bilinir. Etkinlik iptal edildiyse olay kaldırılır. Üç durum farklı girdidir. |

Bu tablo D03/D04 için bir araştırma girdisidir. Görevler kısa bir akışın matematiksel olarak mümkün olduğunu gösterir. Öğrencinin hangi bilgiyi ne kadar kolay hatırladığını ve verebildiğini ise görüşmeler gösterebilir. Ürün kararları açık.

## İlk ekranda sınanacak durumlar

Proje sahibi 2026-12-03 tarihinde ilk görünen bilgi olarak bugün açık vermeden harcanabilecek tutarı onayladı. Aşağıdaki durumlar mevcut sentetik karttan türetilen gösterim örnekleridir. Hesap ufku ve birikimin nasıl uygulanacağı R03/R04/R07 kapsamında araştırılır.

| Kullanıcının amacı veya koşulu | Örnek gösterim |
|---|---|
| Planlı ödemeleri karşılamak | Bugün 50 TL’ye kadar harcayabilirsin. Burs 6. gün gelirse ve planlanan giderler değişmezse, 50 TL harcadığında 5. günün sonunda 0 TL kalır. |
| 30 TL’yi şimdi birikime ayırmak | Birikim için 30 TL ayırırsan, aynı ödemeleri karşılayarak bugün harcayabileceğin tutar 20 TL olur. Örnek, ayrılan tutarın bu senaryo boyunca harcanmadığını varsayar. |
| 100 TL’lik planı yine de değerlendirmek | Bugün 100 TL harcarsan 5. gün 50 TL açık oluşur. Kullanıcı harcamanın bu sonuca değip değmediğine karar verir. |
| Burs 10. güne gecikirse | Bugünkü aday harcama 0 TL olsa bile 8. gün 70 TL açık var. Bu durumda açık vermeyen bir ek harcama tutarı gösterilemez. |

Kıyas sırasında kullanıcının üst sınırı harcama tavsiyesi sanıp sanmadığı, birikim payının etkisini anlayıp anlamadığı ve açık durumunda hangi günün etkilendiğini görebildiği kontrol edilir. Bu örnekler bağımsız öğrenci testi verisi içermez.

Günlük birikim planı, aylara devreden açık ve temel ihtiyaçlarla asgari harcama durumları [ilk ekran tasarımına](../design/FIRST_SCREEN_SPENDING_PLANS.md) eklendi.

## Saha için eşdeğer ikinci kart ve ölçüm

İlk kart [orijinal görev kartıdır](R01-competitor-tasks.md#test-kartı-ve-beklenen-sonuç). İkinci kart aynı günleri ve soru yapısını kullanır. Yeni rakamlar cevap ezberini azaltır. İki kart da sentetiktir.

| Girdi | Kart 1 | Kart 2 |
|---|---:|---:|
| Bugünkü açılış bakiyesi | 600 TL | 720 TL |
| 1. gün aday harcama | 100 TL | 120 TL |
| 2. gün ulaşım | 100 TL | 125 TL |
| 4. gün etkinlik | 150 TL | 170 TL |
| 5. gün zorunlu ödeme | 300 TL | 365 TL |
| 6. gün beklenen burs | 600 TL | 740 TL |
| 8. gün temel gider | 120 TL | 135 TL |
| Gecikmeli burs günü | 10 | 10 |

**Moderatör anahtarı.** Kart 2 için T1’de 5. gün −60 TL veya +60 TL. T2’de kahvesiz 8. gün +665 TL veya −75 TL ve bugün 720 TL. T3’te etkinlik öncesi 595 TL. 5. gün `230 − x`, zamanında bursla 8. gün `835 − x`. 5. gün açığı eşik değeri 230 TL’nin üstüdür. Etkinlik 595 TL’nin üzerindeyse 4. gün açık başlar.

Ölçüm başlamadan çalışma yüzeyi ve veri hazırlığı eşlenir. Boş başlangıçta iki yönteme de yalnız görev kartı verilir. Hazır başlangıç ayrıca ölçülür ve her iki yöntemde aynı kalemler önceden girilir. Katılımcı kendi yöntemini gerçek hesabı açmadan yeniden gösterebilir. Uygulama ve yöntem erişim, deneyim veya cihaz nedeniyle eşlenemezse neden ve denenen kapsam ayrı yazılır.

- Dört sıralamayı sırayla kullan. Mevcut yöntem/Kart 1 → rakip veya hazır aday/Kart 2, tersi, mevcut yöntem/Kart 2 → rakip veya hazır aday/Kart 1 ve tersi. Araştırma kavramı kartları karar cevabını gösterdiğinden sonuç kilitlendikten sonra okutulur.
- Süreyi ilk giriş veya işlem yapma izninde başlat. İlk söylenen cevap ile ilk doğru cevap sürelerini ayrı yaz. Sonuç yoksa durulan süreyi ve nedeni yaz. İlk iki oturumda süre bütçesini pilot olarak değerlendir.
- Girdi yüküne zorunlu tutar/tarih ve alan sayısı, adım yüküne tıklama ve manuel aritmetiği ayrı yaz. Cihaz, araç deneyimi, başlangıç durumu, görev sırası, geri dönüş ve yardım isteği not edilir.
- Tam doğru için T1’de tarih ve iki tutar, T2’de iki kapanış ve mevcut bakiye, T3’te son kesin bakiye ile koşul aranır. Bilinmeyeni sıfır saymak ya da planlı bursu bugünkü bakiye saymak kritik hatadır. Diğer eksikler kısmi kodlanır.
- Bir aday akış daha kolay görünse bile aynı doğru cevap oranını ve bu iki kritik hatayı saha verisinde kontrol et. Katılımcı sayısı keşif içindir. Mobil ve tam çevrimdışı ilk açılış ayrı cihaz deneyi olarak kalır.

**Bağımsız tekrar.** Yeni boş Actual bütçesinde orijinal kart, ardından ikinci kart uygulanabilir. Aynı tablonun defter sonucu, uygulama çıktısı, varsa sapma ve arayüz adımı bağımsız araştırmacı tarafından kaydedilir. Bu rapordaki denetim hazırlığı dış inceleme olarak işaretlenmez.
