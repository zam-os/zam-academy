import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { normalise } from "../src/practice";
import {
	completion,
	freshProgress,
	isComplete,
	mergeProgress,
	parseProgress,
	recordTask,
	setPartnerListening,
	writingKey,
} from "../src/storage/progress";
import { STUDIO } from "../src/studio/content";
import { solves } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	BONUS_TASKS,
	bonusKey,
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

const clean = (text: string): string => plain(text).replace(/^~/, "").trim();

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
function matchingIndices(
	task: TapTask,
	fits: (segment: string, i: number) => boolean,
): number[] {
	return task.segments.flatMap((segment, i) => (fits(clean(segment), i) ? [i] : []));
}

/* ---------- 1. Independent rule, calculation & material checks (52 of 72) ---------- */

const CITY_COUNTRY: Record<string, string> = {
	Sydney: "Australia",
	Tokyo: "Japan",
	London: "Great Britain",
};
const DE_TO_EN_TRANSPORT: Record<string, string> = {
	Zug: "train",
	Bus: "bus",
	Rad: "bike",
	Auto: "car",
};
const STATE_OF_CITY: Record<string, string> = {
	Belfast: "the United Kingdom",
	London: "the United Kingdom",
	Edinburgh: "the United Kingdom",
	Cardiff: "the United Kingdom",
	Dublin: "the Republic of Ireland",
};
const ISLAND_OF_COUNTRY: Record<string, "Great Britain" | "Ireland"> = {
	England: "Great Britain",
	Scotland: "Great Britain",
	Wales: "Great Britain",
	"Northern Ireland": "Ireland",
	"Republic of Ireland": "Ireland",
};
const PLURALS = new Set(["stories", "children", "women", "men", "mice"]);
const VOWEL_SOUND: Record<string, "i:" | "e"> = {
	tree: "i:", meal: "i:", green: "i:", sheep: "i:",
	pen: "e", friend: "e", bed: "e",
};
const UNCOUNTABLE = new Set(["food", "water", "milk", "bread", "fruit", "money"]);
const COUNTABLE_PLURAL = new Set(["apples", "books", "tickets", "tomatoes", "eggs"]);
const EN_HOURS: Record<string, number> = {
	one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
};
const DE_HOURS: Record<number, string> = {
	1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "fünf", 6: "sechs", 7: "sieben", 8: "acht",
};
const DE_COUNTS: Record<string, number> = { einmal: 1, zweimal: 2, dreimal: 3 };
const NUMBER_WORDS_EN: Record<number, string> = { 5: "five", 15: "fifteen", 50: "fifty" };
const CORRECT_SPELLING = new Set(["drawing", "football", "music", "swimming", "rabbit"]);
const HOBBIES_FIELD = new Set(["swimming", "reading", "football", "drawing"]);
const NOUNS_NOT_VERBS = new Set(["football", "music", "books", "chess"]);
const RHYME_GROUP: Record<string, string> = {
	hen: "en", Ben: "en", Tom: "om", Sue: "u:",
	green: "i:n", seen: "i:n", blue: "u:", said: "ed", say: "ei",
};
const VOWEL_START = new Set(["old", "apple", "umbrella", "hour", "egg"]);
const CONSONANT_START = new Set(["uniform", "dog", "house", "book", "table"]);
const IT_REPLACEABLE = new Set(["the lamp", "my school", "the book", "the bike"]);

type RuleCheck = (task: PracticeTask) => void;

const RULE_CHECKED: Record<string, RuleCheck> = {
	// world.ts
	"e5m-british-isles:t1": (task) => {
		const c = task as ChoiceTask;
		const city = /I live in ([A-Z][a-z]+)/.exec(clean(c.question))?.[1] ?? "";
		expect(STATE_OF_CITY[city]).toBeTruthy();
		expect(onlyOption(c, (o) => o.includes(STATE_OF_CITY[city]))).toBe(c.answer);
	},
	"e5m-british-isles:t2": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("Great Britain");
		const hits = matchingIndices(tap, (seg) => ISLAND_OF_COUNTRY[seg] === "Great Britain");
		expect(hits).toEqual(tap.answers);
	},
	"e5m-world-language:b1": (task) => {
		const tap = task as TapTask;
		const mat = findLesson("e5m-world-language")!.material;
		expect(mat).toContain("Sam from Australia");
		expect(mat).toContain("in Sydney");
		expect(mat).toContain("Kenji from Japan");
		expect(mat).toContain("in Tokyo");
		const wrong = matchingIndices(tap, (seg) => {
			const cityClaim = /^([A-Z][a-z]+) is a city in ([A-Z][a-z]+)\.$/.exec(seg);
			if (cityClaim) return CITY_COUNTRY[cityClaim[1]] !== cityClaim[2];
			return /^Only people in .+ speak English\.$/.test(seg);
		});
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-greetings-politeness:t1": (task) => {
		const c = task as ChoiceTask;
		const hour = Number(/um (\d+) Uhr/.exec(clean(c.question))?.[1]);
		expect(hour).toBeGreaterThanOrEqual(18);
		expect(clean(c.question)).toContain("triffst");
		expect(onlyOption(c, (o) => /^Good evening!/.test(o))).toBe(c.answer);
	},
	"e5m-wordbook-grammar-terms:t2": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("plural");
		const hits = matchingIndices(tap, (seg) => PLURALS.has(seg));
		expect(hits).toEqual(tap.answers);
	},
	"e5m-sounds-ipa:t1": (task) => {
		const c = task as ChoiceTask;
		const ipa = /\/([^/]+)\//.exec(clean(c.question))?.[1] ?? "";
		expect(ipa.includes("iː")).toBe(true);
		expect(onlyOption(c, (o) => o.startsWith("lang"))).toBe(c.answer);
	},
	"e5m-sounds-ipa:t2": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("/e/");
		const hits = matchingIndices(tap, (seg) => VOWEL_SOUND[seg] === "e");
		expect(hits).toEqual(tap.answers);
	},
	// everyday.ts
	"e5m-family-listening:t2": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("grandparents");
		const hits = matchingIndices(tap, (seg) => /^grand(father|mother)$/.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"e5m-pets-home-scene:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bon front of\b/.test(seg) ||
				(/\bbetween\b/.test(seg) && !/\band\b/.test(seg)),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-pets-home-scene:t2": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("Bewegung");
		const hits = matchingIndices(tap, (seg) => /\binto\b/.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"e5m-meals-daily-routine:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\b(?!get\b)[a-z]+ up at\b/i.test(seg) ||
				/\b(?!do\b)[a-z]+ (?:my|your|his|her|our|their) homework\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-numbers-prices:t3": (task) => {
		const tap = task as TapTask;
		const budgetPence = Number(/£(\d+)/.exec(clean(tap.question))?.[1]) * 100;
		expect(budgetPence).toBe(1000);
		const pricePence = (seg: string): number => {
			const pounds = /£(\d+)/.exec(seg);
			if (pounds) return Number(pounds[1]) * 100;
			const pence = /(\d+)\s*p\b/.exec(seg);
			return pence ? Number(pence[1]) : Number.POSITIVE_INFINITY;
		};
		const hits = matchingIndices(tap, (seg) => pricePence(seg) <= budgetPence);
		expect(hits).toEqual(tap.answers);
	},
	"e5m-numbers-prices:t4": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const cost = Number(/\((\d+)\s*p\)/.exec(q)?.[1]);
		const paid = Number(/£(\d+)/.exec(q)?.[1]) * 100;
		const change = paid - cost;
		expect(NUMBER_WORDS_EN[change]).toBeTruthy();
		expect(onlyOption(c, (o) => o === `${NUMBER_WORDS_EN[change]} pence`)).toBe(
			c.answer,
		);
	},
	"e5m-shopping-quantities:t2": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("much");
		const hits = matchingIndices(tap, (seg) => UNCOUNTABLE.has(seg));
		expect(hits).toEqual(tap.answers);
	},
	"e5m-shopping-quantities:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => {
			for (const [, q, noun] of seg.matchAll(/\b(much|many)\s+([a-z]+)/gi)) {
				if (q.toLowerCase() === "many" && UNCOUNTABLE.has(noun.toLowerCase()))
					return true;
				if (q.toLowerCase() === "much" && COUNTABLE_PLURAL.has(noun.toLowerCase()))
					return true;
			}
			return false;
		});
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-some-any-no-this-that:t2": (task) => {
		const t = task as TypeTask;
		expect(clean(t.question)).toContain("isn’t any");
		expect(solves(t, "no")).toBe(true);
		expect(solves(t, "any")).toBe(false);
	},
	// school.ts
	"e5m-timetable-clock:t1": (task) => {
		const c = task as ChoiceTask;
		const hWord = /half past ([a-z]+)/i.exec(clean(c.question))?.[1]?.toLowerCase() ?? "";
		const nextHour = EN_HOURS[hWord] + 1;
		expect(DE_HOURS[nextHour]).toBeTruthy();
		expect(onlyOption(c, (o) => o === `um halb ${DE_HOURS[nextHour]}`)).toBe(
			c.answer,
		);
	},
	"e5m-timetable-clock:t4": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const targetH = EN_HOURS[/quarter to ([a-z]+)/i.exec(q)?.[1]?.toLowerCase() ?? ""];
		const nowM = /(\d+):(\d+)/.exec(q)!;
		const targetMins = (targetH - 1) * 60 + 45;
		const nowMins = Number(nowM[1]) * 60 + Number(nowM[2]);
		const diff = targetMins - nowMins;
		expect(diff).toBeGreaterThan(0);
		expect(onlyOption(c, (o) => o === `${diff} Minuten`)).toBe(c.answer);
	},
	"e5m-way-to-school:t1": (task) => {
		const c = task as ChoiceTask;
		const deTransport = /mit dem ([A-Z][a-zäöüß]+)/.exec(clean(c.question))?.[1] ?? "";
		const enTransport = DE_TO_EN_TRANSPORT[deTransport];
		expect(enTransport).toBeTruthy();
		const re = new RegExp(`\\bby ${enTransport}\\.$`);
		expect(onlyOption(c, (o) => re.test(o))).toBe(c.answer);
	},
	"e5m-personal-profile:t2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => !CORRECT_SPELLING.has(seg));
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-wordwebs-flashcards:t2": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => !HOBBIES_FIELD.has(seg));
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-reading-listening-skills:t2": (task) => {
		const tap = task as TapTask;
		const hits = matchingIndices(
			tap,
			(seg) =>
				/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)$/.test(seg) ||
				/^\d+\s*[ap]\.m\.$/.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	"e5m-reading-listening-skills:t3": (task) => {
		const t = task as TypeTask;
		const pm = /(\d+)\s*p\.m\./.exec(clean(t.question))?.[1];
		expect(pm).toBeTruthy();
		const h24 = Number(pm) + 12;
		expect(solves(t, String(h24))).toBe(true);
		expect(solves(t, pm!)).toBe(false);
	},
	// leisure.ts
	"e5m-hobbies-gerund:t2": (task) => {
		const c = task as ChoiceTask;
		// 3rd-person singular subject + -s verb + -ing gerund.
		expect(
			onlyOption(c, (o) => /^(He|She) dislikes [a-z]+ing\b/.test(o)),
		).toBe(c.answer);
	},
	"e5m-hobbies-gerund:t4": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => {
				const after = /^I like ([a-z]+)\.$/.exec(o)?.[1] ?? "";
				return NOUNS_NOT_VERBS.has(after);
			}),
		).toBe(c.answer);
	},
	"e5m-wishes-reasons:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bwants to [a-z]+s\b/.test(seg) ||
				/\bbecause (?:I|you|he|she|it|we|they) (?!am|is|are|have|has)[a-z ]+ (?:has|have|is|am|are)\.$/.test(
					seg,
				),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-festivals-traditions:t1": (task) => {
		const c = task as ChoiceTask;
		const month =
			/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/.exec(
				clean(c.question),
			)?.[1] ?? "";
		expect(month).toBeTruthy();
		const takeaway = findLesson("e5m-festivals-traditions")!.takeaway;
		expect(
			onlyOption(c, (o) => new RegExp(`${o} \\([^)]*${month}\\b`).test(takeaway)),
		).toBe(c.answer);
	},
	"e5m-invitations-letters:t1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const present: Record<string, RegExp> = {
			"der Tag": /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/,
			"die Uhrzeit": /\b\d+(?::\d+)?\s*[ap]\.m\./,
			"der Ort": /\b(Road|Street|Lane|Park|House|at \d+\s+[A-Z])\b/,
		};
		expect(
			onlyOption(c, (o) => Boolean(present[o]) && !present[o].test(q)),
		).toBe(c.answer);
	},
	"e5m-mediation-messages:t3": (task) => {
		const t = task as TypeTask;
		const q = clean(t.question);
		const mult = DE_COUNTS[/\b(einmal|zweimal|dreimal)\b/.exec(q)?.[1] ?? ""];
		const unit = Number(/£(\d+)/.exec(q)?.[1]);
		const total = mult * unit;
		expect(total).toBeGreaterThan(0);
		expect(solves(t, String(total))).toBe(true);
		expect(solves(t, String(total + 1))).toBe(false);
	},
	"e5m-riddles-rhymes-stories:t1": (task) => {
		const c = task as ChoiceTask;
		const endWord = /little ([a-z]+)\./.exec(clean(c.question))?.[1] ?? "";
		const group = RHYME_GROUP[endWord];
		expect(group).toBeTruthy();
		expect(onlyOption(c, (o) => RHYME_GROUP[o] === group)).toBe(c.answer);
	},
	"e5m-riddles-rhymes-stories:t2": (task) => {
		const tap = task as TapTask;
		const counts = new Map<string, number[]>();
		tap.segments.forEach((seg, i) => {
			const g = RHYME_GROUP[seg];
			if (g) counts.set(g, [...(counts.get(g) ?? []), i]);
		});
		const pairs = [...counts.values()].filter((idxs) => idxs.length === 2);
		expect(pairs).toHaveLength(1);
		expect(pairs[0]).toEqual(tap.answers);
	},
	// grammar1.ts
	"e5m-articles-plurals:t1": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => {
				const m = /^(a|an)\s+([a-z]+)/i.exec(o);
				if (!m) return false;
				return m[1] === "an"
					? VOWEL_START.has(m[2])
					: CONSONANT_START.has(m[2]);
			}),
		).toBe(c.answer);
	},
	"e5m-articles-plurals:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\b[a-z]+chs\b/.test(seg) || /\b[a-z]+[^aeiou]ys\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-irregular-plurals:t4": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => {
				const m = /^The ([a-z]+) (is|are)\b/.exec(o);
				return Boolean(m && UNCOUNTABLE.has(m[1]) && m[2] === "is");
			}),
		).toBe(c.answer);
	},
	"e5m-subject-pronouns:t1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toMatch(/are my [a-z]+s\?/);
		expect(onlyOption(c, (o) => /^They are\b/.test(o))).toBe(c.answer);
	},
	"e5m-subject-pronouns:t3": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("it");
		const hits = matchingIndices(tap, (seg) => IT_REPLACEABLE.has(seg));
		expect(hits).toEqual(tap.answers);
	},
	"e5m-possessives-genitive:t1": (task) => {
		const c = task as ChoiceTask;
		const gen = /([a-z]+(?:’s|s’))/i.exec(clean(c.question))?.[1] ?? "";
		expect(gen.endsWith("s’")).toBe(true);
		expect(onlyOption(c, (o) => o.includes("zwei"))).toBe(c.answer);
	},
	"e5m-possessives-genitive:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bIts (?:very|so|really|not|a|an)\b/.test(seg) ||
				/\b(childrens|womens|mens)’/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-to-be:t1": (task) => {
		const c = task as ChoiceTask;
		const m = /([A-Z][a-z]+) (am|is|are) (.+?)\./.exec(clean(c.question));
		expect(m).not.toBeNull();
		const [, subj, be, rest] = m!;
		const expected = `${be[0].toUpperCase()}${be.slice(1)} ${subj.toLowerCase()} ${rest}?`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	"e5m-to-be:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\band I am\b/.test(seg) ||
				/\bYes, (?:I’m|you’re|he’s|she’s|it’s|we’re|they’re)\.$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-have-got:t1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toMatch(/^Has your [a-z]+ got\b/);
		expect(
			onlyOption(c, (o) =>
				/^(?:Yes, (?:he|she|it) has|No, (?:he|she|it) hasn’t)\.$/.test(o),
			),
		).toBe(c.answer);
	},
	"e5m-have-got:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bThe [a-z ]+[^s] have got\b/.test(seg) ||
				/\b(?:Yes|No), \w+ (?:have|has|haven’t|hasn’t) got\.$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// grammar2.ts
	"e5m-simple-present-statements:t1": (task) => {
		const c = task as ChoiceTask;
		const adv = /\*([a-z]+)\*/.exec(task.question)?.[1] ?? "";
		expect(adv).toBeTruthy();
		expect(
			onlyOption(c, (o) => {
				const words = o.replace(/\.$/, "").split(/\s+/);
				return /^(am|is|are)$/i.test(words[1] ?? "") && words[2] === adv;
			}),
		).toBe(c.answer);
	},
	"e5m-simple-present-statements:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => {
			if (/\b(never|always|often|sometimes) (am|is|are)\b/.test(seg)) return true;
			const m =
				/^(?:My (?:dad|mum|brother|sister)|[A-Z][a-z]+) (?:(?:always|often|sometimes|never) )?([a-z]+)\b/.exec(
					seg,
				);
			return Boolean(
				m && !/^(am|is|are|have|has)$/.test(m[1]) && !m[1].endsWith("s"),
			);
		});
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-simple-present-do-does:t1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toMatch(/^Do your [a-z]+s\b/);
		expect(
			onlyOption(c, (o) => /^(?:Yes, they do|No, they don’t)\.$/.test(o)),
		).toBe(c.answer);
	},
	"e5m-simple-present-do-does:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/^Do your [a-z]+(?<!s) /.test(seg) || /\bdoesn’t [a-z]+s\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-wh-questions:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bdoes your [a-z]+ [a-z]+s\?/.test(seg) ||
				/^What (?!is|are|do|does|did)[a-z]+ your\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-imperatives:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /^Not [a-z]+\b/.test(seg) || /\bdon’t [a-z]+s\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5m-simple-past-was-were-ed:t2": (task) => {
		const t = task as TypeTask;
		const verb = /\*([a-z]+)\*/.exec(task.question)?.[1] ?? "";
		expect(verb.endsWith("y")).toBe(true);
		const expected = `${verb.slice(0, -1)}ied`;
		expect(solves(t, expected)).toBe(true);
		expect(solves(t, `${verb}ed`)).toBe(false);
	},
	"e5m-simple-past-was-were-ed:t3": (task) => {
		const tap = task as TapTask;
		const hits = matchingIndices(tap, (seg) => /\b(yesterday|last|ago)\b/i.test(seg));
		expect(hits).toEqual(tap.answers);
	},
	"e5m-simple-past-did-svo:t2": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toMatch(/^Did [A-Z][a-z]+ /);
		expect(
			onlyOption(c, (o) =>
				/^(?:Yes, (?:I|you|he|she|it|we|they) did|No, (?:I|you|he|she|it|we|they) didn’t)\.$/.test(
					o,
				),
			),
		).toBe(c.answer);
	},
	"e5m-simple-past-did-svo:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bdidn’t (saw|went|ate|had|came)\b/.test(seg) ||
				/\b(ate|saw|had) yesterday [a-z]+/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
};

/* ---------- 2. Hand-verified pragmatic, semantic & lexical tasks (20 of 72) ---------- */

const HAND_CHECKED: Record<string, string | number[]> = {
	"e5m-world-language:t4": "~Österreich",
	"e5m-classroom-phrases:b1": "What does ‘ruler’ mean?",
	"e5m-classroom-phrases:t2": [1, 3],
	"e5m-greetings-politeness:b1": [0, 2],
	"e5m-wordbook-grammar-terms:t1": "~der Spaziergang",
	"e5m-family-listening:t1": "my aunt",
	"e5m-meals-daily-routine:t1": "We have a hot lunch, but Sophie has a hot dinner.",
	"e5m-some-any-no-this-that:b1": "Would you like some tea?",
	"e5m-school-day-listening:t1": "~Ruhig bleiben und auf das nächste bekannte Wort achten.",
	"e5m-school-day-listening:t2": [0, 2],
	"e5m-way-to-school:t3": "~Fahrt langsam, hier gehen Kinder über die Straße.",
	"e5m-personal-profile:t1": "~deinen Nachnamen",
	"e5m-wordwebs-flashcards:b1": "~vorn das englische Wort, hinten die deutsche Bedeutung und ein Beispielsatz",
	"e5m-wishes-reasons:t1": "I’d like an ice cream, please.",
	"e5m-festivals-traditions:t2": [1],
	"e5m-invitations-letters:t4": "~bis Donnerstag antworten",
	"e5m-mediation-messages:t1": "~Montags ist das Museum zu, Oma.",
	"e5m-irregular-plurals:t2": "~für Frauen, mehrere",
	"e5m-wh-questions:t2": "When",
	"e5m-imperatives:t1": "Don’t touch it!",
};

/** Exact kept (t1..t4) vs newly written (b1) bonus IDs across all 36 lessons. */
const KEPT_COUNT = 54;
const NEW_COUNT = 18;

describe("bonus tasks: quality rules and independent verification", () => {
	it("gives every lesson exactly two bonus tasks without tips and pins kept vs new IDs", () => {
		expect(STUDIO).toHaveLength(36);
		expect(allBonus).toHaveLength(36 * BONUS_TASKS);
		let kept = 0;
		let rewritten = 0;
		for (const { lesson, task } of allBonus) {
			expect(task.tip, `${lesson.id}:${task.id} must have no tip`).toBeUndefined();
			expect(task.id).toMatch(/^(t[1-4]|b[12])$/);
			if (task.id.startsWith("t")) {
				expect(LEGACY_LEVEL2_IDS[lesson.id]).toContain(task.id);
				kept++;
			} else rewritten++;
		}
		expect(kept).toBe(KEPT_COUNT);
		expect(rewritten).toBe(NEW_COUNT);
	});

	it("pins all 131 v0.1 level 2 transfer IDs across all 36 lessons", () => {
		expect(Object.keys(LEGACY_LEVEL2_IDS).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
		const total = Object.values(LEGACY_LEVEL2_IDS).reduce(
			(sum, ids) => sum + ids.length,
			0,
		);
		expect(total).toBe(131);
	});

	it("never offers a two-button guess, gives real hints and complete explanations", () => {
		for (const { key, lesson, task } of allBonus) {
			const req = requiredTasks(lesson);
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

	it("varies target index pairs across new b1 tap tasks (no predictable clicking pattern)", () => {
		const counts = new Map<string, number>();
		const newTaps = allBonus.filter(
			({ task }) => task.id.startsWith("b") && task.kind === "tap",
		);
		expect(newTaps).toHaveLength(15);
		for (const { task } of newTaps) {
			const pair = (task as TapTask).answers.join(",");
			counts.set(pair, (counts.get(pair) ?? 0) + 1);
		}
		for (const [pair, n] of counts)
			expect(n, `answer pair [${pair}] repeated too often`).toBeLessThanOrEqual(3);
	});

	it("verifies every single bonus task once by rule/calculation or hand-checked table", () => {
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			allBonus.map((b) => b.key).sort(),
		);
		expect(ruleKeys).toHaveLength(52);
		expect(handKeys).toHaveLength(20);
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

describe("legacy progress protection (AGENTS.md section 3)", () => {
	// Representative lessons across 3-task and 4-task v0.1 schemas + kept/new mixes:
	// - 4-task both-kept: e5m-british-isles (t1..t4 -> t1, t2)
	// - 4-task one-kept-one-new (b1 at index 1): e5m-to-be (t1..t4 -> t1, b1)
	// - 4-task one-kept-one-new (b1 at index 0): e5m-world-language (t1..t4 -> b1, t4)
	// - 3-task both-kept: e5m-riddles-rhymes-stories (t1..t3 -> t1, t2)
	// - 3-task one-kept-one-new: e5m-have-got (t1..t3 -> t1, b1)
	const samples = [
		findLesson("e5m-british-isles")!,
		findLesson("e5m-to-be")!,
		findLesson("e5m-world-language")!,
		findLesson("e5m-riddles-rhymes-stories")!,
		findLesson("e5m-have-got")!,
	];

	it("keeps every task solved on former level 1 counting", () => {
		const lesson = samples[0];
		const old = {
			...freshProgress(),
			level: 1,
			quizDone: [lesson.id],
			solved: [solvedKey(lesson.id, 1, "short-0")],
		};
		const p = parseProgress(JSON.stringify(old));
		expect(pageSolved(p, lesson, 0)).toBe(true);
		expect(pageSolved(p, lesson, 1)).toBe(true);
		expect(pageSolved(p, lesson, 2)).toBe(false);
		expect(tasksSolved(p, lesson)).toBe(false);
	});

	it("keeps every kept level 2 task counting and never credits a rewritten bonus id", () => {
		const lesson = samples[1]; // e5m-to-be: t1 kept, b1 new
		const old = {
			...freshProgress(),
			level: 2,
			solved: [
				solvedKey(lesson.id, 2, "t1"), // kept as bonus index 0
				solvedKey(lesson.id, 2, "t2"), // retired
			],
		};
		const p = parseProgress(JSON.stringify(old));
		const [pBonus0, pBonus1] = bonusPages(lesson);
		expect(pageSolved(p, lesson, pBonus0)).toBe(true);
		expect(pageSolved(p, lesson, pBonus1)).toBe(false);
		expect(bonusSolved(p, lesson)).toBe(false);
		expect(tasksSolved(p, lesson)).toBe(false);
	});

	it.each(samples)(
		"keeps a finished lesson finished with all three stars when only former level 2 was solved: $id",
		(lesson) => {
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: LEGACY_LEVEL2_IDS[lesson.id].map((tid) =>
					solvedKey(lesson.id, 2, tid),
				),
			};
			const p = parseProgress(JSON.stringify(old));
			expect(p.solved).toContain(solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY));
			expect(tasksSolved(p, lesson)).toBe(true);
			expect(bonusSolved(p, lesson)).toBe(true);
			expect(starsOf(p, lesson)).toEqual([true, true, true]);
			expect(isComplete(p, lesson.id)).toBe(true);
			expect(completion(p).completed).toBe(1);
			for (const page of bonusPages(lesson)) {
				const task = practiceTasks(lesson)[page];
				if (task.id.startsWith("b")) expect(pageSolved(p, lesson, page)).toBe(false);
			}
			const reloaded = parseProgress(JSON.stringify(p));
			expect(tasksSolved(reloaded, lesson)).toBe(true);
			expect(bonusSolved(reloaded, lesson)).toBe(true);
			expect(starsOf(reloaded, lesson)).toEqual([true, true, true]);
			expect(isComplete(reloaded, lesson.id)).toBe(true);
		},
	);

	it.each(samples)(
		"never lets a new bonus answer complete any half-done former level 2: $id",
		(lesson) => {
			const oldIds = LEGACY_LEVEL2_IDS[lesson.id];
			const maxMask = (1 << oldIds.length) - 1;
			const subsets: string[][] = [];
			for (let mask = 1; mask < maxMask; mask++)
				subsets.push(oldIds.filter((_, i) => (mask & (1 << i)) !== 0));
			expect(subsets).toHaveLength(maxMask - 1);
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
				for (const page of bonusPages(lesson)) recordTask(p, lesson, page);
				expect(bonusSolved(p, lesson)).toBe(true);
				expect(tasksSolved(p, lesson)).toBe(false);
				expect(isComplete(p, lesson.id)).toBe(false);
				expect(starsOf(p, lesson)).toEqual([true, false, true]);
				expect(completion(p).completed).toBe(0);
				const reloaded = parseProgress(JSON.stringify(p));
				expect(tasksSolved(reloaded, lesson)).toBe(false);
				expect(isComplete(reloaded, lesson.id)).toBe(false);
			}
		},
	);

	it.each(samples)(
		"never turns partial legacy level 2 + bonus answers into complete across two tabs: $id",
		(lesson) => {
			const baseline = freshProgress();
			const oldIds = LEGACY_LEVEL2_IDS[lesson.id];
			const firstHalf = oldIds.slice(0, 2);
			const secondHalf = oldIds.slice(2);
			const tabA = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: firstHalf.map((tid) => solvedKey(lesson.id, 2, tid)),
			};
			const tabB = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: [] as string[],
			};
			for (const page of bonusPages(lesson)) recordTask(tabB, lesson, page);
			expect(tabB.solved.every((k) => k.startsWith(`${lesson.id}:bonus:`))).toBe(
				true,
			);
			for (const merged of [
				mergeProgress(tabA, tabB, baseline),
				mergeProgress(tabB, tabA, baseline),
				mergeProgress(
					tabA,
					{
						...tabB,
						solved: secondHalf.map((tid) => solvedKey(lesson.id, 2, tid)),
					},
					baseline,
				),
			]) {
				expect(merged.solved).not.toContain(
					solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY),
				);
				expect(tasksSolved(merged, lesson)).toBe(false);
				expect(isComplete(merged, lesson.id)).toBe(false);
				const reloaded = parseProgress(
					JSON.stringify({
						...tabA,
						solved: [...tabA.solved, ...tabB.solved],
					}),
				);
				expect(tasksSolved(reloaded, lesson)).toBe(false);
				expect(isComplete(reloaded, lesson.id)).toBe(false);
			}
			// Full legacy level 2 from one tab survives mergeProgress intact.
			const fullTab = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: oldIds.map((tid) => solvedKey(lesson.id, 2, tid)),
			};
			const kept = mergeProgress(fullTab, freshProgress(), baseline);
			expect(kept.solved).toContain(solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY));
			expect(tasksSolved(kept, lesson)).toBe(true);
			expect(bonusSolved(kept, lesson)).toBe(true);
			expect(isComplete(kept, lesson.id)).toBe(true);
			expect(
				bonusTasks(lesson)
					.filter((b) => b.id.startsWith("t"))
					.every((b) => kept.solved.includes(bonusKey(lesson.id, b.id))),
			).toBe(true);
		},
	);

	it("keeps writing lessons finished with all three stars when only former level 2 writing was confirmed", () => {
		for (const id of ["e5m-invitations-letters", "e5m-mediation-messages"]) {
			const lesson = findLesson(id)!;
			const key2 = writingKey(id, 2);
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${id}:${g}`),
				solved: LEGACY_LEVEL2_IDS[id].map((tid) => solvedKey(id, 2, tid)),
				drafts: { [key2]: lesson.tasks[2].model },
				writingDone: [key2],
			};
			const p = parseProgress(JSON.stringify(old));
			expect(isComplete(p, id)).toBe(true);
			expect(starsOf(p, lesson)).toEqual([true, true, true]);
			expect(p.drafts[key2]).toBe(lesson.tasks[2].model);
		}
	});

	it("keeps listening lessons finished with all three stars only once listening evidence is present", () => {
		for (const id of [
			"e5m-classroom-phrases",
			"e5m-sounds-ipa",
			"e5m-family-listening",
			"e5m-school-day-listening",
		]) {
			const lesson = findLesson(id)!;
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${id}:${g}`),
				solved: LEGACY_LEVEL2_IDS[id].map((tid) => solvedKey(id, 2, tid)),
			};
			const withoutListening = parseProgress(JSON.stringify(old));
			expect(starsOf(withoutListening, lesson)).toEqual([true, true, true]);
			expect(isComplete(withoutListening, id)).toBe(false);
			setPartnerListening(withoutListening, id, true);
			expect(isComplete(withoutListening, id)).toBe(true);
		}
	});

	it("opens legacy &level=1 and &level=2 links cleanly without preserving level", () => {
		for (const lesson of LESSONS) {
			for (const level of [1, 2]) {
				expect(
					parseTrainingDeepLink(`#lesson=${lesson.id}&level=${level}`),
				).toEqual({ lessonId: lesson.id });
				expect(
					parseTrainingDeepLink("", `?lesson=${lesson.id}&level=${level}`),
				).toEqual({ lessonId: lesson.id });
			}
		}
	});

	it("classifies required vs bonus pages cleanly across all 36 lessons", () => {
		for (const lesson of LESSONS) {
			expect(requiredPages(lesson)).toEqual([0, 1, 2]);
			expect(bonusPages(lesson)).toEqual([3, 4]);
			for (const p of requiredPages(lesson)) expect(isBonus(lesson, p)).toBe(false);
			for (const p of bonusPages(lesson)) expect(isBonus(lesson, p)).toBe(true);
		}
	});
});
