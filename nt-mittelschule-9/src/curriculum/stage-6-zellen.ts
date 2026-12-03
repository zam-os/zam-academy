import {
	CELL_PARTS,
	CELL_TYPES,
	CHILDREN,
	DISEASE_CASES,
	EGG_21,
	MITOSIS_PHASES,
	MOTHERS,
	MUTATION_TYPES,
	ORGANELLES,
	PLAN,
	SPERM,
	ZOOM_LEVELS,
	haemophiliaRisk,
	mitosisCounts,
	mutate,
	organelleRate,
} from "../lab/biology";
import { fmt } from "../exercises/format";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const cellLab: LabDefinition = {
	kind: "cells",
	title: "Pflanzenzelle und Tierzelle im Vergleich",
	intro: "Wähle eine Zelle und einen Bestandteil. Das Bild zeigt, ob die Zelle ihn hat und wo er liegt.",
	params: [select("cell", "Zelle", CELL_TYPES), select("part", "Bestandteil", CELL_PARTS.map((p) => p.name))],
	readouts: [
		{ key: "has", label: "Vorhanden?", emphasis: true, compute: (v) => (v.part ? (CELL_PARTS[v.part].has[v.cell] ? "ja" : "nein, fehlt in der " + CELL_TYPES[v.cell]) : "–") },
		{ key: "job", label: "Aufgabe", compute: (v) => CELL_PARTS[v.part].job },
		{ key: "both", label: "Gemeinsam?", compute: (v) => (!v.part ? "–" : CELL_PARTS[v.part].has[0] && CELL_PARTS[v.part].has[1] ? "in Pflanzen- und Tierzellen" : "nur in Pflanzenzellen") },
	],
	goals: [
		goal("power", "Finde in der Tierzelle die Kraftwerke der Zelle.", (v) => v.cell === 1 && v.part === 4),
		goal("wall", "Zeige: Die Tierzelle hat keine Zellwand.", (v) => v.cell === 1 && v.part === 5),
		goal("green", "Finde in der Pflanzenzelle den Ort der Fotosynthese.", (v) => v.cell === 0 && v.part === 7),
	],
};

const respirationLab: LabDefinition = {
	kind: "respiration",
	title: "Fotosynthese und Zellatmung in einer Blattzelle",
	intro: "Wähle ein Zellorganell und ändere die Lichtstärke. Die Balken zeigen, wie stark es arbeitet (Modellwerte).",
	params: [select("org", "Zellorganell", ORGANELLES), slider("light", "Licht", 0, 100, 50, "%", 10)],
	readouts: [
		{ key: "rate", label: "Arbeitet mit", unit: "%", digits: 0, emphasis: true, compute: (v) => organelleRate(v.org, v.light) },
		{ key: "process", label: "Vorgang", compute: (v) => ["–", "Fotosynthese: Zucker und Sauerstoff entstehen", "Zellatmung: Zucker und Sauerstoff werden verbraucht"][v.org] },
		{ key: "equation", label: "Wortgleichung", compute: (v) => ["–", "Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff", "Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser"][v.org] },
	],
	goals: [
		goal("night", "Zeige: Mitochondrien arbeiten auch im Dunkeln.", (v) => v.org === 2 && v.light === 0),
		goal("stop", "Zeige: Ohne Licht steht die Fotosynthese still.", (v) => v.org === 1 && v.light === 0),
		goal("sun", "Lass die Fotosynthese bei voller Sonne arbeiten.", (v) => v.org === 1 && v.light === 100),
	],
};

const mitosisLab: LabDefinition = {
	kind: "mitosis",
	title: "Die Phasen der Mitose",
	intro: "Schiebe die Zelle durch die Mitose. Die Modellzelle hat vier Chromosomen; menschliche Körperzellen haben 46.",
	params: [slider("phase", "Phase", 0, 5, 0, "")],
	readouts: [
		{ key: "name", label: "Phase", emphasis: true, compute: (v) => MITOSIS_PHASES[v.phase].name },
		{ key: "text", label: "Was geschieht", compute: (v) => MITOSIS_PHASES[v.phase].text },
		{ key: "cells", label: "Zellen", digits: 0, compute: (v) => mitosisCounts(v.phase).cells },
		{ key: "chromatids", label: "Chromatiden je Chromosom", digits: 0, compute: (v) => mitosisCounts(v.phase).chromatids },
	],
	goals: [
		goal("meta", "Zeige die Phase, in der die Chromosomen in der Mitte liegen.", (v) => v.phase === 2),
		goal("ana", "Zeige die Phase, in der die Chromatiden auseinandergezogen werden.", (v) => v.phase === 3),
		goal("done", "Beende die Mitose mit zwei erbgleichen Tochterzellen.", (v) => v.phase === 5),
	],
};

const sexLab: LabDefinition = {
	kind: "sex",
	title: "Mädchen oder Junge?",
	intro: "Jede Eizelle trägt ein X-Chromosom. Wähle das Spermium, das die Eizelle befruchtet, oder schau dir das Kreuzungsschema an.",
	params: [select("view", "Ansicht", ["eine Befruchtung", "Kreuzungsschema"]), { ...select("sperm", "Spermium", SPERM), showIf: (v) => v.view === 0 }],
	readouts: [
		{ key: "child", label: "Kind", emphasis: true, compute: (v) => (v.view === 1 ? "XX oder XY" : v.sperm === 1 ? "XX: Mädchen" : v.sperm === 2 ? "XY: Junge" : "–") },
		{ key: "share", label: "Wahrscheinlichkeit für einen Jungen", unit: "%", digits: 0, compute: () => 50 },
		{ key: "set", label: "Chromosomen", compute: (v) => (v.view === 1 ? "Frau 44 + XX, Mann 44 + XY; Keimzellen je 22 + X oder 22 + Y" : "Eizelle 22 + X, Spermium 22 + X oder 22 + Y") },
	],
	goals: [
		goal("girl", "Lass ein Mädchen entstehen.", (v) => v.view === 0 && v.sperm === 1),
		goal("boy", "Lass einen Jungen entstehen.", (v) => v.view === 0 && v.sperm === 2),
		goal("scheme", "Zeige im Kreuzungsschema, warum Jungen und Mädchen gleich wahrscheinlich sind.", (v) => v.view === 1),
	],
};

const zoomLab: LabDefinition = {
	kind: "zoom",
	title: "Vom Menschen zum Gen",
	intro: "Zoome schrittweise in den Körper hinein, bis du ein Gen siehst.",
	params: [slider("z", "Vergrößerung", 0, 5, 0, "")],
	readouts: [
		{ key: "level", label: "Ebene", emphasis: true, compute: (v) => ZOOM_LEVELS[v.z].name },
		{ key: "text", label: "Was du siehst", compute: (v) => ZOOM_LEVELS[v.z].text },
	],
	goals: [
		goal("nucleus", "Zeige, wo die 46 Chromosomen liegen.", (v) => v.z === 2),
		goal("dna", "Zeige die Doppelhelix.", (v) => v.z === 4),
		goal("gene", "Finde den Abschnitt mit der Information für ein Merkmal.", (v) => v.z === 5),
	],
};

const mutationLab: LabDefinition = {
	kind: "mutation",
	title: "Ein Bauplan wird verändert",
	intro: `Die DNA wird in Dreiergruppen gelesen. Im Modell ist das der Satz „${PLAN}“. Verändere einen Buchstaben und lies neu in Dreiergruppen.`,
	params: [select("type", "Veränderung", MUTATION_TYPES), slider("pos", "im Wort Nummer", 1, 7, 4, "")],
	readouts: [
		{ key: "text", label: "gelesen", emphasis: true, compute: (v) => mutate(v.type, v.pos).words.join(" ") },
		{ key: "changed", label: "veränderte Wörter", digits: 0, compute: (v) => mutate(v.type, v.pos).changed },
		{ key: "effect", label: "Folge", compute: (v) => {
			const c = mutate(v.type, v.pos).changed;
			return c === 0 ? "Bauplan unverändert" : c === 1 ? "ein Wort verändert: oft geringe Wirkung" : "Leseraster verschoben: alles danach ist verändert";
		} },
	],
	goals: [
		goal("swap", "Tausche einen Buchstaben aus: Nur ein Wort ändert sich.", (v) => v.type === 1),
		goal("shift", "Lass einen Buchstaben im ersten Wort weg: Alle Wörter ändern sich.", (v) => v.type === 2 && v.pos === 1),
		goal("late", "Füge einen Buchstaben im letzten Wort ein: Nur dieses Wort ändert sich.", (v) => v.type === 3 && v.pos === 7),
	],
};

const diseaseLab: LabDefinition = {
	kind: "genetic-disease",
	title: "Zwei genetisch bedingte Krankheiten",
	intro: "Untersuche, wie Trisomie 21 entsteht und wie die Bluterkrankheit weitergegeben wird.",
	params: [
		select("case", "Krankheit", DISEASE_CASES),
		{ ...select("egg", "Eizelle", EGG_21), showIf: (v) => v.case === 0 },
		{ ...select("mother", "Mutter", MOTHERS), showIf: (v) => v.case === 1 },
		{ ...select("child", "Kind", CHILDREN), showIf: (v) => v.case === 1 },
	],
	readouts: [
		{ key: "result", label: "Ergebnis", emphasis: true, compute: (v) => (v.case === 0 ? (v.egg ? "47 Chromosomen, dreimal Chromosom 21: Down-Syndrom" : "46 Chromosomen") : `Wahrscheinlichkeit, Bluter zu sein: ${haemophiliaRisk(v.mother, v.child)} %`) },
		{ key: "note", label: "Hinweis", compute: (v) => (v.case === 0 ? "Fehlverteilung bei der Keimzellenbildung; häufiger bei älteren Müttern" : v.mother && v.child === 1 ? "Die Tochter ist mit 50 % Überträgerin, aber nicht krank." : "Das Gen liegt auf dem X-Chromosom.") },
	],
	goals: [
		goal("trisomy", "Zeige, wie ein Kind mit Trisomie 21 entsteht.", (v) => v.case === 0 && v.egg === 1),
		goal("son", "Zeige das Risiko für den Sohn einer Überträgerin.", (v) => v.case === 1 && v.mother === 1 && v.child === 0),
		goal("daughter", "Zeige: Die Tochter einer Überträgerin und eines gesunden Vaters ist nicht krank.", (v) => v.case === 1 && v.mother === 1 && v.child === 1),
	],
};

export const STAGE_ZELLEN = makeStage(
	{
		id: "zellen",
		stageNumber: 6,
		title: "Zellen und Erbgut",
		subtitle: "Zellen, Zellatmung, Mitose, Geschlecht, Erbinformation und Mutation",
		icon: "🧬",
		accent: "#4d7c0f",
		badgeTitle: "Zellforscherin und Zellforscher",
		lehrplanLabel: "NT9 · 3.1 Zellen – Bausteine des Lebens",
	},
	[
		{
			id: "zellen",
			title: "Pflanzenzelle und Tierzelle",
			subtitle: "Erläutere Gemeinsamkeiten und Unterschiede pflanzlicher und tierischer Zellen.",
			section: "3.1",
			tracks: ["R"],
			why: "Ob Eiche, Katze oder du: Alle Lebewesen bestehen aus Zellen. Ihr Bau verrät, ob eine Zelle von einer Pflanze oder einem Tier stammt.",
			text: [
				"Die <strong>Zelle</strong> ist die kleinste Einheit des Lebens. Sie wächst, nimmt Stoffe auf, gibt Stoffe ab und vermehrt sich durch Teilung. Fast alle Zellen sind so klein, dass man ein Mikroskop braucht.",
				"<strong>Gemeinsam</strong> haben Pflanzen- und Tierzellen: die <strong>Zellmembran</strong> (Abgrenzung, regelt den Stoffaustausch), das <strong>Zellplasma</strong> (Ort vieler Stoffwechselvorgänge), den <strong>Zellkern</strong> (Erbgut, Steuerung) und die <strong>Mitochondrien</strong> (Kraftwerke: Energie aus Zucker).",
				"<strong>Nur Pflanzenzellen</strong> haben eine feste <strong>Zellwand</strong> (Form und Halt), einen großen <strong>Zellsaftraum</strong> (Speicher, macht die Zelle prall) und <strong>Blattgrünkörner</strong> (Chloroplasten), in denen die Fotosynthese abläuft. Darum können Pflanzen ihre Nahrung selbst herstellen, Tiere nicht.",
			],
			example: "Unter dem Mikroskop zeigen Zellen eines Wasserpestblatts eckige Umrisse (Zellwand) und viele grüne Körnchen (Blattgrünkörner). Zellen der Mundschleimhaut sind rund, ohne Zellwand und ohne grüne Körnchen; nach Anfärben erkennt man den Zellkern.",
			rule: "Pflanzen- und Tierzellen haben Zellmembran, Zellplasma, Zellkern und Mitochondrien. Nur Pflanzenzellen haben Zellwand, Zellsaftraum und Blattgrünkörner.",
			formulas: [
				{ name: "Beide Zellen", html: "Zellmembran · Zellplasma · Zellkern · Mitochondrien", quantities: "Abgrenzung · Stoffwechsel · Steuerung · Energie" },
				{ name: "Nur Pflanzenzelle", html: "Zellwand · Zellsaftraum · Blattgrünkörner", quantities: "Halt · Speicher · Fotosynthese" },
			],
			quiz: { q: "Welcher Bestandteil fehlt der Tierzelle?", right: "die Zellwand", wrong: ["der Zellkern", "die Zellmembran"], why: "Tierzellen werden nur von der Zellmembran begrenzt." },
			lab: cellLab,
			exercises: [
				choicePool("bestandteile", "Membran, Plasma, Kern, Mitochondrien: beide. Wand, Zellsaftraum, Blattgrün: nur Pflanzen.", [
					{ q: "Wo liegt das Erbgut der Zelle?", right: "im Zellkern", wrong: ["in der Zellwand", "im Zellsaftraum"], why: "Der Zellkern steuert die Zelle." },
					{ q: "Was gibt der Pflanzenzelle Form und Halt?", right: "die Zellwand", wrong: ["die Mitochondrien", "das Zellplasma"], why: "Sie besteht aus Cellulose." },
					{ q: "Wo findet die Fotosynthese statt?", right: "in den Blattgrünkörnern", wrong: ["im Zellkern", "in der Zellmembran"], why: "Sie enthalten den grünen Farbstoff." },
				], [
					{ q: "Warum haben auch Pflanzenzellen Mitochondrien?", right: "Auch sie brauchen Energie aus Zucker, Tag und Nacht.", wrong: ["Weil sie damit Licht einfangen", "Das stimmt nicht, nur Tiere haben welche."], why: "Zellatmung braucht jede lebende Zelle." },
					{ q: "Eine Zelle hat Zellkern und Zellwand, aber keine Blattgrünkörner. Was kann sie sein?", right: "eine Pflanzenzelle aus der Wurzel", wrong: ["eine Tierzelle", "eine Muskelzelle"], why: "Die Zellwand zeigt die Pflanze; im Dunkeln braucht die Wurzel kein Blattgrün." },
					{ q: "Warum werden Salatblätter schlaff, wenn sie lange liegen?", right: "Die Zellsafträume verlieren Wasser, die Zellen werden weniger prall.", wrong: ["Weil die Zellwände schmelzen", "Weil die Zellkerne verschwinden"], why: "Der Zellsaftraum hält die Zelle prall." },
				]),
				choicePool("vergleich-zelle", "Gemeinsamkeiten und Unterschiede", [
					{ q: "Was haben Pflanzen- und Tierzellen gemeinsam?", right: "Zellmembran, Zellplasma, Zellkern und Mitochondrien", wrong: ["Zellwand und Blattgrünkörner", "nur den Zellsaftraum"], why: "Das sind die Grundbausteine jeder solchen Zelle." },
					{ q: "Welcher Bestandteil regelt, welche Stoffe in die Zelle gelangen?", right: "die Zellmembran", wrong: ["der Zellsaftraum", "das Blattgrünkorn"], why: "Sie umgibt das Zellplasma." },
					{ q: "Welche Zellen sind meist eckig?", right: "Pflanzenzellen", wrong: ["Tierzellen", "rote Blutzellen"], why: "Die feste Zellwand gibt die Form." },
				], [
					{ q: "Warum können Tiere ihre Nahrung nicht selbst herstellen?", right: "Ihren Zellen fehlen Blattgrünkörner für die Fotosynthese.", wrong: ["Weil ihnen der Zellkern fehlt", "Weil sie keine Mitochondrien haben"], why: "Sie fressen Pflanzen oder andere Tiere." },
					{ q: "Warum sind Zellen die Grundbaueinheiten der Lebewesen?", right: "Alle Lebewesen bestehen aus Zellen, und in ihnen laufen alle Lebensvorgänge ab.", wrong: ["Weil nur Tiere Zellen haben", "Weil Zellen nie wachsen"], why: "Neue Zellen entstehen nur aus Zellen." },
					{ q: "Woran erkennst du unter dem Mikroskop eine Mundschleimhautzelle?", right: "rund, ohne Zellwand und ohne grüne Körnchen", wrong: ["eckig mit vielen Blattgrünkörnern", "mit großem Zellsaftraum"], why: "Sie ist eine Tierzelle." },
				]),
				{
					id: "mikroskop",
					make: (rng, level) => {
						if (level === 1) {
							const ocular = rng.pick([10, 15]);
							const objective = rng.pick([4, 10, 40]);
							return numberTask(level, {
								prompt: `Ein Mikroskop hat ein Okular mit ${ocular}-facher und ein Objektiv mit ${objective}-facher Vergrößerung. Wie stark vergrößert es insgesamt?`,
								given: [`Okular ${ocular} ×`, `Objektiv ${objective} ×`],
								hint: "Gesamtvergrößerung = Okular · Objektiv",
								answer: ocular * objective,
								unit: "",
								digits: 0,
								label: "Vergrößerung",
								steps: ["Die Vergrößerungen werden multipliziert.", `${ocular} · ${objective}`, `<strong>${ocular * objective}-fach</strong>`],
								slips: [{ value: ocular + objective, hint: "Die Vergrößerungen werden multipliziert, nicht addiert." }],
							});
						}
						const size = rng.pick([20, 25, 50]);
						const mag = rng.pick([100, 400]);
						return numberTask(level, {
							prompt: `Eine Zwiebelzelle erscheint bei ${mag}-facher Vergrößerung ${fmtMm((size * mag) / 1000)} lang. Wie lang ist sie in Wirklichkeit, in Mikrometern (1 mm = 1000 µm)?`,
							given: [`Bild: ${fmtMm((size * mag) / 1000)}`, `${mag}-fach`],
							hint: "",
							answer: size,
							unit: "µm",
							digits: 0,
							steps: [`Bildgröße in µm: ${fmtMm((size * mag) / 1000)} = ${size * mag} µm`, `${size * mag} µm : ${mag}`, `<strong>${size} µm</strong>`],
						});
					},
				},
			],
			done: "Du vergleichst Pflanzen- und Tierzellen und nennst die Aufgaben ihrer Bestandteile.",
		},
		{
			id: "zellatmung",
			title: "Zellatmung in den Mitochondrien",
			subtitle: "Beschreibe die Zellatmung als Umkehrung der Fotosynthese.",
			section: "3.1",
			tracks: ["M"],
			why: "Ob du rennst, denkst oder schläfst: Deine Zellen brauchen ständig Energie. Sie holen sie aus Zucker, mit dem Sauerstoff, den du einatmest.",
			text: [
				"In den <strong>Mitochondrien</strong> wird Glucose mit Sauerstoff zu Kohlenstoffdioxid und Wasser abgebaut. Dabei wird Energie frei: die <strong>Zellatmung</strong>. Wortgleichung: Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser (+ Energie). Symbolschreibweise: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O.",
				"Die Zellatmung ist die <strong>Umkehrung der Fotosynthese</strong>: In den Blattgrünkörnern bauen Pflanzen mit Lichtenergie aus Kohlenstoffdioxid und Wasser Glucose und Sauerstoff auf (6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂). Fotosynthese braucht Licht; Zellatmung läuft in allen lebenden Zellen Tag und Nacht, auch in Pflanzen.",
				"<strong>Energietransport und -speicherung im Körper</strong>: Das Blut bringt Glucose aus dem Darm und Sauerstoff aus der Lunge zu allen Zellen und nimmt Kohlenstoffdioxid mit zurück. In der Zelle wird die frei werdende Energie in einem Energieträgermolekül (ATP) zwischengespeichert und dorthin gebracht, wo sie gebraucht wird, z. B. in die Muskeln. Vorrat legt der Körper als <strong>Glykogen</strong> (in Leber und Muskeln) und als <strong>Fett</strong> an.",
			],
			example: "Ein Glucosemolekül braucht 6 Sauerstoffmoleküle und liefert 6 Kohlenstoffdioxid- und 6 Wassermoleküle. Für 3 Glucosemoleküle braucht die Zelle also 3 · 6 = 18 Sauerstoffmoleküle. Bei Anstrengung atmest du schneller, weil die Muskeln mehr Sauerstoff verbrauchen und mehr Kohlenstoffdioxid abgeben.",
			rule: "Zellatmung in den Mitochondrien: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Energie. Sie ist die Umkehrung der Fotosynthese und läuft in allen lebenden Zellen. Gespeichert wird Energie als Glykogen und Fett.",
			formulas: [
				{ name: "Zellatmung", html: "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + Energie", quantities: "in den Mitochondrien, Tag und Nacht" },
				{ name: "Fotosynthese", html: "6 CO₂ + 6 H₂O + Lichtenergie → C₆H₁₂O₆ + 6 O₂", quantities: "in den Blattgrünkörnern, nur bei Licht" },
			],
			quiz: { q: "Was entsteht bei der Zellatmung?", right: "Kohlenstoffdioxid, Wasser und nutzbare Energie", wrong: ["Glucose und Sauerstoff", "Stärke und Licht"], why: "Das sind die Ausgangsstoffe der Fotosynthese." },
			lab: respirationLab,
			exercises: [
				{
					id: "molekuele",
					make: (rng, level) => {
						const n = rng.int(2, 8);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Eine Muskelzelle baut ${n} Glucosemoleküle vollständig ab. Wie viele Sauerstoffmoleküle braucht sie?`,
								given: [`${n} C₆H₁₂O₆`, "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"],
								hint: "Je Glucosemolekül 6 Sauerstoffmoleküle.",
								answer: 6 * n,
								unit: "",
								digits: 0,
								label: "O₂",
								steps: ["Aus der Gleichung: 1 Glucose braucht 6 O₂.", `${n} · 6`, `<strong>${6 * n}</strong>`],
								slips: [{ value: n, hint: "Jedes Glucosemolekül braucht sechs Sauerstoffmoleküle." }],
							});
						}
						return numberTask(level, {
							prompt: `Bei der Zellatmung sind ${6 * n} Kohlenstoffdioxidmoleküle entstanden. Wie viele Glucosemoleküle wurden abgebaut?`,
							given: [`${6 * n} CO₂`],
							hint: "",
							answer: n,
							unit: "",
							digits: 0,
							label: "Glucose",
							steps: ["Aus 1 Glucose entstehen 6 CO₂.", `${6 * n} : 6`, `<strong>${n}</strong>`],
							slips: [{ value: 36 * n, hint: "Teile durch 6, statt mit 6 zu multiplizieren." }],
						});
					},
				},
				choicePool("umkehrung", "Zellatmung ist die Umkehrung der Fotosynthese.", [
					{ q: "Wo findet die Zellatmung statt?", right: "in den Mitochondrien", wrong: ["in den Blattgrünkörnern", "in der Zellwand"], why: "Sie sind die Kraftwerke der Zelle." },
					{ q: "Welcher Stoff wird bei der Zellatmung verbraucht?", right: "Sauerstoff", wrong: ["Kohlenstoffdioxid", "Licht"], why: "Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser." },
					{ q: "Welcher Vorgang braucht Licht?", right: "die Fotosynthese", wrong: ["die Zellatmung", "beide gleich"], why: "Zellatmung läuft auch nachts." },
				], [
					{ q: "Warum geben Pflanzen nachts Kohlenstoffdioxid ab?", right: "Ihre Zellatmung läuft weiter, die Fotosynthese ruht.", wrong: ["Weil sie nachts Fotosynthese betreiben", "Weil sie nachts keine Zellen haben"], why: "Ohne Licht überwiegt die Zellatmung." },
					{ q: "Warum heißt die Zellatmung die Umkehrung der Fotosynthese?", right: "Ausgangsstoffe und Produkte sind vertauscht.", wrong: ["Weil sie rückwärts in der Zeit läuft", "Weil beide nur in Tieren ablaufen"], why: "Was die eine aufbaut, baut die andere ab." },
					{ q: "Warum ist die Luft, die du ausatmest, reicher an Kohlenstoffdioxid?", right: "Deine Zellen bilden es bei der Zellatmung.", wrong: ["Weil die Lunge es aus Wasser herstellt", "Weil du es einatmest und speicherst"], why: "Das Blut bringt es zur Lunge." },
				]),
				choicePool("energiespeicher", "Blut transportiert, ATP überträgt, Glykogen und Fett speichern.", [
					{ q: "Wie gelangt Glucose zu den Muskelzellen?", right: "mit dem Blut", wrong: ["über die Nerven", "durch die Haut"], why: "Das Blut verteilt Nährstoffe und Sauerstoff." },
					{ q: "In welcher Form speichert der Körper Zucker in Leber und Muskeln?", right: "als Glykogen", wrong: ["als Cellulose", "als Ethanol"], why: "Glykogen ist ein Vielfachzucker aus Glucose." },
					{ q: "Welcher Speicher hält am meisten Energie auf Vorrat?", right: "das Fettgewebe", wrong: ["das Blut", "die Knochen"], why: "Fett speichert viel Energie auf wenig Raum." },
				], [
					{ q: "Warum atmest du beim Sprint schneller?", right: "Die Muskeln brauchen mehr Sauerstoff für die Zellatmung.", wrong: ["Weil der Körper Sauerstoff speichert", "Weil Laufen Kohlenstoffdioxid verbraucht"], why: "Und sie geben mehr Kohlenstoffdioxid ab." },
					{ q: "Wozu dient ATP in der Zelle?", right: "Es überträgt die Energie aus der Zellatmung dorthin, wo sie gebraucht wird.", wrong: ["Es ist ein Speicher für Erbgut.", "Es transportiert Sauerstoff im Blut."], why: "Ein Energieträger für kurze Wege." },
					{ q: "Was geschieht mit Glucose, die der Körper gerade nicht braucht?", right: "Sie wird als Glykogen oder Fett gespeichert.", wrong: ["Sie wird sofort ausgeatmet.", "Sie wird zu Eiweiß."], why: "So hat der Körper Vorrat für später." },
				]),
			],
			done: "Du beschreibst die Zellatmung in Wort- und Symbolschreibweise und vergleichst sie mit der Fotosynthese.",
		},
		{
			id: "mitose",
			title: "Die Mitose",
			subtitle: "Beschreibe die Stadien der Mitose und ihre Bedeutung für Vermehrung und Wachstum.",
			section: "3.1",
			tracks: ["M"],
			why: "Aus einer befruchteten Eizelle werden Billionen Zellen, und eine Schürfwunde heilt in Tagen. Möglich macht das eine Zellteilung, die das Erbgut genau verteilt.",
			text: [
				"Bei der <strong>Mitose</strong> teilt sich eine Zelle in zwei <strong>genetisch identische</strong> Tochterzellen. Jede bekommt den vollständigen Chromosomensatz, beim Menschen 46 Chromosomen. So wachsen Lebewesen, Wunden heilen, und Einzeller vermehren sich.",
				"Vorher, in der <strong>Interphase</strong>, wird jedes Chromosom verdoppelt: Es besteht dann aus zwei gleichen <strong>Chromatiden</strong>. <strong>Prophase</strong>: Die Chromosomen verdichten sich, die Kernhülle löst sich auf, Spindelfasern bilden sich. <strong>Metaphase</strong>: Die Chromosomen ordnen sich in der Zellmitte an.",
				"<strong>Anaphase</strong>: Die Spindelfasern ziehen die Chromatiden jedes Chromosoms zu den entgegengesetzten Polen. <strong>Telophase</strong>: Neue Kernhüllen bilden sich, die Zelle schnürt sich durch. Es entstehen zwei Zellen mit gleichem Erbgut wie die Mutterzelle.",
			],
			example: "Eine Hautzelle mit 46 Chromosomen verdoppelt in der Interphase ihre Chromosomen auf je zwei Chromatiden. In der Anaphase wird je eine Chromatide zu jedem Pol gezogen. Jede Tochterzelle hat danach wieder 46 Chromosomen. Nach drei Teilungen sind aus einer Zelle 2 · 2 · 2 = 8 Zellen geworden.",
			rule: "Mitose: Interphase (Verdopplung) → Prophase → Metaphase (Mitte) → Anaphase (Trennung) → Telophase. Es entstehen zwei erbgleiche Tochterzellen mit vollständigem Chromosomensatz: Grundlage von Wachstum und ungeschlechtlicher Vermehrung.",
			formulas: [
				{ name: "Phasen", html: "Prophase → Metaphase → Anaphase → Telophase", quantities: "vorher Interphase: Chromosomen verdoppeln sich" },
				{ name: "Zellzahl", html: "nach n Teilungen: 2<sup>n</sup> Zellen", quantities: "jede mit 46 Chromosomen (Mensch)" },
			],
			quiz: { q: "Wie viele Chromosomen hat jede Tochterzelle nach der Mitose einer menschlichen Hautzelle?", right: "46", wrong: ["23", "92"], why: "Mitose erhält den vollständigen Chromosomensatz." },
			lab: mitosisLab,
			exercises: [
				choicePool("phasen", "Pro, Meta, Ana, Telo", [
					{ q: "In welcher Phase liegen die Chromosomen in der Zellmitte?", right: "Metaphase", wrong: ["Prophase", "Telophase"], why: "Meta: in der Mitte." },
					{ q: "In welcher Phase werden die Chromatiden getrennt?", right: "Anaphase", wrong: ["Metaphase", "Interphase"], why: "Ana: auseinander." },
					{ q: "Wann wird das Erbgut verdoppelt?", right: "in der Interphase vor der Mitose", wrong: ["in der Telophase", "gar nicht"], why: "Sonst hätten die Tochterzellen nur halb so viel." },
				], [
					{ q: "Was würde passieren, wenn sich die Chromosomen vorher nicht verdoppelten?", right: "Jede Tochterzelle bekäme nur die Hälfte des Erbguts.", wrong: ["Die Zellen wären doppelt so groß.", "Nichts, die Mitose liefe gleich ab."], why: "Die Verdopplung sichert gleiches Erbgut." },
					{ q: "Warum heilt eine Wunde, ohne dass sich das Erbgut der Haut ändert?", right: "Neue Zellen entstehen durch Mitose und sind erbgleich.", wrong: ["Weil die Haut ihr Erbgut verliert", "Weil Blutzellen zu Hautzellen werden"], why: "Mitose kopiert das Erbgut genau." },
					{ q: "Welche Reihenfolge ist richtig?", right: "Prophase, Metaphase, Anaphase, Telophase", wrong: ["Metaphase, Prophase, Telophase, Anaphase", "Anaphase, Prophase, Metaphase, Telophase"], why: "PMAT." },
				]),
				{
					id: "teilungen",
					make: (rng, level) => {
						const n = rng.int(3, 7);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Eine Zelle teilt sich, danach teilen sich beide Tochterzellen und so weiter. Wie viele Zellen gibt es nach ${n} Teilungsrunden?`,
								given: [`${n} Teilungsrunden`],
								hint: "Jede Runde verdoppelt die Zahl: 2 · 2 · … (n-mal)",
								answer: 2 ** n,
								unit: "",
								digits: 0,
								label: "Zellen",
								steps: ["Jede Runde verdoppelt.", `2<sup>${n}</sup>`, `<strong>${2 ** n}</strong>`],
								slips: [{ value: 2 * n, hint: "Die Zahl verdoppelt sich jede Runde: Multipliziere, statt 2 zu addieren." }],
							});
						}
						return numberTask(level, {
							prompt: `Nach einigen Teilungsrunden sind aus einer Zelle ${2 ** n} erbgleiche Zellen entstanden. Wie viele Runden waren das?`,
							given: [`${2 ** n} Zellen`],
							hint: "",
							answer: n,
							unit: "",
							digits: 0,
							label: "Runden",
							steps: ["Halbiere so lange, bis 1 übrig bleibt.", `${2 ** n} = 2<sup>${n}</sup>`, `<strong>${n}</strong>`],
							slips: [{ value: 2 ** n / 2, hint: "Gefragt ist die Zahl der Runden, nicht der Zellen davor." }],
						});
					},
				},
				choicePool("bedeutung", "Wachstum, Heilung, ungeschlechtliche Vermehrung", [
					{ q: "Wozu dient die Mitose beim Menschen?", right: "Wachstum und Erneuerung von Geweben", wrong: ["Bildung von Ei- und Spermienzellen", "Verdauung"], why: "Keimzellen entstehen anders, mit halbem Satz." },
					{ q: "Wie unterscheiden sich die Tochterzellen von der Mutterzelle im Erbgut?", right: "gar nicht", wrong: ["Sie haben halb so viel.", "Sie haben doppelt so viel."], why: "Sie sind genetisch identisch." },
					{ q: "Was sind Chromatiden?", right: "die zwei gleichen Hälften eines verdoppelten Chromosoms", wrong: ["Zellen der Haut", "Teile der Zellwand"], why: "Sie werden in der Anaphase getrennt." },
				], [
					{ q: "Ein Steckling einer Geranie wächst zur neuen Pflanze. Was gilt für ihr Erbgut?", right: "Es gleicht dem der Mutterpflanze.", wrong: ["Es ist eine Mischung zweier Eltern.", "Es ist halb so groß."], why: "Ungeschlechtliche Vermehrung durch Mitose." },
					{ q: "Warum dürfen Keimzellen nicht durch Mitose entstehen?", right: "Bei der Befruchtung hätte das Kind sonst doppelt so viele Chromosomen.", wrong: ["Weil Mitose zu langsam ist", "Weil Keimzellen keine Chromosomen haben"], why: "Keimzellen haben einen einfachen Satz (23)." },
					{ q: "Was zeigt ein Mikroskopbild, in dem die Chromosomen an zwei Polen liegen und sich die Zelle einschnürt?", right: "Telophase", wrong: ["Prophase", "Metaphase"], why: "Die Zelle teilt sich gerade in zwei." },
				]),
			],
			done: "Du beschreibst die Phasen der Mitose und ihre Bedeutung für Wachstum und Vermehrung.",
		},
		{
			id: "geschlecht",
			title: "Wie das Geschlecht festgelegt wird",
			subtitle: "Erkläre mit der Aufteilung des Chromosomensatzes, wie das biologische Geschlecht festgelegt wird.",
			section: "3.1",
			why: "Ob ein Kind ein Mädchen oder ein Junge wird, entscheidet sich im Moment der Befruchtung, durch ein einziges Chromosom.",
			text: [
				"Körperzellen des Menschen haben einen <strong>doppelten Chromosomensatz</strong>: 46 Chromosomen, je 23 von Mutter und Vater. 44 davon sind bei Frau und Mann gleich, zwei sind die <strong>Geschlechtschromosomen</strong>: bei der Frau XX, beim Mann XY.",
				"Bei der Bildung der <strong>Keimzellen</strong> wird der Satz halbiert: Ei- und Spermienzellen haben 23 Chromosomen, also einen <strong>einfachen Satz</strong>. Jede Eizelle trägt ein X-Chromosom. Die Hälfte der Spermien trägt ein X-, die andere Hälfte ein Y-Chromosom.",
				"Bei der <strong>Befruchtung</strong> verschmelzen Eizelle und Spermium; das Kind hat wieder 46 Chromosomen. Trifft ein Spermium mit X auf die Eizelle, entsteht ein Mädchen (XX), mit Y ein Junge (XY). Das <strong>Kreuzungsschema</strong> zeigt: Die Wahrscheinlichkeit ist jedes Mal 50 % zu 50 %, unabhängig davon, wie viele Mädchen oder Jungen schon geboren wurden.",
			],
			example: "Kreuzungsschema: Mutter XX bildet Eizellen mit X. Vater XY bildet Spermien mit X oder Y. Kombinationen: X + X = XX (Mädchen), X + Y = XY (Junge), zweimal jeweils. 2 von 4 Feldern sind Jungen: 50 %.",
			rule: "Frau 44 + XX, Mann 44 + XY. Keimzellen haben den einfachen Satz (23). Das Spermium entscheidet: mit X ein Mädchen, mit Y ein Junge, jeweils mit 50 % Wahrscheinlichkeit.",
			formulas: [
				{ name: "Chromosomensätze", html: "Körperzelle 46 = 44 + XX oder 44 + XY · Keimzelle 23 = 22 + X oder 22 + Y", quantities: "" },
				{ name: "Kreuzungsschema", html: "XX × XY → XX, XX, XY, XY", quantities: "50 % Mädchen, 50 % Jungen" },
			],
			quiz: { q: "Wer bestimmt das Geschlecht des Kindes?", right: "das Spermium, je nachdem ob es ein X- oder ein Y-Chromosom trägt", wrong: ["die Eizelle", "die Ernährung der Mutter"], why: "Jede Eizelle trägt ein X." },
			lab: sexLab,
			exercises: [
				choicePool("chromosomen", "46 in Körperzellen, 23 in Keimzellen", [
					{ q: "Wie viele Chromosomen hat eine Eizelle?", right: "23", wrong: ["46", "44"], why: "Keimzellen haben den einfachen Satz." },
					{ q: "Welche Geschlechtschromosomen hat ein Mann?", right: "XY", wrong: ["XX", "YY"], why: "Ein X von der Mutter, ein Y vom Vater." },
					{ q: "Welches Chromosom trägt jede Eizelle?", right: "ein X-Chromosom", wrong: ["ein Y-Chromosom", "X oder Y"], why: "Die Mutter hat nur X-Chromosomen." },
				], [
					{ q: "Warum muss der Chromosomensatz bei der Keimzellenbildung halbiert werden?", right: "Sonst hätte das Kind nach der Befruchtung 92 Chromosomen.", wrong: ["Damit die Keimzellen schneller schwimmen", "Weil Keimzellen keine Erbinformation brauchen"], why: "23 + 23 = 46." },
					{ q: "Eine Familie hat drei Töchter. Wie wahrscheinlich ist ein Junge beim vierten Kind?", right: "50 %", wrong: ["fast 100 %", "25 %"], why: "Jede Befruchtung ist unabhängig." },
					{ q: "Warum kann ein Junge kein Y-Chromosom von seiner Mutter haben?", right: "Frauen haben kein Y-Chromosom.", wrong: ["Weil das Y immer verloren geht", "Weil die Eizelle zwei X hat"], why: "Das Y kommt immer vom Vater." },
				]),
				{
					id: "geburten",
					make: (rng, level) => {
						if (level === 1) {
							const sperm = rng.int(0, 1) === 0;
							return numberTask(level, {
								prompt: sperm ? "Wie viele Chromosomen hat eine Spermienzelle des Menschen?" : "Wie viele Chromosomen einer menschlichen Körperzelle sind keine Geschlechtschromosomen?",
								given: ["Körperzelle: 46 Chromosomen", "davon 2 Geschlechtschromosomen"],
								hint: sperm ? "Keimzellen: die Hälfte von 46" : "46 − 2 Geschlechtschromosomen",
								answer: sperm ? 23 : 44,
								unit: "",
								digits: 0,
								label: "Chromosomen",
								steps: sperm ? ["Keimzellen haben den einfachen Satz.", "46 : 2", "<strong>23</strong>"] : ["Zwei sind X und X oder X und Y.", "46 − 2", "<strong>44</strong>"],
								slips: [{ value: 46, hint: "Das ist der ganze doppelte Satz." }],
							});
						}
						const total = rng.pick([1200, 2400, 3000, 5000]);
						return numberTask(level, {
							prompt: `In einem Jahr kommen in einer Klinik ${fmt(total, 0)} Kinder zur Welt. Wie viele Jungen erwartest du nach dem Kreuzungsschema etwa?`,
							given: [`${fmt(total, 0)} Geburten`],
							hint: "",
							answer: total / 2,
							unit: "",
							digits: 0,
							label: "Jungen",
							tolerance: 0.001,
							steps: ["Im Kreuzungsschema sind 2 von 4 Feldern Jungen: 50 %.", `${fmt(total, 0)} · 0,5`, `<strong>${fmt(total / 2, 0)}</strong> (die echte Zahl schwankt ein wenig)`],
						});
					},
				},
				choicePool("kreuzung", "Eizelle X, Spermium X oder Y", [
					{ q: "Was entsteht, wenn ein Spermium mit Y die Eizelle befruchtet?", right: "ein Junge (XY)", wrong: ["ein Mädchen (XX)", "Zwillinge"], why: "Das Y bestimmt das männliche Geschlecht." },
					{ q: "Wie viele Chromosomen hat die befruchtete Eizelle?", right: "46", wrong: ["23", "92"], why: "23 von der Eizelle, 23 vom Spermium." },
					{ q: "Welcher Anteil der Spermien trägt ein X-Chromosom?", right: "etwa die Hälfte", wrong: ["alle", "keines"], why: "Der Mann gibt X oder Y weiter." },
				], [
					{ q: "Wie viele der vier Felder im Kreuzungsschema XX × XY sind Mädchen?", right: "2", wrong: ["1", "4"], why: "X + X zweimal." },
					{ q: "Warum ist die Aussage „Die Mutter ist schuld, wenn kein Sohn kommt“ falsch?", right: "Das Spermium entscheidet über das Geschlecht, und das ist Zufall.", wrong: ["Weil die Mutter ein Y weitergibt", "Weil das Geschlecht später festgelegt wird"], why: "Die Eizelle trägt immer ein X." },
					{ q: "Warum werden ungefähr gleich viele Jungen und Mädchen geboren?", right: "Spermien mit X und mit Y entstehen gleich häufig.", wrong: ["Weil Eltern es so planen", "Weil Eizellen abwechselnd X und Y tragen"], why: "Daraus folgen 50 % zu 50 %." },
				]),
			],
			done: "Du erklärst mit Keimzellen und Kreuzungsschema, wie das Geschlecht festgelegt wird.",
		},
		{
			id: "erbinformation",
			title: "Gen, Chromosom, DNA",
			subtitle: "Beschreibe Speicherung und Weitergabe der Erbinformation und erkläre die Vererbung von Merkmalen.",
			section: "3.1",
			why: "Du hast vielleicht die Augen deiner Mutter und das Grübchen deines Vaters. Wie kommt diese Information in jede deiner Zellen?",
			text: [
				"Die Erbinformation ist in der <strong>DNA</strong> gespeichert, einem langen Molekül in Form einer Doppelhelix (verdrehte Strickleiter). Die Reihenfolge ihrer vier Bausteine ist wie eine Schrift: Sie enthält die Baupläne für den Körper.",
				"Ein <strong>Gen</strong> ist ein Abschnitt der DNA mit der Information für ein Merkmal oder einen Teil davon. Die DNA ist dicht zu <strong>Chromosomen</strong> aufgewickelt. Ein Mensch hat in fast jeder Körperzelle 46 Chromosomen im Zellkern: 23 Paare, je eines von Mutter und Vater. So liegt jedes Gen zweimal vor.",
				"<strong>Weitergabe</strong>: Bei der Zellteilung wird die DNA kopiert, jede Zelle bekommt das ganze Erbgut. Über Ei- und Spermienzelle gibt jedes Elternteil die Hälfte seiner Chromosomen an das Kind weiter. Beispiele für vererbte Merkmale: Augenfarbe, Blutgruppe, Zungenrollen, angewachsene oder freie Ohrläppchen. Viele Merkmale hängen von mehreren Genen und auch von der Umwelt ab, z. B. die Körpergröße.",
			],
			example: "Beim Hineinzoomen: Mensch → Zelle → Zellkern mit 46 Chromosomen → ein Chromosom → DNA-Doppelhelix → ein Gen. Das Kind hat von jedem Chromosomenpaar eines von der Mutter und eines vom Vater; darum ähnelt es beiden.",
			rule: "DNA speichert die Erbinformation; ein Gen ist ein DNA-Abschnitt für ein Merkmal; Chromosomen sind aufgewickelte DNA. Der Mensch hat 23 Chromosomenpaare, je eines von Mutter und Vater.",
			formulas: [
				{ name: "Vom Großen zum Kleinen", html: "Zelle → Zellkern → Chromosom → DNA → Gen", quantities: "46 Chromosomen = 23 Paare" },
			],
			quiz: { q: "Was ist ein Gen?", right: "ein Abschnitt der DNA mit der Information für ein Merkmal", wrong: ["ein ganzer Zellkern", "eine Zelle im Blut"], why: "Viele Gene liegen auf einem Chromosom." },
			lab: zoomLab,
			exercises: [
				choicePool("begriffe", "Zelle → Zellkern → Chromosom → DNA → Gen", [
					{ q: "Wo liegen die Chromosomen?", right: "im Zellkern", wrong: ["in der Zellmembran", "im Blutplasma"], why: "Der Zellkern ist der Speicher des Erbguts." },
					{ q: "Welche Form hat die DNA?", right: "eine Doppelhelix", wrong: ["eine Kugel", "ein Würfel"], why: "Wie eine verdrehte Strickleiter." },
					{ q: "Wie viele Chromosomenpaare hat der Mensch?", right: "23", wrong: ["46", "12"], why: "46 Chromosomen in 23 Paaren." },
				], [
					{ q: "Was ist der Zusammenhang zwischen Chromosom und DNA?", right: "Ein Chromosom ist ein dicht aufgewickelter DNA-Faden.", wrong: ["Die DNA besteht aus vielen Chromosomen.", "Sie haben nichts miteinander zu tun."], why: "Aufgewickelt passt die DNA in den Kern." },
					{ q: "Warum liegt jedes Gen in einer Körperzelle zweimal vor?", right: "Ein Chromosom jedes Paares stammt von der Mutter, eins vom Vater.", wrong: ["Weil jedes Gen immer verdoppelt wird", "Weil nur Frauen Gene haben"], why: "Darum mischen sich die Merkmale der Eltern." },
					{ q: "Warum ist die Erbinformation in einer Hautzelle dieselbe wie in einer Nervenzelle?", right: "Bei der Zellteilung wird die DNA vollständig kopiert.", wrong: ["Weil beide aus der Haut stammen", "Das stimmt nicht."], why: "Zellen nutzen nur verschiedene Teile davon." },
				]),
				choicePool("vererbung", "Je ein Chromosom jedes Paares von Mutter und Vater", [
					{ q: "Welches Merkmal wird vererbt?", right: "die Blutgruppe", wrong: ["eine Narbe", "eine Sprachkenntnis"], why: "Narben und Wissen erwirbt man." },
					{ q: "Wie viele Chromosomen bekommt ein Kind von der Mutter?", right: "23", wrong: ["46", "11"], why: "Die Hälfte des Satzes, über die Eizelle." },
					{ q: "Was gibt die Erbinformation an das Kind weiter?", right: "Eizelle und Spermium", wrong: ["das Blut der Mutter", "die Muskeln des Vaters"], why: "Keimzellen tragen je einen einfachen Satz." },
				], [
					{ q: "Warum sind Geschwister nicht gleich, obwohl sie dieselben Eltern haben?", right: "Jedes Kind bekommt eine andere Auswahl der elterlichen Chromosomen.", wrong: ["Weil sie verschiedene Eltern haben", "Weil Gene sich jeden Tag ändern"], why: "Nur eineiige Zwillinge haben dasselbe Erbgut." },
					{ q: "Warum ist die Körpergröße nicht allein durch Gene festgelegt?", right: "Auch Ernährung und Umwelt beeinflussen sie.", wrong: ["Weil Größe nie vererbt wird", "Weil sie nur vom Y-Chromosom abhängt"], why: "Viele Merkmale hängen von Genen und Umwelt ab." },
					{ q: "Eineiige Zwillinge haben dasselbe Erbgut. Warum?", right: "Sie entstehen aus derselben befruchteten Eizelle.", wrong: ["Weil sie gleichzeitig geboren werden", "Weil sie gleich ernährt werden"], why: "Der frühe Keim teilt sich in zwei." },
				]),
				{
					id: "chromosomenzahl",
					make: (rng, level) => {
						if (level === 1) {
							const pairs = rng.pick([4, 12, 23, 39]);
							const who = pairs === 23 ? "der Mensch" : pairs === 39 ? "der Hund" : pairs === 12 ? "die Tomate" : "die Taufliege";
							return numberTask(level, {
								prompt: `In Körperzellen hat ${who} ${pairs} Chromosomenpaare. Wie viele Chromosomen sind das?`,
								given: [`${pairs} Paare`],
								hint: "Chromosomen = Paare · 2",
								answer: 2 * pairs,
								unit: "",
								digits: 0,
								label: "Chromosomen",
								steps: ["Ein Paar sind zwei Chromosomen.", `${pairs} · 2`, `<strong>${2 * pairs}</strong>`],
							});
						}
						const pairs = rng.pick([12, 39]);
						const who = pairs === 39 ? "Ein Hund" : "Eine Tomatenpflanze";
						return numberTask(level, {
							prompt: `${who} hat in jeder Körperzelle ${2 * pairs} Chromosomen. Wie viele Chromosomen enthält eine ihrer Keimzellen?`,
							given: [`Körperzelle: ${2 * pairs} Chromosomen`],
							hint: "",
							answer: pairs,
							unit: "",
							digits: 0,
							label: "Chromosomen",
							steps: ["Keimzellen haben den einfachen Satz.", `${2 * pairs} : 2`, `<strong>${pairs}</strong>`],
							slips: [{ value: 2 * pairs, hint: "Keimzellen haben nur einen Chromosomensatz." }],
						});
					},
				},
			],
			done: "Du erklärst die Begriffe Gen, Chromosom und DNA und wie Erbinformation weitergegeben wird.",
		},
		{
			id: "mutation",
			title: "Mutationen",
			subtitle: "Erkläre den Begriff Mutation wertfrei und nenne mögliche Ursachen.",
			section: "3.1",
			why: "Eine weiße Amsel, eine rote Buche: Hinter solchen Besonderheiten steckt eine Veränderung im Erbgut. Sie ist nicht gut oder schlecht, sie ist zuerst einmal eine Veränderung.",
			text: [
				"Eine <strong>Mutation</strong> ist eine dauerhafte Veränderung des Erbguts. Sie kann ein einzelnes Gen betreffen, ein Chromosomenstück oder die Zahl der Chromosomen. Ob sie schadet, nützt oder gar nichts bewirkt, hängt vom Einzelfall ab; der Begriff selbst bewertet nicht.",
				"<strong>Ursachen</strong>: Fehler beim Kopieren der DNA (spontane Mutationen), energiereiche Strahlung wie UV-Licht, Röntgen- und radioaktive Strahlung sowie bestimmte Stoffe, z. B. im Tabakrauch. Mutationen in Körperzellen betreffen nur den Menschen selbst (z. B. Hautkrebs nach Sonnenbrand); Mutationen in Keimzellen können an Kinder vererbt werden.",
				"<strong>Beispiele</strong>: Albinismus bei Tieren (weiße Amsel, weiße Ratte mit roten Augen): Ein Gen für den Farbstoff fällt aus. Die Blutbuche hat durch eine Mutation rote Blätter, weil zusätzlich roter Farbstoff gebildet wird. Viele Pflanzensorten und Haustierrassen gehen auf Mutationen zurück, die Züchter ausgewählt haben.",
			],
			example: "Im Modell wird die DNA in Dreiergruppen gelesen: SIE SAH DEN WAL. Wird ein Buchstabe ausgetauscht (SIE SXH DEN WAL), ändert sich nur ein Wort. Fehlt ein Buchstabe im ersten Wort, verschiebt sich das Leseraster: SES AHD ENW …, alles danach ist verändert.",
			rule: "Eine Mutation ist eine dauerhafte Veränderung des Erbguts, zunächst wertfrei. Ursachen: Kopierfehler, energiereiche Strahlung, bestimmte Stoffe. Nur Mutationen in Keimzellen werden vererbt.",
			formulas: [
				{ name: "Mutation", html: "dauerhafte Veränderung des Erbguts", quantities: "Gen, Chromosomenstück oder Chromosomenzahl" },
				{ name: "Ursachen", html: "Kopierfehler · UV-, Röntgen-, radioaktive Strahlung · Stoffe im Tabakrauch", quantities: "" },
			],
			quiz: { q: "Welche Mutation kann an Kinder vererbt werden?", right: "eine Mutation in einer Keimzelle", wrong: ["eine Mutation in einer Hautzelle", "jede Mutation"], why: "Nur Keimzellen geben Erbgut weiter." },
			lab: mutationLab,
			exercises: [
				choicePool("ursachen", "Kopierfehler, Strahlung, Stoffe", [
					{ q: "Welche Strahlung kann Mutationen in Hautzellen auslösen?", right: "UV-Strahlung der Sonne", wrong: ["Licht einer Taschenlampe", "Schall"], why: "Darum Sonnenschutz." },
					{ q: "Was ist eine Mutation?", right: "eine dauerhafte Veränderung des Erbguts", wrong: ["eine Krankheit durch Bakterien", "eine Verletzung der Haut"], why: "Sie betrifft die DNA." },
					{ q: "Was ist ein Beispiel für eine Mutation im Pflanzenreich?", right: "die Blutbuche mit roten Blättern", wrong: ["ein Baum, der im Herbst Blätter verliert", "eine Pflanze, die zum Licht wächst"], why: "Die Farbe ist im Erbgut verändert." },
				], [
					{ q: "Warum heißt es, man solle Mutation „wertfrei“ erklären?", right: "Eine Mutation kann schaden, nützen oder ohne Folgen bleiben.", wrong: ["Weil Mutationen immer gut sind", "Weil Mutationen nie vorkommen"], why: "Erst der Einzelfall zeigt die Wirkung." },
					{ q: "Warum steigt bei Rauchern das Krebsrisiko in der Lunge?", right: "Stoffe im Tabakrauch verändern das Erbgut der Lungenzellen.", wrong: ["Weil Rauch die Lunge wärmt", "Weil Raucher mehr Chromosomen haben"], why: "Mutationen können zu ungebremster Teilung führen." },
					{ q: "Eine weiße Amsel hat einen Gendefekt für den Farbstoff. Wird ihr Junges sicher weiß?", right: "Nicht sicher; es hängt davon ab, welche Gene es von beiden Eltern bekommt.", wrong: ["Ja, immer.", "Nein, Mutationen werden nie vererbt."], why: "Jedes Gen liegt zweimal vor." },
				]),
				choicePool("leseraster", "Austausch: ein Wort · Verlust oder Einfügen: Verschiebung", [
					{ q: "Im Modell wird ein Buchstabe ausgetauscht. Wie viele Wörter ändern sich?", right: "eines", wrong: ["alle", "keines"], why: "Das Leseraster bleibt erhalten." },
					{ q: "Was passiert, wenn am Anfang ein Buchstabe fehlt?", right: "Das Leseraster verschiebt sich, alle Wörter danach ändern sich.", wrong: ["Nur ein Wort ändert sich.", "Nichts."], why: "Es wird in Dreiergruppen gelesen." },
					{ q: "In welchen Gruppen wird die DNA im Modell gelesen?", right: "in Dreiergruppen", wrong: ["in Zweiergruppen", "einzeln"], why: "Darum ist jedes Wort drei Buchstaben lang." },
				], [
					{ q: "Warum ist ein eingefügter Buchstabe am Ende des Bauplans meist harmloser als am Anfang?", right: "Am Ende verschiebt sich nur der Rest, wenige Wörter ändern sich.", wrong: ["Weil das Ende nie gelesen wird", "Weil Einfügen immer harmlos ist"], why: "Am Anfang ist alles verschoben." },
					{ q: "SIE SAH DEN WAL wird zu SIE SAH DXN WAL. Welche Veränderung ist das?", right: "ein Austausch", wrong: ["ein Verlust", "ein Einfügen"], why: "Die Länge bleibt gleich." },
					{ q: "SIE SAH DEN WAL wird zu SIE SHD ENW AL-. Welche Veränderung ist das?", right: "ein Verlust im zweiten Wort", wrong: ["ein Austausch im zweiten Wort", "ein Einfügen am Ende"], why: "Ein Buchstabe fehlt, alles danach ist verschoben." },
				]),
				{
					id: "veraenderte-woerter",
					make: (rng, level) => {
						const pos = rng.int(1, 7);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Im Modellsatz ${PLAN} (7 Wörter) fehlt im Wort Nummer ${pos} ein Buchstabe. Wie viele Wörter sind beim Lesen in Dreiergruppen verändert?`,
								given: ["7 Wörter zu je drei Buchstaben", `Verlust im Wort ${pos}`],
								hint: "Ab dem betroffenen Wort ist alles verschoben: 7 − Position + 1.",
								answer: 8 - pos,
								unit: "",
								digits: 0,
								label: "Wörter",
								steps: ["Das Wort selbst und alle danach.", `7 − ${pos} + 1`, `<strong>${8 - pos}</strong>`],
								slips: pos < 7 ? [{ value: 1, hint: "Ein Verlust verschiebt das Leseraster für alle folgenden Wörter." }] : undefined,
							});
						}
						const n = rng.int(20, 60);
						return numberTask(level, {
							prompt: `Ein Gen wird in ${n} Dreiergruppen gelesen. Durch einen Austausch ist ein Buchstabe in Gruppe Nummer ${rng.int(2, n - 1)} verändert. Wie viele Dreiergruppen sind verändert?`,
							given: [`${n} Dreiergruppen`, "Austausch eines Buchstabens"],
							hint: "",
							answer: 1,
							unit: "",
							digits: 0,
							label: "Gruppen",
							steps: ["Ein Austausch verschiebt nichts.", "Nur die betroffene Gruppe ändert sich.", "<strong>1</strong>"],
						});
					},
				},
			],
			done: "Du erklärst Mutationen wertfrei, nennst Ursachen und Beispiele.",
		},
		{
			id: "erbkrankheit",
			title: "Genetisch bedingte Krankheiten",
			subtitle: "Erläutere Aspekte einer genetisch bedingten Krankheit und unterscheide naturwissenschaftliche von ethischen Aussagen.",
			section: "3.1",
			why: "Menschen mit Down-Syndrom gehen zur Schule, arbeiten und leben ihr Leben. Wer über genetisch bedingte Krankheiten spricht, braucht Wissen und Respekt.",
			text: [
				"Das <strong>Down-Syndrom</strong> (Trisomie 21) entsteht, wenn bei der Keimzellenbildung die Chromosomen 21 nicht richtig verteilt werden. Die Eizelle (seltener das Spermium) hat dann zwei Chromosomen 21; das Kind hat dreimal das Chromosom 21, also 47 Chromosomen. Mit dem Alter der Mutter wird eine solche Fehlverteilung häufiger. Menschen mit Down-Syndrom lernen langsamer, haben oft Herzfehler und typische Gesichtszüge; mit Förderung führen viele ein weitgehend selbstbestimmtes Leben.",
				"Die <strong>Bluterkrankheit</strong> (Hämophilie) beruht auf einem veränderten Gen auf dem X-Chromosom: Das Blut gerinnt kaum. Frauen haben zwei X; ein gesundes X gleicht das kranke aus, sie sind meist nur <strong>Überträgerinnen</strong>. Männer haben nur ein X; erhalten sie das veränderte, sind sie krank. Der Sohn einer Überträgerin ist mit 50 % Wahrscheinlichkeit Bluter. Behandelt wird mit dem fehlenden Gerinnungsfaktor.",
				"<strong>Naturwissenschaftliche Aussagen</strong> beschreiben, was ist, und lassen sich überprüfen: „Trisomie 21 bedeutet drei Chromosomen 21.“ <strong>Ethische Aussagen</strong> bewerten, was sein soll: „Jedes Kind hat das Recht auf Förderung.“ Beide gehören in eine Diskussion, aber man muss sie auseinanderhalten.",
			],
			example: "Mutter Überträgerin (X<sup>h</sup>X), Vater gesund (XY). Söhne bekommen das Y vom Vater und ein X der Mutter: zur Hälfte X<sup>h</sup>Y (Bluter), zur Hälfte XY (gesund), also 50 %. Töchter bekommen das gesunde X des Vaters: Sie sind nicht krank, aber mit 50 % Überträgerinnen.",
			rule: "Trisomie 21: drei Chromosomen 21 durch Fehlverteilung bei der Keimzellenbildung. Bluterkrankheit: Gen auf dem X-Chromosom, Männer sind häufiger betroffen. Sachaussagen beschreiben und sind prüfbar, ethische Aussagen bewerten.",
			formulas: [
				{ name: "Trisomie 21", html: "Eizelle 24 + Spermium 23 → 47 Chromosomen", quantities: "dreimal Chromosom 21" },
				{ name: "Bluterkrankheit", html: "X<sup>h</sup>X × XY → Söhne 50 % Bluter, Töchter 50 % Überträgerinnen", quantities: "h: verändertes Gen auf dem X" },
			],
			quiz: { q: "Wie viele Chromosomen hat ein Mensch mit Trisomie 21?", right: "47", wrong: ["46", "45"], why: "Das Chromosom 21 ist dreimal vorhanden." },
			lab: diseaseLab,
			exercises: [
				choicePool("krankheiten", "Trisomie 21: 47 Chromosomen · Bluterkrankheit: Gen auf dem X", [
					{ q: "Wie entsteht Trisomie 21?", right: "durch eine Fehlverteilung der Chromosomen bei der Keimzellenbildung", wrong: ["durch eine Infektion in der Schwangerschaft", "durch falsche Ernährung"], why: "Eine Keimzelle hat zwei Chromosomen 21." },
					{ q: "Was ist bei der Bluterkrankheit gestört?", right: "die Blutgerinnung", wrong: ["die Sehkraft", "die Verdauung"], why: "Wunden bluten lange." },
					{ q: "Warum sind vor allem Männer Bluter?", right: "Sie haben nur ein X-Chromosom.", wrong: ["Weil sie mehr Blut haben", "Weil das Gen auf dem Y liegt"], why: "Ein zweites, gesundes X fehlt." },
				], [
					{ q: "Eine Überträgerin und ein gesunder Mann bekommen eine Tochter. Was gilt?", right: "Sie ist nicht krank, kann aber Überträgerin sein.", wrong: ["Sie ist sicher Bluterin.", "Sie kann das Gen nie tragen."], why: "Vom Vater erhält sie ein gesundes X." },
					{ q: "Warum ist Trisomie 21 keine ansteckende Krankheit?", right: "Sie liegt im Erbgut jeder Körperzelle, nicht in einem Erreger.", wrong: ["Weil sie heilbar ist", "Weil sie nur Erwachsene betrifft"], why: "Genetisch bedingt heißt: aus dem Erbgut." },
					{ q: "Warum tritt Trisomie 21 bei älteren Müttern häufiger auf?", right: "Fehlverteilungen bei der Eizellenreifung werden mit dem Alter häufiger.", wrong: ["Weil ältere Mütter mehr Chromosomen haben", "Weil Väter keine Rolle spielen"], why: "Sie kommt aber in jedem Alter vor." },
				]),
				choicePool("aussagen", "Sachaussage: prüfbar · ethische Aussage: bewertet", [
					{ q: "Welche Aussage ist naturwissenschaftlich?", right: "„Menschen mit Down-Syndrom haben drei Chromosomen 21.“", wrong: ["„Menschen mit Down-Syndrom verdienen Respekt.“", "„Die Gesellschaft sollte inklusiver werden.“"], why: "Sie lässt sich überprüfen." },
					{ q: "Welche Aussage ist ethisch?", right: "„Jedes Kind hat ein Recht auf Förderung.“", wrong: ["„Die Bluterkrankheit liegt auf dem X-Chromosom.“", "„Trisomie 21 bedeutet 47 Chromosomen.“"], why: "Sie sagt, was sein soll." },
					{ q: "Woran erkennst du eine ethische Aussage?", right: "Sie bewertet mit Wörtern wie „soll“, „gut“ oder „Recht“.", wrong: ["Sie enthält Zahlen.", "Sie ist immer falsch."], why: "Werte statt Messungen." },
				], [
					{ q: "„Weil Bluterkrankheit vererbt wird, sollten Überträgerinnen keine Kinder bekommen.“ Was ist das?", right: "eine ethische Forderung, die sich nicht aus den Fakten ergibt", wrong: ["eine naturwissenschaftliche Tatsache", "ein Messergebnis"], why: "Aus dem, was ist, folgt nicht automatisch, was sein soll." },
					{ q: "Was gehört zu einer fairen Diskussion über genetisch bedingte Krankheiten?", right: "Fakten prüfen, Werte offen benennen und die Betroffenen respektieren", wrong: ["Nur die eigene Meinung gelten lassen", "Betroffene nicht zu Wort kommen lassen"], why: "Beides, Wissen und Werte, gehört dazu." },
					{ q: "„Bluter können heute mit Gerinnungsfaktoren gut leben.“ Was für eine Aussage ist das?", right: "eine naturwissenschaftlich-medizinische Sachaussage", wrong: ["eine ethische Bewertung", "eine unbelegbare Meinung"], why: "Sie lässt sich mit Studien prüfen." },
				]),
				{
					id: "erbgang",
					make: (rng, level) => {
						if (level === 1) {
							const sons = rng.pick([2, 4, 6, 8]);
							return numberTask(level, {
								prompt: `Eine Überträgerin der Bluterkrankheit und ein gesunder Mann haben im Modell ${sons} Söhne. Wie viele davon sind nach dem Kreuzungsschema zu erwarten Bluter?`,
								given: [`${sons} Söhne`, "Sohn einer Überträgerin: 50 %"],
								hint: "Erwartete Zahl = Anzahl · 50 %",
								answer: sons / 2,
								unit: "",
								digits: 0,
								label: "Söhne",
								steps: ["Jeder Sohn hat 50 % Risiko.", `${sons} · 0,5`, `<strong>${sons / 2}</strong> (im Einzelfall kann es anders sein)`],
							});
						}
						const extra = rng.pick([21, 13, 18]);
						return numberTask(level, {
							prompt: `Bei einer Fehlverteilung hat eine Eizelle das Chromosom ${extra} doppelt, also 24 Chromosomen. Sie wird von einem normalen Spermium befruchtet. Wie viele Chromosomen hat das Kind?`,
							given: ["Eizelle: 24 Chromosomen", "Spermium: 23 Chromosomen"],
							hint: "",
							answer: 47,
							unit: "",
							digits: 0,
							label: "Chromosomen",
							steps: ["Eizelle und Spermium verschmelzen.", "24 + 23", `<strong>47</strong> (Trisomie ${extra})`],
							slips: [{ value: 46, hint: "Die Eizelle hat ein Chromosom zu viel." }],
						});
					},
				},
			],
			done: "Du erläuterst Trisomie 21 und Bluterkrankheit und trennst Sachaussagen von ethischen Aussagen.",
		},
	],
);

/** A length in mm with decimal comma. */
function fmtMm(mm: number): string {
	return String(mm).replace(".", ",") + " mm";
}

