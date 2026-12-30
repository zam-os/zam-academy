// LB 4 — Verkehr und Industrie: Transit & Rhein, Brenner-Basistunnel, Zählung, Industrie.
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
import { BOUNDS, geoDot, geoPath, mapLayer } from "./map-bg";
import { type Picture, when } from "./picture";
import { arrow, box, deskBg, peak } from "./props";

const REG = BOUNDS.regional;

/** Lesson 14 (verkehrswege): Real regional Europe map — Rhine, Rotterdam-Milan transit through Germany, hubs. */
export const transitEuropeScene: Picture = {
	label:
		"Verkehrskarte Mitteleuropas mit Rhein (Rotterdam–Basel), Transitroute Rotterdam–Mailand durch Deutschland und Verkehrsknoten",
	art: `${mapLayer(REG, "eu-tr", {
		land: "#e0ebd5",
		highlight: { DEU: "#f5e6bd", NLD: "#cce5f4", ITA: "#f6d7c4" },
	})}
	${when(
		"0",
		`${geoPath([[4.48, 51.92], [7.4, 50.35], [7.59, 47.56]], REG, `stroke="${BLUE}" stroke-width="9" stroke-linecap="round"`)}
		${geoPath([[4.48, 51.92], [8.7, 50.1], [11.57, 48.14], [9.19, 45.46]], REG, `stroke="${RED}" stroke-width="7" stroke-dasharray="12 8" stroke-linecap="round"`)}
		${label(400, 48, "Wege, Knoten & Transit in Europa", BLUE_SOFT, BLUE)}
		${label(400, 358, "Tippe eine Verkehrskarte an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${geoPath([[4.48, 51.92], [6.7, 51.4], [7.4, 50.35], [8.2, 49.8], [7.59, 47.56]], REG, `stroke="${BLUE}" stroke-width="11" stroke-linecap="round"`)}
		${geoDot(4.48, 51.92, REG, BLUE, 11)}${geoDot(7.59, 47.56, REG, TEAL, 11)}
		${label(184, 128, "Rotterdam (Seehafen)", BLUE_SOFT, BLUE)}
		${label(190, 266, "Basel (Oberrhein)", TEAL_SOFT, TEAL)}
		${label(400, 358, "Rhein: große Mengen · Hafen", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${geoPath([[4.48, 51.92], [8.7, 50.1], [11.57, 48.14], [11.5, 46.8], [9.19, 45.46]], REG, `stroke="${RED}" stroke-width="10" stroke-linecap="round"`)}
		${geoDot(4.48, 51.92, REG, BLUE, 11)}${geoDot(11.57, 48.14, REG, AMBER, 10)}${geoDot(9.19, 45.46, REG, RED, 11)}
		${label(180, 122, "Start: Rotterdam", BLUE_SOFT, BLUE)}
		${label(606, 212, "Durch Deutschland", AMBER_SOFT, AMBER)}
		${label(596, 300, "Ziel: Mailand", RED_SOFT, RED)}
		${label(400, 358, "Transit: Start & Ziel außerhalb", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`${geoDot(4.48, 51.92, REG, BLUE, 11)}${geoDot(11.79, 48.35, REG, TEAL, 11)}
		${label(218, 126, "Hafen: Schiff ↔ Bahn", BLUE_SOFT, BLUE)}
		${label(582, 232, "Flughafen München", TEAL_SOFT, TEAL)}
		${label(400, 358, "Knoten verknüpfen Wege", PAPER, INK)}`,
	)}`,
};

/** Lesson 15 (brenner): Alpine pass vs. flat Brenner Base Tunnel (Innsbruck–Franzensfeste). */
export const brennerProfileScene: Picture = {
	label:
		"Querschnitt durch die Alpen am Brenner: steile Passstraße über den Brennerpass im Vergleich zum flacheren Brenner-Basistunnel zwischen Innsbruck und Franzensfeste",
	art: `${deskBg("#dcecf6", "#9ca7b3")}
	${peak(400, 318, 290, 234)}
	${when(
		"0",
		`<path d="M110 318L364 114L436 114L690 318" fill="none" stroke="${RED}" stroke-width="9" stroke-linecap="round"/>
		<path d="M110 296H690" fill="none" stroke="${BLUE}" stroke-width="10" stroke-dasharray="16 8"/>
		${label(150, 252, "Innsbruck (AT)", BLUE_SOFT, BLUE)}
		${label(650, 252, "Franzensfeste (IT)", BLUE_SOFT, BLUE)}
		${label(400, 62, "Brenner: Pass vs. Basistunnel", AMBER_SOFT, AMBER)}
		${label(400, 358, "Tippe eine Ansicht an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<path d="M110 318L364 114L436 114L690 318" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
		${label(400, 62, "Steile Passstraße (viel Lkw-Lärm)", RED_SOFT, RED)}
		${label(400, 236, "Starke Steigung = viel Zugkraft", AMBER_SOFT, AMBER)}
		${label(400, 358, "Alpen bündeln Verkehr im Tal", PAPER, INK)}`,
	)}
	${when(
		"2",
		`<path d="M110 292H690" fill="none" stroke="${GREEN}" stroke-width="14" stroke-linecap="round"/>
		${label(400, 62, "Brenner-Basistunnel (flacher!)", GREEN_SOFT, GREEN)}
		${label(400, 224, "Längere, schwerere Güterzüge", BLUE_SOFT, BLUE)}
		${label(400, 358, "Flacher = leichtere Güterzüge", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"3",
		`${box(44, 72, 336, 220, RED_SOFT, 14, `stroke="${RED}" stroke-width="4"`)}
		${box(420, 72, 336, 220, GREEN_SOFT, 14, `stroke="${GREEN}" stroke-width="4"`)}
		${label(212, 134, "Beim Bau", PAPER, RED)}
		${label(212, 214, "Kosten · Aushub", PAPER, INK)}
		${label(588, 134, "Im Betrieb", PAPER, GREEN)}
		${label(588, 214, "Züge & Zufahrt!", PAPER, INK)}
		${label(400, 358, "Bau und Betrieb trennen!", PAPER, INK)}`,
	)}`,
};

/** Lesson 16 (verkehr-zaehlen): Fair 0-baseline traffic count bar chart (18/12/2 vs. 15/8/3) + occupancy caveat. */
export const trafficCountScene: Picture = {
	label:
		"Balkendiagramm einer 15-Minuten-Verkehrszählung mit Skala ab null: Vor Schulbeginn (18 Autos, 12 Räder, 2 Busse) und Nach Schulschluss (15, 8, 3)",
	art: `${deskBg("#edf3f8", "#c2a278")}
	${box(56, 24, 688, 292, PAPER, 16, 'stroke="#7e94a4" stroke-width="4"')}
	<path d="M132 76V276H688" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
	${label(100, 276, "0", PAPER, INK)}
	${when(
		"0",
		`<!-- 18, 12, 2 scaled from 0 (10 px per vehicle -> 180, 120, 20) -->
		<rect x="192" y="96" width="96" height="180" rx="6" fill="${RED}"/>
		<rect x="364" y="156" width="96" height="120" rx="6" fill="${GREEN}"/>
		<rect x="536" y="256" width="96" height="20" rx="4" fill="${BLUE}"/>
		${label(240, 62, "18 Autos", RED_SOFT, RED)}
		${label(412, 122, "12 Räder", GREEN_SOFT, GREEN)}
		${label(584, 220, "2 Busse", BLUE_SOFT, BLUE)}
		${label(400, 358, "Morgens (15 Min.) · Skala ab 0", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<!-- 15, 8, 3 scaled from 0 (150, 80, 30) -->
		<rect x="192" y="126" width="96" height="150" rx="6" fill="${RED}"/>
		<rect x="364" y="196" width="96" height="80" rx="6" fill="${GREEN}"/>
		<rect x="536" y="246" width="96" height="30" rx="4" fill="${BLUE}"/>
		${label(240, 88, "15 Autos", RED_SOFT, RED)}
		${label(412, 148, "8 Räder", GREEN_SOFT, GREEN)}
		${label(584, 214, "3 Busse", BLUE_SOFT, BLUE)}
		${label(400, 358, "Mittags: gleicher Ort & Dauer", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"2",
		`${label(264, 134, "2 Busse ≠ 2 Personen!", BLUE_SOFT, BLUE)}
		${label(536, 220, "Auslastung prüfen!", AMBER_SOFT, AMBER)}
		${label(400, 358, "Fahrzeugzahl ≠ Personenzahl!", GREEN_SOFT, GREEN)}`,
	)}`,
};

/** Lesson 17 (industrie): Location factors, automotive production chain & European industry map. */
export const industryChainScene: Picture = {
	label:
		"Industriestandorte in Europa (Dingolfing, Wolfsburg, Turin, Toulouse, Hamburg), harte gegen weiche Standortfaktoren und Autokette",
	art: `${when(
		"0 1",
		`${deskBg("#eef2f6", "#b89a74")}`,
	)}
	${when(
		"0",
		`${box(44, 88, 336, 206, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(420, 88, 336, 206, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(196, 146, "Harte Faktoren", PAPER, BLUE)}
		${label(196, 222, "Straße · Fläche", PAPER, INK)}
		${label(604, 146, "Weiche Faktoren", PAPER, AMBER)}
		${label(604, 222, "Freizeit · Image", PAPER, INK)}
		${label(400, 42, "Messbar (hart) vs. gefühlt (weich)", PAPER, INK)}
		${label(400, 358, "Tippe auf Kette oder Karte!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${box(54, 92, 316, 94, AMBER_SOFT, 14, `stroke="${AMBER}" stroke-width="4"`)}
		${box(430, 92, 316, 94, BLUE_SOFT, 14, `stroke="${BLUE}" stroke-width="4"`)}
		${box(54, 212, 316, 94, TEAL_SOFT, 14, `stroke="${TEAL}" stroke-width="4"`)}
		${box(430, 212, 316, 94, GREEN_SOFT, 14, `stroke="${GREEN}" stroke-width="4"`)}
		${arrow(374, 139, 426, 139, INK, 6)}${arrow(588, 188, 212, 210, INK, 5)}${arrow(374, 259, 426, 259, INK, 6)}
		${label(212, 139, "1. Rohstoff", PAPER, AMBER)}
		${label(588, 139, "2. Bauteile", PAPER, BLUE)}
		${label(212, 259, "3. Montage", PAPER, TEAL)}
		${label(588, 259, "4. Absatz", PAPER, GREEN)}
		${label(400, 44, "Produktionskette (Auto)", BLUE_SOFT, BLUE)}
		${label(400, 358, "Fehlt ein Teil, stockt das Band!", RED_SOFT, RED)}`,
	)}
	${when(
		"2",
		`${mapLayer(REG, "eu-ind", {
			land: "#e0ebd5",
			highlight: { DEU: "#f5e6bd", FRA: "#d8ebd4", ITA: "#f6d7c4" },
		})}
		${geoDot(10.79, 52.42, REG, BLUE, 10)}${geoDot(12.49, 48.63, REG, BLUE, 10)}
		${geoDot(7.68, 45.07, REG, BLUE, 10)}${geoDot(1.44, 43.6, REG, RED, 10)}${geoDot(9.99, 53.55, REG, RED, 10)}
		${label(592, 102, "Hamburg · Wolfsburg", BLUE_SOFT, BLUE)}
		${label(614, 186, "Dingolfing (Autos)", BLUE_SOFT, BLUE)}
		${label(626, 286, "Turin (Autos)", BLUE_SOFT, BLUE)}
		${label(190, 286, "Toulouse (Flug)", RED_SOFT, RED)}
		${label(400, 358, "Arbeitsteilung braucht Wege", PAPER, INK)}`,
	)}`,
};
