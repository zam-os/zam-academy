import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import { LESSONS } from "../src/curriculum";
import { renderWorkshop } from "../src/workshop";

describe("interactive diagrams", () => {
	it.each(LESSONS)("$id starts empty and has a reachable answer for all three goals", (lesson) => {
		const workshop = renderWorkshop(lesson);
		expect(workshop).toContain("0 von 3");
		expect(workshop).toContain("data-active=\"\"");
		expect(workshop).toContain("<svg");
		expect(new Set(lesson.diagram.parts.map(({ id }) => id)).size).toBe(3);
		expect(lesson.workshop.goals).toHaveLength(3);
		for (const goal of lesson.workshop.goals) {
			expect(new Set(goal.options).size).toBe(2);
			expect(goal.options).toContain(goal.answer);
			expect(goal.explanation.length).toBeGreaterThan(15);
		}
	});
});

describe("legacy inventory", () => {
	it("does not claim Ovid items already assigned to Latin 11", () => {
		const items = cell.atoms.flatMap((atom) => atom.practice_items);
		const ids = [...cell.atoms.map(({ id }) => id), ...items.map(({ id }) => id)];
		expect(items).toHaveLength(48);
		expect(new Set(ids).size).toBe(72);
		expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
		expect(mapping.approved).toBeNull();
		expect(mapping.status).toBe("proposal-only");
		expect(mapping.rows).toEqual([]);
		expect(cell).not.toHaveProperty("retired_items");
		for (const item of items) expect(item).not.toHaveProperty("replaces");
	});
});
