import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import {
	completion,
	freshProgress,
	isComplete,
	parseProgress,
	recordTask,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	BONUS_TASKS,
	bonusPages,
	bonusSolved,
	bonusTasks,
	isBonus,
	LEGACY_LEVEL2_IDS,
	LEGACY_LEVEL2_KEY,
	pageSolved,
	practiceTasks,
	requiredPages,
	requiredTasks,
	solvedKey,
	starsOf,
	tasksSolved,
} from "../src/studio/stars";
import type { ChoiceTask, PracticeTask, TapTask, TypeTask } from "../src/studio/types";
import { parseTrainingDeepLink } from "../src/zam/zam-link";

const clean = (text: string): string =>
	plain(text).replace(/^~/, "").trim();

const allBonus = LESSONS.flatMap((lesson) =>
	bonusTasks(lesson).map((task, index) => ({
		key: `${lesson.id}:${task.id}`,
		lesson,
		task,
		index,
	})),
);

/** Only the option that fits the predicate; fails if 0 or more than 1 fit. */
function onlyOption(task: ChoiceTask, fits: (option: string) => boolean): string {
	const options = [task.answer, ...task.wrong];
	const hits = options.filter((o) => fits(clean(o)));
	expect(hits, `${task.id}: ${task.question}`).toHaveLength(1);
	return hits[0];
}
/** Indices of every segment that fits the predicate. */
function matchingIndices(task: TapTask, fits: (segment: string, i: number) => boolean): number[] {
	return task.segments.flatMap((segment, i) => (fits(clean(segment), i) ? [i] : []));
}

/* ---------- 1. Independent rule, calculation & material checks (42 of 80) ---------- */

const ORDINAL_DAYS: Record<string, number> = {
	first: 1, second: 2, third: 3, thirteenth: 13, thirtieth: 30,
};
const MONTHS_DE: Record<string, string> = {
	May: "Mai", June: "Juni",
};
const NUMBER_WORDS: Record<number, string> = {
	13: "thirteen", 30: "thirty", 40: "forty",
};
const CLOCK_HOURS_EN: Record<string, number> = {
	six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
};
const CLOCK_HOURS_DE: Record<string, number> = {
	sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwölf: 12,
};
const AE_TO_BE: Record<string, string> = {
	favorite: "favourite",
	color: "colour",
};
const VOWEL_START_WORDS = new Set(["old", "hour", "apple", "egg", "aunt"]);
const CONSONANT_START_WORDS = new Set(["big", "house", "garden", "book", "desk", "uniform"]);
const QUANTIFIER_FITS: Record<string, { countablePlural: boolean; uncountable: boolean }> = {
	many: { countablePlural: true, uncountable: false },
	much: { countablePlural: false, uncountable: true },
	"a lot of": { countablePlural: true, uncountable: true },
};
const NOUN_COUNTABILITY: Record<string, "countablePlural" | "uncountable"> = {
	friends: "countablePlural",
	milk: "uncountable",
	books: "countablePlural",
	time: "uncountable",
};
const FESTIVAL_PREP = (after: string): "at" | "in" | "on" => {
	if (/^\d+\s+[A-Z]/.test(after)) return "on";
	if (/^(January|February|March|April|May|June|July|August|September|October|November|December)\b/.test(after))
		return "in";
	return "at";
};
const ISLAND_OF: Record<string, "Great Britain" | "Ireland"> = {
	Edinburgh: "Great Britain",
	Cardiff: "Great Britain",
	London: "Great Britain",
	Belfast: "Ireland",
	Dublin: "Ireland",
};
const STATE_OF: Record<string, "UK" | "Republic of Ireland"> = {
	Edinburgh: "UK",
	Cardiff: "UK",
	London: "UK",
	Belfast: "UK",
	Dublin: "Republic of Ireland",
};
const OUTSIDE_LOWER_48 = new Set(["Alaska", "Hawaii"]);
const VOWEL_SOUNDS: Record<string, string> = {
	cat: "æ",
	cut: "ʌ",
	bus: "ʌ",
	ship: "ɪ",
	duck: "ʌ",
	sheep: "iː",
};
const TH_SOUNDS: Record<string, "θ" | "ð"> = {
	three: "θ",
	"thank you": "θ",
	Thursday: "θ",
	think: "θ",
	the: "ð",
	they: "ð",
	mother: "ð",
	this: "ð",
};
const CLOTHES_FIELD = new Set(["jacket", "shoes", "cap", "dress", "trousers", "jeans"]);
const RHYME_AIR = new Set(["there", "bear", "chair", "hair", "pair"]);

type RuleCheck = (task: PracticeTask) => void;

const RULE_CHECKED: Record<string, RuleCheck> = {
	// e5-numbers
	"e5-numbers:t1": (task) => {
		const c = task as ChoiceTask;
		const m = /the ([a-z]+) of ([A-Z][a-z]+)/.exec(clean(c.question));
		expect(m).not.toBeNull();
		const expected = `am ${ORDINAL_DAYS[m![1]]}. ${MONTHS_DE[m![2]]}`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	"e5-numbers:t4": (task) => {
		const t = task as TypeTask;
		const n = Number(/\b(\d+)\b/.exec(clean(t.question))?.[1]);
		expect(solves(t, NUMBER_WORDS[n])).toBe(true);
		expect(solves(t, "fourty")).toBe(false);
	},
	// e5-time
	"e5-time:t3": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg, i) =>
				/^(in|on)$/i.test(seg) && /o’clock/i.test(tap.segments[i + 1] ?? ""),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-time:t4": (task) => {
		const c = task as ChoiceTask;
		const m = /quarter to ([a-z]+).*?um ([a-z]+)/i.exec(clean(c.question));
		expect(m).not.toBeNull();
		const nowMins = (CLOCK_HOURS_EN[m![1].toLowerCase()] - 1) * 60 + 45;
		const busMins = CLOCK_HOURS_DE[m![2].toLowerCase()] * 60;
		const waitMins = busMins - nowMins;
		expect(waitMins).toBeGreaterThan(0);
		expect(onlyOption(c, (o) => o === `${waitMins} Minuten`)).toBe(c.answer);
	},
	// e5-world
	"e5-world:t1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		expect(q).toContain("Kanada");
		const lessonText = studioLesson("e5-world").pieces.map((p) => p.text).join(" ");
		expect(lessonText).toContain("In Kanada gilt Englisch neben Französisch");
		expect(
			onlyOption(c, (o) => o.includes("Englisch") && o.includes("Französisch")),
		).toBe(c.answer);
	},
	"e5-world:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) =>
			Object.keys(AE_TO_BE).some((ae) => new RegExp(`\\b${ae}\\b`, "i").test(seg)),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-family
	"e5-family:t3": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg, i) => /^It’s$/i.test(seg) && /^name\b/.test(tap.segments[i + 1] ?? ""),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-to-be
	"e5-to-be:b2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg, i) => {
			const prev = clean(tap.segments[i - 1] ?? "");
			if (/\band\b/.test(prev) && seg !== "are") return true;
			if (/^Our dog$/.test(prev) && seg !== "is") return true;
			return false;
		});
		expect(wrong).toEqual(tap.answers);
	},
	// e5-have-got
	"e5-have-got:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\band\b.*\bhas got\b/.test(seg) || /Yes, \w+’ve\.$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-home
	"e5-home:b2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bThere have\b/.test(seg) || /\bThere aren’t a\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-articles
	"e5-articles:b1": (task) => {
		const tap = task as TapTask;
		// Check every "a/an <word>" pair across all segments by initial sound.
		const wrong = matchingIndices(tap, (seg) => {
			for (const [, art, next] of seg.matchAll(/\b(a|an)\s+([a-z]+)/gi)) {
				const w = next.toLowerCase();
				if (art.toLowerCase() === "a" && VOWEL_START_WORDS.has(w)) return true;
				if (art.toLowerCase() === "an" && CONSONANT_START_WORDS.has(w)) return true;
			}
			return false;
		});
		expect(wrong).toEqual(tap.answers);
	},
	// e5-pronouns
	"e5-pronouns:t2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg, i) =>
				/^(Me|Him|Her|Us|Them)$/.test(seg) &&
				/^(is|are)\b/.test(tap.segments[i + 1] ?? ""),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-genitive
	"e5-genitive:b1": (task) => {
		const c = task as ChoiceTask;
		const genitives = [...clean(c.question).matchAll(/\b([a-z]+(?:’s|s’))/gi)].map(
			(m) => m[1],
		);
		expect(genitives).toHaveLength(2);
		const firstPlural = genitives[0].endsWith("s’");
		const secondPlural = genitives[1].endsWith("s’");
		expect(
			onlyOption(
				c,
				(o) =>
					o.startsWith(firstPlural ? "mehrere" : "eine") &&
					o.includes(secondPlural ? "und mehrere" : "und eine"),
			),
		).toBe(c.answer);
	},
	"e5-genitive:t3": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => /\b(womens|childrens|mens)’/i.test(seg));
		expect(wrong).toEqual(tap.answers);
	},
	// e5-demonstratives
	"e5-demonstratives:b2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /^(These|Those) is\b/.test(seg) || /^(This|That) [a-z]+s\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-some-any
	"e5-some-any:t2": (task) => {
		const t = task as TypeTask;
		expect(clean(t.question)).toContain("isn’t anything");
		expect(solves(t, "nothing")).toBe(true);
		expect(solves(t, "anything")).toBe(false);
	},
	// e5-quantifiers
	"e5-quantifiers:t4": (task) => {
		const c = task as ChoiceTask;
		const nouns = [...clean(c.question).matchAll(/___\s+([a-z]+)/gi)].map((m) =>
			m[1].toLowerCase(),
		);
		expect(nouns).toHaveLength(2);
		expect(
			onlyOption(c, (o) =>
				nouns.every((n) => QUANTIFIER_FITS[o]?.[NOUN_COUNTABILITY[n]] === true),
			),
		).toBe(c.answer);
	},
	"e5-quantifiers:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\b(informations|homeworks)\b/i.test(seg) || /\bmany (homework|information)\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-word-order
	"e5-word-order:t2": (task) => {
		const tap = task as TapTask;
		const timeIdx = tap.segments.findIndex((s) => /^on Mondays/.test(s));
		const placeIdx = tap.segments.findIndex((s) => /^at the pool/.test(s));
		expect(timeIdx).toBeLessThan(placeIdx);
		expect([timeIdx, placeIdx]).toEqual(tap.answers);
	},
	// e5-questions
	"e5-questions:b1": (task) => {
		const c = task as ChoiceTask;
		const m = /([A-Z][a-z]+) ([a-z]+)s ([A-Z][a-z]+)\..*nach ([A-Z][a-z]+)/.exec(
			clean(c.question),
		);
		expect(m).not.toBeNull();
		const [, subj, verb, obj, asked] = m!;
		expect(asked).toBe(obj);
		const expected = `Who does ${subj} ${verb}?`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	// e5-clauses
	"e5-clauses:b1": (task) => {
		const tap = task as TapTask;
		expect(tap.segments.some((s) => /\bbecause\b/.test(s))).toBe(true);
		const wrong = matchingIndices(
			tap,
			(seg) => /,\s*that\b/.test(seg) || /^When [a-z]+ I [a-z]+/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-simple-present
	"e5-simple-present:t2": (task) => {
		const t = task as TypeTask;
		const verb = /\(([a-z]+)\)/.exec(clean(t.question))?.[1] ?? "";
		expect(verb.endsWith("o")).toBe(true);
		expect(solves(t, `${verb}es`)).toBe(true);
		expect(solves(t, `${verb}s`)).toBe(false);
	},
	"e5-simple-present:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\b[a-z]+[^aeiou]ys\b/.test(seg) || /\bfriends doesn’t\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-progressive
	"e5-progressive:t2": (task) => {
		const t = task as TypeTask;
		const verb = /\(([a-z]+)\)/.exec(clean(t.question))?.[1] ?? "";
		expect(verb.endsWith("e")).toBe(true);
		expect(solves(t, `${verb.slice(0, -1)}ing`)).toBe(true);
		expect(solves(t, `${verb}ing`)).toBe(false);
	},
	// e5-modals
	"e5-modals:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\b(can|must) to\b/.test(seg) || /\b(cans|musts)\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-past
	"e5-past:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /^Did \w+ (was|were)\b/.test(seg) || /\bdidn’t (ate|went|saw|had|did)\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-school
	"e5-school:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /^On [A-Z][a-z]+ have \w+\b/.test(seg) || /\bmake my homework\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-clothes
	"e5-clothes:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bThis\b.*\btrousers is\b/.test(seg) || /\bput my [a-z]+\.$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-clothes:t4": (task) => {
		const c = task as ChoiceTask;
		const m = /Put on ([a-z]+ [a-z]+)/.exec(clean(c.question));
		expect(m).not.toBeNull();
		const expected = `Put ${m![1]} on.`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	// e5-festivals
	"e5-festivals:b1": (task) => {
		const c = task as ChoiceTask;
		const targets = [...clean(c.question).matchAll(/___\s+(\d+\s+[A-Z][a-z]+|[A-Z][a-z]+)/g)].map(
			(m) => m[1],
		);
		expect(targets).toHaveLength(3);
		const [p1, p2, p3] = targets.map(FESTIVAL_PREP);
		const expected = `${p1[0].toUpperCase()}${p1.slice(1)} … ${p2} … ${p3}`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	// e5-uk
	"e5-uk:t1": (task) => {
		const c = task as ChoiceTask;
		const m = /von ([A-Z][a-z]+) nach ([A-Z][a-z]+)/.exec(clean(c.question));
		expect(m).not.toBeNull();
		const [, from, to] = m!;
		const sameIsland = ISLAND_OF[from] === ISLAND_OF[to];
		const differentState = STATE_OF[from] !== STATE_OF[to];
		expect(sameIsland && differentState).toBe(true);
		expect(
			onlyOption(
				c,
				(o) => /anderen Staat/.test(o) && !/andere Insel|bleibst im UK/.test(o),
			),
		).toBe(c.answer);
	},
	"e5-uk:t3": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => ISLAND_OF[seg] !== "Great Britain");
		expect(wrong).toEqual(tap.answers);
	},
	// e5-london
	"e5-london:b2": (task) => {
		const tap = task as TapTask;
		const material = findLesson("e5-london")!.material;
		expect(material).toContain("Buckingham Palace is the official residence of the monarch");
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/Tower of London is the residence of the monarch/.test(seg) ||
				/\bthere is (two|three|four|five) [a-z]+s\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// e5-america
	"e5-america:b1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		expect(q).toContain("Washington, D.C.");
		expect(q).toContain("Alaska");
		const explore = studioLesson("e5-america").explore;
		const alaskaNote =
			explore.kind === "finds"
				? explore.spots.find((s) => s.id === "alaska")?.answer ?? ""
				: "";
		expect(alaskaNote).toContain("Kanada liegt dazwischen");
		expect(onlyOption(c, (o) => o.includes("Kanada"))).toBe(c.answer);
	},
	"e5-america:t3": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => OUTSIDE_LOWER_48.has(seg));
		expect(wrong).toEqual(tap.answers);
	},
	// e5-mediation
	"e5-mediation:t1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const hour24 = Number(/(\d+)\s+Uhr/.exec(q)?.[1]);
		expect(q).toContain("geschlossen");
		const hour12 = `${hour24 - 12} pm`;
		expect(
			onlyOption(c, (o) => o.includes("closes") && o.includes(hour12)),
		).toBe(c.answer);
	},
	// e5-writing
	"e5-writing:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bi\b/.test(seg) || /^Yesterday \w+ go\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-writing:t4": (task) => {
		const c = task as ChoiceTask;
		// Valid sentence: singular subject takes 3rd-person -s ("plays") and no capitalised common noun mid-sentence.
		expect(
			onlyOption(c, (o) => /\bsister plays\b/.test(o) && !/\bSister\b/.test(o)),
		).toBe(c.answer);
	},
	// e5-sounds
	"e5-sounds:t2": (task) => {
		const tap = task as TapTask;
		const targetWord = /wie ([a-z]+)\?/i.exec(clean(tap.question))?.[1] ?? "";
		const targetSound = VOWEL_SOUNDS[targetWord];
		expect(targetSound).toBe("ʌ");
		const hits = matchingIndices(tap, (seg) => VOWEL_SOUNDS[seg] === targetSound);
		expect(hits).toEqual(tap.answers);
	},
	"e5-sounds:b1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("/θ/");
		expect(
			onlyOption(c, (o) =>
				o.split(" – ").every((word) => TH_SOUNDS[word] === "θ"),
			),
		).toBe(c.answer);
	},
	// e5-learning
	"e5-learning:t2": (task) => {
		const tap = task as TapTask;
		const intruders = matchingIndices(tap, (seg) => !CLOTHES_FIELD.has(seg));
		expect(intruders).toEqual(tap.answers);
	},
	// e5-rhyme
	"e5-rhyme:t3": (task) => {
		const t = task as TypeTask;
		const m = /([A-Z][a-z]+) reimt sich auf ([a-z]+).*mit ([a-z])\b/.exec(
			clean(t.question),
		);
		expect(m).not.toBeNull();
		const [, w1, w2, initial] = m!;
		expect(RHYME_AIR.has(w1.toLowerCase()) && RHYME_AIR.has(w2.toLowerCase())).toBe(true);
		const candidate = [...RHYME_AIR].find((w) => w.startsWith(initial));
		expect(candidate).toBe("chair");
		expect(solves(t, candidate!)).toBe(true);
		expect(solves(t, "table")).toBe(false);
	},
};

/* ---------- 2. Hand-verified pragmatic, semantic & sentence-choice tasks (38 of 80) ---------- */

const HAND_CHECKED: Record<string, string | number[]> = {
	"e5-hello:b1": [1, 2],
	"e5-hello:t4": "~zwei Freunde",
	"e5-classroom:b1": "Sorry, I don’t understand. Can you say that again, please?",
	"e5-classroom:b2": [1, 2],
	"e5-family:t1": "This is Tom and his sister.",
	"e5-to-be:b1": "Yes, we are.",
	"e5-have-got:t1": "His sister hasn’t got a dog.",
	"e5-home:b1": "Are there any pictures in the living room?",
	"e5-pets:t1": "~auf deinen Hund aufpassen",
	"e5-pets:t4": "There are ten fish.",
	"e5-articles:b2": "The bag is old, and the books are new.",
	"e5-pronouns:t1": "them",
	"e5-demonstratives:b1": "Those … This",
	"e5-some-any:b1": "There isn’t anything in the box, and there is nobody in the kitchen.",
	"e5-word-order:t1": "On Saturday we visit Grandma.",
	"e5-questions:t4": "Whose bike is this?",
	"e5-clauses:t1": "Anna goes to bed because she is tired.",
	"e5-awareness:t1": "You are lucky!",
	"e5-awareness:b1": [1, 3],
	"e5-progressive:b1": "~Mia liest gerade und spielt heute keinen Fußball.",
	"e5-modals:t1": "~Du musst nicht warten.",
	"e5-like:t1": "I’d like you to help me.",
	"e5-like:t4": "I’d like to have some tea, please.",
	"e5-past:t1": "Did you see the dog yesterday?",
	"e5-school:t1": "~Sie nennt ihren englischen Jahrgang.",
	"e5-food:b1": "How much are the apples?",
	"e5-food:b2": "~das Abendessen",
	"e5-routine:t1": "My brother is sometimes loud.",
	"e5-routine:t4": "~Vor neun ist das Kind wach.",
	"e5-festivals:b2": "We don’t celebrate Bonfire Night in Germany, but it sounds nice.",
	"e5-london:b1": "No, it’s a historic castle. Big Ben is the bell in the clock tower.",
	"e5-listening:b1": "~ein Teich",
	"e5-listening:b2": "~Thema: ein Hund; Detail: Er ist traurig.",
	"e5-reading:t1": "~Es regnet in Wales.",
	"e5-reading:b1": "~Ben hat das Sandwich verloren, und Lucy schreibt.",
	"e5-mediation:t4": "~Nimm Badesachen mit. Essen brauchst du nicht.",
	"e5-learning:t1": "~ein Bäcker",
	"e5-rhyme:t4": "~Ich frage mich so sehr, was du bist.",
};

/** Exact kept (t1..t4) vs newly written (b1/b2) bonus IDs per lesson. */
const KEPT_COUNT = 43;
const NEW_COUNT = 37;

describe("bonus tasks: quality rules and independent verification", () => {
	it("gives every lesson exactly two bonus tasks without tips and pins kept vs new IDs", () => {
		expect(STUDIO).toHaveLength(40);
		expect(allBonus).toHaveLength(40 * BONUS_TASKS);
		let kept = 0;
		let rewritten = 0;
		for (const { lesson, task } of allBonus) {
			expect(task.tip, `${lesson.id}:${task.id} must have no tip`).toBeUndefined();
			expect(task.id).toMatch(/^(t[1-4]|b[12])$/);
			if (task.id.startsWith("t")) kept++;
			else rewritten++;
		}
		expect(kept).toBe(KEPT_COUNT);
		expect(rewritten).toBe(NEW_COUNT);
	});

	it("never offers a two-button guess, gives real hints and complete explanations", () => {
		for (const { key, lesson, task } of allBonus) {
			const req = requiredTasks(lesson);
			// Must differ from required tasks in id and question.
			for (const r of req) {
				expect(task.id, key).not.toBe(r.id);
				expect(normalise(clean(task.question)), key).not.toBe(
					normalise(clean(r.question)),
				);
			}
			expect(clean(task.explain).length, `${key} explain`).toBeGreaterThan(15);
			if (task.kind === "choice") {
				expect(task.wrong.length, `${key} needs >= 3 choices`).toBeGreaterThanOrEqual(2);
				expect(task.hints, `${key} hints`).toHaveLength(task.wrong.length);
				const allOpts = [task.answer, ...task.wrong].map(clean);
				expect(new Set(allOpts).size, `${key} unique options`).toBe(allOpts.length);
				for (const hint of task.hints ?? []) {
					expect(clean(hint).length, `${key} hint length`).toBeGreaterThan(10);
					expect(clean(hint), `${key} hint != explain`).not.toBe(clean(task.explain));
				}
			} else if (task.kind === "tap") {
				expect(task.segments.length, `${key} segments`).toBeGreaterThanOrEqual(3);
				expect(task.answers.length, `${key} answers`).toBeGreaterThanOrEqual(1);
				expect(task.answers.length, `${key} not all segments`).toBeLessThan(task.segments.length);
				expect(new Set(task.answers).size, `${key} unique answers`).toBe(task.answers.length);
				for (const i of task.answers) {
					expect(i).toBeGreaterThanOrEqual(0);
					expect(i).toBeLessThan(task.segments.length);
				}
			} else {
				// Typed bonus must not repeat the exact primary answer of a required typed task.
				for (const r of req)
					if (r.kind === "type")
						expect(normalise(task.answers[0]), key).not.toBe(normalise(r.answers[0]));
				expect(
					clean(task.explain).toLowerCase(),
					`${key} explain should mention answer`,
				).toContain(clean(task.answers[0]).toLowerCase());
			}
		}
	});

	it("verifies every single bonus task once by rule/calculation or hand-checked table", () => {
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		// Disjoint and complete coverage of all 80 bonus tasks.
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			allBonus.map((b) => b.key).sort(),
		);
		expect(ruleKeys).toHaveLength(42);
		expect(handKeys).toHaveLength(38);
	});

	it.each(allBonus.filter((b) => b.key in RULE_CHECKED))(
		"independently verifies by rule: $key",
		({ key, task }) => {
			RULE_CHECKED[key](task);
		},
	);

	it.each(allBonus.filter((b) => b.key in HAND_CHECKED))(
		"matches hand-checked answer: $key",
		({ key, task }) => {
			const expected = HAND_CHECKED[key];
			if (task.kind === "choice") expect(task.answer).toBe(expected);
			else if (task.kind === "tap") expect(task.answers).toEqual(expected);
			else expect(task.answers).toContain(expected);
		},
	);
});

describe("legacy progress protection (all rules of Punkt 5)", () => {
	// One lesson of each migration pattern:
	// - both kept: e5-numbers (t1, t4)
	// - one kept, one new: e5-hello (b1, t4)
	// - both new: e5-classroom (b1, b2)
	const bothKept = findLesson("e5-numbers")!;
	const oneKept = findLesson("e5-hello")!;
	const bothNew = findLesson("e5-classroom")!;

	it("keeps every task solved on former level 1 counting", () => {
		const old = {
			...freshProgress(),
			level: 1,
			quizDone: [bothKept.id],
			solved: [solvedKey(bothKept.id, 1, "short-0")],
		};
		const p = parseProgress(JSON.stringify(old));
		expect(pageSolved(p, bothKept, 0)).toBe(true);
		expect(pageSolved(p, bothKept, 1)).toBe(true);
		expect(pageSolved(p, bothKept, 2)).toBe(false);
		expect(tasksSolved(p, bothKept)).toBe(false);
	});

	it("keeps every kept level 2 task counting and never credits a rewritten bonus id", () => {
		const old = {
			...freshProgress(),
			level: 2,
			solved: [
				solvedKey(oneKept.id, 2, "t1"), // retired (replaced by b1)
				solvedKey(oneKept.id, 2, "t4"), // kept as bonus index 1
			],
		};
		const p = parseProgress(JSON.stringify(old));
		const [pBonus0, pBonus1] = bonusPages(oneKept);
		expect(pageSolved(p, oneKept, pBonus0)).toBe(false); // b1 is new
		expect(pageSolved(p, oneKept, pBonus1)).toBe(true); // t4 kept
		expect(bonusSolved(p, oneKept)).toBe(false);
		expect(tasksSolved(p, oneKept)).toBe(false);
	});

	it.each([bothKept, oneKept, bothNew])(
		"keeps a finished lesson finished with all three stars when only former level 2 was solved: $id",
		(lesson) => {
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: LEGACY_LEVEL2_IDS.map((tid) => solvedKey(lesson.id, 2, tid)),
			};
			const p = parseProgress(JSON.stringify(old));
			expect(p.solved).toContain(solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY));
			expect(tasksSolved(p, lesson)).toBe(true);
			expect(bonusSolved(p, lesson)).toBe(true);
			expect(starsOf(p, lesson)).toEqual([true, true, true]);
			expect(isComplete(p, lesson.id)).toBe(true);
			expect(completion(p).completed).toBe(1);
			// Newly written bonus IDs are never falsely credited from old answers.
			for (const page of bonusPages(lesson)) {
				const task = practiceTasks(lesson)[page];
				if (task.id.startsWith("b")) expect(pageSolved(p, lesson, page)).toBe(false);
			}
			// Reloading preserves the migrated legacy marker and all three stars.
			const reloaded = parseProgress(JSON.stringify(p));
			expect(tasksSolved(reloaded, lesson)).toBe(true);
			expect(bonusSolved(reloaded, lesson)).toBe(true);
			expect(starsOf(reloaded, lesson)).toEqual([true, true, true]);
			expect(isComplete(reloaded, lesson.id)).toBe(true);
		},
	);

	it.each([bothKept, oneKept, bothNew])(
		"never lets a new bonus answer complete a half-done former level 2: $id",
		(lesson) => {
			// All 14 non-empty proper subsets of {t1, t2, t3, t4}.
			const subsets: string[][] = [];
			for (let mask = 1; mask < 15; mask++)
				subsets.push(LEGACY_LEVEL2_IDS.filter((_, i) => (mask & (1 << i)) !== 0));
			expect(subsets).toHaveLength(14);
			for (const subset of subsets) {
				const old = {
					...freshProgress(),
					level: 2,
					goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
					solved: subset.map((tid) => solvedKey(lesson.id, 2, tid)),
				};
				const p = parseProgress(JSON.stringify(old));
				expect(tasksSolved(p, lesson)).toBe(false);
				expect(isComplete(p, lesson.id)).toBe(false);
				// Solve BOTH bonus tasks now — required tasks and lesson must remain open!
				for (const page of bonusPages(lesson)) recordTask(p, lesson, page);
				expect(bonusSolved(p, lesson)).toBe(true);
				expect(tasksSolved(p, lesson)).toBe(false);
				expect(isComplete(p, lesson.id)).toBe(false);
				expect(starsOf(p, lesson)).toEqual([true, false, true]);
				expect(completion(p).completed).toBe(0);
				// Reloading after solving bonus tasks must still not complete the lesson!
				const reloaded = parseProgress(JSON.stringify(p));
				expect(tasksSolved(reloaded, lesson)).toBe(false);
				expect(isComplete(reloaded, lesson.id)).toBe(false);
			}
		},
	);

	it("keeps writing lessons finished with all three stars when only former level 2 writing was confirmed", () => {
		for (const id of ["e5-mediation", "e5-writing"]) {
			const lesson = findLesson(id)!;
			const key2 = writingKey(id, 2);
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${id}:${g}`),
				solved: LEGACY_LEVEL2_IDS.map((tid) => solvedKey(id, 2, tid)),
				drafts: { [key2]: lesson.tasks[2].model },
				writingDone: [key2],
			};
			const p = parseProgress(JSON.stringify(old));
			expect(isComplete(p, id)).toBe(true);
			expect(starsOf(p, lesson)).toEqual([true, true, true]);
			expect(p.drafts[key2]).toBe(lesson.tasks[2].model);
		}
	});

	it("opens legacy &level=1 and &level=2 links cleanly without preserving level", () => {
		for (const lesson of LESSONS) {
			for (const level of [1, 2]) {
				expect(parseTrainingDeepLink(`#lesson=${lesson.id}&level=${level}`)).toEqual({
					lessonId: lesson.id,
				});
				expect(
					parseTrainingDeepLink("", `?lesson=${lesson.id}&level=${level}`),
				).toEqual({ lessonId: lesson.id });
			}
		}
	});

	it("keeps practice pages aligned with required and bonus helpers", () => {
		for (const lesson of LESSONS) {
			expect(requiredPages(lesson)).toEqual([0, 1, 2]);
			expect(bonusPages(lesson)).toEqual([3, 4]);
			expect(practiceTasks(lesson)).toHaveLength(5);
			expect(requiredPages(lesson).every((p) => !isBonus(lesson, p))).toBe(true);
			expect(bonusPages(lesson).every((p) => isBonus(lesson, p))).toBe(true);
		}
	});
});
