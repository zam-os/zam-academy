// Seventh stop, London: the British Isles, three sights by the Thames, North
// America, a short report to listen to, and Mia's postcard.
import { CAPITALS, capitalsMap, EAST_SPOTS, eastCoast, islands, LINES, lionStory, londonCard, northAmerica, onAir, REGIONS, SIGHTS, thames } from "../scenes/london";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const uk: StudioLesson = {
	id: "e5-uk",
	topic: "Das Vereinigte Königreich und Irland",
	picture: islands,
	explore: {
		kind: "choose",
		options: [
			{ text: "Great Britain", say: "Eine Insel mit drei Ländern: *England, Scotland, Wales*." },
			{ text: "the United Kingdom", say: "Ein Staat: *England, Scotland, Wales* und *Northern Ireland*." },
			{ text: "Ireland, the island", say: "Die Insel im Westen. Darauf liegen zwei Staaten!" },
			{ text: "the Republic of Ireland", say: "Ein eigener Staat. *Northern Ireland* gehört nicht dazu." },
		],
	},
	finalLook: "2",
	hook: "Vier Namen, zwei Inseln. Tipp sie an: Was leuchtet auf der Karte?",
	found: "*Great Britain* ist eine Insel. Das *United Kingdom* ist ein Staat, und *Northern Ireland* gehört dazu.",
	pieces: [
		{
			kind: "text",
			title: "Insel oder Staat?",
			look: "1",
			text: "*Great Britain* ist die große Insel. Das *United Kingdom*, kurz *UK*, ist der Staat. Der Unterschied heißt *Northern Ireland*.",
		},
		{
			kind: "text",
			title: "Fünf Hauptstädte",
			look: "cities",
			text: "*London* ist die Hauptstadt von England und vom ganzen *UK*.",
			chips: [[c("place", "Edinburgh", "Scotland"), c("place", "Cardiff", "Wales")], [c("place", "Belfast", "Northern Ireland"), c("owner", "Dublin", "Republic of Ireland")]],
		},
		{
			kind: "text",
			title: "So sagst du es",
			look: "4",
			text: "Hauptstadt heißt *capital*.",
			chips: [[c("subject", "Dublin"), c("verb", "is"), c("object", "the capital"), c("place", "of the Republic of Ireland.")]],
		},
	],
	rounds: [
		spot(
			"Auf der Karte",
			"Lies den Satz und tipp auf die passende Stadt.",
			"map",
			[
				["london", ...CAPITALS.london, "~Punkt im Südosten Englands", 27],
				["edinburgh", ...CAPITALS.edinburgh, "~Punkt in Schottland", 27],
				["cardiff", ...CAPITALS.cardiff, "~Punkt in Wales", 27],
				["belfast", ...CAPITALS.belfast, "~Punkt in Nordirland", 27],
				["dublin", ...CAPITALS.dublin, "~Punkt in der Republik Irland", 27],
			],
			[
				["Edinburgh is the capital of Scotland.", "edinburgh", "*Scotland* liegt ganz im Norden der großen Insel."],
				["London is in the south of England.", "london", "*South* heißt Süden."],
				["Belfast is in Northern Ireland.", "belfast", "Such den Norden der kleineren Insel."],
				["Dublin is the capital of the Republic of Ireland.", "dublin", "Die Stadt liegt an der Ostküste der Insel *Ireland*."],
				["Cardiff is the capital of Wales.", "cardiff", "*Wales* liegt im Westen der großen Insel."],
			],
			"Fünf Hauptstädte gefunden!",
			capitalsMap,
		),
		place(
			"boxes",
			"Welcher Staat?",
			"Gehört das Land oder die Stadt zum UK?",
			[
				["uk", "*United Kingdom*", "verb"],
				["roi", "*Republic of Ireland*", "place"],
			],
			[
				["Scotland", "uk", "Vier Länder bilden das *UK*. Schottland ist dabei."],
				["Wales", "uk", "Vier Länder bilden das *UK*. Wales ist dabei."],
				["Belfast", "uk", "Belfast liegt in *Northern Ireland*."],
				["Northern Ireland", "uk", "Das ist der Unterschied zwischen *Great Britain* und *UK*."],
				["Dublin", "roi", "Dublin ist die Hauptstadt des Nachbarstaats."],
				["Cardiff", "uk", "Cardiff liegt in *Wales*."],
			],
			"Zwei Staaten, sauber getrennt.",
		),
		mark(
			"chat",
			"Drei Irrtümer",
			"In drei Nachrichten steckt ein Fehler. Tipp sie an.",
			[
				["Great Britain is an island.", "Das stimmt: eine Insel mit drei Ländern."],
				["Dublin is in the UK.", "Dublin liegt in der *Republic of Ireland*.", true],
				["London is the capital of the UK.", "Das stimmt."],
				["Northern Ireland is part of Great Britain.", "Es gehört zum *UK*, liegt aber auf der anderen Insel.", true],
				["Edinburgh is in Scotland.", "Das stimmt."],
				["Wales is a city.", "Wales ist ein Land, keine Stadt.", true],
			],
			"Dir macht auf der Karte keiner etwas vor.",
		),
	],
	tips: [
		"Denk an die Karte: Was hat als Erstes geleuchtet?",
		"Zwei Großbuchstaben für den ganzen Staat.",
		"Das Land heißt wie seine Insel.",
	],
	slips: [
		"England und die Republik Irland sind nicht zusammen ein Staat.",
		"*London* ist eine Stadt auf dieser Insel.",
	],
	transfer: [
		choice(
			"t1",
			"Du fährst von Belfast nach Dublin. Was passiert?",
			"~Du kommst in einen anderen Staat.",
			[
				["~Du bleibst im UK.", "Dublin gehört nicht zum *UK*."],
				["~Du musst auf eine andere Insel.", "Beide Städte liegen auf derselben Insel."],
			],
			"Belfast gehört zum *UK*, Dublin zur *Republic of Ireland*.",
		),
		type(
			"t2",
			"Ergänze: *Cardiff is the ___ of Wales.* (Hauptstadt)",
			["capital"],
			"Hauptstadt heißt *capital*.",
		),
		tap(
			"t3",
			"Welche zwei liegen nicht auf der Insel *Great Britain*?",
			["Edinburgh", "Belfast", "Cardiff", "Dublin", "London"],
			[1, 3],
			"Belfast und Dublin liegen auf der Insel *Ireland*.",
		),
		choice(
			"t4",
			"Welcher Satz stimmt?",
			"The UK has got four countries.",
			[
				["Great Britain has got four countries.", "Auf der Insel sind es drei."],
				["The UK is an island.", "Zum *UK* gehört auch ein Teil der Nachbarinsel."],
			],
			"*England, Scotland, Wales, Northern Ireland*: vier Länder.",
		),
	],
	again: "Die Sätze über die Inseln noch einmal lesen",
	jobs: [
		"Schreib drei Sätze: Was gehört zum *UK*, was ist *Great Britain*, wo liegt Dublin?",
		"Belfast und Dublin liegen auf einer Insel. Warum gehören sie zu verschiedenen Staaten?",
	],
	starts: ["The UK has got …", "Great Britain is …", "Dublin is the capital of …"],
	card: "Tom is from Belfast. That is in the UK, but not in Great Britain!",
};

const london: StudioLesson = {
	id: "e5-london",
	topic: "Drei berühmte Orte in London",
	picture: thames,
	explore: {
		kind: "finds",
		spots: [
			{ id: "palace", x: SIGHTS.palace[0], y: SIGHTS.palace[1], r: 72, w: 130, label: "~Gebäude mit Fahne", ask: "Das Haus mit der Fahne:", answer: "*Buckingham Palace*: Hier hat der König seinen Londoner Wohnsitz. Er liegt nicht direkt am Fluss." },
			{ id: "ben", x: SIGHTS.ben[0], y: SIGHTS.ben[1], r: 60, label: "~Turm mit Uhr", ask: "Der Turm mit der Uhr:", answer: "*Big Ben*: So heißt eigentlich die große Glocke darin. Viele nennen den ganzen Turm so." },
			{ id: "tower", x: SIGHTS.tower[0], y: SIGHTS.tower[1], r: 72, label: "~alte Burg", ask: "Die alte Burg:", answer: "Der *Tower of London* ist fast 1000 Jahre alt. Dort leben Raben!" },
			{ id: "river", x: SIGHTS.river[0], y: SIGHTS.river[1], r: 34, w: 130, label: "~Fluss", ask: "Der Fluss:", answer: "Die *River Thames*. Das *h* hörst du nicht: „Tems“." },
		],
	},
	finalLook: "palace ben tower river",
	hook: "Mia steht am Ufer in London. Tipp alles an! Und wer sitzt neben der Burg?",
	found: "Palast, Glocke, Burg, Fluss. *Big Ben* war zuerst nur der Name der Glocke.",
	pieces: [
		{
			kind: "text",
			title: "Drei Orte, drei Dinge",
			look: "palace ben tower river",
			text: "*Palace* heißt Palast, *castle* Burg, *bell* Glocke.",
			chips: [[c("subject", "Buckingham Palace"), c("verb", "is"), c("object", "a palace.")], [c("subject", "Big Ben"), c("verb", "is"), c("object", "a big bell.")]],
		},
		{
			kind: "text",
			title: "Wo ist was?",
			look: "tower river",
			text: "*By* heißt „an“ oder „neben“. Das passt gut zu einem Fluss.",
			chips: [[c("subject", "The Tower of London"), c("verb", "is"), c("place", "by the Thames.")]],
		},
		{
			kind: "text",
			title: "Ein Bild beschreiben",
			look: "ben river",
			text: "So beginnst du jede Bildbeschreibung.",
			chips: [[c("place", "In the picture"), c("subject", "I"), c("verb", "can see"), c("object", "a clock tower.")]],
		},
	],
	rounds: [
		spot(
			"Stadtführung",
			"Mia führt dich. Tipp auf den Ort, den sie meint.",
			"tour",
			[
				["palace", SIGHTS.palace[0], SIGHTS.palace[1], "~Gebäude mit Fahne", 72, 130],
				["ben", SIGHTS.ben[0], SIGHTS.ben[1], "~Turm mit Uhr", 60],
				["tower", SIGHTS.tower[0], SIGHTS.tower[1], "~alte Burg", 72],
				["river", SIGHTS.river[0], SIGHTS.river[1], "~Fluss", 34, 130],
			],
			[
				["The king has got a home here.", "palace", "Ein König wohnt in einem *palace*."],
				["This is a very old castle.", "tower", "*Castle* heißt Burg."],
				["There is a big bell in this tower.", "ben", "*Bell* ist die Glocke, die jede Stunde schlägt."],
				["You can see boats here.", "river", "*Boats* sind Boote."],
			],
			"Du kennst dich in London aus.",
		),
		place(
			"rows",
			"Was ist was?",
			"Lege den passenden Satz neben den Ort.",
			[
				["bp", "*Buckingham Palace*", "place"],
				["tl", "*Tower of London*", "place"],
				["bb", "*Big Ben*", "place"],
				["rt", "*River Thames*", "place"],
			],
			[
				["The king’s home in London", "bp", "Wo wohnt ein König?"],
				["An old castle with black birds", "tl", "Die schwarzen Vögel sind Raben."],
				["The nickname of a bell", "bb", "*Nickname* heißt Spitzname."],
				["It is very long and full of water.", "rt", "Lang und voller Wasser: ein Fluss."],
			],
			"Vier Namen, vier verschiedene Dinge.",
		),
		mixer(
			"Dein Bildtext",
			"Wähle, was zum Bild passt.",
			null,
			[
				["In the picture", [
					["there is", "Ein Turm: *there is*.", true],
					["there are", "*There are* passt zu mehreren Dingen."],
				], "a clock tower."],
				["There", [
					["are", "Mehrere Bäume: *are*.", true],
					["is", "*Is* passt nur zu einem Ding."],
				], "some trees, too."],
				["The Tower of London is", [
					["by", "*By the river*: am Fluss.", true],
					["under", "Dann läge die Burg unter Wasser!"],
				], "the river."],
				["London is the capital", [
					["of", "Bei Orten hilft *of*.", true],
					["by", "*By* heißt „an“ oder „neben“."],
				], "England."],
			],
			"Mit diesen Sätzen beschreibst du jedes Foto.",
		),
	],
	tips: [
		"Im Turm hängt etwas Großes, das jede Stunde schlägt.",
		"Der Fluss beginnt mit *Th*, du sprichst aber nur ein T.",
		"Sie hängt im Turm und macht „Ding-Dong“.",
	],
	slips: [
		"Die Hauptstadt von Schottland ist *Edinburgh*.",
		"Der Fluss heißt *Thames*.",
	],
	transfer: [
		choice(
			"t1",
			"Eine Freundin fragt: *Is the Tower of London a clock tower?*",
			"No, it’s an old castle.",
			[
				["Yes, it’s Big Ben.", "Das sind zwei verschiedene Orte."],
				["No, it’s a river.", "Der Fluss ist die *Thames*."],
			],
			"Der *Tower of London* ist eine Burg.",
		),
		type(
			"t2",
			"Ergänze: *In the ___ I can see a red boat.* (Bild)",
			["picture", "photo"],
			"So beginnt die Bildbeschreibung.",
		),
		tap(
			"t3",
			"Welches Wort ist falsch?",
			["Buckingham Palace", "is", "a", "bell."],
			[3],
			"Buckingham Palace ist ein *palace*. *Big Ben* ist die Glocke.",
		),
		choice(
			"t4",
			"Welcher Satz beschreibt mehrere Dinge richtig?",
			"There are two boats on the river.",
			[
				["There is two boats on the river.", "Zwei Boote: *there are*."],
				["Two boats there on the river.", "Hier fehlt das Verb."],
			],
			"Mehrere Dinge: *there are*.",
		),
	],
	again: "Die Sätze über London noch einmal lesen",
	jobs: [
		"Schreib je einen Satz über den *Tower of London*, *Buckingham Palace* und *Big Ben*.",
		"Beschreib ein Bild mit einem Uhrturm und einem Palast. Beginne mit *In the picture*.",
	],
	starts: ["The Tower of London is …", "In the picture I can see …", "There is …"],
	card: "I can hear Big Ben! It is a bell, not a boy.",
};

const america: StudioLesson = {
	id: "e5-america",
	topic: "USA und Kanada",
	picture: northAmerica,
	explore: {
		kind: "finds",
		spots: [
			{ id: "canada", x: REGIONS.canada[0], y: REGIONS.canada[1], r: 60, w: 100, label: "~großes Land im Norden", ask: "Im Norden:", answer: "*Canada* ist ein eigenes Land. Die Hauptstadt heißt *Ottawa*." },
			{ id: "lower", x: REGIONS.lower[0], y: REGIONS.lower[1], r: 54, w: 100, label: "~großes Gebiet in der Mitte", ask: "In der Mitte:", answer: "Die *Lower 48*: 48 Staaten der *USA*, die alle zusammenhängen." },
			{ id: "alaska", x: REGIONS.alaska[0], y: REGIONS.alaska[1], r: 44, label: "~Gebiet im Nordwesten", ask: "Ganz im Nordwesten:", answer: "*Alaska* gehört zu den *USA*. Kanada liegt dazwischen!" },
			{ id: "hawaii", x: REGIONS.hawaii[0], y: REGIONS.hawaii[1], r: 40, label: "~kleine Inseln im Pazifik", ask: "Weit draußen im Meer:", answer: "*Hawaii*: Inseln im Pazifik und auch ein Staat der *USA*." },
		],
	},
	finalLook: "canada lower alaska hawaii",
	hook: "Zwei Staaten der USA liegen weit weg von den anderen. Findest du sie?",
	found: "48 und 2 macht 50: Mit *Alaska* und *Hawaii* haben die *USA* 50 Staaten.",
	pieces: [
		{
			kind: "text",
			title: "50 Staaten",
			look: "canada lower alaska hawaii",
			text: "Die *USA* haben 50 *states*. *Alaska* und *Hawaii* gehören dazu, aber nicht zu den *Lower 48*.",
			chips: [[c("subject", "The USA"), c("verb", "has got"), c("object", "50 states.")]],
		},
		{
			kind: "text",
			title: "Welche ist die Hauptstadt?",
			look: "cities",
			text: "New York City ist riesig, aber nicht die Hauptstadt. Das ist *Washington, D.C.* Dort steht das *White House*, das Haus des Präsidenten.",
		},
		{
			kind: "text",
			title: "Kein Staat, trotzdem Hauptstadt",
			look: "cities",
			text: "*Washington, D.C.* gehört zu keinem der 50 Staaten. *D.C.* heißt *District of Columbia*. In New York steht die *Statue of Liberty*, die Freiheitsstatue.",
		},
	],
	rounds: [
		spot(
			"Drei Städte im Osten",
			"Lies den Satz und tipp auf das richtige Bauwerk.",
			"east",
			[
				["washington", ...EAST_SPOTS.washington, "~weißes Haus im Süden", 46, 62],
				["newyork", EAST_SPOTS.newyork[0], EAST_SPOTS.newyork[1] - 36, "~Statue an der Küste", 46],
				["ottawa", ...EAST_SPOTS.ottawa, "~Gebäude mit Uhrturm im Norden", 46, 62],
			],
			[
				["This city is the capital of the USA.", "washington", "Dort wohnt der Präsident."],
				["You can see the Statue of Liberty here.", "newyork", "*Statue of Liberty* ist die Freiheitsstatue."],
				["This is the capital of Canada.", "ottawa", "*Canada* liegt nördlich der *USA*."],
				["The president lives here, in the White House.", "washington", "*White House* heißt Weißes Haus."],
				["It is a very big city, but not the capital.", "newyork", "Die größte Stadt der *USA* ist nicht die Hauptstadt."],
			],
			"Drei Städte, keine Verwechslung.",
			eastCoast,
		),
		place(
			"boxes",
			"USA oder Kanada?",
			"Ordne die Orte zu.",
			[
				["usa", "*the USA*", "time"],
				["can", "*Canada*", "verb"],
			],
			[
				["Alaska", "usa", "Alaska ist einer der 50 Staaten."],
				["Hawaii", "usa", "Hawaii ist einer der 50 Staaten."],
				["New York City", "usa", "Dort steht die *Statue of Liberty*."],
				["Ottawa", "can", "Ottawa ist die Hauptstadt des nördlichen Nachbarn."],
				["Washington, D.C.", "usa", "Dort steht das *White House*."],
				["Toronto", "can", "Toronto ist die größte Stadt Kanadas."],
			],
			"Zwei Länder, klar getrennt.",
		),
		mixer(
			"Dein Kurzvortrag",
			"Wähle, was stimmt.",
			null,
			[
				["The capital of the USA is", [
					["Washington, D.C.", "Richtig, nicht New York.", true],
					["New York City.", "Groß, aber nicht die Hauptstadt."],
				]],
				["The USA has got", [
					["50 states.", "48 und Alaska und Hawaii.", true],
					["48 states.", "Da fehlen *Alaska* und *Hawaii*."],
				]],
				["Canada is", [
					["a country.", "*Country* heißt Land.", true],
					["a state of the USA.", "Kanada ist ein eigenes Land."],
				]],
				["Hawaii is", [
					["in the Pacific.", "*Pacific* ist der Pazifik.", true],
					["next to Canada.", "Neben Kanada liegt *Alaska*."],
				]],
			],
			"Damit überzeugst du die ganze Klasse.",
		),
	],
	tips: [
		"Es ist nicht die größte Stadt. Dort steht das *White House*.",
		"Zwei Buchstaben, jeder mit Punkt: für *District of Columbia*.",
		"Die Stadt beginnt mit O und liegt in Kanada.",
	],
	slips: [
		"New York City ist sehr groß, aber nicht die Hauptstadt.",
		"Das ist die Hauptstadt von Kanada.",
	],
	transfer: [
		choice(
			"t1",
			"Du fährst mit dem Auto von *Washington, D.C.* nach *Alaska*. Durch welches Land kommst du?",
			"Canada",
			[
				["Mexico", "Mexiko liegt im Süden."],
				["Ireland", "Irland liegt auf der anderen Seite des Atlantiks."],
			],
			"Zwischen den *Lower 48* und *Alaska* liegt *Canada*.",
		),
		type(
			"t2",
			"Ergänze: *There are 50 ___ in the USA.* (Staaten)",
			["states"],
			"Staat heißt *state*, in der Mehrzahl mit s.",
		),
		tap(
			"t3",
			"Welche zwei Staaten gehören nicht zu den *Lower 48*?",
			["Alaska", "Florida", "Hawaii", "Texas"],
			[0, 2],
			"*Alaska* und *Hawaii* hängen nicht mit den anderen zusammen.",
		),
		choice(
			"t4",
			"Jemand sagt: *Ottawa is in the USA.* Was antwortest du?",
			"No, it’s the capital of Canada.",
			[
				["Yes, it’s near New York.", "Es liegt in einem anderen Land."],
				["No, it’s in Alaska.", "Ottawa liegt im Osten, in Kanada."],
			],
			"*Ottawa* ist die Hauptstadt von *Canada*.",
		),
	],
	again: "Die Sätze über Nordamerika noch einmal lesen",
	jobs: [
		"Schreib vier Sätze: Hauptstadt der *USA*, *Lower 48*, *New York City* und *Ottawa*.",
		"Warum gehören *Alaska* und *Hawaii* zu den *USA*, aber nicht zu den *Lower 48*?",
	],
	starts: ["The capital of the USA is …", "New York City is …", "Ottawa is …"],
	card: "My aunt lives in Ottawa. That is in Canada, not in the USA!",
};

const listening: StudioLesson = {
	id: "e5-listening",
	topic: "Hören: Thema und Einzelheit",
	picture: onAir,
	explore: {
		kind: "beats",
		calls: ["Worum geht es?", "Welches Tier?", "Welche Farbe?", "Wo lebt es?"],
		captions: [
			"Im Radio läuft gleich ein Bericht. Noch weißt du nichts.",
			"*Pets* sind Haustiere. Damit hast du das Thema.",
			"*Rabbit* heißt Kaninchen. Jetzt siehst du die Form.",
			"*White* heißt weiß. Das ist eine Einzelheit, ein *detail*.",
			"*It lives in the garden.* Und *Mia is happy*.",
		],
	},
	finalLook: "4",
	hook: "Das Radio rauscht. Mit jeder Frage wird das Bild im Kopf klarer. Probier es!",
	found: "Erst das Thema, dann Einzelheiten. So entsteht das Bild Stück für Stück.",
	pieces: [
		{ kind: "listen", title: "Der Bericht über Haustiere", text: "Hör zweimal zu. Beim ersten Mal: Worum geht es? Beim zweiten Mal: Welche Farbe?" },
		{
			kind: "text",
			title: "Zwei Runden",
			look: "1",
			text: "Runde eins: Suche nur das Thema. Runde zwei: Hör auf ein einzelnes Wort, zum Beispiel eine Farbe.",
			chips: [[c("subject", "pets", "Thema"), c("object", "white", "Einzelheit")]],
		},
		{
			kind: "text",
			title: "Ein Wort nicht verstanden?",
			look: "4",
			text: "Kein Problem. Hör einfach weiter: Oft hilft das nächste Wort. Wer im *garden* lebt, ist bestimmt kein Fisch.",
		},
	],
	rounds: [
		place(
			"boxes",
			"Thema oder Einzelheit?",
			"Was sagt, worum es geht? Was ist nur eine Einzelheit?",
			[
				["topic", "Thema: Worum geht es?", "subject"],
				["detail", "Einzelheit", "object"],
			],
			[
				["Today we talk about pets.", "topic", "*Talk about* heißt „sprechen über“."],
				["This is a story about a school.", "topic", "*About* zeigt dir das Thema."],
				["It is white.", "detail", "Eine Farbe ist eine Einzelheit."],
				["It lives in the garden.", "detail", "Der Ort ist eine Einzelheit."],
				["She is happy.", "detail", "Ein Gefühl ist eine Einzelheit."],
			],
			"*About* verrät dir das Thema.",
		),
		mark(
			"notes",
			"Welche Notizen stimmen?",
			"Drei Notizen passen zum Bericht. Tipp sie an.",
			[
				["pet: rabbit", "Mia hat ein *rabbit*.", true],
				["pet: horse", "Von einem Pferd ist keine Rede."],
				["colour: white", "Im Bericht heißt es *It is white*.", true],
				["colour: black", "Hör noch einmal auf die Farbe."],
				["place: garden", "Das Kaninchen lebt im *garden*.", true],
				["Mia: sad", "Mia ist *happy*, nicht traurig."],
			],
			"Kurze Notizen reichen völlig.",
		),
		talk(
			"Sam hat nicht zugehört",
			"Hilf ihm. Antworte für Mia.",
			"sam",
			"mia",
			[
				["What is the text about?", [
					["It’s about pets.", "Das ist das Thema.", true],
					["It’s white.", "Das ist die Farbe, nicht das Thema."],
				]],
				["So your rabbit is black?", [
					["No, it’s white.", "Richtig, eine kurze Antwort genügt.", true],
					["No, it’s happy.", "Er fragt nach der Farbe."],
				]],
				["Where does it live?", [
					["In the garden.", "*Where* fragt nach dem Ort.", true],
					["In the morning.", "Das wäre eine Zeit."],
				]],
			],
			"Thanks! Can I say hello to Snow?",
			"Dank dir weiß Sam alles.",
		),
	],
	tips: [
		"Eine Einzelheit, die wirklich im Bericht vorkommt: Denk an die Farbe.",
		"Wie Schnee! Darum heißt Mias Kaninchen auch so.",
		"Mia lächelt. Wie geht es ihr?",
	],
	slips: [
		"Schwarz kommt im Bericht nicht vor.",
		"Von einem Pferd ist keine Rede.",
	],
	transfer: [
		choice(
			"t1",
			"Du hörst: *Hello! Today I show you my room. My bed is blue and there is a big desk.* Worum geht es?",
			"~um ein Zimmer",
			[
				["~um die Farbe Blau", "Blau ist nur eine Einzelheit."],
				["~um eine Schule", "Einen *desk* gibt es auch zu Hause."],
			],
			"*Today I show you my room*: Das ist das Thema.",
		),
		tap(
			"t2",
			"Welches Wort nennt die Farbe?",
			["Tom’s", "dog", "is", "brown", "and", "very", "big."],
			[3],
			"*Brown* heißt braun.",
		),
		choice(
			"t3",
			"Du hörst: *The cat is on the wall. She can’t get down.* Das Wort *wall* kennst du nicht. Was hilft?",
			"~Weiterhören: Die Katze kommt nicht herunter.",
			[
				["~Aufhören und warten", "Dann verpasst du die Hilfe."],
				["~Nur auf dieses eine Wort hören", "Das Wort allein hilft dir nicht."],
			],
			"*Get down* heißt „herunterkommen“. *Wall* ist also etwas Hohes: eine Mauer.",
		),
		type(
			"t4",
			"Du hörst: *It is five years old and it lives in the kitchen.* Wo lebt das Tier? *In the …*",
			["kitchen", "in the kitchen", "the kitchen"],
			"*Kitchen* heißt Küche.",
		),
	],
	again: "Den Hörtext lesen",
	jobs: [
		"Hör noch einmal zu. Schreib auf, worum es geht, und nenne die Farbe.",
		"Jemand sagt: *The rabbit is black.* Antworte auf Englisch und erkläre, worauf du gehört hast.",
	],
	starts: ["The text is about …", "The rabbit is …", "No, it isn’t …"],
	card: "I was on the radio! Snow was very quiet.",
};

const ROW = 33;
const reading: StudioLesson = {
	id: "e5-reading",
	topic: "Eine Postkarte lesen",
	picture: londonCard,
	explore: {
		kind: "finds",
		spots: [
			{ id: "place", x: LINES.place[0], y: LINES.place[1], r: ROW, w: 226, label: "I am in London.", ask: "Wo ist Mia?", answer: "*I am in London.* Der Ort steht fast immer am Anfang." },
			{ id: "weather", x: LINES.weather[0], y: LINES.weather[1], r: ROW, w: 226, label: "The weather is fine.", ask: "Wie ist das Wetter?", answer: "*The weather is fine.* *Fine* heißt schön." },
			{ id: "see", x: LINES.see[0], y: LINES.see[1], r: ROW, w: 226, label: "I can see the Thames.", ask: "Was sieht sie?", answer: "*I can see the Thames.* Den Fluss kennst du schon." },
			{ id: "bye", x: LINES.bye[0], y: LINES.bye[1], r: ROW, w: 226, label: "See you soon, Mia", ask: "Wer schreibt?", answer: "*See you soon* heißt „bis bald“. Darunter steht der Name." },
		],
	},
	finalLook: "place weather see bye",
	hook: "Post für Sam! Tipp in der Karte auf die Zeile, die eine Frage beantwortet.",
	found: "Ort, Wetter, Erlebnis, Gruß. Mit Fragen findest du alles, ohne jedes Wort zu übersetzen.",
	pieces: [
		{
			kind: "text",
			title: "Fragen helfen beim Lesen",
			look: "place see",
			text: "Such nicht jedes Wort. Stell Fragen an den Text.",
			chips: [[c("place", "Where?", "Wo?"), c("subject", "Who?", "Wer?"), c("object", "What?", "Was?")]],
		},
		{
			kind: "text",
			title: "Wer ist you?",
			look: "dear",
			text: "Oben steht, an wen die Karte geht, unten, wer schreibt. *I* ist hier also Mia und *you* ist Sam.",
			chips: [[c("subject", "Dear Sam,"), c("verb", "…"), c("owner", "Mia")]],
		},
		{
			kind: "text",
			title: "Eine kurze Geschichte",
			look: "bye",
			text: "Auch bei Geschichten fragst du: Wer? Wo? Was passiert?",
			chips: [[c("place", "At the zoo"), c("subject", "Mia"), c("verb", "sees"), c("object", "a lion.")], [c("subject", "The lion"), c("verb", "is"), c("object", "big.")]],
		},
	],
	rounds: [
		spot(
			"Mia im Zoo",
			"*At the zoo Mia sees a lion. The lion is big. Mia is quiet.* Tipp auf die Antwort.",
			"zoo",
			[
				["lion", 220, 200, "~Löwe", 110],
				["mia", 690, 310, "~Mia", 84],
				["sign", 500, 60, "~Schild", 42, 92],
			],
			[
				["Who is big?", "lion", "*The lion is big.*"],
				["Who is quiet?", "mia", "*Quiet* heißt still. Wer schaut nur?"],
				["Where are they?", "sign", "*Where* fragt nach dem Ort. Irgendwo steht er geschrieben."],
				["What can Mia see?", "lion", "*Mia sees a lion.*"],
			],
			"Du hast die Geschichte verstanden.",
			lionStory,
		),
		mark(
			"text",
			"Noch eine Karte",
			"Wo ist Anna, und was macht sie? Tipp die zwei Antworten an.",
			[
				["Dear Mia,", "Das ist die Anrede."],
				["I am in St Ives.", "Das ist der Ort.", true],
				["It is sunny.", "Das ist das Wetter."],
				["I am swimming in the sea!", "Das macht sie gerade.", true],
				["See you soon, Anna", "Das ist der Gruß."],
			],
			"Zwei Fragen, zwei Antworten.",
		),
		place(
			"boxes",
			"Stimmt das?",
			"Vergleiche mit Mias Karte aus London.",
			[
				["right", "*right* – stimmt", "place"],
				["wrong", "*wrong* – stimmt nicht", "verb"],
			],
			[
				["Mia is in London.", "right", "*I am in London.*"],
				["The weather is bad.", "wrong", "*The weather is fine.*"],
				["Mia can see a river.", "right", "Die *Thames* ist ein Fluss."],
				["Sam writes to Mia.", "wrong", "*Dear Sam*: Die Karte geht an Sam."],
				["Mia and Sam are friends.", "right", "*See you soon* schreibst du an jemanden, den du kennst."],
			],
			"Genau gelesen!",
		),
	],
	tips: [
		"Die zweite Zeile der Karte verrät es.",
		"Dort steht auch der Uhrturm. Wie heißt die Stadt?",
		"Groß oder klein? Schau dir den Löwen an.",
	],
	slips: [
		"Der Zoo gehört zur Geschichte, nicht zur Postkarte.",
		"Ottawa ist die Hauptstadt von Kanada. Die Karte nennt eine andere Stadt.",
	],
	transfer: [
		choice(
			"t1",
			"*Dear Grandma, we are in Wales. It is raining. Dad is sleeping. Love, Tom.* Was stimmt?",
			"~Es regnet in Wales.",
			[
				["~Tom schläft.", "*Dad is sleeping*: Der Vater schläft."],
				["~Oma ist in Wales.", "Die Karte geht an Oma. In Wales sind Tom und seine Familie."],
			],
			"*It is raining*: Es regnet gerade.",
		),
		type(
			"t2",
			"*Dear Lucy, I am in Dublin. It is cold. See you, Jack.* Wer schreibt?",
			["Jack"],
			"Der Name unter dem Gruß verrät es.",
		),
		tap(
			"t3",
			"Welcher Teil beantwortet die Frage *Where?*",
			["Yesterday", "we", "saw a fox", "in the park."],
			[3],
			"*Where* fragt nach dem Ort: *in the park*.",
		),
		choice(
			"t4",
			"*The dog is under the table. It is eating Tom’s sandwich.* Warum ist Tom wohl sauer?",
			"~Sein Essen ist weg.",
			[
				["~Der Hund schläft.", "*It is eating*: Er frisst gerade."],
				["~Der Tisch ist weg.", "Der Hund sitzt darunter."],
			],
			"Der Text sagt es nicht direkt. Du hast mitgedacht!",
		),
	],
	again: "Die Postkarte und die Geschichte noch einmal lesen",
	jobs: [
		"Beantworte in ganzen Sätzen: *Where is Mia? What animal is big?*",
		"Fasse Karte und Geschichte auf Deutsch in je einem Satz zusammen. Nenne eine Einzelheit.",
	],
	starts: ["Mia is in …", "She can see …", "The lion is …"],
	card: "Dear Sam, the lion is big. Snow is small. I like Snow!",
};

export const ORTE: StudioLesson[] = [uk, london, america, listening, reading];
