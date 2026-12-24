/* The animal who stands in for the AI partner while you talk: a cat, an armadillo, a rooster, a parrot or a lion. Each has a girl version for the women's voices and a boy version for the men's.
   The drawing comes from window.PAL (pal-cat.js and friends). This file moves it: it listens, thinks, waves hello, shows how the reply feels with its face and hands, dozes off if you leave it alone, and moves the mouth with the words.
   tutor.js says what is happening through "act" events. Nothing here touches the sound itself, so it can't break the voice. */
(() => { 'use strict';
const A = window.PAL, Kit = window.PALKIT, base = (k, o) => { A[k] = { ...o, ...A[k] }; };
base('more', Kit.more); base('hands', Kit.hands); base('rest', Kit.rest); base('eyesFor', Kit.eyesFor); A.fx ||= Kit.fx; { const mine = A.lips; A.lips = y => ({ ...Kit.lips(y), ...mine?.(y) }); }
const U = window.tutor, { el, store } = U, session = document.getElementById('session'), calm = matchMedia('(prefers-reduced-motion:reduce)');
const [ex, ey] = A.eyes, [er, eh] = A.eye || [14, 18], beak = A.beak, my = A.mouthY || 226;
const css = el('style'); css.textContent = `.pal{--scarf:#263f7d;background:linear-gradient(${A.sky});border-radius:10px;overflow:hidden;margin:10px 0 4px}.pal svg{display:block;width:100%;height:clamp(130px,23vh,220px);overflow:visible}.pal.boy .her,.pal:not(.boy) .him,.pal .fx>*{display:none}.pal [data-p=brows]{stroke:${A.brow || '#8d6a58'};stroke-width:5}.pal.boy [data-p=brows]{stroke:${A.browHim || A.brow || '#8a4a1c'};stroke-width:8}.pal:not(.boy){${A.her}}.pal.boy{${A.him}}
.palpop{position:absolute;z-index:2;font-size:22px;line-height:1;pointer-events:none;text-shadow:0 1px 2px rgba(20,20,50,.5);animation:palfly 1.4s var(--d) ease-out both}@keyframes palfly{0%{opacity:0;transform:translateY(12px) scale(.4)}25%{opacity:1}100%{opacity:0;transform:translate(var(--x),-54px) scale(1.25)}}.pal .fx text{font:800 58px system-ui,sans-serif;fill:#fff;stroke:#1b2340;stroke-width:9px;paint-order:stroke;stroke-linejoin:round}${['happy', 'sad', 'curious', 'confused', 'surprised', 'think', 'listen', 'laugh', 'love', 'proud', 'shy', 'worried', 'sleepy', 'yum', ...Object.keys(A.more || {})].map(m => `.pal[data-mood=${m}] .fx .${m}`).join(',')}{display:block}.pal .sp>*{display:none}${Object.keys(A.eyesFor || {}).map(m => `.pal[data-mood=${m}] .sp .${m}`).join(',') || '.none'}{display:block}.pal [data-p=mug]{display:none}.pal[data-mood=cheers] [data-p=mug]{display:block}.pal{position:relative}.pal:not(.boy) .him,.pal.boy .her{display:none!important}.pal.hatted [data-own]{display:none!important}
.palword{position:relative;z-index:1;width:100%;flex-wrap:wrap;min-height:38px;padding:4px 12px;border:0;border-radius:0;background:#1b2340;color:#fff;font-size:14.5px;font-weight:400;line-height:1.3;display:flex;align-items:center;justify-content:center;gap:9px}.palword:hover{background:#2b3560}.palword b{font:600 17px/1.3 var(--display)}@media(prefers-reduced-motion:no-preference){.pal .twk{animation:twk 2.8s ease-in-out infinite}@keyframes twk{50%{opacity:.45}}.pal .stm{animation:stm 3.4s ease-in-out infinite}@keyframes stm{0%{opacity:0;transform:translateY(8px)}50%{opacity:.9}100%{opacity:0;transform:translateY(-14px)}}.pal .roll{animation:roll 16s linear infinite}@keyframes roll{0%,35%{transform:translateX(1900px)}65%,100%{transform:translateX(-2300px)}}.pal .drv{animation:drv 1.1s linear infinite}@keyframes drv{to{transform:translateX(-120px)}}.pal .bob{animation:bob 4s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-6px)}}.pal .fall{animation:pfall 9s linear infinite}@keyframes pfall{0%{transform:translate(0,-60px) rotate(0)}100%{transform:translate(-70px,430px) rotate(300deg)}}.palword.pop>*{animation:palpop .34s cubic-bezier(.2,1.5,.4,1)}@keyframes palpop{from{transform:translateY(8px);opacity:.2}}.pal .chochin{animation:chochin 4.6s ease-in-out infinite;transform-origin:50% 0;transform-box:fill-box}.pal .chochin.b{animation-delay:-2.1s}@keyframes chochin{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}}
#session .palword{min-height:32px;padding-block:2px}@media(max-width:640px){#session .pal.pet~.log{height:min(26vh,360px)}}.palhome{margin:0 0 20px}.palhome details{margin-top:10px}.palhome summary{font-weight:600;min-height:40px;display:flex;align-items:center}.palhome .chips{margin-top:8px}.palhome .chips b{font:600 17px/1.3 var(--display);margin-right:6px}.palhome .chips button{font-weight:400}.pal.pet{cursor:pointer;touch-action:manipulation}
@media(max-width:640px){.pal svg{height:clamp(108px,15vh,150px)}.pal:not([hidden])~.log{height:min(30vh,400px)}}`; document.head.append(css);

const two = f => f(ex[0], -1) + f(ex[1], 1), arm = A.arm || '<g fill="none" stroke="#2a2030" stroke-opacity=".17"><path d="M290 380Q374 356 374 226" stroke-width="44" stroke-linecap="round"/><circle cx="374" cy="208" r="28" stroke-width="4"/></g><path d="M290 380Q374 356 374 226" fill="none" stroke="var(--arm)" stroke-width="38" stroke-linecap="round"/><circle cx="374" cy="208" r="27" fill="var(--arm)"/><g fill="var(--pad,#f6b6a6)"><ellipse cx="374" cy="215" rx="10" ry="8"/><circle cx="361" cy="199" r="4.500"/><circle cx="374" cy="194" r="4.500"/><circle cx="387" cy="199" r="4.500"/></g>';
const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#ff7f9f" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round" d="M0 14C-22-2-14-18-5-15-2-14 0-10 0-8 0-10 2-14 5-15 14-18 22-2 0 14z"/>`;
const drop = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#8fd3ff" stroke="#1b2340" stroke-width="2.500" d="M0-16C8-4 11 2 11 8a11 11 0 0 1-22 0C-11 2-8-4 0-16z"/>`;
const star = (x, y, s, c = '#ffd84f') => `<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="#1b2340" stroke-width="2.500" stroke-linejoin="round" d="M0-17L4.500-4.500 17 0 4.500 4.500 0 17-4.500 4.500-17 0-4.500-4.500z"/>`;
const today = new Date(), md = (today.getMonth() + 1) * 100 + today.getDate(), season = A.seasons?.find(([a, b]) => md >= a && md <= b)?.[2];
// a hat from the shared closet is [name, …]; anything an animal draws for itself is plain text and already fits
const fit = v => (Array.isArray(v) && A.fit ? ` transform="${A.fit}"` : ''), art = v => { if (!Array.isArray(v)) return v; const [k, ...a] = v, h = Kit.hats[k]; return typeof h === 'function' ? (k === 'glasses' || k === 'shades' ? h(ex, ey) : h(...a)) : h; };
const SKY = `<g data-sky="night" fill="#fff">${Kit.R.rep(-460, 860, 53, (x, i) => `<circle class="twk" style="animation-delay:${-(i % 9) * .37}s" cx="${x}" cy="${30 + (i * 47) % 130}" r="${1.6 + (i % 3)}"/>`)}<circle cx="520" cy="86" r="34" fill="#fff3c4"/><circle cx="534" cy="78" r="29" fill="var(--sky1)"/></g><g data-sky="day">${Kit.R.cloud(-290, 80, 1.5)}${Kit.R.cloud(-40, 56, .9)}${Kit.R.cloud(420, 90, 1.3)}${Kit.R.cloud(640, 60, 1)}</g>`;
const box = el('div', 'pal'); box.innerHTML = `<svg viewBox="0 18 400 362" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${SKY}<g data-room="out">${A.back || ''}</g>${Object.entries(A.rooms || {}).map(([k, v]) => `<g data-room="${k}" style="display:none">${v}</g>`).join('')}<g data-p="all">${A.tail || ''}<g data-p="body">${A.body}</g><g data-p="head">${A.head}
<g data-p="eyes">${two(x => `<g data-p="eye"><ellipse cx="${x}" cy="${ey}" rx="${er}" ry="${eh}" fill="#2a2030"/><g fill="#fff"><circle cx="${x + 5}" cy="${ey - 7}" r="5"/><circle cx="${x - 5}" cy="${ey + 7}" r="2.500"/></g><ellipse cx="${x}" cy="${ey + eh * .55}" rx="${er * .66}" ry="${eh * .3}" fill="var(--iris,#c98a3a)" opacity=".6"/></g>`)}<g class="her" fill="none" stroke="#2a2030" stroke-width="4" stroke-linecap="round"><path d="M${ex[0] - 12} ${ey - 10}l-11-7M${ex[0] - 14} ${ey - 1}l-12-2M${ex[1] + 12} ${ey - 10}l11-7M${ex[1] + 14} ${ey - 1}l12-2"/></g></g>
${A.eyesFor ? `<g class="sp">${Object.entries(A.eyesFor).map(([m, f]) => `<g class="${m}">${two(x => `<g transform="translate(${x} ${ey}) scale(${(er / 14).toFixed(2)}) translate(${-x} ${-ey})">${f(x, ey)}</g>`)}</g>`).join('')}</g>` : ''}<g fill="none" stroke="#2a2030" stroke-width="5" stroke-linecap="round"><path data-p="lids" opacity="0" d="${two(x => `M${x - 15} ${ey + 1}c8 8 22 8 30 0`)}"/><path data-p="joy" opacity="0" stroke-width="6" d="${two(x => `M${x - 16} ${ey + 7}c4-18 28-18 32 0`)}"/></g>
<g data-p="brows" fill="none" stroke-linecap="round">${two((x, s) => `<path data-p="brow" d="M${x - s * 14} ${ey - 29}c${s * 8}-6 ${s * 20}-6 ${s * 27}-1"/>`)}</g>${A.face || ''}${Object.entries(A.wear || {}).map(([k, v]) => `<g data-wear="${k}"${fit(v)}>${art(v)}</g>`).join('')}${season ? `<g data-wear="season"${fit(season)}>${art(season)}</g>` : ''}${Kit.CLOSET.map(([id, , face]) => `<g data-closet="${id}" style="display:none"${face ? '' : fit([])}>${face ? Kit.hats[id](ex, ey) : Kit.hats[id]}</g>`).join('')}${beak ? `<path data-p="gape" fill="#7c2836"/><g data-p="jaw">${beak.jaw}</g>${beak.top}` : '<path data-p="lips" fill="none" stroke="#5b3a3f" stroke-width="4" stroke-linecap="round"/><path data-p="mouth" fill="#7c2836"/><path data-p="tongue" fill="#ee8d8d"/>'}</g>
<g data-p="treat"></g><path data-p="tear" fill="#8fd3ff" opacity="0" d="M0-9C5-2 6 1 6 4a6 6 0 0 1-12 0C-6 1-5-2 0-9z"/><g transform="translate(400 0) scale(-1 1)"><g data-p="armL" visibility="hidden">${arm}</g></g><g data-p="armR" visibility="hidden">${arm}${A.mug || ''}</g></g><g>${A.counter ? `<path fill="${A.counter[0]}" d="M-900 344h2200v36h-2200z"/><path fill="${A.counter[1]}" d="M-900 344h2200v8h-2200z"/>` : ''}${Object.entries(A.props).map(([k, v]) => `<g data-scene="${k}">${v}</g>`).join('')}</g>
<g class="fx" data-p="fx">${A.fx ? A.fx({ heart, drop, star }) : ''}<g class="happy">${heart(346, 96, 1.2)}${heart(376, 66, .8)}</g><g class="sad">${drop(346, 104, 1.2)}</g><text class="curious" x="330" y="116">?</text><g class="confused"><text x="322" y="122" transform="rotate(-12 336 100)">?</text><text x="356" y="96" transform="rotate(14 366 76)">?</text></g><text class="surprised" x="336" y="116">!</text><g class="think" fill="#fff" stroke="#1b2340" stroke-width="3"><circle cx="336" cy="104" r="8"/><circle cx="360" cy="90" r="10"/><circle cx="388" cy="74" r="12"/></g><text class="laugh" x="322" y="110" style="font-size:38px">ha ha</text><g class="love">${heart(338, 104, 1.3)}${heart(374, 78, 1)}${heart(62, 96, 1.1)}</g><g class="proud">${star(344, 92, 1.3)}${star(378, 62, .9)}${star(56, 84, 1.1)}${star(28, 54, .7)}</g><g class="shy">${drop(332, 96, .9)}</g><g class="worried">${drop(334, 92, .9)}${drop(62, 100, .7)}</g><g class="sleepy"><text x="330" y="112" style="font-size:34px">z</text><text x="352" y="86" style="font-size:44px">z</text><text x="382" y="54" style="font-size:56px">z</text></g><g class="yum">${star(340, 96, 1)}${heart(372, 72, .9)}</g><g class="listen" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M340 92q12 14 0 30"/><path d="M358 80q22 26 0 54"/></g></g></svg>`;
const $ = {}, eye = [...box.querySelectorAll('[data-p=eye]')], brow = [...box.querySelectorAll('[data-p=brow]')]; box.querySelectorAll('[data-p]').forEach(n => { $[n.dataset.p] = n; });
const label = el('label'), name = el('span'), on = el('input'); on.type = 'checkbox'; on.checked = store.get('cat', true); label.append(on, name);
session.querySelector('.checks').append(label);
/* While you're talking, the animal is in the conversation. Kaiwa's cat also waits on the start page, where you can pet it and try its feelings. */
const WORDS = A.words, setup = document.getElementById('setup'), home = WORDS && el('div', 'palhome'); let word = null, inView = true;
if (WORDS) {
  box.classList.add('pet'); word = el('button', 'palword'); word.type = 'button'; box.append(word); setup.prepend(home);
  const d = el('details'), row = el('div', 'chips'); d.className = 'palfeel'; d.append(el('summary', '', A.feelings?.[0] || 'Feelings in Japanese'), el('p', 'small', A.feelings?.[1] || 'Japanese has sound words for moods. Tap one and the cat acts it out. You’ll see them pop up while you talk, too.'), row); home.append(d);
  row.append(...Object.entries(WORDS).map(([m, [kana, en]]) => { const b = el('button', 'secondary'); b.type = 'button'; const k = el('b', '', kana); k.lang = window.TUTOR.locale; b.append(k, en); b.onclick = () => { feelNow(m); U.speak(kana, kana, 'letter', null); }; return b; }));
  word.onclick = e => { e.stopPropagation(); if (!shownWord) return feelNow('purr', 2600); U.speak(word.dataset.kana, word.dataset.kana, 'letter', null); };
  new IntersectionObserver(e => { inView = e[e.length - 1].isIntersecting; if (inView) wake(); }).observe(box);
}
const inClass = () => document.body.dataset.tab === 'class' && session.hidden && document.querySelector('#class .palhost');
function place() { const host = inClass(); box.classList.toggle('inclass', Boolean(host)); if (host) { if (box.parentNode !== host) host.append(box); return; } if (session.hidden && home) { if (box.parentNode !== home) home.prepend(box); } else if (box.parentNode !== session) session.querySelector('.bar').after(box); }
const seen = () => on.checked && !document.hidden && inView && (!session.hidden || Boolean(box.classList.contains('inclass') && inClass()) || Boolean(home && !setup.hidden && document.body.dataset.tab === 'speak'));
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
  ['laugh', /\bha ?ha|\b(?:funny|hilarious|joke|kidding|laugh)/],
  ['worried', /\b(?:careful|watch out|worried|worry|be safe|danger|lost\?|are you (?:ok|okay|all right)|get well)\b/],
  ['sad', /\b(?:unfortunately|too bad|what a (?:shame|pity)|that[’']s a (?:shame|pity)|oh no|sad|sadly|terrible|awful|sorry|sick|hurts?|lonely|miss (?:him|her|them|you|my)|passed away|sold out|ran out|run out)\b/],
  ['sleepy', /\b(?:sleepy|tired|good night|exhausted|yawn|sleep well)\b/],
  ['proud', /\b(?:congratulations|well done|great job|good job|you did it|bravo|impressive|perfect|excellent)\b/],
  ['love', /\b(?:i love|adore|so cute|cute|sweetheart|beautiful|lovely|my favorite)\b/],
  ['yum', /\b(?:delicious|tasty|yum|hungry|enjoy your (?:meal|food)|smells (?:good|great))\b/],
  ['shy', /\b(?:embarrass\w*|blush\w*|shy|you[’']re too kind|flatter\w*)\b/],
  ['surprised', /\b(?:wow|no way|really\?|incredible|unbelievable|oh my|seriously\?|what a surprise|amazing)/],
  ['happy', /\b(?:great|good|nice|wonderful|love|happy|glad|fun|welcome|thanks?|cool|awesome|fantastic|pleasure|enjoy|yay|hooray|of course)\b|!/]
];
if (A.feel) FEEL.unshift(...A.feel);
const feel = t => { t = t.toLowerCase().replace(/\bnot (?:bad|sad)\b/g, 'good'); return (FEEL.find(([, r]) => r.test(t)) || [''])[0]; };
function planFor({ en = '', first, good }) {
  const parts = en.trim().split(/(?<=[.!?])\s+/), ask = /\?["”’]?$/.test(en.trim()) ? parts.pop() : '', rest = parts.join(' ');
  const a = (good && 'proud') || feel(rest) || (first && 'happy') || (rest ? '' : ask ? 'curious' : ''), odd = ask && feel(ask);
  return { a, b: ask ? (odd === 'confused' ? 'confused' : 'curious') : a, split: en ? rest.length / en.length : 1, wave: first || /\b(?:goodbye|bye|see you|farewell|take care|good night)\b/i.test(en) };
}

/* ---------- state ---------- */
let whim = null, nextWhim = 0, pets = [], shownWord = null, mode = 'idle', say = { line: [], total: 0 }, src = null, from = 0, plan = null, hold = 0, waveTo = 0, forced = '', blink = 2, running = false, t0 = 0;
addEventListener('act', e => {
  const d = e.detail, now = performance.now();
  if (d.state === 'mood') { plan = planFor(d.say); forced = ''; hold = now + 4500; if (plan.wave) waveTo = now + 2600; }
  else if (d.state === 'huh' || d.state === 'oops') { plan = null; forced = d.state === 'huh' ? 'confused' : 'sad'; hold = now + 4500; }
  else {
    if (d.state === 'talk' && window.PALEARS) { mode = 'listen'; wake(); return; }
    if (d.state === 'talk') { say = shapes(d.say || ''); src = d.src || null; from = now; if (plan?.wave) { waveTo = now + 2600; plan.wave = false; } }
    else if (d.state === 'think' || d.state === 'listen') { plan = null; forced = ''; waveTo = 0; }
    else if (mode === 'talk') hold = now + 2600;
    mode = d.state;
  }
  wake();
});
// little hearts fly up when it's petted, stars when something goes well
function burst(kind = 'heart', n = 5) { if (calm.matches) return; for (let i = 0; i < n; i++) { const s = el('span', 'palpop', kind === 'heart' ? '♥' : kind === 'note' ? '♪' : '★'); s.style.cssText = `left:${38 + Math.random() * 24}%;top:${22 + Math.random() * 26}%;--x:${Math.random() * 90 - 45}px;--d:${Math.random() * .25}s;color:${kind === 'heart' ? '#ff7f9f' : '#ffd84f'}`; box.append(s); setTimeout(() => s.remove(), 1700); } }
let food = null, meet = null, lean = 0; function eat(svg) { $.treat.innerHTML = `<g>${svg}</g>`; food = performance.now(); feelNow('yum', 4200); }
addEventListener('pointermove', e => { if (!running) return; const r = box.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .45; if (Math.abs(dy) > 420) return; meet = { x: Math.max(-1, Math.min(1, dx / 220)), y: Math.max(-1, Math.min(1, dy / 190)), t: performance.now() }; }, { passive: true });
function feelNow(m, ms = 3400) { plan = null; whim = null; forced = m; hold = performance.now() + ms; waveTo = m === 'wave' ? hold : 0; wake(); }
if (WORDS) box.addEventListener('click', () => { // pet the cat. Too much petting has consequences.
  const now = performance.now(); if (mode === 'think' || mode === 'listen') return; pets = pets.filter(t => now - t < 4000).concat(now); if (pets.length > 6) { pets = []; feelNow('angry'); } else { feelNow('purr', 2600); burst(); dispatchEvent(new CustomEvent('palpet')); }
});
function progress(now) {
  const T0 = .12, d = src && isFinite(src.duration) ? src.duration : 0; // recordings start and end with a little silence
  return d ? (src.currentTime - T0) / Math.max(.3, d - T0 - .3) : say.total ? (now - from) / 125 / say.total : 1;
}
const moodAt = (now, p) => mode === 'think' || mode === 'listen' ? mode : forced && now < hold ? forced : !plan ? '' : mode === 'talk' ? (p < plan.split ? plan.a : plan.b) : now < hold ? plan.b : '';
function idling(now) { // left alone, the cat finds something to do
  if (!A.whims || calm.matches || mode !== 'idle' || now < hold) { whim = null; nextWhim = now + 7000; return ''; }
  if (whim) { if (now < whim.to) return whim.m; whim = null; nextWhim = now + 6000 + Math.random() * 7000; } else if (now > nextWhim) { const [m, ms] = A.whims[Math.floor(Math.random() * A.whims.length)]; whim = { m, to: now + ms }; return m; }
  return '';
}
const REST = { happy: [.3, 1], surprised: [.45, 0], laugh: [.75, 1], love: [.24, 1], proud: [.5, 1], yum: [.22, .9], sleepy: [.18, .1], ...A.rest }; // the mouth between words
function target(p, mood) {
  const still = (mode !== 'talk' && REST[mood]) || [0, .5]; if (mode !== 'talk' || !say.total) return still;
  const at = p * say.total; if (at < 0 || at >= say.total) return [0, .5];
  const s = say.line.find(x => at < x[0]); return [s[1], s[2]];
}
const LIPS = { ...(A.lips ? A.lips(my) : {}), worried: `M180 ${my + 6}q10-9 20 0t20 0`, shy: `M186 ${my}q14 12 28 0`, sad: `M182 ${my + 8}q18-15 36 0`, confused: `M176 ${my + 3}q8-9 16 0t16 0 16-2` };
function mouth(o, w, mood) {
  if (beak) { const d = o * beak.open; $.jaw.setAttribute('transform', `translate(0 ${d.toFixed(2)})`); $.gape.setAttribute('d', beak.gape(d)); return; }
  const x = 14 + w * 14, d = o * 34, y = my, shut = o < .08;
  $.lips.setAttribute('d', shut ? LIPS[mood] || `M178 ${y - 2}c4 9 18 9 22 0 4 9 18 9 22 0` : '');
  $.mouth.setAttribute('d', shut ? '' : `M${200 - x} ${y}Q200 ${y - 5} ${200 + x} ${y}Q${200 + x * .9} ${y + d} 200 ${y + d}Q${200 - x * .9} ${y + d} ${200 - x} ${y}Z`);
  $.tongue.setAttribute('d', o < .3 ? '' : `M${200 - x * .55} ${y + d * .78}Q200 ${y + d * .42} ${200 + x * .55} ${y + d * .78}Q200 ${y + d * 1.08} ${200 - x * .55} ${y + d * .78}Z`);
}
/* how each feeling holds itself: head tilt, brow lift, brow slant left and right, eye size, how closed the eyes are in a smile, blush, sway speed */
const POSE = {
  '': [0, 0, 0, 0, 1, 0, .55, 1], think: [-7, -6, 4, 0, 1, 0, .55, .7], listen: [7, -6, 0, 0, 1.07, 0, .55, .8], happy: [0, -5, 0, 0, 1, 1, .8, 1.5], sad: [-5, 0, -17, 17, .94, 0, .35, .6], curious: [-9, -8, 0, 0, 1.13, 0, .55, 1], confused: [9, -3, 14, 10, 1, 0, .55, .9], surprised: [0, -14, 0, 0, 1.22, 0, .55, 1.4],
  laugh: [4, -8, 0, 0, 1, 1, .9, 2.6], love: [-4, -7, 0, 0, 1.1, 1, 1, 1.3], proud: [3, -9, 0, 0, 1.05, 1, .8, 2], shy: [-8, -2, -8, 8, .92, 0, 1, .8], worried: [-3, -5, -15, 15, 1.05, 0, .5, 1.2], sleepy: [6, 3, -5, 5, 1, 0, .55, .45], yum: [2, -5, 0, 0, 1, 1, .85, 1.4], ...A.more
};
/* where the hands go, as an offset from the wave: [right x, right y, right turn, left x, left y, left turn]. The left arm is mirrored, so its numbers read the same way. */
const DOWN = [0, 215, 0], HANDS = {
  '': [...DOWN, ...DOWN], wave: [0, 0, 0, ...DOWN], think: [-128, 62, -4, ...DOWN], listen: [-34, -18, 6, ...DOWN], shy: [-100, 30, -8, -100, 30, -8], proud: [2, -14, 4, 2, -14, 4], laugh: [-96, 118, -4, ...DOWN], love: [-138, 108, -6, -138, 108, -6], surprised: [-112, 52, -4, -112, 52, -4], sad: [...DOWN, ...DOWN], confused: [-6, 20, 8, -6, 20, 8], worried: [-128, 74, -4, -128, 74, -4], happy: [...DOWN, ...DOWN], curious: [...DOWN, ...DOWN], sleepy: [...DOWN, ...DOWN], yum: [-124, 80, -4, ...DOWN], ...A.hands
};
/* Everything that moves is on a spring, so poses flow into each other and overshoot a little instead of snapping. */
const spring = (x = 0) => ({ x, v: 0 }), pull = (s, to, dt, k = 90, c = 13) => { s.v += ((to - s.x) * k - s.v * c) * dt; s.x += s.v * dt; return s.x; };
const M = { tilt: spring(), lift: spring(), sl: spring(), sr: spring(), size: spring(1), joy: spring(), blush: spring(.55), y: spring(), gx: spring(), gy: spring(), ear: spring(), tail: spring(), dip: spring(), rise: spring(240), side: spring(), open: spring(), wide: spring(.5), hands: DOWN.concat(DOWN).map(spring) };
let look = [0, 0], nextLook = 1.5, nod = 0, nextNod = .6, prev = 0, quiet = 0;
const f2 = n => n.toFixed(2);
function frame(now) {
  if (!seen()) { running = false; return; }
  const t = (now - t0) / 1000, dt = Math.min(.034, prev ? (now - prev) / 1000 : .016), still = calm.matches, p = mode === 'talk' ? progress(now) : 0; prev = now;
  if (mode !== 'idle' || now < hold) quiet = now; const nap = now - quiet > 40000 && mode === 'idle', mood = nap ? 'sleepy' : moodAt(now, p) || idling(now), P = POSE[mood] || POSE[''], fed = food ? (now - food) / 1000 : 0, [o, w] = food && mode !== 'talk' ? (fed < .75 ? [.85, .5] : [.08 + Math.abs(Math.sin(t * 10)) * .3, .5]) : target(p, mood), talk = mode === 'talk';
  if (box.dataset.mood !== mood) { box.dataset.mood = mood; name4(now < waveTo && !mood ? 'wave' : mood); }
  const go = (s, to, k, c) => { if (still) { s.v = 0; return s.x = to; } return pull(s, to, dt, k, c); };
  mouth(Math.max(0, go(M.open, o, 620, 38)), Math.max(0, Math.min(1.1, go(M.wide, w, 420, 34))), mood);
  // eyes: blinks close and open, the gaze wanders, and a smile squeezes them shut
  if (t > blink + .2) blink = t + 1.6 + Math.random() * 3.6; const since = t - blink, lid = since > 0 && since < .2 ? Math.sin(since / .2 * Math.PI) : 0, doze = mood === 'sleepy' ? .72 + Math.sin(t * .9) * .2 : 0;
  if (t > nextLook) { nextLook = t + .8 + Math.random() * 2.6; look = Math.random() < .45 ? [0, 0] : [(Math.random() - .5) * 11, (Math.random() - .5) * 6]; }
  const eye2 = meet && now - meet.t < 1800 && !talk ? meet : null, aim = eye2 ? [eye2.x * 9, eye2.y * 7] : mood === 'think' ? [7, -8] : mood === 'listen' ? [0, 3] : mood === 'shy' ? [-7, 6] : mood === 'sad' ? [0, 5] : talk ? [look[0] * .4, look[1] * .4] : look, gx = go(M.gx, aim[0], 190, 22), gy = go(M.gy, aim[1], 190, 22);
  const odd = A.eyesFor?.[mood], smile = P[5] * (talk ? (Math.sin(t * 1.3) > -.1 || mood === 'laugh' ? 1 : 0) : 1), joy = Math.max(0, Math.min(1, go(M.joy, smile, 150, 20))), shut = Math.max(lid, doze, joy), size = go(M.size, P[4], 170, 15);
  $.joy.setAttribute('opacity', f2(joy)); $.lids.setAttribute('opacity', f2(Math.max(0, (Math.max(lid, doze) - .8) * 5) * (1 - joy))); $.eyes.setAttribute('opacity', odd || shut > .93 ? 0 : 1); $.eyes.setAttribute('transform', `translate(${f2(gx)} ${f2(gy)})`);
  eye.forEach((n, i) => { const s = mood === 'confused' && i ? size * .8 : size; n.setAttribute('transform', `translate(${ex[i]} ${ey}) scale(${s.toFixed(3)} ${(s * Math.max(.06, 1 - shut)).toFixed(3)}) translate(${-ex[i]} ${-ey})`); });
  const lift = go(M.lift, P[1], 150, 14), sl = go(M.sl, P[2], 150, 15), sr = go(M.sr, P[3], 150, 15); brow.forEach((n, i) => n.setAttribute('transform', `translate(0 ${f2(lift + (mood === 'confused' ? (i ? 6 : -9) : 0) - (talk ? open2() : 0) + lid * 2)}) rotate(${f2(i ? sr : sl)} ${ex[i]} ${ey - 30})`));
  $.cheeks?.setAttribute('opacity', f2(go(M.blush, P[6], 40, 12)));
  // head: leans, breathes, nods along with its own words and with yours
  if (t > nextNod) { nextNod = t + (talk ? .5 + Math.random() * .8 : mood === 'listen' ? 1.3 + Math.random() * 1.6 : 9); nod = talk ? 3 + Math.random() * 4 : mood === 'listen' ? 7 : 0; } nod *= Math.exp(-dt * 7);
  const sway = P[7], bounce = mood === 'laugh' ? Math.abs(Math.sin(t * 9)) * -8 : mood === 'proud' ? Math.abs(Math.sin(t * 5.5)) * -9 : mood === 'giddy' ? Math.abs(Math.sin(t * 7)) * -13 : mood === 'happy' || mood === 'love' || mood === 'yum' ? Math.abs(Math.sin(t * 4)) * -4 : 0, sink = mood === 'sad' ? 7 : mood === 'sleepy' ? 9 + Math.sin(t * .9) * 4 : mood === 'shy' ? 5 : mood === 'tired' ? 16 + Math.sin(t * 1.3) * 4 : mood === 'letdown' ? 18 : mood === 'relief' ? Math.sin(t * 1.4) * 4 + 4 : mood === 'hungry' ? 8 : 0;
  const tilt = go(M.tilt, P[0] + (eye2 ? eye2.x * 5 : 0) + (still ? 0 : Math.sin(t * 1.15 * sway) * 1.9 + Math.sin(t * .53) * 1.3 + (talk ? Math.sin(t * 3.7) * 1.7 : 0)), 75, 11), y = go(M.y, still ? 0 : sink + bounce + nod - M.open.x * 2.5, 210, 20) + (still ? 0 : Math.sin(t * 1.7) * 1.8);
  const dip = go(M.dip, mood === 'bow' ? 46 : mood === 'sorry' ? 26 + (still ? 0 : Math.sin(t * 6.5) * 22) : 0, 60, 13), shake = still ? 0 : mood === 'cold' ? Math.sin(t * 46) * 2.6 : mood === 'purr' ? Math.sin(t * 38) * .8 : mood === 'angry' ? Math.sin(t * 24) * 1.4 : mood === 'nervous' ? Math.sin(t * 30) * .9 : mood === 'irritated' ? Math.sin(t * 20) * 1.1 : mood === 'busy' ? Math.sin(t * 11) * 9 : mood === 'hungry' ? Math.sin(t * 16) * Math.max(0, Math.sin(t * 2.2)) * 2.4 : mood === 'dizzy' ? Math.sin(t * 3) * 9 : 0;
  $.head.setAttribute('transform', `translate(${f2((still ? 0 : Math.sin(t * .8 * sway) * 2) + shake)} ${f2(y + dip)}) rotate(${f2(tilt + (mood === 'dizzy' && !still ? Math.sin(t * 3 + 1) * 6 : 0))} 200 270)`);
  // the whole animal: it pops up from behind the counter, and hops when it's thrilled
  const rise = go(M.rise, 0, 46, 9), hop = still ? 0 : mood === 'giddy' ? Math.abs(Math.sin(t * 7)) * -15 : mood === 'sparkle' || mood === 'cheers' ? Math.abs(Math.sin(t * 5)) * -9 : 0; $.all.setAttribute('transform', `translate(${f2(go(M.side, lean, 60, 13))} ${f2(rise + hop)})`);
  if (food) { const e = Math.min(1, fed / .75), k = 1 - (1 - e) ** 3, bite = fed < .8 ? 1 : fed < 1.4 ? .72 : fed < 2 ? .44 : fed < 2.5 ? .2 : 0; if (fed > 2.6) { food = null; $.treat.innerHTML = ''; } else $.treat.setAttribute('transform', `translate(${f2(360 + (200 - 360) * k)} ${f2(300 + (my + 8 - 300) * k - Math.sin(e * Math.PI) * 40 + y)}) scale(${bite}) rotate(${f2((1 - k) * 40)})`); }
  if ($.tail) { const flick = still ? 0 : Math.sin(t * (mood === 'angry' || mood === 'irritated' ? 9 : mood === 'happy' || mood === 'giddy' || mood === 'sparkle' || mood === 'love' ? 5 : 1.5)) * (mood === 'angry' ? 15 : mood === 'sleepy' ? 2 : 9); $.tail.setAttribute('transform', `rotate(${f2(go(M.tail, flick + (mood === 'surprised' || mood === 'cold' ? -10 : mood === 'sad' || mood === 'letdown' || mood === 'tired' ? 16 : 0), 60, 9))} 300 372)`); }
  if (!still) { const breathe = 1 + Math.sin(t * 1.7) * .011; $.body.setAttribute('transform', `translate(0 380) scale(${f2(1 + (1 - breathe) * -.4)} ${breathe.toFixed(4)}) translate(0 -380)`); $.fx.setAttribute('transform', `translate(0 ${f2(Math.sin(t * 3) * 4)})`); }
  // ears trail behind the head and prick up when listening
  const ear = go(M.ear, -M.tilt.v * .12 + (['sad', 'worried', 'letdown', 'sorry', 'teary'].includes(mood) ? 12 : mood === 'sleepy' ? 9 : mood === 'listen' || mood === 'surprised' ? -6 : 0) + (mood === 'listen' ? Math.sin(t * 7) * 3 : 0), 130, 10); $.earR?.setAttribute('transform', `rotate(${f2(ear)} 270 120)`); $.earL?.setAttribute('transform', `rotate(${f2(-ear)} 130 120)`);
  // hands
  const wave = now < waveTo, H = wave ? HANDS.wave : HANDS[mood] || HANDS[''], q = M.hands.map((s, i) => go(s, H[i], i % 3 === 1 ? 78 : 95, 14)), wag = still ? 0 : wave ? Math.sin(t * 9.5) * 13 : mood === 'proud' ? Math.sin(t * 7) * 8 : mood === 'laugh' ? Math.sin(t * 9) * 3 : mood === 'yum' ? Math.sin(t * 5) * 4 : mood === 'beckon' ? Math.max(0, Math.sin(t * 5)) * -26 : mood === 'hot' ? Math.sin(t * 13) * 12 : mood === 'busy' ? Math.sin(t * 14) * 16 : mood === 'giddy' ? Math.sin(t * 7) * 11 : mood === 'cheers' ? Math.sin(t * 6) * 5 : mood === 'sing' ? Math.sin(t * 4) * 9 : mood === 'groom' ? Math.sin(t * 7) * 7 : mood === 'sparkle' ? Math.sin(t * 10) * 3 : Math.sin(t * 1.6) * 1.2;
  [[$.armR, 0], [$.armL, 3]].forEach(([n, k]) => { n.setAttribute('visibility', q[k + 1] < 205 ? 'visible' : 'hidden'); n.setAttribute('transform', `translate(${f2(q[k])} ${f2(q[k + 1])}) rotate(${f2(q[k + 2] + wag)} 300 376)`); });
  const cry = mood === 'sad' && !still ? (t * .55) % 1 : -1; $.tear.setAttribute('opacity', cry < 0 ? 0 : f2(Math.sin(cry * Math.PI))); if (cry >= 0) $.tear.setAttribute('transform', `translate(${ex[0] - 6} ${f2(ey + 22 + cry * 46 + y)})`);
  requestAnimationFrame(frame);
}
const open2 = () => M.open.x * 2.2; // brows lift a touch on open vowels
const SCARF = { basic: '#263f7d', female: '#c2447a', male: '#2f7a5b', 'far-female': '#d9782a', 'far-male': '#8a2f3c', ...A.scarf };
function dress() {
  const boy = U.sex() === 'man', scene = box.classList.contains('inclass') ? 'class' : document.querySelector('[name=scene]:checked')?.value, has = [...box.querySelectorAll('[data-scene]')], fit = has.find(n => n.dataset.scene.split(' ').includes(scene)) || has[0];
  box.classList.toggle('boy', boy); name.textContent = A.name[boy ? 1 : 0]; box.style.setProperty('--scarf', SCARF[document.getElementById('voice').value] || SCARF.basic); has.forEach(n => { n.style.display = n === fit ? '' : 'none'; });
  const hats = [...box.querySelectorAll('[data-wear]')], hat = hats.find(n => n.dataset.wear.split(' ').includes(scene)) || hats.find(n => n.dataset.wear === 'season'); const worn = store.get('pal', {}).wear || 'auto', own = [...box.querySelectorAll('[data-closet]')], pick = own.find(n => n.dataset.closet === worn); hats.forEach(n => { n.style.display = worn === 'auto' && n === hat ? '' : 'none'; }); own.forEach(n => { n.style.display = n === pick ? '' : 'none'; });
  const on2 = pick || (worn === 'auto' && hat); box.classList.toggle('hatted', Boolean(on2) || worn === 'none'); const rooms = [...box.querySelectorAll('[data-room]')], room = rooms.find(n => n.dataset.room.split(' ').includes(scene)) || rooms[0]; rooms.forEach(n => { n.style.display = n === room ? '' : 'none'; }); sky();
}
// morning, day, evening or night, by the clock on the wall
const HOURS = { dawn: ['#f3a27f', '#ffe6c9', '#fff0cf'], day: ['#7fc0ee', '#dff2fb', '#cfe4f2'], dusk: [null, null, '#ffd98a'], night: ['#121b3d', '#34427c', '#ffd98a'] };
const part = (h = new Date().getHours()) => (h < 5 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : h < 20 ? 'dusk' : 'night');
function sky() { const k = part(), [a, b, lit] = HOURS[k], q = A.sky.match(/#\w+/g), c1 = a || q[0], c2 = b || q[q.length - 1]; box.style.setProperty('background', a ? `linear-gradient(${c1},${c2})` : `linear-gradient(${A.sky})`); box.style.setProperty('--sky1', c1); box.style.setProperty('--day1', c1); box.style.setProperty('--day2', c2); box.style.setProperty('--lit', lit); box.querySelectorAll('[data-sky]').forEach(n => { n.style.display = n.dataset.sky === (k === 'dusk' ? 'none' : k === 'dawn' ? 'day' : k) ? '' : 'none'; }); }
// the little label that names the feeling
function name4(m) { if (!word) return; const w = WORDS[m]; if (!w) { shownWord = ''; word.dataset.kana = (A.pet || ['ねこ'])[0]; word.replaceChildren(A.pet?.[1] || 'Tap the cat to pet it'); word.removeAttribute('aria-label'); return; } if (shownWord === m) return; shownWord = m; const k = el('b', '', w[0]); k.lang = window.TUTOR.locale; word.dataset.kana = w[0]; word.replaceChildren(k, el('i', '', window.TUTOR.romaji ? window.TUTOR.romaji(w[0]).toLowerCase() : ''), w[1]); word.setAttribute('aria-label', `Hear ${w[0]}, ${w[1]}`); word.classList.remove('pop'); void word.offsetWidth; word.classList.add('pop'); }
function wake() { place(); box.hidden = !on.checked; if (running || !seen()) return; dress(); running = true; t0 = quiet = performance.now(); prev = 0; blink = 2; nextLook = 1.5; nextNod = .6; requestAnimationFrame(frame); }
new MutationObserver(wake).observe(session, { attributes: true, attributeFilter: ['hidden'] }); document.addEventListener('visibilitychange', wake); addEventListener('voice', dress); document.getElementById('scenes').addEventListener('change', dress); if (home) { document.getElementById('speak').addEventListener('shown', wake); new MutationObserver(wake).observe(setup, { attributes: true, attributeFilter: ['hidden'] }); }
mouth(0, .5, ''); dress(); name4(''); wake();
addEventListener('palplace', wake); new MutationObserver(() => { place(); dress(); wake(); }).observe(document.body, { attributes: true, attributeFilter: ['data-tab'] });
window.palFeel = feelNow; window.PALBOX = { box, home, feel: feelNow, burst, eat, dress, part, wave: () => feelNow('wave', 2400), aside: on => { const r = box.querySelector('svg').getBoundingClientRect(); lean = on && r.width < 620 ? -(r.width * .165) * 362 / r.height : 0; }, again: () => { M.rise.x = 240; } };
})();
