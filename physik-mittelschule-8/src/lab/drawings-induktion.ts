import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import { barMagnet, coil, energyChain, frame, label, lamp, meter, small, title, trace, vcoil } from "./draw";
import { PRIMARY_SOURCES, generatorPeak, inductionVoltage, transformerCurrent, transformerVoltage, voltageAt } from "./physics";
import { arrow, circle, line, polar, rect, text } from "./svg";

export function inductionDrawing(v: LabValues): string {
	const u = inductionVoltage(v.motion, v.speed, v.turns, v.strength + 1);
	const magnetX = v.motion === 0 ? 250 : v.motion === 1 ? 200 : 140;
	const loops = v.turns / 100;
	return frame(
		"Spule mit " + v.turns + " Windungen und ein " + (v.strength ? "starker" : "schwacher") + " Stabmagnet. " + (v.motion === 0 ? "Der Magnet ruht: keine Spannung." : "Induktionsspannung " + fmt(u, 0) + " mV."),
		coil(230, 410, 150, loops, 70) +
			barMagnet(magnetX, 150, v.strength ? 150 : 120, v.strength ? 40 : 30, true) +
			(v.motion === 1 ? arrow(60, 100, 60 + 20 + 12 * v.speed, 100, "ph-arrow", 3) + small(70, 88, "hinein", "start") : "") +
			(v.motion === 2 ? arrow(110, 100, 90 - 12 * v.speed, 100, "ph-arrow", 3) + small(100, 88, "heraus", "end") : "") +
			line(230, 186, 230, 260, "ph-wire") +
			line(410, 186, 410, 260, "ph-wire") +
			line(230, 260, 290, 260, "ph-wire") +
			line(350, 260, 410, 260, "ph-wire") +
			meter(320, 258, "mV", u / 120, 32) +
			title(260, 40, v.motion === 0 ? "keine Feldänderung: 0 mV" : "Induktionsspannung " + fmt(u, 0) + " mV") +
			small(320, 316, "Zeiger in der Mitte = 0"),
	);
}

/** An electron in a wire: drifting to one side (DC) or swinging around its rest point (AC). */
function wire(v: LabValues): string {
	const points = [0, 0.25, 0.5, 0.75].map((t) => {
		const x = v.type === 0 ? 120 + 260 * t : 260 + 60 * Math.sin(2 * Math.PI * v.f * t * 0.25 + t * 6.28);
		return circle(x, 268, 7, "ph-electron" + (t === 0 ? "" : " ghost"));
	});
	return (
		rect(60, 254, 400, 28, "ph-conductor", 'rx="14"') +
		points.join("") +
		(v.type === 0 ? arrow(380, 300, 420, 300, "ph-arrow", 2) + small(240, 312, "Elektron wandert in eine Richtung") : arrow(230, 300, 200, 300, "ph-arrow", 2) + arrow(290, 300, 320, 300, "ph-arrow", 2) + small(260, 330, "Elektron schwingt hin und her"))
	);
}

export function acdcDrawing(v: LabValues): string {
	return frame(
		(v.type === 0 ? "Gleichspannung " + v.u + " V: waagrechte Linie." : "Wechselspannung mit " + v.f + " Hz und höchstens " + v.u + " V: Wellenlinie.") + " Darunter ein Elektron im Draht.",
		title(260, 34, v.type === 0 ? "Gleichspannung: " + v.u + " V" : "Wechselspannung: " + v.f + " Hz") +
			trace(60, 50, 400, 170, (t) => voltageAt(v.type, v.u, v.f, t), 13) +
			small(64, 238, "0 s", "start") +
			small(456, 238, "1 s", "end") +
			small(52, 140, "0 V", "end") +
			wire(v),
	);
}

export function periodDrawing(v: LabValues): string {
	const grid = Array.from({ length: 11 }, (_, i) => line(40 + i * 44, 50, 40 + i * 44, 270, "ph-grid")).join("") + Array.from({ length: 7 }, (_, i) => line(40, 50 + i * (220 / 6), 480, 50 + i * (220 / 6), "ph-grid")).join("");
	const tMs = 1000 / v.f;
	const periodPx = (tMs / 100) * 440;
	return frame(
		"Oszilloskop mit 10 ms pro Kästchen. Frequenz " + v.f + " Hz, Periode " + fmt(tMs, 0) + " ms, Amplitude " + v.u + " V.",
		rect(40, 50, 440, 220, "ph-screen", 'rx="6"') +
			grid +
			trace(40, 50, 440, 220, (t) => voltageAt(1, v.u, v.f, t * 0.1), 30, "ph-wave") +
			(periodPx <= 440 ? line(40, 285, 40 + periodPx, 285, "ph-mark") + small(40 + periodPx / 2, 302, "T = " + fmt(tMs, 0) + " ms") : "") +
			line(30, 160, 30, 160 - (v.u / 30) * 110, "ph-mark") +
			text(24, 160 - (v.u / 30) * 55, "û", "ph-label", "end") +
			title(260, 34, "û = " + v.u + " V · T = " + fmt(tMs, 0) + " ms · f = " + v.f + " Hz") +
			small(260, 325, "senkrecht 10 V pro Kästchen · waagrecht 10 ms pro Kästchen"),
	);
}

export function generatorDrawing(v: LabValues): string {
	const peak = generatorPeak(v.n, v.strong);
	const angle = 90 + (v.n / 50) * 60;
	const north = polar(150, 160, 50, angle);
	const south = polar(150, 160, 50, angle + 180);
	return frame(
		"Generator: Magnet dreht sich " + v.n + "-mal pro Sekunde zwischen zwei Spulen. Spitzenspannung " + fmt(peak, 0) + " V, Frequenz " + v.n + " Hz.",
		rect(60, 60, 40, 200, "ph-iron", 'rx="6"') +
			rect(200, 60, 40, 200, "ph-iron", 'rx="6"') +
			vcoil(80, 70, 250, 7, 56, "ph-coil") +
			vcoil(220, 70, 250, 7, 56, "ph-coil") +
			line(north.x, north.y, south.x, south.y, "ph-rotor") +
			circle(north.x, north.y, v.strong ? 18 : 13, "ph-north") +
			text(north.x, north.y + 5, "N", "ph-pole-text", "middle") +
			circle(south.x, south.y, v.strong ? 18 : 13, "ph-south") +
			text(south.x, south.y + 5, "S", "ph-pole-text", "middle") +
			circle(150, 160, 6, "ph-dot") +
			(v.n ? arrow(polar(150, 160, 80, 60).x, polar(150, 160, 80, 60).y, polar(150, 160, 80, 30).x, polar(150, 160, 80, 30).y, "ph-arrow", 2) : "") +
			trace(280, 70, 200, 150, (t) => voltageAt(v.n ? 1 : 0, peak, v.n, t * 0.1) * (v.n ? 1 : 0), 31) +
			small(380, 238, "0,1 s auf dem Oszilloskop") +
			energyChain(40, 280, 440, v.n ? ["kin", "el"] : []) +
			title(260, 34, v.n ? v.n + " Hz · Spitzenspannung " + fmt(peak, 0) + " V" : "Magnet steht: keine Spannung"),
	);
}

export function reversibleDrawing(v: LabValues): string {
	const role = ["ruht", "arbeitet als Elektromotor", "arbeitet als Generator"][v.mode];
	return frame(
		(v.machine === 0 ? "Modellmotor mit Lampe" : "Antrieb eines E-Autos") + ": Die Maschine " + role + ".",
		rect(190, 90, 140, 110, "ph-device", 'rx="16"') +
			circle(260, 145, 34, "ph-motor") +
			text(260, 152, "M/G", "ph-label", "middle") +
			line(330, 145, 400, 145, "ph-wire thick") +
			(v.machine === 0 ? lamp(90, 145, v.mode === 2, 20) + line(110, 145, 190, 145, v.mode ? "ph-wire on" : "ph-wire") : rect(50, 120, 90, 50, "ph-battery", 'rx="6"') + text(95, 151, "Akku", "ph-e-text", "middle") + line(140, 145, 190, 145, v.mode ? "ph-wire on" : "ph-wire")) +
			circle(430, 145, 30, v.machine === 0 ? "ph-device" : "ph-wheel") +
			(v.mode === 1 ? arrow(150, 112, 185, 112, "ph-current", 3) + arrow(345, 112, 395, 112, "ph-force", 3) : "") +
			(v.mode === 2 ? arrow(395, 112, 345, 112, "ph-force", 3) + arrow(185, 112, 150, 112, "ph-current", 3) : "") +
			energyChain(60, 240, 400, v.mode === 1 ? ["el", "kin"] : v.mode === 2 ? ["kin", "el"] : []) +
			title(260, 40, "Die Maschine " + role) +
			small(260, 300, v.mode === 0 ? "Wähle, ob Strom zugeführt oder die Achse gedreht wird." : v.machine === 1 && v.mode === 2 ? "Rekuperation: Bremsen lädt den Akku." : "Gleicher Aufbau, andere Richtung der Energieumwandlung."),
	);
}

/** Two coils on a closed iron core. */
function transformerShape(n1: number, n2: number, onPrimary: boolean, onSecondary: boolean): string {
	return (
		rect(140, 70, 240, 180, "ph-iron", 'rx="8"') +
		rect(176, 106, 168, 108, "ph-hole", 'rx="4"') +
		vcoil(158, 84, 236, Math.max(2, Math.min(14, Math.round(n1 / 100))), 64, onPrimary ? "ph-coil on" : "ph-coil") +
		vcoil(362, 84, 236, Math.max(1, Math.min(14, Math.round(n2 / 100))), 64, onSecondary ? "ph-coil on" : "ph-coil")
	);
}

export function transformerDrawing(v: LabValues): string {
	const src = PRIMARY_SOURCES[v.source];
	const u2 = transformerVoltage(src.u, v.n1, v.n2, src.ac);
	return frame(
		"Transformator mit N₁ = " + v.n1 + " und N₂ = " + v.n2 + " an " + src.label + ". U₂ = " + fmt(u2, 1) + " V.",
		transformerShape(v.n1, v.n2, true, src.ac) +
			text(110, 168, "U₁", "ph-label", "end") +
			small(100, 190, src.u + " V " + (src.ac ? "∿" : "="), "end") +
			text(410, 168, "U₂", "ph-label", "start") +
			small(420, 190, fmt(u2, 1) + " V", "start") +
			small(150, 285, "Primärspule N₁ = " + v.n1) +
			small(370, 285, "Sekundärspule N₂ = " + v.n2) +
			small(260, 62, "geschlossener Eisenkern") +
			(src.ac ? arrow(230, 90, 290, 90, "ph-field-arrow", 2) + arrow(290, 230, 230, 230, "ph-field-arrow", 2) : "") +
			title(260, 34, src.ac ? "U₂ = " + fmt(u2, 1) + " V" : "Gleichspannung: U₂ = 0 V") +
			label(260, 318, src.ac ? "U₁ : U₂ = N₁ : N₂ = " + v.n1 + " : " + v.n2 : "Ohne Feldänderung keine Induktion"),
	);
}

export function transformerCurrentDrawing(v: LabValues): string {
	const u2 = transformerVoltage(230, v.n1, v.n2, true);
	const i2 = transformerCurrent(v.i1, v.n1, v.n2);
	const thick = Math.min(16, 2 + Math.log2(1 + i2) * 2);
	return frame(
		"Idealer Transformator an 230 V. N₁ = " + v.n1 + ", N₂ = " + v.n2 + ". I₁ = " + fmt(v.i1, 1) + " A, I₂ = " + fmt(i2, 1) + " A, U₂ = " + fmt(u2, 1) + " V.",
		transformerShape(v.n1, v.n2, true, true) +
			`<line x1="394" y1="120" x2="480" y2="120" class="ph-wire on" stroke-width="${thick.toFixed(1)}" />` +
			`<line x1="394" y1="200" x2="480" y2="200" class="ph-wire on" stroke-width="${thick.toFixed(1)}" />` +
			line(40, 120, 126, 120, "ph-wire on") +
			line(40, 200, 126, 200, "ph-wire on") +
			small(80, 108, "I₁ = " + fmt(v.i1, 1) + " A") +
			small(440, 106, "I₂ = " + fmt(i2, 1) + " A") +
			small(80, 228, "230 V") +
			small(440, 228, fmt(u2, 1) + " V") +
			small(150, 285, "N₁ = " + v.n1) +
			small(370, 285, "N₂ = " + v.n2) +
			title(260, 34, "I₁ : I₂ = N₂ : N₁") +
			label(260, 318, i2 >= 100 ? "Sehr große Stromstärke: Das Metall im Schmelzofen glüht." : "Dicke der Leitung zeigt die Stromstärke"),
	);
}
