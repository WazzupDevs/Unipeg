# Sınır durumları

Aşağıdaki beklentiler tasarım ve test girdisidir. Çalıştırılmış ürün testi statüsünde değildir. Özellik kapsamına bağlı senaryolar kapsam kararıyla izlenmeye devam eder.

| Kimlik | Senaryo | Kabul gözlemi | Ölçüt | Paket |
|---|---|---|---|---|
| E01 | Tek kullanıcı | İlk simülasyon başka hesap veya topluluk kaydı olmadan tamamlanır. | A01 | R03, R07 |
| E02 | Yerel veri boş | Kişisel fiyatla sonuç gösterilir. Harici seçenek için boş durum görünür. | A01, A06 | R05, R06 |
| E03 | İnternet yok | Uçak modunda kişisel giriş, yeniden açma ve simülasyon test edilir. | A02 | R07, R11 |
| E04 | Sunucu erişilemiyor | Yerel hesap aynı sonucu verir. Uzak işlevin erişim durumu açıklanır. | A02 | R11 |
| E05 | Fiyatlar kısmen bilinmiyor | Eksik gider açıkça işaretlenir. Bilinmeyen tutar sıfıra dönmez. | A03, A12 | R03, R05, R07 |
| E06 | Yanlış veri | Yanlış tarih/tutar düzeltilir. Yeniden hesaplanmış sonuç düzeltmeyi yansıtır. | A03, A05, A12 | R03, R04, R07 |
| E07 | Birkaç gün kayıt yok | Son güncelleme görünür. Eksik günler harcamasız gün gibi sunulmaz. | A03, A12 | R03, R07 |
| E08 | Sonraki gelir tarihi bilinmiyor | Bilinmeyen tarih ayrı görünür. Kullanıcı tarih aralığı veya gelirsiz ufukla koşullu hesap alabilir. | A04 | R04, R05 |
| E09 | Burs gecikiyor | Gerçek bakiye korunur. Gecikme senaryosunda yeni açık tarihi görünür. | A04, A05 | R04, R05 |
| E10 | Ani para girişi | Gerçekleşme bir kez sayılır. Önceki beklenen kayıt aynı olay olarak uzlaştırılabilir. | A04, A05 | R04 |
| E11 | Büyük beklenmedik gider | Minimum bakiye ve ilk açık yeniden hesaplanır. Etkilenen vade izlenir. | A04, A05 | R04, R05 |
| E12 | Zorunlu ihtiyaçlar karşılanamıyor | Açık, tarih ve karşılanamayan ihtiyaç görünür. Uygun plan yoksa sistem bunu açıkça söyler. | A05 | R02, R04, R05 |
| E13 | Birikim istemeyen kullanıcı | Birikim ve isteğe bağlı tampon girilmeden kişisel karar tamamlanır. | A01, A05 | R03, R05, R07 |
| E14 | Aile desteği değişiyor | Ayni destek nakit olarak sayılmaz. Geçerlilik tarihinden sonraki plan güncellenir. | A03, A04 | R03, R04 |
| E15 | Üniversite veya şehir değişimi | Katalog bağlamı değişir. Önceki kişisel fiyatlar kendiliğinden ezilmez. | A03, A07 | R03, R06 |
| E16 | Erasmus | Konum, dil, tarih/saat ve birden fazla para bağlamı ayrı test edilir. | A07, A12 | R03, R04, R07 |
| E17 | Para birimi değişimi | Orijinal tutar ve para korunur. Tarihli kur yoksa sessiz birleştirme yapılmaz. | A07 | R04, R11 |
| E18 | Nakit ve kredi kartı farklı | Kredi limiti nakit sayılmaz. Kart harcaması ve ekstre ödemesi aynı ekonomik gideri iki kez artırmaz. | A04 | R04 |
| E19 | İade ve iptal | İade gerçekleştiği zamana, iptal ilgili olaya bağlanır. Tekrar deneme bakiyeyi iki kez değiştirmez. | A04 | R04, R11 |
| E20 | Arkadaşların ekonomik tercihleri farklı | Ortak seçenek herkese uygun değilse kişisel tutarlar açıklanmadan alternatif görülür. Sosyal özellik varsa test edilir. | A08 | R08 |
| E21 | Sahte fiyat katkısı | Doğrulanmamış veya şüpheli katkı güvenilir resmî etiket alamaz ve kişisel fiyatı değiştiremez. | A06 | R06, R08 |
| E22 | Sponsorlu fiyat manipülasyonu | Sponsor kaydı karar sıralamasını ve daha ucuz organik seçeneğin erişimini değiştirmez. | A09 | R05, R06, R09 |
| E23 | Fiyat güncelliği kayboldu | Gözlem ve geçerlilik işaretlenir. Uygun olmayan kayıt güncel fiyat gibi gösterilmez. | A06 | R06 |
| E24 | Telefon kaybı | Seçilen saklama modelinin kurtarma veya kayıp davranışı ve yetkisiz cihaz erişimi test edilir. | A10 | R10, R11 |
| E25 | Hesap ve veri silme | Seçilen modelde etkin depolar, önbellek ve yedek politikasındaki silme kapsamı doğrulanır. | A10 | R10, R11 |
| E26 | Reşit olmayan kullanıcı | Yaş kararına göre erişim ve sosyal davranış kısıtları doğrulanır. Açık bir moderasyon/temas beklentisi kaydedilir. | A08, A10 | R08, R10 |
| E27 | Bir gecede yüksek trafik | Tasarımın onaylı trafik senaryosu, kota, maliyet, uzak işlevin kısıtlanması ve yerel süreklilik ölçülür. | A02, A11 | R11, R12 |
| E28 | Uzun süre sıfır gelir | Kullanıcı yok ve ücretsiz aktif kullanıcı var senaryolarında zorunlu maliyet, çıkış yolu ve güvenlik etkisi hesaplanır. | A11 | R09, R11 |

[Test ölçütleri](ACCEPTANCE_CRITERIA.md) · [Gereksinim izlenebilirliği](../design/REQUIREMENTS_TRACEABILITY.md).
