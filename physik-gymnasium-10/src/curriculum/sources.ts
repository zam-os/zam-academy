import type { Source, Stage, Track } from "../model/types";

/** The same Fachlehrplan serves all tracks. Only Lernbereich 5 is NTG. */
export const CURRICULUM_URL =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/physik";
export const curriculumUrl = (_track: Track): string => CURRICULUM_URL;
export const trackLabel = (track: Track): string =>
  track === "NTG" ? "NTG" : "Andere Ausbildungsrichtungen";

export const SOURCES: Source[] = [
  {
    id: "lp",
    label: "LehrplanPLUS Physik 10 · Gymnasium",
    url: CURRICULUM_URL,
  },
  {
    id: "discovery",
    label: "NobelPrize.org · Henri Becquerels Nobelvortrag (englisch)",
    url: "https://www.nobelprize.org/prizes/physics/1903/becquerel/lecture/",
  },
  {
    id: "radiation",
    label: "OpenStax · Strahlungsarten und Ionisation (englisch)",
    url: "https://openstax.org/books/college-physics-2e/pages/31-1-nuclear-radioactivity",
  },
];

export const STAGES: Stage[] = [
  {
    lb: 1,
    title: "Magnetfelder, Motor, Induktion, Generator und Transformator",
    shortTitle: "Elektromagnetismus",
  },
  {
    lb: 2,
    title: "Impulsbilanz, Stöße und Wechselwirkungsgesetz",
    shortTitle: "Impulserhaltung",
  },
  {
    lb: 3,
    title: "Diagramme, freier Fall, waagrechter Wurf und Anhalteweg",
    shortTitle: "Bewegungen modellieren",
  },
  {
    lb: 4,
    title: "Strahlung, Kernumwandlungen und ihre Anwendungen",
    shortTitle: "Kernphysik",
  },
  {
    lb: 5,
    title: "Halbleiterbauelemente und ein Wahlprojekt zur Wirbelstrombremse",
    shortTitle: "Profilbereich am NTG",
  },
];
