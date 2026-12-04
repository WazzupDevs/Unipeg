# Kapalı beta öncesi kontrol ve araştırma ölçümü

4 Aralık 2026. Durum kaydı ve sentetik görevler. Ürün için test edilen sürüm henüz yok.

## Hangi iş ne zaman?

| Aşama | Hazır olan | Kalan ve kabul kanıtı |
|---|---|---|
| Gönüllü keşif formu | Yayımlanan bağlantı, iki yanıt dalı ve ortak kapanış denenmiş. | Dağıtım sahibi yapar. Beta kullanmamış kişilerin yanıtları keşif olarak raporlanır. |
| Tasarım ve hesap incelemesi | Önceki ikinci yöntem kontrolü, [V1 kapsam önerisi](../design/V1_BETA_PROPOSAL.md) ve aşağıdaki kontrol listesi. | Ayrı değerlendirici aynı girdileri önce beklenen cevabı görmeden hesaplar. Tarih, pay, ilk açık ve varsayımdaki farkları işaretler. Açık bulgular yol haritasına işlenir. |
| Yetkili araştırma prototipi | Ekran metni ve davranış taslağı. | İnceleme sonrasında prototip kapsamı belirlenir. Uygulama geliştirme yetkisi ayrı. |
| İlk cihaz daveti | A01–A12 ölçütleri ve cihaz sınamaları hazır. | İzinli ve sürümü kayıtlı derlemede çevrimdışı ilk açılış, kapanıp açılınca aynı defter, faiz/kur varsayımı, dil değişimi, yedekleme ve silme sınırı. Kritik hata varken öğrenciye derleme gönderilmez. |
| Kapalı beta | İlk ve ikinci oturum planı. | İzinli erişim, aynı sentetik görevle ilk cevap ve farklı bir gün ikinci görev. Yayın değerlendirmesinde araştırma ve cihaz kanıtı ayrı. |

[Bağımsız inceleme görevleri](BETA_REVIEW_TASKS.md), beklenen sonuçlardan ayrı okunabilir. [Masa başı çapraz kontrol](../management/BETA_CALCULATION_AUDIT.md) örneklerin sonuç ve tasarım etkisini kaydeder.

## Yeniden hesaplanabilir örnekler

Her satır bağımsızdır. Tutarlar sentetik TL. Diğer günlerde ek olay yok. Ekran metni adaydır. İkinci değerlendiriciye yalnız girdi sütunu önce verilir.

| Girdi | Beklenen sonuç | Kontrol |
|---|---|---|
| Bugün 300. 5. gün zorunlu 250. Aday gider 50. | Bugünkü pay 50. Aday sonrası 5. gün 0. Açık yok. | Sıfıra inme ve açığa düşme farklı. A04/A05. |
| Bugün 250. 5. gün zorunlu 280. Aday yok. | 5. gün 30 açık. Aday olmadan da vade karşılanamıyor. | İlk uyarı, gider planı çalışma durumu. A04/A05. |
| Bugün 120. 1. gün gider 30. 3. gün beklenen 100 ile zorunlu 130 aynı gün ve sıra bilinmiyor. | 3. gün kapanış 60. Gelir önce gelirse vade karşılanır. Gider önceyse vade anında 40 açık. | Açılış 120 ve 3. gün koşulu ayrı kalır. A03/A04. |
| Bugün 350. 2. gün gider 120, 4. gün etkinlik bedeli bilinmiyor, 5. gün zorunlu 100. | 2. günde 230 kesin. Aday harcama olmayan senaryoda 5. gün 130 eksi etkinlik tutarı. 130 aşılırsa 5. gün veya önce açık. | Boş tutar 0’a dönüşmez. A03/A04. |
| Bugün 300. 5. gün zorunlu 250. 30 bugün birikime ayrılmış, bu tutar henüz açılışta düşülmemiş. | Harcama payı 20. Açılış 270 olarak yenilenir ve birikim bu yeni açılışa zaten işlenmişse sonuç yine 20. | Aynı ayırma iki kez düşülmez. A03/A04. |
| Bugün 300. 1. gün 300 zorunlu. 2. gün 100 temel gider ve 70 ertelenebilir etkinlik. Etkinliği kapsam dışına al. | İlk açık 2. gün. Etkinlikle 170 açık, ertelenince 100 açık. | Harcama önerisinden sonra kalan temel ihtiyaç görünür. A05. |

Ayrı cihaz turunda aynı sentetik defteri Türkçe, İngilizce ve Almanca okuyup tarihsel olay ve sayısal çıktıyı karşılaştır. Uygulamayı ağ yokken yeniden aç. Yedekleme/geri dönüş politikası seçildiyse yalnız sentetik derlemede yeniden aç, sil ve geri yükle. Sürüm, cihaz, işletim sistemi, sonuç ve kanıt bağlantısı kaydedilir. Yaşanan gerçek mali olaylardan, banka ekranından ve kişisel mali tutardan test girdisi alma.

[İlk cihaz kabul listesi](FIRST_DEVICE_ACCEPTANCE.md) BT01–BT06, çevrimdışı çekirdek, mahremiyet, geri dönüş ve silme için cihazda yapılacak adımları verir.

## Form ve beta ölçümünü ayır

| Kayıt | Payda | Aktarılacak özet |
|---|---|---|
| Keşif formu | Kapalı beta kullanmadığını belirten ve ilgili soruyu yanıtlayan kişi. | Kararın kaç kez gündeme geldiği, mevcut yöntem ve zorluk. Atlanan cevap ve ilgili madde paydası ayrı. |
| İlk görev | Aynı sentetik göreve başlayan gönüllü kişi. | Yardımsız doğru tutar, vade ve varsayım sayısı. Yardımlı, yarım kalan ve yanlış cevap ayrı. |
| İkinci görev | İlk görevi bitiren, takibe rıza veren ve yedi günlük penceresi tamamlanan kişi. | Başka bir günde ayrı harcama kararı, izlenemeyen kişi ve ölçüm kaynağı. Öz bildirim ve gözlenen olay ayrı. |

Beta erişimi veya ücretli ürün talebi toplam form yanıtından çıkarılmaz. Kayıtlarda yalnız izinli, kimliksiz sonuçlar ve toplu sayılar kullanılır. Cihaz kabul kaydında yanlış para, yanlış açık veya tarihe rağmen kesin sonuç, defter kaybı ve izinsiz veri açıklaması varsa düzeltme ve tekrar kanıtı gerekir. [Kapalı beta planı](../management/CLOSED_BETA_PLAN.md) · [Kabul ölçütleri](ACCEPTANCE_CRITERIA.md)
