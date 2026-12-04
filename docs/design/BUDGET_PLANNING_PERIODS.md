# UniPeg — Günlük karar, okul dönemi ve yıllık plan

3 Aralık 2026 (TSİ). D03/D04/D14 için tasarım adayı. İlk ekranın önceliği bugün açık vermeden harcanabilecek tutardır. Bu belgenin dönem seçenekleri ve varsayılan kısa ufku öğrenci testinde sınanacaktır.

## İlk kullanımda hesap süresi

Hesap süresi gerekir. Öğrenciye ilk girişte boş bir tarih alanı vermek yerine, girilen gelir ve gider takvimine göre anlamlı bir süre önerilir. Bitiş tarihi sonuçla birlikte görünür ve değiştirilebilir.

- Öğrenci önce kullanılabilir parasını, beklediği sonraki geliri ve yaklaşan ödemelerini girer. Sonraki gelir günü biliniyorsa, ilk kısa görünüm bugünden o gelire kadar hesap yapmayı önerir. Gelir henüz gerçekleşmemişse bugünkü nakde eklenmez. Önerilen kısa süre gelir öncesinde bitiyorsa bile aynı gün yaklaşan vade ayrıca görünür. İki olayın sırası bilinmiyorsa iki koşul hesaplanır. Birden çok olayda bilinen sıra korunarak olası sonuç aralığı incelenir. [Aynı gün kontrolleri](../management/BETA_CALCULATION_AUDIT.md)
- Sonraki gelir günü bilinmiyorsa öğrenci bilinen bir ödeme tarihini veya kendi seçtiği kısa süreyi kullanabilir. Hesap yalnız girilen süre ve kalemler için koşullu gösterilir. Gider kapsamı da bilinmiyorsa ekranda kesin harcama sınırı yerine eksik bilgi görünür.
- İlk sonuçta “Bu hesap 10 Ekim’deki beklenen gelirden önceki ödemeleri kapsıyor” gibi tarihli bir açıklama ve “Süreyi değiştir” seçeneği sınanır. Kısa görünüm ve uzun plan aynı olay takviminden hesaplanır. Her biri kapsadığı tarihlerdeki riskleri gösterir.

## Plan görünümleri

| Görünüm | Yanıtladığı soru | Gösterilecek bilgi |
|---|---|---|
| Sonraki gelire kadar | Bugün harcarsam bir sonraki ödeme dönemine kadar zorlanır mıyım? | Bugünkü tutar, ilk açık günü ve hesabın hangi gelire bağlı olduğu. |
| Aylık | Yurt, kira, burs ve diğer düzenli ödemeler bu ay hangi günlerde çakışıyor? | Aylık gelir ve gider, ay içindeki en düşük nokta ve ay sonu bakiye. |
| Okul dönemi veya akademik yıl | Seçtiğim dönem boyunca param hangi haftalarda yetmeyebilir? | Öğrencinin seçtiği tarih aralığı, dönem başlangıcı giderleri, dönem içindeki açıklar ve dönem sonu tahmini. |
| 12 aylık plan | Bursun durduğu tatil ayları ve devam eden giderler dahil yılı nasıl planlayabilirim? | 12 aylık görünüm, her aydaki kapanış, en erken açık ve gelir olmayan aylar. Başlangıç ve bitiş tarihleri görünür. |

Öğrenci dönem tarihlerini kendisi belirler. Farklı okulların tatil ve ders dönemleri aynı kabul edilmez. Yıllık görünümde öğrencinin hangi ayları kastettiğini açık etmek için “12 aylık plan” ile başlangıç ve bitiş tarihleri birlikte gösterilir.

## Gelir ve gider takvimi

- Düzenli kaleme tutar, ödeme günü, başlangıç ve varsa bitiş ya da duraklama ayı eklenir. Örneğin kira 12 ay, burs 8 ay ve ulaşım yalnız ders aylarında olabilir. Dönem başı harcı veya depozito tek seferlik vade olarak girilebilir.
- Bir vade kullanıcı tarafından düzenlendiğinde yalnız ilgili yüzeye bir kopya eklemek yerine aynı tarihli olayın planı güncellenir. Okul dönemi ve 12 aylık görünüm aynı olayları okur. Gerçekleşen burs, beklenen bursla eşleştirilir.
- Girilen sabit tutar, belirtilen süre boyunca senaryoda korunur. Tutar belirsizleşirse kullanıcı zam, gecikme veya durma koşulunu ayrı senaryo olarak deneyebilir. Gelecekteki tutar veya artış oranı kendiliğinden üretilmez.
- Dönem toplamı pozitif olsa da gelir ve vade günleri ayrı izlenir. Biten dönem, önceki kapanışı bir sonraki döneme devreder. İlk açık ile bu tarihe kadar kalan para ayrı görünür.

[Düzenli gelir ve gider girişinde](RECURRING_BUDGET_ITEMS.md) değişiklik kapsamı, kısa ay ve gerçekleşen kayıt örnekleri vardır.

## Sentetik kontrol — Yıl sonunda para var, ekimde açık var

1 Eylül’de 3.000 TL mevcut. Her ayın 5’inde 2.400 TL düzenli gider, ekim–mayıs arasında her ayın 10’unda 4.000 TL burs var. Burs zamanında geliyor varsayımı. Bu örnek yalnız listelenen gelir ve giderleri içeriyor.

| Kontrol | Hesap sonucu |
|---|---:|
| 5 Eylül, ilk giderden sonra | 600 TL |
| 5 Ekim, ikinci giderden sonra ve ilk burs öncesi | −1.800 TL |
| 10 Ekim, ilk burs sonrası | 2.200 TL |
| Eylül–haziran akademik yıl sonunda | 11.000 TL |
| Eylül–ağustos 12 aylık plan sonunda | 6.200 TL |

Eylül–ağustos gelir-gider farkı 3.200 TL, açılış parasıyla kapanış 6.200 TL. Buna rağmen 5 Ekim’de 1.800 TL gerekiyor. Sonraki gelir öncesi ilk ekranla 12 aylık plan aynı vade açığını işaret eder. Okul dönemi içinde bursun birkaç ay ödenmesi, yaz giderlerini karşıladığı anlamına gelmez. Bu örnekte temmuz ve ağustosta toplam 4.800 TL gider devam eder.

## Açık sorular

- İlk açılışta zorunlu tarih sorusu ile önerilen ve değiştirilebilir sürenin yükünü ve anlaşılabilirliğini R07’de karşılaştır.
- D04/D14 kapsamında gün içi sıra, ayın 29–31’i, tatil, değişen tutar, duraklatma ve kısa ay kuralları sınanacak.
- D02 kapsamında aylık, dönemlik ve yıllık görünümlerin hangi sürümde açılacağı açık. Kayıt politikasını R03, tarihli hesaplamayı R04 çalışır.
