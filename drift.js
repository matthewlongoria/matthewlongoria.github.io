/* What moves behind each page: cherry petals, snow with maple leaves, pastel papel picado with bluebonnets, birds and feathers, or laurel leaves. The header button turns it on or off. */
(() => { 'use strict';
const kind = window.TUTOR.drift, root = document.documentElement, toggle = document.getElementById('drift');
const ALL = { petals: 'Petals', maple: 'Maple leaves', snow: 'Snow', papel: 'Papel', birds: 'Birds', laurel: 'Laurel' }; let NAME = ALL[kind];
const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.className = 'falling'; cv.setAttribute('aria-hidden', 'true');
document.querySelector('.scenery').after(cv);
const R = (a, b) => a + Math.random() * (b - a), S = 96;
function sprite(draw) { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.translate(S / 2, S / 2); draw(x); return c; }
const petal = (a, b) => sprite(x => { // one notched sakura petal
  const f = x.createLinearGradient(0, -40, 0, 42); f.addColorStop(0, a); f.addColorStop(1, b); x.fillStyle = f;
  x.beginPath(); x.moveTo(0, 42); x.bezierCurveTo(-34, 20, -36, -20, -13, -40); x.lineTo(0, -27); x.lineTo(13, -40); x.bezierCurveTo(36, -20, 34, 20, 0, 42); x.fill();
  x.strokeStyle = 'rgba(214,92,132,.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 36); x.lineTo(0, -14); x.stroke(); });
const dot = () => sprite(x => { const f = x.createRadialGradient(0, 0, 6, 0, 0, 40); f.addColorStop(0, '#fff'); f.addColorStop(.55, 'rgba(255,255,255,.95)'); f.addColorStop(.72, 'rgba(150,178,216,.55)'); f.addColorStop(1, 'rgba(150,178,216,0)'); x.fillStyle = f; x.fillRect(-48, -48, 96, 96); });
const crystal = () => sprite(x => { for (const [w, c] of [[11, 'rgba(120,152,198,.55)'], [6, '#fff']]) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = 'round';
  for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -40); x.moveTo(-11, -35); x.lineTo(0, -24); x.lineTo(11, -35); x.stroke(); x.restore(); } } });
const paper = (color, cut) => sprite(x => { // a little cut-paper flag with a scalloped edge
  x.fillStyle = color; x.beginPath(); x.moveTo(-40, -34); x.lineTo(40, -34); x.lineTo(40, 24); for (let i = 0; i < 4; i++) x.arc(30 - i * 20, 24, 10, 0, Math.PI); x.fill();
  x.globalCompositeOperation = 'destination-out'; const hole = (a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  for (let i = -3; i <= 3; i++) hole(i * 11, -27, 2.6); for (let i = 0; i < 4; i++) hole(30 - i * 20, 25, 3.4);
  if (cut) for (let i = 0; i < 8; i++) { x.save(); x.translate(0, -2); x.rotate(i * Math.PI / 4); x.beginPath(); x.ellipse(0, -11, 3.6, 7, 0, 0, 7); x.fill(); x.restore(); }
  else { x.beginPath(); x.moveTo(0, -20); x.lineTo(15, -2); x.lineTo(0, 16); x.lineTo(-15, -2); x.fill(); x.globalCompositeOperation = 'source-over'; x.beginPath(); x.arc(0, -2, 5, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; }
  for (const s of [-1, 1]) for (const y of [-12, 8]) { x.beginPath(); x.moveTo(s * 29, y - 6); x.lineTo(s * 34, y); x.lineTo(s * 29, y + 6); x.lineTo(s * 24, y); x.fill(); } });
const feather = (a, b) => sprite(x => { x.fillStyle = a; x.beginPath(); x.moveTo(0, 44); x.bezierCurveTo(-20, 22, -17, -24, 2, -44); x.bezierCurveTo(19, -22, 18, 22, 0, 44); x.fill();
  x.fillStyle = b; x.beginPath(); x.moveTo(1, 30); x.bezierCurveTo(14, 14, 14, -20, 2, -44); x.lineTo(1, 30); x.fill(); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(0, 47); x.lineTo(2, -30); x.stroke(); });
const leaf = (a, b, vein) => sprite(x => { x.fillStyle = a; x.beginPath(); x.moveTo(0, 42); x.bezierCurveTo(-24, 18, -20, -22, 0, -44); x.bezierCurveTo(20, -22, 24, 18, 0, 42); x.fill(); x.fillStyle = b; x.beginPath(); x.moveTo(0, 42); x.bezierCurveTo(24, 18, 20, -22, 0, -44); x.fill();
  x.strokeStyle = vein; x.lineWidth = 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 47); x.lineTo(0, -34); for (const y of [22, 4, -14]) { x.moveTo(0, y); x.lineTo(-11, y - 10); x.moveTo(0, y); x.lineTo(11, y - 10); } x.stroke(); });
const maple = (a, b) => sprite(x => { // a maple leaf: half its outline, mirrored
  const half = [[0, -44], [7, -30], [17, -35], [15, -16], [27, -26], [30, -18], [42, -20], [37, -7], [43, -3], [22, 14], [25, 22], [3, 19]], path = () => { x.beginPath(); half.forEach(([p, q], i) => (i ? x.lineTo(p, q) : x.moveTo(p, q))); [...half].reverse().forEach(([p, q]) => x.lineTo(-p, q)); x.closePath(); };
  const f = x.createLinearGradient(-30, -40, 30, 30); f.addColorStop(0, a); f.addColorStop(1, b); x.strokeStyle = b; x.lineWidth = 4; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, 16); x.quadraticCurveTo(2, 34, -5, 45); x.stroke(); x.fillStyle = f; path(); x.fill(); x.lineWidth = 2; x.stroke();
  x.strokeStyle = 'rgba(255,240,220,.6)'; x.lineWidth = 1.8; x.beginPath(); for (const [p, q] of [[0, -36], [30, -14], [-30, -14], [19, 14], [-19, 14]]) { x.moveTo(0, 17); x.lineTo(p, q); } x.stroke(); });
const momiji = (a, b) => sprite(x => { // the Japanese one: seven slim fingers
  x.scale(2.05, 2.05); x.translate(0, 2); x.strokeStyle = b; x.lineWidth = 1.6; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(1, 10, -2, 18); x.stroke(); const f = x.createLinearGradient(-14, -18, 12, 10); f.addColorStop(0, a); f.addColorStop(1, b); x.fillStyle = f; x.fill(new Path2D('M-0.5 1.9Q-3.0 3.7 -7.4 5.4Q-4.5 1.7 -5.0 1.3Q-7.9 0.4 -15.1 -2.1Q-7.5 -2.6 -5.2 -2.9Q-7.8 -6.1 -12.5 -14.3Q-4.9 -8.6 -2.3 -6.2Q-2.0 -10.2 0.0 -20.0Q2.0 -10.2 2.3 -6.2Q4.9 -8.6 12.5 -14.3Q7.8 -6.1 5.2 -2.9Q7.5 -2.6 15.1 -2.1Q7.9 0.4 5.0 1.3Q4.5 1.7 7.4 5.4Q3.0 3.7 0.5 1.9z')); });
const bonnet = (a, b) => sprite(x => { // a Texas bluebonnet: a spike of little blue pouches with a white tip
  x.strokeStyle = '#5f9a62'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 46); x.quadraticCurveTo(3, 20, 0, -30); x.stroke(); x.fillStyle = '#77b07a'; for (const r of [-1.25, -.75, .75, 1.25]) { x.save(); x.translate(0, 36); x.rotate(r); x.beginPath(); x.ellipse(0, -11, 4, 12, 0, 0, 7); x.fill(); x.restore(); }
  for (let i = 0; i < 6; i++) { const y = 17 - i * 9, w = 13 - i * 1.5; for (const s of [-1, 1]) { x.fillStyle = i % 2 ? a : b; x.beginPath(); x.ellipse(s * w * .72, y, w * .72, 6.2, s * -.5, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(s * w * .55, y - 2, 2, 0, 7); x.fill(); } }
  x.fillStyle = '#fff'; for (const [p, q, r] of [[0, -40, 4.5], [-3.5, -34, 4], [3.5, -34, 4]]) { x.beginPath(); x.arc(p, q, r, 0, 7); x.fill(); } });
const as = (c, k, flip, spin) => Object.assign(c, { k, flip, spin }); // its own size, whether it turns over as it falls, and how far it may lean
// body, wing, under-wing, tail, beak, and whether the beak is a toucan's
const FLOCK = [['#23934f', '#1b7a40', '#ffc42e', '#e8432e', '#f3e2bd', 0], ['#22282e', '#15191d', '#4a545d', '#15191d', '#ff9326', 1], ['#e2402b', '#c62f1d', '#ffc42e', '#f08a1c', '#f6ead0', 0], ['#ffcf3a', '#f0b01c', '#fff0b8', '#7fb53b', '#f28a2a', 0]];
function bird(c, x, y, s, dir, flap) { // drawn facing right
  const [body, wing, under, tail, beak, toucan] = c, w = (col, k, dx) => { g.save(); g.translate(dx, -5); g.scale(1, k); g.fillStyle = col; g.beginPath(); g.moveTo(9, 0); g.bezierCurveTo(4, -20, -10, -42, -30, -46); g.bezierCurveTo(-27, -36, -26, -24, -20, -12); g.lineTo(-10, 0); g.fill(); g.restore(); };
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.rotate(-.06);
  w(under, flap * .9, 5); g.fillStyle = tail; g.beginPath(); g.moveTo(-14, -4); g.lineTo(-54, 2); g.lineTo(-47, 7); g.lineTo(-52, 13); g.lineTo(-12, 7); g.fill();
  g.fillStyle = body; g.beginPath(); g.moveTo(-20, 2); g.bezierCurveTo(-10, -13, 12, -14, 20, -15); g.bezierCurveTo(33, -17, 36, -1, 27, 3); g.bezierCurveTo(16, 13, -6, 14, -20, 2); g.fill();
  if (toucan) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(24, -1, 8, 7, 0, 0, 7); g.fill(); }
  g.fillStyle = beak; g.beginPath(); if (toucan) { g.moveTo(31, -11); g.bezierCurveTo(48, -15, 60, -8, 61, 3); g.bezierCurveTo(52, -3, 42, -1, 31, 0); } else { g.moveTo(32, -11); g.bezierCurveTo(42, -11, 43, -2, 37, 4); g.bezierCurveTo(37, -1, 34, -2, 31, -2); } g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(25, -9, 3.6, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(26, -9, 1.9, 0, 7); g.fill();
  w(wing, flap, -2); g.restore();
}
const MORE = {
  maple: { art: () => [['#e8553c', '#b8231f'], ['#f08a3c', '#cf4f1f'], ['#f2b13f', '#d9801f'], ['#c0302b', '#861a22'], ['#a9c457', '#7a9c3a']].map(c => momiji(...c)), size: [20, 38], fall: [24, 52], sway: [22, 60], per: 40, max: 40, flip: 1 },
  birds: { art: () => [feather('#2aa35a', '#1b7a40'), feather('#ffcf3a', '#f0a81c'), feather('#ef5136', '#c62f1d'), feather('#33b3c4', '#1c8a9d'), feather('#ff9a4d', '#e8712a')], size: [16, 29], fall: [20, 44], sway: [22, 58], per: 42, max: 34, flip: 1, flock: 5 },
  laurel: { art: () => [leaf('#6f9a4c', '#557f3a', 'rgba(240,248,214,.75)'), leaf('#86a95a', '#6a8f45', 'rgba(245,250,222,.75)'), leaf('#e9bf52', '#cf9c2c', 'rgba(255,248,214,.85)')], size: [15, 27], fall: [22, 48], sway: [18, 48], per: 40, max: 38, flip: 1 },
  petals: { art: () => [petal('#fff0f5', '#f59ab8'), petal('#ffd9e5', '#f7a9c3'), petal('#ffe9f0', '#ee86a9')], size: [13, 26], fall: [26, 58], sway: [14, 42], per: 27, max: 60, flip: 1 },
  snow: { art: () => [dot(), dot(), dot(), dot(), crystal(), crystal(), ...[['#e8553c', '#b8231f'], ['#f08a3c', '#cf4f1f'], ['#f2b13f', '#d9801f']].slice(0, 2).map(c => as(maple(...c), 2.1, 1))], size: [6, 17], fall: [22, 62], sway: [8, 26], per: 15, max: 110, flip: 0 },
  papel: { art: () => ['#f9b4d2', '#ffdf85', '#a5dfcf', '#cbb8f0', '#a6d1f6', '#ffc09c'].map((c, i) => paper(c, i % 2)).concat([as(bonnet('#6f8fe0', '#4d6dcb'), 1.35, 0, .5), as(bonnet('#8aa2ea', '#6480d6'), 1.35, 0, .5), as(bonnet('#6f8fe0', '#5b78d4'), 1.2, 0, .5)]), size: [20, 34], fall: [28, 60], sway: [16, 46], per: 38, max: 42, flip: 1 }
};
let K = MORE[kind];
let art, birds = [], bits = [], W = 0, H = 0, raf = 0, last = 0, clock = 0, on = false;
const make = y => ({ img: art[Math.floor(Math.random() * art.length)], x: Math.random() * W, y: y ?? R(-H, 0) * .2 - 30, s: R(...K.size), v: R(...K.fall), a: R(...K.sway), w: R(.5, 1.3), p: R(0, 7), r: R(0, 7), q: R(-.9, .9), f: R(.7, 1.8) });
const fly = (i, at) => { const dir = i % 2 ? -1 : 1, s = R(.62, 1.05) * (innerWidth < 640 ? .72 : 1); return { c: FLOCK[i % FLOCK.length], dir, s, v: R(48, 86) * s, y: R(.12, .62), p: R(0, 7), b: R(6, 8.5), x: at === undefined ? (dir > 0 ? -R(70, 420) : W + R(70, 420)) : at * W }; };
function size() {
  const d = Math.min(2, devicePixelRatio || 1), old = W; W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  if (old) bits.forEach(b => { b.x *= W / old; });
  const n = Math.min(K.max, Math.round(W / K.per) + 9); while (bits.length < n) bits.push(make(Math.random() * H)); bits.length = n;
  if (K.flock) { const m = W < 640 ? 3 : K.flock; while (birds.length < m) birds.push(fly(birds.length, Math.random())); birds.length = m; }
}
function frame(t) {
  raf = requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; clock += dt; g.clearRect(0, 0, W, H);
  const wind = -14 + Math.sin(clock * .23) * 16 + Math.sin(clock * .61) * 7;
  bits.forEach((b, i) => {
    b.y += b.v * dt; b.x += (wind * b.s / 16 + Math.cos(clock * b.w + b.p) * b.a * b.w) * dt; b.r += b.q * dt;
    if (b.y > H + 40) { bits[i] = make(-30); return; } if (b.x < -40) b.x = W + 38; else if (b.x > W + 40) b.x = -38;
    g.save(); g.translate(b.x, b.y); const m = b.img, s = b.s * (m.k || 1); g.rotate(m.spin ? Math.sin(b.r) * m.spin : b.r); if (m.flip ?? K.flip) g.scale(1, .28 + .72 * Math.abs(Math.cos(clock * b.f + b.p))); g.drawImage(m, -s / 2, -s / 2, s, s); g.restore();
  });
  birds.forEach((b, i) => { b.x += b.dir * b.v * dt; if (b.dir > 0 ? b.x > W + 80 : b.x < -80) birds[i] = fly(i);
    const beat = Math.sin(clock * b.b + b.p), glide = Math.sin(clock * .5 + b.p) > .45; bird(b.c, b.x, b.y * H + Math.sin(clock * .9 + b.p) * 16 - (glide ? 0 : beat * 3), b.s, b.dir, glide ? .42 : .15 + beat * .85); });
}
function run() { cancelAnimationFrame(raf); raf = 0; if (on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
function set(v) {
  on = v; root.dataset.drift = v ? 'on' : 'off'; toggle.textContent = `${NAME}: ${v ? 'on' : 'off'}`; toggle.setAttribute('aria-pressed', v); cv.hidden = !v;
  if (v) { art ||= K.art(); size(); } run();
}
let saved = null; try { saved = localStorage.getItem('tutors.drift'); } catch {}
toggle.hidden = false; toggle.onclick = () => { set(!on); try { localStorage.setItem('tutors.drift', on ? 'on' : 'off'); } catch {} };
// one tab can have its own season: Kaiwa's Class tab turns the petals into maple leaves
const dress = () => { const k = document.body.dataset.tab === 'class' ? 'maple' : kind; if (K === MORE[k]) return; K = MORE[k]; NAME = ALL[k]; art = null; bits = []; set(on); };
if (kind === 'petals') { new MutationObserver(dress).observe(document.body, { attributes: true, attributeFilter: ['data-tab'] }); setTimeout(dress); }
document.addEventListener('visibilitychange', run); addEventListener('resize', () => { if (on) size(); });
// A visitor whose device asks for less motion starts with it off, and can still turn it on.
set(saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion:reduce)').matches);
})();
