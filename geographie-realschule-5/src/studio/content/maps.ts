// Lernbereich 3: finding your way on the earth, and living in its corners.
import { slopes } from "../scenes/bonus";
import { CITIES, contour, degrees, distanceText, greenland, grid, gridGlobe, lands, LATS, LONS, metres, oceans, onWorld, PLACES, PLAN, plan, plateau, ruler, SCALES, scales, turning, voyage, worldViews } from "../scenes/world";
import type { Control, StudioLesson } from "../types";
import { bonusTap, bonusType, c, choice, mark, place, spot, talk, tap, tune, type } from "./make";

const flat: StudioLesson = {
	id: "geo-weltkarte",
	picture: worldViews,
	explore: {
		kind: "tune",
		controls: [
			{ id: "c", label: "Mitte der Karte", stops: ["Europa", "Pazifik", "Amerika"] },
			{ id: "o", label: "oben ist", stops: ["Norden", "Süden"] },
		],
		start: [0, 0],
		read: ([middle, up]) =>
			`${["*Europa und Afrika* stehen in der Mitte.", "Der *Pazifik* liegt in der Mitte. Bayern (roter Punkt) rückt an den Rand.", "*Amerika* steht in der Mitte. Asien wird zerschnitten."][middle]} ${up ? "Oben ist *Süden*." : "Oben ist *Norden*."}`,
		goal: ([middle, up]) => middle === 1 && up === 1,
	},
	finalLook: "c1 o0",
	hook: "Setze den *Pazifik* in die Mitte und den *Süden* nach oben. Ist die Karte jetzt falsch?",
	found: "Alle diese Karten sind richtig. Eine *Kugel* hat keine Mitte und kein Oben: Das *entscheidet*, wer die Karte zeichnet.",
	pieces: [
		{
			title: "Sieben und fünf",
			text: "Sieben *Kontinente*: Europa, Asien, Afrika, Nordamerika, Südamerika, Australien, Antarktika. Fünf *Ozeane*: Pazifischer, Atlantischer, Indischer, Arktischer und Südlicher Ozean. Alle Ozeane hängen zusammen.",
			look: "c0 o0",
		},
		{
			title: "Flach heißt verzerrt",
			text: "Eine Kugel lässt sich nicht flach ausbreiten, ohne etwas zu *verzerren*. Auf dieser Karte wird alles nahe den *Polen* zu breit. Vergleiche Größen am *Globus*.",
			look: "kugel",
		},
		{
			title: "Mitte und Oben sind gewählt",
			text: "Mit dem *Pazifik* in der Mitte siehst du gut, wie *Asien und Amerika* sich gegenüberliegen. Die Kontinente selbst haben sich *nicht bewegt*.",
			look: "c1 o0",
		},
	],
	rounds: [
		spot(
			"Kontinente und Ozeane",
			"Tippe auf den gesuchten Kontinent oder Ozean.",
			"0",
			[
				["afrika", ...onWorld(20, 6), "gelber Kontinent in der Mitte", 40],
				["austral", ...onWorld(134, -25), "lila Kontinent rechts unten", 32],
				["sued", ...onWorld(-60, -12), "orange Kontinent links unten", 36],
				["antarktis", ...onWorld(-50, -80), "weißer Kontinent ganz unten", 30, 120],
				["pazifik", ...onWorld(-140, -8), "Meer ganz links, neben dem orangen Kontinent", 46],
				["atlantik", ...onWorld(-34, 26), "Meer links vom gelben Kontinent", 34],
				["indisch", ...onWorld(80, -26), "Meer rechts vom gelben Kontinent", 38],
			],
			[
				["Afrika", "afrika", "Afrika liegt südlich von Europa."],
				["Der Atlantische Ozean", "atlantik", "Er liegt zwischen Amerika und Europa mit Afrika."],
				["Südamerika", "sued", "Südamerika hängt unten an Nordamerika."],
				["Der Indische Ozean", "indisch", "Er liegt zwischen Afrika und Australien."],
				["Antarktika", "antarktis", "Antarktika liegt rund um den Südpol."],
				["Der Pazifische Ozean", "pazifik", "Der größte Ozean liegt westlich von Amerika."],
			],
			"Du findest dich auf der ganzen Welt zurecht!",
			oceans,
		),
		tune(
			"Grönland auf Reisen",
			"Grönland wirkt hier fast so breit wie Afrika. Schieb es näher heran und vergleiche.",
			[{ id: "g", label: "Ort von Grönland", stops: ["echter Platz", "weiter südlich", "vor Nordafrika", "in Westafrika", "am Äquator"] }],
			[0],
			([g]) =>
				[
					"Hoch im Norden zieht die Karte Grönland stark *in die Breite*.",
					"Schon etwas weiter südlich wird es auf der Karte *schmaler*.",
					"Die Fläche ist *immer gleich groß*, nur die Karte zeigt sie anders.",
					"Jetzt passt Grönland *bequem* nach Westafrika.",
					"Am Äquator verzerrt die Karte kaum: *Afrika* ist rund 14-mal so groß.",
				][g],
			[
				["Schieb Grönland nach Westafrika.", ([g]) => g === 3, "Schieb es noch weiter nach Süden, bis es auf Afrika liegt."],
				["Schieb es bis an den Äquator.", ([g]) => g === 4, "Der Äquator ist die rote gestrichelte Linie."],
				["Bring es zurück an seinen Platz.", ([g]) => g === 0, "Grönland liegt weit im Norden, nahe am Nordpol."],
			],
			"Die Karte hat geschummelt, der Globus nicht!",
			{ picture: greenland },
		),
		place(
			"boxes",
			"Gegeben oder gewählt?",
			"Was gibt es auf der Erde wirklich? Was entscheidet, wer die Karte zeichnet?",
			[["k", "Kontinent", "land"], ["o", "Ozean", "water"], ["e", "Entscheidung", "map"]],
			[
				["Antarktika", "k", "Das ist Land rund um den Südpol."],
				["Asien", "k", "Das ist die größte Landmasse."],
				["Arktischer Ozean", "o", "Das ist das Meer am Nordpol."],
				["Der Pazifik kommt in die Mitte.", "e", "Die Mitte einer Karte ist frei wählbar."],
				["Süden steht oben.", "e", "Die Kugel hat kein Oben."],
			],
			"Du trennst Erde und Karte!",
		),
	],
	tip: "Denk an eine Orangenschale, die du flach auf den Tisch drückst.",
	slips: ["Eine Kugel hat keinen oberen Rand.", "Nur die Zeichnung ändert sich, nicht das Meer."],
	practice: [
		tap("t1", "Tippe auf alle *Ozeane*.", ["Atlantischer", "Afrika", "Indischer", "Europa", "Pazifischer"], [0, 2, 4], "Afrika und Europa sind Kontinente.", "Drei davon sind Meere."),
		type("w1", "Wie viele Kontinente unterscheiden wir hier?", ["7", "sieben"], "Europa, Asien, Afrika, Nordamerika, Südamerika, Australien, Antarktika.", "Nord- und Südamerika zählen einzeln."),
	],
	bonus: [
		choice("kartenrand", "Eine Weltkarte zeigt den Pazifik an beiden Rändern, die nächste in der Mitte. Was hat sich geändert?",
			"Die Karte ist anders aufgeteilt. Jetzt liegen sich Asien und Amerika im Bild gegenüber.",
			[
				["Auf der ersten Karte trennen zwei verschiedene Ozeane Asien und Amerika.", "Füge die Ränder der ersten Karte gedanklich zusammen."],
				["Die zweite Karte zeigt nur einen Teil der Erde. Sonst müsste Europa in der Mitte liegen.", "Überlege, ob du auch durch Verschieben der Mitte dorthin kommst."],
			], "Die Kartenmitte hat sich verschoben. Der Pazifik hängt zusammen. Mit ihm in der Mitte liegen sich Asien und Amerika sichtbar gegenüber."),
		choice("landmasse", "Ein Atlas zählt sechs Kontinente. Er fasst zwei als eine Landmasse zusammen und nennt Nordamerika und Südamerika getrennt. Welche Erklärung aus der Lektion passt?",
			"Europa und Asien hängen zusammen. Wir zählen sie aus geschichtlichen Gründen getrennt.",
			[
				["Der Atlas fasst Afrika und Europa zusammen, weil an der Meerenge nur wenig Wasser dazwischenliegt.", "Auch eine schmale Meerenge trennt Land. Welches Beispiel kennst du aus der Lektion?"],
				["Der Atlas zählt Australien und Asien zusammen, weil zwischen ihnen eine Kette von Inseln liegt.", "Was liegt zwischen den einzelnen Inseln? Suche nach Land, das wirklich zusammenhängt."],
			], "Europa und Asien bilden eine Landmasse. Der Atlas zählt sie hier zusammen. Wir trennen sie aus geschichtlichen Gründen und kommen so auf sieben Kontinente."),
	],
	jobs: ["Erkläre, warum Europa auf einer Weltkarte nicht in der Mitte liegen muss.", "Zwei Weltkarten zeigen Grönland verschieden groß. Wie entscheidest du, was stimmt?"],
	starts: ["Eine Kugel hat …", "Wer die Karte zeichnet, …", "Die Kontinente selbst …"],
	topic: "Warum es viele richtige Weltkarten gibt",
	note: "Pazifik in der Mitte: auch das ist richtig.",
};

const LAT: Control = { id: "b", label: "Breite", stops: ["34° Süd", "0° (Äquator)", "30° Nord", "48° Nord"] };
const LON: Control = { id: "l", label: "Länge", stops: ["78,5° West", "0° (Greenwich)", "11,5° Ost", "31° Ost", "151° Ost"] };
const readGrid = ([b, l]: number[]): string => {
	const town = CITIES.find(([, lat, lon]) => lat === b && lon === l);
	const spelled = `${degrees(LATS[b], "Nord", "Süd")} und ${degrees(LONS[l], "Ost", "West")}`;
	if (town) return `${spelled}: Hier liegt *${town[0]}*!`;
	return b === 1 && l === 1
		? "0° und 0°: Hier kreuzen sich *Äquator* und *Nullmeridian*, im Meer vor Afrika."
		: `${spelled}: Hier liegt keine der vier gesuchten Städte.`;
};
const net: StudioLesson = {
	id: "geo-gradnetz",
	picture: grid,
	explore: { kind: "tune", controls: [LAT, LON], start: [1, 1], read: readGrid, goal: ([b, l]) => b === 3 && l === 2 },
	finalLook: "b3 l2",
	hook: "Finde *München*! Es liegt bei 48° Nord und 11,5° Ost.",
	found: "Eine Linie allein genügt nicht. Erst wo sich *Breite und Länge kreuzen*, liegt der Ort.",
	pieces: [
		{
			title: "Breite: Nord oder Süd",
			text: "Der *Äquator* liegt bei *0° Breite* und trennt *Nord- und Südhalbkugel*. Die anderen *Breitenkreise* laufen parallel dazu. An den Polen sind es *90°*.",
			look: "breite",
			picture: gridGlobe,
		},
		{
			title: "Länge: Ost oder West",
			text: "*Meridiane* laufen von Pol zu Pol. Der *Nullmeridian* geht durch *Greenwich* in London. Von dort zählst du bis 180° nach *Osten* oder *Westen*.",
			look: "laenge",
			picture: gridGlobe,
		},
		{
			title: "Erst Breite, dann Länge",
			text: "München: ungefähr *48° Nord, 11,5° Ost*. Es liegt also auf der *Nordhalbkugel* und *östlich* von Greenwich. Die Linien sind nur *gedacht*. Niemand hat sie aufgemalt.",
			look: "b3 l2",
			chips: [[c("water", "48° Nord", "Breite"), c("map", "11,5° Ost", "Länge")]],
		},
	],
	rounds: [
		tune(
			"Drei Städte, drei Suchzettel",
			"Stell Breite und Länge ein. Welche Stadt taucht auf?",
			[LAT, LON],
			[1, 1],
			readGrid,
			[
				["34° Süd, 151° Ost", ([b, l]) => b === 0 && l === 4, "Süd liegt unter dem Äquator, Ost rechts vom Nullmeridian."],
				["30° Nord, 31° Ost", ([b, l]) => b === 2 && l === 3, "Nord liegt über dem Äquator, Ost rechts vom Nullmeridian."],
				["0°, 78,5° West", ([b, l]) => b === 1 && l === 0, "0° Breite ist der Äquator. West liegt links vom Nullmeridian."],
			],
			"Sydney, Kairo, Quito: alle gefunden!",
		),
		spot(
			"Linien auf der Kugel",
			"Tippe auf die gesuchte Linie oder Stelle.",
			"0",
			[["aequator", 409, 260, "dicke rote Linie rund um die Mitte", 24], ["null", 292, 145, "dicke violette Linie von oben nach unten", 24], ["pol", 330, 60, "weißer Punkt ganz oben", 24], ["breit", 418, 174, "dünne weiße Linie, waagerecht über der roten", 24]],
			[
				["Der Äquator", "aequator", "Er ist gleich weit von beiden Polen entfernt."],
				["Der Nullmeridian durch Greenwich", "null", "Meridiane laufen von Pol zu Pol."],
				["Hier treffen sich alle Meridiane.", "pol", "Sie laufen an den Polen zusammen."],
				["Ein Breitenkreis der Nordhalbkugel", "breit", "Er läuft parallel zum Äquator, nur weiter oben."],
			],
			"Du liest das Gradnetz auch auf der Kugel!",
			gridGlobe,
		),
		place(
			"boxes",
			"Breite oder Länge?",
			"Ordne die Angaben zu.",
			[["b", "geographische Breite", "water"], ["l", "geographische Länge", "map"]],
			[
				["48° Nord", "b", "Nord und Süd gehören zur Breite."],
				["0° am Äquator", "b", "Der Äquator ist ein Breitenkreis."],
				["34° Süd", "b", "Nord und Süd gehören zur Breite."],
				["11,5° Ost", "l", "Ost und West gehören zur Länge."],
				["0° durch Greenwich", "l", "Der Nullmeridian läuft von Pol zu Pol."],
				["78,5° West", "l", "Ost und West gehören zur Länge."],
			],
			"Nord und Süd, Ost und West: sauber sortiert!",
		),
	],
	tip: "Er läuft waagerecht um die dickste Stelle der Erde.",
	slips: ["Der Nullmeridian läuft von Pol zu Pol und zählt die Länge.", "Der Polarkreis liegt weit im Norden, nicht bei 0°."],
	practice: [
		choice("c1", "Wo verläuft der *Nullmeridian*?", "durch Greenwich in London", [["durch München", "München liegt 11,5° östlich davon."], ["rund um den Äquator", "Der Äquator ist ein Breitenkreis."]], "Von Greenwich aus zählst du nach Osten und Westen.", "Der Ort liegt in England."),
		tap("t1", "Welche Angaben gehören zur *Südhalbkugel*?", ["34° Süd", "48° Nord", "10° Süd", "11,5° Ost"], [0, 2], "Süd heißt: südlich des Äquators.", "Achte auf das Wort hinter der Zahl."),
	],
	bonus: [
		choice("spiegel", "Eine Boje liegt bei 20° Nord, 35° West. Eine zweite liegt auf demselben Meridian gleich weit südlich des Äquators. Wo liegt sie?",
			"20° Süd, 35° West",
			[
				["20° Süd, 35° Ost", "Dann hättest du auch den Meridian gewechselt."],
				["35° Süd, 20° West", "Welche der beiden Zahlen gibt den Abstand vom Äquator in Grad an?"],
			], "20° Süd, 35° West ist richtig. Die Breite wechselt von Nord zu Süd. Auf demselben Meridian bleibt die Länge gleich."),
		bonusTap("gleiche-breite", "München liegt etwa bei 48° Nord, 11,5° Ost. Welche zwei Orte liegen auf demselben Breitenkreis, aber weiter westlich?",
			["48° Nord, 15° Ost", "48° Nord, 8° Ost", "48° Süd, 8° West", "48° Nord, 2° West"],
			[1, 3], "48° Nord, 8° Ost und 48° Nord, 2° West passen. Beide liegen auf 48° Nord. Schon 8° Ost liegt westlich von 11,5° Ost.",
			"Halte die Breite fest. Gehe von München Richtung Greenwich und dann weiter nach Westen."),
	],
	jobs: ["Lies die ungefähre Lage Münchens bei 48° Nord und 11,5° Ost. Was sagen die Zahlen?", "Ein Suchzettel nennt nur 48° Nord. Warum reicht das nicht für einen Treffpunkt?"],
	starts: ["München liegt nördlich …", "Die erste Zahl …", "Die zweite Zahl …"],
	topic: "Wie zwei Zahlen einen Ort finden",
	note: "48° Nord und 11,5° Ost: Das ist München.",
};

const SCALE: Control = { id: "m", label: "Maßstab", stops: ["1 : 25 000", "1 : 50 000"] };
const LENGTH: Control = { id: "w", label: "Strecke auf der Karte", stops: Array.from({ length: 8 }, (_, i) => `${i + 1} cm`) };
const readScale = ([m, w]: number[]): string =>
	`${w + 1} cm auf der Karte sind *${distanceText(metres(w + 1, SCALES[m]))}* in Wirklichkeit.`;
const measure: StudioLesson = {
	id: "geo-massstab",
	picture: ruler,
	explore: { kind: "tune", controls: [SCALE, LENGTH], start: [0, 0], read: readScale, goal: ([m, w]) => metres(w + 1, SCALES[m]) === 2000 },
	finalLook: "m0 w7",
	hook: "Stell Karte und Strecke so ein, dass es in Wirklichkeit *2 km* sind!",
	found: "Zwei Wege führen zu 2 km: *8 cm* bei 1 : 25 000 oder *4 cm* bei 1 : 50 000.",
	pieces: [
		{
			title: "Was die Zahl bedeutet",
			text: "*1 : 50 000* heißt: *1 cm* auf der Karte sind *50 000 cm* in Wirklichkeit. Weil 100 cm ein Meter sind, sind das *500 m*.",
			look: "m1 w0",
		},
		{
			title: "Welche Karte zeigt mehr?",
			text: "Bei *1 : 25 000* ist 1 cm nur *250 m*. Auf ein gleich großes Blatt passt *weniger Gebiet*, dafür siehst du *mehr Einzelheiten*.",
			look: "0",
			picture: scales,
		},
		{
			title: "Luftlinie und Weg",
			text: "Mit dem Lineal misst du die *Luftlinie*. Der *Weg* ist oft länger. Am Bildschirm ändert Zoomen die Länge: Nutze dort die *Maßstabsleiste*.",
			look: "weg",
			picture: scales,
		},
	],
	rounds: [
		tune(
			"Miss die Strecke",
			"Wie lang muss die Strecke auf der Karte sein?",
			[SCALE, LENGTH],
			[0, 0],
			readScale,
			[
				["1 km auf der Karte 1 : 25 000", ([m, w]) => m === 0 && w === 3, "1 cm sind 250 m. Wie oft passt das in 1 000 m?"],
				["3 km auf der Karte 1 : 50 000", ([m, w]) => m === 1 && w === 5, "1 cm sind 500 m. Wie oft passt das in 3 000 m?"],
				["750 m auf der Karte 1 : 25 000", ([m, w]) => m === 0 && w === 2, "Rechne 250 m plus 250 m plus …"],
			],
			"Du misst wie ein Profi!",
		),
		place(
			"steps",
			"8 cm bei 1 : 25 000",
			"Bringe die Rechnung in die richtige Reihenfolge.",
			[["1", "1.", "map"], ["2", "2.", "map"], ["3", "3.", "map"], ["4", "4.", "land"]],
			[
				["1 cm entspricht 25 000 cm.", "1", "Lies zuerst den Maßstab ab."],
				["25 000 cm sind 250 m.", "2", "Wandle um, bevor du malnimmst."],
				["8 · 250 m = 2 000 m", "3", "Jetzt nimmst du die Strecke mal."],
				["2 000 m = 2 km", "4", "Zum Schluss wählst du die passende Einheit."],
			],
			"Eine Rechnung, vier klare Schritte!",
		),
		place(
			"boxes",
			"Zu welcher Karte passt das?",
			"Ordne zu. Vorsicht: Eine Angabe ist gar nicht sicher.",
			[["k", "1 : 25 000", "land"], ["g", "1 : 50 000", "map"], ["x", "nicht sicher", "fire"]],
			[
				["1 cm sind 250 m.", "k", "25 000 cm sind 250 m."],
				["4 cm sind 1 km.", "k", "Rechne 4 mal 250 m."],
				["1 cm sind 500 m.", "g", "50 000 cm sind 500 m."],
				["4 cm sind 2 km.", "g", "Rechne 4 mal 500 m."],
				["vergrößertes Kartenfoto ohne Maßstabsleiste", "x", "Beim Vergrößern stimmt die alte Zahl nicht mehr."],
			],
			"Du prüfst zuerst, ob die Zahl überhaupt gilt!",
		),
	],
	tip: "Streiche von 50 000 cm zwei Nullen, dann hast du Meter.",
	slips: ["Zehnmal zu klein: 50 m wären 5 000 cm.", "Hundertmal zu groß: 50 000 cm sind keine 50 km."],
	practice: [
		type("w1", "Karte 1 : 50 000. Zwei Dörfer liegen 2 cm auseinander. Wie viele Meter sind das?", ["1000", "1 000", "1000 m", "1 000 m", "1 km"], "2 · 500 m = 1 000 m, also 1 km.", "1 cm sind 500 m."),
		choice("c1", "Was misst das Lineal zwischen zwei Orten?", "die Luftlinie", [["die Länge der Straße", "Straßen haben Kurven."], ["die Fahrzeit", "Zeit misst du mit der Uhr."]], "Die Luftlinie ist die gerade Verbindung.", "Ein Lineal ist gerade."),
	],
	bonus: [
		choice("c2", "Du kopierst eine Karte doppelt so lang und doppelt so breit. Was gilt?",
			"Die alte Verhältniszahl stimmt nicht mehr.",
			[
				["Die Dörfer liegen jetzt weiter auseinander.", "In Wirklichkeit hat sich nichts bewegt."],
				["Der Maßstab gilt immer weiter.", "Aus 1 cm sind jetzt 2 cm geworden."],
			], "Die alte Verhältniszahl stimmt nicht mehr. Dieselbe Strecke ist auf der Kopie doppelt so lang. Die mitkopierte Maßstabsleiste wächst mit und stimmt weiter."),
		bonusType("kartenwechsel", "Ein Weg ist auf einer Karte im Maßstab 1 : 50 000 genau 3 cm lang. Wie viele Zentimeter misst derselbe Weg bei 1 : 25 000?",
			["6", "6 cm", "6cm", "sechs", "sechs Zentimeter", "6 Zentimeter"], "Der Weg misst 6 cm. In Wirklichkeit sind es 3 · 500 m = 1 500 m. Auf der zweiten Karte steht jeder Zentimeter für 250 m. Also brauchst du 6 cm.",
			"Wie viele Meter zeigt ein Zentimeter auf jeder Karte? Der echte Weg bleibt gleich lang."),
	],
	jobs: ["Berechne die Luftlinie für 8 cm auf einer Karte mit 1 : 25 000. Erkläre deinen Weg.", "Eine Karte wird doppelt so groß ausgedruckt. Kannst du mit der alten Zahl weiterrechnen?"],
	starts: ["1 cm entspricht …", "8 cm entsprechen …", "Der Weg auf der Straße …"],
	topic: "Wie lang die Strecke wirklich ist",
	note: "8 cm auf dieser Karte sind 2 km.",
};

const steep: StudioLesson = {
	id: "geo-orientierung",
	picture: contour,
	explore: {
		kind: "slide",
		from: "flach",
		to: "steil",
		label: "Steilheit des Berges",
		stops: [
			"Der Berg ist *flach*. Rechts liegen die Linien *weit* auseinander.",
			"Er wird steiler. Die Linien *rücken zusammen*.",
			"Noch steiler: Von oben sieht der Berg *schmal* aus.",
			"Sehr *steil*: Die Linien liegen *eng* beieinander.",
		],
		goal: 3,
	},
	finalLook: "3",
	hook: "Mach den Berg *steiler*! Was passiert mit den Linien auf der Karte rechts?",
	found: "Der Berg bleibt *400 m hoch*. Nur die Linien rücken zusammen: *eng* heißt steil.",
	pieces: [
		{
			title: "Höhenlinien",
			text: "Eine *Höhenlinie* verbindet Punkte *gleicher Höhe*. Hier liegen zwischen zwei Linien immer 100 m. Liegen sie *eng*, ist der Hang *steil*. Liegen sie *weit*, ist er *flach*.",
			look: "2",
		},
		{
			title: "Hoch ist nicht steil",
			text: "Eine *Höhenangabe* sagt, *wie hoch* ein Punkt liegt. Eine hohe Ebene kann ganz *flach* sein, ein niedriger Hügel sehr *steil*.",
			look: "0",
			picture: plateau,
		},
		{
			title: "Karte richtig drehen",
			text: "*Norden* ist nur auf einer genordeten Karte oben. Such den *Nordpfeil* und drehe die Karte passend zum *Kompass*. Vergleiche dann *Landmarken*: Kirche, Gipfel, Kreuzung.",
			look: "d2",
			picture: turning,
		},
	],
	rounds: [
		tune(
			"Dreh die Karte",
			"Der Kompass liegt fest. Drehe das Kartenblatt.",
			[{ id: "d", label: "Nordpfeil der Karte zeigt nach", stops: ["unten", "links", "oben", "rechts"] }],
			[0],
			([d]) =>
				[
					"Der Nordpfeil zeigt nach Süden. So läufst du *in die falsche Richtung*.",
					"Der Nordpfeil zeigt nach Westen. Das passt *noch nicht*.",
					"Nordpfeil und Nadel zeigen *in dieselbe Richtung*. Jetzt stimmt die Karte!",
					"Der Nordpfeil zeigt nach Osten. Das passt *noch nicht*.",
				][d],
			[
				["So hält Kian die Karte: Norden links.", ([d]) => d === 1, "Achte auf den roten Pfeil mit dem N auf der Karte."],
				["Hilf Kian: Richte sie nach dem Kompass aus.", ([d]) => d === 2, "Der Pfeil auf der Karte muss zeigen wie die rote Nadel."],
			],
			"Jetzt passt die Karte zur Wirklichkeit!",
			{ picture: turning },
		),
		spot(
			"Wegbeschreibung",
			"Der Nordpfeil steht rechts. Tippe auf das gesuchte Ziel.",
			"0",
			[["kirche", ...PLAN.kirche, "Kirche oben", 46], ["schule", ...PLAN.schule, "Schule unten", 46], ["see", ...PLAN.see, "See links", 54], ["park", ...PLAN.park, "Park rechts", 54]],
			[
				["Es liegt südlich des Bahnhofs.", "schule", "Süden liegt dem Nordpfeil gegenüber."],
				["Es liegt westlich des Bahnhofs.", "see", "Westen liegt links, wenn Norden oben ist."],
				["Es liegt östlich des Bahnhofs.", "park", "Osten liegt rechts, wenn Norden oben ist."],
				["Es liegt nördlich des Bahnhofs.", "kirche", "Der Pfeil mit dem N zeigt nach Norden."],
			],
			"Mit dir verläuft sich niemand!",
			plan,
		),
		place(
			"boxes",
			"Was sagt der Satz?",
			"Lage zu einem anderen Ort, genaue Angabe oder Steilheit?",
			[["r", "Lage zu etwas anderem", "people"], ["a", "genaue Angabe", "map"], ["h", "Steilheit", "earth"]],
			[
				["Die Schule liegt südlich des Bahnhofs.", "r", "Hier hilft ein zweiter Ort: der Bahnhof."],
				["Der Park liegt neben dem Fluss.", "r", "Hier hilft ein zweiter Ort: der Fluss."],
				["Der Ort liegt bei 48° Nord, 11,5° Ost.", "a", "Das sind Zahlen aus dem Gradnetz."],
				["Der Gipfel liegt 800 m hoch.", "a", "Das ist eine Höhenangabe."],
				["Die Höhenlinien liegen sehr eng.", "h", "Enge Linien erzählen etwas über den Hang."],
			],
			"Drei Arten von Angaben, gut unterschieden!",
		),
	],
	tip: "Denk an den Berg rechts: Wann rückten die Linien zusammen?",
	slips: ["Einen Wald zeigt eine Farbe oder ein Zeichen aus der Legende.", "Flüsse sind blaue Linien, Höhenlinien sind keine Flüsse."],
	practice: [
		choice("c1", "Was verbindet eine Höhenlinie?", "Punkte gleicher Höhe", [["die höchsten Gipfel", "Gipfel haben verschiedene Höhen."], ["zwei Dörfer", "Dörfer verbinden Straßen."]], "Wer auf einer Höhenlinie läuft, geht weder bergauf noch bergab.", "Es steckt schon im Namen."),
		tap("t1", "Welche *Landmarken* helfen dir unterwegs?", ["ein Kirchturm", "eine Wolke", "ein Berggipfel", "ein parkendes Auto"], [0, 2], "Landmarken müssen auffallen und an ihrem Platz bleiben.", "Was ist morgen noch da?"),
	],
	bonus: [
		choice("c3", "Auf deiner Karte zeigt der Nordpfeil nach links. Wo ist auf dem Blatt Osten?",
			"oben",
			[
				["rechts", "Rechts ist Osten nur, wenn Norden oben ist."],
				["unten", "Von Norden aus kommt Osten im Uhrzeigersinn."],
			], "Osten liegt oben. Vom Nordpfeil aus drehst du dich im Uhrzeigersinn um eine Vierteldrehung, hier also von links nach oben."),
		{ ...bonusTap("wanderprofil", "Weg A steigt auf 1 km von 800 m auf 900 m, Weg B auf 1 km von 200 m auf 400 m. Beide Strecken sind waagerecht gemessen. Welche zwei Aussagen stimmen?",
			["A endet höher.", "A ist im Mittel steiler.", "B endet höher.", "B ist im Mittel steiler.", "Beide überwinden gleich viel Höhe."],
			[0, 3], "A endet höher, auf 900 m. B ist im Mittel steiler. Auf gleicher Strecke steigt B um 200 m, A nur um 100 m.",
			"Vergleiche erst die Höhe am Ziel. Ziehe dann bei jedem Weg die Starthöhe von der Zielhöhe ab."), diagram: slopes },
	],
	jobs: ["Beschreibe den Unterschied: Was sagt eine Höhenangabe, was sagen enge Höhenlinien?", "Auf deiner Karte zeigt Norden nach links. Wie vermeidest du eine falsche Richtung?"],
	starts: ["Eine Höhenangabe sagt …", "Enge Höhenlinien zeigen …", "Eine hohe Ebene kann …"],
	topic: "Höhenlinien lesen und Norden finden",
	note: "Enge Linien heißt: Hier wird es steil!",
};

const explorers: StudioLesson = {
	id: "geo-forschungsreisen",
	picture: voyage,
	explore: {
		kind: "tune",
		controls: [
			{ id: "z", label: "Zeit", stops: ["früher", "heute"] },
			{ id: "b", label: "Blick vom", stops: ["Schiff", "Ufer"] },
		],
		start: [0, 0],
		read: ([z, b]) =>
			[
				["Die Reisenden suchen einen neuen *Schiffsweg*. Sie glauben, sie seien die Ersten.", "Am Ufer stehen *Häuser*. Hier leben schon lange Menschen."],
				["Das Schiff *misst* heute, wie dick das Eis ist.", "Nivi wohnt hier. Ihre Familie *kennt das Eis* seit vielen Generationen."],
			][z][b],
		goal: ([z, b]) => z === 0 && b === 1,
	},
	finalLook: "z0 b1",
	hook: "Ein Schiff erreicht früher eine Küste im Norden. Stell dich ans *Ufer*: Sind sie wirklich die Ersten?",
	found: "Für die Menschen am Ufer war hier nichts neu. *„Entdeckt“* stimmt nur aus der *Sicht der Reisenden*.",
	pieces: [
		{
			title: "Früher",
			text: "Viele Reisende suchten neue *Schiffswege*, Handel oder Macht. Sie waren auf *Wind*, *Vorräte* und das *Wissen der Menschen vor Ort* angewiesen.",
			look: "z0 b0",
		},
		{
			title: "Heute",
			text: "Heutige Expeditionen *messen* zum Beispiel, wie dick das *Meereis* ist. *Satelliten* und Funk helfen. Vorräte und Schutz vor *Kälte* brauchen sie immer noch.",
			look: "z1 b0",
		},
		{
			title: "Wer erzählt?",
			text: "Ein Bericht zeigt *eine Sicht*. Frage: Wer lebte schon dort? Wem *nützte* die Reise, wem *schadete* sie? Genauer als „entdeckt“ ist „*zum ersten Mal in Europa beschrieben*“.",
			look: "z1 b1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Früher, heute oder beides?",
			"Vergleiche eine alte Polarreise mit einer heutigen Expedition.",
			[["f", "nur früher", "earth"], ["h", "nur heute", "water"], ["b", "beide", "people"]],
			[
				["Nur der Wind treibt das Schiff an.", "f", "Heute fahren Forschungsschiffe mit Motor."],
				["Satellitenbilder zeigen das Eis.", "h", "Satelliten gibt es erst seit 1957."],
				["Per Funk Hilfe rufen", "h", "Auf alten Segelschiffen gab es keinen Funk."],
				["Genug Essen mitnehmen", "b", "Hunger hat man zu jeder Zeit."],
				["Sich vor Kälte schützen", "b", "Kalt ist es dort immer noch."],
			],
			"Fair verglichen: Ziele und Bedingungen!",
		),
		mark(
			"notes",
			"Ein altes Reisetagebuch",
			"Erfundenes Beispiel. Tippe auf die drei Sätze, die nur die *Sicht der Reisenden* zeigen.",
			[
				["Am 3. Juni erreichten wir die Insel.", "Das ist ein Datum. Man kann es prüfen."],
				["Wir haben sie entdeckt!", "Ja: Für die Bewohner war sie nicht neu.", true],
				["Am Ufer standen fünf Häuser.", "Das ist eine Beobachtung. Sie zeigt sogar: Hier wohnt jemand."],
				["Das Land gehört niemandem.", "Ja: Danach haben sie die Bewohner nicht gefragt.", true],
				["Die Leute hier können uns nichts beibringen.", "Ja: Das ist ein Urteil von oben herab.", true],
			],
			"Du liest zwischen den Zeilen!",
		),
		talk(
			"Malin fragt Nivi",
			"Nivi lebt in einer arktischen Siedlung. Wähle gute Fragen und Antworten.",
			"nivi",
			"malin",
			[
				["Hallo! In deinem Buch steht, meine Insel wurde vor 200 Jahren entdeckt.", [["Hat davor wirklich niemand dort gelebt?", "", true], ["Toll, dann ist sie ja ganz neu!", "Neu war sie nur für die Reisenden."]]],
				["Doch! Meine Vorfahren lebten schon lange hier. Sie kannten jede Bucht.", [["Dann schreibe ich: „In Europa zum ersten Mal beschrieben.“", "", true], ["Das steht aber nicht im Buch, also stimmt es nicht.", "Auch ein Buch zeigt nur eine Sicht."]]],
				["Das klingt besser. Und was willst du noch wissen?", [["Was hat die Reise deiner Familie gebracht oder geschadet?", "", true], ["Wie viele Kilometer fuhr das Schiff?", "Kilometer allein sagen nichts über die Menschen."]]],
			],
			"Danke, dass du nachfragst!",
			"So klingt ein faires Gespräch!",
		),
	],
	tip: "Fair ist ein Vergleich, wenn du mehrere Seiten anschaust.",
	slips: ["Die Kilometer sagen nichts über Ziel und Gefahren.", "Gerade die Bewohner kennen den Raum am besten."],
	practice: [
		tap("t1", "Was hatten Reisende *früher noch nicht*?", ["Satellitenbilder", "Vorräte", "Funkgeräte", "warme Kleidung"], [0, 2], "Vorräte und warme Kleidung hatten sie schon damals.", "Zwei Dinge brauchen moderne Technik."),
		choice("c1", "Welche Frage zeigt die Sicht der Bewohner?", "Was hat sich für die Menschen dort verändert?", [["Wie schnell war das Schiff?", "Das fragt nach den Reisenden."], ["Wie hieß der Kapitän?", "Das fragt nach den Reisenden."]], "Eine Reise hat immer mehrere Seiten.", "Stell dich gedanklich ans Ufer."),
	],
	bonus: [
		choice("logbuch", "Ein Kapitän schreibt 1820 in sein Logbuch „Zum ersten Mal sehe ich diese Insel. Fischer zeigen uns den Hafen.“ Welche Überschrift passt zum Beleg?",
			"Erster Besuch für den Kapitän, bekannter Hafen für die Fischer",
			[
				["Erste Reise eines Europäers zu dieser Insel", "Der Kapitän berichtet nur von seinem eigenen ersten Besuch."],
				["Erste gemeinsame Entdeckung des Hafens durch Fischer und Kapitän", "Wer konnte hier wem den Weg zeigen?"],
			], "Es war der erste Besuch für den Kapitän. Die Fischer kannten den Hafen bereits, sonst hätten sie ihn nicht zeigen können."),
		bonusTap("eisfahrt", "Stell dir zwei Fahrten ins Polarmeer vor. Früher suchten Seeleute einen Handelsweg. Heute misst ein Team die Eisdicke. Was brauchen beide trotz verschiedener Ziele? Wähle zwei Vorbereitungen.",
			["Vorräte für Verzögerungen einplanen", "Messgeräte für die Eisdicke prüfen", "Kleidung gegen die Kälte einpacken", "Verkauf der Handelswaren planen"],
			[0, 2], "Vorräte und Kleidung gegen Kälte brauchen beide. Die Ziele unterscheiden sich, doch Eis und Kälte können beide Fahrten erschweren. Handel und Eismessung gehören jeweils nur zu einem der beiden Aufträge.",
			"Welche Vorbereitungen verlangt das Polarmeer selbst? Welche hängen vom Auftrag ab?"),
	],
	jobs: ["Vergleiche eine alte Polarreise und eine heutige Meereisexpedition: Ziel und Bedingungen.", "Ein Reisebericht nennt eine bewohnte Insel „neu entdeckt“. Wie schreibst du genauer?"],
	starts: ["Früher suchten sie …", "Heute messen sie …", "Beide brauchen …"],
	topic: "Forschungsreisen aus zwei Blickwinkeln",
	note: "Wer am Ufer wohnt, wird nicht entdeckt.",
};

const cold: StudioLesson = {
	id: "geo-lebensraeume",
	picture: lands,
	explore: {
		kind: "tune",
		controls: [
			{ id: "r", label: "Reiseziel", stops: ["Arktis", "Wüstenstadt"] },
			{ id: "t", label: "Zeit", stops: ["Sommer oder Tag", "Winter oder Nacht"] },
		],
		start: [0, 0],
		read: ([r, t]) => {
			const [, time, celsius] = PLACES[r][t];
			const warm = `etwa ${celsius < 0 ? "−" : ""}${Math.abs(celsius)} °C`;
			return [
				[`Arktis, ${time}: *${warm}*. Es bleibt fast den ganzen Tag hell.`, `Arktis, ${time}: *${warm}*. Wochenlang geht die Sonne kaum auf.`],
				[`Wüstenstadt, am ${time}: *${warm}*. Schatten ist kostbar.`, `Wüstenstadt, in der ${time}: *${warm}*. Salma holt ihre Jacke.`],
			][r][t];
		},
		goal: ([r, t]) => r === 1 && t === 1,
	},
	finalLook: "r1 t0",
	hook: "Reise von der *Arktis* in die *Wüste*. Wann braucht Salma dort eine Jacke?",
	found: "In der Wüste kann es am Tag *sehr heiß* und nachts *kühl* sein. Kalt und heiß allein beschreiben einen Ort nie ganz.",
	pieces: [
		{
			title: "Leben in der Arktis",
			text: "Polargebiete sind im Mittel *kalt*. Im Winter bleibt es lange *dunkel*, im Sommer lange hell. Geeignete *Kleidung* und gut gedämmte *Häuser* schützen vor der Kälte.",
			look: "r0 t1",
		},
		{
			title: "Leben in der Wüste",
			text: "Wüsten sind vor allem *trocken*. Viele bestehen aus *Fels und Kies*, nicht aus Sand. *Schatten*, dicke Wände und eine sichere *Wasserversorgung* helfen.",
			look: "r1 t0",
		},
		{
			title: "Nicht alle leben gleich",
			text: "Nivi fährt im Winter Motorschlitten, Salma mit dem Stadtbus zur Schule. Ihre Nachbarn machen es vielleicht anders. Sag nie *„alle Menschen dort“*, sondern nenne ein *Beispiel*.",
			look: "r1 t1",
		},
	],
	rounds: [
		place(
			"boxes",
			"Natur oder Idee der Menschen?",
			"Was ist eine Bedingung, was eine Anpassung?",
			[["b", "natürliche Bedingung", "land"], ["a", "Anpassung", "people"]],
			[
				["Es fällt sehr wenig Regen.", "b", "Regen kann niemand bauen."],
				["Im Winter bleibt es lange dunkel.", "b", "Das liegt an der schrägen Erdachse."],
				["Nachts kühlt die Luft stark ab.", "b", "Das macht das Wetter."],
				["Ein Dach spendet Schatten.", "a", "Das haben Menschen gebaut."],
				["Die Wände sind dick gedämmt.", "a", "Das haben Menschen gebaut."],
				["Wasser wird in Tanks gespeichert.", "a", "Das haben Menschen eingerichtet."],
			],
			"Bedingungen prägen, aber Menschen finden Lösungen!",
		),
		place(
			"rows",
			"Welche Lösung passt?",
			"Lege zu jedem Problem eine Idee.",
			[["s", "starke Sonne", "sun"], ["w", "wenig Wasser", "water"], ["k", "große Kälte", "map"], ["d", "langes Dunkel", "plain"]],
			[
				["schmale, schattige Gassen", "s", "Häuser können sich gegenseitig Schatten geben."],
				["Leitungen und Wasserspeicher", "w", "Hier geht es ums Trinken."],
				["mehrere Schichten Kleidung", "k", "Zwischen den Schichten bleibt warme Luft."],
				["helle Lampen und Reflektoren", "d", "Hier geht es ums Sehen und Gesehenwerden."],
			],
			"Vier Probleme, vier kluge Ideen!",
		),
		mark(
			"notes",
			"Der Reiseprospekt",
			"Erfundenes Beispiel. Tippe auf die drei Sätze, die *zu schnell* über alle urteilen.",
			[
				["Alle Menschen in der Wüste wohnen in Zelten.", "Ja: Viele leben in Städten.", true],
				["In dieser Stadt gibt es einen Markt mit Schattendächern.", "Das beschreibt einen bestimmten Ort."],
				["Dort ist überall nur Sand.", "Ja: Es gibt auch Fels- und Kieswüsten.", true],
				["Im Juli waren es an einem Tag 42 °C.", "Das ist ein Messwert mit Zeitangabe."],
				["In der Arktis leben alle gleich.", "Ja: Auch dort lebt jede Familie anders.", true],
			],
			"Du fällst nicht auf Klischees herein!",
		),
	],
	tip: "Denk an die Kieswüste ohne Sand. Was fehlt auch dort?",
	slips: ["Viele Wüsten bestehen aus Fels und Kies.", "Nachts kann es in der Wüste kühl werden."],
	practice: [
		tap("t1", "Was stimmt für die *Arktis*?", ["Sie ist im Mittel kalt.", "Im Winter ist es lange dunkel.", "Dort lebt niemand."], [0, 1], "In arktischen Siedlungen leben viele Menschen.", "Denk an Nivi."),
		choice("c1", "Was hilft in einer heißen Wüstenstadt gegen die Sonne?", "Schattendächer und dicke Wände", [["große Glasfenster nach Süden", "Durch Glas kommt noch mehr Wärme herein."], ["dunkle Dächer ohne Schatten", "Dunkle Flächen heizen sich stark auf."]], "Dicke Wände und Schatten halten die Räume kühler.", "Wo stellst du dich im Sommer hin?"),
	],
	bonus: [
		choice("fotoserie", "Salma zeigt Fotos von ihrer Schule am Wüstenrand. Auf jedem Bild warten Kinder unter einem Schattendach auf den Bus. Was belegen die Bilder?",
			"An dieser Schule gibt es einen schattigen Warteplatz für Buskinder.",
			[
				["Die meisten Schulen am Wüstenrand haben solche Warteplätze.", "Wie viele verschiedene Schulen zeigen die Bilder?"],
				["Alle Kinder dieser Schule fahren mit dem Bus.", "Die Fotos zeigen nur Kinder an der Haltestelle."],
			], "Die Fotos belegen den schattigen Warteplatz an dieser Schule. Sie zeigen weder andere Schulen noch die Schulwege aller Kinder."),
		bonusTap("hausbau", "Zwei Orte planen ihren Schulweg. In A ist es im Winter lange dunkel und kalt. B liegt in einer heißen Kieswüste. Welche zwei Vorschläge passen?",
			["In A hält ein gedämmter Warteraum die Wärme besser.", "In A reicht es, den Weg im Sommer zu beleuchten.", "In B ist die Wasserversorgung weniger wichtig als in einer Sandwüste.", "In B sollte es auch für den kühlen Morgen passende Kleidung geben."],
			[0, 3], "In A schützt der gedämmte Warteraum vor der Winterkälte. Auch in der heißen Wüste B kann es morgens kühl sein, weil die Temperatur nachts stark sinken kann. Darauf sollte die Kleidung abgestimmt sein. Auch in einer Kieswüste ist Wasser knapp.",
			"Überlege, wann es in A lange dunkel ist. Wie kann sich die Temperatur in B zwischen Tag und Nacht ändern?"),
	],
	jobs: ["Vergleiche eine arktische Siedlung und eine Wüstenstadt: je eine Bedingung und eine Anpassung.", "Ein Prospekt zeigt nur Zelte und Dünen. Wie prüfst du sein Bild der Region?"],
	starts: ["In der Arktis ist es …", "In der Wüstenstadt …", "Aber nicht alle …"],
	topic: "Wie Menschen in Kälte und Trockenheit leben",
	note: "Wüste heißt vor allem: Es ist trocken.",
};

export const MAP_LESSONS: StudioLesson[] = [flat, net, measure, steep, explorers, cold];
