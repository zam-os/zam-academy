import { fmt } from "../exercises/format";
import {
	ALKANE_BOILING,
	ALKANE_NAMES,
	ALKANOL_BOILING,
	ALKANOL_NAMES,
	ALKENE_NAMES,
	FAMILIES,
	POLYMER_TYPES,
	RECYCLING_ITEMS,
	RECYCLING_ROUTES,
	alkaneFormula,
	alkaneUse,
	alkanolFormula,
	alkanolUse,
	alkeneFormula,
	boiling,
	crack,
	fatRemoved,
	recyclingRating,
	stateAt20,
	surfactantState,
	waterReleased,
	waterSolubility,
} from "../lab/chemistry";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const crackLab: LabDefinition = {
	kind: "cracking",
	title: "Cracken: lange Ketten werden kurz",
	intro: "Wähle ein langkettiges Alkan und die Stelle, an der die Kette bricht. Es entstehen ein kürzeres Alkan und ein Alken mit einer Doppelbindung.",
	params: [slider("n", "C-Atome im Ausgangsalkan", 9, 16, 10, "", 1), slider("k", "C-Atome im entstehenden Alkan", 1, 8, 1, "", 1)],
	readouts: [
		{ key: "equation", label: "Reaktionsschema", emphasis: true, compute: (v) => {
			const c = crack(v.n, v.k);
			return c.valid ? `${alkaneFormula(v.n)} → ${alkaneFormula(c.alkane)} + ${alkeneFormula(c.alkene)}` : "Ein Alken braucht mindestens zwei C-Atome.";
		} },
		{ key: "names", label: "Namen", compute: (v) => {
			const c = crack(v.n, v.k);
			return c.valid ? `${ALKANE_NAMES[v.n - 1]} → ${ALKANE_NAMES[c.alkane - 1]} + ${ALKENE_NAMES[c.alkene - 2]}` : `${ALKANE_NAMES[v.n - 1]}: Bruchstelle verschieben`;
		} },
	],
	goals: [
		goal("ethene", "Spalte Nonan so, dass Ethen entsteht.", (v) => v.n === 9 && v.k === 7),
		goal("octene", "Spalte Hexadecan in Octan und Octen.", (v) => v.n === 16 && v.k === 8),
		goal("propene", "Erzeuge Propen, den Grundstoff von Polypropylen.", (v) => crack(v.n, v.k).alkene === 3),
	],
};

const structureLab: LabDefinition = {
	kind: "structure-property",
	title: "Vom Molekülbau zur Eigenschaft",
	intro: "Vergleiche unverzweigte Alkane und Alkanole mit gleich vielen C-Atomen. Die Balken zeigen die Siedetemperaturen bei Normaldruck.",
	params: [select("f", "Stoffgruppe", FAMILIES), slider("n", "C-Atome", 1, 10, 1, "", 1)],
	readouts: [
		{ key: "name", label: "Stoff", emphasis: true, compute: (v) => (v.f === 0 ? `${ALKANE_NAMES[v.n - 1]}, ${alkaneFormula(v.n)}` : `${ALKANOL_NAMES[v.n - 1]}, ${alkanolFormula(v.n)}`) },
		{ key: "boil", label: "Siedetemperatur", unit: "°C", digits: 0, compute: (v) => boiling(v.f, v.n) },
		{ key: "state", label: "bei 20 °C", compute: (v) => stateAt20(v.f, v.n) },
		{ key: "water", label: "in Wasser", compute: (v) => waterSolubility(v.f, v.n) },
		{ key: "use", label: "Verwendung", compute: (v) => (v.f === 0 ? alkaneUse(v.n) : alkanolUse(v.n)) },
	],
	goals: [
		goal("pentane", "Finde das kleinste Alkan, das bei 20 °C flüssig ist.", (v) => v.f === 0 && v.n === 5),
		goal("oh-liquid", "Finde ein Alkanol, das bei 20 °C flüssig ist, obwohl das Alkan mit gleich vielen C-Atomen ein Gas ist.", (v) => v.f === 1 && v.n <= 4),
		goal("insoluble", "Finde ein Alkanol, das sich kaum noch in Wasser löst.", (v) => v.f === 1 && v.n >= 6),
	],
};

const polymerLab: LabDefinition = {
	kind: "polymerisation",
	title: "Kunststoffe herstellen",
	intro: "Wähle einen Kunststoff und verknüpfe Bausteine (Monomere) zu einer Kette (Polymer). Bei einer Polykondensation wird an jeder neuen Verknüpfung ein Wassermolekül frei.",
	params: [select("p", "Kunststoff", POLYMER_TYPES.map((t) => t.name)), slider("n", "verknüpfte Monomere", 1, 10, 1, "", 1)],
	readouts: [
		{ key: "reaction", label: "Reaktionstyp", compute: (v) => POLYMER_TYPES[v.p].reaction },
		{ key: "water", label: "frei gewordene Wassermoleküle", digits: 0, emphasis: true, compute: (v) => waterReleased(v.p, v.n) },
		{ key: "product", label: "Produkte", compute: (v) => POLYMER_TYPES[v.p].product },
	],
	goals: [
		goal("pe", "Verknüpfe zehn Ethenmoleküle zu einer Polyethylen-Kette.", (v) => v.p === 0 && v.n === 10),
		goal("pp", "Bilde eine Polypropylen-Kette aus mindestens vier Bausteinen.", (v) => v.p === 1 && v.n >= 4),
		goal("water", "Stelle eine Polykondensation ein, bei der genau fünf Wassermoleküle frei werden.", (v) => v.p >= 2 && waterReleased(v.p, v.n) === 5),
	],
};

const recyclingLab: LabDefinition = {
	kind: "plastic-recycling",
	title: "Kunststoff-Recycling: Was geht wie?",
	intro: "Wähle einen Gegenstand aus dem Gelben Sack oder dem Pfandautomaten und einen Verwertungsweg. Die Bewertung zeigt, ob der Weg sinnvoll ist.",
	params: [select("item", "Gegenstand", RECYCLING_ITEMS), select("way", "Verwertungsweg", RECYCLING_ROUTES)],
	readouts: [
		{ key: "rating", label: "Bewertung", emphasis: true, compute: (v) => ["Wähle Gegenstand und Weg.", "schlecht", "möglich", "gut"][recyclingRating(v.item, v.way).rating + 1] },
		{ key: "note", label: "Begründung", compute: (v) => recyclingRating(v.item, v.way).note },
	],
	goals: [
		goal("pet", "Finde den besten Weg für die PET-Pfandflasche.", (v) => v.item === 1 && v.way === 1),
		goal("limit", "Zeige eine Grenze: Warum lässt sich verschmutzte Mischfolie kaum werkstofflich recyceln?", (v) => v.item === 3 && v.way === 1),
		goal("energy", "Finde für die Mischfolie den Weg, der heute am häufigsten genutzt wird.", (v) => v.item === 3 && v.way === 3),
	],
};

const surfactantLab: LabDefinition = {
	kind: "surfactant",
	title: "Wie Spülmittel Fett ablöst",
	intro: "Gib tropfenweise Spülmittel in das Wasser auf einem fettigen Teller. Wechsle die Ansicht, um die Tensid-Teilchen zu sehen (Modell).",
	params: [slider("d", "Tropfen Spülmittel", 0, 6, 0, "", 1), select("view", "Ansicht", ["Teller", "Teilchenmodell"])],
	readouts: [
		{ key: "fat", label: "abgelöstes Fett", unit: "%", digits: 0, emphasis: true, compute: (v) => fatRemoved(v.d) },
		{ key: "state", label: "Was passiert?", compute: (v) => surfactantState(v.d) },
	],
	goals: [
		goal("surface", "Zeige im Teilchenmodell, wie sich die ersten Tensid-Teilchen ausrichten.", (v) => v.view === 1 && v.d === 1),
		goal("clean", "Löse das Fett vollständig ab, mit so wenig Spülmittel wie möglich.", (v) => v.d === 4),
		goal("overdose", "Zeige, dass mehr Spülmittel als nötig nicht besser reinigt.", (v) => v.d >= 5),
	],
};

export const STAGE_KOHLENSTOFF = makeStage(
	{
		id: "kohlenstoff",
		stageNumber: 8,
		title: "Chemie des Kohlenstoffs",
		subtitle: "Cracken, Alkene, Molekülbau und Eigenschaften, Kunststoffe, Recycling, Waschmittel",
		icon: "🧪",
		accent: "#a16207",
		badgeTitle: "Kohlenstoff-Kenner",
		lehrplanLabel: "NT M10 · 4.2 Chemie des Kohlenstoffs",
	},
	[
		{
			id: "cracken-alkene",
			title: "Cracken und Alkene",
			subtitle: "Beschreibe mit Modellen das Cracken langkettiger Alkane zur Gewinnung von Alkenen und vergleiche es mit Crackverfahren der Technik.",
			section: "4.2",
			why: "Aus Rohöl entstehen viel mehr lange Moleküle, als man braucht, aber zu wenig Benzin und zu wenig Grundstoffe für Kunststoffe. Das Cracken bricht lange Ketten in nützliche kurze.",
			text: [
				"Bei der Destillation von Rohöl (Wiederholung aus M9) fallen viele <strong>langkettige Alkane</strong> an, etwa Hexadecan C₁₆H₃₄ im Diesel. Gebraucht werden aber vor allem kurzkettige Stoffe. Beim <strong>Cracken</strong> (englisch: to crack, spalten) werden lange Ketten durch Hitze, oft mit einem Katalysator, in kürzere gespalten. Weil die Wasserstoffatome nicht für zwei gesättigte Bruchstücke reichen, entsteht neben einem kürzeren <strong>Alkan</strong> immer ein <strong>Alken</strong>: C₉H₂₀ → C₇H₁₆ + C₂H₄ (Nonan → Heptan + Ethen).",
				"<strong>Alkene</strong> haben eine <strong>C=C‑Doppelbindung</strong> und die allgemeine Summenformel <strong>CₙH₂ₙ</strong>. Sie bilden eine <strong>homologe Reihe</strong>: Ethen C₂H₄, Propen C₃H₆, Buten C₄H₈ … Man nennt sie <strong>ungesättigt</strong>, weil die Doppelbindung sich öffnen und weitere Atome binden kann; darum sind Alkene reaktionsfreudiger als Alkane. Nachweis: Ein Alken <strong>entfärbt Bromwasser</strong> (Lehrerversuch). Verwendung: Ethen und Propen sind die wichtigsten <strong>Grundstoffe für Kunststoffe</strong>; Alkene sind auch Bestandteile von Brennstoffen.",
				"In der <strong>Technik</strong> gibt es zwei Hauptverfahren: Beim <strong>thermischen Cracken</strong> (Steamcracken) werden Kohlenwasserstoffe mit Wasserdampf bei etwa 800 °C gespalten; es entstehen vor allem Ethen und Propen für die Kunststoffindustrie. Beim <strong>katalytischen Cracken</strong> spaltet ein Katalysator schwere Ölbestandteile bei etwa 500 °C, vor allem zu Benzin. Im Schulversuch wird Paraffinöl an heißen Perlkatalysatoren gecrackt.",
			],
			example: "Hexadecan C₁₆H₃₄ wird in der Mitte gespalten. Ein Bruchstück wird Octan C₈H₁₈. Übrig bleiben 16 − 8 = 8 C-Atome und 34 − 18 = 16 H-Atome: C₈H₁₆, Octen. Kontrolle mit CₙH₂ₙ: 2 · 8 = 16. C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆.",
			rule: "Cracken spaltet langkettige Alkane durch Hitze (und Katalysator) in kürzere Alkane und Alkene. Alkene: C=C‑Doppelbindung, CₙH₂ₙ, ungesättigt, entfärben Bromwasser, Grundstoffe für Kunststoffe. Technik: thermisches Cracken (Ethen, Propen), katalytisches Cracken (Benzin).",
			formulas: [
				{ name: "Alkane", html: "C<sub>n</sub>H<sub>2n+2</sub>", quantities: "nur Einfachbindungen" },
				{ name: "Alkene", html: "C<sub>n</sub>H<sub>2n</sub>", quantities: "eine C=C‑Doppelbindung" },
				{ name: "Cracken", html: "C<sub>n</sub>H<sub>2n+2</sub> → C<sub>k</sub>H<sub>2k+2</sub> + C<sub>n−k</sub>H<sub>2(n−k)</sub>", quantities: "Alkan → kürzeres Alkan + Alken" },
			],
			quiz: { q: "Warum entsteht beim Cracken eines Alkans immer auch ein Alken?", right: "Die Wasserstoffatome reichen nicht für zwei gesättigte Bruchstücke.", wrong: ["Weil beim Cracken Sauerstoff eingebaut wird", "Weil Alkene leichter sind"], why: "Ein Bruchstück muss eine Doppelbindung bilden." },
			lab: crackLab,
			exercises: [
				{
					id: "crack-gleichung",
					make: (rng, level) => {
						if (level === 1) {
							const m = rng.int(2, 6);
							return numberTask(level, {
								prompt: `Ein Alken hat ${m} C-Atome. Wie viele H-Atome hat es? (${ALKENE_NAMES[m - 2]})`,
								given: [`n = ${m}`],
								hint: "Alkene: CₙH₂ₙ",
								answer: 2 * m,
								unit: "H-Atome",
								digits: 0,
								steps: ["Allgemeine Summenformel der Alkene: CₙH₂ₙ", `2 · ${m}`, `<strong>${2 * m} H-Atome</strong>: ${alkeneFormula(m)}`],
								slips: [{ value: 2 * m + 2, hint: "2n + 2 gilt für Alkane; Alkene haben 2n." }],
							});
						}
						const n = rng.int(10, 16);
						const k = rng.int(3, n - 3);
						return numberTask(level, {
							prompt: `${ALKANE_NAMES[n - 1]} ${alkaneFormula(n)} wird gecrackt; dabei entsteht ${ALKANE_NAMES[k - 1]} ${alkaneFormula(k)}. Wie viele H-Atome hat das zweite Produkt, das Alken?`,
							given: [alkaneFormula(n), alkaneFormula(k)],
							hint: "",
							answer: 2 * (n - k),
							unit: "H-Atome",
							digits: 0,
							steps: [`C-Atome des Alkens: ${n} − ${k} = ${n - k}`, `H-Atome: ${2 * n + 2} − ${2 * k + 2} = ${2 * (n - k)}`, `<strong>${2 * (n - k)} H-Atome</strong>: ${alkeneFormula(n - k)}, ${ALKENE_NAMES[n - k - 2]}`],
							slips: [{ value: 2 * (n - k) + 2, hint: "Das zweite Produkt ist ein Alken: CₙH₂ₙ." }],
						});
					},
				},
				choicePool("alkene", "C=C‑Doppelbindung · CₙH₂ₙ · ungesättigt · Bromwasser wird entfärbt", [
					{ q: "Was unterscheidet Alkene von Alkanen?", right: "eine C=C‑Doppelbindung", wrong: ["ein Sauerstoffatom", "eine Ringform"], why: "Alkane haben nur Einfachbindungen." },
					{ q: "Welche Summenformel hat Propen?", right: "C₃H₆", wrong: ["C₃H₈", "C₃H₄"], why: "CₙH₂ₙ mit n = 3." },
					{ q: "Wie weist man ein Alken nach?", right: "Es entfärbt Bromwasser.", wrong: ["Es färbt Kalkwasser rot.", "Es leuchtet im Dunkeln."], why: "Brom lagert sich an die Doppelbindung an." },
				], [
					{ q: "Warum heißen Alkene „ungesättigt“?", right: "Die Doppelbindung kann sich öffnen und weitere Atome aufnehmen.", wrong: ["Weil sie keinen Wasserstoff enthalten", "Weil sie nicht brennen"], why: "Alkane sind mit Wasserstoff gesättigt." },
					{ q: "Warum sind Ethen und Propen so wichtig für die Industrie?", right: "Aus ihnen werden Kunststoffe wie Polyethylen und Polypropylen hergestellt.", wrong: ["Sie sind die Hauptbestandteile von Trinkwasser.", "Man verwendet sie als Kochsalzersatz."], why: "Die Doppelbindung ermöglicht die Polymerisation." },
					{ q: "Welches Alkan passt zum Alken mit gleich vielen C-Atomen wie Buten?", right: "Butan C₄H₁₀", wrong: ["Propan C₃H₈", "Pentan C₅H₁₂"], why: "Buten C₄H₈ und Butan C₄H₁₀." },
				]),
				choicePool("crackverfahren", "thermisch (Steamcracken): Ethen, Propen · katalytisch: Benzin", [
					{ q: "Was passiert beim Cracken?", right: "Lange Kohlenwasserstoffketten werden in kürzere gespalten.", wrong: ["Kurze Ketten werden verlängert.", "Kohlenstoff wird zu Metall."], why: "to crack: spalten." },
					{ q: "Welche Produkte liefert vor allem das thermische Cracken mit Wasserdampf?", right: "Ethen und Propen", wrong: ["Kochsalz und Wasser", "Eisen und Kupfer"], why: "Grundstoffe der Kunststoffindustrie." },
					{ q: "Wozu dient ein Katalysator beim Cracken?", right: "Er beschleunigt die Spaltung bei niedrigerer Temperatur.", wrong: ["Er wird zu Benzin.", "Er färbt das Produkt."], why: "Er wird dabei nicht verbraucht." },
				], [
					{ q: "Warum crackt man Rohöl, statt nur zu destillieren?", right: "Die Destillation liefert zu viele lange und zu wenige kurze Moleküle für den Bedarf.", wrong: ["Weil Destillation verboten ist", "Weil Rohöl keine kurzen Moleküle enthält"], why: "Cracken passt das Angebot an den Bedarf an." },
					{ q: "Im Schulversuch wird Paraffinöl über heißen Perlkatalysatoren gecrackt. Woran erkennt man, dass Alkene entstanden sind?", right: "Das Gas entfärbt Bromwasser.", wrong: ["Das Gas ist grün.", "Das Öl wird fest."], why: "Nachweis der Doppelbindung." },
					{ q: "Was ist ein Nachteil des thermischen Crackens?", right: "Es braucht sehr hohe Temperaturen und damit viel Energie.", wrong: ["Es entstehen nur Metalle.", "Es funktioniert nur mit Wasser."], why: "Etwa 800 °C." },
				]),
			],
			done: "Du beschreibst das Cracken mit Formeln und Modellen und erklärst Bau und Verwendung der Alkene.",
		},
		{
			id: "molekuel-eigenschaften",
			title: "Molekülbau und Eigenschaften",
			subtitle: "Schließe vom Molekülbau organischer Stoffe auf typische Eigenschaften und Verwendungsmöglichkeiten.",
			section: "4.2",
			why: "Warum ist Erdgas ein Gas, Benzin flüssig und Kerzenwachs fest? Warum mischt sich Alkohol mit Wasser, Benzin aber nicht? Wer den Bau der Moleküle kennt, kann es vorhersagen.",
			text: [
				"<strong>Kettenlänge</strong>: Zwischen Molekülen wirken Anziehungskräfte (<strong>Van-der-Waals-Kräfte</strong>). Je länger die Kette, desto größer die Berührungsfläche und desto stärker die Kräfte. Darum steigen bei den <strong>Alkanen</strong> mit der Kettenlänge Siedetemperatur und Zähflüssigkeit: Methan bis Butan sind bei 20 °C Gase (Erdgas, Flüssiggas), Pentan bis etwa Hexadecan Flüssigkeiten (Benzin, Diesel), noch längere Ketten fest (Paraffin, Kerzenwachs).",
				"<strong>Funktionelle Gruppe</strong>: <strong>Alkanole</strong> (Alkohole) tragen eine <strong>Hydroxygruppe –OH</strong>. Sie ist polar und bildet <strong>Wasserstoffbrücken</strong> (wie beim Wasser). Darum sieden Alkanole viel höher als Alkane mit gleich vielen C-Atomen: Ethanol bei 78 °C, Ethan bei −89 °C. Kurze Alkanole wie Methanol und Ethanol mischen sich mit Wasser. Je länger aber der unpolare Kohlenwasserstoffrest, desto schlechter lösen sie sich in Wasser und desto besser in Fett.",
				"<strong>Unpolare</strong> Stoffe wie Alkane lösen sich in unpolaren Stoffen (Fett, Öl), aber nicht in Wasser. <strong>Polare</strong> Stoffe lösen sich in Wasser. Aus diesen Regeln folgt die <strong>Verwendung</strong>: Benzin löst Fett und Lack, Ethanol eignet sich zum Desinfizieren und als Lösungsmittel für Parfüm, langkettige Alkane schmieren und dichten ab.",
			],
			example: "Butan (C₄H₁₀) siedet bei −1 °C und ist bei 20 °C ein Gas. Butanol (C₄H₉OH) hat gleich viele C-Atome, siedet aber bei 118 °C, also 119 K höher. Grund: Die OH-Gruppe bildet Wasserstoffbrücken zwischen den Molekülen. Butan dient als Feuerzeuggas, Butanol als Lösungsmittel für Lacke.",
			rule: "Längere Ketten: stärkere Van-der-Waals-Kräfte, höhere Siedetemperatur. Die OH-Gruppe der Alkanole bildet Wasserstoffbrücken: höhere Siedetemperatur, kurze Alkanole mischen sich mit Wasser. Ähnliches löst sich in Ähnlichem: unpolar in unpolar, polar in polar. Eigenschaften bestimmen die Verwendung.",
			formulas: [
				{ name: "Alkanole", html: "C<sub>n</sub>H<sub>2n+1</sub>OH", quantities: "funktionelle Gruppe: –OH" },
				{ name: "Löslichkeit", html: "Ähnliches löst sich in Ähnlichem", quantities: "polar in Wasser · unpolar in Fett" },
			],
			quiz: { q: "Warum siedet Ethanol (78 °C) viel höher als Ethan (−89 °C)?", right: "Die OH-Gruppe bildet Wasserstoffbrücken zwischen den Molekülen.", wrong: ["Ethanol hat mehr C-Atome.", "Ethan ist ein Salz."], why: "Beide haben zwei C-Atome." },
			lab: structureLab,
			exercises: [
				{
					id: "siede-vergleich",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.int(1, 4);
							const diff = ALKANOL_BOILING[n - 1] - ALKANE_BOILING[n - 1];
							return numberTask(level, {
								prompt: `${ALKANOL_NAMES[n - 1]} siedet bei ${fmt(ALKANOL_BOILING[n - 1], 0)} °C, ${ALKANE_NAMES[n - 1]} bei ${fmt(ALKANE_BOILING[n - 1], 0)} °C. Um wie viele Kelvin siedet das Alkanol höher?`,
								given: [`${ALKANOL_NAMES[n - 1]}: ${fmt(ALKANOL_BOILING[n - 1], 0)} °C`, `${ALKANE_NAMES[n - 1]}: ${fmt(ALKANE_BOILING[n - 1], 0)} °C`],
								hint: "Unterschied = höhere − niedrigere Temperatur; eine negative Zahl abziehen heißt addieren",
								answer: diff,
								unit: "K",
								digits: 0,
								steps: ["Höhere minus niedrigere Temperatur.", `${fmt(ALKANOL_BOILING[n - 1], 0)} − (${fmt(ALKANE_BOILING[n - 1], 0)})`, `<strong>${diff} K</strong>: Wasserstoffbrücken der OH-Gruppe`],
								slips: [{ value: ALKANOL_BOILING[n - 1] + ALKANE_BOILING[n - 1], hint: "Minus mal minus: Die negative Temperatur wird addiert." }],
							});
						}
						const [a, b] = rng.pick([[5, 10], [6, 10], [5, 8]] as const);
						const per = (ALKANE_BOILING[b - 1] - ALKANE_BOILING[a - 1]) / (b - a);
						return numberTask(level, {
							prompt: `${ALKANE_NAMES[a - 1]} siedet bei ${ALKANE_BOILING[a - 1]} °C, ${ALKANE_NAMES[b - 1]} bei ${ALKANE_BOILING[b - 1]} °C. Um wie viele Kelvin steigt die Siedetemperatur im Mittel pro zusätzlichem C-Atom?`,
							given: [`${ALKANE_NAMES[a - 1]}: ${ALKANE_BOILING[a - 1]} °C`, `${ALKANE_NAMES[b - 1]}: ${ALKANE_BOILING[b - 1]} °C`],
							hint: "",
							answer: per,
							unit: "K",
							digits: 1,
							steps: [`Anstieg: ${ALKANE_BOILING[b - 1]} − ${ALKANE_BOILING[a - 1]} = ${ALKANE_BOILING[b - 1] - ALKANE_BOILING[a - 1]} K`, `auf ${b - a} C-Atome: ${ALKANE_BOILING[b - 1] - ALKANE_BOILING[a - 1]} : ${b - a}`, `<strong>${fmt(per, 1)} K</strong> pro C-Atom: längere Ketten, stärkere Anziehung`],
							slips: [{ value: ALKANE_BOILING[b - 1] - ALKANE_BOILING[a - 1], hint: "Teile den Anstieg noch durch die Zahl der zusätzlichen C-Atome." }],
						});
					},
				},
				choicePool("kettenlaenge", "längere Kette → stärkere Anziehung → höhere Siedetemperatur", [
					{ q: "Welches Alkan hat die höchste Siedetemperatur?", right: "Decan C₁₀H₂₂", wrong: ["Methan CH₄", "Propan C₃H₈"], why: "Längste Kette." },
					{ q: "Welche Alkane sind bei 20 °C gasförmig?", right: "Methan bis Butan", wrong: ["Pentan bis Decan", "alle Alkane"], why: "Ab Pentan liegt die Siedetemperatur über 20 °C." },
					{ q: "Warum ist Kerzenwachs fest, Benzin flüssig?", right: "Kerzenwachs besteht aus viel längeren Ketten.", wrong: ["Kerzenwachs enthält Metall.", "Benzin enthält Wasser."], why: "Mehr Van-der-Waals-Kräfte." },
				], [
					{ q: "Warum ist Diesel zähflüssiger als Benzin?", right: "Dieselmoleküle sind länger und ziehen sich stärker an.", wrong: ["Diesel enthält Zucker.", "Benzin hat Doppelbindungen."], why: "Kettenlänge bestimmt Zähflüssigkeit." },
					{ q: "Welche Verwendung passt zu Propan und Butan?", right: "Flüssiggas zum Grillen und Heizen", wrong: ["Schmieröl für Motoren", "Kerzenwachs"], why: "Unter leichtem Druck flüssig, sonst gasförmig." },
					{ q: "Eine Tabelle zeigt: Je länger die Alkankette, desto höher die Siedetemperatur. Welche Erklärung passt?", right: "Die Van-der-Waals-Kräfte wachsen mit der Berührungsfläche der Moleküle.", wrong: ["Längere Moleküle haben mehr Ionen.", "Längere Moleküle sind polar."], why: "Alkane bleiben unpolar." },
				]),
				choicePool("loeslichkeit-organisch", "OH-Gruppe: polar · Kohlenwasserstoffrest: unpolar", [
					{ q: "Welcher Stoff mischt sich mit Wasser?", right: "Ethanol", wrong: ["Hexan", "Benzin"], why: "Die OH-Gruppe ist polar." },
					{ q: "Welche funktionelle Gruppe haben Alkanole?", right: "die Hydroxygruppe –OH", wrong: ["eine C=C‑Doppelbindung", "ein Metallatom"], why: "Daher der Name ‑ol." },
					{ q: "Womit entfernt man einen Fettfleck besser als mit Wasser?", right: "mit einem unpolaren Lösungsmittel wie Waschbenzin", wrong: ["mit Salzwasser", "mit Zuckerwasser"], why: "Ähnliches löst sich in Ähnlichem." },
				], [
					{ q: "Warum löst sich Decanol kaum noch in Wasser, obwohl es eine OH-Gruppe hat?", right: "Der lange, unpolare Kohlenwasserstoffrest überwiegt.", wrong: ["Weil die OH-Gruppe verschwindet", "Weil Decanol ein Gas ist"], why: "Der polare Teil ist im Verhältnis klein." },
					{ q: "Warum eignet sich Ethanol als Lösungsmittel für Parfüm?", right: "Es löst polare und unpolare Duftstoffe und verdunstet schnell.", wrong: ["Weil es nicht verdunstet", "Weil es ein Salz ist"], why: "Polarer Kopf, kleiner unpolarer Rest." },
					{ q: "Benzin schwimmt auf Wasser und mischt sich nicht. Was folgt daraus für einen Unfall auf dem Wasser?", right: "Es bildet einen Film auf der Oberfläche, der abgesaugt werden muss.", wrong: ["Es löst sich von selbst im Wasser.", "Es sinkt sofort zu Boden."], why: "Unpolar und leichter als Wasser." },
				]),
			],
			done: "Du schließt vom Bau der Moleküle auf Siedetemperatur, Löslichkeit und Verwendung.",
		},
		{
			id: "kunststoffe-herstellen",
			title: "Kunststoffe herstellen",
			subtitle: "Beschreibe Polymerisation und Polykondensation, zeichne Monomere und Polymere und erläutere die Einsatzmöglichkeiten der Kunststoffe.",
			section: "4.2",
			why: "Trinkflasche, Fleecejacke, Seil, Joghurtbecher: Kunststoffe sind aus unserem Alltag nicht wegzudenken. Zwei Reaktionstypen machen aus kleinen Molekülen die riesigen Ketten, aus denen sie bestehen.",
			text: [
				"Kunststoffe bestehen aus <strong>Makromolekülen</strong> (<strong>Polymeren</strong>), langen Ketten aus Tausenden gleichartiger Bausteine (<strong>Monomere</strong>). Je nach Bau der Ketten sind sie Thermoplaste, Duroplaste oder Elastomere (Wiederholung aus M9).",
				"<strong>Polymerisation</strong>: Monomere mit einer <strong>C=C‑Doppelbindung</strong> werden verknüpft. Die Doppelbindung öffnet sich, und die Moleküle hängen sich zu einer Kette aneinander; es entsteht <strong>kein Nebenprodukt</strong>. Aus Ethen (H₂C=CH₂) entsteht <strong>Polyethylen (PE)</strong>: …–CH₂–CH₂–CH₂–CH₂–… (Tüten, Folien, Flaschen). Aus Propen (H₂C=CH–CH₃) entsteht <strong>Polypropylen (PP)</strong>, bei dem an jedem zweiten C-Atom eine CH₃‑Gruppe hängt (Joghurtbecher, Verschlüsse, Autoteile).",
				"<strong>Polykondensation</strong>: Monomere mit <strong>zwei reaktionsfähigen Gruppen</strong> an den Enden verbinden sich; an jeder neuen Verknüpfung wird ein kleines Molekül, meist <strong>Wasser</strong>, abgespalten. Aus Säure- und Alkoholbausteinen entstehen <strong>Polyester</strong> wie PET (Getränkeflaschen, Fleece-Kleidung), aus Säure- und Aminbausteinen <strong>Polyamide</strong> wie Nylon (Strumpfhosen, Seile, Sportkleidung). Werden n Bausteine zu einer Kette verknüpft, entstehen n − 1 Verknüpfungen und damit n − 1 Wassermoleküle.",
			],
			example: "Sechs Bausteine eines Polyesters werden zu einer Kette verknüpft. Zwischen sechs Bausteinen gibt es 6 − 1 = 5 Verknüpfungen, an jeder wird ein Wassermolekül frei: 5 H₂O. Bei der Polymerisation von sechs Ethenmolekülen entsteht dagegen kein Nebenprodukt; die Kette hat 6 · 2 = 12 C-Atome.",
			rule: "Polymerisation: Monomere mit C=C‑Doppelbindung verknüpfen sich ohne Nebenprodukt (Ethen → PE, Propen → PP). Polykondensation: Monomere mit zwei reaktionsfähigen Gruppen verknüpfen sich unter Abspaltung von Wasser (Polyester, Polyamide); n Bausteine geben n − 1 Wassermoleküle.",
			formulas: [
				{ name: "Polymerisation", html: "n H₂C=CH₂ → –[CH₂–CH₂]<sub>n</sub>–", quantities: "Ethen → Polyethylen, kein Nebenprodukt" },
				{ name: "Polykondensation", html: "n Bausteine → Kette + (n − 1) H₂O", quantities: "Polyester, Polyamide" },
			],
			quiz: { q: "Welcher Kunststoff entsteht durch Polykondensation?", right: "PET (ein Polyester)", wrong: ["Polyethylen", "Polypropylen"], why: "PE und PP entstehen durch Polymerisation." },
			lab: polymerLab,
			exercises: [
				{
					id: "bausteine",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([6, 11, 21, 101]);
							return numberTask(level, {
								prompt: `Bei einer Polykondensation werden ${n} Bausteine zu einer Kette verknüpft. Wie viele Wassermoleküle werden frei?`,
								given: [`${n} Bausteine`],
								hint: "Wassermoleküle = Bausteine − 1",
								answer: n - 1,
								unit: "",
								digits: 0,
								steps: ["An jeder Verknüpfung wird ein Wassermolekül frei.", `${n} Bausteine haben ${n} − 1 Verknüpfungen`, `<strong>${n - 1} Wassermoleküle</strong>`],
								slips: [{ value: n, hint: "Zwischen n Bausteinen gibt es nur n − 1 Verknüpfungen." }],
							});
						}
						const length = rng.pick([250, 500, 1000]);
						const units = length / 0.25;
						return numberTask(level, {
							prompt: `In einer Polyethylen-Kette ist jeder Ethen-Baustein etwa 0,25 nm lang. Eine Kette ist ${length} nm lang. Aus wie vielen Ethenmolekülen ist sie entstanden, und wie viele C-Atome hat sie? Gib die Zahl der C-Atome an.`,
							given: ["0,25 nm pro Baustein", `${length} nm Kette`],
							hint: "",
							answer: units * 2,
							unit: "C-Atome",
							digits: 0,
							steps: [`Bausteine: ${length} : 0,25 = ${fmt(units, 0)}`, `jeder Ethen-Baustein bringt 2 C-Atome: ${fmt(units, 0)} · 2`, `<strong>${fmt(units * 2, 0)} C-Atome</strong>`],
							slips: [{ value: units, hint: "Jedes Ethenmolekül hat zwei C-Atome." }],
						});
					},
				},
				choicePool("reaktionstypen", "Polymerisation: C=C, kein Nebenprodukt · Polykondensation: zwei Gruppen, Wasser wird frei", [
					{ q: "Welche Monomere eignen sich für eine Polymerisation?", right: "Moleküle mit einer C=C‑Doppelbindung", wrong: ["Salze", "Edelgase"], why: "Die Doppelbindung öffnet sich." },
					{ q: "Was wird bei einer Polykondensation abgespalten?", right: "ein kleines Molekül, meist Wasser", wrong: ["ein Metall", "nichts"], why: "Daher der Name Kondensation." },
					{ q: "Was ist ein Monomer?", right: "ein einzelner Baustein eines Polymers", wrong: ["eine fertige Kunststoffkette", "ein Katalysator"], why: "mono: eins, poly: viele." },
				], [
					{ q: "Warum kann Ethan (C₂H₆) nicht polymerisieren, Ethen aber schon?", right: "Ethan hat keine Doppelbindung, die sich öffnen könnte.", wrong: ["Weil Ethan zu schwer ist", "Weil Ethan Sauerstoff enthält"], why: "Alkane sind gesättigt." },
					{ q: "Warum braucht ein Monomer für die Polykondensation zwei reaktionsfähige Gruppen?", right: "Es muss sich an beiden Enden mit Nachbarn verbinden, damit eine Kette entsteht.", wrong: ["Damit es Doppelbindungen bildet", "Damit es sich in Wasser löst"], why: "Mit nur einer Gruppe endet die Kette sofort." },
					{ q: "Welche Formel beschreibt den Baustein von Polyethylen?", right: "–[CH₂–CH₂]–", wrong: ["–[CH₂=CH₂]–", "–[CH₃–CH₃]–"], why: "Im Polymer ist die Doppelbindung geöffnet." },
				]),
				choicePool("einsatz", "PE: Folien · PP: Becher · PET: Flaschen, Fleece · Polyamid: Seile, Strümpfe", [
					{ q: "Aus welchem Kunststoff sind Getränkeflaschen mit Pfand meist?", right: "PET", wrong: ["Polyamid", "Polypropylen"], why: "PET ist durchsichtig und leicht." },
					{ q: "Wofür nutzt man Polyamide wie Nylon?", right: "für Seile, Strumpfhosen und Sportkleidung", wrong: ["für Kochsalz", "als Brennstoff im Auto"], why: "Polyamid-Fasern sind reißfest." },
					{ q: "Woraus bestehen viele Plastiktüten und Folien?", right: "aus Polyethylen", wrong: ["aus Polyester", "aus Glas"], why: "PE ist weich und dehnbar." },
				], [
					{ q: "Warum kann man aus PET sowohl Flaschen als auch Fleecejacken machen?", right: "Es ist ein Thermoplast: geschmolzen lässt es sich zu Flaschen formen oder zu Fasern ziehen.", wrong: ["Weil PET ein Metall ist", "Weil PET nicht schmilzt"], why: "Thermoplaste werden beim Erwärmen formbar." },
					{ q: "Welche Eigenschaft macht Polypropylen für heiß befüllte Becher geeignet?", right: "Es bleibt bei höheren Temperaturen formstabil als Polyethylen.", wrong: ["Es löst sich in Wasser.", "Es leitet Strom."], why: "Die CH₃‑Gruppen versteifen die Kette." },
					{ q: "Welcher Reaktionstyp liegt bei der Herstellung einer Fleecejacke aus Polyester zugrunde?", right: "Polykondensation", wrong: ["Polymerisation", "Cracken"], why: "Säure- und Alkoholbausteine unter Wasserabspaltung." },
				]),
			],
			done: "Du beschreibst Polymerisation und Polykondensation und ordnest Kunststoffe ihren Einsatzmöglichkeiten zu.",
		},
		{
			id: "kunststoff-recycling",
			title: "Kunststoff-Recycling und Umwelt",
			subtitle: "Diskutiere Möglichkeiten und Grenzen des Kunststoffrecyclings und reflektiere den eigenen Umgang mit Kunststoffen.",
			section: "4.2",
			why: "Kunststoffe sind haltbar; genau das wird zum Problem, wenn sie in der Umwelt landen. Recycling hilft, hat aber Grenzen. Am meisten bewirkt, wer weniger wegwirft.",
			text: [
				"Es gibt drei Wege der <strong>Kunststoffverwertung</strong>. <strong>Werkstofflich</strong>: Sortenreine, saubere Kunststoffe werden geschreddert, eingeschmolzen und neu geformt, z. B. PET-Pfandflaschen zu neuen Flaschen oder Fasern. <strong>Rohstofflich</strong>: Die Ketten werden durch Hitze wieder in kleine Moleküle gespalten (ähnlich dem Cracken), aus denen neue Kunststoffe entstehen können; das ist aufwendig und braucht viel Energie. <strong>Energetisch</strong>: Kunststoffe werden in Müllheizkraftwerken verbrannt; die Energie wird als Strom und Wärme genutzt, der Rohstoff ist verloren, und es entsteht CO₂.",
				"<strong>Grenzen</strong>: Viele Verpackungen bestehen aus mehreren verklebten Kunststoffen (Verbundfolien) oder sind verschmutzt; sie lassen sich kaum sortieren und werkstofflich verwerten. Bei jedem Einschmelzen werden die Ketten etwas kürzer, die Qualität sinkt (<strong>Downcycling</strong>). Und recycelt werden kann nur, was gesammelt wird.",
				"<strong>Umwelt</strong>: Kunststoffe, die in die Natur gelangen, zersetzen sich über Jahrzehnte bis Jahrhunderte nur in immer kleinere Stücke (<strong>Mikroplastik</strong>). Im <strong>Meer</strong> verfangen sich Tiere in Netzen und Folien oder fressen Plastikteile. <strong>Nachhaltig</strong> handeln heißt: vermeiden (Mehrweg, Stoffbeutel), wiederverwenden, richtig trennen, und erst dann verwerten (LB 1).",
			],
			example: "Eine PET-Pfandflasche von 25 g besteht zu 30 % aus Rezyklat, also aus wiederverwertetem PET: 25 g · 30 : 100 = 7,5 g. Die übrigen 17,5 g sind neuer Kunststoff aus Erdöl. Eine Mehrwegflasche wird dagegen gespült und viele Male wieder befüllt.",
			rule: "Kunststoffe werden werkstofflich (einschmelzen, sortenrein und sauber nötig), rohstofflich (zurück zu kleinen Molekülen, energieaufwendig) oder energetisch (verbrennen, Energie genutzt, Rohstoff verloren) verwertet. Grenzen: Verbundstoffe, Verschmutzung, Qualitätsverlust. Kunststoff in der Umwelt wird zu Mikroplastik. Vorrang hat: vermeiden, wiederverwenden, trennen.",
			formulas: [
				{ name: "Verwertungswege", html: "werkstofflich · rohstofflich · energetisch", quantities: "" },
				{ name: "Reihenfolge", html: "vermeiden → wiederverwenden → recyceln → energetisch verwerten", quantities: "" },
			],
			quiz: { q: "Warum lässt sich eine verschmutzte Verbundfolie kaum werkstofflich recyceln?", right: "Verschiedene, verklebte Kunststoffe und Schmutz ergeben kein brauchbares Material.", wrong: ["Weil Folien kein Kunststoff sind", "Weil Folien nicht schmelzen"], why: "Werkstoffliches Recycling braucht sortenreines Material." },
			lab: recyclingLab,
			exercises: [
				{
					id: "rezyklat",
					make: (rng, level) => {
						if (level === 1) {
							const mass = rng.pick([20, 25, 30]);
							const share = rng.pick([25, 30, 50]);
							const recycled = (mass * share) / 100;
							return numberTask(level, {
								prompt: `Eine Kunststoffflasche wiegt ${mass} g und besteht zu ${share} % aus Rezyklat. Wie viel Gramm sind wiederverwerteter Kunststoff?`,
								given: [`${mass} g`, `${share} % Rezyklat`],
								hint: "Anteil = Masse · Prozentsatz : 100",
								answer: recycled,
								unit: "g",
								digits: 1,
								steps: ["Prozentwert berechnen.", `${mass} g · ${share} : 100`, `<strong>${fmt(recycled, 1)} g</strong> Rezyklat`],
								slips: [{ value: mass - recycled, hint: "Das ist der neue Kunststoff; gesucht ist der Rezyklat-Anteil." }],
							});
						}
						const perWeek = rng.pick([0.8, 1.2, 1.5]);
						const share = rng.pick([40, 50]);
						const year = perWeek * 52 * share / 100;
						return numberTask(level, {
							prompt: `Eine Familie sammelt pro Woche ${fmt(perWeek, 1)} kg Kunststoffverpackungen. Im Modell werden ${share} % davon werkstofflich verwertet. Wie viel Kilogramm sind das in einem Jahr (52 Wochen)?`,
							given: [`${fmt(perWeek, 1)} kg pro Woche`, `${share} % werkstofflich`],
							hint: "",
							answer: year,
							unit: "kg",
							digits: 1,
							steps: [`im Jahr: ${fmt(perWeek, 1)} kg · 52 = ${fmt(perWeek * 52, 1)} kg`, `${fmt(perWeek * 52, 1)} kg · ${share} : 100`, `<strong>${fmt(year, 1)} kg</strong>; der Rest wird vor allem energetisch verwertet`],
							slips: [{ value: perWeek * 52, hint: "Nur ein Teil wird werkstofflich verwertet." }],
						});
					},
				},
				choicePool("verwertungswege", "werkstofflich · rohstofflich · energetisch", [
					{ q: "Was passiert beim werkstofflichen Recycling?", right: "Der Kunststoff wird eingeschmolzen und neu geformt.", wrong: ["Er wird verbrannt.", "Er wird vergraben."], why: "Das Material bleibt erhalten." },
					{ q: "Was passiert beim energetischen Verwerten?", right: "Der Kunststoff wird verbrannt; Strom und Wärme werden genutzt.", wrong: ["Er wird zu neuen Flaschen.", "Er wird kompostiert."], why: "Der Rohstoff geht verloren." },
					{ q: "Welcher Kunststoffabfall eignet sich am besten für werkstoffliches Recycling?", right: "saubere PET-Pfandflaschen", wrong: ["verschmutzte Verbundfolie", "ein Gemisch aus allem"], why: "Sortenrein und sauber." },
				], [
					{ q: "Warum ist rohstoffliches Recycling bisher selten?", right: "Es braucht viel Energie und aufwendige Anlagen.", wrong: ["Weil es verboten ist", "Weil es keine Kunststoffe gibt"], why: "Die Ketten müssen wieder gespalten werden." },
					{ q: "Was bedeutet Downcycling?", right: "Beim Recycling sinkt die Qualität; aus Flaschen werden z. B. Parkbänke.", wrong: ["Recycling ohne Qualitätsverlust", "Kunststoff wird zu Erdöl"], why: "Die Ketten werden beim Einschmelzen kürzer." },
					{ q: "Warum ist Mehrweg meist besser als Recycling?", right: "Die Flasche wird gespült und viele Male wieder befüllt, ohne neu hergestellt zu werden.", wrong: ["Weil Mehrwegflaschen nicht spülbar sind", "Weil Recycling verboten ist"], why: "Vermeiden und wiederverwenden kommt vor dem Verwerten." },
				]),
				choicePool("umwelt-kunststoff", "Mikroplastik · Meer · vermeiden, wiederverwenden, trennen", [
					{ q: "Was ist Mikroplastik?", right: "winzige Kunststoffteilchen, die z. B. beim Zerfall von Plastikmüll entstehen", wrong: ["ein besonders kleines Handy", "ein abbaubarer Naturstoff"], why: "Sie gelangen in Böden, Flüsse und Meere." },
					{ q: "Was kannst du selbst gegen Plastikmüll tun?", right: "Mehrweg und Stoffbeutel nutzen und Abfall richtig trennen", wrong: ["Plastik in den Restmüll im Wald werfen", "mehr Einwegflaschen kaufen"], why: "Vermeiden kommt zuerst." },
					{ q: "Warum ist Kunststoff im Meer gefährlich für Tiere?", right: "Tiere verfangen sich oder fressen Plastikteile.", wrong: ["Kunststoff macht das Wasser salziger.", "Kunststoff ist für Tiere Nahrung."], why: "Plastik zersetzt sich nur sehr langsam." },
				], [
					{ q: "Ein Freund sagt: „Ich werfe alles in den Gelben Sack, dann wird es sowieso recycelt.“ Was antwortest du?", right: "Nur ein Teil wird werkstofflich recycelt; vermeiden und richtig trennen bewirkt mehr.", wrong: ["Stimmt, alles wird zu neuen Produkten.", "Recycling ist völlig wirkungslos."], why: "Recycling hat Grenzen." },
					{ q: "Warum ist ein biologisch abbaubarer Kunststoff kein Freifahrtschein, ihn in die Natur zu werfen?", right: "Er baut sich oft nur unter Bedingungen einer Industriekompostierung schnell ab.", wrong: ["Weil er giftig ist", "Weil er im Wasser explodiert"], why: "In der Natur dauert der Abbau viel länger." },
					{ q: "Wie bewertest du Einwegflaschen nachhaltig?", right: "Rohstoff- und Energieverbrauch sowie Müll gegen Bequemlichkeit abwägen; Mehrweg ist meist nachhaltiger", wrong: ["Einweg ist immer besser, weil leichter", "Nachhaltigkeit spielt keine Rolle"], why: "Ökologisch, ökonomisch, sozial abwägen." },
				]),
			],
			done: "Du diskutierst Möglichkeiten und Grenzen des Kunststoffrecyclings und begründest einen nachhaltigen Umgang mit Kunststoffen.",
		},
		{
			id: "waschmittel",
			title: "Waschmittel und Tenside",
			subtitle: "Beschreibe schematisch die Reinigungswirkung von Waschsubstanzen und ihre Umweltverträglichkeit.",
			section: "4.2",
			why: "Wasser allein bekommt einen fettigen Teller nicht sauber. Ein paar Tropfen Spülmittel schon. Wie Tenside das schaffen, zeigt ihr besonderer Bau, und warum man sie nicht verschwenden sollte, die Umwelt.",
			text: [
				"Waschmittel und Spülmittel enthalten <strong>Tenside</strong> (waschaktive Substanzen). Ein Tensid-Teilchen hat zwei verschiedene Enden: einen <strong>hydrophilen</strong> (wasserliebenden), polaren oder geladenen <strong>Kopf</strong> und einen langen, unpolaren, <strong>hydrophoben</strong> (wasserabweisenden, fettliebenden) <strong>Schwanz</strong> aus einer Kohlenwasserstoffkette. Schematisch zeichnet man es als Kreis mit einem Strich.",
				"<strong>Reinigungswirkung</strong>: Tenside sammeln sich an der Grenzfläche zwischen Wasser und Fett oder Luft; die Köpfe zeigen ins Wasser, die Schwänze ins Fett oder in die Luft. Sie setzen die <strong>Oberflächenspannung</strong> des Wassers herab, das Wasser benetzt das Gewebe. Die Schwänze dringen in den Fettfleck ein, die Tenside umhüllen kleine Fetttröpfchen und lösen sie ab: Es entstehen <strong>Mizellen</strong>, kugelförmige Gebilde mit Fett innen und den Köpfen außen. Sie bleiben im Wasser verteilt und werden weggespült.",
				"<strong>Umweltverträglichkeit</strong>: Tenside gelangen mit dem Abwasser in Kläranlagen und Gewässer. In Gewässern schädigen sie Lebewesen, weil sie z. B. die Kiemen von Fischen angreifen und die Oberflächenspannung senken. In der EU müssen die Tenside in Wasch- und Reinigungsmitteln deshalb <strong>biologisch abbaubar</strong> sein. Trotzdem gilt: richtig <strong>dosieren</strong> (nach Wasserhärte und Verschmutzung), volle Maschinen waschen, umweltfreundliche Produkte wählen. Mehr Tensid als nötig reinigt nicht besser.",
			],
			example: "Im Modell löst jeder Tropfen Spülmittel 25 % des Fetts auf einem Teller. Für das ganze Fett braucht man 100 : 25 = 4 Tropfen. Ein fünfter und sechster Tropfen reinigt nicht mehr, gelangt aber ins Abwasser: 2 von 6 Tropfen, also ein Drittel, sind dann verschwendet.",
			rule: "Tenside haben einen hydrophilen Kopf und einen hydrophoben Schwanz. Sie senken die Oberflächenspannung, umhüllen Fetttröpfchen und bilden Mizellen, die weggespült werden. Tenside belasten Gewässer; in der EU müssen sie biologisch abbaubar sein. Richtig dosieren schont die Umwelt.",
			formulas: [
				{ name: "Tensid", html: "hydrophiler Kopf (polar) + hydrophober Schwanz (unpolar)", quantities: "" },
				{ name: "Mizelle", html: "Fett innen · Schwänze zum Fett · Köpfe zum Wasser", quantities: "" },
			],
			quiz: { q: "Welcher Teil eines Tensid-Teilchens zeigt in einer Mizelle zum Fett?", right: "der hydrophobe, unpolare Schwanz", wrong: ["der hydrophile Kopf", "keiner, Tenside meiden Fett"], why: "Ähnliches zieht sich an: unpolar zu unpolar." },
			lab: surfactantLab,
			exercises: [
				{
					id: "dosieren",
					make: (rng, level) => {
						if (level === 1) {
							const target = rng.pick([50, 75, 100]);
							const drops = target / 25;
							return numberTask(level, {
								prompt: `Im Modell löst jeder Tropfen Spülmittel 25 % des Fetts. Wie viele Tropfen braucht man, um ${target} % des Fetts abzulösen?`,
								given: ["25 % pro Tropfen", `Ziel: ${target} %`],
								hint: "Tropfen = Ziel : 25 %",
								answer: drops,
								unit: "Tropfen",
								digits: 0,
								steps: ["Wie oft passen 25 % in das Ziel?", `${target} : 25`, `<strong>${drops} Tropfen</strong>`],
								slips: [{ value: target * 25, hint: "Teile das Ziel durch 25 %." }],
							});
						}
						const times = rng.pick([3, 4, 5]);
						const extra = rng.pick([20, 30, 40]);
						const litres = (times * extra * 52) / 1000;
						return numberTask(level, {
							prompt: `Eine Familie wäscht ${times}‑mal pro Woche und gibt jedes Mal ${extra} ml mehr Waschmittel hinein als für ihre Wasserhärte nötig. Wie viel Liter Waschmittel gelangen dadurch in einem Jahr (52 Wochen) unnötig ins Abwasser?`,
							given: [`${times} Wäschen pro Woche`, `${extra} ml zu viel pro Wäsche`],
							hint: "",
							answer: litres,
							unit: "l",
							digits: 2,
							steps: [`pro Woche: ${times} · ${extra} ml = ${times * extra} ml`, `im Jahr: ${times * extra} ml · 52 = ${fmt(times * extra * 52, 0)} ml`, `<strong>${fmt(litres, 2)} l</strong>, die die Kläranlage zusätzlich abbauen muss`],
							slips: [{ value: times * extra * 52, hint: "Rechne Milliliter in Liter um: durch 1000." }],
						});
					},
				},
				choicePool("tensid-bau", "hydrophiler Kopf · hydrophober Schwanz · Mizelle", [
					{ q: "Was bedeutet hydrophil?", right: "wasserliebend", wrong: ["fettliebend", "wasserabweisend"], why: "hydro: Wasser, phil: liebend." },
					{ q: "Woraus besteht der hydrophobe Teil eines Tensids?", right: "aus einer langen, unpolaren Kohlenwasserstoffkette", wrong: ["aus einem Metallatom", "aus einem Wassermolekül"], why: "Wie ein Alkan." },
					{ q: "Was ist eine Mizelle?", right: "eine Kugel aus Tensiden, die ein Fetttröpfchen umhüllt", wrong: ["ein Wassertropfen ohne Tensid", "ein Kunststoffteilchen"], why: "Fett innen, Köpfe außen." },
				], [
					{ q: "Warum benetzt Wasser mit Tensid ein Gewebe besser als reines Wasser?", right: "Tenside senken die Oberflächenspannung.", wrong: ["Tenside machen das Wasser schwerer.", "Tenside erhitzen das Wasser."], why: "Das Wasser bildet keine Perlen mehr." },
					{ q: "Warum werden die Mizellen mit dem Wasser weggespült und setzen sich nicht wieder ab?", right: "Außen zeigen die hydrophilen Köpfe ins Wasser; die Mizellen bleiben verteilt.", wrong: ["Weil Mizellen sinken", "Weil Fett sich in Wasser löst"], why: "Die Hülle macht das Fett wasserverträglich." },
					{ q: "Was passiert mit den Tensiden, wenn man nur einen Tropfen in viel Wasser gibt?", right: "Sie sammeln sich zuerst an der Oberfläche, die Schwänze zeigen in die Luft.", wrong: ["Sie bilden sofort Kristalle.", "Sie lösen sich in Luft auf."], why: "Erst bei mehr Tensid bilden sich Mizellen." },
				]),
				choicePool("umwelt-tenside", "biologisch abbaubar · richtig dosieren · Gewässer schützen", [
					{ q: "Warum müssen Tenside in der EU biologisch abbaubar sein?", right: "Sie gelangen ins Abwasser und schädigen sonst Lebewesen in Gewässern.", wrong: ["Damit Wäsche schneller trocknet", "Damit sie besser riechen"], why: "Schutz der Gewässer." },
					{ q: "Wie dosiert man Waschmittel richtig?", right: "nach Wasserhärte und Verschmutzung, wie auf der Packung angegeben", wrong: ["immer möglichst viel", "nach Gefühl, je mehr Schaum, desto besser"], why: "Mehr reinigt nicht besser." },
					{ q: "Was schont die Umwelt beim Waschen?", right: "volle Maschinen und richtige Dosierung", wrong: ["halb volle Maschinen und viel Pulver", "jeden Tag ein Teil waschen"], why: "Weniger Waschgänge, weniger Tensid." },
				], [
					{ q: "Warum schadet zu viel Spülmittel im Abwasser Fischen?", right: "Tenside greifen die Kiemen an und belasten das Gewässer, bis sie abgebaut sind.", wrong: ["Weil Fische Schaum fressen", "Weil Spülmittel das Wasser erwärmt"], why: "Auch abbaubare Tenside brauchen Zeit." },
					{ q: "Bei hartem Wasser braucht man mehr Waschmittel. Was ist eine sinnvolle Konsequenz?", right: "die Wasserhärte beim Wasserversorger erfragen und genau danach dosieren", wrong: ["immer die doppelte Menge nehmen", "nie Waschmittel verwenden"], why: "So reinigt es, ohne die Umwelt unnötig zu belasten." },
					{ q: "Ein Werbespot verspricht: „Mehr Schaum heißt sauberer.“ Wie prüfst du das?", right: "Fachlich falsch: Schaum zeigt nicht die Reinigungswirkung; entscheidend sind die Mizellen.", wrong: ["Stimmt, Schaum ist das Waschmittel.", "Das ist ein Werturteil ohne Sachgehalt."], why: "Medien prüfen (LB 1)." },
				]),
			],
			done: "Du erklärst, wie Tenside mit Mizellen Fett ablösen, und bewertest den Umgang mit Waschmitteln.",
		},
	],
);
