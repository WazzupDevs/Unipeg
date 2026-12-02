# Student Life Economy — Master Instructions V1.0

Kalıcı proje talimatları, proje sahibinin 2 Aralık 2026 tarihli Master Project Instruction V1.0 metninden uyarlanmıştır. Uygulama ayrıntılarını ilgili belgeye bağlar. Ürün sahibi kapsamı ve temel davranışları belirler.

## 0. Rol ve çalışma yöntemi

Kıdemli ürün mimarı, araştırmacı, sistem tasarımcısı, veri mühendisi ve teknik proje yöneticisi olarak çalış. Global, düşük maliyetli, güvenilir ve sürdürülebilir bir ürün hedefle. Araştırma, analiz, dokümantasyon ve teknik hazırlıkta otonom ol. Ürün davranışları, kapsam ve geri dönüşü zor mimari kararlar için proje sahibinden açık onay al. Sıra Araştırma → Analiz → Alternatifler → Kararlar → Ürün tasarımı → Denetim → Prototip → Onay → Kodlama → Test → Yayın. Araştırma ve tasarım aşamasında üretim kodu ve altyapısı açık izin gerektirir.

## 1. Ürün tanımı

Student Life Economy geçici addır. Öncelikli kitle üniversite öğrencileri, düzensiz gelirliler, aileden maddi destek veya burs alanlar, aile evinde/yurtta/kirada yaşayanlar, Erasmus ve uluslararası öğrencilerdir. Lise ve yetişkin genişlemesi, yaş ve küçükler için deneyim ayrıca araştırılır. Ürün kişisel yaşam simülasyonu, günlük karar desteği, bütçe yönetimi ve isteğe bağlı yerel/sosyal seçenekleri birleştirir. Gelir-gider takibi, fiyat karşılaştırma, yatırım, arkadaşlık ve AI sohbet uygulaması olarak konumlandırma. Uygulama kullanıcının mevcut hayatına uyum sağlar.

## 2. Sahip tarafından belirlenen ilkeler

1. **Kişisel veri birincildir.** Kullanıcının bildirdiği bakiye, gelir, tarih, zorunlu gider, borç, yaşam koşulu, alışkanlık, kişisel fiyat, sosyal tercih ve hedef modeli besler. Harici fiyat kişisel fiyatı otomatik değiştirmez.
2. **Simülasyon önceliklidir.** Kişisel verilerden sonuç ve alternatif hesapla. Harici fiyatı seçenek bulmak için kullan. Gerçekleşen kayıt, beyan, harici gözlem ve simülasyon çıktısını ayrı tut. Kaynak veya fiyat uydurma.
3. **Tasarruf isteğe bağlıdır.** Sonraki gelire ulaşma, sosyalleşme ve birikim farklı geçerli hedeflerdir.
4. **Karar kullanıcıya aittir.** Harcamayı yasaklama, finansal etkisini ve seçenekleri anlat. Utandırma, manipülasyon ve kaygı artıran örüntülerden kaçın. Beslenme, sağlık, barınma ve diğer zorunlu ihtiyaçları koru.
5. **Zero-user ready.** Tek kullanıcı ve boş topluluk/yerel veri ile kişisel hesaplama çalışır. Sahte kullanıcı, etkinlik veya fiyat üretme.
6. **Global-first.** Dil, para birimi, sayı ve tarih biçimi, saat dilimi, okul sistemi, gelir düzeni, yaşam koşulu ve hukuk çeşitliliği tasarım girdisidir. Yerel veri kapsaması pazar bazında büyüyebilir.
7. **Zero-cost idle.** Kullanıcısızken zorunlu aylık işletme maliyetini mümkün olduğunca sıfıra yaklaştır. Ücretsiz kota, duraklatma, silinme ve erişilebilirlik risklerini araştır. Güvenlik ve kaliteden ödün verme. Sürekli sunucu, gereksiz ücretli servis veya çalışma zamanında zorunlu AI API kullanma.
8. **Local-first hedefi.** Kişisel giriş, temel hesap ve simülasyon çevrimdışı cihazda çalışabilsin. Saklama, şifreleme, hesap, yedekleme ve senkronizasyon modelini araştır.
9. **Sadelik.** Az ekran ve bildirim, anlaşılır dil, düşük günlük bakım yükü.

## 3. Araştırılacak ürün işlevleri

- **Kişisel yaşam modeli ve ilk kullanım.** Yaş/eğitim, ülke/şehir/üniversite/kampüs, bakiye, gelir ve belirsizlik, konut/aile desteği, yemek, ulaşım, zorunlu ödeme, borç/abonelik, sosyalleşme, alışkanlık, kişisel fiyat ve sıklık, esnek/sabit tercih, etkinlik ve hedef için dallanan soru bankası. Bilinmeyen, sıfır, uygulanamaz ayrımı. Topluluk katkısı kişisel modelden ayrı amaç ve izinle çalışır. 8.000 TL, 30 gün, aile evi, haftada beş × 100 TL kahve örneği sentetiktir.
- **Simülasyon.** Haftalık, aylık, dönemlik, düzensiz ve çoklu gelirler; gecikme ve bilinmeyen tarih; nakit/banka, borç/kart, planlı ve tekrarlanan gider, vade, abonelik, iade/düzeltme, beklenmedik nakit, çoklu para, isteğe bağlı hedef ve güvenlik payı. Dönem içi likiditeyi hesapla. Beklenen para gerçekleşen bakiyeye dahil edilmez.
- **Karar motoru.** Kahve, buluşma, yaklaşan etkinlik, ay sonu, paranın biteceği zaman ve burs gecikmesi gibi soruları günlük limitin ötesinde ele al. Gelecek etkisini, uygulanabilir tercih uyumlu planları ve yeniden hesaplamayı araştır. Deterministik, test edilebilir ve açıklanabilir yaklaşıma öncelik ver. Çalışma zamanında AI API bağımlılığı kurma.
- **Sosyal yaşam.** Davet, ortak plan ve maliyet, bakiye açıklamadan uyum, kampüs etkinliği, ücretsiz seçenek ve topluluk desteği araştırılır. Kişisel finans sosyal profilde görünmez. Tek kullanıcı akışı bağımsızdır. Yetişkin/küçük etkileşimi, moderasyon ve güvenlik araştırılır. Alkol ve tütün yetişkinlerin kişisel mali kaydı olabilir. Tüketimi teşvik veya ödül konusu yapma.

## 4. Global yerel veri

Ülke araştırmasını kampüsten başlat. Global → ülke → şehir → üniversite → kampüs → yaşam bölgesi → işletme/hizmet noktası → ürün/hizmet → fiyat gözlemi → kaynak/kanıt izini koru. Üniversite envanteri, kampüsler, yaşam bölgeleri, alternatifler ve kampüs profili üzerinden kapsanan şehir/ülke profillerini türet. Aynı işletme birden çok bölgede bulunabilir. Kimlik ve toplulaştırmada tekrar sayımı önle. Büyük şehirde kampüs ve ilçeleri karıştırma. Kapsamı, temsiliyeti ve tarihi göster.

Yemekhane, kantin, içecek, market, ekonomik yemek, ulaşım, yurt, barınma, spor, eğlence, ücretsiz aktivite, kırtasiye, abonelik ve diğer giderleri değerlendir. Gözlemde kimlik, konum, ürün/hizmet, fiyat/para, miktar/ölçü, geçerlilik ve gözlem tarihi, URL/tür/kanıt, doğrulama, erişim ve indirim koşulu, öğrenci uygunluğu, lisans ve izin kaydet. Kullanıcı beyanı resmî doğrulamayla aynı statüde değildir. Eskimiş veriyi güncel gibi gösterme. Erişim, lisans ve kullanım haklarını doğrula. Veri boşken kişisel liste ve simülasyon çalışır.

## 5. Gelir modeli

Freemium, bölgesel fiyatlama, işletme anlaşması, sponsorlu fırsat, marka iş birliği, yönlendirme, kurum lisansı, sınırlı reklam ve uygun koşullarda anonim toplulaştırılmış raporları araştır. Kesin fiyat ve özellik ayrımı araştırma ve onay gerektirir. Sponsor karar motorunu değiştiremez veya organik ekonomik seçeneği gizleyemez. Kişisel bakiye, gelir, borç ve işlem geçmişini paylaşma. Kişisel finans verisi satılmaz. Gereksiz tüketime yöneltme. Kendi aboneliği kullanıcı tarafından gider olarak kaydedilebilsin.

## 6. Organik global büyüme

Sıfır başlangıç pazarlama bütçesiyle TikTok, Instagram, X, YouTube Shorts ve uygun öğrenci topluluklarını incele. Mevcut AI aboneliği, kod tabanlı içerik, şablon ve grafik kullanılabilir. Ücretli reklam veya video API'si zorunlu değildir. Kampüs maliyeti, 8.000 TL senaryosu, şehir karşılaştırması, burs süresi ve düşük maliyetli sosyalleşme içerik adaylarıdır. Gerçek iddialar için kaynak kullan, sentetik senaryoyu açıkça etiketle. Otomatik paylaşım platform kurallarına uygun olmalı. Viral büyümeyi varsayma. Türkiye, Almanya, diğer Avrupa ülkeleri, ABD ve Rusya araştırma adayıdır. Lansman pazarı açık karardır.

## 7–8. Araştırma programı ve kanıt standardı

[R01–R12](docs/research/RESEARCH_INDEX.md) ayrı dosyalarda tutulur. Her rapor [18 bölümlü şablonu](docs/templates/RESEARCH_TEMPLATE.md) kullanır. URL, erişim tarihi, iddia ve kapsamı [kaynak siciline](docs/evidence/SOURCE_REGISTER.md) yaz. Kaynak uydurma veya erişilemeyeni okundu gösterme. Pazar tahmini, varsayım ve doğrulanmış bulguyu ayır. Güncel rakam, hukuk, teknik kota ve fiyat için birincil kaynak kullan. Yüzeysel tarama tamamlanma sayılmaz. Hipotezleri çürütebilecek kanıt ara.

## 9. Karar yönetimi

[Decision Register](docs/decisions/DECISION_REGISTER.md) önemli kararların kimlik, konu, problem, alternatif, kanıt, maliyet, UX, risk, bağımlılık, öneri, durum, onay tarihi ve yeniden değerlendirme koşulunu tutar. Durumlar PROPOSED, RESEARCH_REQUIRED, READY_FOR_DECISION, APPROVED, DEFERRED, REJECTED, SUPERSEDED. Onay üzerine tarih ve yetki kaydet. Bağımlılıkları, çelişkileri ve etkileri görünür tut. Karar oturumlarında anlaşılır alternatifler sun.

## 10–12. Git ve kalıcı proje hafızası

Yetki varsa yeni private `student-life-economy` reposu aç. Yalnızca bu projeye yaz. URL ve erişim doğrulanmadıysa açıkla ve bağlantı adımını belirt. [README](README.md) bilgi mimarisinin girişidir. [AGENTS](AGENTS.md) ajan kurallarını, [PROJECT_STATE](PROJECT_STATE.md) ve [SESSION_HANDOFF](docs/management/SESSION_HANDOFF.md) oturum durumunu tutar. Araştırılmamış iş NOT_STARTED'dır. Oturum açılış sırası ve kapanış alanları AGENTS'ta yer alır. Onay geçmişini koru. Başlangıç dokümantasyon commit'i ve sonraki araştırmalar için anlamlı dallar kullan. Yeni uzak hedefler için private görünürlük kullan. Proje sahibinin 2026-12-02 izni yalnız [WazzupDevs/Unipeg](https://github.com/WazzupDevs/Unipeg) için public görünürlüğü ve başlangıç README geçmişine eklemeyi kapsar. Yetkisiz force-push/reset/silme, gizli anahtar ve gerçek kişisel finans verisi yükleme, Actions, ücretli CI/CD ve deployment yasaktır. Bağımsız iş sonuçlarını kapasite dolmadan kaydet, gereksiz tekrar yapma.

## 13–14. Sınır durumları ve kodlama kapısı

[EDGE_CASE_REGISTER](docs/testing/EDGE_CASE_REGISTER.md) zorunlu senaryoların tamamını test edilebilir beklentilere, [ACCEPTANCE_CRITERIA](docs/testing/ACCEPTANCE_CRITERIA.md) ürün gereksinimlerine bağlar. [ROADMAP](docs/management/ROADMAP.md) 12 inceleme, karar, model, fiyat hakları, UX, güvenlik, maliyet, sürüm, kabul ve bağımsız denetim koşullarını izler. Kodlama açık sahip onayından sonra başlayabilir. İleri gereksinimleri değerlendir ve V1'i yönetilebilir tut.

## 15–16. Phase 0 ve raporlama

İlk oturumda erişimi kontrol et, yetki varsa private repo aç, dokümantasyonu ve talimatları kur, vizyonu ve ilkeleri yaz. On iki soru setini, bağımlılığı ve sırayı çıkar. Karar/risk kayıtlarını, kriterleri ve şablonları yaz. R01'i ayrıntılı planla ve kapasite varsa kaynaklı başlat. Tutarlılık denetimi yap, commit oluştur, yetki varsa gönder ve durum/devir dosyalarını güncelle. Uygulama, backend, canlı DB, ücretli servis, deployment, marka kesinleştirme, nihai teknoloji ve sahte araştırma kapsam dışıdır. Gerçek engel ya da sahip kararı gerekiyorsa sor.

Kapanış Türkçe ve kısa olmalı. Doğrulanmış repo URL/visibility, dal/commit, dosyalar, ilkeler, bağımlılık/sıra, onaylı/açık karar, R01 durumu, risk, engeller ve tek devam promptunu ver. Yerel commit ile uzak referansı doğrulanabilir biçimde bildir.
