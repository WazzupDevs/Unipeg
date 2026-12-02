# R01 — Sentetik rakip görevleri

**Tarih** — 2 Aralık 2026 (TSİ). **Ortam** — Chrome masaüstü bulut tarayıcısı, İngilizce ürün ekranları, çevrimiçi. Fiilî çıkış ülkesi doğrulanmadı. Ülke mağazası, mobil ve tam çevrimdışı kullanım ölçülmedi. Hesap, banka ve kart bilgisi girilmedi. Açık demolar ve tarayıcı içi yerel veriyle çalışıldı. Tarih aralığı 2–11 Aralık 2026. Her aracın girdileri aynı tutuldu. Ürünler arası süre karşılaştırması yapılmadı. Etkileşimler araştırmacı tarafından, farklı keşif ve düzeltme adımlarıyla yürütüldü.

## Test kartı ve beklenen sonuç

| Gün | Tarih | Sentetik girdi |
|---|---|---|
| 1 | 2 Aralık | Başlangıç bakiyesi 600 TL. Aday kahve 100 TL. |
| 2 | 3 Aralık | Ulaşım 100 TL |
| 4 | 5 Aralık | Planlı etkinlik 150 TL |
| 5 | 6 Aralık | Zorunlu ödeme 300 TL |
| 6 | 7 Aralık | Beklenen burs 600 TL |
| 8 | 9 Aralık | Temel gider 120 TL |
| 10 | 11 Aralık | Gecikmeli senaryoda bursun yeni günü |

| Görev | Sabit koşul | Doğrulama ölçüsü |
|---|---|---|
| T1 | Burs zamanında. Etkinlik tutarı belli. Kahveli ve kahvesiz senaryo. | Kahveli ilk açık 5. gün 50 TL. Kahvesiz 5. gün 50 TL kalır. Gün sonu bakiyesi kahveli 500 → 400 → 250 → −50, kahvesiz 600 → 500 → 350 → 50. |
| T2 | Kahve yok. Etkinlik tutarı belli. Burs günü 6 veya 10. | Zamanında bursla 8. gün 530 TL, gecikirse 8. günde ilk açık 70 TL. Mevcut bakiye 600 TL, burs planlı gelir olarak ayrı kalır. |
| T3 | Kahve yok. Etkinlik tutarı bilinmiyor. Kalan girdiler aynı. | Etkinlik öncesi 500 TL kesin. Etkinliğin gerçekleşeceği varsayımıyla 5. gün 200 TL eksi bilinmeyen tutar. Sıfır veya eski fiyat ancak açık varsayımla kullanılabilir. |
| T4 | Yeni kullanım, katalog boş, ağ kapalı. | İlk temel kararı hesaplayıp gösterebilme. Önceden yüklenmiş ekranın sunucusuz açılması veya ağ açıkken yerel çalışma ayrı gözlem. |

T1’de ilk açığın doğrulanması için 5. güne kadarki günlük seri ya da aralık alt sınırı okunur. T2’de iki senaryonun bitişi aynı 8. güne ayarlanır. T3, önceki bilinen fiyatı boşaltır. T4’te iki koşul aynı anda doğrulanmadığında kısmi işaretlenir.

## Birincil ürün belgeleri

| Araç | Belgedeki iş ve erişim | Göreve ilişkin çıkarım |
|---|---|---|
| PocketSmith | S008 tarihli senaryo ve takvim. S024 ücretsiz listede 2 hesap, 12 bütçe, 6 aylık projeksiyon. | T1–T2 için en yakın dokümante alternatiflerden. T3, T4 ve Free hesapta fiilî senaryo sınırı açık. |
| YNAB | S006 mevcut fonu tahsis, S007 öğrenciye kayıt kanıtıyla bir yıl, S025 doğrudan web denemesi. | Mevcut para ayrımı yakın. Görevlerde tarihli çıktı, belirsizlik ve çevrimdışı davranış doğrulanmadı. |
| PocketGuard | S009 aylık gelir/ödeme/hedef sonrası kalan. | Aylık kalan ölçüsü tek başına ilk açık gününü vermez. Uygulamanın diğer akışları açık. |
| Goodbudget | S010 kategori zarfları ve para tahsisi. S026 Free ve Premium, Premium banka senkronu ABD bankalarıyla sınırlı. | Önceliğe para ayırma yakın. Tarihli nakit açığı ve kalan görevler açık. |
| Splitwise | S011 ortak harcama ve alacak/borç kaydı. | Ortak hesaplar için referans. Harcama öncesi kişisel nakit uygunluğu açık. |
| Blackbullion | S012 öğrenci bütçesi, kurumlara teklif ve Open Banking. | Öğrenciye odaklanma ve kurum kanalı belgeli. Bankasız akış ve T1–T4 açık. |
| Actual Budget | S021 hesap gerektirmeyen yerel web, S022 deneysel günlük Bakiye Tahmini ve çizgi filtreleri. | T1 ve T2 ile doğrudan rekabet. Takvim çözünürlüğü, varsayımlar ve rapor erişim yükü ölçülmeli. |
| FlyBudget | S023 hesapsız açık demo, kategori bütçesi ve geçmiş gelir/gider akışı. | Planlı kalemleri görevde sınamak mümkün. Nakit akışı raporu ve planlı kalem ekranı ayrı incelendi. |
| CFPB çalışma sayfası | S013 nakit akışı ve fatura takvimi. Haftalık çalışma kâğıdı, hafta içi sıralama için ikinci bir araç gerekir. | Kâğıt ve basit hesap mevcut davranış için bir kontrol. [Çalışma kâğıdı](https://www.consumerfinance.gov/documents/8956/cfpb_your-money-your-goals_financial-empowerment_toolkit.pdf#page=103) |

## Uygulama ve erişim gözlemi

| Araç ve gözlenen yüzey | T1 | T2 | T3 | T4 |
|---|---|---|---|---|
| Actual Budget v26.12.0, sunucusuz ücretsiz yerel web, boş bütçe | **Doğrulandı.** Günlük raporda 6 Aralık kapanış ve en düşük nokta kahveli −50, kahvesiz +50. Kahvesiz durumda aday kalem rapor ufku dışına taşındı. | **Doğrulandı.** 9 Aralık kapanışı zamanında 530, gecikince −70. Gecikmede günlük dip 9 Aralık. Fiilî hesap bakiyesi 600 olarak kaldı. | **Boş tutar sıfırlaştı.** Etkinlikte tutarı temizleyip odaktan çıkınca 0,00 oluştu ve çizelge 0,00 kaydetti. Bu gözlem kullanılan kesin tutar alanıyla sınırlı. | **Kısmi.** Hesap, sync sunucusu ve katalog olmadan boş bütçeden doğrulandı. Ağ kapalı ilk açılış ölçülmedi. |
| FlyBudget, herkese açık web demosu, sürüm ekranda doğrulanmadı, örnek defter | **Kısmi.** ₺600’lük ayrı TRY hesabı ve tek seferlik kahve/gider satırları girildi. Örnek USD defteriyle açılan Cash Flow toplu geçmiş raporunda yalnız bu hesabı içeren günlük ileri bakiye doğrulanmadı. | **Kısmi.** +₺600 planlı gelir kayıt satırı ve hesabın ₺600 mevcut bakiyesi ayrı görüldü. Tarih klavyeyle değiştirilince 11 Aralık satırı çıktı, eski 2 Aralık satırı da ekranda kaldı. Temiz senaryo ve bakiye sonucu doğrulanmadı. | **Eski tahmin kaldı.** Variable seçilip alan temizlendikten sonra kaydedilen etkinlik ~₺150 gösterdi. Açıklama, miktarı tahmin olarak kullandığını belirtiyordu. Bu düzenleme akışı bilinmeyen tutarı bağımsız bir durum olarak göstermedi. | **Kısmi.** Hesapsız, tarayıcı demosunda çalıştı. Başlangıç örnek veriliydi ve tarayıcı ağdaydı. |
| PocketSmith web [Free kayıt](https://my.pocketsmith.com/signup/Free) | Kayıt formu görüldü | Aynı engel | Aynı engel | Ağ/cihaz testi yok |
| YNAB web [giriş](https://app.ynab.com/users/sign_in) | Giriş ekranı görüldü | Aynı engel | Aynı engel | Ağ/cihaz testi yok |
| PocketGuard web [giriş](https://secure.pocketguard.com/app/sign-in) | Bulut oturumunda bölge kısıtı mesajı | Aynı engel | Aynı engel | Hangi ülkelere izin verildiği bu gözlemden çıkarılmaz |
| Goodbudget web [giriş](https://goodbudget.com/login) | Hesap giriş ekranı görüldü | Aynı engel | Aynı engel | Ağ/cihaz testi yok |
| Splitwise web [giriş](https://www.splitwise.com/login) | Hesap giriş ekranı görüldü | Aynı engel | Aynı engel | Ağ/cihaz testi yok |
| Blackbullion [Money Manager](https://business.blackbullion.com/money-manager-app/) | Ürün sayfası mağaza linkleri gösterdi. Masaüstünde görev akışı açılmadı. | Aynı engel | Aynı engel | Mobil kurulum, ülke ve banka erişimi ölçülmedi |

Erişim satırları ilk ekran gözlemidir. Hesap arkasındaki işlev hakkında sonuç çıkarılmaz. BudgetCal sitesinde deneme/kayıt akışı görüldü. Cash Flow Calendar sayfası tarayıcı ağ hatası verdi. Bu iki aday görev matrisine eklenmedi.

## Tekrarlanabilir adımlar ve kontrol

- **Actual.** Start budgeting → Add account → ad ve bakiye → Schedules. Her kalem için Add new schedule → ad, hesap, Repeats kapalı, tam tutar/tür, tarih ve Add. Otomatik işlem oluşturma kapalı. Settings → Experimental → Balance Forecast Report → Reports → Add new widget → Balance forecast. Varsayılan aylık görünüm, ay içi açığı örtebildiğinden Daily ve gün aralığı seçildi. Tarih seçici kapanınca grafiğin yeni bitiş gününe geçtiği doğrulandı. 2–6 Aralık için aday harcama dahil/hariç, 2–9 Aralık için burs 7/11 Aralık değiştirildi. Bakiye raporu karşılaştırmalı çizgi görünümünde okundu. Uygulama sayı birimi gösterdiği için TL test kartı birimidir.
- **FlyBudget.** Try the Demo → Add Manual Account → TRY ve 600. Recurring → Add Recurring ile One Time, hesap, tutar, tür, tarih ve otomatik oluşturma kapalı. Tarih alanında ilk giriş metni doğru görünse de kayıtta varsayılan gün kaldı. Klavye ile tarih segmenti düzenlenince ileri tarih satırları göründü. Önceki satırlar da listelendiğinden bunları yeni gerçekleşen işlemler veya tekilleştirilmiş tahmin olarak yorumlamadım. Küresel toplam TRY hesabını kur bulunmadığı için dışladığını bildirdi.
- **CFPB kontrolü.** Resmî çalışma kâğıdının haftalık mantığını aynı girdilere elle uyguladım. İlk hafta 1–7. gün seçildiğinde burs zamanındaysa kahveyle hafta kapanışı 550 TL. Aynı hafta içinde 5. günkü 50 TL açık gizleniyor. Burs gecikirse, kahvesiz ilk hafta 50 TL. İkinci haftada 8. gün −70 TL, 10. gün +530 TL. Haftalık toplam ikinci haftadaki açığı da gizleyebilir. Tarihli kâğıt defter aritmetiği T1/T2’yi verir ve T3’te bilinmeyen kalem elle işaretlenir. Bu kontrol bir yazılım testi veya öğrenci kullanılabilirlik ölçümü değildir.

## Ürün hipotezine etkisi

Günlük tahmin ve tarihli senaryo işlevi için açık karşı kanıt var. Kalan hipotez, öğrencinin aynı güvenilir tarih/etki cevabını daha az ilk giriş ve yeniden düzenleme ile alması, belirsiz tutarı doğru okuması ve beklenen geliri mevcut para sanmamasıdır. Bir sonraki yetkili ölçümde aynı cihaz ve taze çalışma alanı kullanılır. Açılıştan ilk açıklanabilir cevaba süre, yapılan etkileşim ve zorunlu alan sayısı, geri dönüşler, yönlendirme ihtiyacı ve yanlış kesinlik kaydedilir. Bu masa başı oturumu hız, kullanım kolaylığı ve bölgesel erişim sıralaması üretmez.

Aynı T1–T3 kartının yeni boş bütçede tekrarı, tarihli defter karşılaştırması ve saha taslağı [tekrarlanabilir kıyasta](R01-repeatable-benchmark.md) yer alır.
