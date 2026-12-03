# İlk karar — Seçenekler, ekran metni ve öğrenci testi

3 Aralık 2026 (TSİ). R02 davranış kanıtı, R04 hesabı, R05 seçenekleri ve R07 kullanılabilirlik sınamasının ortak taslağı. Metinler ve fiyatlar sentetik örnektir. İlk ekranda bugün açık vermeden harcanabilecek tutarın önceliği daha önce onaylandı. Seçenek sırası, bildirim ve V1 kapsamı açıktır.

## Ekranın göstereceği sıra

1. **Bugün açık vermeden harcayabileceğin tutar** ve hesabın hangi güne kadar geçerli olduğu. Pay sıfırsa ve ödeme karşılanıyorsa “Ek harcama payı 0 TL.” Plan zaten açık veriyorsa miktar ve ilk gün.
2. **Aday harcamanın etkisi.** “Bugün 100 TL harcarsan 5. günkü ödemede 50 TL eksik kalır.” Bursun gerçekleşmesine bağlı bir adım varsa bu koşul ayrıca yazılır.
3. **Öğrencinin değerlendirebileceği seçenekler.** Harcamayı değiştirme, erteleme veya mevcut planla devam etmeyi karşılaştırma. Fiyatı ve zamanı bilinmeyen seçenek için kesin sonuç gösterilmez. “Planı düzenle” ve “Senaryoyu incele” gibi eylemler bir ödemeyi başlatmaz.

| Durum | Örnek metin |
|---|---|
| 50 TL sınır, öğrenci 50 TL harcamayı düşünüyor | **5. gün 0 TL kalır.** “50 TL harcarsan planladığın ödemeleri karşılarsın.” |
| 50 TL sınır, öğrenci 100 TL harcamayı düşünüyor | **5. gün 50 TL eksik.** “Açık, 300 TL’lik zorunlu ödeme gününde oluşuyor.” |
| Burs 10. güne kaymış, aday harcama yok | **8. gün 70 TL eksik.** “Bugün ek harcama yapmasan da temel giderle açık oluşuyor.” |
| Etkinlik bedeli bilinmiyor, diğerleri biliniyor | **Etkinlik fiyatı sonucu değiştirebilir.** “Bedel 200 TL’yi aşarsa 5. güne kadar açık oluşur. Bugün için kesin bir harcama payı hesaplanamadı.” |
| Ödeme sonrası borç devrediyor | **80 TL borç kalıyor.** “40 TL ödersen bugün 10 TL nakit kalır. Sonraki vade için tutar ve ücret bilgisi açık.” |

## Seçenek ölçütleri ve örnek hesap

- Planlanan temel ihtiyaçları, değiştirilemez vadeleri ve kullanıcının korumak istediği etkinliği belirle. Sistem bu kalemleri kaldırarak sahte bir uygun plan üretmez.
- Her seçenek için nelerin değiştiğini ve neyin korunduğunu yaz. Yeni fiyat veya tarih kullanıcının girdisi ya da doğrulanmış alternatif olmalıdır. Harici veri yoksa aynı kişisel fiyat ve olaylarla devam edilir.
- Sonraki gelire bağlı seçenekler koşullu görünür. Koşulsuz uygulanabilir seçenek, koşullu seçenek ve kalan açık aynı bilgiymiş gibi sıralanmaz. Birden fazla seçenek farklı amaçları koruyorsa tek toplu skorla sıralama henüz varsayılmaz.
- Kullanıcı kendisi bilerek açık veren senaryoyu inceleyebilir. Hesap, ne zaman ve ne kadar eksik kalacağını gösterir. Temel ihtiyaç zaten karşılanamıyorsa önce o açığı göster, seçenek yoksa açıkça belirt.

Orijinal R01 kartında etkinlik 4. gün, zorunlu ödeme 5. gün ve burs 6. gün. Aşağıdaki fiyat ve değişiklikler ek örnek girdileridir.

| Seçenek | 5. gün | Koşul ve kullanıcıya etkisi |
|---|---:|---|
| Bugün 100 TL harcama | −50 TL | Etkinlik korunur. 5. gün açık oluşur. |
| Bugün 40 TL’lik alternatif | +10 TL | 40 TL tutarı kullanıcı girmişse. Etkinlik ve ödeme günü korunur. |
| 100 TL harcamayı 6. güne ertele | +50 TL | 6. günde burs ödeme öncesi gerçekleşirse harcama yapılabilir. Gelir gecikirse yeniden simüle edilir. |
| 100 TL bugün ve etkinliği 7. güne al | +100 TL | Kullanıcı için etkinliğin tarihi değişebiliyorsa ve sonraki kalemler yeniden hesaplandıysa. |

Burs 10. güne gecikirse kahvesiz planda dahi 8. gün 70 TL açık kalır. Katalog boş ve etkinlik korunmuşsa ürün fiyat veya ücretsiz seçenek uydurmaz. Esnek bir kalem varsa kullanıcının kabul ettiği tarih ve bedelle ayrı senaryo çıkar. Bu değerlendirme, kartla borçlanmayı veya birikimden çekmeyi kendiliğinden varsaymaz.

## Öğrenciyle karşılaştırma protokolü

R01’deki iki eşdeğer kartı ve gönüllü öğrenci görüşme protokolünü kullan. Ek hesap verisi sorulmaz. Tutarlar sentetiktir.

| Değiştirilen unsur | A | B |
|---|---|---|
| İlk sonuç | Tarih, tutar, neden ve planı düzenleme olanağı | Aynı sonuç ve aynı düzenleme olanağı, ek olarak bir doğrulanmış seçenek ve bir koşullu seçenek |
| Sabit koşullar | Aynı cihaz ve başlangıç durumu, aynı bilgi kapsamı, aynı erişilebilirlik ve okuma süresi | Sıra ve senaryo kartı dönüşümlü |

1. Katılımcıya “Ne kadar harcayabileceğini, ilk açık gününü ve bu sonucun neye bağlı olduğunu anlat” denir. İlk söylediği cevap, ilk doğru cevap, geçen süre ve yardım ayrı kaydedilir.
2. “Bu ekran sana ne yapman gerektiğini söylüyor mu? Bu seçeneği nasıl uygulardın?” sorularıyla kullanıcı özerkliği ve koşullu seçeneğin anlaşılması kontrol edilir. Hata kaydı: beklenen bursu bugünkü para sayma, bilinmeyen fiyatı sıfır sayma, açığı 0 TL pay ile karıştırma, borcu kapanmış sanma ve uyarıyı harcama yasağı olarak okuma.
3. Ayrı bir görevde planı değiştirip sonucu takip etmesi istenir. Seçenek metni, ikonu veya rengi kaldırınca anlamı değişmemeli. Metin büyütme, ekran okuyucu ve mobil/çevrimdışı test gerçek arayüz ortaya çıktığında ayrı yürütülür.
4. Sonuçlar doğru cevap sayısı/denenen oturum, ilk doğru cevap süresi, kritik hata ve yönlendirme sayısıyla yazılır. Öğrencinin hissettiği baskı kendi sözcükleriyle kaydedilir. Artan ekran açılışı tek başına başarı sayılmaz.
5. Bildirim araştırması ayrı tutulur. Aday deney, kullanıcı seçtiğinde tek vade veya hedef hatırlatması ile bildirim olmayan kontrolü karşılaştırır. İptal edilebilirlik, aynı olayın tekrarlanması, sessiz saatler, anlaşılırlık ve kapatma nedeni ölçülür. Protokol dışarıya davet veya otomatik bildirim göndermez.

Kaynak aktarım sınırları [R02](../research/R02-behavioral-economics.md) ve renk kullanımı S032’de kayıtlı. Saha ve bağımsız inceleme bekliyor.
