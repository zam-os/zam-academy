// The start page: the way from a space station down to the square in front of
// the school. Each area on the way holds the lessons of one Lernbereich. A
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
const [WIDTH, HEIGHT] = [420, 492];

interface Area {
	/** Upper and lower edge on the way. */
	from: number;
	to: number;
	sign: "left" | "right";
	/** The lesson whose stamp marks the area in the list. */
	emblem: string;
}
export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 72, sign: "left", emblem: "geo-medien" },
	2: { from: 72, to: 142, sign: "left", emblem: "geo-sonnensystem" },
	3: { from: 142, to: 212, sign: "right", emblem: "geo-gradnetz" },
	4: { from: 212, to: 282, sign: "left", emblem: "geo-naturrisiken" },
	5: { from: 282, to: 352, sign: "right", emblem: "geo-deutschland" },
	6: { from: 352, to: 422, sign: "left", emblem: "geo-stadt" },
	7: { from: 422, to: 492, sign: "right", emblem: "geo-aktuelle-frage" },
};
const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);
/** The stops in the order of the lessons; the way winds down the page. */
export const STOPS: [number, number][] = [
	...across(49, [60, 160, 260, 360]),
	...across(119, [372, 291, 210, 129, 48]),
	...across(189, [42, 109, 176, 243, 310, 377]),
	...across(259, [372, 291, 210, 129, 48]),
	...across(329, [48, 129, 210, 291, 372]),
	...across(399, [340, 210, 80]),
	...across(469, [80, 200, 320]),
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
/** Space station, planets, the globe, mountains, Germany, town, square. */
const ground = `<defs><linearGradient id="space" x2="0" y2="1"><stop stop-color="#0f1334"/><stop offset=".7" stop-color="#2b3a78"/><stop offset="1" stop-color="#4f74b4"/></linearGradient><linearGradient id="air" x2="0" y2="1"><stop stop-color="#a9d8ee"/><stop offset="1" stop-color="#eaf6f6"/></linearGradient></defs>
	<rect width="420" height="212" fill="url(#space)"/><g fill="#fff">${Array.from({ length: 48 }, (_, i) => `<circle cx="${(i * 89) % 420}" cy="${(i * 53) % 168}" r="${i % 4 ? 0.9 : 1.7}"/>`).join("")}</g>
	${at(318, 18, '<path d="M-86 0H86" stroke="#c5d0dc" stroke-width="4"/><path d="M-92-13H-50V13H-92ZM50-13H92V13H50Z" fill="#3f6fc0" stroke="#dfe8f2" stroke-width="2"/><path d="M-78-13V13M-64-13V13M64-13V13M78-13V13M-92 0H-50M50 0H92" stroke="#dfe8f2" stroke-width="1.2"/><rect x="-34" y="-9" width="68" height="18" rx="9" fill="#eef3f8"/><rect x="-9" y="-16" width="18" height="32" rx="7" fill="#d5dfea"/><circle cx="-20" r="4" fill="#5bb0c9"/><circle cx="20" r="4" fill="#5bb0c9"/>')}
	<circle cx="0" cy="146" r="34" fill="#ffc53d"/><circle cx="0" cy="146" r="44" fill="#ffc53d" opacity=".25"/>${at(250, 90, '<ellipse rx="21" ry="5" fill="none" stroke="#f6dfae" stroke-width="3" transform="rotate(-16)"/><circle r="11" fill="#e9c27a"/><path d="M-20 5.500A21 5-16 0 0 20-5.500" fill="none" stroke="#f6dfae" stroke-width="3"/>')}<circle cx="332" cy="88" r="6" fill="#d98452"/><circle cx="404" cy="92" r="9" fill="#8fd0de"/>
	<circle cx="210" cy="869" r="708" fill="#bfe2f5" opacity=".45"/><circle cx="210" cy="869" r="700" fill="#4f9fd0"/><path d="M36 192C60 178 96 176 118 182S126 204 104 206 54 212 36 200ZM168 172C196 164 236 168 254 176S282 196 262 204 206 206 194 196 150 184 168 172ZM330 190C352 180 384 188 398 198S380 212 352 210 312 200 330 190Z" fill="#79b765"/><path d="M130 176Q160 168 190 178M286 184Q312 176 332 184" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
	<rect y="212" width="420" height="80" fill="url(#air)"/>${peak(20, 292, 62, 64)}${peak(152, 294, 66, 72)}${peak(248, 294, 58, 60)}${at(346, 290, '<path d="M-64 4L-17-56H17L64 4Z" fill="#8a6a5a"/><path d="M-17-56H17L10-42 3-50-6-38Z" fill="#ff7a2a"/><g class="waves"><path d="M0-60C-12-70 8-76-2-84" stroke="#b9b3ae" stroke-width="7" fill="none" stroke-linecap="round"/></g>')}
	<path d="M0 284Q210 268 420 284V360H0Z" fill="#b5d78d"/><path d="M0 284Q60 278 96 280L84 306 0 312Z" fill="#5aa9d6"/><path d="M150 282L212 278 206 306 146 308ZM300 280L372 282 366 304 296 304Z" fill="#e3cf7a"/><path d="M220 278L290 279 286 304 216 305Z" fill="#8cc073"/><path d="M420 312C350 300 318 318 258 310S150 318 96 306" stroke="#5aa9d6" stroke-width="7" fill="none"/>
	<path d="M0 354Q210 342 420 354V430H0Z" fill="#a3cf83"/>${at(150, 384, house("#f3dfbf", "#b5473a"))}${at(262, 384, house("#e9c9a8", "#8f5a3c", 34, 26))}${at(386, 376, house("#f6ead2", "#b5473a"))}${at(284, 384, '<path d="M-9 0V-34H9V0Z" fill="#f6ead2"/><path d="M-12-34L0-54 12-34Z" fill="#4d6d8c"/>')}${at(36, 386, '<path d="M-30 0V-24H30V0Z" fill="#f2d79a"/><path d="M-34-24H34L26-34H-26Z" fill="#c2573f"/><path d="M-22-17h9v9h-9ZM-6-17h9v9h-9ZM11-17h9v9h-9Z" fill="#5f7f9c"/><path d="M0-34V-46M0-46h13v7H0" stroke="#5c4632" stroke-width="2" fill="#2f7fa8"/>')}<path d="M0 412H420V430H0Z" fill="#c9c3b6"/>
	<path d="M0 424H420V492H0Z" fill="#e6d8bd"/><path d="M0 440H420M0 458H420M0 476H420M40 424L20 492M110 424L98 492M180 424L176 492M250 424L254 492M320 424L332 492M390 424L410 492" stroke="#d1bf9b" stroke-width="2"/>${at(24, 446, crown("#4c873a"))}${at(140, 442, crown("#5f9f4a"))}${at(394, 474, '<path d="M-24 0V-30H24V0Z" fill="#f6ead2"/><path d="M-28-30L0-46 28-30Z" fill="#8a5a33"/><path d="M-16 0V-22M-5 0V-22M5 0V-22M16 0V-22" stroke="#c9b48a" stroke-width="5"/>')}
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
	// With every stamp in place the two have reached the square.
	const spot = next ? STOPS[lessons.indexOf(next)] : [262, 470];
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
	const head = "<h1>Vom Weltall bis vor deine Schule!</h1>";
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
