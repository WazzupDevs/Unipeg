# R04 — İlk ekran için nakit akışı defterleri

3 Aralık 2026 (TSİ). Bütün girdiler sentetiktir. Bu dosya [R04](R04-financial-simulation.md) için hesabı tekrar etmeyi sağlar. Varsayılan ürün davranışı ve V1 kapsamı karar kaydında açık.

## Hesap taslağı

1. Başlangıçta sadece gerçekten kullanılabilir nakdi al. Daha önce bakiyeye işlenmiş hareket yeniden eklenmez. Tutar, zaman ve durum için kullanıcı beyanı kullanılır. Gelecekteki para ancak seçilen senaryo çizelgesine yazılır. Planlanan bir giriş gerçekleşirse aynı olay güncellenir ve iki kayıt birlikte sayılmaz.
2. Olayları vade ve biliniyorsa gün içi sırayla işle. Para ayrılacaksa harcanabilir bakiyeyi bir kez azalt. Aynı para zaten başlangıçtan çıkarılmışsa veya ayrılmış hesaba transfer olarak işlenmişse tekrar düşme. Belirli bir hesaptaki kart limiti ayrı kapasitedir.
3. Bugünkü aday giderden önceki an dahil, seçilen bitişe kadar aday gideri katmadan her olay sonrasındaki harcanabilir bakiyeyi hesapla. Nakit aday harcamasının etkisi bugünden itibaren her noktada aynı tutardır. Çizelgedeki en düşük bakiye **sıfır veya üstündeyse** bu değer bugünkü ek nakit harcamasının üst sınırı olur. En düşük bakiye **negatifse**, 0 TL ek harcamada bile açık vardır. Hem ilk negatif nokta hem incelenen süre içindeki en büyük açık gösterilebilir.
4. Kartla ödeme adayında bugünkü kart kapasitesini ve vadedeki nakit etkisini ayrı sınayarak yeniden hesapla. Hesapta bilinen ücretleri ve kullanıcının planladığı ödeme tutarını ayrı olay olarak tut. Küçük örnekte tek ekstre tam ödeniyor.
5. Aynı gün iki olayın sırası bilinmiyorsa iki olası sıralamayı değerlendir. Daha çok olay varsa bilinen sıra kısıtlarını koru ve sonuçların alt/üst sınırını ayrı değerlendir. 80 TL açılış, +100 TL, −100 TL ve −90 TL aynı gün örneğinde tüm sıralar −10 TL kapanır ve en düşük bakiye −10 ile −110 TL arasındadır. [İkinci yöntemle inceleme](../management/INDEPENDENT_REVIEW_2026-12-04.md) Tutar bilinmiyorsa hangi tarihten sonraki sonucun yükümlülüğe bağlı olduğunu göster. Ay sonu için bir dönemin kapanışını sonraki dönemin başına taşı. Yeni aylık gelir ve gider farkını bir kez uygula.

Sıfır limit ile mevcut açık farklıdır. İlki aday ek harcama yapmadan çizelge karşılanıyorsa oluşur. İkincisinde 0 TL harcama bile planı karşılamaz. Açığı negatif gerçek bakiye gibi sunmak yerine, belirtilen tarihten önce karşılanması gereken fark olarak anlat. İlk açık ve en büyük açık, farklı tarihlere denk gelebilir. Taban hesapta önemli tarih veya tutar bilinmiyorsa eksiksiz tek sayı iddiası yerine koşulu göster.

## Sentetik kontrol defterleri

### 1. İlk görev ve eşiğe ulaşma

[R01’in 600 TL’lik kartı](R01-competitor-tasks.md#test-kartı-ve-beklenen-sonuç), 6. gün beklenen burs, 8. gün sonu ufku. Kahvesiz çizelge 1. gün 600, 2. gün 500, 4. gün 350, 5. gün 50, 6. gün 650, 8. gün 530. Bugünkü nakit harcama sınırı 50 TL ve belirleyici tarih 5. gün. Bugün 50 TL harcanırsa 5. gün 0 TL kalır. Bugün 100 TL harcanırsa 5. gün 50 TL açık olur. Burs 10. güne kayarsa, kahvesiz bile 8. günde 70 TL açık.

### 2. Burs ve ödeme aynı gün

Başlangıç 140 TL. 3. gün 300 TL beklenen burs ve 300 TL zorunlu ödeme.

| Sıra | 3. gün sırası | İlk açık | Gün sonu |
|---|---|---|---:|
| Burs önce | 140 → 440 → 140 | Yok | 140 TL |
| Ödeme önce | 140 → −160 → 140 | Vade anında 160 TL | 140 TL |

Sıra bilinmiyorsa iki sonucu göster. “Burs ödeme saatinden önce yatarsa ödeme karşılanıyor. Ödeme önceyse o anda 160 TL gerekiyor.” Burs gerçekleşene kadar bugünkü 140 TL ayrı görünür.

### 3. Kart limiti ve gelecek ayın ekstresi

Bugün 100 TL nakit, 150 TL kullanılabilir kart limiti. Bugün aday kartlı harcama 120 TL. İkinci ay 120 TL’lik ekstre öncesinde 200 TL gelir ve 250 TL zorunlu gider var. Ekstreye gelene kadar 100 + 200 − 250 = 50 TL nakit kalır. Kartlı harcamadan sonra bugün 100 TL nakit ve 30 TL kullanılabilir kart limiti kalır. Ekstre gününde 50 − 120 = −70 TL. 160 TL’lik aday ise aynı kartın 150 TL limitini aşar, kartla mümkün senaryo olarak gösterilmez. Başlangıç bakiyesi ve gelir koşulları farklı ödeme biçimini ayrıca değerlendirebilir.

### 4. Birikim hedefi bugün bütçeye sığmıyor

Kart 1’in kahvesiz, zamanında burs senaryosu boyunca birikim ayrılmadan en düşük harcanabilir bakiye 50 TL. Öğrenci bugün 80 TL ayırmak isterse 5. günde 30 TL eksik kalır. En fazla 50 TL ayırmak o günkü temel planı korur ve harcama payı 0 TL olur. Bu değişiklik ilk hedefte 30 TL eksik bırakır. Birikimden vazgeçme, hedefi azaltma veya daha sonra ayırma kullanıcının senaryo seçimidir.

### 5. Esnek gider ertelendiğinde kalan temel ihtiyaç açığı

Kart 1’de burs 10. güne kaymış ve 7. gün 110 TL zorunlu ilaç eklenmiş. Aday harcama yok. 150 TL etkinlik 10. günden sonraya ertelenirse, 7. günde 90 TL kalır. 8. günde 120 TL temel gider nedeniyle 30 TL açık oluşur. Gösterilecek öneri etkinliğin tarihini değiştirmek ve kalan 30 TL açığı belirtmektir. İlaç kalemi korunur.

### 6. Fiyatı bilinmeyen gider

Kart 1’de kahve yok, burs zamanında, 4. günkü etkinliğin tutarı bilinmiyor. 2. gün 500 TL biliniyor. 5. gün 200 TL eksi etkinlik tutarı, 8. gün 680 TL eksi etkinlik tutarı. Etkinlik bedeli 200 TL’yi aşarsa 5. güne kadar açık, 500 TL’yi aşarsa 4. gün açık oluşur. Bedel bilinmediği için 680 TL kesin tahmin gibi gösterilmez.

### 7. Burs gerçekleştiğinde iki kez sayılmasını önleme

Kart 1’de 5. gün 50 TL var ve 600 TL burs 6. günde hesaba geçmiş. Açılış 6. gün yeni gerçek bakiye olan 650 TL ile yenilenirse, 8. gün temel giderden sonra 530 TL kalır. Aynı burs gelecek çizelgesinde de bırakılırsa yanlış sonuç 1.130 TL olur. Kullanıcı doğru olayın gerçekleştiğini doğrulayınca eski tahmin o olaya bağlı olarak kapanır.

### 8. Aylara devreden açık

Açılışta 50 TL açık. İlk ay gelir eksi ödeme +40 TL, kapanış −10 TL. İkinci ay gelir eksi ödeme −70 TL, kapanış −80 TL. İkinci aya kadarki kalan ihtiyaç 80 TL. İlk ve ikinci ay kapanış açıklarını toplamak aynı yükümlülüğün bir bölümünü tekrar sayar. Bu örnek ay kapanışını gösterir, erken vade riski için günlük sıra gerekir.

## Bağımsız tekrar için kontrol

Her defterde başlangıç, olay sırası, varsayılan gelir, ilk açık anı ve kapanış sonucunu ayrı çıkar. Nakit sınırı için en düşük noktayı da yaz. 1, 4 ve 5. defterleri temel harcama, birikim ve önceden açık davranışları olarak karşılaştır. 2, 3 ve 7. defterleri sıralama, ödeme biçimi ve uzlaştırma hatası olmadan tekrarla. [Kabul kriterleri](../testing/ACCEPTANCE_CRITERIA.md) A03–A05 ve [sınır kaydı](../testing/EDGE_CASE_REGISTER.md) E05, E08–E13 ve E18 ile ilişkilidir.
