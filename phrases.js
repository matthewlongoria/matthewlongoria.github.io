/* Quick phrases tab, shared by the three tutors. The page's phrases-xx.js supplies window.PHRASES. */
(() => { 'use strict';
const T = window.TUTOR, U = window.tutor, { el, btn } = U, box = document.getElementById('phrases');
const all = window.PHRASES.flatMap(([id, , , list]) => list.map(([jp, kana, en, note]) => ({ id, jp, kana, en, note })));
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '');
all.forEach(p => { p.find = plain([p.jp, p.en, p.note || '', p.kana, p.kana.replace(/ /g, ''), T.romaji && p.kana ? T.romaji(p.kana) : ''].join(' ')).normalize('NFC'); });
let cat = 'basics', now = 0;

const card = el('div', 'card'), find = el('input'), chips = el('div', 'chips'), list = el('ul', 'phr'), foot = el('div', 'actions');
const h = el('h2', '', 'Quick phrases'), about = el('p', 'small'), slow = el('input'), slowL = el('label', 'slow');
find.type = 'search'; find.placeholder = 'Search in English or ' + T.language; find.setAttribute('aria-label', 'Search phrases'); find.autocomplete = 'off';
slow.type = 'checkbox'; slowL.append(slow, 'Slow voice');
slow.onchange = () => { const o = document.getElementById('optSlow'); o.checked = slow.checked; o.onchange(); };
const back = btn('Back to your chat', () => U.show('speak')); back.className = 'back';
card.append(back, h, about, find, chips, list, foot); box.append(card);

const cats = [...window.PHRASES.map(([id, name]) => [id, name]), ['saved', 'Saved']];
chips.append(...cats.map(([id, name]) => { const b = btn(name, () => { cat = id; find.value = ''; draw(); }); b.dataset.cat = id; return b; }));

function row(p) {
  const li = el('li'), b = el('button', 'say'); b.type = 'button'; b.append(el('span', 'en', p.en || ''));
  const jp = el('span', 'jp', p.jp); jp.lang = T.locale; b.append(jp);
  if (p.kana) { const k = el('span', 'kana', p.kana); k.lang = T.locale; b.append(k); const r = T.romaji ? T.romaji(p.kana) : ''; if (r) b.append(el('span', 'roma', r)); }
  if (p.note) b.append(el('span', 'small', p.note));
  b.onclick = async () => { const me = ++now; list.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); await U.speak(p.jp); if (me === now) b.classList.remove('on'); };
  li.append(b, U.saveBtn(p)); return li;
}
function draw() {
  const q = plain(find.value.trim()).normalize('NFC'), items = q ? all.filter(p => p.find.includes(q)) : cat === 'saved' ? U.saved() : all.filter(p => p.id === cat);
  chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.cat === cat));
  list.replaceChildren(...(items.length ? items.map(row) : [el('li', 'none', q ? 'No match. Try one word, like “water” or “train”.' : 'Nothing saved yet. Tap Save next to any phrase, here or in a chat.')]));
  const scene = !q && window.PHRASES.find(c => c[0] === cat)?.[2], label = scene && T.scenes.find(s => s[0] === scene)[2];
  foot.replaceChildren(...(scene && !U.busy() ? [btn(`Practice with ${U.partner()}: ${label}`, () => U.pick(scene))] : []));
}
function refresh() { slow.checked = document.getElementById('optSlow').checked; about.replaceChildren(`Tap a phrase to hear it. Voice: ${U.voiceName()}. `, slowL); back.hidden = !U.busy(); draw(); }
find.oninput = draw; box.addEventListener('shown', refresh); refresh();
})();
