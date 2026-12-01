import type { Source, Stage, Track } from "../model/types";

export const CURRICULUM_URL =
  "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/physik";
export const curriculumUrl = (_track: Track): string => CURRICULUM_URL;
export const trackLabel = (track: Track): string =>
  track === "NTG" ? "NTG" : "Alle außer NTG";

/** Every title was read from the page itself on 2026-11-30 (docs/physik-gymnasium-9-coverage.md). */
export const SOURCES: Source[] = [
  { id: "lp", label: "LehrplanPLUS Bayern · Physik 9", url: CURRICULUM_URL },
  {
    id: "lp8",
    label: "LehrplanPLUS · Physik 8 (Wiederholung)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/8/physik",
  },
  {
    id: "lp10",
    label: "LehrplanPLUS · Physik 10 (Ausblick)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/physik",
  },
  {
    id: "geo10",
    label: "LehrplanPLUS · Geographie 10 (Klima im Wandel)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/geographie",
  },
  {
    id: "measurement",
    label: "LehrplanPLUS · Messunsicherheiten",
    url: "https://www.lehrplanplus.bayern.de/serviceinformation/l446470",
  },
  {
    id: "bfs-uv",
    label: "Bundesamt für Strahlenschutz · UV-Strahlung",
    url: "https://www.bfs.de/DE/themen/opt/uv/uv_node.html",
  },
  {
    id: "bfs-uv-effects",
    label: "Bundesamt für Strahlenschutz · Wirkungen von UV-Strahlung",
    url: "https://www.bfs.de/DE/themen/opt/uv/wirkung/wirkung_node.html",
  },
  {
    id: "uba-greenhouse",
    label: "Umweltbundesamt · Klima und Treibhauseffekt",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/klimawandel/klima-treibhauseffekt",
  },
  {
    id: "uba-climate",
    label: "Umweltbundesamt · Grundlagen des Klimawandels",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/klimawandel",
  },
  {
    id: "ipcc",
    label: "Deutsche IPCC-Koordinierungsstelle · Naturwissenschaftliche Grundlagen",
    url: "https://www.de-ipcc.de/350.php",
  },
  {
    id: "dwd",
    label: "Deutscher Wetterdienst · Klimawandel",
    url: "https://www.dwd.de/DE/klimaumwelt/klimawandel/klimawandel_node.html",
  },
  {
    id: "phet",
    label: "PhET-Simulation · Treibhauseffekt",
    url: "https://phet.colorado.edu/de/simulations/greenhouse-effect",
  },
  {
    id: "ksg",
    label: "Bundes-Klimaschutzgesetz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/ksg/",
  },
  {
    id: "uba-policy",
    label: "Umweltbundesamt · Klimaschutz- und Energiepolitik in Deutschland",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/klimaschutz-energiepolitik-in-deutschland",
  },
  {
    id: "uba-saving",
    label: "Umweltbundesamt · Energiesparen",
    url: "https://www.umweltbundesamt.de/themen/klima-energie/energiesparen",
  },
  {
    id: "pik",
    label: "Potsdam-Institut für Klimafolgenforschung · Kippelemente",
    url: "https://www.pik-potsdam.de/de/produkte/infothek/kippelemente",
  },
];

export const STAGES: Stage[] = [
  {
    lb: 1,
    shortTitle: "Energie als Erhaltungsgröße",
    title: "Mechanische und elektrische Energie bilanzieren",
    icon: "E",
  },
  {
    lb: 2,
    shortTitle: "Atome",
    title: "Photonen, Spektren und Energiestufen",
    icon: "⚛",
  },
  {
    lb: 3,
    shortTitle: "Wärmelehre",
    title: "Teilchenmodell, Energietransport und Klima",
    icon: "♨",
  },
  {
    lb: 4,
    shortTitle: "Profilbereich am NTG",
    title: "Klimasystem untersuchen und Dämmung berechnen",
    icon: "☀",
  },
];
