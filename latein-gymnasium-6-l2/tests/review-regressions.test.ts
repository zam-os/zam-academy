import { describe, expect, it } from "vitest";
import { findLesson, LESSONS } from "../src/curriculum";
import { checkPractice } from "../src/practice";
import { STUDIO, studioLesson } from "../src/studio/content";
import { italienScene, romTopografieScene } from "../src/studio/scenes/roma";
import { SITES } from "../src/studio/sites";
import { TABLES } from "../src/studio/tables";

const text = (id: string) =>
	JSON.stringify([findLesson(id), studioLesson(id)]);

describe("Latein 6 (2. Fremdsprache) regression and curriculum boundary guards", () => {
	it("strictly enforces the Grade 7 L2 curriculum boundary across lessons, studio, tables and sites", () => {
		// Grade 7 L2 introduces Passiv, Passiv-AcI, PPA/PPP/PC/Abl. abs., Konjunktiv,
		// 4./5. Deklination, hic/ille/iste/īdem/ipse and ferre. None may appear in Grade 6 L2!
		const all = JSON.stringify([LESSONS, STUDIO, TABLES, SITES]);
		expect(all).not.toMatch(
			/\bPassiv\b|Passiv-AcI|\bKonjunktiv\b|\bPartizip\b|\bPPA\b|\bPPP\b|Participium|Ablativus absolutus|Abl\. abs\.|u-Deklination|e-Deklination|\bferre\b|\bDeponens\b|Gerundiv|Gerundium/,
		);
	});

	it("forbids dot decimals inside learner-visible lesson text and studio content", () => {
		for (const lesson of LESSONS) {
			const visible = JSON.stringify({
				title: lesson.title,
				skill: lesson.skill,
				paragraphs: lesson.paragraphs,
				material: lesson.material,
				materialLabel: lesson.materialLabel,
				quiz: lesson.quiz,
				takeaway: lesson.takeaway,
				practice: lesson.practice,
				tasks: lesson.tasks,
				workshop: lesson.workshop,
			});
			expect(visible, lesson.id).not.toMatch(/\d\.\d/);
		}
		for (const studio of STUDIO) {
			const studioText = JSON.stringify({
				hook: studio.hook,
				found: studio.found,
				pieces: studio.pieces,
				rounds: studio.rounds,
				tips: studio.tips,
				slips: studio.slips,
				extra: studio.extra,
				bonus: studio.bonus,
				jobs: studio.jobs,
				starts: studio.starts,
				topic: studio.topic,
				card: studio.card,
			});
			expect(studioText, studio.id).not.toMatch(/\d\.\d/);
		}
	});

	it("prevents known Latin macron, lexical and hype-word defects", () => {
		const all = JSON.stringify([LESSONS, STUDIO, TABLES, SITES]);
		expect(all).not.toMatch(
			/rōsa|rēctā vīā|dux,\s*dūcis|trīa|\bFestung\b|bellum agere|Genial!|Cool!|blitzschnell|\bperfekt!/,
		);
		expect(text("l6-schule-kalender")).toContain("rēctā viā");
		expect(text("l6-schule-kalender")).toContain("cērātā");
		expect(text("l6-vesuv-pompeji")).toContain("ēruptiōne");
		expect(text("l6-kunst-rezeption")).toContain("Mēns sāna");
		expect(text("l6-gruendung-koenigszeit")).toContain("rēxērunt");
		expect(text("l6-troja-odysseus")).toContain("Posteā");
	});

	it("pins map landmarks on both interactive geographical scenes", () => {
		expect(romTopografieScene.art).toContain("Capitōlium");
		expect(romTopografieScene.art).toContain("Forum");
		expect(romTopografieScene.art).toContain("Tiber");
		expect(romTopografieScene.art).toContain("Ostia");
		expect(italienScene.art).toContain("Tyrrh. Meer");
		expect(italienScene.art).toContain("Adria");
		expect(italienScene.art).toContain("Kampanien");
		expect(italienScene.art).toContain("Syrakus");
	});

	it("validates practice matching with or without macrons and rejects case errors", () => {
		const decl3 = findLesson("l6-dritte-deklination")!;
		expect(checkPractice(decl3.practice, ["rēge", "maria"])).toEqual([true, true]);
		expect(checkPractice(decl3.practice, ["rege", "maria"])).toEqual([true, true]);
		expect(checkPractice(decl3.practice, ["regis", "mare"])).toEqual([false, false]);
	});
});
