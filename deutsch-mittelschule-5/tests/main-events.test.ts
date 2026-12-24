import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { practiceTasks } from "../src/studio/stars";
import type { Explore, Round, StepId } from "../src/studio/types";
import type { Lesson, Level } from "../src/types";
import { PageNode } from "./mini-page";

// The real main.ts runs on the real index.html; mini-page.ts stands in for the
// browser. The page is opened in the calm view, so nothing waits for motion.
async function openApp(route = "", initial = freshProgress()) {
	vi.resetModules();
	const stored = new Map<string, string>([
		[STORAGE_KEY, JSON.stringify(initial)],
	]);
	const root = new PageNode("html");
	root.dataset.motion = "calm";
	const body = new PageNode("body");
	root.append(body);
	body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(shell)?.[1] ?? "";
	const url = new URL(`http://localhost/deutsch-mittelschule-5/${route}`);
	vi.stubGlobal("document", {
		documentElement: root,
		body,
		createElement: (tag: string) => new PageNode(tag),
		querySelector: (q: string) => root.querySelector(q),
		querySelectorAll: (q: string) => root.querySelectorAll(q),
	});
	vi.stubGlobal(
		"window",
		Object.assign(new EventTarget(), { scrollTo: vi.fn() }),
	);
	vi.stubGlobal("scrollBy", vi.fn());
	vi.stubGlobal("location", url);
	vi.stubGlobal("history", {
		replaceState: (_data: unknown, _title: string, next: string) => {
			url.href = new URL(next, url).href;
		},
	});
	vi.stubGlobal("localStorage", {
		getItem: (key: string) => stored.get(key) ?? null,
		setItem: (key: string, value: string) => void stored.set(key, value),
	});
	vi.stubGlobal("navigator", {});
	vi.stubGlobal("matchMedia", () => ({ matches: false }));
	await import("../src/main");
	const all = (selector: string) => root.querySelectorAll(selector);
	const get = (selector: string): PageNode => {
		const node = root.querySelector(selector);
		if (!node) throw new Error(`Missing on the page: ${selector}`);
		return node;
	};
	const settled = async () => {
		for (let i = 0; i < 4; i++) await Promise.resolve();
	};
	return {
		url,
		stored,
		all,
		get,
		settled,
		async click(selector: string) {
			get(selector).click();
			await settled();
		},
		async answer(text: string) {
			const button = all(".answer").find((b) => b.textContent === text);
			if (!button) throw new Error(`Missing answer: ${text}`);
			button.click();
			await settled();
		},
		async level(level: Level) {
			get("#level").enter(String(level), "change");
			await settled();
		},
		step: (step: StepId) => get(`[data-step="${step}"]`).click(),
		say: () => get("#say p").textContent,
		stars: () => all("#stars .star").map((s) => s.classList.contains("on")),
		read: () => JSON.parse(stored.get(STORAGE_KEY) ?? "null"),
	};
}
type App = Awaited<ReturnType<typeof openApp>>;
afterEach(() => vi.unstubAllGlobals());

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&level=1&step=${step}`;
const wrongOf = (lesson: Lesson, i: number) =>
	lesson.cases[i].options.find((o) => o !== lesson.cases[i].answer) ?? "";

describe("Actual page event handlers", () => {
	it("refreshes the whole path after a delayed merge adopts another tab's completion", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(`#lesson=${lesson.id}`);
		const remote = app.read();
		const key = writingKey(lesson.id, 1);
		remote.quizDone.push(lesson.id);
		remote.cases[lesson.id] = lesson.cases.map((c) => c.answer);
		remote.drafts[key] =
			"Dieser Entwurf wurde im anderen Tab fertig verglichen.";
		remote.writingDone.push(key);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		let finish: (() => void) | undefined;
		vi.stubGlobal("navigator", {
			locks: {
				request: (_name: string, work: () => boolean) =>
					new Promise<boolean>((resolve) => {
						finish = () => resolve(work());
					}),
			},
		});
		await app.click("#back");
		expect(app.get(".stage-count").textContent).toBe("0/8");
		if (!finish) throw new Error("Missing queued save");
		finish();
		await vi.waitFor(() => {
			expect(app.get("#progress-strip").textContent).toContain(
				`1 von ${LESSONS.length}`,
			);
			expect(app.get(".stage-count").textContent).toBe("1/8");
			expect(
				app
					.get(`[data-lesson="${lesson.id}"]`)
					.classList.contains("complete"),
			).toBe(true);
		});
		vi.stubGlobal("navigator", {});
		await app.click("#continue");
		expect(app.url.hash).toContain(`lesson=${LESSONS[1].id}`);
	});
	it.each(["?level=1&from=zam", "#level=1"])(
		"clears stale level routes after a select change: %s",
		async (route) => {
			const app = await openApp(route);
			await app.level(2);
			expect(app.url.hash).toBe("");
			expect(app.url.searchParams.has("level")).toBe(false);
			expect(app.read().level).toBe(2);
			expect(app.get("#level").value).toBe("2");
			if (route.includes("from=zam"))
				expect(app.url.searchParams.get("from")).toBe("zam");
		},
	);
	it.each(["d5-kommas", "d5-woertliche-rede", "d5-interview"])(
		"helps with %s after a wrong click without marking it correct",
		async (id) => {
			const lesson = lessonOf(id);
			const app = await openApp(at(lesson, "practice"));
			await app.answer(lesson.quiz.wrong[0]);
			expect(app.say()).toContain("Noch nicht.");
			expect(app.read().quizDone).not.toContain(id);
			await app.answer(lesson.quiz.answer);
			expect(app.say()).toBe(`Richtig! ${lesson.quiz.explanation}`);
			expect(app.read().quizDone).toContain(id);
		},
	);
	it("keeps a solved case when the child tries a wrong answer later or changes the level", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.cases[lesson.id] = lesson.cases.map((c) => c.answer);
		const app = await openApp(at(lesson, "practice"), initial);
		await app.click('[data-page="1"]');
		await app.answer(wrongOf(lesson, 0));
		expect(app.say()).toContain("Noch nicht.");
		await app.level(2);
		await app.level(1);
		expect(app.read().cases[lesson.id]).toEqual(initial.cases[lesson.id]);
	});
	it("never takes back what another tab has solved", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		const remote = app.read();
		remote.quizDone.push(lesson.id);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		await app.answer(lesson.quiz.wrong[0]);
		await app.click('[data-page="1"]');
		await app.answer(lesson.cases[0].answer);
		expect(app.read().quizDone).toContain(lesson.id);
		expect(app.read().cases[lesson.id][0]).toBe(lesson.cases[0].answer);
	});
	it("saves a fresh comparison even if this tab had already confirmed the same text", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "Ein unveränderter ausreichend langer Entwurf.";
		initial.writingDone.push(key);
		const app = await openApp(at(lesson, "show"), initial);
		const remote = app.read();
		remote.writingDone = [];
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		await app.click("#compare");
		for (const box of app.all(".criterion")) box.tick();
		await app.click("#accept");
		expect(app.read().writingDone).toContain(key);
	});
	it("shows a text changed in another tab and does not confirm it unread", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "Der ursprüngliche Text für diesen Vergleich.";
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all(".criterion")) box.tick();
		const remote = app.read();
		remote.drafts[key] = "Der geänderte Text aus einem anderen Tab.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		await app.click("#accept");
		expect(app.read().writingDone).not.toContain(key);
		expect(app.get("#draft").value).toBe(remote.drafts[key]);
		expect(app.get("#comparison").innerHTML).toBe("");
		expect(app.get("#writing-status").textContent).toContain("anderen Tab");
	});
	it("shows where a text stays next to every text field", async () => {
		for (const lesson of LESSONS) {
			const app = await openApp(at(lesson, "show"));
			expect(app.get(".privacy").textContent).toContain(
				"eigenes Benutzerkonto",
			);
		}
	});
	it("deletes texts and stars on reset", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.drafts[writingKey(lesson.id, 1)] = "Mein ganz eigener Text.";
		initial.goals.push(`${lesson.id}:1`);
		const app = await openApp("", initial);
		await app.click("#reset");
		await app.click("#confirm-reset");
		expect(app.read()).toEqual(freshProgress());
	});
});

/* ---------- a child who gets everything right ---------- */
function explore(app: App, way: Explore | undefined, scene: string): void {
	const press = (selector: string) => app.get(selector).click();
	if (!way) {
		if (scene === "rain") {
			app.get("#rain").enter("90");
			press("#guess .word");
		}
		if (scene === "melody") for (let i = 0; i < 3; i++) press("#beat");
		if (scene === "torch") for (const f of app.all("[data-find]")) f.click();
		if (scene === "train")
			for (const s of ['[data-wagon="verb"]', '[data-shift="-1"]', "[data-go]"])
				press(s);
		return;
	}
	if (way.kind === "beats") for (const _ of way.calls) press("#beat");
	if (way.kind === "choose")
		way.options.forEach((_, i) => press(`[data-try="${i}"]`));
	if (way.kind === "slide") app.get("#slide").enter(String(way.goal));
	if (way.kind === "finds")
		for (const spot of way.spots) press(`[data-find="${spot.id}"]`);
	if (way.kind === "words") {
		const picks = way.goal.split(" ").map((part) => part.slice(1));
		way.slots.forEach((slot, i) => {
			if (Array.isArray(slot))
				press(`[data-slot="${i}"][data-word="${picks.shift()}"]`);
		});
	}
}
function solveRound(app: App, round: Round): void {
	const press = (selector: string) => app.get(selector).click();
	if (round.kind === "place")
		for (const card of round.cards.filter((c) => c.zone)) {
			press(`[data-card="${card.id}"]`);
			press(`[data-zone="${card.zone}"]`);
		}
	if (round.kind === "mark")
		round.segments
			.flatMap((s, i) => (s.target ? [i] : []))
			.slice(0, round.need)
			.forEach((i) => press(`[data-segment="${i}"]`));
	if (round.kind === "mixer")
		round.lines.forEach((line, i) =>
			press(
				`[data-line="${i}"][data-option="${line.options.findIndex((o) => o.strong)}"]`,
			),
		);
	if (round.kind === "shunt") {
		// Three times another Satzglied leads, always with the verb behind it.
		const orders = [
			["time", "verb", "subject", "dative", "place", "accusative"],
			["subject", "verb", "dative", "time", "place", "accusative"],
			["place", "verb", "subject", "dative", "time", "accusative"],
		];
		const now = () => app.all("[data-wagon]").map((w) => w.dataset.wagon);
		for (const order of orders) {
			order.forEach((id, to) => {
				if (now()[to] === id) return;
				press(`[data-wagon="${id}"]`);
				while (now()[to] !== id) press('[data-shift="-1"]');
				press(`[data-wagon="${id}"]`);
			});
			press("[data-go]");
		}
	}
}
async function practise(app: App, lesson: Lesson, level: Level): Promise<void> {
	const tasks = practiceTasks(lesson, level);
	for (const [i, task] of tasks.entries()) {
		await app.click(`[data-page="${i}"]`);
		expect(app.get(".question").textContent).toBe(task.question);
		if (task.kind === "choice") await app.answer(task.answer);
		else {
			for (const answer of task.answers)
				app.get(`[data-segment="${answer}"]`).click();
			if (task.answers.length > 1) app.get("#check").click();
			await app.settled();
		}
		expect(app.say()).toBe(`Richtig! ${task.explain}`);
	}
}
describe("the whole way through a lesson", () => {
	it.each(STUDIO.map((s) => s.id))("%s", async (id) => {
		const lesson = lessonOf(id);
		const studio = studioLesson(id);
		const app = await openApp(`#lesson=${id}&level=1`);
		const page = () => app.get("#main").textContent;
		expect(app.stars()).toEqual([false, false, false]);

		expect(page()).toContain(studio.hook);
		expect(page()).not.toContain(studio.found);
		explore(app, studio.explore, studio.scene);
		expect(app.get("#found").textContent).toBe(studio.found);

		app.step("understand");
		for (const piece of studio.pieces) {
			expect(app.get(".lead").textContent).toBe(piece.text);
			await app.click("#step-next");
		}
		expect(app.get(".memo").textContent).toContain(lesson.takeaway);

		app.step("workshop");
		for (const [i, round] of studio.rounds.entries()) {
			await app.click(`[data-page="${i}"]`);
			solveRound(app, round);
			await app.settled();
			expect(app.say()).toBe(round.done);
			expect(app.read().goals).toHaveLength(i + 1);
		}
		expect(app.stars()).toEqual([true, false, false]);

		app.step("practice");
		await practise(app, lesson, 1);
		expect(app.stars()).toEqual([true, true, false]);

		app.step("show");
		const model = lesson.tasks[1].model;
		if (lesson.stage === "schreiben") {
			expect(app.all(".clipping")).toHaveLength(0);
			app.get("#draft").enter(model);
			await app.click("#compare");
			for (const box of app.all(".criterion")) box.tick();
			await app.click("#accept");
		}
		expect(app.get(".clipping").textContent).toContain(studio.headline);

		await app.level(2);
		app.step("practice");
		await practise(app, lesson, 2);
		expect(app.stars()).toEqual([true, true, true]);
		// The recordings are inlined and may hold any letters.
		const markup = app.get("#main").innerHTML.replace(/data:[^"]*/g, "");
		expect(/NaN|undefined/.exec(markup)).toBeNull();

		await app.level(1);
		await app.click("#back");
		expect(app.get(".paper-lead").textContent).toBe(studio.headline);
	});
});
