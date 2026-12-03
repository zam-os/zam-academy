import type { Stage } from "../model/types";

export const CURRICULUM_URL =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/wirtschaft-und-recht";
export const EDITORIAL_DATE = "02.12.2026";
export const SOURCES = [
  { id: "lehrplan", label: "LehrplanPLUS · Wirtschaft und Recht 9 (WWG)", url: CURRICULUM_URL },
  { id: "bgb", label: "Bürgerliches Gesetzbuch (BGB)", url: "https://www.gesetze-im-internet.de/bgb/" },
  { id: "gmbhg", label: "GmbH-Gesetz (GmbHG)", url: "https://www.gesetze-im-internet.de/gmbhg/" },
  { id: "hgb", label: "Handelsgesetzbuch (HGB)", url: "https://www.gesetze-im-internet.de/hgb/" },
];

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Recht als Handlungsrahmen",
    subtitle: "Kaufverträge prüfen und Käuferrechte anwenden",
    hours: 14,
    glyph: "⚖",
  },
  {
    lb: 2,
    title: "Ein Geschäftsmodell entwickeln",
    subtitle: "Eine Fahrradwerkstatt planen und Entscheidungen begründen",
    hours: 18,
    glyph: "⚙",
  },
  {
    lb: 3,
    title: "Jahresabschluss",
    subtitle: "Bilanz und GuV lesen, buchen und Kennzahlen vergleichen",
    hours: 24,
    glyph: "▥",
  },
];
