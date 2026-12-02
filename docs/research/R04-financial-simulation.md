# R04 — Finansal simülasyon motoru

**Durum:** NOT_STARTED

## Araştırmanın kapsamı

Vade, nakit akışı, belirsiz gelir, borç, kart ve çoklu para. Bu sayfa çalışma kapsamını tanımlar. Kanıt incelenmeye başlandığında [18 bölümlü rapor şablonu](../templates/RESEARCH_TEMPLATE.md) uygulanır.

## Araştırma soruları

- Başlangıç bakiyesi, gerçekleşen hareketler ve beklenen olaylar çift sayılmadan hangi zaman çizelgesinde birleşir?
- Aynı gün vade/gelir sırası bilinmediğinde ve gelir tarihi belirsiz olduğunda minimum bakiye ve açık nasıl hesaplanır?
- Aylık tekrar, kısa ay, tatil, zaman dilimi ve gerçek ödeme gecikmesi için açık model seçenekleri neler?
- Kart harcaması, ekstre, asgari/planlı ödeme, nakit transferi, iade ve iptal hangi bakiye ve yükümlülükleri etkiler?
- Farklı para birimleri, yuvarlama, tarihli kur ve kur yokluğu; ani giriş ve temel ihtiyaç açığı nasıl doğrulanır?

## Paket çıktısı ve kabul

Matematiksel kurallar, örnek defterler ve ödeme sırası/çift sayım testleri. Bulguların kaynak, örneklem veya kapsamı ve karar etkisi izlenebilmeli. Öneri, alternatifler ve doğrulanmamış alanlar raporda belirtilir.

## Bağımlılıklar

[R03](R03-personal-life-model.md) çıktıları sentez için gereklidir. [Araştırma sırası](RESEARCH_INDEX.md).
