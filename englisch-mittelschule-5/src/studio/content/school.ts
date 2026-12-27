// Third stop, Leeds: a day at Oakwood School, the clock, the way to school,
// a profile, a word web and a poster in a shop window.
import {
	clockFace,
	FORM,
	forSale,
	LINES,
	mindMap,
	profileCard,
	schoolDay,
	timetable,
	wayChart,
} from "../scenes/leeds";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, spot, tap, type } from "./make";

const day: StudioLesson = {
	id: "e5m-school-day-listening",
	topic: "Ein Schultag in Leeds",
	picture: schoolDay,
	explore: {
		kind: "beats",
		calls: ["Zum Unterricht", "In die Pause", "Zum Mittagessen"],
		captions: [
			"Neun Uhr, die Glocke läutet. Alle tragen blaue Pullover und schwarze Hosen.",
			"Vor der Pause: *Maths and Art*. Mrs Patel ist die Klassenlehrerin.",
			"*Break!* Jetzt ist Zeit zum Spielen.",
			"Halb eins: heiße Nudeln in der *school canteen*.",
		],
	},
	finalLook: "3",
	hook: "Ding-dong! Begleite eine Klasse in Leeds. Was ist anders als bei dir?",
	found: "Schuluniform, Beginn um neun und Mittagessen in der *canteen*. Das hörst du gleich im Bericht.",
	pieces: [
		{ kind: "listen", title: "Der Bericht aus Leeds", text: "Hör zu und merk dir zwei Uhrzeiten: Wann beginnt die Schule, wann gibt es Essen?" },
		{
			kind: "text",
			title: "Ruhe bei Nebengeräuschen",
			look: "0",
			text: "In Hörtexten klingelt es manchmal oder jemand redet dazwischen. Warte kurz und achte dann wieder auf Zahlen, Namen und Orte.",
			chips: [[c("time", "nine o’clock"), c("subject", "Mrs Patel"), c("place", "school canteen")]],
		},
		{
			kind: "text",
			title: "Wörter für die Schule",
			look: "1",
			text: "Diese Wörter helfen dir, wenn jemand von seiner Schule erzählt.",
			chips: [
				[c("subject", "teacher", "Lehrkraft"), c("subject", "classmate", "Mitschüler")],
				[c("place", "classroom", "Klassenzimmer"), c("place", "canteen", "Mensa")],
				[c("object", "school uniform", "Schuluniform")],
			],
		},
	],
	rounds: [
		place(
			"steps",
			"Der Vormittag",
			"Bringe den Schultag in die richtige Reihenfolge.",
			[
				["s1", "zuerst", "time"],
				["s2", "dann", "time"],
				["s3", "danach", "time"],
				["s4", "zuletzt", "time"],
			],
			[
				["The bell rings at nine o’clock.", "s1", "Mit der Glocke fängt alles an."],
				["They have Maths and Art.", "s2", "Der Unterricht kommt vor der Pause."],
				["They have a break.", "s3", "Die Pause liegt zwischen Unterricht und Essen."],
				["They eat pasta in the canteen.", "s4", "Um halb eins gibt es Mittagessen."],
			],
			"Der Schultag in Leeds steht.",
		),
		mark(
			"notes",
			"Notizen prüfen",
			"Mia hat beim Hören mitgeschrieben. Zwei Notizen sind falsch. Tipp sie an.",
			[
				["school: Oakwood School", "Stimmt, so heißt die Schule."],
				["start: eight o’clock", "Die Schule beginnt um neun.", true],
				["jumper: blue", "Stimmt, der Pullover ist blau."],
				["trousers: black", "Stimmt, die Hose ist schwarz."],
				["lunch: cold pizza", "Es gibt heiße Nudeln: *hot pasta*.", true],
				["teacher: Mrs Patel", "Stimmt, sie ist die Klassenlehrerin."],
			],
			"Zwei Fehler gefunden. Jetzt stimmen die Notizen.",
		),
		place(
			"boxes",
			"Wer, wo oder was?",
			"Sortiere die Wörter aus dem Bericht.",
			[
				["who", "Personen", "subject"],
				["where", "Orte", "place"],
				["what", "Fächer", "object"],
			],
			[
				["form teacher", "who", "*Form teacher* ist die Klassenlehrkraft."],
				["classmates", "who", "*Classmates* sind die Kinder deiner Klasse."],
				["canteen", "where", "In der *canteen* isst man."],
				["classroom", "where", "*Classroom* ist das Klassenzimmer."],
				["Maths", "what", "*Maths* ist Mathematik."],
				["Art", "what", "*Art* ist Kunst."],
			],
			"Mit diesen Wörtern verstehst du jeden Bericht über die Schule.",
		),
	],
	tips: [
		"Hör auf das Wort nach *in the school …*",
		"Es ist eine Stunde später, als viele Schulen in Bayern beginnen.",
		"Ihr Name beginnt mit P.",
	],
	slips: [
		"Von einem Bus ist im Bericht keine Rede.",
		"Die Schule liegt in Leeds, also in England.",
	],
	bonus: [
		choice(
			"t1",
			"Im Hörtext klingelt plötzlich ein Handy. Was machst du?",
			"~Ruhig bleiben und auf das nächste bekannte Wort achten.",
			[
				["~Sofort aufhören zu hören.", "Dann verpasst du den Rest."],
				["~Jedes Geräusch aufschreiben.", "Wichtig sind Zahlen, Namen und Orte."],
			],
			"Nebengeräusche stören nur kurz: Ruhig bleiben und auf das nächste bekannte Wort achten hilft dir weiter.",
		),
		tap(
			"t2",
			"Was ist an Oakwood School anders als an den meisten Schulen in Bayern? Tipp zwei Dinge an.",
			["They wear a uniform.", "They have a break.", "Lessons start at nine.", "They learn Maths."],
			[0, 2],
			"*They wear a uniform.* und *Lessons start at nine.* sind anders als an den meisten Schulen in Bayern (Pause und Mathe gibt es auch bei dir).",
		),
	],
	again: "Den Bericht noch einmal lesen",
	jobs: [
		"Vergleiche Oakwood School mit deiner Schule in drei Sätzen.",
		"Stell deine Klasse und deine Schule den Kindern in Leeds vor.",
	],
	starts: ["Oakwood School starts at …", "My school starts at …", "Our form teacher is …"],
	card: "Ding-dong! Hot pasta at half past twelve. Yummy!",
};

const clock: StudioLesson = {
	id: "e5m-timetable-clock",
	topic: "Uhrzeit und Stundenplan",
	picture: clockFace,
	explore: {
		kind: "slide",
		from: "9 Uhr",
		to: "10 Uhr",
		label: "Uhrzeit",
		stops: [
			"Neun Uhr: *nine o’clock*.",
			"Viertel nach neun: *quarter past nine*.",
			"Halb zehn: *half past nine*. Englisch sagt „halb nach neun“!",
			"Viertel vor zehn: *quarter to ten*. Jetzt zählt schon die nächste Stunde.",
			"Zehn Uhr: *ten o’clock*.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Schieb den Zeiger von neun bis zehn. Wann springt das Wort von *past* zu *to*?",
	found: "Bis halb heißt es *past*, danach *to*. Halb zehn ist *half past nine*.",
	pieces: [
		{
			kind: "text",
			title: "Zwei Hälften der Uhr",
			look: "1",
			text: "Rechts auf der Uhr sagst du *past*, also nach. Links sagst du *to*, also vor.",
			chips: [[c("time", "quarter past"), c("place", "nine", "9:15")], [c("time", "quarter to"), c("place", "ten", "9:45")]],
		},
		{
			kind: "text",
			title: "Die Falle mit halb",
			text: "Auf Deutsch zeigt „halb zehn“ auf die nächste Stunde. Englisch bleibt bei der alten: *half past nine*.",
			look: "2",
		},
		{
			kind: "text",
			title: "Groß oder klein?",
			text: "Wochentage und Sprachen schreibst du immer groß. Andere Fächer stehen im Satz klein.",
			chips: [[c("time", "Monday"), c("subject", "English"), c("subject", "German")], [c("object", "maths"), c("object", "art"), c("object", "music")]],
		},
		{
			kind: "text",
			title: "Um neun",
			look: "0",
			text: "Vor einer Uhrzeit steht *at*, vor einem Wochentag steht *on*.",
			chips: [[c("time", "On Monday"), c("subject", "I"), c("verb", "have"), c("object", "German"), c("time", "at eight o’clock.")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Digital und gesprochen",
			"Lege die Wörter neben die richtige Uhrzeit.",
			[
				["a", "8:15", "time"],
				["b", "8:30", "time"],
				["c", "8:45", "time"],
				["d", "9:00", "time"],
				["e", "9:30", "time"],
			],
			[
				["quarter past eight", "a", "*Past* heißt nach: ein Viertel nach acht."],
				["half past eight", "b", "Halb nach acht, auf Deutsch halb neun."],
				["quarter to nine", "c", "*To* heißt vor: ein Viertel vor neun."],
				["nine o’clock", "d", "*O’clock* steht nur bei vollen Stunden."],
				["half past nine", "e", "Halb nach neun, auf Deutsch halb zehn."],
			],
			"Fünf Uhrzeiten, alle richtig!",
		),
		spot(
			"Montag in der 5M",
			"Lies die Uhrzeit und tipp auf die passende Zeile im Stundenplan.",
			"0",
			[
				["german", LINES[0][0], LINES[0][1], "~Zeile 1", 24, 262],
				["english", LINES[1][0], LINES[1][1], "~Zeile 2", 24, 262],
				["break", LINES[2][0], LINES[2][1], "~Zeile 3", 24, 262],
				["maths", LINES[3][0], LINES[3][1], "~Zeile 4", 24, 262],
				["music", LINES[4][0], LINES[4][1], "~Zeile 5", 24, 262],
				["art", LINES[5][0], LINES[5][1], "~Zeile 6", 24, 262],
			],
			[
				["It starts at quarter to nine.", "english", "Viertel vor neun ist 8:45."],
				["It starts at half past nine.", "break", "Halb nach neun ist 9:30."],
				["It starts at quarter past eleven.", "music", "Viertel nach elf ist 11:15."],
				["It starts at twelve o’clock.", "art", "Zwölf Uhr ist die letzte Zeile."],
				["It starts at ten o’clock.", "maths", "Zehn Uhr ist 10:00."],
			],
			"Mit diesem Stundenplan kommst du nie zu spät.",
			timetable,
		),
		mark(
			"text",
			"Groß geschrieben?",
			"Drei Wörter brauchen einen großen Anfangsbuchstaben. Tipp sie an.",
			[
				["on", "Kleine Wörter bleiben klein."],
				["monday", "Wochentage schreibt man immer groß.", true],
				["we have", "Verben bleiben klein."],
				["english", "Sprachen schreibt man immer groß.", true],
				["and maths", "*Maths* bleibt im Satz klein."],
				["and", "Kleine Wörter bleiben klein."],
				["german", "Sprachen schreibt man immer groß.", true],
				["with our teacher.", "*Teacher* ist ein Nomen. Im Englischen bleibt es klein."],
			],
			"*Monday, English, German*: richtig erkannt!",
		),
	],
	tips: [
		"10:30 liegt eine halbe Stunde nach zehn.",
		"8:45: Welche Stunde kommt als nächste?",
		"Im Plan steht 9:30. Sag es mit *half past*.",
	],
	slips: [
		"Das ist zu deutsch gedacht: *half to* sagt man nicht.",
		"*Quarter past ten* ist 10:15.",
	],
	bonus: [
		choice(
			"t1",
			"Deine Freundin schreibt: *Let’s meet at half past three.* Wann bist du da?",
			"~um halb vier",
			[
				["~um halb drei", "*Half past three* heißt: halb nach drei."],
				["~um Viertel nach drei", "Das wäre *quarter past three*."],
			],
			"*Half past three* heißt „halb nach drei“ (3:30 / 15:30 Uhr), also um halb vier.",
		),
		choice(
			"t4",
			"Der Bus fährt *at quarter to eight*. Es ist 7:30. Wie lange hast du noch?",
			"~15 Minuten",
			[
				["~30 Minuten", "Um acht wäre es eine halbe Stunde. Der Bus fährt früher."],
				["~45 Minuten", "*Quarter to eight* ist 7:45."],
			],
			"*Quarter to eight* ist 7:45 Uhr – von 7:30 bis 7:45 bleiben genau 15 Minuten.",
		),
	],
	again: "Den Stundenplan noch einmal lesen",
	jobs: [
		"Schreib drei Sätze über deinen Montag: Fach und Uhrzeit mit *at*.",
		"Beschreibe deinen Lieblingstag in der Schule mit vier Uhrzeiten.",
	],
	starts: ["On Monday I have … at …", "Break is at …", "School finishes at …"],
	card: "It is half past nine in Leeds. Time for a break!",
};

const way: StudioLesson = {
	id: "e5m-way-to-school",
	topic: "Schulweg und Kurzvortrag",
	picture: wayChart,
	explore: {
		kind: "choose",
		options: [
			{ text: "on foot", say: "*Eleven pupils go on foot.* Elf Kinder gehen zu Fuß." },
			{ text: "by bus", say: "*Nine pupils go by bus.* Neun nehmen den Bus." },
			{ text: "by bike", say: "*Five pupils come by bike.* Fünf fahren Rad." },
			{ text: "by car", say: "*Three children go by car.* Nur drei kommen mit dem Auto." },
		],
	},
	finalLook: "all",
	hook: "Wie kommen die 28 Kinder der 5B zur Schule? Schätze erst, dann tipp!",
	found: "Die meisten gehen zu Fuß. Nur dort heißt es *on*, sonst immer *by*.",
	pieces: [
		{
			kind: "text",
			title: "by ohne Artikel",
			look: "2",
			text: "Bei Fahrzeugen steht *by*, und zwar ohne *a* oder *the*. Zu Fuß heißt *on foot*.",
			chips: [[c("verb", "go"), c("place", "by bus")], [c("verb", "go"), c("place", "by bike")], [c("verb", "go"), c("owner", "on foot")]],
		},
		{
			kind: "text",
			title: "Eine Grafik vorstellen",
			text: "Nenne zuerst das Thema, dann die größte und die kleinste Gruppe.",
			chips: [
				[c("subject", "This is our chart about"), c("place", "the way to school.")],
				[c("subject", "Eleven pupils"), c("verb", "go"), c("owner", "on foot.")],
				[c("subject", "Only three children"), c("verb", "go"), c("place", "by car.")],
			],
			look: "all",
		},
		{
			kind: "text",
			title: "Stichworte statt Sätze",
			text: "Auf deinem Zettel stehen nur ein paar Wörter und Zahlen. So sprichst du frei und schaust die Klasse an.",
			chips: [[c("owner", "11 on foot"), c("place", "3 by car"), c("subject", "me: by bike")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"by oder on?",
			"Welches Wort steht davor?",
			[
				["by", "*by*", "place"],
				["on", "*on*", "owner"],
			],
			[
				["bus", "by", "Ein Fahrzeug, also *by*."],
				["bike", "by", "Auch das Fahrrad ist ein Fahrzeug."],
				["car", "by", "Ein Fahrzeug, also *by*."],
				["train", "by", "Der Zug ist ein Fahrzeug."],
				["foot", "on", "Zu Fuß ist die Ausnahme."],
			],
			"Vier Fahrzeuge und eine Ausnahme.",
		),
		place(
			"steps",
			"Mias Kurzvortrag",
			"In welcher Reihenfolge klingt der Vortrag gut?",
			[
				["s1", "Begrüßung", "time"],
				["s2", "Thema", "subject"],
				["s3", "größte Gruppe", "object"],
				["s4", "kleinste Gruppe", "object"],
				["s5", "Dank", "owner"],
			],
			[
				["Hello, everyone!", "s1", "Zuerst begrüßt du die Klasse."],
				["This chart shows our way to school.", "s2", "Sag, worum es geht."],
				["Eleven pupils go on foot.", "s3", "Elf ist die größte Zahl."],
				["Only three children go by car.", "s4", "*Only* heißt nur."],
				["Thank you for listening.", "s5", "Damit endet dein Vortrag."],
			],
			"So sprichst du sicher vor der Klasse.",
		),
		mark(
			"text",
			"Stimmt das mit der Grafik?",
			"Zwei Sätze passen nicht zu den Zahlen 11, 9, 5 und 3. Tipp sie an.",
			[
				["Nine pupils go by bus.", "Stimmt, der Balken für den Bus zeigt 9."],
				["Most pupils go by car.", "*Most* heißt die meisten. Mit dem Auto kommen nur drei.", true],
				["Five pupils come by bike.", "Stimmt, das Rad hat 5."],
				["Eleven pupils go on foot.", "Stimmt, zu Fuß kommen 11."],
				["Class 5B has 20 pupils.", "Rechne 11 + 9 + 5 + 3.", true],
			],
			"Gut verglichen! Zusammen sind es 28 Kinder.",
		),
	],
	tips: [
		"Such den höchsten Balken.",
		"Es ist das kleine Wort vor allen Fahrzeugen.",
		"Schau auf den Balken über dem roten Bus.",
	],
	slips: [
		"Das ist der kleinste Balken.",
		"Mit dem Rad kommen nur fünf.",
	],
	bonus: [
		choice(
			"t1",
			"Du fährst mit dem Zug zu deiner Tante. Wie sagst du das?",
			"I go to my aunt by train.",
			[
				["I go to my aunt by the train.", "Nach *by* steht kein *the*."],
				["I go to my aunt on train.", "*On* steht nur vor *foot*."],
			],
			"Vor Verkehrsmitteln steht *by* ohne Artikel: *I go to my aunt by train.* (*on* steht nur vor *foot*).",
		),
		choice(
			"t3",
			"Vor der Schule steht das Schild *SLOW – SCHOOL CROSSING*. Was bedeutet es?",
			"~Fahrt langsam, hier gehen Kinder über die Straße.",
			[
				["~Die Schule ist heute geschlossen.", "*Crossing* heißt Übergang, nicht geschlossen."],
				["~Hier hält der Schulbus.", "Von einem Bus steht nichts auf dem Schild."],
			],
			"*Slow* heißt „langsam“, *school crossing* ist ein Schulübergang: Fahrt langsam, hier gehen Kinder über die Straße.",
		),
	],
	again: "Die Zahlen und Schilder noch einmal lesen",
	jobs: [
		"Halte einen Vortrag aus drei Sätzen über deinen Schulweg.",
		"Stell die Grafik der 5B vor und vergleiche sie mit deinem Weg.",
	],
	starts: ["I leave home at …", "I go to school …", "This chart shows …", "Only three …"],
	card: "Eleven pupils go on foot. And how do you go to school?",
};

const profile: StudioLesson = {
	id: "e5m-personal-profile",
	topic: "Einen Steckbrief ausfüllen",
	picture: profileCard,
	explore: {
		kind: "finds",
		spots: [
			{ id: "first", x: FORM.first[0], y: FORM.first[1], r: 28, w: 261, label: "~Feld First name", ask: "First name:", answer: "*First name* ist der Vorname: Lena." },
			{ id: "surname", x: FORM.surname[0], y: FORM.surname[1], r: 28, w: 261, label: "~Feld Surname", ask: "Surname:", answer: "*Surname* ist der Nachname: Hoffmann." },
			{ id: "age", x: FORM.age[0], y: FORM.age[1], r: 28, w: 261, label: "~Feld Age", ask: "Age:", answer: "*Age* ist das Alter. Eine Zahl genügt." },
			{ id: "town", x: FORM.town[0], y: FORM.town[1], r: 28, w: 261, label: "~Feld Town", ask: "Town:", answer: "*Town* ist die Stadt: Regensburg." },
			{ id: "pets", x: FORM.pets[0], y: FORM.pets[1], r: 28, w: 261, label: "~Feld Pets", ask: "Pets:", answer: "*Pets* sind Haustiere. Lena hat ein Kaninchen." },
			{ id: "hobbies", x: FORM.hobbies[0], y: FORM.hobbies[1], r: 28, w: 261, label: "~Feld Hobbies", ask: "Hobbies:", answer: "*Hobbies*: Lena schwimmt gern. Achte auf das doppelte m." },
		],
	},
	finalLook: "first surname age town pets hobbies",
	hook: "Lenas Steckbrief ist noch leer. Tipp auf die Felder und füll ihn aus.",
	found: "Kurze Angaben genügen. Im Steckbrief brauchst du keine ganzen Sätze.",
	pieces: [
		{
			kind: "text",
			title: "Vorname, Nachname",
			look: "first surname",
			text: "*First name* ist der Vorname. Für den Nachnamen gibt es zwei Wörter.",
			chips: [[c("subject", "First name", "Vorname")], [c("object", "Surname", "Nachname"), c("object", "Last name", "Nachname")]],
		},
		{
			kind: "text",
			title: "Immer groß",
			look: "first surname town",
			text: "Namen, Städte, Wochentage, Sprachen und das Wort *I* schreibst du groß. Andere Nomen bleiben klein.",
			chips: [[c("subject", "Lena"), c("place", "Regensburg"), c("time", "Monday"), c("object", "English"), c("owner", "I")]],
		},
		{
			kind: "text",
			title: "Am Ende prüfen",
			look: "pets hobbies",
			text: "Vergleiche deine Wörter mit der Wörterliste. Achte auf doppelte Buchstaben.",
			chips: [[c("verb", "swi**mm**ing"), c("object", "ra**bb**it"), c("object", "ho**bb**ies")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Bens Steckbrief",
			"Lege jede Angabe in das richtige Feld.",
			[
				["first", "*First name*", "subject"],
				["sur", "*Surname*", "subject"],
				["age", "*Age*", "time"],
				["town", "*Town*", "place"],
				["pets", "*Pets*", "owner"],
				["hob", "*Hobbies*", "verb"],
			],
			[
				["Ben", "first", "Mit diesem Namen rufen ihn die Freunde."],
				["Baker", "sur", "Das ist der Familienname."],
				["ten", "age", "*Age* fragt nach dem Alter."],
				["Leeds", "town", "*Town* fragt nach dem Wohnort."],
				["two cats", "pets", "*Pets* sind Haustiere."],
				["reading, football", "hob", "Das macht Ben in der Freizeit."],
			],
			"Bens Steckbrief ist komplett.",
		),
		mark(
			"text",
			"Groß oder klein?",
			"In diesem Text fehlen drei große Buchstaben. Tipp die Wörter an.",
			[
				["My name is", "*My* steht am Satzanfang und ist richtig groß."],
				["jonas", "Namen schreibt man groß.", true],
				["and", "Das bleibt klein."],
				["i", "Das Wort *I* schreibt man immer groß.", true],
				["live in", "Verben bleiben klein."],
				["passau.", "Städte schreibt man groß.", true],
				["My hobby is music.", "Hier stimmt alles. *Hobby* bleibt klein."],
			],
			"*Jonas, I, Passau*: alle Fehler gefunden.",
		),
		mixer(
			"Vom Steckbrief zum Text",
			"Mach aus Lenas Angaben ganze Sätze.",
			null,
			[
				["Age: 11 →", [
					["Lena is eleven years old.", "Beim Alter steht *is*.", true],
					["Lena has eleven years.", "Das ist zu deutsch gedacht: Man *ist* elf."],
				]],
				["Town: Regensburg →", [
					["She lives in Regensburg.", "*Lives in* sagt, wo jemand wohnt.", true],
					["She lives at regensburg.", "Vor Städten steht *in*, und der Name ist groß."],
				]],
				["Pets: one rabbit →", [
					["She has got one rabbit.", "*Has got* heißt hat.", true],
					["She is one rabbit.", "Dann wäre Lena ja selbst ein Kaninchen!"],
				]],
			],
			"Aus Stichworten ist ein Text geworden.",
		),
	],
	tips: [
		"Such die Gruppe mit einer Sprache, einem Wochentag und „ich“.",
		"Gesucht ist Lenas Nachname. Er steht unter dem Vornamen.",
		"Schau in das Feld *Age*.",
	],
	slips: [
		"*Rabbit* und *book* sind gewöhnliche Nomen. Sie bleiben klein.",
		"Diese Wörter sind nur als Überschrift im Steckbrief groß.",
	],
	bonus: [
		choice(
			"t1",
			"Auf einem Formular steht *Last name*. Was trägst du ein?",
			"~deinen Nachnamen",
			[
				["~deinen Vornamen", "Der Vorname heißt *first name*."],
				["~den Namen deines Haustiers", "Haustiere stehen bei *pets*."],
			],
			"*Last name* und *surname* bedeuten beide Nachname – du trägst deinen Nachnamen ein.",
		),
		tap(
			"t2",
			"Welche zwei Wörter sind falsch geschrieben?",
			["swiming", "drawing", "football", "rabit", "music"],
			[0, 3],
			"*Swiming* und *rabit* sind falsch geschrieben – richtig sind *swimming* und *rabbit* mit doppeltem Konsonanten.",
		),
	],
	again: "Lenas Steckbrief noch einmal lesen",
	jobs: [
		"Schreib deinen eigenen Steckbrief mit sechs Angaben.",
		"Stell Lena in vier ganzen Sätzen vor.",
	],
	starts: ["First name: …", "Age: …", "Hobbies: …", "This is Lena …"],
	card: "Name: Lena. Pets: one rabbit. Hobbies: swimming. Nice!",
};

const web: StudioLesson = {
	id: "e5m-wordwebs-flashcards",
	topic: "Wörter lernen und vergleichen",
	picture: mindMap,
	explore: {
		kind: "beats",
		calls: ["*subjects*", "*people*", "*things*"],
		captions: [
			"In der Mitte steht das Thema: *school*. Welche Wörter gehören dazu?",
			"Der erste Ast: *subjects*. Daran hängen Schulfächer.",
			"Der zweite Ast: *people*. Hier stehen Personen.",
			"Der dritte Ast: *things*. Das sind Dinge aus dem Klassenzimmer.",
		],
	},
	finalLook: "3",
	hook: "Mia soll zehn neue Wörter lernen. Hilf ihr und lass ein Wortnetz wachsen!",
	found: "Geordnete Wörter merkst du dir leichter als eine lange Liste.",
	pieces: [
		{
			kind: "text",
			title: "So baust du ein Wortnetz",
			text: "In die Mitte kommt das Thema. Jeder Ast bekommt eine Überschrift, dann sammelst du passende Wörter.",
			look: "3",
		},
		{
			kind: "text",
			title: "Lernkarten mit zwei Seiten",
			text: "Vorn steht das englische Wort. Hinten stehen die Bedeutung und ein kurzer Beispielsatz.",
			chips: [[c("subject", "ruler", "vorn")], [c("object", "~Lineal", "hinten"), c("place", "My ruler is blue.", "hinten")]],
		},
		{
			kind: "text",
			title: "Deutsch und Englisch vergleichen",
			text: "Manches ist ähnlich: *Peter’s bag* klingt wie „Peters Tasche“. Englisch setzt aber einen Apostroph.",
			chips: [[c("owner", "Peter’s"), c("object", "bag")], [c("owner", "~Peters"), c("object", "~Tasche")]],
		},
		{
			kind: "text",
			title: "Und was ist anders?",
			text: "Im Englischen schreibst du die meisten Nomen klein. Manche Mehrzahl hat kein s.",
			chips: [[c("subject", "one child", "eins"), c("subject", "two children", "zwei")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Wortnetz FOOD",
			"An welchen Ast gehört das Wort?",
			[
				["fruit", "*fruit*", "object"],
				["drinks", "*drinks*", "place"],
				["adj", "*adjectives*", "owner"],
			],
			[
				["apple", "fruit", "Ein Apfel ist Obst."],
				["banana", "fruit", "Eine Banane ist Obst."],
				["milk", "drinks", "Milch trinkt man."],
				["tea", "drinks", "Tee trinkt man."],
				["fresh", "adj", "*Fresh* sagt, wie etwas ist: frisch."],
				["warm", "adj", "*Warm* sagt, wie etwas ist."],
			],
			"Dein Wortnetz hat drei volle Äste.",
		),
		place(
			"steps",
			"Mit Karten lernen",
			"Wie lernst du mit einer Karte? Ordne die Schritte.",
			[
				["s1", "Schritt 1", "time"],
				["s2", "Schritt 2", "time"],
				["s3", "Schritt 3", "time"],
				["s4", "Schritt 4", "time"],
			],
			[
				["~Englisches Wort vorn lesen", "s1", "Du beginnst mit der Vorderseite."],
				["~Bedeutung selbst sagen", "s2", "Erst selbst überlegen, dann nachsehen."],
				["~Karte umdrehen und prüfen", "s3", "Jetzt zeigt die Rückseite, ob es stimmt."],
				["~Schwere Karten morgen noch einmal", "s4", "Wiederholen kommt zum Schluss."],
			],
			"So bleibt das Wort im Kopf.",
		),
		place(
			"boxes",
			"Ähnlich oder anders?",
			"Vergleiche mit dem Deutschen.",
			[
				["same", "ähnlich wie im Deutschen", "place"],
				["diff", "anders als im Deutschen", "verb"],
			],
			[
				["Anna’s book", "same", "Auch im Deutschen hängt ein s am Namen: Annas Buch."],
				["my house", "same", "„Mein Haus“ klingt fast gleich."],
				["two men", "diff", "Im Plural ändert sich nur der Vokal, ein s kommt nicht dazu."],
				["the dog (kleines d)", "diff", "Im Deutschen schreibst du „Hund“ groß."],
				["do my homework", "diff", "Auf Deutsch „machst“ du Hausaufgaben."],
			],
			"Vergleichen hilft beim Merken!",
		),
	],
	tips: [
		"Welche drei Dinge kannst du in dein Mäppchen oder ins Klassenzimmer legen?",
		"Lesen und zuhören tut man. Wie heißt diese Wortart im Plural?",
		"Es geht um den Besitz. Den Fall kennst du aus dem Deutschunterricht.",
	],
	slips: [
		"Das sind Schulfächer: *subjects*.",
		"Das sind Personen: *people*.",
	],
	bonus: [
		tap(
			"t2",
			"Welche zwei Wörter gehören nicht in das Netz HOBBIES?",
			["swimming", "ruler", "reading", "football", "uncle"],
			[1, 4],
			"*Ruler* (Lineal, Schulsache) und *uncle* (Onkel, Familie) gehören nicht ins Wortnetz HOBBIES.",
		),
		choice(
			"b1",
			"Du willst neue Wörter mit Lernkarten (*flashcards*) sicher behalten. Was steht am besten auf einer Karte?",
			"~vorn das englische Wort, hinten die deutsche Bedeutung und ein Beispielsatz",
			[
				["~zehn Wörter dicht untereinander auf einer Seite", "Zu viele Wörter auf einer Karte kann man nicht gezielt einzeln abfragen."],
				["~nur das englische Wort ohne Übersetzung und ohne Beispiel", "Ohne Bedeutung auf der Rückseite kannst du dich nicht selbst prüfen."],
			],
			"Eine gute Lernkarte zeigt vorn das englische Wort und hinten die deutsche Bedeutung mit einem kurzen Beispielsatz – so prüfst du dich aktiv.",
		),
	],
	again: "Das Wortnetz und den Sprachvergleich noch einmal lesen",
	jobs: [
		"Baue ein Wortnetz zu *pets* oder *food* mit drei Ästen.",
		"Schreib auf Deutsch deine zwei besten Tipps zum Wörterlernen.",
	],
	starts: ["~Thema: …", "~Ast 1: …", "~Ich schreibe neue Wörter …"],
	card: "Ten new words in one web. Easy to remember!",
};

const reading: StudioLesson = {
	id: "e5m-reading-listening-skills",
	topic: "Suchend lesen",
	picture: forSale,
	explore: {
		kind: "choose",
		options: [
			{ text: "What?", say: "Was wird verkauft? *Mountain bike* steht gleich oben.", at: [529, 125, 25, 229] },
			{ text: "Colour?", say: "Such ein Farbwort: *blue*.", at: [529, 179, 25, 229] },
			{ text: "How much?", say: "Such eine Zahl mit £: *£65*.", at: [529, 233, 25, 229] },
			{ text: "When?", say: "Such eine Uhrzeit: *after 5 p.m.*, also nach 17 Uhr.", at: [529, 287, 25, 229] },
			{ text: "Where?", say: "Such einen Ort: *High Street, Cardiff*.", at: [529, 341, 25, 229] },
		],
	},
	finalLook: "3",
	hook: "Ein Plakat im Schaufenster! Stell ihm eine Frage. Wo steht die Antwort?",
	found: "Du hast nicht alles übersetzt und weißt trotzdem alles Wichtige.",
	pieces: [
		{
			kind: "text",
			title: "Erst fragen, dann suchen",
			text: "Überlege zuerst, was du wissen willst. Dann suchst du nur danach. Das heißt suchendes Lesen.",
			chips: [[c("owner", "How much?"), c("object", "£65")], [c("time", "When?"), c("object", "after 5 p.m.")], [c("place", "Where?"), c("object", "High Street")]],
		},
		{
			kind: "text",
			title: "Was sofort auffällt",
			look: "1",
			text: "Überschriften, Zahlen und große Buchstaben helfen dir. Auch internationale Wörter verstehst du gleich.",
			chips: [[c("subject", "ticket"), c("subject", "museum"), c("subject", "café"), c("subject", "mountain bike")]],
		},
		{
			kind: "text",
			title: "Keine Angst vor Lücken",
			text: "In der Anzeige steht auch *good tyres*. Das kennst du nicht? Lies weiter! Für Preis, Zeit und Ort brauchst du es nicht.",
			look: "3",
		},
	],
	rounds: [
		mark(
			"text",
			"Wo steht es?",
			"Tipp die drei Stellen an, die *How much? When? Where?* beantworten.",
			[
				["FOR SALE", "Das heißt nur: zu verkaufen."],
				["Football boots, black and white,", "Das beantwortet *What?*"],
				["£18.", "Der Preis: *How much?*", true],
				["Very light!", "Das beschreibt die Schuhe."],
				["Phone after 4 p.m.", "Die Zeit: *When?*", true],
				["Collect from 7 Park Road.", "Der Ort: *Where?*", true],
			],
			"Drei Fragen, drei Antworten, und das in Sekunden.",
		),
		place(
			"rows",
			"Die passende Frage",
			"Lege jede Angabe neben ihre Frage.",
			[
				["who", "*Who?*", "subject"],
				["when", "*When?*", "time"],
				["where", "*Where?*", "place"],
				["how", "*How much?*", "owner"],
				["what", "*What?*", "object"],
			],
			[
				["Mr Evans", "who", "*Who* fragt nach einer Person."],
				["Saturday, 10 a.m.", "when", "*When* fragt nach der Zeit."],
				["City Museum, Leeds", "where", "*Where* fragt nach dem Ort."],
				["£4", "how", "*How much* fragt nach dem Preis."],
				["a board game", "what", "*What* fragt nach der Sache."],
			],
			"Mit fünf Fragen knackst du jedes Plakat.",
		),
		mixer(
			"Das Museumsplakat",
			"CITY MUSEUM · Open: Tuesday to Sunday, 10 a.m. to 5 p.m. · Kids: £3 · Café on floor 2",
			null,
			[
				["A ticket for a child is", [
					["£3.", "Hinter *Kids* steht der Preis.", true],
					["£10.", "Die 10 gehört zur Uhrzeit."],
				]],
				["The museum is closed on", [
					["Monday.", "Es öffnet von Dienstag bis Sonntag.", true],
					["Sunday.", "*Tuesday to Sunday*: Der Sonntag ist dabei."],
				]],
				["You can eat something", [
					["on floor 2.", "Dort ist das Café.", true],
					["in the shop.", "Von einem Shop steht nichts auf dem Plakat."],
				]],
			],
			"Alles gefunden, ohne jedes Wort zu übersetzen.",
		),
	],
	tips: [
		"Such auf dem Plakat eine Uhrzeit.",
		"Such das Zeichen £.",
		"Der Ort steht ganz unten auf dem Plakat.",
	],
	slips: [
		"*a.m.* heißt vormittags. Auf dem Plakat steht *p.m.*",
		"Einen Wochentag findest du auf dem Plakat nicht.",
	],
	bonus: [
		tap(
			"t2",
			"Du möchtest nur wissen, wann das Kino beginnt. Welche zwei Teile helfen dir?",
			["The Lost Dog", "Friday", "tickets £5", "7 p.m.", "sweets and drinks"],
			[1, 3],
			"*Friday* (Wochentag) und *7 p.m.* (Uhrzeit) beantworten die Frage *When?*",
		),
		type(
			"t3",
			"*Call Sue before 6 p.m.* Bis wie viel Uhr kannst du anrufen? Schreib nur die Zahl wie auf einer deutschen Uhr.",
			["18", "18 Uhr"],
			"*p.m.* steht für Nachmittag und Abend: 6 + 12 = 18 Uhr (*18*).",
		),
	],
	again: "Die Verkaufsanzeige noch einmal lesen",
	jobs: [
		"Beantworte vier Fragen zum Plakat in Stichworten: Was, welche Farbe, wie teuer, wo?",
		"Schreib eine eigene Anzeige mit Preis, drei Merkmalen und Ort.",
	],
	starts: ["What: …", "Colour: …", "FOR SALE: …", "Price: £…"],
	card: "For sale: a blue mountain bike. Only £65!",
};

export const SCHOOL = [day, clock, way, profile, web, reading];
