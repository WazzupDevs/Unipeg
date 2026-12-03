# Araştırma programı

## Paketler ve birincil bağımlılıklar

Öncül çıktı, paketin sentezini tamamlamak için gereklidir. Kaynak keşfi daha erken yürütülebilir. İkincil gereksinimler ve karar ilişkileri [karar bağımlılıklarında](../decisions/DECISION_DEPENDENCIES.md) izlenir.

| Paket | Durum | Öncül çıktı | Beklenen teslim |
|---|---|---|---|
| [R01 — Ürün vizyonu, hedef kitle ve global rakipler](R01-product-market.md) | IN_PROGRESS | Yok | Ülke kanıtı, rakip görevleri ve görüşme protokolü kayıtta. Saha ve bağımsız inceleme açık. D01, D02, D11 ve D13 girdileri. |
| [R02 — Davranışsal ekonomi ve kullanıcı psikolojisi](R02-behavioral-economics.md) | IN_PROGRESS | Yok | Beş davranış kaynağı ve karşı kanıt. Öğrenci ve bağımsız inceleme açık. |
| [R03 — Kişisel yaşam modeli ve dinamik kayıt sistemi](R03-personal-life-model.md) | IN_PROGRESS | R01, R02 | İlk akış, koşullu sorular ve girdi sözlüğü hazır. R02 sentezi ve öğrenci testi açık. |
| [R04 — Finansal simülasyon motoru](R04-financial-simulation.md) | IN_PROGRESS | R03 | 8 sentetik defterin ilk hesabı kayıtta. Veri modeli sentezi, daha geniş ekstre/takvim kapsamı ve bağımsız inceleme açık. |
| [R05 — Karar ve yaşam optimizasyon motoru](R05-decision-engine.md) | IN_PROGRESS | R02, R04 | İlk yöntem kıyası ve dört sentetik seçenek. Sentez ve ölçüm açık. |
| [R06 — Global yerel fiyat veri ağı](R06-local-price-data.md) | IN_PROGRESS | R10 | Türkiye ve Almanya kaynak yapısı örnekleri, veri işleme/yayın hakkı matrisi ve kapsama ölçütü. |
| [R07 — UX/UI ve kullanıcı deneyimi](R07-user-experience.md) | IN_PROGRESS | R03, R05 | İlk ekran mesajı ve A/B öğrenci testi taslağı. Uygulama ve saha ölçümü açık. |
| [R08 — Sosyal yaşam ve topluluk sistemi](R08-social-system.md) | IN_PROGRESS | R02, R10 | Paylaşım modelleri, tehdit/istismar senaryoları ve moderasyon maliyeti. |
| [R09 — Gelir modeli ve ürün ekonomisi](R09-monetization.md) | IN_PROGRESS | R01, R10, R11 | Ücretsiz çekirdek kıyası, gelir alternatifleri ve sentetik katkı hesabı. Ödeme davranışı ve bağımsız inceleme açık. |
| [R10 — Veri güvenliği, gizlilik ve global hukuk](R10-security-legal.md) | IN_PROGRESS | Yok | Ülke bazlı veri haritası, hukuk kaynakları, risk modeli ve mağaza koşulları. |
| [R11 — Yazılım mimarisi, maliyet ve ölçeklenebilirlik](R11-technical-architecture.md) | IN_PROGRESS | R04, R06, R10 | Yerel çekirdek, şifreli dosya ve senkron kıyası, sağlayıcı ve yük hesabı. Cihaz doğrulaması açık. |
| [R12 — Global lansman ve organik büyüme](R12-global-growth.md) | IN_PROGRESS | R01, R06, R09 | İki kampüs kıyası, içerik taslakları, paydalı ölçüm ve mağaza kapıları. Saha erişimi açık. |

## Önerilen sıra

| Dalga | Paketler | Neden |
|---|---|---|
| 1 | R01, R02, R10 | Kullanıcı problemi, davranış bilimi ve hukuki/gizlilik sınırlarını araştır. İlk sırada R01 sentezi. |
| 2 | R03, R06, R08 | Kişisel veri ve soru modeli ile harici katalog ve sosyal yetkileri tanımla. R08 için erken çalışma risk kapsamıyla sınırlanabilir. |
| 3 | R04 | Zaman çizelgesi, parasal doğruluk ve beklenen gelir kuralları karara hazırlanır. |
| 4 | R05, R11 | R05 senaryo hesabını kullanır. R11 yerel model, katalog hakları ve güvenlik girdileriyle seçenekleri çalışır. |
| 5 | R07, R09 | UX motorların açıklamalarını test eder. Gelir maliyet ve hukuk girdilerine dayanır. |
| 6 | R12 | Pazar erişimi, yerel veri, ekonomi ve pilot kanal bulguları birlikte incelenir. |

## Kanıtı yeniden kullanma

- Segment ve pazar kanıtı R01'de tutulur. R03, R09 ve R12 kaynağı kimlikle bağlar.
- Davranışsal metin ve bildirim kanıtı R02'de tutulur. R05, R07 ve R08 kendi akışlarındaki etkisini raporlar.
- R10 hukuk maddesi, mağaza politikası ve tehdit varsayımlarını sahiplenir. R06, R08, R09, R11 ve R12 kendi uygulama etkisini inceler.
- R06 kaynak erişim ve fiyat gözlemi bulgularını, R11 servis maliyeti ve kota ölçümlerini, R09 gelir senaryolarını sahiplenir.
- Aykırı sonuçları kapsam ve yöntemle açıkla, [karar kaydına](../decisions/DECISION_REGISTER.md) bağla.
