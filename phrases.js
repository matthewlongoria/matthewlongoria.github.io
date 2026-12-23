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
const modes = el('div', 'actions modes'), stage = el('div', 'stage'); stage.hidden = true;
card.append(back, h, about, find, chips, modes, list, foot, stage); box.append(card);

const cats = [...window.PHRASES.map(([id, name]) => [id, name]), ['saved', 'Saved']];
chips.append(...cats.map(([id, name]) => { const b = btn(name, () => { cat = id; find.value = ''; draw(); }); b.dataset.cat = id; return b; }));

/* ---------- say it back: compares what the recognizer heard with the phrase, word by word ---------- */
const NUM = {
  ja: { 1: 'いち', 2: 'に', 3: 'さん', 4: 'よん', 5: 'ご', 6: 'ろく', 7: 'なな', 8: 'はち', 9: 'きゅう', 10: 'じゅう', 100: 'ひゃく', 1000: 'せん', 10000: 'いちまん' },
  es: { 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez', 20: 'veinte', 50: 'cincuenta', 100: 'cien', 200: 'doscientos', 500: 'quinientos', 1000: 'mil' },
  pt: { 1: 'um', 2: 'dois', 3: 'três', 4: 'quatro', 5: 'cinco', 6: 'seis', 7: 'sete', 8: 'oito', 9: 'nove', 10: 'dez', 20: 'vinte', 50: 'cinquenta', 100: 'cem', 200: 'duzentos', 500: 'quinhentos', 1000: 'mil' },
  la: { 1: 'unus', 2: 'duo', 3: 'tres', 4: 'quattuor', 5: 'quinque', 6: 'sex', 7: 'septem', 8: 'octo', 9: 'novem', 10: 'decem', 20: 'viginti', 50: 'quinquaginta', 100: 'centum', 200: 'ducenti', 500: 'quingenti', 1000: 'mille' },
  fr: { 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq', 6: 'six', 7: 'sept', 8: 'huit', 9: 'neuf', 10: 'dix', 20: 'vingt', 50: 'cinquante', 70: 'soixante dix', 80: 'quatre vingts', 90: 'quatre vingt dix', 100: 'cent', 1000: 'mille' }
}[T.lang];
const words = s => s.replace(/(\d)[., ](?=\d{3}(?!\d))/g, '$1').replace(/\d+/g, n => ` ${NUM[n] || n} `);
// The same Japanese word can come back in kanji or kana, so everything is compared as hiragana.
const READ = (window.READINGS || '').split(' ').filter(Boolean).map(x => x.split('=')).sort((a, b) => b[0].length - a[0].length);
const hira = s => { s = s.normalize('NFKC').toLowerCase(); for (const [k, r] of READ) s = s.replaceAll(k, r); return words(s).replace(/[ァ-ヴ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/[^ぁ-ゖーa-z一-龯]/g, ''); };
const latin = s => plain(words(s).replace(/wi-fi/gi, 'wifi').replace(/check-(in|out)/gi, 'check$1').replace(/[-‐]/g, ' ')).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean).map(w => T.lang === 'fr' && w.length > 3 ? w.replace(/e?s?$/, '') : T.lang === 'la' ? w.replace(/v/g, 'u').replace(/j/g, 'i').replace(/ae|oe/g, 'e') : w); // silent endings sound the same, and Latin is spelled more than one way
function matched(a, b) { // which items of a also appear, in order, in b
  const L = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = a.map(() => false); for (let i = 0, j = 0; i < a.length && j < b.length;) if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  return hit;
}
function check(p, said) { // [shown word, came through]
  const show = (p.kana || p.jp).split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)), split = p.kana ? w => [...hira(w)] : latin;
  const parts = show.map(split), hit = matched(parts.flat(), p.kana ? [...hira(said)] : latin(said)); let at = 0;
  return show.map((w, i) => { const h = hit.slice(at, at += parts[i].length); return [w, h.filter(Boolean).length >= h.length * (p.kana ? .75 : 1)]; });
}
window.tutor.check = check;
function sayIt(p, li) {
  const out = el('div', 'came'); out.setAttribute('role', 'status'); out.hidden = true;
  const tell = t => { out.hidden = !t; out.replaceChildren(t); };
  const b = btn('Say it', () => { ++now; U.sayBack(b, 'Say it', tell, said => {
    const r = check(p, said), n = r.filter(x => x[1]).length, line = el('p', 'heard'); line.lang = T.locale;
    r.forEach(([w, ok]) => { const m = el(ok ? 'span' : 'u', ok ? 'yes' : 'no', w); line.append(m, ' '); });
    const s = el('p', 'small', 'It heard: '), q = el('span', '', said); q.lang = T.locale; s.append(q);
    out.hidden = false; out.replaceChildren(el('p', '', n === r.length ? 'Got it! Every word came through.' : n ? `${n} of ${r.length} came through. Try the underlined ${r.length - n === 1 ? 'one' : 'ones'} again.` : 'That came through as something else. Listen once, then try again.'), line, s);
  }); });
  li.append(b); return out;
}
function row(p) {
  const li = el('li'), b = el('button', 'say'); b.type = 'button'; b.append(el('span', 'en', p.en || ''));
  const jp = el('span', 'jp', p.jp); jp.lang = T.locale; b.append(jp);
  if (p.kana) { const k = el('span', 'kana', p.kana); k.lang = T.locale; b.append(k); const r = T.romaji ? T.romaji(p.kana) : ''; if (r) b.append(el('span', 'roma', r)); }
  if (p.note) b.append(el('span', 'small', p.note));
  b.onclick = async () => { U.dropRec(); const me = ++now; list.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); await U.speak(p.jp, p.kana, 'phrase'); if (me === now) b.classList.remove('on'); };
  li.append(b); const acts = el('div', 'acts'), out = U.canRecord ? sayIt(p, acts) : ''; acts.append(U.saveBtn(p)); li.append(acts, out); return li;
}
/* ---------- quizzes: recall it, or hear it and pick the meaning. Each phrase comes back after 1, 2, 4, 8, 16, 35 and 90 days ---------- */
const GAP = [0, 1, 2, 4, 8, 16, 35, 90], prog = () => U.store.get('phr', {}), dueNow = () => { const p = prog(); return all.filter(x => p[x.jp] && p[x.jp][1] <= U.day()); };
function grade(p, good) { const o = prog(), l = good ? Math.min(7, (o[p.jp]?.[0] || 0) + 1) : 1; o[p.jp] = [l, U.day() + (good ? GAP[l] : 0)]; U.store.set('phr', o); }
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quiz(kind, pool) {
  const p = prog(), rank = x => (p[x.jp] ? (p[x.jp][1] <= U.day() ? 0 : 2) : 1), set = mix(pool).filter(x => x.en).sort((a, b) => rank(a) - rank(b)).slice(0, 8), total = set.length, missed = []; let q = [...set], right = 0;
  if (total < (kind === 'hear' ? 4 : 1)) return;
  U.dropRec(); [find, chips, modes, list, foot].forEach(x => { x.hidden = true; }); stage.hidden = false;
  const out = () => { ++now; stage.hidden = true; [find, chips, modes, list, foot].forEach(x => { x.hidden = false; }); draw(); };
  const seen = new Set(), next = () => {
    const x = q.shift(); if (!x) { U.did('phrases'); stage.replaceChildren(el('h3', '', `${right} of ${total} right the first time`), ...(missed.length ? [el('p', '', 'These come back today:'), (() => { const u = el('ul', 'phr'); u.append(...missed.map(row)); return u; })()] : [el('p', '', 'All of them. They’ll come back in a few days, just before you’d forget.')]), acts(btn('Another round', () => quiz(kind, pool)), btn('Back to phrases', out))); return; }
    const first = !seen.has(x.jp); seen.add(x.jp);
    const mark = good => { if (first) { grade(x, good); if (good) right++; else missed.push(x); } if (!good) q.splice(Math.min(2, q.length), 0, x); };
    const top = el('div', 'bar'); top.append(el('p', 'small', `${total - new Set(q.map(y => y.jp).concat(x.jp)).size + 1} of ${total}`), btn('Stop', out));
    const full = () => { const d = el('div', 'answer'), j = el('p', 'jp', x.jp); j.lang = T.locale; d.append(j); if (x.kana) { const k = el('p', 'kana', x.kana); k.lang = T.locale; d.append(k); const r = T.romaji?.(x.kana); if (r) d.append(el('p', 'roma', r)); } if (x.note) d.append(el('p', 'small', x.note)); return d; };
    const play = () => U.speak(x.jp, x.kana, 'phrase');
    if (kind === 'hear') {
      const opts = el('div', 'picks'), res = el('div'); res.setAttribute('role', 'status'); let over = false;
      mix([x, ...mix(all.filter(y => y.en !== x.en)).slice(0, 3)]).forEach(y => { const b = btn(y.en, () => { if (over) return; over = true; const good = y === x; b.classList.add(good ? 'right' : 'wrong'); if (!good) [...opts.children].find(c => c.textContent === x.en).classList.add('right'); mark(good); const n = btn('Next', next); n.className = ''; res.append(full(), acts(n)); n.focus({ preventScroll: true }); }); opts.append(b); });
      stage.replaceChildren(top, el('h3', '', 'What did you hear?'), acts(btn('Play again', play)), opts, res); play();
    } else {
      const res = el('div'), show = btn('Show answer', () => { show.hidden = true; const y = btn('Knew it', () => { mark(true); next(); }), n = btn('Not yet', () => { mark(false); next(); }); y.className = ''; res.append(full(), acts(y, n, btn('Hear it', play))); y.focus({ preventScroll: true }); play(); }); show.className = '';
      stage.replaceChildren(top, el('p', 'small', `Say this out loud in ${T.language}, then check.`), el('h3', 'ask', x.en), acts(show), res);
    }
  };
  next(); stage.scrollIntoView({ block: 'nearest' });
}
const acts = (...b) => { const d = el('div', 'actions'); d.append(...b); return d; };
addEventListener('quiz', () => { const d = dueNow(); quiz('say', d.length ? d : all.filter(p => p.id === 'basics')); });
function draw() {
  U.dropRec(); if (!stage.hidden) return;
  const q = plain(find.value.trim()).normalize('NFC'), items = q ? all.filter(p => p.find.includes(q)) : cat === 'saved' ? U.saved() : all.filter(p => p.id === cat);
  chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.cat === cat));
  list.replaceChildren(...(items.length ? items.map(row) : [el('li', 'none', q ? 'No match. Try one word, like “water” or “train”.' : 'Nothing saved yet. Tap Save next to any phrase, here or in a chat.')]));
  const due = dueNow(), some = items.filter(p => p.en); modes.replaceChildren(...(some.length ? [btn('Quiz me', () => quiz('say', some))] : []), ...(some.length > 3 ? [btn('Listening', () => quiz('hear', some))] : []), ...(due.length ? [btn(`Review ${due.length} due`, () => quiz('say', due))] : []));
  const scene = !q && window.PHRASES.find(c => c[0] === cat)?.[2], label = scene && T.scenes.find(s => s[0] === scene)[2];
  foot.replaceChildren(...(scene && !U.busy() && !U.closed() ? [btn(`Practice with ${U.partner()}: ${label}`, () => U.pick(scene))] : []));
}
function refresh() { slow.checked = document.getElementById('optSlow').checked; about.replaceChildren(`Tap a phrase to hear it${U.canRecord ? ', then Say it to see which words come through' : ''}. `, slowL); back.hidden = !U.busy(); draw(); }
find.oninput = draw; box.addEventListener('shown', refresh); let mic = U.canRecord; addEventListener('voice', () => { if (mic !== U.canRecord) { mic = U.canRecord; refresh(); } }); refresh();
})();
