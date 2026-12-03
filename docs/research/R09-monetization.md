# R09 — Gelir modeli ve ürün ekonomisi

**Durum:** IN_PROGRESS
**Çalışma tarihi:** 2026-12-03
**Öncül paketler / kararlar:** R01, R10, R11 / D02, D10, D11, D12
**İnceleyen / tarih:** Bağımsız inceleme açık.

## 1. Yönetici özeti

Öğrenciye ilk harcama cevabını üreten kişisel çekirdeğin ücretsiz olduğu bir araştırma tabanı, gelir alternatiflerini aynı koşulda karşılaştırmayı sağlar. Rakip paketleri fiyatlama biçimi hakkında bilgi verir. UniPeg için ödeme, yenileme ve kurum alımı henüz gözlenmedi.

## 2. Araştırmanın kapsamı

Tüketici aboneliği, kurum lisansı, şeffaf fırsat/komisyon ve gelir olmadan çalışma. Bölge, vergi, kur, platform ve operasyon farklılıkları ayrı değişkenlerdir.

## 3. Araştırma soruları

Hangi ek değer için öğrenci daha önce ödeme yaptı? Ücretsiz ikameye göre hangi görev daha iyi? Kurumda bütçe sahibi kim? Kesinti, destek ve yenileme ile katkı ne olur? Sponsorlu bir fırsat hangi mali karar ve verilerden ayrı tutulur?

## 4. Mevcut çözümler

Actual Budget ve FlyBudget ücretsiz ikame, PocketSmith ve Goodbudget ücretsiz/ücretli plan örneği. YNAB öğrenci tanıtımı dönemsel ücretsiz erişim veriyor. Blackbullion bir kurumsal teklif örneği. İlan edilmiş teklif, kullanıcının işlemi veya kurum sözleşmesi için kanıt sayılmaz.

## 5. Bilimsel, teknik veya ticari kaynaklar

R01 sicilindeki S007, S012, S021–S026 ürün kanıtı olarak kullanıldı. S046–S047 resmî mağaza koşulları. Ödeme isteği açısından birincil öğrenci/kurum davranış verisi açık.

## 6. Doğrulanmış bulgular

S046 Apple üyelik sayfası yıllık 99 ABD doları veya bulunduğu yerde yerel tutarı listeliyor. Küçük işletme programı koşullu %15 oranı açıklıyor. S047 Google Play otomatik yenilenen abonelik için %15 listeliyor. Uygulanacak oran, plan ve dağıtım koşulu değişebilir.

## 7. Alternatif yaklaşımlar

| Model | Kimin hangi değer için ödeyebileceği | İlk geçerli kanıt |
|---|---|---|
| Gelir yok | Kişisel çekirdek sürdürülür | Zorunlu gider ve bakım emeğinin doğrulanması |
| Ücretsiz çekirdek ve ücretli ek | Ek kurtarma veya çok cihaz talep eden öğrenci | Önceki ikame harcaması, sonrasında ayrıca izinli davranış testi |
| Kurum lisansı | Öğrenci desteği sağlayan kurum | Bütçe sahibi, alım süreci, gerekli hizmet ve ayrılan kaynak |
| Fırsat veya komisyon | Yönlendirme isteyen işletme | Açık etiket, bağımsız karar sırası, ayrı izin ve operasyon hesabı |

## 8. Avantajlar ve dezavantajlar

Abonelik yinelenen gelir potansiyeli taşır, ücretsiz ikame ve düşük tekrar kullanım karşı kanıttır. Kurum lisansı kullanıcı payını kaldırabilir, tedarik döngüsü ve kişisel veri baskısı yaratabilir. Fırsat geliri ücretsiz kullanımı finanse edebilir, güven ve sıralama çıkar çatışması getirir.

## 9. Maliyet etkileri

[Sentetik katkı hesabı](../finance/COST_MODEL.md) üç kullanım senaryosunu, iki mağaza kesintisini ve sıfır gelir olasılığını karşılaştırır. Sentetik 60 TL fiyat bir satış veya piyasaya çıkış önerisi değildir. Gerçek sabit maliyet, vergi, iade, kur, lisans, emek ve moderasyon henüz ölçülmedi.

## 10. Teknik ve ticari riskler

Kullanıcı mali açığından hedefleme yapmak, sponsorun güvenli harcama kararını etkilemesi, ücretsiz çekirdeğin fiyat duvarı arkasında kalması ve kurumun bireysel veriye erişim beklentisi. Prototip incelemesinde ticari akış olmadan aynı hesap sonucu, aynı açıklama ve aynı temel seçeneklerin görülebildiği kontrol edilir. AP03 ve R10 geçerli.

## 11. Sınır durumları

Sıfır ödeme, destek maliyetinde sıçrama, iade veya kesinti farkı, mahallî karşılanabilirlik, kampüs verisinde eski fiyat, sponsorun en üst sonuç istemesi ve kurumun kişisel rapor talebi.

## 12. Önerilen yaklaşım

Ödeme iddiasından önce ücretsiz ikameyi ve ek değeri sınayan görüşme maddelerini tut. Geçmiş fiilî ödeme, kendi beyan ettiği ilgi ve daha sonra ayrı izinle ölçülecek gerçek davranış için ayrı kayıt alanları kullan.

## 13. Önerinin gerekçeleri

Rakip planları modelin varlığını gösteriyor. Ücretsiz rakipler, kâğıt/defter ikamesi ve düzensiz kullanım ihtimali ödeme tahminini zayıflatıyor. Fiilî tekrar kullanım ve ek işlev için ödeme kanıtı geldiğinde katkı senaryosu yeniden hesaplanır.

## 14. Diğer araştırmalarla bağımlılıklar

R01 ikame ve ülke kanıtı, R05 sponsor etkisinden bağımsız hesap, R10 veri amacı, R11 teknik ve operasyon maliyeti, R12 kanal erişimi ve yerel destek.

## 15. Proje sahibinin karar vermesi gereken konular

D11 gelir hipotezi ve ücretsiz sınır, D02 sürüm kapsamı, D12 harcama üst sınırı. Herhangi bir ödeme testi, ödeme sağlayıcısı veya sözleşme için yetki ayrıca gerekir.

## 16. Kabul kriterleri

Düşük/orta/yüksek ve sıfır gelir senaryoları tekrar hesaplanabilir. Bölge ve mağaza koşulları kayıtta belirtilir. Ödeme beyanı ile davranış kanıtı karışmaz. Sponsor etkisi ve veri sızıntısı test edilir. Bağımsız inceleme kaydedilir.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Öğrenci talebi, yenileme, kurum bütçesi ve satış süresi, gerçek kesinti, maliyet ve kanal ölçümü açık. Her pilot için vergi/ödemeye ilişkin koşullar ürün, şirket ve ülke belirlendiğinde doğrulanır.

## 18. Kaynakça

[Kaynak sicili](../evidence/SOURCE_REGISTER.md), R01 S007, S012, S021–S026 ve mağaza S046–S047. [Maliyet modeli](../finance/COST_MODEL.md).
