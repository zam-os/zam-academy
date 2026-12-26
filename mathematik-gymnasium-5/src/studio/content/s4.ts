import {
	LADDERS_GZ,
	LADDERS_LM,
	lengthText,
	MEASURE_OBJECTS,
	NOTATION_KINDS,
	rung,
	SCALES,
	SIZE_KINDS,
	toMetres,
} from "../../lab/data";
import {
	busSizePicture,
	plankPicture,
	pricePicture,
	scalePicture,
	swingPicture,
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
		id: "gr-1-laenge-masse",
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
				title: "Zahl und Einheit",
				text: "Eine *Größe* besteht aus *Maßzahl* und *Maßeinheit*. Messen heißt: Du zählst, wie oft die Einheit hineinpasst.",
				look: "0",
				chips: [
					[
						{ role: "first", label: "Maßzahl", text: "2" },
						{ role: "second", label: "Maßeinheit", text: "m" },
					],
				],
			},
			{
				title: "Die Treppe hinunter",
				text: "Zur *kleineren* Einheit wird die Maßzahl *größer*: Du rechnest mal. Zur größeren Einheit teilst du.",
				lab: { kind: 1, amount: 4000, from: 1, to: 2 },
				chips: [
					[
						{ role: "first", label: "mal 1.000", text: "5 km = 5.000 m" },
					],
					[
						{ role: "second", label: "durch 1.000", text: "4.000 g = 4 kg" },
					],
				],
			},
			{
				title: "Diese Stufen brauchst du",
				text: "Bei Längen ist der Schritt oft *10*, nur von km zu m sind es 1.000. Bei der Masse sind es immer *1.000*.",
				lab: { kind: 0, amount: 6, from: 3, to: 2 },
				chips: [
					[
						{ role: "first", text: "1 m = 10 dm" },
						{ role: "first", text: "1 dm = 10 cm" },
						{ role: "first", text: "1 cm = 10 mm" },
						{ role: "rule", text: "1 m = 100 cm" },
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
					[
						{ role: "result", text: "3.000 + 45 = 3.045 m" },
					],
				],
			},
		],
		read: (v) => {
			const ladder = LADDERS_LM[v.kind];
			return direction(rung(ladder, v.from), rung(ladder, v.to));
		},
		orders: [
			{
				hint: "Länge, Maßzahl 3, von km nach m.",
				done: "3 · 1.000 = 3.000 m.",
			},
			{
				hint: "Masse, Maßzahl 2, von t nach kg.",
				done: "2 · 1.000 = 2.000 kg.",
			},
			{
				hint: "Masse, Maßzahl 5.000, von mg nach g. Tippe die Zahl ein.",
				done: "5.000 : 1.000 = 5 g.",
			},
		],
		tip: "Wie viele Zentimeter hat ein Meter?",
		slips: [
			"4 m sind mehr als 40 cm. Ein Meter hat 100 cm.",
			"Mal 1.000 gilt von km nach m. Ein Meter hat nur 100 cm.",
		],
		job: "Geh auf deiner Treppe der Einheiten!",
		start: "Die Zahl wird größer, weil …",
		sample: "Aus 9 kg werden 9.000 g. Die Zahl wird größer, weil Gramm eine kleinere Einheit ist. Ich rechne mal 1.000.",
		points: [
			"Du nennst *beide Angaben*.",
			"Du sagst, warum die Zahl *größer oder kleiner* wird.",
		],
		plan: { kind: 1, amount: 9, from: 2, to: 1 },
		topic: "Ein Brett, viele Zahlen",
		note: "Kleinere Einheit, größere Zahl.",
	},

	{
		id: "gr-2-geld-zeit",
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
				title: "Über die volle Stunde",
				text: "Rechne erst bis zur *vollen Stunde*, dann ganze Stunden, dann den Rest. So geht es auch von 7:45 Uhr bis 8:20 Uhr.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "bis 8:00 Uhr", text: "15 min" },
						{ role: "second", label: "danach", text: "20 min" },
						{ role: "result", label: "zusammen", text: "35 min" },
					],
				],
			},
			{
				title: "Zeit: immer 60",
				text: "Eine Stunde hat *60 Minuten*, eine Minute hat *60 Sekunden*. Mit 100 rechnest du hier nie.",
				lab: { kind: 1, amount: 2, from: 2, to: 1 },
				chips: [
					[
						{ role: "first", text: "1 h = 60 min" },
						{ role: "first", text: "1 min = 60 s" },
					],
					[
						{ role: "result", label: "2 h 15 min", text: "120 + 15 = 135 min" },
					],
				],
			},
			{
				title: "Geld: immer 100",
				text: "Ein Euro hat *100 Cent*. Von Euro zu Cent rechnest du mal 100, zurück teilst du durch 100.",
				lab: { kind: 0, amount: 345, from: 0, to: 1 },
				chips: [
					[
						{ role: "second", text: "1 € = 100 ct" },
					],
					[
						{ role: "result", label: "3 € 45 ct", text: "345 ct" },
					],
				],
			},
			{
				title: "Zeit ohne Komma",
				text: "60 ist keine Zehnerstufe. Darum schreibst du Zeiten *ohne Komma*: 85 min sind 1 h 25 min.",
				lab: { kind: 1, amount: 85, from: 1, to: 2 },
				chips: [
					[
						{ role: "result", label: "richtig", text: "1 h 25 min" },
						{ role: "warn", label: "falsch", text: "1,25 h" },
					],
				],
			},
		],
		read: (v) => {
			const ladder = LADDERS_GZ[v.kind];
			return direction(rung(ladder, v.from), rung(ladder, v.to));
		},
		orders: [
			{
				hint: "Zeit, Maßzahl 3, von h nach min.",
				done: "3 · 60 = 180 min.",
			},
			{
				hint: "Geld, Maßzahl 500, von ct nach €. Tippe die Zahl ein.",
				done: "500 : 100 = 5 €.",
			},
			{
				hint: "Zeit, Maßzahl 90, von min nach h.",
				done: "60 min sind 1 h, 30 min bleiben: 1 h 30 min.",
			},
		],
		tip: "Eine Stunde hat 60 Minuten. Zwei Stunden haben …",
		slips: [
			"230 stimmt nur, wenn eine Stunde 100 Minuten hätte.",
			"90 min sind 1 h 30 min. Es sind aber zwei Stunden und mehr.",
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
		id: "gr-3-kommaschreibweise",
		picture: pricePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "2,50 €", say: "Das sind 2 € 50 ct. So viel hast du nicht!" },
				{ text: "2,05 €", say: "2 € und 5 ct: Das passt genau!" },
				{ text: "2,5 €", say: "Auch das sind 2 € 50 ct. Nur die Null am Ende fehlt." },
			],
		},
		finalLook: "2",
		hook: "Ich habe 2 € und 5 ct. Welches Eis kann ich bezahlen?",
		found: 
			"Auf die *Null* kommt es an: 2,05 € sind 2 € 5 ct. 2,50 € sind 2 € 50 ct.",
		pieces: [
			{
				title: "Wo steht das Komma?",
				text: "Das Komma steht *direkt hinter der größeren Einheit*. Bei Cent und Zentimetern folgen dann *zwei Stellen*.",
				lab: { kind: 1, whole: 1, pct: 5 },
				chips: [
					[
						{ role: "first", label: "1 m 5 cm", text: "1,05 m" },
						{ role: "second", label: "1 m 50 cm", text: "1,50 m" },
					],
				],
			},
			{
				title: "Drei Stellen bei g und m",
				text: "1 kg hat 1.000 g, 1 km hat 1.000 m. Für ganze Gramm und ganze Meter brauchst du *drei Stellen*.",
				lab: { kind: 2, whole: 1, pct: 25 },
				chips: [
					[
						{ role: "first", label: "1 kg 250 g", text: "1,250 kg" },
						{ role: "second", label: "1 km 40 m", text: "1,040 km" },
					],
				],
			},
			{
				title: "Die Einheitentafel",
				text: "Trage jede Ziffer an ihrem Platz ein. Leere Plätze *dazwischen* bekommen eine 0. Eine Null *ganz am Ende* darf fehlen.",
				look: "3",
				chips: [
					[
						{ role: "result", text: "2,5 € = 2,50 €" },
						{ role: "warn", label: "nicht gleich", text: "2,5 € und 2,05 €" },
					],
				],
			},
			{
				title: "Bei der Zeit nie",
				text: "Das Komma passt, weil in *Zehnerschritten* umgerechnet wird. Eine Stunde hat aber *60 Minuten*. Darum schreibst du Zeiten ohne Komma.",
				lab: { kind: 0, whole: 1, pct: 30 },
				chips: [
					[
						{ role: "result", label: "Geld", text: "1,30 €" },
						{ role: "rule", label: "Zeit", text: "1 h 30 min" },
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
				hint: "€ und ct wählen, 3 Ganze, Anteil 75.",
				done: "3,75 € sind 3 € 75 ct oder 375 ct.",
			},
			{
				hint: "kg und g wählen, 2 Ganze, Anteil 50.",
				done: "2,500 kg sind 2 kg 500 g oder 2.500 g.",
			},
			{
				hint: "km und m wählen, 4 Ganze, Anteil 25.",
				done: "4,250 km sind 4 km 250 m oder 4.250 m.",
			},
		],
		tip: "2 m sind 200 cm. Was bedeutet die 05 hinter dem Komma?",
		slips: [
			"250 cm sind 2,50 m. Hier steht hinter dem Komma aber 05.",
			"Nur die Einheit zu tauschen reicht nicht. 1 m hat 100 cm.",
		],
		job: "Schreib eine Größe auf drei Arten!",
		start: "Meine Größe ist …",
		sample: 
			"Meine Größe ist 2,050 km. Das sind 2 km 50 m oder 2.050 m. Ein Kilometer hat 1.000 m, darum brauche ich drei Stellen.",
		points: [
			"Du nennst *zwei Schreibweisen*.",
			"Du erklärst, *wie viele Stellen* du brauchst.",
		],
		plan: { kind: 3, whole: 2, pct: 5 },
		topic: "Welches Eis kann ich bezahlen?",
		note: "Das Komma trennt zwei Einheiten.",
	},

	{
		id: "gr-4-rechnen",
		picture: swingPicture,
		explore: {
			kind: "beats",
			calls: ["In cm umrechnen", "Mal 4 nehmen", "Schön aufschreiben"],
			captions: [
				"Ein Seil ist 2 m 30 cm lang. Wir brauchen vier davon.",
				"2 m 30 cm sind 230 cm: nur noch eine Einheit.",
				"Vier Seile: 4 · 230 cm = 920 cm.",
				"920 cm sind 9 m 20 cm. So viel Seil kaufen wir!",
			],
		},
		finalLook: "3",
		hook: "Zwei Schaukeln, vier Seile. Wie viel Seil müssen wir kaufen?",
		found:
			"Erst *eine Einheit*, dann rechnen, dann schön aufschreiben.",
		pieces: [
			{
				title: "Plus und minus",
				text: "Addiere und subtrahiere nur in *derselben Einheit*. Steht ein Komma da, schreibst du auch die andere Größe mit Komma.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "3 m + 20 cm", text: "300 cm + 20 cm = 320 cm" },
					],
					[
						{ role: "second", label: "2,35 m + 80 cm", text: "2,35 m + 0,80 m = 3,15 m" },
					],
				],
			},
			{
				title: "Mal eine Zahl",
				text: "Wandle in die *kleinere Einheit* um. Dann nimmst du nur die *Maßzahl* mal. Die Einheit bleibt stehen.",
				lab: { kind: 1, whole: 3, part: 20, k: 4 },
				chips: [
					[
						{ role: "first", text: "3 kg 20 g = 3.020 g" },
					],
					[
						{ role: "result", text: "3.020 g · 4 = 12.080 g" },
					],
				],
			},
			{
				title: "Größe durch Größe",
				text: "Wie viele Seile von 230 cm bekommst du aus 920 cm? Das Ergebnis ist eine *Zahl ohne Einheit*.",
				look: "2",
				chips: [
					[
						{ role: "result", label: "wie oft?", text: "920 cm : 230 cm = 4" },
					],
					[
						{ role: "plain", label: "wie lang?", text: "920 cm : 4 = 230 cm" },
					],
					[
						{ role: "rule", label: "erst angleichen", text: "2 m : 25 cm = 200 cm : 25 cm = 8" },
					],
				],
			},
		],
		read: (v) => {
			const { big, small, base } = SIZE_KINDS[v.kind];
			return v.part
				? `1 ${big} hat ${base === 1000 ? "1.000" : base} ${small}. In ${small} rechnest du nur mit einer Zahl.`
				: `Ohne ${small} geht es auch direkt: ${v.k} · ${v.whole} ${big}.`;
		},
		orders: [
			{
				hint: "m und cm, 3 Ganze, kleinere Einheit 20, Faktor 4.",
				done: "320 cm · 4 = 1.280 cm. Das sind 12 m 80 cm.",
			},
			{
				hint: "kg und g, 2 Ganze, kleinere Einheit 50, Faktor 3.",
				done: "2.050 g · 3 = 6.150 g. Das sind 6 kg 150 g.",
			},
			{
				hint: "€ und ct, 1 Ganzes, kleinere Einheit 25, Faktor 8.",
				done: "125 ct · 8 = 1.000 ct. Das sind genau 10 €.",
			},
		],
		tip: "Schreib 75 ct zuerst als Euro mit Komma.",
		slips: [
			"1,50 und 75 haben verschiedene Einheiten: erst angleichen!",
			"Von 1,50 € bis 1,75 € sind es nur 25 ct.",
		],
		job: "Kauf Material für unsere Baustelle!",
		start: "Ich brauche …",
		sample:
			"Ich brauche 6 Bretter mit je 1 m 45 cm. In Zentimetern sind das 145 cm · 6 = 870 cm. Ich kaufe also 8 m 70 cm.",
		points: [
			"Du rechnest zuerst in *eine Einheit* um.",
			"Du nennst dein Ergebnis *mit Einheit*.",
		],
		plan: { kind: 0, whole: 1, part: 45, k: 6 },
		topic: "Vier Seile für zwei Schaukeln",
		note: "Erst gleiche Einheit, dann rechnen.",
	},
	{
		id: "gr-5-schaetzen",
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
			"Vergleiche mit etwas, das du *kennst*. Dann merkst du sofort, was nicht stimmen kann.",
		pieces: [
			{
				title: "Bezugsgrößen",
				text: "Eine *Bezugsgröße* ist eine Größe, die du schon kennst. Mit ihr vergleichst du.",
				lab: { object: 1, value: 2, unit: 2 },
				chips: [
					[
						{ role: "first", label: "Tür", text: "2 m" },
						{ role: "first", label: "Stockwerk", text: "3 m" },
						{ role: "first", label: "Schritt", text: "60 cm" },
					],
					[
						{ role: "second", label: "Tafel Schokolade", text: "100 g" },
						{ role: "second", label: "1 Liter Wasser", text: "1 kg" },
						{ role: "second", label: "Auto", text: "1,5 t" },
					],
				],
			},
			{
				title: "Damit rechnen",
				text: "Ein Haus hat 9 Stockwerke, jedes etwa 3 m hoch. Das Haus ist also *etwa 27 m* hoch. So prüfst du auch Ergebnisse.",
				look: "3",
				chips: [
					[
						{ role: "result", label: "Schätzung", text: "9 · 3 m = 27 m" },
						{ role: "warn", label: "kann nicht stimmen", text: "270 m" },
					],
				],
			},
			{
				title: "Unsicher? Schlag nach",
				text: "Suche *gezielt*: auf einer Karte, im Lexikon oder bei einer offiziellen Stelle. Schreib auf, *wie du vorgegangen bist*.",
				lab: { object: 2, value: 170, unit: 3 },
				chips: [
					[
						{ role: "plain", label: "Frage", text: "Wie weit ist es?" },
						{ role: "plain", label: "Quelle", text: "Straßenkarte" },
						{ role: "result", label: "Antwort", text: "etwa 170 km" },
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
		tip: "Eine Tür ist etwa 2 m hoch. Ist das Zimmer höher?",
		slips: [
			"30 m sind etwa 10 Stockwerke übereinander.",
			"30 cm ist ein langes Lineal. Da passt niemand hinein.",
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
		note: "Vergleiche mit etwas, das du kennst.",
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
				look: "3",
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
				hint: "18 € für 6 Stück: Eins kostet 3 €. Gesucht sind 8.",
				done: "8 · 3 € = 24 €.",
			},
			{
				hint: "Stell beide Anzahlen auf 12. Der Preis ist egal.",
				done: "Erst durch 12, dann mal 12: Du bist wieder beim gleichen Preis.",
			},
			{
				hint: "100 € für 20 Stück: Wie viel kostet eins?",
				done: "20 · 5 € = 100 €.",
			},
		],
		tip: "Was kostet eine Karte? Teile 35 € durch 5.",
		slips: [
			"7 € kostet eine Karte. Gesucht sind drei.",
			"Du hast 2 € abgezogen. Rechne erst den Preis für eine Karte aus.",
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
		id: "gr-7-massstab",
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
		tip: "1 cm im Plan sind 100 cm. Wie viele Meter sind das?",
		slips: [
			"50 cm wäre mal 10. Der Maßstab ist aber 1 : 100.",
			"5 · 100 = 500, aber in Zentimetern: 500 cm sind 5 m.",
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

];
