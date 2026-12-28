import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { findLesson } from "../src/curriculum";
import {
	forgetLegacyEntries,
	freshProgress,
	isComplete,
	LEGACY_STORAGE_KEY,
	loadProgress,
	markSyntheticListening,
	mergeProgress,
	parseProgress,
	recordGoal,
	recordTask,
	resetProgress,
	saveProgress,
	setPartnerListening,
	STORAGE_KEY,
	updateDraft,
	withoutTheseLessons,
	writingKey,
} from "../src/storage/progress";
import { bonusTasks, requiredTasks, starsOf } from "../src/studio/stars";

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

const id = "f6-2-ecouter-moi";
const key = writingKey(id, 1);
const firstText = "Je m’appelle Lina. J’ai dix ans. J’habite à Lyon.";
const changedText = "Je m’appelle Lina et j’ai un chat qui s’appelle Minou.";

function finishRequired(
	progress: ReturnType<typeof freshProgress>,
	lessonId: string,
): void {
	const lesson = findLesson(lessonId)!;
	for (const goal of [1, 2, 3]) recordGoal(progress, lessonId, goal);
	for (const task of requiredTasks(lesson))
		recordTask(progress, lessonId, "1", task.id);
}

describe("independent listening evidence", () => {
	it("does not count an empty evidence object as a completed listening activity", () => {
		const p = freshProgress();
		finishRequired(p, id);
		p.listening[id] = { synthetic: false, partner: false };
		expect(isComplete(p, id)).toBe(false);
		markSyntheticListening(p, id);
		expect(isComplete(p, id)).toBe(true);
	});
	it("keeps completed speech when partner confirmation is checked, unchecked and reloaded", () => {
		const tab = openTab();
		markSyntheticListening(tab.progress, id);
		tab.save();
		setPartnerListening(tab.progress, id, true);
		tab.save();
		setPartnerListening(tab.progress, id, false);
		tab.save();
		expect(loadProgress().listening[id]).toEqual({
			synthetic: true,
			partner: false,
		});
	});
	it("can withdraw partner confirmation when there was no completed speech", () => {
		const tab = openTab();
		setPartnerListening(tab.progress, id, true);
		tab.save();
		setPartnerListening(tab.progress, id, false);
		tab.save();
		expect(loadProgress().listening[id]).toBeUndefined();
	});
	it("reads both original single-mode saves and rejects invalid new evidence", () => {
		const parsed = parseProgress(
			JSON.stringify({
				listening: {
					[id]: "synthetic",
					"f6-2-ecouter-courses": "partner",
					unknown: { synthetic: true },
				},
			}),
		);
		expect(parsed.listening).toEqual({
			[id]: { synthetic: true, partner: false },
			"f6-2-ecouter-courses": { synthetic: false, partner: true },
		});
		expect(
			parseProgress(
				JSON.stringify({
					listening: { [id]: { synthetic: "true", partner: 1 } },
				}),
			).listening,
		).toEqual({});
	});
});

describe("two open tabs", () => {
	it("preserves another tab's draft, assessment, completed checks and listening on navigation", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.writingDone.push(key);
		finishRequired(first.progress, id);
		markSyntheticListening(first.progress, id);
		first.save();
		stale.progress.activeLessonId = "f6-2-bonjour";
		stale.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
		expect(isComplete(loadProgress(), id)).toBe(true);
		expect(stale.progress.activeLessonId).toBe("f6-2-bonjour");
	});
	it("joins work on different drafts without treating stale drafts as edits", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.save();
		updateDraft(second.progress, "f6-2-bonjour", 2, changedText);
		second.save();
		first.progress.quizDone.push(id);
		first.save();
		expect(loadProgress().drafts).toEqual({
			[key]: firstText,
			"f6-2-bonjour:2": changedText,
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
		stale.progress.quizDone.push("f6-2-bonjour");
		stale.save();
		expect(loadProgress().drafts[key]).toBe(changedText);
		expect(loadProgress().writingDone).not.toContain(key);
	});
	it("saves an actual new edit, including clearing a draft, while keeping unrelated work", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.quizDone.push("f6-2-bonjour");
		first.save();
		updateDraft(second.progress, id, 1, changedText);
		second.save();
		updateDraft(first.progress, id, 1, "");
		first.save();
		expect(loadProgress().drafts[key]).toBe("");
		expect(loadProgress().quizDone).toContain("f6-2-bonjour");
	});
	it("joins completed speech and partner confirmation and does not revive a withdrawn check", () => {
		const speech = openTab();
		const partner = openTab();
		markSyntheticListening(speech.progress, id);
		speech.save();
		setPartnerListening(partner.progress, id, true);
		partner.save();
		const stale = openTab();
		setPartnerListening(partner.progress, id, false);
		partner.save();
		stale.save();
		expect(loadProgress().listening[id]).toEqual({
			synthetic: true,
			partner: false,
		});
	});
	it("adopts a storage event without changing this tab's active lesson", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		own.activeLessonId = "f6-2-bonjour";
		updateDraft(stored, id, 1, firstText);
		stored.writingDone.push(key);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.writingDone).toContain(key);
		expect(merged.activeLessonId).toBe("f6-2-bonjour");
	});
	it("keeps an unsaved local edit while receiving unrelated storage changes", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		updateDraft(own, id, 1, firstText);
		stored.quizDone.push("f6-2-bonjour");
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.quizDone).toContain("f6-2-bonjour");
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

describe("v0.0 legacy saves and bonus isolation", () => {
	it("keeps a finished v0.0 lesson finished with two stars and preserves drafts", () => {
		const doneId = "f6-2-paris";
		const draft = "Bonjour de Paris ! Nous prenons le métro pour aller au Louvre.";
		const v0 = {
			activeLessonId: doneId,
			level: 2,
			quizDone: [doneId],
			practiceDone: [doneId],
			workshopDone: [doneId],
			writingDone: [`${doneId}:1`],
			drafts: { [`${doneId}:1`]: draft },
		};
		const parsed = parseProgress(JSON.stringify(v0));
		expect(parsed.earlier).toEqual([doneId]);
		expect(parsed.drafts[`${doneId}:1`]).toBe(draft);
		expect(isComplete(parsed, doneId)).toBe(true);
		expect(starsOf(parsed, findLesson(doneId)!)).toEqual([true, true, false]);
	});
	it("never completes a half-finished v0.0 lesson via bonus tasks", () => {
		const halfId = "f6-2-france";
		const lesson = findLesson(halfId)!;
		const v0Half = {
			activeLessonId: halfId,
			level: 2,
			quizDone: [halfId],
			practiceDone: [halfId],
			workshopDone: [halfId],
			writingDone: [],
			drafts: {},
		};
		const parsed = parseProgress(JSON.stringify(v0Half));
		expect(parsed.earlier).toEqual([]);
		expect(isComplete(parsed, halfId)).toBe(false);
		for (const bonus of bonusTasks(lesson))
			recordTask(parsed, halfId, "bonus", bonus.id);
		expect(isComplete(parsed, halfId)).toBe(false);
		expect(starsOf(parsed, lesson)).toEqual([true, false, true]);
	});
	it("does not mark an unlistened v0.0 listening lesson as earlier-finished", () => {
		const v0Unlistened = {
			quizDone: [id],
			practiceDone: [id],
			workshopDone: [id],
			writingDone: [key],
			drafts: { [key]: firstText },
			listening: {},
		};
		const parsed = parseProgress(JSON.stringify(v0Unlistened));
		expect(parsed.earlier).toEqual([]);
		expect(isComplete(parsed, id)).toBe(false);
	});
});

describe("state from the former two-path package", () => {
	const legacy = {
		activeLessonId: "f6-2-paris",
		level: 2,
		quizDone: ["f6-2-bonjour", "f6-1-routine"],
		practiceDone: ["f6-2-bonjour"],
		workshopDone: ["f6-2-bonjour", "f6-1-routine"],
		writingDone: ["f6-2-bonjour:1", "f6-1-routine:1"],
		drafts: {
			"f6-2-bonjour:1": "Bonjour, Madame. Je m’appelle Lina.",
			"f6-1-routine:1": "Le matin, je me lève à sept heures.",
		},
		listening: {
			"f6-2-sons": { synthetic: true, partner: false },
			"f6-1-meteo": { synthetic: true, partner: false },
		},
	};
	it("is read once while this package has no state, keeping only these lessons", () => {
		localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(legacy));
		const tab = openTab();
		expect(tab.progress.activeLessonId).toBe("f6-2-paris");
		expect(tab.progress.quizDone).toEqual(["f6-2-bonjour"]);
		expect(tab.progress.earlier).toEqual(["f6-2-bonjour"]);
		expect(isComplete(tab.progress, "f6-2-bonjour")).toBe(true);
		expect(tab.progress.writingDone).toEqual(["f6-2-bonjour:1"]);
		expect(Object.keys(tab.progress.drafts)).toEqual(["f6-2-bonjour:1"]);
		expect(Object.keys(tab.progress.listening)).toEqual(["f6-2-sons"]);
		tab.save();
		expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).quizDone).toEqual([
			"f6-2-bonjour",
		]);
		expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).earlier).toEqual([
			"f6-2-bonjour",
		]);
		expect(JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY)!)).toEqual(
			legacy,
		);
	});
	it("is ignored once this package has saved its own state", () => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(freshProgress()));
		localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(legacy));
		expect(loadProgress()).toEqual(freshProgress());
	});
	it("loses these lessons' texts and checks on reset, but keeps first-language work", () => {
		localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(legacy));
		forgetLegacyEntries();
		const left = JSON.parse(localStorage.getItem(LEGACY_STORAGE_KEY)!);
		expect(left).toEqual({
			level: 2,
			quizDone: ["f6-1-routine"],
			practiceDone: [],
			workshopDone: ["f6-1-routine"],
			writingDone: ["f6-1-routine:1"],
			drafts: { "f6-1-routine:1": "Le matin, je me lève à sept heures." },
			listening: { "f6-1-meteo": { synthetic: true, partner: false } },
		});
		expect(JSON.stringify(left)).not.toContain("f6-2-");
		for (const raw of [null, "bad json", "[]"])
			expect(withoutTheseLessons(raw)).toBe(raw);
	});
});

describe("review #196: opening the new app first", () => {
	it("keeps a partner-only listening confirmation from the former package through the first save", () => {
		const lid = "f6-2-ecouter-courses";
		const draft = "Lina achète du pain, du lait et trois pommes au marché.";
		localStorage.setItem(
			LEGACY_STORAGE_KEY,
			JSON.stringify({
				activeLessonId: lid,
				quizDone: [lid],
				practiceDone: [lid],
				workshopDone: [lid],
				writingDone: [`${lid}:1`],
				drafts: { [`${lid}:1`]: draft },
				listening: { [lid]: { synthetic: false, partner: true } },
			}),
		);
		const tab = openTab();
		expect(isComplete(tab.progress, lid)).toBe(true);
		tab.save();
		expect(tab.progress.listening[lid]).toEqual({
			synthetic: false,
			partner: true,
		});
		expect(isComplete(loadProgress(), lid)).toBe(true);
		expect(
			JSON.parse(localStorage.getItem(STORAGE_KEY)!).listening[lid],
		).toEqual({ synthetic: false, partner: true });
	});
});
