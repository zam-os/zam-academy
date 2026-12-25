// The start page: a research station, cut open. The way leads from the
// laboratory under the roof down through its rooms into the garden and the
// meadow. Each room holds the lessons of one area. A finished lesson leaves its
// sketch at its stop and a page in the child's field book.
// Everything is drawn from the stored progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { fieldPage, findIcon, FINDS } from "./fieldbook";
import { ICONS } from "./icons";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { bale, HEADS } from "./scenes/meadow";
import { bee, blossom, cow } from "./scenes/nature";
import { at } from "./scenes/picture";

export interface WayState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its page. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
const [WIDTH, HEIGHT] = [420, 704];

interface Area {
	/** Upper and lower edge on the way. */
	from: number;
	to: number;
	/** Left edge and width in percent; two rooms share one floor. */
	left?: number;
	width?: number;
	/** The name stands away from the first stop, where the two children wait. */
	sign: "left" | "inner" | "right";
	/** The lesson whose sketch marks the area in the list. */
	emblem: string;
}
export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 142, sign: "inner", emblem: "bg5-mikroskop" },
	2: { from: 142, to: 226, width: 42.5, sign: "right", emblem: "bg5-zellen" },
	3: { from: 142, to: 226, left: 42.5, width: 57.5, sign: "right", emblem: "bg5-sinnesorgane" },
	4: { from: 226, to: 310, sign: "left", emblem: "bg5-skelett" },
	5: { from: 310, to: 450, sign: "right", emblem: "bg5-ausgewogen-essen" },
	6: { from: 450, to: 534, sign: "right", emblem: "bg5-pubertaet" },
	7: { from: 534, to: 618, sign: "left", emblem: "bg5-bluete" },
	8: { from: 618, to: 704, sign: "right", emblem: "bg5-bestimmen" },
};
const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);
/** The stops in the order of the lessons; the way winds down the page. */
export const STOPS: [number, number][] = [
	...across(60, [48, 129, 210, 291, 372]),
	...across(116, [372, 291, 210, 129, 48]),
	...across(202, [38, 91, 144]),
	...across(202, [212, 266, 320, 374]),
	...across(286, [354, 258, 162, 66]),
	...across(370, [42, 109, 176, 243, 310, 377]),
	...across(426, [372, 291, 210, 129, 48]),
	...across(510, [66, 162, 258, 354]),
	...across(594, [372, 291, 210, 129, 48]),
	...across(678, [84, 210, 336]),
];
const curve = STOPS.map(([x, y], i) => {
	if (!i) return `M${x} ${y}`;
	const [px, py] = STOPS[i - 1];
	const out = px > 210 ? 30 : -30;
	return py === y
		? `L${x} ${y}`
		: `C${px + out} ${py + 12} ${x + out} ${y - 12} ${x} ${y}`;
}).join("");

const shelf = (w: number, things: string): string =>
	`${things}<path d="M0 0H${w}" stroke="#a87a4c" stroke-width="4" stroke-linecap="round"/>`;
const flask = (x: number, colour: string): string =>
	`<path d="M${x - 3}-20V-13L${x - 9} -2H${x + 9}L${x + 3} -13V-20Z" fill="${colour}" stroke="#5f7f90" stroke-width="1.8" stroke-linejoin="round"/>`;
const books = (n: number, colours: string[]): string =>
	Array.from({ length: n }, (_, i) => `<rect x="${i * 7}" y="${-17 - (i % 3) * 2}" width="6" height="${15 + (i % 3) * 2}" fill="${colours[i % colours.length]}"/>`).join("");
const flower = (x: number, y: number, h: number, id: string): string =>
	`<path d="M${x} ${y}V${y - h}" stroke="#4d8f42" stroke-width="2.4"/>${at(x, y - h, HEADS[id], 0.2)}`;
const room = (y: number, h: number, wall: string, floor: string, x = 10, w = 400): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}"/><rect x="${x}" y="${y + h - 9}" width="${w}" height="9" fill="${floor}"/>`;
const pane = (x: number, y: number): string =>
	`<rect x="${x}" y="${y}" width="28" height="22" rx="3" fill="#bfe6f5" stroke="#fffdf6" stroke-width="3"/><path d="M${x + 14} ${y}v22" stroke="#fffdf6" stroke-width="2"/>`;
/** Roof, five floors, the garden and the meadow. */
const ground = `<defs><linearGradient id="air" x2="0" y2="1"><stop stop-color="#9fd4ee"/><stop offset="1" stop-color="#eaf6f6"/></linearGradient></defs>
	<rect width="420" height="704" fill="url(#air)"/><path d="M0 34L58 0H362L420 34V42H0Z" fill="#4d7f8f"/><path d="M58 0H362L386 14H34Z" fill="#6a9cab"/>
	${room(36, 106, "#dcebe9", "#a9bcc0")}${room(142, 84, "#e6dcf0", "#b7a3cc", 10, 168)}${room(142, 84, "#fdeab8", "#dcb868", 178, 232)}${room(226, 84, "#f9dcc8", "#c99a78")}${room(310, 140, "#dcecca", "#a3bf86")}${room(450, 84, "#f6dbe3", "#cf9aad")}
	${at(296, 26, shelf(64, `${flask(12, "#7cc4e8")}${flask(32, "#f2b632")}${flask(52, "#e4697f")}`))}
	${at(24, 172, shelf(30, books(4, ["#7a57a6", "#4f9a78", "#d2523a"])))}${pane(206, 150)}${at(240, 156, '<path d="M0 0q8-7 16 0t16 0" fill="none" stroke="#d99a2f" stroke-width="3" stroke-linecap="round"/><path d="M4 9q6-5 12 0t12 0" fill="none" stroke="#d99a2f" stroke-width="3" stroke-linecap="round"/>')}
	${at(310, 246, '<path d="M-28-12V12M-20-9V9M20-9V9M28-12V12" stroke="#33415c" stroke-width="6" stroke-linecap="round"/><path d="M-28 0H28" stroke="#33415c" stroke-width="4"/>')}${pane(196, 234)}${at(142, 246, '<circle r="11" fill="#e98a2a"/><path d="M-11 0H11M0-11V11" stroke="#a85a10" stroke-width="1.8"/>')}
	${at(30, 336, shelf(92, `<path d="M6-2v-13h12v13ZM24-2v-17h10v17Z" fill="#c98a55"/><circle cx="50" cy="-8" r="7" fill="#d2322a"/><circle cx="65" cy="-8" r="7" fill="#6fae57"/><path d="M76-3c-2-9 3-14 12-14-1 7-4 13-12 14Z" fill="#f2c632"/>`))}${pane(214, 318)}
	${at(30, 476, shelf(100, books(13, ["#c2407a", "#3f78b8", "#f2b632", "#4f9a78"])))}${pane(206, 458)}
	${[[178, 142, 84], [10, 36, 498], [410, 36, 498]].map(([x, y, h]) => `<path d="M${x} ${y}V${y + h}" stroke="#7b6a5a" stroke-width="7"/>`).join("")}${[142, 226, 310, 450].map((y) => `<path d="M10 ${y}H410" stroke="#7b6a5a" stroke-width="6"/>`).join("")}
	<path d="M0 531H420V618H0Z" fill="#a8d08a"/><path d="M6 534H414" stroke="#7b6a5a" stroke-width="9"/><path d="M0 612Q100 600 210 610T420 606V704H0Z" fill="#86bf62"/><path d="M0 666Q120 648 240 662T420 654V704H0Z" fill="#74b050"/>
	${at(250, 566, `<path d="M0 0V-12" stroke="#7a5636" stroke-width="6"/><circle cx="-12" cy="-16" r="10" fill="#fbe3ec"/><circle cx="11" cy="-17" r="11" fill="#fbe3ec"/><circle cy="-20" r="11" fill="#fff"/>${at(-9, -17, blossom(5))}${at(10, -19, blossom(5))}`, 0.95)}
	${at(326, 564, '<rect x="-13" y="-19" width="26" height="19" fill="#f2c96a" stroke="#a87a1c" stroke-width="2"/><path d="M-17-19H17M-13-10H13" stroke="#a87a1c" stroke-width="3"/><path d="M-4-4H4" stroke="#33415c" stroke-width="3"/>')}${at(354, 550, bee(), 0.36)}${at(180, 556, bee(), 0.36)}
	${at(150, 652, cow(), 0.24)}${at(200, 646, bale, 0.42)}${at(220, 648, bale, 0.42)}
	${flower(16, 660, 20, "margerite")}${flower(32, 666, 15, "klee")}${flower(116, 696, 18, "hahnenfuss")}${flower(144, 698, 24, "margerite")}${flower(172, 696, 16, "klee")}${flower(246, 696, 22, "loewenzahn")}${flower(274, 698, 16, "margerite")}${flower(300, 696, 20, "klee")}${flower(372, 696, 24, "hahnenfuss")}${flower(396, 696, 18, "margerite")}
	<path d="${curve}" fill="none" stroke="#4a3a2c" stroke-width="13" stroke-linecap="round" opacity=".22"/><path d="${curve}" fill="none" stroke="#fffdf6" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/>`;

function stops(state: WayState): string {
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
function map(state: WayState): string {
	const { stages, lessons, done, next, open } = state;
	// With every page in place the two have reached the meadow.
	const spot = next ? STOPS[lessons.indexOf(next)] : [384, 678];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 13, figure("romy", { coat: true }), 0.18)}${at(spot[0] + 11, spot[1] + 14, figure("malik", { coat: true }), 0.18)}</g>`;
	const areas = stages
		.map((stage) => {
			const { from, to, left = 0, width = 100, sign } = AREAS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="left:${left}%;width:${width}%;top:${((from / HEIGHT) * 100).toFixed(1)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(1)}%"><span>${esc(stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${ground}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been added. */
function greeting(state: WayState): string {
	const { arrival, begun, next, lessons, stages, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Seiten im Feldbuch</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		const area = stages.find((s) => s.lb === arrival.lb)?.shortTitle ?? "";
		return `<h1>${whole ? `${esc(area)}: alles geschafft!` : `Neue Seite: ${esc(FINDS[arrival.id])}!`}</h1><div class="laid">${fieldPage(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Vom Labor bis hinaus auf die Wiese!</h1>";
	if (!begun)
		return `${head}${says("romy", "Hallo! Ich bin Romy, zehn Jahre alt.")}${says("malik", "Und ich bin Malik, elf. Forsch mit! Jede Lektion wird eine *Seite* in deinem Feldbuch.")}`;
	return `${head}${says("romy", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Dein Feldbuch ist voll! Stark!")}${tray}`;
}

export function wayHtml(state: WayState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Räume zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${findIcon(AREAS[stage.lb].emblem)}</span><div><h3>${esc(stage.title)}</h3><span class="small">Lernbereich ${esc(stage.code)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Feldbuch</h2><div class="album-strip" tabindex="0" role="group" aria-label="Seiten im Feldbuch">${ready.map((l) => fieldPage(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing an area shows its lessons; the list of all stays one tap away. */
export function bindWay(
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
