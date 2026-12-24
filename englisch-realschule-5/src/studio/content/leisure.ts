// Fourth stop, Wales: hobbies, helping others, media, trips and holidays.
import {
	BEACH,
	CASTLE,
	cardiff,
	cardParts,
	charityWeek,
	hobbies,
	holidays,
	phoneWeek,
	SIGHTS,
	thames,
} from "../scenes/wales";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, talk, tap, type } from "./make";

const sport: StudioLesson = {
	id: "e5-hobbies-sports",
	topic: "Hobbys, play – go – do",
	picture: hobbies,
	explore: {
		kind: "choose",
		options: [
			{ text: "play basketball", say: "Ein Spiel mit Ball: Hier steht *play*." },
			{ text: "go swimming", say: "Das Wort endet auf *-ing*: Hier steht *go*." },
			{ text: "do gymnastics", say: "Turnen und Kampfsport: Hier steht *do*." },
			{ text: "play the drums", say: "Ein Instrument: *play* und dazu *the*." },
		],
	},
	finalLook: "4",
	hook: "Was machen Owen und Zara im Jugendclub in Cardiff? Probier alles aus.",
	found: "Dreimal „machen“, drei verschiedene Verben: *play*, *go* und *do*.",
	pieces: [
		{
			kind: "text",
			title: "play, go oder do?",
			text: "Spiele: *play*. Sport auf *-ing*: *go*. Turnen und Kampfsport: *do*.",
			chips: [
				[c("verb", "play"), c("object", "football, chess")],
				[c("verb", "go"), c("object", "swimming, cycling")],
				[c("verb", "do"), c("object", "judo, athletics")],
			],
		},
		{
			kind: "text",
			title: "Ich mag es",
			text: "Nach *enjoy* bekommt das zweite Verb *-ing*. Auch nach *like* und *love* passt das.",
			chips: [[c("subject", "I"), c("verb", "enjoy playing"), c("object", "basketball.")]],
		},
		{
			kind: "text",
			title: "Ich möchte gern",
			text: "Nach *I’d like* folgt *to* und die Grundform. *I’d like* ist kurz für *I would like*.",
			chips: [[c("subject", "I’d like"), c("verb", "to learn"), c("object", "the drums.")]],
		},
		{
			kind: "text",
			title: "Schwimmen macht Spaß",
			text: "Steht die Tätigkeit am Satzanfang, bekommt sie *-ing*.",
			look: "2",
			chips: [[c("subject", "Swimming"), c("verb", "is"), c("object", "fun.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"play, go oder do?",
			"Welches Verb passt zum Hobby?",
			[
				["play", "*play*", "verb"],
				["go", "*go*", "time"],
				["do", "*do*", "object"],
			],
			[
				["chess", "play", "Schach ist ein Spiel."],
				["the piano", "play", "Ein Instrument mit *the*."],
				["cycling", "go", "Das Wort endet auf *-ing*."],
				["skateboarding", "go", "Das Wort endet auf *-ing*."],
				["judo", "do", "Judo ist ein Kampfsport."],
				["athletics", "do", "Leichtathletik gehört zur selben Gruppe wie Turnen."],
			],
			"Sechs Hobbys, drei Verben, alles richtig.",
		),
		mixer(
			"Owens Steckbrief",
			"Wähle die richtige Form.",
			null,
			[
				["I enjoy", [
					["playing", "Nach *enjoy* steht *-ing*.", true],
					["to play", "Nach *enjoy* steht nie *to*."],
				], "basketball."],
				["I’d like", [
					["to learn", "Nach *I’d like* steht *to* und die Grundform.", true],
					["learning", "*I’d like* schaut nach vorn. Dann folgt *to*."],
				], "the drums."],
				["", [
					["Skateboarding", "Am Satzanfang steht die Form auf *-ing*.", true],
					["Skateboard", "Das ist nur das Brett."],
				], "is great fun."],
			],
			"Der Steckbrief hängt. Wer meldet sich bei Owen?",
		),
		talk(
			"Zara sucht Mitspieler",
			"Antworte Zara. Sprich deine Sätze laut mit.",
			"zara",
			"mia",
			[
				["Hi! What do you like doing?", [
					["I like playing chess.", "Nach *like* passt *-ing*.", true],
					["I like play chess.", "Da fehlt etwas am Ende von *play*."],
				]],
				["Great! Would you like to join our chess team?", [
					["Yes, I’d like to join.", "Nach *I’d like* steht *to*.", true],
					["Yes, I’d like joining.", "*I’d like* braucht *to* und die Grundform."],
				]],
				["We meet on Friday. What do you do after school?", [
					["I often go swimming.", "*Swimming* steht mit *go*.", true],
					["I often play swimming.", "Schwimmen ist kein Spiel mit Ball oder Brett."],
				]],
			],
			"Me too! I’d like you to come with me.",
			"Ein neues Teammitglied und eine Schwimmfreundin!",
		),
	],
	tips: [
		"Nach *I’d like* steht *to*, nach *enjoy* steht *-ing*.",
		"Am Satzanfang braucht das Verb eine Endung.",
		"Nach *enjoy* bekommt das Verb eine Endung.",
		"Nach *would like* stehen zwei Wörter: *to* und …",
	],
	transfer: [
		type(
			"t1",
			"Ergänze *play*, *go* oder *do*: *We ___ climbing every Sunday.*",
			["go"],
			"*Climbing* endet auf *-ing*, also *go*.",
		),
		tap(
			"t2",
			"Ein Teil ist falsch. Tipp es an.",
			["My sister", "enjoys", "to read", "comics."],
			[2],
			"Nach *enjoy* steht *reading*.",
		),
		choice(
			"t3",
			"Du möchtest, dass Zara mitkommt. Was sagst du?",
			"I’d like you to come.",
			[
				["I’d like to come you.", "Hier kommst du selbst, und *you* steht falsch."],
				["I like you come.", "Es fehlt *’d* und *to*."],
			],
			"*I’d like you to …* heißt: Ich möchte, dass du …",
		),
		type(
			"t4",
			"Ergänze die richtige Form: *___ (dance) is my favourite hobby.*",
			["Dancing"],
			"Am Satzanfang steht *Dancing*. Das e fällt weg.",
		),
	],
	again: "Die Steckbriefe noch einmal lesen",
	jobs: [
		"Schreib deinen Steckbrief für den Jugendclub in Cardiff.",
		"Lade ein Kind aus Wales ein, bei deinem Hobby mitzumachen.",
	],
	starts: ["I enjoy …", "… is great fun.", "I’d like to …", "On Saturdays I go …"],
	card: "Owen’s drums are very, very loud. I love them!",
};

const charity: StudioLesson = {
	id: "e5-charity-community",
	topic: "Anderen helfen: Charity Week",
	picture: charityWeek,
	explore: {
		kind: "beats",
		calls: ["Montag", "Mittwoch", "Samstag"],
		captions: [
			"Ohne Uniform in die Schule: Jedes Kind gibt ein Pfund. Macht 180 Pfund.",
			"Kuchenverkauf in der Pause: noch einmal 140 Pfund.",
			"Fünf Kilometer im Regen: Dafür gibt es 260 Pfund.",
		],
	},
	finalLook: "3",
	hook: "Eine Schule, eine Woche, drei Ideen. Füll das Spendenglas!",
	found: "Zusammen 580 Pfund für ein Tierheim und eine Kinderklinik.",
	pieces: [
		{
			kind: "text",
			title: "Non-uniform day",
			text: "Einen Tag lang tragen alle eigene Kleidung. Dafür spendet jedes Kind meist ein Pfund.",
			look: "1",
		},
		{
			kind: "text",
			title: "Bake sale",
			text: "Kinder backen zu Hause und verkaufen in der Pause. Das Geld ist für einen guten Zweck.",
			chips: [[c("verb", "bake", "backen"), c("time", "→"), c("verb", "sell", "verkaufen"), c("time", "→"), c("verb", "donate", "spenden")]],
		},
		{
			kind: "text",
			title: "Sponsored walk",
			text: "Du suchst Leute, die für jeden Kilometer Geld geben. Dann gehst du los.",
			chips: [[c("time", "5 km"), c("plain", "×"), c("object", "£1"), c("plain", "="), c("object", "£5")]],
		},
		{
			kind: "text",
			title: "Charity shop",
			text: "In solchen Läden verkaufen Freiwillige gebrauchte Kleidung, Bücher und Spiele. Auch das hilft.",
			chips: [[c("subject", "volunteers", "Freiwillige"), c("verb", "sell"), c("object", "second-hand books.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Aktion ist gemeint?",
			"Lies die Sätze und ordne sie zu.",
			[
				["mon", "*Non-uniform day*", "subject"],
				["wed", "*Bake Sale*", "object"],
				["sat", "*Sponsored walk*", "owner"],
			],
			[
				["We wear our own clothes.", "mon", "*Own clothes* sind eigene Kleider."],
				["Every pupil gives £1.", "mon", "Dieses Pfund zahlst du für einen Tag ohne Uniform."],
				["We sell cupcakes.", "wed", "*Sell* heißt verkaufen."],
				["It’s during morning break.", "wed", "Wann haben alle Hunger auf Kuchen?"],
				["We walk five kilometres.", "sat", "*Walk* heißt gehen."],
				["It’s at the weekend.", "sat", "Welcher der drei Tage liegt am Wochenende?"],
			],
			"Alle Aktionen verstanden.",
		),
		mark(
			"text",
			"Zahlen finden",
			"Überflieg den Text. Tipp nur die drei Geldbeträge an.",
			[
				["Pupils donated", "Hier steht noch keine Zahl."],
				["£180.", "Ein Betrag in Pfund.", true],
				["Class 7A and 7B baked", "7A und 7B sind Klassen."],
				["120 cupcakes", "Das ist die Zahl der Kuchen, kein Geld."],
				["and raised", "*Raised* heißt eingenommen. Der Betrag folgt."],
				["£140.", "Ein Betrag in Pfund.", true],
				["Thirty pupils walked", "Das sind Kinder, keine Pfund."],
				["five kilometres", "Das ist eine Strecke."],
				["and raised", "Der Betrag folgt."],
				["£260.", "Ein Betrag in Pfund.", true],
			],
			"So geht *scanning*: Du suchst gezielt und liest nicht jedes Wort.",
		),
		mixer(
			"Euer eigener Plan",
			"Such die Bausteine, die sagen, wer was wann tut.",
			["0", "1", "2", "3"],
			[
				["We would like to organise", [
					["a bake sale for the animal shelter.", "Aktion und Zweck sind klar.", true],
					["something nice.", "Was genau? Und für wen?"],
				]],
				["Every pupil", [
					["can bring six muffins.", "Jedes Kind weiß, was es tun soll.", true],
					["can do things.", "Welche Dinge? Sag es genauer."],
				]],
				["We can sell them", [
					["on Friday during break.", "Tag und Zeit stehen fest.", true],
					["one day.", "Irgendwann ist kein Plan."],
				]],
			],
			"Ein Plan, mit dem deine Klasse sofort loslegen kann.",
		),
	],
	tips: [
		"*Non-* heißt nicht: ein Tag ohne Uniform.",
		"Such im Text nach *Monday*.",
		"Such im Text nach *Saturday* und der Zahl vor *km*.",
		"Rechne 180 + 140 + 260.",
	],
	transfer: [
		choice(
			"t1",
			"*Give us £2 for every kilometre!* Zu welcher Aktion gehört das?",
			"a sponsored run",
			[
				["a bake sale", "Dort zahlst du für Kuchen."],
				["a charity shop", "Dort zahlst du für gebrauchte Sachen."],
			],
			"Geld für jeden Kilometer gibt es beim Sponsorenlauf.",
		),
		type(
			"t2",
			"Ava läuft 4 Kilometer. Ihre Oma gibt £3 für jeden. Wie viele Pfund sind das?",
			["12", "£12", "twelve", "12 pounds"],
			"4 · 3 = 12, also £12.",
		),
		choice(
			"t3",
			"*Our volunteers need help on Saturday.* Wer braucht Hilfe?",
			"~Menschen, die ohne Bezahlung mitarbeiten",
			[
				["~die Lehrkräfte der Schule", "Die heißen *teachers*."],
				["~die Tiere im Tierheim", "Tiere heißen *animals*."],
			],
			"*Volunteers* sind Freiwillige.",
		),
		tap(
			"t4",
			"Tipp an, wer das Geld bekommt.",
			["Class 5b", "sold old books", "and gave the money", "to the children’s hospital."],
			[3],
			"*To* zeigt, wer es bekommt.",
		),
	],
	again: "Den Newsletter noch einmal lesen",
	jobs: [
		"Bedanke dich auf der Schulseite: Was habt ihr getan? Wer bekommt die £580?",
		"Plane eine Aktion für deine Klasse: Was, wann, für wen?",
	],
	starts: ["Thank you to …", "We baked …", "Together we raised …", "The money helps …"],
	card: "We sold 120 cakes for the animal shelter. I ate only one!",
};

const media: StudioLesson = {
	id: "e5-digital-media-habits",
	topic: "Wie oft? Medien und Sicherheit",
	picture: phoneWeek,
	explore: {
		kind: "slide",
		from: "nie",
		to: "immer",
		label: "Wie oft?",
		stops: [
			"0 Abende: *never*, nie.",
			"2 Abende: *sometimes*, manchmal.",
			"4 Abende: *often*, oft.",
			"6 Abende: *usually*, meistens.",
			"7 Abende: *always*, immer. Das Handy ist aus, ich schlafe gut.",
		],
		goal: 4,
	},
	finalLook: "3",
	hook: "An wie vielen Abenden mache ich mein Handy aus? Schieb bis *always*.",
	found: "Fünf Wörter sagen, wie oft etwas passiert. Sie heißen *adverbs of frequency*.",
	pieces: [
		{
			kind: "text",
			title: "Wohin damit?",
			text: "Das kleine Wort steht vor dem Verb, aber hinter *am*, *is* und *are*.",
			chips: [
				[c("subject", "I"), c("time", "often"), c("verb", "listen"), c("object", "to music.")],
				[c("subject", "I"), c("verb", "am"), c("time", "always"), c("object", "polite.")],
			],
		},
		{
			kind: "text",
			title: "Das bleibt geheim",
			text: "Schreib so etwas nie in einen öffentlichen Chat.",
			chips: [[c("object", "password", "Passwort"), c("object", "address", "Adresse")], [c("object", "phone number", "Telefonnummer")]],
		},
		{
			kind: "text",
			title: "Fotos von anderen",
			text: "Frag zuerst. Ohne ein Ja stellst du kein Foto online.",
			chips: [[c("verb", "Ask first."), c("verb", "Then post.")]],
		},
		{
			kind: "text",
			title: "Tipps geben",
			text: "Mit *should* sagst du, was gut ist. Mit *shouldn’t* rätst du ab.",
			chips: [
				[c("subject", "You"), c("helper", "should"), c("verb", "be kind.")],
				[c("subject", "You"), c("helper", "shouldn’t"), c("verb", "share your password.")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Von nie bis immer",
			"Ordne von 0 bis 7 Abenden.",
			[
				["s1", "0", "time"],
				["s2", "2", "time"],
				["s3", "4", "time"],
				["s4", "6", "time"],
				["s5", "7", "time"],
			],
			[
				["never", "s1", "*Never* heißt nie."],
				["sometimes", "s2", "*Sometimes* heißt manchmal."],
				["often", "s3", "*Often* heißt oft, aber nicht fast immer."],
				["usually", "s4", "*Usually* heißt meistens."],
				["always", "s5", "*Always* heißt immer."],
			],
			"Die ganze Treppe stimmt.",
		),
		mark(
			"chat",
			"Der Chat-Check",
			"Der Chat ist öffentlich. Tipp drei Nachrichten an, die dort nicht hingehören.",
			[
				["Hi everyone! I love this game.", "Das darf jeder wissen."],
				["My phone number is 0170…", "Eine Telefonnummer gehört nicht in einen öffentlichen Chat.", true],
				["Do you like music?", "Eine freundliche Frage."],
				["I live at 12 Garden Road.", "Das ist eine genaue Adresse.", true],
				["Look, a photo of Tom. He doesn’t know!", "Tom wurde nicht gefragt.", true],
				["Good night! My phone is off now.", "Eine gute Idee vor dem Schlafen."],
			],
			"Drei Risiken gestoppt. Der Chat ist wieder sicher.",
		),
		mixer(
			"Tipps für Finn",
			"Finn hat ein neues Handy. Gib gute Ratschläge.",
			["0", "1", "3", "4"],
			[
				["You should", [
					["always be kind in chats.", "Freundlich bleiben hilft allen.", true],
					["never be kind in chats.", "Achtung, *never* heißt nie!"],
				]],
				["You shouldn’t", [
					["share your password.", "Genau davon rätst du ab.", true],
					["ask before you post a photo.", "Fragen ist gut. Davon rätst du nicht ab."],
				]],
				["You should", [
					["switch off your phone before bed.", "So schläfst du besser.", true],
					["use your phone all night.", "Dann ist Finn am Morgen müde."],
				]],
			],
			"Mit deinen Tipps startet Finn sicher.",
		),
	],
	tips: [
		"Was musst du tun, bevor du ein Foto zeigst?",
		"Such in Regel 2 der *Media Charter*.",
		"Such in Regel 4 das Wort vor *hour*.",
		"Es ist das Wort für 0 Abende.",
	],
	transfer: [
		choice(
			"t1",
			"Wo steht *often* richtig?",
			"She often watches videos.",
			[
				["She watches often videos.", "Es steht vor dem Verb."],
				["Often watches she videos.", "Zuerst kommt, wer etwas tut."],
			],
			"*Often* steht vor *watches*.",
		),
		type(
			"t2",
			"Tim liest an sechs von sieben Tagen. Ergänze: *Tim ___ reads in the evening.*",
			["usually"],
			"Sechs von sieben Tagen: *usually*, meistens.",
		),
		choice(
			"t3",
			"Jemand schreibt: *What’s your address? I’ll send you a gift!* Was tust du?",
			"I don’t answer. I tell my parents.",
			[
				["I send my address.", "Du weißt nicht, wer da schreibt."],
				["I send my phone number instead.", "Auch die Nummer bleibt geheim."],
			],
			"Adresse und Nummer gibst du Fremden nie.",
		),
		tap(
			"t4",
			"Ein Wort steht an der falschen Stelle. Tipp es an.",
			["He", "always", "is", "friendly", "online."],
			[1],
			"Bei *is* steht es dahinter: *He is always friendly.*",
		),
	],
	again: "Die Media Charter noch einmal lesen",
	jobs: [
		"Beschreibe, wie du Medien nutzt. Verwende drei Wörter wie *often* oder *never*.",
		"Dein Cousin hat sein erstes Handy. Gib ihm vier Tipps mit *should*.",
	],
	starts: ["I often …", "I sometimes …", "I never …", "Before bedtime I usually …"],
	card: "My phone sleeps in the kitchen now. I sleep better, too!",
};

const trips: StudioLesson = {
	id: "e5-trips-sights-uk",
	topic: "Ausflug: London und Cardiff Castle",
	picture: thames,
	explore: {
		kind: "finds",
		spots: [
			{ id: "ben", x: SIGHTS.ben[0], y: SIGHTS.ben[1], r: 46, label: "~Uhrturm", ask: "Big Ben", answer: "*Big Ben* ist der Name der großen Glocke. Der Turm heißt *Elizabeth Tower*." },
			{ id: "eye", x: SIGHTS.eye[0], y: SIGHTS.eye[1], r: 60, label: "~Riesenrad", ask: "London Eye", answer: "Das *London Eye* ist ein Riesenrad am Fluss." },
			{ id: "tower", x: SIGHTS.tower[0], y: SIGHTS.tower[1], r: 54, label: "~Festung", ask: "Tower of London", answer: "Der *Tower of London* ist eine alte Festung. Hier liegen die Kronjuwelen." },
			{ id: "bridge", x: SIGHTS.bridge[0], y: SIGHTS.bridge[1], r: 54, label: "~Brücke", ask: "Tower Bridge", answer: "Die *Tower Bridge* ist eine Klappbrücke." },
		],
	},
	finalLook: "ben eye tower bridge",
	hook: "Vier berühmte Orte an der Themse. Welche kennst du schon?",
	found: "Vorsicht bei zwei Namen: Der *Tower of London* ist eine Festung, die *Tower Bridge* eine Brücke.",
	pieces: [
		{
			kind: "text",
			title: "Tower of London",
			text: "Fast 1000 Jahre alt! Drinnen siehst du die *Crown Jewels*, draußen schwarze Raben.",
			chips: [[c("object", "the Crown Jewels", "Kronjuwelen"), c("subject", "ravens", "Raben")]],
		},
		{
			kind: "text",
			title: "Das Land der Burgen",
			text: "In Wales stehen Hunderte Burgen. *Cardiff Castle* liegt mitten in der Hauptstadt.",
			chips: [[c("place", "Wales", "Land"), c("subject", "Cardiff Castle"), c("subject", "Caernarfon Castle")]],
		},
		{
			kind: "text",
			title: "Ein Faltblatt lesen",
			text: "Such nur, was deine Familie wissen will.",
			chips: [
				[c("time", "opening hours", "wann?"), c("place", "getting there", "wie?")],
				[c("object", "what to see", "was?"), c("verb", "tip", "Tipp")],
			],
		},
		{
			kind: "text",
			title: "Letzter Einlass",
			text: "*Last admission at 16.30* heißt: Wer später kommt, darf nicht mehr hinein.",
			chips: [[c("time", "open: 09.00 – 17.30")], [c("time", "last admission: 16.30")]],
		},
	],
	rounds: [
		spot(
			"In Cardiff Castle",
			"Lies den Tipp und finde den Ort im Bild.",
			"0",
			[
				["keep", ...CASTLE.keep, "~Burgturm auf dem Hügel", 56],
				["wall", ...CASTLE.wall, "~Burgmauer", 50],
				["rooms", CASTLE.rooms[0], CASTLE.rooms[1] + 40, "~bunter Uhrturm", 56],
				["picnic", ...CASTLE.picnic, "~Picknick", 46],
				["raincoat", ...CASTLE.raincoat, "~gelbe Jacke auf der Bank", 46],
			],
			[
				["Climb the round Norman keep.", "keep", "*Climb* heißt hinaufsteigen. *Round* heißt rund."],
				["Walk along the castle wall.", "wall", "*Wall* ist die Mauer."],
				["Look at the colourful windows of the tower.", "rooms", "*Colourful* heißt bunt."],
				["Have a picnic in the park.", "picnic", "Such die Decke mit dem Korb."],
				["Don’t forget your raincoat!", "raincoat", "Damit wirst du bei Regen nicht nass."],
			],
			"Ein perfekter Tag in Cardiff, sogar bei Regen.",
			cardiff,
		),
		place(
			"boxes",
			"Zwei Ausflüge",
			"Welcher Hinweis gehört zu welchem Ziel?",
			[
				["lon", "*Tower of London*", "subject"],
				["car", "*Cardiff Castle*", "object"],
			],
			[
				["the Crown Jewels", "lon", "Die Kronjuwelen liegen in der Hauptstadt Englands."],
				["Tower Hill station", "lon", "Das ist eine Station der *Tube*."],
				["black ravens", "lon", "Die Raben wohnen in der Festung an der Themse."],
				["Bute Park", "car", "Der Park liegt hinter der Burg in Wales."],
				["an audio guide in Welsh", "car", "Wo spricht man Walisisch?"],
			],
			"Nichts verwechselt. Du könntest als Guide arbeiten.",
		),
		mark(
			"notes",
			"Was sagst du Oma und Opa?",
			"Sie fragen auf Deutsch: Wann ist Cardiff Castle offen, und was brauchen wir? Tipp drei Zeilen an.",
			[
				["Climb the Norman keep.", "Das ist eine Sehenswürdigkeit. Danach fragen sie nicht."],
				["Opening hours: 09.30 – 17.00", "Hier stehen die Öffnungszeiten.", true],
				["Explore the colourful rooms.", "Schön, aber nicht die Frage."],
				["Audio guides in German!", "Das hilft Oma und Opa sehr.", true],
				["Bring a raincoat.", "Das sollen sie mitnehmen.", true],
			],
			"Genau das wollten sie wissen. So geht Sprachmitteln: nur das Wichtige.",
		),
	],
	tips: [
		"Such im Faltblatt nach *What to see* bei *Trip A*.",
		"Such bei *Getting there*. *Hill* heißt Hügel.",
		"Such nach *last admission*.",
		"Such den Familientipp bei *Trip B*.",
	],
	transfer: [
		choice(
			"t1",
			"*Open 10.00 – 18.00, last admission 17.15.* Du kommst um 17.30 Uhr. Was passiert?",
			"~Ich komme nicht mehr hinein.",
			[
				["~Ich habe noch eine halbe Stunde.", "Schau auf den letzten Einlass."],
				["~Es ist schon geschlossen.", "Geschlossen wird erst um 18 Uhr."],
			],
			"Der letzte Einlass war um 17.15 Uhr.",
		),
		choice(
			"t2",
			"Welcher Satz stimmt?",
			"Tower Bridge goes over the Thames.",
			[
				["The Tower of London is a bridge.", "Das ist die Festung."],
				["The London Eye is a castle.", "Das ist ein Riesenrad."],
			],
			"Nur die *Tower Bridge* ist eine Brücke.",
		),
		type(
			"t3",
			"Ergänze: *Take the ___ to Tower Hill station.* (U-Bahn)",
			["Underground", "Tube"],
			"Die Londoner U-Bahn heißt *Underground* oder *Tube*.",
		),
		tap(
			"t4",
			"Deine Mutter fragt: Dürfen Hunde hinein? Tipp die Antwort an.",
			["The café is open all day.", "Children pay £5.", "Dogs must stay outside.", "Buses stop at the gate."],
			[2],
			"*Dogs must stay outside* heißt: Hunde müssen draußen bleiben.",
		),
	],
	again: "Das Faltblatt noch einmal lesen",
	jobs: ["Erkläre deinen Großeltern auf Deutsch, was es in Cardiff Castle gibt.", "London oder Cardiff? Wähle für deine Klasse und begründe es."],
	starts: ["~In Cardiff Castle können wir …", "~Die Burg ist offen von …", "~Wir sollen … mitnehmen."],
	card: "We climbed the castle in the rain. I love my raincoat!",
};

const plans: StudioLesson = {
	id: "e5-holiday-listening",
	topic: "Ferien am Meer: hören und erzählen",
	picture: holidays,
	explore: {
		kind: "slide",
		from: "letzte Woche",
		to: "nächste Woche",
		label: "Wann?",
		stops: [
			"Letzten Montag war Liam bei einer alten Mine. Es war windig.",
			"Letzten Freitag baute Liam am Strand eine Sandburg.",
			"Nächsten Samstag fährt Holly nach Brighton. Schau auf das Verb!",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Reise von letzter Woche zu nächster Woche. Was ändert sich am Verb?",
	found: "*Visited* ist vorbei. *We’re visiting* mit *next Saturday* ist ein fester Plan.",
	pieces: [
		{
			kind: "listen",
			title: "Zwei zurück aus den Ferien",
			text: "Liam war in Cornwall, Holly in Bristol. Hör zu: Wo gab es Sonne, und wohin fährt Holly?",
		},
		{
			kind: "text",
			title: "Schon vorbei",
			text: "*Last* oder *yesterday* zeigt: Es ist vorbei. Dann steht das Verb in der Vergangenheit.",
			look: "1",
			chips: [[c("time", "Last week"), c("subject", "we"), c("verb", "went"), c("place", "to Cornwall.")]],
		},
		{
			kind: "text",
			title: "Fest geplant",
			text: "*Next* oder *tomorrow* zeigt nach vorn. So klingt ein fester Plan.",
			look: "2",
			chips: [[c("time", "Next Saturday"), c("subject", "we"), c("verb", "’re visiting"), c("object", "my cousins.")]],
		},
		{
			kind: "text",
			title: "Nach Fahrplan",
			text: "Bei Bus und Zug hörst du oft die einfache Gegenwart, obwohl die Abfahrt erst kommt.",
			chips: [[c("subject", "Our coach"), c("verb", "leaves"), c("time", "at half past seven.")]],
		},
	],
	rounds: [
		spot(
			"Am Strand von St Ives",
			"Liam erzählt. Finde es im Bild.",
			"1",
			[
				["castle", ...BEACH.castle, "~Sandburg", 58],
				["crab", ...BEACH.crab, "~Krabbe im Felsbecken", 50],
				["sun", ...BEACH.sun, "~Sonne", 42],
				["sea", ...BEACH.sea, "~Meer", 46],
			],
			[
				["We built this on the beach.", "castle", "*Built* heißt gebaut. Was baut man aus Sand?"],
				["We looked for this animal in the rock pools.", "crab", "*Rock pools* sind Becken zwischen den Felsen."],
				["The water was freezing!", "sea", "*Freezing* heißt eiskalt. Wo ist hier viel Wasser?"],
				["It was there every day from Tuesday to Friday.", "sun", "Schau zum Himmel."],
			],
			"Du verstehst Liams Ferien ganz ohne Übersetzung.",
		),
		place(
			"boxes",
			"Vorbei oder geplant?",
			"Achte auf die Zeitwörter.",
			[
				["past", "vorbei", "subject"],
				["plan", "geplant", "time"],
			],
			[
				["Last summer we went to Spain.", "past", "*Last summer* war letzten Sommer."],
				["Yesterday I played golf.", "past", "*Yesterday* heißt gestern."],
				["Tomorrow our train leaves at 8.15.", "plan", "*Tomorrow* heißt morgen."],
				["Next week we’re visiting Grandma.", "plan", "*Next week* heißt nächste Woche."],
				["It was sunny on Monday.", "past", "*Was* ist die Vergangenheit von *is*."],
			],
			"Zeitwörter verraten dir alles.",
		),
		talk(
			"Holly fragt dich",
			"Erzähl von deinen Ferien. Sprich laut mit.",
			"holly",
			"leo",
			[
				["Hi! Did you have a good holiday?", [
					["Yes, it was brilliant, thanks!", "Freundlich und in der Vergangenheit.", true],
					["Yes, it is brilliant tomorrow.", "Holly fragt nach Ferien, die vorbei sind."],
				]],
				["Where did you go?", [
					["We went to the seaside.", "*Went* ist die Vergangenheit von *go*.", true],
					["We go to the seaside every year.", "Das ist eine Gewohnheit. Holly fragt nach diesen Ferien."],
				]],
				["What was the weather like?", [
					["It was sunny and warm.", "Du beschreibst das Wetter.", true],
					["I like the weather.", "Holly möchte wissen, *wie* es war."],
				]],
			],
			"Lucky you! See you at school.",
			"Ein echtes Gespräch über die Ferien. Stark!",
		),
	],
	tips: [
		"*Next Saturday*: Liegt das hinter dir oder vor dir?",
		"Hör auf Liams zweiten Satz: *Last week …*",
		"Holly spielt gern mit dem Ball.",
		"Hör auf Hollys letzten Satz: *at half past …*",
	],
	transfer: [
		choice(
			"t1",
			"*Our plane leaves tomorrow at six.* Wann fliegt das Flugzeug?",
			"~morgen",
			[
				["~gestern", "*Tomorrow* schaut nach vorn."],
				["~jeden Tag", "Lies das Zeitwort noch einmal."],
			],
			"*Tomorrow* heißt morgen.",
		),
		tap(
			"t2",
			"Tipp die Wörter an, die zeigen, dass es vorbei ist.",
			["We", "stayed", "in a cottage", "last week."],
			[1, 3],
			"*Stayed* und *last week* zeigen die Vergangenheit.",
		),
		choice(
			"t3",
			"Jemand fragt: *What was the weather like?* Was passt?",
			"It was windy.",
			[
				["I like wind.", "Du sollst das Wetter beschreiben."],
				["It’s at half past two.", "Das ist eine Uhrzeit."],
			],
			"*What was … like?* fragt: Wie war …?",
		),
		type(
			"t4",
			"Ergänze: *___ Saturday we’re going to the beach.* (nächsten)",
			["Next"],
			"*Next Saturday* ist nächsten Samstag.",
		),
	],
	again: "Das Gespräch noch einmal hören oder lesen",
	jobs: [
		"Erzähl von deinen letzten Ferien mit *went*, *stayed* und *played*.",
		"Vergleiche Liams und Hollys Ferien. Wohin fährt Holly am Samstag, und wann?",
	],
	starts: ["Last summer we went …", "We stayed …", "Every day I …", "The weather was …"],
	card: "The sea was freezing. Five minutes were enough for me!",
};

const postcard: StudioLesson = {
	id: "e5-holiday-postcard",
	topic: "Eine Postkarte aus Brighton",
	picture: cardParts,
	explore: {
		kind: "beats",
		calls: ["Anrede", "Was gerade passiert", "Was gestern war", "Gruß"],
		captions: [
			"*Dear Ben*, dann ein Komma.",
			"*Right now*: Holly schreibt, was sie in diesem Moment tut.",
			"*Yesterday*: Jetzt kommt die Vergangenheit.",
			"*See you!* Darunter steht der Name.",
		],
	},
	finalLook: "4",
	hook: "Hollys Karte an Ben ist noch leer. Füll sie Zeile für Zeile!",
	found: "Vier Teile, und fertig ist die Karte. Diesen Bauplan kannst du immer nehmen.",
	pieces: [
		{
			kind: "text",
			title: "Der Anfang",
			text: "Nach der Anrede steht ein Komma. Danach geht es groß weiter, anders als im Deutschen!",
			chips: [[c("object", "Dear Ben,")], [c("subject", "Greetings from Brighton!")]],
		},
		{
			kind: "text",
			title: "Jetzt gerade",
			text: "Was passiert in diesem Moment? Nimm *I’m* oder *we’re* und ein Verb mit *-ing*.",
			chips: [[c("time", "Right now"), c("subject", "I"), c("verb", "’m sitting"), c("place", "on the beach.")]],
		},
		{
			kind: "text",
			title: "Gestern",
			text: "Was du schon erlebt hast, steht in der Vergangenheit.",
			chips: [[c("time", "Yesterday"), c("subject", "we"), c("verb", "played"), c("object", "mini-golf.")]],
		},
		{
			kind: "text",
			title: "Der Schluss",
			text: "Beende die Karte freundlich. Dein Vorname steht darunter.",
			chips: [[c("object", "Wish you were here!")], [c("object", "See you soon,"), c("subject", "Holly")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Die zerschnittene Karte",
			"Leg die Teile in die richtige Reihenfolge.",
			[
				["s1", "1", "object"],
				["s2", "2", "place"],
				["s3", "3", "verb"],
				["s4", "4", "time"],
				["s5", "5", "subject"],
			],
			[
				["Dear Ben,", "s1", "Ganz oben steht, an wen du schreibst."],
				["Greetings from sunny Brighton!", "s2", "Zuerst sagst du, wo du bist."],
				["Right now I’m sitting on the beach.", "s3", "Dann kommt, was gerade passiert."],
				["Yesterday we visited the Royal Pavilion.", "s4", "Nach *right now* folgt der Tag davor."],
				["See you soon, Holly", "s5", "Gruß und Name stehen am Ende."],
			],
			"Die Karte ist wieder ganz und bereit für den Briefkasten.",
		),
		place(
			"boxes",
			"Gerade oder gestern?",
			"Schau auf die Verben.",
			[
				["now", "*Right now …*", "verb"],
				["yes", "*Yesterday …*", "time"],
			],
			[
				["we’re eating fish and chips.", "now", "*’re* und *-ing*: Es passiert gerade."],
				["I’m writing this card.", "now", "*’m* und *-ing*: Es passiert gerade."],
				["the sun is shining.", "now", "*Is* und *-ing*: Es passiert gerade."],
				["we walked along the pier.", "yes", "Die Endung *-ed* zeigt die Vergangenheit."],
				["Max won the game.", "yes", "*Won* ist die Vergangenheit von *win*."],
			],
			"Du hältst die Zeiten sicher auseinander.",
		),
		mixer(
			"Mach die Karte lebendig",
			"Ben soll das Meer fast riechen! Such die genaueren Sätze.",
			["1", "2", "3", "4"],
			[
				["Right now", [
					["we’re eating strawberry ice cream on the beach.", "Was, wo und mit Geschmack: Ben ist fast dabei.", true],
					["it is nice.", "Was ist schön? Ben sieht nichts vor sich."],
				]],
				["Yesterday", [
					["we played mini-golf and Max won.", "Eine kleine Geschichte in einem Satz.", true],
					["we did things.", "Welche Dinge? Erzähl es."],
				]],
				["The sun is shining,", [
					["but the sea is really cold.", "*But* verbindet zwei Gedanken.", true],
					["the sun is hot, the sun is there.", "Dreimal *sun* wird langweilig."],
				]],
			],
			"So eine Karte hängt man an den Kühlschrank.",
		),
	],
	tips: [
		"Im Englischen geht es nach dem Komma anders weiter als im Deutschen.",
		"Such auf der Karte das Wort vor *beach*.",
		"Such den Satz mit *Yesterday*.",
		"Such den Satz mit *mini-golf*.",
	],
	transfer: [
		choice(
			"t1",
			"Wie geht es nach *Hi Emma,* richtig weiter?",
			"We are in Wales.",
			[
				["we are in Wales.", "Schau auf den ersten Buchstaben."],
				["Wales in we are.", "Schau auf die Reihenfolge der Wörter."],
			],
			"Der erste Satz beginnt mit einem Großbuchstaben.",
		),
		tap(
			"t2",
			"Welcher Satz erzählt von gestern? Tipp ihn an.",
			["I’m sitting in a café.", "We climbed up to the castle.", "It’s raining.", "See you on Monday!"],
			[1],
			"*Climbed* endet auf *-ed*: Es ist vorbei.",
		),
		type(
			"t3",
			"Ergänze das Bindewort: *The water is cold, ___ we love it.* (aber)",
			["but"],
			"*But* heißt aber.",
		),
		choice(
			"t4",
			"Welcher Schluss passt zu einer Karte an die Großeltern?",
			"Lots of love, Mia",
			[
				["Yours, Form 5b", "Du schreibst doch als Enkelkind."],
				["Hello, Grandma", "So fängt eine Karte an."],
			],
			"*Lots of love* ist herzlich und passt zur Familie.",
		),
	],
	again: "Hollys Postkarte noch einmal lesen",
	jobs: [
		"Schreib eine Karte: Anrede, was du gerade tust, was gestern war, Gruß.",
		"Antworte Holly als Ben: Danke, dein Tag, eine Frage an Holly.",
	],
	starts: ["Dear …,", "Greetings from …", "Right now I’m …", "Yesterday we …", "See you soon, …"],
	ownText: true,
	card: "Wish you were here! The ice cream in Brighton is the best.",
};

export const LEISURE: StudioLesson[] = [sport, charity, media, trips, plans, postcard];
