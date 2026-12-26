import { circleLine, twoCircles } from "../../models";
import { whole } from "../scenes/ink";
import {
	harbourPicture,
	horizonPicture,
	quarterPicture,
	ringsPicture,
	roadPicture,
} from "../scenes/s2";
import type { StudioLesson } from "../types";

export const S2: StudioLesson[] = [
	{
		id: "ge-1-koordinaten",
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
				text: "Die *x-Achse* liegt waagrecht, die *y-Achse* steht senkrecht darauf. Sie treffen sich im *Ursprung* und teilen die Ebene in vier *Quadranten*.",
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
				title: "Die Ecken eines Rechtecks",
				text: "Hier genügen zwei Ecken. B hat das *x von C* und das *y von A*. Bei D ist es umgekehrt.",
				lab: { ax: 1, ay: 1, bx: 5, by: 4 },
				chips: [
					[{ role: "first", label: "gegeben", text: "A(1|1), C(5|4)" }],
					[{ role: "result", label: "daraus folgt", text: "B(5|1), D(1|4)" }],
				],
			},
		],
		read: (v) =>
			`Zu C: ${v.bx ? `${Math.abs(v.bx)} nach ${v.bx < 0 ? "links" : "rechts"}` : "nicht zur Seite"}, ${v.by ? `${Math.abs(v.by)} nach ${v.by < 0 ? "unten" : "oben"}` : "nicht hoch"}. D ist (${whole(v.ax)}|${whole(v.by)}).`,
		orders: [
			{
				hint: "Punkt A: 4 nach links, 2 nach unten.",
				done: "A(−4|−2): Zwei Minuszeichen heißen links und unten.",
			},
			{
				hint: "Beim Ursprung sind beide Koordinaten 0.",
				done: "C(0|0): Hier schneiden sich die beiden Achsen.",
			},
			{
				hint: "Breite und Höhe sollen beide 4 sein.",
				done: "4 breit und 4 hoch: ein Quadrat.",
			},
		],
		tip: "Geh los: erst 3 nach links, dann 4 nach oben.",
		slips: [
			"Rechts wäre x = 3. Das Minus vor der 3 schickt dich nach links.",
			"Unten wäre y = −4. Die 4 hat aber kein Minus.",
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
	{
		id: "ge-2-schreibweisen",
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
				text: "Sie hat *zwei Endpunkte* und eine Länge. Die zwei Klammern zeigen: Hier ist auf beiden Seiten Schluss.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "Strecke", text: "[AB]" },
						{ role: "result", label: "Endpunkte", text: "2" },
					],
				],
			},
			{
				title: "Die Halbgerade",
				text: "Sie hat *einen Anfangspunkt* und läuft über B hinaus ohne Ende. Darum gibt es nur eine Klammer.",
				look: "2",
				chips: [
					[
						{ role: "second", label: "Halbgerade", text: "[AB" },
						{ role: "result", label: "Endpunkte", text: "1" },
					],
				],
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
			{
				title: "Der Kreis",
				text: "Alle Punkte auf dem Kreis sind *gleich weit* vom Mittelpunkt M entfernt. Dieser Abstand ist der *Radius* r. Der *Durchmesser* d ist doppelt so lang.",
				look: "4",
				chips: [
					[{ role: "first", label: "Kreis um M mit Radius 3 cm", text: "k(M; 3 cm)" }],
					[
						{ role: "result", label: "2 cm von M", text: "innerhalb" },
						{ role: "warn", label: "5 cm von M", text: "außerhalb" },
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
				hint: "Wähle „Strecke“. A und B auf gleicher Höhe, 5 Kästchen auseinander.",
				done: "5 cm lang: Messen kannst du nur, weil es zwei Endpunkte gibt.",
			},
			{
				hint: "Wähle „Halbgerade“. B liegt genau über A.",
				done: "Sie beginnt in A und läuft nach oben ohne Ende.",
			},
			{
				hint: "Wähle „Gerade“. A ganz links unten, B vier nach rechts und vier nach oben.",
				done: "Die Gerade AB läuft schräg durch das Netz und hat kein Ende.",
			},
		],
		tip: "Zähle die Klammern. Jede steht für einen Endpunkt.",
		slips: [
			"Die Strecke hätte zwei Klammern: [PQ].",
			"Die Gerade hätte gar keine Klammer: PQ.",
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
		id: "ge-3-lot-abstand",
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
				text: "Schneiden sich zwei Geraden im *rechten Winkel*, stehen sie *senkrecht* aufeinander. Dafür gibt es ein eigenes Zeichen.",
				lab: { angle: 90, d: 3, p: 0 },
				chips: [
					[{ role: "second", label: "senkrecht", text: "g ⊥ h" }],
				],
			},
			{
				title: "Lot und Abstand",
				text: "Die Senkrechte von P auf g heißt *Lot*. Die Länge des Lots ist der *Abstand*. Jeder schräge Weg ist länger.",
				lab: { angle: 0, d: 2, p: -4 },
				chips: [
					[
						{ role: "result", label: "g ist die x-Achse, P(3|−4)", text: "Abstand 4" },
						{ role: "plain", label: "P liegt auf g", text: "Abstand 0" },
					],
				],
			},
		],
		read: (v) =>
			`${v.angle === 0 ? "Überall gleicher Abstand: parallel." : v.angle === 90 ? "Rechter Winkel: senkrecht." : "g und h schneiden sich in einem Punkt."}${v.p === 0 ? " P liegt auf g." : ""}`,
		orders: [
			{
				hint: "Drehe h ganz nach oben, auf 90°.",
				done: "g ⊥ h: Die Ecke mit dem Punkt zeigt den rechten Winkel.",
			},
			{
				hint: "Drehe h, bis sie waagrecht liegt (0°). Dann stelle 4 cm Abstand ein.",
				done: "g ∥ h: überall 4 cm Abstand.",
			},
			{
				hint: "Ziehe P nach unten, bis der Abstand 0 ist.",
				done: "P liegt auf g. Der Abstand ist 0 cm.",
			},
		],
		tip: "Denk an den kürzesten Weg über die Straße.",
		slips: [
			"Eine längste Verbindung gibt es nicht: Schräg geht es immer noch länger.",
			"Eine Gerade hat keine Länge. Sie hört nirgends auf.",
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
		id: "ge-4-kreis-gerade",
		picture: horizonPicture,
		explore: {
			kind: "slide",
			from: "Nachmittag",
			to: "Abend",
			label: "Die Sonne geht unter",
			stops: [
				"Die Sonne steht über dem Horizont: kein gemeinsamer Punkt.",
				"Sie berührt den Horizont in genau einem Punkt.",
				"Sie taucht ein: Der Horizont schneidet sie in zwei Punkten.",
			],
			goal: 2,
		},
		finalLook: "2",
		hook: "Schieb die Sonne zum Horizont! In wie vielen Punkten treffen sich beide?",
		found:
			"Eine Gerade und ein Kreis haben *keinen, einen oder zwei* Punkte gemeinsam. Mehr geht nicht.",
		pieces: [
			{
				title: "Drei Namen",
				text: "Geht die Gerade am Kreis vorbei, ist sie eine *Passante*. Berührt sie ihn, ist sie eine *Tangente*. Schneidet sie ihn, ist sie eine *Sekante*.",
				look: "1",
				chips: [
					[
						{ role: "plain", label: "0 Punkte", text: "Passante" },
						{ role: "first", label: "1 Punkt", text: "Tangente" },
						{ role: "second", label: "2 Punkte", text: "Sekante" },
					],
				],
			},
			{
				title: "Abstand und Radius",
				text: "Miss den *Abstand d* vom Mittelpunkt zur Geraden. Vergleiche ihn mit dem *Radius r*.",
				lab: { r: 2, d: 3 },
				chips: [
					[
						{ role: "plain", label: "Passante", text: "d > r" },
						{ role: "first", label: "Tangente", text: "d = r" },
						{ role: "second", label: "Sekante", text: "d < r" },
					],
				],
			},
			{
				title: "Die Tangente zeichnen",
				text: "Im Berührpunkt steht die Tangente *senkrecht auf dem Radius*. Lege dort das Geodreieck an.",
				lab: { r: 3, d: 3 },
				chips: [
					[{ role: "rule", label: "im Berührpunkt", text: "Tangente ⊥ Radius" }],
				],
			},
		],
		read: (v) =>
			({
				Passante: `${v.d} ist größer als ${v.r}: Die Gerade geht vorbei.`,
				Tangente: `Beide sind ${v.d} cm: Die Gerade berührt den Kreis.`,
				Sekante: `${v.d} ist kleiner als ${v.r}: Die Gerade schneidet den Kreis.`,
			})[circleLine(v.d, v.r)],
		orders: [
			{
				hint: "Stelle den Radius auf 2 cm. Der Abstand muss genauso groß sein.",
				done: "d = r: genau ein gemeinsamer Punkt.",
			},
			{
				hint: "Durch den Mittelpunkt heißt: Der Abstand ist 0.",
				done: "Eine Sekante durch M. Im Kreis ist sie so lang wie der Durchmesser.",
			},
			{
				hint: "Stelle den Radius auf 1 cm und schiebe die Gerade weiter weg.",
				done: "d > r: Es gibt keinen gemeinsamen Punkt.",
			},
		],
		tip: "Vergleiche: Abstand 4 cm, Radius 4 cm.",
		slips: [
			"Für eine Sekante müsste der Abstand kleiner als 4 cm sein.",
			"Für eine Passante müsste der Abstand größer als 4 cm sein.",
		],
		job: "Leg eine Gerade an deinen Kreis!",
		start: "Meine Gerade ist eine …",
		sample:
			"Meine Gerade ist eine Sekante. Ihr Abstand vom Mittelpunkt ist 1 cm, der Radius ist 3 cm. Weil der Abstand kleiner ist, gibt es zwei Schnittpunkte.",
		points: [
			"Du nennst den *Namen* der Geraden.",
			"Du vergleichst *Abstand und Radius*.",
		],
		plan: { r: 3, d: 1 },
		topic: "Die Sonne am Horizont",
		note: "Abstand und Radius vergleichen.",
	},
	{
		id: "ge-5-zwei-kreise",
		picture: ringsPicture,
		explore: {
			kind: "slide",
			from: "Plumps!",
			to: "später",
			label: "Die Ringe wachsen",
			stops: [
				"Zwei Steine sind ins Wasser gefallen. Die Ringe sind noch klein.",
				"Die Ringe wachsen. Noch treffen sie sich nicht.",
				"Jetzt berühren sie sich in genau einem Punkt.",
				"Sie schneiden sich in zwei Punkten.",
			],
			goal: 3,
		},
		finalLook: "3",
		hook: "Lass die Ringe wachsen! Wann treffen sie sich?",
		found:
			"Sie berühren sich, wenn *beide Radien zusammen* so lang sind wie der Abstand der Steine.",
		pieces: [
			{
				title: "Weit weg oder ganz nah",
				text: "Vergleiche den *Abstand d* der Mittelpunkte mit *r + s*. Ist d größer, liegen die Kreise außerhalb voneinander.",
				lab: { r: 3, s: 2, d: 7 },
				chips: [
					[
						{ role: "plain", label: "außerhalb", text: "d > r + s" },
						{ role: "first", label: "7 cm und 5 cm", text: "7 > 3 + 2" },
					],
				],
			},
			{
				title: "Von außen berühren",
				text: "Sind d und r + s *gleich*, berühren sich die Kreise von außen. Es gibt genau *einen* gemeinsamen Punkt.",
				look: "2",
				chips: [
					[{ role: "first", label: "1 Punkt", text: "d = r + s" }],
				],
			},
			{
				title: "Von innen berühren",
				text: "Ist d so groß wie der *Unterschied der Radien*, berühren sie sich von innen. Ist d noch kleiner, liegt ein Kreis ganz im anderen.",
				lab: { r: 4, s: 2, d: 2 },
				chips: [
					[
						{ role: "first", label: "1 Punkt", text: "2 = 4 − 2" },
						{ role: "plain", label: "ineinander", text: "1 < 4 − 2" },
					],
				],
			},
			{
				title: "Dazwischen schneiden sie sich",
				text: "Rechne *Unterschied und Summe* der Radien aus. Liegt d dazwischen, gibt es *zwei Schnittpunkte*.",
				lab: { r: 4, s: 3, d: 2 },
				chips: [
					[
						{ role: "plain", label: "Unterschied", text: "4 − 3 = 1" },
						{ role: "plain", label: "Summe", text: "4 + 3 = 7" },
					],
					[{ role: "second", label: "2 Punkte", text: "1 < 2 < 7" }],
				],
			},
		],
		read: (v) => {
			const [sum, gap] = [v.r + v.s, Math.abs(v.r - v.s)];
			return twoCircles(v.d, v.r, v.s) === "schneiden sich"
				? `Der Abstand ${v.d} liegt zwischen ${gap} und ${sum}.`
				: v.d > sum
					? `Der Abstand ${v.d} ist größer als ${sum}.`
					: v.d === sum
						? `Der Abstand ist genau ${sum}, so groß wie die Summe.`
						: v.d === gap && v.d > 0
							? `Der Abstand ist genau ${gap}, so groß wie der Unterschied.`
							: v.d
								? `Der Abstand ${v.d} ist kleiner als der Unterschied ${gap}.`
								: "Beide Kreise haben denselben Mittelpunkt.";
		},
		orders: [
			{
				hint: "Radien 3 cm und 2 cm. Der Abstand muss so groß sein wie die Summe.",
				done: "3 + 2 = 5: Die Kreise berühren sich von außen.",
			},
			{
				hint: "Der Abstand muss kleiner sein als die Summe der Radien, aber nicht zu klein.",
				done: "Zwei Schnittpunkte: Der Abstand liegt zwischen Unterschied und Summe.",
			},
			{
				hint: "Mach einen Kreis größer als den anderen. Stelle als Abstand den Unterschied ein.",
				done: "Der kleine Kreis liegt innen und berührt den großen in einem Punkt.",
			},
		],
		tip: "Wie lang sind beide Radien zusammen?",
		slips: [
			"Zum Schneiden müsste der Abstand kleiner als 7 cm sein.",
			"Dafür müsste der Abstand größer als 7 cm sein.",
		],
		job: "Leg zwei Kreise auf deinen Plan!",
		start: "Meine beiden Kreise …",
		sample:
			"Meine beiden Kreise schneiden sich. Die Radien sind 4 cm und 3 cm. Der Abstand ist 5 cm. Er liegt zwischen dem Unterschied 1 cm und der Summe 7 cm.",
		points: [
			"Du sagst, wie die *Kreise liegen*.",
			"Du vergleichst *Abstand und Radien*.",
		],
		plan: { r: 4, s: 3, d: 5 },
		topic: "Ringe im Wasser",
		note: "Abstand mit beiden Radien vergleichen.",
	},
];
