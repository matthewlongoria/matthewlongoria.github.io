/* Kaiwa's Map tab: Japan's 8 regions and 47 prefectures. Tap one, sound out its name, then find it on the map. */
(() => { 'use strict';
const L = window.JPlaces, U = window.tutor, { el, btn, store } = U, { REGIONS, P, p, h, ja } = L, box = document.getElementById('map');
const got = () => store.get('places', {}), known = id => (got()[id] || 0) >= 2, count = ids => ids.filter(known).length;
let region = null, pref = null, game = null, far = false; // far: the view is on Okinawa's box
const M = L.map({ pick: tap, label: id => P[id].en }), wrap = el('div', 'mapwrap'), side = el('div', 'mapside'), rail = el('div', 'chips regs'), list = el('div', 'chips small-chips'), mode = el('div', 'chips seg'), tally = p('', 'small');
const learn = btn('Learn', () => quit()), test = btn('Quiz me', () => play()); mode.setAttribute('role', 'group'); mode.setAttribute('aria-label', 'What to do'); mode.append(learn, test);
rail.append(btn('All Japan', () => go(null)), ...REGIONS.map(r => { const b = btn(r.id === 'kinki' ? 'Kansai' : r.id === 'kyushu' ? 'Kyūshū' : r.en, () => go(r)); b.dataset.r = r.id; b.classList.add('r-' + r.id); return b; }));
const card = el('section', 'card'), left = el('div'); left.append(M.svg, p('Outlines from Natural Earth. Small and faraway islands are left out, and Okinawa is really much farther southwest.', 'small mapnote'));
wrap.append(left, side); card.append(h('Japan, place by place'), p('Eight regions, 47 prefectures. Tap one on the map to hear its name, beat by beat.'), mode, rail, wrap); box.append(card);

function paint() {
  M.clear('known'); for (const id in P) M.path[id].classList.toggle('known', known(id)); [...rail.children].forEach(b => b.setAttribute('aria-pressed', (b.dataset.r || '') === (region?.id || ''))); learn.setAttribute('aria-pressed', !game); test.setAttribute('aria-pressed', Boolean(game));
  tally.textContent = `${count(Object.keys(P))} of 47 learned. A place counts once you get it right twice in the quiz.`;
}
const listOf = r => { list.replaceChildren(...r.ids.map(id => { const b = btn(P[id].en, () => open(id)); b.setAttribute('aria-pressed', id === pref); if (known(id)) b.classList.add('known'); return b; })); return list; };
function go(r) { // a region, or all of Japan
  L.stop(); game = null; region = r; pref = null; M.mark(null); M.clear('right'); M.clear('wrong'); far = false; M.zoom(r ? r.ids : null); paint();
  if (!r) { side.replaceChildren(h('Start with a region', 'h3'), p('Pick one above, or tap the map. Regions aren’t governments, just the way everyone in Japan divides up the country.'), p('Every name breaks into beats of the same length. Learn to hear those and you can say any place in Japan.'), tally); return; }
  if (r.ids.length === 1) return open(r.ids[0]);
  const c = L.soundCard({ jp: r.jp, kana: r.kana, lines: [r.about, p(`${r.ids.length} prefectures:`), listOf(r)] }); side.replaceChildren(c, tally);
}
function open(id, quiet) {
  game = null; const r = L.regionOf(id), moved = r !== region; region = r; pref = id; if (moved || id === '47' || far) M.zoom(id === '47' ? ['47'] : r.ids); far = id === '47'; M.clear('right'); M.clear('wrong'); M.mark(id); paint();
  const c = L.prefCard(id), foot = el('div', 'actions'); if (r.ids.length > 1) foot.append(btn(`Back to ${r.id === 'kinki' ? 'Kansai' : r.id === 'kyushu' ? 'Kyūshū' : r.en}`, () => go(r))); if (id === '13' || r.id === 'kanto') foot.append(btn('Open the Kantō tab', () => U.show('kanto')));
  side.replaceChildren(c, ...(r.ids.length > 1 ? [listOf(r)] : []), foot, tally); if (!quiet) c.whole();
}
function tap(id) { if (game) return game.tap(id); if (region?.ids.includes(id)) open(id); else if (L.regionOf(id).ids.length === 1) open(id); else go(L.regionOf(id)); }

/* ---------- quiz: find it on the map, then name what is lit up ---------- */
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quit() { if (!game) return; game = null; go(region); }
function play() {
  L.stop(); const pool = region && region.ids.length > 1 ? region.ids : Object.keys(P), all = pool.length > 9, q = mix(pool).sort((a, b) => known(a) - known(b)).slice(0, 8); let i = 0, right = 0;
  const mark = (id, ok) => { const g = got(); g[id] = Math.max(0, (g[id] || 0) + (ok ? 1 : -1)); store.set('places', g); if (ok) right++; };
  const end = () => { game = null; paint(); M.mark(null); M.clear('right'); M.clear('wrong'); U.did('map'); const again = btn('Another round', () => play()), a = el('div', 'actions'); again.className = ''; a.append(again, btn('Back to learning', () => go(region))); side.replaceChildren(h(`${right} of ${q.length}`, 'h3'), p(right === q.length ? 'Every one. すごい！' : right > q.length / 2 ? 'Good work. The ones you missed come up first next time.' : 'These take a few rounds. Sound them out, then try again.'), a, tally); };
  const next = () => {
    if (i >= q.length) return end(); const id = q[i], x = P[id], find = i % 2 === 0, res = el('div'), r = L.regionOf(id); let over = false, tries = 0; res.setAttribute('role', 'status'); M.clear('right'); M.clear('wrong'); M.mark(null);
    far = false; M.zoom(id === '47' || r.ids.length === 1 ? null : r.ids, false);
    const set = r.ids.length > 1 ? r.ids : ['01', '02', '05', '47'];
    const finish = ok => { over = true; mark(id, ok); M.path[id].classList.add('right'); const n = btn(i + 1 === q.length ? 'See your score' : 'Next', () => { i++; next(); }), a = el('div', 'actions'); n.className = ''; a.append(n); res.replaceChildren(p(ok ? 'Right!' : `It’s here: ${x.en}.`), L.chip(x.jp, x.kana), a); n.focus({ preventScroll: true }); U.speak(x.jp, x.kana, 'phrase', null); };
    const head = [p(`${i + 1} of ${q.length}`, 'small')];
    if (find) {
      const name = h('', 'h3'); name.append('Where is ', ja('span', 'snd-jp', x.jp), ` ${x.en}?`); side.replaceChildren(...head, name, ja('p', 'snd-ka', x.kana), p(`Tap it on the map${all ? `. It’s in ${r.id === 'kinki' ? 'Kansai' : r.en}` : ''}.`), res); U.speak(x.jp, x.kana, 'phrase', null);
      game = { tap(k) { if (over) return; if (k === id) return finish(tries === 0); tries++; M.path[k].classList.add('wrong'); if (tries > 1) return finish(false); res.replaceChildren(p(`That’s ${P[k].en}. One more try.`)); } };
    } else {
      M.mark(id); const o = el('div', 'picks'); mix([id, ...mix(set.filter(k => k !== id)).slice(0, 3)]).forEach(k => { const b = btn('', () => { if (over) return; b.classList.add(k === id ? 'right' : 'wrong'); if (k !== id) [...o.children].find(z => z.dataset.k === id).classList.add('right'); finish(k === id); }); b.dataset.k = k; b.append(ja('b', '', P[k].jp), ` ${P[k].en}`); o.append(b); });
      side.replaceChildren(...head, h('Which one is lit up?', 'h3'), o, res); game = { tap() {} };
    }
    paint();
  };
  game = { tap() {} }; next(); if (innerWidth < 760) wrap.scrollIntoView({ block: 'start' });
}
box.addEventListener('shown', () => { const want = window.JPlaces.want; if (want) { delete window.JPlaces.want; open(want, true); } M.relabel(); }); addEventListener('resize', () => M.relabel()); go(null);
})();
