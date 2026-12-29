// QGIS Lab 11: drag a line across the White Rock Creek valley and read the ground and the flood along it.
// Water depths come from the Lab 10 model (qgis-lab-10.bin). Ground heights are in qgis-lab-11.bin, in steps of 0.2 feet.
(async () => {
  'use strict';
  const $ = id => document.getElementById('cross11-' + id), BLUE = '#3987e5', GOLD = '#ffd257', FT = 20, EAST = 2496490, NORTH = 7018610;
  let q, D, V;
  try {
    const open = async f => { const r = await fetch(f); if (!r.ok) throw 0; return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); };
    let g; [q, D, g] = await Promise.all([fetch('qgis-lab-10.json').then(r => { if (!r.ok) throw 0; return r.json(); }), open('qgis-lab-10.bin'), open('qgis-lab-11.bin')]);
    const N = q.w * q.h; if (D.length !== N * q.q.length || g.length !== N * 2) throw 0;
    for (let i = N; i < D.length; i++) D[i] = D[i] + D[i - N] & 255;
    // Each ground cell is stored as its difference from what its neighbors suggest.
    V = new Int32Array(N); for (let i = 0; i < N; i++) { const x = i % q.w, u = i >= q.w, p = x && u ? V[i - 1] + V[i - q.w] - V[i - q.w - 1] : x ? V[i - 1] : u ? V[i - q.w] : 0, d = g[i] | g[N + i] << 8; V[i] = p + (d >>> 1 ^ -(d & 1)); }
  } catch (e) { $('msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const N = q.w * q.h, fmt = v => Math.round(v).toLocaleString('en-US'), ten = v => fmt(Math.round(v / 10) * 10), flow = v => (v > 10000 ? Math.round(v / 1000) * 1000 : v).toLocaleString('en-US'), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const SETS = { north: [[198, 249], [302, 191]], middle: [[300, 490], [550, 303]], south: [[375, 643], [635, 487]] };
  let ends = SETS.middle.map(p => [...p]), prof = [], f = null, cur = 0;

  const cv = $('water'), cx = cv.getContext('2d'), img = cx.createImageData(cv.width = q.w, cv.height = q.h), px = new Uint32Array(img.data.buffer);
  $('over').innerHTML = `<g id="cross11-dry" stroke-linecap="round"></g><g id="cross11-pin" visibility="hidden"><circle r="8" fill="${GOLD}" stroke="#05202f" stroke-width="3"/></g>` + ['A', 'B'].map(n => `<g class="end" id="cross11-${n}" tabindex="0" role="button" aria-label="End ${n} of the line. Arrow keys move it."><circle r="34" fill="transparent"/><circle class="dot" r="15" fill="#05202f" stroke="#fff" stroke-width="3"/><text y="7" text-anchor="middle">${n}</text></g>`).join('');

  const ground = (x, y) => { x = clamp(x, 0, q.w - 1.001); y = clamp(y, 0, q.h - 1.001); const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, k = j * q.w + i; return 450 + .2 * ((V[k] * (1 - a) + V[k + 1] * a) * (1 - b) + (V[k + q.w] * (1 - a) + V[k + q.w + 1] * a) * b); };
  function measure(flowAt) {
    const [a, b] = ends, L = Math.hypot(b[0] - a[0], b[1] - a[1]) * FT, n = Math.max(2, Math.round(L / 10)), at = flowAt * N, P = [];
    for (let i = 0; i <= n; i++) { const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, k = Math.round(y) * q.w + Math.round(x), d = D[at + k] / 2; P.push({ s: t * L, x, y, z: ground(x, y), w: d ? 450 + .2 * V[k] + d : null }); }
    // Depths are stored in half feet, so the water surface is averaged over 100 feet to take out the steps.
    const raw = P.map(p => p.w); P.forEach((p, i) => { if (p.w === null) return; let t = 0, c = 0; for (let j = Math.max(0, i - 5); j <= Math.min(n, i + 5); j++) if (raw[j] !== null) { t += raw[j]; c++; } p.w = Math.max(t / c, p.z); });
    return P;
  }
  const sum = P => { const step = P[1].s, wet = P.filter(p => p.w !== null), deep = wet.reduce((m, p) => p.w - p.z > m ? p.w - p.z : m, 0); return { len: P.at(-1).s, wet: wet.length * step, deep, gap: wet.length ? wet.at(-1).s - wet[0].s + 2 * step : 0, endWet: P[0].w !== null || P.at(-1).w !== null, low: Math.min(...P.map(p => p.z)) }; };
  const runs = P => { const out = []; let s = 0; for (let i = 1; i <= P.length; i++) if (i === P.length || (P[i].w === null) !== (P[s].w === null)) { out.push([s, Math.min(i, P.length - 1), P[s].w !== null]); s = i; } return out; };

  function chart() {
    const svg = $('chart'), W = svg.parentNode.clientWidth, H = 330, l = 46, r = 14, t = 26, b = 46, lo = Math.floor((Math.min(...prof.map(p => p.z)) - 3) / 10) * 10, hi = Math.ceil((Math.max(...prof.map(p => Math.max(p.z, p.w || 0))) + 3) / 10) * 10, L = prof.at(-1).s;
    const X = s => l + s / L * (W - l - r), Y = z => H - b - (z - lo) / (hi - lo) * (H - t - b), pt = (p, k) => `${X(p.s).toFixed(1)} ${Y(p[k]).toFixed(1)}`, step = [200, 500, 1000, 2000].find(v => L / v <= (W < 480 ? 4 : 8)) || 5000, dz = hi - lo > 60 ? 20 : 10; f = { W, H, l, r, L, X, Y };
    let g = ''; for (let z = lo; z <= hi; z += dz) g += `<path class="grid" d="M${l} ${Y(z).toFixed(1)}H${W - r}"/><text class="ax" x="${l - 8}" y="${(Y(z) + 4).toFixed(1)}" text-anchor="end">${z}</text>`; for (let s = 0; s <= L; s += step) g += `<text class="ax" x="${X(s).toFixed(1)}" y="${H - b + 18}" text-anchor="${s ? 'middle' : 'start'}">${fmt(s)}</text>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    svg.innerHTML = g + `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">Distance from A, feet</text><text class="val" x="${l}" y="17">A</text><text class="val" x="${W - r}" y="17" text-anchor="end">B</text>` +
      runs(prof).filter(u => u[2]).map(([a, c]) => { const S = prof.slice(a, c + 1).filter(p => p.w !== null); return `<path d="M${S.map(p => pt(p, 'w')).join('L')}L${[...S].reverse().map(p => pt(p, 'z')).join('L')}Z" fill="${BLUE}" fill-opacity=".5"/><path d="M${S.map(p => pt(p, 'w')).join('L')}" fill="none" stroke="#8cc4ff" stroke-width="2"/>`; }).join('') +
      `<path d="M${prof.map(p => pt(p, 'z')).join('L')}L${X(L).toFixed(1)} ${H - b}L${l} ${H - b}Z" fill="#6b5a3c" fill-opacity=".55"/><path d="M${prof.map(p => pt(p, 'z')).join('L')}" fill="none" stroke="#e2c48d" stroke-width="2.2" stroke-linejoin="round"/><g class="hair" visibility="hidden"><path class="cross" d="M0 ${t}V${H - b}"/></g>`;
    const ve = ((H - t - b) / (hi - lo)) / ((W - l - r) / L); $('ve').textContent = `Heights are stretched about ${ve < 10 ? ve.toFixed(1) : Math.round(ve)} times.`;
  }
  function draw() {
    const i = +$('flow').value, o = q.q[i], at = i * N; for (let j = 0; j < N; j++) px[j] = D[at + j] ? 0xb8d67f2f : 0; cx.putImageData(img, 0, 0); hide();
    prof = measure(i); const s = sum(prof), name = o.q === 59275 ? ', the 100-year flood' : o.q === 62000 ? ', the 2018 storm' : '';
    $('flow-out').textContent = flow(o.q) + ' cfs'; $('flow').setAttribute('aria-valuetext', flow(o.q) + ' cubic feet per second' + name);
    $('len').textContent = ten(s.len) + ' ft'; $('wet').textContent = s.wet ? ten(s.wet) + ' ft' : 'None'; $('wet-s').textContent = Math.round(s.wet / s.len * 100) + '% of the line'; $('deep').textContent = s.deep.toFixed(0) + ' ft';
    $('gap').textContent = !s.wet ? 'All dry' : s.endWet ? 'Too short' : ten(s.gap) + ' ft'; $('gap-s').textContent = s.endWet ? 'an end is under water' : 'between dry ground';
    $('msg').textContent = !s.wet ? `At ${flow(o.q)} cfs this line stays dry.` : s.endWet ? 'One end of the line is under water. Drag it to higher ground to find a full crossing.' : `At ${flow(o.q)} cfs${name}, dry handholes on each side would be about ${ten(s.gap)} feet apart. Anything between them could end up under water.`;
    ['A', 'B'].forEach((n, k) => $(n).setAttribute('transform', `translate(${ends[k].map(v => v.toFixed(1))})`));
    $('dry').innerHTML = `<path d="M${ends.map(p => p.join(' ')).join('L')}" stroke="#05202f" stroke-width="9"/>` + runs(prof).map(([a, c, w]) => `<path d="M${prof[a].x.toFixed(1)} ${prof[a].y.toFixed(1)}L${prof[c].x.toFixed(1)} ${prof[c].y.toFixed(1)}" stroke="${w ? '#ff9ac4' : '#fff'}" stroke-width="4.5"/>`).join('');
    for (const b of $('sets').children) b.setAttribute('aria-pressed', JSON.stringify(SETS[b.dataset.set]) === JSON.stringify(ends)); chart();
  }

  const plate = $('plate'), spot = e => { const r = plate.getBoundingClientRect(); return [clamp((e.clientX - r.left) / r.width * q.w, 4, q.w - 5), clamp((e.clientY - r.top) / r.height * q.h, 4, q.h - 5)]; };
  const move = (k, p) => { const o = ends[1 - k]; if (Math.hypot(p[0] - o[0], p[1] - o[1]) * FT < 200) return; ends[k] = p.map(v => Math.round(v)); draw(); };
  ['A', 'B'].forEach((n, k) => {
    const g = $(n); g.addEventListener('pointerdown', e => { e.preventDefault(); g.setPointerCapture(e.pointerId); g.focus({ preventScroll: true }); }); g.addEventListener('pointermove', e => { if (g.hasPointerCapture(e.pointerId)) move(k, spot(e)); });
    g.addEventListener('keydown', e => { const d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (d) { e.preventDefault(); move(k, [clamp(ends[k][0] + d[0], 4, q.w - 5), clamp(ends[k][1] + d[1], 4, q.h - 5)]); } });
  });
  $('sets').addEventListener('click', e => { const s = e.target.dataset.set; if (s) { ends = SETS[s].map(p => [...p]); draw(); } });
  $('flow').max = q.q.length - 1; $('flow').addEventListener('input', draw);

  const svg = $('chart'), tip = svg.parentNode.querySelector('.tip'); function hide() { tip.hidden = true; $('pin').setAttribute('visibility', 'hidden'); svg.querySelector('.hair')?.setAttribute('visibility', 'hidden'); }
  function show(i) {
    cur = clamp(i, 0, prof.length - 1); const p = prof[cur], x = f.X(p.s), g = svg.querySelector('.hair'), e = document.createElement('b'), box = svg.parentNode; g.setAttribute('transform', `translate(${x} 0)`); g.setAttribute('visibility', 'visible'); $('pin').setAttribute('transform', `translate(${p.x} ${p.y})`); $('pin').setAttribute('visibility', 'visible');
    e.textContent = p.w === null ? 'Dry' : `${(p.w - p.z).toFixed(1)} ft of water`; tip.replaceChildren(e, document.createElement('br'), `${fmt(p.s)} ft from A. Ground at ${p.z.toFixed(1)} ft.`); tip.hidden = false; tip.style.left = Math.max(0, x + 14 + tip.offsetWidth > box.clientWidth ? x - 14 - tip.offsetWidth : x + 14) + 'px'; tip.style.top = '30px';
  }
  svg.addEventListener('pointermove', e => show(Math.round((e.clientX - svg.getBoundingClientRect().left - f.l) / (f.W - f.l - f.r) * (prof.length - 1)))); svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(cur); });
  svg.addEventListener('keydown', e => { const d = { ArrowRight: 5, ArrowLeft: -5 }[e.key]; if (d) { e.preventDefault(); show(cur + d); } });

  $('csv').addEventListener('click', () => {
    const o = q.q[+$('flow').value], rows = prof.map(p => [p.s.toFixed(1), (EAST + (p.x + .5) * FT).toFixed(1), (NORTH - (p.y + .5) * FT).toFixed(1), p.z.toFixed(1), p.w === null ? '' : p.w.toFixed(1), p.w === null ? '0.0' : (p.w - p.z).toFixed(1)].join(',')), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([`distance_ft,easting_ft,northing_ft,ground_ft,water_ft,depth_ft\r\n${rows.join('\r\n')}\r\n`], { type: 'text/csv' })); a.download = `white-rock-creek-profile-${o.q}-cfs.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  let was = 0; new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe(svg.parentNode); $('csv').disabled = false; draw();
})();
