import { fmt } from "../exercises/format";
import { DALTON_REACTIONS, SIGN_EXPERIMENTS, atomCount, balanceReading } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const signsLab: LabDefinition = {
	kind: "reaction-signs",
	title: "Reaktion oder nicht?",
	intro: "Wähle einen Versuch. Die Beobachtung zeigt, ob ein neuer Stoff entsteht.",
	params: [select("exp", "Versuch", SIGN_EXPERIMENTS.map((e) => e.name))],
	readouts: [
		{ key: "sign", label: "Beobachtung", compute: (v) => SIGN_EXPERIMENTS[v.exp].sign || "–" },
		{ key: "reaction", label: "Chemische Reaktion?", emphasis: true, compute: (v) => (v.exp === 0 ? "–" : SIGN_EXPERIMENTS[v.exp].reaction ? "ja: ein neuer Stoff entsteht" : "nein: kein neuer Stoff") },
		{ key: "note", label: "Erklärung", compute: (v) => SIGN_EXPERIMENTS[v.exp].note },
	],
	goals: [
		goal("gas", "Finde einen Versuch mit Gasentwicklung.", (v) => v.exp === 1),
		goal("solid", "Finde einen Versuch, bei dem ein Niederschlag entsteht.", (v) => v.exp === 3),
		goal("physical", "Finde einen Vorgang, der keine chemische Reaktion ist.", (v) => v.exp > 0 && !SIGN_EXPERIMENTS[v.exp].reaction),
	],
};

const daltonLab: LabDefinition = {
	kind: "dalton",
	title: "Das Kugelmodell nach Dalton",
	intro: "Jede Kugel steht für ein Atom. Schalte zwischen vorher und nachher um und zähle die Atome jeder Sorte.",
	params: [select("r", "Reaktion", DALTON_REACTIONS.map((r) => r.name)), select("step", "Zeitpunkt", ["vor der Reaktion", "nach der Reaktion"])],
	readouts: [
		{ key: "count", label: "Atome", emphasis: true, compute: (v) => Object.entries(atomCount(v.step ? DALTON_REACTIONS[v.r].after : DALTON_REACTIONS[v.r].before)).map(([k, n]) => n + " " + k).join(", ") },
		{ key: "teilchen", label: "Teilchen", digits: 0, compute: (v) => (v.step ? DALTON_REACTIONS[v.r].after : DALTON_REACTIONS[v.r].before).length },
	],
	goals: [
		goal("co2", "Zeige, wie aus Kohlenstoff und Sauerstoff Kohlenstoffdioxid wird.", (v) => v.r === 0 && v.step === 1),
		goal("fes", "Zeige die Teilchen von Eisensulfid nach der Reaktion.", (v) => v.r === 1 && v.step === 1),
		goal("water", "Zeige: Aus 3 Molekülen werden bei der Wasserbildung 2, aber die Atome bleiben.", (v) => v.r === 2 && v.step === 1),
	],
};

const massLab: LabDefinition = {
	kind: "mass-conservation",
	title: "Brausetablette auf der Waage",
	intro: "Ein Gefäß mit 100 g Wasser und eine Brausetablette mit 4 g stehen auf einer Waage. Bei der Reaktion entsteht das Gas Kohlenstoffdioxid (im Modell 1 g).",
	params: [select("closed", "Gefäß", ["offen", "geschlossen (Luftballon über der Öffnung)"]), slider("progress", "Reaktion abgelaufen", 0, 100, 0, "%", 25)],
	readouts: [
		{ key: "m", label: "Waage zeigt", unit: "g", digits: 2, emphasis: true, compute: (v) => balanceReading(v.closed, v.progress) },
		{ key: "gas", label: "entstandenes Gas", unit: "g", digits: 2, compute: (v) => v.progress / 100 },
		{ key: "where", label: "Das Gas", compute: (v) => (v.progress === 0 ? "noch keines entstanden" : v.closed ? "bleibt im Gefäß" : "entweicht in die Luft") },
	],
	goals: [
		goal("closed", "Lass die Reaktion im geschlossenen Gefäß vollständig ablaufen: Die Masse bleibt 104 g.", (v) => v.closed === 1 && v.progress === 100),
		goal("open", "Zeige, warum die Waage im offenen Gefäß weniger anzeigt.", (v) => v.closed === 0 && v.progress === 100),
		goal("half", "Zeige den Zustand nach der halben Reaktion im offenen Gefäß.", (v) => v.closed === 0 && v.progress === 50),
	],
};

const MASS_PAIRS = [
	{ a: "Magnesium", ma: 2.4, b: "Sauerstoff", mb: 1.6, p: "Magnesiumoxid" },
	{ a: "Eisen", ma: 5.6, b: "Schwefel", mb: 3.2, p: "Eisensulfid" },
	{ a: "Kupfer", ma: 6.4, b: "Schwefel", mb: 3.2, p: "Kupfersulfid" },
	{ a: "Kohlenstoff", ma: 1.2, b: "Sauerstoff", mb: 3.2, p: "Kohlenstoffdioxid" },
];

export const STAGE_REAKTIONEN = makeStage(
	{
		id: "reaktionen",
		stageNumber: 13,
		title: "Chemische Reaktionen erkennen",
		subtitle: "Kennzeichen, Kugelmodell und Erhaltung der Masse",
		icon: "🧪",
		accent: "#854d0e",
		badgeTitle: "Reaktionsdetektiv",
		lehrplanLabel: "NT8 · 4.2 Chemische Reaktionen",
	},
	[
		{
			id: "reaktion-erkennen",
			title: "Woran man eine chemische Reaktion erkennt",
			subtitle: "Beschreibe Phänomene chemischer Reaktionen im Alltag und das Kennzeichen Stoffumwandlung.",
			section: "4.2",
			why: "Rostendes Fahrrad, sprudelnde Brausetablette, gebackener Kuchen: Chemische Reaktionen passieren ständig um dich herum. Mit wenigen Merkmalen erkennst du sie.",
			text: [
				"Viele chemische Reaktionen zeigen sich durch auffällige <strong>Phänomene</strong>: Ein <strong>Gas</strong> entsteht (es sprudelt), es wird <strong>Wärme</strong> oder Licht frei, die <strong>Farbe</strong> ändert sich, oder aus zwei klaren Lösungen fällt ein fester Stoff aus (<strong>Niederschlag</strong>).",
				"Das entscheidende <strong>Kennzeichen</strong> einer chemischen Reaktion ist aber die <strong>Stoffumwandlung</strong>: Es entstehen neue Stoffe mit neuen Eigenschaften. Außerdem wird bei jeder Reaktion Energie umgewandelt; das zeigt die Stufe zur Reaktionsenergie.",
				"Nicht jede Veränderung ist eine Reaktion. Beim Schmelzen von Eis oder beim Lösen von Zucker bleibt der Stoff derselbe; nur sein Zustand oder seine Verteilung ändert sich. Das sind physikalische Vorgänge.",
			],
			example: "Eine Brausetablette in Wasser sprudelt. Das Gas ist Kohlenstoffdioxid, das vorher nicht da war: ein neuer Stoff, also eine chemische Reaktion. Ein Eiswürfel im Glas schmilzt dagegen nur: Aus festem Wasser wird flüssiges Wasser, kein neuer Stoff.",
			rule: "Kennzeichen einer chemischen Reaktion: Es entstehen neue Stoffe (Stoffumwandlung). Hinweise sind Gas, Wärme oder Licht, Farbänderung und Niederschlag.",
			formulas: [
				{ name: "Kennzeichen", html: "Stoffumwandlung: neue Stoffe mit neuen Eigenschaften", quantities: "dazu immer Energieumwandlung" },
				{ name: "Phänomene", html: "Gasentwicklung · Wärme oder Licht · Farbänderung · Niederschlag", quantities: "Hinweise, kein Beweis" },
			],
			quiz: { q: "Was ist das sichere Kennzeichen einer chemischen Reaktion?", right: "Es entstehen neue Stoffe.", wrong: ["Es wird warm.", "Es ändert sich der Aggregatzustand."], why: "Wärme gibt es auch ohne Reaktion, etwa beim Heizen." },
			lab: signsLab,
			exercises: [
				choicePool("erkennen", "Neuer Stoff? Dann Reaktion.", [
					{ q: "Welcher Vorgang ist eine chemische Reaktion?", right: "Ein Eisennagel rostet.", wrong: ["Butter schmilzt.", "Salz löst sich in Wasser."], why: "Rost ist ein neuer Stoff." },
					{ q: "Welches Phänomen zeigt eine Brausetablette in Wasser?", right: "Gasentwicklung", wrong: ["Niederschlag", "Lichtentwicklung"], why: "Es sprudelt." },
					{ q: "Welcher Vorgang ist keine chemische Reaktion?", right: "Wasser verdampft.", wrong: ["Holz verbrennt.", "Milch wird sauer."], why: "Wasserdampf ist immer noch Wasser." },
				], [
					{ q: "Beim Backen wird ein Teig braun und fest. Ist das eine chemische Reaktion?", right: "Ja, es entstehen neue Stoffe mit anderem Geschmack und anderer Farbe.", wrong: ["Nein, der Teig trocknet nur.", "Nein, er ändert nur seinen Aggregatzustand."], why: "Die Bräunung entsteht durch neue Stoffe." },
					{ q: "Eine Lampe wird warm und leuchtet. Ist das eine chemische Reaktion?", right: "Nein, es entsteht kein neuer Stoff.", wrong: ["Ja, weil Licht entsteht.", "Ja, weil Wärme entsteht."], why: "Wärme und Licht allein beweisen keine Reaktion." },
					{ q: "Zwei farblose Lösungen ergeben einen weißen Feststoff. Was beobachtest du?", right: "Einen Niederschlag als Hinweis auf eine Reaktion", wrong: ["Nur eine Verdünnung", "Eine Verdampfung"], why: "Ein fester, neuer Stoff fällt aus." },
				]),
				choicePool("phaenomene", "Gas, Wärme, Farbe, Niederschlag", [
					{ q: "Kupferblech wird in der Flamme schwarz. Welches Phänomen ist das?", right: "Farbänderung", wrong: ["Gasentwicklung", "Niederschlag"], why: "Schwarzes Kupferoxid entsteht." },
					{ q: "Eisenwolle glüht beim Anzünden. Welche Phänomene zeigt sie?", right: "Wärme- und Lichtentwicklung", wrong: ["Niederschlag und Gas", "Keine"], why: "Die Reaktion ist exotherm." },
					{ q: "Woran erkennst du Gasentwicklung?", right: "An aufsteigenden Bläschen", wrong: ["An einem festen Bodensatz", "An einer Farbänderung"], why: "Gas steigt in Flüssigkeiten auf." },
				], [
					{ q: "Warum ist Wärme allein kein sicheres Zeichen für eine chemische Reaktion?", right: "Auch physikalische Vorgänge wie Reibung erzeugen Wärme.", wrong: ["Weil Reaktionen nie warm werden.", "Weil Wärme nur bei Niederschlägen entsteht."], why: "Entscheidend ist der neue Stoff." },
					{ q: "Milch wird sauer und flockt aus. Was zeigt das?", right: "Durch Bakterien entstehen neue Stoffe: eine chemische Reaktion.", wrong: ["Die Milch ist nur kalt geworden.", "Die Milch ist verdampft."], why: "Milchsäure entsteht, das Eiweiß flockt aus." },
					{ q: "Wie kannst du prüfen, ob gelöster Zucker noch Zucker ist?", right: "Lösung eindampfen: Zucker bleibt zurück.", wrong: ["Lösung umrühren.", "Lösung kühlen, bis sie leuchtet."], why: "Beim Lösen entsteht kein neuer Stoff." },
				]),
				choicePool("alltag", "Reaktionen im Alltag", [
					{ q: "Welche Reaktion passiert beim Grillen?", right: "Kohle verbrennt zu Kohlenstoffdioxid.", wrong: ["Kohle schmilzt.", "Kohle löst sich in Luft."], why: "Ein neuer Stoff, ein Gas, entsteht." },
					{ q: "Welche Reaktion ist beim Fahrrad unerwünscht?", right: "Das Rosten der Kette", wrong: ["Das Drehen der Räder", "Das Spannen der Bremse"], why: "Rost zerstört das Eisen." },
					{ q: "Was entsteht, wenn ein Streichholz brennt?", right: "Neue Stoffe wie Asche, Rauch und Kohlenstoffdioxid", wrong: ["Nur warmes Holz", "Nichts Neues"], why: "Holz reagiert mit Sauerstoff." },
				], [
					{ q: "Ein Apfel wird an der Schnittfläche braun. Was passiert?", right: "Stoffe im Apfel reagieren mit Sauerstoff aus der Luft.", wrong: ["Der Apfel trocknet nur aus.", "Der Apfel schmilzt."], why: "Ein neuer, brauner Stoff entsteht." },
					{ q: "Welcher Haushaltsvorgang ist nur physikalisch?", right: "Kaffee in heißem Wasser lösen", wrong: ["Ein Ei braten", "Brot toasten"], why: "Beim Lösen entsteht kein neuer Stoff." },
					{ q: "Warum ist es eine chemische Reaktion, wenn man ein Ei kocht?", right: "Das Eiweiß verändert sich dauerhaft und wird fest.", wrong: ["Weil das Wasser kocht.", "Weil das Ei schwerer wird."], why: "Beim Abkühlen wird es nicht wieder flüssig." },
				]),
			],
			done: "Du erkennst chemische Reaktionen an Phänomenen und an der Stoffumwandlung.",
		},
		{
			id: "dalton-modell",
			title: "Das Kugelmodell nach Dalton",
			subtitle: "Veranschauliche Stoffumwandlungen mit dem Dalton'schen Kugelmodell.",
			section: "4.2",
			why: "Atome sieht man nicht. Mit Kugeln kannst du dir vorstellen, was bei einer Reaktion wirklich passiert.",
			text: [
				"John Dalton stellte sich um 1800 vor: Jeder Stoff besteht aus kleinsten Teilchen, den <strong>Atomen</strong>. Atome eines Elements sind untereinander gleich, Atome verschiedener Elemente sind verschieden. Im <strong>Kugelmodell</strong> zeichnet man jedes Atom als Kugel, jede Atomsorte in einer eigenen Farbe.",
				"Bei einer chemischen Reaktion werden Atome weder vernichtet noch neu erschaffen. Sie werden nur <strong>neu angeordnet</strong>: Bindungen werden gelöst und neue geknüpft. So entstehen neue Teilchen und damit neue Stoffe.",
				"Im Kugelmodell siehst du das gut: Vor der Reaktion liegen ein Kohlenstoffatom und ein Sauerstoffmolekül (zwei O) getrennt vor. Danach sind alle drei Atome zu einem Kohlenstoffdioxid-Molekül verbunden.",
			],
			example: "Wasserstoff und Sauerstoff reagieren zu Wasser. Vorher: 2 Moleküle Wasserstoff (je 2 H) und 1 Molekül Sauerstoff (2 O), also 4 H und 2 O. Nachher: 2 Wassermoleküle mit je 2 H und 1 O, also wieder 4 H und 2 O. Aus 3 Molekülen wurden 2, die Atome blieben.",
			rule: "Bei einer chemischen Reaktion werden Atome neu angeordnet. Anzahl und Sorte der Atome bleiben gleich; die Teilchen und damit die Stoffe ändern sich.",
			formulas: [
				{ name: "Kugelmodell", html: "jedes Atom eine Kugel · jede Atomsorte eine Farbe", quantities: "nach John Dalton" },
				{ name: "Reaktion im Modell", html: "Atome werden neu angeordnet, nicht vernichtet", quantities: "gleiche Zahl jeder Atomsorte vorher und nachher" },
			],
			quiz: { q: "Was passiert im Kugelmodell bei einer chemischen Reaktion?", right: "Die Kugeln werden neu angeordnet.", wrong: ["Einige Kugeln verschwinden.", "Es entstehen neue Kugelsorten."], why: "Atome bleiben erhalten." },
			lab: daltonLab,
			exercises: [
				{
					id: "zaehlen",
					make: (rng, level) => {
						const r = rng.pick(DALTON_REACTIONS);
						const sym = rng.pick(Object.keys(atomCount(r.before)));
						const n = atomCount(r.before)[sym];
						const names: Record<string, string> = { C: "Kohlenstoff", O: "Sauerstoff", Fe: "Eisen", S: "Schwefel", H: "Wasserstoff" };
						if (level === 1) {
							return numberTask(level, {
								prompt: `Im Kugelmodell der Reaktion „${r.name}“ liegen vor der Reaktion ${n} ${names[sym]}atome. Wie viele ${names[sym]}atome liegen nach der Reaktion vor?`,
								given: [`vorher: ${n} ${sym}`],
								hint: "Atome werden nur neu angeordnet.",
								answer: n,
								unit: "",
								digits: 0,
								label: "Atome",
								steps: ["Keine Atome gehen verloren, keine entstehen neu.", "Die Zahl bleibt gleich.", `<strong>${n}</strong>`],
							});
						}
						const k = rng.pick([2, 3, 5]);
						return numberTask(level, {
							prompt: `Bei der Reaktion „${r.name}“ setzt du die ${k}-fache Menge der Ausgangsstoffe ein. Wie viele ${names[sym]}atome stehen dann nach der Reaktion im Modell?`,
							given: [`einfache Menge: ${n} ${sym}`, `${k}-fache Menge`],
							hint: "",
							answer: n * k,
							unit: "",
							digits: 0,
							label: "Atome",
							steps: [`Einfache Menge: ${n} ${sym}-Atome vorher und nachher.`, `${n} · ${k}`, `<strong>${n * k}</strong>`],
						});
					},
				},
				choicePool("modell", "Atome bleiben, Teilchen ändern sich.", [
					{ q: "Was stellt eine Kugel im Dalton-Modell dar?", right: "Ein Atom", wrong: ["Ein ganzes Molekül", "Ein Elektron"], why: "Dalton beschrieb Stoffe aus Atomen." },
					{ q: "Was ist nach der Reaktion anders als vorher?", right: "Die Anordnung der Atome", wrong: ["Die Zahl der Atome", "Die Sorten der Atome"], why: "Neue Verbindungen entstehen." },
					{ q: "Woraus besteht ein Kohlenstoffdioxid-Molekül im Modell?", right: "Aus einem Kohlenstoff- und zwei Sauerstoffatomen", wrong: ["Aus zwei Kohlenstoff- und einem Sauerstoffatom", "Aus einem Atom"], why: "Seine Formel ist CO₂." },
				], [
					{ q: "Warum entstehen bei einer Reaktion neue Stoffe, obwohl die Atome bleiben?", right: "Die Atome sind anders miteinander verbunden; dadurch ändern sich die Eigenschaften.", wrong: ["Weil sich die Atome selbst verändern.", "Weil Atome verschwinden."], why: "Eigenschaften hängen von der Anordnung ab." },
					{ q: "Was kann das Dalton-Modell nicht erklären?", right: "Warum Atome sich verbinden (dafür braucht man Elektronen)", wrong: ["Dass Atome bei Reaktionen erhalten bleiben", "Dass Stoffe aus Teilchen bestehen"], why: "Dalton kannte keinen Atombau." },
					{ q: "Bei der Wasserbildung werden aus 3 Molekülen 2. Wo sind die Atome geblieben?", right: "Sie stecken alle in den beiden Wassermolekülen.", wrong: ["Ein Molekül ist verschwunden.", "Ein Atom ist zu Energie geworden."], why: "4 H und 2 O vorher und nachher." },
				]),
				choicePool("lesen", "Modellbilder lesen", [
					{ q: "Im Modell liegen nach der Reaktion Fe- und S-Kugeln verbunden vor. Welcher Stoff ist das?", right: "Eisensulfid", wrong: ["Eisen und Schwefel getrennt", "Schwefeldioxid"], why: "Eisen und Schwefel sind verbunden." },
					{ q: "Was zeigen zwei gleichfarbige, verbundene Kugeln?", right: "Ein Molekül eines Elements, z. B. O₂", wrong: ["Eine Verbindung aus zwei Elementen", "Ein Ion"], why: "Gleiche Farbe heißt gleiche Atomsorte." },
					{ q: "Wie viele Atomsorten sind an der Reaktion Kohlenstoff + Sauerstoff beteiligt?", right: "2", wrong: ["1", "3"], why: "Kohlenstoff und Sauerstoff." },
				], [
					{ q: "Im Modell siehst du vorher 4 H und 2 O, nachher 4 H und 1 O. Was stimmt nicht?", right: "Ein Sauerstoffatom fehlt; so kann die Reaktion nicht ablaufen.", wrong: ["Alles stimmt, Atome dürfen verschwinden.", "Es sind zu viele Wasserstoffatome."], why: "Atome bleiben erhalten." },
					{ q: "Was haben Wasser und Kohlenstoffdioxid im Modell gemeinsam?", right: "Beide sind Moleküle aus drei Atomen mit Sauerstoff.", wrong: ["Beide enthalten Kohlenstoff.", "Beide sind Elemente."], why: "H₂O und CO₂ bestehen aus drei Atomen." },
					{ q: "Warum ist das Kugelmodell hilfreich, obwohl Atome keine farbigen Kugeln sind?", right: "Es macht sichtbar, dass Atome erhalten bleiben und neu verbunden werden.", wrong: ["Weil es Atome genau abbildet.", "Weil Atome wirklich farbig sind."], why: "Ein Modell zeigt ausgewählte Eigenschaften." },
				]),
			],
			done: "Du veranschaulichst Reaktionen mit dem Kugelmodell nach Dalton.",
		},
		{
			id: "massenerhaltung",
			title: "Erhaltung der Masse",
			subtitle: "Veranschauliche mit dem Kugelmodell, dass die Masse bei Reaktionen erhalten bleibt.",
			section: "4.2",
			tracks: ["M"],
			why: "Wenn Holz verbrennt, scheint Masse zu verschwinden. Ein Versuch im geschlossenen Gefäß zeigt, dass das nicht stimmt.",
			text: [
				"Der französische Chemiker Antoine Lavoisier wog im 18. Jahrhundert Stoffe vor und nach Reaktionen in geschlossenen Gefäßen. Er fand das <strong>Gesetz von der Erhaltung der Masse</strong>: Bei einer chemischen Reaktion ist die Masse der Produkte gleich der Masse der Ausgangsstoffe.",
				"Das Kugelmodell erklärt es: Die Atome bleiben erhalten und werden nur neu angeordnet, also bleibt auch ihre Gesamtmasse gleich.",
				"Scheinbar verschwindet Masse, wenn ein Gas entweicht, etwa bei einer Brausetablette im offenen Glas oder beim Verbrennen von Holz. Im geschlossenen Gefäß bleibt die Masse gleich. Umgekehrt wird Eisenwolle beim Verbrennen schwerer, weil Sauerstoff aus der Luft gebunden wird.",
			],
			example: "2,4 g Magnesium verbrennen mit Sauerstoff zu 4,0 g Magnesiumoxid. Die Masse des gebundenen Sauerstoffs ist also 4,0 g − 2,4 g = 1,6 g. Zusammen: 2,4 g + 1,6 g = 4,0 g.",
			rule: "Bei einer chemischen Reaktion bleibt die Gesamtmasse gleich: Masse der Ausgangsstoffe = Masse der Produkte (im geschlossenen System).",
			formulas: [
				{ name: "Erhaltung der Masse", html: "m(Ausgangsstoffe) = m(Produkte)", quantities: "Antoine Lavoisier" },
				{ name: "Beispiel", html: "2,4 g Magnesium + 1,6 g Sauerstoff → 4,0 g Magnesiumoxid", quantities: "Gase mitzählen" },
			],
			quiz: { q: "Eine Brausetablette reagiert in einem offenen Glas. Warum zeigt die Waage danach weniger an?", right: "Das entstandene Gas entweicht in die Luft.", wrong: ["Bei Reaktionen geht Masse verloren.", "Wasser verdunstet sofort vollständig."], why: "Im geschlossenen Gefäß bliebe die Masse gleich." },
			lab: massLab,
			exercises: [
				{
					id: "masse",
					make: (rng, level) => {
						const pair = rng.pick(MASS_PAIRS);
						const total = pair.ma + pair.mb;
						if (level === 1) {
							return numberTask(level, {
								prompt: `${fmt(pair.ma, 1)} g ${pair.a} reagieren vollständig mit ${fmt(pair.mb, 1)} g ${pair.b}. Wie viel ${pair.p} entsteht?`,
								given: [`${pair.a}: ${fmt(pair.ma, 1)} g`, `${pair.b}: ${fmt(pair.mb, 1)} g`],
								hint: "m(Produkt) = m(Ausgangsstoff 1) + m(Ausgangsstoff 2)",
								answer: total,
								unit: "g",
								digits: 1,
								steps: ["Die Masse bleibt erhalten.", `${fmt(pair.ma, 1)} g + ${fmt(pair.mb, 1)} g`, `<strong>${fmt(total, 1)} g</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `Aus ${fmt(pair.ma, 1)} g ${pair.a} entstehen ${fmt(total, 1)} g ${pair.p}. Wie viel ${pair.b} wurde gebunden?`,
							given: [`${pair.a}: ${fmt(pair.ma, 1)} g`, `${pair.p}: ${fmt(total, 1)} g`],
							hint: "",
							answer: pair.mb,
							unit: "g",
							digits: 1,
							steps: ["Die Masse des Produkts ist die Summe der Ausgangsstoffe.", `${fmt(total, 1)} g − ${fmt(pair.ma, 1)} g`, `<strong>${fmt(pair.mb, 1)} g</strong>`],
							slips: [{ value: total + pair.ma, hint: "Ziehe die Masse des Metalls ab, statt sie zu addieren." }],
						});
					},
				},
				choicePool("gesetz", "Masse vorher = Masse nachher", [
					{ q: "Wer fand das Gesetz von der Erhaltung der Masse?", right: "Antoine Lavoisier", wrong: ["Isaac Newton", "Heinrich Hertz"], why: "Er wog in geschlossenen Gefäßen." },
					{ q: "Warum bleibt die Masse bei Reaktionen gleich?", right: "Die Atome bleiben erhalten und werden nur neu angeordnet.", wrong: ["Weil Atome schwerer werden.", "Weil Energie keine Masse hat."], why: "Das zeigt das Kugelmodell." },
					{ q: "In welchem Gefäß lässt sich die Erhaltung der Masse zeigen?", right: "In einem geschlossenen Gefäß", wrong: ["In einem offenen Glas", "Ohne Gefäß in der Luft"], why: "So kann kein Gas entweichen." },
				], [
					{ q: "Eisenwolle wird beim Verbrennen schwerer. Wie passt das zur Erhaltung der Masse?", right: "Sauerstoff aus der Luft wird gebunden; seine Masse kommt hinzu.", wrong: ["Beim Verbrennen entsteht Masse aus dem Nichts.", "Die Waage misst falsch."], why: "Ein Ausgangsstoff kam aus der Luft." },
					{ q: "Ein Holzscheit wiegt 500 g, die Asche nur 10 g. Wo ist der Rest?", right: "Als Gase wie Kohlenstoffdioxid und Wasserdampf in der Luft", wrong: ["Die Masse ist vernichtet.", "In der Wärme gespeichert"], why: "Die gasförmigen Produkte sind entwichen." },
					{ q: "Die Waage zeigt im geschlossenen Gefäß vorher 104 g. Was zeigt sie nach der Reaktion?", right: "104 g", wrong: ["103 g", "105 g"], why: "Kein Stoff kann entweichen." },
				]),
				choicePool("versuch", "Offen oder geschlossen?", [
					{ q: "Wozu stülpt man einen Luftballon über das Glas mit der Brausetablette?", right: "Damit das Gas nicht entweicht.", wrong: ["Damit es schneller sprudelt.", "Damit das Wasser warm bleibt."], why: "So bleibt alles im System." },
					{ q: "Im offenen Glas sinkt die Masse von 104 g auf 103 g. Wie viel Gas ist entwichen?", right: "1 g", wrong: ["104 g", "0 g"], why: "Die Differenz ist das entwichene Gas." },
					{ q: "Was zeigt eine Waage, wenn Gas aus dem offenen Gefäß entweicht?", right: "Weniger als vorher", wrong: ["Mehr als vorher", "Genau gleich viel"], why: "Ein Teil der Produkte ist nicht mehr auf der Waage." },
				], [
					{ q: "Eine Kerze brennt unter einer luftdichten Glocke auf der Waage. Was zeigt die Waage?", right: "Gleich viel wie vorher, bis die Kerze ausgeht", wrong: ["Weniger, weil Wachs verschwindet", "Mehr, weil Licht Masse hat"], why: "Alle Produkte bleiben unter der Glocke." },
					{ q: "Warum geht die Kerze unter der Glocke nach einer Weile aus?", right: "Der Sauerstoff ist verbraucht.", wrong: ["Die Masse ist aufgebraucht.", "Das Wachs schmilzt zu schnell."], why: "Ohne Sauerstoff keine Verbrennung." },
					{ q: "Was misst du, um die Erhaltung der Masse zu prüfen?", right: "Die Masse des ganzen geschlossenen Systems vorher und nachher", wrong: ["Nur die Masse des Feststoffs am Ende", "Die Temperatur"], why: "Alle Stoffe müssen mitgewogen werden." },
				]),
			],
			done: "Du erklärst die Erhaltung der Masse mit dem Kugelmodell und Wägeversuchen.",
		},
	],
);
