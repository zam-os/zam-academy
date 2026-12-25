// Lernbereich 3: how Germany's landscapes came about and how we live in them.
import { flood, frost, plates, rocks, stones } from "../scenes/forces";
import { landscapes, onGermany, parkMap, parks, REGIONS, relief } from "../scenes/home";
import { alps, avalanche, blocks, cliff, coast, COASTS, cuesta, cut, DROPS, ICE_SPOTS, iceForms, moonPull, nature, onBavaria, onCoast, powers, REGION_SPOTS, resort, serie, stretch, surge, tests, tide, USE, valley, ZONES, zones } from "../scenes/relief";
import type { Control, StudioLesson } from "../types";
import { c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const four: StudioLesson = {
	id: "geogym5-grosslandschaften",
	picture: relief,
	explore: {
		kind: "slide",
		from: "Küste",
		to: "Hochgebirge",
		label: "Malins Reise nach Süden",
		stops: [
			"*Norddeutsches Tiefland* bei Hamburg: weit und flach, meist unter 200 m.",
			"*Mittelgebirgsland*, hier der Harz: bewaldete Berge und Täler.",
			"*Alpenvorland* bei München: Hügel und Seen vor den Bergen.",
			"*Alpen*: Die Zugspitze ist 2962 m hoch, der höchste Berg Deutschlands.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Reise mit Malin von der *Küste* bis zur *Zugspitze*! Was verändert sich?",
	found: "Vier *Großlandschaften* folgen von Norden nach Süden. Im Großen steigt das Land dabei an.",
	pieces: [
		{
			title: "Vier Großlandschaften",
			text: "Von Norden nach Süden: *Norddeutsches Tiefland* mit den Küsten, *Mittelgebirgsland*, *Alpenvorland*, *Alpen*. Merke dir je ein Beispiel: *Hamburg, Harz, München, Zugspitze*.",
			look: "namen",
			picture: landscapes,
		},
		{
			title: "Hoch und höher",
			text: "Das *Tiefland* liegt meist unter *200 m*. Gipfel im *Mittelgebirgsland* wie Harz, Rhön oder Schwarzwald erreichen meist *500 bis knapp 1500 m*. Die *Alpen* sind ein *Hochgebirge*.",
			look: "1",
		},
		{
			title: "Wohin die Flüsse fließen",
			text: "Wasser fließt bergab. Darum fließen *Rhein, Weser und Elbe* nach Norden zur *Nordsee*. Die *Donau* fließt nach Osten bis ins *Schwarze Meer*.",
			look: "2",
		},
	],
	rounds: [
		spot(
			"Landschaften auf der Karte",
			"Tippe auf die gesuchte Großlandschaft.",
			"0",
			[["tief", ...onGermany(...REGIONS.tief), "grüne Fläche im Norden", 34], ["mittel", ...onGermany(...REGIONS.mittel), "braune Fläche in der Mitte", 34], ["vor", ...onGermany(...REGIONS.vor), "gelbe Fläche im Süden", 21], ["alpen", ...onGermany(...REGIONS.alpen), "schmaler grauer Streifen am Südrand", 19]],
			[
				["Hier liegt der Harz.", "mittel", "Der Harz ist ein Mittelgebirge."],
				["Hier reicht das Land bis an Nord- und Ostsee.", "tief", "Beide Meere liegen im Norden."],
				["Hier steht die Zugspitze.", "alpen", "Sie steht am Südrand von Deutschland."],
				["Hier liegen München und viele Seen.", "vor", "Vor den Alpen liegt das Alpenvorland."],
			],
			"Von der Küste bis zu den Alpen: alles gefunden!",
			landscapes,
		),
		place(
			"steps",
			"Von Norden nach Süden",
			"Lege die Landschaften in die richtige Reihenfolge.",
			[["1", "1. ganz im Norden", "land"], ["2", "2.", "earth"], ["3", "3.", "sun"], ["4", "4. ganz im Süden", "plain"]],
			[
				["Norddeutsches Tiefland", "1", "Es reicht bis an die Küsten."],
				["Mittelgebirgsland", "2", "Es liegt in der Mitte Deutschlands."],
				["Alpenvorland", "3", "Es liegt vor den Alpen, also nördlich davon."],
				["Alpen", "4", "Das Hochgebirge liegt ganz im Süden."],
			],
			"Vier Landschaften, eine Reise!",
		),
		place(
			"rows",
			"Wer wohnt wo?",
			"Lies die Postkarten. Aus welcher Landschaft kommen sie?",
			[["t", "Tiefland", "land"], ["m", "Mittelgebirgsland", "earth"], ["v", "Alpenvorland", "sun"], ["a", "Alpen", "plain"]],
			[
				["„Vom Deich siehst du kilometerweit!“", "t", "Deiche stehen an der Küste und an Flüssen im Flachland."],
				["„Unser Tal liegt zwischen den Wäldern der Rhön.“", "m", "Welche Landschaft hat viele bewaldete Höhenzüge?"],
				["„Hinter den Hügeln glitzert der Chiemsee.“", "v", "Hügel und Seen vor den Bergen."],
				["„Im Mai lag auf dem Gipfel noch Schnee.“", "a", "Hier ist es am höchsten."],
			],
			"Alle Postkarten zugestellt!",
		),
	],
	tip: "Dort beginnt Malins Reise.",
	slips: ["Das Alpenvorland liegt weit im Süden.", "Dort liegen Harz, Rhön und Schwarzwald, mitten in Deutschland."],
	practice: {
		1: [
			choice("c1", "Zu welcher Großlandschaft gehört die *Rhön*?", "zum Mittelgebirgsland", [["zu den Alpen", "Die Alpen liegen ganz im Süden."], ["zum Tiefland", "Die Rhön ist ein Gebirge."]], "Harz, Rhön, Schwarzwald, Bayerischer Wald: alle gehören dazu.", "Der Harz gehört auch dazu."),
			type("w1", "Wie heißt der höchste Berg Deutschlands?", ["Zugspitze", "die Zugspitze"], "Die Zugspitze ist 2962 m hoch.", "Dort endete Malins Reise."),
		],
		2: [
			choice("c2", "Warum fließen Weser und Elbe nach Norden?", "Das Land liegt dort tiefer.", [["Der Nordwind zieht sie an.", "Wasser folgt dem Gefälle, nicht dem Wind."], ["Auf Karten ist Norden oben.", "Die Lage auf dem Papier spielt keine Rolle."]], "Wasser fließt immer bergab, hier zur Nordsee."),
			choice("c3", "Du fährst von Hamburg nach Garmisch-Partenkirchen. Durch wie viele Großlandschaften kommst du?", "durch alle vier", [["nur durch zwei", "Zähle: Tiefland, Mittelgebirgsland, …"], ["durch keine", "Jeder Ort liegt in einer davon."]], "Von ganz im Norden bis ganz im Süden."),
			tap("t1", "Welche Flüsse fließen zur *Nordsee*?", ["Rhein", "Donau", "Weser", "Elbe"], [0, 2, 3], "Die Donau fließt ins Schwarze Meer."),
		],
	},
	jobs: ["Beschreibe die Großlandschaften von Norden nach Süden mit je einem Merkmal.", "Warum fließen Rhein, Weser und Elbe nach Norden, die Donau aber nach Osten?"],
	starts: ["Im Norden liegt …", "Danach folgt …", "Ganz im Süden …"],
	topic: "Von der Küste bis zur Zugspitze",
	note: "Oben auf der Zugspitze, 2962 m hoch!",
};

const drops: StudioLesson = {
	id: "geogym5-bayern-naturraum",
	picture: nature,
	explore: {
		kind: "choose",
		options: DROPS.map(([name, lon, lat], i) => ({
			text: name,
			say: [
				"Vom *Main* in den *Rhein*, dann in die *Nordsee*.",
				"Über die *Regnitz* in den *Main*, den *Rhein* und die *Nordsee*.",
				"Mit der *Donau* nach Osten, bis ins *Schwarze Meer*.",
				"Mit dem *Inn* in die *Donau*, dann ins *Schwarze Meer*.",
			][i],
			at: [...onBavaria(lon, lat), 40] as [number, number, number],
		})),
	},
	finalLook: "scheide",
	hook: "Ein Regentropfen fällt auf Bayern. In welchem *Meer* kommt er an? Probiere *alle vier* Städte!",
	found: "Zwei Tropfen, zwei Meere! Dazwischen liegt die *Europäische Hauptwasserscheide*.",
	pieces: [
		{
			title: "Vier Naturräume",
			text: "Ganz im Süden die *Alpen*, davor bis zur Donau das *Alpenvorland*. Im Osten das *Ostbayerische Mittelgebirge*. Im Norden und Westen das *Schichtstufenland*.",
			look: "namen",
		},
		{
			title: "Beispiele zum Merken",
			text: "*Alpen*: Zugspitze, Watzmann. *Alpenvorland*: Chiemsee, Münchner Ebene. *Ostbayerisches Mittelgebirge*: Großer Arber (1456 m), Fichtelgebirge. *Schichtstufenland*: Fränkische Alb, Mainfränkische Platten.",
			look: "0",
		},
		{
			title: "Die Wasserscheide",
			text: "Die *Europäische Hauptwasserscheide* läuft quer durch Bayern, etwa entlang der *Fränkischen Alb*. Nördlich fließt das Wasser zum *Main*, südlich zur *Donau* mit Iller, Lech, Isar und Inn.",
			look: "scheide",
		},
	],
	rounds: [
		spot(
			"Naturräume auf der Karte",
			"Lies den Hinweis und tippe auf die passende Fläche.",
			"karte",
			[["alpen", ...REGION_SPOTS.alpen, "schmaler lila Streifen ganz im Süden", 22], ["vorland", ...REGION_SPOTS.vorland, "gelbe Fläche im Süden", 40], ["osten", ...REGION_SPOTS.osten, "grüne Fläche im Osten", 34], ["stufen", ...REGION_SPOTS.stufen, "orange Fläche im Norden und Westen", 46]],
			[
				["Hier liegt der Chiemsee.", "vorland", "Seen und Hügel liegen vor den Alpen."],
				["Hier steht der Große Arber, an der Grenze zu Tschechien.", "osten", "Tschechien liegt im Osten."],
				["Hier liegt die Fränkische Alb.", "stufen", "Franken liegt im Norden Bayerns."],
				["Hier steht der Watzmann.", "alpen", "Er ist ein Berg im Hochgebirge."],
			],
			"Bayern ist kein Rätsel mehr für dich!",
		),
		place(
			"boxes",
			"Nordsee oder Schwarzes Meer?",
			"Wohin fließt das Wasser?",
			[["n", "Nordsee", "water"], ["s", "Schwarzes Meer", "earth"]],
			[
				["Main bei Würzburg", "n", "Der Main mündet in den Rhein."],
				["Bach bei Bamberg", "n", "Er fließt über die Regnitz in den Main."],
				["Isar in München", "s", "Die Isar mündet in die Donau."],
				["Lech in Augsburg", "s", "Der Lech mündet in die Donau."],
				["Donau in Passau", "s", "Sie fließt weiter nach Osten."],
				["Rhein", "n", "Er fließt nach Norden."],
			],
			"Jeder Tropfen findet sein Meer!",
		),
		place(
			"boxes",
			"Zu welchem Naturraum gehört das?",
			"Sortiere die Beispiele.",
			[["a", "Alpen", "plain"], ["v", "Alpenvorland", "sun"], ["o", "Ostbayerisches Mittelgebirge", "land"], ["s", "Schichtstufenland", "earth"]],
			[
				["Zugspitze", "a", "Sie ist der höchste Berg Deutschlands."],
				["Münchner Ebene", "v", "München liegt vor den Bergen."],
				["Chiemsee", "v", "Er liegt vor den Bergen."],
				["Fichtelgebirge", "o", "Es liegt an der Grenze zu Tschechien."],
				["Fränkische Alb", "s", "Sie hat einen steilen Rand, wie eine Stufe."],
				["Mainfränkische Platten bei Würzburg", "s", "Sie liegen im Nordwesten."],
			],
			"Vier Naturräume, alle sortiert!",
		),
	],
	tip: "Verfolge noch einmal die Tropfen aus Würzburg und Regensburg.",
	slips: ["Der Main mündet in den Rhein, und der fließt in die Nordsee.", "Die Donau fließt nach Osten."],
	practice: {
		1: [
			choice("c1", "Welcher Naturraum liegt ganz im Süden Bayerns?", "die Alpen", [["das Schichtstufenland", "Es liegt im Norden und Westen."], ["das Ostbayerische Mittelgebirge", "Es liegt im Osten."]], "Zugspitze und Watzmann stehen dort.", "Dort stehen die höchsten Berge."),
			tap("t1", "Welche Flüsse gehören zur *Donau*?", ["Isar", "Main", "Inn", "Lech"], [0, 2, 3], "Der Main gehört zum Rhein.", "Sie kommen von Süden."),
		],
		2: [
			choice("c2", "Ein Tropfen fällt in Bamberg, einer in Rosenheim. Können sie sich im Fluss treffen?", "Nein, dazwischen liegt die Wasserscheide.", [["Ja, in der Donau.", "Der Tropfen aus Bamberg kommt nie zur Donau."], ["Ja, im Main.", "Der Tropfen aus Rosenheim fließt über den Inn zur Donau."]], "Der eine landet in der Nordsee, der andere im Schwarzen Meer."),
			choice("c3", "Du wanderst auf den Großen Arber. Wo bist du?", "im Ostbayerischen Mittelgebirge", [["in den Alpen", "Der Arber ist 1456 m hoch und liegt im Osten."], ["im Alpenvorland", "Dort gibt es Hügel, aber keine so hohen Berge."]], "Er steht im Bayerischen Wald an der Grenze zu Tschechien."),
			type("w1", "Wie heißt die Linie, die Regenwasser auf zwei Flusssysteme aufteilt?", ["Wasserscheide", "Hauptwasserscheide", "Europäische Hauptwasserscheide"], "Sie scheidet, also trennt, das Wasser."),
		],
	},
	jobs: ["Gliedere Bayern in seine Naturräume. Nenne zu jedem ein Beispiel.", "Ein Tropfen fällt in Bamberg, einer in Rosenheim. Verfolge beide bis ins Meer."],
	starts: ["Der Tropfen aus Bamberg …", "Der Tropfen aus Rosenheim …", "Sie treffen sich nie, weil …"],
	topic: "Vier Naturräume, zwei Meere",
	note: "Die Wasserscheide trennt Nordsee und Schwarzes Meer.",
};

const draw: StudioLesson = {
	id: "geogym5-profil",
	picture: cut,
	explore: {
		kind: "slide",
		from: "Karte",
		to: "fertiges Profil",
		label: "Schritt",
		stops: [
			"Zwei Berge von oben, mit *Höhenlinien*.",
			"Zieh eine *Linie* von A nach B.",
			"Leg einen *Papierstreifen* an. Markiere jede Höhenlinie.",
			"Zeichne ein *Achsenkreuz* mit Höhen.",
			"Übertrage jede Marke in ihre *Höhe*.",
			"*Verbinde* die Punkte: Du siehst die Berge von der Seite!",
		],
		goal: 5,
	},
	finalLook: "5",
	hook: "Schneide die Landschaft wie einen *Kuchen* durch! Wie sehen die Berge von der Seite aus?",
	found: "Aus flachen Linien sind zwei Berge geworden. So ein *Schnitt durch das Gelände* heißt *Profil*.",
	pieces: [
		{
			title: "In fünf Schritten zum Profil",
			text: "*Linie* ziehen, *Papierstreifen* markieren, *Achsenkreuz* zeichnen, Punkte *übertragen*, *verbinden* und beschriften.",
			look: "4",
		},
		{
			title: "Warum überhöht?",
			text: "Ein Profil von *Kiel* bis zur *Zugspitze* ist rund *850 km* lang, aber nur knapp *3 km* hoch: fast ein gerader Strich! Darum zeichnet man die Höhe *größer* als die Länge.",
			picture: stretch,
			look: "u1",
		},
		{
			title: "Die Kartenskizze",
			text: "Eine *Kartenskizze* zeigt nur das Wichtigste: Umriss, große Flüsse, Gebirge, Städte, *Nordpfeil* und *Legende*. Sie muss nicht schön sein. Aber die *Lage* muss stimmen.",
			look: "1",
			chips: [[c("water", "Gewässer", "blau"), c("earth", "Gebirge", "braun"), c("fire", "Städte", "rote Punkte")]],
		},
	],
	rounds: [
		tune(
			"Wie viel Überhöhung?",
			"Zeichne Deutschland von der Seite. Stell die Höhe ein.",
			[{ id: "u", label: "Höhe vergrößert", stops: ["gar nicht", "20-mal", "100-mal"] }],
			[2],
			([u]) => ["Ohne Überhöhung ist Deutschland fast nur ein *Strich*.", "Jetzt erkennst du *Berge und Täler*.", "Die Alpen sehen aus wie *Nadeln*. So steil sind sie nicht!"][u],
			[
				["So sieht Deutschland in Wirklichkeit aus.", ([u]) => u === 0, "In Wirklichkeit ist nichts vergrößert."],
				["Man erkennt die Berge, und sie wirken nicht wie Nadeln.", ([u]) => u === 1, "Nicht gar nicht, aber auch nicht übertrieben."],
			],
			"Gut gewählt: überhöht, aber nicht übertrieben!",
			{ picture: stretch },
		),
		place(
			"steps",
			"Dein Bauplan",
			"Bringe die Schritte in die richtige Reihenfolge.",
			[["1", "1.", "map"], ["2", "2.", "map"], ["3", "3.", "map"], ["4", "4.", "map"], ["5", "5.", "land"]],
			[
				["Linie von A nach B auf der Karte ziehen", "1", "Zuerst legst du fest, wo du schneidest."],
				["Papierstreifen anlegen und Höhenlinien markieren", "2", "Dafür brauchst du schon die Linie."],
				["Achsenkreuz mit Strecke und Höhe zeichnen", "3", "Die Marken brauchen einen Platz."],
				["Marken in der richtigen Höhe übertragen", "4", "Dafür brauchst du schon das Achsenkreuz."],
				["Punkte verbinden und beschriften", "5", "Das machst du ganz am Ende."],
			],
			"Mit diesem Plan gelingt jedes Profil!",
		),
		place(
			"boxes",
			"Profil oder Kartenskizze?",
			"Was gehört wozu?",
			[["p", "Profil", "earth"], ["k", "Kartenskizze", "map"]],
			[
				["Blick von der Seite", "p", "Denk an das Kuchenstück."],
				["zeigt Höhen entlang einer Linie", "p", "Die Linie geht von A nach B."],
				["wird fast immer überhöht", "p", "Nur dort zeichnest du Höhen."],
				["Blick von oben", "k", "So schauen alle Karten."],
				["braucht Nordpfeil und Legende", "k", "Das kennst du von Karten."],
				["zeigt Umriss, Flüsse und Städte", "k", "Sie zeigt das Wichtigste eines Raums."],
			],
			"Von oben oder von der Seite: klar!",
		),
	],
	tip: "Ohne Überhöhung war Deutschland fast nur ein Strich.",
	slips: ["Es geht ums Erkennen, nicht ums Beeindrucken.", "Die Höhenlinien auf der Karte bleiben gleich."],
	practice: {
		1: [
			choice("c1", "Was zeigt ein Profil?", "das Gelände im Schnitt von der Seite", [["das Gelände von oben", "Das zeigt eine Karte."], ["die Temperatur eines Ortes", "Die zeigt ein Diagramm."]], "Du schneidest die Landschaft entlang einer Linie durch.", "Denk an das Kuchenstück."),
			tap("t1", "Was gehört in jede *Kartenskizze*?", ["Nordpfeil", "Legende", "jedes einzelne Haus", "große Flüsse"], [0, 1, 3], "Eine Skizze zeigt nur das Wichtigste.", "Eines wäre viel zu genau."),
		],
		2: [
			choice("c2", "Dein Profil wirkt wie eine Reihe spitzer Nadeln. Was ist passiert?", "Die Höhe ist zu stark vergrößert.", [["Die Linie A–B ist falsch.", "Die Linie ändert nicht, wie spitz die Berge wirken."], ["Der Nordpfeil fehlt.", "Den braucht die Karte, nicht das Profil."]], "Überhöhen ja, aber nur so viel wie nötig."),
			choice("c3", "Du ziehst ein Profil von Kiel zur Zugspitze. Welche Landschaft kommt zuerst?", "Norddeutsches Tiefland", [["Alpenvorland", "Es kommt erst kurz vor den Alpen."], ["Mittelgebirgsland", "Es kommt als Zweites."]], "Danach folgen Mittelgebirgsland, Alpenvorland und Alpen."),
			type("w1", "Welche Farbe nimmst du in der Kartenskizze für Flüsse und Seen?", ["Blau", "blau"], "Blau für Gewässer, Braun für Gebirge, Rot für Städte."),
		],
	},
	jobs: ["Zeichne eine Kartenskizze von Bayern. Was muss sie enthalten?", "Plane ein Profil von Kiel zur Zugspitze. Was zeigt es, warum überhöhst du es?"],
	starts: ["Zuerst lege ich …", "Das Profil zeigt …", "Ich überhöhe es, weil …"],
	topic: "Eine Landschaft durchschneiden",
	note: "Aus Höhenlinien sind zwei Berge geworden.",
};

const INSIDE: Control = { id: "i", label: "Kräfte von innen", stops: ["ruhen", "wirken"] };
const OUTSIDE: Control = { id: "a", label: "Kräfte von außen", stops: ["ruhen", "wirken"] };
const readPowers = ([i, a]: number[]): string =>
	[
		["Nichts bewegt sich. Das Land bleibt, *wie es ist*.", "Nur Regen, Eis und Wind: Das Land wird *abgetragen* und flacher."],
		["Nur Kräfte von innen: *Schroffe Berge* wachsen empor.", "Beides zugleich: Berge wachsen und werden schon *wieder abgetragen*."],
	][i][a];
const both: StudioLesson = {
	id: "geogym5-kraefte",
	picture: powers,
	explore: { kind: "tune", controls: [INSIDE, OUTSIDE], start: [0, 0], read: readPowers, goal: ([i, a]) => i === 1 && a === 1 },
	finalLook: "i1 a1",
	hook: "Lass *beide* Kräfte zugleich an der Landschaft arbeiten!",
	found: "Von innen wird *aufgebaut*, von außen *abgetragen*. In Wirklichkeit passiert beides *gleichzeitig*.",
	pieces: [
		{
			title: "Endogen: von innen",
			text: "Die Erdkruste ist in *Platten* zerbrochen. Sie bewegen sich wenige Zentimeter im Jahr. Stoßen sie zusammen, entstehen *Gebirge*. Auch *Vulkane* und *Erdbeben* gehören zu den *endogenen Kräften*.",
			picture: plates,
			look: "0",
		},
		{
			title: "Exogen: von außen",
			text: "*Verwitterung*: Sonne, Frost und Wurzeln lockern das Gestein. Gefriert Wasser in einer Spalte, dehnt es sich aus und *sprengt* den Fels: *Frostsprengung*.",
			picture: frost,
			look: "0",
		},
		{
			title: "Abtragung und Ablagerung",
			text: "*Wasser, Eis und Wind* tragen den Schutt fort: *Abtragung* oder *Erosion*. Anderswo lagern sie ihn ab, etwa als Sand im Flussbett. Das sind *exogene Kräfte*.",
			look: "i0 a1",
			chips: [[c("fire", "endogen", "baut auf"), c("water", "exogen", "trägt ab")]],
		},
	],
	rounds: [
		place(
			"boxes",
			"Von innen oder von außen?",
			"Welche Kraft steckt dahinter?",
			[["i", "endogen", "fire"], ["a", "exogen", "water"]],
			[
				["Schichten werden zu einem Gebirge gefaltet.", "i", "Hier stoßen Platten zusammen."],
				["Bei einem Erdbeben bebt der Boden.", "i", "Der Ruck kommt aus der Tiefe."],
				["Lava tritt aus einem Vulkan aus.", "i", "Lava kommt aus dem Erdinneren."],
				["Frost sprengt Brocken von einer Felswand.", "a", "Frost kommt mit dem Wetter."],
				["Ein Gletscher schleift ein breites Tal aus.", "a", "Eis wirkt an der Oberfläche."],
				["Wind weht feinen Staub fort.", "a", "Wind wirkt an der Oberfläche."],
			],
			"Innen baut auf, außen trägt ab!",
		),
		tune(
			"Vier Landschaften",
			"Welche Kräfte waren am Werk? Stell sie ein.",
			[INSIDE, OUTSIDE],
			[1, 1],
			readPowers,
			[
				["Schroffe Gipfel, kein Fluss, kein Schutt.", ([i, a]) => i === 1 && a === 0, "Hier hat noch kein Regen genagt."],
				["Flaches Hügelland mit viel Sand.", ([i, a]) => i === 0 && a === 1, "Hier wächst kein Berg mehr nach."],
				["Berge wachsen, Flüsse tragen Schutt ins Tal.", ([i, a]) => i === 1 && a === 1, "Hier arbeiten beide."],
			],
			"So liest man Landschaften!",
		),
		place(
			"steps",
			"Die Reise eines Felsbrockens",
			"Bringe die Schritte in die richtige Reihenfolge.",
			[["1", "1.", "water"], ["2", "2.", "plain"], ["3", "3.", "earth"], ["4", "4.", "sun"]],
			[
				["Wasser sickert in eine Felsspalte.", "1", "Damit fängt alles an."],
				["Das Wasser gefriert und sprengt den Fels.", "2", "Eis braucht mehr Platz als Wasser."],
				["Ein Fluss trägt den Schutt ins Tal.", "3", "Erst muss der Brocken lose sein."],
				["Im ruhigen Wasser lagert sich Sand ab.", "4", "Am Ende bleibt das Material liegen."],
			],
			"Verwitterung, Abtragung, Ablagerung!",
		),
	],
	tip: "Exogen heißt: von außen. Was bringt das Wetter?",
	slips: ["Lava kommt aus dem Erdinneren.", "Platten bewegen sich durch Kräfte von innen."],
	practice: {
		1: [
			choice("c1", "Was passiert bei der *Frostsprengung*?", "Wasser gefriert im Spalt und dehnt sich aus.", [["Schnee drückt den Berg flach.", "Dafür ist Schnee viel zu leicht."], ["Eis schmilzt und wird zu Lava.", "Lava ist geschmolzenes Gestein."]], "Das Eis braucht mehr Platz und sprengt den Fels.", "Denk an eine volle Flasche im Gefrierfach."),
			tap("t1", "Was gehört zu den *exogenen* Kräften?", ["Regen", "Wind", "Vulkan", "Gletscher"], [0, 1, 3], "Ein Vulkan wird aus dem Erdinneren gespeist.", "Was wirkt an der Oberfläche?"),
		],
		2: [
			choice("c2", "Die Alpen werden an manchen Stellen jedes Jahr etwa 1 mm gehoben. Warum wachsen sie trotzdem kaum?", "Sie werden gleichzeitig abgetragen.", [["Die Messgeräte irren sich.", "Die Hebung ist gut gemessen."], ["Im Winter schrumpfen sie wieder.", "Berge schrumpfen nicht durch Kälte."]], "Frost, Wasser und Eis nehmen oben wieder weg."),
			choice("c3", "Im Bachbett liegen runde Steine. Welche Kraft war das?", "eine exogene: fließendes Wasser", [["eine endogene: ein Erdbeben", "Beben machen Steine nicht rund."], ["gar keine", "Eckige Brocken werden unterwegs abgeschliffen."]], "Beim Rollen im Wasser schleifen sich Kanten ab."),
			type("w1", "Wie nennt man es, wenn Wasser, Eis und Wind Gestein forttragen?", ["Abtragung", "Erosion"], "Abtragung und Erosion bedeuten hier dasselbe."),
		],
	},
	jobs: ["Erkläre an je einem Beispiel endogene und exogene Kräfte.", "Die Alpen werden gehoben, wachsen aber kaum. Löse den Widerspruch auf."],
	starts: ["Endogene Kräfte …", "Exogene Kräfte …", "Gleichzeitig …"],
	topic: "Wer baut Berge, wer trägt sie ab?",
	note: "Berge wachsen und werden zugleich abgetragen.",
};

const STONE: Control = { id: "s", label: "Stein", stops: ["gesprenkelt", "hell"] };
const TRY: Control = { id: "p", label: "Versuch", stops: ["Fingernagel", "Stahlnagel", "Essig"] };
const readTest = ([s, p]: number[]): string =>
	s === 0
		? ["Der Fingernagel hinterlässt *keine Spur*.", "Auch der Stahlnagel schafft es *nicht*. Granit ist sehr hart.", "Der Tropfen läuft ab. *Nichts* passiert."][p]
		: ["Der Fingernagel hinterlässt *keine Spur*.", "Der Stahlnagel macht einen *Kratzer*. Der Stein ist weicher.", "Es *braust*! In diesem Stein steckt *Kalk*."][p];
const stone: StudioLesson = {
	id: "geogym5-gesteine",
	picture: tests,
	explore: { kind: "tune", controls: [STONE, TRY], start: [0, 0], read: readTest, goal: ([s, p]) => s === 1 && p === 2 },
	finalLook: "s1 p2",
	hook: "Zwei Steine, drei Versuche. Bei welchem *braust* es?",
	found: "Der helle Stein ist *Kalkstein*. Kalk und Essig bilden ein *Gas*, das sprudelt.",
	pieces: [
		{
			title: "Drei Gruppen",
			text: "*Erstarrungsgesteine* entstehen aus Schmelze: Granit, Basalt. *Ablagerungsgesteine* aus Schichten: Sandstein, Kalkstein. *Umwandlungsgesteine* durch Druck und Hitze: Gneis, Marmor.",
			picture: stones,
			look: "namen",
		},
		{
			title: "So wird Sand zu Stein",
			text: "Sand, Schlamm oder Kalkschalen sinken auf den Grund von *Meeren und Seen*. Neue *Schichten* drücken darauf. Alles verfestigt sich.",
			picture: rocks,
			look: "0",
		},
		{
			title: "Fossilien erzählen",
			text: "*Fossilien* sind versteinerte Reste oder Abdrücke von Lebewesen. *Ammoniten* lebten im Meer. Stecken sie im Kalkstein der *Fränkischen Alb*, war dort früher ein *Meer*.",
			look: "s1 p0",
		},
	],
	rounds: [
		spot(
			"Steine bestimmen",
			"Schau genau hin: Körner, Schichten oder wellige Streifen?",
			"0",
			[["granit", 146, 200, "linker Stein, bunt gesprenkelt", 90], ["sand", 400, 200, "mittlerer Stein, gelb mit Schichten", 90], ["gneis", 654, 200, "rechter Stein, grau mit welligen Streifen", 90]],
			[
				["Ablagerungsgestein: Sandkörner in Schichten.", "sand", "Suche waagerechte Schichten."],
				["Erstarrungsgestein: Schmelze wurde langsam fest.", "granit", "Suche viele verschiedene Körner, die ineinander sitzen."],
				["Umwandlungsgestein: Druck und Hitze haben ihn verformt.", "gneis", "Suche verbogene, wellige Streifen."],
			],
			"Granit, Sandstein, Gneis: alle erkannt!",
			stones,
		),
		place(
			"boxes",
			"Welche Gesteinsgruppe?",
			"Achte darauf, wie das Gestein entstanden ist.",
			[["e", "Erstarrung", "fire"], ["a", "Ablagerung", "sun"], ["u", "Umwandlung", "plain"]],
			[
				["Granit aus dem Bayerischen Wald", "e", "Er entstand aus abgekühlter Schmelze."],
				["Basalt aus erkalteter Lava", "e", "Lava ist geschmolzenes Gestein."],
				["Kalkstein mit Ammoniten", "a", "Er entstand am Grund eines Meeres."],
				["Sandstein aus verfestigten Körnern", "a", "Sand lagert sich in Schichten ab."],
				["Gneis, tief unten unter Druck verformt", "u", "Hier hat sich ein Gestein verändert."],
				["Marmor, durch Hitze aus Kalkstein entstanden", "u", "Aus einem Gestein wurde ein anderes."],
			],
			"Drei Wege, drei Gruppen!",
		),
		mark(
			"notes",
			"Der Fund im Steinbruch",
			"Leonie findet auf der Fränkischen Alb hellen Stein mit einem Ammoniten. Essig braust darauf. Was darf sie *schließen*?",
			[
				["Der Stein ist sehr wahrscheinlich Kalkstein.", "Essig braust auf Kalk.", true],
				["Hier war früher ein Meer.", "Ammoniten waren Meerestiere.", true],
				["Der Stein entstand aus Ablagerungen.", "Schalen und Schlamm sanken auf den Grund.", true],
				["Hier brach ein Vulkan aus.", "In glühender Schmelze bliebe keine Schale übrig."],
				["Der Ammonit lebt noch.", "Ammoniten sind ausgestorben."],
			],
			"Ein Stein, eine ganze Geschichte!",
		),
	],
	tip: "Welcher deiner beiden Steine hat gesprudelt?",
	slips: ["Auf dem gesprenkelten Granit passierte nichts.", "Basalt ist erkaltete Lava und enthält kaum Kalk."],
	practice: {
		1: [
			choice("c1", "Was ist ein *Fossil*?", "ein versteinerter Rest oder Abdruck eines Lebewesens", [["ein besonders harter Stein", "Härte ist nicht entscheidend."], ["ein Werkzeug für Steine", "Dafür nimmst du den Stahlnagel."]], "Ammoniten sind ein Beispiel.", "Denk an die Schnecke im Stein."),
			tap("t1", "Welche sind *Ablagerungsgesteine*?", ["Sandstein", "Granit", "Kalkstein", "Basalt"], [0, 2], "Granit und Basalt entstanden aus Schmelze.", "Sie bestehen aus Schichten."),
		],
		2: [
			choice("c2", "Ein Stein lässt sich mit dem Stahlnagel nicht ritzen, und Essig braust nicht. Was könnte es sein?", "Granit", [["Kalkstein", "Kalkstein braust mit Essig."], ["Kreide", "Kreide ist weich und besteht aus Kalk."]], "Genau so verhielt sich der gesprenkelte Stein."),
			choice("c3", "Warum findet man in Granit keine Fossilien?", "Er entstand aus heißer Schmelze.", [["Er ist zu jung.", "Granit kann uralt sein."], ["Tiere mögen keinen Granit.", "Es geht darum, wie der Stein entstand."]], "In glühender Schmelze bleibt kein Lebewesen erhalten."),
			type("w1", "Aus welchem Gestein entsteht Marmor durch Druck und Hitze?", ["Kalkstein", "aus Kalkstein"], "Marmor ist ein Umwandlungsgestein."),
		],
	},
	jobs: ["Wie unterscheidest du Kalkstein und Granit mit zwei einfachen Versuchen?", "Ein Ammonit im hellen Kalkstein: Was verrät er über die Geschichte der Landschaft?"],
	starts: ["Zuerst nehme ich …", "Beim Kalkstein …", "Der Ammonit zeigt, dass …"],
	topic: "Steine untersuchen wie ein Detektiv",
	note: "Es braust: In diesem Stein steckt Kalk.",
};

const mountains: StudioLesson = {
	id: "geogym5-alpen",
	picture: alps,
	explore: {
		kind: "slide",
		from: "vor vielen Millionen Jahren",
		to: "heute",
		label: "Zeit",
		stops: [
			"Zwischen Europa und Afrika liegt ein *Meer*. Kalk, Sand und Ton sinken auf den Grund.",
			"Vor etwa *100 Millionen Jahren*: Die *Afrikanische Platte* bewegt sich auf die *Europäische* zu.",
			"Die Schichten werden *gefaltet*, übereinandergeschoben und gehoben.",
			"*Eiszeit*: Mächtige Gletscher schleifen Täler und Mulden aus.",
			"*Heute*: schroffe Gipfel. Frost und Wasser nagen weiter.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Wo heute die Zugspitze steht, lag ein *Meer*! Spul die Zeit vor.",
	found: "Aus Meeresboden wurde ein *Faltengebirge*. Darum liegen Muscheln auf Gipfeln.",
	pieces: [
		{
			title: "Zusammengeschoben",
			text: "Schieb ein Tischtuch zusammen: Es wirft *Falten*. So wurden die *Alpen* zwischen zwei Platten *gefaltet und gehoben*. Alpen sind ein *Faltengebirge*.",
			look: "2",
		},
		{
			title: "Vom V zum U",
			text: "Ein *Fluss* schneidet ein enges Tal ein: Querschnitt wie ein *V*. Ein *Gletscher* schleift es breit aus: *Trogtal*, Querschnitt wie ein *U*.",
			picture: valley,
			look: "0",
		},
		{
			title: "Kare und Grate",
			text: "Unter den Gipfeln schürfte Eis Mulden aus: *Kare*, oft mit kleinem See. Wo zwei Kare zusammenstoßen, blieb ein scharfer *Grat*. Frost, Wasser und Lawinen *formen weiter*.",
			picture: iceForms,
			look: "0",
		},
	],
	rounds: [
		spot(
			"Spuren des Eises",
			"Der Gletscher ist weg. Finde, was er hinterlassen hat.",
			"0",
			[["grat", ...ICE_SPOTS.grat, "scharfe Kante ganz oben am Gipfel", 40], ["kar", ...ICE_SPOTS.kar, "dunkle Mulde mit kleinem See", 54], ["wand", ...ICE_SPOTS.wand, "steile graue Wand links", 50], ["trog", ...ICE_SPOTS.trog, "breiter grüner Talboden", 40]],
			[
				["Kar: eine Mulde mit kleinem See", "kar", "Suche den kleinen blauen See oben am Berg."],
				["Grat: scharfe Kante zwischen zwei Mulden", "grat", "Suche ganz oben."],
				["Trogtal: breiter, flacher Boden", "trog", "Suche unten, wo das Haus steht."],
			],
			"Du liest die Eiszeit im Berg!",
			iceForms,
		),
		place(
			"steps",
			"Wie die Alpen entstanden",
			"Bringe die Geschichte in die richtige Reihenfolge.",
			[["1", "1.", "water"], ["2", "2.", "earth"], ["3", "3.", "earth"], ["4", "4.", "plain"]],
			[
				["Kalk, Sand und Ton lagern sich im Meer ab.", "1", "Zuerst brauchst du die Schichten."],
				["Die Afrikanische Platte rückt auf die Europäische zu.", "2", "Etwas muss die Schichten zusammenschieben."],
				["Schichten werden gefaltet und gehoben.", "3", "Das ist die Folge des Zusammenstoßes."],
				["Gletscher schleifen Trogtäler und Kare aus.", "4", "Dafür muss es das Gebirge schon geben."],
			],
			"Millionen Jahre in vier Schritten!",
		),
		place(
			"boxes",
			"Fluss oder Gletscher?",
			"Wer hat dieses Tal geformt?",
			[["f", "Fluss", "water"], ["g", "Gletscher", "plain"]],
			[
				["Querschnitt wie ein V", "f", "Wasser schneidet nur unten ein."],
				["Querschnitt wie ein U", "g", "Eis füllt das ganze Tal."],
				["eng, der Bach füllt fast den ganzen Boden", "f", "Hier ist kaum Platz."],
				["breiter, flacher Talboden, steile Wände", "g", "Hier wurde das ganze Tal ausgeschliffen."],
				["heißt Trogtal", "g", "Ein Trog ist breit und hat steile Seiten."],
			],
			"V oder U: Du siehst es sofort!",
		),
	],
	tip: "Was lag am Anfang deiner Zeitreise zwischen Europa und Afrika?",
	slips: ["Nicht das Meer stieg, sondern der Meeresboden.", "So viele Muscheln trägt kein Vogel in den Fels."],
	practice: {
		1: [
			choice("c1", "Welche Platten schoben die Alpen zusammen?", "die Afrikanische und die Europäische", [["die Pazifische und die Afrikanische", "Der Pazifik ist weit weg."], ["gar keine", "Ohne Druck gibt es keine Falten."]], "Afrika bewegte sich auf Europa zu.", "Welche Kontinente lagen links und rechts vom Meer?"),
			type("w1", "Ein Tal mit einem Querschnitt wie ein U heißt …", ["Trogtal", "Trog", "U-Tal"], "Ein Gletscher hat es ausgeschliffen.", "Es ist nach einem Futtertrog benannt."),
		],
		2: [
			choice("c2", "Auf 2000 m Höhe findest du eine versteinerte Muschel. Was folgt daraus?", "Dieses Gestein lag einmal am Meeresgrund.", [["Das Meer war früher 2000 m höher.", "Der Boden wurde gehoben, nicht das Wasser."], ["Jemand hat sie verloren.", "Sie steckt fest im Gestein."]], "Die Schichten wurden später gefaltet und gehoben."),
			choice("c3", "Zwei Kare liegen Rücken an Rücken. Was bleibt dazwischen stehen?", "ein scharfer Grat", [["ein breites Trogtal", "Das liegt unten im Tal."], ["eine Schotterebene", "Die liegt weit vor den Bergen."]], "Das Eis nagte von beiden Seiten."),
			tap("t1", "Welche Kräfte formen die Alpen *heute noch* um?", ["Frost", "Wasser", "Lawinen", "das Magnetfeld"], [0, 1, 2], "Alle drei tragen Gestein ab."),
		],
	},
	jobs: ["Erkläre die Entstehung der Alpen in drei Schritten.", "Ein Tal ist breit mit steilen Wänden, eines eng mit einem Bach. Wie kam das?"],
	starts: ["Am Anfang lag …", "Dann rückte …", "Später schliffen Gletscher …"],
	topic: "Vom Meeresboden zum Gipfel",
	note: "Hier lag einmal ein Meer.",
};

const ice: StudioLesson = {
	id: "geogym5-alpenvorland",
	picture: serie,
	explore: {
		kind: "slide",
		from: "vor 20 000 Jahren",
		to: "heute",
		label: "Zeit",
		stops: [
			"Ein riesiger *Gletscher* fließt aus den Alpen. Er schürft ein Becken aus und schiebt Schutt vor sich her.",
			"Es wird wärmer. Das *Schmelzwasser* trägt Kies weit nach Norden.",
			"Das Eis ist weg. *Becken, Hügel und Kiesebene* bleiben zurück.",
			"*Heute*: See, Waldhügel und die Großstadt München.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Lass den *Gletscher* schmelzen! Was bleibt von ihm übrig?",
	found: "Becken, Hügelkette, Kiesebene: immer in *dieser Reihenfolge*. Das ist die *glaziale Serie*.",
	pieces: [
		{
			title: "Die glaziale Serie",
			text: "Von den Alpen nach Norden: *Zungenbecken*, vom Eis ausgeschürft. *Endmoräne*, eine Hügelkette aus Schutt. *Schotterebene*, Kies aus dem Schmelzwasser.",
			look: "2",
		},
		{
			title: "Seen aus der Eiszeit",
			text: "Viele Zungenbecken füllten sich mit Wasser: *Starnberger See*, *Ammersee* und *Chiemsee* entstanden so.",
			look: "seen",
		},
		{
			title: "Was wir daraus machen",
			text: "Auf der welligen *Grundmoräne* (Schutt unter dem Eis) liegt viel *Grünland*. Auf der flachen *Schotterebene* gibt es *Städte und Kiesgruben*. An den *Seen* erholen sich viele Menschen.",
			look: "3",
		},
	],
	rounds: [
		spot(
			"Wo ist was?",
			"Links liegen die Alpen, rechts ist Norden.",
			"3",
			[["alpen", 80, 220, "graue Berge mit Schnee links", 50], ["becken", 290, 316, "blauer See", 46], ["moraene", 476, 262, "bewaldete Hügel in der Mitte", 46], ["schotter", 680, 316, "Kiesschicht unter der Stadt rechts", 46]],
			[
				["Zungenbecken: Hier lag die Gletscherzunge.", "becken", "Heute liegt dort ein See."],
				["Endmoräne: Schutt am Rand des Eises.", "moraene", "Suche die Hügelkette."],
				["Schotterebene: Kies der Schmelzwasser.", "schotter", "Suche die flache Fläche mit den runden Steinen."],
				["Von hier kam der Gletscher.", "alpen", "Suche die hohen Berge."],
			],
			"Du erkennst das Erbe der Eiszeit!",
		),
		place(
			"steps",
			"Von den Alpen nach Norden",
			"Lege die Landschaft in die richtige Reihenfolge.",
			[["1", "1. im Süden", "plain"], ["2", "2.", "water"], ["3", "3.", "land"], ["4", "4. im Norden", "sun"]],
			[
				["Alpen", "1", "Hier bildeten sich die Gletscher."],
				["Zungenbecken, oft ein See", "2", "Hier lag das Eis."],
				["Endmoräne, eine Hügelkette", "3", "Sie entstand am Rand des Eises."],
				["Schotterebene aus Kies", "4", "So weit kam nur das Schmelzwasser."],
			],
			"Die glaziale Serie sitzt!",
		),
		place(
			"boxes",
			"Wer nutzt was?",
			"Welcher Teil der Landschaft passt?",
			[["g", "Grundmoräne", "land"], ["s", "Schotterebene", "sun"], ["z", "See im Zungenbecken", "water"]],
			[
				["Kühe weiden auf saftigen Wiesen.", "g", "Die wellige Landschaft hat viel Grünland."],
				["Bagger holen Kies für Beton.", "s", "Wo liegt viel Kies?"],
				["Auf der großen, ebenen Fläche wächst eine Stadt.", "s", "Bauen geht am besten, wo es flach ist."],
				["Familien baden und segeln.", "z", "Dafür brauchst du Wasser."],
			],
			"Die Eiszeit bestimmt bis heute mit!",
		),
	],
	tip: "Was hat das Eis dort hinterlassen, wo es lag?",
	slips: ["Vulkane gab es hier nicht.", "Diese Seen sind viel älter als alle Baustellen."],
	practice: {
		1: [
			choice("c1", "Was ist eine *Endmoräne*?", "eine Hügelkette aus Gletscherschutt", [["ein See im Gebirge", "Der See liegt im Zungenbecken."], ["eine flache Kiesebene", "Das ist die Schotterebene."]], "Das Eis schob Schutt an seinem Rand auf.", "Sie lag am Ende des Eises."),
			tap("t1", "Welche Seen liegen in *Zungenbecken*?", ["Starnberger See", "Chiemsee", "Ammersee", "Nordsee"], [0, 1, 2], "Die Nordsee ist ein Meer.", "Eine ist gar kein See."),
		],
		2: [
			choice("c2", "Warum gibt es rund um München so viele Kiesgruben?", "Schmelzwasser hat dort viel Kies abgelagert.", [["Menschen haben den Kies hergebracht.", "Er liegt seit der Eiszeit dort."], ["Der Kies kommt aus Vulkanen.", "Vulkane gab es im Alpenvorland nicht."]], "München liegt auf der Schotterebene."),
			choice("c3", "Du fährst von München nach Süden zum Starnberger See. Was kommt zuerst?", "die Schotterebene, dann die Endmoräne", [["zuerst der See, dann die Hügel", "Der See liegt hinter den Hügeln."], ["zuerst die Alpen", "Die liegen noch weiter im Süden."]], "Du fährst die glaziale Serie rückwärts."),
			type("w1", "Wie heißt die Folge aus Zungenbecken, Endmoräne und Schotterebene?", ["glaziale Serie", "die glaziale Serie"], "Glazial heißt: vom Eis geformt."),
		],
	},
	jobs: ["Erkläre, wie die glaziale Serie im Alpenvorland entstand.", "München liegt auf Kies. Was bedeutet das für Kiesgruben und Grundwasser?"],
	starts: ["Der Gletscher schürfte …", "An seinem Rand …", "Das Schmelzwasser …"],
	topic: "Was die Gletscher hinterlassen haben",
	note: "Becken, Hügel, Kies: ein Geschenk der Eiszeit.",
};

const ARRIVE: Control = { id: "a", label: "Die Gäste kommen", stops: ["mit dem Auto", "mit der Bahn"] };
const HILL: Control = { id: "w", label: "Der Bergwald", stops: ["wird zur Piste", "bleibt stehen"] };
const readResort = ([a, w]: number[]): string =>
	`${a ? "Die Bahn bringt viele Gäste, die Straße ist *ruhig*." : "Autoschlangen: *Lärm und Abgase* im Tal."} ${w ? "Der Wald *hält Schnee und Boden* fest." : "Ohne Wald fließt Regen *schneller* ab."}`;
const visit: StudioLesson = {
	id: "geogym5-alpen-nutzung",
	picture: resort,
	explore: { kind: "tune", controls: [ARRIVE, HILL], start: [0, 0], read: readResort, goal: ([a, w]) => a === 1 && w === 1 },
	finalLook: "a1 w1",
	hook: "Dieses Tal lebt vom Urlaub. Mach den Tourismus *sanft*!",
	found: "Die Gäste sind immer noch da. Aber die *Natur* leidet viel weniger: *sanfter Tourismus*.",
	pieces: [
		{
			title: "Was die Alpen bieten",
			text: "Viel Regen und Gefälle: *Wasserkraft und Trinkwasser*. Dazu *Holz*, *Almweiden* und *Erholung*. *Tourismus* bringt in vielen Orten die meisten Arbeitsplätze.",
			look: "0",
		},
		{
			title: "Was sie belastet",
			text: "Für *Skipisten* wird Wald gerodet und Boden verdichtet. *Schneekanonen* brauchen viel Wasser und Strom. *Autos* bringen Lärm und Abgase in enge Täler.",
			look: "a0 w0",
		},
		{
			title: "Nutzen und schützen",
			text: "Im *Nationalpark Berchtesgaden* hat die Natur Vorrang. *Sanfter Tourismus* heißt: mit der Bahn anreisen, auf markierten Wegen bleiben, *Regionales* essen.",
			look: "a1 w1",
		},
	],
	rounds: [
		spot(
			"Was nutzen Menschen hier?",
			"Tippe auf den passenden Ort im Tal.",
			"a1 w1",
			[["strom", ...USE.strom, "Stausee links mit Kraftwerk", 60], ["wald", ...USE.wald, "Bergwald über dem Tal", 48], ["alm", ...USE.alm, "Hütte mit braunen Kühen auf der Weide", 56], ["bahn", ...USE.bahn, "rote Gondel am Seil", 44]],
			[
				["Aus Gefälle wird Strom.", "strom", "Suche aufgestautes Wasser."],
				["Im Sommer weidet hier das Vieh.", "alm", "Suche die Kühe."],
				["Er liefert Holz und schützt das Tal.", "wald", "Suche viele Bäume am Hang."],
				["Sie bringt Gäste zum Gipfel.", "bahn", "Suche etwas, das am Seil hängt."],
			],
			"Ein Tal, viele Schätze!",
		),
		place(
			"boxes",
			"Nutzen, Belastung oder Schutz?",
			"Ordne die Meldungen aus dem Tal.",
			[["n", "Nutzen", "sun"], ["b", "Belastung", "fire"], ["s", "Schutz", "land"]],
			[
				["Bergbahnen und Hotels schaffen Arbeitsplätze.", "n", "Davon leben Menschen im Tal."],
				["Ein Kraftwerk macht Strom aus dem Gefälle.", "n", "Das hilft den Menschen."],
				["Für eine Piste wird Bergwald gerodet.", "b", "Der Wald fehlt danach."],
				["Autoschlangen verstopfen am Wochenende die Täler.", "b", "Lärm und Abgase nehmen zu."],
				["Ruhezonen für Wildtiere werden ausgewiesen.", "s", "Tiere sollen ungestört sein."],
				["Im Nationalpark hat die Natur Vorrang.", "s", "Dort greift der Mensch möglichst wenig ein."],
			],
			"Du siehst alle Seiten!",
		),
		talk(
			"Eine neue Piste?",
			"Herr Brandl will durch den Bergwald eine Piste bauen. Antworte sachlich.",
			"mayor",
			"malin",
			[
				["Eine neue Piste bringt Gäste und Arbeit!", [["Das stimmt. Aber der Wald schützt das Dorf vor Lawinen.", "", true], ["Arbeit ist doch unwichtig.", "Viele Familien leben davon. Nimm das ernst."], ["Bauen Sie gleich zwei!", "Dann geht noch mehr Schutzwald verloren."]]],
				["Und wovon sollen wir dann leben?", [["Von Wandern, Rodeln und Bahnanreise, das ganze Jahr.", "", true], ["Das ist Ihr Problem.", "So findet ihr keine Lösung."], ["Von noch mehr Schneekanonen.", "Die brauchen viel Wasser und Strom."]]],
				["Und wer würde das bezahlen wollen?", [["Viele Gäste suchen gerade Ruhe und Natur.", "", true], ["Niemand, vergessen Sie es.", "Damit machst du deinen eigenen Vorschlag kaputt."], ["Der Nationalpark verbietet Gäste.", "Auch dort sind Gäste auf den Wegen willkommen."]]],
			],
			"Darüber sprechen wir im Gemeinderat!",
			"Gute Gründe und ein Gegenvorschlag!",
		),
	],
	tip: "Welche Anreise machte die Straße ruhig?",
	slips: ["Ohne Bergwald ist das Tal schlechter geschützt.", "Autos bringen Lärm und Abgase bis auf die Alm."],
	practice: {
		1: [
			type("w1", "Welcher Nationalpark liegt in den deutschen Alpen?", ["Berchtesgaden", "Nationalpark Berchtesgaden", "der Nationalpark Berchtesgaden"], "Er ist der einzige Nationalpark in den deutschen Alpen.", "Er liegt am Watzmann, der Name beginnt mit B."),
			tap("t1", "Was bieten die Alpen den Menschen?", ["Wasserkraft", "Holz", "Almweiden", "Wattwanderungen"], [0, 1, 2], "Watt gibt es an der Nordsee.", "Eines gibt es nur am Meer."),
		],
		2: [
			choice("c2", "Warum fließt Regen auf einer Skipiste schneller ab als im Wald?", "Der Boden ist verdichtet, und Bäume fehlen.", [["Der Regen ist dort stärker.", "Es regnet auf beide gleich."], ["Skifahrer schieben ihn weg.", "Im Sommer fährt dort niemand Ski."]], "Im Waldboden versickert viel mehr Wasser."),
			choice("c3", "Ein Ort hat nur zwei Monate Schnee. Was macht ihn unabhängiger vom Winter?", "Angebote zum Wandern und Baden im Sommer", [["mehr Schneekanonen", "Sie brauchen Kälte, Wasser und Strom."], ["eine längere Piste", "Auch sie braucht Schnee."]], "So kommen das ganze Jahr Gäste."),
			tap("t2", "Was gehört zu *sanftem Tourismus*?", ["Anreise mit der Bahn", "Abkürzung quer durchs Schutzgebiet", "Käse von der Alm"], [0, 2], "Abseits der Wege störst du Wildtiere."),
		],
	},
	jobs: ["Nenne Vorteile und Nachteile des Skitourismus für einen Alpenort.", "Eine Piste durch den Bergwald? Schreibe für den Nationalpark und schlage etwas vor."],
	starts: ["Der Skitourismus bringt …", "Aber für die Natur …", "Stattdessen könnte …"],
	topic: "Urlaub machen, ohne zu zerstören",
	note: "Die Bahn bringt die Gäste, der Wald bleibt stehen.",
};

const SLOPE: Control = { id: "h", label: "Am Hang", stops: ["nichts", "Schutzwald", "Stahlgitter"] };
const SNOW: Control = { id: "s", label: "Schnee", stops: ["wenig", "sehr viel"] };
const readSnow = ([h, s]: number[]): string =>
	s === 0
		? "Wenig Schnee. Heute droht hier *keine große Lawine*."
		: ["*Lawine!* Die Schneemassen rasen bis ins Dorf.", "Der dichte Wald *hält den Schnee fest*. Das Dorf ist gut geschützt.", "Die Stahlgitter *stützen die Schneedecke*. Das Dorf ist gut geschützt."][h];
const DIKE: Control = { id: "d", label: "Deich", stops: ["niedrig", "hoch"] };
const SEA: Control = { id: "s", label: "Meer", stops: ["ruhig", "Sturmflut"] };
const danger: StudioLesson = {
	id: "geogym5-naturgefahren",
	picture: avalanche,
	explore: { kind: "tune", controls: [SLOPE, SNOW], start: [0, 0], read: readSnow, goal: ([h, s]) => h > 0 && s === 1 },
	finalLook: "h1 s1",
	hook: "Es schneit und schneit. Schütze das *Dorf unter dem Steilhang*!",
	found: "Ein dichter *Schutzwald* schützt auf natürliche Weise, *Lawinenverbauungen* aus Stahl schützen technisch. Eine *Restgefahr* bleibt.",
	pieces: [
		{
			title: "Gefahren in den Bergen",
			text: "*Lawinen*: Schneemassen rasen steile Hänge hinab. *Muren*: Nach Starkregen strömen Schlamm und Geröll ins Tal. Der *Schutzwald* bremst auch Steinschlag.",
			look: "h0 s1",
		},
		{
			title: "Gefahren am Wasser",
			text: "*Hochwasser*: Der Fluss tritt über die Ufer, in Passau im *Juni 2013* so hoch wie seit über 500 Jahren nicht. *Sturmflut*: Sturm drückt Meerwasser gegen die Küste.",
			picture: flood,
			look: "w1 n1",
		},
		{
			title: "Schutz und Warnung",
			text: "Gegen Hochwasser: *Deiche*, *Rückhaltebecken* und *Auen*, in denen sich der Fluss ausbreiten darf. *Warndienste* für Lawinen und Hochwasser melden Gefahr *rechtzeitig*.",
			picture: flood,
			look: "w1 n0",
		},
	],
	rounds: [
		tune(
			"Sturmflut an der Nordsee",
			"Orkan voraus! Schütze die Höfe hinter der Küste.",
			[DIKE, SEA],
			[0, 0],
			([d, s]) =>
				s === 0
					? d
						? "Ruhige See, hoher Deich: Die Höfe sind für den Sturm *gut vorbereitet*."
						: "Ruhige See. Der niedrige Deich reicht *heute* aus."
					: d
						? "Die Wellen schlagen gegen den Deich. Das Land dahinter bleibt *trocken*."
						: "Das Wasser läuft über den Deich. Die Höfe stehen *unter Wasser*.",
			[
				["Was passiert bei Sturmflut mit niedrigem Deich?", ([d, s]) => d === 0 && s === 1, "Lass den Deich niedrig und schalte die Sturmflut ein."],
				["Sturmflut! Halte die Höfe trocken.", ([d, s]) => d === 1 && s === 1, "Der Deich muss höher sein als das Wasser."],
			],
			"Der Deich hält!",
			{ picture: surge, look: ([d, s]) => `d${d} s${s} v0` },
		),
		place(
			"boxes",
			"Welche Naturgefahr ist gemeint?",
			"Ordne Meldung und Schutz zu.",
			[["l", "Lawine", "plain"], ["h", "Hochwasser", "water"], ["s", "Sturmflut", "map"]],
			[
				["Schneemassen rutschen einen Hang hinab.", "l", "Hier geht es um Schnee."],
				["Stahlgitter stützen die Schneedecke.", "l", "Hier geht es um Schnee."],
				["Nach tagelangem Regen tritt die Donau über die Ufer.", "h", "Hier geht es um einen Fluss."],
				["Ein Rückhaltebecken fängt Flusswasser auf.", "h", "Hier geht es um einen Fluss."],
				["Ein Orkan drückt die Nordsee gegen die Küste.", "s", "Hier geht es ums Meer."],
			],
			"Gefahr erkannt!",
		),
		place(
			"boxes",
			"Natürlich, technisch oder Warnung?",
			"Wie schützen diese Maßnahmen?",
			[["n", "natürlich", "land"], ["t", "technisch", "map"], ["w", "Warnung", "sun"]],
			[
				["Schutzwald am Hang", "n", "Bäume wachsen von selbst."],
				["Aue, in der sich der Fluss ausbreiten darf", "n", "Hier darf der Fluss sein wie früher."],
				["Lawinenverbauung aus Stahl", "t", "Das bauen Menschen."],
				["Deich am Fluss", "t", "Das bauen Menschen."],
				["Hochwassernachrichtendienst", "w", "Er gibt Bescheid, bevor das Wasser kommt."],
				["Lawinenlagebericht vor der Skitour lesen", "w", "Er sagt dir, wie gefährlich es heute ist."],
			],
			"Am besten wirkt alles zusammen!",
		),
	],
	tip: "Was wuchs in deinem Bild am Hang?",
	slips: ["Ein Fluss hält keinen Schnee am Hang.", "Deiche schützen vor Wasser."],
	practice: {
		1: [
			choice("c1", "Was ist eine *Mure*?", "ein Strom aus Schlamm und Geröll", [["ein Schutzwall aus Stahl", "Das wäre eine Verbauung."], ["eine Schneedecke", "Rutscht sie ab, ist es eine Lawine."]], "Muren gehen oft nach Starkregen ab.", "Sie kommt nach Starkregen."),
			tap("t1", "Was hilft gegen *Hochwasser*?", ["Deich", "Rückhaltebecken", "Aue", "Schneekanone"], [0, 1, 2], "Auch Warndienste mindern den Schaden.", "Drei geben dem Wasser Platz oder halten es ab."),
		],
		2: [
			choice("c2", "Früher wurden Flüsse gerade gebaut. Heute bekommen sie wieder Auen. Warum?", "Dort kann sich Hochwasser ausbreiten.", [["Damit das Wasser schneller fließt.", "Schneller ist es im geraden Fluss."], ["Damit man dort bauen kann.", "In der Aue soll gerade nicht gebaut werden."]], "Das Wasser steigt dann weiter unten weniger hoch."),
			choice("c3", "Der Lagebericht meldet hohe Lawinengefahr. Was tust du?", "Ich verschiebe die Skitour.", [["Ich gehe besonders schnell.", "Eine Lawine ist viel schneller als du."], ["Ich gehe trotzdem, es wird schon gut gehen.", "Der Bericht warnt dich nicht ohne Grund."]], "Umkehren und verschieben ist klug, nicht feige."),
			tap("t2", "Welche Gefahren drohen in den *Bergen*?", ["Lawine", "Sturmflut", "Mure"], [0, 2], "Sturmfluten drohen an der Küste."),
		],
	},
	jobs: ["Beschreibe eine Naturgefahr in Bayern: Ursachen und zwei Schutzmaßnahmen.", "Warum bekommen Flüsse heute an manchen Stellen wieder Auen?"],
	starts: ["Eine Lawine entsteht, wenn …", "Davor schützt …", "In einer Aue …"],
	topic: "Lawine, Hochwasser, Sturmflut",
	note: "Der Schutzwald hält den Schnee fest.",
};

const broken: StudioLesson = {
	id: "geogym5-mittelgebirge",
	picture: blocks,
	explore: {
		kind: "slide",
		from: "ganz früher",
		to: "heute",
		label: "Zeit",
		stops: [
			"Die Gesteinsschichten liegen noch *ganz* und eben da.",
			"Spannung in der Erdkruste: Sie *zerbricht* in Schollen.",
			"Zwei Schollen heben sich: *Horst*. Eine sinkt: *Graben*.",
			"*Heute*: Vogesen und Schwarzwald, dazwischen der *Oberrheingraben*.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Was passiert, wenn die Erdkruste *zerbricht*? Spul die Zeit vor!",
	found: "Gehoben: *Horst*. Abgesenkt: *Graben*. So entsteht ein *Bruchschollengebirge*.",
	pieces: [
		{
			title: "Bruchschollengebirge",
			text: "Auch der *Harz* ist eine gehobene Scholle. Der *Bayerische Wald* ist der Rest eines uralten Gebirges aus *Granit und Gneis*: abgetragen und später wieder gehoben.",
			look: "2",
		},
		{
			title: "Schichtstufen",
			text: "In Franken liegen *harte* und *weiche* Schichten schräg übereinander. Weicher *Ton* wird schneller abgetragen, harter *Kalkstein* langsamer. Er bleibt als *Stufe* stehen.",
			picture: cuesta,
			look: "2",
		},
		{
			title: "Die Fränkische Alb",
			text: "Sie ist Bayerns markanteste *Schichtstufe*: vorne *steil*, hinten *flach*. Der *Naturpark Altmühltal* schützt dort die Landschaft.",
			picture: cuesta,
			look: "namen",
		},
	],
	rounds: [
		tune(
			"Regen auf die Stufe",
			"Lass Regen und Bäche lange arbeiten.",
			[{ id: "z", label: "Zeit", stops: ["früher", "später", "viel später"], slider: true }],
			[0],
			([z]) => ["Der weiche Ton unten wird *zuerst* abgetragen.", "Ohne Halt bricht oben der harte Kalkstein *nach*.", "Die Stufe ist weit nach hinten *gewandert*, aber immer noch steil."][z],
			[
				["Die Stufe soll ein Stück zurückwandern.", ([z]) => z === 1, "Lass etwas Zeit vergehen."],
				["Lass sie so weit wandern, bis du beide Gesteine lesen kannst.", ([z]) => z === 2, "Lass noch mehr Zeit vergehen."],
			],
			"Weich verliert, hart bleibt stehen!",
			{ picture: cuesta, look: ([z]) => String(z) },
		),
		place(
			"boxes",
			"Bruch oder Stufe?",
			"Wie ist es entstanden?",
			[["b", "Bruchschollengebirge", "earth"], ["s", "Schichtstufenland", "sun"]],
			[
				["Die Kruste zerbricht in Schollen.", "b", "Bruch steckt schon im Namen."],
				["Schwarzwald und Vogesen", "b", "Dazwischen liegt ein Graben."],
				["Harz", "b", "Er ist eine gehobene Scholle."],
				["Fränkische Alb", "s", "Sie hat vorne einen steilen Rand aus Kalkstein."],
				["Weicher Ton wird schneller abgetragen.", "s", "Hier geht es um hart und weich."],
				["steiler Anstieg, flache Rückseite", "s", "So sieht eine Stufe aus."],
			],
			"Zwei Wege zum Mittelgebirge!",
		),
		mark(
			"notes",
			"Alpen und Fränkische Alb",
			"Vergleiche die beiden. Welche Sätze *stimmen*?",
			[
				["Beide bestehen zum Teil aus Kalkstein aus einem Meer.", "In beiden findet man Fossilien.", true],
				["Die Alpen wurden gefaltet, die Alb nicht.", "Die Schichten der Alb liegen nur schräg.", true],
				["Die Alb wurde vor allem durch Abtragung geformt.", "Weiche Schichten verschwanden schneller.", true],
				["Die Alb ist höher als die Alpen.", "Mittelgebirge sind viel niedriger."],
				["Beide sind Vulkane.", "Keines der beiden Gebirge ist ein Vulkan."],
			],
			"Verglichen wie ein Profi!",
		),
	],
	tip: "Welche Schicht verschwand zuerst: der Ton oder der Kalkstein?",
	slips: ["Hier war kein Vulkan am Werk.", "Gletscher schieben Moränen auf, keine Schichtstufen."],
	practice: {
		1: [
			choice("c1", "Wie heißt eine *abgesenkte* Scholle?", "Graben", [["Horst", "So heißt die gehobene."], ["Grat", "Das ist eine scharfe Kante im Hochgebirge."]], "Der Oberrheingraben ist ein Beispiel.", "Der Rhein fließt darin."),
			tap("t1", "Welche Gesteine sind hier *hart*?", ["Kalkstein", "Ton", "Granit"], [0, 2], "Ton ist weich und wird schnell abgetragen.", "Eines kannst du kneten."),
		],
		2: [
			choice("c2", "Alle Schichten wären gleich weich. Was wäre anders?", "Es gäbe keine steile Stufe.", [["Die Stufe wäre höher.", "Eine Stufe braucht eine harte Schicht."], ["Ein Vulkan würde entstehen.", "Damit hat die Härte nichts zu tun."]], "Die Stufe bleibt nur stehen, weil eine Schicht härter ist."),
			choice("c3", "Du fährst von Nürnberg nach Osten und plötzlich steil bergauf. Warum?", "Dort steigt die Fränkische Alb an.", [["Dort beginnen die Alpen.", "Die Alpen liegen weit im Süden."], ["Dort liegt der Oberrheingraben.", "Der liegt im Westen Deutschlands."]], "Das ist der steile Rand der Schichtstufe."),
			type("w1", "Wie heißt eine gehobene Scholle?", ["Horst", "ein Horst"], "Horst oben, Graben unten."),
		],
	},
	jobs: ["Erkläre, wie ein Horst und ein Graben entstehen.", "Vergleiche, wie die Fränkische Alb und die Alpen entstanden sind."],
	starts: ["Die Erdkruste …", "Gehobene Schollen …", "Bei einer Schichtstufe …"],
	topic: "Zerbrochene Schollen, steile Stufen",
	note: "Zwei Horste, dazwischen der Rheingraben.",
};

const wild: StudioLesson = {
	id: "geogym5-nationalpark",
	picture: parks,
	explore: {
		kind: "tune",
		controls: [{ id: "t", label: "Zeit", stops: ["nach dem Borkenkäfer", "Jahre später"] }],
		start: [0],
		look: ([t]) => `g0 t${t}`,
		read: ([t]) => ["Viele Fichten sind *abgestorben*. Niemand räumt sie weg.", "Zwischen dem *Totholz* wächst von selbst ein *junger Wald*."][t],
		goal: ([t]) => t === 1,
	},
	finalLook: "g0 t1",
	hook: "Der *Borkenkäfer* war hier. Lass im Nationalpark die *Zeit* laufen!",
	found: "Niemand hat aufgeräumt oder gepflanzt. „*Natur Natur sein lassen*“ ist die Idee des Nationalparks.",
	pieces: [
		{
			title: "Der älteste Nationalpark",
			text: "Der *Nationalpark Bayerischer Wald* wurde *1970* gegründet: der erste in Deutschland. Er grenzt an den Nationalpark *Šumava* in *Tschechien*. Zusammen schützen sie einen riesigen Wald.",
			picture: parkMap,
			look: "namen",
		},
		{
			title: "Totholz lebt",
			text: "Tote Bäume bleiben liegen. *Pilze, Käfer und Spechte* brauchen sie. Nach Sturm und Käferbefall wuchs ein junger, *artenreicher* Wald nach.",
			look: "g0 t0",
		},
		{
			title: "Zonen für Natur und Mensch",
			text: "In der *Naturzone* greift der Mensch nicht ein. Im *Randbereich* wird noch gepflegt, um Nachbarwälder vor dem *Borkenkäfer* zu schützen. Für Gäste gibt es *Wege* und *Infozentren*.",
			picture: zones,
			look: "namen",
		},
	],
	rounds: [
		spot(
			"Lies den Parkplan",
			"Wo gilt was? Tippe auf die passende Stelle.",
			"0",
			[["natur", ...ZONES.natur, "große dunkelgrüne Fläche in der Mitte", 60], ["rand", ...ZONES.rand, "hellgrüner Rand außen", 36], ["weg", ...ZONES.weg, "gestrichelte weiße Linie", 30], ["info", ...ZONES.info, "Haus mit einem i", 42]],
			[
				["Hier greift der Mensch gar nicht ein.", "natur", "Suche die größte Fläche im Inneren."],
				["Hier darf man noch gegen den Borkenkäfer pflegen.", "rand", "Suche den Streifen am Rand."],
				["Hier dürfen Gäste laufen.", "weg", "Suche eine gestrichelte Linie."],
				["Hier bekommst du Auskunft.", "info", "Suche das i."],
			],
			"Du kennst die Regeln im Park!",
			zones,
		),
		place(
			"boxes",
			"Schützt oder stört?",
			"Was tut der Natur im Nationalpark gut?",
			[["s", "schützt", "land"], ["x", "stört", "fire"]],
			[
				["Umgestürzte Bäume bleiben liegen.", "s", "Sie sind Lebensraum."],
				["Gäste bleiben auf markierten Wegen.", "s", "So haben Tiere ihre Ruhe."],
				["Hunde laufen an der Leine.", "s", "So wird kein Wild gejagt."],
				["Jemand macht im Wald ein Lagerfeuer.", "x", "Der Wald kann brennen."],
				["Nach dem Picknick bleibt Müll liegen.", "x", "Tiere können ihn fressen."],
			],
			"So sind alle gern gesehen!",
		),
		talk(
			"Ärger am Waldrand",
			"Herrn Brandl gehört Wald neben dem Park. Antworte fair.",
			"mayor",
			"kian",
			[
				["Eure Borkenkäfer fressen meine Fichten!", [["Das verstehe ich. Darum wird am Rand befallenes Holz weggeräumt.", "", true], ["Das ist uns egal.", "Seine Sorge ist berechtigt."], ["Käfer fressen keine Fichten.", "Der Borkenkäfer befällt vor allem Fichten."]]],
				["Warum räumt ihr nicht den ganzen Park auf?", [["Innen soll sich die Natur selbst entwickeln.", "", true], ["Weil wir zu faul sind.", "Es ist Absicht, keine Faulheit."], ["Das machen wir nächste Woche.", "Dann wäre es keine Naturzone mehr."]]],
				["Und das tote Holz? Schade darum!", [["Darin leben Käfer, Pilze und Spechte.", "", true], ["Das verkaufen wir später.", "Im Nationalpark wird es nicht verkauft."], ["Stimmt, tot ist tot.", "Totholz steckt voller Leben."]]],
			],
			"So habe ich das noch nie gesehen.",
			"Beide Seiten gehört: So geht eine Lösung!",
		),
	],
	tip: "„Natur Natur sein lassen“: Was heißt das für die Säge?",
	slips: ["Holz ernten wäre ein Eingriff.", "Ein Skigebiet wäre ein großer Eingriff."],
	practice: {
		1: [
			type("w1", "In welchem Jahr wurde der Nationalpark Bayerischer Wald gegründet?", ["1970"], "Er war der erste Nationalpark Deutschlands.", "Es war im Jahr 19…0, vor mehr als 50 Jahren."),
			tap("t1", "Wer braucht *Totholz*?", ["Pilze", "Käfer", "Spechte", "Seehunde"], [0, 1, 2], "Seehunde leben im Wattenmeer.", "Wer lebt im Wald?"),
		],
		2: [
			choice("c2", "Warum darf im Randbereich noch gepflegt werden?", "um Nachbarwälder vor dem Borkenkäfer zu schützen", [["damit es ordentlicher aussieht", "Ordnung ist nicht das Ziel."], ["um dort Holz zu verkaufen", "Darum geht es im Nationalpark nicht."]], "So nimmt der Park Rücksicht auf seine Nachbarn."),
			choice("c3", "Leonie will im Wald eine Abkürzung nehmen. Was sagst du?", "Bleib auf dem Weg, sonst störst du Tiere.", [["Geh ruhig, es sieht ja niemand.", "Die Tiere merken es."], ["Renn, dann geht es schneller.", "Das erschreckt das Wild noch mehr."]], "Markierte Wege schützen die Natur ringsum."),
			tap("t2", "Was passt zum Satz *„Natur Natur sein lassen“*?", ["Totholz liegen lassen", "Bäume in Reihen pflanzen", "jungen Wald von selbst wachsen lassen"], [0, 2], "In der Naturzone greift niemand ein."),
		],
	},
	jobs: ["Warum bleiben im Nationalpark Bayerischer Wald tote Bäume liegen?", "„Eure Käfer fressen meine Fichten.“ Stelle beide Seiten dar und schlage etwas vor."],
	starts: ["Der Nationalpark will …", "Der Nachbar sorgt sich, weil …", "Beiden hilft …"],
	topic: "Natur Natur sein lassen",
	note: "Aus Totholz wächst von selbst ein neuer Wald.",
};

const shores: StudioLesson = {
	id: "geogym5-kueste",
	picture: coast,
	explore: {
		kind: "choose",
		options: COASTS.map(([, name, lon, lat], i) => ({
			text: ["Kieler Förde", "Boddenküste", "Kreidefelsen auf Rügen", "Wattenmeer"][i],
			say: [
				"*Förde*: eine Gletscherrinne, die das Meer gefüllt hat.",
				"*Bodden*: flache, verzweigte Buchten hinter schmalem Land.",
				"*Kliff*: Wellen nagen an einer steilen Wand.",
				"*Watt*: Zweimal am Tag fällt der Meeresboden trocken.",
			][i],
			at: [...onCoast(lon, lat), name === "Kliff" ? 36 : 40] as [number, number, number],
		})),
	},
	finalLook: "0",
	hook: "Vier Punkte, vier ganz verschiedene Küsten. Besuche *alle*!",
	found: "Nach der *Eiszeit* stieg der *Meeresspiegel* und überflutete das Land. Je nach Landschaft entstand eine *andere Küste*.",
	pieces: [
		{
			title: "Als das Eis schmolz",
			text: "Das *Meer* stieg um viele Meter. An der *Ostsee* füllte es Rinnen und Mulden der Gletscher: *Förden* und *Bodden*. Dort gibt es fast *keine Gezeiten*.",
			look: "1",
		},
		{
			title: "Kliff, Haken, Nehrung",
			text: "Wellen unterspülen die *Steilküste*, das *Kliff* bricht ab. *Strömung* trägt den Sand weiter und lagert ihn ab: als *Haken*, später als *Nehrung* vor einer Bucht.",
			picture: cliff,
			look: "3",
		},
		{
			title: "Nordsee mit Gezeiten",
			text: "An der *Nordsee* steigt und fällt das Wasser *zweimal am Tag*. So entstand das *Wattenmeer*. Davor liegen die *Ost- und Nordfriesischen Inseln*.",
			look: "4",
		},
	],
	rounds: [
		tune(
			"Wohin wandert das Kliff?",
			"Lass Wellen und Strömung lange arbeiten.",
			[{ id: "z", label: "Zeit", stops: ["jetzt", "nach einem Sturm", "später", "viel später", "sehr viel später"], slider: true }],
			[0],
			([z]) => ["Wellen *unterspülen* das Kliff.", "Ein Stück *bricht ab* und zerfällt.", "Die *Strömung* trägt Sand an der Küste entlang.", "Der Sand ragt als *Haken* ins Wasser.", "Die *Nehrung* schließt die Bucht fast ab."][z],
			[
				["Ein Stück Kliff stürzt ab.", ([z]) => z === 1, "Das passiert oft nach einem Sturm."],
				["Ein Haken aus Sand ragt ins Wasser.", ([z]) => z === 3, "Die Bucht ist noch halb offen."],
				["Eine Nehrung trennt die Bucht vom Meer.", ([z]) => z === 4, "Lass noch mehr Zeit vergehen."],
			],
			"Was hier fehlt, liegt jetzt dort!",
			{ picture: cliff, look: ([z]) => String(z) },
		),
		place(
			"boxes",
			"Nordsee oder Ostsee?",
			"Zu welcher Küste gehört das?",
			[["n", "Nordsee", "map"], ["o", "Ostsee", "water"]],
			[
				["Zweimal am Tag fällt das Watt trocken.", "n", "Nur dort gibt es starke Gezeiten."],
				["Ost- und Nordfriesische Inseln", "n", "Sie liegen vor dem Wattenmeer."],
				["Halligen: kleine Inseln, die bei Sturmflut überflutet werden", "n", "Sie liegen im Wattenmeer."],
				["Kieler Förde", "o", "Das Meer füllte eine Gletscherrinne."],
				["Bodden in Mecklenburg-Vorpommern", "o", "Das Land liegt im Nordosten."],
				["Kreidefelsen auf Rügen", "o", "Rügen liegt im Nordosten."],
			],
			"Zwei Meere, zwei Gesichter!",
		),
		place(
			"steps",
			"Wie eine Förde entstand",
			"Bringe die Schritte in die richtige Reihenfolge.",
			[["1", "1.", "plain"], ["2", "2.", "sun"], ["3", "3.", "water"], ["4", "4.", "map"]],
			[
				["Ein Gletscher schürft eine lange Rinne aus.", "1", "Am Anfang war es eiskalt."],
				["Es wird wärmer, das Eis schmilzt.", "2", "Danach ist die Rinne frei."],
				["Der Meeresspiegel steigt, Wasser füllt die Rinne.", "3", "Das Schmelzwasser landet im Meer."],
				["Heute fahren Schiffe tief ins Land bis Kiel.", "4", "Das ist die Gegenwart."],
			],
			"Aus Eis wurde ein Hafen!",
		),
	],
	tip: "Was lag während der Eiszeit in dieser Rinne?",
	slips: ["Förden sind Rinnen von Gletschern, nicht von Flüssen.", "Die Förde ist viel älter als der Hafen."],
	practice: {
		1: [
			choice("c1", "Was ist ein *Kliff*?", "eine steile Küstenwand", [["eine flache Bucht", "Das ist eher ein Bodden."], ["eine Sandbank im Watt", "Ein Kliff ragt steil auf."]], "Die Kreidefelsen auf Rügen sind ein Beispiel.", "Denk an den weißen Felsen."),
			tap("t1", "Welche Küstenformen gibt es an der *Ostsee*?", ["Förde", "Bodden", "Wattenmeer", "Nehrung"], [0, 1, 3], "Das Wattenmeer liegt an der Nordsee.", "Eine braucht Ebbe und Flut."),
		],
		2: [
			choice("c2", "Auf Rügen bricht ein Stück Kliff ab. Wo landet der Sand am Ende oft?", "an einem Haken oder einer Nehrung", [["wieder oben auf dem Kliff", "Bergauf trägt ihn keine Strömung."], ["in den Alpen", "Die Strömung läuft an der Küste entlang."]], "Strömungen tragen den Sand an der Küste entlang."),
			choice("c3", "Warum gibt es an der Ostsee kein großes Wattenmeer?", "Dort gibt es fast keine Gezeiten.", [["Dort ist kein Sand.", "Sandstrände gibt es dort viele."], ["Dort ist es zu kalt.", "Mit der Temperatur hat es nichts zu tun."]], "Ohne Ebbe fällt der Meeresboden nicht trocken."),
			type("w1", "Was stieg nach der Eiszeit um viele Meter an und formte unsere Küsten?", ["Meeresspiegel", "der Meeresspiegel", "das Meer", "Meer"], "Das Schmelzwasser der Gletscher ließ ihn steigen."),
		],
	},
	jobs: ["Vergleiche die Küsten von Nordsee und Ostsee in drei Punkten.", "Ein Kliff auf Rügen bricht ab. Wie geschieht das, und wohin wandert das Material?"],
	starts: ["An der Nordsee …", "An der Ostsee …", "Die Wellen …"],
	topic: "Vier Gesichter der deutschen Küste",
	note: "Förde, Bodden, Kliff und Watt: alle besucht.",
};

const FRONT: Control = { id: "v", label: "Vor dem Deich", stops: ["offenes Wasser", "Vorland"] };
const tides: StudioLesson = {
	id: "geogym5-wattenmeer",
	picture: tide,
	explore: {
		kind: "slide",
		from: "0 Uhr",
		to: "12:25 Uhr",
		label: "Uhrzeit",
		stops: [
			"*Hochwasser*: Boote schwimmen dicht am Land.",
			"*Ebbe*: Das Wasser fällt.",
			"*Niedrigwasser*: Der Meeresboden liegt frei. Zeit für eine Wattwanderung mit Führung!",
			"*Flut*: Das Wasser kommt zurück.",
			"Wieder *Hochwasser*, nach etwa *12 Stunden und 25 Minuten*.",
		],
		goal: 4,
	},
	finalLook: "2",
	hook: "Wann könnt ihr auf dem *Meeresboden* spazieren gehen? Dreh an der Uhr!",
	found: "Zweimal am Tag kommt das Meer, zweimal geht es. Das sind die *Gezeiten*.",
	pieces: [
		{
			title: "Der Mond zieht",
			text: "Vor allem die *Anziehungskraft des Mondes* bewegt das Wasser. Der Unterschied zwischen Hoch- und Niedrigwasser heißt *Tidenhub*: an der Nordsee meist *2 bis 4 m*.",
			picture: moonPull,
			look: "0",
		},
		{
			title: "Leben im Watt",
			text: "*Wattwürmer, Muscheln und Krebse* ernähren Millionen *Zugvögel*. Seit 2009 ist das Watt *UNESCO-Weltnaturerbe*. Bedroht ist es durch *Müll, Öl, Fischerei* und den *Anstieg des Meeresspiegels*.",
			picture: parks,
			look: "g1 t0",
		},
		{
			title: "Küstenschutz",
			text: "*1962* brachen bei einer *Sturmflut* in Hamburg Deiche, über 300 Menschen starben. Heute sind die Deiche höher. Das *Vorland* bremst Wellen, auf Sylt wird *Sand* aufgespült.",
			picture: surge,
			look: "d1 s1 v1",
		},
	],
	rounds: [
		tune(
			"Schütze die Marsch",
			"Die Sturmflut läuft schon! Die Marsch ist das flache Land hinter dem Deich.",
			[DIKE, FRONT],
			[0, 0],
			([d, v]) =>
				d === 0
					? "Der Deich ist *zu niedrig*. Das Wasser läuft in die Marsch."
					: v
						? "Das Vorland *bremst* die Wellen. Am Deich kommt weniger Kraft an."
						: "Der Deich hält. Aber die Wellen schlagen *mit voller Kraft* dagegen.",
			[
				["Halte die Höfe trocken.", ([d]) => d === 1, "Das Wasser steht höher als der niedrige Deich."],
				["Nimm den Wellen ihre Kraft.", ([d, v]) => d === 1 && v === 1, "Etwas vor dem Deich kann sie bremsen."],
			],
			"Deich und Vorland arbeiten zusammen!",
			{ picture: surge, look: ([d, v]) => `d${d} s1 v${v}` },
		),
		place(
			"boxes",
			"Gefahr oder Schutz?",
			"Was bedroht das Watt und die Küste, was schützt sie?",
			[["g", "Gefahr", "fire"], ["s", "Schutz", "land"]],
			[
				["Plastikmüll von Schiffen", "g", "Tiere fressen ihn."],
				["Ein Tanker verliert Öl.", "g", "Öl verklebt das Gefieder der Vögel."],
				["Der Meeresspiegel steigt.", "g", "Das Watt könnte dauerhaft überflutet werden."],
				["Nationalparks mit Ruhezonen", "s", "Dort bleiben Tiere ungestört."],
				["ein hoher Deich mit flacher Seeseite", "s", "Er hält das Wasser vom Land fern."],
				["Wattführer erklären die Regeln.", "s", "So machen Gäste weniger falsch."],
			],
			"Du kennst beide Seiten!",
		),
		mark(
			"notes",
			"Ferienpark am Watt?",
			"Eine Gemeinde plant einen Ferienpark direkt am Rand des Nationalparks. Welche Gründe sprechen *dagegen*?",
			[
				["Lärm stört rastende Zugvögel.", "Sie brauchen Ruhe zum Fressen.", true],
				["Vor dem Deich ist es bei Sturmflut gefährlich.", "Dort schützt nichts vor dem Wasser.", true],
				["Bebautes Vorland bremst keine Wellen mehr.", "Es fehlt dem Küstenschutz.", true],
				["Ein Ferienpark bringt Arbeitsplätze.", "Das ist ein Grund dafür."],
				["Im Watt gibt es keine Tiere.", "Im Watt leben unzählige Tiere."],
			],
			"Gut abgewogen!",
		),
	],
	tip: "Wie spät war es beim zweiten Hochwasser?",
	slips: ["In einem Monat gibt es fast 60-mal Hochwasser.", "Dann gäbe es nur einmal am Tag Hochwasser."],
	practice: {
		1: [
			choice("c1", "Wie heißt es, wenn das Wasser *fällt*?", "Ebbe", [["Flut", "Bei Flut steigt es."], ["Sturmflut", "Da drückt Sturm das Wasser hoch."]], "Ebbe: Das Wasser fällt. Flut: Es steigt.", "Danach liegt der Boden frei."),
			type("w1", "Hochwasser 5 m, Niedrigwasser 2 m am selben Pegel: Wie groß ist der Tidenhub in Metern?", ["3", "3 m", "drei"], "5 m − 2 m = 3 m.", "Berechne den Unterschied."),
		],
		2: [
			choice("c2", "Um 8 Uhr war Hochwasser. Wann ist ungefähr das nächste?", "gegen 20:25 Uhr", [["gegen 14 Uhr", "Da ist ungefähr Niedrigwasser."], ["erst morgen um 8 Uhr", "Es gibt zweimal am Tag Hochwasser."]], "8 Uhr plus 12 Stunden und 25 Minuten."),
			choice("c3", "Du willst ins Watt. Was ist am wichtigsten?", "die Zeiten kennen und mit Führung gehen", [["schnell laufen können", "Das Wasser füllt die Rinnen oft schneller, als du läufst."], ["bei Flut losgehen", "Dann kommt das Wasser zurück."]], "Die Flut kann den Rückweg abschneiden."),
			tap("t1", "Was lebt im *Watt* oder rastet dort?", ["Wattwurm", "Muschel", "Specht", "Zugvogel"], [0, 1, 3], "Spechte leben im Wald."),
		],
	},
	jobs: ["Erkläre die Gezeiten und ihre Bedeutung für das Wattenmeer.", "Ein Ferienpark am Rand des Nationalparks? Beurteile für Küste und Natur."],
	starts: ["Bei Ebbe …", "Der Mond …", "Für die Zugvögel …"],
	topic: "Spazieren auf dem Meeresboden",
	note: "Niedrigwasser: Wir laufen über den Meeresboden!",
};

export const NATURE: StudioLesson[] = [four, drops, draw, both, stone, mountains, ice, visit, danger, broken, wild, shores, tides];
