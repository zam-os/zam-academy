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
import { STUDIO, studioLesson } from "../src/studio/content";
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

/* ---------- 1. Independent rule, calculation & material checks (57 of 86) ---------- */

const STATE_OF_CITY: Record<string, string> = {
	Dublin: "the Republic of Ireland",
	Belfast: "the United Kingdom",
	London: "the United Kingdom",
	Edinburgh: "the United Kingdom",
	Cardiff: "the United Kingdom",
};
const CURRENCY_OF_CITY: Record<string, string> = {
	Belfast: "pounds",
	London: "pounds",
	Edinburgh: "pounds",
	Cardiff: "pounds",
	Dublin: "euros",
};
const CAPITAL_OF_COUNTRY: Record<string, string> = {
	England: "London",
	Scotland: "Edinburgh",
	Wales: "Cardiff",
	"Northern Ireland": "Belfast",
};
const NUMBER_DE: Record<string, number> = {
	ein: 1, eine: 1, zwei: 2, drei: 3, vier: 4, fünf: 5,
};
const ORDINALS_EN: Record<number, string> = {
	1: "first", 2: "second", 3: "third", 5: "fifth", 9: "ninth", 12: "twelfth",
};
const CLOCK_WORDS: Record<number, string> = {
	1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six",
	7: "seven", 8: "eight", 9: "nine", 10: "ten", 11: "eleven", 12: "twelve",
	15: "quarter", 20: "twenty", 25: "twenty-five",
};
const VOWEL_SOUND_START = new Set(["old", "apple", "egg", "hour", "orange", "umbrella"]);
const CONSONANT_SOUND_START = new Set(["house", "uniform", "euro", "dog", "book"]);
const SUBJECT_PRONOUNS = new Set(["I", "You", "He", "She", "It", "We", "They"]);
const OBJECT_PRONOUNS = new Set(["me", "you", "him", "her", "it", "us", "them"]);
const IRREGULAR_PAST_TO_BASE: Record<string, string> = {
	came: "come", went: "go", saw: "see", found: "find", ate: "eat", bought: "buy",
};
const W_OR_V: Record<string, "w" | "v"> = {
	west: "w", Wales: "w", window: "w", five: "v", village: "v", vet: "v",
};
const RHYME_GROUP: Record<string, string> = {
	bread: "ed", red: "ed", head: "ed", said: "ed",
	bead: "i:d", break: "eik",
	cat: "at", hat: "at",
	sun: "un", fun: "un",
};

type RuleCheck = (task: PracticeTask) => void;

const RULE_CHECKED: Record<string, RuleCheck> = {
	// world.ts
	"e5-hello-uk:t1": (task) => {
		const c = task as ChoiceTask;
		const city = /I live in ([A-Z][a-z]+)/.exec(clean(c.question))?.[1] ?? "";
		expect(STATE_OF_CITY[city]).toBeTruthy();
		expect(onlyOption(c, (o) => o === STATE_OF_CITY[city])).toBe(c.answer);
	},
	"e5-hello-uk:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => {
			const cap = /^([A-Z][a-z]+) is the capital of ([A-Z][a-z]+)\.$/.exec(seg);
			if (cap && CAPITAL_OF_COUNTRY[cap[2]] !== cap[1]) return true;
			if (/Great Britain has got four countries/.test(seg)) return true;
			return false;
		});
		expect(wrong).toEqual(tap.answers);
	},
	"e5-uk-ireland-map:t1": (task) => {
		const c = task as ChoiceTask;
		const city = /in ([A-Z][a-z]+) ein/.exec(clean(c.question))?.[1] ?? "";
		expect(CURRENCY_OF_CITY[city]).toBeTruthy();
		expect(onlyOption(c, (o) => o === CURRENCY_OF_CITY[city])).toBe(c.answer);
	},
	"e5-uk-ireland-map:b1": (task) => {
		const tap = task as TapTask;
		const country = /live in ([A-Z][a-z]+)\?/.exec(clean(tap.question))?.[1] ?? "";
		expect(country).toBeTruthy();
		expect(findLesson("e5-uk-ireland-map")!.material).toContain("57 million");
		const hits = matchingIndices(
			tap,
			(seg) => seg === `${country}:` || /\d+\s+million\s+people/i.test(seg),
		);
		expect(hits).toEqual(tap.answers);
	},
	"e5-dictionary-skills:t2": (task) => {
		const t = task as TypeTask;
		const words = [...task.question.matchAll(/\*([a-z]+)\*/g)].map((m) => m[1]);
		expect(words).toHaveLength(3);
		const first = [...words].sort()[0];
		expect(solves(t, first)).toBe(true);
		for (const other of words.filter((w) => w !== first))
			expect(solves(t, other)).toBe(false);
	},
	"e5-dictionary-skills:b1": (task) => {
		const tap = task as TapTask;
		const targetWord = /\*([a-z]+)\*/.exec(task.question)?.[1] ?? "";
		expect(targetWord).toBe("watch");
		expect(clean(tap.question)).toContain("Verb");
		const verbIdx = matchingIndices(
			tap,
			(seg, i) => seg === targetWord && /^(can|must|should|will|do|does|did)$/i.test(tap.segments[i - 1] ?? ""),
		);
		expect(verbIdx).toEqual(tap.answers);
	},
	// everyday.ts
	"e5-greetings-politeness:t1": (task) => {
		const c = task as ChoiceTask;
		const hour = Number(/(\d+)\.\d+\s+Uhr/.exec(clean(c.question))?.[1]);
		expect(hour).toBeGreaterThanOrEqual(18);
		expect(clean(c.question)).toContain("kommst du");
		expect(onlyOption(c, (o) => /^Good evening\b/.test(o))).toBe(c.answer);
	},
	"e5-pets-animals:t1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const pos = q.includes("vorn") ? "foreground" : "background";
		const countWord = /\b(ein|zwei|drei|vier|fünf)\b/.exec(q)?.[1] ?? "";
		const verb = NUMBER_DE[countWord] > 1 ? "there are" : "there is";
		expect(
			onlyOption(c, (o) => o.includes(pos) && o.includes(verb)),
		).toBe(c.answer);
	},
	"e5-pets-animals:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bthere is (two|three|four|five)\b/i.test(seg) ||
				/\bin the (right|left)\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-holidays-festivals:t1": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => /^on \d+(?:st|nd|rd|th) [A-Z][a-z]+$/.test(o)),
		).toBe(c.answer);
	},
	"e5-holidays-festivals:t4": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("fireworks");
		const material = findLesson("e5-holidays-festivals")!.material;
		expect(material).toMatch(/Bonfire Night[\s\S]*fireworks/);
		expect(onlyOption(c, (o) => o === "Bonfire Night")).toBe(c.answer);
	},
	"e5-food-shopping:t3": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("zwei Brote");
		expect(
			onlyOption(
				c,
				(o) => !/\bbreads\b|\bTwo bread\b/i.test(o) && /\bloaves of bread\b/i.test(o),
			),
		).toBe(c.answer);
	},
	"e5-food-shopping:b1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		expect(q).toContain("kosten");
		expect(q).toContain("Äpfel");
		expect(
			onlyOption(c, (o) => /^How much are\b/.test(o)),
		).toBe(c.answer);
	},
	"e5-clothes-shopping:t1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const plural = /\bzwei\b/.test(q);
		const near = q.includes("in der Hand");
		const expected = plural ? (near ? "these" : "those") : near ? "this" : "that";
		expect(onlyOption(c, (o) => new RegExp(`\\b${expected}\\b`).test(o))).toBe(
			c.answer,
		);
	},
	"e5-clothes-shopping:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bis (?:this|that|these|those) [a-z ]*(?:jeans|trousers|trainers)\b/i.test(seg) ||
				/\b(?:this|that) [a-z ]*(?:jeans|trousers|trainers)\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-health-illness:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bshoulds\b/i.test(seg) || /\bshould to\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-smart-consumer:t1": (task) => {
		const c = task as ChoiceTask;
		const m = /(\d+)\s*% mit dem Rad und (\d+)\s*% mit dem Bus/.exec(
			clean(c.question),
		);
		expect(m).not.toBeNull();
		const [, bike, bus] = m!;
		expect(
			onlyOption(
				c,
				(o) =>
					o.includes(`${bike} percent cycle`) &&
					o.includes(`${bus} percent take the bus`),
			),
		).toBe(c.answer);
	},
	// school.ts
	"e5-school-life:b1": (task) => {
		const tap = task as TapTask;
		expect(studioLesson("e5-school-life").pieces[0].text).toContain("elf Jahren");
		expect(studioLesson("e5-school-life").pieces[0].text).toContain("Year 7");
		expect(findLesson("e5-school-life")!.material).toContain("Surname: Bennett");
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bsurname is Year\b/i.test(seg) ||
				/\bYear 7 is for seven-year-old\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-classroom-places:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bin the bus\b/i.test(seg) ||
				(/\bbetween\b/i.test(seg) && !/\band\b/i.test(seg)),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-timetable-numbers:t3": (task) => {
		const t = task as TypeTask;
		const n = Number(/\((\d+)(?:st|nd|rd|th)\)/.exec(clean(t.question))?.[1]);
		expect(ORDINALS_EN[n]).toBeTruthy();
		expect(solves(t, ORDINALS_EN[n])).toBe(true);
		expect(solves(t, "twelveth")).toBe(false);
	},
	"e5-timetable-numbers:t4": (task) => {
		const c = task as ChoiceTask;
		const m = /(\d+)\.(\d+)\s+Uhr/.exec(clean(c.question));
		expect(m).not.toBeNull();
		const hour = Number(m![1]);
		const min = Number(m![2]);
		expect(min).toBeGreaterThan(30);
		const expected = `${CLOCK_WORDS[60 - min]} to ${CLOCK_WORDS[hour + 1]}`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	"e5-way-to-school:t3": (task) => {
		const tap = task as TapTask;
		const extra = matchingIndices(
			tap,
			(seg, i) => seg === "the" && tap.segments[i - 1] === "by",
		);
		expect(extra).toEqual(tap.answers);
	},
	"e5-study-methods:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bdo a mistake\b/i.test(seg) || /\bmake my homework\b/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	// leisure.ts
	"e5-hobbies-sports:t1": (task) => {
		const t = task as TypeTask;
		const sport = /___\s+([a-z]+)/i.exec(clean(t.question))?.[1] ?? "";
		expect(sport.endsWith("ing")).toBe(true);
		expect(solves(t, "go")).toBe(true);
		expect(solves(t, "play")).toBe(false);
		expect(solves(t, "do")).toBe(false);
	},
	"e5-charity-community:t2": (task) => {
		const t = task as TypeTask;
		const m = /(\d+)\s+Kilometer.*£(\d+)/.exec(clean(t.question));
		expect(m).not.toBeNull();
		const total = Number(m![1]) * Number(m![2]);
		expect(solves(t, String(total))).toBe(true);
		expect(solves(t, String(total + 1))).toBe(false);
	},
	"e5-digital-media-habits:t1": (task) => {
		const c = task as ChoiceTask;
		const adv = /\*([a-z]+)\*/.exec(task.question)?.[1] ?? "";
		expect(adv).toBeTruthy();
		// Subject pronoun + frequency adverb + full verb (not be) + object.
		expect(
			onlyOption(c, (o) => {
				const words = o.replace(/\.$/, "").split(/\s+/);
				return (
					SUBJECT_PRONOUNS.has(words[0]) &&
					words[1] === adv &&
					!/^(am|is|are)$/i.test(words[2] ?? "")
				);
			}),
		).toBe(c.answer);
	},
	"e5-digital-media-habits:t4": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg, i) =>
				/^(always|often|usually|sometimes|never)$/i.test(seg) &&
				/^(am|is|are)$/i.test(tap.segments[i + 1] ?? ""),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-trips-sights-uk:t1": (task) => {
		const c = task as ChoiceTask;
		const q = clean(c.question);
		const toMins = (h: string, m: string) => Number(h) * 60 + Number(m);
		const closeM = /–\s*(\d+)\.(\d+)/.exec(q)!;
		const lastM = /last admission\s+(\d+)\.(\d+)/.exec(q)!;
		const arrM = /kommst um\s+(\d+)\.(\d+)/.exec(q)!;
		const close = toMins(closeM[1], closeM[2]);
		const last = toMins(lastM[1], lastM[2]);
		const arrive = toMins(arrM[1], arrM[2]);
		expect(arrive).toBeGreaterThan(last);
		expect(arrive).toBeLessThan(close);
		expect(
			onlyOption(c, (o) => /nicht mehr hinein/.test(o)),
		).toBe(c.answer);
	},
	"e5-holiday-listening:t1": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toContain("tomorrow");
		expect(onlyOption(c, (o) => o === "morgen")).toBe(c.answer);
	},
	"e5-holiday-listening:t2": (task) => {
		const tap = task as TapTask;
		const pastMarkers = matchingIndices(
			tap,
			(seg) => /\bed\b/i.test(seg) || /^[a-z]+ed$/.test(seg) || /^last\b/i.test(seg),
		);
		expect(pastMarkers).toEqual(tap.answers);
	},
	"e5-holiday-postcard:t2": (task) => {
		const tap = task as TapTask;
		const past = matchingIndices(tap, (seg) => /\b[a-z]+ed\b/.test(seg));
		expect(past).toEqual(tap.answers);
	},
	"e5-holiday-postcard:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg, i) => {
			if (i > 0 && /^Dear\b/.test(tap.segments[i - 1]) && /^[a-z]/.test(seg))
				return true;
			if (/^Right now\b/.test(seg) && !/\b(am|is|are|’m|’s|’re)\s+[a-z]+ing\b/.test(seg))
				return true;
			return false;
		});
		expect(wrong).toEqual(tap.answers);
	},
	// forms.ts
	"e5-to-be:t1": (task) => {
		const c = task as ChoiceTask;
		// Question starts with inverted be-form agreeing with singular subject ("your sister").
		expect(
			onlyOption(c, (o) => {
				const m = /^(Am|Is|Are)\s+your\s+([a-z]+)\b.*\?$/.exec(o);
				if (!m) return false;
				const pluralNoun = m[2].endsWith("s");
				return pluralNoun ? m[1] === "Are" : m[1] === "Is";
			}),
		).toBe(c.answer);
	},
	"e5-to-be:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bMy [a-z]+s is\b/.test(seg) ||
				/\bYes, (?:I’m|you’re|he’s|she’s|it’s|we’re|they’re)\.$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-have-got:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) =>
				/\bThe [a-z]+(?<!s) have got\b/.test(seg) ||
				/\b(?:Yes|No), \w+ (?:have|has|haven’t|hasn’t) got\.$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-articles-nouns:t1": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => {
				const m = /^(a|an)\s+([a-z]+)/i.exec(o);
				if (!m) return false;
				const [, art, next] = m;
				return art === "an"
					? VOWEL_SOUND_START.has(next)
					: CONSONANT_SOUND_START.has(next);
			}),
		).toBe(c.answer);
	},
	"e5-articles-nouns:t4": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /^(womans|mans|childs)$/.test(seg) || /[sxz]s$/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-genitive-possessives:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bIts [a-z]+ing\b/.test(seg) || /\b(womens|childrens|mens)’/i.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-genitive-possessives:b2": (task) => {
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
	"e5-pronouns-subject-object:t2": (task) => {
		const c = task as ChoiceTask;
		expect(
			onlyOption(c, (o) => {
				const words = o.replace(/\.$/, "").split(/\s+/);
				return (
					SUBJECT_PRONOUNS.has(words[0]) &&
					OBJECT_PRONOUNS.has(words[words.length - 1])
				);
			}),
		).toBe(c.answer);
	},
	"e5-simple-present:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bdoesn’t [a-z]+s\b/.test(seg) || /\bfriends [a-z]+s\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-present-progressive:t3": (task) => {
		const c = task as ChoiceTask;
		const m = /^Is (it|he|she)\b/.exec(clean(c.question));
		expect(m).not.toBeNull();
		const expected = `No, ${m![1]} isn’t.`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	// tenses.ts
	"e5-present-contrast:t4": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(tap, (seg) => /\b(am|is|are) knowing\b/.test(seg));
		expect(wrong).toEqual(tap.answers);
	},
	"e5-simple-past-was-were:t2": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toMatch(/^Were you\b/);
		expect(onlyOption(c, (o) => o === "No, I wasn’t.")).toBe(c.answer);
	},
	"e5-simple-past-was-were:b1": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("Zeitangabe");
		const past = matchingIndices(tap, (seg) => /\b(ago|yesterday|last)\b/i.test(seg));
		expect(past).toEqual(tap.answers);
	},
	"e5-simple-past-irregular-did:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\bdidn’t (found|went|saw|ate|bought|came)\b/.test(seg) || /\bgoed\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-simple-past-irregular-did:t3": (task) => {
		const c = task as ChoiceTask;
		const m = /Aus (He|She|They) ([a-z]+) (.+?) wird/.exec(clean(c.question));
		expect(m).not.toBeNull();
		const [, subj, past, rest] = m!;
		const base = IRREGULAR_PAST_TO_BASE[past];
		expect(base).toBeTruthy();
		const expected = `Did ${subj.toLowerCase()} ${base} ${rest}?`;
		expect(onlyOption(c, (o) => o === expected)).toBe(c.answer);
	},
	"e5-modals-can-must-may:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\b(can|must|may) to\b/.test(seg) || /\b(cans|musts|mays)\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-questions-answers:t2": (task) => {
		const c = task as ChoiceTask;
		expect(clean(c.question)).toMatch(/^Were the shops\b/);
		expect(onlyOption(c, (o) => o === "Yes, they were.")).toBe(c.answer);
	},
	"e5-imperatives:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /^Not [a-z]+\b/.test(seg) || /^Don’t [a-z]+s\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
	"e5-word-order-linking:t1": (task) => {
		const c = task as ChoiceTask;
		// Fronted time phrase followed immediately by S-V-O (subject pronoun before verb, no time splitting V and O).
		expect(
			onlyOption(c, (o) => {
				const rest = o.replace(/^In the morning\s+/, "");
				if (rest === o) return false;
				const words = rest.replace(/\.$/, "").split(/\s+/);
				return SUBJECT_PRONOUNS.has(words[0]) && words.length === 3;
			}),
		).toBe(c.answer);
	},
	"e5-word-order-linking:t4": (task) => {
		const c = task as ChoiceTask;
		// Clause after "because" keeps English S-V order: subject pronoun directly before finite verb (not verb-first or verb-final).
		const lowerSubjects = new Set([...SUBJECT_PRONOUNS].map((s) => s.toLowerCase()));
		expect(
			onlyOption(c, (o) => {
				const after = o.split(/\bbecause\s+/)[1]?.replace(/\.$/, "") ?? "";
				const words = after.split(/\s+/);
				return (
					lowerSubjects.has(words[0]?.toLowerCase() ?? "") &&
					/^(got|went|is|was|played|ate)$/i.test(words[1] ?? "")
				);
			}),
		).toBe(c.answer);
	},
	"e5-pronunciation-ipa:t2": (task) => {
		const c = task as ChoiceTask;
		const ipa = /\/([^/]+)\//.exec(clean(c.question))?.[1] ?? "";
		expect(ipa.startsWith("ˈ")).toBe(true);
		expect(onlyOption(c, (o) => o === "die erste")).toBe(c.answer);
	},
	"e5-pronunciation-ipa:t3": (task) => {
		const tap = task as TapTask;
		expect(clean(tap.question)).toContain("/w/");
		const hits = matchingIndices(tap, (seg) => W_OR_V[seg] === "w");
		expect(hits).toEqual(tap.answers);
	},
	// stories.ts
	"e5-poems-rhymes:t1": (task) => {
		const c = task as ChoiceTask;
		const word = /auf ([a-z]+)\?/i.exec(clean(c.question))?.[1] ?? "";
		const group = RHYME_GROUP[word];
		expect(group).toBeTruthy();
		expect(onlyOption(c, (o) => RHYME_GROUP[o] === group)).toBe(c.answer);
	},
	"e5-poems-rhymes:t4": (task) => {
		const c = task as ChoiceTask;
		const words = [...task.question.matchAll(/\*([a-z]+)\*/g)].map((m) => m[1]);
		expect(words).toHaveLength(4);
		const letters = new Map<string, string>();
		let next = 65; // 'A'
		const scheme = words
			.map((w) => {
				const g = RHYME_GROUP[w];
				expect(g).toBeTruthy();
				if (!letters.has(g)) letters.set(g, String.fromCharCode(next++));
				return letters.get(g);
			})
			.join("");
		expect(onlyOption(c, (o) => o === scheme)).toBe(c.answer);
	},
	"e5-creative-writing:b1": (task) => {
		const tap = task as TapTask;
		const wrong = matchingIndices(
			tap,
			(seg) => /\benglish\b/.test(seg) || /^Yesterday \w+ find\b/.test(seg),
		);
		expect(wrong).toEqual(tap.answers);
	},
};

/* ---------- 2. Hand-verified pragmatic, semantic & lexical tasks (29 of 86) ---------- */

const HAND_CHECKED: Record<string, string | number[]> = {
	"e5-world-language:t1": "~Sie möchte Tierärztin werden.",
	"e5-world-language:t3": "~Nein, mittags gibt es kostenlos eine Kleinigkeit.",
	"e5-classroom-phrases:b1": "Can you spell that, please?",
	"e5-classroom-phrases:t3": [1, 3],
	"e5-greetings-politeness:b1": [1, 3],
	"e5-family-listening:t1": "my stepfather",
	"e5-family-listening:t2": "a detached house",
	"e5-health-illness:t4": "~Du sollst heute nicht mehr in den Sportunterricht.",
	"e5-smart-consumer:b1": "I should repair the light first because it saves money.",
	"e5-school-life:t1": "~die Telefonnummer deiner Eltern",
	"e5-classroom-places:t2": "on",
	"e5-way-to-school:t4": "It takes me ten minutes.",
	"e5-study-methods:t1": "early – late: I’m late for school.",
	"e5-hobbies-sports:t3": "I’d like you to come.",
	"e5-charity-community:t3": "~Menschen, die ohne Bezahlung mitarbeiten",
	"e5-trips-sights-uk:t4": [2],
	"e5-have-got:t4": "~Sie ist erkältet.",
	"e5-pronouns-subject-object:t4": "Whose pen is this?",
	"e5-simple-present:t4": "~Es steht so im Fahrplan für morgen.",
	"e5-present-progressive:t4": "~Wir sind morgen mit Tom verabredet.",
	"e5-present-contrast:t3": "What are you doing?",
	"e5-modals-can-must-may:t1": "~Schwimmen ist hier verboten.",
	"e5-questions-answers:t4": "Who opened the door?",
	"e5-imperatives:t1": "Stop! Don’t go!",
	"e5-reading-detective:t1": "~Zunge",
	"e5-reading-detective:t3": [0, 1],
	"e5-class-reader:t1": "shy",
	"e5-class-reader:t3": "In Chapter 2 they find an old chest.",
	"e5-creative-writing:t1": "One night Emma stood in the old museum.",
};

/** Exact kept (t1..t4) vs newly written (b1/b2) bonus IDs across all 43 lessons. */
const KEPT_COUNT = 62;
const NEW_COUNT = 24;

describe("bonus tasks: quality rules and independent verification", () => {
	it("gives every lesson exactly two bonus tasks without tips and pins kept vs new IDs", () => {
		expect(STUDIO).toHaveLength(43);
		expect(allBonus).toHaveLength(43 * BONUS_TASKS);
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

	it("verifies every single bonus task once by rule/calculation or hand-checked table", () => {
		const ruleKeys = Object.keys(RULE_CHECKED);
		const handKeys = Object.keys(HAND_CHECKED);
		for (const k of ruleKeys) expect(handKeys).not.toContain(k);
		expect([...ruleKeys, ...handKeys].sort()).toEqual(
			allBonus.map((b) => b.key).sort(),
		);
		expect(ruleKeys).toHaveLength(57);
		expect(handKeys).toHaveLength(29);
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
	// One lesson of each migration pattern:
	// - both kept: e5-timetable-numbers (t3, t4)
	// - one kept, one new: e5-hello-uk (t1, b1)
	// - both new: e5-genitive-possessives (b1, b2)
	const bothKept = findLesson("e5-timetable-numbers")!;
	const oneKept = findLesson("e5-hello-uk")!;
	const bothNew = findLesson("e5-genitive-possessives")!;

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
				solvedKey(oneKept.id, 2, "t1"), // kept as bonus index 0
				solvedKey(oneKept.id, 2, "t2"), // retired (replaced by b1)
			],
		};
		const p = parseProgress(JSON.stringify(old));
		const [pBonus0, pBonus1] = bonusPages(oneKept);
		expect(pageSolved(p, oneKept, pBonus0)).toBe(true); // t1 kept
		expect(pageSolved(p, oneKept, pBonus1)).toBe(false); // b1 is new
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

	it.each([bothKept, oneKept, bothNew])(
		"never lets a new bonus answer complete a half-done former level 2: $id",
		(lesson) => {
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

	it("keeps writing lessons finished with all three stars when only former level 2 writing was confirmed", () => {
		for (const id of ["e5-holiday-postcard", "e5-creative-writing"]) {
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

	it("keeps listening lessons finished with all three stars only once listening evidence is present", () => {
		for (const id of [
			"e5-classroom-phrases",
			"e5-family-listening",
			"e5-holiday-listening",
		]) {
			const lesson = findLesson(id)!;
			const old = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${id}:${g}`),
				solved: LEGACY_LEVEL2_IDS.map((tid) => solvedKey(id, 2, tid)),
			};
			const withoutListening = parseProgress(JSON.stringify(old));
			expect(starsOf(withoutListening, lesson)).toEqual([true, true, true]);
			expect(isComplete(withoutListening, id)).toBe(false);
			setPartnerListening(withoutListening, id, true);
			expect(isComplete(withoutListening, id)).toBe(true);
		}
	});

	it.each([bothKept, oneKept, bothNew])(
		"never turns partial legacy level 2 + bonus answers into complete across two tabs: $id",
		(lesson) => {
			const baseline = freshProgress();
			// Tab A has partial legacy level 2 (e.g. t1, t2) directly in memory or storage.
			const tabA = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: ["t1", "t2"].map((tid) => solvedKey(lesson.id, 2, tid)),
			};
			// Tab B solves both bonus tasks in the dedicated :bonus: namespace (or even holds raw t3, t4).
			const tabB = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: [] as string[],
			};
			for (const page of bonusPages(lesson)) recordTask(tabB, lesson, page);
			expect(
				tabB.solved.every((k) => k.startsWith(`${lesson.id}:bonus:`)),
			).toBe(true);

			// Merging tabA and tabB in either direction must never mint :2:legacy.
			for (const merged of [
				mergeProgress(tabA, tabB, baseline),
				mergeProgress(tabB, tabA, baseline),
				mergeProgress(
					tabA,
					{
						...tabB,
						solved: ["t3", "t4"].map((tid) => solvedKey(lesson.id, 2, tid)),
					},
					baseline,
				),
			]) {
				expect(merged.solved).not.toContain(
					solvedKey(lesson.id, 2, LEGACY_LEVEL2_KEY),
				);
				expect(tasksSolved(merged, lesson)).toBe(false);
				expect(isComplete(merged, lesson.id)).toBe(false);
				// Even reloading what a mixed v0.1+v0.2 merge wrote cannot falsely complete it.
				const reloaded = parseProgress(
					JSON.stringify({
						...tabA,
						solved: [...tabA.solved, ...tabB.solved],
					}),
				);
				expect(tasksSolved(reloaded, lesson)).toBe(false);
				expect(isComplete(reloaded, lesson.id)).toBe(false);
			}
			// By contrast, full legacy level 2 from one tab survives mergeProgress intact.
			const fullTab = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: LEGACY_LEVEL2_IDS.map((tid) => solvedKey(lesson.id, 2, tid)),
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

	it("classifies required vs bonus pages cleanly across all 43 lessons", () => {
		for (const lesson of LESSONS) {
			const req = requiredPages(lesson);
			const bon = bonusPages(lesson);
			expect(req).toEqual([0, 1, 2, 3]);
			expect(bon).toEqual([4, 5]);
			for (const p of req) expect(isBonus(lesson, p)).toBe(false);
			for (const p of bon) expect(isBonus(lesson, p)).toBe(true);
		}
	});
});
