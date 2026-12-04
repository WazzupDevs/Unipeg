# İlk beta için bütçe kuralları ve üç dilde ekran metni

**Tarih** — 5 Aralık 2026 (TSİ). Bu kurallar bağımsız inceleme bulgularına verilen ürün önerisidir. Proje sahibinin bugün açık vermeden harcanabilecek tutarın önceliğine dair kararı geçerli. Ayrıntılı kararlar açık.

## BT01 — Aynı gün işlem sırası belirsiz

**Öneri** — Ana kart **“Açık riski var”** durumunu gösterir. 140 TL bugünkü kullanılabilir bakiye olarak ayrı görünür. 3. gün ödeme burs gelmeden yapılırsa 160 TL eksik kalır. Bursun önce gerçekleştiği **ayrı senaryoda** bugünkü pay 140 TL’dir. Ana kartta 0–140 TL bir harcama aralığı olarak sunulmaz. Bu örnekte ödeme önce gelirse aday harcama sıfırken bile açık vardır.

Bugünkü aday harcama, şimdi yapılacağı kabul edilerek her geçerli ve hesaplanabilir senaryoda aynı noktada deftere eklenir. Bilinen işlem sırası korunur. Bütün esas vadeleri karşılayan ortak üst sınır varsa, bitiş tarihi ve varsayımlarla gösterilir. Sıfır dahi güvenli değilse ana kart tutar yerine vade riskini veya açığı gösterir. Sıra yüzünden bazı senaryolarda açık oluşursa **olası**, hepsinde oluşursa **açık** etiketlenir. Gelir tutarı veya kapsamı hesap için eksikse eksik alan belirtilir. Varsayım altında hesaplanabilen senaryo, garantili sonuç olarak işaretlenmez.

## BT04 — Gerçekleşen bursun eşlenmesi

**Öneri** — Uygulama özgün bekleyen burs kaydını önerir. Öğrenci gerçekleşen olayı ve yeni bakiyeye dahil olup olmadığını tek onay ekranında doğrular. Yalnızca tarih veya tutar eşleşmesi, bekleyen kaydı kendiliğinden kapatmaz. Birden çok aday varsa öğrenci seçer. Eşleştirmeyi atladıysa bakiye ile bekleyen giriş arasındaki ilişki açık kalır ve iki kez sayılmış kesin sonuç gösterilmez.

Onay, ilgili tek oluşumun gerçekleşme durumunu, açılışın o olayı içerdiği bilgisini ve gelecek tahminine katılma durumunu birlikte kaydeder. 650 TL açılışta burs varsa, 8. gün 120 TL ödeme sonrası 530 TL kalır. Yeni açılış verilmemiş ve defter eski 50 TL’den yürüyorsa, 600 TL gerçekleşen giriş deftere bir kez uygulanır. Beklenen ve gerçekleşen tutar farklıysa gerçekleşen tutar ve varsa ayrı kalan hak kullanıcı tarafından doğrulanır. Tekrar onay, geri alma veya açılış değişiminde aynı olayın kimliği korunur. Tekrarlanan bursun diğer ayları bu eşleşmeden etkilenmez.

## Sıfır pay, açık ve birikim

- Bütün seçili vadeler karşılanıyor ve en düşük bakiye tam sıfırsa **“Bugün ek harcama payın 0 TL”** ve **“Bu planda açık yok”** birlikte görünür. Aday harcama sıfır olsa da bütün geçerli senaryolarda açık varsa ana kartta ilk tarih ve tutar gösterilir. İlk açık tarihi veya tutar sıraya bağlıysa koşul yazılır. Örneğin BT03’te gelir 2. günde gerçekleşirse, ödeme önce olduğunda 2. gün 30 TL eksik olabilir ve 3. gün her iki sırada da 20 TL eksik kalır.
- **“Birikime ayrılan”** uygulamada kullanıcının ayırdığı pay olarak görünür. Vadesi gelen zorunlu gider etiketi kullanılmaz. 300 TL’den 30 TL birikim ayrılır ve 250 TL ödeme planlanırsa pay 20 TL’dir. 270 TL açılış zaten aynı ayırmayı içeriyorsa yine 20 TL. Ayırma gerçekleşmiş hesaplar arası transferse kaynak ve hedef aynı harekete bağlanır, deftere yeni tüketim olarak eklenmez.

## BT05 ve BT06 — Plan tarihi, gelir varsayımı ve para birimi

- Kısa ve uzun plan aynı tarihli olayları ve aynı gerçekleşme durumlarını kullanır. BT05’te +400, +300 ve +250 TL **gösterilen tarihlerde geleceği varsayılan gelirlerdir**. 8 Ocak kapsamındaki 50 TL pay, 4 Şubat’taki 180 TL açığı kapatmaz. Uzun planda 2 Mart’taki 70 TL açık da kendi tarihinde görünür. 6 Ocak geliri 8 Ocak’a kadar hesaba geçmezse kısa kapanış 130 TL açık olur. İlk kartta seçili bitiş, uzun görünümde ilk açık ve en büyük açık gösterilir. İzleyen açıklar tarih listesinde yer alır.
- İşlem ve defter tutarları, para birimi kimliği ile birlikte en küçük birim olarak tamsayı tutulur. 10,10 TL ve 0,20 TL girdisi 1.010 ve 20 kuruş olarak işlenir, sonuç 990 kuruş. Dil yalnız sunum ve giriş biçimini değiştirir. Kampüs seçimi, defter para birimini, tutarı veya işlem tarihini değiştirmez. Kur dönüşümü için açık kullanıcı işlemi ve ayrı tasarım gerekir. İlk prototip karşılaştırmasında sabit TRY ve tarih kullanılır.

## Kısa ekran metinleri

| Durum | Türkçe | English | Deutsch |
|---|---|---|---|
| BT01 ana kart | 3. gün açık riski var. Ödeme önce olursa 160 TL eksik kalır. | You may be short on day 3. If the payment is due first, you’ll be TRY 160 short. | Am 3. Tag könnte Geld fehlen. Ist die Zahlung zuerst fällig, fehlen dir 160 TRY. |
| BT01 senaryo detayı | Burs önce yatarsa bugün 140 TL’ye kadar harcayabilirsin. | If the grant arrives first, you can spend up to TRY 140 today. | Geht das Stipendium zuerst ein, kannst du heute bis zu 140 TRY ausgeben. |
| BT04 onay | Bu 600 TL burs, yeni 650 TL bakiyene dahil mi? **Evet, dahil** · **Henüz dahil değil** | Does your new balance of TRY 650 already include this TRY 600 grant? **Yes** · **Not yet** | Ist dieses Stipendium über 600 TRY bereits in deinem neuen Guthaben von 650 TRY enthalten? **Ja** · **Noch nicht** |
| Sıfır pay | Bugün ek harcama payın 0 TL. Bu planda açık yok. | No room for extra spending today. Your planned payments are covered. | Heute ist kein Geld für zusätzliche Ausgaben übrig. Deine geplanten Zahlungen sind gedeckt. |
| Açık var | 4 Şubat’ta 180 TL eksik kalacak. Bugün ek harcama yapmasan da. | You’ll be TRY 180 short on 4 February, even without extra spending today. | Am 4. Februar fehlen dir 180 TRY, auch ohne zusätzliche Ausgaben heute. |
| Birikim | Birikime 30 TL ayırdın. Bugünkü harcama payın 20 TL. | You set aside TRY 30 in savings. You have TRY 20 left to spend today. | Du hast 30 TRY zum Sparen zurückgelegt. Heute kannst du noch 20 TRY ausgeben. |
| BT06 gösterim | Kalan tutar 9,90 TL | Remaining balance TRY 9.90 | Verbleibendes Guthaben 9,90 TRY |

BT01’de mevcut 140 TL ile koşullu 140 TL pay iki farklı bilgi olarak sunulur. Almanca ve İngilizce metinlerin anlamı cihazda yerel konuşanlarla kontrol edilir. [Arayüz taslağı](V1_INTERFACE_AND_LOCALIZATION.md) · [İlk cihaz kabul listesi](../testing/FIRST_DEVICE_ACCEPTANCE.md)
