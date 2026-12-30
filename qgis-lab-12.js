// QGIS Lab 12: replay the September 2018 flood on White Rock Creek, 15 minutes to a frame.
// The Lab 10 model and HEC-RAS were run ahead of time with the flow USGS recorded. This file unpacks the Lab 10 frames (qgis-lab-12.bin) and draws them.
// Each row of t is minutes, Lab 10 level, gauge level, flow in, acres under water in Lab 10, HEC-RAS level.
(async () => {
  'use strict';
  const $ = id => document.getElementById('replay-' + id), BLUE = '#3987e5', AMBER = '#c98500', GREEN = '#199e70';
  let q, D;
  try {
    const [a, b] = await Promise.all([fetch('qgis-lab-12.json'), fetch('qgis-lab-12.bin')]); if (!a.ok || !b.ok) throw 0; q = await a.json();
    D = new Uint8Array(await new Response(b.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); if (D.length !== q.w * q.h * q.n) throw 0;
  } catch (e) { $('msg').textContent = 'The replay did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const N = q.w * q.h, T = q.t, last = q.n - 1, fmt = v => Math.round(v).toLocaleString('en-US'), START = 19.5;
  // Each frame is stored as the change from the one before it, in half feet.
  for (let i = N; i < D.length; i++) D[i] = D[i] + D[i - N] & 255;
  const clock = m => { const h = START + m / 60, d = h >= 24 ? 'Sat' : 'Fri', k = Math.floor(h) % 24, n = Math.round((h - Math.floor(h)) * 60); return `${d} ${k % 12 || 12}:${String(n).padStart(2, '0')} ${k < 12 ? 'am' : 'pm'}`; };
  const at = m => T.reduce((b, r) => Math.abs(r[0] - m) < Math.abs(b[0] - m) ? r : b);

  const cv = $('water'), cx = cv.getContext('2d'), img = cx.createImageData(cv.width = q.w, cv.height = q.h), px = new Uint32Array(img.data.buffer), ink = new Uint32Array(256), STEP = [[4, '#a9d6ff'], [10, '#5fa9f0'], [20, '#2f7fd6'], [40, '#1c55a8'], [256, '#0d2f70']];
  for (let d = 1; d < 256; d++) { const h = STEP.find(s => d < s[0])[1]; ink[d] = 0xe0000000 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16); }

  const svg = $('chart'), tip = svg.parentNode.querySelector('.tip'), top = T.reduce((m, r) => r[2] > m[2] ? r : m), mine = T.reduce((m, r) => r[1] > m[1] ? r : m), ras = T.reduce((m, r) => r[5] > m[5] ? r : m), END = last * q.step; let f = null;
  function chart() {
    const W = svg.parentNode.clientWidth, H = 330, l = 46, r = 16, t = 16, b = 46, X = m => l + m / END * (W - l - r), Y = v => H - b - (v - 466) / 30 * (H - t - b), line = k => 'M' + T.map(p => `${X(p[0]).toFixed(1)} ${Y(p[k]).toFixed(1)}`).join('L'); f = { W, l, r, X, Y };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    svg.innerHTML = [470, 475, 480, 485, 490, 495].map(v => `<path class="grid" d="M${l} ${Y(v).toFixed(1)}H${W - r}"/><text class="ax" x="${l - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${v}</text>`).join('') + (W < 480 ? [[90, '9 pm'], [450, '3 am'], [810, '9 am']] : [[90, '9 pm'], [270, 'Midnight'], [450, '3 am'], [630, '6 am'], [810, '9 am'], [990, 'Noon']]).map(([m, s]) => `<text class="ax" x="${X(m).toFixed(1)}" y="${H - b + 18}" text-anchor="middle">${s}</text>`).join('') + `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">September 21 to 22, 2018</text>` +
      `<path d="${line(2)}" fill="none" stroke="${AMBER}" stroke-width="3" stroke-linejoin="round"/><path d="${line(5)}" fill="none" stroke="${GREEN}" stroke-width="2.5" stroke-linejoin="round"/><path d="${line(1)}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linejoin="round"/><g id="replay-now"><path class="cross" d="M0 ${t}V${H - b}"/><circle id="replay-dot-a" r="6" fill="${AMBER}" stroke="#fff" stroke-width="2"/><circle id="replay-dot-c" r="6" fill="${GREEN}" stroke="#fff" stroke-width="2"/><circle id="replay-dot-b" r="6" fill="${BLUE}" stroke="#fff" stroke-width="2"/></g>`;
  }
  function draw() {
    const i = +$('time').value, m = i * q.step, r = at(m), o = i * N; for (let j = 0; j < N; j++) px[j] = ink[D[o + j]]; cx.putImageData(img, 0, 0);
    $('time-out').textContent = clock(m); $('time').setAttribute('aria-valuetext', clock(m)); $('rec').textContent = r[2].toFixed(1) + ' ft'; $('mod').textContent = r[1].toFixed(1) + ' ft'; $('ras').textContent = r[5].toFixed(1) + ' ft'; $('flow').textContent = fmt(Math.round(r[3] / 100) * 100) + ' cfs'; $('acres').textContent = fmt(r[4]) + ' acres';
    for (const [id, k] of [['off', 1], ['ras-off', 5]]) { const d = r[k] - r[2]; $(id).textContent = Math.abs(d) < .05 ? 'right on the gauge' : `${Math.abs(d).toFixed(1)} ft ${d < 0 ? 'low' : 'high'}`; }
    $('msg').textContent = m < 90 ? 'Friday evening. The creek is still in its banks.' : r[2] < 487 && m < top[0] ? 'The creek is rising fast.' : m < top[0] - 90 ? 'The creek is out of its banks and spreading.' : m <= top[0] + 30 ? 'This is the top of the flood, 62,000 cfs, the most on record here.' : r[2] >= 487 ? 'The gauge is dropping, but water still covers the low ground.' : 'The creek is back in its banks at the gauge, while the low ground is still draining.';
    if (f) { $('now').setAttribute('transform', `translate(${f.X(m)} 0)`); $('dot-a').setAttribute('cy', f.Y(r[2])); $('dot-b').setAttribute('cy', f.Y(r[1])); $('dot-c').setAttribute('cy', f.Y(r[5])); }
  }
  let timer = 0; const play = $('play'), stop = () => { clearInterval(timer); timer = 0; play.textContent = 'Play the storm'; $('msg').setAttribute('aria-live', 'polite'); };
  play.addEventListener('click', () => { if (timer) return stop(); if (+$('time').value >= last) $('time').value = 0; draw(); play.textContent = 'Pause'; $('msg').setAttribute('aria-live', 'off'); timer = setInterval(() => { $('time').value = +$('time').value + 1; draw(); if (+$('time').value >= last) stop(); }, 220); });
  $('time').max = last; $('time').addEventListener('input', () => { if (timer) stop(); draw(); });

  let cur = 0; const hide = () => { tip.hidden = true; }, show = i => { cur = Math.max(0, Math.min(T.length - 1, i)); const r = T[cur], x = f.X(r[0]), e = document.createElement('b'), box = svg.parentNode; e.textContent = clock(r[0]); tip.replaceChildren(e, document.createElement('br'), `Gauge ${r[2].toFixed(1)} ft, Lab 10 ${r[1].toFixed(1)} ft, HEC-RAS ${r[5].toFixed(1)} ft. Flow ${fmt(Math.round(r[3] / 100) * 100)} cfs.`); tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > box.clientWidth ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = '190px'; };
  svg.addEventListener('pointermove', e => { const m = (e.clientX - svg.getBoundingClientRect().left - f.l) / (f.W - f.l - f.r) * END; show(T.indexOf(at(m))); }); svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(cur); });
  svg.addEventListener('keydown', e => { const d = { ArrowRight: 3, ArrowLeft: -3 }[e.key]; if (d) { e.preventDefault(); show(cur + d); } });
  svg.setAttribute('aria-label', `Water level at the gauge through the storm. The gauge peaked at ${top[2].toFixed(1)} feet at ${clock(top[0])}. The Lab 10 model peaked at ${mine[1].toFixed(1)} feet at ${clock(mine[0])}, and HEC-RAS at ${ras[5].toFixed(1)} feet at ${clock(ras[0])}. Use the left and right arrow keys to read values.`);
  let was = 0; new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (w && w !== was) { was = w; chart(); draw(); } }).observe(svg.parentNode); play.disabled = false; $('time').value = Math.round(top[0] / q.step); chart(); draw();
})();
