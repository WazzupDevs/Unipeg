# Master Product Blueprint

**Durum:** Phase 0 kavramsal taslak. Tasarım ayrıntıları ve teknoloji seçimleri araştırma ve sahip onayına bağlıdır.

| Akış | Girdi | Taslak çıktı | Araştırma |
|---|---|---|---|
| Kişisel yaşam profili | Bakiye, gelir/vade, destek, harcama alışkanlığı ve kişisel fiyat | Hesabı hangi alanların beslediğini gösteren kullanıcıya ait model | R03, R07 |
| Simülasyon | Profil, gerçekleşen ve beklenen hareketler, aday senaryo | Zaman çizelgesi, gerçekleşen bakiye, koşullu açık ve varsayımlar | R04 |
| Karar | Harcama veya etkinlik, tercih, temel ihtiyaç kısıtı | Değişen bakiye, tarih ve gerekçeli seçenekler | R05, R07 |
| Yerel alternatif | Konum bağlamı, yetkili fiyat gözlemleri | Koşul, fiyat, tarih ve kaynaklı seçenekler | R06, R10 |
| Sosyal planlama | İstekli katılım, grup maliyeti, izinli sonuç | Ortak etkinlik seçeneği ve izinli uygunluk bilgisi | R08, R10 |

## Kişisel karar akışı adayı

1. Kullanıcı para, zorunlu ödeme ve bir sonraki gelir veya plan ufkunu beyan eder.
2. Kullanıcı günlük bir kararı tutar ve tarihle sorar. Hesap anlamlılığı için eksik kritik girdiler varsa gerekçesi kısaca gösterilir.
3. Sonuç değişen minimum bakiyeyi, etkilenen vade veya hedefi ve varsayımı gösterir. Zorunlu ihtiyaç açığı varsa hesap bunu görünür kılar.
4. Kullanıcı bir alternatif seçebilir veya işlemi gerçekleştirip kaydedebilir. Gerçekleşen kayıt planı tekrar hesaplatır.

## Kavramsal güven sınırları

Kişisel model ve yerel hesap cihaz üzerinde çalışmayı hedefler. İsteğe bağlı yedek/sync için D07, harici gözlem için D06 ve özel/sosyal paylaşım için D08–D10 açıktır. Ayni destek kullanıcı bütçesine etkisi olan ayrı bir olgudur. Beklenen gelir, karşı olgusal senaryo ve gerçekleşen hareketin gösterimi ayrı tutulur. Yerel fiyat, kullanıcının bilinçli seçimiyle senaryoda referans olabilir.

[Kapsam](PRODUCT_SCOPE.md) · [İzlenebilirlik](REQUIREMENTS_TRACEABILITY.md) · [Karar kaydı](../decisions/DECISION_REGISTER.md).
