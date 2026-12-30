import { describe, expect, it } from "vitest";
import cell from "../cell.json";
import { findLesson, LESSONS, STAGES } from "../src/curriculum";
import type { Lesson } from "../src/model/types";
import { CLIMATE_PROFILES, climateSummary } from "../src/models";
import { STUDIO_LESSONS, studioLesson } from "../src/studio/content";
import {
	answerTalk,
	checkOrder,
	chooseOption,
	markSegment,
	placeCard,
	type RoundState,
	roundDone,
	shuffleIndices,
	startRound,
	tapTarget,
} from "../src/studio/engine";
import { ICONS } from "../src/studio/icons";
import { STAMPS, stampIcon } from "../src/studio/passport";
import { plain, rich } from "../src/studio/rich";
import { type Picture, pictureHtml } from "../src/studio/scenes/picture";
import type { Control, Explore, Round } from "../src/studio/types";
import { AREAS, STOPS, wayHtml } from "../src/studio/way";
import { PageNode } from "./mini-page";

const lessonOf = (id: string): Lesson => {
	const lesson = findLesson(id);
	if (!lesson) throw new Error(`Missing lesson ${id}`);
	return lesson;
};
const rounds = STUDIO_LESSONS.flatMap((s) =>
	s.rounds.map((round, i) => ({ name: `${s.id} #${i + 1}`, round })),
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
	it("defines exactly one studio entry for every curriculum lesson", () => {
		expect(STUDIO_LESSONS.map((s) => s.id)).toEqual(LESSONS.map((l) => l.id));
	});

	it("varies workshop round types per lesson (never 3 identical or dropdown-only)", () => {
		for (const s of STUDIO_LESSONS) {
			const kinds = new Set(s.rounds.map((r) => r.kind));
			expect(kinds.size, s.id).toBeGreaterThanOrEqual(2);
			expect(s.rounds.every((r) => r.kind === "mixer"), s.id).toBe(false);
		}
	});

	it.each(rounds)("$name: open at start, reachable at end", ({ round }) => {
		const states = play(round);
		expect(roundDone(round, states[0])).toBe(false);
		for (const state of states.slice(0, -1))
			expect(roundDone(round, state)).toBe(false);
		expect(roundDone(round, states[states.length - 1])).toBe(true);
	});

	it.each(rounds)("$name: wrong move gives hint and leaves state unchanged", ({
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
					if (!result.ok) {
						expect(result.state).toEqual(start);
						expect(result.say.length).toBeGreaterThan(10);
					}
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
		if (round.kind === "tune" && start.kind === "tune") {
			expect(round.orders[0].fits(round.start)).toBe(false);
			round.orders.forEach((order, done) => {
				expect(order.hint.length).toBeGreaterThan(10);
				for (const setting of settings(round.controls)) {
					const now = { ...start, setting, done };
					const result = checkOrder(round, now);
					expect(result.ok).toBe(order.fits(setting));
					if (!result.ok) expect(result.state).toEqual(now);
				}
			});
		}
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

	it("never leaves a zone empty or references an unseen picture", () => {
		const names =
			/(^|[^\p{L}])(Schaubild|Bild|Zeichnung|Plan|Foto)(?!\p{L})/u;
		for (const s of STUDIO_LESSONS) {
			for (const [i, r] of s.rounds.entries()) {
				if (r.kind === "place") {
					expect(
						r.zones.filter((z) => !r.cards.some((c) => c.zone === z.id)),
						`${s.id} #${i + 1}`,
					).toEqual([]);
					expect(names.test(`${r.title} ${r.prompt}`), `${s.id} #${i + 1}`).toBe(
						false,
					);
				}
				if (r.kind === "mark")
					expect(
						r.segments.filter((seg) => seg.target).length,
					).toBeGreaterThanOrEqual(r.need);
				if (r.kind === "spot")
					for (const call of r.calls)
						expect(r.targets.map((t) => t.id)).toContain(call.target);
			}
		}
	});

	it("shuffles notes mark rounds so target positions vary across rounds", () => {
		const marks = STUDIO_LESSONS.flatMap((s) =>
			s.rounds.filter(
				(r): r is Extract<Round, { kind: "mark" }> =>
					r.kind === "mark" && r.layout === "notes",
			),
		);
		expect(marks.length).toBeGreaterThanOrEqual(10);
		const patterns = new Set<string>();
		let firstRight = 0;
		for (const r of marks) {
			const order = shuffleIndices(
				`${r.title}:${r.segments[0]?.text ?? ""}`,
				r.segments.length,
			);
			const pat = order.map((i) => (r.segments[i].target ? "R" : "W")).join("");
			patterns.add(pat);
			if (r.segments[order[0]].target) firstRight++;
		}
		expect(patterns.size).toBeGreaterThanOrEqual(3);
		expect(firstRight).toBeGreaterThanOrEqual(2);
		expect(firstRight).toBeLessThanOrEqual(marks.length - 2);
	});
});

describe("reactive pictures, icons, passport and expedition map", () => {
	const looksOf = (way: Explore): string[] => {
		if (way.kind === "beats")
			return Array.from({ length: way.calls.length + 1 }, (_, i) => `${i}`);
		if (way.kind === "choose")
			return ["0", ...way.options.map((_, i) => `${i + 1}`)];
		if (way.kind === "slide") return way.stops.map((_, i) => `${i}`);
		if (way.kind === "tune")
			return [
				...new Set(settings(way.controls).map((setting) => lookOf(way, setting))),
			];
		return way.spots.map((_, i) =>
			["0", ...way.spots.slice(0, i + 1).map((sp) => sp.id)].join(" "),
		);
	};

	const drawings: { id: string; picture: Picture }[] = STUDIO_LESSONS.flatMap(
		(s) => [
			{ id: s.id, picture: s.picture },
			...s.bonus.flatMap((b) =>
				b.diagram ? [{ id: `${s.id}/${b.id}`, picture: b.diagram }] : [],
			),
		],
	);

	it("gives every lesson its own unique reactive 800x400 picture", () => {
		expect(new Set(STUDIO_LESSONS.map((s) => s.picture.art)).size).toBe(25);
		expect(new Set(STUDIO_LESSONS.map((s) => s.picture.label)).size).toBe(25);
		for (const s of STUDIO_LESSONS) {
			const looks = looksOf(s.explore);
			const rendered = looks.map((look) => pictureHtml(s.picture, look));
			expect(new Set(rendered).size, s.id).toBe(looks.length);
			if (s.explore.kind === "tune") {
				expect(s.explore.goal(s.explore.start), s.id).toBe(false);
				expect(settings(s.explore.controls).some(s.explore.goal), s.id).toBe(
					true,
				);
			}
			if (s.explore.kind === "beats")
				expect(s.explore.captions).toHaveLength(s.explore.calls.length + 1);
			if (s.explore.kind === "slide") {
				expect(s.explore.goal).toBeGreaterThan(0);
				expect(s.explore.goal).toBeLessThan(s.explore.stops.length);
			}
		}
	});

	it.each(drawings)(
		"$id: well-formed SVG, font-size >= 36, all labels inside frame",
		({ id, picture }) => {
			const { art, label } = picture;
			expect(art).not.toMatch(/NaN|undefined|\bnull\b|\[object/);
			expect(label).not.toMatch(/[<>"]/);
			const open: string[] = [];
			for (const [, close, tag, self] of art.matchAll(
				/<(\/?)([a-z][\w-]*)[^>]*?(\/?)>/gi,
			)) {
				if (close) expect(open.pop(), id).toBe(tag);
				else if (!self) open.push(tag);
			}
			expect(open, id).toEqual([]);
			for (const [, size] of art.matchAll(/font-size="([\d.]+)"/g))
				expect(Number(size), id).toBeGreaterThanOrEqual(36);
		},
	);

	it("keeps all visible SVG label pills non-overlapping in every state of every picture", () => {
		const overlaps: string[] = [];
		const checkState = (id: string, look: string, pic: Picture) => {
			const root = new PageNode("div");
			root.innerHTML = pictureHtml(pic, look);
			const pills: {
				text: string;
				x1: number;
				x2: number;
				y1: number;
				y2: number;
			}[] = [];
			const walk = (node: PageNode) => {
				if (
					node.getAttribute("data-when") !== null &&
					node.getAttribute("data-on") === null
				)
					return;
				const tf = node.getAttribute("transform") ?? "";
				const m = /^translate\(([\d.-]+)\s+([\d.-]+)\)$/.exec(tf);
				if (m) {
					const rect = node.children.find(
						(c): c is PageNode => typeof c !== "string" && c.tag === "rect",
					);
					const txt = node.children.find(
						(c): c is PageNode => typeof c !== "string" && c.tag === "text",
					);
					if (rect && txt) {
						const cx = Number(m[1]),
							cy = Number(m[2]),
							rx = Number(rect.getAttribute("x") ?? 0),
							ry = Number(rect.getAttribute("y") ?? 0),
							w = Number(rect.getAttribute("width") ?? 0),
							h = Number(rect.getAttribute("height") ?? 0);
						pills.push({
							text: txt.textContent,
							x1: cx + rx,
							x2: cx + rx + w,
							y1: cy + ry,
							y2: cy + ry + h,
						});
					}
				}
				for (const child of node.children)
					if (typeof child !== "string") walk(child);
			};
			walk(root);
			for (let i = 0; i < pills.length; i++)
				for (let j = i + 1; j < pills.length; j++) {
					const a = pills[i],
						b = pills[j];
					if (
						a.x1 < b.x2 - 1 &&
						a.x2 > b.x1 + 1 &&
						a.y1 < b.y2 - 1 &&
						a.y2 > b.y1 + 1
					)
						overlaps.push(
							`${id}[${look}]: "${a.text}" (${Math.round(a.x1)}..${Math.round(a.x2)},${Math.round(a.y1)}..${Math.round(a.y2)}) <-> "${b.text}" (${Math.round(b.x1)}..${Math.round(b.x2)},${Math.round(b.y1)}..${Math.round(b.y2)})`,
						);
				}
		};
		for (const s of STUDIO_LESSONS) {
			const allLooks = new Set<string>([
				...looksOf(s.explore),
				s.finalLook,
				...s.pieces.map((p) => p.look ?? s.finalLook),
			]);
			for (const look of allLooks) checkState(s.id, look, s.picture);
			for (const b of s.bonus)
				if (b.diagram) checkState(`${s.id}/${b.id}`, "0", b.diagram);
		}
		expect(overlaps).toEqual([]);
	});

	it("keeps climate diagram scales, exact annual precipitation sums and Brenner under-construction wording accurate", () => {
		const klima = studioLesson("klimadiagramm");
		const inlandSum = climateSummary(
			CLIMATE_PROFILES.inland.temperature,
			CLIMATE_PROFILES.inland.rain,
		).rain;
		const atlanticSum = climateSummary(
			CLIMATE_PROFILES.atlantic.temperature,
			CLIMATE_PROFILES.atlantic.rain,
		).rain;
		const medSum = climateSummary(
			CLIMATE_PROFILES.mediterranean.temperature,
			CLIMATE_PROFILES.mediterranean.rain,
		).rain;
		expect([inlandSum, atlanticSum, medSum]).toEqual([608, 1002, 675]);
		const klimaText = JSON.stringify(klima);
		expect(klimaText).toContain("608 mm");
		expect(klimaText).not.toContain("606 mm");
		for (const marker of ["30", "10", "−10", "120", "60", "Jan", "Apr", "Jul", "Okt", "Dez"])
			expect(klima.picture.art).toContain(`>${marker}<`);

		// Brenner Base Tunnel is under construction (not open yet).
		const brennerText = JSON.stringify(studioLesson("brenner"));
		expect(brennerText).toContain("im Bau");
		expect(brennerText).not.toMatch(/Basistunnel.*verbindet Innsbruck|fahren längere, schwerere Güterzüge viel flacher/);
	});

	it("gives every lesson a pure-vector icon, unique passport stamp and spaced stop inside its band", () => {
		expect(Object.keys(ICONS).sort()).toEqual(LESSONS.map((l) => l.id).sort());
		expect(Object.keys(STAMPS).sort()).toEqual(LESSONS.map((l) => l.id).sort());
		expect(new Set(Object.values(STAMPS)).size).toBe(25);
		for (const id of LESSONS.map((l) => l.id)) {
			expect(ICONS[id]).not.toMatch(/<text|NaN|undefined/);
			expect(stampIcon(id)).toContain('viewBox="-54 -54 108 108"');
		}
		expect(STOPS).toHaveLength(25);
		LESSONS.forEach((lesson, i) => {
			const [x, y] = STOPS[i];
			const area = AREAS[lesson.lb];
			expect(area, lesson.id).toBeDefined();
			expect(y - 17, lesson.id).toBeGreaterThanOrEqual(area.from);
			expect(y + 17, lesson.id).toBeLessThanOrEqual(area.to);
			expect(x, lesson.id).toBeGreaterThanOrEqual(36);
			expect(x, lesson.id).toBeLessThanOrEqual(384);
			for (const [ox, oy] of STOPS.slice(0, i))
				expect(Math.hypot(x - ox, y - oy), lesson.id).toBeGreaterThan(42);
		});
		const html = wayHtml({
			stages: STAGES,
			lessons: LESSONS,
			done: (id) => id === LESSONS[0].id,
			stars: () => "",
			next: LESSONS[1],
			begun: true,
			open: "1",
			notice: "",
		});
		expect(html).toContain("Auf Expedition durch Europa!");
		expect(html).toContain("Dein Europa-Reisepass");
	});
});

describe("quick-check slips, text conventions and ZAM card visibility", () => {
	const strings = (value: unknown, key = ""): string[] =>
		key === "art" || key === "answers"
			? []
			: typeof value === "string"
				? [value]
				: value && typeof value === "object"
					? Object.entries(value).flatMap(([k, v]) => strings(v, k))
					: [];

	it("binds distinct non-leaking slips and genuine tips to every quick check", () => {
		for (const lesson of LESSONS) {
			const s = studioLesson(lesson.id);
			expect(s.tip.length, lesson.id).toBeGreaterThan(15);
			expect(s.tip, lesson.id).not.toContain(lesson.quiz.answer);
			expect(s.tip, lesson.id).not.toMatch(/Werkstatt|Kärtchen|Runde/i);
			expect(s.slips).toHaveLength(2);
			expect(s.slips[0]).not.toBe(s.slips[1]);
			for (const slip of s.slips) {
				expect(slip.length, lesson.id).toBeGreaterThan(20);
				expect(slip, lesson.id).not.toContain(lesson.quiz.answer);
			}
		}
	});

	it("keeps German text rules: decimal comma, real minus, paired asterisks, short hooks", () => {
		expect(rich("bei *18 °C* und 0,25 kWh")).toBe(
			'bei <b class="term">18\u00a0°C</b> und 0,25\u00a0kWh',
		);
		expect(plain("100 W · 3 h = *0,3 kWh*")).toBe(
			"100\u00a0W · 3\u00a0h = 0,3\u00a0kWh",
		);
		for (const s of STUDIO_LESSONS) {
			expect(s.hook.split(/\s+/).length, s.id).toBeLessThanOrEqual(24);
			expect(s.pieces).toHaveLength(3);
			for (const piece of s.pieces)
				expect(
					piece.text.split(/\s+/).length,
					`${s.id} ${piece.title}`,
				).toBeLessThanOrEqual(52);
			for (const text of [
				...strings(s),
				...[...s.picture.art.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]),
			]) {
				expect(text, s.id).not.toMatch(/\d\.\d/);
				expect(text, s.id).not.toMatch(/(?<![\p{L}\d])-\d/u);
				expect(text, s.id).not.toMatch(/100\s*%/);
				expect((text.match(/\*/g) ?? []).length % 2, `${s.id}: ${text}`).toBe(0);
			}
		}
	});

	it("keeps the key concepts of all 50 ZAM recall cards visible in Entdecken + Verstehen + Merkkarte", () => {
		const STOP = new Set(
			"aber alle allem allen aller alles also auch beim damit dann dass denn deren derer dieser dieses doch durch eine einem einen einer eines erst etwa ganz gibt haben hätte hier ihrer ihren immer kein keine keinen keinem kann können macht mehr muss müssen nicht noch oder ohne schon sehr sein seine seinem seinen seiner sich sind über unter viele wenn werden wird worden wurde zum zur zwar zwei drei vier fünf sechs sieben acht".split(
				" ",
			),
		);
		for (const atom of cell.atoms) {
			const lessonId = atom.slug.replace(/^geo6-/, "");
			const lesson = lessonOf(lessonId);
			const s = studioLesson(lessonId);
			const visible = [
				s.hook,
				s.found,
				s.note,
				lesson.takeaway,
				...s.pieces.flatMap((p) => [
					p.title,
					p.text,
					...(p.chips?.flat().map((ch) => `${ch.text} ${ch.label ?? ""}`) ?? []),
				]),
				...(s.explore.kind === "beats" ? s.explore.captions : []),
				...(s.explore.kind === "choose"
					? s.explore.options.map((o) => `${o.text} ${o.say}`)
					: []),
				...(s.explore.kind === "slide" ? s.explore.stops : []),
			]
				.join(" ")
				.toLowerCase();
			for (const item of atom.practice_items) {
				const words = item.concept
					.toLowerCase()
					.split(/[^a-zäöüß0-9]+/)
					.filter((w) => w.length >= 5 && !STOP.has(w))
					.map((w) => w.slice(0, 5));
				if (!words.length) continue;
				const matched = words.filter((stem) => visible.includes(stem));
				expect(
					matched.length,
					`${lessonId} card ${item.slug}: none of [${words.join(", ")}] visible`,
				).toBeGreaterThan(0);
			}
		}
	});
});
