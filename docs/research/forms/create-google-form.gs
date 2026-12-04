/**
 * Creates a single unpublished copy of the UniPeg survey in the executing
 * account. Review responder permissions and publish from Google Forms.
 */
function createUniPegForm() {
  const form = FormApp.create('UniPeg öğrenci geri bildirimi', false);
  form.setDescription([
    'Öğrencilerin bir harcama yapmadan önce paralarının ne zamana kadar yeteceğini nasıl düşündüğünü araştırıyoruz.',
    'Katılım isteğe bağlıdır ve yaklaşık 3–4 dakika sürer.',
    'Ad, e-posta, telefon, okul numarası, hesap görüntüsü, gerçek bakiye veya borç tutarı yazmayın.',
    'Bazı sorularda örnek tutarlar yer alır. Yanıtlar proje ekibinin ürün araştırmasında toplu biçimde değerlendirilir.',
    'İstediğiniz zaman formu göndermeden kapatabilirsiniz.'
  ].join(' '));
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setPublishingSummary(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Yanıtın için teşekkürler.');

  function choice(title, choices) {
    return form.addMultipleChoiceItem().setTitle(title).setChoiceValues(choices);
  }

  choice(
    '18 yaş veya üzerindeyim, üniversite öğrencisiyim ve gönüllü olarak devam etmek istiyorum.',
    ['Kabul ediyorum']
  ).setHelpText('Kabul etmiyorsanız formu göndermeden kapatın.').setRequired(true);

  const used = form.addMultipleChoiceItem()
    .setTitle('UniPeg’in kapalı beta sürümünü kullandın mı?')
    .setRequired(true);

  const beta = form.addPageBreakItem().setTitle('Beta görevi');
  form.addTextItem()
    .setTitle('Ekrana göre bugün ne kadar harcayabilirsin ve hesap hangi ödeme gününü kapsıyor?')
    .setHelpText('Örnek ekran: Bugün 50 TL’ye kadar harcayabilirsin. 5. günkü zorunlu ödeme hesapta var. 6. gün beklenen gelir bugünkü bakiyende yok.');
  choice(
    'Uygulamanın gösterdiği tutarın hangi tarihe ve varsayıma bağlı olduğunu ne kadar rahat anladın?',
    ['Çok rahat', 'Kısmen', 'Anlayamadım', 'Bu ekrana ulaşmadım']
  );
  choice(
    'UniPeg’i ilk kullandığın günden sonra, farklı bir günde başka bir harcama kararı için kullandın mı?',
    ['Evet', 'Hayır', 'İlk kullanımdan henüz bir gün geçmedi', 'Hatırlamıyorum']
  );
  form.addTextItem()
    .setTitle('Karar vermene yardımcı olmayan ya da seni şaşırtan bir şey oldu mu?')
    .setHelpText('Lütfen kişisel veya finansal bilgi yazma.');

  const discovery = form.addPageBreakItem().setTitle('Öğrenci araştırması');
  choice(
    'Son 30 günde elindeki para ile yaklaşan ödemelerini birlikte düşünerek bir harcamaya kaç kez karar vermen gerekti?',
    ['Hiç', '1', '2–3', '4+', 'Hatırlamıyorum']
  );
  choice(
    'Son sefer ne yaptın?',
    ['Kafamdan hesapladım', 'Takvim, not veya tablo', 'Banka ekranı', 'Bütçe uygulaması',
      'Birinden yardım aldım', 'Böyle bir karar olmadı', 'Diğer']
  );
  choice(
    'Seni en çok ne zorladı?',
    ['Gelirin tarihi', 'Giderin tarihi', 'Tutarı bilmiyordum', 'Aynı güne denk gelen ödemeler',
      'Mevcut yöntem yeterliydi', 'Bu durum olmadı', 'Diğer']
  );

  const shared = form.addPageBreakItem().setTitle('Ortak bölüm');
  choice(
    'Böyle bir işi çözmek için geçmişte bir bütçe aracına para ödedin mi?',
    ['Evet', 'Hayır', 'Hatırlamıyorum', 'Yanıtlamak istemiyorum']
  );
  choice(
    'İlk harcama cevabı ücretsiz olsa hangi ek işlevi merak ederdin?',
    ['Şifreli kurtarma', 'Birden fazla cihaz', 'Dönemlik detay', 'İzinli kampüs seçenekleri',
      'Hiçbiri', 'Emin değilim']
  );
  choice('Uygulamada hangi dili tercih ederdin?', ['Türkçe', 'English', 'Deutsch', 'Başka', 'Fark etmez']);

  used.setChoices([used.createChoice('Evet', beta), used.createChoice('Hayır', discovery)]);
  // This page break governs navigation after the preceding beta section.
  discovery.setGoToPage(shared);

  console.log('Form düzenleme bağlantısı: ' + form.getEditUrl());
}
