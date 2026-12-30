// LB 1 — Europa: Naturraum, Staaten & Teilräume, Europa im Alltag, Länderporträt.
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
import { arrow, box, deskBg } from "./props";

const EU = BOUNDS.europe;
const EAST = BOUNDS.europeEast;

/** Lesson 1 (europa-natur): Real Natural Earth Europe physical structure — mountains, rivers, seas, Ural. */
export const europeMapScene: Picture = {
	label:
		"Vereinfachte Europakarte mit Gebirgen (Alpen, Pyrenäen, Skanden, Ural), Flüssen (Donau, Rhein) und angrenzenden Meeren",
	art: `${mapLayer(EU, "eu-nat", { land: "#dcebd0", sea: "#bfe0f5" })}
	${when(
		"0",
		`${geoPath([[6, 44.6], [9.6, 46.6], [15.4, 47.5]], EU, `stroke="${AMBER}" stroke-width="10" stroke-linecap="round"`)}
		${geoPath([[8.5, 48], [13.5, 48.6], [19, 47.5], [25.5, 43.7], [29.7, 45.1]], EU, `stroke="${BLUE}" stroke-width="7" stroke-linecap="round"`)}
		${geoPath([[9.5, 46.7], [7.6, 47.6], [8.2, 49.4], [4.4, 52]], EU, `stroke="${BLUE}" stroke-width="7" stroke-linecap="round"`)}
		${geoPath([[58, 52], [59.3, 57], [59.5, 62], [63.5, 67]], EU, `stroke="${RED}" stroke-width="9" stroke-dasharray="14 8" stroke-linecap="round"`)}
		${label(178, 52, "Atlantik", BLUE_SOFT, BLUE)}
		${label(400, 354, "Tippe eine Kartenebene an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${geoPath([[6, 44.6], [9.6, 46.6], [15.4, 47.5]], EU, `stroke="${AMBER}" stroke-width="12" stroke-linecap="round"`)}
		${geoPath([[-1.8, 43.1], [0.5, 42.7], [3, 42.5]], EU, `stroke="${AMBER}" stroke-width="11" stroke-linecap="round"`)}
		${geoPath([[7.5, 61], [13, 65], [19, 68.4]], EU, `stroke="${AMBER}" stroke-width="11" stroke-linecap="round"`)}
		${label(412, 68, "Skanden (Norden)", AMBER_SOFT, AMBER)}
		${label(144, 274, "Pyrenäen", AMBER_SOFT, AMBER)}
		${label(560, 250, "Alpen (südl. Bayern)", AMBER_SOFT, AMBER)}
		${label(400, 356, "Gebirge gliedern Europa", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${geoPath([[8.5, 48], [13.5, 48.6], [19, 47.5], [25.5, 43.7], [29.7, 45.1]], EU, `stroke="${BLUE}" stroke-width="10" stroke-linecap="round"`)}
		${geoPath([[9.5, 46.7], [7.6, 47.6], [8.2, 49.4], [4.4, 52]], EU, `stroke="${TEAL}" stroke-width="10" stroke-linecap="round"`)}
		${geoDot(4.4, 52, EU, TEAL, 11)}
		${geoDot(29.7, 45.1, EU, BLUE, 11)}
		${label(214, 152, "Rhein → Nordsee", TEAL_SOFT, TEAL)}
		${label(580, 276, "Donau → Schwarzes Meer", BLUE_SOFT, BLUE)}
		${label(400, 356, "Rhein fließt nordwärts · Donau ostwärts", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${label(400, 48, "Nordpolarmeer (Norden)", BLUE_SOFT, BLUE)}
		${label(134, 214, "Atlantik (W)", BLUE_SOFT, BLUE)}
		${label(384, 344, "Mittelmeer (Süden)", BLUE_SOFT, BLUE)}
		${label(654, 266, "Schwarzes Meer", TEAL_SOFT, TEAL)}`,
	)}
	${when(
		"4",
		`${geoPath([[58, 52], [59.3, 57], [59.5, 62], [63.5, 67]], EU, `stroke="${RED}" stroke-width="12" stroke-dasharray="14 8" stroke-linecap="round"`)}
		${label(284, 186, "Europa (Westteil Eurasiens)", GREEN_SOFT, GREEN)}
		${label(650, 108, "Ural (vereinbart)", RED_SOFT, RED)}
		${label(400, 356, "Ostgrenze = Vereinbarung", RED_SOFT, RED)}`,
	)}`,
};

/** Lesson 2 (europa-staaten): Sub-regions, selected capitals & transcontinental states (Russia, Turkey). */
export const europeRegionsScene: Picture = {
	label:
		"Europakarte mit Teilräumen (Nord-, West-, Mittel-, Süd- und Osteuropa) sowie Russland und Türkei auf zwei Kontinenten",
	art: `${when(
		"0 1 2 3",
		`${mapLayer(EU, "eu-reg", {
			land: "#e3ebd9",
			highlight: {
				NOR: "#bfe2f5",
				SWE: "#bfe2f5",
				FRA: "#d5e8d4",
				IRL: "#d5e8d4",
				DEU: "#f7e5b7",
				POL: "#f7e5b7",
				ESP: "#f8d4c4",
				ITA: "#f8d4c4",
				GRC: "#f8d4c4",
			},
		})}`,
	)}
	${when(
		"0",
		`${label(400, 50, "Teilräume nach Lage einteilen", BLUE_SOFT, BLUE)}
		${label(400, 356, "Tippe einen Teilraum an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${geoDot(10.75, 59.9, EU, BLUE, 10)}${geoDot(18.07, 59.3, EU, BLUE, 10)}
		${label(186, 86, "Oslo (Norwegen)", BLUE_SOFT, BLUE)}
		${label(560, 176, "Stockholm (östl. Oslo)", BLUE_SOFT, BLUE)}
		${label(400, 356, "Nordeuropa: Skandinavische Halbinsel", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${geoDot(2.35, 48.86, EU, GREEN, 10)}${geoDot(13.4, 52.52, EU, AMBER, 10)}${geoDot(21.01, 52.23, EU, AMBER, 10)}
		${label(172, 232, "Paris (West)", GREEN_SOFT, GREEN)}
		${label(404, 134, "Berlin (Mitte)", AMBER_SOFT, AMBER)}
		${label(624, 214, "Warschau (Mitte)", AMBER_SOFT, AMBER)}
		${label(400, 356, "Einteilung je nach Kriterium", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${geoDot(-3.7, 40.42, EU, RED, 10)}${geoDot(12.5, 41.9, EU, RED, 10)}${geoDot(23.73, 37.98, EU, RED, 10)}
		${label(150, 294, "Madrid", RED_SOFT, RED)}
		${label(402, 272, "Rom", RED_SOFT, RED)}
		${label(632, 306, "Athen", RED_SOFT, RED)}
		${label(400, 50, "Südeuropa am Mittelmeer", RED_SOFT, RED)}`,
	)}
	${when(
		"4",
		`${mapLayer(EAST, "eu-east", {
			land: "#e3ebd9",
			highlight: { RUS: "#f5d7c6", TUR: "#f7e3b2", UKR: "#d6e8d4" },
		})}
		${geoDot(37.62, 55.75, EAST, RED, 11)}
		${geoDot(28.98, 41.01, EAST, BLUE, 11)}
		${geoDot(32.86, 39.93, EAST, AMBER, 11)}
		${label(524, 106, "Moskau (in Europa)", RED_SOFT, RED)}
		${label(208, 196, "Istanbul (Bosporus)", BLUE_SOFT, BLUE)}
		${label(580, 286, "Ankara (Asien)", AMBER_SOFT, AMBER)}
		${label(384, 360, "Hauptstadt ≠ gesamtes Staatsgebiet!", PAPER, INK)}`,
	)}`,
};

/** Lesson 3 (europa-alltag): EU, Euro, Schengen (incl. Switzerland) & local survey bar chart. */
export const euEverydayScene: Picture = {
	label:
		"Europa im Alltag: Euro-Währung, Schengen-Binnengrenze, Städtepartnerschaft und Balkendiagramm einer Schulort-Zählung",
	art: `${deskBg("#eef4fa", "#d2b58e")}
	${when(
		"0",
		`${box(44, 96, 220, 194, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(290, 96, 220, 194, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(536, 96, 220, 194, AMBER_SOFT, 16, `stroke="${AMBER}" stroke-width="5"`)}
		${label(154, 162, "Euro", PAPER, BLUE)}${label(154, 232, "Währung", PAPER, INK)}
		${label(400, 162, "Schengen", PAPER, GREEN)}${label(400, 232, "Reisen", PAPER, INK)}
		${label(646, 162, "Alltag", PAPER, AMBER)}${label(646, 232, "Austausch", PAPER, INK)}
		${label(400, 48, "EU, Euro & Schengen unterscheiden", BLUE_SOFT, BLUE)}
		${label(400, 356, "Tippe einen Bereich an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<circle cx="176" cy="184" r="76" fill="#f7d560" stroke="#9e6d12" stroke-width="7"/>
		<circle cx="176" cy="184" r="52" fill="#e1e8f0" stroke="#9e6d12" stroke-width="4"/>
		<path d="M200 160A34 34 0 1 0 200 208M144 176H190M144 192H186" fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round"/>
		${label(536, 114, "Euro: gemeinsame Währung", BLUE_SOFT, BLUE)}
		${label(536, 192, "München ↔ Salzburg: kein Tausch", PAPER, INK)}
		${label(536, 268, "Nicht alle EU-Staaten haben €", AMBER_SOFT, AMBER)}
		${label(400, 356, "Euro = Geld, nicht Grenzen", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${box(56, 112, 316, 168, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(428, 112, 316, 168, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${label(214, 162, "EU-Staaten", PAPER, GREEN)}${label(214, 228, "27 Mitglieder", PAPER, INK)}
		${label(586, 162, "Schengen-Raum", PAPER, BLUE)}${label(586, 228, "z. B. + Schweiz", PAPER, INK)}
		${label(400, 48, "Meist offene Binnengrenzen", GREEN_SOFT, GREEN)}
		${label(400, 356, "Zeitweise Kontrollen bleiben möglich", AMBER_SOFT, AMBER)}`,
	)}
	${when(
		"3",
		`${box(72, 28, 656, 276, PAPER, 16, 'stroke="#7e94a4" stroke-width="4"')}
		<path d="M164 268H680M164 78V268" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
		<rect x="214" y="138" width="90" height="130" rx="6" fill="${BLUE}"/>
		<rect x="374" y="178" width="90" height="90" rx="6" fill="${GREEN}"/>
		<rect x="534" y="208" width="90" height="60" rx="6" fill="${AMBER}"/>
		${label(238, 74, "Läden: 6", BLUE_SOFT, BLUE)}
		${label(426, 146, "Schilder: 4", GREEN_SOFT, GREEN)}
		${label(608, 218, "Partner: 3", AMBER_SOFT, AMBER)}
		${label(400, 356, "Schild ≠ Herkunft · nur Angebot gezählt!", RED_SOFT, RED)}`,
	)}`,
};

/** Lesson 4 (europa-laenderprojekt): Building a verifiable year-long country poster (example: Spain). */
export const dossierScene: Picture = {
	label:
		"Aufbau eines überprüfbaren Länderporträts am Beispiel Spanien: Grundkarte, Fachfrage, Quelle mit Datum und Plakat",
	art: `${deskBg("#f5f1e8", "#c8a06d")}
	${box(48, 28, 704, 282, PAPER, 16, 'stroke="#b5a382" stroke-width="5"')}
	${when(
		"0",
		`${box(64, 62, 336, 212, BLUE_SOFT, 12, `stroke="${BLUE}" stroke-width="4"`)}
		${label(232, 134, "1. Grundkarte", PAPER, BLUE)}
		${label(232, 208, "Madrid · Lage", PAPER, INK)}
		${label(592, 168, "Jahr im Blick!", AMBER_SOFT, AMBER)}
		${label(400, 356, "Länderporträt Schritt für Schritt", PAPER, INK)}`,
	)}
	${when(
		"1",
		`${box(64, 62, 304, 212, BLUE_SOFT, 12, `stroke="${BLUE}" stroke-width="4"`)}
		${box(392, 62, 344, 212, AMBER_SOFT, 12, `stroke="${AMBER}" stroke-width="4"`)}
		${label(216, 134, "Spanien", PAPER, BLUE)}
		${label(216, 206, "Küste · Berge", PAPER, INK)}
		${label(564, 134, "2. Fachfrage", PAPER, AMBER)}
		${label(564, 206, "Bewässerung?", PAPER, INK)}
		${label(400, 356, "Zwei Karten liefern Hinweise", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${box(64, 62, 320, 212, GREEN_SOFT, 12, `stroke="${GREEN}" stroke-width="4"`)}
		${box(416, 62, 320, 212, PLUM_SOFT, 12, `stroke="${PLUM}" stroke-width="4"`)}
		${label(224, 134, "3. Quellen", PAPER, GREEN)}
		${label(224, 206, "Ort & Datum", PAPER, INK)}
		${label(576, 134, "Ursache?", PAPER, PLUM)}
		${label(576, 206, "Daten prüfen!", PAPER, INK)}
		${label(400, 356, "Ohne Quelle ist ein Befund nicht prüfbar", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`${box(80, 56, 200, 224, BLUE_SOFT, 12, `stroke="${BLUE}" stroke-width="4"`)}
		${box(300, 56, 200, 224, GREEN_SOFT, 12, `stroke="${GREEN}" stroke-width="4"`)}
		${box(520, 56, 200, 224, AMBER_SOFT, 12, `stroke="${AMBER}" stroke-width="4"`)}
		${label(180, 128, "Karte", PAPER, BLUE)}${label(180, 204, "Ort", PAPER, INK)}
		${label(400, 128, "Diagramm", PAPER, GREEN)}${label(400, 204, "Befund", PAPER, INK)}
		${label(620, 128, "Quellen", PAPER, AMBER)}${label(620, 204, "Offen?", PAPER, INK)}
		${arrow(282, 166, 298, 166, INK, 6)}${arrow(502, 166, 518, 166, INK, 6)}
		${label(400, 356, "4. Plakat an der Karte zeigen!", GREEN_SOFT, GREEN)}`,
	)}`,
};
