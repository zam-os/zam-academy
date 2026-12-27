// Lernbereich 4: pure substances and mixtures, states of matter, profiles,
// taking mixtures apart, rubbish.
import { particles } from "../scenes/bonus";
import { fourLenses, FOUR, mixtures, MIXES, plant, RUBBISH, separate, sieve, states, STATIONS, STUFF, syringe, tester, TESTS, WARM } from "../scenes/matter";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, choice, mark, mixer, place, spot, tap, tune } from "./make";

const PROBE: Control[] = [{ id: "p", label: "Unter der Lupe", stops: MIXES }];
const LOOKS_LIKE = [
	"Klar. Alle Teilchen sind *gleich*.",
	"Auch klar, aber hier sind *zwei Sorten* Teilchen!",
	"Trüb. Feste *Klümpchen* schweben im Wasser.",
	"Trüb. Viele kleine *Tröpfchen* im Wasser.",
	"Körner *nebeneinander*, beide fest.",
];
const mixed: StudioLesson = {
	id: "nt5-reinstoffe-stoffgemische",
	picture: mixtures,
	explore: { kind: "tune", controls: PROBE, start: [2], read: ([p]) => LOOKS_LIKE[p], goal: ([p]) => p === 1 },
	finalLook: "p1 name",
	hook: "Welche Probe sieht *ganz klar* aus und ist trotzdem *gemischt*? Schau durch die Teilchenlupe!",
	found: "Salzwasser! Die Lupe zeigt *zwei Sorten* Teilchen.",
	pieces: [
		{
			title: "Reinstoff",
			text: "Alles besteht aus *Stoffen*. Gibt es im Stoff nur *eine Sorte Teilchen*, ist er ein *Reinstoff*: reines Eisen, reiner Zucker, destilliertes Wasser.",
			look: "p0 name",
		},
		{
			title: "Stoffgemisch",
			text: "*Mindestens zwei Sorten* Teilchen sind ein *Stoffgemisch*. Es entsteht kein neuer Stoff. In der klaren *Lösung* sind die Salzteilchen *gleichmäßig* zwischen den Wasserteilchen verteilt.",
			look: "p1 name",
		},
		{
			title: "Trübe Gemische",
			text: "*Suspension*: Feste Teilchen schweben in Flüssigkeit, etwa Kreide in Wasser. *Emulsion*: Tröpfchen in einer anderen Flüssigkeit, etwa Öl in Wasser.",
			look: "p2 name",
		},
		{
			title: "Fest und fest",
			text: "Sind *zwei feste Stoffe* gemischt, heißt das *Gemenge*: zum Beispiel Sand und Eisenspäne.",
			look: "p4 name",
		},
	],
	rounds: [
		spot(
			"Vier Lupen",
			"Welche Lupe zeigt das Gesuchte? Tippe sie an.",
			"0",
			[["a", ...FOUR[0], "Lupe A", 88], ["b", ...FOUR[1], "Lupe B", 88], ["c", ...FOUR[2], "Lupe C", 88], ["d", ...FOUR[3], "Lupe D", 88]],
			[
				["Hier ist nur eine einzige Sorte.", "a", "Such die Lupe, in der alle Kugeln gleich sind."],
				["Hier ist etwas gelöst.", "b", "Gelöst heißt: einzeln und gleichmäßig verteilt."],
				["Hier schweben feste Klümpchen.", "c", "Such die weißen Klümpchen."],
				["Hier sind Öltröpfchen im Wasser.", "d", "Öl ist gelb gezeichnet."],
			],
			"Du liest Teilchenbilder wie ein Profi.",
			fourLenses,
		),
		place(
			"boxes",
			"Welches Gemisch ist das?",
			"Sortiere die Dinge aus dem Alltag.",
			[["g", "Gemenge", "matter"], ["s", "Suspension", "tool"], ["l", "Lösung", "cold"], ["e", "Emulsion", "light"]],
			[
				["Müsli", "g", "Flocken und Nüsse sind beide fest."],
				["Salz mit Pfeffer", "g", "Beides sind feste Körner."],
				["Wasserfarbe mit Farbkörnchen", "s", "Feste Körnchen schweben im Wasser."],
				["Kakaopulver, in Wasser gerührt", "s", "Das Pulver löst sich nicht ganz, es schwebt."],
				["Zucker, in Tee gelöst", "l", "Der Tee bleibt klar."],
				["Fetttröpfchen in Milch", "e", "Tröpfchen in einer Flüssigkeit."],
			],
			"Vier Fachwörter, sicher sortiert.",
		),
		mixer(
			"Weg ist der Zucker?",
			"Timo rührt Zucker in Wasser und ruft: „Er ist verschwunden!“ Hilf ihm.",
			["p0", "p0 name", "p1", "p1 name"],
			[
				["Der Zucker ist", [["noch da", "", true], ["verschwunden", "Das Wasser schmeckt süß. Also ist er noch da."]], "."],
				["Seine Teilchen sind", [["zwischen den Wasserteilchen verteilt", "", true], ["zu Wasser geworden", "Teilchen verwandeln sich beim Lösen nicht."]], "."],
				["Zuckerwasser ist also", [["ein Stoffgemisch", "", true], ["ein Reinstoff", "Zähl die Sorten: Wasser und Zucker."]], "."],
			],
			"Unsichtbar heißt nicht verschwunden.",
		),
	],
	tip: "Zähl die Sorten in der Lupe: eine oder mehr?",
	slips: ["Er ist noch da, nur fein verteilt.", "Salzwasser hat zwei Sorten Teilchen."],
	practice: [
		choice("rein", "Wie viele Sorten Teilchen hat ein Reinstoff?", "genau eine", [["mindestens zwei", "Das wäre ein Stoffgemisch."], ["gar keine", "Jeder Stoff besteht aus Teilchen."]], "Eine Sorte: Reinstoff. Mehrere Sorten: Stoffgemisch.", "Schau dir das destillierte Wasser an."),
		tap("rein-tap", "Welche Stoffe sind Reinstoffe?", ["reiner Zucker", "Müsli", "destilliertes Wasser", "reines Eisen"], [0, 2, 3], "Müsli ist ein Gemenge aus vielen Zutaten.", "In einem davon sind Flocken und Nüsse."),
	],
	bonus: [
		choice(
			"stehen",
			"Schlammwasser steht eine Stunde. Unten liegt nun Schlamm, oben ist es klarer. Was war es?",
			"eine Suspension",
			[["eine Lösung", "Bei einer Lösung bleiben die Teilchen gleichmäßig verteilt. Was sammelt sich hier unten?"], ["eine Emulsion", "Bei einer Emulsion schweben Flüssigkeitströpfchen in einer anderen Flüssigkeit. Woraus besteht der Bodensatz?"]],
			"Es war eine Suspension. Feste Schlammteilchen schwebten im Wasser und setzten sich mit der Zeit am Boden ab.",
		),
		bonusType(
			"tropfen",
			"Zwei Flüssigkeiten werden geschüttelt. Das Modell zeigt danach kleine Öltröpfchen im Wasser. Wie heißt diese Art von Gemisch?",
			["Emulsion", "eine Emulsion"],
			"Das Gemisch ist eine Emulsion. Kleine Tröpfchen einer Flüssigkeit, hier Öl, sind in einer anderen Flüssigkeit, dem Wasser, verteilt.",
			"Vergleiche, ob der verteilte Stoff aus festen Körnchen oder aus flüssigen Tropfen besteht.",
		),
	],
	jobs: ["Reiner Zucker und Salzwasser: Erkläre den Unterschied.", "Welche zwei Gemische stecken in der Brause?"],
	starts: ["Im reinen Zucker gibt es …", "Im Salzwasser …", "Die Lupe zeigt …"],
	topic: "Reinstoffe und Gemische",
	note: "Eine Sorte Teilchen: Reinstoff. Mehrere: Gemisch.",
};

const HEAT: Control[] = [{ id: "t", label: "Temperatur", stops: WARM.map((t) => `${t} °C`.replace("-", "−")), slider: true }];
const readHeat = ([t]: number[]): string =>
	[
		"Eis: Die Teilchen sitzen *geordnet*.",
		"Wasser: Die Teilchen *gleiten* eng aneinander vorbei.",
		"Wärmer! Die Teilchen gleiten *schneller*.",
		"Fast 100 °C: sehr schnell, aber noch *flüssig*.",
		"Wasserdampf! Die Teilchen *fliegen* weit auseinander.",
	][t];
const PUSH: Control[] = [
	{ id: "f", label: "In der Spritze", stops: ["Luft", "Wasser"] },
	{ id: "d", label: "Kolben", stops: ["nur halten", "fest drücken"] },
];
const threeStates: StudioLesson = {
	id: "nt5-aggregatzustaende",
	picture: states,
	explore: { kind: "tune", controls: HEAT, start: [0], read: readHeat, goal: ([t]) => t === 4 },
	finalLook: "t4",
	hook: "Heiz dem Eis ein, bis der *Kolben hochfliegt*!",
	found: "Fest, flüssig, gasförmig: *Dieselben Teilchen* bewegen sich nur anders.",
	pieces: [
		{
			title: "Fest",
			text: "Die Teilchen sitzen *eng und geordnet* auf festen Plätzen und zittern nur. Darum behält Eis, Eisen oder ein Stein seine *Form* und sein *Volumen*.",
			look: "t0",
		},
		{
			title: "Flüssig",
			text: "Die Teilchen liegen *eng*, gleiten aber *aneinander vorbei*. Das *Volumen* bleibt gleich, die *Form* passt sich dem Gefäß an.",
			look: "t2",
		},
		{
			title: "Gasförmig",
			text: "Die Teilchen *fliegen frei* und mit *großem Abstand*. Ein Gas füllt den ganzen Raum. In echt braucht Dampf noch *viel* mehr Platz als hier.",
			look: "t4",
		},
		{
			title: "Bei Zimmertemperatur",
			text: "Bei 20 °C ist Eisen fest, Wasser flüssig und Luft gasförmig. Diese drei Formen heißen *Aggregatzustände*.",
			look: "t1",
		},
	],
	rounds: [
		tune(
			"Drück die Spritze!",
			"Vorn hält ein Finger zu. Stell ein, was gesucht ist.",
			PUSH,
			[1, 0],
			([f, d]) => (d ? (f ? "Wasser: Der Kolben geht *nicht* hinein. Die Teilchen berühren sich fast." : "Luft: Der Kolben gleitet hinein. Die *Abstände* werden kleiner.") : f ? "Wasserteilchen, dicht an dicht." : "Nur wenige Luftteilchen und dazwischen viel *leerer Abstand*."),
			[
				["Zwischen den Teilchen ist viel leerer Abstand.", ([f, d]) => f === 0 && d === 0, "Welcher Stoff ist ein Gas?"],
				["Drück die Teilchen enger zusammen!", ([f, d]) => f === 0 && d === 1, "Nur wo leerer Abstand ist, geht das."],
				["Du drückst fest, aber nichts bewegt sich.", ([f, d]) => f === 1 && d === 1, "Welche Teilchen liegen schon dicht an dicht?"],
			],
			"Gase lassen sich zusammendrücken, Flüssigkeiten kaum.",
			{ picture: syringe },
		),
		place(
			"boxes",
			"Fest, flüssig oder gasförmig?",
			"Was beschreibt welchen Zustand?",
			[["s", "fest", "cold"], ["l", "flüssig", "tool"], ["g", "gasförmig", "heat"]],
			[
				["behält seine Form", "s", "Denk an einen Stein."],
				["Teilchen auf festen Plätzen", "s", "Schau dir das Eis in der Lupe an."],
				["läuft in jede Ecke des Glases", "l", "Denk an Saft im Glas."],
				["Teilchen eng, aber beweglich", "l", "Sie gleiten aneinander vorbei."],
				["füllt den ganzen Raum", "g", "Denk an Kuchenduft in der Wohnung."],
				["Teilchen mit großem Abstand", "g", "Nur hier ist viel leerer Platz."],
			],
			"Drei Zustände, drei Teilchenbilder.",
		),
		mixer(
			"Der Film im Topf",
			"Tarek filmt einen Topf mit Eiswürfeln auf dem Herd. Sprich den Text dazu!",
			["t0", "t1", "t3", "t4"],
			[
				["Zuerst sitzen die Wasserteilchen", [["geordnet auf festen Plätzen", "", true], ["weit verstreut", "Das wäre ein Gas."]], "."],
				["Beim Schmelzen", [["verlassen sie ihre Plätze", "", true], ["werden sie größer", "Teilchen ändern ihre Größe nicht."]], "."],
				["Beim Verdampfen", [["fliegen sie auseinander", "", true], ["verschwinden sie", "Sie sind als Dampf in der Luft."]], "."],
			],
			"Derselbe Stoff, dieselben Teilchen.",
		),
	],
	tip: "Schau in die Lupe: Wie eng? Wie beweglich?",
	slips: ["Teilchen bleiben gleich, nur ihre Bewegung ändert sich.", "Beide haben ein festes Volumen."],
	practice: [
		choice("form", "Welcher Zustand hat eine eigene Form?", "fest", [["flüssig", "Eine Flüssigkeit passt sich dem Gefäß an."], ["gasförmig", "Ein Gas breitet sich überall aus."]], "Im Feststoff sitzen die Teilchen auf festen Plätzen.", "Denk an einen Stein."),
		tap("gas", "Was stimmt bei Gasen?", ["großer Abstand", "freie Bewegung", "feste Plätze", "füllen den Raum"], [0, 1, 3], "Feste Plätze gibt es nur im Feststoff.", "Eines passt zum Eis."),
	],
	bonus: [
		{ ...bonusType(
			"teilchenbild",
			"In den drei gleich großen Modellkästen bewegen sich Teilchen verschieden. Welcher Kasten passt zu flüssigem Wasser? Die Pfeile zeigen mögliche Bewegungen.",
			["B", "Kasten B", "Bild B", "Modell B"],
			"In B liegen die Teilchen dicht beieinander und können aneinander vorbeigleiten. In A bleiben sie an festen Plätzen, in C haben sie große Abstände.",
			"Prüfe beides. Wie weit sind die Teilchen voneinander entfernt und können sie den Platz wechseln?",
		), diagram: particles },
		choice(
			"umgiessen",
			"Der Inhalt eines vollen Glases wird ohne Verlust in eine breite Schale gegossen. Was ändert sich am Wasser, was bleibt gleich?",
			"Die Form ändert sich, das Volumen bleibt gleich.",
			[["Die Form bleibt gleich, das Volumen nimmt ab.", "Vergleiche die Formen von Glas und Schale. Ist Wasser verloren gegangen?"], ["Das Volumen wächst, weil die Schale breiter ist.", "Eine größere Bodenfläche bedeutet nicht, dass Wasser dazugekommen ist."]],
			"Das Wasser nimmt die Form der Schale an, weil seine Teilchen aneinander vorbeigleiten. Ohne Verlust bleibt bei gleicher Temperatur das Volumen gleich.",
		),
	],
	jobs: ["Vergleiche Wasser und Luft im Teilchenmodell.", "Was tun die Teilchen, wenn Butter schmilzt?"],
	starts: ["Die Teilchen im Wasser …", "In der Luft …", "Beim Schmelzen …"],
	topic: "Eis, Wasser und Dampf in der Lupe",
	note: "Fest: geordnet. Flüssig: eng, beweglich. Gas: weit und frei.",
};

const LAB: Control[] = [
	{ id: "s", label: "Stoff", stops: STUFF },
	{ id: "t", label: "Test", stops: TESTS },
];
const RESULTS = [
	["Zucker *löst sich* im Wasser.", "Den Zucker lässt der Magnet *kalt*.", "Zucker *schmilzt* und wird braun: Karamell!", "Mit Zucker bleibt die Lampe *aus*."],
	["Papier löst sich *nicht*, es weicht nur auf.", "Papier haftet *nicht* am Magneten.", "Papier *brennt* sehr leicht!", "Mit Papier bleibt die Lampe *aus*."],
	["Eisen löst sich *nicht*.", "Eisen *haftet* am Magneten!", "Der Eisennagel wird heiß, aber er *brennt nicht*.", "Eisen *leitet* Strom: Die Lampe leuchtet!"],
];
const readTest = ([s, t]: number[]): string => RESULTS[s][t];
const profile: StudioLesson = {
	id: "nt5-stoffeigenschaften-steckbrief",
	picture: tester,
	explore: { kind: "tune", controls: LAB, start: [0, 0], read: readTest, goal: ([s, t]) => s === 2 && t === 3 },
	finalLook: "s2 t3",
	hook: "Drei Stoffe, vier Tests. *Wer bringt die Lampe zum Leuchten?*",
	found: "Jeder Stoff verrät sich durch seine *Eigenschaften*.",
	pieces: [
		{
			title: "Fünf Prüfpunkte",
			text: "*Aussehen* (Farbe, Glanz, Kristalle oder Fasern), *Wasserlöslichkeit*, *Magnetisierbarkeit*, *Brennbarkeit*, *elektrische Leitfähigkeit*: Das kommt in den *Stoffsteckbrief*.",
			look: "s0 t0",
		},
		{
			title: "Zucker und Papier",
			text: "*Zucker*: weiße Kristalle, löslich, schmilzt und karamellisiert. *Papier*: helle Fasern, unlöslich, brennt sehr leicht. Beide sind nicht magnetisch und leiten nicht.",
			look: "s1 t2",
		},
		{
			title: "Eisen",
			text: "*Eisen*: glänzt grau, unlöslich, *magnetisch*, leitet Strom gut. Auch Aluminium ist grau und leitet, aber *kein Magnet* zieht es an. So trennst du beide sofort.",
			look: "s2 t1",
		},
		{
			title: "Sicher testen",
			text: "Eine Eigenschaft allein reicht selten. *Erst mehrere* zusammen verraten den Stoff. *Nie probieren!* Erhitzen und Strom nur mit deiner Lehrkraft und einer Batterie.",
			look: "s0 t2",
		},
	],
	rounds: [
		tune(
			"Der richtige Test",
			"Wähle Stoff und Test, bis es passt.",
			LAB,
			[1, 0],
			readTest,
			[
				["Etwas verschwindet im Glas und ist doch noch da.", ([s, t]) => s === 0 && t === 0, "Welcher Stoff löst sich in Wasser?"],
				["Etwas hängt in der Luft, ohne Faden.", ([s, t]) => s === 2 && t === 1, "Was hält ein Magnet fest?"],
				["Etwas Weißes wird braun und riecht nach Karamell.", ([s, t]) => s === 0 && t === 2, "Du kennst das von gebrannten Mandeln."],
			],
			"Der richtige Test bringt die Antwort.",
		),
		mark(
			"notes",
			"Was gehört in den Steckbrief?",
			"Tippe alles an, was einen Stoff verrät.",
			[
				["Farbe und Glanz", "Das Aussehen gehört dazu.", true],
				["löst sich in Wasser oder nicht", "Richtig, das ist die Wasserlöslichkeit.", true],
				["wie viel die Probe wiegt", "Ein Löffel oder ein Sack: Es ist beides Zucker."],
				["haftet am Magneten oder nicht", "Richtig, das ist die Magnetisierbarkeit.", true],
				["was er kostet", "Der Preis ändert sich, der Stoff nicht."],
				["leitet Strom oder nicht", "Richtig, das ist die Leitfähigkeit.", true],
			],
			"Nur Eigenschaften zählen, nicht Menge oder Preis.",
		),
		place(
			"boxes",
			"Wer bin ich?",
			"Welcher Stoff spricht?",
			[["z", "Zucker", "plain"], ["p", "Papier", "matter"], ["e", "Eisen", "tool"]],
			[
				["„Im Tee sieht mich keiner.“", "z", "Wer löst sich in Wasser?"],
				["„Ich bestehe aus kleinen Kristallen.“", "z", "Schau dir die Körnchen mit der Lupe an."],
				["„Auf mir kannst du schreiben.“", "p", "Du hast es im Heft."],
				["„Von Flammen halte ich Abstand, ich brenne schnell.“", "p", "Wer brennt sehr leicht?"],
				["„Mich zieht der Magnet an.“", "e", "Wer haftet am Magneten?"],
				["„Durch mich fließt Strom.“", "e", "Bei wem leuchtet die Lampe?"],
			],
			"Alle drei erkannt!",
		),
	],
	tip: "Wähle zuerst einen Stoff und probier alle vier Tests.",
	slips: ["Viele Stoffe sind weiß. Ein Merkmal reicht nicht.", "Beide leiten den Strom."],
	practice: [
		choice("leitet", "Welcher der drei Stoffe leitet Strom?", "Eisen", [["Papier", "Mit Papier bleibt die Lampe aus."], ["Zucker", "Mit trockenem Zucker bleibt die Lampe aus."]], "Metalle leiten Strom gut.", "Schau nach, wann die Lampe leuchtet."),
		tap("fuenf", "Welche Punkte gehören in den Steckbrief?", ["Aussehen", "Brennbarkeit", "Preis", "Wasserlöslichkeit"], [0, 1, 3], "Der Preis ist keine Stoffeigenschaft.", "Eines davon steht im Laden auf dem Schild."),
	],
	bonus: [
		bonusType(
			"fasern",
			"Eine Probe im Modell ist hell, nicht magnetisch und in Wasser unlöslich. Unter der Lupe siehst du Fasern. Welcher Stoff aus der Lektion passt?",
			["Papier", "das Papier"],
			"Papier besteht aus hellen Fasern und löst sich nicht in Wasser. Zucker bildet Kristalle und ist löslich. Eisen wäre magnetisch.",
			"Vergleiche zuerst die Wasserlöslichkeit und dann das Aussehen unter der Lupe.",
		),
		bonusTap(
			"abgleich",
			"Am Probenkasten steht „Eisen“. Zwei Einträge im Steckbrief widersprechen diesem Schild. Welche sind es?",
			["Glänzt metallisch grau", "Leitet elektrischen Strom gut", "Löst sich gut in Wasser", "Bleibt am Magneten nicht hängen"],
			[2, 3],
			"Eisen ist in Wasser unlöslich und wird vom Magneten angezogen. Gute Löslichkeit und fehlende Anziehung widersprechen dem Schild. Glanz und Leitfähigkeit passen zu Eisen.",
			"Prüfe für jedes Merkmal, welches Ergebnis du bei Eisen erwarten würdest.",
		),
	],
	jobs: ["Schreibe einen Steckbrief mit vier Eigenschaften.", "Drei weiße Pulver: Wie findest du sie heraus?"],
	starts: ["Mein Stoff heißt …", "Er sieht … aus", "Im Wasser …"],
	topic: "Stoffe auf dem Prüfstand",
	note: "Mehrere Eigenschaften verraten den Stoff.",
};

const apart: StudioLesson = {
	id: "nt5-trennverfahren",
	picture: separate,
	explore: {
		kind: "beats",
		calls: ["Magnet darüberhalten", "Wasser zugeben und rühren", "Durch das Filterpapier gießen", "Die klare Lösung erhitzen"],
		captions: [
			"Sand, Salz und Eisenspäne: alles durcheinander!",
			"Der *Magnet* holt nur das Eisen.",
			"Das Salz *löst sich* im Wasser. Der Sand nicht.",
			"Der *Sand* bleibt im Papier. Wasser und Salz laufen durch.",
			"Das Wasser *verdampft*. Weißes *Salz* bleibt zurück!",
		],
	},
	finalLook: "4",
	hook: "Alles durcheinander! Hol *Eisen, Sand und Salz* einzeln wieder heraus.",
	found: "Jedes Verfahren nutzt *einen Unterschied* zwischen den Stoffen.",
	pieces: [
		{
			title: "Sieben",
			text: "Sind die Körner *verschieden groß*, hilft ein *Sieb*: Kies bleibt oben, feiner Sand fällt durch.",
			picture: sieve,
			look: "0",
		},
		{
			title: "Filtrieren",
			text: "*Filterpapier* hat winzige Löcher. Ungelöste Körner bleiben als *Rückstand* liegen, die klare Flüssigkeit läuft als *Filtrat* durch, wie in der Kaffeemaschine.",
			look: "3 teile",
		},
		{
			title: "Gelöstes geht mit durch",
			text: "Gelöste *Salzteilchen* sind viel kleiner als die Löcher. Das Filtrat ist darum *Wasser mit Salz*, auch wenn es ganz klar aussieht.",
			look: "3 teile",
		},
		{
			title: "Verdampfen",
			text: "Beim *Verdampfen* (Eindampfen) geht das Wasser als Wasserdampf in die Luft. Das feste *Salz bleibt* in der Schale.",
			look: "4",
		},
	],
	rounds: [
		place(
			"steps",
			"Trenn-Plan",
			"Sand, Eisenspäne und Salz: Was kommt wann?",
			[["s1", "1.", "tool"], ["s2", "2.", "cold"], ["s3", "3.", "matter"], ["s4", "4.", "heat"]],
			[
				["Eisen mit dem Magneten holen", "s1", "Trocken geht das am besten, also ganz zuerst."],
				["Wasser zugeben, Salz lösen", "s2", "Der Filter hilft erst, wenn das Salz gelöst ist."],
				["Sand abfiltrieren", "s3", "Erst lösen, dann filtern."],
				["Wasser verdampfen, Salz gewinnen", "s4", "Das kommt zuletzt, wenn die Lösung klar ist."],
			],
			"Magnet, Filter, Verdampfen: sauber getrennt.",
		),
		place(
			"boxes",
			"Welches Verfahren passt?",
			"Sortiere die Fälle aus dem Alltag.",
			[["s", "Sieben", "matter"], ["m", "Magnettrennen", "tool"], ["f", "Filtrieren", "cold"], ["v", "Verdampfen", "heat"]],
			[
				["Steinchen aus dem Spielsand holen", "s", "Die Körner sind verschieden groß."],
				["Klumpen aus dem Mehl holen", "s", "Die Klumpen sind größer als das Mehl."],
				["Nägel aus Sägespänen holen", "m", "Nägel sind aus Eisen."],
				["Kaffeesatz vom Kaffee trennen", "f", "Nasses Pulver soll zurückbleiben."],
				["Salz aus Salzwasser holen", "v", "Das Wasser muss weg, das Salz bleibt."],
			],
			"Der Unterschied verrät das Verfahren.",
		),
		mixer(
			"Klar heißt nicht rein",
			"Jana hält das klare Filtrat hoch: „Jetzt ist nur noch Wasser drin!“ Stimmt das?",
			["2", "3", "3 teile", "4"],
			[
				["Im Filterpapier liegt", [["der Sand", "", true], ["das Salz", "Das Salz ist gelöst und läuft durch."]], "."],
				["Im Filtrat sind", [["Wasser und gelöstes Salz", "", true], ["nur Wasserteilchen", "Wohin wäre das Salz dann gegangen?"]], "."],
				["Beweisen kann Jana das durch", [["Verdampfen", "", true], ["Sieben", "Ein Sieb ist viel zu grob."]], "."],
			],
			"Klar aussehen und rein sein ist zweierlei.",
		),
	],
	tip: "Frag dich: Worin unterscheiden sich die Stoffe?",
	slips: ["Gelöste Teilchen gehen durch das Papier.", "Beides trennt nach der Größe."],
	practice: [
		choice("rueckstand", "Wie heißt das, was im Filterpapier liegen bleibt?", "Rückstand", [["Filtrat", "Das Filtrat läuft durch."], ["Lösung", "Die Lösung ist flüssig und klar."]], "Rückstand bleibt zurück, Filtrat läuft durch.", "Das Wort sagt es: Es bleibt zurück."),
		tap("groesse", "Welche Verfahren trennen nach der Größe?", ["Sieben", "Magnettrennen", "Filtrieren"], [0, 2], "Der Magnet achtet auf den Stoff, nicht auf die Größe.", "Eines davon braucht einen Magneten."),
	],
	bonus: [
		bonusType(
			"salzgarten",
			"In flachen Becken am Meer bleibt nach sonnigen Tagen festes Salz zurück. Welches Trennverfahren aus dem Labor nutzt dasselbe Prinzip?",
			["Eindampfen", "Verdampfen", "Verdunsten", "das Eindampfen", "das Verdampfen", "das Verdunsten"],
			"Das Prinzip ist wie beim Eindampfen. Das Wasser geht als Wasserdampf in die Luft und das gelöste Salz bleibt im Becken zurück.",
			"Beobachte in Gedanken, welcher Teil des Gemischs in die Luft gelangt.",
		),
		bonusTap(
			"siebauswahl",
			"Ein Sieb hat 3 mm breite quadratische Löcher. Die Mischung enthält harte Kugeln verschiedener Größe. Welche beiden Durchmesser passen durch die Löcher?",
			["1 mm", "4 mm", "2 mm", "5 mm"],
			[0, 2],
			"Kugeln mit 1 mm und 2 mm Durchmesser sind schmaler als die 3 mm breiten Löcher und passen hindurch. Die größeren Kugeln bleiben im Sieb.",
			"Vergleiche jeden Durchmesser einzeln mit der Breite eines Lochs.",
		),
	],
	jobs: ["Trenne Kreide und Wasser: Welches Verfahren, wie genau?", "Vergleiche Salzgarten und Abdampfschale."],
	starts: ["Ich wähle das …", "Zuerst …", "Zurück bleibt …"],
	topic: "das große Trennen",
	note: "Magnet, Filter, Verdampfen: Jeder nutzt einen Unterschied.",
};

const BELT: Control[] = [
	{ id: "d", label: "Auf dem Band", stops: RUBBISH },
	{ id: "s", label: "Maschine", stops: STATIONS },
];
const PART = ["Der Karton", "Die Dose", "Die Folie", "Der Krümelhaufen"];
const HOW = ["Der *Greifer* nimmt den Karton vom Band.", "Der *Magnet* zieht die Dose nach oben.", "Der *Wind* bläst die leichte Folie weg.", "Krümel und Sand *fallen durch* das Sieb."];
const readBelt = ([d, s]: number[]): string => (d === s ? HOW[d] : `${PART[d]} bleibt auf dem Band liegen.`);
const rubbish: StudioLesson = {
	id: "nt5-muell-und-recycling",
	picture: plant,
	explore: { kind: "tune", controls: BELT, start: [1, 3], read: readBelt, goal: ([d, s]) => d === 1 && s === 1 },
	finalLook: "d1 s1",
	hook: "Hol die *Konservendose* vom Band! Welche Maschine schafft das?",
	found: "Der *Magnet* zieht Eisen und Stahl aus dem Müll.",
	pieces: [
		{
			title: "Müll ist ein Stoffgemisch",
			text: "Im Abfall liegen Kunststoff, Papier, Glas, Eisen, Aluminium und Bioabfall durcheinander. *Sortenrein* getrennt werden daraus neue Dinge: *Recycling*.",
			look: "d3 s3",
		},
		{
			title: "Auslesen und Sieben",
			text: "Beim *Auslesen* holen Menschen, Kameras und Greifer große Teile heraus. Beim *Sieben* fallen kleine Krümel durch ein Gitter.",
			look: "d0 s0",
		},
		{
			title: "Magnettrennen",
			text: "Ein *starker Magnet* über dem Förderband zieht Dosen aus *Weißblech* und andere Eisenteile nach oben. Aluminium bleibt liegen.",
			look: "d1 s1",
		},
		{
			title: "Windsichten",
			text: "Beim *Windsichten* bläst ein Luftstrom *leichte* Folien fort. Schweres Glas und Metall fällt nach unten. Gut vorsortiert klappt alles besser!",
			look: "d2 s2",
		},
	],
	rounds: [
		tune(
			"Schicht in der Sortieranlage",
			"Bring jedes Teil zur richtigen Maschine.",
			BELT,
			[0, 1],
			readBelt,
			[
				["Der große Karton muss vom Band.", ([d, s]) => d === 0 && s === 0, "Große Teile greift man heraus."],
				["Die leichte Folie muss weg.", ([d, s]) => d === 2 && s === 2, "Was kann leichte Sachen wegtragen?"],
				["Krümel und Sand stören.", ([d, s]) => d === 3 && s === 3, "Sehr Kleines fällt durch Löcher."],
			],
			"Schichtende: Das Band ist sauber sortiert.",
		),
		place(
			"boxes",
			"Warum klappt das?",
			"Welche Eigenschaft nutzt die Maschine?",
			[["a", "Auslesen", "body"], ["m", "Magnettrennen", "tool"], ["w", "Windsichten", "cold"], ["s", "Sieben", "matter"]],
			[
				["Eine Kamera erkennt das Material.", "a", "Hier wird gesehen und gegriffen."],
				["Eisen ist magnetisch.", "m", "Das passt nur zu einem Magneten."],
				["Folie ist sehr leicht.", "w", "Was nutzt das Leichte?"],
				["Sand ist kleiner als das Loch.", "s", "Es geht um die Größe."],
				["Störende Bretter sind groß und gut zu sehen.", "a", "Große Teile nimmt man heraus."],
			],
			"Es sind dieselben Unterschiede wie im Fachraum.",
		),
		place(
			"boxes",
			"Zu Hause vorsortieren",
			"Wohin damit? (Bei dir im Ort kann es etwas anders heißen.)",
			[["p", "Altpapier", "matter"], ["v", "Verpackungen", "light"], ["g", "Altglas", "cold"], ["b", "Biotonne", "safe"]],
			[
				["alte Zeitung", "p", "Woraus besteht eine Zeitung?"],
				["leerer Joghurtbecher", "v", "Es ist eine Verpackung aus Kunststoff."],
				["leere Konservendose", "v", "Es ist eine Verpackung aus Metall."],
				["leeres Marmeladenglas", "g", "Woraus besteht das Glas?"],
				["Bananenschale", "b", "Sie verrottet."],
			],
			"Gut vorsortiert hilfst du jeder Maschine.",
		),
	],
	tip: "Schwer oder leicht? Groß oder klein? Aus Eisen oder nicht?",
	slips: ["Es stecken noch viele Wertstoffe darin.", "Aluminium ist nicht magnetisch."],
	practice: [
		choice("wind", "Was holt das Windsichten heraus?", "leichte Folien", [["schwere Glasstücke", "Sie sind zu schwer und fallen nach unten."], ["Eisenteile", "Dafür ist der Magnet da."]], "Ein Luftstrom trägt leichte Teile fort.", "Was fliegt im Wind davon?"),
		tap("drei", "Welche Verfahren nutzt eine Sortieranlage?", ["Magnettrennen", "Sieben", "Verdampfen", "Windsichten"], [0, 1, 3], "Verdampfen hilft nur bei Lösungen.", "Eines davon gehört zum Salzwasser."),
	],
	bonus: [
		choice(
			"becher",
			"Jana reißt den Aludeckel vom Joghurtbecher ab, bevor sie beides wegwirft. Wozu?",
			"So kann die Anlage beide Stoffe trennen.",
			[["Damit der Magnet den Aludeckel herauszieht.", "Wie reagiert Aluminium auf den Magneten in der Sortieranlage?"], ["Damit beide Teile zusammen zu neuem Kunststoff werden.", "Sind Deckel und Becher aus demselben Material?"]],
			"So kann die Anlage beide Stoffe trennen. Der Deckel aus Aluminium und der Becher aus Kunststoff lassen sich getrennt sortenrein sammeln und wiederverwerten.",
		),
		bonusTap(
			"vorauswahl",
			"Die Anlage soll große Kartons und kleine Krümel vor dem Windsichten aussortieren. Welche beiden Schritte passen dazu?",
			["Kartons mit dem Magnetband anheben", "Große Kartons mit Greifern auslesen", "Kleine Krümel durch ein Sieb fallen lassen", "Krümel mit einem groben Sieb über den Kartons auffangen"],
			[1, 2],
			"Greifer lesen große Kartons aus. Durch die Löcher eines passenden Siebs fallen kleine Krümel. Die beiden Schritte nutzen die unterschiedliche Größe der Abfallstücke.",
			"Welche Teile kann ein Greifer gut fassen und welche können durch ein Gitter fallen?",
		),
	],
	jobs: ["Zeige an zwei Beispielen, wie Müll getrennt wird.", "Warum schaden Batterien und Essensreste?"],
	starts: ["Müll ist ein Stoffgemisch, weil …", "Der Magnet …", "Der Luftstrom …"],
	topic: "die Sortieranlage",
	note: "Müll ist ein Gemisch voller Wertstoffe.",
};

export const MATTER: StudioLesson[] = [mixed, threeStates, profile, apart, rubbish];
