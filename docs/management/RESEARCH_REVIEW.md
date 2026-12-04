# Araştırma sentezi ve bağımsız inceleme dosyası

**Durum** — 3 Aralık 2026, Phase 0. Masa başı hazırlık. Bağımsız inceleyen ve inceleme tarihi açık.

## İnceleme konusu

Öğrenci, bugün harcarsa yaklaşan ödemeleri karşılayıp karşılayamayacağını, ilk açığın zamanını ve kendi planına etkisini görebilmeli. İlk ekrandaki öncelik proje sahibi tarafından onaylandı. Süre varsayımı, sürüm kapsamı, borç ve birikim işleme ayrıntısı araştırma aşamasında. [D02 kayıtlı kapsam](../decisions/DECISION_REGISTER.md#d02-ekran-önceliği-onayı)

## Aynı kişisel görevde üç sürüm kapsamı adayı

| Aday | Kişisel görev ve ek iş | Ne kazandırabilir | Karşı kanıt veya maliyet | Kabul edilmeden önce |
|---|---|---|---|---|
| Kişisel çekirdek | Kullanıcının tutar ve tarihleriyle açık, birikim ve dönem. | İlk kullanıcıyla boş katalogda ve çevrimdışı çalışma, düşük servis yükü. | Kâğıt/defter ve Actual bazı işleri karşılıyor. Ürünün ek değeri ve cihaz kurtarma ihtiyacı bilinmiyor. | R01/R07 ilk doğru cevap, seçenek anlama ve farklı günde tekrar kullanım. R04/A01–A05 hesap. |
| Kişisel çekirdek ve sınırlı katalog | Aynı görev, bulunursa doğrulanmış kampüs alternatifi. | Kullanıcı kendi bedelini bilmiyorsa tahmin yerine tarihli bir seçenek sunabilir. | Veri hakkı, eskime, etkisiz fiyat, bakım ve tek kampüs yanlılığı. | R06 kaynağın hakkı ve güncelliği, A03/A06 kişisel fiyat ve boş katalog, gerçek seçenek faydası. |
| Kişisel çekirdek ve özel davet | Aynı kişisel görev, kullanıcının seçtiği planı rızayla davet bağlantısına taşıma. | Planı birlikte değiştirmek için bağlam oluşturabilir. | Mali durumun dolaylı çıkarımı, iletilen bağlantı, iptal ve erişim, moderasyon. | R08/R10 izinli alanlar ve çıkarım testi, A08, davetin bağımsız faydası ve artan operasyon. |

Üç aday aynı hesap girdilerini ve ilk ekran önceliğini korur. Sınırlı katalog ve özel davet kişisel çekirdeğe alternatif kapsamlar olarak karşılaştırılır. Her ikisinin birlikte sunulması ayrı bir kapsam kararıdır. Aday seçmek için öğrenci ve operasyon kanıtı gerekir. Şimdiki masa başı çalışma, en az bağımlı kişisel adayın ortak kontrol olarak kullanılması için tasarlandı.

## Kanıt ve bekleyen doğrulama

| Karar | İncelenecek kanıt | Karşı kanıt veya kapanış koşulu |
|---|---|---|
| D01 | [R01 ülke kanıtı](../research/R01-country-evidence.md), [görüşme](../research/R01-student-interview-protocol.md) | Gelir düzensizliği ile karar sıklığı her zaman birlikte gitmeyebilir. Düzenli gelir, başarılı mevcut yöntem ve düşük ihtiyaç örneklerini dahil et. |
| D02 | [R01 rakip görevi](../research/R01-competitor-tasks.md), [R07 ekran kıyası](../design/FIRST_DECISION_OPTIONS_AND_TEST.md) | Hesap yöntemi ikameleri var. Gerçek kullanıcı hızı ve ikinci farklı kullanım açık. |
| D03 | [İlk kullanım](../design/FIRST_USE_QUESTION_FLOW.md), [R03](../research/R03-personal-life-model.md) | Kısa akış ölçümünde eksik vade ve yanlış kesinlik, uzun akışta terk ve zaman maliyeti. |
| D04 | [İlk defter](../research/R04-first-screen-ledgers.md), [birleşik dönem kontrolü](../testing/CROSS_PERIOD_BUDGET_REVIEW.md) | Gün sonu kapanışı geçici vade açığını saklayabilir. Beklenen para ve duplikasyon kurallarını ayrı sınama. |
| D05 | [R02](../research/R02-behavioral-economics.md), [R05](../research/R05-decision-engine.md) | Öğrenci tercihi ile mali açıklama karışabilir. Daha fazla seçeneğin faydası ve uyarı yükü ölçülmedi. |
| D06 | [R06](../research/R06-local-price-data.md), [katalog](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md) | Tarih ve fiyat görülmesi otomatik güncellik veya yeniden yayım hakkı sağlamaz. |
| D07 | [R11](../research/R11-technical-architecture.md) | Cihaz-only model kurtarma yükü yaratabilir. Dosya ve şifre testleri ile uzak modelin silme koşulu görmeden seçim yok. |
| D08 | [R08](../research/R08-social-system.md) | Bağlantıdan tekrar eden davetler ve küçük grupta dolaylı mali çıkarım ile faydayı birlikte sınama. |
| D09 | [R08](../research/R08-social-system.md), [R10](../research/R10-security-legal.md) | Yaş ve moderasyon kuralları somut kapsam ve ülkeye bağlı. Yetişkin araştırma örneklemi ürün yaşı için karar vermez. |
| D10 | [R10](../research/R10-security-legal.md) veri haritası, S036–S041 | Amaç ve rol açık olmadan hukuk dayanağı ve veri aktarımı çıkarılamaz. Platform yedeklemesi cihazda denenmeli. |
| D11 | [R09](../research/R09-monetization.md), [maliyet modeli](../finance/COST_MODEL.md) | Görülen rakip fiyatı, ilgi ve gerçek davranış ayrı. Vergi, iade, emek ve mağaza uygunluğu açık. |
| D12 | [R11](../research/R11-technical-architecture.md) ve S042–S045 | Teknik belge, şifreli gerçek derleme ve ölçülen API kotası için yetersiz. Kurtarma, çıkış ve kesinti testi. |
| D13 | [R12](../research/R12-global-growth.md), [pilot kartı](../design/PILOT_RESEARCH_AND_CHANNELS.md) | İzinli erişim, ikinci gün kullanımı ve yerel içerik hakkı yoksa tek ülke başarı iddiası kurulamaz. |
| D14 | [Dönemler](../design/BUDGET_PLANNING_PERIODS.md), [kart, iade ve para birimleri](../research/R04-card-refunds-currencies.md) | Aynı son toplam erken açığı saklayabilir. Kur dönüşümü ve kısa ay kuralı kapsam ve kullanıcı testine bağlı. |
| D15 | [Karar kaydı](../decisions/DECISION_REGISTER.md), [R12](../research/R12-global-growth.md) | UniPeg çalışma adı. Ülke ve ürün kapsamı, ad kullanılabilirliği ve dil incelemesi açık. |

## Bağımsız incelemenin ilk turu

1. [Sentetik rakip kartında](../research/R01-competitor-tasks.md#test-kartı-ve-beklenen-sonuç) T1, T2 ve T3'ü arayüz olmadan yeniden hesapla. Ürün beyanı, gözlenen uygulama sonucu ve bilinmeyen davranışı sicilde ayrı doğrula. Eşit başlangıç olsa bile aynı araştırmacıya ait tek gözlemi süre üstünlüğü gibi yorumlama.
2. [Birleşik dönem kartının](../testing/CROSS_PERIOD_BUDGET_REVIEW.md) kısa ve uzun görünümünü, ardından kart ve iade kontrollerini bağımsız hesapla. İlk açık tarihini, en büyük açığı, plan kapanışını, beklenen/gerçekleşen parayı ve ayrılan hedefi ayrı kaydet.
3. [Görüşme](../research/R01-student-interview-protocol.md) ve [R07 testi](../design/FIRST_DECISION_OPTIONS_AND_TEST.md) başlamadan moderatör ve gözlem kayıtlarını karşılaştır. Pilot kartının ilk ve ikinci davranış ölçülerini nitel görüşme örnekleminden ayır. İzin varsa yanıt sayısını ve yardım koşulunu ayrı raporla.
4. Bir harici fiyat ve bir davet kaydı için amaç, kaynak, geçerlilik, saklama/silme, aktarım ve kullanıcıya açılan alanı izle. S034/S035'i tarife hakkı kanıtı gibi kullanma. Kamuya açık her örneğin sentetik olduğunu doğrula.
5. [Maliyet modelinde](../finance/COST_MODEL.md) 5.000 günlük uzak kullanıcı ve 1.000 aylık aktif kullanıcı satırlarını tekrar hesapla. Para birimi, saat, servis kotası ve hesap dönüşümü varsayımlarının farklı senaryolara ait olduğunu kontrol et.

İnceleme satırı **hangi iddia / yeniden üretme adımı / beklenen ve gözlenen / etkilediği karar ve kabul ölçütü / bulgu sahibi / tarih / açık veya karşılandı / kanıt bağlantısı** bilgilerini taşır. Bir engel varsa etkisini ve gereken sonraki kanıtı kaydet. Araştırmayı yazan kişinin aritmetik kontrolü bağımsız inceleme imzası sayılmaz. [A01–A12](../testing/ACCEPTANCE_CRITERIA.md) · [Yol haritası](ROADMAP.md)

## 4 Aralık ikinci hesap yöntemi

[İnceleme kaydı](INDEPENDENT_REVIEW_2026-12-04.md), aynı tarihli üç olayda yeni sıra bulgusunu ve 1.125 sentetik defter tekrarını içeriyor. Bağımsız değerlendirme imzası açık. [Kapalı beta](CLOSED_BETA_PLAN.md) öğrenci testi ve tutundurma ölçümünü ayrı izler.

## Mimari inceleme hazırlığı

[5 Aralık mimari incelemesi](BETA_ARCHITECTURE_REVIEW.md) D07/D10/D12 için yerel defter, şifreli dosya ve senkron adaylarının farkını, cihaz yedeği ve kurtarma yolunu açıklar. Bu inceleme masa başı çalışma, bağımsız mimari imza ve cihaz kanıtı ayrı.

## Başlatma eşiği

Saha çalışması için izinli erişim, araştırma sorumlusu ve saklama süresi belirlenir. Cihaz ve altyapı testleri için ayrı yetkili çalışma kapsamı tanımlanır. Ürün geliştirme için yol haritası kapısı ve proje sahibinin açık onayı aranır. Bu dosya, dış katılımcı gözlemi, danışman incelemesi veya test edilen uygulama sürümü kaydetmiyor.
