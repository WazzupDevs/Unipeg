# Proje durumu

- **Tarih (TSİ)** — 2026-12-05
- **Faz** — Phase 0 — Project Foundation. Araştırma ve ürün tasarımı ile yetkili ilk cihaz prototipi.
- **Kanonik başlangıç** — GitHub `main`, başlangıçta UniPeg README commit’i `0107cc5`, ardından proje temeli. Orijinal temel commit’i `c3b1112`.
- **Aktif prototip dalı** — `prototype/first-device`. Araştırma tabanı `research/r01-product-market` / `27e9271`.
- **GitHub** — [WazzupDevs/Unipeg](https://github.com/WazzupDevs/Unipeg), public. Proje sahibi bu hedefi ve mevcut README geçmişine eklemeyi yetkilendirdi. `main` temel belgeleri, `research/r01-product-market` araştırma ve oturum kayıtlarını taşır. UniPeg depo adıdır. D15 marka kararı açıktır.

| Alan | Durum |
|---|---|
| Vizyon, ilkeler ve ajan talimatları | Temel dokümantasyon hazır. |
| Araştırma paketleri, yöntem ve sıra | 12 paket. Öncüller ve karar bağlantıları kayıtlı. |
| R01 | IN_PROGRESS. Kendi paketinde 31 kayıtlı kaynak, ülke matrisi, iki açık rakipte sentetik uygulama testi, altı kayıtlı rakipte erişim gözlemi ve araştırma protokolü. Tarihli defter ile Actual Budget’ta T1–T3 tekrarlandı. [Girdi adayları ve saha kıyası](docs/research/R01-repeatable-benchmark.md) hazır. [Değişim öğrencilerinde hibe kanıtı](docs/research/R01-mobility-grant-timing.md) ve tarihli sentetik kontrol eklendi. |
| R01 açık | Öğrenci görüşmeleri, ödeme/tutundurma ve pilot kanal kanıtı, tam çevrimdışı ve mobil doğrulama, eşit kurulum süreleri, erişim engelli işlevler ve bağımsız inceleme. |
| R04 | IN_PROGRESS. [İlk hesap taslağı ve 8 sentetik defter](docs/research/R04-financial-simulation.md) hazır. Kart, iade ve farklı para birimi için [beş ek kontrol grubu](docs/research/R04-card-refunds-currencies.md) hazır. R03 sentezi ve bağımsız inceleme açık. |
| R03 | IN_PROGRESS. [İlk kullanım soruları ve girdi sözlüğü](docs/research/R03-personal-life-model.md) hazır. R02 sentezi, öğrenci testi ve bağımsız inceleme açık. [Önerilen kısa süre ve dönem görünümleri](docs/design/BUDGET_PLANNING_PERIODS.md) tasarım adayı. [Düzenli kalem girişi ve değişiklik kapsamı](docs/design/RECURRING_BUDGET_ITEMS.md) örneklendi. |
| R02, R05, R07 | IN_PROGRESS. [İlk ekran metni, seçenekler ve ortak test](docs/design/FIRST_DECISION_OPTIONS_AND_TEST.md) hazır. Beş davranış kaynağı, bir erişilebilirlik kaydı ve dört sentetik seçenek eklendi. |
| R06, R08, R10 | IN_PROGRESS. [Katalog ve veri sınırları](docs/design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md) ile iki kampüs, üç sosyal kapsam ve amaç bazlı harita hazır. [Ulaşım örneği](docs/research/R06-campus-transit.md) ile biniş, ön ödeme ve dönem hakkı ayrıldı. Yayın, güvenlik ve bağımsız inceleme açık. |
| R09, R11, R12 | IN_PROGRESS. [Sentetik maliyet ve gelir senaryoları](docs/finance/COST_MODEL.md), [yerel mimari kıyası](docs/research/R11-technical-architecture.md) ve [pilot ölçüm kartı](docs/design/PILOT_RESEARCH_AND_CHANNELS.md) hazır. Ödeme davranışı, cihaz testleri ve izinli saha erişimi açık. |
| Kararlar | AP01–AP04 Master V1.0 kaynaklı. D01–D15 RESEARCH_REQUIRED. D01/D02/D11/D13 kanıtı kayıtlı. D02/D03/D04 tekrarlanabilir görev sonuçlarıyla güncellendi. D02’de bugün açık vermeden harcanabilecek tutarın ilk sırada gösterilmesi onaylandı. [Karar kaydı](docs/decisions/DECISION_REGISTER.md#d02-ekran-önceliği-onayı) |
| Tasarım, risk ve test | Kavramsal taslak, 12 risk, 12 kabul kriteri, 28 sınır durumu. [İlk ekran harcama akışları](docs/design/FIRST_SCREEN_SPENDING_PLANS.md) ve sentetik kontroller hazır. |
| Ortak inceleme | [R01–R12 sentezi ve kapsam adayları](docs/management/RESEARCH_REVIEW.md) ile [kısa ve uzun dönem ortak defteri](docs/testing/CROSS_PERIOD_BUDGET_REVIEW.md) hazır. Bağımsız inceleyen, saha ve cihaz kanıtı açık. |
| Kapalı beta ve V1 taslağı | Öğrenci doğrulaması [kapalı betada](docs/management/CLOSED_BETA_PLAN.md). [12 soruluk form](docs/research/CLOSED_BETA_GOOGLE_FORM.md) yayımlandı ve iki yanıt yolu doğrulandı. [Üniversite ve çok dilli ekranlar](docs/design/V1_INTERFACE_AND_LOCALIZATION.md), [gelir modelleri](docs/finance/REVENUE_OPTIONS.md) hazır. [İkinci yöntemle inceleme](docs/management/INDEPENDENT_REVIEW_2026-12-04.md) 1.125 sentetik örnek ve çok olaylı gün bulgusu içerir. Bağımsız insan/kurum ve cihaz incelemesi açık. |
| Sonraki paket | [V1 ve kapalı beta kapsam önerisi](docs/design/V1_BETA_PROPOSAL.md) ile [beta giriş kontrolleri](docs/testing/BETA_ENTRY_CHECKS.md) hazır. Form keşfi ayrı, ilk uygulama daveti için bağımsız inceleme, cihaz kanıtı, kapsam ve geliştirme onayı açık. |
| Beta hesap incelemesi | [Bağımsız inceleme girdileri](docs/testing/BETA_REVIEW_TASKS.md) ve [altı vaka sonucu](docs/management/BETA_CALCULATION_AUDIT.md) hazır. Proje sahibinin ilettiği bağımsız raporda BT01–BT06 ve altı ek örnek sayısal olarak uyumlu. [Ekran kuralları](docs/design/BETA_BALANCE_RULES.md), [beş öncelikli karar](docs/management/ROADMAP.md#kodlama-öncesinde-ilk-beş-karar) ve [cihaz kabul listesi](docs/testing/FIRST_DEVICE_ACCEPTANCE.md) eklendi. Mimari denetim, kapsam onayı ve cihaz kanıtı açık. |
| İlk prototip mimarisi | [D07/D10/D12 masa başı mimari incelemesi](docs/management/BETA_ARCHITECTURE_REVIEW.md) ve S066–S068 hazır. İlk öneri hesapsız, çevrimdışı, sentetik defter. Kapsam onayı, bağımsız mimari değerlendirme ve cihaz kanıtı açık. |
| Cihaz prototipi | [Android ve iOS ortak kaynakları](app/README.md) açıldı. Örnek defter, harcama senaryosu, ay/dönem görünümü ve SQLite üzerinde senaryo kaydı. Üretim, gerçek veri ve öğrenci daveti onayı açık. |
| İlk prototip doğrulaması | Android 0.1.0 ARM64 APK derlendi ve test imzası doğrulandı. APK'da Hermes, SQLite ve ağ izni kontrol edildi. Beş otomatik test, TypeScript ve mobil web akışı geçti. iOS Hermes paketi oluşturuldu. Fiziksel cihaz açılışı, hız ve iOS cihaz derlemesi açık. |

[R01 raporu](docs/research/R01-product-market.md), [kaynak sicili](docs/evidence/SOURCE_REGISTER.md) ve [oturum devri](docs/management/SESSION_HANDOFF.md) araştırmanın güncel kayıtlarıdır.
