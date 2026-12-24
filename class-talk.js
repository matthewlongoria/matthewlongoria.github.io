/* The conversations for Kaiwa's Class tab, one per class. class.js reads this.
   = class number | title | the scene          P the partner's line, Y your line: Japanese | reading | English
   S a sentence to make your own: Japanese with ＿ | reading with ＿ | English with ＿ | word=reading=English ; …
   M three things to try with the AI partner, split by ; */
window.JTALK = `
= 1.1|The first hello|You meet someone at a language café.
P こんにちは。|こんにちは。|Hello.
Y こんにちは。|こんにちは。|Hello.
P はじめまして。アキです。|はじめまして。 アキ です。|Nice to meet you. I’m Aki.
Y サムです。はじめまして。|サム です。 はじめまして。|I’m Sam. Nice to meet you.
P よろしくお願いします。|よろしく おねがいします。|I look forward to getting to know you.
Y よろしくお願いします。|よろしく おねがいします。|Me too.
S ＿です。はじめまして。|＿ です。 はじめまして。|I’m ＿. Nice to meet you.|サム=サム=Sam;マリア=マリア=Maria;ジョー=ジョー=Joe;アナ=アナ=Ana;デイビッド=デイビッド=David
M Say hello first;Say your name with です;Finish with よろしくお願いします
= 1.2|What do you do?|Still at the café. Now a little about yourselves.
P 私は先生です。|わたし は せんせい です。|I’m a teacher.
Y 先生ですか。いいですね。|せんせい です か。 いい です ね。|A teacher? That’s nice.
P サムさんは学生ですか？|サムさん は がくせい です か？|Are you a student, Sam?
Y 学生じゃないです。エンジニアです。|がくせい じゃない です。 エンジニア です。|I’m not a student. I’m an engineer.
P エンジニアですか。すごいですね。|エンジニア です か。 すごい です ね。|An engineer? That’s impressive.
S 私は＿です。|わたし は ＿ です。|I’m ＿.|エンジニア=エンジニア=an engineer;学生=がくせい=a student;会社員=かいしゃいん=an office worker;看護師=かんごし=a nurse;アメリカ人=アメリカじん=American;メキシコ系アメリカ人=メキシコけい アメリカじん=Mexican American
M Say one thing you are;Say one thing you’re not, with じゃないです;Ask what your partner does
= 1.3|What’s this?|A friend is showing you around a food hall.
Y すみません、これは何ですか？|すみません、 これ は なん です か？|Excuse me, what’s this?
P これは梅干しです。|これ は うめぼし です。|This is umeboshi, a pickled plum.
Y 甘いですか？|あまい です か？|Is it sweet?
P いいえ、すっぱいですよ。|いいえ、 すっぱい です よ。|No, it’s sour!
Y そうですか。面白いですね。|そう です か。 おもしろい です ね。|Is that so? Interesting.
S ＿はどこですか？|＿ は どこ です か？|Where’s ＿?|トイレ=トイレ=the restroom;駅=えき=the station;出口=でぐち=the exit;レジ=レジ=the register;エレベーター=エレベーター=the elevator
M Ask what something is;Ask where something is;React with そうですか or いいですね
= 1.4|Whose is it?|Looking at a photo together.
P これはサムさんの家族ですか？|これ は サムさん の かぞく です か？|Is this your family, Sam?
Y はい、父と母です。|はい、 ちち と はは です。|Yes, my father and mother.
P お父さんは先生ですか？|おとうさん は せんせい です か？|Is your father a teacher?
Y いいえ、父もエンジニアです。|いいえ、 ちち も エンジニア です。|No, my father’s an engineer too.
P いい写真ですね。|いい しゃしん です ね。|It’s a nice photo.
Y ありがとうございます。|ありがとう ございます。|Thank you.
S 父の＿です。|ちち の ＿ です。|It’s my father’s ＿.|車=くるま=car;カメラ=カメラ=camera;帽子=ぼうし=hat;かばん=かばん=bag;友だち=ともだち=friend
M Name two people in your family with と;Use も once;Say whose something is with の
= 2.1|That one, please|At a cake counter. You can’t remember the names, so point.
P いらっしゃいませ。|いらっしゃいませ。|Welcome.
Y それは何ですか？|それ は なん です か？|What’s that?
P これは抹茶のケーキです。|これ は まっちゃ の ケーキ です。|This is a matcha cake.
Y あの赤いケーキはいくらですか？|あの あかい ケーキ は いくら です か？|How much is that red cake over there?
P 四百円です。|よんひゃくえん です。|It’s 400 yen.
Y じゃあ、あれをください。|じゃあ、 あれ を ください。|Then I’ll have that one, please.
S この＿はいくらですか？|この ＿ は いくら です か？|How much is this ＿?|ケーキ=ケーキ=cake;お茶=おちゃ=tea;本=ほん=book;かさ=かさ=umbrella;帽子=ぼうし=hat
M Point at something near and something far;Ask a price;Say “then, this one, please”
= 2.2|Is there one near here?|You stop someone on the street.
Y すみません、この近くにコンビニはありますか？|すみません、 この ちかく に コンビニ は あります か？|Excuse me, is there a mini-mart near here?
P はい、ありますよ。|はい、 あります よ。|Yes, there is.
Y どこですか？|どこ です か？|Where is it?
P 駅の前にあります。銀行の隣です。|えき の まえ に あります。 ぎんこう の となり です。|It’s in front of the station, next to the bank.
Y 銀行の隣ですね。ありがとうございます。|ぎんこう の となり です ね。 ありがとう ございます。|Next to the bank, right. Thank you.
P いいえ、気をつけて。|いいえ、 き を つけて。|Not at all. Take care.
S この近くに＿はありますか？|この ちかく に ＿ は あります か？|Is there ＿ near here?|コンビニ=コンビニ=a mini-mart;トイレ=トイレ=a restroom;ATM=エーティーエム=an ATM;薬局=やっきょく=a drugstore;カフェ=カフェ=a café
M Ask if something is nearby;Repeat the directions back with ですね;Say thank you
= 2.3|How much?|A Sunday flea market.
Y このお皿はいくらですか？|この おさら は いくら です か？|How much is this plate?
P 八百円です。|はっぴゃくえん です。|It’s 800 yen.
Y あのコップは？|あの コップ は？|And that cup?
P あれは三百円です。|あれ は さんびゃくえん です。|That one’s 300 yen.
Y じゃあ、お皿とコップをください。|じゃあ、 おさら と コップ を ください。|Then the plate and the cup, please.
P はい、全部で千百円です。|はい、 ぜんぶ で せんひゃくえん です。|All right, that’s 1,100 yen in all.
S ＿円です。|＿えん です。|It’s ＿ yen.|三百=さんびゃく=300;六百=ろっぴゃく=600;八百=はっぴゃく=800;三千=さんぜん=3,000;一万=いちまん=10,000
M Ask two prices;Repeat a price back to check it;Buy two things with と
= 2.4|What time shall we meet?|Making plans for tomorrow.
P 明日、何時がいいですか？|あした、 なんじ が いい です か？|What time is good tomorrow?
Y 十時はどうですか？|じゅうじ は どう です か？|How about ten?
P すみません、十時はちょっと…。|すみません、 じゅうじ は ちょっと…。|Sorry, ten is a little…
Y じゃあ、十一時半は？|じゃあ、 じゅういちじはん は？|Then how about half past eleven?
P いいですね。十一時半に駅で。|いい です ね。 じゅういちじはん に えき で。|Good. Half past eleven, at the station.
Y はい、また明日！|はい、 また あした！|OK, see you tomorrow!
S ＿時はどうですか？|＿じ は どう です か？|How about ＿?|九=く=nine o’clock;十=じゅう=ten o’clock;四=よ=four o’clock;七=しち=seven o’clock;午後二=ごご に=two in the afternoon
M Suggest a time;Turn one down with ちょっと…;Repeat the final time back
= 2.5|A table for two|Lunch at a busy place.
P いらっしゃいませ。何名様ですか？|いらっしゃいませ。 なんめいさま です か？|Welcome. How many?
Y 二人です。|ふたり です。|Two.
P こちらへどうぞ。|こちら へ どうぞ。|This way, please.
Y ラーメンを二つと、水を二つください。|ラーメン を ふたつ と、 みず を ふたつ ください。|Two ramen and two waters, please.
P はい、ラーメン二つですね。ギョーザは？|はい、 ラーメン ふたつ です ね。 ギョーザ は？|Two ramen. How about gyoza?
Y じゃあ、一つお願いします。|じゃあ、 ひとつ おねがいします。|One of those, then, please.
S ＿を二つください。|＿ を ふたつ ください。|Two ＿, please.|ラーメン=ラーメン=ramen;コーヒー=コーヒー=coffees;おにぎり=おにぎり=rice balls;カレー=カレー=curries;これ=これ=of these
M Say how many people;Order two things with a number;Add one more thing at the end
= 3.1|What do you do for fun?|Chatting on the train.
P サムさん、よく映画を見る？|サムさん、 よく えいが を みる？|Sam, do you watch movies much?
Y うん、見る。アキさんは？|うん、 みる。 アキさん は？|Yeah, I do. How about you, Aki?
P 私は本を読む。|わたし は ほん を よむ。|I read.
Y へえ、いいね。|へえ、 いい ね。|Oh, nice.
P 今日、帰る？|きょう、 かえる？|Are you heading home now?
Y うん、帰る。またね。|うん、 かえる。 また ね。|Yeah, I am. See you.
S よく＿？|よく ＿？|Do you ＿ much?|映画を見る=えいが を みる=watch movies;本を読む=ほん を よむ=read;料理をする=りょうり を する=cook;走る=はしる=run;音楽を聞く=おんがく を きく=listen to music
M Use three verbs in the dictionary form;Ask one question with your voice only;React with へえ or いいね
= 3.2|How was yesterday?|Monday morning, by the coffee machine.
P 昨日、何をしましたか？|きのう、 なに を しました か？|What did you do yesterday?
Y カレーを作りました。|カレー を つくりました。|I made curry.
P いいですね。おいしかったですか？|いい です ね。 おいしかった です か？|Nice. Was it good?
Y はい！アキさんは何をしましたか？|はい！ アキさん は なに を しました か？|Yes! What did you do?
P 私は寝ました。どこにも行きませんでした。|わたし は ねました。 どこ に も いきませんでした。|I slept. I didn’t go anywhere.
Y それもいいですね。|それ も いい です ね。|That’s good too.
S 昨日、＿。|きのう、 ＿。|Yesterday, I ＿.|カレーを作りました=カレー を つくりました=made curry;友だちに会いました=ともだち に あいました=met a friend;本を読みました=ほん を よみました=read;何もしませんでした=なに も しませんでした=didn’t do anything;日本語を勉強しました=にほんご を べんきょう しました=studied Japanese
M Say two things you did;Say one thing you didn’t do;Ask your partner about yesterday
= 3.3|How do I get there?|Asking a friend about Sunday’s plan.
Y 日曜日、どこに行きますか？|にちようび、 どこ に いきます か？|Where are you going on Sunday?
P 鎌倉に行きます。|かまくら に いきます。|I’m going to Kamakura.
Y 何で行きますか？|なん で いきます か？|How are you getting there?
P 電車で行きます。友だちと。|でんしゃ で いきます。 ともだち と。|By train. With a friend.
Y 鎌倉で何をしますか？|かまくら で なに を します か？|What will you do in Kamakura?
P お寺を見て、海でお弁当を食べます。|おてら を みて、 うみ で おべんとう を たべます。|See the temples and eat a packed lunch by the sea.
S ＿で行きます。|＿ で いきます。|I’m going by ＿.|電車=でんしゃ=train;バス=バス=bus;新幹線=しんかんせん=bullet train;タクシー=タクシー=taxi;自転車=じてんしゃ=bike
M Say where you’re going with に;Say how with で;Say who with, using と
= 3.4|Do you cook?|Talking about everyday habits.
P サムさんは料理をしますか？|サムさん は りょうり を します か？|Do you cook, Sam?
Y 時々します。週末はよくします。|ときどき します。 しゅうまつ は よく します。|Sometimes. On weekends, often.
P 何を作りますか？|なに を つくります か？|What do you make?
Y よくカレーを作ります。アキさんは？|よく カレー を つくります。 アキさん は？|Curry, often. And you?
P 私は全然作りません。いつも食べます！|わたし は ぜんぜん つくりません。 いつも たべます！|I never cook. I always just eat!
S ＿料理をします。|＿ りょうり を します。|I ＿ cook.|時々=ときどき=sometimes;よく=よく=often;毎日=まいにち=(every day);週末に=しゅうまつ に=(on weekends);いつも=いつも=always
M Say how often you do something;Use あまり with a negative;Ask how often your partner does it
= 3.5|Shall we?|A friend invites you out, and you can’t make the first idea.
P 土曜日、一緒に映画を見ませんか？|どようび、 いっしょ に えいが を みません か？|Would you like to see a movie together on Saturday?
Y いいですね。でも、土曜日はちょっと…。|いい です ね。 でも、 どようび は ちょっと…。|That sounds good. But Saturday’s a little…
P じゃあ、日曜日は？|じゃあ、 にちようび は？|Then how about Sunday?
Y 日曜日は大丈夫です。行きましょう！|にちようび は だいじょうぶ です。 いきましょう！|Sunday’s fine. Let’s go!
P 何が見たいですか？|なに が みたい です か？|What do you want to see?
Y アニメが見たいです。|アニメ が みたい です。|I’d like to see an anime.
S 一緒に＿ませんか？|いっしょ に ＿ません か？|Would you like to ＿ together?|食べ=たべ=eat;行き=いき=go;お茶を飲み=おちゃ を のみ=have tea;写真を撮り=しゃしん を とり=take photos;練習し=れんしゅう し=practice
M Invite your partner somewhere;Turn down one idea softly;Agree on another with ましょう
= 4.1|It was delicious|Coming out of a restaurant.
P どうでしたか？|どう でした か？|How was it?
Y とてもおいしかったです！|とても おいしかった です！|It was really good!
P 辛くなかったですか？|からくなかった です か？|It wasn’t spicy?
Y 少し辛かったです。でも、よかったです。|すこし からかった です。 でも、 よかった です。|A little. But I liked it.
P 高かったですか？|たかかった です か？|Was it expensive?
Y いいえ、高くなかったです。安かったです。|いいえ、 たかくなかった です。 やすかった です。|No, it wasn’t. It was cheap.
S とても＿です！|とても ＿ です！|It was really ＿!|おいしかった=おいしかった=good;楽しかった=たのしかった=fun;寒かった=さむかった=cold;よかった=よかった=great;面白かった=おもしろかった=interesting
M Describe a meal you had;Use one “wasn’t”;Ask your partner どうでしたか？
= 4.2|What’s it like?|A friend asks about your town.
P サムさんの町はどんな町ですか？|サムさん の まち は どんな まち です か？|What’s your town like, Sam?
Y にぎやかな町です。大きいですよ。|にぎやか な まち です。 おおきい です よ。|It’s a lively town. It’s big.
P 静かじゃないですか？|しずか じゃない です か？|It’s not quiet?
Y 全然静かじゃないです！でも、便利です。|ぜんぜん しずか じゃない です！ でも、 べんり です。|Not at all! But it’s convenient.
P 何が有名ですか？|なに が ゆうめい です か？|What’s it famous for?
Y バーベキューが有名です。|バーベキュー が ゆうめい です。|It’s famous for barbecue.
S ＿町です。|＿ まち です。|It’s ＿ town.|にぎやかな=にぎやか な=a lively;静かな=しずか な=a quiet;大きい=おおきい=a big;小さい=ちいさい=a small;きれいな=きれい な=a pretty
M Describe your town with two adjectives;Say what it’s famous for;Ask どんな町ですか？
= 4.3|What do you like?|Finding something in common.
P サムさんは何が好きですか？|サムさん は なに が すき です か？|What do you like, Sam?
Y 音楽が好きです。よく聞きます。|おんがく が すき です。 よく ききます。|I like music. I listen to it a lot.
P 歌うのも好きですか？|うたう の も すき です か？|Do you like singing too?
Y 好きです。でも、下手です。|すき です。 でも、 へた です。|I do. But I’m bad at it.
P 日本語は上手ですね。|にほんご は じょうず です ね。|Your Japanese is good, though.
Y いいえ、まだまだです。|いいえ、 まだまだ です。|No, I’ve got a long way to go.
S ＿が好きです。|＿ が すき です。|I like ＿.|音楽=おんがく=music;猫=ねこ=cats;ゲーム=ゲーム=games;歩くの=あるく の=walking;料理をするの=りょうり を する の=cooking
M Name three things you like;Say one you’re not good at;Handle a compliment with まだまだです
= 4.4|Not too spicy, please|Choosing curry at a shop with ten levels.
P 辛さはどうしますか？|からさ は どう します か？|How spicy would you like it?
Y あまり辛くないのがいいです。|あまり からくない の が いい です。|Not very spicy, please.
P 一番はちょっと甘いです。二番は少し辛いです。|いちばん は ちょっと あまい です。 にばん は すこし からい です。|Number one is a bit sweet. Number two is a little spicy.
Y じゃあ、二番をお願いします。|じゃあ、 にばん を おねがいします。|Then number two, please.
P ご飯はどのくらいですか？|ごはん は どのくらい です か？|How much rice?
Y 少なくしてください。|すくなく して ください。|Make it a small one, please.
S ＿してください。|＿ して ください。|Make it ＿, please.|少なく=すくなく=smaller;多く=おおく=bigger;短く=みじかく=shorter;静かに=しずか に=quiet;もう少し安く=もう すこし やすく=a little cheaper
M Say how spicy or sweet you want something;Ask for more or less with 〜くしてください;Say what you usually order
= 4.5|Mountains or sea?|Planning a holiday together.
P 山と海と、どちらがいいですか？|やま と うみ と、 どちら が いい です か？|Mountains or sea, which is better?
Y 海のほうが好きです。|うみ の ほう が すき です。|I like the sea better.
P でも、山のほうが涼しいですよ。|でも、 やま の ほう が すずしい です よ。|But the mountains are cooler.
Y そうですね。どちらが近いですか？|そう です ね。 どちら が ちかい です か？|True. Which one’s closer?
P 山のほうが海より近いです。|やま の ほう が うみ より ちかい です。|The mountains are closer than the sea.
Y じゃあ、山にしましょう！|じゃあ、 やま に しましょう！|Let’s make it the mountains, then!
S ＿のほうが好きです。|＿ の ほう が すき です。|I like ＿ better.|海=うみ=the sea;山=やま=mountains;夏=なつ=summer;秋=あき=fall;犬=いぬ=dogs;猫=ねこ=cats
M Compare two foods;Ask a question with どちら;Say what’s number one for you with 一番
= 5.1|Turn left there|In a taxi with the driver.
P どちらまで行きますか？|どちら まで いきます か？|Where to?
Y このホテルまでお願いします。|この ホテル まで おねがいします。|To this hotel, please.
P はい。あの信号を曲がって、まっすぐですね。|はい。 あの しんごう を まがって、 まっすぐ です ね。|OK. Turn at that light, then straight, right?
Y はい、曲がって、まっすぐ行ってください。|はい、 まがって、 まっすぐ いって ください。|Yes, turn and go straight, please.
P ここですか？|ここ です か？|Here?
Y はい、ここで止まってください。|はい、 ここ で とまって ください。|Yes, please stop here.
S ＿ください。|＿ ください。|Please ＿.|止まって=とまって=stop;曲がって=まがって=turn;待って=まって=wait;書いて=かいて=write it;もう一度言って=もう いちど いって=say it again
M Give two directions with 〜てください;Ask your partner to wait;Say where you want to stop
= 5.2|Could you do me a favor?|In front of a famous view.
Y すみません、写真を撮っていただけますか？|すみません、 しゃしん を とって いただけます か？|Excuse me, could you take our picture?
P はい、いいですよ。|はい、 いい です よ。|Sure.
Y ここを押してください。|ここ を おして ください。|Please press here.
P はい。いきますよ。はい、チーズ！|はい。 いきます よ。 はい、 チーズ！|OK, here we go. Say cheese!
Y ありがとうございます！撮りましょうか？|ありがとう ございます！ とりましょう か？|Thank you! Shall I take yours?
P あ、お願いします。|あ、 おねがいします。|Oh, yes please.
S ＿いただけますか？|＿ いただけます か？|Could you ＿?|写真を撮って=しゃしん を とって=take a picture;ゆっくり話して=ゆっくり はなして=speak slowly;もう一度言って=もう いちど いって=say that again;ここに書いて=ここ に かいて=write it here;手伝って=てつだって=help me
M Ask a favor with いただけますか;Ask your partner to speak slowly;Offer something back with ましょうか
= 5.3|Is it OK if…?|At a small museum.
Y すみません、写真を撮ってもいいですか？|すみません、 しゃしん を とって も いい です か？|Excuse me, may I take photos?
P ここは大丈夫です。でも、あの部屋はちょっと…。|ここ は だいじょうぶ です。 でも、 あの へや は ちょっと…。|Here it’s fine. But that room is a little…
Y わかりました。ここに座ってもいいですか？|わかりました。 ここ に すわって も いい です か？|I see. May I sit here?
P はい、どうぞ。|はい、 どうぞ。|Yes, go ahead.
Y 靴を脱がなくてもいいですか？|くつ を ぬがなくて も いい です か？|Is it OK if I don’t take my shoes off?
P はい、そのままで大丈夫です。|はい、 その まま で だいじょうぶ です。|Yes, you’re fine as you are.
S ＿もいいですか？|＿ も いい です か？|May I ＿?|写真を撮って=しゃしん を とって=take a photo;座って=すわって=sit down;入って=はいって=come in;食べて=たべて=eat;触って=さわって=touch it
M Ask permission for two things;Notice a soft no;Thank them and move on
= 5.4|What are you doing now?|A phone call.
P もしもし、今、何をしていますか？|もしもし、 いま、 なに を して います か？|Hello? What are you doing right now?
Y 今、日本語を勉強しています。|いま、 にほんご を べんきょう して います。|I’m studying Japanese right now.
P えらいですね！どこに住んでいますか？|えらい です ね！ どこ に すんで います か？|Good for you! Where do you live?
Y テキサスに住んでいます。|テキサス に すんで います。|I live in Texas.
P テキサス！知っていますよ。|テキサス！ しって います よ。|Texas! I know it.
Y 本当ですか？うれしいです。|ほんとう です か？ うれしい です。|Really? That makes me happy.
S 今、＿います。|いま、 ＿ います。|I’m ＿ right now.|勉強して=べんきょう して=studying;食べて=たべて=eating;働いて=はたらいて=working;休んで=やすんで=resting;電車を待って=でんしゃ を まって=waiting for the train
M Say what you’re doing now;Say where you live;Ask what your partner is doing
= 5.5|A perfect day|Telling a friend about Saturday.
P 土曜日はどうでしたか？|どようび は どう でした か？|How was Saturday?
Y 朝、起きて、公園を散歩しました。|あさ、 おきて、 こうえん を さんぽ しました。|In the morning I got up and took a walk in the park.
P それから？|それから？|And then?
Y 散歩した後で、友だちと昼ご飯を食べました。|さんぽ した あと で、 ともだち と ひるごはん を たべました。|After the walk, I had lunch with a friend.
P いい一日ですね。|いい いちにち です ね。|Sounds like a good day.
Y はい。寝る前に、映画も見ました。|はい。 ねる まえ に、 えいが も みました。|Yes. Before bed I watched a movie, too.
S 寝る前に、＿。|ねる まえ に、 ＿。|Before bed, I ＿.|本を読みます=ほん を よみます=read;お風呂に入ります=おふろ に はいります=take a bath;日本語を練習します=にほんご を れんしゅう します=practice Japanese;歯を磨きます=は を みがきます=brush my teeth;お茶を飲みます=おちゃ を のみます=have tea
M Tell three things in order;Use 前に or 後で once;Keep your partner going with それから？
= 6.1|I don’t eat that|Friends deciding on dinner, so everything’s casual.
P 今日、何食べる？|きょう、 なに たべる？|What do you want to eat today?
Y 何でもいいよ。でも、納豆は食べない。|なん で も いい よ。 でも、 なっとう は たべない。|Anything’s fine. But I don’t eat natto.
P 本当？おいしいのに！|ほんとう？ おいしい のに！|Really? But it’s so good!
Y ごめん。ビールは？飲む？|ごめん。 ビール は？ のむ？|Sorry. How about beer? Are you drinking?
P 今日は飲まない。明日、早いから。|きょう は のまない。 あした、 はやい から。|Not today. I’m up early tomorrow.
Y そっか。じゃあ、お茶にしよう。|そっか。 じゃあ、 おちゃ に しよう。|I see. Let’s have tea, then.
S ＿は食べない。|＿ は たべない。|I don’t eat ＿.|納豆=なっとう=natto;肉=にく=meat;魚=さかな=fish;甘いもの=あまい もの=sweets;辛いもの=からい もの=spicy food
M Talk like friends, no です;Say two things you don’t eat or drink;Suggest something with 〜は？
= 6.2|Have you ever been?|Swapping travel stories.
P 日本に行ったことがありますか？|にほん に いった こと が あります か？|Have you ever been to Japan?
Y いいえ、まだありません。来年行きます！|いいえ、 まだ ありません。 らいねん いきます！|No, not yet. I’m going next year!
P いいですね！温泉に入ったことは？|いい です ね！ おんせん に はいった こと は？|How nice! Have you ever been in a hot spring?
Y ありません。怖くないですか？|ありません。 こわくない です か？|I haven’t. Isn’t it scary?
P 全然！一度入ったほうがいいですよ。|ぜんぜん！ いちど はいった ほう が いい です よ。|Not at all! You should try it once.
Y じゃあ、入ります！|じゃあ、 はいります！|Then I will!
S ＿ことがあります。|＿ こと が あります。|I’ve ＿ before.|すしを食べた=すし を たべた=eaten sushi;富士山を見た=ふじさん を みた=seen Mt. Fuji;着物を着た=きもの を きた=worn a kimono;日本語で電話した=にほんご で でんわ した=made a call in Japanese;カラオケに行った=カラオケ に いった=been to karaoke
M Ask about two experiences;Answer with まだ;Take one piece of advice
= 6.3|I think so too|After a movie.
P どう思った？|どう おもった？|What did you think?
Y 面白いと思いました。アキさんは？|おもしろい と おもいました。 アキさん は？|I thought it was good. And you?
P 私はちょっと長いと思いました。|わたし は ちょっと ながい と おもいました。|I thought it was a bit long.
Y 確かに。でも、音楽はよかったと思います。|たしか に。 でも、 おんがく は よかった と おもいます。|True. But I think the music was good.
P うん、私もそう思います。|うん、 わたし も そう おもいます。|Yeah, I think so too.
S ＿と思います。|＿ と おもいます。|I think ＿.|面白い=おもしろい=it’s interesting;おいしい=おいしい=it’s good;便利だ=べんり だ=it’s convenient;明日は雨だ=あした は あめ だ=it’ll rain tomorrow;難しくない=むずかしくない=it isn’t hard
M Give two opinions;Disagree gently with ちょっと or でも;Agree with 私もそう思います
= 6.4|The one I bought yesterday|Showing off what’s in your bag.
P かわいいかばんですね。|かわいい かばん です ね。|That’s a cute bag.
Y ありがとう。昨日買ったかばんです。|ありがとう。 きのう かった かばん です。|Thanks. It’s the one I bought yesterday.
P どこで買いましたか？|どこ で かいました か？|Where did you buy it?
Y 駅の前にある店で買いました。|えき の まえ に ある みせ で かいました。|At the shop in front of the station.
P あ、私がよく行く店です！|あ、 わたし が よく いく みせ です！|Oh, that’s a shop I go to a lot!
Y 本当？じゃあ、今度一緒に行きましょう。|ほんとう？ じゃあ、 こんど いっしょ に いきましょう。|Really? Let’s go together sometime.
S 昨日＿です。|きのう ＿ です。|It’s the ＿ yesterday.|買った本=かった ほん=book I bought;食べたラーメン=たべた ラーメン=ramen I ate;見た映画=みた えいが=movie I saw;撮った写真=とった しゃしん=photo I took;会った人=あった ひと=person I met
M Describe something you bought;Describe a person with a whole phrase;Ask where they got something
= 6.5|I’ve got to go|A nice evening has to end.
P もう十時ですね。|もう じゅうじ です ね。|It’s ten already.
Y あ、帰らないと。明日、早いです。|あ、 かえらない と。 あした、 はやい です。|Oh, I’ve got to go. I’m up early tomorrow.
P 何時に起きなければなりませんか？|なんじ に おきなければ なりません か？|What time do you have to get up?
Y 五時に起きないといけません。|ごじ に おきない と いけません。|I have to get up at five.
P 大変ですね。気をつけてください。|たいへん です ね。 き を つけて ください。|That’s rough. Take care on the way.
Y 今日は楽しかったです。またね！|きょう は たのしかった です。 また ね！|I had fun today. See you!
S ＿といけません。|＿ と いけません。|I have to ＿.|帰らない=かえらない=go home;起きない=おきない=get up;働かない=はたらかない=work;薬を飲まない=くすり を のまない=take my medicine;予約しない=よやく しない=make a reservation
M Say two things you have to do;Leave politely;Thank your partner for the evening
= 7.1|Sorry I’m late|You’re ten minutes late to meet a friend.
Y 遅れてすみません！|おくれて すみません！|Sorry I’m late!
P 大丈夫ですよ。どうしたんですか？|だいじょうぶ です よ。 どう した ん です か？|It’s fine. What happened?
Y 電車が止まったので、バスで来ました。|でんしゃ が とまった ので、 バス で きました。|The trains stopped, so I came by bus.
P 大変でしたね。お腹、すきましたか？|たいへん でした ね。 おなか、 すきました か？|That must have been a pain. Are you hungry?
Y はい。朝ご飯を食べましたけど、もうぺこぺこです。|はい。 あさごはん を たべました けど、 もう ぺこぺこ です。|Yes. I had breakfast, but I’m starving already.
P じゃあ、何か食べましょう。|じゃあ、 なに か たべましょう。|Let’s eat something, then.
S ＿ので、遅れました。|＿ ので、 おくれました。|I was late because ＿.|電車が止まった=でんしゃ が とまった=the train stopped;道に迷った=みち に まよった=I got lost;雨だった=あめ だった=it was raining;寝坊した=ねぼう した=I overslept;バスが来なかった=バス が こなかった=the bus didn’t come
M Apologize and give a reason with ので;Use けど once;Suggest what to do next
= 7.2|When I was a kid|Looking at old photos.
P これは子どものときの写真ですか？|これ は こども の とき の しゃしん です か？|Is this a photo from when you were a kid?
Y はい、七歳のときです。|はい、 ななさい の とき です。|Yes, I was seven.
P どんな子どもでしたか？|どんな こども でした か？|What were you like?
Y 元気な子どもでした。歌いながら歩きました。|げんき な こども でした。 うたいながら あるきました。|A lively kid. I used to sing while I walked.
P かわいいですね！今も歌いますか？|かわいい です ね！ いま も うたいます か？|How cute! Do you still sing?
Y 料理をするとき、歌います。|りょうり を する とき、 うたいます。|I sing when I cook.
S ＿とき、音楽を聞きます。|＿ とき、 おんがく を ききます。|I listen to music when ＿.|料理をする=りょうり を する=I cook;走る=はしる=I run;勉強する=べんきょう する=I study;電車に乗る=でんしゃ に のる=I ride the train;疲れた=つかれた=I’m tired
M Say what you were like as a child;Say what you do while doing something else;Ask どんな子どもでしたか？
= 7.3|If it rains|Tomorrow’s picnic is in doubt.
P 明日、雨が降ったらどうしますか？|あした、 あめ が ふったら どう します か？|What’ll we do if it rains tomorrow?
Y 雨が降ったら、美術館に行きましょう。|あめ が ふったら、 びじゅつかん に いきましょう。|If it rains, let’s go to the art museum.
P いいですね。美術館なら、駅から近いです。|いい です ね。 びじゅつかん なら、 えき から ちかい です。|Good idea. The museum’s close to the station.
Y 駅に着いたら、電話しますね。|えき に ついたら、 でんわ します ね。|I’ll call when I get to the station.
P わかりました。天気がよければ、公園で！|わかりました。 てんき が よければ、 こうえん で！|OK. If the weather’s good, at the park!
S 雨が降ったら、＿。|あめ が ふったら、 ＿。|If it rains, ＿.|家にいます=うち に います=I’ll stay home;映画を見ます=えいが を みます=I’ll see a movie;行きません=いきません=I’m not going;美術館に行きます=びじゅつかん に いきます=I’ll go to the museum;タクシーに乗ります=タクシー に のります=I’ll take a taxi
M Make a plan and a backup plan;Say what you’ll do when you arrive;Ask 〜たらどうしますか？
= 7.4|Can you use chopsticks?|The question every visitor gets.
P はしが使えますか？|はし が つかえます か？|Can you use chopsticks?
Y はい、使えます。毎週使いますよ。|はい、 つかえます。 まいしゅう つかいます よ。|Yes, I can. I use them every week.
P すごい！納豆は食べられますか？|すごい！ なっとう は たべられます か？|Wow! Can you eat natto?
Y それは食べられません…。|それ は たべられません…。|That I can’t eat…
P はは。漢字は読めますか？|はは。 かんじ は よめます か？|Ha ha. Can you read kanji?
Y 少しだけ読めます。ひらがなは全部読めます。|すこし だけ よめます。 ひらがな は ぜんぶ よめます。|Just a little. I can read all the hiragana.
S ＿ができます。|＿ が できます。|I can ＿.|料理=りょうり=cook;運転=うんてん=drive;日本語=にほんご=speak Japanese;スペイン語=スペインご=speak Spanish;水泳=すいえい=swim
M Say two things you can do;Say one you can’t;Ask your partner 〜ができますか？
= 7.5|Next year’s plan|Someone asks about your trip.
P 来年、日本に行くんですか？|らいねん、 にほん に いく ん です か？|You’re going to Japan next year?
Y はい、春に行くつもりです。|はい、 はる に いく つもり です。|Yes, I’m planning to go in spring.
P 桜が見られるかもしれませんね。|さくら が みられる かもしれません ね。|You might get to see the cherry blossoms.
Y はい！京都にも行きたいと思っています。|はい！ きょうと に も いきたい と おもって います。|Yes! I’d like to go to Kyoto as well.
P 秋もいいですよ。紅葉がきれいです。|あき も いい です よ。 もみじ が きれい です。|Autumn’s good too. The maples are beautiful.
Y じゃあ、秋にも行くかもしれません！|じゃあ、 あき に も いく かもしれません！|Then I might go in autumn too!
S ＿に行くつもりです。|＿ に いく つもり です。|I’m planning to go to ＿.|京都=きょうと=Kyoto;北海道=ほっかいどう=Hokkaido;沖縄=おきなわ=Okinawa;温泉=おんせん=a hot spring;お祭り=おまつり=a festival
M Say one definite plan;Say one “might”;Ask your partner what they recommend
= 7.6|You’ve gotten better!|Meeting your teacher again after a few months.
P サムさん、日本語が上手になりましたね！|サムさん、 にほんご が じょうず に なりました ね！|Sam, your Japanese has gotten so good!
Y ありがとうございます。まだ難しいですけど…。|ありがとう ございます。 まだ むずかしい です けど…。|Thank you. It’s still hard, though…
P どうやって練習しましたか？|どう やって れんしゅう しました か？|How did you practice?
Y 毎日少し話しました。前より話しやすくなりました。|まいにち すこし はなしました。 まえ より はなしやすく なりました。|I talked a little every day. Speaking’s gotten easier.
P 無理しすぎないでくださいね。|むり しすぎない で ください ね。|Don’t push yourself too hard.
Y はい。でも、楽しくなりました！|はい。 でも、 たのしく なりました！|I won’t. But it’s become fun!
S ＿なりました。|＿ なりました。|It’s gotten ＿.|楽しく=たのしく=fun;寒く=さむく=cold;暖かく=あたたかく=warm;簡単に=かんたん に=easy;きれいに=きれい に=clean
M Say what’s gotten easier for you;Say something is 〜すぎます;Talk about how the weather’s changed
= 8.1|Two ways to say it|You run into a friend, then your friend’s boss.
P あ、サム！元気？|あ、 サム！ げんき？|Hey, Sam! You good?
Y うん、元気！これからどこ行くの？|うん、 げんき！ これから どこ いく の？|Yeah! Where are you off to?
P 会社。あ、こちらは部長の田中さん。|かいしゃ。 あ、 こちら は ぶちょう の たなかさん。|The office. Oh, this is Mr. Tanaka, my manager.
Y はじめまして。サムと申します。|はじめまして。 サム と もうします。|How do you do? My name is Sam.
P 田中です。よろしくお願いします。|たなか です。 よろしく おねがいします。|I’m Tanaka. Pleased to meet you.
Y こちらこそ、よろしくお願いします。|こちら こそ、 よろしく おねがいします。|The pleasure is mine.
S ＿と申します。|＿ と もうします。|My name is ＿.|サム=サム=Sam;マリア=マリア=Maria;ジョー=ジョー=Joe;アナ=アナ=Ana;デイビッド=デイビッド=David
M Greet a friend, then a stranger;Introduce yourself with と申します;Answer with こちらこそ
= 8.2|How’s your family?|Introducing your father to someone new.
Y こちらは父です。|こちら は ちち です。|This is my father.
P お父さん、はじめまして。お元気ですか？|おとうさん、 はじめまして。 おげんき です か？|How do you do, sir? Are you well?
Y 父は日本語を勉強しています。|ちち は にほんご を べんきょう して います。|My father is studying Japanese.
P そうなんですか！お母さんも来ましたか？|そう なん です か！ おかあさん も きました か？|Is he! Did your mother come too?
Y いいえ、母は家にいます。|いいえ、 はは は うち に います。|No, my mother’s at home.
P じゃあ、お土産を買わないといけませんね。|じゃあ、 おみやげ を かわない と いけません ね。|Then you’ll have to buy her a souvenir.
S こちらは＿です。|こちら は ＿ です。|This is my ＿.|父=ちち=father;母=はは=mother;妻=つま=wife;夫=おっと=husband;友だち=ともだち=friend;妹=いもうと=younger sister
M Introduce someone in your family;Ask about your partner’s family with the お…さん words;Say what one of them does
= 8.3|Tea with the neighbors|An older neighbor invites you in.
P どうぞ、お入りください。|どうぞ、 おはいり ください。|Please, come in.
Y お邪魔します。きれいなお家ですね。|おじゃま します。 きれい な おうち です ね。|Thank you for having me. What a lovely home.
P お茶とお菓子、いかがですか？|おちゃ と おかし、 いかが です か？|Would you like some tea and sweets?
Y ありがとうございます。いただきます。|ありがとう ございます。 いただきます。|Thank you. I’d love some.
P ご家族はお元気ですか？|ごかぞく は おげんき です か？|Is your family well?
Y はい、おかげさまで元気です。|はい、 おかげさま で げんき です。|Yes, they’re well, thank you.
S ＿、いかがですか？|＿、 いかが です か？|Would you like some ＿?|お茶=おちゃ=tea;お水=おみず=water;お菓子=おかし=sweets;お酒=おさけ=sake;ご飯=ごはん=rice
M Use three words with お or ご;Say お邪魔します and いただきます;Answer about your family with おかげさまで
= 8.4|What the clerk says|At a department store. Your lines stay simple.
P いらっしゃいませ。何かお探しですか？|いらっしゃいませ。 なに か おさがし です か？|Welcome. Are you looking for something?
Y はい、母のプレゼントを探しています。|はい、 はは の プレゼント を さがして います。|Yes, I’m looking for a present for my mother.
P こちらはいかがでしょうか？|こちら は いかが でしょう か？|How about this one?
Y きれいですね。これにします。|きれい です ね。 これ に します。|It’s pretty. I’ll take it.
P かしこまりました。プレゼント用にお包みしますか？|かしこまりました。 プレゼントよう に おつつみ します か？|Certainly. Shall I gift-wrap it?
Y はい、お願いします。|はい、 おねがいします。|Yes, please.
S ＿を探しています。|＿ を さがして います。|I’m looking for ＿.|母のプレゼント=はは の プレゼント=a present for my mother;お土産=おみやげ=a souvenir;靴=くつ=shoes;もっと大きいサイズ=もっと おおきい サイズ=a bigger size;茶碗=ちゃわん=a rice bowl
M Say what you’re looking for;Understand one formal question, or ask to hear it again;Choose with これにします
= 8.5|You helped me|Saying a proper thank-you.
P それ、すてきな時計ですね。|それ、 すてき な とけい です ね。|That’s a lovely watch.
Y 父がくれました。誕生日に。|ちち が くれました。 たんじょうび に。|My father gave it to me. For my birthday.
P いいですね。お父さんには何をあげましたか？|いい です ね。 おとうさん に は なに を あげました か？|How nice. What did you give him?
Y 日本語の本をあげました。|にほんご の ほん を あげました。|I gave him a Japanese book.
P いいお子さんですね。|いい おこさん です ね。|He has a good kid.
Y アキさん、いつも教えてくれて、ありがとうございます。|アキさん、 いつも おしえて くれて、 ありがとう ございます。|Aki, thank you for always teaching me.
S ＿くれて、ありがとう。|＿ くれて、 ありがとう。|Thank you for ＿.|教えて=おしえて=telling me;待って=まって=waiting;手伝って=てつだって=helping me;来て=きて=coming;作って=つくって=making it
M Say what someone gave you;Say what you gave someone;Thank your partner with 〜てくれて
`;

/* Phrases that keep a conversation alive, for the Confidence view: group | why it helps ; then Japanese | reading | English | when */
window.JRESCUE = [
['Buy time', 'Silence feels long to you, not to them. Fill it in Japanese and they’ll wait.', [
['えっと…', 'えっと…', 'Um…', 'The everyday one.'], ['そうですね…', 'そう です ね…', 'Let me see…', 'Sounds thoughtful.'], ['ちょっと待ってください。', 'ちょっと まって ください。', 'One moment, please.', 'When you need to look something up.'], ['何と言うか…', 'なん と いう か…', 'How should I put it…', 'Before you try to describe a word you don’t know.']]],
['Ask to hear it again', 'Asking isn’t failing. Japanese speakers do it with each other all day.', [
['すみません、もう一度お願いします。', 'すみません、 もう いちど おねがいします。', 'Sorry, once more, please.', 'Works everywhere.'], ['ゆっくりお願いします。', 'ゆっくり おねがいします。', 'Slowly, please.', 'Three words, and it changes everything.'], ['え、何ですか？', 'え、 なん です か？', 'Sorry, what?', 'Friendly and quick.'], ['書いていただけますか？', 'かいて いただけます か？', 'Could you write it down?', 'Best for names, times and prices.']]],
['Check you got it', 'Say back the part you did catch. They’ll fix it or say はい, and either way you know.', [
['三時ですね？', 'さんじ です ね？', 'Three o’clock, right?', 'Say the key word, then ですね.'], ['つまり、行きませんか？', 'つまり、 いきません か？', 'So you’re not going?', 'つまり is “in other words.”'], ['〜って何ですか？', 'って なん です か？', 'What does … mean?', 'Put the word you missed in front.'], ['これで合っていますか？', 'これ で あって います か？', 'Is this right?', 'For forms, tickets and orders.']]],
['Say it another way', 'You don’t need the word. Two easy ones and your hands will do.', [
['〜みたいなものです。', 'みたい な もの です。', 'It’s a thing like…', 'Put the closest word you know in front.'], ['食べるものです。', 'たべる もの です。', 'It’s something you eat.', 'Verb plus もの describes almost anything.'], ['英語で〜です。', 'えいご で なになに です。', 'It’s … in English.', 'Say the English slowly. Many words are the same.'], ['これ、日本語で何ですか？', 'これ、 にほんご で なん です か？', 'What’s this in Japanese?', 'Point, ask, and learn a word for life.']]],
['Keep it going', 'A conversation is mostly questions and small noises. These carry you a long way.', [
['アキさんは？', 'アキさん は？', 'How about you?', 'Answer, then hand it back with their name and は.'], ['それで？', 'それで？', 'And then?', 'Shows you’re interested.'], ['そうなんですね。', 'そう なん です ね。', 'Oh, I see.', 'You can say this every time they finish a thought.'], ['いいですね！', 'いい です ね！', 'That’s great!', 'Always welcome.']]]
];
/* too much at once: what you hear, and which rescue fits. Japanese | reading | English | good answer | two that don't fit | why */
window.JOOPS = `お会計はご一緒でよろしいでしょうか？|おかいけい は ごいっしょ で よろしい でしょう か？|Will you be paying together?|すみません、もう一度お願いします。|いただきます。;行ってきます。|It’s formal and fast. Ask for it again, and they’ll usually say it more simply.
二番線から、七時四十二分に出ます。|にばんせん から、 しちじ よんじゅうにふん に でます。|It leaves from platform 2 at 7:42.|二番線、七時四十二分ですね？|おいしいです。;おやすみなさい。|Say the numbers back. That’s how people in Japan check too.
この先の突き当たりを左です。|この さき の つきあたり を ひだり です。|It’s left at the dead end up ahead.|左ですね？|ごちそうさまでした。;お元気ですか？|You caught “left.” Say that part back and point.
ご自宅用ですか？|ごじたくよう です か？|Is it for yourself (not a gift)?|「ごじたくよう」って何ですか？|はじめまして。;また明日。|Take the word you didn’t know and put って何ですか after it.
週末は何をしますか？|しゅうまつ は なに を します か？|What are you doing this weekend?|えっと…、映画を見ます。アキさんは？|わかりません。;そうです。|Buy a second with えっと, give a small answer, and ask back.
辛いのは大丈夫ですか？|からい の は だいじょうぶ です か？|Are you OK with spicy food?|少しだけ大丈夫です。|こちらこそ。;ただいま。|少しだけ, “just a little,” is a real answer to a lot of questions.
電車が遅れていますね。|でんしゃ が おくれて います ね。|The train’s late, isn’t it?|そうですね。|いいえ、違います。;いただきます。|They’re just being friendly. そうですね is all it takes.
日本語がお上手ですね！|にほんご が おじょうず です ね！|Your Japanese is very good!|いいえ、まだまだです。ありがとうございます。|はい、上手です。;すみません、違います。|Modest, then grateful. You’ll hear this one a lot.`;
/* questions for the 60-second talk: Japanese | reading | English | a way to start your answer */
window.JASK = `お名前は？|おなまえ は？|What’s your name?|〜です。
どこから来ましたか？|どこ から きました か？|Where are you from?|〜から来ました。
お仕事は何ですか？|おしごと は なん です か？|What do you do?|〜です。
朝ご飯に何を食べましたか？|あさごはん に なに を たべました か？|What did you have for breakfast?|〜を食べました。
好きな食べ物は何ですか？|すき な たべもの は なん です か？|What’s your favorite food?|〜が好きです。
週末は何をしますか？|しゅうまつ は なに を します か？|What do you do on weekends?|よく〜ます。
昨日、何をしましたか？|きのう、 なに を しました か？|What did you do yesterday?|〜ました。
家族は何人ですか？|かぞく は なんにん です か？|How many are in your family?|〜人です。
どんな音楽が好きですか？|どんな おんがく が すき です か？|What kind of music do you like?|〜が好きです。
日本でどこに行きたいですか？|にほん で どこ に いきたい です か？|Where do you want to go in Japan?|〜に行きたいです。
日本で何を食べたいですか？|にほん で なに を たべたい です か？|What do you want to eat in Japan?|〜を食べたいです。
犬と猫と、どちらが好きですか？|いぬ と ねこ と、 どちら が すき です か？|Dogs or cats?|〜のほうが好きです。
今日の天気はどうですか？|きょう の てんき は どう です か？|How’s the weather today?|〜です。
何時に起きましたか？|なんじ に おきました か？|What time did you get up?|〜時に起きました。
あなたの町はどんな町ですか？|あなた の まち は どんな まち です か？|What’s your town like?|〜町です。
すしを食べたことがありますか？|すし を たべた こと が あります か？|Have you ever had sushi?|はい、あります。
どうして日本語を勉強していますか？|どうして にほんご を べんきょう して います か？|Why are you studying Japanese?|〜から、勉強しています。
今、何がほしいですか？|いま、 なに が ほしい です か？|What do you want right now?|〜がほしいです。
子どものとき、何になりたかったですか？|こども の とき、 なに に なりたかった です か？|What did you want to be as a kid?|〜になりたかったです。
雨が降ったら、何をしますか？|あめ が ふったら、 なに を します か？|What do you do when it rains?|雨が降ったら、〜ます。`;
/* one maple note per unit: title | the traditional color it's named for | its reading | hex | the note | a word: Japanese = reading = English */
window.JMAPLE = `The frog’s hand|若葉色|わかばいろ|#9ccb5a|New leaves are the color called {若葉色}. The old name for the maple is {楓}, kaede. It comes from {蛙手}, kaerude, “frog’s hand.” Look at a leaf with its fingers spread and you’ll see the frog.|楓=かえで=maple
Counting on a leaf|萌黄|もえぎ|#7fae3a|The most common maple is the {いろは紅葉}. People counted its points out loud with the old alphabet, i-ro-ha-ni-ho-he-to, and got to seven. So it’s a leaf that learned its letters, just like you.|いろは紅葉=いろはもみじ=Japanese maple
Green maples|青もみじ|あおもみじ|#4f9a4e|Before anything turns red there’s {青もみじ}, green maple, lit through by the early summer sun. Kyoto’s temples are full of it and nearly empty of people. The quiet part of learning is worth enjoying too.|青もみじ=あおもみじ=green maple leaves
Leaf hunting|黄葉|こうよう|#e2b93b|{紅葉狩り} means “hunting maple leaves,” though nobody catches anything. Nobles of the Heian court went out to the hills around Kyoto for it, with music and poems. By the 1700s everyone did.|紅葉狩り=もみじがり=going to see the autumn leaves
Leaves you can eat|柿色|かきいろ|#e08a2e|In Minoh, near Osaka, they salt maple leaves for a year, then fry them in sweet batter: {もみじの天ぷら}. On Miyajima, by Hiroshima, the famous cake is {もみじ饅頭}, shaped like a leaf since 1906.|もみじ饅頭=もみじまんじゅう=maple-leaf cake
The leaf front|茜色|あかねいろ|#d1552c|The color starts in Hokkaido in the middle of September and takes about 50 days to roll south. The news follows the {紅葉前線}, the leaf front, the way it follows the cherry blossoms in spring, only backward.|紅葉前線=こうようぜんせん=the autumn leaf front
The deer on the card|紅色|べにいろ|#c0302b|In the flower cards called {花札}, October is a deer under a maple. A poem over a thousand years old has the same deer, crying as it steps through fallen leaves deep in the hills. And on a menu, {もみじ} can mean venison.|花札=はなふだ=flower cards
Blushing maple|深紅|しんく|#8f1d2c|A small child’s hand is “a hand like a maple leaf,” {もみじのような手}. And someone who blushes has “scattered maple leaves on their face,” {顔に紅葉を散らす}. You’ll do that a few times while you’re learning. It’s a good color on you.|顔に紅葉を散らす=かお に もみじ を ちらす=to blush`;
