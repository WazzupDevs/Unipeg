"""Exercise Discover and a 0.6 workspace upgrade in the mobile web export."""
import argparse
import re
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading

from playwright.sync_api import expect, sync_playwright


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('previous_web', type=Path)
parser.add_argument('candidate_web', type=Path)
parser.add_argument('--chromium', type=Path)
parser.add_argument('--campus-week', action='store_true', help='Verify sourced weekly listings, registration, offer eligibility and expiry.')
parser.add_argument('--catalog-pack', type=Path, help='Verify the 0.10 local pack and total-budget results.')
parser.add_argument('--lifecycle', action='store_true', help='Also verify the 0.8 calendar, settlement and currency paths.')
args = parser.parse_args()
for folder in (args.previous_web, args.candidate_web):
    if not (folder / 'index.html').is_file():
        parser.error(f'Missing index.html: {folder}')
directory = args.previous_web.resolve()


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=directory, **kwargs)

    def log_message(self, *_):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f'http://127.0.0.1:{server.server_port}'
key = 'unipeg-ledger-workspace-v1'

with sync_playwright() as driver:
    browser = driver.chromium.launch(executable_path=str(args.chromium) if args.chromium else None, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 360, 'height': 760}, is_mobile=True, has_touch=True, timezone_id='Europe/Istanbul')
    page.clock.set_fixed_time(datetime(2026, 12, 5, 15, tzinfo=timezone.utc))
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def button(name):
        if name == 'Kampüsü değiştir':
            return page.get_by_role('button', name=re.compile(r'^Kampüsü değiştir(?: · .+)?$'))
        return page.get_by_role('button', name=name, exact=True)

    def tap(name):
        if name in ('Eğlence', 'Ücretsiz giriş', 'Tümü') and button(name).count() == 0:
            page.get_by_role('button', name=re.compile(r'^Filtreler(?: · .+)?$')).click()
        if name in ('Yer veya etkinlik ekle', 'Katalog paketi yükle') and button(name).count() == 0:
            button('Yerler ve katalog').click()
        button(name).click()

    def field(name):
        return page.get_by_role('textbox', name=name, exact=True)

    def tab(name):
        page.get_by_role('tab', name=name, exact=True).click()

    def text(value):
        expect(page.get_by_text(value, exact=True).first).to_be_visible()

    def heading(name):
        return page.get_by_role('heading', name=name, exact=True)

    def saved():
        return page.evaluate('(key) => JSON.parse(localStorage.getItem(key))', key)

    page.goto(url)
    tap('Bir bütçe planı oluştur')
    field('Başlangıç bakiyesi').fill('300')
    tap('Devam')
    tap('Beklediğim gelir yok')
    tap('Devam')
    tap('Beklediğim ödeme yok')
    tap('Defteri oluştur')
    text('Eldeki para · 300 TL')
    if args.lifecycle:
        tab('Keşfet')
        tap('Kampüs seç')
        tap('Goethe-Universität Frankfurt · Campus Westend · Frankfurt am Main · Deutschland')
        heading('Mensa Casino').locator('..').get_by_role('button', name='Favoriye ekle').click()
        expect(heading('Mensa Casino').locator('..').get_by_role('button', name='Favoriden çıkar')).to_be_visible()
        tab('Bugün')
    old = saved()
    directory = args.candidate_web.resolve()
    page.reload()
    text('Eldeki para · 300 TL')
    assert saved() == old

    tab('Keşfet')
    tap('Kampüsü değiştir' if args.lifecycle else 'Kampüs seç')
    field('Üniversite, kampüs veya şehir ara').fill('sau esentepe')
    tap('Sakarya Üniversitesi · Esentepe · Sakarya · Türkiye')
    tap('Eğlence')
    cinema = heading('Paribu Cineverse Serdivan').locator('..')
    expect(cinema).to_be_visible()
    expect(cinema.get_by_text('Fiyat bilinmiyor', exact=True)).to_be_visible()
    cinema.get_by_role('button', name='Favoriye ekle').click()
    cinema.get_by_role('button', name='Bütçende dene').click()
    text('Tutar bilinmiyorsa hesap bekler. Ücretsizse 0 gir.')
    field('Yer, yemek veya bilet tutarı · TRY').fill('180')
    field('Gidiş-dönüş ulaşım (yoksa boş)').fill('60')
    field('Ek masraf (yoksa boş)').fill('120')
    text('360 TL')
    if args.lifecycle:
        field('Ziyaret tarihi').fill('2026-12-08')
        field('Ödeme tarihi').fill('2026-12-05')
    assert saved()['ledgers'][0] == old['ledgers'][0]
    tap('Gideri plana ekle')
    expect(heading('Plan')).to_be_visible()
    rules = saved()['ledgers'][0]['rules']
    assert len(rules) == 1 and rules[0]['name'] == 'Paribu Cineverse Serdivan'
    assert rules[0]['amount'] == 36_000 and rules[0]['category'] == 'social'

    tab('Keşfet')
    tap('Kampüsü değiştir')
    tap('Üniversitemi ekle')
    field('Üniversite adı').fill('Université Example')
    field('Kampüs adı (isteğe bağlı)').fill('Centre')
    field('Şehir').fill('Montréal')
    field('Ülke').fill('Canada')
    tap('Kaydet')
    text('Bu kampüs için henüz kayıt yok. Bildiğin bir yer veya etkinliği ekleyebilirsin.')
    tap('Yer veya etkinlik ekle')
    field('Yer veya etkinlik adı').fill('Film Club Montréal')
    tap('Etkinlik')
    field('Etkinlik tarihi (isteğe bağlı)').fill('2026-12-11')
    field('Kişisel fiyat (bilinmiyorsa boş, ücretsizse 0)').fill('0')
    field('İndirim veya giriş koşulu (isteğe bağlı)').fill('Öğrenci kartı')
    tap('Kaydet')
    tap('Ücretsiz giriş')
    text('Öğrenci kartı')
    tap('Bütçende dene')
    text('Toplam 0. Bu ziyaret nakit planını değiştirmiyor.')
    field('Gidiş-dönüş ulaşım (yoksa boş)').fill('20')
    text('20 TL')
    tap('Keşfet’e dön')
    tap('Kaydı düzenle')
    tap('EUR')
    field('Kişisel fiyat (bilinmiyorsa boş, ücretsizse 0)').fill('8')
    tap('Kaydet')
    film = heading('Film Club Montréal').locator('..')
    film.get_by_role('button', name='Bütçende dene').click()
    expect(field('Yer, yemek veya bilet tutarı · TRY')).to_have_value('')
    text('Kayıt farklı para biriminde. Kendi tutarını gösterilen para biriminde gir.')
    tap('Keşfet’e dön')
    tap('Yer veya etkinlik ekle')
    field('Yer veya etkinlik adı').fill('Free Film Night')
    tap('Etkinlik')
    field('Etkinlik tarihi (isteğe bağlı)').fill('2026-12-11')
    field('Kişisel fiyat (bilinmiyorsa boş, ücretsizse 0)').fill('0')
    tap('Kaydet')
    heading('Film Club Montréal').locator('..').get_by_role('button', name='Bütçende dene').click()
    field('Yer, yemek veya bilet tutarı · TRY').fill('60')
    field('Gidiş-dönüş ulaşım (yoksa boş)').fill('20')
    text('Aynı ulaşım ve ek masrafla · 20 TL · 60 TL daha az')
    tap('Keşfet’e dön')
    page.reload()
    tab('Keşfet')
    text('Université Example')
    text('Film Club Montréal')
    tap('Favoriler')
    text('Paribu Cineverse Serdivan')
    assert saved()['ledgers'][0]['opening'] == 30_000
    if args.lifecycle:
        tab('Bugün')
        tap('Planı aç')
        tap('Davet hazırla')
        content = page.get_by_text('Paribu Cineverse Serdivan', exact=False).first
        assert '360 TL' not in content.inner_text()
        assert '8 Aralık 2026' in content.inner_text()
        tap('Geri')
        tap('Kart ödemesini işle')
        field('Gerçekleşen tutar').fill('340')
        field('Ekstre ödeme tarihi').fill('2026-12-15')
        tap('Devam')
        tap('Yeni ekstre ödemesi oluştur')
        tap('Gerçekleşen işlemi kaydet')
        text('Gerçekleşen harcama · 340 TL · Kart ekstresine işlendi')
        text('Planlandı')
        recorded = saved()['ledgers'][0]
        assert recorded['cardPurchases'][0]['visitRuleId'] == recorded['rules'][0]['id']
        assert list(recorded['changes'].values())[0]['status'] == 'skipped'
        assert len(recorded['rules']) == 2
        tab('Bugün')
        text('Eldeki para · 300 TL')
        tap('Planı aç')
        tap('Son değişikliği geri al')
        tap('Nakit ödemeyi işle')
        field('Gerçekleşen tutar').fill('250')
        tap('Hayır, bu işlemi ekle')
        tap('Gerçekleşen işlemi kaydet')
        text('Gerçekleşen harcama · 250 TL')
        tap('Planı iptal et')
        text('Etkinlik iptal edilir, gerçekleşen ödeme defterde kalır.')
        tap('Planı iptal et')
        text('İptal edildi')
        tap('Planı yeniden aç')
        text('Planlandı')
        tap('Ziyaret tarihini değiştir')
        field('Ziyaret tarihi').fill('2026-12-09')
        tap('Kaydet')
        tab('Bugün')
        text('Eldeki para · 50 TL')
        page.clock.set_fixed_time(datetime(2026, 12, 9, 15, tzinfo=timezone.utc))
        page.reload()
        tap('Planı aç')
        tap('Katıldım, tamamla')
        text('Tamamlandı')
        tap('Bu yeri yeniden planla')
        text('Tutar bilinmiyorsa hesap bekler. Ücretsizse 0 gir.')
        tap('Keşfet’e dön')
        heading('Free Film Night').locator('..').get_by_role('button', name='Bütçende dene').click()
        tap('Takvime ekle')
        text('Planlandı')
        tab('Bugün')
        text('Eldeki para · 50 TL')
        assert len(saved()['ledgers'][0]['changes']) == 1

        # An isolated browser page exercises the new-ledger currency picker without touching the sample above.
        currency_page = browser.new_page(viewport={'width': 360, 'height': 760})
        currency_page.goto(url)
        currency_page.get_by_role('button', name='Bir bütçe planı oluştur', exact=True).click()
        currency_page.get_by_role('button', name='Defter adı, tarih ve para birimi', exact=True).click()
        currency_page.get_by_role('button', name='Diğer para birimleri', exact=True).click()
        currency_page.get_by_role('textbox', name='Para birimi adı veya kodu', exact=True).fill('JPY')
        currency_page.get_by_role('button', name='JPY', exact=False).first.click()
        currency_page.get_by_role('textbox', name='Başlangıç bakiyesi', exact=True).fill('1,5')
        expect(currency_page.get_by_role('button', name='Devam', exact=True)).to_be_disabled()
        currency_page.get_by_role('textbox', name='Başlangıç bakiyesi', exact=True).fill('5000')
        currency_page.get_by_role('button', name='Devam', exact=True).click()
        currency_page.get_by_role('button', name='Beklediğim gelir yok', exact=True).click()
        currency_page.get_by_role('button', name='Devam', exact=True).click()
        currency_page.get_by_role('button', name='Beklediğim ödeme yok', exact=True).click()
        currency_page.get_by_role('button', name='Defteri oluştur', exact=True).click()
        expect(currency_page.get_by_text('Eldeki para · 5.000 JPY', exact=True)).to_be_visible()
        print('Integrated cycle passed: calendar, invitation, card and cash settlement, undo, cancellation, return visit and JPY.')
    if args.campus_week:
        page = browser.new_page(viewport={'width': 360, 'height': 760}, is_mobile=True, has_touch=True, timezone_id='Europe/Istanbul')
        page.clock.set_fixed_time(datetime(2026, 12, 6, 10, tzinfo=timezone.utc))
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url)
        tap('Bir bütçe planı oluştur')
        tap('Defter adı, tarih ve para birimi')
        tap('EUR')
        field('Başlangıç bakiyesi').fill('50')
        tap('Devam')
        tap('Beklediğim gelir yok')
        tap('Devam')
        tap('Beklediğim ödeme yok')
        tap('Defteri oluştur')
        text('Eldeki para · 50 EUR')
        tab('Keşfet')
        tap('Kampüs seç')
        tap('Goethe-Universität Frankfurt · Campus Westend · Frankfurt am Main · Deutschland')
        tab('Bugün')
        text('Duyuru sayısı · 5')
        tap('Haftalık etkinlikleri gör')
        text('6 Aralık 2026 – 12 Aralık 2026')
        heading('Cornelia Goethe Salon').locator('..').get_by_role('button', name='Bütçende dene').click()
        text('Duyurudaki kayıt süresi geçti.')
        field('Yer, yemek veya bilet tutarı · EUR').fill('0')
        expect(button('Takvime ekle')).to_have_count(0)
        tap('Önceden kaydım var')
        expect(button('Takvime ekle')).to_be_visible()
        tap('Keşfet’e dön')
        tap('Ücretsiz giriş')
        expect(heading('Cornelia Goethe Salon')).to_have_count(0)
        talk = heading('Bildgespräch mit Angelika Grünberg').locator('..')
        talk.get_by_role('button', name='Favoriye ekle').click()
        talk.get_by_role('button', name='Bütçende dene').click()
        expect(field('Yer, yemek veya bilet tutarı · EUR')).to_have_value('')
        tap('Kaynak tutarını kullan')
        expect(field('Yer, yemek veya bilet tutarı · EUR')).to_have_value('0')
        field('Gidiş-dönüş ulaşım (yoksa boş)').fill('3,50')
        text('3,5 EUR')
        field('Ziyaret tarihi').fill('2026-12-13')
        text('Ziyaret tarihini duyurudaki günlerden seç.')
        expect(button('Gideri plana ekle')).to_have_count(0)
        field('Ziyaret tarihi').fill('2026-12-12')
        tap('Gideri plana ekle')
        assert saved()['ledgers'][0]['rules'][0]['visit']['transport'] == 350
        assert saved()['ledgers'][0]['rules'][0]['visit']['entry'] == 0
        tab('Keşfet')
        tap('Fırsatlar')
        museum = heading('Museum Giersch').locator('..')
        expect(museum.get_by_text('Bu üniversitenin geçerli öğrenci kartıyla', exact=True)).to_be_visible()
        tap('Ücretsiz giriş')
        expect(heading('Museum Giersch')).to_have_count(0)
        tap('Tümü')
        museum.get_by_role('button', name='Bütçende dene').click()
        expect(field('Yer, yemek veya bilet tutarı · EUR')).to_have_value('')
        tap('Koşulu sağlıyorum, bu tutarı kullan')
        expect(field('Yer, yemek veya bilet tutarı · EUR')).to_have_value('0')

        page.clock.set_fixed_time(datetime(2026, 12, 21, 10, tzinfo=timezone.utc))
        page.reload()
        tab('Keşfet')
        tap('Fırsatlar')
        text('Bu kampüste geçerli kaynaklı fırsat yok.')
        tap('Favoriler')
        archived = heading('Bildgespräch mit Angelika Grünberg').locator('..')
        expect(archived.get_by_text('Bu duyuru artık haftalık listede görünmüyor.', exact=True)).to_be_visible()
        expect(archived.get_by_role('button', name='Bütçende dene')).to_be_disabled()
        assert saved()['ledgers'][0]['rules'][0]['visit']['transport'] == 350
        print('Campus week passed: original events, source price consent, enrollment, transport, calendar, private history and expiry.')
    if args.catalog_pack:
        page = browser.new_page(viewport={'width': 360, 'height': 760}, is_mobile=True, has_touch=True, timezone_id='Europe/Istanbul')
        page.clock.set_fixed_time(datetime(2026, 12, 6, 10, tzinfo=timezone.utc))
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url)
        tap('Bir bütçe planı oluştur')
        tap('Defter adı, tarih ve para birimi')
        tap('EUR')
        field('Başlangıç bakiyesi').fill('50')
        tap('Devam')
        tap('Beklediğim gelir yok')
        tap('Devam')
        tap('Beklediğim ödeme yok')
        tap('Defteri oluştur')
        tab('Keşfet')
        tap('Kampüs seç')
        tap('Goethe-Universität Frankfurt · Campus Westend · Frankfurt am Main · Deutschland')
        initial_workspace = saved()
        tap('Katalog paketi yükle')

        def select_pack(path):
            with page.expect_file_chooser() as chooser:
                tap('JSON dosyası seç')
            chooser.value.set_files(path)

        select_pack({'name': 'invalid.json', 'mimeType': 'application/json', 'buffer': b'{"revision":2}'})
        text('Katalog dosyası okunamadı veya biçimi geçersiz.')
        expect(button('Paketi uygula')).to_have_count(0)
        select_pack(str(args.catalog_pack.resolve()))
        text('Paketteki kayıtlar · 3')
        assert saved() == initial_workspace
        tap('Paketi uygula')
        expect(button('Katalog paketi yükle')).to_be_visible()
        assert saved() == initial_workspace
        tap('Katalog paketi yükle')
        select_pack(str(args.catalog_pack.resolve()))
        text('Bu paket yüklü sürümden yeni olmalı.')
        tap('Vazgeç')
        tap('Toplam bütçeme göre')
        field('Toplam bütçe sınırım · EUR').fill('5')
        expect(heading('Bütçeye uyanlar · 1')).to_have_count(0)
        field('Gidiş-dönüş tutarı (ücretsizse 0)').fill('3')
        field('Ek masraflar (yoksa 0)').fill('1,50')
        text('Tahmini toplam · 4,5 EUR')
        talk = heading('Bildgespräch mit Angelika Grünberg').locator('..')
        expect(heading('Bütçeye uyanlar · 1')).to_be_visible()
        field('Toplam bütçe sınırım · EUR').fill('4')
        expect(heading('Bütçeyi aşanlar · 1')).to_be_visible()
        field('Toplam bütçe sınırım · EUR').fill('5')
        talk.get_by_role('button', name='Bütçende dene').click()
        expect(field('Gidiş-dönüş ulaşım (yoksa boş)')).to_have_value('3')
        expect(field('Ek masraf (yoksa boş)')).to_have_value('1,5')
        expect(field('Yer, yemek veya bilet tutarı · EUR')).to_have_value('')
        tap('Kaynak tutarını kullan')
        tap('Gideri plana ekle')
        assert saved()['ledgers'][0]['rules'][0]['visit']['transport'] == 300
        assert saved()['ledgers'][0]['rules'][0]['visit']['extras'] == 150
        page.clock.set_fixed_time(datetime(2026, 12, 13, 10, tzinfo=timezone.utc))
        page.reload()
        tap('Haftalık etkinlikleri gör')
        expect(heading('Todos seres encantados')).to_be_visible()
        text('Yüklenen katalog')
        print('Catalogue pack passed: validation, explicit apply, old revision, private state isolation, total classification, transfer and restart.')
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    assert not errors, errors
    print('Discover QA passed: prior workspace, sources, totals, plan, custom campus, free event, currency and favorites.')
