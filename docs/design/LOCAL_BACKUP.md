# Şifreli yerel yedek

## Kişisel kayıt akışı

Ayarlar bölümü kişisel çalışma alanının şifreli bir kopyasını oluşturur. Dosya tüm defterleri, planları, takvimi, tutarları, kampüs seçimlerini, kişisel yerleri, favori kimliklerini ve defter başına son finansal işlemin geri alma kaydını kapsar. Yüklü kampüs katalog paketi ve dil tercihi kendi kayıtlarında kalır. Favori kimliği başka cihazda taşınır. İlgili duyuru ayrı katalog paketindeyse aynı paketin yüklenmesi gerekir.

Geri yükleme önce dosya biçimini ve parolayı, ardından defterlerin kayıt şemasını denetler. Başarılı doğrulamadan sonra tarih ve adetler görünür. Onay kişisel çalışma alanını bütün olarak değiştirir. Birleştirme seçeneği yoktur. Önizleme ile yazma arasında kayıt değişmişse yeniden doğrulama gerekir. Android ve iOS'ta tek SQLite satırı koşullu yazılır. Web'de tarayıcıdaki son kayıt yeniden okunur.

Kayıtlar yalnızca onay sonrasında değişir. Hatalı parola ve değişmiş şifreli dosya aynı doğrulama uyarısını verir. Açılışta kendi kaydı okunamayan kurulum için kurtarma yolu ayrı bir çalışmadır. Dosya ve parola kullanıcıya aittir. Veri kaybı, parolanın unutulması ve dış konumun erişilemez hâle gelmesi fiziksel telefon kabul çalışmasına dahildir.

## Dosya biçimi

- UTF-8 düz metinde `unipeg-backup-v1` ve satır sonu. Ardından Base64 biçiminde sırasıyla 16 bayt rastgele salt, 12 bayt nonce, şifreli içerik ve 16 bayt GCM etiketi. Başlık GCM ek doğrulama verisidir.
- Parola 12 veya daha çok Unicode karakter içerir ve 128 UTF-16 kod birimiyle sınırlanır. Girilen değer `encodeURIComponent` ile ASCII'ye çevrilir. Boşluklar ve Unicode dâhil aynı parola girişi platformlar arasında aynı anahtarı türetir.
- PBKDF2-HMAC-SHA256 600.000 yinelemeyle 256 bit anahtar türetir. Ardından AES-256-GCM ile şifrelenir. Parametreler sürümle sabittir ve dosyadan alınmaz. En çok 4 MiB şifresiz veri kabul edilir.
- Şifreli veri içindeki JSON, UTC tarihini ve geçerli `Workspace` kaydını içerir. Geçerli platformlar eski çalışma alanı `version: 1` biçimini kullanır.
- Android 8 ve üzeri sistemin JCA algoritmalarını ve dosya seçicisini kullanır. Android 7'de yedek kullanılamaz uyarısı gösterilir. iOS kodu CommonCrypto, CryptoKit ve Dosyalar seçicisini kullanır. Web'de HTTPS veya localhost üzerinde Web Crypto gerekir.
- Yerel şifreleme ve geri yükleme uygulama sunucusu gerektirmez. Sistem seçicisinde kullanıcı bir uzak dosya sağlayıcısı seçerse, aktarım sağlayıcının davranışına bağlıdır. Android geçici dosya erişimi kullanır. iOS dışa aktarma için şifreli bir geçici kopya oluşturur ve seçici tamamlandığında siler. Çalışma alanının cihaz içi saklama ve işletim sistemi yedekleme davranışı ayrı D07/D10 konusudur.

## Kabul örnekleri

| Test | Beklenen sonuç |
|---|---|
| Önceki sürüm | 0.10'dan 0.11'e geçen TRY/EUR kayıtları ve favoriler dosya oluşturmadan açılır. |
| Aktarım | Bir defter, bir ziyaret, bir kişisel yer ve bir favoriyle dosya oluştur. Temiz kurulumda aynı parola ile tüm değerler ve para birimi eşleşir. |
| Hata | Yanlış parola, bir baytı değişmiş dosya, eski/gelecek biçim veya sınırdan büyük dosya mevcut kayıtları değiştirmez. |
| Onay | Önizleme tarih ve adet gösterir. İptal aynı defteri bırakır. Önizlemeden sonra kayıt düzenlendiyse eski onay yazamaz. |
| Kalıcılık | Onayla, uygulamayı kapat ve aç. Geri yüklenen veriler durur. Ayrı katalog ve dil tercihi korunur. |
| Çevrimdışı | Uçak modunda yerel dizine dosya yaz ve aynı dosyayı geri al. Ağ bağlantısı ve geniş depolama izni gerekmez. |
| Platformlar | Android ve iOS'ta oluşturulmuş sentetik dosyaları iki yönde taşı. Dosya seçiciyi iptal et, yazma hatası ve yeniden başlatma durumunu dene. |

75 otomatik test, 0.10 mobil web geçişi, mobil yedek akışı ve Android şifreleme sınıfının JCA üzerinde web dosyasıyla iki yönlü uyumu doğrulandı. Fiziksel telefon dosya seçicisi, iOS yerel modül derlemesi/çalışması ve bağımsız güvenlik incelemesi açık.

Android 9 x86_64 emülatörde Wi-Fi ve mobil veri kapalıyken temiz çalışma alanı sistem seçicisiyle dosyaya kaydedildi. Aynı dosya seçildi, yanlış parola reddedildi ve doğru parola ile önizleme ve onaydan sonra geri yükleme tamamlandı. Kayıtlı defter, ziyaret ve favorilerle veri eşleşmesi mobil web ve otomatik testlerde doğrulandı.

Kaynaklar [S093–S098](../evidence/SOURCE_REGISTER.md) altında kayıtlıdır.
