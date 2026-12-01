import { expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import legacy from "./fixtures/de-by-gymnasium-9-latein-gerundium-gerundivum-caesar-originallektuere-kvt.json";
import { findLesson } from "../src/curriculum";
import { renderDiagram } from "../src/diagrams";

it("includes the direction, the provincial label and three interactive regions on Caesar's schematic map", () => {
	const lesson = findLesson("l9-caesar-gallien")!;
	const html = renderDiagram(lesson);
	for (const label of ["↑ N", "Atlantik", "Römische Provinz", "Nordosten", "Mitte", "Südwesten"]) {
		expect(html).toContain(label);
	}
	expect(lesson.diagram.kind).toBe("map");
	expect(lesson.diagram.parts.map(({ badge }) => badge)).toEqual(["Belgae", "Celtae / Galli", "Aquitani"]);
});

it("displays distinct hexameter and pentameter diagrams with the fixed pentameter break", () => {
	const lesson = findLesson("l9-martial-metrik")!;
	const [hexameter, pentameter, reading] = lesson.diagram.parts;
	expect(hexameter.latin?.split("|")).toHaveLength(6);
	expect(pentameter.latin?.split("‖")).toHaveLength(2);
	expect(pentameter.latin).toContain("sum ‖ dī");
	expect(reading.detail).toContain("Lies den Zweizeiler laut");
});

it("keeps every legacy item accounted for with one proposed successor and no live migration", () => {
	const oldItems = legacy.atoms.flatMap((atom) => atom.practice_items);
	const newItems = cell.atoms.flatMap((atom) => atom.practice_items);
	expect(mapping.approved).toBeNull();
	expect(mapping.status).toBe("proposal-only");
	expect(mapping.rows.map(({ de_by_id }) => de_by_id)).toEqual(oldItems.map(({ id }) => id));
	expect(mapping.rows.every(({ de_by_cell }) => de_by_cell === legacy.tile_id)).toBe(true);
	const proposed = mapping.rows.filter(({ category }) => category === "A");
	expect(proposed).toHaveLength(1);
	expect(proposed[0]).toMatchObject({
		de_by_id: "01K8G9K0000000000000000J03",
		action: "propose-replace-after-approval",
		academy_slug: "l9-caesar-perspektive-check",
	});
	expect(newItems.filter(({ slug }) => slug === proposed[0].academy_slug)).toHaveLength(1);
	expect(mapping.rows.filter(({ category }) => category === "C").every(({ action, academy_slug }) => action === "keep-active" && academy_slug === null)).toBe(true);
	expect("retired_items" in cell).toBe(false);
	expect(newItems.every((item) => !("replaces" in item))).toBe(true);
});
