// QGIS Lab 02: travel time along the Lab 01 flow path by the NRCS velocity method.
// The station and elevation of each point come from QGIS (qgis-lab-02.json).
(async () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const KIRPICH = 18.353, CA = 27.48, P2 = 4;              // minutes, C x A from Lab 01, inches
  const BOTTOM = 4, SIDE = 3, CHAN_N = 0.045;              // assumed bank-full channel, feet
  const PIECES = [['Sheet flow', '#c98500'], ['Shallow flow', '#d55181'], ['Channel flow', '#3987e5']];
  let data;
  try { const r = await fetch('qgis-lab-02.json'); if (!r.ok) throw 0; data = await r.json(); }
  catch (e) { $('t-msg').textContent = 'The interactive chart did not load. Refresh to try again; the table below shows the worked numbers.'; return; }
  const P = data.p, END = P[P.length - 1][0], CREEK = data.creek;
  const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const elev = s => {
    for (let i = 1; i < P.length; i++) if (s <= P[i][0]) {
      const a = P[i - 1], b = P[i]; return a[1] + (b[1] - a[1]) * (s - a[0]) / (b[0] - a[0]);
    }
    return P[P.length - 1][1];
  };
  const flow = tc => CA * 80 / Math.pow(tc + 10, 0.8);     // the runoff calculator's example rainfall

  function solve() {
    const sheet = +$('t-len').value, n = +$('t-n').value, depth = +$('t-depth').value;
    const cuts = [0, sheet, CREEK, END];
    return PIECES.map(([name, color], i) => {
      const a = cuts[i], b = cuts[i + 1], L = b - a, drop = elev(a) - elev(b), S = drop / L;
      let v;
      if (i === 0) v = L / (3600 * 0.007 * Math.pow(n * L, 0.8) / (Math.sqrt(P2) * Math.pow(S, 0.4)));
      else if (i === 1) v = 16.1345 * Math.sqrt(S);
      else {
        const area = (BOTTOM + SIDE * depth) * depth, wet = BOTTOM + 2 * depth * Math.hypot(1, SIDE);
        v = 1.49 / CHAN_N * Math.pow(area / wet, 2 / 3) * Math.sqrt(S);
      }
      return { name, color, a, b, L, drop, S, v, t: L / v / 60 };
    });
  }

  let now, prof;
  function profile() {
    const svg = $('t-prof'), W = svg.parentNode.clientWidth, H = W < 500 ? 230 : 280;
    const l = 42, r = 10, t = 14, b = 44, lo = 600, hi = 645;
    const X = s => l + s / END * (W - l - r), Y = z => t + (hi - z) / (hi - lo) * (H - t - b);
    const line = (a, c) => [[a, elev(a)], ...P.filter(p => p[0] > a && p[0] < c), [c, elev(c)]].map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L');
    let h = '';
    for (let z = 600; z <= 640; z += 10) h += `<path class="grid" d="M${l} ${Y(z)}H${W - r}"/><text class="ax" x="${l - 8}" y="${Y(z) + 4}" text-anchor="end">${z}</text>`;
    for (let s = 0; s <= END; s += W < 500 ? 1000 : 500) h += `<text class="ax" x="${X(s)}" y="${H - b + 18}" text-anchor="middle">${fmt(s)}</text>`;
    h += `<text class="ax" x="${(l + W - r) / 2}" y="${H - 6}" text-anchor="middle">Feet along the flow path</text>`;
    now.forEach((q, i) => {
      const d = line(q.a, q.b);
      h += `<path d="M${d}L${X(q.b)} ${Y(lo)}L${X(q.a)} ${Y(lo)}Z" fill="${q.color}" fill-opacity=".12"/><path d="M${d}" fill="none" stroke="${q.color}" stroke-width="${i ? 2.5 : 5}" stroke-linejoin="round" stroke-linecap="round"/>`;
      const m = i ? (q.a + q.b) / 2 : 0;
      h += `<text class="lab" x="${X(m) + (i ? 12 : 16)}" y="${Y(elev(m)) - (i ? 10 : -1)}">${q.name.replace(' flow', '')}</text>`;
    });
    h += `<g id="t-cross" visibility="hidden"><path class="cross" d="M0 ${t}V${H - b}"/><circle r="5" stroke="#0a2743" stroke-width="2"/></g>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H); svg.innerHTML = h;
    prof = { X, Y, W, l, r };
  }

  function bars() {
    const svg = $('t-bars'), W = svg.parentNode.clientWidth, total = now.reduce((a, q) => a + q.t, 0);
    const top = Math.max(35, Math.ceil(total / 5) * 5), X = m => m / top * (W - 74);
    const bar = (x0, x1, y, c, end) => end
      ? `<path d="M${x0} ${y}H${x1 - 4}q4 0 4 4v14q0 4-4 4H${x0}z" fill="${c}"/>`
      : `<rect x="${x0}" y="${y}" width="${Math.max(0, x1 - x0)}" height="22" fill="${c}"/>`;
    let h = `<text class="lab" x="0" y="14">Kirpich, one run</text>${bar(0, X(KIRPICH), 22, '#8fa9ba', true)}<text class="val" x="${X(KIRPICH) + 8}" y="38">${fmt(KIRPICH, 1)} min</text>`;
    h += '<text class="lab" x="0" y="76">NRCS, three pieces</text>'; let x = 0;
    now.forEach((q, i) => { h += bar(X(x) + (i ? 1 : 0), X(x + q.t) - (i < 2 ? 1 : 0), 84, q.color, i === 2).replace('/>', ` data-i="${i}"/>`); x += q.t; });
    h += `<text class="val" x="${X(total) + 8}" y="100">${fmt(total, 1)} min</text>`;
    svg.setAttribute('viewBox', `0 0 ${W} 112`); svg.setAttribute('height', 112); svg.innerHTML = h;
    svg.setAttribute('aria-label', `Kirpich ${fmt(KIRPICH, 1)} minutes. NRCS ${fmt(total, 1)} minutes: ` + now.map(q => `${q.name} ${fmt(q.t, 1)}`).join(', ') + '.');
    return total;
  }

  function draw() {
    now = solve(); $('t-len-out').textContent = $('t-len').value + ' ft'; $('t-depth-out').textContent = fmt(+$('t-depth').value, 1) + ' ft';
    profile(); const tc = bars(), q0 = flow(KIRPICH), q1 = flow(tc), pct = Math.round((q1 / q0 - 1) * 100);
    $('t-rows').querySelectorAll('tr').forEach((tr, i) => {
      const q = now[i], c = tr.querySelectorAll('td');
      [fmt(q.L), fmt(q.drop, 1), fmt(q.S, 4), fmt(q.v, 2), fmt(q.t, 1)].forEach((v, k) => { c[k].textContent = v; });
    });
    $('t-total').textContent = fmt(tc, 1); $('t-tc').textContent = fmt(tc, 1) + ' min';
    $('t-share').textContent = Math.round(now[0].t / tc * 100) + '%'; $('t-share-of').textContent = `in the first ${$('t-len').value} ft`;
    $('t-q').textContent = fmt(q1) + ' cfs'; $('t-q-of').textContent = `Kirpich gives ${fmt(q0)} cfs`;
    $('t-diff').textContent = (pct > 0 ? '+' : pct < 0 ? '−' : '') + Math.abs(pct) + '%';
  }

  // One readout for both charts.
  const tip = $('t-tip'), hide = () => { tip.hidden = true; const c = $('t-cross'); if (c) c.setAttribute('visibility', 'hidden'); };
  function show(box, x, y, strong, rest) {
    tip.replaceChildren(); const b = document.createElement('b'); b.textContent = strong; tip.append(b, rest); box.append(tip); tip.hidden = false;
    tip.style.left = Math.max(0, Math.min(x + 12, box.clientWidth - tip.offsetWidth)) + 'px'; tip.style.top = Math.max(0, y - tip.offsetHeight - 10) + 'px';
  }
  let at = 0;
  function cross(s) {
    at = Math.max(0, Math.min(END, s)); const z = elev(at), q = now.find(k => at <= k.b) || now[2], g = $('t-cross'), x = prof.X(at);
    g.setAttribute('visibility', 'visible'); g.firstChild.setAttribute('transform', `translate(${x} 0)`);
    g.lastChild.setAttribute('cx', x); g.lastChild.setAttribute('cy', prof.Y(z)); g.lastChild.setAttribute('fill', q.color);
    show($('t-prof').parentNode, x, prof.Y(z), `${fmt(z, 1)} ft`, ` ground, ${fmt(at)} ft along. ${q.name}, ${fmt(q.v, 2)} ft/s`);
  }
  const ps = $('t-prof');
  ps.addEventListener('pointermove', e => cross((e.clientX - ps.getBoundingClientRect().left - prof.l) / (prof.W - prof.l - prof.r) * END));
  ps.addEventListener('pointerleave', hide); ps.addEventListener('blur', hide); ps.addEventListener('focus', () => { if (ps.matches(':focus-visible')) cross(at); });
  ps.addEventListener('keydown', e => { const k = { ArrowRight: 50, ArrowLeft: -50 }[e.key]; if (k) { e.preventDefault(); cross(at + k); } });
  const bs = $('t-bars');
  bs.addEventListener('pointermove', e => {
    const i = e.target.dataset.i; if (i === undefined) return hide(); const q = now[i], r = bs.getBoundingClientRect();
    show(bs.parentNode, e.clientX - r.left, 84, `${fmt(q.t, 1)} min`, ` ${q.name}, ${fmt(q.L)} ft`);
  });
  bs.addEventListener('pointerleave', hide);

  $('t-form').addEventListener('input', () => { hide(); draw(); });
  let wide = 0; new ResizeObserver(() => { const w = ps.parentNode.clientWidth; if (w !== wide) { wide = w; hide(); draw(); } }).observe(ps.parentNode);
  draw();
})();
