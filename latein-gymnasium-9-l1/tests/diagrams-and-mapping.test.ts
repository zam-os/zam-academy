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

it("accounts for every legacy item and applies the one approved transfer", () => {
	const oldItems = legacy.atoms.flatMap((atom) => atom.practice_items);
	const newItems = cell.atoms.flatMap((atom) => atom.practice_items);
	expect(mapping.approved).toBe("2026-12-01");
	expect(mapping.status).toBe("approved");
	expect(mapping.rows.map(({ de_by_id }) => de_by_id)).toEqual(oldItems.map(({ id }) => id));
	expect(mapping.rows.every(({ de_by_cell }) => de_by_cell === legacy.tile_id)).toBe(true);
	const transfers = mapping.rows.filter(({ category }) => category === "A");
	expect(transfers).toEqual([expect.objectContaining({
		de_by_id: "01K8G9K0000000000000000J03",
		action: "replace",
		academy_slug: "l9-caesar-perspektive-check",
	})]);
	expect(newItems.filter((item) => "replaces" in item)).toEqual([
		expect.objectContaining({
			slug: "l9-caesar-perspektive-check",
			replaces: ["01K8G9K0000000000000000J03"],
		}),
	]);
	expect(mapping.rows.filter(({ category }) => category === "C").every(({ action, academy_slug }) => action === "keep-active" && academy_slug === null)).toBe(true);
	expect("retired_items" in cell).toBe(false);
});
