/* Plática's Nahuatl tab: the Aztec words inside Mexican Spanish. [English, Nahuatl, Mexican Spanish, note]
   Nahuatl is written here without the long-vowel marks linguists add. */
(() => { 'use strict';
// No device has a Nahuatl voice, so a Mexican one reads respelled words: x is sh, ll is a long l, and the stress goes next to last.
const read = t => t.toLowerCase().replace(/[a-z]+/g, w => {
  w = w.replace(/chh/g, 'ch').replace(/uh(?![aeio])/g, 'u').replace(/x/g, 'sh').replace(/ll/g, 'l').replace(/tz/g, 'ts').replace(/z/g, 's').replace(/([aeio])h(?![aeiou])/g, '$1');
  const v = [...w.matchAll(/[aeio]/g)].map(m => m.index); if (v.length < 2) return w; const i = v.at(-2); return w.slice(0, i) + { a: 'á', e: 'é', i: 'í', o: 'ó' }[w[i]] + w.slice(i + 1); });
const WORDS = [
['Food', 'Spanish had no words for foods Spain had never seen, so it kept the ones people were already using.', [
['avocado', 'ahuacatl', 'el aguacate'], ['tomato', 'xitomatl', 'el jitomate', 'Plain tomatl was the small green one, which central Mexico still calls tomate.'], ['corn on the cob', 'elotl', 'el elote'], ['green beans', 'exotl', 'los ejotes'], ['chili pepper', 'chilli', 'el chile'], ['peanut', 'tlalcacahuatl', 'el cacahuate', 'Tlalli is earth and cacahuatl is cacao: the cacao of the ground.'], ['cactus pad', 'nopalli', 'el nopal'], ['guacamole', 'ahuacamolli', 'el guacamole', 'Avocado plus molli, sauce. The same molli gave us mole.'], ['tamale', 'tamalli', 'el tamal'], ['corn off the cob, in a cup', 'izquitl', 'los esquites'], ['chocolate', 'chocolatl', 'el chocolate', 'Definitely picked up in Mexico. Scholars still argue about how the word was built.'], ['chewing gum', 'chictli', 'el chicle']]],
['Around the kitchen', '', [
['grinding stone', 'metlatl', 'el metate'], ['stone mortar', 'molcaxitl', 'el molcajete', 'Sauce plus bowl.'], ['griddle', 'comalli', 'el comal'], ['drinking straw', 'popotl', 'el popote', 'It was a dry, hollow grass stem.'], ['street market', 'tianquiztli', 'el tianguis'], ['woven sleeping mat', 'petlatl', 'el petate']]],
['Animals', '', [
['turkey', 'huexolotl', 'el guajolote'], ['coyote', 'coyotl', 'el coyote'], ['owl', 'tecolotl', 'el tecolote'], ['vulture', 'tzopilotl', 'el zopilote'], ['opossum', 'tlacuatl', 'el tlacuache'], ['raccoon', 'mapachin', 'el mapache'], ['grasshopper', 'chapolin', 'el chapulín'], ['axolotl', 'axolotl', 'el ajolote', 'English kept the Nahuatl spelling.']]],
['People and play', '', [
['a kite', 'papalotl', 'el papalote', 'Papalotl is a butterfly. That’s the kite at the top of this tab.'], ['a buddy', 'coatl', 'el cuate', 'It meant a twin, and also a snake. In Mexico, cuates are still fraternal twins too.'], ['a kid', 'itzcuintli', 'el escuincle', 'It meant a dog. It’s what an annoyed adult says.'], ['a fuss, or gossip', 'mitotl', 'el mitote', 'It was a dance. In South Texas, a mitotero is someone who spreads gossip.'], ['to hug and pamper', 'patzoa', 'apapachar', 'From words for pressing or squeezing.'], ['to pick through and gather', 'pepena', 'pepenar'], ['grass', 'zacatl', 'el zacate']]]
];
const PLACES = [
['Read the map', 'Many Mexican place names are little descriptions. The ending often says “at” or “place of”: -co, -c, -tlan, -can.', [
['at the grasshopper hill', 'Chapoltepec', 'Chapultepec', 'Tepetl is a hill or mountain.'], ['the mountain that smokes', 'Popocatepetl', 'Popocatépetl', 'A volcano, and it still does.'], ['the white woman', 'Iztaccihuatl', 'Iztaccíhuatl', 'The snowy mountain next door, shaped like someone lying down.'], ['in the flower fields', 'Xochimilco', 'Xochimilco', 'Xochitl is a flower and milli is a planted field, a milpa.'], ['where people have coyotes', 'Coyohuacan', 'Coyoacán'], ['at the point of the guaje trees', 'Huaxyacac', 'Oaxaca'], ['place of deer', 'Mazatlan', 'Mazatlán'], ['where people have fish', 'Michhuacan', 'Michoacán', 'This is the Aztec name. The Purépecha people who live there have their own language.'], ['on the sand', 'Xalixco', 'Jalisco'], ['near the trees', 'Cuauhnahuac', 'Cuernavaca', 'To Spanish ears it sounded like cuerno de vaca, a cow’s horn. No cows were involved.']]]
];
const SOUNDS = [
['X is sh', 'So Mexico was once “meh-SHEE-ko.” The Spanish wrote it with an x, the sound later changed, and the letter stayed.', ['xochitl', 'xitomatl', 'axolotl']],
['TL is one sound', 'Put your tongue where L starts and let the air out at the sides. Mexican Spanish handles it easily: say Tlaxcala, or Atlético without splitting the t from the l.', ['tomatl', 'coyotl', 'papalotl']],
['HU is w', 'The Spanish had no w, so they wrote hu. English picked that up: chihuahua.', ['ahuacatl', 'huexolotl']],
['LL is a long L', 'Not the y sound of Spanish. Hold the l for a moment.', ['tamalli', 'comalli', 'chilli']],
['Lean on the next-to-last syllable', 'Almost every word works this way, so it’s po-po-ca-TE-petl.', ['Popocatepetl', 'Xochimilco', 'itzcuintli']]
];
// what the word first meant
const QUIZ = [['a butterfly', 'papalotl', 'papalote', 'A paper one, on a string.'], ['a twin', 'coatl', 'cuate'], ['a dog', 'itzcuintli', 'escuincle', 'Now it’s a kid who won’t stop bugging you.'], ['a dance', 'mitotl', 'mitote'], ['a hollow grass stem', 'popotl', 'popote'], ['avocado sauce', 'ahuacamolli', 'guacamole'], ['the cacao of the ground', 'tlalcacahuatl', 'cacahuate'], ['a sauce bowl', 'molcaxitl', 'molcajete'], ['at the grasshopper hill', 'Chapoltepec', 'Chapultepec'], ['the mountain that smokes', 'Popocatepetl', 'Popocatépetl'], ['the white woman', 'Iztaccihuatl', 'Iztaccíhuatl'], ['in the flower fields', 'Xochimilco', 'Xochimilco'], ['place of deer', 'Mazatlan', 'Mazatlán'], ['on the sand', 'Xalixco', 'Jalisco'], ['near the trees', 'Cuauhnahuac', 'Cuernavaca'], ['where people have fish', 'Michhuacan', 'Michoacán']];
regionTab({
  id: 'nahuatl', home: { name: 'Nahuatl', locale: 'nah', flag: 'nahuatl-scroll.svg' }, away: { name: 'Mexican Spanish', locale: 'es-MX', flag: 'flag-mexico.webp' }, voice: null, read, saveAway: true,
  art: 'nahuatl-papalote.svg', tabs: { lines: 'Places', grammar: 'How it works' },
  title: 'The Aztec words you already know', intro: 'Nahuatl was the language of the Aztecs, and some 1.7 million people in Mexico still speak it. Spanish borrowed from it for 500 years, so if you’ve ordered elote or flown a papalote, you’ve been speaking it too.',
  note: () => 'Nobody makes a Nahuatl voice yet, so a Mexican one reads it, with the spelling adjusted. It gets close, not perfect.',
  ear: 'Five things to know, and you can read any Aztec word out loud. Tap one to hear it.',
  words: WORDS, lines: PLACES, sounds: SOUNDS, quiz: QUIZ, ask: 'What did this first mean?', cheers: ['Every one! Go fly a papalote.', 'Nice. You know your tianguis.', 'It’s tricky. Read the words once more, then try again.'],
  grammar: ({ card, h, p, table, cells, word, hear, chips }) => [
    card(h('Why so many words end in ‑te'), p('Most Nahuatl nouns wore an ending, and -tl was the common one. Spanish speakers couldn’t say it, so it came out as -te. If a Mexican word for a plant, an animal or a kitchen thing ends in -te, it’s probably Nahuatl.'), table(['Nahuatl', 'Spanish'], [['ahuacatl', 'aguacate'], ['tomatl', 'tomate'], ['coyotl', 'coyote'], ['metlatl', 'metate']].map(([a, b]) => cells(hear(a), word(b, 'es-MX'))))),
    card(h('And some lost their ending'), p('Words in -li usually just dropped it.'), table(['Nahuatl', 'Spanish'], [['tamalli', 'tamal'], ['nopalli', 'nopal'], ['comalli', 'comal'], ['mexcalli', 'mezcal']].map(([a, b]) => cells(hear(a), word(b, 'es-MX'))))),
    card(h('Words snap together'), p('Nahuatl builds long words out of short ones, dropping the endings in between.'), table(['Pieces', 'Together', ''], [['ahuacatl + molli', 'ahuacamolli', 'avocado sauce'], ['popoca + tepetl', 'Popocatepetl', 'smoking mountain'], ['iztac + cihuatl', 'Iztaccihuatl', 'white woman'], ['xochitl + milli + co', 'Xochimilco', 'in the flower fields']].map(([a, b, e]) => cells(a, hear(b), e)))),
    card(h('It’s very much alive'), p('Since 2003, Mexican law has recognized Nahuatl and the country’s other Indigenous languages as national languages. It isn’t one single way of speaking: towns differ, a lot more than Texas and Mexico City do. One word you’ll meet in many of them is thank you:'), hear('Tlazohcamati'), p('Spelling varies too, so you may see tlazohkamati or tlasojkamati.')),
    card(h('It got close to Texas'), p('In 1591, families from Tlaxcala, who spoke Nahuatl, were brought north to settle beside Saltillo. More towns followed in what’s now Coahuila and Nuevo León. Words like zacate, mitote and papalote kept going across the river.'), p('English took some as well: avocado, tomato, chocolate, coyote, chili, tamale and ocelot.')),
    card(h('The little curl on the tab'), p('Aztec painters drew a scroll in front of someone’s mouth to show that they were talking. A decorated one could mean song. It seemed like the right sign for this page.'))]
});
})();
