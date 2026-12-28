import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	confirmWriting,
	STORAGE_KEY,
	freshProgress,
	loadProgress,
	mergeProgress,
	parseProgress,
	resetProgress,
	saveProgress,
	updateDraft,
	updateProject,
	writingKey,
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

const id = "b6-fische";
const plainId = "b6-organe";
const key = writingKey(id, 1);
const firstText =
	"Fische atmen mit Kiemen und nehmen den Sauerstoff aus dem Wasser auf.";
const changedText =
	"Ich habe meinen Text über die Fische noch einmal überarbeitet.";

describe("the place of the stored progress", () => {
	// All packages share one origin: another name loses or overwrites progress.
	it("keeps the name of version 0.0", () => {
		expect(STORAGE_KEY).toBe("biologie_rs6_academy_progress_v1");
	});
});

describe("two open tabs", () => {
	it("preserves another tab's draft, assessment and completed checks on navigation", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.writingDone.push(key);
		first.progress.quizDone.push(id);
		first.progress.goals.push(`${id}:1`);
		first.save();
		stale.progress.activeLessonId = plainId;
		stale.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
		expect(loadProgress().writingDone).toEqual([key]);
		expect(loadProgress().goals).toEqual([`${id}:1`]);
		expect(stale.progress.activeLessonId).toBe(plainId);
	});

	it("joins work on different drafts without treating stale drafts as edits", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.save();
		updateDraft(second.progress, plainId, 2, changedText);
		second.save();
		first.progress.quizDone.push(id);
		first.save();
		expect(loadProgress().drafts).toEqual({
			[key]: firstText,
			[`${plainId}:2`]: changedText,
		});
	});

	it("does not restore an assessment belonging to the old text", () => {
		const seed = openTab();
		updateDraft(seed.progress, id, 1, firstText);
		seed.progress.writingDone.push(key);
		seed.save();
		const editor = openTab();
		const stale = openTab();
		updateDraft(editor.progress, id, 1, changedText);
		editor.save();
		stale.progress.quizDone.push(plainId);
		stale.save();
		expect(loadProgress().drafts[key]).toBe(changedText);
		expect(loadProgress().writingDone).not.toContain(key);
	});

	it("saves an actual new edit, including clearing a draft, while keeping unrelated work", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.quizDone.push(plainId);
		first.save();
		updateDraft(second.progress, id, 1, changedText);
		second.save();
		updateDraft(first.progress, id, 1, "");
		first.save();
		expect(loadProgress().drafts[key]).toBe("");
		expect(loadProgress().quizDone).toContain(plainId);
	});

	it("adopts a storage event without changing this tab's lesson", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		own.activeLessonId = plainId;
		updateDraft(stored, id, 1, firstText);
		stored.writingDone.push(key);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.writingDone).toContain(key);
		expect(merged.activeLessonId).toBe(plainId);
	});

	it("keeps an unsaved local edit while receiving unrelated storage changes", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		updateDraft(own, id, 1, firstText);
		stored.quizDone.push(plainId);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.quizDone).toContain(plainId);
	});

	it("propagates a confirmed reset and prevents a stale tab from resurrecting progress", () => {
		const first = openTab();
		updateDraft(first.progress, id, 1, firstText);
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
		updateDraft(tab.progress, id, 1, firstText);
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
		expect(loadProgress().drafts[key]).toBe(firstText);
	});
	it("does not attach a comparison to a text that has changed since", () => {
		const tab = openTab();
		updateDraft(tab.progress, id, 1, firstText);
		expect(confirmWriting(tab.progress, id, 1, changedText)).toBe(false);
		expect(confirmWriting(tab.progress, id, 1, firstText)).toBe(true);
		updateDraft(tab.progress, id, 1, changedText);
		expect(tab.progress.writingDone).toEqual([]);
	});
});

describe("what is stored", () => {
	it("reads valid progress back and drops foreign and malformed values", () => {
		const progress = freshProgress();
		updateDraft(progress, id, 1, firstText);
		progress.writingDone.push(key);
		expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
		expect(parseProgress("{bad")).toEqual(freshProgress());
		const parsed = parseProgress(
			JSON.stringify({
				activeLessonId: "foreign",
				level: 7,
				quizDone: ["unknown", id, id],
				writingDone: [key],
				workshopDone: "b6-fische",
				explored: { "b6-keimung": ["dark", "foreign", "dark"] },
				drafts: { "foreign:1": "x", [key]: 3 },
				project: { place: "x".repeat(5000), date: 4, foreign: "x" },
			}),
		);
		expect(parsed).toEqual({
			...freshProgress(),
			quizDone: [id],
			project: { ...freshProgress().project, place: "x".repeat(4000) },
		});
	});
	it("works without a storage", () => {
		const blocked = () => {
			throw Error("blocked");
		};
		vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked });
		expect(loadProgress()).toEqual(freshProgress());
		expect(saveProgress(freshProgress(), freshProgress())).toBe(false);
	});
	it("joins fields of the sheet that two tabs have filled", () => {
		const first = openTab();
		const second = openTab();
		updateProject(first.progress, "place", "Hecke am Sportplatz");
		first.save();
		updateProject(second.progress, "limits", "Wir haben nur einmal gemessen.");
		second.save();
		expect(loadProgress().project).toMatchObject({
			place: "Hecke am Sportplatz",
			limits: "Wir haben nur einmal gemessen.",
		});
		// A field emptied on purpose stays empty.
		updateProject(second.progress, "place", "");
		second.save();
		expect(loadProgress().project.place).toBe("");
	});
});
