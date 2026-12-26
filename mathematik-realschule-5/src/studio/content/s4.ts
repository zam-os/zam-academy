import {
	lengthText,
	MEASURE_OBJECTS,
	NOTATION_KINDS,
	SCALES,
	toMetres,
} from "../../lab/data";
import {
	bakeryPicture,
	busSizePicture,
	partsPicture,
	plankPicture,
	scalePicture,
	ticketPicture,
	trainPicture,
} from "../scenes/s4";
import type { StudioLesson } from "../types";

const direction = (from: number, to: number): string =>
	from === to
		? "Beide Einheiten sind gleich."
		: from > to
			? "Kleinere Einheit: Die Zahl wird größer. Du rechnest mal."
			: "Größere Einheit: Die Zahl wird kleiner. Du teilst.";

export const S4: StudioLesson[] = [
	{
		id: "gr-1-masszahl-schaetzen",
		picture: busSizePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "30 cm", say: "So hoch ist ein Spielzeugbus. Da passt kein Kind hinein!" },
				{ text: "300 m", say: "Höher als jedes Hochhaus hier. Das kann nicht sein!" },
				{ text: "3 m", say: "Etwa eineinhalb Türen hoch. Das passt!" },
			],
		},
		finalLook: "3",
		hook: "„Der Bus ist 3 hoch.“ 3 was? Probiere die Einheiten!",
		found:
			"Eine Zahl allein sagt nichts. Erst mit der *Einheit* wird sie eine Größe.",
		pieces: [
			{
				title: "Zahl und Einheit",
				text: "Eine *Größe* besteht aus *Maßzahl* und *Maßeinheit*. In 3 m ist 3 die Maßzahl und m die Maßeinheit.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "Maßzahl", text: "3" },
						{ role: "second", label: "Maßeinheit", text: "m" },
					],
				],
			},
			{
				title: "Vergleichen hilft beim Schätzen",
				text: "Nimm etwas, das du kennst, als *Bezugsgröße*: Eine Tür ist etwa 2 m hoch, dein Daumen etwa 2 cm breit.",
				lab: { object: 1, value: 2, unit: 2 },
				chips: [
					[
						{ role: "plain", label: "Tür", text: "2 m" },
						{ role: "plain", label: "1 Liter Wasser", text: "1 kg" },
						{ role: "plain", label: "Tafel Schokolade", text: "100 g" },
					],
				],
			},
			{
				title: "Welche Einheit passt?",
				text: "Wähle sie so, dass die Zahl *nicht riesig und nicht winzig* wird. Ein Apfel: Gramm. Ein Fußballfeld: Meter. Der Weg nach Hamburg: Kilometer.",
				lab: { object: 0, value: 17, unit: 1 },
				chips: [
					[
						{ role: "result", label: "gut", text: "17 cm" },
						{ role: "warn", label: "unhandlich", text: "0,00017 km" },
					],
				],
			},
		],
		read: (v) => {
			const metres = toMetres(v.value, v.unit);
			const { low, high } = MEASURE_OBJECTS[v.object];
			return metres < low
				? "Das ist zu klein. Nimm eine größere Zahl oder Einheit."
				: metres > high
					? "Das ist zu groß. Nimm eine kleinere Zahl oder Einheit."
					: "Zahl und Einheit passen zusammen.";
		},
		orders: [
			{
				hint: "Ein Bleistift ist etwa so lang wie deine Hand. Welche Einheit nimmst du?",
				done: "Das kann ein Bleistift sein.",
			},
			{
				hint: "Eine Tür ist höher als ein Erwachsener. Probiere Meter.",
				done: "Da kommt jeder bequem durch.",
			},
			{
				hint: "Mit dem Auto fährst du ungefähr zwei Stunden. Nimm km und eine Zahl ab 150.",
				done: "Für so einen Weg passen Kilometer.",
			},
		],
		tip: "Ein Apfel wiegt etwas mehr als eine Tafel Schokolade.",
		slips: [
			"Eine Tonne: So viel wiegt ein kleines Auto.",
			"Ein Milligramm ist nur ein Tausendstel Gramm. Die Zahl wäre riesig.",
		],
		job: "Miss etwas in unserer Stadt!",
		start: "Meine Angabe passt, weil …",
		sample:
			"Meine Angabe 210 cm für die Tür passt, weil ein Erwachsener etwa 180 cm groß ist. Die Tür muss etwas höher sein.",
		points: [
			"Du nennst *Maßzahl und Einheit*.",
			"Du vergleichst mit etwas, *das du kennst*.",
		],
		plan: { object: 1, value: 210, unit: 1 },
		topic: "Wie hoch ist ein Bus?",
		note: "Zahl und Einheit gehören zusammen.",
	},
	{
		id: "gr-2-laenge-masse",
		picture: plankPicture,
		explore: {
			kind: "slide",
			from: "Meter",
			to: "Millimeter",
			label: "Einheit wechseln",
			stops: [
				"Das Brett ist 2 m lang.",
				"In Dezimetern: 20 dm. Das Brett ist gleich lang!",
				"In Zentimetern: 200 cm.",
				"In Millimetern: 2.000 mm.",
			],
			goal: 3,
		},
		finalLook: "2",
		hook: "Wird das Brett länger, wenn ich in Millimetern messe?",
		found:
			"Das Brett bleibt gleich lang. *Je kleiner die Einheit, desto größer die Zahl.*",
		pieces: [
			{
				title: "Die Treppe hinunter",
				text: "Zur *kleineren* Einheit wird die Maßzahl *größer*: Du rechnest mal. Zur größeren Einheit teilst du.",
				lab: { kind: 0, amount: 3, from: 4, to: 3 },
				chips: [
					[{ role: "first", label: "mal 1.000", text: "3 km = 3.000 m" }],
					[{ role: "second", label: "durch 1.000", text: "2.500 g = 2,5 kg" }],
				],
			},
			{
				title: "Diese Stufen brauchst du",
				text: "Bei Längen ist der Schritt oft *10*, nur von km zu m sind es 1.000. Bei der Masse sind es immer *1.000*.",
				lab: { kind: 1, amount: 4, from: 3, to: 2 },
				chips: [
					[
						{ role: "first", text: "1 m = 10 dm" },
						{ role: "first", text: "1 dm = 10 cm" },
						{ role: "first", text: "1 cm = 10 mm" },
						{ role: "rule", text: "1 m = 1.000 mm" },
					],
					[
						{ role: "second", text: "1 t = 1.000 kg" },
						{ role: "second", text: "1 kg = 1.000 g" },
						{ role: "second", text: "1 g = 1.000 mg" },
					],
				],
			},
			{
				title: "Gemischt? Erst angleichen",
				text: "3 km 45 m schreibst du nur in Metern: 3 km sind *3.000 m*, dann kommen 45 m dazu.",
				lab: { kind: 0, amount: 3045, from: 3, to: 4 },
				chips: [
					[{ role: "result", text: "3.000 + 45 = 3.045 m" }],
				],
			},
		],
		read: (v) => direction(v.from, v.to),
		orders: [
			{
				hint: "Länge, Maßzahl 3, von km nach m.",
				done: "3 · 1.000 = 3.000 m.",
			},
			{
				hint: "Masse, Maßzahl 2.500, von g nach kg. Tippe die Zahl ein.",
				done: "2.500 : 1.000 = 2,5 kg. Das sind 2 kg 500 g.",
			},
			{
				hint: "Masse, Maßzahl 4, von t nach kg.",
				done: "4 · 1.000 = 4.000 kg.",
			},
		],
		tip: "Wie viele Gramm hat ein Kilogramm?",
		slips: [
			"Mal 100 ist zu wenig. „Kilo“ heißt tausend.",
			"Mal 10 gilt bei manchen Längen, aber nicht beim Gewicht.",
		],
		job: "Geh auf deiner Treppe der Einheiten!",
		start: "Die Zahl wird größer, weil …",
		sample:
			"Aus 7 kg werden 7.000 g. Die Zahl wird größer, weil Gramm eine kleinere Einheit ist. Ich rechne mal 1.000.",
		points: [
			"Du nennst *beide Angaben*.",
			"Du sagst, warum die Zahl *größer oder kleiner* wird.",
		],
		plan: { kind: 1, amount: 7, from: 2, to: 1 },
		topic: "Ein Brett, viele Zahlen",
		note: "Kleinere Einheit, größere Zahl.",
	},
	{
		id: "gr-3-geld-zeit-hohlmass",
		picture: trainPicture,
		explore: {
			kind: "beats",
			calls: ["Bis 9:00 Uhr", "Bis 10:00 Uhr", "Bis zur Ankunft"],
			captions: [
				"Der Zug fährt um 8:47 Uhr ab und kommt um 10:12 Uhr an.",
				"Bis zur vollen Stunde: 13 Minuten.",
				"Eine ganze Stunde dazu: 60 Minuten.",
				"Noch 12 Minuten. Zusammen 85 Minuten, also 1 h 25 min.",
			],
		},
		finalLook: "3",
		hook: "Wie lange fährt der Zug? Rechne mit mir in Sprüngen!",
		found:
			"Mit *Sprüngen über volle Stunden* wird jede Fahrzeit leicht.",
		pieces: [
			{
				title: "Zeit ist anders",
				text: "Eine Stunde hat *60 Minuten*, nicht 100. Darum ist 1 h 30 min nicht 1,3 h. Ein Tag hat 24 Stunden.",
				lab: { kind: 1, amount: 2, from: 2, to: 1 },
				chips: [
					[
						{ role: "first", text: "1 min = 60 s" },
						{ role: "first", text: "1 h = 60 min" },
						{ role: "first", text: "1 d = 24 h" },
					],
				],
			},
			{
				title: "Geld und Wasser",
				text: "Ein Euro hat *100 Cent*. Ein Liter hat *1.000 Milliliter*. Eine Regentonne misst man in *Hektolitern*: Das sind je 100 Liter.",
				lab: { kind: 2, amount: 2, from: 1, to: 0 },
				chips: [
					[
						{ role: "second", text: "1 € = 100 ct" },
						{ role: "result", text: "1 l = 1.000 ml" },
						{ role: "result", text: "1 hl = 100 l" },
					],
				],
			},
			{
				title: "Tage, Wochen, Monate",
				text: "Eine Woche hat 7 Tage, ein Jahr 12 Monate. *Monate* sind verschieden lang: 28 bis 31 Tage. Rechne nie einfach mit 30.",
				look: "4",
				chips: [
					[
						{ role: "plain", label: "ein Jahr", text: "365 Tage" },
						{ role: "plain", label: "Schaltjahr", text: "366 Tage" },
					],
				],
			},
		],
		read: (v) => direction(v.from, v.to),
		orders: [
			{
				hint: "Zeit, Maßzahl 2, von h nach min.",
				done: "2 · 60 = 120 min.",
			},
			{
				hint: "Geld, Maßzahl 5, von € nach ct.",
				done: "5 · 100 = 500 ct.",
			},
			{
				hint: "Hohlmaß, Maßzahl 2, von l nach ml.",
				done: "2 · 1.000 = 2.000 ml.",
			},
		],
		tip: "Eine Stunde hat 60 Minuten. Zwei Stunden haben …",
		slips: [
			"215 stimmt nur, wenn eine Stunde 100 Minuten hätte.",
			"35 Minuten sind weniger als eine Stunde. Das kann nicht sein.",
		],
		job: "Rechne deine eigene Zeit um!",
		start: "Meine Zeit ist …",
		sample:
			"Meine Zeit ist 4 h. Eine Stunde hat 60 Minuten, also sind das 4 · 60 = 240 min. Bei der Zeit rechne ich nie mit 100.",
		points: [
			"Du nennst *beide Angaben*.",
			"Du nennst die *Umrechnungszahl*.",
		],
		plan: { kind: 1, amount: 4, from: 2, to: 1 },
		topic: "Wie lange fährt der Zug?",
		note: "Eine Stunde hat 60 Minuten.",
	},
	{
		id: "gr-4-schreibweisen",
		picture: partsPicture,
		explore: {
			kind: "slide",
			from: "ein Viertel",
			to: "ganz",
			label: "Auffüllen",
			stops: [
				"Ein Viertel: 250 ml, 250 g, aber nur 15 min!",
				"Die Hälfte: 500 ml, 500 g und 30 min.",
				"Drei Viertel: 750 ml, 750 g und 45 min.",
				"Alles: 1 l, 1 kg und 1 h.",
			],
			goal: 3,
		},
		finalLook: "2",
		hook: "Füll den Becher, die Packung und die Uhr gleichzeitig!",
		found:
			"Ein Viertel ist nicht immer gleich viel. Es kommt auf das *Ganze* an.",
		pieces: [
			{
				title: "Viertel, Halbe, drei Viertel",
				text: "Teile das Ganze in *vier gleiche Teile*. Ein Teil ist ¼, zwei sind ½, drei sind ¾. Eine Stunde hat nur 60 min!",
				look: "2",
				chips: [
					[
						{ role: "first", text: "¾ l = 750 ml" },
						{ role: "second", text: "¾ kg = 750 g" },
						{ role: "rule", text: "¾ h = 45 min" },
					],
				],
			},
			{
				title: "Zwei Stellen nach dem Komma",
				text: "1 € hat 100 ct, 1 m hat 100 cm. Darum stehen Cent und Zentimeter auf *zwei Stellen*. 5 cm schreibst du als 05.",
				lab: { kind: 1, whole: 1, pct: 5 },
				chips: [
					[
						{ role: "first", label: "2 € 49 ct", text: "2,49 €" },
						{ role: "result", label: "1 m 5 cm", text: "1,05 m" },
						{ role: "warn", label: "1 m 50 cm", text: "1,5 m" },
					],
				],
			},
			{
				title: "Drei Stellen nach dem Komma",
				text: "1 kg hat 1.000 g, 1 km hat 1.000 m. Für ganze Gramm und ganze Meter brauchst du also *drei Stellen*.",
				lab: { kind: 2, whole: 1, pct: 25 },
				chips: [
					[
						{ role: "second", label: "1 kg 250 g", text: "1,250 kg" },
						{ role: "plain", label: "dasselbe", text: "1 ¼ kg" },
					],
				],
			},
		],
		read: (v) => {
			const { base, digits, small } = NOTATION_KINDS[v.kind];
			const part = (base * v.pct) / 100;
			return part
				? `Hinter dem Komma heißt ${String(part).padStart(digits, "0")}: ${part} ${small}.`
				: "Hinter dem Komma stehen nur Nullen: Es sind ganze Stücke.";
		},
		orders: [
			{
				hint: "€ und ct wählen, 2 Ganze, Anteil 50.",
				done: "2,50 € sind 2 € 50 ct oder 2 ½ €.",
			},
			{
				hint: "kg und g wählen, 1 Ganzes, Anteil 25.",
				done: "1,250 kg sind 1 kg 250 g oder 1 ¼ kg.",
			},
			{
				hint: "m und cm wählen, 3 Ganze, Anteil 75.",
				done: "3,75 m sind 3 m 75 cm oder 3 ¾ m.",
			},
		],
		tip: "1 m hat 100 cm. Wie viele Stellen brauchst du hinter dem Komma?",
		slips: [
			"1,5 m sind 1 m 50 cm. Vor die 5 gehört noch eine Null.",
			"50 hinter dem Komma heißt 50 cm, nicht 5 cm.",
		],
		job: "Schreib eine Größe auf drei Arten!",
		start: "Meine Größe ist …",
		sample:
			"Meine Größe ist 4,500 km. Das sind 4 km 500 m oder 4 ½ km. Ein Kilometer hat 1.000 m, darum brauche ich drei Stellen.",
		points: [
			"Du nennst *zwei Schreibweisen*.",
			"Du erklärst, *wie viele Stellen* du brauchst.",
		],
		plan: { kind: 3, whole: 4, pct: 50 },
		topic: "Becher, Packung, Uhr",
		note: "Das Ganze bestimmt, wie viel ein Viertel ist.",
	},
	{
		id: "gr-5-massstab",
		picture: scalePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "Bauplan", say: "1 cm im Plan sind 1 m in echt. Das Haus ist verkleinert." },
				{ text: "Stadtplan", say: "1 cm auf der Karte sind 250 m. Noch viel stärker verkleinert!" },
				{ text: "Lupe", say: "5 mm im Bild ist 1 mm in echt. Die Ameise ist vergrößert!" },
			],
		},
		finalLook: "2",
		hook: "Eine ganze Stadt auf einem Blatt? Und eine riesige Ameise? Schau nach!",
		found:
			"Der *Maßstab* sagt, wie stark ein Bild verkleinert oder vergrößert ist.",
		pieces: [
			{
				title: "So liest du ihn",
				text: "Die *erste* Zahl gehört zum Bild, die *zweite* zur Wirklichkeit. 1 : 100 heißt: 1 cm im Bild sind 100 cm in Wirklichkeit.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "Bild", text: "1 cm" },
						{ role: "second", label: "Wirklichkeit", text: "100 cm = 1 m" },
					],
				],
			},
			{
				title: "Von der Karte in die Stadt",
				text: "Miss die Strecke im Bild und rechne *mal*. Danach wandelst du um. Von der Stadt zur Karte *teilst* du.",
				lab: { scale: 2, b: 4 },
				chips: [
					[{ role: "plain", text: "4 cm · 25.000 = 100.000 cm" }],
					[{ role: "result", text: "100.000 cm = 1.000 m = 1 km" }],
				],
			},
			{
				title: "Größer oder kleiner?",
				text: "Ist die *erste Zahl größer*, ist das Bild eine *Vergrößerung*. Ist die zweite größer, ist es eine *Verkleinerung*.",
				look: "3",
				chips: [
					[
						{ role: "second", label: "Verkleinerung", text: "1 : 10" },
						{ role: "result", label: "Vergrößerung", text: "5 : 1" },
					],
				],
			},
		],
		read: (v) =>
			`Ein Zentimeter im Bild steht für ${lengthText(SCALES[v.scale].factor)}. Das ist eine ${SCALES[v.scale].factor < 1 ? "Vergrößerung" : "Verkleinerung"}.`,
		orders: [
			{
				hint: "Wähle 1 : 100 und zieh die Linie auf 5 cm.",
				done: "5 cm · 100 = 500 cm = 5 m.",
			},
			{
				hint: "1 km sind 100.000 cm. Teile durch 25.000.",
				done: "4 cm auf der Karte sind 1 km in Wirklichkeit.",
			},
			{
				hint: "Wähle 5 : 1. Das Bild muss fünfmal so lang sein wie 2 cm.",
				done: "10 cm im Bild sind nur 2 cm in Wirklichkeit.",
			},
		],
		tip: "1 : 50 heißt: In Wirklichkeit ist alles 50-mal so lang.",
		slips: [
			"Du hast 50 dazugezählt. Der Maßstab bedeutet aber mal 50.",
			"3 cm ist die Linie im Bild. In Wirklichkeit ist sie länger.",
		],
		job: "Zeichne etwas in deinem Maßstab!",
		start: "Mein Maßstab ist …",
		sample:
			"Mein Maßstab ist 1 : 10, also eine Verkleinerung. 12 cm im Bild sind 12 · 10 = 120 cm in Wirklichkeit. Das ist 1,2 m.",
		points: [
			"Du nennst den *Maßstab*.",
			"Du rechnest vom *Bild* zur *Wirklichkeit*.",
		],
		plan: { scale: 0, b: 12 },
		topic: "Haus, Stadt und Ameise",
		note: "Erst das Bild, dann die Wirklichkeit.",
	},
	{
		id: "gr-6-dreisatz",
		picture: ticketPicture,
		explore: {
			kind: "beats",
			calls: ["Auf 1 Karte teilen", "Mal 7 nehmen"],
			captions: [
				"4 Fahrkarten kosten 12 €. Wir brauchen aber 7.",
				"Beide Seiten durch 4: Eine Karte kostet 3 €.",
				"Beide Seiten mal 7: Sieben Karten kosten 21 €!",
			],
		},
		finalLook: "2",
		hook: "4 Fahrkarten kosten 12 €. Wir sind 7! Was kostet das?",
		found:
			"Erst zur *Eins*, dann zur gesuchten Anzahl. Links und rechts rechnest du *dasselbe*.",
		pieces: [
			{
				title: "Drei Zeilen",
				text: "Notiere, was *gegeben* ist. Teile, bis du bei *1 Stück* bist. Nimm dann *mal* mit der gesuchten Anzahl.",
				look: "2",
				chips: [
					[
						{ role: "first", label: "4 Karten", text: "12 €" },
						{ role: "second", label: "1 Karte", text: "3 €" },
						{ role: "result", label: "7 Karten", text: "21 €" },
					],
				],
			},
			{
				title: "Beide Seiten gleich",
				text: "Was du mit der *Anzahl* machst, machst du auch mit dem *Preis*: beide geteilt durch 5, dann beide mal 2.",
				lab: { n: 5, p: 8, t: 2 },
				chips: [
					[
						{ role: "plain", text: "40 € : 5 = 8 €" },
						{ role: "result", text: "8 € · 2 = 16 €" },
					],
				],
			},
			{
				title: "Passt der Dreisatz?",
				text: "Nur wenn zur *doppelten Menge* auch das *Doppelte* gehört. Beim Alter nicht: Mit 20 bist du nicht doppelt so groß wie mit 10.",
				look: "0",
				chips: [
					[
						{ role: "result", label: "passt", text: "Hefte und Preis" },
						{ role: "warn", label: "passt nicht", text: "Alter und Größe" },
					],
				],
			},
		],
		read: (v) =>
			v.t === 1
				? "Gesucht ist 1 Stück: Nach dem Teilen bist du schon fertig."
				: `Ein Stück kostet ${v.p} €, ${v.t} Stück kosten ${v.t}-mal so viel.`,
		orders: [
			{
				hint: "4 Stück für 12 €: Eins kostet 3 €. Gesucht sind 7.",
				done: "7 · 3 € = 21 €.",
			},
			{
				hint: "40 € für 5 Stück: Wie viel kostet eins? Gesucht ist 1.",
				done: "40 € : 5 = 8 €.",
			},
			{
				hint: "Teile 180 € durch 12. Das ist der Preis für ein Stück.",
				done: "12 · 15 € = 180 €.",
			},
		],
		tip: "Rechne in Cent: 3 € sind 300 ct. Was kostet ein Brötchen?",
		slips: [
			"6 ist die Zahl der Brötchen. Such erst den Preis für eins.",
			"30 € wäre 10 · 3 €. Für 3 € bekommst du aber schon 6 Brötchen.",
		],
		job: "Erfinde deinen eigenen Dreisatz!",
		start: "Gegeben ist …",
		sample:
			"Gegeben ist: 6 Stück kosten 12 €. Ich teile durch 6, also kostet eins 2 €. Dann rechne ich mal 9: 9 Stück kosten 18 €.",
		points: [
			"Du nennst den Preis für *1 Stück*.",
			"Du nennst *alle drei Zeilen*.",
		],
		plan: { n: 6, p: 2, t: 9 },
		topic: "Sieben Fahrkarten, bitte!",
		note: "Erst auf 1, dann auf die gesuchte Anzahl.",
	},
	{
		id: "gr-7-sachaufgaben",
		picture: bakeryPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "5 Packungen", say: "50 Brötchen. 2 Kinder bekommen nur eins!" },
				{ text: "6 Packungen", say: "60 Brötchen. Das reicht, 8 bleiben übrig." },
			],
		},
		finalLook: "2",
		hook: "26 Kinder, jedes will 2 Brötchen. In einer Packung sind 10.",
		found:
			"Packungen gibt es *nur ganz*. Bleibt ein Rest, brauchst du eine mehr.",
		pieces: [
			{
				title: "Such die wichtigen Zahlen",
				text: "Im Alltag stehen viele Zahlen herum. Ordne und schreib nur auf, was du *brauchst*: 26 Kinder, je 2 Brötchen, 10 in einer Packung.",
				look: "0",
				chips: [
					[
						{ role: "first", label: "Kinder", text: "26" },
						{ role: "second", label: "je Kind", text: "2" },
						{ role: "plain", label: "in der Packung", text: "10" },
					],
				],
			},
			{
				title: "Rechne und schau auf den Rest",
				text: "52 : 10 = 5 Rest 2. Auch für den Rest kaufst du eine *volle Packung*. Hier wird immer aufgerundet.",
				look: "2",
				chips: [
					[
						{ role: "plain", text: "52 : 10 = 5 Rest 2" },
						{ role: "result", label: "kaufen", text: "6 Packungen" },
					],
				],
			},
			{
				title: "Passt es zur Sache?",
				text: "Prüfe am Ende *Einheit und Größe*: Können 26 Kinder 600 Brötchen brauchen? Nein, da stimmt etwas nicht.",
				lab: { k: 26, s: 2, pack: 2 },
				chips: [
					[
						{ role: "result", label: "möglich", text: "6 Packungen" },
						{ role: "warn", label: "unmöglich", text: "60 Packungen" },
					],
				],
			},
		],
		read: (v) => {
			const size = [6, 8, 10][v.pack];
			const rest = (v.k * v.s) % size;
			return rest
				? `Rest ${rest}: Dafür brauchst du eine Packung mehr.`
				: "Kein Rest: Alle Packungen werden ganz leer.";
		},
		orders: [
			{
				hint: "Der Bedarf muss in der Achterreihe liegen: 24, 32, 40 …",
				done: "Geht genau auf, nichts bleibt übrig.",
			},
			{
				hint: "25 Kinder, 2 Brötchen, 10 Stück.",
				done: "50 Brötchen sind genau 5 Packungen.",
			},
			{
				hint: "7 übrig heißt: Der Bedarf endet auf 3, zum Beispiel 13 oder 23.",
				done: "Die letzte Packung ist fast voll: 7 bleiben übrig.",
			},
		],
		tip: "34 : 6 = 5 Rest 4. Was machst du mit dem Rest?",
		slips: [
			"Bei 5 Packungen hast du nur 30 Eier.",
			"7 Packungen sind 42 Eier. Eine weniger reicht auch.",
		],
		job: "Kauf für dein eigenes Klassenfest ein!",
		start: "Wir brauchen …",
		sample:
			"Wir brauchen 22 · 3 = 66 Brötchen. 66 : 8 = 8 Rest 2. Also kaufe ich 9 Packungen, 6 Brötchen bleiben übrig.",
		points: [
			"Du nennst, *wie viel* ihr braucht.",
			"Du erklärst, was mit dem *Rest* passiert.",
		],
		plan: { k: 22, s: 3, pack: 1 },
		topic: "Brötchen für die Klasse",
		note: "Packungen gibt es nur ganz.",
	},
];
