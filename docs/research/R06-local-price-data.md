# R06 — Global yerel fiyat veri ağı

- **Durum** — IN_PROGRESS
- **Tarih (TSİ)** — 2026-12-03
- **Kararlar** — D06, D09, D10, D13. Bağımsız ve hak incelemesi açık.

## 1. Yönetici özeti

Sakarya ve Frankfurt’ta resmî yemek kaynağı bulunuyor. Aynı veri kalitesi yok. Sakarya’nın bağlı tarifesi eski dönem, Frankfurt menüsü tarih ve öğrenci koşulu içeriyor. Ulaşım örneğinde Sakarya hat tarifesi ve Frankfurt dönem bileti farklı ödeme birimi taşıyor. Pilot katalog için izin, geçerlilik ve karşılaştırılabilirlik ayrı değerlendirilir.

## 2. Araştırmanın kapsamı

Kampüs kimliği, hizmet noktası, yemek ve ulaşım örnekleri, izin ve güncellik. Şehir/ülke endeksi, canlı çekim hattı ve kapsamlı fiyat envanteri açık.

## 3. Araştırma soruları

- Aynı işletmenin birden çok kampüste sayılması nasıl önlenir?
- Tarih, porsiyon, indirim, öğrenci uygunluğu ve hak ayrı tutulabiliyor mu?
- Gözlem erişimi ile yeniden yayın hakkı nasıl ayrılır? Kaynak değişirse ne olur?
- Kullanıcının kişisel fiyatı ve boş katalog durumunda kararın nasıl sürdüğü doğrulanabilir mi?

## 4. Mevcut çözümler

Kurum tarifesi, işletmeci menüsü ve ayrı lisanslı harita verisi farklı kapsamda. Kaynaklardan tek format veya aynı tazelik beklenemez.

## 5. Bilimsel, teknik veya ticari kaynaklar

S033–S035, S040, S057–S060. [Kaynak sicili](../evidence/SOURCE_REGISTER.md)

## 6. Doğrulanmış bulgular

S033 öğrenci tutarını 2023–24 için verir. S034, 2026’da Esentepe ve diğer hizmet birimlerini açıklıyor ve eski tarifeye işaret ediyor. S035, Campus Westend Mensa Casino’da günlük öğrenci menüsü yayımlıyor. OSM’de açık veri lisansı kendi veri kümesine ait. S057 hat tarife ve çoğaltma koşulu, S058–S060 dönem katkısı, bilet geçerliliği ve kapsamı için birincil kanıttır. [Kampüs matrisi](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#iki-kampüs-iki-veri-örneği) · [Ulaşım kıyası](R06-campus-transit.md)

## 7. Alternatif yaklaşımlar

Resmî sayfaya bağlantı, izinli küçük kampüs kataloğu veya izinli topluluk katkısı. Açık harita varsa kendi lisans ve atıf şartıyla ayrı katmandır.

## 8. Avantajlar ve dezavantajlar

Bağlantı düşük bakım gerektirir, üründe sayısal karşılaştırma imkânı azdır. Küçük katalog daha çok seçenek sunar ve tazeleme yükü ekler. Topluluk genişleyebilir, doğrulama ve moderasyon maliyeti getirir.

## 9. Maliyet etkileri

Tek fiyatın zaman ve izin doğrulaması, kaynak kalkınca işlem ve kampüse göre münferit bakım ölçülecek. Otomatik kazı ve ücretli servis çalıştırılmadı.

## 10. Teknik ve ticari riskler

Eski tarifeyi güncel sanma, fiyatı yanlış alıcı grubuna uygulama, veri tabanı/görsel hakkı, gözlem çoğaltma ve harici fiyatla kişisel beyanı ezme.

## 11. Sınır durumları

Boş katalog, bilinmeyen gün, kaynak geri çekilmesi, öğrenci indiriminden yararlanamama, birden fazla kampüse hizmet eden işletme, kart yükleme ve binişin çift sayılması, önceden ödenmiş dönem hakkının ücretsiz tarife gibi işlenmesi. [Katalog işlemleri](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#katalog-kaydı-ve-yönlendirme)

## 12. Önerilen yaklaşım

Her kampüste küçük tarihli kaynak matrisi, izin teyidi ve güncellik alanı kullan. Ürün kataloğuna izinli ve anlaşılır gözlemleri aday göster. Kişisel fiyat, katalog boşken hesaplamayı sürdürür.

## 13. Önerinin gerekçeleri

Eski tarifeye yeni bir kurumsal sayfadan bağlanılması, bağlantı tarihiyle fiyat geçerliliğinin ayrı tutulmasını gerektiriyor. Günlük menü tek bir ölçülü nokta sağlar.

## 14. Diğer araştırmalarla bağımlılıklar

R10 kaynağı işleme koşullarını, R05 öneri uygunluğunu, R12 pilot kapsamını ve R11 katalog yayın yöntemini alır.

## 15. Proje sahibinin karar vermesi gereken konular

D06 veri kapsamı ve edinim yöntemi ile D13 pilot. Kaynak lisansı görüşmesi, ücret, ürün geliştirme veya kampüs teması açık yetki gerektirir.

## 16. Kabul kriterleri

- [x] İki kampüs kaynağı, hak ve tazelik sınırı ayrıldı.
- [ ] İki aday noktada güncel fiyat ve yeniden yayımlama koşulu doğrulandı.
- [ ] Çakışan işletme, boş ve eski veri uygulama testi ve bağımsız inceleme gerçekleşti.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Sakarya güncel öğrenci fiyatı ve Frankfurt günlük menüsünün katalogda yeniden kullanım hakkı açık. Arşiv dışı gözlem, yayın izni ve maliyet ölçülmedi.

## 18. Kaynakça

[S033–S035, S040, S057–S060](../evidence/SOURCE_REGISTER.md) ve [kampüs kataloğu taslağı](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md).
