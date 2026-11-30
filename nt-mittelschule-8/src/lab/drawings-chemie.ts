import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import {
	ACTIVATION_WITH,
	ACTIVATION_WITHOUT,
	DALTON_REACTIONS,
	ELEMENTS,
	ENERGY_REACTIONS,
	FLAME_SALTS,
	GHS,
	HOUSEHOLD,
	ION_REAGENTS,
	ION_SAMPLES,
	OXIDES,
	PROTON_CASES,
	SALT_NAMES,
	SALT_USES,
	SIGN_EXPERIMENTS,
	SOLUTIONS,
	atomCount,
	balanceReading,
	catalystRuns,
	energyAt,
	hasNobleGasShell,
	indicatorColour,
	ionicBalance,
	isExothermic,
	octetStep,
	outerElectrons,
	particle,
	phWord,
	precipitate,
	reversibleProgress,
	saltReaction,
	titrationPh,
	type EnergyReaction,
} from "./chemistry";
import { axes, badge, beaker, bubbles, clip, curve, lines, noteBox, optionList, shellModel, testTube, wrap } from "./draw-cards";
import { frame, label, small, title } from "./draw";
import { arrow, circle, line, path, polygon, rect, text } from "./svg";

/**
 * Drawings of the chemistry labs (2.5, 4.1 to 4.4). Each one shows the
 * particle or energy picture behind the readouts; labels repeat what a colour
 * means, so colour is never the only cue.
 */

const SUP: Record<number, string> = { 1: "⁺", 2: "²⁺", [-1]: "⁻", [-2]: "²⁻" };
const chargeSup = (charge: number) => SUP[charge] ?? "";

/** An atom as a coloured ball with its symbol. */
function atom(x: number, y: number, symbol: string, r = 14): string {
	return circle(x, y, r, "ch-atom ch-atom-" + symbol) + text(x, y + 5, symbol, symbol === "C" || symbol === "Fe" ? "ch-atom-text light" : "ch-atom-text", "middle");
}

/** Atoms of a molecule side by side, centred at (x, y). */
function molecule(x: number, y: number, atoms: readonly string[], r = 14): string {
	const step = r * 1.55;
	const x0 = x - ((atoms.length - 1) * step) / 2;
	return atoms.map((a, i) => atom(x0 + i * step, y, a, r)).join("");
}

// ─── 2.5 Energetische Betrachtung ───────────────────────────────────────────

export function reactionEnergyDrawing(v: LabValues): string {
	const r = ENERGY_REACTIONS[v.reaction];
	const X = (t: number) => 70 + t * 26;
	const Y = (e: number) => 290 - 2.2 * e;
	const exo = isExothermic(r);
	const peak = r.start + r.activation;
	const now = energyAt(r, v.progress);
	return frame(
		"Energiediagramm: " + r.name + (exo ? ", exotherm." : ", endotherm."),
		title(260, 28, r.name) +
			axes(60, 52, 290, 238, "Reaktionsverlauf", "innere Energie") +
			line(62, Y(r.start), 330, Y(r.start), "ch-level dashed") +
			line(250, Y(r.end), 340, Y(r.end), "ch-level") +
			small(66, Y(r.start) + 18, "Ausgangsstoffe", "start") +
			small(342, Y(r.end) + (exo ? 18 : -8), "Produkte", "end") +
			line(200, Y(r.start), 200, Y(peak), "ch-level dashed") +
			arrow(200, Y(r.start), 200, Y(peak) + 2, "ch-act-arrow", 2) +
			text(206, Y((r.start + peak) / 2) + 5, "Eₐ", "ch-arrow-label", "start") +
			curve((t) => energyAt(r, t), 0, 10, X, Y, "ch-curve") +
			arrow(318, Y(r.start), 318, Y(r.end), exo ? "ch-exo" : "ch-endo", 3) +
			text(324, Y((r.start + r.end) / 2) + 5, "ΔE", "ch-arrow-label", "start") +
			circle(X(v.progress), Y(now), 7, "ch-marker") +
			badge(370, 60, 140, exo ? "exotherm" : "endotherm", exo ? "ph-ok" : "ph-panel") +
			lines(372, 116, [exo ? "Energie wird an die" : "Energie muss aus der", exo ? "Umgebung abgegeben." : "Umgebung zugeführt", exo ? "" : "werden."].filter(Boolean), "ph-small") +
			lines(372, 186, ["Eₐ: Aktivierungsenergie", "ΔE: " + (exo ? "abgegeben " : "aufgenommen ") + fmt(Math.abs(r.start - r.end), 0)], "ph-small") +
			lines(372, 250, wrap(r.words, 20), "ph-small"),
	);
}

const exhaust = (activation: number): EnergyReaction => ({ name: "", words: "", start: 40, end: 10, activation, note: "" });

export function catalystDrawing(v: LabValues): string {
	const X = (t: number) => 120 + t * 22;
	const Y = (e: number) => 290 - 2 * e;
	const runs = catalystRuns(v.cat, v.supply);
	const top = 40 + v.supply;
	return frame(
		"Abgaskatalysator: " + (v.cat ? "mit" : "ohne") + " Katalysator, " + (runs ? "die Reaktion läuft." : "die Reaktion läuft nicht."),
		title(260, 28, "Kohlenstoffmonoxid + Sauerstoff → Kohlenstoffdioxid") +
			axes(110, 50, 240, 240, "Reaktionsverlauf", "Energie") +
			curve((t) => energyAt(exhaust(ACTIVATION_WITHOUT), t), 0, 10, X, Y, v.cat ? "ch-curve faint" : "ch-curve") +
			curve((t) => energyAt(exhaust(ACTIVATION_WITH), t), 0, 10, X, Y, v.cat ? "ch-curve cat" : "ch-curve cat faint") +
			line(372, 176, 400, 176, "ch-curve") +
			small(406, 181, "ohne Katalysator", "start") +
			line(372, 200, 400, 200, "ch-curve cat") +
			small(406, 205, "mit Katalysator", "start") +
			rect(60, Y(top), 28, Y(40) - Y(top), "ch-supply", 'rx="4"') +
			line(60, Y(top), 350, Y(top), "ch-supply-line") +
			small(74, Y(40) + 18, "zugeführt") +
			badge(370, 60, 140, runs ? "Reaktion läuft" : "läuft nicht", runs ? "ph-ok" : "ph-bad") +
			lines(372, 116, ["Aktivierungsenergie:", (v.cat ? fmt(ACTIVATION_WITH, 0) : fmt(ACTIVATION_WITHOUT, 0)) + " Einheiten", "zugeführt: " + fmt(v.supply, 0) + " Einheiten"], "ph-small") +
			(v.cat
				? rect(380, 222, 120, 56, "ch-honeycomb", 'rx="10"') +
					[0, 1, 2, 3, 4].map((i) => line(392 + i * 24, 228, 392 + i * 24, 272, "ch-honeycomb-line")).join("") +
					small(440, 298, "Platin bleibt erhalten")
				: small(440, 250, "kein Katalysator")),
	);
}

export function reversibleDrawing(v: LabValues): string {
	const real = reversibleProgress(v.dir, v.current, v.progress);
	const units = Math.round((real * 3) / 10);
	const synth = v.dir === 0;
	const gasUnits = synth ? 3 - units : units;
	const waterUnits = 3 - gasUnits;
	let gas = "";
	for (let i = 0; i < gasUnits; i++) gas += molecule(70, 80 + i * 66, ["H", "H"], 11) + molecule(118, 80 + i * 66, ["H", "H"], 11) + molecule(94, 108 + i * 66, ["O", "O"], 11);
	let water = "";
	for (let i = 0; i < waterUnits; i++) water += molecule(392, 84 + i * 66, ["H", "O", "H"], 11) + molecule(450, 104 + i * 66, ["H", "O", "H"], 11);
	const blocked = !synth && v.current === 0;
	return frame(
		synth ? "Synthese von Wasser aus Wasserstoff und Sauerstoff." : "Analyse von Wasser durch Elektrolyse" + (blocked ? ", ohne Strom." : "."),
		title(260, 28, synth ? "Synthese: Energie wird abgegeben" : "Analyse: Energie muss zugeführt werden") +
			rect(30, 50, 130, 210, "ph-panel", 'rx="12"') +
			rect(360, 50, 130, 210, "ph-panel", 'rx="12"') +
			gas +
			water +
			small(95, 280, "Wasserstoff + Sauerstoff") +
			small(425, 280, "Wasser") +
			(synth ? arrow(180, 150, 340, 150, "ph-arrow", 3) : arrow(340, 150, 180, 150, "ph-arrow", 3)) +
			(synth
				? path("M250 128 l-10 -22 l14 8 l4 -20 l8 20 l12 -10 l-6 24 Z", "ph-flame") + small(260, 186, "Wärme und Licht frei")
				: rect(230, 104, 60, 30, v.current ? "ph-battery" : "ph-box", 'rx="5"') +
					text(260, 125, v.current ? "Strom an" : "aus", "ph-station", "middle") +
					small(260, 186, blocked ? "ohne Strom keine Zerlegung" : "elektrische Energie zugeführt")) +
			small(260, 316, "Verlauf: " + fmt(real * 10, 0) + " %"),
	);
}

// ─── 4.1 Aufbau der Materie ─────────────────────────────────────────────────

const ION_ELEMENTS = ELEMENTS.filter((e) => ["Na", "Cl", "Li", "F", "Mg", "O"].includes(e.symbol));
/** Names of the usual ions; an ion of the other sign is named "Ion von …". */
const ION_NAMES: Record<string, string> = { Na: "Natrium-Ion", Li: "Lithium-Ion", Mg: "Magnesium-Ion", Cl: "Chlorid-Ion", F: "Fluorid-Ion", O: "Oxid-Ion" };
const ION_SIGN: Record<string, number> = { Na: 1, Li: 1, Mg: 1, Cl: -1, F: -1, O: -1 };

export function atomIonDrawing(v: LabValues): string {
	const el = ION_ELEMENTS[v.el];
	const change = v.change - 2;
	const p = particle(el.z, change);
	const noble = hasNobleGasShell(p.electrons);
	const sym = el.symbol + chargeSup(p.charge);
	return frame(
		el.name + ": " + p.electrons + " Elektronen, " + p.kind + ".",
		title(170, 28, p.charge === 0 ? el.name + "atom" : (ION_NAMES[el.symbol] && Math.sign(p.charge) === ION_SIGN[el.symbol] ? ION_NAMES[el.symbol] : "Ion von " + el.name)) +
			shellModel(170, 180, el.z, p.electrons, el.symbol) +
			(change < 0 ? arrow(250, 90, 300, 56, "ch-e-arrow", 2.5) + text(306, 56, Math.abs(change) + " e⁻ abgegeben", "ch-arrow-label", "start") : "") +
			(change > 0 ? arrow(300, 56, 250, 90, "ch-e-arrow", 2.5) + text(306, 56, change + " e⁻ aufgenommen", "ch-arrow-label", "start") : "") +
			text(420, 140, sym, "ch-formula-big", "middle") +
			lines(340, 186, ["Protonen: " + el.z, "Elektronen: " + p.electrons, p.charge === 0 ? "elektrisch neutral" : p.charge > 0 ? "positiv geladen" : "negativ geladen"], "ph-label", "start", 21) +
			badge(340, 260, 170, noble ? "Edelgaskonfiguration" : "Schale nicht voll", noble ? "ph-ok" : "ph-panel"),
	);
}

export function octetDrawing(v: LabValues): string {
	const el = ELEMENTS[v.el];
	const step = octetStep(el.z);
	const outer = outerElectrons(el.z);
	return frame(
		el.name + ": " + outer + " Außenelektronen.",
		title(170, 28, el.name + " (" + el.symbol + ")") +
			shellModel(170, 180, el.z, el.z, el.symbol) +
			badge(340, 54, 170, el.group, el.group === "Edelgas" ? "ph-ok" : "ph-panel") +
			lines(340, 116, ["Außenelektronen: " + outer, "Ordnungszahl: " + el.z], "ph-label", "start", 22) +
			(step === 0
				? noteBox(340, 170, 170, "Die äußere Schale ist voll: Das Atom reagiert kaum.", "ph-ok")
				: noteBox(340, 170, 170, step > 0 ? "Gibt " + step + " Elektron" + (step > 1 ? "en" : "") + " ab und wird zum Kation " + el.symbol + chargeSup(step) + "." : "Nimmt " + -step + " Elektron" + (step < -1 ? "en" : "") + " auf und wird zum Anion " + el.symbol + chargeSup(step) + ".")) +
			small(170, 330, "hervorgehoben: äußere Schale"),
	);
}

/** symbol, electron pairs, single electrons, brackets, charge */
const LEWIS_DRAW: Array<[string, number, number, boolean, number]> = [
	["Na", 0, 1, false, 0],
	["Na", 0, 0, false, 1],
	["Cl", 3, 1, false, 0],
	["Cl", 4, 0, true, -1],
	["Mg", 0, 2, false, 0],
	["O", 2, 2, false, 0],
];
const LEWIS_NAMES = ["Natriumatom", "Natrium-Ion", "Chloratom", "Chlorid-Ion", "Magnesiumatom", "Sauerstoffatom"];

export function lewisDrawing(v: LabValues): string {
	const [sym, pairs, singles, brackets, charge] = LEWIS_DRAW[v.p];
	const cx = 330;
	const cy = 170;
	const slots = [
		{ x: cx, y: cy - 46, h: true },
		{ x: cx + 48, y: cy - 4, h: false },
		{ x: cx, y: cy + 36, h: true },
		{ x: cx - 48, y: cy - 4, h: false },
	];
	const order = singles === 2 && pairs === 0 ? [1, 3] : [0, 1, 2, 3];
	let marks = "";
	order.slice(0, pairs + singles).forEach((slot, i) => {
		const s = slots[slot];
		if (i < pairs) marks += s.h ? line(s.x - 14, s.y, s.x + 14, s.y, "ch-pair") : line(s.x, s.y - 14, s.x, s.y + 14, "ch-pair");
		else marks += circle(s.x, s.y, 5, "ch-dot");
	});
	return frame(
		"Valenzstrichschreibweise: " + LEWIS_NAMES[v.p] + ".",
		optionList(20, 50, 170, LEWIS_NAMES, v.p) +
			text(cx, cy + 16, sym, "ch-lewis", "middle") +
			marks +
			(brackets ? text(cx - 82, cy + 22, "[", "ch-bracket", "middle") + text(cx + 82, cy + 22, "]", "ch-bracket", "middle") : "") +
			(charge ? text(cx + (brackets ? 100 : 44), cy - 30, charge > 0 ? "+" : "−", "ch-charge", "middle") : "") +
			circle(220, 286, 5, "ch-dot") +
			small(232, 291, "ein Elektron", "start") +
			line(340, 286, 368, 286, "ch-pair") +
			small(376, 291, "ein Elektronenpaar", "start"),
	);
}

const METALS = ["Li", "Na", "K"];
const HALOGENS = ["F", "Cl"];

export function ionicBondDrawing(v: LabValues): string {
	const m = METALS[v.m];
	const h = HALOGENS[v.h];
	const salt = SALT_NAMES[m + "-" + h].replace(" (Kochsalz)", "");
	const outerRing = (x: number, sym: string, n: number, cls = "ch-shell outer") => {
		let dots = "";
		for (let i = 0; i < n; i++) {
			const a = (Math.PI * 2 * i) / Math.max(n, 1) + Math.PI / 2;
			dots += circle(x + 56 * Math.cos(a), 170 - 56 * Math.sin(a), 6, i === n - 1 && n === 8 && v.step === 1 ? "ch-electron moved" : "ch-electron outer");
		}
		return circle(x, 170, 56, cls) + circle(x, 170, 30, "ch-nucleus") + text(x, 177, sym, "ch-nucleus-text", "middle") + dots;
	};
	let picture = "";
	if (v.step === 0) picture = outerRing(150, m, 1) + outerRing(370, h, 7) + small(150, 252, "1 Außenelektron") + small(370, 252, "7 Außenelektronen");
	else if (v.step === 1)
		picture =
			circle(150, 170, 56, "ch-shell ghost") +
			circle(150, 170, 30, "ch-nucleus") +
			text(150, 177, m + "⁺", "ch-nucleus-text", "middle") +
			outerRing(370, h + "⁻", 8) +
			path("M150 114 C 210 60, 300 60, 360 110", "ch-transfer") +
			small(255, 64, "1 Elektron wechselt") +
			small(150, 252, "Kation " + m + "⁺") +
			small(370, 252, "Anion " + h + "⁻");
	else {
		for (let r = 0; r < 3; r++)
			for (let c = 0; c < 6; c++) {
				const x = 120 + c * 56;
				const y = 100 + r * 56;
				const cation = (r + c) % 2 === 0;
				picture += circle(x, y, cation ? 16 : 24, cation ? "ch-cation" : "ch-anion") + text(x, y + 5, cation ? m + "⁺" : h + "⁻", "ch-ion-text", "middle");
			}
		picture += small(260, 262, "Ionengitter: jedes Ion ist von entgegengesetzt geladenen umgeben");
	}
	return frame(
		["Atome getrennt", "Elektronenübergang", "Ionengitter"][v.step] + ": " + salt + ".",
		title(260, 28, ["1. Atome getrennt", "2. Elektronenübergang", "3. Ionengitter"][v.step]) + picture + label(260, 304, METAL_NAMES_FULL[v.m] + " + " + (v.h ? "Chlor" : "Fluor") + " → " + salt),
	);
}
const METAL_NAMES_FULL = ["Lithium", "Natrium", "Kalium"];

export function ionicEquationDrawing(v: LabValues): string {
	const m = ["Na", "Li", "K"][v.m];
	const b = ionicBalance(v.a, v.b, v.c);
	let left = "";
	for (let i = 0; i < v.a; i++) left += atom(60, 80 + i * 44, m, 15);
	for (let i = 0; i < v.b; i++) left += molecule(160, 90 + i * 56, ["Cl", "Cl"], 15);
	let right = "";
	for (let i = 0; i < v.c; i++) right += molecule(400, 80 + i * 44, [m, "Cl"], 15);
	return frame(
		"Formelgleichung " + v.a + " " + m + " + " + v.b + " Cl₂ → " + v.c + " " + m + "Cl, " + (b.balanced ? "ausgeglichen." : "nicht ausgeglichen."),
		rect(20, 52, 210, 196, "ph-panel", 'rx="12"') +
			rect(320, 52, 180, 196, "ph-panel", 'rx="12"') +
			left +
			right +
			arrow(246, 150, 304, 150, "ph-arrow", 3) +
			small(125, 268, "Ausgangsstoffe") +
			small(410, 268, "Produkt") +
			text(260, 32, v.a + " " + m + " + " + v.b + " Cl₂ → " + v.c + " " + m + "Cl", "ch-formula", "middle") +
			text(140, 300, m + ": " + b.metalLeft + " links, " + b.metalRight + " rechts", b.metalLeft === b.metalRight ? "ph-good" : "ph-warn", "middle") +
			text(380, 300, "Cl: " + b.halLeft + " links, " + b.halRight + " rechts", b.halLeft === b.halRight ? "ph-good" : "ph-warn", "middle") +
			text(260, 328, b.balanced ? "ausgeglichen" : "noch nicht ausgeglichen", b.balanced ? "ph-good" : "ph-warn", "middle"),
	);
}

// ─── 4.2 Chemische Reaktionen ───────────────────────────────────────────────

function signPicture(i: number): string {
	const x = 330;
	const y = 110;
	switch (i) {
		case 1:
			return beaker(x, y, 120, 130, 0.7, "ch-water") + bubbles(x + 14, y + 50, 92, 72, 16) + rect(x + 44, y + 108, 32, 12, "ch-tablet", 'rx="4"');
		case 2:
			return circle(x + 60, y + 60, 54, "ph-glow") + path(`M${x + 10} ${y + 70} l12 -24 l12 26 l12 -28 l12 30 l12 -26 l12 24 l12 -22 l12 20`, "ch-ironwool") + line(x + 60, y + 90, x + 60, y + 150, "ph-hanger");
		case 3:
			return beaker(x, y, 120, 130, 0.7, "ch-water") + rect(x + 4, y + 104, 112, 22, "ch-precipitate", 'rx="4"');
		case 4:
			return path(`M${x + 30} ${y + 150} q-8 -40 30 -80 q38 40 30 80 Z`, "ph-flame") + rect(x + 20, y + 30, 40, 50, "ch-copper") + rect(x + 60, y + 30, 40, 50, "ch-copper-oxide");
		case 5:
			return beaker(x, y, 120, 130, 0.4, "ch-water") + rect(x + 36, y + 66, 44, 36, "ch-ice", 'rx="6"');
		case 6:
			return beaker(x, y, 120, 130, 0.75, "ch-tea") + rect(x + 30, y + 30, 20, 20, "ch-sugar", 'rx="3"') + bubbles(x + 20, y + 70, 80, 50, 6);
		default:
			return beaker(x, y, 120, 130, 0, "ch-water") + text(x + 60, y + 80, "?", "ch-formula-big", "middle");
	}
}

export function reactionSignsDrawing(v: LabValues): string {
	const e = SIGN_EXPERIMENTS[v.exp];
	return frame(
		e.name + (v.exp ? (e.reaction ? ": chemische Reaktion." : ": keine chemische Reaktion.") : "."),
		optionList(16, 40, 270, SIGN_EXPERIMENTS.map((s) => s.name), v.exp, (i) => (i === 0 ? "" : SIGN_EXPERIMENTS[i].reaction ? "ok" : "bad"), 34, 36) +
			signPicture(v.exp) +
			(v.exp ? badge(310, 270, 200, e.reaction ? "chemische Reaktion" : "keine Reaktion", e.reaction ? "ph-ok" : "ph-bad") + small(410, 322, clip(e.sign, 34)) : small(410, 290, "Wähle einen Versuch.")) +
			small(410, 92, "✓ neuer Stoff · ✗ kein neuer Stoff"),
	);
}

export function daltonDrawing(v: LabValues): string {
	const r = DALTON_REACTIONS[v.r];
	const group = (groups: string[][], x: number, active: boolean) =>
		groups.map((g, i) => `<g class="${active ? "" : "faint"}">${molecule(x, 92 + i * 56, g, 15)}</g>`).join("");
	const count = (groups: string[][]) =>
		Object.entries(atomCount(groups))
			.map(([k, n]) => n + " " + k)
			.join(", ");
	return frame(
		r.name + ", " + (v.step ? "nach" : "vor") + " der Reaktion.",
		title(260, 28, r.name) +
			rect(30, 50, 190, 200, v.step ? "ph-panel" : "ph-ok", 'rx="12"') +
			rect(300, 50, 190, 200, v.step ? "ph-ok" : "ph-panel", 'rx="12"') +
			group(r.before, 125, v.step === 0) +
			group(r.after, 395, v.step === 1) +
			arrow(232, 150, 288, 150, "ph-arrow", 3) +
			label(125, 274, "vorher: " + count(r.before)) +
			label(395, 274, "nachher: " + count(r.after)) +
			small(260, 312, "Die Atome bleiben erhalten; sie ordnen sich nur neu an."),
	);
}

export function massDrawing(v: LabValues): string {
	const m = balanceReading(v.closed, v.progress);
	const gasOut = !v.closed && v.progress > 0;
	const balloon = v.closed ? 10 + v.progress * 0.34 : 0;
	return frame(
		"Waage zeigt " + m.toFixed(2).replace(".", ",") + " g, Gefäß " + (v.closed ? "geschlossen." : "offen."),
		path("M220 130 L220 160 L180 240 L300 240 L260 160 L260 130", "ch-glass") +
			path("M188 226 L212 178 L268 178 L292 226 Z", "ch-water") +
			bubbles(204, 182, 74, 40, Math.round(v.progress / 8)) +
			(v.closed ? path(`M220 130 Q${240 - balloon} ${120 - balloon * 1.6} 240 ${110 - balloon * 2} Q${240 + balloon} ${120 - balloon * 1.6} 260 130 Z`, "ch-balloon") + small(240, 104 - balloon * 2, "Luftballon fängt das Gas") : "") +
			(gasOut ? arrow(232, 124, 216, 70, "ph-arrow-soft", 2) + arrow(248, 124, 262, 66, "ph-arrow-soft", 2) + small(240, 58, "Kohlenstoffdioxid entweicht") : "") +
			rect(140, 242, 200, 14, "ph-metal", 'rx="4"') +
			rect(160, 256, 160, 54, "ph-box", 'rx="10"') +
			rect(180, 266, 120, 32, "ph-screen", 'rx="6"') +
			text(240, 289, m.toFixed(2).replace(".", ",") + " g", "ph-lcd", "middle") +
			lines(370, 90, ["vorher: 104,00 g", "jetzt: " + m.toFixed(2).replace(".", ",") + " g", "Gas: " + fmt(v.progress / 100, 2) + " g"], "ph-label", "start", 24) +
			noteBox(360, 180, 150, v.closed ? "Geschlossen: Die Masse bleibt gleich." : "Offen: Das Gas entweicht, die Waage zeigt weniger.", v.closed ? "ph-ok" : "ph-panel"),
	);
}

// ─── 4.3 Säuren und Basen ───────────────────────────────────────────────────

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

export function hazardDrawing(v: LabValues): string {
	const g = GHS[v.p];
	const cx = 400;
	const cy = 150;
	return frame(
		g.code + ": " + g.name + ", " + g.meaning + ".",
		optionList(16, 26, 230, GHS.map((h) => h.code + " " + h.name), v.p, () => "", 33, 30) +
			polygon([{ x: cx, y: cy - 92 }, { x: cx + 92, y: cy }, { x: cx, y: cy + 92 }, { x: cx - 92, y: cy }], "ch-ghs") +
			ghsGlyph(v.p, cx, cy) +
			label(cx, 272, g.meaning) +
			small(cx, 296, "Beispiel: " + clip(g.example, 26)),
	);
}

export function phDrawing(v: LabValues): string {
	const s = SOLUTIONS[v.s];
	const col = indicatorColour(v.ind, s.ph);
	const x0 = 40;
	const w = 30;
	let scale = "";
	for (let p = 0; p <= 14; p++) scale += rect(x0 + p * w, 240, w, 30, "ch-swatch", `style="fill:${indicatorColour(v.ind, p).hex}"`) + small(x0 + p * w + w / 2, 288, String(p));
	const px = x0 + s.ph * w + w / 2;
	return frame(
		s.name + ": pH etwa " + fmt(s.ph, 1) + ", " + phWord(s.ph) + ", Indikator " + col.name + ".",
		title(260, 28, s.name + " mit " + (v.ind ? "Blaukrautsaft" : "Universalindikator")) +
			testTube(90, 50, 44, 160, 0.7, col.hex) +
			lines(190, 90, ["pH-Wert etwa " + fmt(s.ph, 1), "Die Lösung ist " + phWord(s.ph) + ".", "Indikatorfarbe: " + col.name], "ph-label", "start", 26) +
			small(190, 190, "Farbskala des Indikators:", "start") +
			scale +
			polygon([{ x: px, y: 236 }, { x: px - 9, y: 220 }, { x: px + 9, y: 220 }], "ch-pointer") +
			small(x0, 316, "sauer", "start") +
			small(x0 + 7.5 * w, 316, "neutral") +
			small(x0 + 15 * w, 316, "basisch", "end"),
	);
}

export function acidMakingDrawing(v: LabValues): string {
	const o = OXIDES[v.ox];
	const col = indicatorColour(0, o.kind === "sauer" ? 3 : 10);
	const gas = v.ox < 2;
	return frame(
		o.name + (v.water ? " + Wasser: " + o.product + "." : ", trocken."),
		title(260, 28, o.name + (v.water ? " + Wasser" : "")) +
			beaker(190, 110, 140, 150, v.water ? 0.6 : 0, v.water ? col.hex : "ch-water") +
			(gas
				? molecule(230, 80, v.ox === 0 ? ["O", "S", "O"] : ["O", "C", "O"], 12) + molecule(300, 70, v.ox === 0 ? ["O", "S", "O"] : ["O", "C", "O"], 12) + (v.water ? "" : small(260, 54, "Gas über dem Gefäß"))
				: v.water
					? ""
					: path("M216 256 q44 -40 88 0 Z", "ch-powder") + small(260, 280, "weißes Pulver")) +
			(v.water ? label(260, 290, o.product) + small(260, 312, "Universalindikator: " + col.name + " (" + o.kind + ")") : "") +
			small(260, 334, o.formula),
	);
}

export function protonsDrawing(v: LabValues): string {
	const c = PROTON_CASES[v.c];
	const donor = [0, 1, 0][v.c];
	const before = c.before.split(" + ");
	const after = c.after.split(" + ");
	const box = (x: number, y: number, t: string, cls: string) => rect(x - 70, y - 26, 140, 52, cls, 'rx="14"') + text(x, y + 8, t, "ch-formula", "middle");
	const xs = [150, 370];
	return frame(
		c.name + ": " + c.before + " → " + c.after + ".",
		title(260, 28, c.name) +
			box(xs[0], 122, before[0], v.step ? "ph-panel faint" : "ph-panel") +
			box(xs[1], 122, before[1], v.step ? "ph-panel faint" : "ph-panel") +
			text(260, 130, "+", "ch-formula", "middle") +
			(v.step ? "" : path(`M${xs[donor]} 94 C ${xs[donor]} 56, ${xs[1 - donor]} 56, ${xs[1 - donor]} 94`, "ch-transfer") + text(260, 58, "H⁺", "ch-arrow-label", "middle")) +
			small(xs[donor], 168, "Donator: gibt H⁺ ab") +
			small(xs[1 - donor], 168, "Akzeptor: nimmt H⁺ auf") +
			arrow(260, 180, 260, 210, "ph-arrow", 3) +
			box(xs[0], 250, after[0], v.step ? "ph-ok" : "ph-panel faint") +
			box(xs[1], 250, after[1], v.step ? "ph-ok" : "ph-panel faint") +
			text(260, 258, "+", "ch-formula", "middle") +
			small(260, 318, "Ein Teilchen gibt ein H⁺ (Proton) ab, ein anderes nimmt es auf."),
	);
}

export function acidUsesDrawing(v: LabValues): string {
	const h = HOUSEHOLD[v.prod];
	const cls = h.kind === "sauer" ? "ch-bottle acid" : h.kind === "basisch" ? "ch-bottle base" : "ch-bottle";
	return frame(
		h.name + (h.kind ? ": " + h.kind + "." : "."),
		optionList(16, 40, 250, HOUSEHOLD.map((x) => x.name), v.prod, () => "", 36, 34) +
			path("M370 90 L370 70 L402 70 L402 90 Q430 104 430 140 L430 260 Q430 272 418 272 L354 272 Q342 272 342 260 L342 140 Q342 104 370 90 Z", cls) +
			rect(352, 160, 68, 60, "ph-box", 'rx="6"') +
			text(386, 196, h.kind || "?", "ph-station", "middle") +
			(h.risk ? noteBox(300, 284, 210, "Risiko: " + h.risk, "ph-bad", 34) : small(386, 300, "Wähle ein Produkt.")),
	);
}

// ─── 4.4 Salze ──────────────────────────────────────────────────────────────

export function neutralisationDrawing(v: LabValues): string {
	const ph = titrationPh(v.ml);
	const shown = Math.round(ph * 10) / 10;
	const col = indicatorColour(0, shown === 7 ? 7 : ph);
	const X = (ml: number) => 260 + ml * 11.5;
	const Y = (p: number) => 290 - p * 16;
	return frame(
		"Neutralisation: " + v.ml + " ml Natronlauge zugegeben, pH " + fmt(ph, 1) + ".",
		rect(96, 40, 24, 140, "ch-burette", 'rx="4"') +
			rect(99, 40 + 7 * v.ml * (130 / 140), 18, 136 - 7 * v.ml * (130 / 140), "ch-water") +
			small(130, 54, "Natronlauge", "start") +
			line(108, 180, 108, 196, "ph-wire thin") +
			beaker(60, 200, 96, 100, 0.4 + v.ml * 0.015, col.hex) +
			small(108, 322, "Salzsäure + Indikator (" + col.name + ")") +
			axes(260, 66, 240, 224, "Lauge in ml", "pH") +
			line(X(10), 66, X(10), 290, "ch-level dashed") +
			line(260, Y(7), 500, Y(7), "ch-level dashed") +
			small(X(10) + 4, 84, "neutral bei 10 ml", "start") +
			curve(titrationPh, 0, 20, X, Y, "ch-curve", 200) +
			circle(X(v.ml), Y(ph), 7, "ch-marker") +
			[0, 7, 14].map((p) => small(252, Y(p) + 4, String(p), "end")).join(""),
	);
}

const METHOD_REACTANT = ["Natronlauge", "Magnesium", "Magnesiumoxid"];
const ACIDS = ["Salzsäure", "Schwefelsäure"];

export function saltFormingDrawing(v: LabValues): string {
	const r = saltReaction(v.method, v.acid);
	const box = (x: number, y: number, w: number, t: string, cls: "ph-panel" | "ph-ok") => rect(x, y, w, 48, cls, 'rx="12"') + text(x + w / 2, y + 30, t, "ph-label", "middle");
	return frame(
		r.words + ".",
		title(260, 28, ["Neutralisation", "unedles Metall + Säure", "Metalloxid + Säure"][v.method]) +
			box(40, 60, 190, METHOD_REACTANT[v.method], "ph-panel") +
			text(260, 92, "+", "ch-formula", "middle") +
			box(290, 60, 190, ACIDS[v.acid], "ph-panel") +
			arrow(260, 120, 260, 160, "ph-arrow", 3) +
			box(40, 170, 190, r.salt, "ph-ok") +
			text(260, 202, "+", "ch-formula", "middle") +
			box(290, 170, 190, r.side, "ph-panel") +
			(r.side === "Wasserstoff" ? bubbles(300, 226, 170, 24, 8) + small(385, 268, "Gas: Knallgasprobe") : small(385, 246, "neutral, wenn genau abgemessen")) +
			small(135, 246, "Salz") +
			text(260, 308, r.formula, "ch-formula", "middle"),
	);
}

export function flameTestDrawing(v: LabValues): string {
	const s = FLAME_SALTS[v.salt];
	return frame(
		s.name + ": Flammenfärbung " + s.colour + ".",
		optionList(16, 40, 220, FLAME_SALTS.map((x) => x.name), v.salt, () => "", 36, 28) +
			rect(352, 230, 56, 60, "ph-metal", 'rx="6"') +
			rect(330, 290, 100, 14, "ph-metal", 'rx="4"') +
			path("M354 230 Q340 170 380 80 Q420 170 406 230 Z", "ch-flame", `style="fill:${s.hex}"`) +
			path("M366 230 Q360 196 380 150 Q400 196 394 230 Z", "ch-flame-core") +
			(v.salt ? line(476, 146, 386, 172, "ch-stick") + circle(386, 172, 6, "ch-salt-dot") + small(508, 132, "Magnesiastäbchen", "end") : "") +
			label(380, 60, s.colour),
	);
}

export function ionTestDrawing(v: LabValues): string {
	const pos = precipitate(v.sample, v.reagent);
	return frame(
		ION_SAMPLES[v.sample].name + " mit " + ION_REAGENTS[v.reagent] + ": " + (pos ? "weißer Niederschlag." : "keine Veränderung."),
		optionList(16, 40, 230, ION_SAMPLES.map((s) => s.name), v.sample, () => "", 32, 30) +
			small(16, 194, "Reagenz:", "start") +
			optionList(16, 202, 230, ["Silbernitrat (Chlorid)", "Bariumchlorid (Sulfat)"], v.reagent, () => "", 32, 30) +
			path("M368 40 L368 90 M392 40 L392 90", "ch-glass") +
			rect(364, 30, 32, 16, "ph-metal", 'rx="5"') +
			circle(380, 104, 5, "ch-drop") +
			testTube(350, 120, 60, 180, 0.6, "ch-water") +
			(pos ? path("M352 250 Q380 230 408 250 L408 270 A30 30 0 0 1 352 270 Z", "ch-precipitate") : "") +
			badge(300, 304, 200, pos ? "weißer Niederschlag" : "bleibt klar", pos ? "ph-ok" : "ph-panel"),
	);
}

function usePicture(i: number): string {
	switch (i) {
		case 1:
			return path("M360 260 L366 150 Q380 120 394 150 L400 260 Z", "ch-shaker") + [0, 1, 2].map((k) => circle(372 + k * 8, 136, 2, "ph-dot")).join("") + small(380, 290, "Speisesalz");
		case 2:
			return rect(300, 230, 180, 40, "ch-road") + line(310, 250, 470, 250, "ch-road-line") + [0, 60, 120].map((a) => line(390, 140, 390 + 34 * Math.cos((a * Math.PI) / 180), 140 + 34 * Math.sin((a * Math.PI) / 180), "ch-snow") + line(390, 140, 390 - 34 * Math.cos((a * Math.PI) / 180), 140 - 34 * Math.sin((a * Math.PI) / 180), "ch-snow")).join("");
		case 3:
			return path("M384 250 L384 140 L396 116 L408 140 L408 250 Z", "ch-rocket") + [0, 72, 144, 216, 288].map((a) => circle(396 + 50 * Math.cos((a * Math.PI) / 180), 90 + 40 * Math.sin((a * Math.PI) / 180), 6, "ch-spark-" + (a / 72))).join("");
		case 4:
			return line(396, 270, 396, 160, "ch-stem") + path("M396 200 q-40 -10 -48 -44 q40 4 48 44 M396 180 q40 -10 48 -44 q-40 4 -48 44", "ch-leaf") + rect(320, 270, 150, 20, "ph-ground");
		default:
			return text(396, 200, "?", "ch-formula-big", "middle");
	}
}

export function saltUsesDrawing(v: LabValues): string {
	const u = SALT_USES[v.use];
	return frame(
		u.name + (u.property ? ": " + u.property + "." : "."),
		optionList(16, 40, 230, SALT_USES.map((x) => x.name), v.use, () => "", 40, 30) +
			usePicture(v.use) +
			(u.property ? noteBox(270, 296, 240, clip(u.property, 70), "ph-ok", 36) : ""),
	);
}
