// Last stop, Edinburgh: read like a detective, follow a whole book, hear a
// poem and write a story.
import {
	birdPoem,
	CLUES,
	mystery,
	parkStory,
	reader,
} from "../scenes/edinburgh";
import type { StudioLesson } from "../types";
import { c, choice, mark, mixer, place, tap, type } from "./make";

const detective: StudioLesson = {
	id: "e5-reading-detective",
	topic: "Lesen wie ein Detektiv",
	picture: mystery,
	explore: {
		kind: "finds",
		spots: [
			{ id: "cabinet", x: CLUES.cabinet[0], y: CLUES.cabinet[1], r: 58, label: "~Glasschrank", ask: "The cabinet", answer: "ist leer. Der Pokal, *the trophy*, ist weg!" },
			{ id: "prints", x: CLUES.prints[0], y: CLUES.prints[1], r: 40, label: "~Spuren am Boden", ask: "The prints", answer: "sind *paw prints*. Schuhe waren das nicht." },
			{ id: "scarf", x: CLUES.scarf[0], y: CLUES.scarf[1] - 20, r: 40, label: "~roter Faden", ask: "Red wool", answer: "Ein roter Faden. *Wool* klingt wie Wolle." },
			{ id: "door", x: CLUES.door[0], y: CLUES.door[1], r: 62, label: "~Tür zum Lagerraum", ask: "The door", answer: "Dahinter liegt Barnaby, der Hund, mit dem Pokal!" },
		],
	},
	finalLook: "0 cabinet prints scarf door",
	hook: "Der silberne Pokal ist verschwunden! Folge den Spuren durch die Schule.",
	found: "Du hast Spuren gelesen. Genauso liest man schwierige Texte.",
	pieces: [
		{
			kind: "text",
			title: "Unbekanntes Wort? Ruhig bleiben",
			text: "Schau zuerst, was davor und danach steht. Oft verrät es der Satz.",
			chips: [[c("subject", "muddy"), c("object", "paw prints"), c("plain", "– not shoe prints!")]],
		},
		{
			kind: "text",
			title: "Zerlege lange Wörter",
			text: "Viele lange Wörter bestehen aus zwei kurzen, die du kennst.",
			chips: [[c("subject", "torch", "Lampe"), c("object", "light", "Licht"), c("time", "→"), c("verb", "torchlight")]],
		},
		{
			kind: "text",
			title: "Klingt es bekannt?",
			text: "Viele englische Wörter ähneln deutschen.",
			chips: [[c("object", "wool", "Wolle"), c("object", "silver", "Silber"), c("object", "glass", "Glas")]],
		},
		{
			kind: "text",
			title: "Vier Fragen an jede Geschichte",
			text: "Wer kommt vor? Wo und wann spielt es? Was ist das Rätsel? Wie wird es gelöst?",
			chips: [[c("subject", "Who?"), c("place", "Where?"), c("time", "When?"), c("verb", "What happens?")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Wörter knacken",
			"Kein Wörterbuch! Was bedeuten die Wörter?",
			[
				["w1", "*paw print*", "object"],
				["w2", "*torchlight*", "object"],
				["w3", "*woollen scarf*", "object"],
				["w4", "*caretaker*", "object"],
				["w5", "*storage room*", "object"],
			],
			[
				["~Pfotenabdruck", "w1", "Barnaby hat ihn hinterlassen. *Print* ist der Abdruck."],
				["~Licht der Taschenlampe", "w2", "Such das Wort *light*."],
				["~Wollschal", "w3", "*Wool* klingt fast wie im Deutschen."],
				["~Hausmeister", "w4", "*Take care* heißt sich kümmern. Wer kümmert sich um das Schulhaus?"],
				["~Lagerraum", "w5", "In diesem Raum liegen alte Matten."],
			],
			"Fünf schwierige Wörter, ganz allein geknackt.",
		),
		mark(
			"text",
			"Beweise sammeln",
			"Woran erkennst du, dass kein Mensch den Pokal nahm? Tipp zwei Stellen an.",
			[
				["It was Friday afternoon.", "Das sagt nur, wann es war."],
				["The rain drummed against the windows.", "Das beschreibt das Wetter."],
				["There were muddy paw prints.", "Pfoten hat kein Mensch.", true],
				["They were not shoe prints.", "Menschen in der Schule tragen Schuhe.", true],
				["The door was closed.", "Das kann jeder gewesen sein."],
				["The trophy was silver.", "Das beschreibt nur den Pokal."],
			],
			"Die Beweise sind eindeutig: Es war ein Hund.",
		),
		place(
			"steps",
			"Der ganze Fall",
			"Bring die Geschichte in die richtige Reihenfolge.",
			[
				["s1", "1", "time"],
				["s2", "2", "time"],
				["s3", "3", "time"],
				["s4", "4", "time"],
				["s5", "5", "time"],
			],
			[
				["The glass cabinet is empty.", "s1", "Damit beginnt das Rätsel."],
				["They see prints on the floor.", "s2", "Neben dem Schrank finden sie die erste Spur."],
				["They follow the tracks.", "s3", "Erst sehen sie die Spur, dann gehen sie ihr nach."],
				["Mia opens a door.", "s4", "Die Spur endet hier."],
				["Barnaby has got the trophy!", "s5", "Das ist die Lösung."],
			],
			"Fall gelöst! Der Pokal kommt rechtzeitig zurück.",
		),
	],
	tips: [
		"Ein Detektiv schaut sich zuerst die Umgebung an.",
		"Such das Wort hinter *silver football*.",
		"Barnaby ist ein Hund. Was hat er unten an den Beinen?",
		"Die Tür führt in den Raum mit den alten Matten.",
	],
	transfer: [
		choice(
			"t1",
			"*The soup was so hot that I burned my tongue.* Was ist *tongue*?",
			"~Zunge",
			[
				["~Löffel", "Was verbrennst du dir an heißer Suppe?"],
				["~Teller", "Ein Teller verbrennt sich nicht."],
			],
			"Der Satz verrät es: heiße Suppe und verbrannt.",
		),
		choice(
			"t2",
			"Was ist wohl ein *snowstorm*?",
			"~ein Schneesturm",
			[
				["~ein Schneemann", "Der zweite Teil heißt *storm*."],
				["~ein Regenschirm", "Zerlege das Wort: *snow* und *storm*."],
			],
			"*Snow* und *storm* ergeben zusammen Schneesturm.",
		),
		tap(
			"t3",
			"Tipp an, wo und wann die Geschichte spielt.",
			["One cold night", "in an old castle", "two children", "heard a noise."],
			[0, 1],
			"*One cold night* sagt wann, *in an old castle* sagt wo.",
		),
		type("t4", "*A book + a shop*: Wie heißt der Laden auf Englisch?", ["bookshop", "book shop", "a bookshop"], "Zwei kurze Wörter ergeben *bookshop*."),
	],
	again: "Die Geschichte vom Pokal noch einmal lesen",
	jobs: [
		"Beantworte die vier Fragen zur Geschichte: Wer? Wann und wo? Was? Wer war es?",
		"Schreib weiter: Was tun Mia und Callum, und was sagt der Hausmeister?",
	],
	starts: ["The main characters are …", "The story starts …", "The mystery is …", "At the end …"],
	card: "Case closed! The thief has four paws and a very wet nose.",
};

const book: StudioLesson = {
	id: "e5-class-reader",
	topic: "Ein ganzes Buch und ein Lesetagebuch",
	picture: reader,
	explore: {
		kind: "beats",
		calls: ["Nora kommt an", "Ein Sturm", "Was ist das?"],
		captions: [
			"*Nora arrives by ferry.* Die Insel liegt vor Cornwall.",
			"*A storm!* Auf der ganzen Insel fällt der Strom aus.",
			"*A strange green light* kommt aus dem alten Bootsschuppen!",
		],
	},
	finalLook: "3",
	hook: "Schlag das Buch auf! Was passiert im ersten Kapitel auf der Insel?",
	found: "Kapitel 1 endet mit einem Rätsel. So hältst du es im Lesetagebuch fest.",
	pieces: [
		{
			kind: "text",
			title: "Das Lesetagebuch",
			text: "Schreib nach jedem Kapitel drei Dinge auf: Ort und Zeit, Figuren, wichtige Ereignisse.",
			chips: [[c("place", "setting"), c("subject", "characters"), c("verb", "events")]],
		},
		{
			kind: "text",
			title: "Setting",
			text: "Wo und wann spielt das Kapitel?",
			look: "1",
			chips: [[c("place", "a small island"), c("time", "in the autumn holidays")]],
		},
		{
			kind: "text",
			title: "Characters",
			text: "Beschreibe Figuren mit Adjektiven.",
			chips: [
				[c("subject", "brave", "mutig"), c("subject", "curious", "neugierig")],
				[c("subject", "shy", "schüchtern"), c("subject", "helpful", "hilfsbereit")],
			],
		},
		{
			kind: "text",
			title: "Events",
			text: "Zwei oder drei Sätze reichen. Schreib nur, was für die Geschichte wichtig ist.",
			chips: [[c("subject", "They"), c("verb", "see"), c("object", "a green light.")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Noras Lesetagebuch",
			"Wohin gehört die Notiz?",
			[
				["set", "*Setting*", "place"],
				["cha", "*Characters*", "subject"],
				["eve", "*Events*", "verb"],
			],
			[
				["a windy island", "set", "Das ist ein Ort."],
				["autumn holidays", "set", "Das ist eine Zeit."],
				["Nora: curious and brave", "cha", "So wird eine Person beschrieben."],
				["Finn: funny, a bit shy", "cha", "So wird eine Person beschrieben."],
				["The lights go out.", "eve", "Hier passiert etwas."],
				["They see a green light.", "eve", "Hier passiert etwas."],
			],
			"So vergisst du nie, worum es im Buch geht.",
		),
		place(
			"rows",
			"Was für ein Mensch ist das?",
			"Welches Adjektiv passt?",
			[
				["r1", "*She goes into the dark shed first.*", "subject"],
				["r2", "*He asks a hundred questions.*", "subject"],
				["r3", "*She doesn’t like talking to new people.*", "subject"],
				["r4", "*He carries the heavy bags for Grandma.*", "subject"],
				["r5", "*She looks left and right three times.*", "subject"],
			],
			[
				["brave", "r1", "Wer keine Angst zeigt, ist mutig."],
				["curious", "r2", "Wer alles wissen will, ist neugierig."],
				["shy", "r3", "Wer Fremde lieber meidet, ist schüchtern."],
				["helpful", "r4", "Wer anderen hilft, ist hilfsbereit."],
				["careful", "r5", "Wer genau aufpasst, ist vorsichtig."],
			],
			"Fünf Figuren, treffend beschrieben.",
		),
		mixer(
			"Dein Buchtipp",
			"Mach deine Klasse neugierig, aber verrate nicht das Ende!",
			["0", "1", "2", "3"],
			[
				["The story takes place", [
					["on a windy island near Cornwall.", "Man sieht den Ort sofort vor sich.", true],
					["somewhere.", "Wo genau? Nenne den Ort."],
				]],
				["I like Nora because", [
					["she is brave and never gives up.", "Eine Meinung mit Grund.", true],
					["I like her.", "Das ist kein Grund, nur eine Wiederholung."],
				]],
				["Read it", [
					["and find out about the green light!", "Neugierig gemacht, nichts verraten.", true],
					["because the light comes from …", "Halt! Nicht das Ende verraten."],
				]],
			],
			"Dieses Buch ist morgen garantiert ausgeliehen.",
		),
	],
	tips: [
		"Es sind drei Dinge: wo und wann, wer, was.",
		"Such im Lesetagebuch nach *coast of …*",
		"Such bei Nora das Wort nach *curious*.",
		"Such im letzten Satz von Kapitel 1.",
	],
	transfer: [
		choice(
			"t1",
			"*Tom hides behind his mum when guests arrive.* Wie ist Tom?",
			"shy",
			[
				["brave", "Mutig wäre er, wenn er sie begrüßt."],
				["clever", "Ob er klug ist, verrät der Satz nicht."],
			],
			"Er versteckt sich vor Gästen: *shy*, schüchtern.",
		),
		tap(
			"t2",
			"Tipp die Angabe zum *setting* an.",
			["Emma", "finds an old map", "in the attic of her house", "and smiles."],
			[2],
			"*In the attic of her house* sagt, wo es spielt.",
		),
		choice(
			"t3",
			"Welcher Satz gehört in ein kurzes Lesetagebuch?",
			"In Chapter 2 they find an old chest.",
			[
				["The book has got a blue cover and 64 pages.", "Das sagt nichts über die Geschichte."],
				["Then he said, and then she said, and then …", "Schreib nur das Wichtigste."],
			],
			"Ein Satz nennt das wichtigste Ereignis.",
		),
		type("t4", "Ergänze das Adjektiv: *Ella wants to know everything. She is very ___.* (neugierig)", ["curious"], "*Curious* heißt neugierig."),
	],
	again: "Das Muster-Lesetagebuch noch einmal lesen",
	jobs: [
		"Schreib einen Eintrag ins Lesetagebuch zu einem Buch, das du kennst.",
		"Empfiehl deiner Klasse ein Buch: Figur, Grund und warum es spannend ist.",
	],
	starts: ["The setting is …", "The main character is …", "She is brave and …", "In this chapter …"],
	card: "Just one more chapter … It’s midnight, and I can’t stop reading!",
};

const poems: StudioLesson = {
	id: "e5-poems-rhymes",
	topic: "Ein Gedicht hören, sprechen, reimen",
	picture: birdPoem,
	explore: {
		kind: "beats",
		calls: ["Zeile 1", "Zeile 2", "Zeile 3", "Zeile 4"],
		captions: [
			"Ein kleiner Vogel mit gelbem Schnabel, *bill*.",
			"Er hüpft auf das Fensterbrett, *sill*. Hörst du den Reim?",
			"Er macht das Auge schief und sagt, *said* …",
			"*Sleepy-head*, du Schlafmütze! *Said* und *head* reimen sich.",
		],
	},
	finalLook: "4",
	hook: "Wer weckt hier wen? Hol das Gedicht Zeile für Zeile herein.",
	found: "Der Reim sitzt im Ohr, nicht in den Buchstaben.",
	pieces: [
		{
			kind: "text",
			title: "Der Dichter",
			text: "Robert Louis Stevenson kam aus Edinburgh. Er schrieb auch „Die Schatzinsel“. Die Kindergedichte erschienen 1885.",
			chips: [[c("subject", "Robert Louis Stevenson"), c("time", "1850 – 1894")]],
		},
		{
			kind: "text",
			title: "Zwei und zwei",
			text: "In *Time to Rise* reimen sich immer zwei Zeilen nacheinander: AABB.",
			chips: [
				[c("subject", "bill", "A"), c("subject", "sill", "A")],
				[c("verb", "said", "B"), c("verb", "sleepy-head", "B")],
			],
		},
		{
			kind: "text",
			title: "Jede zweite Zeile",
			text: "In *Rain* reimen sich nur Zeile 2 und 4: ABCB.",
			chips: [
				[c("plain", "around", "A"), c("owner", "tree", "B")],
				[c("plain", "here", "C"), c("owner", "sea", "B")],
			],
		},
		{
			kind: "text",
			title: "Mit Rhythmus lesen",
			text: "Klatsch bei den starken Silben mit. Lies laut, erst langsam, dann im Takt.",
			chips: [[c("plain", "a"), c("verb", "BIRD"), c("plain", "ie with a"), c("verb", "YEL"), c("plain", "low"), c("verb", "BILL")]],
		},
	],
	rounds: [
		place(
			"rows",
			"Reim-Memo",
			"Sprich die Wörter laut. Was reimt sich?",
			[
				["r1", "*bill*", "subject"],
				["r2", "*head*", "subject"],
				["r3", "*tree*", "subject"],
				["r4", "*sky*", "subject"],
				["r5", "*day*", "subject"],
			],
			[
				["sill", "r1", "Beide klingen am Ende wie *-ill*."],
				["said", "r2", "Es klingt am Ende wie *red*."],
				["sea", "r3", "Es klingt am Ende wie ein langes i."],
				["high", "r4", "Das gh ist stumm. Es klingt wie *my*."],
				["play", "r5", "Beide klingen am Ende wie *-ay*."],
			],
			"Fünf Reime, obwohl drei davon ganz verschieden geschrieben werden.",
		),
		mark(
			"text",
			"Rain",
			"Lies das Gedicht laut. Tipp die zwei Wörter an, die sich reimen.",
			[
				["The rain is raining all", "Das Reimwort steht am Ende einer Zeile."],
				["around,", "Lies weiter: Nichts reimt sich auf *around*."],
				["It falls on field and", "Das Reimwort steht am Ende einer Zeile."],
				["tree,", "Es reimt sich mit der letzten Zeile.", true],
				["It rains on the umbrellas", "Das Reimwort steht am Ende einer Zeile."],
				["here,", "*Here* klingt anders als die beiden Reimwörter."],
				["And on the ships at", "Das Reimwort steht am Ende einer Zeile."],
				["sea.", "Es reimt sich mit Zeile 2.", true],
			],
			"Zeile 2 und 4: Du hast das Muster gehört.",
		),
		mixer(
			"Dein erstes Gedicht",
			"Wähle Zeilenenden, die sich reimen.",
			null,
			[
				["The sun is shining in the sky, the birds are flying", [
					["very high.", "*Sky* und *high* klingen gleich.", true],
					["very fast.", "Sprich es laut: Reimt sich *fast* auf *sky*?"],
				]],
				["My little cat has got a hat, she’s sitting", [
					["on the mat.", "*Hat* und *mat* klingen gleich.", true],
					["on the chair.", "*Chair* reimt sich nicht auf *hat*."],
				]],
				["We ride our bikes the whole long day, and then", [
					["we stay outside and play.", "*Day* und *play* klingen gleich.", true],
					["we eat some bread and cheese.", "Lecker, aber es reimt sich nicht."],
				]],
			],
			"Dein Gedicht klingt. Lies es jemandem vor!",
		),
	],
	tips: [
		"Sprich *bill* laut. Welches Wort klingt am Ende gleich?",
		"Such das Farbwort in Zeile 1.",
		"Das Wort reimt sich auf *bill*.",
		"Es ist ein Wort für das Meer.",
	],
	transfer: [
		choice(
			"t1",
			"Was reimt sich auf *bread*?",
			"red",
			[
				["bead", "Es sieht ähnlich aus, klingt aber anders."],
				["break", "Sprich das Ende laut."],
			],
			"*Bread* und *red* klingen am Ende gleich.",
		),
		tap(
			"t2",
			"Welche zwei Wörter reimen sich? Tipp sie an.",
			["blue", "boat", "shoe", "blow"],
			[0, 2],
			"*Blue* und *shoe* klingen gleich, obwohl sie anders aussehen.",
		),
		type("t3", "Finde das Reimwort: *It is dark in the p…*", ["park"], "*Dark* reimt sich auf *park*."),
		choice(
			"t4",
			"Die Zeilen enden auf *cat*, *hat*, *sun*, *fun*. Welches Muster ist das?",
			"AABB",
			[
				["ABCB", "Hier reimen sich die ersten zwei Zeilen."],
				["ABAB", "Schau, welche Zeilen direkt aufeinanderfolgen."],
			],
			"*Cat – hat* und *sun – fun*: immer zwei Zeilen nacheinander.",
		),
	],
	again: "Beide Gedichte noch einmal lesen",
	jobs: [
		"Erzähl mit deinen Worten, was in beiden Gedichten passiert.",
		"Schreib ein eigenes Gedicht mit vier Zeilen und mindestens einem Reim.",
	],
	starts: ["In the first poem …", "A little bird …", "In the second poem …", "The rain falls on …"],
	card: "A birdie woke me up today. I threw my slipper. It flew away!",
};

const writing: StudioLesson = {
	id: "e5-creative-writing",
	topic: "Deine eigene Geschichte",
	picture: parkStory,
	explore: {
		kind: "beats",
		calls: ["First", "Then", "Suddenly", "Finally"],
		captions: [
			"*First*: Der Park ist ruhig, die Sonne scheint.",
			"*Then*: Ein seltsames Geräusch hinter der Eiche!",
			"*Suddenly*: Ein Igel! Eine Plastiktüte versperrt ihm den Weg.",
			"*Finally*: Die Tüte ist im Müll, der Igel ist sicher.",
		],
	},
	finalLook: "4",
	hook: "Mein Blatt ist leer. Vier Wörter reichen, und eine Geschichte entsteht!",
	found: "Anfang, Spannung, Schluss: Diese vier Wörter führen durch jede Geschichte.",
	pieces: [
		{
			kind: "text",
			title: "1. Planen",
			text: "Sammle Stichwörter, bevor du schreibst.",
			chips: [[c("subject", "Who?"), c("place", "Where?"), c("time", "When?")], [c("verb", "What happened?"), c("object", "How did it end?")]],
		},
		{
			kind: "text",
			title: "2. Schreiben",
			text: "Führe durch die Geschichte. *And then* reicht nicht auf Dauer.",
			chips: [
				[c("time", "First, …"), c("time", "Then …"), c("time", "After that, …")],
				[c("verb", "Suddenly, …"), c("owner", "Finally, …")],
			],
		},
		{
			kind: "text",
			title: "3. Prüfen",
			text: "Lies den Text noch einmal als Detektiv. Achte jedes Mal auf nur eine Sache.",
			chips: [[c("subject", "word order"), c("verb", "past tense")], [c("object", "capital letters"), c("owner", "spelling")]],
		},
		{
			kind: "text",
			title: "Groß geschrieben",
			text: "Immer groß: *I*, Wochentage, Monate, Orte und Sprachen.",
			chips: [[c("subject", "I"), c("time", "Tuesday"), c("time", "May"), c("place", "Cardiff"), c("object", "English")]],
		},
	],
	rounds: [
		place(
			"steps",
			"Leos Geschichte",
			"Ordne die Sätze. Achte auf die Signalwörter.",
			[
				["s1", "1", "time"],
				["s2", "2", "time"],
				["s3", "3", "time"],
				["s4", "4", "time"],
				["s5", "5", "time"],
			],
			[
				["Last Saturday we walked through the park.", "s1", "Zuerst erfährst du, wer wann wo war."],
				["First, it was very quiet.", "s2", "*First* heißt zuerst."],
				["Then we heard a strange sound.", "s3", "*Then* heißt dann."],
				["Suddenly, a hedgehog came out!", "s4", "*Suddenly* bringt die Überraschung."],
				["Finally, it ran under the hedge.", "s5", "*Finally* heißt zum Schluss."],
			],
			"Eine Geschichte mit Anfang, Überraschung und Schluss.",
		),
		mark(
			"text",
			"Der Korrektur-Detektiv",
			"In diesem Entwurf stecken vier Fehler. Finde sie!",
			[
				["Last", "Der Satzanfang ist groß. Das stimmt."],
				["tuesday", "Wochentage schreibt man groß: *Tuesday*.", true],
				["my friend and", "Hier ist alles richtig."],
				["i", "Das Wort *I* ist immer groß.", true],
				["went to the lake.", "*Went* ist die richtige Vergangenheit."],
				["We didn’t", "*Didn’t* ist richtig."],
				["saw", "Nach *didn’t* steht die Grundform: *see*.", true],
				["our dog because", "Hier ist alles richtig."],
				["ran he", "Erst die Person, dann das Verb: *he ran*.", true],
				["behind a bush.", "Hier ist alles richtig."],
			],
			"Vier Fehler, vier Treffer. Dieser Text ist jetzt druckreif.",
		),
		mixer(
			"Mach es spannend",
			"Such die Sätze, bei denen man weiterlesen will.",
			["1", "2", "3", "4"],
			[
				["Then we heard", [
					["a strange squeak behind the big oak tree.", "Man hört es und will wissen, was es ist.", true],
					["something.", "Was denn? Lass die Leserin etwas hören."],
				]],
				["", [
					["Suddenly, a tiny brown hedgehog came out!", "*Suddenly* und genaue Wörter: ein echter Höhepunkt.", true],
					["And then there was an animal.", "*And then* klingt müde, und welches Tier war es?"],
				]],
				["Finally,", [
					["it ran safely home, and we smiled.", "Ein runder Schluss mit Gefühl.", true],
					["the end.", "Was wurde aus dem Igel?"],
				]],
			],
			"Aus drei Sätzen wird eine Geschichte, die man vorlesen möchte.",
		),
	],
	tips: [
		"Gesucht sind Wörter, die eine Reihenfolge zeigen.",
		"Es heißt plötzlich und beginnt mit S.",
		"Es heißt zum Schluss und beginnt mit F.",
		"Es ist das kürzeste Wort für dich selbst.",
	],
	transfer: [
		choice(
			"t1",
			"Welcher Anfang verrät wer, wann und wo?",
			"One night Emma stood in the old museum.",
			[
				["It was very exciting.", "Wer war da, und wo?"],
				["Then she ran away.", "So beginnt keine Geschichte. Was war davor?"],
			],
			"*One night*, *Emma*, *in the old museum*: alles da.",
		),
		type("t2", "Verbessere das Wort: *We speak english in class.*", ["English"], "Sprachen schreibt man groß: *English*."),
		tap(
			"t3",
			"Ein Verb steht in der falschen Zeit. Tipp es an.",
			["Yesterday", "we walked", "to the beach", "and find", "a shell."],
			[3],
			"Es war gestern: *and found a shell*.",
		),
		choice(
			"t4",
			"Welches Wort passt? *We were asleep. … there was a loud bang!*",
			"Suddenly",
			[
				["Finally", "Das kommt erst am Schluss."],
				["First", "Vorher schliefen sie ja schon."],
			],
			"*Suddenly* bringt die Überraschung.",
		),
	],
	again: "Leos Geschichte noch einmal lesen",
	jobs: [
		"Schreib eine Geschichte mit *First*, *Then*, *Suddenly* und *Finally*.",
		"Verbessere den Entwurf eines anderen Kindes und erkläre vier Fehler.",
	],
	starts: ["Last Saturday …", "First, …", "Then we heard …", "Suddenly, …", "Finally, …"],
	ownText: true,
	card: "I wrote my first story in English. It has got a hedgehog in it!",
};

export const STORIES: StudioLesson[] = [detective, book, poems, writing];
