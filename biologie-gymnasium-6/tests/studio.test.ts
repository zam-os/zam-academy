import { describe, expect, it } from "vitest";
import { heading, LESSONS } from "../src/curriculum";
import { guides, STUDIO, studioLesson } from "../src/studio/content";
import {
	markSegment,
	placeCard,
	roundDone,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import { PRINTS, print } from "../src/studio/prints";
import { pictureHtml } from "../src/studio/scenes/picture";
import { starsOf, taskRow } from "../src/studio/stars";
import {
	freshProgress,
	isComplete,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
} from "../src/storage/progress";

describe("The field book", () => {
	it("has a distinct landscape for each stop", () => {
		expect(guides.map((g) => g.id)).toEqual(LESSONS.map((l) => l.id));
		expect(new Set(STUDIO.map((s) => s.picture.art)).size).toBe(LESSONS.length);
	});
	it.each(LESSONS)(
		"$id has three lenses, its own print and three reachable goals",
		(lesson) => {
			const s = studioLesson(lesson.id);
			expect(PRINTS[lesson.id]).toBe(heading(lesson));
			expect(print(lesson, s)).toContain(pictureHtml(s.picture, s.finalLook));
			expect(s.pieces).toHaveLength(3);
			const views = ["0", "1", "2", "3", s.finalLook].map((look) =>
				pictureHtml(s.picture, look),
			);
			expect(new Set(views).size).toBe(5);
			expect(views.join("")).not.toMatch(/NaN|undefined|<text\b/);
			const [spot, place, mark] = s.rounds;
			if (
				spot.kind !== "spot" ||
				place.kind !== "place" ||
				mark.kind !== "mark"
			)
				throw Error("Wrong workshop order");
			for (const r of s.rounds) expect(roundDone(r, startRound(r))).toBe(false);
			let first = startRound(spot);
			if (first.kind !== "spot") throw Error("Wrong start");
			expect(spot.calls).toHaveLength(3);
			for (const call of spot.calls) {
				const found = spot.targets.find((t) => t.id === call.target);
				expect(found?.label).toBe(s.pieces[Number(call.target) - 1].title);
				for (const t of spot.targets.filter((t) => t !== found)) {
					const miss = tapTarget(spot, first, t.id);
					expect(miss.say).toBeTruthy();
					expect(miss.state).toBe(first);
				}
				first = tapTarget(spot, first, call.target).state;
			}
			expect(roundDone(spot, first)).toBe(true);
			let second = startRound(place);
			if (second.kind !== "place") throw Error("Wrong start");
			expect(place.cards.length).toBe(lesson.workshop.entries.length);
			for (const c of place.cards) {
				if (!c.zone) throw Error("Unassigned evidence");
				expect(place.zones.some((z) => z.id === c.zone)).toBe(true);
				for (const z of place.zones.filter((z) => z.id !== c.zone)) {
					const miss = placeCard(place, second, c.id, z.id);
					expect(miss.state).toBe(second);
					expect(miss.say).toBeTruthy();
				}
				second = placeCard(place, second, c.id, c.zone).state;
			}
			expect(roundDone(place, second)).toBe(true);
			let third = startRound(mark);
			if (third.kind !== "mark") throw Error("Wrong start");
			expect(mark.segments.filter((s) => s.target)).toHaveLength(2);
			expect(new Set(mark.segments.map((s) => s.text)).size).toBe(4);
			for (const [i, t] of mark.segments.entries()) {
				const result = markSegment(mark, third, i);
				expect(result.ok).toBe(t.target);
				third = result.state;
				if (!result.ok) expect(result.say).toBeTruthy();
				expect(markSegment(mark, third, i).ok).toBe(false);
			}
			expect(roundDone(mark, third)).toBe(true);
		},
	);
});

describe("Progress before and after the upgrade", () => {
	it("uses the original storage key and ignores foreign or malformed data", () => {
		expect(STORAGE_KEY).toBe("biologie_gy6_academy_progress_v1");
		for (const raw of [
			"null",
			"[1]",
			"{",
			JSON.stringify({
				goals: ["other:2"],
				solved: ["bad"],
				drafts: { a: "oops" },
			}),
		])
			expect(parseProgress(raw)).toEqual(freshProgress());
	});
	it.each(LESSONS)(
		"$id requires all three goals and all four guided tasks",
		(l) => {
			const row = taskRow(l);
			for (let skip = 0; skip < 7; skip++) {
				const p = freshProgress();
				const steps = [
					...[1, 2, 3].map((n) => () => recordGoal(p, l.id, n)),
					...row.slice(0, 4).map((t) => () => recordTask(p, l.id, "1", t.id)),
				];
				steps.forEach((f, i) => {
					if (i !== skip) f();
				});
				for (const t of row.slice(4)) recordTask(p, l.id, "bonus", t.id);
				expect(isComplete(p, l.id)).toBe(false);
				steps[skip]();
				steps[skip]();
				expect(starsOf(parseProgress(JSON.stringify(p)), l)).toEqual([
					true,
					true,
					true,
				]);
			}
			const p = freshProgress();
			for (const n of [1, 2, 3]) recordGoal(p, l.id, n);
			for (const t of row.slice(0, 4)) recordTask(p, l.id, "1", t.id);
			expect(starsOf(p, l)).toEqual([true, true, false]);
			expect(isComplete(p, l.id)).toBe(true);
		},
	);
	it("keeps a completed 0.1 lesson and both texts but never promotes a partial second level", () => {
		const [a, b] = LESSONS;
		const drafts = {
			[a.id + ":1"]: "\n\nMein eigener Text zur Kontrolle.",
			[a.id + ":2"]: "\n\n<Extra> mit einer Leerzeile.",
			[b.id + ":2"]: "Nur der längere Text ist verglichen.",
		};
		const p = parseProgress(
			JSON.stringify({
				workshopDone: [a.id, b.id],
				quizDone: [a.id, b.id],
				level: 2,
				drafts,
				writingDone: [a.id + ":1", b.id + ":2"],
			}),
		);
		expect(p.drafts).toEqual(drafts);
		expect(starsOf(p, a)).toEqual([true, true, false]);
		expect(starsOf(p, b)).toEqual([true, false, false]);
		for (const task of taskRow(b).slice(4))
			recordTask(p, b.id, "bonus", task.id);
		p.drafts[a.id + ":1"] = "";
		const saved = parseProgress(JSON.stringify(p));
		expect(isComplete(saved, a.id)).toBe(true);
		expect(starsOf(saved, b)).toEqual([true, false, true]);
		expect(isComplete(saved, b.id)).toBe(false);
	});
});
