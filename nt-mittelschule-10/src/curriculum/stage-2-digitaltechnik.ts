import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import {
	CONTENTS,
	DEVICE_FAMILIES,
	DEVICE_HISTORY,
	FILE_SIZES,
	GATES,
	LINKS,
	MEDIA,
	PLACE_VALUES,
	SAMPLE_COUNTS,
	binaryCode,
	byteValue,
	fill,
	gateOutput,
	generationAt,
	levels,
	roundingError,
	samples,
	sizeText,
	toBinary,
	transferTime,
} from "../lab/physics";
import { DIGITAL_SCENARIOS, scenarioParams, scenarioReadouts, scenarioSolved } from "../lab/scenarios";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const historyLab: LabDefinition = {
	kind: "device-history",
	title: "Vom Wählscheibentelefon zum Smartphone",
	intro: "Wähle eine Geräteart und schiebe die Jahreszahl. Die Zeitleiste zeigt, welches Gerät in Deutschland verbreitet war und ob es analog oder digital arbeitete (gerundete Jahreszahlen).",
	params: [select("fam", "Gerät", DEVICE_FAMILIES), slider("year", "Jahr", 1950, 2025, 1950, "", 1)],
	readouts: [
		{ key: "device", label: "verbreitetes Gerät", emphasis: true, compute: (v) => DEVICE_HISTORY[v.fam][generationAt(v.fam, v.year)].name },
		{ key: "signal", label: "Signal", compute: (v) => (DEVICE_HISTORY[v.fam][generationAt(v.fam, v.year)].digital ? "digital" : "analog") },
		{ key: "note", label: "Was ist neu?", compute: (v) => DEVICE_HISTORY[v.fam][generationAt(v.fam, v.year)].note },
	],
	goals: [
		goal("cd", "Finde den Zeitraum, in dem Musik zum ersten Mal digital auf einer Scheibe verkauft wurde.", (v) => v.fam === 2 && generationAt(2, v.year) === 2),
		goal("c-netz", "Zeige ein Mobiltelefon, das noch analog funkte.", (v) => v.fam === 0 && generationAt(0, v.year) === 1),
		goal("dvbt", "Finde das erste digitale Fernsehen über die Antenne.", (v) => v.fam === 1 && generationAt(1, v.year) === 2),
	],
};

const adLab: LabDefinition = {
	kind: "ad-converter",
	title: "Aus einer Sinusspannung werden Bits",
	intro: "Ein Mikrofon liefert eine Sinusspannung. Der Wandler misst sie in gleichen Zeitabständen (Abtasten), rundet jeden Messwert auf eine Stufe (Quantisieren) und schreibt die Stufe als Binärzahl (Codieren).",
	params: [
		{ ...select("n", "Messwerte pro Schwingung", SAMPLE_COUNTS.map(String)), value: 0 },
		slider("bits", "Auflösung", 1, 6, 2, "Bit"),
	],
	readouts: [
		{ key: "levels", label: "Stufen", digits: 0, emphasis: true, compute: (v) => levels(v.bits) },
		{ key: "error", label: "größte Rundungsabweichung", unit: "% des Bereichs", digits: 1, compute: (v) => roundingError(v.bits) },
		{ key: "data", label: "Bits pro Schwingung", digits: 0, compute: (v) => SAMPLE_COUNTS[v.n] * v.bits },
		{ key: "codes", label: "erste Messwerte als Code", compute: (v) => samples(SAMPLE_COUNTS[v.n], v.bits).slice(0, 4).map((s) => binaryCode(s.level, v.bits)).join(" · ") },
	],
	goals: [
		goal("eight", "Stelle eine Auflösung ein, die genau 8 Stufen unterscheidet.", (v) => levels(v.bits) === 8),
		goal("fine", "Bilde die Sinusspannung so genau ab, dass die Rundungsabweichung unter 2 % liegt und mindestens 16 Messwerte pro Schwingung genommen werden.", (v) => roundingError(v.bits) < 2 && SAMPLE_COUNTS[v.n] >= 16),
		goal("square", "Mache aus der Sinusspannung mit 16 oder mehr Messwerten eine Rechteckspannung: Es bleiben nur zwei Stufen.", (v) => v.bits === 1 && SAMPLE_COUNTS[v.n] >= 16),
	],
};

const binaryLab: LabDefinition = {
	kind: "binary",
	title: "Ein Byte: acht Schalter",
	intro: "Jeder Schalter ist ein Bit: 0 oder 1. Von rechts nach links verdoppelt sich der Stellenwert. Schalte Bits ein und lies die Dezimalzahl ab.",
	params: PLACE_VALUES.map((value, i) => ({ ...select("b" + i, value + "er-Stelle", ["0", "1"]) })),
	readouts: [
		{ key: "dec", label: "Dezimalzahl", digits: 0, emphasis: true, compute: (v) => byteValue(PLACE_VALUES.map((_p, i) => v["b" + i])) },
		{ key: "bin", label: "Binärzahl", compute: (v) => PLACE_VALUES.map((_p, i) => v["b" + i]).join("") },
		{ key: "sum", label: "Rechnung", compute: (v) => {
			const parts = PLACE_VALUES.filter((_p, i) => v["b" + i] === 1).map(String);
			return parts.length ? parts.join(" + ") : "kein Bit gesetzt";
		} },
	],
	goals: [
		goal("thirteen", "Stelle die Zahl 13 dar.", (_v, r) => r.dec === 13),
		goal("hundred", "Stelle die Zahl 100 dar.", (_v, r) => r.dec === 100),
		goal("max", "Stelle die größte Zahl dar, die in ein Byte passt.", (_v, r) => r.dec === 255),
	],
};

const gateLab: LabDefinition = {
	kind: "logic-gates",
	title: "Transistoren als Schalter: UND, ODER, NICHT",
	intro: "Ein Transistor schaltet einen Stromkreis, wenn an seinem Eingang Spannung liegt (1). Zwei Transistoren hintereinander ergeben UND, nebeneinander ODER; ein Transistor, der die Lampe kurzschließt, ergibt NICHT.",
	params: [select("g", "Schaltung", GATES), select("a", "Eingang A", ["0 (aus)", "1 (an)"]), { ...select("b", "Eingang B", ["0 (aus)", "1 (an)"]), showIf: (v) => v.g !== 2 }],
	readouts: [
		{ key: "y", label: "Ausgang Y (Lampe)", digits: 0, emphasis: true, compute: (v) => gateOutput(v.g, v.a, v.b) },
		{ key: "rule", label: "Regel", compute: (v) => ["Y = 1 nur, wenn A und B 1 sind.", "Y = 1, wenn A oder B (oder beide) 1 sind.", "Y ist immer das Gegenteil von A."][v.g] },
	],
	goals: [
		goal("and", "Bringe die Lampe der UND-Schaltung zum Leuchten.", (v) => v.g === 0 && gateOutput(0, v.a, v.b) === 1),
		goal("or", "Zeige bei der ODER-Schaltung: Ein einziger Eingang genügt.", (v) => v.g === 1 && v.a + v.b === 1),
		goal("not", "Lass die Lampe der NICHT-Schaltung leuchten.", (v) => v.g === 2 && v.a === 0),
	],
};

const linkLab: LabDefinition = {
	kind: "transmission",
	title: "Daten senden: Funk, Kabel, Licht",
	intro: "Wähle eine Verbindung und eine Datei. Die Übertragungszeit folgt aus Datenmenge und Datenrate. Die Datenraten sind typische, gerundete Modellwerte; im Alltag schwanken sie stark.",
	params: [select("link", "Verbindung", LINKS.map((l) => l.name)), select("file", "Datei", FILE_SIZES.map((f) => f.name))],
	readouts: [
		{ key: "time", label: "Übertragungszeit", unit: "s", digits: 1, emphasis: true, compute: (v) => transferTime(FILE_SIZES[v.file].mb, LINKS[v.link].rate) },
		{ key: "rate", label: "Datenrate", unit: "Mbit/s", digits: 0, compute: (v) => LINKS[v.link].rate },
		{ key: "carrier", label: "Träger", compute: (v) => LINKS[v.link].carrier },
		{ key: "security", label: "Sicherheit", compute: (v) => LINKS[v.link].security },
		{ key: "interference", label: "Störanfälligkeit", compute: (v) => LINKS[v.link].interference },
	],
	goals: [
		goal("fast", "Übertrage das Video (100 MB) in weniger als einer Sekunde.", (v) => v.file === 1 && transferTime(100, LINKS[v.link].rate) < 1),
		goal("slow", "Zeige, dass das Video über Bluetooth länger als fünf Minuten braucht.", (v) => v.file === 1 && v.link === 0),
		goal("radio", "Finde eine Funkverbindung, die das Spiel-Update (500 MB) in unter 30 Sekunden lädt.", (v) => v.file === 2 && LINKS[v.link].carrier.startsWith("Funk") && transferTime(500, LINKS[v.link].rate) < 30),
	],
};

const storageLab: LabDefinition = {
	kind: "storage-media",
	title: "Wohin mit den Daten?",
	intro: "Wähle einen Speicher und einen Inhalt. Der Balken zeigt, welcher Teil des Speichers belegt wäre. Die Kapazitäten sind übliche Größen; 1 GB = 1000 MB, 1 TB = 1000 GB.",
	params: [select("m", "Speicher", MEDIA.map((m) => m.name)), select("c", "Inhalt", CONTENTS.map((c) => c.name))],
	readouts: [
		{ key: "fill", label: "belegt", unit: "%", digits: 1, emphasis: true, compute: (v) => fill(v.m, v.c) },
		{ key: "fits", label: "passt?", compute: (v) => (fill(v.m, v.c) <= 100 ? "ja" : "nein, zu groß") },
		{ key: "capacity", label: "Kapazität", compute: (v) => sizeText(MEDIA[v.m].mb) },
		{ key: "kind", label: "Speicherart", compute: (v) => MEDIA[v.m].kind },
		{ key: "how", label: "So wird gespeichert", compute: (v) => MEDIA[v.m].how },
	],
	goals: [
		goal("film", "Speichere den Spielfilm auf einer optischen Scheibe, auf die er passt.", (v) => v.c === 1 && MEDIA[v.m].kind === "optisch" && fill(v.m, v.c) <= 100),
		goal("archive", "Speichere das Video-Archiv auf einem magnetischen Speicher.", (v) => v.c === 3 && MEDIA[v.m].kind === "magnetisch"),
		goal("photos", "Speichere die 10 000 Fotos auf einem Speicher ohne bewegliche Teile.", (v) => v.c === 2 && !MEDIA[v.m].moving && fill(v.m, v.c) <= 100),
	],
};

const balanceLab: LabDefinition = {
	kind: "digital-balance",
	title: "Digitaler Alltag: Was ist ein guter Umgang?",
	intro: "Wähle eine Situation und entscheide, wie du handelst. Die Rückmeldung nennt den Bereich (Datenschutz, Datenübertragung, Gesundheit, Sozialverhalten, Energie und Rohstoffe) und begründet.",
	params: scenarioParams(DIGITAL_SCENARIOS),
	readouts: scenarioReadouts(DIGITAL_SCENARIOS),
	goals: [
		goal("app", "Entscheide richtig bei der Taschenlampen-App.", (v) => scenarioSolved(DIGITAL_SCENARIOS, v, 1)),
		goal("wlan", "Entscheide richtig beim offenen WLAN im Café.", (v) => scenarioSolved(DIGITAL_SCENARIOS, v, 2)),
		goal("photo", "Entscheide richtig beim Foto in der Klassengruppe.", (v) => scenarioSolved(DIGITAL_SCENARIOS, v, 4)),
	],
};

export const STAGE_DIGITALTECHNIK = makeStage(
	{
		id: "digitaltechnik",
		stageNumber: 2,
		title: "Lebensgrundlage digitale Technik",
		subtitle: "Analog und digital, Binärzahlen, Transistoren, Datenübertragung und Speicher",
		icon: "💾",
		accent: "#2f5fb3",
		badgeTitle: "Digitalprofi",
		lehrplanLabel: "NT M10 · LB 2 Lebensgrundlage digitale Technik",
	},
	[
		{
			id: "digitale-geraete",
			title: "Wie Geräte digital wurden",
			subtitle: "Beschreibe die Vorteile der Digitaltechnik an der Entwicklung von Geräten aus deinem Alltag.",
			section: "2",
			why: "Deine Großeltern drehten eine Wählscheibe, du wischst über einen Bildschirm. Wer weiß, was sich dabei geändert hat, versteht, warum fast jedes Gerät heute digital arbeitet.",
			text: [
				"Ein <strong>analoges Gerät</strong> verarbeitet Signale, die sich stufenlos ändern: Die Rille einer Schallplatte folgt der Schallschwingung, das Telefon schickt die Stimme als schwankende Spannung durch das Kabel. Jede Störung und jede Kopie verändert ein analoges Signal ein wenig; es rauscht.",
				"Ein <strong>digitales Gerät</strong> wandelt das Signal in Zahlen um, gespeichert als <strong>Bits</strong> (0 oder 1). Kleine Störungen ändern daran nichts, solange 0 und 1 unterscheidbar bleiben. Darum sind digitale Kopien gleich gut wie das Original. Daten lassen sich außerdem <strong>packen</strong> (komprimieren), verschlüsselt übertragen und in einem Gerät zusammenführen: Das Smartphone ist Telefon, Kamera, Musikspieler und Navi zugleich.",
				"So verlief es bei vielen Geräten: Telefon am Kabel → analoges Autotelefon (C‑Netz, um 1985) → digitales Handy im D‑Netz (ab 1992) → Smartphone (ab 2007). Musik: Schallplatte → Kassette (1963) → CD (1982) → MP3-Datei. Fernsehen: Schwarz-Weiß (1952) → Farbe (1967) → digitales Antennenfernsehen DVB‑T (ab 2003). Wie es bei einem Gerät in deiner Familie war, kannst du selbst recherchieren, zum Beispiel durch Fragen an Eltern und Großeltern.",
			],
			example: "Eine Kassette wird überspielt, und von der Kopie wird wieder eine Kopie gezogen: Jedes Mal kommt Rauschen dazu. Eine MP3-Datei wird zehnmal weitergeschickt: Die zehnte Datei hat genau dieselben Bits wie die erste und klingt genauso.",
			rule: "Analoge Signale ändern sich stufenlos und werden durch Störungen und Kopien schlechter. Digitale Geräte speichern Bits: störungsarm, verlustfrei kopierbar, packbar und in einem Gerät kombinierbar.",
			formulas: [
				{ name: "Vorteile digitaler Technik", html: "störungsarm · verlustfrei kopierbar · Daten lassen sich packen und verschlüsseln · viele Funktionen in einem Gerät", quantities: "" },
				{ name: "Entwicklung", html: "Schallplatte → Kassette → CD → MP3 · Telefon am Kabel → C‑Netz → D‑Netz → Smartphone", quantities: "analog → digital" },
			],
			quiz: { q: "Warum klingt die zehnte Kopie einer MP3-Datei so gut wie das Original?", right: "Die Bits werden unverändert kopiert.", wrong: ["Weil MP3-Dateien kein Rauschen enthalten dürfen", "Weil das Handy die Kopie neu aufnimmt"], why: "Digital heißt: Es wird eine Folge von Zahlen kopiert, nicht eine Schwingung nachgeformt." },
			lab: historyLab,
			exercises: [
				choicePool("analog-oder-digital", "analog: stufenlos (Rille, Magnetband, Spannung) · digital: Bits (0 und 1)", [
					{ q: "Welches Gerät arbeitet analog?", right: "ein Plattenspieler", wrong: ["ein MP3-Player", "ein Smartphone"], why: "Die Nadel folgt der Form der Rille." },
					{ q: "Welches Musikmedium speicherte Musik zuerst als Bits?", right: "die CD", wrong: ["die Kompaktkassette", "die Schallplatte"], why: "Die CD kam 1982 auf den Markt." },
					{ q: "Was speichert ein digitales Gerät?", right: "eine Folge von Bits, also Nullen und Einsen", wrong: ["eine Rille, die der Schwingung folgt", "magnetische Muster, die der Schwingung folgen"], why: "Alles wird als Zahlen gespeichert." },
				], [
					{ q: "Warum passen im digitalen Antennenfernsehen mehr Programme auf dieselbe Frequenz?", right: "Die Daten werden gepackt, sodass mehrere Programme in den Platz eines analogen passen.", wrong: ["Weil digitale Sender stärker senden", "Weil das Bild kleiner ist"], why: "Komprimierung ist ein Vorteil digitaler Daten." },
					{ q: "Warum rauscht eine Kopie einer Kassette stärker als das Original?", right: "Bei jeder analogen Kopie kommen kleine Störungen dazu.", wrong: ["Weil Kassetten digital sind", "Weil das Band beim Abspielen schneller wird"], why: "Analoge Signale verändern sich bei jeder Übertragung ein wenig." },
					{ q: "Welche Folge zeigt die Entwicklung des Telefons richtig?", right: "Telefon am Kabel → analoges Autotelefon → digitales Handy → Smartphone", wrong: ["Smartphone → Handy → Telefon am Kabel", "digitales Handy → analoges Autotelefon → Smartphone"], why: "Erst analog, dann digital, dann viele Funktionen in einem Gerät." },
				]),
				choicePool("vorteile", "störungsarm · verlustfrei kopierbar · packbar · ein Gerät, viele Funktionen", [
					{ q: "Welcher Vorteil gehört zur Digitaltechnik?", right: "Kopien sind so gut wie das Original.", wrong: ["Geräte brauchen keinen Strom.", "Signale ändern sich stufenlos."], why: "Bits werden exakt kopiert." },
					{ q: "Was ist mit „ein Gerät, viele Funktionen“ gemeint?", right: "Ein Smartphone ersetzt Telefon, Kamera, Musikspieler und Navi.", wrong: ["Ein Telefon hat viele Tasten.", "Ein Fernseher hat viele Programme."], why: "Alle Daten sind Bits und laufen über denselben Prozessor." },
					{ q: "Was bedeutet „Daten packen“?", right: "Daten so umrechnen, dass sie weniger Speicher brauchen", wrong: ["Daten in einen Karton legen", "Daten auf zwei Geräte verteilen"], why: "Man nennt das auch Komprimieren, zum Beispiel bei MP3." },
				], [
					{ q: "Ein Video wird per Funk übertragen und dabei leicht gestört. Warum sieht es trotzdem oft fehlerfrei aus?", right: "Solange 0 und 1 unterscheidbar bleiben, kommen dieselben Bits an.", wrong: ["Weil Funk nie gestört wird", "Weil das Video analog ist"], why: "Digitale Signale vertragen kleine Störungen." },
					{ q: "Warum sind heute viele einzelne Geräte, etwa Wecker und Fotoapparat, seltener geworden?", right: "Ihre Funktionen stecken im Smartphone.", wrong: ["Weil sie verboten wurden", "Weil sie analog nicht funktionieren"], why: "Digitale Technik bündelt Funktionen in einem Gerät." },
					{ q: "Was ist ein Nachteil, der mit der Digitaltechnik dazukam?", right: "Persönliche Daten lassen sich leicht kopieren und weitergeben.", wrong: ["Musik klingt immer schlechter.", "Kopien rauschen stärker."], why: "Darum ist Datenschutz wichtig (Lektion Chancen und Risiken)." },
				]),
				choicePool("recherche", "Zeitzeugen fragen · Quellen mit Datum nutzen · analog oder digital prüfen", [
					{ q: "Wie findest du am einfachsten heraus, welches Telefon deine Großeltern als Jugendliche hatten?", right: "Du fragst sie und lässt dir erzählen oder Fotos zeigen.", wrong: ["Du rätst.", "Du schaust in die Bedienungsanleitung deines Handys."], why: "Zeitzeugen sind eine gute Quelle für den Alltag." },
					{ q: "Woran erkennst du, ob ein altes Gerät analog arbeitete?", right: "Es speichert oder sendet das Signal als stufenlose Form, z. B. als Rille oder Magnetspur.", wrong: ["Es ist schwer.", "Es hat einen Bildschirm."], why: "Entscheidend ist die Form des Signals, nicht das Gehäuse." },
					{ q: "Was gehört zu einer guten Recherche im Internet?", right: "Mehrere Quellen vergleichen und auf Datum und Herausgeber achten", wrong: ["Nur das erste Suchergebnis lesen", "Nur Videos ohne Quellenangabe nutzen"], why: "So vermeidest du Fehler." },
				], [
					{ q: "Du findest zwei Jahreszahlen für die erste CD: 1982 und 1990. Was tust du?", right: "Eine weitere verlässliche Quelle prüfen, z. B. ein Museum oder Lexikon", wrong: ["Die spätere Zahl nehmen", "Den Mittelwert bilden"], why: "Widersprüche klärt man mit weiteren Quellen." },
					{ q: "Welche Quelle ist für die Geschichte des Fernsehens in Deutschland am verlässlichsten?", right: "die Seite eines Technikmuseums oder einer Rundfunkanstalt", wrong: ["ein anonymer Kommentar unter einem Video", "eine Werbeanzeige für Fernseher"], why: "Sie nennen Herausgeber und Belege." },
					{ q: "Du stellst die Entwicklung eines Geräts als Zeitleiste dar. Was gehört dazu?", right: "Jahreszahlen, Gerätenamen und der Vermerk analog oder digital", wrong: ["nur Bilder ohne Jahreszahlen", "nur die heutigen Preise"], why: "So wird der Wandel sichtbar." },
				]),
			],
			done: "Du beschreibst, wie Geräte aus deinem Alltag digital wurden und welche Vorteile das brachte.",
		},
		{
			id: "analog-digital",
			title: "Analoge und digitale Signale",
			subtitle: "Unterscheide analoge und digitale Signale und erkläre die Analog-Digital-Wandlung.",
			section: "2",
			why: "Dein Handy-Mikrofon liefert eine Sinusspannung, gespeichert wird eine Folge von Bits. Dazwischen arbeitet in jedem Handy ein Analog-Digital-Wandler.",
			text: [
				"Ein <strong>analoges Signal</strong> kann jeden Wert zwischen Minimum und Maximum annehmen, zum Beispiel die Spannung eines Mikrofons bei einem Ton: Im Spannungs-Zeit-Diagramm ist das eine <strong>Sinusspannung</strong>. Ein <strong>digitales Signal</strong> kennt nur bestimmte Werte, im einfachsten Fall zwei: 0 und 1. Im Spannungs-Zeit-Diagramm ist das eine <strong>Rechteckspannung</strong>.",
				"Der <strong>Analog-Digital-Wandler (A/D-Wandler)</strong> arbeitet in drei Schritten. <strong>Abtasten</strong>: Er misst die Spannung in gleichen Zeitabständen. <strong>Quantisieren</strong>: Er rundet jeden Messwert auf eine von wenigen Stufen. Mit n Bit gibt es 2<sup>n</sup> Stufen: 1 Bit → 2 Stufen, 3 Bit → 8 Stufen, 8 Bit → 256 Stufen. <strong>Codieren</strong>: Er schreibt die Nummer der Stufe als Binärzahl.",
				"Je öfter abgetastet wird und je mehr Bit pro Messwert verwendet werden, desto genauer gibt das digitale Signal das analoge wieder, aber desto mehr Daten entstehen. Eine Musik-CD tastet 44 100-mal pro Sekunde ab, mit 16 Bit pro Messwert und zwei Kanälen (Stereo).",
			],
			example: "Ein Wandler mit 3 Bit unterscheidet 2 · 2 · 2 = 8 Stufen (0 bis 7). Liegt ein Messwert genau in der Mitte des Bereichs, wird er auf Stufe 3 oder 4 gerundet; Stufe 4 wird als 100 gespeichert. Bei 16 Messwerten pro Schwingung entstehen 16 · 3 = 48 Bit pro Schwingung.",
			rule: "Analog: stufenlose Werte (Sinusspannung). Digital: nur bestimmte Werte (Rechteckspannung). A/D-Wandlung: abtasten, auf 2ⁿ Stufen runden, als Binärzahl codieren. Mehr Messwerte und mehr Bit: genauer, aber mehr Daten.",
			formulas: [
				{ name: "Stufen eines Wandlers", html: "Stufen = 2<sup>n</sup>", quantities: "n Bit pro Messwert" },
				{ name: "Datenmenge", html: "Bits = Anzahl der Messwerte · Bit pro Messwert", quantities: "bei Stereo mal 2" },
			],
			quiz: { q: "Wie viele Stufen unterscheidet ein Wandler mit 4 Bit?", right: "16", wrong: ["8", "4"], why: "2 · 2 · 2 · 2 = 16." },
			lab: adLab,
			exercises: [
				{
					id: "stufen",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([2, 3, 5, 6]);
							return numberTask(level, {
								prompt: `Ein A/D-Wandler speichert jeden Messwert mit ${n} Bit. Wie viele Stufen kann er unterscheiden?`,
								given: [`${n} Bit pro Messwert`],
								hint: "Stufen = 2<sup>n</sup>",
								answer: 2 ** n,
								unit: "Stufen",
								digits: 0,
								steps: [`2 hoch ${n}`, Array(n).fill("2").join(" · "), `<strong>${2 ** n} Stufen</strong>`],
								slips: [{ value: 2 * n, hint: "Jedes Bit verdoppelt die Zahl der Stufen: rechne 2 hoch n, nicht 2 mal n." }],
							});
						}
						const n = rng.pick([7, 8, 10]);
						return numberTask(level, {
							prompt: `Ein Thermometer zeigt Temperaturen von 0 °C bis 100 °C. Sein Wandler arbeitet mit ${n} Bit. In wie viele Stufen teilt er den Bereich ein?`,
							given: [`${n} Bit`],
							hint: "",
							answer: 2 ** n,
							unit: "Stufen",
							digits: 0,
							steps: [`Jedes Bit verdoppelt die Zahl der Stufen: 2 hoch ${n}.`, `2<sup>${n}</sup> = ${fmt(2 ** n, 0)}`, `<strong>${fmt(2 ** n, 0)} Stufen</strong>: Eine Stufe ist rund ${fmt(100 / (2 ** n - 1), 2)} °C breit.`],
							slips: [{ value: 2 * n, hint: "Rechne 2 hoch n, nicht 2 mal n." }, { value: 100, hint: "Die Zahl der Stufen hängt von den Bits ab, nicht vom Messbereich." }],
						});
					},
				},
				{
					id: "datenmenge",
					make: (rng, level) => {
						if (level === 1) {
							const rate = rng.pick([1000, 8000, 16000]);
							const bits = rng.pick([8, 12, 16]);
							return numberTask(level, {
								prompt: `Ein Wandler tastet ${fmt(rate, 0)}-mal pro Sekunde ab und speichert jeden Messwert mit ${bits} Bit. Wie viele Bit entstehen pro Sekunde?`,
								given: [`${fmt(rate, 0)} Messwerte pro Sekunde`, `${bits} Bit pro Messwert`],
								hint: "Bits = Anzahl der Messwerte · Bit pro Messwert",
								answer: rate * bits,
								unit: "Bit",
								digits: 0,
								steps: ["Messwerte mal Bit pro Messwert.", `${fmt(rate, 0)} · ${bits}`, `<strong>${fmt(rate * bits, 0)} Bit</strong> pro Sekunde`],
								slips: [{ value: rate, hint: "Jeder Messwert braucht mehrere Bit: multipliziere mit den Bit pro Messwert." }],
							});
						}
						const minutes = rng.pick([1, 3, 4]);
						const mb = (44100 * 16 * 2 * 60 * minutes) / 8 / 1e6;
						return numberTask(level, {
							prompt: `Eine Musik-CD speichert 44 100 Messwerte pro Sekunde, je 16 Bit, in zwei Kanälen (Stereo). Wie viele Megabyte belegt ein Lied von ${minutes} Minute${minutes > 1 ? "n" : ""}? (1 Byte = 8 Bit, 1 MB = 1 000 000 Byte)`,
							given: ["44 100 Messwerte pro Sekunde", "16 Bit, 2 Kanäle", `${minutes} min`],
							hint: "",
							answer: mb,
							unit: "MB",
							digits: 1,
							steps: [
								`Bit pro Sekunde: 44 100 · 16 · 2 = ${fmt(44100 * 32, 0)} Bit`,
								`mal ${60 * minutes} s, durch 8 für Byte, durch 1 000 000 für MB`,
								`<strong>${fmt(mb, 1)} MB</strong>`,
							],
							slips: [{ value: mb * 8, hint: "Teile die Bits noch durch 8, um Byte zu erhalten." }, { value: mb / 2, hint: "Stereo heißt zwei Kanäle: multipliziere mit 2." }],
						});
					},
				},
				choicePool("signale", "Sinusspannung analog · Rechteckspannung digital · abtasten, quantisieren, codieren", [
					{ q: "Welche Spannung ist ein digitales Signal?", right: "eine Rechteckspannung mit zwei Werten", wrong: ["eine Sinusspannung", "eine stufenlos steigende Spannung"], why: "Sie springt nur zwischen 0 und 1." },
					{ q: "Was bedeutet Abtasten?", right: "die Spannung in gleichen Zeitabständen messen", wrong: ["die Spannung verstärken", "die Messwerte löschen"], why: "Es ist der erste Schritt der A/D-Wandlung." },
					{ q: "Was passiert beim Quantisieren?", right: "Jeder Messwert wird auf eine von wenigen Stufen gerundet.", wrong: ["Die Messwerte werden addiert.", "Das Signal wird hörbar gemacht."], why: "Die Zahl der Stufen hängt von den Bits ab." },
				], [
					{ q: "Warum klingt eine Aufnahme mit nur 1 Bit pro Messwert schlecht?", right: "Es gibt nur zwei Stufen; aus der Sinusspannung wird eine Rechteckspannung.", wrong: ["Weil 1 Bit zu viele Daten erzeugt", "Weil dann nicht abgetastet wird"], why: "Die feinen Zwischenwerte gehen verloren." },
					{ q: "Was ändert sich, wenn ein Wandler doppelt so oft abtastet?", right: "Das Signal wird genauer erfasst, es entsteht doppelt so viel Datenmenge.", wrong: ["Es entstehen weniger Daten.", "Die Zahl der Stufen verdoppelt sich."], why: "Die Stufen hängen von den Bits ab, die Datenmenge von beidem." },
					{ q: "Ein Fieberthermometer zeigt 37,4 °C an, obwohl die Temperatur 37,43 °C ist. Woran liegt das?", right: "Der Wandler rundet auf seine Stufen.", wrong: ["Das Thermometer ist analog.", "Die Temperatur wurde nicht abgetastet."], why: "Quantisieren heißt runden." },
				]),
			],
			done: "Du unterscheidest analoge und digitale Signale und erklärst, wie ein A/D-Wandler arbeitet.",
		},
		{
			id: "binaersystem",
			title: "Das Binärsystem",
			subtitle: "Wandle natürliche Zahlen ins Binärsystem um und erkläre, wie ein Computer Daten verarbeitet.",
			section: "2",
			why: "Ein Prozessor kennt nur zwei Zustände: Strom an oder aus. Damit er mit Zahlen, Buchstaben und Bildern rechnen kann, schreibt er alles im Binärsystem.",
			text: [
				"Im <strong>Dezimalsystem</strong> haben die Stellen die Werte 1, 10, 100, … Im <strong>Binärsystem</strong> (Zweiersystem) gibt es nur die Ziffern 0 und 1, und die Stellenwerte verdoppeln sich von rechts nach links: 1, 2, 4, 8, 16, 32, 64, 128. Die Binärzahl 1101 bedeutet 8 + 4 + 0 + 1 = 13.",
				"<strong>Dezimal → binär</strong>: Teile die Zahl immer wieder durch 2 und notiere den Rest (0 oder 1). Lies die Reste von unten nach oben. Oder: Suche den größten Stellenwert, der hineinpasst, ziehe ihn ab und mache mit dem Rest weiter.",
				"Eine Binärstelle heißt <strong>Bit</strong>. 8 Bit sind ein <strong>Byte</strong>; ein Byte kann die Zahlen 0 bis 255 darstellen. Größere Datenmengen: 1 <strong>Gigabyte</strong> (GB) = 1 000 000 000 Byte, 1 <strong>Terabyte</strong> (TB) = 1000 GB. (Manche Programme rechnen mit 1024 statt 1000.) Der Prozessor speichert jedes Bit als Zustand eines Transistors: an (1) oder aus (0).",
			],
			example: "26 ins Binärsystem: 26 : 2 = 13 Rest 0; 13 : 2 = 6 Rest 1; 6 : 2 = 3 Rest 0; 3 : 2 = 1 Rest 1; 1 : 2 = 0 Rest 1. Von unten gelesen: 11010. Probe: 16 + 8 + 2 = 26.",
			rule: "Binärsystem: nur 0 und 1, Stellenwerte 1, 2, 4, 8, 16, … Umrechnen: fortlaufend durch 2 teilen und die Reste von unten lesen. 1 Byte = 8 Bit, 1 GB = 1 000 000 000 Byte, 1 TB = 1000 GB.",
			formulas: [
				{ name: "Stellenwerte", html: "… 128 · 64 · 32 · 16 · 8 · 4 · 2 · 1", quantities: "jede Stelle doppelt so viel wie die rechte" },
				{ name: "Einheiten", html: "1 Byte = 8 Bit · 1 GB = 10<sup>9</sup> Byte · 1 TB = 1000 GB", quantities: "" },
			],
			quiz: { q: "Welche Dezimalzahl ist die Binärzahl 1010?", right: "10", wrong: ["1010", "5"], why: "8 + 0 + 2 + 0 = 10." },
			lab: binaryLab,
			exercises: [
				{
					id: "dezimal-binaer",
					make: (rng, level) => {
						const n = level === 1 ? rng.int(5, 31) : rng.int(65, 250);
						const bin = toBinary(n);
						const reversed = bin.split("").reverse().join("");
						return numberTask(level, {
							prompt: level === 1 ? `Schreibe die Dezimalzahl ${n} als Binärzahl.` : `Ein Sensor meldet den Messwert ${n}. Wie lautet das Byte, das der Prozessor speichert? (Führende Nullen darfst du weglassen.)`,
							given: [`Dezimalzahl ${n}`],
							hint: "Fortlaufend durch 2 teilen, Reste von unten nach oben lesen. Stellenwerte: 128, 64, 32, 16, 8, 4, 2, 1",
							label: "Binärzahl",
							answer: Number(bin),
							unit: "",
							digits: 0,
							steps: [
								`Stellenwerte, die hineinpassen: ${PLACE_VALUES.filter((p) => (n & p) !== 0).join(" + ")} = ${n}`,
								"An diese Stellen eine 1 schreiben, sonst eine 0.",
								`<strong>${bin}</strong>`,
							],
							slips: [{ value: Number(reversed), hint: "Lies die Reste von unten nach oben; die letzte Division liefert die vorderste Ziffer." }],
						});
					},
				},
				{
					id: "binaer-dezimal",
					make: (rng, level) => {
						const n = level === 1 ? rng.int(5, 31) : rng.int(100, 255);
						const bin = toBinary(n);
						const parts = bin.split("").map((d, i) => (d === "1" ? 2 ** (bin.length - 1 - i) : 0)).filter((p) => p > 0);
						return numberTask(level, {
							prompt: level === 1 ? `Welche Dezimalzahl ist die Binärzahl ${bin}?` : `Im Speicher steht das Byte ${bin.padStart(8, "0")}. Welche Dezimalzahl ist das?`,
							given: [`Binärzahl ${bin}`],
							hint: "Stellenwerte von rechts: 1, 2, 4, 8, 16, … Addiere die Werte der Stellen mit einer 1.",
							answer: n,
							unit: "",
							digits: 0,
							steps: ["Stellenwerte der Einsen bestimmen.", parts.join(" + "), `<strong>${n}</strong>`],
							slips: [{ value: bin.split("").filter((d) => d === "1").length, hint: "Zähle nicht die Einsen, sondern addiere ihre Stellenwerte." }],
						});
					},
				},
				{
					id: "einheiten",
					make: (rng, level) => {
						if (level === 1) {
							const bytes = rng.pick([4, 16, 64]);
							return numberTask(level, {
								prompt: `Wie viele Bit sind ${bytes} Byte?`,
								given: [`${bytes} Byte`],
								hint: "1 Byte = 8 Bit",
								answer: bytes * 8,
								unit: "Bit",
								digits: 0,
								steps: ["Byte mal 8.", `${bytes} · 8`, `<strong>${bytes * 8} Bit</strong>`],
								slips: [{ value: bytes / 8, hint: "Ein Byte hat 8 Bit; multipliziere mit 8." }],
							});
						}
						const gb = rng.pick([32, 64, 128]);
						const photo = rng.pick([4, 5, 8]);
						const count = (gb * 1000) / photo;
						return numberTask(level, {
							prompt: `Auf einer Speicherkarte mit ${gb} GB sollen Fotos zu je ${photo} MB gespeichert werden. Wie viele Fotos passen höchstens darauf? (1 GB = 1000 MB)`,
							given: [`${gb} GB`, `${photo} MB pro Foto`],
							hint: "",
							answer: count,
							unit: "Fotos",
							digits: 0,
							steps: [`${gb} GB = ${fmt(gb * 1000, 0)} MB`, `${fmt(gb * 1000, 0)} : ${photo}`, `<strong>${fmt(count, 0)} Fotos</strong>`],
							slips: [{ value: gb / photo, hint: "Rechne zuerst GB in MB um: 1 GB = 1000 MB." }],
						});
					},
				},
			],
			done: "Du rechnest Zahlen ins Binärsystem um und kennst Bit, Byte, Gigabyte und Terabyte.",
		},
		{
			id: "logische-schaltungen",
			title: "Transistoren und logische Schaltungen",
			subtitle: "Beschreibe mit UND, ODER und NICHT, wie Transistoren im Prozessor digitale Signale verarbeiten.",
			section: "2",
			why: "In deinem Handy-Prozessor schalten Milliarden Transistoren. Jeder einzelne macht etwas sehr Einfaches; zusammen rechnen sie alles, was du auf dem Bildschirm siehst.",
			text: [
				"Ein <strong>Transistor</strong> ist ein elektronischer Schalter ohne bewegliche Teile. Liegt an seinem Steueranschluss eine kleine Spannung (1), leitet er und schaltet einen Stromkreis ein; liegt keine an (0), sperrt er. Aus Transistoren baut man <strong>logische Schaltungen</strong>, die aus Eingängen (0 oder 1) einen Ausgang berechnen.",
				"<strong>UND</strong>: Zwei Transistoren in Reihe; der Ausgang ist nur 1, wenn A <em>und</em> B 1 sind. <strong>ODER</strong>: Zwei Transistoren parallel; der Ausgang ist 1, wenn A <em>oder</em> B (oder beide) 1 sind. <strong>NICHT</strong>: Der Ausgang ist das Gegenteil des Eingangs. Eine <strong>Wahrheitstabelle</strong> listet alle Kombinationen der Eingänge auf: Bei zwei Eingängen sind es 2 · 2 = 4.",
				"Ein Prozessor verknüpft sehr viele solche Schaltungen. Schon das Addieren zweier Bits gelingt mit UND, ODER und NICHT. Im Unterricht kannst du einfache Schaltungen mit Tastern, Lämpchen oder Transistoren selbst aufbauen und testen; hier im Labor probierst du sie im Modell aus.",
			],
			example: "Eine Alarmanlage soll klingeln, wenn sie eingeschaltet ist (A = 1) UND ein Fenster geöffnet wird (B = 1). Wahrheitstabelle: 0 0 → 0, 0 1 → 0, 1 0 → 0, 1 1 → 1. Nur in einer der vier Zeilen klingelt es.",
			rule: "Ein Transistor ist ein elektronischer Schalter. UND: Ausgang 1 nur, wenn alle Eingänge 1 sind (Reihenschaltung). ODER: Ausgang 1, wenn mindestens ein Eingang 1 ist (Parallelschaltung). NICHT: kehrt den Eingang um. n Eingänge: 2ⁿ Zeilen in der Wahrheitstabelle.",
			formulas: [
				{ name: "UND · ODER · NICHT", html: "UND: 1 1 → 1, sonst 0 · ODER: 0 0 → 0, sonst 1 · NICHT: 0 → 1, 1 → 0", quantities: "Wahrheitstabellen" },
				{ name: "Zeilen der Wahrheitstabelle", html: "Zeilen = 2<sup>n</sup>", quantities: "n Eingänge" },
			],
			quiz: { q: "Wann liefert eine ODER-Schaltung mit zwei Eingängen eine 0?", right: "nur wenn beide Eingänge 0 sind", wrong: ["wenn beide Eingänge 1 sind", "wenn genau ein Eingang 1 ist"], why: "Schon ein Eingang mit 1 genügt für eine 1." },
			lab: gateLab,
			exercises: [
				choicePool("gatter", "UND: alle 1 · ODER: mindestens eine 1 · NICHT: umkehren", [
					{ q: "UND-Schaltung: A = 1, B = 0. Was ist der Ausgang?", right: "0", wrong: ["1", "2"], why: "Bei UND müssen beide Eingänge 1 sein." },
					{ q: "ODER-Schaltung: A = 0, B = 1. Was ist der Ausgang?", right: "1", wrong: ["0", "2"], why: "Ein Eingang mit 1 genügt." },
					{ q: "NICHT-Schaltung: Eingang 1. Was ist der Ausgang?", right: "0", wrong: ["1", "2"], why: "NICHT kehrt den Eingang um." },
				], [
					{ q: "Eine Lampe im Treppenhaus soll angehen, wenn unten ODER oben ein Taster gedrückt wird. Welche Schaltung passt?", right: "ODER (Taster parallel)", wrong: ["UND (Taster in Reihe)", "NICHT"], why: "Ein Taster genügt." },
					{ q: "Eine Presse startet nur, wenn beide Hände je einen Knopf drücken. Welche Schaltung schützt die Hände?", right: "UND", wrong: ["ODER", "NICHT"], why: "Beide Eingänge müssen 1 sein." },
					{ q: "Eine Nachtlampe soll leuchten, wenn der Lichtsensor kein Licht meldet. Welche Schaltung brauchst du?", right: "NICHT", wrong: ["UND", "ODER"], why: "Licht 0 → Lampe 1." },
				]),
				{
					id: "wahrheitstabelle",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([2, 3]);
							return numberTask(level, {
								prompt: `Eine logische Schaltung hat ${n} Eingänge. Wie viele Zeilen hat ihre Wahrheitstabelle?`,
								given: [`${n} Eingänge, je 0 oder 1`],
								hint: "Zeilen = 2<sup>n</sup>",
								answer: 2 ** n,
								unit: "Zeilen",
								digits: 0,
								steps: ["Jeder Eingang verdoppelt die Zahl der Kombinationen.", Array(n).fill("2").join(" · "), `<strong>${2 ** n} Zeilen</strong>`],
								slips: [{ value: 2 * n, hint: "Rechne 2 hoch n, nicht 2 mal n." }],
							});
						}
						const n = rng.pick([4, 5]);
						return numberTask(level, {
							prompt: `Eine Alarmanlage überwacht ${n} Fenster mit je einem Sensor (offen 1, zu 0). Sie löst aus, wenn mindestens ein Fenster offen ist. In wie vielen der möglichen Kombinationen löst sie aus?`,
							given: [`${n} Sensoren`, "ODER-Verknüpfung"],
							hint: "",
							answer: 2 ** n - 1,
							unit: "Kombinationen",
							digits: 0,
							steps: [`Es gibt 2<sup>${n}</sup> = ${2 ** n} Kombinationen.`, "Nur wenn alle Sensoren 0 melden, bleibt es still: eine Kombination.", `<strong>${2 ** n - 1} Kombinationen</strong>`],
							slips: [{ value: 2 ** n, hint: "Ziehe die eine Kombination ab, in der alle Fenster zu sind." }, { value: 1, hint: "Das wäre UND; hier genügt ein offenes Fenster." }],
						});
					},
				},
				choicePool("transistor", "Transistor = elektronischer Schalter · leitet bei 1, sperrt bei 0", [
					{ q: "Was ist ein Transistor im Prozessor?", right: "ein elektronischer Schalter ohne bewegliche Teile", wrong: ["eine kleine Batterie", "ein Lautsprecher"], why: "Er leitet oder sperrt je nach Steuerspannung." },
					{ q: "Wie entsteht aus zwei Transistoren eine UND-Schaltung?", right: "Man schaltet sie in Reihe.", wrong: ["Man schaltet sie parallel.", "Man lässt einen weg."], why: "Strom fließt nur, wenn beide leiten." },
					{ q: "Wie entsteht aus zwei Transistoren eine ODER-Schaltung?", right: "Man schaltet sie parallel.", wrong: ["Man schaltet sie in Reihe.", "Man vertauscht Ein- und Ausgang."], why: "Ein leitender Transistor genügt." },
				], [
					{ q: "Warum braucht ein Prozessor so viele Transistoren?", right: "Jede Rechnung wird aus sehr vielen einfachen UND-, ODER- und NICHT-Schritten zusammengesetzt.", wrong: ["Weil jeder Transistor eine ganze Zahl speichert", "Weil Transistoren schnell kaputtgehen"], why: "Ein einzelner Transistor kennt nur an und aus." },
					{ q: "Was bedeutet es, dass ein Transistor „sperrt“?", right: "Es fließt kein Strom durch ihn; das entspricht einer 0.", wrong: ["Er ist verriegelt und muss getauscht werden.", "Er speichert eine 1."], why: "Leiten = 1, sperren = 0." },
					{ q: "Warum sind Transistoren besser als mechanische Schalter im Computer?", right: "Sie schalten ohne Bewegung milliardenfach pro Sekunde und sind winzig.", wrong: ["Sie brauchen keinen Strom.", "Sie leuchten beim Schalten."], why: "Nur so passen Milliarden auf einen Chip." },
				]),
			],
			done: "Du beschreibst UND, ODER und NICHT und erklärst, wie Transistoren digitale Signale verarbeiten.",
		},
		{
			id: "datenuebertragung",
			title: "Daten übertragen mit Funk und Licht",
			subtitle: "Vergleiche Medien zur digitalen Datenübertragung nach Sicherheit, Störanfälligkeit und Geschwindigkeit.",
			section: "2",
			why: "WLAN, Bluetooth, 5G oder Glasfaser: Welche Verbindung schnell genug für dein Video ist und welche sicher genug für dein Passwort, hängt davon ab, wie die Daten reisen.",
			text: [
				"Digitale Daten reisen als <strong>elektromagnetische Schwingungen</strong>: als <strong>Funk</strong> (WLAN, Bluetooth, Mobilfunk) durch die Luft, als <strong>Licht</strong> durch eine Glasfaser oder als elektrisches Signal durch ein Kupferkabel. Der Sender prägt die Bits der Welle auf, der Empfänger liest sie wieder aus.",
				"Die <strong>Datenrate</strong> gibt an, wie viele Bit pro Sekunde übertragen werden, meist in Megabit pro Sekunde (Mbit/s). Übertragungszeit = Datenmenge : Datenrate. Achtung: Dateigrößen stehen meist in Byte, Datenraten in Bit (1 Byte = 8 Bit).",
				"Verbindungen vergleicht man nach Kriterien: <strong>Geschwindigkeit</strong> (Datenrate), <strong>Störanfälligkeit</strong> (Funk wird durch Wände, Abstand und andere Geräte gestört; Licht in der Glasfaser kaum), <strong>Sicherheit</strong> (Funk kann jeder in der Nähe empfangen, deshalb wird verschlüsselt) und Reichweite. Die tatsächlichen Werte hängen vom Vertrag, vom Ort und von der Zahl der Nutzer ab; vergleiche aktuelle Angaben selbst.",
			],
			example: "Ein Video hat 100 MB = 800 Mbit. Über WLAN mit 100 Mbit/s dauert es 800 : 100 = 8 s, über Glasfaser mit 1000 Mbit/s 0,8 s, über Bluetooth mit 2 Mbit/s 400 s, also fast 7 Minuten.",
			rule: "Daten werden mit elektromagnetischen Schwingungen übertragen: Funk durch die Luft, Licht durch Glasfasern. Übertragungszeit = Datenmenge in Bit : Datenrate. Verglichen wird nach Geschwindigkeit, Störanfälligkeit und Sicherheit.",
			formulas: [
				{ name: "Übertragungszeit", html: "t = Datenmenge : Datenrate", quantities: "Datenmenge in Mbit, Datenrate in Mbit/s" },
				{ name: "Bit und Byte", html: "1 MB = 8 Mbit", quantities: "1 Byte = 8 Bit" },
			],
			quiz: { q: "Wie lange dauert es, 50 MB über eine Leitung mit 100 Mbit/s zu laden?", right: "4 s", wrong: ["0,5 s", "2 s"], why: "50 MB = 400 Mbit; 400 : 100 = 4." },
			lab: linkLab,
			exercises: [
				{
					id: "uebertragungszeit",
					make: (rng, level) => {
						if (level === 1) {
							const mb = rng.pick([25, 50, 200]);
							const rate = rng.pick([50, 100, 400]);
							const t = (mb * 8) / rate;
							return numberTask(level, {
								prompt: `Eine Datei von ${mb} MB wird mit ${rate} Mbit/s übertragen. Wie lange dauert das?`,
								given: [`${mb} MB = ${mb * 8} Mbit`, `${rate} Mbit/s`],
								hint: "t = Datenmenge (Mbit) : Datenrate (Mbit/s)",
								answer: t,
								unit: "s",
								digits: 1,
								steps: [`${mb} MB = ${mb} · 8 Mbit = ${mb * 8} Mbit`, `${mb * 8} : ${rate}`, `<strong>${fmt(t, 1)} s</strong>`],
								slips: [{ value: mb / rate, hint: "Rechne MB zuerst in Mbit um: mal 8." }],
							});
						}
						const gb = rng.pick([2, 4, 6]);
						const rate = rng.pick([50, 100, 250]);
						const minutes = (gb * 1000 * 8) / rate / 60;
						return numberTask(level, {
							prompt: `Ein Spiel mit ${gb} GB wird über einen Anschluss mit ${rate} Mbit/s geladen. Wie viele Minuten dauert der Download mindestens?`,
							given: [`${gb} GB`, `${rate} Mbit/s`],
							hint: "",
							answer: minutes,
							unit: "min",
							digits: 2,
							steps: [`${gb} GB = ${fmt(gb * 1000, 0)} MB = ${fmt(gb * 8000, 0)} Mbit`, `${fmt(gb * 8000, 0)} : ${rate} = ${fmt((gb * 8000) / rate, 0)} s; durch 60`, `<strong>${fmt(minutes, 2)} min</strong>`],
							slips: [{ value: minutes / 8, hint: "GB sind Byte, die Datenrate ist in Bit: mal 8." }, { value: minutes * 60, hint: "Das sind Sekunden; teile noch durch 60." }],
						});
					},
				},
				choicePool("traeger", "Funk: WLAN, Bluetooth, Mobilfunk · Licht: Glasfaser · elektrisch: Kupferkabel", [
					{ q: "Womit überträgt eine Glasfaser Daten?", right: "mit Lichtimpulsen", wrong: ["mit Schallwellen", "mit Funkwellen durch die Luft"], why: "Das Licht wird in der Faser geführt." },
					{ q: "Was haben WLAN und Bluetooth gemeinsam?", right: "Beide übertragen Daten per Funk.", wrong: ["Beide brauchen ein Kabel.", "Beide nutzen Licht in Glasfasern."], why: "Funk sind elektromagnetische Wellen." },
					{ q: "Was gibt die Datenrate an?", right: "wie viele Bit pro Sekunde übertragen werden", wrong: ["wie groß eine Datei ist", "wie weit der Sender reicht"], why: "Einheit z. B. Mbit/s." },
				], [
					{ q: "Warum gilt Glasfaser als schwer abzuhören?", right: "Das Licht bleibt in der Faser; man müsste an das Kabel heran.", wrong: ["Weil Licht unsichtbar ist", "Weil Glasfaser keine Daten trägt"], why: "Funk dagegen kann jeder in Reichweite empfangen." },
					{ q: "Warum wird WLAN in einem Haus mit dicken Betonwänden langsamer?", right: "Die Wände schwächen die Funkwellen.", wrong: ["Beton erzeugt Strom.", "Die Datei wird größer."], why: "Funk ist störanfälliger als Kabel." },
					{ q: "Warum sollte WLAN immer verschlüsselt sein?", right: "Jeder in Reichweite kann die Funkwellen empfangen.", wrong: ["Damit es schneller wird", "Weil es sonst kein Licht gibt"], why: "Verschlüsselung macht die Bits für Fremde unlesbar." },
				]),
				choicePool("vergleichen", "Geschwindigkeit · Störanfälligkeit · Sicherheit · Reichweite", [
					{ q: "Welches Kriterium beschreibt, wie schnell eine Verbindung ist?", right: "die Datenrate", wrong: ["die Farbe des Kabels", "die Größe des Routers"], why: "Mehr Mbit/s: kürzere Übertragungszeit." },
					{ q: "Welche Verbindung ist für kabellose Kopfhörer üblich?", right: "Bluetooth", wrong: ["Glasfaser", "DSL"], why: "Kurze Reichweite reicht, kleine Datenmenge." },
					{ q: "Welche Verbindung ist im Modell am wenigsten störanfällig?", right: "Glasfaser", wrong: ["WLAN", "Bluetooth"], why: "Licht in der Faser wird kaum gestört." },
				], [
					{ q: "Ein Dorf soll schnelles Internet bekommen. Was spricht für Glasfaser bis ins Haus?", right: "sehr hohe Datenrate und kaum störanfällig, auch für die Zukunft", wrong: ["Sie ist am billigsten zu verlegen.", "Sie braucht keine Leitung."], why: "Nachteil: Graben ist teuer." },
					{ q: "Du willst unterwegs ein Video ansehen. Welche Verbindung kommt in Frage?", right: "Mobilfunk", wrong: ["Glasfaser", "DSL"], why: "Unterwegs gibt es kein Kabel." },
					{ q: "Woran erkennst du, ob ein Vergleich von Datenraten fair ist?", right: "Alle Werte wurden unter gleichen Bedingungen gemessen, mit Quelle und Datum.", wrong: ["Der höchste Wert steht oben.", "Er stammt aus einer Werbung."], why: "Datenraten schwanken mit Ort und Zeit." },
				]),
			],
			done: "Du erklärst Datenübertragung mit Funk und Licht und vergleichst Verbindungen nach klaren Kriterien.",
		},
		{
			id: "datenspeicher",
			title: "Optisch, magnetisch, elektronisch speichern",
			subtitle: "Vergleiche optische, magnetische und elektronische Speicher und bewerte sie.",
			section: "2",
			why: "Deine Fotos liegen auf dem Handy, in einer Cloud und vielleicht auf einem USB-Stick. Jeder Speicher hält die Bits auf andere Weise fest, und jeder hat Stärken und Schwächen.",
			text: [
				"<strong>Optische Speicher</strong> (CD, DVD, Blu-ray) haben winzige Vertiefungen (Pits) in einer Spur. Ein Laser tastet sie ab; aus dem reflektierten Licht werden Nullen und Einsen. Je kleiner die Pits und je kürzer die Wellenlänge des Lasers, desto mehr passt darauf: CD 700 MB, DVD 4,7 GB, Blu-ray 25 GB.",
				"<strong>Magnetische Speicher</strong> (Festplatte HDD, früher Diskette und Kassette) magnetisieren winzige Bereiche einer Schicht in die eine oder andere Richtung. Festplatten fassen viele Terabyte, haben aber bewegliche Teile: eine drehende Scheibe und einen Schreib-Lese-Kopf. Ein Stoß im Betrieb kann sie beschädigen.",
				"<strong>Elektronische Speicher</strong> (USB-Stick, Speicherkarte, SSD, Handyspeicher) halten Ladungen in Speicherzellen aus Transistoren fest (Flash-Speicher). Sie sind schnell, leise, stoßfest und brauchen keinen Strom, um die Daten zu behalten. Für alle Speicher gilt: Sie können ausfallen; wichtige Daten speichert man deshalb zweimal (Sicherungskopie).",
			],
			example: "Ein Spielfilm hat 4 GB. Auf eine CD (0,7 GB) passt er nicht. Auf eine DVD (4,7 GB) passt er: Sie ist zu 4 : 4,7 ≈ 85 % belegt.",
			rule: "Optisch: Laser liest Pits (CD, DVD, Blu-ray). Magnetisch: magnetisierte Bereiche auf drehender Scheibe (Festplatte). Elektronisch: Ladungen in Transistoren (USB-Stick, SSD). Wichtige Daten immer zusätzlich sichern.",
			formulas: [
				{ name: "Speicherarten", html: "optisch: Pits + Laser · magnetisch: Magnetisierung · elektronisch: Ladung in Transistoren", quantities: "" },
				{ name: "Wie viele Dateien passen?", html: "Anzahl = Kapazität : Dateigröße", quantities: "gleiche Einheiten verwenden" },
			],
			quiz: { q: "Wie speichert eine SSD die Bits?", right: "als Ladungen in Speicherzellen aus Transistoren", wrong: ["als Vertiefungen, die ein Laser liest", "als magnetisierte Bereiche auf einer drehenden Scheibe"], why: "Die SSD ist ein elektronischer Speicher ohne bewegliche Teile." },
			lab: storageLab,
			exercises: [
				{
					id: "wie-viele-passen",
					make: (rng, level) => {
						if (level === 1) {
							const song = rng.pick([4, 5, 7]);
							const count = Math.floor(700 / song);
							return numberTask(level, {
								prompt: `Eine CD fasst 700 MB. Wie viele Lieder zu je ${song} MB passen vollständig darauf?`,
								given: ["700 MB", `${song} MB pro Lied`],
								hint: "Anzahl = Kapazität : Dateigröße (abrunden)",
								answer: count,
								unit: "Lieder",
								digits: 0,
								steps: ["Kapazität durch Dateigröße.", `700 : ${song} = ${fmt(700 / song, 2)}`, `<strong>${count} Lieder</strong> (abgerundet)`],
							});
						}
						const tb = rng.pick([1, 2, 4]);
						const film = rng.pick([4, 5, 8]);
						const count = (tb * 1000) / film;
						return numberTask(level, {
							prompt: `Eine Festplatte mit ${tb} TB soll Filme zu je ${film} GB aufnehmen. Wie viele Filme passen darauf? (1 TB = 1000 GB)`,
							given: [`${tb} TB`, `${film} GB pro Film`],
							hint: "",
							answer: count,
							unit: "Filme",
							digits: 0,
							steps: [`${tb} TB = ${fmt(tb * 1000, 0)} GB`, `${fmt(tb * 1000, 0)} : ${film}`, `<strong>${fmt(count, 0)} Filme</strong>`],
							slips: [{ value: tb / film, hint: "Rechne TB zuerst in GB um: 1 TB = 1000 GB." }],
						});
					},
				},
				choicePool("speicherarten", "optisch: Laser und Pits · magnetisch: Magnetisierung · elektronisch: Ladung (Flash)", [
					{ q: "Welcher Speicher ist optisch?", right: "die DVD", wrong: ["der USB-Stick", "die Festplatte"], why: "Ein Laser liest die Pits." },
					{ q: "Welcher Speicher hat bewegliche Teile?", right: "die Festplatte (HDD)", wrong: ["die SSD", "der USB-Stick"], why: "Scheibe und Schreib-Lese-Kopf bewegen sich." },
					{ q: "Warum passt auf eine Blu-ray mehr als auf eine CD?", right: "Die Pits sind kleiner, der Laser hat eine kürzere Wellenlänge.", wrong: ["Die Scheibe ist viel größer.", "Sie dreht sich langsamer."], why: "Mehr Pits auf derselben Fläche." },
				], [
					{ q: "Für einen Laptop, der oft im Rucksack transportiert wird: Welcher Speicher ist am besten?", right: "eine SSD, weil sie keine beweglichen Teile hat", wrong: ["eine Festplatte, weil sie sich dreht", "eine CD, weil sie leicht ist"], why: "Stöße schaden einer SSD kaum." },
					{ q: "Warum sollte man eine Festplatte nicht neben einen starken Magneten legen?", right: "Ihre Daten sind als Magnetisierung gespeichert und könnten verändert werden.", wrong: ["Weil sie sonst heiß wird", "Weil Magnete Licht aussenden"], why: "Magnetische Speicher reagieren auf Magnetfelder." },
					{ q: "Was ist eine sinnvolle Regel für wichtige Fotos?", right: "Sie auf mindestens zwei verschiedenen Speichern sichern.", wrong: ["Sie nur auf dem Handy lassen", "Sie nach dem Ansehen löschen"], why: "Jeder Speicher kann ausfallen." },
				]),
				choicePool("bewerten", "Kapazität · Geschwindigkeit · Haltbarkeit · bewegliche Teile · Preis", [
					{ q: "Was bedeutet Kapazität bei einem Speicher?", right: "wie viele Daten er aufnehmen kann", wrong: ["wie schnell er sich dreht", "wie viel er wiegt"], why: "Angegeben in GB oder TB." },
					{ q: "Welcher Speicher braucht zum Lesen einen Laser?", right: "die CD", wrong: ["die SSD", "die Speicherkarte"], why: "Optische Speicher werden mit Licht gelesen." },
					{ q: "Welcher Speicher steckt in deinem Smartphone?", right: "ein elektronischer Flash-Speicher", wrong: ["eine kleine Festplatte mit Scheibe", "eine Mini-CD"], why: "Er ist klein, schnell und stoßfest." },
				], [
					{ q: "Ein Verein will 30 Jahre alte Fotos auf Kassetten und CDs retten. Was ist sinnvoll?", right: "die Daten auf aktuelle Speicher kopieren und doppelt sichern", wrong: ["die alten Speicher in den Keller legen", "nur die Hüllen beschriften"], why: "Alte Speicher und Lesegeräte verschwinden mit der Zeit." },
					{ q: "Warum werden in Rechenzentren trotz SSDs noch Festplatten genutzt?", right: "Festplatten bieten viel Kapazität für wenig Geld.", wrong: ["Weil sie schneller sind als SSDs", "Weil sie keinen Strom brauchen"], why: "Für große Archive zählt der Preis pro Terabyte." },
					{ q: "Was spricht gegen eine CD als Speicher für ein Video-Archiv?", right: "Ihre Kapazität ist für viele Videos viel zu klein.", wrong: ["Sie kann keine Videos speichern.", "Sie ist magnetisch."], why: "700 MB reichen nicht einmal für einen Film in HD." },
				]),
			],
			done: "Du vergleichst optische, magnetische und elektronische Speicher und bewertest, wofür sie sich eignen.",
		},
		{
			id: "chancen-risiken",
			title: "Chancen und Risiken der digitalen Technik",
			subtitle: "Beurteile Chancen und Risiken der digitalen Technik und reflektiere deinen eigenen Umgang mit dem Smartphone.",
			section: "2",
			why: "Dein Smartphone verbindet dich mit Freunden, Wissen und Hilfe. Es sammelt aber auch Daten, frisst Zeit und Schlaf und braucht Energie und Rohstoffe. Du entscheidest, wie du es nutzt.",
			text: [
				"<strong>Chancen</strong>: schnelle Kommunikation weltweit, Wissen und Lernangebote jederzeit, Navigation, Notruf, Hilfen für Menschen mit Behinderung, digitale Arbeit und Verwaltung.",
				"<strong>Risiken</strong>: <strong>Datenschutz</strong> (Apps sammeln Standort, Kontakte und Verhalten; einmal veröffentlicht, lässt sich ein Foto kaum zurückholen), <strong>Datenübertragung</strong> (offene WLANs können mitgelesen werden), <strong>Gesundheit</strong> (Schlafmangel durch Nutzung am Abend, Haltung, Augen), <strong>Sozialverhalten</strong> (Cybermobbing, Ablenkung im Gespräch; Fotos anderer darf man nicht ohne Erlaubnis weitergeben: Recht am eigenen Bild) sowie <strong>Energie und Rohstoffe</strong> (Strom fürs Laden, Rechenzentren und Netze; seltene Metalle im Gerät).",
				"Ein <strong>sinnvoller Gebrauch</strong> beginnt bei dir: Berechtigungen von Apps prüfen, sichere Passwörter, nichts Peinliches über andere teilen, Bildschirmzeit bewusst begrenzen, das Handy nachts aus dem Schlafzimmer verbannen, Geräte lange nutzen, reparieren und alte richtig entsorgen. Den Energiebedarf schätzt du mit E = P · t ab.",
			],
			example: "Ein Smartphone-Akku speichert etwa 15 Wh und wird einmal am Tag geladen. Im Jahr: 15 Wh · 365 = 5475 Wh ≈ 5,5 kWh. Bei angenommenen 0,40 € pro kWh sind das etwa 2,20 € im Jahr. Teurer für Umwelt und Geldbeutel ist meist ein neues Gerät: Seine Herstellung braucht Rohstoffe und Energie.",
			rule: "Digitale Technik bietet Chancen (Kommunikation, Wissen, Hilfe) und Risiken (Datenschutz, Sicherheit, Gesundheit, Sozialverhalten, Energie und Rohstoffe). Sinnvoller Gebrauch: Daten sparsam teilen, sicher übertragen, Zeit und Schlaf schützen, andere respektieren, Geräte lange nutzen.",
			formulas: [
				{ name: "Energie", html: "E = P · t", quantities: "E Energie in Wh, P Leistung in W, t Zeit in h" },
				{ name: "Bereiche", html: "Datenschutz · Datenübertragung · Gesundheit · Sozialverhalten · Energie und Rohstoffe", quantities: "Risiken einordnen" },
			],
			quiz: { q: "Eine Taschenlampen-App will Zugriff auf deine Kontakte. Was ist sinnvoll?", right: "Den Zugriff verweigern; eine Taschenlampe braucht keine Kontakte.", wrong: ["Zugriff erlauben, sonst geht das Licht nicht", "Die App mit allen Freunden teilen"], why: "Apps sollen nur die Daten bekommen, die sie wirklich brauchen." },
			lab: balanceLab,
			exercises: [
				{
					id: "energie",
					make: (rng, level) => {
						if (level === 1) {
							const wh = rng.pick([12, 15, 18]);
							return numberTask(level, {
								prompt: `Ein Handy-Akku speichert ${wh} Wh und wird jeden Tag einmal voll geladen. Wie viele Wh sind das in einer Woche?`,
								given: [`${wh} Wh pro Ladung`, "7 Ladungen"],
								hint: "Energie pro Woche = Energie pro Ladung · Anzahl der Ladungen",
								answer: wh * 7,
								unit: "Wh",
								digits: 0,
								steps: ["Eine Ladung pro Tag, 7 Tage.", `${wh} · 7`, `<strong>${wh * 7} Wh</strong>`],
							});
						}
						const watt = rng.pick([2, 3, 4]);
						const hours = rng.pick([3, 4, 5]);
						const kwh = (watt * hours * 365) / 1000;
						return numberTask(level, {
							prompt: `Beim Streamen braucht ein Smartphone im Modell ${watt} W. Jemand streamt jeden Tag ${hours} Stunden. Wie viele kWh braucht das Handy dafür in einem Jahr (365 Tage)?`,
							given: [`P = ${watt} W`, `${hours} h pro Tag`, "365 Tage"],
							hint: "",
							answer: kwh,
							unit: "kWh",
							digits: 2,
							steps: [`E pro Tag = ${watt} W · ${hours} h = ${watt * hours} Wh`, `${watt * hours} Wh · 365 = ${fmt(watt * hours * 365, 0)} Wh; durch 1000`, `<strong>${fmt(kwh, 2)} kWh</strong>; dazu kommt die Energie für Netz und Rechenzentrum.`],
							slips: [{ value: kwh * 1000, hint: "Das sind Wh; teile durch 1000 für kWh." }],
						});
					},
				},
				choicePool("bereiche", "Datenschutz · Datenübertragung · Gesundheit · Sozialverhalten · Energie und Rohstoffe", [
					{ q: "Zu welchem Bereich gehört: „Eine App gibt meinen Standort an Werbefirmen weiter.“", right: "Datenschutz", wrong: ["Energie und Rohstoffe", "Gesundheit"], why: "Es geht um persönliche Daten." },
					{ q: "Zu welchem Bereich gehört: „Ich schlafe schlecht, weil ich nachts chatte.“", right: "Gesundheit", wrong: ["Datenübertragung", "Datenschutz"], why: "Schlafmangel schadet der Gesundheit." },
					{ q: "Zu welchem Bereich gehört: „In einem Handy stecken seltene Metalle.“", right: "Energie und Rohstoffe", wrong: ["Sozialverhalten", "Datenschutz"], why: "Abbau und Entsorgung belasten die Umwelt." },
				], [
					{ q: "Welche Chance der Digitaltechnik ist für Menschen mit Sehbehinderung besonders wichtig?", right: "Vorlesefunktionen und Sprachsteuerung", wrong: ["kleinere Schrift", "mehr Werbung"], why: "Digitale Hilfen erleichtern Teilhabe." },
					{ q: "Warum ist ein Gruppenchat mit 30 Personen kein privater Ort?", right: "Jedes Mitglied kann Inhalte speichern und weitergeben.", wrong: ["Weil Chats verschlüsselt sind", "Weil Nachrichten nach einer Stunde verschwinden"], why: "Was geteilt ist, lässt sich kaum zurückholen." },
					{ q: "Was ist für die Umwelt meist am besten?", right: "das Gerät lange nutzen und reparieren lassen", wrong: ["jedes Jahr ein neues Gerät kaufen", "alte Geräte in den Hausmüll werfen"], why: "Die Herstellung braucht viele Rohstoffe und viel Energie." },
				]),
				choicePool("umgang", "Berechtigungen prüfen · sichere Netze · Schlaf schützen · Recht am eigenen Bild", [
					{ q: "Was ist ein sicheres Passwort?", right: "lang, mit Buchstaben, Ziffern und Zeichen, für jeden Dienst ein anderes", wrong: ["dein Geburtsdatum", "dasselbe Wort für alle Apps"], why: "So können Fremde es kaum erraten." },
					{ q: "Was solltest du tun, bevor du ein Foto eines Mitschülers postest?", right: "ihn um Erlaubnis fragen", wrong: ["es einfach posten", "es nur im Klassenchat teilen"], why: "Jeder hat ein Recht am eigenen Bild." },
					{ q: "Was hilft gegen Schlafprobleme durch das Handy?", right: "Das Handy abends weglegen und nicht im Bett nutzen", wrong: ["die Helligkeit erhöhen", "mehr Benachrichtigungen einschalten"], why: "Licht und Aufregung halten wach." },
				], [
					{ q: "Du willst im Zug kurz Online-Banking machen, es gibt nur ein offenes WLAN. Was ist am sichersten?", right: "die mobile Datenverbindung nutzen oder warten", wrong: ["das offene WLAN nutzen, es ist ja kostenlos", "das Passwort im Chat speichern"], why: "Offene WLANs können mitgelesen werden." },
					{ q: "Woran erkennst du eine App, die zu viele Daten will?", right: "Sie fordert Berechtigungen, die für ihre Aufgabe nicht nötig sind.", wrong: ["Sie ist kostenlos.", "Sie hat ein buntes Symbol."], why: "Ein Rechner-App braucht z. B. keine Kamera." },
					{ q: "Was ist eine gute Reaktion, wenn jemand in der Klassengruppe gemobbt wird?", right: "nicht mitmachen, die Person unterstützen, Beweise sichern und eine Vertrauensperson einschalten", wrong: ["die Nachrichten weiterleiten", "einfach wegschauen und lachen"], why: "Cybermobbing verletzt; Hilfe holen ist richtig." },
				]),
			],
			done: "Du beurteilst Chancen und Risiken digitaler Technik und begründest, wie du selbst damit umgehst.",
		},
	],
);
