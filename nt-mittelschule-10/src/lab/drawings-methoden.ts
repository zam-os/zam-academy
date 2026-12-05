import { fmt } from "../exercises/format";
import type { LabValues, ReadoutValues } from "../model/types";
import { badge, clip, noteBox, optionList } from "./draw-cards";
import { frame, small, title } from "./draw";
import { CRITERIA, DATASETS, DECISIONS, DISPLAYS, TRENDS, bestOption, weightedScores } from "./methods";
import { DIGITAL_SCENARIOS, LAW_STATEMENTS, MEDIA_STATEMENTS, type Scenario, chosen } from "./scenarios";
import { circle, line, rect, str, text } from "./svg";

/**
 * Drawings of the decision workshops (LB 1, LB 2, 3.4) and of the data
 * workshop of LB 1. Right and wrong are shown by a tick or a cross and by
 * text, not by colour alone.
 */

function scenarioDrawing(list: Scenario[], v: LabValues, heading: string): string {
	if (!v.s) {
		return frame(
			"Noch keine Situation gewählt.",
			title(260, 36, heading) +
				noteBox(40, 70, 440, "Wähle oben eine Situation. Dann erscheint die Frage mit drei Antworten.", "ph-panel", 62) +
				list.map((sc, i) => text(60, 150 + i * 26, `${i + 1}. ${sc.name}`, "ch-option")).join(""),
		);
	}
	const sc = list[v.s - 1];
	const c = chosen(v);
	const right = c === sc.correct;
	return frame(
		`${sc.name}: ${c < 0 ? "noch keine Antwort" : right ? "richtig entschieden" : "noch nicht richtig"}.`,
		title(260, 26, heading) +
			badge(20, 36, 200, sc.area, "ph-panel", 26) +
			noteBox(20, 70, 480, sc.text, "ph-panel", 66) +
			optionList(20, 140, 480, sc.options, c, (i) => (i === sc.correct ? "ok" : "bad"), 34, 64) +
			(c >= 0 ? noteBox(20, 250, 480, right ? sc.why : "Noch nicht. Lies die Situation noch einmal und überlege, was wirklich belegt oder geschützt werden muss.", right ? "ph-ok" : "ph-bad", 66) : small(260, 270, "Wähle eine Antwort.")),
	);
}

export function digitalBalanceDrawing(v: LabValues): string {
	return scenarioDrawing(DIGITAL_SCENARIOS, v, "Digitaler Alltag: Wie handelst du?");
}

export function mediaCheckDrawing(v: LabValues): string {
	return scenarioDrawing(MEDIA_STATEMENTS, v, "Stimmt das? Aussage prüfen");
}

export function humanGeneticsDrawing(v: LabValues): string {
	return scenarioDrawing(LAW_STATEMENTS, v, "Was erlaubt das Embryonenschutzgesetz?");
}

export function dataTrendDrawing(v: LabValues, r: ReadoutValues): string {
	const d = DATASETS[v.ds];
	const xMin = Math.min(...d.xs);
	const xMax = Math.max(...d.xs);
	const yMax = Math.max(...d.ys) * 1.1;
	const X = (x: number) => 80 + ((x - xMin) / (xMax - xMin)) * 360;
	const Y = (y: number) => 250 - (y / yMax) * 170;
	let chart = "";
	if (v.disp === 0) {
		chart = d.xs
			.map((x, i) => rect(40 + i * 74, 110, 70, 30, "ph-panel", 'rx="6"') + text(75 + i * 74, 130, fmt(x, 1), "ch-option", "middle") + rect(40 + i * 74, 146, 70, 30, "ph-ok", 'rx="6"') + text(75 + i * 74, 166, fmt(d.ys[i], 1), "ch-option active", "middle"))
			.join("") + small(40, 102, d.x, "start") + small(40, 196, d.y, "start");
	} else {
		const axes = line(70, 250, 460, 250, "ph-axis") + line(70, 250, 70, 70, "ph-axis") + small(460, 290, d.x, "end") + small(74, 64, d.y, "start");
		const ticks = d.xs.map((x) => small(X(x), 266, fmt(x, 1))).join("") + small(64, Y(yMax / 1.1) + 4, fmt(yMax / 1.1, 1), "end") + small(64, 254, "0", "end");
		const marks =
			v.disp === 1
				? d.ys.map((y, i) => circle(X(d.xs[i]), Y(y), 6, "ch-marker")).join("")
				: d.ys.map((y, i) => rect(X(d.xs[i]) - 14, Y(y), 28, 250 - Y(y), "ph-e ph-e-kin", 'rx="3"')).join("");
		chart = axes + ticks + marks;
	}
	const answered = v.tr > 0;
	const right = v.tr === d.trend;
	return frame(
		`${d.name} als ${DISPLAYS[v.disp]}. ${answered ? (right ? "Trend richtig erkannt." : "Trend noch nicht richtig.") : ""}`,
		title(260, 28, `${d.name} · ${DISPLAYS[v.disp]}`) +
			small(260, 48, "Modelldaten einer Klasse, ausgedacht für diese Übung") +
			chart +
			(answered ? badge(110, 298, 300, `${TRENDS[v.tr]}: ${right ? "✓ passt" : "✗ passt nicht"}`, right ? "ph-ok" : "ph-bad", 32) : small(260, 316, str(r, "verdict"))),
	);
}

export function valueMatrixDrawing(v: LabValues): string {
	const weights = [v.wu, v.wk, v.wl];
	const scores = weightedScores(weights);
	const best = bestOption(weights);
	const max = Math.max(1, ...scores);
	const header = CRITERIA.map((c, i) => text(250 + i * 70, 64, c, "ch-option active", "middle") + small(250 + i * 70, 80, `Gewicht ${weights[i]}`)).join("");
	const rows = DECISIONS.map((d, i) => {
		const y = 90 + i * 66;
		return (
			rect(20, y, 480, 58, i === best ? "ph-ok" : "ph-panel", 'rx="10"') +
			text(32, y + 24, clip(d.name, 26), "ch-option active") +
			d.points.map((p, k) => text(250 + k * 70, y + 24, `${p} P.`, "ch-option", "middle")).join("") +
			rect(32, y + 34, (scores[i] / max) * 380, 14, "ch-progress", 'rx="4"') +
			text(488, y + 46, `${scores[i]}`, "ch-badge", "end") +
			(i === best ? text(488, y + 24, "✓ beste Wahl", "ph-good", "end") : "")
		);
	}).join("");
	return frame(
		best < 0 ? "Gleichstand an der Spitze." : `Mit diesen Gewichten gewinnt: ${DECISIONS[best].name}.`,
		title(260, 28, "Mein Handy ist langsam: Was tun?") +
			small(260, 48, "Punkte 1 (schlecht) bis 5 (gut) · Gewicht 0 bis 3 = wie wichtig dir das ist") +
			header +
			rows +
			small(260, 300, best < 0 ? "Gleichstand: Gewichte anders verteilen" : "Summe = Punkte · Gewicht, für alle Kriterien addiert") +
			small(260, 320, "Die Gewichte sind dein Wertesystem; die Punkte sind Sachwissen."),
	);
}
