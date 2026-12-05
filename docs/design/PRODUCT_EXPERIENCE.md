# UniPeg ürün tasarımı

**5 Aralık 2026, sürüm 0.8.0.** UniPeg öğrencinin haftasını planlamasını, bir öğrenci etkinliği veya günlük harcama için karar vermesini, gerçekleşen harcamayı izlemesini ve ertesi gün güncel bütçesine dönmesini sağlar.

## Kullanım akışı

| An | Ekran | Girdi ve sonuç |
|---|---|---|
| İlk kullanım | Defter ve Keşfet | Öğrenci bakiyesi, yaklaşan gelir ve ödemelerle kişisel defter açabilir. Bilinmeyen tutar boş kalabilir. Kampüs isteğe bağlıdır. Öğrenci defter açmadan Keşfet’e girebilir, kendi kampüsünü ve yerlerini kaydedebilir. |
| Günlük bakış | Bugün | İlk kart, bugün açık vermeden harcanabilecek tutarı veya açığı gösterir. Sıradaki ödeme, yedi günlük etkinlik görünümü, gelir/ödeme kaydı ve Keşfet bağlantısı aynı yüzeydedir. |
| Gelecek para | Plan → Bütçe | Ay, okul dönemi veya 12 ay. Burs gecikmesi, zorunlu ödeme, birikim hedefi, nakit/kart ve seçenek kıyası mevcut defterle hesaplanır. |
| Yer ve plan bulma | Keşfet | Kampüs, yer, etkinlik, favoriler, ücretsiz giriş ve bilinen giriş bedelinin harcama payına uyumu. İlk kaynaklı yerler Esentepe/Serdivan ve Westend. Kendi kampüsü listelenmeyen öğrenci ülke ve şehri serbest girebilir. |
| Ziyaret planı | Keşfet → Bütçende dene | Bilet veya yemek, gidiş-dönüş ve ek masraf. Ziyaret günü ve ödeme günü ayrı. İki senaryo aynı tarihe kadar hesaplanır. Bilinen ve aynı para birimindeki benzer seçenek, yol ve ek masraf varsayımı yazılarak kıyaslanabilir. |
| Katılım | Plan → Takvim | Haftalık, tüm bekleyenler ve geçmiş. Nakit veya kartla ödeme, tarih değişimi, katılım, iptal, geri alma ve tekrar planlama. Katılım ile ödeme iki ayrı bilgi. |
| Arkadaşla planlama | Takvim → Davet hazırla | Yer adı, ziyaret tarihi ve konum notunun önizlemesi. Android/iOS paylaşım ekranını öğrenci kendi seçimiyle açar. |
| Düzenleme | Ayarlar | Dil, defter, kişisel tutarlar, birikim ve kart bilgileri. 52 para birimi ve TR/EN/DE metinleri. Her defter tek para birimi kullanır. |

## Takvim ve bütçe kuralları

- Ziyaret kaydında kaynak yerin kimliği, öğrenci tarafından girilen ziyaret tarihi, konum ve ilk maliyet bileşenleri saklanır. Tutar değişirse ilk tahmin ve gerçekleşen harcama ayrı görünür.
- Ücretsiz plan takvime eklenebilir. Sıfır ödemeli etkinlik gecikmiş ödeme listesine girmez. Bilinmeyen giriş bedeli için tutar belirlenene kadar maliyet sonucu gösterilmez.
- Nakit ödeme, var olan planlı işlemi gerçekleşen işleme dönüştürür. Öğrenci tutarın mevcut bakiyesinde zaten olup olmadığını seçer.
- Kartla ödeme kaydı aynı işlem içinde ziyaretin nakit yükünü kapatır ve satın almayı yeni veya mevcut ekstreyle eşler. Mevcut kart kullanımına ve ekstreye dahil olma ayrı sorulur. Son işlem geri alındığında bağlantılı iki kayıt birlikte düzelir.
- Ön ödeme etkinliği takvimden çıkarmaz. Katılım günü gelince öğrenci tamamlayabilir. Ödenmemiş bir planın iptali planlanan gideri kaldırır. Ödenmiş planın iptalinde işlem kaydı kalır ve varsa iade ayrı işlenir.
- Farklı para birimindeki fiyatı öğrenci aktarmadan önce defter biriminde yeniden girer. Para birimi ölçeği tamsayıyla uygulanır. JPY sıfır, TRY iki, KWD üç ondalık basamak kullanır. Dil değişikliği tutarı veya birimi değiştirmez.

## Veri yüzeyleri

| Veri | Sahip ve erişim | Genişleme koşulu |
|---|---|---|
| Bütçe, kişisel yerler, ziyaretler | Yerel defter. Davet metnine bakiye, harcama, borç veya gelir eklenmez. | Cihazlar arası taşıma için isteğe bağlı kurtarma ve şifreli yedek tasarımı D07/D10 kapsamında. |
| Kamuya açık kampüs dizini | Başlangıç kayıtlarında yer kimliği, kategori ve birincil bağlantı. Yayınlanan fiyat girdisi için kaynak, gözlem/son geçerlilik günü, öğrenci koşulu ve kullanım izni gerekir. | Üniversite ve şehir eklemek paket bazında ilerler. Eski fiyatın güncellik durumu, etkinlik iptali ve kaynak geri çekme kapsanır. |
| Öğrenci fırsatları | İndirim türü, net tutar, geçerlilik, kanıt ve yararlanma koşulu. Öğrenci koşulu kişisel kayıt olarak tutulabilir. | Kurum/işletme teklifleri ve düzenli güncelleme için veri izni ve doğrulama sorumlusu belirlenir. |
| Paylaşım | Öğrenci seçtiği planın davet metnini önizler ve alıcıyı kendi paylaşım aracında seçer. | Çok kişili plan eşleme ve açık topluluk için D08/D09. |
| Gelir | Ücretsiz kişisel çekirdek mevcut. Üniversite lisansı, öğrenciye açıkça gösterilen işletme fırsatı ve isteğe bağlı ek özellikler aday. | Ticari görünürlük, fiyat, ödeme davranışı ve destek maliyeti araştırılır. Sponsor etkisi kişisel bütçe hesabına ve organik yer sırasına taşınmaz. |

## Uçtan uca kabul

1. 0.7 defterinde 300 TL bakiye ve kişisel kampüs seçimi. 0.8 açılışında başlangıç bakiyesi ve kayıtlar aynı.
2. Öğrenci sinema veya kişisel etkinlik seçip 180 + 60 + 120 TL önizler. Takvime 8 Aralık, ödeme planına 5 Aralık düşer. Bugün ekranı aynı ziyarete döner.
3. 340 TL kartla ödendiğinde nakit 300 TL olarak kalır ve yeni ekstre görünür. Geri alındığında kart kaydı ve güncelleme birlikte çözülür. 250 TL nakit olarak kaydedildiğinde bakiye 50 TL olur. Ziyaret hâlâ bekler.
4. Ziyaret taşınır, günü gelince katılım tamamlanır, geçmişten aynı yer yeniden açılır. İptal edilen veya tamamlanan planın ödeme durumu kendi kaydına göre korunur. Ücretsiz etkinlik takvime eklenince 50 TL bakiye değişmez.
5. Davet önizlemesinde yalnız yer adı, tarih ve konum yer alır. JPY defteri ondalık girişi reddeder ve 5.000 JPY’yi korur.

[Uygulama ve yeniden çalıştırma](../../app/README.md#080-bugün-keşfet-takvim-ve-defter-akışı) · [Kampüs veri sınırları](CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md) · [Gelir seçenekleri](../finance/REVENUE_OPTIONS.md)
