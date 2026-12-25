// Every finished lesson puts its experiment on the child's own table: the
// drawing of its lesson, a number, a name and one line.
import type { Lesson } from "../model/types";
import { LESSONS } from "../curriculum";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { thermos } from "./scenes/heat";
import { prism } from "./scenes/light";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const EXHIBITS: Record<string, string> = {
	"nt5-forscherweg": "Zuckergläser",
	"nt5-geraete-und-protokoll": "Becherglas",
	"nt5-gefahrstoffe-und-sicherheit": "Schutzbrille",
	"nt5-modelle-verstehen": "Globus",
	"nt5-fachsprache-und-diagramme": "Messkurve",
	"nt5-tag-und-nacht": "Drehglobus",
	"nt5-jahreszeiten": "Jahresbahn",
	"nt5-sonne-energiequelle": "Solarlüfter",
	"nt5-temperaturskala-thermometer": "drei Schalen",
	"nt5-waermeausdehnung": "Steigrohr",
	"nt5-waermeleiter-isolatoren": "Löffelversuch",
	"nt5-waermetransport": "Thermoskanne",
	"nt5-haut-aufbau-eigenschaften": "Hautmodell",
	"nt5-hautschutz-hauttypen": "Sonnenhut",
	"nt5-licht-und-schatten": "Schattenbär",
	"nt5-reflexion-strassenverkehr": "Rückstrahler",
	"nt5-spektral-und-koerperfarben": "Glasprisma",
	"nt5-auge-und-brille": "Augenmodell",
	"nt5-organsysteme-ueberblick": "Körpermodell",
	"nt5-gesund-im-alltag": "Wecker",
	"nt5-weg-der-nahrung": "Apfelreise",
	"nt5-naehrstoffe-und-energie": "voller Teller",
	"nt5-ernaehrung-bewerten": "Zuckerturm",
	"nt5-skelett-aufbau": "Skelett",
	"nt5-wirbelsaeule": "Federstab",
	"nt5-gelenke-und-muskeln": "Armmodell",
	"nt5-haltung-und-sport": "Schulranzen",
	"nt5-reinstoffe-stoffgemische": "Teilchenlupe",
	"nt5-aggregatzustaende": "Eiswürfel",
	"nt5-stoffeigenschaften-steckbrief": "Hufeisenmagnet",
	"nt5-trennverfahren": "Filter",
	"nt5-muell-und-recycling": "Sortierband",
};

/** Where the last look of a lesson does not show the thing itself. */
const SHOWN: Record<string, { look: string; picture?: Picture }> = {
	"nt5-waermeausdehnung": { look: "g0 t3" },
	"nt5-waermetransport": { look: "d1 w1 s1", picture: thermos },
	"nt5-spektral-und-koerperfarben": { look: "0", picture: prism },
	"nt5-aggregatzustaende": { look: "t0" },
	"nt5-stoffeigenschaften-steckbrief": { look: "s2 t1" },
	"nt5-trennverfahren": { look: "3" },
};

/** The small drawing of an exhibit, for example next to its name. */
export const exhibitIcon = (id: string): string =>
	`<svg class="exhibit-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;
export const exhibitCard = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="exhibit" data-stage="${lesson.lb}"><p class="exhibit-number">Versuch ${LESSONS.indexOf(lesson) + 1}</p><div class="exhibit-art">${pictureHtml(SHOWN[lesson.id]?.picture ?? studio.picture, SHOWN[lesson.id]?.look ?? studio.finalLook)}</div><figcaption>${exhibitIcon(lesson.id)}<span><b>${esc(EXHIBITS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
