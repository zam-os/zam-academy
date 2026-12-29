// The 12 collectible workshop modules of Informatik 6 Mittelschule.
// Every module stands on the origin (y = 0), fits inside [-50..50, -106..0]
// and contains pure drawn shapes (no text).
import { ALL_LESSONS } from "../curriculum";
import {
  AMBER,
  BLUE,
  box,
  dot,
  GREEN,
  INDIGO,
  INK,
  ORANGE,
  PAPER,
  RED,
  shape,
  SLATE,
  stroke,
  TEAL,
  times,
} from "./scenes/ink";

const basePedestal = (colour: string): string =>
  `${box(-44, -14, 88, 14, colour, 5, `stroke="${INK}" stroke-width="2.5"`)}${times(4, (i) => dot(-30 + i * 20, -7, 2.8, "#fff"))}`;

const ART: Record<string, [name: string, art: string]> = {
  /* LB 1: Digitaler Informationsaustausch */
  "ms6-suchstrategien": [
    "Such-Kompass",
    `${basePedestal(TEAL)}${box(-36, -54, 72, 40, PAPER, 8, `stroke="${INK}" stroke-width="2.5"`)}${box(-28, -46, 40, 8, "#207a40", 4)}${box(-28, -33, 52, 8, "#d9f2ee", 4)}${box(-28, -22, 30, 6, "#cbd5e1", 3)}${stroke("M18-56L38-36", INK, 7)}${dot(8, -74, 24, "#d9f4ff", `stroke="${TEAL}" stroke-width="6"`)}${dot(1, -81, 6, "#fff", 'opacity=".7"')}`,
  ],
  "ms6-informationsqualitaet": [
    "Quellen-Prüfstand",
    `${basePedestal(TEAL)}${box(-38, -88, 56, 74, PAPER, 8, `stroke="${INK}" stroke-width="2.5"`)}${box(-30, -78, 40, 10, TEAL, 3)}${stroke("M-28-58H8M-28-46H10M-28-34H2M-28-24H6", "#64748b", 3.5)}${dot(24, -46, 22, GREEN, `stroke="${PAPER}" stroke-width="4"`)}${stroke("M14-46L21-38 35-55", "#fff", 5.5)}`,
  ],
  "ms6-urheberrecht-lizenzen": [
    "Lizenz-Tresor",
    `${basePedestal("#0f766e")}${box(-38, -76, 76, 62, "#eef5f7", 10, `stroke="${INK}" stroke-width="2.5"`)}${dot(0, -45, 24, AMBER, `stroke="${INK}" stroke-width="3"`)}${dot(0, -45, 16, PAPER)}${stroke("M8-51a9 9 0 1 0 0 12", INK, 4.5)}${shape([[-16, -76], [-16, -96], [16, -96], [16, -76]], "#215fa6", `stroke="${INK}" stroke-width="2.5"`)}${dot(0, -86, 5, AMBER)}`,
  ],
  "ms6-personenbezogene-daten": [
    "Daten-Schild",
    `${basePedestal(BLUE)}<path d="M0-100L38-82V-46C38-26 18-16 0-12C-18-16-38-26-38-46V-82Z" fill="${TEAL}" stroke="${INK}" stroke-width="3"/><path d="M0-88L26-76V-48C26-34 12-26 0-23C-12-26-26-34-26-48V-76Z" fill="#d9f2ee"/>${stroke("M-10-54V-62a10 10 0 0 1 20 0V-54", INK, 4.5)}${box(-14, -55, 28, 22, AMBER, 5, `stroke="${INK}" stroke-width="2.5"`)}${dot(0, -44, 3.5, INK)}`,
  ],
  "ms6-passwoerter-virenschutz": [
    "Schlüssel-Tresor",
    `${basePedestal(SLATE)}${box(-40, -90, 80, 76, "#dbe7f0", 12, `stroke="${INK}" stroke-width="3"`)}${box(-30, -80, 60, 56, "#f8fafc", 8, `stroke="${SLATE}" stroke-width="2"`)}${dot(-6, -52, 18, AMBER, `stroke="${INK}" stroke-width="3"`)}${dot(-6, -52, 7, PAPER)}${stroke("M12-52H30M22-52V-44M28-52V-44", INK, 4.5)}${dot(26, -86, 14, GREEN, `stroke="${PAPER}" stroke-width="3"`)}${stroke("M20-86L24-82 32-91", "#fff", 3.5)}`,
  ],
  "ms6-datensicherung": [
    "Backup-Brücke",
    `${basePedestal(TEAL)}<path d="M-24-66a18 18 0 0 1 34-8 15 15 0 0 1 22 14H-24a12 12 0 0 1 0-24Z" fill="#cfeaf8" stroke="${INK}" stroke-width="2.8"/>${box(-42, -44, 34, 24, "#334155", 4, `stroke="${INK}" stroke-width="2"`)}${box(-38, -40, 26, 15, "#bae6fd", 2)}${box(16, -42, 22, 28, ORANGE, 5, `stroke="${INK}" stroke-width="2"`)}${box(21, -49, 12, 7, "#cbd5e1", 1, `stroke="${INK}" stroke-width="2"`)}${stroke("M-24-46Q-8-64 14-46", GREEN, 4.5)}${shape([[15, -45], [8, -51], [11, -40]], GREEN)}`,
  ],

  /* LB 2: Programmieren */
  "ms6-ablaeufe-sequenz": [
    "Befehls-Schiene",
    `${basePedestal(INDIGO)}${box(-34, -96, 68, 22, "#e0e7ff", 5, `stroke="${INDIGO}" stroke-width="3"`)}${box(-34, -68, 68, 22, "#c7d2fe", 5, `stroke="${INDIGO}" stroke-width="3"`)}${box(-34, -40, 68, 22, "#a5b4fc", 5, `stroke="${INDIGO}" stroke-width="3"`)}${stroke("M-18-85H18M-18-57H10M-18-29H18", INK, 4.5)}${stroke("M0-74V-68M0-46V-40", ORANGE, 4)}${dot(26, -85, 7, AMBER, `stroke="${INK}" stroke-width="2"`)}`,
  ],
  "ms6-bedingungen": [
    "Sensor-Ampel",
    `${basePedestal(INDIGO)}${box(-22, -94, 44, 80, SLATE, 12, `stroke="${INK}" stroke-width="3"`)}${dot(0, -70, 13, GREEN, `stroke="${PAPER}" stroke-width="2.5"`)}${dot(0, -36, 13, RED, `stroke="${PAPER}" stroke-width="2.5"`)}${stroke("M26-76Q40-70 26-64M32-84Q52-70 32-56", TEAL, 4)}${stroke("M-26-42Q-40-36-26-30", AMBER, 4)}`,
  ],
  "ms6-alternative": [
    "Weichen-Modul",
    `${basePedestal(INDIGO)}${box(-40, -94, 80, 32, "#e0e7ff", 4, `stroke="${INK}" stroke-width="2.5"`)}${stroke("M-40-94L0-62L40-94", INK, 2.5)}${box(-40, -62, 40, 44, "#ddf5e4", 3, `stroke="${GREEN}" stroke-width="3"`)}${box(0, -62, 40, 44, "#fef2d4", 3, `stroke="${ORANGE}" stroke-width="3"`)}${stroke("M-26-40L-19-33 -9-48", GREEN, 4.5)}${stroke("M14-48L28-34M28-48L14-34", ORANGE, 4.5)}`,
  ],
  "ms6-bedingte-wiederholung": [
    "Schleifen-Kreisel",
    `${basePedestal(INDIGO)}<path d="M-38-94H38V-70H-14V-18H-38Z" fill="#c7d2fe" stroke="${INDIGO}" stroke-width="3"/>${box(-10, -66, 48, 44, PAPER, 6, `stroke="${INK}" stroke-width="2.5"`)}${stroke("M14-56A13 13 0 1 1 3-39", TEAL, 4.5)}${shape([[0, -45], [10, -42], [2, -32]], TEAL)}${dot(-26, -82, 5, AMBER)}`,
  ],
  "ms6-schachtelung": [
    "Parcours-Turm",
    `${basePedestal(INDIGO)}<path d="M-42-98H42V-74H-20V-18H-42Z" fill="#818cf8" stroke="${INK}" stroke-width="2.5"/>${box(-16, -70, 56, 22, "#fef2d4", 3, `stroke="${INK}" stroke-width="2.2"`)}${stroke("M-16-70L12-48L40-70", INK, 2.2)}${box(-16, -48, 28, 28, "#ddf5e4", 2, `stroke="${GREEN}" stroke-width="2.5"`)}${box(12, -48, 28, 28, "#e0e7ff", 2, `stroke="${BLUE}" stroke-width="2.5"`)}${dot(-2, -34, 6, GREEN)}${dot(26, -34, 6, ORANGE)}`,
  ],
  "ms6-testen-optimieren": [
    "Prüf-Konsole",
    `${basePedestal(SLATE)}${box(-40, -92, 80, 66, "#1e293b", 10, `stroke="${INK}" stroke-width="3"`)}${box(-32, -84, 64, 42, "#0f172a", 6)}${times(3, (i) => `${dot(-18 + i * 18, -63, 7, GREEN)}${stroke(`M${-21 + i * 18}-63l2 3 5-6`, "#fff", 2.4)}`)}${stroke("M-26-34H26", AMBER, 4.5)}${dot(-20, -34, 5, PAPER)}${dot(8, -34, 5, PAPER)}`,
  ],
};

export const moduleName = (id: string): string => ART[id][0];
export const moduleArt = (id: string): string => ART[id][1];

/** The module alone, for a stage header, list or Werkstattkarte. */
export const moduleIcon = (id: string): string =>
  `<svg class="module-icon" viewBox="-54 -108 108 112" aria-hidden="true">${moduleArt(id)}</svg>`;

export const planNumber = (id: string): number =>
  ALL_LESSONS.findIndex((lesson) => lesson.id === id) + 1;
