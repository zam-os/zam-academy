import {
	armPicture,
	goatPicture,
	harbourPicture,
	notchPicture,
	roadPicture,
	tentPicture,
	treasurePicture,
} from "../scenes/s3";
import type { StudioLesson } from "../types";

export const S3: StudioLesson[] = [
	{
		id: "ge-1-grundbegriffe",
		picture: harbourPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "der Steg", say: "Der Steg beginnt bei A und endet bei B. Das ist eine Strecke.", at: [435, 268, 34, 250] },
				{ text: "der Lichtstrahl", say: "Er beginnt in der Lampe und geht immer weiter. Das ist eine Halbgerade.", at: [110, 78, 52, 52] },
				{ text: "die Schiene", say: "Stell dir vor, sie hört nirgends auf. Das ist eine Gerade.", at: [400, 368, 30, 380] },
			],
		},
		finalLook: "2",
		hook: "Tippe an: Welche Linie hört auf, welche nicht?",
		found:
			"Eine Linie kann *zwei Enden* haben, *einen Anfang* oder *gar keins* von beiden.",
		pieces: [
			{
				title: "Die Strecke",
				text: "Sie hat *zwei Endpunkte* und eine Länge. Sie ist die kürzeste Verbindung von A und B. Zwei Klammern zeigen: Hier ist auf beiden Seiten Schluss.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "Strecke", text: "[AB]" },
						{ role: "result", label: "ihre Länge", text: "|AB| = 5 cm" },
					],
				],
			},
			{
				title: "Die Halbgerade",
				text: "Sie hat *einen Anfangspunkt* und läuft über B hinaus ohne Ende. Darum gibt es nur eine Klammer. Sie heißt auch Strahl.",
				look: "2",
				chips: [[{ role: "second", label: "Halbgerade", text: "[AB" }]],
			},
			{
				title: "Die Gerade",
				text: "Sie hat *keinen Endpunkt* und läuft in beide Richtungen ohne Ende. Du kannst nur einen Teil zeichnen und keine Länge messen.",
				look: "3",
				chips: [
					[
						{ role: "rule", label: "Gerade", text: "AB" },
						{ role: "rule", label: "oder kurz", text: "g" },
					],
				],
			},
		],
		read: (v) =>
			[
				"Zwei Klammern, zwei Endpunkte.",
				"Eine Klammer: Bei A ist der Anfang.",
				"Keine Klammer: Nirgends ist Schluss.",
			][v.kind],
		orders: [
			{
				hint: "Wähle „Strecke“ und ziehe die Punkte, bis 5 cm dasteht. Am leichtesten waagrecht.",
				done: "5 Kästchen lang: Das kannst du messen, weil es zwei Endpunkte gibt.",
			},
			{
				hint: "Wähle „Halbgerade“. B liegt rechts von A auf gleicher Höhe.",
				done: "Sie beginnt in A und läuft nach rechts ohne Ende.",
			},
			{
				hint: "Wähle „Gerade“ und lege A und B genau übereinander.",
				done: "Senkrecht nach oben und unten: Sie hat kein Ende.",
			},
		],
		tip: "Denk an den Lichtstrahl des Leuchtturms.",
		slips: [
			"Die Strecke ist der Steg: Sie hat zwei Endpunkte.",
			"Die Gerade läuft in beide Richtungen und hat gar keinen Anfang.",
		],
		job: "Zeichne eine Linie auf deinen Bauplan!",
		start: "Meine Linie heißt …",
		sample:
			"Meine Linie heißt [AB] und ist eine Strecke. Sie hat zwei Endpunkte. Darum kann ich ihre Länge messen: 6 cm.",
		points: [
			"Du nennst *Art und Schreibweise*.",
			"Du sagst, wie viele *Endpunkte* sie hat.",
		],
		plan: { kind: 0, ax: 1, ay: 2, bx: 7, by: 2 },
		topic: "Steg, Lichtstrahl, Schiene",
		note: "Klammern zeigen, wo die Linie endet.",
	},
	{
		id: "ge-2-lagebeziehungen",
		picture: roadPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "schräg nach links", say: "7 m. Du bist lange auf der Straße.", at: [150, 66, 34, 60] },
				{ text: "gerade hinüber", say: "5 m: der kürzeste Weg! Er steht senkrecht zur Straße.", at: [400, 66, 34, 60] },
				{ text: "schräg nach rechts", say: "6 m. Kürzer, aber noch nicht am kürzesten.", at: [620, 66, 34, 60] },
			],
		},
		finalLook: "2",
		hook: "Ich will über die Straße. Welcher Weg ist der kürzeste?",
		found:
			"Der kürzeste Weg geht *senkrecht* hinüber. Seine Länge heißt *Abstand*.",
		pieces: [
			{
				title: "Parallel oder nicht",
				text: "*Parallele* Geraden haben überall den gleichen Abstand, wie zwei Schienen. Alle anderen Geraden auf dem Blatt schneiden sich in einem Punkt.",
				lab: { angle: 0, d: 3, p: 0 },
				chips: [
					[
						{ role: "first", label: "parallel", text: "g ∥ h" },
					],
				],
			},
			{
				title: "Senkrecht",
				text: "Schneiden sich zwei Geraden im *rechten Winkel*, stehen sie *senkrecht* aufeinander. Du erkennst es an der Ecke mit dem Punkt.",
				lab: { angle: 90, d: 3, p: 0 },
				chips: [
					[{ role: "second", label: "senkrecht", text: "g ⊥ h" }],
				],
			},
			{
				title: "Der Abstand",
				text: "Der *Abstand* eines Punktes von einer Geraden ist die kürzeste Verbindung. Miss ihn immer *senkrecht* zur Geraden.",
				lab: { angle: 0, d: 4, p: 2 },
				chips: [
					[
						{ role: "result", label: "Abstand von P", text: "2 cm" },
						{ role: "plain", label: "P liegt auf g", text: "P ∈ g" },
					],
				],
			},
		],
		read: (v) =>
			`${v.angle === 0 ? "Überall gleicher Abstand: parallel." : v.angle === 90 ? "Rechter Winkel: senkrecht." : "g und h schneiden sich in einem Punkt."}${v.p === 0 ? " P liegt auf g." : ""}`,
		orders: [
			{
				hint: "Drehe h, bis sie waagrecht liegt (0°). Dann stelle 3 cm Abstand ein.",
				done: "g ∥ h: überall 3 cm Abstand.",
			},
			{
				hint: "Drehe h ganz nach oben, auf 90°.",
				done: "g ⊥ h: Die Ecke mit dem Punkt zeigt den rechten Winkel.",
			},
			{
				hint: "Ziehe P nach unten, bis der Abstand 0 ist.",
				done: "P liegt auf g. Der Abstand ist 0 cm.",
			},
		],
		tip: "Denk an den kürzesten Weg über die Straße.",
		slips: [
			"Schräge Wege sind länger. Und jeder misst dann etwas anderes.",
			"Parallel zur Geraden kommst du nie bei ihr an.",
		],
		job: "Leg zwei Straßen auf deinen Plan!",
		start: "Meine Geraden g und h …",
		sample:
			"Meine Geraden g und h sind parallel. Sie haben überall 4 cm Abstand. Den Abstand messe ich senkrecht, weil das der kürzeste Weg ist.",
		points: [
			"Du sagst, wie *g und h* liegen.",
			"Du erklärst, wie man den *Abstand* misst.",
		],
		plan: { angle: 0, d: 4, p: 2 },
		topic: "Der kürzeste Weg",
		note: "Abstand misst du senkrecht.",
	},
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
		id: "ge-koordinaten-erster-quadrant",
		picture: treasurePicture,
		explore: {
			kind: "beats",
			calls: ["3 nach rechts", "5 nach oben"],
			captions: [
				"Auf dem Zettel steht (3 | 5). Du startest in der Ecke O.",
				"Zuerst 3 nach rechts.",
				"Dann 5 nach oben. Gefunden!",
			],
		},
		finalLook: "2",
		hook: "Der Schatz liegt bei (3 | 5). Geh los!",
		found:
			"Zwei Zahlen genügen für jeden Ort: *erst rechts, dann hoch*.",
		pieces: [
			{
				title: "Der Ursprung",
				text: "Die beiden *Achsen* treffen sich im *Ursprung* O. Dort startest du immer. Er hat die Koordinaten (0 | 0).",
				look: "0",
				chips: [[{ role: "rule", label: "Ursprung", text: "O(0 | 0)" }]],
			},
			{
				title: "Erst rechts, dann hoch",
				text: "Bei P(3 | 5) ist 3 der *Rechtswert* und 5 der *Hochwert*. (5 | 3) wäre ein anderer Ort!",
				look: "2",
				chips: [
					[
						{ role: "first", label: "Rechtswert", text: "3" },
						{ role: "second", label: "Hochwert", text: "5" },
						{ role: "result", text: "P(3 | 5)" },
					],
				],
			},
			{
				title: "Punkte auf den Achsen",
				text: "Gehst du *gar nicht* nach rechts, bleibst du auf der Hochachse. Dann ist der Rechtswert 0.",
				lab: { x: 0, y: 4 },
				chips: [
					[
						{ role: "result", label: "auf der Hochachse", text: "(0 | 4)" },
					],
				],
			},
		],
		read: (v) =>
			v.x || v.y
				? `Vom Ursprung ${v.x} nach rechts, dann ${v.y} nach oben.`
				: "P liegt im Ursprung.",
		orders: [
			{
				hint: "Erst 3 nach rechts, dann 5 nach oben.",
				done: "P(3 | 5): Rechtswert 3, Hochwert 5.",
			},
			{
				hint: "Auf der Hochachse gehst du gar nicht nach rechts.",
				done: "P(0 | 4): Der Rechtswert ist 0.",
			},
			{
				hint: "Der Ursprung ist da, wo sich die Achsen treffen.",
				done: "P(0 | 0): Hier beginnt jeder Weg.",
			},
		],
		tip: "Die erste Zahl geht nach rechts.",
		slips: [
			"Das wäre der Punkt (5 | 2). Die Reihenfolge zählt!",
			"Links und unten gibt es auf unserem Plan nicht.",
		],
		job: "Versteck deinen eigenen Schatz!",
		start: "Mein Schatz liegt bei …",
		sample:
			"Mein Schatz liegt bei (6 | 2). Vom Ursprung gehst du 6 Schritte nach rechts und dann 2 nach oben.",
		points: [
			"Du nennst *beide Koordinaten*.",
			"Du beschreibst den *Weg* vom Ursprung.",
		],
		plan: { x: 6, y: 2 },
		topic: "Die Schatzkarte",
		note: "Erst rechts, dann hoch.",
	},
	{
		id: "ge-winkel-bis-180",
		picture: armPicture,
		explore: {
			kind: "lab",
			start: { a: 30 },
			only: ["a"],
			goal: (v) => v.a > 90,
		},
		finalLook: "0",
		hook: "Zieh den Kranarm auf, weiter als eine Ecke!",
		found:
			"Je weiter der Arm aufgeht, desto größer ist der *Winkel*. Ab 90° heißt er stumpf.",
		pieces: [
			{
				title: "Was ist ein Winkel?",
				text: "Zwei *Schenkel* treffen sich im *Scheitel*. Der Winkel misst in Grad (°), wie weit sie offen sind. Wie lang die Schenkel sind, ist egal.",
				lab: { a: 60 },
				chips: [
					[
						{ role: "plain", label: "Punkt", text: "Scheitel" },
						{ role: "plain", label: "zwei Linien", text: "Schenkel" },
						{ role: "result", label: "Öffnung", text: "60°" },
					],
				],
			},
			{
				title: "Vier Namen",
				text: "Unter 90° ist der Winkel *spitz*, bei 90° ein *rechter* Winkel. Bis 180° ist er *stumpf*, bei genau 180° *gestreckt*.",
				lab: { a: 135 },
				chips: [
					[
						{ role: "first", label: "unter 90°", text: "spitz" },
						{ role: "result", label: "90°", text: "recht" },
					],
					[
						{ role: "second", label: "bis 180°", text: "stumpf" },
						{ role: "rule", label: "180°", text: "gestreckt" },
					],
				],
			},
			{
				title: "Die richtige Skala",
				text: "Lege das Geodreieck mit der Mitte auf den Scheitel. Lies die Skala ab, die am *ersten Schenkel mit 0° beginnt*. Schätze vorher: spitz oder stumpf?",
				lab: { a: 120 },
				chips: [
					[
						{ role: "result", label: "richtig", text: "120°" },
						{ role: "warn", label: "falsche Skala", text: "60°" },
					],
				],
			},
		],
		read: (v) =>
			v.a < 90
				? `Spitz: Bis zum rechten Winkel fehlen ${90 - v.a}°.`
				: v.a === 90
					? "Ein rechter Winkel, wie die Ecke eines Hefts."
					: v.a < 180
						? "Stumpf: größer als 90°, kleiner als 180°."
						: "Gestreckt: Beide Schenkel bilden eine gerade Linie.",
		orders: [
			{
				hint: "45° ist die Hälfte von einem rechten Winkel.",
				done: "45°: genau die Hälfte von 90°.",
			},
			{
				hint: "Stell den Arm ganz senkrecht.",
				done: "90°: ein rechter Winkel.",
			},
			{
				hint: "90° und noch einmal 45° weiter.",
				done: "135°: ein stumpfer Winkel.",
			},
		],
		tip: "Ist 135° größer oder kleiner als 90°?",
		slips: [
			"Spitze Winkel sind kleiner als 90°.",
			"Ein rechter Winkel hat genau 90°.",
		],
		job: "Stell deinen eigenen Kranarm ein!",
		start: "Mein Winkel ist …",
		sample:
			"Mein Winkel ist 110° groß. Das ist ein stumpfer Winkel, denn er liegt zwischen 90° und 180°.",
		points: [
			"Du nennst die *Größe* in Grad.",
			"Du sagst, *wie der Winkel heißt* und warum.",
		],
		plan: { a: 110 },
		topic: "Der Arm des Krans",
		note: "Der Winkel misst die Öffnung.",
	},
	{
		id: "ge-umfang-dreieck",
		picture: tentPicture,
		explore: {
			kind: "beats",
			calls: ["Unten entlang", "Rechts hinauf", "Links hinunter"],
			captions: [
				"Ein Modell für das Sonnensegel. Drei Seiten: 6 cm, 4 cm und 50 mm.",
				"Unten: 6 cm.",
				"Dazu 4 cm: 10 cm.",
				"50 mm sind 5 cm. Zusammen 15 cm.",
			],
		},
		finalLook: "3",
		hook: "Das Sonnensegel bekommt eine Lichterkette. Wie lang?",
		found:
			"Erst alles in *dieselbe Einheit*, dann die *drei Seiten* addieren.",
		pieces: [
			{
				title: "Drei Seiten",
				text: "Der Umfang ist die Länge des *ganzen Randes*. Beim Dreieck addierst du alle *drei Seiten*.",
				lab: { base: 4, side: 7 },
				chips: [
					[{ role: "result", label: "Umfang", text: "7 + 7 + 4 = 18 cm" }],
				],
			},
			{
				title: "Erst die Einheit",
				text: "50 mm und 4 cm darfst du nicht einfach addieren. Rechne zuerst alles in *dieselbe Einheit* um.",
				look: "3",
				chips: [
					[{ role: "warn", label: "falsch", text: "6 + 4 + 50 = 60" }],
					[{ role: "result", label: "richtig", text: "6 + 4 + 5 = 15 cm" }],
				],
			},
			{
				title: "Nur der äußere Rand",
				text: "Liegen mehrere Teile aneinander, zählt nur der *äußere Rand*. Kanten im Inneren gehören nicht zum Umfang.",
				lab: { base: 6, side: 7 },
				chips: [
					[
						{ role: "result", label: "zählt", text: "außen" },
						{ role: "warn", label: "zählt nicht", text: "innen" },
					],
				],
			},
		],
		read: (v) =>
			v.base === v.side
				? "Alle drei Seiten sind gleich lang: ein gleichseitiges Dreieck."
				: `Zwei Seiten sind gleich lang: je ${v.side} cm.`,
		orders: [
			{
				hint: "Die Basis ist unten. Stell sie auf 2 und die Seiten auf 6.",
				done: "6 + 6 + 2 = 14 cm: ein schmales, hohes Zelt.",
			},
			{
				hint: "Basis 6, schräge Seiten 7.",
				done: "7 + 7 + 6 = 20 cm.",
			},
			{
				hint: "Gleichseitig heißt: Alle drei Seiten sind gleich lang.",
				done: "8 + 8 + 8 = 24 cm.",
			},
		],
		tip: "Rechne die 50 mm zuerst in cm um.",
		slips: [
			"57 kommt heraus, wenn du mm und cm mischst.",
			"cm² gehört zu Flächen. Ein Rand ist eine Länge.",
		],
		job: "Bau dein eigenes Zelt!",
		start: "Meine Lichterkette ist …",
		sample:
			"Meine Lichterkette ist 26 cm lang. Ich addiere alle drei Seiten: 9 + 9 + 8 = 26 cm. Alle sind in cm angegeben.",
		points: [
			"Du nennst *alle drei Seiten*.",
			"Du nennst den Umfang *mit Einheit*.",
		],
		plan: { base: 8, side: 9 },
		topic: "Lichter am Sonnensegel",
		note: "Drei Seiten, eine Einheit.",
	},
];
