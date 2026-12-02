# R11 — Yazılım mimarisi, maliyet ve ölçeklenebilirlik

**Durum:** NOT_STARTED

## Araştırmanın kapsamı

Çevrimdışı çalışma, yerel depolama, şifreleme, sync, katalog dağıtımı ve maliyet. Bu sayfa çalışma kapsamını tanımlar. Kanıt incelenmeye başlandığında [18 bölümlü rapor şablonu](../templates/RESEARCH_TEMPLATE.md) uygulanır.

## Araştırma soruları

- Sadece cihaz, isteğe bağlı yedek/sync ve web servisli katmanlı alternatiflerin güvenilirlik, maliyet ve eşik farkları nedir?
- React Native/Expo, yerel SQLite ve alternatiflerin yedek, migrasyon, güvenli depolama ve cihaz kaybı özellikleri nasıl karşılaştırılır?
- PostgreSQL/Supabase/Cloudflare ve diğer seçeneklerde resmi kota, idle davranışı, çıkış yolu, limit ve ani trafik etkisi nedir?
- Çevrimdışı değişiklik, eski paket, senkron çakışma, tekrar deneme, silme ve anahtar kaybında hangi güvence test edilir?
- Tekrarlanabilir hesap, platformlar arası tarih/para uyumu, fiyat paketi dağıtımı ve maliyet üst sınırı nasıl test edilir?

## Paket çıktısı ve kabul

Alternatif mimariler, güven sınırları, sağlayıcı kota/maliyet tablosu ve geri dönüş planları. Bulguların kaynak, örneklem veya kapsamı ve karar etkisi izlenebilmeli. Öneri, alternatifler ve doğrulanmamış alanlar raporda belirtilir.

## Bağımlılıklar

[R04](R04-financial-simulation.md), [R06](R06-local-price-data.md), [R10](R10-security-legal.md) çıktıları sentez için gereklidir. [Araştırma sırası](RESEARCH_INDEX.md).
