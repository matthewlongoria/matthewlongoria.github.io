/* Papo's Lisbon tab: the Portuguese of Portugal next to Rio's. [English, Lisbon, Rio, note] */
(() => { 'use strict';
const WORDS = [
['Getting around', '', [
['the bus', 'o autocarro', 'o ônibus'], ['the train', 'o comboio', 'o trem'], ['the tram', 'o elétrico', 'o bonde', 'The little yellow ones are elétricos.'], ['the bus stop', 'a paragem', 'o ponto de ônibus'], ['the subway', 'o metro', 'o metrô', 'The stress moves: ME-tro in Lisbon, me-TRO in Rio.'], ['a ride', 'uma boleia', 'uma carona'], ['a driver’s license', 'a carta de condução', 'a carteira de motorista']]],
['Food and drink', '', [
['breakfast', 'o pequeno-almoço', 'o café da manhã'], ['an espresso', 'uma bica', 'um cafezinho', 'Bica is a Lisbon word. In Rio, uma bica is a faucet.'], ['a small draft beer', 'uma imperial', 'um chope', 'In Porto, ask for um fino.'], ['juice', 'o sumo', 'o suco'], ['ice cream', 'o gelado', 'o sorvete'], ['a sandwich', 'uma sandes', 'um sanduíche'], ['ham', 'o fiambre', 'o presunto', 'In Portugal, presunto is the dry-cured kind.'], ['a cup', 'uma chávena', 'uma xícara']]],
['Around town and at home', '', [
['the bathroom', 'a casa de banho', 'o banheiro', 'In Portugal, um banheiro was the lifeguard on the beach.'], ['a cell phone', 'o telemóvel', 'o celular'], ['the fridge', 'o frigorífico', 'a geladeira'], ['the butcher shop', 'o talho', 'o açougue'], ['the crosswalk', 'a passadeira', 'a faixa de pedestre'], ['a suit', 'o fato', 'o terno', 'In Brazil, um fato is a fact.'], ['a swimsuit', 'o fato de banho', 'o maiô']]],
['People', '', [
['a guy', 'um gajo', 'um cara', 'Casual on both sides.'], ['a girl', 'uma rapariga', 'uma moça', 'Careful: normal in Portugal, but an insult in much of Brazil. In Rio say moça or garota.'], ['a little kid', 'um miúdo', 'um menino'], ['cool', 'fixe', 'legal']]]
];
const LINES = [
['Meeting and chatting', 'Lisbon says tu to friends. Rio says você.', [
['What’s your name?', 'Como te chamas?', 'Como você se chama?'], ['Do you want a coffee?', 'Queres um café?', 'Você quer um café?'], ['That’s cool!', 'Que fixe!', 'Que legal!'], ['Really?', 'A sério?', 'Sério?'], ['OK.', 'Está bem.', 'Tá bom.'], ['Hello? (on the phone)', 'Estou?', 'Alô?', 'Literally “Am I here?”'], ['I love you.', 'Amo-te.', 'Eu te amo.']]],
['Asking and ordering', '', [
['Excuse me! (to a waiter)', 'Se faz favor!', 'Por favor!'], ['I’d like a coffee, please.', 'Queria um café, se faz favor.', 'Eu queria um café, por favor.'], ['Where’s the bathroom?', 'Onde é a casa de banho?', 'Onde fica o banheiro?'], ['What time does the train leave?', 'A que horas parte o comboio?', 'Que horas sai o trem?'], ['Could you repeat that?', 'Pode repetir, se faz favor?', 'Você pode repetir, por favor?']]],
['What are you up to?', '', [
['I’m working.', 'Estou a trabalhar.', 'Estou trabalhando.'], ['What are you doing?', 'O que estás a fazer?', 'O que você está fazendo?'], ['I’m learning Portuguese.', 'Estou a aprender português.', 'Estou aprendendo português.'], ['Call me tomorrow.', 'Liga-me amanhã.', 'Me liga amanhã.']]]
];
const SOUNDS = [
['Vowels get swallowed', 'This is the big one. Rio opens every vowel. Lisbon squeezes the ones without stress until some vanish: telefone comes out close to “tluh-FOHN.”', ['telefone', 'pequeno', 'está', 'diferente']],
['D and T stay crisp', 'No “j” or “ch” here. Dia is “DEE-uh,” and noite ends in a bare t.', ['dia', 'noite', 'tio', 'cidade']],
['S turns to sh', 'At the end of a syllable, s is “sh.” Rio does this too, while much of Brazil doesn’t.', ['dois', 'Lisboa', 'os pastéis', 'gosto']],
['Final L stays an L', 'Rio says “bra-ZEEW.” Lisbon keeps a deep, dark l at the end.', ['Brasil', 'Portugal', 'hotel', 'sol']],
['Ei opens up', 'In Lisbon, ei sounds closer to “eye” than to “ay.”', ['leite', 'primeiro', 'queijo']]
];
regionTab({
  id: 'lisboa', home: { name: 'Lisbon', locale: 'pt-PT', flag: 'flag-portugal.svg' }, away: { name: 'Rio', locale: 'pt-BR', flag: 'flag-brazil.svg' }, voice: TUTOR.also,
  title: 'Portuguese, the Lisbon way', intro: 'The rest of Papo teaches the Portuguese of Rio. This part crosses the ocean: what people say in Lisbon, how it sounds, and what the same thing is in Rio. Tap anything to hear it.',
  note: (kind, name) => kind === 'natural' ? 'Lisbon side: a natural voice from Portugal.' : kind === 'device' ? `Lisbon side: ${name}, the voice from Portugal on this device.` : 'This device has no voice from Portugal, so both sides use a Brazilian one. The words are right, but the accent is Rio’s.',
  words: WORDS, lines: LINES, sounds: SOUNDS, cheers: ['Que fixe! Go order a bica.', 'Nada mal. Not bad at all.', 'Outra vez! One more round.'],
  grammar: ({ card, h, p, table, cells, word, hear }) => [
    card(h('Tu, not você'), p('With friends, family and kids, Lisbon uses tu, with its own verb ending. Você can sound cold there, so people often leave it out and just use the verb, or say the person’s name.'), table(['', 'Lisbon', 'Rio'], [['you speak', 'tu falas', 'você fala'], ['you have', 'tu tens', 'você tem'], ['you are', 'tu és', 'você é'], ['you want', 'tu queres', 'você quer'], ['you go', 'tu vais', 'você vai']].map(([e, a, b]) => cells(e, hear(a), word(b, 'pt-BR'))))),
    card(h('Doing something right now'), p('Where Rio puts -ndo on the verb, Lisbon says estar a and leaves the verb whole.'), table(['', 'Lisbon', 'Rio'], [['I’m eating', 'estou a comer', 'estou comendo'], ['she’s sleeping', 'ela está a dormir', 'ela está dormindo'], ['we’re leaving', 'estamos a sair', 'estamos saindo']].map(([e, a, b]) => cells(e, hear(a), word(b, 'pt-BR'))))),
    card(h('Me, te and se go after the verb'), p('In a plain statement or a request, Lisbon hooks the little word on the end. Rio puts it in front.'), table(['', 'Lisbon', 'Rio'], [['give me', 'dá-me', 'me dá'], ['my name is Ana', 'chamo-me Ana', 'eu me chamo Ana'], ['I love you', 'amo-te', 'eu te amo']].map(([e, a, b]) => cells(e, hear(a), word(b, 'pt-BR')))), p('Words like não and que pull it back in front, so “don’t call me” is não me ligues.')),
    card(h('Spelling, mostly shared'), p('A 1990 agreement brought the two spellings closer. A few differences stay because people really do say the words differently.'), table(['', 'Lisbon', 'Rio'], [['fact', 'facto', 'fato'], ['economic', 'económico', 'econômico'], ['baby', 'bebé', 'bebê'], ['reception', 'receção', 'recepção']].map(([e, a, b]) => cells(e, hear(a), word(b, 'pt-BR'))))),
    card(h('Same waves, two cities'), p('The black and white waves under the Papo sign are on the Copacabana beachfront, and they came from Lisbon. The pattern is called mar largo, “wide sea,” and it was laid in Rossio square in the 1840s.'), p('Portuguese ships reached Brazil in 1500. In 1808 the royal court moved to Rio, and for a while the empire was run from there. Brazil became independent in 1822, and the two ways of speaking kept drifting.'))]
});
})();
