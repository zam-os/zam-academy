import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { findLesson } from "../src/curriculum";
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
	STORAGE_KEY,
	saveProgress,
	setAloud,
	updateDraft,
	writingKey,
	written,
} from "../src/storage/progress";
import { bonusTasks, starsOf } from "../src/studio/stars";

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

const aloudId = "l6-aussprache";
const plainId = "l6-perfekt";
const otherId = "l6-aci-grundbau";
const firstText =
	"Im Perfektstamm hängen alle sechs Endungen (-ī, -istī, -it, -imus, -istis, -ērunt) an.";
const changedText =
	"Ich habe meinen Entwurf zu den sechs Perfektstammbildungen überarbeitet.";

describe("Latein 6 L2 v0.0 migration, bonus rule and storage isolation", () => {
	it("uses the exact isolated v0.0 storage key and starts clean", () => {
		expect(STORAGE_KEY).toBe("latein_gym6_l2_academy_progress_v1");
		const fresh = freshProgress();
		expect(fresh.activeLessonId).toBe("l6-aussprache");
		expect(completion(fresh)).toEqual({ completed: 0, total: 40, percent: 0 });
	});

	it("keeps finished v0.0 lessons finished, preserves both drafts, and never completes half-finished saves via bonus", () => {
		const v0Save = {
			schema: 1,
			activeLessonId: plainId,
			level: 2,
			includeFoundations: false,
			quizDone: [plainId, otherId, aloudId],
			practiceDone: [plainId, otherId, aloudId],
			workshopDone: [plainId, otherId, aloudId],
			writingDone: [
				writingKey(plainId, 1),
				writingKey(otherId, 2),
				writingKey(aloudId, 1),
			],
			aloudDone: [aloudId],
			drafts: {
				[writingKey(plainId, 1)]: firstText,
				[writingKey(plainId, 2)]: "Freiwilliger Extra-Text aus v0.0.",
				[writingKey(otherId, 2)]: "Nur Level-2-Text ohne Level 1.",
				[writingKey(aloudId, 1)]: "Pänultima-Regel an drei Wörtern erklärt.",
			},
			resetAt: 0,
		};
		const loaded = parseProgress(JSON.stringify(v0Save));

		// plainId and aloudId were completed in v0.0 -> stay finished!
		expect(loaded.earlier).toContain(plainId);
		expect(loaded.earlier).toContain(aloudId);
		expect(isComplete(loaded, plainId)).toBe(true);
		expect(isComplete(loaded, aloudId)).toBe(true);
		expect(starsOf(loaded, findLesson(plainId)!)).toEqual([true, true, false]);
		expect(loaded.drafts[writingKey(plainId, 1)]).toBe(firstText);
		expect(loaded.drafts[writingKey(plainId, 2)]).toBe(
			"Freiwilliger Extra-Text aus v0.0.",
		);

		// otherId had only Text 2 (not Text 1) -> NOT finished in v0.0, stays unfinished!
		expect(loaded.earlier).not.toContain(otherId);
		expect(isComplete(loaded, otherId)).toBe(false);
		expect(loaded.drafts[writingKey(otherId, 2)]).toBe(
			"Nur Level-2-Text ohne Level 1.",
		);

		// Solving both bonus tasks must NEVER finish otherId while required task p3 is open!
		for (const bonus of bonusTasks(findLesson(otherId)!))
			recordTask(loaded, otherId, "bonus", bonus.id);
		expect(isComplete(loaded, otherId)).toBe(false);
		expect(starsOf(loaded, findLesson(otherId)!)).toEqual([true, false, true]);

		// Completing the missing required task p3 finishes otherId cleanly.
		recordTask(loaded, otherId, "1", "p3");
		expect(isComplete(loaded, otherId)).toBe(true);
	});

	it("keeps aloudDone required for both aloud lessons and ignores non-aloud IDs", () => {
		const parsed = parseProgress(
			JSON.stringify({
				aloudDone: ["l6-aussprache", "l6-perfekt", "l6-herakles-aeneas"],
			}),
		);
		expect(parsed.aloudDone).toEqual(["l6-aussprache", "l6-herakles-aeneas"]);
		expect(isComplete(parsed, "l6-aussprache")).toBe(false);

		const p = freshProgress();
		for (const g of [1, 2, 3]) recordGoal(p, aloudId, g);
		recordTask(p, aloudId, "1", "quiz");
		recordTask(p, aloudId, "1", "short-0");
		recordTask(p, aloudId, "1", "short-1");
		recordTask(p, aloudId, "1", "p3");
		expect(isComplete(p, aloudId)).toBe(false);
		setAloud(p, aloudId, true);
		expect(isComplete(p, aloudId)).toBe(true);
		setAloud(p, aloudId, false);
		expect(isComplete(p, aloudId)).toBe(false);
	});
});

describe("two open tabs", () => {
	it("merges concurrent edits without overwriting drafts, goals or aloud status", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, plainId, 1, firstText);
		confirmWriting(first.progress, plainId, 1, firstText);
		for (const g of [1, 2, 3]) recordGoal(first.progress, aloudId, g);
		setAloud(first.progress, aloudId, true);
		first.save();

		stale.progress.activeLessonId = otherId;
		stale.save();

		const latest = loadProgress();
		expect(latest.drafts[writingKey(plainId, 1)]).toBe(firstText);
		expect(written(latest, plainId, 1)).toBe(true);
		expect(latest.aloudDone).toContain(aloudId);
		expect(stale.progress.activeLessonId).toBe(otherId);
	});

	it("does not restore an assessment belonging to an older text", () => {
		const seed = openTab();
		updateDraft(seed.progress, plainId, 1, firstText);
		confirmWriting(seed.progress, plainId, 1, firstText);
		seed.save();

		const editor = openTab();
		const stale = openTab();
		updateDraft(editor.progress, plainId, 1, changedText);
		editor.save();
		stale.progress.quizDone.push(otherId);
		stale.save();

		const latest = loadProgress();
		expect(latest.drafts[writingKey(plainId, 1)]).toBe(changedText);
		expect(latest.writingDone).not.toContain(writingKey(plainId, 1));
	});

	it("propagates confirmed resets across tabs and prevents stale resurrection", () => {
		const first = openTab();
		updateDraft(first.progress, plainId, 1, firstText);
		first.progress.quizDone.push(plainId);
		first.save();

		const stale = openTab();
		Object.assign(first.progress, resetProgress(first.progress));
		first.save();
		stale.save();

		const latest = loadProgress();
		expect(latest.drafts).toEqual({});
		expect(latest.quizDone).toEqual([]);
		expect(latest.resetAt).toBeGreaterThan(0);
	});

	it("adopts storage changes without losing an unsaved local draft", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		updateDraft(own, plainId, 1, firstText);
		stored.quizDone.push(otherId);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[writingKey(plainId, 1)]).toBe(firstText);
		expect(merged.quizDone).toContain(otherId);
	});
});
