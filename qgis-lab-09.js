// QGIS Lab 09: pick a creek and compare its flood with creeks the same size.
// Drainage areas, flood sizes and the two lines were worked out ahead of time (qgis-lab-09.json).
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), AMBER = '#c98500', BLUE = '#3987e5', GOLD = '#ffd257';
  let q;
  try { const r = await fetch('qgis-lab-09.json'); if (!r.ok) throw 0; q = await r.json(); }
  catch (e) { $('k-msg').textContent = 'The interactive part did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const G = q.g, sig = v => { const p = 10 ** (Math.floor(Math.log10(v)) - 1); return (Math.round(v / p) * p).toLocaleString('en-US'); }, city = g => g.dev >= 50, hue = g => city(g) ? AMBER : BLUE, mi = a => a < 10 ? a.toFixed(1) : String(Math.round(a));
  const model = (a, d) => { const b = q.fit[storm].b; return 10 ** (b[0] + b[1] * Math.log10(a) + b[2] * d); };
  let storm = 'q10', sel = G.findIndex(g => g.id === '08057200');

  const map = $('k-map'), path = p => p.map(r => 'M' + r.map(v => v.join(' ')).join('L') + 'Z').join('');
  map.setAttribute('viewBox', `0 0 ${q.w} ${q.h}`);
  const big = G.map((g, i) => i).sort((a, b) => G[b].a - G[a].a);     // small areas go on top so they can be picked
  map.insertAdjacentHTML('beforeend', `<image href="qgis-lab-09-ground.jpg" width="${q.w}" height="${q.h}" preserveAspectRatio="none"/>` + big.map(i => `<path class="k-area" data-i="${i}" d="${path(G[i].p)}" fill="${hue(G[i])}" fill-opacity=".42" stroke="#eaf6fd" stroke-width="2.5" stroke-linejoin="round"/>`).join('') +
    `<path id="k-pick" fill="${GOLD}" fill-opacity=".3" stroke="${GOLD}" stroke-width="7" stroke-linejoin="round" pointer-events="none"/>` + G.map(g => `<circle cx="${g.at[0]}" cy="${g.at[1]}" r="8" fill="#fff" stroke="#05202f" stroke-width="3" pointer-events="none"/>`).join('') + q.towns.map(t => `<text x="${t[1]}" y="${t[2]}" text-anchor="middle" pointer-events="none">${t[0]}</text>`).join(''));
  map.addEventListener('click', e => { const i = e.target.dataset?.i; if (i !== undefined) pick(+i); });

  $('k-creek').innerHTML = G.map((g, i) => [g.nm, i]).sort((a, b) => a[0].localeCompare(b[0])).map(([n, i]) => `<option value="${i}">${n}</option>`).join('');
  $('k-creek').addEventListener('change', e => pick(+e.target.value));
  const buttons = [...$('k-storm').querySelectorAll('button')]; buttons.forEach(b => b.addEventListener('click', () => { storm = b.dataset.q; draw(); }));

  let view, dots;
  function chart() {
    const svg = $('k-chart'), W = svg.parentNode.clientWidth, H = 380, l = 56, r = 14, t = 12, b = 48, X = a => l + Math.log10(a) / 2.4 * (W - l - r), y0 = 2.6, y1 = 4.75, Y = v => H - b - (Math.log10(v) - y0) / (y1 - y0) * (H - t - b); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); view = { W, H };
    dots = G.map((g, i) => ({ i, x: X(g.a), y: Y(g[storm]) }));
    const line = (d, c) => `<path d="M${X(1.2)} ${Y(model(1.2, d))}L${X(200)} ${Y(model(200, d))}" stroke="${c}" stroke-width="2.5"/>`, s = dots[sel];
    svg.innerHTML = [1000, 3000, 10000, 30000].map(v => `<path class="grid" d="M${l} ${Y(v)}H${W - r}"/><text class="ax" x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${v.toLocaleString('en-US')}</text>`).join('') + [1, 3, 10, 30, 100, 200].map(a => `<path class="grid" d="M${X(a)} ${t}V${H - b}"/><text class="ax" x="${X(a)}" y="${H - b + 18}" text-anchor="middle">${a}</text>`).join('') + `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">Drainage area, square miles</text>` +
      line(1, AMBER) + line(0, BLUE) + dots.map(d => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="6" fill="${hue(G[d.i])}" stroke="${G[d.i].reg >= .5 ? '#fff' : '#0a2743'}" stroke-width="${G[d.i].reg >= .5 ? 2.2 : 1.5}"/>`).join('') + `<circle cx="${s.x}" cy="${s.y}" r="11" fill="none" stroke="${GOLD}" stroke-width="3"/><circle class="ring" r="9" fill="none" stroke="#fff" stroke-width="2" visibility="hidden"/>`;
    svg.setAttribute('aria-label', `Flood size against drainage area for 28 gauges. ${G[sel].nm} is highlighted. City creeks sit well above country creeks of the same size. Use the left and right arrow keys to change creek.`);
  }
  function draw() {
    const g = G[sel], f = q.fit[storm], typ = model(g.a, g.dev / 100), x = g[storm] / typ, n = storm === 'q10' ? '10-year' : '2-year', T = $('k-times');
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.q === storm)); $('k-creek').value = sel; $('k-pick').setAttribute('d', path(g.p));
    $('k-size').textContent = mi(g.a) + ' sq mi'; $('k-traced').textContent = `traced here as ${mi(g.mine)}`; $('k-dev').textContent = g.dev + '%'; $('k-year').textContent = `on the ${g.lc} map`;
    $('k-flow-t').textContent = n + ' flood'; $('k-flow').textContent = sig(g[storm]) + ' cfs'; $('k-span').textContent = `${g.n} peaks, ${g.y0} to ${g.y1}`; $('k-ratio').textContent = x.toFixed(1) + ' times'; $('k-typ').textContent = `typical is ${sig(typ)} cfs`;
    $('k-msg').textContent = (x > 1.35 ? `${g.nm} floods bigger than a typical creek with its size and development.` : x < .74 ? `${g.nm} floods smaller than a typical creek with its size and development.` : `${g.nm} is close to typical for its size and development.`) + (g.reg >= .5 ? ' USGS marks most of its record as regulated upstream, which can change the peaks.' : '');
    T.textContent = `${f.x.toFixed(1)} times`; $('k-lohi').textContent = `likely ${f.lo.toFixed(1)} to ${f.hi.toFixed(1)}`; $('k-free').textContent = `${f.undammed.x.toFixed(1)} times`; $('k-which').textContent = n; $('k-cap').textContent = `${n} flood, cubic feet per second. White rings are creeks regulated upstream.`;
    hide(); chart();
  }
  function pick(i) { sel = i; draw(); }

  const svg = $('k-chart'), box = svg.parentNode, tip = box.querySelector('.tip'), hide = () => { tip.hidden = true; svg.querySelector('.ring')?.setAttribute('visibility', 'hidden'); }, near = e => { const b = svg.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return dots.reduce((m, d) => Math.hypot(d.x - x, d.y - y) < Math.hypot(m.x - x, m.y - y) ? d : m); };
  svg.addEventListener('pointermove', e => { const d = near(e), g = G[d.i], r = svg.querySelector('.ring'), b = document.createElement('b'); r.setAttribute('cx', d.x); r.setAttribute('cy', d.y); r.setAttribute('visibility', 'visible'); b.textContent = g.nm; tip.replaceChildren(b, document.createElement('br'), `${sig(g[storm])} cfs from ${mi(g.a)} sq mi, ${g.dev}% developed`); tip.hidden = false; tip.style.left = Math.max(0, d.x + 14 + tip.offsetWidth > box.clientWidth ? d.x - 14 - tip.offsetWidth : d.x + 14) + 'px'; tip.style.top = Math.max(0, d.y - 70) + 'px'; });
  svg.addEventListener('pointerleave', hide); svg.addEventListener('click', e => pick(near(e).i));
  svg.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((sel + d + G.length) % G.length); } });
  $('k-rows').innerHTML = G.map(g => `<tr><th scope="row">${g.nm}</th><td class="num">${g.a}</td><td class="num">${g.mine.toFixed(1)}</td><td class="num">${g.dev}%</td><td class="num">${sig(g.q2)}</td><td class="num">${sig(g.q10)}</td></tr>`).join('');
  let was = 0; new ResizeObserver(() => { const w = box.clientWidth; if (w && w !== was) { was = w; draw(); } }).observe(box);
  draw();
})();
