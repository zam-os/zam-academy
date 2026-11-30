import { fmt } from "../exercises/format";
import { DISEASES, HIV_SITUATIONS, IMMUNITY_CASES, MEASURES, PHASES, SITUATIONS, antibodies, pathogensInBody, protection } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const infectionLab: LabDefinition = {
	kind: "infection",
	title: "Steckbriefe von Infektionskrankheiten",
	intro: "Wähle eine Krankheit und gehe ihren Verlauf durch: Infektion, Inkubation, Krankheit, Gesundung.",
	params: [select("d", "Krankheit", DISEASES.map((d) => d.name)), slider("phase", "Phase", 0, 3, 0, "")],
	readouts: [
		{ key: "agent", label: "Erreger", emphasis: true, compute: (v) => DISEASES[v.d].agent || "–" },
		{ key: "route", label: "Übertragung", compute: (v) => DISEASES[v.d].route || "–" },
		{ key: "phase", label: "Phase", compute: (v) => PHASES[v.phase].name + ": " + PHASES[v.phase].text },
		{ key: "symptoms", label: "Beschwerden", compute: (v) => DISEASES[v.d].symptoms || "–" },
		{ key: "treat", label: "Behandlung und Schutz", compute: (v) => DISEASES[v.d].treat || "–" },
	],
	goals: [
		goal("fsme", "Finde die Krankheit, die ein Virus über Zecken überträgt.", (v) => v.d === 1),
		goal("borr", "Finde eine bakterielle Krankheit, gegen die ein Antibiotikum hilft.", (v) => v.d === 2),
		goal("incubation", "Zeige bei der Grippe die Phase, in der man noch nichts merkt.", (v) => v.d === 4 && v.phase === 1),
	],
};

const immuneLab: LabDefinition = {
	kind: "immune",
	title: "Erreger gegen Abwehr",
	intro: "Haut und Schleimhäute halten Erreger draußen. Dringen sie durch eine Wunde ein, fressen Fresszellen sie auf. Verfolge drei Tage im Modell.",
	params: [select("wound", "Haut", ["intakt", "Wunde"]), { ...select("phago", "Fresszellen", ["geschwächt", "aktiv"]), value: 1 }, slider("days", "Zeit", 0, 3, 0, "Tage")],
	readouts: [
		{ key: "n", label: "Erreger im Körper (Modell)", digits: 0, emphasis: true, compute: (v) => pathogensInBody(v.wound, v.phago, v.days) },
		{ key: "state", label: "Lage", compute: (v) => (!v.wound ? "Die Haut hält die Erreger draußen." : v.phago ? (v.days ? "Fresszellen vernichten die Erreger; die Wunde rötet sich und wird warm." : "Erreger sind eingedrungen.") : v.days ? "Die Erreger vermehren sich: Die Infektion breitet sich aus." : "Erreger sind eingedrungen.") },
	],
	goals: [
		goal("skin", "Zeige: Intakte Haut lässt nach drei Tagen keine Erreger in den Körper.", (v) => v.wound === 0 && v.days === 3),
		goal("phago", "Zeige, wie aktive Fresszellen eingedrungene Erreger in drei Tagen fast ganz beseitigen.", (v) => v.wound === 1 && v.phago === 1 && v.days === 3),
		goal("spread", "Zeige, was passiert, wenn die Fresszellen geschwächt sind.", (v) => v.wound === 1 && v.phago === 0 && v.days === 3),
	],
};

const protectLab: LabDefinition = {
	kind: "vaccination",
	title: "Welcher Schutz passt?",
	intro: "Wähle eine Situation und eine Maßnahme. Manche Maßnahmen schützen allgemein, eine Impfung schützt gezielt vor einer bestimmten Krankheit.",
	params: [select("sit", "Situation", SITUATIONS), select("m", "Maßnahme", MEASURES)],
	readouts: [
		{ key: "level", label: "Schutz", emphasis: true, compute: (v) => ["kein Schutz", "teilweise", "gut"][protection(v.sit, v.m).level] },
		{ key: "kind", label: "Art", compute: (v) => protection(v.sit, v.m).kind },
	],
	goals: [
		goal("specific", "Finde den gezielten (spezifischen) Schutz vor FSME.", (v) => v.sit === 1 && v.m === 4),
		goal("hygiene", "Schütze dich mit Hygiene vor Erkältungsviren.", (v) => v.sit === 0 && v.m === 1),
		goal("both", "Finde eine Maßnahme, die im Wald vor FSME und Borreliose schützt.", (v) => v.sit === 1 && v.m === 3),
	],
};

const specificLab: LabDefinition = {
	kind: "specific-immunity",
	title: "Antikörper im Blut",
	intro: "Verfolge die Menge der Antikörper über vier Wochen. Ab 30 (Modell) ist man geschützt.",
	params: [select("c", "Fall", IMMUNITY_CASES), slider("day", "Tag", 0, 28, 0, "", 1)],
	readouts: [
		{ key: "ab", label: "Antikörper (relativ)", digits: 0, emphasis: true, compute: (v) => antibodies(v.c, v.day) },
		{ key: "safe", label: "geschützt?", compute: (v) => (antibodies(v.c, v.day) >= 30 ? "ja" : "noch nicht") },
	],
	goals: [
		goal("second", "Zeige: Beim Zweitkontakt sind schon nach sechs Tagen sehr viele Antikörper da.", (v) => v.c === 1 && v.day === 6),
		goal("passive", "Zeige: Eine passive Impfung schützt sofort.", (v) => v.c === 3 && v.day === 0),
		goal("active", "Zeige: Eine aktive Impfung schützt nach etwa zwei Wochen.", (v) => v.c === 2 && v.day === 14),
	],
};

const hivLab: LabDefinition = {
	kind: "hiv",
	title: "HIV: Wo besteht Ansteckungsgefahr?",
	intro: "Wähle eine Situation. Das Modell zeigt, ob HIV übertragen werden kann und wie man sich schützt.",
	params: [select("s", "Situation", HIV_SITUATIONS.map((h) => h.name))],
	readouts: [
		{ key: "risk", label: "Ansteckung möglich?", emphasis: true, compute: (v) => (v.s === 0 ? "–" : HIV_SITUATIONS[v.s].risk ? "ja" : "nein") },
		{ key: "note", label: "Hinweis", compute: (v) => HIV_SITUATIONS[v.s].note || "–" },
	],
	goals: [
		goal("blood", "Finde einen Übertragungsweg über Blut.", (v) => v.s === 6),
		goal("sex", "Finde den häufigsten Übertragungsweg und seinen Schutz.", (v) => v.s === 5),
		goal("safe", "Finde eine Alltagssituation, in der keine Ansteckung möglich ist.", (v) => v.s >= 1 && v.s <= 4),
	],
};

export const STAGE_INFEKTIONEN = makeStage(
	{
		id: "infektionen",
		stageNumber: 8,
		title: "Infektionskrankheiten",
		subtitle: "Erreger, Immunabwehr, Impfung und HIV",
		icon: "🛡️",
		accent: "#0e7490",
		badgeTitle: "Abwehrprofi",
		lehrplanLabel: "NT8 · 3.2 Infektionskrankheiten",
	},
	[
		{
			id: "infektionen",
			title: "Erreger, Übertragung, Verlauf",
			subtitle: "Unterscheide Infektionskrankheiten nach Erreger, Übertragungsweg, Symptomen und Verlauf.",
			section: "3.2",
			why: "Zecken im Wald, Fußpilz im Schwimmbad, Grippe im Winter: Wer Erreger und Übertragungswege kennt, kann sich gezielt schützen.",
			text: [
				"Infektionskrankheiten werden durch <strong>Erreger</strong> ausgelöst: <strong>Bakterien</strong> (z. B. Borreliose), <strong>Viren</strong> (z. B. FSME, Grippe) oder <strong>Pilze</strong> (z. B. Fußpilz). Sie gelangen über <strong>Übertragungswege</strong> in den Körper: Tröpfchen beim Husten, Kontakt, Stiche von Zecken oder Blut.",
				"Jede Infektionskrankheit verläuft in <strong>Phasen</strong>: Bei der <strong>Infektion</strong> dringen Erreger ein. In der <strong>Inkubationszeit</strong> vermehren sie sich, man merkt noch nichts. Dann folgt die <strong>Krankheit</strong> mit Beschwerden, schließlich die <strong>Gesundung</strong>.",
				"In Bayern übertragen Zecken vor allem zwei Krankheiten: <strong>FSME</strong> (Virus; gegen sie gibt es eine Impfung) und <strong>Borreliose</strong> (Bakterium; typisch ist eine ringförmige Rötung, die Wanderröte; Behandlung mit Antibiotikum). <strong>Antibiotika wirken nur gegen Bakterien, nicht gegen Viren.</strong>",
			],
			example: "Nach einer Wanderung entdeckt Tom eine Zecke. Er entfernt sie mit einer Pinzette. Zwei Wochen später bildet sich um die Stelle ein roter Ring, der größer wird. Die Ärztin erkennt eine Borreliose und verschreibt ein Antibiotikum.",
			rule: "Erreger sind Bakterien, Viren oder Pilze. Verlauf: Infektion, Inkubation, Krankheit, Gesundung. Antibiotika helfen nur gegen Bakterien.",
			formulas: [
				{ name: "Phasen", html: "Infektion → Inkubation → Krankheit → Gesundung", quantities: "Inkubation: Erreger vermehren sich unbemerkt" },
				{ name: "Zecken", html: "FSME: Virus, Impfung · Borreliose: Bakterium, Antibiotikum", quantities: "Fußpilz: Pilz, Grippe: Virus" },
			],
			quiz: { q: "Warum hilft ein Antibiotikum nicht gegen Grippe?", right: "Grippe wird durch Viren ausgelöst; Antibiotika wirken nur gegen Bakterien.", wrong: ["Weil Grippe von Pilzen kommt.", "Weil Antibiotika nur bei Kindern wirken."], why: "Viren haben keine Angriffspunkte für Antibiotika." },
			lab: infectionLab,
			exercises: [
				choicePool("erreger", "Bakterium, Virus oder Pilz?", [
					{ q: "Welcher Erreger verursacht FSME?", right: "Ein Virus", wrong: ["Ein Bakterium", "Ein Pilz"], why: "Darum hilft kein Antibiotikum, aber eine Impfung." },
					{ q: "Welcher Erreger verursacht Borreliose?", right: "Ein Bakterium", wrong: ["Ein Virus", "Ein Pilz"], why: "Borrelien sind Bakterien." },
					{ q: "Wie wird Grippe übertragen?", right: "Durch Tröpfchen beim Husten und Niesen", wrong: ["Durch Zeckenstiche", "Durch barfuß gehen"], why: "Die Viren gelangen in die Atemwege." },
				], [
					{ q: "Warum kann man FSME nicht mit Antibiotika behandeln, Borreliose aber schon?", right: "FSME wird von Viren, Borreliose von Bakterien ausgelöst.", wrong: ["Weil Borreliose leichter verläuft.", "Weil FSME-Erreger Pilze sind."], why: "Antibiotika wirken nur gegen Bakterien." },
					{ q: "Wie beugst du Fußpilz vor?", right: "Im Schwimmbad Badeschuhe tragen und die Füße gut abtrocknen", wrong: ["Die Füße möglichst feucht halten", "Antibiotika einnehmen"], why: "Pilze lieben feuchte Haut." },
					{ q: "Was tust du nach einem Zeckenstich?", right: "Zecke rasch mit Pinzette entfernen und die Stelle wochenlang beobachten", wrong: ["Zecke mit Öl ersticken und warten", "Nichts, Zecken sind harmlos"], why: "Eine Wanderröte muss ärztlich behandelt werden." },
				]),
				{
					id: "inkubation",
					make: (rng, level) => {
						if (level === 1) {
							const day = rng.pick([3, 5, 8, 10]);
							const inc = rng.pick([7, 10, 14]);
							const sick = day + inc;
							return numberTask(level, {
								prompt: `Jemand wird am ${day}. Juni infiziert. Die Inkubationszeit beträgt ${inc} Tage. An welchem Junitag treten die ersten Beschwerden auf?`,
								given: [`Infektion: ${day}. Juni`, `Inkubation: ${inc} Tage`],
								hint: "Tag der Infektion + Inkubationszeit",
								answer: sick,
								unit: "",
								digits: 0,
								label: "Junitag",
								steps: ["Die Beschwerden beginnen nach der Inkubationszeit.", `${day} + ${inc}`, `<strong>${sick}. Juni</strong>`],
							});
						}
						const sick = rng.pick([12, 15, 18, 20]);
						const inc = rng.pick([2, 3, 4]);
						return numberTask(level, {
							prompt: `Die Grippe hat eine Inkubationszeit von etwa ${inc} Tagen. Am ${sick}. Januar bekommt Lea plötzlich hohes Fieber. An welchem Januartag hat sie sich wahrscheinlich angesteckt?`,
							given: [`Krankheitsbeginn: ${sick}. Januar`, `Inkubation: ${inc} Tage`],
							hint: "",
							answer: sick - inc,
							unit: "",
							digits: 0,
							label: "Januartag",
							steps: ["Rechne die Inkubationszeit zurück.", `${sick} − ${inc}`, `<strong>${sick - inc}. Januar</strong>`],
							slips: [{ value: sick + inc, hint: "Die Ansteckung lag vor dem Krankheitsbeginn: Ziehe ab." }],
						});
					},
				},
				choicePool("phasen", "Infektion, Inkubation, Krankheit, Gesundung", [
					{ q: "Wie heißt die Zeit zwischen Ansteckung und ersten Beschwerden?", right: "Inkubationszeit", wrong: ["Gesundung", "Impfzeit"], why: "Die Erreger vermehren sich unbemerkt." },
					{ q: "Was passiert bei der Infektion?", right: "Erreger dringen in den Körper ein.", wrong: ["Der Körper ist schon gesund.", "Man bekommt eine Impfung."], why: "Das ist der erste Schritt." },
					{ q: "Welche Phase folgt auf die Krankheit?", right: "Gesundung", wrong: ["Inkubation", "Infektion"], why: "Die Abwehr hat gewonnen." },
				], [
					{ q: "Warum kann man andere oft schon anstecken, bevor man sich krank fühlt?", right: "In der Inkubationszeit vermehren sich die Erreger und können schon weitergegeben werden.", wrong: ["Weil man in der Inkubation keine Erreger hat.", "Weil man nur Gesunde anstecken kann."], why: "Darum ist Hygiene immer wichtig." },
					{ q: "Warum ist die Wanderröte wichtig zu kennen?", right: "Sie ist ein frühes Zeichen der Borreliose, die gut mit Antibiotika behandelbar ist.", wrong: ["Weil sie FSME anzeigt.", "Weil sie harmlos ist."], why: "Früh behandelt heilt Borreliose meist aus." },
					{ q: "Was zeigt Fieber während der Krankheit?", right: "Der Körper wehrt sich gegen die Erreger.", wrong: ["Die Erreger sind besiegt.", "Die Inkubation beginnt."], why: "Höhere Temperatur hilft der Abwehr." },
				]),
			],
			done: "Du unterscheidest Infektionskrankheiten nach Erreger, Übertragung, Symptomen und Verlauf.",
		},
		{
			id: "immunabwehr",
			title: "Die Abwehr des Körpers",
			subtitle: "Beschreibe die körpereigene, unspezifische Abwehr.",
			section: "3.2",
			why: "Jeden Tag kommst du mit unzähligen Erregern in Kontakt und wirst trotzdem selten krank. Dein Körper hat mehrere Abwehrlinien.",
			text: [
				"Die erste Abwehrlinie sind <strong>Barrieren</strong>: Die <strong>Haut</strong> hält Erreger draußen. <strong>Schleimhäute</strong> in Nase und Atemwegen fangen sie mit Schleim ab; Flimmerhärchen befördern ihn hinaus. Tränen, Speichel und die Magensäure töten viele Erreger ab.",
				"Gelangen Erreger trotzdem hinein, zum Beispiel durch eine Wunde, greifen <strong>weiße Blutkörperchen</strong> an. <strong>Fresszellen</strong> umschließen die Erreger und verdauen sie. Die Stelle wird rot, warm und geschwollen: eine Entzündung. Oft steigt die Körpertemperatur (<strong>Fieber</strong>), was die Abwehr unterstützt.",
				"Diese Abwehr heißt <strong>unspezifisch</strong>, weil sie sich gegen alle Erreger gleich richtet. Sie wirkt sofort. Ausreichend Schlaf, Bewegung und gesunde Ernährung halten sie stark.",
			],
			example: "Ida schürft sich am Knie. Schmutz und Bakterien gelangen in die Wunde. Nach einem Tag ist die Stelle gerötet und warm: Fresszellen sind zur Wunde gewandert und vernichten die Bakterien. Nach einigen Tagen ist die Entzündung abgeklungen.",
			rule: "Haut und Schleimhäute halten Erreger draußen. Eingedrungene Erreger werden von Fresszellen vernichtet; Entzündung und Fieber gehören zur unspezifischen Abwehr.",
			formulas: [
				{ name: "Barrieren", html: "Haut · Schleimhäute · Tränen, Speichel, Magensäure", quantities: "erste Abwehrlinie" },
				{ name: "Unspezifische Abwehr", html: "Fresszellen, Entzündung, Fieber", quantities: "wirkt sofort gegen alle Erreger" },
			],
			quiz: { q: "Was machen Fresszellen?", right: "Sie umschließen Erreger und verdauen sie.", wrong: ["Sie bilden die Haut.", "Sie transportieren Sauerstoff."], why: "Sie sind weiße Blutkörperchen der unspezifischen Abwehr." },
			lab: immuneLab,
			exercises: [
				choicePool("barrieren", "Erste Linie: Haut und Schleimhäute", [
					{ q: "Was ist die erste Abwehrlinie des Körpers?", right: "Haut und Schleimhäute", wrong: ["Fresszellen", "Antikörper"], why: "Sie halten Erreger draußen." },
					{ q: "Wozu dient der Schleim in der Nase?", right: "Er fängt Erreger und Staub ab.", wrong: ["Er wärmt die Luft.", "Er stellt Antikörper her."], why: "Der Schleim wird mit den Erregern hinausbefördert." },
					{ q: "Was tötet viele Erreger in der Nahrung ab?", right: "Die Magensäure", wrong: ["Der Darm", "Die Lunge"], why: "Sie ist stark sauer." },
				], [
					{ q: "Warum entzündet sich eine Schürfwunde, eine heile Hautstelle aber nicht?", right: "Durch die Wunde gelangen Erreger hinein, die Fresszellen bekämpfen.", wrong: ["Weil Wunden kälter sind.", "Weil die Haut selbst entzündet ist."], why: "Die Barriere ist durchbrochen." },
					{ q: "Warum ist Rauchen schlecht für die Abwehr in den Atemwegen?", right: "Es schädigt die Flimmerhärchen, die Schleim und Erreger hinausbefördern.", wrong: ["Weil Rauch Erreger anlockt.", "Weil Rauch Antikörper bildet."], why: "Die Reinigung der Atemwege funktioniert schlechter." },
					{ q: "Warum wäscht man eine Wunde mit sauberem Wasser aus?", right: "So gelangen weniger Erreger und Schmutz in den Körper.", wrong: ["Damit sie schneller blutet.", "Damit die Fresszellen weggespült werden."], why: "Weniger Erreger, weniger Arbeit für die Abwehr." },
				]),
				{
					id: "fresszellen",
					make: (rng, level) => {
						if (level === 1) {
							const n = rng.pick([100, 200, 400, 800]);
							return numberTask(level, {
								prompt: `In eine Wunde dringen ${n} Bakterien ein. Fresszellen vernichten am ersten Tag die Hälfte. Wie viele Bakterien sind danach noch da?`,
								given: [`${n} Bakterien`, "die Hälfte wird vernichtet"],
								hint: "Die Hälfte bleibt übrig: Anzahl : 2",
								answer: n / 2,
								unit: "",
								digits: 0,
								label: "Bakterien",
								steps: ["Die Hälfte wird vernichtet, die Hälfte bleibt.", `${n} : 2`, `<strong>${n / 2}</strong>`],
							});
						}
						const n = rng.pick([100, 200, 300]);
						const days = rng.pick([2, 3]);
						const left = n * 2 ** days;
						return numberTask(level, {
							prompt: `Bei geschwächten Fresszellen verdoppelt sich im Modell die Zahl der Bakterien in einer Wunde jeden Tag. Am Anfang sind es ${n}. Wie viele sind es nach ${days} Tagen?`,
							given: [`Anfang: ${n}`, "Verdopplung pro Tag", `${days} Tage`],
							hint: "",
							answer: left,
							unit: "",
							digits: 0,
							label: "Bakterien",
							steps: ["Jeden Tag mal 2.", `${n} · 2 hoch ${days}`, `<strong>${fmt(left, 0)}</strong>`],
							slips: [{ value: n * 2 * days, hint: "Jeden Tag verdoppelt sich die schon vorhandene Zahl." }],
						});
					},
				},
				choicePool("entzuendung", "Rötung, Wärme, Schwellung, Fieber", [
					{ q: "Warum wird eine entzündete Wunde rot und warm?", right: "Mehr Blut mit Abwehrzellen fließt dorthin.", wrong: ["Weil die Erreger Wärme erzeugen.", "Weil die Haut verbrennt."], why: "Die Durchblutung steigt." },
					{ q: "Wozu dient Fieber?", right: "Es unterstützt die Abwehr gegen Erreger.", wrong: ["Es zeigt, dass die Erreger gewinnen.", "Es kühlt den Körper."], why: "Viele Erreger vermehren sich bei höherer Temperatur schlechter." },
					{ q: "Warum heißt diese Abwehr unspezifisch?", right: "Sie richtet sich gegen alle Erreger gleich.", wrong: ["Weil sie nur gegen ein Virus wirkt.", "Weil sie erst nach Wochen wirkt."], why: "Sie unterscheidet die Erreger nicht." },
				], [
					{ q: "Was stärkt die körpereigene Abwehr?", right: "Ausreichend Schlaf, Bewegung und ausgewogenes Essen", wrong: ["Wenig Schlaf und viel Zucker", "Rauchen"], why: "Ein gesunder Körper wehrt sich besser." },
					{ q: "Wann sollte man mit Fieber zur Ärztin?", right: "Wenn es sehr hoch ist oder mehrere Tage anhält", wrong: ["Nie, Fieber ist immer harmlos", "Schon bei 37 °C"], why: "Dann braucht der Körper Unterstützung." },
					{ q: "Was passiert, wenn Fresszellen zu schwach sind?", right: "Die Erreger vermehren sich und die Infektion breitet sich aus.", wrong: ["Die Erreger sterben von selbst.", "Die Haut wächst schneller."], why: "Die zweite Abwehrlinie fällt aus." },
				]),
			],
			done: "Du beschreibst Barrieren, Fresszellen, Entzündung und Fieber als unspezifische Abwehr.",
		},
		{
			id: "schutz-impfung",
			title: "Schutz vor Infektionen",
			subtitle: "Beschreibe allgemeine Vorbeugung und spezifische Schutzmaßnahmen wie die Impfung.",
			section: "3.2",
			why: "Viele Infektionen lassen sich verhindern: mit einfachen Gewohnheiten und mit Impfungen, die gezielt vor einer Krankheit schützen.",
			text: [
				"<strong>Allgemeine Vorbeugung</strong> wirkt gegen viele Erreger: regelmäßig Hände waschen, in die Armbeuge niesen, Abstand halten bei Krankheit, Lebensmittel kühl lagern, im Wald lange Kleidung tragen und sich danach nach Zecken absuchen. Ein gesunder Lebensstil stärkt das Immunsystem.",
				"Eine <strong>Impfung</strong> ist eine <strong>spezifische</strong> Schutzmaßnahme: Sie schützt gezielt vor einer bestimmten Krankheit. Die FSME-Impfung schützt vor FSME, aber nicht vor Borreliose. Gegen Borreliose gibt es keine Impfung; hier hilft nur, Zeckenstiche zu vermeiden.",
				"Impfungen schützen die Geimpften und, wenn viele geimpft sind, auch andere, die sich nicht impfen lassen können. Welche Impfungen empfohlen sind, steht im Impfkalender; Ärztinnen und Ärzte beraten dazu. Eine verlässliche Quelle ist <a href=\"https://www.infektionsschutz.de/\" target=\"_blank\" rel=\"noopener\">infektionsschutz.de</a> des Bundesinstituts für Öffentliche Gesundheit.",
			],
			example: "Die Klasse plant eine Wanderwoche im Bayerischen Wald. Allgemein schützen lange Hosen, Socken über der Hose und das abendliche Absuchen vor Zeckenstichen und damit vor FSME und Borreliose. Gezielt gegen FSME schützt zusätzlich die Impfung.",
			rule: "Allgemeine Vorbeugung (Hygiene, Kleidung, gesunder Lebensstil) wirkt gegen viele Erreger. Eine Impfung schützt spezifisch vor einer bestimmten Krankheit.",
			formulas: [
				{ name: "Allgemein", html: "Händewaschen · Armbeuge · Abstand · Kleidung · gesunder Lebensstil", quantities: "gegen viele Erreger" },
				{ name: "Spezifisch", html: "Impfung gegen eine bestimmte Krankheit", quantities: "z. B. FSME, Grippe, Masern" },
			],
			quiz: { q: "Wovor schützt die FSME-Impfung?", right: "Nur vor FSME", wrong: ["Vor FSME und Borreliose", "Vor allen Zeckenkrankheiten und Grippe"], why: "Eine Impfung wirkt spezifisch." },
			lab: protectLab,
			exercises: [
				choicePool("allgemein", "Hygiene wirkt gegen viele Erreger.", [
					{ q: "Wie verhinderst du, dass du beim Niesen andere ansteckst?", right: "In die Armbeuge niesen", wrong: ["In die Hand niesen und dann Hände schütteln", "Gar nicht, das geht nicht"], why: "So gelangen weniger Tröpfchen in die Luft und an die Hände." },
					{ q: "Wie lange sollte man die Hände waschen?", right: "Etwa 20 bis 30 Sekunden mit Seife", wrong: ["Zwei Sekunden ohne Seife", "Nur einmal am Tag"], why: "So werden Erreger gründlich entfernt." },
					{ q: "Was schützt im Wald vor Zeckenstichen?", right: "Lange Kleidung und danach absuchen", wrong: ["Kurze Hosen", "Barfuß gehen"], why: "Zecken finden weniger freie Haut." },
				], [
					{ q: "Warum ist Händewaschen eine der wirksamsten Schutzmaßnahmen?", right: "Viele Erreger gelangen über die Hände an Mund, Nase und Augen.", wrong: ["Weil Seife Viren impft.", "Weil Hände nie Erreger tragen."], why: "Man unterbricht den Übertragungsweg." },
					{ q: "Warum schützt eine Impfung gegen FSME nicht vor Borreliose?", right: "Eine Impfung wirkt nur gegen den Erreger, für den sie gemacht ist.", wrong: ["Weil Borreliose keine Krankheit ist.", "Weil die Impfung nur im Winter wirkt."], why: "Spezifischer Schutz ist gezielt." },
					{ q: "Warum schützt es auch andere, wenn sich viele impfen lassen?", right: "Erreger können sich schlechter ausbreiten.", wrong: ["Weil Geimpfte andere direkt impfen.", "Weil Impfungen ansteckend sind."], why: "Man spricht vom Gemeinschaftsschutz." },
				]),
				{
					id: "impfquote",
					make: (rng, level) => {
						const n = rng.pick([20, 24, 25, 28]);
						const p = rng.pick([0.5, 0.75, 0.8]);
						const v = Math.round(n * p);
						if (level === 1) {
							return numberTask(level, {
								prompt: `In einer Klasse mit ${n} Kindern sind ${v} gegen FSME geimpft. Wie viele sind nicht geimpft?`,
								given: [`${n} Kinder`, `${v} geimpft`],
								hint: "Nicht geimpft = alle − geimpfte",
								answer: n - v,
								unit: "",
								digits: 0,
								label: "Kinder",
								steps: ["Ziehe die Geimpften ab.", `${n} − ${v}`, `<strong>${n - v}</strong>`],
							});
						}
						return numberTask(level, {
							prompt: `In einer Klasse mit ${n} Kindern sind ${v} gegen FSME geimpft. Wie viel Prozent der Klasse sind geimpft?`,
							given: [`${n} Kinder`, `${v} geimpft`],
							hint: "",
							answer: (v / n) * 100,
							unit: "%",
							digits: 1,
							steps: ["Teile die Geimpften durch alle.", `${v} : ${n} · 100 %`, `<strong>${fmt((v / n) * 100, 1)} %</strong>`],
							slips: [{ value: (n / v) * 100, hint: "Teile die Geimpften durch alle Kinder, nicht umgekehrt." }],
						});
					},
				},
				choicePool("spezifisch", "Impfung: gezielt gegen einen Erreger", [
					{ q: "Was ist eine spezifische Schutzmaßnahme?", right: "Eine Impfung", wrong: ["Händewaschen", "Viel schlafen"], why: "Sie wirkt gegen eine bestimmte Krankheit." },
					{ q: "Gegen welche Zeckenkrankheit gibt es eine Impfung?", right: "FSME", wrong: ["Borreliose", "Fußpilz"], why: "Gegen Borreliose gibt es keine." },
					{ q: "Wo erfährst du, welche Impfungen empfohlen sind?", right: "Im Impfkalender und bei der Ärztin", wrong: ["In einer Werbeanzeige", "Bei Freunden im Chat"], why: "Verlässliche Quellen nennen die Empfehlungen." },
				], [
					{ q: "Warum muss die Grippeimpfung jedes Jahr wiederholt werden?", right: "Grippeviren verändern sich ständig.", wrong: ["Weil sie nur einen Tag wirkt.", "Weil Grippe von Bakterien kommt."], why: "Der Impfstoff wird jedes Jahr angepasst." },
					{ q: "Welche Aussage über Impfungen ist sachlich?", right: "Impfungen schützen gezielt vor bestimmten Infektionskrankheiten.", wrong: ["Impfen ist uncool.", "Ich mag keine Spritzen."], why: "Sie lässt sich mit Daten prüfen." },
					{ q: "Was gehört zu einer guten Vorbereitung auf eine Wanderung im Zeckengebiet?", right: "Impfschutz prüfen, lange Kleidung, abends absuchen", wrong: ["Nur Sonnencreme", "Antibiotika vorsorglich nehmen"], why: "Allgemeine und spezifische Maßnahmen ergänzen sich." },
				]),
			],
			done: "Du unterscheidest allgemeine Vorbeugung und die Impfung als spezifischen Schutz.",
		},
		{
			id: "spezifische-abwehr",
			title: "Antikörper und Gedächtniszellen",
			subtitle: "Beschreibe die spezifische Immunreaktion und unterscheide aktive und passive Immunisierung.",
			section: "3.2",
			tracks: ["M"],
			why: "Masern bekommt man meist nur einmal im Leben. Das liegt an Gedächtniszellen, und genau die nutzt eine Impfung.",
			text: [
				"Reicht die unspezifische Abwehr nicht, startet die <strong>spezifische Immunreaktion</strong>: Bestimmte weiße Blutkörperchen erkennen den Erreger an seinen Merkmalen (Antigenen) und bilden passende <strong>Antikörper</strong>. Diese heften sich an genau diesen Erreger und machen ihn unschädlich. Beim Erstkontakt dauert das etwa eine bis zwei Wochen.",
				"Danach bleiben <strong>Gedächtniszellen</strong> zurück. Kommt derselbe Erreger wieder, werden sofort viele Antikörper gebildet: Man ist <strong>immun</strong> und wird meist nicht krank.",
				"Bei der <strong>aktiven Immunisierung</strong> (Schutzimpfung) bekommt man abgeschwächte oder abgetötete Erreger oder ihre Bestandteile. Der Körper bildet selbst Antikörper und Gedächtniszellen; der Schutz beginnt nach einigen Wochen und hält lange. Bei der <strong>passiven Immunisierung</strong> (Heilimpfung) bekommt man fertige Antikörper; sie schützen sofort, aber nur für kurze Zeit.",
			],
			example: "Nach einer Schnittwunde mit Erde hat Max keinen Tetanusschutz. Er bekommt fertige Antikörper (passiv, wirkt sofort) und gleichzeitig eine Schutzimpfung (aktiv, wirkt nach einigen Wochen und lange).",
			rule: "Spezifische Abwehr: Antikörper gegen einen bestimmten Erreger, Gedächtniszellen für später. Aktive Impfung: Körper bildet selbst Schutz (spät, lang). Passive Impfung: fertige Antikörper (sofort, kurz).",
			formulas: [
				{ name: "Aktive Immunisierung", html: "abgeschwächte Erreger → eigene Antikörper und Gedächtniszellen", quantities: "Schutz nach Wochen, lange" },
				{ name: "Passive Immunisierung", html: "fertige Antikörper werden gespritzt", quantities: "Schutz sofort, kurz" },
			],
			quiz: { q: "Warum wird man nach überstandenen Masern meist nicht wieder krank?", right: "Gedächtniszellen bilden beim nächsten Kontakt sofort Antikörper.", wrong: ["Weil das Masernvirus ausstirbt.", "Weil Fresszellen dauerhaft im Blut schwimmen."], why: "Das ist Immunität." },
			lab: specificLab,
			exercises: [
				choicePool("aktivpassiv", "Aktiv: selbst gebildet. Passiv: fertig geliefert.", [
					{ q: "Was bekommt man bei der passiven Immunisierung?", right: "Fertige Antikörper", wrong: ["Abgeschwächte Erreger", "Gedächtniszellen"], why: "Sie wirken sofort." },
					{ q: "Was bildet der Körper nach einer aktiven Impfung?", right: "Antikörper und Gedächtniszellen", wrong: ["Nur Fieber", "Gar nichts"], why: "Er reagiert wie auf den Erreger, ohne krank zu werden." },
					{ q: "Welcher Schutz hält länger?", right: "Der Schutz nach aktiver Impfung", wrong: ["Der Schutz nach passiver Impfung", "Beide gleich lang"], why: "Gedächtniszellen bleiben lange erhalten." },
				], [
					{ q: "Jemand wurde gebissen und hat keinen Impfschutz. Warum bekommt er fertige Antikörper?", right: "Sie wirken sofort, während eine aktive Impfung Wochen bräuchte.", wrong: ["Weil fertige Antikörper lebenslang schützen.", "Weil die aktive Impfung schädlich ist."], why: "Im Notfall zählt die Zeit." },
					{ q: "Warum bilden Antikörper gegen Masern keinen Schutz vor Grippe?", right: "Antikörper passen nur zu dem Erreger, gegen den sie gebildet wurden.", wrong: ["Weil Grippe von Bakterien kommt.", "Weil Masern-Antikörper zu klein sind."], why: "Die Abwehr ist spezifisch." },
					{ q: "Warum braucht man manche Impfungen nach Jahren erneut (Auffrischung)?", right: "Der Schutz lässt mit der Zeit nach; die Auffrischung erneuert ihn.", wrong: ["Weil die erste Impfung falsch war.", "Weil Gedächtniszellen sofort sterben."], why: "So bleibt genug Schutz erhalten." },
				]),
				{
					id: "abstand",
					make: (rng, level) => {
						if (level === 1) {
							const day = rng.pick([1, 5, 10, 15, 20]);
							const ab = 80 * 0.92 ** day;
							return numberTask(level, {
								prompt: `Nach einer passiven Impfung sind im Modell an Tag 0 80 Einheiten Antikörper im Blut; jeden Tag bleiben 92 % übrig. Wie viele Einheiten sind es nach ${day} Tag${day > 1 ? "en" : ""}?`,
								given: ["Tag 0: 80", "pro Tag · 0,92", `Tag ${day}`],
								hint: "80 · 0,92 hoch Anzahl der Tage",
								answer: ab,
								unit: "",
								digits: 1,
								label: "Antikörper",
								steps: ["Jeden Tag mal 0,92.", `80 · 0,92 hoch ${day}`, `<strong>${fmt(ab, 1)}</strong>`],
							});
						}
						const weeks = rng.pick([4, 6]);
						const months = rng.pick([6, 12]);
						return numberTask(level, {
							prompt: `Für eine Impfreihe bekommt man die erste Spritze, die zweite nach ${weeks} Wochen und die dritte ${months} Monate nach der zweiten. Wie viele Wochen liegen zwischen erster und dritter Spritze (1 Monat = 4 Wochen)?`,
							given: [`1. → 2.: ${weeks} Wochen`, `2. → 3.: ${months} Monate`],
							hint: "",
							answer: weeks + months * 4,
							unit: "Wochen",
							digits: 0,
							steps: [`${months} Monate = ${months * 4} Wochen`, `${weeks} + ${months * 4}`, `<strong>${weeks + months * 4} Wochen</strong>`],
						});
					},
				},
				choicePool("ablauf", "Erkennen, Antikörper, Gedächtnis", [
					{ q: "Was sind Antikörper?", right: "Abwehrstoffe, die zu einem bestimmten Erreger passen", wrong: ["Erreger, die krank machen", "Rote Blutkörperchen"], why: "Sie machen den Erreger unschädlich." },
					{ q: "Wie lange dauert es beim Erstkontakt, bis genug Antikörper da sind?", right: "Etwa ein bis zwei Wochen", wrong: ["Wenige Sekunden", "Mehrere Jahre"], why: "In dieser Zeit wird man oft krank." },
					{ q: "Was bleibt nach einer überstandenen Infektion zurück?", right: "Gedächtniszellen", wrong: ["Die Erreger", "Fieber"], why: "Sie erinnern sich an den Erreger." },
				], [
					{ q: "Warum wird man bei einem Zweitkontakt meist nicht krank?", right: "Gedächtniszellen sorgen dafür, dass sehr schnell viele Antikörper gebildet werden.", wrong: ["Weil die Erreger beim zweiten Mal harmlos sind.", "Weil Fresszellen dann fehlen."], why: "Die Erreger werden besiegt, bevor sie sich vermehren." },
					{ q: "Was haben eine Infektion und eine aktive Impfung gemeinsam?", right: "Beide führen zu Antikörpern und Gedächtniszellen.", wrong: ["Beide machen schwer krank.", "Beide liefern fertige Antikörper."], why: "Die Impfung nutzt die Abwehr ohne die Krankheit." },
					{ q: "Warum verwendet man für Impfungen abgeschwächte oder abgetötete Erreger?", right: "Sie lösen die Abwehr aus, ohne die Krankheit zu verursachen.", wrong: ["Weil sie stärker als die echten sind.", "Weil der Körper nur tote Erreger erkennt."], why: "Das Immunsystem lernt gefahrlos." },
				]),
			],
			done: "Du erklärst Antikörper, Gedächtniszellen sowie aktive und passive Immunisierung.",
		},
		{
			id: "hiv",
			title: "HIV und AIDS",
			subtitle: "Beschreibe Übertragungswege, Verlauf und Schutz vor einer HIV-Infektion.",
			section: "3.2",
			why: "Über HIV gibt es viele Gerüchte. Wer die Fakten kennt, kann sich schützen und geht Menschen mit HIV ohne Angst und ohne Vorurteile entgegen.",
			text: [
				"<strong>HIV</strong> ist ein Virus, das Zellen des Immunsystems angreift. Es wird über Blut, Sperma, Scheidenflüssigkeit und Muttermilch übertragen: vor allem beim <strong>ungeschützten Geschlechtsverkehr</strong>, über <strong>gemeinsam benutzte Spritzen</strong> und von einer unbehandelten Mutter auf ihr Kind.",
				"Im Alltag besteht <strong>keine</strong> Ansteckungsgefahr: nicht beim Händeschütteln, Umarmen, Küssen, gemeinsamen Essen, im Schwimmbad oder durch Mückenstiche.",
				"<strong>Verlauf</strong>: Nach der Infektion folgen oft viele Jahre ohne Beschwerden. Unbehandelt wird das Immunsystem immer schwächer, bis harmlose Erreger schwere Krankheiten auslösen: Das ist <strong>AIDS</strong>. Heute gibt es Medikamente, die ein Leben lang genommen werden; sie verhindern AIDS, heilen HIV aber nicht. Unter wirksamer Therapie ist HIV nicht mehr übertragbar. <strong>Schutz</strong>: Kondome und niemals Spritzen teilen. Informationen gibt es bei <a href=\"https://www.liebesleben.de/\" target=\"_blank\" rel=\"noopener\">liebesleben.de</a> des Bundesinstituts für Öffentliche Gesundheit.",
			],
			example: "Eine Mitschülerin erzählt, ihr Onkel habe HIV, und andere wollen nicht mehr aus demselben Glas trinken. Sachlich gilt: Über Speichel und Alltagskontakte wird HIV nicht übertragen. Ihr Onkel nimmt Medikamente und lebt ganz normal.",
			rule: "HIV wird über Blut und sexuelle Kontakte übertragen, nicht im Alltag. Unbehandelt führt es zu AIDS. Schutz: Kondom, keine Spritzen teilen; Medikamente verhindern AIDS, heilen aber nicht.",
			formulas: [
				{ name: "Übertragung", html: "ungeschützter Sex · gemeinsame Spritzen · unbehandelte Mutter → Kind", quantities: "nicht: Händeschütteln, Küssen, Essen, Mücken" },
				{ name: "Verlauf", html: "Infektion → lange ohne Beschwerden → unbehandelt AIDS", quantities: "Therapie: lebenslang, verhindert AIDS" },
			],
			quiz: { q: "Wie wird HIV nicht übertragen?", right: "Durch Händeschütteln oder Umarmen", wrong: ["Durch ungeschützten Geschlechtsverkehr", "Durch gemeinsam benutzte Spritzen"], why: "Im Alltag besteht keine Ansteckungsgefahr." },
			lab: hivLab,
			exercises: [
				choicePool("wege", "Blut und sexuelle Kontakte: ja. Alltag: nein.", [
					{ q: "Welche Situation birgt ein Risiko für eine HIV-Infektion?", right: "Ungeschützter Geschlechtsverkehr", wrong: ["Gemeinsam Hausaufgaben machen", "Aus demselben Glas trinken"], why: "Das Virus wird über Körperflüssigkeiten übertragen." },
					{ q: "Was schützt beim Geschlechtsverkehr vor HIV?", right: "Ein Kondom", wrong: ["Die Pille", "Händewaschen"], why: "Die Pille schützt nur vor Schwangerschaft." },
					{ q: "Können Mücken HIV übertragen?", right: "Nein", wrong: ["Ja, immer", "Nur im Sommer"], why: "Das Virus überlebt in Mücken nicht." },
				], [
					{ q: "Warum darf man Spritzen nie mit anderen teilen?", right: "Über Blutreste kann HIV übertragen werden.", wrong: ["Weil Spritzen sonst stumpf werden.", "Weil das nur unhygienisch aussieht."], why: "Blut-zu-Blut-Kontakt ist ein Übertragungsweg." },
					{ q: "Wie kann man verhindern, dass eine HIV-positive Mutter das Virus auf ihr Kind überträgt?", right: "Durch Behandlung der Mutter während der Schwangerschaft", wrong: ["Gar nicht", "Durch eine Impfung gegen HIV"], why: "Mit Therapie ist eine Übertragung sehr selten." },
					{ q: "Welche Reaktion auf eine Person mit HIV ist sachlich richtig?", right: "Normaler Umgang, weil im Alltag keine Ansteckung möglich ist", wrong: ["Abstand halten und nicht mit ihr essen", "Ihr nicht die Hand geben"], why: "Ausgrenzung beruht auf falschen Vorstellungen." },
				]),
				choicePool("verlauf", "Jahre ohne Beschwerden, unbehandelt AIDS", [
					{ q: "Was ist AIDS?", right: "Das Krankheitsstadium, in dem das Immunsystem durch HIV stark geschwächt ist", wrong: ["Eine Impfung gegen HIV", "Ein anderes Wort für Grippe"], why: "Dann lösen harmlose Erreger schwere Krankheiten aus." },
					{ q: "Welche Zellen greift HIV an?", right: "Zellen des Immunsystems", wrong: ["Rote Blutkörperchen", "Knochenzellen"], why: "Darum wird die Abwehr schwächer." },
					{ q: "Gibt es eine Impfung gegen HIV?", right: "Nein", wrong: ["Ja, für alle Kinder", "Ja, jährlich"], why: "Schutz bieten Kondome und keine geteilten Spritzen." },
				], [
					{ q: "Warum merken viele Menschen ihre HIV-Infektion jahrelang nicht?", right: "Nach der Infektion folgen oft viele Jahre ohne Beschwerden.", wrong: ["Weil HIV sofort wieder verschwindet.", "Weil HIV nur Kinder befällt."], why: "Ein Test schafft Gewissheit." },
					{ q: "Was bewirken die heutigen HIV-Medikamente?", right: "Sie verhindern AIDS, heilen HIV aber nicht und müssen lebenslang genommen werden.", wrong: ["Sie heilen HIV nach einer Woche.", "Sie wirken nur gegen Grippe."], why: "Das Virus bleibt im Körper, wird aber unterdrückt." },
					{ q: "Warum ist ein HIV-Test sinnvoll, wenn man ein Risiko hatte?", right: "Eine frühe Behandlung schützt die eigene Gesundheit und andere.", wrong: ["Weil der Test HIV heilt.", "Weil Tests verboten sind."], why: "Unter Therapie ist HIV nicht übertragbar." },
				]),
				choicePool("schutz", "Kondom, eigene Spritze, Information", [
					{ q: "Was ist der wichtigste Schutz vor HIV beim Sex?", right: "Kondome", wrong: ["Duschen danach", "Die Pille"], why: "Sie verhindern den Kontakt mit Körperflüssigkeiten." },
					{ q: "Wo findest du verlässliche Informationen zu HIV?", right: "Bei Beratungsstellen und auf liebesleben.de", wrong: ["In Gerüchten auf dem Schulhof", "In Werbung für Nahrungsergänzungsmittel"], why: "Seriöse Quellen nennen geprüfte Fakten." },
					{ q: "Darf ein Kind mit HIV in eine normale Schulklasse gehen?", right: "Ja, im Schulalltag besteht keine Ansteckungsgefahr.", wrong: ["Nein, es muss getrennt unterrichtet werden.", "Nur mit Mundschutz für alle"], why: "Alltagskontakte übertragen HIV nicht." },
				], [
					{ q: "Warum schützen Kondome auch vor anderen sexuell übertragbaren Infektionen?", right: "Sie verhindern den Kontakt mit Schleimhäuten und Körperflüssigkeiten.", wrong: ["Weil sie Antibiotika enthalten.", "Weil sie impfen."], why: "Sie sind eine Barriere." },
					{ q: "Welche Aussage ist eine Wertung, keine Sachaussage?", right: "Menschen mit HIV sind selbst schuld.", wrong: ["HIV wird nicht durch Händeschütteln übertragen.", "Kondome senken das Infektionsrisiko."], why: "Sie drückt eine Meinung aus und grenzt aus." },
					{ q: "Was ist bei einer Verletzung mit fremdem Blut zu tun?", right: "Wunde ausbluten lassen, reinigen und sofort ärztlichen Rat einholen", wrong: ["Nichts, das ist harmlos", "Wunde mit Speichel säubern"], why: "Es gibt eine vorsorgliche Behandlung, die schnell beginnen muss." },
				]),
			],
			done: "Du beschreibst Übertragungswege, Verlauf und Schutz vor HIV sachlich.",
		},
	],
);
