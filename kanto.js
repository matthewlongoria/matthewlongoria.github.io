/* Kaiwa's Kantō tab: how people talk in and around Tokyo, the Yamanote loop, and the seven prefectures. */
(() => { 'use strict';
const L = window.JPlaces, U = window.tutor, { el, btn, store } = U, { P, p, h, ja, sv } = L, T = window.TUTOR, box = document.getElementById('kanto');
const card = (...n) => { const c = el('section', 'card'); c.append(...n); return c; }, kanto = L.REGIONS.find(r => r.id === 'kanto');
let now = 0; const play = (b, jp, kana, style = 'phrase') => { b.type = 'button'; b.addEventListener('click', async () => { L.stop(); const me = ++now; box.querySelectorAll('.on:not(path)').forEach(x => x.classList.remove('on')); b.classList.add('on'); await U.speak(jp, kana, style, null); if (me === now) b.classList.remove('on'); }); return b; };
const full = (jp, kana) => [ja('b', '', jp), ja('span', 'kana', kana), el('span', 'roma', T.romaji(kana))];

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
下北沢|しもきたざわ|Vintage shops, tiny theaters and live music. Everyone shortens it to しもきた, Shimokita.
浅草|あさくさ|The big red lantern, and the best place to still feel downtown Edo.
吉祥寺|きちじょうじ|Often voted the place Tokyo people would most like to live.`;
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
神田|かんだ|Curry shops, and streets of used books nearby.`.split('\n').map(l => { const [jp, kana, note, ro] = l.split('|'); return { jp, kana, note, ro: ro || L.roma(kana) }; });

function duo([name, about, list]) {
  const ul = el('ul', 'duo kduo'); ul.append(...list.map(([en, a, ak, b, bk, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: a, kana: ak, en })); const x = play(el('button', 'side qc'), a, ak), y = play(el('button', 'side pa'), b, bk); x.append(el('i', '', 'Tokyo, casual'), ...full(a, ak)); y.append(el('i', '', 'Textbook, polite'), ...full(b, bk)); li.append(top, x, y); if (note) li.append(p(note, 'small')); return li; }));
  return card(h(name), ...(about ? [p(about)] : []), ul);
}
function loop() {
  const N = LOOP.length, cx = 210, cy = 262, rx = 128, ry = 196, at = i => { const a = i / N * 2 * Math.PI; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; }, big = new Set(['東京', '品川', '渋谷', '新宿', '池袋', '上野', '秋葉原']);
  const svg = sv('svg', { viewBox: '-46 34 512 456', class: 'loop', 'aria-hidden': 'true' }, sv('ellipse', { cx, cy, rx, ry, class: 'rail' }), sv('ellipse', { cx, cy, rx, ry, class: 'ties' })), side = el('div', 'mapside'), dots = [], train = sv('g', { class: 'train' }, sv('rect', { x: -17, y: -10, width: 34, height: 20, rx: 6 }), sv('path', { d: 'M-11-4h8M3-4h8M-12 5h24' }));
  LOOP.forEach((s, i) => { const [x, y] = at(i), g = sv('g', { class: 'stop' + (big.has(s.jp) ? ' big' : '') }, sv('circle', { cx: x, cy: y, r: 19, class: 'hit' }), sv('circle', { cx: x, cy: y, r: big.has(s.jp) ? 9 : 6.5 })); if (big.has(s.jp)) { const out = Math.cos(i / N * 2 * Math.PI) > 0; g.append(sv('text', { x: x + (out ? 16 : -16), y: y + 5, 'text-anchor': out ? 'start' : 'end' }, s.ro)); } g.addEventListener('click', () => stop(i)); dots.push(g); svg.append(g); });
  const mid = sv('text', { x: cx, y: cy - 8, 'text-anchor': 'middle', class: 'mid' }, '山手線'), mid2 = sv('text', { x: cx, y: cy + 22, 'text-anchor': 'middle', class: 'mid2' }, 'Yamanote line'); svg.append(mid, mid2, train);
  let cur = 0; const stop = (i, quiet) => { cur = (i + N) % N; const s = LOOP[cur], [x, y] = at(cur); dots.forEach((d, k) => d.classList.toggle('on', k === cur)); train.style.transform = `translate(${x}px,${y}px)`; const c = L.soundCard({ jp: s.jp, kana: s.kana, roma: s.ro, lines: [s.note] }), a = el('div', 'actions'), say = `次は、${s.jp}、${s.jp}。`;
    a.append(btn('← Back', () => stop(cur - 1)), btn('Next stop →', () => stop(cur + 1)), play(btn('Hear the announcement', () => {}), say, `つぎは、${s.kana}、${s.kana}。`)); side.replaceChildren(p(`Stop ${cur + 1} of ${N}`, 'small'), c, a); if (!quiet) c.whole(); };
  const w = el('div', 'mapwrap'); w.append(svg, side); stop(0, true); return card(h('Ride the Yamanote'), p('Tokyo’s loop line circles the middle of the city in about an hour. Thirty stops, thirty names to practice. Tap a stop, or ride to the next one.'), w);
}
function prefs() {
  const side = el('div', 'mapside'), list = el('div', 'chips small-chips'), M = L.map({ pick: id => { if (kanto.ids.includes(id)) open(id); }, label: id => P[id].en }), w = el('div', 'mapwrap');
  const open = (id, quiet) => { M.mark(id); [...list.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.id === id)); const c = L.prefCard(id); side.replaceChildren(c, list); if (!quiet) c.whole(); };
  list.append(...kanto.ids.map(id => { const b = btn(P[id].en, () => open(id)); b.dataset.id = id; return b; })); w.append(M.svg, side); const all = btn('See all of Japan on the map', () => U.show('map')), a = el('div', 'actions'); a.append(all); M.zoom(kanto.ids); requestAnimationFrame(() => M.zoom(kanto.ids)); open('13', true);
  return [card(h('The seven prefectures'), p('Ibaraki, Tochigi, Gunma, Saitama, Chiba, Tokyo and Kanagawa. About one in three people in Japan lives in one of them.'), w, a),
    card(h('Not everyone sounds like Tokyo'), p('Go north to Ibaraki and Tochigi and sentences end in べ or っぺ: 行くべ, “let’s go.” The melody is different too. Many people there say “chopsticks” and “bridge” exactly the same way. Around Saitama and western Tokyo you can still hear べ from older speakers.'))];
}
function shelf(title, about, text) { // tap a name in the list, get its sound card
  const list = text.split('\n').map(l => { const [jp, kana, note] = l.split('|'); return { jp, kana, note }; }), side = el('div', 'shelfcard'), pick = el('div', 'chips words3');
  const open = (i, quiet) => { const x = list[i], c = L.soundCard({ jp: x.jp, kana: x.kana, lines: [x.note] }); [...pick.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); side.replaceChildren(c); if (!quiet) c.whole(); };
  pick.append(...list.map((x, i) => { const b = btn('', () => open(i)); b.className = 'hear'; b.append(ja('b', '', x.jp), el('span', '', L.roma(x.kana))); return b; })); open(0, true); return card(h(title), p(about), pick, side);
}
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function quiz() {
  const all = TALK.flatMap(g => g[2]), q = mix(all).slice(0, 8), c = card(); let i = 0, right = 0;
  const next = () => {
    if (i === q.length) { const again = btn('Another round', () => c.replaceWith(quiz())); again.className = ''; c.replaceChildren(h(`${right} of ${q.length}`), p(right === q.length ? '完璧！ You could survive a Shibuya izakaya.' : right > 4 ? 'いいじゃん！ Not bad at all.' : 'Read through Talk once more, then try again.'), again); return; }
    const x = q[i], o = el('div', 'picks'), res = el('div'), say = play(el('button', 'side qc'), x[1], x[2]); let over = false; res.setAttribute('role', 'status'); say.append(...full(x[1], x[2]));
    mix([x, ...mix(all.filter(y => y !== x)).slice(0, 3)]).forEach(y => { const b = btn(y[0], () => { if (over) return; over = true; const ok = y === x; b.classList.add(ok ? 'right' : 'wrong'); if (ok) right++; else [...o.children].find(z => z.textContent === x[0]).classList.add('right'); const a = el('div', 'answer'), t = p('In a textbook: '), n = btn(i + 1 === q.length ? 'See your score' : 'Next', () => { i++; next(); }), d = el('div', 'actions'); t.append(ja('b', '', x[3])); a.append(t); if (x[5]) a.append(p(x[5], 'small')); n.className = ''; d.append(n); res.append(a, d); n.focus({ preventScroll: true }); }); o.append(b); });
    const w = el('div', 'kduo one'); w.append(say); c.replaceChildren(p(`${i + 1} of ${q.length}`, 'small'), h('What are they saying?'), w, o, res);
  };
  next(); return c;
}
const VIEW = {
  talk: ['Talk', () => TALK.map(duo)],
  sounds: ['Sounds', () => [card(h('What Tokyo sounds like'), p('Tap a word to hear it.'), ...SOUNDS.flatMap(([t, about, ws]) => { const c = el('div', 'chips words3'); c.append(...ws.map(([a, k, e]) => { const b = play(el('button', 'hear'), a, k); b.append(ja('b', '', a), ja('span', '', k), el('span', '', e)); return b; })); return [h(t, 'h3'), p(about), c]; }))]],
  train: ['Trains', () => { const ul = el('ul', 'duo kduo one'); ul.append(...TRAIN.map(([en, a, k, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: a, kana: k, en })); const x = play(el('button', 'side qc'), a, k); x.append(...full(a, k)); li.append(top, x); if (note) li.append(p(note, 'small')); return li; })); return [loop(), card(h('What the train is telling you'), p('You’ll hear these all day long.'), ul)]; }],
  places: ['Prefectures', prefs],
  eat: ['Eat', () => [shelf('What Kantō eats', 'Ten things to order, with names worth getting right.', EAT)]],
  go: ['Day trips', () => [shelf('Where Tokyo goes on its day off', 'All of these are a train ride away.', GO)]],
  quiz: ['Quiz', () => [quiz()]],
  story: ['Story', () => [card(h('Words from old Edo'), p('Some are still in daily use. Some only live on in period films and comic storytelling.'), ...EDO.map(([a, k, e, t]) => { const d = el('div', 'dicho'); d.append(L.chip(a, k), p(e), p(t, 'small')); return d; })), card(h('How Tokyo became the standard'), p('関東 means “east of the barrier.” The barriers were checkpoints on the roads out of the old capital region. For most of Japanese history this side was the countryside, and the prestige speech was Kyoto’s.'), p('In 1603 the shogun set up his government in Edo, a castle town on the bay. Within a century or so it was one of the largest cities in the world, full of people from every province who needed a way to talk to each other.'), p('In 1868 Edo was renamed 東京, “eastern capital.” Around 1900 the government wanted one language for every school, and picked the speech of educated people in Tokyo. That became 標準語, standard Japanese, and it’s what Kaiwa teaches.'), p('So the Japanese you learn here works anywhere in the country. In Tokyo, it’s also simply how people talk.')), card(h('Where to read more'), p('References and learner sites for going further.'), (() => { const u = el('ul', 'srcs'); [['Tokyo and Kantō colloquial Japanese', 'https://japancat.co/phrases/tokyo-kanto-colloquial-japanese', '16 words and endings with examples.'], ['Kantō dialects', 'https://en.wikipedia.org/wiki/Kant%C5%8D_dialects', 'how the region’s speech divides up.'], ['Japanese pitch accent', 'https://en.wikipedia.org/wiki/Japanese_pitch_accent', 'the Tokyo melody in detail.']].forEach(([t, url, a]) => { const li = el('li'), k = el('a', '', t); k.href = url; k.rel = 'noopener'; li.append(k, ' ' + a); u.append(li); }); return u; })())]]
};
const head = el('section', 'card qhead khead'), nav = el('div', 'chips'), body = el('div', 'qbody'), words = el('div'), mini = L.map({ pick: () => { L.want = '13'; U.show('map'); }, label: () => '' });
box.classList.add('region'); const name = h(''); name.append(ja('span', '', '関東'), ' Kantō, the Tokyo side'); words.append(name, p('Kaiwa speaks Tokyo’s Japanese. This part goes deeper: what friends say to each other there, how it sounds, and the names on the train map.')); const pic = el('div', 'kmini'); pic.append(mini.svg); head.append(words, pic, nav); box.append(head, body); mini.zoom(kanto.ids, false);
let view = Object.hasOwn(VIEW, store.get('kview', '')) ? store.get('kview', '') : 'talk';
nav.append(...Object.entries(VIEW).map(([k, [t]]) => { const b = btn(t, () => { view = k; store.set('kview', k); draw(); }); b.dataset.v = k; return b; }));
function draw() { ++now; L.stop(); nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); body.replaceChildren(...VIEW[view][1]()); }
draw();
})();
