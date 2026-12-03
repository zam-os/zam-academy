import { fmt } from "../exercises/format";
import type { LabValues, ReadoutValues } from "../model/types";
import {
	CELL_PARTS,
	CELL_TYPES,
	CHILDREN,
	DAMAGE,
	DANGERS,
	GENE_STEPS,
	GENOTYPES,
	MITOSIS_PHASES,
	MUTATION_TYPES,
	NEURON_PARTS,
	ORGANELLES,
	PATH_STEPS,
	PLAN_TEXT,
	PRENATAL,
	REACTIONS,
	SAFEGUARDS,
	SITUATIONS,
	STIMULI,
	ZOOM_LEVELS,
	breedingMean,
	cross,
	mutate,
	organelleRate,
	protects,
	retention,
	rulerTime,
} from "./biology";
import { frame, small, title } from "./draw";
import { axes, badge, clip, curve, lines, noteBox, testTube, wrap } from "./draw-cards";
import { arcPath, arrow, circle, line, path, rect, str, text } from "./svg";

/**
 * Drawings of Lernbereich 3 (Zellen, Genetik) and 4.4 (Nervensystem). Each
 * drawing is a pure function of the lab values (and, where a text is long,
 * of a readout); the nt-* classes in styles.css hold the colours that this
 * package adds.
 */

function scale(x: number, w: number, t0: number, t1: number): (t: number) => number {
	return (t) => x + ((t - t0) / (t1 - t0)) * w;
}

function ellipse(cx: number, cy: number, rx: number, ry: number, cls: string): string {
	return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${cls}" />`;
}

// ─── 3.1 Zellen ─────────────────────────────────────────────────────────────

export function cellsDrawing(v: LabValues): string {
	const part = v.part;
	const hl = (i: number) => (i === part ? " hl" : "");
	const mitos = (pts: Array<[number, number]>) => pts.map(([x, y]) => ellipse(x, y, 12, 6, "nt-mito" + hl(4))).join("");
	const plant =
		rect(40, 60, 180, 210, "ch-cell-wall" + hl(5), 'rx="8"') +
		rect(48, 68, 164, 194, "ch-cell-plasma" + hl(2), 'rx="6"') +
		rect(48, 68, 164, 194, "ch-cell-membrane" + hl(1), 'rx="6"') +
		rect(72, 110, 106, 120, "ch-vacuole" + hl(6), 'rx="24"') +
		circle(190, 94, 15, "ch-nucleus-cell" + hl(3)) +
		[
			[64, 90],
			[64, 246],
			[120, 250],
			[176, 248],
			[196, 150],
		]
			.map(([x, y]) => ellipse(x, y, 10, 5, "ch-chloroplast" + hl(7)))
			.join("") +
		mitos([
			[140, 88],
			[196, 206],
		]);
	const animal =
		ellipse(390, 165, 110, 90, "ch-cell-plasma" + hl(2)) +
		ellipse(390, 165, 110, 90, "ch-cell-membrane" + hl(1)) +
		circle(400, 158, 24, "ch-nucleus-cell" + hl(3)) +
		mitos([
			[330, 128],
			[346, 214],
			[452, 206],
			[456, 120],
		]);
	const p = CELL_PARTS[part];
	const verdict = (cell: number, x: number) => (part ? text(x, 306, CELL_TYPES[cell] + (p.has[cell] ? " ✓" : " ✗"), p.has[cell] ? "ph-good" : "ph-warn", "middle") : small(x, 306, CELL_TYPES[cell]));
	return frame(
		part ? `${p.name}: in der Pflanzenzelle ${p.has[0] ? "vorhanden" : "nicht vorhanden"}, in der Tierzelle ${p.has[1] ? "vorhanden" : "nicht vorhanden"}.` : "Noch kein Bestandteil gewählt.",
		title(260, 30, part ? "hervorgehoben: " + p.name : "Pflanzenzelle und Tierzelle") +
			rect(v.cell === 0 ? 28 : 268, 46, v.cell === 0 ? 204 : 244, 238, "ch-select", 'rx="14"') +
			plant +
			animal +
			verdict(0, 130) +
			verdict(1, 390) +
			small(260, 330, "Schema, nicht maßstabsgetreu"),
	);
}

export function respirationDrawing(v: LabValues): string {
	const rate = organelleRate(1, v.light);
	let rays = "";
	for (let i = 0; i < Math.round(v.light / 20); i++) {
		const a = (Math.PI / 6) * i - Math.PI / 12;
		rays += line(50 + 26 * Math.cos(a), 50 + 26 * Math.sin(a), 50 + 40 * Math.cos(a), 50 + 40 * Math.sin(a), "ph-wave-2");
	}
	return frame(
		`Licht ${fmt(v.light, 0)} %: Fotosynthese ${fmt(rate, 0)} %, Zellatmung 60 %. Gewählt: ${ORGANELLES[v.org]}.`,
		circle(50, 50, 22, v.light ? "ph-lamp on" : "ph-lamp") +
			rays +
			rect(30, 96, 460, 160, "ch-cell-plasma", 'rx="20"') +
			rect(30, 96, 460, 160, "ch-cell-membrane", 'rx="20"') +
			ellipse(140, 176, 70, 34, "ch-chloroplast" + (v.org === 1 ? " hl" : "")) +
			small(140, 228, "Blattgrünkorn") +
			ellipse(380, 176, 70, 32, "nt-mito" + (v.org === 2 ? " hl" : "")) +
			path("M330 176 q12 -20 24 0 t24 0 t24 0 t24 0", "nt-mito-line") +
			small(380, 228, "Mitochondrium") +
			arrow(214, 152, 306, 152, "ph-arrow", 2.5) +
			small(260, 140, "Glucose, Sauerstoff") +
			arrow(306, 200, 214, 200, "ph-arrow", 2.5) +
			small(260, 220, "CO₂, Wasser") +
			arrow(380, 256, 380, 284, "ph-arrow-soft", 2) +
			small(380, 298, "Energie für die Zelle") +
			arrow(96, 64, 128, 136, "ph-arrow-soft", 2) +
			small(110, 316, "Fotosynthese " + fmt(rate, 0) + " %") +
			rect(40, 322, 140 * (rate / 100), 10, "ch-progress", 'rx="4"') +
			small(470, 80, v.light ? "Licht: Blattgrünkörner arbeiten" : "Dunkelheit: nur Zellatmung", "end"),
	);
}

function chromosome(x: number, y: number, len: number, cls: string, doubled: boolean): string {
	if (!doubled) return path(`M${x} ${y - len} q5 ${len} 0 ${2 * len}`, cls);
	return line(x - 6, y - len, x + 6, y + len, cls) + line(x + 6, y - len, x - 6, y + len, cls);
}

/** The four chromosomes of the model: a long and a short pair, two colours. */
const CHROMS: Array<[number, string]> = [
	[16, "nt-chrom-a"],
	[16, "nt-chrom-b"],
	[10, "nt-chrom-a"],
	[10, "nt-chrom-b"],
];

/** Loose chromosome threads in a nucleus; doubled: each thread copied into two chromatids lying side by side. */
function threads(cx: number, cy: number, doubled = false): string {
	const thread = (x: number, len: number, cls: string) => path(`M${x} ${cy - 18} q10 ${len} -4 ${len + 10} t6 ${len}`, cls + " thin");
	return CHROMS.map(([len, cls], i) => thread(cx - 30 + i * 18, len, cls) + (doubled ? thread(cx - 25 + i * 18, len, cls) : "")).join("");
}

export function mitosisDrawing(v: LabValues): string {
	const ph = v.phase;
	let body = "";
	const poles = (dx: number) => circle(260 - dx, 166, 5, "ph-dot") + circle(260 + dx, 166, 5, "ph-dot");
	if (ph === 0) body = ellipse(260, 166, 150, 106, "ch-cell-plasma") + ellipse(260, 166, 150, 106, "ch-cell-membrane") + circle(260, 166, 62, "nt-nucleus") + threads(260, 160, true);
	else if (ph === 1)
		body =
			ellipse(260, 166, 150, 106, "ch-cell-plasma") +
			ellipse(260, 166, 150, 106, "ch-cell-membrane") +
			circle(260, 166, 62, "nt-nucleus dashed") +
			poles(130) +
			CHROMS.map(([len, cls], i) => chromosome(226 + i * 22, 150 + (i % 2) * 34, len, cls, true)).join("");
	else if (ph === 2) {
		const ys = [112, 148, 186, 220];
		body =
			ellipse(260, 166, 150, 106, "ch-cell-plasma") +
			ellipse(260, 166, 150, 106, "ch-cell-membrane") +
			poles(130) +
			ys.map((y) => line(130, 166, 254, y, "ph-axis") + line(390, 166, 266, y, "ph-axis")).join("") +
			line(260, 74, 260, 258, "ch-level dashed") +
			CHROMS.map(([len, cls], i) => chromosome(260, ys[i], len * 0.9, cls, true)).join("");
	} else if (ph === 3) {
		const ys = [124, 154, 182, 210];
		body =
			ellipse(260, 166, 170, 100, "ch-cell-plasma") +
			ellipse(260, 166, 170, 100, "ch-cell-membrane") +
			poles(150) +
			ys.map((y) => line(110, 166, 192, y, "ph-axis") + line(410, 166, 328, y, "ph-axis")).join("") +
			CHROMS.map(([len, cls], i) => chromosome(196, ys[i], len * 0.8, cls, false) + chromosome(324, ys[i], len * 0.8, cls, false)).join("") +
			arrow(240, 290, 180, 290, "ph-arrow-soft", 2) +
			arrow(280, 290, 340, 290, "ph-arrow-soft", 2);
	} else if (ph === 4)
		body =
			ellipse(170, 166, 104, 92, "ch-cell-plasma") +
			ellipse(350, 166, 104, 92, "ch-cell-plasma") +
			path("M170 74 C230 74 240 130 260 140 C280 130 290 74 350 74 C410 74 454 120 454 166 C454 212 410 258 350 258 C290 258 280 202 260 192 C240 202 230 258 170 258 C110 258 66 212 66 166 C66 120 110 74 170 74 Z", "ch-cell-membrane") +
			circle(160, 166, 46, "nt-nucleus dashed") +
			circle(360, 166, 46, "nt-nucleus dashed") +
			threads(160, 160) +
			threads(360, 160);
	else
		body =
			[130, 390]
				.map((cx) => ellipse(cx, 166, 108, 86, "ch-cell-plasma") + ellipse(cx, 166, 108, 86, "ch-cell-membrane") + circle(cx, 166, 46, "nt-nucleus") + threads(cx, 160))
				.join("");
	const steps = MITOSIS_PHASES.map((p, i) => rect(10 + i * 84, 292, 80, 30, i === ph ? "ch-step active" : "ch-step", 'rx="7"') + text(50 + i * 84, 312, i === 5 ? "Tochterzellen" : p.name, i === ph ? "ch-option active" : "ch-option", "middle")).join("");
	return frame(
		`${MITOSIS_PHASES[ph].name}: ${MITOSIS_PHASES[ph].text}`,
		title(260, 32, MITOSIS_PHASES[ph].name) + body + steps + small(260, 336, "Modellzelle mit 4 Chromosomen (Mensch: 46)"),
	);
}

function sperm(x: number, y: number, letter: string, faded = false): string {
	const g = ellipse(x, y, 16, 11, "ch-cell-plasma") + ellipse(x, y, 16, 11, "ch-cell-membrane") + path(`M${x + 16} ${y} q12 -10 24 0 t24 0 t24 0`, "ch-flagellum") + text(x, y + 5, letter, "ch-option active", "middle");
	return faded ? `<g opacity="0.35">${g}</g>` : g;
}

export function sexDrawing(v: LabValues): string {
	if (v.view === 1) {
		const cells = [
			["XX", "XY"],
			["XX", "XY"],
		];
		let grid = "";
		for (let r = 0; r < 2; r++)
			for (let c = 0; c < 2; c++) {
				const t = cells[r][c];
				grid += rect(200 + c * 140, 110 + r * 84, 130, 74, t === "XY" ? "ph-zone" : "ph-zone-2", 'rx="10"') + text(265 + c * 140, 142 + r * 84, t, "ch-formula", "middle") + small(265 + c * 140, 164 + r * 84, t === "XY" ? "Junge" : "Mädchen");
			}
		return frame(
			"Kreuzungsschema: Mutter XX, Vater XY. Zwei von vier Feldern sind XY: 50 % Jungen.",
			title(260, 30, "Wie wird das Geschlecht vererbt?") +
				text(335, 70, "Vater: 44 + XY", "ph-label", "middle") +
				text(265, 98, "X", "ch-formula", "middle") +
				text(405, 98, "Y", "ch-formula", "middle") +
				text(120, 196, "Mutter:", "ph-label", "middle") +
				text(120, 216, "44 + XX", "ph-label", "middle") +
				text(180, 152, "X", "ch-formula", "middle") +
				text(180, 236, "X", "ch-formula", "middle") +
				grid +
				small(330, 304, "2 von 4 Feldern XY: Die Wahrscheinlichkeit für einen Jungen ist 50 %."),
		);
	}
	const s = v.sperm;
	const child = s === 1 ? "XX" : s === 2 ? "XY" : "";
	return frame(
		s ? `Eizelle mit X und Spermium mit ${s === 1 ? "X" : "Y"}: Das Kind ist ${s === 1 ? "ein Mädchen (XX)" : "ein Junge (XY)"}.` : "Noch kein Spermium gewählt.",
		title(260, 30, "Das Spermium entscheidet") +
			circle(120, 170, 70, "ch-cell-plasma") +
			circle(120, 170, 70, "ch-cell-membrane") +
			text(120, 176, "22 + X", "ch-formula", "middle") +
			small(120, 262, "Eizelle") +
			(s ? sperm(230, 170, s === 1 ? "X" : "Y") + small(260, 200, "22 + " + (s === 1 ? "X" : "Y")) : sperm(230, 130, "X", true) + sperm(230, 210, "Y", true) + small(266, 262, "Spermium wählen")) +
			arrow(320, 170, 360, 170, "ph-arrow", 3) +
			(child ? circle(430, 170, 56, "ch-cell-plasma") + circle(430, 170, 56, "ch-cell-membrane") + text(430, 166, "44 + " + child, "ch-formula", "middle") + text(430, 190, child === "XX" ? "Mädchen" : "Junge", "ch-option active", "middle") : small(430, 174, "?")) +
			small(260, 316, "Eizellen tragen immer X; Spermien X oder Y, je zur Hälfte."),
	);
}

function helix(x0: number, x1: number, cy: number, amp: number, highlight?: [number, number]): string {
	const top = (t: number) => cy + amp * Math.sin(t / 18);
	const bottom = (t: number) => cy - amp * Math.sin(t / 18);
	let rungs = "";
	for (let x = x0 + 6; x < x1; x += 12) rungs += line(x, top(x - x0), x, bottom(x - x0), x % 24 < 12 ? "nt-chrom-a thin" : "nt-chrom-b thin");
	const hl = highlight ? rect(highlight[0], cy - amp - 12, highlight[1] - highlight[0], 2 * amp + 24, "ch-select", 'rx="8"') : "";
	return rungs + curve((t) => top(t - x0), x0, x1, (t) => t, (y) => y, "ch-dna", 120) + curve((t) => bottom(t - x0), x0, x1, (t) => t, (y) => y, "ch-dna", 120) + hl;
}

export function zoomDrawing(v: LabValues): string {
	const z = v.z;
	let big = "";
	if (z === 0) big = circle(260, 70, 26, "ch-person") + line(260, 96, 260, 176, "ch-person-line") + line(220, 124, 300, 124, "ch-person-line") + line(260, 176, 232, 236, "ch-person-line") + line(260, 176, 288, 236, "ch-person-line");
	if (z === 1) big = ellipse(260, 146, 130, 86, "ch-cell-plasma") + ellipse(260, 146, 130, 86, "ch-cell-membrane") + circle(276, 140, 32, "ch-nucleus-cell");
	if (z === 2) {
		big = circle(260, 146, 96, "nt-nucleus");
		for (let i = 0; i < 14; i++) {
			const a = (i / 14) * 2 * Math.PI;
			const rr = 30 + (i % 3) * 22;
			big += chromosome(260 + rr * Math.cos(a), 146 + rr * Math.sin(a), 8 + (i % 4) * 2, i % 2 ? "nt-chrom-a" : "nt-chrom-b", true);
		}
	}
	if (z === 3) big = line(220, 56, 300, 236, "nt-chrom-a thick") + line(300, 56, 220, 236, "nt-chrom-a thick") + circle(260, 146, 9, "ph-dot") + small(330, 150, "zwei gleiche Chromatiden", "start");
	if (z === 4) big = helix(60, 460, 146, 50);
	if (z === 5) big = helix(60, 460, 146, 40, [200, 330]) + text(265, 216, "Gen", "ch-formula", "middle");
	const thumbs = ZOOM_LEVELS.map((l, i) => rect(14 + i * 84, 272, 78, 34, i === z ? "ch-step active" : "ch-step", 'rx="8"') + text(53 + i * 84, 294, l.name, i === z ? "ch-option active" : "ch-option", "middle") + (i < 5 ? text(95 + i * 84, 294, "›", "ph-small", "middle") : "")).join("");
	return frame(`${ZOOM_LEVELS[z].name}: ${ZOOM_LEVELS[z].text}`, big + thumbs + small(260, 330, "vom Menschen bis zum Gen: jede Stufe stark vergrößert"));
}

export function mutationDrawing(v: LabValues, r: ReadoutValues): string {
	const original: string[] = [];
	for (let i = 0; i < PLAN_TEXT.length; i += 3) original.push(PLAN_TEXT.slice(i, i + 3));
	const m = mutate(v.type, v.pos);
	const row = (words: string[], y: number, bad: (i: number) => boolean) =>
		words.map((w, i) => rect(22 + i * 69, y, 64, 44, bad(i) ? "ph-bad" : "ph-panel", 'rx="8"') + text(54 + i * 69, y + 29, w, "ch-formula", "middle")).join("");
	return frame(
		`${MUTATION_TYPES[v.type]} im Wort ${v.pos}: gelesen ${m.words.join(" ")}, ${m.changed} Wörter verändert.`,
		small(22, 50, "Bauplan (Original), in Dreiergruppen gelesen", "start") +
			row(original, 60, () => false) +
			(v.type ? arrow(54 + (v.pos - 1) * 69, 140, 54 + (v.pos - 1) * 69, 108, "ph-arrow", 3) + small(54 + (v.pos - 1) * 69, 156, "hier") : "") +
			small(22, 186, "abgelesen nach der Veränderung", "start") +
			row(m.words, 196, (i) => m.words[i] !== original[i]) +
			noteBox(22, 262, 476, str(r, "effect") || MUTATION_TYPES[v.type], m.changed ? "ph-bad" : "ph-ok", 66),
	);
}

function chr21(x: number, y: number, n: number): string {
	let out = "";
	for (let i = 0; i < n; i++) out += chromosome(x - (n - 1) * 8 + i * 16, y, 12, "nt-chrom-a", false);
	return out;
}

export function geneticDiseaseDrawing(v: LabValues): string {
	if (v.case === 0) {
		const eggs = v.egg ? 2 : 1;
		return frame(
			`Eizelle mit ${eggs} Chromosom 21 und Spermium mit einem: ${eggs + 1} Chromosomen 21${eggs === 2 ? ", Trisomie 21" : ""}.`,
			title(260, 30, "Chromosom 21 bei der Befruchtung") +
				circle(110, 150, 62, "ch-cell-plasma") +
				circle(110, 150, 62, "ch-cell-membrane") +
				chr21(110, 150, eggs) +
				small(110, 236, eggs === 2 ? "Eizelle: zwei Chromosomen 21" : "Eizelle: ein Chromosom 21") +
				text(204, 156, "+", "ch-formula", "middle") +
				sperm(240, 150, "") +
				chr21(240, 150, 1) +
				small(260, 236, "Spermium: eins") +
				arrow(330, 150, 360, 150, "ph-arrow", 3) +
				circle(420, 150, 54, eggs === 2 ? "ph-bad" : "ch-cell-plasma") +
				circle(420, 150, 54, "ch-cell-membrane") +
				chr21(420, 150, eggs + 1) +
				small(420, 236, `befruchtete Eizelle: ${eggs + 1}×`) +
				noteBox(30, 260, 460, eggs === 2 ? "Dreimal Chromosom 21 in jeder Körperzelle: Down-Syndrom (Trisomie 21)." : "Zweimal Chromosom 21: die normale Verteilung.", eggs === 2 ? "ph-bad" : "ph-ok", 64),
		);
	}
	const mother = v.mother ? ["X", "Xᵇ"] : ["X", "X"];
	const father = ["X", "Y"];
	let grid = "";
	for (let r = 0; r < 2; r++)
		for (let c = 0; c < 2; c++) {
			const g = mother[r] + father[c];
			const ill = g === "XᵇY";
			const carrier = g === "XᵇX";
			grid += rect(200 + c * 140, 96 + r * 80, 130, 70, ill ? "ph-bad" : "ph-zone-2", 'rx="10"') + text(265 + c * 140, 126 + r * 80, g, "ch-formula", "middle") + small(265 + c * 140, 150 + r * 80, ill ? "Sohn: Bluter" : carrier ? "Tochter: Überträgerin" : c ? "Sohn: gesund" : "Tochter: gesund");
		}
	const col = v.child === 0 ? 1 : 0;
	return frame(
		`Bluterkrankheit: ${v.mother ? "Mutter Überträgerin" : "Mutter gesund"}, Vater gesund. ${CHILDREN[v.child]}.`,
		title(260, 28, "Bluterkrankheit: X‑chromosomal vererbt") +
			text(335, 64, "Vater: X Y (gesund)", "ph-label", "middle") +
			text(265, 88, "X", "ch-formula", "middle") +
			text(405, 88, "Y", "ch-formula", "middle") +
			text(110, 150, "Mutter:", "ph-label", "middle") +
			text(110, 170, v.mother ? "X Xᵇ" : "X X", "ph-label", "middle") +
			text(182, 136, mother[0], "ch-formula", "middle") +
			text(182, 216, mother[1], "ch-formula", "middle") +
			grid +
			rect(194 + col * 140, 90, 142, 164, "ch-select", 'rx="12"') +
			small(330, 280, "ᵇ: X‑Chromosom mit dem Bluter-Gen") +
			small(330, 300, "Ein Sohn hat nur ein X: Trägt es das Gen, ist er krank."),
	);
}

// ─── 3.2 Angewandte Genetik ─────────────────────────────────────────────────

export function breedingDrawing(v: LabValues): string {
	const X = (g: number) => 140 + g * 34;
	const Y = scale(280, -220, 0, 50);
	const mean = breedingMean(v.sel, v.mut, v.g);
	let bars = "";
	for (let g = 0; g <= 10; g++) {
		const m = breedingMean(v.sel, v.mut, g);
		bars += rect(X(g), Y(m), 24, 280 - Y(m), g <= v.g ? "ch-progress" : "ph-ghost-bar", 'rx="3"');
	}
	let grains = "";
	const n = Math.round(mean / 2.5);
	for (let i = 0; i < n; i++) grains += ellipse(60 + (i % 2 ? 9 : -9), 270 - Math.floor(i / 2) * 13, 8, 6, "nt-grain");
	return frame(
		`Nach ${v.g} Generationen im Mittel ${fmt(mean, 1)} Körner pro Ähre (Modell).`,
		line(60, 290, 60, 60, "ph-wood") +
			line(60, 300, 60, 150, "nt-stalk") +
			grains +
			small(60, 320, "Ähre") +
			axes(130, 60, 380, 220, "Generation", "Körner pro Ähre") +
			[0, 25, 50].map((k) => small(124, Y(k) + 4, fmt(k, 0), "end")).join("") +
			[0, 5, 10].map((g) => small(X(g) + 12, 298, fmt(g, 0))).join("") +
			bars +
			small(X(v.g) + 12, Y(mean) - 8, fmt(mean, 1)),
	);
}

export function mendelDrawing(v: LabValues): string {
	const a = GENOTYPES[v.a].split("");
	const b = GENOTYPES[v.b].split("");
	const c = cross(v.a, v.b);
	let grid = "";
	for (let r = 0; r < 2; r++)
		for (let k = 0; k < 2; k++) {
			const g = [a[r], b[k]].sort().join("");
			const yellow = g.includes("G");
			grid += rect(220 + k * 130, 96 + r * 90, 120, 80, "ph-zone-2", 'rx="10"') + circle(250 + k * 130, 136 + r * 90, 18, yellow ? "nt-pea-y" : "nt-pea-g") + text(310 + k * 130, 142 + r * 90, g, "ch-formula", "middle");
		}
	return frame(
		`Kreuzung ${GENOTYPES[v.a]} × ${GENOTYPES[v.b]}: ${c[0]} GG, ${c[1]} Gg, ${c[2]} gg; ${c[0] + c[1]} gelb, ${c[2]} grün.`,
		title(260, 28, `Kreuzung ${GENOTYPES[v.a]} × ${GENOTYPES[v.b]}`) +
			text(345, 62, "Keimzellen Elternteil 2", "ph-small", "middle") +
			text(280, 86, b[0], "ch-formula", "middle") +
			text(410, 86, b[1], "ch-formula", "middle") +
			text(110, 176, "Keimzellen", "ph-small", "middle") +
			text(110, 194, "Elternteil 1", "ph-small", "middle") +
			text(196, 142, a[0], "ch-formula", "middle") +
			text(196, 232, a[1], "ch-formula", "middle") +
			grid +
			small(345, 300, `${c[0] + c[1]} gelb : ${c[2]} grün (von 4)`) +
			small(345, 320, "G: gelb (dominant), g: grün (rezessiv)"),
	);
}

function plasmid(cx: number, cy: number, r: number, open: boolean, gene: boolean, mismatch = false): string {
	if (!open && !gene) return circle(cx, cy, r, "nt-plasmid");
	let out = path(arcPath(cx, cy, r, 110, 430), "nt-plasmid");
	if (gene) out += path(arcPath(cx, cy, r, 70, 110), "nt-gene-line");
	if (mismatch) out += text(cx, cy - r - 10, "✗", "ph-warn", "middle");
	return out;
}

function bacteriumWith(cx: number, cy: number, gene: boolean, insulin: boolean): string {
	return rect(cx - 60, cy - 30, 120, 60, "ch-bacterium", 'rx="30"') + plasmid(cx + 20, cy, 14, gene, gene) + path(`M${cx - 40} ${cy - 4} q10 -12 20 0 t20 0`, "ch-dna") + (insulin ? circle(cx - 74, cy - 20, 4, "nt-insulin") + circle(cx - 82, cy, 4, "nt-insulin") + circle(cx - 72, cy + 18, 4, "nt-insulin") : "");
}

export function geneticEngineeringDrawing(v: LabValues): string {
	const fail = v.sc === 1 && v.step >= 3;
	const s = v.step;
	const dna = (cut: boolean) =>
		rect(30, 70, cut ? 80 : 200, 10, "nt-dna-bar") + (cut ? rect(150, 70, 80, 10, "nt-dna-bar") : "") + (cut ? "" : rect(110, 68, 40, 14, "nt-gene"));
	let picture = "";
	if (s === 0) picture = path("M20 100 a110 80 0 1 0 220 0 a110 80 0 1 0 -220 0", "nt-nucleus dashed") + dna(false) + small(130, 108, "Insulin-Gen") + bacteriumWith(380, 120, false, false) + small(380, 172, "Bakterium mit Plasmid");
	if (s === 1) picture = dna(true) + rect(110, 120, 40, 14, "nt-gene") + text(130, 58, "✂", "ch-formula", "middle") + small(130, 158, "ausgeschnittenes Gen") + plasmid(380, 120, 46, false, false);
	if (s === 2) picture = rect(110, 120, 40, 14, "nt-gene") + plasmid(380, 120, 46, true, false) + text(392, 58, "✂", "ch-formula", "middle") + small(380, 196, v.sc ? "andere Genschere: andere Schnittenden" : "gleiche Genschere: passende Enden");
	if (s === 3) picture = plasmid(380, 120, 46, true, !fail, fail) + (fail ? rect(240, 120, 40, 14, "nt-gene") : "") + small(380, 196, fail ? "Enden passen nicht" : "Gen eingesetzt");
	if (s === 4) picture = plasmid(130, 120, 40, !fail, !fail) + arrow(190, 120, 280, 120, "ph-arrow", 3) + bacteriumWith(380, 120, !fail, false);
	if (s === 5) for (let i = 0; i < 4; i++) picture += bacteriumWith(110 + (i % 2) * 230, 80 + Math.floor(i / 2) * 90, !fail, !fail);
	// Step names split by hand so that every row fits its 80 px button.
	const rows = [["Ausgangs-", "lage"], ["Gen heraus-", "schneiden"], ["Plasmid", "öffnen"], ["Gen", "einsetzen"], ["Plasmid", "übertragen"], ["Bakterien", "vermehren"]];
	const steps = GENE_STEPS.map((_g, i) => rect(10 + i * 84, 236, 80, 36, i === s ? "ch-step active" : "ch-step", 'rx="7"') + lines(50 + i * 84, 250, rows[i], i === s ? "nt-step-text active" : "nt-step-text", "middle", 14)).join("");
	return frame(
		`Schritt ${s + 1}: ${GENE_STEPS[s].name}${fail ? "; die Schnittenden passen nicht" : ""}.`,
		picture + steps + (s === 5 && !fail ? small(260, 300, "Die Bakterien bilden menschliches Insulin (Punkte).") : "") + (fail ? noteBox(20, 290, 480, "Mit einer anderen Genschere passen die Enden nicht zusammen.", "ph-bad", 66) : ""),
	);
}

export function prenatalDrawing(v: LabValues, r: ReadoutValues): string {
	const p = PRENATAL[v.m];
	let tool = "";
	if (v.m === 1) tool = rect(296, 110, 40, 24, "ph-metal", 'rx="6"') + [16, 30, 44].map((d) => path(`M${290 - d} ${100} q-14 22 0 44`, "ph-wave")).join("") + small(316, 100, "Schallkopf");
	if (v.m === 2) tool = testTube(330, 70, 26, 110, 0.7, "#dc2626") + small(343, 200, "Blut der Mutter");
	if (v.m === 3) tool = line(340, 50, 200, 170, "ph-needle") + small(350, 46, "Nadel", "start");
	return frame(
		v.m ? `${p.name}: ${p.what}. ${p.risk}.` : "Noch keine Untersuchung gewählt.",
		ellipse(170, 180, 110, 120, "ch-uterus") +
			circle(150, 150, 26, "ch-embryo") +
			ellipse(176, 206, 40, 32, "ch-embryo") +
			small(170, 320, "Gebärmutter mit Kind") +
			tool +
			(v.m ? badge(300, 214, 204, p.invasive ? "Eingriff: kleines Risiko" : "ohne Eingriff", p.invasive ? "ph-bad" : "ph-ok") : noteBox(300, 40, 204, "Wähle eine Untersuchung.", "ph-panel", 28)) +
			(v.m ? noteBox(300, 256, 204, str(r, "next") || p.when, "ph-panel", 29) : ""),
	);
}

// ─── 4.4 Nervensystem ───────────────────────────────────────────────────────

export function nervePathDrawing(v: LabValues, r: ReadoutValues): string {
	if (v.view === 1) {
		const p = v.part;
		const hl = (i: number) => (i === p ? " hl" : "");
		const dendrites = [-60, -30, 0, 30, 60].map((a) => {
			const rad = ((180 + a) * Math.PI) / 180;
			const x = 120 + 80 * Math.cos(rad);
			const y = 170 + 80 * Math.sin(rad);
			return line(120, 170, x, y, "nt-neuron" + hl(1)) + line(x, y, x - 18, y - 14, "nt-neuron" + hl(1)) + line(x, y, x - 18, y + 14, "nt-neuron" + hl(1));
		});
		const ends = [-24, 0, 24].map((d) => line(430, 170, 466, 170 + d * 1.6, "nt-neuron" + hl(4)) + circle(470, 170 + d * 1.6, 8, "nt-button" + hl(4))).join("");
		return frame(
			p ? `Nervenzelle, hervorgehoben: ${NEURON_PARTS[p].name}.` : "Eine Nervenzelle; noch kein Teil gewählt.",
			title(260, 32, "Bau einer Nervenzelle") +
				dendrites.join("") +
				line(150, 170, 430, 170, "nt-neuron thick" + hl(3)) +
				circle(120, 170, 34, "ch-organ" + hl(2)) +
				circle(120, 170, 12, "ch-nucleus-cell") +
				ends +
				arrow(200, 210, 380, 210, "ph-arrow-soft", 2) +
				small(290, 230, "Richtung des Signals") +
				small(60, 270, "Dendriten") +
				small(120, 226, "Zellkörper") +
				small(290, 160, "Nervenfaser (Axon)") +
				small(466, 250, "Endknöpfchen") +
				(p ? noteBox(20, 284, 480, NEURON_PARTS[p].name + ": " + NEURON_PARTS[p].job, "ph-ok", 66) : ""),
		);
	}
	const pos = [
		[20, 70],
		[185, 70],
		[350, 70],
		[350, 190],
		[185, 190],
		[20, 190],
	];
	const boxes = PATH_STEPS.map((st, i) => {
		const [x, y] = pos[i];
		const cls = i < v.step ? "ph-ok" : i === v.step ? "ch-step active" : "ph-panel";
		return rect(x, y, 150, 58, cls, 'rx="10"') + lines(x + 75, y + 24, wrap(st.name, 18).slice(0, 2), i === v.step ? "ch-option active" : "ch-option", "middle", 16);
	}).join("");
	const arrows = arrow(172, 99, 183, 99, "ph-arrow", 2) + arrow(337, 99, 348, 99, "ph-arrow", 2) + arrow(425, 130, 425, 188, "ph-arrow", 2) + arrow(348, 219, 337, 219, "ph-arrow", 2) + arrow(183, 219, 172, 219, "ph-arrow", 2);
	const [cx, cy] = pos[v.step];
	return frame(
		`${STIMULI[v.s].name || "Reiz"}: Station ${v.step + 1}, ${PATH_STEPS[v.step].name}.`,
		title(260, 34, v.s ? STIMULI[v.s].name : "Reiz wählen") + boxes + arrows + circle(cx + 140, cy + 10, 7, "nt-signal") + noteBox(20, 268, 480, str(r, "example") || PATH_STEPS[v.step].text, "ph-panel", 66),
	);
}

export function reflexDrawing(v: LabValues): string {
	const R = REACTIONS[v.r];
	const centres: Array<[number, number]> = [
		[0, 0],
		[100, 236],
		[100, 92],
		[100, 50],
	];
	const stimuli: Array<[number, number]> = [
		[0, 0],
		[206, 262],
		[126, 54],
		[126, 54],
	];
	const effectors: Array<[number, number]> = [
		[0, 0],
		[160, 250],
		[132, 44],
		[226, 168],
	];
	const body =
		circle(100, 56, 34, "ch-body") +
		ellipse(96, 50, 22, 15, "ch-organ" + (v.r === 3 ? " hl" : "")) +
		circle(126, 54, 5, "ph-dot") +
		line(100, 90, 100, 250, "nt-neuron thick" + (v.r === 1 ? " hl" : "")) +
		circle(100, 92, 7, "ch-organ" + (v.r === 2 ? " hl" : "")) +
		line(100, 130, 226, 168, "ch-person-line") +
		line(100, 250, 206, 262, "ch-person-line") +
		line(206, 262, 214, 330, "ch-person-line");
	let arc = "";
	if (v.r) {
		const [sx, sy] = stimuli[v.r];
		const [cx, cy] = centres[v.r];
		const [ex, ey] = effectors[v.r];
		arc = arrow(sx, sy, cx + 8, cy, "ph-arrow-soft", 2.5) + arrow(cx + 8, cy + 6, ex, ey + 6, "ph-force", 2.5) + circle(cx, cy, 11, "ch-select");
	}
	let right = "";
	if (v.r === 3) {
		const t = rulerTime(v.cm);
		const Y = (cm: number) => 40 + cm * 8.4;
		right =
			rect(380, 40, 34, 252, "ph-wood", 'rx="4"') +
			[0, 5, 10, 15, 20, 25, 30].map((c) => line(380, Y(c), 392, Y(c), "ph-axis") + small(376, Y(c) + 4, fmt(c, 0), "end")).join("") +
			line(360, Y(v.cm), 436, Y(v.cm), "ch-select") +
			small(444, Y(v.cm) + 4, "gefangen", "start") +
			small(396, 316, `${fmt(v.cm, 0)} cm: ${fmt(t, 2)} s`);
	} else if (v.r) right = noteBox(280, 60, 224, `${R.name}: verarbeitet im ${R.centre}. ${R.conscious ? "bewusst" : "unbewusst"}, Reaktion in ${R.time}.`, "ph-panel", 31);
	else right = noteBox(280, 60, 224, "Wähle eine Reaktion und vergleiche, wo sie verarbeitet wird.", "ph-panel", 31);
	return frame(
		v.r ? `${R.name}: verarbeitet in ${R.centre}${v.r === 3 ? `, Reaktionszeit ${fmt(rulerTime(v.cm), 2)} s` : ""}.` : "Noch keine Reaktion gewählt.",
		body + arc + right + (v.r ? small(150, 334, "gestrichelt: zum Zentrum, rot: zum Muskel") : ""),
	);
}

export function vegetativeDrawing(v: LabValues): string {
	const s = SITUATIONS[v.s];
	const symp = s.system === "Sympathikus";
	const para = s.system === "Parasympathikus";
	const column = (x: number, name: string, rows: string[], on: boolean) => rect(x, 50, 230, 150, on ? "ph-ok" : "ph-panel", 'rx="12"') + text(x + 115, 76, name, "ch-option active", "middle") + lines(x + 16, 102, rows, "ch-note", "start", 22);
	const pupil = s.pupils === "weit" ? 13 : s.pupils === "eng" ? 5 : 9;
	return frame(
		v.s ? `${s.name}: ${s.system} überwiegt, Herz ${s.heart} Schläge pro Minute, Pupillen ${s.pupils}.` : "Noch keine Situation gewählt.",
		title(260, 30, v.s ? s.name : "Situation wählen") +
			column(20, "Sympathikus: Leistung", ["Herz schlägt schneller", "Atmung schneller", "Verdauung gehemmt", "Pupillen weit"], symp) +
			column(270, "Parasympathikus: Erholung", ["Herz schlägt langsamer", "Atmung ruhiger", "Verdauung angeregt", "Pupillen eng"], para) +
			ellipse(100, 262, 46, 26, "ch-body") +
			circle(100, 262, 20, "nt-iris") +
			circle(100, 262, pupil, "ph-dot") +
			small(100, 310, "Pupille " + (s.pupils || "–")) +
			text(300, 276, "♥", "nt-heart", "middle") +
			small(300, 310, v.s ? `${s.heart} Schläge pro Minute` : "Herzschlag") +
			small(440, 270, "beide Teile", "middle") +
			small(440, 288, "arbeiten ohne", "middle") +
			small(440, 306, "deinen Willen", "middle"),
	);
}

export function memoryDrawing(v: LabValues): string {
	const X = scale(80, 400, 0, 30);
	const Y = scale(300, -150, 0, 100);
	const kept = retention(v.att, v.reps, v.spaced, v.days);
	const store = !v.att ? 0 : v.reps >= 2 && v.spaced ? 2 : 1;
	const boxes = ["sensorisches Gedächtnis", "Kurzzeitgedächtnis", "Langzeitgedächtnis"].map((n, i) => rect(14 + i * 170, 30, 152, 44, i === store ? "ph-ok" : "ph-panel", 'rx="10"') + (n.includes(" ") ? lines(90 + i * 170, 48, n.split(" "), "ch-option", "middle", 16) : text(90 + i * 170, 57, n, "ch-option", "middle"))).join("");
	return frame(
		`${v.att ? "aufmerksam" : "abgelenkt"}, ${v.reps} Wiederholungen ${v.spaced ? "verteilt" : "am Stück"}: nach ${v.days} Tagen noch ${fmt(kept, 0)} % gewusst (Modell).`,
		boxes +
			arrow(167, 52, 183, 52, "ph-arrow", 2) +
			arrow(337, 52, 353, 52, "ph-arrow", 2) +
			(!v.att ? text(176, 96, "✗", "ph-warn", "middle") : "") +
			axes(80, 140, 400, 160, "Tage nach dem Lernen", "noch gewusst in %") +
			[0, 50, 100].map((k) => small(72, Y(k) + 4, fmt(k, 0), "end")).join("") +
			[0, 10, 20, 30].map((d) => small(X(d), 318, fmt(d, 0))).join("") +
			curve((d) => retention(1, 0, 0, d), 0, 30, X, Y, "ch-curve faint", 90) +
			curve((d) => retention(v.att, v.reps, v.spaced, d), 0, 30, X, Y, "ch-curve", 90) +
			circle(X(v.days), Y(kept), 6, "ch-marker") +
			small(470, 160, "blass: aufmerksam, ohne Wiederholung", "end"),
	);
}

export function nerveProtectionDrawing(v: LabValues): string {
	const ok = protects(v.d, v.m);
	const organ = v.d;
	const body =
		circle(110, 80, 44, "ch-body") +
		ellipse(104, 72, 30, 20, "ch-organ" + (organ === 1 || organ === 4 ? " hl" : "")) +
		ellipse(152, 84, 8, 14, "ch-organ" + (organ === 3 ? " hl" : "")) +
		line(110, 124, 110, 300, "nt-neuron thick" + (organ === 2 ? " hl" : "")) +
		(v.m === 1 ? path("M62 70 Q66 22 110 22 Q154 22 158 70 Z", "ch-shield-fill") + path("M62 70 Q66 22 110 22 Q154 22 158 70", "ch-shield") : "");
	return frame(
		v.d ? `${DANGERS[v.d]}: mögliche Folge ${DAMAGE[v.d]}. Maßnahme ${SAFEGUARDS[v.m]}: ${ok ? "schützt" : "schützt nicht"}.` : "Noch keine Gefahr gewählt.",
		body +
			small(110, 324, "Gehirn, Rückenmark, Ohr") +
			(v.d
				? noteBox(220, 30, 284, "Gefahr: " + DANGERS[v.d], "ph-bad", 40) +
					noteBox(220, 100, 284, "mögliche Folge: " + DAMAGE[v.d], "ph-panel", 40) +
					noteBox(220, 196, 284, "Maßnahme: " + clip(SAFEGUARDS[v.m], 90), ok ? "ph-ok" : "ph-panel", 40) +
					text(362, 310, ok ? "✓ geschützt" : "✗ noch nicht geschützt", ok ? "ph-good" : "ph-warn", "middle")
				: noteBox(220, 30, 284, "Wähle eine Gefahr für das Nervensystem und dann eine Maßnahme.", "ph-panel", 40)),
	);
}

