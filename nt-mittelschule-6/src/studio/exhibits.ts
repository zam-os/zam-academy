// Every finished lesson puts its exhibit on the learner's own table:
// the lesson's illustration, number, name, icon and one short line.
import { LESSONS } from "../curriculum";
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const EXHIBITS: Record<string, string> = {
	"c6-forschen": "Stoppuhr & Gläser",
	"c6-sicherheit": "Flammen-Raute",
	"c6-wasser-bedeutung": "Wassertropfen-Welt",
	"c6-wasser-eigenschaften": "Stoffsteckbrief",
	"c6-loesen-leiten": "Leitfähigkeitsprüfer",
	"c6-oberflaeche": "Wasserläufer",
	"c6-teilchen-zustaende": "Teilchenkugel-Box",
	"c6-zustandswechsel": "Tautropfen-Flasche",
	"c6-wasseranomalie": "Eisscholle im See",
	"c6-molekuele": "Wassermolekül",
	"c6-wasserzerlegung": "Elektrolyse-Rohr",
	"c6-gasnachweise": "Glimmspan & Rohr",
	"c6-wasserkraft": "Wasserturbine",
	"nt6-gewaesser-bestimmen": "Kescher & Lupe",
	"nt6-mikroskop-zelle": "Mikroskop",
	"nt6-fische": "Bachforelle",
	"nt6-gewaesser-nahrungsnetz": "Gewässernetz",
	"nt6-gewaesserschutz": "Naturnahes Ufer",
	"c6-waldnetz": "Waldkreislauf",
	"c6-fotosynthese": "Sonnenblatt",
	"c6-bodenleben": "Bodenlupe",
	"c6-bodenschutz": "Bodenschichten",
	"nt6-pubertaet-hygiene": "Pflege-Set",
	"nt6-geschlechtsorgane": "Keimzellen-Paar",
	"nt6-befruchtung": "Zellteilung",
	"nt6-schwangerschaft": "Versorgungsband",
	"nt6-verhuetung": "Barriere-Schild",
	"nt6-kraefte-wirkungen": "Kraftpfeil & Ball",
	"nt6-kraftmesser": "Federkraftmesser",
	"nt6-arbeit-energie": "Hubgewicht",
	"nt6-hebel": "Hebelwaage",
	"nt6-kraftwandler": "Seilrolle & Rampe",
	"nt6-werkzeuge-koerper": "Sackkarre",
	"nt6-geschwindigkeit": "Tacho & Uhr",
	"nt6-weg-zeit": "Weg-Zeit-Kurve",
	"nt6-anhalteweg": "Bremsbalken",
	"nt6-traegheit": "Rollwagen & Gurt",
	"nt6-verkehr": "Warn-Dreieck",
};

/** The small drawing of an exhibit, for example next to its name. */
export const exhibitIcon = (id: string): string =>
	`<svg class="exhibit-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;

export const exhibitCard = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="exhibit" data-stage="${lesson.lb}"><p class="exhibit-number">Versuch ${LESSONS.indexOf(lesson) + 1}</p><div class="exhibit-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${exhibitIcon(lesson.id)}<span><b>${esc(EXHIBITS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
