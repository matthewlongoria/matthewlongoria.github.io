/* Kaiwa's course, as plain text that class.js reads.
   # a unit: title | Japanese | about          = a class: title | goal | homework for the AI partner
   R a rule: the rule | pattern | why, or the exception          E an example: Japanese | reading | English
   Q a question: prompt | choices ; split | number of the right one, from 0 | why
   {braces} mark Japanese and **stars** mark bold, inside English text. [Brackets] in a pattern are the parts you fill in. */
window.JCLASS = `
# First sentences|文の始まり|Sounds, “A is B,” questions, and the two smallest linking words.
= Keep the beat|Say any word with the right rhythm.|Very slow small talk using words with long vowels and small っ.
R Every kana lasts one beat. No kana is stressed or squeezed.|[kana] = 1 beat|English speakers want to say to-KYO-to. Tap the table instead.
E さくら|さくら|cherry blossom: sa, ku, ra
E ともだち|ともだち|friend: to, mo, da, chi
R A long vowel is two beats. Written {おう} it sounds like a long **o**, and {えい} like a long **e**.|[vowel] + [same vowel] = 2 beats|Length changes the word: {ゆき} is snow and {ゆうき} is courage.
E とうきょう|とうきょう|Tokyo: to, o, kyo, o
E せんせい|せんせい|teacher: se, n, se, e
R Small {っ} is one beat of silence before the next sound.|[sound] っ [sound]|Hold your breath for a beat, then let the next consonant go.
E ちょっと|ちょっと|a little
E きっぷ|きっぷ|ticket
R {ん} is a full beat of its own. Before p, b and m it comes out as an m.|ん = 1 beat|That’s why signs spell {しんばし} as Shimbashi.
E さんぽ|さんぽ|a walk
Q How many beats is {きっぷ}?|2;3;4|1|ki, a beat of silence, pu.
Q How many beats is {とうきょう}?|2;3;4|2|to, o, kyo, o. {きょ} is one beat because the {ょ} is small.
Q Which one is “courage”?|ゆき;ゆうき|1|The long vowel gets its own beat.
= A is B|Say what something is, isn’t, was and wasn’t.|Introduce yourself: name, job and where you are from. Keep every sentence to A は B です.
R To say A is B, put {は} after A and {です} at the end.|[A] は [B] です|{は} is written ha and said **wa**. It means “as for A.”
E 私は学生です。|わたし は がくせい です。|I’m a student.
E 父はエンジニアです。|ちち は エンジニア です。|My father is an engineer.
R There’s no word for “a” or “the,” and nouns don’t change for plural.|[noun]|{本} is a book, the book, books or the books. Context decides.
E 本です。|ほん です。|It’s a book. / They’re books.
R For “is not,” change {です} to {じゃないです}. In writing or formal talk, use {ではありません}.|[A] は [B] じゃないです|Both are correct. The second one is more buttoned-up.
E 私は先生じゃないです。|わたし は せんせい じゃない です。|I’m not a teacher.
E 学生ではありません。|がくせい では ありません。|I’m not a student.
R For the past, {です} becomes {でした}, and {じゃないです} becomes {じゃなかったです}.|[B] でした / [B] じゃなかったです|
E 昨日は休みでした。|きのう は やすみ でした。|Yesterday was a day off.
E 雨じゃなかったです。|あめ じゃなかった です。|It wasn’t raining.
Q Say “I’m not a teacher.” 私は先生___。|じゃないです;でした;ですか|0|{じゃないです} is the “is not” form.
Q Which means “It was a day off”?|休みです;休みでした;休みじゃないです|1|{でした} is the past of {です}.
Q How is the {は} in {私は} said?|ha;wa;ba|1|As a tag after a word, {は} is always “wa.”
= Asking things|Turn any sentence into a question and answer it.|A guessing game: you describe a food or animal, and the learner asks yes-or-no questions.
R To ask a question, add {か} to the end. Nothing else moves.|[sentence] + か|Your voice rises on {か}. In writing you’ll see 。 or ？ after it.
E 学生ですか？|がくせい です か？|Are you a student?
R A question word sits where the answer would go. It does not jump to the front.|[A] は [question word] ですか|English says “**What** is this?” Japanese says “This is **what**?”
E これは何ですか？|これ は なん です か？|What is this?
E トイレはどこですか？|トイレ は どこ です か？|Where’s the restroom?
R Answer yes with {はい、そうです} and no with {いいえ、違います}.|はい、そうです / いいえ、違います|To a negative question, {はい} means “what you said is right.” “Aren’t you cold?” “{はい}” means “Right, I’m not.”
E はい、そうです。|はい、 そう です。|Yes, that’s right.
E いいえ、違います。|いいえ、 ちがいます。|No, that’s not it.
R {ね} on the end means “right?” {よ} means “I’m telling you.”|[sentence] + ね / よ|Use {ね} when you both know it and {よ} when it’s news to them.
E いい天気ですね。|いい てんき です ね。|Nice weather, isn’t it?
E ここですよ。|ここ です よ。|It’s right here.
Q Ask “Where is the station?”|どこ駅ですか？;駅はどこですか？;ですか駅はどこ？|1|The question word stays where the answer goes.
Q “You’re not a student?” You are not. You say…|はい;いいえ|0|{はい} agrees with what they said.
Q You both feel the cold. Which fits?|寒いですね;寒いですよ|0|A shared feeling takes {ね}.
= Of, also, and|Link nouns together.|Talk about the learner's family and things they own, using の and も.
R {の} links two nouns. The main one comes last.|[owner or type] の [thing]|It covers “my,” ’s, “of” and “from.” Read it backward in English: {日本の車} is a car of Japan.
E 私の名前|わたし の なまえ|my name
E 日本の車|にほん の くるま|a Japanese car
E 友だちのお母さん|ともだち の おかあさん|my friend’s mother
R {も} means “also.” It takes the place of {は} or {が}.|[A] も [B] です|Never {私はも}. The {も} pushes the {は} out.
E 父も来ます。|ちち も きます。|My father is coming too.
R {と} is “and” for a full list of nouns. {や} is “and things like that.”|[noun] と [noun] / [noun] や [noun]|These join nouns only. For verbs and adjectives you’ll need the て-form, in Unit 5.
E パンと卵|パン と たまご|bread and eggs (that’s all)
E パンや卵|パン や たまご|bread, eggs and so on
Q “My father’s car” is…|車の父;父の車|1|The main word, car, comes last.
Q “I’m a student too.”|私はも学生です;私も学生です|1|{も} replaces {は}.
Q Which list may have more on it?|りんごとバナナ;りんごやバナナ|1|{や} leaves the list open.
# Things, places and numbers|物・場所・数|Point at things, say where they are, and count them.
= This, that, over there|Point at anything correctly.|At a shop counter: point at things near and far and ask what they are.
R Words start with {こ} near me, {そ} near you, {あ} far from both, and {ど} to ask which.|こ / そ / あ / ど|Learn the four openings once and they work in every row.
E これ・それ・あれ・どれ|これ、 それ、 あれ、 どれ|this, that, that over there, which one
E ここ・そこ・あそこ・どこ|ここ、 そこ、 あそこ、 どこ|here, there, over there, where
R {これ} stands alone. {この} must have a noun right after it.|これは… / この + [noun]|“This is good” is {これはいいです}. “This **book** is good” is {この本はいいです}.
E これはいくらですか？|これ は いくら です か？|How much is this?
E この電車は京都に行きますか？|この でんしゃ は きょうと に いきます か？|Does this train go to Kyoto?
Q “This book” is…|これ本;この本|1|With a noun, use {この}.
Q The menu is in the waiter’s hand. You call it…|これ;それ;あれ|1|Near the other person is {そ}.
Q “Which one?”|どれ;あれ;それ|0|{ど} asks.
= There is, and where|Say what exists and where it is.|Describe the learner's room or street: what is there and where things are.
R Use {います} for people and animals and {あります} for everything else.|[thing] が あります / います|The test is whether it moves on its own. Plants take {あります}.
E 猫がいます。|ねこ が います。|There’s a cat.
E コンビニがあります。|コンビニ が あります。|There’s a mini-mart.
R The place comes first, marked with {に}. What exists there takes {が}.|[place] に [thing] が あります|
E 駅の前にカフェがあります。|えき の まえ に カフェ が あります。|There’s a café in front of the station.
R If you’re asking where a known thing is, that thing is the topic.|[thing] は [place] に あります|Same facts, different news. First you say **what** is there. Here you say **where** it is.
E 駅はあそこにあります。|えき は あそこ に あります。|The station is over there.
R Position words are nouns, so they hang on with {の}.|[thing] の 上 / 下 / 中 / 前 / 後ろ / 隣|on, under, inside, in front, behind, next to
E 机の上|つくえ の うえ|on the desk
E 銀行の隣|ぎんこう の となり|next to the bank
Q “There’s a dog.” 犬が…|あります;います|1|It moves on its own.
Q “Under the chair”|椅子の下;下の椅子|0|The position word is the main noun, so it comes last.
Q “There’s a bank in front of the station.” 駅の前___銀行があります。|で;に;を|1|Where something exists takes {に}.
= Numbers and prices|Read any price out loud.|A market game: name prices and have the learner repeat them or say their own.
R Numbers stack like blocks: 2, 10, 5 is 25.|[digit] + 十 + [digit]|No “eleven” or “twelve” to memorize. 11 is ten-one.
E 二十五|にじゅうご|25
E 三百六十|さんびゃくろくじゅう|360
R Say {よん}, {なな} and {きゅう} for 4, 7 and 9, unless a set word tells you otherwise.|4 よん · 7 なな · 9 きゅう|{し} also means death, and {く} sounds like suffering, so people lean away from them.
E 四十七|よんじゅうなな|47
R After 3, 6 and 8, hundreds and thousands change their first sound.|300 さんびゃく · 600 ろっぴゃく · 800 はっぴゃく · 3000 さんぜん · 8000 はっせん|These five are the whole list. Everything else is regular.
E 三千八百円|さんぜんはっぴゃくえん|¥3,800
E 六百円|ろっぴゃくえん|¥600
R Big numbers group by 10,000 ({万}), not by 1,000.|12,3456 = 十二万三千四百五十六|Put the comma four digits from the right in your head. ¥10,000 is always {一万}, never just {万}.
E 一万円|いちまんえん|¥10,000
E 二万五千円|にまんごせんえん|¥25,000
Q ¥300 is…|さんひゃくえん;さんびゃくえん|1|3 changes {ひゃく} to {びゃく}.
Q ¥8,000 is…|はちせんえん;はっせんえん|1|8 squeezes to {はっ}.
Q {三万円} is…|¥3,000;¥30,000;¥300,000|1|Three ten-thousands.
Q ¥600 is…|ろくひゃくえん;ろっぴゃくえん|1|6 becomes {ろっ}, and {ひゃく} becomes {ぴゃく}.
= Clocks and calendars|Say times and dates.|Plan a day together: what time to meet, eat and take the train.
R Add {時} for the hour. Three hours are irregular.|[number] + 時 · 4 よじ · 7 しちじ · 9 くじ|Learn those three and you know all twelve.
E 四時|よじ|4 o’clock
E 九時半|くじはん|half past nine
R Minutes are {ふん}, but {ぷん} after 1, 3, 4, 6, 8 and 10.|1 いっぷん · 3 さんぷん · 4 よんぷん · 6 ろっぷん · 8 はっぷん · 10 じゅっぷん|2, 5, 7 and 9 keep {ふん}.
E 五分|ごふん|five minutes
E 十分|じゅっぷん|ten minutes
R Morning is {午前} and afternoon is {午後}, and they go **before** the time.|午前 / 午後 + [time]|Train boards use the 24-hour clock, so 3 p.m. is 15:00.
E 午後三時|ごご さんじ|3 p.m.
R Mark a clock time, a date or a weekday with {に}. Don’t mark words like today, tomorrow and every day.|[clock time] に · 今日 / 明日 / 毎日 (no に)|If the word’s meaning moves with the day you say it, leave {に} off.
E 七時に起きます。|しちじ に おきます。|I get up at seven.
E 明日行きます。|あした いきます。|I’m going tomorrow.
R The first ten days of the month have their own names.|1日 ついたち · 2日 ふつか · 3日 みっか · 4日 よっか · 5日 いつか · 6日 むいか · 7日 なのか · 8日 ようか · 9日 ここのか · 10日 とおか|Also {十四日} じゅうよっか, {二十日} はつか and {二十四日} にじゅうよっか. The rest are number plus {にち}.
E 四月八日|しがつ ようか|April 8
Q 4 o’clock is…|よんじ;よじ;しじ|1|One of the three irregular hours.
Q “Six minutes”|ろくふん;ろっぷん|1|6 takes {ぷん}.
Q Which is right?|明日に行きます;明日行きます|1|Tomorrow takes no {に}.
Q The 20th of the month is…|にじゅうにち;はつか|1|One of the irregular dates.
= Counting things|Order two of something without freezing.|At a bakery: ask how many of each thing the learner wants.
R When in doubt, use the {つ} numbers. They work for most things, from one to nine.|ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ · とお|From ten up, plain numbers take over.
E コーヒーを二つください。|コーヒー を ふたつ ください。|Two coffees, please.
R People have their own counter. One and two are irregular.|ひとり · ふたり · [number] + 人 (にん)|Four people is {よにん}, not {よんにん}.
E 二人です。|ふたり です。|There are two of us.
E 四人|よにん|four people
R The number goes **after** the thing and its tag, right before the verb.|[thing] を [number] [verb]|English puts it first. Japanese says “tickets, two, please.”
E 切符を二枚ください。|きっぷ を にまい ください。|Two tickets, please.
R Flat things take {枚}. Long things take {本}, which changes sound after 1, 3, 6, 8 and 10.|枚 まい · 本 ほん: いっぽん にほん さんぼん よんほん ごほん ろっぽん|Bottles, pens, umbrellas and trains are all “long.”
E ビールを三本ください。|ビール を さんぼん ください。|Three bottles of beer, please.
Q “A table for one.”|いちにんです;ひとりです|1|One and two people are irregular.
Q “Two tickets, please.”|二枚切符をください;切符を二枚ください|1|Thing, tag, number, verb.
Q Three pencils: 鉛筆を…|さんほん;さんぼん|1|3 changes {ほん} to {ぼん}.
# Verbs|動詞|Sort them into three groups, and every form after that is a rule.
= Which group?|Look at a verb and know its group.|Ask what the learner does on weekdays and weekends, one verb at a time.
R In a dictionary, every verb ends in an **u** sound.|…う く ぐ す つ ぬ ぶ む る|That form is called the dictionary form. It’s also the casual “I do” or “I’ll do.”
E 飲む・行く・食べる|のむ、 いく、 たべる|drink, go, eat
R Two verbs are irregular: {する} (do) and {来る} (come). This is Group 3.|する · 来る|Any noun plus {する} follows along: {勉強する}, study.
E 勉強する|べんきょう する|to study
R If it doesn’t end in {る}, it’s Group 1.|…う く ぐ す つ ぬ ぶ む → Group 1|
E 話す・待つ・買う|はなす、 まつ、 かう|speak, wait, buy
R If it ends in {る}, look at the sound before it. After **i** or **e**, it’s Group 2. After a, u or o, it’s Group 1.|-iru / -eru → Group 2 · -aru / -uru / -oru → Group 1|
E 食べる・見る|たべる、 みる|eat, see: Group 2
E 分かる・作る・乗る|わかる、 つくる、 のる|understand, make, ride: Group 1
R A handful look like Group 2 but are Group 1. Memorize these.|帰る かえる · 入る はいる · 走る はしる · 知る しる · 切る きる · 要る いる · 減る へる · 滑る すべる · しゃべる|The clue: a true Group 2 verb almost always shows its e or i sound **outside** the kanji, as in {食べる}. {帰る} hides it inside. {見る}, {寝る} and {出る} are the common exceptions to the clue.
E 帰る|かえる|go home: Group 1
E 入る|はいる|enter: Group 1
Q {作る} (tsukuru) is…|Group 1;Group 2;Group 3|0|-uru is Group 1.
Q {起きる} (okiru) is…|Group 1;Group 2;Group 3|1|-iru, and not on the exception list.
Q {帰る} (kaeru) is…|Group 1;Group 2|0|It’s on the exception list.
Q {買う} is…|Group 1;Group 2|0|It doesn’t end in {る}.
= The polite form|Make any verb polite, negative and past.|Talk about what the learner did yesterday and will do tomorrow, in polite form.
R Group 1: change the last sound from **u** to **i**, then add {ます}.|飲む → 飲み → 飲みます|Mu to mi, ku to ki, su to shi. It’s one step to the left in the kana row.
E 飲みます。|のみます。|I drink.
E 話します。|はなします。|I speak.
R Group 2: drop {る} and add {ます}.|食べる → 食べ → 食べます|
E 食べます。|たべます。|I eat.
R Group 3: {する} is {します}, and {来る} is {来ます}, said **ki**masu.|する → します · 来る → きます|
E 日本に来ました。|にほん に きました。|I came to Japan.
R After that, only the tail changes, and it’s the same for every verb.|ます · ません · ました · ませんでした|do · don’t · did · didn’t
E 行きません。|いきません。|I’m not going.
E 見ませんでした。|みませんでした。|I didn’t see it.
R There’s no future tense. The same form covers “I do” and “I will.”|[tomorrow] + 〜ます|A time word tells them apart.
E 明日電話します。|あした でんわ します。|I’ll call tomorrow.
Q {待つ} becomes…|待ちます;待つます;待ります|0|Tsu moves to chi.
Q {食べる} becomes…|食べります;食べます|1|Group 2 just drops {る}.
Q “I didn’t drink.”|飲みませんでした;飲みましたません|0|The tail is {ませんでした}.
Q {帰る} becomes…|帰ます;帰ります|1|It’s Group 1, so ru moves to ri.
= Tags for verbs|Choose the right particle by rule.|Plan a weekend: ask where, when, with whom and how.
R The thing you act on takes {を}.|[thing] を [verb]|Written wo, said **o**.
E 水を飲みます。|みず を のみます。|I drink water.
R Where an action happens takes {で}. So does the tool or transport you use.|[place / tool] で [verb]|
E カフェで食べます。|カフェ で たべます。|I eat at a café.
E 電車で行きます。|でんしゃ で いきます。|I go by train.
R Where you end up takes {に}. {へ} also works and means “toward.”|[goal] に 行きます / 来ます / 帰ります|{へ} is said **e**.
E 京都に行きます。|きょうと に いきます。|I’m going to Kyoto.
R {から} is from and {まで} is until or as far as. They work for time and place.|[start] から [end] まで|
E 九時から五時まで|くじ から ごじ まで|from nine to five
R {と} is “with” a person. Alone is {一人で}.|[person] と [verb]|
E 父と行きます。|ちち と いきます。|I’m going with my father.
R Verbs of riding, entering and meeting take {に}, not {を}.|[train] に 乗ります · [shop] に 入ります · [person] に 会います|You ride **onto**, go **into**, and run **into** someone.
E バスに乗ります。|バス に のります。|I take the bus.
E 友だちに会います。|ともだち に あいます。|I meet a friend.
Q 図書館___勉強します。(study at the library)|に;で;を|1|An action happens there.
Q 電車___乗ります。|を;で;に|2|You get onto it.
Q 東京___働きます and 東京___住んでいます. Which pair?|で, に;に, で|0|Working is an action. Living is where you are.
Q すし___食べます。|が;を;に|1|Sushi is what you act on.
= How often|Say how often you do things.|Ask about habits: how often the learner cooks, reads, exercises.
R Frequency words go before the verb, with no tag.|[often] [verb]|{いつも} always, {よく} often, {時々} sometimes
E よくコーヒーを飲みます。|よく コーヒー を のみます。|I often drink coffee.
R {あまり} (not much) and {全然} (not at all) need a negative verb.|あまり / 全然 + 〜ません|Japanese doubles up: “I not-much don’t eat.”
E 肉はあまり食べません。|にく は あまり たべません。|I don’t eat much meat.
E 全然わかりません。|ぜんぜん わかりません。|I don’t understand at all.
R “Every” is {毎} in front.|毎日 まいにち · 毎週 まいしゅう · 毎年 まいとし|
E 毎日歩きます。|まいにち あるきます。|I walk every day.
Q あまりテレビを…|見ます;見ません|1|{あまり} calls for a negative.
Q “I sometimes cook.” 時々料理…|します;しません|0|{時々} is a plain yes.
= Want to, shall we|Invite people and say what you want.|Invite each other to do things in Tokyo, accepting and politely turning down.
R To say you want to do something, take the {ます} form, drop {ます} and add {たいです}.|[verb]ます → [verb]たいです|It now behaves like an い-adjective: {行きたくないです}, I don’t want to go.
E 日本に行きたいです。|にほん に いきたい です。|I want to go to Japan.
R To want a **thing**, use {がほしいです}.|[thing] が ほしいです|Ask a stranger what they’d like with {いかがですか}. Asking about their wants directly can sound nosy.
E 水がほしいです。|みず が ほしい です。|I want some water.
R {ませんか} is a polite invitation. {ましょう} is “let’s.”|[verb]ませんか？ → [verb]ましょう|One person asks with the first. The other says yes with the second.
E 一緒に食べませんか？|いっしょ に たべません か？|Would you like to eat together?
E 行きましょう。|いきましょう。|Let’s go.
R {ましょうか} offers to do something for someone.|[verb]ましょうか？|
E 手伝いましょうか？|てつだいましょう か？|Shall I help?
Q “I want to eat ramen.”|ラーメンを食べたいです;ラーメンを食べるほしいです|0|{たい} goes on verbs, {ほしい} on things.
Q A friend asks {行きませんか？} You’d love to. You say…|行きましょう;行きません|0|Accept with {ましょう}.
Q “I don’t want to go.”|行きたいじゃないです;行きたくないです|1|{たい} changes like an い-adjective.
# Describing|形容詞|Two kinds of adjectives, two sets of rules, and how to compare.
= い-adjectives|Use い-adjectives in all four forms.|Describe the learner's town: what is big, old, cheap, new.
R They end in {い}, and the {い} is the part that changes.|高い · 高くない · 高かった · 高くなかった|is · isn’t · was · wasn’t. Add {です} after any of them to be polite.
E この店は安いです。|この みせ は やすい です。|This shop is cheap.
E 寒くないです。|さむくない です。|It’s not cold.
E 楽しかったです。|たのしかった です。|It was fun.
R Never put the past on {です}. It’s already inside the adjective.|✕ 高いでした → ○ 高かったです|This is the most common mistake learners make.
E 高かったです。|たかかった です。|It was expensive.
R {いい} (good) is the one exception. Every other form uses {よ}.|いい · よくない · よかった · よくなかった|It used to be {よい}, and the old form lives on underneath.
E よかったです。|よかった です。|It was good. / I’m glad.
Q “It was delicious.”|おいしいでした;おいしかったです|1|The past goes inside.
Q “It isn’t good.”|いくないです;よくないです|1|{いい} changes as {よい}.
Q “It wasn’t cheap.”|安くなかったです;安いじゃなかったです|0|{い} to {く}, then {なかった}.
= な-adjectives|Use the other kind, which acts like a noun.|Talk about places that are quiet, lively, famous or convenient.
R They work like nouns: all the endings are the same as for {です}.|静かです · 静かじゃないです · 静かでした · 静かじゃなかったです|If you know “A is B,” you already know these.
E 便利です。|べんり です。|It’s convenient.
E 有名でした。|ゆうめい でした。|It was famous.
R Right before a noun, add {な}.|[adjective] な [noun]|That {な} is where the name comes from.
E 静かな町|しずか な まち|a quiet town
E 有名なお寺|ゆうめい な おてら|a famous temple
R Two end in {い} but belong here: {きれい} (pretty, clean) and {嫌い} (dislike).|きれいな花 · きれいじゃないです|Never {きれくない}.
E きれいな花|きれい な はな|a pretty flower
Q “A quiet room”|静か部屋;静かな部屋;静かい部屋|1|な before a noun.
Q “It wasn’t clean.”|きれくなかったです;きれいじゃなかったです|1|{きれい} is a な-adjective.
Q Which is a な-adjective?|古い;元気;高い|1|{元気な子ども}, a lively child.
= Likes and skills|Say what you like, understand and are good at.|Talk about favorite food, music and sports, and what each of you is good at.
R Liking, understanding, needing and being good at something take {が}, not {を}.|[thing] が 好き / 嫌い / 分かる / 上手 / 下手 / 要る|In Japanese these aren’t actions. The thing “is liked.”
E 猫が好きです。|ねこ が すき です。|I like cats.
E 日本語が少し分かります。|にほんご が すこし わかります。|I understand a little Japanese.
R To like **doing** something, turn the verb into a noun with {の} or {こと}.|[dictionary form] の が 好きです|
E 歩くのが好きです。|あるく の が すき です。|I like walking.
R Don’t call yourself {上手}. Say {得意} (it’s my strong point), or just {好き}.|私は[thing]が 得意です|When someone says {日本語が上手ですね}, the expected answer is {いいえ、まだまだです}, “no, not yet.”
E まだまだです。|まだまだ です。|I’ve got a long way to go.
Q 音楽___好きです。|を;が;に|1|{好き} takes {が}.
Q “I like reading.” 読む___好きです。|が;のが;をの|1|The verb needs {の} before it can take {が}.
= Very, a little, well|Say how much, and turn adjectives into adverbs.|Compare foods and drinks: very sweet, a bit spicy, not very hot.
R {とても} is very, {ちょっと} is a bit, and {あまり} is not very, with a negative.|とても [adj] · ちょっと [adj] · あまり [adj]くない|{ちょっと…} left hanging is a polite no: “That’s a bit…”
E とてもおいしいです。|とても おいしい です。|It’s very good.
E あまり辛くないです。|あまり からくない です。|It’s not very spicy.
R To describe an action, い-adjectives change {い} to {く}, and な-adjectives add {に}.|早い → 早く · 静か → 静かに|{いい} becomes {よく}, which also means “often.”
E 早く起きます。|はやく おきます。|I get up early.
E 静かに話してください。|しずか に はなして ください。|Please speak quietly.
Q “Please walk slowly.” (slow: 遅い / ゆっくり)|遅いに歩いてください;ゆっくり歩いてください|1|{ゆっくり} is already an adverb, and it’s the natural word.
Q {元気} + “do it”: …やりましょう。|元気く;元気に|1|な-adjectives take {に}.
= Comparing|Say more, less and most.|Compare two cities, two foods, and seasons, giving opinions.
R “A is more … than B”: mark B with {より}. The adjective doesn’t change.|[A] は [B] より [adj]|There’s no “-er.” {より} means “than.”
E 東京は大阪より大きいです。|とうきょう は おおさか より おおきい です。|Tokyo is bigger than Osaka.
R To choose between two, ask with {どちら} and answer with {のほうが}.|AとBと、どちらが [adj] ですか？ → A のほうが [adj] です|
E お茶のほうが好きです。|おちゃ の ほう が すき です。|I like tea better.
R For the most, put {一番} in front. The group takes {で} or {の中で}.|[group] で [A] が 一番 [adj]|{一番} is just “number one.”
E 日本で富士山が一番高いです。|にほん で ふじさん が いちばん たかい です。|Mt. Fuji is the highest in Japan.
R “Not as … as” is {ほど} with a negative.|[A] は [B] ほど [adj]くない|
E 今日は昨日ほど寒くないです。|きょう は きのう ほど さむくない です。|Today isn’t as cold as yesterday.
Q “The train is faster than the bus.” 電車はバス___速いです。|より;ほど;のほうが|0|{より} marks what you compare against.
Q “I like coffee better.”|コーヒーのほうが好きです;コーヒーより好きです|0|{のほうが} marks the winner.
Q “the most famous”|とても有名;一番有名|1|Number one famous.
# The て-form|て形|One form that opens requests, permission, and everything in progress.
= Making it|Turn any verb into its て-form.|Give each other simple step-by-step instructions, such as making tea.
R Group 2: drop {る}, add {て}. Group 3: {して} and {来て}, said **ki**te.|食べる → 食べて · する → して · 来る → きて|
E 食べて・見て|たべて、 みて|eat and…, look and…
R Group 1 ending in {う}, {つ} or {る} takes {って}.|買う → 買って · 待つ → 待って · 帰る → 帰って|
E 待って！|まって！|Wait!
R Ending in {む}, {ぶ} or {ぬ} takes {んで}.|飲む → 飲んで · 遊ぶ → 遊んで|
E 読んで|よんで|read and…
R Ending in {く} takes {いて}, {ぐ} takes {いで}, and {す} takes {して}.|書く → 書いて · 泳ぐ → 泳いで · 話す → 話して|The one exception in the whole system: {行く} becomes {行って}.
E 書いて・行って|かいて、 いって|write and…, go and…
R The plain past is the same shape with {た} or {だ}.|買って → 買った · 飲んで → 飲んだ|Learn one table, get two forms.
E 買った・飲んだ|かった、 のんだ|bought, drank
Q {飲む} →|飲みて;飲んで;飲って|1|む, ぶ and ぬ take {んで}.
Q {行く} →|行いて;行って|1|The single exception.
Q {話す} →|話して;話って|0|す takes {して}.
Q {帰る} →|帰て;帰って|1|It’s Group 1, so {って}.
= Asking for things|Make requests at the right level of politeness.|You are a hotel clerk. The learner asks for several things politely.
R For “please do,” add {ください}.|[て-form] ください|Fine to staff and in instructions. For a favor, go one step up.
E ここに書いてください。|ここ に かいて ください。|Please write it here.
R To ask a favor, use {くれませんか}, or {いただけますか} to be extra polite.|[て-form] くれませんか？ / いただけますか？|The longer it gets, the more polite it is. That holds for most of Japanese.
E 写真を撮っていただけますか？|しゃしん を とって いただけます か？|Could you take a photo for us?
R For “please don’t,” use the plain negative plus {でください}.|[ない-form] でください|
E 心配しないでください。|しんぱい しないで ください。|Please don’t worry.
R To ask for a **thing**, skip the て-form.|[thing] を ください / お願いします|
E お水をください。|おみず を ください。|Water, please.
Q “Please wait.”|待ってください;待ちてください|0|つ takes {って}.
Q Which is the most polite?|手伝って;手伝ってください;手伝っていただけますか|2|Longer is politer.
Q “Please don’t take photos.” 写真を…|撮らないでください;撮ってないください|0|Plain negative plus {でください}.
= May I? You mustn’t|Ask permission and understand “no.”|Museum rules: the learner asks what is allowed, and you answer.
R “May I…?” is the て-form plus {もいいですか}.|[て-form] もいいですか？|Literally, “is it good even if I…?”
E 写真を撮ってもいいですか？|しゃしん を とって も いい です か？|May I take a photo?
E 座ってもいいですか？|すわって も いい です か？|May I sit here?
R “You mustn’t” is {はいけません}.|[て-form] はいけません|From a person this is strong, so signs and parents say it. Staff will say {ご遠慮ください}, “please refrain,” or just {ちょっと…}.
E ここで吸ってはいけません。|ここ で すって は いけません。|You mustn’t smoke here.
R “You don’t have to” is {なくてもいいです}.|[ない → なくて] もいいです|
E 靴を脱がなくてもいいです。|くつ を ぬがなくて も いい です。|You don’t have to take off your shoes.
Q “May I go in?” 入って…|もいいですか？;はいけませんか？|0|{もいい} asks permission.
Q {食べなくてもいいです} means…|You mustn’t eat;You don’t have to eat|1|“Even without eating, it’s fine.”
= In progress, and how things are|Use ています for both of its jobs.|Describe what people in a busy park are doing and wearing.
R For an action going on now, use the て-form plus {います}.|[て-form] います|
E 今、食べています。|いま、 たべて います。|I’m eating right now.
R For a verb that happens in an instant, {ています} means the **result** is still there.|結婚しています · 住んでいます · 知っています · 開いています|{結婚しています} is “I’m married,” not “I’m in the middle of a wedding.”
E 東京に住んでいます。|とうきょう に すんで います。|I live in Tokyo.
E 店は開いていますか？|みせ は あいて います か？|Is the shop open?
R {知っています} is “I know.” Its opposite is {知りません}, not {知っていません}.|知っています ↔ 知りません|
E すみません、知りません。|すみません、 しりません。|Sorry, I don’t know.
R In casual speech the {い} drops out.|食べている → 食べてる|
E 何してるの？|なに してる の？|What are you doing?
Q {窓が開いています} means…|The window is opening;The window is open|1|The change already happened, and the result remains.
Q “I don’t know.”|知っていません;知りません|1|The pair is irregular.
Q “I live in Texas.” テキサス___住んでいます。|で;に|1|Living is a state in a place, so {に}.
= First, then, before, after|Put events in order.|Talk through yesterday from morning to night, in order.
R Chain actions with the て-form. The last verb sets the tense for all of them.|[て]、[て]、[verb]|
E 起きて、顔を洗って、出かけました。|おきて、 かお を あらって、 でかけました。|I got up, washed my face and went out.
R {てから} stresses “only after.”|[て-form] から|
E 手を洗ってから食べます。|て を あらって から たべます。|I eat after washing my hands.
R Before doing: dictionary form plus {前に}, even about the past.|[dictionary form] 前に|The action hasn’t happened yet at that point, so it’s never past.
E 寝る前に本を読みました。|ねる まえ に ほん を よみました。|I read before going to bed.
R After doing: past form plus {後で}.|[た-form] 後で|By then it’s done, so it’s always past.
E 食べた後で散歩します。|たべた あと で さんぽ します。|I’ll take a walk after eating.
Q “before I went” 行___前に|った;く|1|{前に} always takes the dictionary form.
Q “after watching” 見___後で|る;た|1|{後で} always takes the past.
Q Which verb carries the tense in a て chain?|The first;Every one;The last|2|The others just wait for it.
# Plain forms|普通形|The short forms. Friends use them, and so does the inside of every long sentence.
= The plain negative|Make ない forms.|Casual chat between friends about foods the learner does not eat.
R Group 1: change the last sound from **u** to **a** and add {ない}.|飲む → 飲ま → 飲まない|
E 飲まない|のまない|don’t drink
R If it ends in {う}, use {わ}, not {あ}.|買う → 買わない|The verb once ended in a “wu” sound, and it resurfaces here.
E 買わない|かわない|don’t buy
R Group 2: drop {る}, add {ない}. Group 3: {しない} and {来ない}, said **ko**nai.|食べない · しない · こない|
E 来ない|こない|doesn’t come
R The negative of {ある} is just {ない}.|ある → ない|Never {あらない}.
E 時間がない。|じかん が ない。|There’s no time.
R {ない} changes like an い-adjective: past is {なかった}.|飲まない → 飲まなかった|
E 行かなかった|いかなかった|didn’t go
Q {会う} →|会あない;会わない|1|う becomes {わ}.
Q {来る} →|きない;こない;くない|1|One of the irregular ones.
Q “I didn’t eat” (casual)|食べないだった;食べなかった|1|{ない} becomes {なかった}.
= Have you ever|Use the た-form for experience.|Share travel and food experiences: have you ever...?
R “Have done before” is the past form plus {ことがあります}.|[た-form] ことがあります|Literally, “the fact of having done it exists.”
E 日本に行ったことがあります。|にほん に いった こと が あります。|I’ve been to Japan.
E すしを食べたことがありますか？|すし を たべた こと が あります か？|Have you ever had sushi?
R For “never,” say {ことがありません}.|[た-form] ことがありません|
E 見たことがありません。|みた こと が ありません。|I’ve never seen it.
R For “things like A and B,” use {たり〜たりします}.|[た-form]り [た-form]り します|The list isn’t complete and has no order.
E 買い物したり、食べたりしました。|かいもの したり、 たべたり しました。|I did some shopping, some eating, that kind of thing.
R For advice, use {ほうがいいです}.|[た-form] ほうがいいです · [ない-form] ほうがいいです|“You’d better” do it takes the past form. “Better not” takes the negative.
E 早く寝たほうがいいです。|はやく ねた ほう が いい です。|You should get to bed early.
Q “I’ve never been.” 行った…|ことがありません;ことをありません|0|It’s “doesn’t exist,” with {が}.
Q “You’d better drink water.” 水を飲___ほうがいいです。|む;んだ|1|Advice takes the た-form.
= I think, they said|Report thoughts and words.|Give opinions about movies and food, and report what other people said.
R Put the thought in plain form, then {と思います}.|[plain form] と 思います|After a noun or な-adjective, you need {だ} first.
E おいしいと思います。|おいしい と おもいます。|I think it’s good.
E 便利だと思います。|べんり だ と おもいます。|I think it’s convenient.
R For “I don’t think so,” make the **inside** negative.|[ない-form] と 思います|English moves the “not” to the front. Japanese keeps it with the thought.
E 来ないと思います。|こない と おもいます。|I don’t think he’s coming.
R Reported speech works the same way, with {と言いました}.|[plain form] と 言いました|The tense inside stays as the person said it.
E 行くと言いました。|いく と いいました。|She said she’d go.
Q “I think it’s quiet.” 静か___思います。|と;だと|1|な-adjectives need {だ}.
Q “I don’t think it’s expensive.”|高いと思いません (word for word);高くないと思います|1|Put the “not” inside.
= Describing with a whole sentence|Build “the book I bought.”|Show and tell: the learner describes things they bought, ate and saw.
R Put the whole description, in plain form, right in front of the noun.|[plain sentence] [noun]|No “that,” “which” or “who.”
E 昨日買った本|きのう かった ほん|the book I bought yesterday
E 日本語を話す人|にほんご を はなす ひと|a person who speaks Japanese
R Inside the description, the doer takes {が} (or {の}), never {は}.|[person] が [verb] [noun]|
E 父が作ったカレー|ちち が つくった カレー|the curry my father made
R The finished phrase is one big noun. Put it anywhere a noun goes.|[big noun] は / を / が…|
E 父が作ったカレーはおいしいです。|ちち が つくった カレー は おいしい です。|The curry my father made is good.
Q “The photo I took” 私___撮った写真|は;が|1|No {は} inside a description.
Q Which is “people who live in Tokyo”?|東京に住んでいる人;人が東京に住んでいる|0|The description comes first.
= Must|Say what you have to do.|Get ready for a trip: what must be done, and what is not necessary.
R “Must” is a double negative: “if I don’t, it won’t do.”|[ない → なければ] なりません|It’s long because it’s really two halves. Say it as one breath.
E 行かなければなりません。|いかなければ なりません。|I have to go.
R In conversation, {ないといけません} is more common, and with friends just {なきゃ}.|[ない-form] と いけません → なきゃ|
E 薬を飲まないといけません。|くすり を のまない と いけません。|I have to take my medicine.
E もう帰らなきゃ。|もう かえらなきゃ。|I’ve got to go home now.
Q {食べなければなりません} means…|I must eat;I mustn’t eat|0|Two negatives make a must.
Q The casual form of {行かなければ}|行かなきゃ;行きなきゃ|0|Built on {行かない}.
# Longer sentences|長い文|Reasons, conditions, ability and change.
= Because and but|Join two ideas.|Turn down an invitation politely and give reasons.
R The reason comes first, with {から} or {ので} after it.|[reason] から / ので、[result]|{ので} is softer, so use it for apologies and requests. Nouns and な-adjectives need {だから} or {なので}.
E 寒いから、帰ります。|さむい から、 かえります。|It’s cold, so I’m going home.
E 雨なので、行きません。|あめ な ので、 いきません。|It’s raining, so I’m not going.
R {けど} (or {が}, more formal) is “but.”|[A] けど、[B]|
E 高いけど、おいしいです。|たかい けど、 おいしい です。|It’s expensive, but it’s good.
R {のに} is “even though,” with some disappointment in it.|[A] のに、[B]|
E 勉強したのに、忘れました。|べんきょう した のに、 わすれました。|Even though I studied, I forgot.
Q Which part comes first?|the reason;the result|0|Then {から} or {ので}.
Q 休み___、店は閉まっています。|から;だから|1|A noun needs {だ} before {から}.
= When and while|Say when things happen together.|Talk about childhood: what the learner did when they were small.
R “When” is {とき}, after a plain form, or after {の} with a noun.|[plain form] とき · [noun] の とき|
E 子どものとき|こども の とき|when I was a child
E 困ったとき、電話してください。|こまった とき、 でんわ して ください。|Call me when you’re in trouble.
R The tense before {とき} says whether that part is finished.|行くとき (on the way) · 行ったとき (once there)|
E 日本に行くとき、カメラを買いました。|にほん に いく とき、 カメラ を かいました。|I bought a camera when I was about to go to Japan.
E 日本に行ったとき、カメラを買いました。|にほん に いった とき、 カメラ を かいました。|I bought a camera when I was in Japan.
R One person doing two things at once: {ます} form without {ます}, plus {ながら}.|[verb]ながら、[main verb]|The main action goes last.
E 歩きながら話しましょう。|あるきながら はなしましょう。|Let’s talk while we walk.
Q {日本に行ったとき、買いました}. Where was it bought?|before leaving;in Japan|1|{行った} means the going was done.
Q “while listening to music” 音楽を…|聞くながら;聞きながら|1|Use the {ます} form’s stem.
= If|Choose the right “if.”|Give directions and advice using たら and と.
R {たら} works almost everywhere: past form plus {ら}.|[た-form]ら|It covers “if” and “when,” for one-time things.
E 雨が降ったら、行きません。|あめ が ふったら、 いきません。|If it rains, I’m not going.
E 着いたら、電話します。|ついたら、 でんわ します。|I’ll call when I arrive.
R {と} is for what always follows. No requests or plans after it.|[dictionary form] と、[automatic result]|Directions, machines, nature.
E 右に曲がると、駅があります。|みぎ に まがる と、 えき が あります。|Turn right and there’s the station.
R {ば} puts the weight on the condition.|Group 1: 行く → 行けば · Group 2: 食べれば · い-adj: 安ければ|
E 安ければ、買います。|やすければ、 かいます。|I’ll buy it if it’s cheap.
R {なら} picks up what someone just said.|[noun / plain form] なら|“If it’s … you’re talking about.”
E すしなら、あの店がいいです。|すし なら、 あの みせ が いい です。|If it’s sushi you want, that place is good.
Q “When you arrive, please call.” 着___、電話してください。|くと;いたら|1|No requests after {と}.
Q “Push this and it opens.” これを押す___、開きます。|と;なら|0|It always happens.
= Can|Say what you can and can’t do.|A job interview for a silly job: ask what the learner can do.
R The long way: dictionary form plus {ことができます}.|[dictionary form] ことができます|Regular for every verb, so it’s a safe start.
E 泳ぐことができます。|およぐ こと が できます。|I can swim.
R The short way, Group 1: change **u** to **e** and add {る}.|話す → 話せる · 読む → 読める|
E 日本語が話せます。|にほんご が はなせます。|I can speak Japanese.
R Group 2: {られる} in place of {る}. Group 3: {できる} and {来られる}.|食べる → 食べられる · する → できる · 来る → こられる|Many people drop the {ら} and say {食べれる}. You’ll hear it, but don’t write it on a test.
E 辛い物が食べられますか？|からい もの が たべられます か？|Can you eat spicy food?
R What you can do usually takes {が} instead of {を}.|[thing] が [can-verb]|
E 漢字が読めません。|かんじ が よめません。|I can’t read kanji.
Q {飲む} → can drink|飲める;飲まれる|0|Mu to me, plus {る}.
Q {する} → can do|しられる;できる|1|A word of its own.
= Plans and maybes|Say how sure you are.|Talk about next year: plans, hopes and things you're not sure of.
R An intention is {つもりです}.|[dictionary form] つもりです · [ない-form] つもりです|Don’t ask your boss {つもりですか}. It sounds like “what do you think you’re doing?”
E 来年日本に行くつもりです。|らいねん にほん に いく つもり です。|I plan to go to Japan next year.
R “Probably” is {でしょう}. “Might” is {かもしれません}.|[plain form] でしょう / かもしれません|Nouns and な-adjectives go straight in, with no {だ}.
E 明日は雨でしょう。|あした は あめ でしょう。|It’ll probably rain tomorrow.
E 遅れるかもしれません。|おくれる かもしれません。|I might be late.
R {そうです} after a plain form is “I hear.” After a stem it’s “it looks.”|降るそうです (I hear) · 降りそうです (looks like)|
E 雨が降りそうです。|あめ が ふりそう です。|It looks like rain.
E おいしそう！|おいしそう！|That looks good!
Q “It might be expensive.”|高いかもしれません;高いだかもしれません|0|No {だ}.
Q {おいしいそうです} means…|It looks good;I hear it’s good|1|After the full plain form, it’s hearsay.
= Becoming, too much, easy to|Talk about change and degree.|Talk about how the weather, your town and your Japanese have changed.
R “Become” is {なる}. い-adjectives change to {く}, nouns and な-adjectives take {に}.|[い → く] なります · [noun / な-adj] に なります|
E 寒くなりました。|さむく なりました。|It’s gotten cold.
E 上手になりました。|じょうず に なりました。|You’ve gotten good at it.
R “Too much” is {すぎる} on the stem.|[verb stem / adj without い] すぎます|
E 食べすぎました。|たべすぎました。|I ate too much.
E 高すぎます。|たかすぎます。|It’s too expensive.
R “Easy to” is {やすい} and “hard to” is {にくい}, on the verb stem.|[verb stem] やすい / にくい|Both then behave as い-adjectives.
E 分かりやすいです。|わかりやすい です。|It’s easy to understand.
E 読みにくいです。|よみにくい です。|It’s hard to read.
Q “It got warm.” 暖かい →|暖かいになりました;暖かくなりました|1|{い} to {く}.
Q “I drank too much.”|飲みすぎました;飲むすぎました|0|Use the stem.
# People and politeness|敬語|Who you’re talking to changes the verb. It’s a system, and it has rules.
= Plain or polite?|Pick the right level every time.|Switch roles: first talk as strangers, then as old friends.
R Polite ({です} and {ます}) with strangers, staff, elders and at work. Plain with family, close friends and children.|stranger → 〜ます · friend → plain|If you’re unsure, be polite. Nobody minds.
E 行きますか？|いきます か？|Are you going? (polite)
E 行く？|いく？|You going? (friend)
R Only the **last** verb shows the level. Everything inside the sentence stays plain.|[plain] … [plain] … [polite]|
E 昨日買った本を読みました。|きのう かった ほん を よみました。|I read the book I bought yesterday.
R In plain speech, drop {か} and {です}, and let your voice rise.|元気ですか？ → 元気？|{元気か？} sounds like a coach or a grandpa.
E 元気？|げんき？|You good?
Q Talking to a hotel clerk:|チェックインする？;チェックインをお願いします|1|Staff are strangers.
Q Which verb must be polite in a long sentence?|All of them;The last one|1|The rest stay plain.
= Your family, my family|Use the right family words.|Ask about each other's families. The learner is traveling with their father.
R There are two sets. Use the short one for your own family and the {お…さん} one for anyone else’s.|父 / お父さん · 母 / お母さん · 兄 / お兄さん · 姉 / お姉さん|It’s modesty: you don’t raise your own side.
E 父です。|ちち です。|This is my father.
E お父さんはお元気ですか？|おとうさん は おげんき です か？|How is your father?
R When you speak **to** your own older family, use the respectful word.|(calling him) お父さん！|Younger ones you call by name.
E お父さん、こっち！|おとうさん、 こっち！|Dad, over here!
R Add {さん} to other people’s names, never to your own.|[name] さん|{様} is for customers and letters, {ちゃん} is for small children and cute things, and {君} is mostly for boys and juniors.
E 田中さん、こんにちは。|たなかさん、 こんにちは。|Hello, Ms. Tanaka.
Q You introduce your father to a hotel owner:|お父さんです;父です|1|Your own side gets the plain word.
Q You introduce yourself:|マシューさんです;マシューです|1|No {さん} on your own name.
= The little お and ご|Know when a word gets お or ご.|A polite chat at a tea house, using お and ご words.
R {お} goes on native Japanese words and {ご} on words that came from Chinese.|お + native word · ご + Chinese-style word|Rule of thumb: a single-kanji word usually takes {お}, and a two-kanji compound usually takes {ご}.
E お水・お金・お名前|おみず、 おかね、 おなまえ|water, money, name
E ご家族・ご案内|ごかぞく、 ごあんない|family, guidance
R Some everyday Chinese-style words take {お} anyway.|お電話 · お時間 · お元気 · お弁当 · お会計|They’re so common that they feel native.
E お電話|おでんわ|phone call
R Don’t put it on your own things, or on most katakana words.|✕ 私のお名前 → ○ 私の名前|{おビール} exists, but only from bar staff.
E お名前は？|おなまえ は？|And your name?
Q “Your family” (polite)|お家族;ご家族|1|A two-kanji Chinese-style word.
Q “My name is Matthew.”|私のお名前はマシューです;私の名前はマシューです|1|Not on your own things.
= Service Japanese|Understand what staff say to you.|You are staff at a department store and speak formally. Keep it slow.
R Staff raise you with special verbs. You only need to **recognize** them.|召し上がる eat · いらっしゃる be, go, come · ご覧になる see · おっしゃる say · なさる do|Answer in normal {です} and {ます}. Never use these about yourself.
E 何になさいますか？|なに に なさいます か？|What will you have?
E いらっしゃいませ。|いらっしゃいませ。|Welcome. (You don’t have to answer.)
R They lower themselves with another set.|いたす do · 参る go, come · 申す be called · いただく receive · おります be|
E 少々お待ちください。|しょうしょう おまち ください。|One moment, please.
E かしこまりました。|かしこまりました。|Certainly.
R For ordinary verbs, the raised pattern is {お}, stem, {になる}, or {お}, stem, {ください} for a request.|お [stem] になります · お [stem] ください|
E お使いになりますか？|おつかい に なります か？|Will you be using it?
E お入りください。|おはいり ください。|Please come in.
Q {お席にお座りください} asks you to…|stand;sit|1|It’s {座る} dressed up.
Q Which can you say about yourself?|召し上がります;いただきます|1|{いただく} lowers you, which is right.
= Giving and receiving|Track which way a favor goes.|Talk about birthday presents and people who helped you.
R {あげる}: from me, or from anyone to someone else. {くれる}: to me or my family.|私 → 人: あげる · 人 → 私: くれる|English “give” hides the direction. Japanese makes you choose.
E 父にカメラをあげました。|ちち に カメラ を あげました。|I gave my father a camera.
E 友だちが本をくれました。|ともだち が ほん を くれました。|A friend gave me a book.
R {もらう} is “receive.” The giver takes {に} or {から}.|[giver] に [thing] を もらう|
E 友だちに本をもらいました。|ともだち に ほん を もらいました。|I got a book from a friend.
R On a て-form, all three turn into favors.|[て-form] くれる / もらう / あげる|Use {てくれる} to thank people. Avoid {てあげる} to their face.
E 教えてくれて、ありがとう。|おしえて くれて、 ありがとう。|Thanks for telling me.
Q “My mother gave me money.” 母がお金を…|あげました;くれました|1|It came toward me.
Q “Thanks for waiting.”|待ってくれてありがとう;待ってあげてありがとう|0|They did it for you.
`;

/* Mistakes English speakers make: wrong | right | reading | English | why | the class that covers it (unit.class) */
window.JFIX = `私は高いです。|背が高いです。|せ が たかい です。|I’m tall.|{高い} alone is “expensive” for a person too. Height is about your back, {背}.|4.1
おいしいでした。|おいしかったです。|おいしかった です。|It was delicious.|The past goes inside the い-adjective.|4.1
これ本はいくらですか？|この本はいくらですか？|この ほん は いくら です か？|How much is this book?|Before a noun, {これ} becomes {この}.|2.1
私はも行きます。|私も行きます。|わたし も いきます。|I’m going too.|{も} replaces {は}.|1.4
東京で住んでいます。|東京に住んでいます。|とうきょう に すんで います。|I live in Tokyo.|Living is a state in a place, not an action.|5.4
電車を乗ります。|電車に乗ります。|でんしゃ に のります。|I take the train.|You get **onto** it.|3.3
猫を好きです。|猫が好きです。|ねこ が すき です。|I like cats.|{好き} is a description, not an action.|4.3
静かい部屋|静かな部屋|しずか な へや|a quiet room|な-adjectives take {な} before a noun.|4.2
明日に会いましょう。|明日会いましょう。|あした あいましょう。|Let’s meet tomorrow.|Words like tomorrow take no {に}.|2.4
あなたは学生ですか？|学生ですか？|がくせい です か？|Are you a student?|{あなた} can sound cold. Leave it out or use their name.|1.3
私の父さんです。|父です。|ちち です。|This is my father.|Use the short word for your own family.|8.2
犬があります。|犬がいます。|いぬ が います。|There’s a dog.|Things that move on their own take {います}.|2.2
行くたいです。|行きたいです。|いきたい です。|I want to go.|{たい} goes on the {ます} form without {ます}.|3.5
はい。 (when you don’t understand)|もう一度お願いします。|もう いちど おねがいします。|One more time, please.|{はい} often means only “I’m listening.” People will think you followed.|1.3`;
