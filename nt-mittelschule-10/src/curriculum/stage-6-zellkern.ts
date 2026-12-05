import { fmt } from "../exercises/format";
import {
	CLONE_GUESSES,
	CLONE_STEPS,
	COPY_MODES,
	GENES,
	GENE_METHODS,
	MEIOSIS_STEPS,
	PHARMING_STEPS,
	SYNTHESIS_STEPS,
	TEMPLATE,
	ZOOM_LEVELS,
	codons,
	combinations,
	copyStrand,
	mrnaOf,
	translate,
} from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import { LAW_STATEMENTS, scenarioParams, scenarioReadouts, scenarioSolved } from "../lab/scenarios";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const meiosisLab: LabDefinition = {
	kind: "meiosis",
	title: "Meiose: Wie Keimzellen entstehen",
	intro: "Gehe Schritt für Schritt durch die Meiose einer Zelle mit zwei Chromosomenpaaren (violett: von der Mutter, orange: vom Vater). Stelle dann ein, wie viele Chromosomenpaare eine Zelle hat.",
	params: [slider("step", "Schritt der Meiose", 0, 4, 0, "", 1), slider("pairs", "Chromosomenpaare", 1, 23, 2, "", 1)],
	readouts: [
		{ key: "phase", label: "Schritt", emphasis: true, compute: (v) => MEIOSIS_STEPS[v.step] },
		{ key: "chromosomes", label: "Chromosomen pro Zelle (Mensch)", digits: 0, compute: (v) => (v.step >= 2 ? 23 : 46) },
		{ key: "combos", label: "verschiedene Keimzellen möglich", digits: 0, compute: (v) => combinations(v.pairs) },
	],
	goals: [
		goal("gametes", "Gehe bis zu den vier Zellen mit einfachem Chromosomensatz.", (v) => v.step === 4),
		goal("eight", "Finde die Zahl der Chromosomenpaare, bei der genau 8 verschiedene Keimzellen möglich sind.", (v) => v.pairs === 3),
		goal("human", "Zeige, wie viele verschiedene Keimzellen ein Mensch mit 23 Chromosomenpaaren bilden kann.", (v) => v.pairs === 23),
	],
};

const dnaLab: LabDefinition = {
	kind: "dna-replication",
	title: "DNA: Aufbau und Verdopplung",
	intro: "Zoome vom Chromosom bis zu den Basenpaaren. Dort öffnet sich die Doppelhelix, und an jeden alten Strang wird ein neuer Strang angebaut.",
	params: [
		select("zoom", "Ansicht", ZOOM_LEVELS),
		{ ...slider("copied", "angebaute Basen", 0, 8, 0, "", 1), showIf: (v) => v.zoom === 2 },
		{ ...select("mode", "Kopieren", COPY_MODES), showIf: (v) => v.zoom === 2 },
	],
	readouts: [
		{ key: "old", label: "alter Strang", compute: () => TEMPLATE.split("").join(" ") },
		{ key: "new", label: "neuer Strang", emphasis: true, compute: (v) => (v.zoom === 2 && v.copied > 0 ? copyStrand(v.copied, v.mode === 1).split("").join(" ") : "noch nicht angebaut") },
		{ key: "check", label: "Ergebnis", compute: (v) => {
			if (v.zoom !== 2) return "Zoome bis zu den Basenpaaren.";
			if (v.mode === 1 && v.copied >= 3) return "Mutation: An Stelle 3 steht T gegenüber G.";
			return v.copied === 8 ? "zwei gleiche DNA-Moleküle, je ein alter und ein neuer Strang" : "Verdopplung läuft";
		} },
	],
	goals: [
		goal("helix", "Zoome so weit, dass du die Doppelhelix siehst.", (v) => v.zoom === 1),
		goal("copy", "Verdopple den Abschnitt vollständig nach der Paarungsregel.", (v) => v.zoom === 2 && v.mode === 0 && v.copied === 8),
		goal("error", "Zeige, wie beim Kopieren eine Mutation entsteht.", (v) => v.zoom === 2 && v.mode === 1 && v.copied >= 3),
	],
};

const proteinLab: LabDefinition = {
	kind: "protein-synthesis",
	title: "Vom Gen zum Protein",
	intro: "Wähle ein Gen und verfolge, wie daraus ein Protein entsteht. Je drei Basen der mRNA (ein Codon) stehen für eine Aminosäure. Du kannst eine Base austauschen (Mutation).",
	params: [select("gene", "Gen", GENES.map((g) => g.name)), slider("step", "Schritt", 0, 3, 0, "", 1), select("mut", "Mutation", ["keine", "Basenaustausch an Stelle 4"])],
	readouts: [
		{ key: "phase", label: "Schritt", compute: (v) => SYNTHESIS_STEPS[v.step] },
		{ key: "mrna", label: "mRNA", compute: (v) => (v.step >= 1 ? codons(mrnaOf(v.gene, v.mut === 1)).join(" ") : "noch keine Abschrift") },
		{ key: "protein", label: "Aminosäurekette", emphasis: true, compute: (v) => (v.step === 3 ? translate(mrnaOf(v.gene, v.mut === 1)).join(" – ") : "noch kein Protein") },
	],
	goals: [
		goal("protein", "Lass aus Gen A das fertige Protein entstehen.", (v) => v.gene === 0 && v.step === 3 && v.mut === 0),
		goal("transcript", "Zeige die mRNA-Abschrift von Gen B.", (v) => v.gene === 1 && v.step >= 1),
		goal("mutation", "Zeige, wie ein Basenaustausch in Gen B eine andere Aminosäure einbaut.", (v) => v.gene === 1 && v.step === 3 && v.mut === 1),
	],
};

const geneTechLab: LabDefinition = {
	kind: "gene-tech",
	title: "Klonen und Gen Pharming",
	intro: "Wähle eine Methode und gehe die Schritte durch. Beim Klonen kannst du am Ende prüfen, wem das Lamm gleicht.",
	params: [
		select("method", "Methode", GENE_METHODS),
		{ ...slider("step", "Schritt", 0, 4, 0, "", 1), showIf: (v) => v.method > 0 },
		{ ...select("guess", "Deine Vermutung", CLONE_GUESSES), showIf: (v) => v.method === 1 && v.step === 4 },
	],
	readouts: [
		{ key: "now", label: "Schritt", emphasis: true, compute: (v) => (v.method === 1 ? CLONE_STEPS[v.step] : v.method === 2 ? PHARMING_STEPS[v.step] : "Wähle eine Methode.") },
		{ key: "verdict", label: "Vermutung", compute: (v) => (v.method !== 1 || v.step < 4 || !v.guess ? "–" : v.guess === 1 ? "Richtig: Die Erbinformation steckt im Zellkern." : "Noch nicht: Wo steckt die Erbinformation?") },
		{ key: "use", label: "Nutzen und Risiko", compute: (v) => (v.method === 1 ? "Nutzen: genetisch gleiche Tiere für Zucht und Forschung · Risiko: viele Fehlversuche, oft kranke Tiere" : v.method === 2 ? "Nutzen: Medikamente in großer Menge · Risiko: Tierschutz, Folgen für die Tiere schwer absehbar" : "–") },
	],
	goals: [
		goal("dolly", "Klone ein Schaf bis zur Geburt und finde heraus, wem das Lamm gleicht.", (v) => v.method === 1 && v.step === 4 && v.guess === 1),
		goal("nucleus", "Zeige beim Klonen den Schritt, in dem der fremde Zellkern in die Eizelle kommt.", (v) => v.method === 1 && v.step === 2),
		goal("pharming", "Führe Gen Pharming bis zur Milch mit dem Medikament durch.", (v) => v.method === 2 && v.step === 4),
	],
};

const lawLab: LabDefinition = {
	kind: "human-genetics",
	title: "Was erlaubt das Embryonenschutzgesetz?",
	intro: "Wähle eine Situation aus der Reproduktionsmedizin und entscheide, wie sie in Deutschland geregelt ist. Grundlage ist das Embryonenschutzgesetz.",
	params: scenarioParams(LAW_STATEMENTS, "Situation", "Deine Einschätzung"),
	readouts: scenarioReadouts(LAW_STATEMENTS),
	goals: [
		goal("ivf", "Ordne die künstliche Befruchtung richtig ein.", (v) => scenarioSolved(LAW_STATEMENTS, v, 1)),
		goal("pid", "Ordne die Präimplantationsdiagnostik richtig ein.", (v) => scenarioSolved(LAW_STATEMENTS, v, 3)),
		goal("clone", "Ordne das Klonen von Menschen richtig ein.", (v) => scenarioSolved(LAW_STATEMENTS, v, 4)),
	],
};

export const STAGE_ZELLKERN = makeStage(
	{
		id: "zellkern",
		stageNumber: 6,
		title: "Zellkern im Blickpunkt der Forschung",
		subtitle: "Meiose, DNA, Proteinbiosynthese, Gentechnik und Humangenetik",
		icon: "🧬",
		accent: "#be185d",
		badgeTitle: "Gen-Detektiv",
		lehrplanLabel: "NT M10 · 3.4 Zellkern im Blickpunkt der Forschung",
	},
	[
		{
			id: "meiose",
			title: "Meiose: Bildung der Keimzellen",
			subtitle: "Beschreibe die Bildung der Geschlechtszellen und erkläre die Kombination der Chromosomen als Ergebnis der Meiose.",
			section: "3.4",
			why: "Geschwister haben dieselben Eltern und sehen doch verschieden aus. Der Grund liegt in der Meiose: Sie mischt die Chromosomen von Mutter und Vater bei jeder Keimzelle neu.",
			text: [
				"Eine Körperzelle des Menschen hat <strong>46 Chromosomen</strong>, also 23 <strong>Paare</strong>: Von jedem Paar stammt ein Chromosom von der Mutter, eines vom Vater. Das nennt man den <strong>doppelten Chromosomensatz</strong>. Würden Ei- und Samenzelle je 46 Chromosomen mitbringen, hätte das Kind 92. Darum halbiert die <strong>Meiose</strong> (Reifeteilung) die Zahl: Keimzellen haben einen <strong>einfachen Chromosomensatz</strong> mit 23 Chromosomen. Bei der Befruchtung entstehen wieder 46.",
				"<ul><li>Zuerst wird jedes Chromosom <strong>verdoppelt</strong>: Es besteht dann aus zwei gleichen <strong>Chromatiden</strong>.</li><li><strong>1. Reifeteilung</strong>: Die beiden Partner jedes Paares legen sich nebeneinander und werden auf zwei Zellen verteilt. Welcher Partner in welche Zelle kommt, ist <strong>zufällig</strong>.</li><li><strong>2. Reifeteilung</strong>: Die Chromatiden jedes Chromosoms werden getrennt.</li><li>Ergebnis: <strong>vier Zellen</strong> mit je einem einfachen Chromosomensatz. Beim Mann werden daraus vier Spermien. Bei der Frau entsteht nur <strong>eine Eizelle</strong>; die drei anderen Zellen sind kleine Polkörperchen, die zugrunde gehen.</li></ul>",
				"Weil die Partner jedes Paares zufällig verteilt werden, gibt es bei n Paaren <strong>2ⁿ Kombinationen</strong>. Bei 2 Paaren sind es 4, bei 3 Paaren 8, beim Menschen mit 23 Paaren 2²³ ≈ 8,4 Millionen verschiedene Keimzellen, ohne weitere Mischvorgänge. Zusammen mit der Befruchtung erklärt das die große <strong>Vielfalt</strong> der Nachkommen.",
			],
			example: "Ein Tier hat 3 Chromosomenpaare (2n = 6). Nach der Meiose hat jede Keimzelle 3 Chromosomen. Von jedem Paar kommt zufällig das mütterliche oder das väterliche Chromosom hinein: 2 · 2 · 2 = 2³ = 8 verschiedene Keimzellen sind möglich.",
			rule: "Die Meiose bildet aus einer Zelle mit doppeltem Chromosomensatz (Mensch 46) vier Zellen mit einfachem Satz (23): beim Mann vier Spermien, bei der Frau eine Eizelle und drei Polkörperchen. 1. Reifeteilung: Partner der Paare trennen sich zufällig; 2. Reifeteilung: Chromatiden trennen sich. Bei n Paaren gibt es 2ⁿ Kombinationen; beim Menschen 2²³ ≈ 8,4 Millionen.",
			formulas: [
				{ name: "Kombinationen", html: "Anzahl = 2<sup>n</sup>", quantities: "n: Zahl der Chromosomenpaare" },
				{ name: "Chromosomensätze", html: "Körperzelle 2n = 46 · Keimzelle n = 23", quantities: "Mensch" },
			],
			quiz: { q: "Warum müssen Keimzellen einen einfachen Chromosomensatz haben?", right: "Damit nach der Befruchtung wieder 46 Chromosomen in der Zelle sind.", wrong: ["Damit sie schneller schwimmen können.", "Weil Keimzellen keine Erbinformation brauchen."], why: "23 + 23 = 46." },
			lab: meiosisLab,
			exercises: [
				{
					id: "kombinationen",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.int(2, 5);
							const c = combinations(n);
							return numberTask(level, {
								prompt: `Ein Lebewesen hat ${n} Chromosomenpaare. Wie viele verschiedene Keimzellen können durch die zufällige Verteilung in der Meiose entstehen?`,
								given: [`n = ${n}`],
								hint: "Anzahl = 2ⁿ",
								answer: c,
								unit: "",
								digits: 0,
								steps: ["Von jedem Paar kommt eines von zwei Chromosomen in die Keimzelle.", `2<sup>${n}</sup> = ${Array(n).fill("2").join(" · ")}`, `<strong>${c}</strong>`],
								slips: [{ value: 2 * n, hint: "Die Möglichkeiten werden multipliziert, nicht addiert: 2 · 2 · …" }],
							});
						}
						const body = rng.pick([8, 14, 46]);
						const n = body / 2;
						const c = combinations(n);
						return numberTask(level, {
							prompt: `Eine Körperzelle hat ${body} Chromosomen. Wie viele verschiedene Keimzellen sind durch die zufällige Verteilung der Paare möglich?`,
							given: [`2n = ${body}`],
							hint: "",
							answer: c,
							unit: "",
							digits: 0,
							steps: [`Paare: ${body} : 2 = ${n}`, `2<sup>${n}</sup>`, `<strong>${fmt(c, 0)}</strong>`],
							slips: [{ value: combinations(body), hint: "Rechne mit der Zahl der Paare, nicht der Chromosomen." }, { value: 2 * n, hint: "Die Möglichkeiten werden multipliziert: 2ⁿ." }],
						});
					},
				},
				choicePool("ablauf", "Verdopplung → 1. Reifeteilung (Paare) → 2. Reifeteilung (Chromatiden) → vier Zellen mit einfachem Satz", [
					{ q: "Wie viele Chromosomen hat eine Eizelle des Menschen?", right: "23", wrong: ["46", "92"], why: "Keimzellen haben einen einfachen Satz." },
					{ q: "Was wird in der 1. Reifeteilung getrennt?", right: "die Partner jedes Chromosomenpaares", wrong: ["die Chromatiden jedes Chromosoms", "der Zellkern von der Zellwand"], why: "Mütterliches und väterliches Chromosom gehen in verschiedene Zellen." },
					{ q: "Wie viele Zellen mit einfachem Chromosomensatz entstehen aus einer Zelle durch die Meiose?", right: "vier", wrong: ["zwei", "eine"], why: "Zwei Teilungen nacheinander. Bei der Frau wird nur eine davon zur Eizelle." },
				], [
					{ q: "Was unterscheidet die Meiose von der Zellteilung beim Wachstum (Mitose)?", right: "Die Meiose halbiert den Chromosomensatz, die Mitose behält ihn bei.", wrong: ["Die Mitose bildet Keimzellen.", "Bei der Meiose entstehen Zellen mit 92 Chromosomen."], why: "Nur Keimzellen brauchen den einfachen Satz." },
					{ q: "Warum sehen Geschwister verschieden aus, obwohl sie dieselben Eltern haben?", right: "Jede Keimzelle erhält eine andere, zufällige Mischung der Chromosomen.", wrong: ["Weil sie in verschiedenen Jahren geboren sind", "Weil nur ein Elternteil Erbinformation weitergibt"], why: "Millionen Kombinationen sind möglich." },
					{ q: "Was passiert, wenn in der Meiose ein Chromosomenpaar nicht getrennt wird?", right: "Eine Keimzelle hat ein Chromosom zu viel, z. B. kann Trisomie 21 entstehen.", wrong: ["Nichts, die Zelle repariert es immer.", "Die Keimzelle hat dann 92 Chromosomen."], why: "Fehlverteilung verändert die Chromosomenzahl." },
				]),
				choicePool("begriffe", "Chromosom · Chromatide · Paar · doppelter und einfacher Satz", [
					{ q: "Woher stammen die beiden Chromosomen eines Paares?", right: "eines von der Mutter, eines vom Vater", wrong: ["beide von der Mutter", "beide vom Vater"], why: "Darum heißen sie Paar." },
					{ q: "Was ist eine Chromatide?", right: "eine der beiden gleichen Hälften eines verdoppelten Chromosoms", wrong: ["eine Keimzelle", "ein Chromosomenpaar"], why: "Nach der Verdopplung besteht ein Chromosom aus zwei Chromatiden." },
					{ q: "Was bedeutet „doppelter Chromosomensatz“?", right: "Jedes Chromosom ist zweimal vorhanden.", wrong: ["Die Zelle hat zwei Zellkerne.", "Die Chromosomen sind doppelt so lang."], why: "Körperzellen haben Paare." },
				], [
					{ q: "Eine Hundezelle hat 78 Chromosomen. Wie viele hat eine Samenzelle des Hundes?", right: "39", wrong: ["78", "156"], why: "Die Meiose halbiert die Zahl." },
					{ q: "Warum sind die vier Zellen einer Meiose nicht gleich?", right: "Die Partner der Paare werden zufällig verteilt.", wrong: ["Weil jede Keimzelle andere Gene erfindet", "Weil die Zelle Chromosomen verliert"], why: "Zufall in der 1. Reifeteilung." },
					{ q: "Wie viele Chromosomen hat eine befruchtete Eizelle des Menschen?", right: "46", wrong: ["23", "69"], why: "23 aus der Eizelle plus 23 aus der Samenzelle." },
				]),
			],
			done: "Du beschreibst die Meiose und berechnest, wie viele Kombinationen der Chromosomen möglich sind.",
		},
		{
			id: "dna",
			title: "Die DNA: Aufbau und Verdopplung",
			subtitle: "Stelle den molekularen Aufbau der DNA mit Modellen dar und erkläre ihre identische Verdopplung.",
			section: "3.4",
			why: "In jedem Zellkern steckt eine Bauanleitung von etwa 2 m Länge, zusammengefaltet auf wenige Tausendstel Millimeter. Ihr Aufbau erklärt, wie sie sich vor jeder Zellteilung fehlerfrei kopieren kann.",
			text: [
				"Die Erbinformation liegt auf der <strong>DNA</strong> (Desoxyribonukleinsäure). Ein Chromosom besteht aus einem sehr langen, eng aufgewickelten DNA-Molekül. Die DNA ähnelt einer <strong>verdrehten Strickleiter</strong>, der <strong>Doppelhelix</strong>: Die beiden Holme bestehen abwechselnd aus Zucker und Phosphat, die Sprossen aus zwei <strong>Basen</strong>.",
				"Es gibt vier Basen: <strong>Adenin (A)</strong>, <strong>Thymin (T)</strong>, <strong>Guanin (G)</strong> und <strong>Cytosin (C)</strong>. Sie passen nur paarweise zusammen: <strong>A mit T</strong> und <strong>G mit C</strong> (<strong>Paarungsregel</strong>). Kennt man einen Strang, kennt man also auch den anderen. Die Reihenfolge der Basen ist die eigentliche Information, so wie die Reihenfolge der Buchstaben in einem Text.",
				"Vor jeder Zellteilung wird die DNA <strong>identisch verdoppelt</strong>: Die Doppelhelix öffnet sich wie ein Reißverschluss. An jeden alten Strang lagern sich nach der Paarungsregel passende neue Bausteine an. So entstehen zwei gleiche DNA-Moleküle, jedes aus einem alten und einem neuen Strang. Passiert dabei ein Fehler, entsteht eine <strong>Mutation</strong>; meist wird er von der Zelle repariert.",
			],
			example: "Ein Strang hat die Basenfolge A T G C C G T A. Nach der Paarungsregel lautet der Gegenstrang T A C G G C A T. Bei der Verdopplung entstehen zwei Doppelstränge: alter Strang mit neuem Gegenstrang und alter Gegenstrang mit neuem Strang. Beide sind gleich.",
			rule: "DNA: Doppelhelix aus zwei Strängen (Zucker und Phosphat); die Sprossen sind Basenpaare A–T und G–C. Die Basenfolge ist die Erbinformation. Identische Verdopplung: Die Helix öffnet sich, an jeden alten Strang wird ein passender neuer angebaut; Ergebnis: zwei gleiche DNA-Moleküle.",
			formulas: [
				{ name: "Paarungsregel", html: "A – T · G – C", quantities: "Adenin, Thymin, Guanin, Cytosin" },
				{ name: "Verdopplung", html: "1 DNA → 2 gleiche DNA, je 1 alter + 1 neuer Strang", quantities: "" },
			],
			quiz: { q: "Ein DNA-Strang lautet G A T C. Wie lautet der Gegenstrang?", right: "C T A G", wrong: ["G A T C", "A G C T"], why: "A paart mit T, G mit C." },
			lab: dnaLab,
			exercises: [
				choicePool("aufbau-dna", "Doppelhelix · Zucker und Phosphat · Basenpaare A–T, G–C", [
					{ q: "Welche Base paart in der DNA mit Adenin?", right: "Thymin", wrong: ["Guanin", "Cytosin"], why: "A–T und G–C." },
					{ q: "Womit vergleicht man die Form der DNA?", right: "mit einer verdrehten Strickleiter", wrong: ["mit einer Kugel", "mit einem geraden Stab"], why: "Doppelhelix." },
					{ q: "Was ist die eigentliche Erbinformation der DNA?", right: "die Reihenfolge der Basen", wrong: ["die Länge der Holme", "die Farbe der Chromosomen"], why: "Wie Buchstaben in einem Text." },
				], [
					{ q: "Ein DNA-Abschnitt enthält 30 % Adenin. Wie viel Thymin enthält er?", right: "30 %", wrong: ["70 %", "20 %"], why: "Jedes A hat ein T als Partner." },
					{ q: "Warum reicht es, einen Strang der DNA zu kennen?", right: "Der Gegenstrang folgt aus der Paarungsregel.", wrong: ["Weil der zweite Strang leer ist", "Weil beide Stränge gleich lauten"], why: "Die Stränge sind komplementär." },
					{ q: "Wo liegt die DNA in einer Zelle von Mensch oder Tier?", right: "vor allem im Zellkern, auf den Chromosomen", wrong: ["in der Zellmembran", "im Blutplasma"], why: "Der Zellkern ist die Steuerzentrale." },
				]),
				choicePool("verdopplung", "öffnen → passende Bausteine anlagern → zwei gleiche DNA", [
					{ q: "Was passiert zuerst bei der Verdopplung der DNA?", right: "Die Doppelhelix öffnet sich wie ein Reißverschluss.", wrong: ["Die DNA wird zerschnitten.", "Die Zelle teilt sich."], why: "Erst dann können neue Bausteine anlagern." },
					{ q: "Woraus besteht jedes neue DNA-Molekül nach der Verdopplung?", right: "aus einem alten und einem neuen Strang", wrong: ["aus zwei neuen Strängen", "aus zwei alten Strängen"], why: "Der alte Strang dient als Vorlage." },
					{ q: "Wann wird die DNA verdoppelt?", right: "vor jeder Zellteilung", wrong: ["nur bei der Befruchtung", "nur im Alter"], why: "Jede neue Zelle braucht die ganze Information." },
				], [
					{ q: "Warum heißt die Verdopplung „identisch“?", right: "Die Paarungsregel sorgt dafür, dass beide Kopien gleich sind.", wrong: ["Weil die DNA sich nicht verändert, egal was passiert", "Weil nur ein Strang kopiert wird"], why: "Jede Base hat genau einen Partner." },
					{ q: "Bei der Verdopplung wird an einer Stelle T statt C eingebaut. Was ist das?", right: "eine Mutation", wrong: ["eine Meiose", "eine Befruchtung"], why: "Eine veränderte Basenfolge." },
					{ q: "Warum entstehen trotz Milliarden kopierter Basen nur selten Mutationen?", right: "Die Zelle prüft und repariert die meisten Fehler.", wrong: ["Weil Fehler unmöglich sind", "Weil nur wenige Basen kopiert werden"], why: "Reparatursysteme sichern die Information." },
				]),
				{
					id: "basen",
					make: (rng, level) => {
						if (level === 1) {
							const total = rng.pick([100, 200, 400]);
							const a = rng.pick([20, 30]);
							const gPercent = 50 - a;
							const g = (total * gPercent) / 100;
							return numberTask(level, {
								prompt: `Ein DNA-Abschnitt hat ${total} Basen, davon sind ${a} % Adenin. Wie viele Guanin-Basen enthält er?`,
								given: [`${total} Basen`, `A: ${a} %`],
								hint: "A = T und G = C; A + T + G + C = 100 %",
								answer: g,
								unit: "Basen",
								digits: 0,
								steps: [`T = A = ${a} %; zusammen ${2 * a} %`, `G = C = (100 % − ${2 * a} %) : 2 = ${gPercent} %`, `<strong>${g} Guanin-Basen</strong>`],
								slips: [{ value: (total * (100 - a)) / 100, hint: "Ziehe auch das Thymin ab und teile den Rest auf G und C auf." }],
							});
						}
						// 3 billion base pairs = one chromosome set (germ cell); 6 billion = body cell with two sets.
						const pairs = rng.pick([3, 6]);
						const length = pairs * 1e9 * 0.34e-9;
						const cell = pairs === 3 ? "Eine Keimzelle des Menschen hat einen einfachen Chromosomensatz mit etwa 3 Milliarden Basenpaaren." : "Eine Körperzelle des Menschen hat zwei Chromosomensätze mit zusammen etwa 6 Milliarden Basenpaaren.";
						return numberTask(level, {
							prompt: `Ein Basenpaar ist in der Doppelhelix etwa 0,34 nm lang (1 nm = 0,000 000 001 m). ${cell} Wie lang wäre ihre DNA aneinandergereiht in Metern?`,
							given: ["0,34 nm pro Basenpaar", `${pairs} Milliarden Basenpaare`],
							hint: "",
							answer: length,
							unit: "m",
							digits: 2,
							steps: [`${pairs} · 10<sup>9</sup> · 0,34 · 10<sup>−9</sup> m`, `Die Zehnerpotenzen heben sich auf: ${pairs} · 0,34 m`, `<strong>${fmt(length, 2)} m</strong>, verpackt in einen Zellkern von wenigen Tausendstel Millimetern`],
							slips: [{ value: pairs * 34, hint: "0,34 nm, nicht 34 nm: achte auf das Komma." }],
						});
					},
				},
			],
			done: "Du beschreibst die DNA mit der Paarungsregel und erklärst ihre identische Verdopplung.",
		},
		{
			id: "proteinbiosynthese",
			title: "Vom Gen zum Merkmal: Proteinbiosynthese",
			subtitle: "Erkläre, wie aus der Erbinformation Proteine gebildet werden und was das für die Merkmale bedeutet.",
			section: "3.4",
			why: "Augenfarbe, Blutgruppe, Laktoseverträglichkeit: Merkmale entstehen, weil Zellen nach der Anleitung der Gene Proteine bauen. Eine einzige veränderte Base kann ein Merkmal verändern.",
			text: [
				"Ein <strong>Gen</strong> ist ein Abschnitt der DNA, der die Anleitung für ein <strong>Protein</strong> (Eiweiß) enthält. Proteine bestehen aus Ketten von <strong>Aminosäuren</strong>; es gibt 20 verschiedene. Sie arbeiten als Enzyme, Baustoffe, Hormone oder Transportstoffe und bestimmen so die <strong>Merkmale</strong> eines Lebewesens.",
				"<strong>1. Transkription</strong> (Abschrift): Im Zellkern wird von dem Gen eine Abschrift erstellt, die <strong>mRNA</strong> (Boten-RNA). Sie enthält statt Thymin die Base <strong>Uracil (U)</strong>. Die mRNA verlässt den Zellkern. <strong>2. Translation</strong> (Übersetzung): An den <strong>Ribosomen</strong> im Zellplasma wird die mRNA abgelesen. Je drei Basen bilden ein <strong>Codon</strong>, das für eine Aminosäure steht. Die Aminosäuren werden in der Reihenfolge der Codons verknüpft. Das Codon AUG ist das Startsignal, UAA ist ein Stoppsignal.",
				"Die Zuordnung von Codons zu Aminosäuren heißt <strong>genetischer Code</strong>; er ist bei fast allen Lebewesen gleich. Ändert eine <strong>Mutation</strong> eine Base, kann eine andere Aminosäure eingebaut werden. Das Protein kann dann anders oder gar nicht mehr arbeiten. Fehlt z. B. ein funktionierendes Enzym für den Farbstoff Melanin, entsteht <strong>Albinismus</strong>: helle Haut, helle Haare, empfindliche Augen.",
			],
			example: "Gen A hat die mRNA AUG UUU GGC UAA. Die Ribosomen lesen: AUG = Met (Start), UUU = Phe, GGC = Gly, UAA = Stopp. Das Protein lautet Met – Phe – Gly. Wird die vierte Base U gegen G getauscht, heißt das zweite Codon GUU = Val: Das Protein Met – Val – Gly hat eine andere Aminosäure.",
			rule: "Gen → (Transkription im Zellkern) → mRNA → (Translation am Ribosom) → Protein → Merkmal. Je drei Basen der mRNA (Codon) stehen für eine Aminosäure; in der mRNA steht U statt T. Eine Mutation kann eine Aminosäure und damit das Merkmal verändern.",
			formulas: [
				{ name: "Proteinbiosynthese", html: "DNA → mRNA → Aminosäurekette (Protein)", quantities: "Transkription, dann Translation" },
				{ name: "Codon", html: "3 Basen = 1 Aminosäure", quantities: "AUG: Start · UAA, UAG, UGA: Stopp" },
			],
			quiz: { q: "Wie viele Basen der mRNA stehen für eine Aminosäure?", right: "drei", wrong: ["eine", "zwei"], why: "Ein Codon hat drei Basen." },
			lab: proteinLab,
			exercises: [
				{
					id: "codons",
					make: (rng, level) => {
						if (level === 1) {
							const aminos = rng.int(3, 9) * 10;
							const bases = aminos * 3;
							return numberTask(level, {
								prompt: `Ein Protein besteht aus ${aminos} Aminosäuren. Wie viele Basen der mRNA werden dafür mindestens abgelesen (ohne Stoppcodon)?`,
								given: [`${aminos} Aminosäuren`],
								hint: "Basen = Aminosäuren · 3",
								answer: bases,
								unit: "Basen",
								digits: 0,
								steps: ["Je drei Basen bilden ein Codon für eine Aminosäure.", `${aminos} · 3`, `<strong>${bases} Basen</strong>`],
								slips: [{ value: aminos / 3, hint: "Jede Aminosäure braucht drei Basen: multiplizieren." }],
							});
						}
						const bases = rng.pick([153, 333, 450]);
						const aminos = bases / 3 - 1;
						return numberTask(level, {
							prompt: `Eine mRNA hat vom Startcodon bis einschließlich zum Stoppcodon ${bases} Basen. Das Stoppcodon steht für keine Aminosäure. Aus wie vielen Aminosäuren besteht das Protein?`,
							given: [`${bases} Basen mit Stoppcodon`],
							hint: "",
							answer: aminos,
							unit: "Aminosäuren",
							digits: 0,
							steps: [`Codons: ${bases} : 3 = ${bases / 3}`, `ohne Stoppcodon: ${bases / 3} − 1`, `<strong>${aminos} Aminosäuren</strong>`],
							slips: [{ value: bases / 3, hint: "Das Stoppcodon zählt nicht als Aminosäure." }],
						});
					},
				},
				choicePool("ablauf-protein", "Transkription im Kern · Translation am Ribosom · Codon = 3 Basen", [
					{ q: "Was entsteht bei der Transkription?", right: "eine mRNA-Abschrift eines Gens", wrong: ["ein fertiges Protein", "eine Kopie der ganzen DNA"], why: "Abgeschrieben wird nur ein Gen." },
					{ q: "Wo findet die Translation statt?", right: "an den Ribosomen im Zellplasma", wrong: ["im Zellkern", "in der Zellwand"], why: "Die mRNA wandert aus dem Kern zu den Ribosomen." },
					{ q: "Welche Base hat die mRNA statt Thymin?", right: "Uracil", wrong: ["Adenin", "Guanin"], why: "In der RNA steht U statt T." },
				], [
					{ q: "Warum braucht die Zelle eine mRNA, statt die DNA direkt abzulesen?", right: "Die DNA bleibt geschützt im Zellkern; die mRNA bringt die Anleitung zu den Ribosomen.", wrong: ["Weil die DNA keine Basen hat", "Weil Ribosomen im Zellkern liegen"], why: "Abschrift statt Original verschicken." },
					{ q: "Der genetische Code ist bei fast allen Lebewesen gleich. Was folgt für die Gentechnik?", right: "Ein menschliches Gen kann in einem Bakterium das gleiche Protein bilden.", wrong: ["Gene lassen sich nicht übertragen.", "Bakterien bilden dann menschliche Zellen."], why: "Die Übersetzung funktioniert überall gleich." },
					{ q: "Ein Codon ist durch eine Mutation zu einem Stoppcodon geworden. Was folgt?", right: "Das Protein bricht vorzeitig ab und arbeitet meist nicht.", wrong: ["Das Protein wird länger.", "Nichts, Stoppcodons werden überlesen."], why: "Die Translation endet am Stoppcodon." },
				]),
				choicePool("merkmal", "Gen → Protein → Merkmal", [
					{ q: "Wie hängen Gene und Merkmale zusammen?", right: "Gene enthalten die Anleitung für Proteine, die Merkmale ausbilden.", wrong: ["Gene sind die Merkmale selbst.", "Merkmale entstehen ohne Gene."], why: "Proteine sind die Werkzeuge der Zelle." },
					{ q: "Was ist ein Gen?", right: "ein DNA-Abschnitt mit der Anleitung für ein Protein", wrong: ["eine ganze Zelle", "ein Chromosomenpaar"], why: "Ein Chromosom trägt viele Gene." },
					{ q: "Was sind Proteine?", right: "Ketten aus Aminosäuren", wrong: ["Ketten aus Zuckern", "Ketten aus Fetten"], why: "20 verschiedene Aminosäuren gibt es." },
				], [
					{ q: "Warum haben Menschen mit Albinismus sehr helle Haut?", right: "Durch eine Mutation fehlt ein funktionierendes Enzym für den Farbstoff Melanin.", wrong: ["Weil sie zu wenig Sonne bekommen", "Weil ihre Hautzellen keinen Zellkern haben"], why: "Ein fehlendes Protein verändert das Merkmal." },
					{ q: "Eine Mutation tauscht eine Base, das Codon steht aber weiter für dieselbe Aminosäure. Was folgt?", right: "Das Protein bleibt gleich, das Merkmal ändert sich nicht.", wrong: ["Das Protein bricht ab.", "Das Merkmal ändert sich immer."], why: "Mehrere Codons stehen für dieselbe Aminosäure." },
					{ q: "Alle Zellen eines Menschen haben dieselben Gene. Warum sind Muskel- und Nervenzellen trotzdem verschieden?", right: "In jeder Zellart werden andere Gene abgelesen.", wrong: ["Weil sie verschiedene DNA haben", "Weil Nervenzellen keine Gene haben"], why: "Welche Proteine entstehen, entscheidet die Zelle." },
				]),
			],
			done: "Du erklärst Transkription und Translation und wie ein Gen über ein Protein ein Merkmal bestimmt.",
		},
		{
			id: "gentechnik",
			title: "Gentechnik: Klonen und Gen Pharming",
			subtitle: "Erläutere eine Methode der Reproduktions- und Gentechnik und bewerte ihre Chancen und Risiken.",
			section: "3.4",
			why: "1996 kam das Schaf Dolly zur Welt, das erste aus einer Körperzelle geklonte Säugetier. Heute geben Tiere Medikamente mit der Milch. Was ist möglich, was ist erlaubt, was ist sinnvoll?",
			text: [
				"<strong>Klonen</strong> heißt, ein Lebewesen mit derselben Erbinformation wie ein anderes zu erzeugen. Bei <strong>Pflanzen</strong> ist das alltäglich: Stecklinge und Gewebekulturen liefern genetisch gleiche Pflanzen. Bei <strong>Tieren</strong> gelang es 1996 mit dem Schaf <strong>Dolly</strong>: Man entnahm einer Eizelle den Zellkern und setzte den Zellkern einer Euterzelle eines anderen Schafs ein. Der Embryo wuchs in einer Leihmutter heran. Dolly hatte die Erbinformation der Zellkernspenderin, denn die Erbinformation liegt im Zellkern. Für Dolly brauchte man 277 Versuche.",
				"<strong>Gen Pharming</strong>: Ein menschliches Gen für ein Medikament wird zusammen mit einem Schalter, der nur in der Milchdrüse aktiv ist, in eine befruchtete Eizelle eines Nutztiers gebracht. Das <strong>transgene</strong> Tier bildet das Medikament in seiner Milch, aus der es gereinigt wird. So wird in Ziegen der Blutgerinnungshemmer Antithrombin hergestellt; die EU ließ das Medikament 2006 zu.",
				"<strong>Chancen</strong>: Medikamente in großer Menge, Erhalt seltener Tierrassen, Forschung an Krankheiten, Pflanzen mit höherem Ertrag. <strong>Risiken</strong>: Viele Embryonen sterben, geklonte Tiere sind oft krank; das Tierwohl ist gefährdet; die genetische Vielfalt sinkt; Folgen für Umwelt und Gesundheit sind nicht immer absehbar. Ob man eine Methode einsetzt, ist auch eine Frage von <strong>Werten</strong> (LB 1). Das Klonen von Menschen ist in Deutschland verboten.",
			],
			example: "Dolly hatte einen weißen Kopf, obwohl ihre Eizellspenderin und ihre Leihmutter einen schwarzen Kopf hatten. Die Euterzelle stammte von einem weißen Schaf. Das zeigt: Die Merkmale bestimmt die Erbinformation im Zellkern. Von 277 Versuchen führte einer zu einem lebenden Lamm, das sind etwa 0,4 %.",
			rule: "Klonen: Zellkern einer Körperzelle in eine entkernte Eizelle; der Klon hat die Erbinformation der Zellkernspenderin. Gen Pharming: Ein menschliches Gen wird in ein Tier gebracht, das ein Medikament in der Milch bildet. Chancen (Medikamente, Forschung) und Risiken (Tierwohl, Fehlversuche, Vielfalt) werden mit Werten abgewogen.",
			formulas: [
				{ name: "Klonen (Dolly)", html: "Körperzelle (Zellkern) + entkernte Eizelle → Embryo → Leihmutter → Klon", quantities: "" },
				{ name: "Gen Pharming", html: "menschliches Gen → befruchtete Eizelle → transgenes Tier → Medikament in der Milch", quantities: "" },
			],
			quiz: { q: "Wem glich das Klonschaf Dolly?", right: "der Zellkernspenderin", wrong: ["der Eizellspenderin", "der Leihmutter"], why: "Die Erbinformation liegt im Zellkern." },
			lab: geneTechLab,
			exercises: [
				choicePool("methoden", "Klonen: Zellkern in entkernte Eizelle · Gen Pharming: Gen ins Tier, Medikament in der Milch", [
					{ q: "Was ist ein Klon?", right: "ein Lebewesen mit derselben Erbinformation wie ein anderes", wrong: ["ein Lebewesen mit gemischter Erbinformation", "ein Tier ohne Zellkern"], why: "Genetisch gleiche Kopie." },
					{ q: "Welche Aufgabe hat die Leihmutter beim Klonen?", right: "Sie trägt den Embryo aus.", wrong: ["Sie liefert den Zellkern.", "Sie bestimmt das Aussehen des Klons."], why: "Ihre Erbinformation gibt sie nicht weiter." },
					{ q: "Was ist das Ziel von Gen Pharming?", right: "Tiere bilden ein Medikament, z. B. in ihrer Milch.", wrong: ["Tiere werden größer.", "Pflanzen werden geklont."], why: "Pharming von Pharmazie und Farming." },
				], [
					{ q: "Warum wird beim Gen Pharming ein Schalter für die Milchdrüse mit eingesetzt?", right: "Das Medikament soll nur in der Milch gebildet werden, wo man es leicht gewinnt.", wrong: ["Damit das Tier mehr Milch gibt", "Damit das Gen im Blut wirkt"], why: "Die Milch lässt sich täglich gewinnen." },
					{ q: "Wie klont man Pflanzen schon lange ohne Labor?", right: "mit Stecklingen", wrong: ["durch Bestäubung", "mit Samen aus zwei Sorten"], why: "Ein Steckling hat die Erbinformation der Mutterpflanze." },
					{ q: "Warum funktioniert ein menschliches Gen in einer Ziege?", right: "Der genetische Code ist bei Mensch und Tier gleich.", wrong: ["Weil Ziegen menschliche Zellen haben", "Weil das Gen sich selbst anpasst"], why: "Codons werden überall gleich übersetzt." },
				]),
				choicePool("chancen-risiken", "Chancen: Medikamente, Forschung · Risiken: Tierwohl, Fehlversuche, Vielfalt", [
					{ q: "Was ist eine Chance des Gen Pharming?", right: "Medikamente in großer Menge herstellen", wrong: ["Tiere werden dabei immer gesünder", "Es braucht keine Tiere"], why: "Ein Tier liefert viel Milch." },
					{ q: "Was ist ein Risiko beim Klonen von Tieren?", right: "Viele Versuche scheitern, Klone sind oft krank.", wrong: ["Klone sind immer gesünder.", "Klone haben keine Erbinformation."], why: "Dolly brauchte 277 Versuche." },
					{ q: "Warum kann Klonen die genetische Vielfalt verringern?", right: "Viele Tiere haben dieselbe Erbinformation.", wrong: ["Weil Klone mehr Gene haben", "Weil Klone sich nicht bewegen"], why: "Vielfalt schützt vor Krankheiten." },
				], [
					{ q: "Wie bewertest du Gen Pharming nachvollziehbar?", right: "Nutzen für Kranke und Belastung der Tiere benennen und nach eigenen Werten abwägen", wrong: ["Nur das Medikament zählt.", "Neue Technik ist immer schlecht."], why: "Bewerten heißt abwägen und Werte offenlegen." },
					{ q: "Eine Firma will das Lieblingshaustier einer Familie klonen. Was solltest du wissen?", right: "Der Klon hat dieselben Gene, wird aber durch Umwelt und Erfahrungen nicht dasselbe Tier.", wrong: ["Der Klon hat dieselben Erinnerungen.", "Der Klon ist sofort erwachsen."], why: "Gene bestimmen nicht alles." },
					{ q: "Warum ist das Klonen von Menschen in Deutschland verboten?", right: "Es verletzt die Menschenwürde und wäre mit großen Gesundheitsrisiken verbunden.", wrong: ["Weil es technisch längst Alltag ist", "Weil Klone keine Rechte hätten"], why: "Das Embryonenschutzgesetz verbietet es." },
				]),
				{
					id: "erfolgsquote",
					make: (rng, level) => {
						if (level === 1) {
							const [tries, ok] = rng.pick([[277, 1], [200, 2], [250, 3], [400, 5]] as const);
							const rate = (ok / tries) * 100;
							const who = tries === 277 ? "Für das Schaf Dolly wurden" : "Bei einem Klonversuch mit Rindern wurden (Modellwerte)";
							return numberTask(level, {
								prompt: `${who} ${tries} Eizellen mit fremdem Zellkern hergestellt; ${ok} davon ${ok > 1 ? "führten" : "führte"} zu einem lebenden Jungtier. Wie viel Prozent sind das?`,
								given: [`${tries} Versuche`, `${ok} Erfolg${ok > 1 ? "e" : ""}`],
								hint: "Prozentsatz = Erfolge : Versuche · 100",
								answer: rate,
								unit: "%",
								digits: 2,
								steps: ["Anteil der Erfolge berechnen.", `${ok} : ${tries} · 100`, `<strong>${fmt(rate, 2)} %</strong>`],
								slips: [{ value: tries / ok, hint: "Teile die Erfolge durch die Versuche, nicht umgekehrt." }],
							});
						}
						const litres = rng.pick([600, 800, 1000]);
						const grams = rng.pick([2, 3]);
						const total = litres * grams / 1000;
						return numberTask(level, {
							prompt: `Eine transgene Ziege gibt im Jahr ${litres} l Milch. Jeder Liter enthält ${grams} g des Medikaments. Wie viel Kilogramm Medikament liefert sie im Jahr?`,
							given: [`${litres} l Milch`, `${grams} g pro Liter`],
							hint: "",
							answer: total,
							unit: "kg",
							digits: 1,
							steps: [`${litres} l · ${grams} g/l = ${fmt(litres * grams, 0)} g`, `${fmt(litres * grams, 0)} g : 1000`, `<strong>${fmt(total, 1)} kg</strong> (Modellwerte)`],
							slips: [{ value: litres * grams, hint: "Rechne Gramm in Kilogramm um." }],
						});
					},
				},
			],
			done: "Du erläuterst Klonen und Gen Pharming und bewertest Chancen und Risiken nachvollziehbar.",
		},
		{
			id: "humangenetik",
			title: "Angewandte Humangenetik: Embryonenschutzgesetz",
			subtitle: "Stelle Grundlagen und Probleme der Reproduktionsmedizin dar und diskutiere sie unter rechtlichen und ethischen Gesichtspunkten.",
			section: "3.4",
			why: "Künstliche Befruchtung hilft vielen Paaren zu einem Kind. Gleichzeitig stellt sie schwere Fragen: Darf man Embryonen untersuchen und auswählen? Wer darf Mutter sein? Das Gesetz gibt Antworten, die man kennen und diskutieren sollte.",
			text: [
				"<strong>Reproduktionsmedizin</strong> hilft Paaren, die auf natürlichem Weg kein Kind bekommen. Bei der <strong>In-vitro-Fertilisation (IVF)</strong> werden Eizellen nach einer Hormonbehandlung entnommen, im Labor mit Samenzellen befruchtet und wenige Tage später als Embryo in die Gebärmutter eingesetzt. Seit der ersten IVF-Geburt 1978 sind weltweit Millionen Kinder so entstanden.",
				"In Deutschland regelt das <strong>Embryonenschutzgesetz</strong> (1990), was erlaubt ist. Erlaubt: IVF, wenn der Embryo der Frau eingesetzt wird, von der die Eizelle stammt. Verboten: die <strong>Eizellspende</strong>, die Mitwirkung an einer <strong>Leihmutterschaft</strong>, das <strong>Klonen</strong> von Menschen und Eingriffe in die <strong>Keimbahn</strong>. Die <strong>Präimplantationsdiagnostik (PID)</strong>, also die Untersuchung des Embryos vor dem Einsetzen auf eine schwere Erbkrankheit, ist grundsätzlich verboten. Seit 2011 darf eine <strong>Ethikkommission</strong> sie im Einzelfall erlauben, wenn ein hohes Risiko für eine schwerwiegende Erbkrankheit besteht.",
				"Hinter diesen Regeln stehen <strong>Werte</strong>, die sich widersprechen können: der Schutz des Embryos und der Menschenwürde, der Wunsch nach einem gesunden Kind, die Selbstbestimmung der Eltern, die Sorge vor einer Auswahl von Menschen nach Eigenschaften. Andere Länder entscheiden anders, etwa bei der Eizellspende. Gesetze sind ausgehandelte Werte und können sich ändern. In einer Diskussion trennst du die Fakten (was ist möglich, was ist erlaubt) von deinem begründeten Standpunkt (LB 1).",
			],
			example: "Ein Paar trägt das Risiko für eine schwere Erbkrankheit. Ist eine PID erlaubt? Fakten: Sie ist grundsätzlich verboten; eine Ethikkommission kann sie bei hohem Risiko für eine schwerwiegende Erbkrankheit erlauben. Werte: Schutz des Embryos gegen den Wunsch nach einem gesunden Kind. Standpunkt, z. B.: „Ich halte die PID in solchen Einzelfällen für vertretbar, weil …“, mit Begründung und Blick auf die Gegenargumente.",
			rule: "Reproduktionsmedizin: IVF befruchtet Eizellen im Labor. Embryonenschutzgesetz: IVF erlaubt; Eizellspende, Leihmutterschaft, Klonen und Keimbahneingriffe verboten; PID nur im Einzelfall mit Zustimmung einer Ethikkommission. Bewerten: Fakten und Werte trennen, eigenen Standpunkt begründen.",
			formulas: [
				{ name: "IVF", html: "Eizellen entnehmen → im Labor befruchten → Embryo einsetzen", quantities: "" },
				{ name: "Standpunkt", html: "Fakten (erlaubt, verboten) + Werte → begründete Meinung", quantities: "" },
			],
			quiz: { q: "Was ist nach dem Embryonenschutzgesetz in Deutschland verboten?", right: "die Eizellspende", wrong: ["die künstliche Befruchtung mit eigener Eizelle", "die Beratung zur Familienplanung"], why: "Eine fremde Eizelle darf nicht übertragen werden." },
			lab: lawLab,
			exercises: [
				choicePool("gesetz", "IVF erlaubt · Eizellspende, Leihmutterschaft, Klonen, Keimbahn verboten · PID im Einzelfall", [
					{ q: "Was ist eine In-vitro-Fertilisation?", right: "Befruchtung einer Eizelle im Labor", wrong: ["Untersuchung des Blutes", "Klonen eines Menschen"], why: "„in vitro“ heißt im Glas." },
					{ q: "Wie ist die Präimplantationsdiagnostik in Deutschland geregelt?", right: "grundsätzlich verboten, im Einzelfall mit Zustimmung einer Ethikkommission erlaubt", wrong: ["immer erlaubt", "ohne Ausnahme verboten"], why: "Seit 2011 gibt es Ausnahmen." },
					{ q: "Welches Gesetz regelt in Deutschland den Umgang mit Embryonen?", right: "das Embryonenschutzgesetz", wrong: ["das Gentechnikgesetz für Pflanzen", "das Tierschutzgesetz"], why: "Es gilt seit 1990." },
				], [
					{ q: "Warum verbietet das Gesetz Eingriffe in die Keimbahn?", right: "Die Änderung würde an alle Nachkommen weitergegeben, mit unabsehbaren Folgen.", wrong: ["Weil sie technisch unmöglich sind", "Weil sie nur bei Tieren wirken"], why: "Keimbahn heißt: vererbbar." },
					{ q: "Eine Frau möchte im Ausland eine Eizellspende nutzen. Was zeigt das Beispiel?", right: "Länder regeln dieselbe Frage unterschiedlich, weil sie Werte verschieden gewichten.", wrong: ["Im Ausland gelten keine Gesetze.", "Die Eizellspende ist überall verboten."], why: "Gesetze sind ausgehandelte Werte." },
					{ q: "Was ist das Problem einer Auswahl von Embryonen nach Eigenschaften?", right: "Es könnte zu einer Bewertung menschlichen Lebens nach erwünschten Merkmalen führen.", wrong: ["Es gibt kein Problem.", "Embryonen haben keine Eigenschaften."], why: "Darum ist die PID eng begrenzt." },
				]),
				choicePool("standpunkt", "Fakten trennen von Werten · Standpunkt begründen · Gegenargumente prüfen", [
					{ q: "Welche Aussage ist ein Werturteil?", right: "„Die PID sollte in allen Fällen erlaubt sein.“", wrong: ["„Die PID ist seit 2011 im Einzelfall erlaubt.“", "„Bei der IVF wird im Labor befruchtet.“"], why: "„sollte“ bewertet." },
					{ q: "Welcher Wert spricht für ein strenges Embryonenschutzgesetz?", right: "der Schutz des Embryos und der Menschenwürde", wrong: ["die Datenrate", "der Preis eines Tests"], why: "Das Gesetz schützt frühes menschliches Leben." },
					{ q: "Welcher Wert spricht für mehr Möglichkeiten der Reproduktionsmedizin?", right: "der Wunsch der Eltern nach einem gesunden Kind und ihre Selbstbestimmung", wrong: ["die Länge der DNA", "die Zahl der Chromosomen"], why: "Auch das sind ernsthafte Werte." },
				], [
					{ q: "Wie beziehst du in einer Diskussion über PID einen guten Standpunkt?", right: "Fakten nennen, die eigenen Werte offenlegen, begründen und Gegenargumente prüfen", wrong: ["nur die eigene Meinung wiederholen", "andere Meinungen lächerlich machen"], why: "So bleibt die Diskussion sachlich." },
					{ q: "Jemand sagt: „Leihmutterschaft ist in Deutschland erlaubt, wenn alle zustimmen.“ Wie reagierst du?", right: "Die Aussage ist fachlich falsch: Ärztinnen und Ärzte dürfen daran nicht mitwirken.", wrong: ["zustimmen, weil Zustimmung alles erlaubt", "Das ist eine Meinung, die man nicht prüfen kann."], why: "Rechtliche Fakten lassen sich nachlesen." },
					{ q: "Warum können Menschen mit denselben Fakten zur PID verschieden urteilen?", right: "Sie gewichten Schutz des Embryos und Wunsch der Eltern unterschiedlich.", wrong: ["Weil einer von beiden falsch rechnet", "Weil Gesetze nicht gelten"], why: "Werte bestimmen das Urteil." },
				]),
				{
					id: "ivf-rechnen",
					make: (rng, level) => {
						if (level === 1) {
							const [eggs, fertilized] = rng.pick([[8, 75], [10, 50], [12, 75], [12, 50]] as const);
							const embryos = (eggs * fertilized) / 100;
							return numberTask(level, {
								prompt: `Bei einer IVF werden ${eggs} Eizellen entnommen. Etwa ${fertilized} % davon werden im Labor befruchtet. Wie viele befruchtete Eizellen sind das?`,
								given: [`${eggs} Eizellen`, `${fertilized} % befruchtet`],
								hint: "Anzahl = Gesamtzahl · Prozentsatz : 100",
								answer: embryos,
								unit: "",
								digits: 0,
								steps: ["Prozentwert berechnen.", `${eggs} · ${fertilized} : 100`, `<strong>${fmt(embryos, 0)}</strong> befruchtete Eizellen (Modellwerte)`],
								slips: [{ value: eggs, hint: "Gesucht ist nur der befruchtete Anteil." }],
							});
						}
						const tries = rng.pick([200, 300, 500]);
						const births = tries * 0.3 * 0.8;
						return numberTask(level, {
							prompt: `Eine Klinik macht im Jahr ${tries} IVF-Versuche. Im Modell führen 30 % der Versuche zu einer Schwangerschaft und 80 % dieser Schwangerschaften zu einer Geburt. Wie viele Kinder werden geboren?`,
							given: [`${tries} Versuche`, "30 % schwanger", "davon 80 % Geburt"],
							hint: "",
							answer: births,
							unit: "Kinder",
							digits: 0,
							steps: [`Schwangerschaften: ${tries} · 0,3 = ${fmt(tries * 0.3, 0)}`, `${fmt(tries * 0.3, 0)} · 0,8`, `<strong>${fmt(births, 0)} Kinder</strong>; viele Versuche bleiben ohne Erfolg (Modellwerte)`],
							slips: [{ value: tries * 0.3, hint: "Von den Schwangerschaften führen nur 80 % zu einer Geburt." }],
						});
					},
				},
			],
			done: "Du stellst Regeln des Embryonenschutzgesetzes dar und begründest einen eigenen Standpunkt.",
		},
	],
);
