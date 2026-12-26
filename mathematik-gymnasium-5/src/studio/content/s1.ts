import { roman, roundTo } from "../../models";
import { whole } from "../scenes/ink";
import {
	gatePicture,
	hillPicture,
	rayPicture,
	secondsPicture,
	tenPicture,
	towerPicture,
	winterPicture,
} from "../scenes/s1";
import { minusPicture } from "../scenes/s1b";
import type { StudioLesson } from "../types";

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
		id: "nz-1-unendlich",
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
				text: "1, 2, 3, 4 … sind die *natürlichen Zahlen*. Ihre Menge heißt ℕ. Die Punkte bedeuten: Es geht immer so weiter.",
				look: "0",
				chips: [
					[{ role: "first", text: "ℕ = {1; 2; 3; …}" }],
				],
			},
			{
				title: "Die Nachbarn einer Zahl",
				text: "Der *Nachfolger* ist um 1 größer, der *Vorgänger* um 1 kleiner. Zur Zahl n gehört der Nachfolger n + 1.",
				lab: { digit: 1, exp: 6 },
				chips: [
					[
						{ role: "first", label: "Vorgänger", text: "n − 1" },
						{ role: "second", label: "Nachfolger", text: "n + 1" },
					],
				],
			},
			{
				title: "So widerlegst du es",
				text: "Jemand nennt eine „größte“ Zahl? Dann nenne den *Nachfolger*. Er ist größer, also stimmt die Behauptung nicht.",
				look: "4",
				chips: [
					[
						{ role: "warn", label: "„die größte“", text: "999.999.999" },
						{ role: "result", label: "noch größer", text: "1.000.000.000" },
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
			"Man muss gar nicht so weit zählen. Was kannst du zu jeder Zahl addieren?",
			"Auch eine Zahl ohne Namen ist eine Zahl. Und was kommt nach ihr?",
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
		id: "nz-2-grosse-zahlen",
		picture: secondsPicture,
		explore: {
			kind: "slide",
			from: "Tausend",
			to: "Billion",
			label: "Sekunden zählen",
			stops: [
				"Tausend Sekunden: fast 17 Minuten.",
				"Eine Million Sekunden: fast 12 Tage.",
				"Eine Milliarde Sekunden: fast 32 Jahre. Dann ist Ida längst erwachsen!",
				"Eine Billion Sekunden: über 31.000 Jahre. Vor so langer Zeit lebten noch Mammuts.",
			],
			goal: 3,
		},
		finalLook: "2",
		hook: "Wie lange dauert eine Million Sekunden? Schieb die Uhr weiter!",
		found:
			"Jeder neue Name ist *1.000-mal* so viel. Aus Minuten werden Tage und dann Jahre.",
		pieces: [
			{
				title: "Vier große Namen",
				text: "1.000 Tausender sind eine *Million*. 1.000 Millionen sind eine *Milliarde*. 1.000 Milliarden sind eine *Billion*.",
				look: "1",
				chips: [
					[
						{ role: "first", label: "3 Nullen", text: "Tausend" },
						{ role: "second", label: "6 Nullen", text: "Million" },
					],
					[
						{ role: "result", label: "9 Nullen", text: "Milliarde" },
						{ role: "rule", label: "12 Nullen", text: "Billion" },
					],
				],
			},
			{
				title: "In Dreiergruppen lesen",
				text: "Teile die Zahl *von rechts* in Dreiergruppen. Lies dann von links: jede Gruppe mit ihrem Namen.",
				lab: { mrd: 3, mio: 405, tsd: 20 },
				chips: [
					[
						{ role: "first", text: "3 Milliarden" },
						{ role: "second", text: "405 Millionen" },
						{ role: "result", text: "20 Tausend" },
					],
				],
			},
			{
				title: "Lücken füllen",
				text: "Nach der ersten Gruppe braucht jede Gruppe *drei Ziffern*. Fehlt etwas, schreibst du Nullen davor.",
				lab: { mrd: 0, mio: 7, tsd: 60 },
				chips: [
					[{ role: "plain", text: "7 Millionen 60 Tausend" }],
					[
						{ role: "result", label: "richtig", text: "7.060.000" },
						{ role: "warn", label: "falsch", text: "7.600.000" },
					],
				],
			},
		],
		read: (v) => {
			const value = v.mrd * 1e9 + v.mio * 1e6 + v.tsd * 1e3;
			return value
				? `Diese Zahl hat ${String(value).length} Stellen.`
				: "Alle Tafeln stehen auf 0.";
		},
		orders: [
			{
				hint: "Die Milliarden bleiben auf 0. Stelle 13 Millionen und 400 Tausender ein.",
				done: "13.400.000: So viele Menschen leben ungefähr in Bayern.",
			},
			{
				hint: "Nur die Tafel ganz links zeigt etwas. Millionen und Tausender bleiben auf 0.",
				done: "8.000.000.000: eine 8 mit neun Nullen.",
			},
			{
				hint: "2 bei den Milliarden, 30 bei den Millionen, 0 bei den Tausendern.",
				done: "2.030.000.000: Aus 30 Millionen wird die Gruppe 030.",
			},
		],
		tip: "Die Gruppe der Millionen braucht drei Ziffern.",
		slips: [
			"Das sind 2 Milliarden 300 Millionen. Schreibe 30 mit drei Ziffern.",
			"Das sind nur 230 Millionen. Nach den Milliarden kommen noch neun Ziffern.",
		],
		job: "Stell eine riesige Zahl auf die Tafel!",
		start: "Meine Zahl liest man …",
		sample:
			"Meine Zahl ist 4.050.200.000. Man liest: 4 Milliarden 50 Millionen 200 Tausend. Bei den Millionen steht 050, weil jede Gruppe drei Ziffern braucht.",
		points: [
			"Du schreibst, wie man *deine Zahl liest*.",
			"Du erklärst eine *Dreiergruppe*.",
		],
		plan: { mrd: 4, mio: 50, tsd: 200 },
		topic: "Eine Million Sekunden",
		note: "Drei Nullen mehr heißt: 1.000-mal so viel.",
	},
	{
		id: "nz-3-stellenwert",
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
				text: "Einer, Zehner, Hunderter, Tausender … Zehn von einer Sorte ergeben *eins von der nächsten*. Darum heißt es Zehnersystem.",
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
				lab: { zm: 0, m: 0, ht: 4, zt: 6, t: 0, h: 2, z: 1, e: 8 },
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
				lab: { zm: 0, m: 0, ht: 4, zt: 0, t: 7, h: 0, z: 5, e: 0 },
				chips: [
					[{ role: "plain", text: "4 · 100.000 + 7 · 1.000 + 5 · 10" }],
					[{ role: "result", text: "407.050" }],
				],
			},
		],
		read: (v) => {
			const digits = [v.zm, v.m, v.ht, v.zt, v.t, v.h, v.z, v.e];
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
				hint: "Nur ein Stapel hat einen Stein: der bei M. Alle anderen sind leer.",
				done: "1.000.000: eine 1 und sechs Nullen.",
			},
			{
				hint: "7.070 hat vier Stellen: 7 T, 0 H, 7 Z, 0 E. Alles davor bleibt leer.",
				done: "Links ist die 7 siebentausend wert, rechts nur siebzig.",
			},
			{
				hint: "Auf jeden Stapel passen höchstens 9 Steine.",
				done: "99.999.999: Für eins mehr brauchst du eine neue Stelle.",
			},
		],
		tip: "Vergleiche die 7 in 70 mit der 7 in 700.",
		slips: [
			"So war es bei den Römern. Bei uns ist die 7 in 70 mehr wert als in 7.",
			"Zehn Ziffern genügen für alle Zahlen. Was macht aus 7 Einern 7 Zehner?",
		],
		job: "Baue eine Zahl, in der mindestens eine Null vorkommt!",
		start: "Die Null in meiner Zahl …",
		sample:
			"Meine Zahl ist 520.300. Die Null bei den Tausendern hält die Stelle frei. Ohne die Nullen stünde da nur 523.",
		points: [
			"Du nennst *deine Zahl*.",
			"Du sagst, wozu die *Null* da ist.",
		],
		plan: { zm: 0, m: 0, ht: 5, zt: 2, t: 0, h: 3, z: 0, e: 0 },
		topic: "Zehn Fenster, zehn Häuser",
		note: "Die Stelle sagt, was die Ziffer wert ist.",
	},
	{
		id: "nz-4-roemisch",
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
			return `${signs} Zeichen. Im Zehnersystem ${String(v.n).length === 1 ? "genügt eine Ziffer" : `sind es ${String(v.n).length} Ziffern`}.`;
		},
		orders: [
			{
				hint: "XIV: X ist 10, IV ist 4. Tippe die Zahl in das Feld.",
				done: "14 = 10 + 4: X und IV.",
			},
			{
				hint: "8 ist VIII, das sind schon vier Zeichen. Setze Zehner davor.",
				done: "So viele Zeichen! Im Zehnersystem genügen zwei Ziffern.",
			},
			{
				hint: "Zähle zusammen: 1.000 + 500 + 100 + 50 + 10 + 5 + 1.",
				done: "MDCLXVI ist 1.666: Jedes der sieben Zeichen steht genau einmal da.",
			},
		],
		tip: "Was ist jedes X in XX wert? Und jede 7 in 77?",
		slips: [
			"Mit M kannst du auch Tausender schreiben. Vergleiche lieber XX und 77.",
			"Doch, genau das tust du: XX ist 10 + 10.",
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
		id: "nz-5-zahlenstrahl",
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
				text: "Der Wert eines Abschnitts heißt *Skalierung*. Wähle sie so, dass alle Zahlen Platz haben und nicht aufeinanderliegen.",
				lab: { scale: 2, k: 17 },
				chips: [
					[{ role: "plain", label: "für 200, 900 und 1.700", text: "ein Strich = 100" }],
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
				hint: "Nimm die größte Einteilung und fahre ganz nach rechts.",
				done: "20.000: So weit kommst du mit 20 Schritten zu je 1.000.",
			},
		],
		tip: "Alle drei Zahlen sollen auf den Strahl passen und gut zu unterscheiden sein.",
		slips: [
			"Für die 8.000 bräuchtest du dann 800 cm. So lang ist kein Heft.",
			"Dann lägen alle drei Zahlen auf dem ersten Millimeter.",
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
		id: "nz-6-runden",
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
				title: "Die Sache entscheidet mit",
				text: "87 Kinder, 40 Plätze pro Bus: Zwei Busse sind voll, 7 Kinder bleiben übrig. Also braucht ihr *einen Bus mehr*.",
				look: "4",
				chips: [
					[
						{ role: "warn", label: "zu wenig", text: "2 Busse" },
						{ role: "result", label: "alle fahren mit", text: "3 Busse" },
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
		id: "nz-7-negative-zahlen",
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
					: "Genau 0: weder positiv noch negativ.",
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
		id: "nz-8-zahlengerade",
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
				look: "3",
				chips: [
					[
						{ role: "result", text: "−8 < −2" },
						{ role: "result", text: "−2 < 0 < 5" },
					],
				],
			},
			{
				title: "Die Gegenzahl",
				text: "Sie hat *denselben Abstand* zur Null, liegt aber auf der *anderen Seite*.",
				lab: { z: -14 },
				chips: [
					[
						{ role: "first", label: "Zahl", text: "−14" },
						{ role: "second", label: "Gegenzahl", text: "14" },
					],
				],
			},
			{
				title: "Der Betrag",
				text: "Der *Betrag* ist der Abstand zur Null. Ein Abstand ist *nie negativ*. Du schreibst ihn mit zwei senkrechten Strichen.",
				lab: { z: -8 },
				chips: [
					[
						{ role: "result", text: "|−8| = 8" },
						{ role: "result", text: "|8| = 8" },
						{ role: "plain", text: "|0| = 0" },
					],
				],
			},
		],
		read: (v) =>
			v.z === 0
				? "Die 0 liegt genau auf dem Spiegel."
				: Math.abs(v.z) === 1
					? "Beide Zahlen sind einen Schritt von der Null weg."
					: `Beide Zahlen sind ${Math.abs(v.z)} Schritte von der Null weg.`,
		orders: [
			{
				hint: "Geh von der Null 7 Schritte nach links.",
				done: "−7: Der Betrag ist 7, die Gegenzahl auch.",
			},
			{
				hint: "Welche Zahl hat gar keinen Abstand zur Null?",
				done: "Die 0 ist ihre eigene Gegenzahl. Ihr Betrag ist 0.",
			},
			{
				hint: "Betrag 12 heißt: 12 Schritte von der Null weg. Und negativ heißt: links.",
				done: "−12: Die Zahl ist negativ, ihr Betrag ist 12.",
			},
		],
		tip: "Welche der vier Zahlen liegt am weitesten links?",
		slips: [
			"9 ist größer als 4. Aber −9 liegt weiter links als −4.",
			"Alle negativen Zahlen liegen links von der 0. Sie sind kleiner als 0.",
		],
		job: "Stell eine Zahl und ihr Spiegelbild ein!",
		start: "Meine Zahl ist …",
		sample:
			"Meine Zahl ist −14. Ihre Gegenzahl ist 14, denn sie liegt auf der anderen Seite der Null. Der Betrag von beiden ist 14.",
		points: [
			"Du nennst *Zahl und Gegenzahl*.",
			"Du erklärst, was der *Betrag* ist.",
		],
		plan: { z: -14 },
		topic: "Gleise links von der Null",
		note: "Gleicher Abstand, andere Seite.",
	},
];
