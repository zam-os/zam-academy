import type { Stage } from "../model/types";

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Verstehen, sprechen und vermitteln",
    subtitle: "Hören, Lesen, Gespräch, Präsentation, Schreiben und Sprachmittlung",
    glyph: "💬",
  },
  {
    lb: 2,
    title: "Grammatik für Alltag und Beruf",
    subtitle: "Personen, Tätigkeiten, Zeiten, Pronomen, indirekte Rede und Aufbaukurs-Erweiterung",
    glyph: "🧩",
  },
  {
    lb: 3,
    title: "Wortschatz und Wendungen",
    subtitle: "Beruf, Alltag, Themenwortschatz, Kohärenz und Kompensation",
    glyph: "🔤",
  },
  {
    lb: 4,
    title: "Interkulturelle Kompetenz",
    subtitle: "Französischsprachige Räume, Perspektiven, Respekt und Alltag",
    glyph: "🤝",
  },
  {
    lb: 5,
    title: "Texte und Medien",
    subtitle: "Information, Bilder, kurze Texte, Formate und eigene Produktion",
    glyph: "📰",
  },
  {
    lb: 6,
    title: "Lern- und Prüfstrategien",
    subtitle: "Wortnetze, Wörterbuch, Sprachenvergleich, Fehler und Quellen",
    glyph: "🧠",
  },
  {
    lb: 7,
    title: "Lebenswelt und Arbeitswelt",
    subtitle: "Alltag, Jugend, aktuelle Ereignisse, Ausbildung, Beruf und Francophonie",
    glyph: "🌍",
  },
];

export const SOURCES = [
  {
    id: "lp",
    label: "LehrplanPLUS - Fachoberschule 12/11 - Französisch - Grundkurs",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/franzoesisch/franzoesisch_grundkurs",
  },
  {
    id: "lpA",
    label: "LehrplanPLUS - Fachoberschule 12/11 - Französisch - Aufbaukurs",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/fos/12/franzoesisch/franzoesisch_aufbaukurs",
  },
];

export const EDITORIAL_DATE = "8. Dezember 2026";
