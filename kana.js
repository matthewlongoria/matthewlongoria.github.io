/* Kaiwa reading and writing: hiragana, katakana and the 2,136 jōyō kanji.
   Method: see the strokes, trace, write from memory, then review at growing intervals.
   Data files and their credits: kana-kanji.json, kana-strokes-*.json. Progress stays in this browser. */
(() => { 'use strict';
const root = document.getElementById('write'), NS = 'http://www.w3.org/2000/svg';
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const btn = (text, fn, cls = 'secondary') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
const ja = (tag, cls, text) => { const n = el(tag, cls, text); n.lang = 'ja'; return n; };
// single は and へ would be read as the particles “wa” and “e”, so lone kana are sent as katakana
const say = t => window.tutorSpeak?.(t.length < 3 ? toKata(t) : t);

/* ---------- characters ---------- */
const HIRA = `あ a An antenna on top, with an A hiding in the loop.
い i Two eels, side by side.
う u A boxer taking a punch: oof!
え e An energetic runner with one leg out.
お o A golf ball beside the green: oh!
か ka A blade cutting a stick: ka-cut.
き ki A key with two teeth.
く ku A bird's beak: coo.
け ke A keg standing beside its tap.
こ ko Two koi, nose to tail.
さ sa A salsa dancer with one arm up.
し shi A fishing hook. She caught one!
す su A swing with a loop in the rope: swoop!
せ se A mouth showing one tooth: say seh.
そ so A zigzag of sewing thread. So-so stitching.
た ta A t and an a, written together.
ち chi The number 5 in a cheesy hat.
つ tsu A wave, as in tsunami.
て te A tilted T, for te.
と to A toe with a splinter in it.
な na A nun kneeling before a cross.
に ni A knee, bent beside a post.
ぬ nu Noodles with a loop at the end.
ね ne A cat (neko) with a curled tail.
の no A NO sign, almost closed.
は ha An H and an a, side by side.
ひ hi A big grin: hee hee.
ふ fu Mount Fuji with clouds around it.
へ he A small hill. Hey, up here!
ほ ho Like は, with one more line on top: ho ho.
ま ma A mast with two crossbars.
み mi It looks like 21. Me, at 21!
む mu A cow's face with a tail: moo.
め me Like ぬ with no loop at the end.
も mo A hook with two worms, to catch more fish.
や ya A yak with its horns up.
ゆ yu A fish swimming past. You there!
よ yo A yo-yo hanging from a finger.
ら ra A rabbit sitting up.
り ri Two reeds in a river.
る ru A route that ends in a loop.
れ re Like ね, but the tail kicks out, ready to run.
ろ ro Like る with no loop: a plain road.
わ wa Like れ, but the tail curves in: wa, so round!
を o Someone stepping into cold water: oh! Used only as a particle.
ん n A handwritten n.`;
const KATA = `ア a An axe and its handle.
イ i An easel standing up.
ウ u う with a flat roof and straighter lines.
エ e An elevator shaft between two floors.
オ o An opera singer with arms out.
カ ka か without the last stroke.
キ ki き without the curve at the bottom.
ク ku A cook's tall hat, tilted.
ケ ke A letter K, tipping over.
コ ko Two corners of a box.
サ sa A saddle thrown over a rail.
シ shi The short strokes line up on the left. The long one sweeps up.
ス su A swimmer's legs, kicking.
セ se せ with one stroke gone.
ソ so The strokes line up along the top. The long one comes down.
タ ta ク with a tab inside it.
チ chi A cheerleader with both arms out.
ツ tsu The short strokes hang from the top. The long one comes down.
テ te A telephone pole.
ト to A totem pole with one branch.
ナ na A knife crossing a stick.
ニ ni Two lines, and ni means two.
ヌ nu A noodle caught by a chopstick.
ネ ne A necktie hanging from a collar.
ノ no One long nose.
ハ ha The two sides of a hat.
ヒ hi A heel resting on the floor.
フ fu The corner of a flag: foo.
ヘ he Almost the same as hiragana へ.
ホ ho A holy cross, shining.
マ ma An elbow leaning on a mat.
ミ mi Three missiles flying past.
ム mu A cow's nose: moo.
メ me An X where the metal is buried.
モ mo も without the hook below.
ヤ ya や with straight edges.
ユ yu A submarine: a U-boat.
ヨ yo A backwards E. Yo, turn around!
ラ ra A raptor's open beak.
リ ri り with straighter lines.
ル ru Two roots, spreading apart.
レ re A ray of light, bouncing up.
ロ ro A square of rope.
ワ wa A wine glass with no stem.
ヲ o フ with a line across it. Rare today.
ン n One short stroke, then sweep up. ソ comes down; ン goes up.`;
const VOICED = 'か が ga き ぎ gi く ぐ gu け げ ge こ ご go さ ざ za し じ ji す ず zu せ ぜ ze そ ぞ zo た だ da ち ぢ ji つ づ zu て で de と ど do は ば ba ひ び bi ふ ぶ bu へ べ be ほ ぼ bo は ぱ pa ひ ぴ pi ふ ぷ pu へ ぺ pe ほ ぽ po'.split(' ');
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96));
const parse = t => t.split('\n').map(l => { const [c, r, ...m] = l.split(' '); return { c, r, tip: m.join(' ') }; });
const marks = f => Array.from({ length: 25 }, (_, i) => { const [a, c, r] = VOICED.slice(i * 3, i * 3 + 3).map((x, k) => k < 2 ? f(x) : x); return { c, r, tip: i < 20 ? `${a} with two small strokes, which give it voice.` : `${a} with a small circle, which makes it a p.` }; });
const COMBOS = 'き:ky し:sh ち:ch に:ny ひ:hy み:my り:ry ぎ:gy じ:j び:by ぴ:py'.split(' ').flatMap(x => { const [k, r] = x.split(':'); return [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']].map(([s, v]) => ({ c: k + s, r: r + v })); });

const DECKS = [
  { id: 'h', jp: 'ひらがな', name: 'Hiragana', items: parse(HIRA) }, { id: 'hv', jp: 'がぎぐ', name: 'Hiragana with marks', items: marks(x => x) },
  { id: 'k', jp: 'カタカナ', name: 'Katakana', items: parse(KATA) }, { id: 'kv', jp: 'ガギグ', name: 'Katakana with marks', items: marks(toKata) }
];
DECKS.forEach(d => d.items.forEach(x => { x.file = 'kana'; }));
const BY = new Map(DECKS.flatMap(d => d.items).map(x => [x.c, x])), strokes = new Map(), files = new Map();
async function load(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); return r.json(); }
async function loadKanji() {
  const d = await load('kana-kanji.json'), g = {};
  d.kanji.forEach(([c, grade, mean, on, kun, words]) => (g[grade] ??= []).push({ c, mean, on, kun, words, kanji: true }));
  for (const y of [1, 2, 3, 4, 5, 6]) { g[y].forEach(x => { x.file = 'g' + y; }); DECKS.push({ id: 'g' + y, jp: '漢字 ' + '一二三四五六'[y - 1], name: 'Kanji, school year ' + y, items: g[y] }); }
  for (let i = 0; i < g[8].length; i += 222) { const n = i / 222 + 1, items = g[8].slice(i, i + 222); items.forEach(x => { x.file = 'g8-' + n; }); DECKS.push({ id: 'g8-' + n, jp: '漢字 中' + n, name: 'Kanji, secondary school ' + n, items }); }
  DECKS.slice(4).forEach(k => k.items.forEach(x => BY.set(x.c, x)));
}
async function strokesOf(x) {
  if (!files.has(x.file)) files.set(x.file, load(`kana-strokes-${x.file}.json`).then(d => { for (const c in d.s) strokes.set(c, d.s[c].split('|')); }).catch(e => { files.delete(x.file); throw e; }));
  await files.get(x.file); return strokes.get(x.c);
}

/* ---------- progress ---------- */
const DAYS = [0, 1, 2, 4, 8, 16, 35, 90];
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 86400000); };
let P = { per: 5, deck: 'auto', items: {}, day: 0, fresh: 0 };
try { P = { ...P, ...JSON.parse(localStorage.getItem('kaiwa.write') || '{}') }; } catch {}
const save = () => { try { localStorage.setItem('kaiwa.write', JSON.stringify(P)); } catch {} };
const lvl = c => P.items[c]?.[0] ?? -1;
const known = d => d.items.filter(x => lvl(x.c) >= 4).length, begun = d => d.items.filter(x => lvl(x.c) >= 0).length;
const due = () => Object.keys(P.items).filter(c => BY.has(c) && P.items[c][1] <= today()).sort((a, b) => P.items[a][1] - P.items[b][1]);
const current = () => DECKS.find(d => d.id === P.deck && begun(d) < d.items.length) || DECKS.find(d => begun(d) < d.items.length);
const freshLeft = () => { if (P.day !== today()) { P.day = today(); P.fresh = 0; } return Math.max(0, P.per - P.fresh); };
function mark(c, right) {
  const it = P.items[c] || [0, 0, 0], isNew = !P.items[c];
  const l = right ? Math.min(it[0] + 1, DAYS.length - 1) : Math.max(0, it[0] - 2);
  P.items[c] = [l, today() + DAYS[right ? l : 1], it[2] + 1]; if (isNew) P.fresh++; save();
}

/* ---------- the writing pad ---------- */
const svg = (tag, at) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); return n; };
function sample(path, n = 24) { const L = path.getTotalLength(); return Array.from({ length: n }, (_, i) => { const p = path.getPointAtLength(L * i / (n - 1)); return [p.x, p.y]; }); }
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function resample(pts, n = 24) {
  const D = [0]; for (let i = 1; i < pts.length; i++) D.push(D[i - 1] + dist(pts[i], pts[i - 1]));
  const L = D.at(-1), out = []; let j = 0;
  for (let i = 0; i < n; i++) { const t = L * i / (n - 1); while (j < D.length - 2 && D[j + 1] < t) j++; const s = D[j + 1] - D[j] || 1, k = Math.min(1, Math.max(0, (t - D[j]) / s)), a = pts[j], b = pts[j + 1] || a; out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }
  return { pts: out, len: L };
}
// Forgiving about size and wobble, strict about position, direction and order.
function matches(raw, path) {
  if (raw.length < 2) return false;
  const want = sample(path), len = path.getTotalLength(), got = resample(raw), g = got.pts;
  if (got.len < len * 0.35 || got.len > len * 2.4 + 12) return false;
  if (dist(g[0], want[0]) > 30 || dist(g.at(-1), want.at(-1)) > 32) return false;
  const mean = g.reduce((s, p, i) => s + dist(p, want[i]), 0) / g.length; if (mean > 20) return false;
  const v = p => [p.at(-1)[0] - p[0][0], p.at(-1)[1] - p[0][1]], a = v(g), b = v(want), m = Math.hypot(...a) * Math.hypot(...b);
  return Math.hypot(...b) < 10 || (a[0] * b[0] + a[1] * b[1]) / (m || 1) > 0.4;
}
function pad(label) {
  const box = el('div', 'pad'), s = svg('svg', { viewBox: '0 0 109 109', role: 'img', 'aria-label': label });
  s.append(svg('path', { d: 'M54.5 3V106M3 54.5H106', class: 'grid' })); const ghost = svg('g', { class: 'ghost' }), ink = svg('g', { class: 'ink' }), live = svg('polyline', { class: 'live' }), start = svg('circle', { r: 4, class: 'dot' });
  start.style.display = 'none'; s.append(ghost, ink, live, start); box.append(s);
  let run = 0, draw = null;
  const api = {
    box, stop() { run++; draw = null; start.style.display = 'none'; live.setAttribute('points', ''); },
    clear() { api.stop(); ghost.replaceChildren(); ink.replaceChildren(); },
    show(ds) { api.clear(); ds.forEach(d => ink.append(svg('path', { d }))); },
    async play(ds) {
      api.clear(); const id = run, calm = matchMedia('(prefers-reduced-motion:reduce)').matches; ds.forEach(d => ghost.append(svg('path', { d })));
      for (const d of ds) {
        if (id !== run || !box.isConnected) return; const p = svg('path', { d }); ink.append(p); const L = p.getTotalLength(), ms = calm ? 1 : 180 + L * 9;
        if (!calm) p.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: ms, easing: 'ease-in-out' });
        await new Promise(r => setTimeout(r, ms + (calm ? 350 : 140)));
      }
    },
    // resolves { misses, helped } once every stroke has been written
    write(ds, trace, note) {
      api.clear(); let i = 0, misses = 0, here = 0, helped = false; if (trace) ds.forEach(d => ghost.append(svg('path', { d })));
      const hint = () => { const [x, y] = sample(svg('path', { d: ds[i] }), 2)[0]; start.setAttribute('cx', x); start.setAttribute('cy', y); start.style.display = ''; };
      if (trace) hint(); note(`Stroke 1 of ${ds.length}`);
      return new Promise(done => {
        draw = raw => {
          const path = svg('path', { d: ds[i] });
          if (matches(raw, path)) {
            ink.append(path); ghost.querySelector('.help')?.remove(); i++; here = 0; start.style.display = 'none';
            if (i === ds.length) { draw = null; box.classList.add('good'); setTimeout(() => box.classList.remove('good'), 700); return done({ misses, helped }); }
            if (trace) hint(); note(`Stroke ${i + 1} of ${ds.length}`);
          } else {
            misses++; here++; box.classList.remove('bad'); void box.offsetWidth; box.classList.add('bad');
            if (here >= 2) { if (!trace) { helped = true; ghost.querySelector('.help')?.remove(); ghost.append(svg('path', { d: ds[i], class: 'help' })); } hint(); note('Start at the dot and follow the gray line.'); } else note(trace ? 'Start at the dot.' : `Not quite. Try stroke ${i + 1} again.`);
          }
        };
        api.help = () => { if (draw && !trace) { helped = true; here = 2; ghost.querySelector('.help')?.remove(); ghost.append(svg('path', { d: ds[i], class: 'help' })); hint(); } };
      });
    }
  };
  let pts = null; const at = e => { const r = s.getBoundingClientRect(); return [(e.clientX - r.left) * 109 / r.width, (e.clientY - r.top) * 109 / r.height]; };
  s.addEventListener('pointerdown', e => { if (!draw || !e.isPrimary) return; e.preventDefault(); s.setPointerCapture(e.pointerId); pts = [at(e)]; });
  s.addEventListener('pointermove', e => { if (!pts) return; const all = e.getCoalescedEvents?.() || []; for (const q of all.length ? all : [e]) pts.push(at(q)); live.setAttribute('points', pts.map(p => p.map(v => v.toFixed(1)).join()).join(' ')); });
  const up = () => { if (!pts) return; const p = pts; pts = null; live.setAttribute('points', ''); draw?.(p); };
  s.addEventListener('pointerup', up); s.addEventListener('pointercancel', () => { pts = null; live.setAttribute('points', ''); });
  return api;
}

/* ---------- what we know about a character ---------- */
const label = x => x.kanji ? x.mean : x.r;
function facts(x) {
  const d = el('div', 'facts');
  if (!x.kanji) { d.append(el('p', 'big', x.r)); if (x.tip) d.append(el('p', '', x.tip)); return d; }
  d.append(el('p', 'big', x.mean));
  const r = el('dl'); for (const [k, v] of [['Chinese-style reading', x.on], ['Japanese reading', x.kun]]) if (v) { const a = el('div'); a.append(el('dt', '', k), ja('dd', '', v.replace(/\./g, '-'))); r.append(a); } d.append(r);
  if (x.words.length) { const u = el('ul', 'words'); x.words.forEach(([w, k, e]) => { const li = el('li'), b = btn('', () => say(k)); b.append(ja('b', '', w), ja('span', '', k), el('span', '', e)); b.setAttribute('aria-label', `Hear ${w}, ${e}`); li.append(b); u.append(li); }); d.append(u); }
  return d;
}
const sound = x => say(x.kanji ? (x.words[0]?.[1] || x.c) : x.c);

/* ---------- screens ---------- */
let pads = []; const screen = (...n) => { pads.forEach(p => p.stop()); pads = []; root.replaceChildren(...n); };
const newPad = t => { const p = pad(t); pads.push(p); return p; };
const oops = again => screen(el('div', 'msg error', "The characters couldn't load. Check your connection."), btn('Try again', again, ''));
const title = (t, back) => { const b = el('div', 'bar'), h = el('h2', '', t); h.tabIndex = -1; b.append(h); if (back) b.append(btn('Close', back)); return [b, h]; };

let guide; // built once, so it keeps its place
function home() {
  const card = el('div', 'card'), [bar] = title('Read and write Japanese'), d = current(), r = due().length, n = d ? Math.min(freshLeft(), d.items.length - begun(d)) : 0;
  card.append(bar, el('p', '', 'Japanese uses three sets of characters together. Learn them in this order, a few a day.'));
  const steps = el('ol', 'steps');
  for (const [name, jp, ds, why] of [['Hiragana', 'ひらがな', DECKS.slice(0, 2), 'The sounds of Japanese. Start here.'], ['Katakana', 'カタカナ', DECKS.slice(2, 4), 'The same sounds, for foreign words and names.'], ['Kanji', '漢字', DECKS.slice(4), 'Meanings. All 2,136 characters on the government’s jōyō list, by school year.']]) {
    const all = ds.reduce((s, x) => s + x.items.length, 0), got = ds.reduce((s, x) => s + begun(x), 0), li = el('li'), t = el('p', 'step'); t.append(el('b', '', name + ' '), ja('span', '', jp), el('span', 'count', ` ${got} of ${all.toLocaleString('en-US')}`));
    const m = el('div', 'track'), i = el('i'); i.style.width = got / all * 100 + '%'; m.append(i); li.append(t, el('p', 'small', why), m); steps.append(li);
  }
  card.append(steps);
  const go = btn(r || n ? 'Start today’s practice' : 'Practice more', () => session(r || n ? 0 : P.per), ''); go.className = 'go';
  card.append(go, el('p', 'small', r || n ? `${r} to review, ${n} new${n ? ' from ' + d.name : ''}.` : 'You’re done for today. You can still learn a few more.'));
  const set = el('div', 'set'), per = el('select'), dk = el('select');
  [3, 5, 10, 15, 20].forEach(v => { const o = el('option', '', v + ' a day'); o.value = v; o.selected = v === P.per; per.append(o); }); per.onchange = () => { P.per = +per.value; save(); home(); };
  [{ id: 'auto', name: 'In order (recommended)' }, ...DECKS].forEach(x => { const o = el('option', '', x.name); o.value = x.id; o.selected = x.id === P.deck; dk.append(o); }); dk.onchange = () => { P.deck = dk.value; save(); home(); };
  for (const [t, s] of [['New characters', per], ['Learn from', dk]]) { const l = el('label', '', t); l.append(s); set.append(l); } card.append(set);
  const how = el('details'), sm = el('summary', '', 'Why this works'); how.append(sm);
  ['Watch the strokes, trace them, then write the character from memory. Recalling it is what makes it stick.', 'Each character comes back just before you’d forget it: after 1 day, then 2, 4, 8, 16, 35 and 90. Miss one and it returns sooner.', 'Kanji come with real words, because a reading is easier to remember inside a word than in a list.', 'Drop rōmaji as soon as you know hiragana. In the Speak tab, switch on Kana and switch off Rōmaji.'].forEach(t => how.append(el('p', '', t))); card.append(how);
  screen(card, ...(window.romajiGuide ? [guide ||= window.romajiGuide()] : []), chart());
}
let shown = 'h';
function chart() {
  const card = el('div', 'card'), h = el('h2', '', 'All characters'), pick = el('select'), grid = el('div', 'chart'); pick.setAttribute('aria-label', 'Character set');
  DECKS.forEach(d => { const o = el('option', '', `${d.name} (${d.items.length})`); o.value = d.id; o.selected = d.id === shown; pick.append(o); });
  const fill = () => { shown = pick.value; const d = DECKS.find(x => x.id === shown); grid.className = 'chart' + (d.items[0].kanji ? ' kanji' : '');
    const tile = (x, open) => { const l = lvl(x.c), b = btn('', open, 'tile' + (l < 0 ? '' : l < 4 ? ' learning' : ' known')); b.append(ja('b', '', x.c)); if (!x.kanji) b.append(el('span', '', x.r)); b.setAttribute('aria-label', `${x.c}, ${label(x)}${l < 0 ? '' : l < 4 ? ', learning' : ', known'}`); return b; };
    grid.replaceChildren(...d.items.map(x => tile(x, () => detail(x))));
    if (shown === 'h' || shown === 'k') { grid.append(el('p', 'wide', 'Small ya, yu and yo join the character before them. Tap to hear:'), ...COMBOS.map(x => ({ ...x, c: shown === 'k' ? toKata(x.c) : x.c })).map(x => tile(x, () => say(x.c)))); } };
  pick.onchange = fill; fill();
  const key = el('p', 'key small'); [['learning', 'Learning'], ['known', 'Known']].forEach(([c, t]) => { key.append(el('i', c), t + ' '); });
  card.append(h, pick, key, grid); return card;
}
async function detail(x) {
  const card = el('div', 'card'), [bar, h] = title(x.kanji ? x.mean : x.r, () => { home(); root.querySelector('.chart')?.scrollIntoView({ block: 'nearest' }); }), p = newPadSoon(x), note = el('p', 'note'); note.setAttribute('role', 'status');
  let ds; try { ds = await strokesOf(x); } catch { return oops(() => detail(x)); }
  screen(card); pads.push(p);
  const acts = el('div', 'actions'), tryIt = trace => p.write(ds, trace, t => { note.textContent = t; }).then(r => { note.textContent = trace ? 'Nice. Now try it from memory.' : r.misses || r.helped ? 'Good. Once more?' : 'Perfect, from memory.'; });
  acts.append(btn('Watch', () => { note.textContent = ''; p.play(ds); }), btn('Trace', () => tryIt(true)), btn('From memory', () => tryIt(false)), btn('Hear it', () => sound(x)));
  const two = el('div', 'two'), left = el('div'); left.append(p.box, note, acts); two.append(left, facts(x)); card.append(bar, two); h.focus(); root.scrollIntoView({ block: 'start' }); note.textContent = `${ds.length} ${ds.length === 1 ? 'stroke' : 'strokes'}`; p.play(ds);
}
const newPadSoon = x => pad(`Writing area for ${label(x)}`);

/* ---------- a practice session ---------- */
async function session(extra) {
  const d = current(), rev = due().slice(0, 60).map(c => BY.get(c)), want = extra || freshLeft(), fresh = d ? d.items.filter(x => lvl(x.c) < 0).slice(0, want) : [];
  let q = []; const fails = new Set(), done = new Set(); let right = 0, tries = 0;
  rev.forEach(x => q.push({ x, mode: P.items[x.c][2] % 2 ? 'read' : 'write', last: true }));
  // new characters: learn three, then recall those three, so the memory has to work
  for (let i = 0; i < fresh.length; i += 3) { const g = fresh.slice(i, i + 3); g.forEach(x => q.push({ x, mode: 'learn' })); g.forEach(x => q.push({ x, mode: 'read' })); [...g].reverse().forEach(x => q.push({ x, mode: 'write', last: true })); }
  try { await Promise.all([...new Set(q.map(s => s.x.file))].map(f => strokesOf(q.find(s => s.x.file === f).x))); } catch { return oops(() => session(extra)); }
  const total = q.length;
  const grade = (s, good) => { if (s.mode !== 'learn') { tries++; if (good) right++; } if (!good) { fails.add(s.x.c); q.splice(Math.min(3, q.length), 0, { ...s, last: true }); } else if (s.last && !done.has(s.x.c)) { done.add(s.x.c); mark(s.x.c, !fails.has(s.x.c)); } step(); };
  const finish = () => { window.tutor?.did('write'); const card = el('div', 'card'), [bar, h] = title('Done for now'); card.append(bar, el('p', 'big', `${done.size} ${done.size === 1 ? 'character' : 'characters'} practiced`), el('p', '', tries ? `${Math.round(right / tries * 100)}% right the first time you were asked.` : ''));
    if (fails.size) { card.append(el('p', '', 'These will come back tomorrow:'), ja('p', 'again', [...fails].join(' '))); } card.append(btn('Back to writing', home, '')); screen(card); h.focus(); };
  function step() {
    const s = q.shift(); if (!s) return finish(); const { x, mode } = s, ds = strokes.get(x.c), card = el('div', 'card'), kind = { learn: 'New character', write: 'Write it from memory', read: x.kanji ? 'What does it mean?' : 'How does it sound?' }[mode], [bar, h] = title(kind, home), m = el('div', 'track'), i = el('i');
    i.style.width = Math.max(3, (1 - q.length / total) * 100) + '%'; m.append(i); card.append(bar, m); screen(card); const note = el('p', 'note'); note.setAttribute('role', 'status'); const foot = el('div', 'actions');
    if (mode === 'learn') {
      const p = newPad(`Trace ${label(x)}`), two = el('div', 'two'), left = el('div'), next = btn('Next', () => grade(s, true), ''); next.disabled = true;
      const trace = () => p.write(ds, true, t => { note.textContent = t; }).then(() => { note.textContent = 'Got it. You’ll write it from memory soon.'; next.disabled = false; next.focus({ preventScroll: true }); });
      foot.append(btn('Watch again', () => p.play(ds).then(trace)), btn('Hear it', () => sound(x)), next); left.append(p.box, note, foot); two.append(left, facts(x)); card.append(two);
      note.textContent = 'Watch, then trace it.'; const mine = p.box; p.play(ds).then(() => { if (mine.isConnected && next.disabled) trace(); }); sound(x);
    } else if (mode === 'write') {
      const p = newPad(`Write ${label(x)}`), ask = el('div', 'ask'); ask.append(el('p', 'big', label(x)));
      if (x.kanji) { const w = x.words[0]; if (w) { const l = ja('p', 'blank', w[0].replaceAll(x.c, '＿')); ask.append(l, ja('p', 'small', w[1]), el('p', 'small', w[2])); } } else ask.append(el('p', 'small', /[ァ-ヶ]/.test(x.c) ? 'Katakana' : 'Hiragana'));
      const two = el('div', 'two'), left = el('div'); left.append(p.box, note, foot); two.append(left, ask); card.append(two);
      foot.append(btn('Show me', () => p.help?.()));
      p.write(ds, false, t => { note.textContent = t; }).then(r => {
        const good = !r.helped && r.misses <= Math.max(1, Math.floor(ds.length / 4)); note.textContent = good ? 'Right!' : 'You needed some help, so this one comes back.'; sound(x);
        const go = btn('Next', () => grade(s, good), ''); foot.replaceChildren(go); if (!good) foot.append(btn('I knew it', () => grade(s, true))); if (x.kanji) two.lastChild.replaceWith(facts(x)); go.focus({ preventScroll: true });
      });
    } else {
      const pool = (DECKS.find(k => k.items.includes(x))).items.filter(y => label(y) !== label(x) && y.c !== x.c), opts = [x]; while (opts.length < 4) { const y = pool[Math.floor(Math.random() * pool.length)]; if (!opts.some(o => label(o) === label(y))) opts.push(y); }
      opts.sort(() => Math.random() - .5); const g = el('div', 'choices'); card.append(ja('p', 'glyph', x.c), g, note, foot);
      opts.forEach(o => { const b = btn(label(o), () => { const good = o === x; g.querySelectorAll('button').forEach(k => { k.disabled = true; if (k.dataset.ok) k.classList.add('ok'); }); if (!good) b.classList.add('no'); note.textContent = good ? 'Right!' : `It’s ${label(x)}.${x.tip ? ' ' + x.tip : ''}`; sound(x); const go = btn('Next', () => grade(s, good), ''); foot.append(go); go.focus({ preventScroll: true }); }); if (o === x) b.dataset.ok = 1; g.append(b); });
    }
    root.scrollIntoView({ block: 'start' });
  }
  step();
}

root.append(el('p', 'card', 'Loading characters…'));
let asked = null; // a kanji tapped in the chat before the list has loaded
const openChar = c => { asked = c; if (BY.has(c)) { asked = null; detail(BY.get(c)); } };
const boot = () => loadKanji().then(() => { if (asked) openChar(asked); else home(); }, () => oops(boot)); boot();
window.kaiwaWrite = { matches, sample, DECKS, open: openChar };
})();
