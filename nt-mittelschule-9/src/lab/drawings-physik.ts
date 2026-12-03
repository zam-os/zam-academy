import { fmt } from "../exercises/format";
import type { LabValues, ReadoutValues } from "../model/types";
import {
	ABSORBERS,
	DEMAND,
	DETECTORS,
	HALF_LIVES,
	K_OPTIONS,
	NUCLIDES,
	RADIATIONS,
	SENSORS,
	SOURCES,
	STEADY,
	SYMBOLS,
	TRANSDUCERS,
	WEATHERS,
	alarmOn,
	baseVoltage,
	c14Age,
	countRate,
	daughter,
	energyMix,
	fissions,
	ldr,
	ledOn,
	nucleiLeft,
	ntc,
	reactor,
	reedClosed,
	solarPower,
	transmitted,
	windPower,
} from "./physics";
import { barMagnet, coil, frame, small, title } from "./draw";
import { axes, badge, curve, noteBox } from "./draw-cards";
import { arrow, circle, line, path, polygon, rect, str, text } from "./svg";

/**
 * Drawings of Lernbereich 4.1 to 4.3 (Radioaktivität, Kernenergie,
 * Energieversorgung) and 4.5 (Kommunikations- und Informationstechnik).
 * Each drawing is a pure function of the lab values; meaning carried by a
 * colour is named in text as well.
 */

function scale(x: number, w: number, t0: number, t1: number): (t: number) => number {
	return (t) => x + ((t - t0) / (t1 - t0)) * w;
}

// ─── 4.1 Grundlagen der Radioaktivität ──────────────────────────────────────

export function detectorDrawing(v: LabValues, r: ReadoutValues): string {
	const rate = countRate(v.src, v.d);
	const x = 90 + v.d * 12;
	let det = "";
	if (v.det === 0)
		det =
			rect(x, 146, 64, 28, "ph-metal", 'rx="14"') +
			line(x + 64, 160, x + 80, 200, "ph-wire thin") +
			rect(x + 30, 200, 96, 40, "ph-box", 'rx="6"') +
			text(x + 78, 226, fmt(rate, 0), "ph-lcd", "middle") +
			small(x + 78, 256, "Impulse pro Minute");
	if (v.det === 1) {
		const black = Math.min(0.95, 0.04 + (rate - 20) / 600);
		det = rect(x, 110, 24, 100, "nt-film", `style="fill-opacity:${fmt(black, 2).replace(",", ".")}"`) + small(x + 12, 230, "Fotopapier");
	}
	if (v.det === 2) {
		let tracks = "";
		const n = Math.min(24, Math.round(rate / 30));
		for (let i = 0; i < n; i++) {
			const y = 110 + ((i * 37) % 100);
			const x0 = x + 6 + ((i * 53) % 60);
			tracks += line(x0, y, x0 + 14 + (i % 3) * 6, y + ((i % 5) - 2) * 4, "nt-track");
		}
		det = rect(x, 100, 96, 120, "ph-box", 'rx="8"') + tracks + small(x + 48, 240, "Nebelkammer");
	}
	const dots = v.src ? Array.from({ length: Math.min(12, Math.round(Math.log2(rate))) }, (_e, i) => circle(90 + ((i * 41) % Math.max(10, x - 96)), 150 + ((i * 29) % 24), 2.5, "nt-ray-dot")).join("") : "";
	return frame(
		`${SOURCES[v.src]}, ${DETECTORS[v.det]}, Abstand ${fmt(v.d, 0)} cm: ${fmt(rate, 0)} Impulse pro Minute.`,
		(v.src ? rect(28, 132, 56, 56, "nt-source", 'rx="8"') + text(56, 166, "☢", "ch-formula", "middle") : rect(28, 132, 56, 56, "ph-ghost-bar", 'rx="8"')) +
			small(56, 210, v.src ? SOURCES[v.src].split(" ")[0] : "keine Quelle") +
			dots +
			det +
			line(56, 282, x, 282, "ph-axis") +
			line(56, 276, 56, 288, "ph-axis") +
			line(x, 276, x, 288, "ph-axis") +
			small((56 + x) / 2, 300, `${fmt(v.d, 0)} cm`) +
			noteBox(20, 20, 480, str(r, "show") || "Wähle Quelle und Nachweisgerät.", "ph-panel", 66) +
			small(260, 318, "Auch ohne Quelle zählt das Zählrohr etwa 20 Impulse") +
			small(260, 334, "pro Minute: natürliche Umgebungsstrahlung."),
	);
}

const RAY_CLASS = ["nt-ray-a", "nt-ray-b", "nt-ray-g"];

function absorber(i: number, x: number): string {
	if (i === 1) return rect(x - 2, 80, 4, 150, "nt-paper");
	if (i === 2) return rect(x - 6, 80, 12, 150, "ph-alu");
	if (i === 3) return rect(x - 20, 80, 40, 150, "nt-lead");
	return "";
}

export function radiationTypesDrawing(v: LabValues): string {
	const t = transmitted(v.r, v.abs);
	const cls = RAY_CLASS[v.r];
	const after = t ? arrow(272, 155, 470, 155, cls, 1 + (t / 100) * 7) : text(360, 162, "✗ abgeschirmt", "ph-warn", "middle");
	const table = ABSORBERS.map((a, i) => {
		const ti = transmitted(v.r, i);
		return text(30, 272 + i * 18, a, i === v.abs ? "ch-option active" : "ch-option") + rect(200, 262 + i * 18, 2.1 * ti, 12, "ch-progress", 'rx="3"') + small(470, 273 + i * 18, fmt(ti, 0) + " %", "end");
	}).join("");
	return frame(
		`${RADIATIONS[v.r].name} durch ${ABSORBERS[v.abs]}: ${fmt(t, 0)} % kommen durch.`,
		title(260, 30, RADIATIONS[v.r].name) +
			small(260, 52, RADIATIONS[v.r].what) +
			rect(30, 130, 50, 50, "nt-source", 'rx="8"') +
			text(55, 162, "☢", "ch-formula", "middle") +
			arrow(84, 155, v.abs ? 230 : 268, 155, cls, 8) +
			absorber(v.abs, 250) +
			after +
			small(250, 248, v.abs ? ABSORBERS[v.abs] : "kein Hindernis") +
			table,
	);
}

/** A nuclide in A/Z notation: mass number top left, atomic number bottom left. */
function nuclide(x: number, y: number, a: string, z: string, symbol: string): string {
	return text(x, y - 14, a, "ph-small", "end") + text(x, y + 12, z, "ph-small", "end") + text(x + 2, y + 8, symbol, "ch-formula-big", "start");
}

export function decayEquationDrawing(v: LabValues): string {
	if (!v.n) return frame("Noch kein Mutterkern gewählt.", title(260, 40, "Zerfallsgleichungen") + noteBox(40, 80, 440, "Wähle einen Mutterkern. Stelle dann ein, wie sich Massenzahl A und Ordnungszahl Z ändern.", "ph-panel", 60) + noteBox(40, 180, 440, "α-Zerfall: A − 4, Z − 2 (ein Heliumkern fliegt weg). β-Zerfall: A bleibt, Z + 1 (ein Elektron fliegt weg).", "ph-ok", 60));
	const m = NUCLIDES[v.n];
	const d = daughter(v.n, v.da, v.dz);
	const alpha = v.da === 1 && v.dz === 0;
	const beta = v.da === 0 && v.dz === 3;
	const sym = m.name.split("‑")[0];
	const mSym = SYMBOLS[m.z] ?? sym;
	const dSym = SYMBOLS[d.z] ?? "?";
	const particle = alpha ? nuclide(420, 120, "4", "2", "He") : beta ? nuclide(420, 120, "0", "−1", "e") : text(430, 128, "?", "ch-formula-big", "start");
	const emitted = alpha
		? circle(400, 236, 8, "ph-ball ph-ball-0") + circle(414, 236, 8, "ph-ball ph-ball-2") + circle(400, 250, 8, "ph-ball ph-ball-2") + circle(414, 250, 8, "ph-ball ph-ball-0")
		: beta
			? circle(406, 242, 6, "ph-electron")
			: "";
	let core = "";
	for (let i = 0; i < 19; i++) {
		const a = i * 2.4;
		const rr = 6 * Math.sqrt(i);
		core += circle(160 + rr * Math.cos(a), 244 + rr * Math.sin(a), 8, i % 2 ? "ph-ball ph-ball-2" : "ph-ball ph-ball-0");
	}
	return frame(
		`${m.name} (${m.decay}-Strahler): ${mSym}-${m.a} → ${dSym}-${d.a}${d.right ? ", richtig" : ", noch nicht richtig"}.`,
		nuclide(70, 120, fmt(m.a, 0), fmt(m.z, 0), mSym) +
			text(160, 128, "→", "ch-formula-big", "middle") +
			nuclide(230, 120, fmt(d.a, 0), fmt(d.z, 0), dSym) +
			text(370, 128, "+", "ch-formula-big", "middle") +
			particle +
			badge(40, 170, 440, d.right ? `richtig: ${m.decay}-Zerfall` : `${m.name} ist ein ${m.decay}-Strahler; prüfe A und Z`, d.right ? "ph-ok" : "ph-bad", 32) +
			core +
			(emitted ? arrow(200, 244, 380, 244, "ph-arrow-soft", 2) + emitted + small(408, 280, alpha ? "Heliumkern" : "Elektron") : "") +
			small(160, 290, "Mutterkern (Modell)") +
			small(260, 330, "Massenzahlen und Ordnungszahlen sind auf beiden Seiten gleich."),
	);
}

export function halfLifeDrawing(v: LabValues): string {
	const left = nucleiLeft(v.t);
	const alive = Math.round(left / 10);
	const h = HALF_LIVES[v.s];
	let grid = "";
	for (let i = 0; i < 100; i++) {
		const rank = (i * 37) % 100;
		grid += circle(36 + (i % 10) * 20, 64 + Math.floor(i / 10) * 20, 7, rank < alive ? "ch-nucleus" : "ph-spot");
	}
	const X = scale(290, 210, 0, 6);
	const Y = scale(260, -190, 0, 1000);
	return frame(
		`${h.name} nach ${fmt(v.t, 1)} Halbwertszeiten (${fmt(v.t * h.value, 1)} ${h.unit}): noch ${fmt(left, 0)} von ${fmt(1000, 0)} Kernen.`,
		title(130, 34, h.name + ": " + fmt(h.value, 1) + " " + h.unit) +
			grid +
			small(126, 280, `ein Punkt: 10 Kerne; noch ${fmt(left, 0)} von ${fmt(1000, 0)}`) +
			axes(290, 70, 210, 190, "Halbwertszeiten", "Kerne") +
			[0, 1, 2, 3, 4, 5, 6].map((k) => small(X(k), 278, fmt(k, 0))).join("") +
			[1000, 500, 250].map((k) => line(286, Y(k), 290, Y(k), "ph-axis") + small(282, Y(k) + 4, fmt(k, 0), "end")).join("") +
			[1, 2].map((k) => line(X(k), Y(1000 * 0.5 ** k), X(k), 260, "ch-level dashed") + line(290, Y(1000 * 0.5 ** k), X(k), Y(1000 * 0.5 ** k), "ch-level dashed")).join("") +
			curve((t) => nucleiLeft(t), 0, 6, X, Y, "ch-curve", 90) +
			circle(X(v.t), Y(left), 6, "ch-marker") +
			small(260, 320, `vergangene Zeit: ${fmt(v.t * h.value, 1)} ${h.unit}; Aktivität ${fmt(8000 * 0.5 ** v.t, 0)} Bq`),
	);
}

export function datingDrawing(v: LabValues): string {
	const age = c14Age(v.p);
	const X = scale(70, 420, 0, 40000);
	const Y = scale(280, -210, 0, 100);
	return frame(
		`Noch ${fmt(v.p, 0)} % des Kohlenstoff‑14: Der Fund ist etwa ${fmt(age, 0)} Jahre alt.`,
		axes(70, 70, 420, 210, "Alter in Jahren", "C‑14 in %") +
			[0, 10000, 20000, 30000, 40000].map((a) => small(X(a), 298, fmt(a, 0))).join("") +
			[0, 50, 100].map((p) => small(62, Y(p) + 4, fmt(p, 0), "end")).join("") +
			[1, 2].map((k) => line(X(5730 * k), Y(100 * 0.5 ** k), X(5730 * k), 280, "ch-level dashed")).join("") +
			small(X(5730) + 4, Y(50) - 6, "5730 Jahre: 50 %", "start") +
			curve((a) => 100 * 0.5 ** (a / 5730), 0, 40000, X, Y, "ch-curve", 120) +
			line(70, Y(v.p), X(age), Y(v.p), "ch-select") +
			line(X(age), Y(v.p), X(age), 280, "ch-select") +
			circle(X(age), Y(v.p), 6, "ch-marker") +
			small(260, 26, "Lebewesen nehmen C‑14 auf, bis sie sterben; danach zerfällt es.") +
			small(260, 330, `Alter ≈ ${fmt(age, 0)} Jahre (${fmt(Math.log2(100 / v.p), 1)} Halbwertszeiten)`),
	);
}

// ─── 4.2 Kernenergie ────────────────────────────────────────────────────────

export function chainReactionDrawing(v: LabValues): string {
	const k = K_OPTIONS[v.k].k;
	const n = fissions(v.k, v.g);
	const X = (g: number) => 70 + g * 42;
	const Y = (value: number) => 230 - Math.log2(value) * 8.5;
	let points = "";
	for (let g = 0; g <= 10; g++) points += circle(X(g), Y(fissions(v.k, g)), g === v.g ? 7 : 4, g <= v.g ? (g === v.g ? "ch-marker" : "ch-progress") : "ph-spot");
	const go = v.k === 0 ? [0.5, 0, 0] : v.k === 1 ? [1, 0, 0] : [1, 1, 0];
	const neutrons = [-30, 0, 30]
		.map((dy, i) => arrow(238, 66, 296, 66 + dy, go[i] === 1 ? "ph-force" : go[i] ? "ph-force-line" : "ph-arrow-soft", 2) + circle(300, 66 + dy, 5, go[i] ? "ph-electron" : "ph-spot"))
		.join("");
	return frame(
		`${K_OPTIONS[v.k].name}. Generation ${v.g}: ${fmt(n, 2)} Spaltungen.`,
		circle(60, 66, 5, "ph-electron") +
			arrow(68, 66, 110, 66, "ph-arrow", 2) +
			circle(140, 66, 24, "ch-nucleus") +
			text(140, 71, "U‑235", "ch-nucleus-small", "middle") +
			arrow(166, 66, 196, 46, "ph-arrow-soft", 2) +
			arrow(166, 66, 196, 86, "ph-arrow-soft", 2) +
			circle(210, 40, 13, "ch-nucleus") +
			circle(210, 92, 13, "ch-nucleus") +
			neutrons +
			small(400, 50, `weiter spalten im Mittel: ${fmt(k, 1)}`) +
			small(400, 70, "Neutron je Spaltung") +
			line(60, Y(1), 500, Y(1), "ch-level dashed") +
			small(56, Y(1) + 4, "1", "end") +
			small(56, Y(1024) + 4, "1024", "end") +
			small(56, Y(1 / 1024) + 4, "1/1024", "end") +
			line(60, Y(1024), 60, Y(1 / 1024), "ph-axis") +
			points +
			[0, 5, 10].map((g) => small(X(g), 334, "Gen. " + g)).join("") +
			small(X(v.g), Y(n) - 12, fmt(n, 2)),
	);
}

export function reactorDrawing(v: LabValues): string {
	const st = reactor(v.rods, v.cool ? 0 : 1);
	const depth = (v.rods / 100) * 150;
	let rods = "";
	for (let i = 0; i < 4; i++) rods += rect(84 + i * 46, 120, 16, 150, "nt-fuel", 'rx="3"');
	for (let i = 0; i < 3; i++) rods += rect(106 + i * 46, 120 - 50, 12, 50 + depth, "nt-control", 'rx="2"');
	const glow = `<rect x="70" y="110" width="200" height="170" rx="16" class="ph-glow" opacity="${fmt(st.power / 100, 2).replace(",", ".")}" />`;
	return frame(
		`Steuerstäbe ${fmt(v.rods, 0)} % eingefahren, Kühlung ${v.cool ? "ausgefallen" : "läuft"}: Leistung ${fmt(st.power, 0)} %. ${st.state}.`,
		rect(60, 90, 220, 200, "ph-water-box", 'rx="20"') +
			glow +
			rods +
			small(170, 310, "Brennstäbe (hell), Steuerstäbe (dunkel)") +
			path("M280 130 L360 130 L360 250 L280 250", v.cool ? "ph-water-line" : "ph-steam") +
			(v.cool ? text(374, 196, "✗", "ph-warn", "start") : arrow(360, 160, 360, 220, "ph-arrow", 2)) +
			small(380, 124, v.cool ? "Kühlung ausgefallen" : "Kühlwasser", "start") +
			small(300, 52, "Leistung " + fmt(st.power, 0) + " %", "start") +
			rect(300, 60, 190 * (st.power / 100), 16, "ch-progress", 'rx="5"') +
			rect(300, 60, 190, 16, "ph-ghost-bar", 'rx="5" style="fill:none"') +
			small(300, 286, "Wärme im Kern " + fmt(st.heat, 0) + " %", "start") +
			rect(300, 294, 190 * Math.min(1, st.heat / 106), 16, st.danger ? "nt-hot" : "ch-progress", 'rx="5"') +
			badge(380, 140, 124, st.danger ? "Gefahr" : st.power ? "in Betrieb" : "abgeschaltet", st.danger ? "ph-bad" : "ph-ok") +
			noteBox(380, 186, 124, st.state, st.danger ? "ph-bad" : "ph-panel", 17),
	);
}

// ─── 4.3 Energieversorgung im Wandel ────────────────────────────────────────

export function energyMixDrawing(v: LabValues): string {
	const mix = energyMix(v.coal, v.nuc, v.ren);
	const parts: Array<[number, string, string]> = [
		[v.coal, "nt-coal", "Kohle"],
		[mix.oilGas, "nt-oil", "Erdöl, Erdgas"],
		[v.nuc, "ph-e-nuc", "Kernenergie"],
		[v.ren, "ph-e-pot", "erneuerbar"],
	];
	const total = v.coal + v.nuc + v.ren + mix.oilGas;
	const unit = 460 / Math.max(100, total);
	let x = 30;
	const bar = parts
		.map(([share, cls, name]) => {
			const w = share * unit;
			const out = (w > 0 ? rect(x, 80, w, 50, cls) : "") + (w >= 44 ? text(x + w / 2, 110, fmt(share, 0) + " %", "ph-e-text", "middle") : "") + (w >= 60 ? small(x + w / 2, 150, name) : "");
			x += w;
			return out;
		})
		.join("");
	const Y100 = 30 + 100 * unit;
	return frame(
		`Energiemix im Modell: Kohle ${v.coal} %, Erdöl und Erdgas ${mix.oilGas} %, Kernenergie ${v.nuc} %, erneuerbar ${v.ren} %. ${mix.valid ? "CO₂-Vergleichswert " + fmt(mix.co2, 0) : "mehr als 100 %"}.`,
		title(260, 34, "Primärenergie: Anteile im Modell") +
			bar +
			rect(30, 80, 460, 50, "ph-ghost-bar", 'style="fill:none"') +
			line(Y100, 70, Y100, 140, "ch-level dashed") +
			small(Y100, 64, "100 %") +
			(mix.valid ? "" : text(260, 176, "mehr als 100 %: verringere einen Anteil", "ph-warn", "middle")) +
			small(30, 206, "CO₂-Ausstoß (Vergleichswert; Startwert 60)", "start") +
			rect(30, 214, 460, 26, "ph-ghost-bar", 'rx="6"') +
			rect(30, 214, 4.6 * mix.co2, 26, "nt-co2", 'rx="6"') +
			line(30 + 4.6 * 60, 208, 30 + 4.6 * 60, 246, "ch-level dashed") +
			text(36 + 4.6 * mix.co2, 233, fmt(mix.co2, 0), "ch-option active", "start") +
			noteBox(30, 262, 460, "Kohle setzt je Anteil am meisten CO₂ frei, Erdöl und Erdgas etwas weniger; Kernenergie und erneuerbare Energien im Betrieb kaum.", "ph-panel", 64),
	);
}

export function renewablesDrawing(v: LabValues): string {
	const X = scale(60, 420, 0, 24);
	const Y = scale(290, -220, 0, 140);
	const wind = windPower(v.w);
	const pts = (f: (h: number) => number, g: (h: number) => number) => {
		const top: Array<{ x: number; y: number }> = [];
		const bottom: Array<{ x: number; y: number }> = [];
		for (let i = 0; i <= 96; i++) {
			const h = (24 * i) / 96;
			top.push({ x: X(h), y: Y(f(h)) });
			bottom.unshift({ x: X(h), y: Y(g(h)) });
		}
		return [...top, ...bottom];
	};
	const sum = solarPower(v.w, v.h) + wind + STEADY;
	return frame(
		`${WEATHERS[v.w]}, ${fmt(v.h, 0)} Uhr: zusammen ${fmt(sum, 0)} von ${DEMAND} Einheiten Bedarf.`,
		small(60, 30, WEATHERS[v.w], "start") +
			polygon(pts(() => STEADY, () => 0), "ph-e-pot") +
			polygon(pts(() => STEADY + wind, () => STEADY), "ph-e-kin") +
			polygon(pts((h) => STEADY + wind + solarPower(v.w, h), () => STEADY + wind), "ph-e-el") +
			axes(60, 70, 420, 220, "Uhrzeit", "Leistung (Einheiten)") +
			[0, 6, 12, 18, 24].map((h) => small(X(h), 308, fmt(h, 0))).join("") +
			[0, 70, 140].map((p) => small(52, Y(p) + 4, fmt(p, 0), "end")).join("") +
			line(60, Y(DEMAND), 480, Y(DEMAND), "ch-level dashed") +
			small(478, Y(DEMAND) - 6, "Bedarf 70", "end") +
			line(X(v.h), 70, X(v.h), 290, "ch-select") +
			circle(X(v.h), Y(sum), 6, "ch-marker") +
			rect(330, 18, 14, 14, "ph-e-el") +
			small(348, 30, "Photovoltaik", "start") +
			rect(330, 38, 14, 14, "ph-e-kin") +
			small(348, 50, "Wind", "start") +
			rect(330, 58, 14, 14, "ph-e-pot") +
			small(348, 70, "Biomasse, Wasserkraft", "start") +
			small(260, 334, sum >= DEMAND ? "Bedarf gedeckt" : `Lücke: ${fmt(DEMAND - sum, 0)} Einheiten (Speicher oder andere Kraftwerke nötig)`),
	);
}

// ─── 4.5 Kommunikations- und Informationstechnik ────────────────────────────

export function microphoneDrawing(v: LabValues, r: ReadoutValues): string {
	const mic = v.dev === 0;
	const shift = (v.a / 10) * 10;
	const waves = v.a ? [20, 40, 60].map((d) => path(`M${mic ? 90 - d : 90 - d} 110 q-${10 + v.a} 50 0 100`, "ph-wave-line")).join("") : "";
	return frame(
		`${TRANSDUCERS[v.dev]}: Ausschlag ${fmt(v.a, 0)}, ${fmt(v.f, 0)} Hz, Scheitelwert ${fmt(2 * v.a, 0)} mV.`,
		title(160, 30, TRANSDUCERS[v.dev]) +
			waves +
			small(50, 230, mic ? "Schall kommt an" : "Schall geht aus") +
			path(`M${100 + shift} 90 q-18 70 0 140`, "ph-membrane") +
			line(100 + shift, 160, 150 + shift, 160, "ph-wire") +
			coil(150 + shift, 200 + shift, 160, 6, 40, v.a ? "ph-coil on" : "ph-coil") +
			barMagnet(230, 160, 90, 30) +
			small(176, 210, "Spule") +
			small(252, 134, "Dauermagnet") +
			small(104, 252, "Membran") +
			path(`M${200 + shift} 140 L${200 + shift} 70 L300 70`, "ph-wire thin") +
			path(`M${150 + shift} 180 L${150 + shift} 280 L300 280 L300 214`, "ph-wire thin") +
			arrow(mic ? 270 : 330, 46, mic ? 330 : 270, 46, "ph-arrow", 2.5) +
			small(300, 36, mic ? "Spannung zum Verstärker" : "Wechselstrom vom Verstärker") +
			rect(300, 70, 200, 144, "ph-screen", 'rx="8"') +
			curve((t) => v.a * Math.sin(2 * Math.PI * (v.f / 100) * t), 0, 1, (t) => 300 + t * 200, (y) => 142 - y * 6.5, "ph-wave", 200) +
			small(400, 232, `${fmt(v.f / 100, 0)} Schwingungen im Bild`) +
			noteBox(20, 290, 480, str(r, "chain"), "ph-panel", 66),
	);
}

function ldrSymbol(x: number, y: number): string {
	return rect(x - 30, y - 12, 60, 24, "ph-box", 'rx="2"') + arrow(x - 30, y - 42, x - 10, y - 18, "ph-arrow", 2) + arrow(x - 12, y - 46, x + 8, y - 22, "ph-arrow", 2);
}

export function sensorsDrawing(v: LabValues): string {
	if (v.s === 0) {
		const R = ldr(v.light);
		const X = scale(260, 230, 0, 100);
		const Y = (kOhm: number) => 270 - (Math.log10(kOhm) / 3) * 200;
		return frame(
			`Fotowiderstand bei ${fmt(v.light, 0)} % Helligkeit: ${fmt(R, 1)} kΩ.`,
			circle(80, 70, 22, v.light ? "ph-lamp on" : "ph-lamp") +
				`<circle cx="80" cy="70" r="${20 + v.light * 0.3}" class="ph-glow" />` +
				ldrSymbol(110, 180) +
				small(110, 214, "Fotowiderstand (LDR)") +
				text(110, 250, fmt(R, 1) + " kΩ", "ph-lcd", "middle") +
				axes(260, 70, 230, 200, "Helligkeit in %", "Widerstand in kΩ") +
				[1, 10, 100, 1000].map((k) => small(252, Y(k) + 4, fmt(k, 0), "end")).join("") +
				curve((l) => Y(ldr(l)), 0, 100, X, (y) => y, "ch-curve", 100) +
				circle(X(v.light), Y(R), 6, "ch-marker") +
				small(260, 320, "hell: kleiner Widerstand, dunkel: großer Widerstand"),
		);
	}
	if (v.s === 1) {
		const R = ntc(v.t);
		const X = scale(260, 230, 0, 60);
		const Y = scale(270, -200, 0, 30);
		return frame(
			`Heißleiter bei ${fmt(v.t, 0)} °C: ${fmt(R, 1)} kΩ.`,
			rect(70, 60, 14, 160, "ph-box", 'rx="7"') +
				rect(71, 220 - (v.t / 60) * 158, 12, (v.t / 60) * 158, "nt-hot", 'rx="6"') +
				small(77, 240, fmt(v.t, 0) + " °C") +
				rect(120, 150, 60, 24, "ph-box", 'rx="2"') +
				line(110, 190, 190, 134, "ph-wire thin") +
				small(150, 214, "Heißleiter (NTC)") +
				text(150, 250, fmt(R, 1) + " kΩ", "ph-lcd", "middle") +
				axes(260, 70, 230, 200, "Temperatur in °C", "Widerstand in kΩ") +
				[0, 10, 20, 30].map((k) => small(252, Y(k) + 4, fmt(k, 0), "end")).join("") +
				curve((t) => ntc(t), 0, 60, X, Y, "ch-curve", 90) +
				circle(X(v.t), Y(R), 6, "ch-marker") +
				small(260, 320, "warm: kleiner Widerstand, kalt: großer Widerstand"),
		);
	}
	const closed = reedClosed(v.d);
	const mx = 250 + v.d * 6;
	return frame(
		`Reed-Kontakt, Magnet ${fmt(v.d, 0)} mm entfernt: Kontakt ${closed ? "geschlossen" : "offen"}.`,
		title(260, 34, SENSORS[2].name) +
			`<rect x="80" y="120" width="200" height="50" rx="25" class="ch-glass" />` +
			line(60, 145, 176, 145, "ph-wire") +
			line(300, 145, 184, closed ? 145 : 131, "ph-wire") +
			barMagnet(mx, 230, 90, 26) +
			line(180, 190, 180, 200, "ph-axis") +
			small((180 + mx) / 2, 276, `${fmt(v.d, 0)} mm`) +
			line(180, 262, mx - 45, 262, "ph-axis") +
			badge(340, 120, 160, closed ? "Kontakt geschlossen" : "Kontakt offen", closed ? "ph-ok" : "ph-panel") +
			small(420, 176, "schließt bei 10 mm und näher") +
			small(260, 320, "Einsatz: " + SENSORS[2].use),
	);
}

function diode(x: number, y: number, down: boolean, on: boolean): string {
	const tri = down
		? [
				{ x: x - 16, y: y - 12 },
				{ x: x + 16, y: y - 12 },
				{ x, y: y + 12 },
			]
		: [
				{ x: x - 16, y: y + 12 },
				{ x: x + 16, y: y + 12 },
				{ x, y: y - 12 },
			];
	return polygon(tri, on ? "ph-conductor on" : "ph-conductor") + line(x - 16, down ? y + 12 : y - 12, x + 16, down ? y + 12 : y - 12, "ph-wire");
}

export function componentsDrawing(v: LabValues): string {
	const on = ledOn(v.rev, v.mag);
	const wire = on ? "ph-wire on" : "ph-wire";
	return frame(
		`Leuchtdiode in ${v.rev ? "Sperrrichtung" : "Durchlassrichtung"}, Reed-Kontakt ${v.mag ? "geschlossen" : "offen"}: Die Leuchtdiode ${on ? "leuchtet" : "bleibt dunkel"}.`,
		rect(44, 140, 32, 60, "ph-battery", 'rx="4"') +
			text(60, 134, "+", "ph-label", "middle") +
			text(60, 220, "−", "ph-label", "middle") +
			path("M60 140 L60 70 L200 70", wire) +
			line(200, 70, 236, 70, wire) +
			line(280, 70, 244, v.mag ? 70 : 54, wire) +
			path("M280 70 L400 70 L400 148", wire) +
			diode(400, 160, !v.rev, on) +
			(on ? circle(400, 160, 30, "ph-glow") : "") +
			path("M400 172 L400 280 L290 280", wire) +
			rect(200, 270, 90, 20, "ph-box", 'rx="3"') +
			path("M200 280 L60 280 L60 200", wire) +
			(v.mag ? barMagnet(240, 108, 80, 22) : barMagnet(480, 30, 60, 18)) +
			small(240, 46, "Reed-Kontakt") +
			small(245, 308, "Vorwiderstand") +
			small(438, 146, "Leuchtdiode", "start") +
			small(438, 164, v.rev ? "in Sperr-" : "in Durchlass-", "start") +
			small(438, 180, "richtung", "start") +
			badge(150, 170, 200, on ? "leuchtet" : "dunkel", on ? "ph-ok" : "ph-panel") +
			small(250, 330, on ? "Strom fließt im geschlossenen Kreis" : v.rev ? "Diode sperrt" : "Kontakt offen: kein Strom"),
	);
}

export function alarmDrawing(v: LabValues): string {
	const ub = baseVoltage(v.light, v.poti);
	const alarm = alarmOn(v.light, v.poti);
	const X = scale(360, 140, 0, 100);
	const Y = scale(250, -180, 0, 9);
	return frame(
		`Helligkeit ${fmt(v.light, 0)} %, einstellbarer Widerstand ${fmt(v.poti, 0)} kΩ: ${fmt(ub, 2)} V an der Basis, ${alarm ? "Alarm" : "still"}.`,
		line(30, 40, 330, 40, "ph-wire") +
			line(30, 300, 330, 300, "ph-wire") +
			small(30, 32, "+9 V", "start") +
			small(30, 320, "0 V", "start") +
			line(120, 40, 120, 70, "ph-wire") +
			rect(108, 70, 24, 60, "ph-box", 'rx="2"') +
			arrow(96, 126, 144, 76, "ph-arrow", 2) +
			small(96, 100, "Poti", "end") +
			line(120, 130, 120, 180, "ph-wire") +
			rect(108, 180, 24, 60, "ph-box", 'rx="2"') +
			arrow(70, 170, 100, 190, "ph-arrow", 2) +
			arrow(66, 186, 96, 206, "ph-arrow", 2) +
			small(96, 260, "LDR", "end") +
			line(120, 240, 120, 300, "ph-wire") +
			circle(120, 155, 4, "ph-dot") +
			line(120, 155, 230, 155, alarm ? "ph-wire on" : "ph-wire") +
			circle(260, 155, 30, "ph-box") +
			line(246, 135, 246, 175, "ph-wire") +
			line(230, 155, 246, 155, "ph-wire") +
			line(246, 145, 272, 128, "ph-wire") +
			line(246, 165, 272, 182, "ph-wire") +
			line(272, 128, 272, 100, alarm ? "ph-wire on" : "ph-wire") +
			line(272, 182, 272, 300, alarm ? "ph-wire on" : "ph-wire") +
			rect(252, 64, 40, 36, alarm ? "ph-lamp on" : "ph-lamp", 'rx="6"') +
			line(272, 40, 272, 64, "ph-wire") +
			(alarm ? [10, 20].map((d) => path(`M${298 + d} 66 q${8} 16 0 32`, "ph-wave-line")).join("") : "") +
			small(244, 86, "Summer", "end") +
			small(232, 202, "Transistor", "end") +
			text(176, 146, fmt(ub, 2) + " V", "ph-lcd", "middle") +
			axes(360, 70, 140, 180, "Helligkeit %", "Basis in V", "middle") +
			[0, 9].map((u) => small(354, Y(u) + 4, fmt(u, 0), "end")).join("") +
			line(360, Y(0.7), 500, Y(0.7), "ch-level dashed") +
			small(500, Y(0.7) - 6, "0,7 V", "end") +
			curve((l) => baseVoltage(l, v.poti), 0, 100, X, Y, "ch-curve", 100) +
			circle(X(v.light), Y(ub), 6, "ch-marker") +
			badge(360, 290, 140, alarm ? "Alarm!" : "still", alarm ? "ph-bad" : "ph-ok", 30),
	);
}
