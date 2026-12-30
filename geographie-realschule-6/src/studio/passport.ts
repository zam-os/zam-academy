// Every finished lesson stamps a page of the learner's European Expedition passport.
import { LESSONS } from "../curriculum";
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { type Picture, pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const STAMPS: Record<string, string> = {
	"europa-natur": "Kompassrose",
	"europa-staaten": "Sternenflagge",
	"europa-alltag": "Euromünze",
	"europa-laenderprojekt": "Reisemappe",
	"wetter-messen": "Regenmesser",
	"wetter-vorhersage": "Wetterradar",
	klimadiagramm: "Klimakurve",
	klimaraeume: "Steineiche",
	hochwasser: "Flussaue",
	"landwirtschaft-standort": "Weizenähre",
	"boden-wasser": "Bodenschale",
	lebensmittel: "Einkaufskorb",
	"meer-fisch": "Fischernetz",
	verkehrswege: "Containerschiff",
	brenner: "Bahntunnel",
	"verkehr-zaehlen": "Zählbrett",
	industrie: "Zahnrad",
	energiequellen: "Windrad",
	nordlink: "Seekabel",
	"energie-vor-ort": "Glühbirne",
	tourismusraeume: "Seilbahn",
	"tourismus-folgen": "Schneeflocke",
	reiseplanung: "Fahrkarte",
	"aktuelles-quellen": "Kartenlupe",
	"aktuelles-urteil": "Urteilswaage",
};

const SHOWN: Record<string, { look: string; picture?: Picture }> = {};

const icon = (id: string, ring: string): string =>
	`<svg class="stamp-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ring}${ICONS[id]}</svg>`;

export const stampIcon = (id: string): string => icon(id, "");

const RING =
	'<circle r="62" fill="#fffdf5"/><circle r="62" fill="none" stroke="currentColor" stroke-width="5"/><circle r="54" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 4"/>';

export const passportPage = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="passport-page" data-stage="${lesson.lb}"><p class="page-number">Station ${LESSONS.indexOf(lesson) + 1}</p><div class="page-art">${pictureHtml(SHOWN[lesson.id]?.picture ?? studio.picture, SHOWN[lesson.id]?.look ?? studio.finalLook)}</div><figcaption>${icon(lesson.id, RING).replace(ICONS[lesson.id], `<g transform="scale(.78)">${ICONS[lesson.id]}</g>`)}<span><b>${esc(STAMPS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
