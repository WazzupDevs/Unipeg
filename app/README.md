# UniPeg cihaz prototipi

İlk cihaz denemesi, 1 Ocak–31 Mart 2027 tarihli sabit sentetik defteri kullanır. Bugün ekranı ilk vadeye kadar harcama payını ve dönem açığını gösterir. Harcama simülasyonu, bursu geciktirme ve dönem seçimi aynı kuruş tabanlı hesap motorunu kullanır. Anahtar olarak TRY korunur. Türkçe, İngilizce ve Almanca arayüz sistem yazı tipini kullanır.

## Çalıştırma

Node 22 veya üstü gerekir. Android için JDK 21, SDK Platform 36, Build-Tools 35.0.0 ve 36.0.0, NDK 27.1.12297006 ve CMake 3.22.1 kullanılır. Derleme betiği Expo'nun Gradle sürümünü kullanır ve React Native'in eski araç zinciri eklentisini Gradle 9 ile uyumlu sürüme yükseltir. iOS cihaz derlemesi macOS ve Xcode gerektirir.

```sh
npm ci
npm run typecheck
npm test
npm run preview
npm run android:apk
```

- `preview` komutu yerel bir statik web önizlemesi üretir. Android ve iOS'taki SQLite kayıt yoluyla web önizlemesindeki yerel tarayıcı kaydı ayrıdır.
- `android:apk` bağımsız ARM64 paketini `android/app/build/outputs/apk/release/` altında üretir. İlk cihaz paketi test anahtarıyla imzalanır ve geliştirme sunucusuna ihtiyaç duymaz.
- iOS kaynakları aynı ekran ve hesap kodunu kullanır. Mac üzerinde `npm run ios` ile yüklenebilir cihaz/simülatör derlemesi denenir.

Prototip, gerçek finansal kayıt girişi, hesap, senkron, dışa aktarma, analitik ve mağaza dağıtımı içermez. Kullanıcı tercihi ve sentetik senaryo tek yerel SQLite satırına yazılır. Android yapılandırmasında ağ ve harici dosya izinleri kaldırılır. Gerçek cihaz performansı, işletim sistemi yedeği ve geri yükleme davranışı ayrı [cihaz kabul planında](../docs/testing/FIRST_DEVICE_ACCEPTANCE.md) doğrulanır.

## İlk cihazda denenecek akış

1. Uçak modunda temiz açılışta 8 Ocak'a kadar **50 TL** pay ve 4 Şubat'ta **180 TL** dönem açığı görünür.
2. Bugün için **80 TL** denendiğinde 5 Ocak'ta **30 TL** ilk açık görünür. Uygulama kapatılıp açıldığında senaryo korunur.
3. Örnek sıfırlandıktan sonra Ayarlar'da burs geciktirilirse 8 Ocak'ta **130 TL** açık görünür. Dil değiştiğinde aynı TRY tutarları korunur.

Fiziksel telefon ölçümünde cihaz modeli ve işletim sistemiyle birlikte beş soğuk açılış süresi ve senaryo sonucu kaydedilir. BT01–BT04 ve BT06'nın tam giriş akışları daha geniş beta kabul ölçütleridir.

## 0.1.0 doğrulaması

- Android release derlemesi ve lint geçti. ARM64 APK 27.661.558 bayt. İmza, 16 KB paket ve yerel kütüphane hizalaması, gömülü Hermes kodu, SQLite ve ağ izinlerinin kaldırılması doğrulandı.
- APK SHA-256: `b13789d17998f5b2c955181e0943144a8b46dbed33bf437608e2fab0d11abd2e`.
- Türkçe, İngilizce ve Almanca arayüz kaynakları, TypeScript denetimi ve beş otomatik test geçti. Mobil tarayıcıda 320 ve 390 CSS piksel genişlikte senaryo, dil değişimi ve yeniden açılış kontrol edildi.
- iOS proje üretimi ve Hermes paketleme geçti. İmzalı iOS cihaz paketi ve iki platformdaki fiziksel açılış süreleri açık.
