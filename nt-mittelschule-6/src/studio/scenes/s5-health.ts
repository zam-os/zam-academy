// LB 3 — Mensch und Gesundheit (Pubertät, Geschlechtsorgane, Befruchtung, Schwangerschaft, Verhütung).
// Strictly neutral, age-appropriate, BIÖG-aligned anatomical schematics.
import {
	AMBER,
	AMBER_SOFT,
	BLUE,
	BLUE_SOFT,
	GREEN,
	GREEN_SOFT,
	INK,
	label,
	PAPER,
	PLUM,
	PLUM_SOFT,
	RED,
	RED_SOFT,
	TEAL,
	TEAL_SOFT,
} from "./ink";
import { at, type Picture, when } from "./picture";
import { arrow, box, healthBg } from "./props";

/** Lesson 23: Puberty changes (individual timing) and daily body hygiene. */
export const pubertyScene: Picture = {
	label:
		"Sachliche Übersicht zu Veränderungen in der Pubertät und täglicher Körperhygiene",
	art: `${healthBg()}
	${when(
		"0",
		`${box(54, 114, 214, 174, PLUM_SOFT, 16, `stroke="${PLUM}" stroke-width="5"`)}
		${box(293, 114, 214, 174, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${box(532, 114, 214, 174, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${label(161, 176, "Körper", PAPER, PLUM)}${label(161, 240, "Tempo", PAPER, INK)}
		${label(400, 176, "Gefühle", PAPER, BLUE)}${label(400, 240, "Respekt", PAPER, INK)}
		${label(639, 176, "Hygiene", PAPER, GREEN)}${label(639, 240, "Pflege", PAPER, INK)}
		${label(400, 52, "Pubertät verläuft individuell", PLUM_SOFT, PLUM)}
		${label(400, 354, "Tippe einen Bereich an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<g fill="${PLUM}" opacity=".85"><rect x="130" y="198" width="44" height="114" rx="16"/><rect x="210" y="142" width="44" height="170" rx="16"/><rect x="290" y="168" width="44" height="144" rx="16"/></g>
		${label(564, 134, "Wachstum, Haut, Schweiß", PLUM_SOFT, PLUM)}
		${label(564, 222, "Start & Tempo sind verschieden", PAPER, INK)}
		${label(400, 354, "Unterschiede sind völlig normal", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"2",
		`<circle cx="212" cy="196" r="78" fill="${BLUE_SOFT}" stroke="${BLUE}" stroke-width="6"/>
		<path d="M174 180C188 164 202 164 212 180C222 164 236 164 250 180" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>
		<path d="M178 224Q212 250 246 224" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>
		${label(564, 134, "Stimmung & Selbstständigkeit", BLUE_SOFT, BLUE)}
		${label(564, 222, "Respekt & Privatsphäre!", PAPER, INK)}
		${label(400, 354, "Unterschiede immer respektieren!", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"3",
		`${at(204, 206, `<rect x="-66" y="4" width="96" height="54" rx="22" fill="#f3b6c6" stroke="${PLUM}" stroke-width="6"/><circle cx="48" cy="-36" r="24" fill="#a8def6" stroke="${BLUE}" stroke-width="5"/><circle cx="72" cy="12" r="16" fill="#d8f3fc" stroke="${BLUE}" stroke-width="4"/>`)}
		${label(564, 126, "Waschen & frische Kleidung", GREEN_SOFT, GREEN)}
		${label(564, 214, "Deo überdeckt nur Geruch!", AMBER_SOFT, AMBER)}
		${label(400, 354, "Deo ersetzt Waschen nicht", PAPER, INK)}`,
	)}`,
};

/** Lesson 24: Neutral, BIÖG-accurate female & male reproductive organ schematics and gametes. */
export const organsScene: Picture = {
	label:
		"Sachliche Schemazeichnung der weiblichen und männlichen Geschlechtsorgane sowie der Keimzellen",
	art: `${healthBg()}
	${when(
		"0",
		`${box(64, 114, 306, 174, PLUM_SOFT, 16, `stroke="${PLUM}" stroke-width="5"`)}
		${box(430, 114, 306, 174, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${label(217, 174, "Weiblich", PAPER, PLUM)}${label(217, 238, "Gebärmutter", PAPER, INK)}
		${label(583, 174, "Männlich", PAPER, BLUE)}${label(583, 238, "Hoden", PAPER, INK)}
		${label(400, 52, "Organe & Keimzellen unterscheiden", PLUM_SOFT, PLUM)}
		${label(400, 354, "Tippe eine Ansicht an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<!-- Neutral front-view schematic: female reproductive organs (urinary tract separate) -->
		<path d="M232 162C232 132 328 132 328 162C328 206 306 232 302 254H258C254 232 232 206 232 162Z" fill="#f3bfd0" stroke="${PLUM}" stroke-width="6" stroke-linejoin="round"/>
		<rect x="262" y="254" width="36" height="66" rx="12" fill="#f8d8e2" stroke="${PLUM}" stroke-width="5"/>
		<path d="M236 154C202 126 164 128 148 156M324 154C358 126 396 128 412 156" fill="none" stroke="${PLUM}" stroke-width="11" stroke-linecap="round"/>
		<ellipse cx="144" cy="176" rx="22" ry="16" fill="#d97599" stroke="${PLUM}" stroke-width="4"/>
		<ellipse cx="416" cy="176" rx="22" ry="16" fill="#d97599" stroke="${PLUM}" stroke-width="4"/>
		${arrow(132, 92, 144, 152, PLUM, 6)}${arrow(416, 92, 372, 134, PLUM, 6)}
		${arrow(500, 182, 336, 186, PLUM, 6)}${arrow(530, 278, 308, 286, PLUM, 6)}
		${label(138, 62, "Eierstock", PLUM_SOFT, PLUM)}
		${label(432, 62, "Eileiter", PLUM_SOFT, PLUM)}
		${label(626, 182, "Gebärmutter", PLUM_SOFT, PLUM)}
		${label(626, 278, "Vagina", PAPER, INK)}
		${label(400, 358, "Harnröhre verläuft getrennt!", BLUE_SOFT, BLUE)}`,
	)}
	${when(
		"2",
		`<!-- Neutral front-view schematic: male reproductive organs (scrotum & two testes below penis root) -->
		<ellipse cx="280" cy="96" rx="44" ry="26" fill="#d6ebfa" stroke="${BLUE}" stroke-width="5"/>
		<ellipse cx="280" cy="144" rx="26" ry="15" fill="#bfd9f0" stroke="${BLUE}" stroke-width="5"/>
		<path d="M254 274C202 254 202 142 254 144M306 274C358 254 358 142 306 144" fill="none" stroke="${TEAL}" stroke-width="7"/>
		<path d="M242 246C236 298 254 326 280 326C306 326 324 298 318 246" fill="#f5e3e8" stroke="${PLUM}" stroke-width="5"/>
		<ellipse cx="260" cy="286" rx="15" ry="22" fill="#d989a4" stroke="${PLUM}" stroke-width="4"/>
		<ellipse cx="300" cy="286" rx="15" ry="22" fill="#d989a4" stroke="${PLUM}" stroke-width="4"/>
		<rect x="262" y="160" width="36" height="92" rx="16" fill="#f0d7dd" stroke="${PLUM}" stroke-width="5"/>
		<path d="M280 122V250" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>
		${arrow(182, 92, 232, 94, BLUE, 6)}${arrow(212, 184, 218, 184, TEAL, 6)}
		${arrow(176, 286, 240, 286, PLUM, 6)}${arrow(524, 144, 312, 144, BLUE, 6)}
		${arrow(464, 224, 304, 220, PLUM, 6)}
		${label(112, 90, "Blase", BLUE_SOFT, BLUE)}
		${label(112, 184, "Samenleiter", TEAL_SOFT, TEAL)}
		${label(112, 286, "Hoden", PLUM_SOFT, PLUM)}
		${label(624, 144, "Prostata", BLUE_SOFT, BLUE)}
		${label(624, 224, "Penis · Harnröhre", PAPER, INK)}
		${label(400, 358, "Hoden im Hodensack → Samenzellen", PAPER, INK)}`,
	)}
	${when(
		"3",
		`<circle cx="220" cy="196" r="68" fill="#f8d4e0" stroke="${PLUM}" stroke-width="6"/>
		<circle cx="220" cy="196" r="24" fill="${PLUM}"/>
		<circle cx="524" cy="196" r="22" fill="#467eb8" stroke="${INK}" stroke-width="4"/>
		<path d="M546 196C584 176 616 218 656 192" fill="none" stroke="#467eb8" stroke-width="7" stroke-linecap="round"/>
		${label(220, 66, "Eizelle", PLUM_SOFT, PLUM)}
		${label(574, 66, "Samenzelle", BLUE_SOFT, BLUE)}
		${label(400, 354, "Keimzelle ≠ Organ (Eierstock / Hoden)", GREEN_SOFT, GREEN)}`,
	)}`,
};

/** Lesson 25: Fertilisation in fallopian tube -> cell divisions -> implantation in uterus lining. */
export const fertilisationScene: Picture = {
	label:
		"Ablauf von Befruchtung im Eileiter über frühe Zellteilungen bis zur Einnistung in der Gebärmutter",
	art: `${healthBg()}
	<path d="M84 188C156 130 296 130 396 174C466 204 534 150 618 152C686 152 722 204 714 274C706 320 638 334 556 326C486 318 468 258 408 232" fill="none" stroke="#e4b6c6" stroke-width="62" stroke-linecap="round"/>
	<path d="M542 296C614 316 686 300 704 256" fill="none" stroke="#c4517a" stroke-width="14" stroke-linecap="round"/>
	${when(
		"0",
		`<circle cx="154" cy="174" r="32" fill="#f8d4e0" stroke="${PLUM}" stroke-width="5"/><circle cx="154" cy="174" r="10" fill="${PLUM}"/>
		<circle cx="96" cy="198" r="10" fill="${BLUE}"/><path d="M86 202L62 216" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>
		${label(400, 52, "1. Ei- & Samenzelle im Eileiter", PLUM_SOFT, PLUM)}
		${label(400, 360, "Tippe auf Weiter für den Ablauf!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<circle cx="216" cy="158" r="34" fill="#f2bdd0" stroke="${PLUM}" stroke-width="5"/>
		<circle cx="206" cy="158" r="10" fill="${PLUM}"/><circle cx="226" cy="158" r="10" fill="${BLUE}"/>
		${label(400, 52, "2. Befruchtung: Zellkerne vereinen sich", BLUE_SOFT, BLUE)}
		${label(400, 360, "Meist im Eileiter · Kerne vereint", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${at(
			404,
			184,
			`<circle r="36" fill="#fdf2f6" stroke="${PLUM}" stroke-width="4"/>
			<circle cx="-13" cy="-12" r="12" fill="#e692b0"/><circle cx="13" cy="-12" r="12" fill="#e692b0"/>
			<circle cx="-13" cy="12" r="12" fill="#e692b0"/><circle cx="13" cy="12" r="12" fill="#e692b0"/>`,
		)}
		${arrow(276, 158, 356, 174, PLUM, 7)}
		${label(400, 52, "3. Zellteilungen auf dem Weg", TEAL_SOFT, TEAL)}
		${label(400, 360, "Mehrzelliger Entwicklungsstand", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${at(
			612,
			274,
			`<circle r="32" fill="#e692b0" stroke="${PLUM}" stroke-width="5"/>
			<circle cx="-10" cy="-8" r="8" fill="#fdf2f6"/><circle cx="10" cy="-8" r="8" fill="#fdf2f6"/><circle cx="0" cy="10" r="8" fill="#fdf2f6"/>`,
		)}
		${arrow(464, 206, 566, 254, PLUM, 7)}
		${label(400, 52, "4. Einnistung in der Gebärmutter", GREEN_SOFT, GREEN)}
		${label(400, 360, "Befruchtung → Zellteilung → Einnistung", PAPER, INK)}`,
	)}`,
};

/** Lesson 26: Prenatal development, placenta & umbilical cord (separate circulations, limited barrier), birth. */
export const pregnancyScene: Picture = {
	label:
		"Vorgeburtliche Entwicklung: Organanlage, Wachstum, Versorgung über Plazenta und Nabelschnur sowie Geburt",
	art: `${healthBg()}
	${when(
		"0 1 3",
		`<ellipse cx="176" cy="206" rx="112" ry="90" fill="#f7dce6" stroke="${PLUM}" stroke-width="7"/>`,
	)}
	${when(
		"0",
		`<path d="M160 182C184 170 200 194 188 220C178 238 154 234 150 216" fill="#e894b2" stroke="${PLUM}" stroke-width="5"/>
		${label(552, 134, "1. Organanlage", PLUM_SOFT, PLUM)}
		${label(552, 220, "Kein Mini-Mensch!", AMBER_SOFT, AMBER)}
		${label(400, 360, "Organe entstehen Schritt für Schritt", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<ellipse cx="176" cy="206" rx="56" ry="44" fill="#f2d3be" stroke="${PLUM}" stroke-width="5"/>
		<circle cx="154" cy="186" r="20" fill="#f2d3be" stroke="${PLUM}" stroke-width="5"/>
		${label(552, 134, "2. Wachstum & Reifung", GREEN_SOFT, GREEN)}
		${label(552, 220, "Im Fruchtwasser geschützt", BLUE_SOFT, BLUE)}
		${label(400, 360, "Kind atmet dort noch keine Luft", PAPER, INK)}`,
	)}
	${when(
		"2",
		`${box(36, 114, 210, 178, "#f5ccd9", 18, `stroke="${PLUM}" stroke-width="6"`)}
		<path d="M246 202C304 176 356 234 420 202" fill="none" stroke="#e088a8" stroke-width="22" stroke-linecap="round"/>
		${box(420, 114, 344, 178, BLUE_SOFT, 18, `stroke="${BLUE}" stroke-width="6"`)}
		${arrow(264, 162, 404, 162, GREEN, 8)}${arrow(404, 244, 264, 244, AMBER, 8)}
		${label(141, 166, "Plazenta", PAPER, PLUM)}
		${label(141, 238, "getrennt", PAPER, INK)}
		${label(592, 166, "Nabelschnur", PAPER, BLUE)}
		${label(592, 238, "O₂ · Nährst. ↔ Abfall", PAPER, INK)}
		${label(400, 50, "Versorgung · keine Schutzmauer!", RED_SOFT, RED)}
		${label(400, 358, "Schadstoffe können durchkommen", RED_SOFT, RED)}`,
	)}
	${when(
		"3",
		`<ellipse cx="176" cy="206" rx="68" ry="52" fill="#f2d3be" stroke="${PLUM}" stroke-width="5"/>
		<circle cx="176" cy="252" r="20" fill="#f2d3be" stroke="${PLUM}" stroke-width="5"/>
		${label(552, 134, "3. Reifung & Geburt", GREEN_SOFT, GREEN)}
		${label(552, 220, "Nach rund 9 Monaten", PAPER, INK)}
		${label(400, 360, "Entwicklung → Versorgung → Geburt", PAPER, INK)}`,
	)}`,
};

/** Lesson 27: Contraception comparison — condom (barrier + reduced STI risk) vs. pill (hormonal, NO STI protection). */
export const contraceptionScene: Picture = {
	label:
		"Sachlicher Vergleich von Kondom (Barriere und geringeres Infektionsrisiko) und Pille (hormonell, ohne Infektionsschutz)",
	art: `${healthBg()}
	${when(
		"0",
		`${box(60, 108, 314, 184, GREEN_SOFT, 16, `stroke="${GREEN}" stroke-width="5"`)}
		${box(426, 108, 314, 184, BLUE_SOFT, 16, `stroke="${BLUE}" stroke-width="5"`)}
		${label(217, 164, "Kondom", PAPER, GREEN)}${label(217, 236, "Barriere + STI", PAPER, INK)}
		${label(583, 164, "Pille", PAPER, BLUE)}${label(583, 236, "kein STI-Schutz", PAPER, INK)}
		${label(400, 50, "Wirkung & Schutz getrennt prüfen", PLUM_SOFT, PLUM)}
		${label(400, 356, "Tippe eine Methode an!", PAPER, INK)}`,
	)}
	${when(
		"1",
		`<path d="M180 112L254 142V208C254 252 218 282 180 296C142 282 106 252 106 208V142Z" fill="${GREEN_SOFT}" stroke="${GREEN}" stroke-width="8" stroke-linejoin="round"/>
		<path d="M150 202L172 224L214 176" fill="none" stroke="${GREEN}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
		${label(540, 130, "Kondom: mechanische Barriere", GREEN_SOFT, GREEN)}
		${label(540, 214, "Hält Samenzellen möglichst fern", PAPER, INK)}
		${label(400, 356, "Verringert auch Infektionsrisiken (STI)", GREEN_SOFT, GREEN)}`,
	)}
	${when(
		"2",
		`<rect x="94" y="136" width="176" height="136" rx="20" fill="${BLUE_SOFT}" stroke="${BLUE}" stroke-width="6"/>
		${[0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => `<circle cx="${126 + c * 38}" cy="${178 + r * 48}" r="13" fill="${PAPER}" stroke="${BLUE}" stroke-width="4"/>`)).join("")}
		${label(540, 130, "Pille: hormonelle Verhütung", BLUE_SOFT, BLUE)}
		${label(540, 214, "Kein Schutz vor Infektionen!", RED_SOFT, RED)}
		${label(400, 356, "Wirkung ≠ Infektionsschutz", PAPER, INK)}`,
	)}
	${when(
		"3",
		`${box(92, 114, 616, 178, AMBER_SOFT, 18, `stroke="${AMBER}" stroke-width="6"`)}
		${label(400, 168, "Keine Methode ist automatisch fehlerfrei", PAPER, RED)}
		${label(400, 240, "Anwendung & ärztliche Beratung zählen", PAPER, INK)}
		${label(400, 50, "Grenzen realistisch benennen", AMBER_SOFT, AMBER)}
		${label(400, 356, "Sachinformation ersetzt keine Beratung", PAPER, INK)}`,
	)}`,
};
