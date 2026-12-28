import { esc } from "../practice";
import { at, motif } from "./art";
import { hear, rich } from "./rich";
import type { StudioLesson } from "./types";
import { figure } from "./people";

// The German gloss often explains grammar. Describe the drawn object independently.
const objects: Record<string, string> = {
	dog: "Hund",
	pencil: "Bleistift",
	capitol: "Kapitol",
	fox: "Fuchs",
	cat: "Katze",
	sheep: "Schaf",
	mouse: "Maus",
	eraser: "Radiergummi",
	house: "Haus",
	shoes: "Paar Turnschuhe",
	apple: "Apfel",
	tower: "Hochhaus",
	lamp: "Lampe",
	helmetbike: "Fahrradhelm",
	fireworks: "Feuerwerk",
	wheel: "Riesenrad",

	train: "Zug",
	boat: "Segelboot",
	bench: "Parkbank",
	film: "Filmstreifen",
	phone: "Telefon",
	bridge: "Brücke",
	drum: "Trommel",
	bag: "Koffer",
	coins: "Münzen",
	lock: "Vorhängeschloss",
	key: "Schlüssel",
	sun: "Sonne",
	map: "Karte",
	wave: "Welle",
	backpack: "Rucksack",
	headphones: "Kopfhörer",
	bus: "Bus",
	compass: "Kompass",
	star: "Stern",
	pan: "Pfanne",
	ticket: "Eintritts- oder Fahrkarte",
	calendar: "Kalender",
	mail: "Brief",
	flower: "Narzisse",
	cup: "Tasse",
	bike: "Fahrrad",
	duck: "Ente",
	tree: "Baum",
	ball: "Fußball",
	rain: "Regen",
	chat: "Sprechblase",
	coat: "Jacke",
	mountain: "Berge",
	cloud: "Wolke",
	guitar: "Gitarre",
	cake: "Törtchen",
	clock: "Uhr",
	camera: "Kamera",
	book: "Buch",
	ferry: "Fähre",
};
/** The ferry deck changes with the words on the three lifebuoys. */
function landscape(studio: StudioLesson) {
	const has = (...keys: string[]) =>
		studio.frames.some((f) => keys.includes(f.icon));
	const night = has("star", "fireworks", "lamp");
	const town = has(
		"bus",
		"bridge",
		"train",
		"tower",
		"clock",
		"wheel",
		"house",
		"capitol",
	);
	const sky = night ? "#304678" : town ? "#ffce99" : "#9de2ef";
	const distant = town
		? Array.from({ length: 12 }, (_, i) =>
				at(
					68 * i,
					47 + ((31 * i) % 61),
					`<path fill="#6589ab" d="M0 110V0H64V110Z"/><path fill="#ffedb9" d="M9 10h13v17H9ZM39 10h13v17H39Z"/>`,
				),
			).join("")
		: `<path fill="#629e86" d="M0 100Q90 2 213 80T425 86T674 58T800 76V171H0Z"/>${at(304, 85, motif("beacon"), 0.69)}`;
	return `<rect width="800" height="360" fill="${sky}"/><circle cx="640" cy="51" r="37" fill="${night ? "#fff6dc" : "#ffb74c"}"/>
 ${distant}<path fill="#2b94b0" d="M0 123Q100 88 200 123T400 123T600 123T800 123V310H0Z"/>
 <path stroke="#bce9ed" stroke-width="9" fill="none" d="M0 152Q90 130 200 152T400 152T600 152T800 152M0 232Q90 210 200 232T400 232T600 232T800 232"/>
 <path fill="#d78a56" d="M0 281H800V360H0Z"/><path stroke="#ad5738" stroke-width="4" d="M0 312H800M0 342H800"/>
 <path stroke="#fffae5" stroke-width="13" fill="none" d="M0 188H800M15 188V280M295 188V280M505 188V280M783 188V280"/>
 <path d="M0 9Q400 87 800 9" stroke="#23435b" stroke-width="4" fill="none"/>
 ${Array.from({ length: 13 }, (_, i) => at(40 + i * 60, 16 + 32 * (1 - ((i - 6) / 6) ** 2), `<path d="M-19 0H19L0 27Z" fill="${["#e84c4a", "#fff8d6", "#00897a"][i % 3]}"/>`)).join("")}`;
}
export function pictureHtml(
	studio: StudioLesson,
	index: number,
	interactive = false,
) {
	const motifs = studio.frames
		.map((f, i) => {
			const active = index === i;
			const size = active ? 1.65 : 1.36;
			const found = active && interactive && f.icon === studio.find.icon;
			return `<g transform="translate(${[190, 400, 610][i]} ${active ? 151 : 173})" ${interactive ? `role="button" tabindex="0" data-find="${i}" aria-label="${esc(objects[f.icon])}" aria-pressed="${active}"` : ""}>
			<ellipse cy="${active ? 143 : 121}" rx="71" ry="12" fill="#735532" opacity=".17"/>
			<rect class="rim" x="${active ? -98 : -85}" y="${active ? -98 : -85}" width="${active ? 196 : 170}" height="${active ? 196 : 170}" rx="85" fill="${active ? "#ffdb76" : "#fffaf0"}" stroke="${active ? "#253659" : "#fff"}" stroke-width="7"/>
			${at(0, 0, motif(f.icon), size)}
			${found ? '<circle cy="119" r="31" fill="#e1ffe3"/><path d="M-21 117L-5 132L23 103" stroke="#154838" stroke-width="13" stroke-linecap="round" fill="none"/>' : ""}</g>`;
		})
		.join("");
	return `<svg class="scene" viewBox="0 0 800 360" role="${interactive ? "group" : "img"}" aria-label="${esc(studio.topic + " · " + studio.frames.map((f) => objects[f.icon]).join(", "))}">${landscape(studio)}${at(55, 318, figure("zoe", { right: [37, -91, 45, -118], glance: 1 }), 1.05)}${at(746, 318, figure("kit", { left: [-35, -94, -46, -128], glance: -1 }), 1.05)}${motifs}</svg>`;
}
export function bindPicture(root: HTMLElement, studio: StudioLesson) {
	const tried = new Set<number>();
	function bind() {
		for (const spot of root.querySelectorAll<SVGElement>("[data-find]")) {
			spot.onclick = () => pick(Number(spot.dataset.find));
			spot.onkeydown = (e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					pick(Number(spot.dataset.find), true);
				}
			};
		}
	}
	function pick(i: number, focus = false) {
		tried.add(i);
		const f = studio.frames[i];
		root.querySelector(".frame")!.innerHTML = pictureHtml(studio, i, true);
		bind();
		if (focus) root.querySelector<SVGElement>(`[data-find="${i}"]`)?.focus();
		for (const b of root.querySelectorAll<HTMLElement>("[data-try]")) {
			b.setAttribute("aria-pressed", String(Number(b.dataset.try) === i));
			b.classList.toggle("tried", tried.has(Number(b.dataset.try)));
		}
		root.querySelector("#caption")!.innerHTML =
			`<p>${f.icon === studio.find.icon ? "Gefunden! " : ""}<b lang="en">${esc(f.term)}</b>${hear(f.term)} · ${esc(f.label)}</p><p>${rich(f.text)}</p>`;
	}
	bind();
	for (const b of root.querySelectorAll<HTMLElement>("[data-try]"))
		b.onclick = () => pick(Number(b.dataset.try));
}
