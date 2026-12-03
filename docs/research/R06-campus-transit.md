# R06 — Kampüs ulaşımı ve dönemlik erişim

**Tarih** — 3 Aralık 2026 (TSİ). Masa başı kaynak kıyası ve sentetik model. Canlı tarife kataloğu yok.

## İki ulaşım modeli

| Kampüs örneği | Birincil dayanak | Modelde gereken ayrım | Hak ve güncellik durumu |
|---|---|---|---|
| Sakarya Esentepe, 12 Yazlık–Kampüs–Esentepe | S057 belediye ulaşım portalı, 19 Aralık 2025 revizyonlu hat sayfası ve öğrenci satırı. | Hat ve kullanıcı koşulu, kullanım başına gider, kullanıcının bildirdiği kart yükleme ve binişin ayrı kayıt biçimleri. | Sayfa bilgilendirme amacı ve çoğaltma kısıtı bildiriyor. Kamuya açık araştırmada bağlantı ve kapsam tutuluyor. Tutar dışa taşınmıyor. Revizyon tarihi Aralık 2026 fiilî ücretini doğrulamıyor. |
| Frankfurt Goethe Üniversitesi, dönem bileti | S058 üniversite katkı dökümü, S059 öğrenci temsilciliği FAQ, S060 RMV tarife koşulları. | Öğrencinin kayıt ve ödeme zamanı ile biletin başlangıç/bitişi ayrı. Kapsanan kullanım, dönem katkısı ve istisna yolculuk farklı olaylar. | Bileşen, dönem ve kullanım koşulları resmî kaynakta görüldü. Bu öğrencinin hakkı veya dışarıya ücret veri yayını izni doğrulanmadı. |

Rota ile kampüs aidiyeti, kullanıcının kimliği veya kesin konumu kaydedilmeden modellenecek bir dış referanstır. Bir kentte listelenen “öğrenci” kategorisi, her öğrencinin o ücreti veya her hatta aynı hakkı kullanabildiği şeklinde işlenmez. Kurum kaydı, portalın yayın tarihi, tarife revizyonu ve gözlem tarihi ayrı tutulur. Yeniden yayımlama için uygun lisans, hak sahibi veya yetki belirlenince R10 incelemesine bağlanır.

## Model ve karşılaştırma

| Kayıt | Alan adayı | Nakit akışı kontrolü |
|---|---|---|
| Tekil biniş | Hat, geçerlilik, kullanıcı koşulu, para birimi, hizmet birimi | Cüzdandan ödeme veya kart yükleme seçilince nakdin hangi anda azaldığını tanımla. Aynı masrafı iki olay olarak toplamaya izin verme. |
| Dönemlik gider | Ödeme tarihi, toplam kişisel ödeme, dönem başlangıç/bitiş, varsa kapsanan bileşen | Bir defa finansal ödeme, istenirse analitik ay payı. Aylık pay kişisel nakit takviminde ikinci kesintiye dönüşmez. |
| Kapsanan yolculuk | Bölge ve araç tipi, geçerli hak, ek ücret veya istisna | Sadece hak ve kapsam doğrulanmışsa yeni nakit etkisi sıfır senaryosu. Bilinmeyen uygunlukta sıfır sonucu verme. |
| Kapsam dışı yolculuk | Kapsam dışı hizmet ve yalnız biliniyorsa kişisel tutar | İlave gider. Biletin varlığı ek gideri kendiliğinden silmez. |

Bir öğrencinin yolculuk başına gideri ile diğer öğrencinin önceden ödediği dönem hakkını aynı fiyat türü gibi sıralamak iki hataya yol açar. Ödeme anı kaybolur ve kapsanan yolculukta 0 ek nakdin dönemin ücretsiz olduğu sanılabilir. Kıyas ancak aynı yolculuk kapsamı, uygunluk, ödeme dönemleri ve ilave ücret bilinince mali karar girdisi olabilir. Güncel güvenilir fiyat yokken kişisel giriş akışı çalışır.

## Sentetik tekrar

Bu rakamlar şehir veya işletmeci tarifesi değildir. Her satır bağımsız örnek.

| Koşul | Beklenen |
|---|---|
| Nakit 400 birim ve yolculuk başına 12 birim, iki ayrı biniş | Doğrudan ödeme varsayımında 376 nakit kalır. |
| Nakit 400 ve 100 birim kart yükleme, iki binişin her biri kartta 12 birim | 300 nakit ve 76 ulaşım hakkı kalır. İki biniş nakitten tekrar düşmez. Yükleme öncesi kart bakiyesi sıfır. |
| Nakit 400 ve dönem ödemesi 240, bunun 150 birimi ulaşım bileşeni | Nakit 160. Sonraki kapsanan binişin ek maliyeti 0. 150 bileşeni ikinci harcamaya dönüşmez. |
| Dönem ödendi fakat aday yolculuk kapsamında değil | Kendi ücretini girerse ayrı gider. Tutar bilinmiyorsa sonuç koşullu. |
| Öğrenci statüsü, kart hakkı veya tarih belirsiz | Öğrenci tarifesini ya da sıfır ek ücreti otomatik uygulama. Kaynağı ve ek bilgi gereğini göster. |

Ek sınama, dönem ücretinin açılış nakdine zaten işlendiği durumdur. Aynı ödeme tekrar yaratılmaz. Sentetik devre ve kart bakiyesi toplama varsayımı R03/R04 ve A03–A06 ile birlikte sınanacak. Daha fazla kampüs veya fiyat doğrulaması bu örneklerden çıkarılamaz.

[Kaynak sicili](../evidence/SOURCE_REGISTER.md) · [Veri standardı](../data/DATA_RESEARCH_STANDARD.md) · [R06](R06-local-price-data.md)
