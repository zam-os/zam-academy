import type { Track } from "../model/types";

export interface UnitMeta {
  lb: number;
  plan: string;
  title: string;
}

export const UNITS: Record<string, UnitMeta> = {
  "1.1.1": { lb: 1, plan: "1.1", title: "Hör- und Hörsehverstehen" },
  "1.1.2": { lb: 1, plan: "1.1", title: "Leseverstehen" },
  "1.1.3": { lb: 1, plan: "1.1", title: "Sprechen" },
  "1.1.4": { lb: 1, plan: "1.1", title: "Schreiben" },
  "1.1.5": { lb: 1, plan: "1.1", title: "Sprachmittlung" },
  "1.2.2": { lb: 2, plan: "1.2", title: "Grammatik" },
  "1.2.1": { lb: 3, plan: "1.2", title: "Wortschatz" },
  "2": { lb: 4, plan: "2", title: "Interkulturelle Kompetenzen" },
  "3": { lb: 5, plan: "3", title: "Text- und Medienkompetenzen" },
  "4": { lb: 6, plan: "4", title: "Methodische Kompetenzen" },
  "5": { lb: 7, plan: "5", title: "Themengebiete" },
};

export const UNIT_ORDER = [
  "1.1.1",
  "1.1.2",
  "1.1.3",
  "1.1.4",
  "1.1.5",
  "1.2.2",
  "1.2.1",
  "2",
  "3",
  "4",
  "5",
] as const;

export interface LessonMeta {
  tracks: Track[];
  lb: number;
  unit: string;
  covers: string[];
}

export const LESSON_META: Record<string, LessonMeta> = {
  // Stufe 1: Kommunikative Fertigkeiten (10 Lektionen)
  "frbos13-hoeren-global-detail": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.1",
    covers: ["G-1.1.1.1", "A-1.1.1.1", "AHR-1.1.1.1", "F-1.1.1.1"],
  },
  "frbos13-hoeren-beruf-medien": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.1",
    covers: [
      "G-1.1.1.2",
      "G-1.1.1.3",
      "A-1.1.1.2",
      "A-1.1.1.3",
      "AHR-1.1.1.2",
      "AHR-1.1.1.3",
      "F-1.1.1.2",
      "F-1.1.1.3",
    ],
  },
  "frbos13-lesen-global-detail": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.2",
    covers: [
      "G-1.1.2.1",
      "G-1.1.2.2",
      "A-1.1.2.1",
      "A-1.1.2.2",
      "AHR-1.1.2.1",
      "AHR-1.1.2.2",
      "F-1.1.2.1",
      "F-1.1.2.2",
    ],
  },
  "frbos13-lesen-argumente-exzerpt": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.2",
    covers: [
      "G-1.1.2.3",
      "G-1.1.2.4",
      "A-1.1.2.3",
      "A-1.1.2.4",
      "AHR-1.1.2.3",
      "AHR-1.1.2.4",
      "F-1.1.2.3",
      "F-1.1.2.4",
    ],
  },
  "frbos13-sprechen-alltag-beruf": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.3",
    covers: [
      "G-1.1.3.1",
      "G-1.1.3.2",
      "G-1.1.3.6",
      "A-1.1.3.1",
      "A-1.1.3.2",
      "A-1.1.3.5",
      "AHR-1.1.3.1",
      "AHR-1.1.3.2",
      "AHR-1.1.3.6",
      "F-1.1.3.1",
      "F-1.1.3.2",
      "F-1.1.3.6",
    ],
  },
  "frbos13-sprechen-diskussion-interview": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.3",
    covers: [
      "G-1.1.3.3",
      "G-1.1.3.4",
      "G-1.1.3.5",
      "A-1.1.3.3",
      "A-1.1.3.4",
      "AHR-1.1.3.3",
      "AHR-1.1.3.4",
      "AHR-1.1.3.5",
      "F-1.1.3.3",
      "F-1.1.3.4",
      "F-1.1.3.5",
    ],
  },
  "frbos13-sprechen-praesentation-phonetik": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.3",
    covers: [
      "G-1.1.3.7",
      "G-1.1.3.8",
      "G-1.1.3.9",
      "A-1.1.3.6",
      "A-1.1.3.7",
      "A-1.1.3.8",
      "AHR-1.1.3.7",
      "AHR-1.1.3.8",
      "AHR-1.1.3.9",
      "F-1.1.3.7",
      "F-1.1.3.8",
      "F-1.1.3.9",
    ],
  },
  "frbos13-schreiben-korrespondenz-text": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.4",
    covers: [
      "G-1.1.4.1",
      "G-1.1.4.3",
      "A-1.1.4.1",
      "A-1.1.4.3",
      "AHR-1.1.4.1",
      "AHR-1.1.4.3",
      "F-1.1.4.1",
      "F-1.1.4.3",
    ],
  },
  "frbos13-schreiben-stellungnahme-norm": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.4",
    covers: [
      "G-1.1.4.2",
      "G-1.1.4.4",
      "A-1.1.4.2",
      "A-1.1.4.4",
      "AHR-1.1.4.2",
      "AHR-1.1.4.4",
      "F-1.1.4.2",
      "F-1.1.4.4",
    ],
  },
  "frbos13-sprachmittlung-alltag-medien": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 1,
    unit: "1.1.5",
    covers: [
      "G-1.1.5.1",
      "G-1.1.5.2",
      "G-1.1.5.3",
      "A-1.1.5.1",
      "A-1.1.5.2",
      "A-1.1.5.3",
      "AHR-1.1.5.1",
      "AHR-1.1.5.2",
      "AHR-1.1.5.3",
      "F-1.1.5.1",
      "F-1.1.5.2",
      "F-1.1.5.3",
    ],
  },

  // Stufe 2: Grammatik (16 Lektionen)
  "frbos13-adjektiv-adverb": {
    tracks: ["G", "AHR"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.1", "AHR-1.2.2.1"],
  },
  "frbos13-verneinung-mengen": {
    tracks: ["G", "AHR"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.1", "AHR-1.2.2.1"],
  },
  "frbos13-relativpronomen-dont-ce": {
    tracks: ["G", "AHR", "F"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.1", "AHR-1.2.2.1", "F-1.2.2.1"],
  },
  "frbos13-demonstrativ-possessiv": {
    tracks: ["F"],
    lb: 2,
    unit: "1.2.2",
    covers: ["F-1.2.2.1"],
  },
  "frbos13-verben-zeiten-imparfait-futur": {
    tracks: ["G", "AHR", "A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.2", "AHR-1.2.2.2", "A-1.2.2.1"],
  },
  "frbos13-plus-que-parfait": {
    tracks: ["G", "AHR", "F", "A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.2", "AHR-1.2.2.2", "F-1.2.2.2", "A-1.2.2.1"],
  },
  "frbos13-pronomen-y-en": {
    tracks: ["G", "AHR", "F"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.3", "AHR-1.2.2.3", "F-1.2.2.3"],
  },
  "frbos13-zwei-pronomen-accord": {
    tracks: ["F", "A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["F-1.2.2.3", "A-1.2.2.1"],
  },
  "frbos13-conditionnel-present-passe": {
    tracks: ["G", "AHR", "F", "A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.4", "AHR-1.2.2.4", "F-1.2.2.4", "A-1.2.2.1"],
  },
  "frbos13-bedingungssaetze-1-2-3": {
    tracks: ["G", "AHR", "F", "A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.4", "AHR-1.2.2.4", "F-1.2.2.4", "A-1.2.2.1"],
  },
  "frbos13-subjonctif-present": {
    tracks: ["G", "AHR", "F", "A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.4", "AHR-1.2.2.4", "F-1.2.2.4", "A-1.2.2.1"],
  },
  "frbos13-voix-passive": {
    tracks: ["A", "F"],
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
  },
  "frbos13-gerondif": {
    tracks: ["A", "F"],
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
  },
  "frbos13-participe-present": {
    tracks: ["A", "F"],
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2", "F-1.2.2.5"],
  },
  "frbos13-mise-en-relief": {
    tracks: ["A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.2"],
  },
  "frbos13-indirekte-rede-zeitverschiebung": {
    tracks: ["A"],
    lb: 2,
    unit: "1.2.2",
    covers: ["A-1.2.2.3"],
  },

  // Stufe 3: Wortschatz (4 Lektionen)
  "frbos13-wortschatz-beruf-gesellschaft": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 3,
    unit: "1.2.1",
    covers: ["G-1.2.1.1", "A-1.2.1.1", "AHR-1.2.1.1", "F-1.2.1.1"],
  },
  "frbos13-register-wendungen": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 3,
    unit: "1.2.1",
    covers: ["G-1.2.1.2", "A-1.2.1.2", "AHR-1.2.1.2", "F-1.2.1.2"],
  },
  "frbos13-umschreiben-kompensation": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 3,
    unit: "1.2.1",
    covers: ["G-1.2.1.3", "A-1.2.1.3", "AHR-1.2.1.3", "F-1.2.1.3"],
  },
  "frbos13-wortbildung-faux-amis": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 3,
    unit: "1.2.1",
    covers: ["G-1.2.1.1", "A-1.2.1.1", "AHR-1.2.1.1", "F-1.2.1.1"],
  },

  // Stufe 4: Interkulturelle Kompetenzen (5 Lektionen)
  "frbos13-frankophonie-orientierung": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 4,
    unit: "2",
    covers: ["G-2.1", "A-2.1", "AHR-2.1", "F-2.1"],
  },
  "frbos13-lebenswelt-vergleich": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 4,
    unit: "2",
    covers: ["G-2.2", "A-2.2", "AHR-2.2", "F-2.2"],
  },
  "frbos13-denkweisen-werte": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 4,
    unit: "2",
    covers: ["G-2.3", "A-2.3", "AHR-2.3", "F-2.3"],
  },
  "frbos13-begegnung-nonverbal": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 4,
    unit: "2",
    covers: ["G-2.4", "G-2.5", "A-2.4", "A-2.5", "AHR-2.4", "AHR-2.5", "F-2.4", "F-2.5"],
  },
  "frbos13-stereotype-vorurteile": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 4,
    unit: "2",
    covers: ["G-2.6", "A-2.6", "AHR-2.6", "F-2.6"],
  },

  // Stufe 5: Text- und Medienkompetenzen (5 Lektionen)
  "frbos13-wortentschluesselung-lesetechnik": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 5,
    unit: "3",
    covers: ["G-3.1", "G-3.2", "A-3.1", "A-3.2", "AHR-3.1", "AHR-3.2", "F-3.1", "F-3.2"],
  },
  "frbos13-hoersehen-bildanalyse": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 5,
    unit: "3",
    covers: ["G-3.3", "G-3.4", "A-3.3", "A-3.4", "AHR-3.3", "AHR-3.4", "F-3.3", "F-3.4"],
  },
  "frbos13-funktion-wirkung-register": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 5,
    unit: "3",
    covers: ["G-3.5", "A-3.5", "AHR-3.5", "F-3.5"],
  },
  "frbos13-planen-quellen-konventionen": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 5,
    unit: "3",
    covers: [
      "G-3.6",
      "G-3.7",
      "G-3.8",
      "A-3.6",
      "A-3.7",
      "A-3.8",
      "AHR-3.6",
      "AHR-3.7",
      "AHR-3.8",
      "F-3.6",
      "F-3.7",
      "F-3.8",
    ],
  },
  "frbos13-medien-kreativ-praesentation": {
    tracks: ["G", "A", "AHR"],
    lb: 5,
    unit: "3",
    covers: ["G-3.9", "A-3.9", "AHR-3.9"],
  },

  // Stufe 6: Methodische Kompetenzen (4 Lektionen)
  "frbos13-selbstkorrektur-lerntechniken": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 6,
    unit: "4",
    covers: ["G-4.1", "A-4.1", "AHR-4.1", "F-4.1"],
  },
  "frbos13-nachschlagewerke-kontrastiv": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 6,
    unit: "4",
    covers: ["G-4.2", "G-4.3", "A-4.2", "A-4.3", "AHR-4.2", "AHR-4.3", "F-4.2", "F-4.3"],
  },
  "frbos13-erschliessen-authentisch": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 6,
    unit: "4",
    covers: ["G-4.4", "G-4.5", "A-4.4", "AHR-4.4", "AHR-4.5", "F-4.4"],
  },
  "frbos13-lernreflexion-zeitmanagement": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 6,
    unit: "4",
    covers: ["G-4.6", "G-4.7", "A-4.5", "A-4.6", "AHR-4.6", "AHR-4.7", "F-4.5", "F-4.6", "F-4.7"],
  },

  // Stufe 7: Themengebiete (8 Lektionen)
  "frbos13-individuum-lebensplaene": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 7,
    unit: "5",
    covers: [
      "G-5.1",
      "G-5.2",
      "G-5.3",
      "A-5.1",
      "A-5.2",
      "A-5.3",
      "AHR-5.1",
      "AHR-5.2",
      "AHR-5.3",
      "F-5.1",
      "F-5.2",
      "F-5.3",
    ],
  },
  "frbos13-gesellschaft-soziales-klima": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 7,
    unit: "5",
    covers: ["G-5.4", "A-5.4", "AHR-5.4", "F-5.4"],
  },
  "frbos13-wirtschaft-beruf-branchen": {
    tracks: ["G", "AHR", "F"],
    lb: 7,
    unit: "5",
    covers: ["G-5.5", "AHR-5.5", "F-5.5"],
  },
  "frbos13-globale-wirtschaft-werbung": {
    tracks: ["A"],
    lb: 7,
    unit: "5",
    covers: ["A-5.5"],
  },
  "frbos13-regionen-feste-persoenlichkeiten": {
    tracks: ["G", "AHR", "F"],
    lb: 7,
    unit: "5",
    covers: ["G-5.6", "AHR-5.6", "F-5.6"],
  },
  "frbos13-geschichte-politik-kultur": {
    tracks: ["G", "A", "AHR", "F"],
    lb: 7,
    unit: "5",
    covers: ["G-5.6", "A-5.7", "AHR-5.6", "F-5.6"],
  },
  "frbos13-kolonialisierung-maghreb": {
    tracks: ["A", "F"],
    lb: 7,
    unit: "5",
    covers: ["A-5.6", "F-5.6"],
  },
  "frbos13-sprachreflexion-varietaeten": {
    tracks: ["A", "F"],
    lb: 7,
    unit: "5",
    covers: ["A-5.8", "F-5.1"],
  },
};

export const ALL_EXPECTATIONS: string[] = [
  ...new Set(Object.values(LESSON_META).flatMap((m) => m.covers)),
];
