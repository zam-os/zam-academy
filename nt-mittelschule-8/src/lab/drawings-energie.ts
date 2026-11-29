import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import { energyBox, energyChain, frame, label, lamp, shareBar, small, title } from "./draw";
import {
	BALL_RETURNS,
	LAMPS,
	METER_DEVICES,
	PRICE_CT,
	PROCESSES,
	STANDBY_KWH_YEAR,
	STROKES,
	TIME_DEVICES,
	energyLeft,
	lampKwhYear,
	meterReading,
	pistonPosition,
	strokeAt,
} from "./physics";
import { arrow, circle, line, path, polar, rect, text } from "./svg";

export function formsDrawing(v: LabValues): string {
	const p = PROCESSES[v.process];
	const forms = p.chain;
	return frame(
		v.process ? p.name + ": " + forms.length + " Schritte der Energiekette." : "Kein Vorgang gewählt.",
		title(260, 50, v.process ? p.name : "Wähle einen Vorgang") +
			(forms.length ? energyChain(20, 120, 480, forms) : "") +
			small(260, 200, p.note) +
			[
				["chem", "heat", "kin", "spring"],
				["pot", "el", "rad", "nuc"],
			]
				.map((row, r) => row.map((form, i) => energyBox(30 + i * 118, 236 + r * 48, 108, form as Parameters<typeof energyBox>[3], 40)).join(""))
				.join(""),
	);
}

export function chainDrawing(v: LabValues): string {
	const r = BALL_RETURNS[v.ball].r;
	const ground = 250;
	const scale = 150 / 200;
	const bars = Array.from({ length: 9 }, (_, k) => {
		const h = v.h * energyLeft(r, k) * scale;
		const x = 60 + k * 50;
		return rect(x, ground - h, 26, h, k === v.k ? "ph-e ph-e-pot" : "ph-ghost-bar", 'rx="3"') + small(x + 13, ground + 18, String(k));
	}).join("");
	const left = energyLeft(r, v.k);
	return frame(
		BALL_RETURNS[v.ball].name + " aus " + v.h + " cm. Nach " + v.k + " Sprüngen sind noch " + fmt(100 * left, 1) + " Prozent der Lageenergie übrig.",
		title(260, 34, "Nach " + v.k + " Sprüngen: " + fmt(v.h * left, 1) + " cm") +
			line(40, ground, 500, ground, "ph-axis") +
			bars +
			circle(73 + v.k * 50, ground - v.h * left * scale - 12, 10, "ph-ball ph-ball-" + v.ball) +
			small(20, ground + 18, "Sprung", "start") +
			shareBar(60, 306, 200, left, "ph-e-pot", "Lageenergie " + fmt(100 * left, 1) + " %") +
			shareBar(290, 306, 200, 1 - left, "ph-e-heat", "entwertet (Wärme, Schall) " + fmt(100 - 100 * left, 1) + " %"),
	);
}

export function engineDrawing(v: LabValues): string {
	const s = STROKES[strokeAt(v.angle)];
	const pos = pistonPosition(v.angle);
	const top = 90;
	const pistonY = top + 30 + pos * 110;
	const crank = polar(200, 300, 34, 90 - v.angle);
	const fire = strokeAt(v.angle) === 2 && v.angle < 420;
	return frame(
		s.name + ". Einlassventil " + (s.inlet ? "offen" : "zu") + ", Auslassventil " + (s.outlet ? "offen" : "zu") + ", Kolben " + s.piston + ".",
		rect(140, top, 120, 170, "ph-cylinder", 'rx="6"') +
			(fire ? rect(146, top + 4, 108, pistonY - top - 6, "ph-fire", 'rx="4"') : rect(146, top + 4, 108, pistonY - top - 6, strokeAt(v.angle) === 3 ? "ph-exhaust" : "ph-mixture", 'rx="4"')) +
			rect(146, pistonY, 108, 34, "ph-piston", 'rx="4"') +
			line(200, pistonY + 34, crank.x, crank.y, "ph-rod") +
			circle(200, 300, 40, "ph-crank") +
			circle(crank.x, crank.y, 6, "ph-dot") +
			line(160, top, s.inlet ? 150 : 160, top - 22, "ph-valve") +
			line(240, top, s.outlet ? 250 : 240, top - 22, "ph-valve") +
			small(132, top - 26, "Einlass", "end") +
			small(268, top - 26, "Auslass", "start") +
			path(`M195 ${top - 2} l5 -14 l5 14`, fire ? "ph-spark on" : "ph-spark") +
			small(200, top - 30, "Zündkerze") +
			(s.inlet ? arrow(90, top - 30, 140, top - 10, "ph-arrow", 2) : "") +
			(s.outlet ? arrow(262, top - 10, 312, top - 30, "ph-arrow", 2) : "") +
			text(330, 100, s.name, "ph-title", "start") +
			small(330, 126, "Kolben " + s.piston, "start") +
			small(330, 146, "Kurbelwinkel " + v.angle + "° · Takt " + (strokeAt(v.angle) + 1) + " von 4", "start") +
			(strokeAt(v.angle) === 2
				? energyBox(330, 170, 160, "chem", 30) +
					arrow(410, 202, 410, 216, "ph-arrow", 2) +
					energyBox(330, 218, 160, "heat", 30) +
					arrow(410, 250, 410, 264, "ph-arrow", 2) +
					energyBox(330, 266, 160, "kin", 30)
				: small(330, 186, "Antrieb durch den Schwung der Kurbelwelle", "start")),
	);
}

export function powerDrawing(v: LabValues): string {
	const p = v.u * v.i;
	const width = Math.min(380, (p / 2300) * 380);
	return frame(
		"Gerät an " + v.u + " V mit " + fmt(v.i, 1) + " A: Leistung " + fmt(p, 1) + " W.",
		rect(40, 70, 90, 120, "ph-device", 'rx="12"') +
			text(85, 125, v.u + " V", "ph-title", "middle") +
			small(85, 150, "Quelle") +
			line(130, 100, 390, 100, "ph-wire on") +
			line(130, 160, 390, 160, "ph-wire on") +
			arrow(220, 100, 260, 100, "ph-current", 2) +
			small(240, 90, "I = " + fmt(v.i, 1) + " A") +
			lamp(420, 130, true, 18 + Math.min(16, p / 150)) +
			title(260, 40, "P = U · I = " + v.u + " V · " + fmt(v.i, 1) + " A = " + fmt(p, 1) + " W") +
			rect(70, 240, 380, 26, "ph-box", 'rx="8"') +
			rect(70, 240, Math.max(2, width), 26, "ph-e ph-e-el", 'rx="8"') +
			small(70, 232, "0 W", "start") +
			small(450, 232, "2300 W", "end") +
			small(260, 296, "Balken: umgewandelte Energie pro Sekunde"),
	);
}

export function meterDrawing(v: LabValues): string {
	const d = METER_DEVICES[v.device];
	const kwh = meterReading(d.watt, v.hours);
	return frame(
		"Energiemessgerät mit " + d.name + " nach " + v.hours + " Stunden: " + fmt(kwh, 2) + " kWh, " + fmt(kwh * PRICE_CT, 1) + " ct.",
		rect(70, 60, 150, 200, "ph-device", 'rx="18"') +
			rect(90, 90, 110, 56, "ph-screen", 'rx="6"') +
			text(145, 128, fmt(kwh, 2) + " kWh", "ph-lcd", "middle") +
			circle(145, 205, 26, "ph-socket") +
			circle(136, 205, 4, "ph-dot") +
			circle(154, 205, 4, "ph-dot") +
			line(220, 200, 300, 200, "ph-wire on") +
			rect(300, 150, 150, 100, "ph-device", 'rx="14"') +
			label(375, 205, d.name.split(" (")[0]) +
			small(375, 228, d.watt + " W") +
			title(260, 36, v.device ? "nach " + v.hours + " h: " + fmt(kwh, 2) + " kWh" : "kein Gerät angeschlossen") +
			label(260, 300, "Kosten bei 35 ct pro kWh: " + fmt(kwh * PRICE_CT, 1) + " ct") +
			small(260, 322, "Beispielpreis; der echte Preis steht auf der Stromrechnung"),
	);
}

export function timeDrawing(v: LabValues): string {
	const d = TIME_DEVICES[v.device];
	const kwh = (d.watt * v.min) / 60000;
	const h = v.min / 60;
	const scaleW = (w: number) => (w / 2000) * 160;
	return frame(
		d.name + " mit " + d.watt + " W, " + v.min + " Minuten: " + fmt(kwh, 3) + " kWh.",
		title(260, 36, "E = P · t = " + fmt(d.watt / 1000, 2) + " kW · " + fmt(h, 2) + " h = " + fmt(kwh, 3) + " kWh") +
			line(60, 270, 480, 270, "ph-axis") +
			line(60, 270, 60, 80, "ph-axis") +
			small(52, 270 - scaleW(2000), "2000 W", "end") +
			small(480, 290, "600 min", "end") +
			small(64, 290, "0", "start") +
			rect(60, 270 - scaleW(d.watt), Math.max(2, (v.min / 600) * 420), Math.max(2, scaleW(d.watt)), "ph-e ph-e-el") +
			small(70, 260 - scaleW(d.watt), "Fläche = Leistung · Zeit = Energie", "start") +
			label(260, 318, fmt(d.watt * v.min * 60, 0) + " J = " + fmt((d.watt * v.min) / 60, 1) + " Wh"),
	);
}

export function savingDrawing(v: LabValues): string {
	const lampYear = lampKwhYear(LAMPS[v.lamp].watt, v.hours);
	const standby = v.standby ? STANDBY_KWH_YEAR : 0;
	const max = lampKwhYear(60, 8) + STANDBY_KWH_YEAR;
	const bar = (y: number, value: number, cls: string, name: string) =>
		rect(140, y, 260, 26, "ph-box", 'rx="6"') + rect(140, y, Math.max(2, (value / max) * 260), 26, cls, 'rx="6"') + small(130, y + 18, name, "end") + small(406, y + 18, fmt(value, 1) + " kWh", "start");
	return frame(
		LAMPS[v.lamp].name + " " + v.hours + " Stunden am Tag, Stand-by " + (v.standby ? "an" : "aus") + ": zusammen " + fmt(lampYear + standby, 1) + " kWh im Jahr.",
		title(260, 36, "Energie pro Jahr: " + fmt(lampYear + standby, 1) + " kWh") +
			lamp(90, 110, true, 14 + LAMPS[v.lamp].watt / 6) +
			small(90, 168, LAMPS[v.lamp].name) +
			rect(330, 80, 130, 50, "ph-device", 'rx="8"') +
			circle(445, 105, 6, v.standby ? "ph-standby on" : "ph-standby") +
			small(395, 150, v.standby ? "Stand-by-Lämpchen leuchtet" : "Steckerleiste aus") +
			bar(200, lampYear, "ph-e ph-e-el", "Lampe") +
			bar(240, standby, "ph-e ph-e-heat", "Stand-by") +
			label(260, 304, "Kosten: " + fmt(((lampYear + standby) * PRICE_CT) / 100, 2) + " € pro Jahr bei 35 ct pro kWh"),
	);
}
