import { expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import legacy11 from "./fixtures/de-by-gymnasium-11-latein-geschichtsschreibung-sallust-tacitus-brevitas-kvt.json";
import legacy13 from "./fixtures/de-by-gymnasium-13-latein-dichtung-ovid-metamorphosen-daedalus-apollo-kvt.json";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import { renderDiagram } from "../src/diagrams";
import { heroBannerSvg, stageIconSvg } from "../src/icons";

it("renders interactive inline SVGs for all seven diagram kinds and all stage icons", () => {
	const kinds = new Set(LESSONS.map((lesson) => lesson.diagram.kind));
	expect(kinds).toEqual(new Set(["sequence", "flow", "comparison", "timeline", "map", "meter", "syntax"]));
	expect(heroBannerSvg()).toContain('class="hero-banner-svg"');
	for (const stage of STAGES) {
		const svg = stageIconSvg(stage.iconId);
		expect(svg).toContain('class="stage-svg"');
		expect(svg).toContain(`data-stage-icon="${stage.iconId}"`);
	}
	for (const lesson of LESSONS) {
		const html = renderDiagram(lesson);
		expect(html).toContain('class="diagram-svg"');
		expect(html).toContain(`data-kind="${lesson.diagram.kind}"`);
	}
});

it("renders Italy, Greece and the eastern Mediterranean on schematic SVG maps", () => {
	const phil = findLesson("l11-cicero-phil-krise")!;
	const philHtml = renderDiagram(phil);
	for (const label of ["↑ N", "Mare Tyrrhenum · Mare Hadriaticum", "Italia 44–43 v. Chr.", "Roma (März 44)", "Leucopetra (44)", "Nord &amp; Süd (44–43)"]) {
		expect(philHtml).toContain(label);
	}
	expect(phil.diagram.geography?.shape).toBe("italia");

	const icarus = findLesson("l11-ovid-daedalus")!;
	const icarusHtml = renderDiagram(icarus);
	for (const label of ["↑ N", "Mare Aegaeum", "Kreta · Ikaria · Sizilien", "Creta · Werk", "Icaria · Sturz", "Sizilien (Met. 8)"]) {
		expect(icarusHtml).toContain(label);
	}
	expect(icarus.diagram.geography?.shape).toBe("mittelmeer");

	const philStart = findLesson("l11-phil-anfang")!;
	const startHtml = renderDiagram(philStart);
	for (const label of ["↑ N", "Mare Aegaeum · Mare Ionium", "Milet · Athen · Großgriechenland", "Milet (Thales)", "Phlius · Pythagoras", "Magna Graecia"]) {
		expect(startHtml).toContain(label);
	}
	expect(philStart.diagram.geography?.shape).toBe("griechenland");
});

it("records the approved mapping: three histories move to their successors across two legacy cells, nothing is retired", () => {
	const oldIds = [
		...legacy11.atoms.flatMap(({ practice_items }) => practice_items.map(({ id }) => id)),
		...legacy13.atoms.flatMap(({ practice_items }) => practice_items.map(({ id }) => id)),
	];
	const newItems = cell.atoms.flatMap((atom) => atom.practice_items);
	expect(mapping.status).toBe("approved");
	expect(mapping.approved).toBe("2026-12-06");
	expect(mapping.source).toContain("Mapping-Freigabe erteilt");
	expect(mapping.rows.map(({ de_by_id }) => de_by_id)).toEqual(oldIds);
	expect(new Set(mapping.rows.map(({ de_by_cell }) => de_by_cell))).toEqual(
		new Set([legacy11.tile_id, legacy13.tile_id]),
	);

	const proposals = mapping.rows.filter(({ category }) => category === "A");
	expect(proposals).toEqual([
		expect.objectContaining({
			de_by_id: "01K8GBE0000000000000000J01",
			action: "replace",
			academy_slug: "l11-sallust-stil-check",
		}),
		expect.objectContaining({
			de_by_id: "01K8GDB0000000000000000J01",
			action: "replace",
			academy_slug: "l11-ovid-pythagoras-check",
		}),
		expect.objectContaining({
			de_by_id: "01K8GDB0000000000000000J03",
			action: "replace",
			academy_slug: "l11-ovid-hexameter-check",
		}),
	]);

	expect(
		newItems
			.filter((item) => "replaces" in item)
			.map((item) => [item.slug, (item as { replaces?: string[] }).replaces]),
	).toEqual([
		["l11-sallust-stil-check", ["01K8GBE0000000000000000J01"]],
		["l11-ovid-pythagoras-check", ["01K8GDB0000000000000000J01"]],
		["l11-ovid-hexameter-check", ["01K8GDB0000000000000000J03"]],
	]);
	expect("retired_items" in cell).toBe(false);
	expect(mapping.rows.filter(({ category }) => category === "C")).toHaveLength(5);
	expect(
		mapping.rows
			.filter(({ category }) => category === "C")
			.every(({ action, academy_slug }) => action === "keep-active" && academy_slug === null),
	).toBe(true);

	expect(newItems.find((item) => item.slug === "l11-sallust-stil-check")?.concept).toBe("Brevitas und Inconcinnitas");
	expect(newItems.find((item) => item.slug === "l11-ovid-pythagoras-check")?.concept).toBe("Omnia mutantur, nihil interit");
	expect(newItems.find((item) => item.slug === "l11-ovid-hexameter-check")?.concept).toBe("ein Daktylus (— ◡ ◡)");
});
