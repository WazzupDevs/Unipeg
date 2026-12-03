# R12 — Global lansman ve organik büyüme

**Durum:** IN_PROGRESS
**Çalışma tarihi:** 2026-12-03
**Öncül paketler / kararlar:** R01, R06, R09 / D01, D06, D10, D11, D13
**İnceleyen / tarih:** Bağımsız inceleme açık.

## 1. Yönetici özeti

Sakarya Esentepe ve Frankfurt Westend iki somut kampüs örneği. İlkinde yerel araştırma bağlamı, ikincisinde açık tarihli menü var. Her ikisinde de izinli öğrenci erişimi, veri yeniden yayın hakkı ve kullanım davranışı açık.

## 2. Araştırmanın kapsamı

Masa başı ülke/kampüs kıyası, reklam harcaması olmadan içerik taslağı, araştırma ve mağaza testinin ayrı kapıları.

## 3. Araştırma soruları

Aynı harcama sorusu iki kampüste anlaşılır mı? Kanala bağımlı erişim, ilk anlamlı cevap ve ikinci karar nasıl gözlenir? Dil, saat, gider türü, mağaza koşulu ve içerik doğrulaması sahayı nasıl değiştirir?

## 4. Mevcut çözümler

Öğrenci toplulukları, kampüs hizmet sayfaları ve kısa video platformları olası erişim yüzeyleri. R01'de açık rakiplerin denemeleri ve bölge kısıtları erişim doğrulamasının neden gerekli olduğunu gösteriyor.

## 5. Bilimsel, teknik veya ticari kaynaklar

S014–S020 nüfus, finans yapısı ve pazar bağlamı. S033–S035 kampüs işletmecisi kaynakları. S048–S051 resmî içerik API ve mağaza test koşulları.

## 6. Doğrulanmış bulgular

S048 TikTok'un Denetimsiz Direct Post istemcilerinde görünürlüğü özel düzeyle sınırladığını gösterir. S049 YouTube, ek kota için uyum denetimi sürecini açıklar. S050 uygun yeni kişisel Google Play hesabı için üretim erişimine başvurmadan önce 12 kapalı test kullanıcısı ve kesintisiz 14 gün şartı belirtir. S051 ilk haricî TestFlight derlemesi için inceleme sürecini tanımlar. Bu koşullar mevcut hesap erişimini veya mağaza onayını göstermez.

## 7. Alternatif yaklaşımlar

| Aday | Elde olan | Karar öncesi doğrulanacak |
|---|---|---|
| Sakarya Esentepe | Yazılı Türkçe akış ve kurumun kampüs yemek sayfası. | Rıza ve erişim, güncel/yeniden yayımlanabilir fiyat, destek saati. |
| Frankfurt Westend | Tarihli ve öğrenci koşullu işletmeci menüsü, Alman öğrenci araştırması. | Almanca metin ve yerel moderasyon, erişim, lisans ve kanal. |
| İki kampüs kıyası | Ortak sentetik görev, iki farklı yerel takvim. | Aynı saha ve dil kalitesi, iki tarafta yeterli izinli örneklem. |
| Sonraki ülke adayları | Fransa/İrlanda ulusal anketi, ABD ayrı mali ölçüler, Rusya sınırlı HSE örneği. | Eşdeğer kampüs ve giriş kanalı, dil, destek, dağıtım ve hukuk. |

## 8. Avantajlar ve dezavantajlar

Tek kampüs operasyonu daraltır ve yerel bağlama aşırı uyum riski taşır. İki kampüs çeviri ve takvim varsayımlarını sınar. Erişim ve maliyet nedenleriyle örnekler karşılaştırılamayabilir. Kampüs fiyatı kullanmayan sentetik kart daha kolay yeniden üretilebilir, yerel fiyat işlevini ölçmez.

## 9. Maliyet etkileri

Reklam harcaması olmadan tasarlanan deneyde çeviri, kaynak kontrolü, metin ve video, onam, destek ve moderasyon emek saati olarak izlenir. Mağaza üyeliği, kapalı test ve uygulama inceleme süresi araştırma giderinden ayrı kaydedilir.

## 10. Teknik ve ticari riskler

Bir içeriğin gerçek fiyatmış gibi dolaşması, takipte kişisel mali verinin görünmesi, yetkisiz kurum logosu kullanımı, otomatik gönderinin denetime takılması ve ilk ilginin tekrar kullanımla karıştırılması. İçerik kaynak doğrulaması, asgari araştırma kaydı ve ayrı ayrı kanal sayımları kullanılır.

## 11. Sınır durumları

Kanala izin yok. Yeterli katılımcıya erişilemiyor. Haftaya tarife değişiyor. Öğrenci yalnız sosyal videoyu görüyor. Tekrarlı görüntüleme tekilleştirilemiyor. Mağaza testinin hesabı veya erişim şartı bilinmiyor.

## 12. Önerilen yaklaşım

D13 için Sakarya ve Frankfurt'u aynı ölçüm kartında açık tut. İlk araştırma adayında fiyat veri tabanı boşken yetki dahilinde sentetik görevle karar anlaşılırlığını ölç. İçerik taslakları ve ölçüm sözlüğü [pilot kartında](../design/PILOT_RESEARCH_AND_CHANNELS.md).

## 13. Önerinin gerekçeleri

Sakarya için Türkçe çalışma yükü taslakta düşük görünüyor. Frankfurt'un tarihlenmiş kaynağı veri biçimi hipotezini sınar. Saha erişimi ikisi için de kanıtsız. Dil ve veri izinleri tersine bulgu üretirse sıralama değişebilir.

## 14. Diğer araştırmalarla bağımlılıklar

R01 segment ve kullanıcı kanıtı, R06 yayın/atfın kapsamı, R09 bütçe, R10 onam/hesap/mağaza, R11 dağıtım ve R07 anlamlı ilk cevap.

## 15. Proje sahibinin karar vermesi gereken konular

D13 ilk pazar ve kanal, D01 segment, D06 yayın hakkı ve D10 veri akışı. Araştırma katılımı, platform gönderisi ve mağaza dağıtımı ayrı yetki adımları.

## 16. Kabul kriterleri

Adaylar aynı kampüs ölçütlerinde belgelenir. İlk anlamlı cevap ve başka gündeki ikinci karar ölçüsü ayrı paydalı kaydedilir. Saha erişimi, kaynak izni, dil ve destek gerçek durumla doğrulanır. Sonuç bağımsız incelemeye girer.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Gerçek kanal erişimi ve ilk/ikinci kullanım, pazar puanı, kurum daveti, mağaza hesabı türü, Instagram/X API ve güncel hesap koşulları, çok dilde çıkış kontrolü açık. Sosyal paylaşım veya gerçek kullanıcı edinimi yapılmadı.

## 18. Kaynakça

[Kaynak sicili](../evidence/SOURCE_REGISTER.md), S014–S020, S033–S035, S046, S048–S051. [Ülke kanıtı](R01-country-evidence.md).
