/* Background sounds for the place you picked, made in the browser. Off until switched on, quieter while a voice plays, silent while the mic listens. */
(() => { 'use strict';
const T = window.TUTOR, U = window.tutor, { el, store } = U, AC = window.AudioContext || window.webkitAudioContext, scenes = document.getElementById('scenes'), session = document.getElementById('session'); if (!AC || !scenes) return;
const PLACES = {
  ja: { chat: 'birds wind', cafe: 'murmur clink', ramen: 'murmur sizzle clink', konbini: 'hum door', station: 'rumble murmur chime', hotel: 'hum far', games: 'blips', izakaya: 'murmur clink', shop: 'murmur door', taxi: 'engine', airport: 'murmur chime', ryokan: 'water drip', temple: 'birds wind bell', pharmacy: 'hum door', koban: 'street birds' },
  es: { chat: 'birds street', tacos: 'sizzle murmur', market: 'murmur birds', bakery: 'hum clink', way: 'street birds', hotel: 'water birds', music: 'pluck' },
  fr: { chat: 'wind', cafe: 'murmur clink', bakery: 'hum clink', market: 'murmur', way: 'wind street', hotel: 'hum far', sugar: 'fire drip' },
  pt: { chat: 'waves birds', beach: 'waves', juice: 'murmur clink', bakery: 'murmur clink', market: 'murmur birds', way: 'street birds', hotel: 'waves' },
  la: { chat: 'birds wind', popina: 'murmur fire', forum: 'murmur birds', way: 'birds wind', baths: 'water drip', home: 'water birds', school: 'far birds', ecclesia: 'far bell' }
}[T.lang];
let ctx = null, out = null, now = '', live = [], timers = [], duck = 1, on = store.get('ambience', false) === true;
const night = () => { const h = new Date().getHours(); return h < 5 || h > 19; }, r = (a, b) => a + Math.random() * (b - a);
let NOISE = null; const noise = () => { if (!NOISE) { const n = ctx.sampleRate * 4; NOISE = ctx.createBuffer(1, n, ctx.sampleRate); const d = NOISE.getChannelData(0); let a = 0; for (let i = 0; i < n; i++) { a = a * .96 + (Math.random() * 2 - 1) * .2; d[i] = a; } for (let i = 0; i < 4000; i++) d[i] = d[i] * i / 4000 + d[n - 4000 + i] * (1 - i / 4000); } const s = ctx.createBufferSource(); s.buffer = NOISE; s.loop = true; s.loopEnd = 4 - 4000 / ctx.sampleRate; return s; };
// a steady bed of filtered noise, with a slow swell if asked
function bed(type, f, q, g, rate, depth) { const s = noise(), b = ctx.createBiquadFilter(), v = ctx.createGain(); b.type = type; b.frequency.value = f; b.Q.value = q; v.gain.value = g; s.connect(b).connect(v).connect(out); s.start(0, r(0, 3)); live.push(s); if (rate) { const o = ctx.createOscillator(), k = ctx.createGain(); o.frequency.value = rate; k.gain.value = g * depth; o.connect(k).connect(v.gain); o.start(); live.push(o); } }
function tone(f, len, g, type = 'sine', to, at = 0) { const t = ctx.currentTime + at, o = ctx.createOscillator(), v = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g * 2.4, t + Math.min(.02, len / 4)); v.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(v).connect(out); o.start(t); o.stop(t + len + .05); }
function every(a, b, f, first = r(.5, b / 2)) { const go = s => { const id = setTimeout(() => { timers.splice(timers.indexOf(id), 1); f(); go(r(a, b)); }, s * 1000); timers.push(id); }; go(first); }
const MAKE = {
  murmur: () => { bed('bandpass', 420, 1.1, .5, .23, .3); bed('bandpass', 780, 2.2, .3, .37, .55); bed('bandpass', 1250, 3, .12, .61, .7); },
  clink: () => every(2.5, 8, () => { const f = r(2300, 3600); tone(f, .16, .022); tone(f * 1.51, .1, .012); }),
  sizzle: () => { bed('highpass', 3800, .5, .55, 5.3, .35); every(4, 10, () => { for (let i = 0; i < 3; i++) tone(r(500, 800), .05, .02, 'triangle', 300, i * .17); }); },
  hum: () => { bed('lowpass', 170, .8, .35); }, far: () => bed('bandpass', 350, .8, .12, .11, .5), engine: () => { bed('lowpass', 140, 1.5, .4, .17, .25); bed('bandpass', 600, .6, .08); }, street: () => { bed('lowpass', 420, .6, .28, .07, .7); }, rumble: () => bed('lowpass', 120, 1.2, .34, .05, .8),
  wind: () => { bed('bandpass', 480, 1.6, .3, .08, .8); bed('bandpass', 900, 3, .07, .13, .9); }, waves: () => { bed('lowpass', 700, .5, .3, .1, .85); bed('highpass', 2200, .4, .16, .1, .95); }, water: () => { bed('bandpass', 1500, .7, .24, .9, .2); bed('highpass', 3000, .5, .1, 1.7, .3); }, fire: () => { bed('lowpass', 260, .7, .4, .6, .3); every(.15, 1.2, () => tone(r(900, 2600), .025, r(.008, .03), 'square', 300)); },
  drip: () => every(2, 6, () => { const f = r(700, 1300); tone(f, .22, .035, 'sine', f * 1.7); }),
  birds: () => { if (night()) { every(.9, 1.6, () => { for (let i = 0; i < 4; i++) tone(4300, .045, .009, 'triangle', null, i * .07); }); return; } every(3, 9, () => { const f = r(2300, 3700), n = 2 + Math.floor(r(0, 4)); for (let i = 0; i < n; i++) tone(f * r(.95, 1.1), .11, .02, 'sine', f * r(.75, 1.35), i * .15); }); },
  bell: () => every(24, 40, () => { [1, 2.01, 2.74, 4.1].forEach((m, i) => tone(132 * m, 6 - i, .09 / (i + 1))); }, 4),
  door: () => every(18, 34, () => { tone(784, .5, .03); tone(622, .8, .03, 'sine', null, .32); }), chime: () => every(20, 38, () => [523, 659, 784].forEach((f, i) => tone(f, .9, .028, 'sine', null, i * .28))),
  blips: () => { bed('lowpass', 200, .7, .15); every(.8, 3, () => { const f = [262, 330, 392, 523][Math.floor(r(0, 4))]; tone(f, .09, .012, 'square'); tone(f * 1.5, .09, .012, 'square', null, .11); }); }, pluck: () => { bed('bandpass', 420, 1.1, .16, .23, .3); const S = [196, 220, 247, 294, 330, 392, 440, 494]; let k = 3; every(.32, .68, () => { k = Math.max(0, Math.min(7, k + Math.floor(r(-2, 3)))); tone(S[k], .9, .035, 'triangle'); }, .3); }
};
const scene = () => document.querySelector('[name=scene]:checked')?.value, wanted = () => on && !document.hidden && document.body.dataset.tab === 'speak' && PLACES[scene()] || '';
const level = (t = .25) => { if (out) out.gain.setTargetAtTime(.32 * duck, ctx.currentTime, t); };
function stop() { timers.forEach(clearTimeout); timers = []; const old = live, was = out; live = []; if (!was) return; out = null; was.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => { old.forEach(s => { try { s.stop(); } catch { /* already over */ } }); was.disconnect(); }, 600); }
function sync() { const w = wanted(); if (w === now) return; now = w; stop(); if (!w) { setTimeout(() => { if (!now) ctx?.suspend(); }, 700); return; } ctx ||= new AC(); ctx.resume(); out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination); w.split(' ').forEach(k => MAKE[k]()); level(.6); }
const b = el('button', 'secondary ambi'), l = el('label'), c = el('input'); b.type = 'button'; c.type = 'checkbox'; l.append(c, 'Sounds'); document.getElementById('optSlow').parentNode.before(l); l.className = 'ambiL';
const draw = () => { b.textContent = on ? 'Place sounds are on' : 'Turn on place sounds'; b.setAttribute('aria-pressed', on); c.checked = on; }, set = v => { on = v; store.set('ambience', on); draw(); sync(); };
b.onclick = () => set(!on); c.onchange = () => set(c.checked); (document.getElementById('moreScenes') || scenes).after(b); draw();
scenes.addEventListener('change', () => setTimeout(sync)); document.addEventListener('visibilitychange', sync); new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['data-tab'] });
addEventListener('act', e => { const s = e.detail.state; duck = s === 'listen' ? 0 : s === 'talk' ? .3 : ['idle', 'huh', 'oops', 'mood'].includes(s) ? 1 : duck; level(s === 'listen' ? .03 : .25); });
// a browser only starts sound after a tap, so if it was left on, the first tap brings it back
if (on) addEventListener('pointerup', () => sync(), { once: true });
window.AMBI = { get now() { return now; }, get live() { return live.length; }, get level() { return out?.gain.value ?? 0; }, get ctx() { return ctx; }, PLACES, MAKE };
})();
