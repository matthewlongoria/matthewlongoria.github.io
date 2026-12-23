/* Causette's Québécois tab: Québec French next to the French of France. [English, Québec, France, note] */
(() => { 'use strict';
const U = window.tutor, { el, btn } = U, box = document.getElementById('quebec'), QC = { lang: 'qc', locale: 'fr-CA' };
const WORDS = [
['Meals', 'Every meal is one step off. If someone invites you to dîner in Montréal, come at noon.', [
['breakfast', 'le déjeuner', 'le petit déjeuner'], ['lunch', 'le dîner', 'le déjeuner'], ['dinner', 'le souper', 'le dîner']]],
['Food and drink', '', [
['a soft drink', 'une liqueur', 'un soda', 'In France, une liqueur is alcohol.'], ['blueberries', 'des bleuets', 'des myrtilles', 'In France, un bleuet is a cornflower.'], ['corn', 'du blé d’Inde', 'du maïs'], ['watermelon', 'un melon d’eau', 'une pastèque'], ['peanuts', 'des arachides', 'des cacahuètes'], ['ice cream', 'de la crème glacée', 'de la glace']]],
['Around town', '', [
['a corner store', 'un dépanneur', 'une supérette', 'In France, un dépanneur is a repairman.'], ['a car', 'un char', 'une voiture', 'In France, un char is a tank or a parade float.'], ['a parking lot', 'un stationnement', 'un parking'], ['to go shopping', 'magasiner', 'faire du shopping'], ['the weekend', 'la fin de semaine', 'le week-end'], ['to lock the door', 'barrer la porte', 'fermer la porte à clé']]],
['People', '', [
['my boyfriend', 'mon chum', 'mon copain', 'Un chum can also be just a friend.'], ['my girlfriend', 'ma blonde', 'ma copine', 'Any hair color.'], ['auntie', 'matante', 'tata'], ['uncle', 'mononcle', 'tonton']]],
['Clothes', '', [
['a winter hat', 'une tuque', 'un bonnet'], ['mittens', 'des mitaines', 'des moufles'], ['a sweater', 'un chandail', 'un pull'], ['a scarf', 'un foulard', 'une écharpe'], ['socks', 'des bas', 'des chaussettes', 'In France, des bas are stockings.'], ['sneakers', 'des espadrilles', 'des baskets', 'In France, espadrilles are canvas shoes with rope soles.']]],
['Home and phone', '', [
['a cell phone', 'un cellulaire', 'un portable'], ['an email', 'un courriel', 'un mail'], ['a washing machine', 'une laveuse', 'un lave-linge'], ['a dryer', 'une sécheuse', 'un sèche-linge'], ['a vacuum cleaner', 'une balayeuse', 'un aspirateur'], ['to take out the trash', 'sortir les vidanges', 'sortir les poubelles']]],
['Winter', '', [
['blowing snow', 'la poudrerie', 'la neige soufflée', 'France has no everyday word for it. In France, une poudrerie is a gunpowder factory.'], ['a snowbank', 'un banc de neige', 'un tas de neige'], ['slush', 'de la sloche', 'de la gadoue'], ['to shovel snow', 'pelleter', 'déblayer la neige']]]
];
const LINES = [
['Hello and thanks', '', [
['Hi!', 'Allô !', 'Salut !', 'In France, allô is only for answering the phone.'], ['Good morning!', 'Bon matin !', 'Bonjour !', 'You’ll hear it a lot. Style guides call it a copy of the English, so write bonjour.'], ['See you in a bit!', 'À tantôt !', 'À tout à l’heure !'], ['You’re welcome!', 'Bienvenue !', 'De rien !'], ['It’s fine, no problem.', 'C’est correct.', 'C’est bon.'], ['Not bad!', 'Pas pire !', 'Pas mal !']]],
['How you feel', '', [
['That’s fun!', 'C’est le fun !', 'C’est sympa !'], ['It’s boring.', 'C’est plate.', 'C’est nul.', 'Also: that’s a shame.'], ['I’m fed up.', 'Je suis tanné.', 'J’en ai marre.', 'A woman writes tannée. It sounds the same.'], ['I’m freaking out!', 'Je capote !', 'J’hallucine !', 'For good news or bad.'], ['You’re kidding me!', 'Tu me niaises !', 'Tu te moques de moi !'], ['I have trouble understanding.', 'J’ai de la misère à comprendre.', 'J’ai du mal à comprendre.'], ['I fell in love.', 'Je suis tombé en amour.', 'Je suis tombé amoureux.', 'A woman writes tombée.'], ['Don’t worry.', 'Inquiète-toi pas.', 'Ne t’inquiète pas.']]],
['Weather', '', [
['It’s freezing!', 'Il fait frette !', 'Il fait super froid !', 'Colder than froid.'], ['It’s raining.', 'Il mouille.', 'Il pleut.'], ['It’s pouring.', 'Il mouille à boire debout.', 'Il pleut des cordes.', 'Word for word: enough rain to drink standing up.']]],
['Sayings', '', [
['Don’t give up!', 'Lâche pas la patate !', 'N’abandonne pas !', 'Word for word: don’t drop the potato.'], ['Hang on, here we go!', 'Attache ta tuque !', 'Accroche-toi !', 'Tie on your winter hat.'], ['Pull up a chair.', 'Tire-toi une bûche.', 'Prends une chaise.', 'Pull yourself up a log.'], ['He’s nodding off.', 'Il cogne des clous.', 'Il pique du nez.', 'He’s hammering nails, because of the way his head drops.'], ['It’s not rocket science.', 'Ça prend pas la tête à Papineau.', 'Ce n’est pas sorcier.', 'It doesn’t take the head of Papineau, a 19th-century Québec leader known for his mind.']]]
];
const SOUNDS = [
['T and D get a buzz', 'Before the sounds i and u, t becomes ts and d becomes dz. This is the quickest way to spot a Québec accent: tu dis comes out close to “tsu dzee.”', ['Tu dis', 'mardi', 'petit', 'durant']],
['Short i, u and ou relax', 'Before a final consonant they loosen. Vite is close to the start of “vitamin,” and toute has the vowel of “put.”', ['vite', 'jupe', 'toute', 'musique']],
['Long vowels slide', 'A long vowel can glide into a second one. Fête leans toward “fight.” The stronger the glide, the more casual it sounds.', ['fête', 'père', 'neige', 'tempête']],
['Pairs Paris has mostly merged', 'Many speakers in France now say each pair the same way. In Québec they stay apart.', ['patte', 'pâte', 'brin', 'brun', 'mettre', 'maître']],
['The last a darkens', 'At the end of a word, a moves toward “aw.”', ['Canada', 'chat', 'là-bas']]
];
const ASK = [['C’est loin.', 'C’est-tu loin ?', 'Is it far?'], ['Tu viens.', 'Tu viens-tu ?', 'Are you coming?'], ['On y va.', 'On y va-tu ?', 'Shall we go?'], ['Ça te tente.', 'Ça te tente-tu ?', 'Do you feel like it?'], ['Vous avez faim.', 'Vous avez-tu faim ?', 'Are you hungry?']];
const SHORT = [['je suis', 'chu', 'Chu prêt.', 'I’m ready.'], ['je vais', 'm’as', 'M’as t’appeler.', 'I’m going to call you.'], ['il, ils', 'y', 'Y arrive demain.', 'He’s coming tomorrow.'], ['elle', 'a', 'A travaille à soir.', 'She works tonight.'], ['et puis', 'pis', 'Toi pis moi.', 'You and me.'], ['ça fait que', 'faque', 'Faque on reste ici.', 'So we’re staying here.'], ['bien', 'ben', 'C’est ben bon.', 'It’s really good.']];
const SMALL = [['pantoute', 'pas du tout', 'not at all'], ['icitte', 'ici', 'here'], ['astheure', 'maintenant', 'now'], ['à soir', 'ce soir', 'tonight'], ['coudonc', 'dis donc', 'say, by the way'], ['Ben là !', 'Quand même !', 'Oh, come on!']];

/* ---------- pieces ---------- */
let now = 0; const fr = (t, l = 'fr-CA') => { const n = el('b', '', t.replace(/ (?=[?!])/g, '\u00a0')); n.lang = l; return n; };
const say = (b, text, home) => { b.type = 'button'; b.addEventListener('click', async () => { const me = ++now; box.querySelectorAll('.on').forEach(x => x.classList.remove('on')); b.classList.add('on'); await U.speak(text, '', /\s/.test(text) ? 'phrase' : 'letter', home ? QC : null); if (me === now) b.classList.remove('on'); }); return b; };
const side = (text, home) => { const b = say(el('button', 'side ' + (home ? 'qc' : 'pa')), text, home); b.append(fr(text, home ? 'fr-CA' : 'fr-FR')); b.setAttribute('aria-label', `${text}, ${home ? 'Québec' : 'France'}`); return b; };
const card = (...n) => { const c = el('section', 'card'); c.append(...n); return c; }, h = t => el('h2', '', t), p = (t, c) => el('p', c || '', t);
function group([name, about, list]) {
  const ul = el('ul', 'duo'); ul.append(...list.map(([en, qc, pa, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: qc, kana: '', en, v: 'qc' })); li.append(top, side(qc, 1), side(pa)); if (note) li.append(p(note, 'small')); return li; }));
  const key = el('div', 'dkey'), k = (f, t) => { const s = el('span'), i = el('i', 'tag'); i.style.setProperty('--f', `url(${f})`); s.append(i, t); return s; }; key.setAttribute('aria-hidden', 'true'); key.append(k('flag-quebec.svg', 'Québec'), k('flag-france.svg', 'France'));
  return card(h(name), ...(about ? [p(about)] : []), key, ul);
}
const table = (heads, rows) => { const w = el('div', 'qscroll'), t = el('table'), r = el('tr'); r.append(...heads.map(x => { const c = el('th', '', x); c.scope = 'col'; return c; })); t.append(r, ...rows); w.append(t); return w; };
const cells = (...c) => { const r = el('tr'); r.append(...c.map(x => { const d = el('td'); d.append(x); return d; })); return r; };
const hear = text => { const b = say(el('button', 'hear'), text, 1); b.append(fr(text)); return b; };

const VIEW = {
  words: ['Words', () => WORDS.map(group)],
  lines: ['Phrases', () => LINES.map(group)],
  sounds: ['Sounds', () => [card(h('What your ear will notice'), p('Tap a word to hear it. These voices speak carefully. Real conversations go further.'), ...SOUNDS.flatMap(([t, about, w]) => { const c = el('div', 'chips'); c.append(...w.map(hear)); return [el('h3', '', t), p(about), c]; }))]],
  grammar: ['Grammar', () => [
    card(h('Ask with -tu'), p('Put -tu after the verb and a statement becomes a yes-or-no question. It doesn’t mean “you,” so it works with anyone: C’est-tu loin\u00a0? It’s for talking, not for formal writing.'), table(['Statement', 'Question', ''], ASK.map(([a, b, e]) => cells(fr(a), hear(b), e)))),
    card(h('Words squeezed together'), p('In quick speech the small words shrink. Learn to recognize them first. They look odd because people rarely write them outside of texts.'), table(['Full form', 'You hear', 'Example'], SHORT.map(([a, b, x, e]) => { const d = el('div'); d.append(hear(x), p(e, 'small')); return cells(a, fr(b), d); }))),
    card(h('Small words you’ll hear all day'), table(['Québec', 'France', ''], SMALL.map(([a, b, e]) => cells(hear(a), b, e)))),
    card(h('Tu comes sooner'), p('People move from vous to tu faster than in France, even with someone they’ve just met. Vous is still the safe choice with older people and in anything official. If they say tu to you, say tu back.'), p('Telling someone not to do something also changes order. France says “Ne t’inquiète pas.” Québec says:'), hear('Inquiète-toi pas.')),
    card(h('Why it split'), p('French settlers arrived in the 1600s. After Britain took over in 1763, contact with France dropped off, and the two went their own ways. Some of what sounds new to a Parisian is really old: déjeuner, dîner and souper were the usual names of the meals in France too, and astheure is simply “à cette heure.”'), p('The blue and white flag is the fleurdelisé, Québec’s flag since January 21, 1948.'))]],
  quiz: ['Quiz', () => [quiz()]]
};
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quiz() {
  const c = card(), sets = [WORDS, LINES].map(s => s.flatMap(g => g[2])), q = mix(sets.flat()).slice(0, 8); let i = 0, right = 0;
  const next = () => {
    if (i === q.length) { c.replaceChildren(h(`${right} of ${q.length}`), p(right === q.length ? 'Attache ta tuque, you’re ready for Montréal.' : right > 4 ? 'Pas pire ! That means not bad.' : 'Lâche pas la patate ! Don’t give up.'), btn('Another round', () => { c.replaceWith(quiz()); })); return; }
    const x = q[i], opts = el('div', 'picks'), res = el('div'); let over = false; res.setAttribute('role', 'status');
    mix([x, ...mix(sets.find(s => s.includes(x)).filter(y => y[0] !== x[0])).slice(0, 3)]).forEach(y => opts.append(btn(y[0], e => { if (over) return; over = true; const ok = y === x, me = e.currentTarget; me.classList.add(ok ? 'right' : 'wrong'); if (ok) right++; else [...opts.children].find(b => b.textContent === x[0]).classList.add('right');
      const a = el('div', 'answer'), s = p('In France: '), n = btn(i + 1 === q.length ? 'See your score' : 'Next', () => { i++; next(); }), d = el('div', 'actions'); s.append(fr(x[2], 'fr-FR')); a.append(s); if (x[3]) a.append(p(x[3], 'small')); n.className = ''; d.append(n); res.append(a, d); n.focus({ preventScroll: true }); })));
    c.replaceChildren(p(`${i + 1} of ${q.length}`, 'small'), h('What does this mean in Québec?'), side(x[1], 1), opts, res);
  };
  next(); return c;
}

/* ---------- page ---------- */
const head = el('section', 'card qhead'), post = el('div', 'qpost'), pole = el('div', 'pole'), flag = el('div', 'flag'), nav = el('div', 'chips'), body = el('div', 'qbody'), voice = el('p', 'small');
flag.style.setProperty('--f', 'url(flag-quebec.svg)'); for (let i = 0; i < 12; i++) { const s = el('i'); s.style.setProperty('--i', i); flag.append(s); } pole.append(flag); post.append(pole); post.setAttribute('aria-hidden', 'true');
const text = el('div'); text.append(h('French, the Québec way'), p('The rest of Causette teaches the French of France. This part is for Québec: what people say there, how it sounds, and what the same thing is in France. Tap anything to hear it.'), voice);
head.append(text, post, nav); box.append(head, body);
let view = Object.hasOwn(VIEW, U.store.get('qview', '')) ? U.store.get('qview', '') : 'words';
nav.append(...Object.entries(VIEW).map(([k, [t]]) => { const b = btn(t, () => { view = k; U.store.set('qview', k); draw(); }); b.dataset.v = k; return b; }));
function draw() { ++now; nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); body.replaceChildren(...VIEW[view][1]()); }
function note() { const v = U.accent(QC); voice.textContent = v === 'natural' ? 'Québec side: a natural Canadian French voice.' : v === 'device' ? 'Québec side: the Canadian French voice on this device.' : 'This device has no Canadian French voice, so both sides use a voice from France. On an iPhone, add one in Settings: search for Spoken Content, open Voices, then French (Canada).'; }
addEventListener('voice', note); window.speechSynthesis?.addEventListener?.('voiceschanged', () => setTimeout(note)); box.addEventListener('shown', note); draw(); note();
})();
