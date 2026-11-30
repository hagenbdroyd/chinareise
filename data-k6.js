// =====================================================================
//  Kapitel 6 · 北京 Běijīng – Smalltalk, Höflichkeit, Behörden, Business
// =====================================================================

CHAPTERS[5].playable = true;
CHAPTERS[5].theme = { deco: ['🏛️', '🏘️', '🚕', '🧱', '🛂', '💼', '🥂', '🏮'], bg: 'rgba(201,42,42,.10)' };

Object.assign(CAST, {
  bai:   { name: 'Bái Dàmā',     hz: '白大妈', emoji: '👵', color: '#c2255c', pitch: 1.1 },
  taxi:  { name: 'Taxifahrer Zhào', hz: '赵师傅', emoji: '🚕', color: '#f08c00', pitch: 0.75 },
  amt:   { name: 'Beamtin',      hz: '工作人员', emoji: '👩‍💼', color: '#1971c2', pitch: 1.05 },
  chen:  { name: 'Chén zǒng',    hz: '陈总',   emoji: '👔', color: '#343a40', pitch: 0.8 },
  xiaofan: { name: 'Souvenirhändler', hz: '小贩', emoji: '🧢', color: '#e67700', pitch: 1.0 },
});

WORDS.push(
  // ---------- 6.1 Smalltalk im Hutong
  { hz: '多大', py: 'duō dà', de: 'wie alt?', emoji: '🎂',
    hint: '„Wie groß?“ = Wie alt? Für Kinder unter 10: 你几岁？ Für ältere Menschen höflich: 您多大年纪？' },
  { hz: '岁', py: 'suì', de: 'Jahre (alt)', emoji: '🕯️', hint: '我二十八岁 = Ich bin 28. Kein 是 nötig! Fun Fact: Traditionell ist man in China bei der Geburt schon 1 Jahr alt.' },
  { hz: '结婚', py: 'jié hūn', de: 'heiraten', emoji: '💍',
    hint: '结 = knüpfen (纟 Seide), 婚 = Ehe (女 Frau!). 你结婚了吗？ ist in China eine völlig normale Smalltalk-Frage – auch von Fremden.' },
  { hz: '工作', py: 'gōng zuò', de: 'Arbeit / arbeiten', emoji: '💼', hint: '工 = Arbeit (ein Werkzeug, ein Lineal), 作 = machen. 你做什么工作？ = Was machst du beruflich?' },
  { hz: '做', py: 'zuò', de: 'machen / tun', emoji: '🛠️', hint: '亻 + 故. Klingt wie 坐 (sitzen) – aber ein anderes Zeichen! 做饭 = kochen, 做工作 = arbeiten.' },
  { hz: '孩子', py: 'hái zi', de: 'Kind', emoji: '👶', hint: '孩 hat links 子 (Kind). 你有孩子吗？ – Frage Nr. 3 von jeder Pekinger Tante, direkt nach Alter und Hochzeit.' },
  { hz: '朋友', py: 'péng you', de: 'Freund(in)', emoji: '🤗', hint: '朋 = zwei Monde (月月) nebeneinander – zwei, die zusammengehören. 友 = Hände, die sich helfen. 男朋友 = fester Freund!' },
  { hz: '认识', py: 'rèn shi', de: 'kennen(lernen)', emoji: '🤝', hint: 'Beide Zeichen mit 讠 (Worte): Man lernt sich durchs Reden kennen. 认识你很高兴 = Freut mich, dich kennenzulernen.' },

  // ---------- 6.2 Höflichkeit
  { hz: '您', py: 'nín', de: 'Sie (höflich)', emoji: '🎩',
    hint: '你 + 心 (HERZ) darunter! „Du – mit Herz“ = Sie. Für Ältere, Kunden, Chefs. Im Business IMMER 您 für Gesprächspartner.' },
  { hz: '麻烦', py: 'má fan', de: 'Umstände / bemühen', emoji: '🙏',
    hint: '麻 schon wieder! Hier: „lästig“. 麻烦您… = Dürfte ich Sie bemühen … – DIE höfliche Bitte im Business. 太麻烦了 = Das macht zu viele Umstände.' },
  { hz: '不好意思', py: 'bù hǎo yì si', de: 'Entschuldigung (peinlich)', emoji: '😅',
    hint: 'Für kleine Peinlichkeiten: anrempeln, zu spät, jemanden aufhalten. Viel häufiger als 对不起 (das ist für echte Fehler).' },
  { hz: '没关系', py: 'méi guān xi', de: 'macht nichts', emoji: '👌', hint: '没 + 关系 (Beziehung): „hat keine Bedeutung“. Die Antwort auf 对不起 und 不好意思. Und ja – 关系 (guānxi) ist das berühmte Beziehungsnetz!' },
  { hz: '不客气', py: 'bú kè qi', de: 'gern geschehen', emoji: '😊', hint: 'Kennst du schon vom Polizisten in der Kreisstadt! Wörtlich: „Sei nicht förmlich“.' },
  { hz: '客气', py: 'kè qi', de: 'förmlich / höflich', emoji: '🙇', hint: '客 = Gast. 别客气！ = Mach keine Umstände! (Wenn dir jemand Essen nachlegt.) Chinesische Höflichkeit = so tun, als wolle man nichts.' },
  { hz: '欢迎', py: 'huān yíng', de: 'willkommen', emoji: '🎉', hint: '欢 = froh (aus 喜欢!), 迎 = empfangen (辶 – entgegengehen!). 欢迎光临 = Willkommen! – ruft jeder Laden beim Reinkommen.' },
  { hz: '慢走', py: 'màn zǒu', de: 'Komm gut heim! (zum Gast)', emoji: '👋',
    hint: 'Wörtlich „geh langsam“. So verabschiedet der Gastgeber seinen Gast. Man begleitet ihn dabei bis zur Tür – oder bis zum Taxi.' },

  // ---------- 6.3 Verkehr
  { hz: '出租车', py: 'chū zū chē', de: 'Taxi', emoji: '🚕', hint: '出 = hinaus, 租 = mieten, 车 = Wagen: „hinaus-gemieteter Wagen“. Heute bestellt man es meist per App (滴滴 Dīdī).' },
  { hz: '地铁', py: 'dì tiě', de: 'U-Bahn', emoji: '🚇', hint: '地 = Erde + 铁 = Eisen (wie in 高铁). „Erd-Eisen“ = U-Bahn. Pekings U-Bahn hat über 800 km – länger als die von London.' },
  { hz: '打车', py: 'dǎ chē', de: 'ein Taxi nehmen', emoji: '🙋‍♂️', hint: '打 schon wieder (wie in 打电话, 打麻将)! 打 ist das fleißigste Verb Chinas: schlagen, anrufen, spielen, Taxi nehmen …' },
  { hz: '堵车', py: 'dǔ chē', de: 'Stau', emoji: '🚗', hint: '堵 = verstopfen (土 Erde – Erde verstopft den Weg). Ausrede Nr. 1 in Peking für jede Verspätung: 堵车了！' },
  { hz: '停', py: 'tíng', de: 'anhalten / parken', emoji: '🛑', hint: '亻 + 亭 (Pavillon): Ein Mensch hält am Pavillon an. 师傅，前面停！ = Meister, da vorne halten!' },
  { hz: '前面', py: 'qián mian', de: 'vorne / da vorne', emoji: '⬆️', hint: '前 kennst du aus 以前. 面 = Seite/Fläche. 后面 = hinten, 上面 = oben, 下面 = unten.' },
  { hz: '快', py: 'kuài', de: 'schnell', emoji: '⚡', hint: '忄 (Herz) links! Ein schnell klopfendes Herz. Steckt auch in 快乐 (fröhlich) – und in 筷子 (Stäbchen)!' },
  { hz: '慢', py: 'màn', de: 'langsam', emoji: '🐢', hint: 'Auch 忄 (Herz)! Ein ruhiges Herz. 慢慢来 – „langsam, langsam“ – kennst du von Meister Kong.' },

  // ---------- 6.4 Große Mauer
  { hz: '长城', py: 'Cháng chéng', de: 'die Große Mauer', emoji: '🧱',
    hint: '长 = lang, 城 = Mauer (wie in 城墙!). „Die lange Mauer“ – über 20.000 km mit allen Abschnitten. Vom Mond sieht man sie übrigens NICHT.' },
  { hz: '因为', py: 'yīn wèi', de: 'weil', emoji: '💡', hint: 'Fast immer im Doppelpack: 因为…所以… = weil … deshalb … Im Deutschen wäre das doppelt gemoppelt, im Chinesischen ganz normal!' },
  { hz: '所以', py: 'suǒ yǐ', de: 'deshalb / also', emoji: '➡️', hint: '因为下雨，所以我们坐地铁 = Weil es regnet, nehmen wir (deshalb) die U-Bahn.' },
  { hz: '但是', py: 'dàn shì', de: 'aber', emoji: '↔️', hint: 'Etwas formeller als 可是. Im Business: 这个很好，但是有点贵 = Das ist gut, aber etwas teuer.' },
  { hz: '如果', py: 'rú guǒ', de: 'wenn / falls', emoji: '🔀', hint: '如果明天下雨，我们就不去 = Wenn es morgen regnet, gehen wir nicht. Das 就 im zweiten Teil heißt „dann“.' },
  { hz: '应该', py: 'yīng gāi', de: 'sollte(n)', emoji: '☝️', hint: '你应该去长城！ = Du solltest zur Großen Mauer! Im Business oft vorsichtig: 应该没问题 = Sollte kein Problem sein.' },
  { hz: '一定', py: 'yí dìng', de: 'unbedingt / bestimmt', emoji: '✅', hint: '一 wird vor dem 4. Ton zu „yí“. 一定要来！ = Du musst unbedingt kommen! 一定 ist ein Versprechen – benutze es mit Bedacht.' },
  { hz: '有意思', py: 'yǒu yì si', de: 'interessant / spannend', emoji: '🤩', hint: '„Bedeutung haben“ = interessant. 没意思 = langweilig. 中文很有意思！ – das hast du in der Kaiserprüfung schon gesagt!' },

  // ---------- 6.5 Behörden
  { hz: '签证', py: 'qiān zhèng', de: 'Visum', emoji: '🛂', hint: '签 = unterschreiben (⺮ Bambus – früher schrieb man auf Bambusstreifen), 证 = Nachweis (讠). Ein „unterschriebener Nachweis“.' },
  { hz: '办', py: 'bàn', de: 'erledigen', emoji: '🗂️', hint: '力 (Kraft) mit zwei Punkten: Es braucht Kraft, Dinge zu erledigen! 办签证 = Visum beantragen. 办公室 = Büro.' },
  { hz: '填表', py: 'tián biǎo', de: 'Formular ausfüllen', emoji: '📝', hint: '填 = füllen (土 – Erde ins Loch füllen), 表 = Formular/Tabelle (auch Armbanduhr!). Auf chinesischen Ämtern füllst du VIELE 表.' },
  { hz: '签字', py: 'qiān zì', de: 'unterschreiben', emoji: '✍️', hint: '签 unterschreiben + 字 Zeichen. 请在这儿签字 = Bitte hier unterschreiben. Wichtig: Für Verträge reicht in China oft erst der rote Firmenstempel (公章)!' },
  { hz: '排队', py: 'pái duì', de: 'Schlange stehen', emoji: '🧍', hint: '排 = aufreihen (扌Hand), 队 = Gruppe/Team. Auf Ämtern zieht man meist eine Nummer (取号) und wartet, bis sie aufgerufen wird.' },
  { hz: '等', py: 'děng', de: 'warten', emoji: '⏳', hint: '⺮ (Bambus) oben + 寺 (Tempel). 请等一下 = Bitte warten Sie einen Moment. Das hörst du auf Ämtern … oft.' },
  { hz: '地址', py: 'dì zhǐ', de: 'Adresse', emoji: '📮',
    hint: 'Chinesische Adressen gehen vom Großen zum Kleinen: Stadt → Bezirk → Straße → Hausnummer → Wohnung. Genau umgekehrt wie bei uns!' },
  { hz: '照片', py: 'zhào piàn', de: 'Foto', emoji: '🖼️', hint: '照 kennst du aus 护照 und 拍照! 片 = dünne Scheibe. Für Visa braucht man 2 Fotos mit WEISSEM Hintergrund.' },

  // ---------- 6.6 Business
  { hz: '公司', py: 'gōng sī', de: 'Firma', emoji: '🏢', hint: '公 = öffentlich (wie in 公里), 司 = verwalten. 有限公司 = GmbH („Gesellschaft mit begrenzter Haftung“ – fast wörtlich!).' },
  { hz: '经理', py: 'jīng lǐ', de: 'Manager(in)', emoji: '👨‍💼', hint: '总经理 = Geschäftsführer. Man redet Leute mit Nachname + Titel an: 王经理 (Manager Wang), 陈总 (Chef Chen – 总 von 总经理).' },
  { hz: '老板', py: 'lǎo bǎn', de: 'Chef / Inhaber', emoji: '🤵', hint: 'Lockerer als 经理. Im kleinen Laden ruft man den Besitzer einfach 老板！ – auch wenn er 25 ist.' },
  { hz: '名片', py: 'míng piàn', de: 'Visitenkarte', emoji: '🪪', hint: '名 = Name + 片 = Scheibe (wie in 照片). Mit BEIDEN Händen geben und nehmen, kurz lesen, nicht sofort einstecken – und nie draufschreiben!' },
  { hz: '同事', py: 'tóng shì', de: 'Kollege / Kollegin', emoji: '👥', hint: '同 = gleich/zusammen, 事 = Angelegenheit. Leute mit „gleichen Angelegenheiten“.' },
  { hz: '合作', py: 'hé zuò', de: 'zusammenarbeiten / Kooperation', emoji: '🤝', hint: '合 = zusammen (ein Deckel auf einem Mund/Topf), 作 = machen. 合作愉快！ = Auf gute Zusammenarbeit!' },
  { hz: '干杯', py: 'gān bēi', de: 'Prost! (Ex!)', emoji: '🥂',
    hint: 'Wörtlich „trockenes Glas“ – also austrinken! Tipp: Beim Anstoßen hältst du dein Glas TIEFER als das des Chefs. Das zeigt Respekt.' },
  { hz: '贵姓', py: 'guì xìng', de: 'Ihr werter Nachname?', emoji: '🏷️',
    hint: '贵 = teuer/wertvoll (kennst du vom Markt!), 姓 = Familienname (女 + 生 – früher erbte man ihn von der Mutter!). 您贵姓？ = Wie ist Ihr werter Name?' },
);

Object.assign(CHAR_INFO, {
  '岁': { py: 'suì', de: 'Lebensjahr' }, '结': { py: 'jié', de: 'knüpfen' }, '婚': { py: 'hūn', de: 'Ehe' },
  '工': { py: 'gōng', de: 'Arbeit', hint: 'Ein Werkzeug – vielleicht ein Lineal.' }, '作': { py: 'zuò', de: 'machen' },
  '孩': { py: 'hái', de: 'Kind' }, '朋': { py: 'péng', de: 'Freund', hint: 'Zwei Monde (月月) nebeneinander.' }, '友': { py: 'yǒu', de: 'Freund' },
  '认': { py: 'rèn', de: 'erkennen' }, '识': { py: 'shi', de: 'wissen' },
  '烦': { py: 'fán', de: 'lästig' }, '意': { py: 'yì', de: 'Bedeutung, Absicht' }, '思': { py: 'si', de: 'denken' },
  '关': { py: 'guān', de: 'schließen; betreffen' }, '系': { py: 'xi', de: 'verbinden' }, '客': { py: 'kè', de: 'Gast' }, '迎': { py: 'yíng', de: 'empfangen' },
  '出': { py: 'chū', de: 'hinausgehen', hint: 'Zwei Berge übereinander – über die Berge hinaus.' }, '租': { py: 'zū', de: 'mieten' },
  '地': { py: 'dì', de: 'Erde, Boden' }, '堵': { py: 'dǔ', de: 'verstopfen' },
  '长': { py: 'cháng', de: 'lang (cháng) / wachsen (zhǎng)' }, '因': { py: 'yīn', de: 'Ursache' }, '为': { py: 'wèi', de: 'für, wegen' },
  '但': { py: 'dàn', de: 'aber' }, '如': { py: 'rú', de: 'wie, falls' }, '应': { py: 'yīng', de: 'sollen' }, '该': { py: 'gāi', de: 'sollen' },
  '定': { py: 'dìng', de: 'festlegen' },
  '签': { py: 'qiān', de: 'unterschreiben' }, '证': { py: 'zhèng', de: 'Nachweis, Ausweis' }, '填': { py: 'tián', de: 'füllen' },
  '表': { py: 'biǎo', de: 'Formular; Uhr' }, '排': { py: 'pái', de: 'Reihe' }, '队': { py: 'duì', de: 'Team, Schlange' },
  '址': { py: 'zhǐ', de: 'Ort, Stelle' }, '片': { py: 'piàn', de: 'Scheibe, Stück' },
  '司': { py: 'sī', de: 'verwalten' }, '理': { py: 'lǐ', de: 'ordnen, Vernunft' }, '板': { py: 'bǎn', de: 'Brett' },
  '同': { py: 'tóng', de: 'gleich, zusammen' }, '事': { py: 'shì', de: 'Angelegenheit' },
  '合': { py: 'hé', de: 'zusammen, passen', hint: 'Ein Deckel passt genau auf einen Topf.' },
  '干': { py: 'gān', de: 'trocken (gān) / tun (gàn)' }, '杯': { py: 'bēi', de: 'Glas, Becher' },
  '姓': { py: 'xìng', de: 'Familienname', hint: '女 (Frau) + 生 (geboren): Den Namen bekam man von der Mutter.' },
  '帽': { py: 'mào', de: 'Hut, Mütze' }, '师': { py: 'shī', de: 'Lehrer, Meister' }, '傅': { py: 'fu', de: 'Meister (in 师傅)' },
  '纪': { py: 'jì', de: 'Alter; Disziplin' }, '绿': { py: 'lǜ', de: 'grün' }, '钟': { py: 'zhōng', de: 'Uhr, Glocke' },
});

// ---------- Echtes Material
const SUBWAY = `<div class="realia metro">
  <div class="mt-line"><span class="mt-badge">2</span> 地铁2号线</div>
  <div class="mt-row"><span>下一站</span><b>前门</b></div>
  <div class="mt-row"><span>终点站</span><b>西直门</b></div>
  <div class="mt-row mt-small"><span>开往</span>西直门方向 →</div></div>`;
const CARD = `<div class="realia bizcard">
  <div class="bc-co">上海龙腾科技有限公司</div>
  <div class="bc-name">陈明 <small>Chén Míng</small></div>
  <div class="bc-title">总经理</div>
  <div class="bc-line">📞 021-6888-8888 · 📱 139-1688-0808</div>
  <div class="bc-line">📍 上海市浦东新区陆家嘴环路88号</div></div>`;

// ---------- Formular für den Behördengang
const FORM_REG = {
  title: '外国人住宿登记表',
  fields: [
    { hz: '姓名', py: 'xìng míng', de: 'Name' },
    { hz: '国籍', py: 'guó jí', de: 'Staatsangehörigkeit' },
    { hz: '出生日期', py: 'chū shēng rì qī', de: 'Geburtsdatum' },
    { hz: '护照号码', py: 'hù zhào hào mǎ', de: 'Passnummer' },
    { hz: '住址', py: 'zhù zhǐ', de: 'Wohnadresse' },
    { hz: '电话', py: 'diàn huà', de: 'Telefon' },
    { hz: '签字', py: 'qiān zì', de: 'Unterschrift' },
  ],
  tasks: [
    { q: 'deinen Namen', field: 0, value: 'Xiǎo Dé (小德)', tip: '姓名 = 姓 (Familienname) + 名 (Name).' },
    { q: 'dass du Deutsche(r) bist', field: 1, value: '德国', tip: '国籍 – das 国 (Land) hat es verraten!' },
    { q: 'deinen Geburtstag', field: 2, value: '1998年5月3日', tip: '出生日期 – 生 und 日 wie in 生日!' },
    { q: 'deine Passnummer', field: 3, value: 'C01X00T7F', tip: '护照 (Pass) + 号码 (Nummer) – beides kennst du aus Guilin.' },
    { q: 'wo du in Peking wohnst', field: 4, value: '北京市东城区帽儿胡同8号', tip: '住址 – 住 (wohnen) + 址 (wie in 地址).' },
    { q: 'deine Handynummer', field: 5, value: '139 8802 1567', tip: '电话 – das „Elektro-Gespräch“.' },
    { q: 'deine Unterschrift', field: 6, value: '✍️ Xiao De', tip: '签字 – unterschreiben!' },
  ],
};

LESSONS.push(
  {
    id: 'c6l1', chapter: 6, title: 'Die neugierige Nachbarin', emoji: '🏘️', place: '胡同 · Hutong',
    words: ['多大', '岁', '结婚', '工作', '做', '孩子', '朋友', '认识'],
    intro: [
      { who: 'narr', de: 'Peking. 22 Millionen Menschen, aber du wohnst in einem 胡同 (Hutong): einer engen, grauen Gasse mit Hofhäusern, Fahrrädern, Vogelkäfigen und Opas, die in Unterhemden Schach spielen.' },
      { who: 'jie', hz: '小德！欢迎来北京！', py: 'Xiǎo Dé! Huān yíng lái Běi jīng!', de: 'Xiǎo Dé! Willkommen in Peking!' },
      { who: 'narr', de: 'Ā Jié aus Guilin! Er macht ein Praktikum in Peking und hat dir ein Zimmer im Hof seiner Tante besorgt. Kaum stellst du den Rucksack ab, steht eine kleine Frau mit Fächer vor dir.' },
      { who: 'bai', hz: '你多大了？结婚了吗？做什么工作？', py: 'Nǐ duō dà le? Jié hūn le ma? Zuò shén me gōng zuò?', de: 'Wie alt bist du? Verheiratet? Was arbeitest du?' },
      { who: 'narr', de: 'Das ist Bái Dàmā (白大妈, „Tante Bai“), Vorsitzende des Nachbarschaftskomitees. Sie weiß ALLES über ALLE. Alter, Ehe, Kinder, Gehalt: In China sind das ganz normale Smalltalk-Fragen. Nicht persönlich nehmen – sie meint es nett!' },
    ],
    extra: [
      { prompt: '<p>Tante Bai fragt nach deinem <b>Gehalt</b>. Was ist das in China?</p>', opts: ['normaler Smalltalk – ausweichen ist okay', 'eine schwere Beleidigung', 'ein Heiratsantrag', 'eine Steuerprüfung'], explain: 'Ganz normal. Elegant ausweichen: 还可以 (hái kěyǐ) = „Geht so“ – oder lachen und zurückfragen.' },
      { prompt: '<p>Du fragst ein <b>6-jähriges Kind</b> nach seinem Alter. Was sagst du?</p>', opts: ['你几岁？', '您多大年纪？', '你多大？', '你贵姓？'], hz: true, explain: '几 für kleine Zahlen (unter 10) – perfekt für Kinder! 您多大年纪 ist für ältere Menschen.' },
      { prompt: '<div class="big-emoji">🌙🌙</div><p>In <b class="hz-inline">朋</b> (Freund) stehen zwei 月 nebeneinander. Was steckt dahinter?</p>', opts: ['zwei, die zusammengehören', 'zwei Monate Freundschaft', 'zwei Nächte Party', 'Mondfest'], explain: '朋 = zwei Gleiche Seite an Seite. Ursprünglich waren es zwei Muschelketten (Geld!) – Gleichwertige.' },
    ],
    dialogs: [
      { who: 'bai', hz: '你多大了？', py: 'Nǐ duō dà le?', de: 'Wie alt bist du?',
        opts: [{ hz: '我二十八岁。', py: 'Wǒ èr shí bā suì.', de: 'Ich bin 28.' }, { hz: '我很大。', py: 'Wǒ hěn dà.', de: 'Ich bin sehr groß.' }, { hz: '我是二十八。', py: 'Wǒ shì èr shí bā.', de: 'Ich bin die 28.' }] },
      { who: 'bai', hz: '结婚了吗？有孩子吗？', py: 'Jié hūn le ma? Yǒu hái zi ma?', de: 'Verheiratet? Kinder?',
        opts: [{ hz: '还没有！哈哈。', py: 'Hái méi yǒu! Hā ha.', de: 'Noch nicht! Haha.' }, { hz: '我是孩子。', py: 'Wǒ shì hái zi.', de: 'Ich bin ein Kind.' }, { hz: '不客气。', py: 'Bú kè qi.', de: 'Gern geschehen.' }] },
    ],
    listening: [
      { lines: [{ who: 'bai', hz: '我六十五岁。我有两个孩子，一个在北京工作，一个在上海。', py: 'Wǒ liù shí wǔ suì. Wǒ yǒu liǎng ge hái zi, yí ge zài Běi jīng gōng zuò, yí ge zài Shàng hǎi.', de: 'Ich bin 65. Ich habe zwei Kinder, eins arbeitet in Peking, eins in Shanghai.' }],
        q: 'Wie viele Kinder hat Tante Bai?', opts: ['zwei', 'eins', 'drei', 'keine'] },
    ],
    sentences: [
      { hz: '你做什么工作？', py: 'Nǐ zuò shén me gōng zuò?', de: 'Was machst du beruflich?', tiles: ['你', '做', '什么', '工作'] },
      { hz: '认识你很高兴', py: 'Rèn shi nǐ hěn gāo xìng', de: 'Freut mich, dich kennenzulernen.', tiles: ['认识', '你', '很', '高兴'] },
      { hz: '他是我的朋友', py: 'Tā shì wǒ de péng you', de: 'Er ist mein Freund.', tiles: ['他', '是', '我', '的', '朋友'] },
    ],
    write: ['工', '友'],
    speak: [{ hz: '我二十八岁。', py: 'Wǒ èr shí bā suì.', de: 'Ich bin 28.' }, { hz: '你做什么工作？', py: 'Nǐ zuò shén me gōng zuò?', de: 'Was machst du beruflich?' }, '认识', '朋友'],
    outro: [
      { who: 'bai', hz: '没结婚？我有一个侄女……', py: 'Méi jié hūn? Wǒ yǒu yí ge zhí nǚ……', de: 'Nicht verheiratet? Ich habe da eine Nichte …' },
      { who: 'narr', de: 'Ā Jié zieht dich lachend weg, bevor Tante Bai das Handy mit Fotos zückt. „Sie verkuppelt jeden. JEDEN.“ Heute Abend lädt sie euch trotzdem zum Essen ein – und da gelten ganz besondere Regeln.' },
    ],
  },
  {
    id: 'c6l2', chapter: 6, title: 'Höflichkeit am Esstisch', emoji: '🙇', place: '四合院 · Hofhaus',
    words: ['您', '麻烦', '不好意思', '没关系', '不客气', '客气', '欢迎', '慢走'],
    intro: [
      { who: 'narr', de: 'Das Hofhaus von Tante Bai: vier Gebäude um einen Innenhof, ein Granatapfelbaum, ein Käfig mit einer Lerche, die schöner singt als du je wirst.' },
      { who: 'bai', hz: '欢迎欢迎！别客气，吃吧！', py: 'Huān yíng huān yíng! Bié kè qi, chī ba!', de: 'Willkommen, willkommen! Keine Umstände, iss!' },
      { who: 'narr', de: 'Chinesische Höflichkeit ist ein Tanz: Der Gastgeber drängt, der Gast lehnt ab, der Gastgeber drängt mehr, der Gast nimmt an. Wer beim ersten Angebot „Ja!“ sagt, wirkt gierig. Wer nie annimmt, beleidigt.' },
      { who: 'narr', de: 'Und ab jetzt neu: 您 – das höfliche „Sie“. Es ist 你 mit einem HERZ (心) darunter. Für Ältere, Chefs, Kunden.' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🎁</div><p>Welches Geschenk ist in China <b>TABU</b>?</p>', opts: ['eine Uhr (送钟)', 'Tee', 'Obst', 'Schokolade aus Deutschland'], explain: '送钟 (sòng zhōng, „eine Uhr schenken“) klingt wie 送终 – „jemanden in den Tod begleiten“. Auch Regenschirme sind heikel: 伞 sǎn klingt wie 散 „trennen“.' },
      { prompt: '<p>Du gibst Tante Bai ein Geschenk. Sie sagt: „不用不用！“ (Nicht nötig!). Was tust du?</p>', opts: ['es nochmal anbieten – mit beiden Händen', 'es wieder einpacken', 'beleidigt gehen', 'es selbst essen'], explain: 'Ablehnen gehört zum Ritual! Nochmal anbieten, gerne zwei-, dreimal. Mit BEIDEN Händen. Und: Geschenke werden meist nicht vor dem Schenkenden ausgepackt.' },
      { prompt: '<p>Wann sagst du <b class="hz-inline">对不起</b>, wann <b class="hz-inline">不好意思</b>?</p>', opts: ['对不起 = echter Fehler, 不好意思 = kleine Peinlichkeit', 'beides ist gleich', '对不起 = höflicher', '不好意思 = nur zu Kindern'], explain: 'Jemanden kurz anrempeln: 不好意思. Das Auto des Chefs zerkratzt: 对不起！' },
      { prompt: '<div class="big-emoji">❤️</div><p>Was steckt unter <b class="hz-inline">您</b>?</p>', opts: ['心 – ein Herz', '口 – ein Mund', '木 – ein Baum', '人 – ein Mensch'], explain: '您 = 你 + 心. „Du – mit Herz/Respekt“. Im Business sprichst du Kunden und Chefs IMMER mit 您 an.' },
    ],
    dialogs: [
      { who: 'bai', hz: '再吃一点！别客气！', py: 'Zài chī yì diǎn! Bié kè qi!', de: 'Iss noch was! Keine Umstände!', note: 'Erste Runde. Du bist eigentlich noch hungrig …',
        opts: [{ hz: '不用不用，太麻烦您了！', py: 'Bú yòng bú yòng, tài má fan nín le!', de: 'Nicht nötig, das macht Ihnen zu viele Umstände!' }, { hz: '好！再来三碗！', py: 'Hǎo! Zài lái sān wǎn!', de: 'Ja! Noch drei Schalen!' }, { hz: '我不吃。', py: 'Wǒ bù chī.', de: 'Ich esse nicht.' }] },
      { who: 'you', hz: '不好意思，我来晚了。', py: 'Bù hǎo yì si, wǒ lái wǎn le.', de: 'Entschuldigung, ich bin zu spät.', note: 'Ā Jié kommt 10 Minuten zu spät. Was sagt Tante Bai freundlich?',
        opts: [{ hz: '没关系！坐吧！', py: 'Méi guān xi! Zuò ba!', de: 'Macht nichts! Setz dich!' }, { hz: '不客气！', py: 'Bú kè qi!', de: 'Gern geschehen!' }, { hz: '慢走！', py: 'Màn zǒu!', de: 'Komm gut heim!' }] },
      { who: 'you', hz: '谢谢您，我走了！', py: 'Xiè xie nín, wǒ zǒu le!', de: 'Danke Ihnen, ich gehe jetzt!', note: 'Was sagt die Gastgeberin zum Abschied?',
        opts: [{ hz: '慢走！欢迎再来！', py: 'Màn zǒu! Huān yíng zài lái!', de: 'Komm gut heim! Gern wieder!' }, { hz: '欢迎光临！', py: 'Huān yíng guāng lín!', de: 'Willkommen! (falsch – das sagt man beim KOMMEN)' }, { hz: '对不起！', py: 'Duì bu qǐ!', de: 'Tut mir leid!' }] },
    ],
    listening: [
      { lines: [{ who: 'you', hz: '麻烦您，能不能给我一杯水？', py: 'Má fan nín, néng bu néng gěi wǒ yì bēi shuǐ?', de: 'Dürfte ich Sie bemühen – könnten Sie mir ein Glas Wasser geben?' }, { who: 'bai', hz: '不客气，不客气！', py: 'Bú kè qi, bú kè qi!', de: 'Gerne, gerne!' }],
        q: 'Worum bittest du?', opts: ['ein Glas Wasser', 'eine Schale Reis', 'ein Taxi', 'ein Foto'] },
    ],
    sentences: [
      { hz: '不好意思，麻烦您', py: 'Bù hǎo yì si, má fan nín', de: 'Entschuldigung, darf ich Sie bemühen …', tiles: ['不好意思', '麻烦', '您'] },
      { hz: '欢迎来北京', py: 'Huān yíng lái Běi jīng', de: 'Willkommen in Peking.', tiles: ['欢迎', '来', '北京'] },
      { hz: '您太客气了', py: 'Nín tài kè qi le', de: 'Sie sind zu freundlich.', tiles: ['您', '太', '客气', '了'] },
    ],
    write: ['您', '客'],
    speak: [{ hz: '您好！', py: 'Nín hǎo!', de: 'Guten Tag! (höflich)' }, { hz: '麻烦您了！', py: 'Má fan nín le!', de: 'Vielen Dank für Ihre Mühe!' }, '不好意思', '没关系', { hz: '您太客气了！', py: 'Nín tài kè qi le!', de: 'Sie sind zu freundlich!' }],
    outro: [
      { who: 'narr', de: 'Am Ende hast du dreimal abgelehnt und viermal nachgenommen. Perfekte Quote. Tante Bai ist entzückt und erzählt dem halben Hutong, dass „der Deutsche“ Manieren hat.' },
      { who: 'jie', hz: '明天我们打车去长城！', py: 'Míng tiān wǒ men dǎ chē qù Cháng chéng!', de: 'Morgen nehmen wir ein Taxi zur Großen Mauer!' },
    ],
  },
  {
    id: 'c6l3', chapter: 6, title: 'Taxifahrt mit Meister Zhao', emoji: '🚕', place: '出租车上 · Im Taxi',
    words: ['出租车', '地铁', '打车', '堵车', '停', '前面', '快', '慢'],
    intro: [
      { who: 'narr', de: 'Pekinger Taxifahrer sind legendär: Sie kennen jede Gasse, haben zu ALLEM eine Meinung und reden ohne Pause – mit dem typischen Pekinger „r“, das jedes Wort rollen lässt.' },
      { who: 'taxi', hz: '去哪儿啊？', py: 'Qù nǎr a?', de: 'Wohin soll’s gehen?' },
      { who: 'narr', de: 'Hörst du das „r“ in 哪儿 (nǎr)? Das ist Pekinger Dialekt. Im Süden sagte man 哪里. Fahrer, Handwerker und Köche spricht man übrigens mit 师傅 (shīfu, „Meister“) an.' },
      { who: 'you', hz: '师傅，去长城。', py: 'Shī fu, qù Cháng chéng.', de: 'Meister, zur Großen Mauer.' },
    ],
    extra: [
      { prompt: `${SUBWAY}<p>🔍 Welche U-Bahn-Linie ist das?</p>`, opts: ['Linie 2', 'Linie 22', 'Linie 10', 'Linie 1'], explain: '地铁2号线 = U-Bahn Linie 2 (号线 = Liniennummer). Die Linie 2 fährt im Kreis – genau dort, wo früher die Stadtmauer stand!' },
      { prompt: `${SUBWAY}<p>🔍 Wie heißt die NÄCHSTE Station?</p>`, opts: ['前门 Qiánmén', '西直门 Xīzhímén', 'Linie 2', '开往'], explain: '下一站 = nächste Station (下 = als Nächstes, wie in 下个月!). 终点站 = Endstation. 门 = Tor – Peking hatte viele Stadttore.' },
      { prompt: '<div class="big-emoji">💓</div><p><b class="hz-inline">快</b> und <b class="hz-inline">慢</b> haben dasselbe Radikal. Welches?</p>', opts: ['忄 – Herz', '辶 – gehen', '车 – Wagen', '口 – Mund'], explain: 'Schnelles Herz = 快, ruhiges Herz = 慢. Gefühle UND Tempo kommen im Chinesischen aus dem Herzen!' },
    ],
    dialogs: [
      { who: 'taxi', hz: '堵车了！坐地铁更快。', py: 'Dǔ chē le! Zuò dì tiě gèng kuài.', de: 'Stau! Mit der U-Bahn wär’s schneller.',
        opts: [{ hz: '没关系，我们不着急。', py: 'Méi guān xi, wǒ men bù zháo jí.', de: 'Macht nichts, wir haben’s nicht eilig.' }, { hz: '我是地铁。', py: 'Wǒ shì dì tiě.', de: 'Ich bin die U-Bahn.' }, { hz: '慢走！', py: 'Màn zǒu!', de: 'Komm gut heim!' }] },
      { who: 'taxi', hz: '到了！在哪儿停？', py: 'Dào le! Zài nǎr tíng?', de: 'Da sind wir! Wo soll ich halten?',
        opts: [{ hz: '前面停，谢谢师傅！', py: 'Qián mian tíng, xiè xie shī fu!', de: 'Da vorne halten, danke, Meister!' }, { hz: '快一点！', py: 'Kuài yì diǎn!', de: 'Schneller!' }, { hz: '我很慢。', py: 'Wǒ hěn màn.', de: 'Ich bin sehr langsam.' }] },
    ],
    listening: [
      { lines: [{ who: 'taxi', hz: '北京堵车太厉害了！我开车开了三十年，每天都堵！', py: 'Běi jīng dǔ chē tài lì hai le! Wǒ kāi chē kāi le sān shí nián, měi tiān dōu dǔ!', de: 'Pekings Staus sind der Wahnsinn! Ich fahre seit 30 Jahren, und jeden Tag Stau!' }],
        q: 'Wie lange fährt Meister Zhao schon Taxi?', opts: ['30 Jahre', '3 Jahre', '13 Jahre', '30 Tage'] },
    ],
    sentences: [
      { hz: '师傅，前面停', py: 'Shī fu, qián mian tíng', de: 'Meister, da vorne halten.', tiles: ['师傅', '前面', '停'] },
      { hz: '坐地铁比打车快', py: 'Zuò dì tiě bǐ dǎ chē kuài', de: 'U-Bahn ist schneller als Taxi.', tiles: ['坐', '地铁', '比', '打车', '快'] },
      { hz: '请开慢一点', py: 'Qǐng kāi màn yì diǎn', de: 'Bitte fahren Sie etwas langsamer.', tiles: ['请', '开', '慢', '一点'] },
    ],
    write: ['快', '慢'],
    speak: [{ hz: '师傅，前面停！', py: 'Shī fu, qián mian tíng!', de: 'Meister, da vorne halten!' }, { hz: '请开慢一点。', py: 'Qǐng kāi màn yì diǎn.', de: 'Bitte etwas langsamer fahren.' }, '堵车', '地铁'],
    outro: [
      { who: 'taxi', hz: '不到长城非好汉！', py: 'Bú dào Cháng chéng fēi hǎo hàn!', de: 'Wer nicht auf der Großen Mauer war, ist kein echter Held!' },
      { who: 'narr', de: 'Ein berühmter Spruch von Mao Zedong – und auf jedem zweiten T-Shirt am Fuß der Mauer gedruckt. Meister Zhao zwinkert: „Handeln nicht vergessen!“' },
    ],
  },
  {
    id: 'c6l4', chapter: 6, title: 'Auf der Großen Mauer', emoji: '🧱', place: '慕田峪长城 · Große Mauer',
    words: ['长城', '因为', '所以', '但是', '如果', '应该', '一定', '有意思'],
    intro: [
      { who: 'narr', de: 'Die Mauer schlängelt sich über grüne Bergrücken bis zum Horizont, Wachtürme wie Perlen auf einer Kette. 2.000 Stufen nach oben. Deine Beine protestieren auf Deutsch, deine Lunge auf Chinesisch.' },
      { who: 'jie', hz: '因为今天人少，所以很舒服！', py: 'Yīn wèi jīn tiān rén shǎo, suǒ yǐ hěn shū fu!', de: 'Weil heute wenig Leute da sind, ist es total angenehm!' },
      { who: 'narr', de: 'Zeit für Bindewörter: weil, deshalb, aber, wenn. Damit wirst du vom Wörter-Sager zum Erklärer – genau das brauchst du später in Meetings.' },
      { who: 'narr', de: 'Merke: 因为…所以… ist im Chinesischen ein Paar – beide Hälften werden gesagt. Doppelt gemoppelt? Für Chinesen klingt es nur so richtig rund.' },
    ],
    haggle: { who: 'xiaofan', item: '帽子', itemPy: 'mào zi', itemDe: 'Mütze', emoji: '🧢', start: 120, floor: 30 },
    extra: [
      { prompt: '<p>Bau den Satz: <b>„Weil es regnet, nehmen wir die U-Bahn.“</b></p>', opts: ['因为下雨，所以我们坐地铁', '所以下雨，因为我们坐地铁', '因为我们坐地铁，所以下雨', '下雨因为，坐地铁所以'], hz: true, explain: '因为 + Grund, 所以 + Folge. Und an der Mauer verkaufen Händler Mützen …' },
      { prompt: '<div class="big-emoji">🧢💚</div><p>Warum trägt in China NIEMAND eine <b>grüne Mütze</b> (绿帽子)?</p>', opts: ['戴绿帽子 = „betrogen werden“', 'Grün ist die Farbe der Polizei', 'grüne Farbe ist verboten', 'Grün bringt Regen'], explain: '戴绿帽子 („einen grünen Hut tragen“) heißt: Dein Partner geht fremd. Beim Souvenirkauf also lieber Rot wählen!' },
      { prompt: '<p>Was heißt <b class="hz-inline">如果明天下雨，我们就不去</b>?</p>', opts: ['Wenn es morgen regnet, gehen wir nicht.', 'Weil es morgen regnet, gehen wir.', 'Morgen regnet es nicht.', 'Wir gehen morgen in den Regen.'], explain: '如果 … 就 … = wenn … dann …' },
    ],
    dialogs: [
      { who: 'jie', hz: '你觉得长城怎么样？', py: 'Nǐ jué de Cháng chéng zěn me yàng?', de: 'Wie findest du die Große Mauer?',
        opts: [{ hz: '很有意思，但是我很累！', py: 'Hěn yǒu yì si, dàn shì wǒ hěn lèi!', de: 'Sehr spannend, aber ich bin fertig!' }, { hz: '因为所以。', py: 'Yīn wèi suǒ yǐ.', de: 'Weil deshalb.' }, { hz: '我是长城。', py: 'Wǒ shì Cháng chéng.', de: 'Ich bin die Mauer.' }] },
      { who: 'jie', hz: '如果有时间，你应该去故宫。', py: 'Rú guǒ yǒu shí jiān, nǐ yīng gāi qù Gù gōng.', de: 'Wenn du Zeit hast, solltest du zur Verbotenen Stadt.',
        opts: [{ hz: '好，我一定去！', py: 'Hǎo, wǒ yí dìng qù!', de: 'Okay, da gehe ich unbedingt hin!' }, { hz: '我没有长城。', py: 'Wǒ méi yǒu Cháng chéng.', de: 'Ich habe keine Mauer.' }, { hz: '不好意思。', py: 'Bù hǎo yì si.', de: 'Entschuldigung.' }] },
    ],
    listening: [
      { lines: [{ who: 'jie', hz: '因为长城太长了，所以我们只走了一个小时。但是风景非常漂亮！', py: 'Yīn wèi Cháng chéng tài cháng le, suǒ yǐ wǒ men zhǐ zǒu le yí ge xiǎo shí. Dàn shì fēng jǐng fēi cháng piào liang!', de: 'Weil die Mauer so lang ist, sind wir nur eine Stunde gelaufen. Aber die Aussicht ist wunderschön!' }],
        q: 'Warum seid ihr nur eine Stunde gelaufen?', opts: ['Weil die Mauer zu lang ist', 'Weil es regnet', 'Weil Ā Jié müde ist', 'Weil es zu teuer ist'] },
    ],
    sentences: [
      { hz: '因为下雨，所以我们坐地铁', py: 'Yīn wèi xià yǔ, suǒ yǐ wǒ men zuò dì tiě', de: 'Weil es regnet, nehmen wir die U-Bahn.', tiles: ['因为', '下雨', '所以', '我们', '坐', '地铁'] },
      { hz: '长城很长，但是很漂亮', py: 'Cháng chéng hěn cháng, dàn shì hěn piào liang', de: 'Die Mauer ist sehr lang, aber sehr schön.', tiles: ['长城', '很', '长', '但是', '很', '漂亮'] },
      { hz: '你一定要来', py: 'Nǐ yí dìng yào lái', de: 'Du musst unbedingt kommen.', tiles: ['你', '一定', '要', '来'] },
    ],
    write: ['长', '定'],
    speak: [{ hz: '因为我很累，所以我想休息。', py: 'Yīn wèi wǒ hěn lèi, suǒ yǐ wǒ xiǎng xiū xi.', de: 'Weil ich müde bin, möchte ich mich ausruhen.' }, { hz: '长城非常有意思！', py: 'Cháng chéng fēi cháng yǒu yì si!', de: 'Die Große Mauer ist super spannend!' }, '一定', '应该'],
    outro: [
      { who: 'narr', de: 'Oben auf dem höchsten Turm piept Ā Jiés Handy. Er wird blass. „Die Polizei! Du musst dich anmelden – Ausländer, die privat wohnen, müssen sich innerhalb von 24 Stunden registrieren. Das hat Tante Bai vergessen!“' },
      { who: 'jie', hz: '别担心，明天我们去派出所。', py: 'Bié dān xīn, míng tiān wǒ men qù pài chū suǒ.', de: 'Keine Sorge, morgen gehen wir zur Polizeistation.' },
    ],
  },
  {
    id: 'c6l5', chapter: 6, title: 'Behördengang', emoji: '🛂', place: '派出所 · Polizeistation',
    words: ['签证', '办', '填表', '签字', '排队', '等', '地址', '照片'],
    intro: [
      { who: 'narr', de: 'Die Polizeistation (派出所) im Hutong: Neonlicht, eine Nummernmaschine, ein Ventilator, der seit 1995 brummt. Ein Bildschirm zeigt: 请A027号到3号窗口.' },
      { who: 'amt', hz: '您好，您办什么？', py: 'Nín hǎo, nín bàn shén me?', de: 'Guten Tag, was möchten Sie erledigen?' },
      { who: 'narr', de: 'Behörden in China: Alles geht über Formulare (表), Fotos, Kopien und Stempel. Gute Nachricht: Die Beamtin ist freundlich und hat Zeit. Schlechte Nachricht: Das Formular ist nur auf Chinesisch.' },
    ],
    form: FORM_REG,
    extra: [
      { prompt: '<p>Chinesische Adressen gehen …</p>', opts: ['vom Großen zum Kleinen (Stadt → Hausnummer)', 'vom Kleinen zum Großen (wie bei uns)', 'alphabetisch', 'nach Postleitzahl'], explain: '北京市 (Stadt) → 东城区 (Bezirk) → 帽儿胡同 (Gasse) → 8号 (Nummer). Wie beim Datum: 年 → 月 → 日.' },
      { prompt: '<p>Was ist bei einem chinesischen Namen wie <b class="hz-inline">王小明</b> der Familienname?</p>', opts: ['王 – er steht zuerst', '明 – er steht zuletzt', '小明', 'Es gibt keinen'], explain: 'Familienname ZUERST: 王 Wáng. Deshalb heißt Oma Wang 王奶奶 und Chef Chen 陈总. Mit 您贵姓？ fragst du danach.' },
      { prompt: '<p>Die Beamtin sagt: <b class="hz-inline">请等一下</b>. Was tust du?</p>', opts: ['kurz warten', 'unterschreiben', 'gehen', 'ein Foto machen'], explain: '请等一下 = Bitte warten Sie einen Moment. 一下 macht ein Verb kurz und freundlich.' },
    ],
    dialogs: [
      { who: 'amt', hz: '您办什么？', py: 'Nín bàn shén me?', de: 'Was möchten Sie erledigen?',
        opts: [{ hz: '我要办住宿登记。', py: 'Wǒ yào bàn zhù sù dēng jì.', de: 'Ich möchte die Wohnsitz-Anmeldung machen.' }, { hz: '我要办火锅。', py: 'Wǒ yào bàn huǒ guō.', de: 'Ich möchte einen Hotpot erledigen.' }, { hz: '我是签证。', py: 'Wǒ shì qiān zhèng.', de: 'Ich bin ein Visum.' }] },
      { who: 'amt', hz: '请给我您的护照和两张照片。', py: 'Qǐng gěi wǒ nín de hù zhào hé liǎng zhāng zhào piàn.', de: 'Bitte geben Sie mir Ihren Pass und zwei Fotos.',
        opts: [{ hz: '好的，给您。', py: 'Hǎo de, gěi nín.', de: 'Gerne, bitte sehr.' }, { hz: '我没有脸。', py: 'Wǒ méi yǒu liǎn.', de: 'Ich habe kein Gesicht.' }, { hz: '干杯！', py: 'Gān bēi!', de: 'Prost!' }] },
    ],
    listening: [
      { lines: [{ who: 'amt', hz: '请先排队，填表。然后在这儿签字。等十分钟就好了。', py: 'Qǐng xiān pái duì, tián biǎo. Rán hòu zài zhè lǐ qiān zì. Děng shí fēn zhōng jiù hǎo le.', de: 'Bitte erst anstellen, Formular ausfüllen. Dann hier unterschreiben. Zehn Minuten warten, dann ist es fertig.' }],
        q: 'Wie lange musst du am Ende warten?', opts: ['10 Minuten', '10 Tage', '1 Stunde', 'gar nicht'] },
    ],
    sentences: [
      { hz: '请在这里签字', py: 'Qǐng zài zhè lǐ qiān zì', de: 'Bitte hier unterschreiben.', tiles: ['请', '在', '这里', '签字'] },
      { hz: '我要办签证', py: 'Wǒ yào bàn qiān zhèng', de: 'Ich möchte ein Visum beantragen.', tiles: ['我', '要', '办', '签证'] },
      { hz: '请您等一下', py: 'Qǐng nín děng yí xià', de: 'Bitte warten Sie einen Moment.', tiles: ['请', '您', '等', '一下'] },
    ],
    write: ['办', '表'],
    speak: [{ hz: '我要办签证。', py: 'Wǒ yào bàn qiān zhèng.', de: 'Ich möchte ein Visum beantragen.' }, { hz: '在哪里签字？', py: 'Zài nǎ lǐ qiān zì?', de: 'Wo unterschreibe ich?' }, '填表', '排队'],
    outro: [
      { who: 'amt', hz: '好了！欢迎来北京。', py: 'Hǎo le! Huān yíng lái Běi jīng.', de: 'Fertig! Willkommen in Peking.' },
      { who: 'narr', de: 'Ein roter Stempel – KLONK – und du bist offiziell gemeldet. Draußen wartet Ā Jié mit Neuigkeiten: Sein Chef will dich kennenlernen. „Heute Abend. Geschäftsessen. Zieh ein Hemd an!“' },
    ],
  },
  {
    id: 'c6l6', chapter: 6, title: 'Visitenkarten & Geschäftsessen', emoji: '💼', place: '饭店包间 · Separee im Restaurant',
    words: ['公司', '经理', '老板', '名片', '同事', '合作', '干杯', '贵姓'],
    intro: [
      { who: 'narr', de: 'Ein separater Raum (包间) in einem Pekinger Restaurant. Runder Tisch, drehbare Glasplatte in der Mitte, zwölf Gedecke. Der wichtigste Gast sitzt mit Blick zur Tür – der Gastgeber daneben.' },
      { who: 'chen', hz: '你好！我是陈明。这是我的名片。', py: 'Nǐ hǎo! Wǒ shì Chén Míng. Zhè shì wǒ de míng piàn.', de: 'Hallo! Ich bin Chen Ming. Das ist meine Visitenkarte.' },
      { who: 'narr', de: 'Er überreicht die Karte mit BEIDEN Händen, Schrift zu dir gedreht. Du nimmst sie mit beiden Händen, liest sie aufmerksam – und legst sie vor dich auf den Tisch. Nicht in die Hosentasche!' },
      { who: 'jie', hz: '陈总是我们公司的总经理。', py: 'Chén zǒng shì wǒ men gōng sī de zǒng jīng lǐ.', de: 'Herr Chen ist der Geschäftsführer unserer Firma.' },
      { who: 'narr', de: '陈总 – „Chef Chen“. Nachname + Titel ist die Standard-Anrede im Business. Vornamen? Kaum. Und das Bankett ist kein Spaß: Hier wird getestet, ob man DIR vertrauen kann.' },
    ],
    extra: [
      { prompt: `${CARD}<p>🔍 In welcher Stadt sitzt die Firma?</p>`, opts: ['Shanghai', 'Peking', 'Chengdu', 'Guilin'], explain: '上海 = Shanghai (in 上海龙腾科技有限公司 UND in der Adresse 上海市). 有限公司 = GmbH. 龙腾 = „Aufsteigender Drache“.' },
      { prompt: `${CARD}<p>🔍 Welche Position hat Herr Chen?</p>`, opts: ['Geschäftsführer (总经理)', 'Kollege (同事)', 'Fahrer (师傅)', 'Student'], explain: '总经理 = General Manager / Geschäftsführer. Deshalb: 陈总.' },
      { prompt: '<div class="big-emoji">🪪</div><p>Du bekommst eine Visitenkarte. Was ist ein <b>Fauxpas</b>?</p>', opts: ['sofort in die Hosentasche stecken', 'mit beiden Händen nehmen', 'kurz lesen', 'vor dich auf den Tisch legen'], explain: 'Die Karte IST die Person. Hosentasche (Sitzfläche!) oder Drauf-Kritzeln wäre respektlos.' },
      { prompt: '<div class="big-emoji">🥂</div><p>Ihr stoßt an. Wie hältst du dein Glas?</p>', opts: ['etwas TIEFER als das Glas von 陈总', 'höher als seins', 'gar nicht anstoßen', 'auf den Tisch klopfen'], explain: 'Tieferes Glas = Respekt vor dem Ranghöheren. Manche Gäste „unterbieten“ sich gegenseitig, bis die Gläser fast den Tisch berühren. 😄' },
    ],
    dialogs: [
      { who: 'chen', hz: '您贵姓？', py: 'Nín guì xìng?', de: 'Wie ist Ihr werter Name?',
        opts: [{ hz: '我姓德，叫小德。', py: 'Wǒ xìng Dé, jiào Xiǎo Dé.', de: 'Mein Nachname ist De, ich heiße Xiao De.' }, { hz: '我很贵。', py: 'Wǒ hěn guì.', de: 'Ich bin sehr teuer.' }, { hz: '您贵姓？', py: 'Nín guì xìng?', de: 'Wie ist Ihr werter Name?' }] },
      { who: 'chen', hz: '希望我们以后可以合作！', py: 'Xī wàng wǒ men yǐ hòu kě yǐ hé zuò!', de: 'Ich hoffe, wir können künftig zusammenarbeiten!',
        opts: [{ hz: '我也希望！合作愉快！', py: 'Wǒ yě xī wàng! Hé zuò yú kuài!', de: 'Das hoffe ich auch! Auf gute Zusammenarbeit!' }, { hz: '我不合作。', py: 'Wǒ bù hé zuò.', de: 'Ich arbeite nicht zusammen.' }, { hz: '老板，买单！', py: 'Lǎo bǎn, mǎi dān!', de: 'Chef, die Rechnung!' }] },
    ],
    listening: [
      { lines: [{ who: 'chen', hz: '我们公司在上海，有三百多个同事。下个月你来上海，我们一起开会。', py: 'Wǒ men gōng sī zài Shàng hǎi, yǒu sān bǎi duō ge tóng shì. Xià ge yuè nǐ lái Shàng hǎi, wǒ men yì qǐ kāi huì.', de: 'Unsere Firma ist in Shanghai und hat über 300 Mitarbeiter. Nächsten Monat kommst du nach Shanghai, dann haben wir ein Meeting.' }],
        q: 'Was schlägt Herr Chen vor?', opts: ['nächsten Monat ein Meeting in Shanghai', 'morgen Hotpot in Peking', 'ein Visum beantragen', 'Mahjong spielen'] },
    ],
    sentences: [
      { hz: '这是我的名片', py: 'Zhè shì wǒ de míng piàn', de: 'Das ist meine Visitenkarte.', tiles: ['这', '是', '我', '的', '名片'] },
      { hz: '他是我的同事', py: 'Tā shì wǒ de tóng shì', de: 'Er ist mein Kollege.', tiles: ['他', '是', '我', '的', '同事'] },
      { hz: '我们公司很大', py: 'Wǒ men gōng sī hěn dà', de: 'Unsere Firma ist sehr groß.', tiles: ['我们', '公司', '很', '大'] },
    ],
    write: ['司', '合'],
    speak: [{ hz: '这是我的名片。', py: 'Zhè shì wǒ de míng piàn.', de: 'Das ist meine Visitenkarte.' }, { hz: '您贵姓？', py: 'Nín guì xìng?', de: 'Wie ist Ihr werter Name?' }, { hz: '合作愉快！', py: 'Hé zuò yú kuài!', de: 'Auf gute Zusammenarbeit!' }, '干杯'],
    outro: [
      { who: 'chen', hz: '来，大家干杯！', py: 'Lái, dà jiā gān bēi!', de: 'Kommt, alle zusammen: Prost!' },
      { who: 'narr', de: 'Das ist erst der Anfang. Im Business-Bankett folgt Toast auf Toast – und jeder erwartet ein paar Worte von dir.' },
    ],
  },
  {
    id: 'c6boss', chapter: 6, title: 'BOSS: Das große Bankett', emoji: '🥂', place: '宴会厅 · Bankettsaal', boss: true,
    words: [],
    arcade: { goal: 24, time: 90, title: 'Bankett-Marathon', icon: '🥂', unit: 'Toasts', iconOff: '🍶' },
    intro: [
      { who: 'narr', de: 'Zwölf Gänge. Pekingente, die vor deinen Augen tranchiert wird. Und Baijiu (白酒) – Hirseschnaps mit 52 Prozent, der riecht wie Ananas und brennt wie Sichuan.' },
      { who: 'chen', hz: '小德，你说几句吧！', py: 'Xiǎo Dé, nǐ shuō jǐ jù ba!', de: 'Xiǎo Dé, sag doch ein paar Worte!' },
      { who: 'narr', de: 'Erst testet dich jeder am Tisch mit einer Frage – dann musst du einen echten Trinkspruch halten. ⏱️ 90 Sekunden, 🥂 24 Toasts. 加油！' },
    ],
    mid: [
      { who: 'narr', de: '🥂🥂🥂 Alle Gläser sind erhoben. Zwölf Augenpaare schauen dich an. Jetzt: Dein Trinkspruch – höflich, mit 您, so wie du es gelernt hast.' },
    ],
    bossWrite: ['您'],
    finale: [
      { hz: '陈总，各位，晚上好！', py: 'Chén zǒng, gè wèi, wǎn shang hǎo!', de: 'Herr Chen, verehrte Anwesende, guten Abend!' },
      { hz: '非常感谢您的欢迎。', py: 'Fēi cháng gǎn xiè nín de huān yíng.', de: 'Herzlichen Dank für Ihren Empfang.' },
      { hz: '认识大家，我很高兴。', py: 'Rèn shi dà jiā, wǒ hěn gāo xìng.', de: 'Es freut mich sehr, Sie alle kennenzulernen.' },
      { hz: '希望我们以后合作愉快！', py: 'Xī wàng wǒ men yǐ hòu hé zuò yú kuài!', de: 'Auf eine erfolgreiche Zusammenarbeit!' },
      { hz: '干杯！', py: 'Gān bēi!', de: 'Prost!' },
    ],
    outro: [
      { who: 'chen', hz: '好！说得好！小德，下个月来上海，我们公司欢迎你！', py: 'Hǎo! Shuō de hǎo! Xiǎo Dé, xià ge yuè lái Shàng hǎi, wǒ men gōng sī huān yíng nǐ!', de: 'Bravo! Gut gesprochen! Xiǎo Dé, komm nächsten Monat nach Shanghai – unsere Firma heißt dich willkommen!' },
      { who: 'narr', de: 'Ein Praktikum. In Shanghai. Bei einer Tech-Firma. Ā Jié umarmt dich, Tante Bai (die irgendwie auch da ist?!) weint vor Rührung und zeigt dir ein Foto ihrer Nichte.' },
      { who: 'narr', de: 'Kapitel 6 geschafft! 🎉 Letzter Halt: 上海 Shànghǎi – Business-Chinesisch: Meetings, E-Mails, Präsentationen, Verhandeln.' },
    ],
    next: 'Letzter Halt: 上海 Shànghǎi – Meetings, E-Mails, Präsentationen & Verhandeln!',
  },
);
