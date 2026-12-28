// Every finished lesson brings a print for the line in the camp: the drawing
// of its lesson with a name and one sentence, held by two pegs.
import { LESSONS } from "../curriculum";
import type { Lesson } from "../model/types";
import { esc } from "../practice";
import { ICONS } from "./icons";
import { pictureHtml } from "./scenes/picture";
import type { StudioLesson } from "./types";

export const PRINTS: Record<string, string> = {
	"b6-forschen": "Keimversuch",
	"b6-mikroskop": "Mikroskop",
	"b6-bestimmen": "Bestimmungsschlüssel",
	"b6-quellen": "Messreihe",
	"b6-bewerten": "Lampe am Teich",
	"b6-merkmale": "Katzenfamilie",
	"b6-keimzellen": "Eizelle und Spermium",
	"b6-pubertaet": "Messlatte",
	"b6-organe": "Körperbuch",
	"b6-verantwortung": "Offenes Gespräch",
	"b6-vermehrung": "Erdbeere",
	"b6-bluete": "Kirschblüte",
	"b6-bestaeubung": "Biene",
	"b6-fruechte": "Pusteblume",
	"b6-keimung": "Bohnenkeimling",
	"b6-wirbeltierklassen": "Wirbelsäule",
	"b6-fische": "Bachforelle",
	"b6-amphibien": "Grasfrosch",
	"b6-reptilien": "Zauneidechse",
	"b6-voegel": "Schwungfeder",
	"b6-saeugetiere": "Maulwurf",
	"b6-temperatur": "Thermometer",
	"b6-verhalten": "Singende Amsel",
	"b6-lebensraum": "Heckenrose",
	"b6-jahreszeiten": "Vier Jahreszeiten",
	"b6-nischen": "Raupe",
	"b6-insekten": "Schmetterling",
	"b6-nahrungsnetz": "Sperber",
	"b6-stoffkreislauf": "Regenwurm",
	"b6-schutz": "Igel",
};

/** The small drawing alone, for example next to the name of a place. */
export const printIcon = (id: string): string =>
	`<svg class="find-icon" viewBox="-54 -54 108 108" aria-hidden="true">${ICONS[id]}</svg>`;
export const print = (lesson: Lesson, studio: StudioLesson): string =>
	`<figure class="exhibit" data-stage="${lesson.lb}"><p class="find-number">Bild ${LESSONS.indexOf(lesson) + 1}</p><div class="exhibit-art">${pictureHtml(studio.picture, studio.finalLook)}</div><figcaption>${printIcon(lesson.id)}<span><b>${esc(PRINTS[lesson.id])}</b><small>${esc(studio.note)}</small></span></figcaption></figure>`;
