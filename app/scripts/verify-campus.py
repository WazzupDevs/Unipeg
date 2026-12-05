"""Exercise Discover and a 0.6 workspace upgrade in the mobile web export."""
import argparse
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading

from playwright.sync_api import expect, sync_playwright


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('previous_web', type=Path)
parser.add_argument('candidate_web', type=Path)
parser.add_argument('--chromium', type=Path)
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
        return page.get_by_role('button', name=name, exact=True)

    def tap(name):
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
    old = saved()
    directory = args.candidate_web.resolve()
    page.reload()
    text('Eldeki para · 300 TL')
    assert saved() == old

    tab('Keşfet')
    tap('Kampüs seç')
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
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    assert not errors, errors
    print('0.7 Discover QA passed: 0.6 upgrade, sources, totals, plan, custom campus, free event, currency and favorites.')
