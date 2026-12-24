// First stop, London: the British Isles, English around the world, the
// classroom, greetings, the word list and two vowels.
import {
	CAMP,
	CAPITALS,
	camp,
	dayRound,
	fourFriends,
	teacherSays,
	twoSounds,
	wordList,
} from "../scenes/london";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spell, spot, talk, tap, type } from "./make";

const isles: StudioLesson = {
	id: "e5m-british-isles",
	topic: "Länder und Hauptstädte",
	picture: fourFriends,
	explore: {
		kind: "finds",
		spots: [
			{ id: "maya", x: CAPITALS.london[0], y: CAPITALS.london[1], r: 38, label: "~Punkt im Südosten", ask: "London:", answer: "Maya wohnt in *London*. Das ist die Hauptstadt von *England*." },
			{ id: "callum", x: CAPITALS.edinburgh[0], y: CAPITALS.edinburgh[1], r: 38, label: "~Punkt im Norden", ask: "Edinburgh:", answer: "Callum wohnt in *Edinburgh*, der Hauptstadt von *Scotland*." },
			{ id: "megan", x: CAPITALS.cardiff[0], y: CAPITALS.cardiff[1], r: 38, label: "~Punkt im Südwesten", ask: "Cardiff:", answer: "Megan wohnt in *Cardiff*, der Hauptstadt von *Wales*." },
			{ id: "conor", x: CAPITALS.belfast[0], y: CAPITALS.belfast[1], r: 38, label: "~Punkt auf der linken Insel", ask: "Belfast:", answer: "Conor wohnt in *Belfast*, der Hauptstadt von *Northern Ireland*." },
		],
	},
	finalLook: "maya callum megan conor",
	hook: "Unsere Karte ist noch leer. Tipp auf die roten Punkte: Wer wohnt dort?",
	found: "Vier Kinder, vier Landesteile, vier Hauptstädte. Zusammen heißen sie *United Kingdom*, kurz *UK*.",
	pieces: [
		{
			kind: "text",
			title: "Die große Insel",
			text: "*Great Britain* ist die große Insel rechts. Darauf liegen drei Länder: *England*, *Scotland* und *Wales*.",
			look: "gb",
		},
		{
			kind: "text",
			title: "Plus Nordirland gleich UK",
			text: "*Northern Ireland* liegt auf der Nachbarinsel, im Nordosten. Mit ihm zusammen heißt das Land *United Kingdom*.",
			look: "uk",
		},
		{
			kind: "text",
			title: "Ein eigener Staat",
			text: "Der größere Teil der linken Insel ist die *Republic of Ireland*. Sie gehört nicht zum *UK*. Ihre Hauptstadt heißt *Dublin*.",
			look: "dublin",
		},
		{
			kind: "text",
			title: "Hauptstädte sagen",
			text: "*Capital* heißt Hauptstadt. Das Land kommt mit *of* dahinter.",
			chips: [[c("place", "London"), c("verb", "is"), c("subject", "the capital of"), c("place", "England.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Stadt und Land",
			"Lege jede Hauptstadt neben ihr Land.",
			[
				["en", "*England*", "subject"],
				["sc", "*Scotland*", "object"],
				["wa", "*Wales*", "place"],
				["ni", "*Northern Ireland*", "time"],
				["ie", "*Republic of Ireland*", "owner"],
			],
			[
				["London", "en", "Maya hat uns aus London gewinkt. In welchem Land war das?"],
				["Edinburgh", "sc", "Edinburgh liegt ganz im Norden der großen Insel."],
				["Cardiff", "wa", "Cardiff liegt am Meer, links von England."],
				["Belfast", "ni", "Belfast liegt auf der linken Insel, oben im Nordosten."],
				["Dublin", "ie", "Dublin gehört nicht zum *UK*."],
			],
			"Fünf Hauptstädte, fünf Länder: Alles passt!",
		),
		spot(
			"Wohin fährt der Bus?",
			"Lies den Auftrag und tipp auf die Stadt.",
			"0",
			[
				["london", ...CAPITALS.london, "~Punkt im Südosten", 40],
				["edinburgh", ...CAPITALS.edinburgh, "~Punkt im Norden", 40],
				["cardiff", ...CAPITALS.cardiff, "~Punkt im Südwesten", 34],
				["belfast", ...CAPITALS.belfast, "~Punkt oben auf der linken Insel", 28],
				["dublin", ...CAPITALS.dublin, "~Punkt in der Mitte der linken Insel", 28],
			],
			[
				["Drive to the capital of Wales.", "cardiff", "Wales liegt im Westen der großen Insel."],
				["Drive to the capital of Scotland.", "edinburgh", "Schottland ist der nördliche Teil der großen Insel."],
				["Visit Conor in Northern Ireland.", "belfast", "Nordirland ist der kleine Teil oben auf der linken Insel."],
				["Visit the capital of the Republic of Ireland.", "dublin", "Der Staat heißt *Republic of Ireland*. Such den Punkt unter Belfast."],
				["Drive home to London.", "london", "London liegt im Südosten der großen Insel."],
			],
			"Ziel erreicht! Du findest dich auf der Karte zurecht.",
		),
		mark(
			"text",
			"Steckbrief prüfen",
			"Im Steckbrief sind zwei Angaben falsch. Tipp sie an.",
			[
				["The UK has four parts.", "Stimmt: England, Schottland, Wales und Nordirland."],
				["London is in England.", "Stimmt, London ist sogar die Hauptstadt."],
				["Dublin is in the UK.", "Dublin liegt in der *Republic of Ireland*.", true],
				["Cardiff is in Wales.", "Stimmt, Megan wohnt dort."],
				["Belfast is in Scotland.", "Belfast liegt in *Northern Ireland*.", true],
				["Edinburgh is in Scotland.", "Stimmt, Callum wohnt dort."],
			],
			"Beide Fehler gefunden. Der Steckbrief stimmt wieder!",
		),
	],
	tips: [
		"Drei Länder liegen auf der großen Insel, eins auf der Nachbarinsel.",
		"Callum wohnt dort. Die Stadt beginnt mit E.",
		"Megan wohnt dort. Das Land beginnt mit W.",
	],
	slips: [
		"Die *Republic of Ireland* ist ein eigener Staat.",
		"London, Cardiff und Dublin sind Städte, keine Länder.",
	],
	transfer: [
		choice(
			"t1",
			"Conor sagt: *I live in Belfast.* Was stimmt?",
			"He lives in the United Kingdom.",
			[
				["He lives in Great Britain.", "*Great Britain* ist nur die große Insel. Belfast liegt auf der anderen."],
				["He lives in the Republic of Ireland.", "Dort ist Dublin die Hauptstadt."],
			],
			"Belfast liegt in *Northern Ireland*. Das gehört zum *United Kingdom*.",
		),
		tap(
			"t2",
			"Welche drei Länder liegen auf der Insel *Great Britain*?",
			["England", "Northern Ireland", "Scotland", "Republic of Ireland", "Wales"],
			[0, 2, 4],
			"*England*, *Scotland* und *Wales* teilen sich die große Insel.",
		),
		type(
			"t3",
			"Ergänze: *The ___ of the Republic of Ireland is Dublin.*",
			["capital", "capital city"],
			"*Capital* heißt Hauptstadt.",
		),
		choice(
			"t4",
			"Du fliegst nach Dublin. Bist du dann im *UK*?",
			"No, in the Republic of Ireland.",
			[
				["Yes, in Northern Ireland.", "In Nordirland liegt Belfast."],
				["Yes, in Great Britain.", "Dublin liegt gar nicht auf der großen Insel."],
			],
			"Dublin ist die Hauptstadt eines eigenen Staates.",
		),
	],
	again: "Den Steckbrief noch einmal lesen",
	jobs: [
		"Schreib drei Sätze über Großbritannien und seine Hauptstädte.",
		"Erkläre die Karte: vier Teile, vier Hauptstädte und die Republik Irland.",
	],
	starts: ["Great Britain has …", "London is the capital of …", "Edinburgh is …"],
	card: "Hello from London! It is the capital of England.",
};

const world: StudioLesson = {
	id: "e5m-world-language",
	topic: "Englisch als Weltsprache",
	picture: camp,
	explore: {
		kind: "finds",
		spots: [
			{ id: "mia", x: CAMP.mia[0], y: CAMP.mia[1], r: 62, label: "~Mia", ask: "Mia:", answer: "Mia kommt aus München. Sie lernt Englisch in der Schule." },
			{ id: "sam", x: CAMP.sam[0], y: CAMP.sam[1], r: 62, label: "~Sam", ask: "Sam:", answer: "Sam kommt aus Sydney in Australien. Zu Hause spricht er Englisch." },
			{ id: "kenji", x: CAMP.kenji[0], y: CAMP.kenji[1], r: 62, label: "~Kenji", ask: "Kenji:", answer: "Kenji kommt aus Tokio in Japan. Auch er lernt Englisch in der Schule." },
			{ id: "ball", x: CAMP.ball[0], y: CAMP.ball[1], r: 44, label: "~Fußball", ask: "Und alle zusammen?", answer: "*Let’s play!* Das verstehen alle drei." },
		],
	},
	finalLook: "mia sam kenji ball",
	hook: "Drei Kinder im Fußballcamp, drei Heimatstädte. Tipp sie an und dann auf den Ball!",
	found: "Kein Kind spricht Deutsch und Japanisch. Englisch verbindet sie trotzdem.",
	pieces: [
		{
			kind: "text",
			title: "Zu Hause Englisch",
			look: "sam",
			text: "In diesen Ländern sprechen viele Menschen von klein auf Englisch. Auch in Südafrika und Indien ist Englisch wichtig.",
			chips: [[c("place", "the UK"), c("place", "Ireland"), c("place", "Canada")], [c("place", "Australia"), c("place", "New Zealand")]],
		},
		{
			kind: "text",
			title: "In der Schule Englisch",
			look: "mia kenji",
			text: "Mia und Kenji lernen Englisch in der Schule. Weil das fast überall so ist, nennt man Englisch eine Weltsprache.",
			chips: [[c("subject", "English"), c("verb", "is"), c("object", "a world language.")]],
		},
		{
			kind: "text",
			title: "Wofür du es brauchst",
			text: "Englisch hilft dir auf Reisen, beim Sport, in Spielen und wenn du neue Freunde triffst.",
			chips: [[c("place", "holidays"), c("object", "sport"), c("object", "games"), c("subject", "friends")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Sprache zu Hause?",
			"Wo ist Englisch die Sprache der meisten Menschen? Sortiere die Länder.",
			[
				["yes", "meist Englisch", "subject"],
				["no", "andere Sprache", "owner"],
			],
			[
				["Australia", "yes", "Sam kommt aus Australien. Was spricht er zu Hause?"],
				["Ireland", "yes", "Dublin liegt in Irland. Dort spricht man meist Englisch."],
				["New Zealand", "yes", "Das ist der Nachbar von Australien."],
				["Japan", "no", "Kenji lernt Englisch erst in der Schule."],
				["Germany", "no", "Das ist Deutschland. Mia lernt Englisch in der Schule."],
				["Austria", "no", "Vorsicht, *Austria* ist Österreich, nicht Australien."],
			],
			"Alles sortiert. *Austria* und *Australia* verwechselst du nicht mehr!",
		),
		talk(
			"Neu im Camp",
			"Sam spricht dich an. Wähle die passende Antwort.",
			"sam",
			"mia",
			[
				["Hi! I’m Sam from Australia. Where are you from?", [
					["I’m from Munich in Germany.", "Du sagst, woher du kommst.", true],
					["I’m eleven years old.", "Das ist dein Alter. Sam fragt mit *Where* nach dem Ort."],
				]],
				["Do you speak English at home?", [
					["No, I learn it at school.", "So ist es: Zu Hause sprichst du eine andere Sprache.", true],
					["Yes, I come from Japan.", "Du kommst aus München. Sam fragt nach der Sprache."],
				]],
				["Do you want to play football with Kenji and me?", [
					["Yes, let’s play!", "Super, das Spiel kann beginnen.", true],
					["Good night, Sam!", "Gute Nacht sagst du erst vor dem Schlafen."],
				]],
			],
			"Great! Kenji, come here!",
			"Neue Freunde aus Sydney und Tokio, und das auf Englisch!",
		),
		mixer(
			"Warum Englisch?",
			"Baue drei richtige Sätze.",
			null,
			[
				["English is", [
					["a world language.", "Weltsprache heißt: Man spricht sie auf der ganzen Welt.", true],
					["a football team.", "Eine Sprache ist keine Mannschaft."],
				]],
				["People speak English", [
					["in many countries.", "*Countries* sind Länder.", true],
					["only in London.", "Denk an Sam aus Sydney."],
				]],
				["I need English", [
					["for games and holidays.", "In Spielen und im Urlaub hilft es dir.", true],
					["for my left shoe.", "Dein Schuh spricht leider keine Sprache."],
				]],
			],
			"Drei gute Gründe für diese Reise!",
		),
	],
	tips: [
		"Was haben alle drei gemeinsam, obwohl sie aus drei Ländern kommen?",
		"Das Land beginnt mit A und hat Kängurus.",
		"Gesucht ist das Wort für „Länder“. Es beginnt mit c.",
	],
	slips: [
		"Nur Sam spricht zu Hause Englisch, und er kommt aus Sydney.",
		"Kenji spricht Japanisch, Mia und Sam aber nicht.",
	],
	transfer: [
		choice(
			"t1",
			"Eine Schulklasse aus Italien trifft eine Klasse aus Bayern. Wie reden sie wohl miteinander?",
			"In English, their school language.",
			[
				["In Japanese.", "Japanisch lernt in beiden Klassen kaum jemand."],
				["They can’t talk.", "Beide Klassen lernen dieselbe Fremdsprache."],
			],
			"Englisch lernen beide Klassen. Darum passt es.",
		),
		tap(
			"t2",
			"Ein Teil stimmt nicht. Tipp ihn an.",
			["Kenji lives in Tokyo.", "He learns English at school.", "Tokyo is in Australia."],
			[2],
			"Tokio liegt in Japan. In Australien liegt Sydney.",
		),
		type(
			"t3",
			"Ergänze: *English is a world ___.*",
			["language"],
			"*Language* heißt Sprache.",
		),
		choice(
			"t4",
			"*Austria* heißt auf Deutsch …",
			"~Österreich",
			[
				["~Australien", "Australien hat in der Mitte ein *al*: *Australia*."],
				["~Ostdeutschland", "Es ist ein eigenes Land, ein Nachbar von Bayern."],
			],
			"*Austria* ist Österreich, *Australia* ist Australien.",
		),
	],
	again: "Die Geschichte vom Camp noch einmal lesen",
	jobs: [
		"Nenne drei Länder mit Englisch. Schreib dann, wofür du Englisch brauchst.",
		"Begrüße einen Gast aus Australien: Wer seid ihr, wo begegnet euch Englisch?",
	],
	starts: ["People speak English in …", "I need English for …", "Welcome to …"],
	card: "New friends from Sydney and Tokyo. We talk in English!",
};

const phrases: StudioLesson = {
	id: "e5m-classroom-phrases",
	topic: "Anweisungen im Unterricht",
	picture: teacherSays,
	explore: {
		kind: "beats",
		calls: ["*Open your books!*", "*Look at picture one.*", "*Listen to the text.*", "*Write three words.*", "Leo versteht ein Wort nicht"],
		captions: [
			"*Good morning, class!* Die Stunde beginnt.",
			"*Open your books at page ten.* Leo schlägt Seite 10 auf.",
			"*Look at picture one.* Jetzt schaut er auf Bild 1.",
			"*Listen!* Alle sind still und hören zu.",
			"*Write three words.* Leo schreibt drei Wörter.",
			"Er meldet sich: *Sorry, I don’t understand.*",
		],
	},
	finalLook: "5",
	hook: "Was macht Leo, wenn die Lehrerin etwas sagt? Gib ihm die Anweisungen!",
	found: "Schon das erste Wort verrät, was zu tun ist: *open, look, listen, write*.",
	pieces: [
		{ kind: "listen", title: "Hör in die Stunde hinein", text: "Hör zu und merk dir zwei Zahlen: die Seite und wie viele Wörter Leo schreiben soll." },
		{
			kind: "text",
			title: "Achte auf das Verb",
			look: "1",
			text: "Das Verb steht ganz vorn. Es sagt dir, was du tun sollst.",
			chips: [[c("verb", "Open"), c("object", "your books.")], [c("verb", "Listen"), c("object", "to the text.")], [c("verb", "Work"), c("object", "with a partner.")]],
		},
		{
			kind: "text",
			title: "Nachfragen ist erlaubt",
			text: "Etwas war zu schnell oder ein Wort ist neu? Frag höflich nach. Mit *please* klingt es freundlich.",
			chips: [[c("subject", "Sorry, I don’t understand.")], [c("helper", "Can you repeat that, please?")], [c("object", "What does that mean?")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Welches Verb passt?",
			"Ergänze die Anweisungen.",
			[
				["open", "… *your books at page ten.*", "verb"],
				["listen", "… *to the text.*", "time"],
				["write", "… *three words.*", "object"],
				["raise", "… *your hand.*", "owner"],
			],
			[
				["Open", "open", "*Open* heißt öffnen oder aufschlagen."],
				["Listen", "listen", "*Listen* heißt zuhören. Danach steht *to*."],
				["Write", "write", "*Write* heißt schreiben. Was kann man schreiben?"],
				["Raise", "raise", "*Raise your hand* heißt: Melde dich."],
			],
			"Vier Anweisungen, vier Verben. Du verstehst sofort, was zu tun ist.",
		),
		talk(
			"Bitte noch einmal!",
			"Mrs Taylor erklärt etwas. Antworte höflich.",
			"taylor",
			"leo",
			[
				["Open your books at page … (es klingelt laut)", [
					["Can you repeat that, please?", "Höflich gefragt, und schon hörst du die Seite noch einmal.", true],
					["Open your book!", "Das ist selbst eine Anweisung. Du möchtest etwas fragen."],
				]],
				["Of course: page ten. Now look at the timetable.", [
					["Excuse me, what does ‘timetable’ mean?", "So fragst du nach einem neuen Wort.", true],
					["Goodbye, Mrs Taylor.", "Die Stunde ist noch nicht vorbei."],
				]],
				["It means ‘Stundenplan’.", [
					["Thank you very much!", "Ein Dank passt immer.", true],
					["Sorry, I don’t understand.", "Die Erklärung war doch klar: Stundenplan."],
				]],
			],
			"You’re welcome, Leo!",
			"Du hast zweimal gut nachgefragt.",
		),
		mark(
			"chat",
			"Was soll die Klasse tun?",
			"Tipp nur auf die drei Anweisungen.",
			[
				["Good morning, class!", "Das ist eine Begrüßung."],
				["Please sit down.", "Eine Anweisung: Setzt euch bitte.", true],
				["The book is blue.", "Das beschreibt nur das Buch."],
				["Work with a partner.", "Eine Anweisung: Arbeitet zu zweit.", true],
				["What does this mean?", "Das ist eine Frage."],
				["Close your books.", "Eine Anweisung: Macht die Bücher zu.", true],
			],
			"Richtig: *sit down, work, close*. Das Verb zeigt es dir.",
		),
	],
	tips: [
		"Welcher Satz bittet mit *please* um etwas?",
		"Es ist eine runde Zahl nach neun.",
		"Es sind mehr als zwei und weniger als vier.",
	],
	slips: [
		"So gibt die Lehrkraft eine Anweisung. Du möchtest aber etwas fragen.",
		"Das heißt: Schaut an die Tafel! Eine Bitte ist es nicht.",
	],
	transfer: [
		choice(
			"t1",
			"Du kennst das Wort *ruler* nicht. Was fragst du?",
			"What does ‘ruler’ mean?",
			[
				["Where does ‘ruler’ live?", "Du möchtest keine Adresse wissen."],
				["How old is ‘ruler’?", "So fragst du nach dem Alter."],
			],
			"*What does … mean?* heißt: Was bedeutet …?",
		),
		tap(
			"t2",
			"Welche zwei Sätze sagt eher ein Kind als die Lehrkraft?",
			["Open your books, please.", "Sorry, I don’t understand.", "Write the date.", "Can you say that again, please?"],
			[1, 3],
			"Beide Sätze bitten um Hilfe.",
		),
		type(
			"t3",
			"Ergänze das Gegenteil von *open*: *Please ___ the window, it is cold.*",
			["close", "shut"],
			"*Open* heißt öffnen, *close* heißt schließen.",
		),
	],
	again: "Die Ansage noch einmal lesen",
	jobs: [
		"Sprich drei Anweisungen laut. Schreib sie auf, dazu eine höfliche Nachfrage.",
		"Spielt zu zweit: drei Aufträge, eine Nachfrage und ein Dank.",
	],
	starts: ["Please open …", "Listen …", "Excuse me, …"],
	card: "Open your book at page ten and say: Good morning, class!",
};

const greetings: StudioLesson = {
	id: "e5m-greetings-politeness",
	topic: "Begrüßen und danken",
	picture: dayRound,
	explore: {
		kind: "slide",
		from: "morgens",
		to: "nachts",
		label: "Tageszeit",
		stops: [
			"Viertel vor acht: *Good morning!*",
			"Halb drei am Nachmittag: *Good afternoon!*",
			"Halb sieben am Abend: *Good evening!*",
			"Neun Uhr, Leo geht schlafen: *Good night!*",
		],
		goal: 3,
	},
	finalLook: "1",
	hook: "Schieb die Zeit weiter! Wie grüßt Mrs Taylor am Morgen, wie am Abend?",
	found: "Der Gruß richtet sich nach der Uhr. *Good night* sagst du erst vor dem Schlafen.",
	pieces: [
		{
			kind: "text",
			title: "Wen begrüßt du?",
			look: "0",
			text: "Erwachsene begrüßt du passend zur Tageszeit. Zu Freunden sagst du einfach *Hello* oder *Hi*.",
			chips: [[c("time", "Good morning, Mrs Baker!")], [c("subject", "Hi, Ben!")]],
		},
		{
			kind: "text",
			title: "Stell dich vor",
			text: "Sag deinen Namen und woher du kommst. Dann freust du dich über die Begegnung.",
			chips: [[c("subject", "I’m Lukas.")], [c("place", "I come from Munich.")], [c("verb", "Nice to meet you!")]],
		},
		{
			kind: "text",
			title: "Wie geht’s?",
			look: "2",
			text: "Auf die Frage *How are you?* antwortest du kurz und fragst gleich zurück.",
			chips: [[c("verb", "How are you?", "Frage")], [c("subject", "I’m fine, thanks. And you?", "Antwort")]],
		},
		{
			kind: "text",
			title: "Danke und bitte",
			text: "Auf *Thank you* antwortet man mit *You’re welcome* oder *Not at all*. Beides heißt „gern geschehen“.",
			chips: [[c("object", "Thank you!"), c("owner", "You’re welcome!")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Wie spät ist es?",
			"Lege den passenden Gruß neben die Uhrzeit.",
			[
				["am", "9 Uhr morgens", "time"],
				["pm", "15 Uhr", "object"],
				["ev", "19 Uhr", "owner"],
				["ni", "im Bett", "subject"],
			],
			[
				["Good morning!", "am", "*Morning* heißt Morgen."],
				["Good afternoon!", "pm", "*Noon* ist Mittag, *after* heißt nach."],
				["Good evening!", "ev", "*Evening* heißt Abend."],
				["Good night!", "ni", "So verabschiedest du dich vor dem Schlafen."],
			],
			"Vier Grüße für einen ganzen Tag!",
		),
		talk(
			"Ankunft bei Mrs Taylor",
			"Es ist drei Uhr nachmittags. Antworte höflich.",
			"taylor",
			"leo",
			[
				["Good afternoon! What’s your name?", [
					["Good afternoon! I’m Leo.", "Höflich gegrüßt und den Namen genannt.", true],
					["Good night! I’m Leo.", "Um drei Uhr geht noch niemand schlafen."],
				]],
				["Where do you come from, Leo?", [
					["I come from Munich.", "Damit sagst du, woher du kommst.", true],
					["I’m fine, thanks.", "Das passt zu *How are you?*"],
				]],
				["Nice to meet you!", [
					["Nice to meet you too!", "*Too* heißt auch.", true],
					["Not at all!", "Das antwortest du, wenn dir jemand dankt."],
				]],
				["Here is your room key.", [
					["Thank you very much!", "Für den Schlüssel bedankst du dich.", true],
					["You’re welcome!", "Das sagt der, der etwas gibt."],
				]],
			],
			"You’re welcome, Leo!",
			"Ein perfekter erster Eindruck!",
		),
		place(
			"boxes",
			"Freundin oder Lehrer?",
			"Was sagst du zu wem?",
			[
				["friend", "zu deiner Freundin Chloe", "subject"],
				["teacher", "zu deinem Lehrer Mr Hall", "time"],
			],
			[
				["Hi, Chloe!", "friend", "*Hi* sagt man unter Freunden."],
				["Bye, see you soon!", "friend", "Das klingt locker, also unter Freunden."],
				["Hey, how are you?", "friend", "*Hey* ist sehr locker."],
				["Good morning, Mr Hall.", "teacher", "Der Name verrät es."],
				["Goodbye, Mr Hall.", "teacher", "*Goodbye* ist die höfliche Verabschiedung."],
			],
			"Du triffst für jeden den richtigen Ton.",
		),
	],
	tips: [
		"Gesucht ist das englische „Gern geschehen“.",
		"Du kannst „ich komme“ oder „ich bin“ sagen.",
		"Welche Tageszeit ist um neun Uhr früh?",
	],
	slips: [
		"So grüßt du am Nachmittag.",
		"Damit fragst du nach dem Alter.",
	],
	transfer: [
		choice(
			"t1",
			"Du triffst um 19 Uhr die Eltern deines Austauschpartners. Was sagst du?",
			"Good evening! Nice to meet you.",
			[
				["Hey! What’s up?", "Das ist zu locker für Erwachsene, die du nicht kennst."],
				["Good night! See you.", "*Good night* sagst du vor dem Schlafengehen."],
			],
			"Um 19 Uhr passt *Good evening*.",
		),
		type(
			"t2",
			"Ergänze die Gegenfrage: *I’m fine, thanks. And ___?*",
			["you"],
			"*And you?* heißt: Und dir?",
		),
		tap(
			"t3",
			"Ein Satz passt nicht in dieses Gespräch am Morgen. Tipp ihn an.",
			["Good morning, Mrs Baker!", "I’m Lukas from Munich.", "Good evening!", "Nice to meet you!"],
			[2],
			"Am Morgen sagt niemand *Good evening*.",
		),
		type(
			"t4",
			"Jemand sagt: *Thanks for your help!* Ergänze die Antwort: *Not at ___!*",
			["all"],
			"*Not at all* heißt „gern geschehen“.",
		),
	],
	again: "Das Gespräch in London noch einmal lesen",
	jobs: [
		"Sprich eine Begrüßung mit einer Lehrkraft in England und schreib sie auf.",
		"Begrüße erst eine Freundin, dann ihre Eltern. Schreib beide Anfänge auf.",
	],
	starts: ["Good afternoon, …", "My name is …", "I come from …", "Nice to …"],
	card: "Good afternoon from London! Nice to meet you!",
};

const wordbook: StudioLesson = {
	id: "e5m-wordbook-grammar-terms",
	topic: "Wörterliste und Fachbegriffe",
	picture: wordList,
	explore: {
		kind: "choose",
		options: [
			{ text: "book", say: "[n] steht für *noun*, das Nomen. Ein Ding: Buch." },
			{ text: "green", say: "[adj] steht für *adjective*, das Adjektiv: grün." },
			{ text: "listen", say: "[v] steht für *verb*, das Verb. Man tut etwas: zuhören." },
			{ text: "we", say: "[pron] steht für *pronoun*, das Pronomen: wir." },
			{ text: "under", say: "[prep] steht für *preposition*, die Präposition: unter dem Tisch." },
			{ text: "twelve", say: "*Number* ist ein Zahlwort: zwölf." },
		],
	},
	finalLook: "3",
	hook: "Hinter jedem Wort steht eine Abkürzung. Schlag Wörter nach und finde heraus, was sie bedeutet!",
	found: "Die Abkürzung sagt dir, welche Art von Wort es ist. So benutzt du es richtig.",
	pieces: [
		{
			kind: "text",
			title: "Sechs Wortarten",
			text: "In deinem Englischbuch steht hinten eine *word list*. Diese Fachwörter begegnen dir dort.",
			chips: [
				[c("subject", "noun", "Nomen"), c("verb", "verb", "Verb"), c("place", "adjective", "Adjektiv")],
				[c("owner", "pronoun", "Pronomen"), c("object", "preposition", "Präposition"), c("time", "number", "Zahl")],
			],
		},
		{
			kind: "text",
			title: "Eins oder viele",
			look: "1",
			text: "*Singular* ist die Einzahl, *plural* die Mehrzahl.",
			chips: [[c("subject", "one book", "singular"), c("subject", "two books", "plural")]],
		},
		{
			kind: "text",
			title: "Heute oder gestern",
			text: "*Simple present* ist die einfache Gegenwart, *simple past* die einfache Vergangenheit.",
			chips: [[c("verb", "I listen", "simple present"), c("verb", "I listened", "simple past")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welche Wortart?",
			"Sortiere die Wörter.",
			[
				["n", "*noun*", "subject"],
				["v", "*verb*", "verb"],
				["adj", "*adjective*", "place"],
			],
			[
				["school", "n", "*School* kannst du anfassen und sehen: die Schule."],
				["friend", "n", "Freund oder Freundin: eine Person."],
				["read", "v", "Lesen ist etwas, das man tut."],
				["play", "v", "Spielen ist etwas, das man tut."],
				["happy", "adj", "*Happy* beschreibt, wie jemand ist: glücklich."],
				["small", "adj", "*Small* beschreibt, wie etwas ist: klein."],
			],
			"Nomen, Verb, Adjektiv: Du erkennst sie sofort.",
		),
		place(
			"rows",
			"Fachbegriff und Beispiel",
			"Lege zu jedem Begriff das passende Beispiel.",
			[
				["pron", "*pronoun*", "owner"],
				["prep", "*preposition*", "object"],
				["num", "*number*", "time"],
				["pl", "*plural*", "subject"],
				["past", "*simple past*", "verb"],
			],
			[
				["they", "pron", "*They* steht für mehrere Personen oder Dinge."],
				["behind", "prep", "*Behind* sagt, wo etwas ist: hinter."],
				["seven", "num", "Sieben ist eine Zahl."],
				["children", "pl", "*Children* sind mehrere Kinder."],
				["walked", "past", "Das *-ed* zeigt: Es war früher."],
			],
			"Fünf Begriffe, fünf Beispiele. Stark!",
		),
		mark(
			"text",
			"Verben finden",
			"In diesem Text stecken drei Verben. Tipp sie an.",
			[
				["We", "*We* ist ein *pronoun*."],
				["open", "Öffnen: Das tut man.", true],
				["the green", "*Green* ist ein *adjective*."],
				["books.", "*Books* ist ein *noun* im *plural*."],
				["Mia", "Ein Name ist ein *noun*."],
				["reads", "Lesen: Das tut man.", true],
				["and Leo", "Auch Leo ist ein *noun*."],
				["listens.", "Zuhören: Das tut man.", true],
			],
			"*Open, reads, listens*: Alle Verben gefunden.",
		),
	],
	tips: [
		"Diese Wörter sagen, wie etwas ist.",
		"Es ist etwas, das man tut. Das Wort ist im Deutschen fast gleich.",
		"Mehr als ein Buch: Einzahl oder Mehrzahl?",
	],
	slips: [
		"Präpositionen sind Wörter wie *under* und *behind*.",
		"*Plural* heißt Mehrzahl. Das ist keine Wortart.",
	],
	transfer: [
		choice(
			"t1",
			"In der Liste steht *walk [v]* und *walk [n]*. Was bedeutet *[n]* hier?",
			"~der Spaziergang",
			[
				["~spazieren gehen", "Das tut man. Es ist also das Verb."],
				["~langsam", "Das wäre ein Adjektiv."],
			],
			"*[n]* ist ein Nomen: der Spaziergang.",
		),
		tap(
			"t2",
			"Welche zwei Wörter stehen im *plural*?",
			["cat", "stories", "book", "children", "child"],
			[1, 3],
			"*Stories* sind Geschichten, *children* sind Kinder.",
		),
		type(
			"t3",
			"Wie heißt das Fachwort? *Big, warm* und *yellow* sind ___s.",
			["adjective", "adjectives"],
			"*Adjectives* beschreiben, wie etwas ist.",
		),
		choice(
			"t4",
			"*Yesterday we played.* Welche Zeitform ist das?",
			"simple past",
			[
				["simple present", "*Yesterday* heißt gestern."],
				["plural", "*Plural* ist die Mehrzahl, keine Zeitform."],
			],
			"*Yesterday* und *-ed* zeigen die Vergangenheit.",
		),
	],
	again: "Die Einträge noch einmal lesen",
	jobs: [
		"Ordne sechs Wörter den Fachbegriffen zu: *school, read, big, they, behind, seven*.",
		"Erkläre auf Deutsch mit Beispielen: *singular* und *plural*, *simple present* und *simple past*.",
	],
	starts: ["school = noun", "read = …", "big = …"],
	card: "Look it up! Green is an adjective, listen is a verb.",
};

const sounds: StudioLesson = {
	id: "e5m-sounds-ipa",
	topic: "Laute und Lautschrift",
	picture: twoSounds,
	explore: {
		kind: "choose",
		options: [
			{ text: "sheep", say: "/iː/ ist lang. Zieh die Lippen breit wie beim Lächeln." },
			{ text: "friend", say: "/e/ ist kurz. Der Mund geht ein Stück auf." },
			{ text: "meal", say: "Andere Buchstaben, gleicher Laut: wieder das lange /iː/." },
			{ text: "pen", say: "Wieder das kurze /e/, wie in *friend*." },
		],
	},
	finalLook: "1",
	hook: "Zwei Laute, zwei Münder. Wähle ein Wort und mach den Mund nach!",
	found: "*Sheep* und *meal* klingen gleich, sehen aber verschieden aus. Die Lautschrift zeigt dir den Klang.",
	pieces: [
		{ kind: "listen", title: "Hör auf die Vokale", text: "Hör zu und sprich leise mit. Wo hörst du das lange /iː/, wo das kurze /e/?" },
		{
			kind: "text",
			title: "Schreibung täuscht",
			look: "3",
			text: "*Field* und *friend* haben beide *ie*, klingen aber verschieden. *Sheep* und *meal* schreibst du verschieden, sie klingen aber gleich.",
			chips: [[c("subject", "field /iː/"), c("owner", "friend /e/")], [c("subject", "sheep /iː/"), c("subject", "meal /iː/")]],
		},
		{
			kind: "text",
			title: "Wörter verbinden",
			text: "Beim Sprechen fließen Wörter zusammen. Aus drei Wörtern wird fast eins.",
			chips: [[c("verb", "Not"), c("verb", "at"), c("verb", "all!")], [c("verb", "Not_at_all!", "so klingt es")]],
		},
		{
			kind: "text",
			title: "Rauf oder runter?",
			text: "Bei Ja-Nein-Fragen geht die Stimme am Ende oft nach oben. Bei Aussagen fällt sie.",
			chips: [[c("time", "Is she here? ↗")], [c("place", "Yes, she is. ↘")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Lang oder kurz?",
			"Sprich jedes Wort laut und lege es ab.",
			[
				["long", "/iː/ lang", "subject"],
				["short", "/e/ kurz", "owner"],
			],
			[
				["green", "long", "*Green* reimt sich auf *seen*. Zieh die Lippen breit."],
				["three", "long", "Das *ee* klingt lang."],
				["field", "long", "*Field* klingt wie „fiehld“."],
				["bed", "short", "*Bed* klingt kurz wie „Bett“."],
				["friend", "short", "Trotz *ie* klingt es kurz: „frend“."],
				["ten", "short", "*Ten* klingt kurz wie „Tenne“."],
			],
			"Du hörst den Unterschied!",
		),
		mark(
			"letters",
			"Wo steckt das lange /iː/?",
			"Tipp die Buchstaben an, die wie /iː/ klingen.",
			spell([
				["sh[ee]p", "*ee* klingt wie /iː/.", "Dieser Buchstabe ist ein Konsonant."],
				["m[ea]l", "*ea* klingt hier wie /iː/.", "Das ist ein Konsonant. Such die Vokale."],
				["f[ie]ld", "*ie* klingt hier wie /iː/.", "Das ist ein Konsonant. Such die Vokale."],
			]),
			"Drei Schreibweisen für einen Laut: *ee, ea, ie*.",
		),
		mixer(
			"Welches Wort klingt gleich?",
			"Finde das Wort mit demselben Vokal.",
			null,
			[
				["meal /iː/ sounds like", [
					["sheep", "Beide haben das lange /iː/.", true],
					["bed", "*Bed* hat das kurze /e/."],
				]],
				["friend /e/ sounds like", [
					["desk", "Beide haben das kurze /e/.", true],
					["field", "Gleiche Buchstaben, aber ein anderer Laut."],
				]],
				["three /iː/ sounds like", [
					["green", "Beide haben ein langes /iː/.", true],
					["ten", "*Ten* hat das kurze /e/."],
				]],
			],
			"Dein Ohr ist besser als jede Schreibweise.",
		),
	],
	tips: [
		"Sprich alle Wörter laut. Bei welchen zweien bleibt der Mund breit?",
		"Das Tier macht „bäh“ und gibt Wolle.",
		"Drei kurze Wörter. Das erste ist *Not*.",
	],
	slips: [
		"*Field* ist lang, *friend* ist kurz, trotz der gleichen Buchstaben.",
		"*Friend* hat das kurze /e/.",
	],
	transfer: [
		choice(
			"t1",
			"Du kennst *beach* nicht, siehst aber /biːtʃ/. Wie klingt der Vokal?",
			"~lang, wie in „sheep“",
			[
				["~kurz, wie in „bed“", "Der Doppelpunkt in der Lautschrift bedeutet: lang."],
				["~wie im deutschen „Bach“", "Schau auf die Lautschrift, nicht auf die Buchstaben."],
			],
			"/iː/ ist immer das lange „ieh“.",
		),
		tap(
			"t2",
			"Welche zwei Wörter haben das kurze /e/?",
			["tree", "pen", "meal", "friend", "green"],
			[1, 3],
			"*Pen* und *friend* haben das kurze /e/.",
		),
		choice(
			"t3",
			"Bei welchem Satz geht die Stimme am Ende eher nach oben?",
			"Is she here?",
			[
				["She is here.", "Das ist eine Aussage. Die Stimme fällt."],
				["Thank you very much.", "Hier fällt die Stimme am Ende."],
			],
			"Eine Ja-Nein-Frage steigt oft am Ende.",
		),
		type(
			"t4",
			"Welches Tier auf dem *field* reimt sich auf *sleep*?",
			["sheep", "the sheep", "a sheep"],
			"*Sheep* und *sleep* haben beide das lange /iː/.",
		),
	],
	again: "Den Hörtext noch einmal lesen",
	jobs: [
		"Sprich den Hörtext nach. Schreib drei Wortpaare mit gleichem Laut auf.",
		"Schreib einen Dialog mit zwei /iː/-Wörtern, zwei /e/-Wörtern und *Not at all*.",
	],
	starts: ["Long /iː/: sheep, …", "Short /e/: friend, …"],
	card: "Three green sheep! Say it with a big smile.",
};

export const WORLD = [isles, world, phrases, greetings, wordbook, sounds];
