// The start page: the way from a space station down to the middle of a town.
// Each area on the way holds the lessons of one Lernbereich. A
// finished lesson leaves its stamp at its stop and in the child's passport.
// Everything is drawn from the stored progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { ICONS } from "./icons";
import { passportPage, STAMPS, stampIcon } from "./passport";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { at } from "./scenes/picture";

export interface WayState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its stamp. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
const [WIDTH, HEIGHT] = [420, 606];

interface Area {
	/** Upper and lower edge on the way. */
	from: number;
	to: number;
	/** "inner": beside the first stop, where the two stand at the start. */
	sign: "left" | "inner" | "right";
	/** The lesson whose stamp marks the area in the list. */
	emblem: string;
}
export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 72, sign: "inner", emblem: "geogym5-atlas" },
	2: { from: 72, to: 206, sign: "left", emblem: "geogym5-sonnensystem" },
	3: { from: 206, to: 400, sign: "right", emblem: "geogym5-grosslandschaften" },
	4: { from: 400, to: 474, sign: "left", emblem: "geogym5-laendlicher-raum" },
	5: { from: 474, to: 606, sign: "right", emblem: "geogym5-stadtentwicklung" },
};
const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);
/** The stops in the order of the lessons; the way winds down the page. */
export const STOPS: [number, number][] = [
	...across(49, [48, 129, 210, 291, 372]),
	...across(119, [378, 311, 244, 177, 110, 43]),
	...across(181, [48, 129, 210, 291, 372]),
	...across(254, [372, 291, 210, 129, 48]),
	...across(316, [66, 162, 258, 354]),
	...across(376, [354, 258, 162, 66]),
	...across(450, [42, 109, 176, 243, 310, 377]),
	...across(522, [372, 291, 210, 129, 48]),
	...across(582, [66, 162, 258, 354]),
];
const curve = STOPS.map(([x, y], i) => {
	if (!i) return `M${x} ${y}`;
	const [px, py] = STOPS[i - 1];
	const out = px > 210 ? 34 : -34;
	return py === y
		? `L${x} ${y}`
		: `C${px + out} ${py + 12} ${x + out} ${y - 12} ${x} ${y}`;
}).join("");

const house = (wall: string, roof: string, w = 30, h = 22): string =>
	`<path d="M${-w / 2} 0V${-h}H${w / 2}V0Z" fill="${wall}"/><path d="M${-w / 2 - 4} ${-h}L0 ${-h - 16} ${w / 2 + 4} ${-h}Z" fill="${roof}"/><path d="M-9 ${-h + 6}h6v7h-6ZM4 ${-h + 6}h6v7H4Z" fill="#5f7f9c"/>`;
const crown = (colour: string): string =>
	`<path d="M0 0V-12" stroke="#7d5128" stroke-width="4"/><circle cy="-19" r="11" fill="${colour}"/>`;
const peak = (x: number, y: number, w: number, h: number): string =>
	`<path d="M${x - w} ${y}L${x} ${y - h} ${x + w} ${y}Z" fill="#7f8b9a"/><path d="M${x} ${y - h}L${x + w} ${y}H${x + w * 0.2}Z" fill="#67727f"/><path d="M${x - w * 0.3} ${y - h * 0.7}L${x} ${y - h} ${x + w * 0.3} ${y - h * 0.7} ${x + w * 0.1} ${y - h * 0.76} ${x} ${y - h * 0.62} ${x - w * 0.12} ${y - h * 0.76}Z" fill="#fff"/>`;
/** A block of flats for the last area. */
const tower = (h: number, wall: string): string =>
	`<path d="M-14 0V${-h}H14V0Z" fill="${wall}"/>${Array.from({ length: Math.floor((h - 6) / 11) }, (_, i) => `<path d="M-9 ${-h + 6 + i * 11}h6v6h-6ZM3 ${-h + 6 + i * 11}h6v6h-6Z" fill="#6a86a4"/>`).join("")}`;
/** Space station, planets and globe, mountains and coast, fields, town. */
const ground = `<defs><linearGradient id="space" x2="0" y2="1"><stop stop-color="#0f1334"/><stop offset=".7" stop-color="#2b3a78"/><stop offset="1" stop-color="#4f74b4"/></linearGradient><linearGradient id="air" x2="0" y2="1"><stop stop-color="#a9d8ee"/><stop offset="1" stop-color="#eaf6f6"/></linearGradient></defs>
	<rect width="420" height="206" fill="url(#space)"/><g fill="#fff">${Array.from({ length: 48 }, (_, i) => `<circle cx="${(i * 89) % 420}" cy="${(i * 53) % 156}" r="${i % 4 ? 0.9 : 1.7}"/>`).join("")}</g>
	${at(318, 18, '<path d="M-86 0H86" stroke="#c5d0dc" stroke-width="4"/><path d="M-92-13H-50V13H-92ZM50-13H92V13H50Z" fill="#3f6fc0" stroke="#dfe8f2" stroke-width="2"/><path d="M-78-13V13M-64-13V13M64-13V13M78-13V13M-92 0H-50M50 0H92" stroke="#dfe8f2" stroke-width="1.2"/><rect x="-34" y="-9" width="68" height="18" rx="9" fill="#eef3f8"/><rect x="-9" y="-16" width="18" height="32" rx="7" fill="#d5dfea"/><circle cx="-20" r="4" fill="#5bb0c9"/><circle cx="20" r="4" fill="#5bb0c9"/>')}
	<circle cx="420" cy="150" r="30" fill="#ffc53d"/><circle cx="420" cy="150" r="40" fill="#ffc53d" opacity=".25"/>${at(270, 88, '<ellipse rx="21" ry="5" fill="none" stroke="#f6dfae" stroke-width="3" transform="rotate(-16)"/><circle r="11" fill="#e9c27a"/><path d="M-20 5.500A21 5-16 0 0 20-5.500" fill="none" stroke="#f6dfae" stroke-width="3"/>')}<circle cx="344" cy="86" r="6" fill="#d98452"/><circle cx="18" cy="150" r="9" fill="#8fd0de"/><circle cx="206" cy="148" r="5" fill="#c9b6e8"/>
	<circle cx="210" cy="863" r="708" fill="#bfe2f5" opacity=".45"/><circle cx="210" cy="863" r="700" fill="#4f9fd0"/><path d="M36 186C60 172 96 170 118 176S126 198 104 200 54 206 36 194ZM168 166C196 158 236 162 254 170S282 190 262 198 206 200 194 190 150 178 168 166ZM330 184C352 174 384 182 398 192S380 206 352 204 312 194 330 184Z" fill="#79b765"/><path d="M130 170Q160 162 190 172M286 178Q312 170 332 178" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
	<rect y="206" width="420" height="100" fill="url(#air)"/>${peak(30, 296, 66, 70)}${peak(140, 298, 70, 78)}${peak(236, 298, 58, 58)}
	<path d="M0 292C60 276 120 290 180 284S330 262 420 284V360H0Z" fill="#8fb96c"/><path d="M0 330C80 306 150 326 230 316S350 300 420 314V404H0Z" fill="#b5d78d"/>${[[18, 306], [36, 300], [112, 304], [206, 300], [306, 294], [396, 304], [410, 298]].map(([x, y]) => `<path d="M${x - 8} ${y}L${x} ${y - 20} ${x + 8} ${y}Z" fill="#3f7a44"/>`).join("")}
	<path d="M0 346C70 336 130 344 200 340S330 336 420 344V404H0Z" fill="#ecdba4"/><path d="M0 358C60 350 120 356 190 352S330 350 420 358V404H0Z" fill="#6fb5de"/><path d="M70 392q12-7 24 0t24 0M190 364q12-7 24 0t24 0M290 394q12-7 24 0t24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>${at(18, 352, '<path d="M-7 0L-5-34H5L7 0Z" fill="#fffdf6"/><path d="M-6.500-8L-6-18H6L6.500-8Z" fill="#d2322a"/><path d="M-7-34L0-44 7-34Z" fill="#d2322a"/>')}${at(210, 398, '<path d="M-14 0L-10 6H10L14 0Z" fill="#8a5a33"/><path d="M0-1V-26L12-4H0Z" fill="#fffdf6"/>')}
	<path d="M0 400H420V478H0Z" fill="#c5dc93"/><path d="M0 420L84 412 96 478H0ZM182 410L262 408 278 478H176Z" fill="#e8c95e"/><path d="M262 408L346 410 368 478H278Z" fill="#9cc873"/><path d="M8 426L88 418M10 440L90 432M12 470L94 464M184 420L264 418M182 432L268 430" stroke="#cda73a" stroke-width="2.500"/>${at(214, 430, house("#f3dfbf", "#b5473a"))}${at(316, 430, '<path d="M-9 0V-24H9V0Z" fill="#f6ead2"/><path d="M-12-24L0-42 12-24Z" fill="#4d6d8c"/>')}${at(346, 432, house("#e9c9a8", "#8f5a3c", 34, 22))}${at(398, 430, crown("#4c873a"))}
	<path d="M0 474H420V606H0Z" fill="#d9d3c4"/><path d="M0 548H420" stroke="#b7b0a0" stroke-width="16"/><path d="M0 548H420" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>${at(20, 506, tower(24, "#e8dcc6"))}${at(64, 506, tower(28, "#d9e2ea"))}${at(110, 506, tower(24, "#f2dfc2"))}${at(168, 506, '<path d="M-30 0V-14H30V0Z" fill="#c9b48a"/><path d="M-30-14v-6h8v6ZM-14-14v-6h8v6ZM6-14v-6h8v6ZM22-14v-6h8v6Z" fill="#c9b48a"/>')}${at(210, 566, crown("#5f9f4a"))}${at(114, 566, crown("#4c873a"))}${at(306, 566, crown("#4c873a"))}${at(398, 572, crown("#5f9f4a"))}${at(20, 572, crown("#5f9f4a"))}
	<path d="${curve}" fill="none" stroke="#1b2c3a" stroke-width="13" stroke-linecap="round" opacity=".28"/><path d="${curve}" fill="none" stroke="#fbeec6" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11"/>`;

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
	// With every stamp in place the two have reached the town.
	const spot = next ? STOPS[lessons.indexOf(next)] : [400, 582];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 13, figure("malin"), 0.2)}${at(spot[0] + 11, spot[1] + 14, figure("kian"), 0.2)}</g>`;
	const areas = stages
		.map((stage) => {
			const { from, to, sign } = AREAS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="top:${((from / HEIGHT) * 100).toFixed(1)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(1)}%"><span>${esc(stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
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
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Stempeln im Pass</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		const area = stages.find((s) => s.lb === arrival.lb)?.shortTitle ?? "";
		return `<h1>${whole ? `${esc(area)}: alles geschafft!` : `Neuer Stempel: ${esc(STAMPS[arrival.id])}!`}</h1><div class="laid">${passportPage(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Vom Weltall bis mitten in die Stadt!</h1>";
	if (!begun)
		return `${head}${says("malin", "Hallo! Ich bin Malin, elf Jahre alt.")}${says("kian", "Und ich bin Kian, zehn. Flieg mit! Für jede Lektion gibt es einen *Stempel* in deinen Reisepass.")}`;
	return `${head}${says("malin", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Dein Pass ist voll! Stark!")}${tray}`;
}

export function wayHtml(state: WayState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${stampIcon(AREAS[stage.lb].emblem)}</span><div><h3>${esc(stage.title)}</h3><span class="small">Lernbereich ${stage.lb}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Reisepass</h2><div class="album-strip" tabindex="0" role="group" aria-label="Seiten mit Stempeln">${ready.map((l) => passportPage(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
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
