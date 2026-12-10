"""Check the 0.12 interface with the same synthetic 0.11 workspace."""
import argparse
from copy import deepcopy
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
workspace_key = 'unipeg-ledger-workspace-v1'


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

with sync_playwright() as driver:
    browser = driver.chromium.launch(executable_path=str(args.chromium) if args.chromium else None, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
    page.clock.set_fixed_time(datetime(2026, 12, 10, 9, tzinfo=timezone.utc))
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def button(name):
        return page.get_by_role('button', name=name, exact=True)

    def tap(name, role='button'):
        page.get_by_role(role, name=name, exact=True).click()

    def field(name, value):
        page.get_by_role('textbox', name=name, exact=True).fill(value)

    def see(value):
        expect(page.get_by_text(value, exact=True).first).to_be_visible()

    def heading(name):
        return page.get_by_role('heading', name=name, exact=True)

    def stored():
        return page.evaluate('(key) => JSON.parse(localStorage.getItem(key))', workspace_key)

    def replace(value):
        page.evaluate('([key, value]) => localStorage.setItem(key, JSON.stringify(value))', [workspace_key, value])
        page.reload()

    page.goto(f'http://127.0.0.1:{server.server_port}')
    tap('Bir bütçe planı oluştur')
    field('Başlangıç bakiyesi', '1550')
    tap('Devam')
    tap('Beklediğim gelir yok')
    tap('Devam')
    tap('Ödeme ekle')
    field('İşlem adı · 1', 'Kira')
    field('Tutar (boşsa bilinmiyor) · 1', '1300')
    field('Tarih (boşsa bilinmiyor) · 1', '2026-12-12')
    tap('Defteri oluştur')
    see('250 TL')
    original = stored()

    directory = args.candidate_web.resolve()
    page.reload()
    see('250 TL')
    assert stored() == original
    expect(button('Harcama dene')).to_be_in_viewport()
    expect(button('Sıradaki ödeme · 1.300 TL')).to_be_in_viewport()
    see('Kira · 12 Aralık 2026')
    tap('Harcama dene')
    field('Harcama tutarı', '180')
    assert stored() == original
    tap('Kaydet')
    see('Bugünkü deneme · 180 TL')
    assert stored()['ledgers'][0]['trial']['amount'] == 18000

    tap('Plan', 'tab')
    tap('12 ay')
    horizon = page.get_by_text('Hesap bitişi ·', exact=False).first.inner_text()
    assert '2027' in horizon
    tap('Takvim', 'tab')
    expect(page.get_by_role('tab', name='Takvim', exact=True)).to_have_attribute('aria-selected', 'true')
    tap('Bütçe planı', 'tab')
    see(horizon)
    expect(button('Kira · −1.300 TL')).to_be_visible()

    for amount, label in [(1550, '0 TL'), (1610, '60 TL'), (None, None)]:
        scenario = deepcopy(original)
        scenario['ledgers'][0]['rules'][0]['amount'] = amount * 100 if amount is not None else None
        replace(scenario)
        if label:
            see(label)
            if amount == 1550:
                see('Bu planda açık yok')
            else:
                expect(heading('İlk olası açık')).to_be_visible()
        else:
            expect(heading('Hesap için bilgi eksik')).to_be_visible()
            tap('Eksik bilgileri gör')
            see('Kira · tutar eksik')

    replace(original)
    tap('Keşfet', 'tab')
    tap('Kampüs seç')
    tap('Sakarya Üniversitesi · Esentepe · Sakarya · Türkiye')
    expect(button('Filtreler')).to_have_attribute('aria-expanded', 'false')
    expect(heading('Paribu Cineverse Serdivan')).to_be_attached()
    tap('Filtreler')
    tap('Eğlence')
    expect(button('Filtreler · Eğlence')).to_have_attribute('aria-expanded', 'false')
    field('Mekân veya etkinlik ara', 'Paribu')
    expect(heading('Paribu Cineverse Serdivan')).to_be_in_viewport()
    see('Fiyat bilinmiyor')

    tap('Ayarlar', 'tab')
    expect(button('Bu defteri sil')).to_have_count(0)
    tap('Defter ayrıntıları')
    tap('Bu defteri sil')
    see('Bu defter ve içindeki kayıtlar cihazdan silinecek.')
    tap('Vazgeç')
    assert len(stored()['ledgers']) == 1

    page.set_viewport_size({'width': 320, 'height': 760})
    page.add_style_tag(content='body { zoom: 1.25; }')
    for language, settings, today, plan, calendar, budget in [
        ('Türkçe', 'Ayarlar', 'Bugün', 'Plan', 'Takvim', 'Bütçe planı'),
        ('English', 'Settings', 'Today', 'Plan', 'Calendar', 'Budget plan'),
        ('Deutsch', 'Einstellungen', 'Heute', 'Plan', 'Kalender', 'Budgetplan'),
    ]:
        tap(language, 'radio')
        tap(today, 'tab')
        expect(heading(today)).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
        tap(plan, 'tab')
        tap(calendar, 'tab')
        expect(page.get_by_role('tab', name=calendar, exact=True)).to_be_visible()
        tap(budget, 'tab')
        assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
        tap(settings, 'tab')
    assert not errors, errors
    print('0.12 interface passed: 0.11 state, expense, first payment, plan/calendar, zero, gap, missing data, filters, settings, three languages.')
