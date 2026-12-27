// Lernbereich 2.2: what is alive, what it is made of.
import { alive, cells, levels, seedling, tissues } from "../scenes/cells";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, order, place, spot, tap, tune, type } from "./make";

const signs: StudioLesson = {
	id: "bg5-kennzeichen-lebewesen",
	picture: alive,
	explore: {
		kind: "choose",
		options: [
			{ text: "die Katze", say: "Alle sechs Haken: Die Katze zeigt *alle Kennzeichen*. Sie lebt!" },
			{ text: "die Kerze", say: "Sie flackert und verbraucht Wachs. Das sieht nur *so aus* wie Leben. Zellen hat sie keine." },
			{ text: "der Saugroboter", say: "Er reagiert auf Hindernisse und fährt. Aber er wächst nicht, hat keine Zellen und *keinen Nachwuchs*." },
		],
	},
	finalLook: "1",
	hook: "Katze, Kerze, Saugroboter: Alle drei bewegen sich. Aber wer *lebt*? Prüfe sie nacheinander!",
	found: "Nur wer *alle Kennzeichen zugleich* zeigt, ist ein *Lebewesen*.",
	pieces: [
		{
			title: "Die Kennzeichen des Lebens",
			text: "*Biologie* ist die Wissenschaft von den *Lebewesen*. Alle zeigen dieselben Kennzeichen:",
			look: "1",
			chips: [
				[c("mind", "Reize aufnehmen und reagieren"), c("body", "aktive Bewegung")],
				[c("water", "Stoffwechsel"), c("animal", "Fortpflanzung")],
				[c("plant", "Wachstum und Entwicklung"), c("tool", "Aufbau aus Zellen")],
			],
		},
		{
			title: "Eines reicht nicht",
			text: "*Einzelne* Kennzeichen findest du auch bei Dingen. Ein Kristall kann wachsen, ein Roboter reagieren. Aber *nie alle zusammen*.",
			look: "3",
		},
		{
			title: "Lebt ein trockener Samen?",
			text: "Man sieht ihm nichts an. Doch mit *Wasser und Wärme* keimt er. Ein trockener *Samen* ist also *lebendig*, er wartet nur.",
			picture: seedling,
		},
	],
	rounds: [
		place(
			"boxes",
			"Welches Kennzeichen siehst du?",
			"Ordne die Beobachtungen.",
			[["r", "Reaktion auf Reize", "mind"], ["s", "Stoffwechsel", "water"], ["f", "Fortpflanzung", "animal"], ["w", "Wachstum und Entwicklung", "plant"]],
			[
				["Der Igel rollt sich bei Gefahr ein.", "r", "Er bemerkt etwas und antwortet darauf."],
				["Die Schnecke zieht ihre Fühler ein, wenn man sie berührt.", "r", "Eine Berührung löst etwas aus."],
				["Die Kuh frisst Gras und gibt Mist ab.", "s", "Stoffe werden aufgenommen und wieder abgegeben."],
				["Eine Amsel brütet vier Eier aus.", "f", "Es gibt Nachwuchs."],
				["Aus der Raupe wird ein Schmetterling.", "w", "Das Tier verändert sich im Lauf seines Lebens."],
				["Die Sonnenblume wird zwei Meter hoch.", "w", "Sie wird immer größer."],
			],
			"Leben erkannt!",
		),
		mark(
			"notes",
			"Belebt oder unbelebt?",
			"Tippe auf alle *Lebewesen*.",
			[
				["Moos auf einem Stein", "Auch Pflanzen leben.", true],
				["ein Spielzeughund, der bellt", "Er hat keine Zellen und wächst nicht."],
				["ein Regenwurm", "Er zeigt alle Kennzeichen.", true],
				["ein Eiszapfen, der länger wird", "Er wächst, aber alle anderen Kennzeichen fehlen."],
				["ein Kressesamen in der Tüte", "Mit Wasser keimt er. Er lebt.", true],
				["ein Lagerfeuer", "Es verbraucht Holz, hat aber keine Zellen."],
			],
			"Drei Lebewesen, drei Dinge.",
		),
		mark(
			"notes",
			"Was fehlt dem Roboter?",
			"Welche drei Kennzeichen zeigt ein *Saugroboter nicht*?",
			[
				["Er besteht aus Zellen.", "Er besteht aus Kunststoff und Metall.", true],
				["Er bekommt Nachwuchs.", "Roboter werden gebaut, nicht geboren.", true],
				["Er wächst.", "Er bleibt immer gleich groß.", true],
				["Er reagiert auf Hindernisse.", "Das kann er: Er hat Sensoren."],
				["Er fährt herum.", "Das kann er: Er hat Motoren."],
			],
			"Reagieren und Fahren genügen nicht.",
		),
	],
	tip: "Reicht es, ein paar Kennzeichen zu zeigen?",
	slips: ["Du bist selbst warm und lebst.", "Lebewesen bewegen sich sehr wohl."],
	practice: [
		tap("t1", "Welche sind *Kennzeichen des Lebens*?", ["Stoffwechsel", "Fortpflanzung", "bunte Farbe", "Aufbau aus Zellen"], [0, 1, 3], "Bunt sind auch Spielzeuge.", "Eines gilt auch für Bauklötze."),
		choice("c1", "Eine Blüte *schließt* sich am Abend. Was zeigt das?", "Auch Pflanzen reagieren und bewegen sich.", [["Die Pflanze ist tot.", "Morgens öffnet sie sich wieder."], ["Pflanzen können laufen.", "Sie bleiben an ihrem Platz."]], "Aktive Bewegung gibt es auch bei Pflanzen.", "Was nimmt die Blüte wahr?"),
		type("t2", "Eine Katze frisst, atmet und gibt Kot ab. Wie heißt dieses *Kennzeichen*?", ["Stoffwechsel", "der Stoffwechsel"], "Stoffe werden aufgenommen, umgewandelt und abgegeben.", "Etwas geht hinein, wird umgewandelt, und etwas anderes kommt heraus."),
	],
	bonus: [
		choice("c3", "Wie prüfst du, ob ein alter *Bohnensamen* noch lebt?", "Ich halte ihn feucht und warm und warte, ob er keimt.", [["Ich zerdrücke ihn und suche innen nach etwas Grünem.", "Dann kann er nicht mehr keimen."], ["Ich lege ihn in den Gefrierschrank und schaue, ob er wächst.", "Zum Keimen braucht er Wärme."]], "Keimt er, war er lebendig.", "Was macht ein lebender Samen, wenn er Wasser und Wärme bekommt?"),
		choice("unknown", "Eine Forscherin untersucht ein graues Pulver in warmem Zuckerwasser.\nEs besteht aus lauter Zellen.\nEs verbraucht Zucker und gibt ein Gas ab.\nNach ein paar Stunden sind es mehr Zellen als vorher.\nWas könnte es sein?", "Hefe", [["zermahlener Kristall", "Auch ein Kristall kann wachsen. Er besteht aber nicht aus Zellen."], ["Asche von einer Kerze", "Eine Flamme verbraucht Stoffe. Asche tut das nicht, und Zellen hat sie auch nicht."], ["feiner Sand", "Sand verbraucht keinen Zucker."]], "Zellen, Stoffwechsel und Fortpflanzung: Zusammen zeigen sie, dass hier etwas lebt. Hefe besteht aus winzigen Pilzen.", "Prüf jede Antwort an allen drei Beobachtungen."),
	],
	jobs: ["Prüfe mit den Kennzeichen: Ist ein Saugroboter ein Lebewesen?", "Ein trockener Bohnensamen: Lebt er? Schlage einen Versuch vor."],
	starts: ["Der Roboter zeigt …", "Es fehlen …", "Zum Prüfen lege ich …"],
	topic: "Katze, Kerze, Saugroboter",
	note: "Nur die Katze hat alle sechs Haken!",
};

const BODY: Control = { id: "a", label: "Hülle", stops: ["nur Membran", "mit Zellwand"] };
const VACUOLE: Control = { id: "b", label: "Vakuole", stops: ["keine große", "groß"] };
const GREEN_GRAINS: Control = { id: "c", label: "Chloroplasten", stops: ["keine", "viele"] };
const cell: StudioLesson = {
	id: "bg5-zellen",
	picture: cells,
	explore: {
		kind: "finds",
		spots: [
			{ id: "kern", x: 112, y: 176, r: 40, label: "lila Kugel", ask: "Die Kugel:", answer: "der *Zellkern*. Er steuert die Zelle. Beide haben ihn!" },
			{ id: "membran", x: 456, y: 210, r: 36, label: "dünner Rand", ask: "Der dünne Rand:", answer: "die *Zellmembran*. Sie umgibt jede Zelle." },
			{ id: "wand", x: 50, y: 300, r: 36, label: "dicker grüner Rand", ask: "Der dicke Rand:", answer: "die *Zellwand*. Sie gibt der Pflanzenzelle Halt." },
			{ id: "vakuole", x: 258, y: 214, r: 48, label: "große blaue Fläche", ask: "Die blaue Fläche:", answer: "die *Vakuole*, gefüllt mit Zellsaft." },
			{ id: "chloro", x: 262, y: 320, r: 30, label: "grüne Körnchen", ask: "Die grünen Körnchen:", answer: "*Chloroplasten*. Dort stellt die Pflanze Nährstoffe her." },
		],
	},
	finalLook: "0 kern membran wand vakuole chloro",
	hook: "Links eine Zelle aus einem *Blatt*, rechts eine aus einem *Tier*. Tipp die Teile an!",
	found: "Beide haben *Zellkern* und *Zellmembran*. Die Pflanzenzelle hat noch *mehr*.",
	pieces: [
		{
			title: "Drei Teile haben beide",
			text: "*Zellmembran*: grenzt ab und regelt, was hinein und hinaus darf. *Zellplasma*: füllt die Zelle. *Zellkern*: steuert und enthält die *Erbinformation*.",
			look: "0 kern membran plasma",
		},
		{
			title: "Drei Teile nur bei Pflanzen",
			text: "*Zellwand*: Form und Halt, deshalb sind sie *eckig*. *Chloroplasten*: grün, stellen mit Licht *Nährstoffe* her. *Große Vakuole*: ein Raum voll *Zellsaft*.",
			look: "0 wand vakuole chloro",
		},
		{
			title: "Zwiebelhaut ohne Grün?",
			text: "*Chloroplasten* gibt es nur in *grünen* Pflanzenteilen. Die Zwiebel wächst im Dunkeln. An *Zellwand* und *Vakuole* erkennst du trotzdem die Pflanzenzelle.",
			look: "a1 b1 c0",
		},
	],
	rounds: [
		tune(
			"Bau dir eine Zelle",
			"Stell die Zelle passend ein. Drück „Passt so“, wenn sie fertig ist.",
			[BODY, VACUOLE, GREEN_GRAINS],
			[0, 1, 1],
			([a, b, d]) => `${a ? "Mit fester *Zellwand*" : "Nur eine dünne *Membran*"}, ${b ? "große *Vakuole*" : "keine große Vakuole"}, ${d ? "viele *Chloroplasten*" : "keine Chloroplasten"}.`,
			[
				["Baue eine *Tierzelle*.", ([a, b, d]) => !a && !b && !d, "Eine Tierzelle hat weder Zellwand noch große Vakuole noch grüne Körnchen."],
				["Baue eine Zelle aus einem *grünen Blatt*.", ([a, b, d]) => a === 1 && b === 1 && d === 1, "Sie hat alles: Wand, Vakuole und grüne Körnchen."],
				["Baue eine Zelle der *Zwiebelhaut*.", ([a, b, d]) => a === 1 && b === 1 && !d, "Sie ist eine Pflanzenzelle, aber nicht grün."],
			],
			"Drei Zellen, alle richtig gebaut!",
		),
		place(
			"rows",
			"Teil und Aufgabe",
			"Was macht welcher Teil?",
			[["k", "Zellkern", "mind"], ["m", "Zellmembran", "body"], ["w", "Zellwand", "plant"], ["c", "Chloroplast", "light"]],
			[
				["steuert die Zelle", "k", "Er enthält die Erbinformation."],
				["regelt, was hinein und hinaus darf", "m", "Sie umgibt jede Zelle."],
				["gibt Form und Halt", "w", "Nur Pflanzenzellen haben diese feste Hülle."],
				["stellt mit Licht Nährstoffe her", "c", "Er ist grün."],
			],
			"Jeder Teil hat seine Arbeit.",
		),
		place(
			"boxes",
			"Beide oder nur Pflanzen?",
			"Wo kommt der Bestandteil vor?",
			[["b", "in beiden Zellen", "animal"], ["p", "nur in Pflanzenzellen", "plant"]],
			[
				["Zellkern", "b", "Jede der beiden Zellen braucht eine Steuerung."],
				["Zellplasma", "b", "Es füllt beide Zellen aus."],
				["Zellmembran", "b", "Jede Zelle ist von ihr umgeben."],
				["Zellwand", "p", "Tierzellen haben keine feste Wand."],
				["Chloroplasten", "p", "Tiere sind innen nicht grün."],
				["große Vakuole", "p", "Sie nimmt in Pflanzenzellen viel Platz ein."],
			],
			"Drei und drei!",
		),
	],
	tip: "Welche drei Teile fehlten der Tierzelle?",
	slips: ["Diese drei haben beide.", "Zellkern und Zellmembran haben beide."],
	practice: [
		tap("t1", "Was haben *Tierzellen und Pflanzenzellen* gemeinsam?", ["Zellkern", "Zellwand", "Zellmembran", "Zellplasma"], [0, 2, 3], "Eine Zellwand hat nur die Pflanzenzelle.", "Ein Teil macht Pflanzenzellen eckig."),
		type("t2", "Welcher Teil *steuert* die Zelle?", ["Zellkern", "der Zellkern", "Kern", "der Kern"], "Der Zellkern enthält die Erbinformation.", "Er sieht aus wie eine Kugel."),
		tap("t3", "Welche Teile fehlen einer Zelle der *Mundschleimhaut*?", ["Zellwand", "Zellkern", "Chloroplasten", "große Vakuole"], [0, 2, 3], "Sie ist eine Tierzelle: Membran, Plasma und Kern sind da.", "Die Mundschleimhaut stammt vom Menschen. Welche Teile haben nur Pflanzenzellen?"),
	],
	bonus: [
		choice("c2", "Eine Zelle hat keine Chloroplasten. Kann sie trotzdem eine *Pflanzenzelle* sein?", "Ja, wenn sie Zellwand und große Vakuole hat.", [["Nein, denn jede Pflanzenzelle ist grün.", "Denk an die Zwiebelhaut."], ["Ja, wenn sie rund ist.", "Runde Zellen ohne Wand sind eher Tierzellen."]], "Nicht grüne Pflanzenteile haben keine Chloroplasten.", "Sind alle Teile einer Pflanze grün? Denk an Wurzeln und Zwiebeln."),
		choice("three", "Drei Zellen im Mikroskop:\nZelle 1: Zellkern, keine Zellwand\nZelle 2: Zellkern, Zellwand, große Vakuole, keine Chloroplasten\nZelle 3: Zellkern, Zellwand, große Vakuole, Chloroplasten\nWoher stammen sie?", "1 Mundschleimhaut, 2 Zwiebelhaut, 3 Wasserpest", [["1 Zwiebelhaut, 2 Mundschleimhaut, 3 Wasserpest", "Die Zwiebel ist eine Pflanze. Ihre Zellen haben eine Zellwand."], ["1 Mundschleimhaut, 2 Wasserpest, 3 Zwiebelhaut", "Die Wasserpest ist grün, die Zwiebelhaut nicht."], ["1 Wasserpest, 2 Zwiebelhaut, 3 Mundschleimhaut", "Chloroplasten gibt es im Mund nicht."]], "Die Zellwand trennt Pflanze und Tier. Die Chloroplasten trennen grüne von nicht grünen Pflanzenteilen.", "Frag zuerst nach der Zellwand, dann nach den Chloroplasten."),
	],
	jobs: ["Eckige Zellen mit grünen Körnchen: Bestimme den Zelltyp und begründe.", "Zwiebelhaut hat keine Chloroplasten. Warum sind es trotzdem Pflanzenzellen?"],
	starts: ["Es ist eine …, denn …", "Chloroplasten gibt es nur …", "Trotzdem erkenne ich …"],
	topic: "Zwei Zellen im Vergleich",
	note: "Pflanzenzelle: Wand, Vakuole und grüne Körnchen extra.",
};

const organism: StudioLesson = {
	id: "bg5-gewebe-organe",
	picture: levels,
	explore: {
		kind: "beats",
		calls: ["viele Zellen", "ein Organ", "ein System", "der ganze Körper"],
		captions: [
			"Ganz klein: *eine Muskelzelle*.",
			"Viele *gleichartige* Zellen zusammen: ein *Gewebe*.",
			"Mehrere Gewebe arbeiten zusammen: ein *Organ*, das Herz.",
			"Herz und Blutgefäße haben eine gemeinsame Aufgabe: ein *Organsystem*.",
			"Alle Organsysteme zusammen: der *Organismus*. Das ist Malik!",
		],
	},
	finalLook: "4",
	hook: "Malik besteht aus unvorstellbar vielen *Zellen*. Wie wird daraus ein ganzer Mensch? Bau ihn auf!",
	found: "*Zelle, Gewebe, Organ, Organsystem, Organismus*: Jede Ebene baut auf der vorigen auf.",
	pieces: [
		{
			title: "Gewebe: alle gleich",
			text: "Ein *Gewebe* ist ein Verband aus *gleichartigen Zellen mit gleicher Aufgabe*. Beispiele sind *Muskelgewebe*, Nervengewebe und Knochengewebe.",
			look: "1",
		},
		{
			title: "Organ: Gewebe im Team",
			text: "Ein *Organ* besteht aus *verschiedenen Geweben*. Das Herz hat Muskelgewebe, Bindegewebe und Nervengewebe. Herz und Gefäße bilden das *Kreislaufsystem*.",
			look: "3",
		},
		{
			title: "Zwei Gewebe unter dem Mikroskop",
			text: "*Zwiebelhaut*: eckig, lückenlos aneinandergereiht. *Mundschleimhaut*: flach und unregelmäßig, die Zellen lösen sich leicht ab.",
			picture: tissues,
		},
	],
	rounds: [
		place(
			"steps",
			"Vom Kleinsten zum Größten",
			"Bau den Weg für die *Verdauung*.",
			[["s1", "Zelle", "tool"], ["s2", "Gewebe", "tool"], ["s3", "Organ", "body"], ["s4", "Organsystem", "body"], ["s5", "Organismus", "plant"]],
			[
				["eine Zelle der Magenwand", "s1", "Fang mit dem kleinsten Baustein an."],
				["viele gleiche Zellen der Magenwand", "s2", "Gleichartige Zellen bilden einen Verband."],
				["der Magen", "s3", "Er besteht aus mehreren Geweben."],
				["Speiseröhre, Magen und Darm", "s4", "Mehrere Organe mit gemeinsamer Aufgabe."],
				["der Mensch", "s5", "Das ganze Lebewesen steht am Ende."],
			],
			"Fünf Ebenen, ein Mensch!",
		),
		spot(
			"Welcher Blick ist es?",
			"Tippe auf das richtige Bild.",
			"0",
			[["z", 210, 176, "linkes Bild", 130], ["m", 590, 176, "rechtes Bild", 130]],
			[
				["Diese Zellen sind *eckig* wie Bausteine.", "z", "Such das Bild mit den geraden Linien."],
				["Diese Zellen stammen von einem *Menschen*.", "m", "Menschliche Zellen haben keine feste Wand."],
				["Hier liegen die Zellen *ohne Lücke* nebeneinander.", "z", "Schau, wo kein Platz dazwischen ist."],
				["Diese Zellen *lösen sich leicht* ab.", "m", "Man streicht sie mit einem Stäbchen von der Wange."],
			],
			"Zwei Gewebe, klar unterschieden!",
			tissues,
		),
		place(
			"boxes",
			"Gewebe, Organ oder System?",
			"Auf welche Ebene gehört es?",
			[["g", "Gewebe", "tool"], ["o", "Organ", "body"], ["s", "Organsystem", "mind"]],
			[
				["Knochengewebe", "g", "Schau dir das Ende des Wortes an."],
				["die Haut einer Zwiebelschuppe", "g", "Lauter gleichartige Zellen."],
				["die Lunge", "o", "Sie besteht aus verschiedenen Geweben."],
				["das Gehirn", "o", "Ein Teil des Körpers aus mehreren Geweben."],
				["Herz mit allen Blutgefäßen", "s", "Mehrere Organe arbeiten zusammen."],
				["Nase, Luftröhre und Lunge", "s", "Gemeinsam sorgen sie für die Atmung."],
			],
			"Alles auf der richtigen Ebene!",
		),
	],
	tip: "Sind die Zellen gleich oder verschieden?",
	slips: ["Das Herz ist schon ein Organ.", "Das wäre der ganze Organismus."],
	practice: [
		type("t1", "Mehrere *Gewebe* arbeiten zusammen. Was bilden sie?", ["Organ", "ein Organ", "das Organ", "Organe"], "Das Herz ist ein Organ.", "Zum Beispiel Herz, Magen oder Lunge."),
		tap("t2", "Welche sind *Organe*?", ["Herz", "Muskelzelle", "Magen", "Lunge"], [0, 2, 3], "Eine Muskelzelle ist nur ein einzelner Baustein.", "Eines ist viel zu klein."),
		tap("t3", "Was stimmt für die *Mundschleimhaut*?", ["flache Zellen", "feste Zellwände", "ein tierisches Gewebe", "unregelmäßige Form"], [0, 2, 3], "Zellwände haben nur Pflanzenzellen.", "Die Mundschleimhaut stammt vom Menschen. Eine Angabe passt nur zu Pflanzenzellen."),
	],
	bonus: [
		choice("c1", "Warum ist der *Magen* kein Gewebe?", "Er besteht aus mehreren verschiedenen Geweben.", [["Er ist viel größer als jedes andere Gewebe.", "Nicht die Größe zählt, sondern der Aufbau."], ["Er besteht nicht aus Zellen, sondern aus Muskeln.", "Auch Muskeln bestehen aus Zellen."]], "Ein Gewebe hat nur gleichartige Zellen.", "Wie viele Arten von Zellen hat ein Gewebe? Und wie ist das beim Magen?"),
		order("tree", "Auch eine Pflanze hat Organisationsebenen. Hier ist sogar etwas dabei, das kleiner ist als eine Zelle.\nTipp alles vom Kleinsten bis zum Größten an.", ["Chloroplast", "eine grüne Zelle", "grünes Gewebe im Blatt", "ein Blatt", "der ganze Kirschbaum"], "Der Chloroplast ist nur ein Teil der Zelle. Das Blatt ist ein Organ, denn es besteht aus mehreren Geweben. Der Baum ist der Organismus.", "Was liegt in der Zelle? Und was besteht aus vielen gleichartigen Zellen?"),
	],
	jobs: ["Zwiebelhaut und Mundschleimhaut im Mikroskop: Beschreibe die Unterschiede.", "Ordne den Magen ein. Warum ist er ein Organ und kein Gewebe?"],
	starts: ["Die Zellen der Zwiebelhaut …", "Der Magen besteht aus …", "Er gehört zum …"],
	topic: "Von der Zelle bis zu Malik",
	note: "Zelle, Gewebe, Organ, Organsystem, Organismus!",
};

export const CELLS: StudioLesson[] = [signs, cell, organism];
