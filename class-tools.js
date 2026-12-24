/* The machinery behind Kaiwa's Class tab: every verb form built by rule, with the rule explained, and numbers, clocks and counters read out loud. */
window.JTools = (() => { 'use strict';
const ROW = { う: 'わいうえお', く: 'かきくけこ', ぐ: 'がぎぐげご', す: 'さしすせそ', つ: 'たちつてと', ぬ: 'なにぬねの', ぶ: 'ばびぶべぼ', む: 'まみむめも', る: 'らりるれろ' };
/* kanji | kana | group | English. Group 1 verbs that look like group 2 are marked with an x. */
const VERBS = `食べる|たべる|2|eat
飲む|のむ|1|drink
行く|いく|1|go
来る|くる|3|come
する|する|3|do
見る|みる|2|see, watch
聞く|きく|1|listen, ask
話す|はなす|1|speak
読む|よむ|1|read
書く|かく|1|write
買う|かう|1|buy
待つ|まつ|1|wait
帰る|かえる|1x|go home
入る|はいる|1x|enter
出る|でる|2|go out, leave
乗る|のる|1|ride
降りる|おりる|2|get off
会う|あう|1|meet
分かる|わかる|1|understand
知る|しる|1x|get to know
起きる|おきる|2|get up
寝る|ねる|2|go to bed
作る|つくる|1|make
使う|つかう|1|use
開ける|あける|2|open
閉める|しめる|2|close
教える|おしえる|2|teach, tell
習う|ならう|1|learn
覚える|おぼえる|2|memorize
忘れる|わすれる|2|forget
泳ぐ|およぐ|1|swim
遊ぶ|あそぶ|1|play, hang out
呼ぶ|よぶ|1|call
走る|はしる|1x|run
歩く|あるく|1|walk
切る|きる|1x|cut
着る|きる|2|wear
借りる|かりる|2|borrow
返す|かえす|1|give back
送る|おくる|1|send
払う|はらう|1|pay
座る|すわる|1|sit
立つ|たつ|1|stand
撮る|とる|1|take (a photo)
休む|やすむ|1|rest
働く|はたらく|1|work
住む|すむ|1|live (somewhere)
曲がる|まがる|1|turn
止まる|とまる|1|stop
ある|ある|1|exist (things)
いる|いる|2|exist (living)
勉強する|べんきょうする|3|study
電話する|でんわする|3|phone
予約する|よやくする|3|reserve`.split('\n').map(l => { const [jp, kana, g, en] = l.split('|'); return { jp, kana, g: +g[0], odd: g.endsWith('x'), en }; });
const FORMS = [['dict', 'Dictionary', 'the base form, and the casual “I do”'], ['masu', 'Polite', 'do, will do'], ['masen', 'Polite, not', 'don’t, won’t'], ['mashita', 'Polite, past', 'did'], ['masendeshita', 'Polite, past, not', 'didn’t'], ['nai', 'Plain, not', 'don’t'], ['ta', 'Plain, past', 'did'], ['nakatta', 'Plain, past, not', 'didn’t'], ['te', 'て-form', 'and…, please…'], ['tai', 'Want to', 'want to do'], ['can', 'Can', 'can do'], ['vol', 'Let’s (casual)', 'let’s do'], ['ba', 'If', 'if one does'], ['pass', 'Passive', 'is done'], ['make', 'Make or let', 'make someone do']];
/* forms that would sound odd for a few verbs are left out */
const SKIP = { ある: 'tai can vol pass make', 分かる: 'tai can vol pass make', 知る: 'tai can vol make', いる: 'pass can' }, formsOf = v => FORMS.filter(f => !(SKIP[v.jp] || '').split(' ').includes(f[0]));
/* returns [form in kanji, form in kana, why] */
function conj(v, f) {
  const both = (cut, add) => [v.jp.slice(0, cut || undefined) + add, v.kana.slice(0, cut || undefined) + add], end = v.kana.slice(-1), r = ROW[end];
  if (f === 'dict') return [v.jp, v.kana, 'This is the form in the dictionary. Everything else is built from it.'];
  if (v.g === 3) {
    const T = { masu: ['し', 'き', 'ます'], masen: ['し', 'き', 'ません'], mashita: ['し', 'き', 'ました'], masendeshita: ['し', 'き', 'ませんでした'], nai: ['し', 'こ', 'ない'], nakatta: ['し', 'こ', 'なかった'], ta: ['し', 'き', 'た'], te: ['し', 'き', 'て'], tai: ['し', 'き', 'たい'], vol: ['し', 'こ', 'よう'], ba: ['す', 'く', 'れば'], can: ['でき', 'こ', ''], pass: ['さ', 'こ', ''], make: ['さ', 'こ', ''] }[f], come = v.kana === 'くる', tail = f === 'can' ? (come ? 'られる' : 'る') : f === 'pass' ? (come ? 'られる' : 'れる') : f === 'make' ? (come ? 'させる' : 'せる') : T[2];
    return come ? ['来' + tail, T[1] + tail, `Group 3. {来る} is irregular, and here the character is read **${T[1]}**.`] : [v.jp.slice(0, -2) + T[0] + tail, v.kana.slice(0, -2) + T[0] + tail, f === 'can' ? 'Group 3. “Can do” is its own word, {できる}.' : 'Group 3. {する} is irregular, so this one is memorized. It works for every noun plus {する}.'];
  }
  const S = { masu: 'ます', masen: 'ません', mashita: 'ました', masendeshita: 'ませんでした', tai: 'たい' }[f];
  if (v.g === 2) { const t = S || { nai: 'ない', nakatta: 'なかった', ta: 'た', te: 'て', can: 'られる', vol: 'よう', ba: 'れば', pass: 'られる', make: 'させる' }[f]; return [...both(-1, t), `Group 2. Drop {る}, add {${t}}.`]; }
  if (S) return [...both(-1, r[1] + S), `Group 1. {${end}} moves to {${r[1]}} (u to i), then add {${S}}.`];
  if (f === 'nai' || f === 'nakatta') { const t = f === 'nai' ? 'ない' : 'なかった'; if (v.kana === 'ある') return [t, t, 'The one exception: the negative of {ある} is just {ない}.']; return [...both(-1, r[0] + t), `Group 1. {${end}} moves to {${r[0]}} (${end === 'う' ? 'u to **wa**, not a' : 'u to a'}), then add {${t}}.`]; }
  if (f === 'te' || f === 'ta') {
    const k = f === 'te' ? 0 : 1, go = v.kana === 'いく', e = go ? ['って', 'った'] : { う: ['って', 'った'], つ: ['って', 'った'], る: ['って', 'った'], む: ['んで', 'んだ'], ぶ: ['んで', 'んだ'], ぬ: ['んで', 'んだ'], く: ['いて', 'いた'], ぐ: ['いで', 'いだ'], す: ['して', 'した'] }[end];
    return [...both(-1, e[k]), go ? `The one exception: {行く} ends in {く} but takes {${e[k]}}.` : `Group 1. Verbs ending in {${end}} take {${e[k]}}.`];
  }
  if (f === 'can') return [...both(-1, r[3] + 'る'), `Group 1. {${end}} moves to {${r[3]}} (u to e), then add {る}.`];
  if (f === 'vol') return [...both(-1, r[4] + 'う'), `Group 1. {${end}} moves to {${r[4]}} (u to o), then add {う}.`];
  if (f === 'ba') return [...both(-1, r[3] + 'ば'), `Group 1. {${end}} moves to {${r[3]}} (u to e), then add {ば}.`];
  const t = f === 'pass' ? 'れる' : 'せる'; return [...both(-1, r[0] + t), `Group 1. {${end}} moves to {${r[0]}} (${end === 'う' ? 'u to **wa**' : 'u to a'}), then add {${t}}.`];
}
function whyGroup(v) {
  const end = v.kana.slice(-1), pre = v.kana.slice(-2, -1);
  if (v.g === 3) return v.kana === 'くる' ? '{来る} is one of the two irregular verbs.' : v.kana === 'する' ? '{する} is one of the two irregular verbs.' : 'It’s a noun plus {する}, so it follows {する}.';
  if (end !== 'る') return `It ends in {${end}}, not {る}, so it has to be Group 1.`;
  const ie = /[いきぎしじちぢにひびぴみりえけげせぜてでねへべぺめれ]/.test(pre);
  if (v.g === 2) return `It ends in {る}, and the sound before it, {${pre}}, is an i or e sound. That’s Group 2.`;
  return ie ? `It looks like Group 2, because of the {${pre}} before {る}, but it’s on the list of exceptions. Group 1.` : `It ends in {る}, but the sound before it, {${pre}}, is not an i or e sound. That’s Group 1.`;
}
/* a verb typed in by hand: sorted by the rule alone */
function guess(text) {
  const t = text.trim(); const known = VERBS.find(v => v.jp === t || v.kana === t); if (known) return known;
  if (/^[ぁ-ん]+(?:する)$/.test(t)) return { jp: t, kana: t, g: 3, en: '' };
  if (!/^[ぁ-ん]{2,8}$/.test(t) || !ROW[t.slice(-1)]) return null;
  return { jp: t, kana: t, g: t.endsWith('る') && /[いきぎしじちにひびぴみりえけげせぜてでねへべぺめれ]/.test(t.slice(-2, -1)) ? 2 : 1, en: '', byRule: true };
}

/* ---------- numbers ---------- */
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'], KD = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
function four(n, man) { // up to 9,999, as pieces [value, kana, note]
  const out = [], th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10, o = n % 10;
  if (th) out.push([th * 1000, { 1: man ? 'いっせん' : 'せん', 3: 'さんぜん', 8: 'はっせん' }[th] || D[th] + 'せん', { 3: '3 turns せん into ぜん', 8: 'はち squeezes to はっ' }[th]]);
  if (h) out.push([h * 100, { 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[h] || D[h] + 'ひゃく', { 3: '3 turns ひゃく into びゃく', 6: 'ろく squeezes, and ひゃく becomes ぴゃく', 8: 'はち squeezes, and ひゃく becomes ぴゃく' }[h]]);
  if (t) out.push([t * 10, (t > 1 ? D[t] : '') + 'じゅう']); if (o) out.push([o, D[o]]); return out;
}
function number(n) {
  if (!n) return { kana: 'ゼロ', parts: [[0, 'ゼロ']], kanji: 'ゼロ' }; const m = Math.floor(n / 10000), r = n % 10000, parts = [];
  if (m) { const k = four(m, true); parts.push([m * 10000, k.map(x => x[1]).join('') + 'まん', m === 1 ? '10,000 always keeps its いち' : k.map(x => x[2]).filter(Boolean).join('; ')]); }
  parts.push(...four(r)); const kj = q => [[1000, '千'], [100, '百'], [10, '十']].map(([v, c]) => { const d = Math.floor(q / v) % 10; return d ? (d > 1 ? KD[d] : '') + c : ''; }).join('') + KD[q % 10];
  return { kana: parts.map(x => x[1]).join(''), parts, kanji: (m ? (m === 1000 ? '一千' : kj(m)) + '万' : '') + kj(r) };
}
/* counters: [character, reading, what it counts, type, irregular ones] */
const COUNT = [['つ', 'つ', 'most things, one to nine', 'own', 'ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお'], ['人', 'にん', 'people', 'plain', { 1: 'ひとり', 2: 'ふたり', 4: 'よにん' }], ['枚', 'まい', 'flat things: tickets, shirts, plates', 'plain', {}], ['本', 'ほん', 'long things: bottles, pens, trains', 'h', {}], ['杯', 'はい', 'cups and bowls', 'h', {}], ['匹', 'ひき', 'small animals', 'h', {}], ['個', 'こ', 'small, compact things', 'k', {}], ['回', 'かい', 'times', 'k', {}], ['階', 'かい', 'floors of a building', 'k', { 3: 'さんがい' }], ['冊', 'さつ', 'books', 's', {}], ['歳', 'さい', 'years of age', 's', {}], ['台', 'だい', 'machines and cars', 'plain', {}], ['泊', 'はく', 'nights of a stay', 'h', { 3: 'さんぱく', 4: 'よんぱく' }], ['時', 'じ', 'hours of the clock', 'plain', { 4: 'よじ', 7: 'しちじ', 9: 'くじ' }], ['分', 'ふん', 'minutes', 'h', { 3: 'さんぷん', 4: 'よんぷん' }], ['円', 'えん', 'yen', 'plain', { 4: 'よえん' }]];
const P = c => ({ は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', ほ: 'ぽ' })[c], B = c => ({ は: 'ば', ひ: 'び', ふ: 'ぶ', ほ: 'ぼ' })[c];
function counted([, r, , type, odd], n) { // 1 to 10: [kana, does it change?]
  if (type === 'own') return [odd.split(' ')[n - 1], true]; if (odd[n]) return [odd[n], true]; const num = n === 10 ? 'じゅう' : D[n], soft = { 1: 'いっ', 6: 'ろっ', 8: 'はっ', 10: 'じゅっ' }[n];
  if (type === 'h') { if (soft) return [soft + P(r[0]) + r.slice(1), true]; if (n === 3) return ['さん' + B(r[0]) + r.slice(1), true]; }
  if (type === 'k' && soft) return [soft + r, true]; if (type === 's' && soft && n !== 6) return [soft + r, true]; return [num + r, false];
}
const RULE = { own: 'These are the old Japanese numbers. Learn them as a song.', plain: 'No sound changes. Number plus counter, except where marked.', h: 'H-counters: 1, 6, 8 and 10 squeeze, and h turns into p. After 3, h turns into b.', k: 'K-counters: 1, 6, 8 and 10 squeeze before the k.', s: 'S-counters: 1, 8 and 10 squeeze before the s. 6 stays as it is.' };
const DAYS = 'ついたち ふつか みっか よっか いつか むいか なのか ようか ここのか とおか'.split(' '), MONTH = 'いち に さん し ご ろく しち はち く じゅう じゅういち じゅうに'.split(' ');
const under = n => (n > 9 ? (n > 19 ? D[Math.floor(n / 10)] : '') + 'じゅう' : '') + D[n % 10];
const day = d => (d <= 10 ? DAYS[d - 1] : d === 14 ? 'じゅうよっか' : d === 20 ? 'はつか' : d === 24 ? 'にじゅうよっか' : d === 19 || d === 29 ? under(d - 9) + 'くにち' : d === 17 || d === 27 ? under(d - 7) + 'しちにち' : under(d) + 'にち'), month = m => MONTH[m - 1] + 'がつ';
const hour = h => (h === 0 ? 'れいじ' : ({ 4: 'よ', 7: 'しち', 9: 'く', 14: 'じゅうよ', 17: 'じゅうしち', 19: 'じゅうく', 20: 'にじゅう' }[h] || under(h)) + 'じ'), F = COUNT.find(c => c[0] === '分');
const minute = m => (!m ? '' : m % 10 ? (m > 10 ? under(m - m % 10) : '') + counted(F, m % 10)[0] : (m > 10 ? D[m / 10] : '') + 'じゅっぷん');
return { VERBS, FORMS, formsOf, conj, whyGroup, guess, number, COUNT, counted, RULE, day, month, hour, minute };
})();
