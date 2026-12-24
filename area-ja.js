/* The engine behind Kaiwa's Kantō and Kansai tabs: phrases side by side, a train loop to ride, name lists with sound cards, and a quiz.
   JArea({ id, region, name: [jp, en], intro, sides, quizNote, views: kit => ({ key: [label, () => nodes] }) }) */
window.JArea ||= R => { 'use strict';
const L = window.JPlaces, U = window.tutor, { el, btn, store } = U, { P, p, h, ja, sv } = L, T = window.TUTOR, box = document.getElementById(R.id);
const card = (...n) => { const c = el('section', 'card'); c.append(...n); return c; }, region = L.REGIONS.find(r => r.id === R.region);
let now = 0; const play = (b, jp, kana, style = 'phrase') => { b.type = 'button'; b.addEventListener('click', async () => { L.stop(); const me = ++now; box.querySelectorAll('.on:not(path,g)').forEach(x => x.classList.remove('on')); b.classList.add('on'); await U.speak(jp, kana, style, null); if (me === now) b.classList.remove('on'); }); return b; };
const full = (jp, kana) => [ja('b', '', jp), ja('span', 'kana', kana), el('span', 'roma', T.romaji(kana))];

const duo = (sides = R.sides) => ([name, about, list]) => {
  const ul = el('ul', 'duo kduo'); ul.append(...list.map(([en, a, ak, b, bk, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: a, kana: ak, en })); const x = play(el('button', 'side qc'), a, ak), y = play(el('button', 'side pa'), b, bk); x.append(el('i', '', sides[0]), ...full(a, ak)); y.append(el('i', '', sides[1]), ...full(b, bk)); li.append(top, x, y); if (note) li.append(p(note, 'small')); return li; }));
  return card(h(name), ...(about ? [p(about)] : []), ul);
};
/* a railway loop you can ride: { stops: [{ jp, kana, note, ro }], big: names shown on the map, title, about, jp, en, turn: where the first stop sits } */
function loop({ stops: LOOP, big: names, title, about, jp: line, en: lineEn, cls, turn = 0 }) {
  const N = LOOP.length, cx = 210, cy = 262, rx = 128, ry = 196, at = i => { const a = i / N * 2 * Math.PI + turn; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }, big = new Set(names);
  const svg = sv('svg', { viewBox: '-46 34 512 456', class: 'loop' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true' }, sv('ellipse', { cx, cy, rx, ry, class: 'rail' }), sv('ellipse', { cx, cy, rx, ry, class: 'ties' })), side = el('div', 'mapside'), dots = [], train = sv('g', { class: 'train' }, sv('rect', { x: -17, y: -10, width: 34, height: 20, rx: 6 }), sv('path', { d: 'M-11-4h8M3-4h8M-12 5h24' }));
  LOOP.forEach((s, i) => { const [x, y] = at(i), g = sv('g', { class: 'stop' + (big.has(s.jp) ? ' big' : '') }, sv('circle', { cx: x, cy: y, r: 19, class: 'hit' }), sv('circle', { cx: x, cy: y, r: big.has(s.jp) ? 9 : 6.5 })); if (big.has(s.jp)) { const out = Math.cos(i / N * 2 * Math.PI + turn) > -.01; g.append(sv('text', { x: x + (out ? 16 : -16), y: y + 5, 'text-anchor': out ? 'start' : 'end' }, s.ro)); } g.addEventListener('click', () => stop(i)); dots.push(g); svg.append(g); });
  const mid = sv('text', { x: cx, y: cy - 8, 'text-anchor': 'middle', class: 'mid' }, line), mid2 = sv('text', { x: cx, y: cy + 22, 'text-anchor': 'middle', class: 'mid2' }, lineEn); svg.append(mid, mid2, train);
  let cur = 0; const stop = (i, quiet) => { cur = (i + N) % N; const s = LOOP[cur], [x, y] = at(cur); dots.forEach((d, k) => d.classList.toggle('on', k === cur)); train.style.transform = `translate(${x}px,${y}px)`; const c = L.soundCard({ jp: s.jp, kana: s.kana, roma: s.ro, lines: [s.note] }), a = el('div', 'actions'), say = `次は、${s.jp}、${s.jp}。`;
    a.append(btn('← Back', () => stop(cur - 1)), btn('Next stop →', () => stop(cur + 1)), play(btn('Hear the announcement', () => {}), say, `つぎは、${s.kana}、${s.kana}。`)); side.replaceChildren(p(`Stop ${cur + 1} of ${N}`, 'small'), c, a); if (!quiet) c.whole(); };
  const w = el('div', 'mapwrap'); w.append(svg, side); stop(0, true); return card(h(title), p(about), w);
}
function prefs(first, title, about) {
  const side = el('div', 'mapside'), list = el('div', 'chips small-chips'), M = L.map({ pick: id => { if (region.ids.includes(id)) open(id); }, label: id => P[id].en }), w = el('div', 'mapwrap');
  const open = (id, quiet) => { M.mark(id); [...list.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); const c = L.prefCard(id); side.replaceChildren(c, list); if (!quiet) c.whole(); };
  list.append(...region.ids.map(id => { const b = btn(P[id].en, () => open(id)); b.dataset.id = id; return b; })); w.append(M.svg, side); const all = btn('See all of Japan on the map', () => U.show('map')), a = el('div', 'actions'); a.append(all); M.zoom(region.ids); requestAnimationFrame(() => M.zoom(region.ids)); open(first, true);
  return card(h(title), p(about), w, a);
}
function shelf(title, about, text) { // tap a name in the list, get its sound card
  const list = text.split('\n').map(l => { const [jp, kana, note] = l.split('|'); return { jp, kana, note }; }), side = el('div', 'shelfcard'), pick = el('div', 'chips words3');
  const open = (i, quiet) => { const x = list[i], c = L.soundCard({ jp: x.jp, kana: x.kana, lines: [x.note] }); [...pick.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); side.replaceChildren(c); if (!quiet) c.whole(); };
  pick.append(...list.map((x, i) => { const b = btn('', () => open(i)); b.className = 'hear'; b.append(ja('b', '', x.jp), el('span', '', L.roma(x.kana))); return b; })); open(0, true); return card(h(title), p(about), pick, side);
}
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quiz(TALK, praise) {
  const all = TALK.flatMap(g => g[2]), q = mix(all).slice(0, 8), c = card(), row = L.lights(q.length); let i = 0, right = 0;
  const next = () => {
    if (i === q.length) { const again = btn('Another round', () => c.replaceWith(quiz(TALK, praise))); again.className = ''; c.replaceChildren(row.el, h(`${right} of ${q.length}`), p(right === q.length ? praise[0] : right > 4 ? praise[1] : 'Read through Talk once more, then try again.'), again); return; }
    const x = q[i], o = el('div', 'picks'), res = el('div'), say = play(el('button', 'side qc'), x[1], x[2]); let over = false; res.setAttribute('role', 'status'); say.append(...full(x[1], x[2]));
    mix([x, ...mix(all.filter(y => y !== x)).slice(0, 3)]).forEach(y => { const b = btn(y[0], () => { if (over) return; over = true; const ok = y === x; b.classList.add(ok ? 'right' : 'wrong'); row.set(i, ok); if (ok) right++; else [...o.children].find(z => z.textContent === x[0]).classList.add('right'); const a = el('div', 'answer'), t = p(R.quizNote), n = btn(i + 1 === q.length ? 'See your score' : 'Next', () => { i++; next(); }), d = el('div', 'actions'); t.append(ja('b', '', x[3])); a.append(t); if (x[5]) a.append(p(x[5], 'small')); n.className = ''; d.append(n); res.append(a, d); n.focus({ preventScroll: true }); }); o.append(b); });
    const w = el('div', 'kduo one'); w.append(say); row.at(i); c.replaceChildren(row.el, p(`${i + 1} of ${q.length}`, 'small'), h('What are they saying?'), w, o, res);
  };
  next(); return c;
}
/* one phrase per row: [English, Japanese, kana, note] */
const lines = list => { const ul = el('ul', 'duo kduo one'); ul.append(...list.map(([en, a, k, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: a, kana: k, en })); const x = play(el('button', 'side qc'), a, k); x.append(...full(a, k)); li.append(top, x); if (note) li.append(p(note, 'small')); return li; })); return ul; };
/* words to tap: [Japanese, kana, English] */
const words = list => { const c = el('div', 'chips words3'); c.append(...list.map(([a, k, e]) => { const b = play(el('button', 'hear'), a, k); b.append(ja('b', '', a), ja('span', '', k), el('span', '', e)); return b; })); return c; };
const sounds = (title, about, list) => card(h(title), p(about), ...list.flatMap(([t, a, ws]) => [h(t, 'h3'), p(a), words(ws)]));
const sources = list => { const u = el('ul', 'srcs'); u.append(...list.map(([t, url, a]) => { const li = el('li'), k = el('a', '', t); k.href = url; k.rel = 'noopener'; li.append(k, ' ' + a); return li; })); return card(h('Where to read more'), p('References and learner sites for going further.'), u); };
const oldWords = list => list.map(([a, k, e, t]) => { const d = el('div', 'dicho'); d.append(L.chip(a, k), p(e), p(t, 'small')); return d; });

const VIEW = R.views({ L, U, T, P, el, btn, p, h, ja, sv, store, card, play, full, duo, loop, prefs, shelf, quiz, lines, words, sounds, sources, oldWords, mix, stop: () => { ++now; L.stop(); } });
const head = el('section', 'card qhead khead'), nav = el('div', 'chips'), body = el('div', 'qbody'), text = el('div'), mini = L.map({ pick: () => { L.want = R.region; U.show('map'); }, label: () => '', plain: true });
box.classList.add('region', 'r-' + R.region); const name = h(''); name.append(ja('span', '', R.name[0]), ' ' + R.name[1]); text.append(name, ...[].concat(R.intro).map((t, i) => p(t, i ? 'small' : ''))); const pic = el('div', 'kmini'); pic.append(mini.svg); head.append(text, pic, nav); box.append(head, body); mini.zoom(region.ids, false);
const key = R.id === 'kanto' ? 'kview' : R.id + '.view'; let view = Object.hasOwn(VIEW, store.get(key, '')) ? store.get(key, '') : Object.keys(VIEW)[0];
nav.append(...Object.entries(VIEW).map(([k, [t]]) => { const b = btn(t, () => { if (view === k) return; view = k; store.set(key, k); draw(); }); b.dataset.v = k; return b; }));
function draw() { ++now; L.stop(); nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); body.replaceChildren(...[].concat(VIEW[view][1]())); body.classList.remove('fresh'); void body.offsetWidth; body.classList.add('fresh'); }
draw();
};
