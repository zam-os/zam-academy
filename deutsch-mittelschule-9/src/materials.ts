import conversation from "./audio/werkstatt.mp3?inline";
import radioPlay from "./audio/vor-der-tuer.mp3?inline";
import { esc } from "./practice";
import type { Lesson } from "./types";

const audio = new Map([
	["hoertext-werkstatt", conversation],
	["hoerspiel-wirkung", radioPlay],
]);

const repairs = [
	{ day: "Dienstag", count: 4, hours: 1 },
	{ day: "Donnerstag", count: 9, hours: 2 },
	{ day: "Freitag", count: 6, hours: 1 },
];

const number = new Intl.NumberFormat("de-DE");

function bars(perHour: boolean): string {
	const unit = perHour ? "Hilfen pro Stunde" : "Hilfen pro Termin";
	const scale = perHour ? 6 : 9;
	return `<figcaption>${unit} · Skala 0 bis ${scale}</figcaption><ul class="bars">${repairs
		.map(({ day, count, hours }) => {
			const value = perHour ? count / hours : count;
			const duration = hours === 1 ? "1 Stunde" : `${hours} Stunden`;
			return `<li><strong>${day}</strong><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--width:${(value / scale) * 100}%"></span></span><span>${number.format(value)} <small>· ${duration} geöffnet</small></span></li>`;
		})
		.join("")}</ul>`;
}

function chart(): string {
	return `<div class="chart-switch" role="group" aria-label="Bezugsgröße">
		<button class="button secondary" type="button" data-chart="total" aria-pressed="true">Je Termin</button>
		<button class="button secondary" type="button" data-chart="hour" aria-pressed="false">Je Stunde</button>
		</div><figure class="lesson-chart" aria-live="polite">${bars(false)}</figure>`;
}

function diagram(lesson: Lesson): string {
	const storyboard = lesson.id === "storyboard-und-schnitt";
	return `<figure class="lesson-diagram${storyboard ? " storyboard" : ""}"><figcaption>${esc(lesson.diagram.title)}</figcaption><ol>${lesson.diagram.steps
		.map(({ label, detail }, index) => {
			if (storyboard && index === 2) {
				return `<li><details><summary>Dritte Einstellung aufdecken</summary><strong>${esc(label)}</strong><p>${esc(detail)}</p></details></li>`;
			}
			return `<li><strong>${esc(label)}</strong>${detail ? `<span>${esc(detail)}</span>` : ""}</li>`;
		})
		.join("")}</ol></figure>`;
}

export function renderMaterials(lesson: Lesson): string {
	const clip = audio.get(lesson.id);
	const storyboard = lesson.id === "storyboard-und-schnitt";
	const copy = `<p class="material">${esc(lesson.material)}</p>`;
	const media = clip
		? `<audio controls preload="none" src="${clip}" aria-label="${esc(lesson.materialLabel)}"></audio><details class="transcript"><summary>Transkript lesen</summary>${copy}</details>`
		: storyboard
			? `<p class="small">Überlege, welchen Eindruck die ersten beiden Einstellungen machen. Decke dann die dritte auf.</p><details class="transcript"><summary>Storyboard als Text lesen</summary>${copy}</details>`
			: copy;
	return `<p class="small">${esc(lesson.materialLabel)}</p>${media}${lesson.id === "lesestrategien-grafik" ? chart() : ""}${diagram(lesson)}`;
}

export function bindMaterials(container: HTMLElement): void {
	const chart = container.querySelector(".lesson-chart");
	if (!chart) return;
	const buttons = container.querySelectorAll<HTMLButtonElement>("[data-chart]");
	for (const button of buttons) {
		button.addEventListener("click", () => {
			for (const choice of buttons)
				choice.setAttribute("aria-pressed", String(choice === button));
			chart.innerHTML = bars(button.dataset.chart === "hour");
		});
	}
}
