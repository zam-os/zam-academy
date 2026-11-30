import { CONTRACEPTION, PREGNANCY_RISKS, STIS, cyclePhase, fertile, liningThickness, pregnancyStage } from "../lab/biology";
import { goal, select, slider } from "../lab/learning-controls";
import type { LabDefinition } from "../model/types";
import { choicePool, makeStage, numberTask } from "./helpers";

const cycleLab: LabDefinition = {
	kind: "cycle",
	title: "Der weibliche Zyklus im Modell",
	intro: "Gehe durch einen Zyklus von 28 Tagen. Echte Zyklen sind oft kürzer oder länger und schwanken von Monat zu Monat.",
	params: [slider("day", "Zyklustag", 1, 28, 8, "")],
	readouts: [
		{ key: "phase", label: "Phase", emphasis: true, compute: (v) => cyclePhase(v.day).name },
		{ key: "text", label: "Was passiert", compute: (v) => cyclePhase(v.day).text },
		{ key: "lining", label: "Gebärmutterschleimhaut (relativ)", digits: 0, unit: "%", compute: (v) => 100 * liningThickness(v.day) },
		{ key: "fertile", label: "fruchtbare Tage", compute: (v) => (fertile(v.day) ? "ja (um den Eisprung)" : "nein, im Modell") },
	],
	goals: [
		goal("ovulation", "Finde den Tag des Eisprungs.", (v) => v.day === 14),
		goal("menstruation", "Zeige einen Tag der Menstruation.", (v) => v.day <= 5),
		goal("thick", "Zeige die Phase, in der die Schleimhaut am dicksten ist.", (v) => v.day >= 22),
	],
};

const pregnancyLab: LabDefinition = {
	kind: "pregnancy",
	title: "Vom befruchteten Ei bis zur Geburt",
	intro: "Verfolge die Entwicklung in Wochen nach der Befruchtung. Ärztinnen zählen Schwangerschaftswochen ab der letzten Periode; das sind etwa zwei Wochen mehr.",
	params: [slider("week", "Woche nach der Befruchtung", 0, 38, 12, "")],
	readouts: [
		{ key: "stage", label: "Stadium", emphasis: true, compute: (v) => pregnancyStage(v.week).name },
		{ key: "text", label: "Entwicklung", compute: (v) => pregnancyStage(v.week).text },
		{ key: "ssw", label: "Schwangerschaftswoche (ab letzter Periode)", digits: 0, compute: (v) => v.week + 2 },
	],
	goals: [
		goal("nest", "Zeige die Einnistung in die Gebärmutterschleimhaut.", (v) => v.week === 1),
		goal("heart", "Finde die Woche, ab der das Herz schlägt.", (v) => v.week === 4),
		goal("birth", "Zeige die Geburt.", (v) => v.week === 38),
	],
};

const risksLab: LabDefinition = {
	kind: "pregnancy-risks",
	title: "Was dem ungeborenen Kind schadet und was hilft",
	intro: "Wähle ein Verhalten einer werdenden Mutter. Die Karte zeigt, wie es auf das Kind wirkt.",
	params: [select("b", "Verhalten", PREGNANCY_RISKS.map((r) => r.name))],
	readouts: [
		{ key: "risk", label: "Gefahr für das Kind", emphasis: true, compute: (v) => PREGNANCY_RISKS[v.b].risk || "–" },
		{ key: "effect", label: "Wirkung", compute: (v) => PREGNANCY_RISKS[v.b].effect || "–" },
		{ key: "better", label: "Besser", compute: (v) => PREGNANCY_RISKS[v.b].better || "–" },
	],
	goals: [
		goal("alcohol", "Finde das Verhalten, das zu einer dauerhaften Schädigung des Gehirns (FASD) führen kann.", (v) => v.b === 1),
		goal("smoke", "Finde das Verhalten, das die Sauerstoffversorgung des Kindes verschlechtert.", (v) => v.b === 2),
		goal("good", "Finde ein Verhalten, das Mutter und Kind schützt.", (v) => v.b === 5),
	],
};

const contraceptionLab: LabDefinition = {
	kind: "contraception",
	title: "Verhütungsmethoden vergleichen",
	intro: "Wähle eine Methode. Vergleiche, wie zuverlässig sie eine Schwangerschaft verhütet und ob sie vor sexuell übertragbaren Infektionen schützt.",
	params: [select("m", "Methode", CONTRACEPTION.map((c) => c.name))],
	readouts: [
		{ key: "preg", label: "Schutz vor Schwangerschaft", emphasis: true, compute: (v) => CONTRACEPTION[v.m].pregnancy || "–" },
		{ key: "sti", label: "Schutz vor Infektionen", compute: (v) => (v.m === 0 ? "–" : CONTRACEPTION[v.m].sti ? "ja" : "nein") },
		{ key: "note", label: "Hinweis", compute: (v) => CONTRACEPTION[v.m].note || "–" },
	],
	goals: [
		goal("condom", "Finde die Methode, die auch vor Infektionen schützt.", (v) => v.m === 1),
		goal("pill", "Finde eine sehr zuverlässige Methode, die nicht vor Infektionen schützt.", (v) => v.m === 2),
		goal("both", "Finde die Kombination, die verhütet und vor Infektionen schützt.", (v) => v.m === 3),
	],
};

const stiLab: LabDefinition = {
	kind: "sti",
	title: "Sexuell übertragbare Infektionen",
	intro: "Wähle eine Infektion. Die Karte zeigt Erreger, Schutz und Behandlung.",
	params: [select("i", "Infektion", STIS.map((s) => s.name))],
	readouts: [
		{ key: "agent", label: "Erreger", emphasis: true, compute: (v) => STIS[v.i].agent || "–" },
		{ key: "protect", label: "Schutz", compute: (v) => STIS[v.i].protect || "–" },
		{ key: "treat", label: "Behandlung und Folgen", compute: (v) => STIS[v.i].treat || "–" },
	],
	goals: [
		goal("vaccine", "Finde eine Infektion, gegen die eine Impfung im Jugendalter schützt.", (v) => STIS[v.i].vaccine),
		goal("cure", "Finde eine bakterielle Infektion, die mit Antibiotika heilbar ist.", (v) => STIS[v.i].curable),
		goal("hiv", "Finde die Infektion, die nicht heilbar ist und lebenslange Medikamente braucht.", (v) => v.i === 1),
	],
};

export const STAGE_ENTWICKLUNG = makeStage(
	{
		id: "entwicklung",
		stageNumber: 10,
		title: "Entwicklung und Sexualität",
		subtitle: "Zyklus, Schwangerschaft, Verhütung und Schutz vor Infektionen",
		icon: "🌱",
		accent: "#a21caf",
		badgeTitle: "Gut informiert",
		lehrplanLabel: "NT8 · 3.4 Individualentwicklung und Sexualität",
	},
	[
		{
			id: "zyklus",
			title: "Der weibliche Zyklus",
			subtitle: "Beschreibe die Phasen des weiblichen Zyklus im Überblick.",
			section: "3.4",
			why: "Der Zyklus bestimmt, wann eine Schwangerschaft möglich ist. Wer ihn versteht, versteht auch, wie Verhütung wirkt.",
			text: [
				"Ab der Pubertät reift bei Mädchen und Frauen etwa einmal im Monat eine <strong>Eizelle</strong> im Eierstock heran. Gleichzeitig baut sich die <strong>Gebärmutterschleimhaut</strong> auf, damit sich ein befruchtetes Ei einnisten könnte. Diesen Ablauf nennt man <strong>Zyklus</strong>; er dauert oft etwa 28 Tage, kann aber kürzer oder länger sein.",
				"Die <strong>Menstruation</strong> (Periode) ist der erste Tag des Zyklus: Die Schleimhaut wird abgestoßen und blutet einige Tage ab. Danach reift eine Eizelle, und die Schleimhaut wächst wieder. Beim <strong>Eisprung</strong>, im Modell an Tag 14, verlässt die Eizelle den Eierstock und wandert durch den Eileiter. Sie kann etwa einen Tag lang befruchtet werden.",
				"Wird die Eizelle nicht befruchtet, wird die Schleimhaut am Ende des Zyklus wieder abgestoßen: Die nächste Menstruation beginnt. Der Eisprung liegt meist etwa 14 Tage vor der nächsten Periode. Weil Spermien einige Tage im Körper überleben, ist eine Schwangerschaft an mehreren Tagen um den Eisprung möglich.",
			],
			example: "Bei einem 30-tägigen Zyklus liegt der Eisprung etwa 14 Tage vor der nächsten Periode, also etwa an Tag 16. Weil Zyklen schwanken, lässt sich der Eisprung aber nicht sicher vorhersagen.",
			rule: "Menstruation → Eireifung und Aufbau der Schleimhaut → Eisprung → ohne Befruchtung Abstoßung der Schleimhaut. Der Eisprung liegt etwa 14 Tage vor der nächsten Periode.",
			formulas: [
				{ name: "Phasen", html: "Menstruation → Eireifung → Eisprung → Gelbkörperphase", quantities: "Modell: 28 Tage, Eisprung an Tag 14" },
				{ name: "Eisprung", html: "etwa 14 Tage vor der nächsten Periode", quantities: "Zyklen schwanken" },
			],
			quiz: { q: "Was passiert beim Eisprung?", right: "Eine reife Eizelle verlässt den Eierstock.", wrong: ["Die Schleimhaut wird abgestoßen.", "Ein Embryo nistet sich ein."], why: "Danach kann sie im Eileiter befruchtet werden." },
			lab: cycleLab,
			exercises: [
				choicePool("phasen", "Menstruation, Eireifung, Eisprung", [
					{ q: "Womit beginnt ein neuer Zyklus?", right: "Mit dem ersten Tag der Menstruation", wrong: ["Mit dem Eisprung", "Mit der Befruchtung"], why: "So zählt man die Zyklustage." },
					{ q: "Wozu baut sich die Gebärmutterschleimhaut auf?", right: "Damit sich ein befruchtetes Ei einnisten kann", wrong: ["Damit die Eizelle reift", "Damit Spermien gebildet werden"], why: "Sie ist das Nest für den Keim." },
					{ q: "Wo reift die Eizelle heran?", right: "Im Eierstock", wrong: ["In der Gebärmutter", "In der Scheide"], why: "Beim Eisprung verlässt sie ihn." },
				], [
					{ q: "Warum kann man den Eisprung nicht sicher vorhersagen?", right: "Die Länge der Zyklen schwankt.", wrong: ["Weil es keinen Eisprung gibt.", "Weil er immer an Tag 1 ist."], why: "Darum ist Kalenderrechnen keine sichere Verhütung." },
					{ q: "Warum ist eine Schwangerschaft an mehreren Tagen um den Eisprung möglich?", right: "Spermien überleben einige Tage im Körper.", wrong: ["Weil jeden Tag ein Eisprung stattfindet.", "Weil die Eizelle wochenlang lebt."], why: "Sie können auf die Eizelle warten." },
					{ q: "Was passiert, wenn die Eizelle nicht befruchtet wird?", right: "Die Schleimhaut wird abgestoßen; die Menstruation beginnt.", wrong: ["Die Eizelle wächst zu einem Embryo.", "Der Zyklus hört für immer auf."], why: "Ein neuer Zyklus startet." },
				]),
				{
					id: "eisprung",
					make: (rng, level) => {
						const len = rng.pick([26, 28, 30, 32]);
						if (level === 1) {
							return numberTask(level, {
								prompt: `Ein Zyklus dauert ${len} Tage. Der Eisprung liegt etwa 14 Tage vor der nächsten Periode. An welchem Zyklustag ungefähr findet er statt?`,
								given: [`Zykluslänge: ${len} Tage`, "Eisprung 14 Tage vor der nächsten Periode"],
								hint: "Zykluslänge − 14",
								answer: len - 14,
								unit: "",
								digits: 0,
								label: "Zyklustag",
								steps: ["Rechne von der nächsten Periode zurück.", `${len} − 14`, `<strong>etwa Tag ${len - 14}</strong>`],
							});
						}
						// The next period must still fall in March: start + cycle ≤ 31.
						const cycle = rng.pick([26, 27, 28, 29, 30]);
						const start = rng.int(1, 31 - cycle);
						return numberTask(level, {
							prompt: `Die letzte Periode begann am ${start}. März, der Zyklus dauert meist ${cycle} Tage. An welchem Märztag beginnt voraussichtlich die nächste Periode?`,
							given: [`Beginn: ${start}. März`, `${cycle} Tage`],
							hint: "",
							answer: start + cycle,
							unit: "",
							digits: 0,
							label: "Märztag",
							steps: ["Zähle die Zykluslänge dazu.", `${start} + ${cycle}`, `<strong>${start + cycle}. März</strong>`],
						});
					},
				},
				choicePool("koerper", "Natürliche Vorgänge, sachlich benannt", [
					{ q: "Wie lange dauert ein Zyklus häufig?", right: "Etwa 28 Tage, aber das schwankt", wrong: ["Genau 7 Tage", "Ein ganzes Jahr"], why: "Zwischen etwa 25 und 35 Tagen ist vieles normal." },
					{ q: "Wie lange kann eine Eizelle nach dem Eisprung befruchtet werden?", right: "Etwa einen Tag", wrong: ["Etwa einen Monat", "Eine Stunde"], why: "Danach geht sie zugrunde." },
					{ q: "Was hilft, den eigenen Zyklus kennenzulernen?", right: "Die Tage der Periode in einem Kalender notieren", wrong: ["Gar nichts", "Nur raten"], why: "So sieht man, wie lang die eigenen Zyklen sind." },
				], [
					{ q: "Ein Zyklus dauert einmal 27, dann 31 Tage. Was folgt?", right: "Das ist normal; Zyklen schwanken.", wrong: ["Das ist immer eine Krankheit.", "Der Eisprung fällt aus."], why: "Besonders in der Pubertät schwanken Zyklen." },
					{ q: "An wen kann man sich mit Fragen zur Periode wenden?", right: "An Frauenärztin, Hausarzt oder eine Vertrauensperson", wrong: ["An niemanden, das Thema ist verboten", "Nur an Werbung"], why: "Es ist ein normales Gesundheitsthema." },
					{ q: "Warum ist es wichtig, auch für Jungen den Zyklus zu kennen?", right: "Verhütung und Verantwortung betreffen beide Partner.", wrong: ["Weil Jungen auch einen Zyklus haben.", "Es ist nicht wichtig."], why: "Beide tragen Verantwortung." },
				]),
			],
			done: "Du beschreibst die Phasen des weiblichen Zyklus.",
		},
		{
			id: "schwangerschaft",
			title: "Schwangerschaft: Befruchtung bis Geburt",
			subtitle: "Beschreibe Entwicklungsschritte und Fähigkeiten des ungeborenen Kindes.",
			section: "3.4",
			why: "In etwa 38 Wochen entwickelt sich aus einer einzigen Zelle ein Mensch. Jeder Abschnitt hat eigene Meilensteine.",
			text: [
				"Bei der <strong>Befruchtung</strong> verschmilzt im Eileiter eine Eizelle mit einem Spermium. Die befruchtete Eizelle teilt sich: 2, 4, 8, 16 Zellen (<strong>Zellstadien</strong>). Nach etwa einer Woche erreicht der Keim als Bläschen die Gebärmutter und <strong>nistet sich</strong> in die Schleimhaut ein.",
				"Bis zum Ende der achten Woche heißt das Kind <strong>Embryo</strong>. In dieser Zeit werden alle Organe angelegt; ab etwa der vierten Woche schlägt das Herz. Ab der neunten Woche heißt es <strong>Fetus</strong>. Es wächst, die Organe reifen. Es bewegt sich, später spürt die Mutter die Bewegungen; gegen Ende hört es Stimmen und Musik von außen. Über die <strong>Plazenta</strong> und die Nabelschnur bekommt es Nährstoffe und Sauerstoff.",
				"Nach etwa 38 Wochen (ab der Befruchtung gezählt) kommt es zur <strong>Geburt</strong>: Wehen öffnen den Muttermund, das Kind wird geboren, etwa 50 cm groß. Ärztinnen zählen <strong>Schwangerschaftswochen</strong> ab dem ersten Tag der letzten Periode; das sind etwa zwei Wochen mehr, also etwa 40 Wochen.",
			],
			example: "In der vierten Woche nach der Befruchtung ist der Embryo nur wenige Millimeter groß, aber sein Herz schlägt bereits. In der zwölften Woche ist er ein Fetus mit allen Organen; in der 38. Woche ist er bereit für die Geburt.",
			rule: "Befruchtung im Eileiter → Zellteilungen → Einnistung (etwa 1. Woche) → Embryo (bis 8. Woche, Organe angelegt) → Fetus (wächst und reift) → Geburt nach etwa 38 Wochen.",
			formulas: [
				{ name: "Entwicklung", html: "Zellstadien → Einnistung → Embryo → Fetus → Geburt", quantities: "Wochen ab der Befruchtung" },
				{ name: "Zählweise", html: "Schwangerschaftswoche ≈ Woche nach Befruchtung + 2", quantities: "Ärztinnen zählen ab der letzten Periode" },
			],
			quiz: { q: "Ab wann spricht man vom Fetus?", right: "Ab der neunten Woche nach der Befruchtung", wrong: ["Ab der Befruchtung", "Erst bei der Geburt"], why: "Bis zum Ende der achten Woche heißt das Kind Embryo." },
			lab: pregnancyLab,
			exercises: [
				choicePool("stadien", "Embryo bis Woche 8, dann Fetus", [
					{ q: "Wo findet die Befruchtung statt?", right: "Im Eileiter", wrong: ["In der Gebärmutter", "Im Eierstock"], why: "Dort treffen Eizelle und Spermium aufeinander." },
					{ q: "Wie heißt das Einwachsen des Keims in die Schleimhaut?", right: "Einnistung", wrong: ["Eisprung", "Geburt"], why: "Sie geschieht etwa eine Woche nach der Befruchtung." },
					{ q: "Was passiert in der Embryonalzeit?", right: "Alle Organe werden angelegt.", wrong: ["Das Kind wird geboren.", "Die Eizelle reift im Eierstock."], why: "Deshalb ist diese Zeit besonders empfindlich." },
				], [
					{ q: "Warum ist die Embryonalzeit besonders empfindlich für Schadstoffe?", right: "Gerade werden alle Organe angelegt; Störungen können Fehlbildungen verursachen.", wrong: ["Weil der Embryo noch nicht wächst.", "Weil die Plazenta schon alles filtert."], why: "Frühe Schäden betreffen den Grundbauplan." },
					{ q: "Wie wird der Fetus mit Sauerstoff versorgt?", right: "Über Plazenta und Nabelschnur aus dem Blut der Mutter", wrong: ["Er atmet durch die Lunge.", "Über das Fruchtwasser, das er trinkt"], why: "Die Lunge arbeitet erst nach der Geburt." },
					{ q: "Woran merkt die Mutter etwa in der Mitte der Schwangerschaft, dass sich der Fetus entwickelt?", right: "Sie spürt seine Bewegungen.", wrong: ["Er spricht mit ihr.", "Er beginnt zu atmen."], why: "Die Bewegungen werden stärker." },
				]),
				{
					id: "wochen",
					make: (rng, level) => {
						if (level === 1) {
							const w = rng.pick([6, 10, 16, 24, 30]);
							return numberTask(level, {
								prompt: `Ein Fetus ist ${w} Wochen nach der Befruchtung. In welcher Schwangerschaftswoche (ab der letzten Periode gezählt) ist die Mutter?`,
								given: [`${w} Wochen nach Befruchtung`],
								hint: "Schwangerschaftswoche ≈ Woche nach Befruchtung + 2",
								answer: w + 2,
								unit: "",
								digits: 0,
								label: "Schwangerschaftswoche",
								steps: ["Ärztinnen zählen etwa zwei Wochen mehr.", `${w} + 2`, `<strong>${w + 2}. Woche</strong>`],
							});
						}
						const now = rng.pick([12, 20, 26, 30]);
						return numberTask(level, {
							prompt: `Eine Frau ist in der ${now}. Schwangerschaftswoche. Eine Schwangerschaft dauert etwa 40 Schwangerschaftswochen. Wie viele Wochen sind es noch bis zur Geburt?`,
							given: [`jetzt: ${now}. Woche`, "Dauer: etwa 40 Wochen"],
							hint: "",
							answer: 40 - now,
							unit: "Wochen",
							digits: 0,
							steps: ["Ziehe die vergangenen Wochen ab.", `40 − ${now}`, `<strong>etwa ${40 - now} Wochen</strong>`],
							slips: [{ value: 38 - now, hint: "Hier wird ab der letzten Periode gezählt: etwa 40 Wochen." }],
						});
					},
				},
				choicePool("faehigkeiten", "Was das ungeborene Kind schon kann", [
					{ q: "Ab wann schlägt das Herz des Embryos?", right: "Ab etwa der vierten Woche nach der Befruchtung", wrong: ["Erst nach der Geburt", "Ab der 30. Woche"], why: "Das Herz ist eines der ersten Organe." },
					{ q: "Was kann der Fetus gegen Ende der Schwangerschaft wahrnehmen?", right: "Stimmen und Musik von außen", wrong: ["Gar nichts", "Farben von außen"], why: "Das Gehör ist schon entwickelt." },
					{ q: "Wie groß ist ein Neugeborenes ungefähr?", right: "Etwa 50 cm", wrong: ["Etwa 5 cm", "Etwa 1 m"], why: "Das ist ein typischer Wert." },
				], [
					{ q: "Warum ist es gut, wenn Eltern schon vor der Geburt mit dem Kind sprechen?", right: "Es hört gegen Ende der Schwangerschaft Stimmen und gewöhnt sich an sie.", wrong: ["Weil es dann schneller wächst.", "Weil es sonst taub wird."], why: "Vertraute Stimmen beruhigen Neugeborene." },
					{ q: "Was passiert bei der Geburt zuerst?", right: "Wehen öffnen den Muttermund.", wrong: ["Das Kind atmet im Bauch.", "Die Einnistung beginnt."], why: "Dann wird das Kind durch die Scheide geboren." },
					{ q: "Warum nennt man die frühen Stadien „Zellstadien“?", right: "Der Keim besteht zunächst aus 2, 4, 8 … gleichartigen Zellen.", wrong: ["Weil er in einer Zelle wohnt.", "Weil er aus Zellwänden besteht."], why: "Die befruchtete Eizelle teilt sich immer wieder." },
				]),
			],
			done: "Du beschreibst die Entwicklung von der Befruchtung bis zur Geburt.",
		},
		{
			id: "schwangerschaft-schutz",
			title: "Gefahren für das ungeborene Kind",
			subtitle: "Beurteile Verhaltensweisen werdender Mütter und kenne Beratung und Hilfen.",
			section: "3.4",
			why: "Was eine Schwangere zu sich nimmt, erreicht über die Plazenta auch ihr Kind. Wer das weiß, kann das Kind schützen und Hilfe finden.",
			text: [
				"Viele Stoffe gelangen über die <strong>Plazenta</strong> zum Kind. <strong>Alkohol</strong> kann schon in kleinen Mengen Gehirn und Organe dauerhaft schädigen (Fetale Alkoholspektrumstörung, FASD). Darum gilt in der Schwangerschaft: gar kein Alkohol.",
				"<strong>Rauchen</strong> verschlechtert die Sauerstoffversorgung: Frühgeburten und ein geringeres Geburtsgewicht sind häufiger. Auch Passivrauch schadet. <strong>Drogen</strong> können Fehlbildungen verursachen; Neugeborene drogenabhängiger Mütter können Entzugserscheinungen haben. <strong>Medikamente</strong> nimmt eine Schwangere nur nach Rücksprache mit Ärztin oder Apotheke.",
				"Gut für Mutter und Kind sind ausgewogene Ernährung, Bewegung und regelmäßige <strong>Vorsorgeuntersuchungen</strong>. <strong>Beratung</strong> bekommen Schwangere bei Ärztinnen, Hebammen und Schwangerschaftsberatungsstellen. In schwierigen Lagen hilft das <a href=\"https://www.hilfetelefon-schwangere.de/\" target=\"_blank\" rel=\"noopener\">Hilfetelefon Schwangere in Not</a> unter 0800 40 40 020, rund um die Uhr und anonym. Informationen gibt es auf <a href=\"https://www.familienplanung.de/\" target=\"_blank\" rel=\"noopener\">familienplanung.de</a>.",
			],
			example: "Eine Schwangere hat Kopfschmerzen und will eine Tablette aus der Hausapotheke nehmen. Sie fragt zuerst in der Apotheke nach, welches Mittel in der Schwangerschaft geeignet ist. Auf das Glas Sekt beim Geburtstag verzichtet sie ganz.",
			rule: "Alkohol, Rauchen und Drogen schaden dem ungeborenen Kind; Medikamente nur nach Rücksprache. Vorsorge, Beratung und Hilfetelefone unterstützen Schwangere.",
			formulas: [
				{ name: "Gefahren", html: "Alkohol (FASD) · Rauchen (Sauerstoffmangel) · Drogen · Medikamente ohne Rücksprache", quantities: "Stoffe gelangen über die Plazenta zum Kind" },
				{ name: "Hilfe", html: "Vorsorge · Beratungsstellen · Hilfetelefon Schwangere in Not 0800 40 40 020", quantities: "anonym, rund um die Uhr" },
			],
			quiz: { q: "Wie viel Alkohol ist in der Schwangerschaft unbedenklich?", right: "Keiner", wrong: ["Ein Glas pro Tag", "Nur Bier ist unbedenklich"], why: "Schon kleine Mengen können dem Kind schaden." },
			lab: risksLab,
			exercises: [
				choicePool("gefahr", "Über die Plazenta zum Kind", [
					{ q: "Was ist FASD?", right: "Dauerhafte Schäden beim Kind durch Alkohol in der Schwangerschaft", wrong: ["Eine Impfung für Schwangere", "Eine Vorsorgeuntersuchung"], why: "Alkohol schädigt besonders das Gehirn." },
					{ q: "Warum ist Rauchen in der Schwangerschaft gefährlich?", right: "Das Kind wird schlechter mit Sauerstoff versorgt.", wrong: ["Weil Rauch das Kind wärmt.", "Weil Rauchen nur der Mutter schadet."], why: "Frühgeburt und geringes Geburtsgewicht sind häufiger." },
					{ q: "Was sollte eine Schwangere vor der Einnahme eines Medikaments tun?", right: "Ärztin oder Apotheke fragen", wrong: ["Die doppelte Menge nehmen", "Medikamente der Freundin nehmen"], why: "Manche Medikamente schaden dem Kind." },
				], [
					{ q: "Warum schadet auch Passivrauchen dem ungeborenen Kind?", right: "Die Schadstoffe gelangen über das Blut der Mutter zum Kind.", wrong: ["Weil das Kind den Rauch riecht.", "Passivrauchen schadet nicht."], why: "Die Mutter atmet sie ein." },
					{ q: "Welches Verhalten des werdenden Vaters schützt das Kind?", right: "Nicht in der Nähe der Mutter rauchen", wrong: ["Der Mutter Alkohol anbieten", "Vorsorgetermine absagen"], why: "Auch das Umfeld trägt Verantwortung." },
					{ q: "Wie beurteilst du die Aussage „Ein Glas Wein schadet nicht“ für Schwangere?", right: "Falsch: Eine sichere Menge ist nicht bekannt, deshalb gar keinen Alkohol.", wrong: ["Richtig, Wein ist gesund.", "Richtig, nur Schnaps schadet."], why: "Alkohol gelangt ungehindert zum Kind." },
				]),
				choicePool("hilfe", "Vorsorge, Beratung, Hilfetelefon", [
					{ q: "Was ist gut für Mutter und Kind?", right: "Regelmäßige Vorsorgeuntersuchungen", wrong: ["Viel Alkohol", "Rauchen gegen Stress"], why: "Probleme werden früh erkannt." },
					{ q: "Wer berät Schwangere?", right: "Ärztinnen, Hebammen und Schwangerschaftsberatungsstellen", wrong: ["Niemand", "Nur Werbung"], why: "Es gibt viele Fachstellen." },
					{ q: "Wann ist das Hilfetelefon Schwangere in Not erreichbar?", right: "Rund um die Uhr", wrong: ["Nur montags", "Nur nachts"], why: "So bekommen Frauen jederzeit Hilfe." },
				], [
					{ q: "Was bedeutet „Hilfe im Konfliktfall“ für Schwangere?", right: "Beratung, wenn eine Frau in einer schwierigen Lage nicht weiß, wie es weitergehen soll", wrong: ["Streit schlichten im Klassenzimmer", "Eine Impfung"], why: "Beratungsstellen helfen vertraulich und ergebnisoffen." },
					{ q: "Warum ist es wichtig, dass das Hilfetelefon anonym ist?", right: "So trauen sich Frauen auch in schwierigen Lagen anzurufen.", wrong: ["Weil die Beraterinnen keine Namen kennen dürfen.", "Weil es dann teurer wird."], why: "Anonymität senkt die Hemmschwelle." },
					{ q: "Welche Quelle ist verlässlich für Fragen zur Schwangerschaft?", right: "familienplanung.de oder eine Beratungsstelle", wrong: ["Ein Gerücht aus dem Chat", "Werbung für Nahrungsergänzung"], why: "Seriöse Stellen geben geprüfte Informationen." },
				]),
				{
					id: "geburtsgewicht",
					make: (rng, level) => {
						if (level === 1) {
							const g = rng.pick([3200, 3400, 3500, 3600]);
							return numberTask(level, {
								prompt: `Ein Neugeborenes wiegt ${g} g. Wie viele Kilogramm sind das?`,
								given: [`${g} g`],
								hint: "1 kg = 1000 g",
								answer: g / 1000,
								unit: "kg",
								digits: 1,
								steps: ["Teile durch 1000.", `${g} : 1000`, `<strong>${(g / 1000).toString().replace(".", ",")} kg</strong>`],
							});
						}
						const normal = rng.pick([3400, 3500]);
						const less = rng.pick([200, 300, 400]);
						return numberTask(level, {
							prompt: `Kinder von Raucherinnen wiegen bei der Geburt im Durchschnitt weniger. Angenommen, ein Kind wiegt ${less} g weniger als ${normal} g. Wie viel wiegt es?`,
							given: [`Vergleichswert: ${normal} g`, `weniger: ${less} g`],
							hint: "",
							answer: normal - less,
							unit: "g",
							digits: 0,
							steps: ["Ziehe ab.", `${normal} g − ${less} g`, `<strong>${normal - less} g</strong>`],
						});
					},
				},
			],
			done: "Du beurteilst Gefahren für das ungeborene Kind und kennst Beratung und Hilfen.",
		},
		{
			id: "verhuetung",
			title: "Empfängnisverhütung",
			subtitle: "Vergleiche Kondom und Pille nach Zuverlässigkeit, Vor- und Nachteilen.",
			section: "3.4",
			why: "Wer Sex hat, trägt Verantwortung für sich und andere. Verhütung schützt vor ungewollter Schwangerschaft, das Kondom auch vor Infektionen.",
			text: [
				"Das <strong>Kondom</strong> ist eine dünne Hülle, die über das steife Glied gezogen wird und Spermien auffängt. Richtig angewendet ist es zuverlässig. Es ist das einzige Verhütungsmittel, das auch vor <strong>sexuell übertragbaren Infektionen</strong> schützt. Es ist ohne Rezept erhältlich; wichtig sind passende Größe, Haltbarkeitsdatum und richtige Anwendung.",
				"Die <strong>Pille</strong> enthält Hormone, die den Eisprung verhindern. Bei regelmäßiger Einnahme ist sie sehr zuverlässig. Sie wird ärztlich verschrieben und kann Nebenwirkungen haben. Erbrechen, Durchfall oder manche Medikamente können die Wirkung schwächen. Sie schützt <strong>nicht</strong> vor Infektionen.",
				"Viele Paare kombinieren beides: Die Pille verhütet, das Kondom schützt zusätzlich vor Infektionen. „Aufpassen“ oder Kalenderrechnen sind <strong>keine</strong> sicheren Methoden. Beratung gibt es bei Frauenärztinnen, Hausärzten und auf <a href=\"https://www.liebesleben.de/\" target=\"_blank\" rel=\"noopener\">liebesleben.de</a>.",
			],
			example: "Ein Paar ist neu zusammen. Sie nimmt die Pille. Solange beide sich nicht auf Infektionen haben testen lassen, verwenden sie zusätzlich Kondome. So sind sie vor einer Schwangerschaft und vor Infektionen geschützt.",
			rule: "Kondom: verhütet und schützt vor Infektionen. Pille: sehr zuverlässige Verhütung bei regelmäßiger Einnahme, aber kein Schutz vor Infektionen. Beides zusammen schützt am besten.",
			formulas: [
				{ name: "Kondom", html: "Verhütung + Schutz vor Infektionen", quantities: "ohne Rezept; richtig anwenden" },
				{ name: "Pille", html: "verhindert den Eisprung; sehr zuverlässig bei regelmäßiger Einnahme", quantities: "Rezept; kein Infektionsschutz" },
			],
			quiz: { q: "Welches Verhütungsmittel schützt auch vor sexuell übertragbaren Infektionen?", right: "Das Kondom", wrong: ["Die Pille", "Der Kalender"], why: "Es verhindert den Kontakt mit Körperflüssigkeiten." },
			lab: contraceptionLab,
			exercises: [
				choicePool("vergleich", "Kondom schützt doppelt, Pille verhütet sehr sicher.", [
					{ q: "Wie wirkt die Pille?", right: "Hormone verhindern den Eisprung.", wrong: ["Sie fängt Spermien auf.", "Sie tötet Viren ab."], why: "Ohne Eisprung keine Befruchtung." },
					{ q: "Was ist ein Nachteil der Pille?", right: "Sie schützt nicht vor Infektionen.", wrong: ["Sie ist nie zuverlässig.", "Sie ist ohne Rezept im Supermarkt erhältlich."], why: "Dafür braucht es zusätzlich ein Kondom." },
					{ q: "Wo bekommt man Kondome?", right: "Ohne Rezept in Drogerie und Apotheke", wrong: ["Nur mit Rezept", "Gar nicht unter 18"], why: "Sie sind frei verkäuflich." },
				], [
					{ q: "Warum kann die Pille bei Magen-Darm-Erkrankungen unsicher werden?", right: "Bei Erbrechen oder Durchfall werden die Hormone nicht sicher aufgenommen.", wrong: ["Weil die Pille dann zu stark wirkt.", "Weil der Eisprung dann ausfällt."], why: "Dann zusätzlich mit Kondom verhüten." },
					{ q: "Was ist bei der Anwendung eines Kondoms wichtig?", right: "Passende Größe, Haltbarkeitsdatum prüfen und vor dem ersten Kontakt überziehen", wrong: ["Zwei Kondome übereinander", "Es mehrmals verwenden"], why: "So schützt es zuverlässig." },
					{ q: "Warum ist „Aufpassen“ keine sichere Verhütung?", right: "Schon vor dem Samenerguss können Spermien austreten.", wrong: ["Weil man dabei nicht aufpassen kann.", "Es ist eine sehr sichere Methode."], why: "Eine Schwangerschaft ist trotzdem möglich." },
				]),
				choicePool("verantwortung", "Beide tragen Verantwortung.", [
					{ q: "Wer ist für Verhütung verantwortlich?", right: "Beide Partner", wrong: ["Nur das Mädchen", "Nur der Junge"], why: "Beide tragen die Folgen." },
					{ q: "Wo bekommt man Beratung zur Verhütung?", right: "Bei Frauenärztin, Hausarzt oder Beratungsstellen", wrong: ["Nirgends", "Nur im Internet ohne Quelle"], why: "Fachleute beraten vertraulich." },
					{ q: "Welche Methode ist am sichersten, um Schwangerschaft und Infektionen zu vermeiden?", right: "Pille und Kondom zusammen", wrong: ["Nur der Kalender", "Gar keine"], why: "Jede Methode deckt einen Teil ab." },
				], [
					{ q: "Warum sollte man über Verhütung reden, bevor es zum Sex kommt?", right: "So können beide in Ruhe entscheiden und vorbereitet sein.", wrong: ["Weil Reden verboten ist.", "Weil es dann romantischer ist, nicht zu reden."], why: "Gemeinsame Entscheidungen schützen beide." },
					{ q: "Welche Aussage ist sachlich?", right: "Die Pille verhindert den Eisprung.", wrong: ["Kondome sind peinlich.", "Verhütung ist nur Frauensache."], why: "Sie beschreibt eine prüfbare Wirkung." },
					{ q: "Ein Kondom ist gerissen. Was ist ein sinnvoller nächster Schritt?", right: "Möglichst schnell ärztlichen Rat oder Beratung einholen", wrong: ["Abwarten und nichts tun", "Ein zweites Kondom darüberziehen"], why: "Es gibt Möglichkeiten, die nur kurz nach dem Ereignis wirken." },
				]),
				{
					id: "pille",
					make: (rng, level) => {
						if (level === 1) {
							const days = rng.pick([21, 28]);
							const cycles = rng.pick([2, 3, 6]);
							return numberTask(level, {
								prompt: `Eine Pillenpackung reicht für ${days} Tage. Wie viele Tabletten braucht man für ${cycles} Packungen?`,
								given: [`${days} Tabletten pro Packung`, `${cycles} Packungen`],
								hint: "Tabletten pro Packung · Anzahl",
								answer: days * cycles,
								unit: "",
								digits: 0,
								label: "Tabletten",
								steps: ["Multipliziere.", `${days} · ${cycles}`, `<strong>${days * cycles}</strong>`],
							});
						}
						const each = rng.pick([0.5, 0.6, 0.8, 1]);
						const n = rng.pick([6, 10, 12]);
						return numberTask(level, {
							prompt: `Eine Packung mit ${n} Kondomen kostet ${(each * n).toFixed(2).replace(".", ",")} €. Was kostet ein Kondom?`,
							given: [`${n} Stück`, `${(each * n).toFixed(2).replace(".", ",")} €`],
							hint: "",
							answer: each,
							unit: "€",
							digits: 2,
							steps: ["Teile den Preis durch die Anzahl.", `${(each * n).toFixed(2).replace(".", ",")} € : ${n}`, `<strong>${each.toFixed(2).replace(".", ",")} €</strong>`],
						});
					},
				},
			],
			done: "Du vergleichst Kondom und Pille nach Zuverlässigkeit, Vor- und Nachteilen.",
		},
		{
			id: "sti-schutz",
			title: "Schutz vor sexuell übertragbaren Infektionen",
			subtitle: "Nutze Wissen über Übertragungswege, um dich und andere vor einer Infektion zu schützen.",
			section: "3.4",
			why: "Sexuell übertragbare Infektionen sind häufig und verlaufen oft ohne Beschwerden. Wer sich schützt und testen lässt, schützt auch andere.",
			text: [
				"<strong>Sexuell übertragbare Infektionen</strong> (STI) werden beim Sex über Schleimhäute und Körperflüssigkeiten übertragen. Erreger sind Viren (HIV, HPV, Hepatitis B) und Bakterien (Chlamydien, Syphilis). Viele verlaufen anfangs ohne Beschwerden; man kann andere anstecken, ohne es zu wissen.",
				"<strong>Schutz</strong>: Kondome verringern das Risiko deutlich. Gegen <strong>HPV</strong> (kann Genitalwarzen und Krebs verursachen) und <strong>Hepatitis B</strong> gibt es Impfungen, die schon im Kindes- und Jugendalter empfohlen werden. Bei Beschwerden oder nach einem Risiko hilft ein <strong>Test</strong>; dann sollte man auch Partnerinnen und Partner informieren.",
				"<strong>Behandlung</strong>: Bakterielle STI wie Chlamydien und Syphilis lassen sich mit Antibiotika heilen; unbehandelt können Chlamydien unfruchtbar machen. HIV ist nicht heilbar, aber gut behandelbar. Vertrauliche Informationen gibt es bei Gesundheitsämtern, Ärztinnen und auf <a href=\"https://www.liebesleben.de/\" target=\"_blank\" rel=\"noopener\">liebesleben.de</a>.",
			],
			example: "Bei einer Routineuntersuchung erfährt eine junge Frau, dass sie Chlamydien hat, obwohl sie keine Beschwerden hatte. Sie nimmt ein Antibiotikum und informiert ihren Partner, damit auch er sich behandeln lässt. Künftig verwenden beide Kondome.",
			rule: "STI werden beim Sex übertragen und verlaufen oft unbemerkt. Schutz: Kondom, Impfung gegen HPV und Hepatitis B, Tests und offene Gespräche. Bakterielle STI sind mit Antibiotika heilbar.",
			formulas: [
				{ name: "Schutz", html: "Kondom · Impfung (HPV, Hepatitis B) · Test · Partner informieren", quantities: "viele STI verlaufen ohne Beschwerden" },
				{ name: "Behandlung", html: "Bakterien (Chlamydien, Syphilis): Antibiotika · Viren (HIV): nicht heilbar, behandelbar", quantities: "früh behandeln" },
			],
			quiz: { q: "Gegen welche sexuell übertragbare Infektion gibt es eine Impfung im Jugendalter?", right: "HPV", wrong: ["Chlamydien", "Syphilis"], why: "Die HPV-Impfung schützt vor bestimmten Krebsarten." },
			lab: stiLab,
			exercises: [
				choicePool("erreger", "Viren oder Bakterien?", [
					{ q: "Welcher Erreger verursacht Chlamydien-Infektionen?", right: "Ein Bakterium", wrong: ["Ein Virus", "Ein Pilz"], why: "Darum helfen Antibiotika." },
					{ q: "Was schützt beim Sex vor STI?", right: "Ein Kondom", wrong: ["Die Pille", "Duschen"], why: "Die Pille wirkt nur gegen Schwangerschaft." },
					{ q: "Warum merkt man eine STI oft nicht?", right: "Viele verlaufen anfangs ohne Beschwerden.", wrong: ["Weil sie nur im Winter auftreten.", "Weil sie immer sofort heilen."], why: "Deshalb sind Tests wichtig." },
				], [
					{ q: "Warum ist die HPV-Impfung schon vor dem ersten Sex sinnvoll?", right: "Sie wirkt am besten, bevor man mit dem Virus in Kontakt kommt.", wrong: ["Weil sie danach schädlich ist.", "Weil sie nur bei Kindern wirkt."], why: "Vorbeugen geht nur vor der Ansteckung." },
					{ q: "Warum sollte man nach einer STI-Diagnose den Partner informieren?", right: "Er kann sich testen und behandeln lassen, sonst steckt man sich wieder an.", wrong: ["Weil es Pflicht ist, es allen zu erzählen.", "Es ist nicht nötig."], why: "Sonst geht die Ansteckung hin und her." },
					{ q: "Was kann eine unbehandelte Chlamydien-Infektion bewirken?", right: "Unfruchtbarkeit", wrong: ["Kurzsichtigkeit", "Haarausfall"], why: "Die Entzündung kann Eileiter schädigen." },
				]),
				choicePool("schutz", "Kondom, Impfung, Test", [
					{ q: "Gegen welche Infektion schützt eine Impfung?", right: "Hepatitis B", wrong: ["Syphilis", "Chlamydien"], why: "Die Impfung wird schon im Kindesalter empfohlen." },
					{ q: "Was ist nach einem Risiko sinnvoll?", right: "Sich testen lassen", wrong: ["Abwarten, ob etwas passiert", "Antibiotika vom Vorjahr nehmen"], why: "Ein Test schafft Klarheit." },
					{ q: "Wo kann man sich vertraulich beraten und testen lassen?", right: "Bei Gesundheitsamt oder Ärztin", wrong: ["Nur in der Schule vor allen", "Nirgends"], why: "Viele Gesundheitsämter testen auch anonym." },
				], [
					{ q: "Welche Aussage ist sachlich?", right: "Kondome verringern das Risiko vieler STI deutlich.", wrong: ["Wer Kondome benutzt, ist misstrauisch.", "STI bekommen nur andere."], why: "Sie lässt sich mit Daten belegen." },
					{ q: "Warum schützt die Pille nicht vor STI?", right: "Sie verhindert nur den Eisprung, nicht den Kontakt mit Erregern.", wrong: ["Weil sie Viren fördert.", "Sie schützt sehr wohl davor."], why: "Nur eine Barriere wie das Kondom hilft." },
					{ q: "Was gehört zu einem verantwortungsvollen Umgang mit Sexualität?", right: "Sich schützen, Grenzen respektieren und offen miteinander reden", wrong: ["Andere zu etwas drängen", "Risiken verschweigen"], why: "Verantwortung betrifft beide." },
				]),
				{
					id: "impfung",
					make: (rng, level) => {
						if (level === 1) {
							const doses = rng.pick([2, 3]);
							const kids = rng.pick([20, 24, 26]);
							return numberTask(level, {
								prompt: `Für einen vollständigen Impfschutz braucht man ${doses} Impfungen. Wie viele Impfungen sind das für ${kids} Jugendliche zusammen?`,
								given: [`${doses} Impfungen pro Person`, `${kids} Jugendliche`],
								hint: "Impfungen pro Person · Anzahl",
								answer: doses * kids,
								unit: "",
								digits: 0,
								label: "Impfungen",
								steps: ["Multipliziere.", `${doses} · ${kids}`, `<strong>${doses * kids}</strong>`],
							});
						}
						const age = rng.pick([9, 10, 11]);
						const months = rng.pick([6, 12]);
						return numberTask(level, {
							prompt: `Ein Kind bekommt mit ${age} Jahren die erste HPV-Impfung und ${months} Monate später die zweite. Wie alt ist es bei der zweiten Impfung (in Monaten seit der Geburt)?`,
							given: [`erste Impfung: ${age} Jahre`, `Abstand: ${months} Monate`],
							hint: "",
							answer: age * 12 + months,
							unit: "Monate",
							digits: 0,
							steps: [`${age} Jahre = ${age * 12} Monate`, `${age * 12} + ${months}`, `<strong>${age * 12 + months} Monate</strong>`],
							slips: [{ value: age + months, hint: "Rechne die Jahre zuerst in Monate um." }],
						});
					},
				},
			],
			done: "Du kennst Übertragungswege sexuell übertragbarer Infektionen und schützt dich und andere.",
		},
	],
);
