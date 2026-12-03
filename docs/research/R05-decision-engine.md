# R05 — Karar ve yaşam optimizasyon motoru

- **Durum** — IN_PROGRESS
- **Çalışma tarihi (TSİ)** — 2026-12-03
- **Kararlar** — D02, D04, D05, D08.
- **İnceleme** — Ön karşılaştırma ve sentetik aritmetik hazır. R02/R04 sentezi ve bağımsız inceleme açık.

## 1. Yönetici özeti

İlk karar ekranı, tarihi ve açığı hesaplayıp kullanıcı için nelerin değişeceğini anlatabilir. Plan korunarak yapılabilecek, gelire bağlı ve mevcut açığı kapatmayan seçeneklerin ayrı etkileri gösterilir. İlk karşılaştırma için küçük kural kümesi, tercih sıralaması ve kısıtlı optimizasyon açık.

## 2. Araştırmanın kapsamı

Kişisel fiyatla plan değişimi, birikim ve temel gider kısıtı, katalog boşken uygulanabilir seçenekler, açıklamanın bileşenleri. Sentetik vade ve kart hesapları R04’ten alınır. Ürün kodu, gerçek yerel katalog ve bağımsız karar motoru ölçümü bu turda kapsam dışıdır.

## 3. Araştırma soruları

- Hangi kural en az girdiyle doğru ve anlaşılır seçeneği gösterir?
- Kullanıcının sabit tuttuğu plan veya temel ödemeyle çelişen seçenek nasıl elenir?
- Bir seçeneğin gelir günü veya bilinmeyen kişisel fiyata bağlı olduğu nasıl korunur?
- Birden fazla uygun seçeneğin farklı tercihleri koruması nasıl açıklanır? Büyük seçenek sayısı ve eşitlikler nasıl sınanır?

## 4. Mevcut çözümler

R01’deki tarihli rakip tahminleri finansal sonucu gösterebiliyor. CFPB çizelgesi ve defter, seçeneklerin el ile karşılaştırılmasını sağlıyor. Bu inceleme rakiplerin öneri alanının tamamını sınamadı. [R01 kıyası](R01-repeatable-benchmark.md)

## 5. Bilimsel, teknik veya ticari kaynaklar

R01 ve R04 kaynakları ve [R02 davranış bulguları](R02-behavioral-economics.md) kullanıldı. Bu paketin yeni bulgusu karşılaştırmalı tasarım ve sentetik hesap.

## 6. Doğrulanmış bulgular

Sentetik kartta bugün 100 TL harcama 5. gün 50 TL açık çıkarırken, kullanıcı tarafından bilinen 40 TL alternatif aynı gün 10 TL bırakıyor. Ertelemede hesap yeniden yapılıyor ve gelir varsayımı açıklamayı değiştiriyor. Burs geciktiğinde bir harcamayı iptal etmek tek başına 8. gündeki 70 TL açığı kapatmıyor. [Defter ve seçenek tablosu](../design/FIRST_DECISION_OPTIONS_AND_TEST.md#seçenek-ölçütleri-ve-örnek-hesap)

## 7. Alternatif yaklaşımlar

| Yaklaşım | Uygulama adayı |
|---|---|
| Küçük kural kümesi | Kullanıcının verdiği fiyat ve tarih seçeneklerini ayrı hesapla. Çelişeni ele, kalanların etkisini göster. |
| Tercihe göre sıralama | Örneğin etkinliği koruma ve ilk açığı azaltma tercihlerini kullanıcıya sor. Aynı kısıtları uygulayıp hesapla. |
| Kısıtlı optimizasyon | Çok sayıda esnek gider ve tarih bir araya geldiğinde uygulanabilir kombinasyonları araştır. |

## 8. Avantajlar ve dezavantajlar

Küçük kural listesinin kaynağı ve etkisi izlenebilir ancak karmaşık kombinasyonlar dışarıda kalabilir. Ağırlıklar farklı amaçları sıralayabilir ve ek giriş gerektirir. Optimizasyon daha geniş alan tarayabilir ve çözümün öğrenci dilinde açıklanması ayrı çalışma gerektirir.

## 9. Maliyet etkileri

İlk kıyas kâğıt örneği olarak doğrulandı. Gerçek hesap süresi, seçenek sayısına göre işlem maliyeti ve cihaz ölçeği ölçülmedi. Harici katalogdan gelen alternatiflerin tazelik ve kullanım hakkı maliyeti R06’da açık.

## 10. Teknik ve ticari riskler

Temel gideri kesen öneri, kullanıcıya ait olmayan fiyat, senaryoda beklenen paranın garantili sayılması, sosyal tercihin skor içinde kaybolması ve sponsor sıralaması. Kullanıcı kilitleri ve veri dayanağı her alternatifte izlenmeli.

## 11. Sınır durumları

E02 boş katalog, E05 eksik fiyat, E08–E09 gelir zamanı, E11–E13 ilk açık ve temel ihtiyaç, E18 kart. Uygun olanağın bulunmadığı durum boş seçenek yerine kalan açık tarihi ve tutarıyla açıklanır.

## 12. Önerilen yaklaşım

Küçük kural kümesini ilk kıyas için çalış. Her seçenekte etkilenmiş ödemeyi, tarihi, tutarı ve koşulu göster. İhtiyaç kalırsa diğer iki yöntem aynı girdilerle karşılaştırılır. [Ekran örneği ve kıyas protokolü](../design/FIRST_DECISION_OPTIONS_AND_TEST.md)

## 13. Önerinin gerekçeleri

Dört senaryonun her biri olay defterine bağlanabiliyor. Öğrenciye tek doğru seçenek dayatılmadan zaman, maliyet ve plan tercihi görünür. Kural yaklaşımı kısıtlı örnekte yeterli olsa da daha fazla esnek kalem ve tarih gerektiren görevde yetersiz kalabilir.

## 14. Diğer araştırmalarla bağımlılıklar

R02 dil ve özerklik, R04 ödeme hesabı, R06 veri ve R07 test. Alternatifin güvenliği, kaynak günü ve kullanıcı tercihleri R03/R06/R10 ile izlenir.

## 15. Proje sahibinin karar vermesi gereken konular

D05 sıralama ve yöntem, D02 ilk sürümde gösterilecek seçenek sayısı, D08 ortak etkinlik kapsamı. Bu çalışma yöntem kararı veya kodlama yetkisi oluşturmaz.

## 16. Kabul kriterleri

- [x] Dört referans seçenek, koşul ve korunan kalemlerle hesaplandı.
- [x] Açık devam ettiğinde ve katalog boşken beklenen sonuç yazıldı.
- [ ] Birden çok esnek gider, eşit seçenek, gecikme ve düzeltme kontrollü kullanıcı/uygulama kıyası.
- [ ] Bağımsız inceleme, R02/R04 sentezi ve yöntem kararı.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Sıralama puanı, gerçek görev kapsamı, öncelik ölçeği, hesap performansı ve uzun vadeli etkiler açık. Öğrencinin hangi alternatif anlatımını tercih edeceği ölçülmedi.

## 18. Kaynakça

[R01](R01-product-market.md), [R02 ve kaynakları](R02-behavioral-economics.md), [R04 defterleri](R04-first-screen-ledgers.md), [sentetik seçenekler](../design/FIRST_DECISION_OPTIONS_AND_TEST.md).
