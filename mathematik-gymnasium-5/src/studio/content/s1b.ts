import { regroupSteps, REGROUP_TERMS } from "../../lab/data";
import { additiveEquation } from "../../models";
import { whole } from "../scenes/ink";
import {
	balancePicture,
	cancelPicture,
	claimPicture,
	heapPicture,
	machinePicture,
	nightPicture,
	palettePicture,
} from "../scenes/s1b";
import type { StudioLesson } from "../types";

const TERM_STEPS = [2, 2, 3];

export const S1B: StudioLesson[] = [
	{
		id: "nz-9-aussagen",
		picture: claimPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "9 und 4", say: "9 hat den größeren Betrag und ist größer. Das passt zur Schlagzeile." },
				{ text: "9 und −4", say: "9 hat den größeren Betrag und ist größer. Passt wieder!" },
				{ text: "−9 und 4", say: "−9 hat den größeren Betrag, ist aber kleiner als 4. Die Schlagzeile stimmt nicht!" },
			],
		},
		finalLook: "5",
		hook: "Stimmt die Schlagzeile? Prüfe sie mit drei Zahlenpaaren.",
		found:
			"Zwei Paare passen, eines nicht. Dieses eine *Gegenbeispiel* genügt: Die Schlagzeile ist falsch.",
		pieces: [
			{
				title: "Ein Gegenbeispiel genügt",
				text: "Eine Aussage über *alle* Zahlen ist falsch, sobald ein einziges Beispiel nicht passt. Es heißt *Gegenbeispiel*.",
				lab: { a: -5, b: 2 },
				chips: [
					[
						{ role: "first", label: "Betrag", text: "5 > 2" },
						{ role: "warn", label: "Zahl", text: "−5 < 2" },
					],
				],
			},
			{
				title: "Beispiele beweisen nichts",
				text: "Auch *zehn passende Beispiele* beweisen eine Aussage nicht. Das elfte könnte ein Gegenbeispiel sein.",
				look: "4",
				chips: [
					[
						{ role: "plain", label: "passt", text: "9 und 4" },
						{ role: "plain", label: "passt", text: "9 und −4" },
						{ role: "warn", label: "passt nicht", text: "−9 und 4" },
					],
				],
			},
			{
				title: "Suche mit Plan",
				text: "Probiere *besondere Zahlen*: negative Zahlen, die 0 und Zahlen mit gleichem Betrag. Dort stecken oft Gegenbeispiele.",
				look: "5",
				chips: [
					[{ role: "plain", text: "„Mit Minus davor ist jede Zahl negativ.“" }],
					[{ role: "warn", label: "Gegenbeispiel", text: "−(−3) = 3" }],
				],
			},
		],
		read: (v) => {
			const [a, b] = [Math.abs(v.a), Math.abs(v.b)];
			return v.a === v.b
				? "Beide Zahlen sind gleich."
				: a === b
					? "Gleicher Betrag, aber verschiedene Zahlen."
					: a > b === v.a > v.b
						? "Hier passt die Schlagzeile."
						: "Größerer Betrag, aber kleinere Zahl!";
		},
		orders: [
			{
				hint: "Schiebe a nach links unter die Null, weiter weg von der Null als b.",
				done: "a hat den größeren Betrag und ist trotzdem kleiner als b.",
			},
			{
				hint: "Schiebe beide Punkte links von der Null an verschiedene Stellen.",
				done: "Bei zwei negativen Zahlen ist immer die mit dem größeren Betrag kleiner.",
			},
			{
				hint: "Gleicher Betrag heißt: gleich weit weg von der Null, auf verschiedenen Seiten.",
				done: "Zahl und Gegenzahl haben denselben Betrag.",
			},
		],
		tip: "Die Zahl mit dem größeren Betrag muss die kleinere Zahl sein.",
		slips: [
			"7 hat den größeren Betrag und ist größer als 3. Das passt zur Aussage.",
			"7 hat den größeren Betrag und ist größer als −3. Das passt zur Aussage.",
		],
		job: "Bau ein Gegenbeispiel zur Schlagzeile!",
		start: "Die Schlagzeile ist falsch, weil …",
		sample:
			"Die Schlagzeile ist falsch, weil −15 und 6 nicht passen. −15 hat den größeren Betrag, ist aber kleiner als 6. Ein Gegenbeispiel genügt.",
		points: [
			"Du nennst *zwei Zahlen*.",
			"Du vergleichst *Beträge und Zahlen*.",
		],
		plan: { a: -15, b: 6 },
		topic: "Die Schlagzeile im Test",
		note: "Ein Gegenbeispiel genügt.",
	},
	{
		id: "nz-10-schriftlich",
		picture: palettePicture,
		explore: {
			kind: "beats",
			calls: ["Auf Millionen runden", "Überschlagen", "Genau rechnen"],
			captions: [
				"Zwei Lieferungen Ziegel. Auf jeder vollen Palette liegt eine Million.",
				"Die halb volle Palette zählt fast ganz, die kleine fällt weg.",
				"5 Millionen und 2 Millionen: Es müssen rund 7 Millionen sein.",
				"Genau sind es 6.907.170. Das passt zum Überschlag.",
			],
		},
		finalLook: "3",
		hook: "Reichen 7 Millionen Ziegel ungefähr? Runde zuerst!",
		found:
			"Mit dem *Überschlag* weißt du vorher, wie groß das Ergebnis ungefähr sein muss.",
		pieces: [
			{
				title: "Stelle unter Stelle",
				text: "Schreibe Einer unter Einer und Zehner unter Zehner. Das heißt *stellengerecht*. Rechne von *rechts nach links*.",
				lab: { op: 0, am: 4, at: 587, bm: 2, bt: 319 },
				chips: [
					[
						{ role: "first", label: "Übertrag", text: "8 + 5 = 13" },
						{ role: "plain", text: "3 hinschreiben, 1 merken" },
					],
				],
			},
			{
				title: "Wenn es oben nicht reicht",
				text: "Hole beim Subtrahieren *eins von der Stelle links*. Dort fehlt dann eins, das zeigt die −1.",
				lab: { op: 1, am: 5, at: 200, bm: 2, bt: 700 },
				chips: [
					[{ role: "warn", label: "5 − 8 geht nicht", text: "15 − 8 = 7" }],
				],
			},
			{
				title: "Die Namen",
				text: "Beim Addieren heißen die Zahlen *Summanden*. Beim Subtrahieren hat jede Zahl einen eigenen Namen.",
				lab: { op: 1, am: 6, at: 0, bm: 2, bt: 0 },
				chips: [
					[
						{ role: "first", label: "a", text: "Minuend" },
						{ role: "second", label: "b", text: "Subtrahend" },
						{ role: "result", label: "a − b", text: "Differenz" },
					],
				],
			},
			{
				title: "Der Überschlag passt auf",
				text: "Runde beide Zahlen und rechne im Kopf. Liegt dein Ergebnis *weit daneben*, suche den Fehler.",
				look: "2",
				chips: [
					[{ role: "rule", label: "Überschlag", text: "≈ 7 Millionen" }],
					[
						{ role: "result", label: "möglich", text: "6.907.170" },
						{ role: "warn", label: "unmöglich", text: "69.071.700" },
					],
				],
			},
		],
		read: (_, r) => `Der Überschlag lautet: ${r.ueberschlag}`,
		orders: [
			{
				hint: "Wähle „Addition“. Mit 6 und 5 Millionen kommst du sicher über 10 Millionen.",
				done: "Mehr als 10 Millionen: Jetzt brauchst du die Spalte ZM.",
			},
			{
				hint: "Wähle „Subtraktion“. Oben mehr Millionen, unten mehr Tausender.",
				done: "Oben reichen die Tausender nicht. Eine Million hilft aus.",
			},
			{
				hint: "Wähle „Subtraktion“ und zwei Zahlen, die fast gleich groß sind.",
				done: "Die Zahlen liegen nah beieinander, also ist die Differenz klein.",
			},
		],
		tip: "Runde beide Zahlen auf Millionen und addiere im Kopf.",
		slips: [
			"4 + 2 = 6. Also können es keine 8 Millionen sein.",
			"Zum Runden brauchst du keinen Taschenrechner. Rechne nur mit den Millionen.",
		],
		job: "Stell deine eigene Rechnung mit Millionen auf!",
		start: "Mein Überschlag ist …",
		sample:
			"Mein Überschlag ist 7 Millionen minus 3 Millionen, also rund 4 Millionen. Das genaue Ergebnis 4.100.207 liegt nah dran. Es kann stimmen.",
		points: [
			"Du nennst den *Überschlag*.",
			"Du vergleichst ihn mit dem *genauen Ergebnis*.",
		],
		plan: { op: 1, am: 7, at: 200, bm: 3, bt: 100 },
		topic: "Millionen Ziegel",
		note: "Erst überschlagen, dann genau rechnen.",
	},
	{
		id: "nz-11-summen",
		picture: cancelPicture,
		explore: {
			kind: "beats",
			calls: ["Paare bilden", "Paare wegnehmen"],
			captions: [
				"Deniz hat 5 €. Dazu kommen 8 € Schulden.",
				"Immer ein Euro Guthaben und ein Euro Schulden ergeben zusammen 0.",
				"Fünf Paare sind weg. Übrig bleiben 3 € Schulden, also −3.",
			],
		},
		finalLook: "2",
		hook: "Ich habe 5 € und schulde Ida 8 €. Was bleibt?",
		found:
			"Guthaben und Schulden *heben sich auf*. Übrig bleibt der Unterschied.",
		pieces: [
			{
				title: "Gleiche Vorzeichen",
				text: "Schulden und noch mehr Schulden: *Addiere die Beträge*. Das Vorzeichen bleibt.",
				lab: { s: -7, op: 0, c: -5 },
				chips: [
					[
						{ role: "result", text: "(−7) + (−5) = −12" },
						{ role: "plain", label: "Beträge", text: "7 + 5 = 12" },
					],
				],
			},
			{
				title: "Verschiedene Vorzeichen",
				text: "Zieh den *kleineren Betrag vom größeren* ab. Das Ergebnis bekommt das Vorzeichen der Zahl mit dem größeren Betrag.",
				look: "2",
				chips: [
					[
						{ role: "result", text: "5 + (−8) = −3" },
						{ role: "plain", label: "Beträge", text: "8 − 5 = 3" },
					],
				],
			},
			{
				title: "Zwei Arten von Zeichen",
				text: "Das *Rechenzeichen* sagt, was du rechnest. Das *Vorzeichen* gehört zur Zahl. Stehen beide nebeneinander, brauchst du eine Klammer.",
				lab: { s: 5, op: 1, c: -3 },
				chips: [
					[
						{ role: "first", label: "Zahl", text: "5" },
						{ role: "rule", label: "Rechenzeichen", text: "−" },
						{ role: "warn", label: "mit Vorzeichen", text: "(−3)" },
					],
				],
			},
		],
		read: (v) => {
			const end = v.s + (v.op ? -v.c : v.c);
			return end > v.s
				? "Der Pfeil zeigt nach rechts: Der Stand steigt."
				: end < v.s
					? "Der Pfeil zeigt nach links: Der Stand sinkt."
					: "Der Stand bleibt gleich.";
		},
		orders: [
			{
				hint: "Kontostand 20, Rechenzeichen plus, Zahl −30.",
				done: "20 + (−30) = −10: Aus Guthaben werden Schulden.",
			},
			{
				hint: "Schulden schreibst du mit Minus: Kontostand −15, plus, Zahl −15.",
				done: "(−15) + (−15) = −30: Beide Schulden zählen zusammen.",
			},
			{
				hint: "Kontostand −40. Welche Zahl hebt −40 genau auf?",
				done: "(−40) + 40 = 0: Zahl und Gegenzahl ergeben 0.",
			},
		],
		tip: "Du hast 12 € Schulden und bekommst 5 €. Was bleibt?",
		slips: [
			"Der Unterschied ist 7. Aber es bleiben Schulden, denn 12 ist mehr als 5.",
			"Du hast die Beträge addiert. Die Vorzeichen sind aber verschieden.",
		],
		job: "Buche etwas auf dein Konto!",
		start: "Vorher war mein Konto bei …",
		sample:
			"Vorher war mein Konto bei −25 €. Ich bekomme 10 € dazu: (−25) + 10 = −15. Es bleiben Schulden, weil 25 der größere Betrag ist.",
		points: [
			"Du schreibst *deine Rechnung* auf.",
			"Du erklärst das *Vorzeichen* im Ergebnis.",
		],
		plan: { s: -25, op: 0, c: 10 },
		topic: "Münzen gegen Schulden",
		note: "Guthaben und Schulden heben sich auf.",
	},
	{
		id: "nz-12-differenzen",
		picture: nightPicture,
		explore: {
			kind: "slide",
			from: "milde Nacht",
			to: "Frostnacht",
			label: "Die Nacht wird kälter",
			stops: [
				"Tag 5 °C, Nacht 3 °C: Der Unterschied ist 2 Grad.",
				"Nacht 0 °C: Der Unterschied ist 5 Grad.",
				"Nacht −1 °C: Schon 6 Grad Unterschied!",
				"Nacht −3 °C: 8 Grad Unterschied, denn 5 + 3 = 8.",
			],
			goal: 3,
		},
		finalLook: "3",
		hook: "Am Tag sind es 5 °C. Mach die Nacht immer kälter!",
		found:
			"Ziehst du eine *negative Zahl* ab, wird das Ergebnis größer: 5 − (−3) = 5 + 3.",
		pieces: [
			{
				title: "Aus Minus wird Plus",
				text: "Subtrahieren heißt: *die Gegenzahl addieren*. So wird jede Differenz zu einer Summe.",
				lab: { a: 5, op: 1, b: -3 },
				chips: [
					[{ role: "rule", text: "a − b = a + (−b)" }],
					[{ role: "result", text: "5 − (−3) = 5 + 3 = 8" }],
				],
			},
			{
				title: "Warum das stimmt",
				text: "Nimmt dir jemand *3 € Schulden weg*, hast du 3 € mehr. Schulden wegnehmen macht reicher.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "wegnehmen", text: "− (−3)" },
						{ role: "result", label: "dazubekommen", text: "+ 3" },
					],
				],
			},
			{
				title: "Wohin zeigt der Pfeil?",
				text: "Ziehst du eine positive Zahl ab, geht es *nach links*. Ziehst du eine negative Zahl ab, geht es *nach rechts*.",
				lab: { a: -4, op: 1, b: -6 },
				chips: [
					[
						{ role: "first", label: "nach links", text: "−4 − 6 = −10" },
						{ role: "second", label: "nach rechts", text: "−4 − (−6) = 2" },
					],
				],
			},
		],
		read: (_, r) => `Als Summe geschrieben: ${r["als-summe"]}`,
		orders: [
			{
				hint: "Startzahl 5, Rechenzeichen minus, zweite Zahl −3.",
				done: "5 − (−3) = 8: Der Pfeil zeigt nach rechts.",
			},
			{
				hint: "Startzahl 3, Rechenzeichen minus, zweite Zahl 10.",
				done: "3 − 10 = −7: Drei Schritte bis zur Null, dann noch sieben.",
			},
			{
				hint: "Startzahl −4, Rechenzeichen minus, zweite Zahl −4.",
				done: "−4 − (−4) = 0: Eine Zahl minus sich selbst ist immer 0.",
			},
		],
		tip: "Schreibe als Summe: −5 + 8.",
		slips: [
			"Du hast −8 addiert. Subtrahiere −8, also addiere die Gegenzahl 8.",
			"Der Unterschied 3 stimmt. Aber von −5 geht es 8 Schritte nach rechts.",
		],
		job: "Zieh eine negative Zahl ab!",
		start: "Meine Rechnung heißt …",
		sample:
			"Meine Rechnung heißt 6 − (−5) = 6 + 5 = 11. Das Ergebnis ist größer als 6, weil ich eine negative Zahl abziehe.",
		points: [
			"Du schreibst die Differenz *als Summe*.",
			"Du sagst, ob das Ergebnis *größer* wird.",
		],
		plan: { a: 6, op: 1, b: -5 },
		topic: "Tag und Frostnacht",
		note: "Minus eine negative Zahl macht größer.",
	},
	{
		id: "nz-13-gleichungen",
		picture: balancePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "4", say: "3 + 4 = 7. Links ist es zu leicht. Nimm mehr!" },
				{ text: "8", say: "3 + 8 = 11. Jetzt ist es links zu schwer." },
				{ text: "6", say: "3 + 6 = 9. Die Waage steht gerade: x = 6." },
			],
		},
		finalLook: "3",
		hook: "Wie schwer ist der Beutel? Probiere drei Gewichte aus.",
		found:
			"Eine *Gleichung* ist wie eine Waage: Links und rechts muss gleich viel stehen.",
		pieces: [
			{
				title: "Probieren mit Plan",
				text: "Setze Zahlen für *x* ein und vergleiche. Zu klein? Zu groß? So weißt du, was du als Nächstes probierst.",
				look: "1",
				chips: [
					[
						{ role: "warn", label: "zu klein", text: "3 + 4 = 7" },
						{ role: "warn", label: "zu groß", text: "3 + 8 = 11" },
						{ role: "result", label: "passt", text: "3 + 6 = 9" },
					],
				],
			},
			{
				title: "Schneller: rückwärts rechnen",
				text: "Die *Umkehraufgabe* führt direkt zu x. Aus Plus wird Minus, aus Minus wird Plus.",
				lab: { form: 0, a: 3, b: 9, x: 6 },
				chips: [
					[{ role: "rule", label: "a + x = b", text: "x = b − a" }],
					[{ role: "rule", label: "x − a = b", text: "x = b + a" }],
				],
			},
			{
				title: "Achtung, x wird abgezogen",
				text: "Steht x *hinter dem Minus*, rechnest du a − b. Von a fehlt so viel, bis b übrig bleibt.",
				lab: { form: 2, a: 9, b: 2, x: 7 },
				chips: [
					[{ role: "rule", label: "a − x = b", text: "x = a − b" }],
					[{ role: "result", label: "9 − x = 2", text: "x = 9 − 2 = 7" }],
				],
			},
			{
				title: "Mach die Probe",
				text: "Setze deine Lösung für x ein. Kommt *auf beiden Seiten dasselbe* heraus, stimmt sie.",
				look: "3",
				chips: [
					[{ role: "result", label: "Probe für x = 6", text: "3 + 6 = 9" }],
				],
			},
		],
		read: (v) => {
			const model = additiveEquation(v.form, v.a, v.b);
			const left = model.left(v.x);
			return left === v.b
				? "Links und rechts steht dasselbe."
				: `Links kommt ${whole(left)} heraus, gesucht ist ${whole(v.b)}.`;
		},
		orders: [
			{
				hint: "Form a + x = b, a = −3, b = 5. Zieh dann x. Umkehraufgabe: 5 − (−3).",
				done: "x = 8, denn −3 + 8 = 5.",
			},
			{
				hint: "Form x − a = b mit a = 7 und b = −2. Umkehraufgabe: −2 + 7.",
				done: "x = 5, denn 5 − 7 = −2.",
			},
			{
				hint: "Form a − x = b mit a = 4 und b = 9. Umkehraufgabe: 4 − 9.",
				done: "x = −5, denn 4 − (−5) = 9.",
			},
		],
		tip: "Hier wird x abgezogen: a − x = b.",
		slips: [
			"Mach die Probe mit 8: 12 − 8 = 4. Das ist nicht 20.",
			"Mach die Probe mit 32: 12 − 32 = −20. Das Vorzeichen passt nicht.",
		],
		job: "Bau eine Gleichung und löse sie!",
		start: "Meine Gleichung heißt …",
		sample:
			"Meine Gleichung heißt x − 6 = 4. Die Umkehraufgabe ist x = 4 + 6 = 10. Probe: 10 − 6 = 4. Das stimmt.",
		points: [
			"Du schreibst die *Umkehraufgabe* auf.",
			"Du machst die *Probe*.",
		],
		plan: { form: 1, a: 6, b: 4, x: 10 },
		topic: "Der Beutel auf der Waage",
		note: "Links und rechts gleich viel.",
	},
	{
		id: "nz-14-rechenvorteile",
		picture: heapPicture,
		explore: {
			kind: "beats",
			calls: ["Hügel zusammenschieben", "Gruben zusammenlegen", "Hügel in die Grube"],
			captions: [
				"27 und 23 sind Hügel, −13 und −7 sind Gruben.",
				"27 + 23 = 50: ein großer Hügel.",
				"−13 und −7 sind zusammen eine Grube von −20.",
				"50 − 20 = 30. Fertig, und alles im Kopf!",
			],
		},
		finalLook: "3",
		hook: "Schieb den Sand geschickt zusammen. Was bleibt übrig?",
		found:
			"In einer Summe darfst du *umordnen*. Such dir Zahlen, die zusammen rund sind.",
		pieces: [
			{
				title: "Vertauschen erlaubt",
				text: "Beim Addieren ist die *Reihenfolge* egal. Das ist das *Kommutativgesetz*.",
				look: "1",
				chips: [
					[
						{ role: "rule", text: "a + b = b + a" },
						{ role: "warn", label: "nicht bei Minus", text: "7 − 3 ≠ 3 − 7" },
					],
				],
			},
			{
				title: "Zusammenfassen erlaubt",
				text: "Beim Addieren darfst du *Klammern setzen*, wie du willst. Das ist das *Assoziativgesetz*.",
				look: "2",
				chips: [[{ role: "rule", text: "(a + b) + c = a + (b + c)" }]],
			},
			{
				title: "Mit Minus geht es auch",
				text: "Lies jede Differenz *als Summe*. Dann darfst du umordnen, und jede Zahl nimmt ihr *Vorzeichen* mit.",
				lab: { term: 0, order: 1 },
				chips: [
					[{ role: "first", text: "27 − 13 + 23 − 7" }],
					[{ role: "result", text: "27 + 23 + (−13) + (−7)" }],
				],
			},
		],
		read: (v) => {
			const round = regroupSteps(REGROUP_TERMS[v.term], v.order === 1).filter(
				(sum) => sum % 10 === 0,
			).length;
			return `${round === 1 ? "Ein Zwischenergebnis ist" : `${round} Zwischenergebnisse sind`} rund.`;
		},
		orders: [
			{
				hint: "Wähle die erste Rechnung und „geschickt geordnet“.",
				done: "Erst 27 + 23 = 50, dann −20: Das geht im Kopf.",
			},
			{
				hint: "Wähle die zweite Rechnung und „geschickt geordnet“.",
				done: "−48 und −52 sind −100, 95 und 5 sind 100. Zusammen 0!",
			},
			{
				hint: "Wähle die dritte Rechnung und „geschickt geordnet“.",
				done: "64 − 14 = 50 und 17 − 7 = 10: So kommst du leicht auf 100.",
			},
		],
		tip: "Lies die Rechnung als Summe: 15 + (−8) + 5.",
		slips: [
			"Aus −8 ist +8 geworden. Die 8 muss ihr Minus behalten.",
			"15 und 8 sind beim Abziehen vertauscht. Das ist nicht erlaubt.",
		],
		job: "Ordne eine Rechnung geschickt!",
		start: "Ich fasse zuerst zusammen …",
		sample:
			"Ich fasse zuerst −48 und −52 zusammen, das sind −100. 95 und 5 sind 100. Beides zusammen ist 0. So brauche ich kein Blatt.",
		points: [
			"Du sagst, welche Zahlen *zusammenpassen*.",
			"Jede Zahl behält ihr *Vorzeichen*.",
		],
		plan: { term: 1, order: 1 },
		topic: "Sandhügel und Gruben",
		note: "Jede Zahl nimmt ihr Vorzeichen mit.",
	},
	{
		id: "nz-15-terme",
		picture: machinePicture,
		explore: {
			kind: "beats",
			calls: ["Klammer ausrechnen", "Zuletzt rechnen", "Namen geben"],
			captions: [
				"Der Term 20 − (5 + 8) als Baum. Was kommt zuerst dran?",
				"Zuerst die Klammer: 5 + 8 = 13.",
				"Zuletzt das Minus: 20 − 13 = 7.",
				"Die letzte Rechnung war ein Minus. Also ist der Term eine Differenz.",
			],
		},
		finalLook: "3",
		hook: "Welche Rechnung kommt zuletzt? Lass den Baum rechnen!",
		found:
			"Die *letzte Rechnung* gibt dem Term seinen Namen. Hier ist er eine Differenz.",
		pieces: [
			{
				title: "Klammern zuerst",
				text: "Rechne zuerst, was in der *Klammer* steht. Sonst rechnest du bei Plus und Minus *von links nach rechts*.",
				look: "1",
				chips: [
					[{ role: "first", text: "20 − (5 + 8)" }],
					[{ role: "result", text: "= 20 − 13 = 7" }],
				],
			},
			{
				title: "Der Name des Terms",
				text: "Plus zuletzt: eine *Summe* aus zwei Summanden. Minus zuletzt: eine *Differenz* aus Minuend und Subtrahend.",
				look: "0",
				chips: [
					[
						{ role: "first", label: "Minuend", text: "20" },
						{ role: "rule", text: "−" },
						{ role: "second", label: "Subtrahend", text: "(5 + 8)" },
					],
				],
			},
			{
				title: "Schritt für Schritt",
				text: "Schreibe jeden Schritt hinter ein neues *Gleichheitszeichen*. So sieht jeder, wie du gerechnet hast.",
				lab: { term: 0, step: 2 },
				chips: [
					[{ role: "plain", text: "34 + (−12) − 9" }],
					[{ role: "result", text: "= 22 − 9 = 13" }],
				],
			},
		],
		read: (v) => {
			const all = TERM_STEPS[v.term];
			return v.step >= all
				? "Alle Rechnungen sind erledigt."
				: v.step === 0
					? "Oben steht die Rechnung, die zuletzt kommt."
					: `Schritt ${v.step} von ${all} ist getan.`;
		},
		orders: [
			{
				hint: "Wähle 34 + (−12) − 9 und schiebe den Rechenschritt auf 2.",
				done: "Zuletzt kam das Minus: Der Term ist eine Differenz, sein Wert ist 13.",
			},
			{
				hint: "Wähle 25 + (8 − 15) und schiebe den Rechenschritt auf 2.",
				done: "Zuletzt kam das Plus: Der Term ist eine Summe, sein Wert ist 18.",
			},
			{
				hint: "Wähle den dritten Term. Er braucht drei Schritte.",
				done: "33 − 7 = 26: Zuletzt kam das Minus, also eine Differenz.",
			},
		],
		tip: "Welche Rechnung bleibt übrig, wenn die Klammer fertig ist?",
		slips: [
			"Das Minus steht in der Klammer. Es kommt zuerst dran, nicht zuletzt.",
			"Hier wird nirgends malgenommen. Such das Zeichen, das zuletzt drankommt.",
		],
		job: "Rechne einen Term Schritt für Schritt!",
		start: "Mein Term ist eine …",
		sample:
			"Mein Term 40 − 7 − (12 + (−5)) ist eine Differenz. Zuerst rechne ich 40 − 7 = 33 und die Klammer: 7. Zuletzt rechne ich 33 − 7 = 26.",
		points: [
			"Du nennst die *letzte Rechnung*.",
			"Du gibst dem Term seinen *Namen*.",
		],
		plan: { term: 2, step: 3 },
		topic: "Der Rechenbaum",
		note: "Die letzte Rechnung gibt den Namen.",
	},
];
