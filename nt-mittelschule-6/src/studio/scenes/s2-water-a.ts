// LB 2.1 (Teil A) — Bedeutung, Steckbrief, Lösen/Leiten, Oberfläche, Teilchen, Zustandswechsel.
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
	SLATE,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import { at, type Picture, when } from "./picture";
import {
	arrow,
	beaker,
	bench,
	box,
	cloud,
	flame,
	roomBg,
	skyWater,
	steam,
	sun,
	thermometer,
} from "./props";

const dot = (x: number, y: number, col = "#2a7cc7"): string =>
	`<circle cx="${x}" cy="${y}" r="14" fill="${col}" stroke="#143a63" stroke-width="3.5"/>`;

/** Lesson 3: Water as habitat, food and transport — and clear != drinking water. */
export const waterUseScene: Picture = {
	label:
		"Bachlandschaft mit Fisch als Lebensraum, Trinkglas als Lebensmittel und Schiff als Transportmittel",
	art: `${skyWater("#9ad0ec", "#eaf7fc", "#4fa4cf")}${sun(720, 62, 28)}
	${at(134, 110, cloud(), 0.75)}
	<path d="M0 220C140 198 280 206 390 224V242H0Z" fill="#77b665"/>
	${at(
		148,
		298,
		`<path d="M-46 0C-26-22 14-22 34-4L50-16V16L34 4C14 22-26 22-46 0Z" fill="#23757d" stroke="${INK}" stroke-width="4"/>
		<circle cx="-26" cy="-4" r="4" fill="${PAPER}"/>`,
	)}
	${at(
		404,
		264,
		`${beaker(98, 120, 0.76, "#b7e4f8")}
		<circle cx="44" cy="-76" r="34" fill="${PAPER}" opacity=".9" stroke="${BLUE}" stroke-width="5"/>
		<circle cx="34" cy="-84" r="5" fill="${RED}"/><circle cx="52" cy="-70" r="6" fill="${RED}"/><circle cx="44" cy="-60" r="4" fill="${AMBER}"/>`,
	)}
	${at(
		648,
		218,
		`<path d="M-74 0H74L54 34H-54Z" fill="#8b5d34" stroke="${INK}" stroke-width="4"/>
		<rect x="-46" y="-26" width="44" height="26" rx="4" fill="#d98b32" stroke="${INK}" stroke-width="4"/>
		<rect x="6" y="-20" width="38" height="20" rx="4" fill="#4f9e53" stroke="${INK}" stroke-width="4"/>`,
	)}
	${when("0", `${label(150, 52, "Lebensraum", GREEN_SOFT, GREEN)}${label(404, 52, "Lebensmittel", BLUE_SOFT, BLUE)}${label(650, 52, "Transport", AMBER_SOFT, AMBER)}${label(400, 362, "Tippe eine Aufgabe an!", PAPER, INK)}`)}
	${when("1", `<rect x="46" y="236" width="212" height="106" rx="18" fill="none" stroke="${GREEN}" stroke-width="8"/>${label(400, 52, "Lebensraum: Fische & Pflanzen", GREEN_SOFT, GREEN)}${label(400, 362, "Schutz erhält Arten & Qualität", PAPER, INK)}`)}
	${when("2", `<rect x="330" y="128" width="166" height="154" rx="18" fill="none" stroke="${BLUE}" stroke-width="8"/>${label(400, 52, "Klar ≠ geprüftes Trinkwasser", RED_SOFT, RED)}${label(400, 362, "Unsichtbare Stoffe & Keime möglich", PAPER, INK)}`)}
	${when("3", `<rect x="556" y="176" width="184" height="92" rx="18" fill="none" stroke="${AMBER}" stroke-width="8"/>${label(400, 52, "Transport: Schiff, Blut & Pflanze", AMBER_SOFT, AMBER)}${label(400, 362, "Wasser trägt Güter & Nährstoffe", PAPER, INK)}`)}
	${when("4", `${label(400, 52, "3 Aufgaben · klar ≠ trinkbar", BLUE_SOFT, BLUE)}${label(400, 362, "Lebensraum · Lebensmittel · Transport", PAPER, INK)}`)}`,
};

/** Lesson 4: Substance profile of water — melting 0 °C, liquid 20 °C, boiling 100 °C at normal pressure vs. mountain. */
export const propertiesScene: Picture = {
	label:
		"Stoffsteckbrief von Wasser mit Thermometer, Schmelzpunkt 0 °C, Siedepunkt 100 °C und Normaldruck",
	art: `${roomBg("#e0ecf4", "#92a4b0")}${bench(316)}
	${box(390, 48, 368, 256, PAPER, 16, 'stroke="#7e94a4" stroke-width="4"')}
	${label(574, 88, "Steckbrief: Wasser", BLUE_SOFT, BLUE)}
	${when(
		"0",
		`${at(160, 316, beaker(146, 158, 0.62, "#d8f0fc", '<rect x="-42" y="-76" width="38" height="38" rx="6" fill="#eef9ff" stroke="#5c9bc4" stroke-width="4"/><rect x="4" y="-66" width="36" height="36" rx="6" fill="#eef9ff" stroke="#5c9bc4" stroke-width="4"/>'))}
		${at(296, 276, thermometer(154, 24, BLUE))}
		${label(574, 166, "−5 °C · fest (Eis)", BLUE_SOFT, BLUE)}
		${label(574, 248, "Normaldruck", PAPER, SLATE)}`,
	)}
	${when(
		"1",
		`${at(160, 316, beaker(146, 158, 0.66, "#9fd4ea", '<rect x="-36" y="-88" width="34" height="34" rx="6" fill="#eef9ff" stroke="#5c9bc4" stroke-width="4"/>'))}
		${at(296, 276, thermometer(154, 42, BLUE))}
		${label(574, 166, "0 °C · Schmelzpunkt", BLUE_SOFT, BLUE)}
		${label(574, 248, "Eis & Wasser zugleich", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${at(160, 316, beaker(146, 158, 0.68, "#72bbe0"))}
		${at(296, 276, thermometer(154, 70, "#2c84bd"))}
		${label(574, 166, "20 °C · flüssig", TEAL_SOFT, TEAL)}
		${label(574, 248, "Normaldruck · geruchlos", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${at(160, 316, beaker(146, 158, 0.64, "#6ab3dc", '<circle cx="-22" cy="-34" r="9" fill="#fff"/><circle cx="16" cy="-58" r="11" fill="#fff"/><circle cx="-4" cy="-84" r="8" fill="#fff"/>'))}
		${at(160, 142, steam(70, "#7598ae"))}
		${at(160, 370, flame(0.75))}
		${at(296, 276, thermometer(154, 132, RED))}
		${label(574, 166, "100 °C · Siedepunkt", RED_SOFT, RED)}
		${label(574, 248, "bei normalem Luftdruck", PAPER, INK)}`,
	)}
	${when(
		"4",
		`<path d="M56 316L184 128L312 316Z" fill="#7c90a0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
		<path d="M144 186L184 128L224 186Z" fill="#f7fbfe"/>
		${label(574, 166, "Berg: unter 100 °C", AMBER_SOFT, AMBER)}
		${label(574, 248, "Druck ändert Siedepunkt", PAPER, INK)}`,
	)}
	${label(210, 358, "Gefäßform ≠ Stoffeigenschaft", PAPER, INK)}`,
};

/** Lesson 5: Solubility and electrical conductivity — pure water, salt, sugar, sand. */
export const solutionsScene: Picture = {
	label:
		"Becherglas mit zwei Elektroden und Glühlampe zum Vergleich von reinem Wasser, Salz, Zucker und Sand",
	art: `${roomBg("#dfeaf3", "#8ea1ad")}${bench(316)}
	${at(190, 316, beaker(176, 166, 0.72, "#a8dbf0"))}
	<path d="M148 108V274M232 108V274" stroke="#455466" stroke-width="11" stroke-linecap="round"/>
	<path d="M148 108H290M232 108V76H354V108" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
	${when("0 2 3", `<circle cx="322" cy="108" r="34" fill="#e5e9ee" stroke="#6c7b8c" stroke-width="5"/>`)}
	${when("1", `<circle cx="322" cy="108" r="50" fill="#ffe173" opacity=".45"/><circle cx="322" cy="108" r="34" fill="#ffd447" stroke="#b37408" stroke-width="5"/>`)}
	${when("3", `<path d="M110 306H270L262 282H118Z" fill="#c89a5b"/>`)}
	${when("0", `${label(580, 126, "Reines Wasser", BLUE_SOFT, BLUE)}${label(580, 214, "klar · leitet kaum", PAPER, INK)}${label(400, 358, "Tippe eine Probe an!", PAPER, INK)}`)}
	${when("1", `${label(580, 126, "Salz in Wasser", GREEN_SOFT, GREEN)}${label(580, 214, "klar · leitet gut!", GREEN_SOFT, GREEN)}${label(400, 358, "Lampe leuchtet hell", PAPER, INK)}`)}
	${when("2", `${label(580, 126, "Zucker in Wasser", AMBER_SOFT, AMBER)}${label(580, 214, "klar · leitet kaum", AMBER_SOFT, AMBER)}${label(400, 358, "Gelöst ≠ gut leitfähig!", PAPER, INK)}`)}
	${when("3", `${label(580, 126, "Sand in Wasser", RED_SOFT, RED)}${label(580, 214, "ungelöst · Bodensatz", RED_SOFT, RED)}${label(400, 358, "Filter hält nur Sand zurück", PAPER, INK)}`)}`,
};

/** Lesson 6: Surface tension — droplet, water strider, particle pull, soap reduces tension. */
export const tensionScene: Picture = {
	label:
		"Wasseroberfläche mit rundem Tropfen, Wasserläufer und Teilchenanziehung vor und nach Spülmittel",
	art: `${skyWater("#9ad0ec", "#e8f7fc", "#59add4")}
	${when(
		"0 1 2",
		`<path d="M168 220C168 158 294 158 294 220Z" fill="#7bc9eb" stroke="${BLUE}" stroke-width="5"/>
		<path d="M460 220Q510 238 560 220Q610 238 660 220" fill="none" stroke="#185b8f" stroke-width="7"/>
		${at(
			560,
			190,
			`<ellipse rx="28" ry="12" fill="#3a4c3e"/><circle cx="30" cy="-3" r="9" fill="#3a4c3e"/>
			<path d="M-12 6L-58 34M-2 8L-30 34M12 6L58 34M2 8L30 34M-14-4L-44-16M14-4L44-16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
		)}`,
	)}
	${when(
		"1",
		`<circle cx="230" cy="248" r="14" fill="${BLUE}"/><circle cx="230" cy="312" r="14" fill="${BLUE}"/>
		${arrow(230, 248, 230, 294, RED, 7)}${arrow(230, 248, 178, 248, RED, 7)}${arrow(230, 248, 282, 248, RED, 7)}
		${label(400, 52, "Teilchen ziehen einander an", BLUE_SOFT, BLUE)}
		${label(400, 358, "Keine feste Haut!", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${at(404, 118, '<path d="M-18-56H18V16L0 42L-18 16Z" fill="#46a35c" stroke="#1d592b" stroke-width="4"/>')}
		<path d="M404 166C416 184 416 196 404 202C392 196 392 184 404 166Z" fill="#52bd69" stroke="#1d592b" stroke-width="3"/>
		${label(400, 52, "1 Tropfen Spülmittel fällt", GREEN_SOFT, GREEN)}
		${label(400, 358, "Stört die Anziehung oben", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<path d="M120 220C148 202 314 202 342 220Z" fill="#7bc9eb" stroke="${BLUE}" stroke-width="5"/>
		${at(
			560,
			274,
			`<ellipse rx="28" ry="12" fill="#3a4c3e" opacity=".8"/><circle cx="30" cy="-3" r="9" fill="#3a4c3e" opacity=".8"/>
			<path d="M-12 6L-46 24M12 6L46 24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
		)}
		${label(400, 52, "Spannung sinkt: Tropfen flach", RED_SOFT, RED)}
		${label(400, 358, "Wasserläufer sinkt ein!", PAPER, INK)}`,
	)}
	${when("0", `${label(232, 52, "Runder Tropfen", BLUE_SOFT, BLUE)}${label(566, 52, "Wasserläufer", TEAL_SOFT, TEAL)}${label(400, 358, "Anziehung an der Oberfläche", PAPER, INK)}`)}`,
};

/** Lesson 7: Particle model of ice, 0 °C mix, liquid water and steam — IDENTICAL sphere size! */
export const particlesScene: Picture = {
	label:
		"Teilchenmodell von Wasser bei verschiedenen Temperaturen mit gleich großen Wasserteilchen",
	art: `${roomBg("#e0ebf4", "#8ea1ad")}${bench(316)}
	${box(148, 78, 504, 224, "#eef7fc", 16, 'stroke="#567d99" stroke-width="6"')}
	${at(78, 286, thermometer(174, 30, BLUE))}
	${when(
		"0",
		`${[0, 1, 2, 3]
			.flatMap((c) =>
				[0, 1, 2].map((r) => dot(260 + c * 42, 198 + r * 38, "#1f68b5")),
			)
			.join("")}
		${label(400, 44, "−10 °C · fest (Eis)", BLUE_SOFT, BLUE)}
		${label(530, 186, "fester Platz", PAPER, INK)}
		${label(400, 358, "Schwingen am Platz · gleiche Größe", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${[0, 1]
			.flatMap((c) =>
				[0, 1, 2].map((r) => dot(218 + c * 40, 198 + r * 38, "#1f68b5")),
			)
			.join("")}
		${[
			[372, 266],
			[414, 250],
			[454, 272],
			[498, 252],
			[542, 272],
			[432, 212],
			[482, 214],
		]
			.map(([x, y]) => dot(x, y, "#3489c9"))
			.join("")}
		${label(400, 44, "0 °C · Eis und Wasser zugleich", BLUE_SOFT, BLUE)}
		${label(400, 358, "Temperatur nennt keine Anteile", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${at(78, 286, thermometer(174, 86, "#e68a24"))}
		${[
			[206, 266],
			[254, 248],
			[304, 272],
			[352, 250],
			[402, 270],
			[450, 248],
			[500, 270],
			[548, 252],
			[594, 272],
			[280, 212],
			[380, 210],
			[480, 212],
		]
			.map(([x, y]) => dot(x, y, "#2a7cc7"))
			.join("")}
		${label(400, 44, "25 °C · flüssig (Wasser)", TEAL_SOFT, TEAL)}
		${label(400, 358, "Nah beieinander · frei verschiebbar", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${at(78, 286, thermometer(174, 146, RED))}
		${[
			[212, 126],
			[362, 152],
			[546, 124],
			[268, 244],
			[466, 224],
			[596, 256],
		]
			.map(
				([x, y]) =>
					`${dot(x, y, "#4d98d6")}${arrow(x + 18, y - 6, x + 46, y - 18, RED, 5)}`,
			)
			.join("")}
		${label(400, 44, "110 °C · gasförmig (Dampf)", RED_SOFT, RED)}
		${label(400, 358, "Weit weg · schnell · gleich groß!", PAPER, INK)}`,
	)}`,
};

/** Lesson 8: Phase transitions — melting, freezing, evaporation/vaporisation & condensation on cold bottle. */
export const phaseChangeScene: Picture = {
	label:
		"Zustandswechsel von Wasser: Schmelzen, Erstarren, Verdampfen, Nebeltröpfchen und Kondensieren an kalter Flasche",
	art: `${roomBg("#e0edf4", "#92a4b0")}${bench(316)}
	${when(
		"0 1",
		`${box(64, 118, 170, 126, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(314, 118, 172, 126, TEAL_SOFT, 16, `stroke="${TEAL}" stroke-width="5"`)}
		${box(566, 118, 170, 126, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${label(149, 181, "fest", PAPER, BLUE)}
		${label(400, 181, "flüssig", PAPER, TEAL)}
		${label(651, 181, "gasförmig", PAPER, RED)}
		${arrow(238, 148, 308, 148, RED, 7)}${arrow(308, 214, 238, 214, BLUE, 7)}
		${arrow(490, 148, 560, 148, RED, 7)}${arrow(560, 214, 490, 214, BLUE, 7)}`,
	)}
	${when("0", `${label(400, 48, "4 Zustandswechsel · bleibt Wasser", BLUE_SOFT, BLUE)}${label(400, 358, "Wärme zu → · Wärme ab ←", PAPER, INK)}`)}
	${when("1", `${label(274, 86, "Schmelzen →", RED_SOFT, RED)}${label(274, 286, "← Erstarren", BLUE_SOFT, BLUE)}${label(530, 86, "Verdampfen →", RED_SOFT, RED)}${label(530, 286, "← Kondensieren", BLUE_SOFT, BLUE)}`)}
	${when(
		"2",
		`${at(230, 316, beaker(158, 146, 0.56, "#6ab3dc"))}${at(230, 370, flame(0.7))}
		<rect x="172" y="130" width="116" height="36" rx="8" fill="none" stroke="${BLUE}" stroke-width="4" stroke-dasharray="8 6"/>
		${at(230, 96, cloud("#e8f2f7"), 0.85)}
		${label(564, 112, "Nebel = kleine Tröpfchen", TEAL_SOFT, TEAL)}
		${label(564, 198, "Dampf = unsichtbar!", RED_SOFT, RED)}
		${label(564, 286, "Verdunsten auch < 100 °C", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"3",
		`${at(
			244,
			234,
			`<path d="M-24-114H24V-76L54-42V76Q54 88 38 88H-38Q-54 88-54 76V-42L-24-76Z" fill="#b7e2f5" stroke="${BLUE}" stroke-width="6" stroke-linejoin="round"/>
			<rect x="-28" y="-120" width="56" height="18" rx="5" fill="${BLUE}"/>
			<g fill="#1d58a8"><circle cx="-64" cy="-16" r="10"/><circle cx="-68" cy="24" r="12"/><circle cx="64" cy="0" r="11"/><circle cx="66" cy="40" r="10"/></g>`,
		)}
		${arrow(96, 196, 166, 214, BLUE, 7)}${arrow(96, 258, 166, 258, BLUE, 7)}
		${label(552, 126, "Kalte Flasche (zu!)", BLUE_SOFT, BLUE)}
		${label(552, 214, "Dampf aus der Luft", PAPER, INK)}
		${label(552, 298, "kondensiert außen!", TEAL_SOFT, TEAL)}`,
	)}`,
};
