import { digitSum, divisors, ggt, isPrime, kgv, primeFactors, termSteps } from "../../models";
import { whole } from "../scenes/ink";
import {
	ballPicture,
	cratesPicture,
	pondPicture,
	queuePicture,
	squarePicture,
	tramsPicture,
	treePicture,
	wardrobePicture,
	zoomPicture,
} from "../scenes/s1b";
import type { StudioLesson } from "../types";

export const S1B: StudioLesson[] = [
	{
		id: "nz-10-rechenregeln",
		picture: ballPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "2 + 3 · 4", say: "2 einzelne Bälle und 3 Tüten mit je 4: 2 + 12 = 14." },
				{ text: "(2 + 3) · 4", say: "4 Körbe mit je 2 blauen und 3 orangen: 5 · 4 = 20." },
			],
		},
		finalLook: "1",
		hook: "Zwei Zettel, dieselben Zahlen. Sind es gleich viele Bälle?",
		found:
			"Nein! Die *Klammer* ändert die Reihenfolge und damit das Ergebnis.",
		pieces: [
			{
				title: "Punkt vor Strich",
				text: "Rechne *Mal und Geteilt* vor *Plus und Minus*. Die drei Tüten gehören zusammen, also zuerst 3 · 4.",
				look: "1",
				chips: [
					[
						{ role: "first", text: "2" },
						{ role: "plain", text: "+" },
						{ role: "second", label: "zuerst", text: "3 · 4" },
						{ role: "plain", text: "=" },
						{ role: "result", text: "14" },
					],
				],
			},
			{
				title: "Klammer zuerst",
				text: "Was in der *Klammer* steht, kommt immer zuerst dran. Steht alles auf einer Stufe, rechnest du von links nach rechts.",
				look: "2",
				chips: [
					[{ role: "first", text: "(2 + 3) · 4 = 5 · 4 = 20" }],
					[{ role: "second", text: "20 − 6 − 4 = 14 − 4 = 10" }],
				],
			},
			{
				title: "Potenz vor Punkt",
				text: "2² heißt 2 · 2. Das rechnest du gleich *nach der Klammer*, noch vor Mal und Geteilt.",
				lab: { term: 2, a: 2, b: 3, c: 5 },
				chips: [
					[{ role: "first", text: "5 + 3 · 2²" }],
					[{ role: "second", label: "zuerst 2² = 4", text: "5 + 3 · 4" }],
					[{ role: "result", text: "5 + 12 = 17" }],
				],
			},
			{
				title: "Der Name des Terms",
				text: "Eine Rechnung wie 3 + 4 · 2 heißt *Term*. Die letzte Rechnung gibt ihm den Namen. Hier kommt Plus zuletzt, also ist es eine *Summe*.",
				lab: { term: 0, a: 3, b: 4, c: 2 },
				chips: [
					[
						{ role: "rule", text: "( )" },
						{ role: "rule", text: "Potenz" },
						{ role: "rule", text: "· und :" },
						{ role: "rule", text: "+ und −" },
					],
				],
			},
		],
		read: (v) => {
			const { value, wrong } = termSteps(v.term, v.a, v.b, v.c);
			const first = [
				`Zuerst ${v.b} · ${v.c} = ${v.b * v.c}.`,
				`Zuerst die Klammer: ${v.a} + ${v.b} = ${v.a + v.b}.`,
				`Zuerst ${v.a}² = ${v.a * v.a}, dann ${v.b} · ${v.c} = ${v.b * v.c}.`,
			][v.term];
			return `${first} ${value === wrong ? "" : `Stur von links wären es ${whole(wrong)}.`}`.trim();
		},
		orders: [
			{
				hint: "a = 2, b = 3, c = 4 und der Term ohne Klammer.",
				done: "2 + 12 = 14. Stur von links wären es falsche 20.",
			},
			{
				hint: "Die Summe in der Klammer mal c soll 20 sein. Zum Beispiel 5 · 4.",
				done: "20 getroffen: erst die Klammer, dann mal.",
			},
			{
				hint: "Probiere a = 2: 4 und dann noch 15. Oder a = 3: 9 und dann noch 10.",
				done: "19! Erst die Potenz, dann Punkt, dann Strich.",
			},
		],
		tip: "Punkt vor Strich: Was rechnest du zuerst?",
		slips: [
			"20 kommt heraus, wenn du stur von links rechnest. Hier steht keine Klammer.",
			"24 wäre 2 · 3 · 4. Vor der 3 steht aber ein Plus.",
		],
		job: "Schreib deinen eigenen Rechenzettel!",
		start: "Zuerst rechne ich …",
		sample:
			"Zuerst rechne ich 6 · 3 = 18, denn Punkt kommt vor Strich. Dann addiere ich 5. Mein Ergebnis ist 23.",
		points: [
			"Du sagst, was du *zuerst* rechnest.",
			"Du nennst die *Regel* dafür.",
		],
		plan: { term: 0, a: 5, b: 6, c: 3 },
		topic: "Tüten und Körbe",
		note: "Klammer, Potenz, Punkt, Strich.",
	},
	{
		id: "nz-11-rechengesetze",
		picture: cratesPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "17 und 36", say: "53. Und jetzt noch 83 dazu? Das ist mühsam." },
				{ text: "17 und 83", say: "Genau 100! Die 36 noch dazu: 136." },
				{ text: "36 und 83", say: "119. Und dann noch 17? Das geht leichter." },
			],
		},
		finalLook: "2",
		hook: "Drei Kisten, eine Summe. Welche zwei zählst du zuerst zusammen?",
		found:
			"Beim Addieren darfst du *vertauschen*. Such das Paar mit der *runden Zahl*!",
		pieces: [
			{
				title: "Vertauschen",
				text: "Bei Plus und Mal ist die Reihenfolge egal. Das ist das *Kommutativgesetz*.",
				lab: { law: 0, a: 17, b: 23, c: 1 },
				chips: [
					[{ role: "first", text: "a + b = b + a" }],
					[{ role: "second", text: "a · b = b · a" }],
				],
			},
			{
				title: "Anders zusammenfassen",
				text: "In reinen Summen und reinen Produkten darfst du die Klammern verschieben. Das ist das *Assoziativgesetz*.",
				lab: { law: 1, a: 25, b: 4, c: 37 },
				chips: [
					[{ role: "first", text: "25 · 37 · 4" }],
					[{ role: "result", label: "geschickt", text: "(25 · 4) · 37 = 3.700" }],
				],
			},
			{
				title: "Verteilen und ausklammern",
				text: "Der Faktor vor der Klammer gehört zu *beiden* Teilen. Das ist das *Distributivgesetz*. Es gilt auch rückwärts.",
				lab: { law: 2, a: 7, b: 10, c: 2 },
				chips: [
					[{ role: "first", label: "verteilen", text: "7 · 102 = 700 + 14" }],
					[{ role: "second", label: "ausklammern", text: "48 · 17 + 52 · 17 = 100 · 17" }],
				],
			},
			{
				title: "Vorsicht bei Minus und Geteilt",
				text: "Hier darfst du *nicht* vertauschen: 8 − 3 ist 5, aber 3 − 8 ist etwas anderes. Auch die Klammern bleiben stehen.",
				look: "2",
				chips: [
					[{ role: "warn", text: "8 − 3 ≠ 3 − 8" }],
					[{ role: "warn", text: "12 : 4 ≠ 4 : 12" }],
				],
			},
		],
		read: (v) =>
			[
				"Vertauscht, aber beide Streifen sind gleich lang.",
				v.a * v.b === v.b * v.c
					? "Beide Wege führen zum selben Ergebnis."
					: `Oben zuerst ${whole(v.a * v.b)}, unten zuerst ${whole(v.b * v.c)}. Am Ende dasselbe.`,
				`Blau sind ${whole(v.a * v.b)}, orange sind ${whole(v.a * v.c)}.`,
			][v.law],
		orders: [
			{
				hint: "Kommutativgesetz wählen, dann a = 17 und b = 23.",
				done: "17 + 23 = 23 + 17. Beide Streifen sind 40 lang.",
			},
			{
				hint: "Assoziativgesetz, a = 25, b = 4, c = 37.",
				done: "25 · 4 = 100 zuerst. Dann ist der Rest Kopfrechnen: 3.700.",
			},
			{
				hint: "Distributivgesetz, a = 7, b = 10, c = 2.",
				done: "70 + 14 = 84. Zwei leichte Aufgaben statt 7 · 12.",
			},
		],
		tip: "103 wurde in 100 + 3 zerlegt. Was passiert mit der 6?",
		slips: [
			"Beim Vertauschen stünde da 103 · 6. Hier wird zerlegt.",
			"Da würden nur Klammern verschoben. Hier entstehen zwei Produkte.",
		],
		job: "Erfinde eine Rechnung, die mit einem Trick leicht wird!",
		start: "Ich rechne zuerst …",
		sample:
			"Ich rechne zuerst 25 · 4 = 100. Dann ist 100 · 9 = 900 ganz leicht. Ich habe das Assoziativgesetz benutzt.",
		points: [
			"Du nennst das *Paar* mit der runden Zahl.",
			"Du nennst das *Rechengesetz*.",
		],
		plan: { law: 1, a: 25, b: 4, c: 9 },
		topic: "Kisten geschickt stapeln",
		note: "Runde Zahlen zuerst.",
	},
	{
		id: "nz-12-potenzen",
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
				title: "Kurz geschrieben",
				text: "Eine *Potenz* ist ein Produkt aus gleichen Faktoren. Die Hochzahl zählt, wie oft der Faktor vorkommt.",
				lab: { base: 2, exp: 5 },
				chips: [
					[{ role: "first", text: "2 · 2 · 2 · 2 · 2" }],
					[{ role: "result", text: "2⁵ = 32" }],
				],
			},
			{
				title: "Die Namen",
				text: "Unten steht die *Basis*, oben der *Exponent*. Das Ergebnis heißt *Potenzwert*.",
				lab: { base: 7, exp: 3 },
				chips: [
					[
						{ role: "first", label: "Basis", text: "7" },
						{ role: "second", label: "Exponent", text: "3" },
						{ role: "result", label: "Potenzwert", text: "343" },
					],
				],
			},
			{
				title: "Nicht malnehmen!",
				text: "Der Exponent ist *kein Faktor*. 5³ heißt 5 · 5 · 5, nicht 5 · 3.",
				lab: { base: 5, exp: 3 },
				chips: [
					[{ role: "result", label: "richtig", text: "5³ = 125" }],
					[{ role: "warn", label: "falsch", text: "5 · 3 = 15" }],
				],
			},
			{
				title: "Quadratzahlen bis 400",
				text: "Lerne sie auswendig, du brauchst sie ständig. Bis 10² kennst du sie vom Einmaleins.",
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
		],
		read: (v) =>
			v.exp === 1
				? "Nur ein Faktor: Die Zahl bleibt, wie sie ist."
				: v.exp === 2
					? `${v.base} · ${v.base}: ein Quadrat aus Platten.`
					: `Der Faktor ${v.base} kommt ${v.exp}-mal vor.`,
		orders: [
			{
				hint: "Basis 15, Exponent 2.",
				done: "15 · 15 = 225. Das ist nicht 15 · 2 = 30.",
			},
			{
				hint: "Fünf Faktoren 2: Basis 2, Exponent 5.",
				done: "2, 4, 8, 16, 32: fünf Stockwerke mit dem Faktor 2.",
			},
			{
				hint: "Exponent 2. Welche Zahl mal sich selbst ist 400?",
				done: "20 · 20 = 400. Das ist 20².",
			},
		],
		tip: "Unten steht die Basis. Wie heißt die Zahl oben?",
		slips: [
			"Die Basis ist die große Zahl unten: Das ist die 7.",
			"Der Potenzwert ist das Ergebnis: 7 · 7 · 7 = 343.",
		],
		job: "Pflastere deinen eigenen Platz!",
		start: "Meine Potenz bedeutet …",
		sample:
			"Meine Potenz 12² bedeutet 12 · 12. Das sind 144 Platten. Die Basis ist 12, der Exponent ist 2.",
		points: [
			"Du schreibst die Potenz als *Produkt*.",
			"Du nennst *Basis* und *Exponent*.",
		],
		plan: { base: 12, exp: 2 },
		topic: "Der quadratische Marktplatz",
		note: "Der Exponent zählt die Faktoren.",
	},
	{
		id: "nz-13-zehnerpotenzen",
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
				text: "Zähle die Nullen am Ende und schreibe sie als *Zehnerpotenz*. 350.000 hat hinter der 35 vier Nullen.",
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
				title: "Vergleichen",
				text: "Beim Vergleichen zählen beide Teile. Schreib die Zahlen im Zweifel aus.",
				lab: { a: 2, n: 6 },
				chips: [
					[{ role: "first", text: "2 · 10⁶ = 2.000.000" }],
					[{ role: "second", text: "9 · 10⁵ = 900.000" }],
					[{ role: "result", text: "2 · 10⁶ > 9 · 10⁵" }],
				],
			},
		],
		read: (v) =>
			`Hinter der ${v.a} ${v.n === 1 ? "steht eine Null" : `stehen ${v.n} Nullen`}.`,
		orders: [
			{
				hint: "Eine Million hat sechs Nullen. Vorne steht die 1.",
				done: "1 · 10⁶ = 1.000.000. Das ist eine Million.",
			},
			{
				hint: "Nimm 35 als vordere Zahl. Wie viele Nullen fehlen dann?",
				done: "35 · 10⁴: Vier Nullen hinter der 35.",
			},
			{
				hint: "Vorne 15, Exponent 7.",
				done: "150.000.000 km bis zur Sonne. So viele Nullen verzählt man leicht.",
			},
		],
		tip: "10⁵ hat fünf Nullen. Häng sie an die 4.",
		slips: [
			"4.000.000 hat sechs Nullen. Der Exponent ist aber 5.",
			"40.000 hat nur vier Nullen.",
		],
		job: "Schreib eine riesige Zahl ganz kurz!",
		start: "Der Exponent in meiner Zahl …",
		sample:
			"Der Exponent in meiner Zahl 8 · 10⁹ zählt neun Nullen. Ausgeschrieben sind das 8.000.000.000, also 8 Milliarden.",
		points: [
			"Du sagst, was der *Exponent* zählt.",
			"Du nennst die *ausgeschriebene* Zahl.",
		],
		plan: { a: 8, n: 9 },
		topic: "Vom Fußballplatz zur Erde",
		note: "Der Exponent zählt die Nullen.",
	},
	{
		id: "nz-14-wachstum",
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
			"Einen Tag vorher war noch der *halbe* Teich frei! Verdoppeln wächst *immer schneller*.",
		pieces: [
			{
				title: "Immer mal 2",
				text: "Wird die Anzahl in jedem Schritt *vervielfacht*, wächst sie *exponentiell*. Der Exponent zählt die Schritte.",
				look: "3",
				chips: [
					[
						{ role: "first", label: "1 Tag", text: "2¹ = 2" },
						{ role: "first", label: "2 Tage", text: "2² = 4" },
						{ role: "result", label: "3 Tage", text: "2³ = 8" },
					],
				],
			},
			{
				title: "Zellen und Bakterien",
				text: "Eine Zelle teilt sich in zwei, die beiden teilen sich wieder. Nach 10 Teilungen sind es *1.024* Zellen.",
				lab: { f: 0, n: 10 },
				chips: [
					[{ role: "second", label: "verdoppeln", text: "2¹⁰ = 1.024" }],
					[{ role: "first", label: "nur 2 dazuzählen", text: "1 + 10 · 2 = 21" }],
				],
			},
			{
				title: "Vorsicht, Kettenmail!",
				text: "Du schickst eine Nachricht an 3 Personen, jede davon wieder an 3. In *Runde 4* bekommen sie schon 81 Personen.",
				lab: { f: 1, n: 4 },
				chips: [
					[{ role: "first", text: "3 · 3 · 3 · 3" }],
					[{ role: "result", label: "Runde 4", text: "3⁴ = 81" }],
				],
			},
		],
		read: (v) => {
			const f = [2, 3, 10][v.f];
			return v.n
				? `${v.n === 1 ? "Ein Schritt" : `${v.n} Schritte`}, jedes Mal mal ${f}.`
				: "Noch kein Schritt: Am Anfang ist es eins.";
		},
		orders: [
			{
				hint: "Zellteilung wählen. Wie oft musst du verdoppeln, bis 1.024 dasteht?",
				done: "10 Teilungen: 2¹⁰ = 1.024.",
			},
			{
				hint: "Kettenmail wählen: 3, 9, 27, 81 …",
				done: "Runde 5: 3 · 3 · 3 · 3 · 3 = 243.",
			},
			{
				hint: "Faktor 10 wählen. Eine Million hat sechs Nullen.",
				done: "Nach 6 Schritten sind es 10⁶, also eine Million.",
			},
		],
		tip: "Verdopple fünfmal: 1, 2, 4 …",
		slips: [
			"10 wäre 5 · 2. Es kommen aber nicht immer 2 dazu, es verdoppelt sich.",
			"25 wäre 5². Der Faktor ist aber 2, und zwar fünfmal.",
		],
		job: "Lass etwas wachsen! Was verdoppelt sich bei dir?",
		start: "Nach … Schritten …",
		sample:
			"Nach 8 Schritten sind es 256 Bakterien. Ich rechne 2 · 2 · 2 · 2 · 2 · 2 · 2 · 2. Beim Dazuzählen wären es nur 17.",
		points: [
			"Du nennst den *Faktor* und die *Schritte*.",
			"Du vergleichst mit dem *Dazuzählen*.",
		],
		plan: { f: 0, n: 8 },
		topic: "Der Teich, der plötzlich voll ist",
		note: "Faktor hoch Anzahl der Schritte.",
	},
	{
		id: "nz-15-teilbarkeit",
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
				text: "Bei 2, 5 und 10 genügt die *letzte Ziffer*. Bei 4 schaust du auf die letzten *zwei* Ziffern.",
				lab: { n: 236 },
				chips: [
					[
						{ role: "first", label: ": 2", text: "gerade" },
						{ role: "first", label: ": 5", text: "0 oder 5" },
						{ role: "first", label: ": 10", text: "0" },
					],
					[{ role: "second", label: "236 : 4", text: "36 ist durch 4 teilbar" }],
				],
			},
			{
				title: "Die Quersumme",
				text: "Zähle alle Ziffern zusammen: Das ist die *Quersumme*. Sie entscheidet, ob eine Zahl durch 3 oder 9 teilbar ist.",
				lab: { n: 123 },
				chips: [
					[{ role: "first", label: "123", text: "1 + 2 + 3 = 6" }],
					[
						{ role: "result", label: "durch 3", text: "ja" },
						{ role: "warn", label: "durch 9", text: "nein" },
					],
				],
			},
			{
				title: "Alle Teiler finden",
				text: "Suche sie in *Paaren*: 1 · 12, 2 · 6, 3 · 4. Alle zusammen sind die *Teilermenge*.",
				lab: { n: 12 },
				chips: [[{ role: "result", text: "T₁₂ = {1; 2; 3; 4; 6; 12}" }]],
			},
		],
		read: (v) => {
			const sum = digitSum(v.n);
			const own = divisors(v.n).length;
			return `Quersumme ${sum}: ${sum % 9 === 0 ? "durch 3 und 9 teilbar" : sum % 3 === 0 ? "durch 3 teilbar, nicht durch 9" : "nicht durch 3 teilbar"}. ${own} Teiler.`;
		},
		orders: [
			{
				hint: "Durch 2 und 5 teilbar: Die letzte Ziffer ist 0. Die Quersumme muss durch 3 gehen.",
				done: "Durch 2, 3 und 5 teilbar, also auch durch 30.",
			},
			{
				hint: "Die Quersumme ist 9, die letzte Ziffer ist ungerade.",
				done: "117: Quersumme 1 + 1 + 7 = 9, und die 7 ist ungerade.",
			},
			{
				hint: "Probiere Vielfache von 12, zum Beispiel 60.",
				done: "Zwölf Teiler, also sechs Paare.",
			},
		],
		tip: "Rechne die drei Quersummen aus.",
		slips: [
			"117 hat die Quersumme 9. Das geht auch durch 9.",
			"125 hat die Quersumme 8. Das geht nicht einmal durch 3.",
		],
		job: "Such dir eine Zahl und finde alle ihre Teiler!",
		start: "Meine Zahl ist teilbar durch …",
		sample:
			"Meine Zahl 45 ist teilbar durch 5, denn sie endet auf 5. Sie ist auch durch 9 teilbar: Die Quersumme ist 4 + 5 = 9.",
		points: [
			"Du nennst einen *Teiler*.",
			"Du begründest ihn mit einer *Regel*.",
		],
		plan: { n: 45 },
		topic: "Reihen ohne Rest",
		note: "Endziffern und Quersumme verraten es.",
	},
	{
		id: "nz-16-primfaktoren",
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
				text: "Gleiche Faktoren schreibst du als *Potenz*. Das ist die *Primfaktorzerlegung*. Zu jeder Zahl gibt es nur eine.",
				lab: { n: 36 },
				chips: [
					[{ role: "result", label: "richtig", text: "36 = 2² · 3²" }],
					[{ role: "warn", label: "noch nicht fertig", text: "36 = 4 · 9" }],
				],
			},
		],
		read: (v) =>
			isPrime(v.n)
				? `${v.n} hat genau zwei Teiler: 1 und ${v.n}.`
				: `${primeFactors(v.n).length} Primfaktoren: ${primeFactors(v.n).join(" · ")}.`,
		orders: [
			{
				hint: "Tippe 60 ein.",
				done: "60 = 2² · 3 · 5. Vier Blätter, alles Primzahlen.",
			},
			{
				hint: "Probiere die Zahlen nach 100. Welche hat nur ein Blatt?",
				done: "101 lässt sich nicht zerlegen. Sie ist eine Primzahl.",
			},
			{
				hint: "Rechne 2 · 2 · 2 · 2 · 2 · 2 · 2.",
				done: "128 = 2⁷: sieben Blätter mit der 2.",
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
		id: "nz-17-ggt-kgv",
		picture: tramsPicture,
		explore: {
			kind: "slide",
			from: "jetzt",
			to: "12 min",
			label: "Die Zeit vergeht",
			stops: [
				"Jetzt fahren beide Bahnen zusammen ab.",
				"Nach 4 Minuten kommt nur die rote Bahn.",
				"Nach 6 Minuten kommt nur die blaue Bahn.",
				"Nach 8 Minuten kommt wieder nur die rote.",
				"Nach 12 Minuten stehen beide wieder da!",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Rot fährt alle 4 Minuten, Blau alle 6. Wann treffen sie sich wieder?",
		found:
			"Nach 12 Minuten. 12 ist die kleinste Zahl, die in *beiden* Reihen vorkommt: das *kgV*.",
		pieces: [
			{
				title: "kgV: wieder treffen",
				text: "Das *kleinste gemeinsame Vielfache* ist die kleinste Zahl in beiden Vielfachenreihen. Du brauchst es, wenn sich etwas wiedertrifft.",
				look: "4",
				chips: [
					[{ role: "first", label: "von 4", text: "4, 8, 12, …" }],
					[{ role: "second", label: "von 6", text: "6, 12, …" }],
					[{ role: "result", text: "kgV(4; 6) = 12" }],
				],
			},
			{
				title: "ggT: gleich verteilen",
				text: "Der *größte gemeinsame Teiler* ist die größte Zahl, die beide teilt. Du brauchst ihn beim Verteilen in gleiche Teile.",
				look: "5",
				chips: [
					[{ role: "first", label: "von 12", text: "1, 2, 3, 4, 6, 12" }],
					[{ role: "second", label: "von 18", text: "1, 2, 3, 6, 9, 18" }],
					[{ role: "result", text: "ggT(12; 18) = 6" }],
				],
			},
			{
				title: "Nichts gemeinsam",
				text: "Haben zwei Zahlen nur den Teiler 1 gemeinsam, heißen sie *teilerfremd*. Dann ist ihr ggT 1.",
				lab: { a: 8, b: 9 },
				chips: [
					[{ role: "first", text: "ggT(8; 9) = 1" }],
					[{ role: "result", text: "kgV(8; 9) = 72" }],
				],
			},
		],
		read: (v) => {
			const [g, k] = [ggt(v.a, v.b), kgv(v.a, v.b)];
			return v.a === v.b
				? "Zwei gleiche Zahlen: ggT und kgV sind die Zahl selbst."
				: g === 1
					? "Teilerfremd: Nur die 1 teilt beide."
					: k === Math.max(v.a, v.b)
						? `${Math.min(v.a, v.b)} ist ein Teiler von ${k}. Darum ist das kgV schon ${k}.`
						: `${g} teilt beide Zahlen. Bei ${whole(k)} treffen sie sich.`;
		},
		orders: [
			{
				hint: "Erste Zahl 12, zweite Zahl 18.",
				done: "Beide zerfallen in 6er-Stücke. Bei 36 treffen sie sich.",
			},
			{
				hint: "Der ggT soll 1 sein. Probiere zwei Nachbarzahlen wie 8 und 9.",
				done: "Teilerfremd: Nur die 1 teilt beide.",
			},
			{
				hint: "Die kleinere Zahl muss die größere teilen, zum Beispiel 5 und 20.",
				done: "Die kleine Zahl teilt die große. Darum ist die große schon das kgV.",
			},
		],
		tip: "Schreib beide Reihen auf: 12, 24, 36 … und 15, 30, 45 …",
		slips: [
			"Nach 3 Minuten fährt noch gar kein Bus. Gesucht ist ein Vielfaches.",
			"Bei 180 treffen sie sich auch. Aber vorher schon einmal!",
		],
		job: "Stell zwei Bahnen ein! Wann treffen sie sich?",
		start: "Meine Bahnen treffen sich …",
		sample:
			"Meine Bahnen treffen sich nach 24 Minuten. Die eine fährt alle 6, die andere alle 8 Minuten. 24 ist die kleinste Zahl in beiden Reihen.",
		points: [
			"Du nennst *beide* Takte.",
			"Du sagst, warum es das *kgV* ist.",
		],
		plan: { a: 6, b: 8 },
		topic: "Wann treffen sich die Bahnen?",
		note: "Verteilen: ggT. Wiedertreffen: kgV.",
	},
	{
		id: "nz-18-kombinatorik",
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
				text: "Das *Zählprinzip*: Multipliziere die Anzahlen der Entscheidungen. Dann musst du den Baum nicht zeichnen.",
				lab: { t: 3, h: 2, s: 2 },
				chips: [
					[{ role: "first", text: "3 · 2 · 2" }],
					[{ role: "result", text: "12 Outfits" }],
				],
			},
			{
				title: "Wenn etwas nur einmal geht",
				text: "3 Kinder auf 3 Stühlen: Das erste hat 3 Plätze zur Wahl, das zweite noch 2, das dritte noch 1.",
				lab: { t: 3, h: 2, s: 1 },
				chips: [
					[{ role: "first", text: "3 · 2 · 1" }],
					[{ role: "result", text: "6 Sitzordnungen" }],
				],
			},
			{
				title: "Oder als Tabelle",
				text: "Auch eine *Tabelle* zeigt alle Möglichkeiten: Jede Spalte ist ein T-Shirt, jede Zeile eine Hose.",
				look: "3",
				chips: [
					[
						{ role: "first", text: "rot–blau" },
						{ role: "first", text: "blau–blau" },
						{ role: "first", text: "grün–blau" },
					],
					[
						{ role: "second", text: "rot–braun" },
						{ role: "second", text: "blau–braun" },
						{ role: "second", text: "grün–braun" },
					],
				],
			},
		],
		read: (v) =>
			`Zu jedem T-Shirt ${v.h === 1 ? "gehört 1 Hose" : `gehören ${v.h} Hosen`}, zu jeder Hose ${v.s === 1 ? "1 Paar" : `${v.s} Paar`} Schuhe.`,
		orders: [
			{
				hint: "T-Shirts 3, Hosen 2, Schuhe 1.",
				done: "3 · 2 · 1 = 6. Sechs Punkte ganz rechts.",
			},
			{
				hint: "3 · 3 sind 9. Wie viele Paar Schuhe machen daraus 18?",
				done: "3 · 3 · 2 = 18: Mit dem zweiten Paar verdoppelt sich alles.",
			},
			{
				hint: "Stelle überall die größte Zahl ein.",
				done: "4 · 4 · 3 = 48 Outfits aus nur 11 Sachen!",
			},
		],
		tip: "Zu jeder Sorte passen 3 Soßen.",
		slips: [
			"5 + 3 zählt nur Sorten und Soßen, nicht die Becher.",
			"53 sind einfach zwei Ziffern nebeneinander. Rechne 5 · 3.",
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
];
