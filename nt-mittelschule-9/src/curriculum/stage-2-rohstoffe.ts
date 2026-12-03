import { fmt } from "../exercises/format";
import { FRACTIONS, RAW_MATERIALS, carbonChange, fractionAt } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const rawLab: LabDefinition = {
	kind: "raw-materials",
	title: "Rohstoffe im Steckbrief",
	intro: "Wähle einen Rohstoff. Der Steckbrief zeigt, wie er entsteht, wofür man ihn nutzt und was für und gegen ihn spricht.",
	params: [select("m", "Rohstoff", RAW_MATERIALS.map((m) => m.name))],
	readouts: [
		{ key: "kind", label: "Art", emphasis: true, compute: (v) => (v.m === 0 ? "–" : RAW_MATERIALS[v.m].fossil ? "fossil" : "nachwachsend (regenerativ)") },
		{ key: "time", label: "Entstehungszeit", compute: (v) => RAW_MATERIALS[v.m].time || "–" },
		{ key: "use", label: "Verwendung", compute: (v) => RAW_MATERIALS[v.m].use || "–" },
		{ key: "pro", label: "Vorteil", compute: (v) => RAW_MATERIALS[v.m].pro || "–" },
		{ key: "con", label: "Nachteil", compute: (v) => RAW_MATERIALS[v.m].con || "–" },
	],
	goals: [
		goal("diesel", "Finde einen nachwachsenden Rohstoff für Biodiesel.", (v) => v.m === 5),
		goal("coal", "Finde den fossilen Rohstoff, der aus Pflanzen urzeitlicher Sumpfwälder entstand.", (v) => v.m === 3),
		goal("foil", "Finde einen nachwachsenden Ersatz für Folien aus Erdöl.", (v) => v.m === 6),
	],
};

const cycleLab: LabDefinition = {
	kind: "carbon-cycle",
	title: "Der Kohlenstoffkreislauf im Modell",
	intro: "Pflanzen nehmen Kohlenstoffdioxid auf, Atmung und Zersetzung geben es ab. Fossile Brennstoffe bringen zusätzlichen Kohlenstoff aus dem Boden in die Luft. Modell: In Wirklichkeit können neue Wälder die Verbrennung fossiler Stoffe bei Weitem nicht ausgleichen.",
	params: [slider("fossil", "Verbrennung fossiler Stoffe", 0, 10, 5, "Einheiten pro Jahr"), slider("forest", "Wälder und Pflanzen", 50, 120, 100, "% (heute = 100)", 10)],
	readouts: [
		{ key: "change", label: "Kohlenstoff in der Luft pro Jahr", unit: "Einheiten", digits: 0, emphasis: true, compute: (v) => carbonChange(v.fossil, v.forest) },
		{ key: "air", label: "Kohlenstoffdioxid in der Luft", compute: (v) => (carbonChange(v.fossil, v.forest) > 0 ? "nimmt zu" : carbonChange(v.fossil, v.forest) < 0 ? "nimmt ab" : "bleibt gleich") },
		{ key: "green", label: "Treibhauseffekt", compute: (v) => (carbonChange(v.fossil, v.forest) > 0 ? "wird verstärkt: Erwärmung" : carbonChange(v.fossil, v.forest) < 0 ? "wird schwächer" : "bleibt natürlich") },
	],
	goals: [
		goal("natural", "Zeige den natürlichen Kreislauf im Gleichgewicht: ohne fossile Brennstoffe, Wälder wie heute.", (v) => v.fossil === 0 && v.forest === 100),
		goal("balance", "Gleiche im Modell 2 Einheiten fossiler Verbrennung durch mehr Wald aus.", (v) => v.fossil === 2 && carbonChange(v.fossil, v.forest) === 0),
		goal("clearing", "Zeige: Auch ohne fossile Brennstoffe steigt das Kohlenstoffdioxid, wenn Wälder gerodet werden.", (v) => v.fossil === 0 && v.forest < 100),
	],
};

const distillationLab: LabDefinition = {
	kind: "distillation",
	title: "Der Destillationsturm einer Raffinerie",
	intro: "Erhitztes Erdöl verdampft und steigt im Turm auf; oben ist es kühler. Wähle die Temperatur eines Bodens: Dort kondensiert die Fraktion, deren Siedebereich diese Temperatur enthält. Die Siedebereiche sind gerundete Lehrbuchwerte.",
	params: [slider("t", "Temperatur des Bodens", 20, 400, 20, "°C", 10)],
	readouts: [
		{ key: "fraction", label: "Fraktion", emphasis: true, compute: (v) => FRACTIONS[fractionAt(v.t)].name },
		{ key: "atoms", label: "Kohlenstoffatome je Molekül", compute: (v) => FRACTIONS[fractionAt(v.t)].atoms },
		{ key: "use", label: "Verwendung", compute: (v) => FRACTIONS[fractionAt(v.t)].use },
	],
	goals: [
		goal("kerosene", "Finde den Boden, auf dem Flugzeugtreibstoff kondensiert.", (v) => fractionAt(v.t) === 2),
		goal("petrol", "Finde den Boden, auf dem Benzin kondensiert.", (v) => fractionAt(v.t) === 1),
		goal("bitumen", "Finde den Rückstand, aus dem Bitumen für den Straßenbau gewonnen wird.", (v) => fractionAt(v.t) === 4),
	],
};

export const STAGE_ROHSTOFFE = makeStage(
	{
		id: "rohstoffe",
		stageNumber: 2,
		title: "Organische Rohstoffe",
		subtitle: "Erdöl, Kohle, Holz und Raps, der Kohlenstoffkreislauf und die Raffinerie",
		icon: "🛢️",
		accent: "#854d0e",
		badgeTitle: "Rohstoffkennerin und Rohstoffkenner",
		lehrplanLabel: "NT9 · 2.1 Organische Rohstoffe",
	},
	[
		{
			id: "rohstoffe",
			title: "Fossile und nachwachsende Rohstoffe",
			subtitle: "Beschreibe Entstehung, Eigenschaften und Verwendung und vergleiche Vor- und Nachteile.",
			section: "2.1",
			why: "Tankfüllung, Plastikflasche, Heizung: Fast alles hängt an Rohstoffen aus Kohlenstoffverbindungen. Ob sie nachwachsen, entscheidet über die Zukunft.",
			text: [
				"<strong>Fossile Rohstoffe</strong> sind Erdöl, Erdgas und Kohle. Erdöl und Erdgas entstanden über Millionen Jahre aus abgestorbenem Plankton am Meeresgrund, Kohle aus Pflanzen urzeitlicher Sumpfwälder, jeweils unter Luftabschluss, Druck und Wärme. Sie sind <strong>begrenzt</strong>, liefern aber viel Energie auf kleinem Raum.",
				"<strong>Nachwachsende (regenerative) Rohstoffe</strong> wie Holz, Raps, Sonnenblumen, Mais oder Kartoffeln bilden Pflanzen durch Fotosynthese in Jahren oder Jahrzehnten neu. Beim Verbrennen geben sie nur so viel Kohlenstoffdioxid ab, wie die Pflanze aufgenommen hat. Ihr Anbau braucht aber Fläche, Wasser und Dünger, die auch für Nahrungsmittel gebraucht werden.",
				"Aus nachwachsenden Rohstoffen entstehen Produkte, die fossile ersetzen können: aus Raps Biodiesel, aus Kartoffelstärke eine <strong>Stärkefolie</strong>, aus gepressten Sonnenblumenkernen oder Leinsamen ein flüssiger Brennstoff, der in einer Öllampe brennt.",
			],
			example: "Die Klasse zerdrückt 200 g Leinsamen, presst sie aus und gewinnt 60 g Öl, also 30 % der Masse. Ein Docht in dem Öl brennt mit ruhiger Flamme. Leinsamen wachsen jedes Jahr nach, Erdöl dagegen erst in Millionen Jahren.",
			rule: "Fossile Rohstoffe (Erdöl, Erdgas, Kohle) entstanden in Millionen Jahren und sind begrenzt. Nachwachsende Rohstoffe (Holz, Raps, Stärke) bilden sich jährlich neu, brauchen aber Fläche.",
			formulas: [
				{ name: "fossile Rohstoffe", html: "Erdöl, Erdgas (aus Plankton) · Kohle (aus Sumpfwäldern)", quantities: "Millionen Jahre, begrenzt" },
				{ name: "nachwachsende Rohstoffe", html: "Holz, Raps, Sonnenblumen, Mais, Kartoffeln", quantities: "Fotosynthese, Jahre bis Jahrzehnte" },
			],
			quiz: { q: "Woraus entstand Erdöl?", right: "Aus abgestorbenem Plankton am Meeresgrund", wrong: ["Aus Bäumen urzeitlicher Sumpfwälder", "Aus Vulkangestein"], why: "Unter Luftabschluss, Druck und Wärme, über Millionen Jahre." },
			lab: rawLab,
			exercises: [
				choicePool("fossil-nachwachsend", "Millionen Jahre oder jedes Jahr neu?", [
					{ q: "Welcher Rohstoff ist nachwachsend?", right: "Raps", wrong: ["Erdgas", "Steinkohle"], why: "Raps wächst jedes Jahr nach." },
					{ q: "Woraus entstand Kohle?", right: "Aus Pflanzen urzeitlicher Sumpfwälder", wrong: ["Aus Plankton", "Aus Sand"], why: "Unter Luftabschluss und Druck wurden sie zu Kohle." },
					{ q: "Was haben Erdöl, Erdgas und Kohle gemeinsam?", right: "Sie sind fossil und begrenzt.", wrong: ["Sie wachsen jährlich nach.", "Sie enthalten keinen Kohlenstoff."], why: "Sie entstanden vor Millionen Jahren." },
				], [
					{ q: "Warum gilt Holz nur dann als nachhaltig, wenn der Wald nachwächst?", right: "Nur dann wird nicht mehr genutzt, als neu entsteht.", wrong: ["Weil Holz nie verbrennt", "Weil Wälder kein Kohlenstoffdioxid aufnehmen"], why: "Nachhaltig heißt: nicht mehr entnehmen, als nachwächst." },
					{ q: "Welcher Nachteil spricht gegen sehr viel Raps für Biodiesel?", right: "Die Anbaufläche fehlt für Nahrungsmittel.", wrong: ["Raps enthält kein Öl.", "Biodiesel ist fossil."], why: "Flächen sind begrenzt." },
					{ q: "Warum verbrennt man Erdöl ungern, wenn man an die Zukunft denkt?", right: "Es ist begrenzt und wird auch als Rohstoff für Kunststoffe und Medikamente gebraucht.", wrong: ["Weil es nicht brennt", "Weil es jedes Jahr nachwächst"], why: "Verbranntes Erdöl ist für immer verloren." },
				]),
				{
					id: "oelausbeute",
					make: (rng, level) => {
						if (level === 1) {
							const seeds = rng.pick([100, 200, 250, 400, 500]);
							const share = rng.pick([20, 25, 30, 35]);
							const oil = (seeds * share) / 100;
							return numberTask(level, {
								prompt: `Aus ${seeds} g Leinsamen presst die Klasse ${fmt(oil, 0)} g Öl. Wie viel Prozent der Masse sind das?`,
								given: [`${seeds} g Samen`, `${fmt(oil, 0)} g Öl`],
								hint: "Anteil in % = Ölmasse : Samenmasse · 100",
								answer: share,
								unit: "%",
								digits: 0,
								steps: ["Teile die Ölmasse durch die Samenmasse.", `${fmt(oil, 0)} g : ${seeds} g · 100`, `<strong>${share} %</strong>`],
								slips: [{ value: seeds / oil, hint: "Teile die Ölmasse durch die Samenmasse, nicht umgekehrt." }],
							});
						}
						const seeds = rng.pick([200, 400, 600, 800]);
						const oil = seeds * 0.4 * 0.75;
						return numberTask(level, {
							prompt: `Sonnenblumenkerne enthalten im Modell 40 % Öl. Beim Pressen in der Schule gewinnt man davon nur drei Viertel. Wie viel Öl erhältst du aus ${seeds} g Kernen?`,
							given: [`${seeds} g Kerne`, "40 % Öl", "drei Viertel davon gewonnen"],
							hint: "",
							answer: oil,
							unit: "g",
							digits: 0,
							steps: [`Öl in den Kernen: ${seeds} g · 0,4 = ${fmt(seeds * 0.4, 0)} g`, `${fmt(seeds * 0.4, 0)} g · 0,75`, `<strong>${fmt(oil, 0)} g</strong>`],
							slips: [{ value: seeds * 0.4, hint: "Beim Pressen gewinnst du nur drei Viertel des enthaltenen Öls." }],
						});
					},
				},
				choicePool("ersatz", "Nachwachsende Rohstoffe können fossile ersetzen.", [
					{ q: "Woraus kann man eine Folie ohne Erdöl herstellen?", right: "Aus Kartoffelstärke", wrong: ["Aus Steinkohle", "Aus Erdgas"], why: "Stärkefolie entsteht aus einem nachwachsenden Rohstoff." },
					{ q: "Was entsteht, wenn man Sonnenblumenkerne auspresst?", right: "Ein Öl, das als Brennstoff brennt", wrong: ["Benzin", "Kohle"], why: "Pflanzenöl ist ein flüssiger Brennstoff." },
					{ q: "Woraus wird Biodiesel hergestellt?", right: "Aus Rapsöl", wrong: ["Aus Erdöl", "Aus Holzkohle"], why: "Raps speichert Öl in den Samen." },
				], [
					{ q: "Warum ist eine Stärkefolie für Obstverpackungen sinnvoll?", right: "Sie stammt aus nachwachsendem Rohstoff und ist oft biologisch abbaubar.", wrong: ["Sie ist härter als Stahl.", "Sie hält ewig."], why: "Sie ersetzt eine Folie aus Erdöl." },
					{ q: "Warum geben Pflanzenöle beim Verbrennen nur wenig zusätzliches Kohlenstoffdioxid ab?", right: "Die Pflanze hat vorher etwa so viel aufgenommen, wie beim Verbrennen frei wird.", wrong: ["Weil sie gar nicht verbrennen", "Weil sie keinen Kohlenstoff enthalten"], why: "Ihr Kohlenstoff stammt aus der heutigen Luft; nur Anbau und Transport kosten zusätzlich Energie." },
					{ q: "Welche Frage stellst du, bevor du einen fossilen Rohstoff ersetzt?", right: "Reicht die Fläche, und ist das Produkt wirklich besser für die Umwelt?", wrong: ["Ist der neue Stoff bunt?", "Keine, Ersatz ist immer besser."], why: "Vor- und Nachteile müssen abgewogen werden." },
				]),
			],
			done: "Du vergleichst fossile und nachwachsende Rohstoffe nach Entstehung, Verwendung, Vor- und Nachteilen.",
		},
		{
			id: "kohlenstoffkreislauf",
			title: "Kohlenstoffkreislauf und Treibhauseffekt",
			subtitle: "Beschreibe den Kreislauf des Kohlenstoffs und die Folgen fossiler Brennstoffe.",
			section: "2.1",
			why: "Jedes Kohlenstoffatom in deinem Körper war schon in der Luft, in Pflanzen und vielleicht in einem Dinosaurier. Wer den Kreislauf kennt, versteht den Klimawandel.",
			text: [
				"Pflanzen nehmen bei der <strong>Fotosynthese</strong> Kohlenstoffdioxid aus der Luft auf und bauen daraus Zucker, Stärke und Holz. Tiere und Menschen fressen Pflanzen. Bei der <strong>Zellatmung</strong> aller Lebewesen und bei der <strong>Zersetzung</strong> durch Bakterien und Pilze wird wieder Kohlenstoffdioxid frei. Auch Ozeane nehmen Kohlenstoffdioxid auf und geben es ab. So entsteht der <strong>Kohlenstoffkreislauf</strong>.",
				"Ein Teil des Kohlenstoffs wurde vor Millionen Jahren als Kohle, Erdöl und Erdgas im Boden gespeichert. Beim <strong>Verbrennen fossiler Brennstoffe</strong> gelangt er <strong>zusätzlich</strong> in die Luft. Auch Rodung von Wäldern erhöht den Anteil.",
				"Kohlenstoffdioxid, Methan und Wasserdampf sind <strong>Treibhausgase</strong>: Sie lassen Sonnenlicht durch, halten aber einen Teil der Wärmestrahlung der Erde zurück. Dieser <strong>natürliche Treibhauseffekt</strong> macht die Erde bewohnbar. Mehr Treibhausgase verstärken ihn: Die Erde erwärmt sich. <strong>Nachhaltig</strong> handeln heißt deshalb, weniger fossile Brennstoffe zu verbrennen und Wälder zu erhalten.",
			],
			example: "Ein Apfelbaum baut aus Kohlenstoffdioxid Zucker auf. Du isst den Apfel; deine Zellen gewinnen daraus Energie und atmen den Kohlenstoff als Kohlenstoffdioxid wieder aus. Die Kohle eines Kraftwerks dagegen speicherte ihren Kohlenstoff vor rund 300 Millionen Jahren: Beim Verbrennen kommt er zusätzlich in die Luft.",
			rule: "Fotosynthese bindet Kohlenstoffdioxid, Atmung und Zersetzung setzen es frei. Das Verbrennen fossiler Brennstoffe bringt zusätzlichen Kohlenstoff in die Luft und verstärkt den Treibhauseffekt.",
			formulas: [
				{ name: "Kohlenstoffkreislauf", html: "Luft (Kohlenstoffdioxid) → Fotosynthese → Pflanzen → Tiere → Atmung und Zersetzung → Luft", quantities: "dazu: Ozeane, fossile Speicher" },
				{ name: "Treibhauseffekt", html: "Treibhausgase (Kohlenstoffdioxid, Methan, Wasserdampf) halten Wärmestrahlung zurück", quantities: "natürlich: lebensnotwendig · verstärkt: Erwärmung" },
			],
			quiz: { q: "Warum verstärkt das Verbrennen von Kohle den Treibhauseffekt?", right: "Es bringt Kohlenstoff, der Millionen Jahre im Boden gespeichert war, zusätzlich in die Luft.", wrong: ["Kohle kühlt die Luft ab.", "Beim Verbrennen entsteht Sauerstoff."], why: "Die Menge an Kohlenstoffdioxid in der Luft steigt." },
			lab: cycleLab,
			exercises: [
				choicePool("kreislauf", "Fotosynthese bindet, Atmung und Zersetzung setzen frei.", [
					{ q: "Welcher Vorgang nimmt Kohlenstoffdioxid aus der Luft auf?", right: "Die Fotosynthese der Pflanzen", wrong: ["Die Zellatmung", "Die Verbrennung"], why: "Pflanzen bauen daraus Zucker." },
					{ q: "Was geben Bakterien und Pilze beim Zersetzen von Laub ab?", right: "Kohlenstoffdioxid", wrong: ["Sauerstoff", "Erdöl"], why: "Sie bauen die Stoffe ab, wie bei der Atmung." },
					{ q: "Wo ist Kohlenstoff seit Millionen Jahren gespeichert?", right: "In Kohle, Erdöl und Erdgas", wrong: ["Nur in der Luft", "Im Wasserdampf"], why: "Diese Lager heißen fossile Speicher." },
				], [
					{ q: "Warum bringt das Verbrennen von Holz aus nachhaltiger Forstwirtschaft kaum zusätzlichen Kohlenstoff in den Kreislauf?", right: "Nachwachsende Bäume nehmen wieder so viel Kohlenstoffdioxid auf, wie frei wurde.", wrong: ["Weil Holz keinen Kohlenstoff enthält", "Weil beim Verbrennen von Holz nur Wasser entsteht"], why: "Der Kohlenstoff stammt aus der heutigen Luft." },
					{ q: "Warum erhöht das Roden von Regenwald das Kohlenstoffdioxid in der Luft?", right: "Weniger Bäume binden Kohlenstoffdioxid, verbranntes oder verrottendes Holz gibt es frei.", wrong: ["Weil Bäume Kohlenstoffdioxid abgeben", "Das hat keinen Einfluss."], why: "Aufnahme sinkt, Abgabe steigt." },
					{ q: "Was bedeutet nachhaltige Nutzung von Rohstoffen?", right: "Nicht mehr nutzen, als nachwächst, und künftigen Generationen genug lassen", wrong: ["Möglichst schnell alles verbrauchen", "Nur fossile Rohstoffe nutzen"], why: "Der Kreislauf bleibt im Gleichgewicht." },
				]),
				{
					id: "bilanz",
					make: (rng, level) => {
						if (level === 1) {
							const fossil = rng.int(6, 10);
							const ocean = rng.int(2, 4);
							return numberTask(level, {
								prompt: `Im Modell kommen jedes Jahr ${fossil} Einheiten Kohlenstoff aus fossilen Brennstoffen in die Luft. Die Ozeane nehmen davon ${ocean} Einheiten auf. Um wie viele Einheiten steigt der Kohlenstoff in der Luft pro Jahr?`,
								given: [`fossil: + ${fossil}`, `Ozeane: − ${ocean}`],
								hint: "Zunahme = Zugang − Aufnahme",
								answer: fossil - ocean,
								unit: "Einheiten",
								digits: 0,
								steps: ["Ziehe die Aufnahme der Ozeane vom Zugang ab.", `${fossil} − ${ocean}`, `<strong>${fossil - ocean} Einheiten</strong>`],
								slips: [{ value: fossil + ocean, hint: "Die Ozeane nehmen Kohlenstoff auf: abziehen, nicht addieren." }],
							});
						}
						const rise = rng.int(3, 6);
						const years = rng.pick([5, 10, 20]);
						return numberTask(level, {
							prompt: `Im Modell steigt der Kohlenstoff in der Luft jedes Jahr um ${rise} Einheiten. Um wie viele Einheiten ist er nach ${years} Jahren gestiegen, wenn sich nichts ändert?`,
							given: [`${rise} Einheiten pro Jahr`, `${years} Jahre`],
							hint: "",
							answer: rise * years,
							unit: "Einheiten",
							digits: 0,
							steps: ["Die Zunahme wiederholt sich jedes Jahr.", `${rise} · ${years}`, `<strong>${rise * years} Einheiten</strong>`],
						});
					},
				},
				choicePool("treibhaus", "Treibhausgase halten Wärmestrahlung zurück.", [
					{ q: "Welche Gase sind Treibhausgase?", right: "Kohlenstoffdioxid, Methan und Wasserdampf", wrong: ["Sauerstoff und Stickstoff", "Helium und Neon"], why: "Sie halten Wärmestrahlung zurück." },
					{ q: "Was wäre ohne den natürlichen Treibhauseffekt?", right: "Die Erde wäre viel kälter und kaum bewohnbar.", wrong: ["Die Erde wäre heißer.", "Nichts würde sich ändern."], why: "Er hält Wärme in der Lufthülle." },
					{ q: "Was verstärkt den Treibhauseffekt?", right: "Mehr Treibhausgase in der Luft", wrong: ["Mehr Sauerstoff in der Luft", "Mehr Wälder"], why: "Dann bleibt mehr Wärme zurück." },
				], [
					{ q: "Warum ist der verstärkte Treibhauseffekt ein Problem, der natürliche nicht?", right: "Die zusätzliche Erwärmung verändert Klima, Meeresspiegel und Lebensräume.", wrong: ["Der natürliche ist schädlicher.", "Beide sind ohne Folgen."], why: "Die Menge an Treibhausgasen macht den Unterschied." },
					{ q: "Welche Maßnahme bremst den Anstieg von Kohlenstoffdioxid am wirksamsten?", right: "Weniger fossile Brennstoffe verbrennen", wrong: ["Mehr Kohle verbrennen", "Wälder roden"], why: "So gelangt weniger zusätzlicher Kohlenstoff in die Luft." },
					{ q: "Warum ist Methan aus Erdgaslecks klimaschädlich, obwohl es nicht verbrannt wurde?", right: "Methan ist selbst ein starkes Treibhausgas.", wrong: ["Methan kühlt die Luft.", "Methan zerfällt sofort zu Sauerstoff."], why: "Lecks sollen deshalb vermieden werden." },
				]),
			],
			done: "Du beschreibst den Kohlenstoffkreislauf und erklärst den verstärkten Treibhauseffekt.",
		},
		{
			id: "erdoel",
			title: "Erdöl in der Raffinerie",
			subtitle: "Beschreibe die Destillation von Erdöl und die Verwendung der Fraktionen.",
			section: "2.1",
			why: "Aus schwarzem, zähem Rohöl werden Benzin, Kerosin, Heizöl und Asphalt. Der Trick ist ein Turm, in dem es oben kühler ist als unten.",
			text: [
				"Erdöl ist ein <strong>Gemisch</strong> aus vielen Kohlenwasserstoffen. In der <strong>Raffinerie</strong> wird es auf etwa 400 °C erhitzt. Die Dämpfe steigen in einem Destillationsturm auf, in dem es nach oben immer kühler wird. Auf jedem Boden <strong>kondensieren</strong> die Stoffe, deren Siedetemperatur zu dieser Höhe passt. Dieses Trennverfahren heißt <strong>fraktionierte Destillation</strong>.",
				"Die Teile heißen <strong>Fraktionen</strong>: ganz oben Gase (Flüssiggas), dann Benzin, Petroleum (Kerosin), Diesel und leichtes Heizöl, unten der Rückstand (schweres Heizöl, Schmieröl, Bitumen). Je mehr Kohlenstoffatome ein Molekül hat, desto höher siedet es und desto weiter unten wird es aufgefangen.",
				"Die Nutzung von Erdöl wird unterschiedlich bewertet: <strong>ökologisch</strong> (Kohlenstoffdioxid beim Verbrennen, Ölunfälle, Eingriffe bei der Förderung), <strong>ökonomisch</strong> (billige Energie, Arbeitsplätze, aber Abhängigkeit von Importen und schwankenden Preisen) und mit Blick auf <strong>Nachhaltigkeit</strong>: Erdöl ist begrenzt und als Rohstoff für Kunststoffe und Medikamente oft zu schade zum Verbrennen.",
			],
			example: "Ein typisches Kerosinmolekül hat etwa 12 Kohlenstoffatome und siedet bei etwa 200 °C. Es steigt im Turm auf, bis es einen Boden mit 180 bis 250 °C erreicht, und kondensiert dort. Ein Benzinmolekül mit 8 Kohlenstoffatomen steigt höher, ein Dieselmolekül mit 16 bleibt tiefer.",
			rule: "Fraktionierte Destillation trennt Erdöl nach Siedetemperaturen: oben die leicht siedenden Gase und Benzin, unten der Rückstand. Mehr Kohlenstoffatome bedeuten eine höhere Siedetemperatur.",
			formulas: [
				{ name: "Fraktionen (gerundete Siedebereiche)", html: "Gas unter 30 °C · Benzin 30 bis 180 °C · Kerosin 180 bis 250 °C · Diesel 250 bis 350 °C · Rückstand über 350 °C", quantities: "von oben nach unten im Turm" },
				{ name: "Regel", html: "mehr Kohlenstoffatome → höhere Siedetemperatur", quantities: "Fraktionen sind Gemische" },
			],
			quiz: { q: "Warum kondensiert Benzin weiter oben im Turm als Diesel?", right: "Benzin siedet bei niedrigeren Temperaturen; oben ist es kühler.", wrong: ["Benzin ist schwerer als Diesel.", "Diesel wird oben eingefüllt."], why: "Jede Fraktion kondensiert dort, wo es kühl genug für sie ist." },
			lab: distillationLab,
			exercises: [
				choicePool("fraktionen", "Oben leicht siedend, unten schwer siedend", [
					{ q: "Welche Fraktion wird als Flugzeugtreibstoff genutzt?", right: "Petroleum (Kerosin)", wrong: ["Bitumen", "Raffineriegas"], why: "Kerosin siedet zwischen etwa 180 und 250 °C." },
					{ q: "Woraus wird Bitumen für den Straßenbau gewonnen?", right: "Aus dem Rückstand", wrong: ["Aus Benzin", "Aus Flüssiggas"], why: "Er bleibt unten im Turm zurück." },
					{ q: "Wie heißt das Trennverfahren der Raffinerie?", right: "Fraktionierte Destillation", wrong: ["Filtrieren", "Sieben"], why: "Es trennt nach Siedetemperaturen." },
				], [
					{ q: "Ein Molekül hat 18 Kohlenstoffatome. In welcher Fraktion landet es?", right: "Diesel und leichtes Heizöl", wrong: ["Raffineriegas", "Benzin"], why: "Mehr Kohlenstoffatome bedeuten eine höhere Siedetemperatur." },
					{ q: "Warum ist Benzin kein Reinstoff?", right: "Es ist ein Gemisch vieler Kohlenwasserstoffe mit ähnlichen Siedetemperaturen.", wrong: ["Weil es Wasser enthält", "Weil es aus Pflanzen stammt"], why: "Fraktionen haben Siedebereiche, keine Siedetemperatur." },
					{ q: "Warum wird es im Destillationsturm nach oben kühler?", right: "Die Dämpfe geben beim Aufsteigen Wärme ab; geheizt wird nur unten.", wrong: ["Oben ist eine Heizung.", "Weil oben Wasser eingefüllt wird."], why: "Das Temperaturgefälle trennt die Fraktionen." },
				]),
				{
					id: "anteile",
					make: (rng, level) => {
						if (level === 1) {
							const mass = rng.pick([500, 1000, 2000]);
							const share = rng.pick([20, 25, 30]);
							return numberTask(level, {
								prompt: `Aus ${mass} kg Rohöl gewinnt eine Raffinerie im Modell ${share} % Benzin. Wie viele kg Benzin sind das?`,
								given: [`${mass} kg Rohöl`, `${share} % Benzin`],
								hint: "Masse = Gesamtmasse · Anteil : 100",
								answer: (mass * share) / 100,
								unit: "kg",
								digits: 0,
								steps: [`${share} % von ${mass} kg`, `${mass} kg · ${share} : 100`, `<strong>${fmt((mass * share) / 100, 0)} kg</strong>`],
							});
						}
						const tonnes = rng.pick([40, 50, 80, 200]);
						const share = rng.pick([20, 30, 35, 40]);
						const diesel = (tonnes * share) / 100;
						return numberTask(level, {
							prompt: `Ein Tankschiff liefert ${tonnes} t Rohöl. Daraus entstehen ${fmt(diesel, 0)} t Diesel und leichtes Heizöl. Welcher Anteil in Prozent ist das?`,
							given: [`${tonnes} t Rohöl`, `${fmt(diesel, 0)} t Diesel und Heizöl`],
							hint: "",
							answer: share,
							unit: "%",
							digits: 0,
							steps: ["Anteil = Teil : Ganzes · 100", `${fmt(diesel, 0)} : ${tonnes} · 100`, `<strong>${share} %</strong>`],
							slips: [{ value: tonnes / diesel, hint: "Teile den Teil durch das Ganze." }],
						});
					},
				},
				choicePool("nutzung", "Ökologie, Ökonomie, Nachhaltigkeit", [
					{ q: "Was ist ein ökologischer Nachteil der Erdölnutzung?", right: "Beim Verbrennen entsteht zusätzliches Kohlenstoffdioxid.", wrong: ["Erdöl schafft Arbeitsplätze.", "Erdöl ist leicht zu transportieren."], why: "Ökologie betrifft die Umwelt." },
					{ q: "Was ist ein ökonomischer Gesichtspunkt?", right: "Der Ölpreis beeinflusst die Kosten für Heizen und Tanken.", wrong: ["Ölunfälle verschmutzen Strände.", "Erdöl entstand aus Plankton."], why: "Ökonomie betrifft Geld und Wirtschaft." },
					{ q: "Warum ist Erdöl zu schade zum Verbrennen?", right: "Es ist begrenzt und ein wichtiger Rohstoff für Kunststoffe und Medikamente.", wrong: ["Weil es nicht brennt", "Weil es nachwächst"], why: "Nachhaltigkeit denkt an künftige Generationen." },
				], [
					{ q: "Ein Land kauft fast sein ganzes Erdöl im Ausland. Welches Risiko besteht?", right: "Abhängigkeit von Lieferländern und ihren Preisen", wrong: ["Das Öl wird schlechter.", "Kein Risiko"], why: "Lieferausfälle oder Preissprünge treffen das Land direkt." },
					{ q: "Welche Lösung verbindet Ökologie und Nachhaltigkeit am besten?", right: "Weniger Öl verbrennen, mehr Energie sparen und erneuerbare Energien nutzen", wrong: ["Mehr Öl fördern, solange es geht", "Öl nur in der Nacht verbrennen"], why: "So sinken Kohlenstoffdioxid und Verbrauch." },
					{ q: "Warum fällt die Bewertung von Erdöl je nach Blickwinkel unterschiedlich aus?", right: "Ökologische, ökonomische und soziale Ziele lassen sich nicht alle zugleich voll erfüllen.", wrong: ["Weil die Fakten unbekannt sind", "Weil Erdöl jeden Tag anders entsteht"], why: "Man muss abwägen und Prioritäten setzen." },
				]),
			],
			done: "Du beschreibst die Destillation von Erdöl, die Verwendung der Fraktionen und bewertest die Nutzung.",
		},
	],
);
