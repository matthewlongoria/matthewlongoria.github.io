/* Kaiwa's place names: the sound-it-out card and the map of Japan, shared by the Map and Kantō tabs. */
window.JPlaces ||= (() => { 'use strict';
const U = window.tutor, { el, btn } = U, NS = 'http://www.w3.org/2000/svg', J = window.JAPAN;
const ja = (tag, cls, t) => { const n = el(tag, cls, t); n.lang = 'ja'; return n; }, sv = (t, a, ...k) => { const n = document.createElementNS(NS, t); for (const x in a) n.setAttribute(x, a[x]); n.append(...k); return n; };
const p = (t, c) => el('p', c, t), h = (t, k = 'h2') => el(k, '', t);

/* ---------- beats: Japanese keeps time in kana, one beat each ---------- */
const hira = s => s.replace(/[ァ-ヴ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)), kata = s => s.replace(/[ぁ-ゔ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
const VOW = { a: 'ア', i: 'イ', u: 'ウ', e: 'エ', o: 'オ' };
const APART = { まるのうち: 'のう', ふしみいなり: 'みい', にしきいちば: 'きい' }; // two words side by side, so this vowel is its own beat and not a long one
function beats(kana) { // [{ k: shown kana, r: rōmaji, say: what the voice is given, hold }]
  const out = []; for (const c of kana) { if (/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/.test(c) && out.length) out[out.length - 1].k += c; else out.push({ k: c }); }
  out.forEach((b, i) => {
    const k = hira(b.k), prev = out[i - 1]?.r?.slice(-1);
    if (k === 'っ') Object.assign(b, { r: '', stop: true });
    else if (k !== 'ー' && APART[kana] === (out[i - 1]?.k || '') + b.k) Object.assign(b, { r: window.toRoma(k), say: kata(k) });
    else if (k === 'ー' || (k === 'う' && /[ou]/.test(prev || '')) || (k === 'お' && prev === 'o') || (k === 'い' && prev === 'i')) Object.assign(b, { r: prev, say: VOW[prev], hold: true });
    else Object.assign(b, { r: k === 'ん' ? 'n' : window.toRoma(k), say: kata(k) });
  });
  return out;
}
function roma(kana) { // with long marks, the way maps write it
  let s = '', bs = beats(kana); const LONG = { a: 'ā', u: 'ū', e: 'ē', o: 'ō', i: 'ii' };
  bs.forEach((b, i) => { if (b.hold) s = s.slice(0, -1) + LONG[b.r]; else if (b.stop) { const n = bs[i + 1]?.r || ''; s += n.startsWith('ch') ? 't' : n[0] || ''; } else s += (hira(bs[i - 1]?.k || '') === 'ん' && /^[aiueoy]/.test(b.r) ? "'" : '') + b.r; });
  return s[0].toUpperCase() + s.slice(1);
}
let run = 0; const wait = ms => new Promise(r => setTimeout(r, ms));
/* x: { jp, kana, roma?, say?, sub?, lines: [node or text] } */
function soundCard(x, level = 'h3') {
  const c = el('div', 'sound'), bs = beats(x.kana), row = el('div', 'beats'), out = el('div', 'came'), top = el('div', 'snd-top'), name = el(level, '');
  name.append(ja('span', 'snd-jp', x.jp), el('span', 'snd-ro', x.roma || roma(x.kana))); name.tabIndex = -1; top.append(name); if (x.jp !== x.kana) top.append(ja('p', 'snd-ka', x.kana));
  const light = i => [...row.children].forEach((b, k) => b.classList.toggle('on', k === i)), one = b => (b.stop ? wait(320).then(() => true) : U.speak(b.say, '', 'letter', null));
  bs.forEach((b, i) => { const t = btn('', async () => { const me = ++run; light(i); await one(b); if (me === run) light(-1); }); t.className = 'beat' + (b.hold ? ' hold' : b.stop ? ' stop' : ''); t.append(ja('b', '', b.k), el('span', '', b.stop ? 'pause' : b.r)); t.setAttribute('aria-label', b.stop ? 'a short pause' : b.hold ? `${b.r}, held one more beat` : b.r); row.append(t); });
  const whole = () => { ++run; light(-1); return U.speak(x.say || x.jp, x.kana, 'phrase', null); };
  const slow = async () => { const me = ++run; for (let i = 0; i < bs.length; i++) { light(i); const t = performance.now(); await one(bs[i]); if (me !== run) return; const left = 330 - (performance.now() - t); if (left > 0) await wait(left); if (me !== run) return; } light(-1); await wait(180); if (me === run) U.speak(x.say || x.jp, x.kana, 'phrase', null); };
  const go = btn('Sound it out', slow), acts = el('div', 'actions'); go.className = ''; acts.append(go, btn('Hear it', whole)); out.setAttribute('role', 'status'); out.hidden = true;
  if (U.canRecord) { const tell = t => { out.hidden = !t; out.replaceChildren(t); }, b = btn('Say it', () => { ++run; light(-1); U.sayBack(b, 'Say it', tell, said => { const n = s => hira(s.normalize('NFKC')).replace(/[\s。、！？.,!?・]/g, '').toLowerCase(), g = n(said), ok = [x.jp, x.kana, x.roma || roma(x.kana)].some(w => g.includes(n(w))); const l = el('p', 'small', 'It heard: '); l.append(ja('span', '', said)); tell(''); out.hidden = false; out.replaceChildren(p(ok ? 'Got it!' : 'Not quite. Sound it out once more, then try again.'), l); }); }); acts.append(b); }
  const n = bs.length, held = bs.some(b => b.hold), stop = bs.some(b => b.stop);
  c.append(top, row, p(`${n} ${n === 1 ? 'beat' : 'beats'}, all the same length.${held ? ' The striped one is the vowel held for one more beat.' : ''}${stop ? ' The dashed one is silent: stop, then go on.' : ''}`, 'small'), acts, out);
  if (x.lines?.length) { const d = el('div', 'snd-more'); d.append(...x.lines.map(l => (typeof l === 'string' ? p(l) : l))); c.append(d); }
  c.whole = whole; return c;
}
/* a small button for a place inside a sentence */
const chip = (jp, kana, ro) => { const b = btn('', () => { ++run; U.speak(jp, kana, 'phrase', null); }); b.classList.add('pl'); b.append(ja('b', '', jp), ...(jp === kana ? [] : [ja('span', '', kana)]), el('span', '', ro || roma(kana))); b.setAttribute('aria-label', `Hear ${ro || roma(kana)}`); return b; };

/* ---------- regions and prefectures: [name, kana, ending, what the characters say, capital, its kana, known for, tip] ---------- */
const REGIONS = [
  ['hokkaido', 'Hokkaidō', '北海道', 'ほっかいどう', ['01'], 'The big northern island, and a region and prefecture in one. Cold winters, wide farms, and many place names that come from Ainu.'],
  ['tohoku', 'Tōhoku', '東北', 'とうほく', ['02', '03', '04', '05', '06', '07'], '東 east, 北 north. The northeast of the main island: mountains, hot springs, rice and big summer festivals.'],
  ['kanto', 'Kantō', '関東', 'かんとう', ['08', '09', '10', '11', '12', '13', '14'], '関 barrier, 東 east: the land east of the old road barriers. Tokyo and six neighbors, home to about one in three people in Japan.'],
  ['chubu', 'Chūbu', '中部', 'ちゅうぶ', ['15', '16', '17', '18', '19', '20', '21', '22', '23'], '中 middle, 部 part. The Japanese Alps, Mount Fuji, and snowy coasts on the Sea of Japan side.'],
  ['kinki', 'Kinki, or Kansai', '近畿', 'きんき', ['24', '25', '26', '27', '28', '29', '30'], '近 near, 畿 the old capital. Schoolbooks say Kinki. Everyday speech says 関西, Kansai. Kyoto, Osaka and Nara are here.'],
  ['chugoku', 'Chūgoku', '中国', 'ちゅうごく', ['31', '32', '33', '34', '35'], '中 middle, 国 country. The western end of the main island. China is written and said the same way, so people often say 中国地方, the Chūgoku region.'],
  ['shikoku', 'Shikoku', '四国', 'しこく', ['36', '37', '38', '39'], '四 four, 国 province. The smallest of the four main islands had four provinces, and now has four prefectures.'],
  ['kyushu', 'Kyūshū and Okinawa', '九州', 'きゅうしゅう', ['40', '41', '42', '43', '44', '45', '46', '47'], '九 nine, 州 province. Volcanoes and hot springs in the south, then a long chain of islands down to Okinawa.']
].map(([id, en, jp, kana, ids, about]) => ({ id, en, jp, kana, ids, about }));
const P = {};
`01|北海道|ほっかいどう||north, sea, circuit|札幌|さっぽろ|Snow, dairy farms and seafood.|道 is part of the name. It’s the only prefecture that never drops its ending.
02|青森|あおもり|県|blue-green, forest|青森|あおもり|Apples, and the giant lanterns of the Nebuta festival.|
03|岩手|いわて|県|rock, hand|盛岡|もりおか|The biggest prefecture after Hokkaidō.|
04|宮城|みやぎ|県|shrine, castle|仙台|せんだい|The pine islands of Matsushima.|
05|秋田|あきた|県|autumn, rice field|秋田|あきた|Akita dogs, and the Namahage who scare lazy children at New Year.|
06|山形|やまがた|県|mountain, shape|山形|やまがた|Most of Japan’s cherries, the kind you eat.|
07|福島|ふくしま|県|good fortune, island|福島|ふくしま|Peaches, and the castle town of Aizu.|The fu is soft, like blowing out a candle.
08|茨城|いばらき|県|thorn, castle|水戸|みと|Nattō, and hills of blue flowers in spring.|It ends in ki. Even people in Japan get this one wrong and say Ibaragi.
09|栃木|とちぎ|県|horse chestnut, tree|宇都宮|うつのみや|The shrines of Nikkō, and gyōza.|
10|群馬|ぐんま|県|herd, horse|前橋|まえばし|Kusatsu, one of the best-known hot springs.|The n is a full beat: gu, n, ma.
11|埼玉|さいたま|県|cape, jewel|さいたま|さいたま|The old merchant streets of Kawagoe.|The city writes its name in hiragana.
12|千葉|ちば|県|thousand, leaf|千葉|ちば|Narita Airport, peanuts, and surf beaches.|
13|東京|とうきょう|都|east, capital|新宿|しんじゅく|The capital. The metropolitan government sits in Shinjuku.|Four beats, not three: to, o, kyo, o.
14|神奈川|かながわ|県|used for their sound|横浜|よこはま|Yokohama, the Great Buddha of Kamakura, and Hakone.|
15|新潟|にいがた|県|new, lagoon|新潟|にいがた|Rice, sake and deep snow.|
16|富山|とやま|県|wealth, mountain|富山|とやま|A road that opens each spring between high walls of snow.|
17|石川|いしかわ|県|stone, river|金沢|かなざわ|Kanazawa’s gardens and gold leaf.|
18|福井|ふくい|県|good fortune, well|福井|ふくい|Dinosaur fossils, and most of Japan’s eyeglass frames.|
19|山梨|やまなし|県|mountain, pear|甲府|こうふ|The north side of Mount Fuji, and grapes.|
20|長野|ながの|県|long, field|長野|ながの|The Alps, snow monkeys, and the 1998 Winter Olympics.|
21|岐阜|ぎふ|県|used for their sound|岐阜|ぎふ|The steep thatched roofs of Shirakawa-gō.|
22|静岡|しずおか|県|quiet, hill|静岡|しずおか|Green tea, and the south side of Mount Fuji.|
23|愛知|あいち|県|love, know|名古屋|なごや|Nagoya, and the city of Toyota with its car maker.|
24|三重|みえ|県|three, layers|津|つ|Ise Grand Shrine, and pearls.|The capital has one of the shortest city names anywhere: just tsu.
25|滋賀|しが|県|used for their sound|大津|おおつ|Lake Biwa, the biggest lake in Japan.|
26|京都|きょうと|府|capital, capital|京都|きょうと|The capital for more than a thousand years.|Three beats: kyo, o, to. English adds an extra one.
27|大阪|おおさか|府|big, slope|大阪|おおさか|Takoyaki, comedy, and a big castle.|Hold the first o for two beats.
28|兵庫|ひょうご|県|soldier, storehouse|神戸|こうべ|Himeji Castle and Kobe beef.|
29|奈良|なら|県|used for their sound|奈良|なら|Tame deer, and a bronze Buddha 15 meters tall.|
30|和歌山|わかやま|県|harmony, song, mountain|和歌山|わかやま|The temples of Mount Kōya, and pickled plums.|
31|鳥取|とっとり|県|bird, take|鳥取|とっとり|Sand dunes. It has the fewest people of all 47.|
32|島根|しまね|県|island, root|松江|まつえ|Izumo, one of the oldest shrines.|
33|岡山|おかやま|県|hill, mountain|岡山|おかやま|White peaches, denim, and the story of Momotarō.|
34|広島|ひろしま|県|wide, island|広島|ひろしま|The Peace Memorial, and the shrine gate in the sea at Miyajima.|Four even beats. No strong one in the middle.
35|山口|やまぐち|県|mountain, mouth|山口|やまぐち|Pufferfish, and a five-arched wooden bridge.|
36|徳島|とくしま|県|virtue, island|徳島|とくしま|The Awa Odori dance festival.|The u almost disappears: tokshima.
37|香川|かがわ|県|fragrance, river|高松|たかまつ|Udon. It’s the smallest prefecture.|
38|愛媛|えひめ|県|love, princess|松山|まつやま|Mandarin oranges, and the old Dōgo bathhouse.|
39|高知|こうち|県|high, know|高知|こうち|Seared bonito, and clear rivers.|
40|福岡|ふくおか|県|good fortune, hill|福岡|ふくおか|Pork-bone ramen from street stalls.|
41|佐賀|さが|県|used for their sound|佐賀|さが|Arita, where Japan’s porcelain began.|
42|長崎|ながさき|県|long, cape|長崎|ながさき|The Peace Park, and a port that stayed open to Dutch traders.|
43|熊本|くまもと|県|bear, origin|熊本|くまもと|Kumamon the bear, and Mount Aso.|
44|大分|おおいた|県|big, portion|大分|おおいた|Beppu’s steaming hot springs.|The reading can’t be guessed from the characters. Everyone learns it by heart.
45|宮崎|みやざき|県|shrine, cape|宮崎|みやざき|Mangoes, surfing and old myths.|
46|鹿児島|かごしま|県|deer, child, island|鹿児島|かごしま|Sakurajima, a volcano that smokes across the bay.|
47|沖縄|おきなわ|県|open sea, rope|那覇|なは|Coral reefs, and the old Ryukyu Kingdom.|`.split('\n').forEach(l => { const [id, jp, kana, end, chars, cap, capKana, fame, tip] = l.split('|'); P[id] = { id, jp, kana, end, chars, cap, capKana, fame, tip, en: roma(kana) }; });
const END = { 県: ['ken', 'けん', 'prefecture'], 府: ['fu', 'ふ', 'an old word for a capital area, used only by Kyoto and Osaka'], 都: ['to', 'と', 'metropolis, used only by Tokyo'] };
const regionOf = id => REGIONS.find(r => r.ids.includes(id));
function prefCard(id, level) {
  const x = P[id], cap = p(id === '13' ? 'Government seat: ' : 'Capital city: '), lines = []; cap.className = 'withchip'; cap.append(chip(x.cap, x.capKana));
  if (x.tip) lines.push(x.tip); lines.push(x.fame, cap, x.chars.startsWith('used') ? 'The characters are there for their sound, not their meaning.' : `The characters: ${x.chars}.`);
  if (x.end) { const [r, k, m] = END[x.end], f = p('In full: ', 'withchip'); f.append(chip(x.jp + x.end, x.kana + k, `${x.en}-${r}`)); lines.push(f, p(`${x.end} (${r}) is ${m}.`, 'small')); }
  return soundCard({ jp: x.jp, kana: x.kana, lines }, level);
}

/* ---------- the map: every prefecture can be tapped, and the view glides to a region ---------- */
const NUDGE = { 23: [-12, -6], 22: [14, 8], '06': [-6, 14], '04': [6, -4], 42: [-14, 26], 41: [2, -2], 43: [0, 6] }; // screen pixels, for labels that would touch
let clips = 0;
function map({ pick, label, pickCity, plain }) { // plain: a small picture of the map, with no satellite photo or cities
  const svg = sv('svg', { class: 'nippon', 'aria-hidden': 'true' }), land = sv('g', {}), names = sv('g', { class: 'names' }), photo = sv('g', { class: 'photo' }), spots = sv('g', { class: 'spots' }), CORNER = 'M-250-60H4900V2900H2400L1500 3900H-250Z', box = sv('path', { d: CORNER, class: 'inset' }), far = sv('g', {}), path = {}; let cityOn = false;
  const full = [-330, -120, J.w + 560, J.h + 330]; let view = [...full], anim = 0, now = null;
  for (const r of REGIONS) for (const id of r.ids) { const n = path[id] = sv('path', { d: J.d[id], class: 'pf r-' + r.id }); n.dataset.id = id; land.append(n); }
  svg.append(photo, box, far, land, spots, names); svg.addEventListener('click', e => { const c = e.target.closest?.('[data-city]'), id = e.target.dataset?.id; if (c && !svg.classList.contains('busy')) pickCity?.(window.JCITIES[c.dataset.city]); else if (id) pick(id); });
  const set = v => { view = v; svg.setAttribute('viewBox', v.map(n => Math.round(n)).join(' ')); };
  const area = ids => { const b = ids.map(i => J.b[i]), a = [Math.min(...b.map(x => x[0])), Math.min(...b.map(x => x[1])), Math.max(...b.map(x => x[2])), Math.max(...b.map(x => x[3]))], w = a[2] - a[0], hh = a[3] - a[1], m = Math.max(w, hh) * .09 + 40, R = full[2] / full[3]; let W = w + 2 * m, H = hh + 2 * m; if (W / H < R) W = H * R; else H = W / R; return [(a[0] + a[2] - W) / 2, (a[1] + a[3] - H) / 2, W, H]; };
  function text(ids) { // sizes follow the zoom, so words stay the same size on screen
    const u = view[2] / (svg.clientWidth || 340); if (cityOn) return towns(ids, u); spots.replaceChildren(); const put = (x, y, t, s, c) => { const n = sv('text', { x, y, class: c || '', 'font-size': s * u, 'stroke-width': 3.2 * u }, t); n.style.pointerEvents = 'none'; return n; };
    names.replaceChildren(...(ids ? ids.map(id => { const [x, y] = J.c[id], own = id === '47' && ids.length > 1 ? [0, 0] : null; return own ? '' : put(x + (NUDGE[id]?.[0] || 0) * u, y + (4 + (NUDGE[id]?.[1] || 0)) * u, label(id), 12.5, 'nm'); }).filter(Boolean) : [['hokkaido', 6450, 1500], ['tohoku', 6650, 3500, 1], ['kanto', 5950, 5480, 1], ['chubu', 3300, 4750], ['kinki', 3400, 7450], ['chugoku', 1350, 5800], ['shikoku', 2300, 7950], ['kyushu', 1800, 8700]].map(([id, x, y, end]) => put(x, y, { kinki: 'Kansai', kyushu: 'Kyūshū' }[id] || REGIONS.find(r => r.id === id).en, 13, end ? 'reg start' : 'reg')).concat(put(2300, 420, 'Okinawa', 11, 'reg soft'))));
  }
  function towns(ids, u) { // city dots, with their names in place of the prefecture names
    const inside = c => (ids ? ids.includes(c.pref) && (c.pref !== '47' || ids.length === 1) : c.big), list = (window.JCITIES || []).filter(inside); names.replaceChildren(); if (ids && !ids.length) { spots.replaceChildren(); return; }
    spots.replaceChildren(...list.map(c => { const [dx, dy, a] = { r: [9, 4.500, 'start'], l: [-9, 4.500, 'end'], t: [0, -10, 'middle'], b: [0, 19, 'middle'] }[c.at], g = sv('g', { class: 'spot' + (c === chosen ? ' on' : '') }); g.dataset.city = window.JCITIES.indexOf(c);
      g.append(sv('circle', { cx: c.x, cy: c.y, r: 15 * u, class: 'hit' }), c.peak ? sv('path', { d: `M${c.x - 7 * u} ${c.y + 5 * u}l${7 * u}-${12 * u} ${7 * u} ${12 * u}z`, 'stroke-width': 1.8 * u }) : sv('circle', { cx: c.x, cy: c.y, r: 4.6 * u, 'stroke-width': 1.8 * u }), sv('text', { x: c.x + dx * u, y: c.y + dy * u, 'text-anchor': a, 'font-size': ((svg.clientWidth || 340) < 300 && !ids ? 10.5 : 12.5) * u, 'stroke-width': 3.2 * u }, roma(c.kana))); return g; }));
  }
  let chosen = null;
  function satellite(v) { // NASA's photo is only fetched when someone asks for it
    svg.classList.toggle('satellite', v); if (!v || photo.firstChild) return; const K = Math.cos(37 * Math.PI / 180) * 600, id = 'corner' + ++clips, img = (href, x, y, width, height) => sv('image', { href, x, y, width, height, preserveAspectRatio: 'none' });
    photo.append(img('japan-satellite.webp', -2 * K, -450, 21 * K, 10500)); const c = sv('clipPath', { id }, sv('path', { d: CORNER })), g = sv('g', { 'clip-path': `url(#${id})` }, img('okinawa-satellite.webp', -1.3 * K * 1.05 + 330, -171, 10.5 * K * 1.05, 4158)); far.append(c, sv('path', { d: CORNER, class: 'deep' }), g);
  }
  function zoom(ids, all) {
    const ok = new Set(ids || Object.keys(path)); for (const id in path) path[id].classList.toggle('dim', !ok.has(id)); const inset = !ids || ids[0] === '47'; box.style.display = far.style.display = inset ? '' : 'none';
    const main = ids && ids.length > 1 ? ids.filter(i => i !== '47') : ids, to = ids ? area(main) : full, from = view, t0 = performance.now(); now = all === false ? [] : ids; cancelAnimationFrame(anim); names.replaceChildren(); spots.replaceChildren();
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !svg.isConnected || to.every((v, i) => Math.abs(v - from[i]) < 1)) { set(to); text(now); return; }
    const step = t => { const k = Math.min(1, (t - t0) / 420), e = 1 - (1 - k) ** 3; set(from.map((v, i) => v + (to[i] - v) * e)); if (k < 1) anim = requestAnimationFrame(step); else text(now); }; anim = requestAnimationFrame(step);
  }
  set(full); return { svg, path, zoom, relabel: () => text(now), satellite, cities(v) { cityOn = v; if (!v) chosen = null; text(now); }, city(c) { chosen = c; if (cityOn) text(now); }, mark(id, c = 'on') { for (const k in path) path[k].classList.toggle(c, k === id); if (id) land.append(path[id]); }, clear(c) { for (const k in path) path[k].classList.remove(c); }, names };
}
/* a row of paper lanterns for a quiz: one lights up for each right answer */
function lights(n) { const row = el('div', 'lights'); row.setAttribute('aria-hidden', 'true'); row.append(...Array.from({ length: n }, () => el('i'))); return { el: row, set: (i, ok) => { row.children[i].className = ok ? 'ok' : 'no'; }, at: i => row.children[i].classList.add('at') }; }
return { lights, REGIONS, P, regionOf, prefCard, soundCard, chip, map, beats, roma, ja, sv, p, h, stop: () => { ++run; } };
})();
