/* Conversations for Kaiwa's Words tab. # id|level|title|sign|the scene|who A is, f or m|who B is, f or m. Then A and B lines: Japanese|reading|English, and ? questions: right answer first. */
window.DIALOGS = `
# d1|1|Taking a photo|写真|A tourist stops you in front of a temple gate.|The tourist, f|You, m
A すみません、写真を撮ってもいいですか？|すみません、 しゃしん を とって も いい です か？|Excuse me, may I take a photo?
B はい、いいですよ。|はい、 いい です よ。|Yes, go ahead.
A あ、私の写真をお願いします。|あ、 わたし の しゃしん を おねがいします。|Oh, I mean, could you take one of me?
B あ、分かりました。このボタンですか？|あ、 わかりました。 この ボタン です か？|Oh, I see. This button?
A はい。門も入れてください。|はい。 もん も いれて ください。|Yes. Please get the gate in, too.
B いいですか？はい、チーズ！|いい です か？ はい、 チーズ！|Ready? Say cheese!
A ありがとうございます。きれいですね！|ありがとう ございます。 きれい です ね！|Thank you. It’s beautiful!
B よかったです。|よかった です。|I’m glad.
? What did the tourist want?|A photo of herself|A photo of you|Directions to the gate
? What else should be in the picture?|The gate|Her friend|The garden
# d2|1|Is this seat free?|空いていますか|A busy café at noon.|You, f|A man with a laptop, m
A すみません、この席は空いていますか？|すみません、 この せき は あいて います か？|Excuse me, is this seat free?
B はい、どうぞ。|はい、 どうぞ。|Yes, please.
A ありがとうございます。人が多いですね。|ありがとう ございます。 ひと が おおい です ね。|Thank you. It’s crowded, isn’t it?
B そうですね。昼はいつもこうです。|そう です ね。 ひる は いつも こう です。|It is. It’s always like this at noon.
A ここのWi-Fiは使えますか？|ここ の ワイファイ は つかえます か？|Can you use the Wi-Fi here?
B はい。パスワードは壁に書いてありますよ。|はい。 パスワード は かべ に かいて あります よ。|Yes. The password’s written on the wall.
A あ、本当だ。助かりました。|あ、 ほんとう だ。 たすかりました。|Oh, so it is. That’s a big help.
? When is it always crowded?|At noon|In the evening|On weekends
? Where’s the password?|On the wall|On the receipt|On the menu
# d3|1|What did you do this weekend?|週末|Monday morning. A coworker is by the coffee machine.|Your coworker, m|You, f
A おはようございます。週末は何をしましたか？|おはよう ございます。 しゅうまつ は なに を しました か？|Good morning. What did you do this weekend?
B 父と動物園へ行きました。|ちち と どうぶつえん へ いきました。|I went to the zoo with my dad.
A いいですね。何が一番面白かったですか？|いい です ね。 なに が いちばん おもしろかった です か？|Nice. What was the most interesting?
B パンダです。でも、ずっと寝ていました。|パンダ です。 でも、 ずっと ねて いました。|The panda. But it was asleep the whole time.
A はは、私と同じですね。|はは、 わたし と おなじ です ね。|Ha, just like me.
B 週末は寝ていましたか？|しゅうまつ は ねて いました か？|You slept all weekend?
A はい、二日間ずっと。最高でした。|はい、 ふつかかん ずっと。 さいこう でした。|Yes, for two days straight. It was the best.
? What was the panda doing?|Sleeping|Eating|Playing
? What did the coworker do?|Slept|Worked|Went to the zoo
# d4|1|Conveyor-belt sushi|回転寿司|You and your dad sit down at the counter.|You, f|Dad, m
A お父さん、何を食べる？|おとうさん、 なに を たべる？|Dad, what are you going to eat?
B 全部おいしそうだね。あれは何？|ぜんぶ おいしそう だ ね。 あれ は なに？|It all looks good. What’s that one?
A あれはうなぎ。食べたことある？|あれ は うなぎ。 たべた こと ある？|That’s eel. Have you ever had it?
B ない。じゃあ、一つ取って。|ない。 じゃあ、 ひとつ とって。|No. Then grab me one.
A はい。どう？|はい。 どう？|Here. How is it?
B うまい！もう一つ！|うまい！ もう ひとつ！|That’s good! One more!
A お父さん、もう十皿だよ。|おとうさん、 もう じゅっさら だ よ。|Dad, that’s ten plates already.
B まだまだ。|まだまだ。|I’m just getting started.
? What had Dad never tried?|Eel|Tuna|Shrimp
? How many plates has he had?|Ten|Two|Twelve
? Why do they skip です and ます?|They’re family|They’re angry|They’re in a hurry
# d5|2|A bullet train ticket|新幹線の切符|The ticket counter at Tokyo Station.|You, m|The clerk, f
A 京都まで大人二枚お願いします。|きょうと まで おとな にまい おねがいします。|Two adults to Kyoto, please.
B はい。何時の新幹線がよろしいですか？|はい。 なんじ の しんかんせん が よろしい です か？|Certainly. What time would you like?
A 十時ごろはありますか？|じゅうじ ごろ は あります か？|Is there one around ten?
B 十時十二分がございます。指定席と自由席、どちらになさいますか？|じゅうじ じゅうにふん が ございます。 していせき と じゆうせき、 どちら に なさいます か？|There’s one at 10:12. Would you like reserved or unreserved seats?
A 指定席でお願いします。富士山が見える席がいいです。|していせき で おねがいします。 ふじさん が みえる せき が いい です。|Reserved, please. We’d like seats where you can see Mount Fuji.
B では、右側の窓側ですね。二枚並びでお取りします。|では、 みぎがわ の まどがわ です ね。 にまい ならび で おとり します。|Then that’s the window side on the right. I’ll get you two together.
A ありがとうございます。何番線ですか？|ありがとう ございます。 なんばんせん です か？|Thank you. Which track?
B 十六番線です。十分前にお越しください。|じゅうろくばんせん です。 じゅっぷん まえ に おこし ください。|Track sixteen. Please be there ten minutes before.
? What time is the train?|10:12|10:20|12:10
? Which side is Fuji on, going to Kyoto?|The right|The left|Both
? What is 自由席?|An unreserved seat|A window seat|A free ticket
# d6|2|At the clinic|病院で|You’ve had a sore throat since yesterday.|The doctor, f|You, m
A どうしましたか？|どう しました か？|What seems to be the matter?
B 昨日から喉が痛いです。|きのう から のど が いたい です。|My throat has hurt since yesterday.
A 熱はありますか？|ねつ は あります か？|Do you have a fever?
B 少しあります。三十七度八分です。|すこし あります。 さんじゅうななど はちぶ です。|A little. It’s 37.8.
A 口を開けてください。ああ、赤いですね。|くち を あけて ください。 ああ、 あかい です ね。|Open your mouth, please. Ah, it’s red.
B 風邪ですか？|かぜ です か？|Is it a cold?
A そうですね。薬を三日分出します。食事の後で飲んでください。|そう です ね。 くすり を みっかぶん だします。 しょくじ の あと で のんで ください。|It is. I’ll give you three days of medicine. Please take it after meals.
B 分かりました。お風呂に入ってもいいですか？|わかりました。 おふろ に はいって も いい です か？|I understand. Is it OK to take a bath?
A 今日は休んだほうがいいですよ。お大事に。|きょう は やすんだ ほう が いい です よ。 おだいじ に。|You’d better skip it today. Take care.
? When should the medicine be taken?|After meals|Before bed|Before meals
? How much medicine is it?|Three days’ worth|Three pills|A week’s worth
? What does お大事に mean?|Take care of yourself|It’s expensive|Come back tomorrow
# d7|2|The train is late|電車が遅れています|The platform is packed and nothing’s moving.|You, f|The station worker, m
A すみません、電車はまだですか？|すみません、 でんしゃ は まだ です か？|Excuse me, is the train not here yet?
B 申し訳ございません。強い風で遅れています。|もうしわけ ございません。 つよい かぜ で おくれて います。|We’re very sorry. It’s delayed by strong winds.
A どのくらい遅れますか？|どのくらい おくれます か？|How late will it be?
B 三十分ぐらいだと思います。|さんじゅっぷん ぐらい だ と おもいます。|About thirty minutes, I think.
A 空港へ行きたいんですが、ほかの行き方はありますか？|くうこう へ いきたい ん です が、 ほか の いきかた は あります か？|I need to get to the airport. Is there another way to go?
B 地下鉄は動いています。二番出口の階段を下りてください。|ちかてつ は うごいて います。 にばん でぐち の かいだん を おりて ください。|The subway is running. Please take the stairs down at exit two.
A 何分ぐらいかかりますか？|なんぷん ぐらい かかります か？|About how many minutes does it take?
B 一時間ぐらいです。お気をつけて。|いちじかん ぐらい です。 おき を つけて。|About an hour. Take care.
? Why is the train late?|Strong wind|An accident|Snow
? What’s running?|The subway|The bus|Nothing
? How long will the other way take?|About an hour|About thirty minutes|About two hours
# d8|2|I can’t eat shrimp|えびアレルギー|A small restaurant with no English menu.|You, m|The server, f
A すみません、えびのアレルギーがあります。|すみません、 えび の アレルギー が あります。|Excuse me, I’m allergic to shrimp.
B そうですか。えびだけですか？|そう です か。 えび だけ です か？|I see. Just shrimp?
A かにもだめです。この料理に入っていますか？|かに も だめ です。 この りょうり に はいって います か？|Crab, too. Is there any in this dish?
B 確認します。少々お待ちください。|かくにん します。 しょうしょう おまち ください。|I’ll check. One moment, please.
B お待たせしました。スープに少し入っています。|おまたせ しました。 スープ に すこし はいって います。|Thank you for waiting. There’s a little in the soup.
A じゃあ、入っていない料理はどれですか？|じゃあ、 はいって いない りょうり は どれ です か？|Then which dishes don’t have any?
B 鶏肉の定食なら大丈夫です。|とりにく の ていしょく なら だいじょうぶ です。|The chicken set is fine.
A それをお願いします。ありがとうございます。|それ を おねがいします。 ありがとう ございます。|I’ll have that, please. Thank you.
? What can’t the customer eat?|Shrimp and crab|Only shrimp|Chicken
? Where was the shrimp?|In the soup|In the rice|In the chicken
# d9|2|The bath question|温泉のタトゥー|The front desk of a hot-spring inn.|You, m|The inn’s owner, f
A すみません、タトゥーがありますが、お風呂に入れますか？|すみません、 タトゥー が あります が、 おふろ に はいれます か？|Excuse me, I have a tattoo. Can I use the bath?
B 大きいですか？|おおきい です か？|Is it big?
A いいえ、小さいです。腕にあります。|いいえ、 ちいさい です。 うで に あります。|No, it’s small. It’s on my arm.
B では、このシールを貼ってください。|では、 この シール を はって ください。|Then please put this patch over it.
A 分かりました。何時まで入れますか？|わかりました。 なんじ まで はいれます か？|All right. How late is it open?
B 夜十二時までです。貸し切りのお風呂もございますよ。|よる じゅうにじ まで です。 かしきり の おふろ も ございます よ。|Until midnight. We also have a private bath.
A それはいくらですか？|それ は いくら です か？|How much is that?
B 四十五分、二千円です。|よんじゅうごふん、 にせんえん です。|Two thousand yen for forty-five minutes.
? What does the owner give you?|A patch to cover it|A towel|A key
? What is 貸し切り?|A bath to yourselves|A bath for women|A bath outdoors
? When does the bath close?|Midnight|Ten|Two in the morning
# d10|2|Meeting up|待ち合わせ|You’re on the phone, and the station is huge.|Your friend, f|You, m
A もしもし、今どこ？|もしもし、 いま どこ？|Hello, where are you now?
B 駅に着いたよ。でも、出口が多くて分からない。|えき に ついた よ。 でも、 でぐち が おおくて わからない。|I’m at the station. But there are so many exits, I’m lost.
A 近くに何がある？|ちかく に なに が ある？|What’s near you?
B 大きい時計と、花屋がある。|おおきい とけい と、 はなや が ある。|There’s a big clock and a flower shop.
A ああ、東口だね。そこで待ってて。|ああ、 ひがしぐち だ ね。 そこ で まってて。|Ah, that’s the east exit. Wait there.
B 分かった。何分ぐらい？|わかった。 なんぷん ぐらい？|OK. How many minutes?
A 五分。赤い帽子をかぶってるよ。|ごふん。 あかい ぼうし を かぶってる よ。|Five. I’m wearing a red hat.
B あ、見えた！こっち、こっち！|あ、 みえた！ こっち、 こっち！|Oh, I see you! Over here, over here!
? Where is he?|At the east exit|At the west exit|On the platform
? How will he spot her?|A red hat|A red coat|Flowers
? What does 待ってて come from?|待っていて|待って手|待った
# d11|3|Recommend something|おすすめは？|A tiny izakaya. The owner is behind the counter.|The owner, m|You, f
A いらっしゃい！何にしましょう？|いらっしゃい！ なに に しましょう？|Welcome! What’ll it be?
B とりあえず生ビールをください。それから、おすすめは何ですか？|とりあえず なまビール を ください。 それから、 おすすめ は なん です か？|A draft beer to start, please. And what do you recommend?
A 今日はいい鰹が入ってますよ。刺身か、たたきか。|きょう は いい かつお が はいってます よ。 さしみ か、 たたき か。|We got some good bonito today. Sashimi, or lightly seared.
B たたきって何ですか？|たたき って なん です か？|What’s tataki?
A 外だけ火で焼くんです。中は生です。|そと だけ ひ で やく ん です。 なか は なま です。|You sear just the outside over a flame. The inside stays raw.
B 面白そう！それにします。|おもしろそう！ それ に します。|Sounds interesting! I’ll go with that.
A お客さん、日本語が上手だね。どこで習ったの？|おきゃくさん、 にほんご が じょうず だ ね。 どこ で ならった の？|Your Japanese is good. Where did you learn it?
B まだまだです。父と一緒に、アプリで勉強しています。|まだまだ です。 ちち と いっしょ に、 アプリ で べんきょう して います。|I’ve got a long way to go. I’m studying with my dad, on an app.
A へえ、いいお父さんだね。今度連れてきてよ。|へえ、 いい おとうさん だ ね。 こんど つれて きて よ。|Really? He sounds like a good dad. Bring him next time.
? What is tataki?|Seared outside, raw inside|Fried fish|Dried fish
? How does she answer the compliment?|She’s modest about it|She agrees|She ignores it
? What does the owner ask at the end?|To bring her dad|To pay now|To write a review
# d12|3|Changing the plan|予定を変える|Tomorrow’s weather looks terrible.|Your travel partner, f|You, m
A 明日、雨だって。どうする？|あした、 あめ だって。 どう する？|They say it’ll rain tomorrow. What should we do?
B 困ったね。山に登るつもりだったのに。|こまった ね。 やま に のぼる つもり だった のに。|That’s a problem. And we were planning to climb the mountain.
A 雨なら、美術館はどう？|あめ なら、 びじゅつかん は どう？|If it rains, how about the art museum?
B 月曜日は休みじゃない？|げつようび は やすみ じゃ ない？|Isn’t it closed on Mondays?
A あ、そうか。じゃあ、温泉は？|あ、 そう か。 じゃあ、 おんせん は？|Oh, right. Then a hot spring?
B いいね！雨の温泉も気持ちいいよ。|いい ね！ あめ の おんせん も きもち いい よ。|Great! A hot spring in the rain feels good, too.
A 山はあさってにしよう。晴れるかもしれないし。|やま は あさって に しよう。 はれる かも しれない し。|Let’s do the mountain the day after tomorrow. It might clear up.
B そうしよう。ホテルの人に聞いてみるね。|そう しよう。 ホテル の ひと に きいて みる ね。|Let’s do that. I’ll ask the hotel staff.
? Why not the museum?|It’s closed on Mondays|It’s too far|It’s too expensive
? What’s the plan for tomorrow?|A hot spring|The mountain|The museum
? When will they climb?|The day after tomorrow|Next week|Tonight
# d13|3|A noisy room|部屋がうるさい|It’s 11 p.m. and the air conditioner sounds like a truck.|The front desk, f|You, m
A はい、フロントでございます。|はい、 フロント で ございます。|Front desk.
B 三〇五号室ですが、エアコンの音がうるさくて眠れません。|さんまるご ごうしつ です が、 エアコン の おと が うるさくて ねむれません。|This is room 305. The air conditioner is so loud I can’t sleep.
A それは申し訳ございません。すぐに見に伺います。|それ は もうしわけ ございません。 すぐ に み に うかがいます。|I’m very sorry about that. We’ll come and look right away.
B もう遅いので、部屋を変えていただけますか？|もう おそい ので、 へや を かえて いただけます か？|It’s late, so could you change our room?
A かしこまりました。四階のお部屋をご用意します。|かしこまりました。 よんかい の おへや を ごようい します。|Certainly. We’ll get a room ready on the fourth floor.
B 助かります。荷物が多いんですが……|たすかります。 にもつ が おおい ん です が……|That helps a lot. We have a lot of luggage, though…
A お手伝いいたします。五分ほどお待ちください。|おてつだい いたします。 ごふん ほど おまち ください。|We’ll help you. Please wait about five minutes.
? What’s wrong?|The air conditioner is loud|The room is cold|The neighbors are loud
? What does the guest ask for?|A different room|A refund|Earplugs
? What does leaving a sentence hanging with が…… do?|It asks for help politely|It shows anger|It ends the call
# d14|3|Saying goodbye|別れ|The last evening. Your host family is at the station.|Your host mother, f|You, m
A 本当に帰っちゃうのね。寂しいわ。|ほんとう に かえっちゃう の ね。 さびしい わ。|You’re really leaving. I’ll miss you.
B 私もです。二週間、お世話になりました。|わたし も です。 にしゅうかん、 おせわ に なりました。|Me too. Thank you for everything these two weeks.
A これ、電車の中で食べて。おにぎりよ。|これ、 でんしゃ の なか で たべて。 おにぎり よ。|Here, eat this on the train. It’s rice balls.
B ありがとうございます。お母さんの料理が一番おいしかったです。|ありがとう ございます。 おかあさん の りょうり が いちばん おいしかった です。|Thank you. Your cooking was the best of all.
A もう、上手なんだから。着いたら連絡してね。|もう、 じょうず なんだ から。 ついたら れんらく して ね。|Oh, you flatterer. Let me know when you get there.
B はい、必ずします。来年、父と一緒に来ます。|はい、 かならず します。 らいねん、 ちち と いっしょ に きます。|Yes, I promise. I’ll come next year with my dad.
A 楽しみにしてるわ。体に気をつけてね。|たのしみ に してる わ。 からだ に き を つけて ね。|I’m looking forward to it. Take care of yourself.
B お母さんも、お元気で。|おかあさん も、 おげんき で。|You too. Stay well.
? What’s in the package?|Rice balls|Medicine|Photos
? Which phrase thanks someone for looking after you?|お世話になりました|お元気で|気をつけて
? Who’s coming next year?|He and his dad|Only him|The host mother
`;
