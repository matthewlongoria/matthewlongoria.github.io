/* Kaiwa's Kansai tab: how Osaka, Kyoto and Kobe talk, next to Tokyo's way of saying it. area-ja.js draws it. */
(() => { 'use strict';
/* [English, Kansai, kana, Tokyo, kana, note] */
const TALK = [
['The famous ones', 'You’ll hear all six of these in your first hour in Osaka.', [
['What are you even saying?!', 'なんでやねん！', 'なんでやねん！', 'なんでだよ！', 'なんでだよ！', 'The comeback in every comedy routine, usually with the back of a hand to someone’s chest.'],
['That’s no good.', 'あかん。', 'あかん。', 'だめだよ。', 'だめ だよ。', 'Covers “don’t,” “you can’t” and “I’m doomed.”'],
['Really?', 'ほんま？', 'ほんま？', '本当？', 'ほんとう？'],
['This is so good!', 'めっちゃうまい！', 'めっちゃ うまい！', 'すごくおいしい！', 'すごく おいしい！', 'めっちゃ started here, and now all of Japan says it.'],
['That’s great!', 'ええやん！', 'ええやん！', 'いいじゃん！', 'いい じゃん！', 'いい becomes ええ, and Tokyo’s じゃん is やん.'],
['Thank you.', 'おおきに。', 'おおきに。', 'ありがとう。', 'ありがとう。', 'Mostly shopkeepers and older people now. The young say ありがとう, with a Kansai melody.']]],
['The endings do the work', 'Learn these four swaps and half of Kansai speech opens up.', [
['It’s raining.', '雨や。', 'あめ や。', '雨だ。', 'あめ だ。', 'だ turns into や. だから is やから, and だろう is やろ.'],
['I don’t know.', 'わからへん。', 'わからへん。', 'わからない。', 'わからない。', 'ない turns into へん. You’ll also hear わからん.'],
['I’m not going.', '行かへん。', 'いかへん。', '行かない。', 'いかない。'],
['The thing is, I’m hungry.', 'お腹すいてんねん。', 'おなか すいてんねん。', 'お腹すいてるんだ。', 'おなか すいてるんだ。', 'ねん explains or insists, like んだ.'],
['What are you doing?', '何してるん？', 'なに してるん？', '何してるの？', 'なに してる の？', 'In a question, の becomes ん.'],
['That’s right.', 'せやな。', 'せや な。', 'そうだね。', 'そう だ ね。', 'そうや gets worn down to せや.'],
['No, that’s not it.', 'ちゃうで。', 'ちゃう で。', '違うよ。', 'ちがう よ。', 'で on the end is Tokyo’s よ. And yes: ちゃうちゃう, “no, no,” is also how you say the dog, a chow chow.']]],
['Around the house', 'Two of these cause real trouble when Tokyo and Osaka share an apartment.', [
['Throw this away, will you?', 'これ、ほかしといて。', 'これ、 ほかしといて。', 'これ、捨てておいて。', 'これ、 すてて おいて。', 'Someone from Tokyo may hear 保管しといて, “keep this safe.”'],
['Put this back where it goes.', 'これ、なおしといて。', 'これ、 なおしといて。', 'これ、片付けておいて。', 'これ、 かたづけて おいて。', 'Everywhere else, なおす is “fix.” So they’ll go looking for a screwdriver.'],
['I’m worn out.', 'しんどい。', 'しんどい。', '疲れた。', 'つかれた。'],
['It’s nice and warm.', 'ぬくいなあ。', 'ぬくい なあ。', '暖かいね。', 'あたたかい ね。'],
['There’s tons of it.', 'ぎょうさんあるで。', 'ぎょうさん ある で。', 'たくさんあるよ。', 'たくさん ある よ。'],
['Hurry up!', 'はよしてや。', 'はよ して や。', '早くしてよ。', 'はやく して よ。'],
['It’s fine, don’t worry about it.', 'かまへん、かまへん。', 'かまへん、 かまへん。', '構わないよ。', 'かまわない よ。'],
['You’re funny!', 'おもろいなあ！', 'おもろい なあ！', '面白いね！', 'おもしろい ね！', 'In Osaka this is the highest praise there is.']]],
['At the shop', 'Osaka was built by merchants. Asking for a discount is a sport here, though not at a chain store.', [
['How much is this?', 'これ、なんぼ？', 'これ、 なんぼ？', 'これ、いくら？', 'これ、 いくら？'],
['Could you come down a little?', 'ちょっとまけてくれへん？', 'ちょっと まけて くれへん？', '少し安くしてくれませんか？', 'すこし やすく して くれません か？', 'まける is “to lose.” You’re asking them to lose the haggle.'],
['How’s business?', 'もうかりまっか？', 'もうかりまっか？', '儲かっていますか？', 'もうかって います か？', 'Straight out of an old film. Real people smile if you say it.'],
['Oh, so-so.', 'ぼちぼちでんな。', 'ぼちぼち でんな。', 'まあまあですね。', 'まあまあ です ね。', 'The only correct answer to the one above.']]],
['Down the road it changes', 'Kyoto is half an hour from Osaka by train, and proud of not sounding like it.', [
['Kyoto: Welcome!', 'おいでやす。', 'おいでやす。', 'いらっしゃいませ。', 'いらっしゃいませ。', 'Old shops and inns. おこしやす is warmer still, for guests who came a long way.'],
['Kyoto: The teacher is coming.', '先生、来はるで。', 'せんせい、 きはる で。', '先生がいらっしゃるよ。', 'せんせい が いらっしゃる よ。', 'はる adds light respect to any verb. Kyoto uses it all day long, even for a neighbor’s cat. Osaka uses it too.'],
['Kobe: What are you doing?', '何しとう？', 'なに しとう？', '何してるの？', 'なに してる の？', 'とう is Kobe’s signature.'],
['Kobe: Do you know it?', '知っとう？', 'しっとう？', '知ってる？', 'しってる？']]]
];
const SOUNDS = [
['Short words stretch', 'A word with one beat gets a second one. め, “eye,” comes out as めえ.', [['目', 'めえ', 'eye'], ['手', 'てえ', 'hand'], ['木', 'きい', 'tree'], ['血', 'ちい', 'blood']]],
['Nobody whispers', 'Tokyo swallows the u in です and the i in した. Kansai says every vowel out loud, so です really is de-su.', [['好きです', 'すき です', 'I like it'], ['北', 'きた', 'north']]],
['S softens to H', 'Mostly older speakers: さん becomes はん, and ません becomes まへん.', [['すんまへん', 'すんまへん', 'excuse me'], ['おまへん', 'おまへん', 'there isn’t any']]],
['The past tense bends', 'かった, “bought,” becomes こうた. いった, “said,” becomes ゆうた.', [['買うた', 'こうた', 'bought'], ['言うた', 'ゆうた', 'said'], ['もろた', 'もろた', 'received']]],
['The melody turns over', 'This is what people really hear. Osaka says 橋, “bridge,” with the drop that Tokyo uses for 箸, “chopsticks,” and the other way around. Your voices on this page have a Tokyo melody, so take the words from them and the tune from a comedy show.', [['橋', 'はし', 'bridge'], ['箸', 'はし', 'chopsticks']]]
];
const EAT = `たこ焼き|たこやき|Batter balls with octopus inside, crisp out and molten in. Wait a minute before you bite. Everyone learns this once.
お好み焼き|おこのみやき|“Grilled how you like it”: a cabbage pancake with sauce, mayo and dancing fish flakes.
串カツ|くしカツ|Skewers, breaded and fried. The sign on the wall says 二度漬け禁止: no double dipping.
きつねうどん|きつねうどん|“Fox udon.” Osaka’s own: thick noodles, pale broth, and a sheet of sweet fried tofu that foxes are said to love.
豚まん|ぶたまん|Tokyo calls a pork bun 肉まん. In Kansai, 肉 by itself is beef, so the pork gets its name on it.
明石焼き|あかしやき|Takoyaki’s eggy ancestor from Akashi, near Kobe. You dip it in broth.
神戸ビーフ|こうべビーフ|Real Kobe beef comes only from Tajima cattle raised in Hyōgo.
湯豆腐|ゆどうふ|Kyoto temple food: tofu simmered in plain water, and somehow it’s wonderful.
八ツ橋|やつはし|Kyoto’s cinnamon sweet. The soft folded kind with bean paste is the one everybody brings home.
柿の葉寿司|かきのはずし|Nara is far from the sea, so sushi traveled wrapped in persimmon leaves.`;
const OSAKA = `道頓堀|どうとんぼり|The canal, the neon and the giant moving crab. Come hungry: the local motto is 食い倒れ, eat till you drop.
難波|なんば|The south side’s big station. Comedy theaters, kitchen shops and arcades all start here.
心斎橋|しんさいばし|A covered shopping street more than half a kilometer long.
新世界|しんせかい|“New World,” built in 1912 to look like Paris and Coney Island. Retro, loud, and full of 串カツ.
梅田|うめだ|The north side: department stores, offices, and an underground maze that locals get lost in too.
天王寺|てんのうじ|A temple founded in 593, a zoo, and one of Japan’s tallest buildings, all within a walk.`;
const KYOTO = `祇園|ぎおん|Wooden teahouses and lanterns. If you see a geiko or maiko, let her pass. She’s on her way to work.
清水寺|きよみずでら|The temple with the big wooden stage over the hillside. It stands without nails in its frame.
伏見稲荷|ふしみいなり|Thousands of orange gates climbing a mountain. Go early, or go at dusk.
嵐山|あらしやま|A bamboo grove, a long wooden bridge, and monkeys who live on the hill.
錦市場|にしきいちば|Kyoto’s kitchen: five blocks of pickles, tofu, knives and tea.
三宮|さんのみや|The center of Kobe, squeezed between the mountains and the harbor.
有馬温泉|ありまおんせん|One of Japan’s oldest hot springs, over the hill from Kobe. The “gold” water is brown with iron.
奈良公園|ならこうえん|Deer that bow for crackers. They also bite if you’re slow about it.
姫路城|ひめじじょう|The white castle everyone pictures. It has never burned down.
高野山|こうやさん|A mountaintop of Buddhist temples where you can stay the night and eat what the monks eat.`;
/* The Osaka Loop line, clockwise from Osaka Station */
const LOOP = `大阪|おおさか|The big station. The subway and private lines next door call the same spot 梅田, Umeda.
天満|てんま|Bars under the tracks, and Japan’s longest shopping street nearby.
桜ノ宮|さくらのみや|“Cherry blossom shrine.” The riverbank turns pink in spring.
京橋|きょうばし|“Capital bridge,” on the old road to Kyoto.
大阪城公園|おおさかじょうこうえん|Get off here for Osaka Castle.
森ノ宮|もりのみや|“Forest shrine.”
玉造|たまつくり|“Jewel making.” Bead makers lived here in ancient times.
鶴橋|つるはし|Osaka’s Koreatown. You’ll smell the grills from the platform.
桃谷|ももだに|“Peach valley.”
寺田町|てらだちょう|The characters say temple, rice field, town.
天王寺|てんのうじ|The hub of the south side.
新今宮|しんいまみや|For Shinsekai and its tower, 通天閣, Tsūtenkaku.
今宮|いまみや|A shrine here is packed every January by people praying for good business.
芦原橋|あしはらばし|“Reed plain bridge.” All this land was once marsh.
大正|たいしょう|Many families from Okinawa settled here.
弁天町|べんてんちょう|Change for the harbor and the aquarium.
西九条|にしくじょう|Change for Universal Studios.
野田|のだ|Once famous for its wisteria.
福島|ふくしま|Same name as the prefecture up north. Good little restaurants.`;
/* a short manzai routine, written for this page: b is the fool (boke), t the straight man (tsukkomi) */
const MANZAI = [
['b', 'I taught a cat Japanese yesterday.', '昨日な、猫に日本語教えてん。', 'きのう な、 ねこ に にほんご おしえてん。'],
['t', 'You did not.', 'ほんまかいな。', 'ほんま かいな。'],
['b', 'It’s already learned one word.', 'もう一つ覚えたで。', 'もう ひとつ おぼえた で。'],
['t', 'What did it say?', '何て言うたん？', 'なんて ゆうたん？'],
['b', '“Meow.”', '「ニャー」や。', 'ニャー や。'],
['t', 'What are you even saying?! It could say that already!', 'なんでやねん！最初から言うとるわ！', 'なんでやねん！ さいしょ から ゆうとる わ！'],
['b', 'Its pronunciation got better.', '発音がようなったんや。', 'はつおん が よう なったん や。'],
['t', 'That’s enough out of you!', 'もうええわ！', 'もう ええ わ！']
];
function comedy({ L, U, el, btn, p, h, card, play, full, words, stop }) {
  const stage = el('ol', 'manzai'); let run = 0;
  const rows = MANZAI.map(([who, en, jp, kana]) => { const li = el('li', who), b = play(el('button', 'side ' + (who === 'b' ? 'qc' : 'pa')), jp, kana); b.append(el('i', '', who === 'b' ? 'Boke, the fool' : 'Tsukkomi, the straight man'), ...full(jp, kana), el('span', '', en)); li.append(b); stage.append(li); return [b, jp, kana]; });
  const all = btn('Play the routine', async () => { const me = ++run; if (all.textContent === 'Stop') { all.textContent = 'Play the routine'; stop(); U.hush(); rows.forEach(([b]) => b.classList.remove('on')); return; } stop(); all.textContent = 'Stop';
    for (const [b, jp, kana] of rows) { if (me !== run || !all.isConnected) break; rows.forEach(([x]) => x.classList.remove('on')); b.classList.add('on'); const ok = await U.speak(jp, kana, 'phrase', null); if (me !== run) return; if (!ok) break; await new Promise(r => setTimeout(r, 260)); }
    if (me === run) { rows.forEach(([b]) => b.classList.remove('on')); all.textContent = 'Play the routine'; } }), a = el('div', 'actions'); all.className = ''; a.append(all);
  stage.addEventListener('click', e => { if (e.target.closest('button')) { ++run; all.textContent = 'Play the routine'; } }, true);
  return [card(h('Two people, one microphone'), p('漫才 (manzai) is Osaka’s stand-up: two comedians, very fast. The boke says something ridiculous, and the tsukkomi can’t let it go. The rhythm got into everyday talk, which is why a chat in Osaka can feel like a show.'), p('Here’s a small one written for this page. Read one side out loud and let the app be the other.'), a, stage),
    card(h('The vocabulary'), words([['ボケ', 'ボケ', 'the fool, or the silly line'], ['ツッコミ', 'ツッコミ', 'the straight man, or the comeback'], ['ネタ', 'ネタ', 'the material'], ['オチ', 'オチ', 'the punch line'], ['ウケる', 'ウケる', 'to get a laugh'], ['すべる', 'すべる', 'to bomb, literally to slip']]), p('Finish a long story in Osaka and someone may ask: で、オチは？ “So, where’s the punch line?”'))];
}
const OLD = [['上方', 'かみがた', '“the upper side”', 'What Kyoto and Osaka were called while the emperor lived in Kyoto. You went up to the capital, and down to Edo.'], ['天下の台所', 'てんかのだいどころ', '“the nation’s kitchen”', 'Osaka in the 1600s and 1700s, where the whole country’s rice was stored and priced.'], ['京の着倒れ', 'きょうのきだおれ', '“Kyoto goes broke on clothes…”', 'The first half of a saying about where each city’s money goes.'], ['大阪の食い倒れ', 'おおさかのくいだおれ', '“…and Osaka goes broke on food.”', 'The second half. Kobe likes to add that it goes broke on shoes.'], ['粋', 'すい', 'Kansai’s word for style', 'Same character as Edo’s いき. Here it’s read すい, and it’s warmer and showier.'], ['ぶぶ漬け', 'ぶぶづけ', 'tea over rice', 'The joke about Kyoto: if your host offers you this, it’s time to go home. Kyoto people say nobody really does it.']];
const stops = LOOP.split('\n').map(l => { const [jp, kana, note] = l.split('|'); return { jp, kana, note, ro: jp === '新今宮' ? 'Shin-Imamiya' : window.JPlaces.roma(kana) }; });
window.JArea({
  id: 'kansai', region: 'kinki', name: ['関西', 'Kansai, the other Japan'], sides: ['Kansai', 'Tokyo'], quizNote: 'In Tokyo: ',
  intro: ['Osaka, Kyoto, Kobe and Nara have their own way of talking, 関西弁 (Kansai-ben). It’s faster to laugh, and it’s the accent of Japanese comedy. Learn to understand it before you try to speak it.', 'The voices here come from Tokyo speakers. The words are right, but the melody isn’t Kansai’s.'],
  views: K => { const { card, h, p, duo, loop, prefs, shelf, quiz, sounds, sources, oldWords } = K; return {
    talk: ['Talk', () => TALK.map(duo())],
    comedy: ['Comedy', () => comedy(K)],
    sounds: ['Sounds', () => [sounds('What Kansai sounds like', 'Five things that tell people where you’re from.', SOUNDS)]],
    places: ['Prefectures', () => [prefs('27', 'The seven prefectures', 'Osaka, Kyoto, Hyōgo, Nara, Shiga, Wakayama and Mie. Tap one to sound it out.')]],
    osaka: ['Osaka', () => [shelf('Osaka', 'Six names that will get you around town.', OSAKA), card(h('Which side do you stand on?'), p('On an Osaka escalator, people line up on the right. In Tokyo it’s the left. Both cities would now rather nobody walked at all, and nobody listens.'))]],
    kyoto: ['Kyoto, Kobe, Nara', () => [shelf('Kyoto, Kobe, Nara and beyond', 'All of it is within about two hours of Osaka.', KYOTO)]],
    train: ['Trains', () => [loop({ stops, big: ['大阪', '京橋', '鶴橋', '天王寺', '新今宮', '弁天町'], title: 'Ride the Osaka Loop', about: 'Nineteen stops around the middle of the city in about 40 minutes. Each station plays its own tune when the train leaves.', jp: '環状線', en: 'Osaka Loop line', cls: 'osaka', turn: -Math.PI / 2 })]],
    eat: ['Eat', () => [shelf('What Kansai eats', 'Say these right and you’ll be fed.', EAT)]],
    quiz: ['Quiz', () => [quiz(TALK, ['ほんまにすごい！ You could heckle a comedy show.', 'ええやん！ Not bad at all.'])]],
    story: ['Story', () => [card(h('When Kansai was the center'), p('関西 means “west of the barrier,” just as 関東 is the east side of it. Kyoto became the capital in 794 and the emperor lived there until 1868. For about a thousand years, if you wanted to sound educated, you sounded like Kyoto.'), p('Osaka was the merchants’ city. Rice, soy sauce and gossip came in by boat, and prices and plays went out. When the government moved to Edo, power went east, and Tokyo’s speech became the standard.'), p('Kansai kept talking its own way. In the 1980s a boom in TV comedy put Osaka’s accent in every living room in the country, and words like めっちゃ never went home.')), card(h('Words with history'), ...oldWords(OLD)), sources([['Colloquial Kansai Dictionary', 'https://sethclydesdale.github.io/colloquial-kansai-dictionary', 'a big searchable list, made by a learner.'], ['Guide to Osaka dialect', 'https://cotoacademy.com/guide-to-kansai-ben-osaka-dialect-everything-you-need-to-know/', 'the grammar, from a language school.'], ['18 Kansai phrases', 'https://livejapan.com/en/in-kansai/in-pref-osaka/in-umeda_osaka-station_kitashinchi/article-a2000180', 'what you’ll hear in shops and restaurants.'], ['Kansai dialect', 'https://en.wikipedia.org/wiki/Kansai_dialect', 'how Kyoto, Osaka and Kobe differ.']])]]
  }; }
});
})();
