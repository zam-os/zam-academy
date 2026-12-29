import { describe, expect, it, vi } from "vitest";
import cell from "../cell.json";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import {
	completion,
	freshProgress,
	isComplete,
	loadProgress,
	type Progress,
	parseProgress,
	recordGoal,
	recordTask,
	STORAGE_KEY,
	saveProgress,
	writingKey,
} from "../src/storage/progress";
import { STUDIO } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	markSegment,
	optionsOf,
	placeCard,
	type RoundState,
	roundDone,
	solves,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import { byTime, FINDS, findCard } from "../src/studio/finds";
import { ICONS } from "../src/studio/icons";
import { plain, rich } from "../src/studio/rich";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import {
	bonusTasks,
	requiredTasks,
	rowMarks,
	starsOf,
	tasksOpen,
} from "../src/studio/stars";
import { AREAS, STONES, type TrailState, trailHtml } from "../src/studio/trail";
import type { Control, Explore, Round, TuneRound } from "../src/studio/types";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} ${i + 1}`, round })),
);

const settings = (controls: Control[]): number[][] =>
	controls.reduce<number[][]>(
		(all, control) =>
			all.flatMap((start) => control.stops.map((_, i) => [...start, i])),
		[[]],
	);
const lookOf = (
	way: { controls: Control[]; look?: (setting: number[]) => string },
	setting: number[],
): string =>
	way.look?.(setting) ??
	way.controls.map((control, i) => `${control.id}${setting[i]}`).join(" ");

function play(round: Round): RoundState[] {
	const states: RoundState[] = [startRound(round)];
	const last = () => states[states.length - 1];
	if (round.kind === "place")
		for (const card of round.cards.filter((c) => c.zone)) {
			const state = last();
			if (state.kind !== "place") throw new Error("state");
			states.push(placeCard(round, state, card.id, card.zone).state);
		}
	if (round.kind === "mark")
		round.segments.forEach((segment, i) => {
			const state = last();
			if (state.kind !== "mark") throw new Error("state");
			if (segment.target && !roundDone(round, state))
				states.push(markSegment(round, state, i).state);
		});
	if (round.kind === "mixer")
		round.lines.forEach((line, i) => {
			const state = last();
			if (state.kind !== "mixer") throw new Error("state");
			const strong = line.options.findIndex((o) => o.strong);
			states.push(chooseOption(round, state, i, strong).state);
		});
	if (round.kind === "tune")
		for (const order of round.orders) {
			const state = last();
			if (state.kind !== "tune") throw new Error("state");
			const setting = settings(round.controls).find(order.fits);
			if (!setting) throw new Error(`No setting for ${order.text}`);
			states.push(checkOrder(round, { ...state, setting }).state);
		}
	if (round.kind === "spot")
		for (const call of round.calls) {
			const state = last();
			if (state.kind !== "spot") throw new Error("state");
			states.push(tapTarget(round, state, call.target).state);
		}
	if (round.kind === "talk")
		for (const turn of round.turns) {
			const state = last();
			if (state.kind !== "talk") throw new Error("state");
			const right = turn.options.findIndex((o) => o.strong);
			states.push(answerTalk(round, state, right).state);
		}
	return states;
}

describe("workshop rounds", () => {
	it("gives every lesson of the package exactly one step-by-step form", () => {
		expect(STUDIO.map((s) => s.id).sort()).toEqual(
			LESSONS.map((l) => l.id).sort(),
		);
	});
	it.each(rounds)("$name: open at the start, reachable at the end", ({
		round,
	}) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
		for (const state of states.slice(0, -1))
			expect(roundDone(round, state)).toBe(false);
		expect(roundDone(round, states[states.length - 1])).toBe(true);
	});
	it.each(rounds)("$name: a wrong move explains itself and changes nothing", ({
		round,
	}) => {
		const start = startRound(round);
		if (round.kind === "place" && start.kind === "place")
			for (const card of round.cards)
				for (const zone of round.zones) {
					const result = placeCard(round, start, card.id, zone.id);
					const fits = round.cards.some(
						(c) => c.text === card.text && c.zone === zone.id,
					);
					expect(result.ok).toBe(fits);
					if (result.ok) continue;
					expect(result.state).toEqual(start);
					expect(result.say.length).toBeGreaterThan(10);
				}
		if (round.kind === "mark" && start.kind === "mark")
			round.segments.forEach((segment, i) => {
				const result = markSegment(round, start, i);
				expect(result.ok).toBe(segment.target);
				expect(result.say.length).toBeGreaterThan(10);
			});
		if (round.kind === "mixer" && start.kind === "mixer")
			round.lines.forEach((line, i) => {
				expect(line.options.filter((o) => o.strong)).toHaveLength(1);
				line.options.forEach((option, k) => {
					const result = chooseOption(round, start, i, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
				});
			});
		if (round.kind === "tune" && start.kind === "tune")
			round.orders.forEach((order, done) => {
				expect(order.hint.length).toBeGreaterThan(10);
				for (const setting of settings(round.controls)) {
					const now = { ...start, setting, done };
					const result = checkOrder(round, now);
					expect(result.ok).toBe(order.fits(setting));
					if (!result.ok) expect(result.state).toEqual(now);
				}
			});
		if (round.kind === "spot" && start.kind === "spot")
			for (const target of round.targets) {
				const result = tapTarget(round, start, target.id);
				expect(result.ok).toBe(target.id === round.calls[0].target);
				if (!result.ok) expect(result.state).toEqual(start);
			}
		if (round.kind === "talk")
			round.turns.forEach((turn, said) => {
				const now = { kind: "talk" as const, said };
				expect(turn.options.filter((o) => o.strong)).toHaveLength(1);
				turn.options.forEach((option, k) => {
					const result = answerTalk(round, now, k);
					expect(result.ok).toBe(option.strong);
					expect(result.say.length).toBeGreaterThan(10);
					if (!result.ok) expect(result.state).toEqual(now);
				});
			});
	});
	it("fills every place and never needs more finds than there are", () => {
		for (const { round } of rounds) {
			if (round.kind === "place")
				expect(
					round.zones.filter((z) => !round.cards.some((c) => c.zone === z.id)),
				).toEqual([]);
			if (round.kind === "spot")
				for (const call of round.calls) {
					expect(round.targets.map((t) => t.id)).toContain(call.target);
					expect(call.hint.length).toBeGreaterThan(10);
				}
			if (round.kind === "mark")
				expect(
					round.segments.filter((s) => s.target).length,
				).toBeGreaterThanOrEqual(round.need);
		}
	});
	it("varies round kinds in every lesson (never three of the same kind)", () => {
		for (const s of STUDIO) {
			expect(s.rounds).toHaveLength(3);
			expect(new Set(s.rounds.map((r) => r.kind)).size, s.id).toBeGreaterThanOrEqual(
				2,
			);
		}
	});
});

describe("practice tasks", () => {
	const tasks = STUDIO.flatMap((s) =>
		(["required", "bonus"] as const).map((part) => ({
			id: s.id,
			part,
			list: (part === "bonus" ? bonusTasks : requiredTasks)(lessonOf(s.id)),
		})),
	);
	it.each(tasks)("$id, $part: accepts only the right answer", ({
		id,
		list,
	}) => {
		for (const task of list) {
			if (task.kind === "choice") {
				expect(solves(task, task.answer)).toBe(true);
				for (const wrong of task.wrong) expect(solves(task, wrong)).toBe(false);
				const options = optionsOf(id + task.id, task.answer, task.wrong);
				expect(new Set(options).size).toBe(task.wrong.length + 1);
				if (task.hints) expect(task.hints).toHaveLength(task.wrong.length);
			} else if (task.kind === "type") {
				for (const answer of task.answers)
					expect(solves(task, ` ${answer.toUpperCase()}. `)).toBe(true);
				for (const wrong of ["", "xyz", "0"])
					expect(solves(task, wrong)).toBe(false);
			} else if (task.kind === "tap") {
				expect(solves(task, task.answers)).toBe(true);
				task.segments.forEach((_, i) => {
					expect(solves(task, [i])).toBe(
						task.answers.length === 1 && task.answers[0] === i,
					);
				});
				expect(solves(task, task.segments.map((_, i) => i))).toBe(false);
			}
		}
	});
	it("does not always put the right answer first", () => {
		const first = tasks.flatMap(({ id, list }) =>
			list.flatMap((t) =>
				t.kind === "choice"
					? [optionsOf(id + t.id, t.answer, t.wrong)[0] === t.answer]
					: [],
			),
		);
		expect(first).toContain(true);
		expect(first).toContain(false);
	});
});

describe("text on the page", () => {
	it("keeps a number and what belongs to it on one line", () => {
		expect(rich("spart *25 Min.* je Weg")).toBe(
			'spart <b class="term">25\u00a0Min.</b> je Weg',
		);
		expect(rich("35 Min. Bus")).toBe("35\u00a0Min. Bus");
		expect(plain("*1517* bis 1648")).toBe("1517 bis 1648");
	});
});

describe("pictures", () => {
	const drawn = STUDIO;
	const looksOf = (way: Explore): string[] => {
		if (way.kind === "beats")
			return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
		if (way.kind === "choose")
			return ["0", ...way.options.map((o, i) => o.look ?? `${i + 1}`)];
		if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
		if (way.kind === "tune")
			return [
				...new Set(settings(way.controls).map((setting) => lookOf(way, setting))),
			];
		return way.spots.map((_, i) =>
			["0", ...way.spots.slice(0, i + 1).map((s) => s.id)].join(" "),
		);
	};
	const partsOf = (art: string): string[] =>
		[...art.matchAll(/data-(?:when|at)="([^"]*)"/g)].flatMap((m) =>
			m[1]
				.split(" ")
				.flatMap((entry) => entry.split(":")[0].split("+"))
				.map((part) => part.replace("!", "")),
		);
	it("draws an own one for every lesson", () => {
		expect(new Set(drawn.map((s) => s.picture.art)).size).toBe(drawn.length);
		expect(new Set(drawn.map((s) => s.picture.label)).size).toBe(drawn.length);
	});
	it.each(drawn)("$id: every part belongs to a look that can appear", ({
		picture,
		explore,
		finalLook,
		pieces,
		rounds,
	}) => {
		const looks = looksOf(explore);
		const spots = rounds.flatMap((r) => (r.kind === "spot" ? [r] : []));
		const own = spots.filter((r) => !r.picture);
		const tunes = rounds.flatMap((r) => (r.kind === "tune" ? [r] : []));
		const every = (r: TuneRound) =>
			settings(r.controls).map((setting) => lookOf(r, setting));
		const used = [
			finalLook,
			...pieces.map((p) => (p.picture ? undefined : p.look)),
			...rounds.flatMap((r) =>
				r.kind === "mixer" && !r.picture ? (r.looks ?? []) : [],
			),
			...own.map((r) => r.look),
			...tunes.filter((r) => !r.picture).flatMap(every),
		].filter((look): look is string => look !== undefined);
		expect(finalLook).toBeTruthy();
		const known = new Set(
			[
				...looks,
				...used,
				...own.flatMap((r) => r.targets.map((t) => t.id)),
			].flatMap((look) => look.split(" ")),
		);
		for (const other of STUDIO)
			for (const p of other.pieces)
				if (p.picture === picture)
					for (const part of (p.look ?? "0").split(" ")) known.add(part);
		for (const r of STUDIO.flatMap((other) => other.rounds))
			if ((r.kind === "place" || r.kind === "mark") && r.picture === picture)
				for (const part of (r.look ?? "0").split(" ")) known.add(part);
		const parts = partsOf(picture.art).filter((part) => !/^\d$/.test(part));
		expect(parts.filter((part) => !known.has(part))).toEqual([]);
		const seen = looks.map((look) => pictureHtml(picture, look));
		const reachable = new Set(looks.flatMap((look) => look.split(" ")));
		for (const look of used)
			if (!look.split(" ").every((part) => reachable.has(part)))
				expect(seen).not.toContain(pictureHtml(picture, look));
		expect(new Set(seen).size).toBe(looks.length);
	});
	it("shows the map or picture that a round tells the child to read", () => {
		const names =
			/(^|[^\p{L}])(Karte|Schaubild|Bild|Balkenbild|Zeichnung|Plan|Foto)(?!\p{L})/u;
		const blind = STUDIO.flatMap(({ id, rounds }) =>
			rounds.flatMap((r, i) => {
				if (r.kind !== "place" && r.kind !== "mark") return [];
				const words = [
					r.title,
					r.prompt,
					...(r.kind === "place" ? r.zones.map((z) => z.label) : []),
				];
				const shown = Boolean(r.picture);
				return names.test(words.join(" ")) && !shown
					? [`${id}, round ${i + 1}`]
					: [];
			}),
		);
		expect(blind).toEqual([]);
	});
	const drawings: { id: string; picture: Picture }[] = drawn.flatMap((s) => [
		{ id: s.id, picture: s.picture },
		...s.rounds.flatMap((r, i) =>
			r.kind !== "talk" && r.picture
				? [{ id: `${s.id}, round ${i + 1}`, picture: r.picture }]
				: [],
		),
		...s.pieces.flatMap((p) =>
			p.picture ? [{ id: `${s.id}, ${p.title}`, picture: p.picture }] : [],
		),
		...[...s.practice, ...s.bonus].flatMap((t) =>
			t.picture ? [{ id: `${s.id}, ${t.id}`, picture: t.picture }] : [],
		),
	]);
	it("keeps every word card inside its picture", () => {
		const cards =
			/translate\((\S+) (\S+)\)"><rect x="(\S+)" y="-29" width="(\S+)" height="58"[^>]*\/><text[^>]*>([^<]*)/g;
		let count = 0;
		for (const { id, picture } of drawings)
			for (const [, x, y, left, width, word] of picture.art.matchAll(cards)) {
				count++;
				const from = Number(x) + Number(left);
				expect(from, `${id}: ${word}`).toBeGreaterThan(2);
				expect(from + Number(width), `${id}: ${word}`).toBeLessThan(798);
				expect(Number(y), `${id}: ${word}`).toBeGreaterThanOrEqual(33);
				expect(Number(y), `${id}: ${word}`).toBeLessThanOrEqual(367);
			}
		expect(count).toBeGreaterThan(40);
	});
	it("letters its drawings large enough for a small phone", () => {
		for (const { id, picture } of drawings)
			for (const [, size] of picture.art.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(size), id).toBeGreaterThanOrEqual(35);
	});
	it.each(drawings)("$id: a well-formed drawing without broken numbers", ({
		picture,
	}) => {
		const { art, label } = picture;
		expect(art).not.toMatch(/NaN|undefined|\bnull\b|\[object/);
		expect(label).not.toMatch(/[<>"]/);
		const open: string[] = [];
		for (const [, close, tag, self] of art.matchAll(
			/<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
		)) {
			if (close) expect(open.pop()).toBe(tag);
			else if (!self) open.push(tag);
		}
		expect(open).toEqual([]);
	});
	it.each(drawn)(
		"$id: the first step can be finished and every place reached",
		({ explore, rounds }) => {
			if (explore.kind === "beats")
				expect(explore.captions).toHaveLength(explore.calls.length + 1);
			if (explore.kind === "choose")
				expect(explore.options.length).toBeGreaterThanOrEqual(2);
			if (explore.kind === "slide") {
				expect(explore.goal).toBeGreaterThan(0);
				expect(explore.goal).toBeLessThan(explore.stops.length);
			}
			const targets = rounds.flatMap((r) =>
				r.kind === "spot" ? r.targets : [],
			);
			for (const spot of explore.kind === "finds"
				? [...explore.spots, ...targets]
				: targets) {
				const r = spot.r ?? 52;
				expect(spot.x - (spot.w ?? r)).toBeGreaterThanOrEqual(-12);
				expect(spot.x + (spot.w ?? r)).toBeLessThanOrEqual(812);
				expect(spot.y - r).toBeGreaterThanOrEqual(-12);
				expect(spot.y + r).toBeLessThanOrEqual(412);
			}
			if (explore.kind === "tune") {
				expect(explore.goal(explore.start)).toBe(false);
				expect(settings(explore.controls).some(explore.goal)).toBe(true);
				for (const setting of settings(explore.controls))
					expect(explore.read(setting)).not.toMatch(/undefined|NaN/);
			}
		},
	);
});

describe("text rules & ZAM card visibility", () => {
	const strings = (value: unknown, key = ""): string[] =>
		key === "art" || key === "answers"
			? []
			: typeof value === "string"
				? [value]
				: value && typeof value === "object"
					? Object.entries(value).flatMap(([k, v]) => strings(v, k))
					: [];
	const LATER_GRADE_RE =
		/Industrialisierung|Erster Weltkrieg|Weimarer Republik|Nationalsozialismus|Kalter Krieg/i;

	it("writes numbers with a decimal comma, avoids ASCII minus, ** and Grade 7+ topics", () => {
		for (const s of STUDIO)
			for (const text of [
				...strings(s),
				...[...s.picture.art.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]),
			]) {
				expect(text, s.id).not.toMatch(/\d\.\d/);
				expect(text, s.id).not.toMatch(/\*\*/);
				expect(text, s.id).not.toMatch(/(?<![A-Za-z0-9ÄÖÜäöüß–−-])-\d/);
				expect(text, s.id).not.toMatch(LATER_GRADE_RE);
				expect(text, s.id).not.toMatch(/[<>]|undefined|NaN/);
			}
	});
	it("marks terms in pairs", () => {
		for (const text of strings(STUDIO))
			expect((text.match(/\*/g) ?? []).length % 2).toBe(0);
	});
	it("keeps the words before the first action short", () => {
		for (const s of STUDIO)
			expect(s.hook.split(/\s+/).length, s.id).toBeLessThanOrEqual(22);
	});
	it("asks in at least two ways among the required tasks", () => {
		for (const lesson of LESSONS)
			expect(
				new Set(requiredTasks(lesson).map((task) => task.kind)).size,
				lesson.id,
			).toBeGreaterThan(1);
	});
	it("keeps every explanation compact", () => {
		for (const s of STUDIO)
			for (const piece of s.pieces)
				expect(piece.text.split(/\s+/).length, `${s.id} / ${piece.title}`).toBeLessThanOrEqual(52);
	});
	it("visibly teaches the key terms of every ZAM card inside the studio steps", () => {
		const stop = new Set(
			"aber als auch auf aus bei beim bis dann das dass dem den denn der deren des die diese dieser dieses durch ein eine einem einen einer eines für gegen haben hat immer ist jeder jedes kann können mehr mit nicht noch nur oder sehr sein seine seinen sind über und unter viel viele von vor war waren was weil wer werden wie wird zum zur zwischen".split(
				" ",
			),
		);
		for (const atom of cell.atoms) {
			const lesson = lessonOf(atom.slug);
			const studio = STUDIO.find((s) => s.id === atom.slug)!;
			const visible = [
				studio.hook,
				studio.found,
				...strings(studio.explore),
				...strings(studio.pieces),
				...strings(studio.rounds),
				...strings(studio.practice),
				lesson.takeaway,
				lesson.quiz.question,
				lesson.quiz.answer,
				lesson.quiz.explanation,
			]
				.join(" ")
				.toLowerCase();
			for (const item of atom.practice_items) {
				const answer =
					item.tier === "tier1_fast"
						? item.concept
						: `${item.concept} ${item.sample_solution ?? ""}`;
				const words = [
					...new Set(
						answer
							.toLowerCase()
							.split(/[^a-zäöüß0-9]+/)
							.filter((w) => /^\d{2,}$/.test(w) || (w.length >= 3 && !stop.has(w))),
					),
				];
				const hits = words.filter((w) => visible.includes(w.slice(0, Math.min(6, w.length))));
				expect(
					hits.length / Math.max(1, words.length),
					`ZAM card ${item.slug} missing visible coverage: ${words.filter((w) => !visible.includes(w.slice(0, 6))).join(", ")}`,
				).toBeGreaterThanOrEqual(0.5);
			}
		}
	});
});

function solve(
	progress: Progress,
	lesson: Lesson,
	part: "required" | "bonus",
): void {
	const [tasks, group] =
		part === "bonus"
			? ([bonusTasks(lesson), "bonus"] as const)
			: ([requiredTasks(lesson), "1"] as const);
	for (const task of tasks) recordTask(progress, lesson.id, group, task.id);
}
const reachGoals = (progress: Progress, id: string): void => {
	for (const goal of [1, 2, 3]) recordGoal(progress, id, goal);
};
describe("stars and stored progress", () => {
	const story = lessonOf("europa");

	it("gives stars only for solved tasks", () => {
		const progress = freshProgress();
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		for (const goal of [1, 2]) recordGoal(progress, story.id, goal);
		expect(starsOf(progress, story)).toEqual([false, false, false]);
		recordGoal(progress, story.id, 3);
		expect(starsOf(progress, story)).toEqual([true, false, false]);
		expect(isComplete(progress, story.id)).toBe(false);
		solve(progress, story, "required");
		expect(starsOf(progress, story)).toEqual([true, true, false]);
		expect(isComplete(progress, story.id)).toBe(true);
		solve(progress, story, "bonus");
		expect(starsOf(progress, story)).toEqual([true, true, true]);
	});

	const formerProgress = (marks: {
		quiz?: string[];
		workshop?: string[];
		texts?: string[];
	}): Progress => {
		const { quiz = [], workshop = [], texts = [] } = marks;
		return parseProgress(
			JSON.stringify({
				resetAt: 0,
				activeLessonId: LESSONS[3].id,
				level: 2,
				quizDone: quiz,
				workshopDone: workshop,
				writingDone: texts,
				drafts: Object.fromEntries(
					texts.map((key) => [key, "In Lissabon setzen Fähren über die Tejomündung über."]),
				),
			}),
		);
	};

	it("keeps every mark and text of version 0.2", () => {
		const ids = LESSONS.map((l) => l.id);
		const texts = ids.flatMap((id) => [writingKey(id, 1), writingKey(id, 2)]);
		const progress = formerProgress({ quiz: ids, workshop: ids, texts });
		expect(progress).not.toHaveProperty("level");
		expect(progress.quizDone).toEqual(ids);
		expect(progress.workshopDone).toEqual(ids);
		expect(progress.writingDone).toEqual(texts);
		expect(Object.keys(progress.drafts)).toEqual(texts);
		expect(progress.earlier).toEqual(ids);
		expect(progress.activeLessonId).toBe(LESSONS[3].id);
		for (const lesson of LESSONS) {
			expect(isComplete(progress, lesson.id)).toBe(true);
			expect(starsOf(progress, lesson)).toEqual([true, true, false]);
			expect(rowMarks(progress, lesson)).toEqual([
				true,
				true,
				true,
				true,
				false,
				false,
			]);
		}
		expect(completion(progress)).toEqual({
			completed: 19,
			total: 19,
			percent: 100,
		});
		expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
	});

	it("finishes no lesson that version 0.2 called open", () => {
		for (const { id } of LESSONS)
			for (const marks of [
				{ quiz: [id], workshop: [id] },
				{ quiz: [id], workshop: [id], texts: [writingKey(id, 2)] },
				{ quiz: [id], texts: [writingKey(id, 1)] },
				{ workshop: [id], texts: [writingKey(id, 1)] },
			]) {
				const progress = formerProgress(marks);
				expect(progress.earlier).toEqual([]);
				expect(isComplete(progress, id)).toBe(false);
				expect(starsOf(progress, lessonOf(id))).toEqual([
					Boolean(marks.workshop),
					false,
					false,
				]);
				expect(tasksOpen(progress, lessonOf(id))).toBe(marks.quiz ? 3 : 4);
			}
	});

	it("does not take a new lesson with quick check, workshop and text for an old one", () => {
		const progress = freshProgress();
		const key = writingKey(story.id, 1);
		progress.quizDone.push(story.id);
		progress.drafts[key] = "In Lissabon setzen Fähren über die Tejomündung über.";
		progress.writingDone.push(key);
		reachGoals(progress, story.id);
		const again = parseProgress(JSON.stringify(progress));
		expect(again.earlier).toEqual([]);
		expect(isComplete(again, story.id)).toBe(false);
	});

	it("needs the third task from a child who starts now", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			for (const task of requiredTasks(lesson).slice(0, 3))
				recordTask(progress, lesson.id, "1", task.id);
			const again = parseProgress(JSON.stringify(progress));
			for (const state of [progress, again]) {
				expect(tasksOpen(state, lesson)).toBe(1);
				expect(rowMarks(state, lesson).slice(0, 4)).toEqual([
					true,
					true,
					true,
					false,
				]);
				expect(isComplete(state, lesson.id)).toBe(false);
			}
		}
	});

	it("never finishes a lesson through the bonus", () => {
		for (const lesson of LESSONS) {
			const progress = freshProgress();
			reachGoals(progress, lesson.id);
			solve(progress, lesson, "bonus");
			expect(starsOf(progress, lesson)).toEqual([true, false, true]);
			expect(tasksOpen(progress, lesson)).toBe(4);
			expect(isComplete(progress, lesson.id)).toBe(false);
		}
	});

	it("drops unknown goals and tasks from a damaged state", () => {
		const { id } = story;
		const progress = parseProgress(
			JSON.stringify({
				goals: [`${id}:1`, `${id}:1`, `${id}:4`, "x:1", 7],
				solved: [`${id}:1:p1`, `${id}:bonus:b1`, `${id}:2:t1`, "nope:1:a"],
			}),
		);
		expect(progress.goals).toEqual([`${id}:1`]);
		expect(progress.solved).toEqual([`${id}:1:p1`, `${id}:bonus:b1`]);
	});

	it("merges goals and tasks from two open tabs", async () => {
		const stored = new Map<string, string>();
		vi.stubGlobal("localStorage", {
			getItem: (key: string) => stored.get(key) ?? null,
			setItem: (key: string, value: string) => void stored.set(key, value),
		});
		const one = loadProgress();
		const two = loadProgress();
		const start = freshProgress();
		recordGoal(one, story.id, 1);
		await saveProgress(one, start);
		recordGoal(two, story.id, 2);
		recordTask(two, story.id, "bonus", "b1");
		await saveProgress(two, start);
		const merged = parseProgress(stored.get(STORAGE_KEY) ?? null);
		expect([...merged.goals].sort()).toEqual([`${story.id}:1`, `${story.id}:2`]);
		expect(merged.solved).toEqual([`${story.id}:bonus:b1`]);
		vi.unstubAllGlobals();
	});
});

describe("the journey map of Grade 6 GPG", () => {
	const page = (done: string[], more: Partial<TrailState> = {}) =>
		trailHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => done.includes(id),
			begun: done.length > 0,
			stars: () => "",
			next: LESSONS[0],
			open: String(STAGES[0].lb),
			notice: "",
			...more,
		});
	const count = (html: string, part: string) => html.split(part).length - 1;

	it("has one stone for every lesson, each in its band and apart from the others", () => {
		expect(STONES).toHaveLength(LESSONS.length);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = STONES[i];
			const { from, to } = AREAS[lesson.lb];
			expect(y - 18).toBeGreaterThanOrEqual(from);
			expect(y + 18).toBeLessThanOrEqual(to);
			expect(x).toBeGreaterThanOrEqual(24);
			expect(x).toBeLessThanOrEqual(396);
			for (const [ox, oy] of STONES.slice(0, i))
				expect(Math.hypot(x - ox, y - oy)).toBeGreaterThan(44);
		});
	});
	it("orders the four learning areas from top to bottom", () => {
		const top = [1, 2, 3, 4].map((lb) => AREAS[lb].from);
		expect(top).toEqual([...top].sort((a, b) => a - b));
	});
	it("lists every lesson once and opens one learning area", () => {
		const html = page([]);
		for (const lesson of LESSONS)
			expect(
				count(html, `class="lesson-link " data-lesson="${lesson.id}"`),
			).toBe(1);
		expect(count(html, '<section class="stage"')).toBe(STAGES.length);
		expect(count(html, "hidden>")).toBe(STAGES.length - 1);
	});
	it("introduces Samira and Toni once and then says where to go on", () => {
		const first = page([]);
		expect(first).toContain("Ich bin Samira");
		expect(first).toContain("ich bin Toni");
		expect(first).toContain("Los geht’s");
		const later = page([LESSONS[0].id], { next: LESSONS[1] });
		expect(later).not.toContain("Ich bin Samira");
		expect(later).toContain("Weiter");
	});
	it("places one find onto the chronological strip for every finished lesson", () => {
		expect(count(page([]), 'class="find-card"')).toBe(0);
		const html = page(LESSONS.map((l) => l.id), { next: undefined });
		expect(count(html, 'class="find-card"')).toBe(LESSONS.length);
		expect(html).not.toMatch(/NaN|undefined/);
		expect(html).toContain("Alle 19 Fundstücke sind da!");
		const sorted = [...LESSONS].sort(byTime);
		expect(sorted[0].id).toBe("alltag");
		expect(FINDS[sorted[sorted.length - 1].id].year).toBe(2026);
	});
	it("shows the new find on arrival and says when a learning area is complete", () => {
		const own = LESSONS.filter((l) => l.lb === 1);
		const one = page([own[0].id], { arrival: own[0], next: own[1] });
		expect(one).toContain(`Gefunden: ${FINDS[own[0].id].name}!`);
		const last = own[own.length - 1];
		expect(page(own.map((l) => l.id), { arrival: last })).toContain(
			"alles gefunden!",
		);
	});
	it("gives every lesson an own find with a drawing and a short line", () => {
		expect(new Set(Object.values(FINDS).map((f) => f.name)).size).toBe(
			LESSONS.length,
		);
		expect(new Set(Object.values(ICONS)).size).toBe(LESSONS.length);
		expect(Object.keys(ICONS).sort()).toEqual(LESSONS.map((l) => l.id).sort());
		for (const studio of STUDIO) {
			const html = findCard(lessonOf(studio.id), studio);
			expect(html).toContain(FINDS[studio.id].name);
			expect(html).toContain(FINDS[studio.id].time);
			expect(html).toMatch(/<svg[^>]*role="img"/);
			expect(html).not.toMatch(/NaN|undefined/);
			expect(studio.note.split(/\s+/).length, studio.id).toBeLessThanOrEqual(16);
			expect(studio.topic.split(/\s+/).length, studio.id).toBeLessThanOrEqual(12);
		}
	});
});
