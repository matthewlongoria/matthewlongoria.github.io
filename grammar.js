/* Kaiwa's grammar tab: how Japanese sentences work, for English speakers. Block = "written|reading|gloss|role". */
(() => { 'use strict';
const T = window.TUTOR, { el, btn, speak, show, partner, pick } = window.tutor, box = document.getElementById('grammar');
const ja = (tag, cls, t) => { const n = el(tag, cls, t); n.lang = 'ja'; return n; }, P = t => rich(el('p'), t);
// **bold** and {Japanese} inside plain copy
function rich(n, t) { t.split(/(\*\*.+?\*\*|\{.+?\})/).forEach(s => n.append(s.startsWith('**') ? el('b', '', s.slice(2, -2)) : s.startsWith('{') ? ja('span', '', s.slice(1, -1)) : s)); return n; }
const low = s => s.toLowerCase().replace(/[.?!]/g, '');
function block(b) {
  const [jp, kana, gloss, role = 'x'] = b.split('|'), n = el('span', 'blk b-' + role), k = kana || jp;
  n.append(ja('span', 'k', /[一-龯々]/.test(jp) ? k.replace(/ /g, '') : ''), ja('b', '', jp), el('span', 'r', low(T.romaji(k))), el('span', 'g', gloss)); return n;
}
const text = list => list.map(b => b.split('|')[0]).join('');
function sentence(list, en, lit) {
  const b = el('button', 'sent'); b.type = 'button'; const row = el('span', 'row'); row.append(...list.map(block)); b.append(row, el('span', 'en', en)); if (lit) b.append(el('span', 'small', 'Word for word: ' + lit));
  b.onclick = async () => { b.classList.add('on'); await speak(text(list)); b.classList.remove('on'); }; return b;
}
const english = list => { const d = el('div', 'sent eng'), r = el('span', 'row'); r.append(...list.map(b => { const [w, role] = b.split('|'), n = el('span', 'blk b-' + role); n.append(el('b', '', w)); return n; })); d.append(r); return d; };
const table = (head, rows, cls = '') => { const w = el('div', 'scroll'), t = el('table', cls), h = el('tr'); h.append(...head.map(x => el('th', '', x))); t.append(h); rows.forEach(r => { const tr = el('tr'); r.forEach((c, i) => tr.append(rich(el(i ? 'td' : 'th'), c))); t.append(tr); }); w.append(t); return w; };
const trap = t => { const d = el('div', 'trap'); d.append(el('b', '', 'Watch out'), rich(el('p'), t)); return d; };

/* toy 1: move the blocks around; the particles keep the meaning */
function shuffle() {
  const d = el('div', 'toy'), row = el('div', 'row'), say = el('p', 'small'), V = '飲みます。|のみます。|drink|verb';
  let L = ['日曜日に|にちようび に|on Sunday|time', 'カフェで|カフェ で|at a café|place', '友だちと|ともだち と|with a friend|with', 'コーヒーを|コーヒー を|coffee|obj'];
  const draw = first => { row.replaceChildren(...L.map((b, i) => { const x = el('button', 'plain'); x.type = 'button'; x.append(block(b)); x.setAttribute('aria-label', `Move “${b.split('|')[2]}” to the front`); x.onclick = () => { L.unshift(L.splice(i, 1)[0]); draw(true); }; return x; }), block(V)); if (first) { row.firstChild.focus({ preventScroll: true }); say.textContent = `Still “I drink coffee with a friend at a café on Sunday.” What moved to the front just gets a little more attention.`; } };
  say.textContent = 'Tap any block to move it to the front.'; draw(); d.append(el('h4', '', 'Try it: move the blocks'), row, say, btn('Hear this order', () => speak(text([...L, V])))); return d;
}
/* toy 2: stack endings on a verb */
function stack() {
  const d = el('div', 'toy'), out = el('div', 'row big'), en = el('p', 'means'), opts = el('div', 'chips'), on = {}; let now = '';
  const names = [['make', 'make someone'], ['want', 'want to'], ['neg', 'not'], ['past', 'past'], ['pol', 'polite']];
  opts.append(...names.map(([k, t]) => { const b = btn(t, () => { on[k] = !on[k]; b.setAttribute('aria-pressed', on[k]); draw(); }); b.setAttribute('aria-pressed', 'false'); return b; }));
  function draw() {
    const s = ['食べ|たべ|eat|verb']; if (on.make) s.push('させ|させ|make|e1');
    if (on.want) { s.push(on.neg ? 'たく|たく|want|e2' : on.past ? 'たかっ|たかっ|want|e2' : 'たい|たい|want|e2'); if (on.neg) s.push(on.past ? 'なかっ|なかっ|not|e3' : 'ない|ない|not|e3'); if (on.past) s.push('た|た|past|e4'); if (on.pol) s.push('です|です|polite|e5'); }
    else if (on.pol) { s.push(on.neg ? 'ませ|ませ|polite|e5' : on.past ? 'まし|まし|polite|e5' : 'ます|ます|polite|e5'); if (on.neg) s.push('ん|ん|not|e3'); if (on.past) s.push(on.neg ? 'でした|でした|past|e4' : 'た|た|past|e4'); }
    else if (on.neg) { s.push(on.past ? 'なかっ|なかっ|not|e3' : 'ない|ない|not|e3'); if (on.past) s.push('た|た|past|e4'); }
    else s.push(on.past ? 'た|た|past|e4' : 'る|る|plain|e5');
    now = text(s); const whole = s.map(x => x.split('|')[1]).join('');
    out.replaceChildren(...s.map(b => { const [jp, k, g, r] = b.split('|'), n = el('span', 'blk b-' + r); n.append(ja('span', 'k', jp === '食べ' ? k : ''), ja('b', '', jp), el('span', 'g', g)); return n; }));
    const act = on.make ? 'make them eat' : 'eat', past = on.make ? 'made them eat' : 'ate';
    en.textContent = `${low(T.romaji(whole)).replace(/desu$/, ' desu')}: “I ${on.want ? (on.neg ? (on.past ? 'didn’t want to ' : 'don’t want to ') : on.past ? 'wanted to ' : 'want to ') + act : on.neg ? (on.past ? 'didn’t ' : 'don’t ') + act : on.past ? past : act}”${on.pol ? ', politely' : ''}`;
  }
  draw(); d.append(el('h4', '', 'Try it: build a verb'), opts, out, en, btn('Hear it', () => speak(now))); return d;
}

const L = [
{ id: 'order', t: 'The verb comes last', jp: '語順', d: () => [
  P('English is a line: who, does, what. Japanese gathers everything first and puts the action at the very end.'),
  english(['I|top', 'eat|verb', 'sushi.|obj']), sentence(['私は|わたし は|I|top', 'すしを|すし を|sushi|obj', '食べます。|たべます。|eat|verb'], 'I eat sushi.'),
  P('The bigger rule behind it: **the main word always comes after whatever describes it.** So the verb follows its details, a noun follows its adjectives, and “because” or “if” comes after its reason, not before.'),
  trap('You won’t know if a sentence is past, negative or a question until the last word. Listen to the end before you answer.')],
  q: ['Where does the verb go?', ['Right after the subject', 'At the end', 'At the start'], 1, 'Details first, action last.'], s: 'Small talk about what the learner eats and drinks each day, using short sentences that end in a verb.' },
{ id: 'particles', t: 'Little tags do the work of word order', jp: '助詞', d: () => [
  P('In English, “the dog bit the man” and “the man bit the dog” differ only by order. Japanese puts a small tag, called a **particle**, after each word to say what its job is. Because the tag travels with the word, the order can change and the meaning holds.'), shuffle(),
  table(['Tag', 'What it marks', 'Example'], [['{は} wa', 'the topic: “as for…”', '{私は} as for me'], ['{が} ga', 'the subject: who or what does it', '{雨が} the rain'], ['{を} o', 'the thing acted on', '{本を} a book'], ['{に} ni', 'a point: a time, a goal, where something is', '{七時に} at seven'], ['{で} de', 'where an action happens, or what you use', '{電車で} by train'], ['{へ} e', 'direction', '{東京へ} toward Tokyo'], ['{と} to', 'with, or “and” between nouns', '{友だちと} with a friend'], ['{の} no', 'belonging, like ’s', '{私の} my'], ['{も} mo', 'also', '{私も} me too'], ['{から} / {まで}', 'from / until', '{九時から} from nine']]),
  trap('Three tags are said differently from how they’re spelled: {は} is “wa,” {へ} is “e,” and {を} is “o.” The tag goes **after** its word, never before it like English “to” or “at.”')],
  q: ['“I drink water.” Which tag goes after 水 (water)?', ['は', 'を', 'で'], 1, 'Water is the thing acted on, so 水を飲みます.'], s: 'Friends planning a weekend: ask where, when, with whom and how, so the learner uses に, で, と and を.' },
{ id: 'topic', t: 'Topic is not the same as subject', jp: 'は と が', d: () => [
  P('This is the idea English doesn’t have. {は} sets the stage: “As for this…” Then you say something about it. {が} points at who or what actually does the thing. One sentence can have both.'),
  sentence(['象は|ぞう は|as for elephants|top', '鼻が|はな が|the trunk|sub', '長い。|ながい。|is long|verb'], 'Elephants have long trunks.', 'As for elephants, trunk is long.'),
  P('It also explains sentences that look absurd in translation. At a restaurant:'),
  sentence(['私は|わたし は|as for me|top', 'うなぎです。|うなぎ です。|eel is|verb'], 'I’ll have the eel.', 'As for me, eel.'),
  P('When both are possible, {は} says the news comes later in the sentence, and {が} says **this** is the news.'),
  sentence(['田中さんは|たなかさん は|as for Tanaka|top', '来ました。|きました。|came|verb'], 'Tanaka came. (We were talking about Tanaka.)'), sentence(['田中さんが|たなかさん が|Tanaka|sub', '来ました。|きました。|came|verb'], 'Tanaka came. (That’s who it was.)'),
  trap('Question words such as {だれ} (who) and {何} (what) can’t be a normal topic, because you can’t set the stage with something unknown. As a subject they take {が}: {だれが来ましたか？}')],
  q: ['Someone asks “Who came?” How do you answer?', ['田中さんは来ました', '田中さんが来ました'], 1, 'Tanaka is the new information, so が.'], s: 'Talk about family and friends: who does what, so the learner uses は and が.' },
{ id: 'drop', t: 'Leave out what’s obvious', jp: '省略', d: () => [
  P('English needs a subject even when it means nothing, as in “**it** is raining.” Japanese drops anything both people already know, very often “I” and “you.”'),
  sentence(['食べました。|たべました。|ate|verb'], 'I ate. / She ate. / They ate it.'), sentence(['コーヒー、|コーヒー、|coffee|obj', '好きですか？|すき です か？|liked?|verb'], 'Do you like coffee?'),
  P('So a full sentence can be one word. The listener fills in the rest from the situation.'),
  trap('Saying {私は} in every sentence sounds self-centered, and {あなた} (you) can sound cold. Use the person’s name with {さん}, or say nothing.')],
  q: ['What’s the natural way to say “I’m going” when it’s clearly about you?', ['私は行きます', '行きます'], 1, 'The “I” is already obvious.'], s: 'Quick everyday chat with short answers, where the learner leaves out “I” and “you”.' },
{ id: 'verbs', t: 'Verbs stack endings', jp: '活用', d: () => [
  P('Where English adds separate words (“did not want to make”), Japanese glues pieces onto the end of the verb, one after another, in a fixed order.'), stack(),
  P('What you **don’t** have to learn is the good news. The verb never changes for I, you or they. There are only two tenses, past and not-past, so the same form covers “I eat” and “I will eat.” And only two verbs are truly irregular: {する} (do) and {来る} (come).'),
  sentence(['明日|あした|tomorrow|time', '行きます。|いきます。|go|verb'], 'I’ll go tomorrow.'),
  P('Most verbs belong to one of two groups. Verbs like {食べる} drop {る} and add the ending. Verbs like {飲む} shift their last sound first: {飲まない}, {飲みます}, {飲む}, {飲めば}, {飲もう}. Those follow the kana row ma, mi, mu, me, mo.')],
  q: ['食べなかった means…', ['doesn’t eat', 'didn’t eat', 'didn’t want to eat'], 1, '食べ + なかっ (not) + た (past).'], s: 'Talk about what the learner did yesterday, did not do, and wants to do tomorrow.' },
{ id: 'adj', t: 'Some adjectives behave like verbs', jp: '形容詞', d: () => [
  P('There are two kinds. **い-adjectives** contain their own “is,” so they take tense and “not” themselves. **な-adjectives** act like nouns, and need {な} before a noun and {です} at the end.'),
  table(['', '高い expensive', '静か quiet'], [['is', '{高いです}', '{静かです}'], ['isn’t', '{高くないです}', '{静かじゃないです}'], ['was', '{高かったです}', '{静かでした}'], ['wasn’t', '{高くなかったです}', '{静かじゃなかったです}'], ['before a noun', '{高い本}', '{静かな町}']], 'wrap'),
  trap('{高いでした} is the classic mistake. The past belongs inside the adjective: {高かったです}. Also, {きれい} (pretty) and {きらい} (disliked) end in {い} but are な-adjectives.')],
  q: ['How do you say “It was expensive”?', ['高いでした', '高かったです'], 1, 'い-adjectives carry the past themselves.'], s: 'Describe a trip or a meal: was it good, cheap, quiet, crowded? The learner practices adjectives in the past.' },
{ id: 'describe', t: 'Descriptions pile up in front', jp: '修飾', d: () => [
  P('English hangs long descriptions after a noun with “that,” “which” or “who.” Japanese has none of those words. You put the whole description, even a full sentence, straight in front of the noun.'),
  sentence(['本|ほん|book|obj'], 'a book'), sentence(['買った|かった|bought|verb', '本|ほん|book|obj'], 'the book I bought'), sentence(['昨日|きのう|yesterday|time', '買った|かった|bought|verb', '本|ほん|book|obj'], 'the book I bought yesterday'),
  sentence(['友だちが|ともだち が|a friend|sub', '昨日|きのう|yesterday|time', '買った|かった|bought|verb', '本|ほん|book|obj'], 'the book that my friend bought yesterday'),
  trap('Inside a description, use the plain form ({買った}, not {買いました}), and mark its subject with {が}, not {は}.')],
  q: ['食べたケーキ means…', ['I ate cake', 'the cake I ate'], 1, 'A plain verb right before a noun describes the noun.'], s: 'Show-and-tell: ask the learner about the book they read, the game they played, the food they ate.' },
{ id: 'count', t: 'No plurals, no “the,” but counters', jp: '助数詞', d: () => [
  P('{猫} can be a cat, the cat, cats or the cats. Context decides. There are also two verbs for “there is”: {いる} for people and animals, {ある} for things.'),
  sentence(['猫が|ねこ が|cat|sub', 'います。|います。|there is|verb'], 'There’s a cat. / There are cats.'),
  P('When you do count, the number needs a counter that fits the thing, the way English says “three **sheets** of paper.”'),
  table(['Counts', 'Three of them', 'Reading'], [['people', '{三人}', '{さんにん} sannin'], ['small animals', '{三匹}', '{さんびき} sanbiki'], ['long, thin things', '{三本}', '{さんぼん} sanbon'], ['flat things', '{三枚}', '{さんまい} sanmai'], ['books', '{三冊}', '{さんさつ} sansatsu'], ['most things', '{三つ}', '{みっつ} mittsu']]),
  trap('Stuck for a counter? {一つ、二つ、三つ} (hitotsu, futatsu, mittsu) works for most objects up to nine. Don’t use it for people.')],
  q: ['“There’s a dog.” 犬が…', ['あります', 'います'], 1, 'Living things that move take いる.'], s: 'Shopping at a small market: ask how many of each thing the learner wants.' },
{ id: 'te', t: 'て links one thing to the next', jp: 'て形', d: () => [
  P('The **て-form** is a verb that isn’t finished yet. It says “and…” and hands over to whatever follows. Only the last verb carries the tense.'),
  sentence(['起きて、|おきて、|get up and|verb', 'コーヒーを|コーヒー を|coffee|obj', '飲んで、|のんで、|drink and|verb', '仕事に|しごと に|to work|place', '行きます。|いきます。|go|verb'], 'I get up, drink coffee and go to work.'),
  P('Add a helper after it and you get many everyday patterns for free:'),
  table(['Pattern', 'Meaning', 'Example'], [['{〜ています}', 'be doing', '{食べています} I’m eating'], ['{〜てください}', 'please do', '{待ってください} please wait'], ['{〜てもいいですか}', 'may I…?', '{見てもいいですか} may I look?'], ['{〜てみます}', 'try doing', '{食べてみます} I’ll try it'], ['{〜てから}', 'after doing', '{食べてから} after eating']])],
  q: ['待っています means…', ['please wait', 'I’m waiting', 'I waited'], 1, 'て + います is an action in progress.'], s: 'Ask the learner about their morning routine, step by step, and what they are doing now.' },
{ id: 'polite', t: 'Politeness is part of the grammar', jp: '敬語', d: () => [
  P('In English you choose polite words. In Japanese you choose a verb form every time you speak, based on who you’re talking to and who you’re talking about.'),
  table(['Level', '“eat”', 'When'], [['Plain', '{食べる}', 'family, close friends, diaries, inside longer sentences'], ['Polite', '{食べます}', 'the safe default with anyone else'], ['Respectful', '{召し上がります}', 'raising the other person: a guest or customer eats'], ['Humble', '{いただきます}', 'lowering yourself: I eat or receive']]),
  P('That’s why {いただきます} is said before a meal: “I humbly receive.”'),
  trap('Never use respectful forms about yourself, and don’t add {さん} to your own name. As a learner, {です} and {ます} are right almost everywhere.')],
  q: ['You’re talking to a shop clerk. Which is the safe choice?', ['食べる', '食べます', '召し上がります'], 1, 'です and ます fit almost any stranger.'], s: 'The learner is a guest at a nice restaurant. You are polite staff.' },
{ id: 'end', t: 'One sound at the end changes the mood', jp: '終助詞', d: () => [
  P('Word order never changes for a question. You add {か}. Other small sounds at the end show how you feel about what you said, which English mostly does with tone.'),
  sentence(['暑いです|あつい です|is hot|verb', 'か？|か？|question|e1'], 'Is it hot?'), sentence(['暑いです|あつい です|is hot|verb', 'ね。|ね。|right?|e2'], 'It’s hot, isn’t it? (We both feel it.)'), sentence(['暑いです|あつい です|is hot|verb', 'よ。|よ。|I’m telling you|e3'], 'It’s hot, you know. (New to you.)'),
  trap('{よ} on everything sounds pushy. {ね} is the friendly one, and agreeing with {そうですね} keeps any conversation going.')],
  q: ['You and a friend are both looking at a pretty view. Which fits?', ['きれいですね', 'きれいですよ'], 0, 'You both see it, so share the feeling with ね.'], s: 'Chatting about the weather and the view, trading comments with ね and よ.' }
];

let done = []; try { done = JSON.parse(localStorage.getItem('kaiwa.grammar')) || []; } catch {}
const card = el('div', 'card'), prog = el('p', 'small');
const count = () => { const n = L.filter(l => done.includes(l.id)).length; prog.textContent = n ? `${n} of ${L.length} checks passed.` : `${L.length} short lessons, best in order. Each ends with a one-question check.`; };
card.append(el('h2', '', 'How Japanese grammar works'), P('Most of what makes Japanese feel hard is that English habits don’t transfer. Three ideas explain a lot of it: **English shows each word’s job by its position. Japanese shows it with a tag. And the main word waits until the end.** Tap any Japanese sentence to hear it.'), prog); count();
const key = el('p', 'rkey'); [['top', 'topic'], ['sub', 'subject'], ['obj', 'object'], ['time', 'time, place'], ['verb', 'verb']].forEach(([c, t]) => { const s = el('span', 'blk b-' + c, t); key.append(s); }); card.append(key); box.append(card);
const all = [];
L.forEach((l, i) => {
  const d = el('details', 'lesson'), s = el('summary'), n = el('span', 'n', String(i + 1)), t = el('span', 't', l.t); s.append(n, t, ja('span', 'j', l.jp)); d.append(s); all.push(d);
  const mark = () => { const ok = done.includes(l.id); d.classList.toggle('ok', ok); n.setAttribute('aria-label', ok ? `${i + 1}, passed` : String(i + 1)); }; mark();
  let made = false; d.addEventListener('toggle', () => { if (!d.open || made) return; made = true;
    const b = el('div', 'body'), [q, o, a, why] = l.q, chk = el('div', 'check'), res = el('p', 'small'); res.setAttribute('role', 'status'); b.append(...l.d());
    const ops = el('div', 'opts'); ops.append(...o.map((x, k) => { const c = btn(x, () => { ops.querySelectorAll('button').forEach(z => z.classList.remove('right', 'wrong')); c.classList.add(k === a ? 'right' : 'wrong'); res.textContent = (k === a ? 'Yes. ' : 'Not that one. ') + (k === a ? why : 'Try again.'); if (k === a && !done.includes(l.id)) { done.push(l.id); try { localStorage.setItem('kaiwa.grammar', JSON.stringify(done)); } catch {} mark(); count(); } }); if (/[ぁ-龯]/.test(x)) c.lang = 'ja'; return c; }));
    chk.append(el('h4', '', 'Quick check'), P(q), ops, res); const act = el('div', 'actions');
    if (L[i + 1]) act.append(btn('Next: ' + L[i + 1].t, () => { d.open = false; all[i + 1].open = true; all[i + 1].scrollIntoView({ block: 'start' }); all[i + 1].firstChild.focus({ preventScroll: true }); }));
    const go = btn(`Use it with ${partner()}`, () => { if (window.tutor.busy()) return show('speak'); pick('custom'); document.getElementById('customWrap').hidden = false; document.getElementById('custom').value = l.s; }); box.addEventListener('shown', () => { go.textContent = `Use it with ${partner()}`; }); act.append(go);
    b.append(chk, act); d.append(b); }); box.append(d);
});
all[0].open = true;
})();
