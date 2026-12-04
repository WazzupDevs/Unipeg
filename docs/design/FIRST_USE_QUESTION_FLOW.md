# İlk kullanım — Sorudan ilk harcama cevabına

3 Aralık 2026 (TSİ). İlk ekranın onaylı önceliği **“Bugün açık vermeden ne kadar harcayabilirim?”**. Aşağıdaki soru sırası ve hesap ufku R03/R07’de sınanacak tasarım adaylarıdır. Ekran metinleri ve tutarlar sentetik örneklerdir.

## İlk üç soru

| Sıra | Ekrandaki soru | Cevap ve devamı |
|---|---|---|
| 1 | **Şu anda harcayabileceğin ne kadar paran var?** | Tek tutarla başla, para birimini düzenlenebilir göster. Öğrenci isterse nakit ve banka bakiyesini ayrı ekleyebilir. Başlangıç tutarı bilinmiyorsa bir bakiye tahmini üretilmeden tarihli giderler girilebilir. Kullanıma kapalı para ve kart limiti bu alana dahil edilmez. |
| 2 | **Bir sonraki paran ne zaman gelecek?** | Öğrenci biliyorsa günü ve tutarı girer, bilmiyorsa bunu belirtebilir. Tarih biliniyorsa ilk kısa hesap, bugün ile gelirin gerçekleşeceği varsayılan andan hemen öncesini önerir. Burs ve vade aynı güne geliyorsa ilgili sıra ayrıca ele alınır. Gelir günü bilinmiyorsa kullanıcı “Bir ödeme gününe kadar” veya “Bir tarih seç” ile süreyi belirleyebilir. |
| 3 | **O zamana kadar hangi ödemelerin veya harcama planların var?** | Her kalemde tutar, gün ve “Ödenmesi gerekiyor / planlı ama değişebilir” seçimi. “Başka ödeme yok” ve “Henüz hepsini bilmiyorum” ayrı cevap. Seçilen tarihe kadar gelebilecek başka bir geliri öğrenci ekleyebilir. Gelir planlı olarak işaretlenir. |

Bu üç soru, üç giriş ekranı gerektirmez. Vadeler listesi birden fazla kalem içerebilir. Karar için gerekli tutar, tarih ve dönem kapsamı biliniyorsa ilk sonuç gösterilir. Sonuçla birlikte **hesabın bitişi** ve **o hesaba katılan gelir varsayımı** görünür olur. Bitiş sonraki gelirin öncesiyse, daha sonra ödenecek bir gider için kullanıcı süreyi uzatabilir. Sonraki gelirle aynı güne rastlayan vade ayrıca gösterilir. Bilinmeyen sıra, o vadenin karşılanmış olduğunu varsaydırmaz. Örnek kartın 8. gün sonucu bu genişletilmiş süreyi kullanır. [Aylık, okul dönemlik ve 12 aylık plan](BUDGET_PLANNING_PERIODS.md), aynı takvimi farklı tarih aralıklarında gösteren tasarım adaylarıdır.

## Etkilediğinde açılan sorular

| Tetikleyici | Sorulacak bilgi | Cevap belirsizse |
|---|---|---|
| Beklenen gelir aynı gün bir ödemeyle çakışıyor | “Hangisi önce gerçekleşecek?” | “Gelir önce” ve “ödeme önce” ayrı hesaplanır. Önce/sonra sonucu değiştirmiyorsa ek soru atlanır. |
| Öğrenci birikim hedefi seçiyor | “Ne kadar ayırmak istiyorsun? Ne zamana kadar?” | Paranın bugün ayrılması, ileride ayrılmasından farklıdır. Hedefin tarihi bilinmiyorsa harcama payına etkisi ancak varsayım belirtilerek gösterilir. |
| Öğrenci bir kartlı harcamayı deniyor | “Kartta kullanılabilir limit ne kadar? Bu alışveriş hangi ödemeye eklenecek?” | Bilinen kart boşluğu ayrı gösterilir. Ekstre tutarı veya vadesi eksikse gelecekte ödemeyi karşılayıp karşılayamayacağı koşullu kalır. |
| Öğrenci iade veya başka para birimindeki bakiyeyi kullanmak istiyor | “İade nereye ve ne zaman gelecek?” veya “Çevrilen para hangi gün kullanılabilir?” | İade erken/geç durumu veya ayrı para birimlerindeki bakiyeler gösterilir. [Kart, iade ve kur örnekleri](../research/R04-card-refunds-currencies.md) |
| Aday harcama eklemeden açık oluşuyor | “Bu planlardan hangisinin tutarı veya tarihi değişebilir?” | Yalnız esnek işaretli veya kullanıcı doğrulamalı kalemler değişir. Temel giderler korunduğunda açık sürüyorsa gün ve tutar gösterilir. |
| Öğrenci yemeği, kirayı veya ulaşımı başkasının karşıladığını söylüyor | “Bunun için sen para ödüyor musun? Ödüyorsan ne kadar ve ne zaman?” | Ücretsiz/ayni destek bağlam olarak tutulabilir. Öğrencinin nakit gideri varsa yalnız kendi payı hesaplanır. |
| Öğrenci bir fiyatı atlıyor veya geçmiş harcama bilgisinin eksik olduğunu belirtiyor | Eksik kalem ve tarihini göster. “Tutarı ekle” veya “Şimdilik bilinmiyor” seçeneği. | Son kesin nokta ve bu kaleme bağlı sonuç belirtilir. Eski veya harici fiyat kullanılan ayrı senaryonun dayanağı görünür olur. |

Şehir, kampüs, konaklama biçimi, alışkanlık geçmişi ve katalog katkısı bu kişisel ilk hesabın zorunlu girdileri olarak sınanmıyor. Bunlar ancak kullanıcının açtığı başka bir özelliğe bilgi sağladığında veya örneğin kendi kira payını tarif etmesine yardım ettiğinde gündeme gelir. Açık onaylı ürün politikası ve saklama tasarımı ilgili araştırma kararlarında ele alınır.

## İlk sonuç örnekleri

| Girdi | Ekran örneği |
|---|---|
| 600 TL mevcut, 5. güne kadar 100 TL ulaşım + 150 TL etkinlik + 300 TL zorunlu ödeme | **Bugün 50 TL’ye kadar.** “5. günkü ödeme dahil. 50 TL harcarsan o gün 0 TL kalır.” |
| Aynı plan, 30 TL bugün birikime ayrılıyor | **Bugün 20 TL’ye kadar.** “30 TL birikim ve 5. günkü ödeme hesaba katıldı.” Öğrenci günlük dağılımı ayrıca görebilir. |
| Aynı plan, etkinlik tutarı bilinmiyor | **Kesin bir tutar hesaplayamadık.** “2. gün ulaşımdan sonra 500 TL kalıyor. Etkinlik için 200 TL’yi aşarsan 5. güne kadar açık oluşur.” Bu koşul kahvesiz temel planı anlatır. |
| Aynı plan, 6. gün bursu 10. güne kayıyor ve ufuk 8. gün sonuna uzuyor | **8. gün 70 TL açık.** “Bugün ek bir harcama yapmasan da temel giderle bu açık oluşuyor.” 150 TL etkinliği öğrenci esnek tespit ederse yeni tarihiyle simüle edilir. |
| Bugün 100 TL nakit, 150 TL boş limit, 120 TL aday kart harcaması | **Kartta bugün 30 TL limit kalır.** “Bugünkü nakit 100 TL. Örnek ekstre tarihinde 70 TL eksik kalır.” [Ekstre defteri](../research/R04-first-screen-ledgers.md#3-kart-limiti-ve-gelecek-ayın-ekstresi) |

## Puanlama için ilk kullanım kontrolleri

- Öğrenci ilk cevabın ne zamana kadar geçerli olduğunu, beklenen gelirin hesaba hangi koşulla katıldığını ve eşiğin aşıldığı günü yardım almadan anlatabilmeli.
- Temel görevde kart, birikim veya konum girdisi açmadan sonuç okunabilmeli. Ek soru ancak seçilen senaryoyu veya sonucu etkilediğinde çıkmalı.
- Bilinen sıfır, mevcut açık ve eksik veri üç farklı sonuç olmalı. Boş fiyat, gelir günü bilinmiyor ve eksik gider listesi durumlarının her birini gözlem formunda ayrı kaydet.
- R01’in süre ve giriş yükü puanlamasıyla ilk söylenen cevap, ilk doğru cevap, yönlendirme ve zorunlu alan miktarı ölçülebilir. Bu taslakta öğrenci oturumu yapılmadı. [R01 kıyas düzeni](../research/R01-repeatable-benchmark.md#saha-için-eşdeğer-ikinci-kart-ve-ölçüm)
