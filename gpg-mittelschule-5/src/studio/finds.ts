// Every finished lesson brings a find home. It joins the child's own time
// line with the drawing of its lesson, the time it stands for and one line.
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

interface Find {
	name: string;
	/** The time it stands for, as read on the card. */
	time: string;
	/** Its place on the time line; years before Christ are negative. */
	year: number;
}
const TODAY = 2026;
export const FINDS: Record<string, Find> = {
	"gpg5-zeitleiste": { name: "Sanduhr", time: "für alle Zeiten", year: -1e10 },
	"gpg5-sonnensystem": { name: "Planetenmodell", time: "seit etwa 4,6 Milliarden Jahren", year: -4.61e9 },
	"gpg5-erde-entstehung": { name: "glühende Erde", time: "vor etwa 4,6 Milliarden Jahren", year: -4.6e9 },
	"gpg5-altsteinzeit": { name: "Faustkeil", time: "Altsteinzeit, bis etwa 10 000 v. Chr.", year: -10000 },
	"gpg5-jaeger-bauern": { name: "Getreideähre", time: "nach der Eiszeit", year: -9000 },
	"gpg5-jungsteinzeit": { name: "Tongefäß", time: "ab etwa 5500 v. Chr.", year: -5500 },
	"gpg5-nil": { name: "Nilboot", time: "ab etwa 3000 v. Chr.", year: -3000 },
	"gpg5-nil-leistungen": { name: "Papyrusrolle", time: "Altes Ägypten", year: -2900 },
	"gpg5-aegypten-alltag": { name: "Schreibpalette", time: "Altes Ägypten", year: -2800 },
	"gpg5-pyramide": { name: "Pyramide", time: "Altes Ägypten", year: -2700 },
	"gpg5-griechen-erbe": { name: "Ölkranz", time: "seit 776 v. Chr.", year: -776 },
	"gpg5-volksversammlung": { name: "Tonscherbe", time: "ab etwa 500 v. Chr.", year: -500 },
	"gpg5-demokratie": { name: "Waage", time: "um 450 v. Chr. und heute", year: -450 },
	"gpg5-limes": { name: "Wachturm", time: "um 100 bis 260 n. Chr.", year: 100 },
	"gpg5-rom-reich": { name: "Adlermünze", time: "117 n. Chr.", year: 117 },
	"gpg5-roemer-spuren": { name: "Amphore", time: "Römerzeit, heute noch da", year: 200 },
	"gpg5-nil-heute": { name: "Staudamm", time: "seit 1971", year: 1971 },
	"gpg5-kontinente": { name: "Weltkugel", time: "heute", year: TODAY },
	"gpg5-globus-karte": { name: "Globus", time: "heute", year: TODAY },
	"gpg5-klimazonen": { name: "Palme", time: "heute", year: TODAY },
	"gpg5-karten-lesen": { name: "Faltkarte", time: "heute", year: TODAY },
	"gpg5-deutschland": { name: "Zugspitze", time: "heute", year: TODAY },
	"gpg5-bayern": { name: "Rautenschild", time: "heute", year: TODAY },
	"gpg5-bayern-kueste": { name: "Leuchtturm", time: "heute", year: TODAY },
	"gpg5-energie": { name: "Glühbirne", time: "heute", year: TODAY },
	"gpg5-umwelt-alltag": { name: "Apfel", time: "heute", year: TODAY },
	"gpg5-konflikte": { name: "Treppe", time: "heute", year: TODAY },
	"gpg5-streit-loesen": { name: "Sprechblasen", time: "heute", year: TODAY },
	"gpg5-regeln": { name: "Regelplakat", time: "heute", year: TODAY },
	"gpg5-klassensprecher": { name: "Wahlurne", time: "heute", year: TODAY },
	"gpg5-klassenrat": { name: "Glocke", time: "heute", year: TODAY },
	"gpg5-familienformen": { name: "Familienfoto", time: "heute", year: TODAY },
	"gpg5-familienwandel": { name: "Ringe", time: "früher und heute", year: TODAY },
	"gpg5-inklusion": { name: "Rampe", time: "heute", year: TODAY },
};

/** The small drawing of a find, for example next to its name. */
export const findIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;
export const findCard = (lesson: Lesson, studio: StudioLesson): string => {
	const { name, time } = FINDS[lesson.id];
	return `<figure class="find-card" data-stage="${lesson.lb}"><p class="find-time">${esc(time)}</p><div class="find-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${findIcon(lesson.id)}<span><b>${esc(name)}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
};
export const byTime = (a: Lesson, b: Lesson): number =>
	FINDS[a.id].year - FINDS[b.id].year;
