import { afterEach, describe, expect, it, vi } from "vitest";
import shell from "../index.html?raw";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	freshProgress,
	STORAGE_KEY,
	writingKey,
} from "../src/storage/progress";
import { STUDIO, studioLesson } from "../src/studio/content";
import { signalFor } from "../src/studio/engine";
import { plain } from "../src/studio/rich";
import {
	bonusPages,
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
	const url = new URL(`http://localhost/englisch-mittelschule-5/${route}`);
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
const at = (lesson: Lesson, step: StepId) =>
	`#lesson=${lesson.id}&step=${step}`;

describe("Actual page event handlers", () => {
	it("shows no level picker on journey or lesson pages", async () => {
		const app = await openApp();
		expect(app.all("#level")).toHaveLength(0);
		await app.click("#continue");
		expect(app.all("#level")).toHaveLength(0);
	});
	it("refreshes the journey when another tab finishes a lesson", async () => {
		const lesson = LESSONS[0];
		const app = await openApp();
		expect(app.get(".stage-count").textContent).toBe("0/6");
		const remote = app.read();
		const key = writingKey(lesson.id, 1);
		remote.quizDone.push(lesson.id);
		remote.practiceDone.push(lesson.id);
		remote.workshopDone.push(lesson.id);
		remote.drafts[key] = "This text was compared in the other tab.";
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
		expect(app.url.hash).toContain(`lesson=${LESSONS[1].id}`);
	});
	it.each([
		"#lesson=e5m-to-be&level=1",
		"#lesson=e5m-to-be&level=2",
		"?lesson=e5m-to-be&level=2&from=zam",
	])(
		"opens legacy level links cleanly without writing level back: %s",
		async (route) => {
			const app = await openApp(route);
			expect(shown(app.get("h1"))).toBe(lessonOf("e5m-to-be").title);
			expect(app.all("#level")).toHaveLength(0);
			expect(app.url.hash).not.toContain("level=");
			if (route.includes("from=zam"))
				expect(app.url.searchParams.get("from")).toBe("zam");
		},
	);
	it.each(["e5m-to-be", "e5m-have-got", "e5m-riddles-rhymes-stories"])(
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
	it("places the completion notice strictly below the answer feedback (#row-note after #say)", async () => {
		const lesson = lessonOf("e5m-to-be");
		const app = await openApp(at(lesson, "practice"));
		await practisePages(app, lesson, requiredPages(lesson));
		const step = app.get("#step");
		const ids = step.children
			.filter((n): n is PageNode => typeof n !== "string")
			.map((n) => n.getAttribute("id"));
		const sayIdx = ids.indexOf("say");
		const noteIdx = ids.indexOf("row-note");
		expect(sayIdx).toBeGreaterThan(-1);
		expect(noteIdx).toBeGreaterThan(sayIdx);
		expect(app.get("#row-note").textContent).toContain("geschafft");
	});
	it("opens bonus via #to-bonus on the postcard after required tasks are done", async () => {
		const lesson = lessonOf("e5m-to-be");
		const initial = freshProgress();
		initial.goals = [1, 2, 3].map((g) => `${lesson.id}:${g}`);
		const app = await openApp(at(lesson, "practice"), initial);
		await practisePages(app, lesson, requiredPages(lesson));
		expect(app.stars()).toEqual([true, true, false]);
		app.step("show");
		expect(shown(app.get(".postcard"))).toContain(
			plain(studioLesson(lesson.id).card),
		);
		await app.click("#to-bonus");
		expect(app.get("#bonus-note").textContent).toContain("Bonus");
		expect(app.all(".tip")).toHaveLength(0);
	});
	it.each(["e5m-british-isles", "e5m-have-got", "e5m-to-be"])(
		"keeps full legacy Level 2 finished with all three stars and no open required tasks: %s",
		async (id) => {
			const lesson = lessonOf(id);
			const legacy = {
				...freshProgress(),
				level: 2,
				goals: [1, 2, 3].map((g) => `${id}:${g}`),
				solved: LEGACY_LEVEL2_IDS[id].map((tid) => solvedKey(id, 2, tid)),
			};
			const app = await openApp(at(lesson, "practice"), legacy);
			expect(app.stars()).toEqual([true, true, true]);
			expect(app.get("#row-note").textContent).toContain("geschafft");
			for (const page of requiredPages(lesson))
				expect(app.get(`[data-page="${page}"]`).classList.contains("on")).toBe(
					true,
				);
			app.step("show");
			expect(shown(app.get(".postcard"))).toContain(
				plain(studioLesson(id).card),
			);
			expect(app.all("#to-bonus")).toHaveLength(0);
			await app.click("#back");
			expect(
				app.get(`[data-lesson="${id}"]`).classList.contains("complete"),
			).toBe(true);
		},
	);
	it("never completes a half-done legacy Level 2 when new bonus answers are given", async () => {
		const lesson = lessonOf("e5m-to-be");
		const legacy = {
			...freshProgress(),
			level: 2,
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			solved: ["t1", "t2"].map((tid) => solvedKey(lesson.id, 2, tid)),
		};
		const app = await openApp(at(lesson, "practice"), legacy);
		expect(app.stars()).toEqual([true, false, false]);
		await practisePages(app, lesson, bonusPages(lesson));
		expect(app.stars()).toEqual([true, false, true]);
		await app.click("#back");
		expect(
			app.get(`[data-lesson="${lesson.id}"]`).classList.contains("complete"),
		).toBe(false);
	});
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
		initial.drafts[key] = "Ein unveränderter ausreichend langer Entwurf.";
		initial.writingDone.push(key);
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		for (const box of app.all("#comparison .criterion")) box.tick();
		await app.click("#accept");
		expect(app.read().writingDone).toContain(key);
	});
	it("shows a text changed in another tab and does not confirm it unread", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key = writingKey(lesson.id, 1);
		initial.drafts[key] = "The first version of this text.";
		const app = await openApp(at(lesson, "show"), initial);
		await app.click("#compare");
		expect(app.get("#accept").disabled).toBe(true);
		for (const box of app.all("#comparison .criterion")) box.tick();
		const remote = app.read();
		remote.drafts[key] = "The changed text from another tab.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.read().writingDone).not.toContain(key);
		expect(app.get("#draft").value).toBe(remote.drafts[key]);
		expect(app.get("#comparison").innerHTML).toBe("");
		expect(app.get("#writing-status").textContent).toContain("anderen Tab");
	});
	it("syncs a cross-tab edit to the voluntary second text and opens #second-text without clobbering #draft", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key1 = writingKey(lesson.id, 1);
		const key2 = writingKey(lesson.id, 2);
		initial.drafts[key1] = "My first text stays untouched.";
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#second-text").open).toBe(false);
		const remote = app.read();
		remote.drafts[key2] = "Second voluntary text written in another tab.";
		app.stored.set(STORAGE_KEY, JSON.stringify(remote));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.get("#second-text").open).toBe(true);
		expect(app.get("#draft-2").value).toBe(remote.drafts[key2]);
		expect(app.get("#draft").value).toBe("My first text stays untouched.");
		expect(app.get("#writing-status-2").textContent).toContain("anderen Tab");
	});
	it("auto-opens #second-text when a legacy Level 2 draft already exists", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		const key2 = writingKey(lesson.id, 2);
		initial.drafts[key2] = "My saved former level 2 text is still here.";
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.get("#second-text").open).toBe(true);
		expect(app.get("#draft-2").value).toBe(initial.drafts[key2]);
	});
	it("shows where a text stays next to both text fields", async () => {
		for (const lesson of LESSONS) {
			const app = await openApp(at(lesson, "show"));
			const notes = app.all(".privacy");
			expect(notes).toHaveLength(2);
			for (const note of notes)
				expect(note.textContent).toContain("eigenes Benutzerkonto");
		}
	});
	it("uses single-row wording on the reference page without Level 1 or Level 2", async () => {
		const app = await openApp("#view=reference");
		const text = app.get("main").textContent;
		expect(text).toContain("Bonusaufgaben");
		expect(text).not.toMatch(/Level\s*[12]/i);
	});
	it("updates #card immediately when a confirmed writing draft is edited", async () => {
		const lesson = lessonOf("e5m-invitations-letters");
		const key = writingKey(lesson.id, 1);
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			drafts: { [key]: lesson.tasks[1].model },
			writingDone: [key],
		};
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.all(".postcard")).toHaveLength(1);
		app.get("#draft").enter("Changed draft that needs a new comparison.");
		await app.settled();
		expect(app.all(".postcard")).toHaveLength(0);
		expect(app.get("#card").textContent).toContain("dein Text mit Vergleich");
	});
	it("re-renders and forgets cached workshop rounds on a cross-tab reset while in a lesson", async () => {
		const lesson = lessonOf("e5m-to-be");
		const initial = {
			...freshProgress(),
			goals: [1, 2, 3].map((g) => `${lesson.id}:${g}`),
			quizDone: [lesson.id],
			practiceDone: [lesson.id],
			drafts: { [writingKey(lesson.id, 1)]: "My own text before reset." },
		};
		const app = await openApp(at(lesson, "show"), initial);
		expect(app.stars()).toEqual([true, true, false]);
		expect(app.all(".postcard")).toHaveLength(1);
		const wiped = { ...freshProgress(), resetAt: Date.now() + 1000 };
		app.stored.set(STORAGE_KEY, JSON.stringify(wiped));
		window.dispatchEvent(
			Object.assign(new Event("storage"), { key: STORAGE_KEY }),
		);
		expect(app.stars()).toEqual([false, false, false]);
		app.step("show");
		expect(app.all(".postcard")).toHaveLength(0);
		expect(app.get("#draft").value).toBe("");
		expect(app.get("#writing-status").textContent).not.toContain("anderen Tab");
	});
	it("deletes texts and stars on reset", async () => {
		const lesson = LESSONS[0];
		const initial = freshProgress();
		initial.drafts[writingKey(lesson.id, 1)] = "My very own text, only mine.";
		initial.drafts[writingKey(lesson.id, 2)] = "My second text, also mine.";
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
		await practisePages(app, lesson, requiredPages(lesson));
		expect(app.stars()).toEqual([true, true, false]);
		expect(app.get("#row-note").textContent).toContain("geschafft");

		app.step("show");
		if (studio.ownText) {
			expect(app.all(".postcard")).toHaveLength(0);
			app.get("#draft").enter(lesson.tasks[1].model);
			await app.click("#compare");
			for (const box of app.all("#comparison .criterion")) box.tick();
			await app.click("#accept");
		}
		expect(shown(app.get(".postcard"))).toContain(plain(studio.card));

		app.step("practice");
		await practisePages(app, lesson, bonusPages(lesson));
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
