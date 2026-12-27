import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { EXHIBITS } from "../src/studio/exhibits";
import { plain, praise } from "../src/studio/rich";
import { practiceTasks } from "../src/studio/stars";
import type { Control, Explore, Round, StepId } from "../src/studio/types";
import type { Lesson } from "../src/model/types";
import { PageNode } from "./mini-page";

/** What stands on the page, with the no-break spaces read as spaces. */
const shown = (node: { textContent: string | null }): string =>
	(node.textContent ?? "").replace(/\u00a0/g, " ");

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
	const url = new URL(`http://localhost/nt-mittelschule-5/${route}`);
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
const quick = (lesson: Lesson) => {
	const task = practiceTasks(lesson)[0];
	if (task.kind !== "choice") throw new Error("quick check");
	return task;
};
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&step=${step}`;
describe("Actual page event handlers", () => {
	it("refreshes the laboratory when another tab finishes a lesson", async () => {
		const lesson = LESSONS[1];
		const app = await openApp();
		expect(app.get(".stage-count").textContent).toBe("0/5");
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
		expect(app.get(".stage-count").textContent).toBe("1/5");
		expect(
			app.get(`.lesson-link[data-lesson="${lesson.id}"]`).classList.contains("complete"),
		).toBe(true);
		await app.click("#continue");
		expect(app.url.hash).toContain("lesson=nt5-");
		expect(app.url.hash).not.toContain(`lesson=${lesson.id}`);
	});
	it.each(["?level=1&from=zam", "#level=1"])(
		"clears stale level routes on the path: %s",
		async (route) => {
			const app = await openApp(route);
			expect(app.url.hash).toBe("");
			expect(app.url.searchParams.has("level")).toBe(false);
			expect(app.read()).not.toHaveProperty("level");
			expect(app.all("#level")).toHaveLength(0);
			if (route.includes("from=zam"))
				expect(app.url.searchParams.get("from")).toBe("zam");
		},
	);
	it.each(["nt5-jahreszeiten", "nt5-weg-der-nahrung", "nt5-trennverfahren"])(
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
		const id = "nt5-tag-und-nacht";
		const page = practiceTasks(lessonOf(id)).findIndex((t) => t.kind === "type");
		const app = await openApp(at(lessonOf(id), "practice"));
		await app.click(`[data-page="${page}"]`);
		await app.write("  ");
		expect(app.say()).toContain("Schreib zuerst");
		await app.write("12");
		expect(app.say()).toContain("Noch nicht.");
		expect(app.read().solved).toEqual([]);
		await app.write("24 Stunden");
		expect(app.read().solved).toEqual([`${id}:1:stunden`]);
	});
	it("keeps a solved task when the child tries a wrong answer later or moves to the bonus", async () => {
		const lesson = LESSONS[0];
		const app = await openApp(at(lesson, "practice"));
		await app.answer(quick(lesson).answer);
		await app.answer(quick(lesson).wrong[0]);
		await app.click('[data-page="3"]');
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
		initial.drafts[key] = "Zuerst beobachte ich und stelle eine Frage.";
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all(".criterion")) box.tick();
		const remote = app.read();
		remote.drafts[key] = "Ich stelle eine Frage, und ich habe das geändert.";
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
		initial.drafts[writingKey(lesson.id, 1)] = "Das ist mein eigener Text über den Forscherweg.";
		initial.drafts[writingKey(lesson.id, 2)] = "Noch ein Entwurf über die Vermutung.";
		initial.solved.push(`${lesson.id}:2:pflanze`, `${lesson.id}:bonus:beleg`);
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
async function practise(app: App, lesson: Lesson, pages: number[]): Promise<void> {
	const tasks = practiceTasks(lesson);
	for (const i of pages) {
		const task = tasks[i];
		await app.click(`[data-page="${i}"]`);
		expect(shown(app.get(".question"))).toBe(read(task.question));
		expect(app.all(".tip")).toHaveLength(i < 3 ? 1 : 0);
		if (i >= 3) {
			expect(shown(app.get("#bonus-note"))).toContain("Freiwilliger Bonus");
			expect(app.all(".story")).toHaveLength(0);
			expect(shown(app.get("#say"))).toBe("");
			if (task.kind === "choice") await app.answer(task.wrong[0]);
			else if (task.kind === "type") await app.write("unbekannt");
			else {
				await app.click("#check");
				expect(app.say()).toContain("Wähle zuerst");
				expect(app.all(".story")).toHaveLength(0);
				const wrong = task.segments.findIndex((_, k) => !task.answers.includes(k));
				const button = `[data-segment="${wrong}"]`;
				await app.click(button);
				await app.click("#check");
				await app.click(button);
			}
			const help = task.kind === "choice" ? task.hints?.[0] : task.retry;
			expect(app.say()).toBe(read(help ?? ""));
			expect(app.all(".story")).toHaveLength(1);
			expect(app.get(`[data-page="${i}"]`).classList.contains("on")).toBe(false);
		}
		if (task.kind === "choice") await app.answer(task.answer);
		else if (task.kind === "type") await app.write(task.answers[0]);
		else {
			for (const answer of task.answers)
				app.get(`[data-segment="${answer}"]`).click();
			if (task.answers.length > 1) app.get("#check").click();
			await app.settled();
		}
		expect(app.say()).toBe(read(praise(task.explain)));
		if (i >= 3) expect(app.all(".story")).toHaveLength(0);
		expect(app.get(`[data-page="${i}"]`).getAttribute("aria-label")).toContain(", geschafft");
	}
}
describe("Returning to the single row", () => {
	const lesson = lessonOf("nt5-forscherweg");
	const { id } = lesson;
	const path = (app: App, complete: boolean) => {
		const count = complete ? 1 : 0;
		expect(shown(app.get("#progress-strip"))).toContain(`${count} von 32`);
		expect(shown(app.get(".tray"))).toContain(`${count} von 32 Versuchen auf dem Tisch`);
		expect(shown(app.get(".stage-count"))).toBe(`${count}/5`);
		expect(app.all(".album .exhibit")).toHaveLength(count);
		expect(app.get(`.lesson-link[data-lesson="${id}"]`).classList.contains("complete")).toBe(complete);
	};
	it.each([1, 2])("keeps an exhibit earned with only the former set %i", async (level) => {
		const old = {
			...freshProgress(),
			level,
			workshopDone: [id],
			quizDone: level === 1 ? [id] : [],
			solved: level === 1
				? [`${id}:1:vermutung`, `${id}:1:gleich`]
				: [`${id}:2:schritte`, `${id}:2:pflanze`, `${id}:2:falschvermutet`],
		};
		for (const sep of ["#", "&"]) {
			const app = await openApp(`?from=zam${sep}lesson=${id}&level=${level}&step=practice`, old);
			expect(app.url.hash).toBe(at(lesson, "practice"));
			expect(app.url.search).toBe("?from=zam");
			expect(app.read()).not.toHaveProperty("level");
			expect(app.all("#level")).toHaveLength(0);
			expect(app.stars()).toEqual([true, true, level === 2]);
			const row = app.all(".task-row button");
			expect(row.map((b) => b.classList.contains("on"))).toEqual([
				true, true, true, false, level === 2,
			]);
			expect(shown(app.get("#row-note"))).toContain("Die Lektion ist fertig.");
			app.step("show");
			expect(app.all(".exhibit")).toHaveLength(1);
			expect(app.all("#to-bonus")).toHaveLength(level === 1 ? 1 : 0);
			await app.click("#back");
			path(app, true);
			await app.click("#continue");
			expect(app.read().activeLessonId).not.toBe(id);
		}
	});
	it("does not fill a gap in an old set even when the same question is answered today", async () => {
		const old = {
			...freshProgress(),
			level: 2,
			workshopDone: [id],
			solved: [`${id}:2:schritte`, `${id}:2:pflanze`],
		};
		const app = await openApp(at(lesson, "practice"), old);
		expect(app.stars()).toEqual([true, false, true]);
		await practise(app, lesson, [4]);
		expect(app.read().solved).toEqual([...old.solved, `${id}:bonus:falschvermutet`]);
		const restored = await openApp(at(lesson, "practice"), app.read());
		expect(restored.stars()).toEqual([true, false, true]);
		expect(restored.all(".task-row .on")).toHaveLength(1);
		restored.step("show");
		expect(shown(restored.get(".missing"))).toContain("3 Aufgaben");
		await restored.click("#back");
		path(restored, false);
	});
	it("announces completion when the workshop comes last, then offers the outstanding bonus", async () => {
		const initial = freshProgress();
		initial.goals = [`${id}:1`, `${id}:2`];
		const app = await openApp(at(lesson, "practice"), initial);
		await practise(app, lesson, [0, 1, 2]);
		expect(shown(app.get("#row-note"))).toContain("Noch ein Ziel");
		await practise(app, lesson, [3]);
		app.step("workshop");
		await app.click('[data-page="2"]');
		solveRound(app, studioLesson(id).rounds[2]);
		expect(app.say()).toContain("Lektion geschafft!");
		expect(app.stars()).toEqual([true, true, false]);
		app.step("show");
		await app.click("#to-bonus");
		expect(app.get('[data-page="4"]').getAttribute("aria-current")).toBe("true");
	});
	it("opens the first text and keeps both drafts and their comparisons separate", async () => {
		const one = writingKey(id, 1);
		const two = writingKey(id, 2);
		const old = {
			...freshProgress(),
			level: 2,
			drafts: { [one]: "\nSo ist der Vergleich fair.", [two]: "\nWas zeigt das Ergebnis?" },
			writingDone: [one, two],
		};
		const app = await openApp(`#lesson=${id}&level=2&step=show`, old);
		expect(app.get("#draft").value).toBe(old.drafts[one]);
		expect(shown(app.get(".task-prompt"))).toBe(lesson.tasks[1].prompt);
		expect(shown(app.get("#switch-text"))).toContain("freiwillig");
		await app.click("#compare");
		expect(shown(app.get(".model-answer .material"))).toBe(lesson.tasks[1].model);
		await app.click("#switch-text");
		expect(app.all(".model-answer")).toHaveLength(0);
		expect(shown(app.get(".task-prompt"))).toBe(lesson.tasks[2].prompt);
		expect(app.get("#draft").value).toBe(old.drafts[two]);
		await app.click("#compare");
		expect(shown(app.get(".model-answer .material"))).toBe(lesson.tasks[2].model);
		const text = "Was vermutest du vor dem Versuch?";
		app.get("#draft").enter(text);
		expect(app.read().writingDone).toEqual([one]);
		await app.click("#switch-text");
		expect(app.get("#draft").value).toBe(old.drafts[one]);
		const restored = await openApp(at(lesson, "show"), app.read());
		await restored.click("#switch-text");
		expect(restored.get("#draft").value).toBe(text);
		expect(restored.get("#writing-status").textContent).toBe("");
	});
});

describe("the whole way through a lesson", () => {
	it.each(STUDIO.map((s) => s.id))("%s", async (id) => {
		const lesson = lessonOf(id);
		const studio = studioLesson(id);
		const app = await openApp(`#lesson=${id}&level=1`);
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
		await practise(app, lesson, [0, 1, 2]);
		expect(shown(app.get("#row-note"))).toContain("Die Lektion ist fertig.");
		expect(shown(app.get("#row-note"))).toContain("Der Bonus ist freiwillig.");
		expect(shown(app.get("#step-next"))).toContain("Zum Bonus");
		expect(app.stars()).toEqual([true, true, false]);

		await app.click("#skip-bonus");
		expect(shown(app.get(".exhibit"))).toContain(EXHIBITS[id]);
		expect(shown(app.get(".exhibit"))).toContain(studio.note);

		await app.click("#to-bonus");
		expect(app.get('[data-page="3"]').getAttribute("aria-current")).toBe("true");
		await practise(app, lesson, [3, 4]);
		expect(app.stars()).toEqual([true, true, true]);
		page();

		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Versuchen auf dem Tisch`,
		);
		expect(
			app.get(`.lesson-link[data-lesson="${id}"]`).classList.contains("complete"),
		).toBe(true);
	});
});
