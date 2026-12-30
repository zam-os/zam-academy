// The Grade 6 wing of the Versuchslabor: eight thematic rooms stacked in a
// cross-section house. Each finished lesson puts its exhibit on the shelf and
// on the learner's own table. Drawn purely from saved progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { EXHIBITS, exhibitCard, exhibitIcon } from "./exhibits";
import { ICONS } from "./icons";
import { figure, NAMES, portrait, type Who } from "./people";
import { narrow, rich } from "./rich";
import { at } from "./scenes/picture";

export interface LabState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its exhibit. */
	arrival?: Lesson;
	open: string;
	notice: string;
}

const [WIDTH, HEIGHT] = [420, 664];

interface Room {
	/** Upper and lower edge in the house. */
	from: number;
	to: number;
	sign: "left" | "right";
	/** The lesson whose exhibit marks the room in the list. */
	emblem: string;
}

export const ROOMS: Record<number, Room> = {
	1: { from: 0, to: 76, sign: "left", emblem: "c6-forschen" },
	2: { from: 76, to: 208, sign: "right", emblem: "c6-molekuele" },
	4: { from: 208, to: 284, sign: "left", emblem: "nt6-fische" },
	3: { from: 284, to: 360, sign: "right", emblem: "c6-fotosynthese" },
	5: { from: 360, to: 436, sign: "left", emblem: "nt6-pubertaet-hygiene" },
	6: { from: 436, to: 512, sign: "right", emblem: "nt6-kraftmesser" },
	7: { from: 512, to: 588, sign: "left", emblem: "nt6-hebel" },
	8: { from: 588, to: 664, sign: "right", emblem: "nt6-geschwindigkeit" },
};

const shelf = (
	y: number,
	count: number,
	from = 44,
	to = 376,
): [number, number][] =>
	Array.from({ length: count }, (_, i) => [
		count === 1
			? Math.round((from + to) / 2)
			: Math.round(from + ((to - from) * i) / (count - 1)),
		y,
	]);

/** The 38 places on the shelves in the exact order of LESSONS. */
export const PLACES: [number, number][] = [
	// LB 1 (2): Forschen & sicher arbeiten
	...shelf(50, 2, 232, 344),
	// LB 2.1 (11): Wasser & Moleküle (6 on upper shelf, 5 on lower shelf)
	...shelf(126, 6, 40, 380),
	...shelf(180, 5, 58, 362),
	// LB 2.2 (5): Leben im Gewässer
	...shelf(258, 5, 56, 364),
	// LB 2.3 (4): Stoffe im Kreislauf
	...shelf(334, 4, 72, 348),
	// LB 3 (5): Körper & Entwicklung
	...shelf(410, 5, 56, 364),
	// LB 4.1 (2): Kräfte untersuchen
	...shelf(486, 2, 82, 194),
	// LB 4.2 (4): Werkzeuge & Energie
	...shelf(562, 4, 72, 348),
	// LB 4.3 (5): Bewegung & Verkehr
	...shelf(638, 5, 56, 364),
];

const board = (y: number): string =>
	`<path d="M12 ${y}H408" stroke="#855834" stroke-width="7" stroke-linecap="round"/><path d="M14 ${y - 2}H406" stroke="#c58d5a" stroke-width="2" stroke-linecap="round"/>`;
const beam = (y: number): string =>
	`<rect y="${y - 4}" width="420" height="8" fill="#52657a"/><path d="M0 ${y - 3}H420" stroke="#889fb5" stroke-width="2"/>`;

/** Eight rooms of the Grade 6 wing: Lab, Water Lab, Pond, Forest/Soil, Health, Forces, Tools, Motion Track. */
const house = `<defs>
	<linearGradient id="waterRoom" x2="0" y2="1"><stop stop-color="#c8e6f7"/><stop offset="1" stop-color="#eef7fc"/></linearGradient>
	<linearGradient id="pondRoom" x2="0" y2="1"><stop stop-color="#cdeee8"/><stop offset="1" stop-color="#87c8be"/></linearGradient>
</defs>
	<rect width="420" height="76" fill="#d7eaed"/><path d="M0 24H420M0 48H420M70 0V76M140 0V76M210 0V76M280 0V76M350 0V76" stroke="#bad4da" stroke-width="1.5"/>
	<rect y="76" width="420" height="132" fill="url(#waterRoom)"/><path d="M0 104Q70 96 140 104T280 104T420 104" fill="none" stroke="#9ad0ec" stroke-width="3"/>
	<rect y="208" width="420" height="76" fill="url(#pondRoom)"/><path d="M0 242Q70 234 140 242T280 242T420 242" fill="none" stroke="#e4f8f5" stroke-width="3" opacity=".8"/><path d="M366 276C364 252 370 234 378 220M384 276C388 250 386 232 394 218" stroke="#2d7a4f" stroke-width="4" stroke-linecap="round" fill="none"/>
	<rect y="284" width="420" height="76" fill="#e1ecd6"/><rect y="338" width="420" height="22" fill="#8d623b" opacity=".45"/><path d="M24 344C26 322 36 314 48 310" stroke="#3c8244" stroke-width="4" fill="none" stroke-linecap="round"/>
	<rect y="360" width="420" height="76" fill="#f7e7ef"/><path d="M320 374h68v22h-68Z" fill="#fffdf6" stroke="#dfb5c6" stroke-width="2"/><path d="M326 385h14l4-7 6 14 5-10 4 3h23" stroke="#b33864" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
	<rect y="436" width="420" height="76" fill="#fae9dc"/><path d="M24 456H126M24 472H94" stroke="#e3be9e" stroke-width="3" stroke-linecap="round"/>
	<rect y="512" width="420" height="76" fill="#f6ebd2"/><circle cx="386" cy="534" r="14" fill="none" stroke="#b88430" stroke-width="4" stroke-dasharray="6 5"/>
	<rect y="588" width="420" height="76" fill="#e5e9f8"/><rect y="638" width="420" height="26" fill="#5e6878" opacity=".45"/><path d="M24 652h48M104 652h48M184 652h48M264 652h48M344 652h48" stroke="#fff6cf" stroke-width="4" stroke-linecap="round"/>
	${[69, 145, 199, 277, 353, 429, 505, 581, 657].map(board).join("")}
	${[76, 208, 284, 360, 436, 512, 588].map(beam).join("")}`;

function slots(state: LabState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = PLACES[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			const base = `<rect x="-17" y="-17" width="34" height="34" rx="8" fill="${complete ? "#fffdf6" : "#eef2f0"}" fill-opacity="${complete ? 1 : 0.85}" stroke="${complete ? "#d4951c" : "#8d9ea6"}" stroke-width="${complete ? 3.2 : 1.8}" ${complete ? "" : 'stroke-dasharray="4 3"'}/>`;
			const icon = `<g transform="scale(.28)">${ICONS[lesson.id]}</g>`;
			const inside = complete
				? `<g class="${fresh}">${icon}</g>`
				: `<g opacity=".28">${icon}</g>`;
			const here =
				lesson === next
					? `<rect x="-21" y="-21" width="42" height="42" rx="10" fill="none" stroke="#d95b26" stroke-width="3.6" class="pulse"/>`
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
	const spot = next ? PLACES[lessons.indexOf(next)] : [396, 636];
	const pair = `<g class="here">${at(spot[0] - 10, spot[1] + 12, figure("nele"), 0.17)}${at(spot[0] + 10, spot[1] + 13, figure("tarek"), 0.17)}</g>`;
	const rooms = stages
		.map((stage) => {
			const { from, to, sign } = ROOMS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="top:${((from / HEIGHT) * 100).toFixed(2)}%;height:${(((to - from) / HEIGHT) * 100).toFixed(2)}%;left:0;right:0"><span>${esc(stage.shortTitle)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${house}</svg>${rooms}<svg class="slots" ${view}>${slots(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;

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
	const head = "<h1>Dein Versuchslabor · Klasse 6</h1>";
	if (!begun)
		return `${head}${says("nele", "Willkommen im 6.-Klasse-Flügel! Ich bin Nele, zwölf Jahre alt.")}${says("tarek", "Und ich bin Tarek, elf. Acht neue Räume warten – von *Wassermolekülen* bis *Anhalteweg*. Jeder geschaffte Versuch kommt auf deinen Tisch.")}`;
	return `${head}${says("nele", next ? `Hier geht es weiter: ${studioLesson(next.id).topic}.` : "Alle Versuche der 6. Klasse sind geschafft! Stark!")}${tray}`;
}

export function labHtml(state: LabState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Räume zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${exhibitIcon(ROOMS[stage.lb].emblem)}</span><div><h3>${narrow(stage.title)}</h3><span class="small">${esc(stage.lehrplan)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Dein Versuchstisch</h2><div class="album-strip" tabindex="0" role="group" aria-label="Geschaffte Versuche">${ready.map((l) => exhibitCard(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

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
