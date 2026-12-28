import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	SECOND_LANGUAGE_STORAGE_KEY,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO_LESSONS as STUDIO, studioLesson } from "../src/studio/content";
import { signalFor } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import { bonusPages, requiredTasks, taskRow } from "../src/studio/stars";
import type { Control, Explore, Round, StepId } from "../src/studio/types";
import type { Lesson } from "../src/types";
import { PageNode } from "./mini-page";

const shown = (node: { textContent: string | null }): string =>
	(node.textContent ?? "").replace(/\u00a0/g, " ").replace(/\u00ad/g, "");
const flat = (text: string): string => plain(text).replace(/\u00a0/g, " ");

async function openApp(
	route = "",
	initial: unknown = freshProgress(),
	secondLang?: unknown,
) {
	vi.resetModules();
	const stored = new Map<string, string>();
	if (initial !== null && initial !== undefined)
		stored.set(STORAGE_KEY, JSON.stringify(initial));
	if (secondLang !== undefined)
		stored.set(SECOND_LANGUAGE_STORAGE_KEY, JSON.stringify(secondLang));
	const root = new PageNode("html");
	root.dataset.motion = "calm";
	const body = new PageNode("body");
	root.append(body);
	body.innerHTML = /<body>([\s\S]*)<\/body>/.exec(shell)?.[1] ?? "";
	const url = new URL(`http://localhost/franzoesisch-gymnasium-6/${route}`);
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
		readSecondLang: () =>
			JSON.parse(stored.get(SECOND_LANGUAGE_STORAGE_KEY) ?? "null"),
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
		expect(app.all("#level")).toHaveLength(0);
		expect(app.get(".stage-count").textContent).toBe("0/4");
		const remote = app.read();
		remote.earlier = [lesson.id];
		remote.workshopDone.push(lesson.id);
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#progress-strip").textContent).toContain(
			`1 von ${LESSONS.length}`,
		);
		expect(app.get(".stage-count").textContent).toBe("1/4");
		expect(
			app.get(`[data-lesson="${lesson.id}"]`).classList.contains("complete"),
		).toBe(true);
		await app.click("#continue");
		expect(app.url.hash).toContain(`lesson=${LESSONS[1].id}`);
	});
	it.each([
		"?lesson=f6-1-ville&level=1&from=zam",
		"?lesson=f6-1-ville&level=2&from=zam",
		"#lesson=f6-1-ville&level=1",
		"#lesson=f6-1-ville&level=2",
	])(
		"opens legacy level routes directly in the lesson and strips level: %s",
		async (route) => {
			const app = await openApp(route);
			expect(app.all("#level")).toHaveLength(0);
			expect(shown(app.get("main h1"))).toBe(lessonOf("f6-1-ville").title);
			expect(app.url.searchParams.has("level")).toBe(false);
			expect(app.url.hash).not.toContain("level=");
			if (route.includes("from=zam"))
				expect(app.url.searchParams.get("from")).toBe("zam");
		},
	);
	it("shows a moved-lesson notice for #lesson=f6-2-paris offline", async () => {
		const app = await openApp("#lesson=f6-2-paris&level=2");
		expect(shown(app.get(".notice"))).toContain("eigenes Paket");
		expect(app.get(".notice a").getAttribute("href")).toBe(
			"https://academy.zam-os.org/franzoesisch-2fs-gymnasium-6/#lesson=f6-2-paris",
		);
	});
	it("shows completion notice below required tasks, hides bonus tips upfront and gives help only after a wrong try", async () => {
		const lesson = lessonOf("f6-1-demonstratifs");
		const app = await openApp(at(lesson, "practice"));
		await practisePages(app, lesson, [0, 1, 2, 3]);
		expect(shown(app.get("#row-note"))).toContain("Der Bonus ist freiwillig.");
		expect(shown(app.get("#step-next"))).toBe("Zum Bonus →");
		await app.click("#step-next");
		expect(shown(app.get("#bonus-note"))).toContain("Bonus");
		expect(app.all(".tip")).toHaveLength(0);
		const b1 = taskRow(lesson)[4];
		if (b1.kind !== "tap") throw new Error("expected tap");
		app.get('[data-segment="0"]').click();
		await app.click("#check");
		expect(app.say()).toBe(flat(b1.help ?? ""));
	});
	it("keeps a v0.2 finished lesson (Text 1) finished on the map, keeps a Text-2-only v0.2 lesson unfinished and never lets bonus finish it", async () => {
		const done = lessonOf("f6-1-routine");
		const half = lessonOf("f6-1-ville");
		const v02 = {
			activeLessonId: done.id,
			level: 2,
			quizDone: [done.id, half.id],
			practiceDone: [done.id, half.id],
			workshopDone: [done.id, half.id],
			writingDone: [writingKey(done.id, 1), writingKey(half.id, 2)],
			drafts: {
				[writingKey(done.id, 1)]:
					"À sept heures, je prends le petit déjeuner. Puis je vais au collège.",
				[writingKey(half.id, 2)]:
					"Dans ce village de Bretagne, Max prend le car.",
			},
		};
		const app = await openApp("", v02);
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Reise-Tickets gesammelt`,
		);
		expect(
			app.get(`[data-lesson="${done.id}"]`).classList.contains("complete"),
		).toBe(true);
		expect(
			app.get(`[data-lesson="${half.id}"]`).classList.contains("complete"),
		).toBe(false);
		expect(app.read().drafts[writingKey(half.id, 2)]).toContain("Bretagne");
		await app.click(`[data-lesson="${half.id}"]`);
		app.step("practice");
		await practisePages(app, half, bonusPages(half));
		expect(app.stars()).toEqual([true, false, true]);
		app.step("show");
		expect(app.all(".ticket")).toHaveLength(0);
		expect(shown(app.get(".missing"))).toContain("1 Aufgabe beim Üben");
	});
	it("hands over f6-2-* entries to SECOND_LANGUAGE_STORAGE_KEY without touching existing 2FS progress on reset", async () => {
		const mixed = {
			activeLessonId: "f6-2-paris",
			quizDone: ["f6-2-bonjour", "f6-1-routine"],
			practiceDone: ["f6-2-bonjour", "f6-1-routine"],
			workshopDone: ["f6-2-bonjour", "f6-1-routine"],
			writingDone: ["f6-2-bonjour:1", "f6-1-routine:1"],
			drafts: {
				"f6-2-bonjour:1": "Bonjour, Madame. Je m’appelle Léa.",
				"f6-1-routine:1": "À sept heures, je prends le petit déjeuner.",
			},
		};
		const app = await openApp("", mixed);
		expect(app.get("#progress-strip").textContent).toContain("1 von 28");
		expect(app.readSecondLang().quizDone).toEqual(["f6-2-bonjour"]);
		await app.click("#reset");
		await app.click("#confirm-reset");
		expect(app.get("#progress-strip").textContent).toContain("0 von 28");
		expect(app.read().drafts).toEqual({});
		expect(app.readSecondLang().quizDone).toEqual(["f6-2-bonjour"]);
		expect(app.readSecondLang().drafts["f6-2-bonjour:1"]).toContain("Léa");
	});
	it("preserves a leading blank line in Text 1 and Extra Text 2 via textarea.value and inserts accent keys", async () => {
		const lesson = lessonOf("f6-1-weekend");
		const initial = freshProgress();
		initial.drafts[writingKey(lesson.id, 1)] =
			"\nSalut, Emma ! D’abord, je suis allée au marché.";
		initial.drafts[writingKey(lesson.id, 2)] =
			"\nPuis, nous avons préparé une tarte. Délicieuse !";
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#draft").value).toBe(
			initial.drafts[writingKey(lesson.id, 1)],
		);
		await app.click('.accent-bar [data-char="é"]');
		expect(app.get("#draft").value.endsWith("é")).toBe(true);
		await app.click('[data-page="1"]');
		expect(app.get("#draft").value).toBe(
			initial.drafts[writingKey(lesson.id, 2)],
		);
		expect(shown(app.get("#bonus-note"))).toContain("Extra");
	});
	it("opens legacy &level=1 and &level=2 links on live hashchange and strips level", async () => {
		const app = await openApp("");
		for (const level of ["1", "2"]) {
			app.url.hash = `#lesson=f6-1-ville&level=${level}&step=practice`;
			window.dispatchEvent(new Event("hashchange"));
			await app.settled();
			expect(app.get("h1").textContent).toBe(
				"Paris, Lyon, Nantes et la Bretagne",
			);
			expect(app.url.hash).not.toContain("level=");
		}
	});
	it("shows privacy notice on both text tabs in every lesson", async () => {
		for (const lesson of LESSONS) {
			const app = await openApp(at(lesson, "show"));
			expect(app.get(".privacy").textContent).toContain("eigenes Benutzerkonto");
			await app.click('[data-page="1"]');
			expect(app.get(".privacy").textContent).toContain("eigenes Benutzerkonto");
		}
	});
});

/* ---------- full walkthrough of all 28 lessons ---------- */
const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);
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
		const green = all(ids).filter(
			(o) =>
				signalFor(round.core, o) === "go" &&
				(!round.requiredStarts?.length || round.requiredStarts.includes(o[0])),
		);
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
async function practisePages(
	app: App,
	lesson: Lesson,
	pages: number[],
): Promise<void> {
	const tasks = taskRow(lesson);
	for (const i of pages) {
		const task = tasks[i];
		await app.click(`[data-page="${i}"]`);
		expect(shown(app.get(".question"))).toBe(flat(task.question));
		if (task.kind === "choice") await app.answer(task.answer);
		else if (task.kind === "type") await app.write(task.answers[0]);
		else {
			for (const answer of task.answers)
				app.get(`[data-segment="${answer}"]`).click();
			if (task.answers.length > 1) app.get("#check").click();
			await app.settled();
		}
		expect(app.say()).toBe(flat(`Richtig! ${task.explain}`));
	}
}

describe("the whole way through every lesson", () => {
	it.each(STUDIO.map((s) => s.id))("%s", async (id) => {
		const lesson = lessonOf(id);
		const studio = studioLesson(id);
		const app = await openApp(`#lesson=${id}`);
		const page = () => {
			const text = shown(app.get("#main"));
			expect(text).not.toMatch(/[~*]|NaN|undefined/);
			return text;
		};
		expect(app.stars()).toEqual([false, false, false]);

		expect(page()).toContain(flat(studio.hook));
		expect(page()).not.toContain(flat(studio.found));
		explore(app, studio.explore);
		expect(shown(app.get("#found"))).toBe(flat(studio.found));

		app.step("understand");
		for (const piece of studio.pieces) {
			expect(shown(app.get(".lead"))).toBe(flat(piece.text));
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
			expect(app.say()).toBe(flat(round.done));
			expect(app.read().goals).toHaveLength(i + 1);
		}
		expect(app.stars()).toEqual([true, false, false]);

		app.step("practice");
		await practisePages(
			app,
			lesson,
			requiredTasks(lesson).map((_, i) => i),
		);
		expect(app.stars()).toEqual([true, true, false]);
		expect(shown(app.get("#row-note"))).toContain("Der Bonus ist freiwillig.");

		app.step("show");
		expect(shown(app.get(".ticket"))).toContain(flat(studio.card));

		await app.click("#to-bonus");
		await practisePages(app, lesson, bonusPages(lesson));
		expect(app.stars()).toEqual([true, true, true]);
		page();

		await app.click("#back");
		expect(app.get(".tray").textContent).toBe(
			`1 von ${LESSONS.length} Reise-Tickets gesammelt`,
		);
		expect(
			app.get(`[data-lesson="${id}"]`).classList.contains("complete"),
		).toBe(true);
	});
});
