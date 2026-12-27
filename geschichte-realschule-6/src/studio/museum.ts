// Every finished lesson brings a find into the child's own museum: the
// drawing of its lesson, the find with a name and one line.
import type { Lesson } from "../model/types";
import { LESSONS } from "../curriculum";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const FINDS: Record<string, string> = {
	"g6-quellen": "Augustusmünze",
	"g6-zeitleiste": "Zeitband",
	"g6-karten": "Geschichtskarte",
	"g6-archaeologie": "Kupferbeil",
	"g6-informieren": "Lexikon",
	"g6-erzaehlen": "Comicseite",
	"g6-zeit-und-quellen": "Erinnerungskiste",
	"g6-altsteinzeit": "Faustkeil",
	"g6-jungsteinzeit": "Tontopf",
	"g6-kelten": "Keltische Goldmünze",
	"g6-nil": "Nilboot",
	"g6-pharao": "Krummstab und Geißel",
	"g6-pyramiden": "Pyramide",
	"g6-hochkultur": "Papyrusrolle",
	"g6-polis": "Eulenmünze",
	"g6-kolonisation": "Weinkrug",
	"g6-kultur-griechen": "Olivenkranz",
	"g6-kunst-griechen": "Ionische Säule",
	"g6-verfassungen": "Tonscherbe",
	"g6-perserkriege": "Kriegsschiff",
	"g6-perikles": "Rednerpult",
	"g6-rom-anfaenge": "Wölfin",
	"g6-republik": "Amtsstuhl",
	"g6-caesar-augustus": "Lorbeerkranz",
	"g6-stadt-rom": "Mietshaus",
	"g6-familie": "Hausaltar",
	"g6-provinzen": "Wachturm",
	"g6-juden": "Siebenarmiger Leuchter",
	"g6-christentum": "Fischzeichen",
	"g6-erbe-roms": "Buchstabentafel",
	"g6-untergang-roms": "Säulenstück",
	"g6-dreiteilung": "Kaisermosaik",
	"g6-islam": "Lastkamel",
	"g6-franken": "Taufbecken",
	"g6-karl": "Kaiserkrone",
	"g6-ueberleben": "Feuerstein",
	"g6-technik-aegypten": "Schaduf",
	"g6-technik-antike": "Aquädukt",
	"g6-technik-heute": "Smartphone",
	"g6-hatschepsut": "Königsbart",
	"g6-alexander": "Streitross",
	"g6-staatsmaenner": "Denkmal",
};

/** Where the last look of a lesson does not show the thing itself. */
const SHOWN: Record<string, { look: string; picture?: Picture }> = {};

/** The small drawing alone, for example next to the name of a layer. */
export const findIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;
export const exhibit = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="exhibit" data-stage="${lesson.lb}"><p class="find-number">Fund ${LESSONS.indexOf(lesson) + 1}</p><div class="exhibit-art">${pictureHtml(SHOWN[lesson.id]?.picture ?? studio.picture, SHOWN[lesson.id]?.look ?? studio.finalLook)}</div><figcaption>${findIcon(lesson.id)}<span><b>${esc(FINDS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
