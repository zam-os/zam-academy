// Every finished lesson stamps a page of the child's own passport: the
// drawing of its lesson, a stamp with a name and one line.
import type { Lesson } from "../model/types";
import { LESSONS } from "../curriculum";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const STAMPS: Record<string, string> = {
	"geo-geographie": "Lupe",
	"geo-medien": "Drohne",
	"geo-karten": "Kartenstift",
	"geo-atlas": "Atlas",
	"geo-sonnensystem": "Saturn",
	"geo-erdbewegungen": "schräge Erdachse",
	"geo-leben": "blauer Planet",
	"geo-satelliten": "Satellit",
	"geo-erdgeschichte": "Ammonit",
	"geo-weltkarte": "Weltkarte",
	"geo-gradnetz": "Gradnetz",
	"geo-massstab": "Lineal",
	"geo-orientierung": "Kompass",
	"geo-forschungsreisen": "Segelschiff",
	"geo-lebensraeume": "Thermometer",
	"geo-platten": "Faltengebirge",
	"geo-gesteine": "Sandstein",
	"geo-abtragung": "Regentropfen",
	"geo-naturrisiken": "Vulkan",
	"geo-umwelt": "Wiesenblume",
	"geo-deutschland": "Brandenburger Tor",
	"geo-bayern": "Rauten",
	"geo-grosslandschaften": "Gipfelkreuz",
	"geo-themenkarten": "Kartenstapel",
	"geo-schutzgebiete": "Luchs",
	"geo-stadt": "Stadttor",
	"geo-exkursion": "Klemmbrett",
	"geo-lebensqualitaet": "Parkbank",
	"geo-aktuelle-frage": "Forscherfrage",
	"geo-quellen": "Zeitung",
	"geo-urteil": "Waage",
};

/** Where the last look of a lesson does not show the thing itself. */
const SHOWN: Record<string, { look: string; picture?: Picture }> = {};

const icon = (id: string, ring: string): string =>
	`<svg class="stamp-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ring}${ICONS[id]}</svg>`;
/** The small drawing alone, for example next to the name of an area. */
export const stampIcon = (id: string): string => icon(id, "");
const RING =
	'<circle r="62" fill="#fffdf5"/><circle r="62" fill="none" stroke="currentColor" stroke-width="5"/><circle r="54" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 4"/>';
export const passportPage = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="passport-page" data-stage="${lesson.lb}"><p class="page-number">Station ${LESSONS.indexOf(lesson) + 1}</p><div class="page-art">${pictureHtml(SHOWN[lesson.id]?.picture ?? studio.picture, SHOWN[lesson.id]?.look ?? studio.finalLook)}</div><figcaption>${icon(lesson.id, RING).replace(ICONS[lesson.id], `<g transform="scale(.78)">${ICONS[lesson.id]}</g>`)}<span><b>${esc(STAMPS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
