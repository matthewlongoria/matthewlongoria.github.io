/* The rōmaji card in Kaiwa's Write tab: what it is, how to say it, where it misleads, and a box that types kana. */
window.romajiGuide = (() => { 'use strict';
const U = window.tutor, { el, btn } = U, ja = (tag, cls, t) => { const n = el(tag, cls, t); n.lang = 'ja'; return n; };
const rich = (n, t) => { t.split(/(\*\*.+?\*\*|\{.+?\})/).forEach(s => n.append(s.startsWith('**') ? el('b', '', s.slice(2, -2)) : s.startsWith('{') ? ja('span', '', s.slice(1, -1)) : s)); return n; };
const P = (t, c) => rich(el('p', c), t), H = t => el('h3', '', t);
const hear = (jp, kana) => { const b = btn('', () => U.speak(jp, kana, jp.length < 3 && !/[一-龯]/.test(jp) ? 'letter' : 'phrase', null)); b.classList.add('hearit'); b.append(ja('b', '', jp)); b.setAttribute('aria-label', `Hear ${jp}`); return b; };
const table = (heads, rows) => { const w = el('div', 'scroll'), t = el('table'), r = el('tr'); r.append(...heads.map(x => { const c = el('th', '', x); c.scope = 'col'; return c; })); t.append(r, ...rows.map(cs => { const q = el('tr'); q.append(...cs.map(c => { const d = el('td'); d.append(c instanceof Node ? c : rich(el('span'), c)); return d; })); return q; })); w.append(t); return w; };

/* ---------- typing: rōmaji in, kana out, the way a Japanese keyboard does it ---------- */
const MAP = {}; { const add = (r, k) => { r = r.split(' '); k.split(' ').forEach((c, i) => { MAP[r[i]] = c; }); };
  const V = 'a i u e o'.split(' '), row = (c, k) => add(V.map(v => c + v).join(' '), k); add('a i u e o', 'あ い う え お');
  row('k', 'か き く け こ'); row('g', 'が ぎ ぐ げ ご'); row('s', 'さ し す せ そ'); row('z', 'ざ じ ず ぜ ぞ'); row('t', 'た ち つ て と'); row('d', 'だ ぢ づ で ど'); row('n', 'な に ぬ ね の'); row('h', 'は ひ ふ へ ほ'); row('b', 'ば び ぶ べ ぼ'); row('p', 'ぱ ぴ ぷ ぺ ぽ'); row('m', 'ま み む め も'); row('r', 'ら り る れ ろ');
  add('ya yu yo wa wo shi chi tsu fu ji', 'や ゆ よ わ を し ち つ ふ じ'); add('fa fi fe fo ja ju jo je va vi vu ve vo she che', 'ふぁ ふぃ ふぇ ふぉ じゃ じゅ じょ じぇ ゔぁ ゔぃ ゔ ゔぇ ゔぉ しぇ ちぇ'); add('we wi', 'うぇ うぃ');
  for (const [c, k] of Object.entries({ ky: 'き', gy: 'ぎ', sh: 'し', sy: 'し', ch: 'ち', ty: 'ち', ny: 'に', hy: 'ひ', by: 'び', py: 'ぴ', my: 'み', ry: 'り', zy: 'じ', jy: 'じ' })) for (const [v, y] of [['a', 'ゃ'], ['u', 'ゅ'], ['o', 'ょ']]) MAP[c + v] = k + y; }
function toKana(text) {
  let s = text.toLowerCase().normalize('NFC').replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū|û/g, 'uu').replace(/ē/g, 'ei').replace(/ō|ô/g, 'ou').replace(/[’‘`]/g, "'"), out = '';
  while (s) {
    const m = s.match(/^([bcdfghjkmpqrstvwyz])\1/) || s.match(/^(t)ch/); if (m) { out += 'っ'; s = s.slice(1); continue; }
    if (/^n('|n(?![aiueoy])|(?![aiueoyn'])|n(?=[aiueoy]))/.test(s) && !/^n[aiueoy]/.test(s)) { out += 'ん'; s = s.slice(/^n'/.test(s) ? 2 : /^nn(?![aiueoy])/.test(s) ? 2 : 1); continue; }
    if (/^m[bp]/.test(s)) { out += 'ん'; s = s.slice(1); continue; } // shimbun, the station-sign spelling
    const k = [4, 3, 2, 1].map(n => s.slice(0, n)).find(x => MAP[x]); if (k) { out += MAP[k]; s = s.slice(k.length); continue; }
    out += s[0] === '-' ? 'ー' : s[0] === '.' ? '。' : s[0] === ',' ? '、' : s[0]; s = s.slice(1);
  }
  return out;
}
const toKata = s => s.replace(/[ぁ-ゔ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
function typer() {
  const w = el('div', 'typer'), l = el('label', '', 'Type rōmaji, get kana'), i = el('input'), o = ja('output'), c = el('div', 'chips'), kat = btn('Katakana', () => { k = !k; kat.setAttribute('aria-pressed', k); go(); }), say = btn('Hear it', () => { if (o.textContent) U.speak(o.textContent, '', 'phrase', null); }); let k = false;
  const go = () => { const t = toKana(i.value); o.textContent = k ? toKata(t) : t; say.disabled = !t.trim(); }; i.id = 'romajiType'; l.htmlFor = i.id; i.maxLength = 60; i.autocomplete = 'off'; i.spellcheck = false; i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); i.placeholder = 'toukyou'; i.oninput = go; kat.setAttribute('aria-pressed', false); o.htmlFor = i.id;
  c.append(say, kat, ...['konnichiha', 'gakkou', "kin'en", 'ra-men'].map(t => btn(t, () => { i.value = t; k = t === 'ra-men'; kat.setAttribute('aria-pressed', k); go(); }))); go(); w.append(l, i, o, c); return w;
}

return () => {
  const card = el('div', 'card rguide'), more = (t, ...n) => { const d = el('details'), s = el('summary', '', t); d.append(s, ...n); return d; };
  card.append(el('h2', '', 'What rōmaji is, and isn’t'),
    P('Rōmaji, {ローマ字}, means “Roman letters”: Japanese sounds written in our alphabet. It isn’t a translation, and it isn’t English spelling. {猫} is a cat, {ねこ} is how you say it, and **neko** is that sound in rōmaji.'),
    P('In Japan it’s for station signs, passports and typing. Nobody reads a book in it. So treat it like training wheels: use it to get the sounds right, then let kana take over.'),
    H('Say it like this'), P('Five vowels, and they never change. If you know Spanish, you already have them.'),
    table(['Letter', 'Sounds like', 'Hear it'], [['**a**', 'casa, or “ah”', hear('あ', 'あ')], ['**i**', 'sí, or “ee” in see', hear('い', 'い')], ['**u**', 'tú, with relaxed lips', hear('う', 'う')], ['**e**', 'mesa, or “e” in bed', hear('え', 'え')], ['**o**', 'loco, never “oh-oo”', hear('お', 'お')]]),
    P('Every letter counts. **Sake** is sa-ke, not “sayk” or “sah-kee.” **Karate** is ka-ra-te.'),
    more('Letters that fool English speakers', table(['Letter', 'What to do', 'Hear it'], [['**r**', 'One quick tap, like the r in Spanish pero. Never the English r.', hear('さくら', 'さくら')], ['**f**', 'Blow softly, as if at a candle. Teeth stay off the lip.', hear('ふゆ', 'ふゆ')], ['**ts**', 'The end of “cats,” even at the start of a word.', hear('つき', 'つき')], ['**g**', 'Always hard, as in go.', hear('げんき', 'げんき')], ['**ch, sh, j**', 'As in cheese, sheep and jeep.', hear('しち', 'しち')], ['**n**', 'On its own it’s a whole beat, hummed.', hear('さん', 'さん')]])),
    more('Long, double and the little mark', P('These three change the meaning, so they’re worth a minute.'), table(['Written', 'What it means', 'Hear the pair'], [['**ō, ou, oo**', 'Hold the vowel for two beats. {おじさん} ojisan is an uncle. {おじいさん} ojiisan is a grandfather.', (() => { const s = el('span', 'two2'); s.append(hear('おじさん', 'おじさん'), ' ', hear('おじいさん', 'おじいさん')); return s; })()], ['**kk, tt, pp, ss**', 'Stop for one beat, then go. {来て} kite is “come.” {切手} kitte is a stamp.', (() => { const s = el('span', 'two2'); s.append(hear('来て', 'きて'), ' ', hear('切手', 'きって')); return s; })()], ['**n’**', 'Keep the n apart from the vowel. {記念} kinen is a commemoration. {禁煙} kin’en is no smoking.', (() => { const s = el('span', 'two2'); s.append(hear('記念', 'きねん'), ' ', hear('禁煙', 'きんえん')); return s; })()]]),
      P('Long vowels get written many ways. Tokyo is とうきょう, four beats. You’ll see **Tokyo** on signs, **Tōkyō** in textbooks and on our map, and **Toukyou** in Kaiwa’s chat and phrases, because that copies the kana letter by letter.')),
    more('Three spellings that aren’t what they look like', table(['Kana', 'As a small marker word', 'Example'], [['{は}', 'Written ha, said **wa**', hear('私は', 'わたし は')], ['{へ}', 'Written he, said **e**', hear('東京へ', 'とうきょう へ')], ['{を}', 'Written wo, said **o**', hear('水を', 'みず を')]]), P('That’s why {こんにちは} ends in “wa” but is typed with ha.')),
    more('Why the same word has two spellings', P('Two systems have been around for a long time. **Hepburn** spells what an English speaker would hear. **Kunrei** follows the rows of the kana chart, and schools taught it for decades. In December 2025 Japan’s government switched its official spelling to Hepburn. That’s the one Kaiwa uses.'),
      table(['Kana', 'Hepburn', 'Kunrei'], [['{し}', '**shi**', 'si'], ['{ち}', '**chi**', 'ti'], ['{つ}', '**tsu**', 'tu'], ['{ふ}', '**fu**', 'hu'], ['{じ}', '**ji**', 'zi'], ['{しゃ}', '**sha**', 'sya']]), P('You’ll also meet an older m: {新橋} is Shimbashi on station signs and Shinbashi elsewhere. Both are {しんばし}.')),
    H('Try the keyboard'), P('This is how people in Japan type every day. Double a letter for {っ}, use n’ or nn for {ん}, and a hyphen for the long bar {ー}.'), typer(),
    more('When to let go of it', P('**hashi** can be chopsticks, a bridge or an edge. **kami** can be paper, hair or a god. Rōmaji can’t show the difference, and kanji can: {紙}, {髪}, {神}.'), P('It also keeps your eyes on English. As soon as you know hiragana, switch on Kana in the Speak tab and switch off Rōmaji. Most people need two or three weeks to get there.')));
  return card;
};
})();
