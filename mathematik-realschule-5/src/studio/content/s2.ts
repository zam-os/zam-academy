import { whole } from "../scenes/ink";
import {
	climbPicture,
	debtPicture,
	minusPicture,
	mirrorPicture,
	sandPicture,
	winterPicture,
} from "../scenes/s2";
import type { StudioLesson } from "../types";

export const S2: StudioLesson[] = [
	{
		id: "gz-1-negative-zahlen",
		picture: winterPicture,
		explore: {
			kind: "slide",
			from: "Herbst",
			to: "Winter",
			label: "Es wird kälter",
			stops: [
				"6 °C: Ida braucht nur eine Jacke.",
				"3 °C: Es wird kühler.",
				"0 °C: Wasser gefriert. Und jetzt?",
				"−4 °C: Unter der Null geht es weiter!",
				"−12 °C: starker Frost.",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Mir wird kalt! Schieb das Wetter in den Winter.",
		found:
			"Unter der Null geht es weiter. Diese Zahlen bekommen ein *Minus*.",
		pieces: [
			{
				title: "Unter dem Nullpunkt",
				text: "Zahlen mit Minus heißen *negativ*. Bei −4 °C ist es 4 Grad kälter als 0 °C, also unter dem Nullpunkt der Skala.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "negativ", text: "−4" },
						{ role: "plain", label: "weder noch", text: "0" },
						{ role: "second", label: "positiv", text: "3" },
					],
				],
			},
			{
				title: "Nicht nur beim Wetter",
				text: "20 € *Schulden* schreibst du als −20 €. Das dritte Stockwerk unter der Erde ist −3.",
				lab: { ctx: 1, t: -20 },
				chips: [
					[
						{ role: "warn", label: "Schulden", text: "−20 €" },
						{ role: "first", label: "Tiefgarage", text: "Etage −3" },
					],
				],
			},
			{
				title: "Jetzt geht jede Minusaufgabe",
				text: "3 − 5 hat keine natürliche Zahl als Ergebnis. Mit den *ganzen Zahlen* klappt es: Von 3 °C geht es 5 Grad hinunter.",
				lab: { ctx: 0, t: -2 },
				chips: [
					[{ role: "result", text: "3 − 5 = −2" }],
					[{ role: "rule", label: "ganze Zahlen", text: "ℤ = {…; −2; −1; 0; 1; 2; …}" }],
				],
			},
		],
		read: (v) =>
			v.t < 0
				? "Unter der Null: Die Zahl ist negativ."
				: v.t > 0
					? "Über der Null: Die Zahl ist positiv."
					: "Genau null: weder positiv noch negativ.",
		orders: [
			{
				hint: "Wähle „Temperatur“ und ziehe unter die Null bis −12.",
				done: "−12 °C: 12 Grad unter dem Nullpunkt.",
			},
			{
				hint: "Wähle „Kontostand“. Schulden liegen unter der Null.",
				done: "−20 €: Du schuldest der Bank 20 €.",
			},
			{
				hint: "Wähle „Stockwerk“. Die Straße ist bei 0.",
				done: "Etage −3: drei Stockwerke unter der Straße.",
			},
		],
		tip: "Probiere es aus: Was ergibt 3 − 5?",
		slips: [
			"Es gibt unendlich viele natürliche Zahlen. Daran liegt es nicht.",
			"Addieren klappt immer. Überlege, was beim Abziehen passieren kann.",
		],
		job: "Stell etwas unter der Null ein!",
		start: "Meine Zahl bedeutet …",
		sample:
			"Meine Zahl −8 °C bedeutet: Es ist 8 Grad kälter als 0 °C. Das Minus zeigt, dass der Wert unter dem Nullpunkt liegt.",
		points: [
			"Du sagst, was *deine Zahl* bedeutet.",
			"Du erklärst das *Minus*.",
		],
		plan: { ctx: 0, t: -8 },
		topic: "Unter die Null",
		note: "Das Minus heißt: unter dem Nullpunkt.",
	},
	{
		id: "gz-2-begriffe",
		picture: mirrorPicture,
		explore: {
			kind: "slide",
			from: "nah",
			to: "weit weg",
			label: "Abstand zur Null",
			stops: [
				"Die 2 hat ein Spiegelbild: die −2.",
				"4 und −4: Beide sind 4 Schritte von der Null weg.",
				"5 und −5: Der Abstand bleibt immer gleich.",
				"7 und −7: gleich weit weg, nur auf verschiedenen Seiten.",
			],
			goal: 3,
		},
		finalLook: "3",
		hook: "Schieb die Zahl nach rechts! Was macht ihr Spiegelbild?",
		found:
			"Zu jeder Zahl gibt es eine auf der *anderen Seite* der Null, genau gleich weit weg.",
		pieces: [
			{
				title: "Das Vorzeichen",
				text: "Es sagt, auf welcher Seite der Null eine Zahl liegt: *Plus* rechts, *Minus* links. Das Plus lässt man meist weg.",
				look: "0",
				chips: [
					[
						{ role: "first", label: "links", text: "−2" },
						{ role: "plain", label: "ohne Vorzeichen", text: "0" },
						{ role: "second", label: "rechts", text: "2 = +2" },
					],
				],
			},
			{
				title: "Die Gegenzahl",
				text: "Sie hat *denselben Abstand* zur Null, liegt aber auf der *anderen Seite*. Du wechselst nur das Vorzeichen.",
				lab: { z: -12 },
				chips: [
					[
						{ role: "first", label: "Zahl", text: "−12" },
						{ role: "second", label: "Gegenzahl", text: "12" },
					],
					[
						{ role: "rule", label: "Gegenzahl von −7", text: "−(−7) = 7" },
						{ role: "plain", label: "Gegenzahl von 0", text: "0" },
					],
				],
			},
			{
				title: "Der Betrag",
				text: "Der *Betrag* ist der Abstand zur Null. Ein Abstand ist *nie negativ*. Du schreibst ihn mit zwei senkrechten Strichen.",
				look: "3",
				chips: [
					[
						{ role: "result", text: "|−7| = 7" },
						{ role: "result", text: "|7| = 7" },
						{ role: "plain", text: "|0| = 0" },
					],
				],
			},
		],
		read: (v) =>
			v.z === 0
				? "Die 0 liegt genau auf dem Spiegel."
				: Math.abs(v.z) === 1
					? "Beide Zahlen sind einen Schritt von der Null weg."
					: `Beide Zahlen sind ${Math.abs(v.z)} Schritte von der Null weg.`,
		orders: [
			{
				hint: "Geh von der Null 7 Schritte nach links.",
				done: "−7: Der Betrag ist 7, die Gegenzahl auch.",
			},
			{
				hint: "Welche Zahl liegt genau auf dem Spiegel?",
				done: "Die 0 ist ihre eigene Gegenzahl.",
			},
			{
				hint: "Gesucht ist die Zahl auf der anderen Seite, gleich weit weg wie −12.",
				done: "Die Gegenzahl von 12 ist −12.",
			},
		],
		tip: "Wo liegt das Spiegelbild von −9?",
		slips: [
			"−9 ist die Zahl selbst. Geh auf die andere Seite der Null.",
			"0 ist der Spiegel. Gesucht ist die Zahl auf der anderen Seite.",
		],
		job: "Stell eine Zahl und ihr Spiegelbild ein!",
		start: "Meine Zahl ist …",
		sample:
			"Meine Zahl ist −14. Ihre Gegenzahl ist 14, denn sie liegt auf der anderen Seite der Null. Der Betrag von beiden ist 14.",
		points: [
			"Du nennst *Zahl und Gegenzahl*.",
			"Du erklärst, was der *Betrag* ist.",
		],
		plan: { z: -14 },
		topic: "Das Spiegelbild an der Null",
		note: "Gleicher Abstand, andere Seite.",
	},
	{
		id: "gz-3-zahlengerade",
		picture: minusPicture,
		explore: {
			kind: "beats",
			calls: ["Gleise nach links bauen", "Zwei Schilder aufstellen", "Vergleichen"],
			captions: [
				"Links von der Null ist noch gar nichts gebaut.",
				"Jetzt geht die Linie auch nach links: −1, −2, −3 …",
				"Ein Schild bei −8, eines bei −2. Welche Zahl ist größer?",
				"−8 liegt weiter links. Also ist −8 kleiner als −2.",
			],
		},
		finalLook: "3",
		hook: "Die Straßenbahn will weiter nach links. Baust du die Gleise?",
		found:
			"Rechts ist immer größer. *Je weiter links, desto kleiner* ist die Zahl.",
		pieces: [
			{
				title: "Die Zahlengerade",
				text: "Sie geht über die Null hinaus nach links. Rechts stehen die *positiven*, links die *negativen* Zahlen.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "links", text: "−3; −2; −1" },
						{ role: "plain", text: "0" },
						{ role: "second", label: "rechts", text: "1; 2; 3" },
					],
				],
			},
			{
				title: "Vorsicht beim Vergleichen",
				text: "Von zwei negativen Zahlen ist die kleiner, die *weiter links* liegt. Sie ist weiter von der Null entfernt.",
				lab: { scale: 2, a: -4, b: -1 },
				chips: [
					[
						{ role: "result", text: "−40 < −10" },
						{ role: "result", text: "−10 < 5" },
					],
				],
			},
			{
				title: "Erst den Teilstrich klären",
				text: "Wähle die *Einteilung* so, dass alle Zahlen auf die Linie passen. Dann liest du die Reihenfolge von links nach rechts ab.",
				lab: { scale: 3, a: -3, b: 2 },
				chips: [
					[
						{ role: "rule", label: "ein Strich = 100", text: "−300 < 200" },
					],
					[
						{ role: "rule", label: "ein Strich = 5", text: "−40 < −5 < 0 < 15" },
					],
				],
			},
		],
		read: (v) => {
			const unit = [1, 5, 10, 100][v.scale];
			return v.a === v.b
				? "Beide Punkte liegen an derselben Stelle."
				: `${whole(Math.min(v.a, v.b) * unit)} liegt weiter links und ist kleiner.`;
		},
		orders: [
			{
				hint: "Wähle 10 pro Teilstrich. Vier Striche links von der 0 ist −40.",
				done: "−40 < −10: −40 liegt weiter links.",
			},
			{
				hint: "Wähle 100 pro Teilstrich. Dann brauchst du nur 3 und 2 Striche.",
				done: "−300 < 200: Jede negative Zahl ist kleiner als jede positive.",
			},
			{
				hint: "Mit 5 pro Teilstrich sind es fünf Striche nach links.",
				done: "Beide auf −25: Jetzt gehört ein = dazwischen.",
			},
		],
		tip: "Welche Zahl liegt auf der Zahlengeraden weiter links?",
		slips: [
			"8 ist größer als 3. Aber bei Minus liegt −8 weiter links.",
			"−3 liegt rechts von −8. Rechts ist größer.",
		],
		job: "Stell zwei Schilder auf deine Zahlengerade!",
		start: "Die kleinere Zahl ist …",
		sample:
			"Die kleinere Zahl ist −50, denn sie liegt weiter links als −20. Bei mir bedeutet ein Teilstrich 10.",
		points: [
			"Du nennst die *kleinere Zahl*.",
			"Du begründest mit der *Lage* auf der Geraden.",
		],
		plan: { scale: 2, a: -5, b: -2 },
		topic: "Gleise links von der Null",
		note: "Weiter links heißt kleiner.",
	},
	{
		id: "gz-4-addieren-subtrahieren",
		picture: debtPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "3 € bekommen", say: "2 + 3 = 5. Jetzt sind es 5 €." },
				{ text: "3 € Schulden dazu", say: "2 + (−3) = −1. Jetzt fehlt 1 €." },
				{ text: "3 € Schulden weg", say: "2 − (−3) = 5. Das ist wie 3 € geschenkt!" },
			],
		},
		finalLook: "3",
		hook: "Ich habe 2 € auf dem Konto. Was macht es voller, was leerer?",
		found:
			"Schulden *wegnehmen* hilft so viel wie Geld bekommen. Darum wirkt − (−3) wie *+ 3*.",
		pieces: [
			{
				title: "Zwei Zeichen nebeneinander",
				text: "Zwischen *Rechenzeichen und Vorzeichen* steht eine Klammer. Plus und Minus zusammen wirken wie *Minus*, zweimal Minus wirkt wie *Plus*. Dann addierst du die Gegenzahl.",
				look: "3",
				chips: [
					[
						{ role: "first", text: "+ (−3) wirkt wie − 3" },
						{ role: "result", text: "− (−3) wirkt wie + 3" },
					],
					[{ role: "plain", text: "(−4) − (−6) = (−4) + 6 = 2" }],
				],
			},
			{
				title: "Plus bei gleichen Vorzeichen",
				text: "Sind beide Zahlen negativ, gehst du zweimal nach links. *Addiere die Beträge* und behalte das Vorzeichen.",
				lab: { a: -5, op: 0, b: -3 },
				chips: [
					[
						{ role: "plain", text: "5 + 3 = 8" },
						{ role: "result", text: "(−5) + (−3) = −8" },
					],
				],
			},
			{
				title: "Plus bei verschiedenen",
				text: "*Subtrahiere die Beträge*, den kleineren vom größeren. Das Vorzeichen der Zahl mit dem *größeren Betrag* bleibt.",
				lab: { a: -5, op: 0, b: 8 },
				chips: [
					[
						{ role: "plain", text: "8 − 5 = 3" },
						{ role: "result", text: "(−5) + 8 = 3" },
					],
					[
						{ role: "plain", text: "7 − 3 = 4" },
						{ role: "result", text: "3 + (−7) = −4" },
					],
				],
			},
		],
		read: (v) => {
			const step = v.op ? -v.b : v.b;
			return step === 0
				? "Mit 0 bleibst du stehen."
				: step > 0
					? "Der Pfeil zeigt nach rechts: Das Ergebnis ist größer als der Start."
					: "Der Pfeil zeigt nach links: Das Ergebnis ist kleiner als der Start.";
		},
		orders: [
			{
				hint: "Start −5, plus, zweite Zahl 8.",
				done: "(−5) + 8 = 3: Der Pfeil geht über die Null.",
			},
			{
				hint: "Start 3, minus, zweite Zahl 7.",
				done: "3 − 7 = −4: Du landest unter der Null.",
			},
			{
				hint: "Start −4, minus, zweite Zahl −6.",
				done: "(−4) − (−6) = 2: Zweimal Minus wirkt wie Plus.",
			},
		],
		tip: "Schulden wegnehmen: Wird das Konto voller oder leerer?",
		slips: [
			"1 ist 4 − 3. Hier ziehst du aber eine negative Zahl ab.",
			"Du startest bei 4 und gehst nach rechts. Das wird nicht negativ.",
		],
		job: "Zieh eine negative Zahl ab!",
		start: "Ich starte bei …",
		sample:
			"Ich starte bei −6 und ziehe −10 ab. Das wirkt wie + 10, also zeigt der Pfeil nach rechts: (−6) − (−10) = 4.",
		points: [
			"Du nennst *Start und Rechnung*.",
			"Du erklärst, *wohin der Pfeil* zeigt.",
		],
		plan: { a: -6, op: 1, b: -10 },
		topic: "Schulden dazu, Schulden weg",
		note: "Zweimal Minus wirkt wie Plus.",
	},
	{
		id: "gz-5-multiplizieren-dividieren",
		picture: climbPicture,
		explore: {
			kind: "slide",
			from: "mal 2",
			to: "mal −2",
			label: "Zweite Zahl",
			stops: [
				"(−3) · 2 = −6: Der Aufzug steht tief unten.",
				"(−3) · 1 = −3: Er steigt um 3.",
				"(−3) · 0 = 0: wieder um 3 höher.",
				"(−3) · (−1) = 3: Es geht einfach so weiter!",
				"(−3) · (−2) = 6: Minus mal Minus ist Plus.",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Minus mal Minus? Fahr mit dem Aufzug, dann siehst du es!",
		found:
			"Der Aufzug steigt jedes Mal um 3. Darum *muss* Minus mal Minus Plus ergeben.",
		pieces: [
			{
				title: "Erst rechnen, dann das Vorzeichen",
				text: "Rechne zuerst mit den *Beträgen*. Sind die Vorzeichen *gleich*, ist das Ergebnis positiv, sind sie *verschieden*, ist es negativ.",
				look: "4",
				chips: [
					[{ role: "result", label: "gleich", text: "(−3) · (−4) = 12" }],
					[{ role: "first", label: "verschieden", text: "(−6) · 7 = −42" }],
				],
			},
			{
				title: "Beim Teilen genauso",
				text: "Für *geteilt* gilt dieselbe Regel. Mit der Probe siehst du es: (−4) · 6 = −24.",
				lab: { op: 1, a: -4, b: 6 },
				chips: [
					[{ role: "first", label: "verschieden", text: "(−24) : 6 = −4" }],
					[{ role: "result", label: "gleich", text: "(−24) : (−6) = 4" }],
				],
			},
			{
				title: "Und die Null?",
				text: "Mal 0 ergibt immer 0. Auch 0 geteilt durch eine andere Zahl ist 0. *Durch 0* darfst du nie teilen.",
				look: "2",
				chips: [
					[
						{ role: "plain", text: "(−3) · 0 = 0" },
						{ role: "plain", text: "0 : (−5) = 0" },
						{ role: "warn", label: "geht nicht", text: "(−5) : 0" },
					],
				],
			},
		],
		read: (v) => {
			if (v.op && v.b === 0) return "Durch 0 darfst du nie teilen.";
			const sign = v.op ? v.a : v.a * v.b;
			return sign === 0
				? "Hier ist eine 0 dabei: Das Ergebnis ist 0."
				: sign > 0
					? "Gleiche Vorzeichen: Das Ergebnis ist positiv."
					: "Verschiedene Vorzeichen: Das Ergebnis ist negativ.";
		},
		orders: [
			{
				hint: "Wähle „mal“ und stell −3 und −4 ein.",
				done: "(−3) · (−4) = 12: gleiche Vorzeichen, also Plus.",
			},
			{
				hint: "Wähle „geteilt“ und b = 6. Welche Zahl mal 6 ergibt −24? Das ist a.",
				done: "(−24) : 6 = −4: verschiedene Vorzeichen, also Minus.",
			},
			{
				hint: "Wähle „mal“ und stell −6 und 7 ein.",
				done: "(−6) · 7 = −42: verschiedene Vorzeichen, also Minus.",
			},
		],
		tip: "Rechne 5 · 6. Sind die Vorzeichen gleich oder verschieden?",
		slips: [
			"Minus kommt nur bei verschiedenen Vorzeichen heraus. Hier sind beide gleich.",
			"−11 ist (−5) + (−6). Hier nimmst du aber mal.",
		],
		job: "Bau eine Aufgabe mit negativem Ergebnis!",
		start: "Das Ergebnis ist negativ, weil …",
		sample:
			"Das Ergebnis ist negativ, weil die Vorzeichen verschieden sind. Zuerst rechne ich 8 · 5 = 40, dann setze ich das Minus: (−8) · 5 = −40.",
		points: [
			"Du rechnest zuerst *mit den Beträgen*.",
			"Du begründest das *Vorzeichen*.",
		],
		plan: { op: 0, a: -8, b: 5 },
		topic: "Mit dem Aufzug durch die Null",
		note: "Gleich: plus. Verschieden: minus.",
	},
	{
		id: "gz-6-verbindungen",
		picture: sandPicture,
		explore: {
			kind: "beats",
			calls: ["Der Reihe nach", "Geschickt tauschen"],
			captions: [
				"17 + (−38) + (−17): ein Sandberg und zwei Löcher.",
				"Der Reihe nach: erst −21, dann −38. Das ist mühsam.",
				"Getauscht: 17 und −17 heben sich auf. Übrig bleibt −38!",
			],
		},
		finalLook: "2",
		hook: "Ein Sandberg und zwei Löcher. Wie rechne ich das am schnellsten?",
		found:
			"Eine Zahl und ihre *Gegenzahl* ergeben zusammen 0. Such solche Paare!",
		pieces: [
			{
				title: "Die Reihenfolge bleibt",
				text: "Auch hier gilt: *Klammer, Potenz, Punkt, Strich*. Rechne also zuerst das Mal, dann das Plus.",
				lab: { term: 0, a: -5, b: 3, d: -2 },
				chips: [
					[
						{ role: "first", text: "3 · (−2) = −6" },
						{ role: "result", text: "(−5) + (−6) = −11" },
					],
				],
			},
			{
				title: "Aus Minus wird Plus",
				text: "Schreib eine *Differenz als Summe* mit der Gegenzahl. Dann darfst du die Zahlen *vertauschen*.",
				look: "2",
				chips: [
					[{ role: "rule", text: "a − b = a + (−b)" }],
					[{ role: "result", text: "17 − 38 − 17 = 17 + (−17) + (−38)" }],
				],
			},
			{
				title: "Einmal malnehmen reicht",
				text: "Steht der gleiche Faktor zweimal da, hilft das *Distributivgesetz*: erst die Klammer, dann einmal mal.",
				lab: { term: 1, a: 12, b: 8, d: -7 },
				chips: [
					[{ role: "plain", text: "(−7) · 12 + (−7) · 8" }],
					[{ role: "result", text: "(−7) · 20 = −140" }],
				],
			},
		],
		read: (v) =>
			v.term === 1
				? `Zuerst die Klammer: Sie ergibt ${whole(v.a + v.b)}.`
				: `Punkt vor Strich: Zuerst rechnest du das Mal, es ergibt ${whole(v.b * v.d)}.`,
		orders: [
			{
				hint: "Term a + b · d mit −5, 3 und −2.",
				done: "3 · (−2) = −6, dann (−5) + (−6) = −11.",
			},
			{
				hint: "Term mit Klammer: −4, 1 und −3.",
				done: "Die Klammer ist −3, und (−3) · (−3) = 9.",
			},
			{
				hint: "Term a − b · d mit −2, −3 und −4.",
				done: "(−3) · (−4) = 12, dann (−2) − 12 = −14.",
			},
		],
		tip: "Punkt vor Strich: Was ist 3 · (−4)?",
		slips: [
			"3 · (−4) ist negativ, und −2 kommt noch dazu. Das wird nicht positiv.",
			"Rechne erst 3 · (−4). Nimm die −2 danach dazu.",
		],
		job: "Bau einen Term mit negativen Zahlen!",
		start: "Zuerst rechne ich …",
		sample:
			"Zuerst rechne ich das Mal: (−6) · 3 = −18. Dann kommt es zur 10 dazu: 10 + (−18) = −8.",
		points: [
			"Du nennst den *ersten Schritt*.",
			"Du achtest auf *jedes Vorzeichen*.",
		],
		plan: { term: 0, a: 10, b: -6, d: 3 },
		topic: "Sandberg und Loch",
		note: "Zahl und Gegenzahl ergeben 0.",
	},
];
