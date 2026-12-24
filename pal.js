/* The animal who stands in for the AI partner while you talk: a cat, an armadillo, a rooster, a parrot or a lion. Each has a girl version for the women's voices and a boy version for the men's.
   The drawing comes from window.PAL (pal-cat.js and friends). This file moves it: it listens, thinks, waves hello, shows how the reply feels, and moves the mouth with the words.
   tutor.js says what is happening through "act" events. Nothing here touches the sound itself, so it can't break the voice. */
(() => { 'use strict';
const A = window.PAL, U = window.tutor, { el, store } = U, session = document.getElementById('session'), calm = matchMedia('(prefers-reduced-motion:reduce)');
const [ex, ey] = A.eyes, [er, eh] = A.eye || [14, 18], beak = A.beak, my = A.mouthY || 226;
const css = el('style'); css.textContent = `.pal{--scarf:#263f7d;background:linear-gradient(${A.sky});border-radius:10px;overflow:hidden;margin:10px 0 4px}.pal svg{display:block;width:100%;height:clamp(130px,23vh,220px);overflow:visible}.pal.boy .her,.pal:not(.boy) .him,.pal .fx>*{display:none}.pal [data-p=brows]{stroke:${A.brow || '#8d6a58'};stroke-width:5}.pal.boy [data-p=brows]{stroke:${A.browHim || A.brow || '#8a4a1c'};stroke-width:8}.pal:not(.boy){${A.her}}.pal.boy{${A.him}}
.pal .fx text{font:800 58px system-ui,sans-serif;fill:#fff;stroke:#1b2340;stroke-width:9px;paint-order:stroke;stroke-linejoin:round}${['happy', 'sad', 'curious', 'confused', 'surprised', 'think', 'listen'].map(m => `.pal[data-mood=${m}] .fx .${m}`).join(',')}{display:block}@media(max-width:640px){.pal svg{height:clamp(108px,15vh,150px)}.pal:not([hidden])~.log{height:min(30vh,400px)}}`; document.head.append(css);

const two = f => f(ex[0], -1) + f(ex[1], 1), arm = A.arm || '<path d="M290 380Q374 356 374 226" fill="none" stroke="var(--arm)" stroke-width="38" stroke-linecap="round"/><circle cx="374" cy="208" r="27" fill="var(--arm)"/><g fill="var(--pad,#f6b6a6)"><ellipse cx="374" cy="215" rx="10" ry="8"/><circle cx="361" cy="199" r="4.500"/><circle cx="374" cy="194" r="4.500"/><circle cx="387" cy="199" r="4.500"/></g>';
const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#ff7f9f" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round" d="M0 14C-22-2-14-18-5-15-2-14 0-10 0-8 0-10 2-14 5-15 14-18 22-2 0 14z"/>`;
const drop = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#8fd3ff" stroke="#1b2340" stroke-width="2.500" d="M0-16C8-4 11 2 11 8a11 11 0 0 1-22 0C-11 2-8-4 0-16z"/>`;
const box = el('div', 'pal'); box.innerHTML = `<svg viewBox="0 18 400 362" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${A.back || ''}<g data-p="body">${A.body}</g><g data-p="head">${A.head}
<g data-p="eyes">${two(x => `<g data-p="eye"><ellipse cx="${x}" cy="${ey}" rx="${er}" ry="${eh}" fill="#2a2030"/><g fill="#fff"><circle cx="${x + 5}" cy="${ey - 7}" r="5"/><circle cx="${x - 5}" cy="${ey + 7}" r="2.500"/></g></g>`)}<g class="her" fill="none" stroke="#2a2030" stroke-width="4" stroke-linecap="round"><path d="M${ex[0] - 12} ${ey - 10}l-11-7M${ex[0] - 14} ${ey - 1}l-12-2M${ex[1] + 12} ${ey - 10}l11-7M${ex[1] + 14} ${ey - 1}l12-2"/></g></g>
<g fill="none" stroke="#2a2030" stroke-width="5" stroke-linecap="round"><path data-p="lids" visibility="hidden" d="${two(x => `M${x - 15} ${ey + 1}c8 8 22 8 30 0`)}"/><path data-p="joy" visibility="hidden" stroke-width="6" d="${two(x => `M${x - 16} ${ey + 7}c4-18 28-18 32 0`)}"/></g>
<g data-p="brows" fill="none" stroke-linecap="round">${two((x, s) => `<path data-p="brow" d="M${x - s * 14} ${ey - 29}c${s * 8}-6 ${s * 20}-6 ${s * 27}-1"/>`)}</g>${A.face || ''}${beak ? `<path data-p="gape" fill="#7c2836"/><g data-p="jaw">${beak.jaw}</g>${beak.top}` : '<path data-p="lips" fill="none" stroke="#5b3a3f" stroke-width="4" stroke-linecap="round"/><path data-p="mouth" fill="#7c2836"/><path data-p="tongue" fill="#ee8d8d"/>'}</g>
<g data-p="arm" visibility="hidden">${arm}</g><g>${A.counter ? `<path fill="${A.counter[0]}" d="M-900 344h2200v36h-2200z"/><path fill="${A.counter[1]}" d="M-900 344h2200v8h-2200z"/>` : ''}${Object.entries(A.props).map(([k, v]) => `<g data-scene="${k}">${v}</g>`).join('')}</g>
<g class="fx" data-p="fx"><g class="happy">${heart(346, 96, 1.2)}${heart(376, 66, .8)}</g><g class="sad">${drop(346, 104, 1.2)}</g><text class="curious" x="330" y="116">?</text><g class="confused"><text x="322" y="122" transform="rotate(-12 336 100)">?</text><text x="356" y="96" transform="rotate(14 366 76)">?</text></g><text class="surprised" x="336" y="116">!</text><g class="think" fill="#fff" stroke="#1b2340" stroke-width="3"><circle cx="336" cy="104" r="8"/><circle cx="360" cy="90" r="10"/><circle cx="388" cy="74" r="12"/></g><g class="listen" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M340 92q12 14 0 30"/><path d="M358 80q22 26 0 54"/></g></g></svg>`;
const $ = {}, eye = [...box.querySelectorAll('[data-p=eye]')], brow = [...box.querySelectorAll('[data-p=brow]')]; box.querySelectorAll('[data-p]').forEach(n => { $[n.dataset.p] = n; });
const label = el('label'), name = el('span'), on = el('input'); on.type = 'checkbox'; on.checked = store.get('cat', true); label.append(on, name);
session.querySelector('.bar').after(box); session.querySelector('.checks').append(label);
on.onchange = () => { store.set('cat', on.checked); wake(); };

/* ---------- mouth shapes: [how open, how wide, how long]. Kana one by one, other languages letter by letter. ---------- */
const ROW = { a: 'あかさたなはまやらわがざだばぱぁゃゎ', i: 'いきしちにひみりぎじぢびぴぃ', u: 'うくすつぬふむゆるぐずづぶぷぅゅゔ', e: 'えけせてねへめれげぜでべぺぇ', o: 'おこそとのほもよろをごぞどぼぽぉょ' };
const SHAPE = { a: [1, .6], i: [.38, 1], u: [.35, .1], e: [.62, .85], o: [.8, .2] }, VOWEL = {}; for (const v in ROW) for (const c of ROW[v]) VOWEL[c] = v;
function shapes(text) {
  const out = []; let last = [.5, .5];
  for (const raw of text.normalize('NFC')) {
    const c = raw >= 'ァ' && raw <= 'ヴ' ? String.fromCharCode(raw.charCodeAt(0) - 96) : raw, l = raw.normalize('NFD')[0].toLowerCase();
    if (/[、。！？!?…,.;:]/.test(c)) out.push([0, .5, 2.2]);
    else if (c === 'っ') out.push([.06, .5, 1]);
    else if (c === 'ん') out.push([.16, .4, 1]);
    else if (c === 'ー') out.push([...last, 1]);
    else if (/[ゃゅょぁぃぅぇぉ]/.test(c) && out.length) { last = SHAPE[VOWEL[c]]; out[out.length - 1] = [...last, 1]; }
    else if (VOWEL[c]) { last = SHAPE[VOWEL[c]]; if (/[まみむめもばびぶべぼぱぴぷぺぽ]/.test(c)) out.push([0, .5, .3], [...last, .7]); else out.push([...last, 1]); }
    else if (/[一-龯]/.test(c)) out.push([.8, .3, 1], [.45, .8, 1]);
    else if (/[aeiouyœæ]/.test(l)) out.push([...(last = SHAPE[{ y: 'i', œ: 'e', æ: 'e' }[l] || l]), .9]);
    else if (/[mbp]/.test(l)) out.push([0, .5, .5]);
    else if (/[a-z]/.test(l)) out.push([.22, .5, .4]);
  }
  while (out.length && !out[out.length - 1][0]) out.pop();
  let t = 0; const line = out.map(([o, w, d]) => [t += d, o, w]); return { line, total: t };
}

/* ---------- how a reply feels, read from its English translation ---------- */
const FEEL = [
  ['confused', /\b(?:do|did|could|can)(?: not|n[’']t) (?:quite )?(?:understand|catch|follow|hear)|\bwhat do you mean|\bpardon|\b(?:say|repeat) (?:that|it) again|\bnot sure (?:what|i)|\bcome again\?/],
  ['sad', /\b(?:unfortunately|too bad|what a (?:shame|pity)|that[’']s a (?:shame|pity)|oh no|sad|sadly|terrible|awful|sorry|tired|sick|hurts?|lonely|miss (?:him|her|them|you|my)|passed away|sold out|ran out|run out)\b/],
  ['surprised', /\b(?:wow|no way|really\?|incredible|unbelievable|oh my|seriously\?|what a surprise)/],
  ['happy', /\b(?:great|good|nice|wonderful|perfect|excellent|lovely|love|happy|glad|delicious|tasty|fun|welcome|thanks?|congratulations|cool|awesome|fantastic|pleasure|enjoy|beautiful|amazing|yay|hooray|well done|of course)\b|!/]
];
const feel = t => { t = t.toLowerCase().replace(/\bnot (?:bad|sad)\b/g, 'good'); return (FEEL.find(([, r]) => r.test(t)) || [''])[0]; };
function planFor({ en = '', first, good }) {
  const parts = en.trim().split(/(?<=[.!?])\s+/), ask = /\?["”’]?$/.test(en.trim()) ? parts.pop() : '', rest = parts.join(' ');
  const a = (good && 'happy') || feel(rest) || (first && 'happy') || (rest ? '' : ask ? 'curious' : ''), odd = ask && feel(ask);
  return { a, b: ask ? (odd === 'confused' ? 'confused' : 'curious') : a, split: en ? rest.length / en.length : 1, wave: first || /\b(?:goodbye|bye|see you|farewell|take care|good night)\b/i.test(en) };
}

/* ---------- state ---------- */
let mode = 'idle', say = { line: [], total: 0 }, src = null, from = 0, plan = null, hold = 0, waveTo = 0, forced = '', open = 0, wide = .5, tilt = 0, lift = 0, up = 0, size = 1, slant = [0, 0], blink = 2, running = false, t0 = 0;
addEventListener('act', e => {
  const d = e.detail, now = performance.now();
  if (d.state === 'mood') { plan = planFor(d.say); forced = ''; hold = now + 4500; if (plan.wave) waveTo = now + 2600; }
  else if (d.state === 'huh' || d.state === 'oops') { plan = null; forced = d.state === 'huh' ? 'confused' : 'sad'; hold = now + 4500; }
  else {
    if (d.state === 'talk') { say = shapes(d.say || ''); src = d.src || null; from = now; if (plan?.wave) { waveTo = now + 2600; plan.wave = false; } }
    else if (d.state === 'think' || d.state === 'listen') { plan = null; forced = ''; waveTo = 0; }
    else if (mode === 'talk') hold = now + 2600;
    mode = d.state;
  }
  wake();
});
function progress(now) {
  const T0 = .12, d = src && isFinite(src.duration) ? src.duration : 0; // recordings start and end with a little silence
  return d ? (src.currentTime - T0) / Math.max(.3, d - T0 - .3) : say.total ? (now - from) / 125 / say.total : 1;
}
const moodAt = (now, p) => mode === 'think' || mode === 'listen' ? mode : forced && now < hold ? forced : !plan ? '' : mode === 'talk' ? (p < plan.split ? plan.a : plan.b) : now < hold ? plan.b : '';
const REST = { happy: [.3, 1], surprised: [.45, 0] }; // the mouth between words
function target(p, mood) {
  const still = (mode !== 'talk' && REST[mood]) || [0, .5]; if (mode !== 'talk' || !say.total) return still;
  const at = p * say.total; if (at < 0 || at >= say.total) return [0, .5];
  const s = say.line.find(x => at < x[0]); return [s[1], s[2]];
}
const LIPS = { sad: `M182 ${my + 8}q18-15 36 0`, confused: `M176 ${my + 3}q8-9 16 0t16 0 16-2` };
function mouth(o, w, mood) {
  if (beak) { const d = o * beak.open; $.jaw.setAttribute('transform', `translate(0 ${d.toFixed(2)})`); $.gape.setAttribute('d', beak.gape(d)); return; }
  const x = 14 + w * 14, d = o * 34, y = my, shut = o < .08;
  $.lips.setAttribute('d', shut ? LIPS[mood] || `M178 ${y - 2}c4 9 18 9 22 0 4 9 18 9 22 0` : '');
  $.mouth.setAttribute('d', shut ? '' : `M${200 - x} ${y}Q200 ${y - 5} ${200 + x} ${y}Q${200 + x * .9} ${y + d} 200 ${y + d}Q${200 - x * .9} ${y + d} ${200 - x} ${y}Z`);
  $.tongue.setAttribute('d', o < .3 ? '' : `M${200 - x * .55} ${y + d * .78}Q200 ${y + d * .42} ${200 + x * .55} ${y + d * .78}Q200 ${y + d * 1.08} ${200 - x * .55} ${y + d * .78}Z`);
}
const POSE = { // head tilt, brow lift, brow slant (left, right), eye size
  think: [-6, -6, 0, 0, 1], listen: [6, -6, 0, 0, 1.06], happy: [0, -5, 0, 0, 1], sad: [-4, -1, -16, 16, .96], curious: [-9, -7, 0, 0, 1.12], confused: [9, -3, 14, 10, 1], surprised: [0, -13, 0, 0, 1.2], '': [0, 0, 0, 0, 1]
};
function frame(now) {
  if (session.hidden || !on.checked || document.hidden) { running = false; return; }
  const t = (now - t0) / 1000, p = mode === 'talk' ? progress(now) : 0, mood = moodAt(now, p), P = POSE[mood], [o, w] = target(p, mood);
  if (box.dataset.mood !== mood) box.dataset.mood = mood;
  open += (o - open) * .38; wide += (w - wide) * .34; mouth(open, wide, mood);
  if (t > blink) blink = t + 2.1 + Math.random() * 3.5;
  const shut = blink - t > 0 && blink - t < .13, joy = mood === 'happy' && mode !== 'talk' || (mood === 'happy' && Math.sin(t * 1.1) > .2);
  $.lids.setAttribute('visibility', shut && !joy ? 'visible' : 'hidden'); $.joy.setAttribute('visibility', joy ? 'visible' : 'hidden'); $.eyes.setAttribute('visibility', shut || joy ? 'hidden' : 'visible');
  const k = calm.matches ? 1 : .14, hop = mood === 'happy' ? Math.abs(Math.sin(t * 5)) * -5 : 0;
  tilt += (P[0] - tilt) * k; lift += (P[1] - lift) * k; slant = [slant[0] + (P[2] - slant[0]) * k, slant[1] + (P[3] - slant[1]) * k]; size += (P[4] - size) * k; up += ((now < waveTo ? 1 : 0) - up) * (calm.matches ? 1 : .13);
  if (calm.matches) $.head.setAttribute('transform', `rotate(${tilt} 200 270)`);
  else {
    const a = tilt + (mood === 'think' || mood === 'listen' ? 0 : Math.sin(t * 1.3) * 1.6) + (mode === 'talk' ? Math.sin(t * 5) * 1.3 : 0), y = Math.sin(t * 1.7) * 2 - open * 3 + hop + (mood === 'sad' ? 4 : 0);
    $.head.setAttribute('transform', `translate(0 ${y.toFixed(2)}) rotate(${a.toFixed(2)} 200 270)`); $.fx.setAttribute('transform', `translate(0 ${(Math.sin(t * 3) * 4).toFixed(2)})`);
    if ($.earR) $.earR.setAttribute('transform', `rotate(${mode === 'listen' ? (9 + Math.sin(t * 9) * 4).toFixed(2) : 0} 280 110)`);
  }
  $.arm.setAttribute('visibility', up > .02 ? 'visible' : 'hidden'); $.arm.setAttribute('transform', `translate(0 ${((1 - up) * 210).toFixed(1)}) rotate(${calm.matches ? 0 : (Math.sin(t * 9) * 13).toFixed(2)} 300 372)`);
  $.eyes.setAttribute('transform', mood === 'think' ? 'translate(6 -7)' : '');
  eye.forEach((n, i) => { const s = mood === 'confused' && i ? size * .78 : size; n.setAttribute('transform', `translate(${ex[i]} ${ey}) scale(${s.toFixed(3)}) translate(${-ex[i]} ${-ey})`); });
  brow.forEach((n, i) => n.setAttribute('transform', `translate(0 ${(lift + (mood === 'confused' ? (i ? 6 : -9) : 0)).toFixed(2)}) rotate(${slant[i].toFixed(2)} ${ex[i]} ${ey - 30})`));
  requestAnimationFrame(frame);
}
const SCARF = { basic: '#263f7d', female: '#c2447a', male: '#2f7a5b', 'far-female': '#d9782a', 'far-male': '#8a2f3c', ...A.scarf };
function dress() {
  const boy = U.sex() === 'man', scene = document.querySelector('[name=scene]:checked')?.value, has = [...box.querySelectorAll('[data-scene]')], fit = has.find(n => n.dataset.scene.split(' ').includes(scene)) || has[0];
  box.classList.toggle('boy', boy); name.textContent = A.name[boy ? 1 : 0]; box.style.setProperty('--scarf', SCARF[document.getElementById('voice').value] || SCARF.basic); has.forEach(n => { n.style.display = n === fit ? '' : 'none'; });
}
function wake() { box.hidden = !on.checked; if (running || session.hidden || !on.checked || document.hidden) return; dress(); running = true; t0 = performance.now(); blink = 2; requestAnimationFrame(frame); }
new MutationObserver(wake).observe(session, { attributes: true, attributeFilter: ['hidden'] }); document.addEventListener('visibilitychange', wake); addEventListener('voice', dress);
mouth(0, .5, ''); dress(); wake();
})();
