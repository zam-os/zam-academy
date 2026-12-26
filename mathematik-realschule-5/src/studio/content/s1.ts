import { roman, roundTo } from "../../models";
import { whole } from "../scenes/ink";
import {
	barsPicture,
	cinemaPicture,
	gatePicture,
	hillPicture,
	lightsPicture,
	rayPicture,
	receiptPicture,
	tenPicture,
	towerPicture,
} from "../scenes/s1";
import type { StudioLesson } from "../types";

const times = (n: number): string => (n === 1 ? "einmal" : `${n}-mal`);
const POWERS = [
	"eins",
	"zehn",
	"hundert",
	"tausend",
	"zehntausend",
	"hunderttausend",
	"eine Million",
	"zehn Millionen",
	"hundert Millionen",
	"eine Milliarde",
	"zehn Milliarden",
	"hundert Milliarden",
	"eine Billion",
];

export const S1: StudioLesson[] = [
	{
		id: "nz-1-zahlenmenge",
		picture: towerPicture,
		explore: {
			kind: "beats",
			calls: [
				"Noch ein Stockwerk!",
				"Viel höher bauen",
				"Bis über die Wolken",
				"Noch weiter!",
			],
			captions: [
				"Das oberste Stockwerk hat die Nummer 9.",
				"Eins mehr: Jetzt ist die 10 oben.",
				"Nach der 99 kommt die 100.",
				"Nach 999.999 kommt eine Million. Noch eins passt immer.",
				"Nach 999.999.999 kommt eine Milliarde. Und es geht weiter!",
			],
		},
		finalLook: "3",
		hook: "Wann ist dieses Hochhaus fertig?",
		found:
			"Nie! Auf jedes Stockwerk passt noch eins. Darum gibt es *keine größte Zahl*.",
		pieces: [
			{
				title: "Zählen ohne Ende",
				text: "1, 2, 3, 4 … sind die *natürlichen Zahlen*. Ihre Menge heißt ℕ. Nimmst du die Null dazu, schreibst du ℕ₀.",
				look: "0",
				chips: [
					[{ role: "first", text: "ℕ = {1; 2; 3; …}" }],
					[{ role: "second", text: "ℕ₀ = {0; 1; 2; 3; …}" }],
				],
			},
			{
				title: "Die Nachbarn einer Zahl",
				text: "Der *Nachfolger* ist um 1 größer, der *Vorgänger* um 1 kleiner. Jede Zahl hat einen Nachfolger.",
				lab: { digit: 1, exp: 6 },
				chips: [
					[
						{ role: "first", label: "Vorgänger", text: "Zahl − 1" },
						{ role: "second", label: "Nachfolger", text: "Zahl + 1" },
					],
				],
			},
			{
				title: "Große Namen",
				text: "Tausend Tausender sind eine *Million*, tausend Millionen eine *Milliarde*. Danach kommen Billion und Billiarde.",
				look: "4",
				chips: [
					[
						{ role: "first", label: "6 Nullen", text: "Million" },
						{ role: "second", label: "9 Nullen", text: "Milliarde" },
						{ role: "result", label: "12 Nullen", text: "Billion" },
					],
				],
			},
		],
		read: (v) =>
			`${whole(v.digit)} mit ${v.exp} ${v.exp === 1 ? "Null" : "Nullen"}. ${v.digit === 1 ? `Das ist ${POWERS[v.exp]}.` : "Der Nachfolger ist um 1 größer."}`,
		orders: [
			{
				hint: "Eine Million ist eine 1 mit sechs Nullen.",
				done: "Eine Million: eine 1 mit sechs Nullen. Der Vorgänger ist 999.999.",
			},
			{
				hint: "Eine Milliarde hat neun Nullen. Vorn steht hier die 5.",
				done: "5 Milliarden: eine 5 mit neun Nullen.",
			},
			{
				hint: "Nimm die größte Ziffer und so viele Nullen, wie es geht.",
				done: "9 Billionen! Und oben passt trotzdem noch ein Stockwerk drauf.",
			},
		],
		tip: "Denk an den Nachfolger.",
		slips: [
			"Aufschreiben geht immer, die Zahl wird nur länger. Was kannst du zu jeder Zahl addieren?",
			"Nach der Billion kommt die Billiarde. Es hört nicht auf.",
		],
		job: "Baue ein Stockwerk mit deiner Lieblingszahl!",
		start: "Es gibt keine größte Zahl, weil …",
		sample:
			"Es gibt keine größte Zahl, weil jede Zahl einen Nachfolger hat. Der ist um 1 größer. Auf mein Stockwerk passt also immer noch eins.",
		points: [
			"Jede Zahl hat einen *Nachfolger*.",
			"Er ist *um 1 größer*.",
		],
		plan: { digit: 3, exp: 6 },
		topic: "Das Hochhaus ohne Ende",
		note: "Auf jedes Stockwerk passt noch eins.",
	},
	{
		id: "nz-2-stufenzahlen",
		picture: tenPicture,
		explore: {
			kind: "slide",
			from: "Fenster",
			to: "Stadt",
			label: "Vom Fenster bis zur Stadt",
			stops: [
				"Ein Fenster.",
				"10 Fenster sind ein Stockwerk.",
				"10 Stockwerke sind ein Haus: 100 Fenster.",
				"10 Häuser sind eine Straße: 1.000 Fenster.",
				"10 Straßen sind eine Stadt: 10.000 Fenster.",
			],
			goal: 4,
		},
		finalLook: "4",
		hook: "Wie viele Fenster hat unsere Stadt?",
		found:
			"Jeder Schritt macht *10-mal* so viel. So sind alle unsere Zahlen gebaut.",
		pieces: [
			{
				title: "Immer zehn auf einmal",
				text: "1, 10, 100, 1.000 … heißen *Stufenzahlen*. Zehn von einer Sorte ergeben eins von der nächsten.",
				look: "3",
				chips: [
					[
						{ role: "first", text: "1" },
						{ role: "first", text: "10" },
						{ role: "first", text: "100" },
						{ role: "first", text: "1.000" },
						{ role: "result", label: "immer", text: "· 10" },
					],
				],
			},
			{
				title: "Die Stelle entscheidet",
				text: "Eine Stelle weiter *links* ist dieselbe Ziffer 10-mal so viel wert. Darum heißt unser System *Stellenwertsystem*.",
				lab: { ht: 4, zt: 6, t: 0, h: 2, z: 1, e: 8 },
				chips: [
					[
						{ role: "first", label: "die 6 in 460.218", text: "60.000" },
						{ role: "second", label: "die 2 in 460.218", text: "200" },
					],
				],
			},
			{
				title: "Die Null hält den Platz frei",
				text: "Mit den Ziffern 0 bis 9 schreibst du jede Zahl. Die *0* zeigt: An dieser Stelle ist nichts.",
				lab: { ht: 4, zt: 0, t: 7, h: 0, z: 5, e: 0 },
				chips: [
					[{ role: "plain", text: "4 · 100.000 + 7 · 1.000 + 5 · 10" }],
					[{ role: "result", text: "407.050" }],
				],
			},
		],
		read: (v) => {
			const digits = [v.ht, v.zt, v.t, v.h, v.z, v.e];
			const first = digits.findIndex((n) => n > 0);
			const gaps = digits.slice(first + 1).filter((n) => n === 0).length;
			return first < 0
				? "Alle Stapel sind leer: Das ist die Null."
				: gaps
					? `${gaps === 1 ? "Eine Null hält eine Stelle" : `${gaps} Nullen halten Stellen`} frei.`
					: "Keine Stelle ist leer.";
		},
		orders: [
			{
				hint: "Lies von links: 4 HT, 0 ZT, 7 T, 0 H, 5 Z, 0 E.",
				done: "407.050: Drei Nullen halten die leeren Stellen frei.",
			},
			{
				hint: "Nur ein Stapel hat einen Stein, und zwar ganz links.",
				done: "100.000: eine Stufenzahl. Eine 1 und fünf Nullen.",
			},
			{
				hint: "3.000 sind 3 Tausender. Alle anderen Stapel sind leer.",
				done: "3 Tausender. Bei den Hundertern wäre dieselbe 3 nur 300 wert.",
			},
		],
		tip: "Zähle die Stellen von rechts: E, Z, H, T, ZT, HT.",
		slips: [
			"6.000 hieße: Die 6 steht bei den Tausendern. Dort steht aber die 0.",
			"600.000 hieße: Die 6 steht ganz vorn. Dort steht aber die 4.",
		],
		job: "Baue eine Zahl, in der mindestens eine Null vorkommt!",
		start: "Die Null in meiner Zahl …",
		sample:
			"Meine Zahl ist 520.300. Die Null bei den Tausendern hält die Stelle frei. Ohne die Nullen stünde da nur 523.",
		points: [
			"Du nennst *deine Zahl*.",
			"Du sagst, wozu die *Null* da ist.",
		],
		plan: { ht: 5, zt: 2, t: 0, h: 3, z: 0, e: 0 },
		topic: "Zehn Fenster, zehn Häuser",
		note: "Die Stelle sagt, was die Ziffer wert ist.",
	},
	{
		id: "nz-3-zahlenstrahl",
		picture: rayPicture,
		explore: {
			kind: "slide",
			from: "0",
			to: "100",
			label: "Straßenbahn fahren",
			stops: [
				"Von 0 bis 100 sind es 5 gleiche Abschnitte.",
				"100 : 5 = 20. Hier ist die 20.",
				"Zwei Abschnitte: 40.",
				"Drei Abschnitte: 60.",
				"Vier Abschnitte: 80.",
				"Fünf Abschnitte: 100. Angekommen!",
			],
			goal: 5,
		},
		finalLook: "3",
		hook: "Fahr los! Welche Zahlen fehlen an den Haltestellen?",
		found:
			"Erst den Wert *eines Abschnitts* ausrechnen, dann die Abschnitte zählen.",
		pieces: [
			{
				title: "Was ist ein Abschnitt wert?",
				text: "Teile den *Unterschied* der beiden Zahlen durch die Anzahl der gleichen Abschnitte. Zähle die Zwischenräume, nicht die Striche.",
				look: "1",
				chips: [
					[{ role: "first", label: "von 0 bis 100", text: "100 : 5 = 20" }],
					[{ role: "result", label: "dritter Strich", text: "3 · 20 = 60" }],
				],
			},
			{
				title: "Rechts ist größer",
				text: "Auf dem *Zahlenstrahl* sind die Zahlen geordnet. Die Spitze von < und > zeigt immer zur kleineren Zahl.",
				lab: { scale: 2, k: 13 },
				chips: [
					[
						{ role: "first", label: "kleiner als", text: "60 < 80" },
						{ role: "second", label: "größer als", text: "1.300 > 1.000" },
					],
				],
			},
			{
				title: "Selbst einteilen",
				text: "Wähle die *Einteilung* so, dass alle Zahlen auf den Strahl passen und du sie gut unterscheiden kannst.",
				lab: { scale: 3, k: 16 },
				chips: [
					[{ role: "plain", label: "für 1.200, 3.500 und 4.800", text: "ein Strich = 100" }],
				],
			},
		],
		read: (v) => {
			const value = v.k * [1, 10, 100, 1000][v.scale];
			return `Die Bahn steht bei ${whole(value)}. ${value < 1000 ? `${whole(value)} < 1.000` : value > 1000 ? `${whole(value)} > 1.000` : "Genau 1.000!"}`;
		},
		orders: [
			{
				hint: "Ein Teilstrich ist 10 wert. Zähle: 10, 20, 30 …",
				done: "7 Teilstriche zu je 10: Das ist 70.",
			},
			{
				hint: "Ein Teilstrich ist 100 wert. 1.300 liegt rechts von 1.000.",
				done: "13 Teilstriche zu je 100. 1.300 liegt rechts von 1.000, also ist 1.300 größer.",
			},
			{
				hint: "Mit 100 pro Strich endet die Linie bei 2.000. Nimm größere Schritte.",
				done: "Mit 1.000 pro Teilstrich passt die 16.000 auf die Linie.",
			},
		],
		tip: "Alle drei Zahlen sollen auf den Strahl passen und gut zu unterscheiden sein.",
		slips: [
			"Dann bräuchtest du 4.800 Striche. So lang ist kein Heft.",
			"Dann lägen alle drei Zahlen fast auf demselben Punkt.",
		],
		job: "Fahr an deine eigene Haltestelle!",
		start: "Ein Teilstrich bedeutet …",
		sample:
			"Ein Teilstrich bedeutet 100. Meine Bahn steht am achten Strich, also bei 800. Das liegt links von 1.000, darum ist 800 kleiner.",
		points: [
			"Du sagst, was *ein Teilstrich* bedeutet.",
			"Du vergleichst mit *einer anderen Zahl*.",
		],
		plan: { scale: 2, k: 8 },
		topic: "Mit der Straßenbahn am Zahlenstrahl",
		note: "Erst den Teilstrich klären, dann ablesen.",
	},
	{
		id: "nz-4-runden",
		picture: hillPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "2.630", say: "Vor der Mitte: Die Kugel rollt zurück zu 2.600." },
				{ text: "2.650", say: "Genau in der Mitte: So ist die Regel, es geht hinauf zu 2.700." },
				{ text: "2.680", say: "Hinter der Mitte: Die Kugel rollt zu 2.700." },
			],
		},
		finalLook: "3",
		hook: "Lass die Kugeln rollen! In welches Tal rollen sie?",
		found:
			"So funktioniert *Runden*: Jede Zahl rollt zur nächsten runden Zahl. Ab der Mitte geht es nach oben.",
		pieces: [
			{
				title: "Eine Ziffer entscheidet",
				text: "Schau auf die Ziffer *rechts neben* der Stelle, auf die du rundest. Das ist die erste Ziffer, die wegfällt.",
				lab: { place: 1, n: 1234 },
				chips: [
					[
						{ role: "first", label: "abrunden", text: "0 1 2 3 4" },
						{ role: "second", label: "aufrunden", text: "5 6 7 8 9" },
					],
				],
			},
			{
				title: "Ungefähr gleich",
				text: "Das Zeichen *≈* heißt „ungefähr gleich“. 4.846 kannst du auf verschiedene Stellen runden.",
				lab: { place: 2, n: 4846 },
				chips: [
					[{ role: "first", label: "auf Tausender", text: "4.846 ≈ 5.000" }],
					[{ role: "second", label: "auf Hunderter", text: "4.846 ≈ 4.800" }],
				],
			},
			{
				title: "Wann darfst du runden?",
				text: "Runde, wenn es nicht genau sein muss: bei Einwohnerzahlen oder Entfernungen. Bei *Geld* und *Telefonnummern* bleibst du genau.",
				look: "3",
				chips: [
					[
						{ role: "result", label: "sinnvoll", text: "etwa 80.000 Fans" },
						{ role: "warn", label: "nicht runden", text: "Telefon 23467" },
					],
				],
			},
			{
				title: "Viele Dinge schätzen",
				text: "Wie viele Vögel sind das? Leg ein *Raster* aus gleich großen Feldern darüber. Zähle ein Feld und nimm mal die Zahl der Felder.",
				look: "4",
				chips: [
					[
						{ role: "first", label: "ein Feld", text: "10 Vögel" },
						{ role: "result", label: "12 Felder", text: "etwa 120 Vögel" },
					],
				],
			},
		],
		read: (v) => {
			const place = [10, 100, 1000][v.place];
			const low = Math.floor(v.n / place) * place;
			const to = roundTo(v.n, place);
			return v.n === low
				? `${whole(v.n)} ist schon rund.`
				: `${whole(v.n)} ≈ ${whole(to)}: ${to > low ? "aufrunden" : "abrunden"}.`;
		},
		orders: [
			{
				hint: "Stelle „Hunderter“ und die Zahl 2.650 ein. Du kannst sie eintippen.",
				done: "2.650 ≈ 2.700. Genau in der Mitte wird aufgerundet.",
			},
			{
				hint: "Stelle „Tausender“ und die Zahl 3.499 ein.",
				done: "3.499 ≈ 3.000. Knapp vor der Mitte rundest du noch ab.",
			},
			{
				hint: "Stelle „Zehner“ und die Zahl 4.995 ein.",
				done: "4.995 ≈ 5.000. Beim Aufrunden ändern sich hier gleich mehrere Stellen.",
			},
		],
		tip: "Welche Ziffer steht rechts neben der Hunderterstelle?",
		slips: [
			"Rechts neben der 4 steht eine 9. Rundest du da ab?",
			"3.000 wäre auf Tausender gerundet. Gefragt sind Hunderter.",
		],
		job: "Leg deine eigene Kugel auf den Hügel!",
		start: "Meine Zahl wird …",
		sample:
			"Meine Zahl 3.780 wird auf 3.800 aufgerundet. Rechts neben der Hunderterstelle steht die 8, und ab 5 wird aufgerundet.",
		points: [
			"Du nennst die *gerundete Zahl*.",
			"Du sagst, *welche Ziffer* entscheidet.",
		],
		plan: { place: 1, n: 3780 },
		topic: "Der Hügel zum Runden",
		note: "Ab der Mitte rollt die Kugel nach oben.",
	},
	{
		id: "nz-5-dualsystem",
		picture: lightsPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "5", say: "4 + 1 = 5. Zwei Fenster leuchten: 0101." },
				{ text: "10", say: "8 + 2 = 10. Jetzt leuchten andere Fenster: 1010." },
				{ text: "13", say: "8 + 4 + 1 = 13. Drei Fenster leuchten: 1101." },
			],
		},
		finalLook: "3",
		hook: "Lina schickt uns Zahlen mit Licht. Welche Fenster braucht sie?",
		found:
			"*An oder aus* genügt! Mit 8, 4, 2 und 1 kannst du jede Zahl bis 15 leuchten lassen.",
		pieces: [
			{
				title: "Nur 0 und 1",
				text: "Das *Dualsystem* hat zwei Ziffern: 1 für an, 0 für aus. Jede Stelle ist *doppelt* so viel wert wie die rechts daneben.",
				lab: { b5: 1, b4: 1, b3: 1, b2: 1, b1: 1, b0: 1 },
				chips: [
					[
						{ role: "first", text: "32" },
						{ role: "first", text: "16" },
						{ role: "first", text: "8" },
						{ role: "first", text: "4" },
						{ role: "first", text: "2" },
						{ role: "first", text: "1" },
					],
				],
			},
			{
				title: "Vom Dualsystem ins Dezimalsystem",
				text: "Zähle die Werte zusammen, bei denen eine *1* steht. Eine 0 zählt nichts.",
				lab: { b5: 0, b4: 0, b3: 1, b2: 1, b1: 0, b0: 1 },
				chips: [
					[{ role: "first", label: "dual", text: "1101" }],
					[{ role: "result", label: "dezimal", text: "8 + 4 + 1 = 13" }],
				],
			},
			{
				title: "Und wieder zurück",
				text: "Nimm die *größte Stufe*, die passt. Zieh sie ab und mach mit dem Rest weiter, bis 0 übrig ist.",
				lab: { b5: 0, b4: 1, b3: 0, b2: 1, b1: 1, b0: 0 },
				chips: [
					[{ role: "first", text: "22 = 16 + 6" }],
					[{ role: "second", text: "6 = 4 + 2" }],
					[{ role: "result", label: "dual", text: "10110" }],
				],
			},
			{
				title: "Gut für Computer",
				text: "Ein Gerät muss nur *zwei Zustände* unterscheiden: Strom an oder aus. Dafür werden die Zahlen lang.",
				look: "2",
				chips: [
					[{ role: "result", label: "Vorteil", text: "nur zwei Zustände" }],
					[{ role: "warn", label: "Nachteil", text: "1.000 braucht 10 Stellen" }],
				],
			},
		],
		read: (v) => {
			const on = [32, 16, 8, 4, 2, 1].filter((_, i) => v[`b${5 - i}`]);
			return on.length
				? `${on.join(" + ")}${on.length > 1 ? ` = ${on.reduce((a, b) => a + b)}` : ": nur eine Lampe leuchtet"}.`
				: "Alles dunkel: Das ist die Null.";
		},
		orders: [
			{
				hint: "13 = 8 + 4 + 1.",
				done: "8 + 4 + 1 = 13. Dual heißt das 1101.",
			},
			{
				hint: "Eine Lampe trägt genau diesen Wert. Alle anderen bleiben aus.",
				done: "Eine 1 und fünf Nullen: 100000 ist 32.",
			},
			{
				hint: "Mach alle Lampen an.",
				done: "32 + 16 + 8 + 4 + 2 + 1 = 63. Mehr geht mit sechs Stellen nicht.",
			},
		],
		tip: "Schreib über jede Ziffer ihren Wert: 8, 4, 2, 1.",
		slips: [
			"Die Ziffern sehen aus wie 1.010. Im Dualsystem haben die Stellen aber andere Werte.",
			"Für die 5 müssten die 4 und die 1 leuchten: 0101.",
		],
		job: "Lass dein Alter leuchten!",
		start: "Meine Zahl leuchtet mit …",
		sample:
			"Meine Zahl 11 leuchtet mit 8 + 2 + 1. Im Dualsystem schreibe ich 1011. Die 4 bleibt aus, darum steht dort eine 0.",
		points: [
			"Du nennst die *Werte*, die leuchten.",
			"Du schreibst die *Dualzahl* mit 0 und 1.",
		],
		plan: { b5: 0, b4: 0, b3: 1, b2: 0, b1: 1, b0: 1 },
		topic: "Zahlen aus Licht",
		note: "An ist 1, aus ist 0.",
	},
	{
		id: "nz-6-roemisch",
		picture: gatePicture,
		explore: {
			kind: "beats",
			calls: ["Erstes Zeichen", "Nächstes Paar", "Noch ein Paar", "Letztes Paar"],
			captions: [
				"Über dem Tor steht MCMXCIV. Das ist eine Jahreszahl.",
				"M heißt 1.000.",
				"C vor M: 1.000 − 100 = 900.",
				"X vor C: 100 − 10 = 90.",
				"I vor V: 5 − 1 = 4. Zusammen sind es 1.994.",
			],
		},
		finalLook: "4",
		hook: "Wann wurde dieses Tor gebaut? Lies die Schrift mit mir!",
		found:
			"Im Jahr 1994! Die *römischen Zeichen* zählst du zusammen. Steht ein kleineres davor, ziehst du es ab.",
		pieces: [
			{
				title: "Sieben Zeichen",
				text: "Die Römer schrieben Zahlen mit sieben Zeichen, das größte zuerst. Ihre Werte werden *addiert*.",
				lab: { n: 1666 },
				chips: [
					[
						{ role: "first", label: "I", text: "1" },
						{ role: "first", label: "V", text: "5" },
						{ role: "first", label: "X", text: "10" },
						{ role: "first", label: "L", text: "50" },
					],
					[
						{ role: "second", label: "C", text: "100" },
						{ role: "second", label: "D", text: "500" },
						{ role: "second", label: "M", text: "1.000" },
					],
				],
			},
			{
				title: "Kleiner davor: abziehen",
				text: "Steht ein kleineres Zeichen *vor* einem größeren, wird es abgezogen. Es gibt nur sechs solche Paare.",
				lab: { n: 49 },
				chips: [
					[
						{ role: "warn", label: "IV", text: "4" },
						{ role: "warn", label: "XL", text: "40" },
						{ role: "warn", label: "CD", text: "400" },
					],
					[
						{ role: "warn", label: "IX", text: "9" },
						{ role: "warn", label: "XC", text: "90" },
						{ role: "warn", label: "CM", text: "900" },
					],
				],
			},
			{
				title: "Höchstens dreimal",
				text: "I, X, C und M stehen höchstens *dreimal* hintereinander, V, L und D nur einmal. Darum ist 14 nicht XIIII.",
				lab: { n: 14 },
				chips: [
					[
						{ role: "result", label: "richtig", text: "XIV" },
						{ role: "warn", label: "falsch", text: "XIIII" },
					],
				],
			},
			{
				title: "Schön, aber unpraktisch",
				text: "Römische Zahlen haben *keine Stellenwerte* und keine Null. Schriftlich rechnen ist damit mühsam. Auf Toren und Uhren sehen sie feierlich aus.",
				look: "0",
				chips: [
					[{ role: "result", label: "Vorteil", text: "leicht zu meißeln" }],
					[{ role: "warn", label: "Nachteil", text: "schwer zu rechnen" }],
				],
			},
		],
		read: (v) => {
			const signs = roman(v.n).length;
			return `${signs} Zeichen. Im Dezimalsystem ${String(v.n).length === 1 ? "genügt eine Ziffer" : `sind es ${String(v.n).length} Ziffern`}.`;
		},
		orders: [
			{
				hint: "Tippe 14 ein oder ziehe den Regler ganz nach links.",
				done: "14 = 10 + 4: X und IV.",
			},
			{
				hint: "49 = 40 + 9. Beide sind Paare zum Abziehen.",
				done: "XLIX: XL ist 40, IX ist 9.",
			},
			{
				hint: "Tippe 1.666 in das Feld.",
				done: "MDCLXVI: Jedes der sieben Zeichen steht genau einmal da.",
			},
		],
		tip: "Zerlege 14 in 10 und 4. Wie schreibst du die 4?",
		slips: [
			"Das I steht hier viermal. Erlaubt ist es höchstens dreimal hintereinander.",
			"IV ist 4. Die 10 muss aber zuerst kommen.",
		],
		job: "Meißle eine Jahreszahl in den Stein!",
		start: "Mein Jahr zerlege ich in …",
		sample:
			"Mein Jahr 1960 zerlege ich in 1.000 + 900 + 60. Auf meinem Stein steht MCMLX. Beim Paar CM ziehe ich ab: 1.000 − 100.",
		points: [
			"Du zerlegst *deine Zahl*.",
			"Du sagst, ob etwas *abgezogen* wird.",
		],
		plan: { n: 1960 },
		topic: "Die Schrift am Stadttor",
		note: "Große Zeichen zuerst, dann addieren.",
	},
	{
		id: "nz-7-addieren-subtrahieren",
		picture: barsPicture,
		explore: {
			kind: "beats",
			calls: ["Zusammenschieben", "Zehn Einer suchen", "Eintauschen"],
			captions: [
				"47 Steine und 25 Steine: blaue und orange.",
				"6 Zehner und 12 Einer. So viele Einer passen nicht auf eine Stelle.",
				"Zehn Einer sind genau ein Zehner.",
				"7 Zehner und 2 Einer: 72. Der rote Zehner ist der *Übertrag*.",
			],
		},
		finalLook: "3",
		hook: "Wir bekommen 47 und 25 Steine. Hilfst du beim Stapeln?",
		found:
			"Zehn Einer werden *ein Zehner*. Genau das machst du beim Übertrag.",
		pieces: [
			{
				title: "Plus: von rechts nach links",
				text: "Schreibe *stellengenau* untereinander und beginne bei den Einern. Ein voller Zehner wandert als *Übertrag* in die nächste Spalte.",
				lab: { op: 0, a: 456, b: 789 },
				chips: [
					[
						{ role: "first", text: "1. Summand" },
						{ role: "plain", text: "+" },
						{ role: "second", text: "2. Summand" },
						{ role: "plain", text: "=" },
						{ role: "result", text: "Summe" },
					],
				],
			},
			{
				title: "Minus: erst eintauschen",
				text: "3 − 8 geht nicht. Dann tauschst du eins von links in zehn kleinere: *Entbündeln*. Aus 3 Einern werden 13.",
				lab: { op: 1, a: 503, b: 178 },
				chips: [
					[
						{ role: "first", label: "503", text: "Minuend" },
						{ role: "second", label: "178", text: "Subtrahend" },
						{ role: "result", label: "325", text: "Differenz" },
					],
				],
			},
			{
				title: "Mach die Probe",
				text: "Mit der *Umkehraufgabe* prüfst du dich selbst: Zur Subtraktion gehört die Addition.",
				lab: { op: 0, a: 325, b: 178 },
				chips: [
					[{ role: "first", text: "503 − 178 = 325" }],
					[{ role: "result", label: "Probe", text: "325 + 178 = 503" }],
				],
			},
		],
		read: (v, r) => {
			const count = Number(r.marken ?? 0);
			if (v.op && v.b > v.a)
				return "Die zweite Zahl ist größer. Das geht hier nicht.";
			return v.op
				? count
					? `Hier wird ${times(count)} entbündelt.`
					: "Hier musst du nichts entbündeln."
				: count
					? `Hier gibt es ${count} ${count === 1 ? "Übertrag" : "Überträge"}.`
					: "Hier gibt es keinen Übertrag.";
		},
		orders: [
			{
				hint: "In jeder Spalte müssen zusammen mindestens 10 herauskommen. Der Übertrag zählt mit.",
				done: "Drei Überträge: Jede Spalte ergibt mindestens 10.",
			},
			{
				hint: "Oben müssen Einer und Zehner zu klein sein. Probiere 503 − 178.",
				done: "Zweimal entbündelt: erst für die Einer, dann für die Zehner.",
			},
			{
				hint: "Was fehlt von deiner ersten Zahl bis 1.000?",
				done: "Genau 1.000! Die zweite Zahl ergänzt die erste.",
			},
		],
		tip: "Von welcher Zahl wird etwas weggenommen, und welche wird abgezogen?",
		slips: [
			"Der Minuend steht vorn: Das ist die 503.",
			"Summanden gibt es nur beim Addieren.",
		],
		job: "Stell deine eigene Rechnung ins Heft!",
		start: "Bei meiner Rechnung …",
		sample:
			"Bei meiner Rechnung 268 + 157 gibt es zwei Überträge. 8 + 7 sind 15, also schreibe ich 5 und nehme einen Zehner mit.",
		points: [
			"Du nennst *deine Rechnung*.",
			"Du erklärst einen *Übertrag* oder das *Entbündeln*.",
		],
		plan: { op: 0, a: 268, b: 157 },
		topic: "Zehn Steine werden eine Stange",
		note: "Ein voller Zehner wandert nach links.",
	},
	{
		id: "nz-8-multiplizieren-dividieren",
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
				title: "Mal: Stelle für Stelle",
				text: "Zerlege den zweiten *Faktor* in Zehner und Einer. Rechne beide Teile aus und addiere sie zum *Produkt*.",
				lab: { op: 0, a: 234, b: 16 },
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
				title: "Geteilt: von links nach rechts",
				text: "Teile Stelle für Stelle und hole die nächste Ziffer herunter. Was am Ende übrig bleibt, ist der *Rest*. Er ist kleiner als der *Divisor*.",
				lab: { op: 1, a: 999, b: 8 },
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
				title: "Die Probe beim Teilen",
				text: "Rechne *Quotient mal Divisor* und addiere den Rest. Durch 0 darfst du nie teilen: Keine Zahl mal 0 ergibt 5.",
				lab: { op: 0, a: 124, b: 8 },
				chips: [
					[{ role: "first", text: "999 : 8 = 124 Rest 7" }],
					[{ role: "result", label: "Probe", text: "124 · 8 + 7 = 999" }],
				],
			},
		],
		read: (v) =>
			v.op
				? v.a % v.b
					? `Es bleibt ein Rest: ${v.a % v.b}. Er ist kleiner als ${v.b}.`
					: "Die Division geht genau auf."
				: v.b > 9 && v.b % 10
					? "Zwei Teile, dann zusammenzählen."
					: "Ein Schritt genügt.",
		orders: [
			{
				hint: "8 mal wie viel ist 1.000? Oder 4 mal 250.",
				done: "1.000 getroffen! Zum Beispiel mit 125 · 8, 250 · 4 oder 500 · 2.",
			},
			{
				hint: "Wähle Division, tippe 936 und stelle 12 ein.",
				done: "936 : 12 = 78. Kein Rest: Die Division geht auf.",
			},
			{
				hint: "Rest 7 geht nur, wenn du durch mehr als 7 teilst. Probiere 999 : 8.",
				done: "Rest 7! Die zweite Zahl muss größer als 7 sein.",
			},
		],
		tip: "Wie oft passt die 7 in die 100, ohne darüber zu gehen?",
		slips: [
			"14 ist der Quotient: So oft passt die 7 hinein. Gefragt ist der Rest.",
			"Ein Rest von 7 wäre zu groß: Da passt die 7 noch einmal hinein.",
		],
		job: "Rechne deine eigene Aufgabe auf dem Blatt!",
		start: "Meine Aufgabe zerlege ich in …",
		sample:
			"Meine Aufgabe 213 · 24 zerlege ich in 213 · 20 und 213 · 4. Das sind 4.260 und 852, zusammen 5.112.",
		points: [
			"Du nennst *beide Teile* oder die Schritte.",
			"Du nennst das *Ergebnis*, vielleicht mit Rest.",
		],
		plan: { op: 0, a: 213, b: 24 },
		topic: "Plätze im Kino",
		note: "Zerlegen, ausrechnen, zusammenzählen.",
	},
	{
		id: "nz-9-sachaufgaben",
		picture: receiptPicture,
		explore: {
			kind: "choose",
			options: [
				{ text: "90 €", say: "Viel zu wenig: Das wären nur etwa 3 € pro Kind.", at: [136, 190, 98, 108] },
				{ text: "896 €", say: "30 · 30 = 900. Der Zettel liegt nah dran!", at: [400, 190, 98, 108] },
				{ text: "8.960 €", say: "Eine Null zu viel: Das wären etwa 300 € pro Kind.", at: [664, 190, 98, 108] },
			],
		},
		finalLook: "2",
		hook: "28 Kinder zahlen je 32 € für die Fahrt. Tippe auf jeden Zettel!",
		found:
			"Mit einem *Überschlag* merkst du schnell, ob ein Ergebnis stimmen kann.",
		pieces: [
			{
				title: "Der Überschlag",
				text: "Runde die Zahlen und rechne im Kopf. Liegt das genaue Ergebnis weit weg, stimmt etwas nicht.",
				lab: { n: 28, p: 32 },
				chips: [
					[{ role: "second", label: "Überschlag", text: "30 · 30 = 900" }],
					[{ role: "first", label: "genau", text: "28 · 32 = 896" }],
				],
			},
			{
				title: "Schritt für Schritt",
				text: "Lies genau. Notiere, was *gegeben* und was *gesucht* ist. Rechne. Schreibe einen *Antwortsatz*. Prüfe zum Schluss.",
				look: "2",
				chips: [
					[
						{ role: "first", text: "gegeben" },
						{ role: "second", text: "gesucht" },
						{ role: "plain", text: "Rechnung" },
						{ role: "result", text: "Antwort" },
					],
				],
			},
			{
				title: "Rechenwege vergleichen",
				text: "Oft führen mehrere *Rechenwege* zum Ziel. Vergleiche sie: Welcher hat wenige Schritte und leichte Zahlen?",
				lab: { n: 30, p: 32 },
				chips: [
					[{ role: "first", label: "28 · 30 + 28 · 2", text: "840 + 56 = 896" }],
					[{ role: "second", label: "30 · 32 − 2 · 32", text: "960 − 64 = 896" }],
				],
			},
			{
				title: "Passt es zur Sache?",
				text: "Für 23 Kinder reichen zwei Packungen zu je 10 nicht. Für den Rest brauchst du eine *ganze Packung mehr*.",
				look: "4",
				chips: [
					[{ role: "first", text: "23 : 10 = 2 Rest 3" }],
					[{ role: "result", label: "du kaufst", text: "3 Packungen" }],
				],
			},
		],
		read: (v) => {
			const about = Math.round(v.n / 10) * 10 * Math.round(v.p / 10) * 10;
			const away = Math.abs(about - v.n * v.p);
			return away
				? `Überschlag und genauer Wert liegen ${whole(away)} € auseinander.`
				: "Überschlag und genauer Wert sind gleich.";
		},
		orders: [
			{
				hint: "Ziehe die Ecke nach oben bis 28 und nach rechts bis 32 €.",
				done: "28 · 32 = 896. Der Überschlag 900 liegt ganz nah.",
			},
			{
				hint: "Nach oben 40, nach rechts 30.",
				done: "Beide Zahlen sind schon rund. Da ist der Überschlag genau.",
			},
			{
				hint: "Nimm große Zahlen, die weit weg vom nächsten Zehner liegen, zum Beispiel mit 4 oder 5 am Ende.",
				done: "Mehr als 300 € daneben! Ein Überschlag ist eben nur ungefähr.",
			},
		],
		tip: "Runde beide Zahlen auf Zehner: 24 und 19.",
		slips: [
			"Rechne nach: 20 · 20 sind 400, nicht 4.000.",
			"Doch: 20 · 20 ist leicht zu rechnen und zeigt die Größe.",
		],
		job: "Plane einen Ausflug: Wie viele Kinder, welcher Preis?",
		start: "Mein Überschlag ist …",
		sample:
			"Mein Überschlag ist 20 · 20 = 400 €. Genau sind es 22 · 18 = 396 €. Das passt gut zusammen.",
		points: [
			"Du nennst den *Überschlag*.",
			"Du vergleichst ihn mit dem *genauen* Ergebnis.",
		],
		plan: { n: 22, p: 18 },
		topic: "Kann der Kassenzettel stimmen?",
		note: "Runden, im Kopf rechnen, vergleichen.",
	},
];
