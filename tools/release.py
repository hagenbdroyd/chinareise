#!/usr/bin/env python3
"""Neue Version veröffentlichen.

- zählt die Version (?v=N) in index.html hoch → Browser laden neue Dateien
- schreibt sw.js mit allen Dateien für den Offline-Speicher (Cache „chinareise-vN“)
- mit --push: git commit + push → nach ~1 Minute online unter hagenbdroyd.github.io/chinareise

    python3 tools/release.py            # nur vorbereiten
    python3 tools/release.py --push     # vorbereiten + veröffentlichen
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
index = ROOT / 'index.html'
html = index.read_text(encoding='utf-8')
version = max(int(v) for v in re.findall(r'\?v=(\d+)', html)) + 1
html = re.sub(r'\?v=\d+', f'?v={version}', html)
index.write_text(html, encoding='utf-8')

assets = ['./', 'index.html', 'manifest.webmanifest']
# [^"#:] schließt data:-URIs (Favicon) schon aus – data*.js (Lerninhalte) müssen unbedingt mit rein!
assets += [u for u in re.findall(r'(?:src|href)="([^"#:]+)"', html) if u not in assets]
assets += [f'vendor/fonts/{f.name}' for f in sorted((ROOT / 'vendor' / 'fonts').glob('*.woff2'))]
assets += [f'icons/{f.name}' for f in sorted((ROOT / 'icons').glob('*.png'))]
assets = list(dict.fromkeys(assets))  # doppelte Einträge würden den Offline-Speicher scheitern lassen

sw = f"""// Offline-Speicher der Chinareise – automatisch erzeugt von tools/release.py
const CACHE = 'chinareise-v{version}';
const ASSETS = {assets!r};

self.addEventListener('install', (e) => {{
  // cache: 'reload' umgeht den HTTP-Zwischenspeicher von GitHub (sonst evtl. alte index.html + neue Dateien)
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, {{ cache: 'reload' }}))))
    .then(() => self.skipWaiting()));
}});
self.addEventListener('activate', (e) => {{
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('chinareise-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
}});
self.addEventListener('fetch', (e) => {{
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Seite selbst: erst Netz (für Updates), offline aus dem Speicher
  if (req.mode === 'navigate') {{
    e.respondWith(fetch(req, {{ cache: 'no-cache' }}).then((res) => {{
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put('./', copy)); return res;
    }}).catch(() => caches.match('./')));
    return;
  }}
  // Alles andere (versionierte Dateien): erst Speicher, sonst Netz
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {{
    if (res.ok) {{ const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }}
    return res;
  }}).catch(() => caches.match(req, {{ ignoreSearch: true }}))));  // offline: notfalls andere Version derselben Datei
}});
"""
(ROOT / 'sw.js').write_text(sw.replace("['", "[\n  '").replace("', '", "',\n  '").replace("']", "',\n]"), encoding='utf-8')
print(f'Version v{version}: {len(assets)} Dateien im Offline-Speicher.')

if '--push' in sys.argv:
    run = lambda *a: subprocess.run(a, cwd=ROOT, check=True)
    run('git', 'add', '-A')
    run('git', 'commit', '-m', f'Chinareise v{version}\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>')
    run('git', 'push')
    print('Veröffentlicht – in ca. 1 Minute online: https://hagenbdroyd.github.io/chinareise/')
