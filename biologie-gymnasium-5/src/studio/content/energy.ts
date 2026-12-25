// Lernbereich 2.3: energy, food, digestion, breath and blood.
import { barEnergy, balance, CARBS, cellFire, day, FATS, grams, lunchBox, meal, muesli, pyramid, uses } from "../scenes/energy";
import { AREAS, bodyCell, breath, BREATHS, chop, cilia, COUNTS, craving, cubes, folds, foodWay, habits, loop, minutes, pulse, seats, vesselTypes, week } from "../scenes/inside";
import { lime, yeast } from "../scenes/lab";
import type { StudioLesson } from "../types";
import { c, choice, mark, place, spot, tap, talk, tune, type } from "./make";

const need: StudioLesson = {
	id: "bg5-energiebedarf",
	picture: day,
	explore: {
		kind: "slide",
		from: "Schlaf",
		to: "Fußball",
		label: "Tageslauf",
		stops: [
			"Malik *schläft*. Trotzdem: Das Herz schlägt, der Körper bleibt *37 °C* warm. Das kostet Energie!",
			"In der *Schule*: etwas mehr, denn auch Denken und Sitzen brauchen Energie.",
			"Malik *geht* nach Hause: Die Muskeln arbeiten.",
			"*Fußball!* Jetzt braucht der Körper besonders viel Energie.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Wann braucht Malik *keine* Energie? Schieb ihn durch den Tag und achte auf den Balken!",
	found: "Der Balken ist *nie leer*: Dein Körper braucht *immer* Energie.",
	pieces: [
		{
			title: "Vier Gründe",
			text: "Dein Körper braucht Energie für *Bewegung*, *Wachstum*, *Regeneration* und um *37 °C* zu halten.",
			picture: uses,
			chips: [
				[c("body", "Muskeln, auch das Herz", "Bewegung"), c("plant", "neue Zellen", "Wachstum")],
				[c("animal", "Wunden heilen", "Regeneration"), c("light", "37 °C", "Temperatur")],
			],
		},
		{
			title: "Energie steckt im Essen",
			text: "Man misst sie in *Kilojoule (kJ)*. Auf Packungen steht oft noch die ältere Einheit *Kilokalorie (kcal)*.",
			look: "1",
		},
		{
			title: "Wie viel brauchst du?",
			text: "Das hängt von *Alter, Größe und Bewegung* ab. Dauerhaft zu viel: Der Körper speichert *Fett*. Zu wenig: Energie zum Wachsen *fehlt*.",
			picture: balance,
			look: "e2 v0",
		},
	],
	rounds: [
		place(
			"boxes",
			"Wofür wird Energie gebraucht?",
			"Ordne die Situationen.",
			[["b", "Bewegung", "body"], ["w", "Wachstum", "plant"], ["r", "Regeneration", "animal"], ["t", "Temperatur halten", "light"]],
			[
				["Fußballtraining am Nachmittag", "b", "Hier arbeiten viele Muskeln."],
				["Das Herz schlägt ununterbrochen.", "b", "Auch das Herz ist ein Muskel."],
				["Du wirst fünf Zentimeter größer.", "w", "Neue Zellen werden gebildet."],
				["Eine Schürfwunde heilt.", "r", "Der Körper repariert sich."],
				["Im Winter bleibst du innen warm.", "t", "37 °C, egal wie kalt es ist."],
				["Du zitterst vor Kälte.", "t", "Zittern erzeugt Wärme."],
			],
			"Vier Gründe, ein Körper!",
		),
		tune(
			"Die Energiebilanz",
			"Stell die Waage ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "e", label: "Gegessen", stops: ["wenig", "mittel", "viel"] }, { id: "v", label: "Bewegung", stops: ["kaum", "etwas", "viel"] }],
			[1, 2],
			([e, v]) => (e === v ? "Aufgenommen und verbraucht: *im Gleichgewicht*." : e > v ? "Es kommt mehr Energie hinein, als gebraucht wird. Der Rest wird *gespeichert*." : "Es wird mehr gebraucht, als hineinkommt. Energie *fehlt*."),
			[
				["Ein *Sporttag* mit viel Bewegung: Bring die Waage ins *Gleichgewicht*.", ([e, v]) => e === 2 && v === 2, "Viel Bewegung braucht auch viel Nahrung."],
				["Zeige, wann der Körper *Fett speichert*.", ([e, v]) => e > v, "Iss mehr, als du verbrauchst."],
				["Ein *ruhiger Tag* mit kaum Bewegung, trotzdem im *Gleichgewicht*.", ([e, v]) => e === 0 && v === 0, "Wenig Bewegung, also auch weniger Nahrung."],
			],
			"Gut ausbalanciert!",
			{ picture: balance },
		),
		mark(
			"notes",
			"Auch nachts?",
			"Was kostet *im Schlaf* Energie? Tippe auf drei Zettel.",
			[
				["Das Herz schlägt.", "Es macht nie Pause.", true],
				["Die Atemmuskeln arbeiten.", "Du atmest die ganze Nacht.", true],
				["Der Körper bleibt 37 °C warm.", "Wärme kostet Energie.", true],
				["Der Schlafanzug wärmt.", "Er hält Wärme nur fest."],
				["Das Kissen ist weich.", "Das hat mit deinem Körper nichts zu tun."],
			],
			"Schlafen ist nicht Abschalten.",
		),
	],
	tip: "Was lief im Bild auch nachts weiter?",
	slips: ["Der Balken war auch nachts nicht leer.", "Auch Herz und Atemmuskeln arbeiten."],
	practice: {
		1: [
			tap("t1", "Wofür braucht dein Körper *Energie*?", ["Wachstum", "Bewegung", "Körpertemperatur", "Schuhgröße messen"], [0, 1, 2], "Regeneration gehört auch noch dazu.", "Eines ist keine Arbeit des Körpers."),
			type("t2", "In welcher *Einheit* gibt man Energie an?", ["Kilojoule", "kJ", "Joule"], "Daneben steht oft noch kcal.", "Abgekürzt: kJ."),
		],
		2: [
			choice("c1", "Warum haben Kinder im *Wachstum* oft großen Hunger?", "Ihr Körper baut viele neue Zellen, das braucht Energie.", [["Ihr Magen ist größer als bei Erwachsenen.", "Ein Kindermagen ist eher kleiner."], ["Sie frieren mehr.", "Es geht um neue Zellen."]], "Wachsen kostet Energie und Baustoffe."),
			choice("c2", "Zwillinge essen *gleich viel*. Ali spielt täglich Fußball, Ben sitzt viel. Was gilt?", "Ben speichert eher Energie als Fett.", [["Beide verbrauchen gleich viel.", "Bewegung verbraucht mehr Energie."], ["Ali braucht weniger Energie.", "Fußball kostet viel Energie."]], "Entscheidend ist die Bilanz aus Essen und Verbrauch."),
			tap("t3", "Wovon hängt dein *Energiebedarf* ab?", ["Alter", "Größe", "Augenfarbe", "Bewegung"], [0, 1, 3], "Die Augenfarbe spielt keine Rolle."),
		],
	},
	jobs: ["Warum haben Jugendliche im Wachstum oft großen Hunger?", "Zwillinge, gleiches Essen, verschiedene Bewegung: Vergleiche ihre Energiebilanz!"],
	starts: ["Im Wachstum …", "Wer viel Sport treibt, …", "Der Rest …"],
	topic: "Energie rund um die Uhr",
	note: "Sogar im Schlaf brauche ich Energie!",
};

const respiration: StudioLesson = {
	id: "bg5-zellatmung",
	picture: cellFire,
	explore: {
		kind: "tune",
		controls: [{ id: "z", label: "Traubenzucker", stops: ["fehlt", "ist da"] }, { id: "s", label: "Sauerstoff", stops: ["fehlt", "ist da"] }],
		start: [0, 0],
		read: ([z, s]) => (z && s ? "Die Zelle *leuchtet*! Kohlenstoffdioxid und Wasser kommen heraus." : z || s ? "Nur ein Stoff ist da. *Nichts passiert.*" : "Die Zelle wartet. Ohne Stoffe *keine Energie*."),
		goal: ([z, s]) => z === 1 && s === 1,
	},
	finalLook: "z1 s1",
	hook: "Diese Zelle braucht *Energie*. Welche zwei Stoffe musst du ihr geben, damit sie loslegt?",
	found: "Aus *Traubenzucker und Sauerstoff* macht die Zelle Energie nutzbar.",
	pieces: [
		{
			title: "Die Zellatmung als Schema",
			text: "Links die *Ausgangsstoffe*, rechts die *Endstoffe*. Dabei wird *Energie* umgewandelt. Sie ist *kein* Stoff.",
			look: "z1 s1",
			chips: [
				[c("animal", "Traubenzucker"), c("plain", "+"), c("water", "Sauerstoff"), c("plain", "→")],
				[c("tool", "Kohlenstoffdioxid"), c("plain", "+"), c("water", "Wasser")],
			],
		},
		{
			title: "Woher und wohin?",
			text: "*Traubenzucker* kommt aus der Nahrung, *Sauerstoff* aus der Atemluft. Das *Kohlenstoffdioxid* atmest du aus. Kalkwasser beweist es.",
			picture: lime,
		},
		{
			title: "Alle Lebewesen tun es",
			text: "Auch *Hefe und Pflanzen* betreiben Zellatmung. Die Energie dient *Bewegung und Wachstum*. Ein Teil wird *Wärme* und hält dich warm.",
			picture: yeast,
			look: "t1 z1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Hinein oder heraus?",
			"Ordne die Begriffe der Zellatmung.",
			[["a", "Ausgangsstoff", "animal"], ["e", "Endstoff", "tool"], ["n", "umgewandelte Energie", "light"]],
			[
				["Traubenzucker aus der Nahrung", "a", "Er wird verbraucht."],
				["Sauerstoff aus der Atemluft", "a", "Ohne ihn läuft nichts."],
				["Kohlenstoffdioxid zum Ausatmen", "e", "Es entsteht dabei."],
				["Wasser", "e", "Auch dieser Stoff entsteht."],
				["Wärme, die dich warm hält", "n", "Wärme ist kein Stoff."],
				["Kraft für einen Muskel", "n", "Damit arbeitet der Muskel."],
			],
			"Zwei hinein, zwei heraus!",
		),
		place(
			"steps",
			"Bau das Reaktionsschema",
			"Setz die Teile in die richtige *Reihenfolge*.",
			[["1", "1. Stoff", "animal"], ["2", "+ 2. Stoff", "water"], ["3", "→ 3. Stoff", "tool"], ["4", "+ 4. Stoff", "water"]],
			[
				["Traubenzucker (aus der Nahrung)", "1", "Fang mit dem Stoff aus dem Essen an."],
				["Sauerstoff (eingeatmet)", "2", "Er steht noch vor dem Pfeil."],
				["Kohlenstoffdioxid (ausgeatmet)", "3", "Es steht gleich nach dem Pfeil."],
				["Wasser", "4", "Es ist der zweite Endstoff."],
			],
			"Das Schema steht!",
		),
		mark(
			"notes",
			"Nach dem Sprint",
			"Du atmest schnell und dir ist warm. Welche drei Sätze *erklären* das?",
			[
				["In den Muskelzellen läuft mehr Zellatmung ab.", "Die Muskeln brauchen viel Energie.", true],
				["Die Zellen brauchen mehr Sauerstoff.", "Darum atmest du schneller.", true],
				["Ein Teil der Energie wird zu Wärme.", "Darum wird dir warm.", true],
				["Die Lunge erzeugt die Energie.", "Das geschieht in jeder einzelnen Zelle."],
				["Sauerstoff wird zu Traubenzucker.", "Traubenzucker kommt aus der Nahrung."],
			],
			"Atmen und Schwitzen erklärt!",
		),
	],
	tip: "Welche zwei Stoffe kamen aus der Zelle heraus?",
	slips: ["Die gehen hinein, nicht heraus.", "Die stecken in der Nahrung."],
	practice: {
		1: [
			type("t1", "Traubenzucker + ? → Kohlenstoffdioxid + Wasser. Was fehlt?", ["Sauerstoff", "der Sauerstoff"], "Er kommt aus der Atemluft.", "Du atmest ihn ein."),
			tap("t2", "Was *entsteht* bei der Zellatmung?", ["Kohlenstoffdioxid", "Wasser", "Traubenzucker", "Stärke"], [0, 1], "Dabei wird auch Energie umgewandelt.", "Es sind genau zwei."),
		],
		2: [
			choice("c1", "Wo findet die *Zellatmung* statt?", "in allen Körperzellen", [["nur in der Lunge", "Dort werden nur Gase ausgetauscht."], ["nur in den Muskeln", "Auch Gehirn- und Hautzellen brauchen Energie."]], "Jede Zelle braucht Energie."),
			choice("c2", "Warum steht die *Energie* nicht als Stoff im Schema?", "Energie ist kein Stoff. Sie wird umgewandelt.", [["Sie ist zu klein zum Aufschreiben.", "Es kommt nicht auf die Größe an."], ["Es entsteht gar keine.", "Im Bild leuchtete die Zelle."]], "Stoffe werden zu neuen Stoffen, Energie wird umgewandelt."),
			tap("t3", "Wer betreibt *Zellatmung*?", ["ein Hund", "Hefepilze", "ein Kieselstein", "ein Apfelbaum"], [0, 1, 3], "Der Stein lebt nicht."),
		],
	},
	jobs: ["Schreib das Reaktionsschema auf. Woher kommen die Stoffe, wohin gehen sie?", "Nach einem Sprint atmest du schneller und dir wird warm. Erkläre beides!"],
	starts: ["Traubenzucker + …", "Der Sauerstoff kommt …", "Ein Teil der Energie …"],
	topic: "Das Kraftwerk Zelle",
	note: "Zucker und Sauerstoff rein, Energie los!",
};

const nutrients: StudioLesson = {
	id: "bg5-naehrstoffe",
	picture: meal,
	explore: {
		kind: "tune",
		controls: [
			{ id: "a", label: "Nudeln", stops: ["weg", "drauf"] },
			{ id: "b", label: "Linsen", stops: ["weg", "drauf"] },
			{ id: "c", label: "Öl", stops: ["weg", "drauf"] },
			{ id: "d", label: "Paprika und Wasser", stops: ["weg", "drauf"] },
		],
		start: [0, 0, 0, 0],
		read: (s) => { const names = ["Kohlenhydrate", "Eiweiße", "Fette", "Vitamine & Co."].filter((_, i) => s[i]); return names.length === 4 ? "Alle Lampen an: Der Teller liefert *alles*!" : names.length ? `Auf dem Teller: *${names.join(", ")}*.` : "Der Teller ist leer, alle Lampen sind *aus*."; },
		goal: (s) => s.every((on) => on === 1),
	},
	finalLook: "a1 b1 c1 d1",
	hook: "Vier Lampen, ein leerer Teller. Was muss drauf, damit *alle Lampen* leuchten?",
	found: "*Kohlenhydrate, Fette und Eiweiße* liefern Energie. Vitamine & Co. braucht der Körper auch.",
	pieces: [
		{
			title: "Drei Nährstoffe mit Energie",
			text: "*Kohlenhydrate* (Brot, Nudeln): wichtigste Energiequelle. *Fette* (Öl, Nüsse): Speicher. *Eiweiße* (Milch, Linsen): *Baustoffe* für Muskeln und Haut.",
			look: "a1 b1 c1 d0",
		},
		{
			title: "Fett liefert am meisten",
			text: "Pro Gramm: *Kohlenhydrate und Eiweiße* je etwa *17 kJ*, *Fett* etwa *37 kJ*. Das ist mehr als doppelt so viel!",
			picture: grams,
		},
		{
			title: "Kaum Energie, trotzdem wichtig",
			text: "*Vitamine* und *Mineralstoffe* regeln und schützen. *Ballaststoffe* halten die Verdauung in Gang. *Wasser* löst und transportiert.",
			look: "a0 b0 c0 d1",
		},
	],
	rounds: [
		tune(
			"Dein Müsliriegel",
			"Füll den Riegel. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "k", label: "Kohlenhydrate", stops: CARBS.map((g) => `${g} g`) }, { id: "f", label: "Fett", stops: FATS.map((g) => `${g} g`) }],
			[0, 0],
			([k, f]) => `${CARBS[k]} g · 17 kJ + ${FATS[f]} g · 37 kJ = *${barEnergy(k, f)} kJ*`,
			[
				["Baue einen Riegel mit genau *340 kJ*.", ([k, f]) => barEnergy(k, f) === 340, "Probier es ganz ohne Fett: 20 · 17 = 340."],
				["Nur *10 g* im Riegel, aber so viel *Energie* wie möglich!", ([k, f]) => k === 0 && f === 2, "Welcher Nährstoff liefert pro Gramm mehr?"],
				["Baue den Riegel mit *525 kJ*.", ([k, f]) => barEnergy(k, f) === 525, "340 kJ hast du schon. Es fehlen 185 kJ, das sind 5 g Fett."],
			],
			"Ausgerechnet lecker!",
			{ picture: muesli },
		),
		place(
			"boxes",
			"Wofür nutzt der Körper das?",
			"Ordne nach der *Hauptaufgabe*.",
			[["e", "Energie", "light"], ["b", "Baustoff", "animal"], ["s", "Schutz und Regelung", "plant"], ["v", "Verdauung und Transport", "water"]],
			[
				["Stärke aus Kartoffeln", "e", "Sie gehört zu den Kohlenhydraten."],
				["Fett aus Nüssen", "e", "Es liefert am meisten pro Gramm."],
				["Eiweiß aus Linsen", "b", "Daraus entstehen Muskeln und Haut."],
				["Calcium aus Joghurt", "b", "Es wird in die Knochen eingebaut."],
				["Vitamin C aus Paprika", "s", "Vitamine regeln viele Vorgänge."],
				["Ballaststoffe aus Vollkorn", "v", "Sie halten den Darm in Gang."],
			],
			"Jeder Stoff hat seine Aufgabe.",
		),
		mark(
			"notes",
			"Wer liefert kaum Energie?",
			"Tippe auf die drei Zettel.",
			[
				["Wasser", "Es transportiert, liefert aber keine Energie.", true],
				["Vitamine", "Sie regeln Vorgänge.", true],
				["Mineralstoffe", "Calcium zum Beispiel ist ein Baustoff.", true],
				["Fette", "Fett liefert am meisten Energie: 37 kJ pro Gramm."],
				["Kohlenhydrate", "Sie sind die wichtigste Energiequelle."],
			],
			"Unverzichtbar, auch ohne viel Energie.",
		),
	],
	tip: "Welche Säule war die höchste?",
	slips: ["Eiweiß liefert nur etwa 17 kJ pro Gramm.", "Kohlenhydrate liefern nur etwa 17 kJ pro Gramm."],
	practice: {
		1: [
			type("t1", "Wie viele kJ liefern *10 g Kohlenhydrate*? (17 kJ pro Gramm)", ["170", "170 kJ"], "10 · 17 kJ = 170 kJ.", "Rechne 10 mal 17."),
			tap("t2", "Was sind *Nährstoffe mit Energie*?", ["Fette", "Eiweiße", "Kohlenhydrate", "Wasser"], [0, 1, 2], "Wasser liefert keine Energie.", "Es sind drei."),
		],
		2: [
			type("t3", "Ein Riegel: *20 g* Kohlenhydrate, *5 g* Fett, *3 g* Eiweiß. Wie viele kJ?", ["576", "576 kJ"], "340 kJ + 185 kJ + 51 kJ = 576 kJ."),
			choice("c1", "20 g Butter (17 g Fett) oder 100 g Apfel (12 g Kohlenhydrate): Wo steckt *mehr Energie*?", "in der Butter, etwa 629 kJ gegen 204 kJ", [["im Apfel, denn er wiegt mehr", "Vergleiche die Nährstoffe, nicht das Gewicht."], ["in beiden gleich viel", "17 · 37 ist viel mehr als 12 · 17."]], "Fett liefert pro Gramm mehr als doppelt so viel."),
			choice("c2", "Warum sollst du *Ballaststoffe* essen, obwohl du sie nicht verdauen kannst?", "Sie halten die Verdauung in Gang.", [["Sie liefern besonders viel Energie.", "Unverdaut liefern sie kaum Energie."], ["Sie werden zu Muskeln.", "Dafür ist Eiweiß da."]], "Sie stecken in Vollkorn, Gemüse und Obst."),
		],
	},
	jobs: ["Ein Riegel mit 20 g Kohlenhydraten, 5 g Fett, 3 g Eiweiß: Berechne die Energie!", "20 g Butter gegen 100 g Apfel: Wer liefert mehr Energie? Was folgt daraus?"],
	starts: ["20 g · 17 kJ = …", "Fett liefert …", "Das bedeutet …"],
	topic: "Nährstoffe und ihre Energie",
	note: "17, 17, 37: Fett gewinnt!",
};

const balanced: StudioLesson = {
	id: "bg5-ausgewogen-essen",
	picture: pyramid,
	explore: {
		kind: "finds",
		spots: [
			{ id: "a", x: 310, y: 336, r: 50, label: "unterste Stufe", ask: "Ganz unten, ganz breit:", answer: "*Getränke*, am besten Wasser und ungesüßter Tee." },
			{ id: "b", x: 310, y: 270, r: 46, label: "zweite Stufe", ask: "Die zweite Stufe:", answer: "*Gemüse und Obst*, schön bunt." },
			{ id: "c", x: 310, y: 202, r: 44, label: "dritte Stufe", ask: "Die dritte Stufe:", answer: "*Brot, Nudeln, Kartoffeln*, möglichst *Vollkorn*." },
			{ id: "d", x: 310, y: 134, r: 40, label: "vierte Stufe", ask: "Die vierte Stufe:", answer: "*Milch, Fisch, Fleisch, Eier*: wichtiges Eiweiß, aber mäßig." },
			{ id: "e", x: 310, y: 62, r: 40, label: "Spitze", ask: "Die Spitze:", answer: "*Süßes, Fette, Öle und Knabbereien*. Sparsam!" },
		],
	},
	finalLook: "0 a b c d e",
	hook: "Je *breiter* die Stufe, desto *mehr* darfst du davon essen. Bau die Pyramide von unten auf!",
	found: "Unten *reichlich*, in der Mitte *mäßig*, oben *sparsam*.",
	pieces: [
		{
			title: "Ausgewogen heißt: von allem das richtige Maß",
			text: "*Reichlich* Getränke, Gemüse, Obst und Getreide. *Mäßig* Milchprodukte, Fisch, Fleisch, Eier. *Sparsam* Fette, Süßes und Knabbereien.",
			look: "0 a b c d e",
		},
		{
			title: "Woher soll die Energie kommen?",
			text: "Mehr als die *Hälfte* aus *Kohlenhydraten*, etwa aus Vollkorn, Obst und Gemüse. *Fett* höchstens etwa *ein Drittel*.",
			look: "0 b c",
		},
		{
			title: "Die ganze Woche zählt",
			text: "*Eine* Portion Pommes macht nichts kaputt. Wichtig ist, was du über den *Tag* und die *Woche* isst.",
			picture: lunchBox,
			look: "a1 b1 c1",
		},
	],
	rounds: [
		tune(
			"Pack die Pausenbox",
			"Tausch, was nicht passt. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "a", label: "Backware", stops: ["Schokocroissant", "Vollkornbrot"] }, { id: "b", label: "Dazu", stops: ["Chips", "Apfel und Gurke"] }, { id: "c", label: "Getränk", stops: ["Limonade", "Wasser"] }],
			[0, 0, 0],
			(s) => `*${s.reduce((sum, on) => sum + on, 0)} von 3* kommen aus den breiten Stufen.`,
			[
				["Tausch *nur das Getränk* gegen eines von der untersten Stufe.", ([a, b, d]) => !a && !b && d === 1, "Ganz unten in der Pyramide steht Wasser."],
				["Pack die Box ganz *ausgewogen*.", (s) => s.every((on) => on === 1), "Alle drei Teile sollen aus den breiten Stufen kommen."],
			],
			"So hältst du bis mittags durch!",
			{ picture: lunchBox },
		),
		place(
			"boxes",
			"Reichlich, mäßig, sparsam?",
			"Wo stehen die Lebensmittel?",
			[["r", "reichlich", "plant"], ["m", "mäßig", "light"], ["s", "sparsam", "body"]],
			[
				["Mineralwasser", "r", "Es steht ganz unten."],
				["Paprika und Gurke", "r", "Gemüse gehört zu den breiten Stufen."],
				["Vollkornbrot", "r", "Es liefert Energie und Ballaststoffe."],
				["Joghurt", "m", "Milchprodukte stehen weiter oben."],
				["Fisch", "m", "Er liefert wertvolles Eiweiß, aber nicht jeden Tag."],
				["Gummibärchen", "s", "Viel Zucker, sonst fast nichts."],
			],
			"Pyramide verstanden!",
		),
		mark(
			"notes",
			"3000 kJ zum Mittag",
			"1500 kJ aus Fett, 1200 kJ aus Kohlenhydraten, 300 kJ aus Eiweiß. Welche drei Sätze stimmen?",
			[
				["Die Hälfte der Energie kommt aus Fett.", "1500 von 3000 kJ.", true],
				["Das ist mehr Fett als empfohlen.", "Höchstens ein Drittel wären 1000 kJ.", true],
				["Mehr Kartoffeln und Gemüse würden helfen.", "Dann steigt der Anteil der Kohlenhydrate.", true],
				["Die Mahlzeit passt genau zur Empfehlung.", "Vergleiche Fett mit einem Drittel."],
				["Ohne Eiweiß wäre es besser.", "Eiweiß ist ein wichtiger Baustoff."],
			],
			"Gut geprüft!",
		),
	],
	tip: "Welche Stufe war die breiteste?",
	slips: ["Die stehen ganz oben an der Spitze.", "Die stehen weiter oben, man isst sie mäßig."],
	practice: {
		1: [
			tap("t1", "Was isst oder trinkst du *reichlich*?", ["Wasser", "Gemüse", "Limonade", "Vollkornbrot"], [0, 1, 3], "Limonade enthält viel Zucker.", "Eines gehört an die Spitze."),
			choice("c1", "Cola und Schokocroissant zum Frühstück: Was wäre *ausgewogener*?", "Wasser und Vollkornbrot mit Käse und Tomate", [["Cola und zwei Croissants", "Noch mehr Zucker und Fett."], ["gar kein Frühstück", "Dann fehlt dir Energie."]], "Aus jeder breiten Stufe etwas.", "Schau auf die unteren Stufen."),
		],
		2: [
			type("t2", "Welcher *Nährstoff* soll mehr als die Hälfte der Energie liefern?", ["Kohlenhydrate", "die Kohlenhydrate", "Kohlenhydrat"], "Am besten aus Vollkorn, Kartoffeln, Obst und Gemüse."),
			choice("c2", "Oma sagt: „*Eine* Pizza, und die Woche ist ungesund!“ Stimmt das?", "Nein, es kommt auf die ganze Woche an.", [["Ja, eine Mahlzeit entscheidet alles.", "Ein einzelnes Essen entscheidet nicht."], ["Nein, Pizza steht ganz unten in der Pyramide.", "Unten stehen Getränke."]], "Die Mischung über die Woche zählt."),
			choice("c3", "Jemand isst nur *Pommes und Nudeln mit Butter*. Was fehlt vor allem?", "Vitamine, Mineralstoffe und Ballaststoffe aus Gemüse und Obst", [["Fett", "Davon ist reichlich dabei."], ["Energie", "Davon ist eher zu viel dabei."]], "Gemüse und Obst bilden eine breite Stufe."),
		],
	},
	jobs: ["Cola und Schokocroissant zum Frühstück: Bewerte und schlag etwas Besseres vor!", "3000 kJ, die Hälfte aus Fett: Prüfe das Mittagessen und ändere es."],
	starts: ["Es fehlen …", "Besser wäre …", "Fett soll höchstens …"],
	topic: "Die Ernährungspyramide",
	note: "Unten breit: viel trinken, viel Gemüse!",
};

const digestion: StudioLesson = {
	id: "bg5-verdauung",
	picture: foodWay,
	explore: {
		kind: "beats",
		calls: ["abbeißen", "schlucken", "in den Magen", "weiter", "weiter", "ausscheiden"],
		captions: [
			"Ein Bissen Apfel ist viel zu groß fürs Blut.",
			"*Mund:* Zähne zerkleinern, *Speichel* macht gleitfähig.",
			"*Speiseröhre:* Muskelwellen schieben, sogar im Liegen.",
			"*Magen:* Saft und Kneten. Säure tötet viele Keime.",
			"*Dünndarm:* Winzige Bausteine gehen *ins Blut*.",
			"*Dickdarm:* Dem Rest wird *Wasser* entzogen.",
			"*After:* Was unverdaulich ist, verlässt den Körper.",
		],
	},
	finalLook: "4",
	hook: "Folge einem Bissen Apfel durch den Körper! Wo gelangt er wirklich *in dein Blut*?",
	found: "Im *Dünndarm* gehen die Bausteine ins Blut.",
	pieces: [
		{
			title: "Das Prinzip: zerlegen",
			text: "Große Teilchen wie *Stärke, Eiweiß und Fett* werden in *kleine Bausteine* zerlegt. Aus Stärke wird *Traubenzucker*. Das schaffen die *Verdauungssäfte*.",
			picture: chop,
			look: "1",
		},
		{
			title: "Hinein ins Blut",
			text: "Nur *kleine* Bausteine kommen im Dünndarm durch die *Darmwand* ins Blut. Das heißt *Resorption*. Das Blut verteilt sie überall.",
			picture: chop,
			look: "2",
		},
		{
			title: "Zwei Helfer",
			text: "*Leber* und *Bauchspeicheldrüse* geben ihre Säfte in den Dünndarm. Der *Gallensaft* der Leber hilft bei *Fett*.",
			look: "3",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg eines Bissens",
			"Bring die Stationen in die richtige *Reihenfolge*.",
			[["1", "1. Station", "animal"], ["2", "2. Station", "animal"], ["3", "3. Station", "body"], ["4", "4. Station", "tool"]],
			[
				["Mund: zerkleinern und einspeicheln", "1", "Hier beginnt die Verdauung."],
				["Magen: kneten und mit Säure mischen", "2", "Die Speiseröhre endet hier."],
				["Dünndarm: Bausteine gehen ins Blut", "3", "Er kommt gleich nach dem Magen."],
				["Dickdarm: Wasser wird entzogen", "4", "Er kommt kurz vor dem After."],
			],
			"Einmal durch den ganzen Körper!",
		),
		spot(
			"Wo passiert das?",
			"Tippe im Körper auf die richtige Stelle.",
			"0",
			[["mund", 210, 82, "Mund", 26], ["roehre", 210, 160, "Röhre in der Brust", 30], ["magen", 238, 262, "Magen", 32], ["duenn", 212, 322, "Darm in der Mitte", 26]],
			[
				["Hier werden *Krankheitserreger* abgetötet.", "magen", "Dort gibt es starke Säure."],
				["Hier gehen die Bausteine *ins Blut*.", "duenn", "Es ist der lange, dünne Schlauch."],
				["Hier schieben nur *Muskelwellen*.", "roehre", "Sie verbindet Mund und Magen."],
				["Hier beginnt das Zerlegen der *Stärke*.", "mund", "Der Speichel fängt damit an."],
			],
			"Du findest dich im Bauch zurecht!",
		),
		tune(
			"Vom Brot ins Blut",
			"Stell die Station ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "s", label: "Stand der Verdauung", stops: ["noch unzerlegt", "zerlegt", "aufgenommen"], slider: true }],
			[0],
			([s]) => ["Eine lange Kette *Stärke*. Sie passt nicht durch die Darmwand.", "Verdauungssäfte haben zerlegt: lauter *Traubenzucker*.", "Der Traubenzucker ist durch die Darmwand *ins Blut* gewandert."][s],
			[
				["Zeige die *Resorption*.", ([s]) => s === 2, "Das ist die Aufnahme ins Blut."],
				["Zeige die Arbeit der *Verdauungssäfte*.", ([s]) => s === 1, "Sie zerlegen die Kette."],
			],
			"Zerlegt und angekommen!",
			{ picture: chop, look: ([s]) => String(s) },
		),
	],
	tip: "Wo war im Bild das rote Blut gleich unter der Darmwand?",
	slips: ["Im Magen wird vor allem geknetet und zerlegt.", "Sie transportiert nur."],
	practice: {
		1: [
			type("t1", "Aus *Stärke* wird bei der Verdauung …?", ["Traubenzucker", "Zucker"], "Traubenzucker ist klein genug für die Darmwand.", "Es ist der Baustein der Stärke."),
			tap("t2", "Welche *Organe* gehören zur Verdauung?", ["Magen", "Dünndarm", "Lunge", "Leber"], [0, 1, 3], "Die Lunge gehört zur Atmung.", "Mit einem davon atmest du."),
		],
		2: [
			choice("c1", "Kaust du Brot *sehr lange*, schmeckt es süß. Warum?", "Der Speichel zerlegt Stärke zu Zucker.", [["Der Mund macht Zucker aus Luft.", "Zucker entsteht nicht aus Luft."], ["Die Zähne geben Zucker ab.", "Zähne zerkleinern nur."]], "Schon im Mund beginnt die Verdauung der Stärke."),
			choice("c2", "Warum müssen Nährstoffe *zerlegt* werden?", "Nur kleine Bausteine gelangen durch die Darmwand ins Blut.", [["Damit sie besser schmecken.", "Im Darm schmeckst du nichts."], ["Damit der Magen Platz hat.", "Es geht um den Weg ins Blut."]], "Das ist das Grundprinzip der Verdauung."),
			type("c3", "Bei *Durchfall* arbeitet der Dickdarm nicht richtig. Was fehlt dem Körper dann vor allem?", ["Wasser", "das Wasser"], "Der Dickdarm holt sonst das Wasser zurück. Darum musst du viel trinken."),
		],
	},
	jobs: ["Warum müssen Nährstoffe zerlegt werden, bevor der Körper sie nutzen kann?", "Brot lange kauen: Es wird süß. Erkläre und plane einen Nachweis!"],
	starts: ["Große Teilchen …", "Der Speichel …", "Nachweisen könnte ich es mit …"],
	topic: "Der Weg der Nahrung",
	note: "Sechs Stationen, und der Apfel ist weg!",
};

const surface: StudioLesson = {
	id: "bg5-oberflaeche",
	picture: cubes,
	explore: {
		kind: "slide",
		from: "ganz",
		to: "zerteilt",
		label: "Schneiden",
		stops: [
			"*Ein* Würfel aus Knete: 4 cm Kante, *96 cm²* Oberfläche.",
			"*Acht* Würfel mit 2 cm Kante: schon *192 cm²*. Doppelt so viel!",
			"*64* Würfel mit 1 cm Kante: *384 cm²*. Und immer noch gleich viel Knete!",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Schneide den Knetwürfel in immer kleinere Stücke. Was passiert mit der *Oberfläche*?",
	found: "Gleiche Menge, aber *viel mehr Oberfläche*!",
	pieces: [
		{
			title: "Warum viel Fläche gut ist",
			text: "Stoffe gelangen durch *Flächen* von einem Ort zum anderen. Je *größer die Fläche*, desto *mehr* Stoff kommt gleichzeitig hindurch.",
			look: "1",
		},
		{
			title: "Darmzotten und Lungenbläschen",
			text: "Der *Dünndarm* hat Falten mit Millionen *Darmzotten*. Die *Lunge* hat Millionen *Lungenbläschen*. So passt viel Fläche in *wenig Raum*.",
			picture: folds,
			look: "d1 l1",
		},
		{
			title: "Ein Trick, viele Orte",
			text: "*Zerteilen, falten, ausstülpen*: So wächst die Oberfläche. Die feinen *Wurzelhaare* einer Pflanze machen es genauso.",
			look: "2",
		},
	],
	rounds: [
		tune(
			"Baue Darm und Lunge",
			"Stell die Bauweise ein. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "d", label: "Darmwand", stops: ["glatt", "mit Zotten"] }, { id: "l", label: "Lunge", stops: ["ein Sack", "viele Bläschen"] }],
			[0, 0],
			([d, l]) => `Darm: ${d ? "*viel* Fläche für Nährstoffe" : "*wenig* Fläche"}. Lunge: ${l ? "*viel* Fläche für Sauerstoff" : "*wenig* Fläche"}.`,
			[
				["Der Körper soll *mehr Nährstoffe* aufnehmen, die Lunge bleibt, wie sie ist.", ([d, l]) => d === 1 && l === 0, "Wo werden Nährstoffe aufgenommen? Dort brauchst du mehr Fläche."],
				["Jetzt soll auch *mehr Sauerstoff* ins Blut.", ([d, l]) => d === 1 && l === 1, "Verändere auch die Lunge."],
			],
			"Genau so ist dein Körper gebaut!",
			{ picture: folds },
		),
		place(
			"boxes",
			"Große Fläche oder andere Aufgabe?",
			"Wo hilft eine *große Oberfläche*?",
			[["j", "ja, viel Fläche", "plant"], ["n", "nein, andere Aufgabe", "animal"]],
			[
				["Darmzotten im Dünndarm", "j", "Hier gehen Nährstoffe ins Blut."],
				["Millionen Lungenbläschen", "j", "Hier geht Sauerstoff ins Blut."],
				["feine Wurzelhaare", "j", "Hier nimmt die Pflanze Wasser auf."],
				["Streuzucker löst sich schneller als ein Würfelzucker.", "j", "Viele kleine Körnchen haben viel Fläche."],
				["Der Schädel umschließt das Gehirn.", "n", "Hier geht es um Schutz."],
				["Die Wirbelsäule ist doppelt S-förmig.", "n", "Hier geht es um das Abfedern."],
			],
			"Du erkennst den Trick überall!",
		),
		place(
			"rows",
			"Würfel und Oberfläche",
			"Was gehört zusammen? Die Knetmenge bleibt immer gleich.",
			[["1", "1 Würfel, 4 cm", "body"], ["2", "8 Würfel, 2 cm", "animal"], ["3", "64 Würfel, 1 cm", "light"]],
			[
				[`${AREAS[0]} cm²`, "1", "6 Flächen zu je 16 cm²."],
				[`${AREAS[1]} cm²`, "2", "Doppelt so viel wie beim ganzen Würfel."],
				[`${AREAS[2]} cm²`, "3", "Viermal so viel wie beim ganzen Würfel."],
			],
			"Je kleiner die Stücke, desto mehr Fläche!",
		),
	],
	tip: "Wie veränderte sich die Säule beim ersten Schnitt?",
	slips: ["Die Menge bleibt gleich, die Fläche nicht.", "Schau: Die Säule wurde höher."],
	practice: {
		1: [
			choice("c1", "Wozu hat der Dünndarm *Zotten*?", "Sie vergrößern die Fläche für die Aufnahme der Bausteine.", [["Sie zerkleinern das Essen.", "Das tun die Zähne."], ["Sie machen den Darm fest.", "Es geht um die Aufnahme ins Blut."]], "Viel Fläche, viel Aufnahme.", "Denk an den Knetwürfel."),
			tap("t1", "Was bleibt beim Zerschneiden *gleich*?", ["die Knetmenge", "die Oberfläche", "die Farbe"], [0, 2], "Die Oberfläche wächst.", "Eines wird größer."),
		],
		2: [
			type("t2", "27 kleine Würfel haben zusammen *288 cm²*, der ganze Würfel 96 cm². *Wievielmal* so groß ist die Fläche?", ["3", "dreimal", "3-mal", "3mal", "drei"], "288 : 96 = 3. Die Fläche ist dreimal so groß."),
			choice("c2", "Bei einer Krankheit sind die *Darmzotten* flach geworden. Was folgt?", "Es gelangen weniger Nährstoffe ins Blut.", [["Es gelangen mehr Nährstoffe ins Blut.", "Weniger Fläche heißt weniger Aufnahme."], ["Nichts, denn der Darm ist noch gleich lang.", "Die Länge allein genügt nicht."]], "Flache Wand, wenig Fläche."),
			choice("c3", "Was zeigt das *Knetmodell* nicht?", "wie dünn die Wände sind und dass Blutgefäße daran liegen", [["dass die Oberfläche wächst", "Genau das zeigt es."], ["dass die Menge gleich bleibt", "Auch das zeigt es."]], "Ein Modell zeigt nur einen Teil."),
		],
	},
	jobs: ["Erkläre mit dem Knetwürfel, warum Darmzotten so wichtig sind.", "Der Würfel (4 cm) wird in 27 Würfel zerteilt: Berechne die Oberfläche und vergleiche!"],
	starts: ["Beim Zerteilen …", "Die Darmzotten …", "Ein kleiner Würfel hat …"],
	topic: "Viel Fläche, wenig Platz",
	note: "Schneiden macht Fläche!",
};

const breathing: StudioLesson = {
	id: "bg5-atmung",
	picture: breath,
	explore: {
		kind: "beats",
		calls: ["einatmen", "austauschen", "weiterfließen", "ausatmen"],
		captions: [
			"Links die *Lunge*, rechts ein *Lungenbläschen*, stark vergrößert.",
			"*Einatmen:* Luft strömt durch Luftröhre und *Bronchien*.",
			"*Gasaustausch:* Sauerstoff geht ins Blut, Kohlenstoffdioxid heraus.",
			"Das Herz pumpt das *sauerstoffreiche* Blut zu allen Zellen.",
			"*Ausatmen:* Das Kohlenstoffdioxid verlässt den Körper.",
		],
	},
	finalLook: "2",
	hook: "Tief einatmen! Wohin geht der *Sauerstoff*, wenn er in der Lunge ist? Folge den blauen Punkten!",
	found: "In den *Lungenbläschen* wandert Sauerstoff ins Blut.",
	pieces: [
		{
			title: "Der Weg der Luft",
			text: "*Nase* → *Luftröhre* → *Bronchien* → *Lungenbläschen*. Ihre Wand ist hauchdünn. Außen liegt ein Netz feinster Blutgefäße, der *Kapillaren*.",
			look: "1",
		},
		{
			title: "In den Zellen läuft es umgekehrt",
			text: "Dort wandert *Sauerstoff aus dem Blut in die Zellen*, *Kohlenstoffdioxid aus den Zellen ins Blut*. Der Sauerstoff dient der *Zellatmung*.",
			picture: bodyCell,
		},
		{
			title: "Was sich in der Luft ändert",
			text: "Eingeatmet: *21 % Sauerstoff*, 0,04 % Kohlenstoffdioxid. Ausgeatmet: nur noch etwa *16 % Sauerstoff*, dafür etwa *4 % Kohlenstoffdioxid*.",
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Der Weg des Sauerstoffs",
			"Von der Nase in den Muskel: Was kommt *nacheinander*?",
			[["1", "zuerst", "water"], ["2", "dann", "water"], ["3", "danach", "body"], ["4", "zuletzt", "animal"]],
			[
				["durch Nase, Luftröhre und Bronchien", "1", "Am Anfang steht das Einatmen."],
				["ins Lungenbläschen und hinein ins Blut", "2", "Hier endet der Luftweg."],
				["Das Herz pumpt das Blut zu den Muskeln.", "3", "Jetzt transportiert das Blut."],
				["in die Muskelzelle, zur Zellatmung", "4", "Das ist das Ziel."],
			],
			"Angekommen in der Zelle!",
		),
		place(
			"boxes",
			"Wohin wandert das Gas?",
			"In der *Lunge* oder in den *Körperzellen*?",
			[["l", "im Lungenbläschen", "water"], ["k", "in den Körperzellen", "body"]],
			[
				["Sauerstoff geht ins Blut.", "l", "Hier kommt frische Luft an."],
				["Kohlenstoffdioxid verlässt das Blut.", "l", "Gleich danach wird es ausgeatmet."],
				["Sauerstoff verlässt das Blut.", "k", "Hier wird er gebraucht."],
				["Kohlenstoffdioxid geht ins Blut.", "k", "Hier entsteht es bei der Zellatmung."],
			],
			"Zwei Orte, zwei Richtungen!",
		),
		mark(
			"notes",
			"Drei Systeme, ein Team",
			"Was braucht eine *Beinmuskelzelle*? Tippe auf die drei richtigen Sätze.",
			[
				["Die Lunge holt Sauerstoff.", "Das ist die Aufgabe der Atmung.", true],
				["Der Darm liefert Traubenzucker.", "Das ist die Aufgabe der Verdauung.", true],
				["Das Blut bringt beides zur Zelle.", "Es verbindet alle Organe.", true],
				["Die Zelle atmet selbst durch die Haut.", "Der Sauerstoff kommt über Lunge und Blut."],
				["Die Lunge liefert Nährstoffe.", "Nährstoffe kommen aus dem Darm."],
			],
			"Nur gemeinsam gibt es Energie!",
		),
	],
	tip: "Welche Punkte wanderten im Bild ins Blut?",
	slips: ["Genau anders herum!", "Nährstoffe kommen aus dem Darm."],
	practice: {
		1: [
			type("t1", "Wo in der Lunge findet der *Gasaustausch* statt?", ["Lungenbläschen", "in den Lungenbläschen", "im Lungenbläschen"], "Ihre Wand ist hauchdünn.", "Sie sehen aus wie winzige Ballons."),
			choice("c1", "Was enthält ausgeatmete Luft *mehr* als eingeatmete?", "Kohlenstoffdioxid", [["Sauerstoff", "Er wird im Körper verbraucht."], ["Traubenzucker", "Er reist im Blut."]], "Etwa 4 % statt 0,04 %.", "Es entsteht bei der Zellatmung."),
		],
		2: [
			choice("c2", "Was geschieht beim Gasaustausch *in den Körperzellen*?", "Sauerstoff geht in die Zellen, Kohlenstoffdioxid ins Blut.", [["Kohlenstoffdioxid geht in die Zellen.", "Die Zellen wollen es loswerden."], ["Beide Gase bleiben im Blut.", "Dann bekäme die Zelle keinen Sauerstoff."]], "Es läuft umgekehrt wie in der Lunge."),
			choice("c3", "Warum ist die *Wand* der Lungenbläschen hauchdünn?", "Damit die Gase leicht hindurchwandern.", [["Damit sie leicht platzen.", "Das wäre gefährlich."], ["Damit kein Blut in die Nähe kommt.", "Das Blut liegt direkt daran."]], "Dünne Wand und große Fläche helfen dem Austausch."),
			tap("t2", "Was braucht eine Muskelzelle für die *Zellatmung*?", ["Sauerstoff", "Traubenzucker", "Kohlenstoffdioxid"], [0, 1], "Kohlenstoffdioxid entsteht dabei."),
		],
	},
	jobs: ["Warum enthält ausgeatmete Luft weniger Sauerstoff und mehr Kohlenstoffdioxid?", "Eine Beinmuskelzelle braucht Energie. Wie arbeiten Atmung, Verdauung und Blut zusammen?"],
	starts: ["Im Lungenbläschen …", "Die Zellen verbrauchen …", "Das Blut bringt …"],
	topic: "Der Weg des Sauerstoffs",
	note: "Blau hinein, grau heraus!",
};

const circulation: StudioLesson = {
	id: "bg5-blutkreislauf",
	picture: loop,
	explore: {
		kind: "beats",
		calls: ["zur Lunge", "zurück zum Herzen", "in den Körper", "wieder zum Herzen"],
		captions: [
			"Der Tropfen Blut hat *wenig Sauerstoff*. Er ist in der *rechten* Herzhälfte.",
			"In der *Lunge* holt er *Sauerstoff*.",
			"*Sauerstoffreich* fließt er zur *linken* Herzhälfte.",
			"Im *Körper* gibt er den Sauerstoff an die Zellen ab.",
			"Und zurück zur rechten Hälfte. Eine Runde dauert in Ruhe etwa *eine Minute*!",
		],
	},
	finalLook: "2",
	hook: "Reise mit einem *Tropfen Blut*! Er kommt zweimal am *Herzen* vorbei. Wo holt er Sauerstoff?",
	found: "Zwei Kreisläufe: einer zur *Lunge*, einer durch den *Körper*.",
	pieces: [
		{
			title: "Zwei Kreisläufe, ein Herz",
			text: "*Lungenkreislauf:* rechte Herzhälfte → Lunge → linke. *Körperkreislauf:* linke Herzhälfte → Körper → rechte. Rechts und links gelten *für die Person im Bild*.",
			look: "2",
		},
		{
			title: "Drei Arten von Blutgefäßen",
			text: "*Arterien* führen *vom Herzen weg*, ihre Wand ist dick. *Venen* führen *zum Herzen hin*. In den *Kapillaren* werden Stoffe ausgetauscht.",
			picture: vesselTypes,
		},
		{
			title: "Das Transportsystem",
			text: "Das Blut bringt *Sauerstoff und Nährstoffe* zu den Zellen und nimmt *Kohlenstoffdioxid* mit. Es fließt immer wieder *im Kreis*.",
			look: "3",
		},
	],
	rounds: [
		place(
			"boxes",
			"Arterie, Vene oder Kapillare?",
			"Ordne die Beschreibungen.",
			[["a", "Arterie", "body"], ["v", "Vene", "water"], ["k", "Kapillare", "animal"]],
			[
				["führt vom Herzen weg", "a", "Merke: a wie ab."],
				["hat eine dicke, elastische Wand", "a", "Hier drückt das Herz das Blut hinein."],
				["führt zum Herzen hin", "v", "Sie bringt das Blut zurück."],
				["bringt Blut aus dem Bein zum Herzen", "v", "Es ist der Rückweg."],
				["hat eine hauchdünne Wand", "k", "Nur so können Stoffe hindurch."],
				["umspinnt die Lungenbläschen", "k", "Hier werden Gase ausgetauscht."],
			],
			"Alle Gefäße richtig!",
		),
		spot(
			"Finde den Weg",
			"Tippe auf die richtige Stelle.",
			"0",
			[["lunge", 400, 72, "Lunge", 44], ["koerper", 400, 339, "Körper", 40], ["rechts", 362, 200, "blaue Herzhälfte", 30], ["links", 440, 200, "rote Herzhälfte", 30], ["arterie", 560, 282, "rotes Gefäß zum Körper", 30], ["vene", 240, 282, "blaues Gefäß vom Körper", 30]],
			[
				["Hier nimmt das Blut *Sauerstoff auf*.", "lunge", "Dort sitzen die Bläschen."],
				["Sie pumpt Blut *in den ganzen Körper*.", "links", "Ihr Blut ist sauerstoffreich."],
				["Eine *Körperarterie*: weg vom Herzen, viel Sauerstoff.", "arterie", "Folge dem roten Weg nach unten."],
				["Eine *Körpervene*: zurück zum Herzen, wenig Sauerstoff.", "vene", "Folge dem blauen Weg nach oben."],
			],
			"Du kennst alle Wege!",
		),
		mark(
			"notes",
			"Galen hatte unrecht",
			"Galen dachte, Blut werde ständig *neu gebildet und verbraucht*. Was spricht dagegen?",
			[
				["Das Blut fließt im Kreis zum Herzen zurück.", "Venen bringen es zurück.", true],
				["Eine Runde dauert nur etwa eine Minute.", "So schnell kann kein Körper alles Blut neu bilden.", true],
				["Kapillaren verbinden Arterien und Venen.", "Darum ist der Kreis geschlossen.", true],
				["Blut ist rot.", "Das sagt nichts über den Weg."],
				["Das Herz liegt in der Brust.", "Das wusste Galen auch."],
			],
			"Harvey hätte seine Freude!",
		),
	],
	tip: "Welches Gefäß hatte die dicke Wand?",
	slips: ["Venen führen zum Herzen hin.", "Das sind keine Blutgefäße."],
	practice: {
		1: [
			tap("t1", "Was *transportiert* das Blut?", ["Sauerstoff", "Nährstoffe", "Kohlenstoffdioxid", "Knochen"], [0, 1, 2], "Knochen bleiben, wo sie sind.", "Eines ist viel zu groß."),
			type("t2", "Wie heißen die *feinsten* Blutgefäße?", ["Kapillaren", "die Kapillaren", "Kapillare", "Haargefäße", "Haargefässe"], "Nur dort werden Stoffe ausgetauscht.", "Es beginnt mit K."),
		],
		2: [
			type("c1", "Welche Herzhälfte pumpt *sauerstoffreiches* Blut in den Körper?", ["linke", "die linke", "links", "linke Herzhälfte", "die linke Herzhälfte"], "Links kommt das Blut frisch aus der Lunge an."),
			choice("c2", "Die *Lungenarterie* enthält sauerstoff*armes* Blut. Warum heißt sie trotzdem Arterie?", "Weil sie vom Herzen wegführt.", [["Weil ihr Blut rot ist.", "Auf die Farbe kommt es nicht an."], ["Der Name ist ein Irrtum.", "Entscheidend ist die Richtung."]], "Die Richtung bestimmt den Namen, nicht der Sauerstoff."),
			choice("c3", "Warum tauschen *Arterien* keine Stoffe mit den Zellen aus?", "Ihre Wand ist zu dick.", [["Sie enthalten kein Blut.", "Sie sind voller Blut."], ["Sie sind zu kurz.", "Die Länge ist nicht der Grund."]], "Der Austausch gelingt nur durch die hauchdünne Wand der Kapillaren."),
		],
	},
	jobs: ["Skizziere den Blutkreislauf mit Herz, Lunge, Körper, Arterien und Venen.", "Galen dachte, Blut werde verbraucht. Warum kann das nicht stimmen?"],
	starts: ["Von der rechten Herzhälfte …", "Das Blut kehrt …", "Heute weiß man, …"],
	topic: "Eine Runde mit dem Blut",
	note: "Zweimal am Herzen vorbei!",
};

const beat: StudioLesson = {
	id: "bg5-puls-atmung",
	picture: pulse,
	explore: {
		kind: "slide",
		from: "ruhig",
		to: "hüpfen",
		label: "Belastung",
		stops: [
			"In *Ruhe*: Puls 80. Normal sind bei Kindern etwa *70 bis 100*.",
			"Romy *geht*: Puls und Atmung werden etwas schneller.",
			"*Hampelmann!* Das Herz rast, die Atmung wird schnell und tief.",
		],
		goal: 2,
	},
	finalLook: "2",
	hook: "Romy hüpft. Schieb den Regler und beobachte *Herz und Lunge*. Was wird schneller?",
	found: "Bei Bewegung steigen *Puls und Atmung* gemeinsam.",
	pieces: [
		{
			title: "So misst du deinen Puls",
			text: "Zwei Finger innen ans *Handgelenk* oder seitlich an den *Hals*. Zähl *15 Sekunden* lang, dann *mal 4*. Das sind die Schläge *pro Minute*.",
			look: "0",
		},
		{
			title: "Warum so schnell?",
			text: "Arbeitende Muskeln brauchen mehr *Energie*, also mehr *Zellatmung*. Dafür brauchen sie mehr *Sauerstoff und Traubenzucker*. *Herz und Lunge* liefern schneller nach.",
			look: "2",
		},
		{
			title: "Und danach?",
			text: "Puls und Atmung sinken langsam wieder. Bei *Trainierten* geht das *schneller*. Auch mehr *Kohlenstoffdioxid* wird dabei abtransportiert.",
			look: "1",
		},
	],
	rounds: [
		tune(
			"Miss den Puls",
			"Wähle die Belastung. Romys Werte sind ein Beispiel. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "p", label: "Romy", stops: ["ruht", "geht", "hüpft"] }],
			[1],
			([p]) => `In 15 Sekunden *${COUNTS[p]}* Schläge, also ${COUNTS[p]} · 4 = *${COUNTS[p] * 4}* pro Minute. Atemzüge: *${BREATHS[p]}*.`,
			[
				["Finde den Puls von *140* Schlägen pro Minute.", ([p]) => p === 2, "Bei welcher Belastung schlägt das Herz am schnellsten?"],
				["Zeige: *20* Schläge in 15 Sekunden.", ([p]) => p === 0, "20 · 4 = 80. Das ist ein Ruhepuls."],
			],
			"Richtig gemessen und gerechnet!",
			{ look: ([p]) => String(p) },
		),
		place(
			"steps",
			"Vom Sprint zum Herzklopfen",
			"Was ist die *Ursache* wovon? Ordne!",
			[["1", "zuerst", "body"], ["2", "deshalb", "light"], ["3", "deshalb", "water"], ["4", "deshalb", "mind"]],
			[
				["Du sprintest zum Bus.", "1", "Damit beginnt alles."],
				["Die Muskelzellen brauchen mehr Energie.", "2", "Laufen kostet Energie."],
				["Sie brauchen mehr Sauerstoff und Traubenzucker.", "3", "Das sind die Stoffe der Zellatmung."],
				["Atmung und Herzschlag werden schneller.", "4", "So kommt der Nachschub."],
			],
			"Darum klopft dein Herz!",
		),
		mark(
			"notes",
			"Zwei Minuten nach dem Lauf",
			"Emmas Puls: 90. Pauls Puls: 130. Was kannst du *vorsichtig* sagen?",
			[
				["Emma hat sich schneller erholt.", "Das zeigen die Werte.", true],
				["Vielleicht ist Emma besser trainiert.", "„Vielleicht“ ist hier das richtige Wort.", true],
				["Man müsste öfter messen.", "Eine Messung allein genügt nicht.", true],
				["Paul ist krank.", "Das kann man aus einer Messung nicht schließen."],
				["Emma hat ein größeres Herz.", "Das zeigt der Puls nicht."],
			],
			"Messwerte vorsichtig gedeutet!",
		),
	],
	tip: "Was brauchen arbeitende Muskeln?",
	slips: ["Durchschütteln ist nicht der Grund.", "Sie braucht beim Rennen mehr Luft."],
	practice: {
		1: [
			type("t1", "Ben zählt in 15 Sekunden *20* Schläge. Wie viele sind das *pro Minute*?", ["80", "80 Schläge"], "20 · 4 = 80.", "Eine Minute hat viermal 15 Sekunden."),
			tap("t2", "Was *steigt* beim Rennen?", ["Puls", "Atemfrequenz", "Körpergröße", "Zellatmung in den Muskeln"], [0, 1, 3], "Größer wirst du beim Rennen nicht.", "Eines ändert sich nicht."),
		],
		2: [
			type("t3", "Nach dem Hampelmann zählt Ben *35* Schläge in 15 Sekunden. Wie viele *pro Minute*?", ["140", "140 Schläge"], "35 · 4 = 140."),
			choice("c1", "Warum wird beim Sport auch die *Atmung* schneller?", "Es muss mehr Sauerstoff ins Blut und mehr Kohlenstoffdioxid hinaus.", [["Damit die Lunge kühl bleibt.", "Es geht um die Gase."], ["Weil man dabei viel redet.", "Sie steigt auch, wenn du schweigst."]], "Mehr Zellatmung braucht mehr Gasaustausch."),
			choice("c2", "Welche Messung ist *fair*?", "beide nach demselben Lauf und nach gleicher Zeit", [["Emma nach dem Lauf, Paul im Sitzen", "Dann vergleichst du Verschiedenes."], ["jeder, wann er will", "Die Bedingungen müssen gleich sein."]], "Nur unter gleichen Bedingungen darfst du vergleichen."),
		],
	},
	jobs: ["Ben: 20 Schläge in Ruhe, 35 nach dem Hüpfen, je 15 Sekunden. Rechne und erkläre!", "Emmas Puls 90, Pauls 130, zwei Minuten nach dem Lauf. Deute vorsichtig!"],
	starts: ["Pro Minute sind das …", "Die Muskelzellen …", "Das könnte bedeuten, …"],
	topic: "Puls und Atmung",
	note: "Mein Puls: … Schläge pro Minute!",
};

const strongHeart: StudioLesson = {
	id: "bg5-herz-gesund",
	picture: habits,
	explore: {
		kind: "tune",
		controls: [{ id: "a", label: "Morgens", stops: ["Auto", "Fahrrad"] }, { id: "b", label: "Mittags", stops: ["Handy", "draußen spielen"] }, { id: "c", label: "Abends", stops: ["Sofa", "Schwimmtraining"] }],
		start: [0, 0, 0],
		read: (s) => (minutes(s) >= 60 ? `*${minutes(s)} Minuten*: Ziel erreicht!` : `*${minutes(s)} Minuten* Bewegung. Bis 60 fehlen noch *${60 - minutes(s)}*.`),
		goal: (s) => minutes(s) >= 60,
	},
	finalLook: "a1 b1 c1",
	hook: "Dein Herz liebt Bewegung. Schaffst du einen Tag mit mindestens *60 Minuten*?",
	found: "Empfohlen sind im Durchschnitt mindestens *60 Minuten am Tag*.",
	pieces: [
		{
			title: "Das Herz ist ein Muskel",
			text: "Training macht es *kräftiger*. Ein trainiertes Herz pumpt mit *jedem Schlag mehr Blut*. In Ruhe schlägt es deshalb *seltener*.",
			look: "a1 b1 c1",
		},
		{
			title: "60 Minuten am Tag",
			text: "Das rät die *Weltgesundheitsorganisation (WHO)* Kindern, im Durchschnitt. Diese Woche schafft etwa *49 Minuten* am Tag. Es fehlt noch etwas!",
			picture: week,
		},
		{
			title: "Was noch hilft",
			text: "*Ausgewogen essen*, mit viel Gemüse und Vollkorn, *nicht rauchen*, *genug schlafen*, Pausen vom Bildschirm. Das schützt Herz und Blutgefäße.",
			look: "a1 b0 c0",
		},
	],
	rounds: [
		tune(
			"Plane deinen Tag",
			"Wähle aus. Drück „Passt so“, wenn der Auftrag erfüllt ist.",
			[{ id: "a", label: "Morgens", stops: ["Auto", "Fahrrad"] }, { id: "b", label: "Mittags", stops: ["Handy", "draußen spielen"] }, { id: "c", label: "Abends", stops: ["Sofa", "Schwimmtraining"] }],
			[0, 0, 0],
			(s) => `Zusammen *${minutes(s)} Minuten* Bewegung.`,
			[
				["Schwimmen fällt aus. Hol trotzdem *so viel Bewegung* heraus wie möglich.", ([a, b, d]) => a === 1 && b === 1 && d === 0, "Abends Sofa, aber morgens und mittags aktiv."],
				["Erreiche die 60 Minuten, *ohne* draußen zu spielen. Es regnet!", ([a, b, d]) => a === 1 && b === 0 && d === 1, "Fahrrad und Schwimmen ergeben 65 Minuten."],
				["Der perfekte Tag: *alles* aktiv!", (s) => s.every((on) => on === 1), "Alle drei Felder sollen grün sein."],
			],
			"95 Minuten: Dein Herz jubelt!",
		),
		place(
			"boxes",
			"Gut oder schlecht fürs Herz?",
			"Ordne die Gewohnheiten.",
			[["g", "stärkt Herz und Kreislauf", "plant"], ["s", "belastet Herz und Kreislauf", "body"]],
			[
				["mit dem Rad zur Schule", "g", "Bewegung im Alltag zählt mit."],
				["zweimal pro Woche schwimmen", "g", "Ausdauer trainiert das Herz."],
				["viel Gemüse und Vollkorn", "g", "Das schützt auf Dauer die Gefäße."],
				["jeden Tag Stunden am Bildschirm", "s", "Bewegungsmangel schwächt das Herz."],
				["ständig Chips und Limonade", "s", "Viel Fett, Zucker und Salz."],
				["rauchen", "s", "Rauch schädigt die Blutgefäße."],
			],
			"Dein Herz weiß Bescheid!",
		),
		mark(
			"notes",
			"Mehr Bewegung im Alltag",
			"Welche drei Ideen kosten *kein Geld* und bringen Bewegung?",
			[
				["Treppe statt Aufzug", "Das geht jeden Tag.", true],
				["zu Fuß zur Schule", "Jeder Weg zählt.", true],
				["in der Pause fangen spielen", "Kurz, aber kräftig.", true],
				["ein Fußballspiel im Fernsehen", "Dabei bewegen sich nur die anderen."],
				["ein neues Handyspiel", "Dabei bewegen sich nur die Daumen."],
			],
			"Das geht schon morgen!",
		),
	],
	tip: "Wo lag die rote Linie im Bild?",
	slips: ["Das wären keine zehn Minuten am Tag.", "Das reicht dem Herzen nicht."],
	practice: {
		1: [
			tap("t1", "Was hält dein *Herz* gesund?", ["Bewegung", "genug Schlaf", "Rauchen", "ausgewogenes Essen"], [0, 1, 3], "Rauchen schädigt die Blutgefäße.", "Eines schadet."),
			choice("c1", "Was passiert mit dem Herzen durch *Training*?", "Es wird kräftiger.", [["Es nutzt sich ab.", "Muskeln werden durch Training stärker."], ["Es verändert sich nicht.", "Das Herz ist ein Muskel."]], "Es pumpt mit jedem Schlag mehr Blut.", "Es ist ein Muskel."),
		],
		2: [
			choice("c2", "Warum schlägt ein trainiertes Herz in Ruhe *langsamer*?", "Es pumpt mit jedem Schlag mehr Blut.", [["Es ist müde.", "Es ist kräftiger, nicht müder."], ["Es braucht keinen Sauerstoff mehr.", "Jeder Muskel braucht Sauerstoff."]], "Weniger Schläge reichen für die gleiche Menge Blut."),
			type("t2", "30, 20, 90, 15, 30, 120, 40 Minuten: zusammen *345*. Wie viele sind es *im Schnitt am Tag* (gerundet)?", ["49", "49 Minuten", "etwa 49"], "345 : 7 ≈ 49. Bis 60 fehlen etwa 11 Minuten am Tag."),
			choice("c3", "Lea turnt nur am Samstag, aber *lange*. Welcher Rat passt?", "Beweg dich auch an den anderen Tagen, zum Beispiel auf dem Schulweg.", [["Hör am Samstag auf.", "Das Turnen tut ihr gut."], ["Sitz unter der Woche mehr.", "Dann fehlt Bewegung."]], "Bewegung jeden Tag ist am besten."),
		],
	},
	jobs: ["Warum schlägt ein trainiertes Herz in Ruhe langsamer? Erkläre!", "Mo 30, Di 20, Mi 90, Do 15, Fr 30, Sa 120, So 40: Prüfe und schlag zwei Änderungen vor."],
	starts: ["Mit jedem Schlag …", "Im Durchschnitt …", "Am Donnerstag könnte …"],
	topic: "Ein starkes Herz",
	note: "Fahrrad plus Schwimmen: geschafft!",
};

const smoking: StudioLesson = {
	id: "bg5-rauchen",
	picture: cilia,
	explore: {
		kind: "slide",
		from: "ohne Rauch",
		to: "nach Jahren",
		label: "Tabakrauch",
		stops: [
			"Gesund: Feine *Flimmerhärchen* schieben Staub und Schleim nach oben.",
			"Rauch kommt dazu: Die Härchen sind *gelähmt*. Der Schmutz bleibt liegen.",
			"Nach Jahren: *Teer* verklebt alles, viele Härchen sind zerstört. *Raucherhusten!*",
		],
		goal: 2,
	},
	finalLook: "0",
	hook: "So sieht deine *Luftröhre* von innen aus, stark vergrößert. Was macht *Tabakrauch* mit ihr?",
	found: "Rauch *lähmt und zerstört* die Reinigung der Atemwege.",
	pieces: [
		{
			title: "Was im Rauch steckt",
			text: "*Teer* lagert sich in Atemwegen und Lunge ab. Auf Dauer steigt das Risiko für *Lungenkrebs und Herzinfarkt*. Auch *fremder Rauch* schadet.",
			look: "2",
		},
		{
			title: "Kohlenmonoxid nimmt den Platz weg",
			text: "Es *verdrängt den Sauerstoff* im Blut. Darum sind Raucher schneller *außer Atem*.",
			picture: seats,
		},
		{
			title: "Nikotin macht abhängig",
			text: "*Nikotin* wirkt schnell im *Gehirn*. Lässt es nach, wird man *unruhig*. Dazu kommt die *Gewohnheit*. Am besten fängt man *gar nicht erst an*.",
			picture: craving,
		},
	],
	rounds: [
		place(
			"boxes",
			"Schaden oder Abhängigkeit?",
			"Ordne die Aussagen.",
			[["s", "schädigt den Körper", "body"], ["a", "gehört zur Abhängigkeit", "mind"]],
			[
				["Teer lagert sich in der Lunge ab.", "s", "Er verklebt die Atemwege."],
				["Die Flimmerhärchen werden gelähmt.", "s", "Der Schmutz bleibt liegen."],
				["Kohlenmonoxid verdrängt Sauerstoff.", "s", "Man kommt schneller außer Atem."],
				["Nikotin wirkt nach Sekunden im Gehirn.", "a", "Das schnelle Gefühl verführt zum Weitermachen."],
				["Ohne Zigarette wird man unruhig.", "a", "Der Körper verlangt danach."],
				["Die Zigarette gehört zur Pause dazu.", "a", "Das ist die Gewohnheit."],
			],
			"Durchschaut!",
		),
		place(
			"rows",
			"Stoff und Wirkung",
			"Was richtet welcher Stoff an?",
			[["t", "Teer", "tool"], ["k", "Kohlenmonoxid", "water"], ["n", "Nikotin", "mind"]],
			[
				["verklebt die Atemwege", "t", "Er ist braun und klebrig."],
				["verdrängt Sauerstoff im Blut", "k", "Es ist ein Gas."],
				["macht abhängig", "n", "Es wirkt im Gehirn."],
			],
			"Drei Stoffe, dreimal schlecht.",
		),
		talk(
			"Nein sagen üben",
			"Rollenspiel: *Arzu* spielt jemanden auf einer Party. Was antwortest du?",
			"arzu",
			"malik",
			[
				["Hier, probier mal eine!", [["Nein danke, ich rauche nicht.", "Klar und freundlich!", true], ["Na gut, wenn du meinst …", "Du musst nichts tun, was du nicht willst."], ["Ich weiß nicht so recht …", "Das klingt unsicher. Sag deutlich Nein."]]],
				["Eine einzige schadet doch nicht!", [["Doch. Abhängig wird man manchmal schon nach wenigen.", "Ein starkes Argument!", true], ["Stimmt, eine ist gesund.", "Keine Zigarette ist gesund."], ["Dann nehme ich gleich zwei.", "Das macht es doppelt schlecht."]]],
				["Alle machen das!", [["Ich entscheide selbst. Kommst du mit tanzen?", "Selbst entschieden und gleich eine bessere Idee!", true], ["Dann muss ich wohl auch.", "Was andere tun, ist kein Grund."], ["Du bist blöd!", "Bleib freundlich, aber fest."]]],
			],
			"Stark! So überzeugst du jeden.",
			"Nein sagen kann man üben!",
		),
	],
	tip: "Welcher Stoff wirkt im Gehirn?",
	slips: ["Teer verklebt die Lunge, macht aber nicht abhängig.", "Den brauchst du zum Leben."],
	practice: {
		1: [
			type("t1", "Was *lagert* sich beim Rauchen in der Lunge ab?", ["Teer", "der Teer"], "Teer verklebt die Atemwege.", "Es ist braun und klebrig."),
			choice("c1", "Was tun gesunde *Flimmerhärchen*?", "Sie schieben Staub und Schleim nach oben.", [["Sie wärmen das Blut.", "Sie sitzen in den Atemwegen."], ["Sie nehmen Sauerstoff auf.", "Das geschieht in den Lungenbläschen."]], "So bleibt die Lunge sauber.", "Schau noch einmal auf den grünen Pfeil."),
		],
		2: [
			choice("c2", "Warum sind Raucher beim Sport schneller *außer Atem*?", "Kohlenmonoxid verdrängt Sauerstoff im Blut.", [["Sie haben kleinere Muskeln.", "Es liegt am Sauerstoff."], ["Nikotin macht müde Beine.", "Entscheidend ist, was im Blut fehlt."]], "Weniger Sauerstoff kommt bei den Muskeln an."),
			choice("c3", "Warum *husten* viele Raucher?", "Ohne Flimmerhärchen bleibt Schleim in den Atemwegen liegen.", [["Weil Rauch kalt ist.", "Rauch ist heiß."], ["Aus Langeweile.", "Es ist eine Reaktion des Körpers."]], "Husten muss die Arbeit der Härchen übernehmen."),
			tap("t2", "Was sind Zeichen für eine *Abhängigkeit*?", ["Unruhe ohne Zigarette", "ständiges Verlangen", "gute Laune beim Sport", "Gereiztheit"], [0, 1, 3], "Gute Laune beim Sport ist gesund."),
		],
	},
	jobs: ["Warum husten Raucher oft und sind schnell außer Atem?", "„Eine einzige schadet doch nicht.“ Wäge ab und formuliere deine Antwort!"],
	starts: ["Die Flimmerhärchen …", "Kohlenmonoxid …", "Nein danke, denn …"],
	topic: "Rauch in der Luftröhre",
	note: "Ich fange gar nicht erst an!",
};

export const ENERGY = [need, respiration, nutrients, balanced, digestion, surface, breathing, circulation, beat, strongHeart, smoking];
