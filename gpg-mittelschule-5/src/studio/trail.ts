// The start page: a trail through time. Each area of the trail holds the
// lessons of one Lernbereich. With every finished lesson a find appears on
// its stone and joins the child's time line. Drawn from stored progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { byTime, FINDS, findCard, findIcon } from "./finds";
import { ICONS } from "./icons";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { at } from "./scenes/picture";

export interface TrailState {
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
	levelSelect: string;
}
const [WIDTH, HEIGHT] = [420, 452];

interface Area {
	/** Upper and lower edge on the trail. */
	from: number;
	to: number;
	sign: "left" | "right";
	/** The lesson whose find marks the area in the list. */
	emblem: string;
}
export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 124, sign: "left", emblem: "gpg5-kontinente" },
	2: { from: 124, to: 248, sign: "right", emblem: "gpg5-zeitleiste" },
	3: { from: 248, to: 326, sign: "right", emblem: "gpg5-pyramide" },
	4: { from: 326, to: 452, sign: "left", emblem: "gpg5-streit-loesen" },
};
const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);
/** The stones in the order of the lessons; the trail winds down the page. */
export const STONES: [number, number][] = [
	...across(60, [42, 107, 172, 237, 302, 367]),
	...across(103, [340, 272, 204, 136, 68]),
	...across(182, [44, 124, 204, 284, 364]),
	...across(225, [364, 284, 204, 124, 44]),
	...across(305, [56, 134, 212, 290, 368]),
	...across(383, [368, 272, 176, 80]),
	...across(428, [60, 154, 248, 342]),
];
const curve = STONES.map(([x, y], i) => {
	if (!i) return `M${x} ${y}`;
	const [px, py] = STONES[i - 1];
	return py === y
		? `L${x} ${y}`
		: `C${px + (px > 210 ? 34 : -34)} ${py + 10} ${x + (x > 210 ? 34 : -34)} ${y - 10} ${x} ${y}`;
}).join("");

/** Space, the Stone Age with the Nile and the Limes, the cities, today. */
const ground = `<defs><linearGradient id="space" x2="0" y2="1"><stop stop-color="#171c46"/><stop offset="1" stop-color="#3f5c9c"/></linearGradient><linearGradient id="sand" x2="0" y2="1"><stop stop-color="#efd9a4"/><stop offset="1" stop-color="#d9b06a"/></linearGradient></defs>
	<rect width="${WIDTH}" height="126" fill="url(#space)"/><g fill="#fff">${Array.from({ length: 34 }, (_, i) => `<circle cx="${(i * 89) % 420}" cy="${(i * 47) % 116}" r="${i % 4 ? 0.9 : 1.7}"/>`).join("")}</g><circle cx="408" cy="8" r="24" fill="#ffd76a"/><circle cx="408" cy="8" r="31" fill="#ffd76a" opacity=".3"/><circle cx="16" cy="82" r="9" fill="#d98452"/><circle cx="398" cy="100" r="12" fill="#e9c27a"/><ellipse cx="398" cy="100" rx="21" ry="5" fill="none" stroke="#f6dfae" stroke-width="3" transform="rotate(-16 398 100)"/>
	<path d="M0 124Q210 102 420 124V250H0Z" fill="#c9d99a"/><path d="M0 124Q210 102 420 124V132Q210 110 0 132Z" fill="#8fb86a"/><path d="M0 148C10 128 44 126 56 148V160H0Z" fill="#8d7a64"/><path d="M14 160C14 140 40 140 42 160Z" fill="#3a2f28"/><path d="M420 196C360 206 330 190 250 200S90 214 0 200" fill="none" stroke="#5aa9d6" stroke-width="13"/><path d="M420 196C360 206 330 190 250 200S90 214 0 200" fill="none" stroke="#cdeaf6" stroke-width="2" stroke-dasharray="14 20" class="stream"/>${at(398, 238, ICONS["gpg5-limes"], 0.34)}${at(88, 152, '<path d="M0 0C2-12 0-24-4-32" stroke="#8a5a2b" stroke-width="4" fill="none"/><path d="M-4-32C-20-38-22-26-22-22-16-28-10-30-4-32 8-38 12-28 12-22 6-28 0-30-4-32Z" fill="#3f8a4a"/>')}
	<path d="M0 252Q210 238 420 252V330H0Z" fill="url(#sand)"/><path d="M8 276L34 250 60 276ZM48 276L66 258 84 276Z" fill="#c9963e"/>
	<path d="M0 328Q210 312 420 328V${HEIGHT}H0Z" fill="#9fcf86"/><path d="M0 404Q210 392 420 406V${HEIGHT}H0Z" fill="#8cc073"/>${at(394, 350, '<path d="M-22 0V-18H22V0Z" fill="#f3dfbf"/><path d="M-26-18L0-32 26-18Z" fill="#b5473a"/><path d="M-4 0V-10H4V0ZM-16-12h7v6h-7ZM9-12h7v6H9Z" fill="#4d6d8c"/>')}${at(398, 444, '<path d="M0 0V-14" stroke="#7d5128" stroke-width="5"/><circle cy="-24" r="14" fill="#4c873a"/>')}
	<path d="${curve}" fill="none" stroke="#7d5a30" stroke-width="15" stroke-linecap="round" opacity=".35"/><path d="${curve}" fill="none" stroke="#fbeec6" stroke-width="11" stroke-linecap="round"/>`;

function stones(state: TrailState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = STONES[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			const base = `<circle r="20" fill="${complete ? "#fffdf6" : "#e9dfc8"}" stroke="${complete ? "#e0a92e" : "#b7a884"}" stroke-width="${complete ? 3.5 : 2}"/>`;
			const inside = complete
				? `<g class="${fresh}"><g transform="scale(.31)">${ICONS[lesson.id]}</g></g>`
				: `<g opacity=".22"><g transform="scale(.31)">${ICONS[lesson.id]}</g></g>`;
			const here =
				lesson === next
					? `<circle r="24" fill="none" stroke="#ffc53d" stroke-width="4" class="pulse"/>`
					: "";
			return at(
				x,
				y,
				`<g class="trail-stone" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title>${here}${base}${inside}</g>`,
			);
		})
		.join("");
}
function map(state: TrailState): string {
	const { stages, lessons, done, next, open } = state;
	// With every find in place the two stand beside the last stone.
	const spot = next ? STONES[lessons.indexOf(next)] : [295, 424];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 12, figure("samira"), 0.21)}${at(spot[0] + 11, spot[1] + 13, figure("toni"), 0.21)}</g>`;
	const areas = stages
		.map((stage) => {
			const { from, to, sign } = AREAS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="top:${((from / HEIGHT) * 100).toFixed(1)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(1)}%"><span>${esc(stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${ground}</svg>${areas}<svg class="stones" ${view}>${stones(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been found. */
function greeting(state: TrailState): string {
	const { arrival, begun, next, lessons, stages, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Fundstücken</p>`;
	const area = (lesson: Lesson) =>
		stages.find((s) => s.lb === lesson.lb)?.title ?? "";
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${esc(area(arrival))}: alles gefunden!` : `Gefunden: ${esc(FINDS[arrival.id].name)}!`}</h1><div class="laid">${findCard(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Reise durch Zeit und Welt!</h1>";
	if (!begun)
		return `${head}${says("samira", "Hallo! Ich bin Samira, elf Jahre alt.")}${says("toni", "Und ich bin Toni, zehn. Komm mit! Aus jeder Lektion nimmst du ein *Fundstück* mit.")}`;
	return `${head}${says("samira", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Alle Fundstücke sind da! Stark!")}${tray}`;
}

export function trailHtml(state: TrailState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const found = lessons.filter((l) => done(l.id)).sort(byTime);
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Bereiche zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${findIcon(AREAS[stage.lb].emblem)}</span><div><h3>${esc(stage.title)}</h3><span class="small">Lernbereich ${stage.lb}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${found.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Deine Zeitleiste</h2><div class="album-strip" tabindex="0" role="group" aria-label="Fundstücke, das Älteste zuerst">${found.map((l) => findCard(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing an area shows its lessons; the list of all stays one tap away. */
export function bindTrail(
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
