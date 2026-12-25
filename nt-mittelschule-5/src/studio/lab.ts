// The start page: a laboratory cut open like a doll's house. Each floor holds
// the lessons of one Lernbereich on its shelves. A finished lesson puts its
// experiment on the shelf and on the child's own table. Drawn from progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { EXHIBITS, exhibitCard, exhibitIcon } from "./exhibits";
import { ICONS } from "./icons";
import { figure, NAMES, portrait, type Who } from "./people";
import { rich } from "./rich";
import { at } from "./scenes/picture";

export interface LabState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its experiment. */
	arrival?: Lesson;
	open: string;
	notice: string;
	levelSelect: string;
}
const [WIDTH, HEIGHT] = [420, 460];

interface Room {
	/** Upper and lower edge in the house. */
	from: number;
	to: number;
	sign: "left" | "right";
	/** The lesson whose exhibit marks the room in the list. */
	emblem: string;
}
export const ROOMS: Record<number, Room> = {
	1: { from: 0, to: 92, sign: "left", emblem: "nt5-geraete-und-protokoll" },
	2: { from: 92, to: 232, sign: "right", emblem: "nt5-spektral-und-koerperfarben" },
	3: { from: 232, to: 372, sign: "left", emblem: "nt5-organsysteme-ueberblick" },
	4: { from: 372, to: 460, sign: "right", emblem: "nt5-trennverfahren" },
};
const shelf = (y: number, count: number, from = 40, to = 380): [number, number][] =>
	Array.from({ length: count }, (_, i) => [
		Math.round(from + ((to - from) * i) / (count - 1)),
		y,
	]);
/** The places on the shelves in the order of the lessons. */
export const PLACES: [number, number][] = [
	...shelf(62, 5, 64, 356),
	...shelf(148, 7, 34, 386),
	...shelf(202, 6, 60, 360),
	...shelf(288, 5, 60, 360),
	...shelf(342, 4, 90, 330),
	...shelf(428, 5, 64, 356),
];
const board = (y: number): string =>
	`<path d="M10 ${y}H410" stroke="#8a5a33" stroke-width="8" stroke-linecap="round"/><path d="M12 ${y - 2.5}H408" stroke="#c98f5a" stroke-width="2.5" stroke-linecap="round"/><path d="M30 ${y + 4}v7M390 ${y + 4}v7" stroke="#6b4526" stroke-width="5"/>`;
const flask = (colour: string): string =>
	`<path d="M-4-22V-10L-13 4a4 4 0 0 0 4 6H9a4 4 0 0 0 4-6L4-10V-22" fill="#eef7fa" stroke="#7f9fb0" stroke-width="2"/><path d="M-8-3H8l5 8a3 3 0 0 1-3 5H-10a3 3 0 0 1-3-5Z" fill="${colour}"/>`;
const beam = (y: number): string =>
	`<rect y="${y - 4}" width="420" height="8" fill="#5b6f86"/><path d="M0 ${y - 3}H420" stroke="#8fa6bd" stroke-width="2"/>`;
/** Laboratory, sun room, body room, store for materials. */
const house = `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#7cc2ea"/><stop offset="1" stop-color="#fdeec0"/></linearGradient></defs>
	<rect width="420" height="92" fill="#d7e9ee"/><path d="M0 24H420M0 48H420M0 72H420M60 0V92M120 0V92M180 0V92M240 0V92M300 0V92M360 0V92" stroke="#bcd5dc" stroke-width="1.5"/><rect x="238" y="6" width="112" height="30" rx="3" fill="#2f6a52" stroke="#8a5a33" stroke-width="3"/><path d="M248 28Q262 10 276 20T304 16T338 12" stroke="#f6f9e8" stroke-width="2" fill="none"/>${at(384, 26, flask("#e5763a"), 0.8)}${at(406, 28, flask("#2f8f8b"), 0.6)}
	<rect y="92" width="420" height="140" fill="url(#sky)"/><circle cx="40" cy="124" r="21" fill="#ffc53d"/><circle cx="40" cy="124" r="30" fill="#ffc53d" opacity=".3"/><g fill="#fff" opacity=".85"><path d="M120 122a9 9 0 0 1 4-17 14 14 0 0 1 26-3 10 10 0 0 1 14 9 7 7 0 0 1 0 11Z"/><path d="M212 116a6 6 0 0 1 3-12 9 9 0 0 1 17-2 7 7 0 0 1 9 6 5 5 0 0 1 0 8Z"/></g><path d="M0 224C80 206 150 214 220 222S360 226 420 208V232H0Z" fill="#9ccb7c"/><path d="M105 92V232M210 92V232M315 92V232" stroke="#fff" stroke-width="3" opacity=".6"/>
	<rect y="232" width="420" height="140" fill="#f8e2d8"/><path d="M0 356H420V372H0Z" fill="#d9b7a4"/><g opacity=".8">${at(392, 262, '<path d="M-8-16a8 9 0 0 1 16 0c0 5-3 6-4 9H-4c-1-3-4-4-4-9Z" fill="#fffaf0" stroke="#b59a80" stroke-width="2"/><path d="M0-6V14M-10 0H10M-8 6H8M-6 12H6" stroke="#b59a80" stroke-width="3" stroke-linecap="round"/>')}</g><path d="M236 240h84v26h-84Z" fill="#fff" stroke="#e0b9a8" stroke-width="2"/><path d="M242 254h16l5-9 7 17 6-12 4 4h34" stroke="#c23a2b" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
	<rect y="372" width="420" height="88" fill="#dfe6cf"/><path d="M0 386H420M0 402H420M0 418H420M0 434H420" stroke="#cbd5b6" stroke-width="2"/><g stroke="#33415c" stroke-width="1.5"><path d="M26 382h20l-2 22H28Z" fill="#4f9fd0"/><path d="M54 382h20l-2 22H56Z" fill="#f2c14a"/><path d="M82 382h20l-2 22H84Z" fill="#6fae57"/></g><path d="M24 380h24M52 380h24M80 380h24" stroke="#33415c" stroke-width="4" stroke-linecap="round"/>
	${[84, 170, 224, 310, 364, 450].map(board).join("")}${[92, 232, 372].map(beam).join("")}`;

function slots(state: LabState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = PLACES[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			const base = `<rect x="-20" y="-20" width="40" height="40" rx="9" fill="${complete ? "#fffdf6" : "#eef2f0"}" fill-opacity="${complete ? 1 : 0.82}" stroke="${complete ? "#e0a92e" : "#9aa9b0"}" stroke-width="${complete ? 3.5 : 2}" ${complete ? "" : 'stroke-dasharray="5 4"'}/>`;
			const icon = `<g transform="scale(.33)">${ICONS[lesson.id]}</g>`;
			const inside = complete
				? `<g class="${fresh}">${icon}</g>`
				: `<g opacity=".25">${icon}</g>`;
			const here =
				lesson === next
					? `<rect x="-24" y="-24" width="48" height="48" rx="12" fill="none" stroke="#e5763a" stroke-width="4" class="pulse"/>`
					: "";
			return at(
				x,
				y,
				`<g class="slot" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title>${here}${base}${inside}</g>`,
			);
		})
		.join("");
}
function map(state: LabState): string {
	const { stages, lessons, done, next, open } = state;
	// With every experiment in place the two stand beside the last shelf.
	const spot = next ? PLACES[lessons.indexOf(next)] : [392, 428];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 14, figure("nele"), 0.2)}${at(spot[0] + 11, spot[1] + 15, figure("tarek"), 0.2)}</g>`;
	const rooms = stages
		.map((stage) => {
			const { from, to, sign } = ROOMS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="top:${((from / HEIGHT) * 100).toFixed(1)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(1)}%"><span>${esc(stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${house}</svg>${rooms}<svg class="slots" ${view}>${slots(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been added. */
function greeting(state: LabState): string {
	const { arrival, begun, next, lessons, stages, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Versuchen auf dem Tisch</p>`;
	const room = (lesson: Lesson) =>
		stages.find((s) => s.lb === lesson.lb)?.shortTitle ?? "";
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${esc(room(arrival))}: alles geschafft!` : `Neu auf dem Tisch: ${esc(EXHIBITS[arrival.id])}!`}</h1><div class="laid">${exhibitCard(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Dein Versuchslabor</h1>";
	if (!begun)
		return `${head}${says("nele", "Hallo! Ich bin Nele, elf Jahre alt.")}${says("tarek", "Und ich bin Tarek, zehn. Hier darfst du *alles einstellen*! Jeder geschaffte Versuch kommt auf deinen Tisch.")}`;
	return `${head}${says("nele", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Alle Versuche sind geschafft! Stark!")}${tray}`;
}

export function labHtml(state: LabState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Räume zeigen</button>${state.levelSelect}</div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${exhibitIcon(ROOMS[stage.lb].emblem)}</span><div><h3>${esc(stage.title)}</h3><span class="small">Lernbereich ${stage.lb}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Versuchstisch</h2><div class="album-strip" tabindex="0" role="group" aria-label="Geschaffte Versuche">${ready.map((l) => exhibitCard(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a room shows its lessons; the list of all stays one tap away. */
export function bindLab(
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
