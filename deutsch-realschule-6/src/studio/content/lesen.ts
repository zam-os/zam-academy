// Lesedeck: Lesen und Medien.
import {
	bookVotes,
	brightDoor,
	busStop,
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
				["days", 596, 128, "Di und Do", 28, 122],
				["term", 596, 188, "3 Wochen", 28, 122],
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
			"Am Spieleschrank hängt:\n„Verleih nur mittags. Wer noch ein Spiel daheim hat, bekommt kein zweites. Kaputtes kommt in die rote Kiste.“\nBen fragt mittags. Sein Quiz liegt noch daheim. Was gilt?",
			"Heute bekommt er keines, erst muss das Quiz zurück.",
			[
				"Er bekommt eines, denn es ist Mittag.",
				"Er bekommt eines, sobald das Quiz in der roten Kiste liegt.",
				"Morgen Mittag bekommt er ganz sicher eines.",
			],
			"Beide Bedingungen müssen stimmen: Mittag ist es, aber zu Hause liegt noch ein Spiel. Die rote Kiste ist nur für Kaputtes da, und Warten allein ändert nichts.",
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
			"Sami drehte den Stein um. „Den kenne ich“, murmelte er. Schnell steckte er ihn ein. – Was ist was?",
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
			text: "Eine Computerstimme liest vier Verse. Achte auf die Wörter am Ende und auf das Geräusch im dritten Vers.",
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
				["a1", 550, 128, "Abfahrt A, 14:10 Uhr", 27, 67],
				["a2", 698, 128, "Ankunft A, 14:28 Uhr", 27, 67],
				["b1", 550, 186, "Abfahrt B, 14:30 Uhr", 27, 67],
				["b2", 698, 186, "Ankunft B, 14:48 Uhr", 27, 67],
				["c1", 550, 244, "Abfahrt C, 14:50 Uhr", 27, 67],
				["c2", 698, 244, "Ankunft C, 15:08 Uhr", 27, 67],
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
				["where", "Wo steht das Buch über Kreta?", "place"],
				["topic", "Wie lebte man im alten Griechenland?", "fact"],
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

export const LESEN: StudioLesson[] = [
	lesestrategien,
	figuren,
	perspektive,
	gedicht,
	sachtexte,
	diskontinuierlich,
	recherche,
];
