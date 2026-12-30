// LB 6 — Tourismus: Urlaubsräume auf Europas Karte, Sommer & Winter Folgen, Reiseplanung.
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
	PLUM,
	PLUM_SOFT,
	RED,
	RED_SOFT,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import { BOUNDS, geoDot, geoPath, mapLayer } from "./map-bg";
import { type Picture, when } from "./picture";
import { box, deskBg, peak, seaBg, sun } from "./props";

const EU = BOUNDS.europe;
const ALPS = BOUNDS.alps;

/** Lesson 21 (tourismusraeume): European tourism spaces (Alps, Mediterranean coast, cities, local lakes). */
export const tourismMapScene: Picture = {
	label:
		"Europakarte wichtiger Tourismusräume: Alpen (Wintersport und Wandern), Mittelmeerküste (Badeurlaub) und Städte wie Paris, Barcelona und Wien",
	art: `${mapLayer(EU, "eu-tour", {
		land: "#e0ebd5",
		highlight: {
			AUT: "#cce5f4",
			ESP: "#fbe0b4",
			GRC: "#fbe0b4",
			FRA: "#e7d8f2",
			NOR: "#d1ebd7",
			SWE: "#d1ebd7",
		},
	})}
	${when(
		"0",
		`${geoDot(11.4, 47.3, EU, BLUE, 10)}${geoDot(-4.4, 36.7, EU, AMBER, 10)}${geoDot(2.35, 48.86, EU, PLUM, 10)}${geoDot(25.1, 35.2, EU, AMBER, 10)}
		${label(400, 48, "Urlaubsräume auf Europas Karte", PLUM_SOFT, PLUM)}
		${label(400, 358, "Tippe eine Urlaubsform an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${geoDot(11.4, 47.3, EU, BLUE, 12)}
		${label(476, 174, "Alpen & Tirol", BLUE_SOFT, BLUE)}
		${label(476, 250, "Reliefkarte: Höhe & Pisten", PAPER, INK)}
		${label(400, 358, "Wintersport & Sommerwandern im Gebirge", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"2",
		`${geoDot(-4.4, 36.7, EU, AMBER, 12)}${geoDot(25.1, 35.2, EU, AMBER, 12)}
		${label(178, 294, "Costa del Sol", AMBER_SOFT, AMBER)}
		${label(614, 304, "Kreta (Sommer)", AMBER_SOFT, AMBER)}
		${label(400, 50, "Mittelmeerküste: Strände & Badeurlaub", AMBER_SOFT, AMBER)}`,
	)}
	${when(
		"3",
		`${geoDot(2.35, 48.86, EU, PLUM, 11)}${geoDot(2.17, 41.38, EU, PLUM, 11)}${geoDot(16.37, 48.2, EU, PLUM, 11)}
		${label(184, 176, "Paris (Museen)", PLUM_SOFT, PLUM)}
		${label(184, 286, "Barcelona (Stadt + Meer)", PLUM_SOFT, PLUM)}
		${label(602, 224, "Wien (Kultur)", PLUM_SOFT, PLUM)}
		${label(400, 358, "Beide Buchungen: nachhaltig!", GREEN_SOFT, GREEN)}`,
	)}`,
};

/** Lesson 22 (tourismus-folgen): Economic, ecological & social impacts in Alpine winter vs. Mediterranean summer. */
export const tourismImpactScene: Picture = {
	label:
		"Folgen von Wintertourismus in den Alpen und Sommertourismus am Mittelmeer nach Wirtschaft, Umwelt und Alltag der Bevölkerung",
	art: `${when(
		"0",
		`${deskBg("#e6f2fa", "#c2a882")}
		${peak(200, 318, 170, 180)}
		<rect x="420" y="220" width="380" height="98" fill="#4fa2d4"/>
		<path d="M420 278C520 250 660 250 800 264V318H420Z" fill="#f0d386"/>
		${sun(708, 78, 30)}
		${label(176, 74, "Winter · Alpen", BLUE_SOFT, BLUE)}
		${label(590, 74, "Sommer · Meer", AMBER_SOFT, AMBER)}
		${label(400, 358, "Tippe eine Region an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${deskBg("#dcecf8", "#b0bcc8")}
		${peak(186, 318, 166, 200)}
		${label(540, 96, "Alpen: Arbeit & Bergbahnen", GREEN_SOFT, GREEN)}
		${label(540, 176, "Beschneiung: Wasser & Strom", RED_SOFT, RED)}
		${label(540, 256, "Schneesicherheit wird riskanter", AMBER_SOFT, AMBER)}
		${label(400, 358, "Ausweg: Sommer & Bus/Bahn", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"2",
		`${seaBg("#b2ddf2", "#4c98c8")}
		${sun(122, 82, 34)}
		${label(512, 96, "Küste: Einkommen & Hotels", GREEN_SOFT, GREEN)}
		${label(512, 176, "Hoher Wasserbedarf im Sommer!", RED_SOFT, RED)}
		${label(512, 256, "Wohnraum für Anwohnende knapp", PLUM_SOFT, PLUM)}
		${label(400, 358, "Auch Gesamtverbrauch prüfen!", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`${deskBg("#eef4f7", "#c4a880")}
		${box(38, 96, 224, 194, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(288, 96, 224, 194, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(538, 96, 224, 194, PLUM_SOFT, 16, `stroke="${PLUM}" stroke-width="5"`)}
		${label(150, 158, "Wirtschaft", PAPER, GREEN)}${label(150, 232, "Jobs", PAPER, INK)}
		${label(400, 158, "Umwelt", PAPER, BLUE)}${label(400, 232, "Wasser", PAPER, INK)}
		${label(650, 158, "Alltag", PAPER, PLUM)}${label(650, 232, "Wohnen", PAPER, INK)}
		${label(400, 48, "Erst getrennt prüfen – dann abwägen!", PAPER, INK)}
		${label(400, 358, "Alle drei Bereiche beachten", TEAL_SOFT, TEAL)}`,
	)}`,
};

/** Lesson 23 (reiseplanung): Munich -> Innsbruck air distance vs. real route, train vs. car & accessibility. */
export const travelPlanScene: Picture = {
	label:
		"Reiseplanung München nach Innsbruck auf der Alpenkarte: Vergleich von Luftlinie, echter Verkehrsstrecke, Bahn gegen Auto und Barrierefreiheit",
	art: `${mapLayer(ALPS, "eu-trip", {
		land: "#e0ebd5",
		highlight: { DEU: "#f5e6bd", AUT: "#d5e9f5" },
	})}
	${geoDot(11.57, 48.14, ALPS, BLUE, 12)}
	${geoDot(11.39, 47.27, ALPS, RED, 12)}
	${when(
		"0",
		`${geoPath([[11.57, 48.14], [11.39, 47.27]], ALPS, `stroke="${AMBER}" stroke-width="7" stroke-dasharray="10 8"`)}
		${geoPath([[11.57, 48.14], [12.12, 47.86], [12.17, 47.58], [11.86, 47.42], [11.39, 47.27]], ALPS, `stroke="${BLUE}" stroke-width="9" stroke-linecap="round"`)}
		${label(222, 108, "München (Start)", BLUE_SOFT, BLUE)}
		${label(222, 246, "Innsbruck (Ziel)", RED_SOFT, RED)}
		${label(614, 180, "Strecke über Täler", BLUE_SOFT, BLUE)}
		${label(400, 358, "Luftlinie ≠ echte Fahrstrecke", AMBER_SOFT, AMBER)}`,
	)}
	${when(
		"1",
		`${box(44, 72, 336, 224, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(420, 72, 336, 224, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(212, 134, "Volle Bahn", PAPER, GREEN)}
		${label(212, 212, "wenig CO₂/Pers.", PAPER, INK)}
		${label(588, 134, "Leeres Auto", PAPER, AMBER)}
		${label(588, 212, "mehr CO₂/Pers.", PAPER, INK)}
		${label(400, 358, "Zeit, Kosten & Umwelt prüfen", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${box(48, 68, 704, 228, PAPER, 16, `stroke="${TEAL}" stroke-width="5"`)}
		${label(212, 132, "1. Karte & Bild", BLUE_SOFT, BLUE)}
		${label(588, 132, "2. Fahrplan", AMBER_SOFT, AMBER)}
		${label(212, 224, "3. Stufenarm", GREEN_SOFT, GREEN)}
		${label(588, 224, "4. Quellen", PLUM_SOFT, PLUM)}
		${label(400, 358, "Erst wenn es für alle passt!", GREEN_SOFT, GREEN)}`,
	)}`,
};
