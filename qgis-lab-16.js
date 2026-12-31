// QGIS Lab 16: hang a cable on evenly spaced poles over real ground and find the lowest point in every span.
// The ground comes from QGIS (qgis-lab-16.json), one height every 5 feet. The page does the same math as the QGIS tool.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id); let d;
  try { const r = await fetch('qgis-lab-16.json'); if (!r.ok) throw 0; d = await r.json(); } catch (e) { $('osp16-msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const z = d.z, LEN = d.len, ground = s => { const f = Math.min(Math.max(s, 0), LEN) / d.step, i = Math.min(Math.floor(f), z.length - 2); return z[i] + (z[i + 1] - z[i]) * (f - i); };
  function spans(gap, up, sag) {
    const n = Math.max(1, Math.ceil(LEN / gap - 1e-9)), L = LEN / n, m = Math.max(8, Math.floor(L / 5 + 1e-9)), out = [];
    for (let k = 0; k < n; k++) {
      const a = ground(k * L) + up, b = ground((k + 1) * L) + up, p = []; let low = [1e9];
      for (let i = 0; i <= m; i++) { const t = i / m, s = k * L + L * t, c = a + (b - a) * t - 4 * L * sag / 100 * t * (1 - t), h = c - ground(s); p.push([s, c]); if (h < low[0]) low = [h, s, c]; }
      out.push({ p, low, s: k * L });
    }
    return { n, L, out, low: Math.min(...out.map(q => q.low[0])) };
  }
  const svg = $('osp16-chart'), tip = svg.parentNode.querySelector('.tip'); let now, V, pos = 0; const val = k => +$('osp16-' + k).value;
  function draw() {
    const gap = val('gap'), up = val('up'), sag = val('sag'), need = val('need'); now = spans(gap, up, sag); const bad = now.out.filter(q => q.low[0] < need); hide();
    for (const [k, t] of [['gap', `${gap} ft`], ['up', `${up} ft`], ['sag', `${sag.toFixed(1)}%`], ['need', `${need.toFixed(1)} ft`]]) { $(`osp16-${k}-out`).textContent = t; $('osp16-' + k).setAttribute('aria-valuetext', t); }
    $('osp16-n').textContent = now.n + 1; $('osp16-n-of').textContent = `${Math.round(now.L)} ft apart once spaced evenly`; $('osp16-low').textContent = now.low.toFixed(1) + ' ft'; $('osp16-low-of').textContent = now.low < need ? `${(need - now.low).toFixed(1)} ft too low` : `${(now.low - need).toFixed(1)} ft to spare`;
    $('osp16-bad').textContent = `${bad.length} of ${now.n}`; $('osp16-dip').textContent = (now.L * sag / 100).toFixed(1) + ' ft';
    const W = svg.parentNode.clientWidth, H = 360, l = 42, rt = 12, t = 14, b = 46, X = s => l + s / LEN * (W - l - rt), Y = v => t + (560 - v) / 70 * (H - t - b); V = { X, Y, W, l, rt };
    const g = 'M' + z.map((v, i) => X(i * d.step).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L'), poles = [...Array(now.n + 1)].map((_, k) => k * now.L);
    svg.innerHTML = [500, 520, 540, 560].map(v => `<path class="grid" d="M${l} ${Y(v)}H${W - rt}"/><text class="ax" x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('') + (W < 500 ? [0, 1000, 2000, 3000] : [0, 500, 1000, 1500, 2000, 2500, 3000]).map(s => `<text class="ax" x="${X(s)}" y="${H - b + 18}" text-anchor="${s === 3000 ? 'end' : 'middle'}">${s.toLocaleString('en-US')}</text>`).join('') + `<text class="ax" x="${(l + W - rt) / 2}" y="${H - 6}" text-anchor="middle">Feet from the hub</text>` +
      `<path d="${g}L${X(LEN)} ${H - b}H${l}Z" fill="#a9c9db" fill-opacity=".12"/><path d="${g}" fill="none" stroke="#dcedf8" stroke-width="2"/><path d="M${z.map((v, i) => X(i * d.step).toFixed(1) + ' ' + Y(v + need).toFixed(1)).join('L')}" fill="none" stroke="#ffd257" stroke-width="1.5" stroke-dasharray="5 5"/>` + poles.map(s => `<path d="M${X(s).toFixed(1)} ${Y(ground(s)).toFixed(1)}V${Y(ground(s) + up + 1).toFixed(1)}" stroke="#9fc3d8" stroke-width="2.5"/>`).join('') +
      now.out.map(q => `<path d="M${q.p.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L')}" fill="none" stroke="${q.low[0] < need ? '#ff7ab0' : '#3987e5'}" stroke-width="2.5"/>`).join('') + bad.map(q => `<circle cx="${X(q.low[1]).toFixed(1)}" cy="${Y(q.low[2]).toFixed(1)}" r="4.5" fill="#ff7ab0" stroke="#0a2743" stroke-width="1.5"/>`).join('') + `<path class="at cross" visibility="hidden" d="M0 ${t}V${H - b}"/>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); svg.setAttribute('aria-label', `Cable on ${now.n + 1} poles over 3,000 feet of ground. The lowest point is ${now.low.toFixed(1)} feet up, and ${bad.length} of ${now.n} spans are below ${need} feet. Use the left and right arrow keys to read each span.`);
  }
  // Widest spacing on the slider that keeps every span high enough. Pole spots move with the spacing, so each step is tried.
  $('osp16-best').addEventListener('click', () => { const e = $('osp16-gap'), up = val('up'), sag = val('sag'), need = val('need'); let v = +e.max; while (v >= +e.min && spans(v, up, sag).low < need) v -= 10; if (v < +e.min) { $('osp16-msg').textContent = 'No spacing on the slider keeps that much clearance. Raise the cable or use less sag.'; return; } e.value = v; draw(); $('osp16-msg').textContent = `${v} ft is the widest spacing on the slider that keeps ${need.toFixed(1)} ft everywhere, with ${now.n + 1} poles.`; });
  function hide() { tip.hidden = true; svg.querySelector('.at')?.setAttribute('visibility', 'hidden'); }
  function show(k) { pos = Math.max(0, Math.min(now.n - 1, k)); const q = now.out[pos], x = V.X(q.low[1]), g = svg.querySelector('.at'), b = document.createElement('b'); g.setAttribute('transform', `translate(${x})`); g.setAttribute('visibility', 'visible'); b.textContent = `Span ${pos + 1}: ${q.low[0].toFixed(1)} ft`; tip.replaceChildren(b, document.createElement('br'), `Lowest point, ${Math.round(q.low[1]).toLocaleString('en-US')} ft from the hub`); tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > V.W ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = '236px'; }
  svg.addEventListener('pointermove', e => show(Math.floor((e.clientX - svg.getBoundingClientRect().left - V.l) / (V.W - V.l - V.rt) * now.n))); svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(pos); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); show(pos + k); } });
  const SAY = $('osp16-msg').textContent; $('osp16-form').addEventListener('input', () => { $('osp16-msg').textContent = SAY; draw(); });
  let was = 0; new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe(svg.parentNode); draw();
})();
