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
		expect(STORAGE_KEY).toBe("englisch_gym6_academy_progress_v1");
		const id = "e6-station",
			half = "e6-weather",
			audio = "e6-listening",
			draft = "\n\nGreetings from the station!";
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

// The clues come from the rendered task. Keep the answer key independent
// of answer order and of the hints, which are hidden until the first error.
const cases: Record<string, [RegExp, string][]> = {
	station: [
		[/11:30.*11:45.*Minuten/, "15"],
		[/nur hin.*York/, "A single to York, please."],
	],
	weather: [
		[/Saturday: showers.*Sunday: sunny/, "Sunday is the dry day."],
		[/sofort.*will.*close/, "I'll close it."],
	],
	directions: [
		[/left.*pharmacy.*right.*museum.*rechts/, "The museum"],
		[/right from King's Road.*Rückweg/, "Turn left into King’s Road."],
	],
	doctor: [
		[
			/shouldn't go to football training/,
			"~Leo soll heute beim Training aussetzen.",
		],
		[/Frage.*I should stay at home/, "Should I stay at home?"],
	],
	listening: [
		[/6:30.*6:05/, "25"],
		[/6:30 outside the main gate.*6:10/, "6:30 outside the main gate."],
	],
	"past-progressive": [
		[/I danced.*While Ben was cooking/, "was dancing"],
		[/Kamera.*mitten.*Lauf/, "I was running when my camera fell."],
	],
	"present-perfect": [
		[/eat.*present perfect.*dog/, "has eaten"],
		[/packed.*found.*haven't printed.*ticket/, "Her printed ticket"],
	],
	"past-or-perfect": [
		[/lost my key.*yesterday/, "I lost my key yesterday."],
		[/jetzt nicht ins Haus.*Ergebnis/, "I've lost my key. It's gone."],
	],
	"story-writing": [
		[/duck stole half.*ganzes Sandwich/, "I've got half a sandwich left."],
		[/steal.*simple past/, "stole"],
	],
	"sport-music": [
		[
			/bekommt.*Trommel.*wird Musikerin/,
			"She gets a drum and becomes a musician.",
		],
		[/take part.*Tom.*simple present/, "takes part"],
	],
	adjectives: [
		[/Bike 35.*Train 12.*Bus 25/, "The train takes the least time."],
		[/höchste Stufe.*exciting.*Artikel/, "the most exciting"],
	],
	relatives: [
		[/Platform 3 goes to Exeter.*Ticket steht Exeter/, "Platform 3"],
		[
			/Relativpronomen.*I see a train.*goes to Bath/,
			"I see a train that goes to Bath.",
		],
	],
	"contact-clauses": [
		[/Kürze.*film that we watched was funny/, "The film we watched was funny."],
		[/sailor who found the map that I lost/, "~Nur that"],
	],
	indefinites: [
		[/Every visitor.*map.*sieben/, "7"],
		[/frei.*occupied.*Neither room/, "is occupied"],
	],
	connectors: [
		[/Behalte although.*but I kept/, "but"],
		[/tea.*juice.*Wünsche/, "I wanted tea, while Jo wanted juice."],
	],
	modals: [
		[/selbst das Fenster.*Erlaubnis/, "May I open the window?"],
		[/might.*She mights to arrive late/, "She might arrive late."],
	],
	substitutes: [
		[/Large bags are not allowed/, "Taking a large bag inside."],
		[/Erlaubnis.*be allowed to.*yesterday/, "were allowed to"],
	],
	"conditional-1": [
		[/10:00.*9:40/, "20"],
		[/allgemeine Regel/, "If ice gets warm enough, it melts."],
	],
	"question-tags": [
		[/Mia and Jo aren't late.*positiven/, "are they?"],
		[/Antwort wirklich nicht/, "~Am Ende fragend nach oben gehen."],
	],
	"prep-questions": [
		[/you.*looking for a map.*What/, "What are you looking for?"],
		[/Gesprächspartner.*nicht das Thema/, "Who are you talking to?"],
	],
	cornwall: [
		[/Hochland.*Süden/, "Bodmin Moor, then Lizard Point."],
		[/The cliff is steep.*Plural/, "The cliffs are steep."],
	],
	"lake-district": [
		[/978.*900.*höher/, "78"],
		[/segeln.*höchsten Gipfel/, "Windermere → Scafell Pike"],
	],
	"romans-wall": [
		[/AD 43.*AD 122.*Jahre/, "79"],
		[/startest in Wallsend.*anderen Ende/, "West to Bowness-on-Solway."],
	],
	"bath-names": [
		[/keltischen Sprachspur/, "Avon and Kernow"],
		[/build.*simple past/, "built"],
	],
	"city-country": [
		[/Owen lives in a village.*Dorf/, "Owen"],
		[
			/Amina: Buses run every few minutes.*Straße/,
			"Buses run often on Amina's street.",
		],
	],
	florida: [
		[/Golf zum Atlantik/, "East to the Atlantic coast."],
		[/neun.*zwei Dritteln/, "6"],
	],
	rockies: [
		[/Two hours.*one hour.*18:00/, "Start at 14:30 and finish at 17:30."],
		[/high.*than those hills/, "higher"],
	],
	"us-regions": [
		[/six states.*twelve states.*jedem Staat/, "18"],
		[/Boston.*Chicago/, "Northeast → Midwest"],
	],
	"daily-comparison": [
		[/Sophia writes to Noah.*Schlusszeile/, "Best wishes, Sophia"],
		[/while.*I cycle.*Noah walks/, "I cycle, while Noah walks."],
	],
	"current-events": [
		[/12 May.*checked on 3 May/, "3 May"],
		[/school band will play in Bath/, "School band to play in Bath"],
	],
	"flyer-website": [
		[/Adults £8.*Children £4.*Zwei Erwachsene.*ein Kind/, "20"],
		[
			/replica helmet.*letters from Roman soldiers/,
			"Discover life in a Roman fort!",
		],
	],
	"menu-recipe": [
		[/six pancakes.*250.*verdoppelst/, "500"],
		[/Whisk.*Heat.*pour/, "Mix, heat, pour."],
	],
	"picture-talk": [
		[/every day.*now.*boy rides his bike/, "The boy is riding his bike now."],
		[
			/Vorne.*zwei Boote.*dahinter.*Turm/,
			"There are boats in front and a tower behind them.",
		],
	],
	"short-talk": [
		[/Dank.*Einladung zu Fragen/, "Thanks for listening. Any questions?"],
		[
			/Start of construction.*AD 122.*northern England/,
			"Work began in northern England in AD 122.",
		],
	],
	poem: [
		[/Unbelebtes als Menschen/, "The lake whispered a secret."],
		[/cloud.*hills.*crowd.*daffodils.*Reimbuchstaben/, "ABAB"],
	],
	"mediation-oral": [
		[
			/Under 14s.*adult.*Caps required.*13.*schnellen Bahn/,
			"An adult and a swimming cap.",
		],
		[/reception.*Ankunft.*Zimmerschlüssel/, "The desk where you check in."],
	],
	"mediation-written": [
		[/£5 before Friday.*£7.*Mittwoch.*Kasse/, "12"],
		[
			/17:15 Documentary followed by a Q&A/,
			"Come at 17:15 for the film with a Q&A.",
		],
	],
	intonation: [
		[/need.*Vergangenheit.*Silben/, "needed 2"],
		[/Reihenfolge.*\/t\/.*\/d\/.*\/ɪd\//, "helped, cleaned, wanted"],
	],
	"word-building": [
		[/-er.*swim.*Mehrzahl/, "swimmers"],
		[/past simple wrote.*Yesterday I/, "wrote"],
	],
	"language-links": [
		[/bekommt.*Fahrrad geschenkt/, "I'm getting a bike as a present."],
		[/nicht zahlen.*Emma must pay.*have to/, "Emma does not have to pay."],
	],
};
describe("bonus transfer", () => {
	it.each(LESSONS)(
		"uses both clues and accepts independent solutions in $id",
		(l) => {
			const checks = cases[l.id.slice(3)];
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

it("recomputes time, price, volume, date and height differences from the text", () => {
	const task = (name: string) => practiceTasks(findLesson("e6-" + name)!)[4];
	const visible = (t: PracticeTask) => [t.excerpt, t.question].join(" ");
	for (const [name, from, to] of [
		["station", 0, 1],
		["listening", 2, 0],
		["conditional-1", 2, 1],
	] as const) {
		const t = task(name);
		const minutes = Array.from(
			visible(t).matchAll(/(\d+):(\d+)/g),
			([, h, m]) => 60 * Number(h) + Number(m),
		);
		expect(solves(t, String(minutes[to] - minutes[from])), name).toBe(true);
	}
	for (const [name, recompute] of [
		["lake-district", (a, b) => a - b],
		["romans-wall", (a, b) => b - a],
		["flyer-website", (a, b) => 2 * a + b],
		["menu-recipe", (a) => 2 * a],
		["mediation-written", (a, b) => a + b],
	] as [string, (x: number, y: number) => number][]) {
		const t = task(name);
		const [x, y] = (visible(t).match(/\d+/g) ?? []).map(Number);
		expect(solves(t, String(recompute(x, y))), name).toBe(true);
	}
});
