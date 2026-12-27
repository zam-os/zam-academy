import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { FINDS } from "../src/studio/fieldbook";
import { plain, praise } from "../src/studio/rich";
import { FORMER_LEVEL_1, FORMER_LEVEL_2 } from "../src/studio/former-level";
import {
	bonusTasks,
	isBonus,
	solvedKey,
	taskRow,
} from "../src/studio/stars";
import type {
	Control,
	Explore,
	OrderTask,
	Round,
	StepId,
} from "../src/studio/types";
import type { Lesson } from "../src/model/types";
import { PageNode } from "./mini-page";

/** What stands on the page, without soft hyphens and no-break spaces. */
const shown = (node: { textContent: string | null }): string =>
	(node.textContent ?? "").replace(/&shy;/g, "").replace(/\u00a0/g, " ");

/** A text of the lesson, read the same way. */
const read = (text: string): string => plain(text).replace(/\u00a0/g, " ");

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
	const url = new URL(`http://localhost/biologie-gymnasium-5/${route}`);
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
	vi.stubGlobal("scrollY", 0);
	vi.stubGlobal("innerHeight", 800);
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
			const button = all(".answer").find((b) => b.dataset.answer === text);
			if (!button) throw new Error(`Missing answer: ${text}`);
			button.click();
			await settled();
		},
		async write(text: string) {
			get("#short").enter(text);
			get("#typed").dispatchEvent(new Event("submit", { cancelable: true }));
			await settled();
		},
		async tap(parts: number[]) {
			for (const part of parts) get(`[data-segment="${part}"]`).click();
			await settled();
		},
		step: (step: StepId) => get(`[data-step="${step}"]`).click(),
		say: () => shown(get("#say p")),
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
const quick = (lesson: Lesson) => {
	const task = taskRow(lesson)[0];
	if (task.kind !== "choice") throw new Error("quick check");
	return task;
};
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&step=${step}`;
describe("Actual page event handlers", () => {
	it("refreshes the way when another tab finishes a lesson", async () => {
		const lesson = LESSONS[1];
		const app = await openApp();
		expect(app.get(".stage-count").textContent).toBe("0/10");
		const remote = app.read();
		const key = writingKey(lesson.id, 1);
		remote.quizDone.push(lesson.id);
		remote.workshopDone.push(lesson.id);
		remote.drafts[key] = "Dieser Text wurde im anderen Fenster verglichen.";
		remote.writingDone.push(key);
		// The other window still runs the first version.
		delete remote.earlier;
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#progress-strip").textContent).toContain(
			`1 von ${LESSONS.length}`,
		);
		expect(app.get(".stage-count").textContent).toBe("1/10");
		expect(
			app.get(`.lesson-link[data-lesson="${lesson.id}"]`).classList.contains("complete"),
		).toBe(true);
		await app.click("#continue");
		expect(app.url.hash).toContain("lesson=bg5-");
		expect(app.url.hash).not.toContain(`lesson=${lesson.id}`);
	});
	it("opens links and progress of the version with two levels", async () => {
		const lesson = LESSONS[0];
		const old = { ...freshProgress(), level: 2 };
		for (const level of [1, 2]) {
			const app = await openApp(
				`?from=zam#lesson=${lesson.id}&level=${level}&step=practice`,
				old,
			);
			expect(shown(app.get(".question"))).toBe(read(lesson.quiz.question));
			expect(app.all("#level")).toHaveLength(0);
			await app.answer(quick(lesson).answer);
			expect(app.url.hash).toBe(`#lesson=${lesson.id}&step=practice`);
			expect(app.url.searchParams.get("from")).toBe("zam");
			expect(app.read()).not.toHaveProperty("level");
		}
		const start = await openApp("?level=2&from=zam#level=2", old);
		await start.click("#continue");
		expect(start.url.hash).toContain(`lesson=${lesson.id}`);
		expect(start.url.href).not.toContain("level");
	});
	it("shows a lesson finished on the former level 1 as finished", async () => {
		const lesson = LESSONS[0];
		const old = {
			...freshProgress(),
			level: 1,
			quizDone: [lesson.id],
			goals: [1, 2, 3].map((goal) => `${lesson.id}:${goal}`),
			solved: FORMER_LEVEL_1[lesson.id]
				.split(" ")
				.map((task) => solvedKey(lesson.id, "1", task)),
		};
		const app = await openApp("", old);
		const link = () =>
			app.get(`.lesson-link[data-lesson="${lesson.id}"]`).classList;
		expect(link().contains("complete")).toBe(true);
		await app.click(`.lesson-link[data-lesson="${lesson.id}"]`);
		expect(app.read().earlier).toEqual([lesson.id]);
		expect(app.stars()).toEqual([true, true, false]);
		app.step("practice");
		expect(app.all("[data-page]").map((dot) => dot.textContent)).toEqual([
			"★",
			"★",
			"★",
			"★",
			"4",
			"5",
		]);
	});
	it.each(["bg5-mikroskop", "bg5-verdauung", "bg5-bestimmen"])(
		"helps with %s after a wrong answer without marking it correct",
		async (id) => {
			const lesson = lessonOf(id);
			const app = await openApp(at(lesson, "practice"));
			await app.answer(quick(lesson).wrong[0]);
			expect(app.say()).toBe(read(studioLesson(id).slips[0]));
			expect(app.read().quizDone).not.toContain(id);
			await app.answer(quick(lesson).answer);
			expect(app.say()).toBe(`Richtig! ${lesson.quiz.explanation}`);
			expect(app.read().quizDone).toContain(id);
		},
	);
	it("asks for an answer instead of judging an empty field", async () => {
		const lesson = lessonOf("bg5-arbeitstechniken");
		const app = await openApp(at(lesson, "practice"));
		await app.click('[data-page="4"]');
		await app.write("  ");
		expect(app.say()).toBe("Schreib zuerst deine Antwort in das Feld.");
		await app.write("4");
		expect(app.say()).toContain("Noch nicht.");
		expect(app.read().solved).toEqual([]);
		await app.write("0,5 g");
		expect(app.read().solved).toEqual([`${lesson.id}:bonus:bean`]);
	});
	it("keeps a solved task when the child tries a wrong answer later or turns the page", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		await app.answer(quick(lesson).answer);
		await app.answer(quick(lesson).wrong[0]);
		await app.click('[data-page="4"]');
		await app.click('[data-page="0"]');
		expect(app.read().quizDone).toEqual([lesson.id]);
	});
	it("never takes back what another tab has solved", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		const remote = app.read();
		remote.goals.push(`${lesson.id}:2`);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		await app.answer(quick(lesson).answer);
		expect(app.read().goals).toEqual([`${lesson.id}:2`]);
		expect(app.read().quizDone).toEqual([lesson.id]);
	});
	it("saves a fresh comparison even if this tab had already confirmed the same text", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "Ein unveränderter ausreichend langer Entwurf.";
		initial.writingDone.push(key);
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		for (const box of app.all(".criterion")) box.tick();
		await app.click("#accept");
		expect(app.read().writingDone).toContain(key);
	});
	it("shows a text changed in another tab and does not confirm it unread", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "Biologie untersucht Lebewesen und stellt Fragen.";
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all(".criterion")) box.tick();
		const remote = app.read();
		remote.drafts[key] = "Biologie fragt nach Lebewesen, und ich habe das geändert.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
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
		initial.drafts[writingKey(lesson.id, 1)] = "Das ist mein eigener Text über den Pausenhof.";
		initial.goals.push(`${lesson.id}:1`);
		const app = await openApp("", initial);
		await app.click("#reset");
		await app.click("#confirm-reset");
		expect(app.read()).toEqual({
			...freshProgress(),
			resetAt: expect.any(Number),
		});
	});
});

/* ---------- a child who gets everything right ---------- */
const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);
/** Sets sliders and buttons the way a child does it. */
function turnTo(app: App, controls: Control[], setting: number[]): void {
	controls.forEach((control, i) => {
		if (control.slider)
			app.get(`[data-slide="${i}"]`).enter(String(setting[i]));
		else app.get(`[data-control="${i}"][data-stop="${setting[i]}"]`).click();
	});
}
function explore(app: App, way: Explore): void {
	const press = (selector: string) => app.get(selector).click();
	if (way.kind === "beats") for (const _ of way.calls) press("#beat");
	if (way.kind === "choose")
		way.options.forEach((_, i) => press(`[data-try="${i}"]`));
	if (way.kind === "slide") app.get("#slide").enter(String(way.goal));
	if (way.kind === "finds")
		for (const spot of way.spots) press(`[data-find="${spot.id}"]`);
	if (way.kind === "tune") {
		const goal = settings(way.controls).find(way.goal);
		if (!goal) throw new Error("No setting reaches the goal");
		turnTo(app, way.controls, goal);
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
	if (round.kind === "tune")
		for (const order of round.orders) {
			const setting = settings(round.controls).find(order.fits);
			if (!setting) throw new Error(`No setting for ${order.text}`);
			turnTo(app, round.controls, setting);
			press("[data-check]");
		}
	if (round.kind === "spot")
		for (const call of round.calls) press(`[data-spot="${call.target}"]`);
	if (round.kind === "talk")
		for (const turn of round.turns)
			press(`[data-reply="${turn.options.findIndex((o) => o.strong)}"]`);
}
async function solveTask(app: App, lesson: Lesson, page: number): Promise<void> {
	const task = taskRow(lesson)[page];
	await app.click(`[data-page="${page}"]`);
	// The facts a task is about stand above its question, line by line.
	const lines = task.question.split("\n").map(read);
	expect(shown(app.get(".question"))).toBe(lines.pop());
	expect(app.all(".given").map(shown)).toEqual(
		lines.length ? [lines.join("")] : [],
	);
	// A tip stands above the required tasks only.
	expect(app.all(".tip")).toHaveLength(isBonus(lesson, page) ? 0 : 1);
	expect(app.all("#bonus-note")).toHaveLength(isBonus(lesson, page) ? 1 : 0);
	if (task.kind === "choice") await app.answer(task.answer);
	if (task.kind === "type") await app.write(task.answers[0]);
	if (task.kind === "tap") {
		await app.tap(task.answers);
		if (task.answers.length > 1) await app.click("#check");
	}
	if (task.kind === "order") {
		await app.tap(task.parts.map((_, i) => i));
		await app.click("#check");
	}
	expect(app.say()).toBe(read(praise(task.explain)));
}
const REQUIRED = [0, 1, 2, 3];
const BONUS = [4, 5];
describe("the whole way through a lesson", () => {
	it.each(STUDIO.map((s) => s.id))("%s", async (id) => {
		const lesson = lessonOf(id);
		const studio = studioLesson(id);
		const app = await openApp(`#lesson=${id}`);
		// The marks of the content files must never reach the page.
		const page = () => {
			const text = shown(app.get("#main"));
			expect(text).not.toMatch(/[~*]|NaN|undefined/);
			return text;
		};
		expect(app.stars()).toEqual([false, false, false]);

		expect(page()).toContain(read(studio.hook));
		expect(page()).not.toContain(read(studio.found));
		explore(app, studio.explore);
		expect(shown(app.get("#found"))).toBe(read(studio.found));

		app.step("understand");
		for (const piece of studio.pieces) {
			expect(shown(app.get(".lead"))).toBe(read(piece.text));
			page();
			await app.click("#step-next");
		}
		expect(shown(app.get(".memo"))).toContain(lesson.takeaway);

		app.step("workshop");
		for (const [i, round] of studio.rounds.entries()) {
			await app.click(`[data-page="${i}"]`);
			page();
			solveRound(app, round);
			page();
			await app.settled();
			expect(app.say()).toBe(read(round.done));
			expect(app.read().goals).toHaveLength(i + 1);
		}
		expect(app.stars()).toEqual([true, false, false]);

		app.step("practice");
		expect(shown(app.get("#row-note"))).toBe("");
		for (const task of REQUIRED) await solveTask(app, lesson, task);
		expect(app.stars()).toEqual([true, true, false]);
		expect(shown(app.get("#row-note"))).toBe(
			"Aufgaben geschafft! Dein Feldbuch bekommt eine neue Seite. Der Bonus ist freiwillig.",
		);
		expect(app.get("#step-next").textContent).toBe("Zum Bonus →");

		app.step("show");
		expect(shown(app.get(".field-page"))).toContain(FINDS[id]);
		expect(shown(app.get(".field-page"))).toContain(studio.note);

		// The third star is still open: the page offers the way to it.
		await app.click("#to-bonus");
		expect(
			app.get('[data-step="practice"]').getAttribute("aria-current"),
		).toBeTruthy();
		for (const task of BONUS) await solveTask(app, lesson, task);
		expect(app.stars()).toEqual([true, true, true]);
		expect(shown(app.get("#row-note"))).toBe("");
		page();

		app.step("show");
		expect(app.all("#to-bonus")).toHaveLength(0);

		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Seiten im Feldbuch`,
		);
		expect(
			app.get(`.lesson-link[data-lesson="${id}"]`).classList.contains("complete"),
		).toBe(true);
	});
});

describe("the bonus", () => {
	const lesson = lessonOf("bg5-zyklus-befruchtung");
	it("helps only after a wrong answer", async () => {
		for (const own of LESSONS) {
			const app = await openApp(at(own, "practice"));
			for (const page of BONUS) {
				const task = taskRow(own)[page];
				await app.click(`[data-page="${page}"]`);
				expect(shown(app.get("#step"))).not.toContain(read(task.tip));
				if (task.kind === "choice")
					for (const [i, wrong] of task.wrong.entries()) {
						await app.answer(wrong);
						expect(app.say()).toBe(read(task.hints?.[i] ?? ""));
					}
				if (task.kind === "type") await app.write("7");
				if (task.kind === "tap") {
					const wrong = task.segments
						.map((_, i) => i)
						.filter((i) => !task.answers.includes(i));
					await app.tap(wrong.slice(0, task.answers.length));
					await app.click("#check");
				}
				if (task.kind === "order") {
					await app.tap(task.parts.map((_, i) => i).reverse());
					await app.click("#check");
				}
				if (task.kind !== "choice")
					expect(app.say()).toBe(read(`Noch nicht. ${task.tip}`));
				expect(app.read().solved).toEqual([]);
			}
		}
	});
	it("numbers the steps in the order of the taps", async () => {
		const app = await openApp(at(lesson, "practice"));
		await app.click('[data-page="5"]');
		const ranks = () =>
			(taskRow(lesson)[5] as OrderTask).parts.map(
				(_, i) => app.get(`[data-segment="${i}"] .rank`).textContent,
			);
		await app.tap([3, 0, 1]);
		expect(ranks()).toEqual(["2. ", "3. ", "", "1. ", ""]);
		// A second tap takes the step out, and the others move up.
		await app.tap([3]);
		expect(ranks()).toEqual(["1. ", "2. ", "", "", ""]);
		await app.click("#check");
		expect(app.say()).toContain("Noch nicht.");
		await app.tap([2, 3, 4]);
		await app.click("#check");
		expect(app.say()).toContain("Richtig!");
		expect(app.all(".segment").every((s) => s.classList.contains("marked"))).toBe(
			true,
		);
	});
	it("shows no open task where the whole former level 2 was solved", async () => {
		const initial = freshProgress();
		initial.solved = FORMER_LEVEL_2[lesson.id]
			.split(" ")
			.map((task) => solvedKey(lesson.id, "2", task));
		const app = await openApp(at(lesson, "practice"), initial);
		const dots = app.all("[data-page]");
		expect(dots).toHaveLength(6);
		for (const dot of dots) {
			expect(dot.textContent).toBe("★");
			expect(dot.getAttribute("aria-label")).toMatch(/, geschafft$/);
		}
		expect(shown(app.get("#row-note"))).toContain("Aufgaben geschafft!");
	});
	it("keeps a lesson open whose level 2 was only half done before", async () => {
		const initial = freshProgress();
		initial.goals = [1, 2, 3].map((goal) => `${lesson.id}:${goal}`);
		initial.solved = FORMER_LEVEL_2[lesson.id]
			.split(" ")
			.slice(0, 2)
			.map((task) => solvedKey(lesson.id, "2", task));
		const app = await openApp(at(lesson, "practice"), initial);
		expect(app.stars()).toEqual([true, false, true]);
		for (const page of BONUS) await solveTask(app, lesson, page);
		expect(app.stars()).toEqual([true, false, true]);
		expect(app.get("#row-note").textContent).toBe("");
		await app.click("#back");
		expect(app.all(".lesson-link.complete")).toHaveLength(0);
	});
	it("names every task for a screen reader and says at once when it is done", async () => {
		const app = await openApp(at(lesson, "practice"));
		const labels = () =>
			app.all("[data-page]").map((dot) => dot.getAttribute("aria-label"));
		expect(labels()).toEqual([
			"Schnellcheck",
			"Aufgabe 1",
			"Aufgabe 2",
			"Aufgabe 3",
			"Bonus, Aufgabe 4",
			"Bonus, Aufgabe 5",
		]);
		await solveTask(app, lesson, 0);
		await solveTask(app, lesson, 5);
		expect(labels()[0]).toBe("Schnellcheck, geschafft");
		expect(labels()[5]).toBe("Bonus, Aufgabe 5, geschafft");
	});
	it("leads from the finished page to the open bonus task", async () => {
		const app = await openApp(at(lesson, "practice"));
		for (const page of [...REQUIRED, 4]) await solveTask(app, lesson, page);
		const initial = app.read();
		initial.goals = [1, 2, 3].map((goal) => `${lesson.id}:${goal}`);
		const shown = await openApp(at(lesson, "show"), initial);
		await shown.click("#to-bonus");
		expect(shown.get('[data-page="5"]').getAttribute("aria-current")).toBe("true");
		await solveTask(shown, lesson, 5);
		shown.step("show");
		expect(shown.all("#to-bonus")).toHaveLength(0);
	});
	it("offers more than ticking boxes", () => {
		const kinds = LESSONS.flatMap(bonusTasks).map((task) => task.kind);
		const count = (kind: string) => kinds.filter((k) => k === kind).length;
		expect(["choice", "tap", "order", "type"].map(count)).toEqual([68, 3, 4, 13]);
	});
});

describe("the second text", () => {
	const lesson = lessonOf("bg5-protokoll-diagramme");
	const write = async (app: App, text: string) => {
		app.get("#draft").enter(text);
		await app.click("#compare");
		for (const box of app.all(".criterion")) box.tick();
		await app.click("#accept");
	};
	it("stands on a page of its own and keeps its own draft", async () => {
		const app = await openApp(at(lesson, "show"));
		const { jobs } = studioLesson(lesson.id);
		expect(shown(app.get("#step h2"))).toBe(read(jobs[0]));
		expect(app.get(".task-prompt").textContent).toBe(lesson.tasks[1].prompt);
		await write(app, lesson.tasks[1].model);
		await app.click('[data-page="1"]');
		expect(shown(app.get("#step h2"))).toBe(read(jobs[1]));
		expect(app.get(".task-prompt").textContent).toBe(lesson.tasks[2].prompt);
		// Beginnings of sentences help with the first text only.
		expect(app.all("[data-start]")).toHaveLength(0);
		expect(app.get("#bonus-note").textContent).toBe(
			"Extra Noch ein Text, wenn du magst. Deine Lektion zählt auch ohne ihn.",
		);
		expect(app.get("#draft").value).toBe("");
		await write(app, lesson.tasks[2].model);
		expect(app.read().drafts).toEqual({
			[writingKey(lesson.id, 1)]: lesson.tasks[1].model,
			[writingKey(lesson.id, 2)]: lesson.tasks[2].model,
		});
		expect(app.read().writingDone).toHaveLength(2);
		expect(app.all("[data-page]").map((dot) => dot.textContent)).toEqual([
			"★",
			"★",
		]);
	});
	it("lets nobody pass it on the way to the next lesson", async () => {
		const app = await openApp(at(lesson, "show"));
		expect(app.get("#step-next").textContent).toBe("Zurück zur Station →");
		await app.click('[data-page="1"]');
		await app.click("#step-back");
		expect(app.get(".task-prompt").textContent).toBe(lesson.tasks[1].prompt);
		await app.click("#step-next");
		expect(app.url.hash).not.toContain("lesson=");
		expect(app.all(".lesson-link")).toHaveLength(LESSONS.length);
	});
});
