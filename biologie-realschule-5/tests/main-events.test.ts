import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { plain } from "../src/studio/rich";
import { FORMER_LEVEL_1, FORMER_LEVEL_2 } from "../src/studio/former-level";
import {
	bonusTasks,
	isBonus,
	solvedKey,
	taskRow,
} from "../src/studio/stars";
import type { Explore, OrderTask, Round, StepId } from "../src/studio/types";
import type { Lesson } from "../src/types";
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
	const url = new URL(`http://localhost/biologie-realschule-5/${route}`);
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
	`#lesson=${lesson.id}&step=${step}`;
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
		expect(app.get(".stage-count").textContent).toBe("0/7");
		if (!finish) throw new Error("Missing queued save");
		finish();
		await vi.waitFor(() => {
			expect(app.get("#progress-strip").textContent).toContain(
				`1 von ${LESSONS.length}`,
			);
			expect(app.get(".stage-count").textContent).toBe("1/7");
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
	it("opens links and progress of the version with two levels", async () => {
		const lesson = LESSONS[0];
		const old = { ...freshProgress(), level: 2 };
		for (const level of [1, 2]) {
			const app = await openApp(
				`?from=zam#lesson=${lesson.id}&level=${level}&step=practice`,
				old,
			);
			expect(app.get(".question").textContent).toBe(lesson.quiz.question);
			expect(app.all("#level")).toHaveLength(0);
			await app.answer(lesson.quiz.answer);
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
			cases: { [lesson.id]: lesson.cases.map((c) => c.answer) },
			goals: [1, 2, 3].map((goal) => `${lesson.id}:${goal}`),
		};
		const app = await openApp("", old);
		const link = () => app.get(`[data-lesson="${lesson.id}"]`).classList;
		expect(link().contains("complete")).toBe(true);
		await app.settled();
		expect(app.read().solved).toEqual([solvedKey(lesson.id, "1", FORMER_LEVEL_1)]);
		await app.click(`[data-lesson="${lesson.id}"]`);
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
	it.each(["b5-mikroskop", "b5-zelle-grundbaustein", "b5-nutzpflanzen-getreide"])(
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
	it("asks for an answer instead of judging an empty field", async () => {
		const lesson = lessonOf("b5-geraete");
		const app = await openApp(at(lesson, "practice"));
		await app.click('[data-page="4"]');
		await app.write("  ");
		expect(app.say()).toBe("Schreib zuerst deine Antwort in das Feld.");
		await app.write("300");
		expect(app.say()).toContain("Noch nicht.");
		expect(app.read().solved).toEqual([]);
		await app.write("120");
		expect(app.read().solved).toEqual([`${lesson.id}:bonus:seeds`]);
	});
	it("keeps a solved case when the child tries a wrong answer later or turns the page", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.cases[lesson.id] = lesson.cases.map((c) => c.answer);
		const app = await openApp(at(lesson, "practice"), initial);
		await app.click('[data-page="1"]');
		await app.answer(wrongOf(lesson, 0));
		expect(app.say()).toContain("Noch nicht.");
		await app.click('[data-page="4"]');
		await app.click('[data-page="1"]');
		expect(app.read().cases[lesson.id]).toEqual(initial.cases[lesson.id]);
		expect(app.all(".answer")).toHaveLength(2);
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
function explore(app: App, way: Explore): void {
	const press = (selector: string) => app.get(selector).click();
	if (way.kind === "beats") for (const _ of way.calls) press("#beat");
	if (way.kind === "choose")
		way.options.forEach((_, i) => press(`[data-try="${i}"]`));
	if (way.kind === "slide") app.get("#slide").enter(String(way.goal));
	if (way.kind === "finds")
		for (const spot of way.spots) press(`[data-find="${spot.id}"]`);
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
	if (round.kind === "tune") {
		const settings = round.controls.reduce<number[][]>(
			(all, { stops }) =>
				all.flatMap((setting) => stops.map((_, stop) => [...setting, stop])),
			[[]],
		);
		for (const order of round.orders) {
			const setting = settings.find(order.fits) ?? [];
			setting.forEach((stop, i) => {
				if (round.controls[i].slider)
					app.get(`[data-slide="${i}"]`).enter(String(stop));
				else press(`[data-control="${i}"][data-stop="${stop}"]`);
			});
			expect(app.get("#reading").textContent).toBe(plain(round.read(setting)));
			press("[data-check]");
		}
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
	const lines = task.question.split("\n").map(plain);
	expect(app.get(".question").textContent).toBe(lines.pop());
	expect(app.all(".given").map((p) => p.textContent)).toEqual(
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
	expect(app.say()).toBe(plain(`Richtig! ${task.explain}`));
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
			const text = app.get("#main").textContent;
			expect(text).not.toMatch(/[~*]|NaN|undefined/);
			return text;
		};
		expect(app.stars()).toEqual([false, false, false]);

		expect(page()).toContain(plain(studio.hook));
		expect(page()).not.toContain(plain(studio.found));
		explore(app, studio.explore);
		expect(app.get("#found").textContent).toBe(plain(studio.found));

		app.step("understand");
		for (const piece of studio.pieces) {
			expect(app.get(".lead").textContent).toBe(plain(piece.text));
			page();
			await app.click("#step-next");
		}
		expect(app.get(".memo").textContent).toContain(lesson.takeaway);

		app.step("workshop");
		for (const [i, round] of studio.rounds.entries()) {
			await app.click(`[data-page="${i}"]`);
			page();
			solveRound(app, round);
			page();
			await app.settled();
			expect(app.say()).toBe(plain(round.done));
			expect(app.read().goals).toHaveLength(i + 1);
		}
		expect(app.stars()).toEqual([true, false, false]);

		app.step("practice");
		expect(app.get("#row-note").textContent).toBe("");
		for (const task of REQUIRED) await solveTask(app, lesson, task);
		expect(app.stars()).toEqual([true, true, false]);
		expect(app.get("#row-note").textContent).toBe(
			`Aufgaben geschafft! ${studio.ownText ? "Für die neue Seite im Feldbuch fehlt noch: dein Text mit Vergleich." : "Dein Feldbuch hat eine neue Seite."} Der Bonus ist freiwillig.`,
		);
		expect(app.get("#step-next").textContent).toBe("Zum Bonus →");

		app.step("show");
		if (studio.ownText) {
			expect(app.all(".field-page")).toHaveLength(0);
			app.get("#draft").enter(lesson.tasks[1].model);
			await app.click("#compare");
			for (const box of app.all(".criterion")) box.tick();
			await app.click("#accept");
		}
		expect(app.get(".field-page").textContent).toContain(studio.note);

		// The third star is still open: the page offers the way to it.
		await app.click("#to-bonus");
		expect(
			app.get('[data-step="practice"]').getAttribute("aria-current"),
		).toBeTruthy();
		for (const task of BONUS) await solveTask(app, lesson, task);
		expect(app.stars()).toEqual([true, true, true]);
		expect(app.get("#row-note").textContent).toBe("");
		page();

		app.step("show");
		expect(app.all("#to-bonus")).toHaveLength(0);
		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Seiten`,
		);
		expect(
			app.get(`[data-lesson="${id}"]`).classList.contains("complete"),
		).toBe(true);
	});
});

describe("the bonus", () => {
	const lesson = lessonOf("b5-verdauung-nerven");
	it("helps only after a wrong answer", async () => {
		for (const own of LESSONS) {
			const app = await openApp(at(own, "practice"));
			for (const page of BONUS) {
				const task = taskRow(own)[page];
				await app.click(`[data-page="${page}"]`);
				expect(app.get("#step").textContent).not.toContain(task.tip);
				if (task.kind === "choice")
					for (const [i, wrong] of task.wrong.entries()) {
						await app.answer(wrong);
						expect(app.say()).toBe(task.hints?.[i]);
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
					expect(app.say()).toBe(`Noch nicht. ${task.tip}`);
				expect(app.read().solved).toEqual([]);
			}
		}
	});
	it("numbers the steps in the order of the taps", async () => {
		const app = await openApp(at(lesson, "practice"));
		await app.click('[data-page="4"]');
		const ranks = () =>
			(taskRow(lesson)[4] as OrderTask).parts.map(
				(_, i) => app.get(`[data-segment="${i}"] .rank`).textContent,
			);
		await app.tap([3, 0, 1]);
		expect(ranks()).toEqual(["2. ", "3. ", "", "1. "]);
		// A second tap takes the step out, and the others move up.
		await app.tap([3]);
		expect(ranks()).toEqual(["1. ", "2. ", "", ""]);
		await app.click("#check");
		expect(app.say()).toContain("Noch nicht.");
		await app.tap([2, 3]);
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
		expect(app.get("#row-note").textContent).toContain("Aufgaben geschafft!");
	});
	it("keeps a lesson open whose level 2 was only half done before", async () => {
		const initial = freshProgress();
		initial.goals = [1, 2, 3].map((goal) => `${lesson.id}:${goal}`);
		initial.solved = ["t1", "t2"].map((task) => solvedKey(lesson.id, "2", task));
		const app = await openApp(at(lesson, "practice"), initial);
		expect(app.stars()).toEqual([true, false, true]);
		for (const page of BONUS) await solveTask(app, lesson, page);
		expect(app.stars()).toEqual([true, false, true]);
		expect(app.get("#row-note").textContent).toBe("");
		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(`0 von ${LESSONS.length} Seiten`);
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
		expect(["choice", "tap", "order", "type"].map(count)).toEqual([34, 8, 5, 3]);
	});
});

describe("the second text", () => {
	const lesson = lessonOf("b5-modelle-protokolle");
	const write = async (app: App, text: string) => {
		app.get("#draft").enter(text);
		await app.click("#compare");
		for (const box of app.all(".criterion")) box.tick();
		await app.click("#accept");
	};
	it("stands on a page of its own and keeps its own draft", async () => {
		const app = await openApp(at(lesson, "show"));
		const { jobs } = studioLesson(lesson.id);
		expect(app.get("#step h2").textContent).toBe(plain(jobs[0]));
		expect(app.get(".task-prompt").textContent).toBe(lesson.tasks[1].prompt);
		await write(app, lesson.tasks[1].model);
		await app.click('[data-page="1"]');
		expect(app.get("#step h2").textContent).toBe(plain(jobs[1]));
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
		expect(app.get("#step-next").textContent).toBe("Nächste Lektion →");
		await app.click('[data-page="1"]');
		await app.click("#step-back");
		expect(app.get(".task-prompt").textContent).toBe(lesson.tasks[1].prompt);
		await app.click("#step-next");
		const next = LESSONS[LESSONS.indexOf(lesson) + 1];
		expect(app.url.hash).toContain(`lesson=${next.id}`);
	});
});
