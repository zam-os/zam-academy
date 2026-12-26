import { seemingRatio } from "../../lab/data";
import { posterPicture, sortPicture, surveyPicture } from "../scenes/s6";
import type { StudioLesson } from "../types";

const ratio = (value: number): string =>
	new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 }).format(value);

export const S6: StudioLesson[] = [
	{
		id: "da-1-diagramme",
		picture: surveyPicture,
		explore: {
			kind: "beats",
			calls: ["Striche machen", "In Zahlen schreiben", "Säulen bauen"],
			captions: [
				"Beispiel: 16 Kinder sagen, welches Fach sie am liebsten mögen.",
				"Für jede Antwort ein Strich. Der fünfte geht quer.",
				"Dieselben Daten in einer Tabelle: 5, 3 und 8.",
				"Und als Säulen. Jetzt siehst du sofort: Musik gewinnt!",
			],
		},
		finalLook: "3",
		hook: "Alle rufen durcheinander! Wie behalten wir den Überblick?",
		found:
			"Strichliste, Tabelle und Säulen zeigen *dieselben Daten*.",
		pieces: [
			{
				title: "Bündel zu fünf",
				text: "In der *Strichliste* geht jeder fünfte Strich quer. So zählst du schnell: zwei Bündel und drei Striche sind 13.",
				look: "1",
				chips: [
					[{ role: "result", text: "5 + 5 + 3 = 13" }],
				],
			},
			{
				title: "Dieselben Daten als Tabelle",
				text: "In der *Tabelle* stehen die Anzahlen als Zahlen. Die Summe sagt dir, wie viele Kinder geantwortet haben.",
				look: "2",
				chips: [
					[
						{ role: "first", label: "Sport", text: "5" },
						{ role: "second", label: "Kunst", text: "3" },
						{ role: "rule", label: "Musik", text: "8" },
						{ role: "result", label: "Summe", text: "16" },
					],
				],
			},
			{
				title: "Säulen und Balken",
				text: "*Säulen* stehen, *Balken* liegen. Lies zuerst die Beschriftung und die *Einteilung* der Achse, dann die Höhe.",
				look: "3",
				chips: [
					[{ role: "rule", label: "hier", text: "ein Teilstrich = 2 Kinder" }],
				],
			},
		],
		read: (v, r) => `Zusammen sind es ${r.summe ?? v.a + v.b + v.c + v.d + v.e} Stimmen.`,
		orders: [
			{
				hint: "Wähle „Säulendiagramm“ und ziehe jede Säule auf die richtige Höhe.",
				done: "Dieselben Zahlen, jetzt als Säulen.",
			},
			{
				hint: "30 Stimmen für 5 Fächer: Wie viele bekommt jedes?",
				done: "5 · 6 = 30: überall ein Bündel und ein Strich.",
			},
			{
				hint: "Wähle „Balkendiagramm“. Sport bekommt 10, alle anderen weniger.",
				done: "Der längste Balken gehört Sport.",
			},
		],
		tip: "Ein Bündel hat fünf Striche.",
		slips: [
			"5 wäre die Zahl der Bündel und Striche. Ein Bündel zählt aber fünf.",
			"Für 23 bräuchtest du vier Bündel und drei Striche.",
		],
		job: "Mach dein eigenes Umfragebild!",
		start: "In meinem Diagramm …",
		sample:
			"In meinem Diagramm hat Sport die meisten Stimmen, nämlich 9. Mathe hat 6, das sind 3 weniger. Zusammen sind es 27 Stimmen.",
		points: [
			"Du sagst, *was am häufigsten* ist.",
			"Du nennst mindestens *zwei Zahlen*.",
		],
		plan: { type: 1, a: 9, b: 4, c: 5, d: 6, e: 3 },
		topic: "Die Umfrage",
		note: "Ein Strich für jede Antwort.",
	},
	{
		id: "da-2-vierfeldertafel",
		picture: sortPicture,
		explore: {
			kind: "beats",
			calls: ["Nach Bus und Fahrrad", "Nach Mädchen und Jungen", "Zählen"],
			captions: [
				"30 Kinder kommen an: Kreise sind Mädchen, Quadrate sind Jungen.",
				"Links alle mit dem Bus, rechts alle mit dem Fahrrad.",
				"Dann noch oben und unten sortieren: Es werden vier Felder!",
				"Zählen und zusammenrechnen: Rechts und unten stehen die Summen.",
			],
		},
		finalLook: "3",
		hook: "So viele Kinder, alle durcheinander! Hilfst du mir beim Sortieren?",
		found:
			"Zwei Merkmale, vier Felder: Das ist eine *Vierfeldertafel*.",
		pieces: [
			{
				title: "Zwei Merkmale auf einmal",
				text: "Eine *Vierfeldertafel* ordnet Daten nach *zwei Merkmalen*. In jedem Feld steht, wie viele Kinder zu beiden passen.",
				look: "2",
				chips: [
					[
						{ role: "first", label: "Spalten", text: "Bus, Fahrrad" },
						{ role: "second", label: "Zeilen", text: "Mädchen, Jungen" },
					],
				],
			},
			{
				title: "Die Summen am Rand",
				text: "Zeilen und Spalten ergeben *dieselbe Gesamtzahl*. Fehlt eine Zahl, rechnest du sie über die Summe aus.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "Zeilen", text: "14 + 16 = 30" },
						{ role: "second", label: "Spalten", text: "15 + 15 = 30" },
					],
					[{ role: "result", label: "Jungen mit Rad", text: "16 − 9 = 7" }],
				],
			},
			{
				title: "Stell eine gute Frage",
				text: "Eine Frage ist *sinnvoll*, wenn du sie mit den Daten *beantworten* und begründen kannst. Ein „Warum“ steht nicht in der Tafel.",
				lab: { a: 6, b: 8, c: 9, d: 7 },
				chips: [
					[{ role: "result", label: "Wie viele Jungen sind es?", text: "9 + 7 = 16" }],
					[{ role: "warn", label: "nicht in den Daten", text: "Warum mögen sie den Bus?" }],
				],
			},
		],
		read: (v) =>
			`${v.a + v.b} Mädchen und ${v.c + v.d} Jungen: zusammen ${v.a + v.b + v.c + v.d}.`,
		orders: [
			{
				hint: "Mädchen: 6 Bus, 8 Fahrrad. Jungen: 9 Bus, 7 Fahrrad.",
				done: "14 + 16 = 30 und 15 + 15 = 30: Es passt!",
			},
			{
				hint: "20 in der Busspalte, 10 in der Fahrradspalte. Verteile sie, wie du willst.",
				done: "20 + 10 = 30: Die Spalten passen zur Gesamtzahl.",
			},
			{
				hint: "Beide Zeilen brauchen dieselbe Summe, aber im Bus verschiedene Zahlen.",
				done: "Gleiche Zeilensummen, verschiedene Felder.",
			},
		],
		tip: "Die Tafel zählt nur. Welche Frage fragt nach einer Anzahl?",
		slips: [
			"In der Tafel stehen Anzahlen, keine Kilometer.",
			"Schön kann man nicht zählen. Dazu sagt die Tafel nichts.",
		],
		job: "Füll deine eigene Tafel und stell eine Frage dazu!",
		start: "Meine Frage ist: …",
		sample:
			"Meine Frage ist: Fahren mehr Kinder Bus als Fahrrad? Ja, denn 7 + 5 = 12 Kinder fahren Bus und nur 4 + 6 = 10 Fahrrad.",
		points: [
			"Deine Frage lässt sich *mit der Tafel* beantworten.",
			"Du begründest mit *Zahlen*.",
		],
		plan: { a: 7, b: 4, c: 5, d: 6 },
		topic: "Bus oder Fahrrad?",
		note: "Vier Felder und ihre Summen.",
	},
	{
		id: "da-3-verzerrungen",
		picture: posterPicture,
		explore: {
			kind: "slide",
			from: "ab 50",
			to: "ab 0",
			label: "Achse verschieben",
			stops: [
				"Die Achse beginnt bei 50. A sieht doppelt so hoch aus!",
				"Ab 30 wird der Unterschied schon kleiner.",
				"Ab 10 sind beide fast gleich hoch.",
				"Ab 0: Das ist ehrlich. 90 und 70 liegen nicht weit auseinander.",
			],
			goal: 3,
		},
		finalLook: "3",
		hook: "„A ist doppelt so gut!“ Stimmt das? Schieb die Achse auf 0.",
		found:
			"Ist die Achse *unten abgeschnitten*, sehen kleine Unterschiede riesig aus.",
		pieces: [
			{
				title: "Schau auf den Anfang",
				text: "Beginnt die Achse *nicht bei 0*, stimmt der Eindruck nicht. Hier sind die Säulen nur ab 50 gezeichnet: 40 und 20 hoch.",
				look: "0",
				chips: [
					[
						{ role: "warn", label: "im Bild", text: "40 und 20" },
						{ role: "result", label: "in Zahlen", text: "90 und 70" },
					],
				],
			},
			{
				title: "Prüf noch mehr",
				text: "Sind die Abstände *gleichmäßig*? Sind die Säulen *gleich breit*? Steht überall, was gemeint ist? Passen Zahlen und Bild zusammen?",
				look: "3",
				chips: [
					[
						{ role: "rule", text: "ab 0" },
						{ role: "rule", text: "gleiche Abstände" },
						{ role: "rule", text: "gleich breit" },
					],
				],
			},
			{
				title: "So zeichnest du es richtig",
				text: "Zeichne neu: Die Achse beginnt bei *0*, jeder Schritt bedeutet gleich viel. Vertraue den *Zahlen*, nicht nur dem Bild.",
				lab: { a: 100, b: 50, start: 0 },
				chips: [
					[{ role: "result", label: "ehrlich", text: "100 ist doppelt so viel wie 50" }],
				],
			},
		],
		read: (v) =>
			v.start === 0
				? "Die Achse beginnt bei 0. Bild und Zahlen passen zusammen."
				: v.a === v.b
					? "Beide Werte sind gleich. Trotzdem gehört die 0 auf die Achse."
					: `A wirkt ${ratio(seemingRatio(v.a, v.b, v.start))}-mal so hoch wie B. Wirklich ist es ${ratio(v.a / v.b)}-mal so viel.`,
		orders: [
			{
				hint: "Lass die Achse bei 45 beginnen und wähle zwei Werte, die nah beieinander liegen, etwa 75 und 60.",
				done: "Vorsicht, Trick! Im Bild doppelt so hoch, in Zahlen nicht.",
			},
			{
				hint: "Achse auf 0. Dann muss A doppelt so groß sein wie B: 100 und 50.",
				done: "Jetzt passen Bild und Zahlen zusammen.",
			},
			{
				hint: "Beide Werte auf 80 und die Achse auf 0.",
				done: "Gleiche Werte, gleich hohe Säulen.",
			},
		],
		tip: "98 und 96 sind fast gleich. Wo könnte die Achse beginnen?",
		slips: [
			"Richtig gezeichnet wären beide Säulen fast gleich hoch.",
			"Die Hälfte von 98 ist 49. Schau noch einmal hin.",
		],
		job: "Mach ein ehrliches Plakat!",
		start: "Mein Diagramm ist ehrlich, weil …",
		sample:
			"Mein Diagramm ist ehrlich, weil die Achse bei 0 beginnt. A hat 80 und B hat 60. Würde die Achse bei 40 beginnen, sähe A doppelt so hoch aus.",
		points: [
			"Du sagst, *wo die Achse beginnt*.",
			"Du erklärst, *was sonst passiert*.",
		],
		plan: { a: 80, b: 60, start: 0 },
		topic: "Das Plakat, das schummelt",
		note: "Eine ehrliche Achse beginnt bei 0.",
	},
];
