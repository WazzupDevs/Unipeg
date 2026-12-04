# UniPeg beta öncesi bağımsız inceleme görevleri

**Kapsam** — Phase 0 hesap ve ekran taslağı. İnceleme girdisi `87b8dde`. Tüm örnekler sentetik. Her numara yeni defterdir. Belirtilen olaylar dışında işlem yok. İkinci değerlendirici, beklenen cevapları açmadan önce aşağıdaki sonuçları kaydeder.

## Hesap görevleri

| Görev | Sentetik girdi | Önce çıkarılacak sonuç |
|---|---|---|
| BT01 — Aynı gün vade | Bugün kullanılabilir 140 TL. 3. gün 300 TL beklenen burs ve 300 TL zorunlu ödeme. Gün içindeki sıra bilinmiyor. | Bugünkü mevcut para, ödeme anındaki eksik, 3. gün kapanışı. “Burs önce” ve “ödeme önce” ayrı. |
| BT02 — Bilinen kısmi sıra | Bugün 100 TL. 4. günde 120 TL kira, 200 TL burs ve 80 TL hizmet ödemesi. Kiranın burstan önce olduğu biliniyor. Hizmet ödemesinin sırası bilinmiyor. | İzinli sıralar, tümünde kapanış ve her sıralamada gün içindeki en düşük tutar. |
| BT03 — İlk kesin ve olası vade | Bugün 50 TL. 2. gün 100 TL beklenen gelir ve 80 TL zorunlu ödeme, sıra bilinmiyor. 3. gün 90 TL zorunlu ödeme. | 2. gün önce açık oluşabilen sıra, en geç açıklanabilecek kesin açık günü, tutarlar ve toplam. Gelir 2. günde gerçekleşiyor varsayımı. |
| BT04 — Gerçekleşen burs ve yeniden açılış | 5. gün 50 TL bakiye. 6. gün için 600 TL beklenen tek burs. Öğrenci bu bursun hesaba geçtiğini doğruluyor ve kullanılabilir açılışı 650 TL olarak bildiriyor. 8. gün 120 TL zorunlu ödeme. | 6. gün gerçek bakiye, 8. gün kapanış. Aynı burs vade defterinde yeniden işlenirse oluşacak hata. |
| BT05 — Günlük ve dönemlik görünüm | Bugün 1 Ocak, 320 TL. 3 Ocak −120, 5 Ocak −150, 6 Ocak +400, 8 Ocak −180, 4 Şubat −450, 7 Şubat +300, 12 Şubat −80, 2 Mart −110, 5 Mart +250, 25 Mart −110. | 8 Ocak'a kadar bugünkü pay ve kapanış. 31 Mart'a kadar ilk açık, en büyük açık ve kapanış. |
| BT06 — Kuruş ve dil | Başlangıç 10,10 TL, 2. gün tek zorunlu ödeme 0,20 TL. Dil Türkçeden İngilizceye, sonra Almancaya alınır. Kampüs Frankfurt seçilir. | Harcama payını en küçük para biriminde ve her görünümdeki para birimiyle yaz. İşlem tarihinin/girdinin değişip değişmediğini göster. |

## Tasarım ve cihaz incelemesi

- **Ekran.** Her örnekte kullanıcıya önce hangi bilgi gösteriliyor? Kapsam tarihi, bilinen veya beklenen gelir, sıfır pay ve açık arasındaki fark tek cümlede anlaşılabiliyor mu? Birikim ve benzer olay etiketleri harcama ile karışıyor mu?
- **Ürün kapsamı.** Çekirdek görev kampüs, katalog, topluluk, ağ veya hesap olmadan tarif edilebiliyor mu? Cihaz prototipi yetkilendirildiğinde süreç aynı sentetik girdilerle denenir.
- **Mahremiyet.** Uygulanacak tasarımda yerel veri, sistem yedeği, dışa aktarım, çökme kaydı ve analitik birbirinden görülebiliyor mu? Her çıkış için veri, amaç, alıcı ve silme yolu gösterilir.
- **Geri dönüş.** Güvenli başa dönme, sürüm değişiminde eski kayıt, bozuk dosya ve ağ yokken yeniden başlatma için cihaz/sürüm ve gözlenen sonuç ayrı kaydedilir.

**Kayıt alanları** — İnceleyen, tarih, referans commit, görev kimliği, bağımsız sonuç, kanıt bağlantısı, beklenenle fark, etkilenen kabul kriteri ve risk, yeniden test durumu. Yanlış tutar, para, vade, kurtarma/veri kaybı veya izinsiz aktarım kritik bulgudur. Önceki çalışmayı hazırlayan asistanın kendi tekrarı bağımsız imza yerine geçmez.

Görev bitince [hesap sonuçları ve tasarım bulguları](../management/BETA_CALCULATION_AUDIT.md) ile karşılaştır. [İlk davet kontrolü](BETA_ENTRY_CHECKS.md) · [Yol haritası](../management/ROADMAP.md)
