import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import { PRIMARY_SOURCES, generatorPeak, inductionVoltage, transformerCurrent, transformerVoltage } from "../lab/physics";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const inductionLab: LabDefinition = {
	kind: "induction",
	title: "Magnet und Spule",
	intro: "Bewege den Stabmagneten in die Spule hinein oder aus ihr heraus. Das Spannungsmessgerät zeigt die Induktionsspannung im Modell.",
	params: [
		select("motion", "Magnet", ["ruht in der Spule", "wird hineingeschoben", "wird herausgezogen"]),
		slider("speed", "Geschwindigkeit (Stufe)", 1, 5, 2, ""),
		slider("turns", "Windungen der Spule", 200, 1200, 400, "", 200),
		select("strength", "Magnet", ["schwach", "stark"]),
	],
	readouts: [
		{ key: "u", label: "Induktionsspannung", unit: "mV", digits: 0, emphasis: true, compute: (v) => inductionVoltage(v.motion, v.speed, v.turns, v.strength + 1) },
		{ key: "needle", label: "Zeiger", compute: (v) => (v.motion === 0 ? "steht auf null" : v.motion === 1 ? "schlägt nach rechts aus" : "schlägt nach links aus") },
	],
	goals: [
		goal("any", "Erzeuge eine Induktionsspannung.", (v) => v.motion > 0),
		goal("reverse", "Lass den Zeiger in die andere Richtung ausschlagen.", (v) => v.motion === 2),
		goal("big", "Erzeuge mindestens 60 mV.", (v) => Math.abs(inductionVoltage(v.motion, v.speed, v.turns, v.strength + 1)) >= 60),
	],
};

const acdcLab: LabDefinition = {
	kind: "ac-dc",
	title: "Gleich- und Wechselspannung im Elektronenmodell",
	intro: "Das Oszilloskop zeigt die Spannung über eine Sekunde. Darunter siehst du ein Elektron im Draht. Die Frequenz ist im Modell sehr klein, damit du die Bewegung verfolgen kannst.",
	params: [
		select("type", "Spannungsquelle", ["Gleichspannung (Batterie)", "Wechselspannung (Generator)"]),
		{ ...slider("f", "Frequenz", 1, 5, 1, "Hz"), showIf: (v) => v.type === 1 },
		slider("u", "Höchste Spannung", 2, 12, 4, "V", 2),
	],
	readouts: [
		{ key: "poles", label: "Pole", compute: (v) => (v.type === 0 ? "bleiben gleich" : "tauschen ständig die Rollen") },
		{ key: "electrons", label: "Elektronen im Draht", emphasis: true, compute: (v) => (v.type === 0 ? "wandern immer in eine Richtung" : "schwingen " + v.f + "-mal pro Sekunde hin und her") },
		{ key: "freq", label: "Frequenz", unit: "Hz", digits: 0, compute: (v) => (v.type === 0 ? 0 : v.f) },
	],
	goals: [
		goal("dc6", "Stelle eine Gleichspannung von 6 V ein.", (v) => v.type === 0 && v.u === 6),
		goal("two", "Stelle eine Wechselspannung mit zwei vollständigen Schwingungen pro Sekunde ein.", (v) => v.type === 1 && v.f === 2),
		goal("five", "Lass die Elektronen fünfmal pro Sekunde hin- und herschwingen.", (v) => v.type === 1 && v.f === 5),
	],
};

const periodLab: LabDefinition = {
	kind: "period",
	title: "Am Oszilloskop: Amplitude und Periode",
	intro: "Der Bildschirm zeigt 100 ms, ein Kästchen sind 10 ms. Lies die Periodendauer T und die Amplitude ab.",
	params: [
		{ type: "choice", key: "f", label: "Frequenz", value: 10, options: [10, 20, 25, 50, 100].map((f) => ({ value: f, label: f + " Hz" })) },
		slider("u", "Amplitude", 5, 30, 10, "V", 5),
	],
	readouts: [
		{ key: "t", label: "Periodendauer T", unit: "ms", digits: 0, emphasis: true, compute: (v) => 1000 / v.f },
		{ key: "n", label: "Schwingungen auf dem Bildschirm", digits: 1, compute: (v) => v.f / 10 },
		{ key: "a", label: "Amplitude û", unit: "V", digits: 0, compute: (v) => v.u },
	],
	goals: [
		goal("net", "Stelle die Netzfrequenz ein und lies T = 20 ms ab.", (v) => v.f === 50),
		goal("forty", "Stelle eine Periodendauer von 40 ms ein.", (v) => 1000 / v.f === 40),
		goal("both", "Stelle T = 10 ms und eine Amplitude von 15 V ein.", (v) => v.f === 100 && v.u === 15),
	],
};

const generatorLab: LabDefinition = {
	kind: "generator",
	title: "Ein Magnet dreht sich vor zwei Spulen",
	intro: "Stelle ein, wie oft sich der Magnet pro Sekunde dreht. Das Oszilloskop zeigt die erzeugte Wechselspannung über 0,1 s.",
	params: [slider("n", "Umdrehungen pro Sekunde", 0, 50, 20, "", 10), { ...select("strong", "Magnet", ["schwach", "stark"]), value: 1 }],
	readouts: [
		{ key: "f", label: "Frequenz", unit: "Hz", digits: 0, compute: (v) => v.n },
		{ key: "u", label: "Spitzenspannung (Modell)", unit: "V", digits: 0, emphasis: true, compute: (v) => generatorPeak(v.n, v.strong) },
		{ key: "chain", label: "Energie", compute: (v) => (v.n ? "Bewegungsenergie → elektrische Energie" : "Ohne Drehung keine Umwandlung") },
	],
	goals: [
		goal("net", "Erzeuge Wechselspannung mit der Netzfrequenz 50 Hz.", (v) => v.n === 50),
		goal("stop", "Zeige: Steht der Magnet still, entsteht keine Spannung.", (v) => v.n === 0),
		goal("weak", "Erreiche mit dem schwachen Magneten 12 V Spitzenspannung.", (v) => v.strong === 0 && Math.abs(generatorPeak(v.n, v.strong) - 12) < 1e-9),
	],
};

const reversibleLab: LabDefinition = {
	kind: "motor-generator",
	title: "Eine Maschine, zwei Richtungen",
	intro: "Schließe eine Spannungsquelle an oder drehe die Achse von außen. Beobachte, welche Energieumwandlung stattfindet.",
	params: [
		select("machine", "Maschine", ["Modellmotor mit Lampe", "Antrieb eines E-Autos"]),
		select("mode", "Was passiert", ["nichts angeschlossen", "Strom wird zugeführt", "Achse wird von außen gedreht"]),
	],
	readouts: [
		{ key: "role", label: "Die Maschine arbeitet als", emphasis: true, compute: (v) => ["ruht", "Elektromotor", "Generator"][v.mode] },
		{
			key: "chain",
			label: "Energieumwandlung",
			compute: (v) =>
				v.mode === 0 ? "keine" : v.mode === 1 ? "elektrische Energie → Bewegungsenergie" : "Bewegungsenergie → elektrische Energie",
		},
		{
			key: "example",
			label: "Im Alltag",
			compute: (v) =>
				v.machine === 0
					? ["Der Motor steht still.", "Die Achse dreht sich.", "Die Lampe leuchtet."][v.mode]
					: ["Das Auto steht.", "Das Auto beschleunigt mit Energie aus dem Akku.", "Beim Bremsen lädt der Antrieb den Akku (Rekuperation)."][v.mode],
		},
	],
	goals: [
		goal("motor", "Lass den Modellmotor als Elektromotor arbeiten.", (v) => v.machine === 0 && v.mode === 1),
		goal("generator", "Bring mit derselben Maschine die Lampe zum Leuchten.", (v) => v.machine === 0 && v.mode === 2),
		goal("brake", "Zeige, wie ein E-Auto beim Bremsen den Akku lädt.", (v) => v.machine === 1 && v.mode === 2),
	],
};

const transformerLab: LabDefinition = {
	kind: "transformer",
	title: "Transformator: Spannung umspannen",
	intro: "Wähle die Spannungsquelle und die Windungszahlen der Primärspule (links) und der Sekundärspule (rechts). Der Transformator ist unbelastet.",
	params: [
		select("source", "Primärseite", PRIMARY_SOURCES.map((s) => s.label)),
		slider("n1", "Windungen N₁ (Primärspule)", 100, 1000, 500, "", 100),
		slider("n2", "Windungen N₂ (Sekundärspule)", 50, 1000, 500, "", 50),
	],
	readouts: [
		{ key: "u2", label: "Spannung U₂", unit: "V", digits: 1, emphasis: true, compute: (v) => transformerVoltage(PRIMARY_SOURCES[v.source].u, v.n1, v.n2, PRIMARY_SOURCES[v.source].ac) },
		{
			key: "kind",
			label: "Der Transformator",
			compute: (v) =>
				!PRIMARY_SOURCES[v.source].ac
					? "arbeitet nicht: Gleichspannung ändert das Magnetfeld nicht"
					: v.n2 > v.n1
						? "spannt herauf"
						: v.n2 < v.n1
							? "spannt herunter"
							: "lässt die Spannung gleich",
		},
	],
	goals: [
		goal("small", "Mach aus 230 V eine Kleinspannung unter 12 V.", (v) => {
			const u2 = transformerVoltage(230, v.n1, v.n2, true);
			return v.source === 1 && u2 < 12;
		}),
		goal("double", "Verdopple eine Wechselspannung.", (v) => PRIMARY_SOURCES[v.source].ac && v.n2 === 2 * v.n1),
		goal("dc", "Zeige, dass der Transformator mit Gleichspannung nicht dauerhaft arbeitet.", (v) => v.source === 2),
	],
};

const N1_CHOICES = [300, 600, 1200];
const N2_CHOICES = [6, 12, 60, 300, 600, 1200];

const transformerCurrentLab: LabDefinition = {
	kind: "transformer-current",
	title: "Große Ströme für den Schmelzofen",
	intro: "Ein idealer Transformator an 230 V. Ändere die Windungszahlen und die Stromstärke auf der Primärseite.",
	params: [
		{ type: "choice", key: "n1", label: "Windungen N₁", value: 600, options: N1_CHOICES.map((n) => ({ value: n, label: String(n) })) },
		{ type: "choice", key: "n2", label: "Windungen N₂", value: 300, options: N2_CHOICES.map((n) => ({ value: n, label: String(n) })) },
		{ ...slider("i1", "Stromstärke I₁", 0.5, 2, 1, "A", 0.5), digits: 1 },
	],
	readouts: [
		{ key: "u2", label: "Spannung U₂", unit: "V", digits: 1, compute: (v) => transformerVoltage(230, v.n1, v.n2, true) },
		{ key: "i2", label: "Stromstärke I₂", unit: "A", digits: 1, emphasis: true, compute: (v) => transformerCurrent(v.i1, v.n1, v.n2) },
	],
	goals: [
		goal("melt", "Erreiche auf der Sekundärseite mindestens 100 A.", (v) => transformerCurrent(v.i1, v.n1, v.n2) >= 100),
		goal("half", "Stelle es so ein, dass I₂ halb so groß ist wie I₁.", (v) => Math.abs(transformerCurrent(v.i1, v.n1, v.n2) - v.i1 / 2) < 1e-9),
		goal("low", "Stelle U₂ = 11,5 V ein.", (v) => Math.abs(transformerVoltage(230, v.n1, v.n2, true) - 11.5) < 1e-9),
	],
};

const NETZTEILE: Array<[number, number]> = [
	[1000, 50],
	[1000, 20],
	[2000, 50],
	[2000, 100],
	[4600, 100],
	[4600, 240],
	[2300, 60],
	[2300, 120],
];

export const STAGE_INDUKTION = makeStage(
	{
		id: "induktion",
		stageNumber: 3,
		title: "Induktion, Generator und Transformator",
		subtitle: "Spannung aus Bewegung, Wechselspannung und Umspannen",
		icon: "🌀",
		accent: "#6d3fb8",
		badgeTitle: "Induktionsprofi",
		lehrplanLabel: "NT8 · 2.2 Elektromagnetische Induktion",
	},
	[
		{
			id: "induktion",
			title: "Spannung aus Bewegung: die Induktion",
			subtitle: "Erkläre, wie eine Induktionsspannung entsteht und wovon sie abhängt.",
			section: "2.2",
			why: "Fast jede Steckdose bekommt ihren Strom aus der Induktion. Auch der Fahrraddynamo und die Schütteltaschenlampe nutzen sie.",
			text: [
				"Michael Faraday entdeckte 1831: Bewegt man einen Magneten in eine Spule hinein oder aus ihr heraus, zeigt ein empfindliches Spannungsmessgerät eine Spannung. Sie heißt <strong>Induktionsspannung</strong>. Entscheidend ist, dass sich das Magnetfeld in der Spule <strong>ändert</strong>. Ruht der Magnet, entsteht keine Spannung, auch wenn er in der Spule steckt.",
				"Beim Hineinschieben schlägt der Zeiger zur einen Seite aus, beim Herausziehen zur anderen. Die Induktionsspannung ist umso größer,",
				"<ul><li>je mehr <strong>Windungen</strong> die Induktionsspule hat,</li><li>je <strong>stärker</strong> das Magnetfeld ist,</li><li>je <strong>schneller</strong> sich das Magnetfeld ändert.</li></ul>",
				"Anwendungen: Im Fahrraddynamo dreht sich ein Magnet vor einer Spule. In der Induktionstaschenlampe gleitet beim Schütteln ein Magnet durch eine Spule und lädt einen Speicher.",
			],
			example:
				"Im Modell der App erzeugt eine Spule mit 200 Windungen bei langsamer Bewegung eines schwachen Magneten 2 mV. Mit 400 Windungen sind es 4 mV. Bewegst du den Magneten zusätzlich doppelt so schnell, sind es 8 mV.",
			rule: "Ändert sich das Magnetfeld in einer Spule, entsteht eine Induktionsspannung. Sie ist umso größer, je mehr Windungen, je stärker das Feld und je schneller die Änderung.",
			formulas: [
				{ name: "Induktion", html: "Änderung des Magnetfelds in einer Spule → Induktionsspannung", quantities: "ruhender Magnet: keine Spannung" },
				{ name: "Je-desto", html: "mehr Windungen · stärkeres Feld · schnellere Änderung → größere Spannung", quantities: "Modell der App: U = N · v · B : 100 in mV" },
			],
			quiz: { q: "Ein Magnet steckt ruhig in einer Spule. Was zeigt das Messgerät?", right: "Keine Spannung", wrong: ["Eine große Spannung", "Eine Spannung, die langsam wächst"], why: "Nur eine Änderung des Magnetfelds erzeugt eine Induktionsspannung." },
			lab: inductionLab,
			exercises: [
				choicePool(
					"erzeugen",
					"Nur eine Änderung des Magnetfelds induziert eine Spannung.",
					[
						{ q: "Wann zeigt das Messgerät an der Spule eine Spannung?", right: "Während der Magnet in der Spule bewegt wird", wrong: ["Nur wenn der Magnet ruhig in der Spule liegt", "Nur wenn eine Batterie angeschlossen ist"], why: "Die Bewegung ändert das Magnetfeld in der Spule." },
						{ q: "Was ändert sich, wenn du den Magneten herausziehst statt hineinschiebst?", right: "Der Zeiger schlägt in die andere Richtung aus.", wrong: ["Es entsteht keine Spannung.", "Die Spannung ist doppelt so groß."], why: "Die Änderung hat die andere Richtung." },
						{ q: "Wer entdeckte die elektromagnetische Induktion?", right: "Michael Faraday", wrong: ["Heinrich Hertz", "James Watt"], why: "Faraday beschrieb sie 1831." },
					],
					[
						{ q: "Statt den Magneten zu bewegen, schiebst du die Spule über den ruhenden Magneten. Was passiert?", right: "Es entsteht auch eine Induktionsspannung.", wrong: ["Es entsteht keine Spannung, nur der Magnet darf sich bewegen.", "Die Spule wird zum Dauermagneten."], why: "Auch so ändert sich das Magnetfeld in der Spule." },
						{ q: "Warum zeigt ein Messgerät beim Einschalten eines Elektromagneten neben einer zweiten Spule kurz einen Ausschlag?", right: "Das Magnetfeld in der zweiten Spule ändert sich beim Einschalten.", wrong: ["Weil Strom durch die Luft fließt.", "Weil der Elektromagnet Wärme abgibt."], why: "Induktion braucht keine Bewegung, nur eine Feldänderung." },
						{ q: "Ein Magnet fällt durch ein Kupferrohr langsamer als durch ein Plastikrohr. Was zeigt das?", right: "Im Kupfer werden Ströme induziert, die den Magneten bremsen.", wrong: ["Kupfer zieht Magnete an.", "Plastik ist magnetisch."], why: "Das sich ändernde Feld induziert im Metall Ströme." },
					],
				),
				{
					id: "modell",
					make: (rng, level) => {
						if (level === 1) {
							const turns = rng.pick([200, 400, 600, 800, 1000, 1200]);
							const speed = rng.int(1, 5);
							const b = rng.pick([1, 2]);
							const u = inductionVoltage(1, speed, turns, b);
							return numberTask(level, {
								prompt: `Im Modell der App gilt U = N · v · B : 100 (in mV). Eine Spule hat ${turns} Windungen, die Geschwindigkeit ist Stufe ${speed}, der Magnet ist ${b === 2 ? "stark (B = 2)" : "schwach (B = 1)"}. Wie groß ist die Induktionsspannung?`,
								given: [`N = ${turns}`, `v = ${speed}`, `B = ${b}`],
								hint: "U = N · v · B : 100",
								answer: u,
								unit: "mV",
								digits: 0,
								steps: ["Setze die Werte ins Modell ein.", `${turns} · ${speed} · ${b} : 100`, `<strong>${fmt(u, 0)} mV</strong>`],
								slips: [{ value: turns * speed * b, hint: "Teile das Produkt noch durch 100." }],
							});
						}
						const u0 = rng.pick([4, 6, 8, 10]);
						const kN = rng.pick([2, 3]);
						const kV = rng.pick([2, 3]);
						const u = u0 * kN * kV;
						return numberTask(level, {
							prompt: `Eine Spule liefert beim Hineinschieben eines Magneten ${u0} mV. Du nimmst eine Spule mit ${kN === 2 ? "doppelt" : "dreimal"} so vielen Windungen und bewegst den Magneten ${kV === 2 ? "doppelt" : "dreimal"} so schnell. Im Modell ist die Spannung proportional zu beiden Größen. Wie groß ist sie jetzt?`,
							given: [`vorher: ${u0} mV`, `Windungen · ${kN}`, `Geschwindigkeit · ${kV}`],
							hint: "",
							answer: u,
							unit: "mV",
							digits: 0,
							steps: [`Beide Änderungen multiplizieren sich: ${kN} · ${kV} = ${kN * kV}`, `${u0} mV · ${kN * kV}`, `<strong>${u} mV</strong>`],
							slips: [{ value: u0 * kN, hint: "Auch die Geschwindigkeit hat sich geändert." }, { value: u0 * (kN + kV), hint: "Die Faktoren werden multipliziert, nicht addiert." }],
						});
					},
				},
				choicePool(
					"anwenden",
					"Dynamo und Schütteltaschenlampe nutzen bewegte Magnete.",
					[
						{ q: "Was passiert im Fahrraddynamo?", right: "Ein Magnet dreht sich vor einer Spule und induziert eine Spannung.", wrong: ["Eine Batterie wird geladen und entladen.", "Licht wird in Strom umgewandelt."], why: "Die Drehung ändert ständig das Feld in der Spule." },
						{ q: "Warum leuchtet das Dynamolicht nicht, wenn das Fahrrad steht?", right: "Ohne Drehung ändert sich das Magnetfeld nicht.", wrong: ["Weil der Magnet dann schwächer ist.", "Weil die Lampe kaputt ist."], why: "Ohne Änderung keine Induktion." },
						{ q: "Wie bekommt eine Schütteltaschenlampe ihre Energie?", right: "Beim Schütteln gleitet ein Magnet durch eine Spule.", wrong: ["Aus einer Steckdose im Griff", "Aus Sonnenlicht"], why: "Die Bewegung des Magneten induziert eine Spannung." },
					],
					[
						{ q: "Warum leuchtet ein Dynamolicht beim schnellen Fahren heller?", right: "Das Magnetfeld ändert sich schneller, die Induktionsspannung ist größer.", wrong: ["Weil der Magnet beim Fahren stärker wird.", "Weil mehr Windungen entstehen."], why: "Schnellere Änderung, größere Spannung." },
						{ q: "Wie kannst du eine Schütteltaschenlampe verbessern, damit sie mehr Spannung liefert?", right: "Eine Spule mit mehr Windungen oder einen stärkeren Magneten einbauen", wrong: ["Den Magneten durch Holz ersetzen", "Die Spule entfernen"], why: "Beides vergrößert die Induktionsspannung." },
						{ q: "Was haben Dynamo, Induktionstaschenlampe und Kraftwerksgenerator gemeinsam?", right: "Sie wandeln Bewegungsenergie durch Induktion in elektrische Energie um.", wrong: ["Sie speichern Energie in Akkus.", "Sie brauchen keinen Magneten."], why: "Alle nutzen ein sich änderndes Magnetfeld in Spulen." },
					],
				),
			],
			done: "Du erklärst, wie eine Induktionsspannung entsteht und wie man sie vergrößert.",
		},
		{
			id: "wechselspannung",
			title: "Gleichspannung und Wechselspannung",
			subtitle: "Beschreibe den Unterschied mit dem Modell der Elektronenbewegung.",
			section: "2.2",
			why: "Die Batterie im Handy liefert Gleichspannung, die Steckdose Wechselspannung. Der Unterschied erklärt, warum Ladegeräte und Transformatoren nötig sind.",
			text: [
				"Eine Batterie oder ein Akku liefert <strong>Gleichspannung</strong>: Plus- und Minuspol bleiben immer gleich. Im Draht wandern die Elektronen langsam immer in dieselbe Richtung, vom Minus- zum Pluspol.",
				"Ein Generator liefert <strong>Wechselspannung</strong>: Plus- und Minuspol tauschen ständig ihre Rollen. Die Elektronen im Draht schwingen deshalb nur hin und her und kommen kaum vom Fleck. Trotzdem wird Energie übertragen.",
				"Die <strong>Frequenz</strong> gibt an, wie viele vollständige Schwingungen in einer Sekunde stattfinden. Ihre Einheit ist <strong>1 Hertz (Hz)</strong>, benannt nach dem Physiker Heinrich Hertz: 1 Hz bedeutet eine Schwingung pro Sekunde. Das Stromnetz in Deutschland hat 50 Hz. Am Oszilloskop sieht Gleichspannung wie eine waagrechte Linie aus, Wechselspannung wie eine Wellenlinie.",
			],
			example:
				"Ein Oszilloskop zeigt in 0,1 s genau 5 vollständige Schwingungen. In einer Sekunde wären es 50 Schwingungen. Die Frequenz beträgt also 50 Hz, wie im Stromnetz.",
			rule: "Bei Gleichspannung wandern die Elektronen in eine Richtung, bei Wechselspannung schwingen sie hin und her. Die Frequenz in Hertz gibt die Schwingungen pro Sekunde an.",
			formulas: [
				{ name: "Frequenz", html: "f = Anzahl der Schwingungen : Zeit", quantities: "Einheit 1 Hz = 1 Schwingung pro Sekunde (Heinrich Hertz)" },
				{ name: "Stromnetz", html: "f = 50 Hz", quantities: "Wechselspannung" },
			],
			quiz: { q: "Wie bewegen sich die Elektronen in einem Draht an Wechselspannung?", right: "Sie schwingen hin und her.", wrong: ["Sie wandern immer in eine Richtung.", "Sie bleiben völlig still."], why: "Die Pole wechseln ständig, also wechselt auch die Bewegungsrichtung." },
			lab: acdcLab,
			exercises: [
				choicePool(
					"unterschied",
					"Gleich: eine Richtung. Wechsel: hin und her.",
					[
						{ q: "Welche Quelle liefert Gleichspannung?", right: "Eine Batterie", wrong: ["Die Steckdose", "Ein Kraftwerksgenerator"], why: "Die Pole einer Batterie bleiben gleich." },
						{ q: "Wie sieht Gleichspannung am Oszilloskop aus?", right: "Wie eine waagrechte Linie", wrong: ["Wie eine Wellenlinie", "Wie ein Kreis"], why: "Die Spannung bleibt gleich groß." },
						{ q: "Was passiert bei Wechselspannung mit den Polen?", right: "Plus und Minus tauschen ständig die Rollen.", wrong: ["Sie bleiben immer gleich.", "Es gibt keine Pole."], why: "Darum schwingen die Elektronen hin und her." },
					],
					[
						{ q: "Die Elektronen kommen bei Wechselspannung kaum vom Fleck. Wieso leuchtet die Lampe trotzdem?", right: "Die Energie wird auch durch das Hin- und Herschwingen übertragen.", wrong: ["Weil die Lampe eine Batterie enthält.", "Weil die Elektronen doch durch die ganze Leitung rasen."], why: "Wie bei einer Säge: Hin- und Herbewegung kann Arbeit verrichten." },
						{ q: "Warum braucht ein Handy ein Ladegerät an der Steckdose?", right: "Der Akku braucht Gleichspannung mit kleiner Spannung, die Steckdose liefert 230 V Wechselspannung.", wrong: ["Weil die Steckdose Gleichspannung liefert.", "Weil Akkus Wechselspannung speichern."], why: "Das Netzteil spannt herunter und richtet gleich." },
						{ q: "Ein Lämpchen flackert an einer Wechselspannung mit 2 Hz deutlich. Warum flackert eine Lampe am Netz mit 50 Hz kaum sichtbar?", right: "Die Schwingungen sind so schnell, dass das Auge sie nicht trennen kann.", wrong: ["Weil das Netz Gleichspannung liefert.", "Weil die Elektronen am Netz stillstehen."], why: "50 Schwingungen pro Sekunde sind für das Auge zu schnell." },
					],
				),
				{
					id: "frequenz",
					make: (rng, level) => {
						if (level === 1) {
							const t = rng.pick([2, 4, 5, 10]);
							const f = rng.pick([5, 10, 25, 50]);
							return numberTask(level, {
								prompt: `Ein Messgerät zählt in ${t} s genau ${f * t} vollständige Schwingungen. Wie groß ist die Frequenz?`,
								given: [`Schwingungen: ${f * t}`, `Zeit: ${t} s`],
								hint: "f = Anzahl der Schwingungen : Zeit",
								answer: f,
								unit: "Hz",
								digits: 0,
								steps: ["Teile die Anzahl der Schwingungen durch die Zeit.", `${f * t} : ${t} s`, `<strong>${f} Hz</strong>`],
								slips: [{ value: f * t * t, hint: "Teile durch die Zeit, statt mit ihr zu multiplizieren." }],
							});
						}
						const n = rng.pick([2, 4, 5]);
						const ms = rng.pick([40, 50, 100]);
						const f = (n * 1000) / ms;
						return numberTask(level, {
							prompt: `Auf einem Oszilloskopbild siehst du ${n} vollständige Schwingungen in ${ms} ms. Welche Frequenz hat die Wechselspannung?`,
							given: [`${n} Schwingungen`, `${ms} ms = ${fmt(ms / 1000, 2)} s`],
							hint: "",
							answer: f,
							unit: "Hz",
							digits: 0,
							steps: [`Rechne die Zeit in Sekunden um: ${ms} ms = ${fmt(ms / 1000, 2)} s.`, `${n} : ${fmt(ms / 1000, 2)} s`, `<strong>${fmt(f, 0)} Hz</strong>`],
							slips: [{ value: n / ms, hint: "Rechne die Zeit zuerst in Sekunden um." }],
						});
					},
				},
				choicePool(
					"hertz",
					"1 Hz = eine Schwingung pro Sekunde.",
					[
						{ q: "Welche Frequenz hat das Stromnetz in Deutschland?", right: "50 Hz", wrong: ["230 Hz", "1 Hz"], why: "230 ist die Spannung in Volt, nicht die Frequenz." },
						{ q: "Was bedeutet 1 Hertz?", right: "Eine vollständige Schwingung pro Sekunde", wrong: ["Ein Volt pro Sekunde", "Ein Elektron pro Sekunde"], why: "Hertz ist die Einheit der Frequenz." },
						{ q: "Nach wem ist die Einheit Hertz benannt?", right: "Nach Heinrich Hertz", wrong: ["Nach Michael Faraday", "Nach James Watt"], why: "Heinrich Hertz forschte zu elektromagnetischen Schwingungen." },
					],
					[
						{ q: "Eine Wechselspannung hat 100 Hz statt 50 Hz. Was ändert sich?", right: "Die Elektronen schwingen doppelt so oft pro Sekunde hin und her.", wrong: ["Die Spannung ist doppelt so groß.", "Aus Wechselspannung wird Gleichspannung."], why: "Die Frequenz zählt die Schwingungen pro Sekunde." },
						{ q: "Ein Oszilloskop zeigt eine waagrechte Linie über der Nulllinie. Welche Frequenz liegt vor?", right: "Keine, es ist Gleichspannung (0 Hz).", wrong: ["50 Hz", "1 Hz"], why: "Ohne Schwingung gibt es keine Frequenz." },
						{ q: "In welche Richtung fließen die Elektronen an einer Batterie?", right: "Vom Minuspol durch den Stromkreis zum Pluspol", wrong: ["Vom Pluspol zum Minuspol", "Abwechselnd hin und her"], why: "Die technische Stromrichtung ist dazu entgegengesetzt festgelegt." },
					],
				),
			],
			done: "Du unterscheidest Gleich- und Wechselspannung im Elektronenmodell und bestimmst Frequenzen.",
		},
		{
			id: "amplitude-periode",
			title: "Amplitude und Periode am Oszilloskop",
			subtitle: "Lies Amplitude und Periodendauer einer Wechselspannung ab und berechne die Frequenz.",
			section: "2.2",
			tracks: ["M"],
			why: "Elektriker, Tontechnikerinnen und Mechatroniker lesen am Oszilloskop ab, wie groß und wie schnell eine Spannung schwingt.",
			text: [
				"Am Oszilloskop siehst du eine Wechselspannung als Wellenlinie. Die <strong>Amplitude</strong> û ist der größte Wert der Spannung, gemessen von der Nulllinie aus. Die <strong>Periode</strong> oder <strong>Periodendauer</strong> T ist die Zeit für eine vollständige Schwingung.",
				"Periode und Frequenz hängen zusammen: Je kürzer die Periode, desto größer die Frequenz. Es gilt f = 1 : T und T = 1 : f. Bei der Netzfrequenz von 50 Hz dauert eine Periode 1 : 50 s = 0,02 s = 20 ms.",
				"Die 230 V der Steckdose sind der Effektivwert: Eine Gleichspannung von 230 V hätte in einer Lampe dieselbe Wirkung. Die Amplitude der Netzspannung ist größer, etwa 325 V.",
			],
			example:
				"Auf dem Bildschirm entspricht ein Kästchen 10 ms. Eine Schwingung ist 4 Kästchen lang, also T = 40 ms = 0,04 s. Dann ist f = 1 : 0,04 s = 25 Hz. Der höchste Punkt liegt 2 Kästchen über der Nulllinie; bei 5 V pro Kästchen ist die Amplitude 10 V.",
			rule: "Die Amplitude ist der größte Wert der Schwingung, die Periode T die Dauer einer Schwingung. Es gilt f = 1 : T.",
			formulas: [
				{ name: "Periode und Frequenz", html: "f = 1 : T · T = 1 : f", quantities: "T in s, f in Hz" },
				{ name: "Netz", html: "f = 50 Hz → T = 20 ms", quantities: "Amplitude der Netzspannung etwa 325 V" },
			],
			quiz: { q: "Eine Wechselspannung hat die Periodendauer T = 20 ms. Welche Frequenz hat sie?", right: "50 Hz", wrong: ["20 Hz", "200 Hz"], why: "f = 1 : 0,02 s = 50 Hz." },
			lab: periodLab,
			exercises: [
				{
					id: "periode",
					make: (rng, level) => {
						const f = rng.pick([10, 20, 25, 40, 50, 100, 200, 250]);
						const t = 1000 / f;
						if (level === 1) {
							return numberTask(level, {
								prompt: `Eine Wechselspannung hat die Frequenz ${f} Hz. Wie lang ist eine Periode in Millisekunden?`,
								given: [`f = ${f} Hz`],
								hint: "T = 1 : f, dann 1 s = 1000 ms",
								answer: t,
								unit: "ms",
								digits: 0,
								steps: [`T = 1 : ${f} Hz = ${fmt(1 / f, 3)} s`, `${fmt(1 / f, 3)} s · 1000`, `<strong>${fmt(t, 0)} ms</strong>`],
								slips: [{ value: 1 / f, hint: "Das ist T in Sekunden. Gefragt ist T in Millisekunden." }],
							});
						}
						return numberTask(level, {
							prompt: `Am Oszilloskop dauert eine Schwingung ${fmt(t, 0)} ms. Welche Frequenz hat die Spannung?`,
							given: [`T = ${fmt(t, 0)} ms = ${fmt(t / 1000, 3)} s`],
							hint: "",
							answer: f,
							unit: "Hz",
							digits: 0,
							steps: [`Rechne in Sekunden: T = ${fmt(t / 1000, 3)} s`, `f = 1 : ${fmt(t / 1000, 3)} s`, `<strong>${f} Hz</strong>`],
							slips: [{ value: 1 / t, hint: "Rechne T zuerst in Sekunden um." }],
						});
					},
				},
				{
					id: "ablesen",
					make: (rng, level) => {
						const div = rng.pick([2, 5, 10]);
						const boxes = rng.pick([2, 3, 4, 5]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Am Oszilloskop entspricht ein Kästchen senkrecht ${div} V. Der höchste Punkt der Wellenlinie liegt ${boxes} Kästchen über der Nulllinie. Wie groß ist die Amplitude?`,
								given: [`${div} V pro Kästchen`, `${boxes} Kästchen`],
								hint: "Amplitude = Kästchen · Volt pro Kästchen",
								answer: div * boxes,
								unit: "V",
								digits: 0,
								steps: ["Die Amplitude wird von der Nulllinie bis zum höchsten Punkt gemessen.", `${boxes} · ${div} V`, `<strong>${div * boxes} V</strong>`],
								slips: [{ value: 2 * div * boxes, hint: "Miss von der Nulllinie bis zum höchsten Punkt, nicht vom tiefsten bis zum höchsten." }],
							});
						}
						const ms = rng.pick([5, 10, 20]);
						const f = 1000 / (boxes * ms);
						return numberTask(level, {
							prompt: `Waagrecht entspricht ein Kästchen ${ms} ms. Eine vollständige Schwingung ist ${boxes} Kästchen lang. Welche Frequenz hat die Spannung?`,
							given: [`${ms} ms pro Kästchen`, `${boxes} Kästchen pro Schwingung`],
							hint: "",
							answer: f,
							unit: "Hz",
							digits: 1,
							steps: [`T = ${boxes} · ${ms} ms = ${boxes * ms} ms = ${fmt((boxes * ms) / 1000, 3)} s`, `f = 1 : ${fmt((boxes * ms) / 1000, 3)} s`, `<strong>${fmt(f, 1)} Hz</strong>`],
							slips: [
								{ value: boxes * ms, hint: "Das ist die Periodendauer T in ms. Die Frequenz ist f = 1 : T." },
								{ value: 1 / (boxes * ms), hint: "Rechne T zuerst in Sekunden um." },
							],
						});
					},
				},
				choicePool(
					"bedeutung",
					"Amplitude: größter Wert. Periode: Dauer einer Schwingung.",
					[
						{ q: "Was gibt die Amplitude einer Wechselspannung an?", right: "Den größten Wert der Spannung", wrong: ["Die Dauer einer Schwingung", "Die Anzahl der Schwingungen pro Sekunde"], why: "Die Amplitude ist der Scheitelwert." },
						{ q: "Was ist die Periodendauer T?", right: "Die Zeit für eine vollständige Schwingung", wrong: ["Die größte Spannung", "Die Zahl der Elektronen"], why: "T misst man waagrecht auf dem Oszilloskop." },
						{ q: "Die Frequenz verdoppelt sich. Was passiert mit der Periodendauer?", right: "Sie halbiert sich.", wrong: ["Sie verdoppelt sich.", "Sie bleibt gleich."], why: "T = 1 : f." },
					],
					[
						{ q: "Zwei Wellenlinien haben gleiche Perioden, aber eine ist doppelt so hoch. Was unterscheidet die Spannungen?", right: "Nur die Amplitude", wrong: ["Nur die Frequenz", "Amplitude und Frequenz"], why: "Gleiche Periode heißt gleiche Frequenz." },
						{ q: "Warum ist die Amplitude der Netzspannung größer als 230 V?", right: "230 V ist der Effektivwert; die Spannung erreicht kurz höhere Werte bis etwa 325 V.", wrong: ["Weil das Messgerät falsch misst.", "Weil die Frequenz 230 Hz beträgt."], why: "Die Amplitude beträgt etwa 325 V." },
						{ q: "Bei einem Generator dreht sich der Magnet schneller. Was zeigt das Oszilloskop?", right: "Kürzere Perioden und eine größere Amplitude", wrong: ["Längere Perioden und eine kleinere Amplitude", "Eine waagrechte Linie"], why: "Schnellere Änderung: höhere Frequenz und größere Induktionsspannung." },
					],
				),
			],
			done: "Du liest Amplitude und Periode ab und rechnest zwischen Periode und Frequenz um.",
		},
		{
			id: "generator",
			title: "Der Generator: Strom aus Drehung",
			subtitle: "Beschreibe den Generator als Anwendung der Induktion.",
			section: "2.2",
			why: "Generatoren liefern fast den ganzen Strom im Netz, im Kraftwerk, im Windrad oder als Notstromaggregat im Krankenhaus.",
			text: [
				"Ein <strong>Generator</strong> wandelt Bewegungsenergie in elektrische Energie um. Ein Magnet dreht sich gegenüber feststehenden Spulen (oder eine Spule dreht sich im Magnetfeld). Dabei ändert sich das Magnetfeld in den Spulen ständig, und es wird eine Spannung induziert.",
				"Weil sich die Richtung der Änderung bei jeder halben Umdrehung umkehrt, entsteht eine <strong>Wechselspannung</strong>. Dreht sich der Magnet schneller, wird die Spannung größer und die Frequenz höher. Bei einem einfachen Generator mit einem Nord- und einem Südpol entspricht jede Umdrehung einer Schwingung: 50 Umdrehungen pro Sekunde ergeben 50 Hz.",
				"Anwendungen: der Fahrraddynamo, der <strong>Notstromgenerator</strong> (ein Dieselmotor treibt ihn an, etwa im Krankenhaus) und der <strong>Kraftwerksgenerator</strong>, den eine Turbine antreibt. Große Generatoren nutzen statt des Dauermagneten einen Elektromagneten.",
			],
			example:
				"Ein Kraftwerksgenerator mit einem Polpaar dreht sich 3000-mal pro Minute. Das sind 3000 : 60 = 50 Umdrehungen pro Sekunde. Er erzeugt also Wechselspannung mit 50 Hz.",
			rule: "Im Generator dreht sich ein Magnet gegenüber Spulen. Das Magnetfeld in den Spulen ändert sich ständig, es entsteht eine Wechselspannung. Bewegungsenergie wird zu elektrischer Energie.",
			formulas: [
				{ name: "Generator", html: "Bewegungsenergie → elektrische Energie", quantities: "Magnet (Rotor) dreht sich, Spulen (Stator) stehen fest" },
				{ name: "Frequenz (ein Polpaar)", html: "f = Umdrehungen pro Sekunde", quantities: "3000 Umdrehungen pro Minute → 50 Hz" },
			],
			quiz: { q: "Warum liefert ein Generator Wechselspannung?", right: "Die Richtung der Feldänderung in der Spule kehrt sich bei jeder halben Umdrehung um.", wrong: ["Weil er eine Batterie enthält.", "Weil der Magnet ständig seine Pole verliert."], why: "Einmal nähert sich ein Nordpol, dann ein Südpol." },
			lab: generatorLab,
			exercises: [
				choicePool(
					"aufbau",
					"Drehender Magnet, feste Spulen, Antrieb.",
					[
						{ q: "Was dreht sich im Modellgenerator der App?", right: "Der Magnet", wrong: ["Die Spulen und das Messgerät", "Nichts, er arbeitet ohne Bewegung"], why: "Der Magnet ist der Rotor." },
						{ q: "Welche Energieumwandlung findet im Generator statt?", right: "Bewegungsenergie → elektrische Energie", wrong: ["Elektrische Energie → Bewegungsenergie", "Wärme → Licht"], why: "Der Antrieb liefert Bewegung, der Generator Strom." },
						{ q: "Was passiert mit der Spannung, wenn sich der Generator schneller dreht?", right: "Sie wird größer, und die Frequenz steigt.", wrong: ["Sie wird kleiner.", "Sie bleibt gleich, nur die Farbe ändert sich."], why: "Das Magnetfeld ändert sich schneller." },
					],
					[
						{ q: "Warum nutzen große Kraftwerksgeneratoren einen Elektromagneten statt eines Dauermagneten?", right: "Sein Magnetfeld ist sehr stark und lässt sich einstellen.", wrong: ["Weil Dauermagnete keine Spannung induzieren.", "Weil Elektromagnete keinen Strom brauchen."], why: "Der Elektromagnet ist schaltbar und regelbar." },
						{ q: "Ein Notstromgenerator wird an ein Krankenhaus angeschlossen. Woher kommt seine Bewegungsenergie?", right: "Ein Dieselmotor treibt ihn an.", wrong: ["Aus dem Stromnetz", "Aus einer Batterie im Generator"], why: "Er muss gerade dann arbeiten, wenn das Netz ausfällt." },
						{ q: "Warum ist es schwerer, die Kurbel eines Generators zu drehen, wenn eine Lampe angeschlossen ist?", right: "Die Lampe nimmt Energie ab, die du als Bewegungsenergie hineinstecken musst.", wrong: ["Weil die Lampe den Magneten festhält.", "Weil der Generator dann Gleichstrom liefert."], why: "Energie geht nicht verloren: Was die Lampe abgibt, musst du liefern." },
					],
				),
				{
					id: "frequenz",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([5, 10, 20, 25, 40, 50, 60]);
							return numberTask(level, {
								prompt: `Ein Generator mit einem Polpaar dreht sich ${n}-mal pro Sekunde. Welche Frequenz hat die Wechselspannung?`,
								given: [`${n} Umdrehungen pro Sekunde`],
								hint: "Ein Polpaar: Frequenz = Umdrehungen pro Sekunde",
								answer: n,
								unit: "Hz",
								digits: 0,
								steps: ["Jede Umdrehung erzeugt eine vollständige Schwingung.", `${n} Schwingungen pro Sekunde`, `<strong>${n} Hz</strong>`],
							});
						}
						const perMinute = rng.pick([600, 1200, 1500, 1800, 3000, 3600]);
						const f = perMinute / 60;
						return numberTask(level, {
							prompt: `Ein Generator mit einem Polpaar dreht sich ${fmt(perMinute, 0)}-mal pro Minute. Welche Frequenz hat seine Spannung?`,
							given: [`${fmt(perMinute, 0)} Umdrehungen pro Minute`],
							hint: "",
							answer: f,
							unit: "Hz",
							digits: 0,
							steps: ["Rechne in Umdrehungen pro Sekunde um.", `${fmt(perMinute, 0)} : 60`, `<strong>${fmt(f, 0)} Hz</strong>`],
							slips: [{ value: perMinute, hint: "Das sind Umdrehungen pro Minute. Teile durch 60." }],
						});
					},
				},
				choicePool(
					"anwendungen",
					"Dynamo, Notstrom, Kraftwerk: Bewegung wird Strom.",
					[
						{ q: "Was treibt den Generator in einem Kraftwerk an?", right: "Eine Turbine", wrong: ["Eine Batterie", "Ein Transformator"], why: "Dampf, Wasser oder Wind drehen die Turbine." },
						{ q: "Welches Gerät ist ein kleiner Generator?", right: "Der Fahrraddynamo", wrong: ["Die Glühlampe", "Der Wasserkocher"], why: "Er wandelt die Drehung des Rades in elektrische Energie um." },
						{ q: "Wofür braucht ein Krankenhaus einen Notstromgenerator?", right: "Damit Geräte bei einem Stromausfall weiterlaufen", wrong: ["Um Wasser zu kochen", "Um das Netz zu verkleinern"], why: "Er liefert Strom unabhängig vom Netz." },
					],
					[
						{ q: "In einem Wasserkraftwerk und in einem Windrad steckt jeweils ein Generator. Was ist anders?", right: "Was die Turbine antreibt: Wasser oder Wind", wrong: ["Das Prinzip der Induktion", "Dass einer Gleichspannung liefert"], why: "Der Generator arbeitet in beiden gleich." },
						{ q: "Warum müssen alle Generatoren im Netz im gleichen Takt laufen?", right: "Damit alle Wechselspannung mit derselben Frequenz von 50 Hz liefern.", wrong: ["Damit sie gleich laut sind.", "Weil sie sonst Gleichspannung liefern."], why: "Im Netz müssen alle Wechselspannungen im Takt schwingen." },
						{ q: "Ein Fahrraddynamo liefert bei Schrittgeschwindigkeit kaum Licht. Warum?", right: "Der Magnet dreht sich langsam, die Induktionsspannung ist klein.", wrong: ["Weil der Dynamo dann Gleichspannung liefert.", "Weil die Lampe nur bei Tag leuchtet."], why: "Langsame Änderung, kleine Spannung." },
					],
				),
			],
			done: "Du erklärst den Generator als Anwendung der Induktion und berechnest seine Frequenz.",
		},
		{
			id: "motor-generator",
			title: "Motor und Generator vergleichen",
			subtitle: "Vergleiche Aufbau und Funktion und erkenne die Umkehrbarkeit der Energieumwandlung.",
			section: "2.2",
			tracks: ["M"],
			why: "E-Autos und E-Bikes laden beim Bremsen ihren Akku. Das klappt, weil Motor und Generator im Grunde dieselbe Maschine sind.",
			text: [
				"Elektromotor und Generator sind ähnlich <strong>aufgebaut</strong>: Beide haben einen feststehenden Teil (Stator) und einen drehbaren Teil (Rotor), dazu Magnete und Spulen.",
				"Ihre <strong>Funktion</strong> ist umgekehrt: Im Elektromotor wirkt auf den Strom im Magnetfeld eine Kraft (Lorentzkraft), elektrische Energie wird zu Bewegungsenergie. Im Generator ändert die Drehung das Magnetfeld in den Spulen, es entsteht eine Induktionsspannung: Bewegungsenergie wird zu elektrischer Energie.",
				"Die Energieumwandlung ist also <strong>umkehrbar</strong>. Dreht man die Achse eines Elektromotors von außen, liefert er Spannung. Das nutzen E-Autos, E-Bikes und Straßenbahnen beim Bremsen (Rekuperation): Der Antrieb arbeitet als Generator und lädt den Akku oder speist ins Netz zurück. In Pumpspeicherkraftwerken arbeitet dieselbe Maschine nachts als Motor für die Pumpe und tagsüber als Generator.",
			],
			example:
				"Du schließt eine Lampe an einen kleinen Spielzeugmotor und drehst seine Achse schnell mit den Fingern. Die Lampe leuchtet schwach. Der Motor arbeitet als Generator.",
			rule: "Motor und Generator sind ähnlich aufgebaut. Der Motor wandelt elektrische Energie in Bewegungsenergie um, der Generator umgekehrt. Die Energieumwandlung ist umkehrbar.",
			formulas: [
				{ name: "Elektromotor", html: "elektrische Energie → Bewegungsenergie", quantities: "Ursache: Lorentzkraft" },
				{ name: "Generator", html: "Bewegungsenergie → elektrische Energie", quantities: "Ursache: Induktion" },
			],
			quiz: { q: "Was passiert, wenn du die Achse eines Elektromotors von außen drehst und eine Lampe anschließt?", right: "Er arbeitet als Generator, die Lampe kann leuchten.", wrong: ["Gar nichts, Motoren erzeugen nie Spannung.", "Der Motor wird zum Transformator."], why: "Die Energieumwandlung ist umkehrbar." },
			lab: reversibleLab,
			exercises: [
				choicePool(
					"vergleich",
					"Gleicher Aufbau, umgekehrte Energieumwandlung.",
					[
						{ q: "Was haben Motor und Generator gemeinsam?", right: "Beide haben Stator, Rotor, Magnete und Spulen.", wrong: ["Beide wandeln Wärme in Licht um.", "Beide brauchen keinen Magneten."], why: "Der Aufbau ist sehr ähnlich." },
						{ q: "Welche Umwandlung findet im Generator statt?", right: "Bewegungsenergie → elektrische Energie", wrong: ["Elektrische Energie → Bewegungsenergie", "Chemische Energie → Licht"], why: "Er wird angetrieben und liefert Strom." },
						{ q: "Welches Prinzip nutzt der Elektromotor?", right: "Die Kraft auf einen Strom im Magnetfeld", wrong: ["Die Induktion durch Feldänderung", "Die Wärmewirkung des Stroms"], why: "Die Lorentzkraft dreht den Rotor." },
					],
					[
						{ q: "Was bedeutet „umkehrbare Energieumwandlung“ bei Motor und Generator?", right: "Dieselbe Maschine kann je nach Betrieb in beide Richtungen umwandeln.", wrong: ["Energie verschwindet und entsteht neu.", "Die Maschine läuft rückwärts schneller."], why: "Strom rein gibt Drehung, Drehung rein gibt Strom." },
						{ q: "Warum wird ein E-Auto beim Rekuperieren langsamer?", right: "Seine Bewegungsenergie wird in elektrische Energie für den Akku umgewandelt.", wrong: ["Weil der Akku das Auto festhält.", "Weil der Motor dann ausgeschaltet ist."], why: "Die Energie wird der Bewegung entnommen." },
						{ q: "Ein Pumpspeicherkraftwerk pumpt nachts Wasser hoch und erzeugt tagsüber Strom. Welche Rolle hat die Maschine nachts?", right: "Sie arbeitet als Motor.", wrong: ["Sie arbeitet als Generator.", "Sie arbeitet als Transformator."], why: "Nachts treibt Strom die Pumpe an." },
					],
				),
				choicePool(
					"alltag",
					"Antreiben = Motor, Bremsen oder Kurbeln = Generator.",
					[
						{ q: "Ein E-Bike fährt bergauf mit Motorhilfe. Als was arbeitet der Antrieb?", right: "Als Elektromotor", wrong: ["Als Generator", "Als Transformator"], why: "Der Akku liefert Energie für die Bewegung." },
						{ q: "Ein E-Bike mit Rekuperation fährt bergab und bremst. Als was arbeitet der Antrieb?", right: "Als Generator", wrong: ["Als Elektromotor", "Gar nicht"], why: "Die Bewegung wird in elektrische Energie umgewandelt." },
						{ q: "Welches Beispiel zeigt einen Generator?", right: "Ein Windrad", wrong: ["Ein Ventilator", "Ein Föhn"], why: "Der Wind dreht den Rotor, es entsteht Strom." },
					],
					[
						{ q: "Ein Ventilator und ein kleines Windrad sehen fast gleich aus. Worin unterscheiden sie sich?", right: "In der Richtung der Energieumwandlung", wrong: ["Im Prinzip der Induktion", "Darin, dass das Windrad keinen Magneten hat"], why: "Der Ventilator bewegt Luft, das Windrad wird von ihr bewegt." },
						{ q: "Warum wird der Akku eines E-Autos beim Bremsen nie ganz voll?", right: "Beim Umwandeln entsteht auch Wärme, und vorher wurde mehr Energie zum Beschleunigen gebraucht.", wrong: ["Weil Generatoren keine Energie liefern.", "Weil Akkus nur beim Fahren laden."], why: "Jede Umwandlung entwertet einen Teil der Energie." },
						{ q: "Eine Straßenbahn speist beim Bremsen Energie ins Netz zurück. Was nutzt sie?", right: "Die Umkehrbarkeit von Motor und Generator", wrong: ["Einen Transformator, der Bewegung umwandelt", "Die Wärme der Bremsen"], why: "Ihr Antrieb wird beim Bremsen zum Generator." },
					],
				),
				choicePool(
					"ursache",
					"Motor: Lorentzkraft. Generator: Induktion.",
					[
						{ q: "Was muss man einem Motor zuführen, damit er sich dreht?", right: "Elektrische Energie", wrong: ["Bewegungsenergie", "Licht"], why: "Der Strom erzeugt die Drehung." },
						{ q: "Was muss man einem Generator zuführen, damit er Strom liefert?", right: "Bewegungsenergie", wrong: ["Elektrische Energie", "Nichts"], why: "Der Antrieb dreht den Rotor." },
						{ q: "Welches Bauteil sorgt beim Gleichstrommotor dafür, dass er sich weiterdreht?", right: "Der Kommutator", wrong: ["Der Transformator", "Die Lampe"], why: "Er polt den Strom im Rotor um." },
					],
					[
						{ q: "Ein Gleichstrommotor mit Kommutator wird als Generator gedreht. Was liefert er ungefähr?", right: "Eine Spannung, deren Richtung gleich bleibt", wrong: ["Eine Wechselspannung mit 50 Hz", "Gar keine Spannung"], why: "Der Kommutator polt die induzierte Spannung jede halbe Umdrehung um." },
						{ q: "Warum gehört der Vergleich von Motor und Generator zur Lebensgrundlage Energie?", right: "Er zeigt, wie elektrische Energie erzeugt und genutzt wird.", wrong: ["Weil beide Wärme speichern.", "Weil beide nur in Kraftwerken vorkommen."], why: "Erzeugung und Nutzung sind zwei Seiten derselben Physik." },
						{ q: "Welche Aussage ist sachlich richtig?", right: "Ein Generator braucht einen Antrieb, sonst liefert er keine Energie.", wrong: ["Ein Generator erzeugt Energie aus dem Nichts.", "Ein Motor liefert immer mehr Energie, als er bekommt."], why: "Energie wird nur umgewandelt." },
					],
				),
			],
			done: "Du vergleichst Motor und Generator und erklärst die Umkehrbarkeit der Energieumwandlung.",
		},
		{
			id: "transformator",
			title: "Der Transformator spannt um",
			subtitle: "Beschreibe Aufbau und Funktion und berechne Spannungen mit U₁ : U₂ = N₁ : N₂.",
			section: "2.2",
			why: "Ohne Transformatoren gäbe es kein Stromnetz und keine Handy-Ladegeräte. Sie machen aus 230 V wenige Volt oder aus einigen Tausend Volt Hochspannung.",
			text: [
				"Ein <strong>Transformator</strong> besteht aus zwei Spulen auf einem gemeinsamen, geschlossenen <strong>Eisenkern</strong>: der <strong>Primärspule</strong> mit N₁ Windungen und der <strong>Sekundärspule</strong> mit N₂ Windungen.",
				"Fließt Wechselstrom durch die Primärspule, entsteht ein Magnetfeld, das ständig seine Richtung und Stärke ändert. Der Eisenkern leitet es durch die Sekundärspule. Dort wird eine Wechselspannung induziert. Mit Gleichspannung ändert sich das Feld nur beim Ein- und Ausschalten; danach liefert der Transformator keine Spannung. Er funktioniert also nur mit Wechselspannung.",
				"Am unbelasteten Transformator verhalten sich die Spannungen wie die Windungszahlen: <strong>U₁ : U₂ = N₁ : N₂</strong>. Hat die Sekundärspule mehr Windungen, wird die Spannung hochgespannt, sonst heruntergespannt. Anwendungen: Umspannwerke und Trafostationen im Stromnetz, Netzteile und Ladegeräte, Schmelzöfen und Schweißgeräte.",
			],
			example:
				"Die Primärspule hat 1000 Windungen und liegt an 230 V. Die Sekundärspule hat 50 Windungen. Dann gilt U₂ = 230 V · 50 : 1000 = 11,5 V. Der Transformator spannt herunter.",
			rule: "Ein Transformator braucht Wechselspannung. Am unbelasteten Transformator gilt U₁ : U₂ = N₁ : N₂, also U₂ = U₁ · N₂ : N₁.",
			formulas: [
				{ name: "Spannungen am Transformator", html: "U<sub>1</sub> : U<sub>2</sub> = N<sub>1</sub> : N<sub>2</sub>", quantities: "U₂ = U₁ · N₂ : N₁ (unbelastet)" },
				{ name: "Aufbau", html: "Primärspule · geschlossener Eisenkern · Sekundärspule", quantities: "nur mit Wechselspannung" },
			],
			quiz: { q: "Warum funktioniert ein Transformator nicht mit Gleichspannung?", right: "Das Magnetfeld ändert sich dann nicht, also wird nichts induziert.", wrong: ["Weil Gleichspannung zu klein ist.", "Weil der Eisenkern Gleichstrom nicht leitet."], why: "Induktion braucht eine Feldänderung." },
			lab: transformerLab,
			exercises: [
				{
					id: "spannung",
					make: (rng, level) => {
						if (level === 1) {
							const n1 = rng.pick([200, 400, 500, 600, 800, 1000, 1200]);
							const n2 = rng.pick([50, 100, 200, 300, 600, 1000, 2400].filter((n) => n !== n1));
							const u1 = rng.pick([6, 12, 24, 230]);
							const u2 = (u1 * n2) / n1;
							return numberTask(level, {
								prompt: `Ein Transformator hat N₁ = ${n1} und N₂ = ${n2} Windungen. Die Primärspannung ist U₁ = ${u1} V. Berechne U₂ (unbelastet).`,
								given: [`N₁ = ${n1}`, `N₂ = ${n2}`, `U₁ = ${u1} V`],
								hint: "U₂ = U₁ · N₂ : N₁",
								answer: u2,
								unit: "V",
								digits: 2,
								steps: ["Setze in U₂ = U₁ · N₂ : N₁ ein.", `${u1} V · ${n2} : ${n1}`, `<strong>${fmt(u2, 2)} V</strong>`],
								slips: [{ value: (u1 * n1) / n2, hint: "Du hast N₁ und N₂ vertauscht. Es gilt U₂ = U₁ · N₂ : N₁." }],
							});
						}
						const [n1, n2] = rng.pick(NETZTEILE);
						const u2 = (230 * n2) / n1;
						return numberTask(level, {
							prompt: `Ein Netzteil soll aus 230 V eine Wechselspannung von ${fmt(u2, 2)} V machen. Die Primärspule hat ${fmt(n1, 0)} Windungen. Wie viele Windungen braucht die Sekundärspule?`,
							given: [`U₁ = 230 V`, `U₂ = ${fmt(u2, 2)} V`, `N₁ = ${fmt(n1, 0)}`],
							hint: "",
							answer: n2,
							unit: "",
							digits: 0,
							label: "N₂",
							steps: ["Stelle U₁ : U₂ = N₁ : N₂ nach N₂ um: N₂ = N₁ · U₂ : U₁", `${fmt(n1, 0)} · ${fmt(u2, 2)} V : 230 V`, `<strong>N₂ = ${n2}</strong>`],
							slips: [{ value: (n1 * 230) / u2, hint: "Du hast die Spannungen vertauscht. N₂ = N₁ · U₂ : U₁." }],
						});
					},
				},
				choicePool(
					"aufbau",
					"Zwei Spulen, ein geschlossener Eisenkern, Wechselspannung.",
					[
						{ q: "Woraus besteht ein Transformator?", right: "Aus zwei Spulen auf einem gemeinsamen Eisenkern", wrong: ["Aus einem Magneten und einer Lampe", "Aus einer Batterie und einem Schalter"], why: "Primär- und Sekundärspule teilen sich den Kern." },
						{ q: "Welche Aufgabe hat der Eisenkern?", right: "Er leitet das Magnetfeld von der Primär- zur Sekundärspule.", wrong: ["Er leitet den Strom von Spule zu Spule.", "Er speichert die Spannung."], why: "Die Spulen sind elektrisch nicht verbunden." },
						{ q: "Die Sekundärspule hat mehr Windungen als die Primärspule. Was passiert mit der Spannung?", right: "Sie wird hochgespannt.", wrong: ["Sie wird heruntergespannt.", "Sie bleibt gleich."], why: "U₂ : U₁ = N₂ : N₁." },
					],
					[
						{ q: "Primär- und Sekundärspule sind elektrisch nicht verbunden. Wie kommt trotzdem Energie hinüber?", right: "Über das sich ändernde Magnetfeld im Eisenkern, das in der Sekundärspule induziert", wrong: ["Durch winzige Löcher im Eisenkern", "Gar nicht, die Sekundärspule bleibt ohne Spannung"], why: "Der Transformator nutzt Induktion." },
						{ q: "Was misst man an der Sekundärspule, wenn die Primärspule an einer Batterie hängt?", right: "Nur beim Ein- und Ausschalten kurz eine Spannung", wrong: ["Dauerhaft die doppelte Spannung", "Dauerhaft 50 Hz"], why: "Nur dann ändert sich das Magnetfeld." },
						{ q: "Warum ist der Eisenkern geschlossen?", right: "So verläuft fast das ganze Magnetfeld auch durch die Sekundärspule.", wrong: ["Damit kein Strom herausfließt.", "Damit er schwerer ist."], why: "Ein offener Kern würde Feld verlieren." },
					],
				),
				choicePool(
					"anwendungen",
					"Netzteil herunter, Kraftwerk hinauf, Schmelzofen große Stromstärke.",
					[
						{ q: "Wozu dient der Transformator in einem Ladegerät?", right: "Er spannt 230 V auf eine kleine Spannung herunter.", wrong: ["Er erzeugt elektrische Energie.", "Er macht aus Gleichspannung Wechselspannung."], why: "Elektronikgeräte brauchen kleine Spannungen." },
						{ q: "Wo findest du große Transformatoren?", right: "In Umspannwerken und Trafostationen", wrong: ["In Taschenlampen mit Batterie", "In Fahrradklingeln"], why: "Dort wird die Netzspannung umgespannt." },
						{ q: "Wofür nutzt ein Schmelzofen einen Transformator?", right: "Für eine sehr große Stromstärke, die das Metall stark erwärmt", wrong: ["Um das Metall zu magnetisieren", "Um Licht zu erzeugen"], why: "Wenige dicke Windungen sekundär liefern große Ströme." },
					],
					[
						{ q: "Ein Ladegerät wird warm, obwohl nichts angeschlossen ist. Was bedeutet das?", right: "Es braucht auch im Leerlauf etwas Energie; man sollte es ausstecken.", wrong: ["Es speichert Energie für später.", "Es erzeugt Energie aus der Steckdose."], why: "Leerlaufverluste werden zu Wärme." },
						{ q: "Warum steht vor jedem Wohngebiet eine Trafostation?", right: "Sie spannt die Mittelspannung des Netzes auf 230 V herunter.", wrong: ["Sie speichert Strom für die Nacht.", "Sie macht aus Wechselspannung Gleichspannung."], why: "Fernleitungen arbeiten mit höheren Spannungen als Haushalte." },
						{ q: "Ein Netzteil hat einen kleinen, leichten Transformator. Warum reicht der?", right: "Moderne Netzteile arbeiten intern mit viel höherer Frequenz; dann genügt ein kleiner Kern.", wrong: ["Weil kleine Transformatoren keine Induktion brauchen.", "Weil Handys keine Spannung brauchen."], why: "Je schneller sich das Feld ändert, desto kleiner kann der Kern sein." },
					],
				),
			],
			done: "Du erklärst den Transformator und berechnest Spannungen und Windungszahlen.",
		},
		{
			id: "trafo-stromstaerke",
			title: "Stromstärken am Transformator",
			subtitle: "Berechne mit I₁ : I₂ = N₂ : N₁, wie ein Transformator große Ströme erzeugt.",
			section: "2.2",
			tracks: ["M"],
			why: "Schweißgeräte und Schmelzöfen brauchen riesige Stromstärken, Fernleitungen möglichst kleine. Beides regelt der Transformator.",
			text: [
				"Ein Transformator kann keine Energie erzeugen. Beim <strong>idealen Transformator</strong> ohne Verluste wird alle Energie, die auf der Primärseite hineingeht, auf der Sekundärseite abgegeben. Spannt er die Spannung herunter, muss deshalb die Stromstärke steigen.",
				"Für die Stromstärken gilt das umgekehrte Verhältnis der Windungszahlen: <strong>I₁ : I₂ = N₂ : N₁</strong>, also I₂ = I₁ · N₁ : N₂. Wenige Windungen auf der Sekundärseite bedeuten eine kleine Spannung und eine große Stromstärke.",
				"Anwendungen: Im <strong>Schmelzofen</strong> und im Schweißtransformator hat die Sekundärspule nur wenige, sehr dicke Windungen. Die große Stromstärke erhitzt das Metall. Im Umspannwerk wird die Spannung hochgespannt, damit in den Fernleitungen nur eine kleine Stromstärke fließt.",
			],
			example:
				"Ein Schmelzofen-Transformator hat N₁ = 1200 und N₂ = 6 Windungen. Auf der Primärseite fließt 1 A. Dann ist I₂ = 1 A · 1200 : 6 = 200 A. Die Spannung sinkt dabei von 230 V auf 230 V · 6 : 1200 = 1,15 V.",
			rule: "Am idealen Transformator gilt I₁ : I₂ = N₂ : N₁. Wird die Spannung heruntergespannt, steigt die Stromstärke im gleichen Verhältnis.",
			formulas: [
				{ name: "Stromstärken am Transformator", html: "I<sub>1</sub> : I<sub>2</sub> = N<sub>2</sub> : N<sub>1</sub>", quantities: "I₂ = I₁ · N₁ : N₂ (idealer Transformator)" },
				{ name: "Zusammenhang", html: "Spannung herunter → Stromstärke herauf", quantities: "Spannung herauf → Stromstärke herunter" },
			],
			quiz: { q: "Ein Transformator spannt von 230 V auf 23 V herunter. Was passiert mit der Stromstärke (ideal)?", right: "Sie ist sekundär zehnmal so groß wie primär.", wrong: ["Sie ist sekundär zehnmal kleiner.", "Sie bleibt gleich."], why: "I₁ : I₂ = N₂ : N₁: Die Stromstärke steigt um den gleichen Faktor, um den die Spannung sinkt." },
			lab: transformerCurrentLab,
			exercises: [
				{
					id: "strom",
					make: (rng, level) => {
						const n2 = rng.pick([6, 12, 24]);
						const n1 = n2 * rng.pick([10, 20, 25, 50, 100]);
						const i1 = rng.pick([1, 2, 3]);
						const i2 = transformerCurrent(i1, n1, n2);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Ein idealer Transformator hat N₁ = ${n1} und N₂ = ${n2}. Primär fließen ${fmt(i1, 1)} A. Berechne die Stromstärke I₂.`,
								given: [`N₁ = ${n1}`, `N₂ = ${n2}`, `I₁ = ${fmt(i1, 1)} A`],
								hint: "I₂ = I₁ · N₁ : N₂",
								answer: i2,
								unit: "A",
								digits: 0,
								steps: ["Setze in I₂ = I₁ · N₁ : N₂ ein.", `${fmt(i1, 1)} A · ${n1} : ${n2}`, `<strong>${fmt(i2, 0)} A</strong>`],
								slips: [{ value: (i1 * n2) / n1, hint: "Bei den Stromstärken ist das Verhältnis umgekehrt: I₂ = I₁ · N₁ : N₂." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Schweißtransformator soll ${fmt(i2, 0)} A liefern. Er hat N₁ = ${n1} und N₂ = ${n2} Windungen. Welche Stromstärke fließt im idealen Fall auf der Primärseite?`,
							given: [`I₂ = ${fmt(i2, 0)} A`, `N₁ = ${n1}`, `N₂ = ${n2}`],
							hint: "",
							answer: i1,
							unit: "A",
							digits: 1,
							steps: ["Stelle um: I₁ = I₂ · N₂ : N₁", `${fmt(i2, 0)} A · ${n2} : ${n1}`, `<strong>${fmt(i1, 1)} A</strong>`],
							slips: [{ value: (i2 * n1) / n2, hint: "Gesucht ist die kleinere Primärstromstärke: I₁ = I₂ · N₂ : N₁." }],
						});
					},
				},
				{
					id: "verhaeltnis",
					make: (rng, level) => {
						if (level === 1) {
							const n1 = rng.pick([600, 1200]);
							const n2 = rng.pick([60, 120, 300]);
							const u2 = (230 * n2) / n1;
							return numberTask(level, {
								prompt: `Ein Transformator an 230 V hat N₁ = ${n1} und N₂ = ${n2}. Berechne die Sekundärspannung U₂.`,
								given: [`U₁ = 230 V`, `N₁ = ${n1}`, `N₂ = ${n2}`],
								hint: "U₂ = U₁ · N₂ : N₁",
								answer: u2,
								unit: "V",
								digits: 1,
								steps: ["Setze ein.", `230 V · ${n2} : ${n1}`, `<strong>${fmt(u2, 1)} V</strong>`],
							});
						}
						const u2 = rng.pick([11.5, 23, 46]);
						const i1 = rng.pick([0.5, 1, 2]);
						const i2 = (i1 * 230) / u2;
						return numberTask(level, {
							prompt: `Ein idealer Transformator spannt 230 V auf ${fmt(u2, 1)} V herunter. Primär fließen ${fmt(i1, 1)} A. Wie groß ist die Stromstärke auf der Sekundärseite?`,
							given: [`U₁ = 230 V`, `U₂ = ${fmt(u2, 1)} V`, `I₁ = ${fmt(i1, 1)} A`],
							hint: "",
							answer: i2,
							unit: "A",
							digits: 1,
							steps: [`Die Spannung sinkt um den Faktor 230 : ${fmt(u2, 1)} = ${fmt(230 / u2, 0)}.`, `Die Stromstärke steigt um denselben Faktor: ${fmt(i1, 1)} A · ${fmt(230 / u2, 0)}`, `<strong>${fmt(i2, 1)} A</strong>`],
							slips: [{ value: (i1 * u2) / 230, hint: "Sinkt die Spannung, steigt die Stromstärke." }],
						});
					},
				},
				choicePool(
					"anwenden",
					"Herunterspannen gibt große Ströme, Hochspannen kleine.",
					[
						{ q: "Wie sieht die Sekundärspule eines Schmelzofen-Transformators aus?", right: "Wenige, sehr dicke Windungen", wrong: ["Sehr viele, dünne Windungen", "Gar keine Windungen"], why: "Wenige Windungen: große Stromstärke; dicke Drähte halten sie aus." },
						{ q: "Was gilt am idealen Transformator für die Energie?", right: "Was primär hineingeht, kommt sekundär heraus.", wrong: ["Sekundär kommt doppelt so viel heraus.", "Sekundär kommt nichts heraus."], why: "Ein Transformator erzeugt keine Energie." },
						{ q: "Die Spannung wird hochgespannt. Was passiert mit der Stromstärke?", right: "Sie wird kleiner.", wrong: ["Sie wird größer.", "Sie bleibt gleich."], why: "I₁ : I₂ = N₂ : N₁." },
					],
					[
						{ q: "Warum wird für Fernleitungen hochgespannt?", right: "Die Stromstärke wird klein, die Leitungen erwärmen sich weniger.", wrong: ["Weil hohe Spannung mehr Energie erzeugt.", "Weil Strom bei hoher Spannung schneller fließt."], why: "Weniger Strom, weniger Wärmeverlust." },
						{ q: "Warum werden echte Transformatoren warm?", right: "Sie sind nicht ideal: Ein Teil der Energie wird in Spulen und Kern zu Wärme.", wrong: ["Weil sie Energie erzeugen.", "Weil sie Gleichspannung liefern."], why: "Reale Transformatoren haben Verluste." },
						{ q: "Ein Trafo hat N₁ = 500 und N₂ = 1000. Wie verhalten sich die Stromstärken?", right: "I₂ ist halb so groß wie I₁.", wrong: ["I₂ ist doppelt so groß wie I₁.", "I₂ ist gleich I₁."], why: "Hochspannen halbiert hier die Stromstärke." },
					],
				),
			],
			done: "Du berechnest Stromstärken am Transformator und erklärst Schmelzofen und Fernleitung.",
		},
	],
);
