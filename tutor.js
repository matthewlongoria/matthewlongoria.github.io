/* Field & Signal speaking tutors: the engine shared by Kaiwa, Plática and Causette.
   Each page sets window.TUTOR (language, scenes, names) before loading this file. */
(() => { 'use strict';
const $ = id => document.getElementById(id);
const T = window.TUTOR, SCENES = T.scenes, BASE = T.backend.replace(/\/+$/, '');
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(T.id + '.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(T.id + '.' + k, JSON.stringify(v)); } catch {} } };
let S = null, audioCtx = null, rec = null, voices = [], utter = null;
const synth = window.speechSynthesis;
const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder && (window.AudioContext || window.webkitAudioContext));

/* ---------- small DOM helpers (text only, never HTML from the model) ---------- */
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const btn = (text, fn) => { const b = el('button', 'secondary', text); b.type = 'button'; b.onclick = fn; return b; };
function lines(box, l) {
  const jp = el('p', 'jp', l.jp); jp.lang = T.locale; box.append(jp);
  if (l.kana) { const k = el('p', 'kana', l.kana); k.lang = T.locale; box.append(k); const r = T.romaji ? T.romaji(l.kana) : ''; if (r) box.append(el('p', 'roma', r)); }
  if (l.en) box.append(el('p', 'en', l.en));
}
const msg = (id, text) => { $(id).replaceChildren(...(text ? [el('div', 'msg error', text)] : [])); };
const status = t => { $('status').textContent = t; };
const bottom = () => { $('log').scrollTop = $('log').scrollHeight; };

/* ---------- voice out ---------- */
const rank = v => (v.lang.replace('_', '-') === T.locale ? 8 : 0) + (/natural|neural|premium|online/i.test(v.name) ? 4 : /enhanced/i.test(v.name) ? 3 : 0) + (/google|siri|kyoko|o-ren|nanami|paulina|dalia|audrey|thomas|denise|henri/i.test(v.name) ? 1 : 0);
let cloud = false, turnId = 0;
const player = new Audio(), clips = new Map(); // one player, unlocked by the first tap, so phones let it speak later
let unlocked = false, settle = null;
function unlock() {
  if (unlocked || !cloud || settle) return; unlocked = true;
  player.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQIAAAAAAA=='; player.play().catch(e => { if (e.name === 'NotAllowedError') unlocked = false; });
}
async function cloudClip(text, voice) {
  const key = voice + text; if (clips.has(key)) return clips.get(key);
  const pass = passcode();
  const res = await fetch(BASE + '/speak', { method: 'POST', signal: AbortSignal.timeout(20000), headers: { 'Content-Type': 'application/json', ...(pass && { 'X-Kaiwa-Passcode': encodeURIComponent(pass) }) }, body: JSON.stringify({ lang: T.lang, text, voice }) });
  if (!res.ok) throw new Error('voice');
  const url = URL.createObjectURL(await res.blob()); clips.set(key, url);
  if (clips.size > 60) { const [k, u] = clips.entries().next().value; URL.revokeObjectURL(u); clips.delete(k); }
  return url;
}
// Resolves true when finished, false when interrupted, null when this voice failed and the device voice should step in.
async function cloudSpeak(text, voice) {
  hush(); const id = ++turnId;
  try {
    const url = await cloudClip(text, voice); if (id !== turnId) return false;
    player.src = url; player.preservesPitch = true; player.playbackRate = player.defaultPlaybackRate = $('optSlow').checked ? 0.82 : 1;
    return await new Promise((done, bad) => {
      settle = done; player.onended = () => done(true); player.onerror = bad;
      player.onplaying = () => { player.onpause = () => { if (!player.ended) done(false); }; }; // paused from the lock screen or by a call
      player.play().catch(bad);
    });
  } catch { return id === turnId ? null : false; } finally { if (id === turnId) settle = player.onended = player.onerror = player.onplaying = player.onpause = null; }
}
function loadVoices() {
  voices = synth ? synth.getVoices().filter(v => v.lang.toLowerCase().startsWith(T.lang)).sort((a, b) => rank(b) - rank(a)) : [];
  const want = store.get('voice', '');
  $('voice').replaceChildren(...voices.map(v => { const o = el('option', '', v.name.replace(/ - .*$/, '')); o.value = v.voiceURI; o.selected = v.voiceURI === want; return o; }));
  if (cloud) $('voice').prepend(...[['cloud:female', 'Female, natural'], ['cloud:male', 'Male, natural']].map(([v, t]) => { const o = el('option', '', t); o.value = v; return o; }));
  if (cloud) $('voice').value = [...$('voice').options].some(o => o.value === want) ? want : 'cloud:female';
  $('voiceHelp').hidden = cloud;
  if (!voices.length && !cloud) $('voice').append(el('option', '', `No ${T.language} voice found on this device`));
  $('tryVoice').disabled = !voices.length && !cloud;
}
loadVoices();
if (synth) { synth.addEventListener?.('voiceschanged', loadVoices); }
function hush() { utter = null; turnId++; synth?.cancel(); player.onended = player.onerror = player.onplaying = player.onpause = null; settle?.(false); settle = null; player.pause(); }
async function speak(text) {
  const pick = $('voice').value;
  if (cloud && pick.startsWith('cloud:')) { const said = await cloudSpeak(text, pick.slice(6)); if (said !== null) return said; }
  return deviceSpeak(text);
}
function deviceSpeak(text) {
  return new Promise(done => {
    if (!synth) return done(false);
    hush();
    const u = utter = new SpeechSynthesisUtterance(text);
    u.lang = T.locale; u.rate = $('optSlow').checked ? 0.8 : 1;
    const v = voices.find(x => x.voiceURI === $('voice').value) || voices[0]; if (v) u.voice = v;
    const guard = setTimeout(() => finish(false), 4000 + text.length * 450);
    const finish = ok => { clearTimeout(guard); done(ok && utter === u); };
    u.onend = () => finish(true); u.onerror = () => finish(false);
    synth.speak(u);
  });
}

/* ---------- voice in: record, stop on silence, convert to 16 kHz WAV ---------- */
async function toWav(blob) {
  const buf = await audioCtx.decodeAudioData(await blob.arrayBuffer());
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(buf.duration * 16000)), 16000);
  const src = off.createBufferSource(); src.buffer = buf; src.connect(off.destination); src.start();
  const pcm = (await off.startRendering()).getChannelData(0), out = new DataView(new ArrayBuffer(44 + pcm.length * 2));
  const tag = (o, s) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
  tag(0, 'RIFF'); out.setUint32(4, 36 + pcm.length * 2, true); tag(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, 16000, true); out.setUint32(28, 32000, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); tag(36, 'data'); out.setUint32(40, pcm.length * 2, true);
  for (let i = 0; i < pcm.length; i++) out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 32767, true);
  const bytes = new Uint8Array(out.buffer); let s = '';
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(s);
}
async function listen() {
  const mine = S;
  if (!mine || mine.busy || rec) return;
  hush(); msg('error', '');
  const r = rec = { stream: null, recorder: null, cancelled: false, heard: false };
  $('mic').textContent = 'Stop'; $('mic').classList.add('live'); status('Opening the microphone…');
  try {
    r.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    if (r.cancelled || S !== mine) return release(r);
    await audioCtx.resume();
    const node = audioCtx.createAnalyser(), src = audioCtx.createMediaStreamSource(r.stream), data = new Float32Array(1024);
    node.fftSize = 1024; src.connect(node); r.src = src;
    const chunks = []; r.recorder = new MediaRecorder(r.stream);
    r.recorder.ondataavailable = e => e.data.size && chunks.push(e.data);
    r.recorder.onstop = async () => {
      const type = r.recorder.mimeType; release(r);
      if (r.cancelled || S !== mine) return;
      if (!r.heard) return status("I didn't hear anything. Tap Speak to try again.");
      await heard(mine, new Blob(chunks, { type }));
    };
    r.recorder.start(250); status('Listening. Stops when you pause.');
    const began = performance.now(); let last = began, floor = 0.006;
    r.timer = setInterval(() => {
      node.getFloatTimeDomainData(data);
      const rms = Math.sqrt(data.reduce((a, v) => a + v * v, 0) / data.length), now = performance.now();
      const gate = Math.max(0.012, floor * 3);
      if (rms > gate) { last = now; r.heard = true; } else floor = floor * 0.95 + rms * 0.05;
      $('level-bar').style.width = Math.min(100, rms * 500) + '%';
      if ((r.heard && now - last > 1700) || (!r.heard && now - began > 9000) || now - began > 29000) stopRec(r);
    }, 60);
  } catch (e) {
    release(r); if (S !== mine) return;
    $('optHands').checked = false; status('');
    msg('error', e.name === 'NotAllowedError' ? 'Microphone access is blocked. Allow it in your browser settings, or type instead.' : 'No microphone could be opened. You can type instead.');
  }
}
function stopRec(r) { clearInterval(r.timer); if (r.recorder?.state === 'recording') r.recorder.stop(); else { r.cancelled = true; release(r); status(''); } }
function release(r) {
  clearInterval(r.timer); r.src?.disconnect(); r.stream?.getTracks().forEach(t => t.stop());
  if (rec === r) { rec = null; $('mic').textContent = 'Speak'; $('mic').classList.remove('live'); $('level-bar').style.width = 0; }
}
async function heard(mine, blob) {
  setBusy(true, 'Working out what you said…');
  try {
    const { text } = await api('/transcribe', { audio: await toWav(blob) });
    if (S !== mine) return;
    setBusy(false);
    if (!text) return status("I couldn't make that out. Try again a little slower.");
    await say(text);
  } catch (e) { if (S === mine) fail(e); }
}

/* ---------- backend ---------- */
async function api(path, body) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 45000);
  try {
    const res = await fetch(BASE + path, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', ...(passcode() && { 'X-Kaiwa-Passcode': encodeURIComponent(passcode()) }) }, body: JSON.stringify({ lang: T.lang, ...body }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.message || 'The tutor had a problem. Please try again.'), { code: data.error });
    return data;
  } catch (e) {
    if (e.code) throw e;
    if (e.name === 'AbortError') throw new Error('The tutor took too long to answer. Please try again.');
    if (e instanceof TypeError) throw new Error("Couldn't reach the tutor. Check your connection and try again.");
    throw e;
  } finally { clearTimeout(t); }
}
function setBusy(b, text = '') { if (S) S.busy = b; $('mic').disabled = b || !canRecord; $('typing').querySelector('button').disabled = b; $('hints').querySelectorAll('button').forEach(x => x.disabled = b); status(text); }
// One passcode for all the tutors, remembered in this browser.
let locked = false;
function passcode(v) { try { if (v !== undefined) localStorage.setItem('tutors.pass', v); return localStorage.getItem('tutors.pass') || ''; } catch { return ''; } }
function askPass(text) { $('passWrap').hidden = false; msg('setupError', text); $('pass').focus(); }
function fail(e) {
  setBusy(false); $('optHands').checked = false;
  if (e.code === 'passcode' || e.code === 'guesses') { passcode(''); finish(true); askPass(e.message); return; }
  msg('error', e.message);
}

/* ---------- memory: kept in this browser, summarised to the tutor ---------- */
const MEM = { on: true, facts: [], fixes: [] };
const mem = () => { const m = { ...MEM, ...store.get('mem', {}) }; return { on: m.on !== false, facts: [].concat(m.facts), fixes: [].concat(m.fixes) }; };
function editMem(fn) { const m = mem(); fn(m); store.set('mem', m); drawMem(); }
function addFact(m, text) {
  const t = text.trim().replace(/\.$/, '').slice(0, 100); if (!t) return;
  const same = f => f.toLowerCase() === t.toLowerCase() || (/^name is /i.test(t) && /^name is /i.test(f));
  m.facts = [t, ...m.facts.filter(f => !same(f))].slice(0, 20);
}
// Learned things are only kept once the learner moves on, so "Not what I said" can still undo them.
function keep(s) {
  const p = s?.pending; if (!p) return; s.pending = null; if (!mem().on) return;
  editMem(m => {
    if (p.remember) addFact(m, p.remember);
    if (p.fix) { const i = m.fixes.findIndex(f => f.jp === p.fix.jp), old = i >= 0 ? m.fixes.splice(i, 1)[0] : { n: 0 }; m.fixes = [{ ...p.fix, said: p.said, n: old.n + 1, ok: 0 }, ...m.fixes].slice(0, 40); }
    const hit = p.used && m.fixes.find(f => f.jp === p.used.jp);
    if (hit && !s.credited.has(hit.jp)) { s.credited.add(hit.jp); hit.ok += 1; if (hit.ok >= 2) m.fixes = m.fixes.filter(f => f !== hit); } // right in two sessions: learned
  });
}
function recall() {
  const m = mem(); if (!m.on) return { facts: [], practice: [] };
  return { facts: m.facts.slice(0, 12), practice: [...m.fixes].sort((a, b) => (b.n - b.ok) - (a.n - a.ok)).slice(0, 4) };
}
let sure = false;
function drawMem() {
  const m = mem(), n = m.facts.length, k = m.fixes.length; $('optMem').checked = m.on;
  $('memNote').textContent = !m.on ? 'Memory is off.' : n || k ? `${T.partner} remembers ${n} ${n === 1 ? 'thing' : 'things'} about you and ${k} ${k === 1 ? 'phrase' : 'phrases'} to practice.` : T.partner + ' will remember what you share and the mistakes you make.';
  const row = (body, fn) => { const li = el('li', 'memrow'); li.append(body, btn('Forget', fn)); return li; }, none = t => el('li', 'small', t);
  $('factList').replaceChildren(...(n ? m.facts.map(f => row(el('p', '', f), () => editMem(x => { x.facts = x.facts.filter(y => y !== f); }))) : [none('Nothing yet.')]));
  $('fixList').replaceChildren(...(k ? m.fixes.map(f => { const d = el('div'); lines(d, f); if (f.note) d.append(el('p', 'small', f.note)); return row(d, () => editMem(x => { x.fixes = x.fixes.filter(y => y.jp !== f.jp); })); }) : [none('Corrections from your sessions show up here, and drop off once you get them right in two sessions.')]));
  sure = false; $('memClear').textContent = 'Forget everything';
}

/* ---------- conversation ---------- */
async function nextTurn() {
  const mine = S; setBusy(true, T.partner + ' is thinking…'); msg('error', ''); $('hintBtn').hidden = $('hints').hidden = true;
  let t;
  try {
    t = await api('/chat', { scene: S.scene, level: S.level, memory: { facts: S.memory.facts, practice: S.memory.practice.map(f => ({ jp: f.jp, said: f.said, note: f.note })) }, messages: S.turns.map(x => ({ role: x.role, content: x.jp })) });
  } catch (e) {
    if (S !== mine) return;
    // take the unanswered message back so it can be resent
    const last = S.turns.at(-1); if (last?.role === 'user') { S.turns.pop(); last.node.remove(); $('text').value = last.jp; }
    return fail(e);
  }
  if (S !== mine) return;
  const you = S.turns.at(-1);
  if (you?.role === 'user') S.pending = { fix: t.correction, said: you.jp, remember: t.remember, used: t.correction ? null : S.memory.practice[(t.used || 0) - 1] };
  if (t.correction && you?.role === 'user') {
    you.fix = t.correction; const f = el('div', 'fix'); f.append(el('p', 'label', 'More natural')); lines(f, t.correction);
    if (t.correction.note) f.append(el('p', 'why', t.correction.note));
    const m = el('div', 'mini'); m.append(btn('Hear it', () => speak(t.correction.jp)), saveBtn(t.correction)); f.append(m); you.node.append(f);
  }
  const node = el('div', 'turn'), b = el('div', 'bubble'), m = el('div', 'mini'); lines(b, t.reply);
  const en = btn('English', () => { node.classList.toggle('open'); }); en.className += ' en-btn';
  m.append(btn('Replay', () => speak(t.reply.jp)), en, saveBtn(t.reply)); node.append(b, m); $('log').append(node);
  S.turns.push({ role: 'assistant', jp: t.reply.jp, node }); bottom();
  $('hints').replaceChildren(...t.hints.map(h => { const x = btn('', () => say(h.jp, h)); lines(x, h); return x; }));
  $('hintBtn').hidden = !t.hints.length; $('hintBtn').setAttribute('aria-expanded', 'false');
  setBusy(false, canRecord ? 'Your turn.' : 'Your turn. Type a reply.');
  const ok = await speak(t.reply.jp);
  if (ok && S === mine && !S.busy && $('optHands').checked && !$('text').value) listen();
}
async function say(text, known) {
  text = text.trim(); if (!S || S.busy || !text) return;
  if (rec) { rec.cancelled = true; stopRec(rec); }
  hush(); keep(S);
  $('log').querySelectorAll('.redo').forEach(x => x.remove());
  const node = el('div', 'turn you'), b = el('div', 'bubble'); lines(b, known || { jp: text }); node.append(b);
  const mine = { role: 'user', jp: text, node };
  const m = el('div', 'mini redo'); m.append(btn('Not what I said', () => redo(mine))); node.append(m);
  $('log').append(node); S.turns.push(mine); $('text').value = ''; bottom();
  await nextTurn();
}
function redo(turn) {
  if (!S || S.busy) return; const i = S.turns.indexOf(turn); if (i < 0) return;
  hush(); if (rec) { rec.cancelled = true; stopRec(rec); }
  S.pending = null; S.turns.splice(i).forEach(t => t.node.remove()); $('hintBtn').hidden = $('hints').hidden = true;
  $('text').value = turn.jp; status('Fix the text and send it, or tap Speak again.'); $('text').focus();
}

/* ---------- saved phrases and recap ---------- */
const saved = () => store.get('saved', []);
function saveBtn(l) {
  const has = () => saved().some(x => x.jp === l.jp), b = btn('', () => { const s = saved(); store.set('saved', has() ? s.filter(x => x.jp !== l.jp) : [{ jp: l.jp, kana: l.kana, en: l.en }, ...s].slice(0, 300)); draw(); });
  const draw = () => { b.textContent = has() ? 'Saved' : 'Save'; b.setAttribute('aria-pressed', has()); }; draw(); return b;
}
function showRecap(title, text, items) {
  $('setup').hidden = $('session').hidden = true; $('recap').hidden = false; $('recapTitle').textContent = title; $('recapText').textContent = text;
  $('recapList').replaceChildren(...items.map(l => { const li = el('li'); if (l.said) { const p = el('p', 'small', 'You said: ' + l.said); li.append(p); } lines(li, l); if (l.note) li.append(el('p', 'small', l.note)); const m = el('div', 'mini'); m.append(btn('Hear it', () => speak(l.jp)), saveBtn(l)); li.append(m); return li; }));
  $('recapTitle').focus();
}
function finish(quiet) {
  const old = S; keep(old); S = null; hush(); if (rec) { rec.cancelled = true; stopRec(rec); }
  $('session').hidden = true;
  if (quiet) { $('setup').hidden = false; return; }
  const mine = old.turns.filter(t => t.role === 'user'), fixes = mine.filter(t => t.fix).map(t => ({ ...t.fix, said: t.jp }));
  const n = mine.length + (mine.length === 1 ? ' reply' : ' replies');
  showRecap('Session recap', fixes.length ? `You gave ${n}. Practice these out loud:` : mine.length ? `You gave ${n}, with no corrections.` : 'No replies this time.', fixes);
}

/* ---------- wiring ---------- */
$('scenes').append(...SCENES.map(([id, jp, en], i) => { const l = el('label'), r = el('input'), s = el('span'), b = el('b', '', jp); r.type = 'radio'; r.name = 'scene'; r.value = id; r.checked = i === 0; b.lang = T.locale; s.append(b, en); l.append(r, s); return l; }));
$('scenes').onchange = e => { $('customWrap').hidden = e.target.value !== 'custom'; };
$('handsWrap').hidden = $('mic').hidden = !canRecord;
const opts = { optKana: 0, optRoma: 1, optEn: 0, optSlow: 1, optHands: 0 };
const applyOpts = () => { const c = $('session').classList; c.toggle('hide-kana', !$('optKana').checked); c.toggle('hide-roma', !$('optRoma').checked); c.toggle('hide-en', !$('optEn').checked); };
for (const id in opts) { $(id).checked = store.get(id, Boolean(opts[id])); $(id).onchange = () => { store.set(id, $(id).checked); applyOpts(); }; }
document.querySelectorAll('.kanaOnly').forEach(x => { x.hidden = !T.romaji; });
applyOpts(); $('level').value = store.get('level', 'first');
$('setup').onsubmit = e => {
  e.preventDefault(); msg('setupError', '');
  const sc = SCENES.find(s => s[0] === document.querySelector('[name=scene]:checked').value), scene = sc[0] === 'custom' ? $('custom').value.trim() : sc[3];
  if (!scene) { msg('setupError', 'Describe your scene first.'); $('custom').focus(); return; }
  if (locked && !passcode() && !$('pass').value.trim()) { askPass('Enter the passcode to start talking.'); return; }
  if ($('pass').value.trim()) { passcode($('pass').value.trim()); $('pass').value = ''; $('passWrap').hidden = true; }
  store.set('level', $('level').value);
  // phones only allow sound and audio processing that begin from a tap, so unlock both here
  const AC = window.AudioContext || window.webkitAudioContext; if (AC && !audioCtx) audioCtx = new AC(); audioCtx?.resume();
  if (synth) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }
  const memory = recall(), again = sc[0] === 'chat' && memory.facts.length;
  S = { scene: again ? 'Friendly catch-up between two people who already know each other. ' + T.again : scene, level: $('level').value, turns: [], busy: false, memory, pending: null, credited: new Set() };
  $('log').replaceChildren(); $('sceneTitle').textContent = sc[2]; $('shopA').textContent = sc[1]; $('setup').hidden = true; $('session').hidden = false; $('sceneTitle').focus(); msg('error', '');
  nextTurn();
};
$('mic').onclick = () => rec ? stopRec(rec) : listen();
$('typing').onsubmit = e => { e.preventDefault(); say($('text').value); };
$('hintBtn').onclick = () => { const open = $('hints').hidden; $('hints').hidden = !open; $('hintBtn').setAttribute('aria-expanded', open); };
$('end').onclick = () => finish(false);
window.tutorSpeak = speak; // used by the letters note and Kaiwa's writing tab
$('voice').onchange = () => { store.set('voice', $('voice').value); speak(T.sample); };
$('tryVoice').onclick = () => speak(T.sample);
$('hearName').onclick = () => speak(T.word);
fetch(BASE + '/').then(r => r.json()).then(d => { cloud = d.voices === true; loadVoices(); locked = d.passcode === true; $('passWrap').hidden = !locked || Boolean(passcode()); }).catch(() => {});
addEventListener('click', unlock, { capture: true }); addEventListener('keydown', unlock, { capture: true });
drawMem();
$('showMem').onclick = () => { drawMem(); $('setup').hidden = true; $('memory').hidden = false; $('memTitle').focus(); };
$('memBack').onclick = () => { $('memory').hidden = true; $('setup').hidden = false; };
$('optMem').onchange = () => editMem(m => { m.on = $('optMem').checked; });
$('addFact').onsubmit = e => { e.preventDefault(); editMem(m => addFact(m, $('factText').value)); $('factText').value = ''; };
$('memClear').onclick = () => { if (!sure) { sure = true; $('memClear').textContent = 'Tap again to delete it all'; return; } editMem(m => { m.facts = []; m.fixes = []; }); };
$('again').onclick = () => { hush(); $('recap').hidden = true; $('setup').hidden = false; };
$('showSaved').onclick = () => { const s = saved(); showRecap('Saved phrases', s.length ? '' : 'Nothing saved yet. Tap Save under a phrase while you practice.', s); };
addEventListener('pagehide', () => { keep(S); hush(); if (rec) { rec.cancelled = true; stopRec(rec); } });
})();
