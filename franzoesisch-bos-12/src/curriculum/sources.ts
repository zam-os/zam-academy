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
    title: "Grammatik für Alltag und Beruf",
    subtitle: "Basisformen (G/AHR) sowie erweiterte Strukturen, Modi und Bezüge (A/F)",
    glyph: "2",
  },
  {
    lb: 3,
    title: "Wortschatz und Wendungen",
    subtitle: "Beruf, Alltag, Themenwortschatz, Kohärenz und Kompensation",
    glyph: "3",
  },
  {
    lb: 4,
    title: "Interkulturelle Kompetenz",
    subtitle: "Französischsprachige Räume, Perspektiven, Höflichkeit und Begegnung",
    glyph: "4",
  },
  {
    lb: 5,
    title: "Texte und Medien",
    subtitle: "Information, Grafik, Textsorten, Gestaltung und eigene Produktion",
    glyph: "5",
  },
  {
    lb: 6,
    title: "Lern- und Prüfstrategien",
    subtitle: "Wortnetze, Wörterbuch, Sprachenvergleich, Fehler, Zeit- und Selbstmanagement",
    glyph: "6",
  },
  {
    lb: 7,
    title: "Lebenswelt und Arbeitswelt",
    subtitle: "Alltag, Gesellschaft, Branchen, Gesundheit, Berufswelt und Francophonie",
    glyph: "7",
  },
];

export const SOURCES = [
  {
    id: "lpG",
    label: "LehrplanPLUS – Berufsoberschule 12 – Französisch Grundkurs (Pflichtfach IW)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_grundkurs",
  },
  {
    id: "lpA",
    label: "LehrplanPLUS – Berufsoberschule 12 – Französisch Aufbaukurs (Pflichtfach IW)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_aufbaukurs",
  },
  {
    id: "lpAHR",
    label: "LehrplanPLUS – Berufsoberschule 12 – Französisch 12 (AHR)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_ahr",
  },
  {
    id: "lpF",
    label: "LehrplanPLUS – Berufsoberschule 12/13 – Französisch fortgeführt (erweiterndes Wahlpflichtfach)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/12/franzoesisch/franzoesisch_fortgefuehrt",
  },
];

export const EDITORIAL_DATE = "14. Dezember 2026";
