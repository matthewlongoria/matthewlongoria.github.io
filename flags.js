/* Flags on poles: real cloth, drawn pixel by pixel so the folds, the hem and the light move together.
   <div class="pole" data-flag="flag-japan.svg" data-ratio="1.5"></div>  CSS sets --len (pole height) and --cloth (flag width).
   Add data-hang for a Roman banner, which hangs from a crossbar instead. */
(() => { 'use strict';
const calm = matchMedia('(prefers-reduced-motion:reduce)'), all = new Set(), seen = new Set();
let raf = 0, last = 0;
const eye = new IntersectionObserver(es => { es.forEach(e => { const f = e.target.flag; if (e.isIntersecting) seen.add(f); else seen.delete(f); }); go(); });
const grow = new ResizeObserver(es => es.forEach(e => fit(e.target.flag)));
function plant(el) {
  if (el.flag) return; const cv = document.createElement('canvas'), img = new Image();
  const f = el.flag = { el, cv, g: cv.getContext('2d'), img, ratio: Number(el.dataset.ratio) || 1.5, hang: 'hang' in el.dataset, t: Math.random() * 9, k: '' }; cv.setAttribute('aria-hidden', 'true'); el.append(cv); all.add(f);
  img.onload = () => { f.ok = true; fit(f); eye.observe(el); }; img.src = el.dataset.flag; grow.observe(el);
}
function fit(f) {
  if (!f.ok) return; const s = getComputedStyle(f.el), len = f.el.offsetHeight, w = parseFloat(s.width) || 0; if (len < 8 || w < 8) return;
  const d = Math.min(3, devicePixelRatio || 1), key = [len, w, d].join(); if (f.k === key) return; f.k = key;
  // the canvas has room on every side for the wave, the ball on top and the shadow
  const W = Math.round(w * d), H = Math.round(w / f.ratio * d), pad = Math.ceil(H * .22), pole = Math.max(2.2, w * .045) * d, ball = pole * 1.05;
  if (f.hang) return fitHang(f, d, W, H, len * d);
  Object.assign(f, { d, W, H, pad, pole, ball, len: len * d, ox: Math.ceil(ball + 3 * d) });
  f.top = Math.ceil(ball * 2.3 + d); f.cv.width = f.ox + W + pad; f.cv.height = Math.ceil(f.top + Math.max(f.len, H + pad * 2)); f.cv.style.cssText = `width:${f.cv.width / d}px;height:${f.cv.height / d}px;left:${-f.ox / d}px;top:${-f.top / d}px`;
  // the flat flag: picture, woven thread, sewn hems and the white sleeve by the pole
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = W; c.height = H; g.imageSmoothingQuality = 'high'; g.drawImage(f.img, 0, 0, W, H);
  const hem = Math.max(1, H * .022); g.fillStyle = 'rgba(20,20,45,.10)'; g.fillRect(0, hem, W, Math.max(1, d * .5)); g.fillRect(0, H - hem - d * .5, W, Math.max(1, d * .5)); g.fillRect(W - hem * 2, 0, Math.max(1, d * .5), H);
  const sl = Math.max(2, W * .03); g.fillStyle = '#f7f5ef'; g.fillRect(0, 0, sl, H); g.fillStyle = 'rgba(30,30,60,.22)'; g.fillRect(sl - Math.max(1, d * .5), 0, Math.max(1, d * .5), H);
  const px = g.getImageData(0, 0, W, H); for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) { const n = 1 + (((x >> 1) + (y >> 1)) & 1 ? .012 : -.012) + (Math.sin(y * 1.7) + Math.sin(x * 1.3)) * .006; px.data[i] *= n; px.data[i + 1] *= n; px.data[i + 2] *= n; }
  f.src = px.data; f.out = new ImageData(W + pad, H + pad * 2); draw(f);
}
/* a banner on a crossbar: it swings from the top edge, and its folds run downward */
function fitHang(f, d, W, H, len) {
  const pad = Math.ceil(W * .12), pole = Math.max(2.4 * d, W * .045), top = Math.ceil(pole * 3.4);
  Object.assign(f, { d, W, H, pad, pole, len, top, ox: Math.ceil(W / 2 + pad + pole * 2) }); f.cv.width = f.ox * 2; f.cv.height = Math.ceil(top + len);
  f.cv.style.cssText = `width:${f.cv.width / d}px;height:${f.cv.height / d}px;left:${-f.ox / d}px;top:${-top / d}px`;
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = W; c.height = H; g.imageSmoothingQuality = 'high'; g.drawImage(f.img, 0, 0, W, H);
  f.src = g.getImageData(0, 0, W, H).data; f.out = new ImageData(W + pad * 2, H + pad); draw(f);
}
function drawHang(f) {
  const { g, W, H, pad, src, out, t, ox, top, pole: p, len, d } = f, o = out.data, OW = out.width, OH = out.height, tau = Math.PI * 2; o.fill(0);
  for (let y = 0; y < OH; y++) {
    const v = y / H, swing = W * .045 * v * v * Math.sin(t * 1.5) + W * .012 * v * Math.sin(t * 2.7 - v * 4), draw = 1 - .03 * v;
    for (let X = 0; X < OW; X++) {
      const u = (X - pad - swing - W / 2) / (W * draw) + .5; if (u < 0 || u >= 1) continue;
      const a = tau * (2.2 * u + .16 * v) - t * 1.1, fold = Math.min(1, .25 + v * 1.1), sx = Math.max(0, Math.min(W - 1, u * W + fold * W * .008 * Math.cos(a))), Y = y - v * H * .02 * Math.sin(a) * fold; if (Y < 0 || Y >= H - 1) continue;
      const x0 = sx | 0, x1 = Math.min(W - 1, x0 + 1), y0 = Y | 0, fx = sx - x0, fy = Y - y0, A = (y0 * W + x0) * 4, B = (y0 * W + x1) * 4, C = A + W * 4, D = B + W * 4, i = (y * OW + X) * 4;
      const lit = 1 - .2 * fold * Math.cos(a) - .06 * u, shine = Math.max(0, -Math.cos(a) - .6) * 40 * fold;
      for (let k = 0; k < 4; k++) { const n = (src[A + k] * (1 - fx) + src[B + k] * fx) * (1 - fy) + (src[C + k] * (1 - fx) + src[D + k] * fx) * fy; o[i + k] = k === 3 ? n : n * lit + shine; }
    }
  }
  g.clearRect(0, 0, f.cv.width, f.cv.height); if (tmp.width < OW || tmp.height < OH) { tmp.width = Math.max(tmp.width, OW); tmp.height = Math.max(tmp.height, OH); } else tg.clearRect(0, 0, tmp.width, tmp.height); tg.putImageData(out, 0, 0);
  const wood = (x0, y0, x1, y1) => { const m = g.createLinearGradient(x0, y0, x1, y1); for (const [a, c] of [[0, '#7a4a1c'], [.3, '#d49a4a'], [1, '#5c3412']]) m.addColorStop(a, c); return m; }, ball = (x, y, r) => { const m = g.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); m.addColorStop(0, '#fff6cf'); m.addColorStop(.35, '#f3c64b'); m.addColorStop(1, '#a87412'); g.fillStyle = m; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const bar = top + p * 1.4, half = W / 2 + p * 1.6; g.fillStyle = wood(ox - p / 2, 0, ox + p / 2, 0); g.fillRect(ox - p / 2, top - p * .6, p, len + p * .6);
  g.save(); g.shadowColor = 'rgba(20,24,50,.35)'; g.shadowBlur = 3 * d; g.shadowOffsetY = 1.6 * d; g.drawImage(tmp, 0, 0, OW, OH, ox - W / 2 - pad, bar, OW, OH); g.restore();
  g.fillStyle = wood(0, bar - p / 2, 0, bar + p / 2); g.fillRect(ox - half, bar - p / 2, half * 2, p); ball(ox - half, bar, p * .85); ball(ox + half, bar, p * .85);
  // gilded spear point
  g.fillStyle = '#e8b63e'; g.beginPath(); g.moveTo(ox, 0); g.quadraticCurveTo(ox + p * 1.3, top * .5, ox, top); g.quadraticCurveTo(ox - p * 1.3, top * .5, ox, 0); g.fill(); g.fillStyle = 'rgba(255,246,207,.8)'; g.beginPath(); g.moveTo(ox, 0); g.quadraticCurveTo(ox - p * 1.3, top * .5, ox, top); g.fill();
}
function cloth(f) {
  const { W, H, pad, src, out, t } = f, o = out.data, OW = out.width, OH = out.height, amp = H * .064, tau = Math.PI * 2; o.fill(0);
  for (let x = 0; x < W; x++) {
    const u = x / W, grip = Math.min(1, u * 2.4) * (.45 + .55 * u), sag = H * .05 * u * u;
    for (let Y = 0; Y < OH; Y++) {
      const v = (Y - pad) / H, a = tau * (1.12 * u - .13 * v) - t * 3.1, b = tau * (2.5 * u + .3 * v) - t * 4.7;
      const lift = grip * amp * (Math.sin(a) + .2 * Math.sin(b)) + sag, y = Y - pad - lift; if (y < -1 || y >= H) continue;
      const pull = grip * W * .007 * Math.cos(a), sx = Math.max(0, Math.min(W - 1, x + pull)), x0 = sx | 0, fx = sx - x0, x1 = Math.min(W - 1, x0 + 1), y0 = Math.floor(y), fy = y - y0;
      const r0 = y0 < 0 ? 0 : y0, r1 = y0 + 1 >= H ? H - 1 : y0 + 1, A = (y0 < 0 ? 0 : 1 - fy) + (y0 + 1 >= H ? 0 : fy); if (A <= 0) continue;
      // light comes from the upper left, so the front of each fold is bright and the back is in shade
      const slope = grip * (Math.cos(a) + .5 * Math.cos(b)), lit = 1 - .19 * slope - .07 * u, shine = Math.max(0, -slope - .55) * 46, i = (Y * OW + x) * 4;
      for (let k = 0; k < 3; k++) { const p = (r, c) => src[(r * W + c) * 4 + k], top = p(r0, x0) * (1 - fx) + p(r0, x1) * fx, low = p(r1, x0) * (1 - fx) + p(r1, x1) * fx; o[i + k] = (top * (1 - fy) + low * fy) * lit + shine; }
      o[i + 3] = 255 * A * (x === W - 1 ? .6 : 1);
    }
  }
}
const tmp = document.createElement('canvas'), tg = tmp.getContext('2d');
function draw(f) {
  const { g, d, ox, top, pole: p, ball, len, W, H, pad } = f, y0 = top + p * 1.1; if (!f.src) return; if (f.hang) return drawHang(f); cloth(f); g.clearRect(0, 0, f.cv.width, f.cv.height);
  if (tmp.width < f.out.width || tmp.height < f.out.height) { tmp.width = Math.max(tmp.width, f.out.width); tmp.height = Math.max(tmp.height, f.out.height); } else tg.clearRect(0, 0, tmp.width, tmp.height); tg.putImageData(f.out, 0, 0);
  const metal = g.createLinearGradient(ox - p / 2, 0, ox + p / 2, 0); for (const [a, c] of [[0, '#8d94a8'], [.25, '#ffffff'], [.5, '#dfe3ec'], [1, '#6f768c']]) metal.addColorStop(a, c);
  // stepped foot, pole, truck and ball
  const foot = top + len; g.fillStyle = '#7f8598'; g.fillRect(ox - p * 1.7, foot - p * .9, p * 3.4, p * .9); g.fillStyle = '#c4c9d6'; g.fillRect(ox - p * 1.15, foot - p * 1.9, p * 2.3, p);
  g.fillStyle = metal; g.fillRect(ox - p / 2, top, p, len - p * 1.8);
  g.save(); g.shadowColor = 'rgba(20,24,50,.35)'; g.shadowBlur = 3 * d; g.shadowOffsetY = 1.6 * d; g.shadowOffsetX = d; g.drawImage(tmp, 0, 0, W + pad, H + pad * 2, ox + p * .75, y0 - pad, W + pad, H + pad * 2); g.restore();
  // rope and the two rings that hold the flag
  g.strokeStyle = 'rgba(245,243,235,.9)'; g.lineWidth = Math.max(.7, p * .16); g.beginPath(); g.moveTo(ox + p * .72, top + p * .3); g.lineTo(ox + p * .72, y0); g.moveTo(ox + p * .72, y0 + H); g.quadraticCurveTo(ox + p * 1.25, (y0 + H + foot) / 2, ox + p * .6, Math.min(foot - p * 2, y0 + H + (foot - y0 - H) * .82)); g.stroke();
  g.fillStyle = '#c99a2e'; for (const y of [y0 + H * .05, y0 + H * .95]) g.fillRect(ox - p * .62, y - p * .22, p * 1.6, p * .44);
  g.fillStyle = '#b8bdcc'; g.fillRect(ox - p * .8, top - p * .25, p * 1.6, p * .5);
  const gold = g.createRadialGradient(ox - ball * .35, top - ball * 1.35, ball * .1, ox, top - ball, ball); gold.addColorStop(0, '#fff6cf'); gold.addColorStop(.35, '#f3c64b'); gold.addColorStop(1, '#a87412'); g.fillStyle = gold; g.beginPath(); g.arc(ox, top - ball, ball, 0, 7); g.fill();
}
function tick(n) { raf = 0; if (n - last > 31) { const dt = Math.min(.06, (n - last) / 1000); last = n; seen.forEach(f => { f.t += dt; draw(f); }); } go(); }
function go() { if (!raf && seen.size && !calm.matches && !document.hidden) raf = requestAnimationFrame(tick); }
document.addEventListener('visibilitychange', go); calm.addEventListener?.('change', go);
window.plantFlags = root => root.querySelectorAll('[data-flag]').forEach(plant); plantFlags(document);
})();
