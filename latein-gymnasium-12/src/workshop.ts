import { bindDiagram, renderDiagram } from "./diagrams";
import { esc, orderOptions } from "./practice";
import type { Lesson, Workshop } from "./types";

export function workshopGoals(
	workshop: Workshop,
	answers: string[],
): boolean[] {
	return workshop.goals.map((goal, i) => answers[i] === goal.answer);
}

function renderWorkshopSvg(): string {
	return `<svg id="workshop-svg" class="workshop-gauge-svg" viewBox="0 0 360 34" role="img" aria-label="Werkstatt-Fortschritt: 0 von 3 Zielen erreicht">
		<rect x="8" y="11" width="282" height="12" rx="6" class="gauge-track"/>
		<rect id="workshop-bar" x="8" y="11" width="0" height="12" rx="6" class="gauge-fill"/>
		<circle cx="102" cy="17" r="9" class="gauge-dot" data-gauge-dot="0" data-done="false"/>
		<text x="102" y="21" text-anchor="middle" class="gauge-num">1</text>
		<circle cx="196" cy="17" r="9" class="gauge-dot" data-gauge-dot="1" data-done="false"/>
		<text x="196" y="21" text-anchor="middle" class="gauge-num">2</text>
		<circle cx="290" cy="17" r="9" class="gauge-dot" data-gauge-dot="2" data-done="false"/>
		<text x="290" y="21" text-anchor="middle" class="gauge-num">3</text>
		<text id="workshop-svg-count" x="328" y="21" text-anchor="middle" class="gauge-count">0/3</text>
	</svg>`;
}

export function renderWorkshop(lesson: Lesson): string {
	return `<section class="panel workshop" aria-labelledby="workshop-title"><h2 id="workshop-title">Deine Entdeckerwerkstatt</h2><p>Erkunde das Schaubild und verbinde anschließend die Bausteine. Erreiche alle drei Ziele. Du kannst jede Auswahl ändern.</p>${renderDiagram(lesson)}<div class="construction">${lesson.workshop.goals.map((goal, i) => `<div class="construction-row" data-goal="${i}"><span class="goal-number" aria-hidden="true">${i + 1}</span><div><label for="workshop-${i}">${esc(goal.label)}</label><div class="word-chain"><span class="word-piece" lang="la">${esc(goal.before)}</span><span aria-hidden="true">→</span><select id="workshop-${i}" data-workshop="${i}"><option value="">Baustein wählen…</option>${orderOptions(goal.options, `${lesson.id}:workshop:${i}`).map((option) => `<option value="${esc(option)}">${esc(option)}</option>`).join("")}</select>${goal.after ? `<span class="word-piece">${esc(goal.after)}</span>` : ""}</div><p class="goal-feedback small" role="status">Ziel noch offen.</p></div></div>`).join("")}</div><div class="workshop-footer">${renderWorkshopSvg()}<p id="workshop-status" role="status">0 von 3 Zielen erreicht.</p></div></section>`;
}

export function bindWorkshop(
	lesson: Lesson,
	container: HTMLElement,
	complete: () => void,
): void {
	bindDiagram(lesson, container);
	const inputs = [
		...container.querySelectorAll<HTMLSelectElement>("[data-workshop]"),
	];
	for (const input of inputs)
		input.addEventListener("change", () => {
			const reached = workshopGoals(
				lesson.workshop,
				inputs.map((entry) => entry.value),
			);
			container
				.querySelectorAll<HTMLElement>("[data-goal]")
				.forEach((row, i) => {
					row.dataset.reached = String(reached[i]);
					row.querySelector(".goal-feedback")!.textContent = reached[i]
						? `✓ ${lesson.workshop.goals[i].explanation}`
						: inputs[i].value
							? "Noch offen. Vergleiche den Baustein mit der Erklärung und dem Material."
							: "Ziel noch offen.";
				});
			const count = reached.filter(Boolean).length;
			const bar = container.querySelector<SVGRectElement>("#workshop-bar");
			if (bar) bar.setAttribute("width", String(Math.round((count / 3) * 282)));
			container
				.querySelectorAll<SVGCircleElement>("[data-gauge-dot]")
				.forEach((dot, i) => dot.setAttribute("data-done", String(reached[i])));
			const countText = container.querySelector("#workshop-svg-count");
			if (countText) countText.textContent = `${count}/3`;
			const svg = container.querySelector("#workshop-svg");
			if (svg) svg.setAttribute("aria-label", `Werkstatt-Fortschritt: ${count} von 3 Zielen erreicht`);
			container.querySelector("#workshop-status")!.textContent =
				`${count} von 3 Zielen erreicht.${count === 3 ? " Werkstatt gespeichert." : ""}`;
			if (count === 3) complete();
		});
}
