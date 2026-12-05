import { fmt } from "../exercises/format";
import type { LabValues, ReadoutValues } from "../model/types";
import { badge, clip, curve, lines, noteBox, wrap } from "./draw-cards";
import { cell, frame, lamp, small, title } from "./draw";
import {
	CONTENTS,
	DEVICE_FAMILIES,
	DEVICE_HISTORY,
	EXPERIMENTS,
	FILE_SIZES,
	GATES,
	LINKS,
	MEDIA,
	PLACE_VALUES,
	ROADS,
	SAMPLE_COUNTS,
	acceleratedPath,
	acceleratedSpeed,
	binaryCode,
	fill,
	gateOutput,
	generationAt,
	levelValue,
	levels,
	samples,
	sizeText,
	stopping,
	toKmh,
	transferTime,
	uniformPath,
} from "./physics";
import { arrow, circle, line, path, polygon, rect, str, text } from "./svg";

/**
 * Drawings of Lernbereich 2 (Lebensgrundlage digitale Technik) and 4.3
 * (Bewegungen). Each drawing is a pure function of the lab values; meaning
 * carried by a colour (analog/digital, 0/1, reaction/braking) is named in
 * text as well.
 */

// ─── shared pieces ──────────────────────────────────────────────────────────

/** A small diagram: axes, a curve f on [0, tMax] up to tNow, a dot at tNow. */
function miniChart(
	x: number,
	y: number,
	w: number,
	h: number,
	tMax: number,
	yMax: number,
	f: (t: number) => number,
	tNow: number,
	caption: string,
	yLabel: string,
	cls = "ch-curve",
): string {
	const X = (t: number) => x + (t / tMax) * w;
	const Y = (value: number) => y + h - (Math.max(0, Math.min(yMax, value)) / yMax) * h;
	const ghost = curve(f, 0, tMax, X, Y, cls + " faint", 60);
	const done = tNow > 0 ? curve(f, 0, tNow, X, Y, cls, 60) : "";
	return (
		rect(x - 6, y - 26, w + 12, h + 46, "ph-panel", 'rx="8"') +
		line(x, y + h, x + w, y + h, "ph-axis") +
		line(x, y + h, x, y, "ph-axis") +
		small(x + 2, y - 10, yLabel, "start") +
		small(x + w, y + h + 14, "t", "end") +
		ghost +
		done +
		circle(X(tNow), Y(f(tNow)), 4, "ch-marker") +
		small(x + w / 2, y - 10, caption, "start")
	);
}

/** A car seen from the side, its front at x. */
function car(x: number, y: number): string {
	return (
		rect(x - 54, y - 22, 54, 18, "ph-motor", 'rx="6"') +
		path(`M${x - 44} ${y - 22} L${x - 36} ${y - 36} L${x - 16} ${y - 36} L${x - 8} ${y - 22} Z`, "ph-blade") +
		circle(x - 42, y - 3, 6, "ph-wheel") +
		circle(x - 12, y - 3, 6, "ph-wheel")
	);
}

// ─── LB 2 · Digitale Geräte ─────────────────────────────────────────────────

export function deviceHistoryDrawing(v: LabValues): string {
	const list = DEVICE_HISTORY[v.fam];
	const gen = generationAt(v.fam, v.year);
	const X = (year: number) => 40 + ((year - 1950) / 75) * 440;
	const bands = list
		.map((g, i) => {
			const end = i + 1 < list.length ? list[i + 1].from : 2025;
			return (
				rect(X(Math.max(1950, g.from)), 214, X(end) - X(Math.max(1950, g.from)), 26, g.digital ? "ph-ok" : "ph-zone", 'rx="4"') +
				small(X(Math.max(1950, g.from)) + 3, 207, String(g.from), "start")
			);
		})
		.join("");
	const current = list[gen];
	return frame(
		`${DEVICE_FAMILIES[v.fam]} im Jahr ${v.year}: ${current.name}, ${current.digital ? "digital" : "analog"}.`,
		title(260, 32, `${DEVICE_FAMILIES[v.fam]} im Jahr ${v.year}`) +
			badge(150, 50, 220, current.digital ? "digital: Bits" : "analog: stufenlos", current.digital ? "ph-ok" : "ph-panel") +
			text(260, 112, clip(current.name, 44), "ch-arrow-label", "middle") +
			noteBox(40, 126, 440, current.note, "ph-panel", 62) +
			bands +
			line(X(v.year), 196, X(v.year), 252, "ph-mark") +
			polygon([{ x: X(v.year) - 7, y: 258 }, { x: X(v.year) + 7, y: 258 }, { x: X(v.year), y: 248 }], "ph-force") +
			small(40, 280, "1950", "start") +
			small(480, 280, "2025", "end") +
			rect(40, 296, 16, 12, "ph-zone", 'rx="3"') +
			small(62, 306, "analog", "start") +
			rect(140, 296, 16, 12, "ph-ok", 'rx="3"') +
			small(162, 306, "digital", "start") +
			small(480, 306, "gerundete Jahreszahlen für Deutschland", "end"),
	);
}

// ─── LB 2 · A/D-Wandlung ────────────────────────────────────────────────────

export function adConverterDrawing(v: LabValues, r: ReadoutValues): string {
	const n = SAMPLE_COUNTS[v.n];
	const x0 = 50;
	const w = 420;
	const yc = 150;
	const amp = 90;
	const X = (t: number) => x0 + t * w;
	const Y = (u: number) => yc - u * amp;
	const pts = samples(n, v.bits);
	let levelLines = "";
	const count = levels(v.bits);
	if (count <= 16) {
		for (let k = 0; k < count; k++) levelLines += line(x0, Y(levelValue(k, v.bits)), x0 + w, Y(levelValue(k, v.bits)), "ch-level dashed");
	}
	let steps = "";
	pts.forEach((s, i) => {
		const y = Y(levelValue(s.level, v.bits));
		const xa = X(s.t);
		const xb = X(i + 1 < pts.length ? pts[i + 1].t : 1);
		steps += line(xa, y, xb, y, "ph-current ph-wire") + (i + 1 < pts.length ? line(xb, y, xb, Y(levelValue(pts[i + 1].level, v.bits)), "ph-current ph-wire") : "");
	});
	const dots = pts.map((s) => circle(X(s.t), Y(s.value), 4, "ch-marker")).join("");
	const codes = n <= 8 ? pts.map((s) => small(X(s.t) + w / n / 2, 268, binaryCode(s.level, v.bits))).join("") : "";
	return frame(
		`A/D-Wandlung mit ${n} Messwerten pro Schwingung und ${v.bits} Bit: ${count} Stufen.`,
		title(260, 30, `${n} Messwerte · ${v.bits} Bit · ${count} Stufen`) +
			rect(x0 - 10, 48, w + 20, 204, "ph-panel", 'rx="8"') +
			levelLines +
			line(x0, yc, x0 + w, yc, "ph-axis") +
			curve((t) => Math.sin(2 * Math.PI * t), 0, 1, X, Y, "ph-wave-line", 120) +
			steps +
			dots +
			codes +
			small(x0, 290, "violett: Sinusspannung (analog) · orange: gerundete Stufen (digital)", "start") +
			small(x0, 308, n <= 8 ? "Zahlen: Code der Stufe jedes Messwerts" : "erste Codes: " + str(r, "codes"), "start") +
			small(x0 + w, 326, "Spannungs-Zeit-Diagramm einer Schwingung", "end"),
	);
}

// ─── LB 2 · Binärsystem ─────────────────────────────────────────────────────

export function binaryDrawing(v: LabValues, r: ReadoutValues): string {
	const bits = PLACE_VALUES.map((_p, i) => v["b" + i]);
	const boxes = PLACE_VALUES.map((value, i) => {
		const x = 30 + i * 58;
		const on = bits[i] === 1;
		return (
			small(x + 25, 76, String(value)) +
			rect(x, 86, 50, 64, on ? "ph-ok" : "ph-panel", 'rx="10"') +
			text(x + 25, 132, on ? "1" : "0", "ch-formula-big", "middle") +
			lamp(x + 25, 184, on, 12)
		);
	}).join("");
	return frame(
		`Byte ${str(r, "bin")} = ${str(r, "dec")}.`,
		title(260, 36, "Stellenwerte: jede Stelle doppelt so viel wie die rechte") +
			small(260, 58, "Stellenwert") +
			boxes +
			small(260, 222, "Lämpchen an = 1 (Transistor leitet), aus = 0") +
			text(260, 262, str(r, "sum"), "ch-arrow-label", "middle") +
			badge(160, 280, 200, `Dezimalzahl: ${str(r, "dec")}`, "ph-ok", 36),
	);
}

// ─── LB 2 · Logische Schaltungen ────────────────────────────────────────────

/** A transistor drawn as a switch with its input label, conducting or not. */
function transistor(x: number, y: number, input: number, label: string, vertical = false): string {
	const on = input === 1;
	const body = vertical
		? line(x, y, x, y + 40, "ph-wire faint") + (on ? line(x, y, x, y + 40, "ph-wire on") : line(x, y, x + 16, y + 34, "ph-wire"))
		: line(x, y, x + 40, y, "ph-wire faint") + (on ? line(x, y, x + 40, y, "ph-wire on") : line(x, y, x + 34, y - 16, "ph-wire"));
	const box = vertical ? rect(x - 22, y + 8, 44, 24, "ph-box", 'rx="6"') : rect(x + 2, y + 6, 36, 22, "ph-box", 'rx="6"');
	const lx = vertical ? x : x + 20;
	const ly = vertical ? y + 24 : y + 21;
	return body + box + text(lx, ly, `${label}=${input}`, "ch-option active", "middle");
}

export function logicGatesDrawing(v: LabValues): string {
	const y = gateOutput(v.g, v.a, v.b);
	let circuit = "";
	if (v.g === 0) {
		circuit =
			line(60, 90, 120, 90, "ph-wire") + transistor(120, 90, v.a, "A") + line(160, 90, 200, 90, "ph-wire") + transistor(200, 90, v.b, "B") + line(240, 90, 300, 90, "ph-wire") +
			line(300, 90, 300, 130, "ph-wire") + lamp(300, 150, y === 1) + line(300, 170, 300, 210, "ph-wire") + line(300, 210, 60, 210, "ph-wire") + line(60, 210, 60, 170, "ph-wire") + cell(60, 150) + line(60, 130, 60, 90, "ph-wire") +
			small(180, 60, "UND: zwei Transistoren in Reihe");
	} else if (v.g === 1) {
		circuit =
			line(60, 90, 110, 90, "ph-wire") + line(110, 70, 110, 120, "ph-wire") + line(110, 70, 140, 70, "ph-wire") + line(110, 120, 140, 120, "ph-wire") +
			transistor(140, 70, v.a, "A") + transistor(140, 120, v.b, "B") +
			line(180, 70, 210, 70, "ph-wire") + line(180, 120, 210, 120, "ph-wire") + line(210, 70, 210, 120, "ph-wire") + line(210, 90, 300, 90, "ph-wire") +
			line(300, 90, 300, 130, "ph-wire") + lamp(300, 150, y === 1) + line(300, 170, 300, 210, "ph-wire") + line(300, 210, 60, 210, "ph-wire") + line(60, 210, 60, 170, "ph-wire") + cell(60, 150) + line(60, 130, 60, 90, "ph-wire") +
			small(180, 46, "ODER: zwei Transistoren parallel");
	} else {
		circuit =
			line(60, 90, 300, 90, "ph-wire") + rect(120, 82, 40, 16, "ph-box", 'rx="3"') + small(140, 76, "Widerstand") +
			line(300, 90, 300, 130, "ph-wire") + lamp(300, 150, y === 1) + line(300, 170, 300, 210, "ph-wire") + line(300, 210, 60, 210, "ph-wire") + line(60, 210, 60, 170, "ph-wire") + cell(60, 150) + line(60, 130, 60, 90, "ph-wire") +
			line(220, 90, 220, 110, "ph-wire") + transistor(220, 110, v.a, "A", true) + line(220, 150, 220, 210, "ph-wire") +
			small(180, 60, "NICHT: leitet der Transistor, geht der Strom an der Lampe vorbei");
	}
	const rows = v.g === 2 ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
	const table = rows
		.map((row, i) => {
			const active = row[0] === v.a && (v.g === 2 || row[1] === v.b);
			const out = gateOutput(v.g, row[0], row[1] ?? 0);
			return rect(370, 92 + i * 28, 126, 24, active ? "ph-ok" : "ph-panel", 'rx="6"') + text(433, 109 + i * 28, (v.g === 2 ? `${row[0]}` : `${row[0]}  ${row[1]}`) + "  →  " + out, active ? "ch-option active" : "ch-option", "middle");
		})
		.join("");
	return frame(
		`${GATES[v.g]}-Schaltung mit A = ${v.a}${v.g === 2 ? "" : `, B = ${v.b}`}: Lampe ${y ? "an" : "aus"}.`,
		title(260, 28, `${GATES[v.g]}-Schaltung`) +
			circuit +
			text(433, 80, v.g === 2 ? "A → Y" : "A  B  →  Y", "ch-option active", "middle") +
			table +
			badge(130, 250, 260, y ? "Ausgang Y = 1: Lampe leuchtet" : "Ausgang Y = 0: Lampe aus", y ? "ph-ok" : "ph-panel", 34) +
			small(260, 310, "orange: leitender Transistor · schräg: Transistor sperrt"),
	);
}

// ─── LB 2 · Datenübertragung ────────────────────────────────────────────────

function medium(link: number, x1: number, x2: number, y: number): string {
	const carrier = LINKS[link].carrier;
	if (carrier.startsWith("Funk")) {
		let waves = "";
		for (let i = 1; i <= 4; i++) waves += path(`M${x1 + 10 + i * 18} ${y - 10 - i * 6} Q${x1 + 22 + i * 18} ${y} ${x1 + 10 + i * 18} ${y + 10 + i * 6}`, "ph-wave-line");
		for (let i = 1; i <= 4; i++) waves += path(`M${x2 - 10 - i * 18} ${y - 10 - i * 6} Q${x2 - 22 - i * 18} ${y} ${x2 - 10 - i * 18} ${y + 10 + i * 6}`, "ph-wave-line faint");
		return waves + small((x1 + x2) / 2, y + 48, "Funk: elektromagnetische Wellen");
	}
	if (carrier.startsWith("Licht")) {
		let pulses = "";
		for (let i = 0; i < 10; i++) pulses += i % 3 === 2 ? "" : rect(x1 + 20 + i * ((x2 - x1 - 40) / 10), y - 4, 10, 8, "ph-glow");
		return rect(x1, y - 8, x2 - x1, 16, "ph-panel", 'rx="8"') + pulses + small((x1 + x2) / 2, y + 30, "Glasfaser: Lichtimpulse = Bits");
	}
	return line(x1, y, x2, y, "ph-copper-line") + small((x1 + x2) / 2, y + 30, "Kupferkabel: elektrische Signale");
}

export function transmissionDrawing(v: LabValues): string {
	const file = FILE_SIZES[v.file];
	const t = transferTime(file.mb, LINKS[v.link].rate);
	const maxLog = Math.log10(transferTime(4000, 2) + 1);
	const bars = LINKS.map((l, i) => {
		const ti = transferTime(file.mb, l.rate);
		const w = (Math.log10(ti + 1) / maxLog) * 250;
		const y = 196 + i * 24;
		return (
			text(30, y + 14, l.name, i === v.link ? "ch-option active" : "ch-option") +
			rect(190, y + 2, Math.max(2, w), 16, i === v.link ? "ph-e ph-e-el" : "ph-ghost-bar", 'rx="4"') +
			small(490, y + 15, ti < 60 ? fmt(ti, 1) + " s" : fmt(ti / 60, 1) + " min", "end")
		);
	}).join("");
	return frame(
		`${file.name} über ${LINKS[v.link].name}: ${fmt(t, 1)} s.`,
		title(260, 28, `${file.name} über ${LINKS[v.link].name}`) +
			rect(30, 60, 70, 60, "ph-box", 'rx="10"') +
			small(65, 96, "Sender") +
			rect(420, 60, 70, 60, "ph-box", 'rx="10"') +
			small(455, 96, "Empfänger") +
			medium(v.link, 110, 410, 90) +
			text(260, 160, `Übertragungszeit: ${t < 60 ? fmt(t, 1) + " s" : fmt(t / 60, 1) + " min"}`, "ch-arrow-label", "middle") +
			small(260, 180, `${fmt(file.mb, 0)} MB · 8 = ${fmt(file.mb * 8, 0)} Mbit; ${fmt(file.mb * 8, 0)} : ${LINKS[v.link].rate} Mbit/s`) +
			bars +
			small(490, 332, "Balken logarithmisch: kürzer = schneller", "end"),
	);
}

// ─── LB 2 · Speicher ────────────────────────────────────────────────────────

function mediumIcon(m: number, x: number, y: number): string {
	const kind = MEDIA[m].kind;
	if (kind === "optisch")
		return circle(x, y, 52, "ph-alu") + circle(x, y, 40, "ph-panel") + circle(x, y, 10, "ph-hole") + path(`M${x + 14} ${y - 30} A34 34 0 0 1 ${x + 34} ${y - 8}`, "ph-wave-line") + small(x, y + 72, "Laser liest Pits");
	if (kind === "magnetisch")
		return rect(x - 56, y - 48, 112, 96, "ph-box", 'rx="10"') + circle(x - 8, y, 36, "ph-metal") + circle(x - 8, y, 6, "ph-pivot") + line(x + 44, y + 36, x + 2, y - 18, "ph-rod") + small(x, y + 72, "Scheibe dreht, Kopf magnetisiert");
	return rect(x - 30, y - 50, 60, 84, "ph-motor", 'rx="8"') + rect(x - 18, y + 34, 36, 20, "ph-metal") + rect(x - 18, y - 34, 36, 40, "ph-screen", 'rx="3"') + small(x, y + 72, "Ladung in Transistoren");
}

export function storageMediaDrawing(v: LabValues): string {
	const share = fill(v.m, v.c);
	const fits = share <= 100;
	return frame(
		`${CONTENTS[v.c].name} auf ${MEDIA[v.m].name}: ${fmt(share, 1)} % belegt, ${fits ? "passt" : "passt nicht"}.`,
		title(260, 30, `${MEDIA[v.m].name}: ${MEDIA[v.m].kind}, ${sizeText(MEDIA[v.m].mb)}`) +
			mediumIcon(v.m, 110, 130) +
			text(330, 90, CONTENTS[v.c].name, "ch-arrow-label", "middle") +
			rect(200, 110, 260, 30, "ph-box", 'rx="8"') +
			rect(200, 110, 260 * Math.min(1, share / 100), 30, fits ? "ph-ok" : "ph-bad", 'rx="8"') +
			text(330, 131, fits ? `${fmt(share, 1)} % belegt` : `zu groß: ${fmt(share, 0)} %`, "ch-badge", "middle") +
			lines(200, 170, wrap(MEDIA[v.m].how, 36), "ch-note") +
			badge(200, 244, 260, MEDIA[v.m].moving ? "mit beweglichen Teilen" : "ohne bewegliche Teile", MEDIA[v.m].moving ? "ph-panel" : "ph-ok") +
			small(260, 322, "1 GB = 1000 MB · 1 TB = 1000 GB"),
	);
}

// ─── 4.3 · Bewegungen ───────────────────────────────────────────────────────

export function uniformMotionDrawing(v: LabValues): string {
	const s = uniformPath(v.v, v.t);
	const X = (m: number) => 70 + (m / 600) * 420;
	return frame(
		`Gleichförmige Fahrt mit ${fmt(v.v, 0)} m/s: nach ${fmt(v.t, 0)} s sind es ${fmt(s, 0)} m.`,
		rect(10, 70, 500, 14, "ch-road") +
			line(70, 92, 490, 92, "ph-axis") +
			[0, 100, 200, 300, 400, 500, 600].map((m) => line(X(m), 88, X(m), 96, "ph-axis") + small(X(m), 110, m + " m")).join("") +
			car(X(s), 70) +
			text(20, 30, `v = ${fmt(v.v, 0)} m/s = ${fmt(toKmh(v.v), 1)} km/h · t = ${fmt(v.t, 0)} s · s = ${fmt(s, 0)} m`, "ch-arrow-label", "start") +
			miniChart(40, 160, 120, 110, 20, 600, (t) => uniformPath(v.v, t), v.t, "s‑t", "s in m") +
			miniChart(200, 160, 120, 110, 20, 30, () => v.v, v.t, "v‑t", "v in m/s", "ph-wave-line") +
			miniChart(360, 160, 120, 110, 20, 5, () => 0, v.t, "a‑t", "a in m/s²", "ph-force-line") +
			small(260, 330, "s‑t: Gerade · v‑t: waagrecht · a‑t: a = 0"),
	);
}

export function acceleratedMotionDrawing(v: LabValues): string {
	const s = acceleratedPath(v.a, v.t);
	const speed = acceleratedSpeed(v.a, v.t);
	const X = (m: number) => 70 + (m / 250) * 420;
	return frame(
		`Beschleunigt mit ${fmt(v.a, 1)} m/s²: nach ${fmt(v.t, 1)} s ${fmt(speed, 1)} m/s und ${fmt(s, 1)} m.`,
		rect(10, 70, 500, 14, "ch-road") +
			line(70, 92, 490, 92, "ph-axis") +
			[0, 50, 100, 150, 200, 250].map((m) => line(X(m), 88, X(m), 96, "ph-axis") + small(X(m), 110, m + " m")).join("") +
			car(X(s), 70) +
			(v.t > 0 ? arrow(X(s) + 4, 50, X(s) + 4 + Math.min(80, speed * 2), 50, "ph-force", 3) : "") +
			text(20, 30, `a = ${fmt(v.a, 1)} m/s² · t = ${fmt(v.t, 1)} s · v = ${fmt(speed, 1)} m/s · s = ${fmt(s, 1)} m`, "ch-arrow-label", "start") +
			miniChart(40, 160, 120, 110, 10, 250, (t) => acceleratedPath(v.a, t), v.t, "s‑t", "s in m") +
			miniChart(200, 160, 120, 110, 10, 50, (t) => acceleratedSpeed(v.a, t), v.t, "v‑t", "v in m/s", "ph-wave-line") +
			miniChart(360, 160, 120, 110, 10, 5, () => v.a, v.t, "a‑t", "a in m/s²", "ph-force-line") +
			small(260, 330, "s‑t: Parabelast · v‑t: Gerade durch den Ursprung · a‑t: waagrecht"),
	);
}

export function motionDataDrawing(v: LabValues, r: ReadoutValues): string {
	const e = EXPERIMENTS[v.e];
	const sMax = Math.max(2, e.s(5));
	const X = (t: number) => 230 + (t / 5) * 250;
	const Y = (s: number) => 280 - (s / sMax) * 210;
	const table = [0, 1, 2, 3, 4, 5]
		.map((t, i) => {
			const marked = t === v.t1 || t === v.t2;
			return rect(24, 86 + i * 32, 170, 28, marked ? "ph-ok" : "ph-panel", 'rx="6"') + text(60, 105 + i * 32, `${t} s`, "ch-option", "middle") + text(140, 105 + i * 32, `${fmt(e.s(t), 2)} m`, "ch-option", "middle");
		})
		.join("");
	const points = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5].map((t) => circle(X(t), Y(e.s(t)), 3.5, "ch-dot")).join("");
	const secant = v.t2 > v.t1 ? line(X(v.t1), Y(e.s(v.t1)), X(v.t2), Y(e.s(v.t2)), "ph-force-line") + line(X(v.t1), Y(e.s(v.t1)), X(v.t2), Y(e.s(v.t1)), "ch-level dashed") + line(X(v.t2), Y(e.s(v.t1)), X(v.t2), Y(e.s(v.t2)), "ch-level dashed") + small((X(v.t1) + X(v.t2)) / 2, Y(e.s(v.t1)) + 16, "Δt") + small(X(v.t2) + 6, (Y(e.s(v.t1)) + Y(e.s(v.t2))) / 2, "Δs", "start") : "";
	return frame(
		`${e.name}: ${str(r, "mean")}.`,
		title(260, 28, e.name) +
			small(60, 72, "t") +
			small(140, 72, "s") +
			table +
			line(230, 280, 490, 280, "ph-axis") +
			line(230, 280, 230, 60, "ph-axis") +
			small(234, 56, "s in m", "start") +
			small(490, 298, "t in s", "end") +
			[0, 1, 2, 3, 4, 5].map((t) => small(X(t), 296, String(t))).join("") +
			small(222, Y(sMax) + 4, fmt(sMax, 1), "end") +
			points +
			secant +
			circle(X(v.t1), Y(e.s(v.t1)), 6, "ch-marker") +
			circle(X(v.t2), Y(e.s(v.t2)), 6, "ch-marker") +
			text(260, 326, "Δs : Δt = " + str(r, "mean"), "ch-arrow-label", "middle"),
	);
}

export function brakingDrawing(v: LabValues): string {
	const stop = stopping(v.v, v.road, v.tr);
	const range = Math.max(60, Math.ceil(stop.total / 20) * 20);
	const X = (m: number) => 40 + (m / range) * 450;
	const tickStep = range <= 100 ? 10 : range <= 300 ? 50 : 100;
	let ticks = "";
	for (let m = 0; m <= range; m += tickStep) ticks += line(X(m), 182, X(m), 190, "ph-axis") + small(X(m), 204, String(m));
	return frame(
		`${v.v} km/h auf ${ROADS[v.road].name}, Reaktionszeit ${fmt(v.tr, 1)} s: Anhalteweg ${fmt(stop.total, 1)} m.`,
		title(260, 30, `${v.v} km/h · ${ROADS[v.road].name} · Reaktion ${fmt(v.tr, 1)} s`) +
			rect(10, 120, 500, 50, "ch-road") +
			line(10, 145, 510, 145, "ch-road-line") +
			car(X(0) + 8, 160) +
			rect(X(0), 128, X(stop.reaction) - X(0), 12, "ph-e ph-e-heat", 'rx="3"') +
			rect(X(stop.reaction), 128, X(stop.total) - X(stop.reaction), 12, "ph-e ph-e-kin", 'rx="3"') +
			(40 <= range ? line(X(40), 110, X(40), 178, "ph-mark") + small(X(40), 104, "Hindernis 40 m") : "") +
			line(X(stop.total), 116, X(stop.total), 176, "ph-force-line") +
			line(40, 186, 490, 186, "ph-axis") +
			ticks +
			rect(40, 226, 16, 12, "ph-e ph-e-heat", 'rx="3"') +
			small(62, 236, `Reaktionsweg ${fmt(stop.reaction, 1)} m`, "start") +
			rect(270, 226, 16, 12, "ph-e ph-e-kin", 'rx="3"') +
			small(292, 236, `Bremsweg ${fmt(stop.braking, 1)} m`, "start") +
			badge(110, 254, 300, `Anhalteweg ${fmt(stop.total, 1)} m`, stop.total <= 40 ? "ph-ok" : "ph-bad", 34) +
			small(260, 310, `a = ${fmt(ROADS[v.road].mu, 1)} · 9,81 m/s² · Bremszeit ${fmt(stop.time, 1)} s`) +
			small(260, 328, stop.total <= 40 ? "hält vor dem Hindernis" : "kommt nicht vor dem Hindernis zum Stehen"),
	);
}
