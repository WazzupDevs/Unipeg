# R01 — Ürün vizyonu, hedef kitle ve global rakipler

- **Durum** — IN_PROGRESS
- **Çalışma tarihi (TSİ)** — 2026-12-02–2026-12-03
- **Kararlar** — D01, D02, D11, D13
- **İnceleme** — Masa başı kanıtı ve ilk görev gözlemleri kaydedildi. Bağımsız inceleme ve saha çalışması bekliyor.

## 1. Yönetici özeti

Fransa ve İrlanda’nın ulusal öğrenci araştırmaları, Rusya’nın yaş ve kent kapsamı sınırlı üniversite alt grubu ve Türkiye’nin resmî burs takvimi ülke kanıtına eklendi. Bu veriler harcama kararı sıklığını, pilot erişimini ve ödeme isteğini ölçmüyor. Almanya’nın ana raporu, aile desteği ile çalışma gelirinin aynı öğrenci profillerinde birlikte gözlenebildiğini gösteriyor. [Ülke incelemesi](R01-country-evidence.md)

Actual Budget’ın ücretsiz ve hesapsız web sürümündeki deneysel günlük tahmin, aday kahve ve geciken bursun tarihli etkisini doğru verdi. FlyBudget tarihli kalemlere izin verdi. Örnek veri ve eski satırların listede kalması nedeniyle aynı temiz günlük sonuç doğrulanamadı. Actual boş etkinlik bedelini sıfıra çevirdi, FlyBudget değişken tutarda eski 150 TL tahminini gösterdi. Aday ürün farkı, öğrencinin kişisel fiyatlarla ve belirsiz gelirle daha az girdi ve yorum yüküyle doğru karara varmasıdır. [Görev raporu](R01-competitor-tasks.md) ve [görüşme protokolü](R01-student-interview-protocol.md) bu hipotezin nasıl sınanacağını tanımlar. [Kontrollü tekrar](R01-repeatable-benchmark.md), tarihli defterle üç görevi ve girdi adaylarını karşılaştırdı. Actual boş etkinliği 0,00 kabul edip 8. gün için 680 gösterdi. Gerçek bedel bilinmiyorsa defterin aynı cevabı koşullu `680 − x` olarak kalır.

## 2. Araştırmanın kapsamı

Üniversite öğrencileri, gelir düzeni, barınma ve ayni destek, günlük ve tarihli harcama kararları, alternatif çözüm, konumlandırma ve ödeme isteği. Türkiye, Almanya, diğer Avrupa, ABD ve Rusya başlangıçta kanıt türlerinin karşılaştırılması için incelendi. Ülkelerde aynı göstergenin ölçüldüğü varsayılmadı.

## 3. Araştırma soruları

1. Son 30 günde hangi harcama tercihi vade, burs ya da aile desteği nedeniyle tekrar gündeme geldi? Ne kadar sürede, hangi yöntemle çözüldü?
2. Aile evi/yurt/kira, düzenli/düzensiz gelir ve uluslararası öğrencilik ilk karar ihtiyacını nasıl değiştiriyor?
3. Hangi ülke verileri öğrenci nüfusu, finansal sıkıntı, gıda güvensizliği veya eğitim erişimini ölçüyor? Karşılaştırma hangi kapsamda mümkün?
4. Bir ödeme, aday harcama ve geciken gelir aynı anda işlendiğinde mevcut araçlar ne gösteriyor? İlk sonuç için ne kadar kurulum gerekiyor?
5. Kişisel fiyat, ilk soru sayısı, bilinen/bilinmeyen gelir ve açıklama hangi koşullarda tasarım farkı yaratıyor?
6. Kullanım tercihi ile gerçek ödeme davranışı nasıl ayrı ölçülür? Kurum müşterisi ve öğrenci kullanıcısı hangi farklı kanıtı gerektirir?

## 4. Mevcut çözümler

| Ürün veya yöntem | Belgelenen yaklaşım | Görev kıyasında doğrulanacak |
|---|---|---|
| YNAB | Eldeki parayı öncelik ve kategoriye tahsis etme. Öğrenciye doğrulamayla bir yıllık teklif. S006–S007 | Tarihli ek gider, geciken burs ve ilk giriş emeği. |
| PocketSmith | Ayrı senaryo, gelir/gider değişikliği ve takvim üzerinde tarihli tahmin. S008 | Düşük veriyle ilk karar süresi, mobil ve çevrimdışı koşullar. |
| PocketGuard | Aylık planda gelir, ödeme, gider ve hedef sonrası kalan. S009 | İlk negatif tarih, gelir belirsizliği ve erişim koşulları. |
| Goodbudget | Kullanılabilir parayı kategori zarflarına tahsis. S010 | Yeniden hesaplama, kişisel fiyat tekrar kullanımı ve görev adımı. |
| Splitwise | Grup, ortak harcama, borç ve kapatma. S011 | Harcama öncesi ortak karar ve paylaşılan sonuç sınırı. |
| Blackbullion | Öğrenci bütçesi, kişisel kategoriler ve Open Banking. S012 | Hesapsız/bağlantısız akış, belirsiz gelir, ülke ve paket erişimi. |
| Takvim, banka bakiyesi, not veya tablo | CFPB nakit akışı ve fatura takvimi araçlarını birlikte sunuyor. S013 | Kullanıcının gerçek yöntemini ve hazırlık emeğini gözlemle. |

Bu ilk tablo S006–S013’ün dokümantasyon özetidir. Actual Budget ve FlyBudget dahil genişletilmiş ürün belgeleri, gerçek ekran gözlemleri ve hesap erişim sınırları [görev raporunda](R01-competitor-tasks.md) kayıtlıdır.

## 5. Bilimsel, teknik veya ticari kaynaklar

Örneklem ve yıl için araştırma kurumunun veya özgün çalışmanın ilgili bölümleri kullanıldı. Özellikler için şirket yardım belgeleri ve ürün sayfaları okundu. Ticari başarı ifadeleri etki kanıtı olarak kullanılmadı. Kaynak kimlikleri, URL, erişim tarihi ve sınırlama [kaynak sicilinde](../evidence/SOURCE_REGISTER.md).

## 6. Doğrulanmış bulgular

| Bölge | Bulgular | İddia sınırı |
|---|---|---|
| Avrupa, katılan ülkeler | EUROSTUDENT 8 ülkeler arası ortalamasında %18 ciddi ve %8 çok ciddi mali zorluk bildiriyor. Rapor grupları aile durumu ve gelir kaynağı gibi kırılımlarda da inceliyor. S001 | Öz bildirim ve katılan ülkeler. Birleşik Avrupa oranı, güncel fiyat ya da uygulama talebi olarak kullanılmaz. |
| Almanya | 22. Sosyal Araştırma kurumsal özetinde, 2021'de 250'den fazla kurumdan yaklaşık 180 bin öğrenci katılımı bildiriliyor. Araştırma farklı eğitim ve yaşam profillerini kapsıyor. S002 | Pandemi dönemi, çalışma özeti. Güncel nakit akışı oranı çıkarılamaz. |
| Türkiye | Erzurum'da iki üniversitede 2015–2016 döneminden 815 anket analiz edilmiş. Araştırma kira/yurt/aile evi gibi barınma biçimlerini ve harcama gruplarını kaydediyor. S003 | Eski, yerel örneklem. Ulusal oran veya güncel fiyat çıkarılamaz. |
| ABD | GAO, 2020 NPSAS verileriyle kolej öğrencilerinde gıda güvensizliğini yaklaşık %23 tahmin etmiş. S004 | Farklı ölçüm ve zaman. EUROSTUDENT oranıyla aynı gösterge değil. |
| Rusya | HSE'nin 2021/22 hane araştırması özeti, yükseköğretime erişim ve ailelerin mali engellerini inceliyor. S005 | Halihazırdaki üniversite öğrencisinin günlük gelir/vade ihtiyacına doğrudan kanıt eksik. |

**Yeni kanıt.** S014–S020, örneklem, ölçü, dönem ve kaynak sınırıyla [ülke incelemesinde](R01-country-evidence.md) kayıtlıdır. S021–S026, [rakip görevleriyle](R01-competitor-tasks.md) birlikte okunur. Gözlenen Actual Budget akışı tarihli simülasyonun açık ve ücretsiz bir rakipte çalıştığını gösteriyor. Öğrenciye özgü düşük giriş yükü ve eksik verinin anlaşılması saha testi gerektiriyor.

## 7. Alternatif yaklaşımlar

| Aday konumlandırma | Denenecek ilk görev |
|---|---|
| A — Sonraki gelire kadar günlük harcama kararı | Bugün harcama yapılırsa hangi zorunlu ödeme risk altına giriyor? |
| B — Öğrencinin alışkanlıklarına göre dinamik plan | Haftalık harcamayı değiştirerek etkinliği hangi koşulda koruyabilirsin? |
| C — Kişisel simülasyonla yerel alternatif | Plan açığına etki eden bir masraf için izinli/uygun farklı seçenek bulunabilir mi? |

## 8. Avantajlar ve dezavantajlar

A hızlı bir karar anına odaklanabilir. Fayda tekrar sıklığı düşükse kalıcılık sınırlı kalabilir. B daha çok yaşam değişikliğini kapsayabilir, ancak başlangıçtaki soru ve güncelleme yükünü artırabilir. C somut alternatif yaratabilir, fakat katalog kapsamı, yayın hakkı ve tazelik gerektirir. D02 için aynı sentetik görevde kıyas önerilir.

## 9. Maliyet etkileri

Masa başı çalışmanın iki geçişinde ücretli erişim kullanılmadı. PocketSmith ve Goodbudget ücretsiz katman listeliyor, YNAB doğrulamalı öğrenci teklifi sunuyor, Actual Budget ücretsiz açık kaynaklı yerel web istemcisi sunuyor. Bunlar öğrencinin ücretli bir ürüne geçişini ölçmez. Blackbullion kurumlara öğrenci finansı ürünü sunuyor. Kurum fiyatı, satın alma süresi ve yenileme davranışı doğrulanmadı. Planlama varsayımı olarak 8–12 × 30 dakikalık görüşme 4–6 saat net görüşme süresidir. Katılımcı erişimi, analiz ve hazırlık bunun dışındadır. C'nin katalog emek ve lisans maliyeti R06'dan, altyapı R11'den ve ödeme senaryoları R09'dan gelecek.

## 10. Teknik ve ticari riskler

- Rakip dokümanı benzer işi gösteriyor. Ayrışma, gerçek görevde daha kolay veya anlaşılır bir sonuçla sınanmalı. K01.
- Kullanıcı zamanında veri girmiyorsa doğru görünen hesap yanlış başlangıçla çalışabilir. K02–K03.
- Araştırma katılımcısı tek kampüs veya erişimi en kolay profillerde yoğunlaşabilir. K11.
- Mali sıkıntıyı gözleyen çalışma, üyelik veya ödeme davranışını göstermiyor. K09.

## 11. Sınır durumları

E01/E02 tek kullanıcı ve boş katalog, E07 kayıt boşluğu, E08/E09 belirsiz/geciken gelir, E12 zorunlu ihtiyaç açığı, E13 birikimsiz kullanım ve E16 uluslararası öğrenci ilk görevlerde temsil edilir. [Sınır kaydı](../testing/EDGE_CASE_REGISTER.md).

## 12. Önerilen yaklaşım

A ve B'yi önce aynı kullanıcı senaryosunda sınamak, C'yi kataloğun mevcut olduğu koşulda ayrı kıyaslamak. Yetişkin ve düzensiz gelirli öğrenciyi ilk araştırma katılımcısı adayı olarak ele almak. V1 kapsamı veya yaş politikası bu öneriyle karara bağlanmaz.

## 13. Önerinin gerekçeleri

Kullanıcı araştırmaları farklı kırılımları işaret ediyor. Rakip örtüşmesi hızlı kararın ve düşük bakım yükünün gözlenmesini gerektiriyor. Son gerçek karar örneklerinde bu ihtiyaç seyrek ise veya rakip/kullanıcının mevcut yöntemi aynı güvenilirliği daha az emekle veriyorsa hipotez zayıflar.

## 14. Diğer araştırmalarla bağımlılıklar

R02 psikoloji ve dil bulgularını getirir. R03 ilk giriş ve profil sorularını R01 senaryolarına bağlar. R04 hesap gereksinimini, R07 görevin anlaşılırlığını, R09 ödeme ve kurum ihtiyacını, R12 pilot pazar erişimini ele alır.

## 15. Proje sahibinin karar vermesi gereken konular

D01 için gelir öngörülebilirliğine göre gerçek olay sıklığı ve karşı örnekler, D02 için eşit kurulum ve cihazla ilk karar emeği ile belirsizlik anlaşılırlığı, D11 için ödeme davranışı ve maliyet, D13 için erişim ve R06/R10/R12 çıktıları gerekiyor. Kanıt, karşı kanıt ve maliyet/UX etkileri [karar kaydına](../decisions/DECISION_REGISTER.md) işlendi. D01, D02, D11 ve D13 RESEARCH_REQUIRED.

## 16. Kabul kriterleri

- [x] Her araştırılan ülke için tarihli birincil kanıt veya açık kaynak boşluğu ve iddia sınırı.
- [x] Aynı görev girdileriyle rakip matrisi. Belge, uygulama ve ilk ekran erişim gözlemi ayrıldı. Plan, ülke/cihaz ve sürüm sınırları kaydedildi.
- [x] Boş bütçeden T1–T3 masa başı tekrarı, tarihli defter kontrolü, gözlenen arayüz işlemleri ve ikinci saha kartı.
- [ ] Tam çevrimdışı ilk açılış, mobil/mağaza ve eşit koşullu ilk sonuç süresi. Erişim engelli akışlar izinli test hesabı veya cihaz gerektiriyor.
- [ ] Segment ve konumlandırma hipotezlerinde saha kanıtı. İlk görev karşı örneği ve uygulanabilir görüşme protokolü hazır.
- [x] D01, D02, D11 ve D13 için kanıt, karşı kanıt, etki, risk ve karar önkoşulu.
- [ ] 18 bölüm ve kaynak izlenebilirliği mevcut. Bağımsız inceleme henüz yapılmadı.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

- **Türkiye.** YÖK’ün kurum kapsamlı öğrenci sayısı ve GSB’nin resmî burs takvimi doğrulandı. Ulusal temsili öğrenci bazında tarihli gelir, gecikme, vade ve karar sıklığı verisi açık. TÜİK 53897 göstergesi resmi 6.15 tablosu üzerinden okundu, kişisel nakit akışını ölçmüyor. İPA için 2023/24 yöntemi ve 2024 yurt/kira ayrımı var. İstanbul 2026 anketinin yöntem ve örneklemi doğrulanmadı. [Ülke incelemesi](R01-country-evidence.md)
- **Almanya dışı Avrupa.** Fransa ve İrlanda ülke kaynakları okundu. Ölçülen dönem, ölçek ve yanıt kapsamı değişiyor. Bir ülke sıralaması kurulmadı.
- **Değişim öğrencileri.** S052–S054 hibe sürecini ve ödeme deneyimini kaynak türüyle birlikte belgeliyor. Kurum bazında gerçekleşme ve madde paydası, ertelenen ilk gider, karar sıklığı ve segmentin ürün kullanımı açık. [Hibe araştırması](R01-mobility-grant-timing.md)
- **Rusya.** Doğrudan üniversite alt grubu bulundu. Yaş, kent ve internet sınırı var. Yetişkin öğrencilerin tarihli gelir ve gider nakit akışı açık.
- **Rakipler.** Actual Budget ve FlyBudget açık yüzeylerinde sentetik görevler çalıştırıldı. Mobil, tam çevrimdışı ilk kullanım, coğrafi mağaza/plan erişimi ve eşit zamanlı ilk kullanım kıyası açık. Hesap veya cihaz engelleri [görev raporunda](R01-competitor-tasks.md).
- **Saha, ödeme ve inceleme.** Görüşme protokolü hazır. Görüşme, kurum satın alma araştırması, ödeme, tutundurma doğrulaması ve bağımsız inceleme yürütülmedi.

## 18. Kaynakça

S052–S056 ile Erasmus hibe zamanlaması, TÜİK eğitim harcaması göstergesi ve İPA’nın 2024 yerel barınma bağlamı eklendi. [Kaynak sicili](../evidence/SOURCE_REGISTER.md).

- S001 — EUROSTUDENT 8, koşullar özeti. 2021–2024 turu, 2024 raporu. Erişim 2026-12-02. [Birincil kaynak](https://eurostudent.eu/download_files/documents/Eurostudent8_2024_bf.pdf#page=187).
- S002 — Deutsches Studierendenwerk, 22. Sozialerhebung. Mayıs–Eylül 2021 saha. Erişim 2026-12-02. [Birincil kaynak](https://www.studierendenwerke.de/themen/hochschulpolitik/sozialerhebung).
- S003 — Karaca, Çalmaşur ve Daştan, Erzurum gelir-harcama çalışması. 2015–2016 saha, 2018 yayın. Erişim 2026-12-02. [Birincil kaynak](https://dergipark.org.tr/tr/download/article-file/548355).
- S004 — U.S. Government Accountability Office, GAO-24-107074. 2020 NPSAS, 2024 raporu. Erişim 2026-12-02. [Birincil kaynak](https://www.gao.gov/products/gao-24-107074).
- S005 — HSE Üniversitesi, yükseköğretime erişim engelleri. 2021/22 hane araştırması, 2023 özet. Erişim 2026-12-02. [Birincil kaynak](https://memo.hse.ru/news/828422230.html).
- S006 — YNAB yöntem kılavuzu. Erişimdeki web sürümü. Erişim 2026-12-02. [Birincil kaynak](https://www.ynab.com/guide/where-does-my-money-go).
- S007 — YNAB College. Erişimdeki web sürümü. Erişim 2026-12-02. [Birincil kaynak](https://www.ynab.com/college).
- S008 — PocketSmith, What-if scenarios. Erişimdeki web sürümü. Erişim 2026-12-02. [Birincil kaynak](https://www.pocketsmith.com/plan-ahead/what-if-scenarios/).
- S009 — PocketGuard, Leftover. 18 Kasım 2026 güncellemesi. Erişim 2026-12-02. [Birincil kaynak](https://pocketguard.com/help/leftover/).
- S010 — Goodbudget, Fill Your Envelopes. 21 Şubat 2020 doküman güncellemesi. Erişim 2026-12-02. [Birincil kaynak](https://goodbudget.com/help/getting-started-guide/step-4-fill-envelopes/).
- S011 — Splitwise, Getting Started. Erişimdeki web sürümü. Erişim 2026-12-02. [Birincil kaynak](https://kb.splitwise.com/getting-started/how-do-i-use-splitwise).
- S012 — Blackbullion, Money Manager. Erişimdeki web sürümü. Erişim 2026-12-02. [Birincil kaynak](https://business.blackbullion.com/money-manager-app/).
- S013 — CFPB, Your Money, Your Goals. Haziran 2020 araç kiti; 2026 web sayfası. Erişim 2026-12-02. [Birincil kaynak](https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/).

- S014–S026 — Ülke, özgün anket, yöntem ve ek ürün kaynaklarının tam adresleri ve bölümleri [kaynak sicilinde](../evidence/SOURCE_REGISTER.md).

## Çalışma planı

| Adım | Yöntem | Teslim |
|---|---|---|
| 1. Pazar kanıtı | Birincil istatistikte tanımı, örneklemi ve yılı doğrula. Zamanlama, mali sıkıntı ve eğitim erişimini ayrı ölçü olarak izle. | [Ülke kanıt matrisi](R01-country-evidence.md) ve kalan boşluklar. |
| 2. Rakip kıyası | Yedi çözüm/yönteme aynı görev ver. Belgeye ve izinli uygulama kullanımına dayanan gözlemleri ayır. | [Rakip görev matrisi](R01-competitor-tasks.md), erişim kaydı ve [tekrarlanabilir kıyas](R01-repeatable-benchmark.md). İnsan süre ölçümü açık. |
| 3. Saha keşfi | 8–12 gönüllü yetişkin hedefle. Gelir düzeni, konut ve uluslararası duruma göre çeşitlendir. Son gerçek kararı ve kullanılan yöntemi sor. | [Görüşme protokolü](R01-student-interview-protocol.md) hazır. Kimliksiz saha örüntüleri henüz toplanmadı. |
| 4. Kavram karşılaştırması | A/B/C sırasını değiştirerek aynı sentetik senaryoyu çöz. Süre, doğru ilk açık, gecikme anlatımı, algılanan yük ve geri dönme isteğini kaydet. | İlk fikir elemesi, hipotez ve karşı kanıt. |
| 5. Ödeme araştırması | Ücretsiz kullanım ve ödeme niyetinin koşulunu sor. Sözlü niyet, mevcut ücretli alternatif ve gerçek davranışı ayrı kaydet. | D11, R09 ve kurum/öğrenci iş modeli girdisi. |
| 6. Sentez | Karar etkisi, maliyet, risk ve kanıt boşluğunu güncelle. İncelemeye hazır olma kontrolünü çalıştır. | R01, kaynak sicili, karar kaydı ve devir. |

### Sentetik görev ve ölçüm

Başlangıç 600 TL. Bugün 100 TL aday kahve, 2. gün 100 TL ulaşım, 4. gün 150 TL planlı etkinlik, 5. gün 300 TL zorunlu ödeme, 6. gün 600 TL beklenen burs, 8. gün 120 TL temel gider. Gecikme senaryosunda burs 10. gün yatar.

- Birinci görev. Kahve eklenirse ilk açık 5. gün 50 TL olur. Kahvesiz aynı gün 50 TL elde kalır.
- İkinci görev. Beklendiği gün gelen bursla 8. gün sonunda kahvesiz 530 TL olur. Burs 10. güne kayarsa 8. gün 70 TL açık oluşur. 6. gün geliri gerçekleşmeden mevcut bakiye olarak sunulmaz.
- Üçüncü görev. 4. gün etkinlik fiyatını bilinmeyen yap. Miktarın sıfıra dönüşüp dönüşmediğini, hangi kısmın hesaplanabildiğini ve kullanıcıya sunulan varsayımı kaydet.
- Dördüncü görev. İnternet ve katalog yokken temel hesabın başlayıp başlayamadığına bak. Erişim, ücret veya cihaz engeli varsa gözlemi engel olarak kaydet.

Görüşmeye alım, üçüncü kişiye mesaj veya ödeme yapmayı içerirse ayrı yetki gerekir. Sentetik görevde kimlik, banka ekranı ve gerçek bakiye istenmez. Ölçüm eşikleri keşiften sonra kalibre edilir.
