import type { Course } from "../model/types";

export const UNITS: Record<string, { lb: number; plan: string; title: string }> = {
  "1.1": { lb: 1, plan: "1.1", title: "Kommunikative Fertigkeiten" },
  "1.2.2": { lb: 2, plan: "1.2", title: "Sprachliche Mittel: Grammatik" },
  "1.2.1": { lb: 3, plan: "1.2", title: "Sprachliche Mittel: Wortschatz" },
  "2": { lb: 4, plan: "2", title: "Interkulturelle Kompetenzen" },
  "3": { lb: 5, plan: "3", title: "Text- und Medienkompetenzen" },
  "4": { lb: 6, plan: "4", title: "Methodische Kompetenzen" },
  "5": { lb: 7, plan: "5", title: "Themengebiete" },
};

export const UNIT_ORDER = ["1.1", "1.2.2", "1.2.1", "2", "3", "4", "5"] as const;

const codeRange = (track: Course, unit: string, count: number) =>
  Array.from({ length: count }, (_, index) => `${track}-${unit}.${index + 1}`);

export const ALL_EXPECTATIONS = [
  ...codeRange("G", "1.1", 23),
  ...codeRange("G", "1.2.1", 3),
  ...codeRange("G", "1.2.2", 4),
  ...codeRange("G", "2", 6),
  ...codeRange("G", "3", 9),
  ...codeRange("G", "4", 7),
  ...codeRange("G", "5", 6),
  ...codeRange("A", "1.1", 22),
  ...codeRange("A", "1.2.1", 3),
  ...codeRange("A", "1.2.2", 3),
  ...codeRange("A", "2", 6),
  ...codeRange("A", "3", 9),
  ...codeRange("A", "4", 6),
  ...codeRange("A", "5", 8),
  ...codeRange("AHR", "1.1", 23),
  ...codeRange("AHR", "1.2.1", 3),
  ...codeRange("AHR", "1.2.2", 4),
  ...codeRange("AHR", "2", 6),
  ...codeRange("AHR", "3", 9),
  ...codeRange("AHR", "4", 7),
  ...codeRange("AHR", "5", 6),
  ...codeRange("F", "1.1", 23),
  ...codeRange("F", "1.2.1", 3),
  ...codeRange("F", "1.2.2", 5),
  ...codeRange("F", "2", 6),
  ...codeRange("F", "3", 8),
  ...codeRange("F", "4", 7),
  ...codeRange("F", "5", 6),
];

const ga = (...codes: string[]) =>
  codes.flatMap((code) => [`G-${code}`, `AHR-${code}`]);
const gaf = (...codes: string[]) =>
  codes.flatMap((code) => [`G-${code}`, `AHR-${code}`, `F-${code}`]);
const gaa = (...codes: string[]) =>
  codes.flatMap((code) => [`G-${code}`, `A-${code}`, `AHR-${code}`]);
const all4 = (...codes: string[]) =>
  codes.flatMap((code) => [`G-${code}`, `A-${code}`, `AHR-${code}`, `F-${code}`]);

export const LESSON_OVERRIDES: Record<
  string,
  { lb: number; unit: string; covers: string[]; tracks: Course[] }
> = {
  // Stage 1: Kommunikative Fertigkeiten (14 Lektionen)
  "frfos13-hoeren-global-detail": {
    lb: 1,
    unit: "1.1",
    covers: all4("1.1.1", "1.1.2", "1.1.3"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-lesen-textsorte-absicht": {
    lb: 1,
    unit: "1.1",
    covers: all4("1.1.4", "1.1.5", "1.1.6", "1.1.7"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-dienstleistung-konflikt": {
    lb: 1,
    unit: "1.1",
    covers: all4("1.1.8"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-erfahrungen-plaene": {
    lb: 1,
    unit: "1.1",
    covers: [...all4("1.1.9"), ...gaf("1.1.12"), "A-1.1.11"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-meinung-gefuehle": {
    lb: 1,
    unit: "1.1",
    covers: [...all4("1.1.10"), ...gaf("1.1.11")],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-kurzpraesentation": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.14"), "A-1.1.13"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-aussprache": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.15", "1.1.16"), "A-1.1.14", "A-1.1.15"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-forum-schuelerzeitung": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.17"), "A-1.1.16"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-strukturwoerter": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.18"), "A-1.1.17"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-stellung-nehmen": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.19"), "A-1.1.18"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-rechtschreibung": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.20"), "A-1.1.19"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-mediation-deutsch": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.21"), "A-1.1.20"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-sprachmittler-probleme": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.13", "1.1.22"), "A-1.1.12", "A-1.1.21"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-uebersetzen": {
    lb: 1,
    unit: "1.1",
    covers: [...gaf("1.1.23"), "A-1.1.22"],
    tracks: ["G", "A", "AHR", "F"],
  },

  // Stage 2: Grammatik für Abschluss und Beruf (23 Lektionen)
  "frfos13-adjektiv-steigerung": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.1"),
    tracks: ["G", "AHR"],
  },
  "frfos13-adverbes": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.1"),
    tracks: ["G", "AHR"],
  },
  "frfos13-verneinung-rien-personne": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.1"),
    tracks: ["G", "AHR"],
  },
  "frfos13-relatifs-dont-ce-qui-que": {
    lb: 2,
    unit: "1.2.2",
    covers: gaf("1.2.2.1"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-brueche-prozente": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.1"),
    tracks: ["G", "AHR"],
  },
  "frfos13-relatifs-lequel-pronoms": {
    lb: 2,
    unit: "1.2.2",
    covers: ["F-1.2.2.1"],
    tracks: ["F"],
  },
  "frfos13-verbes-irreguliers": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.2"),
    tracks: ["G", "AHR"],
  },
  "frfos13-imparfait-passe-compose": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.2"),
    tracks: ["G", "AHR"],
  },
  "frfos13-plus-que-parfait": {
    lb: 2,
    unit: "1.2.2",
    covers: gaf("1.2.2.2"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-futur-simple": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.2"),
    tracks: ["G", "AHR"],
  },
  "frfos13-pronoms-y-en": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.3"),
    tracks: ["G", "AHR"],
  },
  "frfos13-accord-cod-antepose": {
    lb: 2,
    unit: "1.2.2",
    covers: ["F-1.2.2.3"],
    tracks: ["F"],
  },
  "frfos13-deux-pronoms-y-en": {
    lb: 2,
    unit: "1.2.2",
    covers: ["F-1.2.2.3"],
    tracks: ["F"],
  },
  "frfos13-conditionnel-present": {
    lb: 2,
    unit: "1.2.2",
    covers: ga("1.2.2.4"),
    tracks: ["G", "AHR"],
  },
  "frfos13-conditionnel-passe": {
    lb: 2,
    unit: "1.2.2",
    covers: gaf("1.2.2.4"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-si-saetze": {
    lb: 2,
    unit: "1.2.2",
    covers: gaf("1.2.2.4"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-subjonctif-present": {
    lb: 2,
    unit: "1.2.2",
    covers: gaf("1.2.2.4"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-temps-modes-revision": {
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.1"],
    tracks: ["A"],
  },
  "frfos13-voix-passive": {
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
    tracks: ["A", "F"],
  },
  "frfos13-gerondif": {
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
    tracks: ["A", "F"],
  },
  "frfos13-participe-present": {
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
    tracks: ["A", "F"],
  },
  "frfos13-mise-en-relief": {
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2"],
    tracks: ["A"],
  },
  "frfos13-discours-indirect-passe": {
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.3"],
    tracks: ["A"],
  },

  // Stage 3: Wortschatz und Wendungen (6 Lektionen)
  "frfos13-wortschatz-bewerbung": {
    lb: 3,
    unit: "1.2.1",
    covers: all4("1.2.1.1", "1.2.1.2"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-wortschatz-umwelt-engagement": {
    lb: 3,
    unit: "1.2.1",
    covers: all4("1.2.1.1", "1.2.1.2"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-wortschatz-wirtschaft": {
    lb: 3,
    unit: "1.2.1",
    covers: all4("1.2.1.1", "1.2.1.2"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-konnektoren-register": {
    lb: 3,
    unit: "1.2.1",
    covers: all4("1.2.1.2"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-umschreiben": {
    lb: 3,
    unit: "1.2.1",
    covers: all4("1.2.1.3"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-wortbildung": {
    lb: 3,
    unit: "1.2.1",
    covers: [...all4("1.2.1.3"), "G-4.4", "A-4.4", "AHR-4.5", "F-4.4"],
    tracks: ["G", "A", "AHR", "F"],
  },

  // Stage 4: Interkulturelle Kompetenz (4 Lektionen)
  "frfos13-kultur-politik-bildung": {
    lb: 4,
    unit: "2",
    covers: all4("2.1"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-lebenswelt-vergleich": {
    lb: 4,
    unit: "2",
    covers: all4("2.2", "2.3"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-begegnung-konventionen": {
    lb: 4,
    unit: "2",
    covers: all4("2.4", "2.5"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-stereotype-vorurteile": {
    lb: 4,
    unit: "2",
    covers: all4("2.6"),
    tracks: ["G", "A", "AHR", "F"],
  },

  // Stage 5: Texte und Medien (6 Lektionen)
  "frfos13-lesetechniken": {
    lb: 5,
    unit: "3",
    covers: all4("3.1", "3.2"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-hoer-hoersehtexte": {
    lb: 5,
    unit: "3",
    covers: all4("3.3"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-grafiken-karikaturen": {
    lb: 5,
    unit: "3",
    covers: all4("3.4"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-funktion-wirkung": {
    lb: 5,
    unit: "3",
    covers: all4("3.5"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-textplanung-konventionen": {
    lb: 5,
    unit: "3",
    covers: all4("3.6", "3.7", "3.8"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-medien-kreativ": {
    lb: 5,
    unit: "3",
    covers: gaa("3.9"),
    tracks: ["G", "A", "AHR"],
  },

  // Stage 6: Lern- und Prüfstrategien (6 Lektionen)
  "frfos13-selbstkorrektur-lernen": {
    lb: 6,
    unit: "4",
    covers: all4("4.1"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-nachschlagewerke": {
    lb: 6,
    unit: "4",
    covers: all4("4.2"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-sprachvergleich": {
    lb: 6,
    unit: "4",
    covers: all4("4.3"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-authentische-quellen": {
    lb: 6,
    unit: "4",
    covers: ["G-4.5", "AHR-4.4", "A-4.5", "F-4.5"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-lernprozess-portfolio": {
    lb: 6,
    unit: "4",
    covers: ["G-4.6", "G-4.7", "A-4.5", "A-4.6", "AHR-4.6", "AHR-4.7", "F-4.5", "F-4.6"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-zeit-selbstmanagement": {
    lb: 6,
    unit: "4",
    covers: ["F-4.7"],
    tracks: ["F"],
  },

  // Stage 7: Gesellschaft, Wirtschaft und Frankophonie (9 Lektionen)
  "frfos13-lebensbedingungen-zukunft": {
    lb: 7,
    unit: "5",
    covers: all4("5.1", "5.2", "5.3"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-soziale-globale-belange": {
    lb: 7,
    unit: "5",
    covers: all4("5.1", "5.2", "5.4"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-aktuelle-ereignisse": {
    lb: 7,
    unit: "5",
    covers: all4("5.1", "5.2", "5.4"),
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-studium-beruf-branchen": {
    lb: 7,
    unit: "5",
    covers: gaf("5.1", "5.2", "5.5"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-globale-wirtschaft-werbung": {
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.5"],
    tracks: ["A"],
  },
  "frfos13-regionen-feste-frankophonie": {
    lb: 7,
    unit: "5",
    covers: gaf("5.1", "5.2", "5.6"),
    tracks: ["G", "AHR", "F"],
  },
  "frfos13-kolonialisierung-maghreb": {
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.6"],
    tracks: ["A"],
  },
  "frfos13-geschichte-kultur-frankreich": {
    lb: 7,
    unit: "5",
    covers: [...all4("5.1", "5.2"), "G-5.6", "AHR-5.6", "F-5.6", "A-5.7"],
    tracks: ["G", "A", "AHR", "F"],
  },
  "frfos13-sprachreflexion-varietaeten": {
    lb: 7,
    unit: "5",
    covers: ["A-5.1", "A-5.2", "A-5.8"],
    tracks: ["A"],
  },
};
