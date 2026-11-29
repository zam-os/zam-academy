import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import { barMagnet, cell, coil, compass, energyChain, frame, label, lamp, small, switchSymbol, title, vcoil } from "./draw";
import {
	BELL_STEPS,
	DIRECTIONS,
	MAGNET_MATERIALS,
	MOTOR_DEVICES,
	type EnergyForm,
	type Vec,
	barFieldAngle,
	clipsHeld,
	coilStrength,
	cross,
	directionName,
	magnetEffect,
	magnetForce,
	motorTorque,
	needleNearWire,
	relayLoadOn,
	swingAngle,
	swingSide,
	wireDeflection,
} from "./physics";
import { arcPath, arrow, circle, line, path, polar, polygon, r1, rect, text } from "./svg";

/** A wire seen end-on: a circle with a cross (current into the drawing) or a dot (out of it). */
function endOn(x: number, y: number, current: number, r = 14): string {
	const mark =
		current === 1
			? line(x - r * 0.6, y - r * 0.6, x + r * 0.6, y + r * 0.6, "ph-wire thin") + line(x - r * 0.6, y + r * 0.6, x + r * 0.6, y - r * 0.6, "ph-wire thin")
			: current === 2
				? circle(x, y, 3.5, "ph-dot")
				: "";
	return circle(x, y, r, current ? "ph-conductor on" : "ph-conductor") + mark;
}

function objectShape(material: number, like: number, x: number, y: number): string {
	switch (material) {
		case 0:
			return rect(x, y - 6, 70, 12, "ph-metal", 'rx="3"') + rect(x - 6, y - 14, 8, 28, "ph-metal", 'rx="2"');
		case 1:
			return circle(x + 26, y, 26, "ph-metal") + small(x + 26, y + 5, "Ni");
		case 2:
			return coil(x, x + 70, y, 5, 26, "ph-copper-line");
		case 3:
			return polygon([{ x, y: y - 22 }, { x: x + 30, y: y - 28 }, { x: x + 64, y: y - 14 }, { x: x + 58, y: y + 20 }, { x: x + 20, y: y + 26 }, { x: x - 4, y: y + 8 }], "ph-alu");
		case 4:
			return rect(x, y - 20, 70, 40, "ph-wood", 'rx="4"');
		default:
			return barMagnet(x + 50, y, 100, 34, like === 0);
	}
}

export function permanentDrawing(v: LabValues): string {
	const effect = magnetEffect(v.material, v.like);
	const x = 250 + v.d * 30;
	const len = effect === 0 ? 0 : Math.min(90, 14 * magnetForce(v.d));
	const word = effect === 1 ? "Anziehung" : effect === -1 ? "Abstoßung" : "keine Wirkung";
	return frame(
		"Stabmagnet mit Nordpol rechts. Rechts daneben " + MAGNET_MATERIALS[v.material].name + " im Abstand " + v.d + " cm: " + word + ".",
		title(260, 40, word) +
			barMagnet(150, 170, 180, 46, true) +
			objectShape(v.material, v.like, x, 170) +
			line(240, 230, x, 230, "ph-axis") +
			small((240 + x) / 2, 250, v.d + " cm") +
			(effect === 1 ? arrow(x + 30, 118, x + 30 - len, 118, "ph-force", 3) : "") +
			(effect === -1 ? arrow(x + 30, 118, x + 30 + len, 118, "ph-force", 3) : "") +
			label(260, 300, MAGNET_MATERIALS[v.material].name + (MAGNET_MATERIALS[v.material].metal ? " (Metall)" : " (kein Metall)")) +
			small(260, 322, "Pfeil: Kraft auf den Gegenstand, länger = stärker"),
	);
}

/** Field lines of a bar magnet (N right) as Bézier loops with arrows from N to S. */
function barFieldLines(cx: number, cy: number, half: number): string {
	let out = "";
	for (const k of [1, 2, 3]) {
		for (const sign of [-1, 1]) {
			const y0 = cy + sign * 8;
			const bulge = cy + sign * (34 + 34 * k);
			out += path(
				`M${cx + half - 6} ${y0} C${cx + half + 40 * k} ${bulge}, ${cx - half - 40 * k} ${bulge}, ${cx - half + 6} ${y0}`,
				"ph-field",
			);
			const ym = 0.25 * y0 + 0.75 * bulge;
			out += arrow(cx + 8, ym, cx - 8, ym, "ph-field-arrow", 2);
		}
	}
	out += line(cx + half, cy, cx + half + 110, cy, "ph-field") + arrow(cx + half + 50, cy, cx + half + 66, cy, "ph-field-arrow", 2);
	out += line(cx - half - 110, cy, cx - half, cy, "ph-field") + arrow(cx - half - 66, cy, cx - half - 50, cy, "ph-field-arrow", 2);
	return out;
}

export function fieldDrawing(v: LabValues): string {
	const cx = 260;
	const cy = 165;
	const markers = Array.from({ length: 12 }, (_, i) => {
		const p = polar(cx, cy, 1, i * 30);
		return circle(cx + (p.x - cx) * 200, cy + (p.y - cy) * 120, 3, "ph-spot");
	}).join("");
	const p = polar(cx, cy, 1, v.pos);
	const x = cx + (p.x - cx) * 200;
	const y = cy + (p.y - cy) * 120;
	return frame(
		"Stabmagnet mit Nordpol rechts. Ein Kompass steht bei " + v.pos + " Grad; seine Nadel zeigt in Feldrichtung." + (v.lines ? " Feldlinien eingeblendet." : ""),
		(v.lines ? barFieldLines(cx, cy, 80) : "") + markers + barMagnet(cx, cy, 160, 40, true) + compass(x, y, barFieldAngle(v.pos), 20) + small(260, 330, "Rote Nadelspitze = Nordpol der Nadel = Feldrichtung"),
	);
}

export function wireDrawing(v: LabValues): string {
	const cx = 260;
	const cy = 170;
	const rings = v.current
		? [55, 95, 135]
				.map((r) => {
					const head = polar(cx, cy, r, 90);
					const dir = v.current === 1 ? 1 : -1;
					return circle(cx, cy, r, "ph-field dashed") + arrow(head.x - 10 * dir, head.y, head.x + 10 * dir, head.y, "ph-field-arrow", 2);
				})
				.join("")
		: "";
	const needles = [0, 45, 90, 135, 180, 225, 270, 315]
		.map((phi) => {
			const p = polar(cx, cy, 115, phi);
			return compass(p.x, p.y, needleNearWire(v.current, v.amps, phi), 15);
		})
		.join("");
	return frame(
		"Draht von oben gesehen, umgeben von acht Kompassen. " + (v.current ? "Strom " + v.amps + " A, Feldlinien als Kreise." : "Kein Strom: alle Nadeln zeigen nach Norden."),
		rings +
			needles +
			endOn(cx, cy, v.current, 16) +
			arrow(46, 70, 46, 30, "ph-arrow", 2) +
			small(46, 88, "Norden") +
			small(470, 30, v.current === 1 ? "⊗ Strom hinein" : v.current === 2 ? "⊙ Strom heraus" : "kein Strom", "end") +
			label(470, 320, v.current ? "Ablenkung oben: " + Math.round(wireDeflection(v.amps)) + "°" : "Ablenkung: 0°", "end"),
	);
}

export function electromagnetDrawing(v: LabValues): string {
	const s = coilStrength(v.turns, v.amps, v.core);
	const clips = clipsHeld(s);
	const loops = v.turns / 50;
	const clipShapes = Array.from({ length: clips }, (_, i) => {
		const col = i % 10;
		const row = Math.floor(i / 10);
		return rect(300 + col * 17, 186 + row * 24, 10, 20, "ph-clip", 'rx="5"');
	}).join("");
	return frame(
		"Spule mit " + v.turns + " Windungen, " + v.amps + " A, " + (v.core ? "mit" : "ohne") + " Eisenkern. Sie hält " + clips + " Büroklammern.",
		(v.core ? rect(110, 118, 200, 44, "ph-iron", 'rx="6"') : "") +
			coil(120, 300, 140, loops, 60) +
			text(98, 147, "S", "ph-pole-tag", "middle") +
			text(322, 147, "N", "ph-pole-tag", "middle") +
			line(120, 170, 120, 290, "ph-wire on") +
			line(300, 170, 300, 290, "ph-wire on") +
			line(120, 290, 190, 290, "ph-wire on") +
			line(230, 290, 300, 290, "ph-wire on") +
			cell(210, 290) +
			arrow(250, 290, 280, 290, "ph-current", 2) +
			clipShapes +
			title(260, 40, "Feldstärke " + fmt(s, 1) + " · " + clips + " Klammern") +
			small(400, 320, v.core ? "Eisenkern verstärkt das Feld" : "ohne Eisenkern", "middle"),
	);
}

function bell(v: LabValues): string {
	const attracted = v.sw === 1 && (v.step === 1 || v.step === 2);
	const flowing = v.sw === 1 && v.step !== 2;
	const topX = attracted ? 236 : 272;
	return (
		path("M150 96 A42 42 0 0 1 234 96 Z", "ph-bell") +
		rect(120, 150, 70, 40, "ph-iron", 'rx="5"') +
		coil(126, 184, 170, 5, 50, flowing ? "ph-coil on" : "ph-coil") +
		line(282, 290, topX, 96, "ph-anchor") +
		circle(topX - 4, 92, 11, "ph-hammer") +
		path(`M${(282 + topX) / 2 + 6} 196 l14 -8 l8 10 l14 -8 l8 10 l14 -8 l8 10`, "ph-spring") +
		circle(270, 214, 4, "ph-dot") +
		line(296, 214, attracted ? 330 : 276, 214, "ph-wire") +
		line(330, 214, 330, 290, flowing ? "ph-wire on" : "ph-wire") +
		line(126, 196, 126, 290, flowing ? "ph-wire on" : "ph-wire") +
		line(126, 290, 200, 290, flowing ? "ph-wire on" : "ph-wire") +
		switchSymbol(200, 290, v.sw === 1) +
		line(240, 290, 282, 290, flowing ? "ph-wire on" : "ph-wire") +
		small(165, 230, "Elektromagnet") +
		small(370, 205, "Feder", "start") +
		small(150, 112, "Glocke", "end") +
		small(220, 318, "Klingelknopf") +
		label(260, 30, v.sw ? "Schritt " + (v.step + 1) + ": " + BELL_STEPS[v.step].split(":")[0] : "Klingelknopf nicht gedrückt")
	);
}

function crane(v: LabValues): string {
	const y = v.sw ? 150 : 150;
	const scrapY = v.sw ? 190 : 282;
	return (
		rect(60, 44, 300, 14, "ph-crane") +
		line(300, 54, 300, y - 20, "ph-wire") +
		rect(250, y - 20, 100, 26, "ph-iron", 'rx="8"') +
		coil(260, 340, y - 7, 6, 20, v.sw ? "ph-coil on" : "ph-coil") +
		[0, 1, 2, 3].map((i) => rect(262 + i * 20, scrapY + (i % 2) * 6, 16, 18, "ph-scrap", 'rx="2"')).join("") +
		rect(40, 300, 440, 16, "ph-ground") +
		label(260, 26, v.sw ? "Strom an: Der Schrott hängt am Magneten" : "Strom aus: Der Schrott liegt am Boden")
	);
}

export function bellDrawing(v: LabValues): string {
	return frame(
		v.device === 0 ? "Elektrische Klingel. " + (v.sw ? BELL_STEPS[v.step] : "Schalter offen.") : "Hubmagnet am Kran. " + (v.sw ? "Strom an, Schrott hängt." : "Strom aus, Schrott liegt."),
		v.device === 0 ? bell(v) : crane(v),
	);
}

export function relayDrawing(v: LabValues): string {
	const on = relayLoadOn(v.control, v.contact);
	const pulled = v.control === 1;
	const contactClosed = on;
	return frame(
		"Relais: Steuerstrom " + (v.control ? "an" : "aus") + ", " + (v.contact ? "Öffner" : "Schließer") + ", Lampe " + (on ? "leuchtet" : "aus") + ".",
		rect(20, 50, 220, 260, "ph-zone", 'rx="14"') +
			rect(270, 50, 230, 260, "ph-zone", 'rx="14"') +
			small(130, 72, "Steuerstromkreis (Kleinspannung)") +
			small(385, 72, "Arbeitsstromkreis") +
			cell(70, 180) +
			line(70, 162, 70, 110, pulled ? "ph-wire on" : "ph-wire") +
			line(70, 110, 120, 110, pulled ? "ph-wire on" : "ph-wire") +
			switchSymbol(120, 110, pulled) +
			line(160, 110, 200, 110, pulled ? "ph-wire on" : "ph-wire") +
			rect(186, 130, 28, 90, "ph-iron", 'rx="4"') +
			vcoil(200, 136, 214, 6, 40, pulled ? "ph-coil on" : "ph-coil") +
			line(200, 110, 200, 130, pulled ? "ph-wire on" : "ph-wire") +
			line(200, 220, 200, 270, pulled ? "ph-wire on" : "ph-wire") +
			line(70, 198, 70, 270, pulled ? "ph-wire on" : "ph-wire") +
			line(70, 270, 200, 270, pulled ? "ph-wire on" : "ph-wire") +
			line(290, 230, pulled ? 230 : 250, 140, "ph-anchor") +
			circle(290, 230, 4, "ph-dot") +
			line(pulled ? 230 : 250, 140, contactClosed ? 330 : 320, contactClosed ? 140 : 118, on ? "ph-wire on" : "ph-wire") +
			circle(330, 140, 4, "ph-dot") +
			line(330, 140, 420, 140, on ? "ph-wire on" : "ph-wire") +
			lamp(440, 140, on, 17) +
			line(457, 140, 480, 140, on ? "ph-wire on" : "ph-wire") +
			line(480, 140, 480, 270, on ? "ph-wire on" : "ph-wire") +
			line(290, 230, 290, 270, on ? "ph-wire on" : "ph-wire") +
			line(290, 270, 360, 270, on ? "ph-wire on" : "ph-wire") +
			cell(380, 270) +
			line(400, 270, 480, 270, on ? "ph-wire on" : "ph-wire") +
			title(260, 34, (v.contact ? "Öffner" : "Schließer") + " · Lampe " + (on ? "an" : "aus")),
	);
}

export function swingDrawing(v: LabValues): string {
	const side = swingSide(v.current, v.magnet);
	const angle = side * (v.current ? swingAngle(v.amps) : 0);
	const pivot = { x: 260, y: 30 };
	const L = 145;
	const bx = pivot.x + L * Math.sin((angle * Math.PI) / 180);
	const by = pivot.y + L * Math.cos((angle * Math.PI) / 180);
	const topCls = v.magnet === 0 ? "ph-north" : "ph-south";
	const bottomCls = v.magnet === 0 ? "ph-south" : "ph-north";
	const fieldDown = v.magnet === 0;
	const fieldArrows = [150, 210, 310, 370]
		.map((x) => (fieldDown ? arrow(x, 120, x, 222, "ph-field-arrow", 2) : arrow(x, 222, x, 120, "ph-field-arrow", 2)))
		.join("");
	return frame(
		"Leiterschaukel von vorn. " + (v.magnet === 0 ? "Nordpol oben." : "Südpol oben.") + " " + (side === 0 ? "Kein Strom, die Schaukel hängt in Ruhe." : "Sie schwingt nach " + (side > 0 ? "rechts." : "links.")),
		rect(110, 74, 300, 40, topCls, 'rx="6"') +
			text(130, 100, v.magnet === 0 ? "N" : "S", "ph-pole-text", "middle") +
			rect(110, 228, 300, 40, bottomCls, 'rx="6"') +
			text(130, 254, v.magnet === 0 ? "S" : "N", "ph-pole-text", "middle") +
			fieldArrows +
			line(pivot.x, pivot.y, bx, by, "ph-hanger") +
			circle(pivot.x, pivot.y, 4, "ph-dot") +
			endOn(bx, by, v.current, 15) +
			(side !== 0 ? arrow(bx + side * 20, by, bx + side * (24 + 6 * v.amps), by, "ph-force", 3) : "") +
			small(450, 160, "Feld", "middle") +
			small(450, 176, fieldDown ? "nach unten" : "nach oben", "middle") +
			label(260, 300, side === 0 ? "in Ruhe" : "Ausschlag " + Math.abs(angle) + "° nach " + (side > 0 ? "rechts" : "links")) +
			small(260, 322, v.current === 1 ? "⊗ Strom fließt in die Zeichenebene" : v.current === 2 ? "⊙ Strom kommt aus der Zeichenebene" : "kein Strom"),
	);
}

/** An arrow for a direction vector; into or out of the drawing uses a slanted arrow (oblique view). */
function vecArrow(cx: number, cy: number, d: Vec, cls: string, name: string, len = 105): string {
	const dx = d[0] - 0.55 * d[2];
	const dy = -d[1] + 0.55 * d[2];
	const n = Math.hypot(dx, dy) || 1;
	const ex = cx + (dx / n) * len;
	const ey = cy + (dy / n) * len;
	return arrow(cx, cy, ex, ey, cls, 4) + text(ex + (dx / n) * 16, ey + (dy / n) * 16 + 5, name, "ph-tag " + cls, "middle");
}

export function threeFingerDrawing(v: LabValues): string {
	const f = cross(DIRECTIONS[v.i].v, DIRECTIONS[v.b].v);
	const parallel = f.every((c) => c === 0);
	const cx = 250;
	const cy = 175;
	return frame(
		"Strom " + DIRECTIONS[v.i].name + ", Magnetfeld " + DIRECTIONS[v.b].name + ": Lorentzkraft " + directionName(f) + ".",
		line(cx - 150, cy, cx + 150, cy, "ph-axis faint") +
			line(cx, cy - 140, cx, cy + 140, "ph-axis faint") +
			line(cx + 70, cy - 70, cx - 70, cy + 70, "ph-axis faint") +
			small(cx - 92, cy + 98, "aus der Ebene") +
			small(cx + 92, cy - 82, "in die Ebene") +
			vecArrow(cx, cy, DIRECTIONS[v.i].v, "ph-current", "I") +
			vecArrow(cx, cy, DIRECTIONS[v.b].v, "ph-field-arrow", "B") +
			(parallel ? "" : vecArrow(cx, cy, f, "ph-force", "F", 80)) +
			circle(cx, cy, 5, "ph-dot") +
			small(20, 30, "Daumen: I (Strom)", "start") +
			small(20, 50, "Zeigefinger: B (Feld)", "start") +
			small(20, 70, "Mittelfinger: F (Kraft)", "start") +
			label(260, 325, parallel ? "Strom parallel zum Feld: keine Kraft" : "Lorentzkraft " + directionName(f)),
	);
}

export function motorDrawing(v: LabValues): string {
	const t = motorTorque(v.angle, v.comm);
	const s = v.comm ? (Math.sin((v.angle * Math.PI) / 180) >= 0 ? 1 : -1) : 1;
	const cx = 260;
	const cy = 170;
	const north = polar(cx, cy, 95, s > 0 ? v.angle : v.angle + 180);
	const south = polar(cx, cy, 95, s > 0 ? v.angle + 180 : v.angle);
	const torqueArc =
		t === 0
			? ""
			: path(arcPath(cx, cy, 128, t > 0 ? 120 : 60, t > 0 ? 60 : 120), "ph-force-line") +
				arrow(polar(cx, cy, 128, t > 0 ? 66 : 114).x, polar(cx, cy, 128, t > 0 ? 66 : 114).y, polar(cx, cy, 128, t > 0 ? 58 : 122).x, polar(cx, cy, 128, t > 0 ? 58 : 122).y, "ph-force", 3);
	return frame(
		"Gleichstrommotor. Rotor bei " + v.angle + " Grad, " + (v.comm ? "mit" : "ohne") + " Kommutator. " + (t === 0 ? "Totpunkt." : t > 0 ? "Der Rotor wird im Uhrzeigersinn weitergedreht." : "Der Rotor wird abgebremst."),
		rect(30, 80, 70, 180, "ph-north", 'rx="8"') +
			text(65, 177, "N", "ph-pole-text", "middle") +
			rect(420, 80, 70, 180, "ph-south", 'rx="8"') +
			text(455, 177, "S", "ph-pole-text", "middle") +
			[110, 230].map((y) => arrow(108, y, 410, y, "ph-field-arrow faint", 1.5)).join("") +
			line(north.x, north.y, south.x, south.y, "ph-rotor") +
			circle(north.x, north.y, 16, "ph-north") +
			text(north.x, north.y + 6, "N", "ph-pole-text", "middle") +
			circle(south.x, south.y, 16, "ph-south") +
			text(south.x, south.y + 6, "S", "ph-pole-text", "middle") +
			circle(cx, cy, 16, v.comm ? "ph-commutator" : "ph-ring") +
			(v.comm ? line(cx, cy - 16, cx, cy + 16, "ph-gap") : "") +
			rect(cx - 30, cy - 6, 10, 12, "ph-brush") +
			rect(cx + 20, cy - 6, 10, 12, "ph-brush") +
			torqueArc +
			small(65, 290, "Stator") +
			small(455, 290, "Stator") +
			small(cx, 300, v.comm ? "Rotor mit Kommutator" : "Rotor ohne Kommutator") +
			label(260, 30, t === 0 ? "Totpunkt: keine Drehwirkung" : t > 0 ? "dreht weiter ↻" : "bremst ↺"),
	);
}

const DEVICE_FORMS: EnergyForm[][] = [[], ["el", "kin", "heat"], ["el", "kin"], ["chem", "el", "kin"], ["chem", "el", "kin"], ["el", "kin", "heat"]];

function deviceIcon(device: number): string {
	switch (device) {
		case 1:
			return rect(190, 70, 120, 50, "ph-device", 'rx="24"') + rect(210, 116, 30, 70, "ph-device", 'rx="8"') + circle(220, 95, 14, "ph-motor");
		case 2:
			return circle(260, 110, 54, "ph-device") + [0, 120, 240].map((a) => path(`M260 110 L${r1(polar(260, 110, 46, a).x)} ${r1(polar(260, 110, 46, a).y)} L${r1(polar(260, 110, 46, a + 40).x)} ${r1(polar(260, 110, 46, a + 40).y)} Z`, "ph-blade")).join("") + circle(260, 110, 10, "ph-motor");
		case 3:
			return rect(200, 80, 110, 40, "ph-device", 'rx="10"') + rect(220, 116, 34, 64, "ph-device", 'rx="8"') + line(310, 100, 350, 100, "ph-wire thick") + circle(240, 100, 12, "ph-motor");
		case 4:
			return circle(205, 140, 36, "ph-wheel") + circle(315, 140, 36, "ph-wheel") + path("M205 140 L245 90 L300 90 L315 140 M245 90 L260 140 L205 140", "ph-wire") + rect(262, 96, 30, 14, "ph-battery", 'rx="3"') + circle(260, 140, 10, "ph-motor");
		case 5:
			return rect(215, 50, 90, 140, "ph-device", 'rx="8"') + line(215, 100, 305, 100, "ph-wire thin") + circle(290, 170, 12, "ph-motor");
		default:
			return circle(260, 110, 40, "ph-motor") + text(260, 120, "M", "ph-title", "middle");
	}
}

export function devicesDrawing(v: LabValues): string {
	const d = MOTOR_DEVICES[v.device];
	return frame(
		v.device ? d.name + ": " + d.chain : "Kein Gerät gewählt.",
		deviceIcon(v.device) +
			title(260, 220, v.device ? d.name : "Wähle ein Gerät") +
			energyChain(40, 240, 440, DEVICE_FORMS[v.device]) +
			small(260, 300, v.device ? "Der Kreis markiert den Elektromotor." : "Jedes Gerät enthält einen Elektromotor.") +
			small(260, 322, v.device === 1 ? "Der Heizdraht wandelt zusätzlich elektrische Energie in Wärme um." : ""),
	);
}
