import { whole } from "../scenes/ink";
import {
	floorPicture,
	poolPicture,
	roomPicture,
	zoomPicture,
} from "../scenes/s4";
import type { StudioLesson } from "../types";

export const S4: StudioLesson[] = [
	{
		id: "uf-3-flaechen-vergleichen",
		picture: roomPicture,
		explore: {
			kind: "beats",
			calls: ["Zimmer A auslegen", "Zimmer B auslegen", "Vergleichen"],
			captions: [
				"Zimmer A ist länger, Zimmer B ist höher, aber eine Ecke fehlt.",
				"In Zimmer A passen 15 Fliesen.",
				"In Zimmer B passen auch 15 Fliesen.",
				"Beide Zimmer sind gleich groß, obwohl sie anders aussehen!",
			],
		},
		finalLook: "3",
		hook: "Welches Zimmer ist größer? Rate erst, dann lege Fliesen!",
		found:
			"Mit *gleich großen* Stücken kannst du jede Fläche messen.",
		pieces: [
			{
				title: "Der Flächeninhalt",
				text: "Er sagt, wie viel Platz eine Figur einnimmt. Zum Vergleichen brauchst du für beide Figuren die *gleiche Flächeneinheit*.",
				look: "2",
				chips: [
					[
						{ role: "first", label: "A", text: "15 Fliesen" },
						{ role: "second", label: "B", text: "15 Fliesen" },
					],
				],
			},
			{
				title: "Große oder kleine Fliesen?",
				text: "Mit größeren Fliesen brauchst du *weniger* Stück. Der Platz bleibt gleich, nur die Zahl ändert sich.",
				lab: { unit: 1, a: 4, b: 3, d: 4, e: 3, k: 0 },
				chips: [
					[
						{ role: "first", label: "einzelne Kästchen", text: "12" },
						{ role: "second", label: "Zweier-Fliesen", text: "6" },
					],
				],
			},
			{
				title: "Eine Einheit für alle",
				text: "Damit alle dieselbe Zahl bekommen, gibt es *genormte Einheiten*: 1 cm² ist ein Quadrat mit 1 cm langen Seiten.",
				look: "3",
				chips: [
					[{ role: "rule", label: "ein Quadratzentimeter", text: "1 cm²" }],
				],
			},
		],
		read: (v) => {
			const [one, two] = [v.a * v.b, v.d * v.e - v.k * v.k];
			return one === two
				? `Beide Figuren haben ${one} Kästchen Platz.`
				: `A hat ${one} Kästchen Platz, B hat ${two}.`;
		},
		orders: [
			{
				hint: "Lass bei B eine Ecke fehlen. Dann ändere A, bis die Zahlen gleich sind.",
				done: "Gleich viel Platz, andere Form!",
			},
			{
				hint: "Zweier-Fliesen wählen. 12 davon bedecken 24 Kästchen.",
				done: "12 Zweier-Fliesen bedecken 24 Kästchen.",
			},
			{
				hint: "Vierer-Fliesen wählen, Ecke 2. Es müssen 20 Kästchen übrig sein.",
				done: "5 Vierer-Fliesen bedecken 20 Kästchen.",
			},
		],
		tip: "Zwei Kinder messen dasselbe Zimmer mit verschiedenen Fliesen. Was passiert?",
		slips: [
			"Fliesen passen auch ohne Norm. Aber was sagt dann die Zahl?",
			"Die Fläche bleibt gleich groß, egal womit du misst.",
		],
		job: "Leg zwei Plätze mit Fliesen aus!",
		start: "Beide Figuren …",
		sample:
			"Beide Figuren sind gleich groß: Jede hat 12 Kästchen. Sie sehen aber verschieden aus, denn bei B fehlt eine Ecke.",
		points: [
			"Du vergleichst mit *der gleichen Einheit*.",
			"Du nennst *beide Zahlen*.",
		],
		plan: { unit: 0, a: 6, b: 2, d: 4, e: 4, k: 2 },
		topic: "Welches Zimmer ist größer?",
		note: "Gleicher Platz, andere Form.",
	},
	{
		id: "uf-5-flaeche-rechteck",
		picture: floorPicture,
		explore: {
			kind: "lab",
			start: { a: 3, b: 2 },
			only: ["a", "b"],
			goal: (v) => v.a * v.b === 24,
		},
		finalLook: "4",
		hook: "Zieh den Boden auf, bis genau 24 Fliesen liegen!",
		found:
			"Du musst nicht einzeln zählen: *Reihen mal Fliesen in einer Reihe*.",
		pieces: [
			{
				title: "Reihen zählen",
				text: "In einer *Reihe* liegen so viele Quadrate, wie die Länge angibt. Die *Breite* sagt dir, wie viele Reihen es sind.",
				look: "2",
				chips: [
					[
						{ role: "second", text: "2 Reihen" },
						{ role: "plain", text: "·" },
						{ role: "first", text: "6 Quadrate" },
						{ role: "plain", text: "=" },
						{ role: "result", text: "12" },
					],
				],
			},
			{
				title: "Länge mal Breite",
				text: "Beide Seiten brauchen *dieselbe Einheit*. Aus cm mal cm wird cm². Beim *Quadrat* rechnest du a · a.",
				lab: { a: 5, b: 3 },
				chips: [
					[{ role: "first", label: "Rechteck", text: "A = a · b" }],
					[{ role: "second", label: "Quadrat", text: "A = a · a = a²" }],
				],
			},
			{
				title: "Fläche oder Rand?",
				text: "Die *Fläche* A ist der Platz innen, der *Umfang* U die Länge außen herum. Kennst du A und eine Seite, dann *teile*.",
				lab: { a: 8, b: 5 },
				chips: [
					[
						{ role: "result", label: "innen", text: "A = 40 cm²" },
						{ role: "warn", label: "außen", text: "U = 26 cm" },
					],
					[{ role: "plain", label: "rückwärts", text: "40 : 8 = 5 cm" }],
				],
			},
		],
		read: (v) =>
			v.a === v.b
				? `Ein Quadrat: ${v.a} · ${v.a}. Der Rand ist ${4 * v.a} cm lang.`
				: `Innen sind es ${v.a * v.b} cm², außen herum ${2 * (v.a + v.b)} cm.`,
		orders: [
			{
				hint: "Welche Zahl mal sich selbst ergibt 36?",
				done: "6 · 6 = 36: ein Quadrat.",
			},
			{
				hint: "8 mal wie viel ist 24?",
				done: "8 · 3 = 24 cm².",
			},
			{
				hint: "Halb herum sind es 10 cm. Suche zwei Zahlen mit Summe 10 und Produkt 16.",
				done: "8 und 2: 8 · 2 = 16 und 2 · (8 + 2) = 20.",
			},
		],
		tip: "5 Reihen mit je 8 Quadraten: Wie viele sind das?",
		slips: [
			"26 cm ist der Rand. Gefragt ist der Platz innen.",
			"8 + 5 = 13. Bei Flächen wird aber malgenommen.",
		],
		job: "Flies deinen eigenen Boden!",
		start: "Mein Boden hat …",
		sample:
			"Mein Boden hat 7 Reihen mit je 9 Fliesen. Ich rechne 9 · 7 = 63. Der Flächeninhalt ist 63 cm².",
		points: [
			"Du nennst *Reihen* und *Fliesen in einer Reihe*.",
			"Du nennst den Flächeninhalt *in cm²*.",
		],
		plan: { a: 9, b: 7 },
		topic: "Der Boden wird gefliest",
		note: "Reihen mal Quadrate in einer Reihe.",
	},
	{
		id: "uf-6-zusammengesetzt",
		picture: poolPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "in zwei Teile zerlegen", say: "50 m² und 18 m²: Zusammen sind das 68 m²." },
				{ text: "zum Rechteck ergänzen", say: "80 m² ganz, minus 12 m² Ecke: wieder 68 m²!" },
			],
		},
		finalLook: "2",
		hook: "Wie groß ist das Schwimmbad? Es gibt zwei Wege!",
		found:
			"Beide Wege führen zum *gleichen Ergebnis*. Nimm den, der dir leichter fällt.",
		pieces: [
			{
				title: "Weg 1: Zerlegen",
				text: "Teile die Figur in Rechtecke, die sich *nicht überlappen*. Rechne jedes aus und *addiere*.",
				look: "1",
				chips: [
					[
						{ role: "first", text: "10 · 5 = 50" },
						{ role: "second", text: "6 · 3 = 18" },
						{ role: "result", text: "68 m²" },
					],
				],
			},
			{
				title: "Weg 2: Ergänzen",
				text: "Denk dir die Ecke dazu. Rechne das *ganze Rechteck* aus und *ziehe die Ecke ab*.",
				look: "2",
				chips: [
					[
						{ role: "first", text: "10 · 8 = 80" },
						{ role: "warn", text: "4 · 3 = 12" },
						{ role: "result", text: "68 m²" },
					],
				],
			},
			{
				title: "Fehlende Seiten",
				text: "Manche Längen stehen nicht da. Du rechnest sie aus: Oben ist das Becken *10 m − 4 m* lang. Eine Skizze hilft.",
				lab: { method: 0, w: 10, h: 8, cw: 4, ch: 3 },
				chips: [
					[{ role: "second", label: "oben", text: "10 − 4 = 6 m" }],
				],
			},
		],
		read: (v) =>
			v.method
				? "Ganzes Rechteck minus fehlende Ecke."
				: `Unteres Stück plus oberes Stück. Oben sind es ${v.w} − ${v.cw} = ${v.w - v.cw} m.`,
		orders: [
			{
				hint: "Breite 10, Höhe 8, Ecke 4 breit und 3 hoch.",
				done: "68 m²: Wechsle den Weg, das Ergebnis bleibt.",
			},
			{
				hint: "Wähle „Ergänzen“. Ganzes Rechteck minus Ecke soll 48 sein, zum Beispiel 50 − 2.",
				done: "Ganz minus Ecke: genau 48 m².",
			},
			{
				hint: "Wähle „Zerlegen“. Ein großes Becken, zum Beispiel 12 mal 9 mit einer Ecke von 8 m².",
				done: "Beide Teile zusammen: genau 100 m².",
			},
		],
		tip: "Rechne den ganzen Raum aus und ziehe die Ecke ab.",
		slips: [
			"64 bekommst du, wenn du die Ecke dazuzählst. Sie fehlt aber.",
			"60 m² wäre der Raum ohne fehlende Ecke.",
		],
		job: "Plane dein eigenes Schwimmbad!",
		start: "Ich rechne so: …",
		sample:
			"Ich rechne so: Das ganze Rechteck ist 9 · 7 = 63 m². Die fehlende Ecke ist 3 · 2 = 6 m². Also bleiben 57 m².",
		points: [
			"Du sagst, ob du *zerlegst* oder *ergänzt*.",
			"Du nennst *jede Teilrechnung*.",
		],
		plan: { method: 1, w: 9, h: 7, cw: 3, ch: 2 },
		topic: "Das Schwimmbad in L-Form",
		note: "Zwei Wege, ein Ergebnis.",
	},
	{
		id: "fl-flaecheneinheiten",
		picture: zoomPicture,
		explore: {
			kind: "slide",
			from: "weit weg",
			to: "ganz nah",
			label: "Lupe",
			stops: [
				"Ein Quadratmeter: Da kannst du gut darauf stehen.",
				"Darin liegen 10 Reihen zu 10: also 100 Quadratdezimeter.",
				"Ein dm² hat wieder 10 Reihen zu 10: 100 cm².",
				"Und ein cm² hat 100 mm². So klein!",
			],
			goal: 3,
		},
		finalLook: "2",
		hook: "Geh mit der Lupe näher heran!",
		found:
			"Bei jedem Schritt passen *100* kleine Quadrate hinein, nicht 10.",
		pieces: [
			{
				title: "Warum 100?",
				text: "1 dm ist 10 cm lang. Ein Quadrat von 1 dm² hat also *10 Reihen mit je 10* Quadraten von 1 cm².",
				look: "2",
				chips: [
					[{ role: "result", text: "10 · 10 = 100" }],
				],
			},
			{
				title: "Umrechnen",
				text: "Zur *kleineren* Nachbareinheit rechnest du mal 100, zur *größeren* geteilt durch 100.",
				lab: { amount: 3, unit: 1 },
				chips: [
					[{ role: "first", label: "mal 100", text: "3 dm² = 300 cm²" }],
					[{ role: "second", label: "durch 100", text: "300 cm² = 3 dm²" }],
				],
			},
			{
				title: "Erst angleichen, dann rechnen",
				text: "2 dm² und 75 cm²? Rechne zuerst in *dieselbe Einheit* um. Achtung: Bei Längen ist der Schritt nur 10.",
				lab: { amount: 2, unit: 1 },
				chips: [
					[{ role: "result", text: "200 + 75 = 275 cm²" }],
				],
			},
		],
		read: (v) =>
			`${v.amount}-mal 100 kleine Quadrate: ${whole(v.amount * 100)}.`,
		orders: [
			{
				hint: "Wähle „cm² nach mm²“ und die Maßzahl 3.",
				done: "3 · 100 = 300 mm².",
			},
			{
				hint: "Wähle „dm² nach cm²“ und die Maßzahl 5.",
				done: "5 · 100 = 500 cm².",
			},
			{
				hint: "Wähle „m² nach dm²“ und die Maßzahl 2.",
				done: "2 · 100 = 200 dm².",
			},
		],
		tip: "In 1 dm² liegen 10 Reihen mit je 10 cm².",
		slips: [
			"Mal 10 gilt bei Längen. Bei Flächen sind es 10 Reihen zu 10.",
			"Mal 1.000 ist zu viel. Zähle das Raster: 10 · 10.",
		],
		job: "Rechne deine eigene Fläche um!",
		start: "In einem … liegen …",
		sample:
			"In einem dm² liegen 100 cm², weil 10 Reihen mit je 10 kleinen Quadraten hineinpassen. Meine 7 dm² sind 700 cm².",
		points: [
			"Du erklärst, *warum es 100* sind.",
			"Du nennst *beide Einheiten*.",
		],
		plan: { amount: 7, unit: 1 },
		topic: "Mit der Lupe aufs Pflaster",
		note: "10 Reihen zu 10 sind 100.",
	},
];
