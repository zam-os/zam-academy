import type { Stage } from "../model/types";

/**
 * The seven stages of the learning path. They follow the Fachlehrplan Französisch 10: Lernbereich 1.1
 * (Fertigkeiten), the three sections of Lernbereich 1.2 (Grammatik, Wortschatz und Aussprache),
 * Lernbereiche 2 to 4 and the Themengebiete of Lernbereich 5. Each has its own colour in the app.
 */
export const STAGES: Stage[] = [
  { lb: 1, title: "Verstehen und sich mitteilen", subtitle: "Hören, Lesen, Sprechen, Schreiben und Sprachmittlung", glyph: "💬" },
  { lb: 2, title: "Grammatik", subtitle: "Subjonctif, indirekte Rede, Passiv, passé simple und sprachliche Überarbeitung", glyph: "🧩" },
  { lb: 3, title: "Wortschatz und Aussprache", subtitle: "Argumentieren, Verneinung, Wortschatz, Vermeidungsstrategien und IPA", glyph: "🔤" },
  { lb: 4, title: "Frankreich, Maghreb und Europa", subtitle: "Jugendleben, aktuelle Ereignisse, Perspektiven und deutsch-französische Beziehungen", glyph: "🤝" },
  { lb: 5, title: "Texte und Medien", subtitle: "Sach- und Literaturtexte, Film, Karikatur, Wirkung, Figuren und kreative Produktion", glyph: "📰" },
  { lb: 6, title: "Lernen lernen", subtitle: "Vokabelnetze, Sprachvergleich, Strategien, Prüfungsvorbereitung, Quellen und Fehlerprotokoll", glyph: "🧠" },
  { lb: 7, title: "Themengebiete", subtitle: "14 juillet, Berufsleben, Nice, Grenoble, Maghreb, Elysée und Aachen, Aktualität, Film, Roman, BD und Sprache", glyph: "🎯" },
];

/** Where the content was read. Only sources that a lesson really used are listed on it. */
export const SOURCES: Array<{ id: string; label: string; url: string }> = [
  {
    id: "lp",
    label: "LehrplanPLUS Bayern: Fachlehrplan Französisch, Gymnasium, Jahrgangsstufe 10",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/10/franzoesisch/1-2-fremdsprache",
  },
  {
    id: "lp9",
    label: "LehrplanPLUS Bayern: Fachlehrplan Französisch, Gymnasium, Jahrgangsstufe 9 (1. Fremdsprache, Vorwissen)",
    url: "https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/franzoesisch/1-fremdsprache",
  },
  { id: "larousse", label: "Dictionnaire français - Dictionnaires Larousse français monolingue et bilingues en ligne", url: "https://www.larousse.fr/dictionnaires/francais" },
  { id: "lingolia", label: "Französisch lernen und üben mit Lingolia", url: "https://francais.lingolia.com/de" },
  { id: "lepointdufle", label: "Le Point du FLE - Apprendre et enseigner le français FLE", url: "https://www.lepointdufle.net/" },
  { id: "dfjw", label: "Das Deutsch-Französische Jugendwerk (DFJW)", url: "https://www.dfjw.org/" },
  { id: "elysee", label: "Deutschland und Frankreich: Bilaterale Beziehungen - Auswärtiges Amt", url: "https://www.auswaertiges-amt.de/de/service/laender/frankreich-node/bilateral-209530" },
  { id: "oif", label: "Organisation internationale de la Francophonie (OIF)", url: "https://www.francophonie.org/" },
  { id: "onisep", label: "Onisep - L'information pour l'orientation", url: "https://www.onisep.fr/" },
  { id: "servicecivique", label: "Site Officiel du Service Civique", url: "https://www.service-civique.gouv.fr/" },
];

export const EDITORIAL_DATE = "4. Dezember 2026";
