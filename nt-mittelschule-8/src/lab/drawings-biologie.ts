import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import {
	ADDICTION_STAGES,
	CELL_PARTS,
	CELL_TYPES,
	CONTRACEPTION,
	DISEASES,
	HIV_SITUATIONS,
	IMMUNITY_CASES,
	MEASURES,
	OBSERVATIONS,
	PHASES,
	PREGNANCY_RISKS,
	SITUATIONS,
	STIS,
	STRATEGIES,
	STRESSORS,
	SUBSTANCE_FACTS,
	SUBSTANCE_VIEWS,
	antibodies,
	cyclePhase,
	fertile,
	liningThickness,
	pathogensInBody,
	pregnancyStage,
	protection,
	remainingShare,
	yoghurtPh,
	yoghurtRate,
} from "./biology";
import { axes, bacterium, badge, beaker, clip, curve, lines, noteBox, optionList, pathogen, virus, wrap } from "./draw-cards";
import { frame, label, small, title } from "./draw";
import { arcPath, arrow, circle, line, path, polar, rect, sectorPath, text } from "./svg";

/**
 * Drawings of the biology labs (3.1 to 3.4): cells, microbes, the immune
 * response, the risk ladder of addiction, the cycle and pregnancy. They stay
 * schematic and factual; every highlighted part is named in text as well.
 */

// ─── 3.1 Mikroorganismen ────────────────────────────────────────────────────

export function cellsDrawing(v: LabValues): string {
	const part = v.part;
	const hl = (i: number) => (i === part ? " hl" : "");
	const has = (cell: number) => CELL_PARTS[part].has[cell];
	const bact =
		rect(30, 140, 130, 64, "ch-cell-wall" + hl(2), 'rx="32"') +
		rect(36, 146, 118, 52, "ch-cell-plasma" + hl(1), 'rx="26"') +
		rect(36, 146, 118, 52, "ch-cell-membrane" + hl(0), 'rx="26"') +
		path("M66 172 q10 -14 20 0 q10 14 20 0 q10 -14 20 0", "ch-dna" + hl(4)) +
		path("M160 172 q10 -10 18 0 q8 10 16 0", "ch-flagellum" + hl(7));
	const plant =
		rect(205, 80, 110, 170, "ch-cell-wall" + hl(2), 'rx="6"') +
		rect(212, 87, 96, 156, "ch-cell-plasma" + hl(1), 'rx="4"') +
		rect(212, 87, 96, 156, "ch-cell-membrane" + hl(0), 'rx="4"') +
		rect(226, 120, 68, 96, "ch-vacuole" + hl(6), 'rx="16"') +
		circle(286, 104, 13, "ch-nucleus-cell" + hl(3)) +
		[
			[222, 104],
			[222, 228],
			[262, 230],
			[298, 228],
		]
			.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" class="ch-chloroplast${hl(5)}" />`)
			.join("");
	const animal =
		`<ellipse cx="425" cy="170" rx="70" ry="60" class="ch-cell-plasma${hl(1)}" />` +
		`<ellipse cx="425" cy="170" rx="70" ry="60" class="ch-cell-membrane${hl(0)}" />` +
		circle(432, 160, 16, "ch-nucleus-cell" + hl(3));
	const verdict = (cell: number, x: number) => text(x, 300, CELL_TYPES[cell] + (has(cell) ? " ✓" : " ✗"), has(cell) ? "ph-good" : "ph-warn", "middle");
	return frame(
		CELL_PARTS[part].name + ": vorhanden in " + CELL_TYPES.filter((_c, i) => has(i)).join(", ") + ".",
		title(260, 30, "Bestandteil: " + CELL_PARTS[part].name) +
			rect(v.cell * 165 + 14, 50, 162, 220, "ch-select", 'rx="14"') +
			bact +
			plant +
			animal +
			verdict(0, 95) +
			verdict(1, 260) +
			verdict(2, 425) +
			small(260, 328, "hervorgehoben: " + CELL_PARTS[part].name),
	);
}

export function decomposersDrawing(v: LabValues): string {
	const share = remainingShare(v.microbes, v.weeks);
	const s = Math.sqrt(share);
	const humus = (1 - share) * 50;
	let microbes = "";
	if (v.microbes) for (let i = 0; i < 9; i++) microbes += i % 3 === 0 ? circle(80 + i * 34, 262 + (i % 2) * 14, 4, "ch-fungus") : rect(74 + i * 34, 258 + (i % 2) * 14, 14, 6, "ch-bacterium", 'rx="3"');
	return frame(
		"Apfelrest nach " + v.weeks + " Wochen: " + fmt(100 * share, 0) + " % übrig.",
		title(260, 30, v.microbes ? "Kompost mit Bakterien und Pilzen" : "keimfrei: ohne Mikroorganismen") +
			rect(30, 240, 340, 80, "ch-soil", 'rx="8"') +
			rect(30, 240 - humus, 340, humus, "ch-humus") +
			(share > 0.02
				? `<ellipse cx="200" cy="${240 - humus - 40 * s}" rx="${30 * s}" ry="${40 * s}" class="ch-apple" />` + line(200, 240 - humus - 80 * s, 204, 226 - humus - 80 * s, "ch-stem")
				: "") +
			microbes +
			(v.microbes ? small(200, 334, "Destruenten zersetzen den Apfelrest") : small(200, 334, "nichts zersetzt den Apfelrest")) +
			small(440, 70, "übrig") +
			rect(420, 80, 40, 200, "ph-box", 'rx="6"') +
			rect(420, 80 + 200 * (1 - share), 40, 200 * share, "ch-apple", 'rx="6"') +
			label(440, 300, fmt(100 * share, 0) + " %") +
			(humus > 4 ? small(36, 236 - humus, "Humus", "start") : ""),
	);
}

export function fermentationDrawing(v: LabValues): string {
	const ph = yoghurtPh(v.starter, v.t, v.h);
	const active = v.starter ? yoghurtRate(v.t) : 0;
	const n = v.starter ? Math.round(3 + 15 * active * Math.min(1, v.h / 6)) : 0;
	let dots = "";
	// Spread the bacteria evenly over the milk (golden-ratio sequence).
	for (let i = 0; i < n; i++) dots += rect(86 + ((i * 0.618) % 1) * 124, 168 + ((i * 0.382 + 0.17) % 1) * 112, 12, 5, v.t >= 55 ? "ch-bacterium dead" : "ch-bacterium", 'rx="2.5"');
	const thick = ph <= 4.6;
	const tY = 280 - ((v.t - 10) / 50) * 180;
	return frame(
		"Milch bei " + v.t + " °C nach " + v.h + " Stunden: pH " + fmt(ph, 1) + ".",
		title(260, 30, thick ? "Joghurt ist fertig" : ph <= 5.5 ? "Die Milch dickt ein" : "flüssige Milch") +
			beaker(70, 120, 160, 180, 0.85, thick ? "ch-yoghurt" : "ch-milk") +
			dots +
			small(150, 324, v.starter ? (v.t >= 55 ? "Bakterien abgetötet" : "Milchsäurebakterien") : "keine Kulturen") +
			rect(282, 90, 18, 196, "ph-box", 'rx="9"') +
			rect(285, tY, 12, 283 - tY, "ch-thermo", 'rx="6"') +
			circle(291, 292, 14, "ch-thermo") +
			small(291, 76, v.t + " °C") +
			small(330, 76, "pH-Wert", "start") +
			rect(340, 90, 30, 196, "ph-box", 'rx="6"') +
			line(340, 90 + (196 * (7 - 4.6)) / 3, 370, 90 + (196 * (7 - 4.6)) / 3, "ch-level dashed") +
			small(376, 94 + (196 * (7 - 4.6)) / 3, "Joghurt (4,6)", "start") +
			circle(355, 90 + (196 * (7 - ph)) / 3, 8, "ch-marker") +
			small(376, 94, "7", "start") +
			small(376, 290, "4", "start") +
			label(430, 180, "pH " + fmt(ph, 1)),
	);
}

// ─── 3.2 Infektionskrankheiten ──────────────────────────────────────────────

export function infectionDrawing(v: LabValues): string {
	const d = DISEASES[v.d];
	return frame(
		d.name + ", Phase " + PHASES[v.phase].name + ".",
		title(260, 30, v.d ? d.name : "Krankheit wählen") +
			(v.d ? pathogen(d.agent, 80, 90) + label(80, 140, d.agent) : "") +
			(v.d ? noteBox(160, 60, 350, "Übertragung: " + d.route, "ph-panel", 48) : small(260, 100, "Wähle eine Krankheit.")) +
			PHASES.map((p, i) => {
				const x = 24 + i * 122;
				return rect(x, 180, 114, 50, i === v.phase ? "ph-ok" : "ph-panel", 'rx="10"') + text(x + 57, 210, (i + 1) + ". " + p.name, "ph-station", "middle") + (i < 3 ? arrow(x + 115, 205, x + 121, 205, "ph-arrow", 2) : "");
			}).join("") +
			lines(260, 260, wrap(PHASES[v.phase].text, 60), "ph-small", "middle") +
			(v.d && v.phase === 1 ? small(260, 300, "Inkubationszeit: " + d.incubation) : ""),
	);
}

export function immuneDrawing(v: LabValues): string {
	const n = pathogensInBody(v.wound, v.phago, v.days);
	const inside = Math.min(40, Math.ceil(n / 12));
	let out = "";
	for (let i = 0; i < 8; i++) out += circle(60 + i * 56, 80 + (i % 2) * 18, 6, "ch-pathogen");
	let dots = "";
	for (let i = 0; i < inside; i++) dots += circle(170 + ((i * 47) % 180), 200 + ((i * 31) % 90), 5, "ch-pathogen");
	let phago = "";
	if (v.wound) for (let i = 0; i < 3; i++) phago += `<ellipse cx="${190 + i * 70}" cy="${236 + (i % 2) * 30}" rx="22" ry="16" class="${v.phago ? "ch-phagocyte" : "ch-phagocyte weak"}" />`;
	const inflamed = v.wound && v.phago && v.days > 0;
	return frame(
		(v.wound ? "Wunde" : "Haut intakt") + ": " + n + " Erreger im Körper (Modell).",
		title(260, 30, v.wound ? "Erreger dringen durch eine Wunde ein" : "Die Haut hält Erreger draußen") +
			out +
			(inflamed ? `<ellipse cx="260" cy="176" rx="120" ry="40" class="ch-inflame" />` : "") +
			(v.wound ? rect(30, 130, 190, 30, "ch-skin") + rect(300, 130, 190, 30, "ch-skin") : rect(30, 130, 460, 30, "ch-skin")) +
			small(36, 124, "Haut", "start") +
			rect(30, 160, 460, 150, "ch-tissue") +
			phago +
			dots +
			(v.wound ? small(260, 328, v.phago ? "Fresszellen umschließen die Erreger" : "geschwächte Fresszellen: Erreger vermehren sich") : small(260, 328, "keine Erreger im Körper")) +
			label(460, 200, String(n)) +
			small(460, 220, "Erreger"),
	);
}

export function vaccinationDrawing(v: LabValues): string {
	const p = protection(v.sit, v.m);
	const fill = [0, 0.5, 1][p.level];
	return frame(
		SITUATIONS[v.sit] + ", " + MEASURES[v.m] + ": Schutz " + ["keiner", "teilweise", "gut"][p.level] + ".",
		badge(20, 40, 230, SITUATIONS[0], v.sit === 0 ? "ph-ok" : "ph-panel") +
			badge(270, 40, 230, SITUATIONS[1], v.sit === 1 ? "ph-ok" : "ph-panel") +
			optionList(20, 90, 280, MEASURES, v.m, () => "", 40, 40) +
			path("M400 110 L460 132 L460 196 Q460 256 400 290 Q340 256 340 196 L340 132 Z", "ch-shield") +
			(fill > 0 ? `<clipPath id="shield-fill"><rect x="330" y="${290 - 180 * fill}" width="140" height="${180 * fill}" /></clipPath>` + path("M400 110 L460 132 L460 196 Q460 256 400 290 Q340 256 340 196 L340 132 Z", "ch-shield-fill", 'clip-path="url(#shield-fill)"') : "") +
			label(400, 316, ["kein Schutz", "teilweise", "guter Schutz"][p.level]) +
			(v.sit === 0 ? virus(400, 190, 14) : path("M386 196 q14 -24 28 0 q-14 14 -28 0 Z", "ch-tick") + small(400, 226, "Zecke")),
	);
}

export function specificImmunityDrawing(v: LabValues): string {
	const X = (d: number) => 60 + d * 15;
	const Y = (a: number) => 290 - a * 2.2;
	const now = antibodies(v.c, v.day);
	return frame(
		IMMUNITY_CASES[v.c] + ", Tag " + v.day + ": Antikörper " + fmt(now, 0) + ".",
		title(260, 28, IMMUNITY_CASES[v.c]) +
			axes(60, 60, 430, 230, "", "Antikörper") +
			small(490, 328, "Tage", "end") +
			line(60, Y(30), 490, Y(30), "ch-level dashed") +
			small(486, Y(30) + 16, "geschützt ab 30", "end") +
			IMMUNITY_CASES.map((_c, i) => (i === v.c ? "" : curve((d) => antibodies(i, d), 0, 28, X, Y, "ch-curve faint"))).join("") +
			curve((d) => antibodies(v.c, d), 0, 28, X, Y, "ch-curve") +
			line(X(v.day), 60, X(v.day), 290, "ch-level") +
			circle(X(v.day), Y(now), 7, "ch-marker") +
			[0, 7, 14, 21, 28].map((d) => small(X(d), 308, String(d))).join("") +
			text(X(v.day) + (v.day > 20 ? -10 : 10), Y(now) - 12, fmt(now, 0), "ph-label", v.day > 20 ? "end" : "start"),
	);
}

export function hivDrawing(v: LabValues): string {
	const s = HIV_SITUATIONS[v.s];
	return frame(
		s.name + (v.s ? (s.risk ? ": Ansteckung möglich." : ": keine Ansteckung.") : "."),
		optionList(16, 26, 320, HIV_SITUATIONS.map((h) => h.name), v.s, (i) => (i === 0 ? "" : HIV_SITUATIONS[i].risk ? "bad" : "ok"), 37, 44) +
			(v.s ? badge(352, 60, 156, s.risk ? "Risiko" : "kein Risiko", s.risk ? "ph-bad" : "ph-ok") : "") +
			virus(430, 160, 22) +
			small(430, 210, "HI-Virus") +
			(v.s ? noteBox(348, 230, 164, s.note, s.risk ? "ph-bad" : "ph-ok", 23) : small(430, 260, "Wähle eine Situation.")) +
			small(430, 46, "✓ kein Risiko · ✗ Risiko"),
	);
}

// ─── 3.3 Sucht ──────────────────────────────────────────────────────────────

export function addictionDrawing(v: LabValues): string {
	const steps = ADDICTION_STAGES.map((st, i) => {
		const x = 30 + i * 115;
		const y = 90 + i * 50;
		return rect(x, y, 110, 26, i === v.stage ? "ch-step active" : "ch-step") + lines(x + 55, y + 44, wrap(st.name, 16), "ph-station", "middle", 15);
	}).join("");
	const fx = 30 + v.stage * 115 + 55;
	const fy = 90 + v.stage * 50;
	return frame(
		"Stufe " + (v.stage + 1) + ": " + ADDICTION_STAGES[v.stage].name + ".",
		title(260, 30, "Der Weg in die Abhängigkeit") +
			steps +
			circle(fx, fy - 34, 9, "ch-person") +
			line(fx, fy - 25, fx, fy - 6, "ch-person-line") +
			line(fx, fy - 6, fx - 8, fy, "ch-person-line") +
			line(fx, fy - 6, fx + 8, fy, "ch-person-line") +
			(v.protect && v.stage < 3 ? path("M30 292 Q200 316 380 292", "ch-net") + small(205, 332, "Schutzfaktoren: Freunde, Hobbys, Selbstvertrauen") : "") +
			(v.stage === 3 ? noteBox(340, 60, 170, "Hilfe von außen: Beratung, Ärztin, Nummer gegen Kummer 116 111", "ph-ok", 24) : ""),
	);
}

export function substancesDrawing(v: LabValues): string {
	const organs: Record<string, boolean> = {};
	const alc = v.s === 0;
	const sets = alc ? [["brain"], ["liver", "brain", "heart"], []] : [["heart"], ["lungs", "heart", "brain"], []];
	for (const o of sets[v.view]) organs[o] = true;
	const cls = (o: string) => (organs[o] ? "ch-organ hl" : "ch-organ");
	return frame(
		SUBSTANCE_FACTS[v.s].name + ", " + SUBSTANCE_VIEWS[v.view] + ".",
		SUBSTANCE_VIEWS.map((name, i) => badge(20 + i * 166, 34, 156, name, i === v.view ? "ph-ok" : "ph-panel")).join("") +
			circle(130, 110, 26, "ch-body") +
			path("M90 150 Q130 136 170 150 L176 290 L84 290 Z", "ch-body") +
			circle(130, 104, 12, cls("brain")) +
			`<ellipse cx="114" cy="186" rx="13" ry="22" class="${cls("lungs")}" />` +
			`<ellipse cx="146" cy="186" rx="13" ry="22" class="${cls("lungs")}" />` +
			circle(136, 210, 9, cls("heart")) +
			`<ellipse cx="118" cy="240" rx="22" ry="11" class="${cls("liver")}" />` +
			(v.view === 2 ? circle(240, 150, 18, "ch-body") + path("M218 178 Q240 170 262 178 L266 270 L214 270 Z", "ch-body") + small(240, 292, "Mitmenschen") : "") +
			(alc
				? path("M300 120 L340 120 L330 170 L310 170 Z", "ch-glass") + line(320, 170, 320, 200, "ch-glass") + line(304, 200, 336, 200, "ch-glass")
				: rect(290, 150, 60, 12, "ch-cigarette", 'rx="3"') + path("M352 146 q8 -12 0 -24 q8 -10 0 -22", "ph-steam")) +
			noteBox(280, 220, 230, SUBSTANCE_FACTS[v.s][(["acute", "long", "others"] as const)[v.view]], "ph-panel", 32),
	);
}

export function behaviourDrawing(v: LabValues): string {
	const o = OBSERVATIONS[v.o];
	return frame(
		o.name + (v.o ? (o.warning ? ": Warnzeichen." : ": kein Warnzeichen.") : "."),
		optionList(16, 30, 488, OBSERVATIONS.map((x) => x.name), v.o, (i) => (i === 0 ? "" : OBSERVATIONS[i].warning ? "bad" : "ok"), 32, 66) +
			(v.o ? badge(16, 266, 220, o.warning ? "Warnzeichen" : "kein Warnzeichen", o.warning ? "ph-bad" : "ph-ok") + (o.form ? small(250, 286, "mögliche Form: " + o.form, "start") : "") : small(260, 290, "Wähle eine Beobachtung.")) +
			small(260, 326, "✓ kein Warnzeichen · ✗ Warnzeichen"),
	);
}

export function copingDrawing(v: LabValues): string {
	const helps = STRATEGIES[v.s].helps;
	const level = helps ? 0.3 : 0.9;
	return frame(
		STRESSORS[v.st] + ", " + STRATEGIES[v.s].name + (helps ? ": hilft." : ": schadet auf Dauer."),
		STRESSORS.map((s, i) => badge(16 + i * 166, 30, 156, s, i === v.st ? "ph-ok" : "ph-panel")).join("") +
			optionList(16, 80, 384, STRATEGIES.map((s) => s.name), v.s, (i) => (STRATEGIES[i].helps ? "ok" : "bad"), 38, 48) +
			small(460, 84, "Belastung") +
			rect(440, 94, 40, 200, "ph-box", 'rx="8"') +
			rect(440, 94 + 200 * (1 - level), 40, 200 * level, helps ? "ch-stress low" : "ch-stress", 'rx="8"') +
			label(460, 316, helps ? "sinkt" : "bleibt hoch"),
	);
}

// ─── 3.4 Entwicklung und Sexualität ─────────────────────────────────────────

const PHASE_CLASS: Record<string, string> = { Menstruation: "ch-phase-m", Eireifung: "ch-phase-f", Eisprung: "ch-phase-o", Gelbkörperphase: "ch-phase-l" };

export function cycleDrawing(v: LabValues): string {
	const cx = 170;
	const cy = 180;
	let ring = "";
	for (let d = 1; d <= 28; d++) {
		const a0 = 90 - ((d - 1) * 360) / 28;
		const a1 = 90 - (d * 360) / 28;
		ring += path(sectorPath(cx, cy, 120, a1, a0), PHASE_CLASS[cyclePhase(d).name] + (d === v.day ? " active" : ""));
	}
	const mid = polar(cx, cy, 136, 90 - ((v.day - 0.5) * 360) / 28);
	const phase = cyclePhase(v.day);
	const lining = liningThickness(v.day);
	return frame(
		"Zyklustag " + v.day + ": " + phase.name + ".",
		ring +
			circle(cx, cy, 78, "ch-ring-hole") +
			text(cx, cy - 4, "Tag " + v.day, "ph-title", "middle") +
			text(cx, cy + 18, phase.name, "ph-small", "middle") +
			circle(mid.x, mid.y, 7, "ch-marker") +
			small(cx - 10, 50, "Tag 1", "end") +
			path(arcPath(cx, cy, 150, 80, 40), "ch-arc-arrow") +
			[
				["ch-phase-m", "Menstruation"],
				["ch-phase-f", "Eireifung"],
				["ch-phase-o", "Eisprung"],
				["ch-phase-l", "Gelbkörperphase"],
			]
				.map(([c, n], i) => rect(340, 50 + i * 26, 18, 18, c, 'rx="4"') + small(366, 64 + i * 26, n, "start"))
				.join("") +
			small(340, 178, "Gebärmutterschleimhaut", "start") +
			rect(340, 188, 160, 50, "ph-box", 'rx="8"') +
			rect(340, 238 - 50 * lining, 160, 50 * lining, "ch-lining", 'rx="8"') +
			badge(340, 260, 160, fertile(v.day) ? "fruchtbare Tage" : "im Modell unfruchtbar", fertile(v.day) ? "ph-ok" : "ph-panel"),
	);
}

export function pregnancyDrawing(v: LabValues): string {
	const st = pregnancyStage(v.week);
	const size = 4 + 64 * (v.week / 38) ** 1.4;
	const X = (w: number) => 40 + w * 11.6;
	return frame(
		"Woche " + v.week + " nach der Befruchtung: " + st.name + ".",
		title(260, 28, st.name) +
			`<ellipse cx="260" cy="150" rx="${70 + size * 0.7}" ry="${70 + size * 0.5}" class="ch-uterus" />` +
			(v.week === 0 ? circle(260, 150, 8, "ch-embryo") + line(256, 150, 264, 150, "ch-cell-line") + line(260, 146, 260, 154, "ch-cell-line") : circle(260, 150, size, "ch-embryo")) +
			(v.week >= 9 ? path(`M${260 + size * 0.7} ${150 + size * 0.7} Q${300 + size} ${190 + size * 0.4} ${330 + size * 0.7} ${150}`, "ch-cord") + small(508, 64, "Nabelschnur und Plazenta", "end") : "") +
			rect(40, 270, 440, 10, "ph-box", 'rx="5"') +
			rect(40, 270, X(v.week) - 40, 10, "ch-progress", 'rx="5"') +
			(
				[
					[1, "Einnistung"],
					[4, "Herz"],
					[9, "Fetus"],
					[38, "Geburt"],
				] as Array<[number, string]>
			)
				.map(([w, n]) => line(X(w), 264, X(w), 286, "ph-axis") + small(w === 1 ? X(w) - 6 : X(w), w === 4 ? 318 : 302, n, w === 38 ? "end" : w === 1 ? "start" : "middle"))
				.join("") +
			circle(X(v.week), 275, 8, "ch-marker") +
			small(260, 338, "Woche " + v.week + " nach Befruchtung ≈ " + (v.week + 2) + ". Schwangerschaftswoche"),
	);
}

export function pregnancyRisksDrawing(v: LabValues): string {
	const r = PREGNANCY_RISKS[v.b];
	const bad = r.risk === "hoch" || r.risk === "möglich";
	return frame(
		r.name + (r.risk ? ": Gefahr " + r.risk + "." : "."),
		optionList(16, 30, 282, PREGNANCY_RISKS.map((x) => x.name), v.b, (i) => (i === 0 ? "" : PREGNANCY_RISKS[i].risk === "keins" ? "ok" : "bad"), 40, 36) +
			circle(400, 150, 82, "ch-uterus") +
			path("M330 110 Q340 70 380 72", "ch-placenta") +
			circle(410, 160, 34, "ch-embryo") +
			path("M380 76 Q390 120 396 132", "ch-cord") +
			small(334, 64, "Plazenta", "start") +
			(v.b ? arrow(300, 60, 350, 92, bad ? "ch-risk-arrow" : "ch-safe-arrow", 3) : "") +
			(v.b ? noteBox(280, 252, 230, bad ? "gelangt über die Plazenta zum Kind" : "schützt Mutter und Kind", bad ? "ph-bad" : "ph-ok", 32) : small(400, 270, "Wähle ein Verhalten.")),
	);
}

export function contraceptionDrawing(v: LabValues): string {
	const rows = CONTRACEPTION.slice(1);
	const mark = (ok: boolean) => (ok ? "✓" : "✗");
	return frame(
		CONTRACEPTION[v.m].name + (v.m ? ": " + CONTRACEPTION[v.m].pregnancy + "." : "."),
		text(300, 50, "verhütet", "ph-station", "middle") +
			text(430, 50, "schützt vor Infektionen", "ph-station", "middle") +
			rows
				.map((c, i) => {
					const y = 66 + i * 52;
					const active = i + 1 === v.m;
					const preg = c.pregnancy !== "kein Schutz";
					return (
						rect(16, y, 488, 44, active ? "ph-ok" : "ph-panel", 'rx="10"') +
						text(30, y + 27, c.name, active ? "ch-option active" : "ch-option") +
						text(300, y + 29, mark(preg), preg ? "ph-good" : "ph-warn", "middle") +
						text(430, y + 29, mark(c.sti), c.sti ? "ph-good" : "ph-warn", "middle")
					);
				})
				.join("") +
			(v.m ? lines(260, 296, wrap(CONTRACEPTION[v.m].note, 70), "ph-small", "middle") : small(260, 300, "Wähle eine Methode.")),
	);
}

export function stiDrawing(v: LabValues): string {
	const s = STIS[v.i];
	return frame(
		s.name + (v.i ? ": Erreger " + s.agent + "." : "."),
		optionList(16, 40, 220, STIS.map((x) => x.name), v.i, () => "", 40, 30) +
			(v.i
				? (s.agent === "Virus" ? virus(380, 100, 24) : bacterium(374, 100, 60, 26)) +
					label(380, 160, s.agent) +
					badge(270, 190, 240, s.vaccine ? "Impfung möglich" : "keine Impfung", s.vaccine ? "ph-ok" : "ph-panel") +
					badge(270, 232, 240, s.curable ? "mit Antibiotika heilbar" : "nicht heilbar", s.curable ? "ph-ok" : "ph-bad") +
					small(390, 290, "Schutz: " + clip(s.protect, 32))
				: small(390, 160, "Wähle eine Infektion.")),
	);
}
