// QGIS Lab 14: homes, terminals, drops and cable for one neighborhood, at nine settings and two cable layouts.
// Every layout was worked out in QGIS ahead of time (qgis-lab-14.json). This page only draws them and adds up the cable.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id); let d;
  try { const r = await fetch('qgis-lab-14.json'); if (!r.ok) throw 0; d = await r.json(); } catch (e) { $('osp14-msg').textContent = 'The interactive map did not load. Refresh to try again; the finished sheet shows the results.'; return; }
  const fmt = v => Math.round(v).toLocaleString('en-US'), line = (p, z = '') => 'M' + p.map(q => q.join(' ')).join('L') + z;
  const CLASS = [[24, '#8fd0ff', 9], [96, '#4f9ff0', 17], [288, '#ffd257', 27], [9999, '#ff7ab0', 40]], SIZE = [12, 24, 48, 72, 96, 144, 288, 432, 576, 864], cable = n => SIZE.find(s => s >= n);
  $('osp14-map').insertAdjacentHTML('beforeend', `<path d="${d.streets.map(s => line(s[0])).join('')}" fill="none" stroke="#33566b" stroke-width="44" stroke-linejoin="round" stroke-linecap="round"/><path d="${d.other.map(p => line(p, 'Z')).join('')}" fill="#6d8593"/><path d="${d.homes.map(p => line(p, 'Z')).join('')}" fill="#e2b06a"/><g id="osp14-net" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><path d="M${d.hub[0]} ${d.hub[1] - 95}l25 68 72 3-57 45 20 70-60-41-60 41 20-70-57-45 72-3Z" fill="#fff" stroke="#05202f" stroke-width="12"/><text x="${d.hub[0] - 105}" y="${d.hub[1] + 12}" text-anchor="end">Hub</text>`);
  let least = false;
  function draw() {
    const size = d.sizes[+$('osp14-size').value], drop = d.drops[+$('osp14-drop').value], s = d.sets.find(q => q.size === size && q.drop === drop), n = least ? s.least : s, group = CLASS.map(() => '');
    n.c.forEach(([p, f]) => { group[CLASS.findIndex(k => cable(f) <= k[0])] += line(p); });
    $('osp14-net').innerHTML = `<path d="${s.h.map((k, i) => line([s.t[k], s.e[i]])).join('')}" stroke="#ffb3a1" stroke-width="5"/>` + CLASS.map((k, i) => `<path d="${group[i]}" stroke="${k[1]}" stroke-width="${k[2]}"/>`).join('') + `<path d="${s.t.map(p => `M${p[0]} ${p[1]}h0`).join('')}" stroke="#05202f" stroke-width="42"/><path d="${s.t.map(p => `M${p[0]} ${p[1]}h0`).join('')}" stroke="#fff" stroke-width="26"/>`;
    $('osp14-size-out').textContent = `up to ${size}`; $('osp14-drop-out').textContent = `${drop} ft`; $('osp14-size').setAttribute('aria-valuetext', `up to ${size} homes`); $('osp14-drop').setAttribute('aria-valuetext', `${drop} feet`);
    $('osp14-t').textContent = fmt(s.t.length); $('osp14-t-of').textContent = `${(d.homes.length / s.t.length).toFixed(1)} homes each on average`;
    $('osp14-d').textContent = fmt(s.drops) + ' ft'; $('osp14-d-of').textContent = s.over ? `${s.over} homes sit past the limit` : `longest is ${fmt(s.long)} ft`;
    $('osp14-r').textContent = fmt(n.route) + ' ft'; $('osp14-f').textContent = fmt(n.far) + ' ft';
    $('osp14-way').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.way === 'least') === least));
    const a = s.least; $('osp14-msg').textContent = `Balanced takes ${fmt(s.route - a.route)} ft more trench than the least trench layout, and cuts the longest cable run from ${fmt(a.far)} to ${fmt(s.far)} ft.`;
    const top = Math.max(...Object.values(s.cable), ...Object.values(a.cable));
    $('osp14-bars').innerHTML = SIZE.map(k => { const v = n.cable[k] || 0; return `<li><span>${k} fibers</span><i style="width:${(v / top * 100).toFixed(1)}%;background:${CLASS.find(c => k <= c[0])[1]}"></i><b>${v ? fmt(v) + ' ft' : 'none'}</b></li>`; }).join('');
  }
  $('osp14-rows').innerHTML = d.sets.map(s => `<tr><th scope="row">${s.size}</th><td class="num">${s.drop}</td><td class="num">${fmt(s.t.length)}</td><td class="num">${fmt(s.drops)}</td><td class="num">${fmt(s.route)}</td><td class="num">${fmt(s.far)}</td></tr>`).join('');
  $('osp14-form').addEventListener('input', draw); $('osp14-way').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { least = b.dataset.way === 'least'; draw(); } }); draw();
})();
