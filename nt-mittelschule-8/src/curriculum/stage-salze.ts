import { fmt } from "../exercises/format";
import { FLAME_SALTS, ION_REAGENTS, ION_SAMPLES, SALT_ACIDS, SALT_METHODS, SALT_USES, indicatorColour, phWord, precipitate, saltReaction, titrationPh } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const neutralLab: LabDefinition = {
	kind: "neutralisation",
	title: "Salzsäure wird neutralisiert",
	intro: "In einem Becherglas sind 10 ml Salzsäure mit Universalindikator. Tropfe Natronlauge derselben Konzentration hinzu und beobachte pH-Wert und Farbe.",
	params: [slider("ml", "zugegebene Natronlauge", 0, 20, 0, "ml")],
	readouts: [
		{ key: "ph", label: "pH-Wert (Modell)", digits: 1, emphasis: true, compute: (v) => titrationPh(v.ml) },
		{ key: "colour", label: "Indikatorfarbe", compute: (v) => indicatorColour(0, Math.round(titrationPh(v.ml) * 10) / 10 === 7 ? 7 : titrationPh(v.ml)).name },
		{ key: "state", label: "Lösung", compute: (v) => phWord(Math.round(titrationPh(v.ml) * 10) / 10) },
		{ key: "salt", label: "Kochsalz entstanden", compute: (v) => (v.ml === 0 ? "noch keines" : v.ml <= 10 ? "aus " + v.ml + " ml Lauge" : "aus 10 ml Lauge; der Rest ist überschüssige Lauge") },
	],
	goals: [
		goal("neutral", "Neutralisiere die Salzsäure genau.", (v) => v.ml === 10),
		goal("still", "Zeige: Nach 9 ml Lauge ist die Lösung immer noch sauer.", (v) => v.ml === 9),
		goal("over", "Gib zu viel Lauge zu, bis die Lösung basisch ist.", (v) => v.ml > 10),
	],
};

const formingLab: LabDefinition = {
	kind: "salt-forming",
	title: "Drei Wege zum Salz",
	intro: "Wähle einen Weg und eine Säure. Die Karte zeigt Wort- und Formelgleichung.",
	params: [select("method", "Weg", SALT_METHODS), select("acid", "Säure", SALT_ACIDS)],
	readouts: [
		{ key: "salt", label: "Salz", emphasis: true, compute: (v) => saltReaction(v.method, v.acid).salt },
		{ key: "side", label: "außerdem entsteht", compute: (v) => saltReaction(v.method, v.acid).side },
		{ key: "words", label: "Wortgleichung", compute: (v) => saltReaction(v.method, v.acid).words },
		{ key: "formula", label: "Formelgleichung", compute: (v) => saltReaction(v.method, v.acid).formula },
	],
	goals: [
		goal("h2", "Wähle einen Weg, bei dem Wasserstoff entsteht.", (v) => v.method === 1),
		goal("sulfat", "Stelle Natriumsulfat durch Neutralisation her.", (v) => v.method === 0 && v.acid === 1),
		goal("oxide", "Stelle Magnesiumchlorid aus einem Metalloxid her.", (v) => v.method === 2 && v.acid === 0),
	],
};

const flameLab: LabDefinition = {
	kind: "flame-test",
	title: "Flammenfärbung",
	intro: "Halte ein Magnesiastäbchen mit einer Salzprobe in die nichtleuchtende Brennerflamme. Die Farbe verrät den Metallanteil des Salzes.",
	params: [select("salt", "Probe", FLAME_SALTS.map((s) => s.name))],
	readouts: [
		{ key: "colour", label: "Flammenfarbe", emphasis: true, compute: (v) => FLAME_SALTS[v.salt].colour },
		{ key: "metal", label: "Metallanteil", compute: (v) => FLAME_SALTS[v.salt].metal || "–" },
		{ key: "use", label: "Anwendung", compute: (v) => FLAME_SALTS[v.salt].use || "–" },
	],
	goals: [
		goal("na", "Weise Natrium im Kochsalz nach.", (v) => FLAME_SALTS[v.salt].metal === "Natrium"),
		goal("ca", "Finde die ziegelrote Flamme von Calcium.", (v) => FLAME_SALTS[v.salt].metal === "Calcium"),
		goal("rocket", "Finde das Salz für leuchtend rote Silvesterraketen.", (v) => FLAME_SALTS[v.salt].metal === "Strontium"),
	],
};

const ionLab: LabDefinition = {
	kind: "ion-test",
	title: "Nachweis von Chlorid und Sulfat",
	intro: "Gib einige Tropfen Nachweisreagenz zu einer Probe. Ein weißer Niederschlag zeigt das gesuchte Ion an.",
	params: [select("sample", "Probe", ION_SAMPLES.map((s) => s.name)), { ...select("reagent", "Reagenz", ION_REAGENTS), value: 1 }],
	readouts: [
		{ key: "obs", label: "Beobachtung", emphasis: true, compute: (v) => (precipitate(v.sample, v.reagent) ? "weißer Niederschlag" : "keine Veränderung, die Probe bleibt klar") },
		{ key: "result", label: "Ergebnis", compute: (v) => (precipitate(v.sample, v.reagent) ? (v.reagent === 0 ? "Chlorid-Ionen nachgewiesen" : "Sulfat-Ionen nachgewiesen") : v.reagent === 0 ? "keine Chlorid-Ionen" : "keine Sulfat-Ionen") },
	],
	goals: [
		goal("cl", "Weise Chlorid-Ionen in Kochsalzlösung nach.", (v) => v.sample === 0 && v.reagent === 0),
		goal("so4", "Weise Sulfat-Ionen nach.", (v) => v.reagent === 1 && precipitate(v.sample, v.reagent)),
		goal("blank", "Mach die Blindprobe mit destilliertem Wasser und Silbernitrat.", (v) => v.sample === 3 && v.reagent === 0),
	],
};

const usesLab: LabDefinition = {
	kind: "salt-uses",
	title: "Salze im Alltag",
	intro: "Wähle eine Verwendung. Die Karte zeigt, welche Eigenschaft genutzt wird und welche Folgen für Umwelt und Gesundheit zu bedenken sind.",
	params: [select("use", "Verwendung", SALT_USES.map((u) => u.name))],
	readouts: [
		{ key: "property", label: "genutzte Eigenschaft", emphasis: true, compute: (v) => SALT_USES[v.use].property || "–" },
		{ key: "note", label: "zu bedenken", compute: (v) => SALT_USES[v.use].note || "–" },
	],
	goals: [
		goal("trees", "Finde die Verwendung, die Straßenbäumen schadet.", (v) => v.use === 2),
		goal("colour", "Finde die Verwendung, bei der Metallsalze die Flamme färben.", (v) => v.use === 3),
		goal("health", "Finde die Verwendung, bei der zu viel auf Dauer den Blutdruck erhöhen kann.", (v) => v.use === 1),
	],
};

export const STAGE_SALZE = makeStage(
	{
		id: "salze",
		stageNumber: 15,
		title: "Salze",
		subtitle: "Neutralisation, Salzbildung, Nachweise und Verwendung",
		icon: "🧂",
		accent: "#047857",
		badgeTitle: "Salzkenner",
		lehrplanLabel: "NT8 · 4.4 Salze",
	},
	[
		{
			id: "neutralisation",
			title: "Neutralisation: Säure und Lauge heben sich auf",
			subtitle: "Beschreibe die Neutralisation und stelle Wortgleichungen auf.",
			section: "4.4",
			why: "Gegen Sodbrennen, im Klärwerk, beim Bodenkalken: Überall werden Säuren und Laugen neutralisiert. Dabei entsteht ganz nebenbei ein Salz.",
			text: [
				"Gibt man zu einer Säure genau so viel Lauge, wie nötig ist, heben sich ihre Wirkungen auf: Die Lösung wird <strong>neutral</strong> (pH 7). Diese Reaktion heißt <strong>Neutralisation</strong>. Dabei entstehen ein <strong>Salz</strong> und <strong>Wasser</strong>.",
				"Die Wortgleichung lautet allgemein: <strong>Säure + Lauge → Salz + Wasser</strong>. Für Kochsalz: Salzsäure + Natronlauge → Natriumchlorid + Wasser. Dampft man die neutrale Lösung ein, bleiben weiße Kochsalzkristalle zurück.",
				"Jedes Salz ist aus einem <strong>Metallanteil</strong> (aus der Lauge) und einem <strong>Säurerest</strong> (aus der Säure) aufgebaut: Natrium aus der Natronlauge, Chlorid aus der Salzsäure. Der Name verrät beides: Natrium-chlorid, Natrium-sulfat.",
			],
			example: "In 10 ml Salzsäure mit Universalindikator (rot) wird tropfenweise Natronlauge gleicher Konzentration gegeben. Bis 9 ml bleibt die Lösung sauer. Bei genau 10 ml wird der Indikator grün: neutral. Ein Tropfen mehr, und die Lösung wird blau bis violett.",
			rule: "Neutralisation: Säure + Lauge → Salz + Wasser. Ein Salz besteht aus Metallanteil (aus der Lauge) und Säurerest (aus der Säure).",
			formulas: [
				{ name: "Neutralisation", html: "Säure + Lauge → Salz + Wasser", quantities: "Salzsäure + Natronlauge → Natriumchlorid + Wasser" },
				{ name: "Aufbau eines Salzes", html: "Metallanteil + Säurerest", quantities: "Natrium + Chlorid → Natriumchlorid" },
			],
			quiz: { q: "Was entsteht bei der Neutralisation von Salzsäure mit Natronlauge?", right: "Natriumchlorid und Wasser", wrong: ["Wasserstoff und Sauerstoff", "Natronlauge und Chlor"], why: "Säure + Lauge → Salz + Wasser." },
			lab: neutralLab,
			exercises: [
				{
					id: "volumen",
					make: (rng, level) => {
						const acid = rng.pick([5, 10, 15, 20, 25]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `In einem Becherglas sind ${acid} ml Salzsäure. Wie viele ml Natronlauge derselben Konzentration brauchst du, damit die Lösung genau neutral wird?`,
								given: [`Salzsäure: ${acid} ml`, "gleiche Konzentration"],
								hint: "Bei gleicher Konzentration: gleiches Volumen",
								answer: acid,
								unit: "ml",
								digits: 0,
								steps: ["Gleich viel Säure wie Lauge heben sich auf.", `${acid} ml Säure brauchen ${acid} ml Lauge.`, `<strong>${acid} ml</strong>`],
							});
						}
						const factor = rng.pick([2, 0.5]);
						const base = acid * (1 / factor);
						return numberTask(level, {
							prompt: `${acid} ml Salzsäure sollen neutralisiert werden. Die Natronlauge ist ${factor === 2 ? "doppelt so konzentriert" : "halb so konzentriert"} wie die Säure. Wie viele ml Lauge brauchst du?`,
							given: [`Salzsäure: ${acid} ml`, factor === 2 ? "Lauge doppelt so konzentriert" : "Lauge halb so konzentriert"],
							hint: "",
							answer: base,
							unit: "ml",
							digits: 1,
							steps: [factor === 2 ? "Doppelt so konzentrierte Lauge: halb so viel Volumen." : "Halb so konzentrierte Lauge: doppelt so viel Volumen.", factor === 2 ? `${acid} ml : 2` : `${acid} ml · 2`, `<strong>${fmt(base, 1)} ml</strong>`],
							slips: [{ value: acid, hint: "Das gilt nur bei gleicher Konzentration." }, { value: acid * factor, hint: "Eine stärkere Lauge braucht weniger Volumen, eine schwächere mehr." }],
						});
					},
				},
				choicePool("wortgleichung", "Säure + Lauge → Salz + Wasser", [
					{ q: "Wie lautet die allgemeine Wortgleichung der Neutralisation?", right: "Säure + Lauge → Salz + Wasser", wrong: ["Säure + Wasser → Lauge", "Salz + Wasser → Säure + Lauge + Gas"], why: "Die Wirkungen heben sich auf." },
					{ q: "Welchen pH-Wert hat eine genau neutralisierte Lösung?", right: "7", wrong: ["0", "14"], why: "Sie ist weder sauer noch basisch." },
					{ q: "Was bleibt zurück, wenn man neutralisierte Salzsäure eindampft?", right: "Kochsalz", wrong: ["Natronlauge", "Nichts"], why: "Das Salz ist gelöst und kristallisiert aus." },
				], [
					{ q: "Welches Salz entsteht aus Schwefelsäure und Natronlauge?", right: "Natriumsulfat", wrong: ["Natriumchlorid", "Natriumsulfid"], why: "Metallanteil Natrium, Säurerest Sulfat." },
					{ q: "Aus welchem Ausgangsstoff stammt der Metallanteil eines Salzes bei der Neutralisation?", right: "Aus der Lauge", wrong: ["Aus der Säure", "Aus dem Wasser"], why: "Natronlauge liefert das Natrium." },
					{ q: "Warum helfen Tabletten mit basischen Salzen gegen Sodbrennen?", right: "Sie neutralisieren überschüssige Magensäure.", wrong: ["Sie erhöhen die Säuremenge.", "Sie kühlen den Magen."], why: "Säure und Base heben sich auf." },
				]),
				choicePool("beobachten", "Indikator zeigt den Neutralpunkt.", [
					{ q: "Welche Farbe hat Universalindikator am Neutralpunkt?", right: "grün", wrong: ["rot", "violett"], why: "pH 7 färbt ihn grün." },
					{ q: "Was passiert, wenn man zu viel Lauge zugibt?", right: "Die Lösung wird basisch.", wrong: ["Sie bleibt neutral.", "Sie wird sauer."], why: "Überschüssige Lauge bleibt übrig." },
					{ q: "Welche Farbe zeigt der Indikator in der Salzsäure vor der Zugabe?", right: "rot", wrong: ["grün", "blau"], why: "Salzsäure ist stark sauer." },
				], [
					{ q: "Warum ändert sich der pH-Wert kurz vor dem Neutralpunkt so plötzlich?", right: "Es ist nur noch wenig Säure übrig; schon wenige Tropfen Lauge verändern viel.", wrong: ["Weil der Indikator verbraucht ist.", "Weil die Lauge plötzlich stärker wird."], why: "Nahe am Neutralpunkt fehlt der Puffer an Säure." },
					{ q: "Warum gibt man die Lauge tropfenweise zu?", right: "Damit man den Neutralpunkt nicht überschreitet.", wrong: ["Damit die Lauge nicht verdunstet.", "Damit das Salz größer wird."], why: "Am Ende genügt ein Tropfen." },
					{ q: "Eine neutralisierte Lösung leitet den Strom. Warum?", right: "Sie enthält gelöste Ionen des Salzes.", wrong: ["Weil sie Säure enthält.", "Weil Wasser immer leitet."], why: "Na⁺- und Cl⁻-Ionen bewegen sich frei." },
				]),
			],
			done: "Du beschreibst die Neutralisation und stellst ihre Wortgleichungen auf.",
		},
		{
			id: "salzbildung",
			title: "Salze in Formeln und auf anderen Wegen",
			subtitle: "Stelle Formelgleichungen auf und erläutere Salzbildung aus Metall oder Metalloxid und Säure.",
			section: "4.4",
			tracks: ["M"],
			why: "Salze entstehen nicht nur aus Säure und Lauge. Wer die Wege kennt, versteht auch, warum Säuren Metalle angreifen.",
			text: [
				"Die Neutralisation in Formeln: <strong>HCl + NaOH → NaCl + H₂O</strong>. Mit Schwefelsäure braucht man zwei Formeleinheiten Lauge: H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O. Daraus liest man den Aufbau: Metallanteil Na, Säurerest Cl bzw. SO₄.",
				"<strong>Metall + Säure → Salz + Wasserstoff</strong>: Magnesium löst sich in Salzsäure unter Sprudeln: Mg + 2 HCl → MgCl₂ + H₂. Das Gas gibt mit der Knallgasprobe ein pfeifendes Geräusch.",
				"<strong>Metalloxid + Säure → Salz + Wasser</strong>: Magnesiumoxid löst sich in Salzsäure: MgO + 2 HCl → MgCl₂ + H₂O. Der Säurerest bestimmt die Endung: -chlorid aus Salzsäure, -sulfat aus Schwefelsäure.",
			],
			example: "Ein Stück Magnesiumband in verdünnter Schwefelsäure sprudelt und löst sich auf. Es entstehen Wasserstoff und gelöstes Magnesiumsulfat: Mg + H₂SO₄ → MgSO₄ + H₂.",
			rule: "Säure + Lauge → Salz + Wasser; Metall + Säure → Salz + Wasserstoff; Metalloxid + Säure → Salz + Wasser.",
			formulas: [
				{ name: "Neutralisation", html: "HCl + NaOH → NaCl + H<sub>2</sub>O", quantities: "H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O" },
				{ name: "Metall und Metalloxid", html: "Mg + 2 HCl → MgCl<sub>2</sub> + H<sub>2</sub> · MgO + 2 HCl → MgCl<sub>2</sub> + H<sub>2</sub>O", quantities: "Wasserstoff bzw. Wasser entsteht" },
			],
			quiz: { q: "Was entsteht außer dem Salz, wenn ein Metall mit einer Säure reagiert?", right: "Wasserstoff", wrong: ["Wasser", "Sauerstoff"], why: "Metall + Säure → Salz + Wasserstoff." },
			lab: formingLab,
			exercises: [
				choicePool("weg", "Lauge oder Oxid: Wasser. Metall: Wasserstoff.", [
					{ q: "Was entsteht aus Magnesiumoxid und Salzsäure?", right: "Magnesiumchlorid und Wasser", wrong: ["Magnesiumchlorid und Wasserstoff", "Magnesium und Chlor"], why: "Metalloxid + Säure → Salz + Wasser." },
					{ q: "Welcher Säurerest steckt in Sulfaten?", right: "SO₄ aus der Schwefelsäure", wrong: ["Cl aus der Salzsäure", "OH aus der Lauge"], why: "Sulfat stammt von Schwefelsäure." },
					{ q: "Wie weist man den Wasserstoff nach?", right: "Mit der Knallgasprobe", wrong: ["Mit Kalkwasser", "Mit Blaukrautsaft"], why: "Wasserstoff verbrennt mit pfeifendem Geräusch." },
				], [
					{ q: "Warum darf man Säuren nicht in Metallbehältern aufbewahren?", right: "Viele Metalle lösen sich in Säuren unter Wasserstoffbildung.", wrong: ["Weil Metall die Säure neutralisiert und sie dadurch stärker wird.", "Weil Metall Säure verdunsten lässt."], why: "Metall + Säure → Salz + Wasserstoff." },
					{ q: "Welche Formelgleichung ist richtig ausgeglichen?", right: "Mg + 2 HCl → MgCl₂ + H₂", wrong: ["Mg + HCl → MgCl + H", "Mg + 2 HCl → MgCl₂ + H₂O"], why: "Je 2 H und 2 Cl auf beiden Seiten; es entsteht Wasserstoff." },
					{ q: "Warum braucht H₂SO₄ zwei NaOH zur Neutralisation?", right: "Sie gibt zwei Protonen ab, die zwei OH⁻ neutralisieren.", wrong: ["Weil Natrium zweiwertig ist.", "Weil zwei Salze entstehen."], why: "Daraus entsteht Na₂SO₄." },
				]),
				{
					id: "atome",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([1, 2, 3]);
							return numberTask(level, {
								prompt: `Für die Neutralisation HCl + NaOH → NaCl + H₂O: Wie viele Formeleinheiten NaCl entstehen aus ${n} HCl und ${n} NaOH?`,
								given: [`${n} HCl`, `${n} NaOH`],
								hint: "1 HCl + 1 NaOH → 1 NaCl + 1 H₂O",
								answer: n,
								unit: "",
								digits: 0,
								label: "NaCl",
								steps: ["Das Verhältnis ist 1 : 1 : 1 : 1.", `${n} · 1`, `<strong>${n}</strong>`],
							});
						}
						const n = rng.pick([1, 2, 3, 4]);
						return numberTask(level, {
							prompt: `Für H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O: Wie viele NaOH brauchst du für ${n} H₂SO₄?`,
							given: [`${n} H₂SO₄`],
							hint: "",
							answer: 2 * n,
							unit: "",
							digits: 0,
							label: "NaOH",
							steps: ["Auf ein H₂SO₄ kommen zwei NaOH.", `${n} · 2`, `<strong>${2 * n}</strong>`],
							slips: [{ value: n, hint: "Schwefelsäure gibt zwei Protonen ab; sie braucht doppelt so viel Lauge." }],
						});
					},
				},
				choicePool("benennen", "Metallanteil + Säurerest", [
					{ q: "Wie heißt MgCl₂?", right: "Magnesiumchlorid", wrong: ["Magnesiumchlorat", "Manganchlorid"], why: "Magnesium und Chlorid." },
					{ q: "Wie heißt Na₂SO₄?", right: "Natriumsulfat", wrong: ["Natriumsulfid", "Natriumchlorid"], why: "Natrium und Sulfat." },
					{ q: "Welche Säure braucht man für ein Chlorid?", right: "Salzsäure", wrong: ["Schwefelsäure", "Kohlensäure"], why: "Salzsäure liefert den Säurerest Chlorid." },
				], [
					{ q: "Aus welchen Stoffen kann man Magnesiumsulfat herstellen, ohne dass Wasserstoff entsteht?", right: "Magnesiumoxid und Schwefelsäure", wrong: ["Magnesium und Schwefelsäure", "Magnesium und Salzsäure"], why: "Metalloxid + Säure → Salz + Wasser." },
					{ q: "Was haben alle drei Wege der Salzbildung gemeinsam?", right: "Eine Säure liefert den Säurerest.", wrong: ["Es entsteht immer Wasserstoff.", "Es braucht immer eine Lauge."], why: "Der Metallanteil kommt aus Lauge, Metall oder Metalloxid." },
					{ q: "Was zeigt die Formel MgCl₂ über die Ionen?", right: "Auf ein Mg²⁺ kommen zwei Cl⁻.", wrong: ["Auf ein Mg kommt ein Cl₂-Molekül.", "Magnesium ist einfach positiv."], why: "Die Ladungen gleichen sich aus." },
				]),
			],
			done: "Du stellst Formelgleichungen für Salzbildungen auf und kennst drei Wege zum Salz.",
		},
		{
			id: "flammenfaerbung",
			title: "Salze nachweisen: Flammenfärbung",
			subtitle: "Bestimme den Metallanteil eines Salzes mit der Flammenfärbung.",
			section: "4.4",
			why: "Feuerwerk leuchtet rot, grün oder gelb, weil Metallsalze die Flamme färben. Im Labor nutzt man das, um herauszufinden, welches Metall in einem Salz steckt.",
			text: [
				"Hält man ein Salz in die heiße, nichtleuchtende Brennerflamme, färben viele Metallanteile die Flamme typisch: <strong>Natrium gelb</strong>, <strong>Kalium violett</strong>, <strong>Lithium karminrot</strong>, <strong>Calcium ziegelrot</strong>, <strong>Strontium rot</strong>, <strong>Kupfer blaugrün</strong>.",
				"Die <strong>Flammenfärbung</strong> ist eine <strong>qualitative Analyse</strong>: Sie zeigt, welches Metall enthalten ist, aber nicht, wie viel davon. Man arbeitet mit einem sauberen Magnesiastäbchen und der Schutzbrille.",
				"Natrium ist so empfindlich nachweisbar, dass schon Spuren die Flamme gelb färben und schwächere Farben wie Kaliumviolett überdecken. Darum betrachtet man Kaliumflammen durch ein blaues Cobaltglas.",
			],
			example: "Eine unbekannte weiße Salzprobe färbt die Flamme ziegelrot. Der Metallanteil ist Calcium. Kochsalz dagegen färbt die Flamme leuchtend gelb: Es enthält Natrium.",
			rule: "Flammenfärbung zeigt den Metallanteil eines Salzes: Natrium gelb, Kalium violett, Lithium karminrot, Calcium ziegelrot, Strontium rot, Kupfer blaugrün.",
			formulas: [
				{ name: "Flammenfarben", html: "Na gelb · K violett · Li karminrot · Ca ziegelrot · Sr rot · Cu blaugrün", quantities: "qualitative Analyse des Metallanteils" },
				{ name: "Durchführung", html: "sauberes Magnesiastäbchen, nichtleuchtende Flamme, Schutzbrille", quantities: "Kalium durch Cobaltglas betrachten" },
			],
			quiz: { q: "Eine Salzprobe färbt die Flamme gelb. Welcher Metallanteil ist enthalten?", right: "Natrium", wrong: ["Kalium", "Kupfer"], why: "Natrium färbt die Flamme intensiv gelb." },
			lab: flameLab,
			exercises: [
				choicePool("farbe", "Na gelb, K violett, Li karminrot, Ca ziegelrot", [
					{ q: "Welche Flammenfarbe zeigt Kalium?", right: "violett", wrong: ["gelb", "grün"], why: "Durch Cobaltglas gut sichtbar." },
					{ q: "Welche Flammenfarbe zeigt Calcium?", right: "ziegelrot", wrong: ["violett", "blaugrün"], why: "Ein typisches Orangerot." },
					{ q: "Welches Metall färbt die Flamme blaugrün?", right: "Kupfer", wrong: ["Natrium", "Lithium"], why: "Kupfersalze leuchten grünlich." },
				], [
					{ q: "Warum betrachtet man Kaliumflammen durch blaues Cobaltglas?", right: "Es filtert das störende Gelb von Natrium-Spuren heraus.", wrong: ["Weil Kalium sonst unsichtbar ist.", "Weil die Flamme sonst zu heiß ist."], why: "So bleibt das Kaliumviolett sichtbar." },
					{ q: "Was sagt die Flammenfärbung nicht aus?", right: "Wie viel des Metalls enthalten ist", wrong: ["Welches Metall enthalten ist", "Ob ein Metallanteil vorhanden ist"], why: "Sie ist eine qualitative Analyse." },
					{ q: "Eine Probe färbt die Flamme karminrot. Welche Metalle kommen infrage?", right: "Lithium oder Strontium; man prüft weiter", wrong: ["Nur Natrium", "Kupfer"], why: "Beide färben rot; weitere Nachweise klären es." },
				]),
				choicePool("feuerwerk", "Metallsalze färben Feuerwerk", [
					{ q: "Welches Salz sorgt für gelbes Feuerwerk?", right: "Ein Natriumsalz", wrong: ["Ein Kupfersalz", "Ein Strontiumsalz"], why: "Natrium leuchtet gelb." },
					{ q: "Welches Metall sorgt für leuchtend rote Raketen?", right: "Strontium", wrong: ["Kalium", "Kupfer"], why: "Strontiumsalze leuchten rot." },
					{ q: "Warum leuchten Straßenlampen mit Natriumdampf gelb?", right: "Natrium sendet gelbes Licht aus.", wrong: ["Weil das Glas gelb ist.", "Weil sie Kupfer enthalten."], why: "Dieselbe Farbe wie in der Flamme." },
				], [
					{ q: "Was ist ein Nachteil von Feuerwerk für die Umwelt?", right: "Feinstaub und Metallsalze belasten Luft und Böden.", wrong: ["Feuerwerk ist völlig rückstandsfrei.", "Feuerwerk bindet Kohlenstoffdioxid."], why: "Die Salze bleiben in der Umwelt." },
					{ q: "Warum braucht man für die Flammenfärbung eine nichtleuchtende Flamme?", right: "Ihre eigene Farbe ist kaum sichtbar und stört nicht.", wrong: ["Weil sie kälter ist.", "Weil leuchtende Flammen Salz zerstören."], why: "Die gelbe leuchtende Flamme würde die Farbe überdecken." },
					{ q: "Wie hältst du das Magnesiastäbchen sauber?", right: "Vor jeder Probe ausglühen, bis die Flamme farblos ist", wrong: ["Nie reinigen", "In Salzwasser legen"], why: "Reste würden das Ergebnis verfälschen." },
				]),
				choicePool("analyse", "Qualitativ: welcher Stoff, nicht wie viel", [
					{ q: "Was ist eine qualitative Analyse?", right: "Sie stellt fest, welche Stoffe enthalten sind.", wrong: ["Sie misst, wie viel enthalten ist.", "Sie bewertet die Qualität eines Produkts."], why: "Quantitativ wäre die Menge." },
					{ q: "Welcher Teil eines Salzes wird mit der Flammenfärbung nachgewiesen?", right: "Der Metallanteil", wrong: ["Der Säurerest", "Das Wasser"], why: "Die Metall-Ionen färben die Flamme." },
					{ q: "Welche Schutzausrüstung trägst du bei der Flammenfärbung?", right: "Eine Schutzbrille", wrong: ["Keine", "Nur Handschuhe aus Wolle"], why: "Salzkörner können spritzen." },
				], [
					{ q: "Kochsalz und Natriumsulfat färben die Flamme beide gelb. Was folgt?", right: "Die Flammenfärbung unterscheidet nur das Metall; den Säurerest muss man anders nachweisen.", wrong: ["Beide Salze sind gleich.", "Die Flamme war schmutzig."], why: "Beide enthalten Natrium." },
					{ q: "Eine Probe zeigt zuerst kurz Gelb, dann durch Cobaltglas Violett. Was enthält sie?", right: "Natrium (Spuren) und Kalium", wrong: ["Nur Natrium", "Nur Kupfer"], why: "Das Cobaltglas zeigt das verdeckte Violett." },
					{ q: "Warum ist die Flammenfärbung im Unterricht beliebt?", right: "Sie ist schnell, braucht wenig Material und zeigt deutliche Farben.", wrong: ["Weil sie die Menge genau misst.", "Weil sie ungefährlich ohne Brenner geht."], why: "Ein einfacher, anschaulicher Nachweis." },
				]),
			],
			done: "Du bestimmst den Metallanteil von Salzen mit der Flammenfärbung.",
		},
		{
			id: "ionennachweis",
			title: "Säurereste nachweisen: Chlorid und Sulfat",
			subtitle: "Weise Chlorid- und Sulfat-Ionen mit Fällungsreaktionen nach.",
			section: "4.4",
			tracks: ["M"],
			why: "Die Flamme verrät das Metall, aber nicht den Säurerest. Dafür gibt es Nachweisreagenzien, die einen weißen Niederschlag bilden.",
			text: [
				"Den <strong>Säurerest</strong> eines Salzes weist man mit <strong>Fällungsreaktionen</strong> nach: Ein Nachweisreagenz bildet mit dem gesuchten Ion einen schwer löslichen, festen Stoff, der als Niederschlag ausfällt.",
				"<strong>Chlorid-Nachweis</strong>: Silbernitratlösung bildet mit Chlorid-Ionen einen <strong>weißen Niederschlag</strong> von Silberchlorid. <strong>Sulfat-Nachweis</strong>: Bariumchloridlösung bildet mit Sulfat-Ionen einen <strong>weißen Niederschlag</strong> von Bariumsulfat.",
				"Zu jedem Nachweis gehört eine <strong>Blindprobe</strong> mit destilliertem Wasser: Sie zeigt, dass das Reagenz allein keinen Niederschlag bildet. Silbernitrat und Bariumchlorid sind giftig bzw. ätzend: Schutzbrille und Handschuhe tragen und Reste sammeln.",
			],
			example: "Eine Probe Mineralwasser wird in zwei Reagenzgläser verteilt. Mit Silbernitrat entsteht eine leichte weiße Trübung: Chlorid ist enthalten. Mit Bariumchlorid ebenfalls: Auch Sulfat ist enthalten. Die Blindprobe mit destilliertem Wasser bleibt klar.",
			rule: "Chlorid: Silbernitrat → weißer Niederschlag. Sulfat: Bariumchlorid → weißer Niederschlag. Blindprobe mit destilliertem Wasser zur Kontrolle.",
			formulas: [
				{ name: "Chlorid-Nachweis", html: "Ag<sup>+</sup> + Cl<sup>−</sup> → AgCl (weiß)", quantities: "Reagenz: Silbernitratlösung" },
				{ name: "Sulfat-Nachweis", html: "Ba<sup>2+</sup> + SO<sub>4</sub><sup>2−</sup> → BaSO<sub>4</sub> (weiß)", quantities: "Reagenz: Bariumchloridlösung" },
			],
			quiz: { q: "Womit weist man Chlorid-Ionen nach?", right: "Mit Silbernitratlösung", wrong: ["Mit Bariumchloridlösung", "Mit der Flammenfärbung"], why: "Es entsteht weißes Silberchlorid." },
			lab: ionLab,
			exercises: [
				choicePool("reagenz", "Silbernitrat für Chlorid, Bariumchlorid für Sulfat", [
					{ q: "Womit weist man Sulfat-Ionen nach?", right: "Mit Bariumchloridlösung", wrong: ["Mit Silbernitratlösung", "Mit Universalindikator"], why: "Es entsteht weißes Bariumsulfat." },
					{ q: "Was beobachtest du bei einem positiven Chlorid-Nachweis?", right: "Einen weißen Niederschlag", wrong: ["Eine rote Flamme", "Eine Gasentwicklung"], why: "Silberchlorid fällt aus." },
					{ q: "Wozu dient die Blindprobe?", right: "Zur Kontrolle, dass das Reagenz allein keinen Niederschlag bildet", wrong: ["Um Reagenz zu sparen", "Um die Probe zu verdünnen"], why: "So ist ein Ergebnis eindeutig." },
				], [
					{ q: "Natriumsulfatlösung wird mit Silbernitrat getestet und bleibt klar. Was folgt?", right: "Die Probe enthält keine Chlorid-Ionen.", wrong: ["Sie enthält keine Sulfat-Ionen.", "Der Nachweis ist kaputt."], why: "Silbernitrat weist nur Chlorid nach." },
					{ q: "Wie bestimmst du ein unbekanntes weißes Salz vollständig?", right: "Flammenfärbung für das Metall, Fällungsreaktionen für den Säurerest", wrong: ["Nur riechen und schmecken", "Nur wiegen"], why: "Beide Teile werden getrennt nachgewiesen." },
					{ q: "Warum trägst du beim Arbeiten mit Silbernitrat Handschuhe?", right: "Es ist ätzend und färbt die Haut schwarz.", wrong: ["Weil es heiß ist.", "Weil es explodiert."], why: "Silbernitrat ist ein Gefahrstoff." },
				]),
				choicePool("deuten", "Ergebnisse deuten", [
					{ q: "Kochsalzlösung + Silbernitrat ergibt einen weißen Niederschlag. Welches Ion ist nachgewiesen?", right: "Chlorid", wrong: ["Natrium", "Sulfat"], why: "Silberchlorid fällt aus." },
					{ q: "Welcher Stoff fällt beim Sulfat-Nachweis aus?", right: "Bariumsulfat", wrong: ["Silberchlorid", "Natriumchlorid"], why: "Barium bindet Sulfat." },
					{ q: "Destilliertes Wasser + Silbernitrat bleibt klar. Was bedeutet das?", right: "Die Blindprobe ist negativ, das Reagenz ist in Ordnung.", wrong: ["Wasser enthält Chlorid.", "Silbernitrat ist verbraucht."], why: "Ohne Chlorid kein Niederschlag." },
				], [
					{ q: "Magnesiumchloridlösung: Welcher Nachweis ist positiv?", right: "Der Chlorid-Nachweis mit Silbernitrat", wrong: ["Der Sulfat-Nachweis mit Bariumchlorid", "Keiner"], why: "Sie enthält Chlorid-Ionen." },
					{ q: "Warum ist ein Niederschlag ein Zeichen für eine chemische Reaktion?", right: "Ein neuer, schwer löslicher Stoff entsteht.", wrong: ["Weil die Lösung schwerer wird.", "Weil Wasser gefriert."], why: "Stoffumwandlung ist das Kennzeichen." },
					{ q: "Was zeigt eine Trübung, die in der Blindprobe auch auftritt?", right: "Das Ergebnis ist nicht aussagekräftig; Geräte oder Wasser waren verunreinigt.", wrong: ["Ein besonders sicheres Ergebnis", "Dass die Probe Sulfat enthält"], why: "Die Blindprobe muss klar bleiben." },
				]),
				choicePool("sicher", "Schwermetallsalze sammeln, nie in den Ausguss", [
					{ q: "Wohin kommen Reste von Silbernitratlösung?", right: "In den Sammelbehälter für Schwermetalle", wrong: ["In den Ausguss", "In den Hausmüll"], why: "Silber ist ein Schwermetall." },
					{ q: "Warum sind Bariumsalze im Labor ein Gefahrstoff?", right: "Lösliche Bariumsalze sind giftig.", wrong: ["Weil sie explodieren.", "Weil sie radioaktiv sind."], why: "Daher nur mit Handschuhen arbeiten." },
					{ q: "Welche Menge Reagenz verwendest du?", right: "Wenige Tropfen", wrong: ["Ein ganzes Glas", "So viel wie möglich"], why: "Kleine Mengen genügen und schonen die Umwelt." },
				], [
					{ q: "Warum darf man Röntgenkontrastmittel mit Bariumsulfat trinken, obwohl Bariumsalze giftig sind?", right: "Bariumsulfat ist praktisch unlöslich und gelangt nicht ins Blut.", wrong: ["Weil Barium dort ungiftig wird.", "Weil es neutralisiert wird."], why: "Giftig sind lösliche Bariumsalze." },
					{ q: "Was ist bei Nachweisen mit Fällungsreaktionen der Vorteil kleiner Mengen?", right: "Weniger Gefahrstoff und weniger Abfall bei gleich deutlichem Ergebnis", wrong: ["Der Niederschlag wird größer.", "Man braucht keine Brille."], why: "Wenige Tropfen genügen." },
					{ q: "Ein Mitschüler kippt Silbernitratreste in den Ausguss. Wie argumentierst du sachlich?", right: "Schwermetalle schädigen Gewässer und gehören in den Sammelbehälter.", wrong: ["Das ist doch egal.", "Silber ist wertvoll, deshalb behalten."], why: "Eine sachliche Begründung nennt die Folgen." },
				]),
			],
			done: "Du weist Chlorid- und Sulfat-Ionen mit Fällungsreaktionen nach.",
		},
		{
			id: "salze-alltag",
			title: "Eigenschaften und Verwendung von Salzen",
			subtitle: "Stelle Eigenschaften und Verwendungen von Salzen dar und bewerte sie für Umwelt und Gesundheit.",
			section: "4.4",
			why: "Vom Frühstücksei über den Winterdienst bis zum Silvesterfeuerwerk: Salze sind überall. Ihre Eigenschaften erklären den Nutzen und die Risiken.",
			text: [
				"<strong>Kochsalz</strong> (Natriumchlorid) ist kristallin (würfelförmige Kristalle), hart und <strong>spröde</strong>: Es zerspringt beim Draufschlagen, statt sich zu verbiegen. Es ist gut <strong>wasserlöslich</strong> und schmilzt erst bei 801 °C. Seine Lösung leitet den elektrischen Strom, weil sie bewegliche Ionen enthält.",
				"<strong>Verwendungen</strong>: Speisesalz würzt und konserviert. <strong>Streusalz</strong> senkt den Gefrierpunkt von Wasser, sodass Eis auf Straßen taut. Metallsalze färben <strong>Silvesterraketen</strong>, Düngesalze versorgen Pflanzen mit Mineralstoffen.",
				"<strong>Umwelt und Gesundheit</strong>: Streusalz schädigt Straßenbäume und lässt Fahrzeuge und Brücken rosten; umweltfreundlicher ist Splitt. Feuerwerk hinterlässt Feinstaub und Metallsalze, überschüssiger Dünger gelangt in Gewässer. Der Körper braucht Salz, doch zu viel davon kann auf Dauer den Blutdruck erhöhen; die Deutsche Gesellschaft für Ernährung nennt für Erwachsene einen <a href=\"https://www.dge.de/gesunde-ernaehrung/faq/speisesalz/\" target=\"_blank\" rel=\"noopener\">Orientierungswert von bis zu 6 g Speisesalz am Tag</a>, etwa einen Teelöffel.",
			],
			example: "Auf einer vereisten Straße wird Streusalz gestreut. Salzwasser gefriert erst unterhalb von 0 °C, das Eis taut. Das Salzwasser fließt aber an den Straßenrand und schädigt dort die Wurzeln der Bäume. Viele Gemeinden streuen deshalb auf Gehwegen Splitt statt Salz.",
			rule: "Kochsalz ist kristallin, spröde und wasserlöslich. Salze werden vielseitig genutzt, belasten in großen Mengen aber Umwelt und Gesundheit.",
			formulas: [
				{ name: "Eigenschaften von Kochsalz", html: "kristallin · spröde · wasserlöslich · Schmelztemperatur 801 °C", quantities: "Lösung leitet Strom" },
				{ name: "Verwendung", html: "Speisesalz · Streusalz · Feuerwerk · Dünger", quantities: "Umwelt- und Gesundheitsfolgen abwägen" },
			],
			quiz: { q: "Warum taut Streusalz Eis auf?", right: "Salzwasser gefriert erst bei tieferer Temperatur als reines Wasser.", wrong: ["Salz ist heiß.", "Salz reagiert mit Eis zu Feuer."], why: "Salz senkt den Gefrierpunkt." },
			lab: usesLab,
			exercises: [
				choicePool("eigenschaft", "Kristallin, spröde, löslich", [
					{ q: "Was passiert mit einem Salzkristall, wenn man mit dem Hammer draufschlägt?", right: "Er zerspringt in Stücke.", wrong: ["Er verbiegt sich wie Metall.", "Er wird flüssig."], why: "Salze sind spröde." },
					{ q: "Warum leitet Salzwasser den elektrischen Strom?", right: "Es enthält bewegliche Ionen.", wrong: ["Weil Salz ein Metall ist.", "Weil Wasser Elektronen speichert."], why: "Die Ionen transportieren Ladung." },
					{ q: "Welche Form haben Kochsalzkristalle?", right: "Würfelförmig", wrong: ["Kugelförmig", "Fadenförmig"], why: "Das Ionengitter ist würfelförmig aufgebaut." },
				], [
					{ q: "Warum ist Kochsalz spröde?", right: "Verschiebt man das Ionengitter, stehen gleich geladene Ionen nebeneinander und stoßen sich ab.", wrong: ["Weil es Wasser enthält.", "Weil seine Ionen ungeladen sind."], why: "Das Gitter zerbricht entlang der Ebenen." },
					{ q: "Warum hat Kochsalz eine hohe Schmelztemperatur?", right: "Die Ionen im Gitter ziehen sich sehr stark an.", wrong: ["Weil es aus Molekülen besteht.", "Weil es sehr leicht ist."], why: "Viel Energie ist nötig, um das Gitter aufzubrechen." },
					{ q: "Was geschieht mit den Ionen, wenn sich Salz in Wasser löst?", right: "Sie lösen sich aus dem Gitter und verteilen sich im Wasser.", wrong: ["Sie werden zu Atomen.", "Sie verschwinden."], why: "Das Salz ist danach in Ionen gelöst." },
				]),
				{
					id: "salzmenge",
					make: (rng, level) => {
						if (level === 1) {
							// Rounded DGE table value: one slice of Graubrot (45 g) contains about 0,6 g salt.
							const per = rng.pick([0.5, 0.6, 0.7]);
							const n = rng.pick([2, 3, 4]);
							return numberTask(level, {
								prompt: `Eine Scheibe Brot enthält etwa ${fmt(per, 1)} g Salz. Wie viel Salz nimmst du mit ${n} Scheiben auf?`,
								given: [`${fmt(per, 1)} g pro Scheibe`, `${n} Scheiben`],
								hint: "Salz pro Scheibe · Anzahl der Scheiben",
								answer: per * n,
								unit: "g",
								digits: 1,
								steps: ["Multipliziere.", `${fmt(per, 1)} g · ${n}`, `<strong>${fmt(per * n, 1)} g</strong>`],
							});
						}
						const eaten = rng.pick([3.5, 4.2, 4.8, 5.1]);
						return numberTask(level, {
							prompt: `Für Erwachsene gilt ein Orientierungswert von bis zu 6 g Salz am Tag. Bis zum Abend hat jemand schon ${fmt(eaten, 1)} g gegessen. Wie viel Salz bleibt bis zur Grenze?`,
							given: ["Grenze: 6 g", `gegessen: ${fmt(eaten, 1)} g`],
							hint: "",
							answer: 6 - eaten,
							unit: "g",
							digits: 1,
							steps: ["Ziehe die gegessene Menge von der Grenze ab.", `6 g − ${fmt(eaten, 1)} g`, `<strong>${fmt(6 - eaten, 1)} g</strong>`],
							slips: [{ value: 6 + eaten, hint: "Gefragt ist, was noch übrig bleibt: eine Differenz." }],
						});
					},
				},
				choicePool("bewerten", "Nutzen und Folgen abwägen", [
					{ q: "Welche Folge hat Streusalz für Straßenbäume?", right: "Salzwasser schädigt ihre Wurzeln.", wrong: ["Es düngt sie.", "Es schützt sie vor Frost."], why: "Zu viel Salz entzieht den Wurzeln Wasser." },
					{ q: "Was ist eine umweltfreundlichere Alternative zu Streusalz auf Gehwegen?", right: "Splitt", wrong: ["Mehr Salz", "Zucker"], why: "Splitt stumpft das Eis ab, ohne Pflanzen zu schädigen." },
					{ q: "Warum soll man nicht zu viel Salz essen?", right: "Zu viel Salz kann auf Dauer den Blutdruck erhöhen.", wrong: ["Weil Salz giftig wie Arsen ist.", "Weil der Körper gar kein Salz braucht."], why: "Der Körper braucht Salz, aber in Maßen." },
				], [
					{ q: "Eine Gemeinde überlegt, auf Gehwegen Salz oder Splitt zu streuen. Welches sachliche Argument spricht für Splitt?", right: "Er schont Pflanzen und Gewässer und lässt keine Autos rosten.", wrong: ["Er sieht schöner aus.", "Er taut Eis schneller."], why: "Ökologische Folgen sind ein sachliches Kriterium." },
					{ q: "Warum ist Dünger in zu großen Mengen ein Problem?", right: "Überschüssige Salze werden ins Grundwasser und in Gewässer gespült.", wrong: ["Weil Pflanzen davon zu schnell wachsen.", "Weil Dünger nicht löslich ist."], why: "Gewässer werden überdüngt." },
					{ q: "Welche Aussage über Feuerwerk ist sachlich?", right: "Feuerwerk setzt Feinstaub und Metallsalze frei.", wrong: ["Feuerwerk ist das Schönste an Silvester.", "Feuerwerk ist langweilig."], why: "Sie lässt sich messen." },
				]),
			],
			done: "Du stellst Eigenschaften und Verwendungen von Salzen dar und bewertest Umwelt- und Gesundheitsfolgen.",
		},
	],
);
