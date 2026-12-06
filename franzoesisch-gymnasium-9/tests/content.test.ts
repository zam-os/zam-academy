import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import coverage from "../coverage.json";
import mapping from "../replaces-de-by.json";
import legacy9 from "./fixtures/de-by-gymnasium-9-franzoesisch-subjonctif-conditionnel-hypothesensaetze-kvt.json";
import legacy8 from "./fixtures/de-by-gymnasium-8-franzoesisch-imparfait-passe-compose-objektpronomen-kvt.json";
import contract from "./fixtures/public-contract.json";
import sourceChecks from "../source-checks.json";
import { findLesson, LESSONS, SOURCES, STAGES } from "../src/curriculum";
import {
	canAccept,
	canReview,
	checkPractice,
	normalise,
	practiceFeedback,
	quizFeedback,
	quizOptions,
} from "../src/practice";
import {
	freshProgress,
	isComplete,
	parseProgress,
	updateDraft,
	writingKey,
} from "../src/storage/progress";
import {
	lessonLink,
	parseTrainingDeepLink,
	trainingBaseUrl,
	ZAM_CELL_ID,
} from "../src/zam/zam-link";
import { renderExplorer } from "../src/explorers";
import { renderWorkshop, workshopGoals, workshopOptions } from "../src/workshop";

const items = cell.atoms.map((a) => a.practice_items).flat();
const visible = (html: string) =>
	html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const lessonText = (id: string) => JSON.stringify(findLesson(id));

describe("Grade 9 first-language French teaching contract", () => {
	it("provides a complete path in six stages and three cards per lesson", () => {
		expect(LESSONS).toHaveLength(36);
		expect(STAGES).toHaveLength(6);
		expect(new Set(STAGES.map((stage) => stage.hue)).size).toBe(6);
		for (const stage of STAGES)
			expect(
				LESSONS.filter((lesson) => lesson.stage === stage.id),
			).toHaveLength(6);
		expect(cell.atoms).toHaveLength(36);
		expect(items).toHaveLength(108);
		expect(
			LESSONS.filter((lesson) => lesson.listening).map((lesson) => lesson.id),
		).toEqual([
			"f9-1-debat-ecoute",
			"f9-1-intonation-flux",
			"f9-1-francais-suisse",
		]);
	});
	it.each(LESSONS)(
		"has substantial teaching, feedback and distinct tasks: $id",
		(l) => {
			expect(l.id).toMatch(/^f9-1-[a-z0-9-]+$/);
			expect(STAGES.some((stage) => stage.id === l.stage)).toBe(true);
			expect(l.paragraphs.length).toBeGreaterThanOrEqual(2);
			expect(l.paragraphs.join(" ").length).toBeGreaterThan(400);
			expect(l.material.length).toBeGreaterThan(65);
			expect(l.materialLanguage).toBe(
				l.id === "f9-1-mediation-stage" || l.id === "f9-1-mediation-presse"
					? "de"
					: "fr",
			);
			expect(l.takeaway.length).toBeGreaterThan(40);
			expect(new Set([l.quiz.answer, ...l.quiz.wrong]).size).toBe(3);
			expect(quizOptions(l)).toContain(l.quiz.answer);
			expect(l.quiz.explanation.length).toBeGreaterThan(15);
			for (const wrong of l.quiz.wrong) {
				expect(quizFeedback(l, wrong)).not.toContain(l.quiz.explanation);
				expect(quizFeedback(l, wrong)).toContain("Prüfe");
			}
			expect(quizFeedback(l, l.quiz.answer)).toContain(l.quiz.explanation);
			expect(l.practice).toHaveLength(2);
			for (const p of l.practice) {
				expect(p.answers.length).toBeGreaterThan(0);
				expect(p.feedback.length).toBeGreaterThan(10);
				expect(practiceFeedback(p, false)).not.toContain(p.feedback);
			}
			expect(
				checkPractice(
					l.practice,
					l.practice.map((p) => p.answers[0]),
				),
			).toEqual([true, true]);
			expect(checkPractice(l.practice, ["wrong", "wrong"])).toEqual([
				false,
				false,
			]);
			expect(l.tasks[1].prompt).not.toBe(l.tasks[2].prompt);
			for (const t of Object.values(l.tasks)) {
				expect(t.criteria).toHaveLength(3);
				expect(t.model.length).toBeGreaterThan(28);
				expect(t.prompt.length).toBeGreaterThan(28);
			}
			for (const id of l.sourceIds)
				expect(SOURCES.some((s) => s.id === id)).toBe(true);
			expect(JSON.stringify(l)).not.toMatch(
				/<script|<p>|<div>|\\\\\(|\*\*|teacherVideo/,
			);
		},
	);
	it.each(LESSONS)(
		"proves every workshop goal reachable, distinct and none true initially: $id",
		(l) => {
			expect(l.workshop.goals).toHaveLength(3);
			expect(workshopGoals(l.workshop, [])).toEqual([false, false, false]);
			expect(
				workshopGoals(
					l.workshop,
					l.workshop.goals.map((g) => g.answer),
				),
			).toEqual([true, true, true]);
			const optionSets = l.workshop.goals.map((g) =>
				JSON.stringify([...g.options].sort()),
			);
			expect(new Set(optionSets).size).toBe(3);
			l.workshop.goals.forEach((g, i) => {
				expect(new Set(g.options).size).toBe(3);
				expect(g.options).toContain(g.answer);
				const answers = Array(3).fill("");
				answers[i] = g.answer;
				expect(workshopGoals(l.workshop, answers).filter(Boolean)).toHaveLength(
					1,
				);
				for (const wrong of g.options.filter((v) => v !== g.answer)) {
					answers[i] = wrong;
					expect(
						workshopGoals(l.workshop, answers).filter(Boolean),
					).toHaveLength(0);
				}
			});
		},
	);
	it.each(LESSONS)(
		"opens with a visual explorer that shows no internal keys: $id",
		(l) => {
			const html = renderExplorer(l);
			expect(html.length).toBeGreaterThan(200);
			expect(html).toMatch(
				/<svg|class="tiles"|class="dict-card"|class="news-card"/,
			);
			const text = visible(html);
			expect(text).not.toMatch(/f9-1-|f1-[a-z]|undefined|NaN|\[object/);
			expect(text).not.toMatch(/\b[a-z]+_[a-z]+\b/);
			const steps = html.match(/data-step="\d"/g) ?? [];
			const panels = html.match(/data-step-panel="\d"/g) ?? [];
			expect(panels.length).toBe(steps.length);
			for (const mark of html.match(/data-mark="(\d)"/g) ?? [])
				expect(steps).toContain(mark.replace("mark", "step"));
		},
	);
	it("links only sources whose real page title was read and uses every source", () => {
		expect(sourceChecks.map((s) => [s.id, s.url])).toEqual(
			SOURCES.map((s) => [s.id, s.url]),
		);
		for (const check of sourceChecks)
			expect(check.title.length).toBeGreaterThan(10);
		expect(cell.sources.map((s) => s.uri)).toEqual(SOURCES.map((s) => s.url));
		const used = new Set(LESSONS.flatMap((l) => l.sourceIds));
		for (const source of SOURCES) expect(used.has(source.id), source.id).toBe(true);
	});
	it("places the correct workshop option at varying positions", () => {
		const positions = LESSONS.map((l) =>
			l.workshop.goals.map((g, i) => {
				const shown = workshopOptions(l, i);
				expect([...shown].sort()).toEqual([...g.options].sort());
				return shown.indexOf(g.answer);
			}),
		);
		for (const goal of [0, 1, 2]) {
			const counts = [0, 1, 2].map(
				(p) => positions.filter((row) => row[goal] === p).length,
			);
			for (const count of counts) expect(count).toBeGreaterThanOrEqual(4);
		}
		expect(
			new Set(positions.map((row) => row.join(""))).size,
		).toBeGreaterThanOrEqual(10);
	});
	it("gives every timeline three different points in time", () => {
		const timelines = LESSONS.map(renderExplorer).filter((html) =>
			html.includes("timeline-figure"),
		);
		expect(timelines).toHaveLength(4);
		for (const html of timelines) {
			const labels = [
				...html.matchAll(
					/<g data-mark="\d"><circle[^>]*\/><text[^>]*>([^<]+)<\/text>/g,
				),
			].map((m) => m[1]);
			expect(labels).toHaveLength(3);
			expect(new Set(labels).size).toBe(3);
		}
	});
	it("maps each expectation and lesson, with honest limits", () => {
		const count = coverage.rows.length;
		expect(count).toBe(53);
		expect(new Set(coverage.rows.map((row) => row.id)).size).toBe(count);
		const mapped = new Set(coverage.rows.flatMap((row) => row.lessons));
		for (const lesson of LESSONS)
			expect(mapped.has(lesson.id), lesson.id).toBe(true);
		const lbToCode: Record<string, string> = {
			"F9 1.1 · Hör- und Hörsehverstehen": "f1-lb1.1-horen",
			"F9 1.1 · Leseverstehen": "f1-lb1.1-lesen",
			"F9 1.1 · Sprechen": "f1-lb1.1-sprechen",
			"F9 1.1 · Schreiben": "f1-lb1.1-schreiben",
			"F9 1.1 · Sprachmittlung": "f1-lb1.1-sprachmittlung",
			"F9 1.2 · Wortschatz": "f1-lb1.2-wortschatz",
			"F9 1.2 · Grammatik": "f1-lb1.2-grammatik",
			"F9 1.2 · Aussprache und Intonation": "f1-lb1.2-aussprache",
			"F9 2 · Interkulturelle Kompetenzen": "f1-lb2",
			"F9 3 · Text- und Medienkompetenzen": "f1-lb3",
			"F9 4 · Methodische Kompetenzen": "f1-lb4",
			"F9 5 · Themengebiete": "f1-lb5",
		};
		for (const row of coverage.rows) {
			expect(lbToCode[row.lb], row.id).toBeDefined();
			expect(["supported", "implemented"]).toContain(row.status);
			expect(row.evidence.length).toBeGreaterThan(30);
			expect(row.lessons.length).toBeGreaterThan(0);
			for (const id of row.lessons) expect(findLesson(id), row.id).toBeDefined();
			expect(row.track).toBe("F1");
			if (
				/Hör- und Hörseh|Sprechen|dolmetschen|Sinneinheiten|Videoclip|Rollen|aktuellen Anlässen/.test(
					row.lb + row.competence,
				)
			)
				expect(row.status, row.id).toBe("supported");
		}
		for (const lesson of LESSONS) {
			const atom = cell.atoms.find((a) => a.slug === lesson.id)!;
			const expected = [
				...new Set(
					coverage.rows
						.filter((row) => row.lessons.includes(lesson.id))
						.map((row) => lbToCode[row.lb]),
				),
			].sort();
			const actual = [
				...new Set(
					atom.curricula
						.filter((c) => c.provider === "lehrplanplus-bayern")
						.map((c) => c.topic_code),
				),
			].sort();
			expect(actual, lesson.id).toEqual(expected);
		}
	});
	it("teaches the Grade 9 grammar and indefinites and leaves Grade 10 grammar out", () => {
		expect(lessonText("f9-1-futur-simple")).toContain("nous prendrons");
		expect(lessonText("f9-1-futur-irreguliers")).toContain("il faudra");
		const verbes = lessonText("f9-1-verbes-f9");
		for (const verb of ["s’en aller", "fuir", "recevoir", "suivre"])
			expect(verbes).toContain(verb);
		expect(verbes).toContain("je m’en suis allé");
		expect(verbes).not.toMatch(/\b(suis|es|est|sommes|êtes|sont)\s+en\s+allé/i);
		expect(lessonText("f9-1-conditionnel-present")).toContain("Pourriez-vous");
		expect(lessonText("f9-1-conditionnel-passe")).toContain("serait partie");
		expect(lessonText("f9-1-si-type-1-2")).toContain("j’irais");
		expect(lessonText("f9-1-si-type-3")).toContain("aviez écouté");
		expect(lessonText("f9-1-pronom-y")).toContain("j’y vais");
		expect(lessonText("f9-1-pronom-en")).toContain("J’en ai");
		const indef =
			lessonText("f9-1-indefinis-quantite") +
			lessonText("f9-1-indefinis-variete");
		for (const word of [
			"certain",
			"chaque",
			"chacun",
			"différent",
			"divers",
			"la plupart",
			"plusieurs",
			"tout",
			"quelque",
		])
			expect(indef.toLowerCase()).toContain(word);
		const french = LESSONS.flatMap((l) => [
			l.materialLanguage === "fr" ? l.material : "",
			l.quiz.optionLanguage === "fr" ? [l.quiz.answer, ...l.quiz.wrong] : [],
			l.practice.flatMap((p) => (p.answerLanguage === "de" ? [] : p.answers)),
			Object.values(l.tasks).map((t) => (t.language === "de" ? "" : t.model)),
			l.workshop.goals.flatMap((g) => [
				g.beforeLanguage === "de" ? "" : g.before,
				g.optionLanguage === "de" ? "" : g.options,
				g.afterLanguage === "de" ? "" : g.after,
			]),
		])
			.flat(3)
			.join(" ");
		// Grade 10 (1./2. FS): subjonctif, discours indirect au passé, voix passive, passé simple, ne … ni … ni / aucun, craindre/se plaindre.
		expect(french).not.toMatch(
			/\b(subjonctif|passé simple|voix passive|discours indirect au passé|craindre|se plaindre|aie|aies|ait|ayons|ayez|aient|sois|soit|soyons|soyez|soient|fasse|fasses|fassions|fassiez|fassent|aille|ailles|allions|alliez|aillent|puisse|puisses|puissions|puissiez|puissent|sache|saches|sachions|sachiez|sachent|bien que|pour que|avant que|quoique|sans que|ni\s+\S+\s+ni|aucun|fut|fit|eut|furent|firent|eurent)\b/i,
		);
		expect(french).not.toMatch(
			/\b(est|sont|était|étaient|a été|ont été)\s+[a-zàâéèêëîïôûùüç]+é(e|s|es)?\s+par\b/i,
		);
		// Whole-package guard across all lesson fields, explorers/maps, and ZAM card text.
		const wholePackage = [
			...LESSONS.map((l) => JSON.stringify(l)),
			...LESSONS.map((l) => visible(renderExplorer(l))),
			JSON.stringify(cell.atoms),
		]
			.join(" ")
			.replace(/(^|[\s,(«/"])-[a-zàâéèêëîïôûùüç]+/g, " ");
		expect(wholePackage).not.toMatch(
			/\b(subjonctif|passé simple|voix passive|discours indirect au passé|craindre|se plaindre|bien que|pour que|avant que|quoique|sans que|ni\s+\S+\s+ni|aucun|fut|fit|eut|furent|firent|eurent)\b/i,
		);
		expect(wholePackage).not.toMatch(
			/\b(aie|aies|ait|ayons|ayez|aient|sois|soit|soyons|soyez|soient|fassions|fassiez|fassent|aille|ailles|allions|alliez|aillent|puisse|puisses|puissions|puissiez|puissent|sachions|sachiez|sachent)\b/,
		);
		expect(wholePackage).not.toMatch(
			/\b(que|qu’|je|tu|il|elle|on|ils|elles)\s+(fasse|fasses|sache|saches)\b/i,
		);
		expect(wholePackage).not.toMatch(
			/\b(est|sont|était|étaient|a été|ont été)\s+[a-zàâéèêëîïôûùüç]+é(e|s|es)?\s+par\b/i,
		);
		// Targeted review regressions: French usage, plausible quiz options, and language attributes.
		expect(JSON.stringify(LESSONS) + JSON.stringify(cell)).not.toMatch(
			/\b(midi|minuit)\s+et\s+demie\b/i,
		);
		expect(findLesson("f9-1-pronom-y")!.material).not.toContain(
			"y préparer un exposé",
		);
		const mailQuiz = findLesson("f9-1-lettre-conseils")!.quiz;
		expect(mailQuiz.answer).toBe("Cordialement,");
		expect(mailQuiz.answer).not.toContain("/");
		expect(findLesson("f9-1-dictionnaire-strategies")!.practice[1].answerLanguage).toBe(
			"de",
		);
		const fluxHtml = renderWorkshop(findLesson("f9-1-intonation-flux")!);
		expect(fluxHtml).toContain('<span class="word-piece" lang="de">Wo gehört');
		expect(fluxHtml).toContain('<option lang="de" value="steigt leicht">');
		expect(fluxHtml).toContain('<span class="word-piece" lang="de">die Stimme.');
		const presseHtml = renderWorkshop(findLesson("f9-1-mediation-presse")!);
		expect(presseHtml).toContain('<span class="word-piece" lang="de">Statt eines steifen Passivs');
		const dictHtml = renderWorkshop(findLesson("f9-1-dictionnaire-strategies")!);
		expect(dictHtml).toContain('<option lang="de" value="um etwas bitten / nach etwas fragen">');
		expect(dictHtml).toContain('<option lang="de" value="noch einmal">');
	});
	it("writes German learner text with the school conventions", () => {
		for (const l of LESSONS) {
			const german = [
				...l.paragraphs,
				l.takeaway,
				l.skill,
				l.quiz.question,
				l.quiz.explanation,
			].join(" ");
			expect(german, l.id).not.toMatch(/\d\.\d/);
			expect(german, l.id).not.toMatch(/\bSie\b (kannst|hast|bist)/);
		}
	});
});

describe("answer handling, progress and routes", () => {
	it("accepts typography without discarding meaningful accents", () => {
		expect(normalise(" D’ABORD. ")).toBe("d'abord");
		expect(normalise("élysée".replace("é", "é"))).toBe("élysée");
		expect(normalise("Merci de votre attention !")).toBe(
			normalise("Merci de votre attention!"),
		);
		const l = findLesson("f9-1-verbes-f9")!;
		expect(checkPractice(l.practice, ["suivons", "as reçu"])).toEqual([
			true,
			true,
		]);
		expect(checkPractice(l.practice, ["suivons", "as recu"])).toEqual([
			true,
			false,
		]);
		const swiss = findLesson("f9-1-suisse-romande")!;
		expect(checkPractice(swiss.practice, ["léman", "romanche"])).toEqual([
			true,
			true,
		]);
		expect(checkPractice(swiss.practice, ["leman", "romanche"])).toEqual([
			false,
			true,
		]);
	});
	it("requires workshop, checks and a real self-assessed draft", () => {
		const p = freshProgress(),
			id = p.activeLessonId;
		const listening = findLesson(id)!.listening;
		p.quizDone.push(id);
		p.practiceDone.push(id);
		updateDraft(
			p,
			id,
			1,
			"L’année prochaine, j’apprendrai encore mieux le français.",
		);
		p.writingDone.push(writingKey(id, 1));
		if (listening) p.listening[id] = { synthetic: true, partner: false };
		expect(isComplete(p, id)).toBe(false);
		p.workshopDone.push(id);
		expect(isComplete(p, id)).toBe(true);
		updateDraft(p, id, 1, "Demain, je parlerai à mon professeur.");
		expect(isComplete(p, id)).toBe(false);
		expect(canReview(" ".repeat(100))).toBe(false);
		expect(
			canAccept("Une réponse personnelle et complète.", [true, true, false]),
		).toBe(false);
		expect(
			canAccept("Une réponse personnelle et complète.", [true, true, true]),
		).toBe(true);
	});
	it("recovers corrupted state and keeps only its own lesson ids", () => {
		for (const raw of [null, "null", "[]", "42", "bad json"])
			expect(parseProgress(raw)).toEqual(freshProgress());
		const p = parseProgress(
			JSON.stringify({
				workshopDone: ["bad", "f8-1-lequel", "f9-1-pronom-y", "f9-1-pronom-y"],
			}),
		);
		expect(p.workshopDone).toEqual(["f9-1-pronom-y"]);
	});
	it("keeps both task levels and all lesson deep links valid", () => {
		for (const l of LESSONS)
			for (const level of [1, 2])
				expect(parseTrainingDeepLink(`#lesson=${l.id}&level=${level}`)).toEqual(
					{ lessonId: l.id, level },
				);
		expect(
			trainingBaseUrl("/app/", "?lesson=f9-1-suisse-romande&level=1&keep=yes"),
		).toBe("/app/?keep=yes");
	});
});

describe("ZAM content and identifier contracts", () => {
	it("pins identifiers and declares only the approved replacement and no retirements", () => {
		expect(cell.tile_id).toBe(ZAM_CELL_ID);
		expect(cell).not.toHaveProperty("retired_items");
		expect(
			items.flatMap((item) =>
				((item as { replaces?: string[] }).replaces ?? []).map((old) => [
					item.slug,
					old,
				]),
			),
		).toEqual([["f9-1-pronom-y-check", "01K8G8M0000000000000000J03"]]);
		expect(
			cell.atoms.map((a) => ({
				id: a.id,
				slug: a.slug,
				lesson: a.source_link,
				items: a.practice_items.map((i) => ({ id: i.id, slug: i.slug })),
			})),
		).toEqual(contract);
		const ids = [...cell.atoms, ...items].map((x) => x.id);
		expect(new Set(ids).size).toBe(144);
		for (const id of ids) expect(id).toMatch(/^[0-7][0-9A-HJKMNP-TV-Z]{25}$/);
	});
	it.each(cell.atoms)(
		"links only to real lessons, avoids fragment answers, and targets Grade 9: $slug",
		(a) => {
			const l = findLesson(a.slug)!;
			expect(l).toBeDefined();
			expect(a.source_link).toBe(lessonLink(l.id));
			expect(a.title).toBe(l.title);
			expect(a.practice_items).toHaveLength(3);
			expect(new Set(a.practice_items.map((i) => i.question)).size).toBe(3);
			const bindings = a.curricula.filter(
				(b) => b.provider === "lehrplanplus-bayern",
			);
			expect(bindings.map((b) => b.topic_code)).toEqual(
				l.bindings.map((b) => `f1-lb${b}`),
			);
			for (const b of bindings) {
				expect(b).toMatchObject({
					school_type: "gymnasium",
					grade: 9,
					subject: "franzoesisch",
				});
				expect(b).not.toHaveProperty("track");
			}
			expect(a.curricula[0]).toMatchObject({
				provider: "zam-academy",
				topic_code: l.stage,
			});
			for (const d of a.prerequisites)
				expect(cell.atoms.some((other) => other.id === d.atom_id)).toBe(true);
			for (const item of a.practice_items) {
				expect(item.source_link).toBe(lessonLink(l.id));
				expect(item.question.length).toBeGreaterThan(8);
				expect(item.concept.length).toBeGreaterThanOrEqual(1);
				expect(item.question.trim()).toBe(item.question);
				expect(item.question).not.toMatch(/Wie wendest du die Regel aus/);
				if (item.tier === "tier1_fast") {
					expect(item.fast_check!.options).toHaveLength(2);
					expect(item.fast_check!.correct_index).toBe(0);
					expect(item.fast_check!.options[0]).toBe(item.concept);
					expect(item.fast_check!.options[0]).not.toBe(
						item.fast_check!.options[1],
					);
				} else {
					expect(item.sample_solution).toBe(item.concept);
					expect(item.concept.length).toBeGreaterThan(8);
					expect(item.question).not.toMatch(
						/Nenne (die|alle) (\S+ )?(drei|vier|fünf|sechs)/,
					);
				}
				expect(item).not.toHaveProperty("choice_distractors");
			}
			expect(a.practice_items.map((i) => i.tier)).toEqual([
				"tier1_fast",
				"tier2_synthesis",
				"tier2_synthesis",
			]);
		},
	);
	it("records Thomas's approval of the legacy Grade 9 and Grade 8 mappings", () => {
		expect(mapping.status).toBe("approved");
		expect(mapping.approved).toBe("2026-12-06");
		expect(mapping.source).toContain("Beide freigeben");
		expect(mapping.sources.map((s) => s.tile_id)).toEqual([
			legacy9.tile_id,
			legacy8.tile_id,
		]);
		const legacyIds = [legacy9, legacy8].flatMap((tile) =>
			tile.atoms.flatMap((a) => a.practice_items.map((i) => i.id)),
		);
		expect(mapping.rows.map((row) => row.de_by_id).sort()).toEqual(
			[...legacyIds].sort(),
		);
		const slugs = new Set(items.map((i) => i.slug));
		for (const row of mapping.rows) {
			expect(["A", "B", "C"]).toContain(row.category);
			expect(row.reason.length).toBeGreaterThan(40);
			if (row.category === "C") expect(row.action).toBe("keep-active");
			else {
				expect(row.action).toBe("replace");
				expect(
					slugs.has((row as { academy_slug?: string }).academy_slug ?? ""),
				).toBe(true);
			}
		}
	});
});
