// LB 2.2 — Lebensraum Gewässer (Bestimmen, Mikroskop/Zelle, Fische, Nahrungsnetz, Gewässerschutz).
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
import { arrow, box, roomBg, skyWater } from "./props";

/** Lesson 14: Aquatic macroinvertebrates & cautious water-quality assessment. */
export const aquaticKeyScene: Picture = {
	label:
		"Drei Gewässer-Kleintiere: Steinfliegenlarve, Eintagsfliegenlarve und Rote Zuckmückenlarve",
	art: `${skyWater("#a6dad6", "#e8f8f5", "#4fa4b0")}
	<rect y="284" width="800" height="116" fill="#8b7355" opacity=".45"/>
	${at(
		160,
		224,
		`<ellipse rx="42" ry="18" fill="#8c6838" stroke="${INK}" stroke-width="4"/>
		<circle cx="-46" cy="0" r="14" fill="#735329" stroke="${INK}" stroke-width="4"/>
		<path d="M-24 14L-34 38M0 16L0 40M22 14L32 38M-24-14L-34-36M0-16L0-38M22-14L32-36" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
		<path d="M40-6L86-22M40 6L86 22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
	)}
	${at(
		410,
		224,
		`<ellipse rx="40" ry="16" fill="#b88d44" stroke="${INK}" stroke-width="4"/>
		<circle cx="-44" cy="0" r="13" fill="#9c7534" stroke="${INK}" stroke-width="4"/>
		<path d="M-22 12L-30 34M0 14L0 36M20 12L28 34" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
		<path d="M38-6L86-22M40 0H88M38 6L86 22" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
	)}
	${at(
		648,
		236,
		`<path d="M-44 0C-26-26 0-26 16 0S46 26 60-6" fill="none" stroke="${RED}" stroke-width="18" stroke-linecap="round"/>
		<path d="M-32-8L-24 8M-10-16L-2 0M14-4L22 12M36 4L44 18" stroke="#7d1f18" stroke-width="3"/>`,
	)}
	${when("0", `${label(156, 52, "2 Fäden", TEAL_SOFT, TEAL)}${label(410, 52, "3 Fäden", GREEN_SOFT, GREEN)}${label(650, 52, "0 Beine", RED_SOFT, RED)}${label(400, 358, "Mehrere Merkmale & Funde prüfen!", PAPER, INK)}`)}
	${when("1", `<circle cx="164" cy="224" r="78" fill="none" stroke="${TEAL}" stroke-width="8"/>${label(400, 52, "Steinfliegenlarve: 6 Beine, 2 Fäden", TEAL_SOFT, TEAL)}${label(400, 358, "Oft in sauberem, sauerstoffreichem Wasser", PAPER, INK)}`)}
	${when("2", `<circle cx="412" cy="224" r="78" fill="none" stroke="${GREEN}" stroke-width="8"/>${label(400, 52, "Eintagsfliegenlarve: 3 Fäden", GREEN_SOFT, GREEN)}${label(400, 358, "Mehrere Funde & Standort beachten", PAPER, INK)}`)}
	${when("3", `<circle cx="652" cy="232" r="74" fill="none" stroke="${RED}" stroke-width="8"/>${label(400, 52, "Zuckmückenlarve: ohne Beine", RED_SOFT, RED)}${label(400, 358, "Zeiger ≠ Trinkwasserprüfung!", RED_SOFT, RED)}`)}`,
};

/** Lesson 15: Light microscope magnification + unicellular (Paramecium) vs. multicellular (Elodea) cells. */
export const microscopeScene: Picture = {
	label:
		"Lichtmikroskop und Blickfeld mit Pantoffeltierchen (Einzeller) und Wasserpest-Zellen (Mehrzeller)",
	art: `${roomBg("#dff1ee", "#8fa9a5")}
	${at(
		168,
		226,
		`<path d="M-76 106H92" stroke="#2c3e50" stroke-width="18" stroke-linecap="round"/>
		<path d="M44 102C84 36 74-36 16-62" fill="none" stroke="#2c3e50" stroke-width="18" stroke-linecap="round"/>
		<path d="M-20-112L28-96L-12 20L-60 4Z" fill="#5c829e" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
		<path d="M-74 44H36" stroke="${TEAL}" stroke-width="12" stroke-linecap="round"/>
		<circle cx="-26" cy="76" r="16" fill="#ffd95a" stroke="${INK}" stroke-width="4"/>`,
	)}
	<circle cx="540" cy="204" r="134" fill="#f2fbf8" stroke="#2c3e50" stroke-width="10"/>
	${when(
		"s0",
		`${when("o0", `<ellipse cx="540" cy="204" rx="44" ry="20" fill="#c9e8df" stroke="${TEAL}" stroke-width="4"/><circle cx="540" cy="204" r="7" fill="${TEAL}"/>`)}
		${when("o1", `<ellipse cx="540" cy="204" rx="74" ry="34" fill="#c9e8df" stroke="${TEAL}" stroke-width="5"/><circle cx="534" cy="204" r="13" fill="${TEAL}"/>`)}
		${when("o2", `<ellipse cx="540" cy="204" rx="104" ry="52" fill="#c9e8df" stroke="${TEAL}" stroke-width="6"/><circle cx="532" cy="204" r="22" fill="#0d5952"/>`)}`,
	)}
	${when(
		"s1",
		`${when("o0", `<g fill="#c9e9c6" stroke="#246f3b" stroke-width="4"><rect x="468" y="154" width="72" height="48"/><rect x="540" y="154" width="72" height="48"/><rect x="468" y="202" width="72" height="48"/><rect x="540" y="202" width="72" height="48"/></g>`)}
		${when("o1", `<g fill="#c9e9c6" stroke="#246f3b" stroke-width="5"><rect x="444" y="138" width="96" height="66"/><rect x="540" y="138" width="96" height="66"/><rect x="444" y="204" width="96" height="66"/><rect x="540" y="204" width="96" height="66"/></g><g fill="#2e8c45"><circle cx="476" cy="170" r="9"/><circle cx="516" cy="162" r="8"/><circle cx="574" cy="232" r="9"/><circle cx="606" cy="172" r="9"/></g>`)}
		${when("o2", `<rect x="438" y="128" width="204" height="152" rx="10" fill="#c9e9c6" stroke="#1e5c30" stroke-width="8"/><rect x="448" y="138" width="184" height="132" rx="6" fill="#e4f6e2" stroke="${TEAL}" stroke-width="4" stroke-dasharray="10 6"/><circle cx="534" cy="202" r="22" fill="#8d2f58"/><g fill="#2e8c45"><circle cx="478" cy="168" r="11"/><circle cx="598" cy="168" r="11"/><circle cx="484" cy="242" r="11"/><circle cx="596" cy="240" r="11"/></g>`)}`,
	)}
	${when("o0", label(176, 48, "10× · 4× = 40×", TEAL_SOFT, TEAL))}
	${when("o1", label(176, 48, "10× · 10× = 100×", TEAL_SOFT, TEAL))}
	${when("o2", label(176, 48, "10× · 40× = 400×", BLUE_SOFT, BLUE))}
	${when("s0", label(540, 48, "Einzeller: 1 Zelle", TEAL_SOFT, TEAL))}
	${when("s1", label(540, 48, "Mehrzeller: viele Zellen", GREEN_SOFT, GREEN))}
	${label(540, 362, "Membran · Plasma · Kern", PAPER, INK)}`,
};

/** Lesson 16: Fish adaptations — streamlined body, fins, swim bladder, gills (dissolved O2). */
export const fishScene: Picture = {
	label:
		"Querschnitt einer Bachforelle mit Stromlinienform, Kiemen, Schwimmblase und Flossen",
	art: `${skyWater("#9ad8dc", "#e5f7f6", "#4da4bd")}
	<path d="M126 212C206 112 434 106 544 196L648 124V298L544 228C434 318 206 312 126 212Z" fill="#3a8f9c" stroke="#16464f" stroke-width="6" stroke-linejoin="round"/>
	<path d="M312 134L394 84L426 144" fill="#63b5bf" stroke="#16464f" stroke-width="5" stroke-linejoin="round"/>
	<path d="M292 284L344 334L388 286" fill="#63b5bf" stroke="#16464f" stroke-width="5" stroke-linejoin="round"/>
	<ellipse cx="404" cy="196" rx="74" ry="26" fill="#eef8fa" stroke="${BLUE}" stroke-width="5" stroke-dasharray="10 6"/>
	<path d="M236 160C258 192 258 232 236 264" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
	<path d="M254 170C272 196 272 228 254 254" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>
	<circle cx="182" cy="192" r="13" fill="${PAPER}"/><circle cx="182" cy="192" r="6" fill="${INK}"/>
	${when("0", `${label(400, 48, "Anpassung an das Wasser", TEAL_SOFT, TEAL)}${label(400, 362, "Tippe ein Körperteil an!", PAPER, INK)}`)}
	${when("1", `${arrow(54, 174, 124, 174, BLUE, 8)}${arrow(54, 248, 124, 248, BLUE, 8)}${label(400, 48, "Stromlinienform: wenig Widerstand", BLUE_SOFT, BLUE)}${label(400, 362, "Wasser strömt glatt vorbei", PAPER, INK)}`)}
	${when("2", `<circle cx="246" cy="212" r="56" fill="none" stroke="${RED}" stroke-width="7"/>${label(400, 48, "Kiemen: gelöster O₂ rein, CO₂ raus", RED_SOFT, RED)}${label(400, 362, "Keine Wasserzerlegung!", PAPER, INK)}`)}
	${when("3", `<ellipse cx="404" cy="196" rx="88" ry="38" fill="none" stroke="${BLUE}" stroke-width="7"/>${label(400, 48, "Schwimmblase: Auftrieb & Lage", BLUE_SOFT, BLUE)}${label(400, 362, "Schweben ohne ständiges Absinken", PAPER, INK)}`)}
	${when("4", `<rect x="528" y="114" width="136" height="196" rx="16" fill="none" stroke="${GREEN}" stroke-width="7"/>${label(400, 48, "Flossen: Antrieb, Steuern, Halt", GREEN_SOFT, GREEN)}${label(400, 362, "Schwanzflosse schiebt vorwärts", PAPER, INK)}`)}`,
};

/** Lesson 17: Aquatic food chain and web — arrow means "is eaten by". */
export const aquaticWebScene: Picture = {
	label:
		"Nahrungsnetz im Gewässer: Alge zu Wasserfloh und Larve, weiter zu Jungfisch und Hecht",
	art: `<rect width="800" height="400" fill="#dff3f2"/>
	${box(38, 152, 146, 92, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
	${label(111, 198, "Alge", GREEN_SOFT, GREEN)}
	${when(
		"1 2 3",
		`${box(254, 78, 186, 84, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(347, 120, "Wasserfloh", AMBER_SOFT, AMBER)}
		${arrow(188, 178, 250, 134, INK, 7)}`,
	)}
	${when(
		"2 3",
		`${box(254, 240, 186, 84, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(347, 282, "Larve", AMBER_SOFT, AMBER)}
		${arrow(188, 222, 250, 268, INK, 7)}
		${box(494, 152, 150, 92, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${label(569, 198, "Jungfisch", BLUE_SOFT, BLUE)}
		${arrow(444, 134, 492, 178, INK, 7)}
		${arrow(444, 268, 492, 222, INK, 7)}`,
	)}
	${when(
		"3",
		`${box(672, 152, 114, 92, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${label(729, 198, "Hecht", RED_SOFT, RED)}
		${arrow(646, 198, 670, 198, INK, 7)}`,
	)}
	${when("0", `${label(400, 48, "Start: Produzent Alge", GREEN_SOFT, GREEN)}${label(400, 360, "Tippe auf Weiter für den Pfeil!", PAPER, INK)}`)}
	${when("1", `${label(400, 360, "Pfeil → heißt: wird gefressen von", TEAL_SOFT, TEAL)}`)}
	${when("2", `${label(400, 360, "Jungfisch frisst mehrere Arten → Netz", BLUE_SOFT, BLUE)}`)}
	${when("3", `${label(400, 44, "Nahrungsnetz (Ausschnitt)", TEAL_SOFT, TEAL)}${label(400, 360, "Modell zeigt Auswahl, nicht alles!", PAPER, INK)}`)}`,
};

/** Lesson 18: River conservation — concrete canal vs. structured natural bank & fish ladder. */
export const habitatScene: Picture = {
	label:
		"Vergleich eines begradigten Betonbachs mit einem strukturreichen naturnahen Ufer",
	art: `<rect width="800" height="400" fill="#e5f4f0"/>
	${when(
		"0",
		`<rect x="44" y="106" width="328" height="206" rx="16" fill="#d8dee3" stroke="#6c7885" stroke-width="5"/>
		<rect x="86" y="144" width="244" height="128" fill="#5da8d4"/>
		<rect x="428" y="106" width="328" height="206" rx="16" fill="#c7e8c0" stroke="${GREEN}" stroke-width="5"/>
		<path d="M448 274C498 258 518 164 584 152S678 198 738 148V248C678 278 626 238 564 268S498 300 448 292Z" fill="#469ec9"/>
		${label(208, 62, "Betonkanal", RED_SOFT, RED)}
		${label(592, 62, "Strukturreiches Ufer", GREEN_SOFT, GREEN)}
		${label(400, 358, "Tippe eine Fläche an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<rect y="112" width="800" height="48" fill="#8b96a0"/><rect y="160" width="800" height="118" fill="#53a4d1"/><rect y="278" width="800" height="48" fill="#8b96a0"/>
		${arrow(120, 218, 290, 218, "#e6f5fc", 10)}${arrow(380, 218, 550, 218, "#e6f5fc", 10)}
		${label(400, 52, "Begradigt: schnell, kaum Verstecke", RED_SOFT, RED)}
		${label(400, 360, "Wenig Lebensraum für Jungfische", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<rect y="94" width="800" height="236" fill="#8cc47c"/>
		<path d="M0 176C180 128 320 242 520 198S700 132 800 168V274C660 236 560 302 360 278S150 232 0 264Z" fill="#469ec9"/>
		<circle cx="220" cy="212" r="24" fill="#9a9890" stroke="${INK}" stroke-width="4"/>
		<circle cx="520" cy="236" r="28" fill="#9a9890" stroke="${INK}" stroke-width="4"/>
		<path d="M132 166V112M152 168V118M640 166V112M660 164V116" stroke="${GREEN}" stroke-width="8" stroke-linecap="round"/>
		${label(400, 52, "Naturnah: Kurven, Steine, Pflanzen", GREEN_SOFT, GREEN)}
		${label(400, 360, "Biotop- & Artenschutz zusammen", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<rect x="60" y="138" width="220" height="170" fill="#469ec9"/>
		<rect x="280" y="114" width="60" height="194" fill="#7c8792" stroke="${INK}" stroke-width="5"/>
		<path d="M340 180H440V218H540V256H640V294H740V308H340Z" fill="#5da8d4" stroke="${INK}" stroke-width="4"/>
		${arrow(670, 274, 372, 166, GREEN, 9)}
		${label(400, 52, "Fischtreppe: fachkundig planen", TEAL_SOFT, TEAL)}
		${label(400, 360, "Nutzen, Folgen & Grenzen abwägen", PAPER, INK)}`,
	)}`,
};
