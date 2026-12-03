# Kampüs kataloğu, sosyal özellikler ve veri sınırları

3 Aralık 2026 (TSİ). R06/R08/R10 ortak çalışma taslağı. Fiyat örnekleri kaynak incelemesinde gözlenen satırlardır. Yayın ve ürün kapsamı henüz onaylanmadı.

## İki kampüs, iki veri örneği

| Kaynak | Gözlem | Katalog durumu |
|---|---|---|
| Sakarya Üniversitesi SKS, yemek katkı listesi | Öğrenci öğünü 15 TL, belge 1 Kasım 2023 başlangıçlı 2023–24 listesi. | Arşiv. Güncel fiyat olarak gösterilemez. |
| Sakarya Üniversitesi, Esentepe yemek hizmeti | Üniversite 3 Kasım 2026 yayınında Esentepe ve diğer birimlerdeki hizmet ile kartlı erişimi açıklıyor, eski fiyat listesine de bağlantı veriyor. | Hizmet yeri için kurumsal kaynak. Aralık 2026 öğrenci fiyatı bu bağlantıdan doğrulanmadı. |
| Frankfurt, Goethe Üniversitesi Campus Westend, Mensa Casino | İşletmeci 3 Aralık menüsünde öğrenci fiyatları yayımlıyor. Gün, öğün, fiyat ve alıcı grubu ayrılıyor. Örneğin 2,70 € satırı o günün menüsünde, kampüs geneli fiyatı değil. | Tarihli tek gözlem. Menü dönemi veya hizmet koşulu değişince yenileme gerekir. Yeniden yayımlama hakkı ayrıca doğrulanacak. |

S033–S035, [kaynak sicili](../evidence/SOURCE_REGISTER.md). Şehir veya ülke karşılaştırması için bu gözlemler yeterli değildir. Açık fiyat sayfasını okuyabilmek, tüm menüyü kopyalama, görsel aktarma veya sistematik veri çekme izni olarak kaydedilmez. Harita için ODbL ayrı kaynak ve lisans sınırında ele alınır. S040.

## Katalog kaydı ve yönlendirme

1. Her işletmeye kanonik kimlik ver. Birden fazla kampüsle ilişkisi varsa gözlemi her kampüs için çoğaltma.
2. Gözlemde işletme, kategori, ürün/öğün, tutar, para birimi, alış koşulu, kaynak URL, gözlem ve geçerlilik zamanı, doğrulama ile hak durumu tutulur. Görsel, açıklama metni ve fiyat alanlarının hak statüleri ayrı incelenir.
3. Kaynak izni veya geçerlilik kontrolü eksikse kaydı ürün kataloğuna alma. Bu aşamada kullanıcının kişisel fiyatı ile simülasyon yapılabilir. İzinli kaynak bulunursa aynı ürünü kıyas için kullan ve kişisel tutarın yerine geçirmeden öğrencinin seçimine bırak.
4. Kaynak geri çekilirse ona dayanan gözlemleri belirleyip yayın akışından çıkar. Tarih geçmişse açıkça tarihli gözlem etiketiyle yalnız izinli arşiv bağlamında değerlendir.

[Ulaşım örneği](../research/R06-campus-transit.md) ödeme vadesini, bilete dahil kullanımı ve biniş başına gideri ayrı sınar. Hat kaynağındaki çoğaltma kısıtı nedeniyle araştırma kaynak bağlantısı ve kapsamla sınırlıdır.

## Sosyal kapsam seçenekleri

| Aday | Kullanıcının gördüğü/gönderdiği | Risk ve önkoşul |
|---|---|---|
| Yerel etkinlik bağlantısı | İzinli bir etkinlik duyurusu cihazda incelenir. | Düşük veri yükü. Duyurunun izin ve güncelliği gerekir. Çekirdek bu kaynak boşken de çalışır. |
| Özel davet | Kullanıcı etkinlik adı, yer/zaman ve kendi seçtiği katılım yanıtını önizler. | Davetli erişimi, iptal/süre sonu ve dağıtım sınırı denenir. Özel verilere dayanan uygunluk etiketi oluşturulmaz. |
| Açık gönderi ve sohbet | Kullanıcı etkinlik veya içerik yayımlar. | Moderasyon, yaş ve güvenlik, bildirim/engelleme ve operasyon maliyeti. V1 kapsamı ayrı sahip kararı. |

Sosyal yüzeye bakiye, kart limiti, borç, gelir tarihi, harcama payı veya bunlara dayalı “ödeyebilir” gibi türetilmiş etiket gönderilmez. Sırf event paylaşmak isteyen öğrenci kişisel bütçe kaydı olmadan da metni hazırlayabilmelidir. Davetli için hazır “katılıyorum/belki/katılmıyorum” cevabı kişinin seçimine dayanır. Farklı kişilere ayrı davranan ya da sosyal görünürlüğü sonradan değişen özellikler için erişim ve engelleme davranışı bağımsız denetlenir.

## Amaç bazında veri akışı

| Amaç | İşlenen girdi adayı | İlk veri sınırı |
|---|---|---|
| Kişisel karar ve simülasyon | Bakiye, tarihli gelir/gider, kart veya birikim seçildiyse ilgili alanlar | Cihazda çalışma hedefi. Otomatik yedek, çökme raporu ve telemetri ayrı geçişler olarak denetlenir. |
| Harici kampüs kataloğu | Kampüs ve kategori tercihi, izinli fiyat ve kuruluş verisi | Katalog içeriğini almak için mali defter bilgisi gerekmez. İlk kullanımda konum izni gerekmez. |
| İsteğe bağlı davet | Etkinlik metni, seçilen alıcı ve açık katılım yanıtı | Önizleme, alıcı kapsamı, silme ve bekleme süresi araştırılır. Kişisel defterin alanları davet verisine bağlanmaz. |
| Kurumsal ve gelir araştırması | Sözleşme ve ürün ölçümü için gerekli işletme bilgileri | Kişisel finans verileri kurum, reklam ve sponsor kanallarına çıkmaz. Toplulaştırma ayrıca yeniden kimliklendirme riski açısından denetlenir. |

Veri işleme amacı, saklama yeri, rol, hukuki dayanak, saklama süresi, silme ve aktarım, bir kullanıcı verisi akışı etkinleşmeden önce doldurulacak ayrı alanlardır. Bu ilk tur, kayıt açmadan veri haritası ve birim sınırları üretir.

## Yayına hazırlık kontrolleri

- Boş katalog ile harcama senaryosu çalışıyor. Arşiv tarifesi güncel fiyat olarak gösterilmiyor. Öğrenci harici fiyat seçse bile kişisel fiyat kendiliğinden değişmiyor.
- Varsa daveti alan kişiye gönderilen veriler önizlemede görülebiliyor. Mahremiyet kontrolünde özel bakiye, borç, gelir veya uygunluk etiketi görünmüyor.
- Varsa erişimi iptal edilen davetli içerik ve bildirim üzerinden yeni veriye ulaşamıyor. Ekran ve platform yedeklerinde neyin kaldığı ayrı test ediliyor.
- Açık UGC adayında filtreleme, raporlama, engelleme ve yanıt sorumluluğu tariflenmiş. Apple ve Google mağaza koşulları için S038–S039 uygulanabilirliği güncel kapsamla tekrar kontrol edilecek.
- KVKK ve GDPR için S036–S037 yalnız başlangıç koşullarını doğrular. Ülke, şirket, sağlayıcı ve aktarım ayrıntıları kesinleştiğinde gerçek akış için ayrıca incelenir.
