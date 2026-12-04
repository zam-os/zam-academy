/**
 * Public contract: every ZAM card cites a lesson by these ids
 * (`https://academy.zam-os.org/informatik-mittelschule-9/#lesson=<id>`).
 * Renaming or removing an id breaks cards in learners' ZAM libraries.
 */
export const LESSON_IDS = [
  "ms9-lokales-netzwerk",
  "ms9-ip-adressen",
  "ms9-vermeintliche-anonymitaet",
  "ms9-url-dns-http-https",
  "ms9-tabellen-funktionen",
  "ms9-prozent-haeufigkeit-geometrie",
  "ms9-wenn-funktion",
  "ms9-diagramme-waehlen",
  "ms9-objekte-bausteine",
  "ms9-variablen-ein-ausgabe",
  "ms9-teilmethoden-strukturieren",
  "ms9-spiel-testen-optimieren",
] as const;
