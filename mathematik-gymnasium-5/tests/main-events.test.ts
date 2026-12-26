import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { ALL_LESSONS } from "../src/curriculum";
import { defaultLabValues, enumerateLabGrid } from "../src/lab/engine";
import type { LabValues, Lesson } from "../src/model/types";
import { freshProgress, recordTask, STORAGE_KEY } from "../src/storage/progress";
import { buildingName } from "../src/studio/buildings";
import { STUDIO, studioLesson } from "../src/studio/content";
import { plain, praise } from "../src/studio/rich";
import {
	bonusPages,
	isBonus,
	placeKey,
	placeOf,
	requiredPages,
} from "../src/studio/stars";
import { makeTask } from "../src/studio/tasks";
import type { Explore, StepId } from "../src/studio/types";
import { PageNode } from "./mini-page";
import { GOAL_WITNESSES } from "./witnesses";

/** What stands on the page, without soft hyphens and no-break spaces. */
const clean = (text: string): string =>
	text.replace(/&shy;|\u00ad/g, "").replace(/\u00a0/g, " ");
const shown = (node: { textContent: string | null }): string =>
	clean(node.textContent ?? "");
/** A text of the lesson, read the same way. */
const read = (text: string): string => clean(plain(text));
const nodeOf = (html: string): PageNode => {
	const node = new PageNode("p");
	node.innerHTML = html;
	return node;
};
/** Generated tasks hold markup and entities; the page shows only the words. */
const spoken = (html: string): string => shown(nodeOf(html));
/** What a drawing in a question says to a screen reader, or nothing. */
const drawn = (node: PageNode): string =>
	node.querySelector(".task-net")?.getAttribute("aria-label") ?? "";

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
	const url = new URL(`http://localhost/mathematik-gymnasium-5/${route}`);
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
	return {
		url,
		stored,
		all,
		get,
		press: (selector: string) => get(selector).click(),
		step: (step: StepId) => get(`[data-step="${step}"]`).click(),
		submit: () =>
			void get("#task-form").dispatchEvent(
				new Event("submit", { cancelable: true }),
			),
		say: () => shown(get("#say p")),
		stars: () => all("#stars .star").map((s) => s.classList.contains("on")),
		read: () => JSON.parse(stored.get(STORAGE_KEY) ?? "null"),
	};
}
type App = Awaited<ReturnType<typeof openApp>>;
afterEach(() => vi.unstubAllGlobals());

const lessonOf = (id: string): Lesson => {
	const lesson = ALL_LESSONS.find((l) => l.id === id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&step=${step}`;
/** Presses the option of the quick check with this number in the lesson. */
function choose(app: App, lesson: Lesson, option: number): void {
	const words = read(lesson.quiz.options[option]);
	const button = app.all(".answer").find((b) => shown(b) === words);
	if (!button) throw new Error(`Missing answer: ${words}`);
	button.click();
}
const wrongOf = ({ quiz }: Lesson): number[] =>
	quiz.options.map((_, i) => i).filter((i) => i !== quiz.correctIndex);

describe("Actual page event handlers", () => {
	const lesson = ALL_LESSONS[0];
	it("refreshes the town when another tab finishes a lesson", async () => {
		const app = await openApp();
		expect(app.get(".stage-count").textContent).toBe("0/15");
		const remote = app.read();
		const other = ALL_LESSONS[1];
		remote.quizDone.push(other.id);
		remote.labGoals[other.id] = other.lab.goals.map((g) => g.id);
		remote.solved[other.id] = { 1: 3, 2: 3 };
		// The other window still runs the first version.
		delete remote.places;
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#progress-strip").textContent).toContain(
			`1 von ${ALL_LESSONS.length}`,
		);
		expect(app.get(".stage-count").textContent).toBe("1/15");
		expect(
			app
				.get(`.lesson-link[data-lesson="${other.id}"]`)
				.classList.contains("complete"),
		).toBe(true);
		app.press("#continue");
		expect(app.url.hash).toContain(`lesson=${lesson.id}`);
	});
	it("opens links and progress of the version with two levels", async () => {
		const old = { ...freshProgress(), difficultyLevel: 2 };
		for (const level of [1, 2]) {
			const app = await openApp(
				`?from=zam#lesson=${lesson.id}&level=${level}&step=practice`,
				old,
			);
			expect(shown(app.get(".question"))).toBe(read(lesson.quiz.question));
			expect(app.all("#level")).toHaveLength(0);
			choose(app, lesson, lesson.quiz.correctIndex);
			expect(app.url.hash).not.toContain("level");
			expect(app.url.searchParams.get("from")).toBe("zam");
			expect(app.read()).not.toHaveProperty("difficultyLevel");
		}
	});
	it("explains every wrong answer of a quick check without marking it", async () => {
		for (const own of ALL_LESSONS) {
			const app = await openApp(at(own, "practice"));
			for (const [i, wrong] of wrongOf(own).entries()) {
				choose(app, own, wrong);
				expect(app.say()).toBe(read(studioLesson(own.id).slips[i]));
				expect(app.read().quizDone).not.toContain(own.id);
			}
			choose(app, own, own.quiz.correctIndex);
			expect(app.say()).toBe(read(praise(own.quiz.explanation)));
			expect(app.read().quizDone).toEqual([own.id]);
		}
	});
	it("asks for a number instead of judging an empty or unreadable field", async () => {
		const own = lessonOf("nz-10-schriftlich");
		const app = await openApp(at(own, "practice"));
		app.press('[data-page="1"]');
		for (const text of ["", "abc"]) {
			app.get("[data-field]").enter(text);
			app.submit();
			expect(app.say()).not.toContain("Richtig");
			expect(app.get("#say").classList.contains("hint")).toBe(false);
		}
		app.get("[data-field]").enter("1");
		app.submit();
		expect(app.get("#say").classList.contains("hint")).toBe(true);
		expect(app.read().places).toEqual([]);
	});
	it("shows the way of a task and asks for a new one instead of giving a star", async () => {
		const own = lessonOf("fl-3-umfang-flaeche");
		const app = await openApp(at(own, "practice"));
		app.press('[data-page="1"]');
		const first = shown(app.get(".question"));
		app.press("#show-way");
		expect(shown(app.get(".worked"))).toContain("Rechenweg");
		expect(app.read().places).toEqual([]);
		app.press("#again");
		expect(app.all(".worked")).toHaveLength(0);
		expect(shown(app.get(".question"))).not.toBe(first);
		// The open task waits while the child looks something up.
		const open = shown(app.get(".question"));
		app.step("understand");
		app.step("practice");
		expect(shown(app.get(".question"))).toBe(open);
	});
	it("keeps a solved task when the child tries a wrong answer later", async () => {
		const app = await openApp(at(lesson, "practice"));
		choose(app, lesson, lesson.quiz.correctIndex);
		choose(app, lesson, wrongOf(lesson)[0]);
		expect(app.read().quizDone).toEqual([lesson.id]);
	});
	it("never takes back what another tab has solved", async () => {
		const app = await openApp(at(lesson, "practice"));
		const remote = app.read();
		const goal = lesson.lab.goals[1].id;
		remote.labGoals[lesson.id] = [goal];
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		choose(app, lesson, lesson.quiz.correctIndex);
		expect(app.read().labGoals[lesson.id]).toEqual([goal]);
		expect(app.read().quizDone).toEqual([lesson.id]);
	});
	it("shows a text changed in another tab and does not confirm it unread", async () => {
		const initial = freshProgress();
		initial.drafts[lesson.id] = "Jede Zahl hat einen Nachfolger, der um 1 größer ist.";
		const app = await openApp(at(lesson, "show"), initial);
		app.press("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all(".criterion")) box.tick();
		const remote = app.read();
		remote.drafts[lesson.id] = "Es gibt keine größte Zahl. Das habe ich geändert.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.read().writingDone).not.toContain(lesson.id);
		expect(app.get("#draft").value).toBe(remote.drafts[lesson.id]);
		expect(app.get("#comparison").innerHTML).toBe("");
		expect(app.get("#writing-status").textContent).toContain("anderen Tab");
	});
	it("keeps a child's own plan and draws it into the folder", async () => {
		const own = lessonOf("fl-3-umfang-flaeche");
		const app = await openApp(at(own, "show"));
		setModel(app, own, { a: 11, b: 4 });
		expect(app.read().plans[own.id]).toEqual({ a: 11, b: 4 });
		const again = await openApp(at(own, "show"), app.read());
		expect(shown(again.get(".model"))).toContain("30 cm");
	});
	it("never shows a unit as chosen that the model does not use", async () => {
		const own = lessonOf("gr-2-geld-zeit");
		const app = await openApp(at(own, "workshop"));
		app.press('[data-page="1"]');
		// Time has three units, money only two: the third one has to give way.
		app.press('[data-pick="kind"][data-value="1"]');
		app.press('[data-pick="from"][data-value="0"]');
		app.press('[data-pick="to"][data-value="2"]');
		app.press('[data-pick="kind"][data-value="0"]');
		app.get('[data-exact="amount"]').enter("500");
		expect(
			app
				.get('[data-pick="to"][data-value="1"]')
				.getAttribute("aria-pressed"),
		).toBe("true");
		app.press("#check");
		expect(app.say()).toBe(read(studioLesson(own.id).orders[1].done));
	});
	it("shows where a text stays next to every text field", async () => {
		for (const own of ALL_LESSONS) {
			const app = await openApp(at(own, "show"));
			expect(app.get(".privacy").textContent).toContain(
				"eigenes Benutzerkonto",
			);
		}
	});
	it("keeps a blank line at the start of a text and accepts the text", async () => {
		const initial = freshProgress();
		const text = "\nJede Zahl hat einen Nachfolger, der um 1 größer ist.";
		initial.drafts[lesson.id] = text;
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#draft").value).toBe(text);
		app.press("#compare");
		for (const box of app.all(".criterion")) box.tick();
		app.press("#accept");
		expect(app.read().writingDone).toEqual([lesson.id]);
		expect(app.read().drafts[lesson.id]).toBe(text);
	});
	it("marks „Üben“ as finished without the bonus", async () => {
		const open = async (pages: number[]) => {
			const initial = freshProgress();
			for (const page of pages) recordTask(initial, lesson, page);
			return openApp(at(lesson, "practice"), initial);
		};
		const marked = (app: App) =>
			app.get('[data-step="practice"]').classList.contains("finished");
		const pages = requiredPages(lesson);
		expect(marked(await open(pages.slice(1)))).toBe(false);
		expect(marked(await open(pages))).toBe(true);
		expect(marked(await open(bonusPages(lesson)))).toBe(false);
	});
	it("shows both strokes of ∥ in a task", async () => {
		const lines = ALL_LESSONS.find((l) => l.id === "ge-3-lot-abstand");
		if (!lines) throw new Error("lesson missing");
		const app = await openApp(at(lines, "practice"));
		app.press(`[data-page="${bonusPages(lines)[1]}"]`);
		const signs = shown(app.get(".question")).split("∥").length - 1;
		expect(signs).toBeGreaterThan(0);
		// The bold heading font would draw the sign as one thick stroke.
		expect(app.all(".question .par")).toHaveLength(signs);
	});
	it("says when the tasks are done and that the bonus is voluntary", async () => {
		const initial = freshProgress();
		const pages = requiredPages(lesson);
		for (const page of pages.slice(1)) recordTask(initial, lesson, page);
		const app = await openApp(at(lesson, "practice"), initial);
		const note = () => shown(app.get("#row-note"));
		expect(note()).toBe("");
		choose(app, lesson, lesson.quiz.correctIndex);
		expect(note()).toContain("Aufgaben geschafft!");
		expect(note()).toContain("Für dein Bauwerk fehlt noch: 3 Aufträge");
		expect(note()).toContain("Der Bonus ist freiwillig.");
		app.press(`[data-page="${pages.at(-1)}"]`);
		expect(shown(app.get("#step-next"))).toContain("Weiter zum Bonus");
		app.press("#step-next");
		expect(note()).toBe("");
		expect(shown(app.get("#bonus-note"))).toContain("ohne Tipp");
		expect(app.all(".tip")).toHaveLength(0);
	});
	it("shows no open task where the whole former level 2 was solved", async () => {
		const initial = freshProgress();
		initial.places = [1, 2, 3].map((place) => placeKey(lesson.id, 2, place));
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
		initial.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
		initial.places = [1, 3].map((place) => placeKey(lesson.id, 2, place));
		const app = await openApp(at(lesson, "practice"), initial);
		practise(app, lesson, [bonusPages(lesson)[1]]);
		expect(app.stars()).toEqual([true, false, true]);
		expect(shown(app.get("#row-note"))).toBe("");
		app.press("#back");
		expect(app.get(".tray").textContent).toContain("0 von");
	});
	it("tells a screen reader at once which task is done", async () => {
		const app = await openApp(at(lesson, "practice"));
		const label = (page: number) =>
			app.get(`[data-page="${page}"]`).getAttribute("aria-label");
		expect(label(0)).toBe("Schnellcheck");
		choose(app, lesson, lesson.quiz.correctIndex);
		expect(label(0)).toBe("Schnellcheck, geschafft");
		practise(app, lesson, [1]);
		expect(label(1)).toBe("Aufgabe 1, geschafft");
		expect(label(2)).toBe("Aufgabe 2");
		// Another task of the same place does not add the word again.
		app.press("#again");
		practise(app, lesson, [1]);
		expect(label(1)).toBe("Aufgabe 1, geschafft");
	});
	it("leads from the finished card to the open bonus task", async () => {
		const initial = freshProgress();
		for (const page of requiredPages(lesson)) recordTask(initial, lesson, page);
		initial.labGoals[lesson.id] = lesson.lab.goals.map((g) => g.id);
		const [first, second] = bonusPages(lesson);
		recordTask(initial, lesson, first);
		const app = await openApp(at(lesson, "show"), initial);
		app.press("#to-bonus");
		expect(
			app.get(`[data-page="${second}"]`).getAttribute("aria-current"),
		).toBe("true");
		recordTask(initial, lesson, second);
		const all = await openApp(at(lesson, "show"), initial);
		expect(all.all("#to-bonus")).toHaveLength(0);
		expect(all.stars()).toEqual([true, true, true]);
	});
	it("deletes texts, plans and stars on reset", async () => {
		const initial = freshProgress();
		initial.drafts[lesson.id] = "Das ist mein eigener Text über große Zahlen.";
		initial.labGoals[lesson.id] = [lesson.lab.goals[0].id];
		initial.plans[lesson.id] = defaultLabValues(lesson.lab);
		const app = await openApp("", initial);
		app.press("#reset");
		app.press("#confirm-reset");
		expect(app.read()).toEqual({
			...freshProgress(),
			resetAt: expect.any(Number),
		});
	});
	it("opens the rules and leads from there to a lesson", async () => {
		const app = await openApp("#view=reference");
		const text = shown(app.get("#main"));
		for (const own of ALL_LESSONS) expect(text).toContain(clean(own.title));
		expect(text).not.toMatch(/NaN|undefined/);
	});
});

/* ---------- a child who gets everything right ---------- */
/** Sets the model with its buttons, sliders and number fields. */
function setModel(app: App, lesson: Lesson, wanted: LabValues): void {
	// A choice can change which controls are there, so it is looked up twice.
	for (let round = 0; round < 2; round++)
		for (const [key, value] of Object.entries(wanted)) {
			const button = app.all(`[data-pick="${key}"][data-value="${value}"]`)[0];
			const field = app.all(`[data-exact="${key}"]`)[0];
			const slide = app.all(`[data-slide="${key}"]`)[0];
			if (button) button.click();
			else if (field) field.enter(String(value));
			else if (slide) slide.enter(String(value));
			else if (round === 1 && lesson.lab.params.some((p) => p.key === key && !p.showIf))
				throw new Error(`No control for ${lesson.id}: ${key}`);
		}
}
function explore(app: App, lesson: Lesson, way: Explore): void {
	if (way.kind === "beats") for (const _ of way.calls) app.press("#beat");
	if (way.kind === "choose")
		way.options.forEach((_, i) => app.press(`[data-try="${i}"]`));
	if (way.kind === "slide") app.get("#slide").enter(String(way.goal));
	if (way.kind === "finds")
		for (const spot of way.spots) app.press(`[data-find="${spot.id}"]`);
	if (way.kind === "lab") {
		const start = { ...defaultLabValues(lesson.lab), ...way.start };
		const own = (values: LabValues) =>
			Object.fromEntries(way.only.map((key) => [key, values[key]]));
		const goal = enumerateLabGrid(lesson.lab, 400).find((values) =>
			way.goal({ ...start, ...own(values) }),
		);
		if (!goal) throw new Error("No setting reaches the goal");
		setModel(app, lesson, own(goal));
	}
}
function practise(app: App, lesson: Lesson, pages: number[]): string[] {
	const seen: string[] = [];
	for (const page of pages) {
		app.press(`[data-page="${page}"]`);
		if (page === 0) {
			expect(shown(app.get(".question"))).toBe(read(lesson.quiz.question));
			choose(app, lesson, lesson.quiz.correctIndex);
			continue;
		}
		// Every drawn task takes the next number, whatever place it is for.
		const question = shown(app.get(".question"));
		const offered = app.all("[data-answer], [data-choice]").map((b) => shown(b));
		const task = Array.from({ length: 24 }, (_, i) =>
			makeTask(lesson, page, i + 1),
		).find(
			({ prompt, fields }) =>
				spoken(prompt) === question &&
				drawn(nodeOf(prompt)) === drawn(app.get(".question")) &&
				// The same question can come with other numbers to choose from.
				fields.every(
					(f) => f.kind === "number" || f.options.every((o) => offered.includes(read(o))),
				),
		);
		if (!task) throw new Error(`Unknown task: ${question}`);
		expect(app.all(".tip")).toHaveLength(
			!isBonus(lesson, page) && task.formulaHint ? 1 : 0,
		);
		task.fields.forEach((field, i) => {
			if (field.kind === "number")
				app
					.get(`[data-field="${i}"]`)
					.enter(String(field.answer).replace(".", ","));
			else {
				// The same question can come with its options in another order.
				const right = read(field.options[field.correctIndex]);
				app
					.all(task.fields.length === 1 ? "[data-answer]" : `[data-choice="${i}"]`)
					.find((button) => shown(button) === right)
					?.click();
			}
		});
		seen.push(`${question} ${drawn(app.get(".question"))} ${spoken(task.steps[0])}`);
		if (app.all("#task-form [type=\"submit\"]").length) app.submit();
		expect(app.say()).toBe(`Richtig! ${spoken(task.steps[0])}`);
		const { level, place } = placeOf(lesson, page);
		expect(app.read().places).toContain(placeKey(lesson.id, level, place));
	}
	return seen;
}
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
		explore(app, lesson, studio.explore);
		expect(shown(app.get("#found"))).toBe(read(studio.found));

		app.step("understand");
		for (const piece of studio.pieces) {
			expect(shown(app.get(".lead"))).toBe(read(piece.text));
			expect(app.all("[data-handle]")).toHaveLength(0);
			page();
			app.press("#step-next");
		}
		expect(shown(app.get(".memo"))).toContain("Merkkarte");

		app.step("workshop");
		for (const [i, goal] of lesson.lab.goals.entries()) {
			app.press(`[data-page="${i}"]`);
			expect(shown(app.get(".order"))).toContain(read(goal.text));
			app.press("#check");
			if (i === 0) {
				// The model never opens with a goal reached, so this is a hint.
				expect(app.say()).toBe(read(studio.orders[0].hint));
				expect(app.read().labGoals[id] ?? []).toEqual([]);
			}
			setModel(app, lesson, GOAL_WITNESSES[id][goal.id]);
			app.press("#check");
			expect(app.say()).toBe(read(studio.orders[i].done));
			expect(app.read().labGoals[id]).toHaveLength(i + 1);
			page();
		}
		expect(app.stars()).toEqual([true, false, false]);

		app.step("practice");
		const asked = practise(app, lesson, requiredPages(lesson));
		expect(app.stars()).toEqual([true, true, false]);
		expect(shown(app.get("#site"))).toContain("fertig!");
		page();

		app.step("show");
		expect(shown(app.get(".plan-page"))).toContain(buildingName(id));
		expect(shown(app.get(".plan-page"))).toContain(studio.note);
		app.get("#draft").enter(plain(studio.sample));
		app.press("#compare");
		for (const box of app.all(".criterion")) box.tick();
		app.press("#accept");
		expect(app.read().writingDone).toEqual([id]);

		app.step("practice");
		asked.push(...practise(app, lesson, bonusPages(lesson)));
		expect(new Set(asked).size, "the same question twice").toBe(5);
		expect(app.stars()).toEqual([true, true, true]);
		page();

		app.press("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${ALL_LESSONS.length} Bauwerken stehen`,
		);
		expect(
			app
				.get(`.lesson-link[data-lesson="${id}"]`)
				.classList.contains("complete"),
		).toBe(true);
	});
});
