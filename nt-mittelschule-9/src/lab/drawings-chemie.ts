import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import {
	ALKANE_BOILING,
	ALKANE_NAMES,
	ALKANOL_BOILING,
	ALKANOL_NAMES,
	ALKENE_NAMES,
	DISPOSALS,
	DRINKS,
	ERRORS,
	FOODS,
	FRACTIONS,
	GHS,
	HAZARD_SUBSTANCES,
	ISOMERS,
	ITEMS,
	PLASTICS,
	PLASTIC_GROUPS,
	PROCESSES,
	RAW_MATERIALS,
	SAMPLES,
	SUBSTRATES,
	TESTS,
	alcoholGrams,
	alkaneFormula,
	alkanolFormula,
	alkanolWater,
	alkeneFormula,
	biogasRate,
	bloodAlcohol,
	bloodSugar,
	carbonChange,
	fermentAlcohol,
	fractionAt,
	methaneBurn,
	plasticState,
	recyclingRoute,
	testResult,
	yeastGas,
} from "./chemistry";
import { frame, small, title } from "./draw";
import { axes, badge, beaker, bubbles, clip, curve, lines, noteBox, optionList, testTube, wrap } from "./draw-cards";
import { STATEMENTS, STATEMENT_KINDS } from "./methods";
import { arrow, circle, line, path, polygon, rect, text } from "./svg";

/**
 * Drawings of LB 1 and Lernbereich 2 (Kohlenstoffchemie). Each drawing is a
 * pure function of the lab values; colours come from the ph-*, ch-* and nt-*
 * classes in styles.css, and every colour that carries meaning is named in
 * text as well.
 */

/** Maps t in [t0, t1] linearly onto [x, x + w]; a negative w turns an axis upside down. */
function scale(x: number, w: number, t0: number, t1: number): (t: number) => number {
	return (t) => x + ((t - t0) / (t1 - t0)) * w;
}

function atom(x: number, y: number, element: string, r = 11): string {
	return circle(x, y, r, `ch-atom ch-atom-${element}`) + text(x, y + 4, element, element === "C" ? "ch-atom-text light" : "ch-atom-text", "middle");
}

function faded(content: string): string {
	return `<g opacity="0.3">${content}</g>`;
}

/**
 * The structural formula of an unbranched chain with n carbon atoms: an
 * alkane, an alkene with the double bond between C1 and C2, or an alkanol
 * with the hydroxy group at the right end.
 */
function chain(n: number, cx: number, y: number, kind: "alkane" | "alkene" | "alkanol", gap = 44): string {
	const x0 = cx - ((n - 1) * gap) / 2 - (kind === "alkanol" ? 13 : 0);
	let bonds = "";
	let atoms = "";
	const h = (x: number, yy: number, x1: number, y1: number) => {
		bonds += line(x, yy, x1, y1, "ch-stick");
		atoms += atom(x1, y1, "H", 8);
	};
	for (let i = 0; i < n; i++) {
		const x = x0 + i * gap;
		if (i < n - 1) {
			if (kind === "alkene" && i === 0) bonds += line(x, y - 5, x + gap, y - 5, "ch-stick") + line(x, y + 5, x + gap, y + 5, "ch-stick");
			else bonds += line(x, y, x + gap, y, "ch-stick");
		}
		h(x, y, x, y - 34);
		if (!(kind === "alkene" && i === 1)) h(x, y, x, y + 34);
		if (i === 0 && kind !== "alkene") h(x, y, x - 34, y);
		if (i === n - 1) {
			if (kind === "alkanol") {
				bonds += line(x, y, x + 34, y, "ch-stick") + line(x + 34, y, x + 60, y, "ch-stick");
				atoms += atom(x + 34, y, "O", 11) + atom(x + 60, y, "H", 8);
			} else h(x, y, x + 34, y);
		}
		atoms += atom(x, y, "C", 11);
	}
	return bonds + atoms;
}

// ─── LB 1 Naturwissenschaftliches Arbeiten ──────────────────────────────────

export function investigationDrawing(v: LabValues): string {
	const gas = yeastGas(v.sugar, v.error);
	const X = scale(320, 170, 0, 10);
	const Y = scale(250, -190, 0, 40);
	const plunger = 150 + (gas / 40) * 110;
	return frame(
		`Gärversuch mit ${fmt(v.sugar, 0)} g Zucker: ${fmt(gas, 0)} ml Gas. Bedingung: ${ERRORS[v.error]}.`,
		title(140, 28, "Versuchsaufbau") +
			rect(150, 66, 120, 28, "ph-box", 'rx="4"') +
			rect(151, 68, Math.max(0, plunger - 151), 24, "ph-particle") +
			line(plunger, 64, plunger, 96, "ph-wire") +
			line(plunger, 80, 290, 80, "ph-wire thin") +
			small(210, 116, `Kolbenprober: ${fmt(gas, 0)} ml`) +
			path("M80 120 L80 80 L150 80", "ph-wire thin") +
			rect(24, 150, 150, 110, "ph-water-box", 'rx="8"') +
			beaker(50, 128, 60, 120, 0.6, "#fde68a") +
			rect(68, 118, 24, 12, "ph-metal", 'rx="3"') +
			bubbles(58, 176, 44, 60, Math.round(gas / 3)) +
			(v.error === 1 ? arrow(96, 118, 120, 100, "ph-arrow-soft", 2) + small(130, 96, "undicht", "start") : "") +
			small(99, 280, v.error === 2 ? "Wasserbad 20 °C" : "Wasserbad 35 °C") +
			small(99, 300, `${fmt(v.sugar, 0)} g Zucker, Hefe, Wasser`) +
			axes(320, 60, 170, 190, "Zucker in g", "Gas in ml", "middle") +
			small(320, 268, "0") +
			small(490, 268, "10") +
			small(312, 64, "40", "end") +
			curve((t) => 4 * t, 0, 10, X, Y, "ch-curve faint") +
			curve((t) => yeastGas(t, v.error), 0, 10, X, Y, "ch-curve") +
			circle(X(v.sugar), Y(gas), 6, "ch-marker") +
			noteBox(300, 282, 210, v.error ? "Fehlerquelle: Die Messwerte sind zu klein." : "blass: Werte ohne Fehlerquelle", v.error ? "ph-bad" : "ph-panel", 30),
	);
}

function ghsGlyph(i: number, cx: number, cy: number): string {
	switch (i) {
		case 0:
			return circle(cx, cy + 10, 22, "ch-glyph") + [0, 45, 90, 135, 180].map((a) => line(cx + 26 * Math.cos((a * Math.PI) / 180), cy - 12 - 22 * Math.sin((a * Math.PI) / 180), cx + 38 * Math.cos((a * Math.PI) / 180), cy - 12 - 34 * Math.sin((a * Math.PI) / 180), "ch-glyph-line")).join("");
		case 1:
			return path(`M${cx - 22} ${cy + 30} q-6 -34 22 -64 q2 22 14 28 q10 -10 6 -24 q22 26 2 60 Z`, "ch-glyph") + line(cx - 30, cy + 34, cx + 30, cy + 34, "ch-glyph-line");
		case 2:
			return circle(cx, cy + 18, 18, "ch-glyph-ring") + path(`M${cx - 16} ${cy + 4} q-4 -24 16 -46 q20 22 16 46 Z`, "ch-glyph");
		case 3:
			return rect(cx - 18, cy - 34, 36, 70, "ch-glyph", 'rx="14"') + rect(cx - 8, cy - 44, 16, 12, "ch-glyph");
		case 4:
			return rect(cx - 34, cy - 30, 20, 30, "ch-glyph-ring") + rect(cx + 12, cy - 30, 20, 30, "ch-glyph-ring") + circle(cx - 24, cy + 10, 4, "ch-glyph") + circle(cx + 22, cy + 10, 4, "ch-glyph") + rect(cx - 36, cy + 22, 30, 12, "ch-glyph") + rect(cx + 8, cy + 22, 30, 12, "ch-glyph");
		case 5:
			return circle(cx, cy - 6, 24, "ch-glyph") + circle(cx - 9, cy - 8, 6, "ch-glyph-hole") + circle(cx + 9, cy - 8, 6, "ch-glyph-hole") + line(cx - 30, cy + 26, cx + 30, cy + 40, "ch-glyph-line") + line(cx - 30, cy + 40, cx + 30, cy + 26, "ch-glyph-line");
		case 6:
			return rect(cx - 7, cy - 38, 14, 52, "ch-glyph", 'rx="4"') + circle(cx, cy + 30, 8, "ch-glyph");
		case 7:
			return circle(cx, cy - 26, 11, "ch-glyph") + path(`M${cx - 24} ${cy + 40} q0 -50 24 -50 q24 0 24 50 Z`, "ch-glyph") + path(`M${cx} ${cy - 4} l4 10 l10 0 l-8 7 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -7 l10 0 Z`, "ch-glyph-hole");
		default:
			return path(`M${cx - 30} ${cy + 30} l0 -30 q-14 -4 0 -26 q14 -16 18 10 q10 6 -4 16 l0 30 Z`, "ch-glyph") + path(`M${cx + 6} ${cy + 22} q16 -16 30 0 q-14 14 -30 0 l-8 8 l0 -16 Z`, "ch-glyph");
	}
}

/** A GHS pictogram (red diamond with glyph) centred at (cx, cy), scaled by k. */
function pictogram(i: number, cx: number, cy: number, k: number): string {
	return (
		`<g transform="translate(${cx} ${cy}) scale(${k})">` +
		polygon([{ x: 0, y: -92 }, { x: 92, y: 0 }, { x: 0, y: 92 }, { x: -92, y: 0 }], "ch-ghs") +
		ghsGlyph(i, 0, 0) +
		"</g>"
	);
}

export function hazardDrawing(v: LabValues): string {
	const s = HAZARD_SUBSTANCES[v.s];
	const g = GHS[v.p];
	const own = s.pictograms as readonly number[];
	const has = own.includes(v.p);
	return frame(
		`${g.code} ${g.name}: ${g.meaning}. Auf dem Etikett von ${s.name}: ${has ? "ja" : "nein"}.`,
		optionList(16, 18, 236, GHS.map((h) => h.code + " " + h.name), v.p, () => (has ? "ok" : "bad"), 33, 30) +
			pictogram(v.p, 390, 98, 0.78) +
			badge(285, 182, 210, has ? "auf dem Etikett" : "nicht auf dem Etikett", has ? "ph-ok" : "ph-bad") +
			small(390, 236, "Etikett: " + clip(s.name, 30)) +
			own.map((p, i) => pictogram(p, 390 - (own.length - 1) * 33 + i * 66, 282, 0.3)).join(""),
	);
}

export function statementsDrawing(v: LabValues): string {
	const s = STATEMENTS[v.st];
	const chosen = v.st > 0;
	const right = chosen && s.kind === v.k;
	return frame(
		chosen ? `Aussage: ${s.text} Eingeordnet als ${STATEMENT_KINDS[v.k]}: ${right ? "richtig" : "noch nicht richtig"}.` : "Noch keine Aussage gewählt.",
		title(260, 28, "Welche Art von Aussage?") +
			noteBox(20, 42, 480, chosen ? "„" + s.text + "“" : "Wähle eine Aussage.", "ph-panel", 66) +
			optionList(20, 132, 480, STATEMENT_KINDS, v.k, () => (chosen ? (right ? "ok" : "bad") : ""), 38, 62) +
			(chosen ? noteBox(20, 254, 480, right ? s.why : "Frage dich: Lässt sich das messen, wird etwas bewertet oder fehlt ein Beleg?", right ? "ph-ok" : "ph-bad", 66) : ""),
	);
}

// ─── 2.1 Organische Rohstoffe ───────────────────────────────────────────────

export function rawMaterialsDrawing(v: LabValues): string {
	const m = RAW_MATERIALS[v.m];
	let card = "";
	if (v.m) {
		let y = 112;
		const block = (head: string, body: string) => {
			const rows = wrap(body, 40).slice(0, 3);
			const out = text(222, y, head, "ch-option active") + lines(222, y + 18, rows, "ch-note");
			y += 22 + rows.length * 17;
			return out;
		};
		card =
			rect(204, 18, 300, 306, "ph-panel", 'rx="12"') +
			title(354, 46, m.name) +
			badge(234, 60, 240, m.fossil ? "fossil: Millionen Jahre alt" : "nachwachsend (regenerativ)", m.fossil ? "ph-bad" : "ph-ok") +
			block("Entstehung (" + m.time + ")", m.origin) +
			block("Verwendung", m.use) +
			block("Vorteil", m.pro) +
			block("Nachteil", m.con);
	} else card = noteBox(204, 18, 300, "Wähle einen Rohstoff. Fossile Rohstoffe entstanden vor Millionen Jahren, nachwachsende wachsen in Jahren oder Jahrzehnten nach.", "ph-panel", 40);
	return frame(
		v.m ? `${m.name}: ${m.fossil ? "fossiler" : "nachwachsender"} Rohstoff.` : "Noch kein Rohstoff gewählt.",
		optionList(16, 18, 172, RAW_MATERIALS.map((r) => r.name), v.m, () => "", 34, 24) +
			RAW_MATERIALS.map((r, i) => (i ? text(178, 18 + i * 34 + 21, r.fossil ? "⛏" : "🌱", "ph-small", "end") : "")).join("") +
			card,
	);
}

function tree(x: number, ground: number, size = 1): string {
	return rect(x - 4, ground - 30 * size, 8, 30 * size, "ph-wood") + circle(x, ground - 42 * size, 20 * size, "ch-leaf");
}

export function carbonCycleDrawing(v: LabValues): string {
	const c = carbonChange(v.fossil, v.forest);
	const trees = Math.round(v.forest / 20);
	const state = c > 0 ? "nimmt zu" : c < 0 ? "nimmt ab" : "bleibt gleich";
	let smoke = "";
	for (let i = 0; i < v.fossil; i++) smoke += circle(446 + (i % 2 ? 8 : -6), 136 - i * 9, 6 + i * 0.6, "ph-spot");
	let forest = "";
	for (let i = 0; i < trees; i++) forest += tree(34 + i * 36, 250, 0.9);
	return frame(
		`Kohlenstoff in der Luft ${state}: ${fmt(c, 0)} Einheiten pro Jahr.`,
		rect(0, 250, 520, 90, "ph-ground") +
			rect(0, 296, 520, 44, "ch-soil") +
			small(360, 322, "Kohle, Erdöl, Erdgas im Boden") +
			rect(150, 14, 220, 50, c > 0 ? "ph-bad" : c < 0 ? "ph-ok" : "ph-panel", 'rx="10"') +
			text(260, 36, "Kohlenstoffdioxid in der Luft", "ch-option active", "middle") +
			text(260, 55, `${state} (${c > 0 ? "+" : ""}${fmt(c, 0)} pro Jahr)`, "ch-note", "middle") +
			forest +
			arrow(196, 70, 150, 170, "ph-arrow", 2.5) +
			small(196, 112, "Fotosynthese", "start") +
			arrow(70, 170, 120, 70, "ph-arrow-soft", 2.5) +
			small(8, 92, "Atmung,", "start") +
			small(8, 108, "Zersetzung", "start") +
			rect(390, 190, 80, 60, "ph-plant", 'rx="4"') +
			rect(436, 140, 18, 50, "ph-plant") +
			small(445, 280, "Kraftwerk, Verkehr") +
			smoke +
			(v.fossil ? arrow(430, 130, 372, 66, "ph-arrow", 1.5 + v.fossil * 0.5) + small(405, 118, "Verbrennung", "end") : "") +
			(v.fossil ? arrow(345, 300, 392, 254, "ph-arrow-soft", 2) : "") +
			small(260, 236, `Wälder: ${fmt(v.forest, 0)} %`),
	);
}

export function distillationDrawing(v: LabValues): string {
	const Y = (t: number) => 46 + ((Math.max(20, Math.min(400, t)) - 20) / 380) * 230;
	const fi = fractionAt(v.t);
	const f = FRACTIONS[fi];
	const bands = FRACTIONS.map((fr, i) => {
		const y0 = Y(fr.from);
		const y1 = Y(fr.to);
		const mid = (y0 + y1) / 2;
		const active = i === fi;
		return (
			rect(80, y0, 90, Math.max(2, y1 - y0), i % 2 ? "ph-zone" : "ph-zone-2") +
			line(170, mid, 182, mid, "ch-level") +
			text(186, mid + 4, fr.name, active ? "ch-option active" : "ph-small")
		);
	}).join("");
	const ticks = [20, 100, 200, 300, 400].map((t) => line(74, Y(t), 80, Y(t), "ch-level") + small(70, Y(t) + 4, fmt(t, 0) + " °C", "end")).join("");
	return frame(
		`Boden bei ${fmt(v.t, 0)} °C: Hier kondensiert ${f.name}.`,
		title(125, 26, "Destillationsturm") +
			bands +
			rect(80, 40, 90, 242, "ph-tower", 'rx="10"') +
			ticks +
			line(80, Y(v.t), 170, Y(v.t), "ch-select") +
			circle(125, Y(v.t), 6, "ch-marker") +
			arrow(125, 272, 125, 56, "ph-arrow-soft", 2) +
			rect(90, 292, 70, 20, "ph-box", 'rx="4"') +
			path("M112 330 q-6 -10 6 -18 q0 8 6 10 q4 -6 2 -12 q12 10 2 20 Z", "ph-fire") +
			small(170, 326, "erhitztes Erdöl", "start") +
			rect(352, 40, 156, 172, "ph-panel", 'rx="10"') +
			text(362, 62, clip(f.name, 22), "ch-option active") +
			lines(362, 84, ["Siedebereich: " + (f.from < 20 ? "unter 30 °C" : fmt(f.from, 0) + " bis " + (f.to > 400 ? "über 350" : fmt(f.to, 0)) + " °C"), "C‑Atome: " + f.atoms], "ch-note") +
			lines(362, 128, wrap(f.use, 21).slice(0, 5), "ch-note") +
			noteBox(352, 226, 156, "oben kühl: kurze Moleküle, unten heiß: lange", "ph-panel", 22),
	);
}

// ─── 2.2 Kohlenwasserstoffe ─────────────────────────────────────────────────

export function biogasDrawing(v: LabValues): string {
	const gas = biogasRate(v.s, v.t, v.air);
	const X = scale(330, 170, 10, 60);
	const Y = scale(240, -180, 0, 60);
	return frame(
		`Biogasanlage mit ${SUBSTRATES[v.s]} bei ${fmt(v.t, 0)} °C, ${v.air ? "Luft strömt hinein" : "luftdicht"}: ${fmt(gas, 0)} m³ Biogas pro Tonne und Tag.`,
		title(140, 26, "Fermenter") +
			rect(30, 110, 170, 150, "ph-box", 'rx="18"') +
			rect(34, 190, 162, 66, "ch-soil", 'rx="12"') +
			bubbles(44, 118, 140, 68, Math.round(gas / 4)) +
			small(115, 280, SUBSTRATES[v.s] + " und Bakterien") +
			rect(214, 116, 12, 124, "ph-box", 'rx="6"') +
			rect(215, 240 - ((v.t - 10) / 50) * 122, 10, ((v.t - 10) / 50) * 122, "ch-progress") +
			small(220, 258, fmt(v.t, 0) + " °C") +
			(v.air ? arrow(0, 150, 40, 150, "ph-arrow", 3) + small(6, 140, "Luft", "start") + text(30, 178, "✗", "ph-warn", "middle") : "") +
			path("M115 110 L115 76 L240 76", "ph-wire thin") +
			rect(240, 56, 70, 40, "ph-plant", 'rx="6"') +
			small(275, 112, "Blockheiz-") +
			small(275, 126, "kraftwerk") +
			(gas ? path("M268 54 q-8 -14 6 -26 q0 10 8 12 q6 -8 2 -16 q16 14 2 30 Z", "ph-fire") : "") +
			axes(330, 60, 170, 180, "Temperatur in °C", "Biogas in m³", "middle") +
			small(330, 258, "10") +
			small(500, 258, "60") +
			small(322, 64, "60", "end") +
			curve((t) => biogasRate(v.s, t, 0), 10, 60, X, Y, "ch-curve faint", 50) +
			circle(X(v.t), Y(gas), 6, "ch-marker") +
			noteBox(300, 276, 210, v.air ? "Mit Luft bilden die Bakterien kein Methan." : "blass: Gasmenge, wenn der Behälter luftdicht ist", v.air ? "ph-bad" : "ph-panel", 30),
	);
}

function methane(x: number, y: number): string {
	return line(x - 18, y, x + 18, y, "ch-stick") + line(x, y - 18, x, y + 18, "ch-stick") + atom(x - 18, y, "H", 7) + atom(x + 18, y, "H", 7) + atom(x, y - 18, "H", 7) + atom(x, y + 18, "H", 7) + atom(x, y, "C", 10);
}

function oxygen(x: number, y: number): string {
	return atom(x - 9, y, "O", 9) + atom(x + 9, y, "O", 9);
}

function carbonDioxide(x: number, y: number): string {
	return line(x - 18, y, x + 18, y, "ch-stick") + atom(x - 18, y, "O", 9) + atom(x + 18, y, "O", 9) + atom(x, y, "C", 10);
}

function water(x: number, y: number): string {
	return atom(x - 11, y + 8, "H", 6) + atom(x + 11, y + 8, "H", 6) + atom(x, y, "O", 10);
}

export function methaneEquationDrawing(v: LabValues): string {
	const b = methaneBurn(v.m, v.o);
	let before = "";
	for (let i = 0; i < v.m; i++) before += i < b.burnt ? methane(50, 86 + i * 58) : faded(methane(50, 86 + i * 58));
	for (let k = 0; k < v.o; k++) {
		const o = oxygen(118 + (k % 2) * 50, 86 + Math.floor(k / 2) * 58);
		before += k < 2 * b.burnt ? o : faded(o);
	}
	let after = "";
	for (let i = 0; i < b.burnt; i++) after += carbonDioxide(320, 86 + i * 58) + water(395, 86 + i * 58) + water(450, 86 + i * 58);
	return frame(
		`${v.m} Methanmoleküle und ${v.o} Sauerstoffmoleküle: ${b.burnt} verbrennen vollständig zu ${b.co2} CO₂ und ${b.water} H₂O.`,
		small(100, 40, "vorher") +
			small(390, 40, "nachher") +
			before +
			arrow(214, 170, 268, 170, "ph-arrow", 3) +
			(after || small(390, 170, "noch nichts verbrannt")) +
			(b.leftMethane || b.leftOxygen ? small(100, 316, `blass: bleibt übrig (${b.leftMethane} CH₄, ${b.leftOxygen} O₂)`) : "") +
			text(390, 316, "CH₄ + 2 O₂ → CO₂ + 2 H₂O", "ch-formula", "middle"),
	);
}

function boilingBars(values: readonly number[], selected: number, names: readonly string[], y0: number, x0: number, step: number): string {
	const Y = scale(y0 + 110, -110, -180, 180);
	const zero = Y(20);
	return (
		values
			.map((b, i) => {
				const x = x0 + i * step;
				const top = Y(b);
				return rect(x, Math.min(top, Y(-180)), step - 12, Math.abs(Y(-180) - top), i === selected ? "ch-progress" : "ph-ghost-bar", 'rx="3"') + small(x + (step - 12) / 2, y0 + 128, names[i].slice(0, 4) + ".");
			})
			.join("") +
		line(x0 - 6, zero, x0 + values.length * step, zero, "ch-level dashed") +
		small(x0 - 10, zero + 4, "20 °C", "end") +
		small(x0 + selected * step + (step - 12) / 2, Y(values[selected]) - 6, fmt(values[selected], 0) + " °C")
	);
}

export function alkanesDrawing(v: LabValues): string {
	const n = v.n;
	return frame(
		`${ALKANE_NAMES[n - 1]}, ${alkaneFormula(n)}, siedet bei ${fmt(ALKANE_BOILING[n - 1], 0)} °C.`,
		text(260, 26, `${ALKANE_NAMES[n - 1]}: ${alkaneFormula(n)}`, "ch-formula", "middle") +
			chain(n, 260, 92, "alkane") +
			small(260, 160, "Siedetemperaturen der Alkane (Balken nach oben: höher)") +
			boilingBars(ALKANE_BOILING, n - 1, ALKANE_NAMES, 180, 80, 43),
	);
}

const ISOMER_SKELETONS: Array<{ atoms: Array<[number, number]>; bonds: Array<[number, number]> }> = [
	{ atoms: [], bonds: [] },
	{ atoms: [[0, 0], [1, 0], [2, 0], [3, 0]], bonds: [[0, 1], [1, 2], [2, 3]] },
	{ atoms: [[0, 0], [1, 0], [2, 0], [1, -1]], bonds: [[0, 1], [1, 2], [1, 3]] },
	{ atoms: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], bonds: [[0, 1], [1, 2], [2, 3], [3, 4]] },
	{ atoms: [[1, 0], [0, 0], [2, 0], [1, -1], [1, 1]], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
	{ atoms: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, 0] as [number, number]), bonds: [0, 1, 2, 3, 4, 5, 6].map((i) => [i, i + 1] as [number, number]) },
	{
		atoms: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [1, -1], [1, 1], [3, -1]],
		bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [1, 6], [3, 7]],
	},
];

export function isomersDrawing(v: LabValues): string {
	if (!v.i) {
		return frame(
			"Noch kein Molekül gewählt.",
			title(260, 40, "Isomere: gleiche Summenformel, andere Struktur") +
				lines(60, 90, ["C₄H₁₀: Butan und Isobutan", "C₅H₁₂: Pentan und Neopentan", "C₈H₁₈: Octan und Isooctan"], "ph-label", "start", 34) +
				noteBox(60, 210, 400, "Wähle ein Molekül und vergleiche es mit seinem Isomer.", "ph-panel", 58),
		);
	}
	const m = ISOMERS[v.i];
	const sk = ISOMER_SKELETONS[v.i];
	const gap = 48;
	const xs = sk.atoms.map(([x]) => x);
	const cx = 260 - ((Math.min(...xs) + Math.max(...xs)) / 2) * gap;
	const P = (i: number) => ({ x: cx + sk.atoms[i][0] * gap, y: 110 + sk.atoms[i][1] * gap });
	const skeleton = sk.bonds.map(([a, b]) => line(P(a).x, P(a).y, P(b).x, P(b).y, "ch-stick")).join("") + sk.atoms.map((_a, i) => atom(P(i).x, P(i).y, "C", 13)).join("");
	const pair = [1, 3, 5][Math.floor((v.i - 1) / 2)];
	const X = scale(70, 380, -20, 140);
	const dots = [pair, pair + 1]
		.map((j, k) => {
			const iso = ISOMERS[j];
			const active = j === v.i;
			return circle(X(iso.boiling), 270, active ? 9 : 6, active ? "ch-marker" : "ph-spot") + text(X(iso.boiling), k ? 300 : 254, clip(iso.name, 24) + ": " + fmt(iso.boiling, 0) + " °C", active ? "ch-option active" : "ph-small", "middle");
		})
		.join("");
	return frame(
		`${m.name}, ${m.formula}, ${m.branched ? "verzweigt" : "unverzweigt"}, siedet bei ${fmt(m.boiling, 0)} °C.`,
		text(260, 30, `${clip(m.name, 30)}: ${m.formula}`, "ch-formula", "middle") +
			skeleton +
			small(260, 184, "Kohlenstoffgerüst; die Wasserstoffatome sind nicht gezeichnet") +
			small(260, 206, m.branched ? "verzweigt: kompakter, siedet niedriger" : "unverzweigte Kette") +
			line(X(-20), 270, X(140), 270, "ph-axis") +
			line(X(20), 262, X(20), 278, "ch-level") +
			small(X(20), 326, "20 °C") +
			small(X(-20) - 6, 274, "−20 °C", "end") +
			small(X(140) + 6, 274, "140 °C", "start") +
			dots,
	);
}

export function alkenesDrawing(v: LabValues): string {
	const name = v.type ? ALKENE_NAMES[v.n - 2] : ALKANE_NAMES[v.n - 1];
	const formula = v.type ? alkeneFormula(v.n) : alkaneFormula(v.n);
	return frame(
		`${name}, ${formula}: Bromwasser ${v.type ? "wird entfärbt" : "bleibt braun"}.`,
		text(190, 30, `${name}: ${formula}`, "ch-formula", "middle") +
			chain(v.n, 190, 130, v.type ? "alkene" : "alkane") +
			small(190, 210, v.type ? "eine C=C‑Doppelbindung: ungesättigt" : "nur Einfachbindungen: gesättigt") +
			testTube(420, 80, 34, 160, 0.6, v.type ? "#f1f5f9" : "#b45309") +
			small(437, 262, "Bromwasser") +
			small(437, 280, v.type ? "farblos: entfärbt" : "bleibt braun") +
			noteBox(30, 270, 330, "Der Nachweis mit Bromwasser ist ein Lehrerversuch: Brom ist giftig und ätzend.", "ph-panel", 48),
	);
}

// ─── 2.3 Kunststoffe ────────────────────────────────────────────────────────

function molecules(group: number, x: number, y: number): string {
	let out = rect(x, y, 170, 120, "ph-box", 'rx="10"');
	for (let i = 0; i < 4; i++) out += path(`M${x + 12} ${y + 20 + i * 26} q20 -14 36 0 t36 0 t36 0 t36 0`, "ch-dna");
	if (group === 1) for (let i = 0; i < 6; i++) out += line(x + 26 + i * 24, y + 16, x + 26 + i * 24, y + 104, "ch-dna");
	if (group === 2) out += [40, 100, 148].map((dx, i) => line(x + dx, y + 20 + (i % 2) * 26, x + dx, y + 72 + (i % 2) * 26, "ch-dna")).join("");
	return out;
}

export function plasticsDrawing(v: LabValues): string {
	const p = PLASTICS[v.p];
	const state = plasticState(p.group, v.t);
	const flame = Math.max(0, (v.t - 20) / 280);
	let sample = "";
	if (v.p) {
		if (state.startsWith("zersetzt")) sample = rect(96, 214, 88, 16, "nt-char", 'rx="6"') + path("M110 206 q-8 -14 4 -26 q10 -12 0 -24 M150 206 q-8 -14 4 -26 q10 -12 0 -24", "ph-steam");
		else if (state.startsWith("geschmolzen")) sample = `<ellipse cx="140" cy="224" rx="74" ry="8" class="nt-plastic" />`;
		else if (state.startsWith("weich")) sample = path("M90 230 L92 200 Q140 222 188 200 L190 230 Z", "nt-plastic");
		else sample = rect(90, 190, 100, 40, "nt-plastic", p.group === 2 ? 'rx="16"' : 'rx="3"');
	}
	return frame(
		v.p ? `${p.name} bei ${fmt(v.t, 0)} °C: ${state}.` : "Noch keine Probe gewählt.",
		title(140, 28, "Wärmetest") +
			sample +
			rect(60, 230, 160, 12, "ph-metal", 'rx="3"') +
			(flame ? path(`M140 ${300 - 50 * flame} q-${10 + 14 * flame} 20 -4 ${50 * flame} h8 q${14 + 14 * flame} -30 -4 -${50 * flame} Z`, "ph-fire") : "") +
			rect(110, 300, 60, 14, "ph-box", 'rx="3"') +
			rect(240, 100, 12, 150, "ph-box", 'rx="6"') +
			rect(241, 250 - ((v.t - 20) / 280) * 148, 10, ((v.t - 20) / 280) * 148, "ch-progress") +
			small(246, 270, fmt(v.t, 0) + " °C") +
			(v.p ? small(140, 172, state) : small(140, 172, "Probe wählen")) +
			(p.group >= 0 ? molecules(p.group, 320, 30) + small(405, 166, "Bau der Moleküle (Modell)") : noteBox(320, 30, 170, "Wähle eine Probe und erhitze sie.", "ph-panel", 24)) +
			PLASTIC_GROUPS.map((g, i) => badge(320, 190 + i * 44, 170, g, i === p.group ? "ph-ok" : "ph-panel", 34)).join(""),
	);
}

export function polyethyleneDrawing(v: LabValues): string {
	const c = 2 * v.n;
	let picture = "";
	if (v.n === 1) picture = chain(2, 260, 110, "alkene");
	else {
		const gap = Math.min(40, 440 / c);
		const x0 = 260 - ((c - 1) * gap) / 2;
		for (let i = 0; i < c; i++) {
			const x = x0 + i * gap;
			if (i < c - 1) picture += line(x, 110, x + gap, 110, "ch-stick");
			picture += line(x, 110, x, 90, "ch-stick") + line(x, 110, x, 130, "ch-stick") + atom(x, 88, "H", 5) + atom(x, 132, "H", 5);
		}
		for (let i = 0; i < c; i++) picture += atom(x0 + i * gap, 110, "C", 8);
		picture += path(`M${x0 - 10} 76 l-6 0 l0 68 l6 0 M${x0 + gap + 10} 76 l6 0 l0 68 l-6 0`, "ph-wire thin") + small(x0 + gap + 24, 150, "Baustein", "start");
	}
	const kind = v.n === 1 ? "Ethen: Monomer" : v.n < 8 ? "kurze Kette: noch kein Kunststoff" : "Polyethylen: Polymer";
	return frame(
		`${v.n} Ethenmoleküle verknüpft: ${c} Kohlenstoffatome. ${kind}.`,
		text(260, 30, kind, "ch-formula", "middle") +
			picture +
			small(260, 174, v.n === 1 ? "Die Doppelbindung öffnet sich beim Verknüpfen." : `${v.n} Bausteine, ${c} Kohlenstoffatome; echtes Polyethylen hat Tausende`) +
			PROCESSES.slice(1).map((pr, i) => badge(20 + i * 166, 200, 150, pr.name, v.proc === i + 1 ? "ph-ok" : "ph-panel", 34)).join("") +
			(v.proc ? noteBox(20, 250, 480, "Produkte: " + PROCESSES[v.proc].product + ". Das Granulat wird erwärmt, geformt und kühlt ab.", "ph-ok", 66) : noteBox(20, 250, 480, "Wähle ein Fertigungsverfahren.", "ph-panel", 66)),
	);
}

export function recyclingDrawing(v: LabValues): string {
	const route = recyclingRoute(v.item, v.way);
	const done = v.item > 0 && v.way > 0;
	return frame(
		done ? `${ITEMS[v.item].name} über ${DISPOSALS[v.way]}: ${route.kind}.` : "Gegenstand und Weg noch nicht gewählt.",
		small(16, 16, "Gegenstand", "start") +
			optionList(16, 24, 236, ITEMS.map((i) => i.name), v.item, () => "", 30, 32) +
			small(16, 160, "Entsorgung", "start") +
			optionList(16, 168, 236, DISPOSALS, v.way, () => (done ? (route.good ? "ok" : "bad") : ""), 30, 32) +
			arrow(262, 170, 290, 170, "ph-arrow", 3) +
			badge(300, 40, 204, clip(route.kind, 28), done ? (route.good ? "ph-ok" : "ph-bad") : "ph-panel", 36) +
			(done && route.good ? path("M402 130 a34 34 0 1 1 -30 18 M372 148 l-2 -14 M372 148 l13 -5", "ch-curve") : "") +
			(done && !route.good ? text(402, 150, v.way === 4 ? "🌍✗" : "🔥", "ch-formula-big", "middle") : "") +
			noteBox(300, 200, 204, route.note, done ? (route.good ? "ph-ok" : "ph-bad") : "ph-panel", 29),
	);
}

// ─── 2.4 Alkohole und Kohlenhydrate ─────────────────────────────────────────

export function ethanolDrawing(v: LabValues): string {
	if (v.step === 1) {
		const on = v.d >= 78;
		return frame(
			`Destillation bei ${fmt(v.d, 0)} °C: ${on ? (v.d < 100 ? "vor allem Ethanol verdampft" : "Ethanol und Wasser verdampfen") : "noch verdampft nichts"}.`,
			title(260, 26, "Destillation") +
				`<circle cx="110" cy="200" r="56" class="ch-glass" />` +
				rect(70, 206, 80, 40, "ch-water", 'rx="10"') +
				rect(100, 100, 20, 46, "ch-glass") +
				line(110, 70, 110, 160, "ph-needle") +
				small(124, 82, fmt(v.d, 0) + " °C", "start") +
				path("M120 122 L330 190", "ph-pipe") +
				small(230, 140, "Kühler") +
				beaker(340, 200, 80, 80, on ? (v.d < 100 ? 0.35 : 0.7) : 0, "#e0f2fe") +
				(on ? circle(332, 194, 4, "ch-bubble") : "") +
				path("M100 330 q-8 -14 6 -26 q0 10 8 12 q6 -8 2 -16 q16 14 2 30 Z", "ph-fire") +
				small(380, 300, on ? "Destillat" : "leer") +
				line(460, 60, 460, 300, "ph-axis") +
				[78, 100].map((t) => line(454, 300 - ((t - 20) / 90) * 240, 466, 300 - ((t - 20) / 90) * 240, "ch-level") + small(450, 304 - ((t - 20) / 90) * 240, `${t} °C`, "end")).join("") +
				circle(460, 300 - ((v.d - 20) / 90) * 240, 6, "ch-marker") +
				small(470, 304 - ((78 - 20) / 90) * 240, "Ethanol", "start") +
				small(470, 304 - ((100 - 20) / 90) * 240, "Wasser", "start"),
		);
	}
	const alc = fermentAlcohol(v.days, v.t);
	const X = scale(320, 170, 0, 14);
	const Y = scale(250, -180, 0, 15);
	return frame(
		`Gärung bei ${fmt(v.t, 0)} °C nach ${fmt(v.days, 0)} Tagen: ${fmt(alc, 1)} % vol Alkohol.`,
		title(140, 26, "Gärröhrchen") +
			beaker(50, 110, 110, 150, 0.7, "#fde68a") +
			bubbles(60, 160, 90, 90, Math.round(alc * 1.5)) +
			rect(92, 96, 26, 14, "ph-metal", 'rx="3"') +
			path("M105 96 L105 66 L150 66 L150 96 L190 96 L190 60", "ph-wire thin") +
			rect(140, 74, 60, 26, "ch-water", 'rx="6"') +
			small(170, 54, "Gärröhrchen") +
			small(105, 284, "Traubensaft und Hefe") +
			small(105, 302, fmt(v.t, 0) + " °C") +
			axes(320, 70, 170, 180, "Tage", "% vol") +
			small(320, 268, "0") +
			small(490, 268, "14") +
			small(312, 74, "15", "end") +
			line(320, Y(14), 490, Y(14), "ch-level dashed") +
			small(488, Y(14) - 6, "Hefe stellt die Arbeit ein", "end") +
			curve((d) => fermentAlcohol(d, v.t), 0, 14, X, Y, "ch-curve", 56) +
			circle(X(v.days), Y(alc), 6, "ch-marker"),
	);
}

function glass(x: number, y: number, h: number, level: number): string {
	return rect(x, y + h * (1 - level), 22, h * level, "ch-liquid", 'style="fill:#fbbf24"') + path(`M${x} ${y} L${x + 2} ${y + h} L${x + 20} ${y + h} L${x + 22} ${y}`, "ch-glass");
}

export function bloodAlcoholDrawing(v: LabValues): string {
	const r = [0.7, 0.6][v.r];
	const grams = alcoholGrams(v.drink, v.n);
	const bac = bloodAlcohol(grams, v.m, r, v.h);
	const peak = bloodAlcohol(grams, v.m, r, 0);
	const top = Math.max(1.5, Math.ceil(peak * 2) / 2);
	const X = scale(70, 420, 0, 10);
	const Y = scale(300, -210, 0, top);
	const limits = [0.5, 1.1].filter((l) => l < top).map((l) => line(70, Y(l), 490, Y(l), "ch-level dashed") + small(490, Y(l) - 5, fmt(l, 1) + " ‰", "end")).join("");
	let glasses = "";
	for (let i = 0; i < v.n; i++) glasses += glass(80 + i * 30, 30, 34, 0.75);
	return frame(
		`${v.n} × ${DRINKS[v.drink].name}: ${fmt(grams, 1)} g Alkohol, nach ${fmt(v.h, 0)} Stunden ${fmt(bac, 2)} ‰ (Modell).`,
		(v.n ? glasses : small(80, 54, "noch nichts getrunken", "start")) +
			small(500, 40, `${fmt(v.m, 0)} kg, Faktor ${fmt(r, 1)}`, "end") +
			small(500, 58, `${fmt(grams, 1)} g Alkohol`, "end") +
			axes(70, 90, 420, 210, "Stunden nach dem Trinken", "Blutalkohol in ‰", "middle") +
			small(62, Y(top) + 4, fmt(top, 1), "end") +
			small(62, 304, "0", "end") +
			small(70, 318, "0") +
			small(490, 318, "10") +
			limits +
			(v.n ? curve((t) => bloodAlcohol(grams, v.m, r, t), 0, 10, X, Y, "ch-curve", 100) : line(70, 300, 490, 300, "ch-curve")) +
			circle(X(v.h), Y(bac), 6, "ch-marker") +
			small(260, 336, "Abbau etwa 0,1 ‰ pro Stunde; Werte sind Modellwerte"),
	);
}

function waterTube(x: number, mix: number): string {
	if (mix === 0) return testTube(x, 120, 34, 140, 0.7, "#bae6fd");
	return testTube(x, 120, 34, 140, 0.7, "#bae6fd") + rect(x + 2, 120 + 140 - 17 - 0.7 * 123, 30, mix === 1 ? 30 : 46, "ch-liquid", 'style="fill:#fde68a"');
}

export function alkanolsDrawing(v: LabValues): string {
	const n = v.n;
	const water = alkanolWater(n);
	const mix = n <= 3 ? 0 : n === 4 ? 1 : 2;
	return frame(
		`${ALKANOL_NAMES[n - 1]}, ${alkanolFormula(n)}, siedet bei ${fmt(ALKANOL_BOILING[n - 1], 0)} °C, ${water}.`,
		text(260, 26, `${ALKANOL_NAMES[n - 1]}: ${alkanolFormula(n)}`, "ch-formula", "middle") +
			chain(n, 230, 92, "alkanol", 40) +
			small(230 + ((n - 1) * 40) / 2 + 61, 96, "Hydroxygruppe", "start") +
			boilingBars(ALKANOL_BOILING, n - 1, ALKANOL_NAMES, 180, 70, 52) +
			waterTube(440, mix) +
			small(457, 284, "mit Wasser") +
			small(457, 302, mix === 0 ? "eine Schicht" : "zwei Schichten"),
	);
}

function hexagon(cx: number, cy: number, r: number, cls: string): string {
	const pts = [0, 1, 2, 3, 4, 5].map((i) => ({ x: cx + r * Math.cos((Math.PI / 3) * i + Math.PI / 6), y: cy + r * Math.sin((Math.PI / 3) * i + Math.PI / 6) }));
	return polygon(pts, cls);
}

export function carbohydratesDrawing(v: LabValues): string {
	const s = SAMPLES[v.s];
	const res = testResult(v.s, v.test);
	const colour = !v.s ? "#f1f5f9" : v.test === 0 ? (res.positive ? "#1e1b4b" : "#d97706") : "#f8fafc";
	let units = "";
	if (v.s === 1) units = hexagon(330, 80, 20, "ch-sugar");
	if (v.s === 2) units = hexagon(310, 80, 20, "ch-sugar") + line(330, 80, 352, 80, "ch-stick") + polygon([0, 1, 2, 3, 4].map((i) => ({ x: 370 + 18 * Math.cos((2 * Math.PI * i) / 5), y: 80 + 18 * Math.sin((2 * Math.PI * i) / 5) })), "ch-sugar");
	if (v.s === 3) for (let i = 0; i < 6; i++) units += hexagon(290 + i * 36, 80 + (i % 2) * 10, 16, "ch-sugar") + (i < 5 ? line(306 + i * 36, 82 + (i % 2) * 6, 310 + i * 36, 84, "ch-stick") : "");
	if (v.s === 4) units = hexagon(300, 80, 16, "ch-sugar") + hexagon(350, 90, 16, "ch-sugar") + hexagon(400, 76, 16, "ch-sugar") + line(416, 76, 434, 76, "ch-stick") + hexagon(450, 76, 16, "ch-sugar");
	const strip = v.test === 1 ? rect(214, 60, 14, 150, "ph-box", 'rx="3"') + rect(214, 170, 14, 30, v.s ? (res.positive ? "nt-strip-on" : "nt-strip") : "nt-strip") : "";
	return frame(
		v.s ? `${s.name} mit ${TESTS[v.test]}: ${res.text}.` : "Noch keine Probe gewählt.",
		title(140, 30, v.test === 0 ? "Iod-Kaliumiodid-Lösung" : "Glucose-Teststreifen") +
			testTube(120, 80, 44, 190, 0.6, colour) +
			strip +
			small(142, 296, v.s ? clip(s.name, 30) : "Probe wählen") +
			(v.s ? noteBox(270, 140, 230, res.text, res.positive ? "ph-ok" : "ph-panel", 32) : "") +
			(v.s ? small(390, 40, s.kind + ": " + s.units) : small(390, 40, "Bausteine der Probe")) +
			units +
			small(390, 240, v.test === 0 ? "positiv: blauschwarz" : "positiv: Streifen verfärbt sich") +
			small(390, 258, v.test === 0 ? "negativ: gelbbraun" : "negativ: keine Farbänderung"),
	);
}

export function bloodSugarDrawing(v: LabValues): string {
	const sugar = bloodSugar(v.food, v.min);
	const X = scale(70, 420, 0, 180);
	const Y = scale(290, -220, 60, 160);
	return frame(
		`${FOODS[v.food]}, ${fmt(v.min, 0)} Minuten nach dem Essen: Blutzucker ${fmt(sugar, 0)} mg/dl (Modell).`,
		axes(70, 70, 420, 220, "Minuten nach dem Essen", "Blutzucker in mg/dl") +
			[60, 90, 120, 160].map((g) => small(62, Y(g) + 4, fmt(g, 0), "end")).join("") +
			[0, 60, 120, 180].map((t) => small(X(t), 308, fmt(t, 0))).join("") +
			line(70, Y(90), 490, Y(90), "ch-level dashed") +
			small(488, Y(90) - 6, "nüchtern im Modell", "end") +
			FOODS.map((_f, i) => curve((t) => bloodSugar(i, t), 0, 180, X, Y, i === v.food ? "ch-curve" : "ch-curve faint", 90)).join("") +
			FOODS.map((f, i) => small(X(i === 0 ? 34 : i === 1 ? 70 : 100), Y(bloodSugar(i, i === 0 ? 30 : i === 1 ? 60 : 90)) - 10, f)).join("") +
			circle(X(v.min), Y(sugar), 6, "ch-marker"),
	);
}
