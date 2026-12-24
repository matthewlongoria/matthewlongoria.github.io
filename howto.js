/* "How do you say it?" tab, shared by the tutors: one English word, or a whole phrase.
   It asks the same backend as the chat, and keeps answers in this browser so a repeat lookup is instant and free. */
(() => { 'use strict';
const T = window.TUTOR, U = window.tutor, { el, btn, store } = U, box = document.getElementById('howto'), ALSO = T.also?.speakersOnly ? null : T.also, LANG = { es: 'Mexican Spanish', pt: 'Brazilian Portuguese' }[T.lang] || T.language;
const MODE = {
  word: { tab: 'One word', label: 'A word in English', hint: 'butterfly', tip: 'If a word has two meanings, add a hint, like “bat (animal)” or “right (not left)”.', heads: ['', 'In a sentence'],
    ask: `Dictionary desk. The learner gives one English word. hints[0] = ONLY that word in ${LANG}${T.lang === 'ja' ? ', dictionary form' : T.lang === 'la' ? ' (nouns: nominative, genitive, gender letter; verbs: “I” form, infinitive)' : ' (nouns with article)'}. hints[1] = one short example sentence using it.`, tries: ['cat', 'spicy', 'to run', 'tomorrow'] },
  phrase: { tab: 'A phrase', label: 'A phrase in English', hint: 'I left my umbrella on the train', tip: 'Write it the way you’d really say it. Short sentences work best.', heads: ['Everyday, polite', 'With friends'],
    ask: `Dictionary desk. Learner gives English to translate, not to answer. hints[0] = everyday polite ${LANG} translation. hints[1] = the same thing said to a close friend.`, tries: ['I’ll be there in ten minutes', 'What does this say?', 'I’m a little nervous'] }
};
let far = false, mode = store.get('howmode', 'word') === 'phrase' ? 'phrase' : 'word', turn = 0;
const key = (m, q) => (far ? ALSO.lang + ':' : '') + m + ':' + q.toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
const past = () => store.get('howto', []);

const card = el('div', 'card'), h = el('h2', '', 'How do you say it?'), back = btn('Back to your chat', () => U.show('speak')), seg = el('div', 'chips seg'), form = el('form'), lab = el('label'), line = el('div', 'typing'), input = el('input'), go = el('button', '', 'Translate'), tip = el('p', 'small'), out = el('div', 'saidbox'), recent = el('div', 'recent');
back.className = 'back'; input.id = 'howtoText'; input.maxLength = 120; input.autocomplete = 'off'; lab.htmlFor = input.id; go.type = 'submit'; out.setAttribute('role', 'status');
line.append(input, go); form.append(lab, line, tip); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'What to translate');
seg.append(...Object.entries(MODE).map(([k, m]) => { const b = btn(m.tab, () => { mode = k; store.set('howmode', k); turn++; go.disabled = false; input.value = ''; out.replaceChildren(); draw(); input.focus(); }); b.dataset.mode = k; return b; }));
// Causette can also answer in Québec French, and Plática in South Texas Spanish, once the backend offers them.
const where = el('div', 'chips seg'); where.hidden = true; where.setAttribute('role', 'group'); where.setAttribute('aria-label', 'Which variety');
if (ALSO) where.append(...[[ALSO.home, false], [ALSO.name, true]].map(([t, f]) => btn(t, () => { far = f; store.set('howfar', f); turn++; go.disabled = false; out.replaceChildren(); draw(); })));
addEventListener('voice', () => draw());
card.append(back, h, ...(ALSO ? [where] : []), seg, form, out, recent); box.append(card);

function answer(items, q, m) {
  const wrap = el('div', 'saycard'); wrap.append(el('p', 'small', q));
  items.forEach((l, i) => {
    const d = el('div', i ? 'also' : 'main'); if (MODE[m].heads[i]) d.append(el('h3', '', MODE[m].heads[i]));
    const jp = el('p', 'jp', l.jp); jp.lang = T.locale; T.mark?.(jp); d.append(jp);
    if (l.kana) { const k = el('p', 'kana', l.kana); k.lang = T.locale; if (l.kana.replace(/ /g, '') !== l.jp) d.append(k); const r = T.romaji?.(l.kana); if (r) d.append(el('p', 'roma', r)); }
    if (l.en && (i || m === 'phrase')) d.append(el('p', 'en', l.en));
    const a = el('div', 'mini'); a.append(btn('Hear it', () => U.speak(l.jp, l.kana, m === 'word' && !i ? 'letter' : 'phrase', alt())), U.saveBtn(far && ALSO.locale ? { ...l, v: ALSO.lang } : l)); d.append(a); wrap.append(d);
  });
  out.replaceChildren(wrap);
}
const alt = () => (far && ALSO.locale ? ALSO : null), here = p => Boolean(ALSO && p.k.startsWith(ALSO.lang + ':')) === far;
const clean = (l, en) => ({ jp: l.jp, kana: l.kana || '', en: (l.en || '').replace(/\s*\((?:casual|formal|polite|standard|informal|friendly|everyday)[^)]*\)\s*$/i, '').trim() || en });
async function look(q) {
  q = q.trim().replace(/\s+/g, ' '); if (!q) { input.focus(); return; }
  const m = mode, me = ++turn, known = past().find(p => p.k === key(m, q));
  if (known) { answer(known.a, known.q, m); U.speak(known.a[0].jp, known.a[0].kana, m === 'word' ? 'letter' : 'phrase', alt()); return; }
  go.disabled = true; out.replaceChildren(el('p', '', 'Looking it up…'));
  try {
    let hints = [];
    for (let i = 0; i < 3 && !hints.length && me === turn; i++) hints = (await U.api('/chat', { ...(far && { lang: ALSO.lang }), scene: far ? MODE[m].ask.replace(LANG, ALSO.language) : MODE[m].ask, level: 'n4', voice: 'basic', messages: [{ role: 'user', content: ['How do you say: ' + q, `How do you say “${q}”? Put the answer in hints.`, `Translate “${q}”. Fill in both hints.`][i] }], memory: { facts: [], practice: [] } })).hints || [];
    if (me !== turn) return; if (!hints.length) throw new Error('The tutor sent back a blank answer. Tap Translate to try again.');
    const a = hints.map(l => clean(l, q)); if (m === 'word') a[0].en = q; if (a[1] && a[1].jp === a[0].jp) a.pop();
    store.set('howto', [{ k: key(m, q), q, m, a }, ...past()].slice(0, 40)); answer(a, q, m); drawPast(); U.speak(a[0].jp, a[0].kana, m === 'word' ? 'letter' : 'phrase', alt());
  } catch (e) { if (me === turn) out.replaceChildren(Object.assign(el('p', 'msg', e.message), {})); } finally { if (me === turn) go.disabled = false; }
}
form.onsubmit = e => { e.preventDefault(); U.wake(); look(input.value); };
function drawPast() {
  const list = past().filter(p => p.m === mode && here(p)).slice(0, 12), tries = MODE[mode].tries, c = el('div', 'chips'), pick = q => { input.value = q; U.wake(); look(q); };
  c.append(...(list.length ? list.map(p => { const b = btn(p.q, () => pick(p.q)), j = el('span', '', ' ' + p.a[0].jp); j.lang = T.locale; if (mode === 'word') b.append(j); return b; }) : tries.map(q => btn(q, () => pick(q)))));
  recent.replaceChildren(el('h3', '', list.length ? 'You looked up' : 'Try one'), c);
  if (list.length) recent.append(btn('Clear this list', () => { store.set('howto', past().filter(p => p.m !== mode || !here(p))); drawPast(); }));
}
const soon = el('p', 'msg', 'This tab opens soon, together with the AI partner. The Phrases tab works now.'); soon.hidden = true; h.after(soon);
function draw() { const m = MODE[mode]; soon.hidden = !U.closed(); seg.hidden = form.hidden = recent.hidden = U.closed(); where.hidden = !(ALSO && U.hasLang(ALSO.lang)); far = !where.hidden && store.get('howfar', false) === true; [...where.children].forEach((b, i) => b.setAttribute('aria-pressed', Boolean(i) === far)); seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode)); lab.textContent = m.label; input.placeholder = m.hint; tip.textContent = m.tip; back.hidden = !U.busy(); drawPast(); }
box.addEventListener('shown', draw); draw();
})();
