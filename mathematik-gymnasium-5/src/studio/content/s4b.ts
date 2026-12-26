import { LAKE_AREA } from "../../lab/data";
import { NET_PATTERNS, oppositeFace } from "../../models";
import {
	abovePicture,
	diePicture,
	floorPicture,
	goatPicture,
	lakePicture,
	paintPicture,
	parcelPicture,
	poolPicture,
} from "../scenes/s4b";
import type { StudioLesson } from "../types";

export const S4B: StudioLesson[] = [
	{
		id: "fl-1-rechteck",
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
				text: "In einer *Reihe* liegen so viele *Einheitsquadrate*, wie die Länge angibt. Die *Breite* sagt dir, wie viele Reihen es sind.",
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
				text: "*b Reihen mit je a Quadraten*: Das sind a · b. Beide Seiten brauchen dieselbe Einheit. Aus cm mal cm wird cm².",
				lab: { a: 5, b: 3 },
				chips: [
					[
						{ role: "first", label: "Rechteck", text: "A = a · b" },
					],
					[
						{ role: "second", label: "Quadrat", text: "A = a · a = a²" },
					],
				],
			},
			{
				title: "Rückwärts",
				text: "Du kennst den Flächeninhalt und eine Seite? Dann *teile*. So findest du die andere Seite.",
				lab: { a: 8, b: 5 },
				chips: [
					[
						{ role: "plain", text: "A = 40 cm²" },
						{ role: "plain", text: "a = 8 cm" },
					],
					[
						{ role: "result", label: "b", text: "40 cm² : 8 cm = 5 cm" },
					],
				],
			},
		],
		read: (v) =>
			v.a === v.b
				? `Ein Quadrat: ${v.a} · ${v.a} = ${v.a}² = ${v.a * v.a}.`
				: v.b === 1
					? `Nur eine Reihe mit ${v.a} Quadraten.`
					: `${v.b} Reihen mit je ${v.a}: Zähle nicht einzeln, rechne mal!`,
		orders: [
			{
				hint: "6 mal wie viel ist 48?",
				done: "6 · 8 = 48 cm².",
			},
			{
				hint: "Welche Zahl mal sich selbst ergibt 49?",
				done: "7 · 7 = 49 cm²: ein Quadrat.",
			},
			{
				hint: "Nur eine Reihe. Wie viele Quadrate liegen darin?",
				done: "12 · 1 = 12 cm²: ein langer Streifen.",
			},
		],
		tip: "Denk an den Boden: Wie viele Reihen? Wie viele Fliesen in jeder?",
		slips: [
			"Der Umfang ist der Rand. Hier zählst du die Quadrate innen.",
			"Auch in einem langen Rechteck liegen Reihen mit gleich vielen Quadraten.",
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
		id: "fl-2-einheiten",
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
				lab: { amount: 6, from: 5, to: 3 },
				chips: [
					[
						{ role: "first", text: "1 a = 100 m²" },
						{ role: "first", text: "1 ha = 100 a" },
						{ role: "first", text: "1 km² = 100 ha" },
					],
					[
						{ role: "result", label: "zwei Schritte", text: "6 ha = 600 a = 60.000 m²" },
					],
				],
			},
			{
				title: "Mit Komma",
				text: "Jede Flächeneinheit belegt *zwei Stellen*. 4 m² 8 dm² sind darum 4,08 m², nicht 4,8 m².",
				lab: { amount: 408, from: 2, to: 3 },
				chips: [
					[
						{ role: "result", text: "4,08 m² = 408 dm²" },
						{ role: "result", text: "3,5 ha = 350 a" },
					],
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
				hint: "Maßzahl 3, von a nach m².",
				done: "3 · 100 = 300 m².",
			},
			{
				hint: "Maßzahl 200, von a nach ha. Tippe die Zahl ein.",
				done: "200 : 100 = 2 ha.",
			},
			{
				hint: "Maßzahl 5, von km² nach ha.",
				done: "5 · 100 = 500 ha.",
			},
		],
		tip: "10 Reihen mit je 10 Quadraten: Wie viele sind das?",
		slips: [
			"1.000 ist die Zahl von kg nach g. Zähle das Raster: 10 · 10.",
			"1 m hat nur 10 dm. Erst 10 Reihen zu 10 ergeben 100.",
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
		id: "fl-3-umfang-flaeche",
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
				title: "Der Rand: Umfang",
				text: "Der *Umfang* U ist die Länge des ganzen Randes. Beim Rechteck kommt jede Seite *zweimal* vor.",
				look: "4",
				chips: [
					[
						{ role: "first", label: "Rechteck", text: "U = 2 · a + 2 · b" },
					],
					[
						{ role: "second", label: "Quadrat", text: "U = 4 · a" },
					],
				],
			},
			{
				title: "Das Innere: Flächeninhalt",
				text: "Der *Flächeninhalt* A sagt, wie viel Platz innen ist. Für den *Zaun* brauchst du U, für den *Rasen* A.",
				lab: { a: 7, b: 3 },
				chips: [
					[
						{ role: "first", label: "Rand", text: "U = 20 cm" },
						{ role: "second", label: "innen", text: "A = 21 cm²" },
					],
				],
			},
			{
				title: "Gleicher Rand, mehr Platz",
				text: "6 cm mal 4 cm und 5 cm mal 5 cm: Beide haben *20 cm Umfang*. Innen ist aber *verschieden viel* Platz.",
				lab: { a: 5, b: 5 },
				chips: [
					[
						{ role: "plain", label: "6 mal 4", text: "A = 24 cm²" },
						{ role: "result", label: "5 mal 5", text: "A = 25 cm²" },
					],
				],
			},
			{
				title: "Erst eine Skizze",
				text: "Zeichne bei Sachaufgaben zuerst eine *Skizze*. Dann frag dich: Geht es um den *Rand* oder um das *Innere*?",
				look: "0",
				chips: [
					[
						{ role: "first", label: "Meter", text: "Zaun, Leiste, Kante" },
						{ role: "second", label: "Quadratmeter", text: "Rasen, Farbe, Fliesen" },
					],
				],
			},
		],
		read: (v) =>
			`Rand: ${2 * (v.a + v.b)} cm. Innen: ${v.a * v.b} cm². ${v.a === v.b ? "Ein Quadrat!" : "Zwei verschiedene Fragen!"}`,
		orders: [
			{
				hint: "Alle vier Seiten gleich, zusammen 24 cm. Wie lang ist eine?",
				done: "4 · 6 = 24: Jede Seite ist 6 cm lang.",
			},
			{
				hint: "Halb herum sind es 14 cm. Suche zwei Zahlen mit Summe 14 und Produkt 24.",
				done: "12 + 2 = 14 und 12 · 2 = 24.",
			},
			{
				hint: "Halb herum sind es 13 cm. Mach das Rechteck so schmal wie möglich.",
				done: "12 · 1 = 12 cm²: viel Rand, wenig Platz.",
			},
		],
		tip: "Der Zaun läuft außen herum.",
		slips: [
			"Der Flächeninhalt sagt dir, wie viel Rasen du brauchst.",
			"Meter und Quadratmeter kannst du nicht zusammenzählen.",
		],
		job: "Plane ein Gehege für die Ziegen!",
		start: "Mein Gehege ist …",
		sample: 
			"Mein Gehege ist 9 cm lang und 4 cm breit. Der Zaun ist 2 · 9 + 2 · 4 = 26 cm lang. Innen wachsen 9 · 4 = 36 cm² Gras.",
		points: [
			"Du berechnest *Umfang* und *Flächeninhalt*.",
			"Du sagst, *wofür* du beides brauchst.",
		],
		plan: { a: 9, b: 4 },
		topic: "Zaun und Wiese für die Ziegen",
		note: "Rand: Umfang. Innen: Flächeninhalt.",
	},

	{
		id: "fl-4-naeherung",
		picture: lakePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "5 · 2", say: "Ganz im Wasser. Ringsum fehlt noch viel See!" },
				{ text: "7 · 3", say: "Hier ragt es über, dort fehlt etwas. Das gleicht sich aus!" },
				{ text: "8 · 4", say: "Der ganze See liegt darin, aber auch viel Wiese." },
			],
		},
		finalLook: "2",
		hook: "Der See hat ein krummes Ufer. Welches Rechteck passt am besten?",
		found:
			"Ein *passendes Rechteck* macht aus dem krummen See eine leichte Rechnung: 7 · 3 = 21.",
		pieces: [
			{
				title: "Ein Rechteck als Modell",
				text: "Du ersetzt die krumme Fläche durch ein *Rechteck*, das etwa gleich viel bedeckt. Das nennt man *Modellieren*.",
				look: "2",
				chips: [
					[
						{ role: "first", text: "ragt über" },
						{ role: "plain", text: "≈" },
						{ role: "second", text: "fehlt" },
					],
				],
			},
			{
				title: "Ungefähr gleich",
				text: "Heraus kommt ein *Näherungswert*, kein genauer Wert. Darum schreibst du *≈*. Das heißt: ungefähr gleich.",
				lab: { w: 6, h: 4 },
				chips: [
					[
						{ role: "result", label: "dieser See", text: "A ≈ 6 km · 4 km = 24 km²" },
					],
					[
						{ role: "result", label: "Bodensee", text: "A ≈ 60 km · 9 km = 540 km²" },
					],
				],
			},
			{
				title: "Zu klein oder zu groß?",
				text: "Liegt das Rechteck *ganz im See*, ist der Wert zu klein. Liegt der See *ganz im Rechteck*, ist der Wert zu groß.",
				lab: { w: 5, h: 2 },
				chips: [
					[
						{ role: "warn", label: "Rechteck im See", text: "zu klein" },
						{ role: "warn", label: "See im Rechteck", text: "zu groß" },
					],
				],
			},
		],
		read: (v) => {
			const off = v.w * v.h - LAKE_AREA;
			return off > 2
				? "Das Rechteck bedeckt mehr als der See."
				: off < -2
					? "Das Rechteck bedeckt weniger als der See."
					: "Rechteck und See sind fast gleich groß.";
		},
		orders: [
			{
				hint: "Der See ist etwa 24 Kästchen groß. Welche Breite mal Höhe passt?",
				done: "Fast gleich groß: Das ist ein guter Näherungswert.",
			},
			{
				hint: "Breite 8, Höhe 4: Kein Stück See darf herausschauen.",
				done: "32 km² sind zu viel. In den Ecken liegt noch Land.",
			},
			{
				hint: "Breite 4, Höhe 2: Das Rechteck liegt ganz im Wasser.",
				done: "8 km² sind zu wenig. Ringsum ist noch viel See.",
			},
		],
		tip: "Das Rechteck enthält die Figur und noch etwas mehr.",
		slips: [
			"Größer geht nicht: Die Figur liegt ja ganz im Rechteck.",
			"Ein Teil bleibt frei. Der gehört nicht zur Figur.",
		],
		job: "Schätze den See mit deinem Rechteck!",
		start: "Mein Rechteck ist …",
		sample:
			"Mein Rechteck ist 8 km breit und 3 km hoch. Also ist A ≈ 8 km · 3 km = 24 km². An den Ecken ragt es über, oben und unten fehlt etwas.",
		points: [
			"Du nennst *Breite und Höhe* deines Rechtecks.",
			"Du sagst, wo es *überragt* und wo etwas *fehlt*.",
		],
		plan: { w: 8, h: 3 },
		topic: "Wie groß ist der See?",
		note: "Krumm? Nimm ein passendes Rechteck.",
	},
	{
		id: "fl-5-zerlegen",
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
		tip: "Was ist mehr: das ganze Rechteck oder das mit Loch?",
		slips: [
			"Das Loch fehlt. Du darfst es nicht dazuzählen.",
			"So schneidest du ganze Streifen weg, nicht nur das Loch.",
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
		id: "fl-6-oberflaeche",
		picture: parcelPicture,
		explore: {
			kind: "slide",
			from: "zu",
			to: "flach",
			label: "Das Paket aufklappen",
			stops: [
				"Ein Paket. Du siehst nur drei Seiten.",
				"Die Seiten klappen auf …",
				"… immer weiter …",
				"… jetzt siehst du schon alle.",
				"Ganz flach: Das ist das Netz mit 6 Rechtecken.",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Was passiert, wenn du ein Paket ganz aufklappst?",
		found:
			"Es wird flach: ein *Netz*. Jede Farbe kommt *zweimal* vor.",
		pieces: [
			{
				title: "Das Netz",
				text: "Ein *Netz* zeigt alle Flächen eines Körpers flach nebeneinander. Beim Quader sind je zwei Rechtecke *gegenüber* gleich groß.",
				look: "4",
				chips: [
					[
						{ role: "first", label: "Quader", text: "6 Rechtecke" },
						{ role: "second", label: "Würfel", text: "6 gleiche Quadrate" },
					],
				],
			},
			{
				title: "Alle Flächen zusammen",
				text: "Der *Oberflächeninhalt* O ist die Summe aller sechs Flächen. Jede gibt es *zweimal*, darum rechnest du mal 2.",
				lab: { a: 4, b: 3, c: 2 },
				chips: [
					[
						{ role: "rule", text: "O = 2 · (a · b + b · c + a · c)" },
					],
					[
						{ role: "result", text: "2 · (12 + 6 + 8) = 52 cm²" },
					],
				],
			},
			{
				title: "Beim Würfel",
				text: "Sechs *gleiche Quadrate*: Eine Fläche ist a · a groß, und du hast sie sechsmal.",
				lab: { a: 2, b: 2, c: 2 },
				chips: [
					[
						{ role: "rule", text: "O = 6 · a²" },
					],
					[
						{ role: "result", text: "6 · 2 cm · 2 cm = 24 cm²" },
					],
				],
			},
			{
				title: "Fehlt eine Fläche?",
				text: "Eine Schachtel *ohne Deckel* hat nur fünf Flächen. Rechne das ganze O aus und *zieh den Deckel ab*.",
				lab: { a: 4, b: 3, c: 2 },
				chips: [
					[
						{ role: "plain", label: "Deckel", text: "4 cm · 2 cm = 8 cm²" },
					],
					[
						{ role: "result", label: "ohne Deckel", text: "52 − 8 = 44 cm²" },
					],
				],
			},
		],
		read: (v) =>
			v.a === v.b && v.b === v.c
				? "Sechs gleiche Quadrate: das Netz eines Würfels."
				: `Zwei Rechtecke ${v.a} mal ${v.b}, zwei ${v.c} mal ${v.b}, zwei ${v.a} mal ${v.c}.`,
		orders: [
			{
				hint: "Alle drei Kanten auf 4 cm.",
				done: "6 · 16 = 96 cm²: ein Würfel.",
			},
			{
				hint: "Länge 5, Höhe 3, Tiefe 2.",
				done: "2 · (15 + 6 + 10) = 62 cm².",
			},
			{
				hint: "Mach eine Kante länger. Was passiert mit O?",
				done: "Überall 5 cm: 6 · 25 = 150 cm². Mehr geht hier nicht.",
			},
		],
		tip: "Wie groß ist eine Fläche? Wie viele davon hat ein Würfel?",
		slips: [
			"3 · 3 · 3 zählt kleine Würfel innen, nicht die Flächen außen.",
			"6 · 3 = 18. Eine Fläche ist aber 3 · 3 = 9 cm² groß.",
		],
		job: "Entwirf die Schachtel für dein Geschenk!",
		start: "Mein Netz besteht aus …",
		sample: 
			"Mein Netz besteht aus 6 Rechtecken. Immer zwei sind gleich groß: 12 cm², 3 cm² und 4 cm². Also ist O = 2 · 19 = 38 cm².",
		points: [
			"Du beschreibst die *sechs Rechtecke*.",
			"Du rechnest den *Oberflächeninhalt* aus.",
		],
		plan: { a: 4, b: 3, c: 1 },
		topic: "Das Paket klappt auf",
		note: "Jedes Rechteck zählt zweimal.",
	},

	{
		id: "fl-7-zusammengesetzt",
		picture: paintPicture,
		explore: {
			kind: "beats",
			calls: ["Quader bemalen", "Würfel bemalen", "Würfel aufsetzen", "Nachrechnen"],
			captions: [
				"Ein Quader und ein Würfel mit 2 cm Kante. Alles soll Farbe bekommen.",
				"Der Quader: 2 · (10 + 8 + 20) = 76 cm².",
				"Der Würfel: 6 · 4 = 24 cm². Zusammen 100 cm².",
				"Beim Aufsetzen verschwinden zwei Flächen: die rote unten und die rote oben.",
				"100 − 8 = 92 cm² sind noch zu sehen.",
			],
		},
		finalLook: "4",
		hook: "Wir bemalen zwei Klötze und setzen sie aufeinander. Wie viel Farbe bleibt sichtbar?",
		found:
			"Wo sich zwei Körper berühren, verschwinden *zwei gleich große Flächen*.",
		pieces: [
			{
				title: "Das Schrägbild",
				text: "Die Vorderseite zeichnest du in *wahrer Größe*. Kanten nach hinten laufen *schräg und verkürzt*. Verdeckte Kanten zeichnest du *gestrichelt*.",
				lab: { a: 5, b: 3, c: 4, k: 1 },
				chips: [
					[
						{ role: "first", label: "vorne", text: "wahre Größe" },
						{ role: "second", label: "nach hinten", text: "schräg, verkürzt" },
						{ role: "warn", label: "verdeckt", text: "gestrichelt" },
					],
				],
			},
			{
				title: "Zwei Flächen weniger",
				text: "Die *Grundfläche* des Würfels siehst du nicht mehr. Und auf dem Quader ist *genauso viel* zugedeckt.",
				look: "3",
				chips: [
					[
						{ role: "plain", label: "einzeln", text: "76 + 24 = 100 cm²" },
					],
					[
						{ role: "result", label: "zusammen", text: "100 − 2 · 4 = 92 cm²" },
					],
				],
			},
			{
				title: "Kürzer gerechnet",
				text: "Die *Deckfläche* des Würfels ersetzt das zugedeckte Stück. Dazu kommen nur seine *vier Seitenflächen*.",
				lab: { a: 5, b: 2, c: 4, k: 2 },
				chips: [
					[
						{ role: "result", text: "76 + 4 · 4 = 92 cm²" },
					],
				],
			},
		],
		read: (v) => {
			const k = Math.min(v.k, v.a, v.c);
			return k < v.k
				? `Größer als ${k} cm darf der Würfel hier nicht sein.`
				: `Der Würfel bringt vier Seitenflächen dazu, jede ${k * k} cm² groß.`;
		},
		orders: [
			{
				hint: "Länge 6, Höhe 3, Tiefe 4, Würfelkante 2.",
				done: "108 + 4 · 4 = 124 cm².",
			},
			{
				hint: "Länge 5, Höhe 4, Tiefe 3, Würfelkante 1.",
				done: "94 + 4 · 1 = 98 cm².",
			},
			{
				hint: "Länge 8, Tiefe 6, Würfelkante 4. Die Höhe ist egal.",
				done: "Der große Würfel bringt 4 · 16 = 64 cm² dazu.",
			},
		],
		tip: "Wie viele Flächen siehst du nach dem Kleben nicht mehr?",
		slips: [
			"48 cm² haben beide Würfel einzeln. Die Klebeflächen fehlen noch.",
			"24 cm² hat ein Würfel allein.",
		],
		job: "Bau deinen eigenen Turm!",
		start: "Mein Quader ist …",
		sample:
			"Mein Quader ist 7 cm lang, 2 cm hoch und 4 cm tief: 100 cm². Der Würfel mit 3 cm Kante hat 54 cm². Zwei Flächen mit 9 cm² verschwinden: 154 − 18 = 136 cm².",
		points: [
			"Du nennst die *Maße* beider Körper.",
			"Du erklärst, welche Flächen *verschwinden*.",
		],
		plan: { a: 7, b: 2, c: 4, k: 3 },
		topic: "Zwei Klötze werden einer",
		note: "Klebeflächen zählen nicht mit.",
	},
	{
		id: "fl-8-kopfgeometrie",
		picture: diePicture,
		explore: {
			kind: "beats",
			calls: ["Aufklappen", "Ganz flach legen", "Die 5 suchen"],
			captions: [
				"Oben liegt die 2. Rate zuerst: Was ist unten?",
				"Der Würfel klappt auf …",
				"Jetzt siehst du alle sechs Flächen.",
				"Zwischen 2 und 5 liegt genau eine Fläche. Die 5 war unten!",
			],
		},
		finalLook: "3",
		hook: "Oben liegt die 2. Was liegt unten? Stell es dir erst vor!",
		found:
			"*Gegenüber* liegen Flächen, zwischen denen in einer Reihe *genau eine* andere liegt.",
		pieces: [
			{
				title: "Der Spielwürfel-Trick",
				text: "Auf einem Spielwürfel ergeben die Augen gegenüber zusammen immer *7*.",
				look: "0",
				chips: [
					[
						{ role: "first", text: "1 und 6" },
						{ role: "second", text: "2 und 5" },
						{ role: "result", text: "3 und 4" },
					],
				],
			},
			{
				title: "Im Netz gegenüber",
				text: "In einer geraden Reihe überspringst du *eine* Fläche. Dann bist du auf der gegenüberliegenden Seite.",
				lab: { pattern: 0, face: 2 },
				chips: [
					[{ role: "first", label: "Reihe", text: "2, 3, 4, 5" }],
					[{ role: "result", label: "gegenüber", text: "2 und 4, 3 und 5" }],
				],
			},
			{
				title: "Das wird nie ein Würfel",
				text: "Ein *Viererblock* geht nicht um eine Ecke. Bei *fünf oder sechs in einer Reihe* liegen Flächen übereinander.",
				lab: { pattern: 5, face: 1 },
				chips: [
					[
						{ role: "warn", label: "nie", text: "2-mal-2-Block" },
						{ role: "warn", label: "nie", text: "5 in einer Reihe" },
					],
				],
			},
		],
		read: (v) => {
			const other = oppositeFace(NET_PATTERNS[v.pattern], v.face);
			return other === null
				? "Beim Falten liegen Flächen übereinander: kein Würfelnetz."
				: `Gefaltet liegt ${v.face} genau gegenüber von ${other}.`;
		},
		orders: [
			{
				hint: "Wähle „Kreuz“ und die Fläche 1. Stell dir vor, wie sie hochklappt.",
				done: "1 und 6 liegen sich gegenüber: Deckel und Boden.",
			},
			{
				hint: "Wähle „Treppe“ und die Fläche 2.",
				done: "2 und 5 liegen sich gegenüber. In der Treppe ist das schwer zu sehen!",
			},
			{
				hint: "Wähle das Muster, in dem alle sechs Quadrate in einer Reihe liegen.",
				done: "Nach vier Quadraten ist die Reihe einmal herum. Das fünfte liegt schon doppelt.",
			},
		],
		tip: "Wickle das Muster in Gedanken um einen Würfel.",
		slips: [
			"Das Kreuz klappt: vier Seiten rundherum, dazu Deckel und Boden.",
			"Die Treppe sieht schwer aus, ergibt aber einen Würfel.",
		],
		job: "Falte ein Netz in deinem Kopf!",
		start: "In meinem Netz liegt …",
		sample:
			"In meinem Netz liegt die 3 gegenüber der 5. Dazwischen liegt genau eine Fläche, die 4. Das Muster ergibt einen Würfel.",
		points: [
			"Du nennst *zwei Flächen gegenüber*.",
			"Du begründest es mit der *Reihe*.",
		],
		plan: { pattern: 0, face: 3 },
		topic: "Was liegt unten?",
		note: "Eine dazwischen heißt: gegenüber.",
	},

];
