import { MIXED_TERMS } from "../../lab/data";
import { multiplicativeEquation, termKindPhrase, termStages } from "../../models";
import { signed, whole } from "../scenes/ink";
import {
	bakeryPicture,
	ballPicture,
	beltPicture,
	cranePicture,
	helmetPicture,
	linesPicture,
} from "../scenes/s3b";
import type { StudioLesson } from "../types";

export const S3B: StudioLesson[] = [
	{
		id: "mu-11-gleichungen",
		picture: cranePicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "10 kg", say: "4 · 10 = 40. Das ist zu wenig." },
				{ text: "15 kg", say: "4 · 15 = 60. Das passt genau!" },
				{ text: "20 kg", say: "4 · 20 = 80. Das ist zu viel." },
			],
		},
		finalLook: "2",
		hook: "Vier gleiche Kisten wiegen zusammen 60 kg. Wie schwer ist eine?",
		found:
			"4 · x = 60: Probieren hilft. Schneller geht die *Umkehraufgabe* 60 : 4 = 15.",
		pieces: [
			{
				title: "Mal rückgängig machen",
				text: "a · x = b löst du mit *Teilen*: x = b : a. Die Vorzeichenregeln gelten wie immer.",
				lab: { form: 0, a: -4, b: 20, x: -5 },
				chips: [
					[{ role: "rule", text: "a · x = b → x = b : a" }],
					[{ role: "result", text: "x = 20 : (−4) = −5" }],
				],
			},
			{
				title: "Geteilt rückgängig machen",
				text: "x : a = b löst du mit *Malnehmen*: x = b · a.",
				lab: { form: 1, a: 3, b: -6, x: -18 },
				chips: [
					[{ role: "rule", text: "x : a = b → x = b · a" }],
					[{ role: "result", text: "x = (−6) · 3 = −18" }],
				],
			},
			{
				title: "Wenn x der Divisor ist",
				text: "Bei a : x = b musst du *noch einmal teilen*: x = a : b. Hier hilft die Probe besonders.",
				lab: { form: 2, a: 10, b: -5, x: -2 },
				chips: [
					[{ role: "rule", text: "a : x = b → x = a : b" }],
					[{ role: "result", label: "Probe", text: "10 : (−2) = −5" }],
				],
			},
		],
		read: (v) => {
			if (!v.a) return "a darf hier nicht 0 sein.";
			const left = multiplicativeEquation(v.form, v.a, v.b).left(v.x);
			return left === v.b
				? `Mit x = ${whole(v.x)} stimmt die Gleichung.`
				: Number.isFinite(left)
					? `x = ${whole(v.x)} passt noch nicht. Probiere weiter!`
					: "Durch 0 darfst du nie teilen.";
		},
		orders: [
			{
				hint: "Stelle a = −6 und b = 42 ein. Rechne dann 42 : (−6).",
				done: "x = −7. Probe: −6 · (−7) = 42.",
			},
			{
				hint: "Wähle x : a = b mit a = 4 und b = −5. Rechne dann (−5) · 4.",
				done: "x = −20. Probe: −20 : 4 = −5.",
			},
			{
				hint: "Wähle a : x = b mit a = 12 und b = −3. Rechne dann 12 : (−3).",
				done: "x = −4. Probe: 12 : (−4) = −3.",
			},
		],
		tip: "Kehre das Mal um: Was ist (−35) : 5?",
		slips: [
			"5 · 7 ist 35, nicht −35. Achte auf das Vorzeichen.",
			"−175 ist (−35) · 5. Du musst aber teilen.",
		],
		job: "Bau deine eigene Gleichung mit Mal oder Geteilt!",
		start: "Meine Gleichung löse ich mit …",
		sample:
			"Meine Gleichung ist 7 · x = −21. Ich löse sie mit der Umkehraufgabe x = (−21) : 7 = −3. Probe: 7 · (−3) = −21.",
		points: [
			"Du nennst die *Umkehraufgabe*.",
			"Du machst die *Probe*.",
		],
		plan: { form: 0, a: 7, b: -21, x: -3 },
		topic: "Die geheimnisvollen Kisten",
		note: "Mal und Geteilt kehren einander um.",
	},
	{
		id: "te-1-gliedern",
		picture: ballPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "2 + 3 · 4", say: "2 Bälle und 3 Tüten mit je 4. Zuletzt zählst du zusammen!" },
				{ text: "(2 + 3) · 4", say: "4 Körbe mit je 5 Bällen. Zuletzt nimmst du mal 4!" },
			],
		},
		finalLook: "2",
		hook: "Gleiche Zahlen, gleiche Zeichen. Ist es auch dieselbe Rechnung?",
		found:
			"Nein! Die *letzte Rechnung* entscheidet: Einmal ist es eine Summe, einmal ein Produkt.",
		pieces: [
			{
				title: "Was rechne ich zuletzt?",
				text: "Die *letzte Rechnung* gibt dem Term seinen Namen. Im Baum steht sie ganz oben.",
				lab: { term: 0, step: 0 },
				chips: [
					[
						{ role: "first", label: "+", text: "Summe" },
						{ role: "first", label: "−", text: "Differenz" },
						{ role: "second", label: "·", text: "Produkt" },
						{ role: "second", label: ":", text: "Quotient" },
						{ role: "result", label: "hoch", text: "Potenz" },
					],
				],
			},
			{
				title: "Die Teile haben Namen",
				text: "Jede Rechenart hat eigene Namen für ihre *Teile*.",
				lab: { term: 3, step: 0 },
				chips: [
					[
						{ role: "first", label: "Summe", text: "Summand, Summand" },
						{ role: "first", label: "Differenz", text: "Minuend, Subtrahend" },
						{ role: "second", label: "Produkt", text: "Faktor, Faktor" },
					],
					[
						{ role: "second", label: "Quotient", text: "Dividend, Divisor" },
						{ role: "result", label: "Potenz", text: "Basis, Exponent" },
					],
				],
			},
			{
				title: "Von außen nach innen",
				text: "Beginne mit der letzten Rechnung und beschreibe dann die Teile: (6 + 3) · (−4) ist ein *Produkt*.",
				lab: { term: 1, step: 0 },
				chips: [
					[
						{ role: "first", label: "1. Faktor", text: "Summe aus 6 und 3" },
						{ role: "second", label: "2. Faktor", text: "−4" },
					],
				],
			},
		],
		read: (v) => {
			const term = MIXED_TERMS[v.term];
			const all = termStages(term).length;
			return v.step >= all
				? `Fertig gerechnet: Der Term ist ${termKindPhrase(term)}.`
				: v.step
					? `Schritt ${v.step} von ${all}. Die letzte Rechnung steht oben.`
					: "Oben steht die Rechnung, die zuletzt kommt.";
		},
		orders: [
			{
				hint: "Bei welchem Term steht oben im Baum ein Malpunkt?",
				done: "Zuletzt wird malgenommen: (6 + 3) · (−4) ist ein Produkt.",
			},
			{
				hint: "Oben steht ein Minus. Schiebe die Rechenschritte bis zum Ende.",
				done: "−8 − 8 = −16: Zuletzt wird subtrahiert.",
			},
			{
				hint: "Oben steht ein Geteiltzeichen. Rechne bis zum Ende.",
				done: "12 : 4 = 3: Zuletzt wird geteilt.",
			},
		],
		tip: "Punkt und Potenz kommen vor Strich. Was bleibt für zuletzt?",
		slips: [
			"48 : (−6) rechnest du zuerst. Das ist nur der Minuend.",
			"2³ rechnest du vor dem Minus. Das ist nur der Subtrahend.",
		],
		job: "Such dir einen Term aus und gliedere ihn!",
		start: "Zuletzt rechne ich …",
		sample:
			"Zuletzt rechne ich geteilt durch 4. Also ist der Term ein Quotient. Der Dividend ist die Differenz 30 − 2 · 9, der Divisor ist 4.",
		points: [
			"Du nennst die *letzte Rechnung*.",
			"Du nennst die *Teile* mit ihren Namen.",
		],
		plan: { term: 3, step: 2 },
		topic: "Bälle in Tüten und Körben",
		note: "Die letzte Rechnung gibt den Namen.",
	},
	{
		id: "te-2-punkt-vor-strich",
		picture: linesPicture,
		explore: {
			kind: "beats",
			calls: ["Die Klammer", "Die Potenz", "Der Punkt", "Der Strich"],
			captions: [
				"Ein langer Term. Womit fängst du an?",
				"Zuerst die Klammer: 5 − 8 = −3.",
				"Dann die Potenz: (−3)² = 9.",
				"Dann der Punkt: 2 · 9 = 18.",
				"Zuletzt der Strich: 7 − 18 = −11.",
			],
		},
		finalLook: "4",
		hook: "So ein langer Term! In welcher Reihenfolge rechnest du ihn aus?",
		found:
			"*Klammer, Potenz, Punkt, Strich*: Mit jeder Zeile wird der Term kürzer.",
		pieces: [
			{
				title: "Vier Regeln der Reihe nach",
				text: "Erst *Klammern* (von innen nach außen), dann *Potenzen*, dann *Punkt* (mal, geteilt), dann *Strich* (plus, minus).",
				look: "4",
				chips: [
					[
						{ role: "first", label: "1.", text: "Klammer" },
						{ role: "first", label: "2.", text: "Potenz" },
						{ role: "first", label: "3.", text: "Punkt" },
						{ role: "first", label: "4.", text: "Strich" },
					],
				],
			},
			{
				title: "Punkt vor Strich",
				text: "Ohne Klammer kommt das *Mal* zuerst, auch wenn es hinten steht.",
				lab: { term: 0, a: 3, b: 4, d: 5 },
				chips: [
					[{ role: "result", label: "richtig", text: "3 + 4 · 5 = 23" }],
					[{ role: "warn", label: "falsch", text: "3 + 4 · 5 = 35" }],
				],
			},
			{
				title: "Gleicher Rang: von links",
				text: "Stehen nur Plus und Minus da, rechnest du *von links nach rechts*. Bei Mal und Geteilt genauso.",
				lab: { term: 2, a: 10, b: 2, d: 4 },
				chips: [
					[
						{ role: "plain", text: "10 − 2 − 5 = 8 − 5" },
						{ role: "plain", text: "24 : 4 · 2 = 6 · 2" },
					],
				],
			},
			{
				title: "Sauber aufschreiben",
				text: "Rechne in jeder Zeile nur, was gerade dran ist. Den Rest *schreibst du ab*, ohne ihn zu ändern.",
				look: "2",
				chips: [
					[{ role: "warn", label: "vergessen", text: "die 7 vorne" }],
					[{ role: "result", label: "richtig", text: "= 7 − 2 · 9" }],
				],
			},
		],
		read: (v) =>
			v.term === 1
				? `Zuerst die Klammer: Sie ergibt ${whole(v.a + v.b)}.`
				: `Punkt vor Strich: Zuerst rechnest du das Mal, es ergibt ${whole(v.b * v.d)}.`,
		orders: [
			{
				hint: "Term mit Klammer: 6, 3 und −4.",
				done: "Zuerst 6 + 3 = 9, dann 9 · (−4) = −36.",
			},
			{
				hint: "Stelle a auf 5 und d auf 1. Vergleiche beide Terme.",
				done: "Mal 1 ändert nichts. Darum ist die Klammer hier egal.",
			},
			{
				hint: "Term a − b · d mit a = 12. Dann muss b · d auch 12 sein.",
				done: "12 − 12 = 0. Zuerst das Produkt, dann das Minus.",
			},
		],
		tip: "Punkt vor Strich: Was ist 3 · 4?",
		slips: [
			"68 ist (20 − 3) · 4. Hier steht aber keine Klammer.",
			"12 − 20 wäre −8. Die 20 steht aber vorne.",
		],
		job: "Bau einen Term und rechne ihn Zeile für Zeile aus!",
		start: "Zuerst rechne ich …",
		sample:
			"Zuerst rechne ich das Mal: (−6) · 3 = −18. Dann kommt der Strich: 10 + (−18) = −8.",
		points: [
			"Du nennst den *ersten Schritt*.",
			"Du achtest auf *jedes Vorzeichen*.",
		],
		plan: { term: 0, a: 10, b: -6, d: 3 },
		topic: "Ein Term wird kürzer",
		note: "Klammer, Potenz, Punkt, Strich.",
	},
	{
		id: "te-3-distributivgesetz",
		picture: helmetPicture,
		explore: {
			kind: "beats",
			calls: ["Für jeden 100 €", "Für jeden 2 € zurück", "Zusammenrechnen"],
			captions: [
				"Sieben Bauhelme. Jeder kostet 98 €.",
				"Tu so, als kostet jeder 100 €: Das sind 700 €.",
				"Bei jedem Helm sind das 2 € zu viel: 7 · 2 € = 14 €.",
				"700 € − 14 € = 686 €. Fertig, ganz ohne Zettel!",
			],
		},
		finalLook: "3",
		hook: "7 Helme zu je 98 €. Schaffst du das im Kopf?",
		found:
			"98 ist 100 − 2. Die 7 gehört zu *beiden* Teilen: 7 · 100 − 7 · 2.",
		pieces: [
			{
				title: "Jeder Teil bekommt den Faktor",
				text: "Der Faktor vor der Klammer wird mit *jedem Teil* malgenommen. Das ist das *Distributivgesetz*.",
				lab: { op: 0, a: 6, b: 10, c: 2 },
				chips: [
					[{ role: "rule", text: "a · (b + c) = a · b + a · c" }],
					[{ role: "warn", label: "falsch", text: "6 · (10 + 2) = 6 · 10 + 2" }],
				],
			},
			{
				title: "Auch mit Minus und Geteilt",
				text: "Es gilt auch bei einer *Differenz*. Und wenn du eine Summe *teilst*, teilst du jeden Summanden.",
				lab: { op: 1, a: 4, b: 50, c: 1 },
				chips: [
					[{ role: "first", text: "4 · (50 − 1) = 200 − 4" }],
					[{ role: "second", text: "(60 + 9) : 3 = 20 + 3" }],
				],
			},
			{
				title: "Zerlegen im Kopf",
				text: "Zerlege einen Faktor so, dass eine *runde Zahl* entsteht. Das machst du seit der Grundschule.",
				lab: { op: 0, a: 8, b: 20, c: 3 },
				chips: [
					[{ role: "plain", text: "8 · 23 = 8 · 20 + 8 · 3" }],
					[{ role: "result", text: "160 + 24 = 184" }],
				],
			},
			{
				title: "Rückwärts: ausklammern",
				text: "Steht der gleiche Faktor zweimal da, klammere ihn aus. Dann nimmst du nur *einmal* mal.",
				lab: { op: 0, a: 12, b: 10, c: 5 },
				chips: [
					[{ role: "first", text: "17 · 8 + 17 · 2 = 17 · 10" }],
					[{ role: "second", text: "(−3) · 21 + (−3) · 9 = (−3) · 30" }],
				],
			},
		],
		read: (v) =>
			v.op
				? `Blau bleibt übrig: ${whole(v.a * v.b)} ohne den Streifen mit ${whole(v.a * v.c)}.`
				: `Blau sind ${whole(v.a * v.b)}, orange sind ${whole(v.a * v.c)}.`,
		orders: [
			{
				hint: "Wähle b + c. Dann a = 6, b = 10 und c = 4.",
				done: "60 + 24 = 84. Zwei leichte Aufgaben statt 6 · 14.",
			},
			{
				hint: "Wähle b − c. 98 ist 100 − 2, also b = 100 und c = 2.",
				done: "700 − 14 = 686. Genau wie bei den Helmen.",
			},
			{
				hint: "99 ist 100 − 1. Stelle a auf 12.",
				done: "1.200 − 12 = 1.188.",
			},
		],
		tip: "Die 5 gehört zu beiden Zahlen in der Klammer.",
		slips: [
			"Hier fehlt die 5 bei der 2.",
			"Hier sind Mal und Plus vertauscht.",
		],
		job: "Erfinde eine Malaufgabe, die du im Kopf zerlegst!",
		start: "Ich zerlege …",
		sample:
			"Ich zerlege 49 in 50 − 1. Dann ist 8 · 49 = 8 · 50 − 8 · 1 = 400 − 8 = 392.",
		points: [
			"Du zerlegst in eine *runde Zahl* und einen Rest.",
			"Du rechnest *beide* Teile mal.",
		],
		plan: { op: 1, a: 8, b: 50, c: 1 },
		topic: "Sieben Helme im Kopf",
		note: "Der Faktor gehört zu beiden Teilen.",
	},
	{
		id: "te-4-vorwaerts-rueckwaerts",
		picture: beltPicture,
		explore: {
			kind: "beats",
			calls: ["Letzte Maschine zurück", "Erste Maschine zurück", "Probe"],
			captions: [
				"Mal 3, dann plus 5: Hinten kommt 32 heraus. Was lief vorne hinein?",
				"Aus plus 5 wird minus 5: 32 − 5 = 27.",
				"Aus mal 3 wird geteilt durch 3: 27 : 3 = 9.",
				"Vorwärts geprüft: 9 · 3 = 27, und 27 + 5 = 32.",
			],
		},
		finalLook: "3",
		hook: "Lass das Band rückwärts laufen! Mit welcher Zahl fing es an?",
		found:
			"Rückwärts kehrst du *jede* Rechnung um. Die *letzte* kommt zuerst dran.",
		pieces: [
			{
				title: "Vorwärts",
				text: "Beim *Vorwärtsarbeiten* startest du mit dem, was du kennst. Du rechnest Schritt für Schritt bis zum Gesuchten.",
				lab: { dir: 0, x: 6, a: 4, b: -3 },
				chips: [
					[
						{ role: "first", text: "6 · 4 = 24" },
						{ role: "result", text: "24 − 3 = 21" },
					],
				],
			},
			{
				title: "Rückwärts",
				text: "Kennst du das Ende und suchst den *Anfang*? Dann geh zurück. Mach die *letzte Rechnung zuerst* rückgängig.",
				lab: { dir: 1, x: 6, a: 4, b: -3 },
				chips: [
					[
						{ role: "first", text: "21 + 3 = 24" },
						{ role: "result", text: "24 : 4 = 6" },
					],
				],
			},
			{
				title: "Die Umkehrungen",
				text: "Plus und Minus kehren einander um, Mal und Geteilt auch. Prüfe am Ende *vorwärts*.",
				look: "2",
				chips: [
					[
						{ role: "first", text: "+ 5 ↔ − 5" },
						{ role: "second", text: "· 3 ↔ : 3" },
					],
				],
			},
		],
		read: (v) =>
			v.dir
				? v.a
					? `Zurück: zuerst ${v.b < 0 ? `+ ${-v.b}` : `− ${v.b}`}, dann : ${signed(v.a)}.`
					: "Mal 0 kannst du nicht rückgängig machen."
				: `Vorwärts: zuerst · ${signed(v.a)}, dann ${v.b < 0 ? `− ${-v.b}` : `+ ${v.b}`}.`,
		orders: [
			{
				hint: "Richtung rückwärts, Start 4, mal −3, plus 5.",
				done: "−7 − 5 = −12, dann −12 : (−3) = 4.",
			},
			{
				hint: "Mal 3 und plus 12. Rechne rückwärts von 0: 0 − 12 = −12, dann : 3.",
				done: "−4 · 3 + 12 = 0. Rückwärts gedacht, vorwärts geprüft.",
			},
			{
				hint: "Mal −5 und plus 20. Rechne rückwärts: 45 − 20 = 25, dann : (−5).",
				done: "−5 · (−5) + 20 = 45.",
			},
		],
		tip: "Mach zuerst das Subtrahieren rückgängig.",
		slips: [
			"Die Reihenfolge stimmt nicht: Zuletzt wurde 3 abgezogen.",
			"So rechnest du weiter, statt umzukehren: Aus − 3 wird + 3.",
		],
		job: "Denk dir ein Zahlenrätsel mit zwei Rechnungen aus!",
		start: "Rückwärts rechne ich zuerst …",
		sample:
			"Rückwärts rechne ich zuerst 26 + 4 = 30, dann 30 : 5 = 6. Die Zahl war 6. Probe: 6 · 5 − 4 = 26.",
		points: [
			"Du kehrst die *letzte* Rechnung zuerst um.",
			"Du machst die *Probe*.",
		],
		plan: { dir: 1, x: 6, a: 5, b: -4 },
		topic: "Das Band läuft rückwärts",
		note: "Die letzte Rechnung zuerst umkehren.",
	},
	{
		id: "te-5-sachaufgaben",
		picture: bakeryPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "5 Packungen", say: "50 Brötchen. 2 Kinder bekommen nur eins!" },
				{ text: "6 Packungen", say: "60 Brötchen. Das reicht, 8 bleiben übrig." },
			],
		},
		finalLook: "2",
		hook: "26 Kinder, jedes will 2 Brötchen. In einer Packung sind 10.",
		found:
			"Packungen gibt es *nur ganz*. Bleibt ein Rest, brauchst du eine mehr.",
		pieces: [
			{
				title: "Verstehen und planen",
				text: "Was ist *gegeben*, was ist *gesucht*? Dann der Plan: erst alle Brötchen ausrechnen, dann durch 10 teilen.",
				look: "0",
				chips: [
					[
						{ role: "first", label: "Kinder", text: "26" },
						{ role: "second", label: "je Kind", text: "2" },
						{ role: "plain", label: "in der Packung", text: "10" },
					],
				],
			},
			{
				title: "Rechne und schau auf den Rest",
				text: "52 : 10 = 5 Rest 2. Auch für den Rest kaufst du eine *volle Packung*. Hier wird immer aufgerundet.",
				look: "2",
				chips: [
					[
						{ role: "plain", text: "52 : 10 = 5 Rest 2" },
						{ role: "result", label: "kaufen", text: "6 Packungen" },
					],
				],
			},
			{
				title: "Passt es zur Sache?",
				text: "Ein *Überschlag* zeigt die Größenordnung: 25 · 2 = 50 Brötchen, also etwa 5 Packungen. Schreib dann einen *Antwortsatz*.",
				lab: { k: 26, s: 2, pack: 2 },
				chips: [
					[
						{ role: "result", label: "passt", text: "6 Packungen" },
						{ role: "warn", label: "kann nicht sein", text: "60 Packungen" },
					],
					[{ role: "rule", label: "Antwort", text: "Wir kaufen 6 Packungen." }],
				],
			},
		],
		read: (v) => {
			const size = [6, 8, 10][v.pack];
			const rest = (v.k * v.s) % size;
			return rest
				? `Rest ${rest}: Dafür brauchst du eine Packung mehr.`
				: "Kein Rest: Alle Packungen werden ganz leer.";
		},
		orders: [
			{
				hint: "28 Kinder. Probiere 2 Brötchen pro Kind und verschiedene Packungen.",
				done: "Kein Rest: Alle Packungen werden ganz leer.",
			},
			{
				hint: "25 Kinder, 2 Brötchen, 8 Stück.",
				done: "50 : 8 = 6 Rest 2. Also 7 Packungen, 6 Brötchen bleiben übrig.",
			},
			{
				hint: "30 Kinder, 4 Brötchen, 10 Stück.",
				done: "120 Brötchen sind genau 12 Packungen.",
			},
		],
		tip: "Runde 28 auf 30 und rechne im Kopf.",
		slips: [
			"Rechne nach: 28 · 150 € wären mehr als 4.000 €.",
			"Ein Überschlag geht immer im Kopf: 420 : 30.",
		],
		job: "Kauf für dein eigenes Klassenfest ein!",
		start: "Wir brauchen …",
		sample:
			"Wir brauchen 22 · 3 = 66 Brötchen. 66 : 8 = 8 Rest 2. Ich kaufe 9 Packungen, 6 Brötchen bleiben übrig. Überschlag: 20 · 3 = 60, das passt.",
		points: [
			"Du nennst die *Rechnung* und den Rest.",
			"Du prüfst mit einem *Überschlag*.",
		],
		plan: { k: 22, s: 3, pack: 1 },
		topic: "Brötchen für die Klasse",
		note: "Verstehen, planen, rechnen, prüfen.",
	},
];
