import { describe, it, expect } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	practiceTasks,
	requiredTasks,
	pageSolved,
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
						solves(
							t,
							" " +
								a.replace(/^~/, "").toUpperCase().replaceAll("'", "’") +
								" ",
						),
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
			expect(pictureHtml(s, -1, true)).not.toContain("undefined");
			expect(
				s.mark.segments.every(
					(segment) => segment.trim() && !segment.includes("+"),
				),
			).toBe(true);
			expect(s.mark.targets).toHaveLength(2);
			expect(new Set([s.talk.answer, ...s.talk.wrong]).size).toBe(3);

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
	it("keeps the v0.0 storage key, drafts, marks and the separate listening requirement", () => {
		expect(STORAGE_KEY).toBe("englisch_2fs_gym6_academy_progress_v1");
		const id = "e6s-hello",
			half = "e6s-classroom",
			audio = "e6s-listening",
			draft = "\n\nGreetings from the harbour!";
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
		expect(pageSolved(again, findLesson(half)!, 3)).toBe(false);
		expect(pageSolved(again, findLesson(half)!, 5)).toBe(true);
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

// Check independently solved examples against the actual prompt and marking.
// For typed answers exercise alternative spellings and full forms as well.
const cases: Record<string, [RegExp, string][]> = {
	hello: [
		[/open the window/, "Please do so."],
		[/Help yourself/, "I can take a cake."],
	],
	classroom: [
		[/Write in the book/, "Do not write in the book!"],
		[/Listen first.*partner/, "I find a partner."],
	],
	numbers: [
		[/Sunday 23rd June/, "Monday, June 24th"],
		[/3rd May/, "the third of May"],
	],
	time: [
		[/ten past ten.*quarter past ten/, String(15 - 10)],
		[/20 Minuten nach 8:25/, "a quarter to nine"],
	],
	world: [
		[/five countries.*English/, "Everyone can join in."],
		[/Scottish and British/, "He can be both."],
	],
	family: [
		[/tail is black/, "its"],
		[/same mum but different dads/, "half-sister"],
	],
	"to-be": [
		[/They're ready/, "They are not ready."],
		[/Sam is in the car/, "Is Sam in the car?"],
	],
	"have-got": [
		[/boy has got a puppy/, "The boys have got puppies."],
		[/two guinea pigs and a rabbit/, "One rabbit and two guinea pigs"],
	],
	home: [
		[/Gitarre.*Lampe.*Buch/, "The book is between the guitar and the lamp."],
		[/shelf.*zwei/, "There are two shelves."],
	],
	friends: [
		[/du kommst/, "I would like you to come."],
		[/Hobby.*Wunsch/, "I like swimming. I'd like to swim now."],
	],
	articles: [
		[/an uniform/, "She wears a uniform."],
		[/idea.*idea/, "an, the"],
	],
	pronouns: [
		[/Lucy sees Ben/, "She sees him."],
		[/penguins.*fish for them/, "the penguins"],
	],
	genitive: [
		[/Bücher der Kinder/, "the children’s books"],
		[/Tasche der drei Mädchen/, "the three girls’ bag"],
	],
	"this-that": [
		[/This apple.*drüben/, "Those apples are fresh."],
		[/direkt.*Those cakes/, "These cakes are fresh."],
	],
	"some-any": [
		[/Niemand.*Hause/, "Nobody’s at home."],
		[/Vier Kinder.*zwei Teller/, "How many plates? Eight."],
	],
	"simple-present": [
		[/Mia.*watch TV/, "Mia watches TV and plays tennis."],
		[/walks.*three days/, "She sometimes walks."],
	],
	progressive: [
		[/sitting.*We/, "We’re sitting in the sun."],
		[/usually.*right now/, "eat … are having"],
	],
	"simple-past": [
		[/Verneine.*bought/, "We did not buy a map."],
		[/museum.*boat/, "We visited the museum."],
	],
	"going-to": [
		[/They are going to swim/, "Are they going to swim?"],
		[/glass.*fall/, "It is slipping off the table."],
	],
	modals: [
		[/needn't bring a towel/, "bringing a towel"],
		[/under eight.*sieben/, "Swim with an adult."],
	],
	"word-order": [
		[/Verneine.*plays tennis/, "He does not play tennis."],
		[/Ort vor Zeit.*after lunch/, "We play tennis in the park after lunch."],
	],
	questions: [
		[/lives in Bath.*Where/, "Where does she live?"],
		[/play chess.*Ben/, "Does Ben play chess?"],
	],
	"who-whose": [
		[/nach Ben/, "Who helps Liz?"],
		[/nach Liz/, "Who does Ben help?"],
	],
	"question-tags": [
		[/I'm early/, "aren’t I?"],
		[/played tennis/, "didn’t she?"],
	],
	clauses: [
		[/tired.*bed.*so/, "I am tired, so I go to bed."],
		[/bed.*tired.*because/, "I go to bed because I am tired."],
	],
	school: [
		[/8:45.*10:45/, String(2 * 60)],
		[/packed lunch/, "She brings food from home."],
	],
	food: [
		[/Would.*some juice/, "Would you like some juice?"],
		[/Leeds.*USA/, "~Tom Pommes, Kim Kartoffelchips"],
	],
	shopping: [
		[/£8.*£3.*drei Paar/, "£" + (8 + 3 * 3)],
		[/Jacke.*different size/, "Can I try on a different size, please?"],
	],
	clothes: [
		[/Take off your shoes/, "Take them off!"],
		[
			/pink jacket.*yellow wellies/,
			"A girl with a pink jacket and yellow boots.",
		],
	],
	festivals: [
		[/17th March.*16 Tage/, "Saint Patrick’s Day"],
		[/Before the fireworks.*hot chocolate/, "Drinks first, fireworks later."],
	],
	"british-isles": [
		[/Dublin nach Belfast/, "~Der Staat, aber nicht die Insel"],
		[/Cardiff.*London.*Edinburgh.*Cardiff/, "three"],
	],
	london: [
		[/Westminster Bridge.*London Eye/, "the London Eye"],
		[/Kronjuwelen.*Klappbrücke/, "Tower of London, Tower Bridge"],
	],
	"north-america": [
		[/Lower 48.*Alaska/, "Canada"],
		[/beiden.*Lower 48/, "fifty"],
	],
	"washington-new-york": [
		[/1886.*1931/, String(1931 - 1886)],
		[/White House.*train.*ferry/, "After the White House, before the ferry."],
	],
	"city-country": [
		[/Josh walks.*Ellie/, "Josh"],
		[/shops.*noisy.*but/, "There are lots of shops, but it’s noisy."],
	],
	listening: [
		[/9:15.*9:30.*zehn Minuten/, String(30 - 15 - 10)],
		[/jacket.*rain/, "~Nimm wegen des Regens eine Jacke mit."],
	],
	reading: [
		[/bowl to the fox/, "She shares her food."],
		[/Einstieg.*Abschluss/, "Dear Jo … Best wishes, Sam"],
	],
	writing: [
		[/A child.*ride a bike/, "A child is riding a bike."],
		[/concert.*dad/, "Who played at the concert?"],
	],
	mediation: [
		[/£5.*£3.*£14/, String(2 * 5 + 2 * 3 - 14)],
		[/6 p.m.*4 p.m.*17 Uhr/, "~Schwimmen geht noch, Rutschen nicht mehr."],
	],
	sounds: [
		[/Tier.*Fahrzeug/, "[ʃiːp] … [ʃɪp]"],
		[/Are you.*Where do you/, "~erst steigend, dann fallend"],
	],
	"word-building": [
		[/read the note again/, "reread the note"],
		[/Gegenteil.*Wiederholung.*Gerät/, "unfair, repaint, printer"],
	],
	"language-links": [
		[/drive my bike/, "I ride my bike to school."],
		[/chance.*joy/, "lucky … happy"],
	],
	rhyme: [
		[/star.*are.*high.*sky/, "AABB"],
		[/We.*look.*at the sky/, "We’re looking at the sky."],
	],
};

describe("bonus transfer", () => {
	it.each(LESSONS)(
		"uses both clues and accepts independent solutions in $id",
		(l) => {
			const checks = cases[l.id.slice(4)];
			expect(checks).toHaveLength(2);
			for (const [index, [clue, answer]] of checks.entries()) {
				const t = practiceTasks(l)[index + 4];
				expect(
					[t.excerpt, t.question]
						.join(" ")
						.replaceAll("*", "")
						.normalize("NFKC"),
				).toMatch(clue);
				expect(solves(t, answer), answer).toBe(true);
			}
		},
	);
});

it("distinguishes question tags from ordinary negatives and times from amounts", () => {
	const tags = practiceTasks(findLesson("e6s-question-tags")!);
	expect(solves(tags[1], "does not")).toBe(false);
	expect(solves(tags[4], "are not I")).toBe(false);
	expect(solves(tags[5], "did not she")).toBe(false);
	expect(solves(practiceTasks(findLesson("e6s-time")!)[3], "19.00 Uhr")).toBe(
		true,
	);
	expect(solves(practiceTasks(findLesson("e6s-shopping")!)[4], "17:00")).toBe(
		false,
	);
});

// Former pair credit is independent of the selected writing slot.
it.each(LESSONS)(
	"preserves completed and partial v0.0 saves in $id",
	(lesson) => {
		const { id } = lesson;
		const drafts = {
			[id + ":1"]: "\nA complete text with the original assessment.",
			[id + ":2"]: "\n\nA fully assessed extra text.",
		};
		for (const level of [1, 2]) {
			const saved = {
				level,
				quizDone: [id],
				practiceDone: [id],
				workshopDone: [id],
				listening: { [id]: { partner: true, synthetic: false } },
				drafts,
				writingDone: [id + ":2"],
			};
			const restore = (value: unknown) => parseProgress(JSON.stringify(value));
			const p = restore(saved);
			expect(p.level).toBe(level);
			expect(p.drafts).toEqual(drafts);
			expect(p.practiceDone).toEqual([id]);
			for (const page of [0, 1, 2, 3, 4, 5])
				expect(pageSolved(p, lesson, page)).toBe(page <= 2);
			expect(isComplete(p, id)).toBe(false);
			for (const page of [4, 5]) {
				recordTask(p, lesson, page);
				expect(isComplete(restore(p), id)).toBe(false);
			}
			p.writingDone.push(id + ":1");
			expect(isComplete(restore(p), id)).toBe(false);
			recordTask(p, lesson, 3);
			expect(isComplete(restore(p), id)).toBe(true);
			const finished = restore({ ...saved, writingDone: [id + ":1"] });
			expect(isComplete(finished, id)).toBe(true);
			expect(finished.drafts).toEqual(drafts);
			updateDraft(finished, id, 1, "");
			expect(isComplete(restore(finished), id)).toBe(true);
		}
	},
);
