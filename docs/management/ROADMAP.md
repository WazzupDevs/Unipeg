# Yol haritası ve geliştirme kapısı

| Faz | Çıktı | Durum |
|---|---|---|
| Phase 0 — Project Foundation | Vizyon, paket soruları, karar/risk dosyaları, durum ve R01 planı | Etkin |
| Araştırma ve analiz | R01–R12, sentez, pozitif ve karşı kanıt | [Paket dizini](../research/RESEARCH_INDEX.md) |
| Alternatif ve karar | İzlenebilir etki analizi, kritik kararların açık onayı | Açık |
| Ürün tasarımı | Gereksinim, yaşam modeli, finans/karar, veri/UX ve mimari tasarım | Taslak |
| Denetim, prototip ve sahip onayı | Bağımsız denetim, araştırma prototipi için ayrı kapsam, sahip onayı | Bekliyor |
| Kodlama, test, yayın | Onaylı V1, test kanıtı ve yayın planı | Kapalı |

## Araştırma incelemesi

[R01–R12 sentezi, karar kanıtı ve bağımsız tekrar adımları](RESEARCH_REVIEW.md) hazır. [Kısa ve uzun dönem tutarlılık kartı](../testing/CROSS_PERIOD_BUDGET_REVIEW.md) tekrar hesaplanabilir. Kapı koşulları saha, cihaz, hak ve bağımsız inceleme kanıtıyla işaretlenir.

## Kapalı beta sınırı

4 Aralık 2026 sahip yönüyle ilk kullanım, görüşme ve tekrar kullanım ölçümü [kapalı beta planında](CLOSED_BETA_PLAN.md) yürütülür. Beta öncesinde paketlerin beta kapsamına ait masa başı kanıtı ve açık riskleri incelenir. Gerçek öğrenci sonuçları araştırma raporlarının nihai kapanışı ve genel yayın için gerekli yerde açık kalabilir. Ürün ve mimari incelemesi, ayrı prototip kapsamı, veri güvenliği kontrolü ve açık geliştirme onayı beta planından önce yürür.

[Beta kapsam önerisi](../design/V1_BETA_PROPOSAL.md) ve [ilk davet koşulları](../testing/BETA_ENTRY_CHECKS.md) denetim, bağımsız tekrar, prototip ve öğrenci kullanımını birbirine bağlar.

## Kodlama öncesinde ilk beş karar

| Öncelik | Karar | İlk cihaz kapsamı için kapanış ölçütü |
|---:|---|---|
| 1 | **D02 — V1 kapsamı ve imza akışı** | İlk prototipte kişisel karar çekirdeği, temel ekranlar, dahil/dışarıda kalan yetenekler ve ilk test kapsamı onaylı. Kapsam, kampüs ve topluluk boşken aynı görevi tamamlıyor. |
| 2 | **D04 — Nakit akışı ve belirsiz gelir** | Ana kartın açık/olası açık/başa baş kuralı, aynı gün sırası, dönem varsayımları ve bursun tek sayılması açık. BT01–BT06 beklenenleri kabul kaydına bağlı. |
| 3 | **D10 — Veri ve hukuk mimarisi** | Yerel defter, işletim sistemi yedeği, dışa aktarma, analitik ve hata kaydı için amaç, veri, alıcı, saklama ve silme sınırı kararlaştırılmış. |
| 4 | **D07 — Yerel saklama ve hesap** | Hesapsız ilk açılış, kayıt saklama, cihaz kaybı/kurtarma, yedek ve silme davranışı belirlenmiş. Kullanıcının kontrolündeki kopyaların sınırı açık. |
| 5 | **D12 — Teknik mimari ve servisler** | Çevrimdışı ilk açılış ve çalışma, yerel kayıt ve göç modeli, test edilecek platformlar, eşleşme sırasında yarım yazmaya karşı tutarlılık ve gözlemlenebilirlik belirlenmiş. Rol ve yetki kararları D10, veri davranışı D07 ile uyumlu. |

Bu öncelik sırası mevcut 16 kapı maddesini korur. D14'ün tek para biriminde tarih ve tutarı koruma kuralı D04/D12 ile birlikte sınanır. Otomatik dönüşüm ve çoklu para kapsamı ayrı açık karar olarak izlenir. D01 ve D13 saha/pilot hazırlığında ayrıca izlenir. [Karar kaydı](../decisions/DECISION_REGISTER.md) · [İlk cihaz kabul listesi](../testing/FIRST_DEVICE_ACCEPTANCE.md)

[Yerel mimari ve kurtarma incelemesi](BETA_ARCHITECTURE_REVIEW.md) D07/D10/D12 karar girdisidir.

## Yetkili ilk cihaz prototipi

5 Aralık 2026 sahip onayıyla `prototype/first-device` dalında örnek verili, çevrimdışı ilk cihaz prototipi etkin. İlk hedef bağımsız Android APK. iOS ortak kaynak ve platform derleme doğrulaması ayrı izlenir. [Açık kapsam onayı](../decisions/DECISION_REGISTER.md#ilk-cihaz-prototipi-onayı)

5 Aralık 2026 ikinci sahip onayıyla `prototype/second-build` dalında 0.2.0 yerel bütçe çekirdeği, sentetik cihaz doğrulaması için derlendi. [İkinci sürüm kapsamı ve testler](../../app/README.md#020-yerel-bütçe-çekirdeği)

5 Aralık 2026 onayıyla `prototype/third-build` dalında 0.3.0 ilk plan, harcama karşılaştırması ve gerçekleşme kısayolları derlendi. [Üçüncü sürüm kapsamı ve testler](../../app/README.md#030-ilk-kullanım-ve-günlük-akış)

5 Aralık 2026 onayıyla `prototype/fourth-build` dalında 0.4.0 plan değişikliği karşılaştırması ve esnek gider ertelemesi derlendi. [Dördüncü sürüm kapsamı ve testler](../../app/README.md#040-plan-değişikliği-karşılaştırması)

5 Aralık 2026 onayıyla `prototype/fifth-build` dalında 0.5.0 harcama kararı ve geri alma derlendi. Tekrarlanabilir tarayıcı akışı ve imza/sürüm denetimi hazır. [Beşinci sürüm kapsamı ve testler](../../app/README.md#050-harcama-kararı-ve-geri-alma)

5 Aralık 2026 yönüyle `prototype/sixth-build` dalında 0.6.0 kart/ekstre eşlemesi, kategori hedefleri ve güncelleme kontrolleri hazırlandı. [Altıncı sürüm kapsamı ve testler](../../app/README.md#060-kart-ve-haftalık-harcama)

## Kodlama kapısı

Aşağıdaki koşulların her birini kanıt bağlantısı ve tarihle işaretle.

- [ ] R01–R12 beta öncesi araştırma kapsamı tamamlandı ve incelendi. Proje sahibinin kapalı betaya aldığı öğrenci doğrulamaları pilot çıkışında kapatılır.
- [ ] Araştırma çelişkileri çözüldü.
- [ ] Kritik kararlar proje sahibi tarafından açıkça onaylandı.
- [ ] Kişisel ekonomik yaşam modeli tanımlandı.
- [ ] Dinamik ilk kullanım ve soru sistemi tasarlandı.
- [ ] Finansal motorun matematik modeli doğrulandı.
- [ ] Karar algoritmasının çalışma ve açıklama kuralları belirlendi.
- [ ] Veri ilişkileri, kaynak hakları ve yerel veri koşulları tasarlandı.
- [ ] Sosyal sistem kapsamı belirlendi.
- [ ] Gelir modeli ilkeleri ve maliyet modeli hazırlandı.
- [ ] Güvenlik ve gizlilik mimarisi hazırlandı.
- [ ] Temel kullanıcı akışları tasarlandı.
- [ ] V1 kapsamı belirlendi ve gelecek sürüm ihtiyaçları değerlendirildi.
- [ ] Kabul kriterleri ve sınır testleri hazırlandı.
- [ ] Bağımsız ürün ve mimari denetimi yapıldı.
- [ ] Proje sahibi açık geliştirme onayı verdi.

Prototip, denetim sonrasında tanımlı araştırma kapsamıyla ele alınır. Üretim koduna ilişkin koşullar bu kapıda kalır.
