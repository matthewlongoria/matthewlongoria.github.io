/* Field & Signal speaking tutors: the engine shared by Kaiwa, Plática, Causette, Papo and Sermo.
   Each page sets window.TUTOR (language, scenes, names) before loading this file. */
(() => { 'use strict';
const $ = id => document.getElementById(id);
const T = window.TUTOR, SCENES = T.scenes, BASE = T.backend.replace(/\/+$/, '');
// Nobody makes a Latin voice, so Sermo has an Italian one read respelled words: T.voiceLocale picks it, T.say respells.
const HOME = T.voiceLocale || T.locale, READER = T.reader || T.language, voiced = t => (T.say ? T.say(t) : t);
// Speakers from a second region sit in the same list as the main ones, as far-female and far-male. With one picked, the partner talks that way and everything is read in that voice.
if (T.also?.people) for (const k in T.also.people) T.people['far-' + k] = T.also.people[k];
const region = () => (who().startsWith('far-') ? T.also : null), side = () => who().replace('far-', ''), sample = () => (region()?.sample || T.sample);
const act = (state, say, src) => dispatchEvent(new CustomEvent('act', { detail: { state, say, src } })); // for the animal in pal.js
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(T.id + '.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(T.id + '.' + k, JSON.stringify(v)); } catch {} } };
let S = null, audioCtx = null, rec = null, voices = [], utter = null;
const synth = window.speechSynthesis;
const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder && (window.AudioContext || window.webkitAudioContext));

/* ---------- small DOM helpers (text only, never HTML from the model) ---------- */
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const btn = (text, fn) => { const b = el('button', 'secondary', text); b.type = 'button'; b.onclick = fn; return b; };
function lines(box, l) {
  const jp = el('p', 'jp', l.jp); jp.lang = T.locale; if (box.className === 'bubble' || box.className === 'fix') T.mark?.(jp); box.append(jp);
  if (l.kana) { const k = el('p', 'kana', l.kana); k.lang = T.locale; box.append(k); const r = T.romaji ? T.romaji(l.kana) : ''; if (r) box.append(el('p', 'roma', r)); }
  if (l.en) box.append(el('p', 'en', l.en));
}
const msg = (id, text) => { $(id).replaceChildren(...(text ? [el('div', 'msg error', text)] : [])); };
const status = t => { $('status').textContent = t; };
const bottom = () => { $('log').scrollTop = $('log').scrollHeight; };

/* ---------- voice out ---------- */
// Apple's older novelty voices (Eddy, Flo and friends) speak many languages, but sound like robots
const nick = v => v.name.replace(/\s*\(.*$/, '').trim(), robot = v => /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i.test(v.name);
const MEN = /\b(juan|jorge|diego|carlos|thomas|nicolas|jacques|hattori|otoya|keita|ichiro|felipe|joaquim|daniel|antonio|pablo|raul|claude|paul|jean|luca|duarte|cosimo|paolo|giuseppe|antoine|thierry|henri|remy|alonso|eddy|reed|rocko|grandpa)\b/i, WOMEN = /\b(paulina|m[oó]nica|ang[eé]lica|marisol|isabela|soledad|francisca|am[eé]lie|chantal|audrey|aur[eé]lie|marie|kyoko|o-ren|luciana|joana|catarina|fernanda|maria|flo|grandma|sandy|shelley|denise|nanami|dalia|sylvie|sabina|hortense|haruka|ayumi|helena|laura|thalita|paloma|alice|raquel|federica|elsa|emma|isabella|paola|bianca)\b/i;
const sex = v => WOMEN.test(v.name) ? 'woman' : MEN.test(v.name) ? 'man' : '';
const rank = v => (robot(v) ? -4 : 0) + (v.lang.replace('_', '-') === HOME ? 8 : 0) + (/natural|neural|premium|online/i.test(v.name) ? 4 : /enhanced/i.test(v.name) ? 3 : 0) + (T.near?.includes(v.lang.replace('_', '-')) ? 5 : 0) + (/luciana|francisca|google|siri|kyoko|o-ren|nanami|paulina|dalia|audrey|thomas|denise|henri/i.test(v.name) ? 1 : 0);
// natural voices (Azure) need the passcode; the basic voice is the best one this device has, and is free
let cloud = false, locked = false, turnId = 0, langs = [];
const closed = () => langs.length > 0 && !langs.includes(T.lang); // the AI side of a new language can arrive after its page
const hasLang = l => langs.includes(l), sameLocale = (v, l) => v.lang.replace('_', '-').toLowerCase() === l.toLowerCase();
// which accent a second variety, such as Québec French, will be heard in
// the device voice in use: the one picked under "iPhone voices", or the best match
const idOf = v => v.voiceURI || v.name;
function chosen(locale) {
  const pool = locale ? voices.filter(v => sameLocale(v, locale)) : voices, want = store.get(locale ? 'dev2' : 'dev', '');
  return pool.find(v => idOf(v) === want) || pool[0] || (locale ? chosen() : voices[0]);
}
const accent = a => cloud && !locked && who() !== 'basic' && hasLang(a.lang) ? 'natural' : voices.some(v => sameLocale(v, a.locale)) ? 'device' : '';
const who = () => $('voice').value || 'basic', partner = () => T.people[who()];
const player = new Audio(), clips = new Map(); // one player, unlocked by the first tap, so phones let it speak later
let unlocked = false, settle = null;
function unlock() {
  if (unlocked || !cloud || settle) return; unlocked = true;
  player.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQIAAAAAAA=='; player.play().catch(e => { if (e.name === 'NotAllowedError') unlocked = false; });
}
async function cloudClip(text, voice, style, lang) {
  const key = lang + voice + style + text; if (clips.has(key)) return clips.get(key);
  const pass = passcode();
  const res = await fetch(BASE + '/speak', { method: 'POST', signal: AbortSignal.timeout(20000), headers: { 'Content-Type': 'application/json', ...(pass && { 'X-Kaiwa-Secret': encodeURIComponent(pass) }) }, body: JSON.stringify({ lang, text, voice, style }) });
  if (res.status === 401) { passcode(''); locked = true; loadVoices(); }
  if (!res.ok) { barNote = 'Not answering right now, so you hear the basic voice.'; drawVoice(); throw new Error('voice'); }
  if (barNote) { barNote = ''; drawVoice(); }
  const url = URL.createObjectURL(await res.blob()); clips.set(key, url);
  if (clips.size > 60) { const [k, u] = clips.entries().next().value; URL.revokeObjectURL(u); clips.delete(k); }
  return url;
}
// Resolves true when finished, false when interrupted, null when this voice failed and the device voice should step in.
async function cloudSpeak(text, voice, style, lang, shown) {
  hush(); const id = ++turnId;
  try {
    const url = await cloudClip(text, voice, style, lang); if (id !== turnId) return false;
    player.src = url; player.preservesPitch = true; player.playbackRate = player.defaultPlaybackRate = $('optSlow').checked ? 0.82 : 1;
    return await new Promise((done, bad) => {
      settle = done; player.onended = () => done(true); player.onerror = bad;
      player.onplaying = () => { act('talk', shown, player); player.onpause = () => { if (!player.ended) done(false); }; }; // paused from the lock screen or by a call
      player.play().catch(bad);
    });
  } catch { return id === turnId ? null : false; } finally { if (id === turnId) { act('idle'); settle = player.onended = player.onerror = player.onplaying = player.onpause = null; } }
}
function loadVoices() {
  voices = synth ? synth.getVoices().filter(v => v.lang.toLowerCase().startsWith(HOME.slice(0, 2))).sort((a, b) => rank(b) - rank(a)) : [];
  const open = cloud && !locked, want = String(store.get('voice', '')).replace('cloud:', ''), opt = (v, t) => { const o = el('option', '', t); o.value = v; return o; };
  const natural = [['female', 'woman'], ['male', 'man']].map(([v, t]) => opt(v, `${T.people[v]} (${t})${locked ? ', needs passcode' : ''}`));
  if (cloud && T.also?.people && hasLang(T.also.lang)) { const g = el('optgroup'); g.label = T.also.name; g.append(...[['female', 'woman'], ['male', 'man']].map(([v, t]) => opt('far-' + v, `${T.also.people[v]} (${t})${locked ? ', needs passcode' : ''}`))); natural.push(g); }
  $('voice').replaceChildren(...(cloud ? natural : []), opt('basic', `${T.people.basic} (basic)` + (voices.length ? '' : ', none on this device')));
  $('voice').value = cloud && [...$('voice').options].some(o => o.value === want) ? want : cloud && want.startsWith('far-') ? want.replace('far-', '') : want || !open ? 'basic' : 'female'; // a speaker who has left falls back to the main one
  drawVoice(); drawPick();
}
function drawVoice() {
  const basic = who() === 'basic'; $('passWrap').hidden = basic || !locked;
  $('tryVoice').disabled = basic ? !voices.length : locked;
  drawBar();
  document.querySelectorAll('[data-partner]').forEach(x => { x.textContent = partner(); }); if ($('memNote').textContent) drawMem();
}
// The bar above the tabs picks the voice for the whole app, and always says whose voice you hear, and whether the natural ones are locked on this device.
const bar = $('voicebar'); let barNote = '';
{ const see = btn('Show', () => { const hide = $('pass').type === 'text'; $('pass').type = hide ? 'password' : 'text'; see.textContent = hide ? 'Show' : 'Hide'; }); see.id = 'seePass'; $('unlock').before(see); }
const barText = el('p'), barBtn = btn('', () => {});
/* ---------- the voices this phone or computer shares with websites ---------- */
const UA = navigator.userAgent, DEVICE = /iPhone/.test(UA) ? 'iPhone' : /iPad/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(UA) ? 'Android' : /Macintosh/.test(UA) ? 'Mac' : /Windows/.test(UA) ? 'PC' : 'Device', APPLE = /iPhone|iPad/.test(DEVICE);
const PLACE = { 'es-MX': 'Mexico', 'es-US': 'United States', 'es-ES': 'Spain', 'es-419': 'Latin America', 'es-AR': 'Argentina', 'es-CO': 'Colombia', 'es-CL': 'Chile', 'fr-FR': 'France', 'fr-CA': 'Québec', 'fr-BE': 'Belgium', 'fr-CH': 'Switzerland', 'pt-BR': 'Brazil', 'pt-PT': 'Portugal', 'ja-JP': 'Japan', 'it-IT': 'Italy', 'it-CH': 'Switzerland' };
const pickBtn = btn(`${DEVICE} voices`, () => { pickBox.hidden = !pickBox.hidden; pickBtn.setAttribute('aria-expanded', !pickBox.hidden); drawPick(); }), pickBox = el('div', 'vpick'); pickBox.id = 'voicePick'; pickBox.hidden = true;
pickBtn.setAttribute('aria-expanded', 'false'); pickBtn.setAttribute('aria-controls', 'voicePick'); $('passWrap').before(barText, pickBtn, barBtn); bar.append(pickBox);
function drawPick() {
  pickBtn.hidden = !synth; if (pickBox.hidden) return; const groups = new Map(), at = v => v.lang.replace('_', '-');
  voices.forEach(v => { const k = at(v); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(v); });
  const mine = v => { const far = T.also?.locale && sameLocale(v, T.also.locale); return { far, on: far ? chosen(T.also.locale) === v : who() === 'basic' && chosen() === v }; };
  const row = ([k, list]) => { const d = el('div'), c = el('div', 'chips'); d.append(el('h3', '', PLACE[k] || k));
    c.append(...list.map(v => { const b = btn(nick(v), () => { const { far } = mine(v); store.set(far ? 'dev2' : 'dev', idOf(v)); if (!far) { barNote = ''; pickVoice('basic'); } drawPick(); deviceSpeak(voiced(far ? T.also.sample : T.sample), far ? T.also.locale : '', v); dispatchEvent(new Event('voice')); }), s = [sex(v), robot(v) ? 'robotic' : ''].filter(Boolean).join(', '); if (s) b.append(el('span', '', s)); b.setAttribute('aria-pressed', Boolean(mine(v).on)); return b; })); d.append(c); return d; };
  const first = k => (k === HOME ? 0 : k === T.also?.locale ? 1 : T.near?.includes(k) ? 2 : 3);
  const help = el('details'); help.append(el('summary', '', APPLE ? 'Where’s Siri’s voice?' : 'Missing a voice?'));
  if (APPLE) help.append(el('p', '', `Apple keeps Siri’s voice, and any voice you download, away from websites. These are the ones it shares.`), el('p', '', `You can still have your ${DEVICE} read the words on this page in a Siri voice. In Settings, open Accessibility, then Read & Speak (Spoken Content on older versions). Turn on Speak Selection and choose the voice there. Then select any words here and tap Speak.`));
  else help.append(el('p', '', DEVICE === 'Android' ? `In Settings, search for Text-to-speech, open the Google engine and install ${READER} voice data.` : DEVICE === 'PC' ? 'Open this page in Microsoft Edge to get its Natural voices.' : `Install more ${READER} voices in your system settings, then reopen the browser. Chrome shows downloaded voices that Safari may hide.`));
  pickBox.replaceChildren(el('p', '', voices.length ? (T.reader ? `No phone or computer comes with a ${T.language} voice, so these ${T.reader} ones read it. ` : '') + 'Free, and no passcode. Tap one to hear it and use it.' : `No ${READER} voice was found on this device.`), ...[...groups].sort((a, b) => first(a[0]) - first(b[0])).map(row), help);
}
function drawBar() {
  const basic = who() === 'basic', shut = !basic && locked; barText.replaceChildren(basic ? `The free basic voice${voices.length ? ` (${nick(chosen())})` : ''}.` : shut ? 'Locked. Enter the passcode to hear this voice.' : `Natural voice${region() && !region().note ? ' from ' + T.also.name : ''}.${region()?.note ? ' ' + T.also.note : ''}`, barNote ? ' ' + barNote : ''); bar.classList.toggle('shut', shut);
  barBtn.hidden = !cloud || (basic && !locked); barBtn.textContent = basic ? 'Unlock natural voices' : shut ? 'Use the free voice' : 'Lock';
  barBtn.onclick = () => { hush(); barNote = '';
    if (basic) { pickVoice('female'); if (locked) { $('pass').focus(); } }
    else { if (!shut) { passcode(''); locked = true; clips.forEach(u => URL.revokeObjectURL(u)); clips.clear(); } store.set('voice', 'basic'); loadVoices(); } };
}
function pickVoice(v) { $('voice').value = v; store.set('voice', v); msg('passError', ''); drawVoice(); dispatchEvent(new Event('voice')); }
loadVoices();
if (synth) { synth.addEventListener?.('voiceschanged', loadVoices); addEventListener('pageshow', loadVoices); }
function hush() { utter = null; turnId++; synth?.cancel(); player.onended = player.onerror = player.onplaying = player.onpause = null; settle?.(false); settle = null; player.pause(); }
// Words with two readings are sent in kana, so the voice says what the screen shows.
const TWO = '明日=あした 昨日=きのう 一昨日=おととい 今日=きょう 私=わたし 何時=なんじ 何人=なんにん 何の=なんの 何で=なんで 四=よん 七=なな 九=きゅう 一人=ひとり 二人=ふたり 一つ=ひとつ 二つ=ふたつ 三つ=みっつ 家=いえ 家=うち 上手=じょうず 下手=へた 大人=おとな 一日=いちにち 一日=ついたち 他=ほか 後=あと 市場=いちば 人気=にんき 生=なま 辛い=からい 方=ほう 方=かた 空いて=あいて 空いて=すいて 開く=あく 開く=ひらく 止める=とめる 入って=はいって 行って=いって 三本=さんぼん 三匹=さんびき 来ました=きました 十分=じゅっぷん 開きます=あきます 開きません=あきません 二十歳=はたち 十匹=じゅっぴき 二晩=ふたばん 辛すぎ=からすぎ 辛くない=からくない 明後日=あさって 何が=なにが 何を=なにを 三階=さんがい 米=こめ 角=かど 後で=あとで 「押」=「おす」 「引」=「ひく」 「開」=「ひらく」 「閉」=「とじる」 八分=はちぶ 入れます=はいれます 何分=なんぷん 三〇五=さんまるご 五〇二=ごまるに 何に=なにに'.split(' ').map(x => x.split('='));
function spoken(text, kana) { if (!kana) return text; const k = kana.replace(/[\s、。]/g, ''); for (const [w, r] of TWO) if (text.includes(w) && k.includes(r)) text = text.replaceAll(w, r); return text; }
// style: 'letter' for one letter or word (and the page's T.plain phrases), 'phrase' for fixed phrases, nothing for conversation
// alt: a second variety to speak in, { lang, locale }. Saved phrases remember theirs.
async function speak(text, kana, style, alt) {
  if (alt === undefined && T.also?.locale && saved().some(x => x.jp === text && x.v === T.also.lang)) alt = T.also;
  if (style === 'phrase' && T.plain?.includes(text)) style = 'letter';
  if (alt === undefined) alt = region();
  const pick = who(), far = Boolean(alt) && !hasLang(alt.lang), shown = kana || text; text = voiced(spoken(text, kana));
  if (far) return deviceSpeak(text, alt.locale);
  if (cloud && locked && pick !== 'basic') { hush(); msg('passError', `${partner()} is locked. Enter the passcode, or tap “Use the free voice.”`); bar.scrollIntoView({ block: 'center' }); $('pass').focus({ preventScroll: true }); return false; }
  if (cloud && !locked && pick !== 'basic') { const said = await cloudSpeak(text, alt?.side || (alt?.person && !region() ? 'male' : side()), style, alt ? alt.lang : T.lang, shown); if (said !== null) return said; }
  return deviceSpeak(text, alt?.locale, null, shown);
}
function deviceSpeak(text, locale, voice, shown) {
  return new Promise(done => {
    if (!synth) return done(false);
    hush();
    const u = utter = new SpeechSynthesisUtterance(text);
    const v = voice || chosen(locale); if (v) u.voice = v;
    u.lang = v ? v.lang.replace('_', '-') : locale || HOME; u.rate = $('optSlow').checked ? 0.8 : 1;
    const guard = setTimeout(() => finish(false), 4000 + text.length * 450);
    const finish = ok => { clearTimeout(guard); if (utter === u) act('idle'); done(ok && utter === u); };
    u.onstart = () => { if (utter === u) act('talk', shown || text); }; u.onend = () => finish(true); u.onerror = () => finish(false);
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
// phones only allow sound and audio processing that begin from a tap
function wake() { const AC = window.AudioContext || window.webkitAudioContext; if (AC && !audioCtx) audioCtx = new AC(); audioCtx?.resume(); }
function listen() {
  const mine = S; if (!mine || mine.busy || rec) return; msg('error', '');
  return record({ button: $('mic'), idle: 'Speak', meter: true, status, live: () => S === mine, done: blob => heard(mine, blob),
    error: t => { $('optHands').checked = false; status(''); msg('error', t + ' You can type instead.'); } });
}
// One recording at a time, for the chat or for a phrase: job says which button, where to write, and what to do with the sound.
async function record(job) {
  hush(); wake();
  const r = rec = { job, stream: null, recorder: null, cancelled: false, heard: false };
  job.button.textContent = 'Stop'; job.button.classList.add('live'); job.status('Opening the microphone…');
  try {
    r.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    if (r.cancelled || !job.live()) return release(r);
    await audioCtx.resume();
    const node = audioCtx.createAnalyser(), src = audioCtx.createMediaStreamSource(r.stream), data = new Float32Array(1024);
    node.fftSize = 1024; src.connect(node); r.src = src;
    const chunks = []; r.recorder = new MediaRecorder(r.stream);
    r.recorder.ondataavailable = e => e.data.size && chunks.push(e.data);
    r.recorder.onstop = async () => {
      const type = r.recorder.mimeType; release(r);
      if (r.cancelled || !job.live()) return;
      if (!r.heard && job.meter) act('huh'); if (!r.heard) return job.status(`I didn't hear anything. Tap ${job.idle} to try again.`);
      await job.done(new Blob(chunks, { type }));
    };
    r.recorder.start(250); act('listen'); job.status('Listening. Stops when you pause.');
    const began = performance.now(); let last = began, floor = 0.006;
    r.timer = setInterval(() => {
      node.getFloatTimeDomainData(data);
      const rms = Math.sqrt(data.reduce((a, v) => a + v * v, 0) / data.length), now = performance.now();
      const gate = Math.max(0.012, floor * 3);
      if (rms > gate) { last = now; r.heard = true; } else floor = floor * 0.95 + rms * 0.05;
      if (job.meter) $('level-bar').style.width = Math.min(100, rms * 500) + '%';
      if ((r.heard && now - last > 1700) || (!r.heard && now - began > 9000) || now - began > 29000) stopRec(r);
    }, 60);
  } catch (e) {
    release(r); if (r.cancelled || !job.live()) return;
    job.error(e.name === 'NotAllowedError' ? 'Microphone access is blocked. Allow it in your browser settings.' : 'No microphone could be opened.');
  }
}
function stopRec(r) { clearInterval(r.timer); if (r.recorder?.state === 'recording') r.recorder.stop(); else { r.cancelled = true; release(r); r.job.status(''); } }
const dropRec = () => { if (rec) { rec.cancelled = true; stopRec(rec); } };
function release(r) {
  clearInterval(r.timer); r.src?.disconnect(); r.stream?.getTracks().forEach(t => t.stop());
  if (rec === r) { rec = null; act('idle'); r.job.button.textContent = r.job.idle; r.job.button.classList.remove('live'); $('level-bar').style.width = 0; }
}
async function heard(mine, blob) {
  setBusy(true, 'Working out what you said…');
  try {
    const { text } = await api('/transcribe', { audio: await toWav(blob) });
    if (S !== mine) return;
    setBusy(false);
    if (!text) act('huh'); if (!text) return status("I couldn't make that out. Try again a little slower.");
    await say(text);
  } catch (e) { if (S === mine) fail(e); }
}

/* ---------- what was practiced today ---------- */
const day = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
function did(what) { const t = store.get('today', {}), n = day(); if (t.day !== n) { t.day = n; t.done = []; t.days = (t.days || 0) + 1; } if (!t.done.includes(what)) t.done.push(what); store.set('today', t); dispatchEvent(new Event('did')); }

/* ---------- backend ---------- */
async function api(path, body) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 45000);
  try {
    const res = await fetch(BASE + path, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', ...(passcode() && { 'X-Kaiwa-Secret': encodeURIComponent(passcode()) }) }, body: JSON.stringify({ lang: T.lang, ...body }) });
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
function setBusy(b, text = '') { act(b ? 'think' : 'idle'); if (S) S.busy = b; $('mic').disabled = b || !canRecord; $('typing').querySelector('button').disabled = b; $('hints').querySelectorAll('button').forEach(x => x.disabled = b); status(text); }
// One passcode for all the tutors, remembered in this browser. It only opens the natural voices.
function passcode(v) { try { if (v !== undefined) localStorage.setItem('tutors.pass', v); return localStorage.getItem('tutors.pass') || ''; } catch { return ''; } }
async function openVoices() {
  const code = $('pass').value.trim(); msg('passError', ''); if (!code) { msg('passError', 'Enter the passcode, or pick the basic voice.'); bar.scrollIntoView({ block: 'center' }); $('pass').focus({ preventScroll: true }); return false; }
  $('unlock').disabled = true;
  try {
    const res = await fetch(BASE + '/unlock', { method: 'POST', signal: AbortSignal.timeout(15000), headers: { 'Content-Type': 'application/json', 'X-Kaiwa-Secret': encodeURIComponent(code) }, body: '{}' });
    if (!res.ok) { msg('passError', (await res.json().catch(() => ({}))).message || 'The passcode could not be checked. Try again.'); return false; }
  } catch { msg('passError', "Couldn't reach the tutor. Check your connection and try again."); return false; } finally { $('unlock').disabled = false; }
  const v = who(); passcode(code); $('pass').value = ''; locked = false; store.set('voice', v); loadVoices(); window.dispatchEvent(new Event('voice')); return true;
}
function fail(e) {
  setBusy(false); $('optHands').checked = false; act('oops');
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
  s.memory.facts = recall().facts; // so the tutor still knows them once the message that said so is no longer sent
}
function recall() {
  const m = mem(); if (!m.on) return { facts: [], practice: [] };
  return { facts: m.facts.slice(0, 12), practice: [...m.fixes].sort((a, b) => (b.n - b.ok) - (a.n - a.ok)).slice(0, 4) };
}
let sure = false;
function drawMem() {
  const m = mem(), n = m.facts.length, k = m.fixes.length; $('optMem').checked = m.on;
  $('memNote').textContent = !m.on ? 'Memory is off.' : n || k ? `${partner()} remembers ${n} ${n === 1 ? 'thing' : 'things'} about you and ${k} ${k === 1 ? 'phrase' : 'phrases'} to practice.` : partner() + ' will remember what you share and the mistakes you make.';
  const row = (body, fn) => { const li = el('li', 'memrow'); li.append(body, btn('Forget', fn)); return li; }, none = t => el('li', 'small', t);
  $('factList').replaceChildren(...(n ? m.facts.map(f => row(el('p', '', f), () => editMem(x => { x.facts = x.facts.filter(y => y !== f); }))) : [none('Nothing yet.')]));
  $('fixList').replaceChildren(...(k ? m.fixes.map(f => { const d = el('div'); lines(d, f); if (f.note) d.append(el('p', 'small', f.note)); return row(d, () => editMem(x => { x.fixes = x.fixes.filter(y => y.jp !== f.jp); })); }) : [none('Corrections from your sessions show up here, and drop off once you get them right in two sessions.')]));
  sure = false; $('memClear').textContent = 'Forget everything';
}

/* ---------- conversation ---------- */
// Only the latest messages go to the tutor, which keeps long chats from using up the day's free AI. An even number, so it starts on the tutor's line as a whole chat does.
const RECENT = 12;
async function nextTurn() {
  const mine = S; setBusy(true, partner() + ' is thinking…'); msg('error', ''); $('hintBtn').hidden = $('hints').hidden = true;
  let t;
  try {
    t = await api('/chat', { ...(S.lang && { lang: S.lang }), scene: S.scene, level: S.level, voice: S.voice, memory: { facts: S.memory.facts, practice: S.memory.practice.map(f => ({ jp: f.jp, said: f.said, note: f.note })) }, messages: S.turns.slice(-RECENT).map(x => ({ role: x.role, content: x.jp })) });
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
    const m = el('div', 'mini'); m.append(btn('Hear it', () => speak(t.correction.jp, t.correction.kana)), saveBtn(t.correction)); f.append(m); you.node.append(f);
  }
  const node = el('div', 'turn'), b = el('div', 'bubble'), m = el('div', 'mini'); lines(b, t.reply);
  const en = btn('English', () => { node.classList.toggle('open'); }); en.className += ' en-btn';
  m.append(btn('Replay', () => speak(t.reply.jp, t.reply.kana)), en, saveBtn(t.reply)); node.append(b, m); $('log').append(node);
  S.turns.push({ role: 'assistant', jp: t.reply.jp, node }); bottom(); act('mood', { en: t.reply.en, first: S.turns.length === 1, good: !t.correction && t.used > 0 });
  $('hints').replaceChildren(...t.hints.map(h => { const x = btn('', () => say(h.jp, h)); lines(x, h); return x; }));
  $('hintBtn').hidden = !t.hints.length; $('hintBtn').setAttribute('aria-expanded', 'false');
  setBusy(false, (canRecord ? 'Your turn.' : 'Your turn. Type a reply.') + (T.mark && S.turns.length === 1 ? ' Tap any kanji to look it up.' : ''));
  const ok = await speak(t.reply.jp, t.reply.kana);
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
  const has = () => saved().some(x => x.jp === l.jp), b = btn('', () => { const s = saved(); store.set('saved', has() ? s.filter(x => x.jp !== l.jp) : [{ jp: l.jp, kana: l.kana, en: l.en, ...(l.v && { v: l.v }) }, ...s].slice(0, 300)); draw(); });
  const draw = () => { b.textContent = has() ? 'Saved' : 'Save'; b.setAttribute('aria-pressed', has()); }; draw(); return b;
}
function showRecap(title, text, items) {
  $('setup').hidden = $('session').hidden = true; $('recap').hidden = false; $('recapTitle').textContent = title; $('recapText').textContent = text;
  $('recapList').replaceChildren(...items.map(l => { const li = el('li'); if (l.said) { const p = el('p', 'small', 'You said: ' + l.said); li.append(p); } lines(li, l); if (l.note) li.append(el('p', 'small', l.note)); const m = el('div', 'mini'); m.append(btn('Hear it', () => speak(l.jp, l.kana, 'phrase')), saveBtn(l)); li.append(m); return li; }));
  $('recapTitle').focus();
}
function finish(quiet) {
  const old = S; if (old?.turns.filter(t => t.role === 'user').length >= 3) did('talk'); keep(old); S = null; hush(); if (rec) { rec.cancelled = true; stopRec(rec); }
  $('session').hidden = true;
  if (quiet) { $('setup').hidden = false; return; }
  const mine = old.turns.filter(t => t.role === 'user'), fixes = mine.filter(t => t.fix).map(t => ({ ...t.fix, said: t.jp }));
  const n = mine.length + (mine.length === 1 ? ' reply' : ' replies');
  showRecap('Session recap', fixes.length ? `You gave ${n}. Practice these out loud:` : mine.length ? `You gave ${n}, with no corrections.` : 'No replies this time.', fixes);
}

/* ---------- wiring ---------- */
$('scenes').append(...SCENES.map(([id, jp, en], i) => { const l = el('label'), r = el('input'), s = el('span'), b = el('b', '', jp); r.type = 'radio'; r.name = 'scene'; r.value = id; r.checked = i === 0; b.lang = T.locale; s.append(b, en); l.append(r, s); return l; }));
// scenes after "custom" wait behind a button, so Start stays close
const spare = [...$('scenes').children].slice(SCENES.findIndex(x => x[0] === 'custom') + 1), moreScenes = btn(`${spare.length} more places`, () => openScenes(moreScenes.getAttribute('aria-expanded') !== 'true')); moreScenes.id = 'moreScenes'; moreScenes.setAttribute('aria-controls', 'scenes');
function openScenes(yes) { spare.forEach(x => { x.hidden = !yes && !x.firstChild.checked; }); moreScenes.setAttribute('aria-expanded', yes); moreScenes.textContent = yes ? 'Fewer places' : `${spare.length} more places`; }
if (spare.length) { $('scenes').after(moreScenes); openScenes(false); }
$('scenes').onchange = e => { $('customWrap').hidden = e.target.value !== 'custom'; };
$('handsWrap').hidden = $('mic').hidden = !canRecord;
const opts = { optKana: 0, optRoma: 1, optEn: 0, optSlow: 1, optHands: 0 };
const applyOpts = () => { const c = $('session').classList; c.toggle('hide-kana', !$('optKana').checked); c.toggle('hide-roma', !$('optRoma').checked); c.toggle('hide-en', !$('optEn').checked); };
for (const id in opts) { $(id).checked = store.get(id, Boolean(opts[id])); $(id).onchange = () => { store.set(id, $(id).checked); applyOpts(); }; }
document.querySelectorAll('.kanaOnly').forEach(x => { x.hidden = !T.romaji; });
applyOpts(); $('level').value = store.get('level', 'first');
$('setup').onsubmit = async e => {
  e.preventDefault(); msg('setupError', '');
  const sc = SCENES.find(s => s[0] === document.querySelector('[name=scene]:checked').value), scene = sc[0] === 'custom' ? $('custom').value.trim() : sc[3];
  if (!scene) { msg('setupError', 'Describe your scene first.'); $('custom').focus(); return; }
  store.set('level', $('level').value);
  wake();
  if (synth) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); }
  if (locked && who() !== 'basic' && !await openVoices()) return;
  const memory = recall(), again = sc[0] === 'chat' && memory.facts.length;
  S = { voice: side(), lang: region()?.lang, scene: again ? 'Friendly catch-up between two people who already know each other. ' + T.again : scene, level: $('level').value, turns: [], busy: false, memory, pending: null, credited: new Set() };
  $('log').replaceChildren(); $('sceneTitle').textContent = sc[2]; $('shopA').textContent = sc[1]; $('setup').hidden = true; $('session').hidden = false; $('sceneTitle').focus(); msg('error', '');
  nextTurn();
};
$('mic').onclick = () => rec ? stopRec(rec) : listen();
$('typing').onsubmit = e => { e.preventDefault(); say($('text').value); };
$('hintBtn').onclick = () => { const open = $('hints').hidden; $('hints').hidden = !open; $('hintBtn').setAttribute('aria-expanded', open); };
$('end').onclick = () => finish(false);
window.tutorSpeak = t => speak(t, '', 'letter'); // used by the letters note and Kaiwa's writing tab
$('voice').onchange = () => { pickVoice(who()); if (locked && who() !== 'basic') { hush(); $('pass').focus(); } else speak(sample()); };
$('unlock').onclick = async () => { if (await openVoices()) speak(sample()); };
$('pass').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('unlock').click(); } };
$('tryVoice').onclick = () => speak(sample());
$('hearName').onclick = () => speak(T.word, '', 'phrase');
$('hearLang').onclick = () => speak(T.tongue, '', 'phrase');
fetch(BASE + '/?app=' + T.id).then(r => r.json()).then(d => { langs = [].concat(d.langs || []); cloud = d.voices === true && !closed(); locked = d.passcode === true && !passcode(); $('start').disabled = closed(); if (closed()) msg('setupError', `Talking with ${partner()} opens soon. Everything in the other tabs works now, except How to say.`); loadVoices(); dispatchEvent(new Event('voice')); }).catch(() => {});
addEventListener('click', unlock, { capture: true }); addEventListener('keydown', unlock, { capture: true });
drawMem();
$('showMem').onclick = () => { drawMem(); $('setup').hidden = true; $('memory').hidden = false; $('memTitle').focus(); };
$('memBack').onclick = () => { $('memory').hidden = true; $('setup').hidden = false; };
$('optMem').onchange = () => editMem(m => { m.on = $('optMem').checked; });
$('addFact').onsubmit = e => { e.preventDefault(); editMem(m => addFact(m, $('factText').value)); $('factText').value = ''; };
$('memClear').onclick = () => { if (!sure) { sure = true; $('memClear').textContent = 'Tap again to delete it all'; return; } editMem(m => { m.facts = []; m.fixes = []; }); };
$('again').onclick = () => { hush(); $('recap').hidden = true; $('setup').hidden = false; };
$('showSaved').onclick = () => { const s = saved(); showRecap('Saved phrases', s.length ? '' : 'Nothing saved yet. Tap Save under a phrase while you practice.', s); };

/* ---------- tabs: Speak, Phrases and, in Kaiwa, Read & write. Each extra tab's scripts load when it is first opened. ---------- */
const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
const files = new Map(); // each script loads once, however many tabs ask for it; one that failed may be asked for again
const load = f => { if (!files.has(f)) files.set(f, new Promise((ok, bad) => { const s = el('script'); s.src = f; s.async = false; s.onload = ok; s.onerror = () => { files.delete(f); s.remove(); bad(new Error(f)); }; document.body.append(s); })); return files.get(f); };
const need = t => (t.dataset.load || '').split(' ').filter(Boolean);
async function show(name, focus) {
  if (document.body.dataset.tab === name && !$(name).querySelector('.loadfail')) return;
  dropRec(); if (name !== 'speak') hush();
  document.body.dataset.tab = name; history.replaceState(null, '', name === 'speak' ? location.pathname + location.search : '#' + name);
  for (const t of tabs) {
    const on = t.dataset.tab === name; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $(t.dataset.tab).hidden = !on; if (!on) continue;
    if (focus) t.focus();
  }
  const tab = tabs.find(t => t.dataset.tab === name), box = $(name), list = need(tab); let slow;
  if (list.length) {
    box.querySelector('.loadfail')?.remove(); slow = setTimeout(() => { if (!box.childElementCount) { const w = el('p', 'card loading', 'Opening…'); w.setAttribute('role', 'status'); box.append(w); } }, 250);
    try { for (const f of list) await load(f); tab.dataset.load = ''; } catch { clearTimeout(slow); const c = el('div', 'card loadfail'); c.setAttribute('role', 'alert'); c.append(el('p', '', 'This part didn’t load. Check your connection, then try again.'), btn('Try again', () => show(name))); box.replaceChildren(c); return; }
    clearTimeout(slow); box.querySelector('.loading')?.remove();
  }
  if (document.body.dataset.tab === name) box.dispatchEvent(new Event('shown'));
}
// Fetch a tab's scripts as soon as a finger or pointer is on it, so it's ready by the time the tap lands.
const warmed = new Set(), warm = t => need(t).forEach(f => { if (files.has(f) || warmed.has(f)) return; warmed.add(f); const l = el('link'); l.rel = 'prefetch'; l.as = 'script'; l.href = f; document.head.append(l); });
tabs.forEach(t => ['pointerenter', 'pointerdown', 'focus'].forEach(e => t.addEventListener(e, () => warm(t), { passive: true })));
tabs.forEach((t, i) => { t.onclick = async () => { const again = document.body.dataset.tab === t.dataset.tab; await show(t.dataset.tab); if (again && t.dataset.tab === 'speak' && !$('setup').hidden) $('liveSetup').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }; // Speak, tapped while it's open, goes straight to picking a scene
  t.onkeydown = e => { const d = /^Arrow(Right|Down)$/.test(e.key) ? 1 : /^Arrow(Left|Up)$/.test(e.key) ? -1 : 0; if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length].dataset.tab, true); } }; });
// Used by the phrases tab: record one phrase, then report what the speech recognizer heard.
function sayBack(button, idle, tell, got) {
  if (rec?.job.button === button) return stopRec(rec);
  dropRec();
  record({ button, idle, status: tell, error: tell, live: () => button.isConnected, done: async blob => {
    button.disabled = true; tell('Checking what came through…');
    try { const { text } = await api('/transcribe', { audio: await toWav(blob) }); if (button.isConnected) text ? got(text) : tell("I couldn't make that out. Try again a little slower."); }
    catch (e) { tell(e.message); } finally { button.disabled = false; }
  } });
}
window.tutor = { api, wake, hush, hasLang, closed, accent, deviceVoice: l => { const v = chosen(l); return v ? nick(v) : ''; }, store, day, did, el, btn, speak, get canRecord() { return canRecord && !closed(); }, sayBack, dropRec, saveBtn, saved, show, partner, sex: () => { const s = side(), v = s === 'basic' && chosen(); return s === 'basic' ? (v ? sex(v) : '') : s === 'male' ? 'man' : 'woman'; }, sideName: () => (region() ? partner() : T.also.person), busy: () => Boolean(S), 
  pick(scene) { const r = document.querySelector(`[name=scene][value=${scene}]`); r.checked = true; if (spare.includes(r.parentNode)) openScenes(true); $('customWrap').hidden = true; $('recap').hidden = $('memory').hidden = true; $('setup').hidden = false; show('speak'); $('setup').scrollIntoView({ block: 'start' }); $('start').focus({ preventScroll: true }); } };
$('toPhrases').onclick = () => show('phrases');
show(tabs.some(t => '#' + t.dataset.tab === location.hash) ? location.hash.slice(1) : 'speak');
addEventListener('pagehide', () => { keep(S); hush(); if (rec) { rec.cancelled = true; stopRec(rec); } });
})();
