/**
 * The three official Französisch 12 tracks are intentionally kept in one
 * package. gA and eA run through grades 12/13; the late-starting track is a
 * separate Grade 12 plan.
 */
export const UNITS: Record<string, { lb: number; plan: string; title: string }> = {
  "1.1": { lb: 1, plan: "1.1", title: "Kommunikative Fertigkeiten" },
  "1.2.grammar": { lb: 2, plan: "1.2", title: "Sprachliche Mittel: Grammatik" },
  "1.2.language": { lb: 3, plan: "1.2", title: "Sprachliche Mittel: Wortschatz und Aussprache" },
  "2": { lb: 4, plan: "2", title: "Interkulturelle Kompetenzen" },
  "3": { lb: 5, plan: "3", title: "Text- und Medienkompetenzen" },
  "4": { lb: 6, plan: "4", title: "Methodische Kompetenzen" },
  "5": { lb: 7, plan: "5", title: "Themengebiete" },
};

export const UNIT_ORDER = [
  "1.1",
  "1.2.grammar",
  "1.2.language",
  "2",
  "3",
  "4",
  "5",
] as const;

export const ALL_EXPECTATIONS: string[] = [
  ...Array.from({ length: 84 }, (_, i) => `ga:${String(i + 1).padStart(3, "0")}`),
  ...Array.from({ length: 96 }, (_, i) => `ea:${String(i + 1).padStart(3, "0")}`),
  ...Array.from({ length: 60 }, (_, i) => `sp:${String(i + 1).padStart(3, "0")}`),
];
