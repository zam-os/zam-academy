import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import { STUDIO_LESSONS as STUDIO } from "../src/studio/content";
import { optionsOf, solves } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	BONUS_TASKS,
	bonusTasks,
	isBonus,
	requiredTasks,
	taskRow,
} from "../src/studio/stars";
import { bigNumberWord, clockLabel, ordinalWord } from "../src/studio/tools";
import type {
	ChoiceTask,
	PracticeTask,
	TapTask,
	TypeTask,
} from "../src/studio/types";
import type { Lesson } from "../src/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const clean = (text: string): string =>
	plain(text).replace(/\u00a0/g, " ").replace(/^~/, "").trim();

const ALL_BONUS = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task, index) => ({
		key: `${lesson.id}:${task.id}`,
		lesson,
		task,
		index,
	})),
);
const EXTRA_REQUIRED = LESSONS.map((lesson) => {
	const task = requiredTasks(lesson)[3];
	return { key: `${lesson.id}:${task.id}`, lesson, task };
});

function onlyOption(
	task: ChoiceTask,
	fits: (option: string) => boolean,
): string {
	const options = [task.answer, ...task.wrong];
	const hits = options.filter((o) => fits(clean(o)));
	expect(hits, `${task.id}: ${task.question}`).toHaveLength(1);
	return hits[0];
}
function matchingIndices(
	task: TapTask,
	fits: (segment: string, i: number) => boolean,
): number[] {
	return task.segments.flatMap((segment, i) =>
		fits(clean(segment), i) ? [i] : [],
	);
}

const SMALL_WORDS = new Set(
	"welche welchem welcher welches warum wieso wozu wohin woran worauf womit wird werden sind sein eine einen einem einer eines dass damit nicht aber auch oder denn weil nach über unter durch beim ohne bitte frage satz form wort wörter auf französisch deutsch richtig falsch stimmt passt steht heißt bedeutet".split(
		" ",
	),
);
const topicWords = (t: PracticeTask): Set<string> => {
	const right =
		t.kind === "choice"
			? [t.answer]
			: t.kind === "type"
				? [t.answers[0]]
				: t.answers.map((i) => t.segments[i]);
	return new Set(
		[t.question, ...right]
			.join(" ")
			.replace(/[*\u00ad~]/g, "")
			.toLowerCase()
			.split(/[^a-zäöüßéèêëàâùûüîïôçœ0-9]+/)
			.filter((w) => /^\d+$/.test(w) || (w.length > 3 && !SMALL_WORDS.has(w)))
			.map((w) => w.slice(0, 6)),
	);
};

/* ---------- 1. Independent rule, morphology & tool checks ---------- */
type RuleCheck = (task: PracticeTask) => void;

const RULE_CHECKED: Record<string, RuleCheck> = {
	"f6-1-routine:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, clockLabel(21, 15))).toBe(true);
		expect(solves(t, "vingt et un heures quinze")).toBe(false);
	},
	"f6-1-routine:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /^À dix-huit heures, je mange\b/.test(o))).toBe(
			c.answer,
		);
	},
	"f6-1-intentions:b1": (task) => {
		const c = task as ChoiceTask;
		// Full clause with subject + verb ("on aime") needs parce que/qu', not pour + inf.
		expect(onlyOption(c, (o) => /^parce qu’$/.test(o))).toBe(c.answer);
	},
	"f6-1-intentions:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "J’aimerais nager.")).toBe(true);
		expect(solves(t, "J'aimerais nager")).toBe(true);
		expect(solves(t, "Je nage.")).toBe(false);
	},
	"f6-1-nombres:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, bigNumberWord(2300))).toBe(true);
		expect(solves(t, "deux milles trois cents")).toBe(false);
		expect(solves(t, "deux mille trois cent")).toBe(false);
	},
	"f6-1-nombres:b2": (task) => {
		const c = task as ChoiceTask;
		const ord = ordinalWord(1000);
		expect(ord).toBe("millième");
		expect(onlyOption(c, (o) => o === `le ${ord} visiteur`)).toBe(c.answer);
	},
	"f6-1-quotidien:b2": (task) => {
		const tap = task as TapTask;
		expect(matchingIndices(tap, (seg) => seg === "porte")).toEqual(tap.answers);
	},
	"f6-1-accord:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "deux grandes places rouges")).toBe(true);
		expect(solves(t, "deux grand places rouge")).toBe(false);
	},
	"f6-1-accord:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => o === "une belle veste verte")).toBe(c.answer);
	},
	"f6-1-demonstratifs:b1": (task) => {
		const tap = task as TapTask;
		// Masc. nouns starting with vowel or silent h take cet (adresse is feminine!).
		const masc = new Set(["sac", "hôtel", "arbre"]);
		expect(
			matchingIndices(
				tap,
				(seg) => masc.has(seg) && /^[aeiouyéèêàh]/i.test(seg),
			),
		).toEqual(tap.answers);
	},
	"f6-1-demonstratifs:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "cette veste")).toBe(true);
		expect(solves(t, "cet veste")).toBe(false);
	},
	"f6-1-negation:b1": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => /^Je n’ai jamais visité Nantes\.$/.test(o)),
		).toBe(c.answer);
	},
	"f6-1-negation:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Je ne trouve rien.")).toBe(true);
		expect(solves(t, "Je ne trouve pas un billet.")).toBe(false);
	},
	"f6-1-relatifs:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Voilà le parc où je joue.")).toBe(true);
		expect(solves(t, "Voilà le parc ou je joue.")).toBe(false);
	},
	"f6-1-relatifs:b2": (task) => {
		const c = task as ChoiceTask;
		// Subject of "part" is "le train" (a thing can be subject -> qui).
		expect(onlyOption(c, (o) => o === "qui")).toBe(c.answer);
	},
	"f6-1-verbes-ir:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "finissent")).toBe(true);
		expect(solves(t, "finent")).toBe(false);
	},
	"f6-1-verbes-ir:b2": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(
				c,
				(o) => /\bfinissons\b/.test(o) && /\bsortons\b/.test(o),
			),
		).toBe(c.answer);
	},
	"f6-1-verbes-utiles:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "ouvrent")).toBe(true);
		expect(solves(t, "ouvrissent")).toBe(false);
	},
	"f6-1-verbes-utiles:b2": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(
				c,
				(o) => o === "nous savons, nous mettons, nous ouvrons",
			),
		).toBe(c.answer);
	},
	"f6-1-objets-directs:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Elle les regarde.")).toBe(true);
		expect(solves(t, "Elle regarde les.")).toBe(false);
	},
	"f6-1-objets-directs:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => /^Je vais l’écouter\.$/.test(o))).toBe(
			c.answer,
		);
	},
	"f6-1-objets-indirects:b1": (task) => {
		const c = task as ChoiceTask;
		// Pronoun leur stands before a conjugated verb (donne), determiner leur before a noun.
		expect(onlyOption(c, (o) => /\bleur donne\b/.test(o))).toBe(c.answer);
	},
	"f6-1-objets-indirects:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Je leur donne les billets.")).toBe(true);
		expect(solves(t, "Je les donne les billets.")).toBe(false);
	},
	"f6-1-disjoints:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "elles")).toBe(true);
		expect(solves(t, "eux")).toBe(false);
	},
	"f6-1-avoir-passe:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Ma sœur a lu un livre.")).toBe(true);
		expect(solves(t, "Ma sœur a lue un livre.")).toBe(false);
	},
	"f6-1-avoir-passe:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => o === "Elles ont fini le jeu.")).toBe(c.answer);
	},
	"f6-1-etre-passe:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Lina est allée au musée.")).toBe(true);
		expect(solves(t, "Lina est allé au musée.")).toBe(false);
	},
	"f6-1-etre-passe:b2": (task) => {
		const c = task as ChoiceTask;
		expect(onlyOption(c, (o) => o === "Elle a sorti son livre.")).toBe(
			c.answer,
		);
	},
	"f6-1-weekend:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "d’abord")).toBe(true);
		expect(solves(t, "d'abord")).toBe(true);
		expect(solves(t, "enfin")).toBe(false);
	},
	"f6-1-weekend:b2": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(
				c,
				(o) =>
					/\bsommes partis\b/.test(o) && /\bavons pris\b/.test(o),
			),
		).toBe(c.answer);
	},
	"f6-1-photo:b2": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "À l’arrière-plan, on voit un bus.")).toBe(true);
		expect(solves(t, "Au premier plan, on voit un bus.")).toBe(false);
	},
	"f6-1-chemin:b1": (task) => {
		const t = task as TypeTask;
		expect(
			solves(t, "Excusez-moi, pour aller à la bibliothèque, s’il vous plaît ?"),
		).toBe(true);
		expect(
			solves(t, "Excusez-moi, pour aller à la bibliothèque, s'il vous plaît?"),
		).toBe(true);
	},
	"f6-1-restaurant:b1": (task) => {
		const t = task as TypeTask;
		expect(solves(t, "Ajoutez les œufs.")).toBe(true);
		expect(solves(t, "Ajoute les œufs.")).toBe(false);
	},
	"f6-1-sons:b2": (task) => {
		const tap = task as TapTask;
		expect(
			matchingIndices(tap, (seg) => /(?:on|in)$/.test(seg)),
		).toEqual(tap.answers);
	},
	"f6-1-revision:b2": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(
				c,
				(o) => /\bsont arrivées\b/.test(o) && /\belles ont lu\b/.test(o),
			),
		).toBe(c.answer);
	},
};

/* ---------- 2. Hand-verified semantic, cultural & pragmatic tasks ---------- */
type HandEntry =
	| string
	| { answers: number[]; texts: string[]; note: string };

const HAND_CHECKED: Record<string, HandEntry> = {
	"f6-1-quotidien:b1": "Un endroit où on peut patiner sur la glace.",
	"f6-1-disjoints:b2": "~Nach avec nur männlich, vor parle für sie oder ihn.",
	"f6-1-photo:b1": "Peut-être que l’homme attend le bus.",
	"f6-1-ville:b1": "~Im Nordwesten, am Atlantik und am Ärmelkanal.",
	"f6-1-ville:b2": "Dans ce village de Bretagne, Max prend le car.",
	"f6-1-chemin:b2": "Allez tout droit jusqu’au café, puis tournez à droite.",
	"f6-1-meteo:b1": "~Erst Thema erfassen, dann Ort, Zeit und Wetter prüfen.",
	"f6-1-meteo:b2": "~Ab Mittag: Morgens regnet es, mittags wird es schön.",
	"f6-1-formulaire:b1": "Code postal et ville",
	"f6-1-formulaire:b2": {
		answers: [0, 1],
		texts: ["Prénom : Jade", "Nom : Legrand"],
		note: "first name and family name together form the full name",
	},
	"f6-1-trajet:b1": "~Der Zug fährt um elf Uhr von Gleis sechs ab.",
	"f6-1-trajet:b2": "~Elf Uhr – au lieu de markiert zehn Uhr als ersetzt.",
	"f6-1-restaurant:b2": "~Ja, der Teig enthält Milch, Mehl und zwei Eier.",
	"f6-1-calendrier:b1":
		"~Konkrete Personen, ihre Zeiten und Gemeinsamkeiten nennen.",
	"f6-1-calendrier:b2": "Tous les deux ont cours le mercredi.",
	"f6-1-affiche:b1": "~Thema, Termin und Ort.",
	"f6-1-affiche:b2":
		"~Das Konzert um 16 Uhr – der Workshop startet um 15 Uhr.",
	"f6-1-bd:b1": "~Ort, Zeit oder einen Übergang.",
	"f6-1-bd:b2": "~Problem, Suche und Lösung.",
	"f6-1-sons:b1": "~Einen Accent grave auf dem u.",
	"f6-1-revision:b1": "~Erst Sinn und Reihenfolge, dann gezielt eine Regel.",
};

describe("one row of tasks and bonus quality rules", () => {
	it.each(LESSONS.map((l) => l.id))(
		"%s: four required tasks, two bonus tasks",
		(id) => {
			const lesson = lessonOf(id);
			const row = taskRow(lesson);
			expect(requiredTasks(lesson)[0].id).toBe("quiz");
			expect(row.map((_, page) => isBonus(lesson, page))).toEqual([
				false,
				false,
				false,
				false,
				true,
				true,
			]);
			expect(new Set(row.map((t) => t.id)).size).toBe(6);
			expect(new Set(row.map((t) => t.question)).size).toBe(6);
		},
	);

	it.each(LESSONS.map((l) => l.id))(
		"%s: newly authored required task does not repeat the quick check or short answers",
		(id) => {
			const [quick, short0, short1, extra] = requiredTasks(lessonOf(id));
			const extraWords = topicWords(extra);
			const answersOf = (task: PracticeTask): string[] =>
				task.kind === "choice"
					? [normalise(clean(task.answer))]
					: task.kind === "type"
						? task.answers.map((a) => normalise(clean(a)))
						: [
								task.answers
									.map((i) => normalise(clean(task.segments[i])))
									.sort()
									.join("|"),
							];
			const extraAnswers = new Set(answersOf(extra));
			for (const base of [quick, short0, short1]) {
				const baseWords = topicWords(base);
				const same = [...baseWords].filter((word) => extraWords.has(word));
				const denom = Math.max(1, Math.min(baseWords.size, extraWords.size));
				expect(
					same.length / denom,
					`${id} (${base.id} vs ${extra.id}): ${same.join(" ")}`,
				).toBeLessThan(0.6);
				for (const ans of answersOf(base))
					expect(
						extraAnswers.has(ans),
						`${id} (${base.id} vs ${extra.id}) shares exact answer "${ans}"`,
					).toBe(false);
			}
			for (const s of [short0, short1])
				expect(normalise(clean(s.question))).not.toBe(
					normalise(clean(quick.question)),
				);
		},
	);

	it.each(LESSONS.map((l) => l.id))(
		"%s names answers by their words, never by position",
		(id) => {
			const place =
				/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Plan|Karte)\b/iu;
			for (const t of taskRow(lessonOf(id))) {
				const allText = [
					t.explain,
					t.tip ?? "",
					t.kind === "choice" ? t.hints.join(" ") : (t.help ?? ""),
				].join(" ");
				expect(allText, `${id}:${t.id}`).not.toMatch(place);
			}
		},
	);

	it.each(ALL_BONUS)(
		"$key is no guess, has no upfront tip, and gives help after a wrong try",
		({ key, lesson, task }) => {
			expect(task.tip, `${key} must not have an upfront tip`).toBeUndefined();
			expect(clean(task.explain).length, `${key} explain`).toBeGreaterThan(15);
			const req = requiredTasks(lesson);
			for (const r of req) {
				expect(task.id, key).not.toBe(r.id);
				expect(normalise(clean(task.question)), key).not.toBe(
					normalise(clean(r.question)),
				);
			}
			if (task.kind === "choice") {
				expect(task.wrong.length, `${key} >= 3 options`).toBeGreaterThanOrEqual(
					2,
				);
				const opts = [task.answer, ...task.wrong].map(clean);
				expect(new Set(opts).size, `${key} unique options`).toBe(opts.length);
				expect(task.hints, `${key} hints`).toHaveLength(task.wrong.length);
				expect(new Set(task.hints).size, `${key} distinct hints`).toBe(
					task.wrong.length,
				);
				for (const hint of task.hints) {
					expect(clean(hint).length, `${key} hint`).toBeGreaterThan(10);
					expect(clean(hint), `${key} hint != explain`).not.toBe(
						clean(task.explain),
					);
				}
			} else if (task.kind === "tap") {
				expect(clean(task.help ?? "").length, `${key} help`).toBeGreaterThan(10);
				expect(task.segments.length, `${key} segments`).toBeGreaterThanOrEqual(
					3,
				);
				expect(new Set(task.segments).size, `${key} unique segments`).toBe(
					task.segments.length,
				);
				expect(task.answers.length, `${key} answers`).toBeGreaterThanOrEqual(1);
				expect(task.answers.length, `${key} not all`).toBeLessThan(
					task.segments.length,
				);
			} else {
				expect(clean(task.help ?? "").length, `${key} help`).toBeGreaterThan(10);
				for (const r of req)
					if (r.kind === "type")
						expect(normalise(task.answers[0]), `${key} != ${r.id}`).not.toBe(
							normalise(r.answers[0]),
						);
				const ans = normalise(clean(task.answers[0]));
				const q = normalise(clean(task.question));
				if (ans.length > 2)
					expect(
						new RegExp(
							`(?<![\\p{L}\\d])${ans.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\d])`,
							"iu",
						).test(q),
						`${key} question leaks answer`,
					).toBe(false);
			}
		},
	);

	it("does not give the answer away by its length or its position", () => {
		for (const [label, part] of [
			["bonus", ALL_BONUS],
			["extra required", EXTRA_REQUIRED],
		] as const) {
			const choices = part.flatMap(({ key, task }) =>
				task.kind === "choice" ? [{ key, task }] : [],
			);
			const longest = choices.filter(({ task }) =>
				task.wrong.every(
					(wrong) => clean(wrong).length < clean(task.answer).length,
				),
			);
			const shortest = choices.filter(({ task }) =>
				task.wrong.every(
					(wrong) => clean(wrong).length > clean(task.answer).length,
				),
			);
			expect(
				longest.length,
				`${label}: longest ${longest.map((c) => c.key).join(", ")}`,
			).toBeLessThanOrEqual(Math.ceil(choices.length / 3));
			expect(
				shortest.length,
				`${label}: shortest ${shortest.map((c) => c.key).join(", ")}`,
			).toBeLessThanOrEqual(Math.ceil(choices.length / 3));
			for (const pos of [0, 1, 2])
				expect(
					choices.filter(
						({ key, task }) =>
							optionsOf(key.replace(":", ""), task.answer, task.wrong)[pos] ===
							task.answer,
					).length,
					`${label} pos ${pos}`,
				).toBeGreaterThan(choices.length / 7);
		}
	});

	it("stays within the Grade 6 1FS curriculum boundary (no Grade 7+ grammar)", () => {
		const forbidden =
			/\b(imparfait|subjonctif|se lever|je me lève|Teilungsartikel|du pain et de la confiture|le lui|me le)\b/i;
		for (const { key, task } of [...ALL_BONUS, ...EXTRA_REQUIRED]) {
			const texts =
				task.kind === "choice"
					? [task.question, task.answer, ...task.wrong, ...task.hints, task.explain]
					: task.kind === "tap"
						? [task.question, ...task.segments, task.explain, task.help ?? ""]
						: [task.question, ...task.answers, task.explain, task.help ?? ""];
			for (const text of texts) expect(text, key).not.toMatch(forbidden);
		}
	});

	it("covers every single one of the 56 bonus tasks via rule/tool check or documented hand-check", () => {
		expect(STUDIO).toHaveLength(28);
		expect(ALL_BONUS).toHaveLength(28 * BONUS_TASKS);
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			ALL_BONUS.map((b) => b.key).sort(),
		);
	});

	it.each(ALL_BONUS.filter((b) => b.key in RULE_CHECKED))(
		"independently verifies by rule: $key",
		({ key, task }) => {
			RULE_CHECKED[key](task);
		},
	);

	it.each(ALL_BONUS.filter((b) => b.key in HAND_CHECKED))(
		"matches hand-checked answer: $key",
		({ key, task }) => {
			const expected = HAND_CHECKED[key];
			if (task.kind === "choice") expect(task.answer).toBe(expected);
			else if (task.kind === "tap") {
				const entry = expected as {
					answers: number[];
					texts: string[];
					note: string;
				};
				expect(entry.note.length).toBeGreaterThan(5);
				expect(task.answers).toEqual(entry.answers);
				expect(task.answers.map((i) => clean(task.segments[i]))).toEqual(
					entry.texts,
				);
			} else expect(task.answers).toContain(expected);
		},
	);
});
