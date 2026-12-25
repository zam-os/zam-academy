// Lernbereich 5: Germany and Bavaria, from the coast to the Alps.
import { FIND, FARMED, onBavaria, onGermany, bavaria, blank, germany, landscapes, levels, MIDDLE, parkMap, parks, REGIONS, relief, rivers, seven, themes, URBAN } from "../scenes/home";
import type { Control, StudioLesson } from "../types";
import { choice, mark, place, spot, tap, type } from "./make";

const country: StudioLesson = {
	id: "geo-deutschland",
	picture: germany,
	explore: {
		kind: "slide",
		from: "Berlin",
		to: "München",
		label: "Zugfahrt durch Deutschland",
		stops: [
			"Abfahrt in *Berlin*. Berlin ist Hauptstadt und zugleich ein *Bundesland*.",
			"Durch Brandenburg nach *Halle* in Sachsen-Anhalt, *südwestlich* von Berlin.",
			"*Erfurt*: Das ist die Landeshauptstadt von *Thüringen*.",
			"*Nürnberg*: Jetzt bist du in *Bayern*.",
			"Ankunft in *München*, der Landeshauptstadt Bayerns.",
		],
		goal: 4,
	},
	finalLook: "4",
	hook: "Steig in den Zug von *Berlin* nach *München*! Durch welche Länder fährst du?",
	found: "Berlin, Brandenburg, Sachsen-Anhalt, Thüringen, Bayern: *fünf Bundesländer*. Und fast immer ging es nach *Süden*.",
	pieces: [
		{
			title: "16 Bundesländer",
			text: "Deutschland besteht aus *16 Bundesländern*. *Berlin* ist *Bundeshauptstadt* und selbst ein Bundesland. *Bayern* liegt im *Südosten*. Seine *Landeshauptstadt* ist München.",
			look: "laender",
		},
		{
			title: "Lage beschreiben",
			text: "Nimm *Himmelsrichtungen*: Berlin liegt *nordöstlich* von München. Bayern liegt *südlich* von Thüringen und Sachsen. Im Norden grenzt Deutschland an *Nordsee und Ostsee*.",
			look: "0",
		},
		{
			title: "Flüsse kennen keine Grenzen",
			text: "Ländergrenzen haben *Menschen* festgelegt. *Flüsse und Gebirge* gehen einfach darüber hinweg. Eine *politische* und eine *physische* Karte beantworten also verschiedene Fragen.",
			look: "natur",
		},
	],
	rounds: [
		spot(
			"Deutschland ohne Namen",
			"Norden ist oben. Tippe auf den gesuchten Ort.",
			"0",
			[
				["berlin", ...onGermany(...FIND.berlin), "roter Punkt im Nordosten", 22],
				["muenchen", ...onGermany(...FIND.muenchen), "roter Punkt weit im Süden", 22],
				["hamburg", ...onGermany(...FIND.hamburg), "roter Punkt im Norden", 22],
				["bayern", ...onGermany(...FIND.bayern), "großes lila Land im Südosten", 26],
				["nordsee", ...onGermany(...FIND.nordsee), "Meer links oben", 26],
				["ostsee", ...onGermany(...FIND.ostsee), "Meer rechts oben", 22],
			],
			[
				["Bayern", "bayern", "Bayern liegt im Südosten und ist sehr groß."],
				["München", "muenchen", "München liegt im Süden von Bayern."],
				["Berlin", "berlin", "Berlin liegt nordöstlich von München."],
				["Nordsee", "nordsee", "Die Nordsee liegt im Nordwesten."],
				["Ostsee", "ostsee", "Die Ostsee liegt im Nordosten."],
			],
			"Du kennst dich in Deutschland aus!",
			blank,
		),
		place(
			"boxes",
			"Berlin, München oder Bayern?",
			"Was passt wozu? Ordne zu.",
			[["b", "Berlin", "fire"], ["m", "München", "water"], ["y", "Bayern", "people"]],
			[
				["Hauptstadt von ganz Deutschland", "b", "Dort arbeitet die Bundesregierung."],
				["Stadt und Bundesland zugleich", "b", "Es gibt drei solche Stadtstaaten. Einer ist die Bundeshauptstadt."],
				["Landeshauptstadt Bayerns", "m", "Bayern ist das Land. Gesucht ist seine Hauptstadt."],
				["Ziel deiner Zugfahrt an der Isar", "m", "Wo bist du ausgestiegen?"],
				["Bundesland im Südosten", "y", "Gesucht ist ein Land, keine Stadt."],
				["Bundesland mit Nürnberg und Augsburg", "y", "Beide Städte liegen südlich von Thüringen."],
			],
			"Stadt, Land und Funktion auseinandergehalten!",
		),
		place(
			"steps",
			"Deutschland aus dem Kopf zeichnen",
			"In welcher Reihenfolge klappt die Skizze am besten?",
			[["1", "1.", "map"], ["2", "2.", "water"], ["3", "3.", "people"], ["4", "4.", "land"]],
			[
				["groben Umriss zeichnen", "1", "Ohne Umriss weißt du nicht, wohin."],
				["Nordsee und Ostsee eintragen", "2", "Die Meere zeigen dir, wo Norden ist."],
				["Bayern, Berlin, München einsetzen", "3", "Jetzt kommen die Orte."],
				["mit dem Atlas prüfen und verbessern", "4", "Geprüft wird am Schluss."],
			],
			"Probiere es gleich auf Papier aus!",
		),
	],
	tip: "Sieben sind es nur in Bayern, und zwar die Regierungsbezirke.",
	slips: ["Sieben Regierungsbezirke hat Bayern.", "27 Staaten hat die Europäische Union."],
	practice: {
		1: [
			choice("c1", "Wo in Deutschland liegt Bayern?", "im Südosten", [["im Nordwesten", "Dort liegt die Nordseeküste."], ["im Nordosten", "Dort liegt die Ostseeküste."]], "Bayern grenzt an Österreich und Tschechien.", "Denk an das Ende deiner Zugfahrt."),
			tap("t1", "Welche *Meere* grenzen an Deutschland?", ["Nordsee", "Mittelmeer", "Ostsee"], [0, 2], "Das Mittelmeer liegt südlich der Alpen, in Südeuropa.", "Zwei tragen eine Himmelsrichtung im Namen."),
		],
		2: [
			type("w1", "Berlin liegt nordöstlich von München. In welcher Richtung liegt dann München von Berlin aus?", ["Südwesten", "südwestlich", "im Südwesten", "Südwest"], "Die Gegenrichtung von Nordosten ist Südwesten."),
			choice("c2", "Der Main fließt durch mehrere Bundesländer. Was zeigt das?", "Natürliche und politische Gliederung sind verschieden.", [["Der Main ist eine Ländergrenze.", "Er fließt über Grenzen hinweg."], ["Die Karte ist falsch.", "Flüsse halten sich nicht an Grenzen."]], "Grenzen legen Menschen fest, den Flusslauf die Natur."),
			tap("t2", "Was gilt für *Berlin*?", ["Es ist Bundeshauptstadt.", "Es ist ein Bundesland.", "Es liegt in Bayern."], [0, 1], "Berlin hat zwei politische Aufgaben zugleich."),
		],
	},
	jobs: ["Beschreibe die Lage Bayerns. Welche Aufgaben haben Berlin und München?", "Zeichne Deutschland aus dem Kopf. Prüfe drei Lagen im Atlas und schreibe auf, was du verbesserst."],
	starts: ["Bayern liegt im …", "Berlin ist …", "München ist …"],
	topic: "Deutschland, seine Länder und ihre Lage",
	note: "Von Berlin nach München geht es nach Süden.",
};

const districts: StudioLesson = {
	id: "geo-bayern",
	picture: bavaria,
	explore: {
		kind: "choose",
		options: [
			{ text: "Unterfranken", say: "Regierungssitz ist *Würzburg* am Main." },
			{ text: "Oberfranken", say: "Regierungssitz ist *Bayreuth*." },
			{ text: "Mittelfranken", say: "Regierungssitz ist *Ansbach*, nicht das größere Nürnberg!" },
			{ text: "Oberpfalz", say: "Regierungssitz ist *Regensburg* an der Donau." },
			{ text: "Niederbayern", say: "Regierungssitz ist *Landshut* an der Isar." },
			{ text: "Oberbayern", say: "Regierungssitz ist *München* an der Isar." },
			{ text: "Schwaben", say: "Regierungssitz ist *Augsburg* am Lech." },
		],
	},
	finalLook: "4",
	hook: "Bayern hat sieben Teile. Tippe alle an! In welchem wohnst *du*?",
	found: "Sieben *Regierungsbezirke*, sieben *Regierungssitze*. Nicht immer ist es die größte Stadt.",
	pieces: [
		{
			title: "Sieben Regierungsbezirke",
			text: "Jeder *Regierungsbezirk* hat einen *Regierungssitz*. *München* gehört zu Oberbayern, *Regensburg* zur Oberpfalz, *Würzburg* zu Unterfranken.",
			look: "6",
		},
		{
			title: "Donau, Main und ihre Flüsse",
			text: "Die *Donau* fließt meist nach *Osten*. *Iller, Lech, Isar und Inn* kommen von Süden dazu. Der *Main* fließt zum *Rhein* und weiter Richtung Nordsee.",
			look: "namen",
			picture: rivers,
		},
		{
			title: "Kiste in der Kiste",
			text: "Deine *Gemeinde* liegt meist in einem *Landkreis*, der Landkreis in einem *Regierungsbezirk*. Größere Städte sind oft *kreisfrei*. Flüsse sind *nicht* automatisch Grenzen.",
			look: "0",
			picture: levels,
		},
	],
	rounds: [
		spot(
			"Finde den Bezirk",
			"Die Karte hat keine Namen mehr. Tippe auf den Bezirk.",
			"0",
			(["ufr", "ofr", "mfr", "opf", "ndb", "obb", "schw"] as const).map((id, i) => {
				const [x, y] = onBavaria(...MIDDLE[id]);
				return [id, x, y, ["roter Bezirk ganz im Nordwesten", "gelber Bezirk im Norden", "grüner Bezirk westlich der Mitte", "lila Bezirk im Osten", "türkiser Bezirk im Südosten", "blauer Bezirk im Süden", "rosa Bezirk im Südwesten"][i], 24] as [string, number, number, string, number];
			}),
			[
				["Schwaben mit Augsburg", "schw", "Schwaben liegt im Südwesten."],
				["Unterfranken mit Würzburg", "ufr", "Unterfranken liegt im Nordwesten."],
				["Niederbayern mit Landshut", "ndb", "Niederbayern liegt im Südosten an der Donau."],
				["Oberfranken mit Bayreuth", "ofr", "Oberfranken liegt im Norden."],
				["Oberpfalz mit Regensburg", "opf", "Die Oberpfalz grenzt im Osten an Tschechien."],
			],
			"Bayern im Kopf, ganz ohne Namen!",
			seven,
		),
		spot(
			"Welcher Fluss ist das?",
			"Tippe auf den gesuchten Fluss.",
			"0",
			[
				["main", ...onBavaria(10.23, 50.0), "Fluss mit vielen Kurven im Norden", 24],
				["donau", ...onBavaria(11.7, 48.84), "langer Fluss quer durch die Mitte", 24],
				["lech", ...onBavaria(10.86, 47.95), "Fluss von Süden, zweiter von links", 20],
				["isar", ...onBavaria(12.12, 48.52), "Fluss von Süden, durch München", 22],
				["inn", ...onBavaria(12.25, 48.12), "Fluss ganz im Südosten", 22],
			],
			[
				["Die Donau: von Westen nach Osten", "donau", "Suche den blauen Strich quer durch die Mitte Bayerns."],
				["Der Main bei Würzburg", "main", "Der Main schlängelt sich durch den Norden."],
				["Die Isar: Sie fließt durch München.", "isar", "Suche den Fluss, an dem der Punkt von München liegt."],
				["Der Inn im Südosten", "inn", "Er kommt aus Österreich und liegt weiter rechts als die Isar."],
			],
			"Flüsse helfen dir bei der Orientierung!",
			rivers,
		),
		place(
			"boxes",
			"Am Wasser oder im Amt?",
			"Ordne die Aussagen zu.",
			[["d", "Donau", "water"], ["m", "Main", "map"], ["r", "Regierungssitz", "people"]],
			[
				["An diesem Fluss liegt Regensburg.", "d", "Dieser Fluss läuft quer durch Bayern nach Osten."],
				["Hier münden Isar und Inn.", "d", "Beide kommen aus dem Süden."],
				["An diesem Fluss liegt Würzburg.", "m", "Würzburg liegt in Unterfranken."],
				["Er mündet in den Rhein.", "m", "Die Donau fließt nach Osten, dieser Fluss nach Westen."],
				["Für Mittelfranken ist das Ansbach.", "r", "Hier geht es um Verwaltung."],
				["Für Niederbayern ist das Landshut.", "r", "Hier geht es um Verwaltung."],
			],
			"Flussnetz und Verwaltung: zwei Ordnungen!",
		),
	],
	tip: "Du hast vorhin jeden einzeln angetippt.",
	slips: ["16 Bundesländer hat Deutschland.", "Zähle noch einmal: allein drei heißen Franken."],
	practice: {
		1: [
			choice("c1", "Welche Stadt ist Regierungssitz von *Mittelfranken*?", "Ansbach", [["Nürnberg", "Nürnberg ist größer, aber nicht der Regierungssitz."], ["Würzburg", "Würzburg gehört zu Unterfranken."]], "Die größte Stadt ist nicht immer der Regierungssitz.", "Es ist nicht die größte Stadt."),
			tap("t1", "Welche Flüsse kommen *von Süden* zur Donau?", ["Isar", "Main", "Lech", "Inn"], [0, 2, 3], "Der Main fließt zum Rhein.", "Einer der vier gehört zum Rhein."),
		],
		2: [
			choice("c2", "Luis schreibt „Regierungssitz Nürnberg“ in seine Karte. Wie prüfst du das?", "mit einer politischen Karte oder einer amtlichen Übersicht", [["mit der Einwohnerzahl", "Die Größe entscheidet nicht über den Sitz."], ["mit dem Wetterbericht", "Das Wetter weiß nichts über Verwaltung."]], "Richtig ist Ansbach. Stadtgröße und Verwaltungsaufgabe sind verschieden."),
			type("w1", "Regensburg und Passau liegen am selben großen Fluss. An welchem?", ["Donau", "an der Donau", "die Donau"], "Die Donau verlässt Bayern bei Passau."),
			tap("t2", "Bringe Ordnung hinein: Was ist *größer* als ein Landkreis?", ["Gemeinde", "Regierungsbezirk", "Bayern"], [1, 2], "Gemeinden liegen im Landkreis, Landkreise im Regierungsbezirk."),
		],
	},
	jobs: ["Ordne München, Regensburg und Würzburg ihrem Bezirk zu. Nenne dazu zwei Flüsse.", "Luis setzt Nürnberg als Regierungssitz ein. Wie prüfst und verbesserst du das?"],
	starts: ["München gehört zu …", "Regensburg liegt an …", "Würzburg liegt am …"],
	topic: "Die sieben Bezirke und große Flüsse",
	note: "Regensburg: Regierungssitz der Oberpfalz an der Donau.",
};

const ladder: StudioLesson = {
	id: "geo-grosslandschaften",
	picture: relief,
	explore: {
		kind: "slide",
		from: "Küste",
		to: "Hochgebirge",
		label: "Malins Reise nach Süden",
		stops: [
			"*Norddeutsches Tiefland* bei Hamburg: weites Land, dazwischen auch Hügel.",
			"*Mittelgebirge*, hier der Harz: bewaldete Berge, Täler und Becken.",
			"*Alpenvorland* bei München: Hügel und Seen vor den Bergen.",
			"*Alpen*: Die Zugspitze ist 2 962 m hoch, der höchste Berg Deutschlands.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Wandere mit Malin von der *Küste* zur *Zugspitze*. Geht es immer nur bergauf?",
	found: "Nein! Dazwischen geht es in Täler *hinunter*. Aber vier *Großlandschaften* folgen von Norden nach Süden.",
	pieces: [
		{
			title: "Vier Großlandschaften",
			text: "Von Norden nach Süden: *Norddeutsches Tiefland*, *Mittelgebirge*, *Alpenvorland*, *Alpen*. Merke dir je ein Beispiel: *Hamburg, Harz, München, Zugspitze*.",
			look: "namen",
			picture: landscapes,
		},
		{
			title: "Von Eis geformt",
			text: "Das *Alpenvorland* wurde teilweise von *Gletschern* und ihrem *Schmelzwasser* geformt. Zurück blieben Hügel und viele Seen, zum Beispiel der Starnberger See.",
			look: "2",
		},
		{
			title: "Ein Schnitt ist ein Modell",
			text: "Der *Schnitt* zeigt nur die grobe Ordnung. In Wirklichkeit gibt es viele *Täler und Becken*, und die Übergänge sind *keine geraden Linien*.",
			look: "1",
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
				["Mittelgebirge", "2", "Sie liegen in der Mitte Deutschlands."],
				["Alpenvorland", "3", "Es liegt vor den Alpen, also nördlich davon."],
				["Alpen", "4", "Das Hochgebirge liegt ganz im Süden."],
			],
			"Vier Landschaften, eine Reise!",
		),
		place(
			"rows",
			"Wer wohnt wo?",
			"Lies die Postkarten. Aus welcher Landschaft kommen sie?",
			[["t", "Tiefland", "land"], ["m", "Mittelgebirge", "earth"], ["v", "Alpenvorland", "sun"], ["a", "Alpen", "plain"]],
			[
				["„Vom Deich siehst du kilometerweit!“", "t", "Deiche stehen an der Küste und an Flüssen im Flachland."],
				["„Unser Tal liegt zwischen bewaldeten Bergen im Harz.“", "m", "Welche Landschaft gehört zum Harz?"],
				["„Der Gletscher hat uns einen See gelassen.“", "v", "Hügel und Seen vor den Bergen."],
				["„Im Mai lag auf dem Gipfel noch Schnee.“", "a", "Hier ist es am höchsten."],
			],
			"Alle Postkarten zugestellt!",
		),
	],
	tip: "Dort beginnt Malins Reise.",
	slips: ["Das Alpenvorland liegt weit im Süden.", "Die Alpen liegen am Südrand, fern von den Küsten."],
	practice: {
		1: [
			choice("c1", "Zu welcher Großlandschaft gehört der *Harz*?", "zu den Mittelgebirgen", [["zu den Alpen", "Die Alpen liegen ganz im Süden."], ["zum Tiefland", "Der Harz ist ein Gebirge."]], "Der Harz liegt in der Mitte Deutschlands.", "Es war Malins zweite Station."),
			tap("t1", "Was ist typisch für das *Alpenvorland*?", ["Seen", "Hügel", "Meeresküste", "von Gletschern geformt"], [0, 1, 3], "Die Küste liegt weit im Norden.", "Es liegt vor den Bergen, nicht am Meer."),
		],
		2: [
			choice("c2", "Ein Schnitt steigt als gerade Rampe von der Küste zur Zugspitze an. Was fehlt?", "Täler, Becken und einzelne Gebirge", [["nichts, so sieht Deutschland aus", "Im Mittelgebirge geht es auf und ab."], ["das Meer im Süden", "Im Süden liegen die Alpen."]], "Schon zwischen Harz und Alpen liegen viele Täler."),
			choice("c3", "Du fährst von Hamburg nach Hannover. Was siehst du vor allem?", "weites, meist flaches Land", [["steile Schneegipfel", "Die stehen in den Alpen."], ["große Gletscherseen vor den Bergen", "Die liegen im Alpenvorland."]], "Beide Städte liegen im Norddeutschen Tiefland."),
			tap("t2", "Welche Aussagen sind *zu einfach*?", ["Nach Süden wird jeder Ort höher.", "Im Tiefland gibt es auch Hügel.", "Landschaften enden an geraden Linien."], [0, 2], "Täler und Übergänge machen es komplizierter."),
		],
	},
	jobs: ["Beschreibe die vier Großlandschaften von Norden nach Süden. Nenne je ein Beispiel.", "Ein Schnitt steigt wie eine gerade Rampe an. Was fehlt?"],
	starts: ["Im Norden liegt …", "Danach folgen …", "Ganz im Süden …"],
	topic: "Vier Landschaften von Norden nach Süden",
	note: "Vom Meer bis zur Zugspitze: vier Landschaften.",
};

const TOWNS: Control = { id: "s", label: "Karte Siedlung", stops: ["aus", "an"] };
const FARMS: Control = { id: "l", label: "Karte Landwirtschaft", stops: ["aus", "an"] };
const at = (rows: readonly (readonly [string, ...unknown[]])[], name: string): [number, number] => {
	const row = rows.find(([n]) => n === name) as readonly unknown[];
	const [lon, lat] = row.slice(-2) as [number, number];
	return onGermany(lon, lat);
};
const layers: StudioLesson = {
	id: "geo-themenkarten",
	picture: themes,
	explore: {
		kind: "tune",
		controls: [TOWNS, FARMS],
		start: [0, 0],
		read: ([s, l]) =>
			[
				["Grenzen und Flüsse, aber noch *kein Thema*.", "Thema *Landwirtschaft*: Äcker in der Börde, Weiden im Allgäu."],
				["Thema *Siedlung*: große Stadtregionen wie das Ruhrgebiet und München.", "Beide Themen auf einmal: Jetzt kannst du *vergleichen*."],
			][s][l],
		goal: ([s, l]) => s === 1 && l === 1,
	},
	finalLook: "s1 l1",
	hook: "Schalte erst eine *Karte* ein, dann beide. Was liegt wo?",
	found: "Jede Karte zeigt *nur ihr Thema*. Erst beide zusammen zeigen, wo Städte und wo Äcker und Weiden liegen.",
	pieces: [
		{
			title: "Erst einzeln lesen",
			text: "Prüfe jede Karte für sich: *Thema, Raum, Datum, Legende, Maßstab*. Gleiche Farben können auf zwei Karten *Verschiedenes* bedeuten.",
			look: "s1 l0",
		},
		{
			title: "Dann das Muster beschreiben",
			text: "Im *Ruhrgebiet* liegen viele Städte dicht beieinander. Auf den fruchtbaren *Lössbörden* gibt es viele Äcker, im *Allgäu* viel Grünland mit *Weiden*. Das sind *Beobachtungen*.",
			look: "s0 l1",
		},
		{
			title: "Vorsicht beim Erklären",
			text: "Guter Boden *könnte* die Äcker erklären: Das ist eine *Vermutung*. Flächen *ohne Zeichen* sind nicht leer. Unsere Karten zeigen nur *ausgewählte Beispiele*.",
			look: "s1 l1",
		},
	],
	rounds: [
		spot(
			"Lies beide Karten",
			"Nutze die Legende rechts. Tippe auf das passende Zeichen.",
			"s1 l1",
			[
				["ruhr", ...at(URBAN, "Ruhrgebiet"), "Stadtzeichen ganz im Westen", 24],
				["muc", ...at(URBAN, "München"), "Stadtzeichen ganz im Süden", 22],
				["boerde", ...at(FARMED, "Magdeburger Börde"), "Ackerzeichen in der nördlichen Mitte", 24],
				["allgaeu", ...at(FARMED, "Allgäu"), "Weidezeichen ganz im Süden", 22],
				["see", ...at(FARMED, "Nordseeküste"), "Weidezeichen im Nordwesten", 24],
			],
			[
				["Stadtregion Ruhrgebiet, ganz im Westen", "ruhr", "Rote Häuser stehen für Städte."],
				["Ackerland der Magdeburger Börde", "boerde", "Die Ähre steht für Acker."],
				["Weiden im Allgäu, am Alpenrand", "allgaeu", "Die Kuh steht für Weide. Suche ganz im Süden."],
				["Weiden an der Nordseeküste", "see", "Die Kuh steht für Weide. Suche im Nordwesten."],
			],
			"Legende gelesen, Muster gefunden!",
		),
		place(
			"boxes",
			"Beobachtung, Vermutung, Fehlschluss",
			"Ordne die Sätze zu.",
			[["b", "Beobachtung", "land"], ["v", "Vermutung", "sun"], ["f", "falscher Schluss", "fire"]],
			[
				["Im Westen liegen Städte dicht beieinander.", "b", "Das zeigt die Karte direkt."],
				["Im Allgäu steht ein Weidezeichen.", "b", "Das zeigt die Karte direkt."],
				["Der gute Boden könnte Bauern angelockt haben.", "v", "Achte auf das Wort „könnte“."],
				["Flüsse haben vielleicht den Handel erleichtert.", "v", "Achte auf das Wort „vielleicht“."],
				["Wo kein Zeichen ist, lebt niemand.", "f", "Die Karte zeigt nur Beispiele."],
			],
			"Du liest Karten sehr genau!",
		),
		mark(
			"notes",
			"Passen diese zwei Karten zusammen?",
			"Tippe auf die drei Gründe, warum du sie *nicht einfach vergleichen* darfst.",
			[
				["Auf Karte B fehlt das Datum.", "Ja: Du weißt nicht, für welche Zeit sie gilt.", true],
				["Beide haben eine Legende.", "Das hilft dir beim Vergleichen."],
				["Karte A zeigt Bayern, Karte B ganz Deutschland.", "Ja: Der Raum ist verschieden.", true],
				["Rot heißt auf A „viele Menschen“, auf B „viele Fabriken“.", "Ja: Dieselbe Farbe meint Verschiedenes.", true],
				["Karte A hat einen blauen Rand.", "Der Rand ist nur Schmuck."],
			],
			"Datum, Raum, Legende: Das prüfst du immer!",
		),
	],
	tip: "Es sind fünf Dinge. Drei davon sind: Thema, Raum, Datum.",
	slips: ["Eine schöne Farbe macht Karten nicht vergleichbar.", "Die Zahl der Namen sagt nichts über den Inhalt."],
	practice: {
		1: [
			choice("c1", "Was zeigt eine *thematische Karte*?", "ausgewählte Sachverhalte zu einem Thema", [["alles, was es in einem Raum gibt", "Keine Karte zeigt alles."], ["nur Höhen und Flüsse", "Das macht eine physische Karte."]], "Zum Beispiel Siedlung oder Landwirtschaft.", "Es steckt im Namen."),
			tap("t1", "Welche Räume sind auf der Karte *Landwirtschaft* markiert?", ["Allgäu", "Ruhrgebiet", "Magdeburger Börde"], [0, 2], "Das Ruhrgebiet steht auf der Karte Siedlung.", "Denk an Kuh und Ähre."),
		],
		2: [
			choice("c2", "Eine alte Karte hat andere Farbklassen als die neue. Ein Gebiet ist jetzt dunkler. Was gilt?", "Vielleicht hat sich nur die Einteilung geändert.", [["Dort leben jetzt sicher mehr Menschen.", "Das weißt du erst nach dem Blick in beide Legenden."], ["Die alte Karte war falsch.", "Sie kann für ihre Zeit richtig sein."]], "Vergleiche Datum, Gebiet und Farbklassen, bevor du von Wandel sprichst."),
			choice("c3", "Neben München ist auf der Karte Landwirtschaft kein Zeichen. Was schließt du?", "Die Karte zeigt nur Beispiele, dort kann es trotzdem Höfe geben.", [["Dort gibt es keinen einzigen Hof.", "Ein fehlendes Zeichen beweist das nicht."], ["Die Karte ist kaputt.", "Jede Karte wählt aus."]], "Jede thematische Karte trifft eine Auswahl."),
			tap("t2", "Welche Sätze sind *Vermutungen*?", ["Der Boden könnte dort besonders gut sein.", "Die Karte zeigt sechs Stadtregionen.", "Wahrscheinlich half die Nähe zum Fluss."], [0, 2], "„Könnte“ und „wahrscheinlich“ zeigen: Das muss man noch prüfen."),
		],
	},
	jobs: ["Vergleiche die Karten Siedlung und Landwirtschaft: Welches Muster zeigt jede?", "Eine neue und eine alte Karte haben andere Farbklassen. Wie vermeidest du einen Fehler?"],
	starts: ["Die Karte Siedlung zeigt …", "Die Karte Landwirtschaft …", "Beide zeigen nur …"],
	topic: "Zwei Karten lesen und vergleichen",
	note: "Zwei Themen auf einer Karte. Die Legende hilft.",
};

const kept: StudioLesson = {
	id: "geo-schutzgebiete",
	picture: parks,
	explore: {
		kind: "tune",
		controls: [
			{ id: "g", label: "Nationalpark", stops: ["Bayerischer Wald", "Wattenmeer"] },
			{ id: "t", label: "Zeit", stops: ["jetzt", "später"] },
		],
		start: [0, 0],
		read: ([g, t]) =>
			[
				["Viele Bäume sind *abgestorben* oder umgestürzt. Niemand räumt sie weg.", "Jahre später: Zwischen dem *Totholz* wächst von selbst ein *junger Wald*."],
				["*Ebbe*: Der Meeresboden liegt frei. Vögel suchen Futter, Seehunde ruhen.", "Etwa sechs Stunden später: *Flut*. Das Watt ist wieder Meer."],
			][g][t],
		goal: ([g, t]) => g === 0 && t === 1,
	},
	finalLook: "g0 t1",
	hook: "Lass im *Nationalpark* die Zeit laufen. Was wird aus den toten Bäumen?",
	found: "Niemand hat aufgeräumt oder gepflanzt. Die *Natur* macht es *selbst*: Das ist die Idee eines Nationalparks.",
	pieces: [
		{
			title: "Nationalpark",
			text: "In *Nationalparks* soll sich Natur auf großer Fläche möglichst *nach eigenen Abläufen* entwickeln. Auch tote Bäume bleiben: Käfer, Pilze und Spechte *brauchen* sie.",
			look: "g0 t0",
		},
		{
			title: "Zwei Parks, zwei Gründe",
			text: "Der *Bayerische Wald* liegt an der Grenze zu *Tschechien* und schützt Wald. Das *Wattenmeer* an der *Nordseeküste* ist von *Ebbe und Flut* geprägt.",
			look: "namen",
			picture: parkMap,
		},
		{
			title: "Verschiedene Schutzgebiete",
			text: "*Naturschutzgebiete* schützen bestimmte Arten und Lebensräume, *Landschaftsschutzgebiete* die Eigenart einer Landschaft. Was erlaubt ist, steht in den *Regeln vor Ort*.",
			look: "g1 t0",
		},
	],
	rounds: [
		spot(
			"Wer lebt im Watt?",
			"Es ist Ebbe. Tippe auf das passende Tier oder seine Spur.",
			"g1 t0",
			[["seal", 620, 222, "großes graues Tier rechts", 48], ["bird", 182, 306, "schwarz-weißer Vogel mit rotem Schnabel", 36], ["worm", 424, 364, "geringeltes Häufchen aus Sand", 26]],
			[
				["Der Seehund ruht auf der Sandbank.", "seal", "Suche ein graues Tier mit Flossen."],
				["Der Austernfischer sucht mit dem Schnabel nach Futter.", "bird", "Suche einen Vogel mit rotem Schnabel."],
				["Hier wohnt ein Wattwurm: Du siehst sein Sandhäufchen.", "worm", "Suche ein geringeltes Häufchen am Boden."],
			],
			"Sechs Stunden später ist hier alles Meer!",
		),
		place(
			"boxes",
			"Wald, Watt oder beide?",
			"Vergleiche die beiden Nationalparks.",
			[["w", "Bayerischer Wald", "land"], ["m", "Wattenmeer", "water"], ["b", "beide", "people"]],
			[
				["liegt an der Grenze zu Tschechien", "w", "Welcher Park liegt in Bayern?"],
				["Totholz bleibt für Käfer und Spechte liegen.", "w", "Wo stehen Bäume?"],
				["wird von Ebbe und Flut geprägt", "m", "Wo gibt es ein Meer?"],
				["Seehunde ruhen auf Sandbänken.", "m", "Wo gibt es ein Meer?"],
				["Natur soll sich nach eigenen Abläufen entwickeln.", "b", "Das ist die Idee jedes Nationalparks."],
				["Besucher müssen die Regeln vor Ort beachten.", "b", "Regeln gibt es in jedem Park."],
			],
			"Verschiedene Räume, dieselbe Schutzidee!",
		),
		place(
			"rows",
			"Dein Steckbrief",
			"Du stellst ein Schutzgebiet vor. Was gehört in welche Zeile?",
			[["l", "Lage", "map"], ["g", "Schutzgrund", "land"], ["r", "Regel vor Ort", "fire"], ["q", "Quelle", "plain"]],
			[
				["im Osten Bayerns, bei Tschechien", "l", "Lage beantwortet die Frage „Wo?“."],
				["Lebensraum für seltene Waldarten", "g", "Der Grund beantwortet „Warum?“."],
				["auf markierten Wegen bleiben", "r", "Eine Regel sagt, was du darfst."],
				["Internetseite der Parkverwaltung", "q", "Die Quelle sagt, woher du es weißt."],
			],
			"Damit kannst du deine Klasse überzeugen!",
		),
	],
	tip: "Denk an die umgestürzten Bäume, die liegen bleiben.",
	slips: ["Bebauen ist das Gegenteil von Schützen.", "Die Regeln unterscheiden sich von Park zu Park."],
	practice: {
		1: [
			choice("c1", "Warum bleiben im Nationalpark tote Bäume liegen?", "Sie sind Lebensraum für viele Arten.", [["Niemand hat Zeit zum Aufräumen.", "Es ist Absicht."], ["Sie werden später verkauft.", "Das Holz bleibt im Wald."]], "Käfer, Pilze und Spechte leben vom Totholz.", "Wer wohnt darin?"),
			tap("t1", "Was passt zum *Wattenmeer*?", ["Ebbe und Flut", "Nordseeküste", "Bergwald", "Seehunde"], [0, 1, 3], "Bergwald gibt es im Bayerischen Wald.", "Suche alles, was mit dem Meer zu tun hat."),
		],
		2: [
			choice("c2", "Du planst eine Wanderung im Schutzgebiet. Was machst du zuerst?", "Ich lese die Regeln für genau dieses Gebiet.", [["Ich gehe los: Überall gelten dieselben Regeln.", "Regeln unterscheiden sich örtlich."], ["Ich bleibe zu Hause: Betreten ist immer verboten.", "Viele Gebiete darfst du auf Wegen betreten."]], "Die Regeln stehen auf Tafeln und bei der zuständigen Stelle."),
			choice("c3", "Leonie sagt: „Der Wald sieht unordentlich aus, da muss man aufräumen.“ Was antwortest du im Nationalpark?", "Hier soll sich die Natur selbst entwickeln.", [["Stimmt, tote Bäume sind Abfall.", "Sie sind Lebensraum."], ["Stimmt, man sollte einen Parkplatz bauen.", "Das widerspricht dem Schutzziel."]], "Was für uns unordentlich wirkt, ist für viele Arten ein Zuhause."),
			tap("t2", "Welche Belege brauchst du für deine Vorstellung?", ["eine amtliche Karte", "die Schutzkategorie", "ein Gerücht vom Schulhof", "eine Erklärung der zuständigen Stelle"], [0, 1, 3], "Verlässliche Quellen machen deinen Steckbrief glaubwürdig."),
		],
	},
	jobs: ["Vergleiche den Bayerischen Wald und das Wattenmeer: Lage und Schutzgrund.", "Plane eine kurze Vorstellung eines Schutzgebiets in deiner Nähe. Welche Belege brauchst du?"],
	starts: ["Der Bayerische Wald liegt …", "Das Wattenmeer ist …", "Beide sind geschützt, weil …"],
	topic: "Warum wir Landschaften schützen",
	note: "Aus Totholz wächst von selbst ein neuer Wald.",
};

export const HOME: StudioLesson[] = [country, districts, ladder, layers, kept];
