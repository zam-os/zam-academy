import { assert, describe, expect, it } from "vitest";
import { LESSONS, LESSON_BY_ID } from "../src/curriculum";
import { renderLabSceneSvg } from "../src/labs";
import { renderVisual, stationPreview, visuals } from "../src/visuals";
import { bicycles, bicycleTimeline, photoCredits } from "../src/visuals/bicycles";

describe("Illustrated discoveries", () => {
	it("gives every card its own set of labelled pictures or diagram states", () => {
		const keys = LESSONS.flatMap((lesson) => lesson.factCards.map((card) => card.visual));
		expect(new Set(keys).size).toBe(keys.length);
		expect(keys.sort()).toEqual(Object.keys(visuals).sort());
		for (const key of keys) {
			const { choices, diagram } = visuals[key];
			const panel = renderVisual(key);
			expect(choices.length).toBeGreaterThanOrEqual(2);
			expect(new Set(choices.map(([label]) => label)).size).toBe(choices.length);
			expect(new Set(choices.map(([, note]) => note)).size).toBe(choices.length);
			expect(panel.match(/data-action="explore"/g)).toHaveLength(choices.length);
			expect(panel.match(/aria-pressed="true"/g)).toHaveLength(1);
			expect(panel).toContain('role="status"');
			const pictures = choices.map(([label, note, thumbnail], i) => {
				expect(label.trim()).not.toBe("");
				expect(note.length).toBeGreaterThan(15);
				const picture = diagram ? diagram(i) : thumbnail;
				expect(picture).toMatch(/<svg |<img /);
				expect(picture).not.toMatch(/undefined|NaN|(?:src|href)="https?:/);
				if (diagram) expect(picture).toMatch(/(?:aria-label|alt)="[^"]+"/);
				return picture;
			});
			expect(new Set(pictures).size).toBe(pictures.length);
		}
	});

	it("keeps station previews inside the existing navigation button", () => {
		for (const lesson of LESSONS) {
			const preview = stationPreview(lesson.factCards[0].visual);
			expect(preview).toContain('aria-hidden="true"');
			expect(preview).toMatch(/<svg |<img /);
			expect(preview).not.toMatch(/<button|<a |data-action|undefined/);
		}
	});

	it("draws the zigzag across the short edge with parallel folds spanning both books", () => {
		const drawing = visuals.profiles.diagram?.(1);
		assert.isDefined(drawing);
		const faces = [...drawing.matchAll(/<polygon points="([^"]+)"/g)];
		expect(faces).toHaveLength(8);
		// In the oblique view each panel has two long edges and a rising or falling end.
		for (const [index, [, points]] of faces.entries()) {
			const [a, b, c, d] = points.split(" ").map((pair) => pair.split(",").map(Number));
			expect(b[0] - a[0]).toBeGreaterThan(180);
			expect(c[0] - d[0]).toEqual(b[0] - a[0]);
			expect(c[1] - d[1]).toBeCloseTo(b[1] - a[1]);
			expect(Math.sign(d[1] - a[1])).toBe(index % 2 ? 1 : -1);
		}
	});

	it("shows the same paper bridge in discovery and the lab, adding the frame and scale in turn", () => {
		const lesson = LESSON_BY_ID.get("bruecken-und-balance");
		assert.isDefined(lesson);
		const [profile, frame, scale] = lesson.lab.goals;
		const diagram = visuals.profiles.diagram;
		assert.isDefined(diagram);
		const flat = renderLabSceneSvg(lesson, lesson.lab.initialState, profile);
		const folded = renderLabSceneSvg(lesson, profile.witness, profile);
		const braced = renderLabSceneSvg(lesson, frame.witness, frame);
		const balanced = renderLabSceneSvg(lesson, scale.witness, scale);
		expect(flat).toContain(diagram(0));
		expect(folded).toContain(diagram(1));
		expect(braced).toContain(diagram(2));
		expect(braced).not.toContain("Balkenwaage");
		expect(balanced).toContain(diagram(2));
		expect(balanced).toContain("Balkenwaage");
	});

	it("pairs each era with the same credited photograph in the timeline and lab", () => {
		const lesson = LESSON_BY_ID.get("wandel-fakten-fiktion");
		assert.isDefined(lesson);
		const control = lesson.lab.controls.find((c) => c.key === "fahrradStufe");
		assert.isDefined(control);
		expect(bicycles.map((bike) => bike.id)).toEqual(control.options.map((option) => option.value));
		expect(new Set(bicycles.map((bike) => bike.photo)).size).toBe(3);
		for (const [i, bike] of bicycles.entries()) {
			const state = { ...lesson.lab.initialState, fahrradStufe: bike.id };
			const figure = bicycleTimeline.diagram?.(i);
			expect(figure).toContain(`src="${bike.photo}"`);
			expect(figure).toContain(bike.alt);
			expect(figure).toContain(bike.credit);
			expect(photoCredits()).toContain(bike.source);
			expect(renderLabSceneSvg(lesson, state)).toContain(`href="${bike.photo}"`);
		}
	});
});
