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
		expect(STORAGE_KEY).toBe("englisch_ms6_academy_progress_v1");
		const id = "e6m-uk-countries-cities",
			half = "e6m-usa-states-capital",
			audio = "e6m-answering-machine",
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

// The clues come from the rendered task. Keep the answer key independent
// of answer order and of the hints, which are hidden until the first error.
const cases: Record<string, [RegExp, string][]> = {
	"uk-countries-cities": [
		[
			/London.*south.*Birmingham.*central.*Manchester.*north/,
			"London, Birmingham, Manchester",
		],
		[/Hauptstädte im UK außerhalb Englands/, "Belfast – Cardiff"],
	],
	"usa-states-capital": [
		[
			/Seattle.*west.*Chicago.*Midwest.*New York.*north-east/,
			"Seattle – Chicago – New York",
		],
		[/Washington State.*US-Hauptstadt/, "Send it to the west coast."],
	],
	"youth-hostel-check-in": [
		[/Two friends.*Monday.*Thursday morning/, "Guests: two. Nights: three."],
		[/8:45.*bis 9/, "15"],
	],
	"souvenir-newsagent": [
		[/Two postcards.*one pound forty.*comic.*two pounds ten/, "3.50"],
		[/6,50.*zwanzig/, "Can I have £13.50 back, please?"],
	],
	"directions-listening": [
		[
			/park is east.*hostel is west.*Vom Park/,
			"Cross the bridge and walk west.",
		],
		[/nach Norden.*nach Osten/, "Turn right."],
	],
	"sounds-connected-ipa": [
		[/Vokal gleich.*Anfangslaut wechselt/, "sheep – cheap"],
		[/a ship.*einen Laut.*Tier/, "sheep"],
	],
	"routines-problems": [
		[/zehn Minuten vor.*7:45/, "7:35"],
		[/7:44.*7:42/, "I missed the bus by two minutes."],
	],
	"room-flat-prepositions": [
		[
			/shelf is above the bed.*Lampe.*auf das Regal/,
			"The lamp is above the bed.",
		],
		[
			/Stuhl steht neben dem Bett.*Kiste unter dem Stuhl/,
			"The box is below the chair next to the bed.",
		],
	],
	"clothes-wellbeing": [
		[/sore throat.*head is fine/, "~Der Hals tut weh."],
		[/What are you wearing/, "A coat and a scarf."],
	],
	"hometown-weather": [
		[/typisches Klima/, "Winters are usually cold."],
		[/valley by a river/, "Landscape"],
	],
	"lost-notices-signs": [
		[/pass for Year 6.*sechsten/, "A Year 6 bus pass"],
		[/after 4 pm.*15:45/, "Call at 4:15 pm."],
	],
	"answering-machine": [
		[/14 Uhr.*14:30/, "30"],
		[/14 Uhr um 20 Minuten.*hinten.*14:15/, "I'll be five minutes early."],
	],
	"school-clubs": [
		[/Art club: 6.*choir: 9.*fehlen/, "3"],
		[
			/to 4:15 pm.*16 Uhr.*bis zum Schluss/,
			"~Nein, die AG endet erst um 16:15 Uhr.",
		],
	],
	"class-trip-camp": [
		[/Hi Mum and Dad.*Ben.*Antwort der Eltern/, "Dear Ben, enjoy your trip!"],
		[/Tomorrow.*castle.*Mittwoch/, "We'll see a castle on Thursday."],
	],
	"school-festival-notes": [
		[/5 pm.*45 minutes.*endet/, "5:45 pm"],
		[/2 pm.*30 minutes.*2:45 pm/, "15"],
	],
	"dictionary-grammar-help": [
		[/My watch is light.*Wortarten/, "noun – adjective"],
		[/We will watch the match/, "watch (v.) · will-future"],
	],
	"clusters-internationalisms": [
		[/Travel → Places/, "youth hostel, souvenir shop"],
		[/chocolate.*cioccolata/, "~Ähnlicher Klang, andere Schreibung"],
	],
	"learning-strategies": [
		[/Adults £8, children £4.*Zwei Kinder und eine erwachsene/, "16"],
		[/Dauer einer Tour/, "Tour length: 40 minutes"],
	],
	"sports-events": [
		[/Long jump 2–2:45 pm.*2:20 pm/, "The long jump"],
		[/3:45 pm.*15 Minuten/, "4 pm"],
	],
	"reading-tv-digital": [
		[/19:20.*19:30/, "10"],
		[/später anrufen.*7:30 pm UK time/, "Could we talk at eight instead?"],
	],
	"holidays-travel": [
		[/Vergangenheit.*visit a park.*Last summer/, "visited"],
		[
			/opposite a sandy beach.*road ran between.*Ferienhaus zum Strand/,
			"I cross the road to the beach.",
		],
	],
	"festivals-uk-usa": [
		[/November 2025.*Thanksgiving/, "27 November"],
		[/UK: fireworks.*USA: fireworks/, "Both can have fireworks."],
	],
	"mediation-leisure": [
		[/11–13, £5.*12–15, £9.*elf.*sechs Pfund/, "~Der Fotospaziergang passt."],
		[/12:30 pm.*2–4 pm.*zwischen/, "~Eineinhalb Stunden"],
	],
	"creative-poems-profiles": [
		[/boat.*Reim/, "coat"],
		[/swim.*Likes: .* in the sea/, "swimming"],
	],
	"numbers-to-1000": [
		[/240.*86.*Gesamtzahl/, "three hundred and twenty-six"],
		[/seven hundred and sixteen.*nächste/, "717"],
	],
	"ordinals-dates": [
		[/21\. Juni.*Zwei Tage später/, "The twenty-third of June."],
		[/Tag nach.*thirtieth of April/, "1st"],
	],
	"plurals-quantities-genitive": [
		[/zwei Schachteln.*two .* of biscuits/, "boxes"],
		[/Sam’s bike.*Tasche.*Mia/, "Mia's bag"],
	],
	"object-indefinite-demo": [
		[/Du und Leo.*give .* the ball/, "us"],
		[/Handschuhe.*direkt vor dir/, "Are these your gloves? Yes, I need them."],
	],
	"phrasal-collocations-gerund": [
		[/enjoys .* photos.*take/, "taking"],
		[/suchst die Jacke.*danach an/, "I look for my jacket and put it on."],
	],
	"prepositions-conjunctions": [
		[/aus Glasgow.*über Wales/, "A book about Wales by a writer from Glasgow"],
		[/folgst du der Straße.*Walk .* the street/, "along"],
	],
	"adjectives-comparison": [
		[
			/A misst 45 m.*B und C jeweils 60 m/,
			"B is as tall as C and taller than A.",
		],
		[/bad.*than the old route/, "worse"],
	],
	"modals-can-must-have-to": [
		[
			/don't have to wear a cap.*can't wear shoes/,
			"~Mit Kappe und ohne Schuhe eintreten.",
		],
		[/Mia must pack.*Mia has got/, "to pack"],
	],
	"present-progressive": [
		[/Ben is reading now.*Frage/, "Is Ben reading now?"],
		[/deine Schwester.*Fotografieren.*wir/, "We're taking photos now."],
	],
	"simple-vs-progressive": [
		[
			/sonst Bus.*gerade zu Fuß/,
			"He normally takes the bus, but now he's walking.",
		],
		[/She drives.*Look! She/, "is driving"],
	],
	"will-future": [
		[/sagt.*ab.*Will Lia come.*verneinte/, "No, she will not."],
		[/Saturday: rain.*Sunday: sunny.*ersten sonnigen/, "We'll go on Sunday."],
	],
	"adverbs-svo-place-time": [
		[
			/Verneine.*We met Tim at the station yesterday/,
			"We did not meet Tim at the station yesterday.",
		],
		[
			/selten läuft.*immer pünktlich/,
			"Tom seldom runs, but he is always on time.",
		],
	],
};

describe("transfer from the two bonus scenarios", () => {
	it.each(LESSONS)("answers both prompts from their clues in $id", (l) => {
		const pair = cases[l.id.slice(4)];
		expect(pair).toHaveLength(2);
		for (const [index, [clues, expected]] of pair.entries()) {
			const task = practiceTasks(l)[index + 4];
			expect([task.excerpt, task.question].join(" ").normalize("NFKC")).toMatch(
				clues,
			);
			if ("answers" in task)
				expect(solves(task, expected), expected).toBe(true);
			else
				expect(
					[task.answer, ...task.wrong].filter(
						(a) => a.normalize("NFKC") === expected,
					),
				).toEqual([task.answer]);
		}
	});
	it("derives durations, prices, numbers of pupils and calendar dates from the prompts", () => {
		const bonus = (id: string, n = 0) =>
			practiceTasks(findLesson("e6m-" + id)!)[4 + n];
		const numbers = (t: PracticeTask) =>
			([t.excerpt, t.question].join(" ").match(/\d+/g) ?? []).map(Number);
		for (const t of [
			bonus("youth-hostel-check-in", 1),
			bonus("answering-machine"),
			bonus("reading-tv-digital"),
		]) {
			const times = Array.from(
				t.question.matchAll(/(\d+)(?::(\d+))?\s*Uhr/g),
				([, hour, minute]) => Number(hour) * 60 + Number(minute ?? 0),
			);
			expect(times).toHaveLength(2);
			const elapsed = times[1] - times[0];
			expect(solves(t, String(elapsed))).toBe(true);
		}
		const clubs = bonus("school-clubs");
		const [art, choir] = numbers(clubs);
		expect(solves(clubs, String(choir - art))).toBe(true);
		const family = bonus("learning-strategies");
		const [adult, child] = numbers(family);
		expect(solves(family, String(adult + 2 * child))).toBe(true);
		const money = bonus("souvenir-newsagent", 1);
		const [pounds, pence] = numbers(money);
		expect(
			solves(
				money,
				`Can I have £${((2000 - pounds * 100 - pence) / 100).toFixed(2)} back, please?`,
			),
		).toBe(true);
		const thanksgiving = bonus("festivals-uk-usa");
		const [year, ...thursdays] = numbers(thanksgiving);
		const days = Array.from({ length: 30 }, (_, i) => i + 1).filter(
			(d) => new Date(Date.UTC(year, 10, d)).getUTCDay() === 4,
		);
		expect(thursdays).toEqual(days);
		expect(solves(thanksgiving, days[3] + " November")).toBe(true);
	});
});

// v0.0 stored one group mark, even for the twelve groups with three inputs.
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
				listening: { [id]: "partner" },
				drafts,
				writingDone: [id + ":2"],
			};
			const restore = (value: unknown) => parseProgress(JSON.stringify(value));
			const p = restore(saved);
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
