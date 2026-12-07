import type { Stage } from "../model/types";

export const STAGES: Stage[] = [
  { lb: 1, title: "Verstehen und vermitteln", subtitle: "Hören, Lesen, Präsentieren, Schreiben und Sprachmittlung", glyph: "💬" },
  { lb: 2, title: "Grammatik", subtitle: "Infinitivkonstruktionen, gérondif, Pronomen, Relativsätze und Wiederholung", glyph: "🧩" },
  { lb: 3, title: "Wortschatz und Aussprache", subtitle: "Argumentieren, umschreiben, erschließen, Aussprache und Intonation", glyph: "🔤" },
  { lb: 4, title: "Interkulturelle Kompetenzen", subtitle: "Jugend, Frankreich, Belgien, Europa, Perspektiven und Empathie", glyph: "🤝" },
  { lb: 5, title: "Texte und Medien", subtitle: "Sachtexte, Fiktion, Karikatur, digitale Wirkung und kreative Produktion", glyph: "📰" },
  { lb: 6, title: "Lernen und prüfen", subtitle: "Strategien, Wörterbuch, Forschung, Sprachvergleich und Kombination", glyph: "🧠" },
  { lb: 7, title: "Themen und kulturelle Identität", subtitle: "Gesellschaft, Beruf, Belgien, Umwelt, Europa, Literatur, Medien und Kunst", glyph: "🎨" },
];

export const SOURCES: Array<{ id: string; label: string; url: string }> = [
  {
    id: "lp",
    label: "LehrplanPLUS - Gymnasium - 11 - Französisch - Fachlehrpläne",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/11/franzoesisch/1-2-fremdsprache",
  },
  {
    id: "lp10",
    label: "LehrplanPLUS - Gymnasium - 10 - Französisch - Fachlehrpläne",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache",
  },
  {
    id: "larousse",
    label: "Dictionnaire français - Dictionnaires Larousse français monolingue et bilingues en ligne",
    url: "https://www.larousse.fr/dictionnaires/francais",
  },
  {
    id: "onisep",
    label: "Onisep - L'information pour l'orientation",
    url: "https://www.onisep.fr/",
  },
  {
    id: "belgium",
    label: "Willkommen auf belgium.be | Belgium.be",
    url: "https://www.belgium.be/de",
  },
  {
    id: "eu",
    label: "Ihr Portal zur EU, Aktuelles, Schwerpunktthemen | Europäische Union",
    url: "https://european-union.europa.eu/index_de",
  },
  {
    id: "aa",
    label: "Deutschland und Frankreich: Bilaterale Beziehungen - Auswärtiges Amt",
    url: "https://www.auswaertiges-amt.de/de/service/laender/frankreich-node/bilateral-209530",
  },
  {
    id: "dfjw",
    label: "Das Deutsch-Französische Jugendwerk (DFJW)",
    url: "https://www.dfjw.org/",
  },
  {
    id: "cnrtl",
    label: "Page d'accueil | Portail lexical",
    url: "https://www.cnrtl.fr/",
  },
  {
    id: "climate",
    label: "Progress on climate action - Climate Action - European Commission",
    url: "https://climate.ec.europa.eu/eu-action/climate-strategies-targets/progress-made-cutting-emissions_de",
  },
  {
    id: "cnc",
    label: "Soutien à la création cinéma, séries, TV, jeu vidéo | CNC",
    url: "https://www.cnc.fr/",
  },
];

export const EDITORIAL_DATE = "6. Dezember 2026";
