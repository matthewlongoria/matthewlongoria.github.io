// QGIS Lab 04: three ways to run fiber across the valley, scored and drawn in plan and profile.
// Every route was found and measured in QGIS (qgis-lab-04.json). This page only rescores and draws them.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const NAMES = ['Straight across', 'Along the road', 'Least trouble'], COLOR = ['#3987e5', '#d55181', '#c98500'];
  const COVER = 4, BORE = 10;                              // assumed depth in feet, normal and under a creek
  const TINT = { 'Neighborhood business': '#e0644f', 'Single-family residential': '#f2c14e', 'Parks and greenbelt': '#4fae5b', 'Lawn, heavy soil, average slope': '#b7d77a' };
  let data, base;
  try {
    [data, base] = await Promise.all(['qgis-lab-04.json', 'qgis-lab.json'].map(async f => { const r = await fetch(f); if (!r.ok) throw 0; return r.json(); }));
  } catch (e) { $('f-msg').textContent = 'The interactive map did not load. Refresh to try again; the table and the finished sheet show the results.'; return; }
  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const path = (p, z = '') => p.map(l => 'M' + l.map(q => q.join(' ')).join('L') + z).join('');

  $('f-map').insertAdjacentHTML('beforeend',
    base.cover.map(q => `<path d="${path(q.p, 'Z')}" fill="${TINT[q.n]}" fill-opacity=".5" stroke="#fff" stroke-width="3"/>`).join('') +
    base.creeks.map(q => `<path d="${path(q.p)}" fill="none" stroke="#4fd6ff" stroke-width="${(8 + Math.sqrt(q.a) * 2).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`).join('') +
    '<path d="M0 2050H3000" stroke="#d9e4ea" stroke-width="34"/><path d="M0 2050H3000" stroke="#33444f" stroke-width="24"/><g id="f-lines" fill="none" stroke-linecap="round" stroke-linejoin="round"></g>' +
    [[data.a, 'West cabinet', 0], [data.b, 'East cabinet', 1]].map(([p, n, e]) => `<rect x="${p[0] - 34}" y="${p[1] - 34}" width="68" height="68" rx="8" fill="#fff" stroke="#05202f" stroke-width="13"/><text x="${p[0] + (e ? 60 : -60)}" y="${p[1] + (e ? 130 : 130)}" text-anchor="${e ? 'end' : 'start'}">${n}</text>`).join(''));

  let shown = 2, three, score, view;
  function solve() {
    const li = +$('f-lots').value, ki = +$('f-creek').value, K = data.crossings[ki], P = data.lots[li];
    three = [0, 1, data.pick[li][ki]].map(i => data.routes[i]); score = three.map(r => r.open + P * r.lot + K * r.x.length);
    const lots = ['Easy, counts 1 times', 'Average, counts 1.5 times', 'Hard, counts 3 times'][li];
    $('f-lots-out').textContent = lots.split(',')[0]; $('f-lots').setAttribute('aria-valuetext', lots);
    $('f-creek-out').textContent = K ? `+${fmt(K)} ft each` : 'No extra'; $('f-creek').setAttribute('aria-valuetext', $('f-creek-out').textContent);
  }
  const at = (r, s) => { const f = s / r.len * (r.z.length - 1), i = Math.min(Math.floor(f), r.z.length - 2); return r.z[i] + (r.z[i + 1] - r.z[i]) * (f - i); };
  const depth = (r, s) => COVER + (BORE - COVER) * Math.max(0, ...r.x.map(x => Math.min(1, Math.max(0, 1.4 - Math.abs(s - x) / 110))));

  function profile() {
    const svg = $('f-prof'), r = three[shown], W = svg.parentNode.clientWidth, H = W < 500 ? 240 : 270, l = 42, rt = 14, t = 26, b = 44;
    const lo = Math.floor((Math.min(...r.z) - BORE) / 10) * 10, hi = Math.ceil((Math.max(...r.z) + 3) / 10) * 10;
    const X = s => l + s / r.len * (W - l - rt), Y = z => t + (hi - z) / (hi - lo) * (H - t - b);
    const run = f => Array.from({ length: r.z.length }, (_, i) => { const s = r.len * i / (r.z.length - 1); return X(s).toFixed(1) + ' ' + Y(f(s)).toFixed(1); }).join('L');
    let h = ''; const ground = run(s => at(r, s)), step = W < 500 ? 1000 : 500;
    for (let z = lo; z <= hi; z += 10) h += `<path class="grid" d="M${l} ${Y(z)}H${W - rt}"/><text class="ax" x="${l - 8}" y="${Y(z) + 4}" text-anchor="end">${z}</text>`;
    for (let s = 0; s <= r.len; s += step) h += `<text class="ax" x="${X(s)}" y="${H - b + 18}" text-anchor="middle">${fmt(s)}</text>`;
    h += `<text class="ax" x="${(l + W - rt) / 2}" y="${H - 6}" text-anchor="middle">Feet from the west cabinet</text>`;
    h += `<path d="M${ground}L${X(r.len)} ${Y(lo)}L${X(0)} ${Y(lo)}Z" fill="#a9c9db" fill-opacity=".1"/><path d="M${ground}" fill="none" stroke="#dcedf8" stroke-width="2" stroke-linejoin="round"/>`;
    h += `<path d="M${run(s => at(r, s) - depth(r, s))}" fill="none" stroke="${COLOR[shown]}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
    r.x.forEach(x => { const y = Y(at(r, x)); h += `<path d="M${X(x)} ${y - 6}V${y - 20}" stroke="#4fd6ff" stroke-width="2"/><text class="lab" x="${X(x)}" y="${y - 26}" text-anchor="middle">Creek</text>`; });
    h += `<g id="f-cross" visibility="hidden"><path class="cross" d="M0 ${t}V${H - b}"/><circle r="5" fill="#dcedf8" stroke="#0a2743" stroke-width="2"/></g>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); svg.innerHTML = h; view = { X, Y, W, l, rt };
  }

  function draw() {
    solve(); const r = three[shown], low = score.indexOf(Math.min(...score));
    const order = [0, 1, 2].filter(i => i !== shown).concat(shown);
    $('f-lines').innerHTML = order.map(i => {
      const d = path([three[i].p]), on = i === shown;
      return `<path d="${d}" stroke="${on ? '#fff' : '#05202f'}" stroke-width="${on ? 46 : 28}" stroke-opacity="${on ? 1 : .7}"/><path d="${d}" stroke="${COLOR[i]}" stroke-width="${on ? 30 : 18}"/>`;
    }).join('');
    $('f-picks').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === shown));
    $('f-len').textContent = fmt(r.len) + ' ft'; $('f-len-of').textContent = shown ? `${fmt(r.len - three[0].len)} ft more than straight` : 'the shortest there is';
    $('f-x').textContent = r.x.length; $('f-x-of').textContent = r.x.length ? 'each one a bore' : 'no bores under creeks'; $('f-lot').textContent = fmt(r.lots) + ' ft'; $('f-score').textContent = fmt(score[shown]);
    $('f-score-of').textContent = shown === low ? 'lowest of the three' : `lowest is ${NAMES[low].toLowerCase()}, ${fmt(score[low])}`;
    $('f-name').textContent = NAMES[shown]; $('f-fiber').style.background = COLOR[shown];
    $('f-rows').querySelectorAll('tr').forEach((tr, i) => {
      const q = three[i], c = tr.querySelectorAll('td');
      [fmt(q.len), q.x.length, fmt(q.lots), fmt(q.grade, 1) + '%', fmt(score[i])].forEach((v, k) => { c[k].textContent = v; });
      tr.classList.toggle('low', i === low);
    });
    $('f-prof').setAttribute('aria-label', `Ground profile of the ${NAMES[shown].toLowerCase()} route, ${fmt(r.len)} ft long with ${r.x.length} creek crossings. Use the left and right arrow keys to read values.`);
    profile();
  }

  const svg = $('f-prof'), box = svg.parentNode, tip = $('f-tip'), hide = () => { tip.hidden = true; const c = $('f-cross'); if (c) c.setAttribute('visibility', 'hidden'); }; let pos = 0;
  function show(s) {
    const r = three[shown]; pos = Math.max(0, Math.min(r.len, s)); const z = at(r, pos), x = view.X(pos), g = $('f-cross'), b = document.createElement('b');
    g.setAttribute('visibility', 'visible'); g.firstChild.setAttribute('transform', `translate(${x} 0)`); g.lastChild.setAttribute('cx', x); g.lastChild.setAttribute('cy', view.Y(z));
    b.textContent = fmt(z, 1) + ' ft'; tip.replaceChildren(b, ` ground, ${fmt(pos)} ft along. Fiber ${fmt(depth(r, pos), 0)} ft down`); tip.hidden = false;
    tip.style.left = Math.max(0, Math.min(x + 12, box.clientWidth - tip.offsetWidth)) + 'px'; tip.style.top = Math.max(0, view.Y(z) - tip.offsetHeight - 30) + 'px';
  }
  svg.addEventListener('pointermove', e => show((e.clientX - svg.getBoundingClientRect().left - view.l) / (view.W - view.l - view.rt) * three[shown].len));
  svg.addEventListener('pointerleave', hide); svg.addEventListener('blur', hide);
  svg.addEventListener('focus', () => { if (svg.matches(':focus-visible')) show(pos); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 50, ArrowLeft: -50 }[e.key]; if (k) { e.preventDefault(); show(pos + k); } });

  $('f-picks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { shown = +b.dataset.i; pos = 0; hide(); draw(); } });
  $('f-form').addEventListener('input', () => { hide(); draw(); });
  let wide = 0; new ResizeObserver(() => { const w = box.clientWidth; if (w !== wide) { wide = w; hide(); profile(); } }).observe(box);
  draw();
})();
