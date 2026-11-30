// =====================================================================
//  Kapitel 5 · 西安 Xī'ān – Vergangenheit, Geschichte, Zeichen-Detektiv
// =====================================================================

CHAPTERS[4].playable = true;
CHAPTERS[4].theme = { deco: ['🏯', '🗿', '🚲', '🍢', '🖌️', '📜', '🥁', '🏮'], bg: 'rgba(242,165,65,.12)' };

Object.assign(CAST, {
  yu:   { name: 'Xiǎo Yǔ',     hz: '小雨',   emoji: '👩‍🎓', color: '#1971c2', pitch: 1.2 },
  kong: { name: 'Meister Kǒng', hz: '孔老师', emoji: '👴', color: '#495057', pitch: 0.75 },
  ma:   { name: 'Mǎ Shīfu',    hz: '马师傅', emoji: '🧔', color: '#e8590c', pitch: 0.85 },
  kao:  { name: 'Prüfer',      hz: '考官',   emoji: '🧑‍⚖️', color: '#862e9c', pitch: 0.7 },
});

WORDS.push(
  // ---------- 5.1 Stadtmauer
  { hz: '了', py: 'le', de: '(Handlung abgeschlossen / Veränderung)', emoji: '✅',
    hint: 'Sieht aus wie ein Haken – und genau das ist es: ERLEDIGT ✓. 我吃了 = Ich habe gegessen. Chinesisch hat keine Zeitformen – 了 zeigt, dass etwas passiert IST.' },
  { hz: '昨天', py: 'zuó tiān', de: 'gestern', emoji: '⏪', hint: '昨天 – 今天 – 明天: gestern, heute, morgen. Immer + 天. Logisch, oder?' },
  { hz: '已经', py: 'yǐ jīng', de: 'schon / bereits', emoji: '⌛', hint: 'Fast immer mit 了 am Ende: 我已经吃了 = Ich habe schon gegessen. Rettet dich vor dem 5. Nachschlag!' },
  { hz: '骑', py: 'qí', de: 'reiten / (Rad) fahren', emoji: '🚴', hint: 'Links 马 (Pferd)! Man „reitet“ auch auf dem Fahrrad: 骑自行车. Rittlings drauf = 骑, drin sitzen (Bus, Zug) = 坐.' },
  { hz: '自行车', py: 'zì xíng chē', de: 'Fahrrad', emoji: '🚲', hint: '自 selbst + 行 gehen + 车 Wagen = „Selbst-geh-Wagen“. China war das „Königreich der Fahrräder“ – heute sind es E-Roller und Leihräder.' },
  { hz: '城墙', py: 'chéng qiáng', de: 'Stadtmauer', emoji: '🧱',
    hint: '城 = 土 (Erde) + 成. Früher WAR die Stadt ihre Mauer – 城 heißt Stadt UND Mauer. Xi’ans Mauer ist 13,7 km lang und komplett erhalten.' },
  { hz: '古老', py: 'gǔ lǎo', de: 'uralt', emoji: '🏺',
    hint: '古 = 十 (zehn) + 口 (Mund): Was durch zehn Generationen von Mündern weitererzählt wurde, ist ALT. 老 = alt (ein alter Mann mit Stock).' },
  { hz: '公里', py: 'gōng lǐ', de: 'Kilometer', emoji: '📏', hint: '公 = öffentlich/offiziell, 里 = Li (alte Längeneinheit, ca. 500 m). „Offizielles Li“ = Kilometer.' },

  // ---------- 5.2 Terrakotta-Armee
  { hz: '过', py: 'guo', de: '(schon mal erlebt)', emoji: '🧳',
    hint: 'Verb + 过 = Erfahrung: 我去过桂林 = Ich WAR schon mal in Guilin. Mit 没 verneint: 我没去过北京 = Ich war noch nie in Peking.' },
  { hz: '兵马俑', py: 'bīng mǎ yǒng', de: 'Terrakotta-Armee', emoji: '🗿',
    hint: '兵 Soldat (zwei Hände halten eine Axt 斤!) + 马 Pferd + 俑 Grabfigur. Über 8.000 Soldaten – und keine zwei Gesichter sind gleich.' },
  { hz: '皇帝', py: 'huáng dì', de: 'Kaiser', emoji: '👑',
    hint: '皇 = 白 + 王 (König). Der erste Kaiser 秦始皇 (221 v. Chr.) vereinheitlichte die SCHRIFT – ohne ihn würdest du heute vielleicht ganz andere Zeichen lernen!' },
  { hz: '历史', py: 'lì shǐ', de: 'Geschichte', emoji: '📚', hint: '中国有五千年的历史 – „China hat 5000 Jahre Geschichte“. Den Satz hörst du in jedem Museum mindestens dreimal.' },
  { hz: '以前', py: 'yǐ qián', de: 'früher / vorher', emoji: '⏮️', hint: '前 = vorne. Im Chinesischen liegt die Vergangenheit VORNE (前), die Zukunft HINTEN (后) – genau umgekehrt wie bei uns!' },
  { hz: '千', py: 'qiān', de: 'tausend', emoji: '🔢', hint: 'Ein 十 mit einem Strich oben drauf. Und Achtung: Chinesen zählen in 万 (10.000): 一万 = 10.000, 十万 = 100.000.' },
  { hz: '有名', py: 'yǒu míng', de: 'berühmt', emoji: '🌟', hint: '有 haben + 名 Name = „einen Namen haben“ = berühmt. Wie im Deutschen: „sich einen Namen machen“!' },
  { hz: '发现', py: 'fā xiàn', de: 'entdecken', emoji: '🔍', hint: '1974 gruben Bauern hier einen Brunnen – und fanden Tonscherben. Einer der Bauern gab danach jahrelang im Museum Autogramme.' },

  // ---------- 5.3 Muslimisches Viertel
  { hz: '羊肉', py: 'yáng ròu', de: 'Lammfleisch', emoji: '🐑',
    hint: '羊 = Schaf mit zwei Hörnern oben. Und: 羊 + 大 = 美 (schön)! Ein großes, fettes Schaf war für die alten Chinesen der Inbegriff von Schönheit.' },
  { hz: '串', py: 'chuàn', de: 'Spieß', emoji: '🍢', hint: 'Das beste Bildzeichen überhaupt: zwei Fleischstücke auf einem Spieß! 羊肉串 = Lammspieß mit Kreuzkümmel.' },
  { hz: '饺子', py: 'jiǎo zi', de: 'Teigtaschen (Jiaozi)', emoji: '🥟', hint: 'Sie sehen aus wie alte Silberbarren – deshalb isst man sie zu Neujahr für Reichtum. Im Norden DAS Familienessen.' },
  { hz: '包子', py: 'bāo zi', de: 'gefülltes Dampfbrötchen', emoji: '🥯', hint: '包 = einwickeln. Erinnerst du dich? Oma Wang hat dir drei Tüten 包子 für die Busfahrt eingepackt!' },
  { hz: '碗', py: 'wǎn', de: 'Schale (auch Zählwort)', emoji: '🥣', hint: 'Links 石 = Stein (Schalen waren aus Stein/Keramik). Als Zählwort: 一碗面 = eine Schale Nudeln.' },
  { hz: '饱', py: 'bǎo', de: 'satt', emoji: '🫃', hint: '饣 (Essen) + 包 (eingewickelt) – alles voll! 我吃饱了 = Ich bin satt. Der wichtigste Satz bei jeder chinesischen Gastfamilie.' },
  { hz: '尝', py: 'cháng', de: 'probieren / kosten', emoji: '👅', hint: 'Verdoppelt klingt es lockerer: 尝尝！ = Probier mal! Das sagen Straßenhändler mit einem Löffel vor deiner Nase.' },
  { hz: '再', py: 'zài', de: 'noch einmal / wieder', emoji: '🔁', hint: 'Kennst du aus 再见 (wieder-sehen)! 再来一个！ = Noch einen! 再来一碗！ = Noch eine Schale!' },

  // ---------- 5.4 Kalligraphie
  { hz: '写', py: 'xiě', de: 'schreiben', emoji: '✍️', hint: '写字 = Zeichen schreiben. Oben ein Deckel, unten ein Vogel, der übers Papier hüpft – so leicht soll der Pinsel sein.' },
  { hz: '字', py: 'zì', de: 'Schriftzeichen', emoji: '🀄', hint: 'Ein Kind (子) unter einem Dach (宀): Das Kind sitzt im Haus und lernt Zeichen. Genau wie du!' },
  { hz: '学', py: 'xué', de: 'lernen', emoji: '🎒', hint: 'Auch ein Kind (子) unter einem Dach – oben die Hände des Lehrers. 学生 = Schüler/Student, 学校 = Schule.' },
  { hz: '难', py: 'nán', de: 'schwierig', emoji: '🧗', hint: '中文很难吗？ – „Ist Chinesisch schwer?“ Die ehrliche Antwort: 有点难，可是很有意思 (etwas schwer, aber spannend)!' },
  { hz: '容易', py: 'róng yì', de: 'leicht / einfach', emoji: '🍰', hint: 'Das Gegenteil von 难. Chinesische Grammatik ist übrigens 很容易: keine Zeitformen, keine Artikel, keine Fälle!' },
  { hz: '笔', py: 'bǐ', de: 'Stift / Pinsel', emoji: '🖌️', hint: 'GENIAL: oben ⺮ (Bambus), unten 毛 (Haar). Ein Bambusrohr mit Haaren = PINSEL! 毛笔 = Schreibpinsel.' },
  { hz: '纸', py: 'zhǐ', de: 'Papier', emoji: '📜', hint: '纟= Seide (früher schrieb man auf Seide). Papier wurde um 105 n. Chr. in China erfunden – eine der „vier großen Erfindungen“.' },
  { hz: '练习', py: 'liàn xí', de: 'üben', emoji: '🔁', hint: '练 = trainieren, 习 = üben (ein Vogel, der Flügelschlagen übt!). Konfuzius: 学而时习之 – „Lernen und regelmäßig üben“.' },

  // ---------- 5.5 Pagode & Vergangenheit
  { hz: '去年', py: 'qù nián', de: 'letztes Jahr', emoji: '📆', hint: '去 = gehen → das „gegangene“ Jahr. 今年 = dieses Jahr, 明年 = nächstes Jahr. Gleiches Muster wie bei 天!' },
  { hz: '上个月', py: 'shàng ge yuè', de: 'letzten Monat', emoji: '🗓️', hint: '上 = oben = VORHER! 下个月 = nächster Monat. Die Zeit fließt im Chinesischen von oben nach unten – wie Text auf einer Schriftrolle.' },
  { hz: '小时候', py: 'xiǎo shí hou', de: 'als Kind / in der Kindheit', emoji: '🧒', hint: '„Kleine Zeit“ – als man klein war. 我小时候… = Als ich klein war …' },
  { hz: '第一次', py: 'dì yī cì', de: 'das erste Mal', emoji: '🥇', hint: '第 + Zahl = Ordnungszahl: 第一 = erster, 第二 = zweiter. 我第一次来中国 = Ich bin zum ersten Mal in China.' },
  { hz: '次', py: 'cì', de: 'Mal', emoji: '🔂', hint: 'Links 冫 (Eis) – nein, hier ist es kein Eis, nur zwei Striche. 一次 = einmal, 三次 = dreimal (wie bei der Medizin in Guilin!).' },
  { hz: '以后', py: 'yǐ hòu', de: 'später / danach', emoji: '⏭️', hint: '后 = hinten. Die Zukunft liegt im Chinesischen HINTER dir (weil man sie nicht sehen kann)! 以后 = danach.' },
  { hz: '从来', py: 'cóng lái', de: '(noch) nie (mit 没)', emoji: '🚫', hint: '从来没 + Verb + 过 = noch NIE: 我从来没吃过羊肉串 = Ich habe noch nie Lammspieße gegessen. 从 = zwei Menschen, die einander folgen.' },
  { hz: '时间', py: 'shí jiān', de: 'Zeit', emoji: '⏳', hint: '时 = Sonne (日) + 寸 (Maß): die Sonne messen = Zeit! 我没有时间 = Ich habe keine Zeit.' },

  // ---------- 5.6 Vergleichen
  { hz: '比', py: 'bǐ', de: 'als (Vergleich)', emoji: '⚖️', hint: 'Zwei Personen nebeneinander, die sich vergleichen. Muster: A 比 B + Adjektiv: 成都比桂林辣 = Chengdu ist schärfer als Guilin. KEIN 很 davor!' },
  { hz: '更', py: 'gèng', de: 'noch (mehr)', emoji: '⬆️', hint: '西安很古老，北京更大 = Xi’an ist sehr alt, Peking noch größer.' },
  { hz: '最', py: 'zuì', de: 'am meisten / -ste', emoji: '🏆', hint: '最 + Adjektiv = Superlativ: 最好 = am besten, 最喜欢 = am liebsten. Einfacher geht’s nicht!' },
  { hz: '一样', py: 'yí yàng', de: 'gleich / genauso', emoji: '🟰', hint: 'A 和 B 一样 = A und B sind gleich. 不一样 = anders. 样 kennst du aus 怎么样!' },
  { hz: '多', py: 'duō', de: 'viel(e)', emoji: '➕', hint: 'Zweimal 夕 (Abend) = viele Abende = VIEL. Kennst du aus 多少钱! 人很多 = Es sind viele Leute da.' },
  { hz: '少', py: 'shǎo', de: 'wenig', emoji: '➖', hint: '小 (klein) mit einem Strich unten weggeschnitten = wenig. 多 + 少 = 多少 (wie viel)!' },
  { hz: '远', py: 'yuǎn', de: 'weit (entfernt)', emoji: '🗺️', hint: '辶 = gehen (ein Fuß auf dem Weg). Alles mit 辶 hat mit Bewegung zu tun: 这, 过, 远, 近, 还 …' },
  { hz: '近', py: 'jìn', de: 'nah', emoji: '📍', hint: 'Auch mit 辶 (gehen) + 斤 (Klang). 远 und 近 – weit und nah – haben beide den Weg-Radikal!' },
);

Object.assign(CHAR_INFO, {
  '昨': { py: 'zuó', de: 'gestern' }, '已': { py: 'yǐ', de: 'bereits' }, '经': { py: 'jīng', de: 'durch; Klassiker' },
  '自': { py: 'zì', de: 'selbst', hint: 'Ursprünglich eine Nase – man zeigt auf seine Nase, wenn man „ich selbst“ meint!' },
  '行': { py: 'xíng', de: 'gehen; okay' }, '城': { py: 'chéng', de: 'Stadt, Stadtmauer' }, '墙': { py: 'qiáng', de: 'Mauer' },
  '古': { py: 'gǔ', de: 'alt (antik)', hint: 'Zehn (十) Münder (口) – durch zehn Generationen erzählt.' }, '老': { py: 'lǎo', de: 'alt' },
  '公': { py: 'gōng', de: 'öffentlich' },
  '兵': { py: 'bīng', de: 'Soldat', hint: 'Zwei Hände halten eine Axt (斤).' }, '俑': { py: 'yǒng', de: 'Grabfigur' },
  '皇': { py: 'huáng', de: 'Kaiser' }, '帝': { py: 'dì', de: 'Kaiser, Gott' }, '历': { py: 'lì', de: 'Erfahrung, Kalender' }, '史': { py: 'shǐ', de: 'Geschichte' },
  '前': { py: 'qián', de: 'vorne, vorher' }, '后': { py: 'hòu', de: 'hinten, nachher' }, '发': { py: 'fā', de: 'aussenden; reich werden' },
  '羊': { py: 'yáng', de: 'Schaf', hint: 'Ein Schafskopf mit zwei Hörnern.' }, '饺': { py: 'jiǎo', de: 'Teigtasche' }, '包': { py: 'bāo', de: 'einwickeln; Tasche' },
  '容': { py: 'róng', de: 'aufnehmen' }, '易': { py: 'yì', de: 'leicht' }, '练': { py: 'liàn', de: 'trainieren' },
  '习': { py: 'xí', de: 'üben', hint: 'Ein Vogel, der das Flügelschlagen übt.' },
  '时': { py: 'shí', de: 'Zeit, Stunde', hint: 'Sonne (日) + Maß (寸) = die Sonne messen.' }, '候': { py: 'hou', de: 'Zeit (in 时候)' },
  '第': { py: 'dì', de: '(Ordnungszahl-Vorsilbe)' }, '从': { py: 'cóng', de: 'von, folgen', hint: 'Zwei Menschen (人人), einer folgt dem anderen.' },
  '来': { py: 'lái', de: 'kommen' }, '毛': { py: 'máo', de: 'Haar' }, '而': { py: 'ér', de: 'und, aber' }, '之': { py: 'zhī', de: '(altes Partikel)' },
  '海': { py: 'hǎi', de: 'Meer' }, '洗': { py: 'xǐ', de: 'waschen' }, '汤': { py: 'tāng', de: 'Suppe' }, '村': { py: 'cūn', de: 'Dorf' },
  '草': { py: 'cǎo', de: 'Gras' }, '花': { py: 'huā', de: 'Blume' }, '田': { py: 'tián', de: 'Feld' },
  '每': { py: 'měi', de: 'jeder' }, '成': { py: 'chéng', de: 'werden, gelingen' }, '都': { py: 'dū', de: 'Hauptstadt (dū) / alle (dōu)' },
  '京': { py: 'jīng', de: 'Hauptstadt' },
  '美': { py: 'měi', de: 'schön', hint: 'Ein großes (大) Schaf (羊) – Schönheit!' },
});

// ---------- Zeichen-Detektiv: Radikal + Zeichen (has = enthält das Radikal)
const DETECTIVE = [
  { radical: '氵', name: 'Wasser', lore: '氵 = drei Wassertropfen. Alles Flüssige! Achtung bei 冷: Das sind nur ZWEI Striche (冫 = Eis).',
    chars: [['河', 'hé', 'Fluss', 1], ['酒', 'jiǔ', 'Alkohol', 1], ['海', 'hǎi', 'Meer', 1], ['洗', 'xǐ', 'waschen', 1], ['汤', 'tāng', 'Suppe', 1],
      ['冷', 'lěng', 'kalt (冫 Eis!)', 0], ['村', 'cūn', 'Dorf (木)', 0], ['和', 'hé', 'und', 0], ['吃', 'chī', 'essen', 0]] },
  { radical: '口', name: 'Mund', lore: '口 links = Mund: essen, trinken, sprechen, singen. FALLE: 国 hat einen großen Rahmen (囗 = Umzäunung), keinen Mund!',
    chars: [['吃', 'chī', 'essen', 1], ['喝', 'hē', 'trinken', 1], ['唱', 'chàng', 'singen', 1], ['叫', 'jiào', 'rufen', 1], ['吗', 'ma', 'Fragewort', 1],
      ['国', 'guó', 'Land (囗 Rahmen!)', 0], ['田', 'tián', 'Feld', 0], ['日', 'rì', 'Sonne', 0], ['目', 'mù', 'Auge', 0]] },
  { radical: '亻', name: 'Mensch', lore: '亻 = ein stehender Mensch. FALLEN: 她 hat 女 (Frau), und 行 hat 彳 (Schritt) – das sind zwei Striche, nicht einer!',
    chars: [['你', 'nǐ', 'du', 1], ['他', 'tā', 'er', 1], ['住', 'zhù', 'wohnen', 1], ['休', 'xiū', 'ruhen', 1], ['信', 'xìn', 'Nachricht', 1],
      ['她', 'tā', 'sie (女!)', 0], ['行', 'xíng', 'gehen (彳!)', 0], ['好', 'hǎo', 'gut', 0], ['村', 'cūn', 'Dorf', 0]] },
  { radical: '艹', name: 'Pflanze', lore: '艹 = Gras/Pflanze oben. Tee, Gemüse, Medizin – alles aus Pflanzen! FALLEN: 笔 hat ⺮ (Bambus), und 学 hat ⺍.',
    chars: [['茶', 'chá', 'Tee', 1], ['菜', 'cài', 'Gemüse', 1], ['药', 'yào', 'Medizin', 1], ['草', 'cǎo', 'Gras', 1], ['花', 'huā', 'Blume', 1],
      ['笔', 'bǐ', 'Pinsel (⺮!)', 0], ['学', 'xué', 'lernen', 0], ['美', 'měi', 'schön', 0], ['米', 'mǐ', 'Reis', 0]] },
];

// ---------- Echtes Material
const BIKE = `<div class="realia sign" style="background:#8a4b0f">
  <div class="rs-title">🚲 城墙自行车</div>
  <div class="rs-line">一辆 · 3小时：<b>¥45</b></div>
  <div class="rs-line">双人车 · 3小时：<b>¥90</b></div>
  <div class="rs-line">押金：<b>¥200</b></div>
  <div class="rs-small">城墙一圈：13.7公里 · 开放时间 8:00–22:00</div></div>`;
const MUSEUM = `<div class="realia plaque">
  <div class="pl-title">秦始皇兵马俑博物馆</div>
  <div class="pl-line">发现时间：<b>1974年</b></div>
  <div class="pl-line">兵马俑：<b>8000多个</b></div>
  <div class="pl-line">历史：<b>2200多年</b></div>
  <div class="pl-small">世界第八大奇迹</div></div>`;
const SCROLL = `<div class="realia scroll"><div class="sc-text">学而时习之</div><div class="sc-seal">孔</div></div>`;

LESSONS.push(
  {
    id: 'c5l1', chapter: 5, title: 'Mit dem Rad auf der Stadtmauer', emoji: '🚲', place: '西安城墙 · Stadtmauer',
    words: ['了', '昨天', '已经', '骑', '自行车', '城墙', '古老', '公里'],
    intro: [
      { who: 'narr', de: 'Xi’an. 3.100 Jahre alt. Hauptstadt von 13 Dynastien, Startpunkt der Seidenstraße. Als hier schon ein Kaiser regierte, war Berlin noch ein Sumpf.' },
      { who: 'narr', de: 'Lánlan hat dich an ihre Studienfreundin weitergereicht: Xiǎo Yǔ (小雨, „kleiner Regen“), Archäologie-Studentin, Brille, spricht schneller, als du hören kannst.' },
      { who: 'yu', hz: '小德！你吃了吗？', py: 'Xiǎo Dé! Nǐ chī le ma?', de: 'Xiǎo Dé! Hast du schon gegessen?' },
      { who: 'narr', de: 'Moment, 吃了? Das 了 ist neu – und ab jetzt überall. Chinesisch hat keine Vergangenheitsform wie „aß“ oder „habe gegessen“. Stattdessen hängt man 了 an: Die Sache ist ERLEDIGT. ✓' },
      { who: 'yu', hz: '我们骑自行车吧！城墙很古老！', py: 'Wǒ men qí zì xíng chē ba! Chéng qiáng hěn gǔ lǎo!', de: 'Lass uns Rad fahren! Die Stadtmauer ist uralt!' },
    ],
    extra: [
      { prompt: `${BIKE}<p>🔍 Was kostet ein Fahrrad für 3 Stunden?</p>`, opts: ['45 Yuan', '90 Yuan', '200 Yuan', '13,7 Yuan'], explain: '一辆 = ein (Fahrrad), 3小时 = 3 Stunden: ¥45. Die ¥200 sind 押金 – die Kaution.' },
      { prompt: `${BIKE}<p>🔍 Wie lang ist eine Runde auf der Mauer?</p>`, opts: ['13,7 km', '3 km', '45 km', '8 km'], explain: '城墙一圈 = eine Runde Stadtmauer: 13.7公里. Und 公里 kennst du jetzt!' },
      { prompt: '<p>Was bedeutet <b class="hz-inline">我吃了</b>?</p>', opts: ['Ich habe gegessen.', 'Ich esse gerade.', 'Ich werde essen.', 'Ich esse nicht.'], explain: '了 = abgeschlossen. Das Verb 吃 bleibt immer gleich – nur das 了 zeigt: schon passiert.' },
      { prompt: '<p>Fahrrad oder Zug? Was ist richtig?</p>', opts: ['骑自行车，坐火车', '坐自行车，骑火车', '骑自行车，骑火车', '坐自行车，坐火车'], hz: true, explain: 'Rittlings drauf (Rad, Pferd, Roller) = 骑. Drin sitzen (Zug, Bus, Flugzeug) = 坐.' },
    ],
    dialogs: [
      { who: 'yu', hz: '你吃了吗？', py: 'Nǐ chī le ma?', de: 'Hast du schon gegessen?',
        opts: [{ hz: '吃了，谢谢！', py: 'Chī le, xiè xie!', de: 'Ja, danke!' }, { hz: '我是了。', py: 'Wǒ shì le.', de: 'Ich bin erledigt.' }, { hz: '我骑了。', py: 'Wǒ qí le.', de: 'Ich bin geritten.' }] },
      { who: 'yu', hz: '你昨天到西安了吗？', py: 'Nǐ zuó tiān dào Xī ān le ma?', de: 'Bist du gestern in Xi’an angekommen?',
        opts: [{ hz: '对，我昨天到了。', py: 'Duì, wǒ zuó tiān dào le.', de: 'Ja, ich bin gestern angekommen.' }, { hz: '我明天到了。', py: 'Wǒ míng tiān dào le.', de: 'Ich bin morgen angekommen. (?!)' }, { hz: '我是自行车。', py: 'Wǒ shì zì xíng chē.', de: 'Ich bin ein Fahrrad.' }] },
    ],
    listening: [
      { lines: [{ who: 'yu', hz: '我们骑了十三公里！我已经很累了！', py: 'Wǒ men qí le shí sān gōng lǐ! Wǒ yǐ jīng hěn lèi le!', de: 'Wir sind 13 Kilometer gefahren! Ich bin schon total müde!' }],
        q: 'Wie weit seid ihr gefahren?', opts: ['13 km', '3 km', '30 km', '10 km'] },
    ],
    sentences: [
      { hz: '我已经吃了', py: 'Wǒ yǐ jīng chī le', de: 'Ich habe schon gegessen.', tiles: ['我', '已经', '吃', '了'] },
      { hz: '昨天我骑自行车了', py: 'Zuó tiān wǒ qí zì xíng chē le', de: 'Gestern bin ich Fahrrad gefahren.', tiles: ['昨天', '我', '骑', '自行车', '了'] },
      { hz: '城墙非常古老', py: 'Chéng qiáng fēi cháng gǔ lǎo', de: 'Die Stadtmauer ist uralt.', tiles: ['城墙', '非常', '古老'] },
    ],
    write: ['了', '古'],
    speak: [{ hz: '我吃了。', py: 'Wǒ chī le.', de: 'Ich habe gegessen.' }, { hz: '我已经很累了！', py: 'Wǒ yǐ jīng hěn lèi le!', de: 'Ich bin schon total müde!' }, '自行车', '昨天'],
    outro: [
      { who: 'narr', de: 'Oben auf der Mauer: Links die Hochhäuser des modernen Xi’an, rechts die geschwungenen Dächer der Altstadt. Ein Mann spielt Erhu (chinesische Geige) auf einem Wachturm.' },
      { who: 'yu', hz: '明天我们去看兵马俑！你去过吗？', py: 'Míng tiān wǒ men qù kàn bīng mǎ yǒng! Nǐ qù guo ma?', de: 'Morgen schauen wir uns die Terrakotta-Armee an! Warst du schon mal da?' },
    ],
  },
  {
    id: 'c5l2', chapter: 5, title: 'Die Terrakotta-Armee', emoji: '🗿', place: '兵马俑博物馆 · Museum',
    words: ['过', '兵马俑', '皇帝', '历史', '以前', '千', '有名', '发现'],
    intro: [
      { who: 'narr', de: 'Halle 1 ist so groß wie drei Fußballfelder. Unter dir stehen in langen Reihen tausende lebensgroße Tonsoldaten, Pferde, Wagen. Alle blicken nach Osten. Seit 2.200 Jahren.' },
      { who: 'yu', hz: '你以前看过兵马俑吗？', py: 'Nǐ yǐ qián kàn guo bīng mǎ yǒng ma?', de: 'Hast du die Terrakotta-Armee früher schon mal gesehen?' },
      { who: 'narr', de: 'Noch ein Vergangenheits-Wörtchen: 过 (guo). Es heißt „schon mal erlebt“. 了 = ist passiert. 过 = habe ich schon mal gemacht (Erfahrung).' },
      { who: 'yu', hz: '这是秦始皇的军队。他是中国第一个皇帝！', py: 'Zhè shì Qín Shǐ huáng de jūn duì. Tā shì Zhōng guó dì yī ge huáng dì!', de: 'Das ist die Armee von Qin Shi Huang. Er war Chinas erster Kaiser!' },
      { who: 'narr', de: 'Und er hat etwas getan, das dich direkt betrifft: Er hat die chinesische SCHRIFT vereinheitlicht. Vorher schrieb jedes Königreich anders. Seit ihm können alle Chinesen dieselben Zeichen lesen – auch wenn sie völlig verschiedene Dialekte sprechen.' },
    ],
    extra: [
      { prompt: `${MUSEUM}<p>🔍 Wann wurde die Armee entdeckt?</p>`, opts: ['1974', '2200', '8000', '1994'], explain: '发现时间 = Entdeckungszeit: 1974年. (发现 – kennst du jetzt!)' },
      { prompt: `${MUSEUM}<p>🔍 Was bedeutet <b class="hz-inline">8000多个</b>?</p>`, opts: ['mehr als 8.000', 'genau 8.000', 'weniger als 8.000', '800'], explain: 'Zahl + 多 = „mehr als“. 8000多个 = über 8.000 Stück. 2200多年 = über 2.200 Jahre.' },
      { prompt: '<p>Was ist der Unterschied? <b class="hz-inline">我去了北京</b> vs. <b class="hz-inline">我去过北京</b></p>', opts: ['了 = bin hingefahren; 过 = war schon mal dort', 'kein Unterschied', '了 = Zukunft; 过 = Vergangenheit', '过 = höflicher'], explain: '了: Die Handlung ist passiert (ich bin nach Peking gefahren – vielleicht noch dort). 过: Erfahrung, irgendwann im Leben.' },
      { prompt: '<p>Wie viel ist <b class="hz-inline">一万</b>?</p>', opts: ['10.000', '1.000', '100', '1.000.000'], explain: 'Chinesen zählen in 万 (10.000er-Schritten). 一万 = 10.000. Eine Million = 一百万 („hundert Zehntausend“).' },
    ],
    dialogs: [
      { who: 'yu', hz: '你去过北京吗？', py: 'Nǐ qù guo Běi jīng ma?', de: 'Warst du schon mal in Peking?',
        opts: [{ hz: '没去过，可是我想去！', py: 'Méi qù guo, kě shì wǒ xiǎng qù!', de: 'Noch nie, aber ich will hin!' }, { hz: '不去过。', py: 'Bú qù guo.', de: '(Falsch – mit 过 immer 没!)' }, { hz: '我是北京。', py: 'Wǒ shì Běi jīng.', de: 'Ich bin Peking.' }] },
      { who: 'yu', hz: '兵马俑有名吗？', py: 'Bīng mǎ yǒng yǒu míng ma?', de: 'Ist die Terrakotta-Armee berühmt?',
        opts: [{ hz: '非常有名！', py: 'Fēi cháng yǒu míng!', de: 'Super berühmt!' }, { hz: '我很有名。', py: 'Wǒ hěn yǒu míng.', de: 'ICH bin sehr berühmt.' }, { hz: '我吃过了。', py: 'Wǒ chī guo le.', de: 'Hab ich schon gegessen.' }] },
    ],
    listening: [
      { lines: [{ who: 'yu', hz: '一九七四年，几个农民发现了兵马俑。', py: 'Yī jiǔ qī sì nián, jǐ ge nóng mín fā xiàn le bīng mǎ yǒng.', de: '1974 entdeckten ein paar Bauern die Terrakotta-Armee.' }],
        q: 'Wer hat die Armee entdeckt?', opts: ['ein paar Bauern', 'der Kaiser', 'Archäologen', 'Touristen'] },
    ],
    sentences: [
      { hz: '我去过桂林', py: 'Wǒ qù guo Guì lín', de: 'Ich war schon mal in Guilin.', tiles: ['我', '去', '过', '桂林'] },
      { hz: '中国的历史很古老', py: 'Zhōng guó de lì shǐ hěn gǔ lǎo', de: 'Chinas Geschichte ist sehr alt.', tiles: ['中国', '的', '历史', '很', '古老'] },
      { hz: '兵马俑非常有名', py: 'Bīng mǎ yǒng fēi cháng yǒu míng', de: 'Die Terrakotta-Armee ist sehr berühmt.', tiles: ['兵马俑', '非常', '有名'] },
    ],
    write: ['千', '史'],
    speak: [{ hz: '我去过桂林。', py: 'Wǒ qù guo Guì lín.', de: 'Ich war schon mal in Guilin.' }, { hz: '我没去过北京。', py: 'Wǒ méi qù guo Běi jīng.', de: 'Ich war noch nie in Peking.' }, '兵马俑', '皇帝'],
    outro: [
      { who: 'narr', de: 'Du entdeckst einen kleinen Soldaten mit Schnurrbart und schiefem Grinsen. Xiǎo Yǔ lacht: „Der sieht aus wie Onkel Zhang!“ – Du kennst Onkel Zhang ja nicht, aber du stimmst zu.' },
      { who: 'yu', hz: '我饿了！我们去回民街吧！', py: 'Wǒ è le! Wǒ men qù Huí mín jiē ba!', de: 'Ich hab Hunger bekommen! Lass uns ins Muslimische Viertel gehen!' },
      { who: 'narr', de: '饿了 – mit 了 heißt das: „Ich BIN hungrig GEWORDEN.“ 了 zeigt nicht nur Vergangenheit, sondern auch Veränderung!' },
    ],
  },
  {
    id: 'c5l3', chapter: 5, title: 'Im Muslimischen Viertel', emoji: '🍢', place: '回民街 · Muslimisches Viertel',
    words: ['羊肉', '串', '饺子', '包子', '碗', '饱', '尝', '再'],
    intro: [
      { who: 'narr', de: 'Rauch von hundert Grills, Kreuzkümmel in der Luft, Männer mit weißen Kappen, die Teig durch die Luft schleudern. Die Hui-Muslime leben hier seit über 1.000 Jahren – Nachfahren von Händlern der Seidenstraße.' },
      { who: 'ma', hz: '羊肉串！五块一串！尝尝！', py: 'Yáng ròu chuàn! Wǔ kuài yí chuàn! Cháng chang!', de: 'Lammspieße! 5 Kuai pro Spieß! Probier mal!' },
      { who: 'narr', de: 'Mǎ Shīfu („Meister Ma“) grillt seit 30 Jahren am selben Platz. Viele Hui-Muslime tragen den Familiennamen 马 – ja, wie Pferd. Kein Witz.' },
      { who: 'narr', de: 'Und hier gibt es Biangbiang-Nudeln: Ihr Zeichen „biáng“ hat 58 (!) Striche – das komplizierteste Zeichen im Alltag. Selbst die meisten Chinesen müssen es nachschlagen.' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🍢</div><p>Welches Zeichen sieht aus wie ein Spieß mit zwei Fleischstücken?</p>', opts: ['串', '中', '吃', '口'], hz: true, explain: '串 chuàn – zwei 口 auf einem Stab. Und 中 (Mitte) ist ein Pfeil durch EINE Zielscheibe.' },
      { prompt: '<div class="big-emoji">🐑 + 🐘</div><p><b class="hz-inline">羊</b> (Schaf) + <b class="hz-inline">大</b> (groß) = <b class="hz-inline">美</b>. Was heißt das?</p>', opts: ['schön', 'fett', 'Lamm', 'Bauer'], explain: '美 měi = schön. Für die alten Chinesen war ein großes, fettes Schaf der Inbegriff von Schönheit. Und 美国 = „schönes Land“ = USA!' },
      { prompt: '<p>Die Gastgeberin legt dir zum 4. Mal nach. Was sagst du?</p>', opts: ['我吃饱了，谢谢！', '再来一碗！', '我饿了！', '我要包子！'], hz: true, explain: '我吃饱了 = Ich bin satt (geworden). Mit 了 – weil sich etwas verändert hat: vorher hungrig, jetzt satt!' },
    ],
    haggle: { who: 'ma', item: '羊肉', emoji: '🍢', start: 60, floor: 35 },
    dialogs: [
      { who: 'ma', hz: '好吃吗？再来一串？', py: 'Hǎo chī ma? Zài lái yí chuàn?', de: 'Lecker? Noch einen Spieß?',
        opts: [{ hz: '好！再来两串！', py: 'Hǎo! Zài lái liǎng chuàn!', de: 'Ja! Noch zwei!' }, { hz: '我是羊。', py: 'Wǒ shì yáng.', de: 'Ich bin ein Schaf.' }, { hz: '我去过羊肉。', py: 'Wǒ qù guo yáng ròu.', de: 'Ich war schon mal im Lammfleisch.' }] },
      { who: 'yu', hz: '你吃饱了吗？', py: 'Nǐ chī bǎo le ma?', de: 'Bist du satt?', note: 'Du hattest 6 Spieße, 2 Schalen Nudeln und 4 Dampfbrötchen.',
        opts: [{ hz: '吃饱了！太饱了！', py: 'Chī bǎo le! Tài bǎo le!', de: 'Satt! Viel zu satt!' }, { hz: '我很饿。', py: 'Wǒ hěn è.', de: 'Ich hab großen Hunger.' }, { hz: '我不尝。', py: 'Wǒ bù cháng.', de: 'Ich probiere nicht.' }] },
    ],
    listening: [
      { lines: [{ who: 'yu', hz: '我要一碗面，十个饺子，和两个包子。', py: 'Wǒ yào yì wǎn miàn, shí ge jiǎo zi, hé liǎng ge bāo zi.', de: 'Ich möchte eine Schale Nudeln, zehn Jiaozi und zwei Baozi.' }],
        q: 'Wie viele Jiaozi bestellt Xiǎo Yǔ?', opts: ['10', '2', '1', '12'] },
    ],
    sentences: [
      { hz: '我吃饱了', py: 'Wǒ chī bǎo le', de: 'Ich bin satt.', tiles: ['我', '吃', '饱', '了'] },
      { hz: '再来一碗面', py: 'Zài lái yì wǎn miàn', de: 'Noch eine Schale Nudeln!', tiles: ['再', '来', '一', '碗', '面'] },
      { hz: '你尝尝羊肉串', py: 'Nǐ cháng chang yáng ròu chuàn', de: 'Probier mal die Lammspieße.', tiles: ['你', '尝', '尝', '羊肉', '串'] },
    ],
    write: ['羊', '串'],
    speak: [{ hz: '我吃饱了！', py: 'Wǒ chī bǎo le!', de: 'Ich bin satt!' }, { hz: '再来一串！', py: 'Zài lái yí chuàn!', de: 'Noch einen Spieß!' }, '饺子', '包子', { hz: '尝尝！', py: 'Cháng chang!', de: 'Probier mal!' }],
    outro: [
      { who: 'ma', hz: '小伙子，你的中文很好！', py: 'Xiǎo huǒ zi, nǐ de Zhōng wén hěn hǎo!', de: 'Junger Mann, dein Chinesisch ist gut!' },
      { who: 'narr', de: 'Das hörst du in China oft – schon nach zwei Wörtern. Die richtige bescheidene Antwort: 哪里哪里 (nǎli nǎli, „wo denn, wo denn?“) = „Ach was, gar nicht!“' },
      { who: 'yu', hz: '明天我带你去见孔老师。他是书法家！', py: 'Míng tiān wǒ dài nǐ qù jiàn Kǒng lǎo shī. Tā shì shū fǎ jiā!', de: 'Morgen bringe ich dich zu Meister Kong. Er ist Kalligraph!' },
    ],
  },
  {
    id: 'c5l4', chapter: 5, title: 'Zeichen-Detektiv bei Meister Kong', emoji: '🖌️', place: '碑林 · Stelenwald',
    words: ['写', '字', '学', '难', '容易', '笔', '纸', '练习'],
    intro: [
      { who: 'narr', de: 'Der „Stelenwald“ (碑林): 3.000 Steintafeln mit eingemeißelten Zeichen, manche über 1.000 Jahre alt. Hier lernten früher Kaiser-Beamte schreiben. Davor ein winziger Laden voller Pinsel – der von Meister Kong.' },
      { who: 'kong', hz: '你想学写字吗？', py: 'Nǐ xiǎng xué xiě zì ma?', de: 'Möchtest du lernen, Zeichen zu schreiben?' },
      { who: 'narr', de: 'Meister Kong, 81, behauptet, ein Nachfahre von Konfuzius (孔子) zu sein. Das behaupten in China etwa 4 Millionen Menschen. Aber bei ihm glaubst du es.' },
      { who: 'kong', hz: '汉字不难。你要会看部首。', py: 'Hàn zì bù nán. Nǐ yào huì kàn bù shǒu.', de: 'Chinesische Zeichen sind nicht schwer. Du musst die Radikale lesen können.' },
      { who: 'narr', de: '部首 = Radikale – die Bausteine, die du schon seit dem Dorf sammelst. Zeit für eine Prüfung: Werde zum Zeichen-Detektiv!' },
    ],
    detective: DETECTIVE,
    extra: [
      { prompt: `${SCROLL}<p>🔍 Alte Schriftrollen liest man anders! In welcher Richtung?</p>`, opts: ['von oben nach unten, rechts beginnend', 'von links nach rechts', 'von unten nach oben', 'von rechts nach links, waagerecht'], explain: 'Klassisch: senkrechte Spalten, von RECHTS nach links. Hier steht also 学而时习之 – Konfuzius: „Lernen und es regelmäßig üben.“ Das rote Siegel ist der Name des Künstlers.' },
      { prompt: '<div class="big-emoji">🎋 + 💇</div><p>Bambus (⺮) + Haar (毛) = ?</p>', opts: ['笔 – Pinsel', '纸 – Papier', '字 – Zeichen', '书 – Buch'], explain: '笔 = ein Bambusrohr mit Haaren = Pinsel. Heute heißt auch jeder Kugelschreiber 笔 – obwohl keine Haare mehr dran sind!' },
    ],
    dialogs: [
      { who: 'kong', hz: '你觉得汉字难不难？', py: 'Nǐ jué de Hàn zì nán bu nán?', de: 'Findest du chinesische Zeichen schwer?',
        opts: [{ hz: '有点难，可是很有意思！', py: 'Yǒu diǎn nán, kě shì hěn yǒu yì si!', de: 'Etwas schwer, aber sehr spannend!' }, { hz: '我是汉字。', py: 'Wǒ shì Hàn zì.', de: 'Ich bin ein Zeichen.' }, { hz: '难一点。', py: 'Nán yì diǎn.', de: '(Grammatik falsch!)' }] },
      { who: 'kong', hz: '你每天练习吗？', py: 'Nǐ měi tiān liàn xí ma?', de: 'Übst du jeden Tag?',
        opts: [{ hz: '每天练习！我用一个App。', py: 'Měi tiān liàn xí! Wǒ yòng yí ge App.', de: 'Jeden Tag! Mit einer App.' }, { hz: '我没有纸。', py: 'Wǒ méi yǒu zhǐ.', de: 'Ich hab kein Papier.' }, { hz: '我吃饱了。', py: 'Wǒ chī bǎo le.', de: 'Ich bin satt.' }] },
    ],
    listening: [
      { lines: [{ who: 'kong', hz: '写字要先写上面，再写下面；先写左边，再写右边。', py: 'Xiě zì yào xiān xiě shàng mian, zài xiě xià mian; xiān xiě zuǒ bian, zài xiě yòu bian.', de: 'Beim Schreiben: zuerst oben, dann unten; zuerst links, dann rechts.' }],
        q: 'Was erklärt Meister Kong?', opts: ['die Strichfolge-Regeln', 'wie man Papier macht', 'wo der Laden ist', 'was ein Pinsel kostet'] },
    ],
    sentences: [
      { hz: '我在学写字', py: 'Wǒ zài xué xiě zì', de: 'Ich lerne gerade, Zeichen zu schreiben.', tiles: ['我', '在', '学', '写', '字'] },
      { hz: '中文有点难', py: 'Zhōng wén yǒu diǎn nán', de: 'Chinesisch ist ein bisschen schwer.', tiles: ['中文', '有点', '难'] },
      { hz: '我每天练习', py: 'Wǒ měi tiān liàn xí', de: 'Ich übe jeden Tag.', tiles: ['我', '每天', '练习'] },
    ],
    write: ['字', '学', '笔'],
    speak: [{ hz: '中文有点难，可是很有意思！', py: 'Zhōng wén yǒu diǎn nán, kě shì hěn yǒu yì si!', de: 'Chinesisch ist etwas schwer, aber spannend!' }, { hz: '写字', py: 'xiě zì', de: 'Zeichen schreiben' }, '练习', '容易'],
    outro: [
      { who: 'narr', de: 'Meister Kong lässt dich mit einem echten Pinsel 永 schreiben – „ewig“. Es enthält alle acht Grundstriche der Kalligraphie. Dein Ergebnis sieht aus wie eine zerquetschte Spinne. Er nickt trotzdem.' },
      { who: 'kong', hz: '很好。慢慢来。', py: 'Hěn hǎo. Màn man lái.', de: 'Sehr gut. Lass dir Zeit.' },
      { who: 'narr', de: '慢慢来 – „langsam, langsam kommen“. Der vielleicht beste Rat für jeden, der Chinesisch lernt.' },
    ],
  },
  {
    id: 'c5l5', chapter: 5, title: 'Erinnerungen an der Wildganspagode', emoji: '🏯', place: '大雁塔 · Große Wildganspagode',
    words: ['去年', '上个月', '小时候', '第一次', '次', '以后', '从来', '时间'],
    intro: [
      { who: 'narr', de: 'Abendlicht über der Großen Wildganspagode, 1.300 Jahre alt. Hier brachte der Mönch Xuanzang die buddhistischen Schriften aus Indien hin – seine Reise wurde zum Roman „Die Reise nach Westen“ mit dem Affenkönig Sun Wukong.' },
      { who: 'yu', hz: '我小时候第一次来这里，看了孙悟空的电影。', py: 'Wǒ xiǎo shí hou dì yī cì lái zhè lǐ, kàn le Sūn Wù kōng de diàn yǐng.', de: 'Als Kind war ich zum ersten Mal hier und habe einen Affenkönig-Film geschaut.' },
      { who: 'narr', de: 'Ihr setzt euch auf eine Bank vor dem Brunnen, der gleich zur Musik tanzt. Zeit, Geschichten zu erzählen – über die Vergangenheit. Mit Zeitwörtern am SATZANFANG und 了/过 am Verb.' },
      { who: 'narr', de: 'Merke: Im Chinesischen liegt die Vergangenheit „oben“ und „vorne“ (上个月, 以前), die Zukunft „unten“ und „hinten“ (下个月, 以后).' },
    ],
    extra: [
      { prompt: '<p>Was heißt <b class="hz-inline">下个月</b>?</p>', opts: ['nächsten Monat', 'letzten Monat', 'diesen Monat', 'unterer Mond'], explain: '上 = vorher (oben), 下 = nachher (unten). 上个月 = letzter Monat, 下个月 = nächster Monat.' },
      { prompt: '<p>Bilde: <b>„Ich habe noch nie Hotpot gegessen.“</b></p>', opts: ['我从来没吃过火锅', '我从来不吃了火锅', '我没有吃火锅过', '我从来吃过火锅'], hz: true, explain: 'Muster: 从来没 + Verb + 过. Sagst du in Chengdu natürlich nicht mehr. 😄' },
      { prompt: '<p>Wo steht das Zeitwort im Satz <b class="hz-inline">我去年去了北京</b>?</p>', opts: ['vor dem Verb (nach dem Subjekt)', 'ganz am Ende', 'nach dem Verb', 'gar nicht nötig'], explain: 'Zeit kommt VOR das Verb: 我 + 去年 + 去了 + 北京. Oder ganz an den Anfang: 去年我去了北京. Nie ans Ende wie im Englischen!' },
    ],
    dialogs: [
      { who: 'yu', hz: '你第一次来中国吗？', py: 'Nǐ dì yī cì lái Zhōng guó ma?', de: 'Bist du zum ersten Mal in China?',
        opts: [{ hz: '对，第一次！', py: 'Duì, dì yī cì!', de: 'Ja, zum ersten Mal!' }, { hz: '我第一。', py: 'Wǒ dì yī.', de: 'Ich bin Erster.' }, { hz: '我从来饱了。', py: 'Wǒ cóng lái bǎo le.', de: '(Unsinn)' }] },
      { who: 'yu', hz: '以后你还来西安吗？', py: 'Yǐ hòu nǐ hái lái Xī ān ma?', de: 'Kommst du später wieder nach Xi’an?',
        opts: [{ hz: '一定！我非常喜欢西安。', py: 'Yí dìng! Wǒ fēi cháng xǐ huan Xī ān.', de: 'Auf jeden Fall! Ich mag Xi’an total.' }, { hz: '我小时候来了。', py: 'Wǒ xiǎo shí hou lái le.', de: 'Ich kam als Kind.' }, { hz: '没有时间。', py: 'Méi yǒu shí jiān.', de: 'Keine Zeit.' }] },
    ],
    listening: [
      { lines: [{ who: 'yu', hz: '去年我去了德国。我在柏林住了一个月。', py: 'Qù nián wǒ qù le Dé guó. Wǒ zài Bó lín zhù le yí ge yuè.', de: 'Letztes Jahr war ich in Deutschland. Ich habe einen Monat in Berlin gewohnt.' }],
        q: 'Wann war Xiǎo Yǔ in Deutschland?', opts: ['letztes Jahr', 'letzten Monat', 'als Kind', 'noch nie'] },
      { lines: [{ who: 'you', hz: '我上个月第一次吃了火锅。', py: 'Wǒ shàng ge yuè dì yī cì chī le huǒ guō.', de: 'Letzten Monat habe ich zum ersten Mal Hotpot gegessen.' }, { who: 'yu', hz: '辣不辣？', py: 'Là bu là?', de: 'War’s scharf?' }],
        q: 'Wann hast du zum ersten Mal Hotpot gegessen?', opts: ['letzten Monat', 'letztes Jahr', 'gestern', 'als Kind'] },
    ],
    sentences: [
      { hz: '我第一次来中国', py: 'Wǒ dì yī cì lái Zhōng guó', de: 'Ich bin zum ersten Mal in China.', tiles: ['我', '第一次', '来', '中国'] },
      { hz: '我从来没吃过饺子', py: 'Wǒ cóng lái méi chī guo jiǎo zi', de: 'Ich habe noch nie Jiaozi gegessen.', tiles: ['我', '从来', '没', '吃', '过', '饺子'] },
      { hz: '去年我没有时间', py: 'Qù nián wǒ méi yǒu shí jiān', de: 'Letztes Jahr hatte ich keine Zeit.', tiles: ['去年', '我', '没有', '时间'] },
    ],
    write: ['次', '从'],
    speak: [{ hz: '我第一次来中国。', py: 'Wǒ dì yī cì lái Zhōng guó.', de: 'Ich bin zum ersten Mal in China.' }, { hz: '我小时候很喜欢熊猫。', py: 'Wǒ xiǎo shí hou hěn xǐ huan xióng māo.', de: 'Als Kind mochte ich Pandas sehr.' }, '去年', '以后'],
    outro: [
      { who: 'narr', de: 'Der Brunnen springt an, Musik dröhnt, tausend Menschen jubeln. Xiǎo Yǔ zeigt auf den Glockenturm in der Ferne: „Von dort oben sieht man die ganze Stadt. Morgen, zum Abschied.“' },
    ],
  },
  {
    id: 'c5l6', chapter: 5, title: 'Vergleiche vom Glockenturm', emoji: '🔔', place: '钟楼 · Glockenturm',
    words: ['比', '更', '最', '一样', '多', '少', '远', '近'],
    intro: [
      { who: 'narr', de: 'Oben auf dem Glockenturm, genau im Zentrum der Stadt. Vier große Straßen führen schnurgerade in die vier Himmelsrichtungen – 东, 南, 西, 北. Xi’an wurde wie ein Schachbrett geplant.' },
      { who: 'yu', hz: '你去过很多地方。你最喜欢哪里？', py: 'Nǐ qù guo hěn duō dì fang. Nǐ zuì xǐ huan nǎ lǐ?', de: 'Du warst schon an vielen Orten. Wo gefällt es dir am besten?' },
      { who: 'narr', de: 'Zeit für einen Rückblick auf deine Reise – mit Vergleichen. Das Muster ist herrlich einfach: A 比 B + Adjektiv. Kein „-er“, kein „als“ am Ende. Und KEIN 很!' },
    ],
    extra: [
      { prompt: '<p><b>„Chengdu ist schärfer als Guilin“</b> heißt …</p>', opts: ['成都比桂林辣', '成都比桂林很辣', '桂林比成都辣', '成都辣比桂林'], hz: true, explain: 'A 比 B + Adjektiv. Ohne 很! (成都比桂林很辣 ist einer der häufigsten Anfängerfehler.)' },
      { prompt: '<div class="big-emoji">🥇</div><p>Wie sagt man <b>„am liebsten“</b>?</p>', opts: ['最喜欢', '更喜欢', '很喜欢', '比喜欢'], hz: true, explain: '最 = am meisten. 最喜欢 = am liebsten, 最好 = am besten, 最大 = am größten.' },
      { prompt: '<p>Was bedeutet <b class="hz-inline">我的中文和你的不一样</b>?</p>', opts: ['Mein Chinesisch ist anders als deins.', 'Mein Chinesisch ist wie deins.', 'Ich spreche kein Chinesisch.', 'Dein Chinesisch ist besser.'], explain: 'A 和 B 一样 = gleich. 不一样 = nicht gleich, anders.' },
    ],
    dialogs: [
      { who: 'yu', hz: '你最喜欢哪个城市？', py: 'Nǐ zuì xǐ huan nǎ ge chéng shì?', de: 'Welche Stadt magst du am liebsten?',
        opts: [{ hz: '我最喜欢成都，可是西安更古老！', py: 'Wǒ zuì xǐ huan Chéng dū, kě shì Xī ān gèng gǔ lǎo!', de: 'Am liebsten Chengdu, aber Xi’an ist noch älter!' }, { hz: '我比喜欢。', py: 'Wǒ bǐ xǐ huan.', de: '(Unsinn)' }, { hz: '我很最好。', py: 'Wǒ hěn zuì hǎo.', de: '(Grammatik falsch)' }] },
      { who: 'yu', hz: '北京远不远？', py: 'Běi jīng yuǎn bu yuǎn?', de: 'Ist Peking weit weg?',
        opts: [{ hz: '很远！一千多公里。', py: 'Hěn yuǎn! Yì qiān duō gōng lǐ.', de: 'Sehr weit! Über 1.000 km.' }, { hz: '很近，一公里。', py: 'Hěn jìn, yì gōng lǐ.', de: 'Ganz nah, 1 km.' }, { hz: '北京比。', py: 'Běi jīng bǐ.', de: '(Unsinn)' }] },
    ],
    listening: [
      { lines: [{ who: 'yu', hz: '北京比西安大，人也更多。可是西安的东西比北京便宜！', py: 'Běi jīng bǐ Xī ān dà, rén yě gèng duō. Kě shì Xī ān de dōng xi bǐ Běi jīng pián yi!', de: 'Peking ist größer als Xi’an, und es sind noch mehr Leute da. Aber in Xi’an ist alles billiger als in Peking!' }],
        q: 'Was ist in Xi’an besser als in Peking?', opts: ['Es ist billiger', 'Es ist größer', 'Es gibt mehr Leute', 'Es ist näher am Meer'] },
    ],
    sentences: [
      { hz: '成都比桂林辣', py: 'Chéng dū bǐ Guì lín là', de: 'Chengdu ist schärfer als Guilin.', tiles: ['成都', '比', '桂林', '辣'] },
      { hz: '我最喜欢熊猫', py: 'Wǒ zuì xǐ huan xióng māo', de: 'Pandas mag ich am liebsten.', tiles: ['我', '最', '喜欢', '熊猫'] },
      { hz: '北京很远', py: 'Běi jīng hěn yuǎn', de: 'Peking ist weit weg.', tiles: ['北京', '很', '远'] },
    ],
    write: ['比', '多'],
    speak: [{ hz: '成都比桂林辣。', py: 'Chéng dū bǐ Guì lín là.', de: 'Chengdu ist schärfer als Guilin.' }, { hz: '我最喜欢西安！', py: 'Wǒ zuì xǐ huan Xī ān!', de: 'Xi’an mag ich am liebsten!' }, '一样', '远'],
    outro: [
      { who: 'narr', de: 'Die Glocke schlägt sechs. Xiǎo Yǔ wird ernst: „Morgen ist eine Prüfung im Stelenwald. Meister Kong hat dich angemeldet.“ – Eine WAS?' },
      { who: 'yu', hz: '科举！古代皇帝的考试！你一定可以！', py: 'Kē jǔ! Gǔ dài huáng dì de kǎo shì! Nǐ yí dìng kě yǐ!', de: 'Die Kaiserprüfung! Die alte Prüfung des Kaisers! Du schaffst das bestimmt!' },
    ],
  },
  {
    id: 'c5boss', chapter: 5, title: 'BOSS: Die Kaiserprüfung', emoji: '📜', place: '碑林考场 · Prüfungshalle', boss: true,
    words: [],
    arcade: { goal: 24, time: 90, title: 'Kaiserprüfung – Teil 1: Wissen', icon: '📜', unit: 'Punkte', iconOff: '▫️' },
    bossWrite: ['学', '字', '笔'],
    intro: [
      { who: 'narr', de: '1.300 Jahre lang entschied in China eine einzige Prüfung über die Karriere: die Kaiserprüfung (科举). Wer bestand, wurde Beamter – egal ob Bauernsohn oder Adeliger. Manche Kandidaten versuchten es ihr Leben lang.' },
      { who: 'narr', de: 'Heute ist es ein Schauspiel für Touristen – aber Meister Kong nimmt es SEHR ernst. Du sitzt in einer winzigen Prüfungszelle mit Pinsel, Tusche und Papier.' },
      { who: 'kao', hz: '考试开始！', py: 'Kǎo shì kāi shǐ!', de: 'Die Prüfung beginnt!' },
      { who: 'narr', de: 'Teil 1: Wissen. ⏱️ 90 Sekunden, 📜 24 Punkte. Teil 2: Drei Zeichen aus dem Gedächtnis. Teil 3: Eine Rede vor dem Prüfer.' },
    ],
    mid: [
      { who: 'kao', hz: '很好。现在写字。', py: 'Hěn hǎo. Xiàn zài xiě zì.', de: 'Sehr gut. Jetzt schreib Zeichen.' },
      { who: 'narr', de: 'Teil 2: Schreiben – OHNE Vorlage. Nur Pinyin und Bedeutung. Meister Kong schaut dir über die Schulter. Kein Druck.' },
    ],
    finale: [
      { hz: '我叫小德，我是德国人。', py: 'Wǒ jiào Xiǎo Dé, wǒ shì Dé guó rén.', de: 'Ich heiße Xiǎo Dé, ich bin Deutsche(r).' },
      { hz: '我第一次来中国。', py: 'Wǒ dì yī cì lái Zhōng guó.', de: 'Ich bin zum ersten Mal in China.' },
      { hz: '我去过石头村、桂林和成都。', py: 'Wǒ qù guo Shí tou cūn, Guì lín hé Chéng dū.', de: 'Ich war schon in Shitou, Guilin und Chengdu.' },
      { hz: '中文有点难，可是很有意思！', py: 'Zhōng wén yǒu diǎn nán, kě shì hěn yǒu yì si!', de: 'Chinesisch ist etwas schwer, aber sehr spannend!' },
      { hz: '谢谢老师！', py: 'Xiè xie lǎo shī!', de: 'Danke, Meister!' },
    ],
    outro: [
      { who: 'kao', hz: '恭喜你！你考上了！', py: 'Gōng xǐ nǐ! Nǐ kǎo shàng le!', de: 'Glückwunsch! Du hast bestanden!' },
      { who: 'kong', hz: '学而时习之。', py: 'Xué ér shí xí zhī.', de: '„Lernen und es regelmäßig üben.“' },
      { who: 'narr', de: 'Meister Kong schenkt dir einen Pinsel aus Wolfshaar und schreibt dir ein Zeichen auf rotes Papier: 福 – Glück. Xiǎo Yǔ bringt dich zum Schnellzug. Nächstes Ziel: die Hauptstadt.' },
      { who: 'narr', de: 'Kapitel 5 geschafft! 🎉 Nächster Halt: 北京 Běijīng – Verbotene Stadt, Große Mauer und die Kunst der Höflichkeit.' },
    ],
    next: 'Nächster Halt: 北京 Běijīng – Höflichkeit, Smalltalk, Visitenkarten & Behörden!',
  },
);
