/* Kaiwa's short readings and word-building rules. Readings: lines are [Japanese, reading, English]; questions are [question, right answer, two wrong ones]. */
window.READS = [
{ id: 'r1', t: 'A morning in Tokyo', jp: '東京の朝', see: 'Everyday ます verbs and clock times.', lines: [
['私は毎日、六時に起きます。', 'わたし は まいにち、 ろくじ に おきます。', 'I get up at six every day.'],
['朝ご飯はパンとコーヒーです。', 'あさごはん は パン と コーヒー です。', 'Breakfast is bread and coffee.'],
['七時半に家を出ます。', 'しちじ はん に いえ を でます。', 'I leave home at seven thirty.'],
['駅まで歩いて十分です。', 'えき まで あるいて じゅっぷん です。', 'It’s a ten-minute walk to the station.'],
['電車はいつも人が多いです。', 'でんしゃ は いつも ひと が おおい です。', 'The train is always crowded.'],
['でも、電車の中で日本語の本を読みます。', 'でも、 でんしゃ の なか で にほんご の ほん を よみます。', 'But I read a Japanese book on the train.']],
q: [['How does the writer get to the station?', 'On foot', 'By bicycle', 'By bus'], ['What happens at 7:30?', 'They leave home', 'They get up', 'They eat breakfast'], ['What do they do on the train?', 'Read', 'Sleep', 'Listen to music']] },
{ id: 'r2', t: 'Dad at the convenience store', jp: '父とコンビニ', see: 'The past tense, ました.', lines: [
['昨日、父とコンビニへ行きました。', 'きのう、 ちち と コンビニ へ いきました。', 'Yesterday I went to a convenience store with my dad.'],
['父はおにぎりを二つ買いました。', 'ちち は おにぎり を ふたつ かいました。', 'My dad bought two rice balls.'],
['私は温かいお茶を買いました。', 'わたし は あたたかい おちゃ を かいました。', 'I bought hot tea.'],
['店員さんは「袋はいりますか」と聞きました。', 'てんいん さん は 「ふくろ は いります か」 と ききました。', 'The clerk asked, “Do you need a bag?”'],
['父は「大丈夫です」と言いました。', 'ちち は 「だいじょうぶ です」 と いいました。', 'My dad said, “No, thank you.”'],
['とても上手でした！', 'とても じょうず でした！', 'He did it really well!']],
q: [['What did Dad buy?', 'Two rice balls', 'Hot tea', 'A bag'], ['What did the clerk ask about?', 'A bag', 'Chopsticks', 'The price'], ['What did Dad mean by 大丈夫です?', 'No, thank you', 'Yes, please', 'I don’t understand']] },
{ id: 'r3', t: 'The lost umbrella', jp: '傘を忘れました', see: 'Color words, and 探しています for something you’re doing now.', lines: [
['すみません。電車に傘を忘れました。', 'すみません。 でんしゃ に かさ を わすれました。', 'Excuse me. I left my umbrella on the train.'],
['どんな傘ですか？', 'どんな かさ です か？', 'What kind of umbrella is it?'],
['黒くて、長い傘です。', 'くろくて、 ながい かさ です。', 'It’s a long black umbrella.'],
['何時の電車でしたか？', 'なんじ の でんしゃ でした か？', 'What time was the train?'],
['三時の電車でした。', 'さんじ の でんしゃ でした。', 'It was the three o’clock train.'],
['少し待ってください。今、探しています。', 'すこし まって ください。 いま、 さがして います。', 'Please wait a little. We’re looking for it now.'],
['ありました！こちらですか？', 'ありました！ こちら です か？', 'We found it! Is this the one?'],
['はい、それです。ありがとうございます！', 'はい、 それ です。 ありがとう ございます！', 'Yes, that’s it. Thank you!']],
q: [['What does the umbrella look like?', 'Long and black', 'Short and black', 'Long and blue'], ['Where was it left?', 'On the train', 'In a shop', 'At the hotel'], ['What does ありました mean here?', 'We found it', 'We lost it', 'There isn’t one']] },
{ id: 'r4', t: 'One night at the inn', jp: '旅館の夜', see: 'て to string actions together: do this, then that.', lines: [
['旅館に着いて、玄関で靴を脱ぎました。', 'りょかん に ついて、 げんかん で くつ を ぬぎました。', 'We arrived at the inn and took off our shoes in the entry.'],
['部屋は畳で、とても静かです。', 'へや は たたみ で、 とても しずか です。', 'The room has tatami and is very quiet.'],
['浴衣を着て、温泉に入りました。', 'ゆかた を きて、 おんせん に はいりました。', 'I put on a yukata and went to the hot spring.'],
['お風呂の前に、体を洗います。', 'おふろ の まえ に、 からだ を あらいます。', 'Before the bath, you wash your body.'],
['晩ご飯は魚と野菜でした。', 'ばんごはん は さかな と やさい でした。', 'Dinner was fish and vegetables.'],
['そして、布団で早く寝ました。', 'そして、 ふとん で はやく ねました。', 'And then I went to bed early on a futon.']],
q: [['What do you do before the bath?', 'Wash your body', 'Eat dinner', 'Take off your shoes'], ['What was dinner?', 'Fish and vegetables', 'Meat and rice', 'Ramen'], ['Where did they take off their shoes?', 'In the entry', 'In the room', 'At the hot spring']] },
{ id: 'r5', t: 'Which way to the shrine?', jp: '神社はどこですか', see: 'Directions with て: turn, then walk.', lines: [
['すみません、神社はどこですか？', 'すみません、 じんじゃ は どこ です か？', 'Excuse me, where is the shrine?'],
['この道をまっすぐ行ってください。', 'この みち を まっすぐ いって ください。', 'Please go straight down this road.'],
['二つ目の信号を左に曲がって、橋を渡ります。', 'ふたつめ の しんごう を ひだり に まがって、 はし を わたります。', 'Turn left at the second light and cross the bridge.'],
['赤い鳥居が見えますよ。', 'あかい とりい が みえます よ。', 'You’ll see a red shrine gate.'],
['歩いてどのくらいですか？', 'あるいて どのくらい です か？', 'About how long is it on foot?'],
['五分くらいです。近いですよ。', 'ごふん くらい です。 ちかい です よ。', 'About five minutes. It’s close.']],
q: [['Where do you turn left?', 'At the second light', 'At the bridge', 'At the first light'], ['What will you see?', 'A red gate', 'A big tree', 'A police box'], ['How far is it?', 'About five minutes on foot', 'About five minutes by bus', 'About fifteen minutes on foot']] },
{ id: 'r6', t: 'The cat at the café', jp: '猫カフェ', see: 'ている for what’s going on right now.', lines: [
['ここは猫カフェです。', 'ここ は ねこ カフェ です。', 'This is a cat café.'],
['猫が十匹います。', 'ねこ が じゅっぴき います。', 'There are ten cats.'],
['白い猫は窓のそばで寝ています。', 'しろい ねこ は まど の そば で ねて います。', 'The white cat is sleeping by the window.'],
['黒い猫は子供と遊んでいます。', 'くろい ねこ は こども と あそんで います。', 'The black cat is playing with a child.'],
['小さい猫は私のかばんの中にいます！', 'ちいさい ねこ は わたし の かばん の なか に います！', 'The small cat is inside my bag!'],
['とてもかわいいですが、ちょっと困りました。', 'とても かわいい です が、 ちょっと こまりました。', 'It’s very cute, but now I’m in a bit of a fix.']],
q: [['What is the white cat doing?', 'Sleeping', 'Playing', 'Eating'], ['Where is the small cat?', 'In the writer’s bag', 'By the window', 'Under the table'], ['How many cats are there?', 'Ten', 'Six', 'Eight']] },
{ id: 'r7', t: 'A letter to a friend', jp: '友達への手紙', see: 'たい for what you want to do.', lines: [
['ゆきさん、お元気ですか？', 'ゆき さん、 おげんき です か？', 'Yuki, how are you?'],
['私は毎日、日本語を勉強しています。', 'わたし は まいにち、 にほんご を べんきょう して います。', 'I’m studying Japanese every day.'],
['漢字は難しいですが、楽しいです。', 'かんじ は むずかしい です が、 たのしい です。', 'Kanji are hard, but it’s fun.'],
['来年、父と日本へ行きます。', 'らいねん、 ちち と にほん へ いきます。', 'Next year I’m going to Japan with my dad.'],
['一緒にラーメンを食べたいです。', 'いっしょ に ラーメン を たべたい です。', 'I want to eat ramen together.'],
['父はお城を見たいと言っています。', 'ちち は おしろ を みたい と いって います。', 'My dad says he wants to see a castle.'],
['また書きますね。', 'また かきます ね。', 'I’ll write again.']],
q: [['What does the writer’s dad want to see?', 'A castle', 'A shrine', 'The sea'], ['What’s difficult?', 'Kanji', 'Speaking', 'Grammar'], ['When is the trip?', 'Next year', 'Next week', 'Next month']] },
{ id: 'r8', t: 'Rain at the festival', jp: '祭りと雨', see: 'から for a reason.', lines: [
['今日は夏祭りです。', 'きょう は なつまつり です。', 'Today is the summer festival.'],
['人がたくさんいます。いい匂いもします。', 'ひと が たくさん います。 いい におい も します。', 'There are lots of people. It smells good, too.'],
['焼きそばを食べて、写真を撮りました。', 'やきそば を たべて、 しゃしん を とりました。', 'We ate fried noodles and took photos.'],
['でも、八時に雨が降りました。', 'でも、 はちじ に あめ が ふりました。', 'But at eight it rained.'],
['雨でしたから、花火はありませんでした。', 'あめ でした から、 はなび は ありません でした。', 'There were no fireworks because of the rain.'],
['残念でしたが、とても楽しかったです。', 'ざんねん でした が、 とても たのしかった です。', 'It was a shame, but it was a lot of fun.']],
q: [['Why were there no fireworks?', 'It rained', 'It was too late', 'There were too many people'], ['What did they eat?', 'Fried noodles', 'Ramen', 'Rice balls'], ['How was the day?', 'Fun', 'Boring', 'Scary']] },
{ id: 'r9', t: 'Shoes that don’t fit', jp: '靴を買います', see: 'Comparing, with もっと and ほう.', lines: [
['この靴を履いてもいいですか？', 'この くつ を はいて も いい です か？', 'May I try on these shoes?'],
['はい、どうぞ。いかがですか？', 'はい、 どうぞ。 いかが です か？', 'Yes, go ahead. How are they?'],
['ちょっと小さいです。もっと大きいのはありますか？', 'ちょっと ちいさい です。 もっと おおきい の は あります か？', 'They’re a little small. Do you have bigger ones?'],
['黒はありませんが、青はあります。', 'くろ は ありません が、 あお は あります。', 'We don’t have black, but we have blue.'],
['青のほうが好きです。これをください。', 'あお の ほう が すき です。 これ を ください。', 'I like the blue better. I’ll take these.'],
['ありがとうございます。八千円です。', 'ありがとう ございます。 はっせんえん です。', 'Thank you. That’s eight thousand yen.']],
q: [['What was wrong with the first pair?', 'Too small', 'Too big', 'Too expensive'], ['Which color did they buy?', 'Blue', 'Black', 'Red'], ['How much were the shoes?', '¥8,000', '¥800', '¥18,000']] },
{ id: 'r10', t: 'The old man and the garden', jp: 'おじいさんの庭', see: 'A little story, all in the past.', lines: [
['昔、小さい町におじいさんがいました。', 'むかし、 ちいさい まち に おじいさん が いました。', 'Long ago there was an old man in a small town.'],
['おじいさんは毎日、庭で働きました。', 'おじいさん は まいにち、 にわ で はたらきました。', 'The old man worked in his garden every day.'],
['ある日、寒い風の中に小さい鳥がいました。', 'ある ひ、 さむい かぜ の なか に ちいさい とり が いました。', 'One day there was a little bird in the cold wind.'],
['おじいさんは鳥を家に入れて、水と米をあげました。', 'おじいさん は とり を いえ に いれて、 みず と こめ を あげました。', 'He brought the bird inside and gave it water and rice.'],
['春に、鳥は元気になって、空へ帰りました。', 'はる に、 とり は げんき に なって、 そら へ かえりました。', 'In spring the bird got well and went back to the sky.'],
['次の日、庭に桜の花が咲きました。', 'つぎ の ひ、 にわ に さくら の はな が さきました。', 'The next day, cherry blossoms opened in the garden.'],
['鳥の「ありがとう」でした。', 'とり の 「ありがとう」 でした。', 'It was the bird’s “thank you.”']],
q: [['What did the old man give the bird?', 'Water and rice', 'Bread and tea', 'A small house'], ['When did the bird leave?', 'In spring', 'In winter', 'The next day'], ['What was the bird’s thank-you?', 'Cherry blossoms', 'A song', 'A letter']] }
];
/* [title, what the rule says, words [word, reading, meaning, how it's built]] */
window.WORDRULES = [
['One kanji, a whole family: 電', '電 means electricity. When you see it, think of something that runs on a current. The second kanji tells you which one.', [
['電車', 'でんしゃ', 'train', 'electric + vehicle'], ['電話', 'でんわ', 'telephone', 'electric + talk'], ['電気', 'でんき', 'light, electricity', 'electric + energy'], ['電池', 'でんち', 'battery', 'electric + pond'], ['電子レンジ', 'でんしレンジ', 'microwave oven', 'electron + range']]],
['Another family: 食 and 飲', '食 is eating and 飲 is drinking. Alone with hiragana they’re verbs. Paired with another kanji, 食 turns into しょく.', [
['食べ物', 'たべもの', 'food', 'eat + thing'], ['飲み物', 'のみもの', 'a drink', 'drink + thing'], ['食堂', 'しょくどう', 'cafeteria', 'eat + hall'], ['食事', 'しょくじ', 'a meal', 'eat + matter'], ['定食', 'ていしょく', 'set meal', 'fixed + eat'], ['飲み放題', 'のみほうだい', 'all you can drink', 'drink + as you please']]],
['Another family: 口', '口 is a mouth, and a mouth is an opening. In stations it’s every way in and out.', [
['入口', 'いりぐち', 'entrance', 'go in + mouth'], ['出口', 'でぐち', 'exit', 'go out + mouth'], ['北口', 'きたぐち', 'north exit', 'north + mouth'], ['南口', 'みなみぐち', 'south exit', 'south + mouth'], ['非常口', 'ひじょうぐち', 'emergency exit', 'emergency + mouth'], ['窓口', 'まどぐち', 'service window', 'window + mouth']]],
['Kanji have two readings', 'A kanji standing alone, or with hiragana, usually keeps its native Japanese reading. Two kanji together usually take the readings that came from Chinese. That’s why one sign sounds two ways. There are exceptions, like 出口, so treat it as a good first guess.', [
['水', 'みず', 'water', 'alone: Japanese reading'], ['水曜日', 'すいようび', 'Wednesday', 'together: Chinese reading'], ['山', 'やま', 'mountain', 'alone'], ['火山', 'かざん', 'volcano', 'together: fire + mountain'], ['新しい', 'あたらしい', 'new', 'with hiragana'], ['新聞', 'しんぶん', 'newspaper', 'together: new + hear'], ['車', 'くるま', 'car', 'alone'], ['電車', 'でんしゃ', 'train', 'together']]],
['Add 屋 and you have a shop', 'Take what they sell, add 屋 (や), and that’s the shop. Add さん to be friendly about it.', [
['ラーメン屋', 'ラーメンや', 'ramen shop', 'ramen + shop'], ['本屋', 'ほんや', 'bookstore', 'book + shop'], ['パン屋', 'パンや', 'bakery', 'bread + shop'], ['花屋', 'はなや', 'flower shop', 'flower + shop'], ['薬屋', 'くすりや', 'drugstore', 'medicine + shop'], ['居酒屋', 'いざかや', 'Japanese pub', 'stay + drink + shop']]],
['Add 人 or 語 to a country', 'Country + 人 (じん) is a person from there. Country + 語 (ご) is the language. English is the odd one: 英語.', [
['日本人', 'にほんじん', 'Japanese person', 'Japan + person'], ['日本語', 'にほんご', 'Japanese language', 'Japan + language'], ['アメリカ人', 'アメリカじん', 'American', 'America + person'], ['メキシコ人', 'メキシコじん', 'Mexican', 'Mexico + person'], ['スペイン語', 'スペインご', 'Spanish language', 'Spain + language'], ['英語', 'えいご', 'English language', 'the exception']]],
['Put 方 on a verb to say “how to”', 'Take the ます form, drop ます, add 方 (かた). It becomes a noun, so ask for it with を教えてください.', [
['食べ方', 'たべかた', 'how to eat it', '食べます → 食べ + 方'], ['使い方', 'つかいかた', 'how to use it', '使います → 使い + 方'], ['読み方', 'よみかた', 'how to read it', '読みます → 読み + 方'], ['行き方', 'いきかた', 'how to get there', '行きます → 行き + 方'], ['書き方', 'かきかた', 'how to write it', '書きます → 書き + 方'], ['作り方', 'つくりかた', 'how to make it', '作ります → 作り + 方']]],
['Turn a describing word into “how”', 'For an い word, swap い for く. For a な word, add に. Now it can describe a verb.', [
['早く', 'はやく', 'early, quickly', '早い → 早く'], ['大きく', 'おおきく', 'in a big way', '大きい → 大きく'], ['安く', 'やすく', 'cheaply', '安い → 安く'], ['静かに', 'しずかに', 'quietly', '静か + に'], ['上手に', 'じょうずに', 'skillfully', '上手 + に'], ['よく', 'よく', 'well, often', 'いい → よく, the exception']]],
['Verbs that come in pairs', 'One verb is for when somebody does it (with を). Its partner is for when it just happens (with が). In a hotel you’ll need both: “I’ll open it” and “it won’t open.”', [
['開ける', 'あける', 'to open something', 'ドアを開ける'], ['開く', 'あく', 'to come open', 'ドアが開く'], ['閉める', 'しめる', 'to close something', '窓を閉める'], ['閉まる', 'しまる', 'to close by itself', '店が閉まる'], ['つける', 'つける', 'to turn something on', '電気をつける'], ['つく', 'つく', 'to come on', '電気がつく'], ['止める', 'とめる', 'to stop something', '車を止める'], ['止まる', 'とまる', 'to come to a stop', '電車が止まる'], ['始める', 'はじめる', 'to begin something', '勉強を始める'], ['始まる', 'はじまる', 'to begin by itself', '映画が始まる']]],
['お and ご make a word polite', 'お usually goes on native Japanese words and ご on words from Chinese. Use it for the other person’s things, not your own. A few everyday words, like お茶, break the pattern and always wear お.', [
['お名前', 'おなまえ', 'your name', 'お + 名前'], ['お仕事', 'おしごと', 'your work', 'お + 仕事'], ['お水', 'おみず', 'water, politely', 'お + 水'], ['ご家族', 'ごかぞく', 'your family', 'ご + 家族'], ['ご注文', 'ごちゅうもん', 'your order', 'ご + 注文'], ['ご旅行', 'ごりょこう', 'your trip', 'ご + 旅行']]],
['English you already know, in katakana', 'Every consonant needs a vowel after it, except ん. So “hotel” gets an extra u. L becomes R, V often becomes B, TH becomes S or Z, and a long vowel gets ー. Say the English word that way and people will usually follow.', [
['ホテル', 'ホテル', 'hotel', 'l → ru'], ['バス', 'バス', 'bus', 's → su'], ['テレビ', 'テレビ', 'TV', 'cut short, and v → b'], ['スーパー', 'スーパー', 'supermarket', 'cut short'], ['ミルク', 'ミルク', 'milk', 'l → ru, k → ku'], ['サンドイッチ', 'サンドイッチ', 'sandwich', 'ch → chi'], ['チョコレート', 'チョコレート', 'chocolate', 'l → r'], ['クレジットカード', 'クレジットカード', 'credit card', 'd → do'], ['エアコン', 'エアコン', 'air conditioner', 'cut short'], ['パソコン', 'パソコン', 'computer', 'personal + computer, cut short']]],
['Katakana that will fool you', 'These look like English but moved somewhere else on the way.', [
['マンション', 'マンション', 'condo or apartment building', 'not a mansion'], ['バイキング', 'バイキング', 'all-you-can-eat buffet', 'not a Viking'], ['コンセント', 'コンセント', 'wall outlet', 'not consent'], ['クレーム', 'クレーム', 'a complaint', 'not a claim'], ['スマート', 'スマート', 'slim', 'not clever'], ['トランプ', 'トランプ', 'playing cards', 'from “trump card”'], ['ハンドル', 'ハンドル', 'steering wheel', 'not any handle'], ['サービス', 'サービス', 'free, on the house', 'also service'], ['アルバイト', 'アルバイト', 'part-time job', 'from German Arbeit, work'], ['パン', 'パン', 'bread', 'from Portuguese pão, like Spanish pan']]],
['Opposites, two for one', 'Learn them as a pair and each one reminds you of the other.', [
['大きい', 'おおきい', 'big', '↔ 小さい'], ['小さい', 'ちいさい', 'small', '↔ 大きい'], ['高い', 'たかい', 'expensive, high', '↔ 安い, or 低い for height'], ['安い', 'やすい', 'cheap', '↔ 高い'], ['新しい', 'あたらしい', 'new', '↔ 古い'], ['古い', 'ふるい', 'old', '↔ 新しい'], ['入る', 'はいる', 'to go in', '↔ 出る'], ['出る', 'でる', 'to go out', '↔ 入る'], ['借りる', 'かりる', 'to borrow', '↔ 貸す'], ['貸す', 'かす', 'to lend', '↔ 借りる']]]
];
