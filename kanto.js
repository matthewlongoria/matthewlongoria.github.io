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
['Or rather…', 'ていうか…', 'ていうか…', 'というより…', 'という より…', 'Changes the subject, or takes back half of what you just said.']]]
];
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
const VIEW = {
  talk: ['Talk', () => TALK.map(duo)],
  sounds: ['Sounds', () => [card(h('What Tokyo sounds like'), p('Tap a word to hear it.'), ...SOUNDS.flatMap(([t, about, ws]) => { const c = el('div', 'chips words3'); c.append(...ws.map(([a, k, e]) => { const b = play(el('button', 'hear'), a, k); b.append(ja('b', '', a), ja('span', '', k), el('span', '', e)); return b; })); return [h(t, 'h3'), p(about), c]; }))]],
  train: ['Trains', () => { const ul = el('ul', 'duo kduo one'); ul.append(...TRAIN.map(([en, a, k, note]) => { const li = el('li'), top = el('div', 'dtop'); top.append(p(en), U.saveBtn({ jp: a, kana: k, en })); const x = play(el('button', 'side qc'), a, k); x.append(...full(a, k)); li.append(top, x); if (note) li.append(p(note, 'small')); return li; })); return [loop(), card(h('What the train is telling you'), p('You’ll hear these all day long.'), ul)]; }],
  places: ['Prefectures', prefs],
  story: ['Story', () => [card(h('How Tokyo became the standard'), p('関東 means “east of the barrier.” The barriers were checkpoints on the roads out of the old capital region. For most of Japanese history this side was the countryside, and the prestige speech was Kyoto’s.'), p('In 1603 the shogun set up his government in Edo, a castle town on the bay. Within a century or so it was one of the largest cities in the world, full of people from every province who needed a way to talk to each other.'), p('In 1868 Edo was renamed 東京, “eastern capital.” Around 1900 the government wanted one language for every school, and picked the speech of educated people in Tokyo. That became 標準語, standard Japanese, and it’s what Kaiwa teaches.'), p('So the Japanese you learn here works anywhere in the country. In Tokyo, it’s also simply how people talk.'))]]
};
const head = el('section', 'card qhead khead'), nav = el('div', 'chips'), body = el('div', 'qbody'), words = el('div'), mini = L.map({ pick: () => { L.want = '13'; U.show('map'); }, label: () => '' });
box.classList.add('region'); const name = h(''); name.append(ja('span', '', '関東'), ' Kantō, the Tokyo side'); words.append(name, p('Kaiwa speaks Tokyo’s Japanese. This part goes deeper: what friends say to each other there, how it sounds, and the names on the train map.')); const pic = el('div', 'kmini'); pic.append(mini.svg); head.append(words, pic, nav); box.append(head, body); mini.zoom(kanto.ids, false);
let view = Object.hasOwn(VIEW, store.get('kview', '')) ? store.get('kview', '') : 'talk';
nav.append(...Object.entries(VIEW).map(([k, [t]]) => { const b = btn(t, () => { view = k; store.set('kview', k); draw(); }); b.dataset.v = k; return b; }));
function draw() { ++now; L.stop(); nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === view)); body.replaceChildren(...VIEW[view][1]()); }
draw();
})();
