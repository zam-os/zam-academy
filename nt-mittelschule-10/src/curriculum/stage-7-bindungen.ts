import { fmt } from "../exercises/format";
import {
	BOND_LEFT,
	BOND_RIGHT,
	EN,
	METALS,
	METAL_SAMPLES,
	METAL_TESTS,
	NONMETALS,
	ROD_CHARGES,
	WATER_EXPERIMENTS,
	bondType,
	isRuleException,
	chargeText,
	deltaEN,
	electronsMoved,
	element,
	elementKind,
	groupLabel,
	metalTest,
	period,
	ratio,
	saltFormula,
	saltName,
	valence,
} from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const tableLab: LabDefinition = {
	kind: "periodic-table",
	title: "Das Periodensystem der ersten 36 Elemente",
	intro: "Schiebe die Ordnungszahl. Das Atom bekommt ein Proton und ein Elektron mehr. Achte darauf, welche Schale sich füllt.",
	params: [slider("z", "Ordnungszahl (Protonen)", 1, 36, 1, "", 1)],
	readouts: [
		{ key: "name", label: "Element", emphasis: true, compute: (v) => `${element(v.z).name} (${element(v.z).symbol})` },
		{ key: "shells", label: "Elektronen pro Schale", compute: (v) => element(v.z).shells.join(" · ") },
		{ key: "period", label: "Periode (Zahl der Schalen)", digits: 0, compute: (v) => period(v.z) },
		{ key: "group", label: "Gruppe", compute: (v) => groupLabel(v.z) },
		{ key: "kind", label: "Metall, Halbmetall oder Nichtmetall", compute: (v) => elementKind(element(v.z)) },
	],
	goals: [
		goal("fluorine", "Finde das Element mit zwei Schalen und sieben Außenelektronen.", (v) => v.z === 9),
		goal("argon", "Finde das Edelgas der dritten Periode.", (v) => v.z === 18),
		goal("transition", "Finde das erste Nebengruppenelement.", (v) => v.z === 21),
	],
};

const ionLab: LabDefinition = {
	kind: "ionic-bond",
	title: "Ionenbindung: Elektronen wechseln den Besitzer",
	intro: "Kombiniere ein Metall mit einem Nichtmetall. Das Metall gibt Elektronen ab (Donator), das Nichtmetall nimmt sie auf (Akzeptor), bis die Ionen eine Edelgaskonfiguration haben. Das gilt für Hauptgruppenelemente; Ionen von Nebengruppenmetallen wie Fe³⁺ erreichen keine Edelgaskonfiguration.",
	params: [select("m", "Metall", METALS.map((m) => m.name)), select("n", "Nichtmetall", NONMETALS.map((n) => n.name))],
	readouts: [
		{ key: "ions", label: "Ionen", compute: (v) => `${METALS[v.m].symbol}${chargeText(METALS[v.m].charge)} und ${NONMETALS[v.n].symbol}${chargeText(-NONMETALS[v.n].charge)}` },
		{ key: "formula", label: "Verhältnisformel", emphasis: true, compute: (v) => saltFormula(METALS[v.m], NONMETALS[v.n]) },
		{ key: "name", label: "Name", compute: (v) => saltName(METALS[v.m], NONMETALS[v.n]) },
		{ key: "moved", label: "übertragene Elektronen pro Formeleinheit", digits: 0, compute: (v) => electronsMoved(METALS[v.m], NONMETALS[v.n]) },
	],
	goals: [
		goal("nacl", "Bilde Natriumchlorid, das Kochsalz.", (v) => v.m === 0 && v.n === 1),
		goal("one-two", "Bilde ein Salz, in dem auf ein Metall-Ion zwei Nichtmetall-Ionen kommen.", (v) => METALS[v.m].charge === 2 && NONMETALS[v.n].charge === 1),
		goal("al2o3", "Bilde Aluminiumoxid.", (v) => v.m === 4 && v.n === 2),
	],
};

const metalLab: LabDefinition = {
	kind: "metal-bond",
	title: "Metallbindung: Atomrümpfe im Elektronengas",
	intro: "Wähle ein Metall oder zum Vergleich einen Salzkristall und führe einen Test durch. Das Bild zeigt das Teilchenmodell.",
	params: [select("s", "Stoff", METAL_SAMPLES.map((m) => m.name)), select("t", "Test", METAL_TESTS)],
	readouts: [
		{ key: "gas", label: "Elektronen pro Atom im Elektronengas", digits: 0, compute: (v) => METAL_SAMPLES[v.s].electrons || "kein Elektronengas: Ionen im Kristall" },
		{ key: "result", label: "Beobachtung", emphasis: true, compute: (v) => metalTest(v.s, v.t).result },
		{ key: "why", label: "Erklärung", compute: (v) => metalTest(v.s, v.t).why },
	],
	goals: [
		goal("current", "Zeige, warum Metalle den elektrischen Strom leiten.", (v) => v.s < 3 && v.t === 1),
		goal("hammer", "Zeige, dass ein Salzkristall beim Hammerschlag zerspringt, ein Metall aber nicht.", (v) => v.s === 3 && v.t === 2),
		goal("heat", "Zeige die Wärmeleitung von Aluminium.", (v) => v.s === 2 && v.t === 3),
	],
};

const enLab: LabDefinition = {
	kind: "electronegativity",
	title: "Elektronegativität: Wer zieht stärker?",
	intro: "Wähle zwei Bindungspartner. Die Elektronegativität (EN) gibt an, wie stark ein Atom das gemeinsame Elektronenpaar anzieht. Die Differenz ΔEN entscheidet über die Art der Bindung (Faustregel).",
	params: [select("a", "Atom 1", BOND_LEFT), select("b", "Atom 2", BOND_RIGHT)],
	readouts: [
		{ key: "en", label: "EN-Werte", compute: (v) => `${BOND_LEFT[v.a]}: ${fmt(EN[BOND_LEFT[v.a]], 1)} · ${BOND_RIGHT[v.b]}: ${fmt(EN[BOND_RIGHT[v.b]], 1)}` },
		{ key: "delta", label: "ΔEN", digits: 1, compute: (v) => deltaEN(BOND_LEFT[v.a], BOND_RIGHT[v.b]) },
		{ key: "type", label: "Art der Bindung", emphasis: true, compute: (v) => {
			const type = bondType(BOND_LEFT[v.a], BOND_RIGHT[v.b]);
			return isRuleException(BOND_LEFT[v.a], BOND_RIGHT[v.b]) ? `${type}: Ausnahme von der Faustregel` : type;
		} },
	],
	goals: [
		goal("nonpolar", "Finde eine unpolare Bindung zwischen zwei verschiedenen Atomen.", (v) => BOND_LEFT[v.a] !== BOND_RIGHT[v.b] && bondType(BOND_LEFT[v.a], BOND_RIGHT[v.b]) === "unpolare Elektronenpaarbindung"),
		goal("water", "Finde die Bindung im Wassermolekül.", (v) => BOND_LEFT[v.a] === "H" && BOND_RIGHT[v.b] === "O"),
		goal("ionic", "Finde eine Kombination, bei der eine Ionenbindung entsteht.", (v) => bondType(BOND_LEFT[v.a], BOND_RIGHT[v.b]) === "Ionenbindung"),
	],
};

const waterLab: LabDefinition = {
	kind: "water-dipole",
	title: "Wasser, ein Dipol",
	intro: "Wähle einen Versuch. Das Teilchenmodell zeigt, warum Wasser sich so verhält: Das Sauerstoffatom ist teilweise negativ (δ−), die Wasserstoffatome sind teilweise positiv (δ+).",
	params: [select("e", "Versuch", WATER_EXPERIMENTS), { ...select("rod", "Stab", ROD_CHARGES), showIf: (v) => v.e === 1 || v.e === 2 }],
	readouts: [
		{ key: "seen", label: "Beobachtung", emphasis: true, compute: (v) => ["Wähle einen Versuch.", "Der Wasserstrahl wird zum Stab hin abgelenkt.", "Der Heptanstrahl läuft gerade weiter.", "Das Salz löst sich; um jedes Ion bildet sich eine Hülle aus Wassermolekülen.", "Wasser siedet bei 100 °C, das ähnlich kleine Methan bei −162 °C."][v.e] },
		{ key: "why", label: "Erklärung", compute: (v) => ["–", v.rod === 0 ? "Die Moleküle drehen ihre positive Seite (H, δ+) zum negativen Stab." : "Die Moleküle drehen ihre negative Seite (O, δ−) zum positiven Stab.", "Heptan-Moleküle sind unpolar: kein Dipol, keine Anziehung.", "Hydratation: δ− der Wassermoleküle zum Kation, δ+ zum Anion.", "Wasserstoffbrücken zwischen den Molekülen halten Wasser zusammen."][v.e] },
	],
	goals: [
		goal("plus-rod", "Zeige, dass auch ein positiv geladener Stab den Wasserstrahl anzieht.", (v) => v.e === 1 && v.rod === 1),
		goal("heptane", "Zeige, dass ein Strahl aus einem unpolaren Stoff nicht abgelenkt wird.", (v) => v.e === 2),
		goal("hydration", "Zeige, wie Wassermoleküle Ionen umhüllen.", (v) => v.e === 3),
	],
};

export const STAGE_BINDUNGEN = makeStage(
	{
		id: "bindungen",
		stageNumber: 7,
		title: "Periodensystem und chemische Bindungen",
		subtitle: "Ordnung der Elemente, Ionen-, Metall- und Elektronenpaarbindung, Wasser",
		icon: "⚛️",
		accent: "#0e7490",
		badgeTitle: "Bindungs-Profi",
		lehrplanLabel: "NT M10 · 4.1 Periodensystem und chemische Bindungen",
	},
	[
		{
			id: "periodensystem",
			title: "Das Periodensystem",
			subtitle: "Erkläre die Ordnungskriterien des Periodensystems unter Einbeziehung der Nebengruppenelemente.",
			section: "4.1",
			why: "Das Periodensystem ist der Spickzettel der Chemie: Aus der Stelle eines Elements liest du ab, wie seine Atome gebaut sind und wie sie reagieren.",
			text: [
				"Die Elemente sind nach steigender <strong>Ordnungszahl</strong> angeordnet. Sie gibt die Zahl der Protonen im Kern an und damit auch die Zahl der Elektronen im neutralen Atom. Die waagrechten Zeilen heißen <strong>Perioden</strong>: Die Nummer der Periode gibt an, wie viele <strong>Elektronenschalen</strong> besetzt sind. Die senkrechten Spalten heißen <strong>Gruppen</strong>.",
				"Bei den <strong>Hauptgruppenelementen</strong> (Hauptgruppe I bis VIII) gibt die Nummer der Hauptgruppe die Zahl der <strong>Außenelektronen</strong> (Valenzelektronen) an. Elemente einer Hauptgruppe haben ähnliche Eigenschaften: Die Alkalimetalle (I) reagieren heftig mit Wasser, die Halogene (VII) bilden mit Metallen Salze, die <strong>Edelgase</strong> (VIII) haben eine voll besetzte Außenschale und reagieren kaum.",
				"Ab der 4. Periode stehen zwischen Hauptgruppe II und III die zehn <strong>Nebengruppenelemente</strong> von Scandium bis Zink, alle Metalle, darunter Eisen, Kupfer und Zink. Links und in der Mitte stehen die Metalle, rechts die Nichtmetalle; an der Grenze liegen Halbmetalle wie Bor, Silicium, Germanium und Arsen. Bei ihnen wird nicht die äußerste, sondern die zweitäußerste Schale aufgefüllt; außen haben sie meist zwei Elektronen. Deshalb unterscheiden sie sich untereinander weniger stark als die Hauptgruppen. Nach heutiger Zählung gibt es 18 Gruppen: 1 und 2, 3 bis 12 (Nebengruppen) und 13 bis 18.",
			],
			example: "Chlor hat die Ordnungszahl 17: 17 Protonen und 17 Elektronen, verteilt auf 2 · 8 · 7. Drei Schalen: 3. Periode. Sieben Außenelektronen: Hauptgruppe VII, die Halogene. Es fehlt ein Elektron bis zur Edelgaskonfiguration des Argons.",
			rule: "Ordnungszahl = Protonen = Elektronen (neutrales Atom). Periode = Zahl der Schalen; Hauptgruppe = Zahl der Außenelektronen; Elemente einer Hauptgruppe ähneln sich. Nebengruppenelemente (Scandium bis Zink in der 4. Periode) füllen die zweitäußerste Schale und sind alle Metalle.",
			formulas: [
				{ name: "Ordnungszahl", html: "Z = Zahl der Protonen = Zahl der Elektronen", quantities: "im neutralen Atom" },
				{ name: "Stellung im Periodensystem", html: "Periode = Zahl der Schalen · Hauptgruppe = Zahl der Außenelektronen", quantities: "" },
			],
			quiz: { q: "Ein Element steht in der 3. Periode und in Hauptgruppe II. Wie ist seine Elektronenhülle gebaut?", right: "2 · 8 · 2", wrong: ["2 · 2 · 8", "2 · 8 · 3"], why: "Drei Schalen, zwei Außenelektronen: Magnesium." },
			lab: tableLab,
			exercises: [
				{
					id: "aufbau-atom",
					make: (rng, level) => {
						if (level === 1) {
							const z = rng.pick([3, 7, 11, 13, 16, 19]);
							const e = element(z);
							return numberTask(level, {
								prompt: `${e.name} hat die Ordnungszahl ${z}. Wie viele Außenelektronen hat ein ${e.name}-Atom? Die Elektronen verteilen sich auf ${e.shells.join(" · ")}.`,
								given: [`Z = ${z}`, `Schalen: ${e.shells.join(" · ")}`],
								hint: "Außenelektronen = Elektronen auf der äußersten Schale = Nummer der Hauptgruppe",
								answer: valence(z),
								unit: "",
								digits: 0,
								steps: ["Die äußerste Schale ist die letzte Zahl.", `${e.shells.join(" · ")} → ${valence(z)}`, `<strong>${valence(z)} Außenelektronen</strong>: ${groupLabel(z)}, ${period(z)}. Periode`],
								slips: [{ value: z, hint: "Gefragt sind nur die Elektronen der äußersten Schale." }],
							});
						}
						const z = rng.pick([9, 12, 15, 17, 20]);
						const e = element(z);
						const missing = 8 - valence(z);
						const metal = e.metal;
						return numberTask(level, {
							prompt: `${e.name} (Z = ${z}) will die Edelgaskonfiguration erreichen. Wie viele Elektronen ${metal ? "gibt ein Atom ab" : "nimmt ein Atom auf"}?`,
							given: [`Z = ${z}`],
							hint: "",
							answer: metal ? valence(z) : missing,
							unit: "Elektronen",
							digits: 0,
							steps: [`Verteilung: ${e.shells.join(" · ")}`, metal ? `${valence(z)} Außenelektronen abgeben: die Schale darunter ist voll` : `bis 8 fehlen 8 − ${valence(z)} = ${missing}`, `<strong>${metal ? valence(z) : missing} Elektronen</strong>`],
							slips: [{ value: metal ? 8 - valence(z) : valence(z), hint: metal ? "Metalle geben ihre wenigen Außenelektronen ab, statt viele aufzunehmen." : "Nichtmetalle nehmen die fehlenden Elektronen bis zur Achterschale auf." }],
						});
					},
				},
				choicePool("ordnung", "Ordnungszahl · Periode = Schalen · Hauptgruppe = Außenelektronen", [
					{ q: "Was gibt die Ordnungszahl an?", right: "die Zahl der Protonen im Kern", wrong: ["die Zahl der Neutronen", "die Masse des Atoms"], why: "Im neutralen Atom auch die Zahl der Elektronen." },
					{ q: "Was haben Elemente einer Periode gemeinsam?", right: "die gleiche Zahl an besetzten Schalen", wrong: ["die gleiche Zahl an Außenelektronen", "die gleiche Masse"], why: "Periode = Zahl der Schalen." },
					{ q: "Was haben Elemente einer Hauptgruppe gemeinsam?", right: "die gleiche Zahl an Außenelektronen", wrong: ["die gleiche Zahl an Schalen", "den gleichen Namen"], why: "Darum reagieren sie ähnlich." },
				], [
					{ q: "Warum reagieren Natrium und Kalium ähnlich heftig mit Wasser?", right: "Beide haben ein Außenelektron, das sie leicht abgeben.", wrong: ["Beide haben gleich viele Schalen.", "Beide sind Edelgase."], why: "Hauptgruppe I: Alkalimetalle." },
					{ q: "Warum reagieren Edelgase kaum?", right: "Ihre Außenschale ist voll besetzt.", wrong: ["Sie haben keine Elektronen.", "Sie sind zu schwer."], why: "Edelgaskonfiguration ist besonders stabil." },
					{ q: "Ein Element hat 2 · 8 · 8 · 1 Elektronen. Wo steht es?", right: "4. Periode, Hauptgruppe I", wrong: ["1. Periode, Hauptgruppe IV", "8. Periode, Hauptgruppe I"], why: "Vier Schalen, ein Außenelektron: Kalium." },
				]),
				choicePool("nebengruppen", "Nebengruppen: Scandium bis Zink, alle Metalle, zweitäußerste Schale", [
					{ q: "Wo stehen die Nebengruppenelemente im Periodensystem?", right: "zwischen Hauptgruppe II und III, ab der 4. Periode", wrong: ["rechts neben den Edelgasen", "ganz oben in der 1. Periode"], why: "Gruppen 3 bis 12." },
					{ q: "Welches Element ist ein Nebengruppenelement?", right: "Eisen", wrong: ["Natrium", "Chlor"], why: "Eisen hat die Ordnungszahl 26." },
					{ q: "Welche Art von Elementen sind alle Nebengruppenelemente?", right: "Metalle", wrong: ["Edelgase", "Halogene"], why: "Zum Beispiel Kupfer, Zink, Eisen." },
				], [
					{ q: "Welche Schale wird bei den Nebengruppenelementen der 4. Periode aufgefüllt?", right: "die zweitäußerste (dritte) Schale", wrong: ["die äußerste Schale", "die erste Schale"], why: "Außen bleiben meist zwei Elektronen." },
					{ q: "Warum ähneln sich die Nebengruppenelemente untereinander stärker als die Hauptgruppen?", right: "Ihre Außenschale ist fast gleich besetzt; es ändert sich vor allem eine innere Schale.", wrong: ["Weil sie gleich schwer sind", "Weil sie alle Gase sind"], why: "Die Außenelektronen bestimmen die Reaktionen." },
					{ q: "Warum kann Eisen Ionen mit verschiedener Ladung bilden, z. B. Fe²⁺ und Fe³⁺?", right: "Es kann außer den Außenelektronen auch ein Elektron der inneren Schale abgeben.", wrong: ["Weil Eisen ein Edelgas ist", "Weil Eisen keine Elektronen hat"], why: "Daher der Name Eisen(III)oxid." },
				]),
			],
			done: "Du liest aus dem Periodensystem Schalen und Außenelektronen ab und erklärst die Stellung der Nebengruppen.",
		},
		{
			id: "ionenbindung",
			title: "Ionenbindung und Salze",
			subtitle: "Begründe mit Modellen und der Edelgasregel die Bildung von Ionen und Verhältnisformeln.",
			section: "4.1",
			why: "Kochsalz, Kalk, Rost: Salze sind überall. Mit der Edelgasregel sagst du vorher, welche Ionen entstehen und wie die Formel lautet.",
			text: [
				"Atome streben eine <strong>Edelgaskonfiguration</strong> an, meist acht Außenelektronen (<strong>Edelgasregel</strong>). <strong>Metallatome</strong> erreichen sie, indem sie ihre wenigen Außenelektronen <strong>abgeben</strong>; sie werden zu positiv geladenen <strong>Kationen</strong>, z. B. Na⁺, Mg²⁺, Al³⁺. <strong>Nichtmetallatome</strong> <strong>nehmen</strong> Elektronen <strong>auf</strong> und werden zu negativ geladenen <strong>Anionen</strong>, z. B. Cl⁻, O²⁻. Das Metall ist der Elektronendonator, das Nichtmetall der Elektronenakzeptor (<strong>Donator-Akzeptor-Konzept</strong>).",
				"Die entgegengesetzt geladenen Ionen ziehen sich an und bilden ein regelmäßiges <strong>Ionengitter</strong>. Die <strong>Verhältnisformel</strong> gibt an, in welchem Zahlenverhältnis die Ionen vorkommen; die Ladungen müssen sich insgesamt ausgleichen. Al³⁺ und O²⁻: 2 · (+3) = +6 und 3 · (−2) = −6, also Al₂O₃. Der Name setzt sich aus dem Metall und der Endung des Nichtmetalls zusammen: <strong>‑fluorid</strong>, <strong>‑chlorid</strong>, <strong>‑oxid</strong>, <strong>‑sulfid</strong>. Bilden Metalle wie Eisen verschiedene Ionen, steht die Ladung als römische Zahl im Namen: Fe₂O₃ ist Eisen(III)oxid.",
				"<strong>Eigenschaften von Salzen</strong>: Die starken Anziehungskräfte im Gitter erklären die <strong>hohen Schmelztemperaturen</strong> (Kochsalz: 801 °C) und dass Salzkristalle hart, aber spröde sind. Als Feststoff leiten Salze den Strom nicht. In <strong>wässriger Lösung</strong> oder als Schmelze sind die Ionen beweglich: Dann <strong>leiten</strong> sie den elektrischen Strom.",
			],
			example: "Magnesium (2 · 8 · 2) und Chlor (2 · 8 · 7): Ein Magnesiumatom gibt zwei Elektronen ab und wird zu Mg²⁺ mit der Konfiguration von Neon. Jedes Chloratom nimmt ein Elektron auf und wird zu Cl⁻ mit der Konfiguration von Argon. Für den Ladungsausgleich braucht man zwei Cl⁻ pro Mg²⁺: Verhältnisformel MgCl₂, Name Magnesiumchlorid.",
			rule: "Ionenbindung: Metall gibt Elektronen ab (Kation, Donator), Nichtmetall nimmt sie auf (Anion, Akzeptor); beide erreichen Edelgaskonfiguration. In der Verhältnisformel gleichen sich die Ladungen aus. Salze bilden Ionengitter, haben hohe Schmelztemperaturen und leiten nur gelöst oder geschmolzen.",
			formulas: [
				{ name: "Ladungsausgleich", html: "Zahl der Kationen · Ladung = Zahl der Anionen · Ladung", quantities: "z. B. 2 · 3 = 3 · 2 bei Al₂O₃" },
				{ name: "Namen", html: "Metall + ‑fluorid, ‑chlorid, ‑oxid, ‑sulfid", quantities: "Eisen(III)oxid: Fe³⁺" },
			],
			quiz: { q: "Welche Verhältnisformel hat Calciumchlorid (Ca²⁺ und Cl⁻)?", right: "CaCl₂", wrong: ["CaCl", "Ca₂Cl"], why: "Zwei Cl⁻ gleichen die Ladung von Ca²⁺ aus." },
			lab: ionLab,
			exercises: [
				{
					id: "elektronen-uebertragen",
					make: (rng, level) => {
						const m = METALS[rng.int(0, 4)];
						const n = NONMETALS[rng.int(0, 3)];
						const [a, b] = ratio(m, n);
						if (level === 1) {
							return numberTask(level, {
								prompt: `${m.name} bildet ${m.symbol}${chargeText(m.charge)}, ${n.name} bildet ${n.symbol}${chargeText(-n.charge)}. Wie viele ${n.symbol}${chargeText(-n.charge)}-Ionen kommen in der Verhältnisformel auf ${a} ${m.symbol}${chargeText(m.charge)}-Ion${a > 1 ? "en" : ""}?`,
								given: [`${m.symbol}${chargeText(m.charge)}`, `${n.symbol}${chargeText(-n.charge)}`],
								hint: "Die positiven und negativen Ladungen müssen gleich groß sein.",
								answer: b,
								unit: "",
								digits: 0,
								steps: [`positive Ladung: ${a} · ${m.charge} = ${a * m.charge}`, `${a * m.charge} : ${n.charge} = ${b}`, `<strong>${b}</strong>: ${saltFormula(m, n)}`],
								slips: [{ value: m.charge, hint: "Teile die gesamte positive Ladung durch die Ladung eines Anions." }],
							});
						}
						const moved = electronsMoved(m, n);
						return numberTask(level, {
							prompt: `Wie viele Elektronen werden bei der Bildung einer Formeleinheit ${saltName(m, n)} vom Metall auf das Nichtmetall übertragen?`,
							given: [saltName(m, n)],
							hint: "",
							answer: moved,
							unit: "Elektronen",
							digits: 0,
							steps: [`Ionen: ${m.symbol}${chargeText(m.charge)}, ${n.symbol}${chargeText(-n.charge)}; Formel ${saltFormula(m, n)}`, `${a} Metallatom${a > 1 ? "e" : ""} · ${m.charge} Elektron${m.charge > 1 ? "en" : ""}`, `<strong>${moved} Elektronen</strong>`],
							slips: [{ value: m.charge, hint: "Bedenke, wie viele Metallatome in der Formeleinheit stecken." }],
						});
					},
				},
				choicePool("formeln", "Ladungen ausgleichen · Name: Metall + ‑fluorid, ‑chlorid, ‑oxid, ‑sulfid", [
					{ q: "Wie heißt die Verbindung NaF?", right: "Natriumfluorid", wrong: ["Natriumfluor", "Fluornatrium"], why: "Metall plus Endung ‑fluorid." },
					{ q: "Welche Formel hat Aluminiumchlorid?", right: "AlCl₃", wrong: ["AlCl", "Al₃Cl"], why: "Al³⁺ braucht drei Cl⁻." },
					{ q: "Welches Ion bildet ein Sauerstoffatom?", right: "O²⁻", wrong: ["O⁺", "O²⁺"], why: "Es nimmt zwei Elektronen auf." },
				], [
					{ q: "Welche Formel hat Eisen(III)oxid?", right: "Fe₂O₃", wrong: ["FeO", "Fe₃O₂"], why: "2 · (+3) = 3 · (−2)." },
					{ q: "Welche Formel hat Calciumsulfid?", right: "CaS", wrong: ["CaS₂", "Ca₂S"], why: "Ca²⁺ und S²⁻ gleichen sich eins zu eins aus." },
					{ q: "Warum heißt Schwefeldioxid (SO₂) nicht Schwefeloxid wie ein Salz?", right: "Es ist kein Salz, sondern ein Molekül aus zwei Nichtmetallen mit Elektronenpaarbindungen.", wrong: ["Weil Schwefel ein Metall ist", "Weil es drei Ionen hat"], why: "Zwischen Nichtmetallen entstehen keine Ionen." },
				]),
				choicePool("salze", "Ionengitter · hohe Schmelztemperatur · leitet gelöst und geschmolzen", [
					{ q: "Warum haben Salze hohe Schmelztemperaturen?", right: "Die Ionen im Gitter ziehen sich stark an.", wrong: ["Weil sie aus Metall bestehen", "Weil sie Wasser enthalten"], why: "Kochsalz schmilzt erst bei 801 °C." },
					{ q: "Wann leitet Kochsalz den elektrischen Strom?", right: "in Wasser gelöst oder geschmolzen", wrong: ["als fester Kristall", "nie"], why: "Dann sind die Ionen beweglich." },
					{ q: "Was ist ein Kation?", right: "ein positiv geladenes Ion", wrong: ["ein negativ geladenes Ion", "ein neutrales Atom"], why: "Metalle bilden Kationen." },
				], [
					{ q: "Warum wird das Metall in der Ionenbindung Elektronendonator genannt?", right: "Es gibt Elektronen an das Nichtmetall ab.", wrong: ["Es nimmt Elektronen auf.", "Es teilt Elektronenpaare."], why: "Donator heißt Spender." },
					{ q: "Warum ist ein Salzkristall spröde?", right: "Verschieben sich die Schichten, stoßen sich gleich geladene Ionen ab.", wrong: ["Weil er Luftblasen enthält", "Weil er aus Metall ist"], why: "Das Gitter bricht." },
					{ q: "Welche Edelgaskonfiguration erreichen Na⁺ und F⁻ gemeinsam?", right: "die von Neon", wrong: ["die von Argon", "die von Helium"], why: "Beide haben dann 2 · 8 Elektronen." },
				]),
			],
			done: "Du begründest Ionenbildung mit der Edelgasregel und stellst Verhältnisformeln auf.",
		},
		{
			id: "metallbindung",
			title: "Metallbindung",
			subtitle: "Begründe mit dem Elektronengasmodell das Bindungsverhalten und die Eigenschaften der Metalle.",
			section: "4.1",
			why: "Kabel aus Kupfer, Töpfe aus Aluminium, Brücken aus Stahl: Metalle leiten Strom und Wärme und lassen sich biegen. Ein einfaches Modell erklärt alle drei Eigenschaften.",
			text: [
				"Metallatome haben wenige Außenelektronen. Im Metall geben alle Atome ihre Außenelektronen ab. Übrig bleiben positiv geladene <strong>Atomrümpfe</strong>, die in einem regelmäßigen <strong>Metallgitter</strong> angeordnet sind. Die abgegebenen Elektronen gehören keinem Atom mehr; sie bewegen sich frei zwischen den Atomrümpfen als <strong>Elektronengas</strong>. Die Anziehung zwischen den positiven Atomrümpfen und dem negativen Elektronengas ist die <strong>Metallbindung</strong>. Natrium gibt ein Elektron pro Atom ins Elektronengas, Magnesium zwei, Aluminium drei.",
				"<strong>Elektrische Leitfähigkeit</strong>: Legt man eine Spannung an, wandern die frei beweglichen Elektronen zum Pluspol. <strong>Wärmeleitfähigkeit</strong>: Die beweglichen Elektronen geben Bewegungsenergie schnell durch das Metall weiter. <strong>Verformbarkeit</strong>: Schlägt man mit dem Hammer, gleiten Schichten von Atomrümpfen aneinander vorbei; das Elektronengas hält sie weiter zusammen. Typisch ist außerdem der metallische <strong>Glanz</strong>.",
				"Im Vergleich dazu: In einem <strong>Salzkristall</strong> sitzen Ionen fest im Gitter. Er leitet als Feststoff weder Strom noch Wärme gut, und beim Hammerschlag zerspringt er, weil sich gleich geladene Ionen gegenüberstehen.",
			],
			example: "Ein Kupferkabel leitet Strom, ein fester Kochsalzkristall nicht. Im Kupfer bewegen sich die Elektronen des Elektronengases frei und wandern bei Spannung zum Pluspol. Im Kochsalz sind alle Elektronen fest an die Ionen gebunden, und die Ionen können sich im Gitter nicht bewegen: Es gibt keine frei beweglichen Ladungsträger.",
			rule: "Metallbindung: positive Atomrümpfe im Gitter, zusammengehalten vom frei beweglichen Elektronengas. Daraus folgen elektrische Leitfähigkeit, Wärmeleitfähigkeit und Verformbarkeit der Metalle.",
			formulas: [
				{ name: "Metallbindung", html: "Atomrümpfe (+) + Elektronengas (−)", quantities: "Na: 1, Mg: 2, Al: 3 Elektronen pro Atom" },
				{ name: "Eigenschaften", html: "leitet Strom · leitet Wärme · verformbar · glänzt", quantities: "" },
			],
			quiz: { q: "Warum leiten Metalle den elektrischen Strom?", right: "Die Elektronen des Elektronengases sind frei beweglich.", wrong: ["Die Atomrümpfe wandern zum Minuspol.", "Metalle enthalten Wasser."], why: "Bewegliche Ladungsträger leiten." },
			lab: metalLab,
			exercises: [
				choicePool("modell-metall", "Atomrümpfe · Elektronengas · Metallgitter", [
					{ q: "Was ist ein Atomrumpf?", right: "ein Metallatom ohne seine Außenelektronen, positiv geladen", wrong: ["ein negatives Ion", "ein Elektron"], why: "Die Außenelektronen sind im Elektronengas." },
					{ q: "Was hält die Atomrümpfe im Metall zusammen?", right: "die Anziehung durch das negative Elektronengas", wrong: ["gemeinsame Elektronenpaare zwischen zwei Atomen", "Wasserstoffbrücken"], why: "Das ist die Metallbindung." },
					{ q: "Wie viele Elektronen gibt ein Aluminiumatom ins Elektronengas?", right: "drei", wrong: ["eins", "sieben"], why: "Aluminium hat drei Außenelektronen." },
				], [
					{ q: "Warum leitet ein Metall die Wärme besser als Holz?", right: "Die frei beweglichen Elektronen geben die Energie schnell weiter.", wrong: ["Weil Metall schwerer ist", "Weil Holz Wasser enthält"], why: "Holz hat kein Elektronengas." },
					{ q: "Warum zerspringt ein Salzkristall beim Hammerschlag, ein Metall aber nicht?", right: "Im Metall hält das Elektronengas die verschobenen Schichten zusammen, im Salz stoßen sich gleiche Ladungen ab.", wrong: ["Weil Metalle weicher sind als alle Salze", "Weil Salze keine Ionen haben"], why: "Die Bindungsart erklärt die Verformbarkeit." },
					{ q: "Woran erkennt man im Experiment einen metallischen Stoff?", right: "Er glänzt, leitet Strom und lässt sich verformen.", wrong: ["Er löst sich in Wasser.", "Er riecht stark."], why: "Typische Metalleigenschaften." },
				]),
				choicePool("vergleich-bindungen", "Ionenbindung: feste Ionen · Metallbindung: Elektronengas", [
					{ q: "Welcher Stoff leitet als Feststoff den Strom?", right: "Kupfer", wrong: ["Kochsalz", "Zucker"], why: "Nur Kupfer hat freie Elektronen." },
					{ q: "Welche Bindung liegt in einem Stück Magnesium vor?", right: "Metallbindung", wrong: ["Ionenbindung", "Elektronenpaarbindung"], why: "Magnesium ist ein reines Metall." },
					{ q: "Welche Bindung liegt in Magnesiumoxid vor?", right: "Ionenbindung", wrong: ["Metallbindung", "keine Bindung"], why: "Metall und Nichtmetall bilden ein Salz." },
				], [
					{ q: "Warum leitet geschmolzenes Kochsalz den Strom, festes Kochsalz aber nicht?", right: "In der Schmelze sind die Ionen beweglich.", wrong: ["Beim Schmelzen entsteht ein Elektronengas.", "Festes Kochsalz hat keine Ionen."], why: "Ladungsträger müssen beweglich sein." },
					{ q: "Warum nimmt man für Stromkabel Kupfer und nicht Eisen, obwohl beide leiten?", right: "Kupfer leitet den Strom deutlich besser.", wrong: ["Eisen leitet gar nicht.", "Kupfer ist ein Nichtmetall."], why: "Gute Leiter verlieren weniger Energie." },
					{ q: "Was passiert mit den Elektronen des Elektronengases, wenn man eine Spannung anlegt?", right: "Sie wandern gemeinsam zum Pluspol.", wrong: ["Sie bleiben an ihren Atomen.", "Sie verschwinden."], why: "Das ist der elektrische Strom im Metall." },
				]),
				{
					id: "elektronengas",
					make: (rng, level) => {
						const sample = rng.int(0, 2);
						const m = METAL_SAMPLES[sample];
						if (level === 1) {
							const atoms = rng.pick([10, 20, 50]);
							return numberTask(level, {
								prompt: `Ein Modellstück ${m.name} besteht aus ${atoms} Atomen. Jedes Atom gibt ${m.electrons} Elektron${m.electrons > 1 ? "en" : ""} ins Elektronengas. Wie viele Elektronen sind im Elektronengas?`,
								given: [`${atoms} Atome`, `${m.electrons} pro Atom`],
								hint: "Elektronen = Atome · Außenelektronen pro Atom",
								answer: atoms * m.electrons,
								unit: "Elektronen",
								digits: 0,
								steps: ["Jedes Atom gibt seine Außenelektronen ab.", `${atoms} · ${m.electrons}`, `<strong>${atoms * m.electrons} Elektronen</strong>`],
								slips: [{ value: atoms, hint: `${m.name} gibt ${m.electrons} Elektronen pro Atom ab.` }],
							});
						}
						const electrons = rng.pick([60, 120, 180]);
						const metal = METAL_SAMPLES[rng.int(1, 2)];
						return numberTask(level, {
							prompt: `Im Elektronengas eines Modellstücks ${metal.name} befinden sich ${electrons} Elektronen. Wie viele Atomrümpfe enthält das Stück, und welche Ladung trägt jeder? Gib die Zahl der Atomrümpfe an.`,
							given: [`${electrons} Elektronen`],
							hint: "",
							answer: electrons / metal.electrons,
							unit: "Atomrümpfe",
							digits: 0,
							steps: [`${metal.name} hat ${metal.electrons} Außenelektronen; jeder Atomrumpf ist ${metal.core}`, `${electrons} : ${metal.electrons}`, `<strong>${electrons / metal.electrons} Atomrümpfe</strong> ${metal.core}; insgesamt ist das Stück neutral`],
							slips: [{ value: electrons * metal.electrons, hint: "Teile die Elektronen durch die Außenelektronen pro Atom." }],
						});
					},
				},
			],
			done: "Du erklärst die Metallbindung mit dem Elektronengasmodell und begründest damit die Eigenschaften der Metalle.",
		},
		{
			id: "elektronenpaarbindung",
			title: "Elektronenpaarbindung und Elektronegativität",
			subtitle: "Unterscheide mithilfe der Elektronegativität polare und unpolare Elektronenpaarbindungen.",
			section: "4.1",
			why: "Warum ist Wasser flüssig, aber Methan ein Gas? Warum löst sich Salz in Wasser, aber nicht in Öl? Die Antwort beginnt bei der Frage, wie gleichmäßig zwei Atome ihre Elektronen teilen.",
			text: [
				"Zwei <strong>Nichtmetallatome</strong> erreichen die Edelgaskonfiguration, indem sie Elektronen <strong>teilen</strong>: Sie bilden ein oder mehrere <strong>gemeinsame Elektronenpaare</strong>. Das ist die <strong>Elektronenpaarbindung</strong>. Im Wasserstoffmolekül H₂ teilen sich zwei H-Atome ein Paar (H–H), im Sauerstoffmolekül O₂ zwei Paare (O=O). So entstehen <strong>Moleküle</strong>.",
				"Die <strong>Elektronegativität</strong> (EN) gibt an, wie stark ein Atom das gemeinsame Elektronenpaar anzieht. Im Periodensystem nimmt sie nach rechts und nach oben zu; Fluor hat den größten Wert (4,0). Sind beide Atome gleich (H₂, Cl₂, O₂), ziehen sie gleich stark: <strong>unpolare</strong> Elektronenpaarbindung. Sind sie verschieden, wird das Paar zum Atom mit der höheren EN verschoben. Es erhält eine negative Teilladung <strong>δ−</strong>, der Partner eine positive Teilladung <strong>δ+</strong>: <strong>polare</strong> Elektronenpaarbindung, z. B. in HCl, H₂O und NH₃.",
				"Als <strong>Faustregel</strong> gilt für die Differenz ΔEN: unter 0,5 unpolar, 0,5 bis 1,7 polar, über 1,7 Ionenbindung. Die Übergänge sind fließend. Beispiele: C–H mit ΔEN = 0,4 gilt als unpolar, darum sind Kohlenwasserstoffe unpolar; O–H mit 1,2 ist polar; Na–Cl mit 2,3 ist eine Ionenbindung. Die Faustregel hat Ausnahmen: Fluorwasserstoff HF bildet trotz ΔEN = 1,8 Moleküle, Natriumhydrid NaH ist trotz ΔEN = 1,3 ein Salz aus Na⁺- und H⁻-Ionen, weil hier ein Metall mit einem Nichtmetall reagiert.",
			],
			example: "Chlorwasserstoff HCl: EN(H) = 2,2, EN(Cl) = 3,2; ΔEN = 3,2 − 2,2 = 1,0. Das liegt zwischen 0,5 und 1,7: polare Elektronenpaarbindung. Das Chloratom zieht das Elektronenpaar stärker an und trägt δ−, das Wasserstoffatom δ+.",
			rule: "Elektronenpaarbindung: Nichtmetallatome teilen Elektronenpaare. Elektronegativität = Anziehung auf das gemeinsame Paar. ΔEN unter 0,5: unpolar; 0,5 bis 1,7: polar (Teilladungen δ+ und δ−); über 1,7: Ionenbindung.",
			formulas: [
				{ name: "Differenz der Elektronegativität", html: "ΔEN = EN<sub>größer</sub> − EN<sub>kleiner</sub>", quantities: "Faustregel: unter 0,5 unpolar · bis 1,7 polar · darüber ionisch" },
				{ name: "Elektronegativität (gerundet)", html: "H 2,2 · C 2,6 · N 3,0 · O 3,4 · F 4,0 · Cl 3,2 · S 2,6 · Na 0,9", quantities: "" },
			],
			quiz: { q: "Welche Bindung liegt im Chlormolekül Cl₂ vor?", right: "eine unpolare Elektronenpaarbindung", wrong: ["eine polare Elektronenpaarbindung", "eine Ionenbindung"], why: "Gleiche Atome: ΔEN = 0." },
			lab: enLab,
			exercises: [
				{
					id: "delta-en",
					make: (rng, level) => {
						const pairs = level === 1 ? [["H", "Cl"], ["N", "H"], ["C", "O"], ["C", "Cl"]] : [["S", "O"], ["N", "O"], ["H", "O"], ["C", "H"]];
						const [a, b] = rng.pick(pairs);
						const d = deltaEN(a, b);
						const type = d < 0.5 ? "unpolar" : d <= 1.7 ? "polar" : "Ionenbindung (Faustregel)";
						return numberTask(level, {
							prompt: level === 1
								? `Berechne ΔEN für die Bindung ${a}–${b}. EN(${a}) = ${fmt(EN[a], 1)}, EN(${b}) = ${fmt(EN[b], 1)}.`
								: `Bestimme ΔEN für die Bindung zwischen ${a} und ${b} mit den gerundeten Werten der Formelsammlung und entscheide, ob sie polar ist.`,
							given: level === 1 ? [`EN(${a}) = ${fmt(EN[a], 1)}`, `EN(${b}) = ${fmt(EN[b], 1)}`] : [],
							hint: "ΔEN = größerer Wert − kleinerer Wert",
							answer: d,
							unit: "",
							digits: 1,
							steps: ["Größeren minus kleineren Wert.", `${fmt(Math.max(EN[a], EN[b]), 1)} − ${fmt(Math.min(EN[a], EN[b]), 1)}`, `<strong>ΔEN = ${fmt(d, 1)}</strong>: ${type}`],
							slips: [{ value: EN[a] + EN[b], hint: "Bilde die Differenz, nicht die Summe." }],
						});
					},
				},
				choicePool("polar-unpolar", "gleiche Atome: unpolar · verschiedene Atome: Paar verschoben, δ+ und δ−", [
					{ q: "Welches Molekül hat eine polare Bindung?", right: "HCl", wrong: ["H₂", "O₂"], why: "Chlor zieht stärker als Wasserstoff." },
					{ q: "Was gibt die Elektronegativität an?", right: "wie stark ein Atom das gemeinsame Elektronenpaar anzieht", wrong: ["wie viele Protonen ein Atom hat", "wie schwer ein Atom ist"], why: "Daher die Teilladungen." },
					{ q: "Welches Atom trägt im Wassermolekül die negative Teilladung?", right: "das Sauerstoffatom", wrong: ["ein Wasserstoffatom", "keines"], why: "Sauerstoff hat die höhere EN." },
				], [
					{ q: "Warum sind Kohlenwasserstoffe wie Methan unpolar?", right: "C und H haben fast gleiche Elektronegativität (ΔEN = 0,4).", wrong: ["Weil sie aus Ionen bestehen", "Weil sie Wasserstoffbrücken bilden"], why: "Unter 0,5 gilt die Bindung als unpolar." },
					{ q: "Welches Element hat die größte Elektronegativität?", right: "Fluor", wrong: ["Natrium", "Wasserstoff"], why: "Rechts oben im Periodensystem." },
					{ q: "Was zeigt das Zeichen δ+ an einem Atom?", right: "eine positive Teilladung, weil das Elektronenpaar vom Atom weg verschoben ist", wrong: ["ein vollständig abgegebenes Elektron", "ein Proton zu viel"], why: "Teilladungen sind kleiner als Ionenladungen." },
				]),
				choicePool("molekuele", "H₂, Cl₂, O₂ unpolar · HCl, H₂O, NH₃ polar", [
					{ q: "Wie viele gemeinsame Elektronenpaare hat das Sauerstoffmolekül O₂?", right: "zwei", wrong: ["eines", "drei"], why: "O=O: Doppelbindung." },
					{ q: "Warum bilden zwei Chloratome ein Molekül?", right: "Durch ein gemeinsames Elektronenpaar erreichen beide acht Außenelektronen.", wrong: ["Weil eines Elektronen abgibt", "Weil sie Metalle sind"], why: "Edelgasregel durch Teilen." },
					{ q: "Welche Bindung liegt in Ammoniak NH₃ vor?", right: "polare Elektronenpaarbindungen", wrong: ["Ionenbindungen", "Metallbindung"], why: "ΔEN(N–H) = 0,8." },
				], [
					{ q: "Welche Bindung erwartest du zwischen Natrium und Sauerstoff (ΔEN = 2,5)?", right: "eine Ionenbindung", wrong: ["eine unpolare Elektronenpaarbindung", "eine Metallbindung"], why: "Über 1,7: Ionenbindung (Faustregel)." },
					{ q: "Warum ist die Grenze ΔEN = 1,7 nur eine Faustregel?", right: "Die Übergänge zwischen polarer Bindung und Ionenbindung sind fließend.", wrong: ["Weil Elektronegativität nicht messbar ist", "Weil es keine Ionen gibt"], why: "HF ist trotz ΔEN = 1,8 ein Molekül." },
					{ q: "Schwefeldioxid SO₂: Welche Art Bindung liegt zwischen S und O vor?", right: "eine polare Elektronenpaarbindung (ΔEN = 0,8)", wrong: ["eine Ionenbindung", "eine Metallbindung"], why: "Zwei Nichtmetalle." },
				]),
			],
			done: "Du unterscheidest mithilfe der Elektronegativität polare und unpolare Elektronenpaarbindungen.",
		},
		{
			id: "wasser",
			title: "Wasser: ein besonderer Stoff",
			subtitle: "Begründe Eigenschaften des Wassers mit seinem Dipolcharakter.",
			section: "4.1",
			why: "Wasser löst Salz, steigt in Pflanzen nach oben und siedet erst bei 100 °C, obwohl seine Moleküle winzig sind. Hinter all dem steckt eine einzige Eigenschaft: Das Wassermolekül ist ein Dipol.",
			text: [
				"Im Wassermolekül H₂O ist das Sauerstoffatom über zwei polare Elektronenpaarbindungen mit zwei Wasserstoffatomen verbunden. Das Molekül ist <strong>gewinkelt</strong>. Darum fallen die Schwerpunkte der Teilladungen nicht zusammen: Die Seite des Sauerstoffs ist negativ (δ−), die Seite der Wasserstoffatome positiv (δ+). Das Molekül ist ein <strong>Dipol</strong>.",
				"<strong>Versuch</strong>: Hält man einen elektrisch geladenen Stab an einen dünnen Wasserstrahl, wird er abgelenkt, gleich ob der Stab positiv oder negativ geladen ist; die Moleküle drehen sich passend. Ein Strahl aus Heptan (unpolar) wird nicht abgelenkt. <strong>Hydratation</strong>: Gibt man Salz in Wasser, umlagern Wassermoleküle die Ionen: mit der δ−-Seite die Kationen, mit der δ+-Seite die Anionen. Die Ionen lösen sich aus dem Gitter: Salz löst sich.",
				"Zwischen Wassermolekülen bilden sich <strong>Wasserstoffbrücken</strong>: Ein δ+-Wasserstoffatom zieht das δ−-Sauerstoffatom eines Nachbarmoleküls an. Diese Kräfte erklären die hohe <strong>Siedetemperatur</strong> (100 °C, das ähnlich kleine Methan siedet bei −162 °C), die Oberflächenspannung und warum Eis eine lockere Struktur hat und auf Wasser schwimmt.",
			],
			example: "Ein Wasserstrahl läuft an einem negativ geladenen Kunststoffstab vorbei. Die Wassermoleküle drehen ihre δ+-Seite (die Wasserstoffatome) zum Stab und werden angezogen: Der Strahl biegt sich zum Stab. Bei einem positiven Stab drehen sie die δ−-Seite zum Stab; auch dann biegt sich der Strahl zum Stab hin.",
			rule: "Wasser ist ein Dipol: gewinkeltes Molekül mit δ− am Sauerstoff und δ+ an den Wasserstoffatomen. Folgen: Ablenkung im elektrischen Feld, Hydratation von Ionen (Salze lösen sich), Wasserstoffbrücken (hohe Siedetemperatur, Oberflächenspannung, Eis schwimmt).",
			formulas: [
				{ name: "Dipol Wasser", html: "δ− am O, δ+ an beiden H; gewinkelter Bau", quantities: "" },
				{ name: "Hydratation", html: "Kation ← δ−-Seite · Anion ← δ+-Seite", quantities: "" },
			],
			quiz: { q: "Warum wird ein Wasserstrahl von einem geladenen Stab abgelenkt, ein Heptanstrahl aber nicht?", right: "Wassermoleküle sind Dipole, Heptanmoleküle sind unpolar.", wrong: ["Wasser ist schwerer als Heptan.", "Heptan ist elektrisch geladen."], why: "Nur Dipole richten sich im Feld aus." },
			lab: waterLab,
			exercises: [
				choicePool("dipol", "gewinkelt · δ− am O · δ+ an H · Dipol", [
					{ q: "Warum ist das Wassermolekül ein Dipol?", right: "Es ist gewinkelt, und die O–H-Bindungen sind polar.", wrong: ["Weil es aus Ionen besteht", "Weil es linear gebaut ist"], why: "Die Teilladungen heben sich nicht auf." },
					{ q: "Welche Seite des Wassermoleküls ist negativ?", right: "die Seite des Sauerstoffatoms", wrong: ["die Seite der Wasserstoffatome", "keine"], why: "Sauerstoff hat die höhere EN." },
					{ q: "Was sind Wasserstoffbrücken?", right: "Anziehungen zwischen δ+-Wasserstoff und δ−-Sauerstoff benachbarter Moleküle", wrong: ["Bindungen innerhalb eines Moleküls", "Brücken aus reinem Wasserstoffgas"], why: "Sie wirken zwischen den Molekülen." },
				], [
					{ q: "Warum siedet Wasser bei 100 °C, Methan aber schon bei −162 °C?", right: "Wasserstoffbrücken halten die Wassermoleküle stark zusammen.", wrong: ["Wassermoleküle sind viel schwerer.", "Methan ist ein Salz."], why: "Methan ist unpolar." },
					{ q: "Warum schwimmt Eis auf Wasser?", right: "Wasserstoffbrücken ordnen die Moleküle im Eis locker an; Eis hat eine kleinere Dichte.", wrong: ["Weil Eis Luftblasen enthält", "Weil Eis wärmer ist"], why: "Eine Besonderheit des Wassers." },
					{ q: "Ein Strahl Tetrachlormethan (CCl₄) wird am geladenen Stab nicht abgelenkt, obwohl die C–Cl-Bindungen polar sind. Warum?", right: "Das Molekül ist symmetrisch gebaut; die Teilladungen heben sich auf.", wrong: ["Weil Chlor keine Elektronegativität hat", "Weil der Stab zu schwach ist"], why: "Polare Bindungen machen nur bei unsymmetrischem Bau einen Dipol." },
				]),
				choicePool("loesen", "Hydratation: Wasser umhüllt Ionen · Ähnliches löst sich in Ähnlichem", [
					{ q: "Was passiert, wenn sich Kochsalz in Wasser löst?", right: "Wassermoleküle umhüllen die Ionen und lösen sie aus dem Gitter.", wrong: ["Das Salz verschwindet.", "Die Ionen werden zu Atomen."], why: "Das heißt Hydratation." },
					{ q: "Mit welcher Seite lagern sich Wassermoleküle an ein Na⁺-Ion?", right: "mit der δ−-Seite (Sauerstoff)", wrong: ["mit der δ+-Seite (Wasserstoff)", "gar nicht"], why: "Gegensätzliche Ladungen ziehen sich an." },
					{ q: "Warum löst sich Öl nicht in Wasser?", right: "Ölmoleküle sind unpolar; Wasser ist polar.", wrong: ["Weil Öl schwerer ist", "Weil Öl ein Salz ist"], why: "Ähnliches löst sich in Ähnlichem." },
				], [
					{ q: "Warum leitet Salzwasser den Strom, reines Wasser kaum?", right: "Im Salzwasser gibt es bewegliche, hydratisierte Ionen.", wrong: ["Weil Salz ein Metall ist", "Weil reines Wasser Elektronen enthält"], why: "Ionen sind die Ladungsträger." },
					{ q: "Warum lässt sich ein Fettfleck nicht mit reinem Wasser auswaschen?", right: "Fett ist unpolar und löst sich nicht im polaren Wasser.", wrong: ["Weil Wasser zu kalt ist", "Weil Fett ein Salz ist"], why: "Dafür braucht man Tenside aus Spül- und Waschmitteln." },
					{ q: "Welcher Stoff löst sich am besten in Wasser?", right: "Kochsalz", wrong: ["Speiseöl", "Benzin"], why: "Ionen werden hydratisiert." },
				]),
				{
					id: "siedetemperaturen",
					make: (rng, level) => {
						if (level === 1) {
							const methane = -162;
							return numberTask(level, {
								prompt: `Wasser siedet bei 100 °C, das ähnlich kleine, unpolare Methan bei ${fmt(methane, 0)} °C. Um wie viele Kelvin siedet Wasser höher?`,
								given: ["Wasser: 100 °C", `Methan: ${fmt(methane, 0)} °C`],
								hint: "Unterschied = 100 °C − (Siedetemperatur Methan)",
								answer: 100 - methane,
								unit: "K",
								digits: 0,
								steps: ["Eine negative Zahl abziehen heißt addieren.", `100 − (${fmt(methane, 0)}) = 100 + 162`, `<strong>${100 - methane} K</strong>; Wasserstoffbrücken halten die Wassermoleküle zusammen`],
								slips: [{ value: 100 + methane, hint: "Minus mal minus: 100 − (−162) = 100 + 162." }],
							});
						}
						const m = rng.pick([50, 100, 250]);
						const v = m / 0.92;
						return numberTask(level, {
							prompt: `Wasser dehnt sich beim Gefrieren aus: ${m} g Wasser nehmen flüssig etwa ${m} cm³ ein, als Eis (Dichte 0,92 g/cm³) mehr. Wie viel cm³ nimmt das Eis ein?`,
							given: [`m = ${m} g`, "ρ(Eis) = 0,92 g/cm³"],
							hint: "",
							answer: v,
							unit: "cm³",
							digits: 0,
							steps: ["V = m : ρ", `${m} g : 0,92 g/cm³`, `<strong>${fmt(v, 0)} cm³</strong>; die lockere Anordnung durch Wasserstoffbrücken braucht mehr Platz`],
							slips: [{ value: m * 0.92, hint: "Teile die Masse durch die Dichte." }],
						});
					},
				},
			],
			done: "Du begründest Löslichkeit, Siedetemperatur und Ablenkung des Wassers mit seinem Dipolcharakter.",
		},
	],
);
