// The start page: GPG 6 continues Samira and Toni's journey from Grade 5 in a
// new section — across Europe and America, through medieval towns, castles and
// monasteries, right into today's Bavarian municipality.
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
}

const [WIDTH, HEIGHT] = [420, 492];

interface Area {
	from: number;
	to: number;
	sign: "left" | "right";
	emblem: string;
}

export const AREAS: Record<number, Area> = {
	1: { from: 0, to: 112, sign: "left", emblem: "europa" },
	2: { from: 112, to: 224, sign: "right", emblem: "seefahrt" },
	3: { from: 224, to: 386, sign: "left", emblem: "burg" },
	4: { from: 386, to: 492, sign: "right", emblem: "gemeinde" },
};

const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);

/** The 19 stones in LESSONS order (LB 1: 4, LB 2: 5, LB 3: 7, LB 4: 3). */
export const STONES: [number, number][] = [
	// LB 1 (4): Lebensraum Erde — left to right
	...across(72, [60, 160, 260, 360]),
	// LB 2 (5): Zeit und Wandel — right to left
	...across(184, [368, 290, 212, 134, 56]),
	// LB 3 (7): Politik und Gesellschaft — 4 left to right, 3 right to left
	...across(294, [60, 160, 260, 360]),
	...across(354, [320, 210, 100]),
	// LB 4 (3): Lebenswelt — left to right
	...across(452, [94, 210, 326]),
];

const curve = STONES.map(([x, y], i) => {
	if (!i) return `M${x} ${y}`;
	const [px, py] = STONES[i - 1];
	return py === y
		? `L${x} ${y}`
		: `C${px + (px > 210 ? 32 : -32)} ${py + 12} ${x + (x > 210 ? 32 : -32)} ${y - 12} ${x} ${y}`;
}).join("");

/**
 * Four new Grade 6 landscape bands:
 * 1) Ocean, Alps & Andes (Lebensraum Erde)
 * 2) Medieval town wall & gables (Zeit und Wandel)
 * 3) Bavarian river valley with stone castle & abbey (Politik & Gesellschaft)
 * 4) Modern green town with town hall & cycle path (Lebenswelt)
 */
const ground = `<defs>
	<linearGradient id="sea6" x2="0" y2="1"><stop stop-color="#2c669e"/><stop offset="1" stop-color="#5ea4cf"/></linearGradient>
	<linearGradient id="town6" x2="0" y2="1"><stop stop-color="#e8d6b0"/><stop offset="1" stop-color="#d4ba88"/></linearGradient>
	<linearGradient id="valley6" x2="0" y2="1"><stop stop-color="#b9d494"/><stop offset="1" stop-color="#96bc70"/></linearGradient>
	</defs>
	<rect width="${WIDTH}" height="118" fill="url(#sea6)"/>
	<circle cx="386" cy="22" r="14" fill="#ffd76a"/>
	<path d="M0 112L36 52 72 94 118 36 164 102 206 62 246 112Z" fill="#7fa284" opacity=".68"/>
	<path d="M118 36L104 54 128 56Z" fill="#fffdf6" opacity=".82"/>
	<path d="M254 112L310 46 356 82 390 48 420 92V118H254Z" fill="#a88c66" opacity=".65"/>
	<path d="M16 96q16-6 32 0t32 0 32 0M286 98q16-6 32 0t32 0 32 0" stroke="#cdeaf8" stroke-width="2.5" fill="none" opacity=".7"/>
	<path d="M0 112Q210 98 420 112V230H0Z" fill="url(#town6)"/>
	<path d="M14 150V124H30V134H42V124H58V150Z" fill="#b89f78"/>
	<path d="M58 150L78 122 98 150ZM100 150V128H126V150Z" fill="#c47452" opacity=".72"/>
	<path d="M166 152V132H216V152Z" fill="#b89f78" opacity=".6"/>
	<path d="M0 224Q210 210 420 224V392H0Z" fill="url(#valley6)"/>
	<path d="M0 328C110 314 270 338 420 320V336C270 352 110 330 0 342Z" fill="#5aa9d6" opacity=".82"/>
	${at(210, 260, '<path d="M-20 0V-24H-10V-32H-2V-24H6V-32H14V-24H22V0Z" fill="#8d8272"/><path d="M-6 0V-11A6 6 0 0 1 6-11V0Z" fill="#4a3c30"/>', 0.9)}
	${at(382, 262, '<path d="M-24 0V-14H24V0Z" fill="#efe4cc"/><path d="M-10-14V-30H10V-14Z" fill="#efe4cc"/><path d="M-14-30L0-42 14-30Z" fill="#b84a36"/><path d="M-28-14L-10-22H28L24-14Z" fill="#b84a36"/>', 0.9)}
	<path d="M0 386Q210 374 420 386V${HEIGHT}H0Z" fill="#8ac274"/>
	<path d="M0 432Q210 424 420 434V${HEIGHT}H0Z" fill="#7ab366"/>
	${at(40, 424, '<path d="M-20 0V-18H20V0Z" fill="#f5e6c8"/><path d="M-24-18L0-32 24-18Z" fill="#b84a36"/><rect x="-4" y="-10" width="8" height="10" fill="#5c4632"/>')}
	${at(394, 464, '<path d="M0 0V-14" stroke="#7d5128" stroke-width="5"/><circle cy="-24" r="13" fill="#3f7d38"/>')}
	<path d="${curve}" fill="none" stroke="#5c4224" stroke-width="15" stroke-linecap="round" opacity=".32"/>
	<path d="${curve}" fill="none" stroke="#fff6dc" stroke-width="11" stroke-linecap="round"/>`;

function stones(state: TrailState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = STONES[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			const base = `<circle r="20" fill="${complete ? "#fffdf6" : "#ece3ce"}" stroke="${complete ? "#e0a92e" : "#a99c80"}" stroke-width="${complete ? 3.5 : 2}"/>`;
			const icon = `<g transform="scale(.31)">${ICONS[lesson.id]}</g>`;
			const inside = complete
				? `<g class="${fresh}">${icon}</g>`
				: `<g opacity=".26">${icon}</g>`;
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
	const spot = next ? STONES[lessons.indexOf(next)] : [370, 452];
	const pair = `<g class="here">${at(spot[0] - 11, spot[1] + 13, figure("samira"), 0.2)}${at(spot[0] + 11, spot[1] + 14, figure("toni"), 0.2)}</g>`;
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
	const head = "<h1>Weiter durch Welt und Zeit!</h1>";
	if (!begun)
		return `${head}${says("samira", "Hallo! Ich bin Samira, zwölf Jahre alt. Kennst du uns noch aus Klasse 5?")}${says("toni", "Und ich bin Toni, elf. Jetzt geht’s nach Europa, Amerika, ins Mittelalter und ins Rathaus – mit *19 Fundstücken*!")}`;
	return `${head}${says("samira", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Alle 19 Fundstücke sind da! Stark!")}${tray}`;
}

export function trailHtml(state: TrailState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const found = lessons.filter((l) => done(l.id)).sort(byTime);
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Bereiche zeigen</button></div>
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
