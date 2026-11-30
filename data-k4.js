// =====================================================================
//  Kapitel 4 · 成都 Chéngdū – Essen, Schärfe, Hobbys, Pandas, Gefühle
// =====================================================================

CHAPTERS[3].playable = true;
CHAPTERS[3].theme = { deco: ['🐼', '🌶️', '🍲', '🀄', '🍵', '🎋', '📱', '🥢'], bg: 'rgba(224,49,49,.10)' };

Object.assign(CAST, {
  lan:   { name: 'Lánlan',       hz: '兰兰',   emoji: '🤳', color: '#e64980', pitch: 1.3 },
  fwy:   { name: 'Kellner',      hz: '服务员', emoji: '🧑‍🍳', color: '#495057', pitch: 0.9 },
  hu:    { name: 'Hú Dàye',      hz: '胡大爷', emoji: '🧓', color: '#5c940d', pitch: 0.7 },
  pfleg: { name: 'Pflegerin Wú', hz: '吴阿姨', emoji: '👩‍🔬', color: '#2b8a3e', pitch: 1.1 },
  fans:  { name: 'Zuschauer',    hz: '网友',   emoji: '💬', color: '#7048e8', pitch: 1.0 },
});

WORDS.push(
  // ---------- 4.1 Ankunft: Hunger!
  { hz: '饿', py: 'è', de: 'hungrig', emoji: '😩', hint: '饣(Essen) + 我 (ich): „ICH will ESSEN!“ – besser kann man Hunger nicht malen.' },
  { hz: '渴', py: 'kě', de: 'durstig', emoji: '🥵', hint: '氵(Wasser) links – wer durstig ist, braucht Wasser. 口渴 = „Mund-durstig“.' },
  { hz: '累', py: 'lèi', de: 'müde / erschöpft', emoji: '😮‍💨', hint: 'Oben ein Feld (田), unten Fäden (糸). Den ganzen Tag Feldarbeit und Weben – kein Wunder, dass man MÜDE ist.' },
  { hz: '高兴', py: 'gāo xìng', de: 'froh / erfreut', emoji: '😊', hint: '高 hoch + 兴 Begeisterung = Stimmung im Hoch! 认识你很高兴 = Freut mich, dich kennenzulernen.' },
  { hz: '想', py: 'xiǎng', de: 'möchten / denken / vermissen', emoji: '💭',
    hint: 'Unten 心 = HERZ! Alles, was man mit dem Herzen tut: wollen, denken, vermissen. 我想你 = Ich vermisse dich.' },
  { hz: '一起', py: 'yì qǐ', de: 'zusammen', emoji: '🤝', hint: '一 = eins, 起 = aufstehen. „Wie einer aufstehen“ = zusammen. 我们一起吃饭吧！' },
  { hz: '饭馆', py: 'fàn guǎn', de: 'Restaurant', emoji: '🏮', hint: '饭 = Essen, 馆 = Gebäude/Haus (饣 + 官). Ein „Ess-Haus“. Kleine Familien-Restaurants sind oft die besten!' },
  { hz: '菜', py: 'cài', de: 'Gericht / Gemüse', emoji: '🥬', hint: '艹 (Pflanze) + 采 (pflücken). Gepflückte Pflanzen = Gemüse. Heißt aber auch „Gericht“: 点菜 = Gerichte bestellen.' },

  // ---------- 4.2 Speisekarte
  { hz: '菜单', py: 'cài dān', de: 'Speisekarte', emoji: '📜', hint: '菜 Gericht + 单 Liste. Viele Restaurants haben heute nur noch einen QR-Code auf dem Tisch – du bestellst per Handy!' },
  { hz: '服务员', py: 'fú wù yuán', de: 'Kellner(in)', emoji: '🧑‍🍳',
    hint: 'In China ruft man laut „服务员！“ durchs Restaurant – das ist völlig normal und nicht unhöflich! Leise winken funktioniert nicht.' },
  { hz: '米饭', py: 'mǐ fàn', de: '(gekochter) Reis', emoji: '🍚', hint: '米 = Reiskorn: ein Kreuz mit vier Körnern drumherum. 饭 = gekocht. Reis kommt in China oft erst am ENDE des Essens!' },
  { hz: '面条', py: 'miàn tiáo', de: 'Nudeln', emoji: '🍜', hint: '面 = Mehl/Nudeln (aber auch „Gesicht“!), 条 = langes, dünnes Ding. Lange Nudeln am Geburtstag = langes Leben – nie durchbeißen!' },
  { hz: '豆腐', py: 'dòu fu', de: 'Tofu', emoji: '⬜', hint: '豆 = Bohne (ein Gefäß auf einem Ständer), 腐 = geronnen. „Geronnene Bohnen“ – Tofu wurde in China erfunden, vor über 2000 Jahren.' },
  { hz: '鸡', py: 'jī', de: 'Huhn', emoji: '🍗', hint: 'Rechts 鸟 = Vogel. Erinnerst du dich an Dàhóng, den Hahn aus dem Dorf? 公鸡 = Hahn, 鸡蛋 = Hühnerei.' },
  { hz: '鱼', py: 'yú', de: 'Fisch', emoji: '🐟', hint: 'Ein Bildzeichen: oben der Kopf, in der Mitte der Körper mit Schuppen, unten der Schwanz. Zu Neujahr isst man Fisch – 鱼 klingt wie 余 „Überfluss“!' },
  { hz: '肉', py: 'ròu', de: 'Fleisch', emoji: '🥩',
    hint: 'Ein Stück Fleisch mit Fasern. Als Radikal wird daraus 月 – deshalb steht 月 in 肚 (Bauch) und allen Körperteilen! Ohne Zusatz meint 肉 meist Schweinefleisch.' },

  // ---------- 4.3 Scharf!
  { hz: '辣', py: 'là', de: 'scharf', emoji: '🌶️', hint: 'Links 辛 = bitter/Leiden. Ja, Schärfe tut weh. Sichuan isst die schärfste Küche Chinas – Chengdu ist ihre Hauptstadt.' },
  { hz: '麻辣', py: 'má là', de: 'betäubend-scharf', emoji: '🫨',
    hint: 'Kennst du 麻 noch? „Hanf“ aus der Ton-Lektion! Hier heißt es „betäubend kribbelnd“ – vom Sichuan-Pfeffer, der die Zunge vibrieren lässt.' },
  { hz: '微辣', py: 'wēi là', de: 'leicht scharf', emoji: '🙂', hint: '微 wie in 微信 = winzig. Aber VORSICHT: Sichuan-„leicht scharf“ ist deutsches „sehr scharf“. Für Anfänger: 不辣 bú là!' },
  { hz: '火锅', py: 'huǒ guō', de: 'Hotpot (Feuertopf)', emoji: '🍲', hint: '火 Feuer + 锅 Topf (钅 Metall). In der Tischmitte brodelt eine rote Chili-Brühe, und alle tunken ihre Zutaten hinein.' },
  { hz: '甜', py: 'tián', de: 'süß', emoji: '🍬', hint: '舌 (Zunge) + 甘 (süß). Süß auf der Zunge! Das beste Mittel gegen Schärfe: süßer Reisbrei oder Sojamilch.' },
  { hz: '酸', py: 'suān', de: 'sauer', emoji: '🍋', hint: 'Links 酉 = Krug (wie in 酒!). Essig gärt im Krug. 酸辣汤 = sauer-scharfe Suppe.' },
  { hz: '和', py: 'hé', de: 'und (zwischen Nomen)', emoji: '➕', hint: 'Verbindet NUR Dinge/Personen: 我和你, 鱼和肉. Für ganze Sätze nimmt man es nicht – anders als das deutsche „und“!' },
  { hz: '筷子', py: 'kuài zi', de: 'Essstäbchen', emoji: '🥢',
    hint: 'Oben ⺮ = Bambus, darunter 快 (schnell!). Tabu: Stäbchen NIE senkrecht in den Reis stecken – das sieht aus wie Räucherstäbchen bei Beerdigungen.' },

  // ---------- 4.4 Teehaus & Hobbys
  { hz: '爱好', py: 'ài hào', de: 'Hobby', emoji: '🎨', hint: '爱 lieben + 好 gut = „was man liebt“. 你的爱好是什么？ = Was ist dein Hobby? – Top-Smalltalk-Frage!' },
  { hz: '打麻将', py: 'dǎ má jiàng', de: 'Mahjong spielen', emoji: '🀄',
    hint: '打 = schlagen/spielen (扌 Hand – wie in 打电话). In Chengdu klackern an jeder Ecke Mahjong-Steine. Es heißt, die Stadt hat mehr Mahjong-Tische als Ampeln.' },
  { hz: '唱歌', py: 'chàng gē', de: 'singen', emoji: '🎤', hint: '唱 = 口 (Mund) + 昌. 歌 = Lied. KTV (Karaoke) ist in China DAS Abendprogramm – auch mit Geschäftspartnern!' },
  { hz: '跳舞', py: 'tiào wǔ', de: 'tanzen', emoji: '💃', hint: '跳 springen (⻊ Fuß) + 舞 Tanz. Jeden Abend tanzen Hunderte Tanten (大妈) auf Plätzen: 广场舞, „Platz-Tanz“.' },
  { hz: '运动', py: 'yùn dòng', de: 'Sport (treiben)', emoji: '🏃', hint: '运 bewegen + 动 bewegen. Doppelt bewegen = Sport! Morgens im Park: Tai-Chi, Federball und rückwärts gehende Opas.' },
  { hz: '听音乐', py: 'tīng yīn yuè', de: 'Musik hören', emoji: '🎧',
    hint: '听 = hören, 音乐 = Musik. Und hier wird 乐 „yuè“ gelesen, in 快乐 aber „lè“. Musik macht froh – gleiches Zeichen!' },
  { hz: '看书', py: 'kàn shū', de: 'lesen (Bücher)', emoji: '📖', hint: '看 schauen (Hand überm Auge!) + 书 Buch. Wörtlich „Buch anschauen“.' },
  { hz: '会', py: 'huì', de: 'können (gelernt)', emoji: '🎓',
    hint: 'Für GELERNTE Fähigkeiten: 我会说中文 = Ich kann Chinesisch. Für „dürfen“ nimmt man 可以 – das kennst du schon.' },

  // ---------- 4.5 Pandas
  { hz: '熊猫', py: 'xióng māo', de: 'Panda', emoji: '🐼', hint: 'Wörtlich „Bär-Katze“! (熊 Bär + 猫 Katze). In Taiwan sagt man übrigens umgekehrt: 猫熊 „Katzen-Bär“.' },
  { hz: '猫', py: 'māo', de: 'Katze', emoji: '🐱', hint: '犭 (Tier-Radikal) + 苗 (miáo, Klang). Chinesische Katzen sagen „miāo“ – das Wort ist Lautmalerei!' },
  { hz: '狗', py: 'gǒu', de: 'Hund', emoji: '🐶', hint: 'Auch mit 犭 – dem Tier-Radikal (ursprünglich ein Hund). Chinesische Hunde bellen übrigens „wāng wāng“.' },
  { hz: '动物', py: 'dòng wù', de: 'Tier', emoji: '🦁', hint: '动 bewegen + 物 Ding. „Bewegliche Dinge“ = Tiere. 动物园 = Zoo (Tier-Garten, wie im Deutschen!).' },
  { hz: '可爱', py: 'kě ài', de: 'süß / niedlich', emoji: '🥰', hint: '可 können + 爱 lieben = „liebenswert“. Das meistgesagte Wort in jeder Panda-Station der Welt.' },
  { hz: '胖', py: 'pàng', de: 'dick / pummelig', emoji: '🐻', hint: '月 links = Fleisch (Körper-Radikal!). Bei Pandas ein Kompliment. Chinesische Tanten sagen es auch Menschen direkt ins Gesicht – nicht persönlich nehmen!' },
  { hz: '睡觉', py: 'shuì jiào', de: 'schlafen', emoji: '😴', hint: '睡 = 目 (Auge) + 垂 (herabhängen): Die Augenlider hängen runter! Pandas schlafen bis zu 14 Stunden am Tag.' },
  { hz: '只', py: 'zhī', de: 'Zählwort für Tiere', emoji: '🔢',
    hint: '一只熊猫, 两只猫. Chinesisch braucht Zählwörter: 个 für Dinge/Menschen, 只 für Tiere, 块 für Geld. (Mit 3. Ton heißt 只 zhǐ „nur“!)' },

  // ---------- 4.6 Gefühle
  { hz: '心', py: 'xīn', de: 'Herz', emoji: '❤️', hint: 'Ein Herz mit Kammern. Als Radikal steht es UNTEN (想) oder wird links zu 忄 (怕, 快). Alles mit 心 hat mit Gefühlen zu tun!' },
  { hz: '开心', py: 'kāi xīn', de: 'fröhlich / glücklich', emoji: '😄', hint: '开 öffnen + 心 Herz = „offenes Herz“. Und 开 kennst du vom Zugticket: 09:30开 = Abfahrt!' },
  { hz: '难过', py: 'nán guò', de: 'traurig', emoji: '😢', hint: '难 schwierig + 过 überstehen. „Schwer zu überstehen“ = traurig.' },
  { hz: '生气', py: 'shēng qì', de: 'wütend / sauer', emoji: '😠', hint: '生 erzeugen + 气 Dampf/Energie. „Dampf erzeugen“ – wie im Deutschen „Dampf ablassen“! 别生气 = Sei nicht sauer.' },
  { hz: '怕', py: 'pà', de: 'Angst haben vor', emoji: '😱', hint: '忄 (Herz) + 白 (weiß). Vor Angst wird das Herz weiß! Überlebenssatz in Sichuan: 我怕辣 = Ich hab Angst vor Schärfe.' },
  { hz: '紧张', py: 'jǐn zhāng', de: 'nervös / angespannt', emoji: '😬', hint: '紧 eng/fest + 张 spannen. Alles fest gespannt = nervös. Vor jeder Präsentation: 我有点紧张…' },
  { hz: '觉得', py: 'jué de', de: 'finden / meinen / sich fühlen', emoji: '🤔', hint: '我觉得… = Ich finde … Super wichtig für Meinungen – auch im Business: 我觉得这个很好.' },
  { hz: '有点', py: 'yǒu diǎn', de: 'ein bisschen (meist negativ)', emoji: '😕',
    hint: 'GRAMMATIK-FALLE: 有点 steht VOR dem Adjektiv und klingt negativ (有点累 = etwas müde). 一点 steht DANACH (便宜一点 = etwas billiger).' },
);

Object.assign(CHAR_INFO, {
  '兴': { py: 'xìng', de: 'Begeisterung' }, '馆': { py: 'guǎn', de: 'Haus, Gebäude' }, '单': { py: 'dān', de: 'Liste; einzeln' },
  '务': { py: 'wù', de: 'Angelegenheit, Dienst' }, '员': { py: 'yuán', de: 'Mitglied, Person' },
  '米': { py: 'mǐ', de: 'Reiskorn; Meter', hint: 'Ein Kreuz mit vier Reiskörnern drumherum.' },
  '面': { py: 'miàn', de: 'Nudeln, Mehl; Gesicht' }, '条': { py: 'tiáo', de: 'Streifen; Zählwort für Langes' },
  '豆': { py: 'dòu', de: 'Bohne', hint: 'Ein Gefäß auf einem Ständer.' }, '腐': { py: 'fu', de: 'geronnen, verfault' },
  '锅': { py: 'guō', de: 'Topf' }, '筷': { py: 'kuài', de: 'Stäbchen' },
  '爱': { py: 'ài', de: 'lieben', hint: 'Eine Hand (爫) legt etwas Schützendes über einen Freund (友).' },
  '打': { py: 'dǎ', de: 'schlagen, spielen' }, '将': { py: 'jiàng', de: '(in 麻将)' },
  '唱': { py: 'chàng', de: 'singen' }, '歌': { py: 'gē', de: 'Lied' }, '跳': { py: 'tiào', de: 'springen' }, '舞': { py: 'wǔ', de: 'Tanz' },
  '运': { py: 'yùn', de: 'transportieren, bewegen' }, '动': { py: 'dòng', de: 'bewegen' },
  '听': { py: 'tīng', de: 'hören' }, '音': { py: 'yīn', de: 'Ton, Klang' }, '书': { py: 'shū', de: 'Buch' },
  '熊': { py: 'xióng', de: 'Bär', hint: 'Unten 灬 – eigentlich die vier Tatzen!' }, '物': { py: 'wù', de: 'Ding' },
  '睡': { py: 'shuì', de: 'schlafen', hint: 'Auge (目) + herabhängen (垂).' }, '觉': { py: 'jiào', de: 'Schlaf (jiào) / fühlen (jué)' },
  '开': { py: 'kāi', de: 'öffnen; abfahren' }, '难': { py: 'nán', de: 'schwierig' }, '过': { py: 'guò', de: 'überqueren, verbringen' },
  '紧': { py: 'jǐn', de: 'eng, fest' }, '张': { py: 'zhāng', de: 'spannen; (Familienname Zhang)' }, '得': { py: 'de', de: '(Strukturpartikel)' },
  '北': { py: 'běi', de: 'Norden', hint: 'Zwei Menschen, die sich den Rücken zuwenden.' },
  '东': { py: 'dōng', de: 'Osten', hint: 'Die Sonne (日) geht hinter einem Baum (木) auf.' }, '南': { py: 'nán', de: 'Süden' },
  '万': { py: 'wàn', de: 'zehntausend' },
  '说': { py: 'shuō', de: 'sprechen, sagen' }, '中': { py: 'zhōng', de: 'Mitte', hint: 'Ein Pfeil mitten durch eine Zielscheibe. 中国 = „Reich der Mitte“!' },
  '文': { py: 'wén', de: 'Schrift, Sprache' },
});

// ---------- Speisekarte für das Bestell-Spiel (Preise in Yuan, spicy = Anzahl Chilis)
const MENU_CD = [
  { hz: '麻婆豆腐', py: 'má pó dòu fu', de: 'Mapo-Tofu („Tofu der pockennarbigen Oma“)', price: 28, spicy: 2 },
  { hz: '宫保鸡丁', py: 'gōng bǎo jī dīng', de: 'Gongbao-Hühnchen mit Erdnüssen', price: 36, spicy: 1 },
  { hz: '回锅肉', py: 'huí guō ròu', de: '„Zurück-in-den-Topf“-Schweinefleisch', price: 42, spicy: 1 },
  { hz: '水煮鱼', py: 'shuǐ zhǔ yú', de: '„In Wasser gekochter“ Fisch (in Chili-Öl!)', price: 68, spicy: 3 },
  { hz: '番茄炒蛋', py: 'fān qié chǎo dàn', de: 'Rührei mit Tomate', price: 22, spicy: 0 },
  { hz: '担担面', py: 'dàn dan miàn', de: 'Dandan-Nudeln', price: 18, spicy: 2 },
  { hz: '米饭', py: 'mǐ fàn', de: 'Reis', price: 3, spicy: 0 },
  { hz: '可乐', py: 'kě lè', de: 'Cola', price: 6, spicy: 0 },
];

// ---------- Echtes Material
const MAHJONG = `<div class="realia mahjong">
  <div class="mj-tile"><span class="mj-n">三</span><span class="mj-w">萬</span></div>
  <div class="mj-tile"><span class="mj-n">八</span><span class="mj-w">萬</span></div>
  <div class="mj-tile"><span class="mj-n">九</span><span class="mj-w">萬</span></div>
  <div class="mj-tile mj-wind"><span class="mj-n">北</span></div>
  <div class="mj-tile mj-wind"><span class="mj-n">東</span></div></div>`;
const PANDA_SIGN = `<div class="realia sign">
  <div class="rs-title">🐼 成都大熊猫基地</div>
  <div class="rs-line">开放时间：<b>7:30 – 18:00</b></div>
  <div class="rs-line">门票：<b>¥55</b> · 学生 <b>¥28</b></div>
  <div class="rs-warn">🚫 请勿喂食 · 🚫 请勿拍打玻璃</div>
  <div class="rs-line rs-small">熊猫上午很活跃，下午睡觉。</div></div>`;
const LIVE = `<div class="realia live">
  <div class="lv-top"><span class="lv-red">● LIVE</span> 兰兰吃遍成都 · 👀 10.288</div>
  <div class="lv-c"><b>小猫咪：</b>德国人！好可爱！</div>
  <div class="lv-c"><b>火锅王：</b>你怕辣吗？</div>
  <div class="lv-c"><b>大熊猫：</b>小德加油！❤️❤️❤️</div>
  <div class="lv-c"><b>老王：</b>我觉得他有点紧张 😂</div></div>`;

LESSONS.push(
  {
    id: 'c4l1', chapter: 4, title: 'Ankunft mit Riesenhunger', emoji: '😋', place: '成都东站 · Bahnhof Chengdu-Ost',
    words: ['饿', '渴', '累', '高兴', '想', '一起', '饭馆', '菜'],
    intro: [
      { who: 'narr', de: 'Sechs Stunden Schnellzug durch Tunnel und Berge. Chengdu: 21 Millionen Menschen, und trotzdem gilt es als die entspannteste Stadt Chinas. Hier sagt man: „Wer nach Chengdu kommt, will nie wieder weg.“' },
      { who: 'narr', de: 'Am Ausgang wartet eine junge Frau mit Handy auf einem Selfie-Stick. Sie filmt dich, bevor du überhaupt Hallo sagen kannst.' },
      { who: 'lan', hz: '你好！你是小德吗？我是兰兰，阿杰的表姐！', py: 'Nǐ hǎo! Nǐ shì Xiǎo Dé ma? Wǒ shì Lán lan, Ā Jié de biǎo jiě!', de: 'Hallo! Bist du Xiǎo Dé? Ich bin Lánlan, Ā Jiés Cousine!' },
      { who: 'narr', de: 'Lánlan ist Food-Bloggerin (美食博主) mit 300.000 Followern. Ihr Lebensmotto: Essen. Ihre zweite Leidenschaft: Essen filmen.' },
      { who: 'lan', hz: '你饿不饿？', py: 'Nǐ è bu è?', de: 'Hast du Hunger oder nicht?' },
      { who: 'narr', de: 'Neuer Fragetrick: Verb + 不 + Verb = Ja/Nein-Frage, ganz ohne 吗! 饿不饿 = „hungrig – nicht hungrig?“, 好不好 = „gut oder nicht?“' },
    ],
    extra: [
      { prompt: '<p>Welcher Satz ist eine Frage – <b>ohne</b> 吗?</p>', opts: ['你累不累？', '你很累。', '我不累。', '我累了。'], hz: true, explain: 'Verb/Adjektiv + 不 + dasselbe nochmal = Frage. 你累不累？ = Bist du müde (oder nicht)?' },
      { prompt: '<div class="big-emoji">🍜 + 🙋</div><p>In <b class="hz-inline">饿</b> (hungrig) steckt rechts ein Zeichen, das du kennst. Welches?</p>', opts: ['我 (ich)', '你 (du)', '马 (Pferd)', '火 (Feuer)'], explain: '饣 Essen + 我 ich: „ICH will ESSEN“. So merkt man sich Hunger!' },
      { prompt: '<div class="big-emoji">❤️</div><p>In <b class="hz-inline">想</b> steckt unten ein HERZ (心). Was kann 想 alles bedeuten?</p>', opts: ['möchten, denken, vermissen', 'essen, trinken', 'laufen, springen', 'Kopf, Hand'], explain: 'Alles, was „aus dem Herzen“ kommt: 我想吃火锅 (möchte), 我想… (denke), 我想你 (vermisse dich).' },
    ],
    dialogs: [
      { who: 'lan', hz: '你饿不饿？', py: 'Nǐ è bu è?', de: 'Hast du Hunger?',
        opts: [{ hz: '很饿！', py: 'Hěn è!', de: 'Riesenhunger!' }, { hz: '我是饿。', py: 'Wǒ shì è.', de: 'Ich bin der Hunger.' }, { hz: '不客气。', py: 'Bú kè qi.', de: 'Gern geschehen.' }] },
      { who: 'lan', hz: '认识你很高兴！', py: 'Rèn shi nǐ hěn gāo xìng!', de: 'Freut mich, dich kennenzulernen!',
        opts: [{ hz: '我也很高兴！', py: 'Wǒ yě hěn gāo xìng!', de: 'Freut mich auch!' }, { hz: '我很累。', py: 'Wǒ hěn lèi.', de: 'Ich bin sehr müde.' }, { hz: '你饿不饿？', py: 'Nǐ è bu è?', de: 'Hast du Hunger?' }] },
    ],
    listening: [
      { lines: [{ who: 'lan', hz: '你累不累？渴不渴？', py: 'Nǐ lèi bu lèi? Kě bu kě?', de: 'Bist du müde? Durstig?' }, { who: 'you', hz: '我不累，可是我很渴。', py: 'Wǒ bú lèi, kě shì wǒ hěn kě.', de: 'Ich bin nicht müde, aber sehr durstig.' }],
        q: 'Wie fühlst du dich?', opts: ['nicht müde, aber durstig', 'müde und durstig', 'hungrig und müde', 'nicht durstig'] },
    ],
    sentences: [
      { hz: '我们一起吃饭吧！', py: 'Wǒ men yì qǐ chī fàn ba!', de: 'Lass uns zusammen essen!', tiles: ['我们', '一起', '吃饭', '吧'] },
      { hz: '你饿不饿？', py: 'Nǐ è bu è?', de: 'Hast du Hunger?', tiles: ['你', '饿', '不', '饿'] },
      { hz: '我想去饭馆', py: 'Wǒ xiǎng qù fàn guǎn', de: 'Ich möchte ins Restaurant gehen.', tiles: ['我', '想', '去', '饭馆'] },
    ],
    write: ['心', '想'],
    speak: [{ hz: '我很饿！', py: 'Wǒ hěn è!', de: 'Ich habe großen Hunger!' }, { hz: '认识你很高兴！', py: 'Rèn shi nǐ hěn gāo xìng!', de: 'Freut mich, dich kennenzulernen!' }, '一起', { hz: '你累不累？', py: 'Nǐ lèi bu lèi?', de: 'Bist du müde?' }],
    outro: [
      { who: 'lan', hz: '走！我们去吃川菜！', py: 'Zǒu! Wǒ men qù chī chuān cài!', de: 'Los! Wir gehen Sichuan-Küche essen!' },
      { who: 'narr', de: '川菜 chuāncài = Sichuan-Küche, eine der „acht großen Küchen“ Chinas. Lánlan zieht dich durch eine Gasse voller Dampf und Chili-Duft zu einem winzigen Restaurant mit Plastikhockern. „Die besten Restaurants“, flüstert sie, „haben die hässlichsten Stühle.“' },
    ],
  },
  {
    id: 'c4l2', chapter: 4, title: 'Die Speisekarte', emoji: '📜', place: '小饭馆 · Kleines Restaurant',
    words: ['菜单', '服务员', '米饭', '面条', '豆腐', '鸡', '鱼', '肉'],
    intro: [
      { who: 'narr', de: 'Zwölf Tische, ein Fernseher mit Seifenoper, eine Katze auf der Kühltheke. An der Wand hängt die Speisekarte – nur auf Chinesisch, ohne Bilder.' },
      { who: 'lan', hz: '服务员！菜单！', py: 'Fú wù yuán! Cài dān!', de: 'Bedienung! Die Karte!' },
      { who: 'narr', de: 'Lánlan brüllt quer durch den Raum. Niemand schaut komisch. In China ruft man die Bedienung laut – Winken und Warten funktioniert nicht.' },
      { who: 'lan', hz: '今天你点菜！', py: 'Jīn tiān nǐ diǎn cài!', de: 'Heute bestellst DU!' },
      { who: 'narr', de: 'Oh nein. Lánlan richtet die Kamera auf dich: „Live-Test: Kann ein Deutscher in Chengdu bestellen?“ Zum Glück kennst du schon einige Zeichen: 鸡 Huhn, 鱼 Fisch, 肉 Fleisch, 豆腐 Tofu …' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">🐟</div><p>Das Zeichen <b class="hz-inline">鱼</b> ist ein Bild. Was ist unten der Strich?</p>', opts: ['der Schwanz', 'der Teller', 'das Wasser', 'die Gräte'], explain: 'Oben der Kopf, Mitte der Körper mit Schuppen (田), unten der Schwanz. Früher sah man den Fisch noch viel deutlicher!' },
      { prompt: '<p>Ein Gericht heißt <b class="hz-inline">麻婆豆腐</b>. Was ist auf jeden Fall drin?</p>', opts: ['Tofu', 'Fisch', 'Huhn', 'Nudeln'], explain: '豆腐 = Tofu! (麻婆 = „pockennarbige Oma“ – die legendäre Erfinderin aus Chengdu, ca. 1860.)' },
      { prompt: '<p>Und in <b class="hz-inline">宫保鸡丁</b>?</p>', opts: ['Huhn', 'Fisch', 'Tofu', 'Schweinefleisch'], explain: '鸡 = Huhn. 丁 = Würfel. Gongbao-Hühnchen – mit Erdnüssen und getrockneten Chilis.' },
    ],
    order: {
      who: 'fwy', menu: MENU_CD,
      tasks: [
        { task: 'Bestell für dich: etwas mit HUHN und eine Schale REIS.', need: ['宫保鸡丁', '米饭'], explain: '鸡 = Huhn, 米饭 = Reis. Den 宫保鸡丁 hast du am 鸡 erkannt!' },
        { task: 'Lánlan will FISCH und NUDELN – Schärfe egal.', need: ['水煮鱼', '担担面'], explain: '鱼 = Fisch, 面 = Nudeln. Die drei Chilis beim Fisch sind ernst gemeint …' },
        { task: 'Lánlans kleiner Cousin kommt dazu: Er will NICHTS Scharfes – ein Gericht mit Ei und Tomate, Reis und etwas Süßes zu trinken.', need: ['番茄炒蛋', '米饭', '可乐'], explain: '番茄炒蛋 hat keine Chilis. Und 可乐 kělè – klingt wie „Cola“ und bedeutet wörtlich „kann froh machen“. Genial übersetzt!' },
      ],
    },
    dialogs: [
      { who: 'fwy', hz: '你们要什么？', py: 'Nǐ men yào shén me?', de: 'Was möchtet ihr?',
        opts: [{ hz: '我要一个宫保鸡丁。', py: 'Wǒ yào yí ge gōng bǎo jī dīng.', de: 'Ich hätte gern ein Gongbao-Hühnchen.' }, { hz: '我是服务员。', py: 'Wǒ shì fú wù yuán.', de: 'Ich bin der Kellner.' }, { hz: '你好吗？', py: 'Nǐ hǎo ma?', de: 'Wie geht’s?' }] },
      { who: 'fwy', hz: '要米饭吗？', py: 'Yào mǐ fàn ma?', de: 'Möchtet ihr Reis?',
        opts: [{ hz: '要两碗，谢谢！', py: 'Yào liǎng wǎn, xiè xie!', de: 'Zwei Schalen, danke!' }, { hz: '我没有米饭。', py: 'Wǒ méi yǒu mǐ fàn.', de: 'Ich habe keinen Reis.' }, { hz: '米饭很漂亮。', py: 'Mǐ fàn hěn piào liang.', de: 'Der Reis ist hübsch.' }] },
    ],
    listening: [
      { lines: [{ who: 'fwy', hz: '对不起，今天没有鱼。有鸡和肉。', py: 'Duì bu qǐ, jīn tiān méi yǒu yú. Yǒu jī hé ròu.', de: 'Tut mir leid, heute gibt es keinen Fisch. Es gibt Huhn und Fleisch.' }],
        q: 'Was gibt es heute NICHT?', opts: ['Fisch', 'Huhn', 'Fleisch', 'Reis'] },
    ],
    sentences: [
      { hz: '服务员，我要米饭', py: 'Fú wù yuán, wǒ yào mǐ fàn', de: 'Bedienung, ich möchte Reis.', tiles: ['服务员', '我', '要', '米饭'] },
      { hz: '我不吃肉', py: 'Wǒ bù chī ròu', de: 'Ich esse kein Fleisch.', tiles: ['我', '不', '吃', '肉'] },
      { hz: '你喜欢吃鱼吗？', py: 'Nǐ xǐ huan chī yú ma?', de: 'Isst du gern Fisch?', tiles: ['你', '喜欢', '吃', '鱼', '吗'] },
    ],
    write: ['鱼', '肉', '米'],
    speak: [{ hz: '服务员！', py: 'Fú wù yuán!', de: 'Bedienung!' }, { hz: '我要这个。', py: 'Wǒ yào zhè ge.', de: 'Ich möchte das hier.' }, { hz: '我不吃肉。', py: 'Wǒ bù chī ròu.', de: 'Ich esse kein Fleisch.' }, '面条', '豆腐'],
    outro: [
      { who: 'lan', hz: '哇！小德会点菜！', py: 'Wā! Xiǎo Dé huì diǎn cài!', de: 'Wow! Xiǎo Dé kann bestellen!' },
      { who: 'narr', de: 'In den Kommentaren unter Lánlans Video regnet es Herzchen. Dann probierst du den Mapo-Tofu. Deine Zunge … vibriert. Kribbelt. Wird taub. Was ist DAS?' },
    ],
  },
  {
    id: 'c4l3', chapter: 4, title: 'Hotpot: scharf oder nicht scharf?', emoji: '🌶️', place: '火锅店 · Hotpot-Restaurant',
    words: ['辣', '麻辣', '微辣', '火锅', '甜', '酸', '和', '筷子'],
    intro: [
      { who: 'narr', de: 'Abends. Ein riesiger Saal, Dampf, Lärm, Gelächter. In der Tischmitte brodelt ein Topf voller rotem Öl, in dem hunderte getrocknete Chilis und Pfefferkörner schwimmen.' },
      { who: 'lan', hz: '这是成都火锅！麻辣的！', py: 'Zhè shì Chéng dū huǒ guō! Má là de!', de: 'Das ist Chengdu-Hotpot! Betäubend scharf!' },
      { who: 'narr', de: 'Das Kribbeln von vorhin? Das war 麻 – der Sichuan-Pfeffer! Erinnerst du dich: 麻 hieß in der Ton-Lektion „Hanf“. Hier bedeutet es „betäubend“. Zusammen mit 辣 (scharf) ergibt das 麻辣 – den Geschmack von Sichuan.' },
      { who: 'fwy', hz: '要什么辣度？特辣，中辣，微辣？', py: 'Yào shén me là dù? Tè là, zhōng là, wēi là?', de: 'Welche Schärfe? Extra scharf, mittel, leicht?' },
    ],
    hotpot: {
      who: 'lan', rounds: 7,
      items: [
        { hz: '鱼', emoji: '🐟' }, { hz: '肉', emoji: '🥩' }, { hz: '鸡', emoji: '🍗' },
        { hz: '豆腐', emoji: '⬜' }, { hz: '面条', emoji: '🍜' }, { hz: '菜', emoji: '🥬', de: 'Gemüse' },
      ],
    },
    extra: [
      { prompt: '<div class="big-emoji">🌶️🔥</div><p>Du bist Anfänger. Was bestellst du?</p>', opts: ['不辣 (bú là)', '特辣 (tè là)', '中辣 (zhōng là)', '麻辣 (má là)'], explain: '不辣 = nicht scharf. Selbst 微辣 (leicht scharf) ist in Sichuan für Europäer oft schon heftig!' },
      { prompt: '<p>Welcher Satz ist <b>richtig</b>?</p>', opts: ['我要鱼和肉。', '我吃饭和我喝茶。', '他很高和很胖。', '我累和我饿。'], hz: true, explain: '和 verbindet nur Nomen (Dinge): 鱼和肉 ✓. Für Sätze oder Adjektive nimmt man es nicht.' },
      { prompt: '<div class="big-emoji">🥢🍚</div><p>Was solltest du mit Stäbchen NIEMALS tun?</p>', opts: ['senkrecht in den Reis stecken', 'auf den Teller legen', 'Fleisch damit nehmen', 'Nudeln damit essen'], explain: 'Senkrecht im Reis = wie Räucherstäbchen für Verstorbene. Ein echtes Tabu!' },
    ],
    dialogs: [
      { who: 'fwy', hz: '要什么辣度？', py: 'Yào shén me là dù?', de: 'Welche Schärfe?',
        opts: [{ hz: '微辣，谢谢！我怕辣。', py: 'Wēi là, xiè xie! Wǒ pà là.', de: 'Leicht scharf, danke! Ich hab Angst vor Schärfe.' }, { hz: '我是辣。', py: 'Wǒ shì là.', de: 'Ich bin scharf.' }, { hz: '我要筷子和肉。', py: 'Wǒ yào kuài zi hé ròu.', de: 'Ich will Stäbchen und Fleisch.' }] },
      { who: 'lan', hz: '辣不辣？', py: 'Là bu là?', de: 'Ist es scharf?', note: 'Dir laufen Tränen übers Gesicht.',
        opts: [{ hz: '太辣了！！！', py: 'Tài là le!!!', de: 'VIEL ZU SCHARF!!!' }, { hz: '很甜。', py: 'Hěn tián.', de: 'Sehr süß.' }, { hz: '不辣。', py: 'Bú là.', de: 'Nicht scharf.' }] },
    ],
    listening: [
      { lines: [{ who: 'lan', hz: '服务员，我要特辣的，他要微辣的。', py: 'Fú wù yuán, wǒ yào tè là de, tā yào wēi là de.', de: 'Bedienung, ich will extra scharf, er will leicht scharf.' }],
        q: 'Was bestellt Lánlan für sich?', opts: ['extra scharf', 'leicht scharf', 'nicht scharf', 'süß'] },
    ],
    sentences: [
      { hz: '我要鱼和肉', py: 'Wǒ yào yú hé ròu', de: 'Ich möchte Fisch und Fleisch.', tiles: ['我', '要', '鱼', '和', '肉'] },
      { hz: '火锅太辣了', py: 'Huǒ guō tài là le', de: 'Der Hotpot ist zu scharf.', tiles: ['火锅', '太', '辣', '了'] },
      { hz: '我要微辣的', py: 'Wǒ yào wēi là de', de: 'Ich möchte es leicht scharf.', tiles: ['我', '要', '微辣', '的'] },
    ],
    write: ['辣', '甜'],
    speak: [{ hz: '我怕辣！', py: 'Wǒ pà là!', de: 'Ich hab Angst vor Schärfe!' }, { hz: '不要太辣！', py: 'Bú yào tài là!', de: 'Nicht zu scharf!' }, '火锅', '筷子', { hz: '太辣了！', py: 'Tài là le!', de: 'Viel zu scharf!' }],
    outro: [
      { who: 'narr', de: 'Lánlan lacht so sehr, dass sie die Kamera fallen lässt. Sie bestellt dir einen süßen Reisbrei (甜品) und eine Sojamilch – das einzige, was gegen 麻辣 hilft.' },
      { who: 'lan', hz: '明天我们去茶馆，很舒服！', py: 'Míng tiān wǒ men qù chá guǎn, hěn shū fu!', de: 'Morgen gehen wir ins Teehaus – total entspannt!' },
    ],
  },
  {
    id: 'c4l4', chapter: 4, title: 'Mahjong im Teehaus', emoji: '🀄', place: '人民公园 · Volkspark-Teehaus',
    words: ['爱好', '打麻将', '唱歌', '跳舞', '运动', '听音乐', '看书', '会'],
    intro: [
      { who: 'narr', de: 'Der Volkspark an einem Dienstagvormittag: Rentner singen Peking-Oper, Tanten tanzen mit Fächern, ein Mann schreibt mit einem riesigen Wasserpinsel Gedichte auf den Boden. Niemand scheint zu arbeiten.' },
      { who: 'narr', de: 'Im Teehaus: Bambusstühle, Jasmintee für 15 Yuan (unbegrenzt nachgießen), und ein Ohrenputzer (采耳), der mit Stimmgabel und Federchen durch die Reihen geht. Ja, wirklich.' },
      { who: 'hu', hz: '小伙子，你会打麻将吗？', py: 'Xiǎo huǒ zi, nǐ huì dǎ má jiàng ma?', de: 'Junger Mann, kannst du Mahjong spielen?' },
      { who: 'narr', de: 'Das ist Hú Dàye (胡大爷, „Onkel Hu“), 78, seit 50 Jahren jeden Tag hier. Er klopft auf den freien Platz am Tisch.' },
    ],
    extra: [
      { prompt: `${MAHJONG}<p>🔍 Mahjong-Steine! Welcher Stein zeigt die <b>Glückszahl</b>?</p>`, opts: ['der zweite (八)', 'der erste (三)', 'der dritte (九)', 'der vierte (北)'], explain: '八 = 8 = Glück! 萬 ist die alte (traditionelle) Form von 万 = zehntausend.' },
      { prompt: `${MAHJONG}<p>🔍 Auf dem Ticket in Guilin stand <b class="hz-inline">桂林北站</b>. Hier steht <b class="hz-inline">北</b> auf dem Stein. Was heißt das?</p>`, opts: ['Norden', 'Bahnhof', 'Wind', 'neun'], explain: '北 = Norden (Mahjong hat vier Wind-Steine: 東 Osten, 南 Süden, 西 Westen, 北 Norden). Und 北京 Peking = „Nord-Hauptstadt“!' },
      { prompt: '<p><b>„Ich kann Chinesisch sprechen“</b> (gelernt) heißt …</p>', opts: ['我会说中文', '我可以说中文', '我是说中文', '我有说中文'], hz: true, explain: '会 = gelernte Fähigkeit. 可以 = dürfen/möglich sein.' },
    ],
    dialogs: [
      { who: 'hu', hz: '你会打麻将吗？', py: 'Nǐ huì dǎ má jiàng ma?', de: 'Kannst du Mahjong spielen?',
        opts: [{ hz: '不会，可是我想学！', py: 'Bú huì, kě shì wǒ xiǎng xué!', de: 'Nein, aber ich will es lernen!' }, { hz: '我是麻将。', py: 'Wǒ shì má jiàng.', de: 'Ich bin Mahjong.' }, { hz: '我不怕辣。', py: 'Wǒ bú pà là.', de: 'Ich hab keine Angst vor Schärfe.' }] },
      { who: 'hu', hz: '你的爱好是什么？', py: 'Nǐ de ài hào shì shén me?', de: 'Was ist dein Hobby?',
        opts: [{ hz: '我喜欢听音乐和看书。', py: 'Wǒ xǐ huan tīng yīn yuè hé kàn shū.', de: 'Ich höre gern Musik und lese gern.' }, { hz: '我的爱好是饿。', py: 'Wǒ de ài hào shì è.', de: 'Mein Hobby ist Hunger.' }, { hz: '我住八楼。', py: 'Wǒ zhù bā lóu.', de: 'Ich wohne im 8. Stock.' }] },
    ],
    listening: [
      { lines: [{ who: 'hu', hz: '我的爱好是打麻将。我老伴喜欢跳舞。', py: 'Wǒ de ài hào shì dǎ má jiàng. Wǒ lǎo bàn xǐ huan tiào wǔ.', de: 'Mein Hobby ist Mahjong. Meine Frau tanzt gern.' }],
        q: 'Was macht Onkel Hus Frau gern?', opts: ['tanzen', 'Mahjong spielen', 'singen', 'lesen'] },
      { lines: [{ who: 'lan', hz: '我不喜欢运动。我喜欢吃，也喜欢唱歌！', py: 'Wǒ bù xǐ huan yùn dòng. Wǒ xǐ huan chī, yě xǐ huan chàng gē!', de: 'Ich mag keinen Sport. Ich mag Essen und auch Singen!' }],
        q: 'Was mag Lánlan NICHT?', opts: ['Sport', 'Essen', 'Singen', 'Mahjong'] },
    ],
    sentences: [
      { hz: '你的爱好是什么？', py: 'Nǐ de ài hào shì shén me?', de: 'Was ist dein Hobby?', tiles: ['你', '的', '爱好', '是', '什么'] },
      { hz: '我会唱歌', py: 'Wǒ huì chàng gē', de: 'Ich kann singen.', tiles: ['我', '会', '唱歌'] },
      { hz: '我喜欢听音乐', py: 'Wǒ xǐ huan tīng yīn yuè', de: 'Ich höre gern Musik.', tiles: ['我', '喜欢', '听音乐'] },
    ],
    write: ['书', '会'],
    speak: [{ hz: '你的爱好是什么？', py: 'Nǐ de ài hào shì shén me?', de: 'Was ist dein Hobby?' }, { hz: '我喜欢看书。', py: 'Wǒ xǐ huan kàn shū.', de: 'Ich lese gern.' }, '打麻将', { hz: '我不会。', py: 'Wǒ bú huì.', de: 'Das kann ich nicht.' }],
    outro: [
      { who: 'narr', de: 'Zwei Stunden später: Du hast alles verloren (zum Glück nur Sonnenblumenkerne als Einsatz). Onkel Hu klopft dir auf die Schulter.' },
      { who: 'hu', hz: '你很好！明天再来！', py: 'Nǐ hěn hǎo! Míng tiān zài lái!', de: 'Du bist gut! Komm morgen wieder!' },
      { who: 'lan', hz: '明天早上六点，我们去看熊猫！', py: 'Míng tiān zǎo shang liù diǎn, wǒ men qù kàn xióng māo!', de: 'Morgen früh um 6 – wir gehen Pandas anschauen!' },
    ],
  },
  {
    id: 'c4l5', chapter: 4, title: 'Bei den Pandas', emoji: '🐼', place: '熊猫基地 · Panda-Station',
    words: ['熊猫', '猫', '狗', '动物', '可爱', '胖', '睡觉', '只'],
    intro: [
      { who: 'narr', de: 'Sechs Uhr morgens, Nebel zwischen Bambushainen. Lánlan weiß warum so früh: Pandas sind nur morgens wach. Nachmittags schlafen sie. Und vormittags. Eigentlich immer.' },
      { who: 'pfleg', hz: '早上好！你们来得很早！', py: 'Zǎo shang hǎo! Nǐ men lái de hěn zǎo!', de: 'Guten Morgen! Ihr seid aber früh!' },
      { who: 'narr', de: 'Pflegerin Wú arbeitet seit 20 Jahren hier. Hinter ihr kugelt ein Panda-Baby einen Hang herunter – absichtlich, wie es aussieht.' },
      { who: 'lan', hz: '太可爱了！！！', py: 'Tài kě ài le!!!', de: 'VIEL ZU SÜSS!!!' },
    ],
    extra: [
      { prompt: `${PANDA_SIGN}<p>🔍 Wann öffnet die Panda-Station?</p>`, opts: ['7:30 Uhr', '18:00 Uhr', '5:55 Uhr', '8:00 Uhr'], explain: '开放时间 = Öffnungszeiten (开 öffnen – kennst du!). 7:30 – 18:00.' },
      { prompt: `${PANDA_SIGN}<p>🔍 Was ist VERBOTEN? (Tipp: 请勿 = „bitte nicht“)</p>`, opts: ['füttern & an die Scheibe klopfen', 'fotografieren', 'Tee trinken', 'sprechen'], explain: '请勿喂食 = Bitte nicht füttern. 请勿拍打玻璃 = Bitte nicht ans Glas klopfen. (拍 kennst du von 拍照!)' },
      { prompt: `${PANDA_SIGN}<p>🔍 Wann sind die Pandas aktiv?</p>`, opts: ['vormittags', 'nachmittags', 'nachts', 'nie'], explain: '熊猫上午很活跃，下午睡觉 = Vormittags aktiv, nachmittags schlafen sie. (睡觉 – kennst du jetzt!)' },
      { prompt: '<div class="big-emoji">🐼🐼🐼</div><p>Wie sagt man <b>drei Pandas</b>?</p>', opts: ['三只熊猫', '三个熊猫', '三熊猫', '熊猫三'], hz: true, explain: 'Zahl + Zählwort + Nomen. Für Tiere: 只. Also 三只熊猫.' },
    ],
    dialogs: [
      { who: 'pfleg', hz: '你喜欢什么动物？', py: 'Nǐ xǐ huan shén me dòng wù?', de: 'Welche Tiere magst du?',
        opts: [{ hz: '我喜欢熊猫和狗！', py: 'Wǒ xǐ huan xióng māo hé gǒu!', de: 'Ich mag Pandas und Hunde!' }, { hz: '我喜欢睡觉。', py: 'Wǒ xǐ huan shuì jiào.', de: 'Ich schlafe gern.' }, { hz: '我是动物。', py: 'Wǒ shì dòng wù.', de: 'Ich bin ein Tier.' }] },
      { who: 'pfleg', hz: '这只熊猫很胖吧？', py: 'Zhè zhī xióng māo hěn pàng ba?', de: 'Der Panda hier ist ganz schön dick, oder?',
        opts: [{ hz: '很胖，也很可爱！', py: 'Hěn pàng, yě hěn kě ài!', de: 'Sehr dick – und sehr süß!' }, { hz: '我很胖。', py: 'Wǒ hěn pàng.', de: 'Ich bin sehr dick.' }, { hz: '太贵了！', py: 'Tài guì le!', de: 'Zu teuer!' }] },
    ],
    listening: [
      { lines: [{ who: 'pfleg', hz: '我们这里有一百多只熊猫。它们每天吃十二个小时，睡十二个小时。', py: 'Wǒ men zhè lǐ yǒu yì bǎi duō zhī xióng māo. Tā men měi tiān chī shí èr ge xiǎo shí, shuì shí èr ge xiǎo shí.', de: 'Wir haben über 100 Pandas. Sie fressen 12 Stunden am Tag und schlafen 12 Stunden.' }],
        q: 'Wie lange fressen Pandas pro Tag?', opts: ['12 Stunden', '2 Stunden', '100 Minuten', '1 Stunde'] },
    ],
    sentences: [
      { hz: '熊猫非常可爱', py: 'Xióng māo fēi cháng kě ài', de: 'Pandas sind total süß.', tiles: ['熊猫', '非常', '可爱'] },
      { hz: '两只猫在睡觉', py: 'Liǎng zhī māo zài shuì jiào', de: 'Zwei Katzen schlafen gerade.', tiles: ['两', '只', '猫', '在', '睡觉'] },
      { hz: '你喜欢狗吗？', py: 'Nǐ xǐ huan gǒu ma?', de: 'Magst du Hunde?', tiles: ['你', '喜欢', '狗', '吗'] },
    ],
    write: ['猫', '狗'],
    speak: [{ hz: '太可爱了！', py: 'Tài kě ài le!', de: 'Viel zu süß!' }, '熊猫', { hz: '一只熊猫', py: 'yì zhī xióng māo', de: 'ein Panda' }, '动物', '睡觉'],
    outro: [
      { who: 'narr', de: 'Der Panda gähnt, dreht sich um und schläft ein. Es ist 8:15 Uhr. Lánlan hat 400 Fotos gemacht. Sie schaut aufs Handy – und wird plötzlich ganz blass.' },
      { who: 'lan', hz: '小德……今天晚上你要上我的直播！', py: 'Xiǎo Dé…… jīn tiān wǎn shang nǐ yào shàng wǒ de zhí bō!', de: 'Xiǎo Dé … heute Abend kommst du in meinen Livestream!' },
    ],
  },
  {
    id: 'c4l6', chapter: 4, title: 'Lampenfieber', emoji: '😬', place: '兰兰的工作室 · Lánlans Studio',
    words: ['心', '开心', '难过', '生气', '怕', '紧张', '觉得', '有点'],
    intro: [
      { who: 'narr', de: 'Lánlans Studio: Ringlicht, drei Handys auf Stativen, ein Tisch voller Chengdu-Streetfood. Heute Abend 20 Uhr: Livestream mit dem „Deutschen, der Chinesisch lernt“. Angekündigt für 10.000 Zuschauer.' },
      { who: 'lan', hz: '你紧张吗？', py: 'Nǐ jǐn zhāng ma?', de: 'Bist du nervös?' },
      { who: 'narr', de: 'Zeit, über Gefühle zu reden. Fast alle Gefühls-Zeichen haben ein HERZ (心) drin – unten oder links als 忄. Ein Blick aufs Zeichen genügt: Hier geht’s ums Herz.' },
    ],
    extra: [
      { prompt: '<div class="big-emoji">❤️</div><p>Welches dieser Zeichen hat <b>KEIN</b> Herz-Radikal (心/忄)?</p>', opts: ['吃', '想', '怕', '快'], hz: true, explain: '想 (心 unten), 怕 und 快 (忄 links) – alles Herz! 吃 hat 口 (Mund). Übrigens: 快乐 hat ein Herz drin – Freude kommt von Herzen.' },
      { prompt: '<p>Was ist richtig für <b>„Ich bin etwas müde“</b>?</p>', opts: ['我有点累', '我累一点', '我一点累', '我有累点'], hz: true, explain: '有点 + Adjektiv (vorne, klingt negativ). 一点 kommt NACH dem Adjektiv: 便宜一点.' },
      { prompt: `${LIVE}<p>🔍 Welcher Kommentar stellt dir eine <b>Frage</b>?</p>`, opts: ['火锅王: „Hast du Angst vor Schärfe?“', '小猫咪: „Ein Deutscher! So süß!“', '大熊猫: „Xiǎo Dé, du schaffst das!“', '老王: „Er ist etwas nervös“'], explain: '你怕辣吗？ – das 吗 am Ende verrät die Frage! 加油 jiāyóu = „Gas geben“ = Du schaffst das!' },
      { prompt: `${LIVE}<p>🔍 Was denkt <b>老王</b> über dich?</p>`, opts: ['dass du etwas nervös bist', 'dass du süß bist', 'dass du Hunger hast', 'dass du Deutscher bist'], explain: '我觉得他有点紧张 = Ich finde, er ist etwas nervös. 觉得, 有点, 紧张 – alle drei kennst du jetzt!' },
    ],
    dialogs: [
      { who: 'lan', hz: '你紧张吗？', py: 'Nǐ jǐn zhāng ma?', de: 'Bist du nervös?',
        opts: [{ hz: '有点紧张……', py: 'Yǒu diǎn jǐn zhāng……', de: 'Ein bisschen nervös …' }, { hz: '我是紧张。', py: 'Wǒ shì jǐn zhāng.', de: 'Ich bin die Nervosität.' }, { hz: '紧张一点。', py: 'Jǐn zhāng yì diǎn.', de: '(Grammatik falsch!)' }] },
      { who: 'lan', hz: '别怕！你觉得成都怎么样？', py: 'Bié pà! Nǐ jué de Chéng dū zěn me yàng?', de: 'Keine Angst! Wie findest du Chengdu?',
        opts: [{ hz: '我觉得成都非常好！我很开心！', py: 'Wǒ jué de Chéng dū fēi cháng hǎo! Wǒ hěn kāi xīn!', de: 'Ich finde Chengdu super! Ich bin sehr glücklich!' }, { hz: '我很生气。', py: 'Wǒ hěn shēng qì.', de: 'Ich bin sehr wütend.' }, { hz: '我怕熊猫。', py: 'Wǒ pà xióng māo.', de: 'Ich hab Angst vor Pandas.' }] },
    ],
    listening: [
      { lines: [{ who: 'lan', hz: '我昨天有点难过，因为阿杰不来成都。今天我很开心，因为你来了！', py: 'Wǒ zuó tiān yǒu diǎn nán guò, yīn wèi Ā Jié bù lái Chéng dū. Jīn tiān wǒ hěn kāi xīn, yīn wèi nǐ lái le!', de: 'Gestern war ich etwas traurig, weil Ā Jié nicht nach Chengdu kommt. Heute bin ich froh, weil du da bist!' }],
        q: 'Wie fühlt sich Lánlan HEUTE?', opts: ['froh', 'traurig', 'wütend', 'nervös'] },
    ],
    sentences: [
      { hz: '我有点紧张', py: 'Wǒ yǒu diǎn jǐn zhāng', de: 'Ich bin etwas nervös.', tiles: ['我', '有点', '紧张'] },
      { hz: '我觉得火锅很好吃', py: 'Wǒ jué de huǒ guō hěn hǎo chī', de: 'Ich finde Hotpot sehr lecker.', tiles: ['我', '觉得', '火锅', '很', '好吃'] },
      { hz: '你不要生气', py: 'Nǐ bú yào shēng qì', de: 'Sei nicht sauer.', tiles: ['你', '不', '要', '生气'] },
    ],
    write: ['怕', '开'],
    speak: [{ hz: '我有点紧张。', py: 'Wǒ yǒu diǎn jǐn zhāng.', de: 'Ich bin etwas nervös.' }, { hz: '我很开心！', py: 'Wǒ hěn kāi xīn!', de: 'Ich bin sehr glücklich!' }, { hz: '我觉得很好。', py: 'Wǒ jué de hěn hǎo.', de: 'Ich finde es sehr gut.' }, '难过'],
    outro: [
      { who: 'lan', hz: '十，九，八……', py: 'Shí, jiǔ, bā……', de: 'Zehn, neun, acht …' },
      { who: 'narr', de: 'Das rote Licht geht an. 10.288 Zuschauer. Dein Herz (心!) schlägt bis zum Hals. Lánlan grinst in die Kamera: „Und heute mit mir: Xiǎo Dé aus Deutschland!“' },
    ],
  },
  {
    id: 'c4boss', chapter: 4, title: 'BOSS: Live vor 10.000 Leuten', emoji: '📱', place: '直播间 · Livestream', boss: true,
    words: [],
    arcade: { goal: 22, time: 90, title: 'Livestream-Challenge', icon: '❤️', unit: 'Likes', iconOff: '🤍' },
    intro: [
      { who: 'lan', hz: '大家好！欢迎来到我的直播间！', py: 'Dà jiā hǎo! Huān yíng lái dào wǒ de zhí bō jiān!', de: 'Hallo zusammen! Willkommen in meinem Livestream!' },
      { who: 'narr', de: 'Die Kommentare rauschen über den Bildschirm wie ein Wasserfall (弹幕 dànmù – „Geschosshagel“ nennt man das). Jeder will dich testen: „Was heißt 熊猫?“ „Sag mal 麻辣!“ „Was ist 好吃?“' },
      { who: 'narr', de: '⏱️ 90 Sekunden. ❤️ Ziel: 22 Likes. Jede richtige Antwort lässt die Herzen fliegen!' },
    ],
    mid: [
      { who: 'narr', de: '❤️❤️❤️ Die Herzen explodieren! 10.288 … 15.000 … 23.000 Zuschauer! Lánlan drückt dir das Mikro in die Hand: „Sag was zu deinen Fans!“' },
    ],
    finale: [
      { hz: '大家好！我是小德。', py: 'Dà jiā hǎo! Wǒ shì Xiǎo Dé.', de: 'Hallo zusammen! Ich bin Xiǎo Dé.' },
      { hz: '我有点紧张……', py: 'Wǒ yǒu diǎn jǐn zhāng……', de: 'Ich bin etwas nervös …' },
      { hz: '我觉得成都的火锅非常好吃！', py: 'Wǒ jué de Chéng dū de huǒ guō fēi cháng hǎo chī!', de: 'Ich finde den Hotpot in Chengdu super lecker!' },
      { hz: '可是我怕辣！', py: 'Kě shì wǒ pà là!', de: 'Aber ich hab Angst vor Schärfe!' },
      { hz: '谢谢大家，拜拜！', py: 'Xiè xie dà jiā, bài bai!', de: 'Danke an alle, bye-bye!' },
    ],
    outro: [
      { who: 'fans', hz: '哈哈哈！小德加油！', py: 'Hā hā hā! Xiǎo Dé jiā yóu!', de: 'Hahaha! Xiǎo Dé, weiter so!' },
      { who: 'lan', hz: '你太棒了！我们是最好的朋友！', py: 'Nǐ tài bàng le! Wǒ men shì zuì hǎo de péng you!', de: 'Du warst grandios! Wir sind beste Freunde!' },
      { who: 'narr', de: 'Am nächsten Morgen: Dein Clip „Deutscher hat Angst vor Schärfe“ hat 2 Millionen Aufrufe. Im Zug nach Xi’an erkennt dich eine Schulklasse und will Selfies. Du bist … ein bisschen berühmt.' },
      { who: 'narr', de: 'Kapitel 4 geschafft! 🎉 Nächster Halt: 西安 Xī’ān – die alte Kaiserstadt mit der Terrakotta-Armee.' },
    ],
    next: 'Nächster Halt: 西安 Xī’ān – Terrakotta-Armee, Vergangenheit & Zeichen-Detektiv!',
  },
);
