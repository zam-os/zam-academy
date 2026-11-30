import type { Rng } from "../exercises/rng";
import { ELEMENTS, SALT_NAMES, chargeText, hasNobleGasShell, ionicBalance, octetStep, outerElectrons, particle, shellsOf } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { DifficultyLevel, ExerciseTask, LabDefinition } from "../model/types";
import { choicePool, choiceTask, makeStage, numberTask } from "./helpers";

const ION_ELEMENTS = ELEMENTS.filter((e) => ["Na", "Cl", "Li", "F", "Mg", "O"].includes(e.symbol));

const atomIonLab: LabDefinition = {
	kind: "atom-ion",
	title: "Vom Atom zum Ion",
	intro: "Wähle ein Element und lass sein Atom Elektronen abgeben oder aufnehmen. Der Kern mit den Protonen bleibt gleich.",
	params: [select("el", "Element", ION_ELEMENTS.map((e) => e.name)), { ...select("change", "Elektronen", ["2 abgeben", "1 abgeben", "keine Änderung", "1 aufnehmen", "2 aufnehmen"]), value: 2 }],
	readouts: [
		{ key: "p", label: "Protonen im Kern", digits: 0, compute: (v) => ION_ELEMENTS[v.el].z },
		{ key: "e", label: "Elektronen in der Hülle", digits: 0, compute: (v) => particle(ION_ELEMENTS[v.el].z, v.change - 2).electrons },
		{ key: "kind", label: "Teilchen", emphasis: true, compute: (v) => particle(ION_ELEMENTS[v.el].z, v.change - 2).kind + ", Ladung " + chargeText(particle(ION_ELEMENTS[v.el].z, v.change - 2).charge) },
		{ key: "noble", label: "Edelgaskonfiguration", compute: (v) => (hasNobleGasShell(particle(ION_ELEMENTS[v.el].z, v.change - 2).electrons) ? "ja: äußere Schale voll" : "nein") },
	],
	goals: [
		goal("na", "Mach aus einem Natriumatom ein Natrium-Ion mit Edelgaskonfiguration.", (v) => ION_ELEMENTS[v.el].symbol === "Na" && v.change === 1),
		goal("cl", "Mach aus einem Chloratom ein Chlorid-Ion.", (v) => ION_ELEMENTS[v.el].symbol === "Cl" && v.change === 3),
		goal("mg", "Bilde ein zweifach positiv geladenes Ion mit Edelgaskonfiguration.", (v) => ION_ELEMENTS[v.el].symbol === "Mg" && v.change === 0),
	],
};

const OCTET_ELEMENTS = ELEMENTS;

const octetLab: LabDefinition = {
	kind: "octet",
	title: "Außenelektronen und Edelgasregel",
	intro: "Wähle ein Element. Das Schalenmodell zeigt die Elektronen; die Edelgasregel sagt, wie das Atom eine volle äußere Schale erreicht.",
	params: [select("el", "Element", OCTET_ELEMENTS.map((e) => e.name + " (" + e.symbol + ")"))],
	readouts: [
		{ key: "shells", label: "Elektronen pro Schale", compute: (v) => shellsOf(OCTET_ELEMENTS[v.el].z).join(" · ") },
		{ key: "outer", label: "Außenelektronen", digits: 0, compute: (v) => outerElectrons(OCTET_ELEMENTS[v.el].z) },
		{
			key: "way",
			label: "Weg zur Edelgaskonfiguration",
			emphasis: true,
			compute: (v) => {
				const step = octetStep(OCTET_ELEMENTS[v.el].z);
				return step === 0 ? "schon erreicht: reagiert kaum" : step > 0 ? "gibt " + step + " Elektron" + (step > 1 ? "en" : "") + " ab" : "nimmt " + -step + " Elektron" + (step < -1 ? "en" : "") + " auf";
			},
		},
		{ key: "group", label: "Gruppe", compute: (v) => OCTET_ELEMENTS[v.el].group },
	],
	goals: [
		goal("alkali", "Finde ein Alkalimetall: Es gibt ein Elektron ab.", (v) => OCTET_ELEMENTS[v.el].group === "Alkalimetall"),
		goal("halogen", "Finde ein Halogen: Es nimmt ein Elektron auf.", (v) => OCTET_ELEMENTS[v.el].group === "Halogen"),
		goal("noble", "Finde ein Element, das kaum reagiert, weil seine Außenschale schon voll ist.", (v) => OCTET_ELEMENTS[v.el].group === "Edelgas"),
	],
};

const LEWIS = [
	{ name: "Natriumatom", text: "Na mit 1 Punkt", outer: 1 },
	{ name: "Natrium-Ion", text: "Na⁺ ohne Außenelektronen", outer: 0 },
	{ name: "Chloratom", text: "Cl mit 3 Strichen und 1 Punkt", outer: 7 },
	{ name: "Chlorid-Ion", text: "Cl⁻ mit 4 Strichen in eckigen Klammern", outer: 8 },
	{ name: "Magnesiumatom", text: "Mg mit 2 Punkten", outer: 2 },
	{ name: "Sauerstoffatom", text: "O mit 2 Strichen und 2 Punkten", outer: 6 },
] as const;

const lewisLab: LabDefinition = {
	kind: "lewis",
	title: "Valenzstrichschreibweise",
	intro: "Ein Punkt ist ein einzelnes Außenelektron, ein Strich ein Elektronenpaar. Wähle ein Atom oder Ion.",
	params: [select("p", "Teilchen", LEWIS.map((l) => l.name))],
	readouts: [
		{ key: "outer", label: "Außenelektronen", digits: 0, emphasis: true, compute: (v) => LEWIS[v.p].outer },
		{ key: "text", label: "Schreibweise", compute: (v) => LEWIS[v.p].text },
	],
	goals: [
		goal("cl", "Zeige ein Teilchen mit 7 Außenelektronen.", (v) => LEWIS[v.p].outer === 7),
		goal("cli", "Zeige ein Anion mit 8 Außenelektronen in eckigen Klammern.", (v) => v.p === 3),
		goal("na", "Zeige ein Kation, bei dem keine Außenelektronen mehr eingezeichnet sind.", (v) => v.p === 1),
	],
};

const METALS = ["Li", "Na", "K"] as const;
const HALOGENS = ["F", "Cl"] as const;
const METAL_NAMES = ["Lithium", "Natrium", "Kalium"];
const HALOGEN_NAMES = ["Fluor", "Chlor"];

const bondLab: LabDefinition = {
	kind: "ionic-bond",
	title: "Ein Alkalimetall reagiert mit einem Halogen",
	intro: "Wähle Metall und Halogen und gehe die Reaktion Schritt für Schritt durch: Elektronenübergang, dann Ionengitter.",
	params: [select("m", "Alkalimetall", METAL_NAMES), select("h", "Halogen", HALOGEN_NAMES), slider("step", "Schritt", 0, 2, 0, "")],
	readouts: [
		{ key: "state", label: "Zustand", emphasis: true, compute: (v) => ["Atome getrennt", "Elektronenübergang: Metall gibt 1 Elektron an das Halogen", "Ionengitter aus positiven und negativen Ionen"][v.step] },
		{ key: "product", label: "Produkt", compute: (v) => SALT_NAMES[METALS[v.m] + "-" + HALOGENS[v.h]] },
		{ key: "scheme", label: "Reaktionsschema", compute: (v) => METAL_NAMES[v.m] + " + " + HALOGEN_NAMES[v.h] + " → " + SALT_NAMES[METALS[v.m] + "-" + HALOGENS[v.h]].replace(" (Kochsalz)", "") },
	],
	goals: [
		goal("salt", "Bilde Kochsalz bis zum Ionengitter.", (v) => METALS[v.m] === "Na" && HALOGENS[v.h] === "Cl" && v.step === 2),
		goal("transfer", "Zeige den Elektronenübergang zwischen Lithium und Chlor.", (v) => METALS[v.m] === "Li" && HALOGENS[v.h] === "Cl" && v.step === 1),
		goal("naf", "Bilde Natriumfluorid.", (v) => METALS[v.m] === "Na" && HALOGENS[v.h] === "F" && v.step === 2),
	],
};

const equationLab: LabDefinition = {
	kind: "ionic-equation",
	title: "Formelgleichung ausgleichen",
	intro: "Stelle die Koeffizienten so ein, dass links und rechts gleich viele Atome jeder Sorte stehen. Chlor kommt als Molekül Cl₂ vor.",
	params: [select("m", "Metall", ["Natrium (Na)", "Lithium (Li)", "Kalium (K)"]), slider("a", "Koeffizient vor dem Metall", 1, 4, 1, ""), slider("b", "Koeffizient vor Cl₂", 1, 3, 1, ""), slider("c", "Koeffizient vor dem Salz", 1, 4, 1, "")],
	readouts: [
		{ key: "eq", label: "Gleichung", compute: (v) => `${v.a} ${["Na", "Li", "K"][v.m]} + ${v.b} Cl₂ → ${v.c} ${["Na", "Li", "K"][v.m]}Cl` },
		{ key: "metal", label: "Metallatome links : rechts", compute: (v) => ionicBalance(v.a, v.b, v.c).metalLeft + " : " + ionicBalance(v.a, v.b, v.c).metalRight },
		{ key: "cl", label: "Chloratome links : rechts", compute: (v) => ionicBalance(v.a, v.b, v.c).halLeft + " : " + ionicBalance(v.a, v.b, v.c).halRight },
		{ key: "ok", label: "Ausgeglichen", emphasis: true, compute: (v) => (ionicBalance(v.a, v.b, v.c).balanced ? "ja" : "nein") },
	],
	goals: [
		goal("small", "Gleiche die Gleichung mit den kleinsten möglichen Koeffizienten aus.", (v) => v.a === 2 && v.b === 1 && v.c === 2),
		goal("double", "Finde eine zweite richtige Gleichung mit doppelt so großen Koeffizienten.", (v) => v.a === 4 && v.b === 2 && v.c === 4),
		goal("li", "Gleiche die Gleichung für Lithium aus.", (v) => v.m === 1 && ionicBalance(v.a, v.b, v.c).balanced),
	],
};

/** Choice task: which salt forms from a random alkali metal and halogen. */
function saltTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
	const m = rng.int(0, 2);
	const h = rng.int(0, 1);
	const right = SALT_NAMES[METALS[m] + "-" + HALOGENS[h]].replace(" (Kochsalz)", "");
	const others = Object.values(SALT_NAMES).map((n) => n.replace(" (Kochsalz)", "")).filter((n) => n !== right);
	const wrong = rng.shuffle(others).slice(0, 2) as [string, string];
	if (level === 1) {
		return choiceTask(rng, level, { q: `${METAL_NAMES[m]} reagiert mit ${HALOGEN_NAMES[h]}. Welches Salz entsteht?`, right, wrong, why: `Das Metall-Ion ${METALS[m]}⁺ und das Halogen-Ion ${HALOGENS[h]}⁻ bilden ${right}.` }, "Name des Salzes: Metall + Halogen mit der Endung „-id“");
	}
	return choiceTask(rng, level, {
		q: `Ein Salz besteht aus ${METAL_NAMES[m]}-Ionen und ${HALOGEN_NAMES[h] === "Fluor" ? "Fluorid" : "Chlorid"}-Ionen. Wie heißt es, und welche Ladungen haben die Ionen?`,
		right: `${right}: ${METALS[m]}⁺ und ${HALOGENS[h]}⁻`,
		wrong: [`${right}: ${METALS[m]}⁻ und ${HALOGENS[h]}⁺`, `${wrong[0]}: ${METALS[m]}⁺ und ${HALOGENS[h]}⁻`],
		why: "Das Alkalimetall gibt ein Elektron ab und wird positiv, das Halogen nimmt es auf und wird negativ.",
	}, "");
}

export const STAGE_MATERIE = makeStage(
	{
		id: "materie",
		stageNumber: 12,
		title: "Atome, Ionen und Ionenbindung",
		subtitle: "Edelgasregel, Alkalimetalle, Halogene und Kochsalz",
		icon: "⚛️",
		accent: "#3730a3",
		badgeTitle: "Ionenprofi",
		lehrplanLabel: "NT8 · 4.1 Aufbau der Materie",
	},
	[
		{
			id: "atom-ion",
			title: "Atom und Ion",
			subtitle: "Veranschauliche mit dem Schalenmodell den Unterschied zwischen Atom und Ion.",
			section: "4.1",
			why: "Im Kochsalz, in deinen Nerven und in jeder Batterie sind Ionen am Werk. Der Unterschied zum Atom liegt nur in den Elektronen.",
			text: [
				"Ein <strong>Atom</strong> besteht aus dem Kern mit positiv geladenen Protonen (und Neutronen) und der Hülle mit negativ geladenen Elektronen. Es hat genauso viele Elektronen wie Protonen und ist deshalb <strong>elektrisch neutral</strong>.",
				"Gibt ein Atom Elektronen ab oder nimmt es welche auf, entsteht ein <strong>Ion</strong>: ein geladenes Teilchen. Die Zahl der Protonen im Kern ändert sich dabei nicht. Gibt ein Atom Elektronen ab, überwiegen die Protonen: Es entsteht ein positiv geladenes Ion, ein <strong>Kation</strong> (Na⁺). Nimmt es Elektronen auf, entsteht ein negativ geladenes Ion, ein <strong>Anion</strong> (Cl⁻).",
				"Im Schalenmodell sieht man den Unterschied direkt: Beim Natrium-Ion fehlt die äußere Schale mit ihrem einen Elektron, beim Chlorid-Ion ist die äußere Schale mit 8 Elektronen voll.",
			],
			example: "Ein Natriumatom hat 11 Protonen und 11 Elektronen (2 · 8 · 1). Es gibt sein Außenelektron ab. Das Natrium-Ion hat 11 Protonen und 10 Elektronen (2 · 8), also die Ladung 1+. Ein Chloratom (17 Protonen, 17 Elektronen) nimmt ein Elektron auf: Das Chlorid-Ion hat 18 Elektronen und die Ladung 1−.",
			rule: "Atome sind neutral. Ionen sind geladen: Kationen haben Elektronen abgegeben (positiv), Anionen haben Elektronen aufgenommen (negativ). Die Protonenzahl bleibt gleich.",
			formulas: [
				{ name: "Ladung eines Ions", html: "Ladung = Protonen − Elektronen", quantities: "positiv: Kation · negativ: Anion" },
				{ name: "Beispiele", html: "Na → Na⁺ + e⁻ · Cl + e⁻ → Cl⁻", quantities: "e⁻ steht für ein Elektron" },
			],
			quiz: { q: "Was unterscheidet ein Natrium-Ion von einem Natriumatom?", right: "Es hat ein Elektron weniger.", wrong: ["Es hat ein Proton weniger.", "Es hat ein Elektron mehr."], why: "Bei der Ionenbildung ändert sich nur die Zahl der Elektronen." },
			lab: atomIonLab,
			exercises: [
				{
					id: "ladung",
					make: (rng, level) => {
						const el = rng.pick(ION_ELEMENTS);
						const change = -octetStep(el.z);
						const p = particle(el.z, change);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Ein ${el.name}atom hat ${el.z} Protonen. Das Ion hat ${p.electrons} Elektronen. Wie groß ist der Betrag seiner Ladung?`,
								given: [`Protonen: ${el.z}`, `Elektronen: ${p.electrons}`],
								hint: "Ladung = Protonen − Elektronen",
								answer: Math.abs(p.charge),
								unit: "",
								digits: 0,
								label: "Betrag der Ladung",
								steps: ["Vergleiche Protonen und Elektronen.", `${el.z} − ${p.electrons} = ${p.charge > 0 ? "" : "−"}${Math.abs(p.charge)}`, `<strong>${Math.abs(p.charge)} (Ion ${chargeText(p.charge)})</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `${el.name} (${el.z} Protonen) bildet ein Ion mit Edelgaskonfiguration. Wie viele Elektronen hat dieses Ion?`,
							given: [`Protonen: ${el.z}`, `Schalen des Atoms: ${shellsOf(el.z).join(" · ")}`],
							hint: "",
							answer: p.electrons,
							unit: "",
							digits: 0,
							label: "Elektronen",
							steps: [`Außenelektronen: ${outerElectrons(el.z)}; das Atom ${change < 0 ? "gibt " + -change + " ab" : "nimmt " + change + " auf"}.`, `${el.z} ${change < 0 ? "−" : "+"} ${Math.abs(change)}`, `<strong>${p.electrons} Elektronen</strong>`],
							slips: [{ value: el.z, hint: "Das ist das neutrale Atom. Das Ion hat Elektronen abgegeben oder aufgenommen." }],
						});
					},
				},
				choicePool("kation", "Abgeben → Kation (+), aufnehmen → Anion (−)", [
					{ q: "Wie nennt man ein positiv geladenes Ion?", right: "Kation", wrong: ["Anion", "Atom"], why: "Es hat Elektronen abgegeben." },
					{ q: "Was ändert sich, wenn aus einem Atom ein Ion wird?", right: "Die Zahl der Elektronen", wrong: ["Die Zahl der Protonen", "Die Zahl der Neutronen und Protonen"], why: "Der Kern bleibt unverändert." },
					{ q: "Warum ist ein Atom elektrisch neutral?", right: "Es hat gleich viele Protonen wie Elektronen.", wrong: ["Es hat keine Elektronen.", "Es hat keine Protonen."], why: "Die Ladungen gleichen sich aus." },
				], [
					{ q: "Ein Teilchen hat 17 Protonen und 18 Elektronen. Was ist es?", right: "Ein Chlorid-Ion (Anion, 1−)", wrong: ["Ein Chloratom", "Ein Kation mit 1+"], why: "Ein Elektron mehr als Protonen: negativ geladen." },
					{ q: "Ein Teilchen hat 12 Protonen und 10 Elektronen. Was ist es?", right: "Ein Magnesium-Ion mit der Ladung 2+", wrong: ["Ein Magnesiumatom", "Ein Anion mit 2−"], why: "Zwei Elektronen weniger als Protonen." },
					{ q: "Warum wird aus einem Natriumatom nie ein Natrium-Ion mit Ladung 1−?", right: "Natrium erreicht die Edelgaskonfiguration leichter durch Abgabe eines Elektrons.", wrong: ["Weil Natrium keine Elektronen hat.", "Weil Ionen immer positiv sind."], why: "Ein Außenelektron abzugeben ist leichter, als sieben aufzunehmen." },
				]),
				choicePool("modell", "Schalenmodell: Kern innen, Elektronen auf Schalen.", [
					{ q: "Wie viele Elektronen passen in die erste Schale?", right: "2", wrong: ["8", "18"], why: "Die erste Schale fasst höchstens 2 Elektronen." },
					{ q: "Wie viele Elektronen hat das Natrium-Ion auf der äußersten Schale?", right: "8", wrong: ["1", "11"], why: "Nach Abgabe des Außenelektrons ist die zweite Schale die äußerste." },
					{ q: "Wo befinden sich die Protonen?", right: "Im Atomkern", wrong: ["In der Hülle", "Auf der äußersten Schale"], why: "Elektronen bilden die Hülle." },
				], [
					{ q: "Was zeigt das Schalenmodell beim Übergang von Na zu Na⁺?", right: "Die äußere Schale mit einem Elektron verschwindet.", wrong: ["Der Kern wird kleiner.", "Eine neue Schale kommt dazu."], why: "Das Außenelektron wurde abgegeben." },
					{ q: "Warum ist das Schalenmodell ein Modell?", right: "Es zeigt die Elektronen vereinfacht auf Kreisbahnen; echte Elektronen bewegen sich nicht so.", wrong: ["Weil es Atome genau abbildet.", "Weil Atome wirklich Schalen aus Metall haben."], why: "Es veranschaulicht ausgewählte Eigenschaften." },
					{ q: "Ein Ion von Fluor hat dieselbe Elektronenzahl wie welches Edelgas?", right: "Neon", wrong: ["Argon", "Helium"], why: "F⁻ hat 10 Elektronen, wie Neon." },
				]),
			],
			done: "Du erklärst den Unterschied zwischen Atom und Ion im Schalenmodell.",
		},
		{
			id: "edelgasregel",
			title: "Die Edelgasregel",
			subtitle: "Erkläre mit der Edelgasregel, warum Alkalimetalle und Halogene so reaktionsfreudig sind.",
			section: "4.1",
			why: "Natrium muss unter Öl aufbewahrt werden, Chlor ist ein giftiges Gas, Neon reagiert praktisch gar nicht. Die Außenelektronen erklären den Unterschied.",
			text: [
				"Die <strong>Edelgase</strong> (Helium, Neon, Argon) reagieren kaum. Ihre äußere Schale ist voll: Helium hat 2, die anderen haben 8 Außenelektronen. Andere Atome reagieren so, dass sie diese stabile <strong>Edelgaskonfiguration</strong> erreichen. Das ist die <strong>Edelgasregel</strong> oder Oktettregel.",
				"Die <strong>Alkalimetalle</strong> (Lithium, Natrium, Kalium) haben genau <strong>ein</strong> Außenelektron. Sie geben es sehr leicht ab und werden zu Ionen mit der Ladung 1+. Deshalb reagieren sie heftig, zum Beispiel mit Wasser, und werden unter Öl aufbewahrt.",
				"Den <strong>Halogenen</strong> (Fluor, Chlor) fehlt genau <strong>ein</strong> Elektron zur vollen Schale: Sie haben 7 Außenelektronen. Sie nehmen sehr leicht ein Elektron auf und werden zu Ionen mit der Ladung 1−. Treffen Alkalimetall und Halogen aufeinander, reagieren sie sehr heftig miteinander.",
			],
			example: "Kalium hat 19 Elektronen: 2 · 8 · 8 · 1. Gibt es das eine Außenelektron ab, hat es die Elektronenverteilung von Argon (2 · 8 · 8). Chlor hat 17 Elektronen: 2 · 8 · 7. Nimmt es ein Elektron auf, hat es ebenfalls die Verteilung von Argon.",
			rule: "Atome streben die Edelgaskonfiguration an (8 Außenelektronen, bei der ersten Schale 2). Alkalimetalle geben 1 Elektron ab, Halogene nehmen 1 Elektron auf.",
			formulas: [
				{ name: "Edelgasregel (Oktettregel)", html: "volle Außenschale: 8 Elektronen (erste Schale: 2)", quantities: "Edelgase reagieren deshalb kaum" },
				{ name: "Reaktionsfreude", html: "Alkalimetall: 1 Außenelektron → gibt ab · Halogen: 7 Außenelektronen → nimmt auf", quantities: "Li, Na, K · F, Cl" },
			],
			quiz: { q: "Warum reagiert Natrium so heftig?", right: "Es gibt sein einziges Außenelektron sehr leicht ab.", wrong: ["Es hat schon eine volle Außenschale.", "Es nimmt sieben Elektronen auf."], why: "Damit erreicht es die Edelgaskonfiguration." },
			lab: octetLab,
			exercises: [
				{
					id: "aussen",
					make: (rng, level) => {
						const el = rng.pick(ELEMENTS.filter((e) => e.group !== "Edelgas"));
						if (level === 1) {
							return numberTask(level, {
								prompt: `${el.name} hat ${el.z} Elektronen. Die Schalen werden mit 2, 8, 8 Elektronen gefüllt. Wie viele Außenelektronen hat ein ${el.name}atom?`,
								given: [`Elektronen: ${el.z}`],
								hint: "Fülle die Schalen der Reihe nach: 2, dann 8, dann 8",
								answer: outerElectrons(el.z),
								unit: "",
								digits: 0,
								label: "Außenelektronen",
								steps: [`Verteilung: ${shellsOf(el.z).join(" · ")}`, "Die letzte Zahl ist die äußere Schale.", `<strong>${outerElectrons(el.z)} Außenelektronen</strong>`],
							});
						}
						const step = octetStep(el.z);
						return numberTask(level, {
							prompt: `${el.name} hat ${el.z} Elektronen. Wie viele Elektronen muss ein ${el.name}atom abgeben oder aufnehmen, um die Edelgaskonfiguration zu erreichen?`,
							given: [`Elektronen: ${el.z}`],
							hint: "",
							answer: Math.abs(step),
							unit: "",
							digits: 0,
							label: "Anzahl der Elektronen",
							steps: [`Verteilung: ${shellsOf(el.z).join(" · ")}`, step > 0 ? `Abgeben ist kürzer: ${step}` : `Aufnehmen ist kürzer: 8 − ${outerElectrons(el.z)}`, `<strong>${Math.abs(step)} ${step > 0 ? "abgeben" : "aufnehmen"}</strong>`],
						});
					},
				},
				choicePool("gruppen", "Alkalimetalle: 1 Außenelektron. Halogene: 7.", [
					{ q: "Welches Element ist ein Alkalimetall?", right: "Lithium", wrong: ["Chlor", "Neon"], why: "Lithium hat ein Außenelektron." },
					{ q: "Welches Element ist ein Halogen?", right: "Fluor", wrong: ["Kalium", "Argon"], why: "Fluor hat sieben Außenelektronen." },
					{ q: "Warum reagieren Edelgase kaum?", right: "Ihre äußere Schale ist schon voll.", wrong: ["Weil sie keine Elektronen haben.", "Weil sie Metalle sind."], why: "Sie haben die Edelgaskonfiguration schon." },
				], [
					{ q: "Warum bewahrt man Natrium unter Öl auf?", right: "Es würde sonst mit Luft und Feuchtigkeit reagieren.", wrong: ["Weil es sonst schmilzt.", "Weil Öl das Natrium entzündet."], why: "Als Alkalimetall gibt es sein Außenelektron leicht ab." },
					{ q: "Welche Ionen bilden die Halogene?", right: "Einfach negativ geladene Ionen (z. B. Cl⁻)", wrong: ["Einfach positiv geladene Ionen", "Zweifach positiv geladene Ionen"], why: "Sie nehmen ein Elektron auf." },
					{ q: "Warum reagieren Natrium und Chlor besonders heftig miteinander?", right: "Natrium gibt genau das Elektron ab, das Chlor zur vollen Schale fehlt.", wrong: ["Weil beide Edelgase sind.", "Weil beide Elektronen abgeben wollen."], why: "Beide erreichen so die Edelgaskonfiguration." },
				]),
				choicePool("konfiguration", "Gleiche Elektronenzahl wie das nächste Edelgas", [
					{ q: "Welche Elektronenverteilung hat Argon?", right: "2 · 8 · 8", wrong: ["2 · 8 · 7", "2 · 8 · 8 · 1"], why: "Argon hat 18 Elektronen und eine volle Außenschale." },
					{ q: "Welche Elektronenverteilung hat ein Chloratom?", right: "2 · 8 · 7", wrong: ["2 · 8 · 8", "2 · 7"], why: "17 Elektronen, sieben davon außen." },
					{ q: "Welche Edelgaskonfiguration erreicht Na⁺?", right: "die von Neon", wrong: ["die von Argon", "die von Helium"], why: "Na⁺ hat 10 Elektronen (2 · 8)." },
				], [
					{ q: "Welche Edelgaskonfiguration erreicht Li⁺?", right: "die von Helium", wrong: ["die von Neon", "keine"], why: "Li⁺ hat 2 Elektronen: Die erste Schale ist voll." },
					{ q: "Magnesium hat 12 Elektronen. Welches Ion bildet es?", right: "Mg²⁺", wrong: ["Mg⁺", "Mg²⁻"], why: "Es gibt seine zwei Außenelektronen ab." },
					{ q: "Sauerstoff hat 8 Elektronen. Welches Ion bildet es?", right: "O²⁻", wrong: ["O²⁺", "O⁻"], why: "Ihm fehlen zwei Elektronen zur vollen Schale." },
				]),
			],
			done: "Du erklärst mit der Edelgasregel, warum Alkalimetalle und Halogene so reaktionsfreudig sind.",
		},
		{
			id: "valenzstriche",
			title: "Valenzstrichschreibweise",
			subtitle: "Stelle die Außenelektronen von Atomen und Ionen mit Punkten und Strichen dar.",
			section: "4.1",
			tracks: ["M"],
			why: "Chemikerinnen und Chemiker schreiben nicht jedes Elektron als Schale auf. Punkte und Striche zeigen auf einen Blick, was bei einer Reaktion passiert.",
			text: [
				"In der <strong>Valenzstrichschreibweise</strong> (Lewis-Schreibweise) zeichnet man nur die <strong>Außenelektronen</strong> um das Elementsymbol. Ein einzelnes Elektron ist ein <strong>Punkt</strong>, zwei Elektronen bilden ein Elektronenpaar und werden als <strong>Strich</strong> gezeichnet.",
				"Ein Natriumatom hat ein Außenelektron: Na mit einem Punkt. Ein Chloratom hat sieben: drei Striche und ein Punkt um das Cl. Magnesium hat zwei Punkte, Sauerstoff zwei Striche und zwei Punkte.",
				"Bei <strong>Ionen</strong> schreibt man die Ladung rechts oben. Das Natrium-Ion Na⁺ hat keine Außenelektronen mehr. Beim Chlorid-Ion setzt man vier Striche (acht Elektronen) um das Cl, die eckigen Klammern und die Ladung: [Cl]⁻.",
			],
			example: "Natrium reagiert mit Chlor: Der Punkt am Na wandert zum Cl. Aus Na· wird Na⁺, aus dem Chloratom mit drei Strichen und einem Punkt wird das Chlorid-Ion mit vier Strichen in eckigen Klammern.",
			rule: "Punkt = einzelnes Außenelektron, Strich = Elektronenpaar. Ionen bekommen die Ladung rechts oben; Anionen mit voller Schale stehen in eckigen Klammern.",
			formulas: [
				{ name: "Valenzstrichschreibweise", html: "Punkt = 1 Außenelektron · Strich = Elektronenpaar", quantities: "Ladung rechts oben am Symbol" },
				{ name: "Beispiele", html: "Na· → Na⁺ · Cl mit 3 Strichen und 1 Punkt → [Cl]⁻ mit 4 Strichen", quantities: "8 Elektronen: volle Außenschale" },
			],
			quiz: { q: "Wie zeichnest du ein Chloratom in der Valenzstrichschreibweise?", right: "Cl mit drei Strichen und einem Punkt", wrong: ["Cl mit sieben Strichen", "Cl mit einem Punkt"], why: "Sieben Außenelektronen: drei Paare und ein einzelnes." },
			lab: lewisLab,
			exercises: [
				{
					id: "zaehlen",
					make: (rng, level) => {
						if (level === 2) {
							// Transfer: from the drawing to the noble-gas rule (oxygen, chlorine, nitrogen).
							const [strokes, dots] = rng.pick([
								[2, 2],
								[3, 1],
								[1, 3],
							]);
							const n = strokes * 2 + dots;
							return numberTask(level, {
								prompt: `Ein Atom ist mit ${strokes} Strichen und ${dots} Punkten gezeichnet. Wie viele Elektronen muss es aufnehmen, damit seine Außenschale mit 8 Elektronen voll ist?`,
								given: [`Striche: ${strokes}`, `Punkte: ${dots}`, "volle Außenschale: 8 Elektronen"],
								hint: "",
								answer: 8 - n,
								unit: "",
								digits: 0,
								label: "Elektronen",
								steps: [`Außenelektronen: ${strokes} · 2 + ${dots} = ${n}`, `8 − ${n}`, `<strong>${8 - n}</strong>`],
								slips: [
									{ value: n, hint: "Das ist die Zahl der Außenelektronen. Gefragt ist, wie viele bis 8 fehlen." },
									{ value: 8 - strokes - dots, hint: "Ein Strich steht für zwei Elektronen." },
								],
							});
						}
						const strokes = rng.int(0, 4);
						const dots = rng.int(strokes === 0 ? 1 : 0, Math.min(4 - strokes, 2));
						const n = strokes * 2 + dots;
						return numberTask(level, {
							prompt: `Um ein Elementsymbol sind ${strokes} Striche und ${dots} Punkte gezeichnet. Wie viele Außenelektronen sind das?`,
							given: [`Striche: ${strokes}`, `Punkte: ${dots}`],
							hint: "Strich = 2 Elektronen, Punkt = 1 Elektron",
							answer: n,
							unit: "",
							digits: 0,
							label: "Außenelektronen",
							steps: ["Zähle Striche doppelt und Punkte einfach.", `${strokes} · 2 + ${dots}`, `<strong>${n}</strong>`],
							slips: [{ value: strokes + dots, hint: "Ein Strich steht für ein Elektronenpaar, also für zwei Elektronen." }],
						});
					},
				},
				choicePool("zeichnen", "Punkt einzeln, Strich als Paar", [
					{ q: "Wie zeichnest du ein Natriumatom?", right: "Na mit einem Punkt", wrong: ["Na mit einem Strich", "Na ohne Punkte"], why: "Natrium hat ein Außenelektron." },
					{ q: "Was bedeutet ein Strich am Elementsymbol?", right: "Ein Elektronenpaar", wrong: ["Ein einzelnes Elektron", "Ein Proton"], why: "Zwei Elektronen bilden ein Paar." },
					{ q: "Wie zeichnest du Magnesium?", right: "Mg mit zwei Punkten", wrong: ["Mg mit einem Strich und einem Punkt", "Mg mit acht Punkten"], why: "Magnesium hat zwei Außenelektronen." },
				], [
					{ q: "Wie zeichnest du das Chlorid-Ion?", right: "Cl mit vier Strichen in eckigen Klammern und der Ladung −", wrong: ["Cl mit drei Strichen und einem Punkt", "Cl ohne Striche mit der Ladung +"], why: "Acht Außenelektronen, einfach negativ." },
					{ q: "Warum zeichnet man um Na⁺ keine Punkte?", right: "Es hat sein Außenelektron abgegeben; die volle Schale darunter wird nicht gezeichnet.", wrong: ["Weil Na⁺ keine Elektronen hat.", "Weil Ionen nie Elektronen haben."], why: "Bei Metall-Kationen lässt man die volle Schale unter dem abgegebenen Elektron weg." },
					{ q: "Sauerstoff hat sechs Außenelektronen. Wie zeichnest du es?", right: "O mit zwei Strichen und zwei Punkten", wrong: ["O mit sechs Strichen", "O mit drei Punkten"], why: "Zwei Paare und zwei einzelne Elektronen." },
				]),
				choicePool("reaktion", "Der Punkt wandert vom Metall zum Nichtmetall.", [
					{ q: "Was passiert bei Na + Cl in der Valenzstrichschreibweise?", right: "Der Punkt des Natriums wandert zum Chlor.", wrong: ["Das Chlor gibt einen Strich an Natrium ab.", "Nichts, die Schreibweise bleibt gleich."], why: "Natrium gibt sein Außenelektron ab." },
					{ q: "Wie viele Striche hat ein Teilchen mit voller Außenschale (8)?", right: "Vier", wrong: ["Acht", "Zwei"], why: "Acht Elektronen sind vier Paare." },
					{ q: "Wo steht die Ladung eines Ions?", right: "Rechts oben am Symbol", wrong: ["Links unten", "In der Mitte des Symbols"], why: "So schreibt man z. B. Na⁺." },
				], [
					{ q: "Magnesium reagiert mit Sauerstoff. Was passiert mit den Außenelektronen?", right: "Magnesium gibt zwei Elektronen an Sauerstoff ab: Mg²⁺ und O²⁻ entstehen.", wrong: ["Sauerstoff gibt zwei Elektronen an Magnesium ab.", "Beide geben je ein Elektron ab."], why: "Beide erreichen so die Edelgaskonfiguration." },
					{ q: "Warum setzt man das Chlorid-Ion in eckige Klammern?", right: "Damit klar ist, dass die Ladung zum ganzen Teilchen gehört.", wrong: ["Weil es ein Edelgas ist.", "Weil es ein Molekül aus vier Atomen ist."], why: "Die Klammer umfasst das ganze Ion." },
					{ q: "Was zeigt die Valenzstrichschreibweise nicht?", right: "Die inneren Schalen und den Kern", wrong: ["Die Außenelektronen", "Die Ladung eines Ions"], why: "Sie beschränkt sich auf das, was bei Reaktionen wichtig ist." },
				]),
			],
			done: "Du zeichnest Atome und Ionen in der Valenzstrichschreibweise.",
		},
		{
			id: "ionenbindung",
			title: "Ionenbindung: wie Kochsalz entsteht",
			subtitle: "Erstelle Reaktionsschemata für Alkalimetall und Halogen und erläutere die Ionenbindung.",
			section: "4.1",
			why: "Kochsalz ist eine der bekanntesten Verbindungen. Es entsteht aus einem gefährlichen Metall und einem giftigen Gas, und trotzdem kannst du es essen.",
			text: [
				"Reagiert ein Alkalimetall mit einem Halogen, gibt jedes Metallatom ein Elektron an ein Halogenatom ab. So entstehen positiv geladene Metall-Ionen und negativ geladene Halogenid-Ionen, beide mit Edelgaskonfiguration.",
				"Die entgegengesetzt geladenen Ionen ziehen sich stark an und ordnen sich regelmäßig zu einem <strong>Ionengitter</strong> an. Diesen Zusammenhalt nennt man <strong>Ionenbindung</strong>. Verbindungen aus Ionen heißen <strong>Salze</strong>. Ihre Namen enden auf „-id“: Natriumchlorid, Natriumfluorid.",
				"Das <strong>Reaktionsschema</strong> lautet zum Beispiel: Natrium + Chlor → Natriumchlorid. Die Reaktion ist stark exotherm. Im M-Zug schreibt man dazu die Formelgleichung (nächste Lektion).",
			],
			example: "Natrium ist ein weiches Metall, das mit Wasser heftig reagiert. Chlor ist ein giftiges, gelbgrünes Gas. Zusammen entstehen unter Aufleuchten weiße Kristalle: Natriumchlorid. Im Ionengitter ist jedes Na⁺ von sechs Cl⁻ umgeben und umgekehrt.",
			rule: "Bei der Ionenbindung geben Metallatome Elektronen an Nichtmetallatome ab. Die entstehenden Ionen ziehen sich an und bilden ein Ionengitter: ein Salz.",
			formulas: [
				{ name: "Reaktionsschema", html: "Natrium + Chlor → Natriumchlorid", quantities: "Alkalimetall + Halogen → Salz" },
				{ name: "Ionenbindung", html: "Anziehung zwischen Kationen und Anionen im Ionengitter", quantities: "Namen der Salze enden auf -id" },
			],
			quiz: { q: "Was hält ein Natriumchlorid-Kristall zusammen?", right: "Die Anziehung zwischen Na⁺- und Cl⁻-Ionen", wrong: ["Gemeinsame Elektronenpaare wie im Wasser", "Kleber zwischen den Atomen"], why: "Entgegengesetzte Ladungen ziehen sich an." },
			lab: bondLab,
			exercises: [
				{ id: "salzname", make: saltTask },
				choicePool("bindung", "Elektronenübergang, Ionen, Gitter", [
					{ q: "Was passiert bei der Reaktion von Natrium mit Chlor zuerst?", right: "Natrium gibt ein Elektron an Chlor ab.", wrong: ["Chlor gibt ein Elektron an Natrium ab.", "Beide teilen sich ein Elektronenpaar."], why: "So erreichen beide die Edelgaskonfiguration." },
					{ q: "Wie heißt die regelmäßige Anordnung der Ionen in einem Salz?", right: "Ionengitter", wrong: ["Molekül", "Elektronenwolke"], why: "Die Ionen ordnen sich im Wechsel an." },
					{ q: "Wie endet der Name eines Salzes aus Metall und Halogen?", right: "auf -id", wrong: ["auf -at", "auf -ium"], why: "Zum Beispiel Natriumchlorid." },
				], [
					{ q: "Warum ist Kochsalz ungefährlich, obwohl Natrium und Chlor gefährlich sind?", right: "Die Ionen haben andere Eigenschaften als die Atome: Sie haben eine volle Außenschale.", wrong: ["Weil das Natrium im Salz verschwunden ist.", "Weil Salz kein Chlor enthält."], why: "Eine Verbindung hat neue Eigenschaften." },
					{ q: "Warum ist die Ionenbindung sehr fest?", right: "Jedes Ion ist von mehreren entgegengesetzt geladenen Ionen umgeben und angezogen.", wrong: ["Weil die Ionen aneinanderkleben.", "Weil sich gleich geladene Ionen anziehen."], why: "Viele Anziehungskräfte wirken gleichzeitig." },
					{ q: "Welches Reaktionsschema ist richtig?", right: "Kalium + Fluor → Kaliumfluorid", wrong: ["Kalium + Fluor → Kaliumfluor", "Kaliumfluorid → Kalium + Chlor"], why: "Aus Metall und Halogen entsteht das Halogenid." },
				]),
				choicePool("energie", "Ionenbildung und Gitter: exotherm", [
					{ q: "Ist die Reaktion von Natrium mit Chlor exotherm oder endotherm?", right: "exotherm", wrong: ["endotherm", "Es wird keine Energie umgesetzt."], why: "Sie leuchtet hell und gibt viel Wärme ab." },
					{ q: "Welche Eigenschaft hat ein Salzkristall?", right: "Er ist hart und spröde.", wrong: ["Er ist weich und biegsam.", "Er ist gasförmig."], why: "Das Ionengitter ist starr." },
					{ q: "Woraus besteht Natriumfluorid?", right: "Aus Na⁺- und F⁻-Ionen", wrong: ["Aus Na-Atomen und F-Atomen", "Aus Na²⁺ und F²⁻"], why: "Natrium gibt ein Elektron an Fluor ab." },
				], [
					{ q: "Warum leitet geschmolzenes Kochsalz den Strom, festes aber nicht?", right: "In der Schmelze können sich die Ionen bewegen.", wrong: ["Weil in der Schmelze Metall entsteht.", "Weil festes Salz keine Ionen hat."], why: "Bewegliche Ladungsträger leiten Strom." },
					{ q: "Was haben Na⁺ und Cl⁻ im Natriumchlorid gemeinsam?", right: "Beide haben eine volle Außenschale.", wrong: ["Beide sind positiv geladen.", "Beide haben 11 Elektronen."], why: "Beide erreichen die Edelgaskonfiguration." },
					{ q: "Lithium reagiert mit Chlor. Welche Ionen bilden das Gitter?", right: "Li⁺ und Cl⁻", wrong: ["Li⁻ und Cl⁺", "Li²⁺ und Cl²⁻"], why: "Lithium gibt ein Elektron ab, Chlor nimmt es auf." },
				]),
			],
			done: "Du erklärst die Ionenbindung und stellst Reaktionsschemata für Salze auf.",
		},
		{
			id: "salz-formelgleichung",
			title: "Formelgleichungen für Salze",
			subtitle: "Stelle Formelgleichungen für die Reaktion von Alkalimetallen mit Halogenen auf.",
			section: "4.1",
			tracks: ["M"],
			why: "Formelgleichungen zeigen nicht nur, welche Stoffe reagieren, sondern auch, in welchem Zahlenverhältnis. So lässt sich vorhersagen, wie viel Produkt entsteht.",
			text: [
				"In einer <strong>Formelgleichung</strong> stehen statt der Namen die Formeln: Na für Natrium, Cl₂ für Chlor. Chlor (wie Fluor) kommt als Molekül aus zwei Atomen vor. Natriumchlorid hat die Formel NaCl: ein Na⁺ auf ein Cl⁻.",
				"Auf beiden Seiten müssen gleich viele Atome jeder Sorte stehen, denn bei einer Reaktion gehen keine Atome verloren. Man gleicht die Gleichung mit <strong>Koeffizienten</strong> (Zahlen vor den Formeln) aus; die kleinen Zahlen in den Formeln ändert man nie.",
				"Schritt für Schritt: Na + Cl₂ → NaCl hat links 2 Chloratome, rechts eines. Also 2 NaCl. Dann stehen rechts 2 Natriumatome, also auch links 2 Na: <strong>2 Na + Cl₂ → 2 NaCl</strong>.",
			],
			example: "Lithium reagiert mit Fluor: 2 Li + F₂ → 2 LiF. Links stehen 2 Lithium- und 2 Fluoratome, rechts in 2 LiF ebenfalls 2 Lithium- und 2 Fluoratome.",
			rule: "Halogene kommen als zweiatomige Moleküle vor (Cl₂, F₂). Ausgleichen nur mit Koeffizienten: 2 Na + Cl₂ → 2 NaCl.",
			formulas: [
				{ name: "Alkalimetall + Halogen", html: "2 M + X<sub>2</sub> → 2 MX", quantities: "M: Li, Na, K · X: F, Cl" },
				{ name: "Ausgleichen", html: "gleich viele Atome jeder Sorte auf beiden Seiten", quantities: "nur Koeffizienten ändern" },
			],
			quiz: { q: "Welche Formelgleichung ist richtig ausgeglichen?", right: "2 Na + Cl₂ → 2 NaCl", wrong: ["Na + Cl₂ → NaCl", "Na + Cl → NaCl₂"], why: "Links und rechts stehen je 2 Na und 2 Cl." },
			lab: equationLab,
			exercises: [
				{
					id: "koeffizient",
					make: (rng, level) => {
						const metal = rng.pick(["Na", "Li", "K"]);
						const hal = rng.pick(["Cl", "F"]);
						const k = rng.pick([1, 2, 3]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Gleiche aus: ? ${metal} + ${hal}₂ → 2 ${metal}${hal}. Welcher Koeffizient gehört vor ${metal}?`,
								given: [`rechts: 2 ${metal}${hal}`],
								hint: "Zähle die Metallatome rechts.",
								answer: 2,
								unit: "",
								digits: 0,
								label: "Koeffizient",
								steps: [`In 2 ${metal}${hal} stecken 2 ${metal}-Atome.`, "Links braucht es ebenso viele.", "<strong>2</strong>"],
								slips: [{ value: 1, hint: "Rechts stehen zwei Formeleinheiten, also zwei Metallatome." }],
							});
						}
						return numberTask(level, {
							prompt: `Wie viele Formeleinheiten ${metal}${hal} entstehen aus ${k} Molekül${k > 1 ? "en" : ""} ${hal}₂, wenn genug ${metal} vorhanden ist?`,
							given: [`${k} ${hal}₂`],
							hint: "",
							answer: 2 * k,
							unit: "",
							digits: 0,
							label: "Formeleinheiten",
							steps: [`Jedes ${hal}₂ enthält 2 ${hal}-Atome.`, `${k} · 2`, `<strong>${2 * k} ${metal}${hal}</strong>`],
							slips: [{ value: k, hint: "Ein Halogenmolekül besteht aus zwei Atomen." }],
						});
					},
				},
				choicePool("ausgleichen", "Atome zählen, Koeffizienten setzen", [
					{ q: "Warum schreibt man Chlor als Cl₂?", right: "Chlor kommt als Molekül aus zwei Atomen vor.", wrong: ["Weil Chlor zweifach geladen ist.", "Weil es zwei Elektronen hat."], why: "Halogene bilden zweiatomige Moleküle." },
					{ q: "Was darfst du beim Ausgleichen ändern?", right: "Die Koeffizienten vor den Formeln", wrong: ["Die kleinen Zahlen in den Formeln", "Die Elementsymbole"], why: "Sonst würdest du andere Stoffe schreiben." },
					{ q: "Wie viele Natriumatome stehen in 2 NaCl?", right: "2", wrong: ["1", "4"], why: "Der Koeffizient gilt für die ganze Formel." },
				], [
					{ q: "Welche Gleichung beschreibt Kalium und Chlor richtig?", right: "2 K + Cl₂ → 2 KCl", wrong: ["K + Cl₂ → KCl₂", "2 K + 2 Cl₂ → 2 KCl"], why: "Je 2 K- und 2 Cl-Atome auf beiden Seiten." },
					{ q: "Warum ist „Na + Cl₂ → NaCl₂“ falsch?", right: "Natriumchlorid hat die Formel NaCl; die Formel darf man nicht ändern.", wrong: ["Weil links zu viel Natrium steht.", "Weil Chlor ein Metall ist."], why: "Na⁺ und Cl⁻ stehen im Verhältnis 1 : 1." },
					{ q: "Warum muss eine Formelgleichung ausgeglichen sein?", right: "Bei der Reaktion gehen keine Atome verloren und entstehen keine neuen.", wrong: ["Damit sie schöner aussieht.", "Weil sonst die Energie fehlt."], why: "Atome werden nur neu angeordnet." },
				]),
				choicePool("formeln", "Formeln lesen", [
					{ q: "Was bedeutet NaCl?", right: "Ein Natrium-Ion und ein Chlorid-Ion im Verhältnis 1 : 1", wrong: ["Ein Natriumatom und zwei Chloratome", "Ein Molekül aus Neon und Chlor"], why: "Das ist die Verhältnisformel des Salzes." },
					{ q: "Was bedeutet die 2 in F₂?", right: "Ein Molekül aus zwei Fluoratomen", wrong: ["Zwei Moleküle Fluor", "Fluor mit zwei Elektronen"], why: "Die tiefgestellte Zahl zählt Atome im Molekül." },
					{ q: "Was bedeutet die 2 in 2 LiF?", right: "Zwei Formeleinheiten Lithiumfluorid", wrong: ["Ein Lithium und zwei Fluor", "Lithium mit Ladung 2+"], why: "Der Koeffizient zählt Formeleinheiten." },
				], [
					{ q: "Wie viele Atome stehen insgesamt links in 2 Na + Cl₂?", right: "4", wrong: ["3", "2"], why: "2 Natrium- und 2 Chloratome." },
					{ q: "Welche Formel hat Kaliumfluorid?", right: "KF", wrong: ["KF₂", "K₂F"], why: "K⁺ und F⁻ im Verhältnis 1 : 1." },
					{ q: "Was ändert sich in 4 Na + 2 Cl₂ → 4 NaCl gegenüber 2 Na + Cl₂ → 2 NaCl?", right: "Nur die Menge; das Verhältnis ist gleich.", wrong: ["Es entsteht ein anderer Stoff.", "Die Gleichung ist nicht mehr ausgeglichen."], why: "Alle Koeffizienten wurden verdoppelt." },
				]),
			],
			done: "Du stellst Formelgleichungen für Alkalimetalle und Halogene auf und gleichst sie aus.",
		},
	],
);
