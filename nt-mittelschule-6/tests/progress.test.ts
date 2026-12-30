import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import {
	completion,
	confirmWriting,
	freshProgress,
	isComplete,
	LEGACY_STORAGE_KEY,
	loadProgress,
	mergeProgress,
	parseProgress,
	recordGoal,
	recordTask,
	resetProgress,
	saveProgress,
	STORAGE_KEY,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import { rowMarks, starsOf, tasksOpen } from "../src/studio/stars";
import v00Snapshot from "./fixtures/progress-v0.0.json";

let store: Map<string, string>;

beforeEach(() => {
	store = new Map<string, string>();
	vi.stubGlobal("localStorage", {
		getItem: (key: string) => store.get(key) ?? null,
		setItem: (key: string, value: string) => {
			store.set(key, value);
		},
		removeItem: (key: string) => {
			store.delete(key);
		},
	});
});
afterEach(() => vi.unstubAllGlobals());

function openTab() {
	const progress = loadProgress();
	let baseline = structuredClone(progress);
	return {
		progress,
		async save() {
			expect(await saveProgress(progress, baseline)).toBe(true);
			baseline = structuredClone(progress);
		},
	};
}

const lesson = findLesson("c6-molekuele")!;
const id = lesson.id;
const otherId = "nt6-hebel";
const key = writingKey(id, 1);
const firstText =
	"H2O besteht aus zwei Wasserstoffatomen und einem Sauerstoffatom und ist eine Verbindung.";
const changedText =
	"O2 enthält nur eine Atomsorte und gehört deshalb zum Element Sauerstoff.";

describe("storage keys and legacy chemistry migration", () => {
	it("pins the v0.0 storage keys so packages never overwrite each other", () => {
		expect(STORAGE_KEY).toBe("nt_ms6_academy_progress_v1");
		expect(LEGACY_STORAGE_KEY).toBe("chemie_ms6_academy_progress_v1");
	});

	it("copies legacy chemie_ms6 progress once when the new key is absent", () => {
		store.set(LEGACY_STORAGE_KEY, JSON.stringify(v00Snapshot));
		const loaded = loadProgress();
		expect(isComplete(loaded, "c6-forschen")).toBe(true);
		expect(isComplete(loaded, "c6-molekuele")).toBe(false);
		expect(loaded.earlier).toEqual(["c6-forschen"]);
		expect(loaded.drafts["c6-forschen:1"]).toContain("60 °C");
		expect(loaded.drafts["c6-forschen:2"]).toContain("unfair");
		expect(loaded.drafts["c6-molekuele:1"]).toContain("Verbindung");
		expect(store.get(STORAGE_KEY)).toBeTruthy();
	});

	it("never revives legacy chemie_ms6 progress or texts after a reset", async () => {
		store.set(LEGACY_STORAGE_KEY, JSON.stringify(v00Snapshot));
		const tab = openTab();
		expect(isComplete(tab.progress, "c6-forschen")).toBe(true);
		Object.assign(tab.progress, resetProgress(tab.progress));
		await tab.save();
		const reloaded = loadProgress();
		expect(reloaded.earlier).toEqual([]);
		expect(reloaded.drafts).toEqual({});
		expect(isComplete(reloaded, "c6-forschen")).toBe(false);
		expect(store.has(LEGACY_STORAGE_KEY)).toBe(false);
	});
});

describe("version 0.0 fixture compatibility", () => {
	it("keeps finished v0.0 lessons finished, preserves all drafts, and never lets a bonus finish a half-done v0.0 lesson", () => {
		const progress = parseProgress(JSON.stringify(v00Snapshot));
		const doneLesson = findLesson("c6-forschen")!;
		const halfLesson = findLesson("c6-molekuele")!;

		expect(progress).not.toHaveProperty("level");
		expect(progress.activeLessonId).toBe("c6-molekuele");
		expect(isComplete(progress, doneLesson.id)).toBe(true);
		expect(starsOf(progress, doneLesson)).toEqual([true, true, false]);
		expect(rowMarks(progress, doneLesson)).toEqual([
			true,
			true,
			true,
			true,
			false,
			false,
		]);
		expect(completion(progress)).toEqual({ completed: 1, total: 38, percent: 3 });

		// Half-done v0.0 lesson keeps its quiz & workshop marks and draft, stays open.
		expect(isComplete(progress, halfLesson.id)).toBe(false);
		expect(starsOf(progress, halfLesson)).toEqual([true, false, false]);
		expect(tasksOpen(progress, halfLesson)).toBe(3);

		// Solving BOTH bonus tasks (pages 4 & 5) must NEVER finish the half-done v0.0 lesson!
		recordTask(progress, halfLesson, 4);
		recordTask(progress, halfLesson, 5);
		expect(starsOf(progress, halfLesson)).toEqual([true, false, true]);
		expect(isComplete(progress, halfLesson.id)).toBe(false);

		// Solving the remaining 3 guided tasks (pages 1..3) finishes it cleanly.
		for (const page of [1, 2, 3]) recordTask(progress, halfLesson, page);
		expect(isComplete(progress, halfLesson.id)).toBe(true);
		expect(starsOf(progress, halfLesson)).toEqual([true, true, true]);
	});
});

describe("two open tabs", () => {
	it("preserves another tab's draft, goals, tasks and checks on navigation", async () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.writingDone.push(key);
		recordGoal(first.progress, id, 1);
		recordTask(first.progress, lesson, 1);
		await first.save();
		stale.progress.activeLessonId = otherId;
		await stale.save();
		const loaded = loadProgress();
		expect(loaded.drafts[key]).toBe(firstText);
		expect(loaded.writingDone).toEqual([key]);
		expect(loaded.goals).toEqual([`${id}:1`]);
		expect(loaded.solved).toEqual([`${id}:1:p1`]);
		expect(stale.progress.activeLessonId).toBe(otherId);
	});

	it("does not restore an assessment belonging to an older draft text", async () => {
		const seed = openTab();
		updateDraft(seed.progress, id, 1, firstText);
		seed.progress.writingDone.push(key);
		await seed.save();
		const editor = openTab();
		const stale = openTab();
		updateDraft(editor.progress, id, 1, changedText);
		await editor.save();
		stale.progress.quizDone.push(otherId);
		await stale.save();
		expect(loadProgress().drafts[key]).toBe(changedText);
		expect(loadProgress().writingDone).not.toContain(key);
	});

	it("adopts a storage event without changing this tab's active lesson", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		own.activeLessonId = otherId;
		updateDraft(stored, id, 1, firstText);
		stored.writingDone.push(key);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.writingDone).toContain(key);
		expect(merged.activeLessonId).toBe(otherId);
	});

	it("propagates a confirmed reset and prevents a stale tab from resurrecting progress", async () => {
		const first = openTab();
		updateDraft(first.progress, id, 1, firstText);
		recordGoal(first.progress, id, 1);
		await first.save();
		const stale = openTab();
		Object.assign(first.progress, resetProgress(first.progress));
		await first.save();
		await stale.save();
		expect(loadProgress().drafts).toEqual({});
		expect(loadProgress().goals).toEqual([]);
		expect(loadProgress().resetAt).toBeGreaterThan(0);
	});

	it("returns false when storage is full and succeeds on retry", async () => {
		const tab = openTab();
		updateDraft(tab.progress, id, 1, firstText);
		const working = localStorage;
		vi.stubGlobal("localStorage", {
			getItem: working.getItem,
			setItem() {
				throw new Error("QuotaExceededError");
			},
			removeItem: working.removeItem,
		});
		expect(await saveProgress(tab.progress, freshProgress())).toBe(false);
		vi.stubGlobal("localStorage", working);
		await tab.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
	});

	it("rejects confirming writing against stale text", () => {
		const tab = openTab();
		updateDraft(tab.progress, id, 1, firstText);
		expect(confirmWriting(tab.progress, id, 1, changedText)).toBe(false);
		expect(confirmWriting(tab.progress, id, 1, firstText)).toBe(true);
		updateDraft(tab.progress, id, 1, changedText);
		expect(tab.progress.writingDone).toEqual([]);
	});

	it("never lets a brand-new learner finish a lesson with fewer than 3 goals + 4 required tasks", () => {
		for (const item of LESSONS) {
			const p = freshProgress();
			for (const g of [1, 2, 3]) recordGoal(p, item.id, g);
			for (const page of [0, 1, 2]) recordTask(p, item, page);
			expect(isComplete(p, item.id)).toBe(false);
			for (const page of [4, 5]) recordTask(p, item, page);
			expect(isComplete(p, item.id)).toBe(false);
			recordTask(p, item, 3);
			expect(isComplete(p, item.id)).toBe(true);
		}
	});
});
