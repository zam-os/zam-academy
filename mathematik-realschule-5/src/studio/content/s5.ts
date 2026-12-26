import {
	abovePicture,
	floorPicture,
	goatPicture,
	notchPicture,
	poolPicture,
	roomPicture,
} from "../scenes/s5";
import type { StudioLesson } from "../types";

export const S5: StudioLesson[] = [
	{
		id: "uf-1-umfang",
		picture: goatPicture,
		explore: {
			kind: "beats",
			calls: ["Unten bauen", "Rechts bauen", "Oben bauen", "Zaun schließen"],
			captions: [
				"Die Wiese ist 6 m lang und 3 m breit.",
				"Unten: 6 m Zaun.",
				"Dazu 3 m rechts: 9 m.",
				"Oben noch einmal 6 m: 15 m.",
				"Links noch einmal 3 m: 18 m. Die Ziegen sind sicher!",
			],
		},
		finalLook: "4",
		hook: "Die Ziegen laufen weg! Wie viel Zaun brauchen wir?",
		found:
			"Einmal ganz herum sind es 18 m. Das ist der *Umfang*.",
		pieces: [
			{
				title: "Einmal ganz herum",
				text: "Der *Umfang* U ist die Länge des ganzen Randes. Du zählst alle Seiten zusammen.",
				look: "4",
				chips: [
					[{ role: "result", text: "6 + 3 + 6 + 3 = 18 m" }],
				],
			},
			{
				title: "Kürzer gerechnet",
				text: "Beim *Rechteck* kommt jede Seite zweimal vor. Rechne a + b und nimm es *mal 2*. Beim *Quadrat* sind alle vier Seiten gleich.",
				lab: { a: 6, b: 3 },
				chips: [
					[{ role: "first", label: "Rechteck", text: "U = 2 · (a + b)" }],
					[{ role: "second", label: "Quadrat", text: "U = 4 · a" }],
				],
			},
			{
				title: "Rückwärts",
				text: "Du kennst U = 24 cm und a = 8 cm? *Halbiere* U: Das ist a + b. Dann ziehst du die bekannte Seite ab.",
				lab: { a: 8, b: 4 },
				chips: [
					[{ role: "plain", text: "24 : 2 = 12" }],
					[{ role: "result", label: "b", text: "12 − 8 = 4 cm" }],
				],
			},
		],
		read: (v) =>
			v.a === v.b
				? `Ein Quadrat: 4 · ${v.a} = ${4 * v.a} cm.`
				: `Halb herum sind es ${v.a + v.b} cm, ganz herum doppelt so viel.`,
		orders: [
			{
				hint: "Alle vier Seiten gleich, zusammen 20 cm. Wie lang ist eine?",
				done: "4 · 5 = 20: Jede Seite ist 5 cm lang.",
			},
			{
				hint: "Halb herum sind es 12 cm. Wie viel fehlt zu 8?",
				done: "8 + 4 = 12, mal 2 sind 24 cm.",
			},
			{
				hint: "Die beiden Seiten müssen zusammen 15 cm lang sein.",
				done: "a + b = 15. Das klappt mit mehreren Rechtecken!",
			},
		],
		tip: "Wie oft kommt jede Seite am Rand vor?",
		slips: [
			"5 · 2 = 10 zählt die Kästchen innen. Gefragt ist der Rand.",
			"5 + 2 = 7 ist nur halb herum.",
		],
		job: "Plane ein Gehege für die Ziegen!",
		start: "Mein Gehege ist …",
		sample:
			"Mein Gehege ist 9 cm lang und 4 cm breit. Halb herum sind es 13 cm, also ist der Umfang 2 · 13 = 26 cm.",
		points: [
			"Du nennst *beide Seiten*.",
			"Du erklärst, wie du den *Umfang* berechnest.",
		],
		plan: { a: 9, b: 4 },
		topic: "Ein Zaun für die Ziegen",
		note: "Einmal ganz herum gemessen.",
	},
	{
		id: "uf-2-umfang-vielecke",
		picture: notchPicture,
		explore: {
			kind: "beats",
			calls: ["Ecke herausschneiden", "Kanten verschieben"],
			captions: [
				"Ein Rechteck, 10 m mal 6 m. Rundherum sind es 32 m.",
				"Eine Ecke fehlt. Wird der Rand jetzt kürzer?",
				"Die beiden Kanten rutschen nach innen. Der Rand bleibt *gleich lang*!",
			],
		},
		finalLook: "2",
		hook: "Ich schneide eine Ecke ab. Was passiert mit dem Rand?",
		found:
			"Nichts! Beim L sind die neuen Kanten *genauso lang* wie die alten.",
		pieces: [
			{
				title: "Alle Seiten zählen",
				text: "Bei jedem *Vieleck* addierst du alle Seiten. Achte darauf, dass sie dieselbe *Einheit* haben.",
				look: "0",
				chips: [
					[{ role: "result", label: "Umfang", text: "Summe aller Seiten" }],
				],
			},
			{
				title: "Der Trick beim L",
				text: "Fehlt einem Rechteck eine Ecke, bleibt der *Umfang gleich*. Die neuen Kanten ersetzen die alten.",
				look: "2",
				chips: [
					[{ role: "result", label: "mit und ohne Ecke", text: "2 · (10 + 6) = 32 m" }],
				],
			},
			{
				title: "Ein Zaun mit Tor",
				text: "Wo ein *Tor* ist, steht kein Zaun. Ziehe die Breite des Tors vom Umfang ab.",
				lab: { w: 10, h: 6, cw: 2, ch: 2, t: 2 },
				chips: [
					[
						{ role: "first", label: "Umfang", text: "32 m" },
						{ role: "warn", label: "Tor", text: "− 2 m" },
						{ role: "result", label: "Zaun", text: "30 m" },
					],
				],
			},
		],
		read: (v) =>
			`${v.cw && v.ch ? "Die fehlende Ecke ändert den Umfang nicht." : "Ein ganzes Rechteck."}${v.t ? ` Das Tor spart ${v.t} m Zaun.` : ""}`,
		orders: [
			{
				hint: "Umfang minus Tor soll 30 sein. Probiere 10 m, 6 m und ein Tor von 2 m.",
				done: "Umfang minus Tor: genau 30 m Zaun.",
			},
			{
				hint: "Länge 8, Breite 6, Ausschnitt 3 und 2.",
				done: "2 · (8 + 6) = 28 m. Die Ecke ändert nichts.",
			},
			{
				hint: "Mit 4 m Tor brauchst du 24 m Umfang, also 12 m halb herum.",
				done: "24 m Umfang minus 4 m Tor: 20 m Zaun.",
			},
		],
		tip: "Schieb die neuen Kanten in Gedanken nach außen.",
		slips: [
			"Die Fläche wird kleiner. Aber wie lang ist der Rand?",
			"Es kommen keine Kanten dazu, sie rutschen nur nach innen.",
		],
		job: "Plane ein Grundstück mit Tor!",
		start: "Mein Zaun ist …",
		sample:
			"Mein Zaun ist 33 m lang. Der Umfang ist 2 · (11 + 7) = 36 m, und das Tor ist 3 m breit. Die fehlende Ecke ändert den Umfang nicht.",
		points: [
			"Du nennst *Umfang und Tor*.",
			"Du sagst, was die *fehlende Ecke* ändert.",
		],
		plan: { w: 11, h: 7, cw: 3, ch: 2, t: 3 },
		topic: "Die abgeschnittene Ecke",
		note: "Das L ist außen so lang wie das Rechteck.",
	},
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
				text: "Er sagt, wie viel Platz eine Figur einnimmt. *Zerlegst* du sie und legst die Teile anders zusammen, bleibt er *gleich*.",
				look: "2",
				chips: [
					[
						{ role: "first", label: "A", text: "3 · 5 = 15" },
						{ role: "second", label: "B", text: "4 · 4 − 1 = 15" },
					],
				],
			},
			{
				title: "Große oder kleine Fliesen?",
				text: "Vergleiche nur mit *gleichen Fliesen*. Mit größeren brauchst du *weniger* Stück: Der Platz bleibt gleich, nur die Zahl ändert sich.",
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
		id: "uf-4-flaecheneinheiten",
		picture: abovePicture,
		explore: {
			kind: "slide",
			from: "ganz nah",
			to: "ganz weit oben",
			label: "Höhe",
			stops: [
				"1 cm²: etwa ein Fingernagel. Darin liegen 100 mm².",
				"1 dm²: etwa deine Handfläche. Das sind 100 cm².",
				"1 m²: eine Tischplatte. Das sind 100 dm².",
				"1 a, sprich Ar: 10 m mal 10 m, ein kleiner Garten.",
				"1 ha, sprich Hektar: 100 m mal 100 m. 100 a passen hinein.",
				"1 km²: 1 km mal 1 km, ein ganzes Stadtviertel. Das sind 100 ha.",
			],
			goal: 5,
		},
		finalLook: "5",
		hook: "Flieg mit mir vom Fingernagel bis über die Stadt!",
		found:
			"Bei jedem Schritt passen *100* kleine Quadrate hinein, nicht 10.",
		pieces: [
			{
				title: "Warum 100?",
				text: "1 dm ist 10 cm lang. In ein Quadrat von 1 dm² passen also *10 Reihen mit je 10* Quadraten von 1 cm².",
				look: "1",
				chips: [
					[
						{ role: "plain", text: "10 · 10 = 100" },
						{ role: "result", text: "1 dm² = 100 cm²" },
					],
				],
			},
			{
				title: "Sieben Einheiten, immer 100",
				text: "Zur *kleineren* Einheit rechnest du bei jedem Schritt mal 100, zur *größeren* geteilt durch 100.",
				lab: { amount: 5, from: 5, to: 3 },
				chips: [
					[
						{ role: "first", text: "1 a = 100 m²" },
						{ role: "first", text: "1 ha = 100 a" },
						{ role: "first", text: "1 km² = 100 ha" },
					],
					[{ role: "result", label: "zwei Schritte", text: "5 ha = 500 a = 50.000 m²" }],
				],
			},
			{
				title: "Erst angleichen, dann rechnen",
				text: "Bring alles auf *dieselbe Einheit*. Wähle eine, die passt: Zimmer in m², Bauernhof in ha, Land in km².",
				lab: { amount: 2, from: 4, to: 3 },
				chips: [
					[
						{ role: "plain", text: "2 a = 200 m²" },
						{ role: "result", text: "450 m² + 2 a = 650 m²" },
					],
				],
			},
		],
		read: (v) => {
			const steps = Math.abs(v.from - v.to);
			const way = steps === 1 ? "Ein Schritt" : `${steps} Schritte`;
			return steps === 0
				? "Beide Einheiten sind gleich."
				: v.from > v.to
					? `${way} zur kleineren Einheit: jedes Mal mal 100.`
					: `${way} zur größeren Einheit: jedes Mal durch 100.`;
		},
		orders: [
			{
				hint: "Maßzahl 3, von m² nach dm².",
				done: "3 · 100 = 300 dm².",
			},
			{
				hint: "Maßzahl 5, von ha nach a.",
				done: "5 · 100 = 500 a.",
			},
			{
				hint: "Maßzahl 2, von km² nach ha.",
				done: "2 · 100 = 200 ha.",
			},
		],
		tip: "In 1 dm² liegen 10 Reihen mit je 10 cm².",
		slips: [
			"Mal 10 gilt bei Längen. Bei Flächen sind es 10 Reihen zu 10.",
			"Mal 1.000 ist zu viel. Zähle das Raster: 10 · 10.",
		],
		job: "Rechne ein eigenes Grundstück um!",
		start: "Mein Grundstück hat …",
		sample:
			"Mein Grundstück hat 7 a. Das sind 7 · 100 = 700 m², denn in 1 a passen 10 Reihen mit je 10 Quadratmetern.",
		points: [
			"Du erklärst, *warum es 100* sind.",
			"Du nennst *beide Einheiten*.",
		],
		plan: { amount: 7, from: 4, to: 3 },
		topic: "Vom Fingernagel bis zur Stadt",
		note: "10 Reihen zu 10 sind 100.",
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
];
