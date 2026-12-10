# Oturum devri

**Oturum** — 2026-12-02, Phase 0. R01 ilk harcama kararı kıyası.

| Alan | Kayıt |
|---|---|
| Tamamlanan işler | Orijinal T1–T3 kartı tarihli defter ve yeni boş Actual Budget v26.12.0 dosyasında tekrarlandı. Arayüz işlemleri sayıldı. Girdi adayları çıkarıldı ve insan kıyası için ikinci sentetik kart ile sıra rotasyonu hazırlandı. 26 mevcut kaynak yeniden toplanmadan kullanıldı. |
| Değişen dosyalar | [Tekrarlanabilir kıyas](../research/R01-repeatable-benchmark.md), [R01](../research/R01-product-market.md), [rakip görevleri](../research/R01-competitor-tasks.md), [görüşme protokolü](../research/R01-student-interview-protocol.md), [karar kaydı](../decisions/DECISION_REGISTER.md), [proje durumu](../../PROJECT_STATE.md), değişiklik kaydı ve bu devir. |
| Bulgular | Actual, T1’de −50 / +50 ve T2’de +530 / −70 sonuçlarını tekrar verdi. T3’te boş etkinlik fiyatı 0 oldu ve 8. gün +680 kesin olarak gösterildi. Defter 680 − etkinlik fiyatını koşullu verdi. İlk kahvesiz sonuç yeni bütçede 76 arayüz işlemi içerdi. |
| Açık kararlar | D01–D15 RESEARCH_REQUIRED. D02/D03/D04 için yeni görev kanıtı var. Ürün kapsamı, kısa ilk kullanım ve belirsiz gelir politikası açık. |
| Riskler ve açık kanıt | Adım sayısı, bu arayüz yolu ve araştırmacı oturumu için geçerli. Öğrenci süreleri, ilk doğru cevap oranı, kullanım sıklığı, tutundurma, ödeme, mobil/çevrimdışı ve bağımsız inceleme açık. |
| Git | [WazzupDevs/Unipeg](https://github.com/WazzupDevs/Unipeg), public. Çalışma dalı `research/r01-product-market`. Önceki görünür ref `8686537`. Yeni oturum commit mesajı `research: repeat R01 first-decision benchmark`. Önceki kaynak ve commit eşlemesi Git tarihçesinde. |
| Yetki | Masa başı araştırma ve dokümantasyon. Araştırma oturumu katılımcı teması, ödeme veya ürün kodu içermedi. |

## 3 Aralık — İlk ekran önceliği

Proje sahibi bugün açık vermeden harcanabilecek tutarın ilk sırada görünmesini onayladı. Birikim için pay ayırma ve açığı görerek harcama, senaryo seçenekleri olarak kıyas raporuna eklendi. D02 araştırma statüsünde. Hesap ufku, borç, belirsizlik ve birikim kuralları açık. [Karar kaydı](../decisions/DECISION_REGISTER.md#d02-ekran-önceliği-onayı) ve [sentetik durumlar](../research/R01-repeatable-benchmark.md#ilk-ekranda-sınanacak-durumlar)

Bu ek oturum karar kaydı, kıyas, proje durumu, değişiklik kaydı ve devri güncelledi. Önceki araştırma commit’i `d659835`. Yeni commit mesajı `docs: record first-screen spending priority`.

## 3 Aralık — Harcama akışları

Proje sahibi birikim hedefli günlük plan, açık uyarısı ve asgari harcama önerisi yönünü verdi. [Tasarım belgesi](../design/FIRST_SCREEN_SPENDING_PLANS.md), [R01 kıyası](../research/R01-repeatable-benchmark.md), [karar kaydı](../decisions/DECISION_REGISTER.md#d02d04d05-için-sahip-yönü--üç-harcama-akışı), proje durumu, değişiklik kaydı ve devir güncellendi. İlk açık ile aylara devreden açık, esnek gider ertelendikten sonra kalan açık ve beklenen borç/gelirin bugünkü bakiyeden ayrılması kontrol edildi. R03–R05/R07 ve kullanıcı doğrulaması açık. Bu oturum tasarım belgelerini kapsıyor. Önceki commit `f1267ac`. Yeni commit mesajı `docs: define three first-screen spending flows`.

## 3 Aralık — İlk nakit akışı kontrolleri

R04 IN_PROGRESS. [Hesap araştırması](../research/R04-financial-simulation.md) ve [8 sentetik defter](../research/R04-first-screen-ledgers.md) eklendi. Aynı gün işlem sırasına göre 160 TL geçici açık, kart vadesinde 70 TL açık ve bugün ayrılması istenen birikim hedefinde 30 TL eksik örnekleri doğrulandı. Önceki araştırma ve karar statüleri korundu. [İlk ekran tasarımı](../design/FIRST_SCREEN_SPENDING_PLANS.md), [araştırma sırası](../research/RESEARCH_INDEX.md), karar kaydı, proje durumu, değişiklik kaydı ve oturum devri güncellendi. R03 sentezi, bağımsız inceleme, eksik tarih politikası, geniş kart/takvim ve katılımcı testi açık. Önceki commit `cf567dd`. Yeni commit mesajı `research: validate first-screen cash-flow scenarios`.

## 3 Aralık — İlk kullanım soruları

R03 IN_PROGRESS. [İlk kullanım taslağı](../design/FIRST_USE_QUESTION_FLOW.md) ve [R03 girdi sözlüğü](../research/R03-personal-life-model.md) hazır. Üç ilk soru, yol boyunca açılan dallar, bilinmeyen ve sıfır farkı, seçilen ufuk ve beş örnek sonuç kaydedildi. Kıyas aritmetiği R04 defterlerinden doğrulandı. İlk ekran tasarımı, karar kaydı, araştırma dizini, proje durumu, değişiklik kaydı ve oturum devri güncellendi. R02 kanıtı, öğrenci ölçümü, bağımsız inceleme ve varsayılan ufuk kararı açık. Önceki commit `baa6305`. Yeni commit mesajı `research: draft first-use question flow`.

## 3 Aralık — Hesap süresi ve dönem planı

[İlk kullanım](../design/FIRST_USE_QUESTION_FLOW.md) taslağında süre seçimi yerine sonraki gelir günü sorularak değiştirilebilir bir kısa süre öneriliyor. [Dönem planı](../design/BUDGET_PLANNING_PERIODS.md) aynı takvimden aylık, okul dönemi ve 12 aylık görünümleri tanımlar. Sentetik 12 aylık kapanış +6.200 TL ve 5 Ekim ilk açık −1.800 TL kontrol edildi. R03, R04, karar kaydı, proje durumu, değişiklik kaydı ve devir güncellendi. Varsayılan süre, tekrar kuralları ve V1 görünüm kapsamı açık. Önceki commit `d96274e`. Yeni commit mesajı `research: compare short and long budget planning periods`.

## 3 Aralık — Düzenli gelir ve gider girişi

[Düzenli kalem taslağı](../design/RECURRING_BUDGET_ITEMS.md), tek girişten aylık/uzun planı, tek tarih veya sonraki tekrarları değiştirmeyi, yaz arası, kısa ay ve gerçekleşme eşlemesini işler. Burs/kira kartında altı sentetik durum kontrol edildi. Dönem planı, R03/R04, karar kaydı, proje durumu, değişiklik kaydı ve devir güncellendi. Tekrar türleri ve takvim varsayılanı, R07 anlaşılırlık testi ve bağımsız inceleme açık. Önceki commit `f60caca`. Yeni commit mesajı `research: model recurring budget items`.

## 3 Aralık — Kart, iade ve ayrı para birimi

[Ek R04 defterleri](../research/R04-card-refunds-currencies.md) ve ilk kullanım dalları güncellendi. Kısmi ödeme, kart iadesi, nakit iadesi/iptal, tarihli dönüşüm ve bilinmeyen iade günü olmak üzere beş sentetik grup kontrol edildi. R04 raporu, ilk kullanım tasarımı, karar kaydı, proje durumu, değişiklik kaydı ve devir güncellendi. Gerçek bankaların ürün kuralları, kur/yuvarlama politikası, öğrenci testi ve bağımsız inceleme açık. Önceki commit `20bd50a`. Yeni commit mesajı `research: validate card refunds and currency timing`.

## 3 Aralık — Davranış, ilk öneri ve öğrenci testi

R02/R05/R07 aynı çalışma paketinde IN_PROGRESS oldu. S027–S032 doğrulandı ve sicile eklendi. [Ortak karar kartı](../design/FIRST_DECISION_OPTIONS_AND_TEST.md), dört sentetik seçenek, beş ekran durumu ve aynı veriyle A/B kıyas düzenini içeriyor. Kaynak sicili, paket raporları ve dizini, karar kaydı, proje durumu, değişiklik kaydı ve bu devir güncellendi. Öğrenci katılımı, bildirim deneyi, mobil/prototip ve bağımsız inceleme açık. Önceki commit `690c9c7`. Yeni commit mesajı `research: connect behavior evidence with decision and UX tests`.

## 3 Aralık — Katalog, sosyal kapsam ve veri sınırı

R06/R08/R10 IN_PROGRESS. [Ortak veri sınırları](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md), S033–S041, kampüs kaynağı ve amaç bazlı akış matrisi, üç sosyal kapsam ve mağaza kontrolü kaydedildi. Paket raporları ve dizini, kaynak/karar kaydı, proje durumu, değişiklik kaydı ve devir güncellendi. Sakarya güncel fiyatı, Frankfurt yeniden yayın izni, kullanıcı testi ve gerçek veri akışının hukuk/teknik incelemesi açık. Önceki commit `05c3ed7`. Yeni commit mesajı `research: map catalog social and privacy boundaries`.

## 3 Aralık — Mimari, ürün ekonomisi ve pilot

R09/R11/R12 IN_PROGRESS. S042–S051, [kota ve gelir duyarlılığı](../finance/COST_MODEL.md) ve [Sakarya/Frankfurt pilot kartı](../design/PILOT_RESEARCH_AND_CHANNELS.md) kaydedildi. Raporlar, araştırma dizini, kaynak/karar sicilleri, proje durumu, değişiklik kaydı ve bu devir güncellendi. Örnek yükte 5.000 uzak kullanıcı/gün 60.000 belge okuması, örnek gelir modelinde 1.000 aktifte 15 ödeyenle başa baş üretiyor. Varsayımlar sentetik. Cihaz derlemesi ve veri güvenliği, gerçek satın alma, kaynak hakkı, saha erişimi ve bağımsız inceleme açık. Önceki commit `6a8eb15`. Yeni commit mesajı `research: compare architecture economics and pilot options`.

## 3 Aralık — Kapsam sentezi ve dönem denetim hazırlığı

R01–R12 ilk geçişte IN_PROGRESS. [Bağımsız inceleme dosyası](RESEARCH_REVIEW.md) D01–D15 kanıtlarını ve karşı kanıtları üç kapsam adayıyla birleştiriyor. [Ortak dönem kartında](../testing/CROSS_PERIOD_BUDGET_REVIEW.md) ilk 8 günde 50 TL harcama payı ve 4 Şubat’ta 180 TL açık aynı defterden çıktı. Altı değişiklik masa başında tekrar hesaplandı. Ürün kapsamı, kabul ölçütü, yol haritası, karar/durum/değişiklik kaydı ve devir güncellendi. D01–D15 araştırma aşamasında. Bağımsız inceleyen, öğrenci/dönüş kanıtı, cihaz ve yayın hakkı açık. Önceki commit `b998e7d`. Yeni commit mesajı `research: assemble review packet and cross-period cases`.

## 3 Aralık — Hibe zamanlaması ve Türkiye kaynak sınırı

[R01 hibe eki](../research/R01-mobility-grant-timing.md), ülke kanıtı, protokol, ülke dizini, S052–S056, karar/durum/değişiklik kaydı ve devir güncellendi. Sakarya duyuruları farklı hareketlilik ve açıklama tarihlerini kapsıyor. ESN özeti gerçekleşme beyanı sağlıyor, kesin madde paydası doğrulanmadı. TÜİK ve İPA tabloları yaşam ve eğitim gideri türleri için bağlam, ulusal kişisel nakit akışı için ölçüm bulunmadı. Sentetik 350 € vade için 150 € erken açık ve iki farklı hibe zamanlamasında 450 € son bakiye kontrol edildi. Saha, ödeme, cihaz, lisans ve bağımsız inceleme açık. Önceki commit `72781ce`. Yeni commit mesajı `research: verify mobility grant and country evidence`.

## 3 Aralık — Kampüs ulaşımı

[R06 ulaşım kıyası](../research/R06-campus-transit.md), S057–S060, veri standardı, ülke dizini, R06, katalog taslağı, karar/durum/değişiklik kaydı ve devir güncellendi. Sakarya hat kaynağında çoğaltma uyarısı kaydedildi ve tarife tutarı kopyalanmadı. Frankfurt dönem biletinde vade, bileşen, kullanım hakkı ve istisna ayrıldı. Sentetik defterlerde kart yükleme ve dönem katkısı iki kez sayılmadı. Fiilî güncellik, öğrenci hakkı ve yayın izni, daha geniş fiyat kapsamı ve bağımsız inceleme açık. Önceki commit `6218f39`. Yeni commit mesajı `research: compare campus transit payment models`.

## 4 Aralık — Kapalı beta, arayüz, gelir ve inceleme

Proje sahibi öğrenci doğrulamasını kapalı beta kapsamına aldı ve form bağlantısını kendi paylaşmayı belirtti. [Beta planı](CLOSED_BETA_PLAN.md), [form içeriği](../research/CLOSED_BETA_GOOGLE_FORM.md), [arayüz ve diller](../design/V1_INTERFACE_AND_LOCALIZATION.md), [gelir seçenekleri](../finance/REVENUE_OPTIONS.md) ve [ikinci yöntemle inceleme](INDEPENDENT_REVIEW_2026-12-04.md) eklendi. R04 çok olaylı gün notu, tasarım kapsamı, kaynak/karar kaydı, durum, değişiklik kaydı ve devir güncellendi. 1.125 sentetik defter ve temel ekonomi hesapları tekrarlandı. Bağımsız insan/kurum ve cihaz incelemesi, Google hesabında yanıtlayıcı erişimi, pilot ve ürün kararları açık. Önceki commit `3b32233`. Yeni commit mesajı `research: prepare closed beta interface and revenue review`.

## 4 Aralık — Form yayını

Proje sahibinin hesabında 12 soruluk [Google Form](../research/CLOSED_BETA_GOOGLE_FORM.md) yayımlandı. Beta kullanımı Evet → Beta görevi → Ortak bölüm. Hayır → Öğrenci araştırması → Ortak bölüm. İki yol canlı yanıtlayıcı görünümünde denendi ve test yanıtı gönderilmedi. Yönetim ekranında 0 yanıt görüldü, e-posta toplama ve özet kapalı. Bağlantıyla yanıtlanabilir ve kimseye bildirim gönderilmedi. Dağıtım proje sahibine ait. Yanıtlayıcı ve yönetim bağlantıları Git kaydına yazılmadı. Önceki commit `e153cd6`. Yeni commit mesajı `docs: record published closed beta research form`.

## 4 Aralık — İlk beta için kapsam ve giriş kontrolleri

[V1 önerisi](../design/V1_BETA_PROPOSAL.md), [altı sentetik hesap ve beta giriş kontrolleri](../testing/BETA_ENTRY_CHECKS.md), ürün kapsamı, beta planı, yol haritası, karar/durum/değişiklik kayıtları güncellendi. Keşif formu, ilk uygulama görevi ve ikinci kullanım paydaları ayrı. Kapsam taslak, bağımsız değerlendirici, onaylı cihaz çalışması, pilot erişimi ve sahip onayı açık. Önceki commit `92b48a9`. Yeni commit mesajı `research: prepare beta scope and entry checks`.

## 4 Aralık — Beta aynı gün vade ve dönem kontrolü

[Altı inceleme girdisi](../testing/BETA_REVIEW_TASKS.md) ve [masa başı sonuçları](BETA_CALCULATION_AUDIT.md) kaydedildi. 4. günde kira burstan önceyse mümkün tüm sıralarda 20–100 TL gün içi açık var, kapanış 100 TL. Aynı gün vadeyi gizleyen kısa ufuk riski ve üç belgedeki iki koşul genellemesi düzeltildi. Tasarım, test, karar, durum, değişiklik ve devir kayıtları güncellendi. Ayrı değerlendirici, kapsam kararı ve yetkili cihaz testi açık. Önceki commit `87b8dde`. Yeni commit mesajı `research: check beta payment timing and period boundaries`.

## 5 Aralık — Bağımsız hesap incelemesi ve cihaz kabulü

Proje sahibinin sunduğu rapor `2433b8b` üzerindeki BT01–BT06 ve altı ek örneği ayrı kontrol etti. [Hesap incelemesi kaydı](BETA_CALCULATION_AUDIT.md), [üç dilde beta kuralları](../design/BETA_BALANCE_RULES.md), [ilk cihaz kabul listesi](../testing/FIRST_DEVICE_ACCEPTANCE.md), yol haritası, karar, durum, değişiklik ve devir güncellendi. D02/D04/D10/D07/D12 ilk beş karar. Kararlar araştırma statüsünde, mimari denetim ve gerçek cihaz sonuçları yok. Önceki commit `2433b8b`. Yeni commit mesajı `research: translate independent review into prototype criteria`.

## 5 Aralık — Yerel mimari, yedek ve kurtarma

[İlk beta mimari incelemesi](BETA_ARCHITECTURE_REVIEW.md), R10/R11 bağlantıları, S066–S068, karar/yol haritası/durum/değişiklik kayıtları güncellendi. İlk sentetik prototip için yerel, hesap gerektirmeyen ve kapalı dışa aktarım önerildi. Şifreli dosyayla kurtarma ve uzak senkron ayrı adaylar. Kayıt güvencesi, kapsam onayı, bağımsız mimari denetim ve cihaz kanıtı açık. Önceki commit `d681456`. Yeni commit mesajı `research: review local beta storage and recovery`.

## 5 Aralık — İlk cihaz prototipi onayı ve uygulama

Proje sahibi önceki Android APK kapsamını açıkça onayladı, Android ve iOS'ta hızlı ve özenli arayüz istedi. `prototype/first-device` dalı `27e9271` üzerinden açıldı. [Uygulama ve derleme yönergesi](../../app/README.md), [onay](../decisions/DECISION_REGISTER.md#ilk-cihaz-prototipi-onayı) ve ilk cihaz kabul ölçütleri ayrı. Kod örnek defter, kuruş tabanlı hesap, kısa ve uzun dönem, yerel SQLite tercihi, harcama ve gecikme senaryosu içerir. Fiziksel Android/iOS, bağımsız mimari ve saha kanıtı açık. Yeni commit mesajı `feat: build the first UniPeg device prototype`.

TypeScript, beş otomatik hesap ve kayıt testi ile 320 ve 390 CSS piksel genişlikte mobil tarayıcı akışı geçti. Web denemesinde 80 TL ek harcama 5 Ocak'ta 30 TL açık gösterdi ve yeniden yüklemede korundu. Ayarlarla geciktirilen burs 8 Ocak'ta 130 TL kısa dönem açığı verdi. Android release derlemesi ve lint geçti. 0.1.0 ARM64 APK için imza, paket ve ELF hizalaması, ağ izinleri ve gömülü çalışma zamanı doğrulandı. APK boyutu ve SHA-256 [uygulama yönergesinde](../../app/README.md) kayıtlı. ADB'ye bağlı telefon bulunmadı. iOS proje dosyaları ve Hermes paketi oluşturuldu. Xcode ile iOS cihaz derlemesi veya imzalama yapılmadı. S069–S070 araç belgelerine bağlanır.

## 5 Aralık — İkinci cihaz build’i ve yerel bütçe çekirdeği

Proje sahibi ikinci build'i hesap mantığı önceliğiyle yetkilendirdi. `prototype/second-build` tabanı `ee9547d`. [Sürüm ve hesap sınırları](../../app/README.md#020-yerel-bütçe-çekirdeği), yol haritası, onay, durum ve bu kayıt güncellendi. Ortak platform kodu kişisel defter, bakiye ve tarihli kalemler, tekrar ve istisnalar, gerçekleşme eşleme, aynı gün alt/üst açık, kısa/ay/dönem/12 ay planı, birikim, kart, esnek gider ve yerel saklama ekler. S069–S070 durumu önceki kaynak sicilinde geçerli. Çalışmada test ve önizleme kayıtları sentetik.

22 test ve TypeScript denetimi geçti. Aynı gün sıra hesabı 350 küçük sentetik defter için her geçerli dizilimle karşılaştırıldı. Mobil tarayıcıda elle veri girişi, farklı işlem sırası, gelir hariç karşılaştırma, yeniden yükleme, birikim, kart, dönem, gerçekleşen kayıt, eksik tarih, Almanca, ayrı EUR defteri ve örnek defter açıldı. İmzalı Android release APK ve iOS Hermes paketi oluştu. Fiziksel cihazda güncelleme, açılış hızı, iOS cihaz imzası, bağımsız denetim ve üretim kararları açık. Yeni commit mesajı `feat: build the offline personal budget engine`.

## 5 Aralık — 0.3.0 ilk kullanım ve günlük akış

Proje sahibi 0.3.0 prototipini onayladı. `prototype/third-build` tabanı `7489965`. İlk plan üç adım, Bugün ekranında karşılaştırmalı harcama denemesi, planlı veya yeni gerçekleşen işlemi hızlı kaydetme ve asgari planda esnek gider adları eklendi. Model ve saklama biçimi 0.2.0 ile aynı kaldığı için kayıt taşımak gerekmedi. [Kapsam ve tekrar adımları](../../app/README.md#030-ilk-kullanım-ve-günlük-akış)

24 otomatik test ve TypeScript denetimi geçti. Mobil önizleme 360 CSS pikselde 80 TL denemesi ve gerçekleşen işlemleri, 320 CSS pikselde 0.2.0 önizlemesinde kaydedilen defterin veri değişmeden açılmasını doğruladı. Android release ve lint geçti. Aynı test imzası, ARM64, sürüm kodu 3 ve gömülü uygulama paketi doğrulandı. iOS Hermes paketi oluştu. Fiziksel kurulum ve güncelleme, erişilebilirlik, açılış hızı ve iOS cihaz derlemesi açık. Yeni commit mesajı `feat: guide first budget setup and daily decisions`.

## 5 Aralık — 0.4.0 plan değişikliği karşılaştırması

Proje sahibi 0.4.0'a geçişi onayladı. `prototype/fourth-build` tabanı `340decb`. Bugün ekranında sıradaki ödeme, aynı vadede önce/sonra planı, gelir gecikmesi, gider tutarı/tarihi, yeni etkinlik ve seçilen esnek giderin geçici olarak taşınması eklendi. Kayıt biçimi 0.3.0 ile ortak. [Kapsam ve tekrar adımları](../../app/README.md#040-plan-değişikliği-karşılaştırması)

29 otomatik test ve TypeScript denetimi geçti. 320 CSS pikselde burs örneği, 360 CSS pikselde 0.3.0 defterini açma, iptal etme, uygulama, yeniden açma, gideri değiştirme ve etkinlik ekleme denendi. Android release ve lint geçti. ARM64 sürüm kodu 4, aynı test imzası ve gömülü çalışma zamanı doğrulandı. iOS Hermes paketi oluştu. Fiziksel kurulum, ekran okuyucu ve açılış ölçümü, iOS cihaz paketi ve beta onayı açık. Yeni commit mesajı `feat: compare budget plan changes and defer flexible expenses`.

## 5 Aralık — 0.5.0 harcama kararı ve geri alma

Proje sahibi dört harcama özelliğini ve daha sağlam derleme doğrulamasını onayladı. `prototype/fifth-build` tabanı `188cdbe`. Üç nakit seçeneği, harcama payı açıklaması, mevcut nakit denemesini bir kez kaydetme ve defter başına son finansal değişikliği geri alma eklendi. 0.4.0 verisi aynı yerel şemada açılır, geri alma alanı isteğe bağlıdır. [Kapsam ve tekrar adımları](../../app/README.md#050-harcama-kararı-ve-geri-alma)

38 otomatik test ve TypeScript denetimi geçti. Tarayıcıda önceki deftere yazılmadan açılış, 320 ve 390 CSS piksel, TR/EN/DE, kayıt hatasında yeniden deneme, çift dokunuş, kapatıp açma, geri alma ve etkinliği planlama doğrulandı. Android release ve lint geçti. Paket doğrulayıcı APK imzası, paket kimliği ve sürümü, gömülü çalışma zamanı, ARM64 ve 16 KB hizalamasını doğruladı. 0.4.0 APK'sı sürüm denetiminden geçmedi. iOS Hermes paketi oluştu. Fiziksel kurulum, cihaz erişilebilirliği ve açılış ölçümü, imzalı iOS paketi ve beta onayı açık. Yeni commit mesajı `feat: complete spending decisions with durable undo and build verification`.

## 5 Aralık — 0.6.0 kart ve haftalık harcama

Proje sahibi kalan ürün işlerinde ve testte ilerlemeyi istedi. `prototype/sixth-build` tabanı `1170fff`. Kart alışverişini yeni veya mevcut ekstreye bağlama, kullanılan limitte ayrı eşleme ve isteğe bağlı haftalık yemek/ulaşım/sosyal yaşam hedefleri eklendi. Geri alma karşılaştırması yeni eklenen isteğe bağlı alanları da kapsıyor. [Kapsam ve tekrar adımları](../../app/README.md#060-kart-ve-haftalık-harcama)

45 otomatik test ve TypeScript denetimi geçti. 0.5.0 defteri mobil önizlemede aynı kayıtla açıldı. Ekstreye dahil 80 TL eklenmedi, dahil olmayan 80 TL ile 150 TL ekstre 230 TL oldu. Haftalık 100 TL yemek hedefinde 20 TL kaldı. 0.5 karar akışı geriye dönük tekrarlandı. Aynı SQL ile ayrı SQLite dosyasında kesilen işlem önceki kaydı korudu ve tamamlanan işlem yeniden açıldı. Android ARM64 sürüm 6 APK aynı imzayla paket denetiminden geçti. Android 9 x86_64 emülatörde ilk denemeyi işletim sistemi arayüzü durdurdu. İkinci denemede çevrimdışı oluşturulan 140 TL defter 0.5.0'dan 0.6.0'a korunarak taşındı. Yeni 80 TL kart kaydı nakdi değiştirmedi, ekstre uygulamayı zorla kapatıp açınca korundu ve geri alma 80 TL denemesini geri getirdi. Geri alma sonrasında bakiye alanı son ekran kontrolünde görülemedi. Emülatörü yeniden başlatarak yapılan son kontrol aktivite açılışında zaman aşımına uğradı. iOS Hermes paketi oluştu. Fiziksel kurulum, ekran okuyucu, açılış ölçümü, işletim sistemi yedeği ve iOS cihaz paketi açık. Yeni commit mesajı `feat: finish card statement reconciliation and weekly spending`.

## 5 Aralık — 0.7.0 kampüs ve Keşfet

Proje sahibi yeni ürün işlerini, üniversiteleri ve çevresindeki mekânları önceliklendirdi. `prototype/seventh-build` tabanı `8587e64`. Kampüs araması/seçimi, serbest ülke-şehir-üniversite kaydı, kişisel kafe/yer ve tarihli etkinlik, kategori ve ücretsiz giriş filtresi, favoriler, ziyareti bütçede deneme ve planlı gider ekleme uygulandı. [Kapsam ve tekrar adımları](../../app/README.md#070-kampüs-ve-keşfet)

Yedi kaynak bağlantısı S035 ve S072–S077'ye dayalı. Fiyat, seans, saat ve indirim doğrulaması kapsam dışı. Bilinmeyen dış fiyatın yerine öğrenci kendi tutarını girer. 50 otomatik test, TypeScript ve 0.6.0 defteriyle mobil önizleme geçti. Ziyaret toplamında 180 + 60 + 120 = 360 TL doğrulandı, karşılaştırma ve kaydetme farklı adımlar. Android ARM64 APK’nın sürümü ve 0.6.0 ile ortak imzası doğrulandı. Açık ürün işleri kapsamı genişletecek fiyat/süre doğrulaması, etkinlik ve fırsat planı, ek dil ve para birimi. Yeni commit mesajı `feat: connect campus discovery with the spending plan`.

## 5 Aralık — 0.8.0 bütünleşik ürün

Proje sahibi tek tek özellik yerine günlük kullanımın uçtan uca kurulmasını istedi. `prototype/integrated-app` tabanı `e4f73a7`. Bugün, Keşfet, Takvim ve bütçe birbirine bağlandı. Kayıtlı ziyaret ödeme ve katılımı ayrı izliyor. Kart işlemi planlı nakdi aynı kayıtta kapatır, gerçek nakit ödeme var olan kalemi işler. Ücretsiz plan, iptal/yeniden açma, tarihin değiştirilmesi, davet önizleme ve geçmişten tekrar plan var. 52 para biriminin alt birimi S078 ile kontrol edildi. 59 otomatik test, TypeScript, 0.7 defter ve yer kayıtlarıyla bütünleşik mobil akış, eski kart akışı, Android ARM64 paket denetimi ve iOS Hermes paketleme geçti. [Ürün tasarımı](../design/PRODUCT_EXPERIENCE.md) ve [çalıştırma](../../app/README.md#080-bugün-keşfet-takvim-ve-defter-akışı).

Açık işler canlı katalog ve etkinlik dağıtımı, takipli öğrenci fiyatı/indirim, şifreli cihaz aktarımı, cihazda doğrulama ve iOS imzası. Yeni commit mesajı `feat: unify campus plans, payments and the student calendar`.

## 6 Aralık — 0.9.0 haftalık kampüs

`prototype/campus-week` tabanı `e430f9c`. 13 yeni bağlantı ve tarihli kayıtla katalog 20 kayda çıktı. Bugün ve Keşfet'ten yedi günlük görünüm, geçerli fırsatlar, son kayıt uyarısı, uygunluk onayıyla ücret aktarımı, ulaşım ve plana kayıt çalışıyor. Eski defter, favoriler ve plan kayıtları korunuyor. S079–S088, 6 Aralık kaynak anlık görüntüsü. [Katalog kuralları](../design/CAMPUS_CATALOG.md)

64 otomatik kontrol ve 0.8'den mobil önizleme geçişi. Gerçek kaynak etiketi, ücretsiz etkinlik/koşullu indirim, günü dışında planlayamama, kayıt tarihi, 3,50 EUR ulaşım ve teklif/duyuru süresi geçti. Android ARM64 APK 0.8 ile aynı test imzasını kullandı. iOS Hermes kod paketi üretildi. Resmi canlı yenileme servisi, yerel şifreli yedek, imzalı iOS cihaz paketi ve gerçek cihaz denetimi açık. Yeni commit mesajı `feat: connect weekly campus events and sourced offers with planning`.

## 6 Aralık — 0.10.0 katalog paketi ve toplam bütçe

`prototype/catalog-pack-budget` tabanı `ef92c51`. Dosya seçici, revizyon ve kaynak alanı kontrolü, açık önizleme, ayrı yerel katalog kaydı ve toplam bütçeye göre Keşfet eklendi. İlk paket S089–S091'deki üç yeni duyuruyu taşır. Bütçeye uyan, tutarı belirsiz ve bütçeyi aşan seçenekler ayrı görünür. Yol ve ek masraf tahmini ziyaret ekranına geçer. [Katalog paketi](../../app/catalog-packs/unipeg-campus-01.json) · [Tasarım](../design/CAMPUS_CATALOG.md#010-dosya-ile-katalog-yenileme)

69 otomatik kontrol ve 0.9'dan mobil önizlemede defter/favori geçişi. Bozuk dosya, eski revizyon, kişisel verinin değişmemesi, yeniden açılışta katalog, toplam ve takvime aktarım doğrulandı. Android ARM64 APK imzası, sürüm kodu ve ABI denetlendi. iOS Hermes kod paketi üretildi. Otomatik yenileme, dosya imzası, şifreli cihaz aktarımı ve gerçek cihaz dosya seçici denemesi açık. Yeni commit mesajı `feat: import local campus packs and compare full visit costs`.

## 7 Aralık — 0.11.0 şifreli yerel yedek

`prototype/encrypted-backup` tabanı `f1595d3`. Ayarlar şifreli dosya oluşturma, parola ve defter biçimi doğrulaması, tarih/adet önizlemesi ve açık değiştirme onayı içerir. Defter, ziyaret, kişisel yer ve favori tek dosyaya alınır. Katalog ve dil ayarı kendi saklama alanındadır. Önizlemeden sonra değişen defter korundu. [Tasarım ve kabul adımları](../design/LOCAL_BACKUP.md), [kaynak sicili S093–S098](../evidence/SOURCE_REGISTER.md), [karar kaydı](../decisions/DECISION_REGISTER.md#011-şifreli-yerel-yedek), proje durumu ve değişiklik kaydı güncellendi.

75 otomatik test, TypeScript, 0.10 yerel verisiyle mobil tarayıcı geçişi, yanlış parola/bozuk dosya/iptal, açık onaylı geri yükleme, temiz tarayıcı profili ve TR/EN/DE görünümü geçti. Kampüs ve takvim denetimleri tekrar geçti. Chromium'dan üretilen sentetik dosya Android şifreleme sınıfında JDK ile açıldı ve geri yolda Web Crypto ile okundu. Android ARM64 release APK, 0.10 ortak test imzası, ağ izni kontrolü ve 16 KB hizalaması doğrulandı. iOS Hermes kod paketi ve modül bağlantısı hazır. Fiziksel cihaz, iOS yerel derleme ve bağımsız güvenlik incelemesi açık. Yeni commit mesajı `feat: add encrypted local backup and restore`.

Emülatör eki. Android 9 x86_64, Wi-Fi ve veri kapalı, temiz çalışma alanı. Sistem dosya seçicisi ile kayıt, aynı dosyada yanlış parola reddi ve doğru parola sonrası önizleme, onay ve geri yükleme geçti. İlk test betiği sistem düğmesini `Save` yerine `SAVE` olarak eşleyince tekrar tamamlandı. Paket kaynak commit'i `ddb03ef`. Test kaydı commit mesajı `docs: record Android backup picker verification`.

## 10 Aralık — 0.11 modül ve arayüz incelemesi

0.11 mobil web önizlemesinde 390 × 844 piksel ve Türkçe sentetik defterle ilk kullanım, Bugün, Plan, Keşfet ve Ayarlar görüldü. Harcama payı önde. Düğme hiyerarşisi, Plan/Takvim geçişi, Keşfet'te sonuçların konumu ve ayarların gruplandırılması için [öneri ve kabul ölçütleri](../design/V1_INTERFACE_AND_LOCALIZATION.md#10-aralık--011-ekran-incelemesi) kaydedildi. Uygulamanın test edilen paketi 0.11. Git tabanı `6cbbe3b`. Bu oturum commit mesajı `docs: review UniPeg 0.11 interface and priorities`. Proje durumu güncellendi. Fiziksel ekran ve öğrenci gözlemi, 0.12 kapsamı ve katalog dağıtım kararları açık.

## 10 Aralık — 0.12.0 arayüz yerleşimi

`prototype/interface-refinement` tabanı `7271d91`. Bugün'de ana harcama denemesi, işlem ayrıntısına giden sıradaki ödeme, gerçekleşen kayıt satırları, Plan'da Bütçe/Takvim ve korunan vade, Keşfet'te katlanabilir filtre ve yönetim, Ayarlar'da grup ve silme onayı uygulandı. Defter ve katalog biçimleri ortak. [Ekran yerleşimi](../design/V1_INTERFACE_AND_LOCALIZATION.md#012-yerel-prototip), [kabul betiği](../../app/scripts/verify-interface.py), proje durumu ve değişiklik kaydı güncellendi.

75 otomatik test, TypeScript, 0.11'den mobil web geçişi, 250 TL pay ve 180 TL deneme, başa baş/açık/eksik tutar, TR/EN/DE, kampüs, kart, yedek ve geri yükleme geçti. İlk arayüz denetiminde boş deftere yedek geri yükleme mesajının ekranla birlikte sıfırlandığı görüldü. Yedek ekranı aynı konumda tutularak düzeltildi ve yeniden doğrulandı. Android ARM64 APK sürüm 12, 0.11 ile aynı test imzası, 16 KB hizalama ve paket denetimi geçti. iOS Hermes kod paketi hazır. Fiziksel cihaz, ekran okuyucu, imzalı iOS paketi ve öğrenci karşılaştırması açık. Commit mesajı `feat: refine the UniPeg decision and campus interface`.

## Devam promptu

```text
Unipeg projesinde prototype/interface-refinement dalından devam et. AGENTS.md okuma sırasını izle. 0.12 yerleşimini ve veri uyumluluğunu temel al. Yetkili fiziksel cihaz kanıtı varsa ilk karar ve erişilebilirlik sonuçlarını kaydet. Kampüs kapsamını büyütürken katalog imza ve otomatik dağıtım seçeneklerini D06/D10/D12 altında mevcut çevrimdışı güncellemeyle ayrı kıyasla.
```
