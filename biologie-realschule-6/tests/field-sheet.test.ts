import { describe, expect, it } from "vitest";
import { LESSONS } from "../src/curriculum";
import {
	type BioProject,
	freshProject,
	missingProjectFields,
	PROJECT_FIELDS,
	projectReady,
	validProjectDate,
} from "../src/project";
import { sheetHtml, sheetStatus } from "../src/studio/field-sheet";

const TODAY = "2026-11-13";
const question = {
	place: "Öffentliche Hecke",
	question: "Wie unterscheiden sich Schatten und offener Boden?",
	date: "2026-11-12",
};
const evidence = {
	conditions: "Sonniger Novembertag, gleiche Messhöhe an vier Stellen.",
	observations:
		"An den Schattenstellen war der Boden feuchter; die Messwerte stehen in meiner Tabelle.",
	source: "Eigene Beobachtungen und Bestimmungshilfe aus dem Unterricht.",
};
const judgment = {
	judgment:
		"Ich vergleiche vollständige Rodung und abschnittsweise Pflege. Rückzugsorte sind mein entscheidendes Schutzkriterium.",
	limits:
		"Es fehlt eine Wiederholung nach Regen; der Boden war nicht überall gleich.",
	presentation:
		"Ich zeige Frage, Messpunkte, Tabelle und Schluss. Selbst bleibe ich auf Wegen.",
};
const sheet = (...parts: Partial<BioProject>[]): BioProject =>
	Object.assign(freshProject(), ...parts);

describe("the field sheet of three lessons", () => {
	it("belongs to three lessons in a row of three parts", () => {
		expect(
			LESSONS.flatMap((l) => (l.projectStep ? [[l.id, l.projectStep]] : [])),
		).toEqual([
			["b6-lebensraum", "question"],
			["b6-jahreszeiten", "evidence"],
			["b6-schutz", "judgment"],
		]);
	});
	it("counts a part only with the parts before it", () => {
		expect(projectReady(sheet(), "question", TODAY)).toBe(false);
		expect(projectReady(sheet(question), "question", TODAY)).toBe(true);
		expect(projectReady(sheet(question), "evidence", TODAY)).toBe(false);
		expect(projectReady(sheet(evidence), "evidence", TODAY)).toBe(false);
		expect(
			missingProjectFields(sheet(question, evidence, judgment), "judgment", TODAY),
		).toEqual([]);
	});
	it("takes real days up to today only", () => {
		expect(validProjectDate("2026-02-30", TODAY)).toBe(false);
		expect(validProjectDate("2026-11-14", TODAY)).toBe(false);
		expect(validProjectDate("2024-02-29", TODAY)).toBe(true);
	});
	it("shows the fields of its own part and never the text as HTML", () => {
		for (const step of ["question", "evidence", "judgment"] as const) {
			const html = sheetHtml(sheet({ place: '<img src="x">', source: "<b>" }), step);
			for (const [key, field] of Object.entries(PROJECT_FIELDS))
				expect(html.includes(`id="project-${key}"`)).toBe(field.step === step);
			expect(html).not.toMatch(/<img|<b>|\*/);
			expect(html).toContain('role="status"');
		}
	});
	it("says how many fields are open, and never whether a text is right", () => {
		expect(sheetStatus(sheet(), "question")).toContain("Noch 3 Felder");
		expect(sheetStatus(sheet(question, { place: "" }), "question")).toContain("Noch ein Feld");
		expect(sheetStatus(sheet(evidence), "evidence")).toContain("In den Teilen davor");
		expect(sheetStatus(sheet(question, evidence), "evidence")).toContain("Prüfe deine Beobachtungen selbst");
	});
});
