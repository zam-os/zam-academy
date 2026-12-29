// Every finished lesson brings a find onto the child's own chronological strip.
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

interface Find {
	name: string;
	/** Label printed on the find card. */
	time: string;
	/** Sort key on the time strip (oldest first, present last). */
	year: number;
}
const TODAY = 2026;
export const FINDS: Record<string, Find> = {
	alltag: { name: "Kornähre und Brot", time: "um 800 bis heute", year: 800 },
	kloster: { name: "Klosterglocke", time: "um 1000", year: 1000 },
	wissen: { name: "Oud-Laute", time: "um 1000 bis 1300", year: 1100 },
	bildung: { name: "Federkiel", time: "Mittelalter", year: 1150 },
	burg: { name: "Burgturm", time: "Mittelalter", year: 1200 },
	staende: { name: "Stände-Schild", time: "Mittelalter", year: 1220 },
	macht: { name: "Wachssiegel", time: "Mittelalter", year: 1250 },
	"stadt-land": { name: "Zunftschild", time: "Mittelalter", year: 1300 },
	stadtspuren: { name: "Stadttor", time: "Mittelalter bis heute", year: 1350 },
	amerika: { name: "Anden-Terrasse", time: "ab 1492", year: 1492 },
	seefahrt: { name: "Karavelle", time: "um 1500", year: 1500 },
	reformation: { name: "95 Thesen", time: "1517 bis 1648", year: 1517 },
	freiheit: { name: "Grundgesetz", time: "seit 1949", year: 1949 },
	europa: { name: "Kompassrose", time: "heute", year: TODAY },
	tourismus: { name: "Bergbahn-Gondel", time: "heute", year: TODAY },
	naturgefahren: { name: "Pegelstand", time: "heute", year: TODAY },
	wohnort: { name: "Hausschlüssel", time: "heute", year: TODAY },
	gemeinde: { name: "Rathaus", time: "heute", year: TODAY },
	mitreden: { name: "Fahrrad-Antrag", time: "heute", year: TODAY },
};

/** Small drawn icon next to a stage or find card. */
export const findIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;

export const findCard = (lesson: Lesson, studio: StudioLesson): string => {
	const { name, time } = FINDS[lesson.id];
	return `<figure class="find-card" data-stage="${lesson.lb}"><p class="find-time">${esc(time)}</p><div class="find-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${findIcon(lesson.id)}<span><b>${esc(name)}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
};

export const byTime = (a: Lesson, b: Lesson): number =>
	FINDS[a.id].year - FINDS[b.id].year;
