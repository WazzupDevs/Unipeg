# R10 — Veri güvenliği, gizlilik ve global hukuk

- **Durum** — IN_PROGRESS
- **Tarih (TSİ)** — 2026-12-03
- **Kararlar** — D07, D09, D10, D12, D13. Hukuki ve bağımsız teknik inceleme açık.

## 1. Yönetici özeti

Kişisel nakit akışı, katalog, davet ve ölçüm amaç bazında ayrı tutulur. Yerel hesap otomatik cihaz yedeği, hata raporu veya uzaktaki senkron yüzünden beklenmedik şekilde aktarılabilir. Etkin akışların erişim, saklama ve aktarım sınırı tasarımda görünür olmalı.

## 2. Araştırmanın kapsamı

İlk Türkiye ve AB mevzuat okuması, mağaza UGC politikaları, katalog hak sınırı, Android yedek kapsamı. Nihai hukuki dayanak, ülke veya sağlayıcı seçilmedi.

## 3. Araştırma soruları

- İşlev başına hangi veri gerçekten gerekiyor ve kime gidiyor?
- Silme ve erişim iptali yedek/cihaz/uzak veri yüzeylerinde nasıl doğrulanır?
- Kurum, sponsor, kullanıcı ve platform rolleri hangi amaç ve erişimle ayrılabilir?
- Sosyal özellikler, yaş ve uluslararası aktarım nasıl değerlendirilir?

## 4. Mevcut çözümler

Cihazda ayrı bütçe, uzaktaki kişisel senkron ve katalog/sosyal servis farklı veri yolları açar. Android’in varsayılan yedeği, “cihazda çalışıyor” iddiasının tek başına yeterli olmadığını gösterir.

## 5. Bilimsel, teknik veya ticari kaynaklar

S036–S041. [Kaynak sicili](../evidence/SOURCE_REGISTER.md)

## 6. Doğrulanmış bulgular

GDPR m.5 amaç ve veri minimizasyonu, m.25 tasarımdan koruma, m.32 güvenlik yükümlülüklerini düzenler. Çocuklarla ilgili m.8 belirli rıza koşuluna bağlıdır, genel bir ürün yaş politikası değildir. Türkiye’de 6698 m.4, 5, 9, 10 ve 12 amaç, işleme, yurt dışı aktarımı, aydınlatma ve güvenlik konularını ayrı düzenler. Mağaza kapsamı ve Android yedeği ürün akışına göre ayrıca incelenir.

## 7. Alternatif yaklaşımlar

Cihazda kişisel defter; kullanıcıyla seçilen şifreli dışa aktarma; açıkça seçilen senkron. Bunlardan bağımsız izinli katalog ve varsa özel davet. Her veri amacı için aktör ve geçişler ayrı kayıt.

## 8. Avantajlar ve dezavantajlar

Cihazda hesap az sunucu verisiyle çalışabilir fakat cihaz kaybı ve yedek sorunu vardır. Senkron iyileştirme sağlayabilir, erişim, silme, aktarım ve destek yükü ekler. Ayrı veri yüzeyleri hatalı alan sızıntısını denetlemeyi kolaylaştırabilir.

## 9. Maliyet etkileri

Gerçek cihaz yedek ve silme testleri, mağaza incelemesi, hukuk, güvenlik değerlendirmesi ve sosyal moderasyon için çalışma zamanı. Sağlayıcı veya ülke seçilmediği için canlı maliyet açık.

## 10. Teknik ve ticari riskler

Yedekle istenmeden aktarım, mali verinin rapora düşmesi, sosyal alanda çıkarım, bir kullanıcının silinen kaydının yeniden görünmesi ve açık lisansın geçerli olmadığı içeriğin yayımlanması.

## 11. Sınır durumları

Cihaz kaybolur, kullanıcı dışa aktarımı geri çağırmak ister, yedekten eski dosya gelir, çocuk hesabı erişir, sosyal davet iptal olur. Ürün kontrolündeki ve kullanıcının kendi dışa aktardığı kopyaların davranışı ayrı açıklanmalı.

## 12. Önerilen yaklaşım

[Amaç bazlı veri haritasını](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md#amaç-bazında-veri-akışı) D10 için referans olarak kullan. Gerçek akış açıldığında sorumlu taraf, amaç, işleme dayanağı, alan, saklama, silme ve aktarım yerini doldur. Finansal veriyi sosyal veya ticari işlevlere taşımayan tasarımı sınama adayı olarak koru.

## 13. Önerinin gerekçeleri

Her amaç farklı gereklilik yaratır. Aynı saklama politikasının bütçe, davet ve katalog için uygulanması veri erişim yüzeyini büyütebilir. Android yedek özellikleri, yedek dahil bütün yolların test edilmesi gerektiğini gösterir.

## 14. Diğer araştırmalarla bağımlılıklar

R06 kaynak kullanımını, R08 sosyal erişimi, R11 yerel saklama ve isteğe bağlı servisleri, R12 pilot ülke akışlarını çalışır.

## 15. Proje sahibinin karar vermesi gereken konular

D07 yedek ve hesap; D09 yaş ve erişim; D10 şirket, pazar ve işleme mimarisi. Bölge, rıza ve aktarım için uygulama kararı bu ilk okumadan çıkarılmaz.

## 16. Kabul kriterleri

- [x] Türkiye/AB kaynakları ve mağaza/OS etkileri birincil kanıtla haritaya bağlandı.
- [ ] Hukuki kapsam, saklama, silme ve sözleşme incelemesi ilgili gerçek akışlar için tamamlandı.
- [ ] Cihaz ve bulut geçişleri ile erişim ve moderasyon bağımsız doğrulandı.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Şirket ve sağlayıcı kimliği, ülke listesi, işletim sistemi yapılandırması, yurt dışı aktarım belgeleri, saklama süreleri ve yaş doğrulama tasarımı açık.

## 18. Kaynakça

[S036–S041 ve S066–S068](../evidence/SOURCE_REGISTER.md), [yedek ve transfer sınırları](../management/BETA_ARCHITECTURE_REVIEW.md) ve [ortak veri akışı](../design/CATALOG_SOCIAL_PRIVACY_BOUNDARIES.md).
