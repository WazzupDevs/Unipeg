# UniPeg cihaz prototipi

UniPeg çevrimdışı bir kişisel bütçe defteri açar. 0.12.0 Bugün, Plan/Takvim, Keşfet ve Ayarlar akışlarını düzenler. 1 Ocak–31 Mart 2027 tarihli sentetik defter **Örneklerle dene → Örnek defteri aç** yolundan denenebilir. Türkçe, İngilizce ve Almanca arayüz sistem yazı tipini kullanır.

## Çalıştırma

Node 22 veya üstü gerekir. Android için JDK 21, SDK Platform 36, Build-Tools 35.0.0 ve 36.0.0, NDK 27.1.12297006 ve CMake 3.22.1 kullanılır. Derleme betiği Expo'nun Gradle sürümünü kullanır ve React Native'in eski araç zinciri eklentisini Gradle 9 ile uyumlu sürüme yükseltir. iOS cihaz derlemesi macOS ve Xcode gerektirir.

```sh
npm ci
npm run typecheck
npm test
npm run preview
npm run android:apk
npm run android:verify
```

- `preview` komutu yerel bir statik web önizlemesi üretir. Android ve iOS'taki SQLite kayıt yoluyla web önizlemesindeki yerel tarayıcı kaydı ayrıdır.
- `android:apk` bağımsız ARM64 paketini `android/app/build/outputs/apk/release/` altında üretir. İlk cihaz paketi test anahtarıyla imzalanır ve geliştirme sunucusuna ihtiyaç duymaz.
- iOS kaynakları aynı ekran ve hesap kodunu kullanır. Mac üzerinde `npm run ios` ile yüklenebilir cihaz/simülatör derlemesi denenir.

Android yapılandırmasında ağ ve harici dosya izinleri kaldırılır. 0.1.0 tercihi ve örnek senaryo korunur. 0.2.0 defterleri tek doğrulanmış işlemle ayrı SQLite tablosuna yazılır. Hesaplama ve kayıt çevrimdışı yürür. Gerçek cihaz performansı, işletim sistemi yedeği ve geri yükleme davranışı ayrı [cihaz kabul planında](../docs/testing/FIRST_DEVICE_ACCEPTANCE.md) doğrulanır.

## 0.12.0 arayüz yerleşimi

- Bugün'de **Harcama dene**, hesabın ayrıntısı ve sıradaki işleme doğrudan bağlantı. **Plan → Bütçe planı / Takvim** geçişinde bütçenin son seçilen dönemi korunur.
- Keşfet'te **Filtreler** ve **Yerler ve katalog** açılır. Ayarlar'da yedek, dil ve defter ayrı gruplarda. Silme işlemi **Defter ayrıntıları** içinde onaylanır.
- 75 otomatik test ve TypeScript geçti. 0.11 defteriyle 320/390 piksel arayüz, üç dil, harcama, takvim, kampüs paketi ve şifreli yedek akışları denendi. Tekrar için `python scripts/verify-interface.py <0.11-web> <0.12-web>`.
- Android ARM64 APK, sürüm kodu 12 ve 0.11 ortak test imzası. Dosya 27.990.502 bayt, SHA-256 `ed1b539f199d7a67ec818c4c438a989020384d35d7a458f85a25734115064776`. iOS Hermes kod paketi üretildi. Fiziksel cihaz testi ve iOS cihaz imzası açık.

## 0.11.0 şifreli yedek

- **Ayarlar → Şifreli yedek → Yedek oluştur** yolundan parola belirle ve dosyayı cihazda bir konuma kaydet.
- **Yedekten geri yükle → Yedek dosyası seç → Yedeği doğrula** yolundan aç. Tarihi ve kayıt adetlerini kontrol et. **Kayıtları değiştir ve geri yükle** cihazdaki kişisel kayıtların yerine yedekteki kayıtları koyar.
- 75 otomatik test ve TypeScript geçti. Önizleme 0.10 verisini, yanlış parolayı, bozuk dosyayı, iptali, kayıt değişikliği denetimini, temiz profilde geri yüklemeyi ve üç dili kapsadı. Android ARM64 paketinin test imzası 0.10 ile aynı. iOS Hermes kod paketi hazır.
- Android 9 x86_64 emülatörde ağ kapalıyken sistem seçicisiyle dosya kaydedildi. Aynı dosya yanlış parolayla reddedildi ve doğru parolayla onaylanarak geri yüklendi.
- Android APK 27.984.858 bayt, sürüm kodu 11, SHA-256 `18e098784102c89f44eb5913361d3ce5e7e8b0e10138e8c3cfc8e6fbd2a4b005`.
- [Dosya biçimi, platform kapsamı ve kabul adımları](../docs/design/LOCAL_BACKUP.md)

## 0.10.0 katalog paketi ve toplam bütçe

[İlk katalog paketini](catalog-packs/unipeg-campus-01.json) indir. **Keşfet → Katalog paketi yükle → JSON dosyası seç → Paketi uygula** akışını kullan. Yüklü dosya, cihazdaki kişisel kayıtları koruyarak yeni kampüs duyurularını ekler.

**Keşfet → Toplam bütçeme göre** bölümünde üst sınırı ve planladığın yol/ek masrafı gir. Ücretsiz kalem için sıfır yaz. Seçenekler bütçeye uyan, maliyeti belirsiz ve bütçeyi aşan olarak gösterilir. Bir seçeneği açınca yol ve ek masraf tahmini önceden doldurulur.

69 otomatik kontrol, TypeScript ve 0.9'dan geçen mobil önizleme tamamlandı. Android ARM64 paketi aynı test imzasıyla doğrulandı. iOS Hermes kod paketi üretildi. Önizleme komutu `python scripts/verify-campus.py <0.9-web> <0.10-web> --lifecycle --campus-week --catalog-pack catalog-packs/unipeg-campus-01.json`.

## 0.9.0 kampüste bu hafta

**Bugün → Haftalık etkinlikleri gör** veya **Keşfet → Kampüste bu hafta** ile yedi günlük listeyi aç. **Fırsatlar** geçerli kaynaklı giriş bedellerini gösterir. Öğrenci koşulu, son kayıt ve kaynağın son kontrol tarihi yer kartında yer alır. Bütçene yansıtmak istediğin fiyatı açıkça seç, ulaşımı ekle ve istersen takvime kaydet.

[Katalog kapsamı ve yenileme kuralı](../docs/design/CAMPUS_CATALOG.md). 64 otomatik kontrol, TypeScript, 0.8 defteri/favori geçişi ve haftalık mobil akış geçti. Android ARM64 paketi 0.8 ile aynı test imzasıyla doğrulandı. iOS Hermes kod paketi üretildi. Yeniden çalıştırmak için `python scripts/verify-campus.py <0.8-web> <0.9-web> --lifecycle --campus-week`.

## 0.8.0 Bugün, Keşfet, Takvim ve defter akışı

1. Bugün’deki önümüzdeki yedi gün görünümünden Takvim’e geç veya Keşfet’te yer bul. Ücretsiz veya ücretli ziyaretin günü, gerekiyorsa ödeme gününden ayrı seçilir.
2. Takvimde yer ve tarih bilgisiyle önizlemeli davet hazırla. Kartla veya nakitle ödeme yaptığında var olan planı eşle. Kart kaydı planlı nakit kalemini aynı işlemle kapatır. Geri alma iki değişikliği birlikte geri çevirir.
3. Ziyaret günü katılımı ayrıca işaretle. İptal edilmiş veya tamamlanmış ziyareti Geçmiş’te bul. Tamamlanmış yeri yeniden bütçende dene.
4. Defter ayarında yaygın para birimlerini seç veya ad/kodla 52 birim arasından ara. Eski defterler aynı para biriminde açılır ve 0/2/3 basamaklı tutarlar tamsayıyla hesaplanır.

[Ürün tasarımı](../docs/design/PRODUCT_EXPERIENCE.md) günlük akışın, kampüs verisinin ve ileri aşamaların sınırlarını içerir. 59 otomatik test, TypeScript, 0.7 defter ve favori geçişi, plan döngüsü ve eski kart akışı geçti. Android ARM64 paket denetimi ve iOS Hermes paketleme tamamlandı. Uçtan uca senaryo için `python scripts/verify-campus.py <0.7-web> <0.8-web> --lifecycle`.

## 0.7.0 kampüs ve Keşfet

1. **Keşfet → Kampüs seç** ile Sakarya Esentepe, Goethe Campus Westend veya kendi üniversiteni seç. Seçim isteğe bağlıdır. Kampüs değişimi defterin para birimini ve geçmiş kayıtlarını değiştirmez.
2. Tür, arama ve **Ücretsiz giriş** filtresiyle yerleri bul. Kendi yerini veya etkinliğini ekleyebilir, fiyatına tarih ve giriş/indirim notu bağlayabilirsin. Favoriler kampüs değişse de saklanır.
3. **Bütçende dene** içinde mekân veya etkinlik bedelini, gidiş-dönüş ulaşımı ve ek masrafı gir. Bilinmeyen bedel boş kalır. 0 bedel ile ulaşım ayrı çalışır. Uygun benzer kayıt, aynı yol ve ek masraf varsayımı açıkça gösterilerek karşılaştırılır.
4. Planın tahmini gelir dahil veya hariç sonucunu gör. İstersen toplamı tek bir planlı gider olarak seçtiğin ödeme gününe ekle. Nakit, ödeme gerçekleştiğinde deftere işlenir.

Yedi başlangıç kaydı işletme veya kurum sayfasına yönlendirir. Kaynaktan fiyat, menü, seans veya saat taşınmaz. Kişisel kalemler ve favoriler cihazda saklanır. Türkçe, İngilizce, Almanca ve ayrı TRY/EUR/USD defterleri desteklenir. Diğer kampüslerde kişisel yer/etkinlik kaydıyla başlanır. Katalog ağ bağlantısı istemez, kaynak sayfaları cihazın tarayıcısında açılır.

50 otomatik test ile TypeScript denetimi geçti. `python scripts/verify-campus.py <0.6-web-dizini> <0.7-web-dizini>` eski defterin açılmasını, kaynak kartlarını, 360 TL toplamı, planlı gideri, özel kampüsü, ücretsiz etkinliği, aynı gün alternatifini, para birimi ve yeniden açılışta favoriyi doğrular.

Android ARM64 paketinin sürüm kodu 7, test imzası 0.6.0 ile aynı. SHA-256 `00a4abec32ded527b1703dfd3ea92bc147f8ce38b82c1f34385c46e2c8b4ec5a`.

## 0.6.0 kart ve haftalık harcama

1. 300 TL nakit açılış, 8 Ocak'ta 150 TL kart ekstresi ve haftalık 100 TL yemek hedefi gir. 4 Ocak'ta 80 TL kart harcamasını 8 Ocak ekstre vadesiyle dene.
2. **Kartla harcadım, kaydet** üzerinden yemeği seç ve tutar ekstreye dahilse belirt. Nakit 300 TL, ekstre 150 TL ve haftalık kalan 20 TL olur. Geri alıp **Tutarı bu ekstreye ekle** seçilirse ekstre 230 TL olur. Kullanılan limit, kullanıcı tutarın daha önce dahil olup olmadığını seçtiğinde güncellenir.
3. **Plan → Kart alışverişleri** altında alışveriş ve bağlı ekstre görünür. Ekstre vadesi gerçekleştiğinde nakit etkisi ödeme kaydı üzerinden işlenir. Kısmi ödeme yolunda ödenen tutar ayrı kaydedilir ve kalan ekstre kullanıcı tarafından güncellenir.
4. **Haftalık pay belirle** ile isteğe bağlı hedefleri ayarla. Pazartesi–pazar aralığında gerçekleşen kategorili nakit ve kart alışverişleri toplanır. Satın alma ve ekstre ödemesi haftalık payda bir kez görünür.

- 45 otomatik test ve TypeScript denetimi geçti. [Kart ve haftalık pay tarayıcı testi](scripts/verify-card-weekly.py), 0.5.0 defterinin açılmasını, dahil edilmiş ekstreyi, eklenen tutarı ve geri almayı doğruladı. İlk kez eklenen alanların geri alma kaydına alınması için karşı örnek eklendi.
- Android release ve lint geçti. Aynı test imzasını kullanan 0.6.0 ARM64 APK 27.798.282 bayt. Sürüm kodu 6. SHA-256 `5d1bf9dd667c88b97a363fd6325f93254437e1fc47d324e39347fbfdb6f04571`.
- iOS Hermes paketi oluşturuldu. Android fiziksel kurulum ve açılış ölçümü, iOS cihaz paketi ve işletim sistemi yedeği doğrulaması bekliyor.

## 0.5.0 harcama kararı ve geri alma

1. Örnek defter için 1 Ocak 2027'de 140 TL açılış, 3 Ocak'ta 100 TL kira, 4 Ocak'ta 300 TL burs ve 7 Ocak'ta 100 TL internet ödemesi gir. **Harcama seçeneklerini karşılaştır** ekranında bugün 80 TL, bugün 40 TL ve 5 Ocak'ta 80 TL seç. Ortak hesap 7 Ocak'a kadar gider. 80 TL bugün, 3 Ocak'taki kira için 40 TL açık oluşturur. Diğer iki seçenek bu sentetik defterde yeni açık oluşturmaz.
2. **Bugünkü tutar nasıl çıktı?** ekranı 140 TL açılışı, 3 Ocak'ta kira sonrasındaki 40 TL en düşük bakiyeyi ve hesapta yer alan 4 Ocak bursunu gösterir. Beklenen gelir durumunu belirtilen varsayımla gösterir.
3. **Bu tutarı deneme olarak kaydet → Harcadım, kaydet** ile nakit denemesini gerçekleşen kayda çevir. Daha önce bakiyeye işlendiyse bu bilgiyi belirt. **Son değişikliği geri al** ile eski defteri geri yükle ve yeniden açılışta sonucu kontrol et. Ekstre günü olan kart denemeleri için nakit kaydı kullanılmaz.

- 38 otomatik test ve TypeScript denetimi geçti. [Tarayıcı doğrulayıcısı](scripts/verify-decisions.py), önceki defteri açma, üç seçeneği ayırt etme, yazma hatasında eski defteri koruma, çift dokunuşta tek kayıt, yeniden açtıktan sonra geri alma ve planlama akışını sınar. Python Playwright gerekir. Komuta önceki ve yeni statik web dizinleri verilir. Chromium yolu isteğe bağlıdır.
- [Android doğrulayıcısı](scripts/verify-android.sh) uygulama kimliği, sürüm kodu, izinler, yerel kütüphane ve paket hizalaması, gömülü çalışma zamanı ve imzayı denetler. `UNIPEG_EXPECTED_SIGNER_SHA256` ile önceki imza parmak izi verilebilir. Bu denetim 0.5.0 için geçti ve 0.4.0 paketini sürüm değişikliği nedeniyle reddetti.
- Android release ve lint geçti. 0.5.0 ARM64 APK 27.780.306 bayt. Sürüm kodu 5. SHA-256 `ea77b42dd37f9b1baadbdaf8294f6bff96d70f424651b627f8e0893e8f7b9063`.
- iOS Hermes paketi oluşturuldu. Gerçek Android güncellemesi, iOS cihaz paketi ve açılış ölçümleri cihaz doğrulamasını bekliyor.

## 0.4.0 plan değişikliği karşılaştırması

1. **Defterler → Burs gecikmesi örneği** ile 6 Ocak'taki bursu 9 Ocak'a taşıyan sentetik karşılaştırmayı aç. Harcama payı 50 TL'den 0 TL'ye iner. İlk açık 7 Ocak'ta 30 TL, en büyük açık 8 Ocak'ta 210 TL'dir. 80 TL etkinlik gideri 10 Ocak'a taşınınca en büyük açık 130 TL'ye iner.
2. Kişisel defterde **Plan değişikliğini dene** ile planlı bir kalemin tarih veya tutarını değiştir ya da bir etkinlik ekle. İki plan aynı güne kadar hesaplanır. İsteğe bağlı erteleme, esnek gideri ortak vadenin ertesi gününe taşır.
3. **Değişikliği plana uygula** veya erteleme seçiliyse **Değişikliği ve ertelemeyi uygula** ile defteri güncelle. **Vazgeç** ile önceki kayda geri dön. İşlem tekrarlıysa yalnız seçilen oluşum etkilenir.

- Android release ve lint geçti. 27.761.542 baytlık 0.4.0 ARM64 APK, 0.3.0 ile aynı kimliği ve imzayı kullanır. Sürüm kodu 4. Ağ izinleri, gömülü uygulama, SQLite ve 16 KB paket hizalaması doğrulandı.
- APK SHA-256 `6e801da6e0d827ace1d057c63df812b8ff97ce9a2fc0f26383bd2094142e62db`.
- 29 otomatik test ve TypeScript denetimi geçti. Mobil önizlemede 0.3.0 defterini açma, değişikliğin iptali ve uygulanması, tekrar açma, tutar değişikliği ve etkinlik ekleme denendi.
- iOS Hermes paketi oluşturuldu. Android telefonda güncelleme ve imzalı iOS cihaz paketi bekliyor.

## 0.3.0 ilk kullanım ve günlük akış

1. **Bir bütçe planı oluştur** ile önce başlangıç parasını, sonra gelecek geliri ve yaklaşan ödemeleri gir. Her adımda bilinmeyen bilgi işaretlenebilir. İlk adımda defter adı, başlangıç tarihi ve para birimi seçilebilir.
2. Sentetik örnekte 1 Ocak 2027'de 140 TL başlangıç, 3 Ocak'ta **100 TL kira** ve 4 Ocak'ta **300 TL burs** ile Bugün ekranı **40 TL** pay gösterir. **80 TL** harcama denendiğinde 3 Ocak'taki kira için **40 TL** açık görünür. Önceki açık 0 TL'dir.
3. Bugün ekranından **Burs / gelir geldi** veya **Ödemeyi yaptım** adımını aç. Uygun planlı kaydı seç ya da gerçekleşen yeni işlem ekle. Tarih, tutar ve açılış bakiyesine daha önce işlenip işlenmediğini onayla.

- Android release ve lint geçti. 27.745.570 baytlık 0.3.0 ARM64 paket, 0.2.0 ile aynı uygulama kimliği/test imzasına ve sürüm kodu 3'e sahip. Gömülü uygulama, SQLite, ağ izinleri ve 16 KB paket hizalaması doğrulandı.
- APK SHA-256 `04eeeeabad61849144ddcdfd550a55e78f2bf365f02a92a56edba0998941d799`.
- TypeScript ve 24 test geçti. 360 CSS pikselde yukarıdaki akış, 320 CSS pikselde önceki sürümün aynı yerel kaydını yeniden açma yolu doğrulandı. İlk kullanım, eksik veri, senaryo, gerçekleşme ve kayıt tekrar açılışı denendi.
- iOS Hermes paketi oluşturuldu. İmzalı iOS cihaz paketi ve gerçek telefonda APK güncellemesi henüz doğrulanmadı.

## 0.2.0 yerel bütçe çekirdeği

| İşlev | Hesap kuralı |
|---|---|
| Defter | Başlangıç tarihi ve kullanılabilir bakiye öğrenci tarafından bildirilir. TRY, EUR ve USD ayrı defterlerde, en küçük para birimiyle ve birbirine dönüştürülmeden hesaplanır. |
| Gelir ve gider | Tarihli maaş, harçlık, burs, zorunlu ve esnek gider, borç/ekstre ve iade girişleri. Tek seferlik, haftalık, aylık veya yıllık tekrar. Kısa ayda o ayın son günü kullanılır. Tekrar durdurulabilir ve yeniden açılabilir. |
| İstisna ve eşleme | Oluşum taşınabilir, atlanabilir ve tutarı değiştirilebilir. Gerçekleşen kayıt tutarı, tarihi ve başlangıç bakiyesinde yer alıp almadığıyla eşlenir. Aynı oluşum bir kez sayılır ve önceki planlı bilgiye dönülebilir. |
| Belirsizlik | Tutar/tarih boş kalabilir. Geçmişte kalan planlar öğrenci durum bildirene kadar işaretlenir. Aynı gün kısmen bilinen sıra korunur. Tahmini gelirler dışarı alınarak ikinci bir koşul hesaplanabilir. |
| Ufuk | Kısa vade bir sonraki beklenen gelir gününe veya ay sonuna uzanır. Öğrenci kısa vade bitişini ve okul döneminin son gününü ayrıca belirleyebilir. Ay ve 12 ay aynı defterden hesaplanır. |
| Birikim ve asgari plan | Kalan birikim hedefi bugünden bitişe kadar kuruşları koruyarak bölünür. Bugün ve izleyen günlerin payı görünür. Esnek giderlerin ertelenmesi halinde kalan açık ayrı hesaplanır. |
| Deneme ve kart | Aday nakit gideri bugüne, kart gideri belirtilen ekstre vadesine yansır. Kullanılabilir kart limiti kullanıcının bildirdiği limitten hesaplanır. Aylık ek ihtiyaç önceki aylarla aynı açığı iki kez saymaz. |

### Cihazda kısa deneme

1. 0.1.0 yüklüyse 0.2.0 APK'yı üzerine kur. Ayarlar içinden **Defterler → Örnek defteri aç** yoluyla önceki örnek senaryo ve dil tercihini kontrol et.
2. **Bir bütçe planı oluştur** ile 1 Ocak 2027 tarihli, 140 TL açılış bakiyesi olan bir defter aç. 3 Ocak'a 300 TL burs ve 300 TL zorunlu ödeme ekle. Önce 160 TL olası açık görünür. Bursun gün içi sırasını 1, ödemeninkini 2 yapınca 140 TL pay görünür.
3. 180 TL harcama dene, 1 Ocak'ta 40 TL açık sonucunu kaydet, uygulamayı kapatıp aç. Kart senaryosunda aynı tutarın belirtilen ekstre tarihinde nakit planına yansıdığını kontrol et.

### 0.2.0 doğrulaması

- Android release ve lint geçti. ARM64 APK 27.728.254 bayt, sürüm kodu 2 ve 0.1.0 ile aynı test imzası. Paket kimliği, yerel SQLite, gömülü Hermes, ağ izni ve 16 KB paket hizalaması doğrulandı.
- APK SHA-256 `c229ba8a2800d436d5f82762b6cd5bc39ebad578624321b35ada7c016b1bb916`.
- TypeScript ve 22 test geçti. Aynı gün hesabı 350 örnekte mümkün her sırayla karşılaştırıldı. 360 piksel geniş mobil önizlemede kişisel defter, yeniden yükleme, dönem, birikim, kart, eşleme ve örnek defter test edildi.
- iOS Hermes paketi hazır. İmzalı iOS cihaz paketi, gerçek Android güncellemesi, yerel veri kurtarma ve fiziksel açılış performansı cihaz doğrulamasına bağlı.

## 0.1.0 örnek akışı

1. Uçak modunda temiz açılışta 8 Ocak'a kadar **50 TL** pay ve 4 Şubat'ta **180 TL** dönem açığı görünür.
2. Bugün için **80 TL** denendiğinde 5 Ocak'ta **30 TL** ilk açık görünür. Uygulama kapatılıp açıldığında senaryo korunur.
3. Örnek sıfırlandıktan sonra Ayarlar'da burs geciktirilirse 8 Ocak'ta **130 TL** açık görünür. Dil değiştiğinde aynı TRY tutarları korunur.

Fiziksel telefon ölçümünde cihaz modeli ve işletim sistemiyle birlikte beş soğuk açılış süresi ve senaryo sonucu kaydedilir. BT01–BT04 ve BT06'nın tam giriş akışları daha geniş beta kabul ölçütleridir.

## 0.1.0 doğrulaması

- Android release derlemesi ve lint geçti. ARM64 APK 27.661.558 bayt. İmza, 16 KB paket ve yerel kütüphane hizalaması, gömülü Hermes kodu, SQLite ve ağ izinlerinin kaldırılması doğrulandı.
- APK SHA-256: `b13789d17998f5b2c955181e0943144a8b46dbed33bf437608e2fab0d11abd2e`.
- Türkçe, İngilizce ve Almanca arayüz kaynakları, TypeScript denetimi ve beş otomatik test geçti. Mobil tarayıcıda 320 ve 390 CSS piksel genişlikte senaryo, dil değişimi ve yeniden açılış kontrol edildi.
- iOS proje üretimi ve Hermes paketleme geçti. İmzalı iOS cihaz paketi ve iki platformdaki fiziksel açılış süreleri açık.
