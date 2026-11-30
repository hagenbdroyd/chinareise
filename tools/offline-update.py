#!/usr/bin/env python3
"""Lädt alles, was die App offline braucht, in den Ordner vendor/.

- Strichdaten (hanzi-writer-data) für jedes Schriftzeichen aus den data*.js-Dateien
  → gebündelt in vendor/hanzi-data.js
- Schriftarten Nunito (Latein) und Ma Shan Zheng (Pinsel, nur benötigte Zeichen)
  → vendor/fonts/ + vendor/fonts.css

Nach jedem neuen Kapitel einmal mit Internet ausführen:
    python3 tools/offline-update.py
"""
import json
import re
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VENDOR = ROOT / 'vendor'
CACHE = VENDOR / 'chars'
FONTS = VENDOR / 'fonts'
DATA_URL = 'https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/{}.json'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36'}
HAN = re.compile(r'[㐀-䶿一-鿿]')


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()


def all_chars():
    text = ''.join(p.read_text(encoding='utf-8') for p in sorted(ROOT.glob('data*.js')))
    text += (ROOT / 'app.js').read_text(encoding='utf-8')
    return sorted(set(HAN.findall(text)))


def build_char_data():
    CACHE.mkdir(parents=True, exist_ok=True)
    chars = all_chars()
    bundle, missing = {}, []
    for c in chars:
        f = CACHE / f'{ord(c):x}.json'
        if not f.exists():
            try:
                f.write_bytes(fetch(DATA_URL.format(urllib.parse.quote(c))))
                print('  ↓', c)
            except Exception as e:  # z. B. Zeichen ohne Strichdaten
                missing.append(c)
                print('  ✗', c, e)
                continue
        bundle[c] = json.loads(f.read_text(encoding='utf-8'))
    js = 'window.HANZI_DATA = ' + json.dumps(bundle, ensure_ascii=False, separators=(',', ':')) + ';\n'
    (VENDOR / 'hanzi-data.js').write_text(js, encoding='utf-8')
    print(f'Strichdaten: {len(bundle)} Zeichen gebündelt ({len(js) // 1024} KB), fehlend: {"".join(missing) or "keine"}')


def download_font_css(css_url, prefix):
    css = fetch(css_url).decode('utf-8')
    urls = re.findall(r'url\((https://[^)]+)\)', css)
    for i, u in enumerate(urls):
        name = f'{prefix}-{i}.woff2'
        (FONTS / name).write_bytes(fetch(u))
        css = css.replace(u, f'fonts/{name}')
    return css


def build_fonts():
    FONTS.mkdir(parents=True, exist_ok=True)
    brush_chars = ''.join(all_chars())  # Pinselschrift nur für die benutzten Zeichen
    css = download_font_css('https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&display=swap', 'nunito')
    css += download_font_css('https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap&text=' + urllib.parse.quote(brush_chars), 'mashanzheng')
    (VENDOR / 'fonts.css').write_text(css, encoding='utf-8')
    print(f'Schriften: {len(list(FONTS.glob("*.woff2")))} Dateien')


if __name__ == '__main__':
    build_char_data()
    build_fonts()
    print('Fertig – die App läuft jetzt komplett offline.')
