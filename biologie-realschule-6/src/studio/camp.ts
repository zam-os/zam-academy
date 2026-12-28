// The start page: the research camp by the pond, with one place for every
// Lernbereich. A finished lesson puts its little picture at its stop on the
// map and hangs a print on the line. Everything is drawn from the progress.
import type { Lesson, Stage } from "../model/types";
import { esc } from "../practice";
import { studioLesson } from "./content";
import { ICONS } from "./icons";
import { figure, NAMES, portrait, type Who } from "./people";
import { PRINTS, print, printIcon } from "./prints";
import { rich } from "./rich";
import { duck } from "./scenes/fauna";
import { hedge, meadowFlower } from "./scenes/nature";
import { at } from "./scenes/picture";
import { cloud, grass, tree } from "./scenes/props";

export interface CampState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson that has just brought its print. */
	arrival?: Lesson;
	open: string;
	notice: string;
}
const [WIDTH, HEIGHT] = [600, 640];

interface Area {
	/** Left, top, width and height on the map. */
	box: [number, number, number, number];
	sign: "left" | "right";
	name: string;
	/** The lesson whose drawing marks the place in the list. */
	emblem: string;
}
export const AREAS: Record<number, Area> = {
	1: { box: [0, 40, 290, 248], sign: "left", name: "Forscherwagen", emblem: "b6-mikroskop" },
	2: { box: [292, 40, 308, 250], sign: "right", name: "Garten", emblem: "b6-bluete" },
	3: { box: [0, 290, 352, 350], sign: "left", name: "Weiher", emblem: "b6-amphibien" },
	4: { box: [354, 292, 246, 348], sign: "right", name: "Hecke", emblem: "b6-schutz" },
};
const across = (y: number, xs: number[]): [number, number][] =>
	xs.map((x) => [x, y]);
/** The stops in the order of the lessons. */
export const STOPS: [number, number][] = [
	...across(246, [34, 88, 142, 196, 250]),
	...across(206, [330, 386, 442, 498, 554]),
	...across(264, [554, 498, 442, 386, 330]),
	[250, 346],
	[196, 424],
	[118, 470],
	[34, 420],
	[60, 366],
	[40, 560],
	[126, 596],
	[222, 572],
	[384, 602],
	[444, 612],
	[506, 606],
	[566, 598],
	[562, 536],
	[500, 528],
	[438, 536],
];
const way =
	"M34 246H250C296 246 292 206 330 206H554C590 206 590 264 554 264H330C292 264 276 300 250 346L196 424 118 470C80 470 40 460 34 420 30 398 40 380 60 366 0 430 4 520 40 560L126 596 222 572C280 552 330 600 384 602L444 612 506 606 566 598 562 536 500 528 438 536";

const wagon = `<ellipse cx="0" cy="4" rx="118" ry="9" fill="#000" opacity=".12"/><path d="M-104-92C-100-126 100-126 104-92Z" fill="#8a4a35"/><rect x="-96" y="-94" width="192" height="80" rx="5" fill="#d99a4e"/><path d="M-96-76H96M-96-58H96M-96-40H96" stroke="#b87a34" stroke-width="2.500"/><rect x="-82" y="-80" width="58" height="42" rx="4" fill="#bfe1e8" stroke="#fff6e3" stroke-width="5"/><rect x="44" y="-82" width="36" height="68" rx="3" fill="#7a3d35"/><circle cx="72" cy="-46" r="3" fill="#ffd257"/><rect x="-10" y="-80" width="40" height="42" rx="4" fill="#bfe1e8" stroke="#fff6e3" stroke-width="5"/><g transform="translate(-54 -40) scale(.4)">${ICONS["b6-mikroskop"]}</g><circle cx="-62" cy="-4" r="15" fill="#4a4048"/><circle cx="-62" cy="-4" r="6" fill="#cfc6bd"/><circle cx="14" cy="-4" r="15" fill="#4a4048"/><circle cx="14" cy="-4" r="6" fill="#cfc6bd"/><path d="M44-6h36v6H44ZM40 2h44v6H40Z" fill="#8a6238"/><path d="M-60-122V-144" stroke="#5c4632" stroke-width="4"/><path d="M-60-144L-30-136-60-126Z" fill="#2f8f7b"/>`;
const tent = '<path d="M-64 0L-44-62 0-92 44-62 64 0Z" fill="#fff4dc"/><path d="M-44-62L0-92 44-62 0-52Z" fill="#c2566a"/><path d="M-26 0C-26-34-12-46 0-52 12-46 26-34 26 0Z" fill="#8a5a4a"/><path d="M-26 0C-26-34-12-46 0-52-14-34-14-14-14 0Z" fill="#e8d3ac"/><path d="M26 0C26-34 12-46 0-52 14-34 14-14 14 0Z" fill="#e8d3ac"/><path d="M0-92V-104" stroke="#5c4632" stroke-width="4"/>';
const bed = (x: number, y: number, plants: string): string =>
	`<g transform="translate(${x} ${y})"><rect x="-126" y="-12" width="252" height="24" rx="8" fill="#7a5638"/>${plants}</g>`;
const reeds = (x: number, y: number, s = 1): string =>
	at(
		x,
		y,
		'<path d="M0 0C-2-30-4-50-10-66M6 0V-70M12 0C14-30 18-44 26-56" stroke="#5a8a45" stroke-width="4.500" fill="none" stroke-linecap="round"/><path d="M6-52V-72M-7-50L-10-66" stroke="#7a4a2c" stroke-width="8" stroke-linecap="round"/>',
		s,
	);
/** The line between two trees of the camp. */
const line =
	'<path d="M20 92Q150 118 292 78" fill="none" stroke="#f7ecd2" stroke-width="2.500"/>';
const ground = `<defs><linearGradient id="air" x2="0" y2="1"><stop stop-color="#8fcdec"/><stop offset="1" stop-color="#eef6e4"/></linearGradient><radialGradient id="pond"><stop stop-color="#4f9fc4"/><stop offset="1" stop-color="#7cc0d6"/></radialGradient></defs>
	<rect width="600" height="640" fill="#9fcf82"/><rect width="600" height="120" fill="url(#air)"/><circle cx="560" cy="34" r="17" fill="#ffd257"/>${at(330, 34, cloud(), 0.5)}${at(110, 30, cloud(), 0.4)}
	<path d="M0 96C90 58 180 66 300 92S500 104 600 70V150H0Z" fill="#7fb56a"/><path d="M0 128C160 104 320 118 600 112V640H0Z" fill="#9fcf82"/>
	<path d="M352 640C340 540 372 420 356 330 420 296 520 292 600 304V640Z" fill="#8cc270"/>
	${at(22, 150, tree("#5f9f58"), 0.62)}${at(272, 146, tree("#6aa65a"), 0.5)}${line}
	${at(150, 208, wagon)}
	${at(378, 164, tent, 0.92)}${at(556, 172, tree("#73ad5c"), 0.62)}<g fill="#d2392c"><circle cx="540" cy="86" r="5"/><circle cx="566" cy="74" r="5"/><circle cx="580" cy="96" r="5"/></g>
	<path d="M446 176H524M452 160V184M470 160V184M488 160V184M506 160V184" stroke="#fff4dc" stroke-width="5" stroke-linecap="round"/>
	${bed(442, 234, [-110, -82, -54, -26, 2, 30, 58, 86, 112].map((x, i) => at(x, -8, i % 3 === 1 ? '<path d="M0 0C-8-12-6-20 0-26 6-20 8-12 0 0Z" fill="#4c9a3e"/><circle cx="4" cy="-2" r="4" fill="#d2392c"/>' : '<path d="M0 0C-10-6-12-14-8-20-2-16 0-10 0 0 2-10 6-16 10-18 12-10 8-4 0 0Z" fill="#5fae4a"/>')).join(""))}
	<path d="M24 470C20 392 96 368 178 380 262 372 312 404 306 470 316 546 238 556 160 548 74 560 28 540 24 470Z" fill="#d9c58e"/><path d="M36 468C34 402 104 382 178 392 256 384 298 412 294 468 300 534 234 544 160 538 82 546 40 526 36 468Z" fill="url(#pond)"/>
	<path d="M70 506q18-8 36 0M206 500q18-8 36 0M140 416q16-7 32 0" stroke="#dff1f6" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
	<g fill="#5fa85a"><path d="M232 456a24 12 0 1 0 6-8l-10 8Z"/><path d="M78 432a20 10 0 1 0 5-7l-8 7Z"/></g><circle cx="250" cy="450" r="6" fill="#f7c6d4"/>
	${at(168, 508, duck(), 0.42)}${reeds(276, 408, 0.72)}${reeds(294, 440, 0.6)}${reeds(20, 500, 0.7)}
	<path d="M300 488h44M306 480V502M322 480V504M338 480V502" stroke="#8a6238" stroke-width="7" stroke-linecap="round"/>
	${at(478, 460, hedge(240))}${at(412, 460, hedge(130, "#5f9a4c"))}${at(548, 436, tree("#4f8a45"), 0.74)}${at(418, 420, tree("#6aa65a"), 0.5)}
	${[[378, 532], [408, 572], [530, 572], [588, 492], [300, 616], [176, 624], [586, 630], [86, 632]].map(([x, y], i) => (i % 2 ? grass(x, y, "#5f9f50") : at(x, y, meadowFlower(22, ["#fff", "#f2a9bd", "#ffe08a", "#c9b4ec"][(i / 2) % 4], "#f2b632", 7, 10)))).join("")}
	<path d="${way}" fill="none" stroke="#5b4a2c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".18"/><path d="${way}" fill="none" stroke="#fffdf6" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="1 10"/>`;

function stops(state: CampState): string {
	const { lessons, done, next, arrival } = state;
	return lessons
		.map((lesson, i) => {
			const [x, y] = STOPS[i];
			const complete = done(lesson.id);
			const fresh = arrival?.id === lesson.id ? "drop" : "";
			// A tiny print: tilted, with a white margin.
			const tilt = [-5, 4, -3, 6][i % 4];
			const base = `<rect x="-22" y="-23" width="44" height="46" rx="4" fill="${complete ? "#fffdf6" : "#f2efe2"}" stroke="${complete ? "#e0a92e" : "#9a9c80"}" stroke-width="${complete ? 3 : 2}" ${complete ? "" : 'stroke-dasharray="5 4"'}/>`;
			const icon = `<g transform="scale(.34)" ${complete ? "" : 'opacity=".26"'}>${ICONS[lesson.id]}</g>`;
			const here =
				lesson === next
					? '<circle r="33" fill="none" stroke="#e2552a" stroke-width="4" class="pulse"/>'
					: "";
			return at(
				x,
				y,
				`<g class="stop" data-lesson="${lesson.id}"><title>${esc(lesson.title)}</title>${here}<g transform="rotate(${tilt})"><g class="${fresh}">${base}${icon}</g></g></g>`,
			);
		})
		.join("");
}
function map(state: CampState): string {
	const { stages, lessons, done, next, open } = state;
	// With every print on the line the two rest in front of the wagon.
	const spot = next ? STOPS[lessons.indexOf(next)] : [214, 214];
	const side = spot[0] > 540 ? -1 : 1;
	const pair = `<g class="here">${at(spot[0] + side * 27, spot[1] + 22, figure("romy"), 0.27)}${at(spot[0] + side * 43, spot[1] + 23, figure("malik"), 0.27)}</g>`;
	const areas = stages
		.map((stage) => {
			const { box, sign, name } = AREAS[stage.lb];
			const own = lessons.filter((l) => l.lb === stage.lb);
			const count = own.filter((l) => done(l.id)).length;
			const [left, top, width, height] = box.map((value, i) =>
				((value / (i % 2 ? HEIGHT : WIDTH)) * 100).toFixed(1),
			);
			return `<button type="button" class="site ${sign} ${count === own.length ? "full" : ""}" data-stage="${stage.lb}" data-room="${stage.lb}" aria-pressed="${String(stage.lb) === open}" style="left:${left}%;top:${top}%;width:${width}%;height:${height}%"><span>${esc(name)} <small>${count}/${own.length}</small></span></button>`;
		})
		.join("");
	const view = `viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"`;
	return `<div class="map"><svg ${view}>${ground}</svg>${areas}<svg class="stops" ${view}>${stops(state)}${pair}</svg></div>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${rich(text)}</p></div>`;
/** The first visit introduces the two; a return shows what has been added. */
function greeting(state: CampState): string {
	const { arrival, begun, next, lessons, done } = state;
	const count = lessons.filter((l) => done(l.id)).length;
	const tray = `<p class="tray"><b>${count}</b> von ${lessons.length} Bildern an der Leine</p>`;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.lb === arrival.lb)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${esc(AREAS[arrival.lb].name)}: alles geschafft!` : `Neues Bild: ${esc(PRINTS[arrival.id])}!`}</h1><div class="laid">${print(arrival, studioLesson(arrival.id))}</div>${tray}`;
	}
	const head = "<h1>Willkommen im Forschungscamp!</h1>";
	if (!begun)
		return `${head}${says("romy", "Hallo! Ich bin Romy, elf Jahre alt. Hier am Weiher forschen wir.")}${says("malik", "Und ich bin Malik. Mach mit! Jede Lektion bringt ein *Bild* an deine Leine.")}`;
	return `${head}${says("malik", next ? `Hier forschen wir weiter: ${studioLesson(next.id).topic}.` : "Deine Leine ist voll! Stark!")}${tray}`;
}

export function campHtml(state: CampState): string {
	const { stages, lessons, done, next, open, begun } = state;
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	const ready = lessons.filter((l) => done(l.id));
	return `${state.notice}
	<section class="journey"><div class="journey-text">${greeting(state)}<button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">Nächste Lektion: ${esc(studioLesson(next.id).topic)}</p>` : ""}</div>${map(state)}</section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Orte zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = lessons.filter((l) => l.lb === stage.lb);
			return `<section class="stage" data-stage="${stage.lb}" ${String(stage.lb) === open ? "" : "hidden"}><div class="stage-header"><span class="stage-sign">${printIcon(AREAS[stage.lb].emblem)}</span><div><h3>${esc(stage.shortTitle)}</h3><span class="small">${esc(AREAS[stage.lb].name)} · Lernbereich ${stage.lb}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-line"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong><small>${esc(studioLesson(l.id).topic)}</small>${state.stars(l)}</span></span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>
	${ready.length ? `<section class="album" aria-labelledby="album-title"><h2 id="album-title">Deine Bilderleine</h2><div class="album-strip" tabindex="0" role="group" aria-label="Bilder an der Leine">${ready.map((l) => print(l, studioLesson(l.id))).join("")}</div></section>` : ""}`;
}

/** Choosing a place shows its lessons; the list of all stays one tap away. */
export function bindCamp(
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
