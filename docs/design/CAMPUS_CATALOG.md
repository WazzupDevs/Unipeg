# Kampüs kataloğu ve haftalık keşif

6 Aralık 2026, UniPeg 0.9.0. Esentepe/Serdivan ve Goethe Westend/Frankfurt için çevrimdışı ilk katalog. Haftalık görünüm ve fiyat denemesi test prototipi kapsamındadır.

## Öğrencinin akışı

1. **Bugün → Haftalık etkinlikleri gör** veya **Keşfet → Kampüste bu hafta** seçilir. Bugünden itibaren yedi gün ve süre aralığı gösterilir. Çok günlük bir etkinlik, bitiş günü dahil görünür.
2. **Fırsatlar** geçerli, kaynaklı giriş tekliflerini gösterir. Öğrenci kartına bağlı teklif kartında koşul görünür. **Ücretsiz giriş** filtresi herkese açık, koşulsuz kaynak tutarını ve kişisel ücretsiz kaydı kullanır.
3. **Bütçende dene** seçildiğinde kaynak bedeli ayrı bilgi olarak görünür. Öğrenci tutarı ayrıca seçer. Kart/kurum koşulu varsa uygunluğunu seçmeden değer uygulanmaz. Kaynak bedeli farklı para birimindeyse öğrenci kendi biriminde tutar girebilir.
4. Öğrenci gidiş dönüş ve ek masrafları ekler. Ödeme gününe göre sonuç hesaplanır. Kalemi kaydetmeden önce toplam görünür. Kaydın tutarı, ziyaret tarihi ve ödeme tarihi yerel defterde saklanır.
5. Kayıt süresi geçmiş bir duyuruda kişi önceden kayıt yaptığını belirtebilir. Süresi dolan etkinlik aktif listelerden kalkar. Favoride arşiv durumu ve kaynak bağlantısı kalabilir.

## Katalog içeriği

| Kapsam | 6 Aralık anlık görüntüsü | Kaynak |
|---|---|---|
| Esentepe/Serdivan | 4 tarihli duyuru. 7 Aralık konseri, 10–11 Aralık halk oyunları kongresi, 16 Aralık Fen Fakültesi etkinliği, 19 Aralık Serdivan gösterisi. | S079–S082 |
| Frankfurt/Westend | 5 tarihli duyuru. 7–8 Aralık kampüs etkinlikleri, 9–11 Aralık RMU programı ve 12 Aralık Museum Giersch programı. Cornelia Goethe Salon duyurusundaki son kayıt tarihi 30 Kasım. | S083–S086 |
| Tarihli fiyat gözlemi | 12 Aralık Museum Giersch sanat buluşması ücretsiz. Müzenin normal ziyaretinde geçerli Goethe öğrenci kartıyla ücretsiz giriş ayrı koşul olarak kayıtlı. | S086–S087 |
| Başlangıç yerleri | Önceki yedi yer ile Frankfurt'taki dört yeni yer bağlantısı. | S035, S072–S077, S087–S088 |

Beslenme ve etkinlik bedeli, açık ve tutarlı birincil kanıt bulunamadığında bilinmiyor olarak kalır. SAÜ konser sayfasının bir sürümünde arama özeti 21 Aralık, açılan sayfa 26 Kasım gösterdiği için o kayıt kataloğa alınmadı. Esentepe için doğrulanabilir güncel kurum tarifesi bulunmadığından üçüncü taraf yemek fiyatı eklenmedi.

## Güncelleme ve geri çekme

- Kaynak sicilindeki doğrudan düzenleyici sayfasından ad, yer, tarih, erişim ve varsa bedelin koşulu doğrulanır. Yalnız gerekli olgular ve bağlantı aktarılır. Poster, açıklama metni, fiyat listesi ve menü alınmaz.
- Kayıt kimliği tekrar kullanılır. Düzeltmede aynı kimliğin tarih, son kontrol günü veya koşulu güncellenir. Geri çekilen duyuru `withdrawn` olarak işaretlenir.
- Tarihli duyuru, bitiş günü veya son kaynak kontrolünden 21 gün geçince aktif listeden kalkar. Fiyat ayrı geçerlilik aralığı kullanır. Museum Giersch sürekli ziyaret koşulunun 20 Aralık sınırı uygulamanın yeniden kontrol eşiğidir. Etkinlik duyurusu ve fiyat koşulu birbirinden bağımsızdır.
- Daha eski APK'da güncel paket olmayabilir. Haftalık ekranda kurumun resmi takvim bağlantısı erişilebilir. Bu prototip paket içeriğini yeni derlemeyle günceller.
- Duyuru geriye dönük değiştiğinde cihazdaki etkinlik planı ve defter tutarı korunur. Favorinin kimliği kendiliğinden harcama yaratmaz. Cihazda kayıtlı kişisel fiyat, katalogdan yazılmaz.

## Kabul denetimi

Yerel sentetik defterle iki kampüs, yedi gün sınırı, çok günlük etkinlik, son kayıt, geri çekilmiş kayıt, ücretsiz giriş, koşullu öğrenci girişi, fiyat tarihinin geçmesi ve plan kaydının korunması sınanır. Uygulama gerçek bir bilet satın alma veya etkinlik kayıt talebi göndermez.

[Kaynak sicili](../evidence/SOURCE_REGISTER.md) · [Uygulama](../../app/README.md#090-kampüste-bu-hafta)

## 0.10 dosya ile katalog yenileme

Keşfet'te **Katalog paketi yükle** seçilir. Paket sayfası dış tarayıcıda açılır. İndirilen JSON dosyası sistem seçicisiyle alınır. Önizleme paket tarihini, sürümünü, ilk kayıtları ve geri çekme sayısını gösterir. Onay kataloğu cihazda ayrı bir kayda yazar. Var olan defter, plan, favori ve kişisel yerler ayrı kalır.

Paket biçimi `schema: 1`, artan pozitif `revision`, `issuedOn`, `entries` ve `withdrawn` alanlarından oluşur. Paket tek bir güncel ek kümesidir. Bir sonraki dosyada korunacak ek kayıtlar ve kaldırma kimlikleri tekrar yer alır. Uygulama en çok 128 KB ve 150 kayıt/kaldırma kabul eder. Tarihleri, benzersiz kimlikleri, para birimini, giriş kapsamını ve izin verilen HTTPS kaynak alanlarını kontrol eder. Bir kaydın hatası tüm paketin uygulanmasını engeller. Dosya yükleme prototipinde kaynak tanımı ve kullanıcı önizlemesi vardır. İmza, otomatik indirme ve üretim dağıtım politikası D06/D10/D12 kapsamında kalır.

Paket kaydı kişisel bir yerle çakıştığında kişisel yer önde kalır. Kaldırma yalnız genel kataloğu etkiler. Bozuk yerel katalog okunursa derlemeyle gelen kaynak kayıtları açılır. [İlk güncelleme paketi](../../app/catalog-packs/unipeg-campus-01.json) 14, 18 ve 25 Aralık tarihli üç birincil kaynak bağlantısı içerir. Bu duyuruların giriş bedeli bilinmiyor.

## 0.10 toplam bütçeye göre keşif

Öğrenci defterinin para biriminde bir üst sınır, gidiş-dönüş ve ortak ek masraf tahmini girer. Tarihli kayıtlar bugünden sonraki altı günü kapsar. Güncel giriş bedeli, yol ve ek masraf biliniyorsa toplam bütçeyle karşılaştırılır. Eksik bedel, farklı para birimi veya teyit edilmemiş öğrenci uygunluğu ayrı gösterilir. Ücretsiz ulaşım veya ek masraf için açıkça sıfır girilebilir. Ortak tahmin seçeneklere eşit uygulanır ve ziyaret ekranında değiştirilebilir.

Sıralama bilinen toplamdan başlar. Seçim, girilen yol ve ek masrafı ziyaret ekranına taşır. Kaynak giriş bedeli öğrenci seçtiğinde uygulanır. Tahmini toplam takvime eklendiğinde var olan 0.9 plan akışına girer.
