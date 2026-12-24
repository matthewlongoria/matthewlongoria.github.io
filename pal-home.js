/* Living with the animal on the start page: it greets you by the time of day, eats treats, plays a hand game, dresses up, and slowly becomes your friend.
   Everything it says is a real phrase in the language of the page: tap the bubble to hear it. Its words are in window.PAL (life). Friendship is kept in this browser. */
(() => { 'use strict';
const A = window.PAL, L = A.life, B = window.PALBOX, U = window.tutor, T = window.TUTOR; if (!L || !B?.home) return;
const { el, store } = U, { box, home } = B, any = a => a[Math.floor(Math.random() * a.length)], loc = n => { n.lang = T.locale; return n; };
let me = { pts: 0, wear: 'auto', got: {}, day: '', seen: 0, ...store.get('pal', {}) }; const keep = () => store.set('pal', me), LEVEL = [0, 12, 40, 100, 200], CAP = { pet: 5, treat: 6, game: 6, talk: 12, study: 18 };
const rank = () => LEVEL.filter(x => me.pts >= x).length - 1;

/* ---------- the speech bubble ---------- */
const bub = el('button', 'palsay'); bub.type = 'button'; bub.hidden = true; box.append(bub); let hide = 0, last = null;
const gone = () => { bub.hidden = true; B.aside(false); }, speak = l => U.speak(l[0], T.romaji ? l[1] || l[0] : '', 'phrase', null);
function tell(l, o = {}) { // [words, reading, English]
  last = l; clearTimeout(hide); bub.replaceChildren(loc(el('b', '', l[0].replace(/ (?=[?!:])/g, '\u00a0'))), ...(T.romaji ? [el('i', '', T.romaji(l[1] || l[0]))] : []), el('span', '', l[2])); bub.hidden = false; B.aside(true); bub.classList.remove('in'); void bub.offsetWidth; bub.classList.add('in'); bub.setAttribute('aria-label', `Hear: ${l[0]}, ${l[2]}`); if (o.loud) speak(l); hide = setTimeout(gone, o.ms || 5200); }
bub.onclick = e => { e.stopPropagation(); if (last) speak(last); clearTimeout(hide); hide = setTimeout(gone, 3500); };

/* ---------- friendship: five levels, a little each day, and it never goes down ---------- */
const bar = el('div', 'palbar'), hearts = el('span', 'hearts'), lv = el('b'), meter = el('span', 'pmeter'), fill = el('i'); meter.append(fill); hearts.setAttribute('role', 'img'); loc(lv); const lvEn = el('span', 'small'); bar.append(hearts, lv, lvEn, meter);
function drawBar() { const r = rank(), next = LEVEL[r + 1], from = LEVEL[r]; hearts.replaceChildren(...LEVEL.map((_, i) => el('i', i <= r ? 'on' : '', '♥'))); hearts.setAttribute('aria-label', `Friendship ${r + 1} of 5`); lv.textContent = L.levels[r][0]; lvEn.textContent = L.levels[r][1]; fill.style.width = next ? `${Math.round((me.pts - from) / (next - from) * 100)}%` : '100%'; }
function gain(kind, n) { if (me.day !== U.day()) { me.day = U.day(); me.got = {}; } const got = me.got[kind] || 0, add = Math.min(n, CAP[kind] - got); if (add <= 0) return; const r = rank(); me.got[kind] = got + add; me.pts += add; keep(); drawBar();
  if (rank() > r) setTimeout(() => { B.feel('cheers', 4600); B.burst('star', 10); const fresh = window.PALKIT.CLOSET.filter(c => c[1] === rank()).map(c => L.closet[c[0]][2]); tell([L.levels[rank()][0], L.levels[rank()][2] || '', `${L.levels[rank()][1]}! New in the closet: ${fresh.join(' and ')}.`], { ms: 8000 }); if (panel.dataset.v === 'dress') show('dress'); }, 1200); }
addEventListener('did', () => gain('study', 6)); addEventListener('act', e => { if (e.detail.state === 'mood') gain('talk', 2); });
let petN = 0; addEventListener('palpet', () => { gain('pet', 1); if (!box.classList.contains('inclass') && petN++ % 3 === 0) tell(any(L.pet), { ms: 3600 }); });

/* ---------- three things to do together ---------- */
const nav = el('div', 'chips palnav'), panel = el('div', 'palpanel'); panel.hidden = true;
const act = (svg, name, k) => { const b = el('button', 'secondary'); b.type = 'button'; b.dataset.v = k; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg>`; b.append(name); b.onclick = () => { panel.dataset.v === k && !panel.hidden ? close() : show(k); }; b.setAttribute('aria-expanded', 'false'); return b; };
nav.append(act('<path fill="currentColor" d="M4 13h16a8 8 0 0 1-16 0zM7 11q0-3 2-4t1-4q4 2 2 5 4-1 5 3z"/>', 'Treat', 'treat'), act('<path fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" d="M8 12V5.500a1.500 1.500 0 0 1 3 0V11M11 10V4.500a1.500 1.500 0 0 1 3 0V11M14 11V6a1.500 1.500 0 0 1 3 0v8a6 6 0 0 1-6 7c-3 0-4-2-7-7a1.700 1.700 0 0 1 3-1.500l1 1.500"/>', 'Play', 'game'), act('<path fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round" d="M12 9V7a2.500 2.500 0 1 1 2.500-2.500M12 9l9 7q1 2-1 2H4q-2 0-1-2z"/>', 'Dress up', 'dress'));
const close = () => { panel.hidden = true; mark(); }, mark = () => nav.querySelectorAll('button').forEach(b => { const on = !panel.hidden && b.dataset.v === panel.dataset.v; b.setAttribute('aria-expanded', on); b.classList.toggle('on', on); });
function show(k) { panel.dataset.v = k; panel.replaceChildren(...VIEW[k]()); panel.hidden = false; mark(); }
const VIEW = {
  treat: () => { const g = el('div', 'treats'); g.append(...L.treats.map(([w, kana, en, svg]) => { const b = el('button'); b.type = 'button'; b.innerHTML = `<svg viewBox="-36 -36 72 72" aria-hidden="true">${svg}</svg>`; b.append(loc(el('b', '', w)), el('span', '', en)); b.onclick = async () => { B.eat(svg); gain('treat', 2); U.speak(w, T.romaji ? kana : '', 'letter', null); setTimeout(() => { tell(any(L.yum)); B.burst('heart', 3); }, 1300); }; return b; })); return [el('p', 'small', L.treatNote || 'Tap one to hear its name and hand it over.'), g]; },
  game: () => { const G = L.game, g = el('div', 'treats hands'), out = el('p', 'gout'); out.setAttribute('role', 'status'); let score = me.wins || 0; const say = () => { out.textContent = score ? `You’ve won ${score} ${score === 1 ? 'time' : 'times'}.` : ''; }; say();
    g.append(...G.picks.map(([icon, w, kana, en], i) => { const b = el('button'); b.type = 'button'; b.append(el('i', '', icon), loc(el('b', '', w)), el('span', '', en)); b.onclick = () => { if (G.busy) return; G.busy = true; [...g.children].forEach(x => x.classList.toggle('on', x === b)); B.feel('peek', 1400); tell(G.call, { loud: true, ms: 2600 }); setTimeout(() => { const n = G.picks.length, k = Math.floor(Math.random() * n), them = G.picks[k]; const res = n === 2 ? (k === i ? 'win' : 'lose') : k === i ? 'draw' : (i - k + 3) % 3 === (G.beats || 1) ? 'win' : 'lose'; G.busy = false; const line = any(G[res]); tell([`${G.show ? G.show(k) : them[0]} ${line[0]}`, line[1] || line[0], line[2]], { ms: 5200 }); speak(line); B.feel(res === 'win' ? any(['teary', 'letdown']) : res === 'lose' ? any(['giddy', 'proud']) : 'surprised', 2600); if (res === 'win') { score++; me.wins = score; keep(); B.burst('star', 7); } gain('game', 2); say(); }, 1700); }; return b; })); return [el('p', 'small', G.note), g, out]; },
  dress: () => { const g = el('div', 'treats closet'), r = rank(), opt = (id, icon, w, kana, en, lock) => { const b = el('button'); b.type = 'button'; b.innerHTML = icon; b.append(loc(el('b', '', w)), el('span', '', lock ? `Friendship ${lock + 1}` : en)); b.disabled = Boolean(lock); b.setAttribute('aria-pressed', me.wear === id); b.onclick = () => { me.wear = id; keep(); B.dress(); B.feel(id === 'none' ? 'shy' : any(['sparkle', 'proud', 'giddy', 'wink']), 2400); if (kana !== null) U.speak(w, T.romaji ? kana : '', 'letter', null); [...g.children].forEach(x => x.setAttribute('aria-pressed', x === b)); }; return b; };
    const pic = id => { const h = window.PALKIT.hats[id], face = id === 'glasses' || id === 'shades'; return `<svg viewBox="${face ? '100 60 200 100' : '86 0 228 124'}" aria-hidden="true" style="--scarf:#c3452f">${typeof h === 'function' ? h([152, 248], 108) : h}</svg>`; };
    g.append(opt('auto', '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M24 6l4.500 12.500L42 24l-13.500 5.500L24 42l-4.500-12.500L6 24l13.500-5.500z"/></svg>', ...L.auto), ...window.PALKIT.CLOSET.map(([id, need]) => opt(id, pic(id), ...L.closet[id], need > r ? need : 0))); return [el('p', 'small', 'The first one matches the place you pick. More opens up as you become friends: pet it, feed it, play, and most of all, practice.'), g]; }
};
box.after(bar, nav, panel);
// the pal box moves to the chat and the Class tab, so this keeps its own things in order when it comes back
new MutationObserver(() => { if (box.parentNode !== home) gone(); if (box.parentNode === home && home.firstChild !== box) home.prepend(box); }).observe(home, { childList: true }); drawBar(); B.dress();

/* ---------- hello! ---------- */
const now = Date.now(), days = me.seen ? (now - me.seen) / 864e5 : 0, first = !me.seen; me.seen = now; keep();
setTimeout(() => { if (document.hidden || !document.getElementById('session').hidden || document.body.dataset.tab !== 'speak') return; B.wave(); tell(first ? L.first : days > 3 ? L.back : L.hello[B.part()], { ms: 6500 }); }, 1100);
document.getElementById('scenes').addEventListener('change', e => { const l = L.scenes?.[e.target.value]; if (l && document.getElementById('session').hidden) { tell(l, { ms: 3800 }); B.feel(l[3] || any(['sparkle', 'happy', 'giddy', 'wink']), 2000); } });
})();
