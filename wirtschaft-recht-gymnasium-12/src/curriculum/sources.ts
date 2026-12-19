import type { Stage, Track } from "../model/types";

export const EDITORIAL_DATE = "2026-12-10";
const BASE = "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/wirtschaft-und-recht";
export const CURRICULUM_URLS = { gA: `${BASE}/grundlegend`, eA: `${BASE}/erhoeht` };
export const TRACK_SHORT = { gA: "gA", eA: "eA" };
export const TRACK_LABELS = { gA: "Grundlegendes Niveau (gA)", eA: "Erhöhtes Niveau (eA)" };

const SHARED_UNITS = {
  "2.1": "Gesamtwirtschaftliche Lage und volkswirtschaftliche Ziele",
  "2.2": "Wachstum und Beschäftigung",
  "2.3": "Einkommen und soziale Sicherung",
  "3.1": "Rechtstechnische Grundlagen",
  "3.2": "Zivilrecht – Interessenausgleich bei gesetzlichen Schuldverhältnissen",
};
export const UNIT_TITLES: Record<Track, Record<string, string>> = {
  gA: { "1": "BWL", ...SHARED_UNITS },
  eA: {
    "1.1": "Unternehmensaufbau und -ziele",
    "1.2": "Markt und Produktion",
    "1.3": "Jahresabschluss und Bilanzanalyse",
    "1.4": "Investition und Finanzierung",
    "1.5": "Unternehmensführung und Management",
    ...SHARED_UNITS,
  },
};

const STAGE_DETAILS = [
  {
    lb: 1,
    title: "Betriebswirtschaft",
    subtitle: "Unternehmen und Entscheidungen",
    glyph: "◈",
    accent: 1,
  },
  {
    lb: 2,
    title: "Volkswirtschaft",
    subtitle: "Konjunktur, Wachstum und soziale Sicherung",
    glyph: "↗",
    accent: 2,
  },
  { lb: 3, title: "Recht", subtitle: "Kauf, Eigentum und gesetzliche Ansprüche", glyph: "⚖", accent: 3 },
];
export const STAGES: Stage[] = (["gA", "eA"] as const).flatMap((track) =>
  STAGE_DETAILS.map((stage, index) => ({
    ...stage,
    track,
    hours: (track === "gA" ? [16, 26, 14] : [54, 40, 18])[index],
  })),
);

export const SOURCES = [
  { id: "ga", label: "LehrplanPLUS · Wirtschaft und Recht 12 (gA)", url: CURRICULUM_URLS.gA },
  { id: "ea", label: "LehrplanPLUS · Wirtschaft und Recht 12 (eA)", url: CURRICULUM_URLS.eA },
  {
    id: "stabg",
    label: "§ 1 Stabilitäts- und Wachstumsgesetz",
    url: "https://www.gesetze-im-internet.de/stabg/__1.html",
  },
  {
    id: "bgb",
    label: "Bürgerliches Gesetzbuch · Inhaltsverzeichnis",
    url: "https://www.gesetze-im-internet.de/bgb/",
  },
  {
    id: "stvg",
    label: "§ 7 StVG · Haftung des Halters",
    url: "https://www.gesetze-im-internet.de/stvg/__7.html",
  },
];
