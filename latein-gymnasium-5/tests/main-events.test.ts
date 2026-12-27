import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { plain, praise } from "../src/studio/rich";
import { bonusPages, practiceTasks, requiredPages } from "../src/studio/stars";
import type { Control, Explore, Round, StepId } from "../src/studio/types";
import type { Lesson } from "../src/types";
import { PageNode } from "./mini-page";

/** What stands on the page, with the no-break spaces read as spaces. */
const shown = (node: { textContent: string | null }): string =>
	(node.textContent ?? "").replace(/\u00a0/g, " ");

// The real main.ts runs on the real index.html; mini-page.ts stands in for the
// browser. The page is opened in the calm view, so nothing waits for motion.
async function openApp(route = "", initial: object = freshProgress()) {
	vi.resetModules();
	const stored = new Map<string, string>([
		[STORAGE_KEY, JSON.stringify(initial)],
	]);
	const root = new PageNode("html");
	root.dataset.motion = "calm";
	const body = new PageNode("body");
	root.append(body);
	body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(shell)?.[1] ?? "";
	const url = new URL(`http://localhost/latein-gymnasium-5/${route}`);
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
/** The quick check as the page holds it: a German option carries its mark. */
const quick = (lesson: Lesson) => {
	const task = practiceTasks(lesson)[0];
	if (task.kind !== "choice") throw new Error("quick check");
	return task;
};
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&step=${step}`;

describe("Actual page event handlers", () => {
	it("removes the level selector from start page and lessons and opens legacy &level= links", async () => {
		const start = await openApp();
		expect(start.all("#level")).toHaveLength(0);
		for (const route of [
			"#lesson=l5-aci&level=1&step=practice",
			"#lesson=l5-aci&level=2&step=practice",
			"?lesson=l5-aci&level=2&from=zam",
		]) {
			const app = await openApp(route);
			expect(app.all("#level")).toHaveLength(0);
			expect(shown(app.get("h1"))).toBe(lessonOf("l5-aci").title);
			expect(app.url.hash).not.toContain("level=");
			expect(app.url.searchParams.has("level")).toBe(false);
			if (route.includes("from=zam"))
				expect(app.url.searchParams.get("from")).toBe("zam");
		}
	});

	it("places #row-note below #say and shows bonus notice without tips on bonus pages", async () => {
		const lesson = lessonOf("l5-aci");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
		};
		const app = await openApp(at(lesson, "practice"), initial);
		const stepHtml = app.get("#step").innerHTML;
		expect(stepHtml.indexOf('id="row-note"')).toBeGreaterThan(
			stepHtml.indexOf('id="say"'),
		);
		await practisePages(app, lesson, requiredPages(lesson));
		expect(shown(app.get("#row-note"))).toContain("Aufgaben geschafft!");
		expect(shown(app.get("#row-note"))).toContain("Der Bonus ist freiwillig.");
		expect(shown(app.get("#step-next"))).toBe("Weiter zum Bonus →");
		await app.click('[data-page="3"]');
		expect(app.all(".tip")).toHaveLength(0);
		expect(shown(app.get("#bonus-note"))).toContain("Bonus");
	});

	it("jumps from #to-bonus to the first unsolved bonus task using live progress", async () => {
		const lesson = lessonOf("l5-kalender-zeit");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
		};
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.all("#to-bonus")).toHaveLength(1);
		// Simulate bonus 1 solved in another tab before clicking #to-bonus.
		const remote = app.read();
		remote.solved.push(`${lesson.id}:bonus:${practiceTasks(lesson)[3].id}`);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		await app.click("#to-bonus");
		expect(app.get('[data-page="4"]').getAttribute("aria-current")).toBe("true");
	});

	it("refreshes the city when another tab finishes a lesson", async () => {
		const lesson = LESSONS[1];
		const app = await openApp();
		expect(app.get(".stage-count").textContent).toBe("0/6");
		const remote = app.read();
		const key = writingKey(lesson.id, 1);
		remote.quizDone.push(lesson.id);
		remote.practiceDone.push(lesson.id);
		remote.workshopDone.push(lesson.id);
		remote.drafts[key] = "Dieser Text wurde im anderen Fenster verglichen.";
		remote.writingDone.push(key);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#progress-strip").textContent).toContain(
			`1 von ${LESSONS.length}`,
		);
		expect(app.get(".stage-count").textContent).toBe("1/6");
		expect(
			app.get(`[data-lesson="${lesson.id}"]`).classList.contains("complete"),
		).toBe(true);
		await app.click("#continue");
		expect(app.url.hash).toContain("lesson=l5-");
		expect(app.url.hash).not.toContain(`lesson=${lesson.id}`);
	});

	it.each(["l5-aci", "l5-kalender-zeit", "l5-olympier"])(
		"helps with %s after a wrong answer without marking it correct",
		async (id) => {
			const lesson = lessonOf(id);
			const app = await openApp(at(lesson, "practice"));
			await app.answer(quick(lesson).wrong[0]);
			expect(app.say()).toBe(plain(studioLesson(id).slips[0]));
			expect(app.read().quizDone).not.toContain(id);
			await app.answer(quick(lesson).answer);
			expect(app.say()).toBe(`Richtig! ${lesson.quiz.explanation}`);
			expect(app.read().quizDone).toContain(id);

			await app.click('[data-page="1"]');
			await app.write("something else");
			expect(app.say()).toContain("Noch nicht.");
			expect(app.read().solved).toEqual([]);
			await app.write(lesson.practice[0].answers[0]);
			expect(app.say()).toBe(praise(lesson.practice[0].feedback));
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
		await app.answer(quick(lesson).answer);
		await app.answer(quick(lesson).wrong[0]);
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

	it("preserves both drafts, leading blank lines and updates the mosaic immediately when an ownText draft is edited", async () => {
		const lesson = lessonOf("l5-vortrag-stellungnahme");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			recitation: { [lesson.id]: { synthetic: false, partner: true } },
			drafts: {
				[writingKey(lesson.id, 1)]: "\n\nDer Frieden schützt alle Menschen im Alltag.",
				[writingKey(lesson.id, 2)]: "\nZweiter freiwilliger Entwurf zum Frieden.",
			},
			writingDone: [writingKey(lesson.id, 1)],
		};
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#draft").value).toBe(
			"\n\nDer Frieden schützt alle Menschen im Alltag.",
		);
		expect(app.get("#draft-2").value).toBe(
			"\nZweiter freiwilliger Entwurf zum Frieden.",
		);
		expect(app.get("#second-text").hasAttribute("open")).toBe(true);
		expect(app.all(".mosaic")).toHaveLength(1);
		// Editing the confirmed draft immediately removes the mosaic until re-compared.
		app.get("#draft").enter("Geänderter eigener Entwurf zum Frieden.");
		await app.settled();
		expect(app.all(".mosaic")).toHaveLength(0);
		expect(shown(app.get("#card"))).toContain("dein Text mit Vergleich");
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

	it("shows texts changed in another tab on both fields and opens #second-text", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key1 = writingKey(lesson.id, 1);
		const key2 = writingKey(lesson.id, 2);
		initial.drafts[key1] = "Rom liegt am Tiber und hat sieben Hügel.";
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all(".criterion")) box.tick();
		const remote = app.read();
		remote.drafts[key1] = "Rom liegt am Tiber, und ich habe das geändert.";
		remote.drafts[key2] = "Ein zweiter Text wurde im anderen Tab angelegt.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.read().writingDone).not.toContain(key1);
		expect(app.get("#draft").value).toBe(remote.drafts[key1]);
		expect(app.get("#draft-2").value).toBe(remote.drafts[key2]);
		expect(app.get("#second-text").open).toBe(true);
		expect(app.get("#comparison").innerHTML).toBe("");
		expect(app.get("#writing-status").textContent).toContain("anderen Tab");
	});

	it("shows where a text stays next to both text fields in every lesson", async () => {
		for (const lesson of LESSONS) {
			const app = await openApp(at(lesson, "show"));
			const notes = app.all(".privacy");
			expect(notes).toHaveLength(2);
			for (const note of notes)
				expect(note.textContent).toContain("eigenes Benutzerkonto");
		}
	});

	it("deletes texts and stars on reset and propagates cross-tab reset cleanly", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.drafts[writingKey(lesson.id, 1)] = "Das ist mein eigener Text über Rom.";
		initial.goals.push(`${lesson.id}:1`);
		const app = await openApp("", initial);
		await app.click("#reset");
		await app.click("#confirm-reset");
		expect(app.read()).toEqual({
			...freshProgress(),
			resetAt: expect.any(Number),
		});

		// Cross-tab reset while a lesson is open clears stars, dots and drafts.
		const openInLesson = await openApp(at(lesson, "show"), {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			drafts: { [writingKey(lesson.id, 1)]: "Alter Entwurf vor dem Zurücksetzen." },
		});
		expect(openInLesson.stars()).toEqual([true, true, false]);
		openInLesson.stored.set(
			STORAGE_KEY,
			JSON.stringify({ ...freshProgress(), resetAt: Date.now() + 1000 }),
		);
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(openInLesson.stars()).toEqual([false, false, false]);
		expect(openInLesson.get("#step").dataset.step).toBe("discover");
		openInLesson.step("show");
		expect(openInLesson.get("#draft").value).toBe("");
		expect(openInLesson.get("#writing-status").textContent).toBe("");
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
async function practisePages(
	app: App,
	lesson: Lesson,
	pages: number[],
): Promise<void> {
	const tasks = practiceTasks(lesson);
	for (const i of pages) {
		const task = tasks[i];
		await app.click(`[data-page="${i}"]`);
		expect(shown(app.get(".question"))).toBe(plain(task.question));
		if (task.kind === "choice") await app.answer(task.answer);
		else if (task.kind === "type") await app.write(task.answers[0]);
		else {
			for (const answer of task.answers)
				app.get(`[data-segment="${answer}"]`).click();
			if (task.answers.length > 1) app.get("#check").click();
			await app.settled();
		}
		expect(app.say()).toBe(plain(praise(task.explain)));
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
			if (piece.kind === "recite") app.get("#partner-listened").tick();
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
		await practisePages(app, lesson, requiredPages(lesson));
		expect(app.stars()).toEqual([true, true, false]);

		app.step("show");
		if (studio.ownText) {
			expect(app.all(".mosaic")).toHaveLength(0);
			app.get("#draft").enter(lesson.tasks[1].model);
			await app.click("#compare");
			for (const box of app.all(".criterion")) box.tick();
			await app.click("#accept");
		}
		expect(shown(app.get(".mosaic"))).toContain(studio.card[0]);
		expect(shown(app.get(".mosaic"))).toContain(studio.card[1]);

		app.step("practice");
		await practisePages(app, lesson, bonusPages(lesson));
		expect(app.stars()).toEqual([true, true, true]);
		page();

		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Mosaiken gelegt`,
		);
		expect(
			app.get(`[data-lesson="${id}"]`).classList.contains("complete"),
		).toBe(true);
	});
});
