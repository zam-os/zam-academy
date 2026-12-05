import { expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import legacy from "./fixtures/de-by-gymnasium-10-latein-philosophie-seneca-ovid-metamorphosen-kvt.json";
import { findLesson } from "../src/curriculum";
import { renderDiagram } from "../src/diagrams";

it("renders Pliny's stations on a schematic map of Italy and Bithynia", () => {
	const lesson = findLesson("l10-plinius-comum")!;
	const html = renderDiagram(lesson);
	for (const label of ["↑ N", "Mare Mediterranum", "Provinz Bithynia", "Comum", "Roma", "Bithynia"]) {
		expect(html).toContain(label);
	}
	expect(lesson.diagram.kind).toBe("map");
	expect(lesson.diagram.geography).toEqual({ shape: "italia", water: "Mare Mediterranum", region: "Provinz Bithynia" });
	expect(lesson.diagram.parts.map(({ badge }) => badge)).toEqual(["Geburtsstadt", "Karriere", "Statthalter"]);
});

it("renders the way of the spolia from Rome and Ravenna to Aachen", () => {
	const lesson = findLesson("l10-einhard-rom")!;
	const html = renderDiagram(lesson);
	for (const label of ["↑ N", "Mare Mediterranum", "Frankenreich", "Aquisgranum", "Ravenna", "Roma"]) {
		expect(html).toContain(label);
	}
	expect(lesson.diagram.geography).toEqual({ shape: "europa", water: "Mare Mediterranum", region: "Frankenreich" });
	expect(html).toContain('data-map="europa"');
});

it("keeps the mapping a proposal: one successor is named, nothing moves, nothing is retired", () => {
	const oldItems = legacy.atoms.flatMap((atom) => atom.practice_items);
	const newItems = cell.atoms.flatMap((atom) => atom.practice_items);
	expect(mapping.status).toBe("proposal-only");
	expect(mapping.approved).toBeNull();
	expect(mapping.rows.map(({ de_by_id }) => de_by_id)).toEqual(oldItems.map(({ id }) => id));
	expect(mapping.rows.every(({ de_by_cell }) => de_by_cell === legacy.tile_id)).toBe(true);
	const proposals = mapping.rows.filter(({ category }) => category === "A");
	expect(proposals).toEqual([
		expect.objectContaining({
			de_by_id: "01K8GAC0000000000000000J03",
			action: "propose-replace-after-approval",
			academy_slug: "l10-distichon-check",
		}),
	]);
	expect(newItems.filter((item) => "replaces" in item)).toEqual([]);
	expect("retired_items" in cell).toBe(false);
	expect(mapping.rows.filter(({ category }) => category === "C")).toHaveLength(3);
	expect(mapping.rows.filter(({ category }) => category === "C").every(({ action, academy_slug }) => action === "keep-active" && academy_slug === null)).toBe(true);
	const successor = newItems.find((item) => item.slug === "l10-distichon-check");
	expect(successor?.concept).toMatch(/^aus sechs Füßen/);
});
