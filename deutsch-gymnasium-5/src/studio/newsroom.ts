// The start page: the house of the "Pausenpost". Each Lernbereich is a room,
// and every finished lesson leaves one thing in it (a level bar, a book, a
// sheet, a proof) and one article in the newspaper. Drawn from stored
// progress only.
import { esc } from "../practice";
import type { Lesson, Stage } from "../types";
import { studioLesson } from "./content";
import { figure, NAMES, portrait, type Who } from "./people";

export const ROOMS: Record<string, string> = {
	sprechen: "Hörstudio",
	lesen: "Archiv",
	schreiben: "Schreibtisch",
	sprache: "Korrektorat",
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
	levelSelect: string;
}

const floor = (colour: string, line: string) =>
	`<path d="M0 226H480V270H0Z" fill="${colour}"/><path d="M0 226H480" stroke="${line}" stroke-width="4"/>`;

function studioRoom(done: boolean[]): string {
	const left = 380 - (done.length * 17) / 2;
	const bars = done
		.map((on, i) => {
			const height = [26, 44, 62, 50, 70, 40, 56, 30][i % 8];
			return `<rect class="${on ? "gain" : "gap"}" x="${left + i * 17}" y="${128 - height}" width="11" height="${height}" rx="4" ${on ? `fill="${["#ffd166", "#f4a340", "#ef7b45"][i % 3]}"` : ""}/>`;
		})
		.join("");
	const foam = Array.from({ length: 30 }, (_, i) => {
		const x = (i % 6) * 40 + 14;
		const y = Math.floor(i / 6) * 40 + 16;
		return `<path d="M${x} ${y}h34v34h-34Z" fill="${(i + Math.floor(i / 6)) % 2 ? "#c98650" : "#d99a63"}"/><path d="M${x + 4} ${y + 27}L${x + 17} ${y + 8}l13 19Z" fill="#b87440" opacity=".55"/>`;
	}).join("");
	return `<rect width="480" height="270" fill="#f0c08c"/>${foam}${floor("#8a5636", "#6f4228")}<rect x="296" y="38" width="162" height="104" rx="12" fill="#2f2a3a"/>${bars}
	<g class="${done.some(Boolean) ? "on-air" : ""}"><rect x="352" y="8" width="50" height="20" rx="8" fill="#5c2b2b"/><circle class="air" cx="377" cy="18" r="6"/></g>
	<g transform="translate(150 258) scale(.98)">${figure("emre", { mood: done.some(Boolean) ? "sing" : "happy", glance: 2, right: [48, -100, 66, -112], left: [-44, -92, -26, -76] })}</g>
	<path d="M40 196H440V212H40Z" fill="#fff1dc"/><path d="M58 212V262M422 212V262" stroke="#6f4228" stroke-width="10"/><path d="M52 212H428V240H52Z" fill="#b56b3e"/>
	<path d="M250 196V176L214 128" stroke="#2f2a3a" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="196" y="100" width="26" height="40" rx="13" fill="#4b4660" transform="rotate(-28 209 120)"/><path d="M200 112l18 10M197 121l18 10" stroke="#8f8aa8" stroke-width="3"/>
	<rect x="318" y="164" width="86" height="32" rx="6" fill="#4b4660"/><g fill="#ffd166"><circle cx="336" cy="180" r="6"/><circle cx="360" cy="180" r="6"/><circle cx="384" cy="180" r="6"/></g>`;
}
function archiveRoom(done: boolean[]): string {
	const colours = ["#e4572e", "#f3a712", "#a8c686", "#669bbc", "#8f5aa8", "#e88fa2", "#3c8d8a"];
	const books = done
		.map((on, i) => {
			const row = i < 7 ? 0 : 1;
			const x = 178 + (i - row * 7) * 37 + row * 14;
			const height = 58 + ((i * 7) % 18);
			const y = (row ? 194 : 104) - height;
			return on
				? `<g class="gain"><rect x="${x}" y="${y}" width="29" height="${height}" rx="3" fill="${colours[i % 7]}"/><path d="M${x} ${y + 12}h29M${x} ${y + height - 12}h29" stroke="#fff" stroke-width="3" opacity=".6"/></g>`
				: `<rect class="gap" x="${x}" y="${y}" width="29" height="${height}" rx="3"/>`;
		})
		.join("");
	return `<rect width="480" height="270" fill="#8fc7c4"/><g fill="#7ab6b3"><path d="M0 0h480v18H0ZM24 40h110v96H24Z"/></g><path d="M30 46h98v84H30Z" fill="#fdf3d8"/><path d="M36 120L62 84l20 22 14-16 26 30Z" fill="#5fa371"/><circle cx="104" cy="68" r="10" fill="#f3a712"/>
	${floor("#a87446", "#805430")}<path d="M160 20H452V226H160Z" fill="#7a4d2c"/><path d="M170 30H442V104H170ZM170 116H442V194H170Z" fill="#563418"/><path d="M170 206H442V226H170Z" fill="#8f5d38"/>${books}
	<path d="M430 226L404 22M468 226L442 22" stroke="#e0b070" stroke-width="7" stroke-linecap="round"/><path d="M426 190h36M421 152h36M417 114h36M412 76h36" stroke="#e0b070" stroke-width="6" stroke-linecap="round"/>
	<g transform="translate(82 252)"><path d="M-54-84C-54-112 40-112 40-84V-20H-54Z" fill="#c8553d"/><path d="M-66-52a14 14 0 0 1 28 0v40h-28ZM30-52a14 14 0 0 1 28 0v40H30Z" fill="#a94431"/><path d="M-42-34H34V-6H-42Z" fill="#de7059"/><g transform="translate(-6 0) scale(.86)">${figure("leila", { seated: true, mood: "happy", glance: 0, left: [-40, -84, -14, -84], right: [36, -84, 10, -84], holds: '<path d="M-30-104L-2-96 26-104V-72L-2-64-30-72Z" fill="#fff8e6"/><path d="M-2-96V-64" stroke="#c9a26a" stroke-width="3"/>' })}</g></g>`;
}
function deskRoom(done: boolean[]): string {
	const sheets = done
		.map((on, i) => {
			const y = 188 - i * 7;
			const shift = [0, 5, -3, 4, -5, 2][i % 6];
			return on
				? `<path class="gain" d="M${362 + shift} ${y}h70l8 7h-70Z" fill="${i % 2 ? "#fff" : "#fbe9cf"}" stroke="#c9a08d" stroke-width="1.500"/>`
				: "";
		})
		.join("");
	const count = done.filter(Boolean).length;
	return `<rect width="480" height="270" fill="#eab6b4"/><path d="M0 0h480v14H0Z" fill="#d59a99"/><rect x="34" y="30" width="150" height="122" rx="6" fill="#fff8f0"/><path d="M44 40h130v102H44Z" fill="#a9d8ea"/><path d="M44 116l30-26 24 18 34-30 42 34v30H44Z" fill="#6aa987"/><circle cx="146" cy="62" r="12" fill="#ffd166"/><path d="M109 40v102M44 91h130" stroke="#fff8f0" stroke-width="7"/>
	<g transform="rotate(-3 330 74)"><path d="M262 34h136v84H262Z" fill="#c98f62"/><path d="M268 40h124v72H268Z" fill="#e2b48a"/><path d="M278 48h30v26h-30Z" fill="#fff"/><path d="M318 46h28v34h-28Z" fill="#ffd166"/><path d="M356 50h28v24h-28Z" fill="#bfe1c9"/><path d="M282 84h40v20h-40Z" fill="#cfe3f5"/><g fill="#d2423a"><circle cx="293" cy="50" r="3"/><circle cx="332" cy="49" r="3"/><circle cx="370" cy="53" r="3"/><circle cx="302" cy="86" r="3"/></g></g>
	${floor("#9b5d55", "#7a443e")}<g transform="translate(226 262)">${figure("juna", { mood: "happy", glance: 0, left: [-42, -88, -20, -78], right: [42, -88, 20, -78] })}</g>
	<path d="M60 196H456V210H60Z" fill="#fff1e4"/><path d="M78 210V264M438 210V264" stroke="#7a443e" stroke-width="10"/><path d="M190 152h76l10 44h-96Z" fill="#4c5a78"/><path d="M174 192h108v6H174Z" fill="#33415c"/><circle cx="228" cy="174" r="6" fill="#e8eefb"/>
	${count ? "" : '<path class="gap" d="M362 190h70l8 6h-70Z"/>'}${sheets}
	<g transform="translate(104 196)"><path d="M-20-26H20L14 0H-14Z" fill="#d96a4b"/><g stroke="#3f8a45" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0-26V${-40 - count * 3}"/>${count > 2 ? '<path d="M0-40Q-18-44-24-58"/>' : ""}${count > 4 ? '<path d="M0-46Q18-50 24-66"/>' : ""}</g><circle cy="${-46 - count * 3}" r="${8 + count / 2}" fill="${count === done.length ? "#ffd166" : "#59a84d"}"/></g>`;
}
function proofRoom(done: boolean[]): string {
	const pages = done
		.map((on, i) => {
			// Eleven proofs on the long line, the others beside Sami.
			const row = i < 11 ? 0 : i < 17 ? 1 : 2;
			const x = [14, 188, 200][row] + (i - [0, 11, 17][row]) * [41, 45, 40][row];
			const y = [32, 88, 144][row];
			return `<g class="${on ? "gain" : ""}" transform="rotate(${[-3, 2, -1, 3, -2][i % 5]} ${x + 16} ${y})"><path ${on ? 'fill="#fffdf6"' : 'class="gap"'} d="M${x} ${y}h33v44h-33Z"/>${on ? `<path d="M${x + 6} ${y + 11}h21M${x + 6} ${y + 18}h17" stroke="#9aa3c0" stroke-width="3"/><path d="M${x + 8} ${y + 32}l6 6 12-14" stroke="#d2423a" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""}<rect x="${x + 13}" y="${y - 6}" width="7" height="12" rx="2" fill="#e0b04c"/></g>`;
		})
		.join("");
	return `<rect width="480" height="270" fill="#a9b3dc"/><path d="M0 0h480v16H0Z" fill="#8f9ac9"/><path d="M0 26Q240 42 480 26M172 86Q326 98 480 86M172 142Q300 154 430 142" stroke="#5f6a99" stroke-width="3" fill="none"/>${pages}${floor("#66698f", "#4b4e74")}
	<g transform="translate(120 264)">${figure("sami", { mood: "happy", glance: 3, right: [46, -96, 70, -112], holds: '<g transform="translate(84 -128)"><circle r="21" fill="#e6f4fb" stroke="#33415c" stroke-width="7"/><path d="M-14 15L-22 24" stroke="#33415c" stroke-width="9" stroke-linecap="round"/></g>' })}</g>
	<path d="M176 200H456V214H176Z" fill="#f4f1ff"/><path d="M194 214V264M438 214V264" stroke="#4b4e74" stroke-width="10"/><g transform="translate(300 200)"><path d="M-70-10L60-10 72-4 60 2H-70Z" fill="#d2423a"/><path d="M60-10L84-4 60 2Z" fill="#f3d2a4"/><path d="M76-6l8 2-8 2Z" fill="#7d1f1c"/><path d="M-84-10h14V2h-14Z" fill="#f2b9b9"/></g><g transform="translate(414 200)"><path d="M-16-40H16L12 0H-12Z" fill="#33415c"/><path d="M-6-40V-70M4-40V-78M12-40V-62" stroke="#f2b632" stroke-width="6" stroke-linecap="round"/></g>`;
}
const DRAW: Record<string, (done: boolean[]) => string> = {
	sprechen: studioRoom,
	lesen: archiveRoom,
	schreiben: deskRoom,
	sprache: proofRoom,
};

const roof = `<svg class="roof" viewBox="0 0 960 150" preserveAspectRatio="none" aria-hidden="true"><path d="M690 66V10h60v80Z" fill="#a94f43"/><path d="M680 4h80v16h-80Z" fill="#7a3d35"/><path d="M0 150L120 40H840L960 150Z" fill="#c8604f"/><path d="M52 102H908M24 128H936M86 72H874" stroke="#a94f43" stroke-width="5"/><path d="M112 34H848V48H112Z" fill="#7a3d35"/></svg>`;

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
		return `<h1>Deine Schülerzeitung</h1>${says("juna", "Ich bin Juna und kümmere mich um Texte.")}${says("emre", "Und ich bin Emre. Mit dir machen wir die Pausenpost. Jede Lektion wird ein Artikel.")}`;
	return "<h1>Deine Schülerzeitung</h1><p>Such dir einen Raum aus. Jede fertige Lektion wird ein Artikel.</p>";
}

export function newsroomHtml(state: NewsroomState): string {
	const { stages, lessons, done, next, open, begun, arrival } = state;
	const of = (id: string) => lessons.filter((l) => l.stage === id);
	const call = !begun ? "Los geht’s" : next ? "Weiter" : "Noch einmal vertiefen";
	return `${state.notice}
	<section class="newsroom"><div class="newsroom-head"><div class="greeting">${greeting(state)}</div><div class="way-on"><button type="button" class="button accent" id="continue">${call} →</button>${next ? `<p class="next">${ROOMS[next.stage]}: ${esc(next.title)}</p>` : ""}</div></div>
	<div class="newsroom-grid"><div class="house">${roof}<p class="house-sign">Redaktion</p><div class="rooms">${stages
		.map((stage) => {
			const flags = of(stage.id).map((l) => done(l.id));
			const count = flags.filter(Boolean).length;
			return `<button type="button" class="room ${count ? "lit" : ""} ${arrival?.stage === stage.id ? "fresh" : ""}" data-stage="${stage.id}" data-room="${stage.id}" aria-pressed="${stage.id === open}"><svg viewBox="0 0 480 270" aria-hidden="true">${DRAW[stage.id]?.(flags) ?? ""}</svg><span class="room-label"><b>${ROOMS[stage.id]}</b><small>${count}/${flags.length}</small><span>${esc(stage.title)}</span></span></button>`;
		})
		.join("")}</div></div>${newspaper(state)}</div></section>
	<div class="path-heading"><h2 id="lessons-title">Lektionen</h2><button type="button" class="button secondary" id="all-rooms" aria-pressed="false">Alle Räume zeigen</button>${state.levelSelect}</div>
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
