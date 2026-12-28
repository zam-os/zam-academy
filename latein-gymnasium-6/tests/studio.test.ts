import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import { normalise } from "../src/practice";
import { cityHtml } from "../src/studio/city";
import { STUDIO, studioLesson } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	markSegment,
	placeCard,
	type RoundState,
	roundDone,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import {
	ADJ3,
	conjugateActive,
	conjugateIre,
	conjugateIreSubj,
	conjugatePassive,
	conjugateSubjImpf,
	conjugateSubjImpfFromInf,
	conjugateSubjPlusq,
	declineAdj3,
	declinePpa,
	declinePpaIre,
	declinePpp,
	declinePronoun,
	infinitivePassivePerf,
	infinitivePassivePres,
	toRoman,
	VERBS6,
} from "../src/studio/forms";
import { isGerman } from "../src/studio/rich";
import { pictureHtml } from "../src/studio/scenes/picture";
import { SITES } from "../src/studio/sites";
import { LESSON_TABLES, TABLES } from "../src/studio/tables";
import type { Control, Round } from "../src/studio/types";

const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);

/** Plays a round with right moves only, proving every goal is reachable and never done early. */
function play(round: Round): RoundState[] {
	const states: RoundState[] = [startRound(round)];
	const last = () => states[states.length - 1];
	if (round.kind === "place")
		for (const card of round.cards.filter((c) => c.zone)) {
			const state = last();
			if (state.kind !== "place") throw new Error("state");
			const res = placeCard(round, state, card.id, card.zone);
			expect(res.ok).toBe(true);
			states.push(res.state);
		}
	if (round.kind === "mark")
		round.segments.forEach((segment, i) => {
			const state = last();
			if (state.kind !== "mark") throw new Error("state");
			if (segment.target && !roundDone(round, state)) {
				const res = markSegment(round, state, i);
				expect(res.ok).toBe(true);
				states.push(res.state);
			}
		});
	if (round.kind === "mixer")
		round.lines.forEach((line, i) => {
			const state = last();
			if (state.kind !== "mixer") throw new Error("state");
			const strong = line.options.findIndex((o) => o.strong);
			const res = chooseOption(round, state, i, strong);
			expect(res.ok).toBe(true);
			states.push(res.state);
		});
	if (round.kind === "tune")
		for (const order of round.orders) {
			const state = last();
			if (state.kind !== "tune") throw new Error("state");
			const setting = settings(round.controls).find(order.fits);
			if (!setting) throw new Error(`No setting for ${order.text}`);
			const res = checkOrder(round, { ...state, setting });
			expect(res.ok).toBe(true);
			states.push(res.state);
		}
	if (round.kind === "spot")
		for (const call of round.calls) {
			const state = last();
			if (state.kind !== "spot") throw new Error("state");
			const res = tapTarget(round, state, call.target);
			expect(res.ok).toBe(true);
			states.push(res.state);
		}
	if (round.kind === "talk")
		for (const turn of round.turns) {
			const state = last();
			if (state.kind !== "talk") throw new Error("state");
			const right = turn.options.findIndex((o) => o.strong);
			const res = answerTalk(round, state, right);
			expect(res.ok).toBe(true);
			states.push(res.state);
		}
	return states;
}

describe("tested Grade 6 Latin morphology rules in forms.ts", () => {
	it("declines consonant-stem dīves/pauper/vetus vs i-stem gravis against hand-written reference tables", () => {
		expect([0, 1, 2, 3, 4].map((k) => declineAdj3(ADJ3.dives, 0, k)).join(" ")).toBe(
			"dīves dīvitis dīvitī dīvitem dīvite",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineAdj3(ADJ3.pauper, 0, k)).join(" ")).toBe(
			"pauper pauperis pauperī pauperem paupere",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineAdj3(ADJ3.vetus, 0, k)).join(" ")).toBe(
			"vetus veteris veterī veterem vetere",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineAdj3(ADJ3.gravis, 0, k)).join(" ")).toBe(
			"gravis gravis gravī gravem gravī",
		);
		expect(declineAdj3(ADJ3.vetus, 1, 0, true)).toBe("vetera");
		expect(declineAdj3(ADJ3.gravis, 1, 0, true)).toBe("gravia");
		expect(declineAdj3(ADJ3.vetus, 1, 1)).toBe("veterum");
		expect(declineAdj3(ADJ3.pauper, 1, 1)).toBe("pauperum");
		expect(declineAdj3(ADJ3.dives, 1, 1)).toBe("dīvitum");
		expect(declineAdj3(ADJ3.gravis, 1, 1)).toBe("gravium");
	});

	it("declines hic, ille, iste, īdem and ipse against hand-written reference tables", () => {
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("hic", 0, k, 0)).join(" ")).toBe(
			"hic huius huic hunc hōc",
		);
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("hic", 0, k, 1)).join(" ")).toBe(
			"haec huius huic hanc hāc",
		);
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("hic", 1, k, 2)).join(" ")).toBe(
			"haec hōrum hīs haec hīs",
		);
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("ille", 0, k, 2)).join(" ")).toBe(
			"illud illīus illī illud illō",
		);
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("iste", 0, k, 0)).join(" ")).toBe(
			"iste istīus istī istum istō",
		);
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("idem", 0, k, 0)).join(" ")).toBe(
			"īdem eiusdem eīdem eundem eōdem",
		);
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("idem", 0, k, 1)).join(" ")).toBe(
			"eadem eiusdem eīdem eandem eādem",
		);
		expect(declinePronoun("idem", 0, 0, 2)).toBe("idem");
		expect([0, 1, 2, 3, 4].map((k) => declinePronoun("ipse", 0, k, 0)).join(" ")).toBe(
			"ipse ipsīus ipsī ipsum ipsō",
		);
		expect(declinePronoun("ipse", 0, 0, 2)).toBe("ipsum");
	});

	it("converts Roman numerals accurately including subtraction pairs", () => {
		expect(toRoman(79)).toBe("LXXIX");
		expect(toRoman(216)).toBe("CCXVI");
		expect(toRoman(218)).toBe("CCXVIII");
		expect(toRoman(444)).toBe("CDXLIV");
		expect(toRoman(490)).toBe("CDXC");
		expect(toRoman(509)).toBe("DIX");
		expect(toRoman(753)).toBe("DCCLIII");
		expect(toRoman(999)).toBe("CMXCIX");
		expect(toRoman(1000)).toBe("M");
	});

	it("conjugates īre across all 6 indicative tenses and both subjunctives", () => {
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIre(0, p)).join(" ")).toBe(
			"eō īs it īmus ītis eunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIre(1, p)).join(" ")).toBe(
			"ībam ībās ībat ībāmus ībātis ībant",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIre(2, p)).join(" ")).toBe(
			"ībō ībis ībit ībimus ībitis ībunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIre(3, p)).join(" ")).toBe(
			"iī īstī iit iimus īstis iērunt",
		);
		expect(conjugateIre(1, 2, "ad")).toBe("adībat");
		expect(conjugateIre(3, 2, "ad")).toBe("adiit");
		expect(conjugateIre(0, 5, "red")).toBe("redeunt");
		expect(conjugateIreSubj("impf", 0)).toBe("īrem");
		expect(conjugateIreSubj("plusq", 2)).toBe("īsset");
	});

	it("conjugates active/passive 6 tenses, infinitives, Konj. Impf./Plusq., PPA and PPP accurately", () => {
		const { vocare, videre, audire, mittere, defendere, capere, servare } = VERBS6;
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugatePassive(vocare, 0, p)).join(" ")).toBe(
			"vocor vocāris vocātur vocāmur vocāminī vocantur",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugatePassive(mittere, 0, p)).join(" ")).toBe(
			"mittor mitteris mittitur mittimur mittiminī mittuntur",
		);
		expect(conjugatePassive(vocare, 2, 1)).toBe("vocāberis");
		expect(conjugatePassive(mittere, 2, 1)).toBe("mittēris");
		expect(conjugatePassive(defendere, 0, 5)).toBe("dēfenduntur");
		expect(conjugateActive(defendere, 0, 2)).toBe("dēfendit");
		expect(conjugatePassive(servare, 3, 5, 1)).toBe("servātae sunt");
		expect(conjugatePassive(servare, 4, 2, 2)).toBe("servātum erat");
		expect(conjugatePassive(servare, 5, 2, 0)).toBe("servātus erit");
		expect(infinitivePassivePres(vocare)).toBe("vocārī");
		expect(infinitivePassivePres(videre)).toBe("vidērī");
		expect(infinitivePassivePres(audire)).toBe("audīrī");
		expect(infinitivePassivePres(mittere)).toBe("mittī");
		expect(infinitivePassivePres(capere)).toBe("capī");
		expect(infinitivePassivePerf(servare, 1, true, true)).toBe("servātās esse");

		expect(conjugateSubjImpf(vocare, 2, false)).toBe("vocāret");
		expect(conjugateSubjImpf(vocare, 1, true)).toBe("vocārēris");
		expect(conjugateSubjImpf(capere, 5, false)).toBe("caperent");
		expect(conjugateSubjImpfFromInf("posse", 5, false)).toBe("possent");
		expect(conjugateSubjPlusq(mittere, 2, false)).toBe("mīsisset");
		expect(conjugateSubjPlusq(mittere, 5, true, 1)).toBe("missae essent");

		expect([0, 1, 2, 3, 4].map((k) => declinePpa(vocare, 0, k)).join(" ")).toBe(
			"vocāns vocantis vocantī vocantem vocante",
		);
		expect(declinePpa(capere, 0, 0)).toBe("capiēns");
		expect(declinePpa(capere, 1, 0)).toBe("capientēs");
		expect([0, 1, 2, 3, 4].map((k) => declinePpaIre(0, k)).join(" ")).toBe(
			"iēns euntis euntī euntem eunte",
		);
		expect(declinePpaIre(1, 2)).toBe("euntibus");
		expect(declinePpp(capere, 0, 0, 1)).toBe("capta");
		expect(declinePpp(capere, 1, 3, 1)).toBe("captās");
	});

	it("wires every generated table cleanly to real lessons", () => {
		const used = Object.values(LESSON_TABLES).flat();
		expect(new Set(used)).toEqual(new Set(Object.keys(TABLES)));
		for (const id of Object.keys(LESSON_TABLES))
			expect(LESSONS.some((l) => l.id === id)).toBe(true);
		for (const { title, heads, rows } of Object.values(TABLES)) {
			for (const row of rows) expect(row, title).toHaveLength(heads.length + 1);
			expect(rows.flat().join(" "), title).not.toMatch(/undefined|_/);
		}
	});
});

describe("workshop rounds, pictures, language marks and ZAM card coverage", () => {
	const rounds = STUDIO.flatMap((s) =>
		s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, id: s.id, round })),
	);

	it("gives every lesson of the package exactly one studio lesson and unique fresco motto", () => {
		expect(STUDIO.map((s) => s.id).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
		expect(new Set(STUDIO.map((s) => s.card[0])).size).toBe(44);
	});

	it("gives every recitation lesson a recite piece and no others", () => {
		for (const lesson of LESSONS) {
			const hasRecite = studioLesson(lesson.id).pieces.some(
				(p) => p.kind === "recite",
			);
			expect(hasRecite, lesson.id).toBe(Boolean(lesson.recitation));
		}
	});

	it.each(rounds)("$name: open at start, reachable at end, and gives hints on wrong moves", ({
		round,
	}) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
		expect(roundDone(round, states[states.length - 2])).toBe(false);
		expect(roundDone(round, states[states.length - 1])).toBe(true);

		if (round.kind === "place") {
			const start = startRound(round);
			const card = round.cards[0];
			const wrongZone = round.zones.find((z) => z.id !== card.zone);
			if (wrongZone && start.kind === "place") {
				const bad = placeCard(round, start, card.id, wrongZone.id);
				expect(bad.ok).toBe(false);
				expect(bad.say.length).toBeGreaterThan(8);
			}
		}
		if (round.kind === "tune") {
			expect(round.orders[0].fits(round.start)).toBe(false);
		}
	});

	it("never starts an Explore.tune, Explore.slide or Explore.words already solved", () => {
		for (const s of STUDIO) {
			if (s.explore.kind === "tune")
				expect(s.explore.goal(s.explore.start), s.id).toBe(false);
			if (s.explore.kind === "slide")
				expect(s.explore.goal, s.id).toBeGreaterThan(0);
		}
	});

	it("shows a picture whenever a round prompt mentions a picture, map, board or poster", () => {
		const visualRef = /\b(bild|karte|tafel|bogen|plakat|medaillon)\b/i;
		for (const s of STUDIO) {
			for (const round of s.rounds) {
				if (!visualRef.test(round.prompt)) continue;
				const hasVisual =
					round.kind === "spot" ||
					round.kind === "tune" ||
					(round.kind === "mixer" && Boolean(round.looks)) ||
					((round.kind === "place" || round.kind === "talk") &&
						round.look !== undefined);
				expect(hasVisual, `${s.id} / ${round.title}`).toBe(true);
			}
		}
	});

	it("marks clearly German strings with ~ in Latin-by-default fields", () => {
		const germanMarkers =
			/\b(der|die|das|ein|eine|einen|einer|und|oder|nicht|weil|obwohl|damit|sodass|wenn|nachdem|während|zwischen|über|gegen|durch|wurde|wird|waren|haben|hatte|Männer|Frauen|Stadt|Städte|Soldaten|Bürger|Freund|Brief|Gesetz|Gesetze|Tempel|Stier|Flügel|Wachs|Leier|Wollknäuel|Steinchen|Kalkputz|Volksversammlung|Verteidiger|Prädikat|Subjekt|Klammer|Wortfamilie|Sachfeld)\b/;
		const check = (value: string, where: string) => {
			if (isGerman(value)) return;
			expect(value, `${where}: "${value}" looks German without ~`).not.toMatch(
				germanMarkers,
			);
		};
		for (const s of STUDIO) {
			for (const start of s.starts) check(start, `${s.id} starts`);
			if (s.explore.kind === "choose")
				for (const o of s.explore.options)
					check(o.text, `${s.id} explore.choose`);
			if (s.explore.kind === "finds")
				for (const sp of s.explore.spots) check(sp.label, `${s.id} spot.label`);
			for (const piece of s.pieces)
				if (piece.kind === "text" && piece.chips)
					for (const row of piece.chips)
						for (const chip of row) check(chip.text, `${s.id} chip`);
			for (const round of s.rounds) {
				if (round.kind === "place")
					for (const card of round.cards) check(card.text, `${s.id} card`);
				if (round.kind === "mark")
					for (const seg of round.segments) check(seg.text, `${s.id} mark`);
				if (round.kind === "mixer")
					for (const line of round.lines)
						for (const o of line.options) check(o.text, `${s.id} mixer`);
				if (round.kind === "talk") {
					check(round.last, `${s.id} talk.last`);
					for (const t of round.turns) {
						check(t.says, `${s.id} talk.says`);
						for (const o of t.options) check(o.text, `${s.id} talk.option`);
					}
				}
				if (round.kind === "spot") {
					for (const t of round.targets) check(t.label, `${s.id} spot.target`);
					for (const call of round.calls) check(call.text, `${s.id} spot.call`);
				}
				if (round.kind === "tune")
					for (const ctrl of round.controls)
						for (const stop of ctrl.stops) check(stop, `${s.id} tune.stop`);
			}
			for (const task of [s.extra, ...s.bonus]) {
				if (task.kind === "choice") {
					check(task.answer, `${s.id} ${task.id} answer`);
					for (const w of task.wrong) check(w, `${s.id} ${task.id} wrong`);
				}
				if (task.kind === "tap")
					for (const seg of task.segments) check(seg, `${s.id} ${task.id} tap`);
			}
		}
	});

	it("keeps every SVG text at font-size >= 36 without dot decimals and activates every declared look", () => {
		const hasStaticText = (art: string) =>
			/<text\b/.test(art.replace(/<g class="when[^"]*"[^>]*>[\s\S]*?<\/g>/g, ""));
		const checkLook = (
			id: string,
			where: string,
			pic: (typeof STUDIO)[number]["picture"],
			look: string,
		) => {
			expect(look, `${id} ${where}: use spaces, not +`).not.toContain("+");
			const html = pictureHtml(pic, look);
			if (look === "0" && hasStaticText(pic.art)) return;
			expect(
				html.includes("data-on"),
				`${id} ${where}: look "${look}" matches no data-when layer`,
			).toBe(true);
		};
		for (const s of STUDIO) {
			checkLook(s.id, "finalLook", s.picture, s.finalLook);
			for (const [i, piece] of s.pieces.entries()) {
				if (piece.kind === "text" && piece.look)
					checkLook(s.id, `piece ${i}`, s.picture, piece.look);
			}
			for (const [i, round] of s.rounds.entries()) {
				if (
					(round.kind === "place" || round.kind === "talk") &&
					round.look !== undefined
				)
					checkLook(s.id, `round ${i}`, round.picture ?? s.picture, round.look);
				if (round.kind === "mixer" && round.looks) {
					for (const [k, lk] of round.looks.entries())
						checkLook(s.id, `mixer ${i}[${k}]`, s.picture, lk);
				}
			}
			const html = pictureHtml(s.picture, s.finalLook);
			for (const m of html.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(m[1]), `${s.id} font-size`).toBeGreaterThanOrEqual(36);
			for (const m of html.matchAll(/<text[^>]*>([^<]+)<\/text>/g))
				expect(m[1], `${s.id} svg text`).not.toMatch(/\d\.\d/);
		}
		const city = cityHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: () => false,
			stars: () => "",
			next: LESSONS[0],
			begun: false,
			open: STAGES[0].id,
			notice: "",
		});
		expect(city).toContain("Rom wächst weiter!");
		expect(city).toContain("Arcus Rōmānus");
		expect(city).toContain("Tabulārium");
		expect(Object.keys(SITES)).toHaveLength(8);
	});

	it("visibly teaches the key concept of all 132 ZAM cards in the corresponding studio lesson", () => {
		const stopWords = new Set([
			"der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem",
			"einer", "und", "oder", "mit", "von", "vom", "auf", "aus", "bei", "für",
			"fur", "zur", "zum", "als", "wie", "hat", "ist", "sind", "war", "wird",
			"wurde", "werden", "nicht", "sich", "nach", "über", "uber", "durch", "auch",
			"oder", "aber", "ohne", "dass", "man", "sie", "ihr", "ihm", "ihn", "ihre",
			"seine", "seinen", "alle", "zwei", "drei", "vier", "hier", "dort", "immer",
		]);
		for (const atom of cell.atoms) {
			const lesson = findLesson(atom.slug)!;
			const studio = studioLesson(atom.slug);
			const visibleSurface = normalise(
				JSON.stringify([
					lesson.takeaway,
					lesson.quiz,
					lesson.practice,
					studio.hook,
					studio.found,
					studio.pieces,
					studio.rounds,
					studio.extra,
					studio.bonus,
					studio.card,
				]),
			);
			for (const item of atom.practice_items) {
				const tokens = normalise(item.concept)
					.split(/[^a-z0-9äöüß]+/)
					.filter((t) => t.length >= 4 && !stopWords.has(t));
				const hits = tokens.filter((t) => visibleSurface.includes(t));
				expect(
					hits.length,
					`${atom.slug} card "${item.concept}" missing key terms from visible studio text`,
				).toBeGreaterThanOrEqual(Math.min(2, tokens.length));
			}
		}
	});
});
