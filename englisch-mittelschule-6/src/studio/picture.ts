import { esc } from "../practice";
import { at, motif } from "./art";
import { hear, rich } from "./rich";
import type { StudioLesson } from "./types";
import { figure } from "./people";

const scenes = [
	["#97d8e6", "#fdeac0", "#4b99ac"],
	["#fbc890", "#ffedce", "#ce7d66"],
	["#a7dce3", "#dbefb6", "#4b9f82"],
	["#c4c2ed", "#ffe1cf", "#8674ab"],
];
function landscape(studio: StudioLesson) {
	const focus = studio.find.icon;
	const index = [
		"castle",
		"mountain",
		"tree",
		"bike",
		"leaf",
		"wave",
		"island",
		"boat",
	].includes(focus)
		? 1
		: ["rain", "snow", "phone", "hat", "bag", "lock"].includes(focus)
			? 3
			: [
						"fire",
						"bus",
						"clock",
						"star",
						"guitar",
						"train",
						"bottle",
						"shoes",
					].includes(focus)
				? 2
				: 0;
	const [sky, far, near] = scenes[index];
	const quay = Array.from({ length: 11 }, (_, i) =>
		at(
			i * 82,
			60 + ((i * 29 + index * 17) % 90),
			`<path d="M-40 160V0L0-24 40 0V160" fill="${far}"/><path d="M-20 12h12v18h-12zM7 12h12v18H7Z" fill="${sky}"/>`,
		),
	).join("");
	return `<rect width="800" height="360" fill="${sky}"/><circle cx="653" cy="58" r="44" fill="#fff2bd"/>${quay}<path d="M0 192Q220 161 485 193T800 181V350H0Z" fill="${near}"/><path d="M0 286H800V360H0Z" fill="#ffe4af"/><path d="M0 318H800M0 348H800" stroke="#e6b474" stroke-width="4"/><path d="M149 4Q400 72 651 4" stroke="#30455b" fill="none" stroke-width="3"/>${Array.from({ length: 13 }, (_, i) => at(160 + i * 40, 6 + 32 * (1 - ((i - 6) / 6) ** 2), `<path d="M-11 0H11L0 21Z" fill="${["#d94438", "#ffd251", "#277d72"][i % 3]}"/>`)).join("")}`;
}
export function pictureHtml(
	studio: StudioLesson,
	index: number,
	interactive = false,
) {
	const motifs = studio.frames
		.map((f, i) => {
			const active = index === i;
			const size = active ? 1.85 : 1.47;
			const found = active && interactive && f.icon === studio.find.icon;
			return `<g transform="translate(${[190, 400, 610][i]} ${active ? 151 : 173})" ${interactive ? `role="button" tabindex="0" data-find="${i}" aria-label="${esc(f.label)}" aria-pressed="${active}"` : ""}>
			<ellipse cy="${active ? 143 : 121}" rx="71" ry="12" fill="#735532" opacity=".17"/>
			<circle class="rim" r="${active ? 105 : 88}" fill="${active ? "#ffdb76" : "#fffaf0"}" stroke="${active ? "#253659" : "#fff"}" stroke-width="7"/>
			${at(0, 0, motif(f.icon), size)}
			${found ? '<path d="M-21 117L-5 132L23 103" stroke="#154838" stroke-width="13" stroke-linecap="round" fill="none"/>' : ""}</g>`;
		})
		.join("");
	return `<svg class="scene" viewBox="0 0 800 360" role="${interactive ? "group" : "img"}" aria-label="${esc(studio.topic + " · " + studio.frames.map((f) => f.label).join(", "))}">${landscape(studio)}${at(55, 318, figure("ella", { right: [37, -91, 45, -118], glance: 1 }), 1.05)}${at(746, 318, figure("jay", { left: [-35, -94, -46, -128], glance: -1 }), 1.05)}${motifs}</svg>`;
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
