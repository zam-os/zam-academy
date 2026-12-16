import type { Stage } from "../model/types";

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Verstehen, sprechen und vermitteln",
    subtitle: "Hören, Lesen, Gespräch, Präsentation, Schreiben und Sprachmittlung",
    glyph: "1",
  },
  {
    lb: 2,
    title: "Grammatik für Abschluss und Beruf",
    subtitle: "G/AHR (Steigerung, Zeiten, y/en, Modi, si-Sätze), F (lequel, COD, 2 Pronomen) und A (Passiv, gérondif, mise en relief, Zeitverschiebung)",
    glyph: "2",
  },
  {
    lb: 3,
    title: "Wortschatz und Wendungen",
    subtitle: "Studium, Beruf, Nachhaltigkeit, Wirtschaft, Register und Kompensation",
    glyph: "3",
  },
  {
    lb: 4,
    title: "Interkulturelle Kompetenz",
    subtitle: "Politik, Bildung, Arbeitsalltag, Begegnung, Gestik und Stereotype",
    glyph: "4",
  },
  {
    lb: 5,
    title: "Texte und Medien",
    subtitle: "Lesetechniken, Hörsehtexte, Karikaturen, Statistiken, Wirkung und Produktion",
    glyph: "5",
  },
  {
    lb: 6,
    title: "Lern- und Prüfstrategien",
    subtitle: "Selbstkorrektur, Nachschlagewerke, Sprachvergleich, Portfolio und Zeitmanagement",
    glyph: "6",
  },
  {
    lb: 7,
    title: "Gesellschaft, Wirtschaft und Frankophonie",
    subtitle: "Lebensbedingungen, globale Belange, Branchen, Handel, Kolonialgeschichte, Kultur und Varietäten",
    glyph: "7",
  },
];

export const SOURCES = [
  {
    id: "lpG",
    label: "LehrplanPLUS – Fachoberschule 13 – Französisch Grundkurs 13 (Pflichtfach IW)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_grundkurs",
  },
  {
    id: "lpA",
    label: "LehrplanPLUS – Fachoberschule 13 – Französisch Aufbaukurs 13 (Pflichtfach IW)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_aufbaukurs",
  },
  {
    id: "lpAHR",
    label: "LehrplanPLUS – Fachoberschule 13 – Französisch 13 (AHR)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_ahr",
  },
  {
    id: "lpF",
    label: "LehrplanPLUS – Fachoberschule 13/12 – Französisch fortgeführt (erweiterndes Wahlpflichtfach)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/13/franzoesisch/franzoesisch_fortgefuehrt",
  },
];

export const EDITORIAL_DATE = "16. Dezember 2026";
