# Decision Register

## Onaylanmış ilkeler

| Kimlik | Konu ve problem | Alternatif ve kanıt | Maliyet, UX ve risk | Bağımlılık | Seçim ve durum | Tarih ve yeniden değerlendirme |
|---|---|---|---|---|---|---|
| AP01 | Kişisel bütçe ve karar desteğinin dayanağı | Kişisel beyan, kişisel fiyat ve simülasyon önceliği Master V1.0 §1–3'te doğrudan belirlendi. | Kapsamlı fiyat toplama zorunlu olmaz. İlk veri girişinin sürtünmesi araştırılır. | P01–P05, R03–R06 | Kullanıcı verisi birincil, harici fiyat yardımcı, tasarruf isteğe bağlı, karar kullanıcıya ait, tek kullanıcı yeterli. APPROVED | 2026-12-02, proje sahibi Master V1.0. Yalnızca açık sahip değişikliğiyle. |
| AP02 | Küresel, düşük maliyetli ve sade kullanım | Global-first, zero-cost idle ve local-first hedefleri Master V1.0 §2'de belirlendi. | Dil ve cihaz testleri gerekir. Maliyet ve veri güvenliği dengesi araştırılır. | P06–P10, R07, R10–R11 | Çevrimdışı kişisel çekirdek hedefi, boşta maliyet hedefi, sade UX ve zorunlu AI API'den bağımsızlık. APPROVED | 2026-12-02, proje sahibi Master V1.0. Hedef değişikliği açık onaya bağlı. |
| AP03 | Özel veri, sosyal katman ve ticari çıkar | Gizlilik, opsiyonel sosyal ve reklam/sponsor sınırları Master V1.0 §3, §5'te belirlendi. | Veri paraya çevrilmez. Özel ve sosyal veri ayrımı güven ve moderasyon çalışması gerektirir. | P11–P12, R08–R11 | Mali veri satışı ve reklamverene özel veri akışı yasak. Sponsor sıralamayı etkileyemez. Sosyal katılım isteğe bağlı. APPROVED | 2026-12-02, proje sahibi Master V1.0. Yalnızca açık sahip değişikliğiyle. |
| AP04 | Araştırma önceliği ve teslim denetimi | Kapsam ve geliştirme kapısı Master V1.0 §0, §10–15'te doğrudan verildi. | Araştırma ve denetim süresi ayrılır. Sürüm kararından önce üretim yatırımı önlenir. | R01–R12, ROADMAP | Phase 0, private Git hedefi ve açık geliştirme onayı. APPROVED | 2026-12-02, proje sahibi Master V1.0. Faz ilerlemesi kapı koşullarına bağlı. |

Onaylanan seçimlerin ayrıntısı [ürün ilkelerinde](../vision/PRODUCT_PRINCIPLES.md) ve [Master Instructions](../../MASTER_INSTRUCTIONS.md) belgesindedir. AP kayıtları kaynak talimattan devralınmıştır. Proje sahibi 2026-12-02’de yalnız [WazzupDevs/Unipeg](https://github.com/WazzupDevs/Unipeg) için public görünürlüğü ve deponun ilk README commit’ini koruyan aktarımı yetkilendirdi. Genel depo kuralı ve ürün kararlarının onay kapısı geçerlidir.

## Açık kararlar

[5 Aralık karar öncelikleri](../management/ROADMAP.md#kodlama-öncesinde-ilk-beş-karar), ilk cihaz kapsamının D02, D04, D10, D07 ve D12 bağımlılıklarını izler. [İlk prototip mimari önerisi](../management/BETA_ARCHITECTURE_REVIEW.md) D07/D10/D12 için yerel veri ve kurtarma sınırlarını kaydeder. [Beta hesap kuralları](../design/BETA_BALANCE_RULES.md) D04 ve D14 için tasarım önerisidir.

### D01 — Öncelikli öğrenci segmenti

- **Problem** — Kimin en sık ve en yoğun karar ihtiyacı var?
- **Alternatifler** — Düzensiz gelirli öğrenci / öngörülebilir aile desteği alan öğrenci / Erasmus ve uluslararası öğrenci önceliği. Kesişimler ayrı işaretlenir.
- **Araştırma bulguları ve girdiler** — **Kanıt** — S017’de gecikmiş/ödenmemiş gider, S019 ve S020’de konut ve gelir kaynağı farklılıkları görüldü. Bunlar gelir tarihi, nakdî/ayni aile desteği ve konutun ayrı sorgulanmasını destekliyor. **Karşı kanıt ve sınır** — S015 belirli burs/kredi alıcısında aylık takvim sunuyor. S018’de dönem içi çalışma durumuna göre mali zorlukta belirgin fark yok. Çalışma durumu ve gelir düzensizliği eşdeğer değildir. S019 yetişkinlerin tümünü temsil etmiyor. S052–S054 Erasmus’ta hibenin duyuru, tahsis ve gerçekleşme durumlarını ayrı incelemeyi destekliyor. Erken ödeme kuralı ve zamanında gelir örnekleri olası karşı kanıt. Erasmus için karşılaştırmalı karar sıklığı verisi yok. [Ülke kanıtı](../research/R01-country-evidence.md)
- **Maliyet etkisi** — Katılımcı bulma ve dil/destek yükü değişir.
- **Kullanıcı deneyimi etkisi** — Kısa soru akışındaki öncelik değişir.
- **Risk** — Yanlış segment ve kampüs yanlılığı.
- **İlişkili kararlar** — D02, D03, D13
- **Önerilen yaklaşım** — Aynı 30 günlük olay sorusunu düzenli/düzensiz ve değişim profillerine ver. Sıfır ihtiyaç ve mevcut yöntemle başarılı kararları da say. Karar önkoşulu, benzer konut/gelir desteği koşullarında gözlenen olay sıklığı ve etkisi ile R02 bulgusu. [Görüşme protokolü](../research/R01-student-interview-protocol.md)
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Segment veya ihtiyaç sıklığına dair karşı kanıt.

### D02 — V1 kapsamı ve imza akışı

- **Problem** — Hangi ilk kullanım problemi sürümde çözülecek?
- **Alternatifler** — Sadece kişisel karar / kişisel karar ve sınırlı katalog / ayrıca davet
- **Araştırma bulguları ve girdiler** — **Kanıt** — Actual Budget v26.12.0’da T1 ve T2 tarih/tutarları gözlendi. Boş bütçede T1–T3 tekrarlandı. T3’te boş tutar 0 oldu ve 8. gün 680 TL kesin sayı olarak gösterildi. Tarihli defterde aynı gün 680 TL eksi bilinmeyen etkinlik tutarı. FlyBudget değişken tutarda eski tahmini korudu. Öğrencinin eksik girdiyi açıklayan düşük emekli akışı sınamaya değer. **Karşı kanıt ve sınır** — Actual ücretsiz ve hesapsız aynı hesabı yapabildi. PocketSmith tarihli senaryoyu belgeliyor (S008, S024). Kâğıt ve takvim de hesap sonucu verebilir (S013). Kullanıcı hızı, anlaşılabilirlik ve tekrar kullanımı ölçülmedi. Katalog ve davet için ilave değer ölçümü açık. [Görev raporu](../research/R01-competitor-tasks.md) ve [tekrarlanabilir kıyas](../research/R01-repeatable-benchmark.md)
- **Maliyet etkisi** — Katalog ve sosyal kapsam bakım yükünü büyütür.
- **Kullanıcı deneyimi etkisi** — İlk fayda ve boş durum akışları değişir.
- **Risk** — Çekirdek doğrulanmadan kapsam artışı.
- **İlişkili kararlar** — D01, D03–D11, D14
- **Önerilen yaklaşım** — Kişisel akışı, mevcut yöntem ve rakiple aynı girdilerde karşılaştır. İlk doğru cevap süresi, bilinmeyenin işlenişi ve mevcut/planlı para ayrımı için öğrenci kanıtı gerekir. Katalog ve davet faydası ile maliyeti ayrıca R06/R08’de araştırılır. [Aynı kişisel görevde kapsam alternatifleri](../management/RESEARCH_REVIEW.md#aynı-kişisel-görevde-üç-sürüm-kapsamı-adayı). R03–R07 hesap ve akış önkoşullarını birlikte doğrular.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — İlk görev başarısı veya bağlılık yetersiz kalırsa.

#### D02 ekran önceliği onayı

- **Onay** — Proje sahibi, 2026-12-03.
- **Kapsam** — İlk görünen bilgi, bugün açık vermeden harcanabilecek tutardır. Tutar, geçerli senaryonun sonucu olarak sunulur ve kullanıcıya harcama sınırı dayatmaz. Kullanıcı birikim için pay ayırabilmeli veya olası açığı görerek harcama senaryosunu değerlendirebilmelidir.
- **Açık kalanlar** — D02'nin V1 kapsamı, hesap ufku, birikim davranışı, açıktaki senaryonun sunumu ve borç kuralları araştırma aşamasındadır.
- **Yeniden değerlendirme** — Kullanıcı testi ilk tutarın hedefi örttüğünü, harcamaya teşvik gibi anlaşıldığını veya beklenen gelire aşırı güven yarattığını gösterirse.
- **İz** — [Sentetik ekran durumları](../research/R01-repeatable-benchmark.md#ilk-ekranda-sınanacak-durumlar)

#### D02/D04/D05 için sahip yönü — Üç harcama akışı

- **Kayıt** — Proje sahibi, 2026-12-03. Birikim hedefi bugünü ve sonraki günleri planlamalı. Açığı bilerek harcama senaryosu eşik uyarısı vermeli ve ileriki aylarda gelirin üzerinde gereken tutarı göstermeli. Aday harcama olmadan da açık varsa asgari harcama önerisi sunulmalı.
- **Tasarım karşılığı** — Eşik bilgilendirici uyarı ve gözden geçirme noktası olarak ele alındı. Asgari plan temel ihtiyaçları korur, esnek gider değişikliklerini ve kalan açığı gösterir. [Harcama planı ve açık uyarısı](../design/FIRST_SCREEN_SPENDING_PLANS.md)
- **Açık kalanlar** — Hesap ve gösterim ayrıntıları, öneri sıralaması, kullanıcı testi ve V1 kapsamı. R03–R05 ve R07 kontrolünden sonra yeniden değerlendir.

#### Kapalı beta için sahip yönü

- **Kayıt** — Proje sahibi, 2026-12-04. Öğrenci görüşmeleri, ilk ekran ve tekrar kullanım kapalı betada ele alınır. Proje sahibi hazır Google Form yanıt bağlantısını kendisi dağıtabilir.
- **Tasarım hazırlığı** — Üniversite/kampüs seçimi, çok dilli arayüz ve gelir seçenekleri proje içinde tasarlanır. İkinci yöntemle hesap incelemesi ve bağımsız kontrol açıkları kaydedilir. [Beta planı](../management/CLOSED_BETA_PLAN.md) ve [arayüz taslağı](../design/V1_INTERFACE_AND_LOCALIZATION.md)
- **Açık kalanlar** — V1 kapsamı, ilk diller, pilot kampüs, fiyatlandırma ve geliştirme kararı. [Gelir seçenekleri](../finance/REVENUE_OPTIONS.md)
- **Sınanacak kapsam** — İlk öğrenci betası için [kişisel çekirdek, bir kampüs adayı ve isteğe bağlı dil kapsamı](../design/V1_BETA_PROPOSAL.md) bir arada değerlendirilecek. Araştırma ve onay durumları açık.

#### İlk cihaz prototipi onayı

- **Onay** — Proje sahibi, 5 Aralık 2026. Önceki Android APK ve örnek veri prototipi önerisine açık onay verdi. Android ve iOS için hızlı, özenli ve kullanışlı arayüz istedi.
- **Uygulanan kapsam** — Android ilk derleme hedefi. Ortak Expo/React Native kaynakları, yerel sentetik defter, günlük harcama, ay ve dönem görünümü, dil ve gider senaryosu. Canlı kişisel veri, öğrenci dağıtımı, mağaza ve ücretli hizmet bu onay kapsamı dışında.
- **İz** — [Prototip](../../app/README.md) · [İlk cihaz testleri](../testing/FIRST_DEVICE_ACCEPTANCE.md). Onay D02/V1 kapsamının tamamını ve üretim kapısını kapatmaz.

#### İkinci cihaz build’i onayı

- **Onay** — Proje sahibi, 5 Aralık 2026. İkinci build'in yapılmasını ve arayüz düzenlemelerinden önce uygulama mantığının kurulmasını istedi.
- **Uygulanan kapsam** — Ayrı yerel defterler, başlangıç bakiyesi, tarihli ve tekrarlı gelir/gider, iade, gerçekleşme eşleme, aynı gün vade sırası, kısa/ay/dönem/12 ay görünümü, birikim, esnek gider erteleme, borç ve kart senaryosu. Arayüz işlevleri deneyecek kadar hazırlandı. [0.2.0](../../app/README.md#020-yerel-bütçe-çekirdeği)
- **Prototip varsayımları** — Repodaki beta önerileri bu dalda test edilir. D03/D04/D05/D07/D10/D12/D14'ün üretim kararları araştırma statüsünde. Banka, erişim, öğrenci dağıtımı, cihaz testi ve kurtarma bağımsız kapsam ve kanıt gerektirir.
- **Yeniden değerlendirme** — Cihaz denemesinde vade sırası, gerçekleşme eşlemesi veya birikim payı yanlış anlaşılırsa önce doğruluk ve kayıt güveni gözden geçirilir.

#### 0.3 ilk kullanım ve günlük akış

- **Onay** — Proje sahibi, 5 Aralık 2026. Önerilen 0.3 ilk kullanım ve günlük harcama akışının uygulanmasını istedi.
- **Kapsam** — Yerel ilk plan, kısa veri girişi, Bugün ekranı, aday harcama etkisi ve gerçekleşme kısayolları. Varsayılan TRY ve cihaz tarihi, ilk adımda değiştirilebilir. Bilinmeyen gelir veya ödeme bilgisi hesapta eksik veri olarak görünür.
- **Yeniden değerlendirme** — 0.2.0 üzerine telefon kurulumu, ilk planın yardımsız tamamlanması, risk tarihinin anlaşılması ve Android/iOS klavye kullanımı doğrulanır. [Test örneği](../../app/README.md#030-ilk-kullanım-ve-günlük-akış)

#### 0.4 plan değişikliği karşılaştırması

- **Onay** — Proje sahibi, 5 Aralık 2026. Önerilen 0.4 günlük plan akışına geçilmesini istedi.
- **Kapsam** — Sıradaki ödeme, planlı gelir veya giderin tarih/tutar değişikliği, yeni etkinlik, bir esnek giderin ertelenmesi ve açık karşılaştırması.
- **Prototip varsayımı** — Karşılaştırma iki planın kısa vade bitişini ve değişen tarihlerden sonuncusunu kapsar. Seçili esnek gider ortak hesap bitişinin ertesi gününe taşınır. Kullanıcı onay verdiğinde tarih değişikliği kayıtlı plana uygulanır.
- **Yeniden değerlendirme** — Öğrenci ilk artan açık, en büyük açık ve ertelenen ödemenin yeni gününü cihazda ayırt edebildiğinde kapsam gözden geçirilir. [0.4.0](../../app/README.md#040-plan-değişikliği-karşılaştırması)

#### 0.5 harcama kararı ve geri alma

- **Onay** — Proje sahibi, 5 Aralık 2026. İlk dört harcama özelliğini ve daha sağlam derleme denetimini istedi.
- **Kapsam** — Aynı dönem için üç düzenlenebilir nakit seçeneği, harcama payını açıklayan veriler, nakit denemesini gerçekleşen kayda alma ve son defter değişikliğini geri alma.
- **Prototip tercihi** — Beklenen ilk gelir varsa sonraki gün tarih önerisi yapılır. Daha düşük tutarın başlangıç önerisi yarısıdır. Kullanıcı iki girdiyi de değiştirebilir. Kartla yapılan alışverişin gerçekleşme ve ekstre eşlemesi kapsamı ayrıca değerlendirilir. Geri alma seçilen defterin tek son finansal değişikliğine uygulanır.
- **Yeniden değerlendirme** — Fiziksel cihazda kaydetme, geri alma, yükseltme ve açıklamanın anlaşılması doğrulanır. [0.5.0](../../app/README.md#050-harcama-kararı-ve-geri-alma)

#### 0.6 kart ve haftalık harcama

- **Sahip yönü** — 5 Aralık 2026. Kalan ürün işlerinde ilerle ve sürümü test ederek sağlamlaştır.
- **Seçilen prototip kapsamı** — Kart denemesini gerçekleşen alışverişe çevir, tutarı kullanıcının onayıyla planlı ekstreye bağla, haftalık yemek/ulaşım/sosyal yaşam hedeflerini isteğe bağlı göster.
- **Hesap kuralı** — Kart alışverişi nakit bakiyeye anında düşmez. Kullanıcı ekstre ve kullanılan limitte tutar dahil mi ayrı belirtir. Haftalık hedef, pazartesiden pazara gerçekleşen kategori harcamalarını toplar. Ekstre ödemesi aynı alışverişi haftalık harcamaya yeniden eklemez.
- **Yeniden değerlendirme** — Cihaz ve saha kanıtıyla ekstre eşlemesi, kısmi ödeme ve hedef metinleri gözden geçirilir. [0.6.0](../../app/README.md#060-kart-ve-haftalık-harcama)

### D03 — İlk kullanım ve minimum model

- **Problem** — İlk sonucu güvenilir hesaplamak için hangi veri gerekli?
- **Alternatifler** — Kısa elle giriş / koşullu kısa akış / kapsamlı profil
- **Araştırma bulguları ve girdiler** — R01 tekrarı, 5. güne kadarki ilk karar için mevcut bakiye, aday tutar ve vade içindeki planlı akışların yeterli olabildiği bir sentetik örnek sağlıyor. Eksik tutar için koşullu cevap mümkün. Öğrencinin bu girdileri ilk kullanımda sağlayabildiği R03, R04 ve R07 ile sınanacak. [Girdi adayları](../research/R01-repeatable-benchmark.md#ilk-cevap-için-sınanacak-girdi-adayları)
- **Maliyet etkisi** — Soru bankası ve destek yükü değişir.
- **Kullanıcı deneyimi etkisi** — Tamamlama ve sonuç açıklığı dengelenir.
- **Risk** — Eksik veriyle sahte kesinlik, kayıt terk etme.
- **İlişkili kararlar** — D01, D04, D07
- **Önerilen yaklaşım** — Önce nakit ile tarihli gelir ve giderleri test et. Aynı gün sıra, birikim, kart ve esnek gider soruları yalnız ilgili sonuca etki ettiğinde açılır. İlk üç soru, eksik cevap durumları ve koşullu dallar [ilk kullanım taslağında](../design/FIRST_USE_QUESTION_FLOW.md) tanımlandı. Tarih, ilk adımda zorunlu seçim olarak ve gelir gününden önerilen değiştirilebilir süre olarak karşılaştırılacak. Yük ve anlaşılabilirlik R03/R07’de sınanacak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Sık eksik girdi veya yüksek terk.

### D04 — Nakit akışı ve belirsiz gelir

- **Problem** — Belirsiz gelir ve ödeme sırası nasıl modellenir?
- **Alternatifler** — Gelirsiz temel görünüm + senaryo / tarih aralığı / muhafazakâr tek tahmin
- **Araştırma bulguları ve girdiler** — R01 tekrarında bursun tarihini değiştirmek 8. gün tahminini +530’dan −70’e taşıdı. Açılış bakiyesi 600 kaldı. T3’te bilinmeyen tutar için kesin bakiye öncesi ve koşullu kapanış ayrımı çıktı adayıdır. R04’ün ilk sentetik kontrolünde aynı gün sırası değişince kapanış aynı kaldı ve ödeme önce olduğunda 160 TL açık oluştu. Kart örneğinde bugün 100 TL nakit korunurken ekstre gününde 70 TL açık çıktı. Kısmi ödeme, kart ve nakit iadesi, eksik iade günü ve tarihli kur sentetik olarak kontrol edildi. R03 sentezi, hangi ufkun ve belirsizlik görünümünün temel olacağı açık. [Ek defterler](../research/R04-card-refunds-currencies.md) [İlk hesap defterleri](../research/R04-first-screen-ledgers.md)
- **Maliyet etkisi** — Hesap ve doğrulama karmaşıklığı değişir.
- **Kullanıcı deneyimi etkisi** — İhtiyat ve anlaşılabilirlik etkilenir.
- **Risk** — Şişirilmiş kullanılabilir bakiye veya çift sayım.
- **İlişkili kararlar** — D05, D14
- **Önerilen yaklaşım** — Gerçek bakiye ile koşullu geliri ayrı göster. Aynı tarihli olayları kısa karar, aylık, okul dönemi ve 12 aylık görünümde test et. Her görünümde ilk açığı ve kapanışı koru. [Dönem seçenekleri](../design/BUDGET_PLANNING_PERIODS.md), [ortak dönem defteri](../testing/CROSS_PERIOD_BUDGET_REVIEW.md) ve [aynı gün kısmi sıra kontrolü](../management/BETA_CALCULATION_AUDIT.md)
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Gecikme veya aynı gün vade testleri hata verirse.

### D05 — Karar motoru ve tercih düzeni

- **Problem** — Uygulanabilir planlar nasıl bulunur ve sıralanır?
- **Alternatifler** — Kurallar / ağırlıklı sıralama / kısıtlı optimizasyon
- **Araştırma bulguları ve girdiler** — R05 aynı kartta tutar, zaman ve korunan ihtiyaca göre dört seçenek üretti. R02, seçenek mesajının bağlam ve bilişsel yük açısından ölçülmesi gerektiğini gösteriyor. Öğrenciye ek seçenek göstermenin anlama ve karar etkisi gözlenmedi. [İlk karar ve A/B testi](../design/FIRST_DECISION_OPTIONS_AND_TEST.md)
- **Maliyet etkisi** — Test ve teknik bakım maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Açıklama yükü ve seçenek kalitesi etkilenir.
- **Risk** — Temel ihtiyaç ihlali veya opak skor.
- **İlişkili kararlar** — D04, D08, D11
- **Önerilen yaklaşım** — Küçük ve açıklanabilir kural kümesini referans kabul ederek kıyaslamak. Aynı açığa karşı kişisel fiyatı değiştirme, erteleme ve korunacak kalemi açıkça göster. İlk bilgiye ve öğrenci kararına etkisi ölçülecek. [Ortak kıyas](../design/FIRST_DECISION_OPTIONS_AND_TEST.md)
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Kabul edilen kısıtları kapsayamama veya performans açığı.

### D06 — Yerel fiyat ağının kapsamı

- **Problem** — Hangi gözlemler işlenip yayınlanabilir?
- **Alternatifler** — Yalnız resmî kaynak / lisanslı ortak / izinli topluluk katkısı
- **Araştırma bulguları ve girdiler** — R06/R10 iki kampüs kaynak örneğini açtı. Eski tarife, tarihli menü ve izin durumları ayrı. [Kampüs matrisi](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#iki-kampüs-iki-veri-örneği)
- **Maliyet etkisi** — Doğrulama, lisans ve tazeleme maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Katalog erişimi ve fiyat güveni etkilenir.
- **Risk** — Hak ihlali, veri eskimesi, mükerrer fiyat.
- **İlişkili kararlar** — D09, D10, D13
- **Önerilen yaklaşım** — Test pazarı için küçük izinli kaynak örneği hazırlamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Lisans, tazelik veya katkı kalitesi değişirse.

Ulaşım veri girdisi S057–S060, biniş ücreti ile dönemlik katkının farklı kayıt olduğunu ve çoğaltma izninin sayfaya erişimden ayrı olduğunu gösteriyor. [Ulaşım örneği](../research/R06-campus-transit.md)

### D07 — Yerel saklama ve hesap

- **Problem** — Kişisel verinin güvenliği, kurtarma ve erişim nasıl dengelenir?
- **Alternatifler** — Yerel hesap gerektirmeyen / isteğe bağlı şifreli yedek / senkron hesap
- **Araştırma bulguları ve girdiler** — R11 yerel, şifreli dosya ve uzak hesap yollarını kıyasladı. S041 işletim sistemi yedeği riskini, S043 doğru derleme gereğini gösteriyor. Karşı kanıt cihaz kaybında kurtarma ihtiyacı ve dosya parolası kaybıdır. Cihazda yedek/geri yükleme ölçümü açık. [R11](../research/R11-technical-architecture.md)
- **Maliyet etkisi** — Saklama, destek ve sürekli hizmet gideri değişir.
- **Kullanıcı deneyimi etkisi** — İlk kullanım ve telefon değişimi etkilenir.
- **Risk** — Veri kaybı, anahtar kurtarma ve silme.
- **İlişkili kararlar** — D10, D12
- **Önerilen yaklaşım** — Yerel temel akış üstünde opsiyonel kurtarma seçeneklerini karşılaştırmak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Cihaz kaybı, kurtarma veya silme testi karşılanamazsa.

### D08 — Sosyal ve etkinlik kapsamı

- **Problem** — Ortak kararlar mali veriyi sızdırmadan nasıl desteklenir?
- **Alternatifler** — Sosyal yok / davetli plan / daha geniş keşif
- **Araştırma bulguları ve girdiler** — R08, bağlantı / özel davet / açık sosyal alanı karşılaştırdı. Mali veri ve türetilmiş uygunluk etiketi sosyal yüzeyden ayrıldı. R02/R05 öğrenci kanıtı açık. [Sosyal seçenekler](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#sosyal-kapsam-seçenekleri)
- **Maliyet etkisi** — Moderasyon, servis ve destek maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Yalnız kullanım ve paylaşım algısı etkilenir.
- **Risk** — Bakiye çıkarımı, küçüklerle kötüye kullanım.
- **İlişkili kararlar** — D09, D10, D12
- **Önerilen yaklaşım** — Davetli örneği çıkarım bakımından incelemek ve V1'i açık bırakmak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Çıkarım veya moderasyon riski kabul edilemezse.

### D09 — Katkı, yaş ve moderasyon

- **Problem** — Kimin hangi veriyi hangi yetkiyle paylaşabileceği nasıl belirlenir?
- **Alternatifler** — Yalnız yetişkin / yerel yaş sınırı / yaşa bağlı katmanlar
- **Araştırma bulguları ve girdiler** — R06/R08/R10, Apple ve Google UGC koşulları ile GDPR m.8 kapsamını incelemeye aldı. Mağaza, yaş ve moderasyon politikası somut akış üzerinden karara hazırlanacak. [R10](../research/R10-security-legal.md)
- **Maliyet etkisi** — Yaş güvencesi ve moderasyon maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Erişim, izin ve şikâyet adımları etkilenir.
- **Risk** — Küçük güvenliği, mahremiyet ve rıza hatası.
- **İlişkili kararlar** — D06, D08, D10, D13
- **Önerilen yaklaşım** — Yetişkin araştırma örneklemiyle çalışıp sürüm politikalarını kıyaslamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Pazar/mağaza gereği veya istismar kanıtı.

### D10 — Veri ve hukuk mimarisi

- **Problem** — Veri amaç, coğrafya, hak ve saklama sınırları nasıl belirlenir?
- **Alternatifler** — Yalnız cihaz / isteğe bağlı bölgesel veri / koşullu ayrı servisler
- **Araştırma bulguları ve girdiler** — R06/R08/R10 ile amaç bazlı veri akışı ve kaynak hak sınırı yazıldı. Cihaz yedeği ayrı veri yoludur. R11 saklama ve sağlayıcı seçeneklerini karşılaştıracak. [Veri akışları](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#amaç-bazında-veri-akışı)
- **Maliyet etkisi** — Hukuk, operasyon ve veri taşıma maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — İzin, silme ve destek davranışı değişir.
- **Risk** — Sızıntı, yasal uyumsuzluk, veri çıkarımı.
- **İlişkili kararlar** — D07, D09, D11, D12, D13
- **Önerilen yaklaşım** — Veri akışı ve ülke kısıtları matrisini hazırlamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Yeni veri amacı, ülke veya mevzuat değişikliği.

### D11 — Gelir modeli ve ücretli kapsam

- **Problem** — Çekirdek değeri koruyan sürdürülebilir gelir nasıl oluşur?
- **Alternatifler** — Freemium / kurum lisansı / şeffaf fırsatlar / karma model
- **Araştırma bulguları ve girdiler** — **Kanıt** — PocketSmith ve Goodbudget ücretsiz/ücretli plan ayırıyor (S024, S026). Blackbullion kurumlara öğrenci finansı teklifi sunuyor (S012). **Karşı kanıt ve sınır** — Actual ve FlyBudget ücretsiz alternatif (S021–S023), YNAB kayıt doğrulamasıyla bir yıl ücretsiz sunuyor (S007). S017–S019’daki mali baskı, S055–S056 eğitim ve yaşam maliyeti göstergeleri ve S054 hibe deneyimi ödeme davranışını ölçmüyor. Kurumsal lisans fiyatı, bütçe sahibi, alım süresi ve yenileme doğrulanmadı. S046–S047 platform kesintisi ve üyelik için girdi sağlar. Sentetik maliyet ve gelir hassasiyeti [maliyet modelinde](../finance/COST_MODEL.md).
- **Maliyet etkisi** — Mağaza, operasyon ve destek payı değişir.
- **Kullanıcı deneyimi etkisi** — Ücretsiz kapsam ve güven algısı etkilenir.
- **Risk** — Ödeme zayıf, sponsor etkisi, kişisel veri riski.
- **İlişkili kararlar** — D02, D05, D06, D10, D12
- **Önerilen yaklaşım** — Görüşmede ücretsiz ikame, daha önce ödenmiş alternatif ve sözlü niyeti ayrı kaydet. R09 için ayrı onaylı davranış kanıtı, kurum alım verisi ve düşük/orta/yüksek senaryo maliyeti ile R10/R11 gizlilik ve işletme sınırları gerekir. Fırsat geliri için AP03 geçerlidir.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Düşük kullanım, katkı marjı veya güven kaybı.

### D12 — Teknik mimari ve servisler

- **Problem** — Boşta düşük gider ve çevrimdışı kalite hangi yolla sağlanır?
- **Alternatifler** — Yerel tek uygulama / opsiyonel sync / modüler arka uç
- **Araştırma bulguları ve girdiler** — S042–S043 yerel aday ve şifreleme derleme gereği, S044–S045 uzak maliyet/kota sınırını belgeler. Uzak adayın esnekliği duraklatma, kota ve geri yükleme maliyeti ile birlikte değerlendirilir. Test eden bir cihaz derlemesi veya gerçek servis yükü yok. [R11](../research/R11-technical-architecture.md)
- **Maliyet etkisi** — Sabit/artan gider, migrasyon ve çıkış maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Hız, çevrimdışı ve kurtarma etkilenir.
- **Risk** — Kota aşımı, erişim ve sağlayıcıya bağımlılık.
- **İlişkili kararlar** — D06, D07, D10, D14
- **Önerilen yaklaşım** — Çevrimdışı çekirdeği tüm sağlayıcı alternatifleri için şart olarak test etmek.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Ücretsiz katman, paket hacmi veya servis eşiği değişirse.

### D13 — Pilot pazar ve kanal

- **Problem** — Hangi pazar araştırma ve organik dağıtım için ilk sırada?
- **Alternatifler** — Türkiye / Almanya / çok pazarlı küçük pilot / Fransa, İrlanda, ABD veya Rusya gibi başka aday
- **Araştırma bulguları ve girdiler** — **Kanıt** — Türkiye’de YÖK kapsamı ve GSB takvimi (S014–S015), Almanya’da ulusal yaşam profilleri (S002/S020), Fransa ve İrlanda’da ülke anketleri (S017–S018) çalışma evreni ve görüşme soruları için dayanak sunuyor. **Karşı kanıt ve sınır** — Türkiye’de temsili tarihli öğrenci verisi yok. Almanya verisi 2021, Rusya S019 yaş/kent kısıtlı, ABD S004 farklı ölçü. Hiçbiri sahaya erişim, mağaza uygunluğu, dağıtım veya ödemeyi göstermiyor. Araştırma ortamında PocketGuard bölge uyarısı, coğrafi erişimin ayrıca test edilmesi gerektiğine işaret ediyor. S033–S035 Sakarya ve Frankfurt için farklı fiyat güncelliği gösteriyor. S048–S051 API ve mağaza test kısıtını belgeliyor. S052 Sakarya hareketlilik süreçlerinin yerel örneğidir, kurum iş birliği veya öğrenciye erişim izni göstermez. İzinli katılımcı ve kanal erişimi henüz gözlenmedi. [Pilot kıyası](../design/PILOT_RESEARCH_AND_CHANNELS.md)
- **Maliyet etkisi** — Yerelleştirme ve saha maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Dil, fiyat kapsamı ve erişim etkilenir.
- **Risk** — Yetersiz saha erişimi veya mevzuat engeli.
- **İlişkili kararlar** — D01, D06, D09–D11
- **Önerilen yaklaşım** — Türkiye ve Almanya’yı aynı saha erişimi, dil, organik kanal ve çalışma yükü şablonunda karşılaştır. R06 izinli veri, R10 hukuk/mağaza, R12 organik kanal ve R09 maliyet çıktısı olmadan pazar seçimine geçme.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Katılımcı, dil veya dağıtım varsayımları çürütülürse.

### D14 — Çoklu para ve takvim

- **Problem** — Çoklu para senaryosunda kapsam ve hesap kuralları ne?
- **Alternatifler** — Tek ana para + ayrı defter / tarihli dönüşüm senaryosu / otomatik kur entegrasyonu
- **Araştırma bulguları ve girdiler** — R04 ayrı TL ve EUR bakiyeleri, zamanında kur dönüşümü ve vadesinden sonra dönüşümü sentetik olarak karşılaştırdı. R03 düzenli tekrarlarla ay sonu kuralını örnekledi. Kur hakkı, biçim testleri ve Erasmus ihtiyacı açık. [R04 ek defterler](../research/R04-card-refunds-currencies.md)
- **Maliyet etkisi** — Kur kaynağı ve hesap testi maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Erasmus ve para değiştirme akışı etkilenir.
- **Risk** — Eski kur veya örtük birleştirme.
- **İlişkili kararlar** — D04, D12
- **Önerilen yaklaşım** — Ayrı para ve tarihli kur seçeneklerini senaryolarla kıyaslamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Pilot kullanımda çoklu para ihtiyacı veya kur hakkı değişirse.

D14 takvim araştırma girdisi olarak ay sonu, günü sonradan belirleme ve tek seferlik istisnalar [düzenli kalem taslağına](../design/RECURRING_BUDGET_ITEMS.md#takvim-günü-bulunmadığında) bağlandı. Gerçek banka takvimleri ve varsayılan davranış açık.

### D15 — Marka adı

- **Problem** — Global kullanım için hangi ad uygulanabilir?
- **Alternatifler** — Geçici adı koru / yeni adaylar araştır
- **Araştırma bulguları ve girdiler** — R01, R12 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
- **Maliyet etkisi** — Marka/kullanılabilir alan ve yeniden adlandırma maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Hatırlanma ve anlaşılabilirlik etkilenir.
- **Risk** — Tescil, dil ve karışma.
- **İlişkili kararlar** — D13
- **Önerilen yaklaşım** — Çalışma adını Phase 0 boyunca kullanmak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Lansman segmenti ve ad kullanılabilirliği araştırıldığında.

### 0.7 kampüs ve Keşfet

- **Kayıt** — Proje sahibi, 2026-12-05. Üniversiteler ve kampüs çevresindeki mekân/etkinliklerin uygulamaya eklenmesini, ürünün günlük bütçe kaydının yanında düzenli kullanılmasını istedi.
- **Yetkili prototip** — Keşfet sekmesi, kişisel kampüs ve yer kaydı, favoriler, yedi birincil kaynak bağlantısı, tarihli ziyaret planı ve toplam tutarın mevcut defterde değerlendirilmesi. Katalog bağlantılarında yalnız mekân kimliği/kategorisi ve kaynak yönlendirmesi var. Dış fiyat ve erişim koşulları uygulama verisi olarak aktarılmıyor.
- **Bağımlılıklar** — D02, D06, D08, D10, D13 ve D14. Canlı veya topluluk kataloğu, konum servisi, gerçek kampüs iş birliği, sponsorlu dağıtım ve ek para birimleri sonraki kapsam kararları.

### 0.8 bütünleşik ürün

- **Kayıt** — Proje sahibi, 2026-12-05. Ayrı özellikler yerine dünya öğrencisinin düzenli kullanabileceği bütünleşik tasarım ve uygulama geliştirmesine devam edilmesini istedi.
- **Yetkili prototip** — Bugün, Plan/Takvim, Keşfet ve ayarlar. Ücret ve ziyaret tarihinin ayrılması, ücretsiz plan, nakit/kart eşleme, iptal/katılım, yer ve tarihle yerel davet önizlemesi, 52 para birimi. [Ürün tasarımı](../design/PRODUCT_EXPERIENCE.md)
- **Sınırlar ve ilişkiler** — D02, D04, D06–D10, D12 ve D14. Canlı veri dağıtımı, hesap, senkronizasyon, ortak plan servisi, pilot ve ticari işlem kendi önkoşullarıyla izlenir.

### 0.9 haftalık kampüs kataloğu

- **Kayıt** — Proje sahibi, 2026-12-06. 0.8 sonrasında haftalık kampüs keşfi ve fiyat etkisi birlikte geliştirildi.
- **Prototip** — Tarih aralığı, sürümle güncellenen katalog, resmi duyuru bağlantısı ve öğrenci uygunluğuna göre yerel fiyat seçimi. Mevcut kayıt ve defter koruması. [Kapsam](../design/CAMPUS_CATALOG.md)
- **Açık** — D06/D10 canlı yenileme, içerik sağlayıcı ve uzun vadeli yayın hakları. Etkinlik kaydı, bilet alma ve katılımcı teması proje dışı.

### 0.10 katalog paketi ve toplam bütçe

- **Kayıt** — Proje sahibi, 2026-12-06. Haftalık keşfin APK kurmadan yenilenmesi ve toplam maliyet seçeneğiyle güçlendirilmesi çalışmasına devam edildi.
- **Prototip** — Kullanıcı seçimiyle JSON dosyası, şema ve kaynak alanı kontrolü, açık önizleme, kişi/defter verilerinin ayrı saklanması ve toplam bütçe grupları. [Kural seti](../design/CAMPUS_CATALOG.md#010-dosya-ile-katalog-yenileme)
- **Açık** — D06/D10/D12 imzalı katalog, otomatik dağıtım, geniş kaynak hakları ve üretim çalışması.

### 0.11 şifreli yerel yedek

- **Kayıt** — Proje sahibinin 2026-12-07 tarihli devam isteğiyle 0.10 oturum devrindeki yerel kurtarma prototipi uygulandı.
- **Prototip** — D07, D10 ve D12 için şifreli dosya, parola denetimi, yedek önizlemesi ve açık geri yükleme onayı. Kapsam kişisel çalışma alanı. [Dosya biçimi ve kontroller](../design/LOCAL_BACKUP.md)
- **Sınır** — Üretimdeki veri yönetimi ve kurtarma kararları araştırma aşamasında. Kataloğun doğrulaması, imzalanması ve otomatik dağıtımı için D06/D10/D12 kapsamında ayrı karar açık.

### 0.12 arayüz yerleşimi

- **Kayıt** — Proje sahibi 2026-12-10 tarihinde 0.11 ekran incelemesinin ardından geliştirmeye devam edilmesini istedi.
- **Prototip** — Bugün harcama kararı ve sıradaki ödeme, Plan/Takvim seçimi, Keşfet ve Ayarlar yerleşimi. Aynı defter, hesap kuralları ve katalog veri ayrımı kullanılır. [Arayüz kabulü](../design/V1_INTERFACE_AND_LOCALIZATION.md#012-yerel-prototip)
- **Açık** — Öğrenci kullanılabilirlik karşılaştırması, imzalı iOS cihaz doğrulaması, D02 V1 kapsamı ve D06/D10/D12 imzalı katalog dağıtımı.

## Durum sözlüğü

| Durum | Gerekçe |
|---|---|
| PROPOSED | Bir aday veya değişiklik kayda girdi. |
| RESEARCH_REQUIRED | Karara esas kanıt veya analiz eksik. |
| READY_FOR_DECISION | Kanıt, alternatif, etki ve öneri sahip değerlendirmesine hazır. |
| APPROVED | Açık onay, kapsam ve tarih kaydedildi. |
| DEFERRED | Gerekçe ve tekrar değerlendirme koşuluyla ertelendi. |
| REJECTED | Gerekçeyle reddedildi. |
| SUPERSEDED | Yeni, açıkça bağlı bir kararla değiştirildi. |
