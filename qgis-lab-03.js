// QGIS Lab 03: new homes on open land, and the peak flow they add at the culvert.
// Shapes and acreages for each greenbelt width come from QGIS (qgis-lab-03.json).
(async () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const TC = 31.786, ACRE = 43560;                         // minutes, from Lab 02
  const STORMS = [2, 5, 10, 25, 50, 100], CF = [1, 1, 1, 1.1, 1.2, 1.25];
  // NOAA Atlas 14 intensity at DFW Airport, inches per hour: one row per duration, one column per storm.
  const MIN = [5, 10, 15, 30, 60, 120, 180, 360];
  const RAIN = [[5.84, 7.20, 8.30, 9.82, 10.9, 12.1], [4.69, 5.77, 6.67, 7.88, 8.81, 9.72], [3.88, 4.77, 5.50, 6.49, 7.24, 7.98], [2.69, 3.30, 3.80, 4.47, 4.98, 5.48],
    [1.75, 2.15, 2.48, 2.93, 3.27, 3.62], [1.08, 1.34, 1.56, 1.87, 2.10, 2.34], [0.802, 1.00, 1.17, 1.41, 1.60, 1.80], [0.478, 0.602, 0.709, 0.861, 0.981, 1.11]];
  const TINT = { 'Neighborhood business': '#e0644f', 'Single-family residential': '#f2c14e', 'Parks and greenbelt': '#4fae5b', 'Lawn, heavy soil, average slope': '#b7d77a' };
  let data, base;
  try {
    [data, base] = await Promise.all(['qgis-lab-03.json', 'qgis-lab.json'].map(async f => { const r = await fetch(f); if (!r.ok) throw 0; return r.json(); }));
  } catch (e) { $('n-msg').textContent = 'The interactive map did not load. Refresh to try again; the table and the finished map show the results.'; return; }

  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const rain = (t, k) => {
    const i = MIN.findIndex((m, j) => t <= MIN[j + 1]), f = Math.log(t / MIN[i]) / Math.log(MIN[i + 1] / MIN[i]);
    return RAIN[i][k] * Math.pow(RAIN[i + 1][k] / RAIN[i][k], f);
  };
  function solve(ca, tc) {
    return STORMS.map((year, k) => {
      const before = CF[k] * data.ca * rain(TC, k), after = CF[k] * ca * rain(tc, k); let store = 0;
      for (let t = tc; t <= 360; t++) store = Math.max(store, 60 * (CF[k] * ca * rain(t, k) * t - before * (t + tc) / 2) / ACRE);
      return { year, before, after, store };
    });
  }

  // The map: Lab 01 layers underneath, new homes on top.
  const path = (p, z = '') => p.map(l => 'M' + l.map(q => q.join(' ')).join('L') + z).join(''), c = base.culvert;
  $('n-map').insertAdjacentHTML('beforeend',
    base.cover.map(q => `<path d="${path(q.p, 'Z')}" fill="${TINT[q.n]}" fill-opacity=".82" stroke="#fff" stroke-width="3"/>`).join('') +
    '<path id="n-homes" fill="#ff8a1f" fill-opacity=".88" fill-rule="evenodd" stroke="#fff" stroke-width="5"/>' +
    `<path d="${path(base.basin, 'Z')}" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/>` +
    base.creeks.map(q => `<path d="${path(q.p)}" fill="none" stroke="#4fd6ff" stroke-width="${(8 + Math.sqrt(q.a) * 2).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') +
    `<path d="M0 2050H3000" stroke="#d9e4ea" stroke-width="34"/><path d="M0 2050H3000" stroke="#33444f" stroke-width="24"/><circle cx="${c[0]}" cy="${c[1]}" r="30" fill="#fff" stroke="#05202f" stroke-width="13"/><text x="${c[0] + 60}" y="${c[1] + 100}">Culvert</text>`);

  let now, spots = [];
  function chart() {
    const svg = $('n-chart'), W = svg.parentNode.clientWidth, H = 270, l = 38, r = 4, t = 22, b = 44;
    const top = Math.max(250, Math.ceil(Math.max(...now.map(q => q.after)) / 50) * 50), Y = v => t + (1 - v / top) * (H - t - b);
    const slot = (W - l - r) / now.length, bw = Math.min(24, (slot - 12) / 2);
    const col = (x, v, color) => { const y = Y(v); return `<path d="M${x} ${Y(0)}V${y + 4}q0-4 4-4h${bw - 8}q4 0 4 4V${Y(0)}z" fill="${color}"/>`; };
    let h = '';
    for (let v = 0; v <= top; v += 50) h += `<path class="grid" d="M${l} ${Y(v)}H${W - r}"/><text class="ax" x="${l - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
    spots = now.map((q, i) => {
      const m = l + slot * (i + .5);
      h += col(m - bw - 1, q.before, '#3987e5') + col(m + 1, q.after, '#c98500') + `<text class="ax" x="${m}" y="${H - b + 18}" text-anchor="middle">${q.year}</text>`;
      if (i === now.length - 1) h += `<text class="val" x="${Math.min(m + 1 + bw / 2, W - 16)}" y="${Y(q.after) - 7}" text-anchor="middle">${fmt(q.after)}</text>`;
      return { m, y: Y(q.after) };
    });
    h += `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">Storm size, in years between storms on average</text>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); svg.innerHTML = h;
  }

  function draw() {
    const w = data.widths[+$('n-width').value], faster = +$('n-fast').value, tc = TC - faster, acres = w.park + w.lawn;
    now = solve(w.ca, tc); const big = now[5], ten = now[2], pct = Math.round((ten.after / ten.before - 1) * 100);
    const label = w.w ? `${w.w} ft each side` : 'None kept';
    $('n-width-out').textContent = label; $('n-width').setAttribute('aria-valuetext', label);
    $('n-fast-out').textContent = `${faster} min`;
    $('n-homes').setAttribute('d', path(w.p, 'Z'));
    $('n-acres').textContent = fmt(acres, 1) + ' ac'; $('n-c').textContent = (w.ca / data.area).toFixed(2);
    $('n-pct').textContent = '+' + pct + '%'; $('n-pct-of').textContent = `${fmt(ten.before)} to ${fmt(ten.after)} cfs, 10-year storm`;
    $('n-store').textContent = fmt(big.store, 1) + ' ac-ft';
    $('n-rows').querySelectorAll('tr').forEach((tr, i) => {
      const q = now[i], d = tr.querySelectorAll('td');
      [fmt(q.before), fmt(q.after), '+' + fmt(q.after - q.before), fmt(q.store, 2)].forEach((v, k) => { d[k].textContent = v; });
    });
    chart();
  }

  const svg = $('n-chart'), tip = $('n-tip'), box = svg.parentNode, hide = () => { tip.hidden = true; }; let at = 0;
  function show(i) {
    at = Math.max(0, Math.min(5, i)); const q = now[at], s = spots[at], b = document.createElement('b'); b.textContent = `+${fmt(q.after - q.before)} cfs`;
    tip.replaceChildren(b, ` in the ${q.year}-year storm: ${fmt(q.before)} before, ${fmt(q.after)} after`); tip.hidden = false;
    tip.style.left = Math.max(0, Math.min(s.m - tip.offsetWidth / 2, box.clientWidth - tip.offsetWidth)) + 'px'; tip.style.top = Math.max(0, s.y - tip.offsetHeight - 12) + 'px';
  }
  svg.addEventListener('pointermove', e => { const x = e.clientX - svg.getBoundingClientRect().left; show(spots.reduce((a, s, i) => Math.abs(s.m - x) < Math.abs(spots[a].m - x) ? i : a, 0)); });
  svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide);
  svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(at); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); show(at + k); } });

  $('n-form').addEventListener('input', () => { hide(); draw(); });
  let wide = 0; new ResizeObserver(() => { const w = box.clientWidth; if (w !== wide) { wide = w; hide(); chart(); } }).observe(box);
  draw();
})();
