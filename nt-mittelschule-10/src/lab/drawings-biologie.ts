import { fmt } from "../exercises/format";
import type { LabValues, ReadoutValues } from "../model/types";
import {
	BARKS,
	BRAIN_PARTS,
	BRAIN_TASKS,
	CLONE_STEPS,
	ERAS,
	FOSSILS,
	GENES,
	GLANDS,
	HOMININS,
	MEIOSIS_STEPS,
	PHARMING_STEPS,
	STRESS_PHASES,
	SYMPTOM_LIMIT,
	SYNTHESIS_STEPS,
	TEMPLATE,
	bloodSugar,
	codons,
	combinations,
	copyStrand,
	darkShare,
	dnaOf,
	dopamine,
	hasSymptoms,
	mrnaOf,
	partner,
	stressLoad,
	synapse,
	translate,
} from "./biology";
import { frame, small, title } from "./draw";
import { axes, badge, clip, curve, lines, noteBox, wrap } from "./draw-cards";
import { arrow, circle, line, path, rect, str, text } from "./svg";

/**
 * Drawings of Lernbereich 3 (Mensch und Gesundheit). Each drawing is a pure
 * function of the lab values; where a colour carries meaning (mother or
 * father, healthy or sick), the drawing names it in text as well.
 */

function ellipse(cx: number, cy: number, rx: number, ry: number, cls: string, extra = ""): string {
	return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${cls}" ${extra}/>`;
}

function faded(content: string): string {
	return `<g opacity="0.3">${content}</g>`;
}

// ─── 3.1 Das Gehirn ─────────────────────────────────────────────────────────

/** Brain areas in side view (face to the left): shape and label position. */
const BRAIN_SHAPES: Array<{ shape: (cls: string) => string; label: [number, number] }> = [
	{ shape: () => "", label: [0, 0] },
	{ shape: (cls) => path("M60 150 C50 70 130 30 210 40 C290 46 330 100 320 160 C300 175 260 168 240 160 C200 150 150 170 110 175 C80 178 64 168 60 150 Z", cls), label: [140, 80] },
	{ shape: (cls) => ellipse(200, 150, 26, 16, cls), label: [200, 154] },
	{ shape: (cls) => ellipse(222, 182, 18, 12, cls), label: [222, 186] },
	{ shape: (cls) => path("M248 178 C270 166 318 168 322 192 C324 214 282 222 256 210 C242 202 240 188 248 178 Z", cls), label: [286, 196] },
	{ shape: (cls) => path("M210 192 L236 194 L238 250 L216 250 Z", cls), label: [226, 232] },
	{ shape: (cls) => path("M168 146 C168 118 236 116 240 146 C242 160 228 166 226 154 C222 132 184 132 182 152 C180 166 168 160 168 146 Z", cls), label: [204, 126] },
];

const BRAIN_SHORT = ["", "Großhirn", "Zwischenhirn", "Mittelhirn", "Kleinhirn", "Nachhirn", "limb. System"];

export function brainDrawing(v: LabValues, r: ReadoutValues): string {
	const task = BRAIN_TASKS[v.task];
	const done = v.task > 0 && v.part > 0;
	const right = done && v.part === task.part;
	const shapes = BRAIN_SHAPES.map((s, i) => (i ? s.shape(i === v.part ? "ch-organ hl" : "ch-organ") : "")).join("");
	const labels = BRAIN_SHAPES.map((s, i) => (i ? text(s.label[0], s.label[1], BRAIN_SHORT[i], i === v.part ? "ch-option active" : "ph-small", "middle") : "")).join("");
	return frame(
		v.part ? `${BRAIN_PARTS[v.part].name} markiert.` : "Gehirn von der Seite, noch kein Bereich gewählt.",
		title(190, 24, "Gehirn von der Seite") +
			shapes +
			labels +
			small(90, 270, "Gesicht", "middle") +
			arrow(70, 262, 40, 262, "ph-arrow", 2) +
			small(230, 270, "Rückenmark") +
			line(226, 250, 226, 290, "nt-neuron thick") +
			rect(350, 40, 156, 220, "ph-panel", 'rx="12"') +
			text(428, 62, "Situation", "ch-badge", "middle") +
			lines(362, 86, wrap(v.task ? task.name : "Wähle eine Situation.", 20), "ch-note") +
			(done ? badge(362, 200, 132, right ? "✓ richtig" : "✗ noch nicht", right ? "ph-ok" : "ph-bad", 34) : "") +
			noteBox(20, 292, 480, v.part ? `${BRAIN_PARTS[v.part].name}: ${clip(BRAIN_PARTS[v.part].role, 70)}` : str(r, "verdict"), done ? (right ? "ph-ok" : "ph-bad") : "ph-panel", 70),
	);
}

export function synapseDrawing(v: LabValues): string {
	const s = synapse(v.rate, v.sub);
	const neuron =
		circle(60, 90, 22, "ch-nucleus-cell") +
		[[-1, -1], [-1, 1], [0, -1.3], [-1.3, 0]].map(([dx, dy]) => line(60 + dx * 20, 90 + dy * 20, 60 + dx * 44, 90 + dy * 44, "nt-neuron")).join("") +
		line(82, 90, 196, 90, "nt-neuron thick") +
		small(30, 150, "Dendriten", "start") +
		small(60, 60, "Zellkörper") +
		small(140, 80, "Nervenfaser") +
		circle(206, 90, 10, "nt-neuron") +
		small(206, 120, "Endknöpfchen");
	const knobTop = 160;
	const vesicles = [0, 1, 2, 3].map((i) => circle(120 + i * 40, knobTop + 40, 12, "ch-bubble")).join("");
	const released = Math.round(s.released / 10);
	let dots = "";
	for (let i = 0; i < released; i++) dots += circle(110 + (i % 5) * 44, 250 + Math.floor(i / 5) * 14, 4, "nt-insulin");
	const receptors = [0, 1, 2, 3, 4]
		.map((i) => {
			const x = 110 + i * 44;
			const blocked = v.sub === 1;
			const bound = s.bound > 0 && !blocked;
			return rect(x - 10, 286, 20, 12, blocked ? "ph-bad" : bound ? "ph-ok" : "ph-panel", 'rx="3"') + (blocked ? text(x, 282, "✗", "ph-warn", "middle") : "");
		})
		.join("");
	const muscleCls = s.muscle.startsWith("zieht") || s.muscle.startsWith("Dauer") ? "ph-ok" : s.muscle.startsWith("gelähmt") ? "ph-bad" : "ph-panel";
	return frame(
		`Synapse: ${s.muscle}.`,
		neuron +
			arrow(206, 104, 206, 150, "ph-arrow-soft", 2) +
			path(`M90 ${knobTop} Q200 ${knobTop - 20} 310 ${knobTop} L310 ${knobTop + 70} Q200 ${knobTop + 84} 90 ${knobTop + 70} Z`, "ch-organ") +
			vesicles +
			small(200, knobTop + 18, "Endknöpfchen mit Bläschen (Botenstoff)") +
			(v.sub === 2 ? text(310, knobTop + 50, "Botulinumgift ✗", "ph-warn", "start") : "") +
			dots +
			small(330, 258, "Spalt", "start") +
			rect(80, 298, 250, 34, "ch-tissue", 'rx="6"') +
			receptors +
			small(205, 324, "Muskelzelle mit Rezeptoren") +
			(v.sub === 3 && v.rate > 0 ? small(330, 280, "kein Abbau", "start") : "") +
			text(430, 40, "Muskel", "ch-badge", "middle") +
			rect(360, 56, 140, 90, muscleCls, 'rx="14"') +
			lines(370, 82, wrap(s.muscle, 18).slice(0, 3), "ch-note") +
			small(430, 176, `Signale: ${fmt(v.rate, 0)} pro s`) +
			small(430, 196, `Botenstoff: ${fmt(s.released, 0)} %`) +
			small(430, 216, `Rezeptoren besetzt: ${fmt(s.bound, 0)} %`),
	);
}

export function brainDiseaseDrawing(v: LabValues): string {
	const lDopa = v.med === 1;
	const d = dopamine(v.loss, lDopa);
	const sick = hasSymptoms(v.loss, lDopa);
	const lost = Math.round(v.loss / 5);
	let cells = "";
	for (let i = 0; i < 20; i++) {
		const x = 40 + (i % 10) * 24;
		const y = 120 + Math.floor(i / 10) * 30;
		cells += i < lost ? faded(circle(x, y, 9, "ch-nucleus-cell")) + text(x, y + 4, "✗", "ph-warn", "middle") : circle(x, y, 9, "ch-nucleus-cell");
	}
	const barW = 300;
	return frame(
		`${v.loss} % der Dopamin-Zellen verloren${lDopa ? ", mit L‑Dopa" : ""}: Dopamin ${fmt(d, 0)} %, ${sick ? "Symptome" : "keine deutlichen Symptome"}.`,
		title(260, 26, "Schwarze Substanz im Mittelhirn (Modell: 20 Zellen)") +
			small(160, 92, `${20 - lost} von 20 Zellen bilden Dopamin`) +
			cells +
			(lDopa ? badge(300, 104, 200, "L‑Dopa: Zellen bilden 2,5‑mal so viel", "ph-ok", 34) : badge(300, 104, 200, "kein Medikament", "ph-panel", 34)) +
			small(40, 206, "Dopamin im Gehirn", "start") +
			rect(40, 214, barW, 24, "ph-ghost-bar", 'rx="6"') +
			rect(40, 214, (barW * d) / 100, 24, sick ? "ph-bad" : "ch-progress", 'rx="6"') +
			line(40 + (barW * SYMPTOM_LIMIT) / 100, 206, 40 + (barW * SYMPTOM_LIMIT) / 100, 246, "ch-level dashed") +
			small(40 + (barW * SYMPTOM_LIMIT) / 100, 260, "30 %: Grenze für Symptome") +
			text(360, 232, `${fmt(d, 0)} %`, "ch-badge", "start") +
			noteBox(20, 274, 480, sick ? "Symptome: Zittern in Ruhe, steife Muskeln, langsame, kleine Bewegungen." : "Noch keine deutlichen Symptome: Die übrigen Zellen gleichen den Verlust aus.", sick ? "ph-bad" : "ph-ok", 70),
	);
}

// ─── 3.2 Hormone ────────────────────────────────────────────────────────────

const GLAND_SPOTS: Array<[number, number]> = [
	[0, 0],
	[100, 52],
	[100, 92],
	[112, 176],
	[88, 186],
	[96, 206],
	[100, 250],
];

export function hormoneDrawing(v: LabValues): string {
	const g = GLANDS[v.gland];
	const fits = v.cell === 0;
	// "Östrogen und Testosteron" is too long for one line.
	const names = g.hormone.includes(" und ") ? g.hormone.replace(" und ", " und\n").split("\n") : [g.hormone];
	const two = names.length === 2;
	const body =
		circle(100, 54, 30, "ch-body") +
		rect(64, 86, 72, 180, "ch-body", 'rx="28"') +
		GLAND_SPOTS.map(([x, y], i) => (i ? circle(x, y, i === v.gland ? 11 : 7, i === v.gland ? "ch-organ hl" : "ch-organ") : "")).join("");
	const key = path("M230 150 l30 0 l10 -12 l10 12 l30 0 l0 20 l-80 0 Z", "nt-insulin");
	const lock = fits
		? path("M232 174 l30 0 l8 -10 l8 10 l30 0 l0 44 l-76 0 Z", "ph-ok")
		: path("M232 174 l76 0 l0 44 l-76 0 Z", "ph-bad");
	return frame(
		v.gland ? `${g.name} gibt ${g.hormone} ins Blut ab; ${fits ? "die Zielzelle reagiert" : "die Zelle reagiert nicht"}.` : "Noch keine Drüse gewählt.",
		body +
			(v.gland ? arrow(GLAND_SPOTS[v.gland][0] + 14, GLAND_SPOTS[v.gland][1], 220, 150, "ph-arrow-soft", 2) + small(170, 140, "Blut") : small(100, 300, "Drüsen")) +
			(v.gland ? key + names.map((n, i) => small(270, 132 - 16 * (names.length - 1 - i), n)).join("") : "") +
			rect(222, 168, 92, 120, "ch-tissue", 'rx="16"') +
			lock +
			small(268, 250, fits ? "passender Rezeptor" : "kein passender") +
			small(268, 268, fits ? "(Schloss)" : "Rezeptor") +
			(v.gland ? text(268, 314, fits ? "✓ Wirkung" : "✗ keine Wirkung", fits ? "ph-good" : "ph-warn", "middle") : "") +
			rect(340, 30, 168, 270, "ph-panel", 'rx="12"') +
			(v.gland && two ? text(424, 50, names[0], "ch-badge", "middle") + text(424, 68, names[1], "ch-badge", "middle") : text(424, 54, v.gland ? clip(g.hormone, 20) : "Hormon", "ch-badge", "middle")) +
			small(424, v.gland && two ? 88 : 74, v.gland ? g.area : "Wirkungsbereich") +
			lines(352, v.gland && two ? 112 : 104, wrap(v.gland ? (fits ? g.effect : "Ohne passenden Rezeptor bleibt die Zelle unverändert.") : "Wähle eine Drüse links im Körper.", 22).slice(0, 8), "ch-note"),
	);
}

export function glucoseDrawing(v: LabValues): string {
	const X = (t: number) => 60 + (t / 240) * 280;
	const Y = (g: number) => 260 - ((g - 60) / 220) * 210;
	const g = bloodSugar(v.person, v.meal, v.t);
	const guides = [100, 140, 180]
		.map((level) => line(60, Y(level), 340, Y(level), "ch-level dashed") + small(56, Y(level) + 4, String(level), "end"))
		.join("");
	const loop = [
		"Blutzucker steigt",
		"Bauchspeicheldrüse misst",
		v.person === 0 ? "Insulin ins Blut" : "kein Insulin",
		v.person === 0 ? "Zellen nehmen Glucose auf" : "Glucose bleibt im Blut",
	];
	return frame(
		`Blutzucker nach ${v.t} min: ${fmt(g, 0)} mg/dl.`,
		axes(60, 50, 280, 210, "Zeit in min", "Blutzucker in mg/dl") +
			guides +
			small(X(0), 276, "0") +
			small(X(120), 276, "120") +
			small(X(240), 276, "240") +
			curve((t) => bloodSugar(v.person, v.meal, t), 0, 240, X, Y, "ch-curve") +
			circle(X(v.t), Y(g), 7, "ch-marker") +
			text(X(v.t), Y(g) - 12, `${fmt(g, 0)}`, "ch-badge", "middle") +
			text(372, 40, "Regelkreis", "ch-badge", "start") +
			loop.map((step, i) => rect(364, 52 + i * 62, 146, 44, i === 2 && v.person === 1 ? "ph-bad" : "ph-panel", 'rx="10"') + lines(372, 70 + i * 62, wrap(step, 18), "ch-note", "start", 15)).join("") +
			[0, 1, 2].map((i) => arrow(437, 96 + i * 62, 437, 114 + i * 62, "ph-arrow", 2)).join("") +
			(v.person === 0 ? path("M510 240 q20 -90 0 -168", "ph-arrow-soft") + small(500, 312, "Wert sinkt wieder", "end") : small(500, 312, "Wert sinkt nicht", "end")),
	);
}

export function stressDrawing(v: LabValues): string {
	const load = stressLoad(v.sport === 1, v.breaks === 1, v.sleep);
	const nodes: Array<[number, number, string]> = [
		[80, 60, "Gehirn (Hypothalamus)"],
		[80, 150, "Nerven"],
		[80, 240, "Nebennierenmark"],
		[280, 60, "Hypophyse"],
		[280, 150, "Blut (Hormon)"],
		[280, 240, "Nebennierenrinde"],
	];
	const active = (i: number) => (v.phase === 1 && i < 3) || (v.phase >= 2 && (i === 0 || i >= 3));
	const graph =
		nodes.map(([x, y, name], i) => rect(x - 70, y - 20, 140, 40, active(i) ? "ph-ok" : "ph-panel", 'rx="10"') + text(x, y + 5, name, "ch-option", "middle")).join("") +
		(v.phase === 1 ? arrow(80, 80, 80, 128, "ph-arrow", 2.5) + arrow(80, 170, 80, 218, "ph-arrow", 2.5) + badge(10, 274, 140, "Adrenalin", "ph-ok", 32) : "") +
		(v.phase >= 2 ? arrow(150, 60, 208, 60, "ph-arrow", 2.5) + arrow(280, 80, 280, 128, "ph-arrow", 2.5) + arrow(280, 170, 280, 218, "ph-arrow", 2.5) + badge(210, 274, 140, "Cortisol", "ph-ok", 32) : "");
	let side = "";
	if (v.phase === 3) {
		side =
			text(432, 40, "Belastung", "ch-badge", "middle") +
			rect(410, 56, 44, 200, "ph-ghost-bar", 'rx="8"') +
			rect(410, 56 + 200 * (1 - load / 100), 44, (200 * load) / 100, load >= 70 ? "ph-bad" : load >= 40 ? "ph-panel" : "ph-ok", 'rx="8"') +
			text(432, 276, `${fmt(load, 0)} %`, "ch-badge", "middle") +
			small(432, 300, `Sport ${v.sport ? "✓" : "✗"} · Pausen ${v.breaks ? "✓" : "✗"}`) +
			small(432, 318, `Schlaf ${fmt(v.sleep, 1)} h`);
	} else if (v.phase > 0) {
		side = noteBox(370, 60, 140, v.phase === 1 ? "Sekunden: Herz und Atmung schneller, Blutzucker steigt." : "Minuten bis Stunden: Cortisol stellt Energie bereit.", "ph-panel", 18);
	} else side = noteBox(370, 60, 140, "Wähle eine Phase der Stressreaktion.", "ph-panel", 18);
	return frame(
		`Stress: ${STRESS_PHASES[v.phase]}${v.phase === 3 ? `, Belastung ${fmt(load, 0)} %` : ""}.`,
		graph + side,
	);
}

// ─── 3.3 Vererbung, Evolution ───────────────────────────────────────────────

const FOSSIL_ICONS = ["", "", "🐚", "🪶", "🐟", "🦣"];

/** A fossil symbol; the trilobite is drawn, the others are emoji. */
function fossilIcon(i: number, x: number, y: number): string {
	if (i !== 1) return text(x, y, FOSSIL_ICONS[i], "ch-formula-big", "middle");
	const cy = y - 14;
	return ellipse(x, cy, 16, 24, "ph-stone") + [-12, -4, 4, 12].map((dy) => line(x - 14, cy + dy, x + 14, cy + dy, "ch-level")).join("") + line(x - 5, cy - 22, x - 5, cy + 22, "ch-level") + line(x + 5, cy - 22, x + 5, cy + 22, "ch-level");
}

export function fossilDrawing(v: LabValues): string {
	const f = FOSSILS[v.fossil];
	const layers = [
		[3, 50, "ch-soil"],
		[2, 130, "ph-stone"],
		[1, 210, "ch-humus"],
	] as const;
	const done = v.fossil > 0 && v.era > 0;
	const right = done && v.era === f.era;
	return frame(
		done ? `${f.name} im ${ERAS[v.era].name}: ${right ? "richtig" : "noch nicht richtig"}.` : "Gesteinsschichten, noch kein Fossil eingeordnet.",
		title(170, 30, "Gesteinsschichten") +
			layers
				.map(([era, y, cls]) =>
					rect(20, y, 300, 76, cls, 'rx="4"') +
					(era === v.era ? rect(20, y, 300, 76, "ch-select", 'rx="4"') : "") +
					rect(26, y + 6, 172, 46, "ph-panel", 'rx="6"') +
					text(30, y + 22, ERAS[era].name, "ch-option active", "start") +
					small(30, y + 42, ERAS[era].span, "start"),
				)
				.join("") +
			small(170, 304, "unten: älteste Schicht") +
			arrow(336, 280, 336, 60, "ph-arrow", 2) +
			small(336, 50, "jünger") +
			(done ? fossilIcon(v.fossil, 260, layers.find((l) => l[0] === v.era)![1] + 52) : "") +
			rect(366, 40, 144, 250, "ph-panel", 'rx="12"') +
			text(438, 64, v.fossil ? f.name : "Fossil", "ch-badge", "middle") +
			(v.fossil ? fossilIcon(v.fossil, 438, 116) + small(438, 140, f.kind) + lines(376, 164, wrap(f.note, 19).slice(0, 6), "ch-note") : small(438, 120, "Wähle ein Fossil.")) +
			(done ? badge(366, 298, 144, right ? "✓ richtig" : "✗ noch nicht", right ? "ph-ok" : "ph-bad", 32) : ""),
	);
}

export function selectionDrawing(v: LabValues): string {
	const darkBark = v.bark === 1;
	const mutation = v.mut === 0;
	const p = darkShare(darkBark, mutation, v.gen);
	const darkCount = Math.round(p * 20);
	let moths = "";
	for (let i = 0; i < 20; i++) {
		const x = 50 + (i % 4) * 34;
		const y = 70 + Math.floor(i / 4) * 44;
		const dark = i < darkCount;
		moths += ellipse(x - 8, y, 10, 6, dark ? "ph-dot" : "ch-milk") + ellipse(x + 8, y, 10, 6, dark ? "ph-dot" : "ch-milk");
	}
	const X = (g: number) => 240 + (g / 20) * 250;
	const Y = (s: number) => 260 - s * 190;
	return frame(
		`${BARKS[v.bark]}: nach ${v.gen} Generationen ${fmt(p * 100, 1)} % dunkle Falter.`,
		rect(20, 40, 170, 270, darkBark ? "ch-humus" : "ph-wood", 'rx="14"') +
			moths +
			small(105, 326, darkBark ? "dunkle Rinde" : "helle Rinde") +
			axes(240, 70, 250, 190, "Generation", "Anteil dunkel") +
			line(240, Y(0.5), 490, Y(0.5), "ch-level dashed") +
			small(236, Y(0.5) + 4, "50 %", "end") +
			small(236, Y(1) + 4, "100 %", "end") +
			small(236, Y(0) + 4, "0", "end") +
			small(X(0), 276, "0") +
			small(X(20), 276, "20") +
			curve((g) => darkShare(darkBark, mutation, Math.round(g)), 0, 20, X, Y, "ch-curve", 20) +
			circle(X(v.gen), Y(p), 7, "ch-marker") +
			text(X(v.gen), Y(p) - 12, `${fmt(p * 100, 1)} %`, "ch-badge", "middle") +
			(mutation ? "" : noteBox(230, 300, 284, "Ohne Mutation gibt es keine dunkle Form.", "ph-bad", 42)),
	);
}

export function humanEvolutionDrawing(v: LabValues): string {
	const X = (mya: number) => 490 - (mya / 7) * 350;
	const rows = HOMININS.map((h, i) => {
		const y = 56 + i * 38;
		const alive = v.t <= h.from + 1e-9 && v.t >= h.to - 1e-9;
		return (
			rect(X(h.from), y, Math.max(6, X(h.to) - X(h.from)), 22, alive ? "ph-ok" : "ph-ghost-bar", 'rx="6"') +
			text(alive || i < 3 ? X(h.from) - 6 : X(h.from) - 6, y + 16, h.name.replace(" („Lucy“)", ""), alive ? "ch-option active" : "ch-option", "end")
		);
	}).join("");
	const ticks = [7, 6, 5, 4, 3, 2, 1, 0].map((m) => line(X(m), 290, X(m), 296, "ph-axis") + small(X(m), 310, String(m))).join("");
	return frame(
		`${fmt(v.t, 1)} Mio. Jahre vor heute.`,
		title(260, 26, "Wer lebte wann? (Mio. Jahre vor heute)") +
			rows +
			line(X(7), 290, X(0), 290, "ph-axis") +
			ticks +
			line(X(1.8), 50, X(1.8), 286, "ch-level dashed") +
			small(X(1.8) - 4, 46, "Homo erectus verlässt Afrika", "end") +
			line(X(v.t), 40, X(v.t), 296, "ph-force-line") +
			circle(X(v.t), 290, 6, "ch-marker") +
			small(260, 330, "Die Balken zeigen gerundete Zeiträume."),
	);
}

// ─── 3.4 Zellkern im Blickpunkt der Forschung ───────────────────────────────

/** A chromosome: one chromatid as a short bar, two (doubled) as an X. */
function chromosome(x: number, y: number, len: number, cls: string, doubled: boolean): string {
	if (!doubled) return line(x, y - len, x, y + len, cls);
	return line(x - 6, y - len, x + 6, y + len, cls) + line(x + 6, y - len, x - 6, y + len, cls);
}

export function meiosisDrawing(v: LabValues): string {
	const step = v.step;
	const cell = (cx: number, cy: number, rx: number, content: string) => ellipse(cx, cy, rx, 48, "ch-cell-plasma") + content;
	// Pair 1 long, pair 2 short; a = mother (violet), b = father (orange).
	let picture = "";
	if (step <= 1) {
		const d = step === 1;
		picture = cell(260, 110, 110, chromosome(200, 110, 26, "nt-chrom-a", d) + chromosome(232, 110, 26, "nt-chrom-b", d) + chromosome(288, 110, 15, "nt-chrom-a", d) + chromosome(318, 110, 15, "nt-chrom-b", d));
	} else if (step === 2) {
		picture =
			cell(150, 110, 80, chromosome(130, 110, 26, "nt-chrom-a", true) + chromosome(172, 110, 15, "nt-chrom-b", true)) +
			cell(370, 110, 80, chromosome(350, 110, 26, "nt-chrom-b", true) + chromosome(392, 110, 15, "nt-chrom-a", true));
	} else {
		const spots = [70, 190, 330, 450];
		const sets = [["a", "b"], ["a", "b"], ["b", "a"], ["b", "a"]];
		picture = spots
			.map((x, i) => ellipse(x, 110, 50, step === 4 ? 40 : 48, step === 4 ? "ch-cell-plasma" : "ch-cell-plasma") + chromosome(x - 12, 110, 26, `nt-chrom-${sets[i][0]}`, false) + chromosome(x + 14, 110, 15, `nt-chrom-${sets[i][1]}`, false))
			.join("");
	}
	const n = v.pairs;
	const combos = combinations(n);
	return frame(
		`${MEIOSIS_STEPS[step]}. Bei ${n} Chromosomenpaaren ${fmt(combos, 0)} Kombinationen.`,
		title(260, 26, `Schritt ${step + 1} von 5`) +
			small(260, 46, MEIOSIS_STEPS[step]) +
			picture +
			small(130, 186, "violett: Chromosom der Mutter") +
			small(390, 186, "orange: Chromosom des Vaters") +
			MEIOSIS_STEPS.map((_s, i) => rect(30 + i * 94, 200, 84, 12, i <= step ? "ch-progress" : "ph-ghost-bar", 'rx="4"')).join("") +
			rect(20, 230, 480, 92, "ph-panel", 'rx="12"') +
			text(36, 256, `${n} Chromosomenpaar${n > 1 ? "e" : ""}: 2${toSuperscript(n)} = ${fmt(combos, 0)} verschiedene Keimzellen`, "ch-badge", "start") +
			small(36, 278, "Aus jedem Paar kommt zufällig eines der zwei Chromosomen", "start") +
			small(36, 296, n <= 4 ? `in die Keimzelle: ${Array(n).fill("2").join(" · ")}` : "in die Keimzelle.", "start") +
			small(36, 314, n === 23 ? "Mensch: 23 Paare, etwa 8,4 Millionen Kombinationen" : "Mensch: 23 Paare", "start"),
	);
}

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";

function toSuperscript(value: number): string {
	return String(value)
		.split("")
		.map((digit) => SUPERSCRIPT[Number(digit)])
		.join("");
}

function baseBox(x: number, y: number, base: string, cls = "ph-panel"): string {
	return rect(x - 14, y - 14, 28, 28, cls, 'rx="6"') + text(x, y + 5, base, "ch-badge", "middle");
}

export function dnaDrawing(v: LabValues): string {
	let picture = "";
	if (v.zoom === 0) {
		picture =
			chromosome(260, 150, 80, "nt-chrom-a thick", true) +
			rect(300, 110, 40, 30, "ch-select", 'rx="6"') +
			small(260, 260, "ein Chromosom aus zwei Chromatiden") +
			small(380, 126, "hier hineinzoomen", "start");
	} else if (v.zoom === 1) {
		const top = (x: number) => 150 + 50 * Math.sin((x - 40) / 30);
		const bottom = (x: number) => 150 - 50 * Math.sin((x - 40) / 30);
		let rungs = "";
		for (let x = 48; x < 480; x += 16) rungs += line(x, top(x), x, bottom(x), x % 32 < 16 ? "nt-chrom-a thin" : "nt-chrom-b thin");
		picture = rungs + curve(top, 40, 480, (t) => t, (y) => y, "ch-dna", 120) + curve(bottom, 40, 480, (t) => t, (y) => y, "ch-dna", 120) + small(260, 240, "Doppelhelix: zwei Stränge (Zucker und Phosphat), dazwischen Basenpaare") + small(260, 260, "wie eine verdrehte Strickleiter");
	} else {
		const copy = copyStrand(v.copied, v.mode === 1);
		const old = TEMPLATE.split("");
		picture =
			text(30, 70, "alter Strang", "ph-small", "start") +
			old.map((b, i) => baseBox(130 + i * 46, 66, b)).join("") +
			old.map((_b, i) => (i < v.copied ? line(130 + i * 46, 82, 130 + i * 46, 110, "ch-level") : "")).join("") +
			text(30, 130, "neuer Strang", "ph-small", "start") +
			old
				.map((b, i) => {
					if (i >= v.copied) return rect(130 + i * 46 - 14, 112, 28, 28, "ph-ghost-bar", 'rx="6"');
					const wrong = copy[i] !== partner(b);
					return baseBox(130 + i * 46, 126, copy[i], wrong ? "ph-bad" : "ph-ok") + (wrong ? text(130 + i * 46, 160, "✗", "ph-warn", "middle") : "");
				})
				.join("") +
			text(30, 200, "Gegenstrang (alt)", "ph-small", "start") +
			old.map((b, i) => baseBox(130 + i * 46, 196, partner(b))).join("") +
			noteBox(20, 240, 480, v.copied === 8 && v.mode === 0 ? "Fertig: zwei gleiche DNA-Moleküle, jedes aus einem alten und einem neuen Strang." : v.mode === 1 && v.copied >= 3 ? "Mutation: An Stelle 3 wurde T statt C gegenüber G eingebaut." : "Paarungsregel: A mit T, G mit C. Schiebe den Regler, um weitere Basen anzubauen.", v.copied === 8 && v.mode === 0 ? "ph-ok" : v.mode === 1 && v.copied >= 3 ? "ph-bad" : "ph-panel", 68);
	}
	return frame(
		["Chromosom", "Doppelhelix", `Basenpaare, ${v.copied} von 8 Basen angebaut`][v.zoom] + ".",
		title(260, 26, ["Ein Chromosom", "Die DNA-Doppelhelix", "Verdopplung nach der Paarungsregel"][v.zoom]) + picture,
	);
}

export function proteinDrawing(v: LabValues): string {
	const mutated = v.mut === 1;
	const dna = dnaOf(v.gene, mutated);
	const mrna = codons(mrnaOf(v.gene, mutated));
	const amino = translate(mrnaOf(v.gene, mutated));
	const nucleus = ellipse(150, 120, 130, 80, "nt-nucleus") + small(150, 54, "Zellkern");
	const dnaRow = dna
		.split("")
		.map((b, i) => text(46 + i * 14, 110, b, i === 3 && mutated ? "ph-warn" : "ch-option active", "middle"))
		.join("");
	const mrnaRow = (x0: number, y: number) =>
		mrna.map((c, i) => rect(x0 + i * 56, y - 16, 52, 24, "ph-ok", 'rx="6"') + text(x0 + 26 + i * 56, y + 1, c, "ch-option active", "middle")).join("");
	let extra = "";
	if (v.step === 1) extra = mrnaRow(20, 150) + small(150, 182, "mRNA: U statt T");
	if (v.step >= 2) extra = rect(300, 220, 200, 40, "ch-organ", 'rx="20"') + small(400, 276, "Ribosom") + mrnaRow(206, 214);
	if (v.step === 2) extra += arrow(200, 160, 290, 206, "ph-arrow", 2.5);
	if (v.step === 3)
		extra += amino.map((a, i) => circle(230 + i * 60, 300, 22, i === 1 && mutated ? "ph-bad" : "ph-panel") + text(230 + i * 60, 305, a, "ch-option active", "middle")).join("") + small(500, 330, "Aminosäurekette", "end");
	return frame(
		`${GENES[v.gene].name}: ${SYNTHESIS_STEPS[v.step]}${v.step === 3 ? ": " + amino.join(", ") : ""}.`,
		nucleus +
			small(46, 92, `DNA (${GENES[v.gene].name})`, "start") +
			dnaRow +
			(mutated ? small(88, 128, "Stelle 4 getauscht", "start") : "") +
			extra +
			rect(310, 30, 196, 156, "ph-panel", 'rx="12"') +
			text(408, 52, `Schritt ${v.step + 1}`, "ch-badge", "middle") +
			lines(322, 76, wrap(SYNTHESIS_STEPS[v.step], 24), "ch-note") +
			small(408, 130, "AUG Met · UUU Phe") +
			small(408, 146, "GGC Gly · AAA Lys") +
			small(408, 162, "UGG Trp · GAA Glu") +
			small(408, 178, "GUU Val"),
	);
}

function sheep(x: number, y: number, head: "weiß" | "schwarz", label: string, hl = false): string {
	return (
		ellipse(x, y, 34, 22, hl ? "ch-milk ch-select" : "ch-milk") +
		circle(x - 36, y - 8, 12, head === "weiß" ? "ch-milk" : "ph-dot") +
		line(x - 18, y + 20, x - 18, y + 34, "ch-person-line") +
		line(x + 18, y + 20, x + 18, y + 34, "ch-person-line") +
		small(x, y + 52, label)
	);
}

export function geneTechDrawing(v: LabValues): string {
	if (!v.method) {
		return frame("Noch keine Methode gewählt.", title(260, 30, "Klonen oder Gen Pharming?") + noteBox(40, 70, 440, "Wähle oben eine Methode. Dann führt dich der Regler durch die Schritte.", "ph-panel", 62));
	}
	const steps = v.method === 1 ? CLONE_STEPS : PHARMING_STEPS;
	const s = v.step;
	let picture = "";
	if (v.method === 1) {
		if (s === 0) picture = sheep(90, 90, "weiß", "Zellkernspenderin") + sheep(260, 90, "schwarz", "Eizellspenderin") + circle(90, 170, 18, "ch-nucleus-cell") + small(90, 206, "Euterzelle") + circle(260, 170, 24, "ch-cell-plasma") + circle(260, 170, 9, "ch-nucleus-cell") + small(260, 206, "Eizelle");
		if (s === 1) picture = circle(200, 130, 50, "ch-cell-plasma") + circle(320, 90, 14, "ch-nucleus-cell") + arrow(220, 120, 300, 96, "ph-arrow", 2.5) + small(200, 200, "Eizelle ohne Zellkern") + small(320, 70, "entfernt");
		if (s === 2) picture = circle(200, 130, 50, "ch-cell-plasma") + circle(200, 130, 16, "ch-nucleus-cell") + circle(330, 130, 16, "ch-nucleus-cell") + arrow(312, 130, 222, 130, "ph-arrow", 2.5) + small(330, 166, "Zellkern der Euterzelle") + small(200, 200, "Erbinformation des weißen Schafs");
		if (s === 3) picture = sheep(200, 110, "schwarz", "Leihmutter") + circle(206, 108, 8, "ch-embryo");
		if (s === 4) picture = sheep(110, 110, "weiß", "Zellkernspenderin", v.guess === 1) + sheep(250, 120, "weiß", "Lamm (Klon)") + sheep(390, 110, "schwarz", "Leihmutter", v.guess === 3);
	} else {
		if (s === 0) picture = rect(80, 100, 240, 16, "nt-dna-bar") + rect(170, 96, 60, 24, "nt-gene") + small(200, 146, "menschliches Gen für ein Medikament");
		if (s === 1) picture = circle(260, 120, 48, "ch-cell-plasma") + circle(260, 120, 14, "ch-nucleus-cell") + rect(120, 112, 50, 16, "nt-gene") + arrow(172, 120, 244, 120, "ph-arrow", 2.5) + small(260, 190, "befruchtete Ziegen-Eizelle");
		if (s === 2) picture = ellipse(260, 120, 60, 34, "ch-milk") + circle(260, 120, 9, "ch-embryo") + small(260, 180, "Embryo in einer Leihmutter");
		if (s === 3) picture = ellipse(260, 120, 54, 30, "ch-milk") + rect(244, 104, 32, 10, "nt-gene") + small(260, 180, "transgene Ziege mit menschlichem Gen");
		if (s === 4) picture = ellipse(180, 120, 54, 30, "ch-milk") + path("M300 90 L330 90 L338 170 L292 170 Z", "ch-milk") + [0, 1, 2].map((i) => circle(306 + i * 12, 140, 4, "nt-insulin")).join("") + small(315, 190, "Milch mit Medikament") + arrow(236, 120, 288, 126, "ph-arrow", 2.5);
	}
	const rowY = 236;
	return frame(
		`${v.method === 1 ? "Klonen" : "Gen Pharming"}, Schritt ${s + 1}: ${steps[s]}`,
		picture +
			steps.map((_x, i) => rect(20 + i * 96, rowY, 88, 12, i <= s ? "ch-progress" : "ph-ghost-bar", 'rx="4"')).join("") +
			noteBox(20, rowY + 22, 480, `Schritt ${s + 1}: ${steps[s]}`, s === 4 && (v.method === 2 || v.guess === 1) ? "ph-ok" : "ph-panel", 68),
	);
}
