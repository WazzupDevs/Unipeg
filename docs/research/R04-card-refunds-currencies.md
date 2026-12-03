# R04 — Kart, iade ve farklı para birimleri

3 Aralık 2026 (TSİ). [İlk nakit akışı defterinin](R04-first-screen-ledgers.md) devamı. Girdiler ve kart koşulları sentetiktir. Bu çalışma bankaların asgari ödeme, iade, faiz veya kur politikasını modellemez. D03/D04/D14 için veri ve gösterim adaylarını sınar.

## İlk ekranda birbirinden ayrılacak tutarlar

| Bilgi | Hangi durumda sorulur veya gösterilir? |
|---|---|
| Bugün kullanabileceğin nakit | İlk hesapta. Kullanıcının gerçekten harcayabildiği bakiye ve para birimi. |
| Kartta kalan limit | Öğrenci kartlı seçenek açarsa. Alışveriş kapasitesi olarak gösterilir. |
| Ekstre kalan borcu ve ödeme planı | Bir vade etkileniyorsa. Tam borç, kullanıcının bildirdiği asgari tutar, vade ve gerçekten planladığı ödeme ayrı alanlardır. Bu bilgilerin bilinmediği durumda çıkacak nakit etkisi koşulludur. |
| İade | Öğrenci iadeyi bildirdiğinde beklenen tarih, tutar ve hedef hesap. Tamamlanan iade nakit veya kart hesabına yansıtılır. |
| Diğer para birimi | Yalnız ayrı bakiye veya ödeme girildiğinde. Birleştirme istendiğinde dönüşümün tutarı, kuru, tarihi, varsa masrafı ve paranın kullanılabileceği zaman gerekir. |

Ekstre bugünkü borç tutarını içeriyorsa aynı alışveriş yeniden eklenmez. Ödeme, nakdi ve kart borcunu aynı tutarda azaltır. Önce hesaba yansımış ödeme veya kart iadesi yeni açılış bakiyesinde yer alıyorsa tekrar işlenmez. Gerçekleşen hareketin eşleşmesi belirsizse kullanıcıdan doğrulama alınır. Beklenen, gerçekleşen ve iptal edilmiş durumlar ayrı tutulur. Ücret veya faiz bilgisi eksikse kalan borcun gelecekteki kesin tutarı verilmez.

## Sentetik kontrol defterleri

### 1. Kısmi ödeme ve devreden borç

5. gün 120 TL ekstre borcu var. Kullanıcı asgari tutarı 40 TL olarak bildirmiş. Vade öncesinde 50 TL nakit var.

| Kullanıcının senaryosu | Vade sonucu | Sonraki durum |
|---|---|---|
| 120 TL’nin tamamını ödemek | 70 TL ek nakit gerekiyor. | Tam ödeme 120 TL olarak değerlendirilir. Ödenmedikçe borç silinmez. |
| 40 TL ödemek | 10 TL nakit kalır. Bu örnekte girilen 40 TL asgari tutar karşılanır. | 80 TL borç devreder. Sonraki vade veya ücret bilinmiyorsa koşullu gösterilir. |
| 25 TL ödemek | 25 TL nakit kalır. Girilen asgari tutara göre 15 TL eksik ödeme oluşur. | 95 TL borç devreder. |

25 TL’lik senaryoda asgari tutarı karşılamak için gerekli 15 TL nakit mevcut. Bu örnekte eksik ödeme ile nakit açığı ayrı durumlardır. Senaryo sonuçları otomatik ödeme talimatı oluşturmaz.

### 2. Kart iadesi vade öncesi veya sonrası

5. gün 120 TL ekstre ödemesi, 50 TL nakit ve 30 TL kart iadesi beklentisi var. Sentetik örnekte vade öncesinde gerçekleşen kredi ekstreden düşüyor. Vade sonrası gerçekleşen kredi kart hesabında o tarihte görünüyor.

- 4. gün iade gerçekleşirse 5. gün 90 TL ekstre kalır ve 40 TL nakit açık oluşur.
- İade 6. güne kalırsa 5. gün 120 TL vade için 70 TL açık kalır. Sonraki iade bu geçmiş açık hesabını geriye dönük kapatmaz.
- 30 TL kart iadesi, nakit hesap bakiyesini doğrudan 50 TL’den 80 TL’ye çıkarmaz.

### 3. Nakde iade, iptal ve çift sayım

2. gün 70 TL nakit alışverişi, 4. gün 25 TL nakit iade. Açılış 200 TL. Harcama sonrası 130 TL, iade geldikten sonra 155 TL var. Aynı 25 TL iade tekrar bağlanırsa bakiye 155 TL’de kalır. Açılış bakiyesi 4. günde 155 TL’ye güncellenmişse iki hareket de açılışın içinde işlenmiş kabul edilir ve yeniden eklenmez.

Başka bir senaryoda 70 TL’lik planlı harcama henüz gerçekleşmeden iptal edilirse 200 TL açılış korunur. Gerçekleşmiş bir harcamayı iptal veya iade beklentisiyle silmek, parayı erkenden kullanılabilir gösterir. Böyle bir durumda gerçek iade gerçekleşene kadar harcama kaydı ve bakiye korunur.

### 4. Ayrı para birimi ve tarihli dönüşüm

Vade 4. gün, 900 TL ödeme var. Kullanıcıda 100 TL ve 20 € mevcut. Dönüşüm senaryosu olmadan 4. gün TL planında 800 TL açık var. 20 € ayrıca görünür.

- Kullanıcının sentetik senaryosunda 3. gün 20 €, 1 € = 40 TL kurla ve 10 TL masrafla çevrilirse 790 TL eklenir. 4. gün için 890 TL kullanılabilir ve 10 TL açık kalır.
- Dönüşüm 5. günde hesaba geçerse 4. gün TL açığı 800 TL olarak kalır.
- Kur veya paranın kullanılabileceği tarih bilinmiyorsa kesin TL toplamı hesaplanmaz. 20 € ve 100 TL ayrı gösterilir. Kur örneği piyasa kuru değildir.

### 5. İadenin tarihi bilinmiyor

Bugün 200 TL nakit, 4. gün 300 TL ödeme, 150 TL nakit iade bekleniyor. İade 3. gün gerçekleşirse ödemeden sonra 50 TL kalır. İade 5. gün gerçekleşirse 4. gün 100 TL açık, 5. gün kapanışı pozitif 50 TL olur. İki senaryo için 5. gün toplamı eşit. Vade gününe yetişip yetişmediği bilinmiyorsa iki sonuç açık varsayımla gösterilir.

## Uygulama öncesi açık konular

Gerçek kart ürünü netleştirme sırası, ekstre ve vade farkı, taksit, kesinti ve faiz kuralları araştırma aşamasında. Kur hassasiyeti ve yuvarlama D14 kapsamında. Kur bağlantısı olmadığı durumda ayrı bakiyelerle kişisel ilk hesap çalışabilir. [Kabul kriterleri](../testing/ACCEPTANCE_CRITERIA.md) A03, A04, A07 ve [sınır durumları](../testing/EDGE_CASE_REGISTER.md) E08, E17–E19 ile ilişkilidir.
