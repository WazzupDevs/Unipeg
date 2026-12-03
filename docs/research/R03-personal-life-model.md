# R03 — Kişisel yaşam modeli ve dinamik kayıt sistemi

- **Durum** — IN_PROGRESS
- **Çalışma tarihi (TSİ)** — 2026-12-03
- **Bağımlılıklar ve kararlar** — R01 ve R02. D02, D03, D04, D07, D14.
- **İnceleme** — İlk sentetik tutarlılık kontrolü yapıldı. Bağımsız ve kullanıcı incelemesi açık.

## 1. Yönetici özeti

İlk cevap için üç soru adayı hazırlandı. Eldeki kullanılabilir para, bir sonraki gelirin günü ve yaklaşan kişisel ödemeler. Hesap süresi mevcut bilgilerden önerilebilir ve kullanıcı değiştirebilir. Birikim, kart, aynı gün sırası ve esnek giderler yalnız ilişkili durumda açılan dallardır. Bilinmeyen girdi kesin harcama tutarı olarak gösterilmez. [Soru akışı](../design/FIRST_USE_QUESTION_FLOW.md)

## 2. Araştırmanın kapsamı

Üniversite öğrencisinin kişisel ilk hesabı, gelir ve giderleri, zaman ufku, kişisel fiyatı ve eksik cevapları. Bu ilk geçişte tek para birimiyle sentetik örnek, bağımsız kullanıcı, boş katalog ve hesapsız akışın kavramsal verisi ele alındı. Yaşam profili, topluluk izni ve kalıcı saklama sentezi açık.

## 3. Araştırma soruları

- İlk cevabı verecek minimum bakiye, tarih ve girişler hangileri? Gider listesi eksikken hangi sonuca kadar güvenilebilir?
- Gelir zamanı bilinmiyor, aynı gün vade var veya beklenen gelir yatmadıysa hangi ek soru sonuç değiştirir?
- Aile evi, yurt ve kiradaki kullanıcıların kendi ödediği tutar ile ayni destek nasıl ayrılır?
- Bilinmeyen, açık sıfır, uygun olmayan ve girilmemiş değerler hangi alanlarda birbirinden ayrılır?
- Yerel katalog katkısı, yaşam profili değişikliği, çoklu para, geçmiş düzeltme, saklama ve yedekleme nasıl temsil edilir?

## 4. Mevcut çözümler

R01’de Actual Budget tarihli bir cevap üretti. İlk sonuç kurulumunda hesap adı ve çizelge türü gibi adımlar da kullanıldı. Elle tarihli defter, aynı sentetik cevap için daha az kavram istiyor. Bu iki gözlem, ilk kullanıcı hızına veya seçilen akışın daha kolay olduğuna doğrudan kanıt sağlamaz. [R01 tekrarlanabilir kıyas](R01-repeatable-benchmark.md)

## 5. Bilimsel, teknik veya ticari kaynaklar

R01’den S013, S021 ve S022 yeniden kullanıldı. Ürün davranışı ve nakit akışı örneği için katkı sağlıyorlar. Yeni dış kaynak veya katılımcı verisi kullanılmadı. Bulgular ilk akış taslağını ve R04 sentetik girdilerini karşılaştırıyor. [Kaynak sicili](../evidence/SOURCE_REGISTER.md)

## 6. Doğrulanmış bulgular

- R04 kartında 600 TL mevcut para ve 5. güne kadarki üç bilinen giderle 50 TL üst sınır hesaplanabiliyor. Kart, birikim ya da konuma ilişkin giriş bu sonuç için gerekmiyor.
- Etkinlik tutarı bilinmiyorsa 5. günün kapanışı 200 TL eksi etkinlik bedeli. “0 TL” girişi ile “bilinmiyor” cevabı farklı sonuç verir.
- Gün içi sıra yalnız aynı gün akışları çakışıp sonucu değiştirdiğinde karar için gerekli olabilir. R04’te sıra değişince 160 TL açık ya da açık yok sonucu oluşurken iki gün sonu bakiyesi de 140 TL.
- Kartla ödenebilecek tutar, nakit ve ekstre vadesi için ayrı kalemler gerekli. Aynı borcun harcama ve ödeme olarak iki kez nakitten düşülmesi engellenmeli. [R04 sentetik kontrolleri](R04-first-screen-ledgers.md)

Bu bulgular sentetik hesabın gereksinimini gösterir. Veriyi öğrencinin kolayca girebildiği henüz sınanmadı.

## 7. Alternatif yaklaşımlar

| Yaklaşım | Karşılaştırma konusu |
|---|---|
| Kısa elle giriş | Bakiye, tarih, olay listesi. İşlem düzeni basitken düşük kurulum. |
| Koşullu kısa akış | Aynı liste ve sonucu değiştiren tarih, tutar, birikim veya kart ayrıntısı. Eksik bilgiyle ilerlemeyi destekler. |
| Önce kapsamlı profil | Konut, aile desteği, alışkanlık ve kampüs bağlamıyla daha çok kişiselleştirme. İlk karara varmadan daha çok bilgi ister. |

## 8. Avantajlar ve dezavantajlar

Koşullu kısa akış, ihtiyacı olan kullanıcıdan daha fazla bilgi alabilir. Dallar iyi anlatılmazsa girdinin neden sorulduğu anlaşılmayabilir. Profil ilk olduğunda gelecek kalemler kolay hatırlanabilir ve kişisel karar için gereksiz giriş yükü de oluşabilir. İlk doğru cevap, ek bilgi isteği, yanlış kesinlik ve terk R07 ile ölçülür.

## 9. Maliyet etkileri

İlk geçişte dış veri veya ücretli servis kullanılmadı. Soru ve dalların çeviri, hata mesajı, erişilebilirlik ve cihaz bakım maliyeti açık. Hazır profil bağlamı, sonradan yeniden giriş ile karşılaştırılacak.

## 10. Teknik ve ticari riskler

- Gider listesinin tamamlandığı doğrulanmadan eksik plan için kesin tutar sunulabilir.
- Beklenen gelir veya kredi kartı limiti kullanılabilir nakde karışabilir.
- Aileden doğrudan destek hem gelir hem gider olarak sayılabilir.
- Hedef için ayrılan tutar bakiyeden iki kez düşülebilir.
- Fazla soru ilk cevabı geciktirebilir. Yer, yaş veya finans verisi amaç oluşmadan toplanabilir.

## 11. Sınır durumları

E01, E02, E05–E10, E12–E14 ve E18 mevcut sınır kaydıyla bağlantılıdır. Örnek: “Başka gider yok” kapsamı bilinir, “Henüz hepsini bilmiyorum” kapsamı eksik bırakır. Harici veya daha eski bir fiyat ancak açık bir alternatif varsayım olarak denenebilir. [Sınır kaydı](../testing/EDGE_CASE_REGISTER.md)

## 12. Önerilen yaklaşım

[Soru akışındaki üç soruyla](../design/FIRST_USE_QUESTION_FLOW.md#ilk-üç-soru) kişisel ve kısa akışı sınamaya al. Bakiye, hesaplama ufku ve tarihli harcamalar ilk girdi adaylarıdır. Aynı gün sıra, beklenen gelir, birikim, kart ve esnek gider, ancak senaryo gerektiriyorsa eklenir. Kişisel tutarlar esas alınır. İlk aday sonuç sonrası kullanıcı planı değiştirebilir.

## 13. Önerinin gerekçeleri

Tek bir kart değil, R01/R04’teki tarihli ve koşullu sonuçların ne istediği dikkate alındı. İlk oturumda öğrenci bu girdileri bulamazsa, koşullar açık sunulmasına rağmen sonucu yanlış anlarsa veya mevcut yöntemi daha kolay çalışırsa kısa akış yeniden tasarlanmalı.

## 14. Diğer araştırmalarla bağımlılıklar

R01 görevleri ve öğrenci görüşme planı kapsamı besliyor. R02 belirsizlik ve risk dilini tamamlayacak. R04 işlem hesabı ve uzlaştırmayı, R05 seçenekleri, R07 ekranı ve kullanılabilirliği, R10/R11 amaç ve saklama koşullarını inceler. Bu ön taslak R02 sentezinden önce hazırlanmıştır.

### Kavramsal girdi sözlüğü

| Alan | Anlamı ve en az bilgi |
|---|---|
| Açılış bakiyesi | Kullanılabilir tutar, para birimi ve bakiyenin ait olduğu an. Banka ve nakit ayrıntısı isteğe bağlı. |
| Hesap ufku | Sonraki gelire göre önerilen kısa bitiş veya kullanıcının seçtiği tarih. Aylık, dönemlik ve 12 aylık görünümler aynı olay takvimini kullanır. Tarih ve gelir varsayımı sonuçla birlikte tutulur. [Dönem adayları](../design/BUDGET_PLANNING_PERIODS.md) |
| Tarihli olay | Giriş/çıkış, tutar, gün veya aralık, planlı/gerçekleşmiş ve ilgili hesap. İhtiyaç halinde temel/esnek ve gün içi sıra. Beklenen ve gerçekleşen tek olaya bağlanabilir. |
| Düzenli kalem | Tutar, para birimi, tekrar, ilk geçerli gün ve varsa bitiş veya duraklama. Kullanıcı tek bir oluşumu, gelecekteki planı veya ilgili gerçekleşmeyi farklı işlemlerle güncelleyebilir. [Düzenli giriş](../design/RECURRING_BUDGET_ITEMS.md) |
| Kişisel fiyat | Öğrencinin belirttiği miktar ve bağlam. Harici fiyat gözlemi ile ayrı tutulur. |
| Birikim hedefi | Kullanıcı seçtiyse ayrılacak tutar ve zaman. Ayrılan para gerçek bakiyede zaten hariçse ikinci kez düşülmez. |
| Kart senaryosu | Aday tutar, kullanılabilir kart limiti ve ilgili ekstre vadesi/tutarı. Nakit hesabı vadedeki ödemeyi izler. |
| Ayni destek ve kişisel pay | Başkasının doğrudan karşıladığı kalem ve öğrencinin cebinden giden kısım. Nakit destek varsa ayrı gelir olayı. |

Değer durumları **bilinen değer**, **bilinen 0**, **bilinmiyor**, **uygulanamaz** ve **henüz girilmedi**. Bir dönemdeki gider listesinin tamamlandığına dair kullanıcı cevabı ayrıca tutulur. Düzeltmede etkilenen olay ve geçerlilik tarihi korunur. Saklama ve veri tabanı temsili ayrı karar.

## 15. Proje sahibinin karar vermesi gereken konular

D03’ün ilk soru sırası, D04’ün varsayılan hesap ufku ve D07’nin saklama/hesap politikası ölçüm ve inceleme sonrası değerlendirilecek. D02’deki ekran önceliği ürün sahibinin kaydına dayanıyor. Soru akışı hâlâ tasarım adayı.

## 16. Kabul kriterleri

- [x] Üç ilk soru, koşullu dallar, girdi sözlüğü ve sentetik cevaplar kayıtta.
- [x] R04 örneğinde kesin değer, açık, hedef payı ve eksik veri ayrımı aritmetik olarak kontrol edildi.
- [ ] Öğrenci oturumunda ilk doğru cevap, girdi yükü ve varsayım anlaşılırlığı ölçüldü.
- [ ] Konut/aile desteği dalları, geçmiş düzeltme ve çoklu para R02/R04/R10 ile incelendi.
- [ ] Bağımsız inceleme kayda geçti.

## 17. Eksik bilgiler ve doğrulanmamış iddialar

Hangi giderleri öğrencinin ilk oturumda hatırladığı, tarih ve tutar belirsizliğini hangi metinle daha iyi anladığı ve en iyi hesap ufku açık. Birikim ve kart için hangi aşamada daha çok bilgi verilmesi gerektiği saha testine bağlı. Saati ve gün sırası bilinmeyen gelirler, ödeme zamanı ayrıntıları ve saklama koşulları ilgili paketlerde incelenecek.

## 18. Kaynakça

- [S013, S021, S022](../evidence/SOURCE_REGISTER.md) — R01’den devralınan kaynaklar, 2 Aralık 2026 erişimi.
- [R01 görev kıyası](R01-repeatable-benchmark.md) ve [R04 ilk hesap defterleri](R04-first-screen-ledgers.md) — proje içi sentetik çalışma.
- [İlk kullanım soru akışı](../design/FIRST_USE_QUESTION_FLOW.md) — 3 Aralık 2026 tasarım taslağı.
