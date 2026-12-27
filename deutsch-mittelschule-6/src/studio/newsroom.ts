// The start page: the "Pausenpost" travels in a double-decker, drawn cut open.
// Each Lernbereich is a room of the bus, and every finished lesson leaves one
// thing in it (a sound bar, a book, a postcard, a letter block) and one
// article in the newspaper. Drawn from stored progress only.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { figure, NAMES, portrait, type Who } from "./people";

export const ROOMS: Record<string, string> = {
	sprechen: "Funkdeck",
	lesen: "Lesedeck",
	schreiben: "Schreibabteil",
	sprache: "Wortwerkstatt",
};
export interface NewsroomState {
	stages: Stage[];
	lessons: Lesson[];
	done: (id: string) => boolean;
	stars: (lesson: Lesson) => string;
	next?: Lesson;
	/** False on the very first visit. */
	begun: boolean;
	/** The lesson whose article has just been printed. */
	arrival?: Lesson;
	open: string;
	notice: string;
}

const floor = (colour: string, line: string) =>
	`<path d="M0 236H480V270H0Z" fill="${colour}"/><path d="M0 236H480" stroke="${line}" stroke-width="5"/>`;
/** A bus window; the landscape behind it is the same for a whole deck. */
const outside = (x: number, y: number, w: number, h: number, high: boolean) =>
	`<rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 16}" rx="18" fill="#33415c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${high ? "#bfe6f5" : "#cfeaf0"}"/>${
		high
			? `<g fill="#fff"><ellipse cx="${x + w * 0.3}" cy="${y + h * 0.36}" rx="${w * 0.13}" ry="9"/><ellipse cx="${x + w * 0.36}" cy="${y + h * 0.29}" rx="${w * 0.08}" ry="9"/><ellipse cx="${x + w * 0.78}" cy="${y + h * 0.5}" rx="${w * 0.1}" ry="8"/></g><path d="M${x} ${y + h - 12}Q${x + w * 0.25} ${y + h - 42} ${x + w * 0.5} ${y + h - 14}T${x + w} ${y + h - 20}V${y + h - 10}a10 10 0 0 1-10 10H${x + 10}a10 10 0 0 1-10-10Z" fill="#7fb868"/>`
			: `<path d="M${x} ${y + h * 0.62}Q${x + w * 0.3} ${y + h * 0.34} ${x + w * 0.6} ${y + h * 0.6}T${x + w} ${y + h * 0.5}V${y + h - 10}a10 10 0 0 1-10 10H${x + 10}a10 10 0 0 1-10-10Z" fill="#8cc07c"/><path d="M${x} ${y + h - 22}H${x + w}V${y + h - 10}a10 10 0 0 1-10 10H${x + 10}a10 10 0 0 1-10-10Z" fill="#9aa3b5"/>`
	}`;

function radioDeck(done: boolean[]): string {
	const bars = done
		.map((on, i) => {
			const height = [34, 58, 78, 50, 70, 42][i % 6];
			return `<rect class="${on ? "gain" : "gap"}" x="${270 + i * 29}" y="${126 - height}" width="20" height="${height}" rx="6" ${on ? `fill="${["#ffd166", "#f4a340", "#ef7b45"][i % 3]}"` : ""}/>`;
		})
		.join("");
	const live = done.some(Boolean);
	return `<rect width="480" height="270" fill="#bfe0dc"/><path d="M0 0H480V14H0Z" fill="#93c4be"/>${outside(30, 38, 176, 96, true)}${floor("#5f7d8c", "#465f6b")}
	<rect x="250" y="32" width="206" height="112" rx="14" fill="#2f2a3a"/>${bars}
	<g class="${live ? "on-air" : ""}"><rect x="332" y="8" width="46" height="18" rx="8" fill="#5c2b2b"/><circle class="air" cx="355" cy="17" r="6"/></g>
	<g transform="translate(150 262)">${figure("emre", { mood: live ? "sing" : "happy", glance: 2, right: [48, -100, 66, -112], left: [-44, -92, -26, -76] })}</g>
	<path d="M30 204H450V218H30Z" fill="#fff6e2"/><path d="M46 218H434V246H46Z" fill="#e0703c"/><path d="M60 246V268M420 246V268" stroke="#465f6b" stroke-width="10"/>
	<path d="M254 204V184L216 136" stroke="#2f2a3a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="198" y="106" width="26" height="40" rx="13" fill="#4b4660" transform="rotate(-28 211 126)"/>
	<rect x="312" y="170" width="112" height="34" rx="7" fill="#4b4660"/><g fill="#ffd166"><circle cx="332" cy="187" r="7"/><circle cx="356" cy="187" r="7"/><circle cx="380" cy="187" r="7"/><circle cx="404" cy="187" r="7"/></g>`;
}
function readingDeck(done: boolean[]): string {
	const colours = ["#e4572e", "#f3a712", "#8fae5c", "#4f7fb0", "#8f5aa8", "#e07a92", "#3c8d8a"];
	const books = done
		.map((on, i) => {
			const x = 26 + i * 36 + (i > 5 ? 8 : 0);
			const height = 46 + ((i * 7) % 18);
			const y = 82 - height;
			return on
				? `<g class="gain"><rect x="${x}" y="${y}" width="28" height="${height}" rx="3" fill="${colours[i % 7]}"/><path d="M${x} ${y + 11}h28M${x} ${y + height - 11}h28" stroke="#fff" stroke-width="3" opacity=".6"/></g>`
				: `<rect class="gap" x="${x}" y="${y}" width="28" height="${height}" rx="3"/>`;
		})
		.join("");
	const seat = (x: number) =>
		`<path d="M${x} 150a16 16 0 0 1 16-16H${x + 26}a14 14 0 0 1 14 14V214H${x}Z" fill="#c8553d"/><path d="M${x} 200H${x + 104}a14 14 0 0 1 14 14V232H${x}Z" fill="#a94431"/><path d="M${x + 12} 232V262M${x + 104} 232V262" stroke="#465f6b" stroke-width="9"/>`;
	return `<rect width="480" height="270" fill="#8a6f9c"/><rect y="6" width="480" height="82" fill="#5d4870"/><path d="M8 84H472" stroke="#e0b070" stroke-width="9" stroke-linecap="round"/>${books}${outside(250, 112, 196, 92, true)}${floor("#5f7d8c", "#465f6b")}
	${seat(52)}<g transform="translate(128 266) scale(.94)">${figure("leila", { seated: true, mood: "happy", glance: 0, left: [-40, -84, -14, -84], right: [36, -84, 10, -84], holds: '<path d="M-30-104L-2-96 26-104V-72L-2-64-30-72Z" fill="#fff8e6"/><path d="M-2-96V-64" stroke="#c9a26a" stroke-width="3"/>' })}</g>
	<path d="M222 236V88" stroke="#ffd166" stroke-width="8"/>`;
}
function writingRoom(done: boolean[]): string {
	const cards = done
		.map((on, i) => {
			const row = i < 7 ? 0 : 1;
			const x = (row ? 206 : 178) + (i - row * 7) * 42;
			const y = row ? 84 : 26;
			const art = ["#a9d8ea", "#ffd9a8", "#cfe6c2", "#f4c2cf"][i % 4];
			return `<g class="${on ? "gain" : ""}" transform="rotate(${[-4, 3, -2, 4, -3][i % 5]} ${x + 17} ${y})"><path ${on ? 'fill="#fffdf6"' : 'class="gap"'} d="M${x} ${y}h35v46h-35Z"/>${on ? `<path d="M${x + 4} ${y + 4}h27v18h-27Z" fill="${art}"/><path d="M${x + 6} ${y + 30}h23M${x + 6} ${y + 38}h16" stroke="#9aa3c0" stroke-width="3"/>` : ""}<rect x="${x + 14}" y="${y - 6}" width="7" height="12" rx="2" fill="#d2423a"/></g>`;
		})
		.join("");
	return `<rect width="480" height="270" fill="#f2c9a8"/><path d="M0 0H480V12H0Z" fill="#dba67d"/>${outside(24, 34, 124, 100, false)}<path d="M166 22Q320 34 476 22M194 80Q330 92 470 80" stroke="#8a5a34" stroke-width="3" fill="none"/>${cards}${floor("#8a5a45", "#6b4232")}
	<g transform="translate(236 268)">${figure("juna", { mood: "happy", glance: 0, left: [-42, -88, -20, -78], right: [42, -88, 20, -78] })}</g>
	<path d="M66 202H456V216H66Z" fill="#fff1e4"/><path d="M84 216V268M438 216V268" stroke="#6b4232" stroke-width="10"/>
	<path d="M196 160h80l12 42H184Z" fill="#2f8f7b"/><path d="M178 198h116v7H178Z" fill="#1f6657"/><circle cx="236" cy="182" r="7" fill="#e8f7f2"/>
	<g transform="translate(112 202)"><path d="M-20-28H20L16 0H-16Z" fill="#4f7fb0"/><path d="M-8-28V-62M2-28V-70M12-28V-58" stroke="#f2b632" stroke-width="6" stroke-linecap="round"/></g>
	<g transform="translate(378 202)"><path d="M-52-10H52V0H-52Z" fill="#e07a92"/><path d="M-46-20H46V-10H-46Z" fill="#fffdf6"/><path d="M-50-30H44V-20H-50Z" fill="#4f7fb0"/></g>`;
}
/** Each lesson puts up one letter; all of them together make a sentence. */
export const MOTTO = ["DIE", "PAUSENPOST", "FÄHRT LOS"];
function wordWorkshop(done: boolean[]): string {
	let lesson = 0;
	const blocks = MOTTO.map((row, r) =>
		[...row]
			.map((letter, i) => {
				if (letter === " ") return "";
				const on = done[lesson];
				const colour = ["#ffd98a", "#cfe6fb", "#d7efc9", "#f8cfc4"][lesson % 4];
				lesson += 1;
				const x = 24 + i * 40;
				const y = 18 + r * 46;
				return on
					? `<g class="gain"><rect x="${x}" y="${y + 3}" width="36" height="38" rx="6" fill="#00000030"/><rect x="${x}" y="${y}" width="36" height="38" rx="6" fill="${colour}"/><text x="${x + 18}" y="${y + 20}" text-anchor="middle" dominant-baseline="central" font-family="ui-serif, Georgia, serif" font-size="27" font-weight="700" fill="#2a2430">${letter}</text></g>`
					: `<rect class="gap" x="${x}" y="${y}" width="36" height="38" rx="6"/>`;
			})
			.join(""),
	).join("");
	return `<rect width="480" height="270" fill="#6f86b8"/><path d="M12 8H468V158H12Z" fill="#54699b"/>${blocks}${floor("#4d5674", "#363d57")}
	<g transform="translate(414 268)">${figure("sami", { mood: "happy", glance: -3, left: [-46, -96, -70, -112], holds: '<g transform="translate(-82 -128)"><circle r="21" fill="#e6f4fb" stroke="#33415c" stroke-width="7"/><path d="M14 15L22 24" stroke="#33415c" stroke-width="9" stroke-linecap="round"/></g>' })}</g>
	<path d="M20 204H330V220H20Z" fill="#c98f62"/><path d="M38 220V268M312 220V268" stroke="#363d57" stroke-width="10"/>
	<g transform="translate(84 204)"><path d="M-44 0V-22H44V0Z" fill="#8b93a7"/><path d="M-30-22V-40H-8V-22M8-22V-40H30V-22" fill="#5f6472"/><path d="M44-12H72" stroke="#5f6472" stroke-width="7" stroke-linecap="round"/></g>
	<g transform="translate(244 204)"><path d="M-70-10L60-10 72-4 60 2H-70Z" fill="#d2423a"/><path d="M60-10L84-4 60 2Z" fill="#f3d2a4"/><path d="M76-6l8 2-8 2Z" fill="#7d1f1c"/></g>`;
}
const DRAW: Record<string, (done: boolean[]) => string> = {
	sprechen: radioDeck,
	lesen: readingDeck,
	schreiben: writingRoom,
	sprache: wordWorkshop,
};

const roof = `<svg class="roof" viewBox="0 0 960 118" aria-hidden="true"><path d="M150 44V6M150 6l-16 14M150 6l16 14" stroke="#33415c" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="none" stroke="#e4572e" stroke-width="5" stroke-linecap="round"><path d="M122 10a34 34 0 0 0 0 24M178 10a34 34 0 0 1 0 24"/></g><path d="M700 14h84v32h-84Z" fill="#a5562f"/><path d="M728 14V6h28v8" fill="none" stroke="#6b3419" stroke-width="6"/><path d="M794 20h58v26h-58Z" fill="#3c8d8a"/><path d="M680 46H880" stroke="#33415c" stroke-width="6"/><path d="M0 118V84Q0 44 44 44H890Q960 44 960 104V118Z" fill="#f2b632"/><path d="M8 78Q14 52 44 52H890Q936 52 950 86Z" fill="#fff3cf"/></svg>`;
const chassis = `<svg class="chassis" viewBox="0 0 960 104" aria-hidden="true"><path d="M0 0H960V42Q960 62 940 62H20Q0 62 0 42Z" fill="#f2b632"/><path d="M0 14H960V24H0Z" fill="#fff3cf"/><path d="M936 30h24v18h-24Z" fill="#fffbe6"/><path d="M0 30h16v18H0Z" fill="#c2452f"/><path d="M126 62a66 66 0 0 1 132 0ZM706 62a66 66 0 0 1 132 0Z" fill="#33415c"/><path d="M0 100H960" stroke="#8b93a7" stroke-width="7"/><g class="wheel"><circle cx="192" cy="56" r="44" fill="#22252e"/><circle cx="192" cy="56" r="21" fill="#c9ced9"/><path d="M192 38V74M174 56H210" stroke="#5f6472" stroke-width="6"/></g><g class="wheel"><circle cx="772" cy="56" r="44" fill="#22252e"/><circle cx="772" cy="56" r="21" fill="#c9ced9"/><path d="M772 38V74M754 56H790" stroke="#5f6472" stroke-width="6"/></g></svg>`;

function newspaper(state: NewsroomState): string {
	const finished = state.lessons.filter((l) => state.done(l.id));
	const title = (l: Lesson) => studioLesson(l.id).headline;
	const lead = state.arrival ?? finished[finished.length - 1];
	return `<aside class="paper" aria-label="Deine Ausgabe der Pausenpost"><p class="paper-name">Pausenpost</p><p class="paper-date">Deine Ausgabe · <b>${finished.length}</b> von ${state.lessons.length} Artikeln</p>
	<div class="paper-lead ${lead ? "" : "blank"} ${state.arrival ? "fresh" : ""}"><h2>${lead ? esc(title(lead)) : "Hier steht bald dein erster Artikel."}</h2><i></i><i></i><i></i></div>
	<div class="paper-pages">${state.stages
		.map(
			(stage) =>
				`<div data-stage="${stage.id}"><span>${ROOMS[stage.id]}</span><p>${state.lessons
					.filter((l) => l.stage === stage.id)
					.map((l) => `<i class="${state.done(l.id) ? "on" : ""}"></i>`)
					.join("")}</p></div>`,
		)
		.join("")}</div></aside>`;
}

const says = (who: Who, text: string): string =>
	`<div class="bubble">${portrait(who)}<p><b class="who">${NAMES[who]}</b>${text}</p></div>`;
/** The first visit introduces the two; a return shows the new article. */
function greeting(state: NewsroomState): string {
	const { arrival, begun, lessons, done } = state;
	if (arrival) {
		const whole = lessons
			.filter((l) => l.stage === arrival.stage)
			.every((l) => done(l.id));
		return `<h1>${whole ? `${ROOMS[arrival.stage]} geschafft!` : "Neu in der Pausenpost!"}</h1><div class="clipping"><p class="eyebrow">${ROOMS[arrival.stage]}</p><h3>${esc(studioLesson(arrival.id).headline)}</h3><p>Dein Artikel zu „${esc(arrival.title)}“ steht in der Zeitung.</p></div>`;
	}
	if (!begun)
		return `<h1>Deine Schülerzeitung</h1>${says("leila", "Ich bin Leila. Unsere Schülerzeitung fährt jetzt Bus!")}${says("sami", "Und ich bin Sami. Jede fertige Lektion wird ein Artikel. Fährst du mit?")}`;
	return "<h1>Deine Schülerzeitung</h1><p>Such dir einen Raum im Bus aus. Jede fertige Lektion wird ein Artikel.</p>";
}

export function newsroomHtml(state: NewsroomState): string {
	const { stages, lessons, done, next, open, begun, arrival } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	return `${state.notice}
	<section class="newsroom"><div class="newsroom-head"><div class="greeting">${greeting(state)}</div><div class="way-on"><button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${ROOMS[next.stage]}: ${esc(next.title)}</p>` : ""}</div></div>
	<div class="newsroom-grid"><div class="house">${roof}<p class="house-sign">Redaktionsbus</p><div class="rooms">${stages
		.map((stage) => {
			const flags = of(stage.id).map((l) => done(l.id));
			const count = flags.filter(Boolean).length;
			return `<button type="button" class="room ${count ? "lit" : ""} ${arrival?.stage === stage.id ? "fresh" : ""}" data-stage="${stage.id}" data-room="${stage.id}" aria-pressed="${stage.id === open}"><svg viewBox="0 0 480 270" aria-hidden="true">${DRAW[stage.id]?.(flags) ?? ""}</svg><span class="room-label"><b>${ROOMS[stage.id]}</b><small>${count}/${flags.length}</small><span>${esc(stage.title)}</span></span></button>`;
		})
		.join("")}</div>${chassis}</div>${newspaper(state)}</div></section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Räume zeigen</button></div>
	<div class="stages">${stages
		.map((stage) => {
			const own = of(stage.id);
			return `<section class="stage" data-stage="${stage.id}" ${stage.id === open ? "" : "hidden"}><div class="stage-header"><span class="stage-icon" aria-hidden="true">${stage.icon}</span><div><h3>${ROOMS[stage.id]}</h3><span class="small">${esc(stage.title)}</span></div><span class="stage-count">${own.filter((l) => done(l.id)).length}/${own.length}</span></div><ol>${own
				.map((l, i) => {
					const complete = done(l.id);
					return `<li><button type="button" class="lesson-link ${complete ? "complete" : ""}" data-lesson="${l.id}"><span class="lesson-dot" aria-hidden="true">${complete ? "✓" : i + 1}</span><span><strong>${esc(l.title)}</strong>${state.stars(l)}</span></button></li>`;
				})
				.join("")}</ol></section>`;
		})
		.join("")}</div>`;
}

/** Choosing a room shows its lessons; the list of all rooms stays one tap away. */
export function bindNewsroom(
	main: HTMLElement,
	chosen: (stage: string) => void,
): void {
	const rooms = [...main.querySelectorAll<HTMLElement>("[data-room]")];
	const lists = [...main.querySelectorAll<HTMLElement>(".stage")];
	const every = main.querySelector<HTMLElement>("#all-rooms");
	const show = (stage: string | null) => {
		for (const list of lists)
			list.hidden = stage !== null && list.dataset.stage !== stage;
		for (const room of rooms)
			room.setAttribute("aria-pressed", String(room.dataset.room === stage));
		every?.setAttribute("aria-pressed", String(stage === null));
	};
	for (const room of rooms)
		room.addEventListener("click", () => {
			const stage = room.dataset.room ?? "";
			show(stage);
			chosen(stage);
			main
				.querySelector("#lessons-title")
				?.scrollIntoView({ block: "nearest" });
		});
	every?.addEventListener("click", () =>
		show(
			every.getAttribute("aria-pressed") === "true"
				? (rooms[0]?.dataset.room ?? null)
				: null,
		),
	);
}
