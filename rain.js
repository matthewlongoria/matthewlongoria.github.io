/* Home page background: water droplets falling past an aerial fiber line. The corner button turns the motion on or off. */
(() => { 'use strict';
const cv = document.createElement('canvas'), g = cv.getContext('2d');
cv.className = 'rainfall'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv);
const toggle = document.createElement('button');
toggle.type = 'button'; toggle.id = 'rain-toggle'; toggle.className = 'secondary'; document.body.append(toggle);

const R = (a, b) => a + Math.random() * (b - a), layer = () => document.createElement('canvas');
let W = 0, H = 0, D = 1, raf = 0, last = 0, clock = 0, on = false;
let poles = [], path = [], total = 0, lineY, back, fiber, drops = [], rings = [], beads = [], pulses = [];

/* ---------- Droplet: one glossy teardrop, drawn once and reused ---------- */
const drop = (() => { const c = layer(); c.width = 64; c.height = 112; const x = c.getContext('2d'); x.translate(32, 0);
  const f = x.createLinearGradient(0, 4, 0, 108); f.addColorStop(0, 'rgba(190,238,255,.15)'); f.addColorStop(.55, 'rgba(120,214,255,.6)'); f.addColorStop(1, 'rgba(215,247,255,.95)');
  x.fillStyle = f; x.beginPath(); x.moveTo(0, 4); x.bezierCurveTo(5, 38, 27, 54, 27, 80); x.arc(0, 80, 27, 0, Math.PI); x.bezierCurveTo(-27, 54, -5, 38, 0, 4); x.fill();
  x.strokeStyle = 'rgba(235,252,255,.75)'; x.lineWidth = 2.5; x.stroke();
  x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.ellipse(-11, 76, 5, 11, .35, 0, 7); x.fill(); return c; })();

/* ---------- Pole line: large at the right, shrinking toward the hills ---------- */
const sag = (a, b, t, d) => a + (b - a) * t + 4 * d * t * (1 - t);
function context(c) { c.width = W * D; c.height = H * D; const x = c.getContext('2d'); x.setTransform(D, 0, 0, D, 0, 0); return x; }
function span(x, a, b, ax, ay, bx, by, droop) { // tapered wire between two poles
  for (let i = 0; i < 24; i++) { const t = i / 24, u = (i + 1) / 24; x.lineWidth = Math.max(.6, droop.w * (a.s + (b.s - a.s) * t));
    x.beginPath(); x.moveTo(ax + (bx - ax) * t, sag(ay, by, t, droop.d)); x.lineTo(ax + (bx - ax) * u, sag(ay, by, u, droop.d)); x.stroke(); }
}
function build() {
  const base = Math.max(W, 760), r = .72; poles = [];
  // Pole 0 stands off the right edge so the line enters the picture instead of starting in it.
  let px = W + base * .2, s = 1.25;
  for (let i = 0; i < 9; i++) { const h = H * .56 * s, y = H * (.76 + .22 * s); poles.push({ x: px, s, y, top: y - h, arm: h * .13, att: y - h * .74 }); px -= base * .3 * s; s *= r; }

  back = back || layer(); fiber = fiber || layer();
  const b = context(back), f = context(fiber); b.lineCap = f.lineCap = 'round';
  b.strokeStyle = 'rgba(175,215,238,.5)';
  poles.forEach((p, i) => { const q = poles[i + 1]; if (!q) return;
    for (const k of [-1, -.42, 1]) span(b, p, q, p.x + k * p.arm, p.top + p.arm * .28, q.x + k * q.arm, q.top + q.arm * .28, { w: 1.3, d: H * .045 * q.s }); });
  poles.slice().reverse().forEach(p => {
    const w = 11 * p.s, wood = b.createLinearGradient(p.x - w / 2, 0, p.x + w / 2, 0);
    wood.addColorStop(0, '#1a3a52'); wood.addColorStop(.35, '#5d8aa6'); wood.addColorStop(1, '#0c2234');
    b.fillStyle = wood; b.beginPath(); b.moveTo(p.x - w * .36, p.top); b.lineTo(p.x + w * .36, p.top); b.lineTo(p.x + w * .55, p.y); b.lineTo(p.x - w * .55, p.y); b.fill();
    b.fillStyle = '#41708d'; b.fillRect(p.x - p.arm * 1.12, p.top + p.arm * .32, p.arm * 2.24, 6 * p.s);
    b.fillStyle = '#a9dcf3'; for (const k of [-1, -.42, 1]) b.fillRect(p.x + k * p.arm - 2 * p.s, p.top + p.arm * .2, 4 * p.s, 8 * p.s);
  });

  path = []; total = 0; lineY = new Float32Array(Math.ceil(W) + 2).fill(-1);
  for (let i = poles.length - 1; i > 0; i--) { const p = poles[i], q = poles[i - 1];
    for (let k = 0; k < 40; k++) { const t = k / 40, x = p.x + (q.x - p.x) * t, y = sag(p.att, q.att, t, H * .06 * p.s), sc = p.s + (q.s - p.s) * t, o = path[path.length - 1];
      if (o) total += Math.hypot(x - o.x, y - o.y) / sc; path.push({ x, y, s: sc, d: total }); } }
  for (let i = 1; i < path.length; i++) { const p = path[i - 1], q = path[i];
    for (let x = Math.max(0, Math.ceil(p.x)); x <= Math.min(W, q.x); x++) lineY[x] = p.y + (q.y - p.y) * (x - p.x) / (q.x - p.x); }
  f.lineCap = 'butt'; // soft glow, dark jacket, then the bright strand, each as its own pass
  for (const [w, c] of [[12, 'rgba(110,235,190,.16)'], [5, 'rgba(6,30,46,.9)'], [2.6, '#8ff5bd']]) { f.strokeStyle = c;
    for (let i = 1; i < path.length; i++) { const p = path[i - 1], q = path[i]; f.lineWidth = Math.max(.9, w * p.s); f.beginPath(); f.moveTo(p.x, p.y); f.lineTo(q.x + .4, q.y); f.stroke(); } }
  // Splice closure and slack loop hung on the strand beside each pole.
  for (let i = 1; i < poles.length - 1; i++) { const p = poles[i], x = p.x + 34 * p.s, y = (lineY[Math.round(x)] > 0 ? lineY[Math.round(x)] : p.att) + 9 * p.s;
    f.strokeStyle = 'rgba(134,240,176,.8)'; f.lineWidth = Math.max(.7, 1.5 * p.s); f.beginPath(); f.ellipse(p.x, p.att + 20 * p.s, 9 * p.s, 17 * p.s, 0, 0, 7); f.stroke();
    f.fillStyle = '#0b2233'; f.strokeStyle = 'rgba(155,233,255,.85)'; f.lineWidth = Math.max(.6, 1.3 * p.s); f.beginPath(); f.roundRect(x, y - 6 * p.s, 40 * p.s, 12 * p.s, 6 * p.s); f.fill(); f.stroke(); }
}
function at(d) { let a = 0, b = path.length - 1; while (b - a > 1) { const m = (a + b) >> 1; path[m].d < d ? a = m : b = m; }
  const p = path[a], q = path[b], t = (d - p.d) / (q.d - p.d || 1); return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t, s: p.s + (q.s - p.s) * t }; }

/* ---------- Motion ---------- */
const make = y => { const z = Math.random(); return { x: R(-10, W + 10), y: y ?? R(-120, -20), z, s: 5 + z * 9, v: 170 + z * 230, a: .5 + z * .5, end: H * (.84 + z * .15), hit: Math.random() < .45 }; };
function size() {
  const old = W; W = document.documentElement.clientWidth; H = innerHeight; D = Math.min(1.5, devicePixelRatio || 1);
  cv.width = W * D; cv.height = H * D; build();
  if (old) drops.forEach(b => { b.x *= W / old; });
  const n = Math.min(90, Math.round(W / 17) + 12); while (drops.length < n) drops.push(make(R(-H * .2, H * .8))); drops.length = n;
  if (!pulses.length) pulses = [0, .22, .45, .7].map((p, i) => ({ d: p * total, v: 210 + i * 26 })); pulses.forEach(p => { p.d %= total; });
}
function splash(x, y, z, flat) {
  if (flat) rings.push({ x, y, z, t: 0 });
  for (let i = 0; i < 4; i++) beads.push({ x, y, vx: R(-46, 46), vy: R(-95, -35), r: .8 + z * 1.1, t: 0 });
}
function paint(dt) {
  g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.drawImage(back, 0, 0, W, H);
  const shown = on ? 1 - Math.pow(1 - Math.min(1, clock / 2.6), 3) : 1; // the cable strings itself in on load
  if (shown < 1) { g.save(); g.beginPath(); g.rect(0, 0, W * shown, H); g.clip(); g.drawImage(fiber, 0, 0, W, H); g.restore(); } else g.drawImage(fiber, 0, 0, W, H);
  if (!on) return;
  g.lineCap = 'round';
  if (shown > .98) pulses.forEach(p => { p.d = (p.d + p.v * dt) % total; const h = at(p.d);
    for (let i = 7; i > 0; i--) { if (p.d - i * 11 < 0) continue; const q = at(p.d - i * 11); g.fillStyle = `rgba(155,233,255,${.42 * (1 - i / 8)})`; g.beginPath(); g.arc(q.x, q.y, 3.4 * q.s * (1 - i / 10), 0, 7); g.fill(); }
    g.fillStyle = 'rgba(79,214,255,.25)'; g.beginPath(); g.arc(h.x, h.y, 11 * h.s, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(h.x, h.y, Math.max(1.2, 3.6 * h.s), 0, 7); g.fill(); });
  drops.forEach((b, i) => { const y0 = b.y; b.y += b.v * dt; b.x -= 9 * dt;
    const ly = b.hit && shown === 1 ? lineY[Math.round(b.x)] : -1;
    if (ly > 0 && y0 < ly && b.y >= ly) { splash(b.x, ly, b.z, false); drops[i] = make(); return; }
    if (b.y >= b.end) { splash(b.x, b.end, b.z, true); drops[i] = make(); return; }
    g.globalAlpha = b.a; g.drawImage(drop, b.x - b.s / 2, b.y - b.s * 1.75, b.s, b.s * 1.75); }); g.globalAlpha = 1;
  rings = rings.filter(r => (r.t += dt) < .9); rings.forEach(r => { const k = r.t / .9, w = (5 + r.z * 20) * k; g.strokeStyle = `rgba(170,232,255,${.6 * (1 - k)})`; g.lineWidth = 1.2;
    g.beginPath(); g.ellipse(r.x, r.y, w, w * .3, 0, 0, 7); g.stroke(); });
  beads = beads.filter(b => (b.t += dt) < .4); g.fillStyle = 'rgba(205,243,255,.8)';
  beads.forEach(b => { b.vy += 420 * dt; b.x += b.vx * dt; b.y += b.vy * dt; g.beginPath(); g.arc(b.x, b.y, b.r * (1 - b.t / .5), 0, 7); g.fill(); });
}
function frame(t) { raf = requestAnimationFrame(frame); const real = Math.max(0, (t - last) / 1000), dt = Math.min(.05, real); last = t; clock += real; paint(dt); }
function run() { cancelAnimationFrame(raf); raf = 0; if (on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } else paint(0); }
function set(v) { on = v; document.documentElement.dataset.motion = v ? 'on' : 'off'; toggle.textContent = `Rain: ${v ? 'on' : 'off'}`; toggle.setAttribute('aria-pressed', v); run(); }

let saved = null; try { saved = localStorage.getItem('site.rain'); } catch {}
toggle.onclick = () => { set(!on); try { localStorage.setItem('site.rain', on ? 'on' : 'off'); } catch {} };
document.addEventListener('visibilitychange', run);
// Phone toolbars change the height while scrolling; only rebuild when the change is real.
addEventListener('resize', () => { if (document.documentElement.clientWidth !== W || Math.abs(innerHeight - H) > 120) { size(); if (!on) paint(0); } });
size();
// A visitor whose device asks for less motion sees the still line, and can turn the rain on.
set(saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion:reduce)').matches);
})();
