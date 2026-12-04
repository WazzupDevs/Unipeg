# Kabul kriterleri

Phase 0'da ürün davranışı için taslak ölçütler. Ürün testleri geliştirme kapısı sonrasında yürütülür. Sayısal UX ve kapasite eşikleri ilgili araştırma ve sahip kararıyla belirlenir.

| Ölçüt | Alan | Doğrulama | İlke | Sınır durumu örnekleri |
|---|---|---|---|---|
| A01 | Kişisel çekirdek | Yalnız kullanıcı, boş katalog/sosyal veri ve birikim hedefi olmadan kişisel girdiyle ilk karar sonucuna varır. | P03, P05 | E01, E02, E13 |
| A02 | Çevrimdışı çalışma | Aynı yerel girdiler çevrimdışı ve uzaktaki servis kapalıyken aynı hesap sonucunu verir. Yerel kayıt yeniden açılır. | P05, P08 | E03, E04, E27 |
| A03 | Veri bütünlüğü | Bilinmeyen, sıfır, uygulanamaz ve kaydedilmemiş girdiler ayrılır. Düzeltme izlenir. Harici fiyat kişisel fiyatı ezmez. | P01, P02, P09 | E05–E07, E14, E15 |
| A04 | Nakit akışı doğruluğu | Referans defterler gerçekleşen ve beklenen olayları, ilk açığı, minimum bakiyeyi, vadeyi ve çift sayım kontrollerini doğrular. | P02, P10 | E08–E11, E14, E18, E19 |
| A05 | Açıklanabilir karar | Örnek giderin neyi, ne zaman ve ne tutarda değiştirdiği gösterilir. Gerçekleşen hareket yeniden hesaplanır. Sert ihtiyaç ihlali kabul edilmez. | P03, P04, P10 | E06, E09–E13 |
| A06 | Harici fiyat kalitesi | Harici gösterim kaynak, gözlem/geçerlilik, ölçü, öğrenci koşulu, lisans ve doğrulama durumunu izler. Tekilleştirme ve eskime test edilir. | P01, P02, P05 | E02, E21, E23 |
| A07 | Global davranış | Farklı yerel biçim ve para bağlamındaki tutarlar korunur. Kur şartı görünür. Konum değişimi yanlış kişisel güncelleme üretmez. | P06 | E15–E17 |
| A08 | Özel ve sosyal ayrımı | Sosyal özellik kullanıma alınırsa, davet ve sonuçlar yalnız izinli alanları açar. Tekrarlayan ve küçük grup sorgularının çıkarım riski test edilir. | P05, P11, P12 | E20, E26 |
| A09 | Sponsor bağımsızlığı | Sponsor eklendiğinde aynı kişisel girdide finansal öneri ve organik seçenek sıralama koşulları korunur. Özel veri akışı denetlenir. | P04, P11 | E22 |
| A10 | Silme ve kurtarma | Onaylı yerel/uzak modelde cihaz kaybı, yedek, silme, özel erişim ve yaş kuralları doğrulanır. | P08, P11, P12 | E24–E26 |
| A11 | Sürdürülebilir maliyet | Kullanıcı yok, uzun süre gelir yok ve trafik sıçraması durumları ayrı modellenir. Maliyet, kota ve erişilebilirlik ölçülür. | P07 | E27, E28 |
| A12 | Sade ve erişilebilir akış | Kullanıcı ilk karar etkisini yönlendirmesiz anlatır. Risk sadece renkle iletilmez. Soru, güncelleme ve bildirim yükü ölçülür. | P04, P09 | E05–E07, E16 |

## Araştırma ve geliştirme kabulü

- Araştırma özeti, yöntem, kaynak, alternatif, risk, maliyet, sınır, öneri, açık karar ve doğrulama bölümleri hazır olmalı. [Araştırma şablonu](../templates/RESEARCH_TEMPLATE.md).
- Karar önerileri açık onay kaydı olmadan statü değiştirmez. [Decision Register](../decisions/DECISION_REGISTER.md).
- Ürün ve mimari bağımsız denetimi, senaryo kapsamı ve sahip onayı geliştirme öncesi kapıdadır. [Yol haritası](../management/ROADMAP.md).
- Her ürün testi girdi, beklenen ve gözlenen sonuç, platform/versiyon, kanıt, durum ve ilgili karar kimliğini tutar. [Sınır durumları](EDGE_CASE_REGISTER.md).

[İlk cihaz kabul listesi](FIRST_DEVICE_ACCEPTANCE.md) altı referans vaka ve mahremiyet/kurtarma sınamalarını uygular.

[Kısa harcama ve dönem planı için ortak defter](CROSS_PERIOD_BUDGET_REVIEW.md) A03, A04, A05 ve A12 araştırma tekrarını sağlar.
