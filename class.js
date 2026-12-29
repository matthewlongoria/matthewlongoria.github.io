/* Kaiwa's Class tab: a course for people who like rules. class-lessons.js holds the text, class-tools.js builds verb forms and numbers. */
(() => { 'use strict';
const T = window.TUTOR, U = window.tutor, J = window.JTools, { el, btn, store, speak } = U, box = document.getElementById('class');
const ja = (tag, cls, t) => { const n = el(tag, cls, t); n.lang = 'ja'; return n; }, h = (t, k = 'h2') => el(k, '', t), card = (...n) => { const c = el('section', 'card'); c.append(...n); return c; };
// **bold**, {Japanese} and [a part you fill in] inside plain text
function rich(n, t) { t.split(/(\*\*.+?\*\*|\{.+?\}|\[.+?\])/).forEach(s => { if (!s) return; n.append(s.startsWith('**') ? el('b', '', s.slice(2, -2)) : s[0] === '{' ? ja('span', 'jaw', s.slice(1, -1)) : s[0] === '[' ? el('span', 'slot', s.slice(1, -1)) : s); }); return n; }
const p = (t, c) => rich(el('p', c), t), mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hasJa = s => /[ぁ-んァ-ヶ一-龯]/.test(s);

/* ---------- read the course ---------- */
const UNITS = [], CLASSES = [];
for (const l of window.JCLASS.trim().split('\n')) {
  const f = l.slice(2).split('|'), unit = UNITS[UNITS.length - 1], c = CLASSES[CLASSES.length - 1], r = c?.rules[c.rules.length - 1];
  if (l[0] === '#') UNITS.push({ n: UNITS.length + 1, t: f[0], jp: f[1], about: f[2], classes: [] });
  else if (l[0] === '=') { const x = { id: `${unit.n}.${unit.classes.length + 1}`, unit, t: f[0], goal: f[1], work: f[2], rules: [], qs: [] }; unit.classes.push(x); CLASSES.push(x); }
  else if (l[0] === 'R') c.rules.push({ id: `${c.id}.${c.rules.length + 1}`, text: f[0], form: f[1], why: f[2], ex: [] });
  else if (l[0] === 'E') r.ex.push({ jp: f[0], kana: f[1], en: f[2] });
  else if (l[0] === 'Q') c.qs.push({ q: f[0], o: f[1].split(';'), a: +f[2], why: f[3], from: c });
}
const RULES = CLASSES.flatMap(c => c.rules.map(r => ({ ...r, c }))), byId = id => CLASSES.find(c => c.id === id);
let prog = { done: [], tests: {}, ...store.get('class', {}) }; const save = () => store.set('class', prog);

/* ---------- small pieces ---------- */
function hear(x) { const b = el('button', 'cex'); b.type = 'button'; const w = el('span', 'cexj'); w.append(ja('b', '', x.jp)); if (hasJa(x.kana) && x.kana.replace(/ /g, '') !== x.jp) w.append(ja('span', 'kana', x.kana)); w.append(el('span', 'roma', T.romaji(x.kana))); b.append(w, el('span', 'cexe', x.en)); b.onclick = async () => { b.classList.add('on'); await speak(x.jp, x.kana, 'phrase', null); b.classList.remove('on'); }; return b; }
const pattern = t => { const d = el('div', 'patt'); t.split(' · ').forEach(s => { const x = rich(el('span'), s); if (hasJa(s)) x.lang = 'ja'; d.append(x); }); return d; };
const lights = n => { const row = el('div', 'lights'); row.setAttribute('aria-hidden', 'true'); row.append(...Array.from({ length: n }, () => el('i'))); return { el: row, set: (i, ok) => { row.children[i].className = ok ? 'ok' : 'no'; }, at: i => row.children[i].classList.add('at') }; };
function ruleCard(r, level = 'h3') {
  const d = el('article', 'rule'), t = el(level, 'rnum', 'Rule ' + r.id), s = p(r.text, 'rtext'), pt = pattern(r.form), ex = el('div', 'cexs'), order = store.get('class.first', 'rules'); ex.append(...r.ex.map(hear));
  const why = r.why ? p(r.why, 'rwhy') : ''; d.append(t, ...(order === 'rules' ? [s, pt, why, ex] : [ex, s, pt, why]).filter(Boolean)); d.dataset.rule = r.id; return d;
}
const maple = 'M-0.5 1.9Q-3.0 3.7 -7.4 5.4Q-4.5 1.7 -5.0 1.3Q-7.9 0.4 -15.1 -2.1Q-7.5 -2.6 -5.2 -2.9Q-7.8 -6.1 -12.5 -14.3Q-4.9 -8.6 -2.3 -6.2Q-2.0 -10.2 0.0 -20.0Q2.0 -10.2 2.3 -6.2Q4.9 -8.6 12.5 -14.3Q7.8 -6.1 5.2 -2.9Q7.5 -2.6 15.1 -2.1Q7.9 0.4 5.0 1.3Q4.5 1.7 7.4 5.4Q3.0 3.7 0.5 1.9z';
const refer = c => { const b = btn(`See class ${c.id}: ${c.t}`, () => open(c)); b.classList.add('ref'); return b; };

/* ---------- questions ---------- */
// Words for the ordering game: a tag sticks to the word before it, the way it does in speech
const TAGS = 'は が を に で へ と から まで の も や か ね よ な です でした ください ます'.split(' ');
function chunks(kana) { const out = []; for (const w of kana.trim().split(/\s+/)) { const bare = w.replace(/[。、？！]/g, ''); if (out.length && TAGS.includes(bare)) out[out.length - 1] += ' ' + w; else out.push(w); } return out; }
const canOrder = x => { const k = chunks(x.kana); return k.length >= 3 && k.length <= 6 && /[。？！]$/.test(x.jp); };
const orderQ = (x, from) => ({ kind: 'order', x, from }), listenQ = (x, pool, from) => ({ kind: 'listen', x, from, o: mix([x.en, ...mix([...new Set(pool.map(y => y.en))].filter(e => e !== x.en)).slice(0, 3)]) });
const exOf = cs => cs.flatMap(c => c.rules.flatMap(r => r.ex.map(x => ({ ...x, c }))));
function sheet(c) { // one class: its own questions, one to put in order, one to hear, and one from an earlier class
  const ex = exOf([c]), ord = mix(ex.filter(canOrder))[0], ear = mix(ex)[0], old = mix(CLASSES.filter(x => prog.done.includes(x.id) && x !== c).flatMap(x => x.qs))[0];
  return [...c.qs, ord && orderQ(ord, c), ear && listenQ(ear, exOf(c.unit.classes), c), old].filter(Boolean);
}
function test(u) { const ex = exOf(u.classes); return [...mix(u.classes.flatMap(c => c.qs)).slice(0, 6), ...mix(ex.filter(canOrder)).slice(0, 2).map(x => orderQ(x, x.c)), ...mix(ex).slice(0, 2).map(x => listenQ(x, ex, x.c))]; }

/* one question at a time. end(right, total) draws the last card */
function quiz(qs, end, note) {
  const c = card(), row = lights(qs.length); let i = 0, right = 0; c.classList.add('cquiz');
  const next = () => {
    if (i === qs.length) { c.replaceChildren(row.el, ...[].concat(end(right, qs.length))); return; }
    const q = qs[i], res = el('div'), body = el('div'); res.setAttribute('role', 'status'); row.at(i); let over = false;
    const done = (ok, text) => { over = true; row.set(i, ok); if (ok) right++; const a = el('div', 'answer'); a.append(p((ok ? '**Right.** ' : '**Not quite.** ') + text)); const act = el('div', 'actions'), n = btn(i + 1 === qs.length ? 'Finish' : 'Next', () => { i++; next(); }); n.className = ''; act.append(n); if (!ok && q.from && q.from !== at && note !== false) act.append(refer(q.from)); res.replaceChildren(a, act); n.focus({ preventScroll: true }); };
    const choose = (opts, good, why) => { const o = el('div', 'picks'); mix(opts.map((t, k) => [t, k])).forEach(([t, k]) => { const b = btn('', () => { if (over) return; b.classList.add(k === good ? 'right' : 'wrong'); if (k !== good) [...o.children].find(z => z.dataset.k === String(good)).classList.add('right'); done(k === good, why); }); b.dataset.k = k; rich(b, t); if (hasJa(t)) b.lang = 'ja'; o.append(b); }); return o; };
    if (q.kind === 'order') body.append(...order(q, done, () => over)); else if (q.kind === 'listen') { const say = btn('Play it again', () => speak(q.x.jp, q.x.kana, 'phrase', null)); body.append(h('What did you hear?', 'h3'), say, choose(q.o, q.o.indexOf(q.x.en), `{${q.x.jp}} ${T.romaji(q.x.kana)}`)); if (i) speak(q.x.jp, q.x.kana, 'phrase', null); }
    else { const t = rich(h('', 'h3'), q.q); if (q.say) { const say = btn('Hear it', () => speak(q.say[0], q.say[1], 'phrase', null)); body.append(t, say); } else body.append(t); body.append(choose(q.o, q.a, q.why)); }
    c.replaceChildren(row.el, el('p', 'small', `${i + 1} of ${qs.length}`), body, res);
  };
  next(); return c;
}
function order({ x }, done, over) { // tap the pieces into place
  const good = chunks(x.kana), bank = el('div', 'obank'), line = el('div', 'oline'), put = []; line.setAttribute('aria-label', 'Your sentence');
  let start = mix(good); while (start.join() === good.join()) start = mix(good); const bits = start.map(t => { const b = el('button', 'obit'); b.type = 'button'; b.append(ja('b', '', t.replace(/ /g, '')), el('span', '', T.romaji(t).toLowerCase())); b.onclick = () => { if (over()) return; if (line.contains(b)) { put.splice(put.indexOf(t), 1); bank.append(b); } else { put.push(t); line.append(b); } check.disabled = put.length !== good.length; }; return b; }); bank.append(...bits);
  const check = btn('Check', () => { if (over()) return; check.disabled = true; const same = put.join() === good.join(), loose = !same && put[put.length - 1] === good[good.length - 1] && good.slice(0, -1).every(g => / [をにでがはへと]$/.test(g)); speak(x.jp, x.kana, 'phrase', null); done(same || loose, same ? `{${x.jp}}` : loose ? `That works too: the tags keep the meaning. The usual order is {${x.jp}}` : `{${x.jp}}`); }); check.className = ''; check.disabled = true;
  return [h('Put it in order', 'h3'), p(`“${x.en}”`), line, bank, check];
}

/* ---------- the maple tree: eight branches for eight units, a leaf for every class ---------- */
let S0 = null; const speakKit = () => (S0 ||= window.JSpeak({ U, T, el, btn, ja, h, p, rich, card, mix, hear, lights, prog, save, byId, CLASSES, again: null }));
const MAPLE = window.JMAPLE.split('\n').map(l => { const [t, color, kana, hex, text, w] = l.split('|'); return { t, color, kana, hex, text, w: w.split('=').map(x => x.trim()) }; });
const PAD = [[112, 196], [196, 128], [300, 186], [330, 82], [430, 150], [540, 206], [548, 118], [446, 58]], RED = ['#c0302b', '#d1552c', '#e08a2e', '#a3202c', '#d8452c', '#e9a93a'], GREEN = ['#8fbf55', '#74a945', '#a7cf6d', '#5f9440'];
function tree() {
  const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), n = prog.done.length; s.setAttribute('viewBox', '0 0 640 330'); s.setAttribute('class', 'mtree'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `A Japanese maple. ${n} of its ${CLASSES.length} leaves have turned red.`);
  let seed = 7; const R = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); }, lf = (x, y, z, r, c, extra = '') => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)}) scale(${z.toFixed(2)})"><path d="${maple}" fill="${c}"${extra}/></g>`, next = CLASSES.find(c => !prog.done.includes(c.id));
  let wood = '<g fill="none" stroke="#5b4238" stroke-linecap="round"><path stroke-width="22" d="M318 330C322 288 300 262 316 226"/><path stroke-width="15" d="M316 232C330 196 352 176 356 140"/><path stroke-width="12" d="M316 236C286 206 246 196 214 178"/><path stroke-width="9" d="M352 178C396 170 436 176 470 200"/>', back = '', front = '';
  PAD.forEach(([x, y], i) => { const from = [[214, 178], [232, 186], [312, 236], [356, 142], [398, 172], [468, 200], [452, 190], [356, 146]][i]; wood += `<path stroke-width="6" d="M${from[0]} ${from[1]}Q${(from[0] + x) / 2} ${Math.min(from[1], y) + 6} ${x} ${y + 8}"/>`;
    const u = UNITS[i], done = u.classes.filter(c => prog.done.includes(c.id)).length / u.classes.length; for (let k = 0; k < 40; k++) { const a = R(0, 6.28), d = Math.sqrt(R(0, 1)); back += lf(x + Math.cos(a) * d * 74, y + Math.sin(a) * d * 27, R(.42, .74), R(-70, 70), k / 40 < done ? RED[k % 6] : GREEN[k % 4], ' opacity=".9"'); }
    u.classes.forEach((c, k) => { const m = u.classes.length, px = x - 56 + 112 * (k + .5) / m, py = y + (k % 2 ? 9 : -9), ok = prog.done.includes(c.id), sure = prog.can?.[c.id]; front += `<g class="mleaf${ok ? ' ok' : ''}${c === next ? ' next' : ''}" data-id="${c.id}"><title>${c.id} ${c.t}</title>${lf(px, py, 1.12, (k * 37) % 50 - 25, ok ? (sure === 0 ? '#eab04a' : RED[(i + k) % 5]) : c === next ? '#f3d14e' : '#6b9f3d', ` stroke="${ok ? '#7f1420' : '#3f6a26'}" stroke-width="1.100"`)}</g>`; }); });
  const ground = `<ellipse cx="320" cy="322" rx="230" ry="13" fill="#d9dfae"/>` + Array.from({ length: Math.min(26, 2 + n) }, (_, k) => lf(R(110, 530), R(315, 327), R(.4, .6), R(0, 360), n ? RED[k % 6] : GREEN[k % 4])).join('');
  s.innerHTML = ground + wood + '</g>' + back + front; s.addEventListener('click', e => { const g = e.target.closest('.mleaf'); if (g) open(byId(g.dataset.id)); }); return s;
}
// a unit's maple note: a bit of culture, a color with a name, and one word to keep
function note(u) { const m = MAPLE[u.n - 1], d = el('details', 'mnote'), s = el('summary'), dot = el('i'); dot.style.background = m.hex; s.append(dot, 'Maple note: ' + m.t); const col = el('p', 'mcolor'); col.append(ja('b', '', m.color), ` ${T.romaji(m.kana).toLowerCase()}, this unit’s color`); col.style.setProperty('--mc', m.hex); d.append(s, p(m.text), col, hear({ jp: m.w[0], kana: m.w[1], en: m.w[2] })); return d; }
// leaves drift down when a class is passed
function leaves() { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const w = el('div', 'mfall'); w.setAttribute('aria-hidden', 'true'); w.innerHTML = Array.from({ length: 26 }, (_, i) => `<svg viewBox="-22 -22 44 44" style="left:${Math.random() * 100}%;--d:${(Math.random() * 1.2).toFixed(2)}s;--t:${(2.8 + Math.random() * 2).toFixed(2)}s;--x:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;width:${20 + Math.random() * 22}px"><path d="${maple}" fill="${RED[i % 6]}"/></svg>`).join(''); document.body.append(w); setTimeout(() => w.remove(), 6500); }

/* ---------- a class ---------- */
function lesson(c) {
  const S = speakKit(), rulesFirst = store.get('class.first', 'rules') === 'rules';
  const i = CLASSES.indexOf(c), out = [], top = card(), nav = el('div', 'actions'), nxt = CLASSES[i + 1]; let place = el('div');
  top.append(el('p', 'small', `Unit ${c.unit.n}: ${c.unit.t}`), h(`Class ${c.id}  ${c.t}`), p('**Goal:** ' + c.goal)); const back = btn('All classes', () => { at = null; draw(); }); back.classList.add('ref'); top.append(back); out.push(top); const w = S.warm(c); if (w) out.push(w);
  const rules = card(h('The rules')); rules.append(...c.rules.map(r => ruleCard(r))); const talk = S.talk(c.id, { end: () => { const b = btn(rulesFirst ? 'On to practice' : 'On to the rules', () => (rulesFirst ? place : rules).scrollIntoView({ block: 'start', behavior: 'smooth' })); b.className = ''; return b; } }); out.push(...(rulesFirst ? [rules, talk] : [talk, rules]));
  const practice = () => { const q = quiz(sheet(c), (right, n) => { const ok = right / n >= .75; if (ok && !prog.done.includes(c.id)) { prog.done.push(c.id); save(); } if (ok) { U.did('class'); leaves(); window.palFeel?.('sparkle'); } const a = el('div', 'actions'), again = btn('Practice again', () => { place.replaceChildren(practice()); }); if (ok && nxt) { const go = btn(`Next: class ${nxt.id}`, () => open(nxt)); go.className = ''; a.append(go); } a.append(again); return [h(`${right} of ${n}`), p(ok ? (nxt ? 'Class passed. よくできました！' : 'That was the last class. よくできました！') : 'You need three out of four to pass. Read the rules once more, then try again. The questions change a little each time.'), a]; }); return q; };
  const start = card(h('Practice'), p('A few questions on these rules, one sentence to build, and one to hear.')), go = btn('Start practice', () => { place.replaceChildren(practice()); place.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); go.className = ''; start.append(go); place.append(start); out.push(place);
  const go2 = btn(`Talk with ${U.partner()}`, () => { if (U.busy()) return U.show('speak'); U.pick('custom'); document.getElementById('customWrap').hidden = false; document.getElementById('custom').value = `${c.work} Keep your sentences very short. Give the learner chances to: ${S.TALK[c.id].tasks.join('; ')}.`; }), todo = el('ul', 'tasks'); todo.append(...S.TALK[c.id].tasks.map(x => rich(el('li'), x.replace(/([぀-ヿ一-龯〜…]+(?:[ ]?[぀-ヿ一-龯…]+)*)/g, '{$1}')))); go2.className = '';
  const WT = { 1: 'people', 2: 'count', 3: 'verbs1', 4: 'adj1', 5: 'verbs3', 6: 'verbs4', 7: 'glue2', 8: 'staff' }[c.unit.n], wn = { people: 'People', count: 'Counting things', verbs1: 'Verbs you need first', adj1: 'Describing things', verbs3: 'Verbs for getting around', verbs4: 'Thinking and talking verbs', glue2: 'Words that join a chat together', staff: 'What staff will say to you' }[WT];
  if (WT) out.push(card(h('Words that go with this unit'), p(`Twenty words, five at a time: ${wn.toLowerCase()}.`), btn('Learn the words', async () => { await U.show('words'); window.WordsTab?.theme(window.WordsTab.THEMES.find(t => t.id === WT)); })));
  out.push(card(h('Now for real'), p(`${U.partner()} plays the other part, waits for you, and fixes one thing at a time. Try to do these three:`), todo, p('Do one and stop, or do all three. Mistakes here are the point.', 'small'), go2)); out.push(S.can(c)); if (nxt) { const b = btn(`Next: class ${nxt.id}, ${nxt.t}`, () => open(nxt)); out.push(card(b)); } return out;
}
function open(c) { S0?.stop(); view = 'course'; at = c; draw(); box.scrollIntoView({ block: 'start' }); const t = body.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } }

/* ---------- the course page ---------- */
function course() {
  if (at) return lesson(at); const n = prog.done.length, next = CLASSES.find(c => !prog.done.includes(c.id)), top = card(), a = el('div', 'actions'), bar = el('div', 'cbar'), fill = el('i'); fill.style.width = n / CLASSES.length * 100 + '%'; bar.append(fill); bar.setAttribute('role', 'img'); bar.setAttribute('aria-label', `${n} of ${CLASSES.length} classes passed`);
  top.classList.add('ctree'); top.append(tree(), h(n ? 'Welcome back to class' : 'Learn it like a class'), p(n ? `You’ve passed ${n} of ${CLASSES.length} classes.` : `${UNITS.length} units, ${CLASSES.length} short classes, ${RULES.length} numbered rules. Every class has a real conversation you listen to, copy and then take part in, a few numbered rules, a short practice, and a talk with ${U.partner()}. Each class you pass turns a leaf on the tree red.`), bar);
  if (next) { const b = btn(n ? `Continue: class ${next.id}, ${next.t}` : 'Start with class 1.1', () => open(next)); b.className = ''; a.append(b); } if (!n) a.append(btn('I know some already', () => { body.replaceChildren(placement()); })); top.append(a);
  const how = el('div', 'chowto'), first = store.get('class.first', 'rules'); [['rules', 'Start with the rules'], ['examples', 'Start with the talking']].forEach(([k, t]) => { const b = btn(t, () => { store.set('class.first', k); draw(); }); b.setAttribute('aria-pressed', first === k); how.append(b); }); const big = btn('Bigger text', () => { store.set('class.big', !store.get('class.big', false)); draw(); }); big.setAttribute('aria-pressed', store.get('class.big', false)); how.append(big); how.className = 'chips chowto'; top.append(how);
  const units = UNITS.map(u => { const d = card(), all = u.classes.every(c => prog.done.includes(c.id)), score = prog.tests[u.n], head = h(`Unit ${u.n}  ${u.t}`); head.append(' ', ja('span', 'uj', u.jp)); const ul = el('ol', 'clist');
    ul.append(...u.classes.map(c => { const li = el('li'), b = el('button'), ok = prog.done.includes(c.id); b.type = 'button'; b.className = ok ? 'ok' : ''; b.append(el('span', 'cn', c.id), el('b', '', c.t), el('span', 'cg', c.goal)); b.onclick = () => open(c); if (ok) b.setAttribute('aria-label', `Class ${c.id}, ${c.t}, passed`); li.append(b); return li; }));
    const t = btn(score >= 8 ? `Take the unit test again (best: ${score} of 10)` : 'Take the unit test', () => { body.replaceChildren(card(el('p', 'small', `Unit ${u.n}: ${u.t}`), h('Unit test'), p('Ten questions. Eight right is a pass.')), quiz(test(u), (right, n) => { prog.tests[u.n] = Math.max(prog.tests[u.n] || 0, right); save(); U.did('class'); const pass = right >= 8, b = btn('Back to the course', () => { at = null; draw(); }); b.className = ''; const a = el('div', 'actions'); a.append(b, btn('Take it again', () => { t.click(); })); return [...(pass ? [stamp('合格')] : []), h(`${right} of ${n}`), p(pass ? `You passed Unit ${u.n}. The stamp says {合格}, gōkaku: “pass.”` : 'Not yet. The button under each miss took you to the class that covers it. Go through those, then come back.'), a]; })); box.scrollIntoView({ block: 'start' }); });
    d.append(head, p(u.about), ul, t, note(u)); if (score >= 8) d.prepend(stamp('合格')); d.classList.toggle('udone', all); return d; });
  const passed = UNITS.every(u => prog.tests[u.n] >= 8); return [top, ...(passed ? [card(stamp('修了'), h('Course complete'), p('You passed all eight unit tests. {修了}, shūryō, means you finished the course. Now go and use it on real people.'))] : []), ...units];
}
const stamp = t => { const s = ja('span', 'hanko', t); s.setAttribute('role', 'img'); s.setAttribute('aria-label', t === '合格' ? 'Passed' : 'Finished'); return s; };
function placement() { // two questions from each unit; the first unit with a miss is the place to start
  const qs = UNITS.flatMap(u => mix(u.classes.flatMap(c => c.qs)).slice(0, 2)), miss = [];
  let k = 0; const wrap = qs.map(q => ({ ...q, unit: q.from.unit.n })); const w = quiz(wrap, right => { const row = [...w.querySelectorAll('.lights i')]; row.forEach((n, i) => { if (!n.classList.contains('ok')) miss.push(wrap[i].unit); }); const u = UNITS[(miss.length ? Math.min(...miss) : 8) - 1], b = btn(`Go to unit ${u.n}: ${u.t}`, () => open(u.classes[0])); b.className = ''; const a = el('div', 'actions'); a.append(b, btn('See the whole course', () => draw())); return [h(`${right} of ${wrap.length}`), p(miss.length ? `Your first miss was in unit ${u.n}. That’s a good place to start.` : 'You didn’t miss any. Try the last unit, or take the unit tests.'), a]; }, false); return w;
}

/* ---------- the rule book ---------- */
function book() {
  const top = card(h('The rule book'), p(`All ${RULES.length} rules in one place. Search in English or Japanese, or by number.`)), find = el('input'), list = el('div', 'qlist'), jump = el('div', 'chips'); find.type = 'search'; find.placeholder = 'Search: because, て-form, 5.1…'; find.setAttribute('aria-label', 'Search the rules'); top.append(find, jump); let unit = Number(store.get('class.unit', 1)) || 1;
  const fill = () => { const q = find.value.trim().toLowerCase(), hit = r => !q || r.id.startsWith(q) || [r.text, r.form, r.why, r.c.t, ...r.ex.flatMap(x => [x.jp, x.kana, x.en, T.romaji(x.kana)])].join(' ').replace(/[{}*[\]]/g, '').toLowerCase().includes(q), rs = RULES.filter(r => (q ? hit(r) : r.c.unit.n === unit)); [...jump.children].forEach(b => b.setAttribute('aria-pressed', !q && +b.dataset.u === unit));
    const groups = new Map(); rs.slice(0, 40).forEach(r => { if (!groups.has(r.c)) groups.set(r.c, []); groups.get(r.c).push(r); }); list.replaceChildren(...(rs.length ? [...groups].map(([c, l]) => { const d = card(h(`${c.id}  ${c.t}`)); d.append(...l.map(r => ruleCard(r)), refer(c)); return d; }) : [card(p('No rule matches that. Try a shorter word.'))])); if (rs.length > 40) list.append(card(p(`${rs.length - 40} more match. Add a word to narrow it down.`))); };
  jump.append(...UNITS.map(u => { const b = btn(`${u.n}. ${u.t}`, () => { unit = u.n; store.set('class.unit', unit); find.value = ''; fill(); }); b.dataset.u = u.n; return b; })); const prints = el('div', 'actions'), print = (us, t) => { const pg = el('div', ''); pg.id = 'paper'; pg.append(h('Kaiwa: the rules of Japanese' + t, 'h1'), ...us.flatMap(u => [h(`Unit ${u.n}  ${u.t}`), ...u.classes.flatMap(c => [h(`${c.id}  ${c.t}`, 'h3'), ...c.rules.map(r => { const d = el('div', 'prule'); d.append(rich(el('p'), `**${r.id}** ${r.text}`), pattern(r.form)); if (r.why) d.append(p(r.why)); r.ex.forEach(x => { const e = el('p', 'pex'); e.append(ja('b', '', x.jp), `  ${T.romaji(x.kana)}  `, el('i', '', x.en)); d.append(e); }); return d; })])]), p('Matthew Longoria, M. Eng., EIT. Field & Signal, fieldandsignal.tech/kaiwa.html')); document.getElementById('paper')?.remove(); document.body.append(pg); addEventListener('afterprint', () => addEventListener('pointerdown', () => pg.remove(), { once: true }), { once: true }); /* not sooner: iPhones may still be drawing the preview */ window.print(); };
  prints.append(btn('Print this unit', () => { const u = UNITS[unit - 1]; print([u], `, unit ${u.n}`); }), btn('Print every rule', () => print(UNITS, ''))); top.append(prints);
  let due = 0; find.oninput = () => { clearTimeout(due); due = setTimeout(fill, 150); }; fill(); return [top, list];
}

/* ---------- the verb machine ---------- */
function verbs() {
  const top = card(h('The verb machine'), p('Pick a verb, and see every form with the rule that makes it. Or type any verb in hiragana, in its dictionary form.')), find = el('input'), pick = el('div', 'chips jwords'), out = el('div'); find.lang = 'ja'; find.placeholder = 'のむ, たべる, or English: drink'; find.setAttribute('aria-label', 'Find a verb'); top.append(find, pick); let now = J.VERBS.find(v => v.jp === store.get('class.verb', '飲む')) || J.VERBS[1];
  const show = v => { now = v; if (!v.byRule) store.set('class.verb', v.jp); [...pick.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v.jp)); const c = card(), t = h(''); t.append(ja('span', '', v.jp), ` ${T.romaji(v.kana).toLowerCase()}`); if (v.en) t.append(`, ${v.en}`); c.append(t, p(`**Group ${v.g}.** ${J.whyGroup(v)}`)); if (v.byRule) c.append(p('This one isn’t on my list, so I sorted it by the rule. If it’s one of the exceptions in Rule 3.1.5, it would really be Group 1.', 'small'));
    const l = el('div', 'forms'); l.append(...J.formsOf(v).map(([k, name, means]) => { const [jp, kana, why] = J.conj(v, k), d = el('div', 'form'), b = el('button', 'cex'); b.type = 'button'; const w = el('span', 'cexj'); w.append(ja('b', '', jp), el('span', 'roma', T.romaji(kana).toLowerCase())); b.append(w); b.onclick = async () => { b.classList.add('on'); await speak(jp, kana, 'letter', null); b.classList.remove('on'); }; const a = el('div', 'fname'); a.append(el('b', '', name), el('span', '', means)); d.append(a, b, p(why, 'small')); return d; })); c.append(l); out.replaceChildren(c); };
  const fill = q => { const s = q.trim().toLowerCase(), hit = s ? J.VERBS.filter(v => v.jp.startsWith(s) || v.kana.startsWith(s) || v.en.includes(s) || T.romaji(v.kana).toLowerCase().startsWith(s)) : J.VERBS.slice(0, 24); pick.replaceChildren(...hit.slice(0, 24).map(v => { const b = btn('', () => show(v)); b.dataset.v = v.jp; b.append(ja('b', '', v.jp), ' ' + v.en); b.setAttribute('aria-pressed', v.jp === now.jp); return b; })); const g = s && !hit.length && J.guess(q); if (g) show(g); else if (s && hit.length === 1) show(hit[0]); else if (s && !hit.length) pick.replaceChildren(p('Type the whole verb in hiragana, ending in an u sound, such as あらう.', 'small')); };
  find.oninput = () => fill(find.value); fill(''); show(now); return [top, out];
}

/* ---------- the number lab ---------- */
function numbers() {
  const c = card(h('Read any number'), p('Type a price or any number up to 99,999,999.')), n = el('input'), out = el('div', 'nout'); n.type = 'text'; n.inputMode = 'numeric'; n.value = '3860'; n.maxLength = 11; n.setAttribute('aria-label', 'A number'); n.id = 'labNum'; c.append(n, out);
  const show = () => { const v = Math.min(99999999, parseInt(n.value.replace(/\D/g, '') || '0', 10)), r = J.number(v), row = el('div', 'nparts'); row.append(...r.parts.map(([val, k, note]) => { const b = el('button', 'npart' + (note ? ' odd' : '')); b.type = 'button'; b.append(el('b', '', val.toLocaleString('en-US')), ja('span', '', k), el('i', '', T.romaji(k).toLowerCase())); if (note) b.append(el('em', '', note)); b.onclick = () => speak(k, '', 'letter', null); return b; })); const yen = r.kana.replace(/よん$/, 'よ') + 'えん', full = el('p', 'nfull'); full.append(ja('b', '', r.kanji + '円'), ` ${T.romaji(yen).toLowerCase()}`); out.replaceChildren(row, full, btn('Hear it as a price', () => speak(yen, yen, 'phrase', null))); }; n.oninput = show; show();
  const clock = card(h('Read a clock and a calendar')), tm = el('input'), dt = el('input'), o1 = el('div', 'nout'), o2 = el('div', 'nout'), l1 = el('label', '', 'Time'), l2 = el('label', '', 'Date'); tm.type = 'time'; tm.value = '16:40'; dt.type = 'date'; dt.value = new Date().toLocaleDateString('en-CA'); tm.id = 'labTime'; dt.id = 'labDate'; l1.htmlFor = tm.id; l2.htmlFor = dt.id;
  const line = (o, jp, kana, note) => { o.replaceChildren(hear({ jp, kana, en: note })); };
  const t1 = () => { const [a, b] = (tm.value || '0:0').split(':').map(Number), h12 = a % 12 || 12, pm = a >= 12, odd = [4, 7, 9].includes(h12) ? `${h12} o’clock is one of the three irregular hours.` : ''; line(o1, `${pm ? '午後' : '午前'}${a % 12}時${b ? b + '分' : ''}`, `${pm ? 'ごご' : 'ごぜん'} ${J.hour(a % 12)} ${J.minute(b)}`.trim(), odd || (a % 12 === 0 ? 'Noon and midnight are the zero hour, れいじ. People also say 正午, しょうご, for noon.' : 'A regular hour: number plus じ.')); };
  const t2 = () => { const [, m, d] = (dt.value || '2027-01-01').split('-').map(Number); line(o2, `${m}月${d}日`, `${J.month(m)} ${J.day(d)}`, (d <= 10 || [14, 20, 24].includes(d) ? 'An irregular day. The first ten, 14, 20 and 24 have their own names.' : 'A regular day: number plus にち.') + ([4, 7, 9].includes(m) ? ' The month uses し, しち or く, not よん, なな or きゅう.' : '')); }; tm.oninput = t1; dt.oninput = t2; t1(); t2(); clock.append(l1, tm, o1, l2, dt, o2);
  const cnt = card(h('Counters'), p('The sound changes look random and aren’t. Pick a counter and look at which numbers change.')), ch = el('div', 'chips jwords'), o3 = el('div'); const count = x => { [...ch.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.c === x[0])); const g = el('div', 'cgrid'); g.append(...Array.from({ length: 10 }, (_, i) => { const [k, odd] = J.counted(x, i + 1), b = el('button', odd ? 'odd' : ''); b.type = 'button'; b.append(el('b', '', String(i + 1)), ja('span', '', k), el('i', '', T.romaji(k).toLowerCase())); b.onclick = () => speak(k, '', 'letter', null); return b; })); o3.replaceChildren(p(`**${x[0]}** counts ${x[2]}. ${J.RULE[x[3]]}`), g, p('The shaded ones are the ones to learn.', 'small')); };
  ch.append(...J.COUNT.map(x => { const b = btn('', () => count(x)); b.dataset.c = x[0]; b.append(ja('b', '', x[0]), ' ' + x[2].split(/[,:]/)[0]); return b; })); cnt.append(ch, o3); count(J.COUNT[3]);
  const ear = card(h('How much was that?'), p('Hear a price, then pick it. This is the one to do before any trip to a shop.')), go = btn('Start', () => { ear.replaceWith(quiz(prices(), (r, k) => { const a = el('div', 'actions'), b = btn('Again', () => { draw(); }); a.append(b); return [h(`${r} of ${k}`), p(r > 6 ? 'You could work a cash register.' : 'Prices come fast at first. Listen for ひゃく and せん, then the numbers in front of them.'), a]; }, false)); }); go.className = ''; ear.append(go); return [c, ear, cnt, clock];
}
const yenOf = n => { const k = J.number(n).kana.replace(/よん$/, 'よ') + 'えん'; return [k, k]; };
function prices() { return Array.from({ length: 8 }, () => { const base = [100, 1000, 1000, 10000][Math.floor(Math.random() * 4)], n = Math.max(110, Math.round(base * (1 + Math.random() * 8.8) / 10) * 10), set = new Set([n]), dig = String(n).split(''); let guard = 0; while (set.size < 4 && guard++ < 200) { const d = [...dig], i = Math.floor(Math.random() * (d.length - 1)); d[i] = String(1 + Math.floor(Math.random() * 9)); set.add(+d.join('')); } while (set.size < 4) set.add(n + set.size * 10); const o = [...set].map(x => '¥' + x.toLocaleString('en-US')); return { q: 'How much is it?', say: yenOf(n), o, a: 0, why: `${T.romaji(yenOf(n)[0]).toLowerCase()}`, auto: true }; }); }

/* ---------- drills ---------- */
// sentence | the tag that belongs | others to offer | why | class
const GAPS = `すし__食べます。|を|が に|Sushi is what you eat.|3.3
駅__会いましょう。|で|に を|Meeting is an action, and it happens at the station.|3.3
京都__行きます。|に|で を|Kyoto is the goal.|3.3
電車__行きます。|で|に を|The train is the means.|3.3
電車__乗ります。|に|で を|You get onto the train.|3.3
七時__起きます。|に|で が|A clock time takes に.|2.4
猫__好きです。|が|を に|Liking takes が.|4.3
日本語__分かりますか？|が|を で|Understanding takes が.|4.3
机の上__本があります。|に|で を|Where something exists takes に.|2.2
図書館__勉強します。|で|に を|Studying is an action.|3.3
友だち__映画を見ました。|と|を に|With a friend.|3.3
友だち__会います。|に|を で|会う always takes に for the person.|3.3
九時__五時まで働きます。|から|に で|From nine.|3.3
これは父__カメラです。|の|が は|My father’s camera.|1.4
はし__食べます。|で|を に|Chopsticks are the tool.|3.3
東京__住んでいます。|に|で を|Living is a state in a place.|5.4
水__ほしいです。|が|を に|ほしい takes が.|3.5
東京は大阪__大きいです。|より|ほど から|より is “than.”|4.5
おいしい__思います。|と|を が|と closes the thought.|6.3
ここ__写真を撮ってもいいですか？|で|に を|Taking a photo is an action here.|5.3
パン__卵を買いました。|と|の に|And, for a full list.|1.4
兄__学生です。私__学生です。 (me too)|も|は が|も means also. It goes in the second blank, and here in both.|1.4`.split('\n').slice(0, 21).map(l => { const [s, a, o, why, id] = l.split('|'); return { s, a, o: [a, ...o.split(' ')], why, id }; });
const ADJ = `高い|たかい|i|expensive
安い|やすい|i|cheap
おいしい|おいしい|i|delicious
寒い|さむい|i|cold
楽しい|たのしい|i|fun
いい|いい|i|good
大きい|おおきい|i|big
新しい|あたらしい|i|new
静か|しずか|na|quiet
きれい|きれい|na|pretty
有名|ゆうめい|na|famous
便利|べんり|na|convenient
元気|げんき|na|lively
簡単|かんたん|na|easy`.split('\n').map(l => { const [jp, kana, g, en] = l.split('|'); return { jp, g, en }; });
function adj(x, f) { const stem = x.jp === 'いい' ? 'よ' : x.jp.slice(0, -1), I = { not: stem + 'くないです', was: stem + 'かったです', wasnt: stem + 'くなかったです', noun: x.jp + ' + noun', adv: stem + 'く' }, N = { not: x.jp + 'じゃないです', was: x.jp + 'でした', wasnt: x.jp + 'じゃなかったです', noun: x.jp + 'な + noun', adv: x.jp + 'に' }; const cut = x.jp.endsWith('い') ? x.jp.slice(0, -1) : x.jp; const badI = { not: x.jp + 'じゃないです', was: x.jp + 'でした', wasnt: x.jp + 'じゃなかったです', noun: x.jp + 'な + noun', adv: x.jp + 'に' }, badN = { not: cut + 'くないです', was: cut + 'かったです', wasnt: cut + 'くなかったです', noun: x.jp + 'い + noun', adv: cut + 'く' }; return x.g === 'i' ? [I[f], badI[f]] : [N[f], badN[f]]; }
const DRILL = {
  groups: ['Verb groups', () => mix(J.VERBS).slice(0, 10).map(v => ({ q: `{${v.jp}} (${T.romaji(v.kana).toLowerCase()}), ${v.en}`, o: ['Group 1', 'Group 2', 'Group 3'], a: v.g - 1, why: J.whyGroup(v), from: byId('3.1') }))],
  forms: ['Verb forms', () => { const want = ['masu', 'masen', 'mashita', 'te', 'nai', 'ta', 'tai', 'can']; return mix(J.VERBS.filter(v => v.jp !== 'ある' && v.jp !== '分かる' && v.jp !== '知る')).slice(0, 10).map((v, i) => { const f = want[i % want.length], F = J.FORMS.find(x => x[0] === f), good = J.conj(v, f), wrong = new Set(); for (const g of [1, 2]) if (g !== v.g && v.g !== 3 && (g === 1 || v.jp.length > 1)) { const y = { ...v, g }; if (g === 1 && !v.jp.endsWith('る')) continue; wrong.add(J.conj(y, f)[0]); } for (const k of mix(want.concat('mashita', 'nakatta', 'masendeshita'))) { if (wrong.size > 2) break; wrong.add(J.conj(v, k)[0]); } wrong.delete(good[0]); const o = [good[0], ...[...wrong].slice(0, 3)]; return { q: `{${v.jp}} (${v.en}) → ${F[1].toLowerCase()}: “${F[2]}”`, o, a: 0, why: good[2], from: byId({ masu: '3.2', masen: '3.2', mashita: '3.2', te: '5.1', nai: '6.1', ta: '5.1', tai: '3.5', can: '7.4' }[f]) }; }); }],
  tags: ['Particles', () => mix(GAPS).slice(0, 10).map(g => ({ q: `{${g.s.replace('__', ' ＿＿ ')}}`, o: g.o, a: 0, why: g.why, from: byId(g.id) }))],
  adj: ['Adjectives', () => mix(ADJ).slice(0, 10).map((x, i) => { const f = ['not', 'was', 'wasnt', 'noun', 'adv'][i % 5], [g, b] = adj(x, f); return { q: `{${x.jp}} (${x.en}) → ${{ not: 'isn’t', was: 'was', wasnt: 'wasn’t', noun: 'before a noun', adv: 'as an adverb' }[f]}`, o: [g, b], a: 0, why: x.g === 'i' ? (x.jp === 'いい' ? '{いい} changes as {よい}.' : `{${x.jp}} is an い-adjective, so the {い} itself changes.`) : `{${x.jp}} is a な-adjective, so it works like a noun.`, from: byId(f === 'adv' ? '4.4' : x.g === 'i' ? '4.1' : '4.2') }; })],
  order: ['Word order', () => mix(exOf(CLASSES).filter(canOrder)).slice(0, 8).map(x => orderQ(x, x.c))],
  ears: ['Listening', () => { const all = exOf(CLASSES).filter(x => /[。？！]$/.test(x.jp)); return mix(all).slice(0, 8).map(x => listenQ(x, all, x.c)); }],
  mixed: ['A bit of everything', () => mix(['groups', 'forms', 'tags', 'adj'].flatMap(k => DRILL[k][1]().slice(0, 2)).concat(DRILL.order[1]().slice(0, 1), DRILL.ears[1]().slice(0, 1)))]
};
function drills() {
  const top = card(h('Drills'), p('Ten quick ones at a time, new every round. Miss one and it tells you which class has the rule.')), ch = el('div', 'chips'), out = el('div'); let on = store.get('class.drill', 'groups'); if (!DRILL[on]) on = 'groups';
  const run = k => { on = k; store.set('class.drill', k); [...ch.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); out.replaceChildren(quiz(DRILL[k][1](), (r, n) => { U.did('class'); const b = btn('Another round', () => run(k)); b.className = ''; const a = el('div', 'actions'); a.append(b); return [h(`${r} of ${n}`), p(r === n ? '完璧！ Perfect.' : r >= n * .7 ? 'Good. A few more rounds and it’ll be automatic.' : 'Open the class it pointed to, then come back for another round.'), a]; })); };
  ch.append(...Object.entries(DRILL).map(([k, [t]]) => { const b = btn(t, () => run(k)); b.dataset.k = k; return b; })); top.append(ch); run(on); return [top, out];
}

/* ---------- common mistakes ---------- */
function mistakes() {
  const list = window.JFIX.split('\n').map(l => l.split('|')), c = card(h('Mistakes English speakers make'), p('Every one of these comes from an English habit. Learn the reason and you’ll catch yourself.'));
  c.append(...list.map(([bad, good, kana, en, why, id]) => { const d = el('div', 'dicho fixit'), w = el('p', 'bad'); w.append(el('span', '', '✕ '), ja('span', '', bad)); d.append(w, hear({ jp: good, kana, en }), p(why), refer(byId(id))); return d; })); return [c];
}

/* ---------- the page ---------- */
const VIEW = { course: ['Course', course], talk: ['Confidence', () => speakKit().confidence(open)], pair: ['Together', () => pairKit().view()], book: ['Rule book', book], verbs: ['Verb machine', verbs], numbers: ['Number lab', numbers], drills: ['Drills', drills], fix: ['Mistakes', mistakes] };
const head = el('section', 'card chead'), nav = el('div', 'chips'), body = el('div', 'qbody'), t0 = h(''); t0.append(ja('span', '', '授業'), ' Class'); head.append(t0, p('A course that gets you talking: listen, copy, take your part, and know the rule behind it.'), nav); box.append(head, body);
let view = Object.hasOwn(VIEW, store.get('class.view', '')) ? store.get('class.view', '') : 'course', at = null;
nav.append(...Object.entries(VIEW).map(([k, [t]]) => { const b = btn(t, () => { view = k; at = null; store.set('class.view', k); draw(); }); b.dataset.v = k; return b; }));
function draw() { S0?.stop(); P0?.close(); U.hush(); box.classList.toggle('big', store.get('class.big', false) === true); nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); body.replaceChildren(...VIEW[view][1]()); body.classList.remove('fresh'); void body.offsetWidth; body.classList.add('fresh'); dispatchEvent(new Event('palplace')); }
let P0 = null; const pairKit = () => (P0 ||= window.JPair({ U, T, el, btn, ja, h, p, rich, card, mix, store, prog, save, CLASSES, TALK: speakKit().TALK, DRILL, prices }));
window.JClass = { pair: () => pairKit(), open: id => { const c = byId(id); if (c) open(c); }, CLASSES, UNITS, RULES, DRILL, GAPS, prices, quiz, chunks };
draw();
})();
