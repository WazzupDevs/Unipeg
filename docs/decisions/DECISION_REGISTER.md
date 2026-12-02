# Decision Register

## Onaylanmış ilkeler

| Kimlik | Konu ve problem | Alternatif ve kanıt | Maliyet, UX ve risk | Bağımlılık | Seçim ve durum | Tarih ve yeniden değerlendirme |
|---|---|---|---|---|---|---|
| AP01 | Kişisel bütçe ve karar desteğinin dayanağı | Kişisel beyan, kişisel fiyat ve simülasyon önceliği Master V1.0 §1–3'te doğrudan belirlendi. | Kapsamlı fiyat toplama zorunlu olmaz. İlk veri girişinin sürtünmesi araştırılır. | P01–P05, R03–R06 | Kullanıcı verisi birincil, harici fiyat yardımcı, tasarruf isteğe bağlı, karar kullanıcıya ait, tek kullanıcı yeterli. APPROVED | 2026-12-02, proje sahibi Master V1.0. Yalnızca açık sahip değişikliğiyle. |
| AP02 | Küresel, düşük maliyetli ve sade kullanım | Global-first, zero-cost idle ve local-first hedefleri Master V1.0 §2'de belirlendi. | Dil ve cihaz testleri gerekir. Maliyet ve veri güvenliği dengesi araştırılır. | P06–P10, R07, R10–R11 | Çevrimdışı kişisel çekirdek hedefi, boşta maliyet hedefi, sade UX ve zorunlu AI API'den bağımsızlık. APPROVED | 2026-12-02, proje sahibi Master V1.0. Hedef değişikliği açık onaya bağlı. |
| AP03 | Özel veri, sosyal katman ve ticari çıkar | Gizlilik, opsiyonel sosyal ve reklam/sponsor sınırları Master V1.0 §3, §5'te belirlendi. | Veri paraya çevrilmez. Özel ve sosyal veri ayrımı güven ve moderasyon çalışması gerektirir. | P11–P12, R08–R11 | Mali veri satışı ve reklamverene özel veri akışı yasak. Sponsor sıralamayı etkileyemez. Sosyal katılım isteğe bağlı. APPROVED | 2026-12-02, proje sahibi Master V1.0. Yalnızca açık sahip değişikliğiyle. |
| AP04 | Araştırma önceliği ve teslim denetimi | Kapsam ve geliştirme kapısı Master V1.0 §0, §10–15'te doğrudan verildi. | Araştırma ve denetim süresi ayrılır. Sürüm kararından önce üretim yatırımı önlenir. | R01–R12, ROADMAP | Phase 0, private Git hedefi ve açık geliştirme onayı. APPROVED | 2026-12-02, proje sahibi Master V1.0. Faz ilerlemesi kapı koşullarına bağlı. |

Onaylanan seçimlerin ayrıntısı [ürün ilkelerinde](../vision/PRODUCT_PRINCIPLES.md) ve [Master Instructions](../../MASTER_INSTRUCTIONS.md) belgesindedir. AP kayıtları kaynak talimattan devralınmıştır.

## Açık kararlar

### D01 — Öncelikli öğrenci segmenti

- **Problem** — Kimin en sık ve en yoğun karar ihtiyacı var?
- **Alternatifler** — Düzensiz gelirli öğrenci / ailesi destekleyen öğrenci / Erasmus öncelikli
- **Araştırma bulguları ve girdiler** — R01, R02 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md). R01 ilk geçişte S001–S005 ile mali sıkıntı ve yaşam koşulu farklarını kaydetti. Günlük karar sıklığı ve segment üstünlüğü için saha kanıtı açık.
- **Maliyet etkisi** — Katılımcı bulma ve dil/destek yükü değişir.
- **Kullanıcı deneyimi etkisi** — Kısa soru akışındaki öncelik değişir.
- **Risk** — Yanlış segment ve kampüs yanlılığı.
- **İlişkili kararlar** — D02, D03, D13
- **Önerilen yaklaşım** — Düzensiz gelirli yetişkin öğrenciyi ilk araştırma hipotezi olarak sınamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Segment veya ihtiyaç sıklığına dair karşı kanıt.

### D02 — V1 kapsamı ve imza akışı

- **Problem** — Hangi ilk kullanım problemi sürümde çözülecek?
- **Alternatifler** — Sadece kişisel karar / kişisel karar ve sınırlı katalog / ayrıca davet
- **Araştırma bulguları ve girdiler** — R01, R03–R11 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md). R01 S008 ve S012 ile tarihli simülasyon ve öğrenci bütçelemesinde rekabeti belgeledi. İlk karar görevi kıyaslanmadı.
- **Maliyet etkisi** — Katalog ve sosyal kapsam bakım yükünü büyütür.
- **Kullanıcı deneyimi etkisi** — İlk fayda ve boş durum akışları değişir.
- **Risk** — Çekirdek doğrulanmadan kapsam artışı.
- **İlişkili kararlar** — D01, D03–D11, D14
- **Önerilen yaklaşım** — Kişisel harcama etkisini önce ayrı test etmek.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — İlk görev başarısı veya bağlılık yetersiz kalırsa.

### D03 — İlk kullanım ve minimum model

- **Problem** — İlk sonucu güvenilir hesaplamak için hangi veri gerekli?
- **Alternatifler** — Kısa elle giriş / koşullu kısa akış / kapsamlı profil
- **Araştırma bulguları ve girdiler** — R03, R04, R07 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
- **Maliyet etkisi** — Soru bankası ve destek yükü değişir.
- **Kullanıcı deneyimi etkisi** — Tamamlama ve sonuç açıklığı dengelenir.
- **Risk** — Eksik veriyle sahte kesinlik, kayıt terk etme.
- **İlişkili kararlar** — D01, D04, D07
- **Önerilen yaklaşım** — İlk kararı çözecek koşullu veri minimumunu test etmek.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Sık eksik girdi veya yüksek terk.

### D04 — Nakit akışı ve belirsiz gelir

- **Problem** — Belirsiz gelir ve ödeme sırası nasıl modellenir?
- **Alternatifler** — Gelirsiz temel görünüm + senaryo / tarih aralığı / muhafazakâr tek tahmin
- **Araştırma bulguları ve girdiler** — R03, R04 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
- **Maliyet etkisi** — Hesap ve doğrulama karmaşıklığı değişir.
- **Kullanıcı deneyimi etkisi** — İhtiyat ve anlaşılabilirlik etkilenir.
- **Risk** — Şişirilmiş kullanılabilir bakiye veya çift sayım.
- **İlişkili kararlar** — D05, D14
- **Önerilen yaklaşım** — Gerçek bakiye ile koşullu gelir senaryosu ayrımını test etmek.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Gecikme veya aynı gün vade testleri hata verirse.

### D05 — Karar motoru ve tercih düzeni

- **Problem** — Uygulanabilir planlar nasıl bulunur ve sıralanır?
- **Alternatifler** — Kurallar / ağırlıklı sıralama / kısıtlı optimizasyon
- **Araştırma bulguları ve girdiler** — R02, R04, R05 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
- **Maliyet etkisi** — Test ve teknik bakım maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Açıklama yükü ve seçenek kalitesi etkilenir.
- **Risk** — Temel ihtiyaç ihlali veya opak skor.
- **İlişkili kararlar** — D04, D08, D11
- **Önerilen yaklaşım** — Küçük ve açıklanabilir kural kümesini referans kabul ederek kıyaslamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Kabul edilen kısıtları kapsayamama veya performans açığı.

### D06 — Yerel fiyat ağının kapsamı

- **Problem** — Hangi gözlemler işlenip yayınlanabilir?
- **Alternatifler** — Yalnız resmî kaynak / lisanslı ortak / izinli topluluk katkısı
- **Araştırma bulguları ve girdiler** — R06, R10 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
- **Maliyet etkisi** — Doğrulama, lisans ve tazeleme maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Katalog erişimi ve fiyat güveni etkilenir.
- **Risk** — Hak ihlali, veri eskimesi, mükerrer fiyat.
- **İlişkili kararlar** — D09, D10, D13
- **Önerilen yaklaşım** — Test pazarı için küçük izinli kaynak örneği hazırlamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Lisans, tazelik veya katkı kalitesi değişirse.

### D07 — Yerel saklama ve hesap

- **Problem** — Kişisel verinin güvenliği, kurtarma ve erişim nasıl dengelenir?
- **Alternatifler** — Yerel hesap gerektirmeyen / isteğe bağlı şifreli yedek / senkron hesap
- **Araştırma bulguları ve girdiler** — R03, R10, R11 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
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
- **Araştırma bulguları ve girdiler** — R02, R05, R08, R10 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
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
- **Araştırma bulguları ve girdiler** — R06, R08, R10 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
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
- **Araştırma bulguları ve girdiler** — R06, R08, R10, R11 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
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
- **Araştırma bulguları ve girdiler** — R01, R09, R10, R11 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md). R01 S007 öğrenciye bir yıllık teklif belgeliyor. Yerel ödeme isteği, fiyat esnekliği ve kurum alım davranışı açık.
- **Maliyet etkisi** — Mağaza, operasyon ve destek payı değişir.
- **Kullanıcı deneyimi etkisi** — Ücretsiz kapsam ve güven algısı etkilenir.
- **Risk** — Ödeme zayıf, sponsor etkisi, kişisel veri riski.
- **İlişkili kararlar** — D02, D05, D06, D10, D12
- **Önerilen yaklaşım** — Ödeme isteğini ve ticari ayrımı önce kanıtlamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Düşük kullanım, katkı marjı veya güven kaybı.

### D12 — Teknik mimari ve servisler

- **Problem** — Boşta düşük gider ve çevrimdışı kalite hangi yolla sağlanır?
- **Alternatifler** — Yerel tek uygulama / opsiyonel sync / modüler arka uç
- **Araştırma bulguları ve girdiler** — R04, R06, R10, R11 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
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
- **Alternatifler** — Türkiye / Almanya / çok pazarlı küçük pilot / başka aday
- **Araştırma bulguları ve girdiler** — R01, R06, R09, R10, R12 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md). R01 ülke kanıtı ölçü ve yıl bakımından heterojen. Türkiye ve Almanya pilot erişimi ayrıca doğrulanacak.
- **Maliyet etkisi** — Yerelleştirme ve saha maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Dil, fiyat kapsamı ve erişim etkilenir.
- **Risk** — Yetersiz saha erişimi veya mevzuat engeli.
- **İlişkili kararlar** — D01, D06, D09–D11
- **Önerilen yaklaşım** — Türkiye erişimini doğrulayıp Almanya örneğiyle kıyaslamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Katılımcı, dil veya dağıtım varsayımları çürütülürse.

### D14 — Çoklu para ve takvim

- **Problem** — Çoklu para senaryosunda kapsam ve hesap kuralları ne?
- **Alternatifler** — Tek ana para + ayrı defter / tarihli dönüşüm senaryosu / otomatik kur entegrasyonu
- **Araştırma bulguları ve girdiler** — R03, R04, R10, R11 üzerinden derlenecek. [Araştırma dizini](../research/RESEARCH_INDEX.md).
- **Maliyet etkisi** — Kur kaynağı ve hesap testi maliyeti değişir.
- **Kullanıcı deneyimi etkisi** — Erasmus ve para değiştirme akışı etkilenir.
- **Risk** — Eski kur veya örtük birleştirme.
- **İlişkili kararlar** — D04, D12
- **Önerilen yaklaşım** — Ayrı para ve tarihli kur seçeneklerini senaryolarla kıyaslamak.
- **Durum** — RESEARCH_REQUIRED
- **Onay tarihi** — Açık
- **Yeniden değerlendirme** — Pilot kullanımda çoklu para ihtiyacı veya kur hakkı değişirse.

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
