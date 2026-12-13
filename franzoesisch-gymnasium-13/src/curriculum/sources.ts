import type { Stage, Track } from "../model/types";

export const TRACK_LABELS: Record<Track, string> = {
  gA: "Grundlegendes Niveau · 1.–3. Fremdsprache (Plan 12/13)",
  eA: "Erhöhtes Niveau · Plan 12/13",
  spaet: "Grundlegendes Niveau · spät beginnende Fremdsprache",
};

export const TRACK_SHORT_LABELS: Record<Track, string> = {
  gA: "gA",
  eA: "eA",
  spaet: "spät",
};

export const STAGES: Stage[] = [
  { lb: 1, title: "Abiturkompetenzen", subtitle: "Implizites verstehen, debattieren, präsentieren, kommentieren, gestalten und mitteln", glyph: "🎯" },
  { lb: 2, title: "Grammatik für Stil", subtitle: "Subjonctif, Concordance, Gérondif, Passiv und Hervorhebung", glyph: "🧩" },
  { lb: 3, title: "Wortschatz und Klang", subtitle: "Register, Konnotation, Rechtschreibung, Lautschrift und Varietäten", glyph: "🔤" },
  { lb: 4, title: "Interkulturell handeln", subtitle: "Tu und vous, Stereotype, Menschenrechte, laïcité und Missverständnisse", glyph: "🤝" },
  { lb: 5, title: "Literatur und Film analysieren", subtitle: "Erzählinstanz, Fokalisierung, Stilmittel, Kameraarbeit und Figuren", glyph: "🎬" },
  { lb: 6, title: "Sprache reflektieren", subtitle: "Verbalstil, Franglais, Sprachlenkung, Varietäten und Selbstevaluation", glyph: "🧠" },
  { lb: 7, title: "Frankreich und die Frankophonie", subtitle: "Ve République, Geschichte, Europa, Francophonie, Québec, Normandie, Arbeit, Literatur und Medien", glyph: "🌍" },
];

export const SOURCES: Array<{ id: string; label: string; url: string }> = [
  {
    id: "lp",
    label: "LehrplanPLUS - Gymnasium - 12, 13 - Französisch - Fachlehrpläne (grundlegend, 1., 2. und 3. Fremdsprache)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/franzoesisch/grundlegend-1-2-3",
  },
  {
    id: "lpea",
    label: "LehrplanPLUS - Gymnasium - 12, 13 - Französisch - Fachlehrpläne (erhöhtes Anforderungsniveau)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/franzoesisch/erhoeht",
  },
  {
    id: "lpspaet",
    label: "LehrplanPLUS - Gymnasium - 13 - Französisch - Fachlehrpläne (spät beginnende Fremdsprache)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/13/franzoesisch/grundlegend-spaet",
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
    id: "academie",
    label: "Académie française",
    url: "https://www.academie-francaise.fr/",
  },
  {
    id: "constitution",
    label: "Texte intégral de la Constitution du 4 octobre 1958 en vigueur | Conseil constitutionnel",
    url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
  },
  {
    id: "assemblee",
    label: "Assemblée nationale ~ Les députés, le vote de la loi, le Parlement français",
    url: "https://www.assemblee-nationale.fr/",
  },
  {
    id: "dudh",
    label: "Déclaration universelle des droits de l'homme | Nations Unies",
    url: "https://www.un.org/fr/about-us/universal-declaration-of-human-rights",
  },
  {
    id: "memorial",
    label: "Site officiel du Mémorial de Caen",
    url: "https://www.memorial-caen.fr/",
  },
  {
    id: "dfjw",
    label: "Das Deutsch-Französische Jugendwerk (DFJW)",
    url: "https://www.dfjw.org/",
  },
  {
    id: "francophonie",
    label: "Organisation internationale de la Francophonie (OIF)",
    url: "https://www.francophonie.org/",
  },
  {
    id: "quebec",
    label: "Bienvenue sur Québec.ca | Gouvernement du Québec",
    url: "https://www.quebec.ca/",
  },
  {
    id: "onisep",
    label: "Onisep - L'information pour l'orientation",
    url: "https://www.onisep.fr/",
  },
  {
    id: "cnc",
    label: "Soutien à la création cinéma, séries, TV, jeu vidéo | CNC",
    url: "https://www.cnc.fr/",
  },
  {
    id: "clemi",
    label: "Accueil | CLEMI",
    url: "https://www.clemi.fr/",
  },
  {
    id: "arcom",
    label: "Arcom | Accueil",
    url: "https://www.arcom.fr/",
  },
  {
    id: "candide",
    label: "Candide, ou l’Optimisme/Garnier 1877/Chapitre 30 - Wikisource",
    url: "https://fr.wikisource.org/wiki/Candide,_ou_l%E2%80%99Optimisme/Garnier_1877/Chapitre_30",
  },
  {
    id: "misanthrope",
    label: "Le Misanthrope/Édition Louandre, 1910/Acte I - Wikisource",
    url: "https://fr.wikisource.org/wiki/Le_Misanthrope/Acte_I",
  },
  {
    id: "verlaine",
    label: "Poèmes saturniens (1902)/Chanson d’automne - Wikisource",
    url: "https://fr.wikisource.org/wiki/Po%C3%A8mes_saturniens/Chanson_d%E2%80%99automne",
  },
];

export const EDITORIAL_DATE = "13. Dezember 2026";
