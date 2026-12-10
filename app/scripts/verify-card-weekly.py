from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse
import json
import re
import threading
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser(description='Verify 0.5 upgrade, card posting and weekly targets.')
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
    browser = driver.chromium.launch(
        executable_path=str(args.chromium) if args.chromium else None, args=['--no-sandbox']
    )
    page = browser.new_page(viewport={'width': 320, 'height': 720}, is_mobile=True, has_touch=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    def click(name, exact=True):
        page.get_by_role('button', name=name, exact=exact).click()
    def fill(name, value):
        page.get_by_role('textbox', name=name, exact=True).fill(value)
    def tab(name):
        page.get_by_role('tab', name=name, exact=True).click()
    def text(value):
        expect(page.get_by_text(value, exact=True).first).to_be_visible()
    def next_payment(amount):
        row = page.get_by_role('button', name=f'Sıradaki ödeme · {amount} TL', exact=True)
        if row.count():
            expect(row.get_by_text('Banka ekstresi · 8 Ocak 2027', exact=True)).to_be_visible()
        else:
            text(f'Sıradaki ödeme · Banka ekstresi · 8 Oca · {amount} TL')
    def saved():
        return page.evaluate('(key) => localStorage.getItem(key)', key)

    page.goto(url)
    click('Bir bütçe planı oluştur')
    fill('Başlangıç bakiyesi', '300')
    click('Defter adı, tarih ve para birimi')
    fill('Başlangıç tarihi', '2027-01-04')
    click('Devam')
    click('Beklediğim gelir yok')
    click('Devam')
    click('Beklediğim ödeme yok')
    click('Defteri oluştur')
    click('Gelir veya gider ekle')
    fill('İşlem adı', 'Banka ekstresi')
    click('Borç / kart ödemesi')
    fill('Tutar (boşsa bilinmiyor)', '150')
    fill('Tarih (boşsa bilinmiyor)', '2027-01-08')
    click('Kaydet')
    text('Eldeki para · 300 TL')
    tab('Ayarlar')
    click('Plan ayarları')
    fill('Kart limiti', '1000')
    fill('Kullanılan kart limiti', '200')
    click('Kaydet')
    tab('Bugün')
    click('Harcama dene')
    fill('Harcama tutarı', '80')
    click('Kredi kartı')
    fill('Ekstre ödeme tarihi', '2027-01-08')
    click('Kaydet')
    text('Bugünkü deneme · 80 TL')
    before = saved()
    directory = args.candidate_web.resolve()
    page.reload()
    text('Bugünkü deneme · 80 TL')
    assert saved() == before
    tab('Ayarlar')
    click('Haftalık pay belirle')
    fill('Yemek','100')
    click('Kaydet')
    tab('Bugün')
    click('Kartla harcadım, kaydet')
    fill('Harcama adı', 'Market')
    click('Yemek')
    click('Banka ekstresi · 150 TL')
    click('Tutar bu ekstreye dahil')
    click('Evet, kullanıma dahil')
    click('Gerçekleşen işlemi kaydet')
    text('Harcama deftere işlendi.')
    text('Eldeki para · 300 TL')
    next_payment(150)
    text('Harcanan 80 TL · Kalan 20 TL')
    ledger = json.loads(saved())['ledgers'][0]
    assert ledger['card']['used'] == 20000 and ledger['trial'] is None and len(ledger['cardPurchases']) == 1
    page.reload()
    text('Harcanan 80 TL · Kalan 20 TL')
    click('Son değişikliği geri al')
    text('Bugünkü deneme · 80 TL')
    text('Harcanan 0 TL · Kalan 100 TL')

    click('Kartla harcadım, kaydet')
    fill('Harcama adı', 'Kafe')
    click('Yemek')
    click('Banka ekstresi · 150 TL')
    click('Tutarı bu ekstreye ekle')
    click('Hayır, kullanıma ekle')
    click('Gerçekleşen işlemi kaydet')
    text('Eldeki para · 300 TL')
    next_payment(230)
    tab('Plan')
    text('Kart alışverişleri')
    text('Kafe · 80 TL')
    click(re.compile('^Banka ekstresi ·'), False)
    expect(page.get_by_role('button', name='Bu tarihi atla', exact=True)).to_have_count(0)
    text('Bu ekstreye kart alışverişi bağlı.')
    click('Vazgeç')
    tab('Ayarlar')
    ledger_details = page.get_by_role('button', name='Defter ayrıntıları', exact=True)
    if ledger_details.count():
        ledger_details.click()
    text('Kullanılabilir kart limiti · 720 TL')
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    assert not errors, errors
    print('0.6 browser QA passed: 0.5 migration, included/added statement, cash and credit separation, weekly target, reopen and undo.')
