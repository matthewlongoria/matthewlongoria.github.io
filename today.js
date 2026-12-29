/* A short daily plan at the top of the Speak tab. It reads the progress the other tabs keep in this browser. */
(() => { 'use strict';
const T = window.TUTOR, U = window.tutor, { el, btn } = U, box = el('section', 'card today'); document.querySelector('.intro').after(box); box.setAttribute('aria-label', 'Today');
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(T.id + '.' + k)) ?? d; } catch { return d; } };
const day = U.day, EX = [['talk', 'Conversation', 'listen to one and take a part'], ['read', 'Short read', 'one tiny story'], ['make', 'Sentences', 'one pattern, six sentences'], ['mix', 'Mix-ups', 'tell two words apart'], ['play', 'Practice', 'write what you hear']][U.day() % 5];
function draw() {
  const did = read('today', {}), done = did.day === day() ? did.done || [] : [], has = id => document.querySelector(`.tabs [data-tab=${id}]`);
  const phr = Object.values(read('phr', {})), waiting = phr.filter(p => p[1] <= day()).length, w = read('write', null), chars = w ? Object.values(w.items || {}).filter(i => i[1] <= day()).length : 0, g = read('grammar', []).length, cls = read('class', {}).done || [], wdue = Object.values(read('words', {})).filter(w => w[1] <= day()).length;
  const steps = [
    has('write') && ['write', 'Characters', chars ? `${chars} to review` : w ? 'learn a few new ones' : 'start with あ, い, う', () => U.show('write')],
    has('class') && ['class', 'Class', cls.length ? `${cls.length} ${cls.length === 1 ? 'class' : 'classes'} passed, take one more` : 'one short class', () => U.show('class')],
    !has('class') && has('grammar') && ['grammar', 'Grammar', g ? `${g} ${g === 1 ? 'lesson' : 'lessons'} passed, take one more` : 'one short lesson', () => U.show('grammar')],
    ['words', 'Words', wdue ? `${wdue} to review` : 'five new ones', async () => { await U.show('words'); window.dispatchEvent(new CustomEvent('words')); }],
    ['extra', EX[1], EX[2], async () => { await U.show('words'); window.dispatchEvent(new CustomEvent('words', { detail: EX[0] })); }],
    ['phrases', 'Phrases', waiting ? `${waiting} to review` : 'a quick quiz', async () => { await U.show('phrases'); window.dispatchEvent(new CustomEvent('quiz')); }],
    !U.closed() && ['talk', 'Talk', `three replies or more with ${U.partner()}`, () => { document.getElementById('setup').scrollIntoView({ block: 'start' }); document.getElementById('start').focus({ preventScroll: true }); }]
  ].filter(Boolean), list = el('ol'), left = steps.filter(s => !done.includes(s[0])).length;
  steps.forEach(([id, name, note, go]) => { const li = el('li'), b = el('button'); b.type = 'button'; const ok = done.includes(id); b.className = ok ? 'did' : ''; b.append(el('b', '', name), el('span', '', ok ? 'done today' : note)); b.onclick = go; li.append(b); list.append(li); });
  const days = did.days || 0; box.replaceChildren(el('h2', '', left ? 'Today' : 'Done for today'), el('p', 'small', (left ? 'About ten minutes. Any order, and any one of them counts.' : 'That’s all of it. Come back tomorrow.') + (days > 1 ? ` You’ve practiced on ${days} days.` : '')), list);
}
document.getElementById('speak').addEventListener('shown', draw); addEventListener('did', draw); addEventListener('voice', draw); draw();
})();
