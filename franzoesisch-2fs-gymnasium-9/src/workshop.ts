import { esc } from "./practice";
import { renderFranceMap } from "./france-map";
import type { Lesson, Workshop } from "./types";
export function workshopGoals(
	workshop: Workshop,
	answers: string[],
): boolean[] {
	return workshop.goals.map((goal, i) => answers[i] === goal.answer);
}
export function numberParts(value: number): number[] {
	const n = Math.max(0, Math.min(100, Math.round(value)));
	if (n === 100) return [100];
	if (n >= 80) return [20, 20, 20, 20, ...(n > 80 ? [n - 80] : [])];
	if (n >= 70) return [60, n - 60];
	if (n >= 20 && n % 10) return [Math.floor(n / 10) * 10, n % 10];
	return [n];
}
export function clockLabel(hour: number, minute: number): string {
	const names = [
		"zéro",
		"une",
		"deux",
		"trois",
		"quatre",
		"cinq",
		"six",
		"sept",
		"huit",
		"neuf",
		"dix",
		"onze",
		"douze",
		"treize",
		"quatorze",
		"quinze",
		"seize",
		"dix-sept",
		"dix-huit",
		"dix-neuf",
		"vingt",
		"vingt et une",
		"vingt-deux",
		"vingt-trois",
	];
	const h = Math.max(0, Math.min(23, Math.round(hour)));
	const m = [0, 15, 30, 45].includes(minute) ? minute : 0;
	const base =
		h === 0
			? "minuit"
			: h === 12
				? "midi"
				: `${names[h]} ${h === 1 ? "heure" : "heures"}`;
	return `${base}${m ? ` ${m === 15 ? "quinze" : m === 30 ? "trente" : "quarante-cinq"}` : ""}`;
}
function illustration(lesson: Lesson): string {
	if (lesson.id === "f9-grand-est-strasbourg") return renderFranceMap("strasbourg");
	if (lesson.id === "f9-suisse-francais") return renderFranceMap("suisse");
	if (lesson.id === "f9-versailles-sonnenkoenig") return renderFranceMap("versailles");
	if (lesson.id === "f9-diagramme-decrire")
		return `<figure class="diagram-explorer"><figcaption><strong lang="fr">Le diagramme montre les loisirs des jeunes.</strong> Funktionswortschatz: <span lang="fr">la plupart des élèves</span> (die meisten), <span lang="fr">plusieurs</span> (mehrere), <span lang="fr">quelques</span> (einige), <span lang="fr">on peut conclure que …</span> (man kann folgern, dass …).</figcaption><svg viewBox="0 0 360 180" role="img" aria-label="Balkendiagramm: Sport 60 Prozent, Musik 25 Prozent, Lesen 15 Prozent"><rect x="40" y="30" width="180" height="24" class="bar"/><text x="226" y="47" lang="fr">le sport · 60 %</text><rect x="40" y="70" width="75" height="24" class="bar"/><text x="121" y="87" lang="fr">la musique · 25 %</text><rect x="40" y="110" width="45" height="24" class="bar"/><text x="91" y="127" lang="fr">la lecture · 15 %</text></svg><p class="small" lang="fr">La plupart des élèves font du sport, plusieurs écoutent de la musique et quelques élèves lisent.</p></figure>`;
	if (lesson.workshop.kind === "clock")
		return `<div class="clock-explorer"><svg viewBox="0 0 220 220" role="img" aria-label="Uhr zum Einstellen"><circle cx="110" cy="110" r="95" class="clock-face"/>${Array.from({ length: 12 }, (_, i) => `<text x="${110 + 78 * Math.sin((i * Math.PI) / 6)}" y="${115 - 78 * Math.cos((i * Math.PI) / 6)}" text-anchor="middle">${i || 12}</text>`).join("")}<line id="hour-hand" x1="110" y1="110" x2="110" y2="58"/><line id="minute-hand" x1="110" y1="110" x2="110" y2="30"/><circle cx="110" cy="110" r="5"/></svg><div><label for="clock-hour">Stunde (24 Stunden)</label><input id="clock-hour" type="range" min="0" max="23" value="15"><label for="clock-minute">Minuten</label><select id="clock-minute"><option value="0">00</option><option value="15">15</option><option value="30" selected>30</option><option value="45">45</option></select><p id="clock-readout" lang="fr" aria-live="polite"></p></div></div>`;
	if (lesson.id === "f9-indefinis")
		return `<div class="indefinis-explorer"><p><strong>Déterminants et pronoms indéfinis:</strong></p><ul lang="fr"><li><b>chaque</b> + Nomen im Singular: chaque élève</li><li><b>chacun / chacune</b> allein: chacun travaille</li><li><b>plusieurs / quelques</b>: plusieurs projets, quelques idées</li><li><b>tout / toute / tous / toutes</b>: tous sont prêts</li><li><b>la plupart de</b>: la plupart des élèves</li></ul><p class="small">chaque begleitet ein Nomen, chacun steht allein, tout fasst alle zusammen.</p></div>`;
	return "";
}
export function renderWorkshop(lesson: Lesson): string {
	return `<section class="panel workshop" aria-labelledby="workshop-title"><h2 id="workshop-title">Deine Entdeckerwerkstatt</h2><p>Verbinde die Bausteine. Beobachte, was sich ändert, und erreiche die drei Ziele. Du kannst jede Auswahl ändern.</p>${illustration(lesson)}<div class="construction">${lesson.workshop.goals.map((goal, i) => `<div class="construction-row" data-goal="${i}"><span class="goal-number" aria-hidden="true">${i + 1}</span><div><label for="workshop-${i}">${esc(goal.label)}</label><div class="word-chain"><span class="word-piece" lang="fr">${esc(goal.before)}</span><span aria-hidden="true">→</span><select id="workshop-${i}" data-workshop="${i}"><option value="">Baustein wählen…</option>${[...goal.options.slice(i + 1), ...goal.options.slice(0, i + 1)].map((option) => `<option lang="fr" value="${esc(option)}">${esc(option)}</option>`).join("")}</select>${goal.after ? `<span class="word-piece" lang="fr">${esc(goal.after)}</span>` : ""}</div><p class="goal-feedback small" role="status">Ziel noch offen.</p></div></div>`).join("")}</div><p id="workshop-status" role="status">0 von 3 Zielen erreicht.</p></section>`;
}
export function bindWorkshop(
	lesson: Lesson,
	container: HTMLElement,
	complete: () => void,
): void {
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
			container.querySelector("#workshop-status")!.textContent =
				`${count} von 3 Zielen erreicht.${count === 3 ? " Werkstatt gespeichert." : ""}`;
			if (count === 3) complete();
		});
	for (const button of container.querySelectorAll<HTMLButtonElement>(
		"[data-map-focus]",
	))
		button.addEventListener("click", () => {
			const selected = button.getAttribute("aria-pressed") !== "true";
			for (const other of container.querySelectorAll("[data-map-focus]"))
				other.setAttribute(
					"aria-pressed",
					String(other === button && selected),
				);
			for (const layer of container.querySelectorAll<SVGGElement>(
				"[data-map-layer]",
			))
				layer.style.opacity =
					selected && layer.dataset.mapLayer !== button.dataset.mapFocus
						? "0.18"
						: "1";
		});
	const hour = container.querySelector<HTMLInputElement>("#clock-hour"),
		minute = container.querySelector<HTMLSelectElement>("#clock-minute");
	if (hour && minute) {
		const update = () => {
			const h = Number(hour.value),
				m = Number(minute.value);
			container
				.querySelector("#hour-hand")!
				.setAttribute("transform", `rotate(${h * 30 + m / 2} 110 110)`);
			container
				.querySelector("#minute-hand")!
				.setAttribute("transform", `rotate(${m * 6} 110 110)`);
			container.querySelector("#clock-readout")!.textContent =
				`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} · ${clockLabel(h, m)}`;
		};
		hour.addEventListener("input", update);
		minute.addEventListener("change", update);
		update();
	}
	const number = container.querySelector<HTMLInputElement>("#number-slider");
	if (number) {
		const update = () => {
			const n = Number(number.value);
			container.querySelector("#number-parts")!.innerHTML =
				`<strong>${n} = </strong>${numberParts(n)
					.map((part) => `<span class="number-part">${part}</span>`)
					.join('<span aria-hidden="true"> + </span>')}`;
		};
		number.addEventListener("input", update);
		update();
	}
}
