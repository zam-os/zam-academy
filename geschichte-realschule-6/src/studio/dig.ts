// The start page: a cut through the ground. On top stands the camp of the
// summer dig; below it the times lie on top of each other, the oldest at the
// bottom. Two shafts cross all layers: technology and people through the ages.
// A finished lesson leaves its find at its stop and a card in the museum.
// Everything is drawn from the stored progress.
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
	sign: "left" | "right";
	/** A short name for the narrow shafts. */
	name?: string;
	/** The years of the layer, for the list of lessons. */
	years: string;
	/** The lesson whose find marks the layer in the list. */
	emblem: string;
}
export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 166, width: 74, sign: "left", years: "für alle Zeiten", emblem: "g6-archaeologie" },
	2: { from: 620, to: 712, width: 74, sign: "left", years: "Altsteinzeit bis 15 v. Chr.", emblem: "g6-altsteinzeit" },
	3: { from: 530, to: 620, width: 74, sign: "right", years: "etwa 3000 bis 30 v. Chr.", emblem: "g6-pyramiden" },
	4: { from: 392, to: 530, width: 74, sign: "right", years: "etwa 800 bis 323 v. Chr.", emblem: "g6-kunst-griechen" },
	5: { from: 254, to: 392, width: 74, sign: "left", years: "753 v. Chr. bis 476 n. Chr.", emblem: "g6-provinzen" },
	6: { from: 166, to: 254, width: 74, sign: "left", years: "etwa 400 bis 814 n. Chr.", emblem: "g6-karl" },
	7: { from: 0, to: 712, left: 76, width: 11.5, sign: "right", name: "Technik", years: "von der Steinzeit bis heute", emblem: "g6-technik-antike" },
	8: { from: 166, to: 712, left: 88, width: 12, sign: "right", name: "Menschen", years: "von Hatschepsut bis Karl", emblem: "g6-hatschepsut" },
};
const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);
/** The stops in the order of the lessons: down the ladder, then up through time. */
export const STOPS: [number, number][] = [
	...across(136, [30, 81, 132, 183, 234, 285]),
	...across(684, [278, 200, 122]),
	// The Celts lived much later, at the time of the Greeks.
	[32, 486],
	...across(592, [96, 158, 220, 282]),
	...across(502, [282, 220, 158, 96]),
	...across(446, [96, 158, 220]),
	...across(362, [282, 220, 158, 96, 34]),
	...across(308, [74, 142, 210, 278]),
	...across(226, [282, 220, 158, 96, 34]),
	...[684, 592, 418, 128].map((y): [number, number] => [343, y]),
	...[592, 446, 290].map((y): [number, number] => [394, y]),
];
const line = (from: number, to: number): string =>
	STOPS.slice(from, to)
		.map(([x, y], i, all) => {
			if (!i) return `M${x} ${y}`;
			const [px, py] = all[i - 1];
			if (px === x || py === y) return `L${x} ${y}`;
			const out = px > 160 ? 26 : -26;
			return `C${px + out} ${py - 14} ${x + out} ${y + 14} ${x} ${y}`;
		})
		.join("");
const ways = `M30 136H312V684H122C70 684 32 660 32 600V486C32 560 40 592 96 592${line(10, 35).slice(line(10, 11).length)}M343 684V128M394 592V290`;

const wave = (y: number, fill: string): string =>
	`<path d="M0 ${y}Q52 ${y - 9} 105 ${y}T210 ${y}T315 ${y}T420 ${y}V712H0Z" fill="${fill}"/>`;
const stones = (places: [number, number, number][], fill: string): string =>
	places.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.62}" fill="${fill}"/>`).join("");
const tent = (colour: string, dark: string): string =>
	`<path d="M-34 0L0-38 34 0Z" fill="${colour}"/><path d="M-10 0L0-38 10 0Z" fill="${dark}"/><path d="M0-38V-50" stroke="#6b4a2a" stroke-width="2.400"/><path d="M0-50L16-45 0-40Z" fill="#b8332a"/>`;
/** The camp under the sky, five layers with old things in them, two shafts. */
const ground = `<defs><linearGradient id="air" x2="0" y2="1"><stop stop-color="#8fcdec"/><stop offset="1" stop-color="#f3f3df"/></linearGradient></defs>
	<rect width="420" height="712" fill="url(#air)"/><circle cx="392" cy="26" r="15" fill="#ffd257"/><path d="M0 96Q70 62 150 88T320 74T420 92V170H0Z" fill="#a9cf8c"/>
	${at(66, 104, tent("#f4e3b4", "#c9a566"))}${at(150, 98, tent("#e9c07a", "#a87a44"), 0.8)}${at(222, 104, '<path d="M-26 0V-20H26V0M-32-20H32" stroke="#7a5638" stroke-width="4" fill="none"/><path d="M-20-20v-9h12v9ZM2-20l4-10 8 2-2 8Z" fill="#b5683c"/>')}
	${wave(114, "#8abf68")}${wave(162, "#8a6242")}${wave(254, "#b0694a")}${wave(392, "#d6cbb0")}${wave(530, "#e4c27e")}${wave(620, "#6d5646")}
	${stones([[20, 196, 7], [140, 184, 5], [210, 244, 6], [292, 188, 6], [60, 246, 4]], "#6f4c32")}${stones([[14, 276, 5], [118, 334, 5], [250, 384, 7], [298, 334, 4], [190, 276, 4]], "#8f4e34")}${stones([[60, 412, 6], [272, 428, 7], [128, 476, 5], [250, 476, 5]], "#bcae8c")}${stones([[36, 606, 6], [190, 556, 5], [252, 612, 5]], "#c9a25a")}${stones([[40, 700, 9], [160, 646, 6], [240, 706, 7], [296, 650, 6], [84, 650, 5]], "#54402f")}
	${at(252, 204, '<path d="M-14 8V-2L-7 4 0-8 7 4 14-2V8Z" fill="#e0a92e"/>', 0.9)}${at(160, 204, '<path d="M-3 12V-14H3V12ZM-9-6H9V0H-9Z" fill="#c9ced6"/>', 0.8)}
	${at(244, 334, '<path d="M-7 14C-16 2-12-8-5-10V-16H5V-10C12-8 16 2 7 14Z" fill="#e0a070"/><path d="M-5-13q-8 2-5 9M5-13q8 2 5 9" stroke="#e0a070" stroke-width="2.500" fill="none"/>')}${at(20, 334, '<path d="M-10 12V-10M0 12V-10M10 12V-10M-15-12H15M-15 13H15" stroke="#f0e2c8" stroke-width="4.500"/>', 0.9)}
	${at(290, 456, '<path d="M-22 14H22M-20-8H20M-23-10L0-24 23-10Z" stroke="#fbf6ea" stroke-width="3" fill="#fbf6ea"/><path d="M-15 12V-8M-5 12V-8M5 12V-8M15 12V-8" stroke="#fbf6ea" stroke-width="4.500"/>', 0.8)}${at(186, 474, '<path d="M-8 9C-15 0-11-9-5-11V-15H5V-11C11-9 15 0 8 9Z" fill="#b5563a"/><path d="M-11-3H11" stroke="#2a2430" stroke-width="3"/>', 0.8)}
	${at(128, 572, '<path d="M-26 14L0-18 26 14Z" fill="#c98f3e"/><path d="M0-18L26 14H8Z" fill="#a8722c"/>', 0.8)}${at(250, 556, '<path d="M-14 0Q0-11 14 0Q0 9-14 0Z" fill="none" stroke="#8a5f22" stroke-width="3"/><circle r="4" fill="#8a5f22"/><path d="M-2 7L-6 17M4 6Q10 14 17 12" stroke="#8a5f22" stroke-width="3" fill="none"/>', 0.8)}
	${at(240, 664, '<path d="M-20 6L16-6" stroke="#efe6d2" stroke-width="5" stroke-linecap="round"/><g fill="#efe6d2"><circle cx="-22" cy="3" r="4"/><circle cx="-19" cy="10" r="4"/><circle cx="16" cy="-10" r="4"/><circle cx="20" cy="-3" r="4"/></g>')}${at(66, 690, '<path d="M-18 8C-26-14 4-26 22-10" stroke="#fffaf0" stroke-width="6" fill="none" stroke-linecap="round"/>')}
	<path d="M12 412C18 402 46 402 52 412V604C46 612 18 612 12 604Z" fill="#7f9c62"/>${at(32, 430, '<path d="M-12 8L-8-6 8-6 12 8Z" fill="#b5a078"/><path d="M-15-5L0-17 15-5Z" fill="#8a6a34"/>')}
	<path d="M322 160H366V706H322ZM372 200H416V706H372Z" fill="#33272a" opacity=".5"/>${[322, 366, 372, 416].map((x, i) => `<path d="M${x} ${i < 2 ? 128 : 200}V706" stroke="#7a5638" stroke-width="3.500"/>`).join("")}
	<path d="M306 122V690M318 122V690${Array.from({ length: 31 }, (_, i) => `M306 ${140 + i * 18}h12`).join("")}" stroke="#7a5638" stroke-width="3"/>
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
	const spot = next ? STOPS[lessons.indexOf(next)] : [108, 108];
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
	return `<figure class="cut"><div class="map"><svg ${view}>${ground}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div><figcaption>Je tiefer, desto älter. In Wirklichkeit liegen diese Orte weit auseinander: Hier liegen nur die Zeiten übereinander.</figcaption></figure>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been added. */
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
