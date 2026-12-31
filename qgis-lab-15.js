// QGIS Lab 15: three backbone routes, what each one crosses, and where the handholes go.
// Routes, crossings and handholes come from QGIS (qgis-lab-15.json). The water is the Lab 10 100-year flood (qgis-lab-10.bin).
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), COLOR = ['#3987e5', '#d55181', '#c98500'], NAME = ['Shortest', 'Greenville Avenue', 'Driest'], PULL = [300, 500, 750, 1000]; let d, a, D;
  try {
    const r = await Promise.all(['qgis-lab-15.json', 'qgis-lab-10.json', 'qgis-lab-10.bin'].map(f => fetch(f))); if (r.some(x => !x.ok)) throw 0;
    [d, a] = await Promise.all([r[0].json(), r[1].json()]); D = new Uint8Array(await new Response(r[2].body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  } catch (e) { $('osp15-msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const N = a.w * a.h, fmt = v => Math.round(v).toLocaleString('en-US'), line = p => 'M' + p.map(q => (q[0] / 20).toFixed(1) + ' ' + (q[1] / 20).toFixed(1)).join('L'), all = v => v.map(line).join('');
  for (let i = N; i < D.length; i++) D[i] = D[i] + D[i - N] & 255; // each flow is stored as the change from the one before it
  const cv = $('osp15-water'), cx = cv.getContext('2d'), img = cx.createImageData(cv.width = a.w, cv.height = a.h), px = new Uint32Array(img.data.buffer), at = a.q.findIndex(q => q.q === 59275) * N;
  for (let i = 0; i < N; i++) px[i] = D[at + i] ? 0xa0d67f2f : 0; cx.putImageData(img, 0, 0);
  $('osp15-over').innerHTML = `<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${all(d.streets)}" stroke="#dcedf8" stroke-opacity=".38" stroke-width="1.6"/><path d="${all(d.creek)}" stroke="#4fd6ff" stroke-width="2.6"/><path d="${all(d.rail)}" stroke="#fff" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="butt"/><path d="${all(d.hwy)}" stroke="#e8d3ad" stroke-width="5"/><g id="osp15-lines"></g></g><g id="osp15-hh"></g>` + [[d.a, 'Hub', 0], [d.b, 'Far end', 1]].map(([p, n, e]) => `<circle cx="${p[0] / 20}" cy="${p[1] / 20}" r="8" fill="#fff" stroke="#05202f" stroke-width="3"/><text x="${p[0] / 20}" y="${p[1] / 20 + (e ? 32 : -16)}" text-anchor="middle">${n}</text>`).join('');

  const svg = $('osp15-chart'), tip = svg.parentNode.querySelector('.tip'); let shown = 2, V = null, pos = 0;
  const why = { End: 'end of the route', Bend: 'sharp turn', Crossing: 'beside a crossing', Spacing: 'keeps the pull short' }, kind = { Creek: 'Creek', Railroad: 'Railroad', Highway: 'Highway', 'Flood water': 'Flood water' };
  const hard = r => r.x.filter(x => x[0] !== 'Flood water'), pull = () => PULL[+$('osp15-pull').value];
  function chart() {
    const r = d.routes[shown], W = svg.parentNode.clientWidth, H = 330, l = 42, rt = 12, t = 62, b = 46, n = r.z.length - 1, X = s => l + s / 13000 * (W - l - rt), Y = z => t + (600 - z) / 140 * (H - t - b), S = i => r.len * i / n; V = { X, Y, n, r, l, rt, W };
    let h = [480, 520, 560, 600].map(z => `<path class="grid" d="M${l} ${Y(z)}H${W - rt}"/><text class="ax" x="${l - 8}" y="${Y(z) + 4}" text-anchor="end">${z}</text>`).join('') + (W < 500 ? [0, 4000, 8000, 12000] : [0, 2000, 4000, 6000, 8000, 10000, 12000]).map(s => `<text class="ax" x="${X(s)}" y="${H - b + 18}" text-anchor="middle">${fmt(s)}</text>`).join('') + `<text class="ax" x="${(l + W - rt) / 2}" y="${H - 6}" text-anchor="middle">Feet from the hub</text>`;
    for (let i = 0; i <= n; i++) if (r.w[i]) { let j = i; while (j < n && r.w[j + 1]) j++; if (j > i) { const k = [...Array(j - i + 1)].map((_, q) => i + q); h += `<path d="M${k.map(q => X(S(q)).toFixed(1) + ' ' + Y(r.z[q] + r.w[q]).toFixed(1)).join('L')}L${k.reverse().map(q => X(S(q)).toFixed(1) + ' ' + Y(r.z[q]).toFixed(1)).join('L')}Z" fill="#2f7fd6"/>`; } i = j; }
    const g = 'M' + r.z.map((z, i) => X(S(i)).toFixed(1) + ' ' + Y(z).toFixed(1)).join('L'); h += `<path d="${g}L${X(r.len)} ${H - b}H${l}Z" fill="#a9c9db" fill-opacity=".1"/><path d="${g}" fill="none" stroke="${COLOR[shown]}" stroke-width="3" stroke-linejoin="round"/>`;
    let last = -99, up = 0; hard(r).forEach(x => { const q = X((x[2] + x[3]) / 2); up = q - last > 64 ? 0 : up + 1; last = q; h += `<path d="M${q.toFixed(1)} ${17 + up * 15}V${H - b}" stroke="#9fc3d8" stroke-dasharray="3 4"/><text x="${q.toFixed(1)}" y="${12 + up * 15}" text-anchor="middle">${x[0] === 'Highway' ? 'US 75' : x[0] === 'Railroad' ? 'Rail' : 'Creek'}</text>`; });
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); svg.innerHTML = h + `<g class="at" visibility="hidden"><path class="cross" d="M0 ${t}V${H - b}"/><circle r="5" fill="#fff" stroke="#0a2743" stroke-width="2"/></g>`;
  }
  function draw() {
    const r = d.routes[shown], p = pull(), hh = r.h[p], x = hard(r), wet = hh.filter(h => h[2]).length, base = d.routes[0].len; hide();
    $('osp15-lines').innerHTML = [0, 1, 2].filter(i => i !== shown).concat(shown).map(i => { const q = line(d.routes[i].p), on = i === shown; return `<path d="${q}" stroke="${on ? '#fff' : '#05202f'}" stroke-width="${on ? 9 : 6}"/><path d="${q}" stroke="${COLOR[i]}" stroke-width="${on ? 5.5 : 3.4}"/>`; }).join('');
    // Handholes sit at a station along the drawn route.
    const L = [0]; for (let i = 1; i < r.p.length; i++) L.push(L[i - 1] + Math.hypot(r.p[i][0] - r.p[i - 1][0], r.p[i][1] - r.p[i - 1][1])); const total = L[L.length - 1];
    $('osp15-hh').innerHTML = hh.map(([s, w, f]) => { const q = Math.min(s / r.len * total, total); let i = 1; while (i < L.length - 1 && L[i] < q) i++; const k = (q - L[i - 1]) / (L[i] - L[i - 1] || 1), u = [0, 1].map(j => (r.p[i - 1][j] + (r.p[i][j] - r.p[i - 1][j]) * k) / 20); return `<rect x="${(u[0] - 4).toFixed(1)}" y="${(u[1] - 4).toFixed(1)}" width="8" height="8" fill="${f ? '#ffd257' : '#fff'}" stroke="#05202f" stroke-width="2"/>`; }).join('');
    $('osp15-picks').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === shown)); $('osp15-pull-out').textContent = `${fmt(p)} ft`; $('osp15-pull').setAttribute('aria-valuetext', `${fmt(p)} feet`);
    $('osp15-len').textContent = fmt(r.len) + ' ft'; $('osp15-len-of').textContent = shown ? `${fmt(r.len - base)} ft more than the shortest` : 'the shortest along streets'; $('osp15-wet').textContent = fmt(r.wet) + ' ft'; $('osp15-wet-of').textContent = `${Math.round(r.wet / r.len * 100)}% of the route`;
    $('osp15-x').textContent = x.length; $('osp15-x-of').textContent = ['Creek', 'Railroad', 'Highway'].map(k => `${x.filter(q => q[0] === k).length} ${k === 'Railroad' ? 'rail' : k.toLowerCase()}`).join(', '); $('osp15-n').textContent = hh.length; $('osp15-n-of').textContent = `${wet} of them in flood water`;
    $('osp15-name').textContent = NAME[shown]; $('osp15-msg').textContent = 'Streets, in order: ' + r.via.join(', ') + '.';
    $('osp15-rows').innerHTML = r.x.map(q => `<tr><th scope="row">${kind[q[0]]}</th><td>${q[0] === 'Flood water' ? 'Lab 10 model' : q[0] === 'Railroad' ? 'Rail line' : q[0] === 'Highway' ? 'US 75' : q[1]}</td><td class="num">${fmt(q[2])}</td><td class="num">${q[3] - q[2] > 5 ? fmt(q[3] - q[2]) : 'one line'}</td></tr>`).join('');
    svg.setAttribute('aria-label', `Ground along the ${NAME[shown].toLowerCase()} route, ${fmt(r.len)} feet long, with 100-year flood water on ${fmt(r.wet)} feet of it. Use the left and right arrow keys to read it.`); chart();
  }
  function hide() { tip.hidden = true; svg.querySelector('.at')?.setAttribute('visibility', 'hidden'); }
  function show(i) {
    pos = Math.max(0, Math.min(V.n, i)); const { r, X, Y } = V, s = r.len * pos / V.n, g = svg.querySelector('.at'), b = document.createElement('b'), x = X(s); g.setAttribute('visibility', 'visible'); g.firstChild.setAttribute('transform', `translate(${x})`); g.lastChild.setAttribute('cx', x); g.lastChild.setAttribute('cy', Y(r.z[pos]));
    b.textContent = `${fmt(s)} ft along`; tip.replaceChildren(b, document.createElement('br'), `Ground ${r.z[pos].toFixed(1)} ft. ${r.w[pos] ? `Water ${r.w[pos].toFixed(1)} ft deep.` : 'Dry.'}`); tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > V.W ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = '215px';
  }
  svg.addEventListener('pointermove', e => show(Math.round((e.clientX - svg.getBoundingClientRect().left - V.l) / (V.W - V.l - V.rt) * 13000 / V.r.len * V.n))); svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(pos); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 5, ArrowLeft: -5 }[e.key]; if (k) { e.preventDefault(); show(pos + k); } });
  $('osp15-picks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { shown = +b.dataset.i; pos = 0; draw(); } }); $('osp15-pull').addEventListener('input', draw);
  $('osp15-csv').addEventListener('click', () => {
    const r = d.routes[shown], rows = r.x.map(q => [q[2], q[3], q[0], q[0] === 'Flood water' ? 'Lab 10 100-year flood' : q[0] === 'Railroad' ? 'Rail line' : q[1]]).concat(r.h[pull()].map(h => [h[0], h[0], 'Handhole', why[h[1]] + (h[2] ? ', in flood water' : '')])).sort((p, q) => p[0] - q[0]);
    const u = URL.createObjectURL(new Blob([['from_ft,to_ft,item,note', ...rows.map(q => q.map(v => /[",]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v).join(','))].join('\r\n') + '\r\n'], { type: 'text/csv' })), l = document.createElement('a'); l.href = u; l.download = `lab15-${NAME[shown].toLowerCase().replace(/ /g, '-')}-${pull()}ft.csv`; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  });
  let was = 0; new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe(svg.parentNode); draw();
})();
