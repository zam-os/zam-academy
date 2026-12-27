import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	recordTask,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { signalFor } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	bonusPages,
	isBonus,
	LEGACY_LEVEL2_IDS,
	practiceTasks,
	requiredPages,
	solvedKey,
} from "../src/studio/stars";
import type { Control, Explore, Round, StepId } from "../src/studio/types";
import type { Lesson } from "../src/types";
import { PageNode } from "./mini-page";

/** What stands on the page, with the no-break spaces read as spaces. */
const shown = (node: { textContent: string | null }): string =>
	(node.textContent ?? "").replace(/\u00a0/g, " ");

// The real main.ts runs on the real index.html; mini-page.ts stands in for the
// browser. The page is opened in the calm view, so nothing waits for motion.
async function openApp(route = "", initial: unknown = freshProgress()) {
	vi.resetModules();
	const stored = new Map<string, string>([
		[STORAGE_KEY, JSON.stringify(initial)],
	]);
	const root = new PageNode("html");
	root.dataset.motion = "calm";
	const body = new PageNode("body");
	root.append(body);
	body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(shell)?.[1] ?? "";
	const url = new URL(`http://localhost/englisch-gymnasium-5/${route}`);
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
const at = (lesson: Lesson, step: StepId) => `#lesson=${lesson.id}&step=${step}`;

describe("Actual page event handlers", () => {
	it("refreshes the journey when another tab finishes a lesson", async () => {
		const lesson = LESSONS[0];
		const app = await openApp();
		expect(app.get(".stage-count").textContent).toBe("0/5");
		const remote = app.read();
		const key = writingKey(lesson.id, 1);
		remote.quizDone.push(lesson.id);
		remote.practiceDone.push(lesson.id);
		remote.workshopDone.push(lesson.id);
		remote.drafts[key] = "Hello, Mrs Taylor. I am Mia. Goodbye.";
		remote.writingDone.push(key);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#progress-strip").textContent).toContain(
			`1 von ${LESSONS.length}`,
		);
		expect(app.get(".stage-count").textContent).toBe("1/5");
		expect(
			app.get(`[data-lesson="${lesson.id}"]`).classList.contains("complete"),
		).toBe(true);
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
			expect(shown(app.get(".question"))).toBe(lesson.quiz.question);
			expect(app.all("#level")).toHaveLength(0);
			await app.answer(lesson.quiz.answer);
			expect(app.url.hash).not.toContain("level");
			expect(app.url.searchParams.get("from")).toBe("zam");
			expect(app.read()).not.toHaveProperty("level");
		}
	});
	it.each(["e5-to-be", "e5-have-got", "e5-rhyme"])(
		"helps with %s after a wrong answer without marking it correct",
		async (id) => {
			const lesson = lessonOf(id);
			const app = await openApp(at(lesson, "practice"));
			await app.answer(lesson.quiz.wrong[0]);
			expect(app.say()).toBe(plain(studioLesson(id).slips[0]));
			expect(app.read().quizDone).not.toContain(id);
			await app.answer(lesson.quiz.answer);
			expect(app.say()).toBe(`Richtig! ${lesson.quiz.explanation}`);
			expect(app.read().quizDone).toContain(id);

			await app.click('[data-page="1"]');
			await app.write("something else");
			expect(app.say()).toContain("Noch nicht.");
			expect(app.read().solved).toEqual([]);
			await app.write(lesson.practice[0].answers[0]);
			expect(app.say()).toBe(`Richtig! ${lesson.practice[0].feedback}`);
			expect(app.read().solved).toEqual([`${id}:1:short-0`]);
		},
	);
	it("asks for an answer instead of judging an empty field", async () => {
		const app = await openApp(at(LESSONS[0], "practice"));
		await app.click('[data-page="1"]');
		await app.write("  ");
		expect(app.say()).toContain("Schreib zuerst");
	});
	it("keeps a solved task when the child tries a wrong answer later", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		await app.answer(lesson.quiz.answer);
		await app.answer(lesson.quiz.wrong[0]);
		expect(app.read().quizDone).toEqual([lesson.id]);
	});
	it("never takes back what another tab has solved", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		const remote = app.read();
		remote.goals.push(`${lesson.id}:2`);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		await app.answer(lesson.quiz.answer);
		expect(app.read().goals).toEqual([`${lesson.id}:2`]);
		expect(app.read().quizDone).toEqual([lesson.id]);
	});
	it("saves a fresh comparison even if this tab had already confirmed the same text", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "Hello, Mrs Taylor. I am Mia. Nice to meet you. Goodbye.";
		initial.writingDone.push(key);
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		for (const box of app.all("#comparison .criterion")) box.tick();
		await app.click("#accept");
		expect(app.read().writingDone).toContain(key);
	});
	it("preserves a saved former level 2 draft as an open voluntary second text", async () => {
		const lesson = lessonOf("e5-writing");
		const initial = freshProgress();
		const key2 = writingKey(lesson.id, 2);
		const text = "\nHi Sam, on Monday I have PE. In the picture there is a big lion.";
		initial.drafts[key2] = text;
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#second-text").open).toBe(true);
		expect(app.get("#draft-2").value).toBe(text);
		await app.click("#compare-2");
		for (const box of app.all("#comparison-2 .criterion")) box.tick();
		await app.click("#accept-2");
		expect(app.read().writingDone).toContain(key2);
		expect(app.read().drafts[key2]).toBe(text);
	});
	it("shows a text changed in another tab and does not confirm it unread", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "Hello, Mrs Taylor. I am Mia. Goodbye.";
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all("#comparison .criterion")) box.tick();
		const remote = app.read();
		remote.drafts[key] = "Hello, Mrs Taylor. I am Sam. Nice to meet you.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.read().writingDone).not.toContain(key);
		expect(app.get("#draft").value).toBe(remote.drafts[key]);
		expect(app.get("#comparison").innerHTML).toBe("");
		expect(app.get("#writing-status").textContent).toContain("anderen Tab");
	});
	it("opens #second-text when another tab updates draft 2 without clobbering draft 1", async () => {
		const lesson = lessonOf("e5-writing");
		const key1 = writingKey(lesson.id, 1);
		const key2 = writingKey(lesson.id, 2);
		const initial = freshProgress();
		initial.drafts[key1] = "Dear Sam, I am in London.";
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#second-text").open).toBe(false);
		const remote = app.read();
		remote.drafts[key2] = "Hi Sam, on Monday I have PE. Bye, Mia.";
		localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#draft").value).toBe("Dear Sam, I am in London.");
		expect(app.get("#draft-2").value).toBe(remote.drafts[key2]);
		expect(app.get("#second-text").open).toBe(true);
		expect(app.get("#writing-status-2").textContent).toContain("anderen Tab");
	});
	it("shows where a text stays next to every text field", async () => {
		for (const lesson of LESSONS) {
			const app = await openApp(at(lesson, "show"));
			const notes = app.all(".privacy");
			expect(notes).toHaveLength(2);
			for (const note of notes)
				expect(note.textContent).toContain("eigenes Benutzerkonto");
		}
	});
	it("marks „Üben“ as finished without the bonus", async () => {
		const lesson = LESSONS[0];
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
	it("says when the tasks are done and that the bonus is voluntary", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const pages = requiredPages(lesson);
		for (const page of pages.slice(1)) recordTask(initial, lesson, page);
		const app = await openApp(at(lesson, "practice"), initial);
		const note = () => shown(app.get("#row-note"));
		expect(note()).toBe("");
		await app.answer(lesson.quiz.answer);
		expect(note()).toContain("Aufgaben geschafft!");
		expect(note()).toContain("Für deine Postkarte fehlt noch: 3 Ziele");
		expect(note()).toContain("Der Bonus ist freiwillig.");
		await app.click(`[data-page="${pages.at(-1)}"]`);
		expect(shown(app.get("#step-next"))).toContain("Weiter zum Bonus");
		await app.click("#step-next");
		expect(note()).toBe("");
		expect(shown(app.get("#bonus-note"))).toContain("ohne Tipp");
		expect(app.all(".tip")).toHaveLength(0);
	});
	it("shows no open required task and keeps all three stars where the whole former level 2 was solved", async () => {
		for (const id of ["e5-routine", "e5-classroom"]) {
			const lesson = lessonOf(id);
			const initial = {
				...freshProgress(),
				goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
				solved: LEGACY_LEVEL2_IDS.map((tid) => solvedKey(lesson.id, 2, tid)),
			};
			const app = await openApp(at(lesson, "practice"), initial);
			expect(app.stars()).toEqual([true, true, true]);
			const dots = app.all("[data-page]");
			expect(dots).toHaveLength(5);
			for (const dot of dots.slice(0, 3)) {
				expect(dot.textContent).toBe("★");
				expect(dot.getAttribute("aria-label")).toMatch(/, geschafft$/);
			}
			expect(shown(app.get("#row-note"))).toContain("Aufgaben geschafft!");
			expect(shown(app.get("#row-note"))).toContain("Deine Postkarte ist fertig.");
			await app.click('[data-step="show"]');
			expect(app.all("#to-bonus")).toHaveLength(0);
			await app.click("#back");
			expect(app.get(".tray").textContent).toBe(
				`1 von ${LESSONS.length} Postkarten im Album`,
			);
		}
	});
	it("keeps a lesson open whose level 2 was only half done before", async () => {
		const lesson = lessonOf("e5-routine");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			solved: ["t1", "t2", "t3"].map((tid) => solvedKey(lesson.id, 2, tid)),
		};
		const app = await openApp(at(lesson, "practice"), initial);
		await practise(app, lesson, [bonusPages(lesson)[1]]);
		expect(app.stars()).toEqual([true, false, true]);
		expect(shown(app.get("#row-note"))).toBe("");
		await app.click("#back");
		expect(app.get(".tray").textContent).toContain("0 von");
	});
	it("tells a screen reader at once which task is done", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		const label = (page: number) =>
			app.get(`[data-page="${page}"]`).getAttribute("aria-label");
		expect(label(0)).toBe("Schnellcheck");
		await app.answer(lesson.quiz.answer);
		expect(label(0)).toBe("Schnellcheck, geschafft");
		await practise(app, lesson, [1]);
		expect(label(1)).toBe("Aufgabe 1, geschafft");
		expect(label(2)).toBe("Aufgabe 2");
		// Answering again does not append the word a second time.
		await app.write(lesson.practice[0].answers[0]);
		expect(label(1)).toBe("Aufgabe 1, geschafft");
	});
	it("places #row-note below #say so the completion note never pushes the answer away", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		await practise(app, lesson, requiredPages(lesson));
		const children = app.get("#step").children;
		const sayIdx = children.findIndex(
			(node) => typeof node !== "string" && node.getAttribute("id") === "say",
		);
		const noteIdx = children.findIndex(
			(node) =>
				typeof node !== "string" && node.getAttribute("id") === "row-note",
		);
		expect(sayIdx).toBeGreaterThan(-1);
		expect(noteIdx).toBeGreaterThan(sayIdx);
		expect(shown(app.get("#row-note"))).toContain("Aufgaben geschafft!");
	});
	it("leads from the finished postcard to the open bonus task", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.goals = [1, 2, 3].map((g) => `${lesson.id}:${g}`);
		for (const page of requiredPages(lesson)) recordTask(initial, lesson, page);
		const [first, second] = bonusPages(lesson);
		recordTask(initial, lesson, first);
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#to-bonus");
		expect(
			app.get(`[data-page="${second}"]`).getAttribute("aria-current"),
		).toBe("true");
		recordTask(initial, lesson, second);
		const all = await openApp(at(lesson, "show"), initial);
		expect(all.all("#to-bonus")).toHaveLength(0);
		expect(all.stars()).toEqual([true, true, true]);
	});
	it("deletes texts and stars on reset", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.drafts[writingKey(lesson.id, 1)] = "Hello, Mrs Taylor. I am Mia.";
		initial.drafts[writingKey(lesson.id, 2)] = "Hi Sam! Hello, Mrs Taylor.";
		initial.goals.push(`${lesson.id}:1`);
		const app = await openApp("", initial);
		await app.click("#reset");
		await app.click("#confirm-reset");
		expect(app.read()).toEqual({
			...freshProgress(),
			resetAt: expect.any(Number),
		});
	});
	it("opens the reference page without level wording", async () => {
		const app = await openApp("#view=reference");
		const text = shown(app.get("#main"));
		expect(text).toContain("Bonusaufgaben");
		expect(text).not.toMatch(/Level\s*[12]/i);
		expect(text).not.toMatch(/NaN|undefined/);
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
		const now = () =>
			app.all("[data-wagon]").map((w) => w.dataset.wagon as string);
		const ids = round.wagons.map((w) => w.id);
		const all = (rest: string[]): string[][] =>
			rest.length < 2
				? [rest]
				: rest.flatMap((id) =>
						all(rest.filter((r) => r !== id)).map((more) => [id, ...more]),
					);
		const green = all(ids).filter((o) => signalFor(round.wagons, o) === "go");
		const orders = [...new Map(green.map((o) => [o[0], o])).values()];
		for (const order of orders.slice(0, round.need)) {
			order.forEach((id, to) => {
				if (now()[to] === id) return;
				press(`[data-wagon="${id}"]`);
				while (now()[to] !== id) press('[data-shift="-1"]');
				press(`[data-wagon="${id}"]`);
			});
			press("[data-go]");
		}
	}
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
async function practise(
	app: App,
	lesson: Lesson,
	pages: number[],
): Promise<void> {
	const tasks = practiceTasks(lesson);
	for (const page of pages) {
		const task = tasks[page];
		await app.click(`[data-page="${page}"]`);
		expect(shown(app.get(".question"))).toBe(plain(task.question));
		expect(app.all(".tip")).toHaveLength(isBonus(lesson, page) ? 0 : 1);
		if (task.kind === "choice") await app.answer(task.answer);
		else if (task.kind === "type") await app.write(task.answers[0]);
		else {
			for (const answer of task.answers)
				app.get(`[data-segment="${answer}"]`).click();
			if (task.answers.length > 1) app.get("#check").click();
			await app.settled();
		}
		expect(app.say()).toBe(plain(`Richtig! ${task.explain}`));
	}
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

		expect(page()).toContain(plain(studio.hook));
		expect(page()).not.toContain(plain(studio.found));
		explore(app, studio.explore);
		expect(shown(app.get("#found"))).toBe(plain(studio.found));

		app.step("understand");
		for (const piece of studio.pieces) {
			expect(shown(app.get(".lead"))).toBe(plain(piece.text));
			if (piece.kind === "listen") app.get("#partner-listened").tick();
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
			expect(app.say()).toBe(plain(round.done));
			expect(app.read().goals).toHaveLength(i + 1);
		}
		expect(app.stars()).toEqual([true, false, false]);

		app.step("practice");
		await practise(app, lesson, requiredPages(lesson));
		expect(app.stars()).toEqual([true, true, false]);
		expect(shown(app.get("#row-note"))).toContain("Aufgaben geschafft!");

		app.step("show");
		if (studio.ownText) {
			expect(app.all(".postcard")).toHaveLength(0);
			app.get("#draft").enter(lesson.tasks[1].model);
			await app.click("#compare");
			for (const box of app.all("#comparison .criterion")) box.tick();
			await app.click("#accept");
		}
		expect(shown(app.get(".postcard"))).toContain(plain(studio.card));
		expect(app.all("#to-bonus")).toHaveLength(1);

		await app.click("#to-bonus");
		await practise(app, lesson, bonusPages(lesson));
		expect(app.stars()).toEqual([true, true, true]);
		page();

		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Postkarten im Album`,
		);
		expect(
			app.get(`[data-lesson="${id}"]`).classList.contains("complete"),
		).toBe(true);
	});
});
