/* Plática's South Texas tab: border Spanish next to the Spanish of Mexico. [English, South Texas, Mexico, note] */
(() => { 'use strict';
const WORDS = [
['The truck and the road', '', [
['a car', 'un carro', 'un coche', 'Carro is normal in northern Mexico too. Coche is what you hear in Mexico City.'], ['a pickup truck', 'una troca', 'una camioneta', 'From “truck.” Northern Mexico says it too.'], ['to park', 'parquear', 'estacionar'], ['the brakes', 'las brecas', 'los frenos'], ['gas for the car', 'el gas', 'la gasolina', 'In Mexico, el gas is what the stove runs on.'], ['car insurance', 'la aseguranza', 'el seguro'], ['a ticket from the police', 'un tíquet', 'una multa']]],
['Around the house', '', [
['the carpet', 'la carpeta', 'la alfombra', 'In Mexico, una carpeta is a folder.'], ['the yard', 'la yarda', 'el jardín', 'In Mexico, una yarda is 36 inches.'], ['to mop', 'mapear', 'trapear', 'In Mexico, mapear is to make a map.'], ['the bills', 'los biles', 'los recibos'], ['a laundromat', 'una washatería', 'una lavandería', 'Texans say “washateria” in English too.'], ['groceries', 'las grocerías', 'el mandado', 'Careful: in Mexico, groserías are swear words.']]],
['Food', '', [
['lunch', 'el lonche', 'la comida', 'Also the lunch you pack and take with you.'], ['a snow cone', 'una raspa', 'un raspado'], ['a soda', 'una soda', 'un refresco'], ['a cake', 'un queque', 'un pastel']]],
['People', '', [
['a kid', 'un huerco', 'un chamaco', 'Heard across northeastern Mexico too. It can sound like scolding.'], ['a guy', 'un vato', 'un güey'], ['grandma', 'mi güela', 'mi abuela', 'And mi güelo for grandpa.'], ['a gossip', 'un mitotero', 'un chismoso']]],
['School, work and money', '', [
['the library', 'la librería', 'la biblioteca', 'In Mexico, una librería sells books.'], ['a job application', 'una aplicación', 'una solicitud', 'In Mexico, una aplicación is an app.'], ['to type', 'taipear', 'teclear'], ['to print', 'printear', 'imprimir'], ['to text', 'textear', 'mandar un mensaje'], ['to drop a class', 'dropear una clase', 'dar de baja una materia'], ['a quarter', 'una cora', 'una moneda de veinticinco centavos', 'Say “quarter” fast and you get cora.']]]
];
const LINES = [
['Coming and going', 'Wachar comes from “watch.” People spell it wachar, watchar or guachar, and nobody has settled it.', [
['See you later!', '¡Nos wachamos!', '¡Nos vemos!'], ['Catch you later.', 'Ay te wacho.', 'Ahí te veo.'], ['Watch out!', '¡Wáchale!', '¡Aguas!'], ['Give me a ride.', 'Dame un raite.', 'Dame un aventón.', 'From “ride.”'], ['Park the truck over there.', 'Parquea la troca allá.', 'Estaciona la camioneta allá.']]],
['Everyday', '', [
['I’ll call you back.', 'Te llamo pa’ tras.', 'Te devuelvo la llamada.'], ['Give it back to me.', 'Dámelo pa’ tras.', 'Devuélvemelo.'], ['I’m going to go eat lunch.', 'Voy a lonchear.', 'Voy a comer.'], ['The A/C doesn’t work.', 'El aire no trabaja.', 'El aire no funciona.', 'In Mexico, trabajar is what people do.'], ['I left the keys in the truck.', 'Dejé las keys en la troca.', 'Dejé las llaves en la camioneta.'], ['I realized it was late.', 'Realicé que era tarde.', 'Me di cuenta de que era tarde.'], ['How did you like it?', '¿Cómo te gustó?', '¿Qué te pareció?'], ['We had a good time.', 'Tuvimos un buen tiempo.', 'La pasamos muy bien.']]]
];
const SOUNDS = [
['Small words shrink', 'Para becomes pa’, and pues becomes pos. You’ll hear this all over Mexico too.', ['pa’ acá', 'pa’ la casa', 'pos sí', 'pos quién sabe']],
['The double L fades', 'Between vowels, ll can almost disappear: tortilla comes out close to “tortía,” and silla close to “sía.”', ['tortilla', 'amarillo', 'silla', 'gallina']],
['The D fades', 'Between vowels, d goes soft or drops: cansado comes out close to “cansao.”', ['cansado', 'pescado', 'todo', 'a un lado']],
['English words get a Spanish coat', 'A borrowed word picks up Spanish vowels, an ending and a gender. Say the English word with a Spanish mouth and you can often guess it.', ['troca', 'lonche', 'brecas', 'cora', 'raite']]
];
regionTab({
  id: 'texas', home: { name: 'South Texas', locale: 'es-US', flag: 'flag-texas.svg' }, away: { name: 'Mexico', locale: 'es-MX', flag: 'flag-mexico.webp' }, voice: null,
  title: 'Spanish, the South Texas way', intro: 'From San Antonio down to the Valley, Spanish and English have shared the same kitchen tables for generations. Here’s what people say, next to what you’d hear in Mexico. Tap anything to hear it.',
  words: WORDS, lines: LINES, sounds: SOUNDS, cheers: ['¡Órale! You could order raspas in Laredo.', 'Ay la llevas. You’re getting there.', '¡Ándale, otra vez! One more round.'],
  grammar: ({ card, h, p, table, cells, word, hear, chips }) => [
    card(h('How an English verb turns Spanish'), p('Take the English verb, add -ear or -ar, and it works like any Spanish verb. Here’s wachar all the way through:'), table(['Who', 'Say', ''], [['yo', 'wacho', 'I watch'], ['tú', 'wachas', 'you watch'], ['él, ella', 'wacha', 'he or she watches'], ['nosotros', 'wachamos', 'we watch'], ['ellos', 'wachan', 'they watch']].map(([a, b, e]) => cells(a, hear(b), e))), p('Then make your own: park gives parquear, text gives textear, print gives printear, type gives taipear.')),
    card(h('Pa’ tras means back'), p('In standard Spanish, para atrás is a direction, like leaning back. In South Texas it does every job that “back” does in English.'), table(['English', 'South Texas'], [['call back', 'llamar pa’ tras'], ['give back', 'dar pa’ tras'], ['come back', 'venir pa’ tras'], ['pay back', 'pagar pa’ tras']].map(([a, b]) => cells(a, hear(b))))),
    card(h('Switching mid-sentence'), p('Linguists call it code-switching. It isn’t running out of words. People switch where both grammars line up, usually between whole phrases, and they do it with other people who’ll follow.'), chips(['Fuimos al mall, pero it was closed.', 'Ya me voy, I’ll text you.', 'Es que I was tired, ¿me entiendes?'])),
    card(h('Old words that stayed'), p('Some of what gets corrected in school is older Spanish that came north with the first families. You’ll hear these mostly from older people and out in the country.'), table(['South Texas', 'Standard', ''], [['haiga', 'haya', 'there may be'], ['asina', 'así', 'like this'], ['muncho', 'mucho', 'a lot'], ['naiden', 'nadie', 'nobody'], ['truje', 'traje', 'I brought']].map(([a, b, e]) => cells(hear(a), word(b, 'es-MX'), e)))),
    card(h('It goes the other way too'), p('South Texas English borrows right back. “Get down from the car” is bajarse del carro, and mija needs no translation.')),
    card(h('How it got here'), p('Spanish-speaking families settled along the lower Rio Grande in the mid-1700s, and Laredo dates from 1755. In 1848 the river became the border. Many families never moved. The line did.'), p('In the picture up top, the Alamo began as a Spanish mission, San Antonio de Valero, founded in 1718. The Lone Star flag dates from 1839, when Texas was its own republic.'))]
});
})();
