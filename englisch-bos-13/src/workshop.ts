import { renderSceneSvg, SCENE_DATA } from "./maps";
import { esc } from "./practice";
import type { Lesson, WorkshopPiece, WorkshopVisual } from "./types";

export function workshopPieces(visual: WorkshopVisual): readonly WorkshopPiece[] {
	if (visual.kind === "scene") return SCENE_DATA[visual.id].pieces;
	return visual.pieces;
}

function pieceButton(piece: WorkshopPiece, marker = "", language?: "en" | "de"): string {
	return `<button type="button" class="explorer-piece" data-piece="${esc(piece.id)}" aria-pressed="false"${language ? ` lang="${language}"` : ""}>${marker}${esc(piece.label)}</button>`;
}

const marker = (number: number): string => `<span class="piece-marker">${number}</span>`;

function clipText(text: string, max = 20): string {
	return text.length <= max ? text : `${text.slice(0, max - 1)}…`;
}

function boardDiagramSvg(
	kind: "board" | "timeline" | "comparison",
	caption: string,
	pieces: WorkshopPiece[],
): string {
	const xs = [92, 260, 428];
	if (kind === "timeline") {
		return `<svg class="workshop-svg diagram-svg" viewBox="0 0 520 120" role="img" aria-label="${esc(caption)}">
			<line x1="36" y1="68" x2="478" y2="68" class="svg-axis"/>
			<path d="M474 60 L492 68 L474 76 Z" class="svg-axis-head"/>
			<text x="36" y="106" class="svg-axis-label">früher</text>
			<text x="492" y="106" text-anchor="end" class="svg-axis-label">später / jetzt</text>
			${pieces
				.slice(0, 3)
				.map(
					(p, i) => `<g class="svg-hotspot" data-map-marker="${esc(p.id)}">
						<circle cx="${xs[i]}" cy="68" r="14" class="svg-node"/>
						<text x="${xs[i]}" y="73" text-anchor="middle" class="svg-node-num">${i + 1}</text>
						<text x="${xs[i]}" y="34" text-anchor="middle" class="svg-card-sub">${esc(clipText(p.label, 22))}</text>
					</g>`,
				)
				.join("")}
		</svg>`;
	}
	if (kind === "comparison") {
		return `<svg class="workshop-svg diagram-svg" viewBox="0 0 520 120" role="img" aria-label="${esc(caption)}">
			<path d="M168 62 H184 M336 62 H352" class="svg-connector"/>
			${pieces
				.slice(0, 3)
				.map(
					(p, i) => `<g class="svg-hotspot" data-map-marker="${esc(p.id)}">
						<rect x="${20 + i * 166}" y="22" width="148" height="78" rx="10" class="svg-card"/>
						<text x="${94 + i * 166}" y="48" text-anchor="middle" class="svg-card-title">${i + 1}</text>
						<text x="${94 + i * 166}" y="72" text-anchor="middle" class="svg-card-sub">${esc(clipText(p.label, 20))}</text>
					</g>`,
				)
				.join("")}
		</svg>`;
	}
	return `<svg class="workshop-svg diagram-svg" viewBox="0 0 520 120" role="img" aria-label="${esc(caption)}">
		<path d="M168 62 H184 M336 62 H352" class="svg-flow-arrow"/>
		${pieces
			.slice(0, 3)
			.map(
				(p, i) => `<g class="svg-hotspot" data-map-marker="${esc(p.id)}">
					<rect x="${20 + i * 166}" y="22" width="148" height="78" rx="10" class="svg-card"/>
					<text x="${94 + i * 166}" y="48" text-anchor="middle" class="svg-card-title">${i + 1}</text>
					<text x="${94 + i * 166}" y="72" text-anchor="middle" class="svg-card-sub">${esc(clipText(p.label, 20))}</text>
				</g>`,
			)
			.join("")}
	</svg>`;
}

/** The words and the contour are aligned so each row doubles as a speaking cue. */
function intonationDiagram(): string {
	return `<svg class="workshop-svg speech-score" viewBox="0 0 420 224" role="img" aria-label="Pause nach issue, Betonung auf exists und share, Tonfolge steigend, steigend, fallend">
		<g class="svg-hotspot" lang="en" data-map-marker="chunking">
			<rect x="4" y="4" width="412" height="62" rx="10" class="svg-card"/>
			<text x="20" y="42">an environmental issue</text>
			<path d="M223 23v24m8-24v24"/>
			<text x="252" y="42">it is a political …</text>
		</g>
		<g class="svg-hotspot" lang="en" data-map-marker="contrast">
			<rect x="4" y="80" width="412" height="62" rx="10" class="svg-card"/>
			<text x="20" y="118">technology <tspan>EXISTS</tspan></text>
			<text x="207" y="118">… willing to <tspan>SHARE</tspan> it</text>
		</g>
		<g class="svg-hotspot" lang="en" data-map-marker="contour">
			<rect x="4" y="156" width="412" height="64" rx="10" class="svg-card"/>
			<path d="M22 184Q68 184 96 167l-10 0m10 0-5 9 M143 184Q189 184 217 167h-10m10 0-5 9 M299 167Q328 167 378 184h-10m10 0-5-9"/>
			<text x="16" y="207">shared data</text>
			<text x="118" y="207">transparent quotas</text>
			<text x="275" y="207">joint maintenance</text>
		</g>
	</svg>`;
}

function renderBars(visual: Extract<WorkshopVisual, { kind: "bars" }>): string {
	// All bars are shares. A common zero-to-100 scale keeps the denominator visible.
	return `<svg class="workshop-svg diagram-svg" viewBox="0 0 420 194" role="img" aria-label="${esc(visual.caption)}">
		${visual.pieces.map((piece, index) => {
			const y = 8 + 62 * index;
			return `<g class="svg-hotspot" data-map-marker="${esc(piece.id)}">
				<text x="10" y="${y + 16}" class="bar-label" lang="en">${esc(piece.label)}</text>
				<text x="410" y="${y + 16}" text-anchor="end" class="bar-label">${piece.value} %</text>
				<rect x="10" y="${y + 26}" width="400" height="20" rx="5" class="svg-card"/>
				<rect x="10" y="${y + 26}" width="${4 * piece.value}" height="20" rx="5" fill="var(--stage-color)"/>
			</g>`;
		}).join("")}
	</svg>`;
}

function illustrate(visual: WorkshopVisual): string {
	if (visual.kind === "scene") {
		const data = SCENE_DATA[visual.id];
		return `<figure class="explorer scene ${visual.id}" aria-labelledby="workshop-visual-caption">${renderSceneSvg(visual.id)}<figcaption id="workshop-visual-caption">${esc(data.caption)}</figcaption><div class="explorer-options scene-pieces">${data.pieces.map((piece, index) => pieceButton(piece, marker(index + 1))).join("")}</div></figure>`;
	}
	if (visual.kind === "bars") {
		return `<figure class="explorer workshop-bars" aria-labelledby="workshop-visual-caption">${renderBars(visual)}<figcaption id="workshop-visual-caption">${esc(visual.caption)}</figcaption><div class="explorer-options">${visual.pieces.map((piece, index) => pieceButton({ ...piece, label: `${piece.label} · ${piece.value} %` }, marker(index + 1), "en")).join("")}</div></figure>`;
	}
	return `<figure class="explorer workshop-${visual.kind}" aria-labelledby="workshop-visual-caption">${visual.kind === "intonation" ? intonationDiagram() : boardDiagramSvg(visual.kind, visual.caption, visual.pieces)}<figcaption id="workshop-visual-caption">${esc(visual.caption)}</figcaption><div class="explorer-options">${visual.pieces.map((piece, index) => pieceButton(piece, marker(index + 1), visual.language ?? "en")).join("")}</div></figure>`;
}

export function renderWorkshop(lesson: Lesson): string {
	return `<section class="panel workshop" aria-labelledby="workshop-title"><h2 id="workshop-title">Entdeckerwerkstatt</h2><p id="workshop-question" class="workshop-question" aria-live="polite">${esc(lesson.workshop.goals[0].label)}</p>${illustrate(lesson.workshop.visual)}<p id="workshop-feedback" class="visual-note" role="status"></p><p id="workshop-status" class="workshop-status">0 von 3 Zielen erreicht.</p><button type="button" class="button secondary" id="workshop-restart" hidden>Werkstatt erneut starten</button></section>`;
}

export function bindWorkshop(lesson: Lesson, container: HTMLElement, complete: () => void): void {
	const workshop = lesson.workshop;
	const buttons = [...container.querySelectorAll<HTMLButtonElement>("[data-piece]")];
	const hotspots = [...container.querySelectorAll<HTMLElement | SVGElement>("[data-map-marker]")];
	const pieces = new Map(workshopPieces(workshop.visual).map((piece) => [piece.id, piece]));
	const question = container.querySelector<HTMLElement>("#workshop-question")!;
	const status = container.querySelector<HTMLElement>("#workshop-status")!;
	const feedback = container.querySelector<HTMLElement>("#workshop-feedback")!;
	const restart = container.querySelector<HTMLButtonElement>("#workshop-restart")!;
	let reached = 0;

	function select(id?: string): void {
		for (const button of buttons)
			button.setAttribute("aria-pressed", String(button.dataset.piece === id));
		for (const mark of hotspots)
			mark.dataset.selected = String(mark.dataset.mapMarker === id);
	}

	function activatePiece(id: string): void {
		const piece = pieces.get(id);
		if (!piece) return;
		select(piece.id);
		const goal = workshop.goals[reached];
		if (!goal) {
			feedback.textContent = piece.note;
			return;
		}
		if (piece.id !== goal.answer) {
			feedback.textContent = `${piece.note} Wähle für dieses Ziel ein anderes Feld.`;
			return;
		}
		reached += 1;
		feedback.textContent = `✓ ${goal.explanation}`;
		status.textContent = `${reached} von ${workshop.goals.length} Zielen erreicht.`;
		const next = workshop.goals[reached];
		question.textContent = next?.label ?? "Werkstatt abgeschlossen.";
		if (!next) {
			restart.hidden = false;
			complete();
		}
	}

	for (const button of buttons) {
		button.addEventListener("click", () => {
			activatePiece(button.dataset.piece ?? "");
		});
	}
	for (const mark of hotspots) {
		mark.addEventListener("click", () => {
			activatePiece(mark.dataset.mapMarker ?? "");
		});
	}

	restart.addEventListener("click", () => {
		reached = 0;
		select();
		status.textContent = "0 von 3 Zielen erreicht.";
		question.textContent = workshop.goals[0].label;
		feedback.textContent = "";
		restart.hidden = true;
		buttons[0]?.focus();
	});
}
