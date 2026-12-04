# İlk beta için yerel mimari incelemesi

**Tarih** — 5 Aralık 2026 (TSİ). İnceleme tabanı `d681456`. R10/R11 masa başı incelemesi, D07, D10 ve D12 için tasarım girdisi. Hesap incelemesi tamamlanan örneklerle sınırlı. Mimari öneri, bağımsız mimari değerlendirme ve cihaz denemeleri açık.

## Önerilen prototip sınırı

İlk yetkili cihaz prototipinde **hesapsız, çevrimdışı ve sentetik defter**. Bugün ile dönem görünümü aynı yerel kayıtları okur. Bakiye, gelir, vade, açıklama ve hesap çıktısı cihazda kalır. Sentetik prototipte dosya dışa aktarma, uzak senkron, üçüncü taraf analitik ve çökme raporu kapalı. Amaç, cihazda sonucu ve kayıt güvenliğini ayrı ayrı ölçmek.

| Aday | Kazandırdığı | Maliyet ve başarısızlık davranışı | Ne zaman değerlendirilecek? |
|---|---|---|---|
| A — Hesapsız yerel defter | Ağ olmadan ilk kullanım ve hesap, cihazda tek kayıt. | Kullanıcı cihazı kaybederse kurtarma yolu sınırlı. Okunamayan defter korunur ve açık hata görünür. | İlk sentetik cihaz prototipi için öneri. |
| B — Yerel defter ve kullanıcının şifreli dosyası | Kullanıcı açıkça seçtiğinde başka cihaza taşıma ve kurtarma. | Parola kaybı, dosya kopyasının yanlış yerde saklanması, eski şema ve bozuk dosya. Başarısız içe aktarmada çalışan defter korunur. | Gerçek kişisel kayıtla beta düşünülürse seçenek olarak ayrı onaylanır. Aday desteği sağlanmazsa kurtarma sınırı katılımcıya açıkça anlatılır. |
| C — Hesaplı senkronizasyon | Çoklu cihaz ve daha otomatik kurtarma. | Kimlik, aktarım, çakışma, servis kesintisi, uzak silme ve sürekli işletim yükü. Çevrimdışı çekirdek yine çalışmalıdır. | Çoklu cihaz ihtiyacı ve operasyon kanıtı oluşursa incelenir. |

SQLite ve cihaz anahtar deposu teknik adaylar. Uygulama çerçevesi, platform sırası, veritabanı kütüphanesi ve şifreleme paketi D12 kapsamında açık. S042–S043 gömülü depolama ve belirli derleme gereksinimlerine kanıt sağlar. Şifreleme seçeneğinin derlemeye dahil olduğunu ve gerçek dosyayı koruduğunu cihazda ayrıca doğrula. [R11 mimari araştırması](../research/R11-technical-architecture.md)

## Belgelerden çıkan üç tasarım sonucu

1. **Otomatik yedek ile cihaz taşıması ayrı yollar.** Android'in resmî kılavuzu, bazı Android 12+ hedefli üretici cihazlarında bulut yedeği kapansa bile cihazdan cihaza aktarımın sürebildiğini belirtiyor. Bulut ve doğrudan aktarımı ayrı yapılandır ve test et. S041.
2. **iOS yedek dışı işareti tek başına yeterli kanıt vermez.** Apple, bazı dosya kayıtlarında işaretin sıfırlanabileceğini ve işaretin sistem için bir yönlendirme olduğunu belirtir. Defter ve günlük dosyaları için yazma, taşıma ve geri yükleme dene. Cihaza bağlı anahtar yeni aygıta taşınmayabilir. Bu durumun kullanıcıya açık kurtarma davranışı olmalı. S066–S067.
3. **Günlük ve hata raporu da veri çıkışıdır.** OWASP MASVS-STORAGE hem güvenli saklamayı hem istenmeyen sızıntının önlenmesini ele alır. Prototipte ağ, dosya ve kayıt çıktılarında aynı sentetik işaretleyiciyi kontrol et. Belge kontrolü uygulama uygunluğunu belgelemez. S068.

## Veri hareketi ve kullanıcı davranışı

| Yol | Sentetik prototip için varsayılan | Karar ve kanıt |
|---|---|---|
| Yerel defter | Hesap ve finansal kayıt yerel saklanır. Anahtar ve şifreli defter ayrı koruma sınırlarında. | D07/D12. Kilitli cihaz, anahtar erişilemiyor, yeniden açılış ve sürüm göçü. |
| Sistem yedeği | Finansal defter ve yardımcı kayıtları otomatik kopyalardan çıkarma hedefi. Kullanıcıya doğrulanmış kapsam kadar bilgi verilir. | D07/D10. Bulut ve cihaz taşıması ayrı. Kopya geri gelirse veya anahtar yoksa sessizce boş defter açılmaz. |
| Kullanıcı çıktısı | İlk prototipte kapalı. B onaylanırsa seçilen hedef ve dosya içeriği paylaşım önizlemesinde açıklanır. | D07/D10. Parola kaybı, dosya bütünlüğü, yanlış sürüm, iptal ve yeni cihazda geri yükleme. Dışarı kopyalanan dosyanın sonraki yönetimi kullanıcıya ait. |
| Hata kaydı ve analitik | Uzak alıcı yok. Yerel tanı kaydında tutar, işlem adı, vade, kullanıcı kimliği veya anahtar tutulmaz. | D10/D12. Normal kayıt, uygulama hatası ve ağ geri geldikten sonra sentetik işaretleyiciyle denetle. İşletim sistemi davranışı ayrı kaydedilir. |
| Form ve katılımcı notu | Prototip defteriyle bağlantısız araştırma süreci. | Ham not ya da yanıtlar prototipin yerel defterine, rapor günlüğüne veya Git’e aktarılmaz. |

## Kayıt ve kurtarma akışı

- **Tek işlemde kayıt:** Onaylanan açılış, bursla eşleşen gerçekleşme ve önceki tahminin geleceğe eklenmemesi birlikte kaydolur. Aynı olay yeniden onaylandığında sonuç değişmez. İşlem sırasında kesinti, ya önceki tutarlı defteri ya da yeni tutarlı defteri bırakır.
- **Açılış durumu:** İlk kurulumdaki boş defter ile önceden var olup okunamayan defter ayırt edilir. Geçici anahtar erişim sorunu, yanlış anahtar, bozuk dosya ve desteklenmeyen sürüm ayrı durumlar. Çalışan kopyanın üstüne yazmadan kullanıcının yeniden denemesi veya yetkili kurtarma yoluna gitmesi sağlanır.
- **Göç ve dışa aktarma:** Yeni şemaya geçen kopya kayıt sayısı, kimlik, para birimi ve bakiye üzerinden doğrulandıktan sonra etkinleşir. Geçici dosyalar aynı gizlilik sınırında kalır. B onaylanırsa eski arşiv açık onayla içe alınır ve mevcut defteri değiştirmeden önce önizlenir. İlk araştırma akışında iki defteri birbirine karıştıran birleştirme kapsam dışı aday.
- **Silme:** Uygulamanın yönettiği defter, yardımcı kayıt ve erişim anahtarı için doğrulanabilir silme kapsamı gerekir. Silme sırasında kesinti ve daha sonraki otomatik geri yükleme ayrı denemeler. Önceden kullanıcının kendi amacına göre dışa aktardığı dosyalar uygulama içi silme kapsamından ayrı açıklanır.

BT04 masa başı yazma modelinde eski tutarlı durum 50 + 600 − 120 ve yeni tutarlı durum 650 − 120 ile aynı 530 TL sonucu verir. Açılış ve tahmin durumu ayrı yazılsa yarım kayıt −70 TL veya 1.130 TL üretir. Prototipte kesinti deneyi, yalnız iki tutarlı durumdan birinin görünmesini doğrular.

[İlk cihaz kabul listesi](../testing/FIRST_DEVICE_ACCEPTANCE.md) ilk prototipte BT01–BT06 ve hata akışlarının gözlenen sonuçlarını toplar. Doğrulama biçimi, derleme kimliği, platform ve işletim sistemi sürümü, ağ durumu, kayıt/yedek yolu, girdi ve önce/sonra sonucunu taşır.

## Açık kararlar ve bağımsız inceleme

| Karar | Onaya götürülecek öneri | Kapanış kanıtı |
|---|---|---|
| D07 | A ile sentetik prototip. İsteğe bağlı şifreli taşıma B, gerçek kişisel veri ve kurtarma ihtiyacına göre ayrı kapsam. | İlk açılış, yeniden açılış, kayıp cihaz, yanlış anahtar ve silme davranışının beklenenle karşılaştırılması. |
| D10 | Zorunlu üçüncü taraf veri alıcısı olmayan kişisel çekirdek. Otomatik yedek, dışa aktarma, analitik ve tanı bilgisi ayrı. | Yasal kapsam, saklama/silme ve ürün metinleri somut pilot planına göre gözden geçirilir. Cihaz ve ağ deneyi veri sınırlarını doğrular. |
| D12 | Yerel, sürümlü kayıt ve deterministik hesap. Uzak hizmet zorunluluğu yok. Aday çerçeve ve şifreleme, sahip kapsamı ve yetkili derleme testinden sonra seçilir. | Çevrimdışı ilk açılış, yarım yazma, eski sürüm göçü, şifreleme ve desteklenen cihaz matrisi. |

Bağımsız mimari inceleyene üç soru verilir. Kişisel kayıt hangi yollardan cihazı terk edebilir? Anahtar veya kayıt açılamazsa hangi veriler korunur? Eşleşme ve şema göçü kesilirse hangi tutarlı defter açılır? Her cevap için tasarım kanıtı, bilinmeyen ve cihaz doğrulaması ayrı istenir. Bu dosya masa başı değerlendirmesidir. [Geliştirme kapısı](ROADMAP.md) · [Kaynak sicili](../evidence/SOURCE_REGISTER.md)
