import podcast from "./audio/podcast.mp3?inline";
import radioPlay from "./audio/hoerspiel.mp3?inline";
import { esc } from "./practice";
import type { Lesson } from "./types";

const audio = new Map([
	["podcast-vernetzen", podcast],
	["hoerspiel-struktur", radioPlay],
]);

// Fictional dataset of a Berufsschule: the same numbers look different
// depending on the reference value, which is what the lesson is about.
const applications = [
	{ job: "Kraftfahrzeugmechatronik", applications: 40, invitations: 12 },
	{ job: "Fachinformatik", applications: 25, invitations: 10 },
	{ job: "Lagerlogistik", applications: 20, invitations: 4 },
	{ job: "Verkauf", applications: 15, invitations: 3 },
];

const number = new Intl.NumberFormat("de-DE");

function bars(share: boolean): string {
	const unit = share ? "Anteil der Einladungen" : "Bewerbungen";
	const scale = 40;
	return `<figcaption>${unit} · Skala 0 bis ${scale}${share ? " %" : ""}</figcaption><ul class="bars">${applications
		.map(({ job, applications: total, invitations }) => {
			const value = share ? (invitations / total) * 100 : total;
			const detail = share
				? `${invitations} von ${total}`
				: `${invitations} Einladungen`;
			return `<li><strong>${job}</strong><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--width:${(value / scale) * 100}%"></span></span><span>${number.format(value)}${share ? " %" : ""} <small>· ${detail}</small></span></li>`;
		})
		.join("")}</ul>`;
}

function chart(): string {
	return `<div class="chart-switch" role="group" aria-label="Bezugsgröße">
		<button class="button secondary" type="button" data-chart="total" aria-pressed="true">Bewerbungen</button>
		<button class="button secondary" type="button" data-chart="share" aria-pressed="false">Anteil der Einladungen</button>
		</div><figure class="lesson-chart" aria-live="polite">${bars(false)}</figure>`;
}

function diagram(lesson: Lesson): string {
	return `<figure class="lesson-diagram"><figcaption>${esc(lesson.diagram.title)}</figcaption><ol>${lesson.diagram.steps
		.map(({ label, detail }) => `<li><strong>${esc(label)}</strong>${detail ? `<span>${esc(detail)}</span>` : ""}</li>`)
		.join("")}</ol></figure>`;
}

export function renderMaterials(lesson: Lesson): string {
	const clip = audio.get(lesson.id);
	const copy = `<p class="material">${esc(lesson.material)}</p>`;
	const media = clip
		? `<audio controls preload="none" src="${clip}" aria-label="${esc(lesson.materialLabel)}"></audio><details class="transcript"><summary>Transkript lesen</summary>${copy}</details>`
		: copy;
	return `<p class="small">${esc(lesson.materialLabel)}</p>${media}${lesson.id === "textmuster-erschliessen" ? chart() : ""}${diagram(lesson)}`;
}

export function bindMaterials(container: HTMLElement): void {
	const chart = container.querySelector(".lesson-chart");
	if (!chart) return;
	const buttons = container.querySelectorAll<HTMLButtonElement>("[data-chart]");
	for (const button of buttons) {
		button.addEventListener("click", () => {
			for (const choice of buttons)
				choice.setAttribute("aria-pressed", String(choice === button));
			chart.innerHTML = bars(button.dataset.chart === "share");
		});
	}
}
