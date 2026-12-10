# UniPeg V1 aday arayüzü ve dil desteği

**Tarih** — 4 Aralık 2026. Ekran önceliği onaylı. Arayüz yapısı, ilk diller ve V1 kapsamı tasarım adayı.

## Ekranlar

| Yüzey | Öğrenci ne görür ve yapar? | Boş veya belirsiz durum |
|---|---|---|
| İlk kullanım | Kullanılabilir bakiye ve birimi, sonraki olası gelir, yaklaşan ödemeler. Kart, birikim ve ek senaryo ilgili olduğunda açılır. | Bilinmeyen tutar açık etiketle görünür. Kampüs seçimini atlayıp kişisel hesaba geçebilir. |
| Bugün | İlk kartta kapsamıyla birlikte harcama payı. Ardından ilk açık/temel ödeme, aday gider simülasyonu ve seçilen birikim hedefi. | 0 pay ve zaten açık ayrı. Veri eksikse eksik kaleme götüren eylem. Ağ yokken girilen kişisel defter açılır. |
| Plan | Aynı takvimde yaklaşan gelir/gider ve ilk açık. Ay, okul dönemi ve 12 ay seçimleri. Günlük/aylık görünümden ilgili ödeme detayına inilir. | Öğrenci kendi okul dönemi başlangıç/bitişini kurar. Bilinmeyen tekrar ayrı, biten burs yeniden üretilmez. |
| Ekle veya düzenle | Gelir, gider, borç/ödeme veya birikim. Planlanan ve gerçekleşen hareket; tek vade veya sonraki oluşumları düzeltme. | Yanlış ya da eksik tarih ve para biriminde açıklama; eski veri silinmeden erişilebilir düzeltme. |
| Kampüs ve ayarlar | İsteğe bağlı üniversite/kampüs, dil, defter para birimi, veri ve kurtarma tercihleri. Kampüs seçilmişse kaynaklı seçenekler. | Üniversite listede yok, uzaktan öğrenim veya kapsama boş. Serbest arama, atlama ya da kişisel gider ile devam. |

### İlk ekran örneği

> **Bugün açık vermeden 50 TL harcayabilirsin**
>
> 5. günkü zorunlu ödeme dahil. Beklenen burs henüz bakiyende yok.
>
> **Bir harcama dene** · **Planı aç**

| Kullanıcının seçimi | Alt kartta görünecek sonuç |
|---|---|
| Birikim | “Bugün 30 TL ayırırsan 20 TL harcama payın kalır.” Aynı ödeme dönemi. |
| 100 TL aday gider | “Bu harcamayla 5. günkü ödemede 50 TL eksik kalır.” Sonraki dönem ayrıca seçilebilir. |
| Aday gider olmadan da açık | “8. gün 70 TL eksik. Giderlerini gözden geçir.” Kullanıcı esnek kalemi seçebilir ve kalan farkı görür. |
| Bir kalemin bedeli bilinmiyor | “Bugünkü payı netleştirmek için etkinlik tutarı eksik.” Güvenle gösterilebilen önceki bakiye ve koşul görünür. |

Sonuç ve birincil eylem ekran okuyucunun okuma sırasında önde. Durum metni renk kapalıyken ayırt edilebilir. İlk sonuç, tarih ve varsayım dar ekranda ve büyütülmüş yazıda birlikte görünür. “Öde” eylemi bu simülasyonda yer almaz.

## Üniversite ve kampüs

| Aday | Başlangıç kapsamı | Pilot öncesi kontrol |
|---|---|---|
| Sakarya Üniversitesi · Esentepe | Türkçe akış, kaynaklı yemek/ulaşım bağlamı. Yerel fiyat eksikse kişisel tutar. | D13 adaylığı, güncellik, erişim ve içerik hakları. |
| Goethe Üniversitesi Frankfurt · Campus Westend | Almanca ve İngilizce akış adayı, dönem katkısı ve yemek/ulaşım kaynak biçimi. | Yerel dil kontrolü, hak, kampüs desteği ve davet kanalı. |
| Diğer üniversite veya üniversite belirtilmedi | Üniversite verisi boşken kişisel hesap ve dönem tarihleri çalışır. | Boş liste, benzer isim, ana kampüs/şube ve kampüs değişimi testi. |

Hiyerarşi ülke → şehir → üniversite → kampüs → yaşam bölgesi. Kimlikler sabit, görünen adlara dilde takma ad ve yerel yazım eklenebilir. Frankfurt adıyla Goethe Universität veya Westend araması aynı aday kampüse ulaşabilmeli. Yeni kampüs seçimi geçmiş harcamayı değiştirmez. Kullanıcı hesabı ve resmî üniversite desteği ayrı konular. Başlangıç kampüsleri araştırma adayları, D13 açık. [Ülke dizini](../data/COUNTRY_RESEARCH_INDEX.md)

[İlk beta bütçe kuralları](BETA_BALANCE_RULES.md), söz konusu risk, sıfır pay, burs eşleştirme ve para birimi için Türkçe, İngilizce ve Almanca metin adaylarını içerir.

## Dil, para ve takvim

Türkçe, İngilizce ve Almanca tasarım seti. Türkçe pilot adayı, İngilizce ortak alternatif, Almanca Frankfurt senaryosu. İlk betada hangi dillerin dağıtılacağı D13 ve çeviri kontrolüne bağlı.

| Bağlam | Türkçe | English | Deutsch |
|---|---|---|---|
| Bugünkü pay | Bugün 50 TL’ye kadar harcayabilirsin | You can spend up to TRY 50 today | Heute kannst du bis zu 50 TRY ausgeben |
| Deneme eylemi | Bir harcama dene | Try an expense | Eine Ausgabe testen |
| İlk açık | 5. gün 50 TL eksik | You’ll be TRY 50 short on day 5 | Am 5. Tag fehlen dir 50 TRY |
| Belirsizlik | Beklenen gelir henüz bakiyende yok | Expected income isn’t in your balance yet | Das erwartete Einkommen ist noch nicht in deinem Guthaben |
| Plan | Okul dönemi | Academic term | Studiensemester |

- Finans metinleri tam cümle ve değişken alanla hazırlanır. Para ve tarih cümle birleştirmesi veya dil seçimine bağlı kur dönüşümü gerektirmez. Örnek tablo TRY cinsinden tek defterdir. Dil ve tarih gösterimi seçilen yerel biçimden gelir. Para birimi, finansal tutar ve gün hesabı defterden gelir. Unicode CLDR sayı ve para biçimine referans sağlar (S063).
- Virgül/nokta ayracını diliyle birlikte test et. Belirsiz girişte ondalık yorumunu giriş önizlemesinde doğrulat. Türkçe'deki İ/ı, Almanca birleşik sözcükler, dar ekranda tarih satırı, para birimi simgesi ve açıklamalar kontrol edilir.
- Aynı defterde dil değiştirmek birimi, işlem kimliğini, vadesini veya açığı değiştiremez. Dönem tarihi kampüsten önerilse bile kullanıcı doğrular. Yaz saati ve saat dilimi aynı gün sırasını örtük değiştirmek için kullanılmaz.
- Eksik dilde tutarlı dil geri dönüşü ve dil adı görünür. Çevrimdışı dil değişimi için seçilen dil paketi yerelde bulunur. Ekran okuyucuda doğru dil, 200% metin büyütme ve web referansı olarak 320 CSS pikselde akış kontrol edilir (S032, S064). Gerçek Android/iOS erişilebilirlik ölçümü ayrı.
- Beta için üç dilde aynı vade, para, eksik alan, 0 pay, açığı olan plan ve değiştirilmiş kampüs kartı. Almanca ve İngilizce finans terimleri yerel konuşan incelemesi bekliyor.

[İlk kullanım ayrıntısı](FIRST_USE_QUESTION_FLOW.md) · [İlk harcama akışları](FIRST_SCREEN_SPENDING_PLANS.md) · [Kabul ölçütleri](../testing/ACCEPTANCE_CRITERIA.md)

## 10 Aralık — 0.11 ekran incelemesi

0.11.0 mobil web önizlemesi 390 × 844 CSS pikselde Türkçe ve sentetik 1.550 TL defterle açıldı. İlk kullanım, Bugün, Plan, Keşfet ve Ayarlar ekranları gözlendi. Tek bakış testi ve fiziksel cihaz gözlemi ayrı çalışmalardır. Aşağıdaki 0.12 ekran değişiklikleri tasarım önerisidir.

| Ekran | 0.11 gözlemi | Düzenleme önerisi |
|---|---|---|
| İlk kullanım | Defter açma, burs gecikmesi, örnek defter ve kampüs keşfi ilk ekranda ayrı eylemler. Defter kurulumu üç adım. | Bütçeyi başlatma birincil eylem olur. Örnek senaryolar tek girişten açılır. Kampüs seçimi ilgili anda gelir. Formlar para ve tarih girişini, geri dönüşte taslağı ve eksik veriyi tutarlı ele alır. |
| Bugün | Harcama payı, eldeki para ve hesap ufku ana kartta. Harcama denemesi, tutar açıklaması, iki karşılaştırma ve gerçekleşen kayıt kısayolları farklı düğmelerde. | İlk görünümde harcama payı veya açık, geçerli tarih ve sonucu belirleyen ödeme. Birincil eylem **Harcama dene**. Hesabın açıklaması ikincil bağlantı. Tutar, tarih, erteleme ve gerçekleşen kayıt aynı karar akışından erişilebilir. |
| Plan ve Takvim | Plan üstünde Takvim düğmesi, dönem seçicisi, sonuç kartı ve benzer karşılaştırma eylemleri var. | Bütçe ve Takvim aynı üst seçimde görünür. Ödemeler tarih sırasıyla satır olarak okunur. Ziyaret ve ödeme günleri ayrı. İlk açık ve dönem sonu ayrı etiketler taşır. |
| Keşfet | Kampüs başlığı, haftalık kutu, görünüm düğmeleri, arama ve kategori/uygunluk filtreleri ilk görünümü dolduruyor. | Kısa kampüs seçici, arama ve sonuçlar öne alınır. Ayrıntılı filtreler gerektiğinde açılır. Yer satırı tarih, bilinen ücret veya belirsizlik, varsa öğrenci koşulu ve kaynak taşır. Ziyaret detayında giriş, ulaşım ve ek masraf birlikte görünür. |
| Ayarlar | Plan, haftalık pay, defter, silme, dil ve yedek ayrı düğme/kart olarak sıralanıyor. | Defter, uygulama dili ve veri işlemleri başlıklar altında satırlara alınır. Silme, ilgili defter ayrıntısında onaylı işlem olarak görünür. Örnek veri metni yalnız örnek akışta yer alır. |

Ortak tipografi, boşluk, simge, satır, form ve eylem kuralları belirlenir. Mevcut açık krem ve koyu yeşil palet tasarım için başlangıç olarak kullanılır. Para tutarları sabit genişlikli rakamlarla, uyarılar tarih ve metinle okunur. Kampüs yer bilgisi, gerektiğinde kullanım hakkı bilinen gerçek görselle desteklenebilir. Elde bilgi ve hak bulunan içerik önce gelir.

### Tasarım kabulü

- Aynı sentetik defterde 250 TL harcama payı, başa baş 0 TL, var olan açık ve eksik tutar ayrı okunur. İlgili vade ve birincil eylem ilk görünümde bulunur.
- 320 ve 390 CSS pikselde, büyük yazıda ve TR/EN/DE dillerinde düğmeler, tutarlar ve durum metinleri kesilmez. Renk dışında metin ve okuma sırası çalışır.
- 180 TL harcama deneme, sıradaki ödemeyi bulma ve kampüs ziyaretini toplam maliyetle planlama görevleri aynı girdilerle 0.11'e karşı denenir. Doğru yorum, dokunuş sayısı ve yanlış anlama kaydedilir. Öğrenci testi kapalı beta akışıyla yürütülür.

Katalog yenileme, fiyat kaynakları ve yayın hakları ayrı kapsam olarak izlenir. [Kampüs kataloğu ve güncelleme](CAMPUS_CATALOG.md)

### 0.12 yerel prototip

Bugün ekranında tutar, dönem ve koşulun altında tek ana deneme düğmesi yer alır. Sıradaki ödeme satırı ilgili işlem ya da ziyaret ayrıntısını açar. Bütçe/Takvim geçişi aynı defterin seçili dönemini korur. Keşfet araması ve sonuçları daha erken görünür. İlk kullanımda örnekler ayrı açılır. Ayarlar defter, dil ve yedek alanlarını gruplar.

Önceki sürümde hazırlanan sentetik 1.550 TL defter ve 1.300 TL kirada 250 TL pay, 180 TL deneme ve sıradaki ödeme kontrol edildi. 0 TL, 60 TL açık ve tutarı eksik ödeme ayrı gösterildi. 390 ile 320 piksel önizlemede Türkçe, İngilizce ve Almanca sınandı. 320 pikselde yüzde 125 tarayıcı yakınlaştırmasıyla ana sekmelerde yatay taşma görülmedi. Fiziksel cihazda büyük metin ve ekran okuyucu ölçümü ile öğrenci karşılaştırması açık. [Tekrar denetimi](../../app/scripts/verify-interface.py)
