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
	conjugateActive6,
	conjugateIrreg6,
	declineBonus,
	declineFortis,
	declineIs,
	declineNoun6,
	declineQui,
	imperativeActive6,
	infinitivePerfActive6,
	NOUNS,
	toRoman,
	VERBS,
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

describe("tested Grade 6 L2 Latin morphology rules in forms.ts", () => {
	it("declines 1st, 2nd and 3rd declension nouns including mixed and pure i-stems", () => {
		const { serva, amīcus, templum, rēx, nōmen, urbs, mare } = NOUNS;
		expect([0, 1, 2, 3, 4].map((k) => declineNoun6(serva, 0, k)).join(" ")).toBe(
			"serva servae servae servam servā",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineNoun6(amīcus, 1, k)).join(" ")).toBe(
			"amīcī amīcōrum amīcīs amīcōs amīcīs",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineNoun6(templum, 1, k)).join(" ")).toBe(
			"templa templōrum templīs templa templīs",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineNoun6(rēx, 0, k)).join(" ")).toBe(
			"rēx rēgis rēgī rēgem rēge",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineNoun6(nōmen, 1, k)).join(" ")).toBe(
			"nōmina nōminum nōminibus nōmina nōminibus",
		);
		expect(declineNoun6(urbs, 1, 1)).toBe("urbium");
		expect(declineNoun6(urbs, 0, 4)).toBe("urbe");
		expect(declineNoun6(mare, 0, 4)).toBe("marī");
		expect(declineNoun6(mare, 1, 0)).toBe("maria");
		expect(declineNoun6(mare, 1, 1)).toBe("marium");
	});

	it("declines adjectives (bonus, fortis) and pronouns (is/ea/id, quī/quae/quod)", () => {
		expect([0, 1, 2, 3, 4].map((k) => declineBonus(0, k, 1)).join(" ")).toBe(
			"bona bonae bonae bonam bonā",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineFortis(0, k, false)).join(" ")).toBe(
			"fortis fortis fortī fortem fortī",
		);
		expect(declineFortis(1, 0, true)).toBe("fortia");
		expect(declineFortis(1, 1, false)).toBe("fortium");
		expect([0, 1, 2, 3, 4].map((k) => declineIs(0, k, 0)).join(" ")).toBe(
			"is eius eī eum eō",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineIs(1, k, 0)).join(" ")).toBe(
			"eī (iī) eōrum eīs (iīs) eōs eīs (iīs)",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineQui(0, k, 0)).join(" ")).toBe(
			"quī cuius cui quem quō",
		);
		expect([0, 1, 2, 3, 4].map((k) => declineQui(0, k, 1)).join(" ")).toBe(
			"quae cuius cui quam quā",
		);
		expect(declineQui(0, 3, 2)).toBe("quod");
	});

	it("converts Roman numerals accurately including subtraction pairs", () => {
		expect(toRoman(4)).toBe("IV");
		expect(toRoman(9)).toBe("IX");
		expect(toRoman(12)).toBe("XII");
		expect(toRoman(79)).toBe("LXXIX");
		expect(toRoman(150)).toBe("CL");
		expect(toRoman(509)).toBe("DIX");
		expect(toRoman(753)).toBe("DCCLIII");
	});

	it("conjugates all 5 classes across all 6 active tenses, imperative I and perf. inf., plus 6 irregular verbs", () => {
		const { vocare, monere, ducere, capere, audire, currere } = VERBS;
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateActive6(vocare, 0, p)).join(" ")).toBe(
			"vocō vocās vocat vocāmus vocātis vocant",
		);
		expect(conjugateActive6(monere, 1, 2)).toBe("monēbat");
		expect(conjugateActive6(ducere, 0, 5)).toBe("dūcunt");
		expect(conjugateActive6(capere, 0, 5)).toBe("capiunt");
		expect(conjugateActive6(audire, 1, 0)).toBe("audiēbam");
		expect(conjugateActive6(currere, 2, 2)).toBe("cucurrit");
		expect(conjugateActive6(ducere, 3, 5)).toBe("dūxerant");
		expect(conjugateActive6(vocare, 4, 2)).toBe("vocābit");
		expect(conjugateActive6(ducere, 4, 0)).toBe("dūcam");
		expect(conjugateActive6(ducere, 4, 1)).toBe("dūcēs");
		expect(conjugateActive6(vocare, 5, 0)).toBe("vocāverō");
		expect(imperativeActive6(ducere, false)).toBe("dūc");
		expect(imperativeActive6(ducere, true)).toBe("dūcite");
		expect(imperativeActive6(capere, true)).toBe("capite");
		expect(infinitivePerfActive6(ducere)).toBe("dūxisse");

		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIrreg6("esse", 0, p)).join(" ")).toBe(
			"sum es est sumus estis sunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIrreg6("posse", 0, p)).join(" ")).toBe(
			"possum potes potest possumus potestis possunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIrreg6("velle", 0, p)).join(" ")).toBe(
			"volō vīs vult volumus vultis volunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIrreg6("nolle", 0, p)).join(" ")).toBe(
			"nōlō nōn vīs nōn vult nōlumus nōn vultis nōlunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIrreg6("malle", 0, p)).join(" ")).toBe(
			"mālō māvīs māvult mālumus māvultis mālunt",
		);
		expect([0, 1, 2, 3, 4, 5].map((p) => conjugateIrreg6("ire", 0, p)).join(" ")).toBe(
			"eō īs it īmus ītis eunt",
		);
		expect(conjugateIrreg6("ire", 4, 0)).toBe("ībō");
	});

	it("wires all 16 generated form tables cleanly to real lessons", () => {
		expect(Object.keys(TABLES)).toHaveLength(16);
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
		expect(new Set(STUDIO.map((s) => s.card[0])).size).toBe(40);
	});

	it("gives every aloud lesson a recite piece and no others", () => {
		for (const lesson of LESSONS) {
			const hasRecite = studioLesson(lesson.id).pieces.some(
				(p) => p.kind === "recite",
			);
			expect(hasRecite, lesson.id).toBe(Boolean(lesson.aloud));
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

	it("never starts an Explore.tune or Explore.slide already solved", () => {
		for (const s of STUDIO) {
			if (s.explore.kind === "tune")
				expect(s.explore.goal(s.explore.start), s.id).toBe(false);
			if (s.explore.kind === "slide")
				expect(s.explore.goal, s.id).toBeGreaterThan(0);
		}
	});

	it("shows a picture whenever a round prompt mentions a picture, map, board or panorama", () => {
		const visualRef = /\b(bild|karte|tafel|panorama)\b/i;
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

	it("forbids double asterisks (**) in rich()-rendered German prose", () => {
		for (const s of STUDIO) {
			const richStrings: string[] = [
				s.hook,
				s.found,
				...s.tips,
				...s.slips,
				...s.jobs,
				...s.pieces.map((p) => p.text),
				...s.rounds.flatMap((r) => [r.prompt, r.done]),
				...[s.extra, ...s.bonus].flatMap((t) => [
					t.question,
					t.explain,
					t.tip ?? "",
					t.kind === "choice" ? (t.hints ?? []).join(" ") : (t.help ?? ""),
				]),
			];
			if (s.explore.kind === "choose")
				richStrings.push(...s.explore.options.map((o) => o.say));
			for (const str of richStrings)
				expect(str, `${s.id} rich prose contains **`).not.toContain("**");
		}
	});

	it("marks clearly German strings with ~ in Latin-by-default fields", () => {
		const germanMarkers =
			/\b(der|die|das|ein|eine|einen|einer|und|oder|nicht|weil|obwohl|damit|sodass|wenn|nachdem|während|zwischen|über|gegen|durch|wurde|wird|waren|haben|hatte|Männer|Frauen|Stadt|Städte|Soldaten|Bürger|Freund|Brief|Gesetz|Gesetze|Tempel|Prädikat|Subjekt|Klammer|Wortfamilie|Sachfeld|Vorname|Sippenname|Beiname|Ackerbau|Getreide|Fährmann|Unterwelt|Rundbogen|Aquädukt|Kolosseum|Triumphbogen|Wachstafel|Papyrusrolle|Verben|Kopfverb|Schutzmacht|Ausdehnung|Mosaike|Wandfresken)\b/;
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
					for (const t of round.turns)
						for (const o of t.options) check(o.text, `${s.id} talk.option`);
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
		expect(city).toContain("Willkommen in Rom!");
		expect(city).toContain("Porta Rōmāna");
		expect(city).toContain("Capitōlium");
		expect(Object.keys(SITES)).toHaveLength(8);
	});

	it("visibly teaches the key concept of all 120 ZAM cards in the corresponding studio lesson", () => {
		const stopWords = new Set([
			"der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem",
			"einer", "und", "oder", "mit", "von", "vom", "auf", "aus", "bei", "für",
			"fur", "zur", "zum", "als", "wie", "hat", "ist", "sind", "war", "wird",
			"wurde", "werden", "nicht", "sich", "nach", "über", "uber", "durch", "auch",
			"aber", "ohne", "dass", "man", "sie", "ihr", "ihm", "ihn", "ihre",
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
