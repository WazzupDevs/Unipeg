# Maliyet modeli

**Durum:** Araştırma ve hesap çerçevesi. Güncel fiyat, kota ve sağlayıcı iddiası bulunmuyor.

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
