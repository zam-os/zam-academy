import { balancePicture, bedPicture } from "../scenes/s7";
import type { StudioLesson } from "../types";

export const S7: StudioLesson[] = [
	{
		id: "gl-zahlenraetsel",
		picture: balancePicture,
		explore: {
			kind: "beats",
			calls: ["Auf jeder Seite 7 wegnehmen", "Kiste öffnen", "Probe machen"],
			captions: [
				"In der Kiste sind Kugeln. Kiste und 7 Kugeln wiegen so viel wie 19 Kugeln.",
				"Auf beiden Seiten 7 weg: Die Waage bleibt gerade.",
				"In der Kiste sind 12 Kugeln.",
				"Probe: 12 + 7 = 19. Stimmt!",
			],
		},
		finalLook: "3",
		hook: "Wie viele Kugeln sind in der Kiste? Nicht hineinschauen!",
		found:
			"Eine *Gleichung* ist wie eine Waage: Beide Seiten sind gleich viel wert.",
		pieces: [
			{
				title: "x ist die gesuchte Zahl",
				text: "Der Buchstabe *x* steht für eine Zahl, die du noch nicht kennst. Die *Lösung* macht beide Seiten gleich.",
				look: "0",
				chips: [
					[
						{ role: "rule", label: "gesucht", text: "x" },
						{ role: "plain", label: "Gleichung", text: "x + 7 = 19" },
						{ role: "result", label: "Lösung", text: "x = 12" },
					],
				],
			},
			{
				title: "Weg 1: geordnet probieren",
				text: "Schreib deine Versuche der Reihe nach auf. Ist das Ergebnis *zu klein*, nimm eine *größere* Zahl.",
				lab: { x: 6, a: 3, mode: 1 },
				chips: [
					[
						{ role: "warn", text: "3 · 6 = 18" },
						{ role: "warn", text: "3 · 7 = 21" },
						{ role: "result", text: "3 · 8 = 24" },
					],
				],
			},
			{
				title: "Weg 2: rückwärts",
				text: "Nimm die *Umkehraufgabe*: Zu plus gehört minus, zu mal gehört geteilt. *Setze die Zahl ein* und prüfe, ob beide Seiten gleich sind.",
				look: "3",
				chips: [
					[
						{ role: "first", text: "19 − 7 = 12" },
						{ role: "second", text: "24 : 3 = 8" },
					],
				],
			},
		],
		read: (v) => {
			const value = v.mode ? v.a * v.x : v.x + v.a;
			return value === 24
				? "Beide Seiten sind gleich: Du hast die Lösung!"
				: value > 24
					? "Links ist zu viel. Nimm für x eine kleinere Zahl."
					: "Links ist zu wenig. Nimm für x eine größere Zahl.";
		},
		orders: [
			{
				hint: "Wähle x + a und a = 7. Dann rechne 24 − 7.",
				done: "x = 17, denn 17 + 7 = 24.",
			},
			{
				hint: "Wähle a · x und a = 3. Dann rechne 24 : 3.",
				done: "x = 8, denn 3 · 8 = 24.",
			},
			{
				hint: "Wähle a · x und a = 6. Dann rechne 24 : 6.",
				done: "x = 4, denn 6 · 4 = 24.",
			},
		],
		tip: "Rechne rückwärts: Was machst du mit der 8?",
		slips: [
			"31 bekommst du mit 23 + 8. Setze es ein: 31 + 8 ist nicht 23.",
			"8 + 8 sind 16, nicht 23.",
		],
		job: "Pack deine eigene Rätselkiste!",
		start: "Meine Gleichung heißt …",
		sample:
			"Meine Gleichung heißt x + 9 = 24. Ich rechne rückwärts: 24 − 9 = 15. Probe: 15 + 9 = 24.",
		points: [
			"Du nennst *Gleichung und Lösung*.",
			"Du machst die *Probe*.",
		],
		plan: { x: 15, a: 9, mode: 0 },
		topic: "Die Kiste auf der Waage",
		note: "Beide Seiten müssen gleich sein.",
	},
	{
		id: "gl-rechteck-rueckwaerts",
		picture: bedPicture,
		explore: {
			kind: "slide",
			from: "leer",
			to: "voll",
			label: "Reihen pflanzen",
			stops: [
				"Das Beet soll 24 m² groß werden. Es ist 6 m lang. Wie breit?",
				"Eine Reihe: 6 m². Das ist zu wenig.",
				"Zwei Reihen: 12 m².",
				"Drei Reihen: 18 m². Fast!",
				"Vier Reihen: 24 m². Das Beet ist 4 m breit!",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Wie breit wird unser Beet? Pflanze Reihe für Reihe!",
		found:
			"24 m² und 6 m Länge ergeben 4 m Breite: *24 : 6 = 4*.",
		pieces: [
			{
				title: "Die Fläche ist bekannt",
				text: "Zum Berechnen der Fläche rechnest du mal. Rückwärts *teilst du die Fläche durch die bekannte Seite*.",
				look: "4",
				chips: [
					[{ role: "first", label: "vorwärts", text: "6 · 4 = 24 m²" }],
					[{ role: "result", label: "rückwärts", text: "24 : 6 = 4 m" }],
				],
			},
			{
				title: "Der Umfang ist bekannt",
				text: "Erst *halbieren*: Das ist Länge plus Breite. Dann die bekannte Seite *abziehen*.",
				lab: { a: 6, b: 4 },
				chips: [
					[{ role: "plain", label: "halb herum", text: "20 : 2 = 10 cm" }],
					[{ role: "result", label: "Breite", text: "10 − 6 = 4 cm" }],
				],
			},
			{
				title: "Ein Quadrat",
				text: "Welche Zahl ergibt *mit sich selbst* 25? Probiere: 4 · 4 = 16 ist zu klein, 5 · 5 = 25 passt.",
				lab: { a: 5, b: 5 },
				chips: [
					[
						{ role: "warn", text: "4 · 4 = 16" },
						{ role: "result", text: "5 · 5 = 25" },
					],
				],
			},
		],
		read: (v) =>
			`Rückwärts: ${v.a * v.b} : ${v.a} = ${v.b}. Und ${v.a + v.b} − ${v.a} = ${v.b}.`,
		orders: [
			{
				hint: "Länge 6. Rechne 24 : 6.",
				done: "24 : 6 = 4 cm.",
			},
			{
				hint: "Länge 8. Halbiere 22 und ziehe 8 ab.",
				done: "11 − 8 = 3 cm.",
			},
			{
				hint: "Welche Zahl mal sich selbst ist 25?",
				done: "5 · 5 = 25: Jede Seite ist 5 cm lang.",
			},
		],
		tip: "7 mal wie viel ist 35?",
		slips: [
			"35 − 7 = 28. Zur Fläche gehört aber mal, also rückwärts geteilt.",
			"Die Zahl stimmt. Aber eine Seite ist eine Länge.",
		],
		job: "Leg dein eigenes Beet an!",
		start: "Ich kenne die Fläche …",
		sample:
			"Ich kenne die Fläche 72 cm² und die Länge 9 cm. Ich teile 72 : 9 = 8. Das Beet ist 8 cm breit. Probe: 9 · 8 = 72.",
		points: [
			"Du sagst, *was du kennst*.",
			"Du rechnest *rückwärts* und machst die Probe.",
		],
		plan: { a: 9, b: 8 },
		topic: "Das Beet im Gewächshaus",
		note: "Fläche durch Länge ergibt Breite.",
	},
];
