import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import mapping from "../replaces-de-by.json";
import { LESSONS } from "../src/curriculum";

const lesson = (id: string) => {
	const found = LESSONS.find((l) => l.id === `d5-${id}`);
	if (!found) throw new Error(`Missing lesson ${id}`);
	return found;
};
const card = (slug: string) => {
	const found = cell.atoms
		.flatMap((a) => a.practice_items)
		.find((i) => i.slug === `d5-${slug}`);
	if (!found) throw new Error(`Missing card ${slug}`);
	return found;
};

describe("Review corrections", () => {
	it("uses correct grammar and feedback independent of option positions", () => {
		expect(lesson("wortbildung").paragraphs[0]).toContain("hinter den Stamm");
		expect(lesson("wortbildung").paragraphs[0]).not.toContain("nach den Stamm");
		expect(lesson("satzbau").cases[0].feedback).toContain(
			"Nimmst du den Schirm mit?",
		);
		expect(lesson("satzbau").cases[0].feedback).not.toContain("zweite Satz");
		expect(lesson("pronomen").cases[0].feedback).toContain(
			"dritten Person Singular",
		);
	});
	it("keeps Grade 6 clause-series and relative-clause exercises out of Grade 5", () => {
		for (const id of ["satzbau", "kommas"]) {
			const text = JSON.stringify(lesson(id));
			expect(text).not.toMatch(/Satzreihe|Satzgefüge|Relativsatz/);
		}
		for (const slug of ["satzbau-recall", "kommas-recall"])
			expect(JSON.stringify(card(slug))).not.toMatch(/Satzreihe|Relativsatz/);
	});
	it("asks reusable knowledge without depending on an absent original passage", () => {
		expect(card("fabelhoeren-check").question).not.toContain(
			"Die Maus und das Blatt",
		);
		expect(card("fabelhoeren-check").concept).toContain("zentrales Ereignis");
		expect(card("ereignis-check").concept).not.toContain("Notizen");
		expect(card("ereignis-check").concept).toContain("30 Bücher");
		for (const slug of ["zuhoeren-recall", "lesetagebuch-recall"])
			expect(card(slug).sample_solution).not.toMatch(
				/^(Erkläre|Stelle|Beschreibe|Nenne) /,
			);
	});
	it("preserves the limiting detail of the listening passage and the Grimm example", () => {
		expect(lesson("zuhoeren").cases[0].answer).toContain("in der großen Pause");
		expect(lesson("zuhoeren").tasks[2].model).toContain("in der großen Pause");
		expect(JSON.stringify(lesson("maerchen"))).toContain(
			"dreizehn weisen Frauen",
		);
		expect(JSON.stringify(lesson("maerchen"))).not.toMatch(
			/zwölf Feen|Feen in Dornröschen/,
		);
		expect(lesson("vorgang").extension).not.toContain("Tierbild");
	});
	it("keeps related material distinct from an approved successor", () => {
		expect(mapping.approved).toBe("2026-11-19");
		for (const row of mapping.rows) {
			if (row.category === "C") expect(row).not.toHaveProperty("academy_slug");
			else expect(row).toHaveProperty("academy_slug", "d5-maerchen-check");
		}
	});
});

describe("Review corrections of pull request 147", () => {
	it("keeps the corrected grammar and facts", () => {
		const nom = lesson("nominalisierung");
		expect(nom.paragraphs[1]).toContain("viel gutes Essen");
		expect(nom.quiz.explanation).toContain("viel gutes Essen");
		const sk = lesson("satzklammer");
		expect(sk.tasks[2].model).toContain("geräumt");
		expect(sk.tasks[2].model).toContain("räumen");
		expect(sk.tasks[2].model).not.toMatch(/aufgeräumt|aufräumen/);
		const hom = lesson("aehnliche-woerter");
		expect(hom.material).toContain("zweiten [Saite/Seite] einer Geige");
		expect(hom.tasks[1].model).toContain("zweiten Saite einer Geige");
		expect(JSON.stringify(hom)).not.toContain("zehnten");
	});
});
