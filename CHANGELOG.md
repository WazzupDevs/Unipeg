# Değişiklik kaydı

## 2026-12-10 — 0.12.0 arayüz yerleşimi

- Bugün ekranında önde harcama payı, bir ana deneme eylemi ve ayrıntısı açılabilen sıradaki ödeme var. Gerçekleşen işlemler ile plan araçları gruplandırıldı.
- Plan içindeki Bütçe/Takvim seçimi, önceki vade görünümünü korur. İşlemler tarihli satırlar halinde, ziyaret ve ödeme tarihleri ayrı gösterilir.
- Keşfet'te arama ve yer sonuçları öne alındı. Filtreler ve katalog işlemleri gerektiğinde açılır. İlk kullanım ve Ayarlar grupları düzenlendi.

## 2026-12-07 — 0.11.0 şifreli yerel yedek

- Ayarlar'dan kişisel defter, ziyaret, yer ve favoriler parolalı dosyaya aktarılır. Android ve iOS sistem dosya seçicisini, web tarayıcı indirmesini kullanır.
- Geri yükleme parola ve kayıt yapısı doğrulamasıyla başlar. Önizleme tarih ve kayıt adetlerini gösterir. Açık onaydan sonra kişisel kayıtlar tek işlemde değiştirilir.
- 0.10 kayıt biçimi korunur. Kampüs kataloğu ve dil tercihi ayrı depolanır. Türkçe, İngilizce ve Almanca yedek ekranı eklendi.

## 2026-12-06 — 0.10.0 katalog paketi ve toplam bütçe

- Kaynaklı katalog dosyası sistem seçicisinden önizlenir ve cihazda ayrı saklanır. İlk paket üç duyuru ekler.
- Keşfet, seçilen haftayı giriş, gidiş-dönüş ve ek masraf toplamıyla süzer. Bilinmeyen maliyet ayrı kalır.
- Sonuç seçildiğinde yol ve ek masraf tahmini planlamaya taşınır. 0.9 kayıt geçişi ve yeniden açılış doğrulandı.

## 2026-12-06 — 0.9.0 haftalık kampüs

- Bugün ve Keşfet'ten yedi günlük kampüs takvimi. Ziyaret ve fiyat geçerliliği, kaynak bağlantısı ve kayıt süresi birlikte gösteriliyor.
- Esentepe/Serdivan ve Frankfurt için 13 yeni kayıt, bunların dokuzu tarihli etkinlik. Açık ve öğrencilik koşuluna bağlı giriş bedeli ayrı.
- Ücretin seçilmesi, ulaşım ve takvime ekleme aynı akışta. Süresi dolan duyuru arşive taşınır, kişisel plan kayıtları korunur.

## 2026-12-05 — 0.8.0 bütünleşik günlük kullanım

- Bugün’de yedi günlük etkinlikler, Keşfet’te harcama payına uygun giriş filtresi ve Plan’da Takvim. Ziyaret günü ile ödeme günü ayrı.
- Ziyaret için nakit/kart kaydı, ücretsiz plan, iptal ve yeniden açma, katılım işareti, geçmişten tekrar plan ve yer/tarih ile davet önizlemesi.
- 52 para birimi için arama ve yerel tamsayı ölçeği. 0.7 defterleri korunur.

## 2026-12-05 — 0.7.0 kampüs ve Keşfet

- Kampüs seçimi, kişisel üniversite ve kampüs kaydı, ad/kategori araması, ücretsiz giriş filtresi, kişisel yer ve tarihli etkinlik, favoriler.
- Esentepe, Serdivan ve Campus Westend için yemek, kafe, spor ve eğlence bağlantıları. Dış fiyatlar ve seans bilgileri kopyalanmıyor.
- Bilet/yemek, ulaşım ve ek masraf tek ziyarette toplanıyor. Defter ile ortak vadede hesap, benzer seçenek maliyeti ve açık onayla kategoriye bağlı planlı harcama kaydı eklendi.
- 50 otomatik test ve 0.6.0 defterinden tekrar çalıştırılabilir mobil önizleme denetimi geçti.

## 2026-12-05 — 0.6.0 kart ve haftalık harcama

- Kart alışverişi var olan veya yeni ekstreye bağlanıyor. Bildirilen kart limiti, kullanılan tutar ve nakit etkisi ayrı tutuluyor.
- İsteğe bağlı yemek, ulaşım ve sosyal yaşam haftalık hedefleri gerçekleşen harcamaları izliyor.
- Eski defterlerde yeni alanların ilk kez yazılması da geri alma noktası üretiyor. 45 test, 0.5.0'dan açılan defterle mobil akış ve Android paket doğrulaması tamamlandı.

## 2026-12-05 — 0.5.0 harcama kararı ve geri alma

- Aynı harcamanın bugün, daha az tutarla bugün ve ileriki tarihteki sonucu ortak vadede karşılaştırılıyor. Bugünkü payı belirleyen bakiye, tarih, ödeme ve gelirler açılabiliyor.
- Nakit denemesi tek işlemle gerçekleşen kayıt oluyor. Her defterin son değişikliği cihazda saklanıp geri alınabiliyor.
- 38 otomatik test, kayıt hatası ve çift dokunuşu sınayan yeniden çalıştırılabilir tarayıcı denetimi, Android paket doğrulayıcısı ve iOS Hermes paketi tamamlandı.

## 2026-12-05 — 0.4.0 plan değişikliği karşılaştırması

- Bugün ekranına sıradaki ödeme eklendi. Bir gelir veya giderin tarihini ve tutarını değiştirme, yeni etkinlik ekleme ve esnek gideri erteleme aynı karşılaştırmada denenebiliyor.
- Mevcut ve değişen plan ortak tarihe kadar hesaplanıyor. İlk artan açık, ödemenin adı, en büyük açık ve erteleme sonrası kalan tutar görünür.
- 29 otomatik test, mobil önizlemede 0.3.0 kaydını açma ve değişikliği uygulayıp geri açma akışı, imzalı Android APK ve iOS Hermes paketi tamamlandı.

## 2026-12-05 — 0.3.0 ilk kullanım ve günlük akış

- Başlangıç parası, sonraki gelir ve yaklaşan ödemeler üç adımda giriliyor. Bilinmeyen veri ayrı belirtiliyor.
- Harcama denemesi önceki ve sonraki açığı, tarihi ve o günkü ödeme adlarını gösteriyor. Bugün ekranından gelen gelir ve tamamlanmış ödeme kaydedilebiliyor.
- 24 otomatik test, 0.2.0 yerel kaydını açan mobil tarayıcı kontrolü, Android ARM64 APK ve iOS Hermes paketi tamamlandı.

## 2026-12-05 — 0.2.0 yerel bütçe çekirdeği

- Kişisel defter, başlangıç bakiyesi, tekil ve düzenli gelir/gider, gerçekleşme kaydı ve işlem sırası eklendi.
- Kısa vade, ay, okul dönemi ve 12 ay, birikim, açık uyarısı, asgari plan ve ayrılmış TRY/EUR/USD defterleri aynı tarihli hesap motorundan çalışıyor.
- Android 0.2.0 ARM64 APK, ortak iOS Hermes paketi, 22 otomatik test ve mobil tarayıcı akışı doğrulandı.

## 2026-12-05 — İlk cihaz prototipi

- Açık sahip onayıyla `prototype/first-device` dalı açıldı.
- Günlük harcama, ay ve dönem görünümü, tutar simülasyonu, geciken burs, TR/EN/DE metinleri ve yerel senaryo kaydı eklendi.
- Android ve iOS ortak Expo/React Native kaynakları ve yerel geliştirme komutları kaydedildi.

## 2026-12-05 — İlk prototipin yerel veri ve kurtarma incelemesi

- D07/D10/D12 için yerel defter, şifreli dosya ve hesaplı senkron karşılaştırıldı. İlk sentetik prototip için veri sınırı, kayıt, göç, kurtarma ve silme akışı yazıldı.
- S066–S068 Apple ve OWASP belgeleri kaydedildi. Platform yedekleri ile cihazdan cihaza aktarım ayrı doğrulama yolları olarak izleniyor.

## 2026-12-05 — Bağımsız inceleme çıktısı ve cihaz kabulü

- Proje sahibinin ilettiği hesap raporu kaydedildi. BT01–BT06 ve altı ek sentetik örneğin sonuçları örtüşüyor.
- Aynı gün ödeme, burs eşleştirme, sıfır pay, birikim ve para birimi için üç dilde tasarım kuralları, beş öncelikli karar ve cihaz kabul listesi hazırlandı.

## 2026-12-04 — Beta için aynı gün vade ve dönem kontrolü

- Altı sentetik inceleme görevi ve ayrı sonuç kaydı eklendi. Aynı gün kısmi sıra, beklenen gelir ve kısa/uzun plan sınırları üç tasarım belgesinde tutarlı hale getirildi.
- Bağımsız inceleyenin girdi ve sonuçları ayrı okuyabileceği inceleme akışı hazırlandı. Kapsam ve cihaz kanıtı açık.

## 2026-12-04 — İlk beta kapsam önerisi ve giriş kontrolleri

- Kişisel karar çekirdeği, kampüs/dil ve gelir kapsamı adayları tek karar dosyasında toplandı.
- Altı tarihli hesap örneği ve ilk davet öncesi cihaz kontrolleri kaydedildi. Yayındaki keşif formu, ilk görev ve ikinci kullanım ölçümleri ayrı paydalara bağlandı.

## 2026-12-04 — Kapalı beta, arayüz ve ürün ekonomisi

- Sahip yönüyle öğrenci görevi ve tekrar kullanım kapalı beta planına alındı. Google Form metni, üç dilde ekran örnekleri, aday kampüsler ve altı gelir yolu kaydedildi.
- Ayrı hesap yöntemiyle 1.125 sentetik defter denendi. Aynı günde üç belirsiz olay için gün içi risk eklendi. S061–S065 kaydı ve proje devri güncellendi.

## 2026-12-03 — Kampüs ulaşımının fiyat ve dönem modeli

- S057–S060 ile Sakarya kampüs hattı ve Frankfurt dönem bileti karşılaştırıldı. Çoğaltma koşulu, ödeme vadesi, hizmet kapsamı ve biniş gideri ayrıldı.
- Sentetik kart yükleme ve dönem katkısı örneklerinde çift sayım sınandı. Ülke dizini, kaynak ve karar kayıtları güncellendi.

## 2026-12-03 — Öğrenci hareketliliği ve ülke kanıtı

- S052–S056 eklendi. Sakarya Erasmus duyuruları, Avrupa Komisyonu çerçevesi, özgün ESN özeti, TÜİK tablosu ve İPA yerel barınma raporu kapsamlarına göre ayrıldı.
- Hibe hakkı, beklenen tarih ve gerçekleşen para için sentetik görev ve görüşme maddesi oluşturuldu. Ülke ve karar kayıtları güncellendi.

## 2026-12-03 — Karar sentezi ve dönem tutarlılığı

- On iki paketi D01–D15 ve geliştirme kapısıyla ilişkilendiren inceleme dosyası, üç kapsam kıyası ve altı karşılaştırmalı dönem kontrolü hazırlandı.
- İlk karar, birikim, bilinçli açık ve asgari gider örnekleri aynı defterde tekrarlandı. Bağımsız inceleme, öğrenci ve cihaz kanıtı açık.

## 2026-12-03 — Mimari, ürün ekonomisi ve pilot seçenekleri

- R09, R11 ve R12 başladı. S042–S051, mağaza ve sağlayıcı koşulları kıyası, üç mimari seçeneği, sentetik finans hesabı ve iki kampüs için ortak ölçüm kartı eklendi.
- D07, D11, D12 ve D13 için kanıt ve karşı kanıt işlendi. Cihaz doğrulaması, ödeme, izinli saha ve bağımsız inceleme açık.

## 2026-12-03 — Katalog, sosyal kapsam ve veri sınırı

- R06/R08/R10 ilk geçişi. İki kampüs, üç sosyal kapsam, amaç bazlı veri haritası ve dokuz kaynak kaydedildi.

## 2026-12-03 — Davranış, karar önerisi ve öğrenci testi

- R02/R05/R07 ilk geçişi ortak çıktı halinde işlendi. Altı kaynak, dört sentetik seçenek ve öğrenci karşılaştırma protokolü eklendi.

## 2026-12-03 — Kart, iade ve kur kontrolü

- Kısmi ödeme, kart/nakit iadesi, iptal, farklı para birimi ve bilinmeyen iade günü için beş sentetik kontrol grubu eklendi.

## 2026-12-03 — Düzenli gelir ve gider girişi

- Aynı takvimde tekrar, duraklama, tek tarih ve ileriye dönük düzenleme ile kısa ay davranışı taslaklaştırıldı. Altı sentetik kontrol kaydedildi.

## 2026-12-03 — Kısa hesap ve dönem planı

- İlk kullanımda değiştirilebilir kısa süre önerisi, aylık, okul dönemi ve 12 aylık plan görünümleriyle karşılaştırıldı. Düzenli gelir ve giderlerin farklı aylarda devam ettiği örnekte ilk açık ve kapanışlar doğrulandı.

## 2026-12-03 — R03 ilk kullanım taslağı

- Üç ilk soru, kart ve birikim gibi koşullu dallar, veri durumları ve beş sentetik ekran cevabı yazıldı. Öğrenci ve bağımsız inceleme için gözlem maddeleri eklendi.

## 2026-12-03 — R04 ilk nakit akışı kontrolleri

- Sekiz sentetik defterle ilk harcama payı, aynı gün işlem sırası, ekstre vadesi, birikim hedefi ve açık durumları kontrol edildi. İlk ekran girdi adayları ve kalan araştırma soruları kaydedildi.

## 2026-12-03 — İlk ekranın harcama akışları

- Birikim hedefli günlük plan, eşiği aşma uyarısı ve aylara devreden açık, temel ihtiyaçları koruyan asgari harcama örnekleri kaydedildi.

## 2026-12-03 — İlk ekran önceliği

- Bugün açık vermeden harcanabilecek tutarın ilk sırada gösterilmesine yönelik sahip onayı kaydedildi. Birikim, bilerek açık ve mevcut açık sentetik örnekleri eklendi.

## 2026-12-02 — R01 ilk karar kıyası

- T1–T3 yeni bir Actual Budget dosyasında tekrarlandı ve tarihli defterle kontrol edildi.
- Gözlenen işlem sayısı, koşullu ilk girdi adayları ve dengeli saha kıyası için ikinci sentetik kart belgelendi.

## 2026-12-02 — UniPeg GitHub bağlantısı

- Proje sahibinin izniyle public UniPeg deposuna mevcut başlangıç commit’i korunarak temel ve R01 geçmişi aktarıldı.
- Çalışma hedefi ve aktarımın commit kimliği eşlemesi kaydedildi.

## 2026-12-02 — R01 ülke, rakip ve görüşme araştırması

- S014–S026 eklendi. Türkiye, Almanya, Fransa, İrlanda ve Rusya bulguları kaynak sınırlarıyla güncellendi.
- Actual Budget ve FlyBudget’ta sentetik görevler, altı kayıtlı rakipte erişim ve CFPB kâğıt yöntemi incelendi.
- Görüşme protokolü, D01/D02/D11/D13 karşı kanıtı ve kalan araştırma kapıları kaydedildi.

## 2026-12-02 — R01 araştırma başlangıcı

- `research/r01-product-market` dalında ilk 13 kaynak, rakip ve ülke ön bulguları ve test senaryoları kayda alındı.
- R01 durumu IN_PROGRESS oldu. Görev, görüşme, ödeme ve pazar kanıtı açık kalemleri belirlendi.
- Araştırma durum ve oturum devri güncellendi.

## 2026-12-02 — Phase 0 başlangıcı

- Ürün ilkeleri, yetki ve geliştirme kapısı kayda alındı.
- 12 araştırma paketi, çalışma sırası ve ilk R01 planı açıldı.
- Karar ve risk sicili, izlenebilirlik, kabul ölçütleri, sınır durumları ve araştırma şablonları hazırlandı.
- `main` yerel Git başlangıcı oluşturuldu. GitHub erişimi proje durumunda izleniyor.
