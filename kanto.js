/* Kaiwa's Kantō tab: how people talk in and around Tokyo, the city's neighborhoods, both airports, the Yamanote loop, and the seven prefectures. area-ja.js draws it. */
(() => { 'use strict';
/* [English, Tokyo casual, kana, textbook, kana, note] */
const TALK = [
['Shortcuts', 'Tokyo talk clips the textbook forms. You’ll hear these from friends within a minute. Keep the long forms for strangers and work.', [
['I have to go.', '行かなきゃ。', 'いかなきゃ。', '行かなければなりません。', 'いかなければ なりません。', 'なければ shrinks to なきゃ. People leave the rest off.'],
['I forgot!', '忘れちゃった。', 'わすれちゃった。', '忘れてしまいました。', 'わすれて しまいました。', 'てしまった becomes ちゃった: oops, it’s done.'],
['What are you doing?', '何してんの？', 'なに してんの？', '何をしていますか？', 'なに を して います か？'],
['I don’t get it.', 'わかんない。', 'わかんない。', 'わかりません。', 'わかりません。', 'わからない, with ら worn down to ん.'],
['I’ll take care of it.', 'やっとくね。', 'やっとくね。', 'やっておきますね。', 'やって おきます ね。', 'ておく, doing something ahead of time, becomes とく.']]],
['Little endings', 'The last syllable carries the feeling.', [
['Hey, that’s nice!', 'いいじゃん！', 'いい じゃん！', 'いいですね。', 'いい です ね。', 'じゃん is everywhere in Tokyo now. It came in by way of Yokohama.'],
['I know, right?', 'だよね。', 'だよね。', 'そうですよね。', 'そう です よね。'],
['It’s cold, isn’t it?', '寒くない？', 'さむくない？', '寒いですよね？', 'さむい です よね？', 'It looks like “not cold.” The rising voice turns it into “right?”'],
['They say it’ll rain tomorrow.', '明日、雨だって。', 'あした、 あめ だって。', '明日は雨だそうです。', 'あした は あめ だ そう です。', 'だって passes on what you heard.']]],
['With feeling', '', [
['I’m so tired.', '超疲れた。', 'ちょう つかれた。', 'とても疲れました。', 'とても つかれました。', '超 is “super.” It took off with Tokyo students in the 1980s and 90s.'],
['That’s hilarious.', 'ウケる！', 'うける！', '面白いですね。', 'おもしろい です ね。'],
['Or rather…', 'ていうか…', 'ていうか…', 'というより…', 'という より…', 'Changes the subject, or takes back half of what you just said.']]],
['Words with a Tokyo passport', 'Everyone in Japan understands these, but this is where they live.', [
['Tidy up your desk.', '机の上、かたしといて。', 'つくえ の うえ、 かたしといて。', '机の上を片付けておいてください。', 'つくえ の うえ を かたづけて おいて ください。', 'かたす for 片付ける is a Kantō giveaway. People from elsewhere may not know it.'],
['That movie was scary.', 'あの映画、おっかなかった。', 'あの えいが、 おっかなかった。', 'あの映画は怖かったです。', 'あの えいが は こわかった です。', 'おっかない is eastern Japan’s 怖い. It sounds a bit old-school.'],
['He’s so annoying.', 'あいつ、うざい。', 'あいつ、 うざい。', 'あの人は煩わしいです。', 'あの ひと は わずらわしい です。', 'It spread from the Tama area, in western Tokyo. It’s rude, so use it only about traffic.'],
['I can’t be bothered.', 'かったるいなあ。', 'かったるい なあ。', '面倒くさいです。', 'めんどうくさい です。'],
['Let’s just chill at home.', '家でまったりしよう。', 'いえ で まったり しよう。', '家でゆっくりしましょう。', 'いえ で ゆっくり しましょう。', 'まったり began as a word for a mellow taste.']]],
['Sound like a regular', '', [
['Want to come to my place?', 'うち来る？', 'うち くる？', '私の家に来ますか？', 'わたし の いえ に きます か？'],
['I’m at Yuki’s place.', 'ユキんちにいる。', 'ゆきんち に いる。', 'ユキさんの家にいます。', 'ゆきさん の いえ に います。', 'の家 squeezes down to んち.'],
['So yesterday, in Shibuya…', '昨日さ、渋谷でさ…', 'きのう さ、 しぶや で さ…', '昨日、渋谷で…', 'きのう、 しぶや で…', 'さ keeps your turn, like “so” or “like.” Tokyo speakers sprinkle it everywhere.'],
['That’s not it. What I mean is…', 'ちがくて…', 'ちがくて…', 'そうではなくて…', 'そう では なくて…', 'Teachers wince. Everyone says it.'],
['Thanks! (to a senior)', 'あざっす！', 'あざっす！', 'ありがとうございます！', 'ありがとう ございます！', 'っす is です with the front chopped off. Think sports teams and part-time jobs.'],
['Isn’t this one better?', 'こっちの方がよくない？', 'こっち の ほう が よくない？', 'こちらの方が良くないですか？', 'こちら の ほう が よくない です か？']]]
];
const EAT = `江戸前寿司|えどまえずし|“Sushi from in front of Edo,” meaning Tokyo Bay. This is the hand-pressed kind the world just calls sushi.
もんじゃ焼き|もんじゃやき|A runny batter you cook on the table and scrape up with a tiny spatula. Tsukishima has a whole street of it.
天ぷら|てんぷら|Edo sold it from street stalls, fried in sesame oil.
蕎麦|そば|Tokyo’s noodle. The broth is darker and saltier than in the west. Slurping is fine.
深川めし|ふかがわめし|Clams and leeks over rice, from the old fishermen’s quarter.
納豆|なっとう|Sticky fermented soybeans. Mito, in Ibaraki, is famous for them.
餃子|ぎょうざ|Utsunomiya, in Tochigi, takes its dumplings seriously enough to have a statue of one.
焼きまんじゅう|やきまんじゅう|Gunma’s grilled buns, brushed with sweet miso.
落花生|らっかせい|Peanuts, grown in Chiba. People there boil them fresh.
生しらす|なましらす|Raw baby sardines, a spring-to-fall treat by the sea at Enoshima.`;
const GO = `鎌倉|かまくら|The shoguns’ first capital. A bronze Buddha, forest temples and surfers, an hour from Tokyo.
箱根|はこね|Hot springs, a pirate ship on a lake, and Mount Fuji if the clouds agree.
日光|にっこう|The carved shrine with the “see no evil” monkeys.
川越|かわごえ|Black clay warehouses and a street of candy shops. Its nickname is Little Edo.
江の島|えのしま|A small island at the end of a bridge. Cats, shrines and sunsets.
高尾山|たかおさん|The mountain at the end of a Tokyo train line. A favorite for a first hike.
草津|くさつ|Gunma’s hottest hot spring. Workers cool the water by stirring it with long boards, singing.
横浜|よこはま|Japan’s biggest Chinatown, a harbor walk, and a museum about ramen.
秩父|ちちぶ|Mountains in Saitama, with a night festival of lantern-covered floats every December.
鋸山|のこぎりやま|“Saw Mountain,” in Chiba. An old quarry with a giant stone Buddha and a cliff you can look straight down from.`;
const EDO = [['江戸っ子', 'えどっこ', 'a true child of Edo', 'By tradition you need three generations born in the city.'], ['下町', 'したまち', '“low town”', 'The old flat merchants’ and craftsmen’s quarters in the east.'], ['山の手', 'やまのて', '“toward the hills”', 'The samurai side in the west, where the polite speech behind standard Japanese comes from.'], ['粋', 'いき', 'understated cool', 'The Edo ideal: stylish without trying.'], ['野暮', 'やぼ', 'the opposite of iki', 'Clumsy, unsubtle, explains the joke.'], ['べらぼうめ！', 'べらぼうめ！', '“You blasted fool!”', 'Film-Edo talk. Nobody has said it seriously for a long time.'], ['てやんでえ！', 'てやんでえ！', '“What are you on about!”', 'From 何を言ってやがるんだい, said at full speed.']];
const TRAIN = [
['Next stop, Shibuya.', '次は、渋谷、渋谷。', 'つぎ は、 しぶや、 しぶや。', 'The name always comes twice.'],
['A train is arriving soon.', 'まもなく、電車が参ります。', 'まもなく、 でんしゃ が まいります。', '参ります is a humble way to say “comes.”'],
['The doors are closing. Please be careful.', 'ドアが閉まります。ご注意ください。', 'ドア が しまります。 ごちゅうい ください。'],
['The exit is on the left side.', 'お出口は左側です。', 'おでぐち は ひだりがわ です。'],
['Please stand behind the yellow line.', '黄色い線の内側にお下がりください。', 'きいろい せん の うちがわ に おさがり ください。']
];
const SOUNDS = [
['i and u go quiet', 'Between soft consonants, and at the end of です and ます, Tokyo speakers whisper i and u. 好き comes out close to “ski.”', [['好き', 'すき', 'like'], ['明日', 'あした', 'tomorrow'], ['人', 'ひと', 'person'], ['学生です', 'がくせい です', 'I’m a student']]],
['The voice goes up or down, not louder', 'These pairs share the same kana. In Tokyo the melody tells them apart. The first of each pair starts high and drops. The second starts low and rises.', [['箸', 'はし', 'chopsticks'], ['橋', 'はし', 'bridge'], ['雨', 'あめ', 'rain'], ['飴', 'あめ', 'candy'], ['牡蠣', 'かき', 'oyster'], ['柿', 'かき', 'persimmon']]],
['ai turns into ē', 'Rough talk from films, manga and tired men in bars: すごい becomes すげえ. Learn to recognize it. From a learner it sounds rude.', [['すげえ', 'すげえ', 'wow (sugoi)'], ['やべえ', 'やべえ', 'uh-oh (yabai)'], ['うめえ', 'うめえ', 'tasty (umai)'], ['知らねえ', 'しらねえ', 'dunno (shiranai)']]],
['The old downtown sound', 'In the oldest parts of the city, some older speakers say shi for hi, so 東 (higashi) sounds like “shigashi.” Many also soften a g inside a word to the ng of “sing.” Both are fading. These voices use the modern sounds.', [['東', 'ひがし', 'east'], ['鏡', 'かがみ', 'mirror']]]
];
/* The Yamanote line, clockwise from Tokyo */
const LOOP = `東京|とうきょう|“Eastern capital.” Bullet trains leave from here.
有楽町|ゆうらくちょう|Next door to Ginza.
新橋|しんばし|“New bridge.” Station signs spell it Shimbashi, with an m.
浜松町|はままつちょう|Change here for the monorail to Haneda Airport.
田町|たまち|“Rice-field town.”
高輪ゲートウェイ|たかなわゲートウェイ|The newest stop, opened in 2020. Yes, that’s “gateway.”
品川|しながわ|Bullet trains west.
大崎|おおさき|“Big cape.” Hold the o.
五反田|ごたんだ|“Five tan of rice field,” an old land measure.
目黒|めぐろ|“Black eyes.” Its cherry-lined river is packed every spring.
恵比寿|えびす|Named after a beer, Yebisu, that was brewed here.
渋谷|しぶや|The scramble crossing, and Hachikō the loyal dog.
原宿|はらじゅく|Street fashion on one side, Meiji Shrine on the other.
代々木|よよぎ|々 means “repeat the character before me.”
新宿|しんじゅく|“New lodgings,” from an old post town. The busiest station in the world.
新大久保|しんおおくぼ|Tokyo’s Koreatown.|Shin-Ōkubo
高田馬場|たかだのばば|Student town. You say a no that isn’t written.
目白|めじろ|“White eyes,” a match for Meguro’s black ones.
池袋|いけぶくろ|“Pond” and “bag.” Department stores and anime shops.
大塚|おおつか|One of Tokyo’s last streetcars stops here.
巣鴨|すがも|Its shopping street is nicknamed the grandmas’ Harajuku.
駒込|こまごめ|Rikugien, a garden from around 1700.
田端|たばた|Writers and artists lived here a century ago.
西日暮里|にしにっぽり|“West Nippori.”
日暮里|にっぽり|The fast train to Narita Airport stops here.
鶯谷|うぐいすだに|“Bush warbler valley,” after the bird that sings in spring.
上野|うえの|The zoo, the museums, and cherry trees by the pond.
御徒町|おかちまち|The Ameyoko market runs under the tracks.
秋葉原|あきはばら|Electronics, games and anime. Locals shorten it to Akiba.
神田|かんだ|Curry shops, and streets of used books nearby.`.split('\n').map(l => { const [jp, kana, note, ro] = l.split('|'); return { jp, kana, note, ro: ro || window.JPlaces.roma(kana) }; });
window.JArea({
  id: 'kanto', region: 'kanto', name: ['関東', 'Kantō, the Tokyo side'], sides: ['Tokyo, casual', 'Textbook, polite'], quizNote: 'In a textbook: ',
  intro: 'Kaiwa speaks Tokyo’s Japanese. This part goes deeper: what friends say to each other there, the neighborhoods, the airports, and the names on the train map.',
  views: K => { const { card, h, p, duo, loop, prefs, shelf, quiz, lines, sounds, sources, oldWords } = K; return {
    talk: ['Talk', () => TALK.map(duo())],
    hoods: ['Neighborhoods', () => window.JTokyo.hoods(K)],
    air: ['Airports', () => window.JTokyo.airports(K)],
    sounds: ['Sounds', () => [sounds('What Tokyo sounds like', 'Tap a word to hear it.', SOUNDS)]],
    train: ['Trains', () => [loop({ stops: LOOP, big: ['東京', '品川', '渋谷', '新宿', '池袋', '上野', '秋葉原'], title: 'Ride the Yamanote', about: 'Tokyo’s loop line circles the middle of the city in about an hour. Thirty stops, thirty names to practice. Tap a stop, or ride to the next one.', jp: '山手線', en: 'Yamanote line' }), card(h('What the train is telling you'), p('You’ll hear these all day long.'), lines(TRAIN))]],
    places: ['Prefectures', () => [prefs('13', 'The seven prefectures', 'Ibaraki, Tochigi, Gunma, Saitama, Chiba, Tokyo and Kanagawa. About one in three people in Japan lives in one of them.'), card(h('Not everyone sounds like Tokyo'), p('Go north to Ibaraki and Tochigi and sentences end in べ or っぺ: 行くべ, “let’s go.” The melody is different too. Many people there say “chopsticks” and “bridge” exactly the same way. Around Saitama and western Tokyo you can still hear べ from older speakers.'))]],
    eat: ['Eat', () => [shelf('What Kantō eats', 'Ten things to order, with names worth getting right.', EAT)]],
    go: ['Day trips', () => [shelf('Where Tokyo goes on its day off', 'All of these are a train ride away.', GO)]],
    quiz: ['Quiz', () => [quiz(TALK, ['完璧！ You could survive a Shibuya izakaya.', 'いいじゃん！ Not bad at all.'])]],
    story: ['Story', () => [card(h('Words from old Edo'), p('Some are still in daily use. Some only live on in period films and comic storytelling.'), ...oldWords(EDO)), card(h('How Tokyo became the standard'), p('関東 means “east of the barrier.” The barriers were checkpoints on the roads out of the old capital region. For most of Japanese history this side was the countryside, and the prestige speech was Kyoto’s.'), p('In 1603 the shogun set up his government in Edo, a castle town on the bay. Within a century or so it was one of the largest cities in the world, full of people from every province who needed a way to talk to each other.'), p('In 1868 Edo was renamed 東京, “eastern capital.” Around 1900 the government wanted one language for every school, and picked the speech of educated people in Tokyo. That became 標準語, standard Japanese, and it’s what Kaiwa teaches.'), p('So the Japanese you learn here works anywhere in the country. In Tokyo, it’s also simply how people talk.')), sources([['Tokyo and Kantō colloquial Japanese', 'https://japancat.co/phrases/tokyo-kanto-colloquial-japanese', '16 words and endings with examples.'], ['Kantō dialects', 'https://en.wikipedia.org/wiki/Kant%C5%8D_dialects', 'how the region’s speech divides up.'], ['Japanese pitch accent', 'https://en.wikipedia.org/wiki/Japanese_pitch_accent', 'the Tokyo melody in detail.']])]]
  }; }
});
})();
