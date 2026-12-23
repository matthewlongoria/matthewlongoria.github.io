/* Kaiwa: tap a kanji in the chat to see what it means. Data: kana-kanji.json (KANJIDIC2 and JMdict, credited on the page). */
(() => { 'use strict';
let book = null, card = null;
const el = (t, c, s) => { const n = document.createElement(t); if (c) n.className = c; if (s) n.textContent = s; return n; };
const load = () => book ||= fetch('kana-kanji.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => new Map(d.kanji.map(k => [k[0], k]))).catch(() => { book = null; return null; });
const close = () => { card?.remove(); card = null; };
async function look(c, at) {
  close(); const box = card = el('div', 'kcard'), x = el('button', 'secondary', 'Close'); x.type = 'button'; x.onclick = close; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', `About ${c}`);
  const big = el('b', 'kbig', c); big.lang = 'ja'; const info = el('div', 'kinfo', 'Looking it up…'); const row = el('div', 'krow'); row.append(x); box.append(big, info, row); at.closest('.turn, .saycard').after(box); box.scrollIntoView({ block: 'nearest' });
  const map = await load(); if (card !== box) return; const k = map?.get(c);
  if (!k) { info.textContent = map ? 'This one isn’t among the 2,136 everyday kanji.' : 'Couldn’t load the kanji list. Check your connection.'; return; }
  const [, , mean, on, kun, words] = k, line = (t, v) => { if (!v) return; const p = el('p'), s = el('span', '', v); s.lang = 'ja'; p.append(el('i', '', t), s); info.append(p); };
  info.replaceChildren(el('p', 'kmean', mean)); line('From Chinese', on); line('Native', kun.replace(/\./g, ''));
  words.slice(0, 2).forEach(([w, r, e]) => { const b = el('button', 'kword'), j = el('span', '', `${w} `), y = el('small', '', r); b.type = 'button'; j.lang = y.lang = 'ja'; j.append(y); b.append(j, el('span', '', e)); b.setAttribute('aria-label', `Hear ${w}, ${e}`); b.onclick = () => window.tutorSpeak(r); info.append(b); });
  const go = el('button', 'secondary', 'Practice writing it'); go.type = 'button'; go.onclick = async () => { close(); await window.tutor.show('write'); window.kaiwaWrite?.open?.(c); }; x.before(go); box.scrollIntoView({ block: 'nearest' });
}
window.TUTOR.mark = p => { const t = p.textContent; if (!/[一-龯]/.test(t)) return; p.replaceChildren(...t.split(/([一-龯])/).filter(Boolean).map(s => { if (!/^[一-龯]$/.test(s)) return document.createTextNode(s); const k = el('span', 'kj', s); k.onclick = () => look(s, k); return k; })); };
})();
