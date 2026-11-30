import { fmt } from "../exercises/format";
import type { Rng } from "../exercises/rng";
import { GHS, HOUSEHOLD, OXIDES, PROTON_CASES, SOLUTIONS, indicatorColour, phWord } from "../lab/chemistry";
import { goal, select } from "../lab/learning-controls";
import type { DifficultyLevel, ExerciseTask, LabDefinition } from "../model/types";
import { choicePool, choiceTask, makeStage } from "./helpers";

const hazardLab: LabDefinition = {
	kind: "hazard",
	title: "Die GHS-Gefahrenpiktogramme",
	intro: "Wähle ein Piktogramm. Rote Raute, schwarzes Symbol: Es warnt vor einer bestimmten Gefahr und sagt dir, wie du dich schützt.",
	params: [select("p", "Piktogramm", GHS.map((g) => g.code + ": " + g.name))],
	readouts: [
		{ key: "meaning", label: "Bedeutung", emphasis: true, compute: (v) => GHS[v.p].meaning },
		{ key: "example", label: "Beispiel", compute: (v) => GHS[v.p].example },
		{ key: "measure", label: "Schutz und Entsorgung", compute: (v) => GHS[v.p].measure },
	],
	goals: [
		goal("corrosive", "Finde das Zeichen, das auf Rohrreiniger und konzentrierten Säuren steht.", (v) => GHS[v.p].code === "GHS05"),
		goal("flame", "Finde das Zeichen für leicht entzündbare Stoffe.", (v) => GHS[v.p].code === "GHS02"),
		goal("env", "Finde das Zeichen für Stoffe, die nie in den Ausguss dürfen, weil sie Gewässer schädigen.", (v) => GHS[v.p].code === "GHS09"),
	],
};

const phLab: LabDefinition = {
	kind: "ph",
	title: "Indikatoren und pH-Skala",
	intro: "Gib einige Tropfen Indikator zu einer Lösung aus dem Haushalt. Die Farbe verrät, ob die Lösung sauer, neutral oder basisch ist. Die pH-Werte sind gerundete Richtwerte.",
	params: [select("s", "Lösung", SOLUTIONS.map((s) => s.name)), select("ind", "Indikator", ["Universalindikator", "Blaukrautsaft (Rotkohlsaft)"])],
	readouts: [
		{ key: "colour", label: "Farbe des Indikators", emphasis: true, compute: (v) => indicatorColour(v.ind, SOLUTIONS[v.s].ph).name },
		{ key: "ph", label: "pH-Wert (etwa)", digits: 1, compute: (v) => SOLUTIONS[v.s].ph },
		{ key: "word", label: "Die Lösung ist", compute: (v) => phWord(SOLUTIONS[v.s].ph) },
	],
	goals: [
		goal("red", "Färbe Blaukrautsaft mit einer stark sauren Lösung rot.", (v) => v.ind === 1 && SOLUTIONS[v.s].ph <= 3),
		goal("neutral", "Finde die neutrale Lösung.", (v) => SOLUTIONS[v.s].ph === 7),
		goal("base", "Finde die am stärksten basische Lösung.", (v) => SOLUTIONS[v.s].ph >= 12),
	],
};

const makingLab: LabDefinition = {
	kind: "acid-making",
	title: "Säuren und Laugen herstellen",
	intro: "Ein Oxid wird in Wasser gegeben. Ein Indikator zeigt, ob eine saure oder eine basische Lösung entsteht.",
	params: [select("ox", "Oxid", OXIDES.map((o) => o.name)), select("water", "Wasser", ["noch nicht zugegeben", "zugegeben"])],
	readouts: [
		{ key: "product", label: "Es entsteht", emphasis: true, compute: (v) => (v.water ? OXIDES[v.ox].product : "noch nichts: das Oxid liegt trocken vor") },
		{ key: "words", label: "Wortgleichung", compute: (v) => OXIDES[v.ox].name + " + Wasser → " + OXIDES[v.ox].product },
		{ key: "kind", label: "Lösung", compute: (v) => (v.water ? OXIDES[v.ox].kind : "–") },
		{ key: "formula", label: "Formelschreibweise (M-Zug)", compute: (v) => OXIDES[v.ox].formula },
	],
	goals: [
		goal("co2", "Stelle Kohlensäure her, wie im Sprudelwasser.", (v) => v.ox === 1 && v.water === 1),
		goal("lauge", "Stelle eine Lauge her.", (v) => OXIDES[v.ox].kind === "basisch" && v.water === 1),
		goal("so2", "Stelle schweflige Säure her.", (v) => v.ox === 0 && v.water === 1),
	],
};

const protonLab: LabDefinition = {
	kind: "protons",
	title: "Protonen wandern",
	intro: "Wähle einen Vorgang und lass die Reaktion ablaufen. Ein Proton (H⁺) wandert vom Donator zum Akzeptor.",
	params: [select("c", "Vorgang", PROTON_CASES.map((p) => p.name)), select("step", "Zeitpunkt", ["vorher", "nachher"])],
	readouts: [
		{ key: "eq", label: "Teilchen", emphasis: true, compute: (v) => (v.step ? PROTON_CASES[v.c].after : PROTON_CASES[v.c].before) },
		{ key: "donor", label: "Protonendonator (gibt H⁺ ab)", compute: (v) => PROTON_CASES[v.c].donor },
		{ key: "acceptor", label: "Protonenakzeptor (nimmt H⁺ auf)", compute: (v) => PROTON_CASES[v.c].acceptor },
	],
	goals: [
		goal("hcl", "Zeige, wie Chlorwasserstoff als Säure ein Proton an Wasser abgibt.", (v) => v.c === 0 && v.step === 1),
		goal("nh3", "Zeige, wie Ammoniak als Base ein Proton aufnimmt.", (v) => v.c === 1 && v.step === 1),
		goal("water", "Zeige, wie aus Oxonium- und Hydroxid-Ionen Wasser entsteht.", (v) => v.c === 2 && v.step === 1),
	],
};

const usesLab: LabDefinition = {
	kind: "acid-uses",
	title: "Säuren und Laugen im Haushalt",
	intro: "Wähle ein Produkt. Die Karte zeigt, wofür man es nutzt, wie gefährlich es ist und wie du dich schützt.",
	params: [select("prod", "Produkt", HOUSEHOLD.map((h) => h.name))],
	readouts: [
		{ key: "kind", label: "Lösung ist", emphasis: true, compute: (v) => HOUSEHOLD[v.prod].kind || "–" },
		{ key: "acts", label: "Nutzen", compute: (v) => HOUSEHOLD[v.prod].acts || "–" },
		{ key: "risk", label: "Risiko", compute: (v) => HOUSEHOLD[v.prod].risk || "–" },
		{ key: "protect", label: "Schutz", compute: (v) => HOUSEHOLD[v.prod].protect || "–" },
	],
	goals: [
		goal("kalk", "Finde eine Säure, die Kalk im Wasserkocher löst.", (v) => v.prod === 1),
		goal("abfluss", "Finde die Lauge, die Haare und Fett im Abfluss löst.", (v) => v.prod === 3),
		goal("mix", "Finde das Produkt, das man nie mit sauren Reinigern mischen darf.", (v) => v.prod === 4),
	],
};

/** Choice task: name the indicator colour for a random household solution. */
function colourTask(rng: Rng, level: DifficultyLevel): ExerciseTask {
	const s = rng.pick(SOLUTIONS);
	const ind = level === 1 ? 0 : 1;
	const right = indicatorColour(ind, s.ph).name;
	const pool = ind === 0 ? ["rot", "orange", "gelb", "grün", "blau", "violett"] : ["rot", "rosa", "violett", "blau", "grün", "gelb"];
	const wrong = rng.shuffle(pool.filter((c) => c !== right)).slice(0, 2) as [string, string];
	return choiceTask(
		rng,
		level,
		{
			q: level === 1 ? `Welche Farbe zeigt Universalindikator in ${s.name} (pH etwa ${fmt(s.ph, 1)})?` : `Du gibst Blaukrautsaft zu ${s.name}. Welche Farbe erwartest du?`,
			right,
			wrong,
			why: `${s.name} ist ${phWord(s.ph)} (pH etwa ${fmt(s.ph, 1)}). ${ind === 0 ? "Universalindikator" : "Blaukrautsaft"} wird dann ${right}.`,
		},
		"Universalindikator: sauer rot bis gelb, neutral grün, basisch blau bis violett",
	);
}

export const STAGE_SAEUREN = makeStage(
	{
		id: "saeuren",
		stageNumber: 14,
		title: "Säuren und Basen",
		subtitle: "Gefahrstoffe, pH-Wert, Herstellung und Anwendungen",
		icon: "🍋",
		accent: "#be123c",
		badgeTitle: "pH-Profi",
		lehrplanLabel: "NT8 · 4.3 Saure und basische Lösungen (Säuren und Basen)",
	},
	[
		{
			id: "gefahrstoffe",
			title: "Gefahrstoffe sicher handhaben",
			subtitle: "Erkenne Gefahrenpiktogramme und leite Schutzmaßnahmen und Entsorgung ab.",
			section: "4.3",
			why: "Viele Haushaltsprodukte tragen Gefahrensymbole. Wer sie lesen kann, schützt sich und andere und entsorgt Reste richtig.",
			text: [
				"Gefährliche Stoffe werden nach dem weltweit einheitlichen <strong>GHS</strong> gekennzeichnet: eine rote, auf der Spitze stehende Raute mit schwarzem Symbol. Dazu kommt ein Signalwort: <strong>„Gefahr“</strong> für schwere, <strong>„Achtung“</strong> für weniger schwere Gefahren.",
				"Wichtige Piktogramme: <strong>Ätzwirkung</strong> (zerstört Haut und Augen, z. B. Rohrreiniger, Salzsäure), <strong>Flamme</strong> (entzündbar), <strong>Totenkopf</strong> (giftig), <strong>Ausrufezeichen</strong> (reizend), <strong>Gesundheitsgefahr</strong> (schwere Schäden), <strong>Umwelt</strong> (gewässerschädlich).",
				"Laborregeln: Schutzbrille tragen, nichts essen und trinken, nicht am Stoff riechen, sondern zufächeln, Säure immer langsam ins Wasser geben, nie Wasser in die Säure. Reste nicht in den Ausguss: Gefahrstoffe kommen in Sammelbehälter oder zum Wertstoffhof.",
			],
			example: "Auf einem Rohrreiniger stehen das Ätz-Piktogramm und das Signalwort „Gefahr“. Daraus folgt: Schutzbrille und Handschuhe tragen, kindersicher aufbewahren, bei Augenkontakt sofort lange mit Wasser spülen und Hilfe holen.",
			rule: "Rote Raute mit Symbol: Gefahr. Piktogramm lesen, Schutzmaßnahmen ableiten (Brille, Handschuhe, Abstand), Reste richtig entsorgen.",
			formulas: [
				{ name: "GHS-Kennzeichnung", html: "rote Raute + Symbol + Signalwort „Gefahr“ oder „Achtung“", quantities: "z. B. Ätzwirkung, Flamme, Totenkopf, Umwelt" },
				{ name: "Laborregel", html: "Erst das Wasser, dann die Säure", quantities: "sonst kann sie heiß verspritzen" },
			],
			quiz: { q: "Was bedeutet das Piktogramm mit der Ätzwirkung (Flüssigkeit tropft auf Hand und Fläche)?", right: "Der Stoff zerstört Haut, Augen und Materialien.", wrong: ["Der Stoff ist leicht entzündbar.", "Der Stoff ist umweltfreundlich."], why: "Ätzende Stoffe wie Rohrreiniger greifen Gewebe an." },
			lab: hazardLab,
			exercises: [
				choicePool("piktogramm", "Symbol erkennen, Gefahr benennen", [
					{ q: "Welche Gefahr zeigt die Flamme?", right: "entzündbar", wrong: ["ätzend", "umweltgefährlich"], why: "Von Zündquellen fernhalten." },
					{ q: "Welche Gefahr zeigt der Totenkopf?", right: "giftig", wrong: ["explosiv", "reizend"], why: "Schon kleine Mengen können tödlich sein." },
					{ q: "Welches Signalwort steht bei schweren Gefahren?", right: "Gefahr", wrong: ["Achtung", "Vorsicht"], why: "„Achtung“ steht für weniger schwere Gefahren." },
				], [
					{ q: "Ein Reiniger trägt das Umwelt-Piktogramm. Wie entsorgst du Reste?", right: "Beim Wertstoffhof oder der Sonderabfallsammlung abgeben", wrong: ["In den Ausguss schütten", "Im Garten vergraben"], why: "Er schädigt Gewässer." },
					{ q: "Warum gibt man Säure ins Wasser und nicht umgekehrt?", right: "Gibt man Wasser in konzentrierte Säure, kann es heiß aufkochen und verspritzen.", wrong: ["Weil Wasser sonst sauer wird.", "Weil Säure sonst verdunstet."], why: "Beim Verdünnen wird Wärme frei." },
					{ q: "Warum riecht man im Labor nicht direkt an einem Stoff?", right: "Dämpfe können giftig oder ätzend sein; man fächelt sie vorsichtig zu.", wrong: ["Weil man sonst nichts riecht.", "Weil Gerüche im Labor verboten sind."], why: "So bleibt die Menge klein." },
				]),
				choicePool("schutz", "Aus der Gefahr den Schutz ableiten", [
					{ q: "Welcher Schutz passt zum Ätz-Piktogramm?", right: "Schutzbrille und Handschuhe", wrong: ["Nur ein Sonnenhut", "Kein Schutz nötig"], why: "Augen und Haut müssen geschützt werden." },
					{ q: "Was tust du, wenn ätzender Stoff ins Auge gelangt?", right: "Sofort lange mit Wasser spülen und Hilfe holen", wrong: ["Das Auge reiben", "Abwarten, ob es besser wird"], why: "Jede Sekunde zählt." },
					{ q: "Wo bewahrt man Rohrreiniger auf?", right: "Kindersicher im Originalbehälter", wrong: ["In einer Getränkeflasche", "Offen auf dem Küchentisch"], why: "So kann ihn niemand verwechseln." },
				], [
					{ q: "Warum darf man Chemikalien nie in Getränkeflaschen umfüllen?", right: "Jemand könnte sie verwechseln und trinken.", wrong: ["Weil Glas sonst schmilzt.", "Weil sie dann unwirksam werden."], why: "Verwechslungen führen zu schweren Unfällen." },
					{ q: "Was gehört zur Sicherheitsunterweisung vor einem Versuch?", right: "Gefahren der Stoffe, Schutzausrüstung, Verhalten im Notfall", wrong: ["Nur das Ergebnis des Versuchs", "Nur die Farbe der Stoffe"], why: "So kann jeder sicher arbeiten." },
					{ q: "Eine Flasche hat Flamme und Ausrufezeichen. Was folgt?", right: "Von Zündquellen fernhalten und Haut und Augen schützen", wrong: ["Nur kühl lagern, sonst nichts", "Ohne Bedenken verwenden"], why: "Beide Gefahren gelten gleichzeitig." },
				]),
				choicePool("regeln", "Laborregeln begründen", [
					{ q: "Warum isst und trinkt man im Labor nicht?", right: "Stoffe könnten in den Mund gelangen.", wrong: ["Weil es zu laut ist.", "Weil Essen Versuche stört."], why: "Gefahrstoffe dürfen nicht verschluckt werden." },
					{ q: "Warum trägt man lange Haare im Labor zusammengebunden?", right: "Sie könnten in die Brennerflamme geraten.", wrong: ["Damit man schneller arbeitet.", "Damit sie nicht nass werden."], why: "Haare sind leicht entzündbar." },
					{ q: "Was gehört nach dem Versuch in den Ausguss?", right: "Nur das, was die Lehrkraft ausdrücklich erlaubt", wrong: ["Alle Reste", "Alles, was flüssig ist"], why: "Viele Stoffe müssen gesammelt werden." },
				], [
					{ q: "Ein Mitschüler verschüttet Salzsäure auf den Tisch. Was ist richtig?", right: "Lehrkraft informieren und nach Anweisung aufnehmen, Hautkontakt vermeiden", wrong: ["Mit der Hand wegwischen", "Liegen lassen und weiterarbeiten"], why: "Ätzende Stoffe nie ungeschützt anfassen." },
					{ q: "Warum steht im Fachraum eine Augendusche?", right: "Damit man ätzende Stoffe sofort aus den Augen spülen kann", wrong: ["Zum Reinigen der Brillen", "Zum Kühlen von Getränken"], why: "Schnelles Spülen verhindert schwere Schäden." },
					{ q: "Welche Aussage ist eine Wertung, keine Sachaussage?", right: "Chemie ist gefährlich und sollte verboten werden.", wrong: ["Salzsäure ist ätzend.", "Spiritus ist entzündbar."], why: "Sie drückt eine Meinung aus." },
				]),
			],
			done: "Du liest Gefahrenpiktogramme und leitest Schutz und Entsorgung ab.",
		},
		{
			id: "ph-wert",
			title: "Sauer, neutral, basisch: der pH-Wert",
			subtitle: "Unterscheide Lösungen mit Indikatoren und beschreibe sie mit der pH-Skala.",
			section: "4.3",
			why: "Zitronensaft, Seife und Rohrreiniger unterscheiden sich in einer Zahl: dem pH-Wert. Mit Blaukrautsaft kannst du ihn sogar in der Küche bestimmen.",
			text: [
				"<strong>Indikatoren</strong> sind Farbstoffe, die ihre Farbe ändern, je nachdem ob eine Lösung sauer, neutral oder basisch ist. <strong>Universalindikator</strong> wird in sauren Lösungen rot bis gelb, in neutralen grün und in basischen blau bis violett. <strong>Blaukrautsaft</strong> (Rotkohlsaft) wird sauer rot bis rosa, neutral violett, basisch blau bis grün und stark basisch gelb.",
				"Die <strong>pH-Skala</strong> reicht von 0 bis 14. Unter 7 ist eine Lösung <strong>sauer</strong>, genau 7 ist <strong>neutral</strong>, über 7 ist sie <strong>basisch</strong> (alkalisch). Je kleiner der pH-Wert, desto stärker sauer; je größer, desto stärker basisch.",
				"Richtwerte: Zitronensaft etwa 2, Essig etwa 3, reines Wasser 7, Seifenlösung etwa 10, Rohrreiniger-Lösung etwa 13. Basische Lösungen nennt man auch <strong>Laugen</strong>.",
			],
			example: "Lena gibt Blaukrautsaft zu Essig: Er färbt sich rot, Essig ist sauer. In Seifenwasser wird der Saft grün: Seifenlösung ist basisch. In destilliertem Wasser bleibt er violett: neutral.",
			rule: "pH unter 7: sauer, pH 7: neutral, pH über 7: basisch. Indikatoren zeigen den Bereich durch ihre Farbe.",
			formulas: [
				{ name: "pH-Skala", html: "0 ← stark sauer · 7 neutral · stark basisch → 14", quantities: "je kleiner der Wert, desto saurer" },
				{ name: "Universalindikator", html: "rot, orange, gelb · grün · blau, violett", quantities: "sauer · neutral · basisch" },
			],
			quiz: { q: "Eine Lösung hat den pH-Wert 3. Wie ist sie?", right: "sauer", wrong: ["neutral", "basisch"], why: "Alle Werte unter 7 sind sauer." },
			lab: phLab,
			exercises: [
				{ id: "farbe", make: colourTask },
				choicePool("skala", "Unter 7 sauer, 7 neutral, über 7 basisch", [
					{ q: "Welcher pH-Wert ist neutral?", right: "7", wrong: ["0", "14"], why: "Reines Wasser hat pH 7." },
					{ q: "Welche Lösung ist am stärksten sauer?", right: "pH 1", wrong: ["pH 5", "pH 9"], why: "Je kleiner, desto saurer." },
					{ q: "Wie nennt man basische Lösungen auch?", right: "Laugen", wrong: ["Salze", "Indikatoren"], why: "Zum Beispiel Natronlauge." },
				], [
					{ q: "Seifenlösung hat etwa pH 10, Rohrreiniger etwa pH 13. Was stimmt?", right: "Rohrreiniger ist stärker basisch.", wrong: ["Seife ist stärker basisch.", "Beide sind sauer."], why: "Je größer der pH, desto stärker basisch." },
					{ q: "Warum ist der pH-Wert für die Haut wichtig?", right: "Sehr saure oder sehr basische Lösungen schädigen sie.", wrong: ["Weil die Haut pH 14 hat.", "Weil die Haut keinen pH-Wert verträgt."], why: "Extreme pH-Werte wirken ätzend." },
					{ q: "Ein Gartenboden zeigt mit Indikator pH 5. Was bedeutet das?", right: "Der Boden ist leicht sauer.", wrong: ["Der Boden ist stark basisch.", "Der Boden ist neutral."], why: "5 liegt unter 7." },
				]),
				choicePool("indikator", "Indikatoren zeigen den Bereich, nicht den Stoff.", [
					{ q: "Was ist ein Indikator?", right: "Ein Farbstoff, der sauer und basisch durch seine Farbe anzeigt", wrong: ["Eine Säure", "Ein Gerät zum Wiegen"], why: "Seine Farbe hängt vom pH-Wert ab." },
					{ q: "Welche Farbe hat Universalindikator in neutraler Lösung?", right: "grün", wrong: ["rot", "violett"], why: "Bei pH 7 ist er grün." },
					{ q: "Welchen Indikator kannst du aus der Küche selbst herstellen?", right: "Blaukrautsaft", wrong: ["Universalindikator", "Salzsäure"], why: "Rotkohl enthält einen Farbstoff, der als Indikator wirkt." },
				], [
					{ q: "Warum zeigt ein Indikator nicht, welcher Stoff gelöst ist?", right: "Er zeigt nur, ob die Lösung sauer, neutral oder basisch ist.", wrong: ["Weil er alle Stoffe gleich färbt.", "Weil er nur in Wasser wirkt."], why: "Essig und Zitronensaft färben ihn ähnlich." },
					{ q: "Blaukrautsaft wird in einer Lösung grün. Was folgt?", right: "Die Lösung ist basisch.", wrong: ["Die Lösung ist sauer.", "Die Lösung ist neutral."], why: "Grün zeigt basisch an." },
					{ q: "Warum sollte man Indikatoren nie in Lebensmittel geben, um sie zu testen?", right: "Laborindikatoren können giftig sein; man testet nur Proben.", wrong: ["Weil das Essen dann sauer wird.", "Weil Indikatoren Lebensmittel konservieren."], why: "Proben werden getrennt untersucht." },
				]),
			],
			done: "Du bestimmst mit Indikatoren, ob Lösungen sauer, neutral oder basisch sind, und nutzt die pH-Skala.",
		},
		{
			id: "saeuren-herstellen",
			title: "Säuren und Laugen herstellen",
			subtitle: "Beschreibe die Herstellung ausgewählter Säuren und Basen mit Wortgleichungen.",
			section: "4.3",
			why: "Saurer Regen, Sprudelwasser und Reinigungsmittel entstehen auf dieselbe Art: Ein Oxid reagiert mit Wasser.",
			text: [
				"<strong>Nichtmetalloxide</strong> bilden mit Wasser <strong>saure Lösungen</strong>. Schwefeldioxid entsteht beim Verbrennen von Schwefel; mit Wasser bildet es <strong>schweflige Säure</strong> (Ursache für sauren Regen). Kohlenstoffdioxid bildet mit Wasser <strong>Kohlensäure</strong>, die im Sprudelwasser steckt.",
				"<strong>Metalloxide</strong> bilden mit Wasser <strong>basische Lösungen</strong> (Laugen). Magnesiumoxid, das beim Verbrennen von Magnesium entsteht, bildet mit Wasser Magnesiumhydroxid-Lösung. Einige Metalle wie Natrium reagieren direkt mit Wasser zu einer Lauge (Natronlauge) und Wasserstoff.",
				"Als <strong>Wortgleichung</strong>: Schwefeldioxid + Wasser → schweflige Säure; Magnesiumoxid + Wasser → Magnesiumhydroxid. Im M-Zug zusätzlich mit Formeln: SO₂ + H₂O → H₂SO₃ und MgO + H₂O → Mg(OH)₂.",
			],
			example: "Schwefel wird in einem Standzylinder verbrannt. Es entsteht ein stechend riechendes Gas, Schwefeldioxid. Gibt man Wasser mit Universalindikator dazu und schüttelt, färbt sich der Indikator rot: Schwefeldioxid + Wasser → schweflige Säure.",
			rule: "Nichtmetalloxid + Wasser → saure Lösung. Metalloxid + Wasser → basische Lösung (Lauge).",
			formulas: [
				{ name: "Säure herstellen", html: "Nichtmetalloxid + Wasser → Säure", quantities: "Kohlenstoffdioxid + Wasser → Kohlensäure (H₂CO₃)" },
				{ name: "Lauge herstellen", html: "Metalloxid + Wasser → Lauge", quantities: "Magnesiumoxid + Wasser → Magnesiumhydroxid (Mg(OH)₂)" },
			],
			quiz: { q: "Was entsteht, wenn Kohlenstoffdioxid mit Wasser reagiert?", right: "Kohlensäure", wrong: ["Natronlauge", "Kochsalz"], why: "Ein Nichtmetalloxid bildet mit Wasser eine Säure." },
			lab: makingLab,
			exercises: [
				choicePool("wortgleichung", "Nichtmetalloxid → sauer, Metalloxid → basisch", [
					{ q: "Wie lautet die Wortgleichung für schweflige Säure?", right: "Schwefeldioxid + Wasser → schweflige Säure", wrong: ["Schwefel + Wasser → Schwefelsäure", "Schwefeldioxid → schweflige Säure + Wasser"], why: "Das Oxid reagiert mit Wasser." },
					{ q: "Welche Lösung entsteht aus Magnesiumoxid und Wasser?", right: "Eine basische Lösung", wrong: ["Eine saure Lösung", "Reines Wasser"], why: "Metalloxide bilden Laugen." },
					{ q: "Welches Oxid bildet mit Wasser eine Säure?", right: "Kohlenstoffdioxid", wrong: ["Magnesiumoxid", "Natriumoxid"], why: "Kohlenstoff ist ein Nichtmetall." },
				], [
					{ q: "Warum ist Sprudelwasser leicht sauer?", right: "Gelöstes Kohlenstoffdioxid bildet mit Wasser Kohlensäure.", wrong: ["Weil Mineralien darin sauer sind.", "Weil Wasser immer sauer ist."], why: "Kohlensäure senkt den pH-Wert." },
					{ q: "Wie entsteht saurer Regen?", right: "Schwefeldioxid aus Verbrennungen löst sich im Regenwasser und bildet Säure.", wrong: ["Weil Wolken Zitronensaft enthalten.", "Weil Regen Kalk enthält."], why: "Nichtmetalloxide bilden mit Wasser Säuren." },
					{ q: "Natrium reagiert mit Wasser. Was entsteht?", right: "Natronlauge und Wasserstoff", wrong: ["Salzsäure und Sauerstoff", "Kochsalz und Wasser"], why: "Alkalimetalle bilden mit Wasser Laugen." },
				]),
				choicePool("formel", "Formelschreibweise (M-Zug), Namen für alle", [
					{ q: "Welche Formel hat Kohlensäure?", right: "H₂CO₃", wrong: ["CO₂", "NaOH"], why: "CO₂ + H₂O → H₂CO₃." },
					{ q: "Welche Formel hat Natronlauge (Natriumhydroxid)?", right: "NaOH", wrong: ["NaCl", "H₂SO₃"], why: "Sie enthält Hydroxid-Gruppen OH." },
					{ q: "Welcher Stoff ist ein Metalloxid?", right: "Magnesiumoxid (MgO)", wrong: ["Schwefeldioxid (SO₂)", "Kohlenstoffdioxid (CO₂)"], why: "Magnesium ist ein Metall." },
				], [
					{ q: "Welche Formelgleichung beschreibt die Bildung von schwefliger Säure?", right: "SO₂ + H₂O → H₂SO₃", wrong: ["SO₂ + H₂O → H₂SO₄", "S + H₂O → H₂S"], why: "Schweflige Säure ist H₂SO₃." },
					{ q: "Was haben NaOH und Mg(OH)₂ gemeinsam?", right: "Beide enthalten Hydroxid (OH) und bilden basische Lösungen.", wrong: ["Beide sind Säuren.", "Beide enthalten Chlor."], why: "Hydroxide sind typisch für Laugen." },
					{ q: "Warum steht in Mg(OH)₂ eine Klammer?", right: "Weil zwei OH-Gruppen zum Magnesium gehören.", wrong: ["Weil Magnesium zweimal vorkommt.", "Weil das Molekül zerbrochen ist."], why: "Die 2 gilt für die ganze Klammer." },
				]),
				choicePool("nachweis", "Mit Indikator prüfen", [
					{ q: "Wie zeigst du, dass beim Verbrennen von Schwefel eine Säure entsteht?", right: "Das Gas in Wasser mit Universalindikator lösen: Er wird rot.", wrong: ["Das Gas wiegen.", "Das Gas anzünden."], why: "Rot zeigt eine saure Lösung." },
					{ q: "Welche Farbe zeigt Universalindikator in Magnesiumhydroxid-Lösung?", right: "blau", wrong: ["rot", "gelb"], why: "Die Lösung ist basisch." },
					{ q: "Was zeigt ein Indikator in Kohlensäure?", right: "Eine schwach saure Lösung", wrong: ["Eine stark basische Lösung", "Eine neutrale Lösung"], why: "Kohlensäure ist eine schwache Säure." },
				], [
					{ q: "Warum riecht man nie direkt an Schwefeldioxid?", right: "Es ist giftig und reizt die Atemwege.", wrong: ["Weil es geruchlos ist.", "Weil es explodiert."], why: "Nur zufächeln, unter dem Abzug arbeiten." },
					{ q: "Warum entfärbt sich der Indikator nach dem Erwärmen von Sprudelwasser wieder Richtung grün?", right: "Kohlenstoffdioxid entweicht, die Säure zerfällt.", wrong: ["Weil Wärme Laugen bildet.", "Weil der Indikator verbrennt."], why: "Kohlensäure ist nicht beständig." },
					{ q: "Warum entstehen bei Verbrennungen oft saure Gase?", right: "Viele Brennstoffe enthalten Nichtmetalle wie Kohlenstoff und Schwefel.", wrong: ["Weil Sauerstoff eine Säure ist.", "Weil Flammen sauer sind."], why: "Ihre Oxide bilden mit Wasser Säuren." },
				]),
			],
			done: "Du beschreibst die Herstellung von Säuren und Laugen mit Wortgleichungen.",
		},
		{
			id: "protonen",
			title: "Säuren geben Protonen ab",
			subtitle: "Charakterisiere Säuren als Protonendonatoren und Basen als Protonenakzeptoren.",
			section: "4.3",
			tracks: ["M"],
			why: "Warum ist eine Lösung überhaupt sauer? Die Antwort steckt in einem winzigen Teilchen: dem Proton, also dem Wasserstoff-Ion H⁺.",
			text: [
				"Nach der Vorstellung von Brønsted ist eine <strong>Säure</strong> ein Teilchen, das ein <strong>Proton</strong> (H⁺) abgibt: ein <strong>Protonendonator</strong>. Eine <strong>Base</strong> ist ein Teilchen, das ein Proton aufnimmt: ein <strong>Protonenakzeptor</strong>.",
				"Löst sich Chlorwasserstoff in Wasser, gibt jedes HCl-Molekül ein Proton an ein Wassermolekül ab: HCl + H₂O → H₃O⁺ + Cl⁻. Die <strong>Oxonium-Ionen</strong> H₃O⁺ machen die Lösung sauer. Ammoniak nimmt dagegen ein Proton vom Wasser auf: NH₃ + H₂O → NH₄⁺ + OH⁻. Die <strong>Hydroxid-Ionen</strong> OH⁻ machen die Lösung basisch.",
				"Wasser kann beides sein: Gegenüber HCl ist es Akzeptor, gegenüber NH₃ Donator. Treffen Oxonium- und Hydroxid-Ionen aufeinander, entsteht Wasser: H₃O⁺ + OH⁻ → 2 H₂O. Das ist der Kern der Neutralisation.",
			],
			example: "Salzsäure (gelöstes HCl) enthält viele H₃O⁺-Ionen: Universalindikator wird rot. Natronlauge enthält viele OH⁻-Ionen: Er wird violett. Mischt man passende Mengen, reagieren H₃O⁺ und OH⁻ zu Wasser, und der Indikator wird grün.",
			rule: "Säure = Protonendonator (gibt H⁺ ab), Base = Protonenakzeptor (nimmt H⁺ auf). H₃O⁺ macht sauer, OH⁻ macht basisch.",
			formulas: [
				{ name: "Säure in Wasser", html: "HCl + H<sub>2</sub>O → H<sub>3</sub>O<sup>+</sup> + Cl<sup>−</sup>", quantities: "HCl ist Protonendonator" },
				{ name: "Base in Wasser", html: "NH<sub>3</sub> + H<sub>2</sub>O → NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup>", quantities: "NH₃ ist Protonenakzeptor" },
			],
			quiz: { q: "Was ist ein Protonendonator?", right: "Ein Teilchen, das ein H⁺ abgibt: eine Säure", wrong: ["Ein Teilchen, das ein H⁺ aufnimmt", "Ein Teilchen, das Elektronen abgibt"], why: "Donator bedeutet Geber." },
			lab: protonLab,
			exercises: [
				choicePool("rollen", "Donator gibt, Akzeptor nimmt.", [
					{ q: "Was ist eine Base nach Brønsted?", right: "Ein Protonenakzeptor", wrong: ["Ein Protonendonator", "Ein Elektronenspender"], why: "Sie nimmt ein H⁺ auf." },
					{ q: "Welches Ion macht eine Lösung sauer?", right: "H₃O⁺ (Oxonium-Ion)", wrong: ["OH⁻ (Hydroxid-Ion)", "Na⁺"], why: "Es entsteht, wenn Wasser ein Proton aufnimmt." },
					{ q: "Welches Ion macht eine Lösung basisch?", right: "OH⁻ (Hydroxid-Ion)", wrong: ["H₃O⁺", "Cl⁻"], why: "Es kann Protonen aufnehmen." },
				], [
					{ q: "In NH₃ + H₂O → NH₄⁺ + OH⁻: Welche Rolle hat Wasser?", right: "Protonendonator", wrong: ["Protonenakzeptor", "Katalysator"], why: "Wasser gibt ein Proton an Ammoniak ab." },
					{ q: "In HCl + H₂O → H₃O⁺ + Cl⁻: Welche Rolle hat Wasser?", right: "Protonenakzeptor", wrong: ["Protonendonator", "Indikator"], why: "Wasser nimmt das Proton von HCl auf." },
					{ q: "Was entsteht, wenn H₃O⁺ und OH⁻ reagieren?", right: "Zwei Wassermoleküle", wrong: ["Wasserstoff und Sauerstoff", "Kochsalz"], why: "Das Proton wandert zum Hydroxid-Ion." },
				]),
				choicePool("formeln", "Formeln von Säuren und Laugen (M-Zug)", [
					{ q: "Welche Formel hat schweflige Säure?", right: "H₂SO₃", wrong: ["H₂SO₄", "SO₂"], why: "SO₂ + H₂O → H₂SO₃." },
					{ q: "Welches Teilchen ist ein Proton?", right: "H⁺", wrong: ["H₂", "OH⁻"], why: "Ein Wasserstoffatom ohne Elektron." },
					{ q: "Was gibt Kohlensäure H₂CO₃ in Wasser ab?", right: "Protonen (H⁺)", wrong: ["Hydroxid-Ionen", "Elektronen"], why: "Sie ist eine Säure." },
				], [
					{ q: "Warum ist Wasser ein besonderes Teilchen?", right: "Es kann je nach Partner Protonen abgeben oder aufnehmen.", wrong: ["Es ist immer eine Säure.", "Es nimmt nie an Reaktionen teil."], why: "Man nennt das einen Ampholyten." },
					{ q: "Wie viele Protonen kann ein H₂SO₃-Molekül höchstens abgeben?", right: "2", wrong: ["1", "3"], why: "Es enthält zwei abspaltbare Wasserstoffatome." },
					{ q: "Welcher Vorgang ist der Kern jeder Neutralisation?", right: "H₃O⁺ + OH⁻ → 2 H₂O", wrong: ["Na⁺ + Cl⁻ → NaCl", "H₂ + O₂ → H₂O₂"], why: "Die sauren und basischen Teilchen heben sich auf." },
				]),
				choicePool("deuten", "Teilchen deuten", [
					{ q: "Was ist in Salzsäure gelöst?", right: "H₃O⁺- und Cl⁻-Ionen", wrong: ["Na⁺- und OH⁻-Ionen", "Nur HCl-Moleküle ohne Ionen"], why: "HCl hat seine Protonen an Wasser abgegeben." },
					{ q: "Was ist in Natronlauge gelöst?", right: "Na⁺- und OH⁻-Ionen", wrong: ["H₃O⁺- und Cl⁻-Ionen", "Nur Wasser"], why: "Natriumhydroxid bildet Hydroxid-Ionen." },
					{ q: "Was bedeutet „Akzeptor“?", right: "Empfänger", wrong: ["Geber", "Zerstörer"], why: "Er nimmt das Proton an." },
				], [
					{ q: "Je mehr H₃O⁺-Ionen eine Lösung enthält, desto …", right: "kleiner ist ihr pH-Wert.", wrong: ["größer ist ihr pH-Wert.", "neutraler ist sie."], why: "Viele Oxonium-Ionen: stark sauer." },
					{ q: "Warum ist reines Wasser neutral?", right: "Es enthält gleich wenige H₃O⁺- wie OH⁻-Ionen.", wrong: ["Es enthält gar keine Ionen.", "Es enthält nur OH⁻-Ionen."], why: "Beide Ionensorten sind im Gleichgewicht." },
					{ q: "Was macht Ammoniak in Wasser zur Base?", right: "Es nimmt ein Proton auf, dabei bleiben OH⁻-Ionen zurück.", wrong: ["Es gibt ein Proton ab.", "Es enthält Natrium."], why: "Ammoniak ist Protonenakzeptor." },
				]),
			],
			done: "Du beschreibst Säuren als Protonendonatoren und Basen als Protonenakzeptoren.",
		},
		{
			id: "saeuren-alltag",
			title: "Säuren und Laugen im Alltag",
			subtitle: "Leite aus den Eigenschaften Verwendungen ab und wäge Risiken und Nutzen ab.",
			section: "4.3",
			why: "Entkalker, Essig, Rohrreiniger: Im Haushalt stehen viele Säuren und Laugen. Wer weiß, wie sie wirken, nutzt sie richtig und vermeidet Unfälle.",
			text: [
				"<strong>Säuren</strong> lösen Kalk und manche Metalle; sie schmecken sauer und konservieren Lebensmittel. Zitronensäure entkalkt Wasserkocher, Essigsäure macht Gurken haltbar, Phosphorsäure gibt Cola ihren Geschmack. In der Lebensmitteltechnik dienen Säuren als Konservierungsstoffe und Geschmacksverstärker.",
				"<strong>Laugen</strong> lösen Fett, Eiweiß und Haare. Deshalb stecken sie in Rohr- und Backofenreinigern; schwach basische Lösungen findest du in Seife und Waschmittel.",
				"<strong>Risiken</strong>: Konzentrierte Säuren und Laugen sind ätzend, besonders für die Augen. Laugen sind für die Augen oft noch gefährlicher als Säuren. Reiniger nie mischen: Chlorhaltige Reiniger und saure Reiniger bilden zusammen giftiges Chlorgas. Abwägen heißt: so wenig wie nötig, die mildeste wirksame Lösung, mit Schutzbrille und Handschuhen.",
			],
			example: "Der Wasserkocher ist verkalkt. Zitronensäure löst den Kalk; ein kräftiger Rohrreiniger würde gar nichts nützen, weil Kalk sich in Laugen nicht löst. Für einen verstopften Abfluss mit Haaren ist es umgekehrt. Oft hilft aber schon eine Saugglocke ohne jede Chemie.",
			rule: "Säuren lösen Kalk und konservieren, Laugen lösen Fett, Eiweiß und Haare. Beide können ätzen: Schutz tragen, nie Reiniger mischen, mildeste Lösung wählen.",
			formulas: [
				{ name: "Säuren nutzen", html: "Kalk lösen · konservieren · Geschmack", quantities: "Zitronensäure, Essigsäure, Phosphorsäure" },
				{ name: "Laugen nutzen", html: "Fett, Eiweiß und Haare lösen", quantities: "Rohrreiniger, Backofenreiniger, Seife" },
			],
			quiz: { q: "Womit entkalkst du einen Wasserkocher?", right: "Mit einer Säure wie Zitronensäure", wrong: ["Mit Rohrreiniger", "Mit Kochsalzlösung"], why: "Säuren lösen Kalk." },
			lab: usesLab,
			exercises: [
				choicePool("nutzen", "Säure gegen Kalk, Lauge gegen Fett und Haare", [
					{ q: "Warum macht Essig Gurken haltbar?", right: "In saurer Umgebung können sich viele Bakterien nicht vermehren.", wrong: ["Weil Essig Zucker liefert.", "Weil Essig basisch ist."], why: "Säuren konservieren." },
					{ q: "Was löst Rohrreiniger im Abfluss?", right: "Haare und Fett", wrong: ["Kalk", "Glas"], why: "Laugen zersetzen Eiweiß und Fett." },
					{ q: "Welche Säure steckt in Cola?", right: "Phosphorsäure", wrong: ["Salzsäure", "Schwefelsäure"], why: "Sie ist als Säuerungsmittel zugelassen." },
				], [
					{ q: "Warum hilft Rohrreiniger nicht gegen Kalk in der Dusche?", right: "Kalk löst sich in Säuren, nicht in Laugen.", wrong: ["Weil Rohrreiniger zu schwach ist.", "Weil Kalk ein Metall ist."], why: "Gegen Kalk braucht man eine Säure." },
					{ q: "Warum soll man nach dem Trinken von Cola nicht sofort Zähne putzen?", right: "Die Säure hat den Zahnschmelz kurz aufgeweicht; Bürsten würde ihn abtragen.", wrong: ["Weil Cola Zahnpasta neutralisiert.", "Weil Cola basisch ist."], why: "Der Speichel braucht etwas Zeit." },
					{ q: "Warum steckt in Seife eine schwach basische Lösung?", right: "Sie löst Fett von der Haut, ohne stark zu ätzen.", wrong: ["Weil sie Kalk löst.", "Weil sie sauer schmeckt."], why: "Schwache Laugen sind milder." },
				]),
				choicePool("risiko", "Ätzend: schützen, nie mischen", [
					{ q: "Warum darf man Chlorreiniger nicht mit Essigreiniger mischen?", right: "Es entsteht giftiges Chlorgas.", wrong: ["Weil die Reiniger dann wirkungslos sind.", "Weil es nur schlecht riecht."], why: "Säure setzt aus Chlorreiniger Chlor frei." },
					{ q: "Was trägst du beim Umgang mit Rohrreiniger?", right: "Schutzbrille und Handschuhe", wrong: ["Nichts, er ist harmlos", "Nur eine Mütze"], why: "Er ist stark ätzend." },
					{ q: "Was gilt für konzentrierte Säuren und Laugen?", right: "Beide können ätzen.", wrong: ["Nur Säuren ätzen.", "Nur Laugen ätzen."], why: "Extreme pH-Werte zerstören Gewebe." },
				], [
					{ q: "Ein Abfluss ist verstopft. Was ist die beste erste Maßnahme?", right: "Mit einer Saugglocke versuchen, bevor man Chemie einsetzt", wrong: ["Sofort mehrere Reiniger mischen", "Die doppelte Menge Rohrreiniger nehmen"], why: "Die mildeste wirksame Lösung zuerst." },
					{ q: "Warum sind Laugen für die Augen besonders gefährlich?", right: "Sie dringen tief ins Gewebe ein und zerstören es.", wrong: ["Weil sie gut riechen.", "Weil sie kalt sind."], why: "Darum ist eine Schutzbrille Pflicht." },
					{ q: "Wie wägst du Nutzen und Risiko beim Putzen ab?", right: "So wenig wie nötig, die mildeste wirksame Lösung, mit Schutz", wrong: ["So viel wie möglich, damit es schneller geht", "Immer das stärkste Mittel"], why: "Weniger Chemie bedeutet weniger Risiko." },
				]),
				choicePool("einordnen", "Sauer oder basisch?", [
					{ q: "Ist Entkalker sauer oder basisch?", right: "sauer", wrong: ["basisch", "neutral"], why: "Er enthält meist Zitronen- oder Essigsäure." },
					{ q: "Ist Backofenreiniger sauer oder basisch?", right: "basisch", wrong: ["sauer", "neutral"], why: "Er löst eingebranntes Fett." },
					{ q: "Welche Lösung hat den kleinsten pH-Wert?", right: "Zitronensaft", wrong: ["Seifenlösung", "Wasser"], why: "Zitronensaft ist stark sauer." },
				], [
					{ q: "Ein unbekannter Reiniger löst Kalk gut. Was schließt du?", right: "Er ist wahrscheinlich sauer.", wrong: ["Er ist wahrscheinlich stark basisch.", "Er ist neutral."], why: "Kalk löst sich in Säuren." },
					{ q: "Was zeigt ein Indikator in Rohrreiniger-Lösung?", right: "Stark basisch: violett", wrong: ["Stark sauer: rot", "Neutral: grün"], why: "Rohrreiniger hat etwa pH 13." },
					{ q: "In der Lebensmitteltechnik werden Säuren als Konservierungsstoffe genutzt. Was ist ein Risiko?", right: "Zu viel Säure greift die Zähne an.", wrong: ["Säuren machen Lebensmittel radioaktiv.", "Säuren sind immer giftig."], why: "In üblichen Mengen sind sie zugelassen, in großen schädlich." },
				]),
			],
			done: "Du leitest aus den Eigenschaften Verwendungen ab und wägst Risiken und Nutzen ab.",
		},
	],
);
