import { describe, it, expect } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	practiceTasks,
	requiredTasks,
	isBonus,
	starsOf,
} from "../src/studio/stars";
import {
	roundDone,
	attempt,
	targets,
	optionsOf,
	solves,
} from "../src/studio/engine";
import { pictureHtml } from "../src/studio/picture";
import {
	STORAGE_KEY,
	parseProgress,
	recordTask,
	isComplete,
	updateDraft,
	freshProgress,
	recordGoal,
	markSyntheticListening,
} from "../src/storage/progress";
import { normalise } from "../src/practice";
import type { PracticeTask } from "../src/studio/types";
const SMALL_WORDS = new Set(
	"warum welche welchem welcher welches wurde wurden nach noch eine einen einem einer eines dass damit durfte durften konnte konnten gehört gehörte gehörten wieder über unter durch heute damals jahr jahre waren wird sich ihre ihren seine seinen zwei drei nicht aber auch viele wessen etwas ungefähr".split(
		" ",
	),
);
/** The numbers and the beginnings of the longer words of a task and its answer. */
const topicWords = (t: PracticeTask): Set<string> => {
	const right = "answers" in t ? [t.answers[0]] : [t.answer];
	return new Set(
		[t.question, ...right]
			.join(" ")
			.replace(/[*\u00ad]/g, "")
			.toLowerCase()
			.split(/[^a-zäöüß0-9]+/)
			.filter((w) => /^\d+$/.test(w) || (w.length > 3 && !SMALL_WORDS.has(w)))
			.map((w) => w.slice(0, 6)),
	);
};

describe("one row of tasks", () => {
	it.each(LESSONS.map((l) => l.id))(
		"%s: four required tasks, two bonus tasks",
		(id) => {
			const lesson = findLesson(id)!;
			const row = practiceTasks(lesson);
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
	// A task that asks the quick check once more teaches nothing new.
	it.each(LESSONS.map((l) => l.id))(
		"%s: no required task repeats the quick check",
		(id) => {
			const [quick, ...others] = requiredTasks(findLesson(id)!).map(topicWords);
			for (const other of others) {
				const same = [...quick].filter((word) => other.has(word));
				expect(
					same.length / Math.min(quick.size, other.size),
					same.join(" "),
				).toBeLessThan(0.6);
			}
		},
	);

	it.each(LESSONS)("answers and hints in $id", (l) => {
		for (const [page, t] of practiceTasks(l).entries()) {
			expect(t.tip.trim().length).toBeGreaterThan(10);
			expect(t.tip).not.toMatch(
				/\b(erste|zweite|dritte|vierte|letzte|obere|untere|mittlere)[nrsm]? (Antwort|Satz|Möglichkeit|Plan|Karte)\b/iu,
			);
			expect(solves(t, "")).toBe(false);
			if ("answers" in t) {
				expect(t).not.toHaveProperty("answer");
				expect(t).not.toHaveProperty("wrong");
				for (const a of t.answers) {
					expect(
						solves(t, " " + a.toUpperCase().replaceAll("'", "’") + " "),
					).toBe(true);
				}
			} else {
				expect(t.wrong).toHaveLength(2);
				expect(solves(t, t.answer)).toBe(true);
				expect(new Set([t.answer, ...t.wrong].map(normalise)).size).toBe(3);
				for (const wrong of t.wrong) expect(solves(t, wrong)).toBe(false);
			}
			expect(isBonus(l, page)).toBe(page > 3);
		}
	});
	it("mixes answer positions and avoids a length shortcut", () => {
		const counts = [0, 0, 0];
		let longest = 0;
		for (const l of LESSONS)
			for (const t of [...practiceTasks(l), { ...l.studio.talk, id: "talk" }]) {
				if ("answers" in t) continue;
				const answers = optionsOf(
					t.id === "talk" ? l.studio.topic + "talk" : l.id + t.id,
					t.answer,
					t.wrong,
				);
				counts[answers.indexOf(t.answer)]++;
				if (t.wrong.every((w) => w.length < t.answer.length)) longest++;
			}
		const choices = counts.reduce((a, b) => a + b);
		console.info({ choices, longest, counts });
		expect(Math.min(...counts)).toBeGreaterThan(choices / 5);
		expect(longest).toBeLessThan(choices / 2);
	});
	it.each(LESSONS)(
		"all three rounds start open, reject a mistake and finish: $id",
		(l) => {
			const s = l.studio;
			expect(s.frames).toHaveLength(3);
			expect(s.frames.filter((f) => f.icon === s.find.icon)).toHaveLength(1);
			expect(l.quiz.explanation.length).toBeGreaterThan(20);
			expect(new Set(s.frames.map((f) => f.icon)).size).toBe(3);
			expect(new Set(s.frames.map((f) => f.term)).size).toBe(3);
			expect(s.talk.wrong).toHaveLength(2);
			expect(s.talk.question).toMatch(/\*.+\*/);
			expect(pictureHtml(s, -1, true).match(/data-find=/g)).toHaveLength(3);
			for (let n = 0; n < 3; n++) {
				let state: number[] = [];
				const wanted = targets(s, n);
				expect(roundDone(s, n, state)).toBe(false);
				const wrong =
					n === 1
						? s.mark.segments.findIndex((_, i) => !wanted.includes(i))
						: 1;
				expect(wrong).toBeGreaterThanOrEqual(0);
				expect(attempt(s, n, state, wrong, n === 0 ? 0 : wrong).ok).toBe(false);
				for (const i of wanted) {
					expect(roundDone(s, n, state)).toBe(false);
					const result = attempt(s, n, state, i);
					expect(result.ok).toBe(true);
					state = result.state;
				}
				expect(roundDone(s, n, state)).toBe(true);
			}
		},
	);
	it.each(LESSONS)(
		"completion is independent of writing and bonus: $id",
		(l) => {
			const p = freshProgress();
			for (const n of [1, 2, 3]) recordGoal(p, l.id, n);
			for (const page of [0, 1, 2, 4, 5]) recordTask(p, l, page);
			expect(isComplete(p, l.id)).toBe(false);
			expect(starsOf(p, l)).toEqual([true, false, true]);
			recordTask(p, l, 3);
			expect(isComplete(p, l.id)).toBe(!l.listening);
			if (l.listening) markSyntheticListening(p, l.id);
			expect(isComplete(parseProgress(JSON.stringify(p)), l.id)).toBe(true);
		},
	);
	it("keeps the v0.1 storage key, drafts, marks and the separate listening requirement", () => {
		expect(STORAGE_KEY).toBe("englisch_real6_academy_progress_v1");
		const id = "e6-usa-map",
			half = "e6-usa-teens",
			audio = "e6-usa-weather",
			draft = "\n\nGreetings from the Pacific coast!";
		const old = {
			level: 2,
			activeLessonId: half,
			practiceDone: [id, half, audio],
			quizDone: [id, half, audio],
			workshopDone: [id, half, audio],
			drafts: {
				[id + ":1"]: draft,
				[id + ":2"]: draft,
				[half + ":2"]: draft,
				[audio + ":1"]: draft,
			},
			writingDone: [id + ":1", half + ":2", audio + ":1"],
		};
		const p = parseProgress(JSON.stringify(old));
		expect(p.drafts).toEqual(old.drafts);
		expect(isComplete(p, id)).toBe(true);
		expect(isComplete(p, audio)).toBe(false);
		expect(starsOf(p, findLesson(id)!)).toEqual([true, true, false]);
		for (const page of [4, 5]) recordTask(p, findLesson(half)!, page);
		updateDraft(p, id, 1, "");
		const again = parseProgress(JSON.stringify(p));
		expect(isComplete(again, half)).toBe(false);
		expect(isComplete(again, id)).toBe(true);
		expect(again.drafts[id + ":2"]).toBe(draft);
	});
	it("accepts equivalent forms without stripping possessive apostrophes", () => {
		for (const [a, b] of [
			["don’t", "do not"],
			["weren’t", "were not"],
			["won't", "will not"],
			["colour", "color"],
			["centre", "center"],
			["practise", "practice"],
		])
			expect(normalise(a)).toBe(normalise(b));
		expect(normalise("her’s")).not.toBe(normalise("hers"));
	});
});

// These patterns catch swapped options and wording regressions. For
// quantitative questions also work out the result from the prompts below.
const transfer: Record<string, [RegExp, RegExp]> = {
	"usa-map": [/^Hawaii$/, /largest US city/],
	"usa-weather": [/^32\s°F/, /thunderstorm/],
	"usa-teens": [/school bus/, /Noah's.*library/],
	"usa-green": [/share a ride/, /decided to avoid wasting/],
	"us-traditions": [/November 23/, /^elevator, fall/],
	"london-city": [/Canary Wharf.*long commute/, /greetings.*languages/],
	"london-directions": [/By the stop, under/, /^river path, bridge, park/],
	"london-tickets": [/^£3$/, /repeat the platform/],
	scotland: [/^Edinburgh, Loch Ness/, /^English and Scottish Gaelic/],
	"uk-regions": [/^Cardiff/, /Busy in July, quiet/],
	"travel-leaflet": [
		/Frei mit sechs.*ermäßigt mit zwölf/,
		/geöffnet.*Einlass vorbei/,
	],
	"music-opinions": [/pop.*folk/, /^I agree because/],
	"us-sports": [/football game/, /Families cheer/],
	charity: [/9:45/, /How about selling cakes/],
	"mediation-everyday": [
		/steht dort nichts/,
		/Fleischlose.*Leitungswasser gratis/,
	],
	"media-habits": [/^Nine/, /Ask everyone first.*private/],
	"digital-messages": [/Time of our video call/, /check the time before/],
	"web-research": [/Mainly in Wyoming.*two other/, /Wildlife safety/],
	"some-any": [/Nobody called, but something/, /aren't any socks/],
	possessives: [/is mine.*is yours/, /is ours.*is his/],
	comparatives: [/B is as tall as C.*taller than A/, /worse than any other/],
	quantifiers: [/lots of information\./, /many cases.*much time/],
	"simple-past-rev": [/didn't buy/, /stopped and we got/],
	"past-progressive": [
		/We were(n't| not) sitting by the lake/,
		/Were the boys playing/,
	],
	"simple-vs-prog": [
		/usually cycles.*walking/,
		/was reading when the phone rang/,
	],
	"present-perfect-form": [
		/He has lost his cap/,
		/Have they seen.*they haven't/,
	],
	"present-perfect-use": [/They( have|'ve) just arrived/, /rained.*flooded/],
	"will-future": [
		/He (won't|will not) come tomorrow/,
		/think it'll rain.*I'll get/,
	],
	"going-to-future": [/Tom( is|'s) going to bake a pie/, /going to fall/],
	"word-formation": [/^careless$/, /^Cycling keeps/],
	"chunks-prepositions": [
		/^Take a photo and make a mistake/,
		/Am Fluss, über der Tür/,
	],
	"infinitive-ing": [
		/Mia enjoys listening to folk music/,
		/^to start, packing/,
	],
	"classroom-grammar-terms": [/^seen$/, /^book v\./],
	pronunciation: [/^night, knight/, /^can$/],
	"listening-stories": [/^(4|four)$/, /Seattle, trees and gloves/],
	"reading-techniques": [/waiting time/, /^(4|four)$/],
	"text-types": [/The place/, /When – at seven, what – found/],
	"class-reader": [/date.*may be a clue/, /Schlüsselwort gezielt/],
	"writing-linking": [
		/packed before we left/,
		/^We missed the train, so we walked/,
	],
	"creative-dialogue": [/impression, then thanks/, /aufs Meer zeigen/],
	"vocab-strategies": [/^cloud, rain, wind/, /adj\..*Be careful with/],
	"my-topics": [/^I started.*I train.*going to race/, /my board.*proud/],
};
it.each(LESSONS)("both transfer answers follow the scenario in $id", (l) => {
	for (const [index, t] of l.bonus.entries()) {
		const pattern = transfer[l.id.slice(3)][index];
		if ("answers" in t) {
			for (const a of t.answers) expect(a).toMatch(pattern);
		} else {
			expect([t.answer, ...t.wrong].filter((a) => pattern.test(a))).toEqual([
				t.answer,
			]);
		}
	}
});

it("has a distinct picture for each lesson", () => {
	const keys = LESSONS.map((l) => l.studio.frames.map((f) => f.icon).join("-"));
	expect(new Set(keys).size).toBe(LESSONS.length);
});

describe("recalculate bonus results from the displayed questions and excerpts", () => {
	const numbers =
		"zero one two three four five six seven eight nine ten eleven twelve".split(
			" ",
		);
	const asNumber = (word: string) => {
		const value = numbers.indexOf(word.toLowerCase());
		expect(value).toBeGreaterThanOrEqual(0);
		return value;
	};
	const bonus = (id: string, index = 0) =>
		practiceTasks(findLesson("e6-" + id)!)[4 + index];

	it("uses all the Thursdays in the stated November and picks the fourth", () => {
		const task = bonus("us-traditions");
		const [year, ...dates] = task.question.match(/\d+/g)!.map(Number);
		expect(year).toBeGreaterThan(2000);
		const thursdays = Array.from({ length: 30 }, (_, i) => i + 1).filter(
			(day) => new Date(Date.UTC(year, 10, day)).getUTCDay() === 4,
		);
		expect(dates).toEqual(thursdays);
		expect(solves(task, "November " + thursdays[3])).toBe(true);
	});

	it("splits the quoted total among the children", () => {
		const task = bonus("london-tickets");
		const [, count, price] = task.excerpt!.match(
			/(\w+) child return tickets. (\w+) pounds altogether/i,
		)!;
		const children = asNumber(count),
			total = asNumber(price);
		expect(solves(task, "£" + total / children)).toBe(true);
	});

	it("subtracts the meeting interval from the start time", () => {
		const task = bonus("charity");
		const [hours, minutes] = task.question.match(/\d+/g)!.map(Number);
		expect(task.question).toContain("eine Viertelstunde früher");
		const meet = hours * 60 + minutes - 15;
		expect(
			solves(
				task,
				`Let's meet at ${Math.floor(meet / 60)}:${String(meet % 60).padStart(2, "0")}.`,
			),
		).toBe(true);
	});

	it("uses the supplied class size and percentage", () => {
		const task = bonus("media-habits");
		const [total, percent] = task.question.match(/\d+/g)!.map(Number);
		const word = numbers[(total * percent) / 100];
		expect(
			solves(task, word[0].toUpperCase() + word.slice(1) + " children"),
		).toBe(true);
	});

	it("compares the stated heights", () => {
		const task = bonus("comparatives");
		const [a, b, c] = task.question.match(/\d+/g)!.map(Number);
		expect(b).toEqual(c);
		expect(b).toBeGreaterThan(a);
		expect(solves(task, "B is as tall as C and taller than A.")).toBe(true);
	});

	it("divides the tree count in Maya's script among the groups", () => {
		const task = bonus("listening-stories");
		const count = findLesson("e6-listening-stories")!.material.match(
			/plant (\w+) young trees/,
		)![1];
		const [, groups, trees] = task.question.match(
			/(\w+) Gruppen teilen die (\p{L}+) Bäume/u,
		)!;
		const german =
			"null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf".split(
				" ",
			);
		expect(german.indexOf(trees)).toBe(asNumber(count));
		const teams = german.indexOf(groups.toLowerCase());
		expect(teams).toBeGreaterThan(0);
		expect(solves(task, String(asNumber(count) / teams))).toBe(true);
	});

	it("doubles the cooking time per side", () => {
		const task = bonus("reading-techniques", 1);
		const minutes = task.question.match(/Fry for (\w+) minutes each side/)![1];
		expect(solves(task, String(asNumber(minutes) * 2))).toBe(true);
	});
});
