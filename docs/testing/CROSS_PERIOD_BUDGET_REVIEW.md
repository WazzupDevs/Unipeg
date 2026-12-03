# Kısa harcama kararının dönem planıyla tutarlılığı

**Tarih** — 3 Aralık 2026. Sentetik araştırma defteri. Tüm tutarlar örnek TL. Tarihler aynı sentetik 2027 takviminden. Başlangıç nakdi 320 TL ve başlangıç kart ya da borç bakiyesi bu kartta kullanılmıyor. Gelecekteki gelirler belirtilen günlerde gerçekleşirse bu çizelge geçerli. Tutarların işareti nakit akışını ifade eder.

## Ortak defter

| Tarih | Olay | Akış | Olay sonrası plan bakiyesi |
|---|---|---:|---:|
| 1 Ocak | Açılış | 320 | 320 |
| 3 Ocak | Ulaşım | −120 | 200 |
| 5 Ocak | Ödeme | −150 | 50 |
| 6 Ocak | Söylenen ilk gelir | +400 | 450 |
| 8 Ocak | Temel gider | −180 | 270 |
| 4 Şubat | Zorunlu ödeme | −450 | −180 |
| 7 Şubat | Söylenen ikinci gelir | +300 | 120 |
| 12 Şubat | Ertelenebilir etkinlik | −80 | 40 |
| 2 Mart | Zorunlu ödeme | −110 | −70 |
| 5 Mart | Söylenen üçüncü gelir | +250 | 180 |
| 25 Mart | Temel gider | −110 | 70 |

| Görünüm | İlk açık | En büyük açık | Kapanış | 1 Ocak ilave nakit harcama payı |
|---|---|---:|---:|---|
| 1–8 Ocak | Yok | 0 TL | 270 TL | 50 TL, belirleyici tarih 5 Ocak |
| 1 Ocak–31 Mart | 4 Şubat | 180 TL, 4 Şubat | 70 TL | 0 TL ilave harcamada da açık var |

**Aday araştırma metni** — “8 Ocak kapsamındaki harcama payı 50 TL. Mart sonuna kadar baktığında 4 Şubat ödemesinde 180 TL eksik kalıyor.” İki sayı aynı defterden gelir. İlk kutu seçilen süreyi taşımalıdır. Uzun görünümün kapalı olması, 4 Şubat açığının bulunmadığı anlamına gelmez.

## Araştırma tekrarları

| Kart | Değişiklik | Beklenen sonuç | Başarısız yorum |
|---|---|---|---|
| Vade sınırında | 1 Ocak’ta 50 TL kahve/etkinlik bütçesi ayrılır ve harcanır | 5 Ocak 0 TL. Ocak 220 TL, şubat 4'te 230 TL açık, mart kapanışı 20 TL. | 0 TL'yi ocakta açık veya harcama yasağı olarak okumak. |
| Bilinçli açık | Bugün 80 TL ek nakit harcaması | İlk açık 5 Ocak 30 TL, en büyük açık 4 Şubat 260 TL. Ocak 190 TL, şubat −40 TL, mart −10 TL. | En büyük açığı ilk tarihmiş gibi veya 30, 260 ve 10 TL'yi toplam ihtiyaç gibi okumak. |
| Birikim | 1 Ocak’ta 50 TL kenara ayrılıyor ve ayrıldığı yerde tutuluyor | Ocakta kullanılabilir bakiye 50 TL'lik nakit giderle aynı. Hedefte 50 TL ayrılmış, fiziksel nakit toplamı değişmemiş. 5 Ocak harcama payı tükendi. | Ayrılan tutarı bir kez daha gider yazmak veya harcanmış saymak. |
| Asgari plan | Aday harcama yok. 12 Şubat etkinliği 5 Mart’a, gelir gerçekleştikten sonraya alınır | İlk açık 4 Şubat’ta 180 TL, 2 Mart’ta 10 TL kalır. Mart sonu 70 TL. | Sonraki esnek gideri kaydırmanın 4 Şubat elindeki parayı artırdığını söylemek. |
| Koşullu gelir | 6 Ocak girişi 9 Ocak’a kayıyor, diğerleri aynı | 8 Ocak’ta ilk kısa açık 130 TL. 9 Ocak gerçekleşirse ocak ve mart kapanışı temel çizelgeyle aynı. | Geciken gelir bugünkü 320 TL'ye eklenir veya aynı dönem kapanışı görünce kısa açık saklanır. |
| Ek gelir | Kullanıcı belgesindeki varsayım olarak 4 Şubat ödemesinden önce 180 TL **ek ve karşılıksız gelir** gerçekleşiyor | 4 Şubat 0 TL. Diğer koşullar aynıysa planın sonraki en düşük noktası 4 Şubat. Mart sonu 250 TL. | Ek tutarı borç sanıp geri ödemeyi uydurmak veya borç senaryosunda geri ödemeyi atlamak. |

Son kart, zamanında ek gelir gerçekleştiğinde hesap tutarlılığını sınar. Kullanıcı ek tutarı geri ödemeli para olarak girerse, geri ödeme tarihi ve tutarı ayrı olay olur. Kısa görünümde sıfır ilave pay ile zaten açık veren planın birbirine karışmaması A03–A05 ve A12 için kontrol edilir.

## Bağımsız tekrar

Dönem bakiyelerini her olayda yeniden çıkar. Kapanış, en erken negatif nokta, en düşük bakiye, şubat ve mart kapanışı, kısa harcama payını ayrı kaydet. Birikimde ayrılan ile fiziksel toplamı ayrı kontrol et. Sonuç şablonunda beklenen, gözlenen ve ilk fark tarihini yaz. Kısa ve uzun görünümden farklı bir sonuç geldiğinde ilk farklı olayı ve uygulanan varsayımı göster. Buradaki masa başı hesap gerçek cihaz veya öğrenci gözlemi değildir.

[R04 ilk defter](../research/R04-first-screen-ledgers.md) · [Dönem görünümleri](../design/BUDGET_PLANNING_PERIODS.md) · [A03–A05 ve A12](ACCEPTANCE_CRITERIA.md)
