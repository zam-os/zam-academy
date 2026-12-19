/**
 * The three official Französisch tracks of grade 13 are kept in one package.
 * gA and eA follow the joint 12/13 Fachlehrpläne (Französisch 12 is their
 * first year; this package is the Abitur year and teaches new material for
 * the same competences); the late-starting track has its own Grade 13 plan.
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
  ...Array.from({ length: 56 }, (_, i) => `sp:${String(i + 1).padStart(3, "0")}`),
];
