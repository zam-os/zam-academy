import { fmt } from "../exercises/format";
import { BARKS, ERAS, FOSSILS, MUTATION_OPTIONS, OUT_OF_AFRICA, aliveAt, darkShare } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const fossilLab: LabDefinition = {
	kind: "fossil-layers",
	title: "Fossilien in Gesteinsschichten",
	intro: "Wähle ein Fossil und ordne es dem Erdzeitalter zu, in dem es lebte. Unten liegen die ältesten Schichten.",
	params: [select("fossil", "Fossil", FOSSILS.map((f) => f.name)), select("era", "Erdzeitalter", ERAS.map((e) => e.name))],
	readouts: [
		{ key: "verdict", label: "Rückmeldung", emphasis: true, compute: (v) => {
			if (!v.fossil) return "Wähle ein Fossil.";
			if (!v.era) return "Wähle ein Erdzeitalter.";
			return v.era === FOSSILS[v.fossil].era ? "Richtig eingeordnet." : "Noch nicht: Lies den Steckbrief des Fossils.";
		} },
		{ key: "kind", label: "Art des Fundes", compute: (v) => FOSSILS[v.fossil].kind || "–" },
		{ key: "note", label: "Steckbrief", compute: (v) => FOSSILS[v.fossil].note || "Wähle ein Fossil." },
	],
	goals: [
		goal("trilobite", "Ordne den Trilobiten seinem Erdzeitalter zu.", (v) => v.fossil === 1 && v.era === 1),
		goal("archaeopteryx", "Ordne die Übergangsform Archaeopteryx ein.", (v) => v.fossil === 3 && v.era === 2),
		goal("mammoth", "Ordne das Mammut ein.", (v) => v.fossil === 5 && v.era === 3),
	],
};

const selectionLab: LabDefinition = {
	kind: "selection",
	title: "Birkenspanner: Mutation und Selektion",
	intro: "Birkenspanner ruhen tagsüber auf Baumrinde. Vögel finden vor allem Falter, die sich von der Rinde abheben (Modell: 30 % von ihnen werden gefressen). Stelle die Rinde ein, ob es die dunkle Form durch Mutation gibt, und lass Generationen vergehen.",
	params: [select("bark", "Baumrinde", BARKS), select("mut", "dunkle Form durch Mutation", MUTATION_OPTIONS), slider("gen", "Generationen", 0, 20, 0, "", 1)],
	readouts: [
		{ key: "share", label: "Anteil dunkler Falter", unit: "%", digits: 1, emphasis: true, compute: (v) => darkShare(v.bark === 1, v.mut === 0, v.gen) * 100 },
		{ key: "fit", label: "besser getarnt", compute: (v) => (v.bark === 1 ? "dunkle Falter" : "helle Falter") },
	],
	goals: [
		goal("industrial", "Lass auf dunkler Rinde die dunkle Form zur Mehrheit werden.", (v) => v.bark === 1 && v.mut === 0 && darkShare(true, true, v.gen) > 0.5),
		goal("no-mutation", "Zeige, dass Selektion ohne Mutation nichts Neues hervorbringt (mindestens 10 Generationen).", (v) => v.bark === 1 && v.mut === 1 && v.gen >= 10),
		goal("clean-air", "Zeige, dass die dunkle Form auf heller Rinde unter 1 % sinkt.", (v) => v.bark === 0 && v.mut === 0 && darkShare(false, true, v.gen) < 0.01),
	],
};

/** The youngest hominin alive at time t, if the model shows one. */
function latest(t: number) {
	const alive = aliveAt(t);
	return alive[alive.length - 1];
}

const humanLab: LabDefinition = {
	kind: "human-evolution",
	title: "Zeitleiste der Menschwerdung",
	intro: "Schiebe den Regler durch die Zeit, von 7 Millionen Jahren vor heute bis heute. Die Balken zeigen, wann welche Vor- und Frühmenschen lebten (gerundete Werte; das Modell zeigt nicht alle bekannten Arten).",
	params: [slider("t", "Mio. Jahre vor heute", 0, 7, 7, "", 0.1)],
	readouts: [
		{ key: "alive", label: "lebten damals", emphasis: true, compute: (v) => aliveAt(v.t).map((h) => h.name).join(", ") || "weitere Arten, die das Modell nicht zeigt" },
		{ key: "step", label: "Entwicklungsschritt", compute: (v) => latest(v.t)?.step ?? "–" },
		{ key: "brain", label: "Gehirnvolumen etwa", unit: "cm³", digits: 0, compute: (v) => latest(v.t)?.brain ?? 0 },
	],
	goals: [
		goal("lucy", "Stelle eine Zeit ein, in der Australopithecus („Lucy“) aufrecht ging.", (v) => v.t <= 3.9 && v.t >= 2.9),
		goal("out-of-africa", "Finde eine Zeit, in der Homo erectus schon außerhalb Afrikas lebte, es aber noch keinen Homo sapiens gab.", (v) => v.t <= OUT_OF_AFRICA && v.t > 0.3),
		goal("together", "Finde eine Zeit, in der Neandertaler und Homo sapiens gleichzeitig lebten.", (v) => v.t <= 0.3 && v.t >= 0.04),
	],
};

export const STAGE_EVOLUTION = makeStage(
	{
		id: "evolution",
		stageNumber: 5,
		title: "Vererbung und Evolution",
		subtitle: "Fossilien, Evolutionsfaktoren und die Stammesgeschichte des Menschen",
		icon: "🦴",
		accent: "#4d7c0f",
		badgeTitle: "Evolutions-Forscher",
		lehrplanLabel: "NT M10 · 3.3 Vererbung, Evolution",
	},
	[
		{
			id: "fossilien",
			title: "Fossilien und Erdzeitalter",
			subtitle: "Ordne Leitfossilien erdgeschichtlich ein, um den Verlauf der Stammesentwicklung zu beschreiben.",
			section: "3.3",
			why: "Versteinerungen sind die Zeitzeugen der Evolution. Wer sie lesen kann, sieht, wie sich das Leben über Hunderte Millionen Jahre verändert hat, vom Meer an Land und vom Reptil zum Vogel.",
			text: [
				"<strong>Fossilien</strong> sind Reste oder Spuren von Lebewesen aus früheren Zeiten: versteinerte Schalen und Knochen, Abdrücke, Fußspuren oder Tiere in Bernstein und Eis. Sie entstehen meist, wenn ein Lebewesen schnell von Schlamm oder Sand bedeckt wird. In <strong>Gesteinsschichten</strong> liegen die älteren Schichten in der Regel unten, die jüngeren oben.",
				"<strong>Leitfossilien</strong> sind Fossilien von Arten, die nur kurze Zeit lebten, aber weit verbreitet und häufig waren. Findet man sie, weiß man, wie alt die Schicht ist. Beispiele: <strong>Trilobiten</strong> für das <strong>Erdaltertum</strong> (vor 541 bis 252 Mio. Jahren), <strong>Ammoniten</strong> für das <strong>Erdmittelalter</strong> (vor 252 bis 66 Mio. Jahren). Danach folgt die <strong>Erdneuzeit</strong> (seit 66 Mio. Jahren), das Zeitalter der Säugetiere.",
				"Die Fossilien zeigen eine Reihenfolge: Zuerst gab es nur Lebewesen im Wasser, dann Fische, Amphibien, Reptilien, später Säugetiere und Vögel. <strong>Übergangsformen</strong> haben Merkmale zweier Tiergruppen und zeigen <strong>stammesgeschichtliche Verwandtschaft</strong>: Der <strong>Archaeopteryx</strong> hatte Federn wie ein Vogel, aber Zähne, Krallen an den Flügeln und eine lange Schwanzwirbelsäule wie ein Reptil. Der <strong>Quastenflosser</strong> hat kräftige, knochige Flossen, ähnlich den Vorfahren der ersten Landwirbeltiere.",
			],
			example: "In einem Steinbruch findet man in einer tiefen Schicht Trilobiten und darüber eine Schicht mit Ammoniten. Die untere Schicht stammt aus dem Erdaltertum, mehr als 252 Mio. Jahre alt; die obere aus dem Erdmittelalter. Die Ammoniten-Schicht ist also jünger.",
			rule: "Fossilien sind Reste oder Spuren früherer Lebewesen; untere Schichten sind meist älter. Leitfossilien (kurze Zeit, weit verbreitet, häufig) bestimmen das Alter einer Schicht: Trilobit → Erdaltertum, Ammonit → Erdmittelalter. Übergangsformen wie Archaeopteryx zeigen die Verwandtschaft von Tiergruppen.",
			formulas: [
				{ name: "Erdzeitalter", html: "Erdaltertum (541 bis 252 Mio. Jahre) → Erdmittelalter (252 bis 66) → Erdneuzeit (seit 66)", quantities: "Angaben: vor … Mio. Jahren" },
				{ name: "Leitfossil", html: "kurze Lebenszeit der Art · weite Verbreitung · häufig", quantities: "" },
			],
			quiz: { q: "Warum ist der Archaeopteryx eine Übergangsform?", right: "Er hat Merkmale von Vögeln (Federn) und von Reptilien (Zähne, Schwanzwirbel).", wrong: ["Er lebte im Wasser und an Land.", "Er ist der älteste Vogel, der heute noch lebt."], why: "Übergangsformen verbinden zwei Tiergruppen." },
			lab: fossilLab,
			exercises: [
				choicePool("leitfossil", "Leitfossil: kurze Zeit, weit verbreitet, häufig", [
					{ q: "Was macht ein Fossil zum Leitfossil?", right: "Die Art lebte nur kurze Zeit, war aber weit verbreitet und häufig.", wrong: ["Es ist besonders groß.", "Die Art lebt heute noch."], why: "Dann datiert es eine Schicht genau." },
					{ q: "Welches Leitfossil steht für das Erdaltertum?", right: "der Trilobit", wrong: ["das Mammut", "der Ammonit"], why: "Trilobiten starben am Ende des Erdaltertums aus." },
					{ q: "Welche Schicht ist in der Regel älter?", right: "die untere", wrong: ["die obere", "immer die dickste"], why: "Schichten lagern sich übereinander ab." },
				], [
					{ q: "In einer Schicht liegen Ammoniten, darunter Trilobiten. Was folgt?", right: "Die Trilobiten-Schicht ist älter als die Ammoniten-Schicht.", wrong: ["Beide Schichten sind gleich alt.", "Die Ammoniten-Schicht ist älter."], why: "Erdaltertum vor Erdmittelalter." },
					{ q: "Warum eignet sich eine Art, die 100 Mio. Jahre unverändert lebte, schlecht als Leitfossil?", right: "Sie grenzt das Alter einer Schicht kaum ein.", wrong: ["Weil sie zu klein ist", "Weil sie nicht versteinert"], why: "Leitfossilien brauchen eine kurze Lebenszeit." },
					{ q: "Was zeigt die Reihenfolge der Fossilien in den Schichten?", right: "Das Leben hat sich im Laufe der Erdgeschichte verändert.", wrong: ["Alle Lebewesen entstanden gleichzeitig.", "Tiere wurden immer kleiner."], why: "Fossilien belegen die Evolution." },
				]),
				choicePool("uebergangsform", "Übergangsform: Merkmale zweier Gruppen", [
					{ q: "Welches Merkmal des Archaeopteryx ist vogeltypisch?", right: "Federn", wrong: ["Zähne", "lange Schwanzwirbelsäule"], why: "Zähne und Schwanz sind reptilientypisch." },
					{ q: "Zwischen welchen Gruppen vermittelt der Quastenflosser?", right: "Fischen und Landwirbeltieren", wrong: ["Vögeln und Säugetieren", "Insekten und Fischen"], why: "Seine knochigen Flossen ähneln Beinen." },
					{ q: "Was ist ein Fossil?", right: "ein Rest oder eine Spur eines Lebewesens aus früherer Zeit", wrong: ["ein besonders schöner Stein", "ein heute lebendes Tier"], why: "Auch Fußspuren zählen." },
				], [
					{ q: "Was belegen Übergangsformen?", right: "dass Tiergruppen gemeinsame Vorfahren haben", wrong: ["dass Arten sich nie ändern", "dass alle Tiere fliegen konnten"], why: "Sie zeigen stammesgeschichtliche Verwandtschaft." },
					{ q: "Warum findet man selten Fossilien von Quallen?", right: "Sie haben keine harten Teile, die versteinern könnten.", wrong: ["Weil es früher keine Quallen gab", "Weil Quallen zu groß sind"], why: "Harte Teile erhalten sich am besten." },
					{ q: "Ein Mammut wurde mit Fell im Dauerfrostboden gefunden. Was ist daran besonders?", right: "Es ist kein versteinerter Rest, sondern im Eis erhalten.", wrong: ["Es lebte im Erdaltertum.", "Es ist ein Leitfossil des Erdmittelalters."], why: "Fossilien können auch im Eis erhalten bleiben." },
				]),
				{
					id: "zeitspanne",
					make: (rng, level) => {
						if (level === 1) {
							const pair = rng.pick([[541, 252, "Erdaltertum"], [252, 66, "Erdmittelalter"]] as const);
							const span = pair[0] - pair[1];
							return numberTask(level, {
								prompt: `Das ${pair[2]} dauerte von vor ${pair[0]} bis vor ${pair[1]} Mio. Jahren. Wie viele Millionen Jahre dauerte es?`,
								given: [`Beginn: vor ${pair[0]} Mio. Jahren`, `Ende: vor ${pair[1]} Mio. Jahren`],
								hint: "Dauer = Beginn − Ende",
								answer: span,
								unit: "Mio. Jahre",
								digits: 0,
								steps: ["Die größere Zahl liegt weiter zurück.", `${pair[0]} − ${pair[1]}`, `<strong>${span} Mio. Jahre</strong>`],
								slips: [{ value: pair[0] + pair[1], hint: "Ziehe das Ende vom Beginn ab." }],
							});
						}
						const day = 4600;
						const event = rng.pick([[541, "Beginn des Erdaltertums"], [252, "Beginn des Erdmittelalters"], [66, "Beginn der Erdneuzeit"]] as const);
						const minutes = (event[0] / day) * 24 * 60;
						return numberTask(level, {
							prompt: `Die Erde ist etwa ${fmt(day, 0)} Mio. Jahre alt. Stell dir ihre Geschichte als einen Tag mit 24 Stunden vor. Wie viele Minuten vor Mitternacht liegt der ${event[1]} (vor ${event[0]} Mio. Jahren)?`,
							given: [`Erdalter ${fmt(day, 0)} Mio. Jahre = 24 h`, `vor ${event[0]} Mio. Jahren`],
							hint: "",
							answer: minutes,
							unit: "min",
							digits: 1,
							steps: [`Anteil: ${event[0]} : ${fmt(day, 0)}; ein Tag hat 24 · 60 = 1440 min`, `${event[0]} : ${fmt(day, 0)} · 1440 min`, `<strong>${fmt(minutes, 1)} min</strong> vor Mitternacht: Tiere mit harten Schalen und Knochen erscheinen erst spät am Tag.`],
							slips: [{ value: (event[0] / day) * 24, hint: "Das sind Stunden; rechne in Minuten um." }],
						});
					},
				},
			],
			done: "Du ordnest Leitfossilien den Erdzeitaltern zu und erklärst Übergangsformen.",
		},
		{
			id: "evolutionsfaktoren",
			title: "Mutation, Selektion, Isolation",
			subtitle: "Beschreibe Mutation, Selektion und Isolation als Evolutionsfaktoren, um die Bildung neuer Arten zu erklären.",
			section: "3.3",
			why: "Warum sind Eisbären weiß und Birkenspanner manchmal schwarz? Warum gibt es auf jeder Insel andere Finken? Drei Evolutionsfaktoren erklären, wie sich Lebewesen verändern und neue Arten entstehen.",
			text: [
				"<strong>Charles Darwin</strong> (1809 bis 1882) beobachtete auf seiner Weltreise, besonders auf den Galápagos-Inseln, dass sich Arten von Insel zu Insel unterscheiden. 1859 veröffentlichte er seine Theorie: Lebewesen einer Art unterscheiden sich, es entstehen mehr Nachkommen, als überleben können, und die am besten angepassten überleben und vermehren sich häufiger.",
				"<ul><li><strong>Mutation</strong>: zufällige Veränderung der Erbinformation. Sie erzeugt neue Merkmale, z. B. einen dunklen Birkenspanner. Mutationen sind ungerichtet: Sie entstehen nicht, weil ein Lebewesen sie braucht.</li><li><strong>Selektion</strong> (Auslese): Die Umwelt entscheidet, welche Lebewesen mehr Nachkommen haben. Fressfeinde, Klima oder Nahrung wirken als Selektionsfaktoren. Gut angepasste Merkmale werden über Generationen häufiger.</li><li><strong>Isolation</strong>: Teile einer Art werden getrennt, z. B. durch Meer, Gebirge oder verschiedene Paarungszeiten. Sie können sich nicht mehr miteinander fortpflanzen und entwickeln sich getrennt weiter. Nach langer Zeit können sie sich nicht mehr kreuzen: Eine neue <strong>Art</strong> ist entstanden.</li></ul>",
				"Beispiel <strong>Birkenspanner</strong>: Im 19. Jahrhundert färbte Ruß aus Fabriken in England die Baumrinde dunkel. Die seltene dunkle Form, durch Mutation entstanden, war dort besser getarnt und wurde innerhalb weniger Jahrzehnte häufiger. Als die Luft sauberer wurde, kehrte sich das um. Beispiel <strong>Darwinfinken</strong>: Vorfahren vom Festland besiedelten die Inseln; isoliert und unter unterschiedlicher Nahrung entstanden Arten mit verschiedenen Schnäbeln.",
			],
			example: "Im Modell beginnt die dunkle Form mit 5 % auf dunkler Rinde. Vögel fressen 30 % der hellen, aber keine dunklen Falter. Nach einer Generation: dunkel 5 · 1 = 5, hell 95 · 0,7 = 66,5; Anteil dunkel 5 : (5 + 66,5) ≈ 7,0 %. Nach 9 Generationen sind es über 50 %. Ohne Mutation gibt es keine dunklen Falter: Selektion hat nichts, was sie auswählen könnte.",
			rule: "Mutation erzeugt zufällig neue Merkmale; Selektion lässt die besser Angepassten häufiger Nachkommen haben; Isolation trennt Populationen, sodass sie sich getrennt entwickeln. Zusammen führen sie über viele Generationen zu neuen Arten (Darwin, 1859).",
			formulas: [
				{ name: "Evolutionsfaktoren", html: "Mutation → Selektion → (bei Isolation) neue Art", quantities: "" },
				{ name: "Anteil nach einer Generation", html: "Anteil = überlebende dunkle : alle überlebenden", quantities: "Modell Birkenspanner" },
			],
			quiz: { q: "Warum entstehen Mutationen nicht, „weil“ ein Lebewesen sie braucht?", right: "Mutationen sind zufällig; die Selektion wählt danach die passenden aus.", wrong: ["Weil Lebewesen ihre Gene selbst ändern", "Weil Mutationen nur im Alter entstehen"], why: "Erst Zufall, dann Auslese." },
			lab: selectionLab,
			exercises: [
				choicePool("faktoren", "Mutation: zufällig neu · Selektion: Umwelt wählt aus · Isolation: Trennung", [
					{ q: "Was ist eine Mutation?", right: "eine zufällige Veränderung der Erbinformation", wrong: ["eine Anpassung, die ein Tier lernt", "die Trennung zweier Gruppen"], why: "Sie ist die Quelle neuer Merkmale." },
					{ q: "Was bedeutet Selektion?", right: "Die Umwelt bestimmt, wer mehr Nachkommen hat.", wrong: ["Alle Tiere haben gleich viele Nachkommen.", "Tiere wählen ihr Aussehen."], why: "Gut Angepasste vermehren sich häufiger." },
					{ q: "Was bewirkt Isolation?", right: "Getrennte Gruppen entwickeln sich unabhängig weiter.", wrong: ["Alle Gruppen werden gleich.", "Mutationen hören auf."], why: "Ohne Kreuzung gehen die Wege auseinander." },
				], [
					{ q: "Warum wurden dunkle Birkenspanner in Industriegebieten häufiger?", right: "Auf rußiger Rinde wurden sie seltener von Vögeln gefressen.", wrong: ["Der Ruß färbte die Falter schwarz.", "Dunkle Falter legen mehr Eier."], why: "Selektion durch Fressfeinde." },
					{ q: "Darwinfinken haben auf verschiedenen Inseln verschiedene Schnäbel. Welche Faktoren erklären das?", right: "Isolation auf den Inseln und Selektion durch die Nahrung", wrong: ["Die Finken haben ihre Schnäbel trainiert.", "Nur der Zufall, ohne Auslese"], why: "Isolierte Gruppen passten sich ihrer Nahrung an." },
					{ q: "Woran erkennt man, dass zwei Gruppen zu verschiedenen Arten geworden sind?", right: "Sie können keine fruchtbaren Nachkommen mehr miteinander haben.", wrong: ["Sie haben verschiedene Farben.", "Sie leben in verschiedenen Ländern."], why: "Das ist die biologische Definition einer Art. Bei sehr eng verwandten Gruppen ist die Grenze manchmal unscharf." },
				]),
				choicePool("darwin", "Darwin: Vielfalt, Überproduktion, Auslese", [
					{ q: "Wo machte Darwin wichtige Beobachtungen zur Entstehung der Arten?", right: "auf den Galápagos-Inseln", wrong: ["in den Alpen", "am Nordpol"], why: "Dort unterscheiden sich Arten von Insel zu Insel." },
					{ q: "Welche Beobachtung gehört zu Darwins Theorie?", right: "Es entstehen mehr Nachkommen, als überleben können.", wrong: ["Alle Nachkommen überleben.", "Lebewesen einer Art sind alle gleich."], why: "Daraus folgt der Wettbewerb ums Überleben." },
					{ q: "Was meint Darwin mit „Überleben der am besten Angepassten“?", right: "Wer zu seiner Umwelt passt, hat mehr Nachkommen.", wrong: ["Der Stärkste gewinnt jeden Kampf.", "Die Größten überleben immer."], why: "Angepasst ist nicht gleich stark." },
				], [
					{ q: "Bakterien werden gegen ein Antibiotikum widerstandsfähig. Wie erklärt die Evolutionstheorie das?", right: "Einige hatten durch Mutation eine Resistenz; sie überleben die Behandlung und vermehren sich.", wrong: ["Die Bakterien lernen das Antibiotikum kennen.", "Das Antibiotikum macht Bakterien stärker."], why: "Selektion an einem Beispiel aus der Medizin." },
					{ q: "Warum ist die Evolution nur über viele Generationen sichtbar?", right: "Gut angepasste Merkmale werden mit jeder Generation nur etwas häufiger.", wrong: ["Weil Mutationen nur alle 1000 Jahre auftreten", "Weil Selektion nur im Winter wirkt"], why: "Kleine Vorteile summieren sich." },
					{ q: "Was zeigt die Rückkehr der hellen Birkenspanner nach Luftreinhaltung?", right: "Selektion wirkt in beide Richtungen, je nach Umwelt.", wrong: ["Die dunklen Falter sind ausgestorben, weil sie mutiert sind.", "Evolution läuft nur in eine Richtung."], why: "Die Umwelt bestimmt, was passt." },
				]),
				{
					id: "selektion-rechnen",
					make: (rng, level) => {
						if (level === 1) {
							const dark = rng.pick([10, 20, 30]);
							const light = 100 - dark;
							const survivors = dark + light * 0.7;
							const share = (dark / survivors) * 100;
							return numberTask(level, {
								prompt: `Auf dunkler Rinde sitzen ${dark} dunkle und ${light} helle Birkenspanner. Vögel fressen 30 % der hellen, keine dunklen. Wie viel Prozent der Überlebenden sind dunkel?`,
								given: [`${dark} dunkle`, `${light} helle, davon überleben 70 %`],
								hint: "Anteil = dunkle : alle Überlebenden · 100",
								answer: share,
								unit: "%",
								digits: 1,
								steps: [`Überlebende: ${dark} + ${light} · 0,7 = ${fmt(survivors, 1)}`, `${dark} : ${fmt(survivors, 1)} · 100`, `<strong>${fmt(share, 1)} %</strong> statt vorher ${dark} %`],
								slips: [{ value: dark, hint: "Rechne erst aus, wie viele helle Falter überleben." }],
							});
						}
						const gens = rng.pick([1, 2]);
						const p = darkShare(true, true, gens) * 100;
						return numberTask(level, {
							prompt: `Anfangs sind 5 % der Birkenspanner dunkel. Auf dunkler Rinde werden in jeder Generation 30 % der hellen gefressen, keine dunklen. Wie viel Prozent sind nach ${gens} Generation${gens > 1 ? "en" : ""} dunkel?`,
							given: ["Start: 5 % dunkel", "hell: 70 % überleben"],
							hint: "",
							answer: p,
							unit: "%",
							digits: 1,
							steps: ["Pro Generation: dunkel : (dunkel + hell · 0,7)", gens === 1 ? "5 : (5 + 95 · 0,7) = 5 : 71,5" : `nach Generation 1: ${fmt(darkShare(true, true, 1) * 100, 1)} %; das Gleiche noch einmal`, `<strong>${fmt(p, 1)} %</strong>`],
							slips: [{ value: 5, hint: "Die hellen Falter werden weniger, also steigt der Anteil der dunklen." }],
						});
					},
				},
			],
			done: "Du erklärst mit Mutation, Selektion und Isolation, wie sich Arten verändern und neue entstehen.",
		},
		{
			id: "stammesgeschichte-mensch",
			title: "Die Stammesgeschichte des Menschen",
			subtitle: "Beschreibe die Entwicklungsgeschichte des Menschen an einem Stammbaum und erkläre wichtige Entwicklungsschritte und ihre Vorteile.",
			section: "3.3",
			why: "Woher kommen wir? Fossilien aus Afrika, Europa und Asien erzählen eine Geschichte von etwa 7 Millionen Jahren: vom aufrechten Gang über die ersten Werkzeuge bis zur Besiedlung der ganzen Erde.",
			text: [
				"Mensch und Schimpanse stammen <strong>nicht voneinander</strong> ab, sondern haben <strong>gemeinsame Vorfahren</strong>, die vor etwa 6 bis 7 Millionen Jahren in Afrika lebten. Danach trennten sich die Linien. Der <strong>Stammbaum</strong> des Menschen ist eher ein Busch: Oft lebten mehrere Arten gleichzeitig, viele starben aus.",
				"<ul><li><strong>Aufrechter Gang</strong> (Australopithecus, „Lucy“, vor etwa 3,2 Mio. Jahren): Die Hände werden frei zum Tragen von Nahrung und Kindern; man sieht weiter über das Gras. Das Gehirn ist noch so groß wie das eines Schimpansen.</li><li><strong>Werkzeuge</strong> (Homo habilis, ab etwa 2,4 Mio. Jahren): einfache Steinwerkzeuge zum Schneiden und Aufschlagen von Knochen; mehr energiereiche Nahrung.</li><li><strong>Feuer und Ausbreitung</strong> (Homo erectus, ab etwa 1,9 Mio. Jahren): Faustkeile, Nutzung des Feuers; gegartes Essen ist leichter verdaulich. Vor etwa 1,8 Mio. Jahren verlässt er Afrika.</li><li><strong>Neandertaler</strong> (vor etwa 400 000 bis 40 000 Jahren in Europa und Westasien): an Kälte angepasst, große Gehirne, Bestattungen.</li><li><strong>Homo sapiens</strong> (seit etwa 300 000 Jahren, aus Afrika): Sprache, Kunst, Schmuck; breitet sich ab etwa 70 000 Jahren von Afrika aus über die Erde aus (nach Amerika erst vor etwa 20 000 bis 15 000 Jahren) und traf dabei auf den Neandertaler.</li></ul>",
				"Homo sapiens und Neandertaler hatten gemeinsame Nachkommen; viele Menschen tragen heute etwas Neandertaler-Erbgut. Das zeigt eine <strong>Grenze des Artbegriffs</strong>: Nach der Regel bilden verschiedene Arten keine fruchtbaren Nachkommen. Bei so eng verwandten Gruppen, die erst seit kurzer Zeit getrennt sind, ist die Grenze aber unscharf. Forschende diskutieren deshalb, ob der Neandertaler eine eigene Art war.",
				"Mit der Zeit wurde das <strong>Gehirn</strong> größer (von etwa 450 auf etwa 1350 cm³), die Kiefer kleiner und die Kultur wichtiger: Wissen wird nicht nur vererbt, sondern weitergegeben. Heute lebt nur noch eine Menschenart: <strong>Homo sapiens</strong>.",
			],
			example: "Lucy lebte vor etwa 3,2 Mio. Jahren, der Homo erectus verließ Afrika vor etwa 1,8 Mio. Jahren. Dazwischen liegen 3,2 − 1,8 = 1,4 Mio. Jahre. Das Gehirn wuchs in dieser Zeit von etwa 450 auf etwa 950 cm³, also auf mehr als das Doppelte: 950 : 450 ≈ 2,1.",
			rule: "Mensch und Schimpanse haben gemeinsame Vorfahren. Wichtige Schritte: aufrechter Gang (Hände frei), Werkzeuge (mehr Nahrung), Feuer (gegarte Nahrung, Wärme), größeres Gehirn, Sprache und Kultur. Homo erectus verließ als Erster Afrika; Homo sapiens entstand in Afrika und besiedelte nach und nach die ganze Erde.",
			formulas: [
				{ name: "Reihenfolge", html: "aufrechter Gang → Steinwerkzeuge → Feuer, Ausbreitung → Sprache, Kunst", quantities: "" },
				{ name: "Gehirnvolumen", html: "Australopithecus ≈ 450 cm³ · Homo erectus ≈ 950 cm³ · Homo sapiens ≈ 1350 cm³", quantities: "gerundete Werte" },
			],
			quiz: { q: "Welche Aussage über Mensch und Schimpanse ist richtig?", right: "Sie haben gemeinsame Vorfahren.", wrong: ["Der Mensch stammt vom Schimpansen ab.", "Sie sind nicht verwandt."], why: "Die Linien trennten sich vor etwa 6 bis 7 Mio. Jahren." },
			lab: humanLab,
			exercises: [
				choicePool("schritte", "aufrechter Gang · Werkzeuge · Feuer · Gehirn · Sprache und Kultur", [
					{ q: "Welchen Vorteil brachte der aufrechte Gang?", right: "Die Hände wurden frei zum Tragen und Greifen.", wrong: ["Man konnte schneller schwimmen.", "Das Gehirn wurde sofort größer."], why: "Freie Hände sind die Voraussetzung für Werkzeuge." },
					{ q: "Welchen Vorteil brachte die Nutzung des Feuers?", right: "Gegarte Nahrung ist leichter verdaulich, Feuer wärmt und schützt.", wrong: ["Feuer machte das Fell dichter.", "Feuer ersetzte die Werkzeuge."], why: "Mehr Energie aus der Nahrung." },
					{ q: "Welche Menschenart lebt heute noch?", right: "Homo sapiens", wrong: ["Homo erectus", "der Neandertaler"], why: "Alle anderen sind ausgestorben." },
				], [
					{ q: "Warum gilt ein größeres Gehirn als Vorteil, obwohl es viel Energie braucht?", right: "Es ermöglicht Planung, Werkzeugbau und Sprache, die mehr Nahrung und Schutz bringen.", wrong: ["Weil es den Körper wärmt", "Weil es das Laufen erleichtert"], why: "Klugheit zahlt sich aus, wenn die Nahrung reicht." },
					{ q: "Warum ist der Stammbaum des Menschen eher ein Busch?", right: "Oft lebten mehrere Arten gleichzeitig, viele Linien starben aus.", wrong: ["Weil jede Art direkt aus der vorigen entstand", "Weil Menschen auf Bäumen lebten"], why: "Es gab keine einfache Kette." },
					{ q: "Was bedeutet es, dass Homo sapiens und Neandertaler gleichzeitig lebten?", right: "Der Neandertaler ist nicht der Vorfahr des heutigen Menschen, sondern ein Verwandter.", wrong: ["Der Neandertaler ist ein moderner Mensch mit Fell.", "Der Neandertaler entstand aus dem Homo sapiens."], why: "Sie hatten gemeinsame Vorfahren." },
				]),
				choicePool("ausbreitung", "Afrika → Asien und Europa → Australien → Amerika", [
					{ q: "Auf welchem Kontinent liegen die Ursprünge des Menschen?", right: "Afrika", wrong: ["Europa", "Australien"], why: "Dort fand man die ältesten Fossilien." },
					{ q: "Welche Art verließ als Erste Afrika?", right: "Homo erectus", wrong: ["Australopithecus", "Homo habilis"], why: "Vor etwa 1,8 Mio. Jahren." },
					{ q: "Wo lebte der Neandertaler?", right: "in Europa und Westasien", wrong: ["in Südamerika", "in der Antarktis"], why: "Er war an kaltes Klima angepasst." },
				], [
					{ q: "Was half Homo sapiens, sich über die ganze Erde auszubreiten?", right: "Sprache, Zusammenarbeit, Kleidung, Werkzeuge und Feuer", wrong: ["ein dichtes Fell", "besonders lange Arme"], why: "Kultur macht unabhängig vom Klima." },
					{ q: "Warum fanden Forschende Neandertaler-Erbgut im heutigen Menschen?", right: "Homo sapiens und Neandertaler hatten gemeinsame Nachkommen, als sie sich trafen.", wrong: ["Weil der Mensch vom Neandertaler abstammt", "Weil Erbgut durch die Luft übertragen wird"], why: "Beide Linien waren so eng verwandt, dass ihre Kinder fruchtbar waren; hier ist die Grenze zwischen Arten unscharf." },
					{ q: "Was zeigt ein Steinwerkzeug von vor 2 Mio. Jahren?", right: "Schon frühe Menschen planten und stellten Werkzeuge her.", wrong: ["Damals gab es Metall.", "Werkzeuge entstanden von selbst."], why: "Werkzeuge sind Spuren von Kultur." },
				]),
				{
					id: "zeitspannen-mensch",
					make: (rng, level) => {
						if (level === 1) {
							const pair = rng.pick([[3.2, 1.8, "Lucy", "dem Auszug des Homo erectus aus Afrika"], [1.8, 0.3, "dem Auszug des Homo erectus aus Afrika", "dem ersten Homo sapiens"]] as const);
							const span = pair[0] - pair[1];
							return numberTask(level, {
								prompt: `Wie viele Millionen Jahre liegen zwischen ${pair[2]} (vor ${fmt(pair[0], 1)} Mio. Jahren) und ${pair[3]} (vor ${fmt(pair[1], 1)} Mio. Jahren)?`,
								given: [`vor ${fmt(pair[0], 1)} Mio. Jahren`, `vor ${fmt(pair[1], 1)} Mio. Jahren`],
								hint: "Zeitspanne = früherer Wert − späterer Wert",
								answer: span,
								unit: "Mio. Jahre",
								digits: 1,
								steps: ["Die größere Zahl liegt weiter zurück.", `${fmt(pair[0], 1)} − ${fmt(pair[1], 1)}`, `<strong>${fmt(span, 1)} Mio. Jahre</strong>`],
								slips: [{ value: pair[0] + pair[1], hint: "Ziehe die kleinere Zahl von der größeren ab." }],
							});
						}
						const pair = rng.pick([[450, 1350, "Australopithecus", "Homo sapiens"], [450, 950, "Australopithecus", "Homo erectus"], [600, 1350, "Homo habilis", "Homo sapiens"]] as const);
						const factor = pair[1] / pair[0];
						return numberTask(level, {
							prompt: `Das Gehirn von ${pair[2]} hatte etwa ${pair[0]} cm³, das von ${pair[3]} etwa ${fmt(pair[1], 0)} cm³. Wie viel Mal so groß ist das Gehirn von ${pair[3]}?`,
							given: [`${pair[2]}: ${pair[0]} cm³`, `${pair[3]}: ${fmt(pair[1], 0)} cm³`],
							hint: "",
							answer: factor,
							unit: "",
							digits: 2,
							steps: ["Faktor = größeres Volumen : kleineres Volumen", `${fmt(pair[1], 0)} : ${pair[0]}`, `<strong>${fmt(factor, 2)}‑mal</strong> so groß`],
							slips: [{ value: pair[1] - pair[0], hint: "Gesucht ist der Faktor, nicht der Unterschied." }],
						});
					},
				},
			],
			done: "Du beschreibst die Stammesgeschichte des Menschen und erklärst die Vorteile wichtiger Entwicklungsschritte.",
		},
	],
);
