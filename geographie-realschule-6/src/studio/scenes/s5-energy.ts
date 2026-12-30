// LB 5 — Energie: Energiequellen in Europa, NordLink, Energie in Schule & Haushalt.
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
import { at, type Picture, when } from "./picture";
import { arrow, box, deskBg, sun, turbine } from "./props";

const EU = BOUNDS.europe;
const NS = BOUNDS.northSea;

/** Lesson 18 (energiequellen): European fossil vs. renewable sources mapped to Natural Earth Europe. */
export const energySourcesScene: Picture = {
	label:
		"Europakarte der Energiequellen: Nordsee (Erdöl, Erdgas, Wind), Norwegen (Wasserkraft) und Südspanien (Sonne)",
	art: `${mapLayer(EU, "eu-en", {
		land: "#e0ebd5",
		highlight: { NOR: "#c0e2f7", ESP: "#fbe3b0", DEU: "#dcead4" },
	})}
	${when(
		"0",
		`${geoDot(2, 57, EU, RED, 11)}${geoDot(8, 60.5, EU, BLUE, 11)}${geoDot(-4, 37.5, EU, AMBER, 11)}
		${label(400, 48, "Fossil vs. erneuerbar in Europa", BLUE_SOFT, BLUE)}
		${label(400, 358, "Tippe eine Energieart an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${geoDot(2, 57, EU, RED, 12)}
		${label(224, 114, "Nordsee: Öl & Gas", RED_SOFT, RED)}
		${label(460, 224, "Begrenzt · setzt CO₂ frei", RED_SOFT, RED)}
		${label(400, 358, "Fossil: extrem langsam entstanden", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${geoDot(2, 57, EU, TEAL, 11)}${geoDot(8, 60.5, EU, BLUE, 11)}${geoDot(-4, 37.5, EU, AMBER, 11)}
		${label(150, 178, "Küste: Wind", TEAL_SOFT, TEAL)}
		${label(556, 94, "Norwegen: Wasserkraft", BLUE_SOFT, BLUE)}
		${label(250, 276, "Südspanien: Sonne", AMBER_SOFT, AMBER)}
		${label(400, 358, "Standort: Wind, Wasser & Sonne", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"3",
		`${at(166, 286, turbine(1.05))}${sun(642, 112, 34)}
		${label(426, 134, "Erneuerbar ≠ ohne Folgen!", AMBER_SOFT, AMBER)}
		${label(426, 214, "Braucht Platz, Rohstoffe & Speicher", PAPER, INK)}
		${label(400, 358, "Standort, Kosten & Natur prüfen", PAPER, INK)}`,
	)}`,
};

/** Lesson 19 (nordlink): Real North Sea map showing Wilster <-> Tonstad/Ertsmyra bidirectional power flow. */
export const nordlinkScene: Picture = {
	label:
		"Nordseekarte der Stromleitung NordLink zwischen Wilster in Deutschland und Tonstad in Norwegen mit wechselnder Stromrichtung",
	art: `${mapLayer(NS, "eu-nl", {
		land: "#e0ebd5",
		sea: "#b8dcf2",
		highlight: { DEU: "#f5e6bd", NOR: "#cce5f4" },
	})}
	${geoPath([[9.37, 53.92], [8.5, 54.4], [5.4, 56.5], [5.9, 58.2], [6.72, 58.66]], NS, `stroke="${AMBER}" stroke-width="10" stroke-linecap="round"`)}
	${geoDot(9.37, 53.92, NS, BLUE, 12)}
	${geoDot(6.72, 58.66, NS, GREEN, 12)}
	${when(
		"0",
		`${label(602, 118, "Tonstad (Norwegen)", GREEN_SOFT, GREEN)}
		${label(602, 272, "Wilster (Deutschland)", BLUE_SOFT, BLUE)}
		${label(176, 186, "NordLink (Strom)", AMBER_SOFT, AMBER)}
		${label(400, 358, "Tippe eine Stromrichtung an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${arrow(430, 260, 344, 152, TEAL, 11)}
		${label(610, 108, "Nach Norwegen ↑", GREEN_SOFT, GREEN)}
		${label(196, 198, "Viel Wind in D!", TEAL_SOFT, TEAL)}
		${label(400, 358, "Windstrom fließt nach Norwegen", TEAL_SOFT, TEAL)}`,
	)}
	${when(
		"2",
		`${arrow(344, 152, 430, 260, BLUE, 11)}
		${label(610, 108, "Wasserkraft (NO) ↓", BLUE_SOFT, BLUE)}
		${label(196, 198, "Bedarf in D!", AMBER_SOFT, AMBER)}
		${label(400, 358, "Norwegen liefert Wasserkraft", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"3",
		`${box(44, 62, 712, 232, PAPER, 16, `stroke="${INK}" stroke-width="4"`)}
		${label(196, 128, "Kabel = Strom", BLUE_SOFT, BLUE)}
		${label(590, 128, "Pipeline = Gas/Öl", AMBER_SOFT, AMBER)}
		${label(400, 224, "Ökon. · Ökol. · Sozial abwägen", GREEN_SOFT, GREEN)}
		${label(400, 358, "Kosten, Natur & Menschen prüfen", PAPER, INK)}`,
	)}`,
};

/** Lesson 20 (energie-vor-ort): Interactive wattage × hours lamp energy calculator (60 W vs. 10 W over 5 h). */
export const energyCalcScene: Picture = {
	label:
		"Rechner für elektrischen Energieverbrauch (kW mal Stunden = kWh): Vergleich einer 60-W-Lampe und einer 10-W-Lampe sowie Schulversorgung",
	art: `${deskBg("#f0f4f8", "#c2a178")}
	${when(
		"0",
		`${box(54, 42, 692, 262, PAPER, 16, `stroke="${AMBER}" stroke-width="5"`)}
		<rect x="116" y="136" width="540" height="44" rx="8" fill="#f0a824"/>
		<rect x="116" y="216" width="90" height="44" rx="8" fill="${GREEN}"/>
		${label(400, 88, "5 Stunden Betrieb: 60 W vs. 10 W", AMBER_SOFT, AMBER)}
		${label(524, 238, "10 W: 0,05 kWh", GREEN_SOFT, GREEN)}
		${label(400, 358, "60 W: 0,30 · spart 0,25 kWh!", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"1",
		`${box(54, 42, 692, 262, PAPER, 16, `stroke="${BLUE}" stroke-width="5"`)}
		<rect x="116" y="136" width="240" height="44" rx="8" fill="${BLUE}"/>
		<rect x="116" y="216" width="480" height="44" rx="8" fill="${RED}"/>
		${label(400, 88, "Gleiche Leistung · doppelte Laufzeit", BLUE_SOFT, BLUE)}
		${label(512, 158, "3 h → 0,3 kWh", BLUE_SOFT, BLUE)}
		${label(400, 358, "Doppelte Zeit = 0,6 kWh (2×)!", RED_SOFT, RED)}`,
	)}
	${when(
		"2",
		`${box(38, 102, 218, 186, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${box(290, 102, 220, 186, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(544, 102, 218, 186, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${arrow(258, 195, 288, 195, INK, 6)}${arrow(512, 195, 542, 195, INK, 6)}
		${label(147, 158, "Quelle", PAPER, AMBER)}${label(147, 232, "Sonne", PAPER, INK)}
		${label(400, 158, "Weg", PAPER, BLUE)}${label(400, 232, "Netz", PAPER, INK)}
		${label(653, 158, "Nutzung", PAPER, GREEN)}${label(653, 232, "Licht", PAPER, INK)}
		${label(400, 48, "Schulenergie sauber trennen", BLUE_SOFT, BLUE)}
		${label(400, 358, "Wärme- & Stromzähler trennen!", PAPER, INK)}`,
	)}`,
};
