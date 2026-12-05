import { fmt } from "../exercises/format";
import type { LabValues } from "../model/types";
import {
	ALKANE_NAMES,
	ALKANOL_NAMES,
	ALKENE_NAMES,
	BOND_LEFT,
	BOND_RIGHT,
	EN,
	ELEMENTS,
	METALS,
	METAL_SAMPLES,
	METAL_TESTS,
	NONMETALS,
	POLYMER_TYPES,
	RECYCLING_ITEMS,
	RECYCLING_ROUTES,
	alkaneFormula,
	alkanolFormula,
	alkeneFormula,
	bondType,
	isRuleException,
	boiling,
	chargeText,
	crack,
	deltaEN,
	element,
	elementKind,
	fatRemoved,
	groupLabel,
	groupNumber,
	metalTest,
	period,
	ratio,
	recyclingRating,
	SEMIMETALS,
	saltFormula,
	saltName,
	waterReleased,
} from "./chemistry";
import { frame, small, title } from "./draw";
import { badge, lines, noteBox, optionList } from "./draw-cards";
import { arrow, circle, line, path, polar, rect, text } from "./svg";

/**
 * Drawings of Lernbereich 4.1 (Periodensystem und chemische Bindungen) and
 * 4.2 (Chemie des Kohlenstoffs). Each drawing is a pure function of the lab
 * values; colours come from the ph-*, ch-* and nt-* classes in styles.css,
 * and every colour that carries meaning is named in text as well.
 */

function atom(x: number, y: number, symbol: string, r = 11): string {
	return circle(x, y, r, `ch-atom ch-atom-${symbol}`) + text(x, y + 4, symbol, symbol === "C" ? "ch-atom-text light" : "ch-atom-text", "middle");
}

function faded(content: string): string {
	return `<g opacity="0.3">${content}</g>`;
}

/** `count` electrons spread evenly on a circle of radius r. */
function electrons(cx: number, cy: number, r: number, count: number, cls: string, start = 90): string {
	let out = "";
	for (let i = 0; i < count; i++) {
		const p = polar(cx, cy, r, start + (360 * i) / Math.max(1, count));
		out += circle(p.x, p.y, count > 10 ? 3 : 4.2, cls);
	}
	return out;
}

/** A water molecule: O in the centre, the two H atoms pointing towards `angle` (degrees). */
function water(x: number, y: number, angle: number, k = 1): string {
	const h1 = polar(x, y, 15 * k, angle + 52);
	const h2 = polar(x, y, 15 * k, angle - 52);
	return (
		line(x, y, h1.x, h1.y, "ch-stick thin") +
		line(x, y, h2.x, h2.y, "ch-stick thin") +
		circle(h1.x, h1.y, 5 * k, "ch-atom ch-atom-H") +
		circle(h2.x, h2.y, 5 * k, "ch-atom ch-atom-H") +
		circle(x, y, 8 * k, "ch-atom ch-atom-O")
	);
}

// ─── 4.1 Periodensystem ─────────────────────────────────────────────────────

/** Column 1 to 18 and row 1 to 4 of an element in the short table. */
function cellOf(z: number): { col: number; row: number } {
	return { col: groupNumber(z), row: period(z) };
}

export function periodicDrawing(v: LabValues): string {
	const e = element(v.z);
	const size = 26;
	const x0 = 26;
	const y0 = 34;
	let table = "";
	for (const el of ELEMENTS) {
		const { col, row } = cellOf(el.z);
		const x = x0 + (col - 1) * size;
		const y = y0 + (row - 1) * size;
		const cls = el.z === v.z ? "ch-pse-cell sel" : el.metal ? "ch-pse-cell metal" : SEMIMETALS.has(el.symbol) ? "ch-pse-cell semi" : "ch-pse-cell";
		table += rect(x, y, size - 2, size - 2, cls, 'rx="3"') + text(x + (size - 2) / 2, y + 16, el.symbol, el.z === v.z ? "ch-pse-text sel" : "ch-pse-text", "middle");
	}
	table += small(x0, y0 + 4 * size + 14, "grau: Metalle · gestrichelt: Halbmetalle · weiß: Nichtmetalle", "start");
	table += small(x0, y0 + 4 * size + 30, "Spalten 3 bis 12: Nebengruppen", "start");
	const cx = 130;
	const cy = 250;
	let shells = circle(cx, cy, 14, "ch-nucleus") + text(cx, cy + 4, `${v.z} p⁺`, "ch-nucleus-small", "middle");
	e.shells.forEach((count, i) => {
		const r = 26 + i * 18;
		const outer = i === e.shells.length - 1;
		shells += circle(cx, cy, r, outer ? "ch-shell outer" : "ch-shell") + electrons(cx, cy, r, count, outer ? "ch-electron outer" : "ch-electron", 90 + i * 11);
	});
	return frame(
		`${e.name} (${e.symbol}), Ordnungszahl ${v.z}: ${e.shells.join(", ")} Elektronen auf ${period(v.z)} Schalen, ${groupLabel(v.z)}, ${elementKind(e)}.`,
		title(260, 22, "Periodensystem (Ausschnitt) und Schalenmodell") +
			table +
			shells +
			text(270, 206, `${e.symbol}`, "ch-formula-big", "start") +
			text(278 + 27 * e.symbol.length, 206, e.name, "ph-label", "start") +
			lines(270, 228, [`Ordnungszahl ${v.z}`, `${v.z} ${v.z === 1 ? "Proton" : "Protonen"}, ${v.z} ${v.z === 1 ? "Elektron" : "Elektronen"}`, `${period(v.z)}. Periode: ${period(v.z)} ${period(v.z) === 1 ? "Schale" : "Schalen"}`, groupLabel(v.z), `Elektronen pro Schale: ${e.shells.join(" · ")}`], "ph-small", "start", 18) +
			small(270, 332, "farbig umrandet: Außenschale", "start"),
	);
}

// ─── Ionenbindung ───────────────────────────────────────────────────────────

export function ionicDrawing(v: LabValues): string {
	const metal = METALS[v.m];
	const non = NONMETALS[v.n];
	const [m, n] = ratio(metal, non);
	const missing = non.charge;
	const own = 8 - missing;
	let atoms =
		circle(110, 108, 18, "ch-cation") +
		text(110, 113, metal.symbol, "ch-ion-text", "middle") +
		circle(110, 108, 44, "ch-shell outer") +
		electrons(110, 108, 44, metal.charge, "ch-electron moved", 0) +
		circle(400, 108, 18, "ch-anion") +
		text(400, 113, non.symbol, "ch-ion-text", "middle") +
		circle(400, 108, 44, "ch-shell outer");
	for (let i = 0; i < 8; i++) {
		const p = polar(400, 108, 44, 180 - 22.5 + (360 * i) / 8);
		atoms += i < missing ? circle(p.x, p.y, 4.2, "ch-electron ghost") : circle(p.x, p.y, 4.2, "ch-electron outer");
	}
	atoms += path("M160 92 Q255 40 350 92", "ch-transfer") + arrow(340, 86, 352, 94, "ch-e-arrow", 2);
	atoms += small(255, 46, `${metal.charge} Außenelektron${metal.charge > 1 ? "en" : ""} je Metallatom`);
	atoms +=
		small(110, 166, `${metal.name}: ${metal.charge} Außen-`) +
		small(110, 182, `elektron${metal.charge > 1 ? "en" : ""} (orange)`) +
		small(400, 166, `${non.name}: ${own} Außen-`) +
		small(400, 182, `elektronen, ${missing} Lücke${missing > 1 ? "n" : ""}`);
	const total = m + n;
	const gap = 64;
	const start = 260 - ((total - 1) * gap) / 2;
	let ions = "";
	for (let i = 0; i < total; i++) {
		const x = start + i * gap;
		const isMetal = i < m;
		const cls = isMetal ? "ch-cation" : "ch-anion";
		const label = isMetal ? metal.symbol + chargeText(metal.charge) : non.symbol + chargeText(-non.charge);
		ions += circle(x, 230, isMetal ? 20 : 26, cls) + text(x, 235, label, "ch-ion-text", "middle");
	}
	return frame(
		`${saltName(metal, non)}, ${saltFormula(metal, non)}: ${m} ${metal.symbol}-Ion${m > 1 ? "en" : ""} und ${n} ${non.symbol}-Ion${n > 1 ? "en" : ""}; ${m * metal.charge} Elektronen wechseln.`,
		title(260, 22, "Elektronenübergang") +
			atoms +
			small(260, 200, `eine Formeleinheit: ${m} : ${n}`) +
			ions +
			text(260, 300, saltFormula(metal, non), "ch-formula", "middle") +
			small(260, 324, `${saltName(metal, non)} · Ladungen: ${m} · (${metal.charge}+) und ${n} · (${non.charge}−) ergeben zusammen 0`),
	);
}

// ─── Metallbindung ──────────────────────────────────────────────────────────

export function metalBondDrawing(v: LabValues): string {
	const sample = METAL_SAMPLES[v.s];
	const salt = v.s === 3;
	const test = metalTest(v.s, v.t);
	const cols = 6;
	const rows = 3;
	const gap = 46;
	const x0 = 90;
	const y0 = 74;
	let grid = rect(x0 - 34, y0 - 30, cols * gap + 22, rows * gap + 14, salt ? "ph-panel" : "ch-egas", 'rx="10"');
	for (let r = 0; r < rows; r++) {
		const shift = v.t === 2 && r === 1 ? (salt ? gap : gap / 2) : 0;
		for (let c = 0; c < cols; c++) {
			const x = x0 + c * gap + shift;
			const y = y0 + r * gap;
			if (salt) {
				const plus = (r + c) % 2 === 0;
				grid += circle(x, y, plus ? 14 : 18, plus ? "ch-cation" : "ch-anion") + text(x, y + 4, plus ? "Na⁺" : "Cl⁻", "ch-ion-text", "middle");
			} else {
				grid += circle(x, y, 16, "ch-cation") + text(x, y + 4, sample.core, "ch-ion-text", "middle");
			}
		}
	}
	if (!salt) {
		const count = cols * rows * sample.electrons;
		for (let i = 0; i < count; i++) {
			const ex = x0 - 26 + ((i * 53) % (cols * gap + 6));
			const ey = y0 - 22 + ((i * 29) % (rows * gap - 2));
			grid += circle(ex, ey, 3, "ch-electron");
		}
	}
	let effect = "";
	if (v.t === 1) {
		effect = salt
			? small(225, 216, "Lampe aus: keine beweglichen Ladungsträger")
			: arrow(110, 216, 340, 216, "ph-arrow", 2.5) + small(225, 234, "Elektronen wandern zum Pluspol");
	} else if (v.t === 2) {
		effect = salt
			? path("M70 140 L120 160 L100 180", "ch-crack") + small(225, 216, "gleich geladene Ionen stehen nebeneinander: Abstoßung")
			: arrow(110, 216, 200, 216, "ph-arrow", 2.5) + small(225, 234, "die mittlere Schicht gleitet weiter");
	} else if (v.t === 3) {
		effect = path("M40 230 q-10 -20 6 -36 q2 14 10 16 q4 -10 0 -20 q18 18 2 40 Z", "ph-fire") + small(225, 216, salt ? "Wärme wird kaum weitergegeben" : "Elektronen geben Bewegungsenergie weiter");
	}
	return frame(
		`${sample.name}, Test: ${METAL_TESTS[v.t]}. ${test.result}`,
		title(225, 24, salt ? "Ionengitter (Vergleich)" : "Atomrümpfe im Elektronengas") +
			grid +
			effect +
			(salt ? "" : small(225, 254, `blaue Punkte: frei bewegliche Elektronen (${sample.electrons} pro Atom)`)) +
			optionList(392, 44, 116, ["Strom", "Hammer", "Erhitzen"], v.t - 1, () => (test.good ? "ok" : "bad"), 34, 15) +
			noteBox(20, 266, 480, v.t ? `${test.result} ${test.why}` : "Wähle einen Test.", v.t ? (test.good ? "ph-ok" : "ph-bad") : "ph-panel", 68),
	);
}

// ─── Elektronenpaarbindung und Elektronegativität ───────────────────────────

export function enDrawing(v: LabValues): string {
	const a = BOND_LEFT[v.a];
	const b = BOND_RIGHT[v.b];
	const type = bondType(a, b);
	const d = deltaEN(a, b);
	const ea = EN[a];
	const eb = EN[b];
	const shift = type === "Ionenbindung" ? 0 : Math.max(-1, Math.min(1, (eb - ea) / 1.7));
	const pairX = 260 + shift * 40;
	let bond = "";
	if (type === "Ionenbindung") {
		const plusLeft = ea < eb;
		bond =
			circle(170, 110, 26, plusLeft ? "ch-cation" : "ch-anion") +
			text(170, 115, a + (plusLeft ? "⁺" : "⁻"), "ch-ion-text", "middle") +
			circle(350, 110, 30, plusLeft ? "ch-anion" : "ch-cation") +
			text(350, 115, b + (plusLeft ? "⁻" : "⁺"), "ch-ion-text", "middle") +
			small(260, 168, isRuleException(a, b) ? `Ausnahme: trotz ΔEN = ${fmt(d, 1)} ein Salz aus Na⁺ und H⁻` : "Das Elektron wechselt ganz zum Partner: Ionen");
	} else {
		bond =
			circle(200, 110, 34, "ch-orbital") +
			circle(320, 110, 34, "ch-orbital") +
			atom(200, 110, a, 18) +
			atom(320, 110, b, 18) +
			circle(pairX, 102, 4.5, "ch-electron outer") +
			circle(pairX, 118, 4.5, "ch-electron outer") +
			(type === "polare Elektronenpaarbindung"
				? text(200, 64, ea < eb ? "δ+" : "δ−", "ph-label", "middle") + text(320, 64, ea < eb ? "δ−" : "δ+", "ph-label", "middle")
				: "") +
			small(260, 168, type === "unpolare Elektronenpaarbindung" ? "Das Elektronenpaar liegt in der Mitte." : `Das Elektronenpaar ist zum ${ea < eb ? b : a}-Atom verschoben.`);
	}
	const X = (en: number) => 40 + (en / 4) * 440;
	const scale =
		rect(X(0), 214, X(4) - X(0), 14, "ph-ghost-bar", 'rx="4"') +
		[0, 1, 2, 3, 4].map((t) => line(X(t), 228, X(t), 234, "ph-axis") + small(X(t), 248, String(t))).join("") +
		line(X(ea), 204, X(ea), 238, "ch-en-mark") +
		line(X(eb), 204, X(eb), 238, "ch-en-mark") +
		(a === b
			? text(X(ea), 200, `${a} ${fmt(ea, 1)}`, "ph-small", "middle")
			: text(X(ea) + (ea <= eb ? -4 : 4), 200, `${a} ${fmt(ea, 1)}`, "ph-small", ea <= eb ? "end" : "start") +
				text(X(eb) + (ea <= eb ? 4 : -4), 200, `${b} ${fmt(eb, 1)}`, "ph-small", ea <= eb ? "start" : "end"));
	const zones: Array<[string, boolean]> = [
		// The badges show the rule of thumb, so they follow ΔEN, also for the exception NaH.
		["unter 0,5: unpolar", d < 0.5],
		["0,5 bis 1,7: polar", d >= 0.5 && d <= 1.7],
		["über 1,7: Ionen", d > 1.7],
	];
	return frame(
		`${a}–${b}: EN ${fmt(ea, 1)} und ${fmt(eb, 1)}, ΔEN = ${fmt(d, 1)}: ${type}.`,
		title(260, 24, `${a}–${b}`) +
			bond +
			small(260, 186, "Elektronegativität (Pauling-Skala)") +
			scale +
			small(20, 264, "ΔEN (Faustregel):", "start") +
			zones.map(([label, on], i) => badge(20 + i * 164, 272, 152, label, on ? "ph-ok" : "ph-panel", 28)).join("") +
			text(260, 324, `ΔEN = ${fmt(d, 1)}`, "ph-label", "middle"),
	);
}

// ─── Wasser ─────────────────────────────────────────────────────────────────

export function waterDipoleDrawing(v: LabValues): string {
	let scene = "";
	let caption = "Wassermolekül: gewinkelt, O-Atom δ−, H-Atome δ+";
	if (v.e === 0) {
		scene =
			water(260, 170, 270, 4) +
			text(260, 128, "δ−", "ph-label", "middle") +
			text(213, 248, "δ+", "ph-label", "middle") +
			text(307, 248, "δ+", "ph-label", "middle") +
			small(260, 290, "Sauerstoff zieht das Elektronenpaar stärker an (EN 3,4 gegen 2,2).");
	} else if (v.e === 1 || v.e === 2) {
		const bend = v.e === 1;
		const negativeRod = v.rod === 0;
		scene =
			rect(150, 50, 60, 22, "ph-metal", 'rx="4"') +
			small(180, 42, v.e === 1 ? "Bürette mit Wasser" : "Bürette mit Heptan") +
			path(bend ? "M180 72 Q186 180 250 300" : "M180 72 L180 300", v.e === 1 ? "ch-stream" : "ch-stream oil") +
			rect(300, 150, 150, 18, negativeRod ? "ch-rod-minus" : "ch-rod-plus", 'rx="9"') +
			text(375, 190, negativeRod ? "Stab negativ geladen (−)" : "Stab positiv geladen (+)", "ph-small", "middle");
		if (bend) {
			for (let i = 0; i < 3; i++) scene += water(222 + i * 4, 140 + i * 40, negativeRod ? 0 : 180, 1.2);
			caption = negativeRod ? "Die Moleküle drehen die δ+-Seite (H) zum Stab." : "Die Moleküle drehen die δ−-Seite (O) zum Stab.";
		} else caption = "Heptan ist unpolar: Der Strahl bleibt gerade.";
	} else if (v.e === 3) {
		scene = circle(170, 170, 22, "ch-cation") + text(170, 175, "Na⁺", "ch-ion-text", "middle") + circle(350, 170, 28, "ch-anion") + text(350, 175, "Cl⁻", "ch-ion-text", "middle");
		for (let i = 0; i < 6; i++) {
			const a = i * 60;
			const p = polar(170, 170, 50, a);
			scene += water(p.x, p.y, a + 180, 1.2);
			const q = polar(350, 170, 58, a);
			scene += water(q.x, q.y, a, 1.2);
		}
		caption = "Hydratation: O (δ−) zum Na⁺, H (δ+) zum Cl⁻";
	} else {
		const pts: Array<[number, number, number]> = [[200, 140, 300], [290, 120, 230], [250, 210, 40], [340, 200, 150]];
		scene = pts.map(([x, y, a]) => water(x, y, a, 1.6)).join("") + line(220, 148, 270, 124, "ch-hbridge") + line(262, 194, 282, 136, "ch-hbridge") + line(270, 210, 324, 202, "ch-hbridge");
		scene += rect(60, 300 - 100 * 0.9, 50, 100 * 0.9, "ch-bar-water") + small(85, 320, "Wasser 100 °C") + rect(420, 300 - 30, 50, 30, "ch-bar-methane") + small(445, 320, "Methan −162 °C");
		caption = "gestrichelt: Wasserstoffbrücken zwischen δ+ (H) und δ− (O)";
	}
	return frame(`Versuch: ${["Wassermolekül", "Wasserstrahl am geladenen Stab", "Heptanstrahl am geladenen Stab", "Kochsalz löst sich", "Siedetemperaturen"][v.e]}. ${caption}`, title(260, 24, "Wasser als Dipol") + scene + small(260, v.e === 4 ? 70 : 336, caption));
}

// ─── 4.2 Cracken ────────────────────────────────────────────────────────────

/** A carbon skeleton of n atoms from (x, y) with `gap`; a double bond between atoms 1 and 2 when `alkene`. */
function skeleton(n: number, x: number, y: number, gap: number, alkene = false): string {
	let bonds = "";
	let atoms = "";
	for (let i = 0; i < n; i++) {
		const cx = x + i * gap;
		if (i < n - 1) {
			if (alkene && i === 0) bonds += line(cx, y - 4, cx + gap, y - 4, "ch-stick") + line(cx, y + 4, cx + gap, y + 4, "ch-stick");
			else bonds += line(cx, y, cx + gap, y, "ch-stick");
		}
		atoms += atom(cx, y, "C", 10);
	}
	return bonds + atoms;
}

export function crackingDrawing(v: LabValues): string {
	const c = crack(v.n, v.k);
	const gap = 27;
	const x0 = 260 - ((v.n - 1) * gap) / 2;
	const cut = x0 + (v.k - 0.5) * gap;
	const top = skeleton(v.n, x0, 80, gap) + (c.valid ? line(cut, 60, cut, 100, "ch-cut") : "");
	const products = c.valid
		? text(40, 176, `Alkan: ${ALKANE_NAMES[c.alkane - 1]} ${alkaneFormula(c.alkane)}`, "ph-label", "start") +
			skeleton(c.alkane, 50, 200, gap) +
			text(40, 238, `Alken: ${ALKENE_NAMES[c.alkene - 2]} ${alkeneFormula(c.alkene)}`, "ph-label", "start") +
			skeleton(c.alkene, 50, 262, gap, true) +
			small(40, 298, "Doppelbindung C=C: das Alken entfärbt Bromwasser", "start")
		: noteBox(40, 180, 440, "Ein Alken braucht mindestens zwei C-Atome. Verschiebe die Bruchstelle.", "ph-bad", 62);
	return frame(
		c.valid
			? `${ALKANE_NAMES[v.n - 1]} ${alkaneFormula(v.n)} wird gespalten in ${ALKANE_NAMES[c.alkane - 1]} ${alkaneFormula(c.alkane)} und ${ALKENE_NAMES[c.alkene - 2]} ${alkeneFormula(c.alkene)}.`
			: `${ALKANE_NAMES[v.n - 1]}: Bruchstelle zu weit rechts, kein Alken möglich.`,
		title(260, 26, `${ALKANE_NAMES[v.n - 1]} ${alkaneFormula(v.n)}`) +
			small(260, 46, "Kohlenstoffgerüst; Wasserstoffatome nicht gezeichnet") +
			top +
			arrow(260, 104, 260, 156, "ph-arrow", 2.5) +
			small(272, 140, "Hitze, Katalysator", "start") +
			products +
			small(260, 326, c.valid ? `${alkaneFormula(v.n)} → ${alkaneFormula(c.alkane)} + ${alkeneFormula(c.alkene)}` : ""),
	);
}

// ─── Molekülbau und Eigenschaften ───────────────────────────────────────────

export function structureDrawing(v: LabValues): string {
	const Y = (t: number) => 250 - ((t + 170) / 410) * 190;
	const X = (n: number) => 70 + (n - 1) * 43;
	let bars = "";
	for (let n = 1; n <= 10; n++) {
		const ya = Y(boiling(0, n));
		const yo = Y(boiling(1, n));
		const y0 = Y(0);
		bars += rect(X(n), Math.min(ya, y0), 17, Math.abs(y0 - ya), "ch-bar-alkane") + rect(X(n) + 18, Math.min(yo, y0), 17, Math.abs(y0 - yo), "ch-bar-alkanol") + small(X(n) + 17, 268, String(n));
	}
	const selX = X(v.n) + (v.f === 0 ? 0 : 18);
	const selY = Y(boiling(v.f, v.n));
	const name = v.f === 0 ? ALKANE_NAMES[v.n - 1] : ALKANOL_NAMES[v.n - 1];
	const formula = v.f === 0 ? alkaneFormula(v.n) : alkanolFormula(v.n);
	return frame(
		`${name}, ${formula}: siedet bei ${fmt(boiling(v.f, v.n), 0)} °C.`,
		title(260, 22, "Siedetemperaturen unverzweigter Alkane und Alkanole") +
			line(60, Y(0), 500, Y(0), "ph-axis") +
			line(60, Y(20), 500, Y(20), "ch-level dashed") +
			text(56, Y(20) + 4, "20 °C", "ph-small", "end") +
			text(56, Y(200) + 4, "200 °C", "ph-small", "end") +
			text(56, Y(-150) + 4, "−150 °C", "ph-small", "end") +
			line(60, Y(200), 64, Y(200), "ph-axis") +
			line(60, Y(-150), 64, Y(-150), "ph-axis") +
			bars +
			rect(selX - 3, Math.min(selY, Y(0)) - 3, 23, Math.abs(Y(0) - selY) + 6, "ch-select") +
			small(285, 286, "Zahl der C-Atome") +
			rect(70, 298, 14, 14, "ch-bar-alkane") +
			small(90, 309, "Alkane (unpolar)", "start") +
			rect(230, 298, 14, 14, "ch-bar-alkanol") +
			small(250, 309, "Alkanole (mit OH-Gruppe)", "start") +
			text(260, 334, `${name} ${formula}: ${fmt(boiling(v.f, v.n), 0)} °C`, "ph-label", "middle"),
	);
}

// ─── Kunststoffe ────────────────────────────────────────────────────────────

/** The text inside a building block: the repeating unit, or S/A/N for acid, alcohol and amine blocks. */
function monoLabel(type: number, i: number): string {
	if (type === 0) return "CH₂CH₂";
	if (type === 1) return "CH₂CH";
	if (i % 2 === 0) return "S";
	return type === 2 ? "A" : "N";
}

function legend(type: number): string {
	if (type === 0) return "Baustein –CH₂–CH₂–";
	if (type === 1) return "Baustein –CH₂–CH(CH₃)–";
	return type === 2 ? "S: Säure-, A: Alkohol-Baustein" : "S: Säure-, N: Amin-Baustein";
}

export function polymerDrawing(v: LabValues): string {
	const t = POLYMER_TYPES[v.p];
	const poly = t.reaction === "Polymerisation";
	const w = 44;
	const x0 = 260 - (v.n * w) / 2;
	let chain = "";
	for (let i = 0; i < v.n; i++) {
		const x = x0 + i * w;
		const cls = poly ? (v.p === 0 ? "ch-mono-a" : "ch-mono-b") : i % 2 === 0 ? "ch-mono-a" : "ch-mono-b";
		chain += rect(x + 3, 120, w - 6, 30, cls, 'rx="8"') + text(x + w / 2, 139, monoLabel(v.p, i), "ch-mono-text", "middle");
		if (poly && v.p === 1) chain += line(x + w / 2, 150, x + w / 2, 166, "ch-stick thin") + small(x + w / 2, 180, "CH₃");
		if (i < v.n - 1) chain += line(x + w - 3, 135, x + w + 3, 135, "ch-stick");
		if (!poly && i < v.n - 1) chain += water(x + w, 88, 270, 0.9);
	}
	let tray = "";
	for (let i = v.n; i < 10; i++) {
		const x = 40 + (i - v.n) * 46;
		tray += poly
			? faded(rect(x, 240, 36, 26, v.p === 0 ? "ch-mono-a" : "ch-mono-b", 'rx="8"')) + text(x + 18, 257, "C=C", "ch-mono-text", "middle")
			: faded(rect(x, 240, 36, 26, i % 2 === 0 ? "ch-mono-a" : "ch-mono-b", 'rx="8"')) + text(x + 18, 257, monoLabel(v.p, i), "ch-mono-text", "middle");
	}
	const released = waterReleased(v.p, v.n);
	return frame(
		`${t.reaction}: ${v.n} Bausteine (${t.monomer}) zu ${t.polymer}; ${released} Wassermoleküle frei.`,
		title(260, 24, `${t.reaction}: ${t.polymer}`) +
			small(260, 52, poly ? "Die C=C‑Doppelbindungen öffnen sich; kein Nebenprodukt." : "An jeder Verknüpfung wird ein Wassermolekül abgespalten (oben).") +
			chain +
			small(260, 212, `Kette aus ${v.n} Baustein${v.n > 1 ? "en" : ""}${poly ? "" : `, ${released} H₂O`} · ${legend(v.p)}`) +
			small(40, 232, v.n < 10 ? "noch freie Monomere:" : "alle Monomere verknüpft", "start") +
			tray +
			noteBox(20, 284, 480, `Monomer: ${t.monomer} · Verwendung: ${t.product}`, "ph-panel", 68),
	);
}

export function recyclingDrawing(v: LabValues): string {
	const r = recyclingRating(v.item, v.way);
	const verdict = r.rating < 0 ? "" : ["schlecht", "möglich", "gut"][r.rating];
	const cls = r.rating === 2 ? "ph-ok" : r.rating === 0 ? "ph-bad" : "ph-panel";
	let stars = "";
	for (let i = 0; i < 3; i++) stars += rect(388 + i * 34, 210, 28, 14, r.rating >= i ? "ch-progress" : "ph-ghost-bar", 'rx="4"');
	return frame(
		r.rating < 0 ? "Gegenstand und Verwertungsweg wählen." : `${RECYCLING_ITEMS[v.item]}, ${RECYCLING_ROUTES[v.way]}: ${verdict}. ${r.note}`,
		title(260, 22, "Wohin mit dem Kunststoff?") +
			small(20, 48, "Gegenstand", "start") +
			optionList(20, 56, 230, RECYCLING_ITEMS.slice(1), v.item - 1, () => (r.rating === 2 ? "ok" : r.rating === 0 ? "bad" : ""), 34, 30) +
			small(270, 48, "Verwertungsweg", "start") +
			optionList(270, 56, 230, ["werkstofflich (einschmelzen)", "rohstofflich (zu Öl und Gas)", "energetisch (verbrennen)"], v.way - 1, () => (r.rating === 2 ? "ok" : r.rating === 0 ? "bad" : ""), 34, 30) +
			path("M90 200 a40 40 0 1 1 40 40", "ch-arc-arrow") +
			arrow(140, 236, 128, 240, "ph-arrow", 2) +
			small(100, 254, "Kreislauf schließen") +
			small(380, 198, "Bewertung", "start") +
			stars +
			(r.rating >= 0 ? text(492, 238, verdict, "ph-label", "end") : "") +
			noteBox(20, 270, 480, r.note, r.rating < 0 ? "ph-panel" : cls, 68),
	);
}

// ─── Waschmittel ────────────────────────────────────────────────────────────

/** A surfactant particle: hydrophilic head at (x, y), tail pointing towards `angle`. */
function tenside(x: number, y: number, angle: number): string {
	const end = polar(x, y, 24, angle);
	return line(x, y, end.x, end.y, "ch-tail") + circle(x, y, 5, "ch-head");
}

function micelle(cx: number, cy: number, withFat: boolean): string {
	let out = withFat ? circle(cx, cy, 20, "ch-fat") : "";
	for (let i = 0; i < 10; i++) {
		const a = i * 36;
		const p = polar(cx, cy, 34, a);
		out += tenside(p.x, p.y, a + 180);
	}
	return out;
}

export function surfactantDrawing(v: LabValues): string {
	const removed = fatRemoved(v.d);
	let scene = "";
	if (v.view === 0) {
		const left = 100 - removed;
		scene =
			`<ellipse cx="260" cy="210" rx="190" ry="70" class="ch-plate" />` +
			`<ellipse cx="260" cy="210" rx="140" ry="48" class="ch-plate inner" />` +
			(left > 0 ? `<ellipse cx="260" cy="210" rx="${(110 * left) / 100}" ry="${(36 * left) / 100}" class="ch-fat" />` : "") +
			Array.from({ length: v.d }, (_, i) => path(`M${150 + i * 44} 72 q-9 14 0 20 q9 -6 0 -20 Z`, "ch-detergent")).join("") +
			small(260, 116, v.d ? `${v.d} Tropfen Spülmittel` : "nur Wasser") +
			small(260, 304, left > 0 ? `gelb: Fett, noch ${left} %` : "Das Fett ist abgelöst.");
	} else {
		scene = rect(30, 60, 460, 230, "ph-water-box", 'rx="8"') + small(40, 54, "Luft", "start") + small(40, 304, "Wasser (blau), Fett (gelb) am Tellerboden", "start");
		const fatLeft = 100 - removed;
		if (fatLeft > 0) scene += `<ellipse cx="260" cy="276" rx="${(170 * fatLeft) / 100 + 10}" ry="13" class="ch-fat" />`;
		if (v.d >= 1) for (let i = 0; i < 6; i++) scene += tenside(70 + i * 60, 64, 90);
		if (v.d >= 1) for (let i = 0; i < Math.min(4, 2 + v.d); i++) if (fatLeft > 0) scene += tenside(200 + i * 40, 255, 270);
		const micelles = Math.min(v.d, 6) - 1;
		for (let i = 0; i < micelles; i++) scene += micelle(110 + i * 76, 170 - (i % 2) * 30, i < 3);
	}
	return frame(
		`${v.d} Tropfen Spülmittel: ${removed} % des Fetts abgelöst. Ansicht: ${v.view === 0 ? "Teller" : "Teilchenmodell"}.`,
		title(260, 24, v.view === 0 ? "Fettiger Teller" : "Tenside im Teilchenmodell") +
			scene +
			(v.view === 1 ? circle(46, 328, 5, "ch-head") + line(54, 328, 78, 328, "ch-tail") + small(84, 332, "Tensid: Kopf hydrophil (blau), Schwanz hydrophob (braun)", "start") : "") +
			rect(410, 12, 100, 12, "ph-ghost-bar", 'rx="4"') +
			rect(410, 12, removed, 12, "ch-progress", 'rx="4"') +
			small(460, 40, `${removed} % abgelöst`),
	);
}
