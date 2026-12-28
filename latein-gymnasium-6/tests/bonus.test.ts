import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import { studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import {
	ADJ3,
	conjugateIre,
	conjugatePassive,
	conjugateSubjImpf,
	declineAdj3,
	declinePpaIre,
	declinePronoun,
	infinitivePassivePerf,
	toRoman,
	VERBS6,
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

/* ---------- 1. Independent rule & morphology verification for grammar/numeral bonus tasks ---------- */
const RULE_CHECKED: Record<string, RuleCheck> = {
	"l6-dritte-deklination-adjektive:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declineAdj3(ADJ3.gravis, 0, 4))).toBe(true);
		expect(solves(t, "gravi")).toBe(true);
		expect(solves(t, "grave")).toBe(false);
	},
	"l6-dritte-deklination-adjektive:b2": (task) => {
		const c = task as ChoiceTask;
		const pair = `${declineAdj3(ADJ3.vetus, 1, 0, true)} – ${declineAdj3(ADJ3.gravis, 1, 0, true)}`;
		expect(onlyOption(c, (o) => o === pair)).toBe(c.answer);
	},
	"l6-demonstrativa-hic-ille-iste:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declinePronoun("iste", 0, 1, 0))).toBe(true);
		expect(solves(t, "istius")).toBe(true);
		expect(solves(t, "huius")).toBe(false);
	},
	"l6-idem-ipse:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, declinePronoun("idem", 0, 3, 1))).toBe(true);
		expect(solves(t, "eamdem")).toBe(false);
	},
	"l6-numeralia-1000:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, toRoman(509))).toBe(true);
		expect(solves(t, "dix")).toBe(true);
		expect(solves(t, "DVIIII")).toBe(false);
	},
	"l6-stammformen-ire:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, conjugateIre(3, 5, "trāns"))).toBe(true);
		expect(solves(t, "transierunt")).toBe(true);
		expect(solves(t, "transeunt")).toBe(false);
	},
	"l6-genus-verbi-passiv-praesens:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, conjugatePassive(VERBS6.defendere, 0, 5))).toBe(true);
		expect(solves(t, "defenduntur")).toBe(true);
		expect(solves(t, "defendunt")).toBe(false);
	},
	"l6-passiv-perfektstamm:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "datae")).toBe(true);
		expect(solves(t, "datī")).toBe(false);
	},
	"l6-passiv-perfektstamm:b2": (task) => {
		const c = task as ChoiceTask;
		const inf = infinitivePassivePerf(VERBS6.servare);
		expect(onlyOption(c, (o) => o.startsWith(inf))).toBe(c.answer);
	},
	"l6-konjunktiv-imperfekt:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, conjugateSubjImpf(VERBS6.capere, 5, true))).toBe(true);
		expect(solves(t, "capierentur")).toBe(false);
	},
	"l6-konjunktiv-plusquamperfekt:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "potuissēmus")).toBe(true);
		expect(solves(t, "potuissemus")).toBe(true);
		expect(solves(t, "possemus")).toBe(false);
	},
	"l6-partizip-praesens-aktiv:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "flentem")).toBe(true);
		expect(solves(t, "flens")).toBe(false);
	},
	"l6-partizip-praesens-aktiv:b2": (task) => {
		const c = task as ChoiceTask;
		const datPlIre = declinePpaIre(1, 2);
		expect(
			onlyOption(c, (o) => o.includes("fugientēs") && o.includes(datPlIre)),
		).toBe(c.answer);
	},
	"l6-partizip-perfekt-passiv:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "scrīptās")).toBe(true);
		expect(solves(t, "scriptas")).toBe(true);
		expect(solves(t, "scriptos")).toBe(false);
	},
	"l6-final-konsekutiv-ut:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "discerem")).toBe(true);
		expect(solves(t, "discem")).toBe(false);
	},
	"l6-passiver-aci:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "servātās")).toBe(true);
		expect(solves(t, "servatas")).toBe(true);
		expect(solves(t, "servatae")).toBe(false);
	},
	"l6-participium-coniunctum:b2": (task) => {
		const tap = task as TapTask;
		expect(tap.answers).toEqual([0, 3]);
		expect(tap.segments[0]).toBe("Dux");
		expect(tap.segments[3]).toBe("victus");
	},
	"l6-wortfelder-familien:b1": (task) => {
		const tap = task as TapTask;
		expect(tap.answers.map((i) => tap.segments[i])).toEqual([
			"fūmus",
			"ignis",
			"cinis",
		]);
	},
	"l6-kasusfunktionen-gen-dat-abl:b1": (task) => {
		const tap = task as TapTask;
		expect(tap.answers.map((i) => tap.segments[i])).toEqual([
			"vir summī ingeniī",
			"mīles magnā cōnstantiā",
		]);
	},
	"l6-uebersetzungstechniken:b2": (task) => {
		const tap = task as TapTask;
		expect(tap.answers.map((i) => tap.segments[i])).toEqual([
			"mīlitēs",
			"cucurrērunt.",
		]);
	},
};

/* ---------- 2. Hand-checked answer verification for all remaining 68 bonus tasks ---------- */
const HAND_CHECKED: Record<string, string> = {
	"l6-kontext-wortschatz:b1": "Land = ansteuern; Wunsch wie Frieden = bitten.",
	"l6-kontext-wortschatz:b2": "verhandeln",
	"l6-wortfelder-familien:b2": "scrīptor",
	"l6-wortbildung-erschliessen:b1": "in- (un-) + crēd- (glauben) + -ibilis (-lich) → unglaublich",
	"l6-wortbildung-erschliessen:b2": "monumentum",
	"l6-wendungen-inschriften:b1": "fidem violāre",
	"l6-wendungen-inschriften:b2": "pecūniā",
	"l6-englisch-romanisch:b1": "memory",
	"l6-englisch-romanisch:b2": "Division folgt dem PPP-Stamm dīvīs-, dividieren dem Präsensstamm dīvid-.",
	"l6-demonstrativa-hic-ille-iste:b1": "Nominativ Plural Neutrum („diese Worte“)",
	"l6-idem-ipse:b2": "Eādem hōrā dea ipsa templum intrāvit.",
	"l6-numeralia-1000:b2": "mīlle mīlitēs (gleicher Kasus), aber duo mīlia mīlitum (+ Gen. Pl.)",
	"l6-stammformen-ire:b2": "scrībere, scrībō, scrīpsī, scrīptum",
	"l6-genus-verbi-passiv-praesens:b2": "mitteris (-e-) = Präsens; mittēris (-ē-) = Futur I",
	"l6-konjunktiv-imperfekt:b2": "Wenn du vom Freund gerufen würdest, was würdest du antworten?",
	"l6-konjunktiv-plusquamperfekt:b2": "Nachdem die Tempel gerettet worden waren",
	"l6-partizip-perfekt-passiv:b2": "a- und o-Deklination (wie bonus, -a, -um)",
	"l6-praedikativum-doppelter-kasus:b1": "Prädikativum: „Als Mädchen pflückte Europa Blumen.“",
	"l6-praedikativum-doppelter-kasus:b2": "hostis",
	"l6-kasusfunktionen-gen-dat-abl:b2": "subiectīvus = die Furcht, die die Feinde empfinden; obiectīvus = die Furcht vor den Feinden",
	"l6-konjunktiv-irrealis:b1": "Ohne euch wäre ich umgekommen.",
	"l6-konjunktiv-irrealis:b2": "victus",
	"l6-final-konsekutiv-ut:b1": "Latein: Konjunktiv; Deutsch: meist Indikativ",
	"l6-cum-nebensaetze:b1": "Konj. Impf. = gleichzeitig; Konj. Plusq. = vorzeitig",
	"l6-cum-nebensaetze:b2": "da",
	"l6-passiver-aci:b1": "Ich wusste, dass Rom durch ein Feuer zerstört worden war.",
	"l6-participium-coniunctum:b1": "Obwohl er verwundet war, kämpfte der Konsul lange.",
	"l6-topografie-italien-mittelmeer:b1": "syrakus",
	"l6-topografie-italien-mittelmeer:b2": "Golf von Neapel, Nordafrika und Griechenland/Ägäis",
	"l6-vesuv-pompeji-herkulaneum:b1": "Bis 20 m Glutmasse erhielten dort sogar Holz und Papyri.",
	"l6-vesuv-pompeji-herkulaneum:b2": "62",
	"l6-plinius-vesuvbriefe:b1": "tacitus",
	"l6-plinius-vesuvbriefe:b2": "Hoher Stamm mit breiter Krone – „plinianische Eruption“",
	"l6-funde-kunst-museen:b1": "Figuren bleiben im roten Ton stehen → feine Pinselzeichnung.",
	"l6-funde-kunst-museen:b2": "glyptothek",
	"l6-griechisches-geistesleben:b1": "Das Auftriebsprinzip (verdrängtes Wasser)",
	"l6-griechisches-geistesleben:b2": "Er baute Wurf- und Verteidigungsmaschinen gegen Rom.",
	"l6-fruehe-republik-staendekaempfe:b1": "Pyrrhos siegte mit so hohen Verlusten, dass er den Krieg verlor.",
	"l6-fruehe-republik-staendekaempfe:b2": "sociī",
	"l6-gesellschaft-klientel-organe:b1": "Mit „Vetō!“ stoppten sie Beschlüsse gegen Plebejer.",
	"l6-gesellschaft-klientel-organe:b2": "Gegenseitige fidēs: Schutz gegen Wahlunterstützung",
	"l6-hannibal-punische-kriege:b1": "218",
	"l6-hannibal-punische-kriege:b2": "Landung in Nordafrika → Sieg über Hannibal bei Zama",
	"l6-roemische-werte-opfer:b1": "Innere Eintracht und Versöhnung („Herz zu Herz“)",
	"l6-roemische-werte-opfer:b2": "haruspex",
	"l6-gegenwart-antikenbezuege:b1": "Ein Erfolg mit so hohen Kosten, dass er einer Niederlage gleicht.",
	"l6-gegenwart-antikenbezuege:b2": "achillesferse",
	"l6-europa-theseus:b1": "Der Erfinder Daedalus im Auftrag von König Minos.",
	"l6-europa-theseus:b2": "albus",
	"l6-daedalus-ikarus:b1": "utrumque",
	"l6-daedalus-ikarus:b2": "Warnung vor Selbstüberschätzung und Maßlosigkeit",
	"l6-orpheus-eurydike-unterwelt:b1": "Die Macht der Kunst über Schmerz und Natur",
	"l6-orpheus-eurydike-unterwelt:b2": "ne flectat retro sua lumina",
	"l6-trojanischer-krieg:b1": "Das Paris-Urteil um den goldenen Apfel der Eris",
	"l6-trojanischer-krieg:b2": "Ich fürchte die Griechen, auch wenn sie Geschenke bringen!",
	"l6-irrfahrten-odysseus:b1": "Er nannte sich „Niemand“ (Nēmō / Outis).",
	"l6-irrfahrten-odysseus:b2": "telemachos",
	"l6-ovid-bild-text-vergleich:b1": "Gefühle, direkte Reden und zeitliches Nacheinander",
	"l6-ovid-bild-text-vergleich:b2": "ovid",
	"l6-satzanalyse-pc-nebensaetze:b1": "[Pompēiōs cinere opertōs (esse)]",
	"l6-satzanalyse-pc-nebensaetze:b2": "urbēs",
	"l6-uebersetzungstechniken:b1": "Wegen Verb-Endstellung, KNG-Sperrung und Satzklammer.",
	"l6-fehleranalyse-textaufbau:b1": "Die Tochter (fīliam), weil rīdentem Akkusativ ist.",
	"l6-fehleranalyse-textaufbau:b2": "Konsekutiv „so …, dass … nicht“ statt „damit … nicht“",
	"l6-lernstrategien-pruefung:b1": "capture",
	"l6-lernstrategien-pruefung:b2": "Kurze Stammformen-Etappen mit Brücken & Fehlerdiagnose",
	"l6-kreativ-praesentation-team:b1": "Klare Leitbegriffe, Bild/Zeitstrahl & kurze Beispielsätze",
	"l6-kreativ-praesentation-team:b2": "Selbst nachschlagen & Fehler gemeinsam begründen",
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
			// Ensure short-0 and short-1 never share an answer.
			expect(
				lesson.practice[0].answers.some((a) =>
					lesson.practice[1].answers.includes(a),
				),
				lesson.id,
			).toBe(false);
			for (let i = 0; i < row.length; i++) {
				for (let j = i + 1; j < row.length; j++) {
					if (row[i].id === "short-0" && row[j].id === "short-1") continue;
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
		// Right answer should not overwhelmingly be the longest option across all choice tasks.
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

	it("independently verifies every single one of the 88 bonus tasks (RULE_CHECKED + HAND_CHECKED)", () => {
		expect(allBonus).toHaveLength(88);
		const checked = new Set([
			...Object.keys(RULE_CHECKED),
			...Object.keys(HAND_CHECKED),
		]);
		expect(checked.size).toBe(88);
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

	it("checks that every studio extra task has distinct wrong options and clear tips", () => {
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
