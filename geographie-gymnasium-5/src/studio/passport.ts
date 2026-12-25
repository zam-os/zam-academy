// Every finished lesson stamps a page of the child's own passport: the
// drawing of its lesson, a stamp with a name and one line.
import type { Lesson } from "../model/types";
import { LESSONS } from "../curriculum";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const STAMPS: Record<string, string> = {
	"geogym5-kartenarten": "Kartenstapel",
	"geogym5-atlas": "Atlas",
	"geogym5-materialien": "Zeitung",
	"geogym5-diagramm": "Säulen und Kurve",
	"geogym5-exkursion": "Klemmbrett",
	"geogym5-sonnensystem": "Saturn",
	"geogym5-schalenbau": "Erdkern",
	"geogym5-kontinente": "Weltkarte",
	"geogym5-erde-einzigartig": "blauer Planet",
	"geogym5-erde-schuetzen": "Trinkflasche",
	"geogym5-globus-karte": "Globus",
	"geogym5-himmelsrichtungen": "Kompass",
	"geogym5-gradnetz": "Gradnetz",
	"geogym5-hoehen": "Höhenlinien",
	"geogym5-massstab": "Lineal",
	"geogym5-geomedien": "Satellit",
	"geogym5-grosslandschaften": "Gipfelkreuz",
	"geogym5-bayern-naturraum": "Rauten",
	"geogym5-profil": "Querschnitt",
	"geogym5-kraefte": "Vulkan",
	"geogym5-gesteine": "Ammonit",
	"geogym5-alpen": "Faltengebirge",
	"geogym5-alpenvorland": "Gletscher",
	"geogym5-alpen-nutzung": "Gondel",
	"geogym5-naturgefahren": "Warndreieck",
	"geogym5-mittelgebirge": "Schichtstufe",
	"geogym5-nationalpark": "Luchs",
	"geogym5-kueste": "Leuchtturm",
	"geogym5-wattenmeer": "Strandkrabbe",
	"geogym5-laendlicher-raum": "Traktor",
	"geogym5-wetter-messen": "Thermometer",
	"geogym5-boden": "Regenwurm",
	"geogym5-einflussfaktoren": "Weizenähre",
	"geogym5-agrarraeume": "Hopfendolde",
	"geogym5-oeko-konventionell": "Marienkäfer",
	"geogym5-verwaltung": "Brandenburger Tor",
	"geogym5-verdichtungsraeume": "Hochhäuser",
	"geogym5-stadtentwicklung": "Stadttor",
	"geogym5-stadtgliederung": "Einkaufstasche",
	"geogym5-suburbanisierung": "Haus im Grünen",
	"geogym5-stadt-umland": "S-Bahn",
	"geogym5-stadtplan": "Planquadrat",
	"geogym5-kartierung": "Kartenstift",
	"geogym5-nachhaltige-stadt": "Parkbank",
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
