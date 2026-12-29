import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	confirmWriting,
	STORAGE_KEY,
	freshProgress,
	loadProgress,
	mergeProgress,
	resetProgress,
	saveProgress,
	updateDraft,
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
		async save() {
			expect(
				await saveProgress(progress, baseline, (saved) => {
					baseline = structuredClone(saved);
				}),
			).toBe(true);
		},
	};
}

const id = "gg6-hatschepsut-herrscherin";
const plainId = "gg6-aegypten-nil-karte";
const key = writingKey(id, 1);
const firstText =
	"Hatschepsut trug Königsbart und Nemes-Kopftuch, um ihren Herrschaftsanspruch sichtbar zu machen.";
const changedText =
	"Ich habe meine Antwort zu Hatschepsut und der Punt-Inschrift noch einmal überarbeitet.";

describe("the place of the stored progress", () => {
	// All packages share one origin: another name loses or overwrites progress.
	it("keeps the exact storage key of version 0.0", () => {
		expect(STORAGE_KEY).toBe("geschichte_gy6_academy_progress_v1");
	});
});

describe("two open tabs", () => {
	it("preserves another tab's draft, assessment and completed checks on navigation", async () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.writingDone.push(key);
		first.progress.quizDone.push(id);
		first.progress.workshopDone.push(id);
		await first.save();
		stale.progress.activeLessonId = plainId;
		await stale.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
		expect(loadProgress().writingDone).toEqual([key]);
		expect(loadProgress().workshopDone).toEqual([id]);
		expect(stale.progress.activeLessonId).toBe(plainId);
	});

	it("joins work on different drafts without treating stale drafts as edits", async () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		await first.save();
		updateDraft(second.progress, plainId, 2, changedText);
		await second.save();
		first.progress.quizDone.push(id);
		await first.save();
		expect(loadProgress().drafts).toEqual({
			[key]: firstText,
			[`${plainId}:2`]: changedText,
		});
	});

	it("does not restore an assessment belonging to the old text", async () => {
		const seed = openTab();
		updateDraft(seed.progress, id, 1, firstText);
		seed.progress.writingDone.push(key);
		await seed.save();
		const editor = openTab();
		const stale = openTab();
		updateDraft(editor.progress, id, 1, changedText);
		await editor.save();
		stale.progress.quizDone.push(plainId);
		await stale.save();
		expect(loadProgress().drafts[key]).toBe(changedText);
		expect(loadProgress().writingDone).not.toContain(key);
	});

	it("saves an actual new edit, including clearing a draft, while keeping unrelated work", async () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.quizDone.push(plainId);
		await first.save();
		updateDraft(second.progress, id, 1, changedText);
		await second.save();
		updateDraft(first.progress, id, 1, "");
		await first.save();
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

	it("propagates a confirmed reset and prevents a stale tab from resurrecting progress", async () => {
		const first = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.quizDone.push(id);
		await first.save();
		const stale = openTab();
		Object.assign(first.progress, resetProgress(first.progress));
		await first.save();
		await stale.save();
		expect(loadProgress().drafts).toEqual({});
		expect(loadProgress().quizDone).toEqual([]);
		expect(loadProgress().resetAt).toBeGreaterThan(0);
	});

	it("keeps unsaved edits for a retry when the storage is full", async () => {
		const tab = openTab();
		updateDraft(tab.progress, id, 1, firstText);
		const working = localStorage;
		vi.stubGlobal("localStorage", {
			getItem: working.getItem,
			setItem() {
				throw Error("full");
			},
		});
		expect(await saveProgress(tab.progress, freshProgress())).toBe(false);
		vi.stubGlobal("localStorage", working);
		await tab.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
	});

	it("serializes concurrent saves across tabs through Web Locks without losing either write", async () => {
		const order: string[] = [];
		let tail = Promise.resolve();
		vi.stubGlobal("navigator", {
			locks: {
				request<T>(name: string, task: () => T | Promise<T>): Promise<T> {
					expect(name).toBe(STORAGE_KEY);
					const next = tail.then(async () => {
						order.push("enter");
						await Promise.resolve();
						const result = await task();
						order.push("leave");
						return result;
					});
					tail = next.then(
						() => undefined,
						() => undefined,
					);
					return next;
				},
			},
		});
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.goals.push(`${id}:1`);
		updateDraft(second.progress, plainId, 2, changedText);
		second.progress.goals.push(`${plainId}:2`);
		const p1 = first.save();
		const p2 = second.save();
		// A newer local keystroke while waiting for the lock stays intact.
		const newer = `${firstText} Ergänzung nach dem Speichern.`;
		updateDraft(first.progress, id, 1, newer);
		await Promise.all([p1, p2]);
		expect(order).toEqual(["enter", "leave", "enter", "leave"]);
		expect(loadProgress().drafts).toEqual({
			[key]: firstText,
			[`${plainId}:2`]: changedText,
		});
		expect(loadProgress().goals).toEqual([`${id}:1`, `${plainId}:2`]);
		expect(first.progress.drafts[key]).toBe(newer);
		await first.save();
		expect(loadProgress().drafts).toEqual({
			[key]: newer,
			[`${plainId}:2`]: changedText,
		});
	});

	it("falls back to direct merge/write when Web Locks rejects on opaque origins", async () => {
		vi.stubGlobal("navigator", {
			locks: {
				request() {
					return Promise.reject(
						new DOMException("Opaque origin", "SecurityError"),
					);
				},
			},
		});
		const tab = openTab();
		updateDraft(tab.progress, id, 1, firstText);
		await tab.save();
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
