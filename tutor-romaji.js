/* Kaiwa only. window.toRoma gives one kana at a time, for the sound-it-out cards. Rōmaji is computed from the kana reading, so it always matches the kana shown. */
const toRomaji = (() => {
  const T = {}, add = (k, r) => k.split(' ').forEach((c, i) => T[c] = r.split(' ')[i]);
  add('あ い う え お か き く け こ が ぎ ぐ げ ご さ し す せ そ ざ じ ず ぜ ぞ た ち つ て と だ ぢ づ で ど', 'a i u e o ka ki ku ke ko ga gi gu ge go sa shi su se so za ji zu ze zo ta chi tsu te to da ji zu de do');
  add('な に ぬ ね の は ひ ふ へ ほ ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ ま み む め も や ゆ よ ら り る れ ろ わ を ん ゔ', 'na ni nu ne no ha hi fu he ho ba bi bu be bo pa pi pu pe po ma mi mu me mo ya yu yo ra ri ru re ro wa o n vu');
  add('ぁ ぃ ぅ ぇ ぉ ゃ ゅ ょ', 'a i u e o ya yu yo');
  const Y = { き: 'ky', ぎ: 'gy', し: 'sh', じ: 'j', ち: 'ch', ぢ: 'j', に: 'ny', ひ: 'hy', び: 'by', ぴ: 'py', み: 'my', り: 'ry' };
  for (const k in Y) { T[k + 'ゃ'] = Y[k] + 'a'; T[k + 'ゅ'] = Y[k] + 'u'; T[k + 'ょ'] = Y[k] + 'o'; }
  add('ふぁ ふぃ ふぇ ふぉ てぃ でぃ とぅ どぅ しぇ じぇ ちぇ うぃ うぇ うぉ ゔぁ ゔぃ ゔぇ ゔぉ つぁ でゅ', 'fa fi fe fo ti di tu du she je che wi we wo va vi ve vo tsa dyu');
  const P = { '。': '.', '、': ',', '？': '?', '！': '!', '「': '"', '」': '"', '・': ' ', '〜': '~', '…': '...' };
  const WA = /^(は|では|には|とは|のは|からは|までは|こんにちは|こんばんは|それでは|または)$/;
  function word(w) {
    let core = w.replace(/[。、？！「」…]/g, '');
    if (core === 'へ') w = w.replace('へ', 'え');
    else if (WA.test(core) || /^(では|それでは)(ない|ありません|なく)/.test(core)) w = w.replace(/は(?!.*は)/, 'わ');
    let out = '', dbl = false;
    for (let i = 0; i < w.length; i++) {
      const c = w[i];
      if (c === 'っ') { dbl = true; continue; }
      if (c === 'ー') { const v = out.match(/[aeiou](?=[^aeiou]*$)/); out += v ? v[0] : ''; continue; }
      let r = T[c + (w[i + 1] || '')];
      if (r) i++; else r = T[c] ?? P[c] ?? (/[ -~]/.test(c) ? c : null);
      if (r === null) return null;
      if (dbl) { if (/^[a-z]/.test(r) && !/^[aeiou]/.test(r)) r = (r.startsWith('ch') ? 't' : r[0]) + r; dbl = false; }
      if (c === 'ん' && /[あいうえおやゆよ]/.test(w[i + 1] || '')) r = "n'";
      out += r;
    }
    return out;
  }
  return kana => {
    const h = String(kana || '').normalize('NFKC').replace(/[ァ-ヴ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/\?/g, '？').replace(/!/g, '！');
    const words = h.trim().split(/\s+/).filter(Boolean).map(word);
    if (!words.length || words.includes(null)) return ''; // kanji slipped into the reading: show nothing rather than something wrong
    const s = words.join(' ').replace(/ +([.,?!])/g, '$1').replace(/([.,?!])(?=[a-z])/g, '$1 ');
    return s.replace(/(^|[.?!] )([a-z])/g, (m, a, b) => a + b.toUpperCase());
  };
})();
window.toRoma = k => ({ は: 'ha', へ: 'he', を: 'o' })[k] || toRomaji(k).toLowerCase(); // alone, は and へ are sounds here, not the particles wa and e
