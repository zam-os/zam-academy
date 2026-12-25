import { whole } from "../scenes/ink";
import { changePicture, minusPicture, winterPicture } from "../scenes/s2";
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
		id: "gz-zustandsaenderungen",
		picture: changePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "5 Grad wärmer", say: "Nach rechts: −3 + 5 = 2. Jetzt sind es 2 °C." },
				{ text: "5 Grad kälter", say: "Nach links: −3 − 5 = −8. Jetzt sind es −8 °C." },
			],
		},
		finalLook: "1",
		hook: "Heute Morgen sind es −3 °C. Was macht das Wetter?",
		found:
			"Das eine Minus gehört zur Zahl, das andere sagt: *Geh nach links!*",
		pieces: [
			{
				title: "Wo stehst du?",
				text: "−3 °C ist ein *Zustand*. Das Minus ist hier ein *Vorzeichen*: Es sagt, dass die Zahl unter der Null liegt.",
				look: "0",
				chips: [
					[{ role: "first", label: "Vorzeichen", text: "−3" }],
				],
			},
			{
				title: "Was passiert?",
				text: "„5 Grad wärmer“ ist eine *Änderung*. Dafür brauchst du ein *Rechenzeichen*: plus nach rechts, minus nach links.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "Start", text: "−3" },
						{ role: "second", label: "Änderung", text: "+ 5" },
						{ role: "result", label: "Ziel", text: "= 2" },
					],
				],
			},
			{
				title: "Mach die Probe",
				text: "Geh den Weg *zurück*. Kommst du wieder am Start an, stimmt dein Ergebnis.",
				lab: { a: 2, b: 7, op: 1 },
				chips: [
					[{ role: "first", label: "7 Grad kälter", text: "2 − 7 = −5" }],
					[{ role: "result", label: "Probe", text: "−5 + 7 = 2" }],
				],
			},
		],
		read: (v) =>
			`Du startest bei ${whole(v.a)} und gehst ${v.b} nach ${v.op ? "links" : "rechts"}.`,
		orders: [
			{
				hint: "Start auf −3, dann „wärmer / höher“ mit 5.",
				done: "−3 + 5 = 2: Du gehst über die Null.",
			},
			{
				hint: "Start auf 2, dann „kälter / tiefer“ mit 7.",
				done: "2 − 7 = −5: Du landest unter der Null.",
			},
			{
				hint: "Start auf −5, dann „wärmer / höher“ mit 7.",
				done: "−5 + 7 = 2: Die Probe führt zurück zum Start.",
			},
		],
		tip: "Wo ist der Start? Und geht es nach rechts oder nach links?",
		slips: [
			"Der Start ist −4 °C, nicht 4 °C.",
			"− 6 hieße: 6 Grad kälter. Es wird aber wärmer.",
		],
		job: "Erfinde eine eigene Wettergeschichte!",
		start: "Am Anfang sind es …",
		sample:
			"Am Anfang sind es −6 °C. Dann wird es 9 Grad wärmer, also gehe ich nach rechts. Am Ende sind es 3 °C: −6 + 9 = 3.",
		points: [
			"Du nennst *Start und Änderung*.",
			"Du sagst, warum der Pfeil *in diese Richtung* zeigt.",
		],
		plan: { a: -6, b: 9, op: 0 },
		topic: "Wärmer oder kälter?",
		note: "Start, Pfeil, Ziel.",
	},
];
