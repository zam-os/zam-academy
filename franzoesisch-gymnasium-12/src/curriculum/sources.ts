import type { Stage, Track } from "../model/types";

export const TRACK_LABELS: Record<Track, string> = {
  gA: "Grundlegendes Niveau · 1.–3. Fremdsprache",
  eA: "Erhöhtes Niveau · Klasse 12/13",
  spaet: "Grundlegendes Niveau · spät beginnende Fremdsprache",
};

export const TRACK_SHORT_LABELS: Record<Track, string> = {
  gA: "gA",
  eA: "eA",
  spaet: "spät",
};

export const STAGES: Stage[] = [
  { lb: 1, title: "Verstehen, sprechen, schreiben", subtitle: "Authentische Rezeption, Diskussion, Textproduktion und Sprachmittlung", glyph: "💬" },
  { lb: 2, title: "Grammatik steuern", subtitle: "Participe présent, Zeit- und Modusbezug, Pronomen und Hypothesen", glyph: "🧩" },
  { lb: 3, title: "Sprachliche Mittel", subtitle: "Wortschatz, Register, Umschreibung, Orthographie, Aussprache und Varietät", glyph: "🔤" },
  { lb: 4, title: "Interkulturell handeln", subtitle: "Orientierung, Distanz, Perspektive, Werte, Konfliktklärung und Selbstreflexion", glyph: "🤝" },
  { lb: 5, title: "Texte und Medien deuten", subtitle: "Komplexe Texte, Gestaltung, Figuren, Wirkung, Kreativität und digitale Hilfen", glyph: "📰" },
  { lb: 6, title: "Methoden und Selbststeuerung", subtitle: "Sprachsystem, Varietät, Kompensation, digitale Werkzeuge und Selbstevaluation", glyph: "🧠" },
  { lb: 7, title: "Gesellschaft, Geschichte und Kultur", subtitle: "Gesellschaft, Paris, Laïcité, Francophonie, Wirtschaft, Literatur, Film, Musik und Medien", glyph: "🎨" },
];

export const SOURCES: Array<{ id: string; label: string; url: string }> = [
  {
    id: "lp",
    label: "LehrplanPLUS - Gymnasium - 12, 13 - Französisch - grundlegend, 1.–3. Fremdsprache",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/franzoesisch/grundlegend-1-2-3",
  },
  {
    id: "lpea",
    label: "LehrplanPLUS - Gymnasium - 12, 13 - Französisch - erhöhtes Anforderungsniveau",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/franzoesisch/erhoeht",
  },
  {
    id: "lpspaet",
    label: "LehrplanPLUS - Gymnasium - 12 - Französisch - spät beginnende Fremdsprache",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/12/franzoesisch/grundlegend-spaet",
  },
  {
    id: "larousse",
    label: "Dictionnaire français - Dictionnaires Larousse français monolingue et bilingues en ligne",
    url: "https://www.larousse.fr/dictionnaires/francais",
  },
  {
    id: "cnrtl",
    label: "Page d'accueil | Portail lexical",
    url: "https://www.cnrtl.fr/",
  },
  {
    id: "eu",
    label: "Ihr Portal zur EU | Europäische Union",
    url: "https://european-union.europa.eu/index_de",
  },
  {
    id: "aa",
    label: "Deutschland und Frankreich: Bilaterale Beziehungen - Auswärtiges Amt",
    url: "https://www.auswaertiges-amt.de/de/service/laender/frankreich-node/bilateral-209530",
  },
  {
    id: "dfjw",
    label: "Das Deutsch-Französische Jugendwerk",
    url: "https://www.dfjw.org/",
  },
  {
    id: "onisep",
    label: "Onisep - L'information pour l'orientation",
    url: "https://www.onisep.fr/",
  },
  {
    id: "cnc",
    label: "CNC - Centre national du cinéma et de l'image animée",
    url: "https://www.cnc.fr/",
  },
];

export const EDITORIAL_DATE = "9. Dezember 2026";
