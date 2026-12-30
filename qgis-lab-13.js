// QGIS Lab 13: the Lab 10 reach of White Rock Creek again, in HEC-RAS. Same ground, roughness and flows, two models.
// Both models were run ahead of time. This file unpacks their water depths (qgis-lab-10.bin, qgis-lab-13.bin) and compares them.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), BLUE = '#3987e5', GREEN = '#199e70', AMBER = '#c98500';
  let a, b, A, B;
  const depths = async (r, n) => {
    const d = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); if (d.length !== n * a.q.length) throw 0;
    for (let i = n; i < d.length; i++) d[i] = d[i] + d[i - n] & 255; return d; // each flow is stored as the change from the one before it, in half feet
  };
  try {
    const r = await Promise.all(['qgis-lab-10.json', 'qgis-lab-13.json', 'qgis-lab-10.bin', 'qgis-lab-13.bin'].map(f => fetch(f))); if (r.some(x => !x.ok)) throw 0;
    [a, b] = await Promise.all([r[0].json(), r[1].json()]); if (a.w !== b.w || a.h !== b.h || a.q.length !== b.q.length) throw 0;
    [A, B] = await Promise.all([depths(r[2], a.w * a.h), depths(r[3], a.w * a.h)]);
  } catch (e) { $('ras13-msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const N = a.w * a.h, fmt = v => v.toLocaleString('en-US'), flow = v => fmt(v % 1000 && v > 10000 ? Math.round(v / 1000) * 1000 : v), gap = d => Math.abs(d) < .05 ? 'the same' : `${Math.abs(d).toFixed(1)} ft ${d > 0 ? 'higher' : 'lower'}`;

  const cv = $('ras13-water'), cx = cv.getContext('2d'), img = cx.createImageData(cv.width = a.w, cv.height = a.h), px = new Uint32Array(img.data.buffer);
  const rgb = h => 0xe0000000 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16);
  const STEP = [[4, '#a9d6ff'], [10, '#5fa9f0'], [20, '#2f7fd6'], [40, '#1c55a8'], [256, '#0d2f70']], ink = new Uint32Array(256), BOTH = rgb('#2f7fd6'), RAS = rgb('#ffd257'), OLD = rgb('#ff7ab0');
  for (let d = 1; d < 256; d++) ink[d] = rgb(STEP.find(s => d < s[0])[1]);
  $('ras13-over').innerHTML = `<circle cx="${a.gauge[0]}" cy="${a.gauge[1]}" r="7" fill="#05202f" stroke="#fff" stroke-width="3"/><text x="${a.gauge[0] - 14}" y="${a.gauge[1] + 7}" text-anchor="end">Gauge</text>`;

  const svg = $('ras13-chart'), tip = svg.parentNode.querySelector('.tip'); let view = 'both', pts = [], cur = a.q.length - 1;
  function chart(i) {
    const W = svg.parentNode.clientWidth, H = 340, l = 46, r = 14, t = 14, m = 46, X = v => l + v / 65000 * (W - l - r), Y = v => H - m - (v - 484) / 11 * (H - t - m);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); pts = a.q.map((p, k) => ({ x: X(p.q), y: Y(p.w), z: Y(b.q[k].w) }));
    const line = (k, c) => `<path d="M${pts.map(p => `${p.x.toFixed(1)} ${p[k].toFixed(1)}`).join('L')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`, dot = (k, c) => `<circle cx="${pts[i].x.toFixed(1)}" cy="${pts[i][k].toFixed(1)}" r="6" fill="${c}" stroke="#fff" stroke-width="2"/>`;
    svg.innerHTML = [484, 486, 488, 490, 492, 494].map(v => `<path class="grid" d="M${l} ${Y(v).toFixed(1)}H${W - r}"/><text class="ax" x="${l - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${v}</text>`).join('') + [0, 20000, 40000, 60000].map(v => `<text class="ax" x="${X(v).toFixed(1)}" y="${H - m + 18}" text-anchor="middle">${fmt(v)}</text>`).join('') + `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">Flow, cubic feet per second</text>` +
      `<path class="at" stroke="#9fc3d8" stroke-dasharray="3 4" visibility="hidden" d="M0 ${t}V${H - m}"/>` + a.p.map(p => `<circle cx="${X(p.q).toFixed(1)}" cy="${Y(p.w).toFixed(1)}" r="5" fill="${AMBER}" stroke="#0a2743" stroke-width="1.5"/>`).join('') + line('y', BLUE) + line('z', GREEN) + dot('y', BLUE) + dot('z', GREEN);
  }
  function draw() {
    const i = +$('ras13-flow').value, o = a.q[i], e = b.q[i], at = i * N, name = o.q === 59275 ? 'This is the 100-year flood from Lab 08. ' : o.q === 62000 ? 'This is the September 2018 storm. ' : '';
    for (let j = 0; j < N; j++) { const p = A[at + j], s = B[at + j]; px[j] = view === 'lab10' ? ink[p] : view === 'ras' ? ink[s] : p && s ? BOTH : s ? RAS : p ? OLD : 0; }
    cx.putImageData(img, 0, 0); hide();
    document.querySelectorAll('#ras13-view button').forEach(n => n.setAttribute('aria-pressed', n.dataset.view === view)); $('ras13-key-depth').hidden = view === 'both'; $('ras13-key-both').hidden = view !== 'both';
    cv.setAttribute('aria-label', view === 'both' ? 'Where the two models agree and differ about flooded land' : `Water depth from ${view === 'ras' ? 'HEC-RAS' : 'the Lab 10 model'}`);
    $('ras13-flow-out').textContent = flow(o.q) + ' cfs'; $('ras13-flow').setAttribute('aria-valuetext', flow(o.q) + ' cubic feet per second');
    $('ras13-old').textContent = o.w.toFixed(1) + ' ft'; $('ras13-new').textContent = e.w.toFixed(1) + ' ft'; $('ras13-old-ac').textContent = fmt(o.ac) + ' acres'; $('ras13-new-ac').textContent = fmt(e.ac) + ' acres';
    const d = e.w - o.w; $('ras13-msg').textContent = `${name}At the gauge, HEC-RAS is ${gap(d)}${Math.abs(d) < .05 ? ' as' : ' than'} Lab 10. The two maps agree on ${Math.round(e.agree)}% of the flooded land.`;
    chart(i);
  }
  $('ras13-view').addEventListener('click', e => { const n = e.target.closest('button'); if (n) { view = n.dataset.view; draw(); } });
  $('ras13-flow').max = a.q.length - 1; $('ras13-flow').addEventListener('input', draw);

  function hide() { tip.hidden = true; svg.querySelector('.at')?.setAttribute('visibility', 'hidden'); }
  function show(i) {
    cur = Math.max(0, Math.min(pts.length - 1, i)); const { x } = pts[cur], g = svg.querySelector('.at'), box = svg.parentNode, n = document.createElement('b');
    g.setAttribute('transform', `translate(${x})`); g.setAttribute('visibility', 'visible'); n.textContent = flow(a.q[cur].q) + ' cfs';
    tip.replaceChildren(n, document.createElement('br'), `Lab 10 ${a.q[cur].w.toFixed(1)} ft. HEC-RAS ${b.q[cur].w.toFixed(1)} ft.`);
    tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > box.clientWidth ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = '200px';
  }
  svg.addEventListener('pointermove', e => { const x = e.clientX - svg.getBoundingClientRect().left; let n = 0; pts.forEach((p, i) => { if (Math.abs(p.x - x) < Math.abs(pts[n].x - x)) n = i; }); show(n); });
  svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(cur); });
  svg.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(cur + d); } });
  $('ras13-rows').innerHTML = a.q.map((p, i) => { const e = b.q[i], d = +(e.w - p.w).toFixed(1); return `<tr><th scope="row">${fmt(p.q)}</th><td class="num">${p.w.toFixed(1)}</td><td class="num">${e.w.toFixed(1)}</td><td class="num">${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs(d).toFixed(1)}</td><td class="num">${Math.round(e.agree)}%</td></tr>`; }).join('');
  let was = 0; new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe(svg.parentNode); draw();
})();
