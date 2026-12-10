import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import { LESSONS } from "../src/curriculum";
import { renderWorkshop } from "../src/workshop";
import legacy from "./fixtures/de-by-gymnasium-12-latein-philosophie-cicero-de-officiis-seneca-stoische-ethik-kvt.json";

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
	it("transfers only the approved Grade 12 ethics item", () => {
		const items = cell.atoms.flatMap((atom) => atom.practice_items);
		const ids = [...cell.atoms.map(({ id }) => id), ...items.map(({ id }) => id)];
		expect(items).toHaveLength(48);
		expect(new Set(ids).size).toBe(72);
		expect(ids.every((id) => /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/.test(id))).toBe(true);
		expect(mapping.approved).toBe("2026-12-10");
		expect(mapping.status).toBe("approved");
		expect(mapping.rows.map(({ de_by_id }) => de_by_id)).toEqual(
			legacy.atoms.flatMap((atom) => atom.practice_items.map(({ id }) => id)),
		);
		expect(mapping.rows.filter(({ category }) => category === "A")).toHaveLength(1);
		expect(mapping.rows.filter(({ category }) => category === "C")).toHaveLength(3);
		for (const row of mapping.rows) {
			if (row.academy_slug)
				expect(items.filter(({ slug }) => slug === row.academy_slug)).toHaveLength(1);
		}
		expect(cell).not.toHaveProperty("retired_items");
		expect(items.flatMap((item) => "replaces" in item ? [[item.slug, item.replaces]] : []))
			.toEqual([["l12-cicero-pflichten-check", ["01K8GCC0000000000000000J01"]]]);
		expect(mapping.rows.filter(({ action }) => action === "keep-active")).toHaveLength(3);
	});
});
