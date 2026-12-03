/** Interactive explorer diagrams for Lernbereich 4 (Lebenswelt). */
import { arrow, label, labels, panel, part, svg } from "./draw";

export function konfliktanalyseModell(): string {
  const blocks: Array<[string, string, string, string, string, number, number]> = [
    [
      "ka-gegenstand",
      "1. Streitgegenstand",
      "Worum wird konkret gestritten? Kläre Ort, Anlass und den genauen Entscheidungsgegenstand ohne Vorurteile.",
      "box-blue",
      "1. Streitgegenstand\nWorum geht es genau?",
      20,
      20,
    ],
    [
      "ka-parteien",
      "2. Konfliktparteien",
      "Wer ist beteiligt oder betroffen? Politik, Unternehmen, Bürgerinitiativen, Anwohnende oder Vereine.",
      "box-amber",
      "2. Konfliktparteien\nWer fordert was?",
      410,
      20,
    ],
    [
      "ka-ursachen",
      "3. Ursachen & Interessen",
      "Welche wirtschaftlichen Interessen, Ängste, fehlenden Informationen oder Wertunterschiede treiben den Streit?",
      "box-purple",
      "3. Ursachen\nInteressen, Ängste, Werte",
      20,
      146,
    ],
    [
      "ka-auswirkungen",
      "4. Auswirkungen & Verlauf",
      "Wer trägt Kosten oder Nutzen? Welche Folgen hat der Konflikt für Umwelt, Arbeitsplätze und Zusammenhalt?",
      "box-green",
      "4. Auswirkungen\nFolgen & Kompromisschancen",
      410,
      146,
    ],
  ];
  const body = blocks
    .map(([id, title, info, cls, short, x, y]) =>
      part(
        id,
        title,
        info,
        `${panel(x, y, 370, 108, cls)}${labels(x + 185, y + 44, short, "lbl small strong", "middle", 22)}`,
      ),
    )
    .join("");
  return svg(
    800,
    274,
    "Vierfeldschema der Konfliktanalyse: Streitgegenstand, Konfliktparteien, Ursachen und Auswirkungen",
    body,
  );
}

export function sachurteilWerturteil(): string {
  const body = `
  ${part(
    "su-sachurteil",
    "Schritt 1: Sachurteil (Was ist belegbar?)",
    "Prüft überprüfbare Tatsachen, Messwerte, Kosten und geltende Gesetze ohne persönliche Vorlieben.",
    `${panel(20, 20, 232, 224, "box-blue")}${labels(136, 62, "1. Sachurteil\n\n• Fakten & Zahlen prüfen\n• Ursachen & Folgen\n  erklären\n• Rechtslage klären", "lbl small", "middle", 22)}`,
  )}
  ${arrow(256, 132, 282, 132, "arrow")}
  ${part(
    "su-perspektive",
    "Schritt 2: Perspektivenwechsel",
    "Nimmt bewusst die Sicht der anderen Betroffenen ein und prüft ihr stärkstes Gegenargument ernsthaft.",
    `${panel(286, 20, 228, 224, "box-amber")}${labels(400, 62, "2. Perspektivenwechsel\n\n• Wer ist betroffen?\n• Stärkstes Gegen-\n  argument würdigen\n• Zielkonflikt sehen", "lbl small", "middle", 22)}`,
  )}
  ${arrow(518, 132, 544, 132, "arrow")}
  ${part(
    "su-werturteil",
    "Schritt 3: Werturteil (Was soll gelten?)",
    "Entscheidet begründet anhand klar genannter Maßstäbe wie Gerechtigkeit, Freiheit, Nachhaltigkeit oder Gemeinwohl.",
    `${panel(548, 20, 232, 224, "box-green")}${labels(664, 62, "3. Werturteil\n\n• Maßstab benennen\n  (z. B. Fairness)\n• Abwägung begründen\n• Kompromiss prüfen", "lbl small", "middle", 22)}`,
  )}
  `;
  return svg(
    800,
    264,
    "Drei Schritte zum politischen Urteil: überprüfbares Sachurteil, Perspektivenwechsel und begründetes Werturteil",
    body,
  );
}

export function pushPullMigration(): string {
  const body = `
  ${part(
    "mp-push",
    "Push-Faktoren (Herkunftsraum)",
    "Krieg, Verfolgung, Menschenrechtsverletzungen, extreme Armut oder Ernteausfälle durch Dürren drängen Menschen fort.",
    `${panel(20, 48, 240, 206, "box-red")}${labels(140, 86, "Push-Faktoren\n(Drückfaktoren)\n\n• Krieg & Verfolgung\n• Perspektivlosigkeit\n• Umwelt- & Klimakrisen", "lbl small", "middle", 22)}`,
  )}
  ${arrow(264, 151, 314, 151, "arrow power")}
  ${part(
    "mp-formen",
    "Formen & Unterscheidung",
    "Erzwungene Flucht vor unmittelbarer Gefahr (Genfer Flüchtlingskonvention / Art. 16a GG) unterscheidet sich rechtlich von freiwilliger Arbeits- oder Bildungsmigration.",
    `${panel(318, 48, 164, 206, "box-amber")}${labels(400, 92, "Bewegung\n\nFlucht (Schutz)\nvs.\nArbeits- &\nBildungsmigration", "lbl small strong", "middle", 21)}`,
  )}
  ${arrow(486, 151, 536, 151, "arrow power")}
  ${part(
    "mp-pull",
    "Pull-Faktoren (Zielraum)",
    "Frieden, Rechtsstaatlichkeit, Schutz vor Verfolgung, Arbeits- und Ausbildungsplätze sowie familiäre Netzwerke ziehen Menschen an.",
    `${panel(540, 48, 240, 206, "box-green")}${labels(660, 86, "Pull-Faktoren\n(Ziehfaktoren)\n\n• Frieden & Schutz\n• Arbeit & Bildung\n• Familie & Netzwerke", "lbl small", "middle", 22)}`,
  )}
  `;
  return svg(
    800,
    274,
    "Push- und Pull-Modell der Migration: Ursachen im Herkunftsland, Unterscheidung zwischen Flucht und Arbeitsmigration sowie Anziehungsfaktoren im Zielland",
    `${label(400, 28, "Warum Menschen wandern oder fliehen: Push- und Pull-Faktoren", "lbl strong")}${body}`,
  );
}

export function migrationMehrebenen(): string {
  const levels: Array<[string, string, string, string, string, number, number]> = [
    [
      "mm-eu",
      "Ebene 1: Europäische Union",
      "Gemeinsames Europäisches Asylsystem (GEAS): seit Juni 2026 regelt die EU-Verordnung 2024/1351 Zuständigkeit (Nachfolge von Dublin) und Solidaritätsregeln neben dem Außengrenzschutz.",
      "box-blue",
      "EU · Außengrenzen, GEAS-Zuständigkeit & Solidaritätsregeln",
      40,
      720,
    ],
    [
      "mm-bund",
      "Ebene 2: Bund (Gesetze & BAMF)",
      "Asylrecht (Art. 16a GG), Fachkräfteeinwanderungsgesetz, BAMF-Asylentscheidungen und Finanzierung von Integrationskursen.",
      "box-purple",
      "BUND · Aufenthaltsrecht, Fachkräftegesetz & BAMF-Verfahren",
      80,
      640,
    ],
    [
      "mm-region",
      "Ebene 3: Freistaat Bayern & Kommunen",
      "Erstaufnahme, Verteilung auf Landkreise, Unterbringung, Kitaplätze, Deutschklassen sowie Alltag vor Ort.",
      "box-green",
      "BAYERN & KOMMUNE · Unterkünfte, Schulen, Alltag vor Ort",
      120,
      560,
    ],
  ];
  const rows = levels
    .map(([id, title, info, cls, short, x, w], i) => {
      const y = 24 + i * 86;
      return (
        part(
          id,
          title,
          info,
          `${panel(x, y, w, 66, cls)}${label(400, y + 38, short, "lbl small strong")}`,
        ) + (i < 2 ? arrow(400, y + 68, 400, y + 84, "arrow") : "")
      );
    })
    .join("");
  return svg(
    800,
    280,
    "Drei politische Entscheidungsebenen bei Migration: Europäische Union, Bund/BAMF sowie Freistaat Bayern und Kommunen",
    rows,
  );
}

export function integrationHuerdenWege(): string {
  const pairs: Array<[string, string, string, string, string]> = [
    [
      "ih-sprache",
      "Hürde 1: Alltags- vs. Fachsprache",
      "Alltagsdeutsch gelingt oft rasch; Fachbegriffe in Berufsschule und Sicherheitsregeln im Betrieb erfordern gezielte Berufssprachkurse.",
      "Hürde: Komplexe Fach- &\nBerufsschulsprache",
      "Weg: BAMF-Berufssprachkurse\n& Berufsintegrationsklassen",
    ],
    [
      "ih-zeugnis",
      "Hürde 2: Anerkennung & Recht",
      "Ausländische Abschlüsse müssen geprüft werden; Wartefristen oder fehlende Infos zum dualen System bremsen oft den Start.",
      "Hürde: Nicht anerkannte\nZeugnisse & Wartefristen",
      "Weg: Anerkennungsberatung &\nPraktika / Qualifizierung",
    ],
    [
      "ih-begegnung",
      "Hürde 3: Vorurteile & Netzwerke",
      "Unwissen bei Bewerbungen und fehlende Kontakte erschweren den Zugang – Patenschaften und offene Betriebe bauen Vorbehalte ab.",
      "Hürde: Vorurteile &\nfehlende Kontakte",
      "Weg: Patenschaften, Vereine\n& gegenseitige Offenheit",
    ],
  ];
  const body = pairs
    .map(([id, title, info, left, right], i) => {
      const y = 44 + i * 84;
      return part(
        id,
        title,
        info,
        `${panel(20, y, 350, 68, "box-red")}${labels(195, y + 29, left, "lbl small strong", "middle", 18)}${arrow(376, y + 34, 424, y + 34, "arrow")}${panel(430, y, 350, 68, "box-green")}${labels(605, y + 29, right, "lbl small strong", "middle", 18)}`,
      );
    })
    .join("");
  return svg(
    800,
    304,
    "Sprachliche und berufliche Hürden bei der Integration links (Fachsprache, Anerkennung, Vorurteile) und konkrete Lösungswege rechts",
    `${label(195, 26, "Typische Herausforderungen", "lbl strong")}${label(605, 26, "Wege zum Gelingen", "lbl strong")}${body}`,
  );
}

export function unterstuetzungsnetzRegion(): string {
  const nodes: Array<[string, string, string, string, string, number, number]> = [
    [
      "un-bamf",
      "BAMF & Arbeitsagentur",
      "Finanzieren und steuern Integrationskurse (Sprache + Orientierung), Berufssprachkurse, Einstiegsqualifizierung und Arbeitsvermittlung.",
      "box-blue",
      "BAMF & Jobcenter\nIntegrations- &\nBerufssprachkurse",
      20,
      20,
    ],
    [
      "un-schule",
      "Schule & Berufsintegration",
      "Deutschklassen an bayerischen Schulen und Berufsintegrationsklassen (BIK) an Berufsschulen begleiten Jugendliche bis zum Abschluss.",
      "box-purple",
      "Schulen in Bayern\nDeutsch- & Berufs-\nintegrationsklassen",
      540,
      20,
    ],
    [
      "un-jmd",
      "Beratung: JMD & Anerkennung",
      "Jugendmigrationsdienste (12–27 Jahre) und Anerkennungsstellen beraten individuell bei Ausbildung, Zeugnissen und Alltagsfragen.",
      "box-amber",
      "JMD & Anerkennung\nIndividuelle Beratung\n& Zeugnisprüfung",
      20,
      196,
    ],
    [
      "un-ehrenamt",
      "Kommune, Vereine & Ehrenamt",
      "Integrationsbeiräte, Helferkreise, Lernpatenschaften, Sportvereine und Feuerwehren schaffen echte Begegnung im Alltag vor Ort.",
      "box-green",
      "Vereine & Ehrenamt\nLernpaten, Nachbarn\n& Sportvereine",
      540,
      196,
    ],
  ];
  const lines = `
    <line x1="250" y1="100" x2="320" y2="140" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="550" y1="100" x2="480" y2="140" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="250" y1="220" x2="320" y2="180" stroke="var(--accent)" stroke-width="2.5"/>
    <line x1="550" y1="220" x2="480" y2="180" stroke="var(--accent)" stroke-width="2.5"/>
    ${panel(306, 118, 188, 84, "panel-bg")}
    ${labels(400, 152, "Regionale Integration\nStaat + Gesellschaft\ngemeinsam", "lbl small strong", "middle", 18)}
  `;
  const cards = nodes
    .map(([id, title, info, cls, short, x, y]) =>
      part(
        id,
        title,
        info,
        `${panel(x, y, 240, 102, cls)}${labels(x + 120, y + 34, short, "lbl small strong", "middle", 19)}`,
      ),
    )
    .join("");
  return svg(
    800,
    318,
    "Regionales Unterstützungsnetz für Integration: BAMF und Arbeitsagentur, bayerische Deutschklassen, Jugendmigrationsdienste und ehrenamtliche Vereine rund um die Person",
    `${lines}${cards}`,
  );
}
