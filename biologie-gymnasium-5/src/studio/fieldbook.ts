// Every finished lesson adds a page to the child's own field book: the
// drawing of its lesson, a small sketch with a name and one line.
import type { Lesson } from "../model/types";
import { LESSONS } from "../curriculum";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const FINDS: Record<string, string> = {
	"bg5-erkenntnisweg": "Hefeversuch",
	"bg5-arbeitstechniken": "Becherglas",
	"bg5-fehlerquellen": "Thermometer",
	"bg5-nachweise": "Stärkeprobe",
	"bg5-mikroskop": "Mikroskop",
	"bg5-praeparat-zeichnen": "Objektträger",
	"bg5-modelle": "Lungenmodell",
	"bg5-protokoll-diagramme": "Diagramm",
	"bg5-quellen-fachsprache": "Quellenbuch",
	"bg5-wissen-wandelt-sich": "Redis Glas",
	"bg5-kennzeichen-lebewesen": "Keimling",
	"bg5-zellen": "Pflanzenzelle",
	"bg5-gewebe-organe": "Herz",
	"bg5-sinnesorgane": "Auge",
	"bg5-reiz-reaktion": "Nervenblitz",
	"bg5-reaktionszeit": "Fall-Lineal",
	"bg5-sinne-schuetzen": "Gehörschutz",
	"bg5-skelett": "Schädel",
	"bg5-gelenke": "Hüftgelenk",
	"bg5-gegenspieler": "Oberarm",
	"bg5-bewegungsapparat-gesund": "Fahrradhelm",
	"bg5-energiebedarf": "Fußball",
	"bg5-zellatmung": "Zellfeuer",
	"bg5-naehrstoffe": "Vollkornbrot",
	"bg5-ausgewogen-essen": "Apfel",
	"bg5-verdauung": "Magen",
	"bg5-oberflaeche": "Darmzotten",
	"bg5-atmung": "Lunge",
	"bg5-blutkreislauf": "Doppelkreislauf",
	"bg5-puls-atmung": "Stoppuhr",
	"bg5-herz-gesund": "Turnschuh",
	"bg5-rauchen": "Rauchfrei-Schild",
	"bg5-geschlechtsorgane": "Fachwörterbuch",
	"bg5-zyklus-befruchtung": "Zyklusring",
	"bg5-pubertaet": "Messlatte",
	"bg5-mein-koerper": "Stoppschild",
	"bg5-bluete": "Kirschblüte",
	"bg5-bluetendiagramm": "Blütengrundriss",
	"bg5-bestaeubung-befruchtung": "Kirsche",
	"bg5-wind-tier": "Honigbiene",
	"bg5-pflanzenfamilien": "Rapsblüte",
	"bg5-bestimmen": "Löwenzahn",
	"bg5-lebensraum-wiese": "Regenwurm",
	"bg5-bewirtschaftung": "Heuballen",
};

/** Where the last look of a lesson does not show the thing itself. */
const SHOWN: Record<string, { look: string; picture?: Picture }> = {};

/** The small drawing alone, for example next to the name of an area. */
export const findIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;
export const fieldPage = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="field-page" data-stage="${lesson.lb}"><p class="page-number">Seite ${LESSONS.indexOf(lesson) + 1}</p><div class="page-art">${pictureHtml(SHOWN[lesson.id]?.picture ?? studio.picture, SHOWN[lesson.id]?.look ?? studio.finalLook)}</div><figcaption>${findIcon(lesson.id)}<span><b>${esc(FINDS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
