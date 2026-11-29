import type { LabValues } from "../model/types";
import { frame, label, small, title } from "./draw";
import { BALLS, FLOORS, STATEMENTS, bounceHeight, differences } from "./physics";
import { arrow, circle, line, rect, text } from "./svg";

/** One drop test: ruler, floor, ball at the start height and the bounce mark. */
function dropTest(x: number, name: string, ball: number, floor: number, h: number): string {
	const top = 58;
	const ground = 250;
	const scale = (ground - top) / 200;
	const b = bounceHeight(ball, floor, h);
	const yStart = ground - h * scale;
	const yBounce = ground - b * scale;
	const ticks = [0, 50, 100, 150, 200]
		.map((cm) => line(x - 48, ground - cm * scale, x - 40, ground - cm * scale, "ph-axis") + small(x - 52, ground - cm * scale + 4, String(cm), "end"))
		.join("");
	return (
		title(x, 36, name) +
		line(x - 44, top, x - 44, ground, "ph-axis") +
		ticks +
		rect(x - 40, ground, 110, 16, floor === 0 ? "ph-stone" : "ph-carpet", 'rx="3"') +
		small(x + 15, ground + 31, FLOORS[floor]) +
		circle(x, yStart - 10, 10, "ph-ball ph-ball-" + ball) +
		arrow(x, yStart + 2, x, ground - 4, "ph-arrow-soft", 1.6) +
		line(x + 16, yBounce, x + 62, yBounce, "ph-mark") +
		circle(x + 40, yBounce - 10, 10, "ph-ball ghost ph-ball-" + ball) +
		small(x + 66, yBounce + 4, b + " cm", "start") +
		small(x + 20, yStart - 6, BALLS[ball].name, "start")
	);
}

export function hypothesisDrawing(v: LabValues): string {
	const changed = differences(v);
	const verdict =
		changed.length === 0
			? "A und B sind gleich"
			: changed.length === 1
				? "fair: nur " + changed[0] + " verschieden"
				: "nicht fair: " + changed.length + " Größen verschieden";
	return frame(
		"Zwei Fallversuche nebeneinander. Versuch A: " +
			BALLS[v.ballA].name +
			", Rücksprung " +
			bounceHeight(v.ballA, v.floorA, v.hA) +
			" cm. Versuch B: " +
			BALLS[v.ballB].name +
			", Rücksprung " +
			bounceHeight(v.ballB, v.floorB, v.hB) +
			" cm. " +
			verdict,
		dropTest(130, "Versuch A", v.ballA, v.floorA, v.hA) +
			dropTest(370, "Versuch B", v.ballB, v.floorB, v.hB) +
			rect(130, 296, 260, 32, changed.length === 1 ? "ph-ok" : "ph-panel", 'rx="10"') +
			label(260, 317, verdict),
	);
}

export function evaluateDrawing(v: LabValues): string {
	const s = v.statement ? STATEMENTS[v.statement - 1] : null;
	const right = s !== null && v.verdict === s.kind;
	const words = s ? s.text.split(" ") : ["Wähle", "eine", "Aussage."];
	const lines: string[] = [];
	let current = "";
	for (const word of words) {
		if ((current + " " + word).trim().length > 38) {
			lines.push(current.trim());
			current = word;
		} else current += " " + word;
	}
	lines.push(current.trim());
	const card = lines.map((row, i) => label(260, 92 + i * 22, row)).join("");
	const bin = (x: number, name: string, hint: string, active: boolean) =>
		rect(x - 95, 210, 190, 92, active ? (right ? "ph-ok" : "ph-bad") : "ph-panel", 'rx="14"') +
		title(x, 245, name) +
		small(x, 270, hint) +
		(active ? text(x, 292, right ? "✓ passt" : "✗ prüfe noch einmal", "ph-label", "middle") : "");
	return frame(
		(s ? "Aussage: " + s.text : "Keine Aussage gewählt.") +
			" Einordnung: " +
			["noch offen", "sachlich", "wertend"][v.verdict] +
			".",
		rect(70, 58, 380, 30 + lines.length * 22, "ph-card", 'rx="12"') +
			card +
			(v.verdict ? arrow(260, 108 + lines.length * 22, v.verdict === 1 ? 140 : 380, 205, "ph-arrow", 2) : "") +
			bin(140, "sachlich", "prüfbar: messen, beobachten", v.verdict === 1) +
			bin(380, "wertend", "Meinung, Bewertung", v.verdict === 2) +
			small(260, 30, "Wörter wie „cool“, „schön“, „am besten“ deuten auf eine Wertung."),
	);
}
