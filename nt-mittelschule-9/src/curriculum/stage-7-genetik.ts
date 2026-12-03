import { fmt } from "../exercises/format";
import { GENE_STEPS, GENOTYPES, PRENATAL, RESULTS, SCISSORS, breedingMean, cross } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const breedingLab: LabDefinition = {
	kind: "breeding",
	title: "Auslesezüchtung beim Getreide",
	intro: "Eine alte Getreidesorte hat im Mittel 20 Körner pro Ähre. Wähle, ob du nur die besten Pflanzen weiterzüchtest, ob neue Mutationen auftreten, und lass Generationen vergehen (Modellwerte).",
	params: [
		select("sel", "Auslese", ["keine: alle Pflanzen werden ausgesät", "nur Pflanzen mit den meisten Körnern aussäen"]),
		select("mut", "neue Mutationen", ["keine", "treten hin und wieder auf"]),
		slider("g", "Generationen", 0, 10, 0, ""),
	],
	readouts: [
		{ key: "mean", label: "Körner pro Ähre im Mittel", digits: 1, emphasis: true, compute: (v) => breedingMean(v.sel, v.mut, v.g) },
		{ key: "note", label: "Was geschieht", compute: (v) => (!v.sel ? "Ohne Auslese bleibt die Sorte, wie sie ist." : v.mut ? "Auslese wählt auch neue, günstige Mutationen aus: Der Ertrag steigt weiter." : "Auslese reichert günstige Erbanlagen an, bis alle sie tragen.") },
	],
	goals: [
		goal("rise", "Steigere den Ertrag durch Auslese auf über 30 Körner pro Ähre.", (v) => breedingMean(v.sel, v.mut, v.g) > 30),
		goal("none", "Zeige: Ohne Auslese ändert sich auch nach 10 Generationen nichts.", (v) => v.sel === 0 && v.g === 10),
		goal("mutations", "Erreiche über 40 Körner pro Ähre. Was brauchst du dafür außer Auslese?", (v) => breedingMean(v.sel, v.mut, v.g) > 40),
	],
};

const PHENOTYPE = (counts: [number, number, number]) => `${counts[0] + counts[1]} gelb : ${counts[2]} grün`;

const mendelLab: LabDefinition = {
	kind: "mendel",
	title: "Kreuzungsschema bei Erbsen",
	intro: "G steht für die dominante Anlage „gelbe Samen“, g für die rezessive Anlage „grüne Samen“. Wähle die Genotypen der Eltern; das Schema zeigt vier gleich wahrscheinliche Nachkommen.",
	params: [select("a", "Elternteil 1", GENOTYPES), select("b", "Elternteil 2", GENOTYPES)],
	readouts: [
		{ key: "geno", label: "Genotypen (von 4)", emphasis: true, compute: (v) => { const c = cross(v.a, v.b); return `${c[0]} GG, ${c[1]} Gg, ${c[2]} gg`; } },
		{ key: "pheno", label: "Phänotypen (von 4)", compute: (v) => PHENOTYPE(cross(v.a, v.b)) },
	],
	goals: [
		goal("uniform", "Zeige die Uniformitätsregel: Reinerbig gelb × reinerbig grün gibt nur gelbe, mischerbige Nachkommen.", (v) => (v.a === 0 && v.b === 2) || (v.a === 2 && v.b === 0)),
		goal("split", "Zeige die Spaltungsregel: Zwei Mischerbige geben 3 gelb : 1 grün.", (v) => v.a === 1 && v.b === 1),
		goal("test", "Zeige die Rückkreuzung: Mischerbig × reinerbig grün gibt 1 : 1.", (v) => (v.a === 1 && v.b === 2) || (v.a === 2 && v.b === 1)),
	],
};

const geneLab: LabDefinition = {
	kind: "genetic-engineering",
	title: "Insulin aus Bakterien",
	intro: "Verfolge Schritt für Schritt, wie ein menschliches Gen in ein Bakterium kommt. Wähle auch, mit welcher Genschere das Plasmid geöffnet wird.",
	params: [slider("step", "Schritt", 0, 5, 0, ""), select("sc", "Genschere für das Plasmid", SCISSORS)],
	readouts: [
		{ key: "name", label: "Schritt", emphasis: true, compute: (v) => GENE_STEPS[v.step].name },
		{ key: "text", label: "Was geschieht", compute: (v) => (v.sc === 1 && v.step >= 3 ? "Die Schnittenden passen nicht zusammen: Das Gen lässt sich nicht einsetzen." : GENE_STEPS[v.step].text) },
		{ key: "insulin", label: "Insulin", compute: (v) => (v.step === 5 && v.sc === 0 ? "wird gebildet" : "noch keines") },
	],
	goals: [
		goal("insert", "Setze das Insulin-Gen in das Plasmid ein.", (v) => v.step === 3 && v.sc === 0),
		goal("wrong", "Zeige: Mit einer anderen Genschere passt das Gen nicht ins Plasmid.", (v) => v.step >= 3 && v.sc === 1),
		goal("insulin", "Lass die Bakterien menschliches Insulin bilden.", (v) => v.step === 5 && v.sc === 0),
	],
};

const prenatalLab: LabDefinition = {
	kind: "prenatal",
	title: "Untersuchungen vor der Geburt",
	intro: "Vergleiche Untersuchungen in der Schwangerschaft und was ein Ergebnis bedeutet. Jede Untersuchung ist freiwillig; vor und nach einer genetischen Untersuchung wird beraten.",
	params: [select("m", "Untersuchung", PRENATAL.map((p) => p.name)), select("r", "Ergebnis", RESULTS)],
	readouts: [
		{ key: "what", label: "Was untersucht wird", emphasis: true, compute: (v) => PRENATAL[v.m].what || "–" },
		{ key: "when", label: "Wann", compute: (v) => PRENATAL[v.m].when || "–" },
		{ key: "risk", label: "Risiko", compute: (v) => PRENATAL[v.m].risk || "–" },
		{ key: "next", label: "Bedeutung des Ergebnisses", compute: (v) => {
			if (!v.m) return "–";
			if (v.r === 0) return "beruhigend, aber keine Garantie für ein gesundes Kind";
			if (v.m === 2) return "nur eine erhöhte Wahrscheinlichkeit, keine Diagnose: Beratung, Bestätigung nur durch Fruchtwasseruntersuchung";
			if (v.m === 3) return "Diagnose: Die Eltern werden ausführlich beraten und entscheiden selbst";
			return "Hinweis auf eine Auffälligkeit: weitere Untersuchung und Beratung";
		} },
	],
	goals: [
		goal("count", "Wähle die Untersuchung, bei der die Chromosomen des Kindes gezählt werden.", (v) => v.m === 3),
		goal("blood", "Zeige: Ein auffälliger Bluttest ist noch keine Diagnose.", (v) => v.m === 2 && v.r === 1),
		goal("safe", "Finde eine Untersuchung ohne Risiko für das Kind, die seine Organe zeigt.", (v) => v.m === 1),
	],
};

export const STAGE_GENETIK = makeStage(
	{
		id: "genetik",
		stageNumber: 7,
		title: "Angewandte Genetik",
		subtitle: "Züchtung, Mendel, Gentechnik und Humangenetik",
		icon: "🌾",
		accent: "#6d3fb8",
		badgeTitle: "Genetik-Expertin und Genetik-Experte",
		lehrplanLabel: "NT9 · 3.2 Angewandte Genetik",
	},
	[
		{
			id: "auslesezuechtung",
			title: "Mutation und Auslese in der Züchtung",
			subtitle: "Erläutere an Beispielen die Bedeutung von Mutation und Auslese in Tier- und Pflanzenzucht.",
			section: "3.2",
			why: "Kohlrabi, Brokkoli und Rosenkohl sehen verschieden aus, stammen aber alle vom Wildkohl ab. Menschen haben über Jahrhunderte ausgewählt, welche Pflanzen sich vermehren durften.",
			text: [
				"Der <strong>Genotyp</strong> ist die Gesamtheit der Erbanlagen eines Lebewesens, der <strong>Phänotyp</strong> sein Erscheinungsbild: Größe, Farbe, Ertrag. Der Phänotyp entsteht aus Genotyp und Umwelt; vererbt wird nur der Genotyp.",
				"<strong>Mutationen</strong> sorgen für neue Erbanlagen und damit für Vielfalt. Bei der <strong>Auslesezüchtung</strong> wählen Züchter in jeder Generation die Tiere oder Pflanzen mit den gewünschten Merkmalen aus und vermehren nur diese. So reichern sich günstige Erbanlagen an. Ohne neue Mutationen stößt die Auslese an eine Grenze, wenn alle Tiere die günstigen Anlagen tragen.",
				"<strong>Beispiele</strong>: Aus dem Wildkohl entstanden durch Auslese verschiedener Mutanten Kohlrabi (verdickter Stängel), Rosenkohl (Seitenknospen), Brokkoli und Blumenkohl (Blütenstände). Aus dem Wolf wurden über Jahrtausende alle Hunderassen. Hochleistungskühe geben viel mehr Milch als ihre Vorfahren. Auslese hat auch Nachteile: Die Vielfalt sinkt, und überzüchtete Tiere können leiden, etwa Hunderassen mit Atemproblemen.",
			],
			example: "Im Modell hat eine Getreidesorte 20 Körner pro Ähre. Werden in jeder Generation nur die besten Pflanzen ausgesät, steigt der Mittelwert nach 5 Generationen auf etwa 32,5 Körner und nähert sich dann einer Grenze von 35. Treten neue günstige Mutationen auf, steigt er weiter.",
			rule: "Genotyp: Erbanlagen; Phänotyp: Erscheinungsbild aus Genotyp und Umwelt. Mutationen schaffen neue Erbanlagen, Auslese reichert die gewünschten an. Auslesezüchtung verändert das Erbgut einer Sorte oder Rasse gezielt über viele Generationen.",
			formulas: [
				{ name: "Genotyp und Phänotyp", html: "Phänotyp = Genotyp + Umwelteinflüsse", quantities: "vererbt wird nur der Genotyp" },
				{ name: "Züchtung", html: "Mutation (Vielfalt) → Auslese (Auswahl) → Vermehrung", quantities: "über viele Generationen" },
			],
			quiz: { q: "Was wird bei der Auslesezüchtung an die Nachkommen weitergegeben?", right: "der Genotyp der ausgewählten Eltern", wrong: ["der durch Dünger vergrößerte Phänotyp", "die Erfahrungen des Züchters"], why: "Nur Erbanlagen werden vererbt." },
			lab: breedingLab,
			exercises: [
				choicePool("begriffe-zucht", "Genotyp: Erbanlagen · Phänotyp: Erscheinungsbild", [
					{ q: "Was ist der Phänotyp?", right: "das Erscheinungsbild eines Lebewesens", wrong: ["die Gesamtheit der Erbanlagen", "ein Chromosom"], why: "Er entsteht aus Genotyp und Umwelt." },
					{ q: "Was schafft neue Erbanlagen?", right: "Mutationen", wrong: ["Auslese", "Dünger"], why: "Auslese wählt nur aus dem, was es schon gibt." },
					{ q: "Welche Gemüsesorte stammt vom Wildkohl ab?", right: "Kohlrabi", wrong: ["Kartoffel", "Tomate"], why: "Auch Brokkoli und Rosenkohl." },
				], [
					{ q: "Zwei Pflanzen mit gleichem Genotyp wachsen verschieden groß. Warum?", right: "Die Umwelt, etwa Licht und Dünger, beeinflusst den Phänotyp.", wrong: ["Weil sie verschiedene Gene haben", "Weil der Genotyp sich täglich ändert"], why: "Phänotyp = Genotyp + Umwelt." },
					{ q: "Warum steigt der Ertrag durch Auslese irgendwann kaum noch?", right: "Alle Pflanzen tragen schon die günstigen Anlagen; neue entstehen nur durch Mutation.", wrong: ["Weil Pflanzen müde werden", "Weil Auslese Mutationen verhindert"], why: "Auslese kann nur vorhandene Vielfalt nutzen." },
					{ q: "Welcher Nachteil kann bei starker Auslese entstehen?", right: "Die genetische Vielfalt sinkt, Tiere können durch Überzüchtung leiden.", wrong: ["Die Tiere werden alle gleich gesund.", "Die Sorte wird wieder zur Wildform."], why: "Zum Beispiel Hunde mit Atemproblemen." },
				]),
				{
					id: "ertrag",
					make: (rng, level) => {
						if (level === 1) {
							const start = rng.pick([18, 20, 24]);
							const plus = rng.pick([2, 3]);
							const g = rng.int(3, 6);
							return numberTask(level, {
								prompt: `Eine Sorte hat ${start} Körner pro Ähre. Durch Auslese kommen im Modell pro Generation ${plus} Körner dazu. Wie viele sind es nach ${g} Generationen?`,
								given: [`Start: ${start} Körner`, `+${plus} pro Generation`, `${g} Generationen`],
								hint: "Körner = Start + Zunahme · Generationen",
								answer: start + plus * g,
								unit: "",
								digits: 0,
								label: "Körner",
								steps: ["Zunahme mal Generationen dazuzählen.", `${start} + ${plus} · ${g}`, `<strong>${start + plus * g}</strong>`],
							});
						}
						const milk = rng.pick([2000, 2500, 3000]);
						const now = rng.pick([8000, 9000, 10000]);
						return numberTask(level, {
							prompt: `Eine Kuh einer alten Rasse gab im Jahr etwa ${fmt(milk, 0)} Liter Milch, eine heutige Hochleistungskuh etwa ${fmt(now, 0)} Liter. Wie viel Prozent der alten Menge sind das?`,
							given: [`alt: ${fmt(milk, 0)} l`, `heute: ${fmt(now, 0)} l`],
							hint: "",
							answer: (now / milk) * 100,
							unit: "%",
							digits: 0,
							steps: ["Neue Menge durch alte Menge, mal 100.", `${fmt(now, 0)} : ${fmt(milk, 0)} · 100`, `<strong>${fmt((now / milk) * 100, 0)} %</strong>`],
							slips: [{ value: ((now - milk) / milk) * 100, hint: "Gefragt ist der Anteil an der alten Menge, nicht die Zunahme." }],
						});
					},
				},
				choicePool("zuchtbeispiele", "Mutation schafft Vielfalt, Auslese wählt aus.", [
					{ q: "Von welchem Wildtier stammen alle Hunderassen ab?", right: "vom Wolf", wrong: ["vom Fuchs", "vom Bären"], why: "Durch lange Auslesezüchtung." },
					{ q: "Was tut ein Züchter bei der Auslese?", right: "Er vermehrt nur Tiere oder Pflanzen mit gewünschten Merkmalen.", wrong: ["Er verändert Gene im Labor.", "Er lässt alle Tiere sich vermehren."], why: "So reichern sich ihre Erbanlagen an." },
					{ q: "Welches Merkmal wurde beim Rosenkohl ausgelesen?", right: "große Seitenknospen", wrong: ["ein dicker Stängel", "große Blütenstände"], why: "Den dicken Stängel hat der Kohlrabi." },
				], [
					{ q: "Warum ist Auslesezüchtung keine Gentechnik?", right: "Es werden nur vorhandene Erbanlagen ausgewählt, keine Gene im Labor übertragen.", wrong: ["Weil sie keine Gene betrifft", "Weil sie nur bei Tieren geht"], why: "Sie verändert das Erbgut einer Sorte über Generationen." },
					{ q: "Eine Mutation lässt eine Weizenpflanze kürzere Halme bilden, die bei Sturm nicht umknicken. Was tut ein Züchter?", right: "Er wählt diese Pflanze aus und vermehrt sie.", wrong: ["Er vernichtet sie, weil Mutationen schlecht sind.", "Er wartet, bis alle Pflanzen sie von selbst haben."], why: "So entstehen neue Sorten." },
					{ q: "Warum bewahren Saatgutbanken alte Sorten auf?", right: "Sie erhalten Erbanlagen, die später für neue Züchtungen gebraucht werden können.", wrong: ["Weil alte Sorten immer mehr Ertrag bringen", "Damit niemand sie anbaut"], why: "Vielfalt ist der Rohstoff der Züchtung." },
				]),
			],
			done: "Du erklärst Genotyp, Phänotyp und wie Mutation und Auslese neue Sorten und Rassen hervorbringen.",
		},
		{
			id: "mendel",
			title: "Kombinationszüchtung und Mendel’sche Regeln",
			subtitle: "Erläutere Auslese und Kombination in der Züchtung und stelle Erbgänge in Kreuzungsschemata dar.",
			section: "3.2",
			tracks: ["M"],
			why: "Ein Züchter möchte eine Tomate, die groß ist wie Sorte A und robust wie Sorte B. Gregor Mendel hat mit Erbsen herausgefunden, nach welchen Regeln das gelingt.",
			text: [
				"Jedes Merkmal wird von zwei Erbanlagen bestimmt, eine von jedem Elternteil. Sind beide gleich (GG oder gg), ist das Lebewesen <strong>reinerbig</strong>, sonst <strong>mischerbig</strong> (Gg). Eine <strong>dominante</strong> Anlage (G, großer Buchstabe) setzt sich im Phänotyp durch, eine <strong>rezessive</strong> (g) zeigt sich nur, wenn sie doppelt vorliegt. Im <strong>Kreuzungsschema</strong> schreibt man die Keimzellen der Eltern an die Ränder und kombiniert sie.",
				"<strong>Mendel’sche Regeln</strong> (Gregor Mendel, 1865, Erbsen): 1. <strong>Uniformitätsregel</strong>: Kreuzt man zwei reinerbige Eltern, die sich in einem Merkmal unterscheiden, sind alle Nachkommen der ersten Generation gleich (GG × gg → alle Gg, gelb). 2. <strong>Spaltungsregel</strong>: Kreuzt man diese Mischerbigen untereinander, spalten die Nachkommen im Verhältnis 3 : 1 auf (3 gelb : 1 grün). 3. <strong>Unabhängigkeitsregel</strong>: Verschiedene Merkmale werden unabhängig voneinander vererbt und können neu kombiniert werden.",
				"Die <strong>Kombinationszüchtung</strong> nutzt die dritte Regel: Man kreuzt zwei Sorten mit verschiedenen erwünschten Merkmalen und liest unter den Nachkommen jene aus, die beide Merkmale reinerbig tragen. So entstehen z. B. ertragreiche und zugleich krankheitsresistente Getreidesorten.",
			],
			example: "Gg × Gg: Keimzellen G oder g von jedem Elternteil. Kombinationen: GG, Gg, gG, gg. Drei von vier haben mindestens ein G und sind gelb, eines ist gg und grün: 3 : 1. Bei 400 Nachkommen erwartet man etwa 300 gelbe und 100 grüne Samen.",
			rule: "Uniformitätsregel: reinerbig × reinerbig → alle Nachkommen gleich. Spaltungsregel: mischerbig × mischerbig → 3 : 1. Unabhängigkeitsregel: Merkmale werden unabhängig vererbt und lassen sich in der Kombinationszüchtung neu zusammenstellen.",
			formulas: [
				{ name: "Uniformitätsregel", html: "GG × gg → 4 Gg", quantities: "alle gelb" },
				{ name: "Spaltungsregel", html: "Gg × Gg → 1 GG : 2 Gg : 1 gg", quantities: "Phänotyp 3 gelb : 1 grün" },
				{ name: "Rückkreuzung", html: "Gg × gg → 2 Gg : 2 gg", quantities: "1 : 1" },
			],
			quiz: { q: "Welches Verhältnis der Phänotypen ergibt Gg × Gg?", right: "3 : 1", wrong: ["1 : 1", "alle gleich"], why: "Drei von vier Feldern enthalten das dominante G." },
			lab: mendelLab,
			exercises: [
				{
					id: "nachkommen",
					make: (rng, level) => {
						const total = rng.pick([200, 400, 800, 1200]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Aus der Kreuzung Gg × Gg gehen ${fmt(total, 0)} Erbsen hervor. Wie viele grüne (gg) erwartest du?`,
								given: [`${fmt(total, 0)} Nachkommen`, "Gg × Gg → 3 gelb : 1 grün"],
								hint: "Grün ist 1 von 4 Feldern: Anzahl : 4",
								answer: total / 4,
								unit: "",
								digits: 0,
								label: "grüne Erbsen",
								steps: ["Ein Viertel ist gg.", `${fmt(total, 0)} : 4`, `<strong>${fmt(total / 4, 0)}</strong>`],
								slips: [{ value: (3 * total) / 4, hint: "Das sind die gelben Erbsen." }],
							});
						}
						return numberTask(level, {
							prompt: `Ein Züchter kreuzt eine gelbe Erbse unbekannten Genotyps mit einer grünen (gg). Von ${fmt(total, 0)} Nachkommen sind etwa die Hälfte grün. Wie viele gelbe Nachkommen sind mischerbig (Gg)?`,
							given: [`${fmt(total, 0)} Nachkommen`, "etwa die Hälfte grün"],
							hint: "",
							answer: total / 2,
							unit: "",
							digits: 0,
							label: "Gg",
							steps: ["1 : 1 zeigt: Der gelbe Elternteil war Gg (Rückkreuzung).", `Alle gelben Nachkommen sind Gg: ${fmt(total, 0)} : 2`, `<strong>${fmt(total / 2, 0)}</strong>`],
						});
					},
				},
				choicePool("regeln", "Uniformität, Spaltung 3 : 1, Unabhängigkeit", [
					{ q: "Was bedeutet reinerbig?", right: "Beide Erbanlagen für ein Merkmal sind gleich.", wrong: ["Das Tier ist besonders sauber.", "Es gibt nur eine Erbanlage."], why: "GG oder gg." },
					{ q: "Was zeigt sich bei Gg im Phänotyp?", right: "das dominante Merkmal", wrong: ["das rezessive Merkmal", "eine Mischfarbe"], why: "G setzt sich durch." },
					{ q: "Was ergibt GG × gg?", right: "nur Gg", wrong: ["nur GG", "3 GG : 1 gg"], why: "Uniformitätsregel." },
				], [
					{ q: "Zwei gelbe Erbsen haben grüne Nachkommen. Was weißt du über die Eltern?", right: "Beide sind mischerbig (Gg).", wrong: ["Beide sind reinerbig gelb.", "Einer ist grün."], why: "Nur so kann gg entstehen." },
					{ q: "Warum braucht die Kombinationszüchtung oft mehrere Generationen?", right: "Erst unter den Enkeln finden sich Pflanzen, die beide Merkmale reinerbig tragen.", wrong: ["Weil Pflanzen sich nicht kreuzen lassen", "Weil Gene erst wachsen müssen"], why: "In der ersten Generation sind alle mischerbig." },
					{ q: "Was sagt die Unabhängigkeitsregel?", right: "Verschiedene Merkmale werden unabhängig voneinander vererbt.", wrong: ["Kinder sind unabhängig von den Eltern.", "Gene ändern sich ohne Grund."], why: "Darum lassen sie sich neu kombinieren." },
				]),
				choicePool("kombination", "Kreuzen, dann auslesen", [
					{ q: "Was ist das Ziel der Kombinationszüchtung?", right: "erwünschte Merkmale zweier Sorten in einer Sorte zu vereinen", wrong: ["eine Sorte unverändert zu erhalten", "Gene im Labor zu übertragen"], why: "Zum Beispiel Ertrag und Resistenz." },
					{ q: "Wer entdeckte die Regeln der Vererbung mit Erbsen?", right: "Gregor Mendel", wrong: ["Marie Curie", "Otto Hahn"], why: "Er veröffentlichte sie 1865." },
					{ q: "Wie schreibt man eine rezessive Anlage?", right: "mit kleinem Buchstaben", wrong: ["mit großem Buchstaben", "mit einer Zahl"], why: "g für grün." },
				], [
					{ q: "Sorte A: hoher Ertrag (EE), anfällig (rr). Sorte B: wenig Ertrag (ee), resistent (RR). Welche Pflanze sucht der Züchter?", right: "EERR", wrong: ["eerr", "EeRr"], why: "Reinerbig für beide Wunschmerkmale, damit sie sich unverändert vererben." },
					{ q: "Warum ist eine mischerbige Pflanze für eine neue Sorte ungünstig?", right: "Ihre Nachkommen spalten wieder auf und sind nicht einheitlich.", wrong: ["Weil sie keine Samen bildet", "Weil sie immer rezessiv aussieht"], why: "Spaltungsregel." },
					{ q: "Wie prüft ein Züchter, ob eine gelbe Erbse reinerbig ist?", right: "Er kreuzt sie mit einer grünen (gg): Treten grüne Nachkommen auf, war sie mischerbig.", wrong: ["Er schaut die Farbe genau an.", "Er kreuzt sie mit einer reinerbig gelben."], why: "Die Rückkreuzung macht den Genotyp sichtbar." },
				]),
			],
			done: "Du stellst Erbgänge in Kreuzungsschemata dar und erklärst Auslese und Kombination in der Züchtung.",
		},
		{
			id: "gentechnik",
			title: "Gentechnik: Chancen und Risiken",
			subtitle: "Beschreibe Methoden der Gentechnik mit Chancen und Risiken und begründe deinen Standpunkt.",
			section: "3.2",
			why: "Millionen Menschen mit Diabetes spritzen Insulin, das Bakterien herstellen. Gleichzeitig streiten Menschen darüber, ob man Erbgut verändern darf.",
			text: [
				"<strong>Gentechnik</strong> verändert das Erbgut gezielt im Labor. Beim <strong>Gentransfer</strong> schneidet ein Enzym (Genschere) ein Gen aus der DNA eines Lebewesens. Dieselbe Genschere öffnet einen kleinen DNA-Ring eines Bakteriums (Plasmid), sodass die Schnittenden passen. Das Gen wird eingesetzt und das Plasmid in Bakterien gebracht. Die Bakterien vermehren sich und bilden das fremde Eiweiß, z. B. menschliches <strong>Insulin</strong> für Menschen mit Diabetes.",
				"<strong>Chancen</strong>: Arzneimittel wie Insulin in großer Menge und rein, Pflanzen, die Schädlingen oder Trockenheit widerstehen, Forschung zu Krankheiten. <strong>Risiken und Bedenken</strong>: veränderte Gene könnten sich auf Wildpflanzen übertragen, Folgen für Ökosysteme sind schwer vorherzusagen, wenige Konzerne besitzen Patente auf Saatgut. In der EU gelten für gentechnisch veränderte Lebensmittel strenge Zulassungs- und Kennzeichnungsregeln.",
				"Die <strong>Präimplantationsdiagnostik</strong> (PID) untersucht Zellen eines im Labor erzeugten Embryos genetisch, bevor er in die Gebärmutter übertragen wird. In Deutschland ist sie nach dem Embryonenschutzgesetz (§ 3a) grundsätzlich verboten. Erlaubt ist sie nur, wenn ein hohes Risiko einer schwerwiegenden Erbkrankheit oder einer Tot- oder Fehlgeburt besteht, nach Beratung und mit Zustimmung einer Ethikkommission. Wie weit man gehen darf, ist eine Frage der Werte: Schutz des Embryos, Selbstbestimmung der Eltern, Sorge vor der Auswahl von Menschen.",
			],
			example: "Ein Mensch mit Diabetes bildet zu wenig Insulin. Früher gewann man es aus Bauchspeicheldrüsen von Schweinen und Rindern. Heute setzt man das menschliche Insulin-Gen in Bakterien ein; sie bilden in großen Tanks menschliches Insulin. Eine Chance, die kaum jemand ablehnt. Bei Mais, der ein Gift gegen Schädlinge bildet, sind die Meinungen dagegen geteilt.",
			rule: "Beim Gentransfer schneidet eine Genschere ein Gen heraus und setzt es in das Erbgut eines anderen Lebewesens ein. Gentechnik bietet Chancen (Insulin) und birgt Risiken (Ausbreitung, Abhängigkeit). Ein eigener Standpunkt nennt Fakten und die eigenen Werte.",
			formulas: [
				{ name: "Gentransfer", html: "Gen ausschneiden → Plasmid öffnen → Gen einsetzen → in Bakterium bringen → Vermehrung", quantities: "dieselbe Genschere für Gen und Plasmid" },
				{ name: "PID in Deutschland", html: "grundsätzlich verboten (ESchG § 3a)", quantities: "Ausnahme: hohes Risiko schwerer Erbkrankheit, Ethikkommission" },
			],
			quiz: { q: "Warum schneidet man Gen und Plasmid mit derselben Genschere?", right: "Dann passen die Schnittenden zusammen.", wrong: ["Weil es nur eine Genschere gibt", "Damit das Plasmid größer wird"], why: "Nur passende Enden lassen sich verbinden." },
			lab: geneLab,
			exercises: [
				choicePool("methoden", "ausschneiden, öffnen, einsetzen, übertragen, vermehren", [
					{ q: "Was ist ein Plasmid?", right: "ein kleiner DNA-Ring in Bakterien", wrong: ["ein Teil der Zellwand", "ein Organ des Menschen"], why: "Es dient als Transportmittel für das Gen." },
					{ q: "Welches Arzneimittel wird mit gentechnisch veränderten Bakterien hergestellt?", right: "Insulin", wrong: ["Penicillin aus Schimmelpilzen", "Aspirin aus Weidenrinde"], why: "Menschen mit Diabetes brauchen es." },
					{ q: "Was untersucht die Präimplantationsdiagnostik?", right: "das Erbgut eines Embryos im Labor vor der Übertragung in die Gebärmutter", wrong: ["das Blut von Erwachsenen", "die Gene von Pflanzen"], why: "Daher der Name: vor der Einnistung." },
				], [
					{ q: "Warum vermehren sich die veränderten Bakterien so gut für die Insulinproduktion?", right: "Bakterien teilen sich sehr schnell und geben das Plasmid weiter.", wrong: ["Weil Insulin sie wachsen lässt", "Weil sie Sauerstoff herstellen"], why: "So entstehen in kurzer Zeit Milliarden Insulinfabriken." },
					{ q: "Unter welcher Bedingung ist PID in Deutschland erlaubt?", right: "bei hohem Risiko einer schwerwiegenden Erbkrankheit, nach Beratung und Zustimmung einer Ethikkommission", wrong: ["immer, wenn die Eltern es wünschen", "nie, unter keinen Umständen"], why: "So regelt es § 3a Embryonenschutzgesetz." },
					{ q: "Was unterscheidet Gentechnik von Züchtung?", right: "Gene werden gezielt im Labor übertragen, auch zwischen Arten.", wrong: ["Gentechnik dauert länger.", "Züchtung verändert nie Erbgut."], why: "Züchtung wählt nur vorhandene Anlagen aus." },
				]),
				choicePool("chancen-risiken", "Fakten und Werte getrennt nennen", [
					{ q: "Welche Aussage nennt eine Chance der Gentechnik?", right: "Insulin lässt sich rein und in großer Menge herstellen.", wrong: ["Gene könnten sich auf Wildpflanzen übertragen.", "Saatgut wird patentiert."], why: "Die anderen beiden sind Risiken." },
					{ q: "Welche Aussage nennt ein Risiko?", right: "Veränderte Gene könnten sich unkontrolliert ausbreiten.", wrong: ["Pflanzen widerstehen Trockenheit.", "Arzneimittel werden billiger."], why: "Folgen für Ökosysteme sind schwer vorherzusagen." },
					{ q: "Was gehört zu einem begründeten Standpunkt?", right: "Fakten, Abwägung von Chancen und Risiken und die eigenen Werte", wrong: ["nur ein Bauchgefühl", "nur die Meinung der Freunde"], why: "So können andere ihn nachvollziehen." },
				], [
					{ q: "„Gentechnik ist unnatürlich und deshalb schlecht.“ Was ist an diesem Argument schwach?", right: "„Unnatürlich“ allein begründet noch nicht, dass etwas schadet; man muss Folgen prüfen.", wrong: ["Es ist ein Messergebnis.", "Gentechnik kommt in der Natur ständig vor."], why: "Auch Medikamente sind „unnatürlich“." },
					{ q: "Warum fordern viele eine Kennzeichnung gentechnisch veränderter Lebensmittel?", right: "Verbraucher sollen selbst entscheiden können.", wrong: ["Weil sie giftig sind", "Weil sie anders schmecken müssen"], why: "Das ist eine Frage der Wahlfreiheit." },
					{ q: "Welche Werte stehen bei der PID gegeneinander?", right: "Schutz des Embryos und Selbstbestimmung der Eltern", wrong: ["Preis und Geschmack", "Schnelligkeit und Größe"], why: "Darum ist sie eng geregelt." },
				]),
				{
					id: "bakterien",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.int(3, 6);
							return numberTask(level, {
								prompt: `Ein Bakterium mit dem Insulin-Gen teilt sich alle 20 Minuten. Wie viele Bakterien sind es nach ${n * 20} Minuten?`,
								given: ["eine Teilung alle 20 min", `${n * 20} min`],
								hint: "Teilungen = Zeit : 20 min; Anzahl = 2 hoch Teilungen",
								answer: 2 ** n,
								unit: "",
								digits: 0,
								label: "Bakterien",
								steps: [`${n * 20} : 20 = ${n} Teilungen`, `2<sup>${n}</sup>`, `<strong>${2 ** n}</strong>`],
								slips: [{ value: 2 * n, hint: "Jede Teilung verdoppelt die Zahl." }],
							});
						}
						const h = rng.pick([3, 4]);
						return numberTask(level, {
							prompt: `Ein Bakterium teilt sich alle 20 Minuten. Wie viele Bakterien entstehen in ${h} Stunden aus einem einzigen?`,
							given: ["eine Teilung alle 20 min", `${h} h`],
							hint: "",
							answer: 2 ** (3 * h),
							unit: "",
							digits: 0,
							label: "Bakterien",
							steps: [`${h} h = ${h * 60} min, also ${3 * h} Teilungen`, `2<sup>${3 * h}</sup>`, `<strong>${fmt(2 ** (3 * h), 0)}</strong>`],
							slips: [{ value: 2 ** h, hint: "Pro Stunde sind es drei Teilungen." }],
						});
					},
				},
			],
			done: "Du beschreibst Gentransfer und PID und wägst Chancen und Risiken der Gentechnik ab.",
		},
		{
			id: "humangenetik",
			title: "Humangenetik: Untersuchungen vor der Geburt",
			subtitle: "Diskutiere Möglichkeiten und Grenzen der Humangenetik am Beispiel der vorgeburtlichen Untersuchung.",
			section: "3.2",
			why: "Werdende Eltern können viel über ihr Kind erfahren, bevor es geboren wird. Was man wissen kann, ist das eine; was man wissen will und was daraus folgt, das andere.",
			text: [
				"Die <strong>Humangenetik</strong> untersucht die Vererbung beim Menschen. Ein Beispiel ist die <strong>vorgeburtliche Untersuchung</strong>: <strong>Ultraschall</strong> zeigt Größe und Organe des Kindes ohne Risiko. Ein <strong>Bluttest</strong> der Schwangeren findet Erbgut-Bruchstücke des Kindes und schätzt die Wahrscheinlichkeit z. B. einer Trisomie 21; er liefert keine Diagnose. Die <strong>Fruchtwasseruntersuchung</strong> entnimmt mit einer Nadel Fruchtwasser mit Zellen des Kindes; die Chromosomen werden gezählt. Sie ist genauer, hat aber ein kleines Risiko einer Fehlgeburt.",
				"<strong>Regeln</strong>: Nach dem Gendiagnostikgesetz (§ 15) sind vorgeburtliche genetische Untersuchungen nur zu medizinischen Zwecken erlaubt, nach Aufklärung und mit Einwilligung der Schwangeren; vorher und nachher wird beraten. Das Geschlecht darf erst nach der 12. Schwangerschaftswoche mitgeteilt werden. Jede Untersuchung ist freiwillig; es gibt auch ein <strong>Recht auf Nichtwissen</strong>. Das <strong>Embryonenschutzgesetz</strong> schützt Embryonen außerhalb des Körpers, z. B. vor Untersuchungen ohne medizinischen Grund.",
				"Bei der <strong>Stammbaumanalyse</strong> zeichnet man auf, wer in einer Familie ein Merkmal oder eine Krankheit hat (Kreis: Frau, Quadrat: Mann, ausgefüllt: betroffen). Daraus schließt man, wie das Merkmal vererbt wird und wie hoch das Risiko für Kinder ist. <strong>Grenzen</strong>: Viele Krankheiten lassen sich nicht vorhersagen oder behandeln; ein Ergebnis kann Eltern vor schwere Entscheidungen stellen. Die Diskussion verbindet Wissen mit Werten wie Lebensschutz, Selbstbestimmung und Respekt vor Menschen mit Behinderung.",
			],
			example: "Ein Bluttest zeigt ein erhöhtes Risiko für Trisomie 21. Das ist noch keine Diagnose. Die Eltern werden beraten und entscheiden, ob sie eine Fruchtwasseruntersuchung wollen, die sicher Auskunft gibt, aber ein kleines Risiko hat, oder ob sie darauf verzichten.",
			rule: "Vorgeburtliche Untersuchungen reichen vom risikofreien Ultraschall bis zur genauen, aber riskanteren Fruchtwasseruntersuchung. Sie sind freiwillig. Vorgeburtliche genetische Untersuchungen sind nur zu medizinischen Zwecken erlaubt und immer mit Aufklärung und genetischer Beratung verbunden (Gendiagnostikgesetz). Ein Bluttest liefert Wahrscheinlichkeiten, keine Diagnose.",
			formulas: [
				{ name: "Untersuchungen", html: "Ultraschall · Bluttest · Fruchtwasseruntersuchung", quantities: "ohne Risiko · Wahrscheinlichkeit · Diagnose mit kleinem Risiko" },
				{ name: "Stammbaum", html: "○ Frau · □ Mann · ausgefüllt: betroffen", quantities: "zeigt den Erbgang in einer Familie" },
			],
			quiz: { q: "Was liefert der Bluttest der Schwangeren auf Trisomie 21?", right: "eine Wahrscheinlichkeit, keine sichere Diagnose", wrong: ["eine sichere Diagnose", "das Geschlecht in der 6. Woche"], why: "Sicherheit bringt nur die Untersuchung der Zellen des Kindes." },
			lab: prenatalLab,
			exercises: [
				choicePool("untersuchungen", "Ultraschall: kein Risiko · Bluttest: Wahrscheinlichkeit · Fruchtwasser: Diagnose", [
					{ q: "Welche Untersuchung zählt die Chromosomen des Kindes?", right: "die Fruchtwasseruntersuchung", wrong: ["der Ultraschall", "das Abhören der Herztöne"], why: "Sie gewinnt Zellen des Kindes." },
					{ q: "Welche Untersuchung hat kein Risiko für das Kind?", right: "der Ultraschall", wrong: ["die Fruchtwasseruntersuchung", "keine"], why: "Schallwellen schaden dem Kind nicht." },
					{ q: "Wer entscheidet, ob eine vorgeburtliche genetische Untersuchung gemacht wird?", right: "die Schwangere nach Aufklärung und Beratung", wrong: ["allein der Arzt", "die Krankenkasse"], why: "Jede Untersuchung ist freiwillig." },
				], [
					{ q: "Warum gibt es ein Recht auf Nichtwissen?", right: "Niemand soll gezwungen werden, Ergebnisse zu erfahren, die er nicht wissen will.", wrong: ["Weil die Ergebnisse geheim sind", "Weil Ärzte nichts sagen dürfen"], why: "Das schützt die Selbstbestimmung." },
					{ q: "Warum darf das Geschlecht erst nach der 12. Woche mitgeteilt werden?", right: "Damit es kein Grund für einen Schwangerschaftsabbruch wird.", wrong: ["Weil es vorher nicht feststeht", "Weil Ultraschall vorher nicht geht"], why: "So regelt es das Gendiagnostikgesetz." },
					{ q: "Wo liegt eine Grenze der vorgeburtlichen Untersuchung?", right: "Viele Krankheiten lassen sich nicht erkennen oder behandeln.", wrong: ["Sie erkennt jede Krankheit sicher.", "Sie ist immer ohne Risiko."], why: "Ein unauffälliges Ergebnis ist keine Garantie." },
				]),
				{
					id: "stammbaum",
					make: (rng, level) => {
						const n = rng.pick([4, 8, 12]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Beide Eltern sind gesunde Überträger (Aa) einer rezessiv vererbten Krankheit. Wie groß ist für jedes Kind die Wahrscheinlichkeit, krank (aa) zu sein, in Prozent?`,
								given: ["Aa × Aa", "krank nur bei aa"],
								hint: "Kreuzungsschema: 1 von 4 Feldern ist aa.",
								answer: 25,
								unit: "%",
								digits: 0,
								steps: ["Felder: AA, Aa, aA, aa.", "1 von 4 = 1 : 4", "<strong>25 %</strong>"],
								slips: [{ value: 50, hint: "Mischerbige (Aa) sind nicht krank." }, { value: 75, hint: "Das ist der Anteil der Gesunden." }],
							});
						}
						return numberTask(level, {
							prompt: `In einer Studie haben ${n * 4} Kinder Eltern, die beide Überträger (Aa) einer rezessiven Krankheit sind. Wie viele Kinder sind im Mittel gesunde Überträger (Aa)?`,
							given: [`${n * 4} Kinder`, "Aa × Aa"],
							hint: "",
							answer: n * 2,
							unit: "",
							digits: 0,
							label: "Kinder",
							steps: ["Aa liegt in 2 von 4 Feldern vor: 50 %.", `${n * 4} · 0,5`, `<strong>${n * 2}</strong>`],
							slips: [{ value: n, hint: "Aa und aA sind beide mischerbig: zwei von vier Feldern." }, { value: n * 3, hint: "Gesund sind auch die AA; gefragt sind nur die Überträger." }],
						});
					},
				},
				choicePool("werte", "Wissen, Werte und Regeln", [
					{ q: "Was zeigt ein ausgefülltes Quadrat im Stammbaum?", right: "einen betroffenen Mann", wrong: ["eine gesunde Frau", "ein Kind ohne Geschlecht"], why: "Quadrat: Mann, ausgefüllt: betroffen." },
					{ q: "Welches Gesetz regelt genetische Untersuchungen vor der Geburt?", right: "das Gendiagnostikgesetz", wrong: ["das Jugendschutzgesetz", "das Straßenverkehrsgesetz"], why: "§ 15 regelt vorgeburtliche Untersuchungen." },
					{ q: "Was gehört vor jede vorgeburtliche genetische Untersuchung?", right: "Aufklärung und Beratung", wrong: ["eine Operation", "eine Impfung"], why: "Die Schwangere muss wissen, worauf sie sich einlässt." },
				], [
					{ q: "„Ein Bluttest auf Trisomie 21 sollte Pflicht sein.“ Was ist das für eine Aussage?", right: "eine ethische Forderung, über die man streiten kann", wrong: ["eine naturwissenschaftliche Tatsache", "eine geltende Regel"], why: "Heute ist jede Untersuchung freiwillig." },
					{ q: "Welches Argument nennen Verbände von Menschen mit Behinderung oft?", right: "Massentests könnten den Druck erhöhen, nur „perfekte“ Kinder zu bekommen.", wrong: ["Tests sind zu billig.", "Ultraschall ist gefährlich."], why: "Es geht um Respekt und Gleichwertigkeit." },
					{ q: "Was schützt das Embryonenschutzgesetz?", right: "Embryonen außerhalb des Körpers vor missbräuchlicher Nutzung", wrong: ["Schwangere vor dem Rauchen", "Kinder vor Alkohol"], why: "Es regelt auch die PID." },
				]),
			],
			done: "Du beschreibst vorgeburtliche Untersuchungen und diskutierst Möglichkeiten und Grenzen der Humangenetik.",
		},
	],
);
