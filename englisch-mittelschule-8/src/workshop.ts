import { esc } from "./practice";
import type { Diagram, Lesson, Workshop } from "./types";

export function workshopGoals(workshop: Workshop, answers: string[]): boolean[] {
	return workshop.goals.map((goal, i) => answers[i] === goal.answer);
}

function renderDiagram(diagram: Diagram): string {
	return `<figure class="learning-diagram"><figcaption>${esc(diagram.title)}</figcaption><ol class="diagram-row">${diagram.tiles.map((tile) => `<li><strong>${esc(tile.label)}</strong><span>${esc(tile.detail)}</span></li>`).join("")}</ol></figure>`;
}

const mapPlaces = {
	canada: { label: "Kanada", description: "Kanada liegt nördlich der zusammenhängenden USA. Englisch und Französisch sind Amtssprachen." },
	usa: { label: "USA", description: "Alaska gehört zu den USA und grenzt im Osten an Kanada. Florida liegt im Südosten der zusammenhängenden USA." },
	jamaica: { label: "Jamaika", description: "Jamaika liegt südlich von Kuba. Englisch ist Amtssprache, daneben ist Jamaikanisch (Patois) verbreitet." },
};

function renderMap(): string {
	return `<figure class="learning-map">
		<figcaption>Nordamerika und Karibik · schematische Karte</figcaption>
		<div class="map-surface" role="img" aria-label="Alaska liegt links im Nordwesten. Kanada liegt nördlich der zusammenhängenden USA. Florida ragt im Südosten ins Meer. Südlich von Florida liegt Kuba. Jamaika liegt südlich von Kuba im Karibischen Meer.">
			<div class="land-shape map-area alaska-shape" data-region="usa"></div>
			<div class="land-shape map-area canada-shape" data-region="canada"></div>
			<div class="land-shape map-area usa-shape" data-region="usa"></div>
			<div class="land-shape mexico-shape"></div>
			<div class="land-shape cuba-shape"></div>
			<div class="land-shape map-area jamaica-shape" data-region="jamaica"></div>
			<span class="map-label map-north" aria-hidden="true">↑ N</span>
			<span class="map-label map-alaska" aria-hidden="true">Alaska (USA)</span>
			<span class="map-label map-canada" aria-hidden="true">Kanada</span>
			<span class="map-label map-usa" aria-hidden="true">USA</span>
			<span class="map-pin map-florida" aria-hidden="true"><span class="map-label">Florida</span></span>
			<span class="map-pin map-cuba" aria-hidden="true"><span class="map-label">Kuba</span></span>
			<span class="map-pin map-jamaica" aria-hidden="true"><span class="map-label">Jamaika</span></span>
			<span class="map-label map-sea" aria-hidden="true">Karibisches Meer</span>
		</div>
		<div class="map-legend" role="group" aria-label="Gebiete auf der Karte hervorheben">${Object.entries(mapPlaces).map(([key, place]) =>
			`<button class="chip-option" data-map-focus="${key}" type="button" aria-pressed="false"><span class="map-key map-key-${key}" aria-hidden="true"></span>${place.label}</button>`).join("")}</div>
		<p class="small" id="map-note" role="status">Wähle ein Gebiet, um es auf der Karte hervorzuheben.</p>
	</figure>`;
}

const timeline = {
	start: "I've helped here since October.",
	duration: "I've helped here for two years.",
};

function renderTimeline(): string {
	return `<div class="timeline-example"><label for="time-focus">Welche Information möchtest du ausdrücken?</label><select id="time-focus">
		<option value="start">Den Startpunkt</option><option value="duration">Die Dauer</option>
	</select><output id="time-example" for="time-focus" lang="en">${timeline.start}</output></div>`;
}

function renderStoryboard(): string {
	return `<figure class="learning-diagram"><figcaption>Was das Bild zeigt und was die Figuren sagen</figcaption>
		<ol class="storyboard">
			<li><strong>Mel wartet</strong><div class="story-picture" aria-hidden="true">🧍 🎟️ 🎟️</div><p lang="en">“I hope Jo saw my message.”</p><small>Mel hält zwei Fahrkarten.</small></li>
			<li><strong>Jo am anderen Halt</strong><div class="story-picture" aria-hidden="true">🚏 📵</div><p lang="en">“Which stop did Mel mean?”</p><small>Jos Handy hat kein Netz.</small></li>
			<li><strong>Der Bus kommt</strong><div class="story-picture" aria-hidden="true">🚍 🏕️</div><p lang="en">“Last bus to the camp.”</p><small>Der Fahrer zeigt ein Schild.</small></li>
		</ol>
	</figure>`;
}

function sentencePunctuation(after: string): string {
	return /^[.?!]$/.test(after) ? after : "";
}

export function renderWorkshop(lesson: Lesson): string {
	return `<section class="panel workshop" aria-labelledby="workshop-title"><h2 id="workshop-title">Werkstatt</h2><p>Wähle für jedes Ziel einen Baustein. Du kannst deine Auswahl ändern.</p>
		${lesson.id === "e8-north-america" ? renderMap() : ""}
		${lesson.id === "e8-comic" ? renderStoryboard() : lesson.diagram ? renderDiagram(lesson.diagram) : ""}
		${lesson.id === "e8-duration" ? renderTimeline() : ""}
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
	const timeFocus = container.querySelector<HTMLSelectElement>("#time-focus");
	const example = container.querySelector<HTMLOutputElement>("#time-example");
	timeFocus?.addEventListener("change", () => {
		if (example) example.value = timeFocus.value === "duration" ? timeline.duration : timeline.start;
	});
	const map = container.querySelector<HTMLElement>(".map-surface");
	const mapNote = container.querySelector<HTMLElement>("#map-note");
	const mapButtons = [...container.querySelectorAll<HTMLButtonElement>("[data-map-focus]")];
	for (const button of mapButtons) {
		button.addEventListener("click", () => {
			if (!map || !mapNote) return;
			const focus = button.dataset.mapFocus as keyof typeof mapPlaces;
			const selected = map.dataset.highlight !== focus;
			map.dataset.highlight = selected ? focus : "";
			for (const option of mapButtons) option.setAttribute("aria-pressed", String(selected && option === button));
			mapNote.textContent = selected ? mapPlaces[focus].description : "Alle Gebiete sind sichtbar.";
		});
	}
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
