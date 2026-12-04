# Maliyet modeli

**Durum:** Araştırma çerçevesi ve sentetik hesap. Sağlayıcı koşulları 3 Aralık 2026 gözlemi, gerçek kullanım maliyeti ölçülmedi.

| Senaryo | Değişkenler | Ölçüm |
|---|---|---|
| Kullanıcısız | Zorunlu servis, alan adı, dağıtım/mağaza, minimum saklama, güvenlik | Aylık yinelenen zorunlu işletme kalemleri. Tek seferlik ücretler ayrı. |
| Sadece kişisel cihaz | Kurulum, yerel hesap, isteğe bağlı destek | Kullanıcı başı sunucu isteği ve kişisel verinin aktarımı. |
| Aktif ücretsiz | Uzak özellik istekleri, depolama, trafik, kırılım, destek, moderasyon | Aktif kullanıcı başı ve özellik başı maliyet. |
| Pilot katalog | Kaynak lisansı, doğrulama, editör saati, veri yenileme ve paket | Kampüs başı güncelleme ve toplam dağıtım maliyeti. |
| Ani trafik | Günlük zirve, limit, cached yanıt, paket boyutu, kuyruk | Zorunlu kota aşımı, kesinti ve en kötü maliyet. |
| Uzun süre gelir yok | Bütün zorunlu giderler, bakım emeği, kalıcılık ve çıkış | Kaç dönem karşılanabilir, hangi opsiyonel katman hangi koşulda durur. |

Bir dönem maliyeti = sabit nakit + kullanım miktarı × birim fiyat kalemleri + lisans/operasyon + destek/moderasyon. Emek saatlerini ayrıca göster. Katkı = dönem geliri − mağaza/ödeme kesintisi − geri ödeme − vergi yükü varsayımı − ilgili değişken maliyet. Çifte sayımı önle. Baz, alt ve stres senaryolarında ülke, para birimi, tarih ve kaynak belirtilir.

R11 sağlayıcı fiyatı, kota, duraklatma ve çıkış yolunu araştırır. R09 ödeme, ticari marj ve maliyet sınırını değerlendirir. D11/D12 onayından önce harcama taahhüdü verilmez.

## Uzak kullanım hassasiyeti

| Model | Belge veya varsayım | Sonuç ve sınır |
|---|---|---|
| Yerel kişisel çekirdek | Ağ zorunlu olmayacak şekilde tasarlanır | 0 zorunlu çalışma zamanı sunucu isteği hedefi. Dağıtım, destek, test ve mağaza ayrı. |
| Supabase Free | S044, 500 MB veritabanı ve 50.000 MAU plan listesi, hareketsizlikte duraklatma ihtimali | Uzak özelliklerin hizmet garantisi, çağrı/çıkış trafiği ve yedek yükü ölçülür. |
| Firestore Free | S045, tek uygun veritabanı, 50.000 okuma/gün ve 20.000 yazma/gün | Ölçü, kullanıcı değil belge işlemi. Yedek ve geri yükleme için ücretsiz kullanım yok. |

Firestore için sentetik yük, uzaktan aktif kişi başına günde 12 belge okuma ve 3 yazma. Silme, dinleyici tekrarları, yeniden deneme, dizin ve çıkış trafiği modele dahil değil.

| Uzak özellik kullanan kişi/gün | Okuma/gün | Yazma/gün |
|---:|---:|---:|
| 100 | 1.200 | 300 |
| 1.000 | 12.000 | 3.000 |
| 5.000 | 60.000 | 15.000 |

Son satır belgelenen günlük ücretsiz okuma kotasının %120'si. Bu yükte gerçek işlem sayısı, hizmetin kota davranışı ve fiyat ayrıca ölçülür. Bu tablo Firestore'un seçildiğini veya faturalama açıldığını göstermez.

## Tüketici geliri hassasiyeti

Aylık sentetik değerler. 60 TL brüt fiyat, %15 kesinti, 0,40 TL/ay aktif kişi başına ortak maliyet, 4 TL/ay ödeyen başına ayrı ek maliyet, 300 TL/ay sabit gider. Tutarlar pazar veya sağlayıcı tahmini değildir.

| Aylık aktif | Ödeyen | Kesinti sonrası gelir | Örnek gider | Katkı |
|---:|---:|---:|---:|---:|
| 100 | 2 (%2) | 102 TL | 348 TL | −246 TL |
| 1.000 | 50 (%5) | 2.550 TL | 900 TL | 1.650 TL |
| 10.000 | 800 (%8) | 40.800 TL | 7.500 TL | 33.300 TL |
| 1.000 | 0 | 0 TL | 700 TL | −700 TL |

1.000 aktif için ortak gider 700 TL ve ödeyen başına net katkı 47 TL. Bu varsayımlarla başa baş 15 ödeyen. Kesinti %30 olarak stres edildiğinde 50 ödeyenli satırın katkısı 1.200 TL. Vergi, iade, kur, operasyon ve destek emeği dışarıda. Gerçek katkı yeniden hesaplanır. Örnek sabit giderin içinde mağaza üyeliği varsayılmadı. S046 yıllık üyeliği ve koşullu programı, S047 Google Play abonelik kesintisini belgeler.

[Gelir kanalları ve işletme hassasiyeti](REVENUE_OPTIONS.md) · [R09](../research/R09-monetization.md) · [R11](../research/R11-technical-architecture.md) · [Kaynak sicili](../evidence/SOURCE_REGISTER.md)
