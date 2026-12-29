// QGIS Lab 06: how deep does water stand behind the road, for a pipe you choose?
// The ground, pond volumes and storm flows come from QGIS (qgis-lab-06.json). The culvert math is repeated here so the pipe can change.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), G = 32.2, MAX = 11, ALONE = '#c98500', POND = '#3987e5';
  const K = .0098, M = 2, c = .0398, Y = .67;              // FHWA HDS-5 chart 1, scale 1: concrete pipe, square edge, headwall
  let q, base;
  try {
    [q, base] = await Promise.all(['qgis-lab-06.json', 'qgis-lab.json'].map(async f => { const r = await fetch(f); if (!r.ok) throw 0; return r.json(); }));
  } catch (e) { $('w-msg').textContent = 'The interactive map did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

  function critical(Q, D) {
    let lo = 1e-4 * D, hi = .9999 * D, y, a;
    for (let i = 0; i < 50; i++) { y = (lo + hi) / 2; const t = 2 * Math.acos(1 - 2 * y / D); a = D * D / 8 * (t - Math.sin(t)); if (Q * Q * D * Math.sin(t / 2) > G * a ** 3) lo = y; else hi = y; }
    return [y, y + (Q / a) ** 2 / (2 * G)];
  }
  function headwater(Q, D) {
    if (Q <= 0) return 0;
    const A = Math.PI * D * D / 4, x = Q / (A * Math.sqrt(D)), [dc, Hc] = critical(Q, D), un = (v, h) => h / D + K * v ** M - .5 * q.slope, su = v => c * v * v + Y - .5 * q.slope;
    let r; if (x <= 3.5) r = un(x, Hc); else if (x >= 4) r = su(x); else { const a = un(3.5, critical(3.5 * A * Math.sqrt(D), D)[1]); r = a + (su(4) - a) * (x - 3.5) / .5; }
    let out = (1 + q.ke + 29 * q.n ** 2 * q.len / (D / 4) ** (4 / 3)) * (Q / A) ** 2 / (2 * G) + (dc + D) / 2 - q.len * q.slope; if (out < .75 * D) out = 0;
    return Math.max(r * D, out, 0);
  }
  const interp = (x, xs, ys) => { let a = 0, b = xs.length - 1; if (x <= xs[0]) return ys[0]; if (x >= xs[b]) return ys[b]; while (b - a > 1) { const m = (a + b) >> 1; if (xs[m] <= x) a = m; else b = m; } return ys[a] + (ys[b] - ys[a]) * (x - xs[a]) / (xs[b] - xs[a]); };
  const DEPTH = Array.from({ length: MAX * 10 + 1 }, (_, i) => i / 10), STORE = q.store.map(v => v * 43560);
  function rating(D, count) {
    const f = Array.from({ length: 501 }, (_, i) => i), h = []; let m = 0; f.forEach((v, i) => { m = Math.max(m, headwater(v, D)); h.push(m + i * 1e-9); });
    return DEPTH.map(d => interp(d, h, f) * count);
  }
  function route(peaks, flow) {                            // level pool, one minute steps; keep the storm length that stands deepest
    const key = STORE.map((s, i) => 2 * s / 60 + flow[i]); let best = 0;
    q.lengths.forEach((t, n) => {
      const inflow = m => peaks[n] * Math.max(0, Math.min(m / q.tc, 1, (t + q.tc - m) / q.tc)); let left = 0;
      for (let m = 0; m < t + q.tc + 1; m++) { const g = left + inflow(m) + inflow(m + 1), h = interp(g, key, DEPTH); left = g - 2 * interp(h, DEPTH, flow); if (h > best) best = h; }
    });
    return best;
  }

  const wide = q.nx * 10, tall = q.ny * 10, roadY = q.y + tall - 5, path = p => p.map(l => 'M' + l.map(v => v.join(' ')).join('L')).join('');
  $('w-map').setAttribute('viewBox', `${q.x - 90} ${q.y - 50} ${wide + 180} ${tall + 110}`);
  $('w-map').insertAdjacentHTML('beforeend', `<g fill="none" stroke="#ffe9c4">${base.contours.map(v => `<path d="${path(v.p)}" stroke-width="${v.e % 10 ? 1.6 : 3.5}" stroke-opacity="${v.e % 10 ? .5 : .85}"/>`).join('')}</g>` +
    `<image id="w-pond" x="${q.x}" y="${q.y}" width="${wide}" height="${tall}" preserveAspectRatio="none"/><g fill="none" stroke="#4fd6ff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".85">${base.creeks.map(v => `<path d="${path(v.p)}"/>`).join('')}</g>` +
    `<path d="M0 ${roadY}H3000" stroke="#d9e4ea" stroke-width="32"/><path id="w-road" d="M0 ${roadY}H3000" stroke="#33444f" stroke-width="24"/><circle cx="${base.culvert[0]}" cy="${roadY}" r="13" fill="#fff" stroke="#05202f" stroke-width="6"/><text x="${base.culvert[0] + 26}" y="${roadY + 44}">Culvert</text>`);
  const cv = document.createElement('canvas'); cv.width = q.nx; cv.height = q.ny; const cx = cv.getContext('2d'), img = cx.createImageData(q.nx, q.ny);
  function pond(h) {
    const e = Math.min(h, q.up) * 100; let n = 0;
    for (let i = 0; i < q.z.length; i++) { const wet = q.w[i] <= e, f = Math.min(1, (e - q.z[i]) / (q.up * 100)); if (wet) n++; img.data.set([120 - 105 * f, 200 - 130 * f, 255 - 80 * f, wet ? 215 : 0], i * 4); }
    cx.putImageData(img, 0, 0); $('w-pond').setAttribute('href', cv.toDataURL()); return n;
  }
  const acres = h => { const e = Math.min(h, q.up) * 100; return q.w.reduce((a, v) => a + (v <= e), 0) * 100 / 43560; };

  let when = 'after', how = 'alone', all, views = {};
  function solve() {
    const D = +$('w-dia').value / 12, count = +$('w-count').value, flow = rating(D, count);
    all = Object.fromEntries(['before', 'after'].map(k => [k, q.years.map((_, i) => ({ q: q.peaks[k][i][0], alone: headwater(q.peaks[k][i][0] / count, D), pond: route(q.peaks[k][i], flow) }))]));
  }
  const deep = v => v > MAX ? `over ${MAX}` : fmt(v, 1);
  function frame(id, x0, x1, y0, y1, l, b = 44) {
    const svg = $(id), W = svg.parentNode.clientWidth, H = W < 500 ? 230 : 250, r = 14, t = 16; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    return views[id] = { svg, W, H, l, r, t, b, x0, x1, X: x => l + (x - x0) / (x1 - x0) * (W - l - r), Y: y => t + (y1 - y) / (y1 - y0) * (H - t - b) };
  }
  const grid = (f, ys) => ys.map(y => `<path class="grid" d="M${f.l} ${f.Y(y)}H${f.W - f.r}"/><text class="ax" x="${f.l - 8}" y="${f.Y(y) + 4}" text-anchor="end">${y}</text>`).join('');

  function section(h) {
    const f = frame('w-sec', -80, 130, -4, 12, 34, 30), D = +$('w-dia').value / 12, L = q.len, up = q.up, s = q.slope, P = (...a) => a.map(([x, y]) => `${f.X(x).toFixed(1)} ${f.Y(y).toFixed(1)}`).join('L'), w = Math.min(h, 11.5), wall = D + .7, face = w <= wall ? 0 : (Math.min(w, up) - wall) / (up - wall) * up * 3, over = h > up;
    const pool = over ? P([-80, w], [L - up * 3 + 4, w], [L - up * 3, up], [up * 3, up], [0, wall], [0, 0], [-80, .8]) : P([-80, w], [face, w], ...(w > wall ? [[0, wall]] : []), [0, 0], [-80, .8]);
    f.svg.innerHTML = grid(f, [0, 4, 8, 12]) + (w > .8 ? `<path d="M${pool}Z" fill="${POND}" fill-opacity=".55"/><path d="M${P([-80, w], [over ? L - up * 3 + 4 : face, w])}" stroke="#9be9ff" stroke-width="2.5" fill="none"/>` : '') +
      `<path d="M${P([-80, .8], [0, 0], [0, wall], [up * 3, up], [L - up * 3, up], [L, wall - L * s], [L, -L * s], [130, -1.3], [130, -4], [-80, -4])}Z" fill="#6b5236" stroke="#c9a877" stroke-width="1.5"/>` +
      `<path d="M${P([0, 0], [L, -L * s], [L, D - L * s], [0, D])}Z" fill="#0a2743" stroke="#dcedf8" stroke-width="2"/><path d="M${P([up * 3, up], [L - up * 3, up])}" stroke="#fff" stroke-width="5"/>` +
      `<text class="lab" x="${f.X(L / 2)}" y="${f.Y(up) - (over ? 26 : 10)}" text-anchor="middle">Road</text><text class="lab" x="${f.X(L / 2)}" y="${f.Y(D / 2 - L * s / 2) + 5}" text-anchor="middle">${$('w-dia').value} in pipe</text><text class="ax" x="${f.l}" y="${f.H - 8}">Creek side</text><text class="ax" x="${f.W - f.r}" y="${f.H - 8}" text-anchor="end">Downstream</text>`;
    f.svg.setAttribute('aria-label', `Section through the road. Water stands ${deep(h)} ft deep at the pipe, and the road top is ${up} ft up.`);
  }
  function curve() {
    const f = frame('w-dep', -.35, 5.35, 0, 12, 34), i = +$('w-storm').value, line = (k, col) => `<path d="M${all[when].map((v, n) => f.X(n).toFixed(1) + ' ' + f.Y(Math.min(v[k], 12)).toFixed(1)).join('L')}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>` + all[when].map((v, n) => v[k] > 12 ? '' : `<circle cx="${f.X(n)}" cy="${f.Y(v[k])}" r="${n === i ? 6 : 4}" fill="${col}" stroke="#0a2743" stroke-width="2"/>`).join('');
    f.svg.innerHTML = grid(f, [0, 4, 8, 12]) + q.years.map((y, n) => `<text class="ax" x="${f.X(n)}" y="${f.H - f.b + 18}" text-anchor="middle">${y}</text>`).join('') + `<text class="ax" x="${(f.l + f.W - f.r) / 2}" y="${f.H - 6}" text-anchor="middle">Storm, years</text>` +
      `<path d="M${f.l} ${f.Y(q.up)}H${f.W - f.r}" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/><text class="lab" x="${f.l + 8}" y="${f.Y(q.up) - 8}">Top of road</text>` + line('alone', ALONE) + line('pond', POND) + `<g class="hair" visibility="hidden"><path class="cross" d="M0 ${f.t}V${f.H - f.b}"/></g>`;
    f.svg.setAttribute('aria-label', `Water depth by storm ${when} the new homes. Use the left and right arrow keys to read values.`);
  }
  function draw() {
    const i = +$('w-storm').value, v = all[when][i], h = v[how], room = q.up - h, n = +$('w-count').value;
    $('w-storm-out').textContent = q.years[i] + '-year'; $('w-storm').setAttribute('aria-valuetext', q.years[i] + ' year storm'); $('w-dia-out').textContent = $('w-dia').value + ' in'; $('w-dia').setAttribute('aria-valuetext', $('w-dia').value + ' inches'); $('w-count-out').textContent = n;
    $('w-depth').textContent = deep(h) + ' ft'; $('w-room-name').textContent = room < 0 ? 'Water over the road' : 'Room below the road'; $('w-room').textContent = (h > MAX ? `over ${MAX - q.up}` : fmt(Math.abs(room), 1)) + ' ft'; $('w-room-of').textContent = room < 0 ? 'the pipe is too small this way' : 'before water tops it';
    pond(h); $('w-acres').textContent = fmt(acres(h), 1) + ' ac'; $('w-flow').textContent = fmt(v.q) + ' cfs'; $('w-road').setAttribute('stroke', room < 0 ? '#d55181' : '#33444f');
    $('w-when').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === when)); $('w-how').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === how));
    $('w-cap').textContent = `${q.years[i]}-year storm, ${['one', 'two', 'three'][n - 1]} ${$('w-dia').value} inch pipe${n > 1 ? 's' : ''}`;
    $('w-rows').querySelectorAll('tr').forEach((tr, k) => { const w = all[['before', 'after'][k]][i]; [fmt(w.q), deep(w.alone), deep(w.pond), fmt(acres(w.pond), 1)].forEach((t, j) => { tr.querySelectorAll('td')[j].textContent = t; }); tr.classList.toggle('low', (k ? 'after' : 'before') === when); });
    section(h); curve();
  }

  const svg = $('w-dep'), box = svg.parentNode, tip = box.querySelector('.tip'); let pos = 5;
  const hide = () => { tip.hidden = true; const g = svg.querySelector('.hair'); if (g) g.setAttribute('visibility', 'hidden'); };
  function show(n) {
    pos = Math.max(0, Math.min(5, Math.round(n))); const f = views['w-dep'], v = all[when][pos], g = svg.querySelector('.hair'), b = document.createElement('b'); g.setAttribute('visibility', 'visible'); g.setAttribute('transform', `translate(${f.X(pos)} 0)`);
    b.textContent = `${q.years[pos]}-year`; tip.replaceChildren(b, ` Pipe alone ${deep(v.alone)} ft, with the pond ${deep(v.pond)} ft`); tip.hidden = false; const x = f.X(pos);
    tip.style.left = Math.max(0, x + 12 + tip.offsetWidth > box.clientWidth ? x - 12 - tip.offsetWidth : x + 12) + 'px'; tip.style.top = '4px';
  }
  svg.addEventListener('pointermove', e => { const f = views['w-dep']; show(f.x0 + (e.clientX - svg.getBoundingClientRect().left - f.l) / (f.W - f.l - f.r) * (f.x1 - f.x0)); });
  svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(pos); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); show(pos + k); } });

  $('w-form').addEventListener('input', e => { hide(); if (e.target.id !== 'w-storm') solve(); draw(); });
  $('w-when').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { when = b.dataset.k; hide(); draw(); } });
  $('w-how').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { how = b.dataset.k; hide(); draw(); } });
  solve(); let last = 0; new ResizeObserver(() => { const w = box.clientWidth; if (w !== last) { last = w; hide(); draw(); } }).observe(box);
  draw();
})();
