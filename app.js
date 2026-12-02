'use strict';
// =====================================================================
//  Chinareise – Lern-Engine
// =====================================================================

const app = document.getElementById('app');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const isHan = (c) => /\p{Script=Han}/u.test(c);
const DAY = 864e5;

// ---------- Indexe
const W = Object.fromEntries(WORDS.map((w) => [w.hz, w]));
const ALL_CHARS = [...new Set(WORDS.flatMap((w) => [...w.hz].filter(isHan)))];

function infoFor(hz) {
  if (W[hz]) return W[hz];
  if (CHAR_INFO[hz]) return { hz, ...CHAR_INFO[hz] };
  return { hz, py: pyForText(hz), de: '' };
}
function pyForText(hz) {
  return [...hz].filter(isHan).map((c) => W[c]?.py || CHAR_INFO[c]?.py || '?').join(' ');
}
function wordsOfLessons(upToIdx) {
  return LESSONS.slice(0, upToIdx + 1).flatMap((l) => l.words.map((h) => W[h]));
}

// ---------- Pinyin & Töne
const TONE_OF = {};
[['āēīōūǖĀĒĪŌŪǕ', 1], ['áéíóúǘÁÉÍÓÚǗ', 2], ['ǎěǐǒǔǚǍĚǏǑǓǙ', 3], ['àèìòùǜÀÈÌÒÙǛ', 4]]
  .forEach(([s, t]) => [...s].forEach((c) => (TONE_OF[c] = t)));
function toneOf(syl) { for (const c of syl) if (TONE_OF[c]) return TONE_OF[c]; return 5; }
function stripTone(s) { return s.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC'); }
function setTone(syl, t) {
  const base = stripTone(syl);
  if (t === 5) return base;
  const low = base.toLowerCase();
  let idx = -1;
  if (low.includes('a')) idx = low.indexOf('a');
  else if (low.includes('e')) idx = low.indexOf('e');
  else if (low.includes('ou')) idx = low.indexOf('o');
  else for (let k = low.length - 1; k >= 0; k--) if ('iouü'.includes(low[k])) { idx = k; break; }
  if (idx < 0) return base;
  return (base.slice(0, idx + 1) + ['̄', '́', '̌', '̀'][t - 1] + base.slice(idx + 1)).normalize('NFC');
}
function pyHtml(py) { return py.split(' ').map((s) => `<span class="t${toneOf(s)}">${esc(s)}</span>`).join(' '); }
function hzHtml(hz, py) {
  const latinInHz = (t) => { const w = t.replace(/[^A-Za-z0-9]/g, ''); return w && hz.includes(w); };
  const tones = py ? py.split(' ').filter((t) => !latinInHz(t)).map(toneOf) : [];
  const syls = py ? py.split(' ').filter((t) => !latinInHz(t)) : [];
  let i = 0;
  return [...hz].map((c) => {
    if (!isHan(c)) return esc(c);
    // Pekinger „儿“ (nǎr, zhèr): gehört zur Silbe davor, verbraucht keine eigene
    if (c === '儿' && i > 0 && /[a-zāáǎàēéěèīíǐìōóǒòūúǔù]r[^a-z]*$/i.test(syls[i - 1] || '')) return `<span class="t${tones[i - 1]}">${c}</span>`;
    return `<span class="t${tones[i++] ?? 5}">${c}</span>`;
  }).join('');
}
// ---------- Aussprachehilfe: Pinyin → ungefähre deutsche Lautschrift (ohne Töne)
const DE_INI = { zh: 'dsch', ch: 'tsch', sh: 'sch', b: 'b', p: 'p', m: 'm', f: 'f', d: 'd', t: 't', n: 'n', l: 'l', g: 'g', k: 'k',
  h: 'ch', j: 'dj', q: 'tsch', x: 'ch', r: 'sch', z: 'ds', c: 'z', s: 'ss' };
const DE_FIN = { a: 'a', ai: 'ai', ao: 'au', an: 'an', ang: 'ang', o: 'o', ou: 'ou', ong: 'ung', e: 'ö', ei: 'ej', en: 'en', eng: 'eng', er: 'ar',
  i: 'i', ia: 'ia', ie: 'iä', iao: 'iau', iu: 'iou', ian: 'iän', iang: 'iang', in: 'in', ing: 'ing', iong: 'iung',
  u: 'u', ua: 'ua', uo: 'uo', uai: 'uai', ui: 'uej', uan: 'uan', un: 'uen', uang: 'uang', ueng: 'ueng',
  'ü': 'ü', 'üe': 'üä', 'üan': 'üän', 'ün': 'ün' };
const DE_YW = { yi: 'i', ya: 'ja', ye: 'je', yao: 'jau', you: 'jou', yan: 'jän', yang: 'jang', yin: 'in', ying: 'ing', yong: 'jung',
  yu: 'ü', yue: 'üä', yuan: 'üän', yun: 'ün', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'uej', wan: 'uan', wen: 'uen', wang: 'uang', weng: 'ueng' };
function deSyl(raw) {
  let s = stripTone(raw).toLowerCase().replace(/v/g, 'ü');
  if (!/^[a-zü]+$/.test(s)) return null;
  let er = '';
  if (s.length > 2 && s.endsWith('r')) { s = s.slice(0, -1); er = 'r'; } // Pekinger 儿 (nǎr)
  if (DE_YW[s]) return DE_YW[s] + er;
  if (DE_FIN[s] && !DE_INI[s[0]]) return DE_FIN[s] + er; // ohne Anlaut: a, ai, e, er, ou …
  const ini = ['zh', 'ch', 'sh'].find((x) => s.startsWith(x)) || (DE_INI[s[0]] ? s[0] : null);
  const fin = ini ? s.slice(ini.length) : '';
  if (!fin) return null;
  let de;
  if (fin === 'i' && ['z', 'c', 's'].includes(ini)) de = 'e';            // zi, ci, si: summendes „e“
  else if (fin === 'i' && ['zh', 'ch', 'sh', 'r'].includes(ini)) de = 'r'; // zhi, chi, shi, ri: Zunge zurück
  else if (['j', 'q', 'x'].includes(ini) && fin[0] === 'u') de = DE_FIN['ü' + fin.slice(1)]; // ju, qu, xue = ü
  else de = DE_FIN[fin];
  return de ? DE_INI[ini] + de + er : null;
}
function deSound(py, sep = ' ') {
  return py.split(' ').filter(Boolean).map((tok) => {
    const lead = tok.match(/^[^\p{L}]*/u)[0], trail = tok.match(/[^\p{L}]*$/u)[0];
    const core = tok.slice(lead.length, tok.length - trail.length);
    return lead + (deSyl(core) ?? core) + trail;
  }).join(sep);
}
const deSoundHtml = (py, sep) => `<div class="de-sound" data-act="soundhelp" title="Was bedeuten die Buchstaben?">🗣️ etwa: <b>„${esc(deSound(py, sep))}“</b> <span class="ds-q">?</span></div>`;

function pyVariants(py, n) {
  const syls = py.split(' ');
  const out = new Set([py]);
  for (let tries = 0; out.size < n + 1 && tries < 60; tries++) {
    const v = syls.map((s) => (Math.random() < 0.6 || syls.length === 1 ? setTone(s, 1 + Math.floor(Math.random() * 4)) : s)).join(' ');
    out.add(v);
  }
  out.delete(py);
  return [...out].slice(0, n);
}
function toneSvg(t, color = 'currentColor') {
  const d = { 1: 'M10 12 L90 12', 2: 'M10 42 L90 8', 3: 'M10 22 Q35 50 55 44 T92 10', 4: 'M10 8 L90 44' }[t];
  return `<svg viewBox="0 0 100 52"><path d="${d}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></svg>`;
}
const TONE_NAMES = { 1: '1. Ton ˉ', 2: '2. Ton ˊ', 3: '3. Ton ˇ', 4: '4. Ton ˋ' };

// =====================================================================
//  Speicherstand
// =====================================================================
const SAVE_KEY = 'chinareise-v1';
const defaultState = () => ({
  xp: 0, coins: 0, streak: 0, lastDay: null, todayDay: null, todayXp: 0,
  done: {}, words: {}, owned: [],
  settings: { pinyin: true, toneColors: true, sfx: true, rate: 0.8, charVoices: true, deSound: true },
});
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!raw) return defaultState();
    const d = defaultState();
    return { ...d, ...raw, settings: { ...d.settings, ...(raw.settings || {}) } };
  } catch { return defaultState(); }
}
let S = load();
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch {} }
const dayKey = (t = Date.now()) => new Date(t).toLocaleDateString('sv');
function todayXp() { return S.todayDay === dayKey() ? S.todayXp : 0; }
function addXp(n) {
  const today = dayKey();
  if (S.todayDay !== today) { S.todayDay = today; S.todayXp = 0; }
  S.todayXp += n;
  S.xp += n;
  if (S.lastDay !== today) {
    S.streak = S.lastDay === dayKey(Date.now() - DAY) ? S.streak + 1 : 1;
    S.lastDay = today;
  }
  save();
}
function streakNow() { return S.lastDay === dayKey() || S.lastDay === dayKey(Date.now() - DAY) ? S.streak : 0; }
const level = () => Math.floor(Math.sqrt(S.xp / 60)) + 1;
const xpForLevel = (l) => 60 * (l - 1) ** 2;

// Leitner-Wiederholung
const INTERVALS = [0, 1, 2, 4, 7, 15, 30];
function learnWord(hz) {
  if (!S.words[hz]) { S.words[hz] = { box: 1, due: Date.now() + DAY, ok: 0, bad: 0 }; return true; }
  return false;
}
function markWeak(hz) { const w = S.words[hz]; if (w) { w.bad++; w.box = 1; w.due = Date.now() + DAY / 2; } }
function trackReview(hz, ok) {
  const w = S.words[hz] || (S.words[hz] = { box: 0, due: 0, ok: 0, bad: 0 });
  if (ok) { w.ok++; w.box = Math.min(6, w.box + 1); } else { w.bad++; w.box = 1; }
  w.due = Date.now() + INTERVALS[w.box] * DAY;
}
const learnedWords = () => Object.keys(S.words).filter((h) => W[h]).map((h) => W[h]);
const dueWords = () => learnedWords().filter((w) => S.words[w.hz].due <= Date.now());
const learnedChars = () => new Set(learnedWords().flatMap((w) => [...w.hz].filter(isHan)));

function applySettingsClasses() {
  document.body.classList.toggle('no-pinyin', !S.settings.pinyin);
  document.body.classList.toggle('no-tone-colors', !S.settings.toneColors);
  document.body.classList.toggle('no-desound', !S.settings.deSound);
}

// =====================================================================
//  Audio: Sprachausgabe, Spracherkennung, Soundeffekte
// =====================================================================
let zhVoice = null, deVoice = null, voicesLoaded = false;
function pickVoices() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  if (!vs.length) return;
  voicesLoaded = true;
  // lokale (offline-fähige) Stimmen zuerst
  const zh = vs.filter((v) => /^zh[-_](CN|Hans)/i.test(v.lang) || v.lang === 'zh').sort((a, b) => b.localService - a.localService);
  zhVoice = zh.find((v) => /Tingting|Ting-Ting|Lili|Meijia|Yu-shu/i.test(v.name)) || zh.find((v) => /Google/i.test(v.name)) || zh[0]
    || vs.find((v) => /^zh/i.test(v.lang)) || null;
  const de = vs.filter((v) => /^de/i.test(v.lang)).sort((a, b) => b.localService - a.localService);
  deVoice = de.find((v) => /Anna|Helena/i.test(v.name)) || de[0] || null;
}
if ('speechSynthesis' in window) {
  pickVoices();
  speechSynthesis.onvoiceschanged = () => { const before = voicesLoaded; pickVoices(); if (!before && current === 'home') renderHome(); };
}
// Eigene Mac-Stimme pro Figur (sonst Standardstimme mit verschobener Tonhöhe)
const VOICE_PREFS = {
  oma: ['Grandma'], laoye: ['Grandpa'], boot: ['Grandpa', 'Rocko'], hahn: ['Grandpa'],
  long: ['Flo'], mei: ['Shelley', 'Flo'], li: ['Reed'], zhang: ['Rocko'], siji: ['Rocko'], jing: ['Reed'],
  liu: ['Sandy'], jie: ['Eddy'], zug: ['Shelley'], front: ['Sandy'], arzt: ['Sandy', 'Shelley'],
  lan: ['Shelley', 'Flo'], fwy: ['Eddy', 'Reed'], hu: ['Grandpa'], pfleg: ['Sandy'], fans: ['Flo'],
  yu: ['Flo', 'Shelley'], kong: ['Reed'], ma: ['Rocko'], kao: ['Grandpa'],
  bai: ['Grandma'], taxi: ['Rocko'], amt: ['Sandy', 'Shelley'], chen: ['Reed'], xiaofan: ['Eddy'],
  lin: ['Shelley'], hao: ['Eddy'], sun: ['Grandpa', 'Rocko'], qian: ['Rocko', 'Eddy'],
};
const voiceCache = {};
function voiceFor(who) {
  if (who in voiceCache) return voiceCache[who];
  const vs = ('speechSynthesis' in window ? speechSynthesis.getVoices() : []).filter((v) => /^zh[-_]CN/i.test(v.lang));
  const v = (VOICE_PREFS[who] || []).map((n) => vs.find((x) => x.name.startsWith(n))).find(Boolean) || null;
  if (vs.length) voiceCache[who] = v;
  return v;
}
function say(text, opts = {}) {
  if (opts.who) {
    const v = S.settings.charVoices ? voiceFor(opts.who) : null;
    opts = v ? { ...opts, voice: v } : { ...opts, pitch: CAST[opts.who]?.pitch };
  }
  return new Promise((res) => {
    if (!('speechSynthesis' in window) || !text) return res();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = opts.lang || 'zh-CN';
    const v = opts.voice || (u.lang.startsWith('de') ? deVoice : zhVoice);
    if (v) u.voice = v;
    u.rate = opts.rate ?? S.settings.rate;
    if (opts.pitch) u.pitch = opts.pitch;
    let done = false;
    const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin;
    setTimeout(fin, 2500 + text.length * 450);
    speechSynthesis.speak(u);
  });
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// iPhone/Safari spielen Ton erst nach der ersten Berührung – beim ersten Tippen freischalten
const unlockAudio = () => {
  try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch {}
  try { actx ||= new (window.AudioContext || window.webkitAudioContext)(); actx.resume?.(); } catch {}
};
document.addEventListener('touchend', unlockAudio, { once: true });
document.addEventListener('click', unlockAudio, { once: true });

// Strichdaten: zuerst aus dem lokalen Paket (vendor/hanzi-data.js), nur notfalls aus dem Internet
const HW_DATA = {
  charDataLoader: (c, onLoad, onError) => {
    const d = window.HANZI_DATA?.[c];
    if (d) return onLoad(d);
    fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(c)}.json`).then((r) => r.json()).then(onLoad).catch(onError);
  },
};

let actx;
function beep(freq, dur, type = 'sine', when = 0, vol = 0.14) {
  if (!S.settings.sfx) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime + when;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  } catch {}
}
// Pentatonik = klingt „chinesisch“
const SFX = {
  ok() { beep(784, 0.12, 'triangle'); beep(1175, 0.22, 'triangle', 0.09); },
  bad() { beep(196, 0.28, 'sawtooth', 0, 0.06); },
  tap() { beep(880, 0.05, 'sine', 0, 0.05); },
  combo(n) { [523, 587, 659, 784, 880, 1047].slice(0, Math.min(6, 2 + Math.floor(n / 3))).forEach((f, i) => beep(f, 0.16, 'triangle', i * 0.07, 0.1)); },
  win() { [523, 659, 784, 880, 1047, 880, 1047].forEach((f, i) => beep(f, 0.24, 'triangle', i * 0.12, 0.1)); },
  gong() { beep(98, 1.8, 'sine', 0, 0.3); beep(147, 1.4, 'sine', 0.02, 0.12); beep(196, 1, 'triangle', 0.04, 0.05); },
};

function confetti(n = 140) {
  const c = $('#confetti'), ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colors = ['#d7263d', '#f2a541', '#2a9d8f', '#ffd43b', '#e64980', '#fff'];
  const ps = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 240, y: innerHeight * 0.4,
    vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 5, r: Math.random() * 7 + 5,
    c: pick(colors), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3,
  }));
  let f = 0;
  (function loop() {
    ctx.clearRect(0, 0, c.width, c.height);
    ps.forEach((p) => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.35; p.vx *= 0.99; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
      ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
    });
    if (++f < 170) requestAnimationFrame(loop); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}
function floatXp(n) {
  const el = document.createElement('div');
  el.className = 'xp-float'; el.textContent = `+${n} XP`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

// =====================================================================
//  Globale Navigation & Aufräumen
// =====================================================================
let current = 'home';
let R = null; // aktueller Lauf (Lektion / Wiederholung)
const walk = { playing: false, token: 0, i: 0, mode: 'zh' };

function clearOverlays() { $$('.feedback, .bottom-cta, .modal-bg').forEach((e) => e.remove()); }
function stopAll() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  clearOverlays();
  if (R) { R.cleanup.forEach((f) => { try { f(); } catch {} }); R.cleanup = []; }
  walk.playing = false; walk.token++;
}
function go(screen, arg) {
  stopAll();
  current = screen;
  window.scrollTo(0, 0);
  ({ home: renderHome, album: renderAlbum, walk: renderWalk, settings: renderSettings, shop: renderShop })[screen]?.(arg);
}

const ACT = {
  chapter: (id) => { homeChapter = +id; SFX.tap(); go('home'); setTimeout(() => $('.village')?.previousElementSibling.scrollIntoView({ behavior: 'smooth' }), 60); },
  home: () => go('home'),
  album: () => go('album'),
  walk: () => go('walk'),
  settings: () => go('settings'),
  shop: () => go('shop'),
  souv: (id) => openSouvenir(id),
  buyBonus: (id) => buyBonus(id),
  lesson: (id) => startLesson(id),
  review: () => startReview(),
  say: (t) => say(t),
  slow: (t) => say(t, { rate: 0.5 }),
  char: (c) => openCharModal(c),
  soundhelp: () => openSoundHelp(),
  locked: () => { SFX.bad(); },
  quit: () => { if (confirm('Lektion abbrechen? Der Fortschritt dieser Lektion geht verloren.')) go('home'); },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  e.stopPropagation();
  ACT[b.dataset.act]?.(b.dataset.arg, b);
});
document.addEventListener('keydown', (e) => {
  if (e.target.matches?.('input, textarea')) return;
  const fb = $('.feedback .btn');
  if (fb && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fb.click(); return; }
  const cta = $('.bottom-cta .btn:not(:disabled)');
  if (cta && !fb && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); $$('.bottom-cta .btn:not(:disabled)').pop().click(); return; }
  if (/^[1-9]$/.test(e.key)) {
    const opts = $$('.options:not(.locked) .opt');
    opts[+e.key - 1]?.click();
  }
});

// Unterer Aktions-Button
function setCta(buttons) {
  $$('.bottom-cta').forEach((e) => e.remove());
  if (!buttons) return;
  const bar = document.createElement('div');
  bar.className = 'bottom-cta';
  bar.innerHTML = '<div class="inner"></div>';
  buttons.forEach(({ label, onClick, cls = '', disabled }) => {
    const b = document.createElement('button');
    b.className = `btn ${cls}`; b.innerHTML = label; b.disabled = !!disabled;
    b.onclick = onClick;
    bar.firstChild.appendChild(b);
  });
  document.body.appendChild(bar);
  return bar;
}

// =====================================================================
//  Startseite
// =====================================================================
function topbar() {
  const lv = level();
  return `<header class="topbar">
    <button class="logo" data-act="home" style="background:none;border:0;padding:0;text-align:left">
      <div class="seal">中</div><div><b>Chinareise</b><small>中国之旅 · Zhōngguó zhī lǚ</small></div>
    </button>
    <div class="chips">
      <span class="chip" title="Tage in Folge">🔥 ${streakNow()}</span>
      <span class="chip" title="Level ${lv}">⭐ Lv ${lv}</span>
      <button class="chip chip-btn" data-act="shop" title="Münzen – ab in den Reiseladen!">🪙 ${coinsLeft()}</button>
    </div>
  </header>`;
}
function ring(frac) {
  const r = 26, c = 2 * Math.PI * r, f = Math.min(1, frac);
  return `<svg class="ring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/>
    <circle cx="32" cy="32" r="${r}" fill="none" stroke="${f >= 1 ? 'var(--gold)' : 'var(--red)'}" stroke-width="7" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}" transform="rotate(-90 32 32)"/>
    <text x="32" y="38" text-anchor="middle" font-size="17" font-weight="900" fill="currentColor">${f >= 1 ? '✓' : Math.round(f * 100) + '%'}</text></svg>`;
}
function greeting() {
  const h = new Date().getHours();
  if (h < 11) return { hz: '早上好！', py: 'Zǎo shang hǎo!', de: 'Guten Morgen!' };
  if (h < 18) return { hz: '下午好！', py: 'Xià wǔ hǎo!', de: 'Guten Tag!' };
  return { hz: '晚上好！', py: 'Wǎn shang hǎo!', de: 'Guten Abend!' };
}
function voiceWarning() {
  if (!('speechSynthesis' in window)) return `<div class="warn">⚠️ Dein Browser unterstützt keine Sprachausgabe. Bitte nutze Chrome oder Safari.</div>`;
  if (voicesLoaded && !zhVoice) return IS_IOS
    ? `<div class="warn">⚠️ <b>Keine chinesische Stimme gefunden.</b> Auf dem iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Chinesisch (Festland) → z. B. <b>Tingting</b> laden. Danach die App neu öffnen.</div>`
    : `<div class="warn">⚠️ <b>Keine chinesische Stimme gefunden.</b> Auf dem Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme → „Stimmen verwalten…“ → Chinesisch (China) z. B. <b>Tingting</b> laden. Danach Seite neu laden.</div>`;
  return '';
}
function lessonState(i) {
  const L = LESSONS[i];
  if (S.done[L.id]) return 'done';
  if (i === 0 || S.done[LESSONS[i - 1].id]) return 'open';
  return 'locked';
}
const chapterLessons = (id) => LESSONS.map((L, i) => ({ L, i })).filter((x) => x.L.chapter === id);
function chapterState(id) {
  const ls = chapterLessons(id);
  if (!ls.length || !CHAPTERS.find((c) => c.id === id)?.playable) return 'soon';
  if (ls.every((x) => S.done[x.L.id])) return 'done';
  return lessonState(ls[0].i) === 'locked' ? 'locked' : 'open';
}
let homeChapter = null;
function activeChapter() {
  const open = CHAPTERS.filter((c) => ['open', 'done'].includes(chapterState(c.id)));
  return (open.find((c) => chapterState(c.id) === 'open') || open[open.length - 1] || CHAPTERS[0]).id;
}
function villageMap(chId) {
  const ls = chapterLessons(chId);
  const ch = CHAPTERS.find((c) => c.id === chId);
  const xs = [50, 26, 66, 32, 70, 38, 52, 30, 64];
  const ROW = 138;
  const decoPos = [[6, 30], [88, 140], [8, 330], [90, 420], [6, 560], [90, 640], [10, 760], [88, 860]];
  const deco = (ch.theme?.deco || []).map((e, k) => [e, ...decoPos[k % decoPos.length]]);
  const pts = ls.map((_, k) => [xs[k], k * ROW + 50]);
  const d = pts.map((p, k) => (k ? `L${p[0]} ${p[1]}` : `M${p[0]} ${p[1]}`)).join(' ');
  return `<svg class="path" viewBox="0 0 100 ${ls.length * ROW}" preserveAspectRatio="none">
      <path d="${d}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      <path d="${d}" fill="none" stroke="var(--paper)" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    </svg>
    ${deco.map(([e, x, y]) => `<span class="deco" style="left:${x}%;top:${y}px">${e}</span>`).join('')}
    ${ls.map(({ L, i }, k) => {
      const st = lessonState(i);
      const stars = S.done[L.id] || 0;
      return `<div class="node-row" style="height:${ROW}px">
        <button class="node ${st} ${L.boss ? 'boss' : ''}" style="left:${xs[k]}%" data-act="${st === 'locked' ? 'locked' : 'lesson'}" data-arg="${L.id}">
          ${st === 'open' ? '<span class="start-tag">START</span>' : ''}
          <div class="disc">${st === 'locked' ? '🔒' : L.emoji}</div>
          <div class="stars">${st === 'done' ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : ''}</div>
          <div class="lbl">${esc(L.title)}<small>${esc(L.place)}</small></div>
        </button></div>`;
    }).join('')}`;
}
function renderHome() {
  current = 'home';
  const g = greeting();
  const tx = todayXp(), goal = 50;
  const lv = level();
  const due = dueWords().length;
  const chId = homeChapter && ['open', 'done'].includes(chapterState(homeChapter)) ? homeChapter : activeChapter();
  const ch = CHAPTERS.find((c) => c.id === chId);
  app.innerHTML = `${topbar()}
    ${voiceWarning()}
    <div class="hero-card daily">
      ${ring(tx / goal)}
      <div style="flex:1">
        <h3><span class="hz" data-act="say" data-arg="${g.hz}" style="cursor:pointer">${hzHtml(g.hz, g.py)}</span> <small style="font-weight:700;color:var(--ink-2)">${g.de}</small></h3>
        <p>Tagesziel: <b>${tx}/${goal} XP</b> · Level ${lv} (${S.xp - xpForLevel(lv)}/${xpForLevel(lv + 1) - xpForLevel(lv)} XP bis Lv ${lv + 1})</p>
      </div>
    </div>

    <div class="quick">
      <button class="qbtn" data-act="review">${due ? `<span class="badge">${due}</span>` : ''}<span class="em">🔁</span>Wiederholen<small>${due ? `${due} fällig` : 'Alles frisch'}</small></button>
      <button class="qbtn" data-act="walk"><span class="em">🎧</span>Audio-Spaziergang<small>nur hören</small></button>
      <button class="qbtn" data-act="album"><span class="em">🀄</span>Zeichen-Album<small>${learnedChars().size}/${ALL_CHARS.length} gesammelt</small></button>
      <button class="qbtn" data-act="settings"><span class="em">⚙️</span>Einstellungen<small>Pinyin, Tempo</small></button>
    </div>
    ${shopBanner()}

    <div class="section-title">🗺️ Deine Reise <small>· ${chapterState(7) === 'done' ? '🎓 abgeschlossen – 学而时习之！' : 'vom Dorf bis Shanghai · tippe eine Station an'}</small></div>
    <div class="route">
      ${CHAPTERS.map((c) => {
        const st = chapterState(c.id);
        const ls = chapterLessons(c.id);
        const n = ls.filter((x) => S.done[x.L.id]).length;
        const usable = st === 'open' || st === 'done';
        const info = st === 'soon' ? c.teaser : st === 'locked' ? `🔒 Erst Kapitel ${c.id - 1} schaffen` : st === 'done' ? `✅ ${n}/${ls.length} geschafft` : `${n}/${ls.length} Stationen`;
        return `<button class="stop ${usable ? 'active' : 'locked'} ${c.id === chId ? 'sel' : ''}" ${usable ? `data-act="chapter" data-arg="${c.id}"` : 'data-act="locked"'}>
          <span class="num">${c.id}</span>
          <div class="em">${usable ? c.emoji : '🔒'}</div>
          <div class="hz">${c.hz}</div>
          <div class="de">${c.de}</div>
          <div class="tz">${info}</div>
        </button>`;
      }).join('')}
    </div>

    <div class="section-title">${ch.emoji} Kapitel ${ch.id} · <span class="hz">${ch.hz}</span> <small>· ${esc(ch.de)}, ${esc(ch.where)}</small></div>
    <div class="village" style="background:radial-gradient(ellipse at 50% 0%, ${ch.theme?.bg || 'transparent'}, transparent 60%)">${villageMap(chId)}</div>
  `;
  setTimeout(() => $('.stop.sel')?.scrollIntoView({ inline: 'center', block: 'nearest' }), 50);
  setTimeout(() => {
    const n = $('.node.open .disc');
    if (!n || current !== 'home') return;
    const y = n.getBoundingClientRect().top + scrollY - innerHeight / 2;
    if (y > 200) window.scrollTo({ top: y, behavior: 'smooth' });
  }, 300);
}

// =====================================================================
//  Übungs-Generatoren
// =====================================================================
function distractors(w, pool, key, n = 3) {
  const seen = new Set([w[key]]), out = [];
  for (const d of pool) {
    if (d.hz !== w.hz && !seen.has(d[key])) { seen.add(d[key]); out.push(d); }
    if (out.length >= n) break;
  }
  return out;
}
const solOf = (w) => `${hzHtml(w.hz, w.py)} · ${pyHtml(w.py)} = ${esc(w.de)}`;
const deOpt = (w) => `<span>${w.emoji} ${esc(w.de)}</span>`;
const hzOpt = (w) => `<span class="ohz">${hzHtml(w.hz, w.py)}</span><span class="opy py-opt">${pyHtml(w.py)}</span>`;
const speakerPrompt = (hz) => `<button class="icon-btn big" data-act="say" data-arg="${esc(hz)}">🔊</button>
  <div style="margin-top:12px"><button class="btn ghost small" data-act="slow" data-arg="${esc(hz)}">🐢 langsam</button></div>`;
const longCls = (hz) => ([...hz].length > 2 ? 'long' : '');

const Q = {
  listen: (w, pool) => ({
    t: 'choice', kicker: '🎧 Nur hören', title: 'Was hörst du?', promptHtml: speakerPrompt(w.hz), audio: w.hz,
    opts: [{ html: deOpt(w), ok: true }, ...distractors(w, pool, 'de').map((d) => ({ html: deOpt(d), ok: false }))],
    sol: solOf(w), words: [w.hz],
  }),
  hzde: (w, pool) => ({
    t: 'choice', kicker: '👀 Lesen', title: 'Was bedeutet das?',
    promptHtml: `<div class="prompt-hz ${longCls(w.hz)}">${hzHtml(w.hz, w.py)}</div><div class="prompt-py py-opt">${pyHtml(w.py)}</div>`,
    after: w.hz,
    opts: [{ html: deOpt(w), ok: true }, ...distractors(w, pool, 'de').map((d) => ({ html: deOpt(d), ok: false }))],
    sol: solOf(w), words: [w.hz],
  }),
  dehz: (w, pool) => ({
    t: 'choice', kicker: '🔎 Zeichen finden', title: 'Welches Zeichen passt?',
    promptHtml: `<div class="big-emoji">${w.emoji}</div><div class="prompt-de">„${esc(w.de)}“</div>`,
    after: w.hz,
    opts: [{ html: hzOpt(w), ok: true }, ...distractors(w, pool, 'hz').map((d) => ({ html: hzOpt(d), ok: false }))],
    sol: solOf(w), words: [w.hz],
  }),
  hzpy: (w) => ({
    t: 'choice', kicker: '🎵 Aussprache', title: 'Wie spricht man das aus?',
    promptHtml: `<div class="prompt-hz ${longCls(w.hz)}">${w.hz}</div>`, after: w.hz,
    opts: [{ html: `<span class="ohz" style="font-family:Nunito;font-size:1.5rem">${pyHtml(w.py)}</span>`, ok: true },
      ...pyVariants(w.py, 3).map((v) => ({ html: `<span class="ohz" style="font-family:Nunito;font-size:1.5rem">${pyHtml(v)}</span>`, ok: false }))],
    sol: solOf(w), words: [w.hz],
  }),
  tone: (w) => {
    const t = toneOf(w.py);
    return {
      t: 'choice', kicker: '🎵 Ton-Detektiv', title: 'Welchen Ton hat dieses Zeichen?', keepOrder: true, audio: w.hz,
      promptHtml: `<div class="prompt-hz tone-q">${w.hz}</div><div class="prompt-py">${esc(stripTone(w.py))} · ${esc(w.de)}</div><div style="margin-top:12px">${speakerPrompt(w.hz)}</div>`,
      opts: [1, 2, 3, 4].map((n) => ({ html: `<span class="t${n}">${toneSvg(n)}</span><span class="opy">${TONE_NAMES[n]}</span>`, ok: n === t, cls: 'tone-opt' })),
      sol: `${hzHtml(w.hz, w.py)} · ${pyHtml(w.py)} = ${esc(w.de)} (${t}. Ton)`, words: [w.hz],
    };
  },
};
function randomQuiz(w, pool, kinds) {
  const k = pick(kinds.filter((k) => !(k === 'tone' && ([...w.hz].length !== 1 || toneOf(w.py) === 5))));
  return Q[k](w, pool);
}
function extraStep(e) {
  return {
    t: 'choice', kicker: '🧩 Knobeln', promptHtml: e.prompt,
    opts: e.opts.map((o, i) => ({
      html: e.hz ? `<span class="ohz">${hzHtml(o, pyForText(o))}</span><span class="opy py-opt">${pyHtml(pyForText(o))}</span>` : `<span>${esc(o)}</span>`,
      ok: i === 0,
    })),
    after: e.hz ? e.opts[0] : null, sol: e.hz ? `${e.opts[0]} · ${pyHtml(pyForText(e.opts[0]))}` : esc(e.opts[0]), explain: e.explain,
  };
}
function dialogStep(d) {
  const c = CAST[d.who];
  return {
    t: 'choice', kicker: '💬 Gespräch', title: d.who === 'you' ? 'Was antwortet die andere Person?' : 'Was antwortest du?',
    promptHtml: `<div class="line" style="justify-content:center">
        <div class="avatar">${c.emoji}</div>
        <div class="bubble" style="text-align:left"><div class="who" style="color:${c.color}">${c.name}</div>
          <div class="bhz">${hzHtml(d.hz, d.py)} <button class="play" data-act="say" data-arg="${esc(d.hz)}">🔊</button></div>
          <div class="bpy py-opt">${pyHtml(d.py)}</div>
          <details class="bde"><summary>🤔 Übersetzung</summary>${esc(d.de)}</details></div></div>
      ${d.note ? `<p style="color:var(--ink-2);font-style:italic;margin:10px 0 0">${esc(d.note)}</p>` : ''}`,
    audio: d.hz, who: d.who, single: true,
    opts: d.opts.map((o, i) => ({
      html: `<span class="ohz" style="font-size:1.5rem">${hzHtml(o.hz, o.py)}</span><span class="opy py-opt">${pyHtml(o.py)}</span>`,
      reveal: o.de, ok: i === 0,
    })),
    after: d.opts[0].hz, sol: `${hzHtml(d.opts[0].hz, d.opts[0].py)} · ${pyHtml(d.opts[0].py)}`, explain: `„${d.opts[0].de}“`,
  };
}

function buildLesson(L) {
  // Bonus-Stationen zählen so, als lägen sie direkt hinter ihrer Voraussetzung
  const idx = L.bonus ? LESSONS.findIndex((l) => l.id === L.req) + 1 : LESSONS.indexOf(L);
  const ws = L.words.map((h) => W[h]);
  const prev = wordsOfLessons(idx - 1).filter((w) => !L.words.includes(w.hz));
  const pool = () => [...shuffle(ws), ...shuffle(prev)];
  const scene = { place: L.place, emoji: L.emoji };
  const steps = [{ t: 'scene', lines: L.intro, ...scene }];
  if (L.tones) steps.push({ t: 'tones' });
  for (let i = 0; i < ws.length; i += 3) {
    const g = ws.slice(i, i + 3);
    g.forEach((w) => steps.push({ t: 'learn', w }));
    shuffle(g).forEach((w) => steps.push(randomQuiz(w, pool(), ['listen', 'hzde', 'dehz'])));
  }
  const toneWords = ws.filter((w) => [...w.hz].length === 1 && toneOf(w.py) < 5);
  const toneLessonIdx = LESSONS.findIndex((l) => l.tones);
  const toneSteps = L.tones ? [...shuffle(toneWords), ...shuffle(toneWords)] : idx > toneLessonIdx ? sample(toneWords, 2) : [];
  toneSteps.forEach((w) => steps.push(Q.tone(w)));
  (L.extra || []).forEach((e) => steps.push(extraStep(e)));
  if (L.haggle) steps.push({ t: 'haggle', ...L.haggle });
  if (L.order) L.order.tasks.forEach((task) => steps.push({ t: 'order', who: L.order.who, menu: L.order.menu, ...task }));
  if (L.hotpot) steps.push({ t: 'hotpot', ...L.hotpot });
  (L.detective || []).forEach((d) => steps.push({ t: 'detective', ...d }));
  if (L.form) steps.push({ t: 'form', ...L.form });
  if (L.chat) steps.push({ t: 'chat', ...L.chat });
  if (L.negotiate) steps.push({ t: 'negotiate', ...L.negotiate });
  if (ws.length >= 4) steps.push({ t: 'match', words: sample(ws, Math.min(5, ws.length)) });
  sample(ws, 2).forEach((w) => steps.push(Q.hzpy(w)));
  L.write.forEach((ch) => steps.push({ t: 'write', ch }));
  if (ws.length <= 8) sample(ws, 3).forEach((w) => steps.push(randomQuiz(w, pool(), ['listen', 'hzde', 'dehz'])));
  L.sentences.forEach((s) => steps.push({ t: 'build', s, extra: ws }));
  L.dialogs.forEach((d) => steps.push(dialogStep(d)));
  (L.listening || []).forEach((x) => steps.push({ t: 'listening', ...x }));
  L.speak.forEach((x) => steps.push({ t: 'speak', item: typeof x === 'string' ? W[x] : x }));
  steps.push({ t: 'scene', lines: L.outro, outro: true, ...scene });
  return steps;
}
function buildBoss(L) {
  const chapterWords = LESSONS.filter((l) => L.arcadeAll || l.chapter === L.chapter).flatMap((l) => l.words.map((h) => W[h]));
  const scene = { place: L.place, emoji: L.emoji };
  return [
    { t: 'scene', lines: L.intro, ...scene },
    ...L.words.map((h) => ({ t: 'learn', w: W[h] })),
    { t: 'arcade', words: chapterWords, ...L.arcade },
    { t: 'scene', lines: L.mid, ...scene },
    ...(L.bossWrite || []).map((ch) => ({ t: 'write', ch, memory: true })),
    ...L.finale.map((item) => ({ t: 'speak', item })),
    { t: 'scene', lines: L.outro, outro: true, ...scene },
  ];
}

// =====================================================================
//  Lauf (Lektion / Wiederholung)
// =====================================================================
function startLesson(id) {
  const L = LESSONS.find((l) => l.id === id) || BONUS.find((b) => b.id === id && owns(b.id));
  if (!L) return;
  startRun({ kind: 'lesson', lesson: L, steps: L.boss ? buildBoss(L) : buildLesson(L) });
}
function startReview() {
  const learned = learnedWords();
  if (!learned.length) { alert('Du hast noch keine Wörter gelernt – starte die erste Lektion im Dorf! 🏡'); return; }
  let set = dueWords();
  if (set.length < 6) set = [...set, ...shuffle(learned.filter((w) => !set.includes(w))).sort((a, b) => S.words[a.hz].box - S.words[b.hz].box)].slice(0, 8);
  set = shuffle(set).slice(0, 12);
  const pool = () => shuffle(learned);
  const tonesLearned = !!S.done[LESSONS.find((l) => l.tones)?.id];
  const steps = set.map((w) => ({ ...randomQuiz(w, pool(), ['listen', 'hzde', 'dehz', 'hzpy', ...(tonesLearned ? ['tone'] : [])]), review: true }));
  sample(set, Math.min(2, set.length)).forEach((w) => steps.push({ t: 'speak', item: w }));
  const writable = set.filter((w) => [...w.hz].length === 1);
  if (writable.length) steps.splice(Math.floor(steps.length / 2), 0, { t: 'write', ch: pick(writable).hz, memory: true });
  startRun({ kind: 'review', steps });
}
function startRun(opts) {
  stopAll();
  current = 'run';
  R = { ...opts, i: 0, correct: 0, wrong: 0, combo: 0, maxCombo: 0, xp: 0, newWords: [], cleanup: [] };
  renderRun();
}
function renderRun() {
  clearOverlays();
  R.cleanup.forEach((f) => { try { f(); } catch {} }); R.cleanup = [];
  const st = R.steps[R.i];
  if (!st) return finishRun();
  app.innerHTML = `<div class="runbar">
      <button class="close-x" data-act="quit" title="Abbrechen">✕</button>
      <div class="progress"><div style="width:${(R.i / R.steps.length) * 100}%"></div></div>
      <div class="combo" id="combo">${R.combo >= 2 ? `🔥 ×${R.combo}` : ''}</div>
    </div><div class="stage" id="stage"></div>`;
  window.scrollTo(0, 0);
  STEP[st.t](st, $('#stage'));
}
function next() { if ('speechSynthesis' in window) speechSynthesis.cancel(); R.i++; renderRun(); }

const PRAISE = ['Richtig! 对！', 'Super! 太好了！', 'Klasse! 很好！', 'Genau! 没错！', 'Stark! 棒！'];
const OOPS = ['Knapp daneben!', 'Nicht ganz …', 'Fast! 差一点！'];
function grade(ok, { sol, explain, xp = 10, words = [] } = {}) {
  const st = R.steps[R.i];
  if (ok) {
    R.correct++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo);
    const gain = xp + Math.min(R.combo - 1, 5) * 2;
    R.xp += gain; floatXp(gain); SFX.ok();
    if (R.combo >= 3 && R.combo % 3 === 0) setTimeout(() => SFX.combo(R.combo), 250);
  } else {
    R.wrong++; R.combo = 0; SFX.bad();
    if (!st.retry) R.steps.push({ ...st, retry: true });
    if (R.kind === 'lesson') words.forEach(markWeak);
  }
  if (st.review) words.forEach((h) => trackReview(h, ok));
  const cb = $('#combo');
  if (cb) { cb.textContent = R.combo >= 2 ? `🔥 ×${R.combo}` : ''; cb.classList.add('pop'); setTimeout(() => cb.classList.remove('pop'), 200); }
  showFeedback(ok ? 'ok' : 'bad', ok ? pick(PRAISE) : pick(OOPS), sol, explain);
}
function showFeedback(kind, title, sol, explain, btnLabel = 'Weiter', onClick = next) {
  clearOverlays();
  const el = document.createElement('div');
  el.className = `feedback ${kind}`;
  el.innerHTML = `<div class="inner"><div class="msg"><b>${title}</b>${sol ? `<div class="sol">${kind === 'bad' ? 'Richtig wäre: ' : ''}${sol}</div>` : ''}${explain ? `<p>${explain}</p>` : ''}</div>
    <button class="btn">${btnLabel} ⏎</button></div>`;
  el.querySelector('.btn').onclick = onClick;
  document.body.appendChild(el);
}

function finishRun() {
  clearOverlays();
  const total = R.correct + R.wrong;
  const acc = total ? R.correct / total : 1;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  let coins = 0, title = '', trophy = '🎉', sub = '';
  if (R.kind === 'lesson') {
    const L = R.lesson;
    const firstTime = !S.done[L.id];
    S.done[L.id] = Math.max(S.done[L.id] || 0, stars);
    coins = stars * 5 + (L.boss && firstTime ? 88 : 0);
    title = L.final ? 'Reise abgeschlossen! 🎓' : L.boss ? `Kapitel ${L.chapter} geschafft!` : L.bonus ? 'Bonus-Station geschafft!' : 'Station geschafft!';
    if (L.boss) homeChapter = L.final ? L.chapter : L.chapter + 1;
    trophy = L.boss ? '🏆' : L.bonus ? L.emoji : pick(['🎉', '🥳', '🏮', '🐉']);
    sub = L.boss ? esc(L.next || '') : esc(L.title);
  } else {
    coins = 5; title = 'Wiederholung erledigt!'; trophy = '🧠'; sub = 'Dein Gedächtnis sagt 谢谢！';
  }
  S.coins += coins;
  addXp(R.xp);
  save();
  SFX.win(); confetti();
  const newChars = [...new Set(R.newWords.flatMap((h) => [...h].filter(isHan)))];
  const cert = R.kind === 'lesson' && R.lesson.final ? certificate() : '';
  if (cert) setTimeout(() => { SFX.gong(); confetti(220); }, 1200);
  app.innerHTML = `${topbar()}<div class="result">${cert}
    <div class="trophy">${trophy}</div>
    <h1>${title}</h1>
    <div style="color:var(--ink-2);font-weight:700">${sub}</div>
    <div class="stars-big">${[0, 1, 2].map((i) => `<span style="animation-delay:${0.3 + i * 0.25}s">${i < stars ? '⭐' : '☆'}</span>`).join('')}</div>
    <div class="stats">
      <div class="stat"><b>+${R.xp}</b><small>XP</small></div>
      <div class="stat"><b>${Math.round(acc * 100)}%</b><small>Treffer</small></div>
      <div class="stat"><b>🔥${R.maxCombo}</b><small>Beste Combo</small></div>
    </div>
    <div class="stat" style="margin-bottom:10px"><b>+${coins} 🪙</b><small>Münzen</small></div>
    ${newChars.length ? `<div class="section-title" style="justify-content:center">🀄 Neu im Album: ${newChars.length} Zeichen</div>
      <div class="collected">${newChars.map((c, i) => { const inf = infoFor(c); return `<div class="ccard" style="animation-delay:${0.2 + i * 0.08}s"><span class="hz ${'t' + toneOf(inf.py)}">${c}</span><small>${esc(inf.py)}</small></div>`; }).join('')}</div>` : ''}
  </div>`;
  setCta(R.kind === 'lesson' && R.lesson.bonus
    ? [{ label: '🛍️ Laden', cls: 'ghost', onClick: () => go('shop') }, { label: 'Zur Karte 🗺️', onClick: () => go('home') }]
    : [{ label: 'Zur Karte 🗺️', onClick: () => go('home') }]);
  R = null;
}

// Abschlusszeugnis nach dem Finale
function certificate() {
  const words = learnedWords().length, chars = learnedChars().size;
  const d = new Date();
  const dateZh = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  const hsk = words >= 550 ? 3 : words >= 280 ? 2 : 1;
  return `<div class="cert">
    <div class="cert-title">毕业证书</div>
    <div class="cert-sub">Abschlusszeugnis der Chinareise</div>
    <p>Hiermit wird bestätigt, dass <b class="hz">小德</b> <b>Xiǎo Dé</b> die Reise vom <span class="hz">石头村</span> bis nach <span class="hz">上海</span> erfolgreich abgeschlossen hat.</p>
    <div class="cert-route">🏡 → 🏪 → 🚄 → 🐼 → 🏯 → 🏛️ → 🏙️</div>
    <div class="cert-stats"><div><b>${words}</b>Wörter</div><div><b>${chars}</b>Zeichen</div><div><b>${S.xp}</b>XP</div></div>
    <div class="cert-hsk">Wortschatz etwa auf Niveau <b>HSK ${hsk}</b> (alter Standard)</div>
    <div class="cert-foot"><span class="hz">${dateZh}</span><span class="cert-stamp">成功</span></div>
  </div>`;
}

// =====================================================================
//  Schritt-Typen
// =====================================================================
const STEP = {};

STEP.scene = (st, stage) => {
  let k = 0;
  stage.innerHTML = `<div class="scene-place"><div class="em">${st.emoji}</div><div class="pl">${esc(st.place)}</div></div><div class="scene" id="sc"></div>`;
  const sc = $('#sc');
  const show = () => {
    const ln = st.lines[k++];
    const c = CAST[ln.who];
    const el = document.createElement('div');
    el.className = `line ${ln.who === 'narr' ? 'narr' : ln.who === 'you' ? 'you' : ''}`;
    el.innerHTML = ln.who === 'narr'
      ? `<div class="bubble">${esc(ln.de)}</div>`
      : `<div class="avatar">${c.emoji}</div><div class="bubble">
          <div class="who" style="color:${c.color}">${c.name}${c.hz ? ` · <span class="hz">${c.hz}</span>` : ''}</div>
          ${ln.hz ? `<div class="bhz">${hzHtml(ln.hz, ln.py)} <button class="play" data-act="say" data-arg="${esc(ln.hz)}">🔊</button></div><div class="bpy">${pyHtml(ln.py)}</div>` : ''}
          <div class="bde">${esc(ln.de)}</div></div>`;
    sc.appendChild(el);
    if (ln.hz) say(ln.hz, { who: ln.who }); else SFX.tap();
    setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 30);
    setCta([k < st.lines.length
      ? { label: 'Weiter ▸', onClick: show, cls: 'ghost' }
      : { label: st.outro ? 'Station abschließen 🎉' : 'Los geht’s! 🚀', onClick: next }]);
  };
  show();
};

STEP.learn = (st, stage) => {
  const w = st.w;
  if (learnWord(w.hz)) R.newWords.push(w.hz);
  save();
  const chars = [...w.hz].filter(isHan);
  const multi = chars.length > 1;
  const canDraw = !!window.HanziWriter;
  const size = chars.length > 3 ? 74 : 96;
  const boxes = chars.map((c, i) => {
    const inf = infoFor(c), n = window.HANZI_DATA?.[c]?.strokes?.length;
    return `<div class="stroke-box"><div class="sw" id="sw${i}" style="width:${size}px;height:${size}px">${canDraw ? '' : `<span class="hz">${c}</span>`}</div>
      ${multi ? `<small><b class="t${toneOf(inf.py)}">${esc(inf.py)}</b> · ${esc(inf.de)}</small>` : ''}${n ? `<small class="sc">${n} Strich${n > 1 ? 'e' : ''}</small>` : ''}</div>`;
  }).join('');
  stage.innerHTML = `<div class="kicker">✨ Neues Wort</div><h2>Merk dir das!</h2>
    <div class="learn-card">
      <span class="new-tag">NEU</span><span class="em">${w.emoji}</span>
      <div class="hz-big ${longCls(w.hz)}">${hzHtml(w.hz, w.py)}</div>
      <div class="py-big">${pyHtml(w.py)}</div>
      ${deSoundHtml(w.py, '-')}
      <div class="de-big">${esc(w.de)}</div>
      <div class="stroke-label">🖌️ So schreibt man’s – Strich für Strich</div>
      <div class="stroke-row">${boxes}</div>
      <div class="audio-row">
        <button class="icon-btn" data-act="say" data-arg="${esc(w.hz)}" title="Anhören">🔊</button>
        <button class="icon-btn" data-act="slow" data-arg="${esc(w.hz)}" title="Langsam">🐢</button>
      </div>
      <div class="hint">💡 ${esc(w.hint)}</div>
    </div>`;
  setTimeout(() => say(w.hz), 250);
  setCta([{ label: 'Verstanden ✓', onClick: next, cls: 'jade' }]);
  if (!canDraw) return;
  // Alle Zeichen nacheinander zeichnen, kurze Pause, wieder von vorn
  let alive = true;
  R.cleanup.push(() => { alive = false; });
  const writers = chars.map((c, i) => HanziWriter.create(`sw${i}`, c, {
    ...HW_DATA, width: size, height: size, padding: 5, showCharacter: false, showOutline: true, outlineColor: outlineCol(),
    strokeColor: getTone(infoFor(c).py), strokeAnimationSpeed: 1, delayBetweenStrokes: 220,
  }));
  const draw = (wr) => Promise.race([new Promise((res) => wr.animateCharacter({ onComplete: res })), wait(9000)]);
  (async () => {
    await wait(600);
    while (alive) {
      for (const wr of writers) { if (!alive) return; await draw(wr); await wait(250); }
      await wait(2000);
      if (!alive) return;
      writers.forEach((wr) => wr.hideCharacter());
      await wait(450);
    }
  })();
};
function outlineCol() {
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'rgba(245,236,224,.22)' : 'rgba(160,140,110,.3)';
}
function getTone(py) {
  return getComputedStyle(document.documentElement).getPropertyValue(S.settings.toneColors ? `--t${toneOf(py)}` : '--ink').trim() || '#333';
}

STEP.tones = (st, stage) => {
  const T = [
    { hz: '妈', py: 'mā', t: 1, tip: 'Hoch & gerade – wie beim Singen: „Laaaa“.' },
    { hz: '麻', py: 'má', t: 2, tip: 'Steigt nach oben – wie eine erstaunte Frage: „Hä?“' },
    { hz: '马', py: 'mǎ', t: 3, tip: 'Tief runter, dann wieder hoch – zweifelnd: „Naaa-ja?“' },
    { hz: '骂', py: 'mà', t: 4, tip: 'Scharf nach unten – wie ein Befehl: „Stopp!“' },
  ];
  stage.innerHTML = `<div class="kicker">🎵 Die vier Töne</div><h2>Tipp jede Karte an und hör genau hin!</h2>
    <div class="tone-grid">${T.map((x) => `<button class="tone-card" data-act="say" data-arg="${x.hz}">
      <div class="t${x.t}">${toneSvg(x.t)}</div>
      <div class="thz t${x.t}">${x.hz}</div><div class="tpy t${x.t}">${x.py}</div>
      <p><b>${x.t}. Ton</b> · ${x.tip}</p></button>`).join('')}</div>
    <div class="hint" style="margin-top:16px">💡 <b>Trick:</b> Mal den Ton mit der Hand in die Luft, während du sprichst! Die Farben bleiben gleich in der ganzen App: <span class="t1">1 rot</span>, <span class="t2">2 grün</span>, <span class="t3">3 blau</span>, <span class="t4">4 lila</span>, <span class="t5">neutral grau</span>.</div>`;
  setCta([{ label: 'Alles klar! 🎶', onClick: next, cls: 'jade' }]);
};

function renderChoice(q, box, onAnswer) {
  const opts = q.keepOrder ? q.opts : shuffle(q.opts);
  box.innerHTML = `<div class="kicker">${q.kicker}</div>${q.title ? `<h2>${q.title}</h2>` : ''}
    <div class="prompt-box">${q.promptHtml}</div>
    <div class="options ${q.single ? 'single' : ''}">${opts.map((o, i) => `<button class="opt ${o.cls || ''}" data-i="${i}"><span class="key">${i + 1}</span>${o.html}${o.reveal ? `<span class="ode">${esc(o.reveal)}</span>` : ''}</button>`).join('')}</div>`;
  if (q.audio) setTimeout(() => say(q.audio, { who: q.who }), 200);
  const wrap = $('.options', box);
  $$('.opt', box).forEach((b) => b.onclick = () => {
    const o = opts[+b.dataset.i];
    wrap.classList.add('locked');
    $$('.opt', box).forEach((x, i) => { x.classList.add('revealed'); if (opts[i].ok) x.classList.add('right'); else if (x !== b) x.classList.add('dim'); });
    if (!o.ok) b.classList.add('wrong');
    onAnswer(o.ok);
  });
}
STEP.choice = (st, stage) => {
  renderChoice(st, stage, (ok) => {
    if (st.after) setTimeout(() => say(st.after), 350);
    else if (st.audio && !ok) setTimeout(() => say(st.audio), 350);
    grade(ok, { sol: st.sol, explain: st.explain, words: st.words || [] });
  });
};

STEP.match = (st, stage) => {
  const ws = st.words;
  let selL = null, selR = null, mistakes = 0, matched = 0;
  stage.innerHTML = `<div class="kicker">🃏 Paare finden</div><h2>Tippe die passenden Paare!</h2>
    <div class="match-grid">
      <div class="match-col">${shuffle(ws).map((w) => `<button class="mtile hz" data-side="L" data-id="${w.hz}">${hzHtml(w.hz, w.py)}</button>`).join('')}</div>
      <div class="match-col">${shuffle(ws).map((w) => `<button class="mtile" data-side="R" data-id="${w.hz}">${w.emoji} ${esc(w.de)}</button>`).join('')}</div>
    </div>`;
  $$('.mtile', stage).forEach((t) => t.onclick = () => {
    if (t.dataset.side === 'L') { selL?.classList.remove('sel'); selL = t; say(t.dataset.id); } else { selR?.classList.remove('sel'); selR = t; SFX.tap(); }
    t.classList.add('sel');
    if (selL && selR) {
      const a = selL, b = selR; selL = selR = null;
      if (a.dataset.id === b.dataset.id) {
        beep(880 + matched * 90, 0.12, 'triangle');
        setTimeout(() => { a.classList.add('gone'); b.classList.add('gone'); }, 150);
        if (++matched === ws.length) setTimeout(() => grade(true, { explain: mistakes ? `${mistakes} Fehlversuch${mistakes > 1 ? 'e' : ''}` : 'Fehlerfrei! 🎯', xp: mistakes ? 12 : 20 }), 400);
      } else {
        mistakes++; SFX.bad();
        [a, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong'), 400); });
      }
    }
  });
};

STEP.build = (st, stage) => {
  const s = st.s;
  const extras = sample(st.extra.map((w) => w.hz).filter((h) => !s.tiles.includes(h)), 2);
  const bank = shuffle([...s.tiles, ...extras]).map((hz, id) => ({ hz, id }));
  const answer = [];
  stage.innerHTML = `<div class="kicker">🧱 Satzbau</div><h2>Bau den Satz: „${esc(s.de)}“</h2>
    <div class="answer-line" id="ans"></div><div class="tile-bank" id="bank"></div>`;
  const draw = () => {
    $('#ans').innerHTML = answer.map((t) => `<button class="tile" data-id="${t.id}">${hzHtml(t.hz, infoFor(t.hz).py)}<small class="py-opt">${esc(infoFor(t.hz).py)}</small></button>`).join('');
    $('#bank').innerHTML = bank.map((t) => `<button class="tile ${answer.includes(t) ? 'used' : ''}" data-id="${t.id}">${hzHtml(t.hz, infoFor(t.hz).py)}<small class="py-opt">${esc(infoFor(t.hz).py)}</small></button>`).join('');
    $$('#bank .tile').forEach((b) => b.onclick = () => { const t = bank[+b.dataset.id]; answer.push(t); say(t.hz); draw(); });
    $$('#ans .tile').forEach((b) => b.onclick = () => { answer.splice(answer.findIndex((t) => t.id === +b.dataset.id), 1); SFX.tap(); draw(); });
    setCta([{ label: 'Prüfen', disabled: !answer.length, onClick: check }]);
  };
  const check = () => {
    const ok = answer.map((t) => t.hz).join('') === s.tiles.join('');
    $$('.tile').forEach((b) => (b.style.pointerEvents = 'none'));
    setTimeout(() => say(s.hz), 300);
    grade(ok, { sol: `${hzHtml(s.hz, s.py)} · ${pyHtml(s.py)}`, explain: ok ? `„${esc(s.de)}“` : '', xp: 15, words: s.tiles.filter((h) => W[h]) });
  };
  draw();
};

STEP.write = (st, stage) => {
  const ch = st.ch, inf = infoFor(ch);
  stage.innerHTML = `<div class="kicker">🖌️ Schreiben${st.memory ? ' · aus dem Gedächtnis' : ''}</div>
    <h2>${st.memory ? 'Schreib das Zeichen für' : 'Zeichne nach – Strich für Strich!'}</h2>
    <div class="write-wrap">
      <div class="write-info">${st.memory ? `<div class="prompt-de">„${esc(inf.de)}“</div><div class="py-big">${pyHtml(inf.py)}</div>` : `<span class="hz" style="font-size:2rem;font-weight:700">${hzHtml(ch, inf.py)}</span> <span class="py-big">${pyHtml(inf.py)}</span> · <b>${esc(inf.de)}</b>`}</div>
      <div id="hw" class="hw-box"></div>
      <div class="strokes" id="strokes">Schau erst zu …</div>
      <div class="audio-row">
        <button class="btn ghost small" id="demo">👀 Zeig’s mir nochmal</button>
        <button class="btn ghost small" data-act="say" data-arg="${ch}">🔊</button>
      </div>
      ${!st.memory ? '<div class="hint" style="max-width:420px">📏 <b>Strichfolge-Regeln:</b> oben vor unten · links vor rechts · waagerecht vor senkrecht · außen vor innen · Rahmen erst ganz zum Schluss schließen.</div>' : ''}
    </div>`;
  const fail = () => {
    const el = $('#strokes');
    if (!el) return;
    el.textContent = 'Für dieses Zeichen fehlen die Strichdaten (offline). Überspringen?';
    setCta([{ label: 'Überspringen', onClick: next, cls: 'ghost' }]);
  };
  if (!window.HanziWriter) return fail();
  const size = Math.min(280, innerWidth - 64);
  const hw = $('#hw'); hw.style.width = hw.style.height = size + 'px';
  const writer = HanziWriter.create('hw', ch, { ...HW_DATA,
    width: size, height: size, padding: 14, showCharacter: false, showOutline: !st.memory,
    strokeColor: getTone(inf.py), outlineColor: outlineCol(), drawingColor: '#d7263d', drawingWidth: 22,
    highlightColor: '#2a9d8f', strokeAnimationSpeed: 1.1, delayBetweenStrokes: 220, onLoadCharDataError: fail,
  });
  let quizzing = false, alive = true;
  const strokesEl = $('#strokes');
  const setMsg = (t) => { strokesEl.textContent = t; };
  const startQuiz = () => {
    if (!alive) return;
    quizzing = true;
    setMsg('Jetzt du! ✍️ (Maus oder Finger)');
    writer.quiz({
      showHintAfterMisses: st.memory ? 3 : 2, highlightOnComplete: true,
      onCorrectStroke: (d) => { SFX.tap(); setMsg(`Strich ${d.strokeNum + 1} von ${d.strokeNum + 1 + d.strokesRemaining} ✓`); },
      onMistake: () => setMsg(st.memory ? 'Hoppla – anderer Strich! Nach 3 Fehlern gibt’s einen Tipp.' : 'Hoppla – anderer Strich! Tipp: Strichfolge-Regeln 👇'),
      onComplete: (d) => {
        quizzing = false;
        const m = d.totalMistakes;
        setTimeout(() => say(ch), 300);
        if (st.review) trackReview(ch, m <= 2);
        grade(true, {
          sol: `${hzHtml(ch, inf.py)} · ${pyHtml(inf.py)} = ${esc(inf.de)}`,
          explain: m === 0 ? 'Perfekte Strichfolge! 🖌️✨' : m <= 2 ? `Gut! (${m} Fehlstrich${m > 1 ? 'e' : ''})` : `Geschafft! ${m} Fehlstriche – schau dir die Animation nochmal an.`,
          xp: m === 0 ? 20 : m <= 2 ? 14 : 8,
        });
      },
    });
  };
  $('#demo').onclick = () => { if (quizzing) writer.cancelQuiz(); quizzing = false; setMsg('Schau genau zu …'); writer.hideCharacter(); writer.animateCharacter({ onComplete: () => setTimeout(startQuiz, 300) }); };
  R.cleanup.push(() => { alive = false; try { writer.cancelQuiz(); } catch {} });
  if (st.memory) startQuiz();
  else writer.animateCharacter({ onComplete: () => setTimeout(() => { if (!alive) return; writer.hideCharacter(); startQuiz(); }, 400) });
};

// --- Sprechen
const ZH_DIG = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
function numToZh(n) {
  if (n < 10) return ZH_DIG[n];
  if (n < 100) { const t = Math.floor(n / 10), o = n % 10; return (t > 1 ? ZH_DIG[t] : '') + '十' + (o ? ZH_DIG[o] : ''); }
  if (n < 1000) {
    const h = Math.floor(n / 100), r = n % 100;
    if (!r) return ZH_DIG[h] + '百';
    if (r < 10) return ZH_DIG[h] + '百零' + ZH_DIG[r];
    return ZH_DIG[h] + '百' + (r < 20 ? '一' : '') + numToZh(r);
  }
  return String(n);
}
const normZh = (s) => [...s.replace(/\d+/g, (m) => numToZh(+m))].filter(isHan).join('');
function speechScore(target, heard) {
  const t = [...normZh(target)], pool = [...normZh(heard)];
  if (!t.length) return 0;
  let m = 0;
  t.forEach((c) => { const i = pool.indexOf(c); if (i >= 0) { m++; pool.splice(i, 1); } });
  return m / t.length;
}
STEP.speak = (st, stage) => {
  const it = st.item;
  let tries = 0, rec = null;
  stage.innerHTML = `<div class="kicker">🎤 Sprechen</div><h2>Sprich laut nach!</h2>
    <div class="speak-wrap">
      <div class="prompt-hz ${longCls(it.hz)}">${hzHtml(it.hz, it.py)}</div>
      <div class="prompt-py">${pyHtml(it.py)}</div>
      ${deSoundHtml(it.py)}
      <div style="color:var(--ink-2);font-weight:700;margin-bottom:14px">„${esc(it.de)}“</div>
      <div class="audio-row">
        <button class="icon-btn" data-act="say" data-arg="${esc(it.hz)}">🔊</button>
        <button class="icon-btn" data-act="slow" data-arg="${esc(it.hz)}">🐢</button>
      </div>
      <div id="speakArea"></div>
    </div>`;
  setTimeout(() => say(it.hz), 250);
  // Selbstbewertung: ohne Spracherkennung oder offline (z. B. im Flugzeug)
  const selfMode = (why) => {
    rec = null;
    $('#speakArea').innerHTML = `<div class="hint" style="margin-top:12px">🗣️ ${why} Sprich laut nach – Ton für Ton – und sei ehrlich zu dir selbst!</div>`;
    setCta([{ label: '🔁 Nochmal hören', cls: 'ghost', onClick: () => say(it.hz) }, { label: '✅ Hab’s gesagt', onClick: () => grade(true, { xp: 8 }) }]);
  };
  if (!SR) return selfMode('Dein Browser hat keine Spracherkennung (für Live-Feedback: Chrome nutzen).');
  if (!navigator.onLine) return selfMode('✈️ Offline-Modus: Die Spracherkennung braucht Internet.');
  $('#speakArea').innerHTML = '<button class="icon-btn big rec" id="mic" style="margin-top:10px">🎤</button><div class="heard" id="heard">Tippe aufs Mikro und sprich!</div>';
  setCta([{ label: 'Überspringen', cls: 'ghost', onClick: next }]);
  const mic = $('#mic'), heard = $('#heard');
  R.cleanup.push(() => { try { rec?.abort(); } catch {} });
  mic.onclick = () => {
    if (rec) { rec.stop(); return; }
    speechSynthesis.cancel();
    rec = new SR();
    rec.lang = 'zh-CN'; rec.interimResults = false; rec.maxAlternatives = 5;
    mic.classList.add('recording'); mic.textContent = '⏺';
    heard.textContent = 'Ich höre zu … 👂';
    rec.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => a.transcript);
      const best = alts.map((a) => ({ a, s: speechScore(it.hz, a) })).sort((x, y) => y.s - x.s)[0];
      tries++;
      if (best.s >= 0.75) {
        grade(true, { sol: `Gehört: <span class="hz">${esc(best.a)}</span>`, explain: best.s === 1 ? 'Perfekt verstanden! 🎯' : 'Gut verstanden! 👍', xp: best.s === 1 ? 20 : 14 });
      } else {
        const h1 = normZh(best.a);
        const tgt = normZh(it.hz);
        let tip = 'Nochmal – hör dir vorher die 🐢 langsame Version an!';
        if (h1.length === 1 && tgt.length === 1 && W[h1] && stripTone(W[h1].py) === stripTone(infoFor(tgt).py)) {
          tip = `Das klang wie <b class="hz">${h1}</b> (${pyHtml(W[h1].py)}) – richtige Silbe, aber <b>anderer Ton</b>!`;
        }
        heard.innerHTML = `Gehört: <span class="hz">${esc(best.a) || '…'}</span><br><small>${tip}</small>`;
        SFX.bad();
        if (tries >= 2) setCta([{ label: 'Überspringen', cls: 'ghost', onClick: next }, { label: 'War richtig ✓', cls: 'jade', onClick: () => grade(true, { xp: 6 }) }]);
      }
    };
    rec.onerror = (e) => {
      if (e.error === 'network') return selfMode('✈️ Keine Verbindung zur Spracherkennung (offline).');
      heard.innerHTML = { 'not-allowed': '🚫 Mikrofon blockiert – bitte im Browser erlauben.', 'no-speech': '🤫 Nichts gehört – nochmal!', network: '🌐 Spracherkennung braucht Internet.' }[e.error] || `Fehler: ${esc(e.error)}`;
    };
    rec.onend = () => { mic.classList.remove('recording'); mic.textContent = '🎤'; rec = null; };
    try { rec.start(); } catch { rec = null; }
  };
};

// --- Boss-Arcade
STEP.arcade = (st, stage) => {
  let left = st.time, score = 0, over = false, timer = null;
  const icon = st.icon || '🏮', off = st.iconOff || icon, unit = st.unit || 'Punkte';
  stage.innerHTML = `<div class="kicker">${icon} ${esc(st.title || 'Challenge')}</div><h2>${st.goal} ${unit} in ${st.time} Sekunden!</h2>
    <div class="arena"><div class="timer" id="timer">⏱️ ${left}</div>
    <div class="lanterns" id="lan">${`<span>${off}</span>`.repeat(st.goal)}</div><div id="aq"></div></div>`;
  const stop = () => { over = true; clearInterval(timer); };
  R.cleanup.push(stop);
  const nextQ = () => {
    if (over) return;
    const w = pick(st.words);
    const q = randomQuiz(w, shuffle(st.words), ['listen', 'hzde', 'dehz', 'hzde']);
    q.title = '';
    renderChoice(q, $('#aq'), (ok) => {
      if (over) return;
      if (ok) {
        score++; R.correct++; SFX.ok();
        const spans = $$('#lan span');
        if (score <= spans.length) { spans[score - 1].classList.add('lit'); spans[score - 1].textContent = icon; }
        else $('#lan').insertAdjacentHTML('beforeend', `<span class="lit">${icon}</span>`);
        if (score === st.goal) { SFX.gong(); confetti(60); }
      } else { R.wrong++; SFX.bad(); }
      setTimeout(nextQ, ok ? 380 : 1100);
    });
  };
  const end = () => {
    stop();
    $$('#aq .opt').forEach((b) => (b.disabled = true));
    if (score >= st.goal) {
      R.xp += score * 5; SFX.win(); confetti();
      showFeedback('ok', `${icon} ${score} ${unit}! 太棒了！`, '', `Geschafft! +${score * 5} XP`);
    } else {
      SFX.bad();
      showFeedback('bad', `Nur ${score} von ${st.goal} ${unit} …`, '', 'Revanche! Tipp: Erst ruhig lesen, dann tippen – falsche Antworten kosten Zeit.', 'Nochmal 🔁', () => { clearOverlays(); STEP.arcade(st, stage); });
    }
  };
  setCta([{ label: 'Start! 🎆', onClick: () => {
    setCta(null); SFX.gong();
    timer = setInterval(() => {
      left--;
      const t = $('#timer'); if (!t) return stop();
      t.textContent = `⏱️ ${left}`; t.classList.toggle('low', left <= 10);
      if (left <= 0) end();
    }, 1000);
    nextQ();
  } }]);
};

// --- Hör-Dialog (nur Audio, Text erst nach der Antwort)
STEP.listening = (st, stage) => {
  let playing = false, alive = true;
  R.cleanup.push(() => { alive = false; });
  stage.innerHTML = `<div class="kicker">🎧 Hör-Dialog</div><h2>Hör gut zu – der Text bleibt erst mal geheim!</h2>
    <div class="listen-box">
      <div class="scene" id="ldlg" style="min-height:0">${st.lines.map((ln, k) => { const c = CAST[ln.who]; return `<div class="line ${ln.who === 'you' ? 'you' : ''}" data-k="${k}">
        <div class="avatar">${c.emoji}</div><div class="bubble"><div class="who" style="color:${c.color}">${c.name}</div>
        <div class="bhz hidden-txt">${'〰️'.repeat(Math.min(5, Math.ceil([...ln.hz].length / 2)))}</div></div></div>`; }).join('')}</div>
      <div class="audio-row"><button class="btn jade small" id="lplay">▶️ Abspielen</button><button class="btn ghost small" id="lslow">🐢 Langsam</button></div>
    </div>
    <p class="lq">❓ ${esc(st.q)}</p><div id="lopts"></div>`;
  const play = async (rate) => {
    if (playing) return; playing = true;
    for (const [k, ln] of st.lines.entries()) {
      if (!alive) return;
      $$('#ldlg .line').forEach((e) => e.classList.toggle('talking', +e.dataset.k === k));
      await say(ln.hz, { who: ln.who, rate });
      await wait(350);
    }
    $$('#ldlg .line').forEach((e) => e.classList.remove('talking'));
    playing = false;
  };
  $('#lplay').onclick = () => play();
  $('#lslow').onclick = () => play(0.55);
  setTimeout(() => play(), 400);
  const opts = shuffle(st.opts.map((o, i) => ({ o, ok: i === 0 })));
  $('#lopts').innerHTML = `<div class="options single">${opts.map((x, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(x.o)}</span></button>`).join('')}</div>`;
  $$('#lopts .opt').forEach((b) => b.onclick = () => {
    const x = opts[+b.dataset.i];
    $('#lopts .options').classList.add('locked');
    $$('#lopts .opt').forEach((e, i) => { if (opts[i].ok) e.classList.add('right'); else if (e !== b) e.classList.add('dim'); });
    if (!x.ok) b.classList.add('wrong');
    $$('#ldlg .line').forEach((e) => {
      const ln = st.lines[+e.dataset.k];
      e.querySelector('.bhz').outerHTML = `<div class="bhz">${hzHtml(ln.hz, ln.py)} <button class="play" data-act="say" data-arg="${esc(ln.hz)}">🔊</button></div><div class="bpy">${pyHtml(ln.py)}</div><div class="bde">${esc(ln.de)}</div>`;
    });
    grade(x.ok, { sol: esc(st.opts[0]), explain: 'Der Text ist jetzt aufgedeckt – lies mit und hör nochmal rein!', xp: 15 });
  });
};

// --- Bestellen von der Speisekarte
STEP.order = (st, stage) => {
  const tray = new Set();
  let done = false;
  stage.innerHTML = `<div class="kicker">📜 Bestellen</div><h2>${esc(st.task)}</h2>
    <div class="realia menu" id="menu"><div class="rm-head">菜单 <small>càidān · Speisekarte</small></div>
      ${st.menu.map((m, i) => `<button class="rm-item" data-i="${i}">
        <span class="rm-hz">${hzHtml(m.hz, m.py)}</span><span class="rm-chili">${'🌶️'.repeat(m.spicy || 0)}</span><span class="rm-price">¥${m.price}</span>
        <span class="rm-py py-opt">${pyHtml(m.py)}</span><span class="rm-de">${esc(m.de)}</span></button>`).join('')}</div>`;
  const total = (set) => [...set].reduce((n, h) => n + st.menu.find((m) => m.hz === h).price, 0);
  const cta = () => setCta([{ label: tray.size ? `Bestellen (${tray.size}) · ¥${total(tray)}` : 'Tippe Gerichte an', disabled: !tray.size, onClick: check }]);
  $$('.rm-item', stage).forEach((b) => b.onclick = () => {
    if (done) return;
    const m = st.menu[+b.dataset.i];
    if (tray.has(m.hz)) tray.delete(m.hz); else { tray.add(m.hz); say(m.hz, { who: 'you' }); }
    b.classList.toggle('on', tray.has(m.hz)); SFX.tap(); cta();
  });
  const check = () => {
    done = true;
    const need = new Set(st.need);
    const ok = tray.size === need.size && [...tray].every((h) => need.has(h));
    $('#menu').classList.add('revealed');
    $$('.rm-item', stage).forEach((b) => {
      const h = st.menu[+b.dataset.i].hz;
      if (need.has(h)) b.classList.add(tray.has(h) ? 'right' : 'missed'); else if (tray.has(h)) b.classList.add('wrong');
    });
    const order = `服务员，我要${st.need.join('、')}！`;
    setTimeout(() => say(order, { who: 'you' }), 300);
    grade(ok, { sol: `${st.need.map((h) => `<span class="hz">${h}</span>`).join(' + ')} = ¥${total(need)}`, explain: st.explain, xp: 20 });
  };
  cta();
};

// --- Hotpot-Party: hören, was in den Topf soll
STEP.hotpot = (st, stage) => {
  let round = 0, mistakes = 0, need = [], got = new Set(), busy = false, alive = true;
  R.cleanup.push(() => { alive = false; });
  const c = CAST[st.who];
  stage.innerHTML = `<div class="kicker">🍲 Hotpot-Party</div><h2>Hör genau hin: Was will ${c.name} in den Topf?</h2>
    <div class="pot-wrap"><div class="pot" id="pot">🍲</div><div class="pot-round" id="pround"></div>
      <div class="audio-row"><button class="btn jade small" id="prep">🔊 Nochmal</button><button class="btn ghost small" id="pslow">🐢 Langsam</button></div>
      <div class="heard" id="preq"></div></div>
    <div class="ingr">${st.items.map((it, i) => `<button class="ing" data-i="${i}"><span class="ie">${it.emoji}</span><span class="ihz">${hzHtml(it.hz, infoFor(it.hz).py)}</span></button>`).join('')}</div>`;
  const reqHz = () => `我要${need.join('和')}！`;
  const sayReq = (rate) => say(reqHz(), { who: st.who, rate });
  $('#prep').onclick = () => sayReq();
  $('#pslow').onclick = () => sayReq(0.55);
  const nextRound = () => {
    if (!alive) return;
    if (++round > st.rounds) {
      return grade(true, { explain: mistakes ? `${mistakes} falsche Zutat${mistakes > 1 ? 'en' : ''} im Topf 🌶️` : 'Perfekt zugehört – kein einziger Fehlgriff! 🎯', xp: mistakes === 0 ? 25 : mistakes <= 3 ? 18 : 10 });
    }
    need = sample(st.items, round <= 3 ? 1 : 2).map((i) => i.hz);
    got = new Set(); busy = false;
    $('#pround').textContent = `Runde ${round} von ${st.rounds}`;
    $('#preq').innerHTML = '<span style="opacity:.6">👂 …</span>';
    $$('.ing', stage).forEach((b) => b.classList.remove('in', 'wrong'));
    setTimeout(() => alive && sayReq(), 350);
  };
  $$('.ing', stage).forEach((b) => b.onclick = () => {
    if (busy) return;
    const hz = st.items[+b.dataset.i].hz;
    if (need.includes(hz) && !got.has(hz)) {
      got.add(hz); b.classList.add('in'); beep(660 + got.size * 120, 0.12, 'triangle');
      const pot = $('#pot'); pot.classList.remove('splash'); void pot.offsetWidth; pot.classList.add('splash');
      if (got.size === need.length) {
        busy = true; SFX.ok();
        const py = pyForText(reqHz());
        $('#preq').innerHTML = `<span class="hz">${hzHtml(reqHz(), py)}</span><br><small>${pyHtml(py)} · „Ich will ${need.map((h) => st.items.find((i) => i.hz === h).de || W[h].de.split(' / ')[0]).join(' und ')}!“</small>`;
        setTimeout(nextRound, 1500);
      }
    } else if (!got.has(hz)) {
      mistakes++; SFX.bad(); b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 400);
    }
  });
  nextRound();
};

// --- Zeichen-Detektiv: alle Zeichen mit einem bestimmten Radikal finden
STEP.detective = (st, stage) => {
  const chars = shuffle(st.chars.map(([c, py, de, has]) => ({ c, py, de, has: !!has })));
  const picked = new Set();
  let done = false;
  stage.innerHTML = `<div class="kicker">🔍 Zeichen-Detektiv</div><h2>Finde ALLE Zeichen mit dem Radikal „${esc(st.name)}“!</h2>
    <div class="det-head"><span class="det-rad hz">${st.radical}</span><span>= ${esc(st.name)}</span></div>
    <div class="det-grid">${chars.map((x, i) => `<button class="det-c" data-i="${i}"><span class="hz">${x.c}</span><small class="det-info"></small></button>`).join('')}</div>`;
  const cta = () => setCta([{ label: picked.size ? `Prüfen (${picked.size} gewählt)` : 'Tippe Zeichen an', disabled: !picked.size, onClick: check }]);
  $$('.det-c', stage).forEach((b) => b.onclick = () => {
    if (done) return;
    const i = +b.dataset.i;
    if (picked.has(i)) picked.delete(i); else picked.add(i);
    b.classList.toggle('on', picked.has(i)); SFX.tap(); cta();
  });
  const check = () => {
    done = true;
    let ok = true;
    $$('.det-c', stage).forEach((b) => {
      const x = chars[+b.dataset.i], sel = picked.has(+b.dataset.i);
      b.querySelector('.det-info').innerHTML = `${pyHtml(x.py)}<br>${esc(x.de)}`;
      b.querySelector('.hz').innerHTML = hzHtml(x.c, x.py);
      if (x.has && sel) b.classList.add('right');
      else if (x.has) { b.classList.add('missed'); ok = false; }
      else if (sel) { b.classList.add('wrong'); ok = false; }
      else b.classList.add('dim');
    });
    grade(ok, { explain: st.lore, xp: 20 });
  };
  cta();
};

// --- Formular ausfüllen: das richtige Feld finden
STEP.form = (st, stage) => {
  let k = 0, mistakes = 0;
  stage.innerHTML = `<div class="kicker">📝 Formular</div><h2 id="ftask"></h2>
    <div class="realia form"><div class="fm-title hz">${esc(st.title)}</div>
      ${st.fields.map((f, i) => `<button class="fm-row" data-i="${i}"><span class="fm-label hz">${f.hz}</span><span class="fm-val"></span><small class="fm-hint"></small></button>`).join('')}
      <div class="fm-stamp" id="fstamp">已登记</div></div>
    <p class="fm-tip" id="ftip"></p>`;
  const reveal = (row) => {
    const f = st.fields[+row.dataset.i];
    row.querySelector('.fm-label').innerHTML = hzHtml(f.hz, f.py);
    row.querySelector('.fm-hint').innerHTML = `${pyHtml(f.py)} · ${esc(f.de)}`;
  };
  const show = () => {
    if (k >= st.tasks.length) {
      $$('.fm-row', stage).forEach(reveal);
      $('#fstamp').classList.add('on'); SFX.gong();
      return grade(true, { explain: mistakes ? `${mistakes} falsche${mistakes > 1 ? '' : 's'} Feld${mistakes > 1 ? 'er' : ''} angetippt – aber das Formular ist durch! 🛂` : 'Fehlerfrei ausgefüllt – die Beamtin ist beeindruckt! 🛂', xp: mistakes === 0 ? 25 : mistakes <= 2 ? 18 : 10 });
    }
    $('#ftask').innerHTML = `Wo trägst du ein: <b>${esc(st.tasks[k].q)}</b>? <small style="color:var(--ink-2)">(${k + 1}/${st.tasks.length})</small>`;
  };
  $$('.fm-row', stage).forEach((row) => row.onclick = () => {
    if (k >= st.tasks.length || row.classList.contains('filled')) return;
    const t = st.tasks[k];
    if (+row.dataset.i === t.field) {
      row.classList.add('filled');
      row.querySelector('.fm-val').textContent = t.value;
      reveal(row); beep(784, 0.12, 'triangle');
      $('#ftip').innerHTML = `✅ ${esc(t.tip)}`;
      say(st.fields[t.field].hz);
      k++; show();
    } else {
      mistakes++; SFX.bad(); row.classList.add('wrong'); setTimeout(() => row.classList.remove('wrong'), 400);
    }
  });
  show();
};

// --- WeChat-Gruppenchat: Nachrichten lesen/hören, passend antworten
STEP.chat = (st, stage) => {
  let k = 0, mistakes = 0, alive = true;
  R.cleanup.push(() => { alive = false; });
  stage.innerHTML = `<div class="kicker">💬 WeChat</div><h2>Deine erste Arbeitsgruppe – antworte passend!</h2>
    <div class="wechat"><div class="wc-top">‹ <span class="hz">${esc(st.title)}</span> <span>···</span></div>
      <div class="wc-body" id="wcb"></div><div class="wc-input" id="wci"></div></div>
    <p class="fm-tip" id="wctip"></p>`;
  const body = $('#wcb');
  // Tippen in den Chat überspringt das Warten (für Schnell-Leser)
  let skip = null;
  const pause = (p) => Promise.race([p, new Promise((r) => { skip = r; })]);
  body.onclick = (e) => { if (!e.target.closest('button, summary')) skip?.(); };
  const addMsg = (who, m, mine) => {
    const c = CAST[who];
    const el = document.createElement('div');
    el.className = `wc-msg ${mine ? 'me' : ''}`;
    el.innerHTML = `<div class="wc-av">${c.emoji}</div><div class="wc-bub">${mine ? '' : `<div class="wc-name" style="color:${c.color}">${c.name}</div>`}
      <div class="bhz">${hzHtml(m.hz, m.py)} <button class="play" data-act="say" data-arg="${esc(m.hz)}">🔊</button></div>
      <div class="bpy py-opt">${pyHtml(m.py)}</div><details class="bde"><summary>🤔</summary>${esc(m.de)}</details></div>`;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  };
  const step = async () => {
    if (!alive) return;
    if (k >= st.messages.length) {
      $('#wci').innerHTML = '';
      return grade(true, { explain: mistakes ? `${mistakes} unpassende Antwort${mistakes > 1 ? 'en' : ''} – aber du hast es durchs Büro-Chaos geschafft!` : 'Perfekte Büro-Etikette! 收到！✅', xp: mistakes === 0 ? 25 : mistakes <= 2 ? 18 : 10 });
    }
    const m = st.messages[k];
    if (m.you) {
      const opts = shuffle(m.opts);
      $('#wci').innerHTML = `<div class="wc-hint">Deine Antwort:</div>${opts.map((o, i) => `<button class="opt wc-opt" data-i="${i}"><span class="key">${i + 1}</span><span class="ohz" style="font-size:1.2rem">${hzHtml(o.hz, o.py)}</span><span class="opy py-opt">${pyHtml(o.py)}</span><span class="ode">${esc(o.de)}</span></button>`).join('')}`;
      $$('#wci .opt').forEach((b) => b.onclick = () => {
        const o = opts[+b.dataset.i];
        if (!o.ok) { mistakes++; SFX.bad(); b.classList.add('wrong', 'revealed'); b.disabled = true; return; }
        $('#wci').innerHTML = '';
        addMsg('you', o, true); beep(988, 0.08, 'sine'); say(o.hz, { who: 'you' });
        $('#wctip').innerHTML = `✅ ${esc(m.explain || '')}`;
        k++; setTimeout(step, 1200);
      });
      return;
    }
    $('#wci').innerHTML = `<div class="wc-typing">${CAST[m.who].name} schreibt <span>•</span><span>•</span><span>•</span></div>`;
    await pause(wait(650 + Math.min(1200, [...m.hz].length * 60)));
    if (!alive) return;
    $('#wci').innerHTML = '<div class="wc-hint">👆 Tippe in den Chat, um weiterzublättern</div>';
    addMsg(m.who, m, false); beep(660, 0.08, 'sine');
    await pause(Promise.race([say(m.hz, { who: m.who }), wait(1500 + [...m.hz].length * 300)]));
    await wait(300);
    if (!alive) return;
    k++; step();
  };
  step();
};

// --- Business-Verhandlung: Preis runter, Beziehung (关系) halten
STEP.negotiate = (st, stage) => {
  const c = CAST[st.who], L = st.lines;
  let price = st.start, rel = st.rel, used = new Set(), done = false;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  stage.innerHTML = `<div class="kicker">🤝 Verhandlung</div><h2>Drück den Preis – aber pass auf die Beziehung (关系) auf!</h2>
    <div class="nego">
      <div class="ng-meters">
        <div><small>Preis pro Stück</small><div class="ng-price" id="ngp"></div></div>
        <div><small>关系 · Beziehung</small><div class="ng-bar"><div id="ngr"></div></div><div class="ng-rel" id="ngrt"></div></div>
      </div>
      <div class="line"><div class="avatar">${c.emoji}</div><div class="bubble" id="ngb"></div></div>
    </div>
    <div class="options single" id="ngo"></div>`;
  const priceLine = () => ({ hz: `${numToZh(price)}块一个。`, py: `${pyForText(numToZh(price))} kuài yí ge.`, de: `${price} Kuai pro Stück.` });
  const join = (a, b) => ({ hz: a.hz + b.hz, py: `${a.py} ${b.py}`, de: `${a.de} ${b.de}` });
  const speak = (ln) => {
    $('#ngb').innerHTML = `<div class="who" style="color:${c.color}">${c.name}</div><div class="bhz">${hzHtml(ln.hz, ln.py)} <button class="play" data-act="say" data-arg="${esc(ln.hz)}">🔊</button></div><div class="bpy py-opt">${pyHtml(ln.py)}</div><details class="bde"><summary>🤔 Übersetzung</summary>${esc(ln.de)}</details>`;
    say(ln.hz, { who: st.who });
  };
  const draw = () => {
    $('#ngp').innerHTML = `<span class="hz">${hzHtml(numToZh(price) + '块', pyForText(numToZh(price)) + ' kuài')}</span> <small class="py-opt">${pyForText(numToZh(price))} kuài</small>`;
    $('#ngr').style.width = rel + '%';
    $('#ngr').style.background = rel >= 60 ? 'var(--ok)' : rel >= 35 ? 'var(--gold)' : 'var(--bad)';
    $('#ngrt').textContent = rel >= 60 ? '😊 gut' : rel >= 35 ? '😐 angespannt' : '😠 kritisch';
    const acts = st.actions.filter((a) => !used.has(a.kind));
    $('#ngo').innerHTML = acts.map((a, i) => `<button class="opt" data-k="${a.kind}"><span class="key">${i + 1}</span><span class="ohz" style="font-size:1.25rem">${hzHtml(a.hz, a.py)}</span><span class="opy py-opt">${pyHtml(a.py)}</span><span class="ode" style="display:block">${esc(a.de)}</span></button>`).join('');
    $$('#ngo .opt').forEach((b) => b.onclick = () => act(b.dataset.k));
  };
  const act = (kind) => {
    if (done) return;
    SFX.tap();
    const floorHit = (p) => p <= st.floor;
    let ln = null;
    if (kind === 'accept') return finish();
    if (kind === 'push') { price = Math.max(st.floor, price - rnd(3, 7)); rel -= 5; ln = join(pick(L.counter), priceLine()); }
    if (kind === 'volume') { used.add(kind); price = Math.max(st.floor, Math.round(price * 0.9)); rel += 5; ln = join(L.volume, priceLine()); }
    if (kind === 'quality') { used.add(kind); rel += 10; ln = L.quality; }
    if (kind === 'rude') { price = Math.max(st.floor, price - 2); rel -= 25; ln = L.rude; SFX.bad(); }
    if (kind === 'bluff') {
      used.add(kind);
      if (rel >= 50) { price = Math.max(st.floor, price - rnd(5, 8)); rel -= 10; ln = join(L.bluffOk, priceLine()); }
      else { rel -= 15; ln = L.bluffFail; }
    }
    rel = Math.max(0, Math.min(100, rel));
    if (rel <= 20) {
      done = true; speak(L.collapse); draw();
      $$('#ngo .opt').forEach((b) => (b.disabled = true));
      SFX.bad();
      return showFeedback('bad', 'Deal geplatzt! 研究研究 = Nein.', '', 'Zu viel Druck – Herr Sun hat das Gesicht verloren. Im Business: höflich bleiben, Gründe nennen, Win-win suchen. Probier es nochmal!', 'Nochmal verhandeln 🔁', () => { clearOverlays(); STEP.negotiate(st, stage); });
    }
    if (floorHit(price) && kind !== 'quality' && kind !== 'rude' && ln !== L.bluffFail) ln = join(L.floor, priceLine());
    speak(ln); draw();
  };
  const finish = () => {
    done = true;
    speak(L.accept);
    $$('#ngo .opt').forEach((b) => (b.disabled = true));
    const pct = Math.round((1 - price / st.start) * 100);
    const good = price <= st.floor + 6, relGood = rel >= 60;
    grade(true, {
      sol: `Abschluss: <span class="hz">${numToZh(price)}块</span> (${price} Kuai) pro Stück · −${pct} % · 关系 ${rel}/100`,
      explain: good && relGood ? 'Guter Preis UND gute Beziehung – echtes 双赢! 🏆'
        : !relGood ? 'Der Preis stimmt, aber die Beziehung hat gelitten. In China zählt 关系 langfristig mehr als ein paar Yuan!'
        : 'Gute Beziehung – aber beim Preis war noch Luft. (Tipp: Menge anbieten, nach Qualität fragen.)',
      xp: good && relGood ? 30 : good || relGood ? 20 : 12,
    });
  };
  speak(join(st.intro, priceLine()));
  draw();
};

// --- Feilsch-Duell
STEP.haggle = (st, stage) => {
  const c = CAST[st.who];
  let price = st.start, patience = 4, final = false, done = false;
  const pyNum = (n) => pyForText(numToZh(n));
  const R_LINES = [
    { hz: '不贵！不贵！', py: 'Bú guì! Bú guì!', de: 'Nicht teuer! Nicht teuer!' },
    { hz: '好吧，好吧……', py: 'Hǎo ba, hǎo ba……', de: 'Na gut, na gut …' },
    { hz: '哎呀，你太厉害了！', py: 'Āi yā, nǐ tài lì hai le!', de: 'Ojemine, du bist gerissen!' },
  ];
  const ACTIONS = [
    { id: 'tai', hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer! (großer Rabatt, kostet viel Geduld)' },
    { id: 'pian', hz: '便宜一点吧！', py: 'Pián yi yì diǎn ba!', de: 'Etwas billiger? (kleiner Rabatt, freundlich)' },
    { id: 'walk', hz: '我不要了，再见！', py: 'Wǒ bú yào le, zài jiàn!', de: 'Will ich nicht mehr, tschüss! (Bluff!)' },
    { id: 'buy', hz: '好的，我买！', py: 'Hǎo de, wǒ mǎi!', de: 'Okay, ich kaufe!' },
  ];
  stage.innerHTML = `<div class="kicker">💸 Feilsch-Duell</div><h2>Handle ${c.name} so weit runter wie möglich!</h2>
    <div class="haggle">
      <div class="h-item">${st.emoji}</div>
      <div class="h-mood" id="hmood"></div>
      <div class="line"><div class="avatar">${c.emoji}</div><div class="bubble" id="hbub"></div></div>
      <div class="h-price">Aktuelles Angebot: <b class="hz" id="hprice"></b> <small class="py-opt" id="hpy"></small></div>
    </div>
    <div class="options single" id="hopts"></div>`;
  const speakLine = (ln) => {
    $('#hbub').innerHTML = `<div class="who" style="color:${c.color}">${c.name}</div><div class="bhz">${hzHtml(ln.hz, ln.py)} <button class="play" data-act="say" data-arg="${esc(ln.hz)}">🔊</button></div><div class="bpy py-opt">${pyHtml(ln.py)}</div><details class="bde"><summary>🤔 Übersetzung</summary>${esc(ln.de)}</details>`;
    say(ln.hz, { who: st.who });
  };
  const draw = () => {
    const z = numToZh(price);
    $('#hprice').innerHTML = `${hzHtml(z + '块', pyNum(price) + ' kuài')}`;
    $('#hpy').textContent = `${pyNum(price)} kuài`;
    $('#hmood').textContent = 'Geduld: ' + ('😊'.repeat(Math.max(0, patience)) + '😤'.repeat(Math.max(0, 4 - patience)));
    const acts = final ? ACTIONS.filter((a) => a.id === 'buy' || a.id === 'walk') : ACTIONS;
    $('#hopts').innerHTML = acts.map((a, i) => `<button class="opt" data-id="${a.id}"><span class="key">${i + 1}</span><span class="ohz" style="font-size:1.4rem">${hzHtml(a.hz, a.py)}</span><span class="opy py-opt">${pyHtml(a.py)}</span><span class="ode" style="display:block">${esc(a.de)}</span></button>`).join('');
    $$('#hopts .opt').forEach((b) => b.onclick = () => act(b.dataset.id));
  };
  const offer = (pre) => {
    const z = numToZh(price);
    speakLine({ hz: `${pre.hz}${z}块！`, py: `${pre.py} ${pyNum(price)} kuài!`, de: `${pre.de} ${price} Kuai!` });
  };
  const finish = (how) => {
    if (done) return; done = true;
    $$('#hopts .opt').forEach((b) => (b.disabled = true));
    const saved = st.start - price;
    const bonus = Math.max(1, Math.round(saved / 2));
    S.coins += bonus; save();
    const great = price <= st.floor + 4, good = price <= st.start * 0.75;
    $('#hprice').insertAdjacentHTML('afterend', ` <span class="chip">= ${price} Kuai</span>`);
    grade(true, {
      sol: `${st.emoji} für ${numToZh(price)}块 (${price} Kuai) – ${saved} Kuai gespart, +${bonus} 🪙`,
      explain: how + ' ' + (great ? `Profi-Händler! ${c.name} ist beeindruckt. 🏆` : good ? 'Gut gehandelt! 👍' : 'Naja … der Verkäufer freut sich über dich. 😅'),
      xp: great ? 25 : good ? 18 : 10,
    });
  };
  const act = (id) => {
    SFX.tap();
    if (id === 'buy') { speakLine({ hz: '好！谢谢！', py: 'Hǎo! Xiè xie!', de: 'Gut! Danke!' }); return finish('Deal!'); }
    if (id === 'walk') {
      if (!final && price > st.floor + 3) {
        price = Math.max(st.floor, price - 6 - Math.floor(Math.random() * 5)); final = true; patience = 0;
        offer({ hz: '回来！回来！', py: 'Huí lái! Huí lái!', de: 'Komm zurück! Komm zurück!' });
        return draw();
      }
      speakLine({ hz: '好，再见！', py: 'Hǎo, zài jiàn!', de: 'Gut, dann tschüss!' });
      return setTimeout(() => finish('Sie hat dich ziehen lassen – du kehrst kleinlaut zurück und kaufst doch.'), 1200);
    }
    const drop = id === 'tai' ? 5 + Math.floor(Math.random() * 5) : 2 + Math.floor(Math.random() * 4);
    patience -= id === 'tai' ? 2 : 1;
    if (patience < 0) {
      price = Math.min(st.start, price + 3); final = true; patience = 0;
      speakLine({ hz: `不卖了！……${numToZh(price)}块！`, py: `Bú mài le! …… ${pyNum(price)} kuài!`, de: `Ich verkauf nicht mehr! … (Na gut:) ${price} Kuai!` });
      return draw();
    }
    price = Math.max(st.floor, price - drop);
    if (price === st.floor || patience === 0) {
      final = true;
      speakLine({ hz: `${numToZh(price)}块，最低了！`, py: `${pyNum(price)} kuài, zuì dī le!`, de: `${price} Kuai, das ist das Minimum!` });
    } else offer(pick(R_LINES.slice(0, id === 'tai' ? 2 : 3)));
    draw();
  };
  speakLine({ hz: `${st.item}！${numToZh(price)}块！`, py: `${st.itemPy || pyForText(st.item)}! ${pyNum(price)} kuài!`, de: `${st.itemDe || W[st.item]?.de || st.item}! ${price} Kuai!` });
  draw();
};

// =====================================================================
//  Zeichen-Album
// =====================================================================
// =====================================================================
//  Reiseladen 小卖部 – Souvenirs & Bonus-Stationen
// =====================================================================
// S.coins = insgesamt verdiente Münzen (wächst nur), S.owned = gekaufte IDs.
// Kontostand = verdient − Preise des Gekauften → bleibt beim Zusammenführen zweier Geräte stimmig.
const SHOP_PRICE = Object.fromEntries([...SOUVENIRS, ...BONUS].map((x) => [x.id, x.price]));
const owns = (id) => (S.owned || []).includes(id);
const coinsLeft = () => Math.max(0, S.coins - (S.owned || []).reduce((sum, id) => sum + (SHOP_PRICE[id] || 0), 0));
const pyOfNum = (n) => pyForText(numToZh(n));
const souvOpen = (s) => ['open', 'done'].includes(chapterState(s.ch));
const bonusOpen = (b) => !!S.done[b.req];
const reqChapter = (b) => LESSONS.find((l) => l.id === b.req)?.chapter;
const SHOP_HELLO = { hz: '欢迎光临！你要买什么？', py: 'Huān yíng guāng lín! Nǐ yào mǎi shén me?', de: 'Herzlich willkommen! Was darf’s sein?' };

function shopBanner() {
  const left = coinsLeft();
  const n = SOUVENIRS.filter((s) => owns(s.id)).length;
  const canBuy = [...SOUVENIRS.filter(souvOpen), ...BONUS.filter(bonusOpen)].some((x) => !owns(x.id) && x.price <= left);
  return `<button class="shop-banner" data-act="shop">
    <span class="em">🛍️</span>
    <span class="txt"><b>Reiseladen <span class="hz">小卖部</span></b>
      <small>${canBuy ? '✨ Du kannst dir etwas leisten!' : `Souvenirs & Bonus-Stationen · ${n}/${SOUVENIRS.length} in der Vitrine`}</small></span>
    <span class="chip">🪙 ${left}</span>
  </button>`;
}
function shopLine(line) {
  const q = CAST.qian;
  return `<div class="line"><div class="avatar">${q.emoji}</div>
    <div class="bubble" style="text-align:left"><div class="who" style="color:${q.color}">${q.name} · <span class="hz">${q.hz}</span></div>
      <div class="bhz">${hzHtml(line.hz, line.py)} <button class="play" data-act="say" data-arg="${esc(line.hz)}">🔊</button></div>
      <div class="bpy py-opt">${pyHtml(line.py)}</div><div class="bde">${esc(line.de)}</div></div></div>`;
}
function renderShop() {
  current = 'shop';
  const left = coinsLeft();
  const nOwned = SOUVENIRS.filter((s) => owns(s.id)).length;
  const openChs = CHAPTERS.filter((ch) => SOUVENIRS.some((s) => s.ch === ch.id && souvOpen(s)));
  const lockedSouv = SOUVENIRS.filter((s) => !souvOpen(s) && !owns(s.id));
  app.innerHTML = `${topbar()}
    <div class="shop-title"><h2>🛍️ Reiseladen <span class="hz">小卖部</span></h2>
      <div class="purse"><b>🪙 ${left}</b><small>Münzen</small></div></div>
    <div class="hero-card shop-head">${shopLine(SHOP_HELLO)}</div>
    <p class="shop-note">Komisch: Egal in welcher Stadt du bist – Qián Lǎobǎn ist schon da. (钱 qián heißt „Geld“ – und ist ein echter Familienname.)<br>
      Münzen gibt’s für jede Station (5 pro ⭐, auch beim Nochmal-Spielen), +88 für jeden Boss, +5 fürs Wiederholen und fürs geschickte Feilschen.</p>

    <div class="section-title">🧧 Bonus-Stationen <small>· Extra-Abenteuer mit neuen Wörtern</small></div>
    ${BONUS.map((b) => {
      const open = bonusOpen(b), have = owns(b.id), stars = S.done[b.id] || 0;
      const act = have
        ? `<button class="btn jade small" data-act="lesson" data-arg="${b.id}">▶ ${stars ? 'Nochmal' : 'Spielen'}</button>`
        : !open ? `<span class="chip">🔒 nach Kapitel ${reqChapter(b)}</span>`
        : `<button class="btn gold small" data-act="buyBonus" data-arg="${b.id}">${b.price} 🪙</button>${left < b.price ? `<small>noch ${b.price - left} 🪙</small>` : ''}`;
      return `<div class="bonus-card ${have ? 'owned' : open ? '' : 'locked'}">
        <div class="em">${b.emoji}</div>
        <div class="info"><b>${esc(b.title)}</b>${stars ? ` <span class="bstars">${'⭐'.repeat(stars)}</span>` : ''}
          <p>${esc(b.teaser)}</p>
          <div class="bw"><span class="hz">${b.words.slice(0, 4).map((h) => hzHtml(h, W[h].py)).join(' · ')}</span> <small>+${b.words.length - 4} weitere</small></div></div>
        <div class="act">${act}</div>
      </div>`;
    }).join('')}

    <div class="section-title">🏺 Deine Vitrine <small>· ${nOwned}/${SOUVENIRS.length} Souvenirs</small></div>
    <div class="vitrine">${SOUVENIRS.map((s) => owns(s.id)
      ? `<button class="slot full" data-act="souv" data-arg="${s.id}" title="${esc(s.de)}">${s.emoji}</button>`
      : '<div class="slot"></div>').join('')}</div>

    <div class="section-title">🏮 Souvenirs <small>· tippe eins an</small></div>
    ${openChs.map((ch) => `<div class="souv-ch">${ch.emoji} Kapitel ${ch.id} · <span class="hz">${ch.hz}</span></div>
      <div class="souv-grid">${SOUVENIRS.filter((s) => s.ch === ch.id).map((s) => {
        const have = owns(s.id);
        return `<button class="souv ${have ? 'owned' : s.price <= left ? 'afford' : ''}" data-act="souv" data-arg="${s.id}">
          <span class="em">${s.emoji}</span><span class="hz">${hzHtml(s.hz, s.py)}</span>
          <small>${have ? '✓ Vitrine' : `${s.price} 🪙`}</small></button>`;
      }).join('')}</div>`).join('')}
    ${lockedSouv.length ? `<p class="shop-note" style="text-align:center">🔒 ${lockedSouv.length} weitere Souvenirs warten in den nächsten Kapiteln.</p>` : ''}`;
  setCta([{ label: '← Zur Karte', cls: 'ghost', onClick: () => go('home') }]);
}
function openSouvenir(id, justBought = false) {
  const s = SOUVENIRS.find((x) => x.id === id);
  if (!s || (!souvOpen(s) && !owns(s.id))) return;
  $$('.modal-bg').forEach((e) => e.remove());
  const have = owns(s.id), left = coinsLeft();
  const offer = { hz: `这个${s.hz}，${numToZh(s.price)}块！`, py: `Zhè ge ${s.py}, ${pyOfNum(s.price)} kuài!`, de: `${s.de} – ${s.price} Kuai!` };
  const thanks = { hz: '谢谢！欢迎再来！', py: 'Xiè xie! Huān yíng zài lái!', de: 'Danke! Komm gern wieder!' };
  const line = have ? (justBought ? thanks : null) : offer;
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal souv-modal"><button class="close-x">✕</button>
    <div class="souv-em ${have ? 'owned' : ''}">${s.emoji}</div>
    <div class="hz souv-hz">${hzHtml(s.hz, s.py)}</div>
    <div class="py-big" style="font-size:1.3rem;font-weight:900">${pyHtml(s.py)}</div>
    ${deSoundHtml(s.py, '-')}
    <div style="font-weight:800;font-size:1.05rem;margin-bottom:4px">${esc(s.de)}</div>
    <div class="audio-row"><button class="icon-btn" data-act="say" data-arg="${esc(s.hz)}">🔊</button><button class="icon-btn" data-act="slow" data-arg="${esc(s.hz)}">🐢</button></div>
    <div class="hint" style="text-align:left">💡 ${esc(s.fact)}</div>
    ${line ? `<div class="souv-offer">${shopLine(line)}</div>` : ''}
    ${have ? '<div class="souv-owned">✓ Steht in deiner Vitrine</div>'
      : `<button class="btn gold wide" id="buyS" ${left < s.price ? 'disabled' : ''}>${left < s.price ? `Dir fehlen noch ${s.price - left} 🪙` : `Kaufen für ${s.price} 🪙`}</button>`}
  </div>`;
  document.body.appendChild(bg);
  const close = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); bg.remove(); };
  bg.onclick = (e) => { if (e.target === bg) close(); };
  bg.querySelector('.close-x').onclick = close;
  if (line) say(line.hz, { who: 'qian' }); else say(s.hz);
  const buy = bg.querySelector('#buyS');
  if (buy) buy.onclick = () => {
    if (owns(s.id) || coinsLeft() < s.price) return;
    S.owned.push(s.id); save();
    SFX.win(); confetti(80);
    renderShop();
    openSouvenir(s.id, true);
  };
}
function buyBonus(id) {
  const b = BONUS.find((x) => x.id === id);
  if (!b || owns(id) || !bonusOpen(b)) return;
  const left = coinsLeft(), enough = left >= b.price;
  $$('.modal-bg').forEach((e) => e.remove());
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal"><button class="close-x">✕</button>
    <div style="font-size:3rem">${b.emoji}</div>
    <h3 style="margin:4px 0 6px">${esc(b.title)}</h3>
    <p style="margin:0 0 12px;color:var(--ink-2)">${esc(b.teaser)}</p>
    <div class="bonus-words">${b.words.map((h) => `<span><b class="hz">${hzHtml(h, W[h].py)}</b><small>${esc(W[h].de)}</small></span>`).join('')}</div>
    <button class="btn gold wide" id="buyB" ${enough ? '' : 'disabled'}>${enough ? `Freischalten für ${b.price} 🪙` : `Dir fehlen noch ${b.price - left} 🪙`}</button>
    ${enough ? '' : '<p style="color:var(--ink-2);font-size:.85rem;margin:10px 0 0">Tipp: Wiederholen und alte Stationen nochmal spielen bringt auch Münzen.</p>'}
  </div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.onclick = (e) => { if (e.target === bg) close(); };
  bg.querySelector('.close-x').onclick = close;
  bg.querySelector('#buyB').onclick = () => {
    if (owns(id) || coinsLeft() < b.price) return;
    S.owned.push(id); save();
    SFX.win(); confetti(120);
    renderShop();
    bg.querySelector('.modal').innerHTML = `<div style="font-size:3rem">${b.emoji}</div><h3 style="margin:6px 0">Freigeschaltet! 🎉</h3>
      <p style="color:var(--ink-2)">„${esc(b.title)}“ wartet ab jetzt hier im Laden unter den Bonus-Stationen auf dich.</p>
      <div style="display:flex;gap:10px;margin-top:14px"><button class="btn ghost" id="bLater" style="flex:1">Später</button><button class="btn jade" id="bPlay" style="flex:1">▶ Jetzt spielen</button></div>`;
    bg.querySelector('#bLater').onclick = close;
    bg.querySelector('#bPlay').onclick = () => { close(); startLesson(id); };
  };
}

function renderAlbum() {
  const albumSeen = new Set();
  const have = learnedChars();
  const words = learnedWords();
  app.innerHTML = `${topbar()}
    <h2 style="margin:6px 0 4px">🀄 Zeichen-Album</h2>
    <p style="color:var(--ink-2);margin:0 0 16px">${have.size} von ${ALL_CHARS.length} Zeichen gesammelt. Tippe eins an für Strichfolge, Aussprache & Eselsbrücke.</p>
    ${CHAPTERS.filter((ch) => chapterLessons(ch.id).length).map((ch) => {
      const chars = [...new Set(chapterLessons(ch.id).flatMap((x) => x.L.words.flatMap((h) => [...h].filter(isHan))))].filter((c) => !albumSeen.has(c));
      chars.forEach((c) => albumSeen.add(c));
      return `<div class="section-title">${ch.emoji} Kapitel ${ch.id} · <span class="hz">${ch.hz}</span> <small>· ${chars.filter((c) => have.has(c)).length}/${chars.length}</small></div>
      <div class="album-grid">${chars.map((c) => {
      const inf = infoFor(c);
      return have.has(c)
        ? `<button class="acard" data-act="char" data-arg="${c}"><span class="hz t${toneOf(inf.py)}">${c}</span><small>${esc(inf.py)}</small></button>`
        : `<div class="acard locked" title="Noch nicht entdeckt"><span class="hz">？</span><small>???</small></div>`;
    }).join('')}</div>`; }).join('')}
    ${(() => {
      const chars = [...new Set(BONUS.flatMap((b) => b.words.flatMap((h) => [...h].filter(isHan))))].filter((c) => !albumSeen.has(c));
      if (!chars.length) return '';
      return `<div class="section-title">🧧 Bonus-Stationen <small>· ${chars.filter((c) => have.has(c)).length}/${chars.length} · freischalten im Reiseladen</small></div>
      <div class="album-grid">${chars.map((c) => {
        const inf = infoFor(c);
        return have.has(c)
          ? `<button class="acard" data-act="char" data-arg="${c}"><span class="hz t${toneOf(inf.py)}">${c}</span><small>${esc(inf.py)}</small></button>`
          : `<div class="acard locked" title="Noch nicht entdeckt"><span class="hz">？</span><small>???</small></div>`;
      }).join('')}</div>`;
    })()}
    <div class="section-title">📖 Wortschatz <small>· ${words.length} Wörter · Balken = Gedächtnis-Stärke</small></div>
    <div class="hero-card" style="padding:6px 14px">${words.length ? words.map((w) => {
      const b = S.words[w.hz].box;
      return `<div class="setting" style="padding:10px 0"><div><span class="hz" style="font-size:1.4rem;font-weight:700">${hzHtml(w.hz, w.py)}</span> <b>${pyHtml(w.py)}</b><p>${w.emoji} ${esc(w.de)}</p></div>
        <div style="display:flex;align-items:center;gap:10px"><span title="Stufe ${b}/6" style="letter-spacing:-2px;color:var(--jade)">${'▮'.repeat(b)}<span style="color:var(--line)">${'▮'.repeat(6 - b)}</span></span>
        <button class="icon-btn" style="width:40px;height:40px;font-size:1rem" data-act="say" data-arg="${w.hz}">🔊</button></div></div>`;
    }).join('') : '<p style="color:var(--ink-2)">Noch leer – auf ins Dorf! 🏡</p>'}</div>`;
  setCta([{ label: '← Zur Karte', cls: 'ghost', onClick: () => go('home') }]);
}
function openSoundHelp() {
  const rows = [
    ['ch', 'vor i/ü wie in „ich“, sonst wie in „ach“', '谢 xiè → chiä · 好 hǎo → chau'],
    ['sch (bei r)', 'weiches „sch“ wie das J in „Journal“ – KEIN deutsches R!', '人 rén → schen'],
    ['schr / tschr / dschr', 'Zungenspitze nach hinten biegen, kurzes summendes „r“', '是 shì → schr · 吃 chī → tschr'],
    ['ds', 'weiches „ts“ (wie in „Kids“)', '再 zài → dsai'],
    ['z', 'deutsches „z“ (ts) mit Luftstoß', '次 cì → ze'],
    ['dj / tsch', 'mit gespreizten Lippen wie beim Lächeln', '见 jiàn → djiän · 七 qī → tschi'],
    ['ö', 'kurz und locker, wie das e in „Gabe“', '德 dé → dö · 喝 hē → chö'],
    ['ej', 'wie in „hey“', '北 běi → bej'],
    ['p, t, k', 'mit kräftigem Luftstoß', '怕 pà → pa'],
    ['b, d, g', 'ohne Luftstoß – fast wie p, t, k', '八 bā → ba'],
  ];
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal" style="text-align:left"><button class="close-x">✕</button>
    <h3 style="margin:0 0 6px">🗣️ Aussprachehilfe</h3>
    <p style="margin:0 0 12px;color:var(--ink-2);font-size:.9rem">So ungefähr klingt es mit deutschen Buchstaben. Die <b>Töne</b> stehen hier nicht drin – auf die achtest du über Farbe und 🔊!</p>
    ${rows.map(([k, d, ex]) => `<div class="sh-row"><b>${k}</b><span>${d}<br><small class="hz">${ex}</small></span></div>`).join('')}</div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.onclick = (e) => { if (e.target === bg) close(); };
  bg.querySelector('.close-x').onclick = close;
}
function openCharModal(c) {
  const inf = infoFor(c);
  const inWords = WORDS.filter((w) => w.hz.includes(c) && w.hz !== c && S.words[w.hz]);
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal"><button class="close-x">✕</button>
    <div id="modalHw" style="display:inline-block;margin-top:6px"></div>
    <div class="py-big" style="font-size:1.6rem;font-weight:900">${pyHtml(inf.py)}</div>
    ${deSoundHtml(inf.py)}
    <div style="font-weight:800;font-size:1.15rem;margin-bottom:10px">${esc(inf.de)}</div>
    <div class="audio-row"><button class="icon-btn" data-act="say" data-arg="${c}">🔊</button><button class="icon-btn" data-act="slow" data-arg="${c}">🐢</button></div>
    ${inf.hint ? `<div class="hint">💡 ${esc(inf.hint)}</div>` : ''}
    ${inWords.length ? `<div style="margin-top:12px;font-weight:800">Steckt in:</div><div class="parts">${inWords.map((w) => `<button class="part" data-act="say" data-arg="${w.hz}" style="border:0"><span class="hz">${hzHtml(w.hz, w.py)}</span>${esc(w.de)}</button>`).join('')}</div>` : ''}
  </div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.onclick = (e) => { if (e.target === bg) close(); };
  bg.querySelector('.close-x').onclick = close;
  say(c);
  if (window.HanziWriter) {
    HanziWriter.create('modalHw', c, { ...HW_DATA, width: 180, height: 180, padding: 8, strokeColor: getTone(inf.py), delayBetweenStrokes: 250, delayBetweenLoops: 1500 }).loopCharacterAnimation();
  } else {
    $('#modalHw').innerHTML = `<div class="hz" style="font-size:7rem">${c}</div>`;
  }
}

// =====================================================================
//  Audio-Spaziergang (nur hören)
// =====================================================================
function renderWalk() {
  const list = learnedWords();
  app.innerHTML = `${topbar()}
    <h2 style="margin:6px 0 4px">🎧 Audio-Spaziergang</h2>
    <p style="color:var(--ink-2);margin:0 0 10px">Handy in die Tasche, Kopfhörer rein, losgehen. Die App spricht – du sprichst nach. Perfekt für unterwegs.</p>
    ${list.length ? `<div class="hero-card walk-card">
      <div class="phase" id="phase">Bereit? ▶️ drücken</div>
      <div class="hz-big" id="whz">🎧</div>
      <div class="py-big" id="wpy" style="font-size:1.5rem;font-weight:900;min-height:32px"></div>
      <div id="wde" style="font-weight:800;min-height:26px;color:var(--ink-2)"></div>
      <div class="walk-controls">
        <button class="icon-btn" id="wprev">⏮</button>
        <button class="icon-btn big" id="wplay">▶️</button>
        <button class="icon-btn" id="wnext">⏭</button>
      </div>
      <div class="walk-opts">
        <div class="seg" id="wmode">
          <button data-m="zh" class="${walk.mode === 'zh' ? 'on' : ''}">中 → DE</button>
          <button data-m="de" class="${walk.mode === 'de' ? 'on' : ''}">DE → 中</button>
          <button data-m="hide" class="${walk.mode === 'hide' ? 'on' : ''}">🙈 Nur Ton</button>
        </div>
      </div>
      <p style="color:var(--ink-2);font-size:.85rem;margin-top:14px">${list.length} Wörter in der Playlist · zufällig gemischt</p>
    </div>` : '<div class="hero-card">Du hast noch keine Wörter gelernt. Starte erst die erste Station im Dorf! 🏡</div>'}`;
  setCta([{ label: '← Zur Karte', cls: 'ghost', onClick: () => go('home') }]);
  if (!list.length) return;
  const order = shuffle(list);
  walk.i = 0;
  const show = (w, revealZh, revealDe) => {
    const hide = walk.mode === 'hide';
    $('#whz').innerHTML = revealZh && !hide ? hzHtml(w.hz, w.py) : '❓';
    $('#wpy').innerHTML = revealZh && !hide ? pyHtml(w.py) : '';
    $('#wde').textContent = revealDe && !hide ? `${w.emoji} ${w.de}` : '';
  };
  const phase = (t) => { const p = $('#phase'); if (p) p.textContent = t; };
  async function loop(token) {
    while (walk.playing && token === walk.token) {
      const w = order[walk.i % order.length];
      const alive = () => walk.playing && token === walk.token;
      const de = w.de.replace(/\(.*?\)/g, '').trim();
      if (walk.mode === 'de') {
        show(w, false, true); phase('🇩🇪 Wie heißt das auf Chinesisch?');
        await say(de, { lang: 'de-DE', rate: 1 }); if (!alive()) return;
        await wait(3000); if (!alive()) return;
        show(w, true, true); phase('🇨🇳 Auflösung!');
        await say(w.hz); if (!alive()) return;
        await wait(900); phase('🗣️ Sprich nach!');
        await wait(2200); if (!alive()) return;
      } else {
        show(w, true, false); phase('👂 Hör zu …');
        await say(w.hz); if (!alive()) return;
        await wait(900); phase('🐢 Langsam …');
        await say(w.hz, { rate: 0.5 }); if (!alive()) return;
        phase('🗣️ Sprich nach! – Was heißt das?');
        await wait(2600); if (!alive()) return;
        show(w, true, true); phase('🇩🇪 Bedeutung');
        await say(de, { lang: 'de-DE', rate: 1 }); if (!alive()) return;
        await wait(1500);
      }
      if (alive()) walk.i++;
    }
  }
  const setPlaying = (p) => {
    walk.playing = p; walk.token++;
    $('#wplay').textContent = p ? '⏸' : '▶️';
    if (p) loop(walk.token); else { speechSynthesis.cancel(); phase('Pausiert'); }
  };
  $('#wplay').onclick = () => setPlaying(!walk.playing);
  $('#wnext').onclick = () => { walk.i++; setPlaying(true); };
  $('#wprev').onclick = () => { walk.i = Math.max(0, walk.i - 1); setPlaying(true); };
  $$('#wmode button').forEach((b) => b.onclick = () => { walk.mode = b.dataset.m; $$('#wmode button').forEach((x) => x.classList.toggle('on', x === b)); if (walk.playing) setPlaying(true); });
}

// =====================================================================
//  Einstellungen
// =====================================================================
// =====================================================================
//  Fortschritt übertragen (Mac ↔ iPhone) per Link – wird zusammengeführt
// =====================================================================
const ONLINE_URL = 'https://hagenbdroyd.github.io/chinareise/';
const toB64u = (bytes) => { let bin = ''; for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const fromB64u = (str) => { const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(bin, (c) => c.charCodeAt(0)); };
async function packProgress() {
  const data = {
    v: 1, xp: S.xp, coins: S.coins, streak: S.streak, lastDay: S.lastDay, todayDay: S.todayDay, todayXp: S.todayXp, done: S.done, o: S.owned,
    w: Object.entries(S.words).map(([h, x]) => [h, x.box, Math.round(x.due / 60000), x.ok, x.bad]),
  };
  const raw = new TextEncoder().encode(JSON.stringify(data));
  if (window.CompressionStream) {
    const gz = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    return 'g' + toB64u(gz);
  }
  return 'j' + toB64u(raw);
}
async function unpackProgress(code) {
  const bytes = fromB64u(code.slice(1));
  let raw = bytes;
  if (code[0] === 'g') raw = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const d = JSON.parse(new TextDecoder().decode(raw));
  if (d.v !== 1) throw new Error('Unbekanntes Format');
  return d;
}
function mergeProgress(d) {
  let newDone = 0, newWords = 0;
  for (const [id, stars] of Object.entries(d.done || {})) { if (!S.done[id]) newDone++; S.done[id] = Math.max(S.done[id] || 0, stars); }
  for (const [h, box, dueMin, ok, bad] of d.w || []) {
    const mine = S.words[h], theirs = { box, due: dueMin * 60000, ok, bad };
    if (!mine) { S.words[h] = theirs; newWords++; }
    else if (box > mine.box || (box === mine.box && ok + bad > mine.ok + mine.bad)) S.words[h] = theirs;
  }
  S.xp = Math.max(S.xp, d.xp || 0);
  S.coins = Math.max(S.coins, d.coins || 0); // S.coins = insgesamt verdient; ausgegeben wird über S.owned
  S.owned = [...new Set([...(S.owned || []), ...(d.o || [])])];
  if ((d.lastDay || '') > (S.lastDay || '')) { S.lastDay = d.lastDay; S.streak = d.streak; }
  else if (d.lastDay === S.lastDay) S.streak = Math.max(S.streak, d.streak || 0);
  if ((d.todayDay || '') > (S.todayDay || '')) { S.todayDay = d.todayDay; S.todayXp = d.todayXp; }
  else if (d.todayDay === S.todayDay) S.todayXp = Math.max(S.todayXp, d.todayXp || 0);
  save();
  return { newDone, newWords };
}
function progressLinkBase() { return location.protocol === 'https:' ? location.origin + location.pathname : ONLINE_URL; }
async function importFromCode(text) {
  const m = String(text).trim().match(/sync=([gj][A-Za-z0-9_-]+)/) || String(text).trim().match(/^([gj][A-Za-z0-9_-]{20,})$/);
  if (!m) { alert('Das sieht nicht nach einem Fortschritt-Link aus.'); return; }
  let d;
  try { d = await unpackProgress(m[1]); } catch { alert('Der Link ist leider beschädigt oder unvollständig.'); return; }
  const stations = Object.keys(d.done || {}).length;
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal"><div style="font-size:2.6rem">📲</div><h3 style="margin:6px 0">Fortschritt übernehmen?</h3>
    <p>Im Link: <b>${stations}</b> geschaffte Station${stations === 1 ? '' : 'en'}, <b>${(d.w || []).length}</b> Wort${(d.w || []).length === 1 ? '' : 'e'}, <b>${d.xp || 0}</b> XP.</p>
    <p style="color:var(--ink-2);font-size:.9rem">Wird mit deinem Stand auf diesem Gerät <b>zusammengeführt</b> – es geht nichts verloren.</p>
    <div style="display:flex;gap:10px;margin-top:14px"><button class="btn ghost" id="impNo" style="flex:1">Abbrechen</button><button class="btn jade" id="impYes" style="flex:1">Übernehmen</button></div></div>`;
  document.body.appendChild(bg);
  bg.querySelector('#impNo').onclick = () => bg.remove();
  bg.querySelector('#impYes').onclick = () => {
    const r = mergeProgress(d);
    bg.remove(); SFX.win(); confetti(90);
    alert(`Übernommen! ${r.newDone} neue Station${r.newDone === 1 ? '' : 'en'} und ${r.newWords} neue${r.newWords === 1 ? 's Wort' : ' Wörter'} dazugekommen.`);
    homeChapter = null; go('home');
  };
}
async function shareProgress() {
  const url = `${progressLinkBase()}#sync=${await packProgress()}`;
  const box = $('#syncOut');
  if (box) { box.value = url; box.parentElement.style.display = 'block'; }
  if (navigator.share) {
    try { await navigator.share({ title: 'Chinareise – mein Fortschritt', text: 'Öffne den Link auf deinem anderen Gerät:', url }); return; } catch {}
  }
  try { await navigator.clipboard.writeText(url); alert('Link kopiert! Schick ihn dir z. B. per iMessage oder Notiz und öffne ihn auf dem anderen Gerät.'); } catch {}
}

function renderSettings() {
  const sw = (key, title, desc) => `<div class="setting"><div><b>${title}</b><p>${desc}</p></div>
    <button class="switch ${S.settings[key] ? 'on' : ''}" data-key="${key}"></button></div>`;
  app.innerHTML = `${topbar()}
    <h2 style="margin:6px 0 10px">⚙️ Einstellungen</h2>
    ${voiceWarning()}
    <div class="hero-card" style="padding:4px 18px">
      ${sw('pinyin', 'Pinyin-Hilfe', 'Lautschrift bei Übungen anzeigen. Für Profis: aus!')}
      ${sw('deSound', 'Aussprachehilfe (deutsch)', 'Zeigt bei neuen Wörtern und beim Sprechen, wie es ungefähr klingt – z. B. 再见 → „dsai-djiän“')}
      ${sw('toneColors', 'Ton-Farben', 'Zeichen & Pinyin nach Ton einfärben (1 rot · 2 grün · 3 blau · 4 lila)')}
      ${sw('sfx', 'Soundeffekte', 'Pling bei richtig, Gong beim Boss …')}
      ${sw('charVoices', 'Figuren-Stimmen', 'Jede Figur spricht mit eigener Apple-Stimme (Oma = „Grandma“, Kapitän = „Grandpa“ …), falls auf dem Gerät vorhanden. Aus = alle sprechen mit Tingting.')}
      <div class="setting"><div><b>Sprechtempo</b><p>Wie schnell die chinesische Stimme spricht</p></div>
        <div class="seg" id="rate">${[[0.6, '🐢'], [0.8, 'Normal'], [1, '🐇']].map(([r, l]) => `<button data-r="${r}" class="${S.settings.rate === r ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <div class="setting"><div><b>Stimme testen</b><p>${zhVoice ? `Aktiv: ${esc(zhVoice.name)} · ${zhVoice.localService ? '✈️ funktioniert offline' : '🌐 braucht Internet – installiere „Tingting“ für offline'}` : 'Standardstimme des Browsers'}</p></div>
        <button class="btn small jade" data-act="say" data-arg="你好！欢迎来到中国！">🔊 你好！</button></div>
      <div class="setting" style="border:0"><div><b>Fortschritt zurücksetzen</b><p>Löscht XP, Sterne und alle gelernten Wörter</p></div>
        <button class="btn small" id="reset">Zurücksetzen</button></div>
    </div>
    <h3 style="margin:22px 0 8px">📲 Fortschritt übertragen</h3>
    <div class="hero-card">
      <p style="margin:0 0 12px;color:var(--ink-2);font-size:.92rem">Spielstand auf ein anderes Gerät bringen (z. B. Mac → iPhone). Er wird dort mit dem vorhandenen Stand <b>zusammengeführt</b> – nichts geht verloren. Der Link enthält nur deinen Lernstand, keine persönlichen Daten.</p>
      <button class="btn jade wide" id="syncShare">🔗 Link erzeugen & teilen</button>
      <div style="display:none;margin-top:10px"><textarea id="syncOut" class="sync-box" readonly rows="3"></textarea>
        <button class="btn ghost small" id="syncCopy" style="margin-top:6px">📋 Kopieren</button></div>
      <div style="margin-top:16px;font-weight:800">Link von einem anderen Gerät einfügen:</div>
      <textarea id="syncIn" class="sync-box" rows="2" placeholder="https://hagenbdroyd.github.io/chinareise/#sync=…"></textarea>
      <button class="btn ghost small" id="syncImport" style="margin-top:6px">📥 Übernehmen</button>
    </div>
    <p style="color:var(--ink-2);font-size:.85rem;text-align:center">${navigator.onLine ? '🌐 Online' : '✈️ Offline'} · Spracherkennung: ${SR ? (navigator.onLine ? '✅ verfügbar' : '✈️ offline → Selbstbewertung') : '❌ nicht verfügbar (Chrome empfohlen)'} · Strichdaten: ${Object.keys(window.HANZI_DATA || {}).length} Zeichen lokal · Fortschritt wird lokal gespeichert.</p>`;
  $$('.switch').forEach((b) => b.onclick = () => { S.settings[b.dataset.key] = !S.settings[b.dataset.key]; b.classList.toggle('on'); applySettingsClasses(); save(); });
  $$('#rate button').forEach((b) => b.onclick = () => { S.settings.rate = +b.dataset.r; save(); $$('#rate button').forEach((x) => x.classList.toggle('on', x === b)); say('你好', {}); });
  $('#reset').onclick = () => { if (confirm('Wirklich ALLES zurücksetzen?')) { S = defaultState(); save(); applySettingsClasses(); go('home'); } };
  $('#syncShare').onclick = () => shareProgress();
  $('#syncCopy').onclick = async () => { const t = $('#syncOut'); t.select(); try { await navigator.clipboard.writeText(t.value); } catch { document.execCommand('copy'); } SFX.ok(); };
  $('#syncImport').onclick = () => importFromCode($('#syncIn').value);
  setCta([{ label: '← Zur Karte', cls: 'ghost', onClick: () => go('home') }]);
}

// =====================================================================
applySettingsClasses();
renderHome();
if (location.hash.startsWith('#sync=')) {
  const code = location.hash.slice(1);
  history.replaceState(null, '', location.pathname + location.search);
  setTimeout(() => importFromCode(code), 400);
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
