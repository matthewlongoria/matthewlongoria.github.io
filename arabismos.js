/* Plática's Arabic tab: a small one. Spanish words that came from Arabic, and why there are so many.
   [English, Spanish, Arabic, how the Arabic sounds, what the Arabic meant, note] */
(() => { 'use strict';
const U = window.tutor, { el, btn, speak, saveBtn } = U, box = document.getElementById('arabic');
const WORDS = [
['Around the house', 'Cities in al-Andalus had tiled patios, rooftop terraces and running water, and the words for them came along.', [
['a pillow', 'la almohada', 'المخدة', 'al-mikhadda', 'the pillow', 'From khadd, cheek.'],
['a rug', 'la alfombra', 'الخمرة', 'al-khumra', 'the mat'],
['a cup', 'la taza', 'طاسة', 'ṭāsa', 'a bowl'],
['a pitcher', 'la jarra', 'جرة', 'jarra', 'a jar', 'English jar is the same word.'],
['a flat roof', 'la azotea', 'السطيحة', 'as-suṭayḥa', 'the little terrace'],
['a glazed tile', 'el azulejo', 'الزليج', 'az-zulayj', 'the tile', 'Not from azul, even though so many of them are blue.'],
['a swimming pool', 'la alberca', 'البركة', 'al-birka', 'the pond', 'Mexico’s word. Spain mostly says piscina.'],
['a piggy bank', 'la alcancía', 'الكنزية', 'al-kanziyya', 'the treasure box', 'From kanz, treasure.']]],
['Food and the farm', 'Many of these crops reached Spain with Arabic-speaking farmers. The plant and its name arrived together.', [
['oil', 'el aceite', 'الزيت', 'az-zayt', 'the oil'],
['an olive', 'la aceituna', 'الزيتونة', 'az-zaytūna', 'the olive', 'The tree kept its Latin name, olivo.'],
['sugar', 'el azúcar', 'السكر', 'as-sukkar', 'the sugar'],
['rice', 'el arroz', 'الرز', 'ar-ruzz', 'the rice'],
['an orange', 'la naranja', 'نارنج', 'nāranj', 'bitter orange'],
['a lemon or lime', 'el limón', 'ليمون', 'laymūn', 'lemon'],
['a watermelon', 'la sandía', 'سندية', 'sindiyya', 'from Sindh', 'Sindh is in today’s Pakistan.'],
['a carrot', 'la zanahoria', 'إسفنارية', 'isfannāriyya', 'carrot'],
['tamarind', 'el tamarindo', 'تمر هندي', 'tamr hindī', 'Indian date'],
['a meatball', 'la albóndiga', 'البندقة', 'al-bunduqa', 'the little ball', 'The same word means a hazelnut, which is about the right shape.'],
['an irrigation ditch', 'la acequia', 'الساقية', 'as-sāqiya', 'the one that gives water', 'San Antonio still has some, dug in the 1700s for the missions.'],
['a well', 'la noria', 'ناعورة', 'nāʿūra', 'a water wheel', 'On northern ranches it’s simply the well.']]],
['Town, work and numbers', 'Officials, builders and scholars wrote in Arabic for centuries.', [
['a neighborhood', 'el barrio', 'بري', 'barrī', 'outside', 'It was the part outside the walls.'],
['a mayor', 'el alcalde', 'القاضي', 'al-qāḍī', 'the judge'],
['a bricklayer', 'el albañil', 'البناء', 'al-bannāʾ', 'the builder'],
['a storehouse', 'el almacén', 'المخزن', 'al-makhzan', 'the storehouse', 'English magazine is the same word: a store of articles.'],
['homework, a task', 'la tarea', 'طريحة', 'ṭarīḥa', 'what’s set for you to do'],
['a scorpion', 'el alacrán', 'العقرب', 'al-ʿaqrab', 'the scorpion'],
['zero', 'cero', 'صفر', 'ṣifr', 'empty', 'Cifra, a figure, is the same word by another road.'],
['algebra', 'el álgebra', 'الجبر', 'al-jabr', 'putting back together', 'From the title of a book by al-Khwarizmi, whose own name gave us algorithm.'],
['chess', 'el ajedrez', 'الشطرنج', 'ash-shaṭranj', 'chess']]],
['Little words and phrases', 'The surprising ones. Borrowing a noun is easy. Borrowing words this small means people really lived together.', [
['I hope, if only', 'ojalá', 'لو شاء الله', 'law shāʾ allāh', 'if God wished', 'Ojalá que llueva: I hope it rains. Now anyone says it, religious or not.'],
['until, even', 'hasta', 'حتى', 'ḥattā', 'until', 'So hasta mañana starts with an Arabic word.'],
['so-and-so', 'fulano', 'فلان', 'fulān', 'some person', 'Fulano, Mengano y Zutano is Tom, Dick and Harry. Mengano is probably man kān, “who was it?”'],
['for free, or for nothing', 'de balde, en balde', 'باطل', 'bāṭil', 'worthless, empty', 'De balde is free of charge. En balde is in vain.'],
['stingy', 'mezquino', 'مسكين', 'miskīn', 'poor thing', 'In Mexico, a mezquino is also a wart.']]],
['On the map', '', [
['Guadalajara', 'Guadalajara', 'وادي الحجارة', 'wādī al-ḥijāra', 'river of stones', 'Mexico’s is named after the one in Spain. Guad- is wādī, a river or valley.'],
['Guadalupe', 'Guadalupe', 'وادي', 'wādī', 'river', 'Usually explained as river of the wolf, half Arabic and half Latin, though the second half is debated. The Texas river carries the name too.'],
['Gibraltar', 'Gibraltar', 'جبل طارق', 'jabal ṭāriq', 'Tariq’s mountain', 'For the commander who landed there in 711.'],
['Medina', 'Medina', 'مدينة', 'madīna', 'city', 'A place name in Spain, then a family name everywhere.']]]
];
// word | where it’s from | why
const QUIZ = [['almohada', 0, 'al-mikhadda. Al- on the front is a good clue.'], ['aguacate', 1, 'ahuacatl. Ending in -te is the Nahuatl clue.'], ['almuerzo', 2, 'A trap. It’s from a Latin word for a bite.'], ['azúcar', 0, 'as-sukkar.'], ['papalote', 1, 'papalotl, a butterfly.'], ['alma', 2, 'A trap. It’s Latin anima.'], ['ojalá', 0, 'law shāʾ allāh, if God wished.'], ['chapulín', 1, 'chapolin, a grasshopper.'], ['alberca', 0, 'al-birka, the pond.'], ['cuate', 1, 'coatl, a twin.'], ['alto', 2, 'A trap. Latin altus, high.'], ['tarea', 0, 'ṭarīḥa, a set piece of work.'], ['popote', 1, 'popotl, a hollow stem.'], ['hasta', 0, 'ḥattā.'], ['barrio', 0, 'barrī, outside.'], ['molcajete', 1, 'molcaxitl, a sauce bowl.'], ['algo', 2, 'A trap. Latin aliquod, something.'], ['naranja', 0, 'nāranj, and before that Persian and Sanskrit.']], FROM = ['Arabic', 'Aztec (Nahuatl)', 'Latin'];

const card = (...n) => { const c = el('section', 'card'); c.append(...n); return c; }, h = t => el('h2', '', t), p = (t, c) => el('p', c || '', t), es = t => { const b = el('b', '', t); b.lang = 'es-MX'; return b; };
const hear = (t, cls) => { const b = el('button', cls); b.type = 'button'; b.append(es(t)); b.onclick = async () => { b.classList.add('on'); await speak(t, '', 'letter', null); b.classList.remove('on'); }; return b; };
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function group([name, about, list]) {
  const ul = el('ul', 'duo'); ul.append(...list.map(([en, sp, ar, sound, lit, note]) => { const li = el('li'), top = el('div', 'dtop'), a = el('div', 'arab'), s = el('b', '', ar); s.lang = 'ar'; s.dir = 'rtl'; top.append(p(en), saveBtn({ jp: sp, kana: '', en })); a.append(s, el('i', '', sound), el('span', '', `“${lit}”`)); li.append(top, hear(sp, 'side pa'), a); if (note) li.append(p(note, 'small')); return li; })); return card(h(name), ...(about ? [p(about)] : []), ul);
}
function quiz() {
  const c = card(), q = mix(QUIZ).slice(0, 8); let i = 0, right = 0;
  const next = () => { if (i === q.length) { c.replaceChildren(h(`${right} of ${q.length}`), p(right === q.length ? 'Perfect. Ojalá everyone knew this.' : right > 4 ? 'Good ear. Watch for al- on the front and -te on the end.' : 'It’s a tricky mix. Look for al- on the front and -te on the end, then try again.'), btn('Another round', () => { c.replaceWith(quiz()); })); return; }
    const [w, a, why] = q[i], res = el('div'), o = el('div', 'picks'); let over = false; res.setAttribute('role', 'status');
    FROM.forEach((f, k) => { const b = btn(f, () => { if (over) return; over = true; b.classList.add(k === a ? 'right' : 'wrong'); if (k === a) right++; else o.children[a].classList.add('right'); const n = btn(i + 1 === q.length ? 'See your score' : 'Next', () => { i++; next(); }), d = el('div', 'actions'), box = el('div', 'answer'); n.className = ''; d.append(n); box.append(p(`${FROM[a]}: ${why}`)); res.append(box, d); n.focus({ preventScroll: true }); }); o.append(b); });
    c.replaceChildren(p(`${i + 1} of ${q.length}`, 'small'), h('Arabic, Aztec or Latin?'), hear(w, 'side pa'), o, res); };
  next(); return c;
}
const head = el('section', 'card qhead'), post = el('div', 'qpost'), art = el('img', 'art'), t = el('div'); art.src = 'azulejo.svg'; art.alt = ''; post.append(art); post.setAttribute('aria-hidden', 'true');
t.append(h('The Arabic inside your Spanish'), p('From 711 to 1492 there was a Muslim-ruled Spain, called al-Andalus: most of the peninsula at first, and only Granada by the end. Arabic was the language of its cities, farms and schools. Neighbors borrowed from each other for almost 800 years. Around 4,000 Spanish words and place names came out of it, and the ships carried them to Mexico.')); head.append(t, post);
const why = card(h('Why so many start with a- or al-'), p('Al- is Arabic for “the.” Spanish speakers heard al-birka as one word and kept it whole, so la alberca really says “the the-pond.”'), p('Before some letters, the l melts into the next sound: al + sukkar is said as-sukkar. That’s azúcar. Italian heard the same word without the “the,” and has zucchero.'), p('But not every al- word is Arabic. Almuerzo, alma, alto and algo are plain Latin.'));
const phrase = card(h('What about “si Dios quiere”?'), p('It matches in shāʾ allāh, “if God wills,” word for word, and people say it in the same places. But the same line is in the Bible too, so nobody can prove which one it came from.'), hear('Nos vemos mañana, si Dios quiere.', 'side pa'));
const src = card(h('Where to read more')), ul = el('ul', 'srcs'); [['Arabic influence on Spanish', 'https://en.wikipedia.org/wiki/Arabic_language_influence_on_the_Spanish_language', 'the long list, with the debated ones marked.'], ['Diccionario de la lengua española', 'https://dle.rae.es/', 'look up any word, and its origin comes first.']].forEach(([a, u, d]) => { const li = el('li'), x = el('a', '', a); x.href = u; x.rel = 'noopener'; li.append(x, ' ' + d); ul.append(li); }); src.append(ul);
box.classList.add('region'); const body = el('div', 'qbody'); body.append(why, ...WORDS.map(group), phrase, quiz(), src); box.append(head, body);
})();
