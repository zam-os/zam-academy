// The start page: a cut through the ground for Geschichte 6 Gymnasium.
// On top stands the summer dig camp; below it five chronological strata lie on
// top of each other, deepest = oldest (LB 1, 2, 3, 5, 6). Two vertical shafts
// on the right cross the strata for the two longitudinal themes (LB 4 Menschen
// & Macht and LB 7 Leben in der Familie).
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { ICONS } from "./icons";
import { exhibit, findIcon, FINDS } from "./museum";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { at } from "./scenes/picture";

export interface DigState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its find. */
	arrival?: Lesson;
	open: string;
	notice: string;
}
const [WIDTH, HEIGHT] = [420, 712];

interface Area {
	/** Upper and lower edge on the map. */
	from: number;
	to: number;
	/** Left edge and width in percent; the two shafts stand on the right. */
	left?: number;
	width?: number;
	sign: "left" | "right" | "above";
	/** A short name for the narrow shafts. */
	name?: string;
	/** The years of the layer, for the list of lessons. */
	years: string;
	/** The lesson whose find marks the layer in the list. */
	emblem: string;
}

export const AREAS: Record<number, Area> = {
	1: {
		from: 596,
		to: 712,
		width: 74,
		sign: "left",
		years: "Methoden & Steinzeit",
		emblem: "gg6-altsteinzeit",
	},
	2: {
		from: 492,
		to: 596,
		width: 74,
		sign: "right",
		years: "etwa 3000 bis 30 v. Chr.",
		emblem: "gg6-pyramiden-religion",
	},
	3: {
		from: 364,
		to: 492,
		width: 74,
		sign: "right",
		years: "etwa 800 bis 323 v. Chr.",
		emblem: "gg6-attische-demokratie-perikles",
	},
	4: {
		from: 98,
		to: 604,
		left: 76,
		width: 11.5,
		sign: "above",
		name: "Menschen",
		years: "Hatschepsut bis Alexander",
		emblem: "gg6-hatschepsut-herrscherin",
	},
	5: {
		from: 214,
		to: 364,
		width: 74,
		sign: "left",
		years: "753 v. Chr. bis 476 n. Chr.",
		emblem: "gg6-provinzen-bayern-limes",
	},
	6: {
		from: 108,
		to: 214,
		width: 74,
		sign: "left",
		years: "etwa 400 bis 814 n. Chr.",
		emblem: "gg6-karl-der-grosse-kaisertum",
	},
	7: {
		from: 96,
		to: 520,
		left: 88,
		width: 12,
		sign: "right",
		name: "Familie",
		years: "Athen, Rom und heute",
		emblem: "gg6-familie-laengsschnitt",
	},
};

const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);

/** The 36 stops in the order of LESSONS (LB 1..7). */
export const STOPS: [number, number][] = [
	// LB 1 (5): deepest layer right-to-left from the ladder
	...across(668, [282, 222, 162, 102, 42]),
	// LB 2 (5): Egypt left-to-right
	...across(558, [44, 104, 164, 224, 282]),
	// LB 3 (6): Greece bottom row right-to-left, upper row left-to-right
	...across(462, [282, 188, 94]),
	...across(406, [94, 188, 282]),
	// LB 4 (4): Menschen shaft bottom-to-top (Hatschepsut, Themistokles, Alexander, Vergleich)
	...[550, 444, 338, 232].map((y): [number, number] => [343, y]),
	// LB 5 (7): Rome bottom row right-to-left (4), upper row left-to-right (3)
	...across(330, [282, 200, 118, 36]),
	...across(264, [76, 178, 280]),
	// LB 6 (5): Antike -> Mittelalter right-to-left
	...across(176, [282, 220, 158, 96, 34]),
	// LB 7 (4): Familie shaft bottom-to-top (Athen, Rom, heute, Längsschnitt)
	...[480, 372, 264, 162].map((y): [number, number] => [394, y]),
];

const chain = (indices: number[]): string =>
	indices
		.map((idx, i, all) => {
			const [x, y] = STOPS[idx];
			if (!i) return `M${x} ${y}`;
			const [px, py] = STOPS[all[i - 1]];
			if (px === x || py === y) return `L${x} ${y}`;
			const out = px > 160 ? 24 : -24;
			return `C${px + out} ${py - 12} ${x + out} ${y + 12} ${x} ${y}`;
		})
		.join("");

// Ladder down from camp to LB 1, chronological trail up through LB 1 -> 2 -> 3 -> 5 -> 6, plus the two longitudinal shafts LB 4 & LB 7.
const chronologicalIndices = [
	0, 1, 2, 3, 4, // LB 1
	5, 6, 7, 8, 9, // LB 2
	10, 11, 12, 13, 14, 15, // LB 3
	20, 21, 22, 23, 24, 25, 26, // LB 5
	27, 28, 29, 30, 31, // LB 6
];
const ways = `M312 104V668H282${chain(chronologicalIndices).slice(chain([0]).length)}M343 550V232M394 480V162`;

const wave = (y: number, fill: string): string =>
	`<path d="M0 ${y}Q52 ${y - 8} 105 ${y}T210 ${y}T315 ${y}T420 ${y}V712H0Z" fill="${fill}"/>`;
const stones = (places: [number, number, number][], fill: string): string =>
	places
		.map(
			([x, y, r]) =>
				`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.62}" fill="${fill}"/>`,
		)
		.join("");
const tent = (colour: string, dark: string): string =>
	`<path d="M-34 0L0-38 34 0Z" fill="${colour}"/><path d="M-10 0L0-38 10 0Z" fill="${dark}"/><path d="M0-38V-50" stroke="#6b4a2a" stroke-width="2.400"/><path d="M0-50L16-45 0-40Z" fill="#b8332a"/>`;

/** The camp under the sky, five strata with buried clues, and two shafts. */
const ground = `<defs><linearGradient id="air" x2="0" y2="1"><stop stop-color="#8fcdec"/><stop offset="1" stop-color="#f3f3df"/></linearGradient></defs>
	<rect width="420" height="712" fill="url(#air)"/><circle cx="392" cy="26" r="15" fill="#ffd257"/><path d="M0 84Q70 54 150 78T320 66T420 82V130H0Z" fill="#a9cf8c"/>
	${at(66, 94, tent("#f4e3b4", "#c9a566"))}${at(146, 90, tent("#e9c07a", "#a87a44"), 0.8)}${at(208, 96, '<path d="M-26 0V-20H26V0M-32-20H32" stroke="#7a5638" stroke-width="4" fill="none"/><path d="M-20-20v-9h12v9ZM2-20l4-10 8 2-2 8Z" fill="#b5683c"/>')}
	${wave(98, "#8abf68")}${wave(116, "#8a6242")}${wave(216, "#b0694a")}${wave(366, "#d6cbb0")}${wave(494, "#e4c27e")}${wave(598, "#6d5646")}
	${stones([[22, 142, 6], [134, 134, 5], [216, 198, 6], [286, 136, 5], [64, 198, 4]], "#6f4c32")}${stones([[16, 240, 5], [122, 294, 5], [248, 350, 7], [294, 294, 4], [194, 236, 4]], "#8f4e34")}${stones([[54, 384, 6], [270, 382, 6], [136, 434, 5], [246, 436, 5]], "#bcae8c")}${stones([[32, 520, 6], [190, 518, 5], [254, 580, 5]], "#c9a25a")}${stones([[36, 696, 8], [160, 628, 6], [238, 696, 7], [294, 628, 5], [84, 626, 5]], "#54402f")}
	${at(250, 148, '<path d="M-14 8V-2L-7 4 0-8 7 4 14-2V8Z" fill="#e0a92e"/>', 0.85)}${at(126, 146, '<path d="M-3 12V-14H3V12ZM-9-6H9V0H-9Z" fill="#c9ced6"/>', 0.78)}
	${at(238, 294, '<path d="M-7 14C-16 2-12-8-5-10V-16H5V-10C12-8 16 2 7 14Z" fill="#e0a070"/><path d="M-5-13q-8 2-5 9M5-13q8 2 5 9" stroke="#e0a070" stroke-width="2.500" fill="none"/>')}${at(24, 294, '<path d="M-10 12V-10M0 12V-10M10 12V-10M-15-12H15M-15 13H15" stroke="#f0e2c8" stroke-width="4.500"/>', 0.85)}
	${at(42, 432, '<path d="M-22 14H22M-20-8H20M-23-10L0-24 23-10Z" stroke="#fbf6ea" stroke-width="3" fill="#fbf6ea"/><path d="M-15 12V-8M-5 12V-8M5 12V-8M15 12V-8" stroke="#fbf6ea" stroke-width="4.500"/>', 0.78)}${at(186, 434, '<path d="M-8 9C-15 0-11-9-5-11V-15H5V-11C11-9 15 0 8 9Z" fill="#b5563a"/><path d="M-11-3H11" stroke="#2a2430" stroke-width="3"/>', 0.78)}
	${at(134, 524, '<path d="M-24 12L0-16 24 12Z" fill="#c98f3e"/><path d="M0-16L24 12H8Z" fill="#a8722c"/>', 0.78)}${at(248, 520, '<path d="M-14 0Q0-11 14 0Q0 9-14 0Z" fill="none" stroke="#8a5f22" stroke-width="3"/><circle r="4" fill="#8a5f22"/>', 0.78)}
	${at(240, 626, '<path d="M-20 6L16-6" stroke="#efe6d2" stroke-width="5" stroke-linecap="round"/><g fill="#efe6d2"><circle cx="-22" cy="3" r="4"/><circle cx="-19" cy="10" r="4"/><circle cx="16" cy="-10" r="4"/><circle cx="20" cy="-3" r="4"/></g>')}${at(66, 626, '<path d="M-16 8C-22-12 4-22 20-8" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>')}
	<path d="M322 98H366V604H322ZM372 98H416V520H372Z" fill="#33272a" opacity=".5"/>${[322, 366, 372, 416].map((x, i) => `<path d="M${x} 98V${i < 2 ? 604 : 520}" stroke="#7a5638" stroke-width="3.500"/>`).join("")}
	<path d="M306 100V682M318 100V682${Array.from({ length: 32 }, (_, i) => `M306 ${114 + i * 18}h12`).join("")}" stroke="#7a5638" stroke-width="3"/>
	<path d="${ways}" fill="none" stroke="#2a1c14" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".2"/><path d="${ways}" fill="none" stroke="#fffdf6" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>`;

function stops(state: DigState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = STOPS[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			const base = `<circle r="20" fill="${complete ? "#fffdf6" : "#eee7d8"}" stroke="${complete ? "#e0a92e" : "#a99f8a"}" stroke-width="${complete ? 3.5 : 2}"/>`;
			const icon = `<g transform="scale(.31)">${ICONS[lesson.id]}</g>`;
			const inside = complete
				? `<g class="${fresh}">${icon}</g>`
				: `<g opacity=".24">${icon}</g>`;
			const here =
				lesson === next
					? `<circle r="24" fill="none" stroke="#ff8f2a" stroke-width="4" class="pulse"/>`
					: "";
			return at(
				x,
				y,
				`<g class="stop" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title>${here}${base}${inside}</g>`,
			);
		})
		.join("");
}

function map(state: DigState): string {
	const { stages, lessons, done, next, open } = state;
	// With every find in the museum the two rest in their camp.
	const spot = next ? STOPS[lessons.indexOf(next)] : [108, 96];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 13, figure("frida"), 0.18)}${at(spot[0] + 11, spot[1] + 14, figure("levent"), 0.18)}</g>`;
	const areas = stages
		.map((stage) => {
			const { from, to, left = 0, width = 100, sign, name } = AREAS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="left:${left}%;width:${width}%;top:${((from / HEIGHT) * 100).toFixed(1)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(1)}%"><span>${esc(name ?? stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<figure class="cut"><div class="map"><svg ${view}>${ground}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div><figcaption>Je tiefer, desto älter. Rechts führen zwei Schächte als Längsschnitt durch mehrere Epochen.</figcaption></figure>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

function greeting(state: DigState): string {
	const { arrival, begun, next, lessons, stages, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Funden im Museum</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		const area = stages.find((s) => s.lb === arrival.lb)?.shortTitle ?? "";
		return `<h1>${whole ? `${esc(area)}: alles gefunden!` : `Neuer Fund: ${esc(FINDS[arrival.id])}!`}</h1><div class="laid">${exhibit(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Grab dich durch die Zeit!</h1>";
	if (!begun)
		return `${head}${says("frida", "Hallo! Ich bin Frida, elf Jahre alt.")}${says("levent", "Und ich bin Levent, zwölf. Grab mit! Jede Lektion bringt einen *Fund* in dein Museum.")}`;
	return `${head}${says("frida", next ? `Hier graben wir weiter: ${studioLesson(next.id).topic}.` : "Dein Museum ist voll! Stark!")}${tray}`;
}

export function digHtml(state: DigState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Schichten zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${findIcon(AREAS[stage.lb].emblem)}</span><div><h3>${esc(stage.title)}</h3><span class="small">Lernbereich ${stage.lb} · ${esc(AREAS[stage.lb].years)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Museum</h2><div class="album-strip" tabindex="0" role="group" aria-label="Funde im Museum">${ready.map((l) => exhibit(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a layer shows its lessons; the list of all stays one tap away. */
export function bindDig(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const sites = [...main.querySelectorAll<HTMLElement>("[data-room]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-rooms");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const site of sites)
			site.setAttribute("aria-pressed", String(site.dataset.room === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const site of sites)
		site.addEventListener("click", () => {
			const stage = site.dataset.room ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (sites[0]?.dataset.room ?? null)
				: null,
		),
	);
}
