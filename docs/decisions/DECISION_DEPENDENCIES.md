# Karar bağımlılıkları

Ok yönü önkoşuldan sonucu beslenen karara doğrudur. Bir kararın güncel bulgusu başka kararla çelişirse [kayıtta](DECISION_REGISTER.md) iki etkileneni bağla.

| İlişki | Etki |
|---|---|
| D01 → D03, D02, D13 | Segment, ilk girdi ve pilot örneklemini belirler. |
| D03 → D04 → D05 | Kullanıcı modeli simülasyon girdisini, simülasyon plan ve açıklama çıktısını belirler. Tasarım geri bildirimi R03'e döner. |
| D10 → D06, D07, D08, D09, D11, D12, D13 | Amaç, hak, yaş, saklama ve aktarım şartları uygulanabilir alternatifleri daraltır. D10 sentezi iteratiftir. |
| D06, D07, D14 → D12 | Katalog, kurtarma yöntemi ve para/takvim kapsamı mimari seçimi etkiler. |
| D05, D09 → D08 | Açıklanabilir bütçe çıktısı ile yaş/izin sınırı sosyal seçeneği etkiler. |
| D05, D08, D11, D12 → D02 | V1 kapsamı hesap, sosyal risk, ekonomi ve altyapı bulgularını kullanır. |
| D06, D09, D11 → D13 → D15 | Pazarın izin, maliyet ve kanal yeterliliği marka araştırmasına yön verir. |

Araştırmalar için tarih sırası [RESEARCH_INDEX](../research/RESEARCH_INDEX.md) dosyasındadır. Tasarım etkileşimlerinin çift yönlü olabilmesi, bir bulgunun ilk geçişte diğerinin tamamlanmasını gerektirdiği anlamına gelmez.
