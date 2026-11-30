// =====================================================================
//  Kapitel 2 · 县城 Xiànchéng – die Kreisstadt
// =====================================================================

CHAPTERS[1].playable = true;
CHAPTERS[1].theme = { deco: ['🏢', '🛵', '🍉', '🚌', '🕰️', '🏪', '🚦', '🚉'], bg: 'rgba(242,165,65,.10)' };
CHAPTERS[0].theme = { deco: ['⛰️', '🌾', '🐓', '🌳', '🏞️', '⛰️', '🎋', '🏮'], bg: 'rgba(42,157,143,.12)' };

Object.assign(CAST, {
  mei:   { name: 'Xiǎo Měi',  hz: '小美',   emoji: '👧', color: '#d6336c', pitch: 1.3 },
  liu:   { name: 'Liú Āyí',   hz: '刘阿姨', emoji: '👩', color: '#e8590c', pitch: 1.05 },
  siji:  { name: 'Busfahrer', hz: '司机',   emoji: '👨‍✈️', color: '#495057', pitch: 0.7 },
  jing:  { name: 'Polizist',  hz: '警察',   emoji: '👮', color: '#1971c2', pitch: 0.8 },
  laoye: { name: 'Lǎoyé',     hz: '老爷爷', emoji: '👴', color: '#5c940d', pitch: 0.65 },
});

WORDS.push(
  // ---------- 2.1 Busfahrt
  { hz: '他', py: 'tā', de: 'er', emoji: '👨', hint: '亻(Mensch) + 也. Ein Mensch – ER.' },
  { hz: '她', py: 'tā', de: 'sie (Einzahl)', emoji: '👩',
    hint: '女 (Frau) + 也. Klingt EXAKT wie 他! Fun Fact: 她 wurde erst um 1920 erfunden – vorher gab es nur ein Wort für er/sie.' },
  { hz: '们', py: 'men', de: '(Mehrzahl bei Personen)', emoji: '👥', hint: '亻(Mensch) + 门 (mén, Tür → liefert den Klang). Häng 们 an und aus „ich“ wird „wir“.' },
  { hz: '我们', py: 'wǒ men', de: 'wir', emoji: '🫂', hint: '我 ich + 们 = wir. So einfach!' },
  { hz: '你们', py: 'nǐ men', de: 'ihr', emoji: '👫', hint: '你 du + 们 = ihr.' },
  { hz: '叫', py: 'jiào', de: 'heißen / rufen', emoji: '📣', hint: '口 (Mund) links – rufen tut man mit dem Mund. 我叫… = Ich heiße …' },
  { hz: '什么', py: 'shén me', de: 'was', emoji: '❔',
    hint: 'Das wichtigste Fragewort! Achtung, Satzbau: Es steht da, wo die Antwort stehen würde: 你叫什么？ = „Du heißt was?“' },
  { hz: '名字', py: 'míng zi', de: 'Name', emoji: '🏷️',
    hint: '名 = 夕 (Abend) + 口 (Mund): Im Dunkeln sieht man niemanden – man muss seinen NAMEN rufen. 字 = Kind unter Dach = Schriftzeichen.' },

  // ---------- 2.2 Markt
  { hz: '买', py: 'mǎi', de: 'kaufen', emoji: '🛒', hint: '3. Ton – runter und hoch. Merk dir das Paar mit 卖 …' },
  { hz: '卖', py: 'mài', de: 'verkaufen', emoji: '🏷️',
    hint: '买 mit einem 十 obendrauf! Der Verkäufer bekommt „plus“. Und 4. Ton statt 3. Ton – ein Ton entscheidet, wer zahlt!' },
  { hz: '有', py: 'yǒu', de: 'haben / es gibt', emoji: '🤲',
    hint: 'Ursprünglich eine Hand, die ein Stück Fleisch (月 = 肉) hält. Fleisch in der Hand = HABEN.' },
  { hz: '没有', py: 'méi yǒu', de: 'nicht haben / es gibt nicht', emoji: '🙅',
    hint: 'Das Gegenteil von 有. Wichtig: NIE 不有 sagen – bei 有 heißt die Verneinung immer 没!' },
  { hz: '苹果', py: 'píng guǒ', de: 'Apfel', emoji: '🍎',
    hint: '艹 oben = Pflanze. 果 = Frucht: ein Feld (田) oben auf einem Baum (木) – Früchte am Baum! Auch der Name der Firma Apple.' },
  { hz: '香蕉', py: 'xiāng jiāo', de: 'Banane', emoji: '🍌', hint: '香 = duftend (auch in 香港 Hongkong = „duftender Hafen“). Banane = „Duft-Pflanze“.' },
  { hz: '西瓜', py: 'xī guā', de: 'Wassermelone', emoji: '🍉',
    hint: '西 = Westen, 瓜 = Melone. Die „West-Melone“ kam vor ca. 1000 Jahren über die Seidenstraße aus dem Westen.' },
  { hz: '斤', py: 'jīn', de: 'Jin (½ Kilo)', emoji: '⚖️',
    hint: 'Auf jedem chinesischen Markt wird pro 斤 = 500 g abgerechnet, nicht pro Kilo! Ursprünglich ein Bild einer Axt.' },

  // ---------- 2.3 Handeln
  { hz: '贵', py: 'guì', de: 'teuer', emoji: '💎',
    hint: 'Unten 贝 = Muschel. Muscheln waren das erste Geld in China! Fast alle Zeichen mit 贝 haben mit Geld zu tun.' },
  { hz: '便宜', py: 'pián yi', de: 'billig', emoji: '🏷️', hint: 'Achtung: 便 liest man hier „pián“, in 方便 (praktisch) aber „biàn“. Manche Zeichen haben zwei Aussprachen!' },
  { hz: '太', py: 'tài', de: 'zu (sehr)', emoji: '😱', hint: '大 (groß) + ein Punkt = noch größer als groß = ZU groß. Meist im Muster 太…了: 太贵了！' },
  { hz: '太贵了', py: 'tài guì le', de: 'Das ist zu teuer!', emoji: '😤', hint: 'DER Satz auf jedem Markt. Mit empörtem Gesicht sagen – das gehört zum Spiel!' },
  { hz: '一点', py: 'yì diǎn', de: 'ein bisschen', emoji: '🤏',
    hint: '一 ändert seinen Ton: vor 1./2./3. Ton wird es zu „yì“. Im Norden sagt man 一点儿 (yìdiǎnr) mit dem typischen Peking-„r“.' },
  { hz: '可以', py: 'kě yǐ', de: 'können / dürfen', emoji: '✅', hint: 'Zwei 3. Töne hintereinander → gesprochen „ké yǐ“. 可以吗？ = Geht das? / Darf ich?' },
  { hz: '吧', py: 'ba', de: '(Vorschlag: „…, ja?“)', emoji: '🤝', hint: '口 + 巴 (Klang „ba“). Macht aus einem Befehl einen freundlichen Vorschlag: 便宜一点吧！ = Mach’s doch etwas billiger!' },
  { hz: '百', py: 'bǎi', de: 'hundert', emoji: '💯', hint: '一 + 白 (bái, weiß → liefert den Klang). 一百 = 100, 两百 = 200.' },

  // ---------- 2.4 Uhrzeit
  { hz: '现在', py: 'xiàn zài', de: 'jetzt', emoji: '⏱️', hint: 'Steht am Satzanfang: 现在几点？ = Wie spät ist es jetzt?' },
  { hz: '几', py: 'jǐ', de: 'wie viel(e)? (kleine Zahl)', emoji: '🔢', hint: 'Fragewort für kleine Mengen (unter 10) und Uhrzeiten: 几点？ = Wie viel Uhr?' },
  { hz: '点', py: 'diǎn', de: 'Uhr (Stunde) / Punkt', emoji: '🕐', hint: 'Unten 灬 = Feuer-Punkte. 三点 = 3 Uhr. Gleiches Zeichen wie in 一点 (ein bisschen).' },
  { hz: '半', py: 'bàn', de: 'halb', emoji: '🌓', hint: 'Ein Strich teilt das Zeichen genau in zwei symmetrische Hälften. 三点半 = 3:30 (Achtung: NICHT „halb drei“ wie im Deutschen!)' },
  { hz: '分', py: 'fēn', de: 'Minute', emoji: '⏲️', hint: '八 (auseinander) + 刀 (Messer) = zerteilen. Die Stunde wird in Minuten zerteilt! 三点十分 = 3:10' },
  { hz: '两', py: 'liǎng', de: 'zwei (vor Zählwort)', emoji: '✌️', hint: 'Vor Zählwörtern sagt man 两 statt 二: 两点 (2 Uhr), 两斤, 两块. Beim Zählen bleibt es 一、二、三.' },
  { hz: '今天', py: 'jīn tiān', de: 'heute', emoji: '📍', hint: '今 = jetzig, 天 = Tag/Himmel. 天 ist ein Mensch (大) mit dem Himmel (一) über dem Kopf!' },
  { hz: '明天', py: 'míng tiān', de: 'morgen', emoji: '🌅', hint: '明 = hell (Sonne + Mond, kennst du!). Der nächste helle Tag = MORGEN.' },

  // ---------- 2.5 Wochentage
  { hz: '星期', py: 'xīng qī', de: 'Woche', emoji: '🗓️', hint: '星 = Stern, 期 = Zeitraum. Die „Sternen-Periode“ – die 7 Tage waren nach Himmelskörpern benannt.' },
  { hz: '星期一', py: 'xīng qī yī', de: 'Montag', emoji: '😩', hint: 'Woche + 1 = Montag! Wochentage sind einfach durchnummeriert: 星期二 Dienstag, 星期三 Mittwoch …' },
  { hz: '星期六', py: 'xīng qī liù', de: 'Samstag', emoji: '🎉', hint: 'Woche + 6 = Samstag. Party-Tag!' },
  { hz: '星期天', py: 'xīng qī tiān', de: 'Sonntag', emoji: '☀️', hint: 'Einzige Ausnahme: Sonntag ist NICHT „Woche 7“, sondern „Woche-Himmel“ (天). Geschrieben auch 星期日.' },
  { hz: '号', py: 'hào', de: 'Tag (Datum) / Nummer', emoji: '📅', hint: '十月八号 = 8. Oktober. Datum geht vom Großen zum Kleinen: Jahr → Monat → Tag.' },
  { hz: '年', py: 'nián', de: 'Jahr', emoji: '🎆', hint: 'Ursprünglich ein Mensch, der Getreide trägt – die Ernte kommt einmal im JAHR. 新年 = Neujahr.' },
  { hz: '生日', py: 'shēng rì', de: 'Geburtstag', emoji: '🎂', hint: '生 = geboren werden (eine Pflanze sprießt aus der Erde), 日 = Tag. Geburts-Tag – wie im Deutschen!' },
  { hz: '快乐', py: 'kuài lè', de: 'fröhlich', emoji: '😄', hint: '生日快乐！ = Alles Gute zum Geburtstag! 新年快乐！ = Frohes neues Jahr!' },
  { hz: '的', py: 'de', de: '(besitzanzeigend: „von“)', emoji: '🔗', hint: 'Das häufigste Zeichen der Sprache! 我的 = mein, 你的 = dein, 小美的生日 = Xiao Meis Geburtstag.' },

  // ---------- 2.6 Wegbeschreibung
  { hz: '请问', py: 'qǐng wèn', de: 'Entschuldigung, darf ich fragen …', emoji: '🙋',
    hint: '请 = bitten, 问 = fragen: ein Mund (口) in einer Tür (门) – jemand steckt den Kopf rein und FRAGT. Perfekter höflicher Einstieg!' },
  { hz: '在', py: 'zài', de: 'sich befinden (in/an)', emoji: '📌', hint: 'Für Orte: 厕所在哪里？ = Wo ist die Toilette? (Für „Ich BIN Deutsche(r)“ nimmst du dagegen 是!)' },
  { hz: '哪里', py: 'nǎ lǐ', de: 'wo', emoji: '🗺️', hint: '哪 = 口 + 那 (dort). Im Süden sagt man 哪里, in Peking 哪儿 (nǎr). Gesprochen „ná li“ (3+3 → 2+3).' },
  { hz: '去', py: 'qù', de: 'gehen / fahren nach', emoji: '🚶‍♂️', hint: '我去火车站 = Ich gehe zum Bahnhof. Kein „zu/nach“ nötig – einfach 去 + Ort!' },
  { hz: '左边', py: 'zuǒ bian', de: 'links', emoji: '⬅️',
    hint: '左 = Hand + 工 (Werkzeug). STRICHFOLGEN-FALLE: 左 beginnt mit dem waagerechten Strich, 右 mit dem schrägen!' },
  { hz: '右边', py: 'yòu bian', de: 'rechts', emoji: '➡️', hint: '右 = Hand + 口 (Mund): Mit der rechten Hand führt man das Essen zum Mund. 边 = Seite.' },
  { hz: '一直走', py: 'yì zhí zǒu', de: 'geradeaus gehen', emoji: '⬆️', hint: '一直 = immer gerade, 走 = gehen. 走 war ursprünglich ein Bild eines rennenden Menschen.' },
  { hz: '火车站', py: 'huǒ chē zhàn', de: 'Bahnhof', emoji: '🚉',
    hint: '火 Feuer + 车 Wagen = Zug (die Dampflok – der „Feuerwagen“!). 站 = Station. Du kennst schon 火!' },
  { hz: '厕所', py: 'cè suǒ', de: 'Toilette', emoji: '🚻', hint: 'Überlebens-Wort Nr. 1! Profi-Tipp: In vielen Toiletten gibt’s kein Papier – immer Taschentücher dabeihaben.' },
);

Object.assign(CHAR_INFO, {
  '什': { py: 'shén', de: 'was (in 什么)' }, '么': { py: 'me', de: '(Fragesilbe)' },
  '名': { py: 'míng', de: 'Name', hint: 'Abend (夕) + Mund (口): Im Dunkeln ruft man seinen Namen.' },
  '字': { py: 'zì', de: 'Schriftzeichen', hint: 'Ein Kind (子) unter einem Dach (宀) – lernt Schriftzeichen!' },
  '苹': { py: 'píng', de: 'Apfel (in 苹果)' }, '果': { py: 'guǒ', de: 'Frucht', hint: 'Ein Feld (田) oben auf einem Baum (木) – Früchte!' },
  '香': { py: 'xiāng', de: 'duftend' }, '蕉': { py: 'jiāo', de: 'Banane (in 香蕉)' },
  '西': { py: 'xī', de: 'Westen' }, '瓜': { py: 'guā', de: 'Melone, Kürbis' },
  '没': { py: 'méi', de: 'nicht (haben)' },
  '便': { py: 'pián', de: 'billig (pián) / praktisch (biàn)' }, '宜': { py: 'yi', de: 'passend (in 便宜)' },
  '了': { py: 'le', de: '(Partikel: Veränderung / Abschluss)' },
  '可': { py: 'kě', de: 'können' }, '以': { py: 'yǐ', de: 'mit, um zu' },
  '现': { py: 'xiàn', de: 'jetzt, erscheinen' },
  '今': { py: 'jīn', de: 'heute, jetzig' }, '天': { py: 'tiān', de: 'Himmel, Tag', hint: 'Ein Mensch (大) mit dem Himmel (一) über dem Kopf.' },
  '明': { py: 'míng', de: 'hell', hint: 'Sonne (日) + Mond (月) = hell!' },
  '星': { py: 'xīng', de: 'Stern' }, '期': { py: 'qī', de: 'Zeitraum' },
  '生': { py: 'shēng', de: 'geboren werden, Leben', hint: 'Eine Pflanze, die aus der Erde sprießt.' },
  '快': { py: 'kuài', de: 'schnell, fröhlich' }, '乐': { py: 'lè', de: 'Freude' },
  '请': { py: 'qǐng', de: 'bitten, einladen' }, '问': { py: 'wèn', de: 'fragen', hint: 'Ein Mund (口) in einer Tür (门).' },
  '哪': { py: 'nǎ', de: 'welche(r), wo' }, '里': { py: 'lǐ', de: 'innen, Ort' },
  '左': { py: 'zuǒ', de: 'links', hint: 'Hand + 工 (Werkzeug). Beginnt mit dem WAAGERECHTEN Strich!' },
  '右': { py: 'yòu', de: 'rechts', hint: 'Hand + 口 (Mund). Beginnt mit dem SCHRÄGEN Strich!' },
  '边': { py: 'biān', de: 'Seite' },
  '直': { py: 'zhí', de: 'gerade' }, '走': { py: 'zǒu', de: 'gehen', hint: 'Ursprünglich ein rennender Mensch.' },
  '车': { py: 'chē', de: 'Wagen, Fahrzeug', hint: 'Von oben gesehen: ein Wagen mit Achse und zwei Rädern.' },
  '站': { py: 'zhàn', de: 'Station; stehen', hint: '立 = stehen – an der Station steht man und wartet.' },
  '厕': { py: 'cè', de: 'Toilette' }, '所': { py: 'suǒ', de: 'Ort' },
  '小': { py: 'xiǎo', de: 'klein' },
});

LESSONS.push(
  {
    id: 'c2l1', chapter: 2, title: 'Busfahrt in die Stadt', emoji: '🚌', place: '大巴上 · Im Überlandbus',
    words: ['他', '她', '们', '我们', '你们', '叫', '什么', '名字'],
    intro: [
      { who: 'narr', de: '6 Uhr morgens. Oma Wang hat dir drei Tüten Teigtaschen (包子) eingepackt „für unterwegs“ – die Fahrt dauert 40 Minuten. Xiǎo Lóng weint ein bisschen. Dàhóng kräht zum Abschied. Oder vor Freude.' },
      { who: 'oma', hz: '小德，再见！', py: 'Xiǎo Dé, zài jiàn!', de: 'Xiǎo Dé, tschüss!' },
      { who: 'narr', de: 'Moment – 小德 (Xiǎo Dé)? Oma hat dir einen chinesischen Namen gegeben: „kleiner Deutscher“ (德 wie in 德国). Ab jetzt heißt du so!' },
      { who: 'siji', hz: '去县城！去县城！', py: 'Qù xiàn chéng! Qù xiàn chéng!', de: 'In die Kreisstadt! In die Kreisstadt!' },
      { who: 'narr', de: 'Im rumpelnden Bus setzt sich ein Mädchen mit Schulrucksack neben dich und mustert dich neugierig.' },
      { who: 'mei', hz: '你好！你叫什么名字？', py: 'Nǐ hǎo! Nǐ jiào shén me míng zi?', de: 'Hallo! Wie heißt du?' },
      { who: 'narr', de: 'Du verstehst nur „你好“. Zeit für neue Wörter!' },
    ],
    dialogs: [
      { who: 'mei', hz: '你叫什么名字？', py: 'Nǐ jiào shén me míng zi?', de: 'Wie heißt du?',
        opts: [{ hz: '我叫小德。', py: 'Wǒ jiào Xiǎo Dé.', de: 'Ich heiße Xiǎo Dé.' }, { hz: '我是名字。', py: 'Wǒ shì míng zi.', de: 'Ich bin ein Name.' }, { hz: '他叫什么？', py: 'Tā jiào shén me?', de: 'Wie heißt er?' }] },
      { who: 'mei', hz: '我叫小美。小龙是我弟弟！', py: 'Wǒ jiào Xiǎo Měi. Xiǎo Lóng shì wǒ dì di!', de: 'Ich heiße Xiǎo Měi. Xiǎo Lóng ist mein kleiner Bruder (Cousin)!', note: 'Sie zeigt aus dem Fenster Richtung Dorf.',
        opts: [{ hz: '他很好！', py: 'Tā hěn hǎo!', de: 'Er ist sehr nett!' }, { hz: '她很好！', py: 'Tā hěn hǎo!', de: '(Geschrieben „sie“ – aber Xiǎo Lóng ist ein Junge!)' }, { hz: '我们是马。', py: 'Wǒ men shì mǎ.', de: 'Wir sind Pferde.' }] },
    ],
    listening: [
      { lines: [{ who: 'siji', hz: '你们去什么地方？', py: 'Nǐ men qù shén me dì fang?', de: 'Wohin fahrt ihr?' }, { who: 'mei', hz: '我们去县城。', py: 'Wǒ men qù xiàn chéng.', de: 'Wir fahren in die Kreisstadt.' }],
        q: 'Wer fährt in die Kreisstadt?', opts: ['wir (我们)', 'ich (我)', 'er (他)', 'ihr (你们)'] },
    ],
    sentences: [
      { hz: '你叫什么名字？', py: 'Nǐ jiào shén me míng zi?', de: 'Wie heißt du?', tiles: ['你', '叫', '什么', '名字'] },
      { hz: '我们是德国人', py: 'Wǒ men shì Dé guó rén', de: 'Wir sind Deutsche.', tiles: ['我们', '是', '德国人'] },
      { hz: '他是我爸爸', py: 'Tā shì wǒ bà ba', de: 'Er ist mein Papa.', tiles: ['他', '是', '我', '爸爸'] },
    ],
    write: ['他', '她', '们'],
    speak: [{ hz: '我叫小德。', py: 'Wǒ jiào Xiǎo Dé.', de: 'Ich heiße Xiǎo Dé.' }, { hz: '你叫什么名字？', py: 'Nǐ jiào shén me míng zi?', de: 'Wie heißt du?' }, '我们', '什么'],
    outro: [
      { who: 'you', hz: '我叫小德。我是德国人。', py: 'Wǒ jiào Xiǎo Dé. Wǒ shì Dé guó rén.', de: 'Ich heiße Xiǎo Dé. Ich bin Deutsche(r).' },
      { who: 'mei', hz: '小德！哈哈，很好！', py: 'Xiǎo Dé! Hā hā, hěn hǎo!', de: 'Xiǎo Dé! Haha, sehr gut!' },
      { who: 'narr', de: 'Xiǎo Měi ist 16, geht in der Stadt zur Schule und hilft am Wochenende am Obststand ihrer Tante. Sie beschließt spontan, dir die Stadt zu zeigen. Der Bus hält mitten im Gewusel des Wochenmarkts.' },
    ],
  },
  {
    id: 'c2l2', chapter: 2, title: 'Der Wochenmarkt', emoji: '🍉', place: '菜市场 · Markthalle',
    words: ['买', '卖', '有', '没有', '苹果', '香蕉', '西瓜', '斤'],
    intro: [
      { who: 'narr', de: 'Lärm, Gerüche, Farben. Hühner in Käfigen, Berge von Litschis, Fische springen aus Plastikwannen. Jemand brüllt Preise durch ein Megafon.' },
      { who: 'liu', hz: '苹果！香蕉！西瓜！', py: 'Píng guǒ! Xiāng jiāo! Xī guā!', de: 'Äpfel! Bananen! Melonen!' },
      { who: 'mei', hz: '她是刘阿姨。', py: 'Tā shì Liú ā yí.', de: 'Das ist Tante Liu.' },
      { who: 'narr', de: '阿姨 (āyí) heißt „Tante“ – so nennt man in China höflich jede Frau im Alter deiner Eltern. Tante Liu hat eine Stimme wie ein Nebelhorn und ein Herz aus Gold.' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🍎🍎 = 一斤</div><p>Ein 斤 ist wie viel?</p>', opts: ['500 Gramm', '1 Kilo', '100 Gramm', '1 Pfund (454 g)'], explain: '1 斤 = 500 g. Ein Kilo sind also 两斤!' },
      { prompt: '<p>Wie sagt man: „Ich habe <b>keinen</b> Apfel“?</p>', opts: ['我没有苹果', '我不有苹果', '我不是苹果', '我有没苹果'], hz: true, explain: 'Bei 有 IMMER 没 zur Verneinung – 不有 gibt es nicht!' },
      { prompt: '<p>Wer bekommt hier das Geld?</p><p class="math">卖</p>', opts: ['der Verkäufer', 'der Käufer', 'die Bank', 'niemand'], explain: '卖 mài (4. Ton) = verkaufen. Der mit dem „十“ (plus) obendrauf kassiert!' },
    ],
    dialogs: [
      { who: 'liu', hz: '你买什么？', py: 'Nǐ mǎi shén me?', de: 'Was kaufst du?',
        opts: [{ hz: '我买苹果。', py: 'Wǒ mǎi píng guǒ.', de: 'Ich kaufe Äpfel.' }, { hz: '我卖苹果。', py: 'Wǒ mài píng guǒ.', de: 'Ich VERKAUFE Äpfel. (Falscher Ton!)' }, { hz: '我叫苹果。', py: 'Wǒ jiào píng guǒ.', de: 'Ich heiße Apfel.' }] },
      { who: 'you', hz: '你有香蕉吗？', py: 'Nǐ yǒu xiāng jiāo ma?', de: 'Hast du Bananen?', note: 'Tante Liu zeigt auf einen leeren Korb. Was sagt sie?',
        opts: [{ hz: '没有。', py: 'Méi yǒu.', de: 'Hab ich nicht.' }, { hz: '不有。', py: 'Bù yǒu.', de: '(Falsch! Bei 有 immer 没)' }, { hz: '我是香蕉。', py: 'Wǒ shì xiāng jiāo.', de: 'Ich bin eine Banane.' }] },
    ],
    listening: [
      { lines: [{ who: 'you', hz: '苹果多少钱一斤？', py: 'Píng guǒ duō shao qián yì jīn?', de: 'Wie viel kostet ein Jin Äpfel?' }, { who: 'liu', hz: '苹果五块一斤。西瓜两块一斤。', py: 'Píng guǒ wǔ kuài yì jīn. Xī guā liǎng kuài yì jīn.', de: 'Äpfel 5 Kuai pro Jin. Melone 2 Kuai pro Jin.' }],
        q: 'Was kostet ein Jin Äpfel?', opts: ['5 Kuai', '2 Kuai', '10 Kuai', '7 Kuai'] },
      { lines: [{ who: 'mei', hz: '阿姨，你有西瓜吗？', py: 'Ā yí, nǐ yǒu xī guā ma?', de: 'Tante, hast du Melonen?' }, { who: 'liu', hz: '有！很大的西瓜！', py: 'Yǒu! Hěn dà de xī guā!', de: 'Ja! Riesige Melonen!' }],
        q: 'Hat Tante Liu Wassermelonen?', opts: ['Ja, sogar große', 'Nein, keine', 'Nur kleine', 'Nur Äpfel'] },
    ],
    sentences: [
      { hz: '我买苹果', py: 'Wǒ mǎi píng guǒ', de: 'Ich kaufe Äpfel.', tiles: ['我', '买', '苹果'] },
      { hz: '你有西瓜吗？', py: 'Nǐ yǒu xī guā ma?', de: 'Hast du Wassermelonen?', tiles: ['你', '有', '西瓜', '吗'] },
      { hz: '我没有钱', py: 'Wǒ méi yǒu qián', de: 'Ich habe kein Geld.', tiles: ['我', '没有', '钱'] },
    ],
    write: ['买', '卖', '有'],
    speak: ['买', '卖', '苹果', '西瓜', { hz: '你有香蕉吗？', py: 'Nǐ yǒu xiāng jiāo ma?', de: 'Hast du Bananen?' }],
    outro: [
      { who: 'liu', hz: '小德，你买西瓜吗？', py: 'Xiǎo Dé, nǐ mǎi xī guā ma?', de: 'Xiǎo Dé, kaufst du eine Melone?' },
      { who: 'mei', hz: '小德，你看！', py: 'Xiǎo Dé, nǐ kàn!', de: 'Xiǎo Dé, schau mal!' },
      { who: 'narr', de: 'Xiǎo Měi flüstert dir zu: Den ersten Preis zahlt hier NIEMAND. Auf dem Markt wird gehandelt – und zwar mit Leidenschaft.' },
    ],
  },
  {
    id: 'c2l3', chapter: 2, title: 'Handeln wie ein Profi', emoji: '💸', place: '水果摊 · Obststand',
    words: ['贵', '便宜', '太', '太贵了', '一点', '可以', '吧', '百'],
    intro: [
      { who: 'mei', hz: '太贵了！便宜一点吧！', py: 'Tài guì le! Pián yi yì diǎn ba!', de: 'Viel zu teuer! Mach’s ein bisschen billiger!' },
      { who: 'narr', de: 'Xiǎo Měi macht es vor: entsetztes Gesicht, Hand auf die Brust, halbe Drehung zum Gehen. Tante Liu lacht, schimpft – und senkt den Preis.' },
      { who: 'narr', de: 'Handeln ist auf Märkten in China normal und gehört zum Spaß dazu. (In Supermärkten und Restaurants aber nicht!)' },
      { who: 'liu', hz: '小德，你可以吗？', py: 'Xiǎo Dé, nǐ kě yǐ ma?', de: 'Xiǎo Dé, kannst du das auch?' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🐚</div><p>Viele Zeichen rund um Geld enthalten <b class="hz-inline">贝</b>. Warum?</p>', opts: ['Muscheln waren das erste Geld', 'Es sieht aus wie ein Geldbeutel', 'Händler wohnten am Meer', 'Zufall'], explain: 'Vor über 3000 Jahren bezahlte man in China mit Kaurimuscheln. Daher: 贵 teuer, 货 Ware, 财 Reichtum …' },
      { prompt: '<p>Wie schreibt man <b>200</b>?</p>', opts: ['两百', '二十', '百二', '二百百'], hz: true, explain: '两百 liǎng bǎi = 200. Vor 百 sagt man meist 两 statt 二.' },
      { prompt: '<p>Was heißt <b class="hz-inline">一百五十</b>?</p>', opts: ['150', '105', '1050', '15'], explain: '一百 (100) + 五十 (50) = 150' },
    ],
    haggle: { who: 'liu', item: '西瓜', emoji: '🍉', start: 40, floor: 18 },
    dialogs: [
      { who: 'liu', hz: '西瓜五十块！', py: 'Xī guā wǔ shí kuài!', de: 'Die Melone: 50 Kuai!',
        opts: [{ hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }, { hz: '太便宜了！', py: 'Tài pián yi le!', de: 'Zu billig! (Dann zahlst du gleich mehr …)' }, { hz: '我是西瓜。', py: 'Wǒ shì xī guā.', de: 'Ich bin eine Melone.' }] },
      { who: 'liu', hz: '好吧，三十块，可以吗？', py: 'Hǎo ba, sān shí kuài, kě yǐ ma?', de: 'Na gut, 30 Kuai, geht das?',
        opts: [{ hz: '可以！谢谢！', py: 'Kě yǐ! Xiè xie!', de: 'Geht! Danke!' }, { hz: '你叫什么？', py: 'Nǐ jiào shén me?', de: 'Wie heißt du?' }, { hz: '没有。', py: 'Méi yǒu.', de: 'Gibt’s nicht.' }] },
    ],
    listening: [
      { lines: [{ who: 'you', hz: '这个多少钱？', py: 'Zhè ge duō shao qián?', de: 'Was kostet das?' }, { who: 'liu', hz: '一百块。', py: 'Yì bǎi kuài.', de: '100 Kuai.' }, { who: 'you', hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }, { who: 'liu', hz: '好吧，八十块。', py: 'Hǎo ba, bā shí kuài.', de: 'Na gut, 80 Kuai.' }],
        q: 'Was ist der neue Preis?', opts: ['80 Kuai', '100 Kuai', '18 Kuai', '8 Kuai'] },
    ],
    sentences: [
      { hz: '便宜一点吧！', py: 'Pián yi yì diǎn ba!', de: 'Mach’s doch etwas billiger!', tiles: ['便宜', '一点', '吧'] },
      { hz: '可以便宜一点吗？', py: 'Kě yǐ pián yi yì diǎn ma?', de: 'Geht es etwas billiger?', tiles: ['可以', '便宜', '一点', '吗'] },
      { hz: '西瓜太贵了', py: 'Xī guā tài guì le', de: 'Die Melone ist zu teuer.', tiles: ['西瓜', '太贵了'] },
    ],
    write: ['太', '百'],
    speak: ['太贵了', { hz: '便宜一点吧！', py: 'Pián yi yì diǎn ba!', de: 'Mach’s etwas billiger!' }, '可以', { hz: '一百块', py: 'yì bǎi kuài', de: '100 Kuai' }],
    outro: [
      { who: 'liu', hz: '小德很厉害！', py: 'Xiǎo Dé hěn lì hai!', de: 'Xiǎo Dé ist echt gerissen!' },
      { who: 'narr', de: 'Tante Liu schlägt dir lachend auf die Schulter. Mit einer Melone unterm Arm lauft ihr weiter – Xiǎo Měi muss um 3 Uhr zum Nachhilfeunterricht. Aber wie spät ist es überhaupt?' },
    ],
  },
  {
    id: 'c2l4', chapter: 2, title: 'Die Uhr am Glockenturm', emoji: '🕰️', place: '钟楼 · Glockenturm',
    words: ['现在', '几', '点', '半', '分', '两', '今天', '明天'],
    intro: [
      { who: 'narr', de: 'Am Glockenturm in der Stadtmitte sitzt ein alter Mann mit Vogelkäfig und spielt Xiangqi (chinesisches Schach). Die Turmuhr ist seit 1998 kaputt.' },
      { who: 'mei', hz: '爷爷，现在几点？', py: 'Yé ye, xiàn zài jǐ diǎn?', de: 'Opa, wie spät ist es jetzt?' },
      { who: 'laoye', hz: '现在两点半。', py: 'Xiàn zài liǎng diǎn bàn.', de: 'Jetzt ist es halb drei (2:30).' },
      { who: 'narr', de: 'Uhrzeiten auf Chinesisch sind herrlich logisch: Zahl + 点 (Uhr) + Minuten. Nur eine Falle gibt’s: Die „2“ heißt hier 两, nicht 二!' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🕒</div><p>Wie spät ist es?</p>', opts: ['三点', '两点', '十二点', '三分'], hz: true, explain: '三点 sān diǎn = 3 Uhr' },
      { prompt: '<div class="big-emoji">🕑</div><p>Wie sagt man <b>2 Uhr</b>?</p>', opts: ['两点', '二点', '两分', '二十点'], hz: true, explain: 'Immer 两点 – nie 二点!' },
      { prompt: '<div class="big-emoji">🕧</div><p>Und <b>12:30</b>?</p>', opts: ['十二点半', '半十二点', '十二半点', '十点二半'], hz: true, explain: '十二点半 = 12 Uhr + halb. Einfach von groß nach klein.' },
      { prompt: '<p>Was bedeutet <b class="hz-inline">八点十分</b>?</p>', opts: ['8:10', '10:08', '8:30', '18:00'], explain: '八点 (8 Uhr) + 十分 (10 Minuten) = 8:10' },
      { prompt: '<p><b class="hz-inline">三点半</b> – Achtung, Deutsch-Falle! Wie spät ist das?</p>', opts: ['3:30', '2:30', '3:50', '13:30'], explain: '三点半 = 3 Uhr und eine halbe Stunde = 3:30. (Auf Deutsch wäre das „halb VIER“!)' },
    ],
    dialogs: [
      { who: 'mei', hz: '现在几点？', py: 'Xiàn zài jǐ diǎn?', de: 'Wie spät ist es?', note: 'Du schaust auf dein Handy: 15:00.',
        opts: [{ hz: '现在三点。', py: 'Xiàn zài sān diǎn.', de: 'Jetzt ist es 3 Uhr.' }, { hz: '现在三分。', py: 'Xiàn zài sān fēn.', de: 'Jetzt ist es 3 Minuten.' }, { hz: '今天三点。', py: 'Jīn tiān sān diǎn.', de: 'Heute 3 Uhr.' }] },
    ],
    listening: [
      { lines: [{ who: 'mei', hz: '小德，明天我们去火车站吧！', py: 'Xiǎo Dé, míng tiān wǒ men qù huǒ chē zhàn ba!', de: 'Xiǎo Dé, morgen gehen wir zum Bahnhof!' }, { who: 'you', hz: '几点？', py: 'Jǐ diǎn?', de: 'Um wie viel Uhr?' }, { who: 'mei', hz: '八点半。', py: 'Bā diǎn bàn.', de: 'Halb neun (8:30).' }],
        q: 'Wann wollt ihr los?', opts: ['Morgen um 8:30', 'Heute um 8:30', 'Morgen um 7:30', 'Heute um 3:00'] },
    ],
    sentences: [
      { hz: '现在几点？', py: 'Xiàn zài jǐ diǎn?', de: 'Wie spät ist es jetzt?', tiles: ['现在', '几', '点'] },
      { hz: '现在三点半', py: 'Xiàn zài sān diǎn bàn', de: 'Es ist jetzt 3:30.', tiles: ['现在', '三', '点', '半'] },
      { hz: '明天两点', py: 'Míng tiān liǎng diǎn', de: 'Morgen um 2 Uhr.', tiles: ['明天', '两', '点'] },
    ],
    write: ['今', '天', '半'],
    speak: [{ hz: '现在几点？', py: 'Xiàn zài jǐ diǎn?', de: 'Wie spät ist es?' }, { hz: '两点半', py: 'liǎng diǎn bàn', de: '2:30' }, '明天', '今天'],
    outro: [
      { who: 'mei', hz: '三点！我走了！', py: 'Sān diǎn! Wǒ zǒu le!', de: 'Drei Uhr! Ich muss los!' },
      { who: 'narr', de: 'Xiǎo Měi rennt los – und dreht sich nochmal um. „Samstag! Komm Samstag!“, ruft sie und wedelt mit einer Einladungskarte.' },
    ],
  },
  {
    id: 'c2l5', chapter: 2, title: 'Eine Einladung zum Geburtstag', emoji: '🎂', place: '奶茶店 · Bubble-Tea-Laden',
    words: ['星期', '星期一', '星期六', '星期天', '号', '年', '生日', '快乐', '的'],
    intro: [
      { who: 'narr', de: 'Am nächsten Tag im Bubble-Tea-Laden (奶茶 – „Milch-Tee“, in China eine Religion). Xiǎo Měi schiebt dir eine rosa Karte über den Tisch.' },
      { who: 'mei', hz: '星期六是我的生日！', py: 'Xīng qī liù shì wǒ de shēng rì!', de: 'Samstag ist mein Geburtstag!' },
      { who: 'narr', de: 'Wochentage sind ein Geschenk für Deutsche: einfach „Woche + Zahl“. Montag = Woche-1, Dienstag = Woche-2 … nur der Sonntag tanzt aus der Reihe.' },
    ],
    extra: [
      { prompt: '<p>Welcher Tag ist <b class="hz-inline">星期五</b>?</p>', opts: ['Freitag', 'Donnerstag', 'Samstag', 'Mittwoch'], explain: 'Woche + 5 = der 5. Tag = Freitag. 🎉' },
      { prompt: '<p>Wie heißt <b>Mittwoch</b>?</p>', opts: ['星期三', '星期四', '星期二', '三星期'], hz: true, explain: 'Mittwoch = 3. Tag der Woche = 星期三' },
      { prompt: '<p>Monate sind genauso logisch! Was ist <b class="hz-inline">十二月</b>?</p>', opts: ['Dezember', 'Februar', '12 Tage', 'Oktober'], explain: '十二 (12) + 月 (Monat) = Dezember. Januar = 一月!' },
      { prompt: '<p>Wie schreibt man das Datum <b>8. Oktober</b>?</p>', opts: ['十月八号', '八号十月', '八月十号', '十八月号'], hz: true, explain: 'Vom Großen zum Kleinen: Monat zuerst, dann Tag. 十月八号.' },
      { prompt: '<p>Was bedeutet <b class="hz-inline">我的名字</b>?</p>', opts: ['mein Name', 'ich heiße', 'dein Name', 'Namen'], explain: '我 + 的 = mein. 我的名字 = mein Name.' },
    ],
    dialogs: [
      { who: 'mei', hz: '星期六你可以来吗？', py: 'Xīng qī liù nǐ kě yǐ lái ma?', de: 'Kannst du am Samstag kommen?',
        opts: [{ hz: '可以！', py: 'Kě yǐ!', de: 'Klar!' }, { hz: '没有！', py: 'Méi yǒu!', de: 'Gibt’s nicht!' }, { hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }] },
      { who: 'mei', hz: '今天是我的生日！', py: 'Jīn tiān shì wǒ de shēng rì!', de: 'Heute ist mein Geburtstag!', note: 'Samstag, die Party läuft.',
        opts: [{ hz: '生日快乐！', py: 'Shēng rì kuài lè!', de: 'Alles Gute zum Geburtstag!' }, { hz: '星期一快乐！', py: 'Xīng qī yī kuài lè!', de: 'Fröhlichen Montag!' }, { hz: '我的生日！', py: 'Wǒ de shēng rì!', de: 'MEIN Geburtstag!' }] },
    ],
    listening: [
      { lines: [{ who: 'you', hz: '你的生日是几月几号？', py: 'Nǐ de shēng rì shì jǐ yuè jǐ hào?', de: 'Wann ist dein Geburtstag?' }, { who: 'mei', hz: '十月十一号。', py: 'Shí yuè shí yī hào.', de: '11. Oktober.' }],
        q: 'Wann hat Xiǎo Měi Geburtstag?', opts: ['11. Oktober', '10. November', '1. Oktober', '11. Dezember'] },
    ],
    sentences: [
      { hz: '今天星期六', py: 'Jīn tiān xīng qī liù', de: 'Heute ist Samstag.', tiles: ['今天', '星期六'] },
      { hz: '明天是我的生日', py: 'Míng tiān shì wǒ de shēng rì', de: 'Morgen ist mein Geburtstag.', tiles: ['明天', '是', '我', '的', '生日'] },
      { hz: '生日快乐！', py: 'Shēng rì kuài lè!', de: 'Alles Gute zum Geburtstag!', tiles: ['生日', '快乐'] },
    ],
    write: ['生', '年'],
    speak: ['星期一', '星期天', { hz: '生日快乐！', py: 'Shēng rì kuài lè!', de: 'Alles Gute zum Geburtstag!' }, { hz: '今天星期六。', py: 'Jīn tiān xīng qī liù.', de: 'Heute ist Samstag.' }],
    outro: [
      { who: 'dorf', hz: '祝你生日快乐～', py: 'Zhù nǐ shēng rì kuài lè～', de: '♪ Happy Birthday to you ♪' },
      { who: 'narr', de: 'Alle singen die chinesische Version von „Happy Birthday“ – gleiche Melodie! Xiǎo Měis Tante Liu schneidet die Torte. Zum Abschied fragt Xiǎo Měi: „Und wohin reist du als nächstes?“' },
      { who: 'you', hz: '桂林！', py: 'Guì lín!', de: 'Guilin!' },
    ],
  },
  {
    id: 'c2l6', chapter: 2, title: 'Wo ist der Bahnhof?', emoji: '🧭', place: '十字路口 · Kreuzung',
    words: ['请问', '在', '哪里', '去', '左边', '右边', '一直走', '火车站', '厕所'],
    intro: [
      { who: 'narr', de: 'Dein Zug nach Guilin fährt morgen. Heute willst du die Strecke zum Bahnhof üben – ALLEIN. Xiǎo Měi hat Schule. Du stehst an einer Kreuzung mit 200 Motorrollern.' },
      { who: 'narr', de: 'Ein Polizist regelt den Verkehr mit Trillerpfeife. Zeit, nach dem Weg zu fragen. Das Zauberwort für höfliche Fragen: 请问 – „Darf ich fragen …“' },
      { who: 'jing', hz: '你去哪里？', py: 'Nǐ qù nǎ lǐ?', de: 'Wo willst du hin?' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🔥 + 🚗</div><p>火 (Feuer) + 车 (Wagen) = ?</p>', opts: ['Zug', 'Feuerwehr', 'Grill', 'Auto'], explain: '火车 = „Feuerwagen“ = Zug – aus der Zeit der Dampfloks!' },
      { prompt: '<p>Strichfolgen-Falle! Womit beginnt <b class="hz-inline">右</b> (rechts)?</p>', opts: ['mit dem schrägen Strich ノ', 'mit dem waagerechten Strich 一', 'mit dem Mund 口', 'egal'], explain: '右 beginnt mit ノ, 左 dagegen mit 一. Selbst Chinesen verwechseln das manchmal!' },
      { prompt: '<div class="big-emoji">⬅️</div><p>Der Pfeil zeigt …</p>', opts: ['左边', '右边', '一直走', '在'], hz: true, explain: '左边 zuǒbian = links' },
    ],
    dialogs: [
      { who: 'jing', hz: '你去哪里？', py: 'Nǐ qù nǎ lǐ?', de: 'Wo willst du hin?',
        opts: [{ hz: '我去火车站。', py: 'Wǒ qù huǒ chē zhàn.', de: 'Ich will zum Bahnhof.' }, { hz: '我在火车。', py: 'Wǒ zài huǒ chē.', de: 'Ich befinde mich Zug.' }, { hz: '我是火车站。', py: 'Wǒ shì huǒ chē zhàn.', de: 'Ich bin ein Bahnhof.' }] },
      { who: 'jing', hz: '一直走，然后右边。', py: 'Yì zhí zǒu, rán hòu yòu bian.', de: 'Geradeaus, dann rechts.', note: 'In welche Richtung gehst du ZUERST?',
        opts: [{ hz: '一直走', py: 'yì zhí zǒu', de: 'geradeaus' }, { hz: '右边', py: 'yòu bian', de: 'rechts' }, { hz: '左边', py: 'zuǒ bian', de: 'links' }] },
    ],
    listening: [
      { lines: [{ who: 'you', hz: '请问，厕所在哪里？', py: 'Qǐng wèn, cè suǒ zài nǎ lǐ?', de: 'Entschuldigung, wo ist die Toilette?' }, { who: 'jing', hz: '厕所在左边。', py: 'Cè suǒ zài zuǒ bian.', de: 'Die Toilette ist links.' }],
        q: 'Wo ist die Toilette?', opts: ['links', 'rechts', 'geradeaus', 'am Bahnhof'] },
      { lines: [{ who: 'you', hz: '请问，火车站在哪里？', py: 'Qǐng wèn, huǒ chē zhàn zài nǎ lǐ?', de: 'Entschuldigung, wo ist der Bahnhof?' }, { who: 'jing', hz: '一直走，右边。', py: 'Yì zhí zǒu, yòu bian.', de: 'Geradeaus, rechts.' }],
        q: 'Wie kommst du zum Bahnhof?', opts: ['geradeaus, dann rechts', 'links, dann geradeaus', 'nur rechts', 'zurück'] },
    ],
    sentences: [
      { hz: '请问，火车站在哪里？', py: 'Qǐng wèn, huǒ chē zhàn zài nǎ lǐ?', de: 'Entschuldigung, wo ist der Bahnhof?', tiles: ['请问', '火车站', '在', '哪里'] },
      { hz: '我去火车站', py: 'Wǒ qù huǒ chē zhàn', de: 'Ich gehe zum Bahnhof.', tiles: ['我', '去', '火车站'] },
      { hz: '厕所在右边', py: 'Cè suǒ zài yòu bian', de: 'Die Toilette ist rechts.', tiles: ['厕所', '在', '右边'] },
    ],
    write: ['左', '右', '车'],
    speak: [{ hz: '请问，厕所在哪里？', py: 'Qǐng wèn, cè suǒ zài nǎ lǐ?', de: 'Entschuldigung, wo ist die Toilette?' }, '火车站', '左边', '右边', '一直走'],
    outro: [
      { who: 'you', hz: '谢谢！', py: 'Xiè xie!', de: 'Danke!' },
      { who: 'jing', hz: '不客气！', py: 'Bú kè qi!', de: 'Gern geschehen!' },
      { who: 'narr', de: 'Neues Wort geschenkt: 不客气 bú kèqi = „Gern geschehen“ (wörtlich: „Sei nicht so förmlich!“). Du findest den Bahnhof. Alles klar für morgen … oder?' },
    ],
  },
  {
    id: 'c2boss', chapter: 2, title: 'BOSS: Wettlauf zum Zug', emoji: '🚄', place: '火车站 · Bahnhof', boss: true,
    words: [],
    arcade: { goal: 18, time: 90, title: 'Wettlauf zum Bahnhof', icon: '🏃', unit: 'Schritte', iconOff: '👣' },
    intro: [
      { who: 'narr', de: 'Der Wecker hat nicht geklingelt. Es ist 8:40 – dein Zug nach Guilin fährt um 9:30! Du schnappst deinen Rucksack und rennst los.' },
      { who: 'mei', hz: '小德！快！快！', py: 'Xiǎo Dé! Kuài! Kuài!', de: 'Xiǎo Dé! Schnell! Schnell!' },
      { who: 'narr', de: 'Xiǎo Měi wartet mit dem Fahrrad an der Ecke. Unterwegs ruft dir die halbe Stadt etwas zu – Tante Liu, der Opa vom Glockenturm, der Polizist. Jede richtige Antwort bringt dich einen Schritt näher.' },
      { who: 'narr', de: '⏱️ 90 Sekunden. 👣 Ziel: 18 Schritte. Los!' },
    ],
    mid: [{ who: 'narr', de: '🚏 Xiǎo Měi lässt dich an einem riesigen Platz raus. Zwei gigantische Gebäude: Ist das links der Bahnhof – oder der Busbahnhof? Es ist 9:20. Frag jemanden – schnell und höflich!' }],
    finale: [
      { hz: '请问，火车站在哪里？', py: 'Qǐng wèn, huǒ chē zhàn zài nǎ lǐ?', de: 'Entschuldigung, wo ist der Bahnhof?' },
      { hz: '我去桂林。', py: 'Wǒ qù Guì lín.', de: 'Ich fahre nach Guilin.' },
      { hz: '现在几点？', py: 'Xiàn zài jǐ diǎn?', de: 'Wie spät ist es jetzt?' },
      { hz: '谢谢！再见！', py: 'Xiè xie! Zài jiàn!', de: 'Danke! Tschüss!' },
    ],
    outro: [
      { who: 'mei', hz: '小德，再见！', py: 'Xiǎo Dé, zài jiàn!', de: 'Xiǎo Dé, tschüss!' },
      { who: 'narr', de: 'Die Türen schließen sich. Durchs Fenster siehst du Xiǎo Měi winken – und daneben Tante Liu, die dir eine Tüte Litschis durch den Spalt drückt. Der Hochgeschwindigkeitszug beschleunigt auf 250 km/h.' },
      { who: 'narr', de: 'Kapitel 2 geschafft! 🎉 Nächster Halt: 桂林 Guìlín – die berühmteste Landschaft Chinas.' },
    ],
    next: 'Nächster Halt: 桂林 Guìlín – Zug, Hotel, Wetter & WeChat Pay!',
  },
);
