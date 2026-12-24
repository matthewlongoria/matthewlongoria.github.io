/* Cities and landmarks for Kaiwa's map: name | kana | longitude | latitude | prefecture | 1 if it shows on the map of all Japan | side its label sits on | what to know */
window.JCITIES ||= `札幌|さっぽろ|141.354|43.062|01|1|r|Hokkaidō’s big city: miso ramen, beer, and a snow festival every February.
函館|はこだて|140.729|41.769|01||b|A harbor city on a narrow neck of land. The night view from its mountain is one of Japan’s famous three.
旭川|あさひかわ|142.365|43.771|01||t|Penguins go for walks at its zoo in winter.
釧路|くしろ|144.382|42.985|01||b|Marshland, and red-crowned cranes.
青森|あおもり|140.747|40.822|02|1|r|Ferries, apples, and the Nebuta festival’s giant glowing floats.
弘前|ひろさき|140.464|40.603|02||l|A castle moat that fills up with cherry petals.
盛岡|もりおか|141.153|39.702|03||r|Three noodle dishes, one of them served in a hundred tiny bowls.
秋田|あきた|140.103|39.720|05||l|Rice, sake, and dancers who balance towers of lanterns.
仙台|せんだい|140.872|38.268|04|1|r|The biggest city in the northeast. Order the grilled beef tongue.
会津若松|あいづわかまつ|139.930|37.495|07||r|A samurai town with a red-roofed castle.
新潟|にいがた|139.036|37.916|15|1|l|Japan’s rice bowl. The ferry to Sado Island leaves from here.
日光|にっこう|139.605|36.750|09||t|Carved shrines, waterfalls, and three wise monkeys.
水戸|みと|140.471|36.366|08||r|Nattō, and one of Japan’s three great gardens.
川越|かわごえ|139.486|35.925|11||l|Little Edo: black warehouses and sweet potatoes in everything.
成田|なりた|140.318|35.776|12||r|More than an airport. There’s a thousand-year-old temple and a street of grilled eel.
東京|とうきょう|139.767|35.681|13|1|r|You are here, most of the time.
横浜|よこはま|139.638|35.444|14||l|Chinatown, a harbor, and the end of the line for a lot of Tokyo dates.
鎌倉|かまくら|139.547|35.319|14||b|The Great Buddha, and trails between temples.
富士山|ふじさん|138.727|35.361|19||l|3,776 meters. You can climb it from July to early September. It’s Fujisan, never “Fujiyama.”
長野|ながの|138.181|36.651|20||t|A great temple with a pitch-dark tunnel under it.
松本|まつもと|137.972|36.238|20||r|A black castle with the Alps behind it.
高山|たかやま|137.252|36.146|21||l|Old wooden streets and a morning market in the mountains.
金沢|かなざわ|136.656|36.561|17|1|t|Gold leaf, samurai lanes, and one of the three great gardens.
名古屋|なごや|136.906|35.181|23|1|r|Red-miso pork cutlets, a castle, and very large breakfasts.
静岡|しずおか|138.383|34.976|22||b|Green tea fields facing Mount Fuji.
浜松|はままつ|137.726|34.711|22||b|Pianos, motorcycles and eel.
伊勢|いせ|136.709|34.488|24||r|Japan’s most sacred shrine, taken down and rebuilt every 20 years.
大津|おおつ|135.868|35.004|25||r|On the shore of Lake Biwa, ten minutes from Kyoto.
京都|きょうと|135.768|35.012|26|1|t|Two thousand temples and shrines, and the word for “thank you” is おおきに.
大阪|おおさか|135.502|34.694|27|1|b|Eat, laugh, repeat.
神戸|こうべ|135.195|34.690|28||l|A port that mixes mountains, beef and jazz.
姫路|ひめじ|134.691|34.816|28||t|The white castle.
奈良|なら|135.805|34.685|29||r|The capital before Kyoto. The deer never left.
和歌山|わかやま|135.171|34.226|30||l|Ramen, plums, and the start of the pilgrim trails.
鳥取|とっとり|134.238|35.501|31||t|Sand dunes by the sea, with camels.
松江|まつえ|133.050|35.468|32||t|A lake famous for sunsets, and an original wooden castle.
倉敷|くらしき|133.772|34.585|33||b|White storehouses along a willow-lined canal.
岡山|おかやま|133.935|34.662|33||t|Peaches, and yet another of the three great gardens.
尾道|おのみち|133.205|34.409|34||b|Steep lanes, many cats, and the start of a bike route across the islands.
広島|ひろしま|132.455|34.385|34|1|t|The Peace Park, streetcars, and okonomiyaki stacked with noodles.
下関|しものせき|130.941|33.957|35||r|Pufferfish capital. You can walk to Kyūshū through a tunnel.
徳島|とくしま|134.555|34.066|36||l|“You’re a fool whether you dance or watch, so dance!” says its festival song.
高松|たかまつ|134.047|34.343|37||t|Udon for breakfast, and ferries to the art islands.
松山|まつやま|132.766|33.839|38||l|A bathhouse from 1894 that looks like it belongs in a cartoon.
高知|こうち|133.531|33.559|39|1|b|Seared bonito and a market that turns into a party.
福岡|ふくおか|130.402|33.590|40|1|t|Food stalls by the river. The station and airport still use the old name, Hakata, for one side of town.
別府|べっぷ|131.491|33.285|44||r|Steam rises from the streets. It has more hot springs than anywhere in Japan.
長崎|ながさき|129.877|32.750|42||l|Hills, churches, and food from everywhere its ships came from.
熊本|くまもと|130.708|32.803|43||r|A mighty castle, still being repaired after the 2016 earthquakes.
宮崎|みやざき|131.421|31.911|45||l|Palm trees and surfers.
鹿児島|かごしま|130.557|31.597|46|1|r|A city that sweeps up volcanic ash like others sweep up leaves.
那覇|なは|127.681|26.212|47||r|The old Ryukyu capital. Listen for はいさい, the island hello.`.split('\n').map(l => { const [jp, kana, lon, lat, pref, big, at, note] = l.split('|'), K = Math.cos(37 * Math.PI / 180) * 600; return { jp, kana, pref, big: big === '1', at, note, peak: jp === '富士山', x: pref === '47' ? (lon - 122.6) * K * 1.05 + 330 : (lon - 129) * K, y: pref === '47' ? (27.2 - lat) * 630 + 900 : (45.75 - lat) * 600 }; }); // the same flat projection as japan-map.js
