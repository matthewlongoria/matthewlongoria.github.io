// QGIS Lab 10: pick a flow and see where White Rock Creek spreads near Greenville Avenue in Dallas.
// The flood model was run ahead of time. This file unpacks its water depths (qgis-lab-10.bin) and draws them.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), BLUE = '#3987e5', AMBER = '#c98500', GOLD = '#ffd257';
  let q, D;
  try {
    const [a, b] = await Promise.all([fetch('qgis-lab-10.json'), fetch('qgis-lab-10.bin')]); if (!a.ok || !b.ok) throw 0; q = await a.json();
    D = new Uint8Array(await new Response(b.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); if (D.length !== q.w * q.h * q.q.length) throw 0;
  } catch (e) { $('flood10-msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const N = q.w * q.h, fmt = v => v.toLocaleString('en-US'), k3 = v => fmt(Math.round(v / 1000) * 1000), flow = v => v % 1000 && v > 10000 ? k3(v) : fmt(v);
  // Each flow is stored as the change from the one before it, in half feet.
  for (let i = N; i < D.length; i++) D[i] = D[i] + D[i - N] & 255;

  const cv = $('flood10-water'), cx = cv.getContext('2d'), img = cx.createImageData(cv.width = q.w, cv.height = q.h), px = new Uint32Array(img.data.buffer);
  const STEP = [[4, '#a9d6ff'], [10, '#5fa9f0'], [20, '#2f7fd6'], [40, '#1c55a8'], [256, '#0d2f70']], ink = new Uint32Array(256);
  for (let d = 1; d < 256; d++) { const h = STEP.find(s => d < s[0])[1]; ink[d] = 0xe0000000 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16); }
  $('flood10-over').innerHTML = `<path id="flood10-fema-line" d="${q.zone.map(r => 'M' + r.map(p => p.join(' ')).join('L') + 'Z').join('')}" fill="none" stroke="#ff7ab0" stroke-width="2.6" stroke-linejoin="round"/><circle cx="${q.gauge[0]}" cy="${q.gauge[1]}" r="7" fill="#05202f" stroke="#fff" stroke-width="3"/><text x="${q.gauge[0] - 14}" y="${q.gauge[1] + 7}" text-anchor="end">Gauge</text><g id="flood10-pin" visibility="hidden"><circle r="9" fill="none" stroke="#0a1b2b" stroke-width="6"/><circle r="9" fill="none" stroke="${GOLD}" stroke-width="3"/></g>`;

  const svg = $('flood10-chart'), tip = svg.parentNode.querySelector('.tip'), P = [...q.p].sort((a, b) => a.q - b.q); let spot = null, pts = [], cur = P.length - 1;
  function chart(i) {
    const W = svg.parentNode.clientWidth, H = 320, l = 46, r = 14, t = 14, b = 46, X = v => l + v / 65000 * (W - l - r), Y = v => H - b - (v - 484) / 11 * (H - t - b), o = q.q[i];
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); pts = P.map(p => ({ x: X(p.q), y: Y(p.w), p }));
    svg.innerHTML = [484, 486, 488, 490, 492, 494].map(v => `<path class="grid" d="M${l} ${Y(v).toFixed(1)}H${W - r}"/><text class="ax" x="${l - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${v}</text>`).join('') + [0, 20000, 40000, 60000].map(v => `<text class="ax" x="${X(v).toFixed(1)}" y="${H - b + 18}" text-anchor="middle">${fmt(v)}</text>`).join('') + `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">Flow, cubic feet per second</text>` +
      `<path d="M${q.q.map(p => `${X(p.q).toFixed(1)} ${Y(p.w).toFixed(1)}`).join('L')}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linejoin="round"/>` + pts.map(d => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="5" fill="${AMBER}" stroke="#0a2743" stroke-width="1.5"/>`).join('') +
      `<circle cx="${X(o.q).toFixed(1)}" cy="${Y(o.w).toFixed(1)}" r="7" fill="${GOLD}" stroke="#0a2743" stroke-width="2"/><circle class="ring" r="9" fill="none" stroke="#fff" stroke-width="2" visibility="hidden"/>`;
  }
  function draw() {
    const i = +$('flood10-flow').value, o = q.q[i], at = i * N, name = o.q === 59275 ? 'the 100-year flood from Lab 08' : o.q === 62000 ? 'the September 2018 storm' : '';
    for (let j = 0; j < N; j++) px[j] = ink[D[at + j]];
    cx.putImageData(img, 0, 0); hide();
    $('flood10-flow-out').textContent = flow(o.q) + ' cfs'; $('flood10-flow').setAttribute('aria-valuetext', flow(o.q) + ' cubic feet per second' + (name && ', ' + name));
    $('flood10-level').textContent = o.w.toFixed(1) + ' ft'; $('flood10-acres').textContent = fmt(o.ac) + ' acres';
    $('flood10-odds').textContent = o.rp < 1.95 ? 'Most years' : '1 in ' + (o.rp < 10 ? Math.round(o.rp) : o.rp < 95 ? Math.round(o.rp / 5) * 5 : Math.round(o.rp / 10) * 10);
    const d = spot && D[at + spot[1] * q.w + spot[0]]; $('flood10-depth').textContent = spot ? d ? (d / 2).toFixed(1) + ' ft' : 'Dry' : 'Tap the map'; $('flood10-depth-s').textContent = spot ? 'at your spot' : 'to pick a spot';
    $('flood10-msg').textContent = name ? `This is ${name}.` : i === 0 ? 'Even a flood this common already leaves the banks and spreads across the low ground.' : `The water covers ${fmt(o.ac - q.q[0].ac)} more acres than it does at ${fmt(q.q[0].q)} cfs.`;
    chart(i);
  }
  const pick = (x, y) => { spot = [Math.max(0, Math.min(q.w - 1, Math.round(x))), Math.max(0, Math.min(q.h - 1, Math.round(y)))]; const g = $('flood10-pin'); g.setAttribute('transform', `translate(${spot})`); g.setAttribute('visibility', 'visible'); draw(); };
  const plate = $('flood10-plate'); plate.addEventListener('click', e => { const r = plate.getBoundingClientRect(); pick((e.clientX - r.left) / r.width * q.w, (e.clientY - r.top) / r.height * q.h); });
  plate.addEventListener('keydown', e => { const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (d) { e.preventDefault(); const s = spot || q.gauge; pick(s[0] + d[0], s[1] + d[1]); } });
  $('flood10-flow').max = q.q.length - 1; $('flood10-flow').addEventListener('input', draw);
  $('flood10-fema').addEventListener('click', e => { const on = $('flood10-fema-line').style.display === 'none'; e.currentTarget.textContent = `FEMA's 100-year zone: ${on ? 'on' : 'off'}`; $('flood10-fema-line').style.display = on ? '' : 'none'; });

  function hide() { tip.hidden = true; svg.querySelector('.ring')?.setAttribute('visibility', 'hidden'); }
  function show(i) {
    cur = Math.max(0, Math.min(pts.length - 1, i)); const { x, y, p } = pts[cur], g = svg.querySelector('.ring'), box = svg.parentNode, e = document.createElement('b'), d = p.m - p.w;
    g.setAttribute('cx', x); g.setAttribute('cy', y); g.setAttribute('visibility', 'visible'); e.textContent = `${p.w.toFixed(1)} ft recorded`;
    tip.replaceChildren(e, document.createElement('br'), `${new Date(p.d + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}, ${fmt(p.q)} cfs. Model ${p.m.toFixed(1)} ft, ${Math.abs(d).toFixed(1)} ft ${d < 0 ? 'low' : 'high'}.`);
    tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > box.clientWidth ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = '180px';
  }
  svg.addEventListener('pointermove', e => { const r = svg.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let b = 0; pts.forEach((d, i) => { if (Math.hypot(d.x - x, d.y - y) < Math.hypot(pts[b].x - x, pts[b].y - y)) b = i; }); show(b); });
  svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(cur); });
  svg.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(cur + d); } });
  $('flood10-rows').innerHTML = q.p.map(p => `<tr><th scope="row">${p.d}</th><td class="num">${fmt(p.q)}</td><td class="num">${p.w.toFixed(1)}</td><td class="num">${p.m.toFixed(1)}</td><td class="num">${p.m >= p.w ? '+' : '−'}${Math.abs(p.m - p.w).toFixed(1)}</td></tr>`).join('');
  let was = 0; new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe(svg.parentNode); draw();
})();
