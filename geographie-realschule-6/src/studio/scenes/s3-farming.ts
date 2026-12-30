// LB 3 — Landwirtschaft und Nahrungsmittel: Standort, Bodenversuch, Einkauf, Meer & Fisch.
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
import { arrow, box, deskBg, outdoor, seaBg, sun } from "./props";

/** Lesson 10 (landwirtschaft-standort): Comparing North France wheat, Alpine foreland dairy, Southern Spain veg & Hallertau hops. */
export const farmingRegionsScene: Picture = {
	label:
		"Vergleich europäischer Agrarregionen: Nordfrankreich (Ackerbau), Alpenvorland (Grünland), Südspanien (Bewässerung) und Hallertau (Sonderkultur)",
	art: `${outdoor("#98d0ec", "#eff8f0", "#b2d692", "#84bc6e")}
	${when(
		"0",
		`<rect y="264" width="800" height="72" fill="#e6c868"/>
		<path d="M0 286H800M0 308H800" stroke="#c89f34" stroke-width="4"/>
		${label(248, 86, "Nordfrankreich: flach", AMBER_SOFT, AMBER)}
		${label(564, 174, "Ackerbau · Weizen", GREEN_SOFT, GREEN)}
		${label(400, 358, "Lössboden + Regen = Getreide", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<rect y="246" width="800" height="90" fill="#63aa54"/>
		${box(144, 214, 92, 56, "#fffdf6", 12, `stroke="${INK}" stroke-width="4"`)}
		<circle cx="176" cy="236" r="12" fill="#3a3f4a"/><circle cx="208" cy="248" r="10" fill="#3a3f4a"/>
		${label(524, 108, "Alpenvorland: Grünland", GREEN_SOFT, GREEN)}
		${label(524, 192, "Viehzucht · Milchkühe", BLUE_SOFT, BLUE)}
		${label(400, 358, "Viel Regen → Futter für Rinder", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${sun(686, 78, 34)}
		<rect y="256" width="800" height="80" fill="#d9c38c"/>
		<path d="M84 268C110 218 274 218 300 268Z" fill="#eef6fb" stroke="#6c8ca4" stroke-width="5"/>
		<path d="M126 286H260" stroke="${BLUE}" stroke-width="6" stroke-dasharray="10 8"/>
		${label(526, 152, "Südspanien: milde Winter", AMBER_SOFT, AMBER)}
		${label(526, 234, "Trocken → Bewässerung!", BLUE_SOFT, BLUE)}
		${label(400, 358, "Zeitpunkt des Regens zählt!", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`<g stroke="#7a5634" stroke-width="7"><path d="M136 310V114M236 310V114M336 310V114"/></g>
		<path d="M120 124H352" stroke="#5a4634" stroke-width="4"/>
		<g fill="#428a3e"><circle cx="136" cy="186" r="24"/><circle cx="236" cy="186" r="24"/><circle cx="336" cy="186" r="24"/></g>
		${label(564, 134, "Hallertau: Hopfen", GREEN_SOFT, GREEN)}
		${label(564, 220, "Sonderkultur · viel Pflege", AMBER_SOFT, AMBER)}
		${label(400, 358, "Klima, Boden & Hang zählen", PAPER, INK)}`,
	)}`,
};

/** Lesson 11 (boden-wasser): Controlled 2-tray soil erosion experiment (grass cover vs. bare soil). */
export const erosionTrayScene: Picture = {
	label:
		"Bodenversuch mit zwei gleich geneigten Schalen: Grasbewuchs (klarer Abfluss) gegen offenen Boden (trüber Bodenabtrag)",
	art: `${deskBg("#e8f3f7", "#b89364")}
	${when(
		"0",
		`<!-- Tray A: Grass cover -->
		<path d="M64 156L264 218L252 254L52 192Z" fill="#7d512a" stroke="#4d3118" stroke-width="4"/>
		<path d="M62 152L264 214" stroke="#368c44" stroke-width="14" stroke-linecap="round"/>
		<rect x="274" y="232" width="70" height="84" rx="6" fill="#e6f5fc" stroke="${BLUE}" stroke-width="4"/>
		<rect x="278" y="274" width="62" height="38" rx="3" fill="#8fd0f0"/>
		<!-- Tray B: Bare soil -->
		<path d="M440 156L640 218L628 254L428 192Z" fill="#8c5c30" stroke="#4d3118" stroke-width="4"/>
		<rect x="650" y="232" width="70" height="84" rx="6" fill="#f5ede4" stroke="${AMBER}" stroke-width="4"/>
		<rect x="654" y="250" width="62" height="62" rx="3" fill="#8a623c"/>
		${label(184, 72, "A: Grasbewuchs", GREEN_SOFT, GREEN)}
		${label(566, 72, "B: Offener Boden", AMBER_SOFT, AMBER)}
		${label(400, 358, "Gleiche Neigung & Wassermenge!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<path d="M64 156L264 218L252 254L52 192Z" fill="#7d512a" stroke="#4d3118" stroke-width="4"/>
		<path d="M62 152L264 214" stroke="#368c44" stroke-width="14" stroke-linecap="round"/>
		<rect x="274" y="232" width="70" height="84" rx="6" fill="#e6f5fc" stroke="${BLUE}" stroke-width="4"/>
		<rect x="278" y="274" width="62" height="38" rx="3" fill="#8fd0f0"/>
		${label(568, 124, "Grasdecke schützt!", GREEN_SOFT, GREEN)}
		${label(568, 206, "Wurzeln halten Boden fest", PAPER, INK)}
		${label(400, 358, "Wenig, klares Wasser im Becher", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"2",
		`<path d="M64 156L264 218L252 254L52 192Z" fill="#8c5c30" stroke="#4d3118" stroke-width="4"/>
		<rect x="274" y="232" width="70" height="84" rx="6" fill="#f5ede4" stroke="${AMBER}" stroke-width="4"/>
		<rect x="278" y="246" width="62" height="66" rx="3" fill="#7d5632"/>
		${label(568, 124, "Offener Boden: Erosion!", RED_SOFT, RED)}
		${label(568, 206, "Viel trübes Wasser + Erde", PAPER, INK)}
		${label(400, 358, "Schutz: Zwischenfrucht & quer", TEAL_SOFT, TEAL)}`,
	)}`,
};

/** Lesson 12 (lebensmittel): Regional/seasonal vs. heated greenhouse vs. Spain winter vegetables vs. intensive livestock. */
export const foodOriginScene: Picture = {
	label:
		"Vergleich von Lebensmitteln nach Herkunft, Saison, Anbauweise und Transport: saisonal, beheiztes Gewächshaus und Import",
	art: `${deskBg("#f6f2e8", "#c8a372")}
	${when(
		"0",
		`${box(44, 96, 224, 194, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(288, 96, 224, 194, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${box(532, 96, 224, 194, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(156, 160, "Saisonal", PAPER, GREEN)}${label(156, 230, "Ernte", PAPER, INK)}
		${label(400, 160, "Beheizt", PAPER, RED)}${label(400, 230, "Energie!", PAPER, INK)}
		${label(644, 160, "Import", PAPER, AMBER)}${label(644, 230, "Wasser", PAPER, INK)}
		${label(400, 48, "Kurzer Weg allein reicht nicht!", BLUE_SOFT, BLUE)}
		${label(400, 358, "Tippe eine Erzeugungsart an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<circle cx="170" cy="196" r="56" fill="#d94632"/><path d="M170 140C184 114 206 116 200 142" fill="#4f9d44"/>
		${label(516, 118, "Regional & saisonal", GREEN_SOFT, GREEN)}
		${label(516, 198, "Wächst zur üblichen Erntezeit", PAPER, INK)}
		${label(516, 272, "Herkunftsschild prüfen!", BLUE_SOFT, BLUE)}
		${label(400, 358, "Saisonal = Erntezeit · Regional = Nähe", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<path d="M74 268V154L180 100L286 154V268Z" fill="#e6f4fb" stroke="${BLUE}" stroke-width="6"/>
		<path d="M140 248C140 218 164 210 176 186C188 210 212 218 212 248Z" fill="#f07828"/>
		${label(540, 126, "Heimisch, aber beheizt!", RED_SOFT, RED)}
		${label(540, 212, "Kurzer Weg + hohe Heizenergie", PAPER, INK)}
		${label(400, 358, "Winter-Heizung braucht Energie", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`${box(64, 108, 304, 174, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${box(432, 108, 304, 174, TEAL_SOFT, 16, `stroke="${TEAL}" stroke-width="5"`)}
		${label(216, 160, "Südspanien", PAPER, AMBER)}${label(216, 232, "Wasser · Lkw", PAPER, INK)}
		${label(584, 160, "Tierhaltung", PAPER, TEAL)}${label(584, 232, "Futter · Wohl", PAPER, INK)}
		${label(400, 48, "Alle Faktoren gemeinsam abwägen", BLUE_SOFT, BLUE)}
		${label(400, 358, "Herkunft, Saison & Weg prüfen!", PAPER, INK)}`,
	)}`,
};

/** Lesson 13 (meer-fisch): High-seas fishing (overfishing & bycatch), aquaculture & marine plastic. */
export const oceanFishingScene: Picture = {
	label:
		"Ökosystem Meer: Hochseefischerei mit Überfischung und Beifang, Aquakultur und Plastikmüll",
	art: `${seaBg("#9ed4ee", "#3d86b8")}
	${when(
		"0",
		`${at(190, 274, '<path d="M-46 0C-18-24 22-22 40-4L58-18V18L40 4C22 22-18 24-46 0Z" fill="#70b8e6" stroke="#18476e" stroke-width="4"/>')}
		${at(420, 286, '<rect x="-46" y="-24" width="92" height="48" rx="8" fill="none" stroke="#f5d57a" stroke-width="5" stroke-dasharray="8 6"/>')}
		${at(634, 274, '<path d="M-24-18H24L18 22H-18Z" fill="#eef4f8" stroke="#c23a2b" stroke-width="4"/>')}
		${label(400, 52, "Das Meer ist gefährdet!", BLUE_SOFT, BLUE)}
		${label(400, 358, "Tippe einen Bereich an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<path d="M84 186H280L256 218H106Z" fill="#2c4a66"/>
		<path d="M236 218L340 310L164 318Z" fill="#e5d4a8" fill-opacity=".45" stroke="#8a6c36" stroke-width="5" stroke-dasharray="8 6"/>
		${label(536, 114, "Überfischung: Bestand sinkt", RED_SOFT, RED)}
		${label(536, 194, "Mehr Fang als nachwächst", PAPER, INK)}
		${label(536, 274, "Beifang: ungewollt im Netz", AMBER_SOFT, AMBER)}
		${label(400, 358, "Bestände & Arten belastet", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<rect x="74" y="218" width="236" height="94" rx="10" fill="#2b6b96" stroke="#f7d560" stroke-width="6" stroke-dasharray="10 6"/>
		${label(534, 122, "Aquakultur: Zucht im Wasser", TEAL_SOFT, TEAL)}
		${label(534, 204, "Fischgehege vs. Muschelleinen", PAPER, INK)}
		${label(534, 282, "Futter & Wasserqualität prüfen!", AMBER_SOFT, AMBER)}
		${label(400, 358, "Aquakultur immer genau prüfen", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${arrow(120, 146, 240, 224, RED, 9)}
		<path d="M244 252C296 226 350 282 406 250" fill="none" stroke="#f7d560" stroke-width="7" stroke-dasharray="10 6"/>
		${label(176, 100, "Müll aus Flüssen", RED_SOFT, RED)}
		${label(576, 174, "Verlorene Fangnetze", RED_SOFT, RED)}
		${label(576, 256, "An der Quelle vermeiden!", GREEN_SOFT, GREEN)}
		${label(400, 358, "Einwegplastik vermeiden hilft!", GREEN_SOFT, GREEN)}`,
	)}`,
};
