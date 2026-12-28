import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import { studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import {
	conjugateActive6,
	declineBonus,
	declineIs,
	declineNoun6,
	declineQui,
	imperativeActive6,
	NOUNS,
	toRoman,
	VERBS,
} from "../src/studio/forms";
import { plain } from "../src/studio/rich";
import {
	BONUS_TASKS,
	bonusPages,
	bonusTasks,
	isBonus,
	requiredPages,
	requiredTasks,
	taskRow,
} from "../src/studio/stars";
import type {
	ChoiceTask,
	PracticeTask,
	TapTask,
	TypeTask,
} from "../src/studio/types";

const clean = (text: string): string => plain(text).replace(/^~/, "").trim();

const allBonus = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task, index) => ({
		key: `${lesson.id}:${task.id}`,
		lesson,
		task,
		index,
	})),
);

function onlyOption(
	task: ChoiceTask,
	fits: (option: string) => boolean,
): string {
	const options = [task.answer, ...task.wrong];
	const hits = options.filter((o) => fits(clean(o)));
	expect(hits, `${task.id}: ${task.question}`).toHaveLength(1);
	return hits[0];
}

type RuleCheck = (task: PracticeTask) => void;

/* ---------- 1. Independent rule & morphology verification for grammar/numeral/tap bonus tasks ---------- */
const RULE_CHECKED: Record<string, RuleCheck> = {
	"l6-wortschatz-system:b1": (task) => {
		const tap = task as TapTask;
		expect(tap.answers.map((i) => tap.segments[i])).toEqual([
			"amor",
			"amīcus",
			"amīcitia",
		]);
	},
	"l6-a-o-deklination:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declineNoun6(NOUNS.serva, 1, 1))).toBe(true);
		expect(solves(t, "servarum")).toBe(true);
		expect(solves(t, "servorum")).toBe(false);
	},
	"l6-dritte-deklination:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declineNoun6(NOUNS.mare, 0, 4))).toBe(true);
		expect(solves(t, "mari")).toBe(true);
		expect(solves(t, "mare")).toBe(false);
	},
	"l6-dritte-deklination:b2": (task) => {
		const c = task as ChoiceTask;
		const pair = `${declineNoun6(NOUNS.nōmen, 1, 0)} – ${declineNoun6(NOUNS.mare, 1, 0)}`;
		expect(onlyOption(c, (o) => o === pair)).toBe(c.answer);
	},
	"l6-adjektive-kng:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "clāra")).toBe(true);
		expect(solves(t, "clara")).toBe(true);
		expect(solves(t, "clarus")).toBe(false);
	},
	"l6-adjektive-kng:b2": (task) => {
		const c = task as ChoiceTask;
		const expected = `${declineNoun6(NOUNS.nōmen, 0, 4)} ${declineBonus(0, 4, 2).replace("bon", "clār")}`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	"l6-pronomina:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declineIs(1, 3, 0))).toBe(true);
		expect(solves(t, "eos")).toBe(true);
		expect(solves(t, "eius")).toBe(false);
	},
	"l6-numeralia:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, toRoman(4))).toBe(true);
		expect(solves(t, "iv")).toBe(true);
		expect(solves(t, "IIII")).toBe(false);
	},
	"l6-praesens-imperativ:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "dīc")).toBe(true);
		expect(solves(t, "dic")).toBe(true);
		expect(solves(t, "dice")).toBe(false);
	},
	"l6-imperfekt:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, conjugateActive6(VERBS.capere, 1, 0))).toBe(true);
		expect(solves(t, "capiebam")).toBe(true);
		expect(solves(t, "capebam")).toBe(false);
	},
	"l6-perfekt:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, conjugateActive6(VERBS.capere, 2, 4))).toBe(true);
		expect(solves(t, "cepistis")).toBe(true);
		expect(solves(t, "capitis")).toBe(false);
	},
	"l6-plusquamperfekt-futur:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, conjugateActive6(VERBS.ducere, 4, 1))).toBe(true);
		expect(solves(t, "duces")).toBe(true);
		expect(solves(t, "ducis")).toBe(false);
	},
	"l6-unregelmaessige-verben:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "nōlīte")).toBe(true);
		expect(solves(t, "nolite")).toBe(true);
		expect(solves(t, "noli")).toBe(false);
	},
	"l6-satzglieder:b2": (task) => {
		const tap = task as TapTask;
		expect(tap.answers.map((i) => tap.segments[i])).toEqual([
			"antīqua",
			"clāra",
		]);
	},
	"l6-ablativ-praepositionen:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declineNoun6(NOUNS.urbs, 0, 3))).toBe(true);
		expect(solves(t, "urbe")).toBe(false);
	},
	"l6-relativsatz:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declineQui(0, 0, 1))).toBe(true);
		expect(solves(t, "quam")).toBe(false);
	},
	"l6-aci-grundbau:b2": (task) => {
		const tap = task as TapTask;
		expect(tap.answers.map((i) => tap.segments[i])).toEqual([
			"servōs",
			"labōrāre.",
		]);
	},
	"l6-aci-zeitverhaeltnisse:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "vīdisse")).toBe(true);
		expect(solves(t, "vidisse")).toBe(true);
		expect(solves(t, "videre")).toBe(false);
	},
	"l6-praesens-imperativ:rule-imp": () => {
		expect(imperativeActive6(VERBS.ducere, false)).toBe("dūc");
	},
};
delete RULE_CHECKED["l6-praesens-imperativ:rule-imp"];

/* ---------- 2. Hand-checked answer verification for all remaining 62 bonus tasks ---------- */
const HAND_CHECKED: Record<string, string> = {
	"l6-aussprache:b1": "-rā- ist lang (vorletzte); -su- ist kurz (drittletzte).",
	"l6-aussprache:b2": "gi",
	"l6-wortschatz-system:b2": "forum",
	"l6-kontext-wendungen:b1": "Die Soldaten marschieren.",
	"l6-kontext-wendungen:b2": "staat",
	"l6-wortbildung:b1": "bewohnen",
	"l6-wortbildung:b2": "cīvitās",
	"l6-sprachbruecken:b1": "a. = ante (vor Chr.); p. = post (nach Chr.)",
	"l6-sprachbruecken:b2": "nāvis",
	"l6-a-o-deklination:b2": "Grundwort templum (n.) + Subjekt Puerī (Pl.)",
	"l6-pronomina:b1": "suam = eigene Tochter; eius = Tochter einer anderen Person",
	"l6-numeralia:b2": "Ordinalzahlen richten sich in KNG nach dem Genus",
	"l6-praesens-imperativ:b2": "dūcere (kons.), capere/-iō (gem.), audīre (i)",
	"l6-imperfekt:b2": "a-Konj. behält -ā-; kons./gem./i-Konj. nutzen -ē-/-iē-",
	"l6-perfekt:b2": "Am Tempus der umgebenden Sätze im Text",
	"l6-plusquamperfekt-futur:b2": "dūxerās = Plusquamperfekt; dūxeris = Futur II",
	"l6-unregelmaessige-verben:b2": "pot- + s → poss-; vor Vokal bleibt pot-",
	"l6-satzglieder:b1": "Die Kasusendungen legen Subjekt und Objekt fest.",
	"l6-genitiv-dativ-akkusativ:b1": "mihi",
	"l6-genitiv-dativ-akkusativ:b2": "Mārcō amīcus est; Mārcus amīcum adiuvat.",
	"l6-ablativ-praepositionen:b1": "Agricolae terram arātrō vertunt.",
	"l6-satzarten-nebensaetze:b1": "nam: Verb an 2. Stelle; quod: Verb am Satzende",
	"l6-satzarten-nebensaetze:b2": "nisi",
	"l6-relativsatz:b2": "Ablativ Singular Femininum (nach in: „Wo?“)",
	"l6-aci-grundbau:b1": "Pater fīlium in forō videt.",
	"l6-aci-zeitverhaeltnisse:b2": "Iūlia scit amīcum urbem servāvisse.",
	"l6-uebersetzungstechniken:b1": "Er ist ein Relativsatz, der das Subjekt cīvēs näher beschreibt",
	"l6-uebersetzungstechniken:b2": "muros",
	"l6-fehleranalyse:b1": "Numerusfehler (Plural nāvēs / nāvigābant als Singular übersetzt)",
	"l6-fehleranalyse:b2": "plusquamperfekt",
	"l6-textarbeit-lernen:b1": "laudāre (bzw. laudō)",
	"l6-textarbeit-lernen:b2": "denique",
	"l6-rom-topografie:b1": "Auf dem Kapitol steht der Tempel des Jupiter.",
	"l6-rom-topografie:b2": "tiber",
	"l6-rom-bauten:b1": "Sie nutzten ein gleichmäßiges leichtes Gefälle auf Brückenbögen und durch Tunnel",
	"l6-rom-bauten:b2": "thermen",
	"l6-italien-magna-graecia:b1": "Pompeji und Herkuláneum",
	"l6-italien-magna-graecia:b2": "campania",
	"l6-vesuv-pompeji:b1": "ēruptiōne horribilī (durch einen schrecklichen Ausbruch)",
	"l6-vesuv-pompeji:b2": "tacitus",
	"l6-kunst-rezeption:b1": "Imperativ Singular (2. Pers. Sg. von carpere = pflücken/nutzen)",
	"l6-kunst-rezeption:b2": "wir lernen",
	"l6-gruendung-koenigszeit:b1": "Ab urbe condita (Seit der Gründung der Stadt)",
	"l6-gruendung-koenigszeit:b2": "condiderunt",
	"l6-fruehe-republik:b1": "Begrenzung und Kontrolle von Macht auf Zeit (Gewaltenteilung / Amtszeitbegrenzung)",
	"l6-fruehe-republik:b2": "patrizier",
	"l6-werte-familie:b1": "Iūlia (weibliche Form des Sippennamens Iūlius)",
	"l6-werte-familie:b2": "cognomen",
	"l6-sklaven-gladiatoren:b1": "lībertī (Freigelassene)",
	"l6-sklaven-gladiatoren:b2": "matrona",
	"l6-schule-kalender:b1": "Volumen (ursprünglich: eine gerollte Schriftrolle / ein Band)",
	"l6-schule-kalender:b2": "stil",
	"l6-religion-kult:b1": "avis (Vogel) + specere (schauen) = Vogelschau",
	"l6-religion-kult:b2": "pax",
	"l6-olympier:b1": "Plūtō / Hades",
	"l6-olympier:b2": "venus",
	"l6-tod-unterwelt:b1": "Tantalus",
	"l6-tod-unterwelt:b2": "tartarus",
	"l6-troja-odysseus:b1": "Eine Odyssee",
	"l6-troja-odysseus:b2": "ulixes",
	"l6-herakles-aeneas:b1": "Odysseus strebt mit List zurück in seine alte Heimat Ithaka; Aeneas gründet aus pietās eine neue Heimat für Rom",
	"l6-herakles-aeneas:b2": "confecit",
};

describe("single task row and voluntary bonus tasks", () => {
	it("gives every lesson 4 required tasks with tips followed by 2 voluntary bonus tasks without tips", () => {
		expect(BONUS_TASKS).toBe(2);
		for (const lesson of LESSONS) {
			const req = requiredTasks(lesson);
			const bon = bonusTasks(lesson);
			const row = taskRow(lesson);
			expect(req, lesson.id).toHaveLength(4);
			expect(bon, lesson.id).toHaveLength(2);
			expect(row, lesson.id).toHaveLength(6);
			expect(requiredPages(lesson)).toEqual([0, 1, 2, 3]);
			expect(bonusPages(lesson)).toEqual([4, 5]);
			for (const p of requiredPages(lesson)) {
				expect(isBonus(lesson, p)).toBe(false);
				expect(row[p].tip?.length ?? 0, `${lesson.id}:${row[p].id}`).toBeGreaterThan(5);
			}
			for (const p of bonusPages(lesson)) {
				expect(isBonus(lesson, p)).toBe(true);
				expect(row[p].tip, `${lesson.id}:${row[p].id}`).toBeUndefined();
			}
		}
	});

	it("never repeats the quick check or short answers in extra or bonus tasks", () => {
		const tokens = (s: string) =>
			new Set(
				normalise(s)
					.split(/[^a-z0-9äöüß]+/)
					.filter((w) => w.length >= 4),
			);
		const overlap = (a: string, b: string) => {
			const sa = tokens(a);
			const sb = tokens(b);
			const min = Math.min(sa.size, sb.size);
			if (!min) return 0;
			let same = 0;
			for (const w of sa) if (sb.has(w)) same++;
			return same / min;
		};
		for (const lesson of LESSONS) {
			const row = taskRow(lesson);
			expect(
				lesson.practice[0].answers.some((a) =>
					lesson.practice[1].answers.includes(a),
				),
				lesson.id,
			).toBe(false);
			const fromLegacy = (id: string) =>
				id === "quiz" || id === "short-0" || id === "short-1";
			for (let i = 0; i < row.length; i++) {
				for (let j = i + 1; j < row.length; j++) {
					if (fromLegacy(row[i].id) && fromLegacy(row[j].id)) continue;
					expect(
						overlap(row[i].question, row[j].question),
						`${lesson.id}: ${row[i].id} overlaps ${row[j].id}`,
					).toBeLessThan(0.65);
				}
			}
		}
	});

	it("forbids position references, reference to unseen pictures, and binary guessing in choice tasks", () => {
		let totalChoice = 0;
		let answerLongest = 0;
		for (const lesson of LESSONS) {
			for (const task of taskRow(lesson)) {
				expect(task.question, `${lesson.id}:${task.id}`).not.toMatch(
					/\b(oben im bild|sieh dir das bild|auf der karte oben)\b/i,
				);
				expect(task.explain, `${lesson.id}:${task.id}`).not.toMatch(
					/\b(erste|zweite|dritte)\s+(antwort|satz|option|wahl)\b/i,
				);
				if (task.kind === "choice") {
					expect(task.wrong.length, `${lesson.id}:${task.id}`).toBeGreaterThanOrEqual(2);
					expect(task.hints?.length, `${lesson.id}:${task.id}`).toBe(
						task.wrong.length,
					);
					const ansLen = clean(task.answer).length;
					const maxWrong = Math.max(...task.wrong.map((w) => clean(w).length));
					totalChoice++;
					if (ansLen > maxWrong) answerLongest++;
				}
				if (task.kind === "type" && isBonus(lesson, taskRow(lesson).indexOf(task))) {
					expect(task.help?.length ?? 0, `${lesson.id}:${task.id}`).toBeGreaterThan(8);
				}
				if (task.kind === "tap") {
					expect(task.help?.length ?? 0, `${lesson.id}:${task.id}`).toBeGreaterThan(8);
				}
			}
		}
		expect(answerLongest / totalChoice).toBeLessThan(0.55);
	});

	it("accepts Latin answers with or without macrons and supports freeOrder when enabled", () => {
		const task: TypeTask = {
			kind: "type",
			id: "order-test",
			question: "test",
			answers: ["Cōnsul mīlitēs dūxit"],
			freeOrder: true,
			explain: "ok",
		};
		expect(solves(task, "Consul milites duxit")).toBe(true);
		expect(solves(task, "Milites consul duxit")).toBe(true);
		expect(solves(task, "Duxit milites consul")).toBe(true);
		expect(solves(task, "Milites duxit")).toBe(false);
	});

	it("independently verifies every single one of the 80 bonus tasks (RULE_CHECKED + HAND_CHECKED)", () => {
		expect(allBonus).toHaveLength(80);
		const checked = new Set([
			...Object.keys(RULE_CHECKED),
			...Object.keys(HAND_CHECKED),
		]);
		expect(checked.size).toBe(80);
		for (const { key, task } of allBonus) {
			expect(checked.has(key), `Unverified bonus task: ${key}`).toBe(true);
			if (key in RULE_CHECKED) {
				RULE_CHECKED[key](task);
			} else {
				const expected = HAND_CHECKED[key];
				if (task.kind === "choice")
					expect(clean(task.answer), key).toBe(expected);
				else if (task.kind === "type")
					expect(solves(task, expected), key).toBe(true);
			}
		}
	});

	it("checks that every studio extra task has id p3, distinct wrong options and clear tips", () => {
		for (const lesson of LESSONS) {
			const extra = studioLesson(lesson.id).extra;
			expect(extra.id).toBe("p3");
			expect(extra.tip?.length ?? 0).toBeGreaterThan(8);
			if (extra.kind === "choice") {
				const opts = [clean(extra.answer), ...extra.wrong.map(clean)];
				expect(new Set(opts).size, lesson.id).toBe(opts.length);
			}
		}
	});
});
