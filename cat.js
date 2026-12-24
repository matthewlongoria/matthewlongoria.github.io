/* Kaiwa's cats: two original cats, a calico girl for the women's voices and an orange tabby boy for the men's, who stand in for the AI partner while you talk. They listen, think, and move their mouths with the kana being spoken.
   tutor.js says what is happening through "act" events. Nothing here touches the sound itself, so it can't break the voice. */
(() => { 'use strict';
const T = window.TUTOR, U = window.tutor, { el, store } = U, session = document.getElementById('session'), calm = matchMedia('(prefers-reduced-motion:reduce)');
const css = el('style'); css.textContent = `.cat{--scarf:#263f7d;--fur:#fff8ee;--left:#e08a3c;--right:#4a3a42;background:linear-gradient(#26386b,#5a5f97 62%,#c98f9c);border-radius:10px;overflow:hidden;margin:10px 0 4px}.cat.boy{--fur:#f2a654;--left:#e58f3a;--right:#e58f3a}.cat.boy .her,.cat:not(.boy) .him{display:none}.cat.boy [data-p=brows]{stroke:#8a4a1c;stroke-width:8}.cat svg{display:block;width:100%;height:clamp(130px,23vh,220px);overflow:visible}@media(max-width:640px){.cat svg{height:clamp(108px,15vh,150px)}.cat:not([hidden])~.log{height:min(30vh,400px)}}`; document.head.append(css);
const box = el('div', 'cat'); box.innerHTML = `<svg viewBox="0 18 400 362" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#ffd98a"><path d="M52 0h3v44h-3zM345 0h3v44h-3z" fill="#1b2340"/><ellipse cx="53" cy="76" rx="27" ry="34"/><ellipse cx="346" cy="76" rx="27" ry="34"/></g><path fill="#c3452f" d="M38 44h30v7H38zM38 101h30v7H38zM331 44h30v7h-30zM331 101h30v7h-30z"/><g data-p="body"><path fill="var(--fur)" d="M82 380c0-92 50-132 118-132s118 40 118 132z"/><path fill="var(--scarf)" d="M136 380v-66c16 12 40 18 64 18s48-6 64-18v66z"/><path stroke="var(--scarf)" stroke-width="9" fill="none" d="M138 318l-8-42M262 318l8-42"/><path fill="#fff" d="M176 352h48v28h-48z" opacity=".16"/></g><g data-p="head"><g data-p="earL"><path fill="var(--left)" d="M96 130 98 40c26 10 50 28 62 52z"/><path fill="#f6b6a6" d="M110 108l1-44c14 7 25 17 32 28z"/></g><g data-p="earR"><path fill="var(--right)" d="M304 130 302 40c-26 10-50 28-62 52z"/><path fill="#f6b6a6" d="M290 108l-1-44c-14 7-25 17-32 28z"/></g><path fill="var(--fur)" d="M200 78c74 0 122 46 122 108s-50 102-122 102S78 248 78 186 126 78 200 78z"/><path fill="var(--left)" d="M80 172c5-44 38-80 86-91 6 34-8 74-40 92-16 9-34 8-46-1z"/><path fill="var(--right)" d="M320 172c-5-44-38-80-86-91-4 24 4 50 24 68 20 17 44 25 62 23z"/><path fill="var(--scarf)" d="M88 138c30-44 68-62 112-62s82 18 112 62c-34-20-72-28-112-28s-78 8-112 28z"/><g class="her" fill="#fff"><circle cx="132" cy="108" r="4.500"/><circle cx="166" cy="95" r="4.500"/><circle cx="200" cy="91" r="4.500"/><circle cx="234" cy="95" r="4.500"/><circle cx="268" cy="108" r="4.500"/></g><path fill="var(--scarf)" d="M308 134c22-8 38-4 46 8-16 0-26 4-34 10zM310 140c18 8 26 20 24 34-10-10-20-14-30-16z"/><g class="him"><path fill="#fff4e2" d="M200 186c22 0 30 16 40 24 14 12 10 34-6 44-20 12-48 12-68 0-16-10-20-32-6-44 10-8 18-24 40-24z"/><g fill="none" stroke="#c9691f" stroke-width="8" stroke-linecap="round"><path d="M84 196l22 4M88 236l20-6M316 196l-22 4M312 236l-20-6M106 262l16-12M294 262l-16-12"/></g></g><g data-p="eyes"><ellipse cx="148" cy="182" rx="14" ry="18" fill="#2a2030"/><ellipse cx="252" cy="182" rx="14" ry="18" fill="#2a2030"/><g fill="#fff"><circle cx="153" cy="175" r="5"/><circle cx="257" cy="175" r="5"/><circle cx="143" cy="189" r="2.500"/><circle cx="247" cy="189" r="2.500"/></g><g class="her" fill="none" stroke="#2a2030" stroke-width="4" stroke-linecap="round"><path d="M136 172l-11-7M134 181l-12-2M264 172l11-7M266 181l12-2"/></g></g><g data-p="lids" fill="none" stroke="#2a2030" stroke-width="5" stroke-linecap="round" visibility="hidden"><path d="M133 183c8 8 22 8 30 0M237 183c8 8 22 8 30 0"/></g><g data-p="brows" fill="none" stroke="#8d6a58" stroke-width="5" stroke-linecap="round"><path d="M134 153c8-6 20-6 27-1M266 153c-8-6-20-6-27-1"/></g><g fill="#f3a29a" opacity=".55"><ellipse cx="117" cy="214" rx="17" ry="10"/><ellipse cx="283" cy="214" rx="17" ry="10"/></g><path fill="#e07a78" d="M190 205h20c4 0 5 4 2 7l-9 8c-2 2-4 2-6 0l-9-8c-3-3-2-7 2-7z"/><g stroke="#b9a79c" stroke-width="2.500" stroke-linecap="round"><path d="M96 200l-34-6M96 212l-34 4M304 200l34-6M304 212l34 4"/></g><g class="her" transform="translate(112 112)"><g fill="#ff9dbb"><circle cx="0" cy="-12" r="10"/><circle cx="11.400" cy="-3.700" r="10"/><circle cx="7" cy="9.700" r="10"/><circle cx="-7" cy="9.700" r="10"/><circle cx="-11.400" cy="-3.700" r="10"/></g><circle r="7" fill="#ffd35c"/></g><g class="him"><path fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" d="M112 128l14-16M140 114l12-18M172 106l8-19M206 105l4-20M236 107l10-18M268 113l14-14"/></g><path data-p="lips" fill="none" stroke="#5b3a3f" stroke-width="4" stroke-linecap="round"/><path data-p="mouth" fill="#7c2836"/><path data-p="tongue" fill="#ee8d8d"/></g><g><path fill="#8a4f2a" d="M-900 344h2200v36h-2200z"/><path fill="#a9683b" d="M-900 344h2200v8h-2200z"/><g data-p="bowl"><path fill="#c3452f" d="M40 308h92c-2 24-18 38-46 38s-44-14-46-38z"/><path fill="#fff" d="M36 302h100v9H36z"/><path fill="#ffe0a0" d="M48 296h76l6 8H42z"/><circle cx="106" cy="297" r="9" fill="#fff"/><circle cx="106" cy="297" r="4.500" fill="#f5a83c"/><path fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" d="M68 284c-6-8 6-13 0-22M90 282c-6-8 6-13 0-22"/></g><g data-p="cup"><path fill="#5f8f86" d="M54 304h64l-7 40H61z"/><path fill="#8fbcae" d="M58 304h56l-1 7H59z"/><path fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" d="M78 292c-6-8 6-13 0-22M96 290c-6-8 6-13 0-22"/></g></g></svg>`;
const $ = {}; box.querySelectorAll('[data-p]').forEach(n => { $[n.dataset.p] = n; });
const label = el('label', '', 'Cat'), on = el('input'); on.type = 'checkbox'; on.checked = store.get('cat', true); label.prepend(on);
session.querySelector('.bar').after(box); session.querySelector('.checks').append(label);
on.onchange = () => { store.set('cat', on.checked); wake(); };

/* ---------- mouth shapes from kana: [how open, how wide, how long] ---------- */
const ROW = { a: 'あかさたなはまやらわがざだばぱぁゃゎ', i: 'いきしちにひみりぎじぢびぴぃ', u: 'うくすつぬふむゆるぐずづぶぷぅゅゔ', e: 'えけせてねへめれげぜでべぺぇ', o: 'おこそとのほもよろをごぞどぼぽぉょ' };
const SHAPE = { a: [1, .6], i: [.38, 1], u: [.35, .1], e: [.62, .85], o: [.8, .2] }, VOWEL = {}; for (const v in ROW) for (const c of ROW[v]) VOWEL[c] = v;
function shapes(text) {
  const out = []; let last = [.5, .5];
  for (const raw of text) {
    const c = raw >= 'ァ' && raw <= 'ヴ' ? String.fromCharCode(raw.charCodeAt(0) - 96) : raw;
    if (/[、。！？!?…]/.test(c)) out.push([0, .5, 2.2]);
    else if (c === 'っ') out.push([.06, .5, 1]);
    else if (c === 'ん') out.push([.16, .4, 1]);
    else if (c === 'ー') out.push([...last, 1]);
    else if (/[ゃゅょぁぃぅぇぉ]/.test(c) && out.length) { last = SHAPE[VOWEL[c]]; out[out.length - 1] = [...last, 1]; }
    else if (VOWEL[c]) { last = SHAPE[VOWEL[c]]; if (/[まみむめもばびぶべぼぱぴぷぺぽ]/.test(c)) out.push([0, .5, .3], [...last, .7]); else out.push([...last, 1]); }
    else if (/[一-龯]/.test(c)) out.push([.8, .3, 1], [.45, .8, 1]);
  }
  while (out.length && !out[out.length - 1][0]) out.pop();
  let t = 0; const line = out.map(([o, w, d]) => [t += d, o, w]); return { line, total: t };
}

/* ---------- state ---------- */
let mode = 'idle', say = { line: [], total: 0 }, src = null, from = 0, open = 0, wide = .5, head = 0, blink = 2, running = false, t0 = 0;
addEventListener('act', e => { const d = e.detail; mode = d.state; box.dataset.mode = mode; if (mode === 'talk') { say = shapes(d.say || ''); src = d.src || null; from = performance.now(); } wake(); });
function target(now) {
  if (mode !== 'talk' || !say.total) return [0, .5];
  const T0 = .12, d = src && isFinite(src.duration) ? src.duration : 0; // recordings start and end with a little silence
  const at = d ? (src.currentTime - T0) / Math.max(.3, d - T0 - .3) * say.total : (now - from) / 125;
  if (at < 0 || at >= say.total) return [0, .5];
  const s = say.line.find(x => at < x[0]); return [s[1], s[2]];
}
function mouth(o, w) {
  const x = 14 + w * 14, d = o * 34, y = 226, shut = o < .08;
  $.lips.setAttribute('d', shut ? 'M178 224c4 9 18 9 22 0 4 9 18 9 22 0' : '');
  $.mouth.setAttribute('d', shut ? '' : `M${200 - x} ${y}Q200 ${y - 5} ${200 + x} ${y}Q${200 + x * .9} ${y + d} 200 ${y + d}Q${200 - x * .9} ${y + d} ${200 - x} ${y}Z`);
  $.tongue.setAttribute('d', o < .3 ? '' : `M${200 - x * .55} ${y + d * .78}Q200 ${y + d * .42} ${200 + x * .55} ${y + d * .78}Q200 ${y + d * 1.08} ${200 - x * .55} ${y + d * .78}Z`);
}
function frame(now) {
  if (session.hidden || !on.checked || document.hidden) { running = false; return; }
  const t = (now - t0) / 1000, [o, w] = target(now); open += (o - open) * .38; wide += (w - wide) * .34; mouth(open, wide);
  if (t > blink) { const shut = t < blink + .13; $.lids.setAttribute('visibility', shut ? 'visible' : 'hidden'); $.eyes.setAttribute('visibility', shut ? 'hidden' : 'visible'); if (!shut) blink = t + 2 + Math.random() * 3.5; }
  if (!calm.matches) {
    const a = mode === 'think' ? -6 : mode === 'listen' ? 6 : Math.sin(t * 1.3) * 1.6 + (mode === 'talk' ? Math.sin(t * 5) * 1.3 : 0), y = Math.sin(t * 1.7) * 2 - open * 3; head += (a - head) * .12;
    $.head.setAttribute('transform', `translate(0 ${y.toFixed(2)}) rotate(${head.toFixed(2)} 200 270)`); $.earR.setAttribute('transform', `rotate(${mode === 'listen' ? (9 + Math.sin(t * 9) * 4).toFixed(2) : 0} 280 110)`);
  }
  $.eyes.setAttribute('transform', mode === 'think' ? 'translate(6 -7)' : ''); $.brows.setAttribute('transform', mode === 'think' || mode === 'listen' ? 'translate(0 -6)' : '');
  requestAnimationFrame(frame);
}
const SCARF = { basic: '#263f7d', female: '#c2447a', male: '#2f7a5b', 'far-female': '#d9782a', 'far-male': '#8a2f3c' };
function dress() { box.classList.toggle('boy', U.sex() === 'man'); box.style.setProperty('--scarf', SCARF[document.getElementById('voice').value] || SCARF.basic); const ramen = document.querySelector('[name=scene]:checked')?.value === 'ramen'; $.bowl.style.display = ramen ? '' : 'none'; $.cup.style.display = ramen ? 'none' : ''; }
function wake() { box.hidden = !on.checked; if (running || session.hidden || !on.checked || document.hidden) return; dress(); running = true; t0 = performance.now(); blink = 2; requestAnimationFrame(frame); }
new MutationObserver(wake).observe(session, { attributes: true, attributeFilter: ['hidden'] }); document.addEventListener('visibilitychange', wake); addEventListener('voice', dress);
mouth(0, .5); dress(); wake();
})();
