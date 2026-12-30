// Companion bonus diagrams (800×400, label size >= 40 so text stays >= 14 px
// even inside .task-diagram on a 320 px phone screen, and stays inside boxes!).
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
} from "./ink";
import type { Picture } from "./picture";
import { box } from "./props";

/** Bonus diagram for klimadiagramm: annual min/max comparison (pills fit well inside boxes). */
export const bonusClimateDiagram: Picture = {
	label:
		"Klimatabelle mit Temperaturwerten für Atlantik (5 °C bis 18 °C) und Mittelmeer (9 °C bis 26 °C) zum Berechnen der Temperaturspanne",
	art: `<rect width="800" height="400" fill="#eef5f8"/>
	${box(18, 18, 764, 364, PAPER, 18, `stroke="${BLUE}" stroke-width="5"`)}
	${label(400, 72, "Kältester & wärmster Monat", BLUE_SOFT, BLUE, 40)}
	${box(36, 128, 728, 100, BLUE_SOFT, 14, `stroke="${BLUE}" stroke-width="4"`)}
	${label(400, 178, "Atlantik: 5 °C bis 18 °C", PAPER, BLUE, 40)}
	${box(36, 248, 728, 100, RED_SOFT, 14, `stroke="${RED}" stroke-width="4"`)}
	${label(400, 298, "Mittelmeer: 9 °C bis 26 °C", PAPER, RED, 40)}`,
};

/** Bonus diagram for verkehr-zaehlen: Morning 15-min count bars from 0 (learner scales to 1 hour). */
export const bonusTrafficDiagram: Picture = {
	label:
		"Balkenvergleich einer 15-Minuten-Zählung ab null: 18 Autos, 12 Räder und 2 Busse",
	art: `<rect width="800" height="400" fill="#f0f4f8"/>
	${box(24, 20, 752, 360, PAPER, 18, `stroke="${INK}" stroke-width="5"`)}
	${label(400, 74, "15 Min. Gehweg (Skala ab 0)", BLUE_SOFT, BLUE, 40)}
	<rect x="76" y="136" width="320" height="52" rx="8" fill="${RED}"/>
	<rect x="76" y="206" width="213" height="52" rx="8" fill="${GREEN}"/>
	<rect x="76" y="276" width="36" height="52" rx="6" fill="${BLUE}"/>
	${label(566, 162, "18 Autos", RED_SOFT, RED, 40)}
	${label(506, 232, "12 Räder", GREEN_SOFT, GREEN, 40)}
	${label(336, 302, "2 Busse", BLUE_SOFT, BLUE, 40)}`,
};

/** Bonus diagram for energie-vor-ort: 60 W vs. 10 W lamp over 5 hours (no precomputed kWh). */
export const bonusLampDiagram: Picture = {
	label:
		"Maßstäblicher Balkenvergleich zweier Lampen bei 5 Stunden Laufzeit: 60 W gegen 10 W",
	art: `<rect width="800" height="400" fill="#f5f3ec"/>
	${box(24, 20, 752, 360, PAPER, 18, `stroke="${AMBER}" stroke-width="5"`)}
	${label(400, 74, "5 Stunden Licht (maßstäblich)", AMBER_SOFT, AMBER, 40)}
	<rect x="76" y="140" width="600" height="56" rx="8" fill="#f0a824"/>
	<rect x="76" y="246" width="100" height="56" rx="8" fill="${GREEN}"/>
	${label(376, 168, "60 W · 5 h", PAPER, INK, 40)}
	${label(376, 274, "10 W · 5 h", GREEN_SOFT, GREEN, 40)}`,
};
