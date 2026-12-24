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
  b.onclick = async () => { b.classList.add('on'); await speak(text(list), list.map(x => x.split('|')[1] || x.split('|')[0]).join(''), 'phrase'); b.classList.remove('on'); }; return b;
}
const english = list => { const d = el('div', 'sent eng'), r = el('span', 'row'); r.append(...list.map(b => { const [w, role] = b.split('|'), n = el('span', 'blk b-' + role); n.append(el('b', '', w)); return n; })); d.append(r); return d; };
const table = (head, rows, cls = '') => { const w = el('div', 'scroll'), t = el('table', cls), h = el('tr'); h.append(...head.map(x => rich(el('th'), x))); t.append(h); rows.forEach(r => { const tr = el('tr'); r.forEach((c, i) => tr.append(rich(el(i ? 'td' : 'th'), c))); t.append(tr); }); t.querySelectorAll('[lang=ja]').forEach(x => { if (x.textContent.length < 8) x.classList.add('nb'); }); w.append(t); return w; };
const why = t => { const d = el('div', 'why'); d.append(el('b', '', 'Why it’s like this'), rich(el('p'), t)); return d; };
const trap = t => { const d = el('div', 'trap'); d.append(el('b', '', 'Watch out'), rich(el('p'), t)); return d; };

/* toy 1: move the blocks around; the particles keep the meaning */
function shuffle() {
  const d = el('div', 'toy'), row = el('div', 'row'), say = el('p', 'small'), V = '飲みます。|のみます。|drink|verb';
  let L = ['日曜日に|にちようび に|on Sunday|time', 'カフェで|カフェ で|at a café|place', '友だちと|ともだち と|with a friend|with', 'コーヒーを|コーヒー を|coffee|obj'];
  const draw = first => { row.replaceChildren(...L.map((b, i) => { const x = el('button', 'plain'); x.type = 'button'; x.append(block(b)); x.setAttribute('aria-label', `Move “${b.split('|')[2]}” to the front`); x.onclick = () => { L.unshift(L.splice(i, 1)[0]); draw(true); }; return x; }), block(V)); if (first) { row.firstChild.focus({ preventScroll: true }); say.textContent = `Still “I drink coffee with a friend at a café on Sunday.” What moved to the front just gets a little more attention.`; } };
  say.textContent = 'Tap any block to move it to the front.'; draw(); d.append(el('h4', '', 'Try it: move the blocks'), row, say, btn('Hear this order', () => speak(text([...L, V]), 'にちようびにカフェでともだちとコーヒーをのみます', 'phrase'))); return d;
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
  draw(); d.append(el('h4', '', 'Try it: build a verb'), opts, out, en, btn('Hear it', () => speak(now, '', 'phrase'))); return d;
}

const pairs = rows => { const d = el('div', 'pairs'); rows.forEach(r => { const w = el('div'); r.forEach(([jp, kana, en, beat]) => { const b = el('button', 'pairb'); b.type = 'button'; b.append(ja('b', '', jp), el('span', 'beats', beat), el('span', '', en)); b.onclick = () => speak(kana, '', 'letter'); w.append(b); }); d.append(w); }); return d; };
const L = [
{ id: 'beat', t: 'Every kana is one beat', jp: '拍', d: () => [
  P('Before grammar, the rhythm. English squeezes some syllables and stretches others. Japanese gives **every kana the same length**, like taps on a table. Change the number of beats and you’ve said a different word.'),
  P('Tap each one and count along:'),
  pairs([[['おばさん', 'おばさん', 'aunt', 'o · ba · sa · n'], ['おばあさん', 'おばあさん', 'grandmother', 'o · ba · a · sa · n']], [['来て', 'きて', 'come', 'ki · te'], ['切手', 'きって', 'postage stamp', 'ki · (pause) · te']], [['ビル', 'ビル', 'building', 'bi · ru'], ['ビール', 'ビール', 'beer', 'bi · i · ru']], [['病院', 'びょういん', 'hospital', 'byo · o · i · n'], ['美容院', 'びよういん', 'hair salon', 'bi · yo · o · i · n']]]),
  P('The small {っ} is a full beat of silence. {ん} is a full beat too. Small {ゃ ゅ ょ} are the exception: they join the kana before them and share its beat.'),
  P('**Pitch.** Instead of stressing a syllable louder, Japanese moves the voice up and down. In Tokyo, {箸} (chopsticks) starts high, **HA**-shi, and {橋} (bridge) starts low, ha-**SHI**. In Osaka it’s often the other way around, so people rely on context, and so can you. Copy the melody you hear and don’t worry about memorizing it yet.'),
  P('**Vanishing vowels.** Between soft sounds, i and u nearly disappear: {です} is “des,” {好き} is “ski,” {ました} is “mashta.”'),
  trap('In rōmaji, “ou” is a long o, not “oh-oo.” {ありがとう} ends in a held “toh.”')],
  q: ['How many beats does きって have?', ['Two', 'Three', 'Four'], 1, 'ki, a beat of silence, te.'], s: 'Very slow small talk at a post office and a café, using words with long vowels and small っ.' },
{ id: 'order', t: 'The verb comes last', jp: '語順', d: () => [
  P('English is a line: who, does, what. Japanese gathers everything first and puts the action at the very end.'),
  english(['I|top', 'eat|verb', 'sushi.|obj']), sentence(['私は|わたし は|I|top', 'すしを|すし を|sushi|obj', '食べます。|たべます。|eat|verb'], 'I eat sushi.'),
  P('The bigger rule behind it: **the main word always comes after whatever describes it.** So the verb follows its details, a noun follows its adjectives, and “because” or “if” comes after its reason, not before.'),
  P('Linguists call this **head-final**. It’s consistent: once you expect the important word last, almost every Japanese phrase is built the way you’d guess.'),
  table(['English', 'Japanese', 'What comes last'], [['**in** Tokyo', '{東京で}', 'the marker'], ['**red** car', '{赤い車}', 'the noun'], ['**because** it’s cold', '{寒いから}', 'the “because”'], ['**can** read', '{読める}', 'the “can”'], ['I think **that**…', '{…と思います}', 'the thinking']]),
  trap('You won’t know if a sentence is past, negative or a question until the last word. Listen to the end before you answer.')],
  q: ['Where does the verb go?', ['Right after the subject', 'At the end', 'At the start'], 1, 'Details first, action last.'], s: 'Small talk about what the learner eats and drinks each day, using short sentences that end in a verb.' },
{ id: 'particles', t: 'Little tags do the work of word order', jp: '助詞', d: () => [
  P('In English, “the dog bit the man” and “the man bit the dog” differ only by order. Japanese puts a small tag, called a **particle**, after each word to say what its job is. Because the tag travels with the word, the order can change and the meaning holds.'), shuffle(),
  table(['Tag', 'What it marks', 'Example'], [['{は} wa', 'the topic: “as for…”', '{私は} as for me'], ['{が} ga', 'the subject: who or what does it', '{雨が} the rain'], ['{を} o', 'the thing acted on', '{本を} a book'], ['{に} ni', 'a point: a time, a goal, where something is', '{七時に} at seven'], ['{で} de', 'where an action happens, or what you use', '{電車で} by train'], ['{へ} e', 'direction', '{東京へ} toward Tokyo'], ['{と} to', 'with, or “and” between nouns', '{友だちと} with a friend'], ['{の} no', 'belonging, like ’s', '{私の} my'], ['{も} mo', 'also', '{私も} me too'], ['{から} / {まで}', 'from / until', '{九時から} from nine']]),
  P('**に or で for places?** Use {に} for where something exists or ends up, and {で} for where an action takes place. {東京にいます} (I’m in Tokyo) but {東京で働きます} (I work in Tokyo).'),
  why('{は}, {へ} and {を} keep their old spelling. When kana spelling was modernized in 1946, these three were left alone because they’re so common.'),
  trap('Three tags are said differently from how they’re spelled: {は} is “wa,” {へ} is “e,” and {を} is “o.” The tag goes **after** its word, never before it like English “to” or “at.”')],
  q: ['“I drink water.” Which tag goes after 水 (water)?', ['は', 'を', 'で'], 1, 'Water is the thing acted on, so 水を飲みます.'], s: 'Friends planning a weekend: ask where, when, with whom and how, so the learner uses に, で, と and を.' },
{ id: 'topic', t: 'Topic is not the same as subject', jp: 'は と が', d: () => [
  P('This is the idea English doesn’t have. {は} sets the stage: “As for this…” Then you say something about it. {が} points at who or what actually does the thing. One sentence can have both.'),
  sentence(['象は|ぞう は|as for elephants|top', '鼻が|はな が|the trunk|sub', '長い。|ながい。|is long|verb'], 'Elephants have long trunks.', 'As for elephants, trunk is long.'),
  P('It also explains sentences that look absurd in translation. At a restaurant:'),
  sentence(['私は|わたし は|as for me|top', 'うなぎです。|うなぎ です。|eel is|verb'], 'I’ll have the eel.', 'As for me, eel.'),
  P('{は} also sets up a **contrast**. {肉は食べます} suggests “meat I eat (but maybe not fish).” That’s why {は} so often shows up with “not”: {お酒は飲みません}.'),
  P('When both are possible, {は} says the news comes later in the sentence, and {が} says **this** is the news.'),
  sentence(['田中さんは|たなかさん は|as for Tanaka|top', '来ました。|きました。|came|verb'], 'Tanaka came. (We were talking about Tanaka.)'), sentence(['田中さんが|たなかさん が|Tanaka|sub', '来ました。|きました。|came|verb'], 'Tanaka came. (That’s who it was.)'),
  trap('Question words such as {だれ} (who) and {何} (what) can’t be a normal topic, because you can’t set the stage with something unknown. As a subject they take {が}: {だれが来ましたか？}')],
  q: ['Someone asks “Who came?” How do you answer?', ['田中さんは来ました', '田中さんが来ました'], 1, 'Tanaka is the new information, so が.'], s: 'Talk about family and friends: who does what, so the learner uses は and が.' },
{ id: 'drop', t: 'Leave out what’s obvious', jp: '省略', d: () => [
  P('English needs a subject even when it means nothing, as in “**it** is raining.” Japanese drops anything both people already know, very often “I” and “you.”'),
  sentence(['食べました。|たべました。|ate|verb'], 'I ate. / She ate. / They ate it.'), sentence(['コーヒー、|コーヒー、|coffee|obj', '好きですか？|すき です か？|liked?|verb'], 'Do you like coffee?'),
  P('Grammar gives clues about who is meant. Polite and humble forms, giving verbs and feeling words all point at a person. {ほしい} (want) and {うれしい} (happy) are about you in a statement, and about the listener in a question.'),
  P('So a full sentence can be one word. The listener fills in the rest from the situation.'),
  trap('Saying {私は} in every sentence sounds self-centered, and {あなた} (you) can sound cold. Use the person’s name with {さん}, or say nothing.')],
  q: ['What’s the natural way to say “I’m going” when it’s clearly about you?', ['私は行きます', '行きます'], 1, 'The “I” is already obvious.'], s: 'Quick everyday chat with short answers, where the learner leaves out “I” and “you”.' },
{ id: 'verbs', t: 'Verbs stack endings', jp: '活用', d: () => [
  P('Where English adds separate words (“did not want to make”), Japanese glues pieces onto the end of the verb, one after another, in a fixed order.'), stack(),
  P('What you **don’t** have to learn is the good news. The verb never changes for I, you or they. There are only two tenses, past and not-past, so the same form covers “I eat” and “I will eat.” And only two verbs are truly irregular: {する} (do) and {来る} (come).'),
  sentence(['明日|あした|tomorrow|time', '行きます。|いきます。|go|verb'], 'I’ll go tomorrow.'),
  P('Most verbs belong to one of two groups. Verbs like {食べる} drop {る} and add the ending. Verbs like {飲む} shift their last sound first: {飲まない}, {飲みます}, {飲む}, {飲めば}, {飲もう}. Those follow the kana row ma, mi, mu, me, mo.'),
  table(['', '食べる eat', '飲む drink', 'する do', '来る come'], [['polite', '{食べます}', '{飲みます}', '{します}', '{来ます}'], ['not', '{食べない}', '{飲まない}', '{しない}', '{来ない} konai'], ['past', '{食べた}', '{飲んだ}', '{した}', '{来た} kita'], ['can', '{食べられる}', '{飲める}', '{できる}', '{来られる}'], ['let’s', '{食べよう}', '{飲もう}', '{しよう}', '{来よう} koyō'], ['if', '{食べれば}', '{飲めば}', '{すれば}', '{来れば} kureba']]),
  why('The stacked endings were once separate words. {た} comes from {て} plus {あり}, “to be.” Long use fused them together.')],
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
  P('Making it is easy for {食べる} verbs: drop {る}, add {て}. For the others, the last sound decides:'),
  table(['Ends in', 'Becomes', 'Example'], [['{う つ る}', '{って}', '{買う} → {買って}'], ['{む ぶ ぬ}', '{んで}', '{飲む} → {飲んで}'], ['{く}', '{いて}', '{書く} → {書いて}'], ['{ぐ}', '{いで}', '{泳ぐ} → {泳いで}'], ['{す}', '{して}', '{話す} → {話して}'], ['one exception', '{行って}', '{行く} → {行って}']]),
  P('The past works the same way with {た} and {だ}: {買った}, {飲んだ}, {書いた}.'),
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
  q: ['You and a friend are both looking at a pretty view. Which fits?', ['きれいですね', 'きれいですよ'], 0, 'You both see it, so share the feeling with ね.'], s: 'Chatting about the weather and the view, trading comments with ね and よ.' },
{ id: 'koso', t: 'Here, there, over there', jp: 'こそあど', d: () => [
  P('English points two ways: this and that. Japanese points three ways, and the first sound tells you which. {こ} is near me, {そ} is near you, {あ} is away from both of us. {ど} asks.'),
  table(['', 'near me', 'near you', 'over there', 'which?'], [['thing', '{これ}', '{それ}', '{あれ}', '{どれ}'], ['+ noun', '{この本}', '{その本}', '{あの本}', '{どの本}'], ['place', '{ここ}', '{そこ}', '{あそこ}', '{どこ}'], ['way', '{こう}', '{そう}', '{ああ}', '{どう}'], ['kind', '{こんな}', '{そんな}', '{あんな}', '{どんな}']]),
  sentence(['それは|それ は|that by you|top', '何ですか？|なん です か？|is what?|verb'], 'What’s that (you have)?'),
  trap('In conversation, {あの} means something you both know: {あの店} is “that place, you know the one.” If only one of you knows it, use {その}.')],
  q: ['Your friend is holding a book. You ask about it with…', ['これ', 'それ', 'あれ'], 1, 'It’s near the listener, so そ.'], s: 'At a shop counter: point at things near and far and ask what they are and what they cost.' },
{ id: 'join', t: 'Because, but, even though', jp: '接続', d: () => [
  P('Joining words go at the **end** of the first half, not the start. So the reason or the background always comes first.'),
  sentence(['寒いから、|さむい から、|cold, so|e1', '帰ります。|かえります。|go home|verb'], 'I’m going home because it’s cold.'), sentence(['高いけど、|たかい けど、|expensive, but|e2', 'おいしいです。|おいしい です。|is tasty|verb'], 'It’s expensive, but it’s good.'),
  table(['Word', 'Meaning', 'Feel'], [['{から}', 'because, so', 'your own reason, direct'], ['{ので}', 'because, so', 'softer, better for excuses and requests'], ['{けど}', 'but', 'everyday'], ['{が}', 'but', 'polite or written'], ['{のに}', 'even though', 'surprise or complaint']]),
  P('People often stop after {けど} and leave the rest unsaid: {ちょっと聞きたいんですけど…} “I’d like to ask you something, but…” It’s a gentle way in, not an unfinished thought.'),
  trap('{な}-adjectives and nouns need {な} before {ので} and {のに}: {静かなので}, {学生なのに}.')],
  q: ['Politely telling your boss why you’re late: 電車が遅れた___', ['から', 'ので', 'のに'], 1, 'ので sounds less like you’re insisting.'], s: 'Make plans and turn one down politely, giving reasons with から, ので and けど.' },
{ id: 'if', t: 'Four ways to say “if”', jp: '条件', d: () => [
  P('English has one “if.” Japanese splits it by **what kind** of if you mean.'),
  table(['Form', 'Use it for', 'Example'], [['{〜と}', 'always happens: nature, machines, directions', '{押すと、開きます} push and it opens'], ['{〜ば}', 'the condition that matters', '{安ければ、買います} if it’s cheap, I’ll buy it'], ['{〜たら}', 'if or when, one time; the all-rounder', '{着いたら、電話します} I’ll call when I arrive'], ['{〜なら}', 'if that’s the case, picking up what was said', '{京都なら、秋がいいです} if it’s Kyoto, go in autumn']]),
  sentence(['駅に|えき に|at the station|place', '着いたら、|ついたら、|when arrive|e1', '電話します。|でんわ します。|call|verb'], 'I’ll call you when I get to the station.'),
  P('If you only learn one now, learn {〜たら}. Take the past form and add {ら}: {食べた} → {食べたら}.'),
  trap('After {〜と} you can’t give an order, a request or a plan. {着くと電話してください} is wrong. Use {着いたら}.')],
  q: ['“When you arrive, please call.” 着___、電話してください。', ['くと', 'いたら'], 1, 'と can’t lead into a request.'], s: 'Give and ask for directions and advice, using たら and と.' },
{ id: 'quote', t: 'Saying what you think, and how sure you are', jp: 'と思う', d: () => [
  P('{と} works like closing quotation marks. Whatever is said or thought goes before it, in plain form, and the saying or thinking comes last.'),
  sentence(['おいしいと|おいしい と|“tasty”|e1', '思います。|おもいます。|think|verb'], 'I think it’s good.'), sentence(['田中さんは|たなかさん は|Tanaka|top', '来ないと|こない と|“not come”|e1', '言いました。|いいました。|said|verb'], 'Tanaka said he isn’t coming.'),
  P('Stating things flatly can sound blunt. These endings set how sure you are:'),
  table(['Ending', 'How sure', 'It will rain'], [['{〜です} / {〜ます}', 'certain', '{雨が降ります}'], ['{〜はずです}', 'should, by logic', '{降るはずです}'], ['{〜と思います}', 'I think', '{降ると思います}'], ['{〜でしょう}', 'probably', '{降るでしょう}'], ['{〜かもしれません}', 'might', '{降るかもしれません}'], ['{〜そうです}', 'I hear (after the plain form)', '{降るそうです}']]),
  trap('{〜そうです} changes meaning with what it’s attached to. {おいしいそうです} is “I hear it’s good.” {おいしそうです} is “it looks good.”')],
  q: ['“It might rain.” 雨が降る…', ['でしょう', 'かもしれません', 'はずです'], 1, 'かもしれません leaves it open.'], s: 'Talk about tomorrow’s weather and plans, guessing and giving opinions with と思います and かもしれません.' },
{ id: 'give', t: 'Giving has a direction', jp: 'あげる・くれる', d: () => [
  P('English “give” works for everyone. Japanese asks which way the gift moves: **away from me** or **toward me**. That’s why nobody needs to say “to me.”'),
  table(['Verb', 'Direction', 'Example'], [['{あげる}', 'I or someone gives to another', '{友だちに本をあげました} I gave a friend a book'], ['{くれる}', 'someone gives to me or my side', '{友だちが本をくれました} a friend gave me a book'], ['{もらう}', 'I receive from', '{友だちに本をもらいました} I got a book from a friend']]),
  P('Put them after a て-form and you give **actions** as favors. This is how Japanese says “for me”:'),
  sentence(['友だちが|ともだち が|a friend|sub', '手伝って|てつだって|help|verb', 'くれました。|くれました。|did for me|e1'], 'My friend helped me out.'), sentence(['手伝って|てつだって|help|verb', 'もらえますか？|もらえます か？|can I receive?|e1'], 'Could you help me?'),
  trap('Saying {手伝ってあげます} to someone’s face can sound like you’re doing them a big favor. Offer with {手伝いましょうか？} instead.')],
  q: ['“My mother made it for me.” 母が作って…', ['あげました', 'くれました'], 1, 'The favor comes toward me.'], s: 'Talk about birthdays and presents: who gave what to whom, and favors people did.' },
{ id: 'pair', t: 'Things happen, or someone does them', jp: '自動詞・他動詞', d: () => [
  P('“The door opened” and “I opened the door” use the same English verb. Japanese usually has two related verbs, one for something happening and one for someone doing it.'),
  table(['It happens ({が})', 'Someone does it ({を})', 'Meaning'], [['{開く} aku', '{開ける} akeru', 'open'], ['{閉まる} shimaru', '{閉める} shimeru', 'close'], ['{つく} tsuku', '{つける} tsukeru', 'turn on'], ['{消える} kieru', '{消す} kesu', 'go out, turn off'], ['{始まる} hajimaru', '{始める} hajimeru', 'start'], ['{壊れる} kowareru', '{壊す} kowasu', 'break'], ['{出る} deru', '{出す} dasu', 'go out, take out']]),
  sentence(['ドアが|どあ が|door|sub', '開きました。|あきました。|opened|verb'], 'The door opened.'), sentence(['ドアを|どあ を|door|obj', '開けました。|あけました。|opened|verb'], 'I opened the door.'),
  P('Japanese leans toward the “it happens” version, even when a person was involved. {お茶が入りました}, “the tea has been made,” is more modest than saying “I made tea.” And {壊れました} (it broke) doesn’t say who did it.')],
  q: ['“I turned on the light.” 電気を…', ['つきました', 'つけました'], 1, 'を means someone is doing it, so つける.'], s: 'Something is broken in the hotel room. The learner explains what happened and what won’t open or turn on.' },
{ id: 'voice', t: 'Being done to, and making someone do', jp: '受身・使役', d: () => [
  P('**Passive**, {〜られる}, is for when something is done to you. Like English, except that Japanese also uses it when something merely happens and **you suffer for it**, even with verbs English can’t make passive.'),
  sentence(['先生に|せんせい に|by the teacher|place', '褒められました。|ほめられました。|was praised|verb'], 'I was praised by the teacher.'), sentence(['雨に|あめ に|by the rain|place', '降られました。|ふられました。|was rained on|verb'], 'I got rained on (and it was a pain).', 'Was fallen by rain.'),
  P('**Causative**, {〜させる}, covers both “make” and “let.” Context tells you which.'),
  sentence(['子どもに|こども に|the child|place', '野菜を|やさい を|vegetables|obj', '食べさせます。|たべさせます。|make eat|verb'], 'I make (or let) my child eat vegetables.'),
  P('You’ll hear the two combined in polite announcements: {休ませていただきます}, “I humbly receive being allowed to rest,” means “we’re closed today.”'),
  table(['', '食べる', '読む', 'する', '来る'], [['is done', '{食べられる}', '{読まれる}', '{される}', '{来られる}'], ['make, let', '{食べさせる}', '{読ませる}', '{させる}', '{来させる}'], ['is made to', '{食べさせられる}', '{読まされる}', '{させられる}', '{来させられる}']])],
  q: ['泥棒に財布を盗まれました means…', ['I stole a wallet from a thief', 'My wallet was stolen by a thief'], 1, 'に marks who did it, and 〜まれた is “was done to me.”'], s: 'Tell each other about a bad day when everything went wrong, using the passive.' },
{ id: 'noda', t: 'んです: explaining, not just stating', jp: 'のだ', d: () => [
  P('You’ll hear {んです} constantly, and textbooks often rush past it. It turns a plain fact into **an explanation**, or a request for one. Compare:'),
  sentence(['頭が|あたま が|head|sub', '痛いです。|いたい です。|hurts|verb'], 'My head hurts. (A fact.)'), sentence(['頭が|あたま が|head|sub', '痛い|いたい|hurts|verb', 'んです。|ん です。|that’s why|e1'], 'It’s that my head hurts. (So that’s why I look like this.)'),
  P('In a question it shows you’ve noticed something. {出かけますか？} asks if you’re going out. {出かけるんですか？} says “Oh, are you going out?” because you have your coat on.'),
  P('It’s also a soft way to start a request: {日本語を勉強しているんですが…} “I’m studying Japanese, and…”'),
  trap('Use the plain form before it, and {な} after nouns and な-adjectives: {学生なんです}, {静かなんです}. Overusing it can sound like you’re always justifying yourself.')],
  q: ['A friend walks in soaking wet. You ask…', ['どうしましたか？', 'どうしたんですか？'], 1, 'You can see something happened and want the story.'], s: 'The learner arrives late and wet. Ask what happened, so they explain with んです.' },
{ id: 'nominal', t: 'Turning a verb into a thing', jp: 'の と こと', d: () => [
  P('Tags like {が} and {を} only attach to nouns. So when you want to say that you like **swimming** or that you forgot **to call**, the verb has to become a noun first. Japanese does it by putting a small word after the plain form: {の} or {こと}.'),
  sentence(['泳ぐのが|およぐ の が|swimming|sub', '好きです。|すき です。|is liked|verb'], 'I like swimming.'), sentence(['電話するのを|でんわ する の を|calling|obj', '忘れました。|わすれました。|forgot|verb'], 'I forgot to call.'),
  table(['', 'Feels like', 'Use it for'], [['{の}', 'something you see, hear or do', 'likes, watching, waiting, forgetting'], ['{こと}', 'an idea, a fact, a rule', 'fixed phrases, and right before {です}']]),
  P('Most of the time either works. A few fixed phrases only take {こと}: {食べたことがあります} (I’ve eaten it before), {泳ぐことができます} (I can swim), and {趣味は写真を撮ることです} (my hobby is taking photos).'),
  trap('With {見る} and {聞く}, watching or hearing it happen, use {の}: {父が歌うのを聞きました}, “I heard my father sing.”')],
  q: ['“My hobby is reading books.” 趣味は本を読む___です。', ['の', 'こと'], 1, 'Right before です, it has to be こと.'], s: 'Talk about hobbies, what the learner likes and dislikes doing, and things they forgot to do.' },
{ id: 'when', t: 'Before, after, while', jp: '時', d: () => [
  P('The same tool every time: a plain verb goes in front of a time word, just as a description goes in front of a noun. What changes is **which** plain form.'),
  table(['', 'Verb before it', 'Example'], [['before', 'always dictionary form', '{寝る前に} before going to bed'], ['after', 'always past', '{食べた後で} after eating'], ['when', 'depends, see below', '{行く時} when going'], ['while', '{ます}-form stem', '{歩きながら} while walking'], ['during', 'noun plus {の}', '{旅行の間} during the trip']]),
  why('“Before” is always dictionary form because at that moment the action hasn’t happened yet. “After” is always past because it has. Japanese marks whether something is **finished at that point**, not where it sits on the calendar.'),
  P('That’s the secret to {時}. {日本に行く時} means you hadn’t gotten there yet. {日本に行った時} means you were already there. Both can be about last year.'),
  sentence(['日本に行く時、|にほん に いく とき、|when going to Japan|time', 'かばんを|かばん を|a bag|obj', '買いました。|かいました。|bought|verb'], 'I bought a bag on my way to Japan. (At home, or at the airport.)'), sentence(['日本に行った時、|にほん に いった とき、|when went to Japan|time', 'かばんを|かばん を|a bag|obj', '買いました。|かいました。|bought|verb'], 'I bought a bag when I was in Japan.')],
  q: ['“I brushed my teeth before I went to bed.” ___前に、歯を磨きました。', ['寝た', '寝る'], 1, 'Before is always the dictionary form, even in a story about yesterday.'], s: 'Describe yesterday from morning to night, with before, after and while.' },
{ id: 'become', t: 'Becoming and deciding', jp: 'なる・する', d: () => [
  P('{なる} is “become,” and {する} is “make it so.” One happens. The other is someone’s doing. What comes before them follows one rule per word type.'),
  table(['Before it', 'Change', 'It becomes', 'Make it'], [['い-adjective', '{い} to {く}', '{寒くなる} get cold', '{安くする} make it cheaper'], ['な-adjective', 'add {に}', '{静かになる} go quiet', '{静かにする} be quiet'], ['noun', 'add {に}', '{先生になる} become a teacher', '{コーヒーにする} decide on coffee'], ['verb', 'add {ように}', '{話せるようになる} get to where you can speak', '{毎日歩くようにする} make a point of walking daily']]),
  sentence(['日本語が|にほんご が|Japanese|sub', '話せるように|はなせる よう に|so that can speak|e1', 'なりました。|なりました。|became|verb'], 'I’ve gotten to where I can speak Japanese.'), sentence(['私は|わたし は|me|top', 'ラーメンに|ラーメン に|to ramen|e1', 'します。|します。|make it|verb'], 'I’ll have the ramen.'),
  P('Staff often say {お会計は千円になります}, “your total comes to 1,000 yen.” Nobody chose the number, it simply became that. It’s the same modest instinct as saying “it broke.”')],
  q: ['“It got dark.” 暗い → …', ['暗いになりました', '暗くなりました'], 1, 'い-adjectives turn い into く.'], s: 'Order for two people at a restaurant with にします, then talk about how the weather and the town have changed.' },
{ id: 'must', t: 'Must, needn’t, may, mustn’t', jp: '義務', d: () => [
  P('Japanese has no word that means “must.” It says **“if I don’t, it won’t do.”** Once you see the pieces, the long endings stop being scary.'),
  sentence(['薬を|くすり を|medicine|obj', '飲まなければ|のまなければ|if not drink|verb', 'なりません。|なりません。|it won’t do|e1'], 'I have to take my medicine.', 'If I don’t drink medicine, it won’t become.'),
  table(['', 'Built from', 'Example'], [['must', 'not + if + won’t do', '{行かなければなりません}'], ['don’t have to', 'not + even if + fine', '{行かなくてもいいです}'], ['may', 'て + even if + fine', '{行ってもいいです}'], ['must not', 'て + as for + won’t do', '{行ってはいけません}']]),
  P('In conversation the whole ending gets cut off, because everyone knows what’s coming: {もう行かなきゃ} or {もう行かないと}, “I’ve got to go.”'),
  trap('{〜てはいけません} is for rules and for children. To another adult, say why it’s a problem instead: {ここはちょっと…}, “here is a little…”')],
  q: ['“You don’t have to pay.” 払わなくて…', ['もいいです', 'はいけません'], 0, 'Not paying, even so, is fine.'], s: 'Ask about the rules at a hot spring: what the learner must do, may do and must not do.' },
{ id: 'seems', t: 'Four ways to say “seems”', jp: 'そう・よう・らしい', d: () => [
  P('English says “seems” and leaves it there. Japanese tells the listener **what you’re basing it on**.'),
  table(['Ending', 'Based on', 'Example'], [['{〜そう} on the stem', 'one look', '{おいしそう！} that looks good'], ['{〜みたい} / {〜よう}', 'adding up the evidence', '{誰もいないみたい} looks like nobody’s here'], ['{〜らしい}', 'what you’ve heard or read', '{有名らしい} it’s famous, apparently'], ['{〜そう} on the plain form', 'someone told you', '{明日は雨だそう} they say rain tomorrow']]),
  sentence(['雨が|あめ が|rain|sub', '降りそうです。|ふり そう です。|looks about to fall|verb'], 'It looks like it’s going to rain. (Look at that cloud.)'), sentence(['雨が|あめ が|rain|sub', '降るそうです。|ふる そう です。|falls, I hear|verb'], 'I hear it’s going to rain. (The news said so.)'),
  P('Two words go irregular before the “one look” {そう}: {いい} becomes {よさそう}, and {ない} becomes {なさそう}.'),
  trap('You can’t use “one look” {そう} for what you can plainly see. {きれいそう} sounds like you haven’t seen it. If it’s in front of you, say {きれいですね}.')],
  q: ['You’re looking at a cake in a window. You say…', ['おいしいそう！', 'おいしそう！'], 1, 'One look uses the stem, so い drops off. おいしいそう is “I hear it’s good.”'], s: 'Walk down a food street guessing about each place from how it looks and what people say.' },
{ id: 'helpers', t: 'Small verbs that ride on て', jp: '補助動詞', d: () => [
  P('After a て-form, some ordinary verbs lose most of their meaning and add a shade to the first verb. Learn these six and you’ll suddenly understand a lot of real speech.'),
  table(['Helper', 'By itself', 'After て', 'Example'], [['{いる}', 'be', 'in progress, or in that state', '{開いている} it’s open'], ['{ある}', 'exist', 'someone left it that way', '{書いてある} it’s written there'], ['{おく}', 'put down', 'in advance', '{予約しておく} book ahead'], ['{みる}', 'see', 'try it and see', '{食べてみる} try eating it'], ['{しまう}', 'put away', 'all done, or oh no', '{忘れてしまった} I went and forgot'], ['{くる}', 'come', 'go do and come back', '{買ってくる} I’ll go buy it']]),
  sentence(['着て|きて|wear|verb', 'みても|みて も|even if try|e1', 'いいですか？|いい です か？|is it OK?|e2'], 'Can I try this on?'), sentence(['切符を|きっぷ を|ticket|obj', 'なくして|なくして|lose|verb', 'しまいました。|しまいました。|oh no|e1'], 'I’ve lost my ticket.'),
  P('In fast speech they shrink: {ている} to {てる}, {ておく} to {とく}, {てしまう} to {ちゃう}. So {食べちゃった} is “I ate it all,” or “oops, I ate it.”')],
  q: ['“I’ll make a reservation ahead of time.” 予約して…', ['みます', 'おきます', 'しまいます'], 1, 'おく is doing something now so it’s ready later.'], s: 'Get ready for a dinner party: say what’s been done in advance, what to try, and what went wrong.' },
{ id: 'scripts', t: 'Why there are three scripts', jp: '文字', d: () => [
  P('It looks like overkill. But each script has its own job, and together they do what spaces and capital letters do in English: show you where words start and what kind they are.'),
  table(['Script', 'Its job', 'In this sentence'], [['{漢字} kanji', 'the meaning: nouns, and the front of verbs', '{私}, {東京}, {行}'], ['{ひらがな}', 'the grammar: tags and endings', '{は}, {で}, {きます}'], ['{カタカナ}', 'words from abroad, sounds, emphasis', '{ホテル}']]),
  sentence(['私は|わたし は|me|top', '東京の|とうきょう の|Tokyo’s|x', 'ホテルに|ホテル に|to a hotel|place', '行きます。|いきます。|go|verb'], 'I’m going to a hotel in Tokyo.'),
  P('**A reading trick:** look for the changes from kanji to hiragana. A new kanji after hiragana almost always starts a new word. You can find the pieces of a sentence before you can read any of them.'),
  why('Writing came to Japan from China, for a language built completely differently. Chinese verbs don’t change their endings and Japanese ones do, so people needed something to write the endings with. They used certain characters just for their sound, and those wore down into kana. {安} became {あ}, and a piece of {伊} became {イ}.')],
  q: ['In 食べました, which part is the meaning and which is the grammar?', ['食 is the meaning, べました the grammar', '食べ is a loanword, ました the meaning'], 0, 'The kanji holds “eat,” and the hiragana after it changes with the grammar.'], s: 'Look at signs and menus together. Ask the learner what each part of the writing might mean.' },
{ id: 'onkun', t: 'Why one kanji has two readings', jp: '音読み・訓読み', d: () => [
  P('Most kanji came with a Chinese sound, and Japanese already had its own word for the same thing. They kept **both**. The borrowed sound is called {音読み} on’yomi, and the native word is {訓読み} kun’yomi.'),
  table(['Kanji', 'Alone (native)', 'In a compound (borrowed)'], [['{水} water', '{みず} mizu', '{水曜日} suiyoubi, Wednesday'], ['{山} mountain', '{やま} yama', '{富士山} Fujisan'], ['{人} person', '{ひと} hito', '{日本人} nihonjin, a Japanese person'], ['{車} car', '{くるま} kuruma', '{電車} densha, train'], ['{食} eat', '{食べる} taberu', '{食堂} shokudou, dining hall']]),
  P('**The rule of thumb, good most of the time:**'),
  table(['What you see', 'Read it with'], [['one kanji by itself', 'the native reading'], ['kanji with hiragana attached', 'the native reading'], ['two or more kanji together', 'the borrowed readings']]),
  P('English does the same thing without noticing. We say **water** alone, but **aqua**rium and **hydr**ant in compounds. Nobody finds it strange that all three mean water.'),
  trap('Names break the rule all the time, and so do some everyday words: {手紙} is tegami (letter), native plus native. When it’s a name, Japanese people ask too.')],
  q: ['山 is yama alone. In 火山 (volcano), it’s probably…', ['yama', 'zan or san, the borrowed one'], 1, 'Two kanji together, so the borrowed reading: kazan.'], s: 'Show the learner simple kanji words, and let them guess the meaning from the parts.' },
{ id: 'compounds', t: 'Kanji words are built from parts', jp: '熟語', d: () => [
  P('Once you know a few hundred characters, new words start explaining themselves. Most are two characters, and there are only a handful of ways they fit together.'),
  table(['How they join', 'Example', 'Pieces'], [['one describes the other', '{新年} shinnen, New Year', 'new + year'], ['action, then its object', '{読書} dokusho, reading', 'read + books'], ['two alike', '{森林} shinrin, forest', 'woods + woods'], ['opposites', '{売買} baibai, buying and selling', 'sell + buy'], ['a “not” in front', '{不便} fuben, inconvenient', 'not + convenient']]),
  P('Certain endings turn up everywhere on signs. Learn the ending and you’ll know what kind of place it is:'),
  table(['Ending', 'Means', 'Examples'], [['{駅} eki', 'station', '{東京駅} Tokyo Station'], ['{口} guchi', 'way in or out', '{入口} entrance, {出口} exit'], ['{屋} ya', 'shop', '{本屋} bookshop, {薬屋} drugstore'], ['{店} ten', 'store', '{喫茶店} coffee shop'], ['{室} shitsu', 'room', '{教室} classroom'], ['{行} iki, yuki', 'bound for', '{京都行} for Kyoto'], ['{線} sen', 'line', '{山手線} Yamanote Line'], ['{中} chuu', 'in the middle of', '{営業中} open for business']]),
  why('{読書} puts “read” before “books,” which is backwards for Japanese. It’s Chinese word order, kept inside the word like a fossil. English has the same kind of fossil in “attorney general.”')],
  q: ['You see 準備中 on a shop door. 準備 is “preparation.” So the shop is…', ['getting ready, not open yet', 'open'], 0, '中 is “in the middle of,” so it’s in the middle of preparing.'], s: 'Read signs in a station and on shop doors, and guess what each one says.' },
{ id: 'loan', t: 'Decoding katakana English', jp: '外来語', d: () => [
  P('There are thousands of English words hiding in katakana. They’re changed by rules, so you can change them back.'),
  table(['Rule', 'English', 'Japanese'], [['every consonant gets a vowel, mostly **u**', 'mask', '{マスク} masuku'], ['after **t** and **d**, it’s **o**', 'hot', '{ホット} hotto'], ['**l** and **r** are the same', 'hotel', '{ホテル} hoteru'], ['**th** becomes **s** or **z**', 'thank you', '{サンキュー} sankyuu'], ['**v** becomes **b**', 'video', '{ビデオ} bideo'], ['**-er**, **-or**, **-ar** become a long **a**', 'computer', '{コンピューター} konpyuutaa'], ['**si** becomes **shi**, **ti** often **chi**', 'ticket', '{チケット} chiketto'], ['long words get cut', 'convenience store', '{コンビニ} konbini']]),
  P('**How to decode one:** say it out loud, fast, and drop the extra u’s and o’s. {アイスクリーム} aisukuriimu. {クレジットカード} kurejitto kaado.'),
  trap('Some don’t mean what they sound like. {マンション} is an apartment, {バイキング} is a buffet (Viking!), {サービス} often means it’s free, and {スマート} is slim. And a few aren’t from English: {パン} is Portuguese, {アルバイト} (part-time job) is German.')],
  q: ['ハンバーガー is…', ['hamburger', 'handbag'], 0, 'han-baa-gaa: the -ur and -er sounds become a long a.'], s: 'Order at a fast food place and a café where almost everything on the menu is in katakana.' },
{ id: 'sounds', t: 'Words that sound like what they mean', jp: 'オノマトペ', d: () => [
  P('English has “splash” and “buzz.” Japanese has thousands of these, and they’re not childish. Doctors ask with them, menus sell with them, and they cover things that make no sound at all, like being nervous.'),
  table(['Word', 'What it’s like', 'Where you’ll hear it'], [['{ぺこぺこ} pekopeko', 'an empty stomach', '{お腹がぺこぺこ} I’m starving'], ['{ずきずき} zukizuki', 'throbbing pain', 'at the doctor'], ['{ちくちく} chikuchiku', 'prickling pain', 'at the doctor'], ['{さくさく} sakusaku', 'light and crisp', 'tempura, cookies'], ['{もちもち} mochimochi', 'chewy and springy', 'bread, noodles'], ['{ふわふわ} fuwafuwa', 'fluffy', 'pancakes, cats'], ['{ぴかぴか} pikapika', 'shiny clean', 'a new car'], ['{どきどき} dokidoki', 'heart pounding', 'before a speech']]),
  P('**There’s a pattern in the sounds.** Clear consonants are light, small or sharp. Their voiced partners, the ones with two dots, are heavy, big or rough:'),
  table(['Light', 'Heavy'], [['{きらきら} twinkling', '{ぎらぎら} glaring'], ['{ころころ} a marble rolling', '{ごろごろ} a boulder rolling, or thunder'], ['{さらさら} silky', '{ざらざら} gritty'], ['{とんとん} a light knock', '{どんどん} pounding']]),
  P('Grammar-wise they’re easy. Add {する} to make a verb, {どきどきする}, or put one straight in front of a verb: {ゆっくり歩く}. The cat on the Speak tab shows its feelings this way too.')],
  q: ['A small dog barks きゃんきゃん. A big dog barks…', ['わんわん', 'つるつる'], 0, 'わんわん is the usual bark, and voiced sounds feel bigger. つるつる is smooth and slippery.'], s: 'A doctor asks where it hurts and what kind of pain it is. The learner answers with sound words.' }
];
const PARTS = [['Start here', 'The rhythm, then the five ideas everything else rests on.', 'beat order particles topic drop verbs'], ['Build bigger sentences', 'Describe, link and point.', 'adj describe count te koso join if quote nominal when become'], ['Sound like people really do', 'Politeness, favors, blame and tone.', 'polite end give pair voice noda must seems helpers'], ['Understand the words', 'How the writing works, and how to guess a word you’ve never seen.', 'scripts onkun compounds loan sounds']];
L.sort((a, b) => { const o = PARTS.flatMap(p => p[2].split(' ')); return o.indexOf(a.id) - o.indexOf(b.id); });

let done = []; try { done = JSON.parse(localStorage.getItem('kaiwa.grammar')) || []; } catch {}
const card = el('div', 'card'), prog = el('p', 'small');
const count = () => { const n = L.filter(l => done.includes(l.id)).length; prog.textContent = n ? `${n} of ${L.length} checks passed.` : `${L.length} short lessons, best in order. Each ends with a one-question check.`; };
card.append(el('h2', '', 'How Japanese grammar works'), P('Most of what makes Japanese feel hard is that English habits don’t transfer. Three ideas explain a lot of it: **English shows each word’s job by its position. Japanese shows it with a tag. And the main word waits until the end.** Tap any Japanese sentence to hear it.'), prog); count();
const key = el('p', 'rkey'); [['top', 'topic'], ['sub', 'subject'], ['obj', 'object'], ['time', 'time, place'], ['verb', 'verb']].forEach(([c, t]) => { const s = el('span', 'blk b-' + c, t); key.append(s); }); const cls = btn('Prefer rules in order? Go to Class', () => show('class')); card.append(key, P('This tab explains the **ideas**. The Class tab teaches the same language as numbered rules, with practice after each one.'), cls); box.append(card);
const all = [];
L.forEach((l, i) => {
  const part = PARTS.find(p => p[2].split(' ')[0] === l.id); if (part) { const h = el('div', 'part'); h.append(el('h2', '', part[0]), el('p', '', part[1])); box.append(h); }
  const d = el('details', 'lesson'), s = el('summary'), n = el('span', 'n', String(i + 1)), t = el('span', 't', l.t); s.append(n, t, ja('span', 'j', l.jp)); d.append(s); all.push(d);
  const mark = () => { const ok = done.includes(l.id); d.classList.toggle('ok', ok); n.setAttribute('aria-label', ok ? `${i + 1}, passed` : String(i + 1)); }; mark();
  let made = false; d.addEventListener('toggle', () => { if (!d.open || made) return; made = true;
    const b = el('div', 'body'), [q, o, a, why] = l.q, chk = el('div', 'check'), res = el('p', 'small'); res.setAttribute('role', 'status'); b.append(...l.d());
    const ops = el('div', 'opts'); ops.append(...o.map((x, k) => { const c = btn(x, () => { ops.querySelectorAll('button').forEach(z => z.classList.remove('right', 'wrong')); c.classList.add(k === a ? 'right' : 'wrong'); res.textContent = (k === a ? 'Yes. ' : 'Not that one. ') + (k === a ? why : 'Try again.'); if (k === a && !done.includes(l.id)) { done.push(l.id); try { localStorage.setItem('kaiwa.grammar', JSON.stringify(done)); } catch {} mark(); count(); } if (k === a) window.tutor.did('grammar'); }); if (/[ぁ-龯]/.test(x)) c.lang = 'ja'; return c; }));
    chk.append(el('h4', '', 'Quick check'), P(q), ops, res); const act = el('div', 'actions');
    if (L[i + 1]) act.append(btn('Next: ' + L[i + 1].t, () => { d.open = false; all[i + 1].open = true; all[i + 1].scrollIntoView({ block: 'start' }); all[i + 1].firstChild.focus({ preventScroll: true }); }));
    const go = btn(`Use it with ${partner()}`, () => { if (window.tutor.busy()) return show('speak'); pick('custom'); document.getElementById('customWrap').hidden = false; document.getElementById('custom').value = l.s; }); box.addEventListener('shown', () => { go.textContent = `Use it with ${partner()}`; }); act.append(go);
    b.append(chk, act); d.append(b); }); box.append(d);
});
all[0].open = true;
})();
