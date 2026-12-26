import { digitSum, isPrime, primeFactors } from "../../models";
import { whole } from "../scenes/ink";
import {
	busesPicture,
	cinemaPicture,
	climbPicture,
	cratesPicture,
	pondPicture,
	queuePicture,
	squarePicture,
	treePicture,
	wardrobePicture,
	zoomPicture,
} from "../scenes/s3";
import type { StudioLesson } from "../types";

export const S3: StudioLesson[] = [
	{
		id: "mu-1-multiplizieren",
		picture: cinemaPicture,
		explore: {
			kind: "beats",
			calls: ["Plätze aufteilen", "Blaue zählen", "Orange zählen", "Zusammenzählen"],
			captions: [
				"6 Reihen mit je 14 Plätzen.",
				"Jede Reihe hat 10 blaue und 4 orange Plätze.",
				"Blau: 6 · 10 = 60 Plätze.",
				"Orange: 6 · 4 = 24 Plätze.",
				"60 + 24 = 84 Plätze.",
			],
		},
		finalLook: "4",
		hook: "Wie viele Leute passen ins neue Kino? Zählen dauert zu lang!",
		found:
			"Große Aufgaben zerlegst du in *leichte Teile* und zählst sie zusammen.",
		pieces: [
			{
				title: "Stelle für Stelle",
				text: "Nimm den ersten *Faktor* mit jeder Stelle des zweiten mal. Addiere dann die Teile zum *Produkt*.",
				lab: { op: 0, a: 245, b: 18 },
				chips: [
					[
						{ role: "first", text: "Faktor" },
						{ role: "plain", text: "·" },
						{ role: "second", text: "Faktor" },
						{ role: "plain", text: "=" },
						{ role: "result", text: "Produkt" },
					],
				],
			},
			{
				title: "Jede Zeile rückt weiter",
				text: "Die 2 in 24 steht für 2 *Zehner*, also 20. Darum rückt ihre Zeile eine Stelle nach *links*: Sie ist zehnmal so viel wert.",
				lab: { op: 0, a: 213, b: 24 },
				chips: [
					[{ role: "first", label: "2 Zehner", text: "213 · 20 = 4.260" }],
					[{ role: "second", label: "4 Einer", text: "213 · 4 = 852" }],
				],
			},
			{
				title: "Erst der Überschlag",
				text: "*Runde* beide Faktoren und rechne im Kopf. So merkst du, ob dein Ergebnis ungefähr stimmt.",
				lab: { op: 0, a: 312, b: 19 },
				chips: [
					[{ role: "plain", label: "ungefähr", text: "300 · 20 = 6.000" }],
					[{ role: "result", label: "genau", text: "312 · 19 = 5.928" }],
				],
			},
		],
		read: (v) =>
			v.op
				? "Das ist eine Division. Wähle oben die Multiplikation."
				: v.b > 9 && v.b % 10
					? "Zwei Teile, dann zusammenzählen."
					: "Ein Schritt genügt.",
		orders: [
			{
				hint: "8 mal wie viel ist 1.000? Oder 4 mal 250.",
				done: "1.000 getroffen! Zum Beispiel mit 125 · 8, 250 · 4 oder 500 · 2.",
			},
			{
				hint: "Tippe 500 ein und stelle die zweite Zahl auf 20.",
				done: "500 · 20 = 10.000. Das geht sogar im Kopf.",
			},
			{
				hint: "Wann wird ein Produkt groß? Wenn beide Faktoren groß sind.",
				done: "999 · 25 = 24.975. Überschlag: 1.000 · 25 = 25.000.",
			},
		],
		tip: "Runde 512 auf Hunderter und 29 auf Zehner.",
		slips: [
			"29 liegt viel näher an 30 als an 20.",
			"512 liegt näher an 500 als an 600.",
		],
		job: "Rechne deine eigene Aufgabe auf dem Blatt!",
		start: "Meine Aufgabe zerlege ich in …",
		sample:
			"Meine Aufgabe 213 · 24 zerlege ich in 213 · 20 und 213 · 4. Das sind 4.260 und 852, zusammen 5.112.",
		points: [
			"Du nennst *beide Teile*.",
			"Du nennst das *Produkt*.",
		],
		plan: { op: 0, a: 213, b: 24 },
		topic: "Plätze im Kino",
		note: "Zerlegen, ausrechnen, zusammenzählen.",
	},
	{
		id: "mu-2-dividieren",
		picture: busesPicture,
		explore: {
			kind: "slide",
			from: "0 Busse",
			to: "4 Busse",
			label: "Busse füllen",
			stops: [
				"100 Kinder wollen ins Museum. In einen Bus passen 24.",
				"Ein voller Bus. 76 Kinder warten noch.",
				"Zwei volle Busse: 48 Kinder. 52 warten noch.",
				"Drei volle Busse: 72 Kinder. 28 warten noch.",
				"Vier volle Busse: 96 Kinder. 4 bleiben übrig.",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "100 Kinder, 24 in jeden Bus. Wie viele Busse werden voll?",
		found:
			"Die 24 passt *viermal* in die 100. Was übrig bleibt, ist der *Rest*.",
		pieces: [
			{
				title: "Von links nach rechts",
				text: "Nimm so viele Ziffern, bis der *Divisor* hineinpasst. Wie oft passt er? Multiplizieren, abziehen, nächste Ziffer herunterholen.",
				lab: { op: 1, a: 936, b: 24 },
				chips: [
					[
						{ role: "first", text: "Dividend" },
						{ role: "plain", text: ":" },
						{ role: "second", text: "Divisor" },
						{ role: "plain", text: "=" },
						{ role: "result", text: "Quotient" },
					],
				],
			},
			{
				title: "Der Rest",
				text: "Der *Rest* ist immer kleiner als der Divisor. Überlege, was er bedeutet: Für 4 Kinder braucht ihr einen fünften Bus.",
				look: "4",
				chips: [
					[{ role: "first", text: "100 : 24 = 4 Rest 4" }],
					[{ role: "warn", label: "geht nie", text: "Durch 0 teilen" }],
				],
			},
			{
				title: "Überschlag und Probe",
				text: "Überschlage zuerst mit runden Zahlen. Rechne am Ende die *Probe*: Quotient mal Divisor plus Rest.",
				lab: { op: 1, a: 500, b: 24 },
				chips: [
					[{ role: "plain", label: "ungefähr", text: "500 : 25 = 20" }],
					[{ role: "result", label: "Probe", text: "20 · 24 + 20 = 500" }],
				],
			},
		],
		read: (v) =>
			v.op
				? v.a % v.b
					? `Es bleibt ein Rest: ${v.a % v.b}. Er ist kleiner als ${v.b}.`
					: "Die Division geht genau auf."
				: "Das ist eine Multiplikation. Wähle oben die Division.",
		orders: [
			{
				hint: "Tippe 936 ein und stelle den Divisor auf 12.",
				done: "936 : 12 = 78. Kein Rest: Die Division geht auf.",
			},
			{
				hint: "Nimm einen Divisor über 10, zum Beispiel 11. Dann 11 · 20 + 7.",
				done: "Rest 7: So viel bleibt übrig, weil der Divisor nicht mehr hineinpasst.",
			},
			{
				hint: "Der Rest muss kleiner als 25 sein. Probiere eine Zahl direkt vor 100, 125 oder 150.",
				done: "Rest 24. Noch einer mehr, und die 25 passt wieder hinein.",
			},
		],
		tip: "Wie oft passt die 16 in die 100? Dann hol die 8 herunter.",
		slips: [
			"Probe: 53 · 16 = 848. Das sind 160 zu wenig.",
			"630 ist zehnmal zu groß. Überschlag: 1.000 : 20 = 50.",
		],
		job: "Verteile deine eigene Gruppe auf Busse!",
		start: "In meine Busse passen …",
		sample:
			"In meine Busse passen je 18 Kinder. 250 : 18 = 13 Rest 16. Es werden 13 Busse voll. Für die 16 anderen brauche ich noch einen Bus.",
		points: [
			"Du nennst *Quotient und Rest*.",
			"Du sagst, was der *Rest* bedeutet.",
		],
		plan: { op: 1, a: 250, b: 18 },
		topic: "Mit Bussen ins Museum",
		note: "Wie oft passt es? Rest beachten.",
	},
	{
		id: "mu-3-teilbarkeit",
		picture: queuePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "5er-Reihen", say: "4 Reihen sind voll, aber 4 Kinder bleiben übrig." },
				{ text: "4er-Reihen", say: "6 volle Reihen. Niemand bleibt übrig!" },
				{ text: "9er-Reihen", say: "Nur 2 volle Reihen, 6 Kinder bleiben übrig." },
			],
		},
		finalLook: "2",
		hook: "24 Kinder stellen sich auf. Mit welchen Reihen geht es genau auf?",
		found:
			"24 : 4 geht ohne Rest auf. Darum ist 24 durch 4 *teilbar*, und 4 ist ein *Teiler* von 24.",
		pieces: [
			{
				title: "Schau auf das Ende",
				text: "Bei 2, 5 und 10 genügt die *letzte Ziffer*. 235 endet auf 5: Das geht durch 5, aber nicht durch 2 und nicht durch 10.",
				lab: { n: 235 },
				chips: [
					[
						{ role: "first", label: ": 2", text: "0, 2, 4, 6, 8" },
						{ role: "first", label: ": 5", text: "0 oder 5" },
						{ role: "first", label: ": 10", text: "0" },
					],
				],
			},
			{
				title: "Die Quersumme",
				text: "Zähle alle Ziffern zusammen: Das ist die *Quersumme*. Ist sie durch 3 teilbar, dann ist es auch die Zahl.",
				lab: { n: 147 },
				chips: [
					[{ role: "first", label: "147", text: "1 + 4 + 7 = 12" }],
					[{ role: "result", label: "12 : 3 = 4", text: "147 ist durch 3 teilbar" }],
				],
			},
			{
				title: "Mehrere Regeln zugleich",
				text: "Prüfe *jede Regel* einzeln. 270 endet auf 0 und hat die Quersumme 9: Sie geht durch 2, 3, 5 und 10.",
				lab: { n: 270 },
				chips: [
					[
						{ role: "result", label: "2, 5 und 10", text: "endet auf 0" },
						{ role: "result", label: "3", text: "Quersumme 9" },
					],
				],
			},
		],
		read: (v) => {
			const sum = digitSum(v.n);
			return `Die Quersumme ${sum} ist ${sum % 3 ? "nicht " : ""}durch 3 teilbar. Die letzte Ziffer ist ${v.n % 10}.`;
		},
		orders: [
			{
				hint: "Sie endet auf 0. Prüfe 10, 20, 30: Welche Quersumme passt?",
				done: "30 endet auf 0 und hat die Quersumme 3. Kleiner geht es nicht.",
			},
			{
				hint: "Die Zahl endet auf 1, 3, 7 oder 9. Die Quersumme ist durch 3 teilbar.",
				done: "Nur die 3 passt: Quersumme ja, letzte Ziffer nein.",
			},
			{
				hint: "Letzte Ziffer 1, 3, 7 oder 9. Die Quersumme darf nicht durch 3 teilbar sein.",
				done: "Keine der vier Regeln trifft zu.",
			},
		],
		tip: "Rechne von allen drei Zahlen die Quersumme aus.",
		slips: [
			"4 + 5 + 1 + 3 = 13. Das ist nicht durch 3 teilbar.",
			"4 + 5 + 1 + 4 = 14. Das ist nicht durch 3 teilbar.",
		],
		job: "Such dir eine Zahl und prüfe alle vier Regeln!",
		start: "Meine Zahl ist teilbar durch …",
		sample:
			"Meine Zahl 285 ist teilbar durch 5, denn sie endet auf 5. Sie ist auch durch 3 teilbar: Die Quersumme ist 2 + 8 + 5 = 15.",
		points: [
			"Du nennst einen *Teiler*.",
			"Du begründest ihn mit einer *Regel*.",
		],
		plan: { n: 285 },
		topic: "Reihen ohne Rest",
		note: "Letzte Ziffer oder Quersumme ansehen.",
	},
	{
		id: "mu-4-primfaktoren",
		picture: treePicture,
		explore: {
			kind: "beats",
			calls: ["Durch 2 teilen", "Noch einmal durch 2", "Weiter zerlegen"],
			captions: [
				"Das ist die 60. Zerlegen wir sie!",
				"60 = 2 · 30. Die 2 ist fertig, die 30 noch nicht.",
				"30 = 2 · 15. Da hängt schon die nächste 2.",
				"15 = 3 · 5. Weiter geht es nicht.",
			],
		},
		finalLook: "3",
		hook: "In diesem Baum steckt die 60. Wie klein kannst du sie zerlegen?",
		found:
			"Am Ende hängen nur noch *Primzahlen* am Baum: 2, 2, 3 und 5.",
		pieces: [
			{
				title: "Was ist eine Primzahl?",
				text: "Eine *Primzahl* hat genau zwei Teiler: 1 und sich selbst. Die 1 hat nur einen Teiler, darum gehört sie nicht dazu.",
				lab: { n: 29 },
				chips: [
					[
						{ role: "first", text: "2" },
						{ role: "first", text: "3" },
						{ role: "first", text: "5" },
						{ role: "first", text: "7" },
						{ role: "first", text: "11" },
						{ role: "first", text: "13" },
					],
					[
						{ role: "first", text: "17" },
						{ role: "first", text: "19" },
						{ role: "first", text: "23" },
						{ role: "first", text: "29" },
					],
				],
			},
			{
				title: "So zerlegst du",
				text: "Teile immer wieder durch die *kleinste* Primzahl, die aufgeht. Hör auf, wenn nur noch Primzahlen übrig sind.",
				look: "3",
				chips: [
					[{ role: "first", text: "60 : 2 = 30" }],
					[{ role: "first", text: "30 : 2 = 15" }],
					[{ role: "first", text: "15 : 3 = 5" }],
				],
			},
			{
				title: "Kurz als Potenz",
				text: "Gleiche Faktoren schreibst du als *Potenz*. Das ist die *Primfaktorzerlegung*. Zu jeder Zahl gibt es *genau eine*, egal, wie du anfängst.",
				lab: { n: 100 },
				chips: [
					[{ role: "result", label: "richtig", text: "100 = 2² · 5²" }],
					[{ role: "warn", label: "noch nicht fertig", text: "100 = 4 · 25" }],
				],
			},
		],
		read: (v) =>
			isPrime(v.n)
				? `${v.n} hat genau zwei Teiler: 1 und ${v.n}.`
				: `${primeFactors(v.n).length} Primfaktoren: ${primeFactors(v.n).join(" · ")}.`,
		orders: [
			{
				hint: "Probiere von 99 abwärts. Welche Zahl hat nur ein Blatt?",
				done: "97 lässt sich nicht zerlegen. 98 und 99 schon.",
			},
			{
				hint: "Verdopple immer weiter: 2, 4, 8, 16 …",
				done: "128 = 2⁷: sieben Blätter mit der 2.",
			},
			{
				hint: "Nimm die drei kleinsten Primzahlen mal.",
				done: "30 = 2 · 3 · 5. Drei verschiedene Primfaktoren.",
			},
		],
		tip: "In der Primfaktorzerlegung stehen nur Primzahlen.",
		slips: [
			"4 und 9 kannst du noch zerlegen: 2 · 2 und 3 · 3.",
			"6 ist keine Primzahl: 6 = 2 · 3.",
		],
		job: "Pflanze deinen eigenen Zahlenbaum!",
		start: "Meine Zahl zerlege ich in …",
		sample:
			"Meine Zahl 84 zerlege ich in 2 · 42, dann in 2 · 2 · 21 und in 2 · 2 · 3 · 7. Alle vier sind Primzahlen.",
		points: [
			"Du zerlegst *Schritt für Schritt*.",
			"Am Ende stehen nur *Primzahlen*.",
		],
		plan: { n: 84 },
		topic: "Der Zahlenbaum",
		note: "Am Ende hängen nur Primzahlen.",
	},
	{
		id: "mu-5-zaehlprinzip",
		picture: wardrobePicture,
		explore: {
			kind: "beats",
			calls: ["Rotes T-Shirt", "Blaues T-Shirt", "Grünes T-Shirt"],
			captions: [
				"3 T-Shirts und 2 Hosen hängen im Schrank.",
				"Zum roten T-Shirt passen 2 Hosen: 2 Outfits.",
				"Mit dem blauen kommen 2 dazu: 4 Outfits.",
				"Mit dem grünen sind es 6 Outfits.",
			],
		},
		finalLook: "3",
		hook: "Wie viele verschiedene Outfits kann ich anziehen? Zähl mit!",
		found:
			"Zu *jedem* der 3 T-Shirts passen 2 Hosen: 3 · 2 = 6 Outfits.",
		pieces: [
			{
				title: "Der Baum zeigt alle Wege",
				text: "Im *Baumdiagramm* ist jede Stufe eine Entscheidung. Jeder Weg vom Start bis zum Ende ist *eine* Möglichkeit.",
				lab: { t: 3, h: 2, s: 1 },
				chips: [
					[
						{ role: "first", label: "T-Shirts", text: "3" },
						{ role: "second", label: "Hosen", text: "2" },
						{ role: "result", label: "Wege", text: "6" },
					],
				],
			},
			{
				title: "Schneller mit Malnehmen",
				text: "Das *Zählprinzip*: Passt jede Wahl zu jeder anderen, *multiplizierst* du die Anzahlen. Dann musst du den Baum nicht zeichnen.",
				lab: { t: 3, h: 2, s: 2 },
				chips: [
					[{ role: "first", text: "3 · 2 · 2" }],
					[{ role: "result", text: "12 Outfits" }],
				],
			},
			{
				title: "Wenn die Auswahl schrumpft",
				text: "Ida, Deniz und Mia laufen um die Wette. Für Platz 1 gibt es 3 Möglichkeiten, für Platz 2 *nur noch 2*, für Platz 3 noch 1.",
				look: "4",
				chips: [
					[{ role: "first", text: "3 · 2 · 1" }],
					[{ role: "result", text: "6 Reihenfolgen" }],
				],
			},
		],
		read: (v) =>
			`Zu jedem T-Shirt ${v.h === 1 ? "gehört 1 Hose" : `gehören ${v.h} Hosen`}, zu jeder Hose ${v.s === 1 ? "1 Paar" : `${v.s} Paar`} Schuhe.`,
		orders: [
			{
				hint: "T-Shirts 3, Hosen 2, Schuhe 2.",
				done: "3 · 2 · 2 = 12. Zähle die Punkte ganz rechts!",
			},
			{
				hint: "Stelle überall die größte Zahl ein.",
				done: "4 · 4 · 3 = 48 Outfits aus nur 11 Sachen!",
			},
			{
				hint: "6 = 3 · 2. Die 3 Paar Schuhe stehen fest. Was bleibt für T-Shirts mal Hosen?",
				done: "2 Kombinationen mal 3 Paar Schuhe sind 6.",
			},
		],
		tip: "Jedes Rädchen hat 10 Möglichkeiten. Rechne mal!",
		slips: [
			"10 + 10 + 10 zählt nur die Ziffern auf den Rädchen.",
			"10 · 10 reicht nur für zwei Rädchen.",
		],
		job: "Pack deinen Koffer! Wie viele Outfits hast du?",
		start: "Ich multipliziere …",
		sample:
			"Ich multipliziere 4 T-Shirts mit 2 Hosen und 2 Paar Schuhen. Das sind 4 · 2 · 2 = 16 Outfits. Jeder Weg im Baum ist eines davon.",
		points: [
			"Du nennst *alle* Entscheidungen.",
			"Du *multiplizierst* die Anzahlen.",
		],
		plan: { t: 4, h: 2, s: 2 },
		topic: "Was ziehe ich an?",
		note: "Anzahlen der Entscheidungen malnehmen.",
	},
	{
		id: "mu-6-vorzeichen",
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
					[{ role: "first", label: "verschieden", text: "(−3) · 4 = −12" }],
				],
			},
			{
				title: "Beim Teilen genauso",
				text: "Für *geteilt* gilt dieselbe Regel. Teilen kehrt das Malnehmen um: (−4) · 6 = −24.",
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
				hint: "Wähle „mal“ und stelle −4 und −5 ein.",
				done: "(−4) · (−5) = 20: gleiche Vorzeichen, also Plus.",
			},
			{
				hint: "Wähle „mal“ und stelle 6 und −7 ein.",
				done: "6 · (−7) = −42: verschiedene Vorzeichen, also Minus.",
			},
			{
				hint: "Wähle „geteilt“. a ist das Ergebnis −4, b ist der Divisor −3.",
				done: "12 : (−3) = −4: verschiedene Vorzeichen, also Minus.",
			},
		],
		tip: "Rechne 8 : 2. Sind die Vorzeichen gleich oder verschieden?",
		slips: [
			"Minus kommt nur bei verschiedenen Vorzeichen heraus. Hier sind beide gleich.",
			"16 ist 8 · 2. Hier wird aber geteilt.",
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
		id: "mu-7-rechenvorteile",
		picture: cratesPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "4 und 17", say: "68. Und jetzt noch mal 25? Das ist mühsam." },
				{ text: "4 und 25", say: "Genau 100! Und 100 · 17 siehst du sofort: 1.700." },
				{ text: "17 und 25", say: "425. Und dann noch mal 4? Das geht leichter." },
			],
		},
		finalLook: "2",
		hook: "Drei Faktoren, ein Produkt. Welche zwei nimmst du zuerst mal?",
		found:
			"Beim Malnehmen darfst du *vertauschen*. Such das Paar mit der *runden Zahl*!",
		pieces: [
			{
				title: "Vertauschen",
				text: "Bei einem Produkt ist die Reihenfolge egal. Das ist das *Kommutativgesetz*. Das Rechteck wird nur gedreht.",
				lab: { law: 0, a: 12, b: 5, c: 1 },
				chips: [[{ role: "first", text: "a · b = b · a" }]],
			},
			{
				title: "Anders zusammenfassen",
				text: "In einem reinen Produkt darfst du die Klammern verschieben. Das ist das *Assoziativgesetz*.",
				lab: { law: 1, a: 17, b: 4, c: 25 },
				chips: [
					[{ role: "first", text: "(a · b) · c = a · (b · c)" }],
					[{ role: "result", label: "geschickt", text: "17 · (4 · 25) = 1.700" }],
				],
			},
			{
				title: "Paare, die du kennen solltest",
				text: "Diese Paare ergeben *runde Zahlen*. Negative Zahlen nehmen beim Tauschen ihr Vorzeichen mit.",
				look: "2",
				chips: [
					[
						{ role: "result", text: "2 · 5 = 10" },
						{ role: "result", text: "4 · 25 = 100" },
						{ role: "result", text: "8 · 125 = 1.000" },
					],
					[{ role: "first", text: "(−5) · 13 · 2 = (−10) · 13 = −130" }],
				],
			},
			{
				title: "Vorsicht beim Teilen",
				text: "Bei einem *Quotienten* darfst du nicht vertauschen. 12 : 3 ist 4, aber 3 : 12 ist etwas anderes.",
				look: "4",
				chips: [[{ role: "warn", text: "12 : 3 ≠ 3 : 12" }]],
			},
		],
		read: (v) =>
			v.law
				? v.a * v.b === v.b * v.c
					? "Beide Wege führen zum selben Ergebnis."
					: `Oben zuerst ${whole(v.a * v.b)}, unten zuerst ${whole(v.b * v.c)}. Am Ende dasselbe.`
				: "Gedreht, aber beide Rechtecke sind gleich groß.",
		orders: [
			{
				hint: "Kommutativgesetz wählen, dann a = 25 und b = 4.",
				done: "25 · 4 = 4 · 25 = 100. Dieses Paar brauchst du oft.",
			},
			{
				hint: "Assoziativgesetz, a = 25, b = 4, c = 37.",
				done: "25 · 4 = 100 zuerst. Dann ist der Rest Kopfrechnen: 3.700.",
			},
			{
				hint: "25 · 4 = 100. Womit musst du 100 malnehmen, damit 1.000 herauskommt?",
				done: "25 · 4 · 10 = 1.000.",
			},
		],
		tip: "Welche zwei der drei Zahlen ergeben zusammen 100?",
		slips: [
			"25 · 19 ist 475. Mal 4 ergibt das 1.900, nicht 1.800.",
			"Aus Mal darf nicht Plus werden: Alle drei sind Faktoren.",
		],
		job: "Erfinde ein Produkt, das mit einem Trick leicht wird!",
		start: "Ich rechne zuerst …",
		sample:
			"Ich rechne zuerst 25 · 4 = 100. Dann ist 100 · 9 = 900 ganz leicht. Ich habe das Assoziativgesetz benutzt.",
		points: [
			"Du nennst das *Paar* mit der runden Zahl.",
			"Du nennst das *Rechengesetz*.",
		],
		plan: { law: 1, a: 25, b: 4, c: 9 },
		topic: "Kisten geschickt stapeln",
		note: "Runde Zahlen zuerst malnehmen.",
	},
	{
		id: "mu-8-potenzen",
		picture: pondPicture,
		explore: {
			kind: "slide",
			from: "Tag 0",
			to: "Tag 6",
			label: "Die Tage vergehen",
			stops: [
				"Eine einzige Seerose.",
				"Verdoppelt: 2.",
				"Wieder verdoppelt: 4.",
				"8. Der Teich sieht noch fast leer aus.",
				"16. Ein Viertel ist bedeckt.",
				"32. Die Hälfte ist bedeckt.",
				"64. Nur einen Tag später ist der Teich voll!",
			],
			goal: 6,
		},
		finalLook: "6",
		hook: "Die Seerosen verdoppeln sich jeden Tag. Wann ist der Teich voll?",
		found:
			"Nach 6 Tagen sind es 2 · 2 · 2 · 2 · 2 · 2 = 64. Kurz schreibst du *2⁶*.",
		pieces: [
			{
				title: "Basis und Exponent",
				text: "Eine *Potenz* ist ein Produkt aus gleichen Faktoren. Unten steht die *Basis*. Der *Exponent* zählt, wie oft sie vorkommt.",
				lab: { base: 2, exp: 5 },
				chips: [
					[{ role: "plain", text: "2 · 2 · 2 · 2 · 2 = 32" }],
					[
						{ role: "first", label: "Basis", text: "2" },
						{ role: "second", label: "Exponent", text: "5" },
						{ role: "result", label: "kurz", text: "2⁵" },
					],
				],
			},
			{
				title: "Kein Malnehmen!",
				text: "Der Exponent ist *kein Faktor*. 2³ heißt 2 · 2 · 2, nicht 2 · 3.",
				lab: { base: 2, exp: 3 },
				chips: [
					[{ role: "result", label: "richtig", text: "2³ = 8" }],
					[{ role: "warn", label: "falsch", text: "2 · 3 = 6" }],
				],
			},
			{
				title: "Negative Basis",
				text: "Bei *geradem* Exponenten ist der Wert positiv, bei *ungeradem* negativ. Je zwei Minuszeichen ergeben Plus.",
				lab: { base: -2, exp: 5 },
				chips: [
					[{ role: "result", label: "gerade", text: "(−3)⁴ = 81" }],
					[{ role: "first", label: "ungerade", text: "(−2)⁵ = −32" }],
				],
			},
			{
				title: "Auf die Klammer kommt es an",
				text: "Nur *mit Klammer* gehört das Minus zur Basis. Ohne Klammer rechnest du erst die Potenz und setzt dann das Minus.",
				lab: { base: -3, exp: 2 },
				chips: [
					[{ role: "result", label: "mit Klammer", text: "(−3)² = 9" }],
					[{ role: "warn", label: "ohne", text: "−3² = −9" }],
				],
			},
		],
		read: (v) =>
			v.exp === 1
				? "Nur ein Faktor: Die Zahl bleibt, wie sie ist."
				: v.base < 0
					? `${v.exp} negative Faktoren, eine ${v.exp % 2 ? "ungerade" : "gerade"} Anzahl: Der Wert ist ${v.exp % 2 ? "negativ" : "positiv"}.`
					: `Der Faktor ${v.base} kommt ${v.exp}-mal vor.`,
		orders: [
			{
				hint: "Basis −2, Exponent 3.",
				done: "(−2) · (−2) · (−2) = −8: drei Minuszeichen, also negativ.",
			},
			{
				hint: "4 · 4 = 16, und 2 · 2 · 2 · 2 = 16. Nimm davon die negative Basis.",
				done: "16 ist positiv, weil der Exponent gerade ist.",
			},
			{
				hint: "Basis 10. Eine Million hat sechs Nullen.",
				done: "10⁶ = 1.000.000: sechsmal der Faktor 10.",
			},
		],
		tip: "Zähle die negativen Faktoren: gerade oder ungerade?",
		slips: [
			"Vier Minuszeichen heben sich paarweise auf. Der Wert ist positiv.",
			"−8 wäre (−2) · 4 oder (−2)³. Der Exponent ist aber 4.",
		],
		job: "Bau deine eigene Potenz mit negativer Basis!",
		start: "Meine Potenz bedeutet …",
		sample:
			"Meine Potenz (−5)³ bedeutet (−5) · (−5) · (−5) = −125. Die Basis ist −5, der Exponent ist 3. Drei ist ungerade, also ist der Wert negativ.",
		points: [
			"Du nennst *Basis* und *Exponent*.",
			"Du begründest das *Vorzeichen*.",
		],
		plan: { base: -5, exp: 3 },
		topic: "Der Teich, der plötzlich voll ist",
		note: "Der Exponent zählt die Faktoren.",
	},
	{
		id: "mu-9-quadratzahlen",
		picture: squarePicture,
		explore: {
			kind: "slide",
			from: "klein",
			to: "groß",
			label: "Den Platz vergrößern",
			stops: [
				"Eine einzige Platte.",
				"2 Reihen zu je 2 Platten: 4.",
				"3 Reihen zu je 3 Platten: 9.",
				"4 · 4 = 16 Platten.",
				"5 · 5 = 25 Platten. Immer ein Quadrat!",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Unser Marktplatz soll quadratisch werden. Wie viele Platten braucht er?",
		found:
			"1, 4, 9, 16, 25: Das sind *Quadratzahlen*. Für 5 · 5 schreibst du kurz *5²*.",
		pieces: [
			{
				title: "Eine Zahl mal sich selbst",
				text: "Eine *Quadratzahl* ist das Produkt einer Zahl mit sich selbst. Ein Quadrat aus 7 mal 7 Platten hat 7² = 49 Platten.",
				lab: { base: 7, exp: 2 },
				chips: [[{ role: "rule", text: "n² = n · n" }]],
			},
			{
				title: "Die Reihe bis 400",
				text: "Lerne sie *auswendig*, du brauchst sie ständig. Bis 10² kennst du sie vom Einmaleins.",
				lab: { base: 20, exp: 2 },
				chips: [
					[
						{ role: "first", label: "11²", text: "121" },
						{ role: "first", label: "12²", text: "144" },
						{ role: "first", label: "13²", text: "169" },
						{ role: "first", label: "14²", text: "196" },
						{ role: "first", label: "15²", text: "225" },
					],
					[
						{ role: "second", label: "16²", text: "256" },
						{ role: "second", label: "17²", text: "289" },
						{ role: "second", label: "18²", text: "324" },
						{ role: "second", label: "19²", text: "361" },
						{ role: "second", label: "20²", text: "400" },
					],
				],
			},
			{
				title: "Rückwärts: Wie lang ist die Seite?",
				text: "Ein quadratischer Platz ist 196 m² groß. Such die Zahl, die *mal sich selbst* 196 ergibt: Die Seite ist 14 m lang.",
				lab: { base: 14, exp: 2 },
				chips: [
					[
						{ role: "first", label: "Fläche", text: "196 m²" },
						{ role: "result", label: "Seite", text: "14 m" },
					],
				],
			},
			{
				title: "Negative Zahlen im Quadrat",
				text: "Zwei negative Faktoren ergeben *Plus*. Darum ist (−6)² genauso groß wie 6².",
				lab: { base: -6, exp: 2 },
				chips: [
					[
						{ role: "first", text: "6² = 36" },
						{ role: "second", text: "(−6)² = 36" },
					],
				],
			},
		],
		read: (v) =>
			v.exp !== 2
				? "Für eine Quadratzahl muss der Exponent 2 sein."
				: v.base < 0
					? `(${whole(v.base)}) · (${whole(v.base)}): Minus mal Minus ist Plus.`
					: `${v.base} · ${v.base}: ${v.base ? "ein Quadrat aus Platten" : "keine einzige Platte"}.`,
		orders: [
			{
				hint: "Exponent 2, Basis 13.",
				done: "13 · 13 = 169.",
			},
			{
				hint: "Welche Zahl mal sich selbst ist 400?",
				done: "20 · 20 = 400. Das ist 20².",
			},
			{
				hint: "7 · 7 = 49. Nimm die Gegenzahl von 7.",
				done: "(−7) · (−7) = 49: Minus mal Minus ist Plus.",
			},
		],
		tip: "Geh die Reihe durch: 15², 16², 17² …",
		slips: [
			"280 liegt zwischen 16² = 256 und 17² = 289.",
			"299 liegt zwischen 17² = 289 und 18² = 324.",
		],
		job: "Pflastere deinen eigenen Platz!",
		start: "Mein Platz braucht …",
		sample:
			"Mein Platz braucht 12² = 12 · 12 = 144 Platten. Eine Seite ist 12 Platten lang.",
		points: [
			"Du schreibst *hoch 2*.",
			"Du nennst die *Quadratzahl*.",
		],
		plan: { base: 12, exp: 2 },
		topic: "Der quadratische Marktplatz",
		note: "n² ist n mal n.",
	},
	{
		id: "mu-10-zehnerpotenzen",
		picture: zoomPicture,
		explore: {
			kind: "slide",
			from: "Fußballplatz",
			to: "Erde",
			label: "Weiter weg fliegen",
			stops: [
				"10² m = 100 m: ungefähr ein Fußballplatz.",
				"10³ m = 1.000 m: ein ganzes Stadtviertel.",
				"10⁴ m = 10.000 m: unsere ganze Stadt.",
				"10⁵ m = 100.000 m: Städte sind nur noch Flecken.",
				"10⁶ m = 1.000.000 m: ein ganzes Land.",
				"10⁷ m = 10.000.000 m: ungefähr so breit ist die Erde.",
			],
			goal: 5,
		},
		finalLook: "5",
		hook: "Flieg mit mir nach oben! Wie weit reicht der Blick?",
		found:
			"Jeder Schritt macht die Strecke *10-mal* so lang. Der Exponent zählt die *Nullen*.",
		pieces: [
			{
				title: "Eine 1 mit Nullen",
				text: "Die Stufenzahlen sind *Zehnerpotenzen*. Der Exponent sagt, wie viele Nullen hinter der 1 stehen.",
				lab: { a: 1, n: 6 },
				chips: [
					[
						{ role: "first", label: "Tausend", text: "10³" },
						{ role: "second", label: "Million", text: "10⁶" },
						{ role: "result", label: "Milliarde", text: "10⁹" },
					],
				],
			},
			{
				title: "Große Zahlen kurz",
				text: "Zähle die Nullen am Ende und schreibe sie als *Zehnerpotenz*. So kannst du riesige Zahlen kurz schreiben.",
				lab: { a: 35, n: 4 },
				chips: [
					[{ role: "first", text: "350.000 = 35 · 10.000" }],
					[{ role: "result", text: "350.000 = 35 · 10⁴" }],
				],
			},
			{
				title: "Wann lohnt sich das?",
				text: "Bei *vielen Nullen*: Die Sonne ist etwa 150.000.000 km weit weg. Für 30 wäre es umständlich.",
				lab: { a: 15, n: 7 },
				chips: [
					[{ role: "result", label: "zur Sonne", text: "15 · 10⁷ km" }],
					[{ role: "warn", label: "umständlich", text: "3 · 10¹" }],
				],
			},
			{
				title: "Verdoppeln, immer wieder",
				text: "Eine Kolonie mit 5 Zellen *verdoppelt* sich 6-mal. Du rechnest 5 · 2 · 2 · 2 · 2 · 2 · 2. So wird aus wenig schnell viel.",
				look: "6",
				chips: [
					[{ role: "rule", label: "n-mal verdoppeln", text: "Anfang · 2ⁿ" }],
					[{ role: "result", label: "10-mal", text: "2¹⁰ = 1.024" }],
				],
			},
		],
		read: (v) =>
			`Hinter der ${v.a} ${v.n === 1 ? "steht eine Null" : `stehen ${v.n} Nullen`}.`,
		orders: [
			{
				hint: "Vorne 13, Exponent 6.",
				done: "13.000.000: So viele Menschen leben ungefähr in Bayern.",
			},
			{
				hint: "Vorne 8, Exponent 9. Neun Nullen sind Milliarden.",
				done: "8 · 10⁹ sind 8 Milliarden Menschen.",
			},
			{
				hint: "Vorne 15, Exponent 7.",
				done: "150.000.000 km bis zur Sonne. So viele Nullen verzählt man leicht.",
			},
		],
		tip: "Wie viele Nullen stehen hinter der 6?",
		slips: [
			"6 · 10⁵ hat nur fünf Nullen: 600.000.",
			"60 · 10⁶ sind 60 Millionen. Das ist zehnmal zu viel.",
		],
		job: "Schreib eine riesige Zahl ganz kurz!",
		start: "Der Exponent in meiner Zahl …",
		sample:
			"Der Exponent in meiner Zahl 4 · 10⁸ zählt acht Nullen. Ausgeschrieben sind das 400.000.000, also 400 Millionen.",
		points: [
			"Du sagst, was der *Exponent* zählt.",
			"Du nennst die *ausgeschriebene* Zahl.",
		],
		plan: { a: 4, n: 8 },
		topic: "Vom Fußballplatz zur Erde",
		note: "Der Exponent zählt die Nullen.",
	},
];
