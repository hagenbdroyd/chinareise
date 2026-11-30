// =====================================================================
//  Kapitel 7 · 上海 Shànghǎi – Business-Chinesisch (Finale)
// =====================================================================

CHAPTERS[6].playable = true;
CHAPTERS[6].theme = { deco: ['🏙️', '💼', '📧', '📊', '🤝', '🌃', '🚄', '🥂'], bg: 'rgba(112,72,232,.10)' };

Object.assign(CAST, {
  lin: { name: 'Lín jīnglǐ', hz: '林经理', emoji: '👩‍💼', color: '#7048e8', pitch: 1.1 },
  hao: { name: 'Wáng Hào',   hz: '王浩',   emoji: '👨‍💻', color: '#0c8599', pitch: 0.95 },
  sun: { name: 'Sūn zǒng',   hz: '孙总',   emoji: '🧑‍💼', color: '#5f3dc4', pitch: 0.7 },
});

WORDS.push(
  // ---------- 7.1 Erster Arbeitstag
  { hz: '办公室', py: 'bàn gōng shì', de: 'Büro', emoji: '🏢', hint: '办 erledigen (kennst du vom Amt!) + 公 öffentlich/Firma + 室 Raum (宀 Dach). „Raum, in dem Firmensachen erledigt werden.“' },
  { hz: '上班', py: 'shàng bān', de: 'zur Arbeit gehen / arbeiten', emoji: '🌅', hint: '上 = hinauf, 班 = Schicht. Man „steigt in die Schicht ein“. 我九点上班 = Ich fange um 9 an.' },
  { hz: '下班', py: 'xià bān', de: 'Feierabend machen', emoji: '🌇', hint: '下 = hinunter – aus der Schicht aussteigen. 你几点下班？ = Wann hast du Feierabend? (In Shanghai-Tech-Firmen: spät …)' },
  { hz: '电脑', py: 'diàn nǎo', de: 'Computer', emoji: '💻', hint: '电 Strom + 脑 Gehirn (月 = Körperteil-Radikal!) = „Elektro-Gehirn“. Eins der schönsten modernen Wörter.' },
  { hz: '部门', py: 'bù mén', de: 'Abteilung', emoji: '🚪', hint: '部 = Teil, 门 = Tür. Jede Abteilung hinter ihrer eigenen Tür. 技术部 = Technik-Abteilung, 销售部 = Vertrieb.' },
  { hz: '介绍', py: 'jiè shào', de: 'vorstellen', emoji: '🙋', hint: '我来介绍一下 = Darf ich (kurz) vorstellen … Der Standard-Einstieg in jedes Meeting und jede Selbstvorstellung.' },
  { hz: '自己', py: 'zì jǐ', de: 'selbst / sich', emoji: '👃', hint: '自 war ursprünglich eine NASE. Chinesen zeigen auf ihre Nase, wenn sie „ich“ meinen – nicht auf die Brust!' },
  { hz: '新', py: 'xīn', de: 'neu', emoji: '✨', hint: 'Rechts 斤 = Axt: frisch gehacktes Holz = NEU. 新同事 = neuer Kollege, 新年快乐 = Frohes neues Jahr!' },

  // ---------- 7.2 WeChat & E-Mail
  { hz: '邮件', py: 'yóu jiàn', de: 'E-Mail', emoji: '📧', hint: '邮 = Post, 件 = Stück. Aber Achtung: In China läuft die Büro-Kommunikation hauptsächlich über WeChat, E-Mail ist eher für Formelles.' },
  { hz: '发', py: 'fā', de: 'senden / schicken', emoji: '📤', hint: 'Kennst du aus 发现 (entdecken). 发邮件 = Mail schicken, 发微信 = WeChat schicken. Und 发财 = reich werden – darum ist die 8 (bā ≈ fā) so beliebt!' },
  { hz: '回复', py: 'huí fù', de: 'antworten (schriftlich)', emoji: '↩️', hint: '回 = zurück (ein Quadrat im Quadrat – man dreht sich um), 复 = wiederholen. 请尽快回复 – steht unter jeder zweiten Mail.' },
  { hz: '群', py: 'qún', de: 'Gruppe (Chat)', emoji: '👥', hint: '君 (Herrscher) + 羊 (Schaf): Ein Hirte mit seiner Herde! Jede Abteilung hat ihren WeChat-工作群 – und der Chef ist immer drin.' },
  { hz: '消息', py: 'xiāo xi', de: 'Nachricht', emoji: '💬', hint: '息 kennst du aus 休息. 好消息 = gute Nachricht, 坏消息 = schlechte Nachricht.' },
  { hz: '收到', py: 'shōu dào', de: 'erhalten / Verstanden!', emoji: '✅',
    hint: 'DAS Zauberwort im chinesischen Büro: Auf jede Anweisung des Chefs antwortet man sofort 收到！ – „Erhalten!“ Wer nicht antwortet, wirkt unhöflich.' },
  { hz: '附件', py: 'fù jiàn', de: 'Anhang', emoji: '📎', hint: '附 = anhängen (阝 – ein Hügel, an den sich etwas lehnt), 件 = Stück. 请看附件 = Siehe Anhang.' },
  { hz: '尽快', py: 'jǐn kuài', de: 'so schnell wie möglich', emoji: '⏱️', hint: '尽 = so weit wie möglich + 快 schnell (mit Herz-Radikal!). Das chinesische ASAP.' },

  // ---------- 7.3 Meeting
  { hz: '开会', py: 'kāi huì', de: 'ein Meeting haben', emoji: '🗓️', hint: '开 = öffnen + 会 = Versammlung. Ja, 会 heißt auch „können“ (我会说中文). Ein Zeichen, viele Jobs.' },
  { hz: '会议', py: 'huì yì', de: 'Meeting / Konferenz', emoji: '🏛️', hint: '议 = besprechen (讠 – Worte). 会议室 = Besprechungsraum.' },
  { hz: '问题', py: 'wèn tí', de: 'Frage / Problem', emoji: '❓', hint: 'Heißt BEIDES: Frage und Problem. 没问题！ = Kein Problem! 有问题吗？ = Gibt es Fragen?' },
  { hz: '意见', py: 'yì jiàn', de: 'Meinung / Einwand', emoji: '💭', hint: '意 Bedeutung + 见 sehen = „wie man es sieht“. Vorsicht: 我有意见 kann auch heißen „Ich habe eine Beschwerde“!' },
  { hz: '同意', py: 'tóng yì', de: 'zustimmen', emoji: '👍', hint: '同 gleich + 意 Meinung = „gleicher Meinung“. 我同意 = Einverstanden.' },
  { hz: '讨论', py: 'tǎo lùn', de: 'diskutieren', emoji: '🗣️', hint: 'Beide Zeichen mit 讠 (Worte). Im chinesischen Meeting wird oft VORHER informell diskutiert – im Meeting selbst wird dann eher bestätigt.' },
  { hz: '计划', py: 'jì huà', de: 'Plan / planen', emoji: '🗺️', hint: '计 = rechnen (讠 + 十), 划 = zeichnen (刂 Messer). Fünfjahresplan = 五年计划.' },
  { hz: '准备', py: 'zhǔn bèi', de: 'vorbereiten', emoji: '📋', hint: '准 = genau, 备 = bereit. 我准备好了！ = Ich bin bereit!' },

  // ---------- 7.4 Präsentation
  { hz: '百分之', py: 'bǎi fēn zhī', de: 'Prozent (… von hundert)', emoji: '💯',
    hint: 'Umgekehrt wie bei uns! 百分之二十 = „von hundert Teilen zwanzig“ = 20 %. Erst das Ganze, dann der Teil.' },
  { hz: '增加', py: 'zēng jiā', de: 'steigen / zunehmen', emoji: '📈', hint: '增 = vermehren (土), 加 = addieren (力 Kraft + 口). 增加了百分之十 = um 10 % gestiegen.' },
  { hz: '减少', py: 'jiǎn shǎo', de: 'sinken / abnehmen', emoji: '📉', hint: '减 = minus (冫 – wie Eis, das schmilzt!) + 少 wenig. Das Gegenteil von 增加.' },
  { hz: '销售', py: 'xiāo shòu', de: 'Vertrieb / Verkauf', emoji: '💰', hint: '销 = absetzen (钅 Metall/Geld), 售 = verkaufen. 销售额 = Umsatz, 销售部 = Vertriebsabteilung.' },
  { hz: '市场', py: 'shì chǎng', de: 'Markt', emoji: '🌍', hint: '市 = Markt/Stadt, 场 = Platz (土). Vom 菜市场 (Gemüsemarkt) in der Kreisstadt zum 中国市场 – du hast es geschafft!' },
  { hz: '客户', py: 'kè hù', de: 'Kunde', emoji: '🤵', hint: '客 = Gast (wie in 客气!) + 户 = Haushalt. Sprichwort: 客户是上帝 – „Der Kunde ist Gott“.' },
  { hz: '产品', py: 'chǎn pǐn', de: 'Produkt', emoji: '📦', hint: '品 = drei Kisten/Münder übereinander = Waren, Qualität. 新产品 = neues Produkt.' },
  { hz: '亿', py: 'yì', de: 'hundert Millionen', emoji: '🔢', hint: 'Nach 万 (10.000) kommt 亿 (100.000.000). China hat 十四亿 (14 × 100 Mio. = 1,4 Milliarden) Menschen!' },

  // ---------- 7.5 Verhandlung
  { hz: '价格', py: 'jià gé', de: 'Preis', emoji: '🏷️', hint: '价 = Wert (亻 Mensch – Menschen bestimmen den Wert), 格 = Maß. Im Business sagt man 价格, auf dem Markt einfach 多少钱.' },
  { hz: '质量', py: 'zhì liàng', de: 'Qualität', emoji: '🔬', hint: '质 = Beschaffenheit (贝 – wie wertvoll!), 量 = Menge/messen. Made in China war gestern – heute geht es um 质量.' },
  { hz: '合同', py: 'hé tong', de: 'Vertrag', emoji: '📄', hint: '合 zusammen + 同 gleich = „zusammen das Gleiche wollen“. 签合同 = Vertrag unterschreiben – das 签 kennst du vom Amt!' },
  { hz: '打折', py: 'dǎ zhé', de: 'Rabatt geben', emoji: '🏷️',
    hint: 'FALLE: 打八折 heißt NICHT 8 % Rabatt, sondern „auf 80 % runter“ = 20 % Rabatt! 打九折 = 10 % Rabatt. Man nennt, was man ZAHLT.' },
  { hz: '考虑', py: 'kǎo lǜ', de: 'überlegen / erwägen', emoji: '🤔', hint: '虑 hat unten 心 (Herz)! 我们考虑一下 – Achtung: Das ist in China oft ein höfliches NEIN.' },
  { hz: '条件', py: 'tiáo jiàn', de: 'Bedingung', emoji: '📑', hint: '条 kennst du von 面条 (langes Ding) – hier: Punkt in einer Liste. 付款条件 = Zahlungsbedingungen.' },
  { hz: '保证', py: 'bǎo zhèng', de: 'garantieren', emoji: '🛡️', hint: '保 = schützen (亻 Mensch beschützt ein Kind!), 证 = Nachweis (wie in 签证). 我保证 = Ich garantiere.' },
  { hz: '双赢', py: 'shuāng yíng', de: 'Win-win', emoji: '🏆', hint: '双 = Paar (zwei Hände 又又) + 赢 = gewinnen. DAS Lieblingswort jeder chinesischen Verhandlung.' },

  // ---------- 7.6 Zukunft
  { hz: '将来', py: 'jiāng lái', de: 'Zukunft / künftig', emoji: '🔭', hint: '将 = werden + 来 = kommen: „was kommen wird“. 将来我想在中国工作 = Später möchte ich in China arbeiten.' },
  { hz: '希望', py: 'xī wàng', de: 'hoffen / Hoffnung', emoji: '🌱', hint: '望 = in die Ferne schauen (月 Mond + 王). Hoffnung = sehnsüchtig zum Mond schauen.' },
  { hz: '梦想', py: 'mèng xiǎng', de: 'Traum', emoji: '💫', hint: '梦 = 林 (Wald) + 夕 (Abend): Abends im Wald träumen. 想 kennst du – mit Herz!' },
  { hz: '继续', py: 'jì xù', de: 'weitermachen', emoji: '▶️', hint: 'Beide mit 纟 (Seidenfaden) – den Faden weiterspinnen! 继续努力！ = Mach weiter so!' },
  { hz: '努力', py: 'nǔ lì', de: 'sich anstrengen / fleißig', emoji: '💪', hint: '力 = Kraft (ein Arm mit Muskel). 努力学习 = fleißig lernen. Wie du in den letzten Kapiteln!' },
  { hz: '机会', py: 'jī huì', de: 'Chance / Gelegenheit', emoji: '🚪', hint: '机 = Maschine/Gelegenheit (wie in 手机), 会 = Treffen. Eine „getroffene Gelegenheit“.' },
  { hz: '成功', py: 'chéng gōng', de: 'Erfolg / erfolgreich', emoji: '🏅', hint: '功 = 工 (Arbeit) + 力 (Kraft): Arbeit + Kraft = Verdienst. 祝你成功！ = Viel Erfolg!' },
  { hz: '回来', py: 'huí lai', de: 'zurückkommen', emoji: '🔙', hint: '回 zurück + 来 kommen. 你一定要回来！ – das werden dir am Ende alle sagen.' },
);

Object.assign(CHAR_INFO, {
  '室': { py: 'shì', de: 'Zimmer, Raum' }, '班': { py: 'bān', de: 'Schicht, Klasse' }, '脑': { py: 'nǎo', de: 'Gehirn' },
  '部': { py: 'bù', de: 'Teil, Abteilung' }, '门': { py: 'mén', de: 'Tür', hint: 'Eine Saloon-Schwingtür mit zwei Flügeln.' },
  '介': { py: 'jiè', de: 'dazwischen' }, '绍': { py: 'shào', de: 'fortsetzen' }, '己': { py: 'jǐ', de: 'selbst' },
  '邮': { py: 'yóu', de: 'Post' }, '件': { py: 'jiàn', de: 'Stück' }, '回': { py: 'huí', de: 'zurück', hint: 'Ein Quadrat im Quadrat – sich umdrehen.' },
  '复': { py: 'fù', de: 'wiederholen' }, '消': { py: 'xiāo', de: 'verschwinden; Nachricht' }, '收': { py: 'shōu', de: 'empfangen' },
  '附': { py: 'fù', de: 'anhängen' }, '尽': { py: 'jǐn', de: 'so weit wie möglich' },
  '议': { py: 'yì', de: 'besprechen' }, '题': { py: 'tí', de: 'Thema' }, '讨': { py: 'tǎo', de: 'besprechen' }, '论': { py: 'lùn', de: 'erörtern' },
  '计': { py: 'jì', de: 'rechnen' }, '划': { py: 'huà', de: 'planen, zeichnen' }, '准': { py: 'zhǔn', de: 'genau' }, '备': { py: 'bèi', de: 'bereit' },
  '分': { py: 'fēn', de: 'teilen; Minute', hint: '八 (auseinander) + 刀 (Messer) = zerteilen.' },
  '增': { py: 'zēng', de: 'vermehren' }, '加': { py: 'jiā', de: 'addieren' }, '减': { py: 'jiǎn', de: 'minus' },
  '销': { py: 'xiāo', de: 'absetzen' }, '售': { py: 'shòu', de: 'verkaufen' }, '市': { py: 'shì', de: 'Markt, Stadt' }, '场': { py: 'chǎng', de: 'Platz' },
  '户': { py: 'hù', de: 'Haushalt; Tür' }, '产': { py: 'chǎn', de: 'produzieren' }, '品': { py: 'pǐn', de: 'Ware', hint: 'Drei Kisten übereinander.' },
  '价': { py: 'jià', de: 'Preis, Wert' }, '格': { py: 'gé', de: 'Maß, Gitter' }, '质': { py: 'zhì', de: 'Qualität' }, '量': { py: 'liàng', de: 'Menge' },
  '折': { py: 'zhé', de: 'knicken; Rabatt' }, '考': { py: 'kǎo', de: 'prüfen' }, '虑': { py: 'lǜ', de: 'überlegen' },
  '也': { py: 'yě', de: 'auch' }, '许': { py: 'xǔ', de: 'erlauben; vielleicht' }, '错': { py: 'cuò', de: 'falsch' },
  '失': { py: 'shī', de: 'verlieren' }, '败': { py: 'bài', de: 'scheitern' },
  '保': { py: 'bǎo', de: 'schützen', hint: 'Ein Mensch (亻) beschützt ein Kind.' }, '双': { py: 'shuāng', de: 'Paar', hint: 'Zwei Hände (又又).' }, '赢': { py: 'yíng', de: 'gewinnen' },
  '将': { py: 'jiāng', de: 'werden; künftig' }, '希': { py: 'xī', de: 'hoffen' }, '望': { py: 'wàng', de: 'schauen' },
  '梦': { py: 'mèng', de: 'Traum', hint: 'Wald (林) + Abend (夕).' }, '继': { py: 'jì', de: 'fortsetzen' }, '续': { py: 'xù', de: 'fortsetzen' },
  '努': { py: 'nǔ', de: 'sich bemühen' }, '力': { py: 'lì', de: 'Kraft', hint: 'Ein Arm mit Muskel.' }, '会': { py: 'huì', de: 'Treffen; können' },
  '功': { py: 'gōng', de: 'Verdienst', hint: 'Arbeit (工) + Kraft (力).' }, '马': { py: 'mǎ', de: 'Pferd' },
});

// ---------- Echtes Material
const BADGE = `<div class="realia badge">
  <div class="bd-top">🐉 龙腾科技</div>
  <div class="bd-photo">🧑</div>
  <div class="bd-name">小德</div>
  <div class="bd-line">技术部 · 实习生</div>
  <div class="bd-line">工号：<b>0808</b></div></div>`;
const MAIL = `<div class="realia mail">
  <div class="ml-row"><span>收件人</span>小德</div>
  <div class="ml-row"><span>主题</span><b>明天上午十点开会</b></div>
  <div class="ml-row"><span>附件</span>📎 新产品计划.pdf</div>
  <div class="ml-body">小德，你好！<br>请看附件，明天开会讨论。<br>请尽快回复。<br><br>林经理</div></div>`;
const SLIDE = `<div class="realia slide">
  <div class="sl-title">2026年销售报告</div>
  <div class="sl-bars"><div class="sl-bar" style="height:45%"><span>2024</span></div><div class="sl-bar" style="height:62%"><span>2025</span></div><div class="sl-bar sl-hi" style="height:84%"><span>2026</span></div></div>
  <div class="sl-line">📈 销售增加了 <b>百分之三十五</b></div>
  <div class="sl-line">🌍 新市场：德国 · 新客户：<b>一千二百个</b></div>
  <div class="sl-line">📉 成本减少了 <b>百分之八</b></div></div>`;
const SALE = `<div class="realia sign" style="background:#c92a2a">
  <div class="rs-title" style="font-size:2rem;text-align:center">全场八折</div>
  <div class="rs-line" style="text-align:center">南京路 · 周末特价</div></div>`;

// ---------- WeChat-Arbeitsgruppe
const CHAT_WORK = {
  title: '技术部工作群 (12)',
  messages: [
    { who: 'lin', hz: '大家好！欢迎新同事小德！🎉', py: 'Dà jiā hǎo! Huān yíng xīn tóng shì Xiǎo Dé!', de: 'Hallo zusammen! Willkommen, neuer Kollege Xiǎo Dé!' },
    { who: 'hao', hz: '欢迎欢迎！👏👏', py: 'Huān yíng huān yíng!', de: 'Willkommen, willkommen!' },
    { you: true, explain: '请多关照 = „Bitte kümmert euch um mich“ – die klassische, bescheidene Floskel für neue Kollegen.', opts: [
      { hz: '谢谢大家！请多关照！', py: 'Xiè xie dà jiā! Qǐng duō guān zhào!', de: 'Danke euch! Ich freue mich auf die Zusammenarbeit!', ok: true },
      { hz: '我是新的。', py: 'Wǒ shì xīn de.', de: 'Ich bin das Neue.' },
      { hz: '下班了！', py: 'Xià bān le!', de: 'Feierabend!' }] },
    { who: 'lin', hz: '小德，明天上午十点开会，请准备一下。', py: 'Xiǎo Dé, míng tiān shàng wǔ shí diǎn kāi huì, qǐng zhǔn bèi yí xià.', de: 'Xiǎo Dé, morgen um 10 Uhr ist Meeting, bitte bereite dich vor.' },
    { you: true, explain: '收到！ – DIE Antwort auf jede Anweisung im chinesischen Büro. Kurz, schnell, respektvoll.', opts: [
      { hz: '收到！', py: 'Shōu dào!', de: 'Verstanden!', ok: true },
      { hz: '不收到。', py: 'Bù shōu dào.', de: 'Nicht erhalten. (Grammatik falsch – und frech!)' },
      { hz: '我没有电脑。', py: 'Wǒ méi yǒu diàn nǎo.', de: 'Ich hab keinen Computer.' }] },
    { who: 'hao', hz: '小德，中午一起吃饭吗？🍜', py: 'Xiǎo Dé, zhōng wǔ yì qǐ chī fàn ma?', de: 'Xiǎo Dé, gehen wir mittags zusammen essen?' },
    { you: true, explain: 'Mittagessen mit Kollegen ist in China wichtig – dort entstehen Beziehungen (关系)!', opts: [
      { hz: '好啊！几点？', py: 'Hǎo a! Jǐ diǎn?', de: 'Gern! Um wie viel Uhr?', ok: true },
      { hz: '我是饭。', py: 'Wǒ shì fàn.', de: 'Ich bin Reis.' },
      { hz: '太贵了！', py: 'Tài guì le!', de: 'Viel zu teuer!' }] },
    { who: 'hao', hz: '十二点，楼下见！', py: 'Shí èr diǎn, lóu xià jiàn!', de: '12 Uhr, wir sehen uns unten!' },
    { who: 'chen', hz: '小德，合同我已经发到你的邮箱了，请尽快回复。', py: 'Xiǎo Dé, hé tong wǒ yǐ jīng fā dào nǐ de yóu xiāng le, qǐng jǐn kuài huí fù.', de: 'Xiǎo Dé, den Vertrag habe ich dir gemailt, bitte antworte so bald wie möglich.' },
    { you: true, explain: '马上 = sofort (wörtlich „aufs Pferd“ – wer aufs Pferd steigt, ist gleich weg!). Dem Chef antwortet man mit 好的 + Titel.', opts: [
      { hz: '好的陈总，我马上看！', py: 'Hǎo de Chén zǒng, wǒ mǎ shàng kàn!', de: 'Gerne, Herr Chen, ich schaue sofort!', ok: true },
      { hz: '陈总，你好吗？', py: 'Chén zǒng, nǐ hǎo ma?', de: 'Herr Chen, wie geht’s? (ignoriert die Bitte und zu locker)' },
      { hz: '我不要合同。', py: 'Wǒ bú yào hé tong.', de: 'Ich will keinen Vertrag.' }] },
  ],
};

// ---------- Verhandlung mit 孙总
const NEGO = {
  who: 'sun', product: 'Sensoren', start: 120, floor: 86, rel: 60,
  intro: { hz: '小德，您好！我们的传感器质量很好。', py: 'Xiǎo Dé, nín hǎo! Wǒ men de chuán gǎn qì zhì liàng hěn hǎo.', de: 'Guten Tag, Xiǎo Dé! Unsere Sensoren haben eine sehr gute Qualität.' },
  lines: {
    counter: [
      { hz: '这个价格已经很低了。好吧，', py: 'Zhè ge jià gé yǐ jīng hěn dī le. Hǎo ba,', de: 'Der Preis ist schon sehr niedrig. Na gut:' },
      { hz: '看在合作的份上，', py: 'Kàn zài hé zuò de fèn shang,', de: 'Der Zusammenarbeit zuliebe:' },
      { hz: '好吧，给您一个好价格：', py: 'Hǎo ba, gěi nín yí ge hǎo jià gé:', de: 'Na gut, ich mache Ihnen einen guten Preis:' },
    ],
    volume: { hz: '一万个？没问题！打九折：', py: 'Yí wàn ge? Méi wèn tí! Dǎ jiǔ zhé:', de: '10.000 Stück? Kein Problem! 10 % Rabatt:' },
    quality: { hz: '我们保证质量，您可以先看样品。', py: 'Wǒ men bǎo zhèng zhì liàng, nín kě yǐ xiān kàn yàng pǐn.', de: 'Wir garantieren die Qualität – Sie können erst Muster ansehen.' },
    rude: { hz: '小德……这里不是菜市场。', py: 'Xiǎo Dé…… zhè lǐ bú shì cài shì chǎng.', de: 'Xiǎo Dé … das hier ist kein Gemüsemarkt.' },
    bluffOk: { hz: '别着急！我再便宜一点：', py: 'Bié zháo jí! Wǒ zài pián yi yì diǎn:', de: 'Nicht so eilig! Ich gehe noch etwas runter:' },
    bluffFail: { hz: '好，那您考虑考虑吧。', py: 'Hǎo, nà nín kǎo lǜ kǎo lǜ ba.', de: 'Gut, dann überlegen Sie mal in Ruhe.' },
    floor: { hz: '这是最低价了，不能再便宜了：', py: 'Zhè shì zuì dī jià le, bù néng zài pián yi le:', de: 'Das ist der Tiefstpreis, billiger geht’s nicht:' },
    collapse: { hz: '我们……再研究研究吧。', py: 'Wǒ men…… zài yán jiū yán jiū ba.', de: 'Wir … prüfen das nochmal. (= höfliches NEIN – der Deal ist geplatzt!)' },
    accept: { hz: '好！合作愉快！', py: 'Hǎo! Hé zuò yú kuài!', de: 'Sehr gut! Auf gute Zusammenarbeit!' },
  },
  actions: [
    { kind: 'push', hz: '价格有点高，能不能便宜一点？', py: 'Jià gé yǒu diǎn gāo, néng bu néng pián yi yì diǎn?', de: 'Der Preis ist etwas hoch – geht es günstiger?' },
    { kind: 'volume', hz: '如果我们订一万个，可以打九折吗？', py: 'Rú guǒ wǒ men dìng yí wàn ge, kě yǐ dǎ jiǔ zhé ma?', de: 'Wenn wir 10.000 Stück bestellen – geht 10 % Rabatt?' },
    { kind: 'quality', hz: '质量怎么保证？', py: 'Zhì liàng zěn me bǎo zhèng?', de: 'Wie garantieren Sie die Qualität?' },
    { kind: 'rude', hz: '太贵了！', py: 'Tài guì le!', de: 'Viel zu teuer! (Markt-Stil)' },
    { kind: 'bluff', hz: '我们需要考虑一下。', py: 'Wǒ men xū yào kǎo lǜ yí xià.', de: 'Wir müssen es uns überlegen. (Bluff)' },
    { kind: 'accept', hz: '好的，我们签合同吧！', py: 'Hǎo de, wǒ men qiān hé tong ba!', de: 'Gut, unterschreiben wir den Vertrag!' },
  ],
};

LESSONS.push(
  {
    id: 'c7l1', chapter: 7, title: 'Der erste Arbeitstag', emoji: '🏢', place: '龙腾科技 · Büro in Pudong',
    words: ['办公室', '上班', '下班', '电脑', '部门', '介绍', '自己', '新'],
    intro: [
      { who: 'narr', de: 'Shanghai. 25 Millionen Menschen, Wolkenkratzer, die in den Nebel ragen, und Magnetschwebebahnen mit 430 km/h. Vor drei Monaten konntest du kein einziges Wort Chinesisch. Heute ist dein erster Arbeitstag.' },
      { who: 'narr', de: '38. Stock, Lujiazui. Glas, Pflanzen, ein Kaffeeautomat, der auf WeChat-Zahlung wartet. Am Empfang hängt ein Banner: 欢迎新同事！' },
      { who: 'lin', hz: '小德，欢迎！我是林经理，技术部的。', py: 'Xiǎo Dé, huān yíng! Wǒ shì Lín jīng lǐ, jì shù bù de.', de: 'Xiǎo Dé, willkommen! Ich bin Managerin Lin aus der Technik-Abteilung.' },
      { who: 'lin', hz: '你先给大家介绍一下自己吧。', py: 'Nǐ xiān gěi dà jiā jiè shào yí xià zì jǐ ba.', de: 'Stell dich doch erst mal allen kurz vor.' },
      { who: 'narr', de: 'Zwölf Kollegen drehen sich auf ihren Bürostühlen zu dir um. Die Selbstvorstellung (自我介绍) ist in China ein Ritual: Name, Herkunft, Aufgabe, und zum Schluss eine bescheidene Bitte um Unterstützung.' },
    ],
    extra: [
      { prompt: `${BADGE}<p>🔍 In welcher Abteilung arbeitest du?</p>`, opts: ['Technik (技术部)', 'Vertrieb (销售部)', 'Personal', 'Kantine'], explain: '技术部 = Technik-Abteilung (部 wie in 部门). 实习生 = Praktikant. 工号 = Mitarbeiternummer – natürlich mit vielen Achten.' },
      { prompt: '<div class="big-emoji">👃</div><p>Ein Chinese zeigt auf seine <b>Nase</b>. Was meint er?</p>', opts: ['„ich“ / „mich“', '„riecht komisch“', '„geheim“', '„du“'], explain: 'In China zeigt man für „ich“ auf die Nase – passend dazu war 自 (selbst) ursprünglich ein Bild der Nase!' },
      { prompt: '<p>Was heißt <b class="hz-inline">我九点上班，六点下班</b>?</p>', opts: ['Ich arbeite von 9 bis 18 Uhr.', 'Ich fahre um 9 hoch und um 6 runter.', 'Ich habe 9 Kollegen und 6 Chefs.', 'Ich arbeite 9 Tage, 6 frei.'], explain: '上班 = Arbeit anfangen, 下班 = Feierabend. In Shanghai-Tech-Firmen gibt es übrigens den Spruch „996“: 9 bis 21 Uhr, 6 Tage die Woche …' },
    ],
    dialogs: [
      { who: 'lin', hz: '你介绍一下自己吧。', py: 'Nǐ jiè shào yí xià zì jǐ ba.', de: 'Stell dich doch kurz vor.',
        opts: [{ hz: '大家好，我叫小德，是德国人，以后请多关照！', py: 'Dà jiā hǎo, wǒ jiào Xiǎo Dé, shì Dé guó rén, yǐ hòu qǐng duō guān zhào!', de: 'Hallo zusammen, ich bin Xiǎo Dé aus Deutschland – ich freue mich auf die Zusammenarbeit!' }, { hz: '我是电脑。', py: 'Wǒ shì diàn nǎo.', de: 'Ich bin ein Computer.' }, { hz: '我下班了。', py: 'Wǒ xià bān le.', de: 'Ich hab Feierabend.' }] },
      { who: 'hao', hz: '你在哪个部门？', py: 'Nǐ zài nǎ ge bù mén?', de: 'In welcher Abteilung bist du?',
        opts: [{ hz: '我在技术部，跟你一样！', py: 'Wǒ zài jì shù bù, gēn nǐ yí yàng!', de: 'In der Technik – genau wie du!' }, { hz: '我在电脑。', py: 'Wǒ zài diàn nǎo.', de: 'Ich bin im Computer.' }, { hz: '我是新的门。', py: 'Wǒ shì xīn de mén.', de: 'Ich bin die neue Tür.' }] },
    ],
    listening: [
      { lines: [{ who: 'hao', hz: '我是王浩，在这个公司工作三年了。我们九点上班，可是常常八点才下班。', py: 'Wǒ shì Wáng Hào, zài zhè ge gōng sī gōng zuò sān nián le. Wǒ men jiǔ diǎn shàng bān, kě shì cháng cháng bā diǎn cái xià bān.', de: 'Ich bin Wang Hao und arbeite seit drei Jahren hier. Wir fangen um 9 an, aber machen oft erst um 8 Uhr abends Feierabend.' }],
        q: 'Wie lange arbeitet Wang Hao schon hier?', opts: ['3 Jahre', '9 Jahre', '8 Monate', '3 Monate'] },
    ],
    sentences: [
      { hz: '我来介绍一下自己', py: 'Wǒ lái jiè shào yí xià zì jǐ', de: 'Ich stelle mich kurz vor.', tiles: ['我', '来', '介绍', '一下', '自己'] },
      { hz: '我是新同事', py: 'Wǒ shì xīn tóng shì', de: 'Ich bin der neue Kollege.', tiles: ['我', '是', '新', '同事'] },
      { hz: '你几点下班？', py: 'Nǐ jǐ diǎn xià bān?', de: 'Wann hast du Feierabend?', tiles: ['你', '几', '点', '下班'] },
    ],
    write: ['新', '自'],
    speak: [{ hz: '我来介绍一下自己。', py: 'Wǒ lái jiè shào yí xià zì jǐ.', de: 'Ich stelle mich kurz vor.' }, { hz: '以后请多关照！', py: 'Yǐ hòu qǐng duō guān zhào!', de: 'Ich freue mich auf die Zusammenarbeit!' }, '办公室', '电脑'],
    outro: [
      { who: 'narr', de: 'Applaus. Wang Hao, der Kollege am Nachbartisch, schiebt dir eine Tüte Shanghaier Süßigkeiten rüber. Dann piept dein Handy. Und piept. Und piept. Du wurdest in die WeChat-Arbeitsgruppe aufgenommen.' },
      { who: 'hao', hz: '欢迎来到上海！侬好！', py: 'Huān yíng lái dào Shàng hǎi! Nóng hǎo!', de: 'Willkommen in Shanghai! „Nong hao!“ (Shanghaier Dialekt für „Hallo“)' },
    ],
  },
  {
    id: 'c7l2', chapter: 7, title: 'WeChat & E-Mails', emoji: '📧', place: '工位 · Dein Schreibtisch',
    words: ['邮件', '发', '回复', '群', '消息', '收到', '附件', '尽快'],
    intro: [
      { who: 'narr', de: '47 ungelesene Nachrichten. In chinesischen Firmen läuft fast alles über WeChat-Gruppen: Aufgaben, Dateien, Feiertagsgrüße, Mittagsessen-Abstimmungen und Katzenvideos. Gleichzeitig.' },
      { who: 'hao', hz: '记住：老板发消息，你要马上回“收到”！', py: 'Jì zhù: lǎo bǎn fā xiāo xi, nǐ yào mǎ shàng huí “shōu dào”!', de: 'Merk dir: Wenn der Chef schreibt, antwortest du SOFORT „收到“!' },
      { who: 'narr', de: 'Wang Hao zeigt dir die wichtigste Regel des chinesischen Büros: Auf jede Anweisung folgt 收到 – „erhalten“. Kein Daumen-Emoji. Kein „ok“. 收到！' },
    ],
    chat: CHAT_WORK,
    extra: [
      { prompt: `${MAIL}<p>🔍 Worum geht es in der Mail?</p>`, opts: ['Meeting morgen um 10 Uhr', 'Mittagessen um 12', 'eine Gehaltserhöhung', 'Urlaub'], explain: '主题 = Betreff: 明天上午十点开会 – morgen Vormittag 10 Uhr Meeting.' },
      { prompt: `${MAIL}<p>🔍 Was sollst du tun?</p>`, opts: ['den Anhang lesen und schnell antworten', 'den Computer reparieren', 'Kaffee holen', 'nichts'], explain: '请看附件 = Siehe Anhang. 请尽快回复 = Bitte so schnell wie möglich antworten.' },
      { prompt: '<div class="big-emoji">🐑👑</div><p><b class="hz-inline">群</b> = 君 (Herrscher) + 羊 (Schaf). Warum passt das für „Gruppe“?</p>', opts: ['ein Hirte mit seiner Herde', 'Schafe sind Könige', 'Gruppen essen Lamm', 'Zufall'], explain: 'Ein Anführer mit seiner Schafherde = Gruppe. Im WeChat-Arbeitsgruppe ist der Chef der Hirte. 😄' },
    ],
    dialogs: [
      { who: 'lin', hz: '你收到我的邮件了吗？', py: 'Nǐ shōu dào wǒ de yóu jiàn le ma?', de: 'Hast du meine Mail bekommen?',
        opts: [{ hz: '收到了，我马上回复您。', py: 'Shōu dào le, wǒ mǎ shàng huí fù nín.', de: 'Ja, ich antworte Ihnen sofort.' }, { hz: '我不发邮件。', py: 'Wǒ bù fā yóu jiàn.', de: 'Ich schicke keine Mails.' }, { hz: '邮件很好吃。', py: 'Yóu jiàn hěn hǎo chī.', de: 'Die Mail ist lecker.' }] },
    ],
    listening: [
      { lines: [{ who: 'lin', hz: '小德，请把计划发到群里，附件也发一下。下午三点以前。', py: 'Xiǎo Dé, qǐng bǎ jì huà fā dào qún lǐ, fù jiàn yě fā yí xià. Xià wǔ sān diǎn yǐ qián.', de: 'Xiǎo Dé, schick bitte den Plan in die Gruppe, den Anhang auch. Vor 15 Uhr.' }],
        q: 'Bis wann sollst du den Plan schicken?', opts: ['vor 15 Uhr', 'morgen früh', 'vor 13 Uhr', 'heute Abend'] },
    ],
    sentences: [
      { hz: '我已经发邮件了', py: 'Wǒ yǐ jīng fā yóu jiàn le', de: 'Ich habe die Mail schon geschickt.', tiles: ['我', '已经', '发', '邮件', '了'] },
      { hz: '请尽快回复', py: 'Qǐng jǐn kuài huí fù', de: 'Bitte antworten Sie so schnell wie möglich.', tiles: ['请', '尽快', '回复'] },
      { hz: '请看附件', py: 'Qǐng kàn fù jiàn', de: 'Bitte sehen Sie den Anhang.', tiles: ['请', '看', '附件'] },
    ],
    write: ['发', '收'],
    speak: ['收到', { hz: '我马上回复。', py: 'Wǒ mǎ shàng huí fù.', de: 'Ich antworte sofort.' }, { hz: '请看附件。', py: 'Qǐng kàn fù jiàn.', de: 'Siehe Anhang.' }, '邮件'],
    outro: [
      { who: 'narr', de: 'Bis zum Abend hast du 23-mal „收到！“ geschrieben. Wang Hao nickt anerkennend: „Du bist jetzt ein echter 打工人 – ein echter Büro-Arbeiter.“' },
      { who: 'lin', hz: '明天的会很重要。好好准备！', py: 'Míng tiān de huì hěn zhòng yào. Hǎo hǎo zhǔn bèi!', de: 'Das Meeting morgen ist sehr wichtig. Bereite dich gut vor!' },
    ],
  },
  {
    id: 'c7l3', chapter: 7, title: 'Das Meeting', emoji: '🗓️', place: '会议室 · Besprechungsraum',
    words: ['开会', '会议', '问题', '意见', '同意', '讨论', '计划', '准备'],
    intro: [
      { who: 'narr', de: 'Besprechungsraum „Huangpu“. Ein langer Tisch, Teebecher mit Deckel, ein Beamer. Herr Chen sitzt am Kopfende. Alle anderen ordnen sich nach Rang – du ganz unten, neben der Tür.' },
      { who: 'chen', hz: '我们开会吧。今天讨论新产品的计划。', py: 'Wǒ men kāi huì ba. Jīn tiān tǎo lùn xīn chǎn pǐn de jì huà.', de: 'Fangen wir an. Heute besprechen wir den Plan für das neue Produkt.' },
      { who: 'narr', de: 'Wichtig: In chinesischen Meetings widerspricht man dem Chef nicht offen. Kritik wird verpackt: „Vielleicht könnte man noch überlegen …“. Und ein „Nein“ klingt oft wie ein „Ja, aber …“.' },
    ],
    extra: [
      { prompt: '<p>Ein Partner sagt: <b class="hz-inline">这个可能有点困难，我们再研究研究</b> („Das könnte etwas schwierig werden, wir prüfen es nochmal“). Was meint er wirklich?</p>', opts: ['höchstwahrscheinlich NEIN', 'begeistertes JA', 'er braucht 5 Minuten', 'er hat die Frage nicht verstanden'], explain: 'Das indirekte Nein! 有点困难 („etwas schwierig“) + 研究研究 („nochmal prüfen“) = sehr höfliche Absage. Direkt „不行“ zu sagen wäre ein Gesichtsverlust.' },
      { prompt: '<p>Was heißt <b class="hz-inline">有问题吗？</b> am Ende einer Präsentation?</p>', opts: ['Gibt es Fragen?', 'Gibt es ein Problem?', 'Beides möglich – hier: Fragen', 'Wo ist das Problem?'], explain: '问题 = Frage UND Problem. Im Meeting-Kontext: „Gibt es Fragen?“' },
      { prompt: '<p>Du bist anderer Meinung als dein Chef. Was ist am chinesischsten?</p>', opts: ['我同意，但是也许我们可以再考虑一下……', '不对！你错了！', '我不同意。', 'schweigen und später kündigen'], hz: true, explain: 'Erst zustimmen, dann vorsichtig ergänzen: „Ich stimme zu, aber vielleicht könnten wir noch überlegen …“ So wahrt jeder sein Gesicht (面子).' },
    ],
    dialogs: [
      { who: 'chen', hz: '小德，你有什么意见？', py: 'Xiǎo Dé, nǐ yǒu shén me yì jiàn?', de: 'Xiǎo Dé, was ist deine Meinung?',
        opts: [{ hz: '我觉得这个计划很好，但是价格也许可以再讨论。', py: 'Wǒ jué de zhè ge jì huà hěn hǎo, dàn shì jià gé yě xǔ kě yǐ zài tǎo lùn.', de: 'Ich finde den Plan sehr gut, aber über den Preis könnte man vielleicht noch sprechen.' }, { hz: '你的计划不好。', py: 'Nǐ de jì huà bù hǎo.', de: 'Dein Plan ist schlecht.' }, { hz: '我没有意见，我饿了。', py: 'Wǒ méi yǒu yì jiàn, wǒ è le.', de: 'Keine Meinung, ich hab Hunger.' }] },
      { who: 'chen', hz: '大家同意吗？', py: 'Dà jiā tóng yì ma?', de: 'Sind alle einverstanden?',
        opts: [{ hz: '同意！没问题。', py: 'Tóng yì! Méi wèn tí.', de: 'Einverstanden! Kein Problem.' }, { hz: '我同意你的电脑。', py: 'Wǒ tóng yì nǐ de diàn nǎo.', de: 'Ich stimme deinem Computer zu.' }, { hz: '我准备下班。', py: 'Wǒ zhǔn bèi xià bān.', de: 'Ich bereite meinen Feierabend vor.' }] },
    ],
    listening: [
      { lines: [{ who: 'chen', hz: '新产品下个月准备好，十二月去德国市场。小德，你帮我们准备德国的客户资料。', py: 'Xīn chǎn pǐn xià ge yuè zhǔn bèi hǎo, shí èr yuè qù Dé guó shì chǎng. Xiǎo Dé, nǐ bāng wǒ men zhǔn bèi Dé guó de kè hù zī liào.', de: 'Das neue Produkt ist nächsten Monat fertig, im Dezember geht es auf den deutschen Markt. Xiǎo Dé, du bereitest die Unterlagen zu deutschen Kunden vor.' }],
        q: 'Wann geht das Produkt nach Deutschland?', opts: ['im Dezember', 'nächste Woche', 'im Oktober', 'nächstes Jahr'] },
    ],
    sentences: [
      { hz: '我们开会讨论计划', py: 'Wǒ men kāi huì tǎo lùn jì huà', de: 'Wir besprechen den Plan im Meeting.', tiles: ['我们', '开会', '讨论', '计划'] },
      { hz: '我同意你的意见', py: 'Wǒ tóng yì nǐ de yì jiàn', de: 'Ich stimme deiner Meinung zu.', tiles: ['我', '同意', '你', '的', '意见'] },
      { hz: '有问题吗？', py: 'Yǒu wèn tí ma?', de: 'Gibt es Fragen?', tiles: ['有', '问题', '吗'] },
    ],
    write: ['问', '意'],
    speak: [{ hz: '我同意。', py: 'Wǒ tóng yì.', de: 'Einverstanden.' }, { hz: '有问题吗？', py: 'Yǒu wèn tí ma?', de: 'Gibt es Fragen?' }, { hz: '我准备好了！', py: 'Wǒ zhǔn bèi hǎo le!', de: 'Ich bin bereit!' }, '会议'],
    outro: [
      { who: 'chen', hz: '小德的意见很好。下个星期，你来做报告。', py: 'Xiǎo Dé de yì jiàn hěn hǎo. Xià ge xīng qī, nǐ lái zuò bào gào.', de: 'Xiǎo Dés Einwand ist gut. Nächste Woche hältst DU die Präsentation.' },
      { who: 'narr', de: 'Wang Hao verschluckt sich an seinem Tee. Ein Praktikant, der in der zweiten Woche präsentiert? Das gab es noch nie.' },
    ],
  },
  {
    id: 'c7l4', chapter: 7, title: 'Die Präsentation', emoji: '📊', place: '大会议室 · Großer Konferenzsaal',
    words: ['百分之', '增加', '减少', '销售', '市场', '客户', '产品', '亿'],
    intro: [
      { who: 'narr', de: 'Eine Woche später. Du hast Folien gebaut, Zahlen gelernt und nachts mit Wang Hao geübt. Vor dir: 40 Leute, darunter der Vorstand. Das Thema: der Umsatzbericht.' },
      { who: 'hao', hz: '记住：百分之二十，不是二十百分！', py: 'Jì zhù: bǎi fēn zhī èr shí, bú shì èr shí bǎi fēn!', de: 'Denk dran: 百分之二十, nicht „zwanzig Prozent“ in deutscher Reihenfolge!' },
      { who: 'narr', de: 'Prozente gehen im Chinesischen andersherum: erst das Ganze (百分 – hundert Teile), dann 之 (davon), dann die Zahl. 百分之二十 = „von hundert Teilen zwanzig“ = 20 %.' },
      { who: 'narr', de: 'Und große Zahlen zählt man in 万 (10.000) und 亿 (100 Millionen). Eine Million = 一百万 („hundert Zehntausend“). Tief durchatmen.' },
    ],
    extra: [
      { prompt: `${SLIDE}<p>🔍 Um wie viel ist der Umsatz gestiegen?</p>`, opts: ['35 %', '8 %', '3,5 %', '135 %'], explain: '销售增加了百分之三十五 = Der Umsatz ist um 35 % gestiegen.' },
      { prompt: `${SLIDE}<p>🔍 Was ist <b>gesunken</b>?</p>`, opts: ['die Kosten (成本), um 8 %', 'der Umsatz', 'die Kundenzahl', 'der deutsche Markt'], explain: '减少 = gesunken. 成本 = Kosten. 百分之八 = 8 %.' },
      { prompt: `${SLIDE}<p>🔍 Wie viele neue Kunden gibt es?</p>`, opts: ['1.200', '120', '12.000', '1.002'], explain: '一千二百 = 1.200 (一千 + 二百). 客户 = Kunden.' },
      { prompt: '<p>Wie viele Menschen leben in China? <b class="hz-inline">十四亿</b></p>', opts: ['1,4 Milliarden', '14 Millionen', '140 Millionen', '14 Milliarden'], explain: '亿 = 100 Millionen. 十四亿 = 14 × 100 Mio. = 1,4 Milliarden.' },
      { prompt: '<p>Wie sagt man <b>50 %</b>?</p>', opts: ['百分之五十', '五十百分', '百分五十之', '五十之百分'], hz: true, explain: '百分之 + Zahl. 百分之五十 = 50 % (oder einfach 一半 = die Hälfte).' },
    ],
    dialogs: [
      { who: 'chen', hz: '德国市场怎么样？', py: 'Dé guó shì chǎng zěn me yàng?', de: 'Wie sieht es mit dem deutschen Markt aus?',
        opts: [{ hz: '德国的客户增加了百分之四十！', py: 'Dé guó de kè hù zēng jiā le bǎi fēn zhī sì shí!', de: 'Die deutschen Kunden sind um 40 % gestiegen!' }, { hz: '德国很冷。', py: 'Dé guó hěn lěng.', de: 'Deutschland ist sehr kalt.' }, { hz: '四十百分！', py: 'Sì shí bǎi fēn!', de: '(falsche Reihenfolge)' }] },
    ],
    listening: [
      { lines: [{ who: 'chen', hz: '今年我们的销售额是三亿五千万，比去年增加了百分之十五。', py: 'Jīn nián wǒ men de xiāo shòu é shì sān yì wǔ qiān wàn, bǐ qù nián zēng jiā le bǎi fēn zhī shí wǔ.', de: 'Dieses Jahr liegt unser Umsatz bei 350 Millionen – 15 % mehr als letztes Jahr.' }],
        q: 'Um wie viel ist der Umsatz gestiegen?', opts: ['15 %', '35 %', '50 %', '5 %'] },
    ],
    sentences: [
      { hz: '销售增加了百分之二十', py: 'Xiāo shòu zēng jiā le bǎi fēn zhī èr shí', de: 'Der Umsatz ist um 20 % gestiegen.', tiles: ['销售', '增加', '了', '百分之', '二十'] },
      { hz: '我们的产品很有名', py: 'Wǒ men de chǎn pǐn hěn yǒu míng', de: 'Unsere Produkte sind sehr bekannt.', tiles: ['我们', '的', '产品', '很', '有名'] },
      { hz: '新客户减少了', py: 'Xīn kè hù jiǎn shǎo le', de: 'Die Neukunden sind zurückgegangen.', tiles: ['新', '客户', '减少', '了'] },
    ],
    write: ['分', '市'],
    speak: [{ hz: '销售增加了百分之三十五。', py: 'Xiāo shòu zēng jiā le bǎi fēn zhī sān shí wǔ.', de: 'Der Umsatz stieg um 35 %.' }, '客户', '产品', { hz: '十四亿', py: 'shí sì yì', de: '1,4 Milliarden' }],
    outro: [
      { who: 'narr', de: 'Schweigen. Dann klatscht Herr Chen. Dann alle. Ein Vorstand fragt etwas, das du nicht verstehst – du antwortest mit 这个问题很好，我会后发邮件给您 („Gute Frage, ich schicke Ihnen nach dem Meeting eine Mail“). Perfekter Rettungsanker.' },
      { who: 'chen', hz: '很好！明天你跟我去见孙总，谈合同。', py: 'Hěn hǎo! Míng tiān nǐ gēn wǒ qù jiàn Sūn zǒng, tán hé tong.', de: 'Sehr gut! Morgen kommst du mit zu Herrn Sun – Vertragsverhandlung.' },
    ],
  },
  {
    id: 'c7l5', chapter: 7, title: 'Die Verhandlung', emoji: '🤝', place: '孙总的公司 · Beim Zulieferer',
    words: ['价格', '质量', '合同', '打折', '考虑', '条件', '保证', '双赢'],
    intro: [
      { who: 'narr', de: 'Herr Sun, Chef eines Sensor-Herstellers aus Suzhou. 60 Jahre, freundlich, Jade-Ring, legendär harter Verhandler. Er schenkt euch Tee nach, bevor ihr überhaupt sitzt.' },
      { who: 'chen', hz: '小德，今天你来谈价格。', py: 'Xiǎo Dé, jīn tiān nǐ lái tán jià gé.', de: 'Xiǎo Dé, heute verhandelst DU den Preis.' },
      { who: 'narr', de: 'Erinnerst du dich an Tante Liu auf dem Markt? „太贵了！“, dramatisch weggehen, Preis halbiert? VERGISS ALLES. Im Business zählt die Beziehung (关系) mehr als ein paar Yuan. Wer laut wird, verliert Gesicht – und den Deal.' },
    ],
    negotiate: NEGO,
    extra: [
      { prompt: `${SALE}<p>🔍 Auf der Nanjing Road steht „全场八折“. Wie viel zahlst du?</p>`, opts: ['80 % (= 20 % Rabatt)', '8 % des Preises', '20 % des Preises', 'die Hälfte'], explain: '八折 = 80 % des Preises zahlen. Chinesische Rabatte nennen, was du ZAHLST, nicht was du sparst. 全场 = auf alles.' },
      { prompt: '<p><b class="hz-inline">打九折</b> heißt …</p>', opts: ['10 % Rabatt', '90 % Rabatt', '9 % Rabatt', 'neunmal billiger'], explain: '九折 = du zahlst 90 % → 10 % Rabatt.' },
      { prompt: '<p>Ein Partner sagt nach deinem Angebot: <b class="hz-inline">我们考虑一下</b>. Was bedeutet das oft?</p>', opts: ['eher ein höfliches Nein', 'sicheres Ja', 'er will mehr Tee', 'er unterschreibt gleich'], explain: '考虑一下 („überlegen wir mal“) ist oft eine höfliche Absage. Nachhaken – freundlich – ist erlaubt!' },
    ],
    dialogs: [
      { who: 'sun', hz: '您对我们的条件有什么意见？', py: 'Nín duì wǒ men de tiáo jiàn yǒu shén me yì jiàn?', de: 'Was halten Sie von unseren Bedingungen?',
        opts: [{ hz: '条件很好，但是价格有点高。', py: 'Tiáo jiàn hěn hǎo, dàn shì jià gé yǒu diǎn gāo.', de: 'Die Bedingungen sind gut, aber der Preis ist etwas hoch.' }, { hz: '太贵了！再见！', py: 'Tài guì le! Zài jiàn!', de: 'Viel zu teuer! Tschüss!' }, { hz: '我不同意你。', py: 'Wǒ bù tóng yì nǐ.', de: 'Ich stimme dir nicht zu.' }] },
    ],
    listening: [
      { lines: [{ who: 'sun', hz: '如果您订一万个，我们可以打九五折，三十天以内付款。', py: 'Rú guǒ nín dìng yí wàn ge, wǒ men kě yǐ dǎ jiǔ wǔ zhé, sān shí tiān yǐ nèi fù kuǎn.', de: 'Wenn Sie 10.000 Stück bestellen, geben wir 5 % Rabatt, Zahlung innerhalb von 30 Tagen.' }],
        q: 'Wie viel Rabatt bietet Herr Sun?', opts: ['5 %', '95 %', '10 %', '30 %'] },
    ],
    sentences: [
      { hz: '价格有点高', py: 'Jià gé yǒu diǎn gāo', de: 'Der Preis ist etwas hoch.', tiles: ['价格', '有点', '高'] },
      { hz: '我们签合同吧', py: 'Wǒ men qiān hé tong ba', de: 'Lass uns den Vertrag unterschreiben.', tiles: ['我们', '签', '合同', '吧'] },
      { hz: '我们保证质量', py: 'Wǒ men bǎo zhèng zhì liàng', de: 'Wir garantieren die Qualität.', tiles: ['我们', '保证', '质量'] },
    ],
    write: ['价', '同'],
    speak: [{ hz: '价格有点高。', py: 'Jià gé yǒu diǎn gāo.', de: 'Der Preis ist etwas hoch.' }, { hz: '可以打九折吗？', py: 'Kě yǐ dǎ jiǔ zhé ma?', de: 'Gehen 10 % Rabatt?' }, '双赢', '合同'],
    outro: [
      { who: 'sun', hz: '小德，你很会谈判。我们是双赢！', py: 'Xiǎo Dé, nǐ hěn huì tán pàn. Wǒ men shì shuāng yíng!', de: 'Xiǎo Dé, du verhandelst gut. Das ist ein Win-win für uns beide!' },
      { who: 'narr', de: 'Am Abend schickt Herr Sun eine Kiste Biluochun-Tee ins Büro. Herr Chen ruft dich in sein Büro und schließt die Tür. „Nächste Woche ist die große Vertragsunterzeichnung. Mit dem Vorstand. Und … ich habe noch etwas mit dir zu besprechen.“' },
    ],
  },
  {
    id: 'c7l6', chapter: 7, title: 'Nachts am Bund', emoji: '🌃', place: '外滩 · The Bund',
    words: ['将来', '希望', '梦想', '继续', '努力', '机会', '成功', '回来'],
    intro: [
      { who: 'narr', de: 'Der Bund bei Nacht. Auf der anderen Seite des Huangpu-Flusses leuchtet die Skyline von Pudong: der Perlenturm, der „Flaschenöffner“, der Shanghai Tower. Vor 30 Jahren standen dort nur Reisfelder.' },
      { who: 'chen', hz: '小德，我们公司希望你留下来工作。你考虑一下。', py: 'Xiǎo Dé, wǒ men gōng sī xī wàng nǐ liú xià lai gōng zuò. Nǐ kǎo lǜ yí xià.', de: 'Xiǎo Dé, unsere Firma hofft, dass du bleibst und für uns arbeitest. Denk darüber nach.' },
      { who: 'narr', de: 'Ein Jobangebot. In Shanghai. Und dieses Mal ist 考虑一下 kein höfliches Nein – sondern eine echte Chance (机会). Dein Handy vibriert: ein Videoanruf. Von ALLEN.' },
      { who: 'oma', hz: '小德！你好吗？什么时候回来吃饭？', py: 'Xiǎo Dé! Nǐ hǎo ma? Shén me shí hou huí lai chī fàn?', de: 'Xiǎo Dé! Wie geht’s dir? Wann kommst du zurück zum Essen?' },
    ],
    extra: [
      { prompt: '<p>Was ist das Gegenteil von <b class="hz-inline">成功</b> (Erfolg)? Tipp: 失 = verlieren.</p>', opts: ['失败', '努力', '机会', '继续'], hz: true, explain: '失败 shībài = Misserfolg. Sprichwort: 失败是成功之母 – „Misserfolg ist die Mutter des Erfolgs“.' },
      { prompt: '<p>Was wünscht man jemandem mit <b class="hz-inline">祝你成功！</b>?</p>', opts: ['Viel Erfolg!', 'Gute Besserung!', 'Guten Appetit!', 'Gute Reise!'], explain: '祝 = wünschen. 祝你成功 = Viel Erfolg! 祝你生日快乐 = Alles Gute zum Geburtstag. 一路平安 = Gute Reise (kennst du von Kapitän Huang!).' },
    ],
    dialogs: [
      { who: 'long', hz: '小德哥哥，你的梦想是什么？', py: 'Xiǎo Dé gē ge, nǐ de mèng xiǎng shì shén me?', de: 'Großer Bruder Xiǎo Dé, was ist dein Traum?',
        opts: [{ hz: '我的梦想是在中国工作，也常常回石头村！', py: 'Wǒ de mèng xiǎng shì zài Zhōng guó gōng zuò, yě cháng cháng huí Shí tou cūn!', de: 'Mein Traum ist, in China zu arbeiten – und oft ins Steindorf zurückzukommen!' }, { hz: '我的梦想是马。', py: 'Wǒ de mèng xiǎng shì mǎ.', de: 'Mein Traum ist ein Pferd.' }, { hz: '我没有机会。', py: 'Wǒ méi yǒu jī huì.', de: 'Ich habe keine Chance.' }] },
      { who: 'kong', hz: '学习中文，要继续努力。', py: 'Xué xí Zhōng wén, yào jì xù nǔ lì.', de: 'Beim Chinesischlernen musst du weiter fleißig sein.',
        opts: [{ hz: '谢谢老师！我一定继续努力！', py: 'Xiè xie lǎo shī! Wǒ yí dìng jì xù nǔ lì!', de: 'Danke, Meister! Ich bleibe auf jeden Fall dran!' }, { hz: '我不学习了。', py: 'Wǒ bù xué xí le.', de: 'Ich lerne nicht mehr.' }, { hz: '收到！', py: 'Shōu dào!', de: 'Erhalten! (zu bürohaft für den alten Meister 😄)' }] },
    ],
    listening: [
      { lines: [{ who: 'mei', hz: '小德，我考上大学了！明年我去上海读书！', py: 'Xiǎo Dé, wǒ kǎo shàng dà xué le! Míng nián wǒ qù Shàng hǎi dú shū!', de: 'Xiǎo Dé, ich habe die Uni-Aufnahmeprüfung bestanden! Nächstes Jahr studiere ich in Shanghai!' }, { who: 'lan', hz: '我的直播有一百万个粉丝了！都是因为你！', py: 'Wǒ de zhí bō yǒu yì bǎi wàn ge fěn sī le! Dōu shì yīn wèi nǐ!', de: 'Mein Livestream hat eine Million Fans! Alles wegen dir!' }],
        q: 'Was macht Xiǎo Měi nächstes Jahr?', opts: ['Sie studiert in Shanghai', 'Sie heiratet', 'Sie wird Bloggerin', 'Sie zieht nach Deutschland'] },
    ],
    sentences: [
      { hz: '我希望将来在中国工作', py: 'Wǒ xī wàng jiāng lái zài Zhōng guó gōng zuò', de: 'Ich hoffe, künftig in China zu arbeiten.', tiles: ['我', '希望', '将来', '在', '中国', '工作'] },
      { hz: '我会继续努力', py: 'Wǒ huì jì xù nǔ lì', de: 'Ich werde weiter fleißig sein.', tiles: ['我', '会', '继续', '努力'] },
      { hz: '我一定回来', py: 'Wǒ yí dìng huí lai', de: 'Ich komme bestimmt zurück.', tiles: ['我', '一定', '回来'] },
    ],
    write: ['成', '功'],
    speak: [{ hz: '我一定回来！', py: 'Wǒ yí dìng huí lai!', de: 'Ich komme bestimmt zurück!' }, { hz: '祝你成功！', py: 'Zhù nǐ chéng gōng!', de: 'Viel Erfolg!' }, '梦想', '机会'],
    outro: [
      { who: 'narr', de: 'Auf dem Bildschirm drängeln sich alle: Oma Wang, Xiǎo Lóng (mit Dàhóng auf dem Arm), Xiǎo Měi, Tante Liu, Ā Jié, Lánlan (die natürlich live streamt), Xiǎo Yǔ, Meister Kong, Tante Bai (die schon wieder ihre Nichte erwähnt).' },
      { who: 'hahn', hz: '喔喔喔！', py: 'Wō wō wō!', de: 'Kikerikiii!' },
      { who: 'narr', de: 'Morgen ist die Vertragsunterzeichnung. Die letzte Prüfung deiner Reise.' },
    ],
  },
  {
    id: 'c7boss', chapter: 7, title: 'FINALE: Der große Pitch', emoji: '🏆', place: '董事会 · Vorstandsetage', boss: true, final: true,
    words: [],
    arcadeAll: true,
    arcade: { goal: 30, time: 120, title: 'Finale – alles, was du gelernt hast', icon: '⭐', unit: 'Sterne', iconOff: '☆' },
    intro: [
      { who: 'narr', de: '58. Stock. Der Vorstand von Longteng, Herr Sun mit seinem Team, Herr Chen, Managerin Lin, Wang Hao. Der Vertrag liegt auf dem Tisch, daneben der rote Firmenstempel.' },
      { who: 'chen', hz: '今天，小德给我们做最后的介绍。', py: 'Jīn tiān, Xiǎo Dé gěi wǒ men zuò zuì hòu de jiè shào.', de: 'Heute macht Xiǎo Dé die abschließende Präsentation für uns.' },
      { who: 'narr', de: 'DAS FINALE. Teil 1: Fragen aus der GANZEN Reise – vom Dorf bis Shanghai. ⏱️ 120 Sekunden, ⭐ 30 Sterne. Teil 2: Unterschreibe den Vertrag mit Zeichen – aus dem Gedächtnis. Teil 3: Dein Pitch.' },
    ],
    mid: [
      { who: 'sun', hz: '很好！现在，请签字。', py: 'Hěn hǎo! Xiàn zài, qǐng qiān zì.', de: 'Sehr gut! Jetzt bitte unterschreiben.' },
      { who: 'narr', de: 'Du nimmst den Pinsel von Meister Kong aus der Tasche. Schreib 合同 („Vertrag“) – und dann deinen Namen: 德.' },
    ],
    bossWrite: ['合', '同', '德'],
    finale: [
      { hz: '各位领导，大家好！', py: 'Gè wèi lǐng dǎo, dà jiā hǎo!', de: 'Sehr geehrte Damen und Herren, hallo zusammen!' },
      { hz: '我叫小德，是龙腾科技的新同事。', py: 'Wǒ jiào Xiǎo Dé, shì Lóng téng kē jì de xīn tóng shì.', de: 'Ich bin Xiǎo Dé, der neue Kollege bei Longteng Tech.' },
      { hz: '今年我们的销售增加了百分之三十五。', py: 'Jīn nián wǒ men de xiāo shòu zēng jiā le bǎi fēn zhī sān shí wǔ.', de: 'Dieses Jahr ist unser Umsatz um 35 % gestiegen.' },
      { hz: '我们的产品质量很好，价格也很合理。', py: 'Wǒ men de chǎn pǐn zhì liàng hěn hǎo, jià gé yě hěn hé lǐ.', de: 'Unsere Produkte haben hohe Qualität und einen fairen Preis.' },
      { hz: '希望我们合作愉快，实现双赢！', py: 'Xī wàng wǒ men hé zuò yú kuài, shí xiàn shuāng yíng!', de: 'Auf eine gute Zusammenarbeit – und ein Win-win!' },
      { hz: '谢谢大家！', py: 'Xiè xie dà jiā!', de: 'Vielen Dank!' },
    ],
    outro: [
      { who: 'narr', de: 'KLONK. Der rote Stempel. Der Vertrag ist unterschrieben. Herr Sun und Herr Chen schütteln sich die Hände, dann deine. Blitzlicht. Wang Hao filmt alles für den Firmen-WeChat.' },
      { who: 'chen', hz: '小德，欢迎你正式加入我们公司！', py: 'Xiǎo Dé, huān yíng nǐ zhèng shì jiā rù wǒ men gōng sī!', de: 'Xiǎo Dé, willkommen als festes Mitglied unserer Firma!' },
      { who: 'narr', de: 'Vor ein paar Monaten bist du in einem Dorf mit 300 Einwohnern aus einem Bus gestiegen und konntest nicht einmal „Hallo“ sagen. Heute hast du auf Chinesisch einen Vertrag verhandelt.' },
      { who: 'oma', hz: '小德，你真棒！回来吃饭！', py: 'Xiǎo Dé, nǐ zhēn bàng! Huí lai chī fàn!', de: 'Xiǎo Dé, du bist großartig! Komm zum Essen nach Hause!' },
      { who: 'kong', hz: '学而时习之。', py: 'Xué ér shí xí zhī.', de: '„Lernen und es regelmäßig üben.“ – Die Reise ist zu Ende. Das Lernen nicht.' },
    ],
    next: 'Du hast die ganze Reise geschafft – vom Steindorf bis nach Shanghai! 🎓',
  },
);
