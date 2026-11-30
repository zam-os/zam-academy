import { fmt } from "../exercises/format";
import { ACTIVATION_WITH, ACTIVATION_WITHOUT, ENERGY_REACTIONS, WATER_ENERGY, catalystRuns, energyAt, isExothermic, reversibleProgress } from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const energyLab: LabDefinition = {
	kind: "reaction-energy",
	title: "Energiediagramm einer Reaktion",
	intro: "Wähle eine Reaktion und schiebe sie vom Anfang (Ausgangsstoffe) bis zum Ende (Produkte). Die Kurve zeigt die innere Energie im Modell.",
	params: [select("reaction", "Reaktion", ENERGY_REACTIONS.map((r) => r.name)), slider("progress", "Reaktionsverlauf", 0, 10, 0, "")],
	readouts: [
		{ key: "type", label: "Art der Reaktion", emphasis: true, compute: (v) => (isExothermic(ENERGY_REACTIONS[v.reaction]) ? "exotherm: Energie wird abgegeben" : "endotherm: Energie wird aufgenommen") },
		{ key: "e", label: "innere Energie jetzt (Modell)", digits: 0, compute: (v) => energyAt(ENERGY_REACTIONS[v.reaction], v.progress) },
		{ key: "words", label: "Wortgleichung", compute: (v) => ENERGY_REACTIONS[v.reaction].words },
	],
	goals: [
		goal("exo", "Lass Magnesium vollständig verbrennen und lies ab, wie viel Energie frei wird.", (v) => v.reaction === 0 && v.progress === 10),
		goal("endo", "Führe eine endotherme Reaktion bis zu den Produkten.", (v) => !isExothermic(ENERGY_REACTIONS[v.reaction]) && v.progress === 10),
		goal("peak", "Zeige den Punkt, an dem die Aktivierungsenergie erreicht ist.", (v) => v.progress === 5),
	],
};

const catalystLab: LabDefinition = {
	kind: "catalyst",
	title: "Der Abgaskatalysator",
	intro: "Im Abgas reagiert giftiges Kohlenstoffmonoxid mit Sauerstoff zu Kohlenstoffdioxid. Stelle ein, wie viel Energie (Wärme) zugeführt wird, mit und ohne Katalysator.",
	params: [select("cat", "Katalysator", ["ohne", "mit (Platin)"]), slider("supply", "zugeführte Energie (Modell)", 0, 80, 10, "", 5)],
	readouts: [
		{ key: "ea", label: "Aktivierungsenergie (Modell)", digits: 0, compute: (v) => (v.cat ? ACTIVATION_WITH : ACTIVATION_WITHOUT) },
		{ key: "runs", label: "Reaktion", emphasis: true, compute: (v) => (catalystRuns(v.cat, v.supply) ? "läuft: Kohlenstoffmonoxid wird zu Kohlenstoffdioxid" : "läuft nicht: zu wenig Energie") },
		{ key: "after", label: "Katalysator nach der Reaktion", compute: (v) => (v.cat ? "unverändert, wird nicht verbraucht" : "–") },
	],
	goals: [
		goal("low", "Bring die Reaktion mit Katalysator bei wenig Energie zum Laufen.", (v) => v.cat === 1 && catalystRuns(1, v.supply) && v.supply < ACTIVATION_WITHOUT),
		goal("high", "Zeige, wie viel Energie die Reaktion ohne Katalysator braucht.", (v) => v.cat === 0 && catalystRuns(0, v.supply)),
		goal("still", "Zeige: Auch mit Katalysator läuft ohne genug Energie nichts.", (v) => v.cat === 1 && !catalystRuns(1, v.supply)),
	],
};

const reversibleLab: LabDefinition = {
	kind: "reversible",
	title: "Wasser bilden und zerlegen",
	intro: "Wasserstoff und Sauerstoff reagieren zu Wasser (Synthese). Wasser lässt sich durch Elektrolyse wieder zerlegen (Analyse). Vergleiche die Energie in beiden Richtungen.",
	params: [select("dir", "Richtung", ["Synthese: Wasserstoff + Sauerstoff → Wasser", "Analyse: Wasser → Wasserstoff + Sauerstoff"]), { ...select("current", "Strom für die Elektrolyse", ["aus", "an"]), showIf: (v) => v.dir === 1 }, slider("progress", "Reaktionsverlauf", 0, 10, 0, "")],
	readouts: [
		{ key: "real", label: "tatsächlicher Verlauf", digits: 0, compute: (v) => reversibleProgress(v.dir, v.current, v.progress) },
		{ key: "energy", label: "Energie (Modell)", emphasis: true, compute: (v) => (v.dir === 0 ? WATER_ENERGY + " Einheiten werden abgegeben" : WATER_ENERGY + " Einheiten müssen zugeführt werden") },
	],
	goals: [
		goal("synth", "Führe die Synthese von Wasser bis zum Ende.", (v) => v.dir === 0 && v.progress === 10),
		goal("analysis", "Zerlege Wasser vollständig durch Elektrolyse.", (v) => v.dir === 1 && v.current === 1 && v.progress === 10),
		goal("stop", "Zeige: Ohne Strom läuft die Zerlegung nicht.", (v) => v.dir === 1 && v.current === 0 && v.progress > 0),
	],
};

export const STAGE_REAKTIONSENERGIE = makeStage(
	{
		id: "reaktionsenergie",
		stageNumber: 6,
		title: "Energie bei chemischen Reaktionen",
		subtitle: "Exotherm und endotherm, Aktivierungsenergie, Katalysator",
		icon: "🔥",
		accent: "#c2410c",
		badgeTitle: "Energieprofi der Chemie",
		lehrplanLabel: "NT8 · 2.5 Energetische Betrachtung von chemischen Reaktionen",
	},
	[
		{
			id: "reaktionsenergie",
			title: "Exotherm und endotherm",
			subtitle: "Beschreibe Stoff- und Energieumwandlung bei Reaktionen und unterscheide exotherm und endotherm.",
			section: "2.5",
			why: "Ob Grillkohle, Wunderkerze oder Elektrolyse: Bei jeder chemischen Reaktion entstehen neue Stoffe, und Energie wird abgegeben oder aufgenommen.",
			text: [
				"Bei einer chemischen Reaktion werden Stoffe umgewandelt, und gleichzeitig wird Energie umgewandelt. Betrachtet man die Stoffe als <strong>geschlossenes System</strong>, gilt der <strong>Energieerhaltungssatz</strong>: Die Energie, die das System abgibt, geht nicht verloren; sie steckt danach als Wärme oder Licht in der Umgebung.",
				"Bei einer <strong>exothermen Reaktion</strong> wird Energie an die Umgebung abgegeben, zum Beispiel beim Verbrennen von Magnesium oder Kohle. Die Produkte haben weniger innere Energie als die Ausgangsstoffe. Bei einer <strong>endothermen Reaktion</strong> muss ständig Energie zugeführt werden, zum Beispiel bei der Zerlegung von Wasser durch Elektrolyse. Hört die Energiezufuhr auf, stoppt die Reaktion.",
				"Ein <strong>Energiediagramm</strong> zeigt die innere Energie von links (Ausgangsstoffe) nach rechts (Produkte). Liegen die Produkte tiefer, ist die Reaktion exotherm; liegen sie höher, ist sie endotherm.",
			],
			example: "Ein Magnesiumband wird angezündet und verbrennt mit gleißend hellem Licht zu weißem Magnesiumoxid. Licht und Wärme werden abgegeben: Die Reaktion ist exotherm. Im Energiediagramm liegt Magnesiumoxid tiefer als Magnesium und Sauerstoff.",
			rule: "Exotherm: Energie wird abgegeben, die Produkte liegen im Energiediagramm tiefer. Endotherm: Energie wird aufgenommen, die Produkte liegen höher.",
			formulas: [
				{ name: "Exotherm", html: "Ausgangsstoffe → Produkte + Energie", quantities: "z. B. Verbrennung von Magnesium oder Kohle" },
				{ name: "Endotherm", html: "Ausgangsstoffe + Energie → Produkte", quantities: "z. B. Elektrolyse von Wasser" },
			],
			quiz: { q: "Bei einer Reaktion wird es im Reagenzglas heiß. Was gilt?", right: "Sie ist exotherm, Energie wird abgegeben.", wrong: ["Sie ist endotherm, Energie wird aufgenommen.", "Es findet keine Energieumwandlung statt."], why: "Die abgegebene Energie erwärmt die Umgebung." },
			lab: energyLab,
			exercises: [
				choicePool("einordnen", "Abgegeben: exotherm. Aufgenommen: endotherm.", [
					{ q: "Holzkohle glüht im Grill. Wie ordnest du die Reaktion ein?", right: "exotherm", wrong: ["endotherm", "keine chemische Reaktion"], why: "Die Kohle gibt Wärme und Licht ab." },
					{ q: "Wasser wird durch Elektrolyse zerlegt. Wie ordnest du die Reaktion ein?", right: "endotherm", wrong: ["exotherm", "keine chemische Reaktion"], why: "Ohne elektrische Energie läuft die Zerlegung nicht." },
					{ q: "Wo liegen bei einer exothermen Reaktion die Produkte im Energiediagramm?", right: "Tiefer als die Ausgangsstoffe", wrong: ["Höher als die Ausgangsstoffe", "Genau gleich hoch"], why: "Sie haben Energie abgegeben." },
				], [
					{ q: "Zucker wird im Reagenzglas trocken erhitzt und wird schwarz. Sobald der Brenner aus ist, hört die Reaktion auf. Was folgt?", right: "Die Reaktion ist endotherm.", wrong: ["Die Reaktion ist exotherm.", "Es entsteht kein neuer Stoff."], why: "Sie braucht ständige Energiezufuhr." },
					{ q: "Wohin geht die Energie, die bei einer exothermen Reaktion abgegeben wird?", right: "In die Umgebung, zum Beispiel als Wärme und Licht", wrong: ["Sie wird vernichtet.", "Sie bleibt in den Produkten gespeichert."], why: "Es gilt der Energieerhaltungssatz." },
					{ q: "Warum betrachtet man die Stoffe einer Reaktion als geschlossenes System?", right: "So lässt sich zählen, wie viel Energie mit der Umgebung ausgetauscht wird.", wrong: ["Weil Reaktionen nur in Dosen stattfinden.", "Weil dann keine neuen Stoffe entstehen."], why: "Die Energiebilanz bezieht sich auf das System und seine Umgebung." },
				]),
				{
					id: "bilanz",
					make: (rng, level) => {
						const start = rng.pick([40, 50, 60, 70]);
						const diff = rng.pick([15, 20, 25, 30]);
						const exo = rng.int(0, 1) === 1;
						const end = exo ? start - diff : start + diff;
						if (level === 1) {
							return numberTask(level, {
								prompt: `Im Energiediagramm haben die Ausgangsstoffe ${start} Einheiten innere Energie, die Produkte ${end} Einheiten. Wie viele Einheiten werden ${exo ? "abgegeben" : "aufgenommen"}?`,
								given: [`Ausgangsstoffe: ${start}`, `Produkte: ${end}`],
								hint: "Energie = Unterschied der beiden Höhen im Diagramm",
								answer: diff,
								unit: "",
								digits: 0,
								label: "Energie (Einheiten)",
								steps: ["Bilde die Differenz der inneren Energien.", exo ? `${start} − ${end}` : `${end} − ${start}`, `<strong>${diff} Einheiten ${exo ? "abgegeben (exotherm)" : "aufgenommen (endotherm)"}</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `Eine Reaktion gibt ${diff} Einheiten Energie an die Umgebung ab. Die Ausgangsstoffe haben ${start} Einheiten innere Energie. Wie viel innere Energie haben die Produkte?`,
							given: [`abgegeben: ${diff}`, `Ausgangsstoffe: ${start}`],
							hint: "",
							answer: start - diff,
							unit: "",
							digits: 0,
							label: "Produkte (Einheiten)",
							steps: ["Abgegebene Energie fehlt den Produkten.", `${start} − ${diff}`, `<strong>${start - diff} Einheiten</strong>`],
							slips: [{ value: start + diff, hint: "Bei einer exothermen Reaktion haben die Produkte weniger innere Energie." }],
						});
					},
				},
				choicePool("system", "Neue Stoffe und Energie: beides gehört zur Reaktion.", [
					{ q: "Was wird bei einer chemischen Reaktion außer den Stoffen umgewandelt?", right: "Energie", wrong: ["Nichts", "Nur die Farbe"], why: "Jede Reaktion ist auch eine Energieumwandlung." },
					{ q: "Welches Beispiel ist eine endotherme Reaktion?", right: "Zerlegung von Wasser durch Elektrolyse", wrong: ["Verbrennung von Magnesium", "Verbrennung von Kohle"], why: "Sie braucht dauernd elektrische Energie." },
					{ q: "Welche Beobachtung zeigt eine exotherme Reaktion?", right: "Das Gemisch wird heiß und leuchtet.", wrong: ["Das Gemisch kühlt ab, solange Strom fließt.", "Es passiert nur, solange der Brenner heizt."], why: "Abgegebene Energie wird als Wärme und Licht sichtbar." },
				], [
					{ q: "Ein Wärmepack aus der Apotheke wird nach dem Knicken warm. Was zeigt das?", right: "In ihm läuft ein exothermer Vorgang ab.", wrong: ["In ihm läuft ein endothermer Vorgang ab.", "Er erzeugt Energie aus dem Nichts."], why: "Er gibt Wärme an die Umgebung ab." },
					{ q: "Ein Kühlpack wird nach dem Knicken kalt. Was passiert mit der Energie der Umgebung?", right: "Das Pack nimmt Wärme aus der Umgebung auf.", wrong: ["Das Pack gibt Kälte ab, die es erzeugt.", "Die Energie verschwindet."], why: "Ein endothermer Vorgang entzieht der Umgebung Wärme." },
					{ q: "Warum ist die Verbrennung von Kohle für Kraftwerke nützlich?", right: "Sie ist exotherm und liefert Wärme für den Dampf.", wrong: ["Sie ist endotherm und kühlt den Kessel.", "Sie erzeugt direkt elektrischen Strom."], why: "Die freigesetzte Energie erhitzt Wasser zu Dampf." },
				]),
			],
			done: "Du unterscheidest exotherme und endotherme Reaktionen im Energiediagramm.",
		},
		{
			id: "katalysator",
			title: "Aktivierungsenergie und Katalysator",
			subtitle: "Erkläre die Aktivierungsenergie und wie ein Katalysator Reaktionen erleichtert.",
			section: "2.5",
			why: "Ein Streichholz brennt erst, wenn man es anreißt, und im Auto macht ein Katalysator giftige Abgase unschädlicher. Beides hängt mit der Aktivierungsenergie zusammen.",
			text: [
				"Auch exotherme Reaktionen starten meist nicht von selbst. Erst muss man Energie zuführen, zum Beispiel durch Anzünden. Diese Startenergie heißt <strong>Aktivierungsenergie</strong>. Im Energiediagramm ist sie der „Berg“, den die Ausgangsstoffe überwinden müssen. Danach läuft eine exotherme Reaktion von selbst weiter.",
				"Ein <strong>Katalysator</strong> ist ein Stoff, der die Aktivierungsenergie herabsetzt. Die Reaktion läuft dann schon bei niedrigerer Temperatur oder schneller ab. Der Katalysator wird dabei <strong>nicht verbraucht</strong>.",
				"Im <strong>Abgaskatalysator</strong> von Autos sorgen Edelmetalle wie Platin dafür, dass giftiges Kohlenstoffmonoxid und andere Schadstoffe zu weniger schädlichen Stoffen reagieren. Im M-Zug kommen die <strong>Enzyme</strong> dazu: Sie sind die Katalysatoren in Lebewesen, zum Beispiel bei der Verdauung.",
			],
			example: "Kohlenstoffmonoxid reagiert im Modell ohne Katalysator erst ab 60 Einheiten Energie mit Sauerstoff. Mit Platin genügen 25 Einheiten. Deshalb arbeitet der Abgaskatalysator schon, wenn der Motor warm ist, und nicht erst bei extremen Temperaturen.",
			rule: "Die Aktivierungsenergie startet eine Reaktion. Ein Katalysator senkt sie und wird dabei nicht verbraucht.",
			formulas: [
				{ name: "Aktivierungsenergie", html: "Energie, die zum Start einer Reaktion nötig ist", quantities: "der „Berg“ im Energiediagramm" },
				{ name: "Katalysator", html: "senkt die Aktivierungsenergie, wird nicht verbraucht", quantities: "z. B. Abgaskatalysator; im M-Zug auch Enzyme" },
			],
			quiz: { q: "Was bewirkt ein Katalysator?", right: "Er senkt die Aktivierungsenergie.", wrong: ["Er liefert die Energie der Reaktion.", "Er wird bei der Reaktion verbraucht."], why: "Die Reaktion läuft dadurch leichter oder schneller ab." },
			lab: catalystLab,
			exercises: [
				choicePool("aktivierung", "Ohne Startenergie kein Start.", [
					{ q: "Warum brennt ein Streichholz nicht von selbst?", right: "Erst die Reibungswärme liefert die Aktivierungsenergie.", wrong: ["Weil die Verbrennung endotherm ist.", "Weil Streichhölzer keinen Brennstoff enthalten."], why: "Die Reaktion braucht eine Startenergie." },
					{ q: "Wie heißt die Energie, die eine Reaktion zum Start braucht?", right: "Aktivierungsenergie", wrong: ["Reaktionswärme", "Bewegungsenergie"], why: "Sie ist der Berg im Energiediagramm." },
					{ q: "Was passiert mit einem Katalysator während der Reaktion?", right: "Er bleibt unverändert und wird nicht verbraucht.", wrong: ["Er verbrennt mit.", "Er wird zum Produkt."], why: "Er wirkt immer wieder." },
				], [
					{ q: "Warum läuft eine Kerze weiter, nachdem man sie angezündet hat?", right: "Die Verbrennung ist exotherm und liefert selbst die Aktivierungsenergie für weiteres Wachs.", wrong: ["Weil das Streichholz weiter Energie liefert.", "Weil die Reaktion endotherm ist."], why: "Ein Teil der abgegebenen Wärme hält die Reaktion am Laufen." },
					{ q: "Warum arbeitet ein Abgaskatalysator kurz nach dem Kaltstart schlecht?", right: "Er ist noch zu kalt, die zugeführte Energie reicht noch nicht.", wrong: ["Weil er beim Fahren verbraucht wird.", "Weil Abgase dann exotherm sind."], why: "Auch die gesenkte Aktivierungsenergie muss erreicht werden." },
					{ q: "Was ändert ein Katalysator am Energiediagramm?", right: "Der Berg der Aktivierungsenergie wird niedriger.", wrong: ["Die Produkte liegen höher.", "Die Ausgangsstoffe verschwinden."], why: "Anfang und Ende bleiben gleich, nur der Weg wird leichter." },
				]),
				{
					id: "senken",
					make: (rng, level) => {
						const without = rng.pick([60, 70, 80, 90]);
						const withCat = rng.pick([20, 25, 30, 35]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Ohne Katalysator braucht eine Reaktion ${without} Einheiten Aktivierungsenergie, mit Katalysator ${withCat} Einheiten. Um wie viele Einheiten senkt der Katalysator die Aktivierungsenergie?`,
								given: [`ohne: ${without}`, `mit: ${withCat}`],
								hint: "Unterschied = ohne − mit",
								answer: without - withCat,
								unit: "",
								digits: 0,
								label: "Einheiten",
								steps: ["Bilde die Differenz.", `${without} − ${withCat}`, `<strong>${without - withCat} Einheiten</strong>`],
							});
						}
						const share = (withCat / without) * 100;
						return numberTask(level, {
							prompt: `Ein Katalysator senkt die Aktivierungsenergie von ${without} auf ${withCat} Einheiten. Wie viel Prozent der ursprünglichen Aktivierungsenergie sind noch nötig?`,
							given: [`ohne: ${without}`, `mit: ${withCat}`],
							hint: "",
							answer: share,
							unit: "%",
							digits: 1,
							steps: ["Teile den neuen durch den alten Wert.", `${withCat} : ${without} · 100 %`, `<strong>${fmt(share, 1)} %</strong>`],
							slips: [{ value: 100 - share, hint: "Das ist die Ersparnis. Gefragt ist der Anteil, der noch nötig ist." }],
						});
					},
				},
				choicePool("anwendung", "Katalysatoren in Technik und Körper", [
					{ q: "Welcher Stoff wird im Abgaskatalysator umgewandelt?", right: "Giftiges Kohlenstoffmonoxid", wrong: ["Sauerstoff aus der Luft", "Benzin im Tank"], why: "Er reagiert zu Kohlenstoffdioxid." },
					{ q: "Welche Metalle wirken im Abgaskatalysator?", right: "Edelmetalle wie Platin", wrong: ["Natrium und Kalium", "Eisen und Zink im Tank"], why: "Sie senken die Aktivierungsenergie." },
					{ q: "Wie nennt man Katalysatoren in Lebewesen?", right: "Enzyme", wrong: ["Hormone", "Vitamine"], why: "Enzyme beschleunigen Reaktionen im Körper." },
				], [
					{ q: "Verdauungsenzyme zerlegen Stärke bei Körpertemperatur. Was zeigt das?", right: "Enzyme senken die Aktivierungsenergie so weit, dass 37 °C genügen.", wrong: ["Der Körper ist ein Hochofen.", "Stärke zerfällt ohne Enzyme sofort."], why: "Ohne Enzyme ginge die Zerlegung bei 37 °C viel zu langsam." },
					{ q: "Warum muss ein Abgaskatalysator nicht ständig nachgefüllt werden?", right: "Er wird bei der Reaktion nicht verbraucht.", wrong: ["Weil er Energie erzeugt.", "Weil er aus Benzin besteht."], why: "Ein Katalysator bleibt erhalten." },
					{ q: "Was ist der Nutzen eines Katalysators in der Industrie?", right: "Reaktionen laufen bei niedrigerer Temperatur ab; das spart Energie.", wrong: ["Er macht aus endothermen Reaktionen exotherme.", "Er erzeugt neue Rohstoffe aus nichts."], why: "Weniger Aktivierungsenergie heißt weniger Heizen." },
				]),
			],
			done: "Du erklärst die Aktivierungsenergie und die Wirkung eines Katalysators.",
		},
		{
			id: "umkehrbarkeit",
			title: "Umkehrbare Reaktionen",
			subtitle: "Erkläre mit der Energie, warum sich chemische Reaktionen umkehren lassen.",
			section: "2.5",
			tracks: ["M"],
			why: "Wasser kann man zerlegen und wieder bilden. Wer die Energie betrachtet, versteht, warum Akkus und Brennstoffzellen funktionieren.",
			text: [
				"Viele chemische Reaktionen lassen sich <strong>umkehren</strong>. Aus Wasserstoff und Sauerstoff entsteht Wasser (<strong>Synthese</strong>); Wasser lässt sich durch Elektrolyse wieder in Wasserstoff und Sauerstoff zerlegen (<strong>Analyse</strong>). Ähnlich lässt sich Kupferacetat durch Erhitzen zersetzen und wieder bilden.",
				"Die Energie ist dabei der Schlüssel: Ist die Hinreaktion exotherm, ist die Rückreaktion endotherm, und zwar mit <strong>genau gleich viel Energie</strong>. Bei der Synthese von Wasser wird Energie frei; bei der Analyse muss dieselbe Energiemenge zugeführt werden.",
				"Im Energiediagramm sind Hin- und Rückreaktion Spiegelbilder: Was die eine bergab geht, muss die andere bergauf. Deshalb läuft die endotherme Richtung nur, solange Energie zugeführt wird.",
			],
			example: "Bei der Synthese einer bestimmten Menge Wasser werden im Modell 50 Einheiten Energie frei. Will man genau dieses Wasser wieder zerlegen, muss die Elektrolyse 50 Einheiten elektrische Energie zuführen.",
			rule: "Eine Reaktion lässt sich umkehren. Ist die Hinreaktion exotherm, ist die Rückreaktion endotherm, mit gleich großer Energie.",
			formulas: [
				{ name: "Synthese", html: "Wasserstoff + Sauerstoff → Wasser + Energie", quantities: "exotherm" },
				{ name: "Analyse", html: "Wasser + Energie → Wasserstoff + Sauerstoff", quantities: "endotherm, gleiche Energiemenge" },
			],
			quiz: { q: "Die Synthese von Wasser ist exotherm. Was gilt für die Zerlegung von Wasser?", right: "Sie ist endotherm und braucht gleich viel Energie.", wrong: ["Sie ist auch exotherm.", "Sie braucht keine Energie."], why: "Hin- und Rückreaktion sind energetisch Spiegelbilder." },
			lab: reversibleLab,
			exercises: [
				choicePool("richtung", "Hinreaktion exotherm → Rückreaktion endotherm.", [
					{ q: "Wie heißt die Bildung eines Stoffes aus seinen Elementen?", right: "Synthese", wrong: ["Analyse", "Elektrolyse der Elemente"], why: "Synthese bedeutet Zusammensetzen." },
					{ q: "Wie heißt die Zerlegung eines Stoffes?", right: "Analyse", wrong: ["Synthese", "Neutralisation"], why: "Analyse bedeutet Zerlegen." },
					{ q: "Warum läuft die Elektrolyse von Wasser nur mit Strom?", right: "Sie ist endotherm und braucht ständig Energie.", wrong: ["Weil Wasser Strom erzeugt.", "Weil sie exotherm ist."], why: "Ohne Energiezufuhr stoppt die Zerlegung." },
				], [
					{ q: "Eine Brennstoffzelle bildet aus Wasserstoff und Sauerstoff Wasser und liefert Strom. Wie hängt das mit der Elektrolyse zusammen?", right: "Sie nutzt die exotherme Rückreaktion der Elektrolyse.", wrong: ["Sie macht genau dasselbe wie die Elektrolyse.", "Sie erzeugt Energie ohne Reaktion."], why: "Synthese und Analyse kehren einander um." },
					{ q: "Beim Laden eines Akkus wird eine Reaktion erzwungen, beim Entladen läuft sie zurück. Was gilt beim Laden?", right: "Es muss Energie zugeführt werden.", wrong: ["Es wird Energie abgegeben.", "Es findet keine Reaktion statt."], why: "Die erzwungene Richtung ist endotherm." },
					{ q: "Was gilt für die Energiemengen von Hin- und Rückreaktion?", right: "Sie sind gleich groß, nur die Richtung ist umgekehrt.", wrong: ["Die Rückreaktion braucht immer doppelt so viel.", "Sie haben nichts miteinander zu tun."], why: "So bleibt die Energie erhalten." },
				]),
				{
					id: "gleich",
					make: (rng, level) => {
						const e = rng.pick([30, 40, 50, 60, 75]);
						const k = rng.pick([2, 3, 4]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Bei der Synthese einer Portion Wasser werden ${e} Einheiten Energie frei. Wie viele Einheiten braucht die Elektrolyse, um genau diese Portion wieder zu zerlegen?`,
								given: [`Synthese: ${e} Einheiten frei`],
								hint: "Rückreaktion: gleiche Energie, andere Richtung",
								answer: e,
								unit: "",
								digits: 0,
								label: "Einheiten",
								steps: ["Hin- und Rückreaktion sind Spiegelbilder.", `gleich viel wie bei der Synthese`, `<strong>${e} Einheiten</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `Bei der Synthese einer Portion Wasser werden ${e} Einheiten Energie frei. Wie viel Energie braucht die Elektrolyse für die ${k}-fache Menge Wasser?`,
							given: [`eine Portion: ${e} Einheiten`, `${k}-fache Menge`],
							hint: "",
							answer: e * k,
							unit: "",
							digits: 0,
							label: "Einheiten",
							steps: ["Für eine Portion braucht die Analyse gleich viel Energie wie die Synthese abgibt.", `${e} · ${k}`, `<strong>${e * k} Einheiten</strong>`],
							slips: [{ value: e, hint: "Das gilt für eine Portion. Hier ist die Menge größer." }],
						});
					},
				},
				choicePool("beispiele", "Synthese und Analyse an Beispielen", [
					{ q: "Welche Reaktion ist die Umkehrung der Wasserelektrolyse?", right: "Wasserstoff verbrennt mit Sauerstoff zu Wasser.", wrong: ["Wasser verdampft.", "Wasser gefriert zu Eis."], why: "Verdampfen und Gefrieren sind keine chemischen Reaktionen." },
					{ q: "Welches Beispiel nennt der Lehrplan noch für eine umkehrbare Reaktion?", right: "Zersetzung und Bildung von Kupferacetat", wrong: ["Schmelzen von Schokolade", "Lösen von Zucker"], why: "Dabei entstehen und vergehen Stoffe." },
					{ q: "Was zeigt das Energiediagramm der Rückreaktion?", right: "Das Spiegelbild der Hinreaktion", wrong: ["Eine waagrechte Linie", "Dieselbe Kurve in gleicher Richtung"], why: "Bergab wird bergauf." },
				], [
					{ q: "Warum ist Wasserstoff ein möglicher Energiespeicher?", right: "Mit Strom kann man Wasser zerlegen; die Energie wird beim Verbrennen von Wasserstoff wieder frei.", wrong: ["Weil Wasserstoff Energie erzeugt.", "Weil Wasser von selbst zerfällt."], why: "Die Umkehrbarkeit macht ihn zum Speicher." },
					{ q: "Warum kann man Wasser nicht durch einfaches Stehenlassen zerlegen?", right: "Die Zerlegung ist endotherm; ohne Energiezufuhr läuft sie nicht.", wrong: ["Weil Wasser kein Stoff ist.", "Weil Wasser exotherm zerfällt."], why: "Endotherme Reaktionen brauchen dauernd Energie." },
					{ q: "Was bleibt bei Synthese und Analyse gleich?", right: "Die Atome, nur ihre Anordnung ändert sich.", wrong: ["Die Stoffe", "Die Richtung des Energieflusses"], why: "Die Atome werden neu verknüpft." },
				]),
			],
			done: "Du erklärst die Umkehrbarkeit von Reaktionen mit der Energie.",
		},
	],
);
