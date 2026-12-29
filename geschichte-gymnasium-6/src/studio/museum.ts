// Every finished lesson brings a find into the learner's own museum: the
// drawing of its lesson, the find with a name and one line.
import { LESSONS } from "../curriculum";
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const FINDS: Record<string, string> = {
	// LB 1
	"gg6-zeit-und-geschichte": "Zeitband",
	"gg6-quellen-und-darstellung": "Geschichtsbuch",
	"gg6-archaeologie-ausgrabung": "Grabungskelle",
	"gg6-altsteinzeit": "Faustkeil",
	"gg6-jungsteinzeit-wandel": "Tontopf",
	// LB 2
	"gg6-aegypten-nil-karte": "Nilkarte",
	"gg6-niljahr-bewaesserung": "Schaduf",
	"gg6-merkmale-hochkultur": "Papyrusrolle",
	"gg6-pyramiden-religion": "Pyramide",
	"gg6-pharao-monarchie": "Krummstab und Geißel",
	// LB 3
	"gg6-griechenland-polis": "Eulenmünze",
	"gg6-kolonisation-migration": "Weinkrug",
	"gg6-kultur-olympia-theater": "Olivenkranz",
	"gg6-weg-zur-demokratie-solon": "Tonscherbe",
	"gg6-perserkriege-demokratie": "Triere",
	"gg6-attische-demokratie-perikles": "Rednerpult",
	// LB 4
	"gg6-hatschepsut-herrscherin": "Königsbart",
	"gg6-themistokles-politik": "Silbermünze",
	"gg6-alexander-weltreich": "Streitross",
	"gg6-einfluss-persoenlichkeiten": "Denkmal",
	// LB 5
	"gg6-rom-gruendung-mythos": "Wölfin",
	"gg6-roemische-republik": "Amtsstuhl",
	"gg6-expansion-weltreich": "Legionsadler",
	"gg6-caesar-augustus-prinzipat": "Lorbeerkranz",
	"gg6-provinzen-bayern-limes": "Wachturm",
	"gg6-juden-im-reich-diaspora": "Siebenarmiger Leuchter",
	"gg6-christen-staatsreligion": "Fischzeichen",
	// LB 6
	"gg6-voelkerwanderung-zerfall": "Säulenstück",
	"gg6-ausbreitung-islam-dreiteilung": "Lastkamel",
	"gg6-frankenreich-traditionen": "Taufbecken",
	"gg6-karl-der-grosse-kaisertum": "Kaiserkrone",
	"gg6-epochengrenzen-kontinuitaet": "Zeitkompass",
	// LB 7
	"gg6-familie-athen": "Webstuhl",
	"gg6-familie-rom-familia": "Hausaltar",
	"gg6-familie-wandel-heute": "Grundgesetz",
	"gg6-familie-laengsschnitt": "Familienbild",
};

/** Where the last look of a lesson does not show the thing itself. */
const SHOWN: Record<string, { look: string; picture?: Picture }> = {};

/** The small drawing alone, for example next to the name of a layer. */
export const findIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;

export const exhibit = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="exhibit" data-stage="${lesson.lb}"><p class="find-number">Fund ${LESSONS.indexOf(lesson) + 1}</p><div class="exhibit-art">${pictureHtml(SHOWN[lesson.id]?.picture ?? studio.picture, SHOWN[lesson.id]?.look ?? studio.finalLook)}</div><figcaption>${findIcon(lesson.id)}<span><b>${esc(FINDS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
