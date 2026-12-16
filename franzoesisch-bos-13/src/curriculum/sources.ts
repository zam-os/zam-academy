import type { Stage } from "../model/types";

export const EDITORIAL_DATE = "16. Dezember 2026";

export interface Source {
  id: string;
  label: string;
  url: string;
}

export const SOURCES: Source[] = [
  {
    id: "lpG",
    label: "LehrplanPLUS Bayern: Berufsoberschule · Französisch Grundkurs 13 (Pflichtfach IW)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_grundkurs",
  },
  {
    id: "lpA",
    label: "LehrplanPLUS Bayern: Berufsoberschule · Französisch Aufbaukurs 13 (Pflichtfach IW)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_aufbaukurs",
  },
  {
    id: "lpAHR",
    label: "LehrplanPLUS Bayern: Berufsoberschule · Französisch 13 (AHR)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_ahr",
  },
  {
    id: "lpF",
    label: "LehrplanPLUS Bayern: Berufsoberschule · Französisch fortgeführt 12 und 13 (erweiterndes Wahlpflichtfach)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/bos/13/franzoesisch/franzoesisch_fortgefuehrt",
  },
];

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Kommunikative Fertigkeiten",
    subtitle: "Hören, Lesen, Sprechen, Schreiben und Sprachmittlung in Alltag und Beruf",
    glyph: "1",
  },
  {
    lb: 2,
    title: "Grammatik",
    subtitle: "Zeiten, Modi, Pronomen, Satzbau und stilistische Strukturen der BOS 13",
    glyph: "2",
  },
  {
    lb: 3,
    title: "Wortschatz",
    subtitle: "Themenwortschatz, Register, idiomatische Wendungen und Kompensationsstrategien",
    glyph: "3",
  },
  {
    lb: 4,
    title: "Interkulturelle Kompetenzen",
    subtitle: "Frankophonie, Lebens- und Arbeitswelten, Umgangsformen und Stereotype",
    glyph: "4",
  },
  {
    lb: 5,
    title: "Text- und Medienkompetenzen",
    subtitle: "Lesetechniken, Hörsehen, Bildanalyse, Textwirkung und Quellenarbeit",
    glyph: "5",
  },
  {
    lb: 6,
    title: "Methodische Kompetenzen",
    subtitle: "Selbstkorrektur, Nachschlagewerke, Sprachvergleich, Portfolio und Zeitmanagement",
    glyph: "6",
  },
  {
    lb: 7,
    title: "Themengebiete",
    subtitle: "Individuum, Gesellschaft, Wirtschaft, Geschichte, Frankophonie und Sprachreflexion",
    glyph: "7",
  },
];
