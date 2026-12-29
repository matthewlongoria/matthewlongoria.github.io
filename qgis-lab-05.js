// QGIS Lab 05: set a building pad on a hillside and balance the cut and fill.
// The ground (qgis-lab-05.json) is a piece of the QGIS terrain. The volumes are worked out here, the same way the QGIS script does it.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), CUT = '#c98500', FILL = '#3987e5', STEP = 5, SPAN = 4, HALF = 250;
  let q, base;
  try {
    [q, base] = await Promise.all(['qgis-lab-05.json', 'qgis-lab.json'].map(async f => { const r = await fetch(f); if (!r.ok) throw 0; return r.json(); }));
  } catch (e) { $('g-msg').textContent = 'The interactive map did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const elev = (x, y) => {
    let a = (x - q.gx) / 10, b = (y - q.gy) / 10; const j = Math.floor(a), i = Math.floor(b), z = q.z, k = i * q.n + j; a -= j; b -= i;
    return q.base + ((z[k] * (1 - a) + z[k + 1] * a) * (1 - b) + (z[k + q.n] * (1 - a) + z[k + q.n + 1] * a) * b) / 100;
  };
  const n = q.win / STEP, G = new Float64Array(n * n), D = [0, 1].map(() => new Float64Array(n * n)), size = [[q.long, q.short], [q.short, q.long]];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = q.x + (j + .5) * STEP, y = q.y + (i + .5) * STEP, k = i * n + j, dx = x - q.cx, dy = y - q.cy;
    const u = Math.abs(dx * q.along[0] + dy * q.along[1]), v = Math.abs(dx * q.down[0] + dy * q.down[1]); G[k] = elev(x, y);
    size.forEach(([a, b], o) => { D[o][k] = Math.hypot(Math.max(u - a / 2, 0), Math.max(v - b / 2, 0)) / q.side; });
  }
  const held = (g, e, d) => Math.min(Math.max(g, e - d), e + d);
  function volumes(e, o) {
    let cut = 0, fill = 0, deep = 0, high = 0; const d = D[o];
    for (let k = 0; k < G.length; k++) { const c = held(G[k], e, d[k]) - G[k]; if (c < 0) { cut -= c; if (-c > deep) deep = -c; } else { fill += c; if (c > high) high = c; } }
    const w = STEP * STEP / 27; return { cut: cut * w, fill: fill * w, deep, high };
  }
  const E = Array.from({ length: SPAN * 20 + 1 }, (_, i) => Math.round((q.mid - SPAN) * 10 + i) / 10), all = [0, 1].map(o => E.map(e => volumes(e, o)));
  const level = (o, s) => all[o].reduce((b, v, i) => { const m = Math.abs(v.cut - v.fill * (1 + s)); return m < b[0] ? [m, i] : b; }, [Infinity, 0])[1];

  const path = p => p.map(l => 'M' + l.map(c => c.join(' ')).join('L')).join('');
  $('g-map').insertAdjacentHTML('beforeend', `<g fill="none" stroke="#ffe9c4">${base.contours.map(c => `<path d="${path(c.p)}" stroke-width="${c.e % 10 ? 1.2 : 2.6}" stroke-opacity="${c.e % 10 ? .55 : .9}"/>`).join('')}</g>` +
    `<image id="g-heat" x="${q.x}" y="${q.y}" width="${q.win}" height="${q.win}" preserveAspectRatio="none"/><path id="g-pad" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M${q.cx - q.down[0] * HALF} ${q.cy - q.down[1] * HALF}L${q.cx + q.down[0] * HALF} ${q.cy + q.down[1] * HALF}" stroke="#ff8ad1" stroke-width="3.5" stroke-dasharray="14 7"/>` +
    `<text x="${q.cx - q.down[0] * HALF}" y="${q.cy - q.down[1] * HALF - 14}" text-anchor="middle">Uphill</text><text x="${q.cx + q.down[0] * HALF}" y="${q.cy + q.down[1] * HALF + 32}" text-anchor="middle">Downhill</text>`);
  const cv = document.createElement('canvas'); cv.width = cv.height = n; const cx = cv.getContext('2d'), img = cx.createImageData(n, n), top = 8;

  let o = 0, i = level(0, .15), views = {};
  const shrink = () => +$('g-shrink').value / 100;
  function heat() {
    for (let k = 0; k < G.length; k++) {
      const c = held(G[k], E[i], D[o][k]) - G[k], a = Math.abs(c) < .03 ? 0 : 60 + 185 * Math.min(1, Math.abs(c) / top), rgb = c < 0 ? [255, 176, 32] : [57, 150, 255];
      img.data.set([...rgb, a], k * 4);
    }
    cx.putImageData(img, 0, 0); $('g-heat').setAttribute('href', cv.toDataURL());
    const [a, b] = size[o], P = (u, v) => `${q.cx + u * q.along[0] + v * q.down[0]} ${q.cy + u * q.along[1] + v * q.down[1]}`;
    $('g-pad').setAttribute('d', `M${P(-a / 2, -b / 2)}L${P(a / 2, -b / 2)}L${P(a / 2, b / 2)}L${P(-a / 2, b / 2)}Z`);
  }
  const ground = v => elev(q.cx + v * q.down[0], q.cy + v * q.down[1]), grade = v => held(ground(v), E[i], Math.max(Math.abs(v) - size[o][1] / 2, 0) / q.side);
  function frame(id, x0, x1, y0, y1, l) {
    const svg = $(id), W = svg.parentNode.clientWidth, H = W < 500 ? 240 : 260, r = 14, t = 16, b = 44;
    const X = x => l + (x - x0) / (x1 - x0) * (W - l - r), Y = y => t + (y1 - y) / (y1 - y0) * (H - t - b);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); return { svg, W, H, l, r, t, b, X, Y, x0, x1, y0, y1 };
  }
  function axes(f, xs, ys, name, fx = fmt) {
    return ys.map(y => `<path class="grid" d="M${f.l} ${f.Y(y)}H${f.W - f.r}"/><text class="ax" x="${f.l - 8}" y="${f.Y(y) + 4}" text-anchor="end">${fmt(y)}</text>`).join('') +
      xs.map(x => `<text class="ax" x="${f.X(x)}" y="${f.H - f.b + 18}" text-anchor="middle">${fx(x)}</text>`).join('') + `<text class="ax" x="${(f.l + f.W - f.r) / 2}" y="${f.H - 6}" text-anchor="middle">${name}</text>`;
  }
  const range = (a, b, s) => Array.from({ length: Math.round((b - a) / s) + 1 }, (_, k) => a + k * s);
  const cross = f => `<g class="hair" visibility="hidden"><path class="cross" d="M0 ${f.t}V${f.H - f.b}"/></g>`;

  function section() {
    const V = range(-HALF, HALF, 2.5), g = V.map(ground), d = V.map(grade), lo = Math.floor(Math.min(...V.map(ground), E[0]) / 5) * 5, hi = Math.ceil(Math.max(...g, E[E.length - 1]) / 5) * 5;
    const f = frame('g-sec', 0, 2 * HALF, lo, hi, 42), run = (a, s) => a.map((z, k) => f.X(V[k] + HALF).toFixed(1) + ' ' + f.Y(z).toFixed(1)).slice()[s ? 'reverse' : 'slice']().join('L');
    const area = (a, b, c) => `<path d="M${run(a)}L${run(b, true)}Z" fill="${c}" fill-opacity=".6"/>`, line = (a, c, w) => `<path d="M${run(a)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
    f.svg.innerHTML = axes(f, range(0, 500, f.W < 500 ? 250 : 100), range(lo, hi, 5), 'Feet along the section, uphill to downhill') + area(g, g.map((z, k) => Math.min(z, d[k])), CUT) + area(g.map((z, k) => Math.max(z, d[k])), g, FILL) + line(g, '#8fb0c4', 2) + line(d, '#fff', 2.5) + cross(f);
    f.svg.setAttribute('aria-label', `Section down the slope. The pad is at ${fmt(E[i], 1)} ft. Use the left and right arrow keys to read values.`); views['g-sec'] = f;
  }
  function curve() {
    const s = shrink(), have = all[o].map(v => v.cut), need = all[o].map(v => v.fill * (1 + s)), hi = 14000, f = frame('g-vol', E[0], E[E.length - 1], 0, hi, 52);
    const line = (a, c) => `<path d="M${a.map((v, k) => f.X(E[k]).toFixed(1) + ' ' + f.Y(Math.min(v, hi)).toFixed(1)).join('L')}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    const dot = (v, c) => `<circle cx="${f.X(E[i])}" cy="${f.Y(v)}" r="5" fill="${c}" stroke="#0a2743" stroke-width="2"/>`;
    f.svg.innerHTML = axes(f, range(E[0], E[E.length - 1], 2), range(0, hi, 2000).filter((_, k) => f.W >= 500 || k % 2 === 0), 'Pad height, ft') + `<path d="M${f.X(E[i])} ${f.t}V${f.H - f.b}" stroke="#fff" stroke-opacity=".55" stroke-dasharray="4 4"/>` + line(have, CUT) + line(need, FILL) +
      `<text class="lab" x="${f.X(E[0]) + 14}" y="${f.Y(have[0]) - 10}">Dug</text><text class="lab" x="${f.X(E[E.length - 1]) - 14}" y="${f.Y(need[need.length - 1]) - 8}" text-anchor="end">Needed</text>` + dot(have[i], CUT) + dot(need[i], FILL) + cross(f);
    f.svg.setAttribute('aria-label', `Cubic yards dug and needed by pad height. The lines cross near ${fmt(E[level(o, s)], 1)} ft. Use the left and right arrow keys to read values.`); views['g-vol'] = f;
  }

  function draw() {
    const s = shrink(), v = all[o][i], need = v.fill * (1 + s), net = v.cut - need, b = level(o, s), near = i === b;
    $('g-elev').value = i; $('g-elev-out').textContent = fmt(E[i], 1) + ' ft'; $('g-elev').setAttribute('aria-valuetext', fmt(E[i], 1) + ' feet'); $('g-shrink-out').textContent = fmt(s * 100) + '%'; $('g-shrink').setAttribute('aria-valuetext', fmt(s * 100) + ' percent');
    $('g-cut').textContent = fmt(v.cut) + ' yd³'; $('g-cut-of').textContent = v.deep < .05 ? 'nothing to dig' : `up to ${fmt(v.deep, 1)} ft deep`;
    $('g-fill').textContent = fmt(v.fill) + ' yd³'; $('g-fill-of').textContent = v.high < .05 ? 'nothing to build up' : `up to ${fmt(v.high, 1)} ft high`;
    $('g-need').textContent = fmt(need) + ' yd³'; $('g-need-of').textContent = `fill plus ${fmt(s * 100)}%`;
    $('g-net-name').textContent = net < 0 ? 'Dirt to bring in' : 'Dirt left over'; $('g-net').textContent = fmt(Math.abs(net)) + ' yd³'; $('g-net-of').textContent = near ? 'as close to even as 0.1 ft gets' : `it evens out near ${fmt(E[b], 1)} ft`;
    $('g-even').disabled = near; $('g-picks').querySelectorAll('button').forEach((x, k) => x.setAttribute('aria-pressed', k === o));
    $('g-rows').querySelectorAll('tr').forEach((tr, k) => {
      const m = level(k, s), w = all[k][m]; [fmt(E[m], 1), fmt(w.cut), fmt(w.fill), fmt(w.deep, 1), fmt(w.high, 1)].forEach((t, j) => { tr.querySelectorAll('td')[j].textContent = t; }); tr.classList.toggle('low', k === o);
    });
    heat(); section(); curve();
  }

  const say = {
    'g-sec': x => { const v = x - HALF, d = grade(v) - ground(v); return [fmt(grade(v), 1) + ' ft', Math.abs(d) < .05 ? ' proposed, same as today' : ` proposed. ${d < 0 ? 'Cut' : 'Fill'} ${fmt(Math.abs(d), 1)} ft`]; },
    'g-vol': x => { const k = Math.max(0, Math.min(E.length - 1, Math.round((x - E[0]) * 10))), v = all[o][k]; return [fmt(E[k], 1) + ' ft', ` pad. Dug ${fmt(v.cut)}, needed ${fmt(v.fill * (1 + shrink()))} yd³`]; }
  };
  const hides = Object.keys(say).map(id => {
    const svg = $(id), box = svg.parentNode, tip = box.querySelector('.tip'), move = id === 'g-sec' ? 10 : .1; let pos = null;
    const hide = () => { tip.hidden = true; const h = svg.querySelector('.hair'); if (h) h.setAttribute('visibility', 'hidden'); };
    const show = x => {
      const f = views[id]; pos = Math.max(f.x0, Math.min(f.x1, x)); const h = svg.querySelector('.hair'), [a, t] = say[id](pos), b = document.createElement('b');
      h.setAttribute('visibility', 'visible'); h.setAttribute('transform', `translate(${f.X(pos)} 0)`); b.textContent = a; tip.replaceChildren(b, t); tip.hidden = false;
      tip.style.left = Math.max(0, Math.min(f.X(pos) + 12, box.clientWidth - tip.offsetWidth)) + 'px'; tip.style.top = '4px';
    };
    svg.addEventListener('pointermove', e => { const f = views[id]; show(f.x0 + (e.clientX - svg.getBoundingClientRect().left - f.l) / (f.W - f.l - f.r) * (f.x1 - f.x0)); });
    svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide);
    const start = () => pos === null ? (views[id].x0 + views[id].x1) / 2 : pos;
    svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(start()); });
    svg.addEventListener('keydown', e => { const k = { ArrowRight: move, ArrowLeft: -move }[e.key]; if (k) { e.preventDefault(); show(start() + k); } });
    return hide;
  });
  const update = () => { hides.forEach(h => h()); draw(); };

  $('g-elev').max = E.length - 1;
  $('g-elev').addEventListener('input', () => { i = +$('g-elev').value; update(); }); $('g-shrink').addEventListener('input', update);
  $('g-even').addEventListener('click', () => { i = level(o, shrink()); update(); $('g-elev').focus(); });
  $('g-picks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { o = +b.dataset.o; update(); } });
  const box = $('g-sec').parentNode; let wide = 0; new ResizeObserver(() => { const w = box.clientWidth; if (w !== wide) { wide = w; hides.forEach(h => h()); section(); curve(); } }).observe(box);
  draw();
})();
