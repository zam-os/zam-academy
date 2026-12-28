// Lesedeck: Lesen und Medien.
import {
	atticLetter,
	bookVotes,
	brightDoor,
	busStop,
	cameraHall,
	fourDoors,
	kimsDay,
	labyrinth,
	libraryNotice,
	rainWindow,
	swapTable,
	threeSources,
	twoViews,
} from "../scenes/lesedeck";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, mixer, order, place, spot, talk, tap, tune } from "./make";

/* ---------- Lesestrategien ---------- */
const lesestrategien: StudioLesson = {
	id: "d6-lesestrategien",
	picture: libraryNotice,
	explore: {
		kind: "choose",
		options: [
			{ text: "„Worum geht es hier?“", say: "Ein Blick auf die Überschrift genügt: Es geht um die Schulbücherei." },
			{ text: "„Wann ist offen?“", say: "Leilas Augen springen über den Aushang und bleiben bei „Di und Do“ hängen." },
			{ text: "„Darf ich verlängern?“", say: "Jetzt zählt jedes Wort. Ohne den wenn-Satz wäre die Antwort falsch." },
		],
	},
	finalLook: "3",
	again: "Den Aushang noch einmal lesen",
	headline: "Ein Aushang, drei Arten zu lesen",
	hook: "Leila steht vor dem Aushang der Bücherei. Gib ihr eine Frage mit. Wohin wandern ihre Augen?",
	found:
		"Überblick, einzelne Angabe, genaue Bedingung: Der Aushang blieb gleich. Dein Ziel hat das Lesen verändert.",
	pieces: [
		{
			kind: "text",
			title: "Erst das Ziel, dann das Lesen",
			text: "Was willst du herausfinden? Danach entscheidet sich, ob du springst, suchst oder Wort für Wort liest.",
			chips: [
				[c("start", "Worum geht es?", "überfliegen")],
				[c("time", "Wann ist offen?", "suchen")],
				[c("fact", "Unter welcher Bedingung?", "genau lesen")],
			],
		},
		{
			kind: "text",
			title: "Ein kleines Wort mit Folgen",
			text: "„Verlängern ist möglich“ stimmt nur halb. Wer den wenn-Satz überspringt, steht vielleicht umsonst am Tresen.",
			chips: [
				[c("plain", "Verlängern ist möglich,"), c("fact", "wenn niemand das Buch vorgemerkt hat.", "Bedingung")],
			],
		},
		{
			kind: "text",
			title: "Hängen geblieben?",
			text: "Lies den Satz davor und danach noch einmal. Hilft das nicht, schlag nach. Zum Schluss erklärst du die Stelle selbst.",
			leads: true,
			chips: [
				[c("start", "Zusammenhang nutzen")],
				[c("middle", "Wörterbuch fragen")],
				[c("end", "mit eigenen Worten erklären")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Lesen passt?",
			"Sortiere die Leseziele: überfliegen, suchen oder genau lesen?",
			[
				["skim", "überfliegen", "start"],
				["scan", "suchen", "time"],
				["close", "genau lesen", "fact"],
			],
			[
				["Lohnt sich dieses Buch für mein Thema?", "skim", "Dafür reichen Titel, Überschriften und Bilder."],
				["Welche Abschnitte hat der Artikel?", "skim", "Überschriften zeigen den Aufbau."],
				["Wann fährt der erste Bus am Samstag?", "scan", "Du brauchst nur eine Uhrzeit."],
				["Auf welcher Seite geht es um Dachse?", "scan", "Deine Augen halten nach einem einzigen Wort Ausschau."],
				["Warum darf Lea das Buch nicht verlängern?", "close", "Dafür musst du eine Regel ganz verstehen."],
				["In welcher Reihenfolge baue ich das Regal auf?", "close", "Ein übersprungener Schritt, und das Regal wackelt."],
			],
			"Jedes Ziel hat seine Art zu lesen. Oft brauchst du nacheinander alle drei.",
		),
		mark(
			"text",
			"Sparsam markieren",
			"Ali möchte eine Kamera ausleihen. Markiere nur die beiden Bedingungen, die er erfüllen muss.",
			[
				["Die Schule besitzt vier Kameras.", "Das ist gut zu wissen, aber keine Bedingung."],
				["Ausleihen darf sie,", "Gleich danach wird es spannend: Wer darf?"],
				["wer an der Einführung teilgenommen hat", "Genau: Ohne Einführung keine Kamera.", true],
				["und die Unterschrift der Eltern mitbringt.", "Genau: Auch die Unterschrift muss da sein.", true],
				["Die Kameras liegen im Medienraum.", "Das hilft beim Abholen. Erlaubt wird damit nichts."],
				["Zu jeder gehört eine blaue Tasche.", "Schön, aber für die Frage unwichtig."],
			],
			"Zwei Markierungen reichen. Der Rest darf weiß bleiben.",
		),
		spot(
			"Augen auf beim Aushang",
			"Tippe an, wo die Antwort steht.",
			"0",
			[
				["title", 520, 64, "Schulbücherei", 28, 210],
				["days", 596, 128, "Di und Do", 28, 112],
				["term", 596, 188, "3 Wochen", 28, 112],
				["rule", 520, 287, "Verlängern nur, wenn nicht vorgemerkt.", 48, 228],
			],
			[
				["Du willst wissen, ob der Aushang dich überhaupt betrifft.", "title", "Wo steht das Thema?"],
				["Heute ist Mittwoch. Lohnt sich der Weg?", "days", "Such nach Wochentagen."],
				["Wie lange darf das Buch bei dir bleiben?", "term", "Gesucht ist eine Dauer."],
				["Zwei Kinder warten schon auf dein Buch. Darfst du es behalten?", "rule", "Das ist eine Frage nach einer Bedingung."],
			],
			"Überfliegen, suchen, genau lesen: In vier Fragen hast du alles gebraucht.",
		),
	],
	tips: [
		"Eine Bedingung steckt selten in der Überschrift.",
		"Wonach halten deine Augen Ausschau, wenn du nur zwei Tage brauchst?",
		"Lies den Satz über das Verlängern bis zum Punkt.",
	],
	slips: [
		"Die Überschrift nennt das Thema. Steht dort schon eine Bedingung?",
		"Wenn alles bunt ist, fällt die wichtige Stelle nicht mehr auf.",
	],
	jobs: ["Beantworte zwei Fragen zum Aushang und nenne deine Strategie.", "Plane, wie du einen langen Sachtext für einen Vortrag liest."],
	starts: ["Für die Öffnungstage habe ich …", "Die Bedingung lautet: …", "Dafür musste ich … lesen."],
	own: choice(
		"badger",
		"Im Lexikonartikel über Dachse willst du nur wissen, wie schwer ein Dachs wird. Wonach hältst du Ausschau?",
		"Nach Zahlen, hinter denen „kg“ steht.",
		["Nach dem Absatz mit den längsten Sätzen.", "Nach allen Wörtern, die mir neu sind."],
		"Ein Gewicht erkennst du an der Einheit. So findest du die Stelle, ohne den ganzen Artikel zu lesen.",
		"Wie sieht ein Gewicht aus, wenn es gedruckt ist?",
	),
	bonus: [
		choice(
			"games",
			"Am Spieleschrank hängt:\n„Verliehen wird nur in der Mittagspause. Wer noch ein Spiel zu Hause hat, bekommt kein zweites. Kaputte Spiele kommen in die rote Kiste.“\nBen steht in der Mittagspause da. Sein Quiz liegt seit Montag daheim. Was gilt?",
			"Heute bekommt er keines, erst muss das Quiz zurück.",
			[
				"Er bekommt eines, denn es ist gerade Mittagspause.",
				"Er bekommt eines, sobald das Quiz in der roten Kiste liegt.",
				"Er muss bis zur nächsten Mittagspause warten und darf dann.",
			],
			"Beide Bedingungen müssen stimmen: Mittagspause ja, aber zu Hause liegt noch ein Spiel. Die rote Kiste ist nur für Kaputtes da, und Warten allein ändert nichts.",
			"Prüfe Bens Lage an jedem der drei Sätze.",
		),
		order(
			"lighthouse",
			"Mia hält einen Vortrag über Leuchttürme. Ordne ihren Leseplan.",
			[
				"Eine Frage festlegen: Wie kommt das Licht so weit?",
				"Das Inhaltsverzeichnis überfliegen",
				"Das Kapitel „Licht und Linsen“ genau lesen",
				"Das Buch zuklappen und die Antwort selbst erklären",
				"Im Kapitel nachsehen, ob die Erklärung stimmt",
			],
			"Ohne Frage weiß Mia nicht, welches Kapitel sie braucht. Und ob sie es verstanden hat, zeigt sich erst beim Erklären und Nachprüfen.",
			"Was muss Mia wissen, bevor sie ein Kapitel auswählt?",
		),
	],
};

/* ---------- Textsorten ---------- */
const textsorten: StudioLesson = {
	id: "d6-textsorten",
	picture: fourDoors,
	explore: {
		kind: "choose",
		options: [
			{ text: "Text A", say: "„Mira drückte die Klinke. Die Tür blieb zu.“ Eine Erzählstimme sagt, was geschah." },
			{ text: "Text B", say: "„MIRA (leise): Hast du den Schlüssel?“ Mira spricht selbst, und du erfährst, wie." },
			{ text: "Text C", say: "„Die Tür träumt im Flur / vom Wind auf der Heide.“ Kurze Zeilen, ein Bild." },
			{ text: "Text D", say: "„Der Schlüssel hängt in der Pause im Sekretariat.“ Eine Angabe, mit der man etwas anfangen kann." },
		],
	},
	finalLook: "4",
	again: "Die vier Türtexte noch einmal lesen",
	headline: "Eine Tür, vier Texte",
	hook: "Mira steht vor einer verschlossenen Tür. Vier Texte handeln davon. Schlag sie nacheinander auf.",
	found:
		"Immer dieselbe Tür. Einmal wird erzählt, einmal gespielt, einmal gedichtet und einmal informiert.",
	pieces: [
		{
			kind: "text",
			title: "Schau auf die Form",
			text: "Wer spricht? Wie sind die Zeilen gebaut? Das verrät dir oft schon, was du vor dir hast.",
			chips: [
				[c("subject", "eine Erzählstimme", "Erzählung")],
				[c("dative", "Name und Rede", "Szene")],
				[c("time", "Verse", "Gedicht")],
				[c("fact", "sachliche Angaben", "Sachtext")],
			],
		},
		{
			kind: "text",
			title: "Frag nach der Absicht",
			text: "Beide Sätze handeln vom Schlüssel. Der eine hilft dir beim Suchen, der andere macht neugierig.",
			chips: [
				[c("fact", "Der Schlüssel hängt im Sekretariat.", "informiert")],
				[c("subject", "Seit hundert Jahren hatte ihn niemand berührt.", "erzählt")],
			],
		},
		{
			kind: "text",
			title: "Falle: der Reim",
			text: "Viele Gedichte reimen sich, andere nicht. Text C kommt ohne Reim aus. Seine Verse und die träumende Tür verraten ihn trotzdem.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Treppe und Kiste",
			"Acht Schnipsel aus vier Texten. Wohin gehört welcher?",
			[
				["story", "Erzählung", "subject"],
				["scene", "Szene", "dative"],
				["poem", "Gedicht", "time"],
				["info", "Sachtext", "fact"],
			],
			[
				["Ben schlich die Treppe hinauf. Oben brannte noch Licht.", "story", "Eine Stimme erzählt, was Ben tat."],
				["Als Lea den Deckel hob, roch es nach Meer.", "story", "Hier geschieht etwas, und jemand erzählt davon."],
				["BEN (flüstert): Ist da wer?", "scene", "Vorn steht, wer spricht, und in der Klammer, wie."],
				["LEA (hält den Deckel zu): Noch nicht gucken!", "scene", "Die Klammer sagt, was Lea auf der Bühne tut."],
				["Die Treppe seufzt, / wenn keiner geht.", "poem", "Der Schrägstrich trennt zwei Verse."],
				["Kiste voll Wind, / wohin willst du?", "poem", "Kurze Zeilen und ein Bild, das man nicht wörtlich nimmt."],
				["Das Treppenlicht geht nach zwei Minuten aus.", "info", "Das ist praktisch zu wissen und lässt sich nachprüfen."],
				["Kisten bis zehn Kilo dürfen in den Aufzug.", "info", "Der Satz nennt eine Regel."],
			],
			"Zwei Dinge, vier Textformen. Nicht das Thema entscheidet, sondern Form und Absicht.",
		),
		mark(
			"text",
			"Nur für die Bühne",
			"In dieser Szene stecken drei Spielanweisungen. Tippe sie an.",
			[
				["MIRA", "Das ist der Name. Er zeigt, wer spricht."],
				["(rüttelt an der Klinke):", "Genau: Das macht Mira, sie sagt es nicht.", true],
				["Zu!", "Das ruft Mira laut. Es ist Rede."],
				["BEN", "Das ist der Name. Er zeigt, wer spricht."],
				["(leise):", "Genau: So soll Ben sprechen.", true],
				["Pst, da kommt jemand.", "Diesen Satz sagt Ben."],
				["(Beide ducken sich.)", "Genau: Das sieht man, niemand spricht es.", true],
				["FRAU KAYA: Sucht ihr vielleicht den Schlüssel?", "Name und Rede. Was tut sie dabei? Das steht hier nicht."],
			],
			"Spielanweisungen liest niemand laut vor. Man sieht oder hört sie nur.",
		),
		mixer(
			"Aus Erzählung wird Szene",
			"„Ben fragte leise, wo der Schlüssel sei.“ Mach daraus eine Zeile für die Bühne.",
			null,
			[
				["Vorn steht:", [["Ben fragte", "So spricht eine Erzählstimme."], ["BEN", "Der Name genügt.", true]]],
				["Dahinter:", [["(leise)", "So weiß Ben, wie er sprechen soll.", true], ["leise, weil er sich fürchtete,", "Das wäre wieder erzählt."]]],
				["Und dann:", [[": Er will wissen, wo der Schlüssel ist.", "Das sagt Ben nicht selbst."], [": Wo ist der Schlüssel?", "Jetzt spricht Ben mit seinen eigenen Worten.", true]]],
			],
			"BEN (leise): Wo ist der Schlüssel? So kann man es spielen.",
		),
	],
	tips: [
		"Denk an ein Blatt, das Schauspielende bei der Probe in der Hand halten.",
		"Lies Text C laut und mach an jedem Schrägstrich eine kleine Pause.",
		"Text D soll jemandem in der Pause weiterhelfen. Wobei?",
	],
	slips: [
		"So eine Liste will informieren. Gespielt wird sie nicht.",
		"Auch Romane und Gedichte heißen manchmal nach Figuren. Sieh in den Text hinein.",
	],
	jobs: ["Ordne A bis D zu und nenne je ein Merkmal.", "Mach aus Text A eine kleine Szene mit zwei Figuren."],
	starts: ["Text A ist eine …, denn …", "Das erkenne ich an …", "Text D will …"],
	own: choice(
		"lock",
		"Auf einem Zettel steht:\n„Im Schloss der Schlüssel, / kalt wie Eis. / Er schweigt.“\nWas hast du da gefunden?",
		"Ein Gedicht, auch wenn sich nichts reimt.",
		["Einen Sachtext, denn der Schlüssel wird beschrieben.", "Eine Szene, denn der Schlüssel schweigt."],
		"Die Zeilen sind Verse, und ein Schlüssel kann eigentlich weder reden noch schweigen. Ein Reim muss nicht sein.",
		"Schau auf die Schrägstriche und auf das letzte Verb.",
	),
	bonus: [
		tap(
			"mixed",
			"Dieser Text wechselt mittendrin die Form. Tippe alle Teile an, die zu einer Szene gehören.",
			[
				"MIRA (seufzt): Schon wieder zu.",
				"Ben zog einen Zettel aus der Tasche.",
				"Darauf stand eine Nummer.",
				"BEN (liest vor): Drei, null, vier.",
				"Draußen schlug es acht.",
			],
			[0, 3],
			"Nur zwei Teile haben Name, Klammer und Rede. Die anderen drei erzählt eine Stimme von außen.",
			"Was davon könnte auf einem Rollenblatt stehen?",
		),
		choice(
			"hallway",
			"„Der Flur ist 40 Meter lang.“ – „Der Flur nahm kein Ende.“\nWas unterscheidet die beiden Sätze?",
			"Der eine gibt ein Maß an, der andere lässt den Weg fühlen.",
			[
				"Nichts, denn beide handeln vom selben Flur und seiner Länge.",
				"Der Satz ohne Zahl ist falsch, denn jeder Flur hat ein Ende.",
				"Der Satz mit der Zahl ist erzählt, der andere informiert.",
			],
			"„40 Meter“ kann man nachmessen. „Nahm kein Ende“ beschreibt, wie sich der Weg für eine Figur anfühlt. Das ist kein Fehler, sondern Gestaltung.",
			"Welchen Satz würdest du mit dem Maßband prüfen?",
		),
	],
};

/* ---------- Ariadnes Faden ---------- */
const ariadne: StudioLesson = {
	id: "d6-ariadne",
	picture: labyrinth,
	explore: {
		kind: "beats",
		calls: ["Festbinden!", "Weitergehen", "Wer ist da?", "Und zurück?"],
		captions: [
			"Kreta, vor dem Eingang: Ariadne hält Theseus ein Knäuel hin.",
			"Theseus bindet das Ende fest und geht los. Ariadne wartet.",
			"Bei jedem Schritt rollt Faden ab. Ein Gang sieht aus wie der andere.",
			"Tief im Bau stellt ihn der Minotauros, halb Mensch, halb Stier.",
			"Das Wesen ist besiegt. Theseus tastet nach dem Faden und folgt ihm zurück.",
		],
	},
	finalLook: "4",
	again: "Die Sage noch einmal lesen",
	headline: "Ein Knäuel schlägt das Labyrinth",
	hook: "Theseus muss in ein Labyrinth, aus dem niemand herausfindet. Ariadne hat eine Idee. Führ ihn hinein.",
	found: "Kein Zauber hat Theseus gerettet. Es war ein Faden, und der Einfall kam von Ariadne.",
	pieces: [
		{
			kind: "text",
			title: "Wirklich oder Sage?",
			text: "Sagen knüpfen oft an wirkliche Orte an. Kreta kannst du besuchen. Vom Minotauros wurde nur erzählt.",
			chips: [
				[c("fact", "Kreta", "wirkliche Insel")],
				[c("guess", "Minotauros", "Sagenwesen")],
			],
		},
		{
			kind: "text",
			title: "Eine Entscheidung dreht alles",
			text: "Frag bei jeder Figur: Was tut sie, und was wird dadurch möglich? Eine Stelle im Text ist dein Beleg.",
			leads: true,
			chips: [
				[c("start", "Ariadne gibt den Faden.", "Entscheidung")],
				[c("middle", "Theseus bindet ihn fest.", "Folge")],
				[c("end", "Er findet zurück.", "Ende")],
			],
		},
		{
			kind: "text",
			title: "Nicht die einzige Fassung",
			text: "Sagen wurden immer wieder neu erzählt. Darum weichen die Fassungen voneinander ab. Rede über die, die vor dir liegt.",
			look: "4",
		},
	],
	rounds: [
		place(
			"boxes",
			"Aus der Schatzkiste der Sagen",
			"Was gibt es wirklich, was gehört in die Sagenwelt, was ist ein ganz gewöhnlicher Gegenstand?",
			[
				["real", "wirklicher Ort", "fact"],
				["saga", "Sagenwesen", "guess"],
				["thing", "gewöhnlicher Gegenstand", "plain"],
			],
			[
				["die Insel Kreta", "real", "Dorthin fahren heute noch Schiffe."],
				["die Stadt Athen", "real", "Sie ist die Hauptstadt Griechenlands."],
				["ein Pferd mit Flügeln", "saga", "So ein Tier hat noch niemand im Stall gehabt."],
				["ein Wesen, halb Mensch, halb Stier", "saga", "Das gibt es nur in Geschichten."],
				["ein Knäuel Wolle", "thing", "Das liegt vielleicht auch bei dir zu Hause."],
				["ein Ruder aus Holz", "thing", "Damit kommt ein Boot voran, ganz ohne Wunder."],
			],
			"Wirkliche Orte, wunderbare Wesen, einfache Dinge: Aus dieser Mischung entsteht eine Sage.",
		),
		place(
			"rows",
			"Was wird dadurch möglich?",
			"Ordne jeder Handlung ihre Folge zu.",
			[
				["give", "Ariadne gibt Theseus das Knäuel.", "start"],
				["tie", "Theseus bindet das Ende fest.", "middle"],
				["unroll", "Beim Gehen wickelt er ab.", "middle"],
				["win", "Er besiegt den Minotauros.", "end"],
			],
			[
				["Er geht nicht mit leeren Händen los.", "give", "Was hat Theseus jetzt, das er vorher nicht hatte?"],
				["Die Spur beginnt genau am Eingang.", "tie", "Wo sitzt das feste Ende?"],
				["Hinter ihm wird der Faden immer länger.", "unroll", "Das passiert Schritt für Schritt."],
				["Niemand versperrt ihm mehr den Weg.", "win", "Wer hatte sich ihm in den Weg gestellt?"],
			],
			"Eine Handlung zieht die nächste nach sich. So untersuchst du eine Sage.",
		),
		talk(
			"Vor dem Eingang",
			"Du bist Theseus. Ariadne redet mit dir. Antworte so, dass es zur Sage passt.",
			"ariadne",
			"theseus",
			[
				[
					"Viele gingen hinein. Heraus kam keiner.",
					[
						["Dann nehme ich mein Handy mit.", "In der Sagenzeit gab es das nicht."],
						["Die Gänge sind alle gleich. Woran erkenne ich den Rückweg?", "Das ist die Frage, auf die Ariadne eine Antwort hat.", true],
						["Ich warte, bis der Wind mich hinausträgt.", "In dieser Fassung hilft kein Wind."],
					],
				],
				[
					"Nimm das Knäuel. Aber sein Ende bleibt hier.",
					[
						["Gut, ich stecke es in die Tasche.", "In der Tasche legt der Faden keine Spur."],
						["Gut, ich lasse es am Eingang fallen und gehe.", "Dann hast du drinnen nichts in der Hand."],
						["Gut, ich binde es fest, bevor ich losgehe.", "Jetzt hat die Spur einen Anfang.", true],
					],
				],
				[
					"Und wenn der Minotauros besiegt ist?",
					[
						["Dann taste ich nach dem Faden und gehe ihm nach.", "Genau so steht es in der Sage.", true],
						["Dann laufe ich immer geradeaus.", "In einem Labyrinth stößt man so an Mauern."],
						["Dann rufe ich, und du holst mich.", "Ariadne bleibt in dieser Fassung am Eingang."],
					],
				],
			],
			"So machen wir es. Ich warte hier auf dich!",
			"Der Plan steht, bevor das Abenteuer beginnt. Und er ist Ariadnes Einfall.",
		),
	],
	tips: [
		"Was bleibt in den Gängen liegen, während Theseus weitergeht?",
		"Welches von beiden könntest du heute mit dem Schiff erreichen? Gesucht ist das andere.",
		"Wann wird das feste Ende wichtig: beim Hineingehen oder später?",
	],
	slips: [
		"Der Minotauros stellt sich Theseus in den Weg. Er hilft ihm nicht.",
		"Von Wind steht nichts im Text. Wonach tastet Theseus?",
	],
	jobs: ["Nenne Ort, Sagenwesen und Ariadnes Beitrag mit Beleg.", "Erzähl den Rückweg in drei Sätzen aus Ariadnes Sicht."],
	starts: ["Die Sage spielt auf …", "Zur Sagenwelt gehört …", "Ariadne hilft, denn sie sagt: „…“"],
	own: tap(
		"wonder",
		"Vier Sätze aus vier Geschichten. Zwei davon gehören in eine Sage. Tippe sie an.",
		[
			"Der Held trägt eine Zeit lang den Himmel auf den Schultern.",
			"Eine Frau wartet am Hafen.",
			"Der Faden ist aus Schafwolle.",
			"Statt Haaren wachsen ihr Schlangen auf dem Kopf.",
		],
		[0, 3],
		"Den Himmel tragen und Schlangenhaare haben: Das ist wunderbar und kommt nur in Sagen vor. Warten und Wolle gibt es überall.",
		"Wo müsstest du sagen: „Das geht doch gar nicht“?",
	),
	bonus: [
		choice(
			"hospital",
			"Im Krankenhaus führen farbige Streifen am Boden zu den Stationen. Jemand nennt sie einen „Ariadnefaden“. Was ist gemeint?",
			"Mit ihnen findet man sich in einem unübersichtlichen Haus zurecht.",
			[
				"Sie bestehen aus Wolle und werden beim Gehen von einem Knäuel abgerollt.",
				"Sie stammen von der Insel Kreta und sind sehr alt.",
				"Sie warnen vor einem gefährlichen Wesen im Keller.",
			],
			"Übertragen wird nur, was der Faden leistet: Er zeigt den Weg durch etwas Verwirrendes. Wolle, Kreta und Minotauros spielen dabei keine Rolle.",
			"Was hat der Faden für Theseus getan?",
		),
		order(
			"icarus",
			"Jemand erzählt eine andere Sage durcheinander:\n„Ikarus stürzte ins Meer, weil das Wachs schmolz. Er war zu nah an die Sonne geflogen, obwohl ihn sein Vater vor dem Start gewarnt hatte. Die Flügel hatte der Vater aus Federn und Wachs gebaut.“\nOrdne nach der Zeit.",
			[
				"Der Vater baut Flügel aus Federn und Wachs.",
				"Er warnt Ikarus vor der Sonne.",
				"Ikarus fliegt zu hoch.",
				"Das Wachs schmilzt.",
				"Ikarus stürzt ins Meer.",
			],
			"„Hatte gebaut“, „gewarnt hatte“ und „war geflogen“ liegen vor dem Sturz. Und erst schmilzt das Wachs, dann halten die Flügel nicht mehr.",
			"Such zuerst die Formen mit „hatte“ und „war“.",
		),
	],
};

/* ---------- Figuren und Orte ---------- */
const figuren: StudioLesson = {
	id: "d6-figuren",
	picture: brightDoor,
	explore: {
		kind: "beats",
		calls: ["Was denkt sie?", "Jo schaut her", "Und jetzt?"],
		captions: [
			"Mina steht im dunklen Flur. Ihr Blatt hält sie mit beiden Händen fest.",
			"„Vielleicht lachen sie“, denkt Mina.",
			"Jo entdeckt sie und lächelt.",
			"Mina richtet sich auf und tritt ein.",
		],
	},
	finalLook: "3",
	again: "Die Szene im Flur noch einmal lesen",
	headline: "Was zwei Hände verraten",
	hook: "Niemand sagt dir, wie es Mina geht. Herausfinden kannst du es trotzdem. Begleite sie bis ins Klassenzimmer.",
	found: "Kein Satz hat Minas Gefühl genannt. Du hast es aus Händen, Gedanken und Schritten gelesen.",
	pieces: [
		{
			kind: "text",
			title: "Erst sehen, dann deuten",
			text: "Das Wort „unsicher“ steht nirgends. Es ist deine Deutung. Sie überzeugt, wenn du eine Stelle dazu zeigst.",
			leads: true,
			chips: [
				[c("start", "Sie hält ihr Blatt fest.", "beobachtet")],
				[c("middle", "„Vielleicht lachen sie“", "zitiert")],
				[c("end", "Mina wirkt unsicher.", "gedeutet")],
			],
		},
		{
			kind: "text",
			title: "Vorsichtige Wörter",
			text: "In Minas Kopf kannst du nicht schauen. „Wirkt“, „scheint“ und „vielleicht“ zeigen, dass du deutest.",
			chips: [
				[c("guess", "Mina ist ein Angsthase.", "behauptet")],
				[c("fact", "Mina scheint sich zu fürchten.", "gedeutet")],
			],
		},
		{
			kind: "text",
			title: "Orte erzählen mit",
			text: "Dunkler Flur, helles Zimmer: Das passt zu Minas Weg. Eine feste Regel ist es nicht. Dunkelheit kann auch gemütlich sein.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Sami und der Stein",
			"Lies: Sami drehte den Stein um. „Den kenne ich“, murmelte er. Schnell steckte er ihn ein. – Was ist Beobachtung, was Zitat, was Deutung?",
			[
				["seen", "Beobachtung", "start"],
				["quote", "Zitat", "middle"],
				["sense", "Deutung", "end"],
			],
			[
				["Sami dreht einen Stein um.", "seen", "Das tut Sami. Es steht so da, nur nicht wörtlich."],
				["Der Stein landet in Samis Tasche.", "seen", "Das wird erzählt, hier in deinen Worten."],
				["„Den kenne ich“", "quote", "Vergleiche die Wörter und die Anführungszeichen."],
				["„Schnell steckte er ihn ein“", "quote", "Wort für Wort aus dem Text."],
				["Den Fund will Sami wohl für sich behalten.", "sense", "„Wohl“ verrät: Hier schließt jemand etwas."],
				["Der Stein scheint eine Erinnerung zu wecken.", "sense", "Davon steht nichts da. Es ist ein Gedanke zum Text."],
			],
			"Beobachtung und Zitat stehen im Text. Die Deutung kommt von dir.",
		),
		mark(
			"text",
			"Belege sammeln",
			"Tippe zwei Stellen an, die zu „Mina wirkt am Anfang unsicher“ passen.",
			[
				["Mina stand vor dem hellen Klassenzimmer.", "Das nennt nur, wo sie steht."],
				["Sie hielt ihr Blatt mit beiden Händen fest.", "Genau: Wer unsicher ist, hält sich gern an etwas fest.", true],
				["„Vielleicht lachen sie“, dachte sie.", "Genau: Ihr Gedanke verrät die Sorge.", true],
				["Jo lächelte sie an.", "Das tut Jo. Du brauchst Stellen über Mina."],
				["Mina richtete sich auf", "Hier verändert sich schon etwas."],
				["und trat ein.", "Das passt eher zu Mut."],
			],
			"Eine Handlung und ein Gedanke: Mit zwei Belegen steht deine Deutung fest.",
		),
		mixer(
			"Eine Deutung, die hält",
			"Schreib über Minas Veränderung. Wähle, was sich belegen lässt.",
			["1", "2", "2", "3"],
			[
				["Nach Jos Lächeln", [["wirkt Mina mutiger.", "Vorsichtig und trotzdem klar.", true], ["ist Mina die Mutigste von allen.", "Von den anderen weißt du nichts."]]],
				["Das zeigt die Stelle", [["„Mina war nun sehr mutig“.", "Dieser Satz steht nicht im Text."], ["„richtete sie sich auf“.", "Wort für Wort aus dem Text.", true]]],
				["Vielleicht", [["hat ihr Jos freundlicher Blick geholfen.", "„Vielleicht“ passt: Es ist ein guter Schluss.", true], ["steht auf dem Blatt ein Geheimnis.", "Dazu gibt der Text keinen Hinweis."]]],
			],
			"Aussage, Beleg, vorsichtige Deutung: Daran ist nichts zu rütteln.",
		),
	],
	tips: [
		"Zu welcher Aussage kannst du mit dem Finger auf eine Stelle zeigen?",
		"Vergleiche Wort für Wort mit dem Übungstext.",
		"Wer kann in einen fremden Kopf schauen? Such die Aussage, die das nicht behauptet.",
	],
	slips: [
		"Woher willst du wissen, wie Mina sonst ist? Der Text zeigt nur diesen Moment.",
		"Ein dunkler Flur macht niemanden wütend. Was denkt Mina?",
	],
	jobs: ["Beschreibe, wie sich Mina verändert, mit einem Zitat.", "Erkläre, wie Flur und Klassenzimmer zur Szene passen."],
	starts: ["Am Anfang wirkt Mina …", "Das zeigt die Stelle „…“.", "Später scheint sie …"],
	own: choice(
		"phone",
		"„Opa legte das Telefon weg und sah lange aus dem Fenster.“\nWelche Aussage beobachtet nur?",
		"Er schaut eine Weile hinaus.",
		["Er hat schlechte Nachrichten bekommen.", "Er wäre jetzt lieber draußen."],
		"Dass Opa hinausschaut, steht da. Warum er das tut, bleibt offen. Die beiden anderen Sätze sind Vermutungen.",
		"Was könnte eine Kamera aufnehmen?",
	),
	bonus: [
		choice(
			"ticket",
			"„Lea lachte laut. Ihre Finger zerdrückten dabei die Eintrittskarte.“\nWelche Deutung passt zu beiden Sätzen?",
			"Lea lacht zwar, scheint aber angespannt zu sein.",
			[
				"Lea freut sich sehr, denn wer laut lacht, ist immer fröhlich.",
				"Lea ärgert sich darüber, was die Karte gekostet hat.",
				"Lea hat große Kraft, weil sie Karten zerdrücken kann.",
			],
			"Das Lachen klingt fröhlich, die Finger erzählen etwas anderes. Eine gute Deutung nimmt beide Beobachtungen ernst und bleibt vorsichtig.",
			"Welche Deutung lässt keinen der beiden Sätze weg?",
		),
		tap(
			"toomuch",
			"Ein Kind schreibt über Mina. Zwei Sätze behaupten mehr, als der Text hergibt. Tippe sie an.",
			[
				"Mina hält ihr Blatt fest.",
				"Auf dem Blatt steht ein trauriges Lied.",
				"Sie fürchtet offenbar, dass jemand lacht.",
				"Nach Jos Lächeln tritt sie ein.",
				"Seitdem hat sie nie wieder Angst.",
			],
			[1, 4],
			"Was auf dem Blatt steht, erfährt man nicht. Und der Text endet an der Tür: Über Minas Zukunft sagt er nichts.",
			"Such zu jedem Satz die Stelle. Wo findest du keine?",
		),
	],
};

/* ---------- Perspektivwechsel ---------- */
const perspektive: StudioLesson = {
	id: "d6-perspektive",
	picture: twoViews,
	explore: {
		kind: "choose",
		options: [
			{ text: "Mit Minas Augen", say: "Du siehst Jo lächeln. Und du weißt genau, was auf deinem Blatt steht." },
			{ text: "Mit Jos Augen", say: "Du siehst Mina und die Rückseite ihres Blattes. Was darauf steht, bleibt dir verborgen." },
		],
	},
	finalLook: "2",
	again: "Die Szene an der Tür noch einmal lesen",
	headline: "Was Jo nicht wissen kann",
	hook: "Eine offene Tür, zwei Köpfe. Schlüpf in beide hinein. Was weißt du jeweils?",
	found: "Dieselbe Tür, derselbe Moment. Aber Mina weiß etwas, das Jo nicht weiß. Beim Erzählen zählt genau das.",
	pieces: [
		{
			kind: "text",
			title: "Was bleibt, was wird neu?",
			text: "Flur, Blatt, Lächeln, Eintreten: Die Handlung behältst du. Neu sind die Augen, durch die wir sie sehen.",
			chips: [
				[c("plain", "Jo sah Mina im Flur.", "Erzählstimme")],
				[c("subject", "Ich sah Mina im Flur.", "Jo")],
				[c("time", "Ich sah Jo durch die Tür.", "Mina")],
			],
		},
		{
			kind: "text",
			title: "Vermuten ist erlaubt",
			text: "Minas Gedanken kennt Jo nicht. Raten darf Jo trotzdem, wenn man merkt, dass es geraten ist.",
			chips: [
				[c("guess", "Mina hatte Angst.", "zu sicher")],
				[c("fact", "Vielleicht hatte Mina Angst.", "vermutet")],
			],
		},
		{
			kind: "text",
			title: "Neues Wissen braucht ein Ereignis",
			text: "Soll Jo das Blatt später kennen? Dann muss vorher etwas passieren.",
			leads: true,
			chips: [
				[c("start", "Jo kennt das Blatt nicht.")],
				[c("middle", "Mina zeigt es Jo.")],
				[c("end", "Jetzt weiß Jo Bescheid.")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"In Jos Kopf",
			"Was hat Jo gesehen? Was kann Jo vermuten? Was bleibt verborgen?",
			[
				["seen", "gesehen", "fact"],
				["guess", "vermutet", "time"],
				["hidden", "bleibt verborgen", "guess"],
			],
			[
				["Mina steht im Flur.", "seen", "Die Tür ist offen."],
				["Mina hält ein Blatt fest.", "seen", "Das sieht man von der Tür aus."],
				["Vielleicht ist Mina nervös.", "guess", "„Vielleicht“ macht den Satz erlaubt."],
				["Sie wartet wohl auf ein Zeichen.", "guess", "„Wohl“ zeigt: Jo rät."],
				["Auf dem Blatt stehen zwölf Zeilen.", "hidden", "So nah war Jo nicht dran."],
				["Mina denkt gerade an ihren Bruder.", "hidden", "Gedanken kann man nicht sehen."],
			],
			"Gesehenes darf Jo erzählen, Vermutetes kennzeichnen, Verborgenes weglassen.",
		),
		mark(
			"text",
			"Ertappt!",
			"Ein Kind schreibt aus Jos Sicht. Zwei Stellen kann Jo gar nicht wissen. Tippe sie an.",
			[
				["Ich wartete im Klassenzimmer.", "Das hat Jo selbst erlebt."],
				["Durch die Tür sah ich Mina.", "Das konnte Jo sehen."],
				["Sie dachte an einen schlechten Traum.", "Genau: In Minas Kopf kann Jo nicht schauen.", true],
				["Ich lächelte ihr zu.", "Das tut Jo selbst."],
				["Auf ihrem Blatt stand ein Lied,", "Genau: Jo hat das Blatt nie gelesen.", true],
				["und sie kam herein.", "Das hat Jo gesehen."],
			],
			"Zwei Sätze zu viel gewusst. Ohne sie stimmt die Perspektive.",
		),
		mixer(
			"Aus „Jo“ wird „ich“",
			"Schreib die Sätze so um, dass Jo selbst erzählt.",
			["0", "0", "0", "2"],
			[
				["„Jo wartete im Klassenzimmer.“ →", [["Ich wartete im Flur.", "Dann stünde Jo ja bei Mina. Der Ort bleibt gleich."], ["Ich wartete im Klassenzimmer.", "Neue Sicht, gleicher Ort.", true]]],
				["„Jo lächelte.“ →", [["Ich lächelte sie an.", "Jo ist jetzt „ich“.", true], ["Jo lächelte mich an.", "So würde Mina erzählen."]]],
				["„Was auf dem Blatt stand, wusste Jo nicht.“ →", [["Auf dem Blatt stand ihr Gedicht.", "Das weiß Jo nicht."], ["Was wohl auf dem Blatt stand?", "Eine Frage zeigt die Lücke.", true]]],
			],
			"Handlung behalten, Augen gewechselt, Lücke gelassen.",
		),
	],
	tips: [
		"Ein Ich kann keine Gedanken lesen. Welcher Satz käme ohne diese Gabe aus?",
		"Kannte Jo den Text auf dem Blatt, als die Szene endete?",
		"Bei welcher Methode musst du überlegen, was eine Figur weiß?",
	],
	slips: [
		"Gedanken lesen kann Jo nicht. Wie klingt es, wenn Jo nur rät?",
		"Dieser Satz widerspricht sich selbst.",
	],
	jobs: ["Erzähl die Szene als Jo, mit einer Vermutung.", "Erzähl weiter: Jo erfährt etwas Neues über das Blatt."],
	starts: ["Ich sah …", "Vielleicht …", "Was auf dem Blatt stand, …"],
	own: choice(
		"minaview",
		"Jetzt erzählt Mina. Welcher Satz geht?",
		"Jo lächelte. Ob meine zitternden Hände auffielen?",
		["Jo lächelte und dachte: Die schafft das.", "Ich sah, wie ich bleich im Flur stand."],
		"Als Mina kannst du dich fragen, was Jo bemerkt. Jos Gedanken und dein eigenes Gesicht siehst du nicht.",
		"Stell dich in den Flur. Was siehst du von dort?",
	),
	bonus: [
		tap(
			"slip",
			"Tom soll selbst erzählen. An zwei Stellen rutscht die Geschichte aus seinem Kopf heraus. Tippe sie an.",
			[
				"Hinter der Tür überlegte Frau Kaya, ob sie rufen sollte.",
				"Ich drückte mich an die Wand.",
				"„Tom?“, sagte sie und freute sich heimlich.",
				"Mein Herz klopfte.",
				"Ich nickte.",
			],
			[0, 2],
			"Was Frau Kaya überlegt und worüber sie sich heimlich freut, kann Tom nicht wissen. Wand, Herz und Nicken erlebt er selbst.",
			"Prüfe jeden Satz: Hat Tom das gesehen, gehört oder gefühlt?",
		),
		choice(
			"newevent",
			"Jo erzählt am Ende: „Auf dem Blatt stand ein Rätsel.“\nWelcher Satz muss vorher kommen, damit das passt?",
			"Mina setzte sich neben mich und hielt mir das Blatt hin.",
			[
				"Mina hatte das Blatt am Abend vorher ganz allein in ihrem Zimmer beschrieben.",
				"Ich mag Rätsel, seit ich lesen kann.",
				"Das Blatt war aus kariertem Papier, das sah ich sofort.",
			],
			"Jo muss den Text zu sehen bekommen. Vom Abend in Minas Zimmer weiß Jo nichts, und Karopapier oder Rätselliebe verraten den Inhalt nicht.",
			"Wodurch bekommt Jo den Text zu Gesicht?",
		),
	],
};

/* ---------- Klang und Bilder ---------- */
const gedicht: StudioLesson = {
	id: "d6-gedicht",
	picture: rainWindow,
	explore: {
		kind: "words",
		slots: ["Der Regen", ["fällt", "klopft"], "ans Fenster", ["leise,", "sacht,"], "der Hof liegt still in dunkler Nacht."],
		goal: "a1 b1",
		say: "Jetzt klopft jemand an, und „sacht“ klingt mit „Nacht“ zusammen.",
		also: {
			"a0 b0": "So weit stimmt alles. Aber es klingt noch wie ein Wetterbericht.",
			"a1 b0": "Der Regen klopft an. Nur das Versende passt noch nicht zu „Nacht“.",
			"a0 b1": "Es reimt sich. Der Regen selbst ist noch blass.",
		},
	},
	finalLook: "a1 b1",
	again: "Das Regengedicht noch einmal lesen",
	headline: "Wenn der Regen anklopft",
	hook: "Zwei Wörter sind noch blass. Tausche sie, bis der Regen anklopft und sich die Verse reimen.",
	found: "Ein Verb hat den Regen lebendig gemacht. Ein Wort am Versende hat zwei Zeilen verbunden.",
	pieces: [
		{
			kind: "listen",
			title: "Hör dem Regen zu",
			text: "Vier Verse. Achte auf die Wörter am Ende und auf das Geräusch im dritten Vers.",
			cues: [
				[0, "v1"],
				[2.4, "v2"],
				[5, "v3"],
				[8.3, "v4"],
			],
		},
		{
			kind: "text",
			title: "Benennen und erklären",
			text: "Den Namen des Mittels zu kennen ist der Anfang. Sag auch, was man dadurch hört oder vor sich sieht.",
			chips: [
				[c("time", "sacht – Nacht", "Reim")],
				[c("dative", "Plitsch, platsch!", "Lautmalerei")],
				[c("subject", "Der Regen klopft.", "Personifikation")],
			],
		},
		{
			kind: "text",
			title: "Mit „wie“ oder ohne?",
			text: "Der Vergleich stellt zwei Dinge nebeneinander. Die Personifikation lässt ein Ding handeln wie einen Menschen.",
			chips: [
				[c("place", "Der Wind klingt wie eine Flöte.", "Vergleich")],
				[c("subject", "Der Wind flüstert.", "Personifikation")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sturm im Hof",
			"Schnipsel aus einem Sturmgedicht. Welches Mittel steckt darin?",
			[
				["rhyme", "Reim", "time"],
				["sound", "Lautmalerei", "dative"],
				["person", "Personifikation", "subject"],
				["compare", "Vergleich", "place"],
			],
			[
				["Haus – raus", "rhyme", "Lies die beiden Wörter laut hintereinander."],
				["Dach – wach", "rhyme", "Zwei Versenden, ein Klang."],
				["Klipp, klapp!", "sound", "So klingt der Deckel der Mülltonne."],
				["Huiii!", "sound", "Das Wort ahmt den Wind nach."],
				["Ein Blatt tanzt Walzer.", "person", "Tanzen können sonst Menschen."],
				["Die Tonne schimpft.", "person", "Eine Tonne, die schimpft?"],
				["Der Mond hängt da wie ein Teller.", "compare", "Zwei Dinge, verbunden durch ein kleines Wort."],
				["Der Ast knackt wie trockenes Brot.", "compare", "Such das Wort, das Ast und Brot verbindet."],
			],
			"Klang für die Ohren, Bilder für die Augen. Ein Sturm braucht beides.",
		),
		mixer(
			"Das Gewitter kommt",
			"Such für jede Lücke das Stärkere: einen Reim, ein Geräusch, ein Bild.",
			null,
			[
				["„Die Wolke ist so schwarz wie Teer,“", [["„der Regen kommt dann später auch.“", "Hör hin: „Teer“ und „auch“ klingen nicht zusammen."], ["„der Regen läuft ihr hinterher.“", "„Teer“ und „hinterher“: Das reimt sich.", true]]],
				["Dann das Geräusch:", [["„Krach! Rumms!“", "Das hört man schon beim Lesen.", true], ["„Es war ziemlich laut.“", "Das sagt nur, dass etwas laut war."]]],
				["Und der Blitz?", [["„Der Blitz ist hell.“", "Das stimmt, malt aber kein Bild."], ["„Der Blitz malt Zacken an die Wand.“", "Der Blitz wird zum Maler: eine Personifikation.", true]]],
			],
			"Reim, Geräusch, Bild: So zieht ein Gewitter durch drei Zeilen.",
		),
		place(
			"rows",
			"Und was bewirkt das?",
			"Ordne jedem Vers zu, was er vor Augen oder Ohren stellt.",
			[
				["knock", "Der Regen klopft ans Fenster.", "subject"],
				["still", "Der Hof liegt still.", "place"],
				["plop", "Plitsch, platsch!", "dative"],
				["who", "Wer hört das Gedicht?", "time"],
			],
			[
				["Es ist, als wollte jemand herein.", "knock", "Wer klopft sonst ans Fenster?"],
				["Draußen rührt sich nichts.", "still", "Welcher Vers handelt von Ruhe?"],
				["Man hört die Tropfen aufschlagen.", "plop", "Welcher Vers macht selbst ein Geräusch?"],
				["Die Lesenden fühlen sich angesprochen.", "who", "Welcher Vers endet mit einer Frage?"],
			],
			"Genau das ist eine Wirkung: was der Vers bei dir auslöst.",
		),
	],
	tips: [
		"Sprich die beiden Wörter laut. Woran erinnern sie dich?",
		"Such den Satz, in dem zwei Dinge nebeneinanderstehen.",
		"Stell dir vor, wer sonst an dein Fenster klopft.",
	],
	slips: [
		"Gemessen wird in Zahlen. Hier klingt etwas.",
		"Ein Reim steht am Ende zweier Verse, und nicht jedes Gedicht hat einen.",
	],
	jobs: ["Finde Reim, Lautmalerei und Bild und erkläre eines genauer.", "Schreib vier Verse über ein Wettergeräusch."],
	starts: ["Im Gedicht reimen sich …", "Das Wort „…“ ahmt … nach.", "Dadurch stelle ich mir vor, …"],
	own: choice(
		"moonrhyme",
		"„Der Mond steht überm Schlossturm rund,“\nWie geht es weiter, damit ein Paarreim entsteht?",
		"„und bellend grüßt ihn unser Hund.“",
		["„und leise schläft die ganze Stadt.“", "„und rundherum ist alles still.“"],
		"Beim Paarreim klingen zwei Verse hintereinander gleich aus: „rund“ und „Hund“. Ein „rund“ mitten im Vers genügt nicht.",
		"Lies nur die letzten Wörter der Verse laut.",
	),
	bonus: [
		choice(
			"stairs",
			"„Die alte Treppe stöhnt bei jedem Schritt.“\nWas leistet dieses Bild?",
			"Man hört das Knarren und spürt, wie müde die Treppe ist.",
			[
				"Man erfährt, dass die Treppe viele Stufen hat und steil ist.",
				"Es vergleicht zwei Treppen miteinander, eine alte und eine neue.",
				"Es reimt sich auf „Schritt“ und klingt deshalb schön.",
			],
			"„Stöhnen“ tut sonst ein erschöpfter Mensch. Das Verb bringt ein Geräusch und ein Gefühl zugleich mit. Ein Reim oder ein Vergleich steckt hier nicht.",
			"Wer stöhnt sonst, und wie klingt das?",
		),
		tap(
			"busride",
			"In welchen Versen handelt ein Ding wie ein Mensch? Tippe sie an.",
			[
				"Der Bus kommt wie ein Käfer an,",
				"der Fahrer winkt mir freundlich zu.",
				"Die Ampel zwinkert dann und wann,",
				"die Straße gähnt und gibt noch Ruh.",
				"Ich setze mich ans Fenster.",
			],
			[2, 3],
			"Ampel und Straße sind Dinge, die zwinkern und gähnen: Personifikationen. „Wie ein Käfer“ ist ein Vergleich, und der Fahrer ist wirklich ein Mensch.",
			"Frag bei jedem Vers: Wer handelt, ein Mensch oder ein Ding?",
		),
	],
};

/* ---------- Ein ganzes Buch ---------- */
const ganzschrift: StudioLesson = {
	id: "d6-ganzschrift",
	picture: atticLetter,
	explore: {
		kind: "beats",
		calls: ["Kapitel 1", "Kapitel 2", "Kapitel 3"],
		captions: [
			"Ein Buch, ein Brief mit Siegel. Blättere um.",
			"Mina findet den Brief an der Dachluke.",
			"Sie fragt ihren Bruder, wem das Siegel gehört.",
			"Sie steckt den Brief wieder ein. Erst als es unten still ist, steigt sie zur Luke hinauf.",
		],
	},
	finalLook: "3",
	again: "Die drei Kapitel noch einmal lesen",
	headline: "Der Brief an der Dachluke",
	hook: "Blättere durch drei Kapitel. Merk dir jedes Mal, was sich für Mina verändert.",
	found: "Sie findet, sie fragt, sie wagt es. Solche Wendungen gehören in dein Lesetagebuch.",
	pieces: [
		{
			kind: "text",
			title: "Eine Stelle, drei Spalten",
			text: "Was geschieht? Wo steht es? Was fragst du dich dabei? Halte die drei Dinge auseinander.",
			chips: [
				[c("fact", "Mina steigt zur Luke.", "Ereignis")],
				[c("place", "Kap. 3: „als es unten still wurde“", "Fundstelle")],
				[c("guess", "Wer soll sie nicht hören?", "Lesefrage")],
			],
		},
		{
			kind: "text",
			title: "Zögern, ohne dass es dasteht",
			text: "„Sie steckte den Brief wieder ein.“ Das Wort „zögern“ fehlt, und doch spürst du es. Solche Sätze lohnen einen Eintrag.",
			look: "3",
		},
		{
			kind: "text",
			title: "Buch und Hörbuch",
			text: "Nimm dieselbe Stelle in beiden Fassungen. Womit zeigt das Buch Minas Zögern, womit die Stimme?",
			chips: [
				[c("plain", "„steckte den Brief wieder ein“", "Buch")],
				[c("time", "eine lange Pause", "Hörbuch")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Das Lesetagebuch ordnen",
			"Sechs Notizen liegen durcheinander. In welche Spalte gehören sie?",
			[
				["event", "Ereignis", "fact"],
				["proof", "Beleg", "place"],
				["ask", "Lesefrage", "guess"],
			],
			[
				["Mina findet einen versiegelten Brief.", "event", "Das geschieht in Kapitel 1."],
				["Mina fragt ihren Bruder um Rat.", "event", "Das geschieht in Kapitel 2."],
				["Kap. 3: „stieg sie zur Luke hinauf“", "proof", "Kapitel und Wortlaut: So findet man die Stelle wieder."],
				["Kap. 3: „Sie steckte den Brief wieder ein“", "proof", "Achte auf die Anführungszeichen und die Fundstelle."],
				["Wer hat den Brief geschrieben?", "ask", "Das möchtest du beim Weiterlesen erfahren."],
				["Was sieht Mina durch die Luke?", "ask", "Das hat das Buch noch nicht verraten."],
			],
			"Ereignis, Beleg, Frage: Mit drei Spalten findest du jede Stelle wieder.",
		),
		mark(
			"text",
			"Es sich anders überlegen",
			"Aus Kapitel 4. Tippe die zwei Stellen an, an denen Mina umschwenkt.",
			[
				["Mina hob die Hand zum Klopfen", "Noch will sie anklopfen."],
				["und ließ sie wieder sinken.", "Genau: Sie klopft doch nicht.", true],
				["Unten klapperte Geschirr.", "Das ist ein Geräusch im Haus."],
				["Sie war schon auf der Treppe,", "Sie ist unterwegs. Warte auf die Wendung."],
				["da kehrte sie um.", "Genau: Sie entscheidet sich neu.", true],
				["Es roch nach altem Holz.", "Das beschreibt den Ort."],
			],
			"Zwei Wendungen auf einer halben Seite. Beide sind einen Eintrag wert.",
		),
		talk(
			"Ein Buch für Tom",
			"Du bist Leila. Tom sucht etwas zum Lesen. Empfiehl ihm das Buch von der Dachluke.",
			"tom",
			"leila",
			[
				[
					"Ist das Buch gut?",
					[
						["Ja, total!", "Und warum? Tom braucht ein Beispiel."],
						["Mich hat gepackt, wie Mina nachts zur Luke steigt.", "Eine Stelle sagt mehr als „gut“.", true],
						["Es ist ziemlich dick.", "Das hilft Tom nicht bei der Wahl."],
					],
				],
				[
					"Und worum geht es?",
					[
						["Um einen Brief mit fremdem Siegel. Mehr verrate ich nicht.", "Tom weiß genug und bleibt neugierig.", true],
						["Ich erzähle dir gleich das Ende.", "Dann ist die Spannung weg."],
						["Lies halt den Klappentext.", "Tom hat dich gefragt."],
					],
				],
				[
					"Hm, sonst lese ich nur über Fußball.",
					[
						["Dann ist dir nicht zu helfen.", "So greift Tom nie zu dem Buch."],
						["Fußballbücher sind langweilig.", "Das macht Toms Geschmack schlecht."],
						["Magst du Geheimnisse? Dann probier Kapitel 1.", "Du gehst auf Tom ein und machst es ihm leicht.", true],
					],
				],
			],
			"Ein Kapitel, das schaffe ich heute noch.",
			"Beispiel, kein Ende verraten, auf Tom eingegangen: eine gute Empfehlung.",
		),
	],
	tips: [
		"Ein anderes Kind will deine Notiz nachprüfen. Was braucht es dafür?",
		"In diese Spalte kommt, was du noch nicht weißt.",
		"Was muss gleich bleiben, wenn man zwei Fassungen vergleicht?",
	],
	slips: [
		"Damit weiß man, wie dick das Buch ist. Und deine Beobachtung?",
		"Ohne Beispiel kann niemand nachsehen, was du meinst.",
	],
	jobs: ["Schreib zu Kapitel 3 Notiz, Beleg und Frage.", "Empfiehl ein Buch mit einer Schlüsselstelle."],
	starts: ["In Kapitel 3 …", "Der Beleg steht in …: „…“", "Ich frage mich, ob …"],
	own: choice(
		"hesitate",
		"Du willst belegen, dass Mina zögert. Welche Stelle nimmst du?",
		"„Sie steckte den Brief wieder ein.“",
		["„Mina findet einen Brief an der Dachluke.“", "„Wem gehört das Siegel?“"],
		"Mina hatte den Brief schon herausgeholt und packt ihn doch weg. Finden und Fragen zeigen kein Zögern.",
		"Wo fängt Mina etwas an und lässt es wieder?",
	),
	bonus: [
		order(
			"advice",
			"Eine Buchempfehlung ist durcheinandergeraten. Ordne sie.",
			[
				"„Der Brief unterm Dach“ heißt mein Buch.",
				"Darin findet Mina einen Brief mit einem fremden Siegel.",
				"Am besten gefällt mir das dritte Kapitel,",
				"denn dort steigt sie allein im Dunkeln zur Luke hinauf.",
				"Wer Geheimnisse mag, sollte heute noch anfangen.",
			],
			"„Darin“ braucht vorher den Titel, „denn dort“ schließt an das Kapitel an. Die Aufforderung steht am Schluss, wenn alle neugierig sind.",
			"Achte auf die kleinen Wörter „darin“ und „dort“.",
		),
		choice(
			"audio",
			"Im Hörbuch knarrt in Kapitel 3 eine Treppe, und die Stimme wird langsamer. Im Buch steht nur: „stieg sie zur Luke hinauf“.\nWas schreibst du in deinen Vergleich?",
			"Im Buch stelle ich mir Geräusche selbst vor, hier hört man die Spannung.",
			[
				"Das Hörbuch ist falsch, denn im Buch steht kein Wort von einer Treppe, die knarrt.",
				"Das Hörbuch ist besser, weil es länger dauert.",
				"Beide sind gleich, denn Mina steigt beide Male hinauf.",
			],
			"Ein Vergleich beschreibt, womit jede Fassung wirkt: das Buch mit Worten, die Hörfassung mit Stimme und Geräusch. Ein Zusatz ist kein Fehler, und die Länge sagt nichts über die Wirkung.",
			"Welcher Satz sagt etwas über beide Fassungen und ihre Wirkung?",
		),
	],
};

/* ---------- Bericht, Beschreibung, Anleitung ---------- */
const sachtexte: StudioLesson = {
	id: "d6-sachtexte",
	picture: swapTable,
	explore: {
		kind: "choose",
		options: [
			{ text: "Was geschah?", say: "Ein Bericht antwortet: Am Montag eröffnete die 6b im Schulhaus den Tauschtisch." },
			{ text: "Wie sieht er aus?", say: "Eine Beschreibung antwortet: Der Tisch ist rechteckig, hell und einen Meter breit." },
			{ text: "Wie geht das?", say: "Eine Anleitung antwortet: Leg dein Buch ab und nimm eine Tauschmarke." },
		],
	},
	finalLook: "3",
	again: "Die drei Tischtexte noch einmal lesen",
	headline: "Drei Fragen an einen Tisch",
	hook: "Ein Tisch, drei Fragen. Stell sie nacheinander und schau, welcher Text dir antwortet.",
	found: "Dreimal ging es um denselben Tisch. Erst die Frage dahinter zeigt, was für ein Text es ist.",
	pieces: [
		{
			kind: "text",
			title: "Drei Fragen, drei Texte",
			text: "Ein Bericht hält ein Ereignis fest, eine Beschreibung Merkmale, eine Anleitung Schritte zum Nachmachen.",
			chips: [
				[c("time", "Was geschah?", "Bericht")],
				[c("place", "Wie ist es?", "Beschreibung")],
				[c("start", "Wie geht es?", "Anleitung")],
			],
		},
		{
			kind: "text",
			title: "Ein Verb reicht nicht",
			text: "„Kommt herein!“ kann auch in einem Bericht stehen, wenn es jemand gerufen hat. Prüfe Zweck, Aufbau und Sprache zusammen.",
			look: "1",
		},
		{
			kind: "text",
			title: "Laut wem?",
			text: "Dreißig Bücher am ersten Tag: Woher weiß man das? „Laut“ nennt die Quelle. Was niemand weiß, lässt du offen.",
			chips: [
				[c("fact", "Laut Klassenleitung wurden dreißig Bücher getauscht.", "mit Quelle")],
				[c("guess", "Alle waren begeistert.", "ohne Quelle")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Rund ums Schulbeet",
			"Bericht, Beschreibung oder Anleitung? Sortiere die Sätze.",
			[
				["report", "Bericht", "time"],
				["describe", "Beschreibung", "place"],
				["guide", "Anleitung", "start"],
			],
			[
				["Am Freitag pflanzte die 6a zwölf Erdbeeren.", "report", "Wer tat was, und wann?"],
				["Gegen elf Uhr fiel die Gießkanne um.", "report", "Hier ist etwas passiert."],
				["Das Beet ist zwei Meter lang und liegt am Zaun.", "describe", "Es geschieht nichts. Du erfährst Länge und Lage."],
				["Die Kanne ist grün und aus Blech.", "describe", "Farbe und Material sind Merkmale."],
				["Drück die Erde rund um die Pflanze fest.", "guide", "Der Satz fordert dich zu etwas auf."],
				["Gieß morgens statt in der Mittagssonne.", "guide", "Das sollst du so machen."],
			],
			"Ein Beet, drei Textsorten. Die Frage dahinter hat entschieden.",
		),
		mark(
			"text",
			"Zwei Sätze haben sich verirrt",
			"Hier soll nur ein Regal beschrieben werden. Tippe die beiden Sätze an, die nicht passen.",
			[
				["Das Regal ist zwei Meter hoch.", "Eine Höhe ist ein Merkmal. Der Satz passt."],
				["Es hat fünf Böden aus Holz.", "Anzahl und Material: Das beschreibt."],
				["Am Dienstag fiel ein Buch herunter.", "Genau: Das ist ein Ereignis und gehört in einen Bericht.", true],
				["Die Kanten sind abgerundet.", "So sieht das Regal aus. Der Satz passt."],
				["Stell schwere Bücher nach unten.", "Genau: Das ist eine Aufforderung aus einer Anleitung.", true],
				["Oben hängt ein gelbes Schild.", "Ein sichtbares Merkmal. Der Satz passt."],
			],
			"Ohne die beiden ist die Beschreibung sauber.",
		),
		mixer(
			"Eine Meldung bauen",
			"Die Schülerzeitung meldet den Tauschtisch. Wähle, was in einen Bericht gehört.",
			["0", "0", "0", "1"],
			[
				["Überschrift:", [["Ein ganz toller Tag", "Welcher Tag, und was war los?"], ["6b eröffnet Büchertauschtisch", "Wer und was, auf einen Blick.", true]]],
				["Einstieg:", [["Am Montag stellte die 6b im Schulhaus einen Tauschtisch auf.", "Wer, was, wann, wo: alles da.", true], ["Also, erst haben alle nur gelacht.", "So fängt eine Plauderei an."]]],
				["Zahl:", [["Bestimmt waren es über hundert Bücher.", "„Bestimmt“ heißt hier: geraten."], ["Laut Klassenleitung wurden dreißig Bücher getauscht.", "Mit Quelle, zum Nachfragen.", true]]],
			],
			"Überschrift, Einstieg, Zahl mit Quelle. Das kann in den Druck.",
		),
	],
	tips: [
		"Könntest du beim Lesen gleich mitmachen?",
		"Such im Text die Stelle mit „laut“.",
		"Text A hält ein Ereignis fest. Welche Überschrift nennt es?",
	],
	slips: [
		"Ist hier schon etwas passiert, oder sollst erst du etwas tun?",
		"Eine Farbe kommt nicht vor. Achte auf die beiden Verben.",
	],
	jobs: ["Ordne A, B und C zu und notiere vier W-Angaben.", "Plane einen kurzen Vortrag über den Tauschtisch."],
	starts: ["Text A ist ein …", "Wer: … Was: …", "Text C erkenne ich an …"],
	own: choice(
		"yard",
		"Du sollst den Schulhof beschreiben. Welcher Satz passt?",
		"Neben der Turnhalle stehen drei Tischtennisplatten.",
		["Gestern rutschte ein Ball aufs Dach der Turnhalle.", "Geh am Brunnen vorbei und dann links."],
		"Lage und Anzahl beschreiben den Hof. Der Ball auf dem Dach ist ein Ereignis, der Weg am Brunnen eine Anleitung.",
		"Welcher Satz stimmt gestern, heute und morgen?",
	),
	bonus: [
		choice(
			"shelf",
			"In der Schülerzeitung steht: „Ein Regal fiel um. Vermutlich hat jemand daran gerüttelt.“ Du sollst davon erzählen. Was sagst du?",
			"Ein Regal fiel um. Warum, steht nicht fest, die Zeitung vermutet ein Rütteln.",
			[
				"Jemand hat ein Regal umgeworfen, so steht es schwarz auf weiß in der Schülerzeitung.",
				"Ein Regal fiel um, weil es schlecht gebaut war.",
				"Gar nichts, denn einer Zeitung darf man nie glauben.",
			],
			"„Vermutlich“ musst du mitnehmen, sonst wird aus einer Vermutung eine Tatsache. Dass das Regal schlecht gebaut war, hat niemand behauptet.",
			"Was ist mit dem Wort „vermutlich“ passiert?",
		),
		order(
			"hedgehog",
			"Ordne den Zeitungsbericht so, wie er gedruckt wird.",
			[
				"Igel stoppt Schulbus",
				"Am Mittwochmorgen hielt ein Igel in Neudorf die Buslinie 4 auf.",
				"Der Fahrer hatte das Tier vor dem Rad entdeckt und trug es in eine Hecke.",
				"Danach fuhr der Bus mit zehn Minuten Verspätung weiter.",
				"Deshalb begann auch die erste Stunde später.",
			],
			"Erst die Überschrift, dann der Einstieg mit Wer, Was, Wann und Wo. „Danach“ und „deshalb“ führen zum Ablauf und zu den Folgen.",
			"Welcher Satz beantwortet gleich vier W-Fragen?",
		),
	],
};

/* ---------- Fahrplan und Schaubild ---------- */
const stopTimes = ["14:05 Uhr", "14:20 Uhr", "14:35 Uhr"];
const rides: { name: string; from: number; to: string }[] = [
	{ name: "Fahrt A", from: 10, to: "14:28 Uhr" },
	{ name: "Fahrt B", from: 30, to: "14:48 Uhr" },
	{ name: "Fahrt C", from: 50, to: "15:08 Uhr" },
];
const waiting = ([t, r]: number[]) => rides[r].from - [5, 20, 35][t];
const diskontinuierlich: StudioLesson = {
	id: "d6-diskontinuierlich",
	picture: busStop,
	explore: {
		kind: "slide",
		from: "früher",
		to: "später",
		label: "Uhrzeit an der Haltestelle",
		stops: [
			"14:05 Uhr: Alle drei Fahrten stehen dir offen. Zuerst kommt A.",
			"14:20 Uhr: A ist weg. Mit B bist du um 14:48 Uhr am Museum.",
			"14:35 Uhr: Nur C fährt noch. Ankunft: 15:08 Uhr. Das ist zu spät!",
			"14:55 Uhr: Alle drei sind weg.",
		],
		goal: 2,
	},
	finalLook: "2",
	again: "Fahrplan und Buchwahl noch einmal ansehen",
	headline: "Der Bus kommt, nur zu spät",
	hook: "Sami will vor 15 Uhr im Museum sein. Schieb die Uhr weiter: Ab wann klappt es nicht mehr?",
	found: "Um 14:35 Uhr fährt noch ein Bus. Trotzdem hilft er Sami nicht, denn er kommt um 15:08 Uhr an.",
	pieces: [
		{
			kind: "text",
			title: "Erst die Köpfe, dann die Zahlen",
			text: "Was steht in der Zeile, was in der Spalte? „Ab“ heißt Abfahrt, „an“ heißt Ankunft. Danach suchst du deine Zeit.",
			look: "1",
		},
		{
			kind: "text",
			title: "Zwei Bedingungen",
			text: "Eine Fahrt passt nur, wenn du sie noch erreichst und wenn sie rechtzeitig ankommt.",
			chips: [
				[c("start", "ab 14:30 Uhr", "erreichbar?")],
				[c("end", "an 14:48 Uhr", "rechtzeitig?")],
			],
		},
		{
			kind: "text",
			title: "Wen hat man gefragt?",
			text: "Acht von zwanzig Kindern wählten Abenteuer. Das gilt für diese zwanzig, nicht für alle Kinder.",
			chips: [
				[c("fact", "In dieser Gruppe liegt Abenteuer vorn.", "belegt")],
				[c("guess", "Alle Kinder lieben Abenteuer.", "zu weit")],
			],
		},
	],
	rounds: [
		spot(
			"Uhrzeiten fangen",
			"Tippe im Fahrplan auf die richtige Uhrzeit.",
			"0",
			[
				["a1", 556, 128, "Abfahrt A, 14:10 Uhr", 27, 62],
				["a2", 690, 128, "Ankunft A, 14:28 Uhr", 27, 62],
				["b1", 556, 186, "Abfahrt B, 14:30 Uhr", 27, 62],
				["b2", 690, 186, "Ankunft B, 14:48 Uhr", 27, 62],
				["c1", 556, 244, "Abfahrt C, 14:50 Uhr", 27, 62],
				["c2", 690, 244, "Ankunft C, 15:08 Uhr", 27, 62],
			],
			[
				["Wann kommt Fahrt A am Museum an?", "a2", "Zeile A, Spalte „an“."],
				["Um 14:48 Uhr steigst du aus. Wann bist du eingestiegen?", "b1", "Such 14:48 und geh in der Zeile nach links."],
				["Das ist die letzte Abfahrt im Plan.", "c1", "Spalte „ab“, ganz nach unten."],
				["Diese Ankunft liegt nach 15 Uhr.", "c2", "Vergleiche nur die Spalte „an“."],
			],
			"Zeile und Spalte: Wo sie sich treffen, steht deine Antwort.",
		),
		tune(
			"Samis Reiseplan",
			"Stell ein, wann Sami an der Haltestelle ist und welche Fahrt es wird.",
			[
				{ id: "t", label: "Sami ist da um", stops: stopTimes },
				{ id: "r", label: "Sami nimmt", stops: rides.map((r) => r.name) },
			] satisfies Control[],
			[0, 2],
			(s) => {
				const wait = waiting(s);
				return wait < 0
					? `${rides[s[1]].name} ist um ${stopTimes[s[0]]} schon weg.`
					: `${wait} Minuten warten, Ankunft um ${rides[s[1]].to}.`;
			},
			[
				["Sami will nur fünf Minuten warten.", (s) => waiting(s) === 5, "Vergleiche die Zeit an der Haltestelle mit der Abfahrt."],
				["Sami wartet zehn Minuten und ist vor 15 Uhr am Museum.", (s) => waiting(s) === 10, "Welche Abfahrt liegt genau zehn Minuten nach einer der drei Zeiten?"],
				["Sami kommt erst um 14:35 Uhr und fährt trotzdem noch mit.", (s) => s[0] === 2 && waiting(s) >= 0, "Welche Abfahrt liegt nach 14:35 Uhr?"],
			],
			"Drei Pläne, zwei Bedingungen: noch erreichen und rechtzeitig ankommen.",
			{ look: ([t]) => String(t) },
		),
		place(
			"boxes",
			"Was zeigt das Schaubild?",
			"Zwanzig Kinder haben gewählt. Was steht im Schaubild, was nicht?",
			[
				["yes", "lässt sich ablesen", "fact"],
				["no", "steht nicht darin", "guess"],
			],
			[
				["Abenteuer hat doppelt so viele Stimmen wie Fantasie.", "yes", "Vergleiche die Säulen: acht und vier."],
				["Tiere liegt zwei Stimmen vor Fantasie.", "yes", "Sechs minus vier."],
				["Am seltensten wurde Sachbuch gewählt.", "yes", "Such die niedrigste Säule."],
				["Mädchen wählten häufiger Tiere.", "no", "Wer gewählt hat, ist nicht getrennt eingetragen."],
				["Nächstes Jahr gewinnt wieder Abenteuer.", "no", "Das Schaubild kennt nur eine einzige Wahl."],
				["Alle zwanzig lesen jeden Tag.", "no", "Gefragt wurde nach der Buchart."],
			],
			"Ablesen und vergleichen darfst du. Dazuerfinden nicht.",
			{ picture: bookVotes },
		),
	],
	tips: [
		"Streich zuerst, was um 14:12 Uhr schon abgefahren ist.",
		"Zähl von 14:30 Uhr bis 14:48 Uhr.",
		"Wer hat hier abgestimmt?",
	],
	slips: [
		"Dieser Bus ist seit zwei Minuten unterwegs.",
		"Im Plan stehen drei Fahrten. Und C ist nicht die nächste, die du erreichst.",
	],
	jobs: ["Wähle eine Fahrt und begründe sie mit zwei Uhrzeiten.", "Beschreibe die Buchwahl und prüfe eine spätere Ankunft."],
	starts: ["Ich nehme Fahrt …", "Sie fährt um … ab und kommt um … an.", "Fahrt A geht nicht, weil …"],
	own: choice(
		"halfpast",
		"Du bist um 14 Uhr an der Schule und musst um 14:30 Uhr am Museum sein.\nA 14:10–14:28 · B 14:30–14:48 · C 14:50–15:08 Uhr\nWas nimmst du?",
		"Fahrt A, denn sie ist um 14:28 Uhr dort.",
		["Fahrt B, denn sie fährt um 14:30 Uhr.", "Egal, denn alle brauchen gleich lang."],
		"Es kommt auf die Ankunft an. Um 14:30 Uhr fährt B erst los.",
		"Welche Spalte sagt dir, wann du am Museum bist?",
	),
	bonus: [
		order(
			"duration",
			"Vier Wege zum See. Ordne sie nach der Fahrzeit, die kürzeste zuerst.",
			["Rad: 9:45 bis 10:00 Uhr", "Zug: 9:50 bis 10:15 Uhr", "Tram: 9:55 bis 10:30 Uhr", "Bus: 9:40 bis 10:25 Uhr"],
			"Rad 15, Zug 25, Tram 35 und Bus 45 Minuten. Weder die früheste Abfahrt noch die früheste Ankunft verrät die Dauer.",
			"Rechne für jede Zeile Ankunft minus Abfahrt.",
		),
		choice(
			"share",
			"6a: 10 von 20 Kindern wählen Tiere.\n6b: 10 von 30 Kindern wählen Tiere.\nWas lässt sich sicher sagen?",
			"In der 6a ist es die halbe Klasse, in der 6b nur ein Drittel.",
			[
				"Tiere sind in beiden Klassen gleich beliebt, denn zehn ist zehn.",
				"In der 6b sind Tiere beliebter, weil die Klasse größer ist.",
				"In beiden Klassen zusammen wählt mehr als die Hälfte Tiere.",
			],
			"Zehn Stimmen bedeuten bei zwanzig Kindern mehr als bei dreißig. Zusammen sind es 20 von 50, also weniger als die Hälfte.",
			"Schau bei jeder Zehn auch auf die Zahl dahinter.",
		),
	],
};

/* ---------- Recherche ---------- */
const recherche: StudioLesson = {
	id: "d6-recherche",
	picture: threeSources,
	explore: {
		kind: "choose",
		options: [
			{ text: "Der Aushang", say: "Vom Büchereiteam, aktuell und mit den Zeiten, die du suchst.", at: [140, 168, 118, 110] },
			{ text: "Lenas Blog", say: "Täglich geöffnet? Der Eintrag ist drei Jahre alt und privat.", at: [420, 214, 74, 112] },
			{ text: "Die Schulordnung", say: "Viele Regeln, aber kein Wort zur Bücherei.", at: [680, 240, 116, 100] },
		],
	},
	finalLook: "1",
	again: "Die drei Fundstellen noch einmal lesen",
	headline: "Der Aushang schlägt den Blog",
	hook: "Wann hat die Bücherei offen? Drei Fundstellen melden sich. Prüfe sie der Reihe nach.",
	found: "Gewonnen hat nicht der Treffer mit den schönsten Zeiten, sondern der zuständige, aktuelle und passende.",
	pieces: [
		{
			kind: "text",
			title: "Drei Prüffragen",
			text: "Ein Treffer ist ein Wegweiser und noch kein Beweis. Frag ihn aus, bevor du ihm glaubst.",
			chips: [
				[c("subject", "Wer schreibt das?", "zuständig")],
				[c("time", "Von wann ist es?", "aktuell")],
				[c("fact", "Steht meine Antwort darin?", "passend")],
			],
		},
		{
			kind: "text",
			title: "Abgeschrieben zählt einmal",
			text: "Zwei Seiten, derselbe Satz? Vielleicht hat eine von der anderen kopiert. Such jemanden, der selbst nachgesehen hat.",
			chips: [
				[c("guess", "Ein Blog kopiert den anderen.", "eine Quelle")],
				[c("fact", "Museum und Sachbuch prüfen selbst.", "zwei Quellen")],
			],
		},
		{
			kind: "text",
			title: "Vom Suchwort ins Regal",
			text: "Im Katalog suchst du nach Thema, Titel oder Autor. Der Treffer nennt eine Signatur, und die führt dich zum Buch.",
			leads: true,
			chips: [
				[c("start", "Labyrinth", "Suchwort")],
				[c("middle", "G 12 Lab", "Signatur")],
				[c("end", "Regal G", "Standort")],
			],
		},
	],
	rounds: [
		place(
			"rows",
			"Wo schlägst du nach?",
			"Ordne jeder Frage die beste Anlaufstelle zu.",
			[
				["word", "Was bedeutet „Siegel“?", "start"],
				["where", "In welchem Regal steht das Buch über Kreta?", "place"],
				["topic", "Wie lebten die Menschen im alten Griechenland?", "fact"],
				["today", "Fällt morgen Sport aus?", "time"],
			],
			[
				["Wörterbuch", "word", "Gesucht ist die Bedeutung eines Wortes."],
				["Katalog der Bücherei", "where", "Dort findest du die Signatur."],
				["Sachbuch", "topic", "So eine Frage braucht mehrere Seiten."],
				["Vertretungsplan", "today", "Wer weiß, was morgen an deiner Schule los ist?"],
			],
			"Vier Fragen, vier Anlaufstellen. Das Internet ist nur eine von vielen.",
		),
		mark(
			"text",
			"Drei Wörter genügen",
			"Aus der langen Frage wird eine Suche. Tippe die drei Wörter an, die du eingibst.",
			[
				["Kannst", "Die Suchmaschine braucht keine Höflichkeit."],
				["du mir bitte sagen,", "Nett, hilft aber nicht beim Finden."],
				["was", "Dieses Wort steht auf fast jeder Seite."],
				["Dachse", "Genau: Das ist das Thema.", true],
				["denn so im", "Füllwörter kannst du weglassen."],
				["Winter", "Genau: Das grenzt die Suche ein.", true],
				["fressen?", "Genau: Das willst du wissen.", true],
			],
			"Dachse Winter fressen: kurz, genau und ohne Drumherum.",
		),
		place(
			"boxes",
			"Hat das Freibad schon offen?",
			"Welcher Treffer hilft dir? Sortiere.",
			[
				["good", "passt", "fact"],
				["old", "veraltet", "time"],
				["other", "nicht zuständig", "guess"],
			],
			[
				["Internetseite des Freibads, heute geändert", "good", "Zuständig und frisch."],
				["Aushang an der Kasse: „Diese Woche“", "good", "Vom Freibad selbst und für jetzt."],
				["Zeitungsartikel von vor vier Jahren", "old", "Sieh auf das Datum."],
				["Handzettel vom letzten Sommer", "old", "Seitdem ist ein Jahr vergangen."],
				["Fanseite für Schwimmbrillen", "other", "Dort geht es um Brillen, nicht um dein Freibad."],
				["Eisdiele in der Nachbarstadt", "other", "Was weiß die Eisdiele von eurem Bad?"],
			],
			"Zwei von sechs bleiben übrig. Prüfen spart dir den Weg vor eine geschlossene Tür.",
		),
	],
	tips: [
		"Wer entscheidet, wann die Bücherei öffnet?",
		"Woher hat die zweite Seite ihre Meldung?",
		"Wer könnte die Frage heute noch sicher beantworten?",
	],
	slips: [
		"In drei Jahren kann sich viel ändern. Und wer schreibt da überhaupt?",
		"Auch eine ernsthafte Seite hilft nicht, wenn deine Antwort fehlt.",
	],
	jobs: ["Wähle eine Quelle und begründe sie dreifach.", "Entwirf einen Rechercheplan mit zwei Quellentypen."],
	starts: ["Ich wähle Quelle …, denn …", "Zuständig ist …", "Die anderen beiden …"],
	own: tap(
		"reference",
		"Du hast ein Sachbuch benutzt. Was gehört in deine Quellenangabe? Tippe drei Angaben an.",
		["der Titel", "die Farbe des Umschlags", "wer es geschrieben hat", "die Seite mit der Fundstelle", "wie dick es ist"],
		[0, 2, 3],
		"Mit Titel, Namen und Seite findet jeder die Stelle wieder. Farbe und Dicke helfen dabei nicht.",
		"Was braucht jemand, der deine Stelle nachlesen will?",
	),
	bonus: [
		choice(
			"maze",
			"Buch: „Im Labyrinth gibt es nur einen Weg.“\nInternetseite: „Im Labyrinth verirrt man sich leicht.“\nWas klärst du zuerst?",
			"Ob beide mit „Labyrinth“ dasselbe meinen.",
			[
				"Ob mir die eine Antwort für den Vortrag besser gefällt.",
				"Welche der beiden Quellen mehr Bilder hat.",
				"Welche ich zuerst entdeckt habe.",
			],
			"Manche nennen nur einen verschlungenen Weg ohne Abzweigung „Labyrinth“ und alles mit Sackgassen „Irrgarten“. Dann reden die Quellen von Verschiedenem und widersprechen sich gar nicht.",
			"Können zwei Sätze beide stimmen, die so verschieden klingen?",
		),
		order(
			"beaver",
			"Von der Frage bis zur Fundstelle: Ordne die Schritte.",
			[
				"„Wie bauen Biber ihre Burg?“ aufschreiben",
				"„Biber“ in den Katalog eingeben",
				"Die Signatur des Treffers notieren",
				"Das Buch am Regal heraussuchen",
				"Im Inhaltsverzeichnis das Kapitel zur Burg finden",
				"Titel, Namen und Seite festhalten",
			],
			"Aus der Frage kommt das Suchwort, aus dem Katalog die Signatur, und mit ihr findest du das Buch. Die Seite kennst du erst, wenn du die Stelle gelesen hast.",
			"Was brauchst du am Regal, und woher bekommst du es?",
		),
	],
};

/* ---------- Medientagebuch ---------- */
const medientagebuch: StudioLesson = {
	id: "d6-medientagebuch",
	picture: kimsDay,
	explore: {
		kind: "beats",
		calls: ["16 Uhr", "19 Uhr", "Und morgen?"],
		captions: [
			"Kim will wissen, wohin die Zeit am Handy geht.",
			"Zwölf Minuten Bastelanleitung. Danach konnte Kim gleich anfangen.",
			"35 Minuten lustige Clips. Kim ist müde, das Buch liegt noch zu.",
			"Kims Idee: erst lesen, dann Clips. Ob das etwas ändert?",
		],
	},
	finalLook: "3",
	again: "Kims Einträge noch einmal lesen",
	headline: "Zwölf Minuten gegen 35",
	hook: "Kim führt Tagebuch über das Handy. Sieh dir zwei Einträge und eine Idee an.",
	found: "Dasselbe Handy hat einmal geholfen und einmal die Lesezeit geschluckt. Gemerkt hat Kim es beim Aufschreiben.",
	pieces: [
		{
			kind: "text",
			title: "Drei Angaben, ein Eintrag",
			text: "Wozu hast du das Gerät genommen? Wie lange? Wie war es danach?",
			chips: [
				[c("start", "einen Bastelschritt lernen", "Ziel")],
				[c("time", "zwölf Minuten", "Dauer")],
				[c("end", "konnte anfangen", "Wirkung")],
			],
		},
		{
			kind: "text",
			title: "Einmal ist noch kein Muster",
			text: "Nach den Clips war Kim müde. Lag es an ihnen oder am langen Tag? Erst mehrere Einträge zeigen, ob sich etwas wiederholt.",
			look: "2",
		},
		{
			kind: "text",
			title: "Nur eine Sache ändern",
			text: "Wer alles auf einmal ändert, weiß hinterher nicht, was geholfen hat. Kim tauscht nur die Reihenfolge.",
			leads: true,
			chips: [
				[c("start", "Clips vor dem Lesen", "bisher")],
				[c("middle", "Clips nach dem Lesen", "Versuch")],
				[c("end", "Wie viele Seiten waren es?", "beobachten")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Sechs Notizzettel",
			"Ziel, Dauer oder Wirkung? Sortiere die Zettel.",
			[
				["goal", "Ziel", "start"],
				["time", "Dauer", "time"],
				["effect", "Wirkung", "end"],
			],
			[
				["Ich wollte Vokabeln üben.", "goal", "„Ich wollte“ nennt die Absicht."],
				["Ich wollte Oma Fotos zeigen.", "goal", "Das war der Anlass."],
				["von 17:10 bis 17:30 Uhr", "time", "Anfang und Ende."],
				["eine Viertelstunde", "time", "Wie lange war das?"],
				["Danach war ich hellwach.", "effect", "„Danach“ zeigt, wie es weiterging."],
				["Am Ende konnte ich alle zwölf Wörter.", "effect", "Das kam dabei heraus."],
			],
			"Aus diesen Zetteln lassen sich zwei vollständige Einträge legen.",
		),
		mark(
			"notes",
			"Beobachtung oder Urteil?",
			"In das Medientagebuch gehören Beobachtungen. Tippe die drei passenden Notizen an.",
			[
				["Ich habe 20 Minuten gespielt.", "Genau: Das lässt sich nachmessen.", true],
				["Spielen ist bestimmt ungesund.", "Das ist ein allgemeines Urteil."],
				["Danach brannten meine Augen.", "Genau: Das hast du selbst bemerkt.", true],
				["Die anderen spielen viel mehr.", "Dein Tagebuch handelt von dir."],
				["Meine Hausaufgabe war noch offen.", "Genau: Auch das gehört zur Wirkung.", true],
				["Ich bin einfach so.", "Damit hört das Nachdenken auf."],
			],
			"Beobachten zuerst, urteilen später: So findest du etwas über dich heraus.",
		),
		talk(
			"Leila fragt nach",
			"Du bist Kim. Leila hat von deinem Tagebuch gehört. Antworte so, wie man forscht.",
			"leila",
			"kim",
			[
				[
					"Dein Handy macht dich müde, stimmt’s?",
					[
						["Ja, Handys machen alle müde.", "Von allen weißt du nichts."],
						["Quatsch, ich bin nie müde.", "In deinem Eintrag steht es anders."],
						["Gestern war ich müde. Warum, weiß ich noch nicht.", "Du trennst Beobachtung und Grund.", true],
					],
				],
				[
					"Und wie findest du das heraus?",
					[
						["Heute lese ich zuerst und vergleiche dann.", "Eine Änderung, ein Vergleich.", true],
						["Ich werfe das Handy weg.", "Dann gibt es nichts mehr zu vergleichen."],
						["Ich frage, was die Klasse meint.", "Deine Wirkung kennst nur du."],
					],
				],
				[
					"Reicht dafür ein Abend?",
					[
						["Klar, einmal genügt.", "Vielleicht war es Zufall."],
						["Nein, ich schreibe es mehrere Abende auf.", "So wird aus einem Hinweis vielleicht ein Muster.", true],
						["Dann lasse ich es lieber ganz.", "Schade, der Anfang war gut."],
					],
				],
			],
			"Sag mir, was dabei herauskommt!",
			"Beobachten, eine Sache ändern, vergleichen: Kim forscht am eigenen Alltag.",
		),
	],
	tips: [
		"Welche drei Dinge standen bei Kim jedes Mal dabei?",
		"Was konnte Kim nach zwölf Minuten, was vorher nicht ging?",
		"Welche Frage lässt sich mit einem kleinen Versuch beantworten?",
	],
	slips: [
		"Der Name sagt nicht, wozu und wie lange.",
		"Im Tagebuch geht es um das, was du selbst erlebst.",
	],
	jobs: ["Vergleiche Kims Einträge nach Ziel, Dauer und Wirkung.", "Stell dir eine eigene Frage und plane zwei Beobachtungen."],
	starts: ["Um 16 Uhr wollte Kim …", "Das dauerte …", "Danach war Kim …"],
	own: choice(
		"music",
		"Kim notiert: „17 Uhr, 25 Minuten Musik-App, danach gute Laune.“ Was fehlt?",
		"Das Ziel: Wozu hat Kim die App geöffnet?",
		["Die Dauer: Wie lange lief die Musik?", "Die Wirkung: Wie ging es Kim hinterher?"],
		"25 Minuten ist die Dauer, die gute Laune die Wirkung. Ob Kim tanzen, lernen oder abschalten wollte, steht nicht da.",
		"Hake ab: Ziel, Dauer, Wirkung.",
	),
	bonus: [
		choice(
			"pages",
			"Montag: erst Clips, 5 Seiten gelesen.\nDienstag: erst lesen, 18 Seiten.\nMittwoch: erst Clips, 7 Seiten.\nDonnerstag: erst lesen, 16 Seiten.\nWas darf Kim daraus schließen?",
			"An den beiden Tagen mit „erst lesen“ kam Kim weiter.",
			[
				"Clips schaden allen Kindern beim Lesen.",
				"Am Freitag werden es mit „erst lesen“ genau 17 Seiten sein.",
				"Die Reihenfolge ist egal, denn gelesen hat Kim ja an jedem der vier Tage.",
			],
			"18 und 16 Seiten sind mehr als 5 und 7. Das gilt für Kim und diese vier Tage. Eine Vorhersage oder eine Regel für alle steckt nicht darin.",
			"Vergleiche immer zwei Tage mit derselben Reihenfolge.",
		),
		tap(
			"testable",
			"Welche zwei Fragen kannst du mit einem eigenen Medientagebuch beantworten?",
			[
				"Sind Handys gut oder schlecht?",
				"Lerne ich länger, wenn das Handy im Flur liegt?",
				"Wer hat die ersten Clips gedreht?",
				"Schlafe ich schneller ein, wenn ich abends nicht spiele?",
				"Welche App ist die beste der Welt?",
			],
			[1, 3],
			"Beide Fragen handeln von dir, und du kannst Zeiten vergleichen. Die anderen sind Urteile, oder du müsstest sie nachschlagen.",
			"Zu welchen Fragen könntest du heute Abend etwas aufschreiben?",
		),
	],
};

/* ---------- Kamera und Ton ---------- */
const camera: Control[] = [
	{ id: "a", label: "Ausschnitt", stops: ["Totale", "Detail"] },
	{ id: "b", label: "Kamera schaut", stops: ["geradeaus", "von unten"] },
	{ id: "t", label: "Ton", stops: ["Stille", "Knarren"] },
];
const film: StudioLesson = {
	id: "d6-film",
	picture: cameraHall,
	explore: {
		kind: "tune",
		controls: camera,
		start: [0, 0, 0],
		read: ([a, b, t]) =>
			`${
				a
					? b
						? "Von unten gesehen hängt die Klinke hoch über dir."
						: "Nur Hand und Klinke. Was passiert gleich?"
					: b
						? "Von unten ragt die Tür auf. Nuri wirkt klein davor."
						: "Du siehst Nuri, den leeren Flur und den Weg bis zur Tür."
			}${t ? " Und dann knarrt es." : " Alles ist still."}`,
		goal: ([a, , t]) => a === 1 && t === 1,
	},
	finalLook: "a1 b0 t1",
	again: "Das Storyboard noch einmal lesen",
	headline: "Eine Klinke, ein Knarren, Gänsehaut",
	hook: "Du führst Regie. Hol die Klinke groß heran und lass die Tür knarren. Probier auch den Blick von unten.",
	found: "Die Tür blieb dieselbe. Ausschnitt, Blickwinkel und Ton haben aus einem Flur einen spannenden Flur gemacht.",
	pieces: [
		{
			kind: "text",
			title: "Wie viel sieht man?",
			text: "Die Einstellung legt den Ausschnitt fest. Die Totale zeigt den ganzen Ort, das Detail nur ein kleines Stück davon.",
			chips: [
				[c("place", "Flur, Tür und Nuri", "Totale")],
				[c("accusative", "nur die Klinke", "Detail")],
			],
		},
		{
			kind: "text",
			title: "Von wo schaut die Kamera?",
			text: "Die Perspektive ist der Blickwinkel. In der Untersicht schaust du hinauf. Die Tür kann dadurch mächtig wirken.",
			look: "a0 b1 t0",
		},
		{
			kind: "text",
			title: "Die Ohren schauen mit",
			text: "Schritte, Knarren, plötzliche Stille: Der Ton lenkt deine Erwartung, bevor etwas zu sehen ist.",
			chips: [
				[c("dative", "Knarren", "Achtung!")],
				[c("time", "fröhliche Musik", "alles gut")],
			],
		},
	],
	rounds: [
		place(
			"boxes",
			"Notizen aus dem Regiebuch",
			"Geht es um die Einstellung, die Perspektive oder den Ton?",
			[
				["size", "Einstellung", "place"],
				["angle", "Perspektive", "subject"],
				["sound", "Ton", "dative"],
			],
			[
				["Ein einziges Auge ist zu sehen, riesengroß.", "size", "Es geht darum, wie viel man sieht."],
				["Man überblickt das ganze Dorf im Tal.", "size", "Viel Umgebung, kleiner Mensch: Das betrifft den Ausschnitt."],
				["Die Kamera liegt am Boden und blickt hinauf.", "angle", "Wohin schaut die Kamera?"],
				["Wir schauen vom Turm auf die Straße hinunter.", "angle", "Der Blick geht nach unten."],
				["Hinter der Wand klirrt ein Schlüssel.", "sound", "Zu sehen ist davon nichts."],
				["Die Musik bricht plötzlich ab.", "sound", "Auch das Aufhören hört man."],
			],
			"Wie viel, von wo, und was hört man dazu: Drei Fragen für jede Filmszene.",
		),
		tune(
			"Drei Regieaufträge",
			"Stell Kamera und Ton so ein, wie es verlangt wird.",
			camera,
			[1, 1, 0],
			([a, b, t]) => `${a ? "Detail" : "Totale"}, ${b ? "Untersicht" : "gerader Blick"}, ${t ? "Knarren" : "Stille"}`,
			[
				["Zeig, wie weit es bis zur Tür ist. Noch ist alles ruhig.", ([a, b, t]) => !a && !b && !t, "Du brauchst den ganzen Flur, einen geraden Blick und keinen Ton."],
				["Lass die Tür riesig wirken, mit Nuri davor.", ([a, b]) => !a && b === 1, "Nuri muss zu sehen sein. Und von wo wirkt etwas riesig?"],
				["Erschrecke alle, während man nur die Klinke sieht.", ([a, , t]) => a === 1 && t === 1, "Kleiner Ausschnitt, und dazu etwas für die Ohren."],
			],
			"Orientierung, Größe, Schreck: Mit drei Reglern hast du alles erzählt.",
		),
		place(
			"steps",
			"Das Storyboard sortieren",
			"Bring die vier Einstellungen in eine Folge, die man versteht.",
			[
				["one", "1", "start"],
				["two", "2", "middle"],
				["three", "3", "middle"],
				["four", "4", "end"],
			],
			[
				["Totale: Nuri betritt den leeren Flur.", "one", "Zuerst muss man wissen, wo man ist."],
				["Nuri bleibt vor der Tür stehen.", "two", "Vorher betritt Nuri den Flur, danach kommt die Hand."],
				["Detail: Eine Hand legt sich auf die Klinke.", "three", "Dafür muss Nuri schon an der Tür sein."],
				["Schwenk: von der Hand hinauf zum Gesicht.", "four", "Die Hand liegt da schon auf der Klinke."],
			],
			"Erst der Ort, dann das Detail, dann das Gesicht: So führt die Kamera den Blick.",
		),
	],
	tips: [
		"Stell dich neben die Kamera. Was bewegst du?",
		"In welchem Ausschnitt haben Kind und Tür zugleich Platz?",
		"Mach die Augen zu. Was bleibt übrig?",
	],
	slips: [
		"Musik gehört zum Ton. Das Wort „Sicht“ führt dich weiter.",
		"Die Figuren bleiben, wo sie sind. Nur die Kamera zieht um.",
	],
	jobs: ["Vergleiche die Tür in der Totalen und im Detail.", "Plane zwei Einstellungen und einen Ton für eine Schlüsselszene."],
	starts: ["In der Totalen sieht man …", "Im Detail …", "Dadurch erwarte ich, dass …"],
	own: choice(
		"ice",
		"Ein haarfeiner Riss im Eis soll Angst machen. Was filmst du?",
		"Ein Detail, in dem nur der Riss zu sehen ist.",
		["Eine Totale mit See, Wald und Himmel.", "Ein lachendes Gesicht am Ufer."],
		"In der Totalen würde den feinen Riss niemand bemerken. Im Detail kann man ihm nicht ausweichen.",
		"Wie groß ist der Riss auf der Leinwand?",
	),
	bonus: [
		choice(
			"keyhole",
			"Lange sieht man nur ein leeres Schlüsselloch. Dann klirrt es hinter der Tür. Wodurch entsteht die Spannung?",
			"Man hört mehr, als man sieht, und malt sich den Rest aus.",
			[
				"Die Totale zeigt schon, wer hinter der Tür steht.",
				"Die Musik verrät vorher, wie die Szene im nächsten Moment ausgehen wird.",
				"Der schnelle Schwenk durch den Flur macht schwindelig.",
			],
			"Das Detail hält etwas zurück, und der Ton deutet es an. Von einer Totalen, von Musik oder einem Schwenk ist keine Rede.",
			"Was weißt du nach dem Klirren, und was noch nicht?",
		),
		tap(
			"effectfilm",
			"Tippe die zwei Sätze an, die eine Wirkung beschreiben.",
			[
				"Die Kamera schwenkt von der Hand zum Gesicht.",
				"Im Hintergrund tickt eine Uhr.",
				"So spüren wir, wie Nuri zögert.",
				"Die nächste Einstellung ist eine Totale.",
				"Der Flur kommt einem dadurch endlos vor.",
			],
			[2, 4],
			"„So spüren wir“ und „kommt einem dadurch vor“ sagen, was bei den Zuschauenden ankommt. Schwenk, Ticken und Totale sind die Mittel.",
			"Welche Sätze handeln vom Publikum statt von der Kamera?",
		),
	],
};

export const LESEN: StudioLesson[] = [
	lesestrategien,
	textsorten,
	ariadne,
	figuren,
	perspektive,
	gedicht,
	ganzschrift,
	sachtexte,
	diskontinuierlich,
	recherche,
	medientagebuch,
	film,
];
