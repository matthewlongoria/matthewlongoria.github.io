/* How Sermo says Latin. No phone or cloud service ships a Latin voice, so an Italian one reads a respelled version:
   stress worked out from the long marks, then either the restored classical sounds or the Church ones. */
(() => { 'use strict';
const LONG = { ā: 'a', ē: 'e', ī: 'i', ō: 'o', ū: 'u', ȳ: 'y' }, GRAVE = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù', y: 'ì' }, V = 'aeiouy', FRONT = /^[eiy]/;
const QUE = /^(?:atque|quoque|itaque|neque|usque|ūsque|undique|dēnique|dēnīque|utique|plērumque)$/;
// split into sounds: { c } for a consonant spelling, { v, long } for a vowel or diphthong
function parse(word) {
  const w = word.toLowerCase(), out = []; let i = 0; const at = k => LONG[w[k]] || w[k] || '', isV = k => Boolean(at(k)) && V.includes(at(k));
  while (i < w.length) {
    const a = at(i), b = at(i + 1), two = a + b, plain = !LONG[w[i]] && !LONG[w[i + 1]];
    if (a === 'q' && b === 'u') { out.push({ c: 'qu' }); i += 2; continue; }
    if (a === 'g' && b === 'u' && isV(i + 2) && at(i - 1) === 'n') { out.push({ c: 'gu' }); i += 2; continue; }
    if ('cpt'.includes(a) && b === 'h') { out.push({ c: a + 'h' }); i += 2; continue; }
    if (a === 'j' || (a === 'i' && !LONG[w[i]] && isV(i + 1) && (i === 0 || isV(i - 1)) && b !== 'i')) { out.push({ c: 'j' }); i++; continue; }
    if (isV(i)) {
      if (plain && (two === 'ae' || two === 'oe' || two === 'au')) { out.push({ v: two, long: true }); i += 2; continue; }
      if (plain && two === 'eu' && /^(?:heu|eheu|seu|neu|ceu)$/.test(w)) { out.push({ v: two, long: true }); i += 2; continue; }
      out.push({ v: a === 'ë' ? 'e' : a, long: Boolean(LONG[w[i]]) }); i++; continue;
    }
    out.push({ c: w[i] === 'ë' ? '' : a }); if (w[i] === 'ë') out[out.length - 1] = { v: 'e', long: false }; i++;
  }
  return out;
}
function stress(p, word) { // index of the stressed vowel, or -1 when the spelling leaves it open
  const n = p.map((x, i) => (x.v ? i : -1)).filter(i => i >= 0); if (n.length < 2) return -1; if (n.length === 2) return n[0];
  if (/que$/.test(word.toLowerCase()) && !QUE.test(word.toLowerCase())) return n[n.length - 2];
  const pen = n[n.length - 2], last = n[n.length - 1], between = p.slice(pen + 1, last).map(x => x.c);
  const heavy = p[pen].long || between.length > 2 || between.some(c => c === 'x' || c === 'z') || (between.length === 2 && !(/^(?:[pbtdcg]|[cpt]h)$/.test(between[0]) && /^[rl]$/.test(between[1])));
  return heavy ? pen : n[n.length - 3];
}
function word(raw, church) {
  const p = parse(raw), s = stress(p, raw), vowels = p.filter(x => x.v).length, w = raw.toLowerCase().replace(/[āēīōūȳ]/g, c => LONG[c]); let out = '';
  const front = i => { const n = p[i + 1]; return n?.v ? (church ? FRONT.test(n.v) || n.v === 'ae' || n.v === 'oe' : FRONT.test(n.v)) : false; };
  p.forEach((x, i) => {
    if (x.v) {
      let v = church ? { ae: 'e', oe: 'e' }[x.v] || x.v : { ae: 'ai', oe: 'oi' }[x.v] || x.v; v = v.replace('y', 'i');
      if (i === s && (vowels > 2 || !p[p.length - 1].v)) v = GRAVE[v[0]] + v.slice(1); out += v; return;
    }
    const c = x.c, next = p[i + 1];
    if (c === 'c') out += church ? 'c' : next?.c === 'c' && front(i + 1) ? 'c' : front(i) ? 'ch' : 'c';
    else if (c === 'g') out += !church && front(i) ? 'gh' : !church && next?.c === 'n' ? 'ngh' : 'g';
    else if (c === 'ch') out += front(i) ? 'ch' : 'c';
    else if (c === 'ph') out += church ? 'f' : 'p';
    else if (c === 'th') out += 't';
    else if (c === 'k') out += front(i) ? 'ch' : 'c';
    else if (c === 'v') out += church ? 'v' : 'u';
    else if (c === 'j') out += 'i';
    else if (c === 'x') out += 'cs';
    else if (c === 'h') out += church && /^(?:mihi|nihil)$/.test(w) ? 'ch' : '';
    else if (c === 't' && church && next?.v === 'i' && !next.long && i + 1 !== s && p[i + 2]?.v && !/^[stx]$/.test(p[i - 1]?.c || '')) out += 'z';
    else out += c;
  });
  return out;
}
const KEY = 'sermo.sound', get = () => { try { return localStorage.getItem(KEY) === 'church' ? 'church' : 'classical'; } catch { return 'classical'; } };
let next = ''; // a one-time choice, for hearing both sounds side by side
const say = (text, mode) => { mode ||= next || get(); next = ''; return text.normalize('NFC').replace(/[\p{L}]+/gu, w => word(w, mode === 'church')); };
window.LATIN = { say, get, once(m) { next = m; }, set(m) { try { localStorage.setItem(KEY, m); } catch {} dispatchEvent(new Event('latin')); } };
})();
