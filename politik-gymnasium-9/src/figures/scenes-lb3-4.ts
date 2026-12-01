import {
  barRow,
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  label,
  P,
  panel,
  svg,
} from "./draw";
import type { ExplorerFigureOutput } from "./scenes-lb1-2";

export function gemeindeOrgane(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Kommunale Selbstverwaltung in bayerischen Gemeinden (Art. 28 GG / Art. 11 BayVerf)",
    [
      {
        head: "Gemeinderat / Stadtrat",
        body: "Direkt von Bürgern auf 6 Jahre gewählt\nBeschließt Haushalt & Ortssatzungen\nKontrolliert die Gemeindeverwaltung",
        colour: P.blue,
        detail:
          "Der Gemeinderat ist das zentrale Beschlussorgan der Gemeinde und tagt grundsätzlich öffentlich.",
      },
      {
        head: "Erster Bürgermeister / OB",
        body: "Direkt gewähltes Organ der Gemeinde\nLeitet Rathausverwaltung im Alltag\nFührt Vorsitz im Rat & vertritt Ort",
        colour: P.teal,
        detail:
          "Der Erste Bürgermeister vollzieht Beschlüsse des Gemeinderats und verantwortet laufende Verwaltungsgeschäfte.",
      },
      {
        head: "Bürgerschaft direkt",
        body: "Bürgerversammlungen im Ort\nBürgerbegehren & Bürgerentscheid\nPetitionen & Jugendbeteiligung",
        colour: P.green,
        detail:
          "Über Bürgerbegehren und Bürgerentscheid können Einwohnerinnen unmittelbar verbindliche Sachfragen entscheiden.",
      },
    ],
    active,
    3,
  );
}

export function kommunalEbenenBayern(active = 0): ExplorerFigureOutput {
  const tiers = [
    {
      name: "1. Ebene · Gemeinde / kreisfreie Stadt",
      info: "Gemeinderat & Erster Bürgermeister · Spielplätze, Bauleitplanung, Feuerwehr, Kitas",
      colour: P.teal,
      w: 580,
      detail:
        "Die unterste und bürgernächste Stufe erledigt alle örtlichen Aufgaben, die ein einzelner Ort allein tragen kann.",
    },
    {
      name: "2. Ebene · Landkreis (71 Landkreise, dazu 25 kreisfreie Städte)",
      info: "Kreistag & Landrat · Gymnasien, Realschulen, Kreisstraßen, Abfall, ÖPNV",
      colour: P.blue,
      w: 470,
      detail:
        "Landkreise bündeln Aufgaben mehrerer Gemeinden, die deren Größe übersteigen; das Landratsamt arbeitet auch als untere Staatsbehörde.",
    },
    {
      name: "3. Ebene · Bezirk (7 bayerische Bezirke)",
      info: "Bezirkstag · Überörtliche Sozial-/Pflegehilfen, Bezirkskliniken, regionale Kulturpflege",
      colour: P.amber,
      w: 360,
      detail:
        "Die Bezirke bilden die dritte kommunale Ebene in Bayern und übernehmen spezialisierte Sozial-, Gesundheits- und Kulturaufgaben.",
    },
  ];
  const body = `${panel(8, 8, 624, 214, "panel-bg")}
    ${label(320, 32, "Dreistufige Kommunalverwaltung im Freistaat Bayern", "lbl small strong")}
    ${tiers
      .map((t, i) => {
        const y = 152 - i * 54;
        const x = (640 - t.w) / 2;
        return expGroup(
          i,
          active,
          t.name,
          `<rect class="exp-frame" x="${x}" y="${y}" width="${t.w}" height="46" rx="10" fill="var(--surface)" stroke="${t.colour}" stroke-width="2"/>
           <rect x="${x}" y="${y}" width="10" height="46" rx="4" fill="${t.colour}"/>
           ${label(x + 20, y + 19, t.name, "lbl tiny strong", "start")}
           ${label(x + 20, y + 36, t.info, "lbl tiny muted", "start")}`,
        );
      })
      .join("")}`;
  return {
    svg: svg(640, 230, "Dreistufiger Aufbau der Kommunalverwaltung in Bayern", body),
    parts: tiers.map((t) => ({ label: t.name, detail: t.detail })),
  };
}

export function verfassungsorganeBayern(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Gewaltenteilung und Verfassungsorgane in Bayern (Art. 5 BayVerf)",
    [
      {
        head: "Bayerischer Landtag (Legislative)",
        body: "Alle 5 Jahre gewählt (Maximilianeum)\nBeschließt Landesgesetze & Haushalt\nWählt & kontrolliert Ministerpräsident",
        colour: P.blue,
        detail:
          "Zusammen mit dem Volk (Volksentscheid) trägt der Landtag die gesetzgebende Gewalt und kontrolliert die Staatsregierung.",
      },
      {
        head: "Staatsregierung (Exekutive)",
        body: "Ministerpräsident & Staatsminister\nSetzt Gesetze durch Ministerien um\nBestimmt Richtlinien der Landespolitik",
        colour: P.teal,
        detail:
          "Die Staatsregierung führt die Verwaltung im Freistaat und bringt den Großteil der Gesetzentwürfe in den Landtag ein.",
      },
      {
        head: "Verfassungsgerichtshof (Judikative)",
        body: "Höchstes Landesgericht für Verfassung\nPrüft Landesgesetze am Maßstab BayVerf\nEntscheidet über Popularklagen",
        colour: P.amber,
        detail:
          "Der Bayerische Verfassungsgerichtshof schützt die Landesverfassung – über eine Popularklage kann sogar jede Bürgerin Landesgesetze prüfen lassen.",
      },
    ],
    active,
    3,
  );
}

export function landesgesetzgebungBayern(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Zusammenspiel von Landtag, Staatsregierung, Volk und Verfassungsgerichtshof",
    [
      {
        head: "1. Gesetzesinitiative",
        body: "Staatsregierung oder Abgeordnete\nOder Volksbegehren (25 000 Antrag,\ndanach 10 % Eintragung Art. 74)",
        colour: P.teal,
        detail:
          "Neue Landesgesetze starten entweder über Regierung/Parlament oder durch direktdemokratische Initiative aus der Bürgerschaft.",
      },
      {
        head: "2. Ausschussberatung",
        body: "Prüfung in Fachausschüssen\nAnhörung von Experten & Verbänden\nÄnderungsanträge der Fraktionen",
        colour: P.blue,
        detail:
          "In den Ausschüssen des Landtags werden Details geprüft, Kosten abgeschätzt und fachliche Verbesserungen eingearbeitet.",
      },
      {
        head: "3. Beschluss / Volksentscheid",
        body: "Mehrheit im Plenum des Landtags\nBei Ablehnung eines Volksbegehrens:\nVolksentscheid an den Wahlurnen",
        colour: P.amber,
        detail:
          "Das Gesetz tritt erst nach demokratischem Mehrheitsbeschluss im Parlament oder direkter Annahme im Volksentscheid in Kraft.",
      },
      {
        head: "4. Vollzug & Kontrolle",
        body: "Ausfertigung & Verkündung\nUmsetzung durch Staatsregierung\nPrüfung durch Verfassungsgerichtshof",
        colour: P.green,
        detail:
          "Ministerien und Kommunen setzen das Gesetz um; bei Verfassungsstreit prüft der Verfassungsgerichtshof.",
      },
    ],
    active,
  );
}

export function zentralDezentralWaage(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Aufgabenverteilung: Dezentral in der Kommune vs. zentral beim Land",
    [
      {
        head: "Dezentral · Kommune & Subsidiarität",
        colour: P.teal,
        points: [
          "Große Bürgernähe & Ortskenntnis",
          "Schnelle Anpassung an Stadt oder Dorf",
          "Machtverteilung schützt vor Zentralismus",
          "Risiko: Finanzunterschiede armer/reicher Orte",
        ],
        detail:
          "Nach dem Subsidiaritätsprinzip sollen lokale Aufgaben direkt dort gelöst werden, wo Menschen ihre Folgen erleben.",
      },
      {
        head: "Zentral · Freistaat Bayern",
        colour: P.blue,
        points: [
          "Einheitliche Standards im ganzen Land",
          "Vergleichbare Abschlüsse (z. B. Abitur)",
          "Ausgleich schwächerer Regionen möglich",
          "Risiko: geringere Flexibilität vor Ort",
        ],
        detail:
          "Zentrale Regelungen sichern Gleichwertigkeit und Rechtssicherheit über regionale Grenzen hinweg.",
      },
    ],
    active,
  );
}

export function kommunaleEinnahmen(active = 0): ExplorerFigureOutput {
  const rows = [
    {
      head: "Eigene Steuern & Anteile (60 %)",
      pct: 60,
      note: "Gewerbe-, Grund- & Einkommensteuer",
      colour: P.blue,
      detail:
        "Im fiktiven Gemeindehaushalt (7 000 Tsd. €) stammen 4 200 Tsd. € (60 %) aus Gewerbesteuer, Grundsteuer und Steueranteilen.",
    },
    {
      head: "Gebühren & Landeshilfen (40 %)",
      pct: 40,
      note: "Gebühren & kommunaler Finanzausgleich",
      colour: P.teal,
      detail:
        "Die übrigen 2 800 Tsd. € (40 %) fließen durch Gebühren für kommunale Leistungen und Zuweisungen des Freistaats zu.",
    },
    {
      head: "Pflichtaufgaben (80 %)",
      pct: 80,
      note: "Schulen, Feuerwehr, Straßen, Abfall",
      colour: P.amber,
      detail:
        "Gesetzliche Pflichtaufgaben binden im Modellhaushalt 5 600 Tsd. € (80 %) – sie dürfen nicht einfach gestrichen werden.",
    },
    {
      head: "Freiwillige Aufgaben (20 %)",
      pct: 20,
      note: "Jugendtreff, Bücherei, Sportbad",
      colour: P.green,
      detail:
        "Freiwillige Angebote (1 400 Tsd. € = 20 %) prägen die Lebensqualität für Jugendliche, geraten aber in Sparjahren oft unter Druck.",
    },
  ];
  const body = `${panel(8, 8, 644, 246, "panel-bg")}
    ${label(24, 32, "Fiktiver Haushalt der Beispielgemeinde Grünberg (Modellwerte = 7 000 Tsd. €)", "lbl small strong", "start")}
    ${rows
      .map((r, i) => {
        const y = 58 + i * 48;
        return expGroup(
          i,
          active,
          r.head,
          `<rect class="exp-frame" x="18" y="${y - 16}" width="624" height="42" rx="8" fill="var(--surface)" stroke="var(--line)"/>
           ${barRow(28, y + 6, 604, r.pct / 100, r.colour, r.head, r.note)}`,
        );
      })
      .join("")}`;
  return {
    svg: svg(
      660,
      262,
      "Maßstäbliche Balkengrafik zu Einnahmen und Ausgaben einer Beispielgemeinde",
      body,
    ),
    parts: rows.map((r) => ({ label: r.head, detail: r.detail })),
  };
}

export function engagementKommuneWege(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wege des lokalpolitischen Engagements und der Organ-Erkundung",
    [
      {
        head: "Sitzungen & Anfragen",
        body: "Öffentliche Ratssitzung besuchen\nFraktionen sachlich anschreiben\nAntrag über Jugendrat einbringen",
        colour: P.blue,
        detail:
          "Wer Sitzungsprotokolle kennt und gezielte Fragen stellt, tritt vor Ort auf Augenhöhe mit Kommunalpolitikerinnen auf.",
      },
      {
        head: "Infoveranstaltung planen",
        body: "Betroffene & Fachleute einladen\nPro und Contra sichtbar machen\nLösungsvorschläge festhalten",
        colour: P.teal,
        detail:
          "Eine gut moderierte Schul- oder Ortsteilrunde versachlicht Streitfragen und zeigt Engagement.",
      },
      {
        head: "Faktenbasierter Aufruf",
        body: "Kurze, geprüfte Argumente nutzen\nKonkrete Adressaten benennen\nRespektvollen Ton im Netz wahren",
        colour: P.amber,
        detail:
          "Digitale Aufrufe erreichen viele Menschen schnell – Überzeugungskraft entsteht jedoch erst durch Fakten statt Polemik.",
      },
      {
        head: "Organ-Erkundung & Schautafel",
        body: "Aufgaben & Rechtsgrundlage klären\nRegionales Problembeispiel wählen\nÜbersichtlich mit Quellen darstellen",
        colour: P.green,
        detail:
          "Eine Schautafel im Schulgebäude macht Zuständigkeiten und Beteiligungswege für alle Schülerinnen verständlich.",
      },
    ],
    active,
  );
}

export function globalisierungDimensionen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Dimensionen der Globalisierung",
    [
      {
        head: "Politische Dimension",
        body: "Grenzüberschreitende Probleme\nVerträge & globale Konferenzen\nWachsende Interdependenz",
        colour: P.blue,
        detail:
          "Klima, Finanzregeln oder Menschenrechte in Lieferketten lassen sich von keinem Nationalstaat mehr allein lösen.",
      },
      {
        head: "Gesellschaftliche Dimension",
        body: "Digitale Kommunikation weltweit\nAustausch in Kultur, Sport, Wissen\nBegegnung vielfältiger Lebensweisen",
        colour: P.teal,
        detail:
          "Jugendkulturen, Migration, Reisen und soziale Netzwerke verbinden Menschen über Kontinente hinweg im Alltag.",
      },
      {
        head: "Wirtschaftlich-technische Basis",
        body: "Globale Lieferketten\nWelthandel & Arbeitsteilung\nSekundenschneller Datentransfer",
        colour: P.amber,
        detail:
          "Einzelne Produkte entstehen heute arbeitsteilig in Dutzenden Staaten und erfordern klare soziale und ökologische Regeln.",
      },
    ],
    active,
    3,
  );
}

export function chancenHerausforderungen(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Chancen und Herausforderungen der Globalisierung",
    [
      {
        head: "Chancen für Einzelne & Gesellschaft",
        colour: P.green,
        points: [
          "Breiteres Warenangebot & oft niedrigere Preise",
          "Austauschprogramme, Reisen & Wissenszugang",
          "Wohlstand & Arbeitsplätze im Exportbereich",
          "Schnellere medizinische & technische Kooperation",
        ],
        detail:
          "Globaler Austausch erweitert persönliche Horizonte und eröffnet wirtschaftliche sowie wissenschaftliche Möglichkeiten.",
      },
      {
        head: "Herausforderungen & Konflikte",
        colour: P.red,
        points: [
          "Lohndruck & Arbeitsplatzverlagerung vor Ort",
          "Ausbeutung & fehlender Schutz in Lieferketten",
          "Hoher Ressourcen- & Klimaverbrauch durch Transport",
          "Ungleiche Verteilung zwischen Gewinnern & Verlierern",
        ],
        detail:
          "Ohne verbindliche Regeln profitieren vor allem starke Akteure, während Kosten auf Beschäftigte oder Umwelt verlagert werden.",
      },
    ],
    active,
  );
}

export function sdgHandlungsfelder(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Globale Handlungsfelder und die 17 UN-Nachhaltigkeitsziele (SDGs)",
    [
      {
        head: "Soziale Ziele (SDG 1, 2, 4)",
        body: "Armut & Hunger beenden\nHochwertige Bildung weltweit\nGesundheit für alle fördern",
        colour: P.teal,
        detail:
          "Die soziale Dimension sichert menschenwürdige Lebensgrundlagen und Bildungschancen unabhängig vom Geburtsort.",
      },
      {
        head: "Ökologische Ziele (SDG 6, 13, 15)",
        body: "Sauberes Wasser sichern\nKlimawandel wirksam bremsen\nÖkosysteme an Land schützen",
        colour: P.green,
        detail:
          "Planetare Grenzen wie Erderwärmung und Wasserknappheit erfordern verbindliches gemeinsames Handeln aller Länder.",
      },
      {
        head: "Wirtschaft & Fairness (SDG 8, 10, 12)",
        body: "Menschenwürdige Arbeit schaffen\nUngleichheiten verringern\nNachhaltigen Konsum fördern",
        colour: P.amber,
        detail:
          "Wohlstand bleibt nur dauerhaft tragfähig, wenn Lieferketten fair sind und Ressourcen geschont werden.",
      },
      {
        head: "Globale Kooperation (SDG 16 & 17)",
        body: "Freifahrerproblem überwinden\nVerlässliche Partnerschaften schließen\nTransparenz statt Nichtstun",
        colour: P.blue,
        detail:
          "Weil kein Staat globale Krisen allein bewältigt, bildet internationale Zusammenarbeit das Fundament der Agenda 2030.",
      },
    ],
    active,
  );
}

export function einflussHebelGlobal(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Einflussmöglichkeiten in einer globalisierten Welt",
    [
      {
        head: "1. Bewusster Alltag",
        body: "Kleidung & Technik länger nutzen\nReparieren statt wegwerfen\nGlaubwürdige Siegel prüfen",
        colour: P.green,
        detail:
          "Eigene Kauf- und Nutzungsentscheidungen sparen Ressourcen und senden Nachfragesignale an Unternehmen.",
      },
      {
        head: "2. Gemeinsame Projekte",
        body: "Kleidertausch & Reparatur-AG\nFair-Trade-Schulaktionen\nAufklärung in Schule und Verein",
        colour: P.teal,
        detail:
          "Gemeinsame Initiativen verstärken individuelle Schritte und motivieren andere Jugendliche zum Mitmachen.",
      },
      {
        head: "3. Politik & Grenzen des Konsums",
        body: "Konsum allein löst nicht alles\nTransparenz- & Budgetgrenzen\nGesetze & Abkommen einfordern",
        colour: P.blue,
        detail:
          "Weil Käuferinnen Lieferketten nicht vollständig überblicken können, muss politisches Engagement für klare Regeln hinzukommen.",
      },
    ],
    active,
    3,
  );
}

export function akteureGlobalNetz(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Zusammenwirken staatlicher und zivilgesellschaftlicher Akteure",
    [
      {
        head: "Staatlich · z. B. BMZ",
        body: "Große Haushalts- & Steuermittel\nVerträge mit Partnerregierungen\nGrenze: Diplomatie & Politikwechsel",
        colour: P.blue,
        detail:
          "Das Bundesministerium für wirtschaftliche Zusammenarbeit und Entwicklung schafft langfristige staatliche Programme und internationale Vereinbarungen.",
      },
      {
        head: "Kirchliche Hilfsorganisationen",
        body: "Starke lokale Partnerstrukturen\nLangfristige Armuts- & Bildungshilfe\nKombination Spenden & Projektmittel",
        colour: P.amber,
        detail:
          "Organisationen wie Misereor oder Brot für die Welt arbeiten eng mit verlässlichen örtlichen Gemeinden im globalen Süden.",
      },
      {
        head: "Unabhängige NGOs",
        body: "Amnesty · Ärzte ohne Grenzen\nKritik ohne diplomatische Scheu\nGrenze: Spenden & Landeszutritt",
        colour: P.green,
        detail:
          "Unabhängige NGOs prangern Menschenrechtsverletzungen an oder helfen medizinisch schnell in Kriegen – sie haben aber keine Gesetzgebungsmacht.",
      },
    ],
    active,
    3,
  );
}
