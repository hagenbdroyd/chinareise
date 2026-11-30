// =====================================================================
//  Kapitel 3 · 桂林 Guìlín – Zug, Handy, Hotel, Wetter, Li-Fluss
// =====================================================================

CHAPTERS[2].playable = true;
CHAPTERS[2].theme = { deco: ['🏔️', '🚄', '🌧️', '⛵', '📱', '🏨', '🌁', '🍜'], bg: 'rgba(28,126,214,.10)' };

Object.assign(CAST, {
  jie:   { name: 'Ā Jié',          hz: '阿杰',   emoji: '👨‍🎓', color: '#0c8599', pitch: 0.95 },
  zug:   { name: 'Zugbegleiterin', hz: '乘务员', emoji: '💁‍♀️', color: '#c2255c', pitch: 1.2 },
  front: { name: 'Rezeption',      hz: '前台',   emoji: '👩‍💼', color: '#7048e8', pitch: 1.15 },
  boot:  { name: 'Kapitän Huang',  hz: '黄船长', emoji: '🧔', color: '#5c940d', pitch: 0.7 },
  arzt:  { name: 'Dr. Zhou',       hz: '周医生', emoji: '👩‍⚕️', color: '#1098ad', pitch: 1.05 },
});

WORDS.push(
  // ---------- 3.1 Zug
  { hz: '坐', py: 'zuò', de: 'sitzen / fahren mit', emoji: '💺',
    hint: 'Zwei Menschen (人人) sitzen auf der Erde (土). Auch für Verkehrsmittel: 坐高铁 = mit dem Schnellzug fahren.' },
  { hz: '票', py: 'piào', de: 'Ticket / Fahrkarte', emoji: '🎫', hint: 'Unten 示 – etwas „zeigen“. Ein Ticket zeigt man vor!' },
  { hz: '高铁', py: 'gāo tiě', de: 'Hochgeschwindigkeitszug', emoji: '🚄',
    hint: '高 = hoch, 铁 = Eisen (钅Metall). China hat das größte Schnellzugnetz der Welt – über 45.000 km!' },
  { hz: '座位', py: 'zuò wèi', de: 'Sitzplatz', emoji: '🪑', hint: '座 = 坐 (sitzen) unter einem Dach. 位 = 亻 + 立 (stehen) – ein Platz für einen Menschen.' },
  { hz: '到', py: 'dào', de: 'ankommen / bis', emoji: '🏁', hint: '我到了！ = Ich bin angekommen! Hört man in jedem Bahnhof 100-mal am Tag.' },
  { hz: '上车', py: 'shàng chē', de: 'einsteigen', emoji: '⬆️', hint: '上 = hoch/auf. Zeichen-Bild: ein Strich ÜBER der Linie. 上车 = „auf den Wagen“.' },
  { hz: '下车', py: 'xià chē', de: 'aussteigen', emoji: '⬇️', hint: '下 = runter/unter: ein Strich UNTER der Linie. Gegenteil von 上 – perfekte Bildzeichen!' },
  { hz: '对不起', py: 'duì bu qǐ', de: 'Entschuldigung (Tut mir leid)', emoji: '🙇',
    hint: 'Für echte Entschuldigungen. Für „Entschuldigung, darf ich fragen“ nimmst du 请问 – das ist ein großer Unterschied!' },

  // ---------- 3.2 Handy
  { hz: '手', py: 'shǒu', de: 'Hand', emoji: '✋', hint: 'Eine Hand mit fünf Fingern – oben die Finger, unten der Arm.' },
  { hz: '手机', py: 'shǒu jī', de: 'Handy', emoji: '📱', hint: '手 Hand + 机 Maschine = „Hand-Maschine“. Klingt fast wie das deutsche Wort Handy – nur logischer!' },
  { hz: '微信', py: 'Wēi xìn', de: 'WeChat', emoji: '💬',
    hint: '微 = winzig, 信 = Nachricht (亻+言: ein Mensch steht zu seinem Wort). In China läuft ALLES über WeChat: Chat, Bezahlen, Taxi, Arzttermin.' },
  { hz: '扫码', py: 'sǎo mǎ', de: 'QR-Code scannen', emoji: '🔳', hint: '扫 = fegen/scannen (扌Hand), 码 = Code. Bettler, Tempel, Straßenstände – alle haben einen QR-Code.' },
  { hz: '付钱', py: 'fù qián', de: 'bezahlen', emoji: '💳', hint: '付 = eine Hand (寸) reicht einem Menschen (亻) etwas. 钱 kennst du schon!' },
  { hz: '电话', py: 'diàn huà', de: 'Telefon', emoji: '☎️', hint: '电 = Elektrizität (ein Blitz aus der Wolke!), 话 = Rede. „Elektro-Rede“ = Telefon. 打电话 = anrufen.' },
  { hz: '号码', py: 'hào mǎ', de: '(Telefon-)Nummer', emoji: '🔢',
    hint: 'PROFI-TIPP: In Telefonnummern sagt man für die 1 nicht yī, sondern „yāo“ – damit man sie nicht mit 七 qī verwechselt!' },
  { hz: '零', py: 'líng', de: 'null', emoji: '0️⃣', hint: 'Oben 雨 (Regen). Ursprünglich „letzte Regentropfen“ – fast nichts mehr = NULL. Alltags-Abkürzung: 〇' },

  // ---------- 3.3 Hotel
  { hz: '酒店', py: 'jiǔ diàn', de: 'Hotel', emoji: '🏨', hint: 'Wörtlich „Wein-Laden“ (酒 Alkohol + 店 Laden)! Trotzdem heißt es Hotel. Hostel = 青年旅舍.' },
  { hz: '房间', py: 'fáng jiān', de: 'Zimmer', emoji: '🛏️', hint: '房 = Haus/Raum (户 Tür oben), 间 = ein Raum zwischen (门 Tür + 日 Sonne – Sonne scheint durch den Türspalt).' },
  { hz: '住', py: 'zhù', de: 'wohnen / übernachten', emoji: '🏠', hint: '亻 Mensch + 主 Herr. Der Mensch ist Herr in seinem Haus = WOHNEN. 我住在… = Ich wohne in …' },
  { hz: '护照', py: 'hù zhào', de: 'Reisepass', emoji: '🛂', hint: '护 = schützen, 照 = Foto. Ein „Schutz-Foto“! In China brauchst du ihn auch fürs Hotel und für jedes Zugticket.' },
  { hz: '晚上', py: 'wǎn shang', de: 'Abend', emoji: '🌆', hint: '晚 = spät (日 Sonne links – sie geht schon unter). 晚上好！ kennst du von der Startseite!' },
  { hz: '楼', py: 'lóu', de: 'Stockwerk / Gebäude', emoji: '🏢', hint: '木 links: Früher baute man Gebäude aus Holz. 八楼 = 8. Stock. Gute Zimmer-Etage – wegen der Glückszahl!' },
  { hz: '密码', py: 'mì mǎ', de: 'Passwort', emoji: '🔑', hint: '密 = geheim, 码 = Code. WiFi密码是什么？ – die wichtigste Frage in jedem Hotel.' },
  { hz: '请', py: 'qǐng', de: 'bitte / einladen', emoji: '🙏', hint: '讠(Worte) + 青 (Klang „qing“). 请坐 = Bitte setz dich. 我请你 = Ich lade dich ein (ich zahle!).' },

  // ---------- 3.4 Wetter
  { hz: '天气', py: 'tiān qì', de: 'Wetter', emoji: '🌤️', hint: '天 Himmel + 气 Luft/Dampf (sieht aus wie aufsteigender Dampf). Himmels-Luft = Wetter.' },
  { hz: '怎么样', py: 'zěn me yàng', de: 'wie (ist es)?', emoji: '🤔', hint: 'Superpraktisch: 天气怎么样？ = Wie ist das Wetter? 你怎么样？ = Wie geht’s dir?' },
  { hz: '热', py: 'rè', de: 'heiß / warm', emoji: '🥵', hint: 'Unten 灬 = Feuer! Darüber jemand, der etwas übers Feuer hält. Guilin im Sommer: 35 Grad und 90 % Luftfeuchtigkeit.' },
  { hz: '冷', py: 'lěng', de: 'kalt', emoji: '🥶', hint: 'Links 冫= Eis (zwei Eiszapfen). Alles mit 冫 ist kalt: 冰 = Eis, 冬 = Winter.' },
  { hz: '雨', py: 'yǔ', de: 'Regen', emoji: '🌧️', hint: 'Ein perfektes Bild: oben der Himmel, darunter eine Wolke, und die vier Punkte sind Regentropfen!' },
  { hz: '下雨', py: 'xià yǔ', de: 'regnen', emoji: '☔', hint: '„Herunter-Regen“: Der Regen kommt runter (下). 下雪 = schneien.' },
  { hz: '度', py: 'dù', de: 'Grad', emoji: '🌡️', hint: '三十度 = 30 Grad. Chinesen denken in Celsius – wie wir!' },
  { hz: '太阳', py: 'tài yáng', de: 'Sonne', emoji: '☀️', hint: '太 = sehr, 阳 = Yang (das helle, warme Prinzip, wie in Yin & Yang). Die Sonne ist „das große Yang“.' },

  // ---------- 3.5 Li-Fluss
  { hz: '船', py: 'chuán', de: 'Boot / Schiff', emoji: '⛵', hint: 'Links 舟 = Boot (das älteste Bild: ein Kahn mit Ruder). 坐船 = mit dem Boot fahren.' },
  { hz: '河', py: 'hé', de: 'Fluss', emoji: '🏞️', hint: '氵(Wasser, drei Tropfen) + 可 (Klang). Der Li-Fluss heißt 漓江 – große Flüsse heißen 江.' },
  { hz: '看', py: 'kàn', de: 'sehen / schauen', emoji: '👀', hint: 'Eine HAND (手, oben) über dem AUGE (目) – wie wenn man in die Ferne schaut! 你看！ = Schau mal!' },
  { hz: '漂亮', py: 'piào liang', de: 'schön / hübsch', emoji: '✨', hint: 'Für Landschaften, Kleidung, Menschen. 太漂亮了！ – der Satz, den du am Li-Fluss 50-mal sagst.' },
  { hz: '喜欢', py: 'xǐ huan', de: 'mögen', emoji: '❤️', hint: '喜 = Freude (Trommel + Mund – man singt!). 我喜欢… = Ich mag … Auch für Menschen: 我喜欢你 = Ich mag dich.' },
  { hz: '非常', py: 'fēi cháng', de: 'außerordentlich / sehr', emoji: '🔝', hint: 'Stärker als 很: 很好 = sehr gut, 非常好 = außerordentlich gut.' },
  { hz: '拍照', py: 'pāi zhào', de: 'fotografieren', emoji: '📸', hint: '拍 = klatschen/knipsen (扌Hand), 照 = Foto (wie in 护照!). 可以拍照吗？ = Darf man fotografieren?' },
  { hz: '风景', py: 'fēng jǐng', de: 'Landschaft', emoji: '🏔️', hint: '风 = Wind, 景 = Aussicht (日 Sonne über einer Hauptstadt). Wind + Aussicht = Landschaft. Wie poetisch!' },

  // ---------- 3.6 Krank
  { hz: '头', py: 'tóu', de: 'Kopf', emoji: '🗣️', hint: '头疼 = Kopfschmerzen. Auch Ende von Wörtern: 石头 Stein (wie in 石头村!).' },
  { hz: '疼', py: 'téng', de: 'wehtun / Schmerz', emoji: '🤕',
    hint: '疒 = KRANKHEITS-Radikal (ein Bett, an das sich jemand lehnt). Alle Zeichen damit sind Krankheiten: 病 krank, 痛 Schmerz …' },
  { hz: '肚子', py: 'dù zi', de: 'Bauch', emoji: '🫃', hint: '月 links ist hier NICHT der Mond, sondern Fleisch (肉) – das Körperteil-Radikal! 肚子疼 = Bauchweh.' },
  { hz: '不舒服', py: 'bù shū fu', de: 'unwohl / krank fühlen', emoji: '🤢', hint: '舒服 = bequem/wohl. 不 davor = unwohl. 我不舒服 = Mir geht’s nicht gut.' },
  { hz: '药', py: 'yào', de: 'Medizin', emoji: '💊', hint: '艹 oben = Pflanze! Medizin war früher immer Kräutermedizin. 药店 = Apotheke.' },
  { hz: '医生', py: 'yī shēng', de: 'Arzt / Ärztin', emoji: '🧑‍⚕️', hint: '医 = heilen, 生 = Leben (kennst du von 生日!). Ein „Lebens-Heiler“.' },
  { hz: '医院', py: 'yī yuàn', de: 'Krankenhaus', emoji: '🏥', hint: '院 = Hof/Institution. In China geht man auch mit Kleinigkeiten direkt ins Krankenhaus – Hausärzte sind selten.' },
  { hz: '休息', py: 'xiū xi', de: 'sich ausruhen', emoji: '😴', hint: '休 = ein MENSCH (亻) lehnt sich an einen BAUM (木) – das schönste Bildzeichen für Pause!' },
);

Object.assign(CHAR_INFO, {
  '上': { py: 'shàng', de: 'oben, hoch, auf', hint: 'Ein Strich ÜBER der Grundlinie.' },
  '下': { py: 'xià', de: 'unten, runter', hint: 'Ein Strich UNTER der Linie.' },
  '高': { py: 'gāo', de: 'hoch', hint: 'Ein hoher Turm mit Dach und Fenstern.' }, '铁': { py: 'tiě', de: 'Eisen' },
  '座': { py: 'zuò', de: 'Sitz' }, '位': { py: 'wèi', de: 'Platz', hint: '亻 Mensch + 立 stehen.' },
  '对': { py: 'duì', de: 'richtig; gegenüber' }, '起': { py: 'qǐ', de: 'aufstehen' },
  '机': { py: 'jī', de: 'Maschine' }, '微': { py: 'wēi', de: 'winzig' }, '信': { py: 'xìn', de: 'Brief, Vertrauen', hint: 'Ein Mensch (亻) steht zu seinem Wort (言).' },
  '扫': { py: 'sǎo', de: 'fegen, scannen' }, '码': { py: 'mǎ', de: 'Code, Nummer' }, '付': { py: 'fù', de: 'bezahlen' },
  '电': { py: 'diàn', de: 'Strom, Elektrizität', hint: 'Ein Blitz, der aus einer Wolke zuckt.' }, '话': { py: 'huà', de: 'Rede, Worte' },
  '酒': { py: 'jiǔ', de: 'Alkohol', hint: '氵 Flüssigkeit + 酉 Krug.' }, '店': { py: 'diàn', de: 'Laden' },
  '房': { py: 'fáng', de: 'Haus, Raum' }, '间': { py: 'jiān', de: 'zwischen, Raum', hint: 'Sonne (日) scheint durch eine Tür (门).' },
  '护': { py: 'hù', de: 'schützen' }, '照': { py: 'zhào', de: 'Foto; scheinen' }, '晚': { py: 'wǎn', de: 'spät, Abend' },
  '密': { py: 'mì', de: 'geheim, dicht' },
  '气': { py: 'qì', de: 'Luft, Dampf, Energie', hint: 'Aufsteigender Dampf.' }, '怎': { py: 'zěn', de: 'wie' }, '样': { py: 'yàng', de: 'Art, Weise' },
  '阳': { py: 'yáng', de: 'Sonne, Yang' },
  '漂': { py: 'piào', de: 'schön (in 漂亮)' }, '亮': { py: 'liang', de: 'hell, glänzend' },
  '喜': { py: 'xǐ', de: 'Freude' }, '欢': { py: 'huan', de: 'froh' }, '非': { py: 'fēi', de: 'nicht; extrem' }, '常': { py: 'cháng', de: 'oft, gewöhnlich' },
  '拍': { py: 'pāi', de: 'klatschen, knipsen' }, '风': { py: 'fēng', de: 'Wind' }, '景': { py: 'jǐng', de: 'Aussicht' },
  '肚': { py: 'dù', de: 'Bauch' }, '子': { py: 'zi', de: 'Kind; Endsilbe', hint: 'Ein Baby in Windeln mit ausgestreckten Armen.' },
  '舒': { py: 'shū', de: 'bequem' }, '服': { py: 'fu', de: 'Kleidung; (wohl)' },
  '医': { py: 'yī', de: 'heilen, Medizin' }, '院': { py: 'yuàn', de: 'Hof, Institut' },
  '桂': { py: 'guì', de: 'Zimtbaum, Osmanthus' }, '林': { py: 'lín', de: 'Hain, Wald', hint: 'Zwei Bäume (木木) = Hain.' },
  '用': { py: 'yòng', de: 'benutzen' }, '给': { py: 'gěi', de: 'geben' },
  '雪': { py: 'xuě', de: 'Schnee', hint: 'Regen (雨) oben – gefrorener Regen.' }, '目': { py: 'mù', de: 'Auge', hint: 'Ein aufgestelltes Auge mit Pupille.' },
  '休': { py: 'xiū', de: 'ruhen', hint: 'Ein Mensch (亻) lehnt sich an einen Baum (木).' }, '息': { py: 'xi', de: 'Atem, Pause' },
});

// ---------- Echtes Material (Realia): kleine HTML-Nachbauten
const TICKET = `<div class="realia ticket">
  <div class="rt-row"><span class="rt-big">县城站</span><span class="rt-train">G1502</span><span class="rt-big">桂林北站</span></div>
  <div class="rt-row rt-small"><span>2026年10月12日 09:30开</span><span>03车 12A号</span></div>
  <div class="rt-row"><span class="rt-price">¥45.0元</span><span>二等座</span></div>
  <div class="rt-foot">限乘当日当次车 · 小德 · 护照</div></div>`;
const WEATHER = `<div class="realia weather">
  <div class="rw-city">📍 桂林</div>
  <div class="rw-days"><div><b>今天</b><span>🌧️</span>下雨<br><b>22度</b></div><div><b>明天</b><span>☀️</span>太阳<br><b>31度</b></div><div><b>星期天</b><span>⛅</span>多云<br><b>27度</b></div></div></div>`;
const PAY = `<div class="realia pay">
  <div class="rp-top">✅ 微信支付</div><div class="rp-amt">¥ 12.00</div>
  <div class="rp-line"><span>付款给</span><b>桂林米粉店</b></div><div class="rp-line"><span>时间</span><b>晚上 7:08</b></div></div>`;
const KEYCARD = `<div class="realia keycard">
  <div class="rk-hotel">🏨 漓江酒店</div>
  <div class="rk-room">房间 <b>808</b></div>
  <div class="rk-line">8楼 · 早饭 7:00–9:30</div>
  <div class="rk-line">WiFi 密码：<b>guilin888</b></div></div>`;

LESSONS.push(
  {
    id: 'c3l1', chapter: 3, title: 'Im Hochgeschwindigkeitszug', emoji: '🚄', place: '高铁上 · Im Schnellzug',
    words: ['坐', '票', '高铁', '座位', '到', '上车', '下车', '对不起'],
    intro: [
      { who: 'narr', de: 'Der Zug gleitet fast lautlos mit 250 km/h durch Reisfelder. Wagen 3, Platz 12A – steht auf deinem Ticket. Aber auf 12A sitzt schon jemand: ein junger Typ mit Kopfhörern und Laptop.' },
      { who: 'zug', hz: '请出示车票。', py: 'Qǐng chū shì chē piào.', de: 'Bitte die Fahrkarten vorzeigen.' },
      { who: 'narr', de: 'Du zeigst dein Ticket. Die Zugbegleiterin schaut auf den Platz, dann auf den jungen Mann – und hebt eine Augenbraue.' },
      { who: 'jie', hz: '啊！对不起！对不起！', py: 'À! Duì bu qǐ! Duì bu qǐ!', de: 'Oh! Entschuldigung! Entschuldigung!' },
      { who: 'narr', de: 'Er springt auf, stößt sich den Kopf an der Gepäckablage und stellt sich vor: Ā Jié (阿杰), 22, studiert in Guilin Tourismus. Er spricht ein bisschen Englisch – will aber unbedingt sein Deutsch üben. Ihr werdet Sprachpartner!' },
    ],
    extra: [
      { prompt: `${TICKET}<p>🔍 <b>Ticket-Detektiv:</b> In welchem Wagen sitzt du?</p>`, opts: ['Wagen 3', 'Wagen 12', 'Wagen 1', 'Wagen 45'], explain: '03车 = Wagen 3 (车 = Wagen!). 12A号 ist dein Platz.' },
      { prompt: `${TICKET}<p>🔍 Wann fährt der Zug ab?</p>`, opts: ['9:30', '10:12', '12:00', '15:02'], explain: '09:30开 – 开 kāi heißt hier „abfahren“. Das Datum davor: 2026年10月12日 = 12.10.2026.' },
      { prompt: `${TICKET}<p>🔍 Wohin fährt der Zug?</p>`, opts: ['nach Guilin-Nord (桂林北站)', 'in die Kreisstadt (县城站)', 'nach G1502', 'nach Peking'], explain: 'Von 县城站 nach 桂林北站 (Guilin-Nord-Bahnhof). 北 = Norden!' },
      { prompt: '<div class="big-emoji">⬆️ 🚃 ⬇️</div><p>Was ist <b class="hz-inline">上</b> und was ist <b class="hz-inline">下</b>?</p>', opts: ['上 = hoch, 下 = runter', '上 = runter, 下 = hoch', 'beide = Zug', '上 = links, 下 = rechts'], explain: 'Schau aufs Bild: Bei 上 steht der Strich ÜBER der Linie, bei 下 darunter.' },
    ],
    dialogs: [
      { who: 'jie', hz: '你坐几号？', py: 'Nǐ zuò jǐ hào?', de: 'Welchen Platz hast du?', note: 'Er schaut verlegen auf dein Ticket.',
        opts: [{ hz: '十二A。', py: 'Shí èr A.', de: '12A.' }, { hz: '我坐高铁。', py: 'Wǒ zuò gāo tiě.', de: 'Ich fahre Schnellzug.' }, { hz: '对不起。', py: 'Duì bu qǐ.', de: 'Entschuldigung.' }] },
      { who: 'jie', hz: '对不起！', py: 'Duì bu qǐ!', de: 'Entschuldigung!',
        opts: [{ hz: '没关系！', py: 'Méi guān xi!', de: 'Kein Problem! / Macht nichts!' }, { hz: '不要！', py: 'Bú yào!', de: 'Will ich nicht!' }, { hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }] },
    ],
    listening: [
      { lines: [{ who: 'zug', hz: '桂林北站到了。请下车。', py: 'Guì lín běi zhàn dào le. Qǐng xià chē.', de: 'Wir erreichen Guilin-Nord. Bitte aussteigen.' }],
        q: 'Was sagt die Durchsage?', opts: ['Wir sind in Guilin, bitte aussteigen', 'Bitte einsteigen', 'Der Zug hat Verspätung', 'Bitte Tickets zeigen'] },
    ],
    sentences: [
      { hz: '这是我的座位', py: 'Zhè shì wǒ de zuò wèi', de: 'Das ist mein Platz.', tiles: ['这', '是', '我', '的', '座位'] },
      { hz: '我坐高铁去桂林', py: 'Wǒ zuò gāo tiě qù Guì lín', de: 'Ich fahre mit dem Schnellzug nach Guilin.', tiles: ['我', '坐', '高铁', '去', '桂林'] },
      { hz: '对不起，我下车', py: 'Duì bu qǐ, wǒ xià chē', de: 'Entschuldigung, ich steige aus.', tiles: ['对不起', '我', '下车'] },
    ],
    write: ['上', '下', '坐'],
    speak: ['对不起', { hz: '没关系！', py: 'Méi guān xi!', de: 'Macht nichts!' }, { hz: '这是我的座位。', py: 'Zhè shì wǒ de zuò wèi.', de: 'Das ist mein Platz.' }, '下车'],
    outro: [
      { who: 'jie', hz: '小德，我们是朋友！', py: 'Xiǎo Dé, wǒ men shì péng you!', de: 'Xiǎo Dé, wir sind Freunde!' },
      { who: 'narr', de: '朋友 péngyou = Freund. Ā Jié zückt sein Handy: „Gib mir deinen WeChat!“ – In China tauscht man keine Nummern, man scannt sich gegenseitig.' },
    ],
  },
  {
    id: 'c3l2', chapter: 3, title: 'Handy, WeChat & Co.', emoji: '📱', place: '桂林北站 · Bahnhofsvorplatz',
    words: ['手', '手机', '微信', '扫码', '付钱', '电话', '号码', '零'],
    intro: [
      { who: 'narr', de: 'Guilin-Nord. Taxis, Roller, Reisebusse, Händler mit Regenschirmen. Ā Jié hält dir sein Handy mit einem QR-Code unter die Nase.' },
      { who: 'jie', hz: '你有微信吗？扫码！', py: 'Nǐ yǒu Wēi xìn ma? Sǎo mǎ!', de: 'Hast du WeChat? Scan mal!' },
      { who: 'narr', de: 'In China ist Bargeld fast ausgestorben. Nudeln, Taxi, Tempel-Spende – alles per QR-Code mit WeChat Pay oder Alipay. Ohne Handy bist du hier verloren.' },
      { who: 'narr', de: 'Und noch ein Trick: Wenn Chinesen Telefonnummern vorlesen, wird die 1 zu „yāo“ (幺). So klingt sie nicht wie 七 qī.' },
    ],
    extra: [
      { prompt: `${PAY}<p>🔍 Wie viel hast du bezahlt?</p>`, opts: ['12 Yuan', '7,08 Yuan', '1,20 Yuan', '120 Yuan'], explain: '¥ 12.00 – um 晚上 7:08 (abends 19:08).' },
      { prompt: `${PAY}<p>🔍 Wo hast du gegessen?</p>`, opts: ['in einem Reisnudel-Laden', 'im Hotel', 'im Zug', 'auf dem Boot'], explain: '桂林米粉店 = Guilin-Reisnudel-Laden. 店 = Laden (wie in 酒店!). Guilin-Reisnudeln sind DAS Frühstück hier.' },
      { prompt: '<p>Ā Jiés Nummer endet auf <b class="hz-inline">幺三零</b> (yāo sān líng). Welche Ziffern sind das?</p>', opts: ['1-3-0', '7-3-0', '1-3-10', '0-3-1'], explain: '幺 yāo = 1 in Telefonnummern, 三 = 3, 零 = 0.' },
      { prompt: '<div class="big-emoji">⚡</div><p>In <b class="hz-inline">电</b> steckt ein Bild. Welches?</p>', opts: ['ein Blitz aus einer Wolke', 'ein Handy', 'ein Feld', 'ein Mund'], explain: 'Der lange Haken unten ist der zuckende Blitz. Daher: 电 = Strom. 电话 = Telefon, 电脑 = „Elektro-Gehirn“ = Computer!' },
    ],
    dialogs: [
      { who: 'jie', hz: '你的电话号码是多少？', py: 'Nǐ de diàn huà hào mǎ shì duō shao?', de: 'Wie ist deine Telefonnummer?',
        opts: [{ hz: '我没有中国号码。', py: 'Wǒ méi yǒu Zhōng guó hào mǎ.', de: 'Ich habe keine chinesische Nummer.' }, { hz: '我是号码。', py: 'Wǒ shì hào mǎ.', de: 'Ich bin eine Nummer.' }, { hz: '我喝茶。', py: 'Wǒ hē chá.', de: 'Ich trinke Tee.' }] },
      { who: 'jie', hz: '没问题！扫码吧！', py: 'Méi wèn tí! Sǎo mǎ ba!', de: 'Kein Problem! Scan einfach!',
        opts: [{ hz: '好！我扫码。', py: 'Hǎo! Wǒ sǎo mǎ.', de: 'Okay! Ich scanne.' }, { hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }, { hz: '我不舒服。', py: 'Wǒ bù shū fu.', de: 'Mir geht’s nicht gut.' }] },
    ],
    listening: [
      { lines: [{ who: 'jie', hz: '我的号码是：一三九，八八零二，幺五六七。', py: 'Wǒ de hào mǎ shì: yāo sān jiǔ, bā bā líng èr, yāo wǔ liù qī.', de: 'Meine Nummer ist: 139 8802 1567.' }],
        q: 'Wie lautet Ā Jiés Nummer?', opts: ['139 8802 1567', '137 8802 7567', '139 8820 1567', '179 8802 1567'] },
    ],
    sentences: [
      { hz: '我用手机付钱', py: 'Wǒ yòng shǒu jī fù qián', de: 'Ich bezahle mit dem Handy.', tiles: ['我', '用', '手机', '付钱'] },
      { hz: '你有微信吗？', py: 'Nǐ yǒu Wēi xìn ma?', de: 'Hast du WeChat?', tiles: ['你', '有', '微信', '吗'] },
      { hz: '我的电话号码', py: 'Wǒ de diàn huà hào mǎ', de: 'meine Telefonnummer', tiles: ['我', '的', '电话', '号码'] },
    ],
    write: ['手', '电'],
    speak: [{ hz: '你有微信吗？', py: 'Nǐ yǒu Wēi xìn ma?', de: 'Hast du WeChat?' }, '扫码', '手机', { hz: '幺三九', py: 'yāo sān jiǔ', de: '1-3-9 (Telefonnummer)' }],
    outro: [
      { who: 'narr', de: '*Piep* – ihr seid WeChat-Freunde. Sekunden später schickt dir Ā Jié einen Sticker: ein Panda, der sich verbeugt. Dann bucht er dir ein Taxi per App.' },
      { who: 'jie', hz: '明天见！', py: 'Míng tiān jiàn!', de: 'Bis morgen!' },
      { who: 'narr', de: '明天见 = „morgen sehen“ = Bis morgen! Kennst du alle Zeichen schon. Das Taxi bringt dich zum Hotel am Fluss.' },
    ],
  },
  {
    id: 'c3l3', chapter: 3, title: 'Check-in im Hotel', emoji: '🏨', place: '漓江酒店 · Hotel am Li-Fluss',
    words: ['酒店', '房间', '住', '护照', '晚上', '楼', '密码', '请'],
    intro: [
      { who: 'narr', de: 'Das „Lijiang Hotel“: Marmorboden, eine riesige Vase, ein Roboter, der Wasserflaschen auf die Zimmer fährt. Hinter dem Empfang lächelt eine Frau im Kostüm.' },
      { who: 'front', hz: '晚上好！请给我你的护照。', py: 'Wǎn shang hǎo! Qǐng gěi wǒ nǐ de hù zhào.', de: 'Guten Abend! Bitte geben Sie mir Ihren Pass.' },
      { who: 'narr', de: 'Ausländer müssen sich in China bei jedem Hotel mit Pass registrieren – das Hotel meldet dich bei der Polizei an. Ganz normal.' },
    ],
    extra: [
      { prompt: `${KEYCARD}<p>🔍 In welchem Stock ist dein Zimmer?</p>`, opts: ['8. Stock', '80. Stock', 'Erdgeschoss', '7. Stock'], explain: '8楼 = 8. Stock. Zimmer 808 – doppeltes Glück!' },
      { prompt: `${KEYCARD}<p>🔍 Bis wann gibt es Frühstück?</p>`, opts: ['9:30', '7:00', '8:08', '10:00'], explain: '早饭 7:00–9:30. 早饭 = „früher Reis“ = Frühstück! (饭 kennst du von 吃饭.)' },
      { prompt: `${KEYCARD}<p>🔍 Was ist das WLAN-Passwort?</p>`, opts: ['guilin888', '808', '漓江酒店', '7:00'], explain: 'WiFi 密码 = WLAN-Passwort. Achtung: chinesischer Doppelpunkt ：' },
      { prompt: '<p><b class="hz-inline">酒店</b> heißt wörtlich …</p>', opts: ['Wein-Laden', 'Schlaf-Haus', 'Gäste-Zimmer', 'Reise-Ort'], explain: '酒 Alkohol + 店 Laden. Bedeutet aber Hotel – manche Wörter muss man einfach akzeptieren. 😄' },
    ],
    dialogs: [
      { who: 'front', hz: '你住几个晚上？', py: 'Nǐ zhù jǐ ge wǎn shang?', de: 'Wie viele Nächte bleiben Sie?',
        opts: [{ hz: '三个晚上。', py: 'Sān ge wǎn shang.', de: 'Drei Nächte.' }, { hz: '三楼。', py: 'Sān lóu.', de: 'Dritter Stock.' }, { hz: '晚上好。', py: 'Wǎn shang hǎo.', de: 'Guten Abend.' }] },
      { who: 'front', hz: '你的房间在八楼。', py: 'Nǐ de fáng jiān zài bā lóu.', de: 'Ihr Zimmer ist im 8. Stock.', note: 'Was fragst du jetzt? (Die wichtigste Hotel-Frage!)',
        opts: [{ hz: 'WiFi密码是什么？', py: 'WiFi mì mǎ shì shén me?', de: 'Was ist das WLAN-Passwort?' }, { hz: '你叫什么名字？', py: 'Nǐ jiào shén me míng zi?', de: 'Wie heißen Sie?' }, { hz: '我是护照。', py: 'Wǒ shì hù zhào.', de: 'Ich bin ein Pass.' }] },
    ],
    listening: [
      { lines: [{ who: 'front', hz: '你的房间是八零八。早饭在二楼。', py: 'Nǐ de fáng jiān shì bā líng bā. Zǎo fàn zài èr lóu.', de: 'Ihr Zimmer ist 808. Frühstück ist im 2. Stock.' }],
        q: 'Wo gibt es Frühstück?', opts: ['im 2. Stock', 'im 8. Stock', 'im Zimmer 808', 'im Erdgeschoss'] },
    ],
    sentences: [
      { hz: '我住三个晚上', py: 'Wǒ zhù sān ge wǎn shang', de: 'Ich bleibe drei Nächte.', tiles: ['我', '住', '三', '个', '晚上'] },
      { hz: '请给我你的护照', py: 'Qǐng gěi wǒ nǐ de hù zhào', de: 'Bitte gib mir deinen Pass.', tiles: ['请', '给', '我', '你', '的', '护照'] },
      { hz: '房间在八楼', py: 'Fáng jiān zài bā lóu', de: 'Das Zimmer ist im 8. Stock.', tiles: ['房间', '在', '八', '楼'] },
    ],
    write: ['住'],
    speak: [{ hz: 'WiFi密码是什么？', py: 'WiFi mì mǎ shì shén me?', de: 'Was ist das WLAN-Passwort?' }, '护照', '房间', { hz: '我住三个晚上。', py: 'Wǒ zhù sān ge wǎn shang.', de: 'Ich bleibe drei Nächte.' }],
    outro: [
      { who: 'front', hz: '请！', py: 'Qǐng!', de: 'Bitte schön!' },
      { who: 'narr', de: 'Zimmer 808. Aus dem Fenster: der Li-Fluss und hunderte Karstberge im Nebel, wie gemalt. Morgen will Ā Jié mit dir eine Bootstour machen – wenn das Wetter mitspielt …' },
    ],
  },
  {
    id: 'c3l4', chapter: 3, title: 'Regen über den Bergen', emoji: '🌧️', place: '酒店窗前 · Am Hotelfenster',
    words: ['天气', '怎么样', '热', '冷', '雨', '下雨', '度', '太阳'],
    intro: [
      { who: 'narr', de: 'Es schüttet. Die Berge sind verschwunden. Du schreibst Ā Jié auf WeChat. Er schickt eine Sprachnachricht zurück – auf Chinesisch, natürlich.' },
      { who: 'jie', hz: '今天下雨，明天太阳！', py: 'Jīn tiān xià yǔ, míng tiān tài yáng!', de: 'Heute Regen, morgen Sonne!' },
      { who: 'narr', de: 'Wetter ist DAS Smalltalk-Thema – auch in China. Und im Geschäftsleben der perfekte Gesprächseinstieg!' },
    ],
    extra: [
      { prompt: `${WEATHER}<p>🔍 Wie ist das Wetter <b>morgen</b>?</p>`, opts: ['sonnig, 31 Grad', 'Regen, 22 Grad', 'bewölkt, 27 Grad', 'Schnee'], explain: '明天 ☀️ 太阳 31度 – perfekt für die Bootstour!' },
      { prompt: `${WEATHER}<p>🔍 Wie viel Grad sind es <b>heute</b>?</p>`, opts: ['22 Grad', '31 Grad', '27 Grad', '2 Grad'], explain: '今天 下雨 22度' },
      { prompt: '<div class="big-emoji">🧊</div><p>Welches Radikal bedeutet „Eis/kalt“?</p>', opts: ['冫 (zwei Striche)', '氵 (drei Tropfen)', '灬 (vier Punkte)', '口 (Mund)'], explain: '冫 = Eis (in 冷 kalt, 冰 Eis). 氵 = Wasser, 灬 = Feuer. Zwei Tropfen = gefroren, drei = flüssig!' },
      { prompt: '<div class="big-emoji">☁️💧💧</div><p>Welches Zeichen zeigt Wolke + Regentropfen?</p>', opts: ['雨', '电', '热', '雪'], hz: true, explain: '雨 – vier Tropfen unter der Wolke. Und 雪 (Schnee) hat 雨 obendrauf!' },
    ],
    dialogs: [
      { who: 'jie', hz: '今天天气怎么样？', py: 'Jīn tiān tiān qì zěn me yàng?', de: 'Wie ist das Wetter heute?', note: 'Du schaust aus dem Fenster: 🌧️🌧️🌧️',
        opts: [{ hz: '下雨，很冷！', py: 'Xià yǔ, hěn lěng!', de: 'Es regnet, sehr kalt!' }, { hz: '太阳，很热！', py: 'Tài yáng, hěn rè!', de: 'Sonne, sehr heiß!' }, { hz: '我很好。', py: 'Wǒ hěn hǎo.', de: 'Mir geht’s gut.' }] },
      { who: 'jie', hz: '德国冷吗？', py: 'Dé guó lěng ma?', de: 'Ist es in Deutschland kalt?',
        opts: [{ hz: '冬天很冷！', py: 'Dōng tiān hěn lěng!', de: 'Im Winter sehr kalt!' }, { hz: '我是冷。', py: 'Wǒ shì lěng.', de: 'Ich bin kalt.' }, { hz: '对不起。', py: 'Duì bu qǐ.', de: 'Entschuldigung.' }] },
    ],
    listening: [
      { lines: [{ who: 'jie', hz: '明天太阳，三十一度。我们坐船吧！', py: 'Míng tiān tài yáng, sān shí yī dù. Wǒ men zuò chuán ba!', de: 'Morgen Sonne, 31 Grad. Lass uns Boot fahren!' }],
        q: 'Was schlägt Ā Jié vor?', opts: ['Morgen bei Sonne Boot fahren', 'Heute im Regen spazieren', 'Morgen ins Krankenhaus', 'Zug fahren'] },
    ],
    sentences: [
      { hz: '今天天气怎么样？', py: 'Jīn tiān tiān qì zěn me yàng?', de: 'Wie ist das Wetter heute?', tiles: ['今天', '天气', '怎么样'] },
      { hz: '明天很热', py: 'Míng tiān hěn rè', de: 'Morgen wird es sehr heiß.', tiles: ['明天', '很', '热'] },
      { hz: '今天下雨', py: 'Jīn tiān xià yǔ', de: 'Heute regnet es.', tiles: ['今天', '下雨'] },
    ],
    write: ['雨', '冷'],
    speak: [{ hz: '天气怎么样？', py: 'Tiān qì zěn me yàng?', de: 'Wie ist das Wetter?' }, '下雨', '太阳', { hz: '三十度', py: 'sān shí dù', de: '30 Grad' }],
    outro: [
      { who: 'narr', de: 'Am Abend reißt der Himmel auf. Die Berge tauchen aus dem Nebel auf, golden im Sonnenuntergang. Ā Jié schickt nur ein Wort:' },
      { who: 'jie', hz: '明天！', py: 'Míng tiān!', de: 'Morgen!' },
    ],
  },
  {
    id: 'c3l5', chapter: 3, title: 'Bootsfahrt auf dem Li-Fluss', emoji: '⛵', place: '漓江 · Li-Fluss',
    words: ['船', '河', '看', '漂亮', '喜欢', '非常', '拍照', '风景'],
    intro: [
      { who: 'narr', de: 'Ein Bambusfloß mit Motor, Kapitän Huang mit Strohhut und Zigarette. Links und rechts ragen grüne Kegelberge aus dem spiegelglatten Wasser. Wasserbüffel baden am Ufer.' },
      { who: 'boot', hz: '你们看！漂亮吗？', py: 'Nǐ men kàn! Piào liang ma?', de: 'Schaut mal! Schön, oder?' },
      { who: 'jie', hz: '小德，你有二十块钱吗？', py: 'Xiǎo Dé, nǐ yǒu èr shí kuài qián ma?', de: 'Xiǎo Dé, hast du einen 20-Yuan-Schein?' },
      { who: 'narr', de: 'Du ziehst einen 20-Yuan-Schein heraus. Darauf: GENAU dieser Ausblick! Die Landschaft am Li-Fluss ist auf dem chinesischen Geldschein abgebildet. Jeder Tourist hält hier seinen Schein hoch und macht ein Foto. 📸' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">✋ + 👁️</div><p>Eine Hand über dem Auge … welches Zeichen?</p>', opts: ['看', '手', '目', '拍'], hz: true, explain: '看 kàn = schauen: 手 (Hand, oben) + 目 (Auge, unten). Wie ein Seefahrer, der Ausschau hält!' },
      { prompt: '<p>Was ist stärker?</p>', opts: ['非常好 fēicháng hǎo', '很好 hěn hǎo', 'beides gleich stark', '好 hǎo'], explain: '非常 = außergewöhnlich. 好 < 很好 < 非常好 < 太好了！' },
      { prompt: '<div class="big-emoji">💧💧💧</div><p>Welches Zeichen hat mit WASSER zu tun?</p>', opts: ['河', '船', '看', '景'], hz: true, explain: '河 hat links 氵 – drei Wassertropfen. Alles mit 氵: Flüssiges! (水, 酒 …)' },
    ],
    dialogs: [
      { who: 'boot', hz: '你喜欢桂林吗？', py: 'Nǐ xǐ huan Guì lín ma?', de: 'Magst du Guilin?',
        opts: [{ hz: '非常喜欢！太漂亮了！', py: 'Fēi cháng xǐ huan! Tài piào liang le!', de: 'Total! Wunderschön!' }, { hz: '我不是船。', py: 'Wǒ bú shì chuán.', de: 'Ich bin kein Boot.' }, { hz: '多少钱？', py: 'Duō shao qián?', de: 'Was kostet das?' }] },
      { who: 'jie', hz: '我们拍照吧！', py: 'Wǒ men pāi zhào ba!', de: 'Lass uns ein Foto machen!',
        opts: [{ hz: '好！一，二，三——茄子！', py: 'Hǎo! Yī, èr, sān — qié zi!', de: 'Okay! 1, 2, 3 – „Aubergine!“ (= Cheese!)' }, { hz: '我不舒服。', py: 'Wǒ bù shū fu.', de: 'Mir ist schlecht.' }, { hz: '下雨了。', py: 'Xià yǔ le.', de: 'Es regnet.' }] },
    ],
    listening: [
      { lines: [{ who: 'boot', hz: '这个风景在二十块钱上。', py: 'Zhè ge fēng jǐng zài èr shí kuài qián shang.', de: 'Diese Landschaft ist auf dem 20-Yuan-Schein.' }, { who: 'jie', hz: '真的！你看！', py: 'Zhēn de! Nǐ kàn!', de: 'Stimmt! Schau!' }],
        q: 'Wo ist die Landschaft abgebildet?', opts: ['auf dem 20-Yuan-Schein', 'auf dem Zugticket', 'auf dem Handy', 'auf dem Pass'] },
    ],
    sentences: [
      { hz: '我非常喜欢桂林', py: 'Wǒ fēi cháng xǐ huan Guì lín', de: 'Ich mag Guilin total.', tiles: ['我', '非常', '喜欢', '桂林'] },
      { hz: '风景太漂亮了', py: 'Fēng jǐng tài piào liang le', de: 'Die Landschaft ist wunderschön.', tiles: ['风景', '太', '漂亮', '了'] },
      { hz: '可以拍照吗？', py: 'Kě yǐ pāi zhào ma?', de: 'Darf man fotografieren?', tiles: ['可以', '拍照', '吗'] },
    ],
    write: ['看', '河'],
    speak: [{ hz: '太漂亮了！', py: 'Tài piào liang le!', de: 'Wunderschön!' }, { hz: '我非常喜欢桂林。', py: 'Wǒ fēi cháng xǐ huan Guì lín.', de: 'Ich mag Guilin total.' }, '拍照', '风景'],
    outro: [
      { who: 'narr', de: '茄子 qiézi heißt „Aubergine“ – das sagt man in China beim Fotografieren, weil es das Gesicht zu einem Lächeln zieht. Euer Foto: zwei grinsende Menschen, ein 20-Yuan-Schein und Kapitän Huang, der im Hintergrund raucht.' },
      { who: 'jie', hz: '晚上我请你吃桂林米粉！', py: 'Wǎn shang wǒ qǐng nǐ chī Guì lín mǐ fěn!', de: 'Heute Abend lade ich dich zu Guilin-Reisnudeln ein!' },
      { who: 'narr', de: 'Er warnt noch: „Sehr scharf!“ Du winkst ab. Wie scharf kann es schon sein … 🌶️' },
    ],
  },
  {
    id: 'c3l6', chapter: 3, title: 'Bauchweh um Mitternacht', emoji: '🤢', place: '医院 · Krankenhaus',
    words: ['头', '疼', '肚子', '不舒服', '药', '医生', '医院', '休息'],
    intro: [
      { who: 'narr', de: 'Es war sehr scharf. Und dazu gab es Schnecken-Reisnudeln (螺蛳粉), die nach … sagen wir: sehr intensiv rochen. Um Mitternacht krümmst du dich im Bett.' },
      { who: 'narr', de: 'Du schreibst Ā Jié. 10 Minuten später steht er mit Roller vor dem Hotel. In China fährt man mit allem direkt ins Krankenhaus – Hausärzte gibt es kaum.' },
      { who: 'arzt', hz: '你好，你怎么了？', py: 'Nǐ hǎo, nǐ zěn me le?', de: 'Hallo, was ist los mit Ihnen?' },
      { who: 'narr', de: 'Lebenswichtiger Wortschatz für jede Reise – und für jede Dienstreise! Achte auf das Krankheits-Radikal 疒 und das Körper-Radikal 月.' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🛏️</div><p>Das Radikal <b class="hz-inline">疒</b> (ein Bett zum Anlehnen) bedeutet …</p>', opts: ['Krankheit', 'Haus', 'Schlaf', 'Medizin'], explain: '疒 = Krankheit. 疼 Schmerz, 病 krank, 痛 Schmerz, 瘦 dünn … Ein Blick genügt und du weißt: Hier geht’s jemandem schlecht.' },
      { prompt: '<p>In <b class="hz-inline">肚</b> (Bauch) steht links <b class="hz-inline">月</b>. Bedeutet das hier „Mond“?</p>', opts: ['Nein – Fleisch/Körperteil', 'Ja, Mond', 'Ja, Monat', 'Nein – Wasser'], explain: '月 links in Körperteilen ist eigentlich 肉 (Fleisch): 肚 Bauch, 脸 Gesicht, 脑 Gehirn, 脚 Fuß. Cleverer Detektiv-Trick!' },
      { prompt: '<div class="big-emoji">🧍🌳</div><p>Ein Mensch lehnt an einem Baum. Was bedeutet <b class="hz-inline">休</b>?</p>', opts: ['ausruhen', 'Wald', 'Arbeit', 'Holzfäller'], explain: '休 = ruhen. 休息 = sich ausruhen. 退休 = in Rente gehen („zurück-ruhen“).' },
    ],
    dialogs: [
      { who: 'arzt', hz: '你哪里不舒服？', py: 'Nǐ nǎ lǐ bù shū fu?', de: 'Wo tut es weh / Was fehlt Ihnen?',
        opts: [{ hz: '我肚子疼。', py: 'Wǒ dù zi téng.', de: 'Ich habe Bauchweh.' }, { hz: '我住八楼。', py: 'Wǒ zhù bā lóu.', de: 'Ich wohne im 8. Stock.' }, { hz: '我喜欢药。', py: 'Wǒ xǐ huan yào.', de: 'Ich mag Medizin.' }] },
      { who: 'arzt', hz: '吃药，多休息，不要吃辣的！', py: 'Chī yào, duō xiū xi, bú yào chī là de!', de: 'Medizin nehmen, viel ausruhen, nichts Scharfes essen!',
        opts: [{ hz: '好的，谢谢医生！', py: 'Hǎo de, xiè xie yī shēng!', de: 'Okay, danke Frau Doktor!' }, { hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }, { hz: '我要米粉！', py: 'Wǒ yào mǐ fěn!', de: 'Ich will Reisnudeln!' }] },
    ],
    listening: [
      { lines: [{ who: 'arzt', hz: '这个药，一天三次，饭后吃。', py: 'Zhè ge yào, yì tiān sān cì, fàn hòu chī.', de: 'Diese Medizin: dreimal am Tag, nach dem Essen.' }],
        q: 'Wie oft sollst du die Medizin nehmen?', opts: ['3× am Tag nach dem Essen', '1× am Tag', '3× vor dem Essen', 'nur abends'] },
    ],
    sentences: [
      { hz: '我肚子疼', py: 'Wǒ dù zi téng', de: 'Ich habe Bauchweh.', tiles: ['我', '肚子', '疼'] },
      { hz: '医院在哪里？', py: 'Yī yuàn zài nǎ lǐ?', de: 'Wo ist das Krankenhaus?', tiles: ['医院', '在', '哪里'] },
      { hz: '你要多休息', py: 'Nǐ yào duō xiū xi', de: 'Du musst dich viel ausruhen.', tiles: ['你', '要', '多', '休息'] },
    ],
    write: ['头', '休'],
    speak: [{ hz: '我不舒服。', py: 'Wǒ bù shū fu.', de: 'Mir geht es nicht gut.' }, { hz: '我头疼。', py: 'Wǒ tóu téng.', de: 'Ich habe Kopfschmerzen.' }, { hz: '医院在哪里？', py: 'Yī yuàn zài nǎ lǐ?', de: 'Wo ist das Krankenhaus?' }, '医生'],
    outro: [
      { who: 'narr', de: 'Eine Infusion, zwei Tabletten und 30 Yuan später (per WeChat bezahlt, natürlich) geht es dir besser. Ā Jié schläft auf dem Plastikstuhl neben dir.' },
      { who: 'you', hz: '阿杰，谢谢你！你是我的好朋友。', py: 'Ā Jié, xiè xie nǐ! Nǐ shì wǒ de hǎo péng you.', de: 'Ā Jié, danke dir! Du bist ein guter Freund.' },
      { who: 'jie', hz: '不客气！', py: 'Bú kè qi!', de: 'Gern geschehen!' },
    ],
  },
  {
    id: 'c3boss', chapter: 3, title: 'BOSS: Der verschwundene Pass', emoji: '🛂', place: '漓江边 · Am Flussufer', boss: true,
    words: [],
    arcade: { goal: 20, time: 90, title: 'Pass-Suche quer durch Guilin', icon: '🔍', unit: 'Hinweise', iconOff: '❔' },
    intro: [
      { who: 'narr', de: 'Letzter Tag in Guilin. Morgen geht der Zug nach Chengdu. Du packst – und erstarrst. Der Reisepass. Er ist WEG. Ohne Pass kein Zugticket, kein Hotel, nichts.' },
      { who: 'jie', hz: '别担心！我们去找！', py: 'Bié dān xīn! Wǒ men qù zhǎo!', de: 'Keine Sorge! Wir suchen ihn!' },
      { who: 'narr', de: 'Ihr verfolgt deine Spur zurück: Hotel-Rezeption, Nudelladen, Krankenhaus, Bootsanleger. Überall musst du Fragen beantworten. Jede richtige Antwort ist ein Hinweis.' },
      { who: 'narr', de: '⏱️ 90 Sekunden. 🔍 Ziel: 20 Hinweise. Los!' },
    ],
    mid: [
      { who: 'narr', de: 'Die Spur führt zum Bootsanleger. Da sitzt Kapitän Huang auf seinem Floß – und wedelt mit einem dunkelroten Büchlein!' },
      { who: 'boot', hz: '这是你的护照吗？', py: 'Zhè shì nǐ de hù zhào ma?', de: 'Ist das dein Pass?' },
    ],
    finale: [
      { hz: '是！这是我的护照！', py: 'Shì! Zhè shì wǒ de hù zhào!', de: 'Ja! Das ist mein Pass!' },
      { hz: '非常感谢！', py: 'Fēi cháng gǎn xiè!', de: 'Vielen herzlichen Dank!' },
      { hz: '我非常喜欢桂林。', py: 'Wǒ fēi cháng xǐ huan Guì lín.', de: 'Ich mag Guilin sehr.' },
      { hz: '我们是朋友！', py: 'Wǒ men shì péng you!', de: 'Wir sind Freunde!' },
    ],
    outro: [
      { who: 'boot', hz: '哈哈，不客气！一路平安！', py: 'Hā hā, bú kè qi! Yí lù píng ān!', de: 'Haha, gern! Gute Reise!' },
      { who: 'narr', de: '一路平安 = „den ganzen Weg in Frieden“ – der klassische Reisesegen. Am Bahnhof umarmt dich Ā Jié: „Chengdu – Pandas und Hotpot! Viel Glück mit der Schärfe!“' },
      { who: 'narr', de: 'Kapitel 3 geschafft! 🎉 Nächster Halt: 成都 Chéngdū – Pandas, Teehäuser und das schärfste Essen deines Lebens.' },
    ],
    next: 'Nächster Halt: 成都 Chéngdū – Restaurant, Schärfe, Gefühle & Pandas!',
  },
);
