/* The private page. The usage numbers and the record arrive from the server once the password is right; only the general notes on provider limits are in this repository. */
(() => { 'use strict';
const API = 'https://kaiwa.matthewalongoria.workers.dev', $ = id => document.getElementById(id), KEY = 'record.pass';
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter(k => k !== undefined)); return n; };
const APPS = { kaiwa: ['Kaiwa', 'Japanese'], platica: ['Plática', 'Spanish'], causette: ['Causette', 'French'], papo: ['Papo', 'Portuguese'], sermo: ['Sermo', 'Latin'] };
const num = n => n.toLocaleString('en-US'), many = (n, one) => `${num(n)} ${one}${n === 1 ? '' : 's'}`, date = d => new Date(d + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
// remembered only until this tab closes
const keep = { get: () => { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } }, set: v => { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch {} } };
let data = null;
const table = (heads, rows, cls) => { const t = el('table', cls), nums = heads.map(h => h[0] === '#'); t.append(el('thead', '', el('tr', '', ...heads.map((h, i) => { const c = el('th', nums[i] ? 'num' : '', h.replace('#', '')); c.scope = 'col'; return c; }))), el('tbody', '', ...rows.map(r => el('tr', '', ...r.map((c, i) => { const d = el(i ? 'td' : 'th', nums[i] ? 'num' : '', c); if (!i) d.scope = 'row'; return d; }))))); return el('div', 'wide', t); };
const h = t => el('h2', '', t), p = (t, c) => el('p', c || 'soft', t);

function use() {
  const { ready, rows, today } = data.usage, out = [];
  if (!ready) return [p('The counter isn’t connected yet. Once the usage database is added in Cloudflare, each app’s numbers start showing up here.', 'lead')];
  const sum = f => rows.filter(f).reduce((a, r) => a + r.n, 0), ACT = ['chat', 'lookup', 'heard', 'voice'], act = r => ACT.includes(r.kind);
  if (!rows.length) return [p('The counter is on and hasn’t seen anyone yet. Open one of the language apps, say something, then come back.', 'lead')];
  const first = rows[0].day, days = Array.from({ length: 30 }, (_, i) => { const d = new Date(today + 'T12:00Z'); d.setUTCDate(d.getUTCDate() - 29 + i); return d.toISOString().slice(0, 10); }), month = r => r.day >= days[0], per = days.map(d => sum(r => r.day === d && act(r)));
  const figs = el('dl', 'figs'); [[sum(r => month(r) && r.kind === 'open'), 'app visits'], [sum(r => month(r) && r.kind === 'chat'), 'chat replies'], [sum(r => month(r) && r.kind === 'lookup'), 'words looked up'], [sum(r => month(r) && r.kind === 'heard'), 'recordings heard']].forEach(([n, t]) => { const d = el('div', '', el('dt', '', num(n)), el('dd', '', t)); figs.append(d); });
  out.push(p(`The last 30 days across the five language apps. Counting began ${date(first)}.`, 'lead'), figs, h('What the apps did each day'));
  const max = Math.max(...per, 4), step = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000, 50000].find(s => max / s <= 4) || max, top = Math.ceil(max / step) * step, plot = el('div', 'plot'), tip = p('Tap a day for its numbers. An action is one chat reply, lookup, recording or spoken line.', ''); tip.id = 'tip'; tip.setAttribute('role', 'status');
  for (let v = step; v <= top; v += step) { const g = el('i', '', el('span', '', num(v))); g.style.bottom = v / top * 100 + '%'; g.setAttribute('aria-hidden', 'true'); plot.append(g); }
  days.forEach((d, i) => { const bar = el('em'), b = el('button', 'day', bar), who = Object.keys(APPS).map(a => [APPS[a][0], sum(r => r.day === d && r.app === a && act(r))]).filter(x => x[1]).sort((a, b) => b[1] - a[1]), t = `${date(d)}: ${many(per[i], 'action')}${who.length ? '. ' + who.map(x => `${x[0]} ${num(x[1])}`).join(', ') + '.' : '.'}`; b.type = 'button'; bar.style.height = per[i] ? `max(3px,${per[i] / top * 100}%)` : 0; b.setAttribute('aria-label', t); b.onmouseenter = b.onfocus = b.onclick = () => { tip.textContent = t; }; plot.append(b); });
  out.push(plot, el('div', 'ticks', el('span', '', date(days[0])), el('span', '', date(days[15])), el('span', '', 'Today')), tip);
  const more = el('details', '', el('summary', '', 'Show the days as a table')); more.append(table(['Day', '#Actions'], days.map((d, i) => [date(d), num(per[i])]).filter((_, i) => per[i]).reverse())); out.push(more, h('By app'));
  out.push(table(['App', '#Visits', '#Chat', '#Lookup', '#Heard', '#Spoken'], Object.entries(APPS).map(([a, [n, l]]) => [`${n}, ${l}`, ...['open', 'chat', 'lookup', 'heard', 'voice'].map(k => num(sum(r => month(r) && r.app === a && r.kind === k)))]), 'apps'), p('Heard is a recording turned into text. Spoken is a line read by a natural voice.'));
  const chars = sum(r => r.day.slice(0, 7) === today.slice(0, 7) && r.kind === 'letters'); out.push(h('Natural voices this month'), p(`${many(chars, 'character')} sent to Azure so far. That’s what Azure bills by, and the Limits and bills sheet shows how much of the free amount is left. Phrases a visitor has already heard are replayed for free.`), p('These are counts and nothing else. There’s no record of who visited or what anyone said.'));
  return out;
}
// What each service gives away, how much is left, and what happens after. Limits are the providers' published ones, read December 2026.
const VOICE_FREE = 500000;
function pie(used, total) {
  const NS = 'http://www.w3.org/2000/svg', f = Math.min(used / total, 1), s = document.createElementNS(NS, 'svg'), add = (tag, o) => { const n = document.createElementNS(NS, tag); for (const k in o) n.setAttribute(k, o[k]); s.append(n); };
  s.setAttribute('viewBox', '0 0 200 200'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', `Pie chart: ${num(Math.min(used, total))} characters used, ${num(Math.max(total - used, 0))} left`);
  add('circle', { cx: 100, cy: 100, r: 96, class: f >= 1 ? 'used' : 'left' });
  if (f > 0 && f < 1) { const a = 2 * Math.PI * f; add('path', { d: `M100 100V4A96 96 0 ${f > .5 ? 1 : 0} 1 ${100 + 96 * Math.sin(a)} ${100 - 96 * Math.cos(a)}Z`, class: 'used' }); }
  return s;
}
function bills() {
  const { ready, rows = [], today = '' } = data.usage, sum = f => rows.filter(f).reduce((a, r) => a + r.n, 0), out = [p('What each service gives for free, how much is left, and what happens when it runs out.', 'lead'), h('Azure voices left this month')];
  if (ready) {
    const mine = r => r.kind === 'letters' && r.day.slice(0, 7) === today.slice(0, 7), used = sum(mine), left = Math.max(VOICE_FREE - used, 0), pct = used / VOICE_FREE * 100, share = !used ? '0%' : pct < 1 ? 'under 1%' : pct > 99 && left ? 'over 99%' : Math.round(pct) + '%';
    const row = (c, n, t) => el('div', c, el('dt', '', num(n)), el('dd', '', t));
    out.push(el('div', 'fuel', pie(used, VOICE_FREE), el('dl', '', row('left', left, 'characters left'), row('used', used, `characters used (${share})`))));
    out.push(p(`This is measured against Azure’s free ${num(VOICE_FREE)} characters a month, using this site’s own count. Azure counts each kanji as two characters and also counts most formatting code sent with the text, so its total can be higher. The Azure portal has the official number.`));
  } else out.push(p(`The chart needs the usage counter, which isn’t connected yet. Azure’s free amount is ${num(VOICE_FREE)} characters a month.`));
  out.push(h('How Azure bills for voices'), table(['Plan', 'Free amount', 'After that'], [['Free (F0)', '500,000 characters each month', 'Voices stop until the next month. This plan has no paid rate.'], ['Standard (S0)', 'None listed for these voices', 'Every character is billed. Microsoft’s own example uses $15 per million.']], 'parts'));
  out.push(h('How Workers AI bills'), p('Workers AI runs the chat and turns recordings into text. Cloudflare measures that work in neurons: longer chats, longer recordings and bigger models use more. The count starts over at midnight UTC, which is 6 pm Central in winter and 7 pm in summer.'));
  out.push(table(['Plan', 'Free amount', 'After that'], [['Workers Free', '10,000 neurons each day', 'Requests fail until the count starts over. Nothing is billed.'], ['Workers Paid', '10,000 neurons each day', '$0.011 for every extra 1,000 neurons, on top of the plan’s $5 a month.']], 'parts'));
  if (ready) { const t = k => sum(r => r.day === today && r.kind === k); out.push(p(`So far today: ${t('chat') === 1 ? '1 chat reply' : num(t('chat')) + ' chat replies'}, ${many(t('lookup'), 'lookup')} and ${many(t('heard'), 'recording')}. This site doesn’t count neurons. Cloudflare’s Workers AI page shows them.`)); }
  out.push(h('What keeps the bill at zero'), el('ol', 'steps', ...['The Azure Speech resource stays on Free (F0).', 'The Cloudflare account stays on Workers Free.', 'The natural voices stay behind the passcode, so visitors can’t use up the characters.'].map(x => el('li', '', el('span', '', x)))));
  return out;
}
function runs() {
  const r = data.record.runs, box = (t, s) => el('div', 'box', el('b', '', t), el('small', '', s)), flow = el('div', 'flow', box('A visitor’s browser', 'Phone or computer'), el('div', 'fork'), el('div', 'stack', box('GitHub Pages', 'Pages, pictures and scripts'), box('Cloudflare Worker', 'Checks, limits and counts')), el('div', 'fork low'), el('div', 'stack', box('Workers AI', 'Conversation and listening'), box('Azure Speech', 'Natural voices')));
  return [p(r.intro, 'lead'), flow, h('What each part does'), table(['Part', 'Its job', 'Cost'], r.parts, 'parts'), h('What’s kept, and where'), table(['', ''], r.kept, 'parts')];
}
function built() {
  const b = data.record.built, figs = el('dl', 'figs', ...b.numbers.map(([n, t]) => el('div', '', el('dt', '', n), el('dd', '', t))));
  return [p(b.intro, 'lead'), figs, h('Who did what'), el('div', 'two', ...b.who.map(([n, l]) => el('div', '', el('h3', '', n), el('ul', '', ...l.map(x => el('li', '', x)))))), h('How it came together'), el('ol', 'years', ...b.time.map(([d, t, x]) => el('li', '', el('time', '', d), el('div', '', el('b', '', t), x)))), h('How one change gets made'), el('ol', 'steps', ...b.steps.map(x => el('li', '', el('span', '', x))))];
}
function changes() {
  const c = data.record.changes, NS = 'http://www.w3.org/2000/svg', delta = n => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 48 44'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<path d="M24 3 45 41H3Z" fill="none" stroke="#ff8d7c" stroke-width="2.500" stroke-linejoin="round"/><text x="24" y="35" text-anchor="middle" font-size="18" font-weight="650" fill="#ff8d7c"></text>'; s.lastChild.textContent = n; return s; };
  return [p(c.intro, 'lead'), el('ol', 'reds', ...c.list.map(([t, was, now, why], i) => el('li', '', delta(i + 1), el('div', '', el('h3', '', t), el('p', '', el('s', '', was)), el('p', 'now', now), el('p', 'because', why)))))];
}
const SHEETS = [['Use', use], ['Limits and bills', bills], ['How it runs', runs], ['How it was made', built], ['Field changes', changes]], index = document.querySelector('.index');
function draw(i, focus) { [...index.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; if (k === i && focus) b.focus(); }); $('no').textContent = `${i + 1} of ${SHEETS.length}`; $('view').replaceChildren(...SHEETS[i][1]()); }
SHEETS.forEach(([t], i) => { const b = el('button', '', el('b', '', `Sheet ${i + 1}`), el('span', '', t)); b.type = 'button'; b.setAttribute('role', 'tab'); b.onclick = () => draw(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) draw((i + d + SHEETS.length) % SHEETS.length, true); }; index.append(b); });

function lock(text = '') { data = null; keep.set(''); $('view').replaceChildren(); $('inside').hidden = true; $('gate').hidden = false; $('no').textContent = 'Cover'; $('pass').value = ''; $('say').textContent = text; }
async function open(pass) {
  $('say').textContent = ''; $('open').disabled = true;
  try {
    const res = await fetch(API + '/record', { method: 'POST', signal: AbortSignal.timeout(15000), headers: { 'Content-Type': 'application/json', 'X-Record-Secret': encodeURIComponent(pass) }, body: '{}' }), got = await res.json().catch(() => ({}));
    if (!res.ok) { lock(res.status === 404 || res.status === 503 || (res.status === 401 && got.error !== 'password') ? 'This page isn’t switched on yet.' : got.message || 'That didn’t work. Try again.'); return; }
    data = got; keep.set(pass); $('gate').hidden = true; $('inside').hidden = false; draw(0);
  } catch { $('say').textContent = 'Couldn’t reach the server. Check your connection and try again.'; } finally { $('open').disabled = false; }
}
$('gate').onsubmit = e => { e.preventDefault(); const v = $('pass').value.trim(); if (v) open(v); };
$('leave').onclick = () => { lock(); $('pass').focus(); };
if (keep.get()) open(keep.get());
})();
