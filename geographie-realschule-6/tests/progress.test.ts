import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { MOTION_KEY } from "../src/motion";
import {
	completion,
	confirmWriting,
	freshProgress,
	isComplete,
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
import {
	practiceTasks,
	requiredTasks,
	starsOf,
	taskSolved,
} from "../src/studio/stars";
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
		save() {
			expect(saveProgress(progress, baseline)).toBe(true);
			baseline = structuredClone(progress);
		},
	};
}

const lesson = findLesson("klimadiagramm")!;
const id = lesson.id;
const otherId = "brenner";
const key = writingKey(id, 1);
const firstText =
	"Auf der waagerechten Achse stehen die zwölf Monate, links °C und rechts mm.";
const changedText =
	"Die Temperaturkurve am Mittelmeer reicht im Sommer deutlich höher als am Atlantik.";

describe("storage key isolation and v0.0 fixture compatibility", () => {
	it("pins the Grade 6 Realschule storage and motion keys", () => {
		expect(STORAGE_KEY).toBe("geographie_rs6_academy_progress_v1");
		expect(MOTION_KEY).toBe("geographie_rs6_motion");
	});

	it("keeps finished v0.0 lessons finished, preserves drafts and project, and never lets a bonus finish a half-done lesson", () => {
		const progress = parseProgress(JSON.stringify(v00Snapshot));
		const doneModel = findLesson("europa-natur")!;
		const doneProject = findLesson("europa-laenderprojekt")!;
		const halfLesson = findLesson("klimadiagramm")!;

		expect(progress).not.toHaveProperty("level");
		expect(progress.activeLessonId).toBe("klimadiagramm");
		expect(progress.earlier).toEqual(["europa-natur", "europa-laenderprojekt"]);
		expect(isComplete(progress, doneModel.id)).toBe(true);
		expect(isComplete(progress, doneProject.id)).toBe(true);
		expect(starsOf(progress, doneModel)).toEqual([true, true, false]);
		expect(
			practiceTasks(doneModel).map((t) => taskSolved(progress, doneModel, t)),
		).toEqual([true, true, true, true, false, false]);
		expect(completion(progress)).toEqual({ completed: 2, total: 25, percent: 8 });

		// All drafts (:1 and :2) and all project fields survive intact.
		expect(progress.drafts["europa-natur:1"]).toContain("Donau");
		expect(progress.drafts["europa-natur:2"]).toContain("Eurasien");
		expect(progress.drafts["europa-laenderprojekt:1"]).toContain("Spanien");
		expect(progress.drafts["klimadiagramm:1"]).toContain("Monate");
		expect(progress.project.countryName).toBe("Spanien");
		expect(progress.project.countryLocation).toContain("Madrid");
		expect(progress.project.place).toBe("Kreta (Iraklio)");
		expect(progress.project.question).toContain("Talstraßen");

		// Half-done v0.0 lesson keeps its quiz & workshop marks and stays unfinished.
		expect(isComplete(progress, halfLesson.id)).toBe(false);
		expect(starsOf(progress, halfLesson)).toEqual([true, false, false]);
		expect(
			requiredTasks(halfLesson).filter(
				(t) => !taskSolved(progress, halfLesson, t),
			),
		).toHaveLength(3);

		// Solving BOTH bonus tasks (pages 4 & 5) must NEVER finish the half-done v0.0 lesson!
		const halfRow = practiceTasks(halfLesson);
		recordTask(progress, halfLesson, halfRow[4]);
		recordTask(progress, halfLesson, halfRow[5]);
		expect(starsOf(progress, halfLesson)).toEqual([true, false, true]);
		expect(isComplete(progress, halfLesson.id)).toBe(false);

		// Solving the remaining 3 guided tasks (pages 1..3) finishes it cleanly.
		for (const page of [1, 2, 3])
			recordTask(progress, halfLesson, halfRow[page]);
		expect(isComplete(progress, halfLesson.id)).toBe(true);
		expect(starsOf(progress, halfLesson)).toEqual([true, true, true]);
	});
});

describe("two open tabs, project merge and reset", () => {
	it("preserves another tab's draft, goals, tasks and project fields on navigation", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.writingDone.push(key);
		recordGoal(first.progress, id, 1);
		recordTask(first.progress, lesson, practiceTasks(lesson)[1]);
		first.progress.project.countryName = "Norwegen";
		first.save();
		stale.progress.activeLessonId = otherId;
		stale.save();
		const loaded = loadProgress();
		expect(loaded.drafts[key]).toBe(firstText);
		expect(loaded.writingDone).toEqual([key]);
		expect(loaded.goals).toEqual([`${id}:1`]);
		expect(loaded.solved).toEqual([`${id}:1:p1`]);
		expect(loaded.project.countryName).toBe("Norwegen");
		expect(stale.progress.activeLessonId).toBe(otherId);
	});

	it("does not restore an assessment belonging to an older draft text", () => {
		const seed = openTab();
		updateDraft(seed.progress, id, 1, firstText);
		seed.progress.writingDone.push(key);
		seed.save();
		const editor = openTab();
		const stale = openTab();
		updateDraft(editor.progress, id, 1, changedText);
		editor.save();
		stale.progress.quizDone.push(otherId);
		stale.save();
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
		stored.project.place = "München";
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.writingDone).toContain(key);
		expect(merged.project.place).toBe("München");
		expect(merged.activeLessonId).toBe(otherId);
	});

	it("propagates a confirmed reset and wipes drafts, project and earlier marks", () => {
		store.set(STORAGE_KEY, JSON.stringify(v00Snapshot));
		const first = openTab();
		expect(isComplete(first.progress, "europa-natur")).toBe(true);
		expect(first.progress.project.countryName).toBe("Spanien");
		const stale = openTab();
		Object.assign(first.progress, resetProgress(first.progress));
		first.save();
		stale.save();
		const reloaded = loadProgress();
		expect(reloaded.drafts).toEqual({});
		expect(reloaded.goals).toEqual([]);
		expect(reloaded.earlier).toEqual([]);
		expect(reloaded.project.countryName).toBe("");
		expect(reloaded.project.place).toBe("");
		expect(reloaded.resetAt).toBeGreaterThan(0);
	});

	it("returns false when storage is full and succeeds on retry", () => {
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
		expect(saveProgress(tab.progress, freshProgress())).toBe(false);
		vi.stubGlobal("localStorage", working);
		tab.save();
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
			const row = practiceTasks(item);
			for (const g of [1, 2, 3]) recordGoal(p, item.id, g);
			for (const page of [0, 1, 2]) recordTask(p, item, row[page]);
			expect(isComplete(p, item.id)).toBe(false);
			for (const page of [4, 5]) recordTask(p, item, row[page]);
			expect(isComplete(p, item.id)).toBe(false);
			recordTask(p, item, row[3]);
			expect(isComplete(p, item.id)).toBe(true);
		}
	});
});
