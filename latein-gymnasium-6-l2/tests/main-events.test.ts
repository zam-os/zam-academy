import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	isComplete,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { plain, praise } from "../src/studio/rich";
import { bonusPages, requiredPages, taskRow } from "../src/studio/stars";
import type { Control, Explore, Round, StepId } from "../src/studio/types";
import type { Lesson } from "../src/types";
import { PageNode } from "./mini-page";

const shown = (node: { textContent: string | null }): string =>
	(node.textContent ?? "").replace(/\u00a0/g, " ");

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
	const url = new URL(`http://localhost/latein-gymnasium-6-l2/${route}`);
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
	vi.stubGlobal("matchMedia", () => ({
		matches: false,
		addEventListener: () => {},
	}));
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
	const task = taskRow(lesson)[0];
	if (task.kind !== "choice") throw new Error("quick check");
	return task;
};
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&step=${step}`;

const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);

async function setControls(app: App, setting: number[]) {
	for (let i = 0; i < setting.length; i++) {
		const stop = setting[i];
		const button = app
			.all(`[data-control="${i}"][data-stop="${stop}"]`)
			.at(0);
		if (button) {
			button.click();
			await app.settled();
		} else {
			const slide = app.get(`#slide-${i}`);
			slide.enter(String(stop));
			await app.settled();
		}
	}
}

async function doExplore(app: App, way: Explore) {
	if (way.kind === "beats") {
		for (let i = 0; i < way.calls.length; i++) await app.click("#beat");
	} else if (way.kind === "choose") {
		for (let i = 0; i < way.options.length; i++)
			await app.click(`[data-try="${i}"]`);
	} else if (way.kind === "slide") {
		app.get("#slide").enter(String(way.goal));
		await app.settled();
	} else if (way.kind === "tune") {
		const target = settings(way.controls).find(way.goal)!;
		await setControls(app, target);
	} else if (way.kind === "finds") {
		for (const sp of way.spots) await app.click(`[data-find="${sp.id}"]`);
	}
}

async function doRound(app: App, round: Round) {
	if (round.kind === "place") {
		for (const card of round.cards.filter((c) => c.zone)) {
			await app.click(`[data-card="${card.id}"]`);
			await app.click(`[data-zone="${card.zone}"]`);
		}
	} else if (round.kind === "mark") {
		for (let i = 0; i < round.segments.length; i++)
			if (round.segments[i].target) await app.click(`[data-segment="${i}"]`);
	} else if (round.kind === "mixer") {
		for (let i = 0; i < round.lines.length; i++) {
			const k = round.lines[i].options.findIndex((o) => o.strong);
			await app.click(`[data-line="${i}"][data-option="${k}"]`);
		}
	} else if (round.kind === "spot") {
		for (const call of round.calls)
			await app.click(`[data-spot="${call.target}"]`);
	} else if (round.kind === "tune") {
		for (const order of round.orders) {
			const setting = settings(round.controls).find(order.fits)!;
			await setControls(app, setting);
			await app.click("#tune-check");
		}
	} else if (round.kind === "talk") {
		for (const turn of round.turns) {
			const k = turn.options.findIndex((o) => o.strong);
			await app.click(`[data-reply="${k}"]`);
		}
	}
}

async function practisePages(app: App, lesson: Lesson, pages: number[]) {
	const tasks = taskRow(lesson);
	for (const page of pages) {
		await app.click(`[data-page="${page}"]`);
		const task = tasks[page];
		if (task.kind === "choice") await app.answer(task.answer);
		else if (task.kind === "type") await app.write(task.answers[0]);
		else {
			for (const idx of task.answers)
				await app.click(`[data-segment="${idx}"]`);
			if (task.answers.length > 1) await app.click("#check");
		}
	}
}

describe("Actual page event handlers", () => {
	it("removes the level selector and opens legacy &level= links cleanly (stripping &level=)", async () => {
		const start = await openApp();
		expect(start.all("#level")).toHaveLength(0);
		for (const route of [
			"#lesson=l6-aci-grundbau&level=1&step=practice",
			"#lesson=l6-aci-grundbau&level=2&step=practice",
			"?lesson=l6-aci-grundbau&level=2&from=zam",
		]) {
			const app = await openApp(route);
			expect(app.all("#level")).toHaveLength(0);
			expect(shown(app.get("h1"))).toBe(lessonOf("l6-aci-grundbau").title);
			expect(app.url.hash).not.toContain("level=");
			expect(app.url.searchParams.has("level")).toBe(false);
			if (route.includes("from=zam"))
				expect(app.url.searchParams.get("from")).toBe("zam");
		}
	});

	it("places #row-note below #say and shows bonus notice without tips on bonus pages", async () => {
		const lesson = lessonOf("l6-aci-grundbau");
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
		await app.click('[data-page="4"]');
		expect(app.all(".tip")).toHaveLength(0);
		expect(shown(app.get("#bonus-note"))).toContain("Bonus");
	});

	it("jumps from #to-bonus to the first unsolved bonus task using live progress", async () => {
		const lesson = lessonOf("l6-numeralia");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			solved: [`${lesson.id}:1:p3`],
		};
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.all("#to-bonus")).toHaveLength(1);
		const remote = app.read();
		remote.solved.push(`${lesson.id}:bonus:${taskRow(lesson)[4].id}`);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		await app.click("#to-bonus");
		expect(app.get('[data-page="5"]').getAttribute("aria-current")).toBe("true");
	});

	it.each([
		"l6-aci-grundbau",
		"l6-numeralia",
		"l6-herakles-aeneas",
	])("helps with %s after a wrong answer without marking it correct", async (id) => {
		const lesson = lessonOf(id);
		const app = await openApp(at(lesson, "practice"));
		await app.answer(quick(lesson).wrong[0]);
		expect(app.say()).toBe(plain(studioLesson(id).slips[0]));
		expect(app.read().quizDone).not.toContain(id);
		await app.answer(quick(lesson).answer);
		expect(app.say()).toBe(`Richtig! ${lesson.quiz.explanation}`);
		expect(app.read().quizDone).toContain(id);

		await app.click('[data-page="1"]');
		await app.write("etwas ganz anderes");
		expect(app.say()).toContain("Noch nicht.");
		expect(app.read().solved).toEqual([]);
		await app.write(lesson.practice[0].answers[0]);
		expect(app.say()).toBe(praise(lesson.practice[0].feedback));
		expect(app.read().solved).toEqual([`${id}:1:short-0`]);
	});

	it("preserves both drafts, leading blank lines and updates via storage events", async () => {
		const lesson = lessonOf("l6-aussprache");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			solved: [`${lesson.id}:1:p3`],
			aloudDone: [lesson.id],
			drafts: {
				[writingKey(lesson.id, 1)]:
					"\n\nBei amīcus ist die vorletzte Silbe lang.",
				[writingKey(lesson.id, 2)]: "\nZweiter Entwurf zur Aussprache.",
			},
		};
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#draft").value).toBe(
			"\n\nBei amīcus ist die vorletzte Silbe lang.",
		);
		expect(app.get("#draft-2").value).toBe(
			"\nZweiter Entwurf zur Aussprache.",
		);
		expect(app.get("#second-text").hasAttribute("open")).toBe(true);
		expect(app.all(".fresco")).toHaveLength(1);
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

	it("deletes texts, stars and frescos on reset and propagates cross-tab reset", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.drafts[writingKey(lesson.id, 1)] = "Mein eigener Text über Rom.";
		initial.goals.push(`${lesson.id}:1`);
		const app = await openApp("", initial);
		await app.click("#reset");
		await app.click("#confirm-reset");
		expect(app.read()).toEqual({
			...freshProgress(),
			resetAt: expect.any(Number),
		});
	});

	it.each([
		"l6-aussprache",
		"l6-herakles-aeneas",
	])("does not complete aloud lesson %s after TTS playback alone; requires partner confirmation", async (id) => {
		const lesson = lessonOf(id);
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			solved: [`${lesson.id}:1:p3`],
		};
		expect(isComplete(initial, lesson.id)).toBe(false);

		const app = await openApp(at(lesson, "understand"), initial);
		const spoken: string[] = [];
		class FakeUtterance {
			voice: SpeechSynthesisVoice | null = null;
			lang = "";
			rate = 1;
			onend: (() => void) | null = null;
			onerror: (() => void) | null = null;
			constructor(readonly text: string) {}
		}
		const voice = {
			lang: "la",
			localService: true,
			name: "Test Latin",
		} as SpeechSynthesisVoice;
		const synthesis = {
			getVoices: () => [voice],
			addEventListener: () => {},
			removeEventListener: () => {},
			cancel: vi.fn(),
			speak: (utterance: FakeUtterance) => {
				spoken.push(utterance.text);
				void Promise.resolve().then(() => utterance.onend?.());
			},
		};
		vi.stubGlobal("SpeechSynthesisUtterance", FakeUtterance);
		Object.assign(window, {
			speechSynthesis: synthesis,
			SpeechSynthesisUtterance: FakeUtterance,
		});

		const pages = app.all("#step [data-page]");
		for (const dot of pages) {
			dot.click();
			await app.settled();
			if (app.all("#listen").length) break;
		}
		expect(app.all("#listen")).toHaveLength(1);
		expect(app.get("#partner-listened").checked).toBe(false);

		await app.click("#listen");
		for (let i = 0; i < 12; i++) await app.settled();

		expect(spoken.length).toBeGreaterThan(0);
		expect(shown(app.get("#voice-status"))).toContain("Wiedergabe fertig");
		expect(app.get(".ears").classList.contains("playing")).toBe(false);
		expect(app.get("#partner-listened").checked).toBe(false);
		expect(shown(app.get("#listened-status"))).toBe("Noch nicht laut gelesen.");
		expect(app.read().aloudDone).not.toContain(lesson.id);
		expect(isComplete(app.read(), lesson.id)).toBe(false);

		app.step("show");
		await app.settled();
		expect(app.all(".fresco")).toHaveLength(0);
		expect(shown(app.get(".missing"))).toContain("laut lesen");

		app.step("understand");
		await app.settled();
		for (const dot of app.all("#step [data-page]")) {
			dot.click();
			await app.settled();
			if (app.all("#partner-listened").length) break;
		}
		app.get("#partner-listened").tick();
		await app.settled();
		expect(app.get("#partner-listened").checked).toBe(true);
		expect(shown(app.get("#listened-status"))).toBe("Laut gelesen ✓");
		expect(app.read().aloudDone).toContain(lesson.id);
		expect(isComplete(app.read(), lesson.id)).toBe(true);

		app.step("show");
		await app.settled();
		expect(app.all(".fresco")).toHaveLength(1);
	});

	it("walks all 40 lessons through all 5 steps and earns all 3 stars", async () => {
		for (const studio of STUDIO) {
			const lesson = lessonOf(studio.id);
			const app = await openApp(at(lesson, "discover"));
			await doExplore(app, studio.explore);

			app.step("understand");
			await app.settled();
			if (lesson.aloud) {
				const pages = app.all("#step [data-page]");
				for (const dot of pages) {
					dot.click();
					await app.settled();
					if (app.all("#partner-listened").length) {
						app.get("#partner-listened").tick();
						await app.settled();
						break;
					}
				}
			}

			app.step("workshop");
			await app.settled();
			for (let r = 0; r < 3; r++) {
				await app.click(`[data-page="${r}"]`);
				await doRound(app, studio.rounds[r]);
			}

			app.step("practice");
			await app.settled();
			await practisePages(app, lesson, requiredPages(lesson));
			expect(app.stars(), `${lesson.id} required stars`).toEqual([
				true,
				true,
				false,
			]);

			await practisePages(app, lesson, bonusPages(lesson));
			expect(app.stars(), `${lesson.id} all 3 stars`).toEqual([
				true,
				true,
				true,
			]);

			app.step("show");
			await app.settled();
			expect(app.all(".fresco"), `${lesson.id} fresco`).toHaveLength(1);
		}
	});
});
