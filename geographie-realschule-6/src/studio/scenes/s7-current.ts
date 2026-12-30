// LB 7 — Aktuelle geographische Fragestellung: Kreta-Fall (Okt. 2026), Quellen & Urteil.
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
import { BOUNDS, geoDot, mapLayer } from "./map-bg";
import { type Picture, when } from "./picture";
import { arrow, box, deskBg } from "./props";

const GRC = BOUNDS.greeceCrete;
const CRE = BOUNDS.crete;

/** Lesson 24 (aktuelles-quellen): Real Greece & Crete map (Oct 2026 case) + source check. */
export const creteMapScene: Picture = {
	label:
		"Orientierungskarte Griechenland und Kreta im östlichen Mittelmeer mit den im Oktober 2026 gemeldeten Orten Zoniana, Iraklio und Palaikastro sowie Quellenvergleich",
	art: `${when(
		"0",
		`${mapLayer(GRC, "eu-grc", {
			land: "#e0ebd5",
			sea: "#b8dcf2",
			highlight: { GRC: "#f5e1b8" },
		})}
		${geoDot(23.73, 38.0, GRC, BLUE, 11)}${geoDot(25.13, 35.34, GRC, RED, 12)}
		${label(210, 154, "Athen (Festland)", BLUE_SOFT, BLUE)}
		${label(210, 276, "Kreta (östl. Mittelmeer)", RED_SOFT, RED)}
		${label(400, 358, "Erst verorten – dann fragen!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${mapLayer(CRE, "eu-cre", {
			land: "#e5ebd2",
			sea: "#b8dcf2",
			highlight: { GRC: "#d8e9c8" },
		})}
		${geoDot(24.83, 35.3, CRE, RED, 11)}
		${geoDot(25.13, 35.34, CRE, BLUE, 11)}
		${geoDot(26.25, 35.2, CRE, AMBER, 11)}
		${label(166, 98, "Zoniana", RED_SOFT, RED)}
		${label(450, 98, "Iraklio", BLUE_SOFT, BLUE)}
		${label(650, 266, "Palaikastro", AMBER_SOFT, AMBER)}
		${label(400, 358, "Okt. 2026: Orientierungskarte", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${deskBg("#eef3f8", "#c2a278")}
		${box(44, 72, 336, 220, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(420, 72, 336, 220, PLUM_SOFT, 16, `stroke="${PLUM}" stroke-width="5"`)}
		${label(200, 134, "Fachquelle", PAPER, BLUE)}
		${label(200, 214, "Karte & Daten", PAPER, INK)}
		${label(600, 134, "Medien", PAPER, PLUM)}
		${label(600, 214, "Alltagsfolgen", PAPER, INK)}
		${label(400, 358, "Urheber, Datum & Quelle prüfen", GREEN_SOFT, GREEN)}`,
	)}`,
};

/** Lesson 25 (aktuelles-urteil): Separating observation, explanation, balanced judgment & missing evidence. */
export const judgmentScene: Picture = {
	label:
		"Aufbau einer geographischen Präsentation und Bewertung: Ort und Datum, Beobachtung, räumliche Erklärung und abgewogenes Urteil mit offenen Fragen",
	art: `${deskBg("#eef2f8", "#bfa078")}
	${when(
		"0",
		`${box(44, 90, 220, 198, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(290, 90, 220, 198, TEAL_SOFT, 16, `stroke="${TEAL}" stroke-width="5"`)}
		${box(536, 90, 220, 198, PLUM_SOFT, 16, `stroke="${PLUM}" stroke-width="5"`)}
		${arrow(266, 189, 288, 189, INK, 6)}${arrow(512, 189, 534, 189, INK, 6)}
		${label(154, 154, "1. Befund", PAPER, BLUE)}${label(154, 228, "Beleg", PAPER, INK)}
		${label(400, 154, "2. Grund", PAPER, TEAL)}${label(400, 228, "Raum", PAPER, INK)}
		${label(646, 154, "3. Urteil", PAPER, PLUM)}${label(646, 228, "Abwägen", PAPER, INK)}
		${label(400, 44, "Sauber trennen am Beispiel", PAPER, INK)}
		${label(400, 358, "Tippe Schritt für Schritt!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${box(64, 84, 672, 206, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${label(400, 146, "Beobachtung (Okt. 2026 · Kreta)", PAPER, BLUE)}
		${label(400, 226, "Starkregen & Brückenschaden", PAPER, INK)}
		${label(400, 358, "Ort, Datum & belegter Befund", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${box(64, 84, 672, 206, TEAL_SOFT, 16, `stroke="${TEAL}" stroke-width="5"`)}
		${label(400, 146, "Räumliche Erklärung (plausibel)", PAPER, TEAL)}
		${label(400, 226, "Wasser sammelt sich in Tälern", PAPER, INK)}
		${label(400, 358, "Genau prüfen: Geländekarte!", AMBER_SOFT, AMBER)}`,
	)}
	${when(
		"3",
		`${box(44, 78, 336, 212, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(420, 78, 336, 212, RED_SOFT, 16, `stroke="${RED}" stroke-width="5"`)}
		${label(200, 138, "Wirkung", PAPER, GREEN)}
		${label(200, 218, "Schützt Leute", PAPER, INK)}
		${label(600, 138, "Grenze", PAPER, RED)}
		${label(600, 218, "Kein Bauschutz", PAPER, INK)}
		${label(400, 358, "Kriterium + Beleg + Grenzen!", PLUM_SOFT, PLUM)}`,
	)}`,
};
