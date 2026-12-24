/* A tab for one region's way of talking, next to the standard: Québec in Causette, South Texas in Plática, Lisbon in Papo.
   Plática's Nahuatl tab uses it too, with read (respells a word for a Spanish voice), art, tabs, quiz and ask.
   more adds views of its own: { key: [name, tools => [cards]] }. sources lists where the words were checked.
   The page's word file calls regionTab({ … }) with its lists. Every entry is [English, there, standard, note]. */
window.regionTab = R => { 'use strict';
const U = window.tutor, { el, btn } = U, box = document.getElementById(R.id), H = R.home, A = R.away;
let now = 0; const word = (t, l = H.locale) => { const n = el('b', '', t.replace(/ (?=[?!])/g, R.id === 'quebec' ? '\u00a0' : ' ')); n.lang = l; return n; };
const say = (b, text, home) => { b.type = 'button'; b.addEventListener('click', async () => { const me = ++now; box.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); await U.speak(home && R.read ? R.read(text) : text, '', /\s/.test(text) ? 'phrase' : 'letter', home ? R.voice : null); if (me === now) b.classList.remove('on'); }); return b; };
const side = (text, home) => { const b = say(el('button', 'side ' + (home ? 'qc' : 'pa')), text, home); b.append(word(text, home ? H.locale : A.locale)); b.setAttribute('aria-label', `${text}, ${home ? H.name : A.name}`); return b; };
const card = (...n) => { const c = el('section', 'card'); c.append(...n); return c; }, h = t => el('h2', '', t), p = (t, c) => el('p', c || '', t);
const key = () => { const k = el('div', 'dkey'); k.setAttribute('aria-hidden', 'true'); k.append(...[H, A].map(x => { const s = el('span'), i = el('i', 'tag'); i.style.setProperty('--f', `url(${x.flag})`); s.append(i, x.name); return s; })); return k; };
function group([name, about, list]) {
  const ul = el('ul', 'duo'); ul.append(...list.map(([en, there, std, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: R.saveAway ? std : there, kana: '', en, ...(R.voice && { v: R.voice.lang }) })); li.append(top, side(there, 1), side(std)); if (note) li.append(p(note, 'small')); return li; }));
  return card(h(name), ...(about ? [p(about)] : []), key(), ul);
}
const table = (heads, rows) => { const w = el('div', 'qscroll'), t = el('table'), r = el('tr'); r.append(...heads.map(x => { const c = el('th', '', x); c.scope = 'col'; return c; })); t.append(r, ...rows); w.append(t); return w; };
const cells = (...c) => { const r = el('tr'); r.append(...c.map(x => { const d = el('td'); d.append(x); return d; })); return r; };
const hear = text => { const b = say(el('button', 'hear'), text, 1); b.append(word(text)); return b; };
const chips = list => { const c = el('div', 'chips'); c.append(...list.map(hear)); return c; };

const KIT = { card, h, p, table, cells, word, hear, chips, group, el, btn, say };
const VIEW = {
  words: ['Words', () => R.words.map(group)], lines: ['Phrases', () => R.lines.map(group)],
  ...Object.fromEntries(Object.entries(R.more || {}).map(([k, [t, f]]) => [k, [t, () => f(KIT)]])),
  sounds: ['Sounds', () => [card(h('What your ear will notice'), p(R.ear || 'Tap a word to hear it. These voices speak carefully. Real conversations go further.'), ...R.sounds.flatMap(([t, about, w]) => [el('h3', '', t), p(about), chips(w)]))]],
  grammar: ['Grammar', () => [...R.grammar(KIT), ...(R.sources ? [sources()] : [])]],
  quiz: ['Quiz', () => [quiz()]]
};
function sources() { const u = el('ul', 'srcs'); u.append(...R.sources.map(([t, url, about]) => { const li = el('li'), a = el('a', '', t); a.href = url; a.rel = 'noopener'; li.append(a, about ? ' ' + about : ''); return li; })); return card(h('Where to read more'), p('Local word lists, forums and references for going further. Speech changes from town to town, so if yours says it differently, yours isn’t wrong.'), u); }
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quiz() {
  const c = card(), sets = R.quiz ? [R.quiz] : [R.words, R.lines].map(s => s.flatMap(g => g[2])), q = mix(sets.flat()).slice(0, 8); let i = 0, right = 0;
  const next = () => {
    if (i === q.length) { c.replaceChildren(h(`${right} of ${q.length}`), p(R.cheers[right === q.length ? 0 : right > 4 ? 1 : 2]), btn('Another round', () => { c.replaceWith(quiz()); })); return; }
    const x = q[i], opts = el('div', 'picks'), res = el('div'); let over = false; res.setAttribute('role', 'status');
    mix([x, ...mix(sets.find(s => s.includes(x)).filter(y => y[0] !== x[0])).slice(0, 3)]).forEach(y => opts.append(btn(y[0], e => { if (over) return; over = true; const ok = y === x, me = e.currentTarget; me.classList.add(ok ? 'right' : 'wrong'); if (ok) right++; else [...opts.children].find(b => b.textContent === x[0]).classList.add('right');
      const a = el('div', 'answer'), s = p(`In ${A.name}: `), n = btn(i + 1 === q.length ? 'See your score' : 'Next', () => { i++; next(); }), d = el('div', 'actions'); s.append(word(x[2], A.locale)); a.append(s); if (x[3]) a.append(p(x[3], 'small')); n.className = ''; d.append(n); res.append(a, d); n.focus({ preventScroll: true }); })));
    c.replaceChildren(p(`${i + 1} of ${q.length}`, 'small'), h(R.ask || `What does this mean in ${H.name}?`), side(x[1], 1), opts, res);
  };
  next(); return c;
}

/* ---------- page ---------- */
const head = el('section', 'card qhead'), post = el('div', 'qpost'), pole = el('div', 'pole'), nav = el('div', 'chips'), body = el('div', 'qbody'), voice = el('p', 'small');
if (R.art) { const i = el('img', 'art'); i.src = R.art; i.alt = ''; post.append(i); } else { pole.dataset.flag = H.flag; pole.dataset.ratio = '1.5'; post.append(pole); } post.setAttribute('aria-hidden', 'true');
const text = el('div'); text.append(h(R.title), p(R.intro), voice); box.classList.add('region');
head.append(text, post, nav); box.append(head, body); window.plantFlags?.(head);
let view = Object.hasOwn(VIEW, U.store.get('qview', '')) ? U.store.get('qview', '') : 'words';
nav.append(...Object.entries(VIEW).map(([k, [t]]) => { const b = btn(R.tabs?.[k] || t, () => { view = k; U.store.set('qview', k); draw(); }); b.dataset.v = k; return b; }));
function draw() { ++now; nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); body.replaceChildren(...VIEW[view][1]()); }
function note() { voice.hidden = !R.note; if (R.note) voice.textContent = R.voice ? R.note(U.accent(R.voice), U.deviceVoice(R.voice.locale)) : R.note(); }
addEventListener('voice', note); window.speechSynthesis?.addEventListener?.('voiceschanged', () => setTimeout(note)); box.addEventListener('shown', note); draw(); note();
};
