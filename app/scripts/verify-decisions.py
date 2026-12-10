from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse
import json
import threading
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser(description='Verify the spending decision flow and an existing 0.4 ledger.')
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
with sync_playwright() as driver:
    browser = driver.chromium.launch(
        executable_path=str(args.chromium) if args.chromium else None, args=['--no-sandbox']
    )
    page = browser.new_page(viewport={'width': 320, 'height': 720}, is_mobile=True, has_touch=True)
    key = 'unipeg-ledger-workspace-v1'
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    def storage():
        return page.evaluate('(key) => localStorage.getItem(key)', key)
    def button(name):
        return page.get_by_role('button', name=name, exact=True)
    def click(name):
        tools = {'Harcama seçeneklerini karşılaştır': 'Plan araçları', 'Compare spending options': 'Planning tools'}
        if name in tools and button(name).count() == 0:
            button(tools[name]).click()
        button(name).click()
    def fill(label, value):
        page.get_by_role('textbox', name=label, exact=True).fill(value)
    def visible(text):
        expect(page.get_by_text(text, exact=True).first).to_be_visible()

    page.goto(url)
    click('Bir bütçe planı oluştur')
    fill('Başlangıç bakiyesi', '140')
    click('Defter adı, tarih ve para birimi')
    fill('Defter adı', '0.4 defteri')
    fill('Başlangıç tarihi', '2027-01-01')
    click('Devam')
    click('Gelir ekle')
    fill('İşlem adı', 'Burs')
    fill('Tutar (boşsa bilinmiyor)', '300')
    fill('Tarih (boşsa bilinmiyor)', '2027-01-04')
    click('Devam')
    click('Ödeme ekle')
    fill('İşlem adı · 1', 'Kira')
    fill('Tutar (boşsa bilinmiyor) · 1', '100')
    fill('Tarih (boşsa bilinmiyor) · 1', '2027-01-03')
    click('Bir ödeme daha ekle')
    fill('İşlem adı · 2', 'İnternet')
    fill('Tutar (boşsa bilinmiyor) · 2', '100')
    fill('Tarih (boşsa bilinmiyor) · 2', '2027-01-07')
    click('Defteri oluştur')
    click('Harcama dene')
    fill('Harcama tutarı', '80')
    click('Kaydet')
    visible('Bugünkü deneme · 80 TL')
    before = storage()

    directory = args.candidate_web.resolve()
    page.reload()
    visible('Bugünkü deneme · 80 TL')
    assert storage() == before
    expect(button('Son değişikliği geri al')).to_have_count(0)
    click('Bugünkü tutar nasıl çıktı?')
    visible('Hesaba giren mevcut bakiye · 140 TL')
    visible('3 Ocak 2027 · 40 TL')
    visible('Kira · 100 TL')
    visible('Burs · 4 Ocak 2027 · 300 TL · Tahmini gelir')
    click('Geri')

    click('Harcama seçeneklerini karşılaştır')
    visible('Bugün aynı tutar')
    visible('Bugün daha az')
    visible('Daha sonra aynı tutar')
    visible('Ortak karşılaştırma bitişi · 7 Ocak 2027')
    visible('İlk artan açık · 3 Oca · 0 TL → 40 TL')
    visible('Açığın arttığı günün ödemeleri · 3 Oca · Kira')
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    button('Bu tutarı deneme olarak kaydet').nth(1).click()
    visible('Bugünkü deneme · 40 TL')
    assert '"trial":{"amount":4000' in storage()
    expect(button('Son değişikliği geri al')).to_have_count(0)

    click('Harcadım, kaydet')
    fill('Harcama adı', 'Kahve')
    click('Hayır, bu işlemi ekle')
    staged = storage()
    page.evaluate('''() => {
        const write = Storage.prototype.setItem;
        window.blockLedgerWrite = true;
        Storage.prototype.setItem = function (key, value) {
            if (window.blockLedgerWrite && key === 'unipeg-ledger-workspace-v1') throw new Error('QA storage write failure');
            return write.call(this, key, value);
        };
    }''')
    click('Gerçekleşen işlemi kaydet')
    visible('Değişiklik kaydedilemedi.')
    assert storage() == staged
    expect(button('Gerçekleşen işlemi kaydet')).to_be_visible()
    page.evaluate('window.blockLedgerWrite = false')
    button('Gerçekleşen işlemi kaydet').evaluate('(element) => { element.click(); element.click(); }')
    visible('Harcama deftere işlendi.')
    visible('Eldeki para · 100 TL')
    posted = json.loads(storage())['ledgers'][0]
    assert posted['trial'] is None
    assert len([r for r in posted['rules'] if r['name'] == 'Kahve']) == 1
    assert len([r for r in posted['changes'].values() if r['status'] == 'posted' and r['terms']['name'] == 'Kahve']) == 1

    page.reload()
    visible('Eldeki para · 100 TL')
    click('Son değişikliği geri al')
    visible('Önceki kayıt geri yüklendi.')
    visible('Eldeki para · 140 TL')
    visible('Bugünkü deneme · 40 TL')
    expect(button('Son değişikliği geri al')).to_have_count(0)

    click('Harcama seçeneklerini karşılaştır')
    fill('Harcama tutarı', '80')
    click('Bu harcamayı planla')
    fill('Harcama adı', 'Konser')
    click('Kaydet')
    visible('Seçenek kaydedildi.')
    planned = json.loads(storage())['ledgers'][0]
    assert planned['trial'] is None
    assert any(r['name'] == 'Konser' and r['date'] == '2027-01-05' and r['amount'] == 8000 for r in planned['rules'])
    visible('Eldeki para · 140 TL')

    page.set_viewport_size({'width': 390, 'height': 800})
    page.get_by_role('tab', name='Ayarlar', exact=True).click()
    page.get_by_role('radio', name='Deutsch', exact=True).click()
    page.get_by_role('tab', name='Heute', exact=True).click()
    click('Wie wurde der heutige Betrag berechnet?')
    visible('Berücksichtigte Einnahmen')
    page.get_by_role('tab', name='Einstellungen', exact=True).click()
    page.get_by_role('radio', name='English', exact=True).click()
    page.get_by_role('tab', name='Today', exact=True).click()
    click('Compare spending options')
    expect(page.get_by_role('heading', name='Compare spending options', exact=True)).to_be_visible()
    assert page.evaluate('document.documentElement.scrollWidth === innerWidth')
    assert not errors, errors
    print('0.5 browser QA passed: 0.4 storage, named amount explanation, three options, failed save retry, rapid double submit, reopen/undo, schedule and TR/DE/EN on narrow layouts.')
