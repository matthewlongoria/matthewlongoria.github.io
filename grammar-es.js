/* Plática's grammar lessons and verbs. grammar-kit.js draws them.
   # id|title|sign   P text   T table head   - table row (= marks a cell to tap)   E sentence|meaning|word for word
   W why it's like this   X watch out   Q question|options;…|right one|because   U a scene to try it in */
window.GRAMMAR = { sign: 'La gramática', title: 'How Spanish works', intro: 'Mexican Spanish, one idea at a time. The big one: **the verb ending tells you who, so you can usually drop the “I,” “you” and “she.”** Tap any Spanish to hear it.', text: `
# sound|Say it the way it’s spelled|a e i o u
P Spanish has five vowel sounds, and each one always sounds the same. Keep them short and don’t let them slide the way English vowels do.
T Letter|Sounds like|Try it
- **a**|f**a**ther|=la casa
- **e**|b**e**t, held steady|=el bebé
- **i**|mach**i**ne|=el vino
- **o**|m**o**re, but cut short|=el oso
- **u**|r**u**de|=la uva
P **Where the stress goes:** if a word ends in a vowel, n or s, lean on the second-to-last part. Otherwise lean on the last. An accent mark means “ignore the rule and lean here.”
T Word|Why
- =la comida|ends in a vowel: co-**MI**-da
- =el doctor|ends in r: doc-**TOR**
- =el café|the accent wins: ca-**FÉ**
- =el teléfono|the accent wins: te-**LÉ**-fo-no
X The **h** is always silent, **ll** and **y** sound the same in Mexico, and **v** and **b** are one sound.
Q Which part of {hermano} gets the stress?|her;ma;no|1|It ends in a vowel, so it’s the second-to-last: her-MA-no.
Q Why does {pájaro} have an accent?|It’s a question;The stress breaks the rule;It’s plural|1|Without the mark you’d say pa-JA-ro.
U Practice reading street signs and shop names out loud together, one at a time.
# gender|Every noun is el or la|el, la
P Every noun belongs to one of two groups. It isn’t about men and women. It’s just the word’s group, and other words have to match it.
T |One|More than one
- **el** group|=el libro|=los libros
- **la** group|=la mesa|=las mesas
P Most words ending in -o are **el** and most ending in -a are **la**. Words ending in -ción, -sión, -dad and -tad are always **la**.
E Quiero un café y una torta.|I want a coffee and a torta.
P “A” matches too: {un} for the el group, {una} for the la group. For “some,” use {unos} and {unas}.
W Latin had three groups. Its “neither” words mostly joined the **el** group when it became Spanish.
X Learn the odd ones with their article: {el día}, {el mapa}, {el problema}, {la mano}.
Q The word for city is {ciudad}. It’s…|el ciudad;la ciudad|1|-dad words are always la.
Q {problema} goes with…|el;la|0|It came from Greek with -ma, so it’s el.
U Name things you can see in a market and ask the learner to name more, always with el or la.
# match|Describing words match, and go after|rojo, roja
P The describing word usually comes after the noun, and its ending matches.
T |One|More than one
- **el** group|=el carro rojo|=los carros rojos
- **la** group|=la casa roja|=las casas rojas
P If it ends in -e or a consonant, it only changes for more than one: {una casa grande}, {dos casas grandes}.
E Tengo una hermana muy lista.|I have a very smart sister.
P A few words come first, and some get shorter there: {buen}, {mal}, {gran}, {primer}.
E Es un buen amigo.|He’s a good friend.
X {un gran hombre} is a great man. {un hombre grande} is a big one. The spot changes the meaning.
Q Two white shirts:|dos camisas blancos;dos camisas blancas;dos blancas camisas|1|Camisas is feminine and plural, so blancas, after the noun.
U Describe your family and your house, then ask the learner to describe theirs.
# present|Verb endings say who|hablo, hablas
P Take off -ar, -er or -ir and add an ending. The ending already says who, so {yo} and {tú} are only for emphasis.
T Who|habl**ar**|com**er**|viv**ir**
- yo, I|=hablo|=como|=vivo
- tú, you|=hablas|=comes|=vives
- él, ella, usted|=habla|=come|=vive
- nosotros, we|=hablamos|=comemos|=vivimos
- ustedes, ellos|=hablan|=comen|=viven
E Vivo en Laredo y trabajo en una escuela.|I live in Laredo and work at a school.
P This one form covers “I live,” “I do live” and often “I’m living.”
W Spain has one more ending, for {vosotros}. Mexico says {ustedes} to any group, friends included.
Q {Comemos} means…|I eat;We eat;They eat|1|-mos is always we.
Q You ask a friend, “Do you speak English?”|¿Habla inglés?;¿Hablas inglés?;¿Hablo inglés?|1|-as is for tú.
U Ask about the learner’s normal day: when they get up, where they work, what they eat.
# shift|Verbs that change in the middle|puedo, quiero
P In some common verbs the vowel stretches when it’s stressed. It never happens with {nosotros}, because there the stress moves to the ending.
T Who|querer, e → ie|poder, o → ue|pedir, e → i
- yo|=quiero|=puedo|=pido
- tú|=quieres|=puedes|=pides
- él, ella, usted|=quiere|=puede|=pide
- nosotros|=queremos|=podemos|=pedimos
- ustedes, ellos|=quieren|=pueden|=piden
P Others like them: {pensar}, {entender}, {empezar}; {dormir}, {volver}, {costar}; {servir}, {repetir}.
E ¿Cuánto cuesta?|How much does it cost?
E No entiendo, ¿me lo repites?|I don’t understand. Can you repeat it for me?
Q “We want tacos.”|Quieremos tacos.;Queremos tacos.;Queramos tacos.|1|Nosotros never changes in the middle.
Q “I sleep” from {dormir}:|dormo;duermo;dormeo|1|o → ue when it’s stressed.
U Order food for the table. Ask what each person wants and what they can and can’t eat.
# no|Saying no, and asking|no, ¿?
P Put {no} right in front of the verb. That’s all.
E No tengo hambre.|I’m not hungry.
P Two negatives don’t cancel out. They back each other up.
E No quiero nada.|I don’t want anything.|I don’t want nothing
E No viene nadie.|Nobody’s coming.|Not comes nobody
P To ask yes or no, just raise your voice. Nothing moves and there’s no “do.”
E ¿Tienes tiempo?|Do you have time?
T Ask|Means
- =¿Qué?|what
- =¿Quién?|who
- =¿Dónde?|where
- =¿Cuándo?|when
- =¿Por qué?|why
- =¿Cómo?|how
- =¿Cuánto?|how much
X {¿Por qué?}, two words, asks. {Porque}, one word, answers.
Q “I never eat meat.”|No como nunca carne.;Nunca como carne.;Both work|2|Nunca can go in front by itself, or after with no.
U Play twenty questions about an animal. The learner asks, you answer yes or no in full sentences.
# people|Tú, usted and ustedes|tú, usted
P {Tú} is for friends, family, kids and people your age. {Usted} is for older people, officials and anybody you want to show respect. Its verb is the same as he and she.
E ¿Cómo estás?|How are you? (friend)
E ¿Cómo está usted?|How are you? (respect)
P In Mexico and South Texas a lot of families say {usted} to grandparents, and some to parents. If you’re not sure, start with usted. They’ll tell you, {háblame de tú}.
P A server will usually say usted to you. You can say it right back.
W It grew out of {vuestra merced}, “your mercy.” You’re talking about their mercy, so the verb is “he” or “she.”
Q You ask an older stranger where the station is.|¿Sabes dónde está?;¿Sabe dónde está?;¿Saben dónde está?|1|Usted takes the same verb as he and she.
U You are the learner’s friend’s grandmother meeting them for the first time. Ask polite questions.
# object|Me, te, lo, la, le|lo, la, le
P Little words stand in for the person or thing, and they go in front of the verb.
T Who gets it|The one it happens to|The one it’s given to
- me|=me|=me
- you, tú|=te|=te
- him, it (el)|=lo|=le
- her, it (la)|=la|=le
- us|=nos|=nos
- them|=los / las|=les
E ¿La salsa? La hice yo.|The salsa? I made it.
E Le dije la verdad.|I told him the truth.
P With a verb in its plain form you can also hook them on the end: {Lo quiero ver} or {Quiero verlo}.
X When {le} meets {lo}, le turns into {se}: {Se lo di}, I gave it to him.
Q “I don’t know her.”|No la conozco.;No conozco la.;No le conozco.|0|It happens to her, so la, in front of the verb.
Q “I gave it to them.”|Les lo di.;Se lo di.;Lo di les.|1|Le or les before lo becomes se.
U Pack for a trip together. Ask where each thing is and who has it.
# like|Me gusta: it pleases me|me gusta
P Spanish flips it. The thing does the pleasing, and you’re the one it happens to.
T To me, to you…|One thing|More than one
- me|=me gusta el café|=me gustan los tacos
- te|=te gusta|=te gustan
- le|=le gusta|=le gustan
- nos|=nos gusta|=nos gustan
- les|=les gusta|=les gustan
E A mi papá le gusta el béisbol.|My dad likes baseball.|To my dad, to him pleases the baseball
P The same pattern runs {me duele}, it hurts me, {me falta}, I’m missing, {me encanta}, I love it, and {me cae bien}, I like that person.
X {Me gustas} means “I’m attracted to you.” For a friend say {me caes bien}.
Q “I like your boots.”|Me gusta tus botas.;Me gustan tus botas.;Yo gusto tus botas.|1|Boots are plural, and they do the pleasing.
U Talk about food, music and sports you each like and can’t stand.
# self|Verbs you do to yourself|me levanto
P When you do it to yourself, the verb carries a little mirror: me, te, se, nos, se.
T Who|levantarse, to get up
- yo|=me levanto
- tú|=te levantas
- él, ella, usted|=se levanta
- nosotros|=nos levantamos
- ustedes, ellos|=se levantan
E Me baño en la noche.|I shower at night.
P The mirror can also shift the meaning: {ir} is to go, {irse} is to leave. {Dormir} is to sleep, {dormirse} is to fall asleep.
E Ya me voy.|I’m leaving now.
P Signs use {se} for “people in general”: {Se habla español}, {Se vende}, {Se renta}.
Q “She falls asleep early.”|Duerme temprano.;Se duerme temprano.;Te duermes temprano.|1|The se makes it “fall asleep.”
U Compare morning routines, from waking up to leaving the house.
# past|Two pasts: done, and how it was|comí, comía
P The first one is a finished event. The second is the background: what was going on, what used to happen, how things were.
T Who|Done: habl**ar**|com**er**|Background: habl**ar**|com**er**
- yo|=hablé|=comí|=hablaba|=comía
- tú|=hablaste|=comiste|=hablabas|=comías
- él, ella, usted|=habló|=comió|=hablaba|=comía
- nosotros|=hablamos|=comimos|=hablábamos|=comíamos
- ustedes, ellos|=hablaron|=comieron|=hablaban|=comían
E Ayer comí con mi tía.|Yesterday I ate with my aunt.
E De niño comía con mi tía los domingos.|As a kid I used to eat with my aunt on Sundays.
E Dormía cuando sonó el teléfono.|I was sleeping when the phone rang.
P The most common verbs have their own “done” forms: {fui}, {tuve}, {hice}, {dije}, {vine}, {pude}, {puse}, {quise}, {estuve}.
W Think of a movie. The background past is the set. The done past is what the actors do on it.
Q “When I was little, I lived in Alice.”|Cuando fui chico, viví en Alice.;Cuando era chico, vivía en Alice.|1|That’s how things were, so it’s background, twice.
Q “Last night I saw a snake.”|Anoche vi una culebra.;Anoche veía una culebra.|0|One finished event.
U Tell a story about something that happened to you as a kid, then ask for the learner’s.
# future|What’s coming|voy a, iré
P In conversation, use {voy a} and the plain verb. It works for almost anything ahead of you.
E Voy a llamarte mañana.|I’m going to call you tomorrow.
E ¿Qué vas a hacer el sábado?|What are you doing on Saturday?
P There’s also a one-word future. In Mexico people use it more for guesses than for plans.
E ¿Dónde estará mi celular?|Where could my phone be?
P For “would,” the ending is -ía: {me gustaría}, I’d like, {podría}, could you.
E ¿Podría ayudarme?|Could you help me?
Q “I wonder what time it is.”|¿Qué hora es?;¿Qué hora será?;¿Qué hora va?|1|The one-word future is for wondering.
U Plan a weekend trip to the coast together: when, how, with who, and what you’ll eat.
# command|Telling someone what to do|ven, no vengas
P For a friend, use the he or she form. A few common ones are cut short.
T Verb|Do it|Don’t
- hablar|=habla|=no hables
- comer|=come|=no comas
- decir|=di|=no digas
- hacer|=haz|=no hagas
- ir|=ve|=no vayas
- poner|=pon|=no pongas
- salir|=sal|=no salgas
- venir|=ven|=no vengas
P For usted, use the “don’t” form without the s: {venga}, {pase}, {siéntese}, {dígame}.
E Pásele, siéntese.|Come on in, have a seat.
P Little words hook onto the end for “do” and go in front for “don’t”: {dímelo}, {no me lo digas}.
X {¿Mande?} is how many Mexicans answer when they’re called or didn’t hear. It’s polite, and it’s from {mandar}, to command.
Q You tell a friend, “Don’t go!”|¡No ve!;¡No vayas!;¡No vas!|1|“Don’t” has its own form.
U Teach the learner to make guacamole, step by step, and let them tell you what to do next.
# wish|When you want someone else to|quiero que vengas
P If you want something yourself, use the plain verb. If you want **somebody else** to do it, add {que} and flip the ending: -ar verbs take e, and -er and -ir verbs take a.
E Quiero ir.|I want to go.
E Quiero que vayas.|I want you to go.
T Who|hablar|comer|venir
- yo|=hable|=coma|=venga
- tú|=hables|=comas|=vengas
- él, ella, usted|=hable|=coma|=venga
- nosotros|=hablemos|=comamos|=vengamos
- ustedes, ellos|=hablen|=coman|=vengan
P You already use it: {que te vaya bien}, {que descanses}, {ojalá que sí}. It also follows doubt ({no creo que}), feelings ({me alegra que}) and {cuando} about the future.
E Cuando llegues, me avisas.|Let me know when you get there.
W It’s called the subjunctive. It marks things that aren’t facts yet: wishes, doubts and reactions.
Q “I hope it rains.”|Espero que llueve.;Espero que llueva.;Espero llover.|1|It’s a wish, not a fact.
Q “I think he’s coming.”|Creo que viene.;Creo que venga.|0|Creo que states what you believe, so it takes the normal form.
U Give each other wishes and advice for a friend who is moving away.
`, tenses: [['Now', 'the present'], ['Done', 'finished, one time'], ['Background', 'was doing, used to'], ['Will', 'later, or a guess'], ['Wish', 'after que, for wishes and doubts']], who: ['yo', 'tú', 'él, ella, usted', 'nosotros', 'ustedes, ellos'], verbs: `
hablar|to speak
trabajar|to work
comprar|to buy
llegar|to arrive||llegué - - - -|||llegue llegues llegue lleguemos lleguen
buscar|to look for||busqué - - - -|||busque busques busque busquemos busquen
comer|to eat
beber|to drink
vivir|to live
abrir|to open
escribir|to write
ser|to be (what it is)|soy eres es somos son|fui fuiste fue fuimos fueron|era eras era éramos eran||sea seas sea seamos sean
estar|to be (where, how)|estoy estás está estamos están|estuve estuviste estuvo estuvimos estuvieron|||esté estés esté estemos estén
tener|to have|tengo tienes tiene tenemos tienen|tuve tuviste tuvo tuvimos tuvieron||tendr|tenga tengas tenga tengamos tengan
ir|to go|voy vas va vamos van|fui fuiste fue fuimos fueron|iba ibas iba íbamos iban||vaya vayas vaya vayamos vayan
hacer|to do, to make|hago haces hace hacemos hacen|hice hiciste hizo hicimos hicieron||har|haga hagas haga hagamos hagan
decir|to say|digo dices dice decimos dicen|dije dijiste dijo dijimos dijeron||dir|diga digas diga digamos digan
poder|to be able to|puedo puedes puede podemos pueden|pude pudiste pudo pudimos pudieron||podr|pueda puedas pueda podamos puedan
querer|to want|quiero quieres quiere queremos quieren|quise quisiste quiso quisimos quisieron||querr|quiera quieras quiera queramos quieran
venir|to come|vengo vienes viene venimos vienen|vine viniste vino vinimos vinieron||vendr|venga vengas venga vengamos vengan
poner|to put|pongo pones pone ponemos ponen|puse pusiste puso pusimos pusieron||pondr|ponga pongas ponga pongamos pongan
salir|to go out|salgo sales sale salimos salen|||saldr|salga salgas salga salgamos salgan
saber|to know (a fact)|sé sabes sabe sabemos saben|supe supiste supo supimos supieron||sabr|sepa sepas sepa sepamos sepan
dar|to give|doy das da damos dan|di diste dio dimos dieron|||dé des dé demos den
ver|to see|veo ves ve vemos ven|vi viste vio vimos vieron|veía veías veía veíamos veían||vea veas vea veamos vean
traer|to bring|traigo traes trae traemos traen|traje trajiste trajo trajimos trajeron|||traiga traigas traiga traigamos traigan
dormir|to sleep|duermo duermes duerme dormimos duermen|dormí dormiste durmió dormimos durmieron|||duerma duermas duerma durmamos duerman
pedir|to ask for|pido pides pide pedimos piden|pedí pediste pidió pedimos pidieron|||pida pidas pida pidamos pidan
pensar|to think|pienso piensas piensa pensamos piensan||||piense pienses piense pensemos piensen
volver|to return|vuelvo vuelves vuelve volvemos vuelven||||vuelva vuelvas vuelva volvamos vuelvan
conocer|to know (a person, a place)|conozco conoces conoce conocemos conocen||||conozca conozcas conozca conozcamos conozcan
`, end: { ar: ['o as a amos an', 'é aste ó amos aron', 'aba abas aba ábamos aban', '', 'e es e emos en'], er: ['o es e emos en', 'í iste ió imos ieron', 'ía ías ía íamos ían', '', 'a as a amos an'], ir: ['o es e imos en', 'í iste ió imos ieron', 'ía ías ía íamos ían', '', 'a as a amos an'], fut: 'é ás á emos án' } };
