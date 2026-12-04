# Google Form — UniPeg öğrenci araştırması

**Tarih** — 4 Aralık 2026. Form proje sahibinin Google hesabında yayımlandı. 12 soru, iki bölüm yönlendirmesi ve ortak kapanış canlı yanıtlayıcı görünümünde doğrulandı. E-posta toplama ve yanıt özeti kapalı. Erişim bağlantısı proje sahibine teslim edilir. Uygulamayı kullanmamış kişiler araştırma bölümüne ayrılır.

## Formda görünen metin

**Başlık** — UniPeg öğrenci geri bildirimi

> Öğrencilerin bir harcama yapmadan önce paralarının ne zamana kadar yeteceğini nasıl düşündüğünü araştırıyoruz. Katılım isteğe bağlıdır ve yaklaşık 3–4 dakika sürer. Ad, e-posta, telefon, okul numarası, hesap görüntüsü, gerçek bakiye veya borç tutarı yazmayın. Bazı sorularda örnek tutarlar yer alır. Yanıtlar proje ekibinin ürün araştırmasında toplu biçimde değerlendirilir. İstediğiniz zaman formu göndermeden kapatabilirsiniz.

| Bölüm | Soru | Yanıt biçimi |
|---|---|---|
| Katılım | 18 yaş veya üzerindeyim, üniversite öğrencisiyim ve gönüllü olarak devam etmek istiyorum. | Kabul ediyorum. Kabul etmiyorsanız formu göndermeden kapatın. |
| Ayırma | UniPeg’in kapalı beta sürümünü kullandın mı? | Evet → Beta görevi. Hayır → Öğrenci araştırması. |
| Beta görevi | Şu örnek ekranı bir arkadaşına anlat. “Bugün 50 TL’ye kadar harcayabilirsin. 5. günkü zorunlu ödeme hesapta var. 6. gün beklenen gelir bugünkü bakiyende yok.” Ekrana göre bugün ne kadar harcayabilirsin ve hesap hangi ödeme gününü kapsıyor? | Kısa yanıt. Yalnızca ekrandaki sentetik tutar ve gün. |
| Beta görevi | Uygulamanın gösterdiği tutarın hangi tarihe ve varsayıma bağlı olduğunu ne kadar rahat anladın? | Çok rahat / Kısmen / Anlayamadım / Bu ekrana ulaşmadım. |
| Beta görevi | UniPeg’i ilk kullandığın günden sonra, farklı bir günde başka bir harcama kararı için kullandın mı? | Evet / Hayır / İlk kullanımdan henüz bir gün geçmedi / Hatırlamıyorum. |
| Beta görevi | Karar vermene yardımcı olmayan ya da seni şaşırtan bir şey oldu mu? | İsteğe bağlı kısa yanıt. Özel finans bilgisi yazma. Bölüm sonu → Ortak bölüm. |
| Öğrenci araştırması | Son 30 günde elindeki para ile yaklaşan ödemelerini birlikte düşünerek bir harcamaya kaç kez karar vermen gerekti? | Hiç / 1 / 2–3 / 4+ / Hatırlamıyorum. |
| Öğrenci araştırması | Son sefer ne yaptın? | Kafamdan hesapladım / Takvim, not veya tablo / Banka ekranı / Bütçe uygulaması / Birinden yardım aldım / Böyle bir karar olmadı / Diğer. |
| Öğrenci araştırması | Seni en çok ne zorladı? | Gelirin tarihi / Giderin tarihi / Tutarı bilmiyordum / Aynı güne denk gelen ödemeler / Mevcut yöntem yeterliydi / Bu durum olmadı / Diğer. Bölüm sonu → Ortak bölüm. |
| Ortak bölüm | Böyle bir işi çözmek için geçmişte bir bütçe aracına para ödedin mi? | Evet / Hayır / Hatırlamıyorum / Yanıtlamak istemiyorum. |
| Ortak bölüm | İlk harcama cevabı ücretsiz olsa hangi ek işlevi merak ederdin? | Şifreli kurtarma / Birden fazla cihaz / Dönemlik detay / İzinli kampüs seçenekleri / Hiçbiri / Emin değilim. |
| Ortak bölüm | Uygulamada hangi dili tercih ederdin? | Türkçe / English / Deutsch / Başka / Fark etmez. |

Metin taslağında katılım ve ayırma sorusu zorunlu. Diğer sorular atlanabilir. Sentetik soru Google Forms quizine çevrilmez ve doğru cevap son ekranda gösterilmez. Anlam kontrolünde doğru yanıt **50 TL ve 5. gün**. Gerçek kullanım, ilk doğru cevap süresi ve tarih/varsayım açıklaması moderatörlü görevle ayrıca ölçülür.

## Kurulum ve dağıtım

[Hazır oluşturma betiği](forms/create-google-form.gs) yeni Google Apps Script projesine yapıştırılıp `createUniPegForm` çalıştırıldığında kullanıcının hesabında yayımlanmamış form açar. Çalıştırma günlüğündeki düzenleme bağlantısı yalnız yöneticide kalır. Form yapısı ve izin ayarları denetlendikten sonra Google Forms üzerinden yayımlanır. Betik Google Forms dışında servis kullanmaz, paylaşım ve gönderi başlatmaz (S065).

- Ayarlar → Yanıtlar bölümünde e-posta toplama, yanıt makbuzu ve bir yanıtla sınırlandırma kapalı. Sunum bölümünde yanıt özeti ve başka yanıt gönderme bağlantısı kapalı. Dosya yükleme alanı yok. Tek yanıt sınırı açılırsa Google oturumu gerekir (S061).
- Çoktan seçmeli kullanım sorusu için cevaba göre bölüm yönlendirmesi açılır. İki dalın sonunda Ortak bölüme geçilir. Google Forms bölüm yönlendirmesini çoktan seçmeli ve açılır liste sorularında destekler (S062).
- Ham yanıtlar için erişim sınırlı, otomatik tablo paylaşımı kapalı ve silme planı yayından önce belirlenir. Ham yanıtlar, form yönetim bağlantısı ve katılımcı listesi Git’e eklenmez. Kapalı beta erişimi formdan ayrı yürütülür.
- Yayın önizlemesinde iki dal, katılım metni ve ortak kapanış doğrulanır. Proje sahibi yayımlanan **yanıtlayıcı bağlantısını** istediği gruba kendisi iletir. Kullanılmamışsa bu yanıt keşif verisi olarak sayılır. Test katılımı veya ölçülen tutundurma olarak kullanılmaz.

[Kapalı beta planı](../management/CLOSED_BETA_PLAN.md) · [Görüşme protokolü](R01-student-interview-protocol.md)
