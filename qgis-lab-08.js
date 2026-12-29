// QGIS Lab 08: pick a year and see the 100-year flood estimate, and the land above the gauge, as they stood then.
// The flood fits were worked out ahead of time (qgis-lab-08.json). This file only draws them.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), BLUE = '#3987e5', PINK = '#d55181', GOLD = '#ffd257';
  let q;
  try { const r = await fetch('qgis-lab-08.json'); if (!r.ok) throw 0; q = await r.json(); }
  catch (e) { $('h-msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const fmt = v => v.toLocaleString('en-US'), k3 = v => fmt(Math.round(v / 1000) * 1000), T = q.years, Y0 = T[0].y, last = T.length - 1, A = q.A, C = A.indexOf(.01), top = q.peaks.reduce((m, p) => p[2] > m[2] ? p : m);

  // The map: one letter per run of cells says which year the land was developed.
  const cv = $('h-land'), cx = cv.getContext('2d'), ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmno', cell = new Uint8Array(q.w * q.h), img = cx.createImageData(cv.width = q.w, cv.height = q.h), px = new Uint32Array(img.data.buffer);
  let at = 0; for (const [, c, n] of q.runs.matchAll(/([A-Za-z.\-])(\d*)/g)) at = put(at, c, n);
  function put(i, c, n) { const e = i + (n ? +n : 1); cell.fill(c === '.' ? 254 : c === '-' ? 255 : ABC.indexOf(c), i, e); return e; }
  const rgb = h => 0xff000000 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16), OLD = rgb('#4b6478'), NEW = rgb('#c98500'), OPEN = rgb('#199e70');
  const line = p => 'M' + p.map(v => v.join(' ')).join('L');
  $('h-over').setAttribute('viewBox', `0 0 ${q.w} ${q.h}`);
  $('h-over').innerHTML = `<path d="${q.edge.map(line).join('')}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#7fdcff" stroke-linecap="round" stroke-linejoin="round">${q.creeks.map(c => `<path d="${line(c.p)}" stroke-width="${(1.4 + Math.sqrt(c.a) * .35).toFixed(1)}"/>`).join('')}</g><circle cx="${q.gauge[0]}" cy="${q.gauge[1]}" r="8" fill="#05202f" stroke="#fff" stroke-width="3"/><text x="${q.gauge[0] + 16}" y="${q.gauge[1] + 8}">Gauge</text>`;

  // Normal quantile (Acklam), so equal steps across the chart are equal steps in probability.
  const Z = p => { const a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924], b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857], c = [-.00778489400243029, -.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878], d = [.00778469570904146, .32246712907004, 2.445134137143, 3.75440866190742]; if (p > .97575) return -Z(1 - p); if (p < .02425) { const s = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * s + c[1]) * s + c[2]) * s + c[3]) * s + c[4]) * s + c[5]) / ((((d[0] * s + d[1]) * s + d[2]) * s + d[3]) * s + 1); } const s = p - .5, r = s * s; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * s / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); };
  const views = {};
  function frame(id, H, l, x0, x1) { const svg = $(id), W = svg.parentNode.clientWidth, r = 14, t = 14, b = 46; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); return views[id] = { svg, W, H, l, r, t, b, x0, x1, X: x => l + (x - x0) / (x1 - x0) * (W - l - r) }; }
  const label = (f, s) => `<text class="ax" x="${(f.l + f.W - f.r) / 2}" y="${f.H - 6}" text-anchor="middle">${s}</text>`, hair = f => `<g class="hair" visibility="hidden"><path class="cross" d="M0 ${f.t}V${f.H - f.b}"/></g>`;
  const row = (f, y, s) => `<path class="grid" d="M${f.l} ${y.toFixed(1)}H${f.W - f.r}"/><text class="ax" x="${f.l - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end">${s}</text>`;
  let pts = [];

  function curve(o) {
    const f = frame('h-curve', 360, 58, Z(.012), Z(.998)), X = p => f.X(Z(1 - p)), Y = v => f.H - f.b - (Math.log10(v) - 3) / 2.1 * (f.H - f.t - f.b), P = q.peaks.filter(p => p[0] <= o.y).sort((a, b) => b[2] - a[2]), n = P.length;
    pts = P.map((p, i) => ({ x: X((i + 1) / (n + 1)), y: Y(p[2]), p, low: p[2] < o.t && o.k > 0 }));
    const seq = k => A.map((p, i) => `${X(p).toFixed(1)} ${Y(o[k][i]).toFixed(1)}`), storm = pts.find(d => d.p === top);
    f.svg.innerHTML = [1000, 3000, 10000, 30000, 100000].map(v => row(f, Y(v), fmt(v))).join('') + (f.W < 480 ? [2, 10, 100, 500] : [2, 5, 10, 25, 50, 100, 500]).map(t => `<path class="grid" d="M${X(1 / t).toFixed(1)} ${f.t}V${f.H - f.b}"/><text class="ax" x="${X(1 / t).toFixed(1)}" y="${f.H - f.b + 18}" text-anchor="middle">${t}</text>`).join('') + label(f, 'Storm size in years') +
      `<path d="M${seq('hi').join('L')}L${seq('lo').reverse().join('L')}Z" fill="${BLUE}" fill-opacity=".24"/><path d="M${seq('q').join('L')}" fill="none" stroke="${BLUE}" stroke-width="2.5"/>` +
      pts.map(d => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="4" fill="${d.low ? '#0a2743' : d.p === top ? PINK : '#eaf6fd'}" stroke="${d.low ? '#a9c9db' : '#0a2743'}" stroke-width="1.5"/>`).join('') +
      `<circle cx="${X(.01).toFixed(1)}" cy="${Y(o.q[C]).toFixed(1)}" r="7" fill="${GOLD}" stroke="#0a2743" stroke-width="2"/>` + (storm ? `<text class="val" x="${(storm.x - 10).toFixed(1)}" y="${(storm.y - 8).toFixed(1)}" text-anchor="end">2018</text>` : '') + '<circle class="ring" r="8" fill="none" stroke="#fff" stroke-width="2" visibility="hidden"/>';
    f.svg.setAttribute('aria-label', `Flood curve with data through ${o.y}. The 2-year flood is about ${k3(o.q[A.indexOf(.5)])} cubic feet per second, the 100-year flood ${k3(o.q[C])}, with a range of ${k3(o.lo[C])} to ${k3(o.hi[C])}. Use the left and right arrow keys to read each year's peak.`);
  }
  function years(i) {
    const f = frame('h-years', 260, 58, Y0 - .5, T[last].y + .5), Y = v => f.H - f.b - v / 80000 * (f.H - f.t - f.b), seq = k => T.map(t => `${f.X(t.y).toFixed(1)} ${Y(t[k][C]).toFixed(1)}`);
    f.svg.innerHTML = [0, 20000, 40000, 60000, 80000].map(v => row(f, Y(v), fmt(v))).join('') + [1985, 1995, 2005, 2015, 2025].map(y => `<text class="ax" x="${f.X(y)}" y="${f.H - f.b + 18}" text-anchor="${y === 2025 ? 'end' : 'middle'}">${y}</text>`).join('') + label(f, 'Using data through this year') +
      `<path d="M${seq('hi').join('L')}L${seq('lo').reverse().join('L')}Z" fill="${BLUE}" fill-opacity=".24"/><path d="M${seq('q').join('L')}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<circle cx="${f.X(T[i].y)}" cy="${Y(T[i].q[C])}" r="7" fill="${GOLD}" stroke="#0a2743" stroke-width="2"/>` + hair(f);
    f.svg.setAttribute('aria-label', `The 100-year flood estimate by year. It stays between about ${k3(Math.min(...T.map(t => t.q[C])))} and ${k3(Math.max(...T.filter(t => t.y < 2018).map(t => t.q[C])))} through 2017, rises to ${k3(T.find(t => t.y === 2018).q[C])} in 2018 and is ${k3(T[last].q[C])} in 2025. Use the left and right arrow keys to read values.`);
  }
  function draw() {
    const i = +$('h-year').value - Y0, o = T[i], p = q.peaks.find(p => p[0] === o.y), was = i && T[i - 1].q[C], rare = o.rp > 500;
    for (let j = 0; j < cell.length; j++) { const c = cell[j]; px[j] = c === 254 ? 0 : c === 0 ? OLD : c <= i ? NEW : OPEN; }
    cx.putImageData(img, 0, 0);
    $('h-year-out').textContent = o.y; $('h-flow').textContent = k3(o.q[C]) + ' cfs'; $('h-range').textContent = `likely ${k3(o.lo[C])} to ${k3(o.hi[C])}`;
    $('h-odds').textContent = rare ? 'Over 500-yr' : `${Math.round(o.rp / 10) * 10}-year`; $('h-dev').textContent = Math.round(o.dev) + '%'; $('h-den').textContent = Math.round(o.den) + '% is denser'; $('h-n').textContent = o.n;
    const d = o.q[C] - was; $('h-msg').textContent = o.y === 2018 ? `The September 2018 storm peaked at 62,000 cfs, the most on record. That one number moved the 100-year answer from ${k3(was)} to ${k3(o.q[C])}.` : i && Math.abs(d) > 2500 ? `The ${o.y} peak was ${fmt(p[2])} cfs, and it moved the answer ${d > 0 ? 'up' : 'down'} by about ${k3(Math.abs(d))}.` : o.y < 2018 ? `This is what the record said with ${o.n} yearly peaks, before anyone had seen the 2018 storm.` : `The ${o.y} peak was ${fmt(p[2])} cfs. The answer barely moved.`;
    $('h-rows').innerHTML = [.5, .2, .1, .04, .02, .01, .002].map(a => { const j = A.indexOf(a); return `<tr${a === .01 ? ' class="low"' : ''}><th scope="row">${Math.round(1 / a)}-year</th><td class="num">${a * 100 >= 1 ? Math.round(a * 100) : (a * 100).toFixed(1)}%</td><td class="num">${k3(o.q[j])}</td><td class="num">${k3(o.lo[j])} to ${k3(o.hi[j])}</td></tr>`; }).join(''); $('h-cap').textContent = `Using data through ${o.y}`;
    for (const m of Object.values(tips)) m.hide(); curve(o); years(i);
  }

  const day = s => new Date(s + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const tips = {
    'h-curve': { i: 0, n: () => pts.length - 1, find: x => { let b = 0; pts.forEach((d, i) => { if (Math.abs(d.x - x) < Math.abs(pts[b].x - x)) b = i; }); return b; }, dir: -1, x: i => pts[i].x, t: i => [fmt(pts[i].p[2]) + ' cfs', day(pts[i].p[1]) + (pts[i].low ? '. Too low to shape the curve.' : '')], mark: (s, i) => { const r = s.querySelector('.ring'); r.setAttribute('cx', pts[i].x); r.setAttribute('cy', pts[i].y); return r; } },
    'h-years': { i: last, n: () => last, find: x => { const f = views['h-years']; return Math.round(f.x0 + (x - f.l) / (f.W - f.l - f.r) * (f.x1 - f.x0)) - Y0; }, dir: 1, x: i => views['h-years'].X(T[i].y), t: i => [k3(T[i].q[C]) + ' cfs', `Through ${T[i].y}: ${k3(T[i].lo[C])} to ${k3(T[i].hi[C])}`], mark: (s, i) => { const g = s.querySelector('.hair'); g.setAttribute('transform', `translate(${views['h-years'].X(T[i].y)} 0)`); return g; } }
  };
  for (const [id, m] of Object.entries(tips)) {
    const svg = $(id), box = svg.parentNode, tip = box.querySelector('.tip'); let on = null;
    m.hide = () => { tip.hidden = true; on?.setAttribute('visibility', 'hidden'); on = null; };
    const show = i => { m.hide(); m.i = Math.max(0, Math.min(m.n(), i)); const x = m.x(m.i), [h, d] = m.t(m.i), e = document.createElement('b'); on = m.mark(svg, m.i); on.setAttribute('visibility', 'visible'); e.textContent = h; tip.replaceChildren(e, document.createElement('br'), d); tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > box.clientWidth ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = id === 'h-curve' ? '200px' : '130px'; };
    svg.addEventListener('pointermove', e => show(m.find(e.clientX - svg.getBoundingClientRect().left))); svg.addEventListener('pointerleave', m.hide); svg.addEventListener('blur', m.hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(m.i); });
    svg.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(m.i + d * m.dir); } });
  }

  let timer = 0; const play = $('h-play'), stop = () => { clearInterval(timer); timer = 0; play.textContent = 'Play 1985 to 2025'; $('h-msg').setAttribute('aria-live', 'polite'); };
  play.addEventListener('click', () => { if (timer) return stop(); if (+$('h-year').value >= T[last].y) $('h-year').value = Y0; draw(); play.textContent = 'Pause'; $('h-msg').setAttribute('aria-live', 'off'); timer = setInterval(() => { const v = +$('h-year').value + 1; $('h-year').value = v; draw(); if (v >= T[last].y) stop(); }, 320); });
  $('h-year').addEventListener('input', () => { if (timer) stop(); draw(); });
  let was = 0; new ResizeObserver(() => { const w = $('h-curve').parentNode.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe($('h-curve').parentNode);
  play.disabled = false; draw();
})();
