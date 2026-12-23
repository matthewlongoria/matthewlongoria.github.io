/* What falls behind each page: cherry petals, snow or pastel papel picado. The header button turns it on or off. */
(() => { 'use strict';
const kind = window.TUTOR.drift, root = document.documentElement, toggle = document.getElementById('drift');
const NAME = { petals: 'Petals', snow: 'Snow', papel: 'Papel' }[kind];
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
const K = {
  petals: { art: () => [petal('#fff0f5', '#f59ab8'), petal('#ffd9e5', '#f7a9c3'), petal('#ffe9f0', '#ee86a9')], size: [13, 26], fall: [26, 58], sway: [14, 42], per: 27, max: 60, flip: 1 },
  snow: { art: () => [dot(), dot(), dot(), crystal()], size: [6, 17], fall: [22, 62], sway: [8, 26], per: 15, max: 110, flip: 0 },
  papel: { art: () => ['#f9b4d2', '#ffdf85', '#a5dfcf', '#cbb8f0', '#a6d1f6', '#ffc09c'].map((c, i) => paper(c, i % 2)), size: [20, 34], fall: [28, 60], sway: [16, 46], per: 38, max: 42, flip: 1 }
}[kind];
let art, bits = [], W = 0, H = 0, raf = 0, last = 0, clock = 0, on = false;
const make = y => ({ img: art[Math.floor(Math.random() * art.length)], x: Math.random() * W, y: y ?? R(-H, 0) * .2 - 30, s: R(...K.size), v: R(...K.fall), a: R(...K.sway), w: R(.5, 1.3), p: R(0, 7), r: R(0, 7), q: R(-.9, .9), f: R(.7, 1.8) });
function size() {
  const d = Math.min(2, devicePixelRatio || 1), old = W; W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  if (old) bits.forEach(b => { b.x *= W / old; });
  const n = Math.min(K.max, Math.round(W / K.per) + 9); while (bits.length < n) bits.push(make(Math.random() * H)); bits.length = n;
}
function frame(t) {
  raf = requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; clock += dt; g.clearRect(0, 0, W, H);
  const wind = -14 + Math.sin(clock * .23) * 16 + Math.sin(clock * .61) * 7;
  bits.forEach((b, i) => {
    b.y += b.v * dt; b.x += (wind * b.s / 16 + Math.cos(clock * b.w + b.p) * b.a * b.w) * dt; b.r += b.q * dt;
    if (b.y > H + 40) { bits[i] = make(-30); return; } if (b.x < -40) b.x = W + 38; else if (b.x > W + 40) b.x = -38;
    g.save(); g.translate(b.x, b.y); g.rotate(b.r); if (K.flip) g.scale(1, .28 + .72 * Math.abs(Math.cos(clock * b.f + b.p))); g.drawImage(b.img, -b.s / 2, -b.s / 2, b.s, b.s); g.restore();
  });
}
function run() { cancelAnimationFrame(raf); raf = 0; if (on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
function set(v) {
  on = v; root.dataset.drift = v ? 'on' : 'off'; toggle.textContent = `${NAME}: ${v ? 'on' : 'off'}`; toggle.setAttribute('aria-pressed', v); cv.hidden = !v;
  if (v) { art ||= K.art(); size(); } run();
}
let saved = null; try { saved = localStorage.getItem('tutors.drift'); } catch {}
toggle.hidden = false; toggle.onclick = () => { set(!on); try { localStorage.setItem('tutors.drift', on ? 'on' : 'off'); } catch {} };
document.addEventListener('visibilitychange', run); addEventListener('resize', () => { if (on) size(); });
// A visitor whose device asks for less motion starts with it off, and can still turn it on.
set(saved ? saved === 'on' : !matchMedia('(prefers-reduced-motion:reduce)').matches);
})();
