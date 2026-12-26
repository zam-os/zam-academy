import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	confirmWriting,
	freshProgress,
	loadProgress,
	mergeProgress,
	resetProgress,
	saveProgress,
	updateDraft,
} from "../src/storage/progress";

beforeEach(() => {
	const values = new Map<string, string>();
	vi.stubGlobal("localStorage", {
		getItem: (key: string) => values.get(key) ?? null,
		setItem: (key: string, value: string) => {
			values.set(key, value);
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

const id = "fl-3-umfang-flaeche";
const otherId = "nz-6-runden";
const goal = "gleich-u";
const firstText =
	"Mein Gehege ist 9 cm lang und 4 cm breit, also ist der Umfang 26 cm.";
const changedText =
	"Ich habe meine Erklärung zum Umfang noch einmal überarbeitet.";

describe("two open tabs", () => {
	it("preserves another tab's draft, assessment and completed checks on navigation", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, firstText);
		first.progress.writingDone.push(id);
		first.progress.quizDone.push(id);
		first.progress.labGoals[id] = [goal];
		first.save();
		stale.progress.activeLessonId = otherId;
		stale.progress.difficultyLevel = 2;
		stale.save();
		expect(loadProgress().drafts[id]).toBe(firstText);
		expect(loadProgress().writingDone).toEqual([id]);
		expect(loadProgress().labGoals[id]).toEqual([goal]);
		expect(stale.progress.activeLessonId).toBe(otherId);
		expect(stale.progress.difficultyLevel).toBe(2);
	});

	it("joins work on different drafts without treating stale drafts as edits", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, firstText);
		first.save();
		updateDraft(second.progress, otherId, changedText);
		second.save();
		first.progress.quizDone.push(id);
		first.save();
		expect(loadProgress().drafts).toEqual({
			[id]: firstText,
			[otherId]: changedText,
		});
	});

	it("does not restore an assessment belonging to the old text", () => {
		const seed = openTab();
		updateDraft(seed.progress, id, firstText);
		seed.progress.writingDone.push(id);
		seed.save();
		const editor = openTab();
		const stale = openTab();
		updateDraft(editor.progress, id, changedText);
		editor.save();
		stale.progress.quizDone.push(otherId);
		stale.save();
		expect(loadProgress().drafts[id]).toBe(changedText);
		expect(loadProgress().writingDone).not.toContain(id);
	});

	it("saves an actual new edit, including clearing a draft, while keeping unrelated work", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, firstText);
		first.progress.quizDone.push(otherId);
		first.save();
		updateDraft(second.progress, id, changedText);
		second.save();
		updateDraft(first.progress, id, "");
		first.save();
		expect(loadProgress().drafts[id]).toBe("");
		expect(loadProgress().quizDone).toContain(otherId);
	});

	it("adopts a storage event without changing this tab's lesson or level", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		own.activeLessonId = otherId;
		own.difficultyLevel = 2;
		updateDraft(stored, id, firstText);
		stored.writingDone.push(id);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[id]).toBe(firstText);
		expect(merged.writingDone).toContain(id);
		expect(merged.activeLessonId).toBe(otherId);
		expect(merged.difficultyLevel).toBe(2);
	});

	it("keeps an unsaved local edit while receiving unrelated storage changes", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		updateDraft(own, id, firstText);
		stored.quizDone.push(otherId);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[id]).toBe(firstText);
		expect(merged.quizDone).toContain(otherId);
	});

	it("propagates a confirmed reset and prevents a stale tab from resurrecting progress", () => {
		const first = openTab();
		updateDraft(first.progress, id, firstText);
		first.progress.quizDone.push(id);
		first.save();
		const stale = openTab();
		Object.assign(first.progress, resetProgress(first.progress));
		first.save();
		stale.save();
		expect(loadProgress().drafts).toEqual({});
		expect(loadProgress().quizDone).toEqual([]);
		expect(loadProgress().resetAt).toBeGreaterThan(0);
	});

	it("keeps unsaved edits for a retry when the storage is full", () => {
		const tab = openTab();
		updateDraft(tab.progress, id, firstText);
		const working = localStorage;
		vi.stubGlobal("localStorage", {
			getItem: working.getItem,
			setItem() {
				throw Error("full");
			},
		});
		expect(saveProgress(tab.progress, freshProgress())).toBe(false);
		vi.stubGlobal("localStorage", working);
		tab.save();
		expect(loadProgress().drafts[id]).toBe(firstText);
	});
	it("does not attach a comparison to a text that has changed since", () => {
		const tab = openTab();
		updateDraft(tab.progress, id, firstText);
		expect(confirmWriting(tab.progress, id, changedText)).toBe(false);
		expect(confirmWriting(tab.progress, id, firstText)).toBe(true);
		updateDraft(tab.progress, id, changedText);
		expect(tab.progress.writingDone).toEqual([]);
	});
});
