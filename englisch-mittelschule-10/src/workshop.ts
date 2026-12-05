import { esc } from "./practice";
import type { DataTable, Diagram, Lesson, Workshop } from "./types";

export function workshopGoals(workshop: Workshop, answers: string[]): boolean[] {
	return workshop.goals.map((goal, index) => answers[index] === goal.answer);
}

function renderDiagram(diagram: Diagram): string {
	return `<figure class="learning-diagram"><figcaption>${esc(diagram.title)}</figcaption><ol class="diagram-row">${diagram.tiles.map((tile) => `<li><strong>${esc(tile.label)}</strong><span>${esc(tile.detail)}</span></li>`).join("")}</ol></figure>`;
}

function renderDataTable(table: DataTable): string {
	const total = table.rows.reduce((sum, row) => sum + row.value, 0);
	return `<figure class="data-figure"><figcaption>${esc(table.title)}</figcaption>
		<table class="data-table"><caption>${esc(table.caption)}</caption><thead><tr>${table.headers.map((header) => `<th scope="col">${esc(header)}</th>`).join("")}</tr></thead>
		<tbody>${table.rows.map((row) => {
			const share = total > 0 ? Math.round((100 * row.value) / total) : 0;
			return `<tr><th scope="row">${esc(row.label)}</th><td>${row.value} ${esc(table.unit)}</td><td><span class="bar-readout">${share}&nbsp;%</span><span class="data-bar" aria-hidden="true"><span style="--bar-size:${share}%"></span></span></td></tr>`;
		}).join("")}</tbody></table></figure>`;
}

function sentencePunctuation(after: string): string {
	return /^[.?!]$/.test(after) ? after : "";
}

export function renderWorkshop(lesson: Lesson): string {
	return `<section class="panel workshop" aria-labelledby="workshop-title"><h2 id="workshop-title">Werkstatt</h2><p>Wähle für jedes Ziel einen Baustein. Du kannst deine Auswahl ändern.</p>
		${lesson.diagram ? renderDiagram(lesson.diagram) : ""}
		${lesson.dataTable ? renderDataTable(lesson.dataTable) : ""}
		<div class="construction">${lesson.workshop.goals.map((goal, index) => {
			const punctuation = sentencePunctuation(goal.after);
			const offset = (lesson.id.length + index) % 3;
			const options = [...goal.options.slice(offset), ...goal.options.slice(0, offset)];
			return `<div class="construction-row" data-goal="${index}"><div><h3 id="goal-${index}">${esc(goal.label)}</h3>
				${goal.before || goal.after ? `<div class="word-chain" lang="en">${goal.before ? `<span class="word-piece">${esc(goal.before)}</span>` : ""}<span class="word-slot" data-slot="${index}" aria-live="polite">___${esc(punctuation)}</span>${goal.after && !punctuation ? `<span class="word-piece">${esc(goal.after)}</span>` : ""}</div>` : ""}
				<div class="chip-group" role="group" aria-labelledby="goal-${index}">${options.map((choice) => `<button type="button" class="chip-option" data-goal-chip="${index}" data-value="${esc(choice)}" aria-pressed="false">${esc(choice)}</button>`).join("")}</div>
				<p class="goal-feedback small" role="status">Ziel noch offen.</p></div></div>`;
		}).join("")}</div>
		<p id="workshop-status" role="status">0 von 3 Zielen erreicht.</p></section>`;
}

export function bindWorkshop(lesson: Lesson, container: HTMLElement, complete: () => void): void {
	const answers = lesson.workshop.goals.map(() => "");
	const status = container.querySelector<HTMLElement>("#workshop-status")!;
	const rows = [...container.querySelectorAll<HTMLElement>("[data-goal]")];
	rows.forEach((row, index) => {
		const buttons = [...row.querySelectorAll<HTMLButtonElement>("[data-goal-chip]")];
		const feedback = row.querySelector<HTMLElement>(".goal-feedback")!;
		const slot = row.querySelector<HTMLElement>("[data-slot]");
		for (const button of buttons) {
			button.addEventListener("click", () => {
				answers[index] = button.dataset.value ?? "";
				for (const option of buttons) option.setAttribute("aria-pressed", String(option === button));
				if (slot) {
					slot.textContent = answers[index] + sentencePunctuation(lesson.workshop.goals[index].after);
					slot.dataset.filled = "true";
				}
				const reached = workshopGoals(lesson.workshop, answers);
				row.dataset.reached = String(reached[index]);
				feedback.textContent = reached[index]
					? `✓ ${lesson.workshop.goals[index].explanation}`
					: "Noch offen. Prüfe die Erklärung oder das Material und wähle erneut.";
				const count = reached.filter(Boolean).length;
				status.textContent = `${count} von 3 Zielen erreicht.${count === 3 ? " Werkstatt gespeichert." : ""}`;
				if (count === 3) complete();
			});
		}
	});
}
