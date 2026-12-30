// Companion diagrams embedded directly into bonus tasks that refer to tables,
// graphs, levers, or proportional stopping-distance bars. Font sizes >= 42
// guarantee >= 14 px even inside padded mobile task cards at 320 px width.
import {
	AMBER,
	AMBER_SOFT,
	BLUE,
	BLUE_SOFT,
	GREEN,
	GREEN_SOFT,
	INDIGO,
	INDIGO_SOFT,
	INK,
	label,
	PAPER,
	RED,
	RED_SOFT,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import type { Picture } from "./picture";
import { box } from "./props";

export const bonusTempTablePic: Picture = {
	label:
		"Messreihe Lösezeit von Salz: 20 Grad Celsius 120 Sekunden, 40 Grad Celsius 75 Sekunden, 60 Grad Celsius 40 Sekunden",
	art: `<rect width="800" height="400" fill="#eef6f8"/>
	${box(56, 30, 688, 340, PAPER, 16, 'stroke="#7b94a2" stroke-width="5"')}
	${label(232, 90, "Temperatur", TEAL_SOFT, TEAL, 42)}
	${label(568, 90, "Lösezeit", BLUE_SOFT, BLUE, 42)}
	<path d="M84 134H716M400 50V350" stroke="#c3d2dc" stroke-width="4"/>
	${label(232, 178, "20 °C", PAPER, INK, 42)}${label(568, 178, "120 s", PAPER, INK, 42)}
	${label(232, 250, "40 °C", PAPER, INK, 42)}${label(568, 250, "75 s", PAPER, INK, 42)}
	${label(232, 322, "60 °C", PAPER, INK, 42)}${label(568, 322, "40 s", PAPER, INK, 42)}`,
};

export const bonusSpringPic: Picture = {
	label:
		"Wertetabelle der Modellfeder: 1 N ergibt 2 cm, 2 N ergibt 4 cm, 3 N ergibt 6 cm",
	art: `<rect width="800" height="400" fill="#f9efe6"/>
	${box(56, 30, 688, 340, PAPER, 16, 'stroke="#9c7e62" stroke-width="5"')}
	${label(232, 90, "Kraft F", AMBER_SOFT, AMBER, 42)}
	${label(568, 90, "Dehnung", BLUE_SOFT, BLUE, 42)}
	<path d="M84 134H716M400 50V350" stroke="#d8c8b6" stroke-width="4"/>
	${label(232, 178, "1 N", PAPER, INK, 42)}${label(568, 178, "2 cm", PAPER, INK, 42)}
	${label(232, 250, "2 N", PAPER, INK, 42)}${label(568, 250, "4 cm", PAPER, INK, 42)}
	${label(232, 322, "3 N", PAPER, INK, 42)}${label(568, 322, "6 cm", PAPER, INK, 42)}`,
};

export const bonusGraphPic: Picture = {
	label:
		"Weg-Zeit-Diagramm mit drei Abschnitten: Anstieg auf 12 m in 4 s, Pause von 4 s bis 7 s, steilerer Anstieg auf 30 m bis 10 s",
	art: `<rect width="800" height="400" fill="#eceffa"/>
	${box(52, 26, 696, 348, PAPER, 16, 'stroke="#6f7e92" stroke-width="5"')}
	<path d="M132 70V288H694" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
	<path d="M132 212H682M132 94H682" stroke="#dce2f0" stroke-width="3"/>
	<path d="M132 288L332 212H480L632 94" fill="none" stroke="${INDIGO}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
	<g fill="${INDIGO}"><circle cx="332" cy="212" r="10"/><circle cx="480" cy="212" r="10"/><circle cx="632" cy="94" r="10"/></g>
	${label(210, 172, "A: 0–4 s", BLUE_SOFT, BLUE, 42)}
	${label(406, 152, "B: 4–7 s", AMBER_SOFT, AMBER, 42)}
	${label(606, 198, "C: 7–10 s", GREEN_SOFT, GREEN, 42)}
	${label(406, 336, "Weg: 12 m → 12 m → 30 m", PAPER, INK, 42)}`,
};

export const bonusStopComparePic: Picture = {
	label:
		"Maßstäblicher Balkenvergleich des Anhaltewegs bei 30 km/h (18 m) und 60 km/h (54 m)",
	art: `<rect width="800" height="400" fill="#eceffa"/>
	${box(44, 26, 712, 348, PAPER, 16, 'stroke="#6f7e92" stroke-width="5"')}
	${label(400, 76, "30 vs. 60 km/h (maßstäblich)", INDIGO_SOFT, INDIGO, 42)}
	<rect x="96" y="132" width="90" height="54" rx="8" fill="#e6a228" stroke="${INK}" stroke-width="4"/>
	<rect x="186" y="132" width="90" height="54" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4"/>
	${label(512, 159, "30 km/h: 9 + 9 = 18 m", GREEN_SOFT, GREEN, 42)}
	<rect x="96" y="218" width="180" height="54" rx="8" fill="#e6a228" stroke="${INK}" stroke-width="4"/>
	<rect x="276" y="218" width="360" height="54" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4"/>
	${label(400, 326, "60 km/h: 18 + 36 = 54 m", RED_SOFT, RED, 42)}`,
};
