import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	confirmWriting,
	freshProgress,
	isComplete,
	loadProgress,
	markSyntheticRecitation,
	mergeProgress,
	parseProgress,
	recordGoal,
	recordTask,
	resetProgress,
	STORAGE_KEY,
	saveProgress,
	setPartnerRecitation,
	updateDraft,
	writingKey,
	written,
} from "../src/storage/progress";
import { bonusTasks, starsOf } from "../src/studio/stars";
import { findLesson } from "../src/curriculum";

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

const id = "l6-plinius-vesuvbriefe";
const otherId = "l6-kontext-wortschatz";
const plainId = "l6-wortfelder-familien";
const key = writingKey(id, 1);
const firstText =
	"Plinius der Ältere brach von Misenum aus mit seiner Flotte zur Rettung auf.";
const changedText =
	"Ich habe meinen Entwurf zur Übersetzung des ersten Vesuvbriefes überarbeitet.";

describe("v0.0 migration and storage isolation", () => {
	it("keeps the exact v0.0 storage key", () => {
		expect(STORAGE_KEY).toBe("zam-academy:latein-gymnasium-6:v1");
	});

	it("keeps finished v0.0 lessons finished, preserves both drafts, and never completes half-finished saves via bonus", () => {
		const v0Save = {
			activeLessonId: plainId,
			level: 2,
			includeFoundations: false,
			quizDone: [plainId, otherId],
			practiceDone: [plainId, otherId],
			workshopDone: [plainId, otherId],
			writingDone: [writingKey(plainId, 1), writingKey(otherId, 2)],
			drafts: {
				[writingKey(plainId, 1)]: firstText,
				[writingKey(plainId, 2)]: "Freiwilliger zweiter Text aus v0.0.",
				[writingKey(otherId, 2)]: "Nur Level-2-Text ohne Level 1.",
			},
			recitation: { [otherId]: { synthetic: true, partner: false } },
			resetAt: 0,
		};
		const loaded = parseProgress(JSON.stringify(v0Save));
		// plainId was finished in v0.0 (Text 1 confirmed) -> stays finished!
		expect(loaded.earlier).toContain(plainId);
		expect(isComplete(loaded, plainId)).toBe(true);
		expect(starsOf(loaded, findLesson(plainId)!)).toEqual([true, true, false]);
		expect(loaded.drafts[writingKey(plainId, 1)]).toBe(firstText);
		expect(loaded.drafts[writingKey(plainId, 2)]).toBe(
			"Freiwilliger zweiter Text aus v0.0.",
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
});

describe("independent recitation evidence", () => {
	it("does not count an empty evidence object as a completed recitation activity", () => {
		const p = freshProgress();
		for (const g of [1, 2, 3]) recordGoal(p, id, g);
		recordTask(p, id, "1", "quiz");
		recordTask(p, id, "1", "short-0");
		recordTask(p, id, "1", "short-1");
		recordTask(p, id, "1", "p3");
		p.recitation[id] = { synthetic: false, partner: false };
		expect(isComplete(p, id)).toBe(false);
		markSyntheticRecitation(p, id);
		expect(isComplete(p, id)).toBe(true);
	});

	it("keeps completed speech when partner confirmation is checked, unchecked and reloaded", () => {
		const tab = openTab();
		markSyntheticRecitation(tab.progress, id);
		tab.save();
		setPartnerRecitation(tab.progress, id, true);
		tab.save();
		setPartnerRecitation(tab.progress, id, false);
		tab.save();
		expect(loadProgress().recitation[id]).toEqual({
			synthetic: true,
			partner: false,
		});
	});

	it("can withdraw partner confirmation when there was no completed speech", () => {
		const tab = openTab();
		setPartnerRecitation(tab.progress, id, true);
		tab.save();
		setPartnerRecitation(tab.progress, id, false);
		tab.save();
		expect(loadProgress().recitation[id]).toBeUndefined();
	});

	it("reads both single-mode saves and rejects invalid evidence", () => {
		const parsed = parseProgress(
			JSON.stringify({
				recitation: {
					[id]: "synthetic",
					[otherId]: "partner",
					unknown: { synthetic: true },
				},
			}),
		);
		expect(parsed.recitation).toEqual({
			[id]: { synthetic: true, partner: false },
			[otherId]: { synthetic: false, partner: true },
		});
		expect(
			parseProgress(
				JSON.stringify({
					recitation: { [id]: { synthetic: "true", partner: 1 } },
				}),
			).recitation,
		).toEqual({});
	});
});

describe("two open tabs", () => {
	it("preserves another tab's draft, assessment, completed checks and recitation on navigation", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		confirmWriting(first.progress, id, 1, firstText);
		for (const g of [1, 2, 3]) recordGoal(first.progress, id, g);
		recordTask(first.progress, id, "1", "quiz");
		recordTask(first.progress, id, "1", "short-0");
		recordTask(first.progress, id, "1", "short-1");
		recordTask(first.progress, id, "1", "p3");
		markSyntheticRecitation(first.progress, id);
		first.save();
		stale.progress.activeLessonId = plainId;
		stale.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
		expect(written(loadProgress(), id, 1)).toBe(true);
		expect(isComplete(loadProgress(), id)).toBe(true);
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
		confirmWriting(seed.progress, id, 1, firstText);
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

	it("joins completed speech and partner confirmation and does not revive a withdrawn check", () => {
		const speech = openTab();
		const partner = openTab();
		markSyntheticRecitation(speech.progress, id);
		speech.save();
		setPartnerRecitation(partner.progress, id, true);
		partner.save();
		const stale = openTab();
		setPartnerRecitation(partner.progress, id, false);
		partner.save();
		stale.save();
		expect(loadProgress().recitation[id]).toEqual({
			synthetic: true,
			partner: false,
		});
	});

	it("adopts a storage event without changing this tab's lesson", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		own.activeLessonId = plainId;
		updateDraft(stored, id, 1, firstText);
		confirmWriting(stored, id, 1, firstText);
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
});
