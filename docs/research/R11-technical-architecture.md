# R11 — Yazılım mimarisi, maliyet ve ölçeklenebilirlik

**Durum:** IN_PROGRESS
**Çalışma tarihi:** 2026-12-03
**Öncül paketler / kararlar:** R04, R06, R10 / D06, D07, D10, D12, D14
**İnceleyen / tarih:** Bağımsız inceleme açık.

## 1. Yönetici özeti

Kişisel hesaplamayı cihaza alan bir mimari, sıfır kullanıcıda zorunlu sunucu ihtiyacını kaldırabilir. Dosya ile kurtarma ve hesaplı senkronizasyon, veri kaybını farklı biçimde azaltır. Şifreleme, cihaz değişimi, takvim tutarlılığı ve platform yedeklemesi cihazda doğrulanmalıdır.

## 2. Araştırmanın kapsamı

İlk açılış, yerel defter, isteğe bağlı kurtarma/senkron, kamuya yayımlanacak katalog ve kapasite sınırı. Bu oturum belge ve sentetik yük hesabı kapsamındadır.

## 3. Araştırma soruları

İlk harcama sorusu hava modunda sonuçlanabiliyor mu? Tek yerel kayıt atomik mi? Yanlış anahtar veya eksik yedekten dönüş nasıl anlaşılır? İsteğe bağlı servis kesildiğinde hangi eylemler devam eder?

## 4. Mevcut çözümler

SQLite gömülü veritabanı, Expo SQLite istemci bağlayıcısı ve Supabase/PostgreSQL ile Firestore uzak seçenek olarak karşılaştırıldı. R01'de Actual belgesindeki yerel çalışma ile test edilen arayüz oturumu ayrı kayıtlar (S021–S022).

## 5. Bilimsel, teknik veya ticari kaynaklar

S041–S045 sağlayıcı, platform ve kütüphane dokümanlarıdır. Tarifeyi ve özellik sınırını belgeler. UniPeg performansı ve güvenlik denetimi henüz ölçülmedi.

## 6. Doğrulanmış bulgular

- S042 gömülü, ayrı sunucu gerektirmeyen SQL motorunu belgeler. Dosya gizliliği platform, derleme ve anahtar yönetimi gerektirir.
- S043 Expo SQLite için SQLCipher yapılandırmasını belgeler. Expo Go bu özelliği desteklemiyor. SQLCipher içermeyen derlemede anahtar komutu başarısızlığı görünür bir hata vermeden geçebilir.
- S044 üzerinde Free için 500 MB veritabanı ve 50.000 aylık aktif kullanıcı listelendi. Sağlayıcı Free projeleri hareketsizlikte duraklatabilir.
- S045 uygun tek veritabanı için günlük 50.000 belge okuma ve 20.000 yazma, 1 GiB saklama listeliyor. Yedek, geri yükleme ve PITR ayrı faturalama gerektiriyor.
- S041 nedeniyle cihazda saklanan bir dosya işletim sistemi yedeğine dahil olabilir. Sürüm ve cihaz düzeyinde sınama açık.

## 7. Alternatif yaklaşımlar

| Seçenek | Kişisel defter | Katalog ve sosyal |
|---|---|---|
| A — Cihaz | Yerel depolama ve cihaz anahtarı | Kişisel fiyatla boş katalog. Hak varsa statik sürümlü paket eklentisi. |
| B — Cihaz ve dosya | A ile aynı, şifreli dışa aktarım ve elle geri yükleme | A ile aynı. Kullanıcı dosyayı seçtiği yere taşıyabilir. |
| C — Cihaz ve hesaplı senkron | Yerel çekirdek, isteğe bağlı uzak kopya ve eşleşme | Uzak özellikler ayrı veri sınırı ve servis hatası davranışı gerektirir. |

## 8. Avantajlar ve dezavantajlar

A ilk kullanımı hızlandırabilir ve uzak arıza yüzeyini azaltır. Cihaz kaybında kurtarma sınırlıdır. B kurtarma imkânı ekler, parola ve eski dosya desteği gerektirir. C cihaz değişimini kolaylaştırabilir, eşzamanlı değişiklik, kimlik, silme, servis kesintisi ve çıkış maliyeti getirir.

## 9. Maliyet etkileri

A veya B'nin kişisel hesap yolu tasarım düzeyinde sıfır zorunlu servis isteğine indirgenebilir. Mağaza, dağıtım, insan emeği ve opsiyonel uzak özellik bütçesi ayrı izlenir. [Kota hesabı ve varsayımlar](../finance/COST_MODEL.md).

## 10. Teknik ve ticari riskler

| Hata | Tasarım ve doğrulama |
|---|---|
| Kişisel dosya kendiliğinden yedeklenir | Yedek kurallarını ve gerçek cihaz bulut/cihaz aktarımını dene. Açık davranışı kullanıcıya göster. |
| Şifreleme sessizce devre dışı | Derleme ve veritabanı baytları üzerinde bağımsız şifreleme kontrolü. Hata metni ve güvenli açılış. |
| Uzak servis duraklar veya kota aşar | Kişisel hesap çalışır. Uzak işlev için güncellik ve tekrar deneme durumu görünür. |
| Parasal işlem tekrar uygulanır | İşlem kimliği ve yeniden deneme kuralını aynı anda iki cihaz ve yeniden açılışla sınama. |

## 11. Sınır durumları

İlk açılışta boş katalog ve ağ yok. Dışa aktarım boş disk, yanlış parola, bozuk dosya veya eski şema ile geliyor. Yerel yazma yarıda kesildi. Aynı kayıt iki cihazda silindi/düzenlendi. Para birimi veya saat dilimi değişti. Eski katalog çevrimdışıyken doğru tarih etiketiyle gösteriliyor.

## 12. Önerilen yaklaşım

Araştırma karşılaştırmasında A'yı çevrimdışı taban, B'yi kurtarma seçeneği, C'yi gerçek çok cihaz gereksinimi için test adayı olarak tut. 5 Aralık masa başı değerlendirmesi ilk sentetik cihaz prototipi için A’yı öneriyor. B kullanıcı kurtarması için ayrı yetki ve test gerektirir. Depolama, platform ve sağlayıcı seçimini cihaz ve geri yükleme kanıtından sonra incele. [Mimari karar taslağı](../management/BETA_ARCHITECTURE_REVIEW.md)

## 13. Önerinin gerekçeleri

R04 deterministik hesap ve R06 boş katalog ikamesi uzak çağrı olmadan tasarlanabilir. Karşı kanıt, telefona yeniden erişimin önemli bulunması veya yerel akışın testte güvenilir kurtarma sağlayamamasıdır. Bulut kolaylığı, sağlayıcı ücreti veya şifreleme güvenliği varsayımıyla peşinen puanlanmadı.

## 14. Diğer araştırmalarla bağımlılıklar

R04 ile aynı işlem kimliği ve gün sırası, R06 ile sürüm/hak kaydı, R10 ile yedek, aktarım ve silme sınırı, R09 ile sabit/değişken maliyet ve R12 ile dağıtım ayrımı.

## 15. Proje sahibinin karar vermesi gereken konular

D07 kurtarma ve hesap seviyesi, D12 platform/sağlayıcı ve maliyet eşiği, D10 gerçek veri akışı, D14 takvim ve para dönüşümü. Birden çok cihazı eşleştirme davranışı ve kapsamı açık.

## 16. Kabul kriterleri

Aynı sentetik defter Android ve iOS'ta tarih, sıra ve minör birim düzeyinde aynı sonucu verir. İlk çevrimdışı açılışta kişisel çekirdek sıfır zorunlu istekle çalışır. Yanlış anahtar, bozuk yedek, yarım migrasyon ve silme durumları doğrulanır. Uzak aday için ölçülen çağrı, veri hacmi, kurtarma ve çıkış maliyeti vardır. Bağımsız inceleme kaydedilir.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Cihaz ve derleme matrisi, iOS ve Android yedek davranışı, şifreli dosya kopyasının kullanışlılığı, destek yükü, bölge/aktarım, katalog istek sayısı, performans ve maliyet üst sınırı açık. PostgreSQL tabanlı seçeneğin kullanım yükü Firestore okuma sayısına doğrudan çevrilemez.

## 18. Kaynakça

[S041–S045 ve S066–S068 kaynak sicili](../evidence/SOURCE_REGISTER.md), 3–5 Aralık 2026 erişimi. S021–S022 R01 ürün belgeleridir. [Maliyet modeli](../finance/COST_MODEL.md).
