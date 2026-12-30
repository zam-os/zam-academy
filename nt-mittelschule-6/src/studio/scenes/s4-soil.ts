// LB 2.3 — Stoffkreislauf, Boden (Waldnetz, Fotosynthese, Bodenleben, Bodenschutz).
import {
	AMBER,
	AMBER_SOFT,
	BLUE,
	BLUE_SOFT,
	GREEN,
	GREEN_SOFT,
	INK,
	label,
	PAPER,
	RED,
	RED_SOFT,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, box, meadowBg, sun, tree } from "./props";

/** Lesson 19: Forest food web & matter cycle (producers, consumers, decomposers; energy does not cycle back). */
export const foodwebScene: Picture = {
	label:
		"Nahrungsnetz und Stoffkreislauf im Wald mit Erzeugern, Verbrauchern und Zersetzern",
	art: `${meadowBg("#a7d6ea", "#e8f6e5", "#9ad08a", "#6e9e56")}
	${box(40, 140, 168, 86, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
	${label(124, 183, "Erzeuger", GREEN_SOFT, GREEN)}
	${when(
		"1 2 3",
		`${box(296, 82, 200, 82, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(396, 123, "Raupe · Meise", AMBER_SOFT, AMBER)}
		${arrow(212, 166, 290, 134, INK, 7)}
		${box(576, 82, 184, 82, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${label(668, 123, "Sperber", RED_SOFT, RED)}
		${arrow(500, 123, 570, 123, INK, 7)}`,
	)}
	${when(
		"2 3",
		`${box(306, 246, 212, 82, "#efe2cf", 16, 'stroke="#78502c" stroke-width="5"')}
		${label(412, 287, "Zersetzer", "#efe2cf", "#613d1c")}
		${arrow(636, 168, 522, 256, "#613d1c", 7)}
		${arrow(300, 284, 152, 230, GREEN, 7)}`,
	)}
	${when("0", `${label(400, 44, "Start: grüne Pflanzen (Erzeuger)", GREEN_SOFT, GREEN)}${label(400, 360, "Tippe auf Weiter für den Kreislauf!", PAPER, INK)}`)}
	${when("1", `${label(400, 360, "Pfeil → heißt: wird gefressen von", AMBER_SOFT, AMBER)}`)}
	${when("2", `${label(400, 44, "Zersetzer liefern Mineralstoffe zurück", "#efe2cf", "#613d1c")}${label(400, 360, "Reste → Boden → neue Pflanzen", PAPER, INK)}`)}
	${when("3", `${label(400, 44, "Stoffe kreisen · Energie nicht!", RED_SOFT, RED)}${label(400, 360, "Neue Lichtenergie kommt von der Sonne", PAPER, INK)}`)}`,
};

/** Lesson 20: Photosynthesis simplified word equation — Water + CO2 (+ light & chlorophyll) -> glucose + O2. */
export const photosynthesisScene: Picture = {
	label:
		"Vereinfachte Fotosynthese am grünen Blatt: Wasser und Kohlenstoffdioxid werden mit Licht zu Traubenzucker und Sauerstoff",
	art: `${meadowBg("#9bd0ea", "#edf8ec", "#9ad08a", "#78583c")}
	${sun(112, 74, 34)}
	<path d="M350 326V214" stroke="#2d6e35" stroke-width="14" stroke-linecap="round"/>
	<path d="M350 326L302 368M350 326L354 374M350 326L398 366" stroke="#6c4b2c" stroke-width="8" stroke-linecap="round"/>
	<path d="M350 230C276 226 248 156 300 112 350 72 456 96 484 156 468 220 404 234 350 230Z" fill="#3e9a4c" stroke="#1e5727" stroke-width="6" stroke-linejoin="round"/>
	<path d="M350 226L448 148" stroke="#1e5727" stroke-width="5" stroke-linecap="round"/>
	${when("0", `${label(400, 48, "Grünes Blatt mit Blattgrün", GREEN_SOFT, GREEN)}${label(400, 358, "Pflanzen sind Produzenten!", PAPER, INK)}`)}
	${when("1", `${arrow(174, 294, 304, 294, BLUE, 8)}${arrow(174, 174, 276, 174, TEAL, 8)}${label(144, 248, "Wasser", BLUE_SOFT, BLUE)}${label(156, 148, "CO₂ (Luft)", TEAL_SOFT, TEAL)}${label(590, 358, "Ausgangsstoffe", BLUE_SOFT, BLUE)}`)}
	${when("2", `${arrow(156, 98, 286, 134, "#e6a418", 10)}${label(558, 86, "Licht = Energie", AMBER_SOFT, AMBER)}${label(558, 170, "Kein Stoff!", RED_SOFT, RED)}${label(558, 358, "Blattgrün fängt Licht ein", PAPER, INK)}`)}
	${when("3", `${arrow(488, 144, 574, 114, GREEN, 8)}${arrow(488, 194, 574, 218, BLUE, 8)}${label(638, 96, "Traubenzucker", GREEN_SOFT, GREEN)}${label(638, 224, "Sauerstoff", BLUE_SOFT, BLUE)}${label(400, 358, "H₂O + CO₂ → Traubenzucker + O₂", GREEN_SOFT, GREEN)}`)}`,
};

/** Lesson 21: Soil organisms & decomposition — earthworm (0 legs), adult mite (8 legs), woodlouse (14 legs), fungi/bacteria. */
export const soilLifeScene: Picture = {
	label:
		"Bodenlebewesen im Laubstreu: Regenwurm ohne Beine, Milbe mit acht Beinen, Landassel mit vierzehn Beinen sowie Pilze und Bakterien",
	art: `<rect width="800" height="400" fill="#e8dfc8"/>
	<rect y="294" width="800" height="106" fill="#7a5333"/>
	${at(
		148,
		196,
		`<path d="M-74 16C-44-36-8-36 18 0S64 26 78-16" fill="none" stroke="#c96b5c" stroke-width="26" stroke-linecap="round"/>
		<path d="M-54-6L-44 18M-22-24L-14 0M10-12L18 12M42 4L50 24" stroke="#8c3b30" stroke-width="4"/>`,
	)}
	${at(
		404,
		196,
		`<ellipse rx="36" ry="28" fill="#8f5d32" stroke="${INK}" stroke-width="5"/>
		<path d="M-26-16L-64-44M-32-4L-70-12M-32 8L-70 20M-24 20L-58 48M26-16L64-44M32-4L70-12M32 8L70 20M24 20L58 48" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
	)}
	${at(
		656,
		196,
		`<ellipse rx="52" ry="30" fill="#6d7882" stroke="${INK}" stroke-width="5"/>
		<path d="M-30-24V24M-10-28V28M10-28V28M30-24V24" stroke="#3f4850" stroke-width="4"/>
		${[-34, -22, -10, 2, 14, 26, 38].map((x) => `<path d="M${x} 28L${x - 4} 50M${x}-28L${x - 4}-50" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join("")}`,
	)}
	${when("0", `${label(148, 52, "0 Beine", RED_SOFT, RED)}${label(404, 52, "8 Beine", AMBER_SOFT, AMBER)}${label(656, 52, "14 Beine", BLUE_SOFT, BLUE)}${label(400, 354, "Tippe ein Bodentier an!", PAPER, INK)}`)}
	${when("1", `<circle cx="148" cy="196" r="88" fill="none" stroke="${RED}" stroke-width="8"/>${label(400, 52, "Regenwurm: Ringelwurm, 0 Beine", RED_SOFT, RED)}${label(400, 354, "Zerkleinert & mischt Bodenreste", PAPER, INK)}`)}
	${when("2", `<circle cx="404" cy="196" r="88" fill="none" stroke="${AMBER}" stroke-width="8"/>${label(400, 52, "Milbe: Spinnentier, 8 Beine", AMBER_SOFT, AMBER)}${label(400, 354, "Kein Insekt (Insekten haben 6 Beine)", PAPER, INK)}`)}
	${when("3", `<circle cx="656" cy="196" r="88" fill="none" stroke="${BLUE}" stroke-width="8"/>${label(400, 52, "Landassel: Krebstier, 7 Beinpaare", BLUE_SOFT, BLUE)}${label(400, 354, "Pilze & Bakterien bauen weiter ab!", GREEN_SOFT, GREEN)}`)}`,
};

/** Lesson 22: Four-layer soil profile, water storage, limited filtration, sealing vs. plant cover. */
export const soilScene: Picture = {
	label:
		"Vier Bodenschichten: Streu, belebter Oberboden, verwitterter Unterboden und Gestein sowie Schutz vor Versiegelung",
	art: `<rect width="800" height="400" fill="#d9eef8"/>
	${when(
		"0 1 3",
		`${at(146, 128, tree("#438c44", 0.65))}
		<rect x="34" y="128" width="224" height="32" fill="#5e9649"/>
		<rect x="34" y="160" width="224" height="62" fill="#6d4728"/>
		<rect x="34" y="222" width="224" height="68" fill="#a87544"/>
		<rect x="34" y="290" width="224" height="64" fill="#7d8690"/>`,
	)}
	${when(
		"0",
		`${label(540, 134, "1. Streu", GREEN_SOFT, GREEN)}
		${label(540, 198, "2. Oberboden (belebt)", AMBER_SOFT, AMBER)}
		${label(540, 262, "3. Unterboden", "#f3e4d0", "#613d1c")}
		${label(540, 326, "4. Gestein", PAPER, INK)}
		${label(204, 52, "4 Bodenschichten", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"1",
		`${arrow(146, 74, 146, 276, BLUE, 9)}
		${label(540, 124, "Offene Poren & Wurzeln", GREEN_SOFT, GREEN)}
		${label(540, 214, "Speichert Regenwasser", BLUE_SOFT, BLUE)}
		${label(540, 304, "Schützt vor Austrocknung", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<rect x="34" y="144" width="224" height="36" fill="#4f5862" stroke="${INK}" stroke-width="5"/>
		<rect x="34" y="180" width="224" height="174" fill="#8b7355"/>
		${arrow(94, 82, 94, 136, BLUE, 8)}${arrow(104, 136, 246, 136, RED, 9)}
		${label(540, 124, "Versiegelt (Asphalt)", RED_SOFT, RED)}
		${label(540, 214, "Wasser fließt sofort ab!", RED_SOFT, RED)}
		${label(540, 304, "Kein Speicher · kaum Leben", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<circle cx="146" cy="248" r="10" fill="${RED}"/><circle cx="174" cy="274" r="9" fill="${RED}"/>
		${arrow(146, 82, 146, 232, BLUE, 8)}
		${label(540, 124, "Filterwirkung begrenzt!", RED_SOFT, RED)}
		${label(540, 214, "Schadstoffe & Keime", AMBER_SOFT, AMBER)}
		${label(540, 304, "Gefiltert ≠ Trinkwasser!", RED_SOFT, RED)}`,
	)}`,
};
