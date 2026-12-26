import { angleKind, quadrilateral, sideKind, validTriangle } from "../../models";
import { whole } from "../scenes/ink";
import { harbourPicture, roadPicture } from "../scenes/s3";
import {
	fountainPicture,
	framePicture,
	kitePicture,
	quarterPicture,
} from "../scenes/s3b";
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
					[
						{ role: "plain", label: "B liegt auf [AC]", text: "3 cm + 4 cm = 7 cm" },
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
				text: "Schneiden sich zwei Geraden im *rechten Winkel*, stehen sie *senkrecht* aufeinander. Steht k senkrecht auf g, dann auch auf jeder Parallelen zu g.",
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
						{ role: "plain", label: "liegt auf g", text: "P ∈ g" },
						{ role: "plain", label: "liegt nicht auf g", text: "P ∉ g" },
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
		id: "ge-3-kreis",
		picture: fountainPicture,
		explore: {
			kind: "beats",
			calls: ["Seil festbinden", "Halb herumgehen", "Ganz herumgehen"],
			captions: [
				"Hier soll ein runder Brunnen hin. M ist die Mitte.",
				"Ein Seil von 3 m, an M festgebunden.",
				"Ida geht mit gespanntem Seil um M herum.",
				"Fertig! Der Rand ist überall 3 m von M entfernt.",
			],
		},
		finalLook: "3",
		hook: "Wie wird der Brunnen genau rund? Ich habe ein Seil!",
		found:
			"Alle Punkte am Rand haben denselben *Abstand von M*. So entsteht ein Kreis.",
		pieces: [
			{
				title: "Radius und Durchmesser",
				text: "Der *Radius* r geht von der Mitte M zum Rand. Der *Durchmesser* d geht durch M von Rand zu Rand. Er ist doppelt so lang.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "Radius", text: "r = 3 m" },
						{ role: "result", label: "Durchmesser", text: "d = 2 · r = 6 m" },
					],
				],
			},
			{
				title: "Linie, Fläche, Tortenstück",
				text: "Der Rand heißt *Kreislinie*, das Innere *Kreisfläche*. Ein *Kreissektor* ist ein Tortenstück: zwei Radien und ein Stück Kreislinie.",
				lab: { r: 4, sector: 90, p: 0 },
				chips: [
					[
						{ role: "first", label: "ganzer Kreis", text: "360°" },
						{ role: "second", label: "4 gleiche Sektoren", text: "360° : 4 = 90°" },
					],
				],
			},
			{
				title: "Drinnen oder draußen?",
				text: "Vergleiche den Abstand von M mit dem Radius. Ist er *kleiner*, liegt der Punkt innerhalb. Ist er *größer*, liegt er außerhalb.",
				lab: { r: 3, sector: 0, p: 4 },
				chips: [
					[{ role: "warn", label: "r = 3 cm, Abstand 4 cm", text: "außerhalb" }],
				],
			},
		],
		read: (v) =>
			`Der Abstand von P ist ${v.p < v.r ? "kleiner als der" : v.p > v.r ? "größer als der" : "gleich dem"} Radius. Der Sektor hat ${v.sector}°.`,
		orders: [
			{
				hint: "Der Radius ist die Hälfte von 8 cm.",
				done: "r = 4 cm, also d = 2 · 4 cm = 8 cm.",
			},
			{
				hint: "Ein Viertel von 360° einstellen.",
				done: "360° : 4 = 90°. Das ist ein Viertelkreis.",
			},
			{
				hint: "Radius 3 cm, und P auch 3 cm von M entfernt.",
				done: "Abstand gleich Radius: P liegt auf der Kreislinie.",
			},
		],
		tip: "Der Durchmesser geht über die Mitte hinweg. Wie weit ist es nur bis zur Mitte?",
		slips: [
			"20 cm wäre das Doppelte. Der Radius ist aber die Hälfte.",
			"10 cm ist der ganze Weg von Rand zu Rand.",
		],
		job: "Plane deinen eigenen Brunnen!",
		start: "Mein Brunnen hat den Radius …",
		sample:
			"Mein Brunnen hat den Radius 5 cm auf dem Plan. Der Durchmesser ist doppelt so lang: 10 cm. Punkt P liegt innerhalb, denn er ist nur 3 cm von M entfernt.",
		points: [
			"Du nennst *Radius und Durchmesser*.",
			"Du sagst, wo *P* liegt und warum.",
		],
		plan: { r: 5, sector: 120, p: 3 },
		topic: "Der runde Brunnen",
		note: "Überall gleich weit von M.",
	},
	{
		id: "ge-4-dreiecke",
		picture: framePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "Rahmen mit 4 Latten", say: "Er kippt! Die Schrauben drehen sich, die Form ändert sich.", at: [240, 250, 100, 100] },
				{ text: "Rahmen mit 3 Latten", say: "Er hält! Drei Seiten legen die Form ganz fest.", at: [620, 260, 90, 100] },
			],
		},
		finalLook: "2",
		hook: "Wind kommt auf! Welcher Rahmen bleibt stehen?",
		found:
			"Ein *Dreieck* kann nicht kippen. Darum stecken Dreiecke in Dächern, Brücken und Kränen.",
		pieces: [
			{
				title: "Nach den Seiten benennen",
				text: "Zähle die gleich langen Seiten: Bei *gleichseitig* sind es drei, bei *gleichschenklig* mindestens zwei. Sind alle verschieden, heißt es *unregelmäßig*.",
				lab: { a: 5, b: 5, c: 5 },
				chips: [
					[
						{ role: "first", label: "5, 5, 5 cm", text: "gleichseitig" },
						{ role: "first", label: "4, 4, 6 cm", text: "gleichschenklig" },
					],
				],
			},
			{
				title: "Nach den Winkeln benennen",
				text: "Der *größte Winkel* entscheidet: unter 90° *spitzwinklig*, genau 90° *rechtwinklig*, über 90° *stumpfwinklig*.",
				lab: { a: 3, b: 3, c: 5 },
				chips: [
					[
						{ role: "second", label: "unter 90°", text: "spitz" },
						{ role: "second", label: "genau 90°", text: "recht" },
						{ role: "second", label: "über 90°", text: "stumpf" },
					],
				],
			},
			{
				title: "Zwei Namen für ein Dreieck",
				text: "Jedes Dreieck bekommt einen Namen nach den *Seiten* und einen nach den *Winkeln*. Nimm immer den genauesten. Falte oder spanne eins am Geobrett!",
				lab: { a: 3, b: 4, c: 5 },
				chips: [
					[{ role: "plain", text: "3 cm, 4 cm, 5 cm" }],
					[{ role: "result", text: "unregelmäßig und rechtwinklig" }],
				],
			},
		],
		read: (v) =>
			validTriangle(v.a, v.b, v.c)
				? `Das Dreieck ist ${sideKind(v.a, v.b, v.c)} und ${angleKind(v.a, v.b, v.c)}.`
				: "Die zwei kürzeren Seiten müssen zusammen länger sein als die dritte.",
		orders: [
			{
				hint: "Alle drei Regler auf 5 cm.",
				done: "Drei gleiche Seiten: gleichseitig. Alle Winkel sind gleich groß.",
			},
			{
				hint: "Verteile 3, 4 und 5 auf die drei Seiten.",
				done: "3, 4, 5: Zwischen den kurzen Seiten liegt ein rechter Winkel.",
			},
			{
				hint: "Zwei kurze gleiche Seiten und eine lange. Zum Beispiel 3, 3 und 5.",
				done: "Zwei gleiche Seiten, dazwischen ein stumpfer Winkel.",
			},
		],
		tip: "Zähle, wie viele Seiten gleich lang sind.",
		slips: [
			"Dafür müssten alle drei Seiten gleich lang sein.",
			"Unregelmäßig heißt: keine zwei Seiten sind gleich.",
		],
		job: "Bau ein Dach aus drei Latten!",
		start: "Mein Dreieck ist …",
		sample:
			"Mein Dreieck ist gleichschenklig, denn zwei Seiten sind 5 cm lang. Es ist auch spitzwinklig: Alle Winkel sind kleiner als 90°.",
		points: [
			"Du nennst den Namen nach den *Seiten*.",
			"Du nennst den Namen nach den *Winkeln*.",
		],
		plan: { a: 5, b: 5, c: 6 },
		topic: "Der Rahmen, der hält",
		note: "Ein Name für Seiten, einer für Winkel.",
	},
	{
		id: "ge-5-vierecke",
		picture: kitePicture,
		explore: {
			kind: "finds",
			spots: [
				{ id: "fenster", x: 171, y: 225, r: 46, w: 46, label: "Fenster mit vier gleichen Seiten und vier rechten Winkeln", ask: "Quadrat:", answer: "das Fenster. Vier gleiche Seiten, vier rechte Winkel." },
				{ id: "tuer", x: 305, y: 262, r: 74, w: 40, label: "Hohe Tür mit vier rechten Winkeln", ask: "Rechteck:", answer: "die Tür. Vier rechte Winkel." },
				{ id: "schild", x: 520, y: 182, r: 60, w: 54, label: "Gelbes Schild, das auf der Spitze steht", ask: "Raute:", answer: "das Schild. Vier gleich lange Seiten." },
				{ id: "dach", x: 240, y: 108, r: 42, w: 150, label: "Dach, oben kürzer als unten", ask: "Trapez:", answer: "das Dach. Oben und unten sind parallel." },
				{ id: "drachen", x: 700, y: 88, r: 64, w: 48, label: "Roter Drachen am Himmel", ask: "Drachenviereck:", answer: "der Drachen. Zwei Paare gleicher Nachbarseiten." },
			],
		},
		finalLook: "0 fenster tuer schild dach drachen",
		hook: "In dieser Straße stecken fünf besondere Vierecke. Findest du alle?",
		found:
			"Jedes Viereck hat einen Namen. Er verrät, was an *Seiten und Winkeln* besonders ist.",
		pieces: [
			{
				title: "Rechte Winkel",
				text: "Das *Rechteck* hat vier rechte Winkel. Sind auch alle Seiten gleich lang, ist es ein *Quadrat*. Darum ist jedes Quadrat auch ein Rechteck.",
				lab: { w: 4, h: 4, s: 0, t: 0 },
				chips: [
					[
						{ role: "result", label: "stimmt", text: "Quadrat → Rechteck" },
						{ role: "warn", label: "stimmt nicht", text: "Rechteck → Quadrat" },
					],
				],
			},
			{
				title: "Schief geschoben",
				text: "Beim *Parallelogramm* sind die Seiten gegenüber parallel und gleich lang. Sind alle vier gleich lang, ist es eine *Raute*.",
				lab: { w: 5, h: 4, s: 3, t: 0 },
				chips: [
					[
						{ role: "first", text: "Parallelogramm" },
						{ role: "second", label: "4 gleiche Seiten", text: "Raute" },
					],
				],
			},
			{
				title: "Nur ein Paar",
				text: "Ein *Trapez* hat mindestens ein Paar paralleler Seiten. Beim *Drachenviereck* sind je zwei Nachbarseiten gleich lang. Spanne beide am Geobrett!",
				lab: { w: 7, h: 3, s: 0, t: 2 },
				chips: [
					[
						{ role: "first", label: "ein Paar parallel", text: "Trapez" },
						{ role: "second", label: "Nachbarseiten gleich", text: "Drachen" },
					],
				],
			},
			{
				title: "Der genaueste Name",
				text: "Eine Figur kann mehrere Namen tragen. Nimm den, der *am meisten* verrät. Jede Figur in der Reihe ist auch alles, was danach kommt.",
				look: "0 fenster tuer schild dach drachen",
				chips: [
					[
						{ role: "result", text: "Quadrat" },
						{ role: "first", text: "Rechteck" },
					],
					[
						{ role: "second", text: "Parallelogramm" },
						{ role: "rule", text: "Trapez" },
					],
				],
			},
		],
		read: (v) => {
			const { name } = quadrilateral(v.w, v.h, v.s, v.t);
			return {
				Quadrat: "Vier gleiche Seiten und vier rechte Winkel: ein Quadrat.",
				Rechteck: "Vier rechte Winkel, aber nicht alle Seiten gleich: ein Rechteck.",
				Raute: "Vier gleiche Seiten ohne rechte Winkel: eine Raute.",
				Parallelogramm: "Gegenüberliegende Seiten sind parallel: ein Parallelogramm.",
			}[name] ?? `Nur ein Paar paralleler Seiten: ein ${name === "Trapez" ? "" : "gleichschenkliges "}Trapez.`;
		},
		orders: [
			{
				hint: "Nicht verschieben, oben nicht kürzen. Grundseite und Höhe gleich groß.",
				done: "Quadrat: vier gleiche Seiten, vier rechte Winkel.",
			},
			{
				hint: "Ziehe die Ecke D zur Seite. Die obere Seite bleibt gleich lang.",
				done: "Parallelogramm: Die Seiten gegenüber sind parallel.",
			},
			{
				hint: "Grundseite 5, Höhe 4, Verschieben 3.",
				done: "Raute: Alle vier Seiten sind 5 cm lang.",
			},
		],
		tip: "Was braucht ein Rechteck? Hat das Quadrat das auch?",
		slips: [
			"Ein Rechteck kann verschieden lange Seiten haben. Dann ist es kein Quadrat.",
			"Eine Raute hat oft keine rechten Winkel, wie das Schild.",
		],
		job: "Entwirf dein eigenes Fenster!",
		start: "Mein Viereck heißt …",
		sample:
			"Mein Viereck heißt Parallelogramm. Die Seiten gegenüber sind parallel und gleich lang. Es hat keine rechten Winkel, darum ist es kein Rechteck.",
		points: [
			"Du nennst den *genauesten Namen*.",
			"Du begründest mit *Seiten oder Winkeln*.",
		],
		plan: { w: 6, h: 4, s: 2, t: 0 },
		topic: "Vierecke in der Straße",
		note: "Seiten und Winkel geben den Namen.",
	},
	{
		id: "ge-6-koordinatensystem",
		picture: quarterPicture,
		explore: {
			kind: "beats",
			calls: ["3 nach links", "4 nach unten"],
			captions: [
				"Auf dem Zettel steht (−3|−4). Du startest in der Mitte.",
				"Die erste Zahl ist −3: Geh 3 nach links.",
				"Die zweite Zahl ist −4: Geh 4 nach unten. Gefunden!",
			],
		},
		finalLook: "2",
		hook: "Der Schatz liegt bei (−3|−4). Wohin musst du gehen?",
		found:
			"*Erst x, dann y.* Ein Minus heißt: nach links oder nach unten.",
		pieces: [
			{
				title: "Zwei Achsen",
				text: "Die *x-Achse* liegt waagrecht, die *y-Achse* steht senkrecht darauf. Sie treffen sich im *Ursprung*.",
				look: "0",
				chips: [[{ role: "rule", label: "Ursprung", text: "O(0|0)" }]],
			},
			{
				title: "Erst x, dann y",
				text: "Die erste Zahl sagt, wie weit du nach *rechts* gehst, die zweite, wie weit nach *oben*. Bei Minus gehst du nach links oder unten.",
				lab: { ax: 3, ay: -2, bx: -3, by: 4 },
				chips: [
					[
						{ role: "first", label: "x-Koordinate", text: "3" },
						{ role: "second", label: "y-Koordinate", text: "−2" },
						{ role: "result", text: "A(3|−2)" },
					],
				],
			},
			{
				title: "Punkte auf den Achsen",
				text: "Ist x = 0, gehst du weder nach rechts noch nach links. Der Punkt liegt auf der *y-Achse*. Bei y = 0 liegt er auf der *x-Achse*.",
				lab: { ax: 0, ay: 4, bx: -5, by: 0 },
				chips: [
					[
						{ role: "first", label: "auf der y-Achse", text: "A(0|4)" },
						{ role: "second", label: "auf der x-Achse", text: "C(−5|0)" },
					],
				],
			},
			{
				title: "Aus Punkten werden Figuren",
				text: "Verbinde die Punkte der Reihe nach. Beim Rechteck hat D das *x von A* und das *y von C*.",
				lab: { ax: 1, ay: 1, bx: 5, by: 4 },
				chips: [
					[{ role: "first", text: "A(1|1), B(5|1), C(5|4)" }],
					[{ role: "result", text: "D(1|4)" }],
				],
			},
		],
		read: (v) =>
			`Zu C: ${v.bx ? `${Math.abs(v.bx)} nach ${v.bx < 0 ? "links" : "rechts"}` : "nicht zur Seite"}, ${v.by ? `${Math.abs(v.by)} nach ${v.by < 0 ? "unten" : "oben"}` : "nicht hoch"}. D ist (${whole(v.ax)}|${whole(v.by)}).`,
		orders: [
			{
				hint: "Punkt A: 2 nach rechts, 3 nach oben.",
				done: "A(2|3): erst x = 2, dann y = 3.",
			},
			{
				hint: "Punkt C: nicht zur Seite, nur 4 nach unten.",
				done: "C(0|−4) liegt auf der y-Achse, weil x = 0 ist.",
			},
			{
				hint: "Breite und Höhe sollen beide 4 sein.",
				done: "4 breit und 4 hoch: ein Quadrat.",
			},
		],
		tip: "x = 0 heißt: weder nach rechts noch nach links.",
		slips: [
			"Auf der x-Achse wäre die zweite Zahl 0, also (4|0).",
			"Im Ursprung sind beide Zahlen 0.",
		],
		job: "Versteck zwei Schätze auf dem Plan!",
		start: "Mein Schatz A liegt bei …",
		sample:
			"Mein Schatz A liegt bei (−4|3). Vom Ursprung gehst du 4 nach links und 3 nach oben. Schatz C liegt bei (2|−1), also rechts unten.",
		points: [
			"Du nennst *beide Koordinaten*.",
			"Du beschreibst den *Weg* vom Ursprung.",
		],
		plan: { ax: -4, ay: 3, bx: 2, by: -1 },
		topic: "Der Schatz links unten",
		note: "Erst x, dann y.",
	},
];
