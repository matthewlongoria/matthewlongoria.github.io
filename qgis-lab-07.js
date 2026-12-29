// QGIS Lab 07: walk up White Rock Creek and see how much land drains to each spot.
// Outlines, creeks and land cover come from QGIS (qgis-lab-07.json). Flood peaks are the USGS record for gauge 08057200.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), BLUE = '#3987e5', PINK = '#d55181', AMBER = '#c98500';
  let q;
  try { const r = await fetch('qgis-lab-07.json'); if (!r.ok) throw 0; q = await r.json(); }
  catch (e) { $('r-msg').textContent = 'The interactive map did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }), S = q.stops, last = S.length - 1;
  const path = (p, z = '') => p.map(l => 'M' + l.map(v => v.join(' ')).join('L') + z).join('');

  const map = $('r-map'); map.setAttribute('viewBox', `0 0 ${q.w} ${q.h}`);
  map.insertAdjacentHTML('beforeend', `<image href="qgis-lab-07-ground.jpg" width="${q.w}" height="${q.h}" preserveAspectRatio="none"/><path d="${path(S[0].p, 'Z')}" fill="#051a2d" fill-opacity=".25" stroke="#fff" stroke-width="9" stroke-dasharray="30 22"/>` +
    `<path id="r-basin" fill="#9be9ff" fill-opacity=".32" stroke="#fff" stroke-width="16" stroke-linejoin="round"/><g fill="none" stroke="#4fd6ff" stroke-linecap="round" stroke-linejoin="round">${q.creeks.map(c => `<path d="${path(c.p)}" stroke-width="${(9 + Math.sqrt(c.a) * 2.4).toFixed(1)}"/>`).join('')}</g>` +
    `<path id="r-usgs" d="${path(q.usgs)}" fill="none" stroke="#ff8ad1" stroke-width="12" stroke-dasharray="34 24" visibility="hidden"/><circle cx="${S[0].at[0]}" cy="${S[0].at[1]}" r="26" fill="#05202f" stroke="#fff" stroke-width="10"/><text x="${S[0].at[0] + 60}" y="${S[0].at[1] + 90}">Gauge</text><circle id="r-dot" r="44" fill="#ffd257" stroke="#05202f" stroke-width="14"/>`);

  const views = {};
  function frame(id, x0, x1, y1, l, H) {
    const svg = $(id), W = svg.parentNode.clientWidth, r = 12, t = 18, b = 44; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
    return views[id] = { svg, W, H, l, r, t, b, x0, x1, X: x => l + (x - x0) / (x1 - x0) * (W - l - r), Y: y => t + (y1 - y) / y1 * (H - t - b) };
  }
  const grid = (f, ys) => ys.map(y => `<path class="grid" d="M${f.l} ${f.Y(y)}H${f.W - f.r}"/><text class="ax" x="${f.l - 8}" y="${f.Y(y) + 4}" text-anchor="end">${fmt(y)}</text>`).join(''), hair = f => `<g class="hair" visibility="hidden"><path class="cross" d="M0 ${f.t}V${f.H - f.b}"/></g>`;

  const P = q.peaks, a = P[0][0], b = P[P.length - 1][0], top = P.reduce((m, p) => p[2] > m[2] ? p : m), at = new Map(P.map(p => [p[0], p]));
  const day = s => new Date(s + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  function floods() {
    const f = frame('r-peaks', a - .5, b + .5, 70000, 56, 280), w = f.X(a + 1) - f.X(a), gap = w > 7 ? 2 : 1, off = q.facts.missing;
    f.svg.innerHTML = grid(f, [0, 20000, 40000, 60000]) + P.map(([y, , v]) => { const x = f.X(y) - (w - gap) / 2, h = f.Y(0) - f.Y(v), r = Math.min(4, (w - gap) / 2, h); return `<path d="M${x.toFixed(1)} ${f.Y(0)}v${(r - h).toFixed(1)}q0 ${-r} ${r} ${-r}h${(w - gap - 2 * r).toFixed(1)}q${r} 0 ${r} ${r}v${(h - r).toFixed(1)}z" fill="${y === top[0] ? PINK : BLUE}"/>`; }).join('') +
      [1970, 1980, 1990, 2000, 2010, 2020].map(y => `<text class="ax" x="${f.X(y)}" y="${f.H - f.b + 18}" text-anchor="middle">${y}</text>`).join('') + `<text class="ax" x="${(f.l + f.W - f.r) / 2}" y="${f.H - 6}" text-anchor="middle">Water year, October to September</text>` +
      `<text class="val" x="${f.X(top[0]) - w}" y="${f.Y(top[2]) + 5}" text-anchor="end">${fmt(top[2])} in 2018</text>` + hair(f);
    f.svg.setAttribute('aria-label', `Highest flow each year at the gauge, ${a} to ${b}, with no data for ${off[0]} to ${off[off.length - 1]}. The largest is ${fmt(top[2])} cubic feet per second on ${day(top[1])}. Use the left and right arrow keys to read values.`);
  }
  function growth() {
    const f = frame('r-grow', -.4, S[last].mi + .4, 70, 34, 280), k = +$('r-mile').value;
    f.svg.innerHTML = grid(f, [0, 20, 40, 60]) + [0, 5, 10, 15, 20].map(m => `<text class="ax" x="${f.X(m)}" y="${f.H - f.b + 18}" text-anchor="middle">${m}</text>`).join('') + `<text class="ax" x="${(f.l + f.W - f.r) / 2}" y="${f.H - 6}" text-anchor="middle">Miles up the creek</text>` +
      `<path d="M${S.map(s => f.X(s.mi).toFixed(1) + ' ' + f.Y(s.a).toFixed(1)).join('L')}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${f.X(S[k].mi)}" cy="${f.Y(S[k].a)}" r="7" fill="#ffd257" stroke="#0a2743" stroke-width="2"/>` + hair(f);
    f.svg.setAttribute('aria-label', `Drainage area by distance up the creek, from ${fmt(S[0].a, 1)} square miles at the gauge to ${fmt(S[last].a, 1)} at mile ${fmt(S[last].mi)}. Use the left and right arrow keys to read values.`);
  }
  function draw() {
    const k = +$('r-mile').value, s = S[k], c = s.c, open = Math.max(0, 100 - Math.round(c[0]) - Math.round(c[1])), where = k ? `${fmt(s.mi)} mile${Math.round(s.mi) === 1 ? '' : 's'} up` : 'at the gauge';
    $('r-mile-out').textContent = where; $('r-mile').setAttribute('aria-valuetext', where); $('r-basin').setAttribute('d', path(s.p, 'Z')); $('r-dot').setAttribute('cx', s.at[0]); $('r-dot').setAttribute('cy', s.at[1]);
    $('r-area').textContent = fmt(s.a, 1) + ' sq mi'; $('r-part').textContent = k ? fmt(s.a / S[0].a * 100) + '% of the area at the gauge' : `USGS says ${q.facts.usgs}`; $('r-elev').textContent = fmt(s.z) + ' ft'; $('r-rise').textContent = k ? `${fmt(s.z - S[0].z)} ft above the gauge` : 'above sea level';
    [['r-dense', Math.round(c[1])], ['r-light', Math.round(c[0])], ['r-open', open]].forEach(([id, v]) => { $(id).textContent = v + '%'; $(id + '-bar').style.width = v + '%'; });
    $('r-msg').textContent = k < last && k && S[k - 1].a - s.a > 5 ? `Between here and a mile downstream, side creeks add ${fmt(S[k - 1].a - s.a, 1)} square miles.` : k === last ? `This is near the top of the creek. Only ${fmt(s.a, 1)} square miles drain to it.` : 'The shaded land is everything that drains to the yellow dot.';
    growth();
  }

  const tips = {
    'r-peaks': { n: b - a, i: top[0] - a, x: i => a + i, t: i => { const p = at.get(a + i); return p ? [fmt(p[2]) + ' cfs', day(p[1])] : [String(a + i), 'No data']; } },
    'r-grow': { n: last, i: 0, x: i => S[i].mi, t: i => [fmt(S[i].a, 1) + ' sq mi', i ? `${fmt(S[i].mi)} miles up` : 'At the gauge'] }
  };
  for (const [id, m] of Object.entries(tips)) {
    const svg = $(id), box = svg.parentNode, tip = box.querySelector('.tip');
    m.hide = () => { tip.hidden = true; svg.querySelector('.hair')?.setAttribute('visibility', 'hidden'); };
    const show = i => {
      m.i = Math.max(0, Math.min(m.n, Math.round(i))); const f = views[id], x = f.X(m.x(m.i)), g = svg.querySelector('.hair'), [h, d] = m.t(m.i), e = document.createElement('b'); e.textContent = h; tip.replaceChildren(e, document.createElement('br'), d); tip.hidden = false;
      g.setAttribute('visibility', 'visible'); g.setAttribute('transform', `translate(${x} 0)`); tip.style.left = Math.max(0, x + 12 + tip.offsetWidth > box.clientWidth ? x - 12 - tip.offsetWidth : x + 12) + 'px'; tip.style.top = '30px';
    };
    svg.addEventListener('pointermove', e => { const f = views[id], x = f.x0 + (e.clientX - svg.getBoundingClientRect().left - f.l) / (f.W - f.l - f.r) * (f.x1 - f.x0); show(id === 'r-peaks' ? x - a : x); });
    svg.addEventListener('pointerleave', m.hide); svg.addEventListener('blur', m.hide); svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(m.i); });
    svg.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(m.i + d); } });
  }

  $('r-mile').max = last; $('r-mile').addEventListener('input', () => { tips['r-grow'].hide(); draw(); });
  $('r-line').addEventListener('change', e => $('r-usgs').setAttribute('visibility', e.target.checked ? 'visible' : 'hidden'));
  map.addEventListener('click', e => {                          // pick the stop nearest the click
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(map.getScreenCTM().inverse()); let best = 0; S.forEach((s, i) => { if (Math.hypot(s.at[0] - p.x, s.at[1] - p.y) < Math.hypot(S[best].at[0] - p.x, S[best].at[1] - p.y)) best = i; });
    $('r-mile').value = best; draw();
  });
  $('r-rows').innerHTML = [...P].reverse().map(([y, d, v]) => `<tr><th scope="row">${y}</th><td>${day(d)}</td><td class="num">${fmt(v)}</td></tr>`).join('');
  let was = 0; new ResizeObserver(() => { const w = $('r-peaks').parentNode.clientWidth; if (w && w !== was) { was = w; tips['r-peaks'].hide(); floods(); draw(); } }).observe($('r-peaks').parentNode);
  floods(); draw();
})();
