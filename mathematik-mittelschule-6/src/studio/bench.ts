// The model of a lesson: a large drawing with points to drag and the controls
// beside it. Every drag has a control and an arrow key that does the same.
import { parseNumber } from "../exercises/checker";
import { fmt, fmtUnit } from "../exercises/format";
import { clampParam, computeReadouts, withChanges } from "../lab/engine";
import type { HandleSpec } from "../lab/svg";
import { labView } from "../lab/visuals";
import type { LabParam, LabValues, Lesson, RangeParam } from "../model/types";
import { calm } from "../motion";
import { esc } from "../practice";
import { rich } from "./rich";
import type { StudioLesson } from "./types";

export interface BenchOptions {
	lesson: Lesson;
	values: LabValues;
	read: StudioLesson["read"];
	/** Show only these controls. */
	only?: string[];
	/** Below the controls, for example a button. */
	below?: string;
	changed: (values: LabValues) => void;
}
const all = <T extends Element = HTMLElement>(root: Element, selector: string): T[] => [
	...root.querySelectorAll<T>(selector),
];

/** Long rows are hard to hit with a finger; there the number can be typed. */
const isLong = (param: RangeParam): boolean =>
	(param.max - param.min) / param.step > 40;
const names = (param: LabParam, values: LabValues): string[] | null =>
	param.type === "choice"
		? param.options.map((option) => option.label)
		: param.type === "range"
			? (param.names?.(values) ?? null)
			: null;
const valueAt = (param: LabParam, index: number): number =>
	param.type === "choice"
		? param.options[index].value
		: param.type === "range"
			? param.min + index * param.step
			: param.value;

function controlHtml(param: LabParam, values: LabValues): string {
	if (param.type === "state") return "";
	const { key, label } = param;
	const words = names(param, values);
	if (words)
		return `<div class="mixer-line" role="group" aria-label="${esc(label)}"><span>${rich(label)}</span>${words
			.map(
				(word, i) =>
					`<button type="button" class="word" data-pick="${key}" data-value="${valueAt(param, i)}">${rich(word)}</button>`,
			)
			.join("")}</div>`;
	if (param.type !== "range") return "";
	const shown = isLong(param)
		? `<span class="exact"><input type="text" inputmode="decimal" autocomplete="off" data-exact="${key}" aria-label="${esc(label)} eintippen" size="6">${param.unit ? `<span>${esc(param.unit)}</span>` : ""}</span>`
		: `<output data-output="${key}" for="slide-${key}"></output>`;
	return `<div class="slider"><label for="slide-${key}">${rich(label)}</label>${shown}<button type="button" class="nudge" data-nudge="${key}" data-by="-1" aria-label="${esc(label)}: weniger">−</button><input type="range" id="slide-${key}" data-slide="${key}" min="${param.min}" max="${param.max}" step="${param.step}"><button type="button" class="nudge" data-nudge="${key}" data-by="1" aria-label="${esc(label)}: mehr">+</button></div>`;
}

/** One arrow-key step: the next slider position, or the next option of a choice. */
export function stepParam(param: LabParam, value: number, direction: number): number {
	if (param.type === "range") return value + direction * param.step;
	if (param.type === "state") return value;
	const last = param.options.length - 1;
	const index = param.options.findIndex((option) => option.value === value);
	return param.options[Math.min(last, Math.max(0, index + direction))].value;
}
const arrows: Record<string, [axis: "x" | "y", direction: number]> = {
	ArrowLeft: ["x", -1],
	ArrowRight: ["x", 1],
	ArrowDown: ["y", -1],
	ArrowUp: ["y", 1],
};

export function drawBench(body: HTMLElement, options: BenchOptions): void {
	const { lesson, read } = options;
	const { lab } = lesson;
	const view = labView(lab.kind);
	const handles: Record<string, HandleSpec> = view.handles ?? {};
	const params = lab.params.filter(
		(param) => !options.only || options.only.includes(param.key),
	);
	let { values } = options;
	const visible = (param: LabParam) => param.showIf?.(values) ?? true;
	body.innerHTML = `<div class="split"><div class="frame model" tabindex="0" role="region" aria-label="Modell, auf kleinen Bildschirmen seitlich verschiebbar"></div><div class="do"><p class="caption" id="reading" role="status"></p><div class="mixer" id="controls"></div>${options.below ?? ""}</div></div>`;
	const frame = body.querySelector(".model") as HTMLElement;
	const reading = body.querySelector("#reading") as HTMLElement;
	const controls = body.querySelector("#controls") as HTMLElement;

	/** Parts with a key that were not there before drop in one after the other. */
	const draw = (first: boolean) => {
		const readouts = computeReadouts(lab, values);
		const focused = document.activeElement
			?.closest?.("[data-handle]")
			?.getAttribute("data-handle");
		const before = new Set(
			all<SVGElement>(frame, "[data-k]").map((part) => part.dataset.k),
		);
		frame.innerHTML = view.render(values, readouts);
		if (!first && !calm())
			all<SVGElement>(frame, "[data-k]")
				.filter((part) => !before.has(part.dataset.k))
				.forEach((part, i) => {
					part.classList.add("born");
					part.style.animationDelay = `${Math.min(i * 22, 420)}ms`;
				});
		if (focused)
			frame
				.querySelector<SVGGElement>(`[data-handle="${focused}"]`)
				?.focus({ preventScroll: true });
		const words = rich(read(values, readouts));
		if (reading.innerHTML !== words) reading.innerHTML = words;
	};
	/** Which controls stand there depends on the choices, so they are compared. */
	let shape = "";
	const paint = () => {
		const now = params
			.filter(visible)
			.map((param) => `${param.key}:${names(param, values)?.join("|") ?? ""}`)
			.join(";");
		if (now !== shape) {
			shape = now;
			const focused = document.activeElement as HTMLElement | null;
			const again =
				focused && controls.contains(focused) && focused.dataset.pick
					? `[data-pick="${focused.dataset.pick}"][data-value="${focused.dataset.value}"]`
					: "";
			const shown = params.filter(visible);
			// From four numbers on, the rows are short: minus, value, plus.
			controls.classList.toggle(
				"many",
				shown.filter((param) => param.type === "range" && !param.names).length > 3,
			);
			controls.innerHTML = shown.map((param) => controlHtml(param, values)).join("");
			bind();
			if (again)
				controls.querySelector<HTMLElement>(again)?.focus({ preventScroll: true });
		}
		for (const button of all(controls, "[data-pick]"))
			button.setAttribute(
				"aria-pressed",
				String(Number(button.dataset.value) === values[button.dataset.pick ?? ""]),
			);
		for (const param of params) {
			if (param.type !== "range") continue;
			const text = fmtUnit(values[param.key], param.unit, param.digits ?? 0);
			const slide = controls.querySelector<HTMLInputElement>(
				`[data-slide="${param.key}"]`,
			);
			if (slide) {
				slide.value = String(values[param.key]);
				slide.setAttribute("aria-valuetext", text);
			}
			const output = controls.querySelector(`[data-output="${param.key}"]`);
			if (output) output.textContent = text;
			const exact = controls.querySelector<HTMLInputElement>(
				`[data-exact="${param.key}"]`,
			);
			if (exact && exact !== document.activeElement)
				exact.value = fmt(values[param.key], param.digits ?? 0);
		}
	};
	const set = (changes: Partial<LabValues>) => {
		const next = withChanges(lab, values, changes);
		// Another choice can bring a shorter list of units: its last one counts.
		for (const param of lab.params) {
			const last = (names(param, next)?.length ?? Number.POSITIVE_INFINITY) - 1;
			if (param.type === "range" && next[param.key] > last) next[param.key] = last;
		}
		if (JSON.stringify(next) === JSON.stringify(values)) return;
		values = next;
		draw(false);
		paint();
		options.changed(values);
	};
	function bind(): void {
		for (const button of all(controls, "[data-pick]"))
			button.addEventListener("click", () =>
				set({ [button.dataset.pick ?? ""]: Number(button.dataset.value) }),
			);
		for (const slide of all<HTMLInputElement>(controls, "[data-slide]"))
			slide.addEventListener("input", () =>
				set({ [slide.dataset.slide ?? ""]: Number(slide.value) }),
			);
		for (const button of all(controls, "[data-nudge]"))
			button.addEventListener("click", () => {
				const param = params.find((p) => p.key === button.dataset.nudge);
				if (param)
					set({
						[param.key]: stepParam(param, values[param.key], Number(button.dataset.by)),
					});
			});
		for (const field of all<HTMLInputElement>(controls, "[data-exact]")) {
			const param = params.find((p) => p.key === field.dataset.exact);
			if (param?.type !== "range") continue;
			// While typing only a value inside the range counts, so 25 does not
			// jump to the smallest value after the first digit.
			field.addEventListener("input", () => {
				const typed = parseNumber(field.value);
				if (typed !== null && clampParam(param, typed) === typed)
					set({ [param.key]: typed });
			});
			field.addEventListener("focus", () => field.select());
			field.addEventListener("change", () => {
				const typed = parseNumber(field.value);
				if (typed !== null) set({ [param.key]: typed });
				field.value = fmt(values[param.key], param.digits ?? 0);
			});
		}
	}

	/* ---------- dragging ---------- */
	let held: { id: string; pointer: number } | null = null;
	const at = (event: PointerEvent): DOMPoint | null => {
		const matrix = frame.querySelector("svg")?.getScreenCTM();
		return matrix
			? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
			: null;
	};
	/** Two points can lie close together; the nearer one is taken. */
	const nearest = (point: DOMPoint): string => {
		let best = "";
		let distance = Number.POSITIVE_INFINITY;
		for (const handle of all<SVGElement>(frame, "[data-handle]")) {
			const dot = handle.querySelector("circle");
			const away = Math.hypot(
				point.x - Number(dot?.getAttribute("cx")),
				point.y - Number(dot?.getAttribute("cy")),
			);
			if (away < distance) [best, distance] = [handle.dataset.handle ?? "", away];
		}
		return best;
	};
	const drag = (event: PointerEvent) => {
		const point = at(event);
		if (held && point) set(handles[held.id].drag(point, values));
	};
	// Inside a scrollable SVG, Chromium can start panning after the first
	// pointermove. Only reserve touches that start on an actual drag handle.
	frame.addEventListener(
		"touchstart",
		(event) => {
			if ((event.target as Element).closest("[data-handle]") && event.cancelable)
				event.preventDefault();
		},
		{ passive: false },
	);
	frame.addEventListener("pointerdown", (event) => {
		const point = at(event);
		if (!point || !(event.target as Element).closest("[data-handle]")) return;
		event.preventDefault();
		held = { id: nearest(point), pointer: event.pointerId };
		frame.setPointerCapture(event.pointerId);
		frame.classList.add("dragging-point");
		frame
			.querySelector<SVGElement>(`[data-handle="${held.id}"]`)
			?.focus({ preventScroll: true });
	});
	frame.addEventListener("pointermove", (event) => {
		if (held?.pointer === event.pointerId) drag(event);
	});
	const drop = (event: PointerEvent) => {
		if (held?.pointer !== event.pointerId) return;
		// Touch devices may coalesce the last move into the release.
		if (event.type === "pointerup") drag(event);
		held = null;
		frame.classList.remove("dragging-point");
	};
	frame.addEventListener("pointerup", drop);
	frame.addEventListener("pointercancel", drop);
	frame.addEventListener("keydown", (event) => {
		const id = (event.target as Element)
			.closest("[data-handle]")
			?.getAttribute("data-handle");
		const arrow = arrows[event.key];
		if (!id || !arrow) return;
		const key = handles[id][arrow[0]];
		const param = lab.params.find((p) => p.key === key);
		if (!param) return;
		event.preventDefault();
		set({ [param.key]: stepParam(param, values[param.key], arrow[1]) });
	});
	draw(true);
	paint();
}
