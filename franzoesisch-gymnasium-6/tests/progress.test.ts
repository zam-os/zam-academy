import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { findLesson } from "../src/curriculum";
import {
	freshProgress,
	handOverSecondLanguage,
	isComplete,
	loadProgress,
	markSyntheticListening,
	mergeProgress,
	parseProgress,
	recordGoal,
	recordTask,
	resetProgress,
	saveProgress,
	SECOND_LANGUAGE_STORAGE_KEY,
	secondLanguageEntries,
	setPartnerListening,
	STORAGE_KEY,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import { bonusTasks, requiredTasks } from "../src/studio/stars";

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

const id = "f6-1-meteo";
const key = writingKey(id, 1);
const firstText = "À Nantes, il pleut le matin. À midi, il fait beau.";
const changedText = "À Brest, il y a du vent toute la journée.";

function finishTasks(p: ReturnType<typeof freshProgress>, lessonId: string) {
	const lesson = findLesson(lessonId)!;
	for (const g of [1, 2, 3]) recordGoal(p, lessonId, g);
	for (const t of requiredTasks(lesson)) recordTask(p, lessonId, "1", t.id);
}

describe("independent listening evidence", () => {
	it("does not count an empty evidence object as a completed listening activity", () => {
		const p = freshProgress();
		finishTasks(p, id);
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
					"f6-1-trajet": "partner",
					unknown: { synthetic: true },
				},
			}),
		);
		expect(parsed.listening).toEqual({
			[id]: { synthetic: true, partner: false },
			"f6-1-trajet": { synthetic: false, partner: true },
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

describe("old v0.2 saves and voluntary bonus rules", () => {
	it("keeps finished v0.2 lessons finished (Text 1 + listening) and preserves drafts from both slots", () => {
		const saved = {
			activeLessonId: "f6-1-routine",
			level: 2,
			quizDone: ["f6-1-routine", id],
			practiceDone: ["f6-1-routine", id],
			workshopDone: ["f6-1-routine", id],
			writingDone: [
				writingKey("f6-1-routine", 1),
				writingKey(id, 1),
				writingKey(id, 2),
			],
			drafts: {
				[writingKey("f6-1-routine", 1)]: "À sept heures, je prends le petit déjeuner.",
				[writingKey(id, 1)]: firstText,
				[writingKey(id, 2)]: changedText,
			},
			listening: { [id]: { synthetic: false, partner: true } },
		};
		const parsed = parseProgress(JSON.stringify(saved));
		expect(parsed.earlier).toEqual(["f6-1-routine", id]);
		expect(isComplete(parsed, "f6-1-routine")).toBe(true);
		expect(isComplete(parsed, id)).toBe(true);
		expect(parsed.drafts[writingKey("f6-1-routine", 1)]).toContain("sept heures");
		expect(parsed.drafts[writingKey(id, 1)]).toBe(firstText);
		expect(parsed.drafts[writingKey(id, 2)]).toBe(changedText);
	});
	it("does not retroactively finish a v0.2 lesson that only completed Text 2, while preserving its draft", () => {
		const onlyText2 = "f6-1-weekend";
		const saved = {
			level: 2,
			quizDone: [onlyText2],
			practiceDone: [onlyText2],
			workshopDone: [onlyText2],
			writingDone: [writingKey(onlyText2, 2)],
			drafts: {
				[writingKey(onlyText2, 2)]:
					"Salut, Emma ! D’abord, je suis allée au marché. À bientôt !",
			},
		};
		const parsed = parseProgress(JSON.stringify(saved));
		expect(parsed.earlier).toEqual([]);
		expect(isComplete(parsed, onlyText2)).toBe(false);
		expect(parsed.drafts[writingKey(onlyText2, 2)]).toContain("marché");
	});
	it("never lets bonus tasks finish a half-done lesson from v0.2 or v0.3", () => {
		const half = "f6-1-ville";
		const v02 = parseProgress(
			JSON.stringify({
				level: 2,
				quizDone: [half],
				practiceDone: [half],
				workshopDone: [half],
				writingDone: [],
			}),
		);
		expect(v02.earlier).toEqual([]);
		expect(isComplete(v02, half)).toBe(false);
		const lesson = findLesson(half)!;
		for (const b of bonusTasks(lesson)) recordTask(v02, half, "bonus", b.id);
		expect(isComplete(v02, half)).toBe(false);
	});
});

describe("two open tabs", () => {
	it("preserves another tab's draft, assessment, completed checks and listening on navigation", () => {
		const first = openTab();
		const stale = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.writingDone.push(key);
		finishTasks(first.progress, id);
		markSyntheticListening(first.progress, id);
		first.save();
		stale.progress.activeLessonId = "f6-1-routine";
		stale.save();
		expect(loadProgress().drafts[key]).toBe(firstText);
		expect(isComplete(loadProgress(), id)).toBe(true);
		expect(stale.progress.activeLessonId).toBe("f6-1-routine");
	});
	it("joins work on different drafts without treating stale drafts as edits", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.save();
		updateDraft(second.progress, "f6-1-routine", 2, changedText);
		second.save();
		first.progress.quizDone.push(id);
		first.save();
		expect(loadProgress().drafts).toEqual({
			[key]: firstText,
			"f6-1-routine:2": changedText,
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
		stale.progress.quizDone.push("f6-1-routine");
		stale.save();
		expect(loadProgress().drafts[key]).toBe(changedText);
		expect(loadProgress().writingDone).not.toContain(key);
	});
	it("saves an actual new edit, including clearing a draft, while keeping unrelated work", () => {
		const first = openTab();
		const second = openTab();
		updateDraft(first.progress, id, 1, firstText);
		first.progress.quizDone.push("f6-1-routine");
		first.save();
		updateDraft(second.progress, id, 1, changedText);
		second.save();
		updateDraft(first.progress, id, 1, "");
		first.save();
		expect(loadProgress().drafts[key]).toBe("");
		expect(loadProgress().quizDone).toContain("f6-1-routine");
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
		own.activeLessonId = "f6-1-routine";
		updateDraft(stored, id, 1, firstText);
		stored.writingDone.push(key);
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.writingDone).toContain(key);
		expect(merged.activeLessonId).toBe("f6-1-routine");
	});
	it("keeps an unsaved local edit while receiving unrelated storage changes", () => {
		const baseline = freshProgress();
		const own = structuredClone(baseline);
		const stored = freshProgress();
		updateDraft(own, id, 1, firstText);
		stored.quizDone.push("f6-1-routine");
		const merged = mergeProgress(stored, own, baseline);
		expect(merged.drafts[key]).toBe(firstText);
		expect(merged.quizDone).toContain("f6-1-routine");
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

describe("hand-over of the second-language lessons", () => {
	const saved = {
		activeLessonId: "f6-2-paris",
		level: 2,
		quizDone: ["f6-2-bonjour", "f6-1-routine"],
		writingDone: ["f6-2-bonjour:1", "f6-1-routine:1"],
		drafts: {
			"f6-2-bonjour:1": "Bonjour, Madame. Je m’appelle Lina.",
			"f6-1-routine:1": "À sept heures, je prends le petit déjeuner.",
		},
		listening: { "f6-2-sons": { synthetic: true, partner: false } },
	};
	it("gives only second-language entries to the new package before this one saves", () => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
		const tab = openTab();
		const handed = JSON.parse(
			localStorage.getItem(SECOND_LANGUAGE_STORAGE_KEY)!,
		);
		expect(handed).toEqual({
			activeLessonId: "f6-2-paris",
			level: 2,
			quizDone: ["f6-2-bonjour"],
			practiceDone: [],
			workshopDone: [],
			writingDone: ["f6-2-bonjour:1"],
			drafts: { "f6-2-bonjour:1": "Bonjour, Madame. Je m’appelle Lina." },
			listening: { "f6-2-sons": { synthetic: true, partner: false } },
		});
		expect(JSON.stringify(handed)).not.toContain("f6-1-");
		tab.save();
		expect(localStorage.getItem(STORAGE_KEY)).not.toContain("f6-2-");
		expect(tab.progress.quizDone).toEqual(["f6-1-routine"]);
	});
	it("never overwrites state the new package already has, and skips states without such entries", () => {
		localStorage.setItem(SECOND_LANGUAGE_STORAGE_KEY, '{"quizDone":[]}');
		localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
		handOverSecondLanguage();
		expect(localStorage.getItem(SECOND_LANGUAGE_STORAGE_KEY)).toBe(
			'{"quizDone":[]}',
		);
		expect(
			secondLanguageEntries(JSON.stringify({ quizDone: ["f6-1-routine"] })),
		).toBeNull();
		for (const raw of [null, "bad json", "[]"])
			expect(secondLanguageEntries(raw)).toBeNull();
	});
});

describe("review #197: hand-over that cannot be written", () => {
	it("keeps the second-language entries in this package's state until the hand-over succeeds", () => {
		const draft = "Bonjour, Madame. Je m’appelle Lina et j’habite à Lyon.";
		const saved = {
			quizDone: ["f6-2-bonjour", "f6-1-routine"],
			drafts: { "f6-2-bonjour:1": draft },
			listening: { "f6-2-sons": { synthetic: false, partner: true } },
		};
		localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
		const setItem = localStorage.setItem;
		let full = true;
		vi.stubGlobal("localStorage", {
			getItem: localStorage.getItem,
			setItem: (key: string, value: string) => {
				if (full && key === SECOND_LANGUAGE_STORAGE_KEY)
					throw new DOMException("full", "QuotaExceededError");
				setItem(key, value);
			},
		});
		const tab = openTab();
		tab.progress.quizDone.push("f6-1-intentions");
		tab.save();
		expect(localStorage.getItem(SECOND_LANGUAGE_STORAGE_KEY)).toBeNull();
		const kept = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
		expect(kept.drafts["f6-2-bonjour:1"]).toBe(draft);
		expect(kept.quizDone).toEqual(
			expect.arrayContaining([
				"f6-2-bonjour",
				"f6-1-routine",
				"f6-1-intentions",
			]),
		);
		expect(kept.listening["f6-2-sons"]).toEqual({
			synthetic: false,
			partner: true,
		});
		full = false;
		const next = openTab();
		next.save();
		const handed = JSON.parse(
			localStorage.getItem(SECOND_LANGUAGE_STORAGE_KEY)!,
		);
		expect(handed.drafts["f6-2-bonjour:1"]).toBe(draft);
		expect(localStorage.getItem(STORAGE_KEY)).not.toContain("f6-2-");
	});
	it("deletes pending second-language texts on a confirmed reset", () => {
		localStorage.setItem(
			STORAGE_KEY,
			JSON.stringify({
				drafts: {
					"f6-2-bonjour:1": "Bonjour, Madame. Je m’appelle Lina.",
				},
			}),
		);
		const setItem = localStorage.setItem;
		vi.stubGlobal("localStorage", {
			getItem: localStorage.getItem,
			setItem: (key: string, value: string) => {
				if (key === SECOND_LANGUAGE_STORAGE_KEY)
					throw new DOMException("full", "QuotaExceededError");
				setItem(key, value);
			},
		});
		const tab = openTab();
		const reset = resetProgress(tab.progress);
		expect(saveProgress(reset, tab.progress)).toBe(true);
		expect(localStorage.getItem(STORAGE_KEY)).not.toContain("f6-2-");
	});
});
