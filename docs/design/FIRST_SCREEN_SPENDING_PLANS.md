# İlk ekran — Harcama planı ve açık uyarısı

Proje sahibinin 3 Aralık 2026 tarihli tasarım yönü. Ekranın ilk bilgisi, geçerli planla **bugün açık vermeden harcanabilecek tutar**. Birikim yapan, olası açığı bilerek harcamayı değerlendiren ve aday harcamayı yapmasa da açık veren öğrenci için devam akışı aşağıdadır. Akışlar aynı kişide art arda görülebilir. Hesap ufku, kart ekstresi kuralları, uyarı biçimi ve V1 kapsamı D02/D04/D05 araştırmasında sınanacak. Bütün rakamlar sentetiktir.

## 1. Birikim hedefiyle günlük plan

Kullanıcı birikim tutarını ve gerekiyorsa hedef tarihini seçer. Simülasyon bu payı harcanabilir para dışında tutarak bugünün ve sonraki günlerin planını çıkarır. Birikim ayrı hesaba aktarılmışsa transferi iki kez saymamak gerekir. Bugünkü tutarın gelecekteki günlere de aynen uygulanması yerine kullanılabilir bakiye, vade ve gelir gününe göre yeniden hesaplanır. Kullanıcı harcama yapınca, planı değiştirince veya gelir gecikince sonraki günler yeniden hesaplanır. Birikim hedefi vadelere sığmıyorsa fark ve tarih gösterilir, hedefi değiştirme kararı kullanıcıda kalır.

[600 TL’lik görev kartında](../research/R01-competitor-tasks.md#test-kartı-ve-beklenen-sonuç) 30 TL bugün birikime ayrılırsa, 5. günkü zorunlu ödeme korunurken ilk beş güne dağıtılabilecek ek harcama toplamı 20 TL’dir. Aşağıdaki tutarlar bu toplamı kullanan örnek bir plandır.

| Gün | Planlı olay | Örnek ek harcama | Gün sonu harcanabilir bakiye |
|---|---|---:|---:|
| 1 | 30 TL birikime ayrıldı | 10 TL | 560 TL |
| 2 | 100 TL ulaşım | 0 TL | 460 TL |
| 3 | — | 5 TL | 455 TL |
| 4 | 150 TL planlı etkinlik | 0 TL | 305 TL |
| 5 | 300 TL zorunlu ödeme | 5 TL | 0 TL |
| 6 | 600 TL burs bu gün gerçekleşirse | 40 TL | 560 TL |
| 7 | — | 30 TL | 530 TL |
| 8 | 120 TL temel gider | 30 TL | 380 TL |

Burs yatmadan 6–8. gün tutarları koşullu plandır. Tablo kalan bakiyeyi gösterir. Yalnız bugünün üst sınırını soran kullanıcıya ilk beş gündeki 20 TL’nin tamamını bugün kullanma seçeneği ve bunun sonraki günlere etkisi gösterilebilir.

## 2. Açığı bilerek harcama ve uyarı eşiği

Harcama simülasyonu önce geçerli eşik ile aday tutarı karşılaştırır:

- **Eşiğe ulaştın** — Bu tutarı harcarsan belirtilen günde harcanabilir bakiye sıfıra iner.
- **Eşiği aştın** — İlk açık tarihi, o günkü eksik tutar ve etkilenen ödeme görünür. İncelenen ufukta ek paraya en çok hangi tarihte ihtiyaç duyulduğu ayrıca gösterilebilir.

Uyarıda “bu noktada durup planı gözden geçir” anlamı taşınır. Kullanıcı senaryoyu incelemeye devam edebilir. Kredi kartının kullanılabilir limiti ayrı bir gösterge olarak ele alınır. Kartla yapılan senaryoda ilgili ekstre ödemesi tarihli yükümlülüktür. Gelir, gerçekleşene kadar koşullu kalır.

**İlk uyarı örneği:** “Açık vermeden harcayabileceğin tutar 50 TL. 100 TL harcarsan 5. günkü zorunlu ödemede 50 TL eksik kalır.” Harcama 50 TL ise, “5. gün elinde 0 TL kalır” gösterilir.

**Gelecek aylar için bağımsız sentetik örnek:** 50 TL açık sonraki aylara taşınıyor. Tutarların tümü ay kapanışı örneğidir. Ay içindeki ödeme sırasının doğurabileceği daha erken açığa günlük planda bakılır.

| Dönem | Beklenen gelir | Planlı ödemeler | Gelir eksi ödemeler | O tarihe kadar karşılanmamış tutar |
|---|---:|---:|---:|---:|
| Başlangıç | — | — | — | 50 TL |
| Sonraki ay | 600 TL | 560 TL | +40 TL | 10 TL |
| Takip eden ay | 600 TL | 670 TL | −70 TL | 80 TL |

İkinci ayın kendi ödemeleri, o ayın beklenen gelirini 70 TL aşıyor. Önceki aydan kalan 10 TL ile toplam ihtiyaç 80 TL. Kapanış açıkları toplanmaz, her dönem önceki kapanıştan devam eder. Gelir veya yükümlülük eksikse yalnız verilen varsayımlarla koşullu sonuç gösterilir. Faiz ve ücret, bu örneğe dahil edilmemiştir.

## 3. Ek harcama olmadan oluşan açıkta asgari plan

Ekran, aday harcama 0 TL iken ilk açık gününü ve gereken tutarı önce gösterir. Sonra öğrencinin belirlediği temel yemek, ulaşım, barınma, sağlık ve zorunlu ödemeleri koruyarak esnek kalemleri belirler. Katalog boşken öğrencinin kendi tutarlarıyla çalışır. Erteleme, kaldırma veya gerçekten uygulanabilir daha düşük maliyetli bir seçenek için hangi güne ne kadar etkisi olduğunu gösterir. Zorunlu ödemenin vadesi, değiştirilebildiği bilgisi kullanıcıdan gelirse yeni senaryoda değişir.

- **Açık kapanabiliyorsa.** Burs 10. güne gecikirse 8. günde 70 TL açık vardır. Öğrenci 150 TL’lik etkinliği esnek işaretler ve ertelerse, korunan ödemeler sonrası 8. günde 80 TL kalır. Etkinliğin yeni tarihi hesap ufkundaysa gider o güne taşınır.
- **Açık kapanamıyorsa.** Aynı gecikme örneğine 7. gün 110 TL zorunlu ilaç gideri eklenirse, etkinlik ertelendikten sonra 8. günde hâlâ 30 TL eksik kalır. Ekran “Temel giderlerle 8. gün 30 TL eksik” der. Bu planın ek para gerektirdiği açık kalır.

## İlk ekranda gerekecek bilgi adayları

- Başlangıç için eldeki kullanılabilir para ve sonucu görmek istediği tarihe kadarki gelir/giderlerin günü ile tutarı. Tarih veya tutar eksikse kullanıcı bunu belirtebilmeli.
- Aynı gün gelir ve vade varsa sıralama yalnız sonucu etkilediğinde sorulur. İki olayın sırası bilinmiyorsa iki koşul, daha fazla olayda bilinen sıraya uyan olası sonuçlar gösterilir. Kısa hesap aynı günkü zorunlu vade bilgisini görünür tutar. Tutar veya tarih bilinmeyen burs hesaba geçmiş para gibi görünmez.
- Birikim hedefi seçildiğinde tutar ve ne zaman ayrılacağı sorulur. Kullanıcı kartlı senaryo açarsa boş kart limiti ve ilgili ekstre ödemesinin tutarı/vadesi ayrı gerekir.
- Ek harcama olmadan açık varsa kullanıcı, hangi planlı giderlerin ertelenebildiğini belirtebilir. Vadesi ve tutarı bilinen temel ödemeler korunur.

Bu soru listesi R03/R07 için adaydır. [İlk kullanım akışı](FIRST_USE_QUESTION_FLOW.md) soruları, dalları ve örnek sonuç metinlerini tarif eder. [İlk hesap ve defter testleri](../research/R04-first-screen-ledgers.md) aynı gün sırası, kart ve birikim hedefi çakışmalarına karşı örnek verir.

## Araştırma kontrolleri

- Birikim hedefi, bugünün ve sonraki günlerin bütçesini doğru değiştirmeli. Aynı tutar bir transfer ve hedef olarak iki kez düşülürse, test başarısız.
- Eşik altında, tam eşikte ve eşik üstünde farklı bakiye ve mesaj görünmeli. Uyarı gösterildikten sonra planın etkisi incelenebilmeli.
- İlk açık ile sonraki aylardan kalan açık tarihle ve tutarla izlenebilmeli. Gelecekteki gelir, bugünkü para gibi sunulursa test başarısız.
- Asgari plan esnek harcamalar ertelendiğinde kalan farkı yeniden hesaplamalı. Temel ihtiyaç iskonto edilirse veya kalan açık görünmezse test başarısız.
- R03 girdileri ve esnek kalemlerin nasıl belirtildiğini, R04 tarihli hesabı, R05 uygulanabilir önerileri, R07 mesajların anlaşılmasını inceler.
