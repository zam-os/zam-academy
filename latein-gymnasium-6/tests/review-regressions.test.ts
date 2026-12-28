import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import { findLesson, LESSONS } from "../src/curriculum";
import { checkPractice } from "../src/practice";
import { STUDIO, studioLesson } from "../src/studio/content";
import { italienKarteScene } from "../src/studio/scenes/pompeii";
import { SITES } from "../src/studio/sites";
import { TABLES } from "../src/studio/tables";

const text = (id: string) =>
	JSON.stringify([findLesson(id), studioLesson(id)]);

describe("Latein 6 regression guards", () => {
	it("enforces Grade-6 curriculum boundaries without Grade 7+ grammar or authors", () => {
		const all = JSON.stringify([LESSONS, STUDIO, TABLES, SITES, cell]);
		expect(all).not.toMatch(
			/Deponens|Deponentien|Ablativus absolutus|Abl\. abs\.|Gerundiv|Gerundium|\bPFA\b|Partizip Futur|tūtissimus|\baliquis\b|cursus honorum|\bHoraz\b|\bAugustus\b|Ödipus|Antigone|Diogenes|\bDelphi\b|\bOlympia\b|\bCaesar\b|\bCicero\b|Alexander der Große|Nein, kein/,
		);
	});

	it("forbids dot decimals inside learner-visible lesson text, studio content and cards", () => {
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

	it("pins key Grade-6 morphology, quotes, numerals, and cultural details", () => {
		const adj3 = text("l6-dritte-deklination-adjektive");
		expect(adj3).toContain("paupere");
		expect(adj3).toContain("veterum");
		expect(adj3).toContain("gravī");

		const num = text("l6-numeralia-1000");
		expect(num).toContain("CCXVIII");
		expect(num).toContain("CDXC");
		expect(num).toContain("LXXIX");
		expect(num).toContain("duo mīlia mīlitum");

		const plinius = text("l6-plinius-vesuvbriefe");
		expect(plinius).toContain("6,16");
		expect(plinius).toContain("6,20");
		expect(plinius).toContain("Fortēs fortūna iuvat");
		expect(plinius).toContain("fōrma pīnus");

		const daedalus = text("l6-daedalus-ikarus");
		expect(daedalus).toContain("Inter utrumque volā!");
		expect(daedalus).toContain("8,206");

		const eur = text("l6-europa-theseus");
		expect(eur).toContain("Ariadnefaden");
		expect(eur).toContain("Ägäisches Meer");
	});

	it("preserves morphological hyphens instead of mathematical minus signs in studio content", () => {
		const passText = text("l6-genus-verbi-passiv-praesens");
		expect(passText).toContain("dēfenduntur");
		expect(passText).not.toContain("−ntur");
		const konjText = text("l6-konjunktiv-imperfekt");
		expect(konjText).toContain("caperent");
		expect(konjText).not.toContain("−rent");
	});

	it("validates practice matching with or without macrons and rejects case errors", () => {
		const pc = findLesson("l6-participium-coniunctum")!;
		const p0 = pc.practice[0];
		const p1 = pc.practice[1];
		expect(
			checkPractice(pc.practice, [p0.answers[0], p1.answers[0]]),
		).toEqual([true, true]);
		expect(checkPractice(pc.practice, ["falsch", "ebenso falsch"])).toEqual([
			false,
			false,
		]);
	});

	it("pins all PR #198 review fixes for Latin accuracy, Ovid sources, history and map placement", () => {
		const inschriften = text("l6-wendungen-inschriften");
		expect(inschriften).toContain("fīliīs dīxit");
		expect(inschriften).not.toContain("fīliōs dīxit");
		expect(inschriften).not.toContain("treffen dir");

		expect(text("l6-final-konsekutiv-ut")).not.toContain(
			"legō, ut multa discerem",
		);
		expect(text("l6-final-konsekutiv-ut")).toContain(
			"Librum lēgī, ut multa discerem",
		);

		const orpheus = text("l6-orpheus-eurydike-unterwelt");
		expect(orpheus).toContain("ne flectat retro sua lumina");
		expect(orpheus).toContain("Met. 10,51");
		expect(orpheus).not.toContain("Nōlī respicere");

		expect(text("l6-lernstrategien-pruefung")).not.toContain("Kapitulation");
		expect(text("l6-englisch-romanisch")).toContain("Lehnübersetzung");
		expect(text("l6-plinius-vesuvbriefe")).not.toContain("geprägt");

		const hannibal = text("l6-hannibal-punische-kriege");
		expect(hannibal).toContain("211");
		expect(hannibal).toContain("Hannibal ante portās!");
		expect(hannibal).not.toContain(
			"218 Hannibal zieht über die Alpen ('Hannibal ante portās!')",
		);

		const cellText = JSON.stringify(cell);
		expect(cellText).not.toContain(
			"Division' und 'dividieren' geht direkt auf den PPP-Stamm",
		);
		expect(cellText).not.toContain("Nōlī respicere");
		expect(cellText).toContain("ne flectat retro sua lumina");

		const demo = text("l6-demonstrativa-hic-ille-iste");
		expect(demo).toContain("huius");
		expect(demo).toContain("huic");
		expect(demo).not.toContain("Alle drei zeigen -īus");

		const troja = text("l6-trojanischer-krieg");
		expect(troja).toContain("spätere Epen");

		expect(italienKarteScene.art).toContain("Vesuv");
		expect(italienKarteScene.art).toContain("Syrakus");
		expect(italienKarteScene.art).toContain("Karthago");
		expect(italienKarteScene.art).toContain("Athen");
	});

	it("pins all PR #475 review fixes for Latin accuracy, history and German wording", () => {
		const num = text("l6-numeralia-1000");
		expect(num).toContain("tria mīlia mīlitum");
		expect(num).not.toContain("trīa");

		const ppp = text("l6-partizip-perfekt-passiv");
		expect(ppp).not.toContain("Festung");
		expect(ppp).toContain("die eingenommene Stadt");

		const kasus = studioLesson("l6-kasusfunktionen-gen-dat-abl");
		expect(kasus.card[0]).toBe("Cōnsul legiōnem sociīs auxiliō mīsit.");
		expect(kasus.picture.art).toContain("legiōnem");

		const kontext = text("l6-kontext-wortschatz");
		expect(kontext).not.toContain("bellum agere");

		const geist = text("l6-griechisches-geistesleben");
		expect(geist).not.toContain("ausgelost (*Isonomie*)");
		expect(geist).toContain("Gleichheit (*Isonomie*)");
		expect(geist).toContain("Gleichheit vor dem Gesetz");

		const allStudioAndLessons = JSON.stringify([LESSONS, STUDIO]);
		expect(allStudioAndLessons).not.toContain("spareten");
		expect(allStudioAndLessons).not.toContain("Trauergesegel");
		expect(allStudioAndLessons).not.toContain("Wer standen sich");
	});
});
