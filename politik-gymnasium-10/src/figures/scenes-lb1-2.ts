import {
  arrow,
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  type ExplorerPart,
  label,
  labels,
  P,
  panel,
  person,
  svg,
} from "./draw";

export interface ExplorerFigureOutput {
  svg: string;
  parts: ExplorerPart[];
}

export function politikLebensbereiche(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wie Politik alltägliche Lebensbereiche prägt",
    [
      {
        head: "1. Schulweg & Infrastruktur",
        body: "Buslinien & Taktung\nRadwege vor der Schule\nÖffentliche Haushalte",
        colour: P.teal,
        detail:
          "Was als alltägliche Fahrt zur Schule wirkt, hängt von Beschlüssen zu Nahverkehrsplänen, Sicherheit und kommunalen Finanzen ab.",
      },
      {
        head: "2. Schule & Bildung",
        body: "Stundentafeln & Lehrplan\nMitwirkung in der SMV\nDigitale Ausstattung",
        colour: P.blue,
        detail:
          "Das Land regelt Bildungsziele und Schulrecht, während Sachaufwandsträger und Schulgemeinschaft die Ausstattung mitgestalten.",
      },
      {
        head: "3. Medien & Freizeit",
        body: "Datenschutz & Plattformen\nJugendschutz-Altersgrenzen\nVereinsförderung vor Ort",
        colour: P.amber,
        detail:
          "Gesetze und kommunale Zuschüsse setzen den Rahmen für digitale Plattformen, Filme, Spiele und Jugendangebote.",
      },
      {
        head: "4. Vom Gefühl zum Urteil",
        body: "Betroffenheit benennen\nInteressen & Werte prüfen\nFolgen für alle abwägen",
        colour: P.green,
        detail:
          "Politische Reflexion verwandelt persönliche Vorerfahrungen in begründete Urteile, die auch andere Perspektiven einbeziehen.",
      },
    ],
    active,
  );
}

export function inselspielRegelmodell(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Vom Inselspiel zur Notwendigkeit von Grundrechten",
    [
      {
        head: "1. Ohne Regeln",
        body: "Knappes Wasser & Misstrauen\nRecht des Stärkeren\nUnsicherheit für alle",
        colour: P.red,
        detail:
          "Ohne gemeinsame Normen setzt sich kurzfristig physische Stärke durch; langfristig leiden Vertrauen und Sicherheit der ganzen Gruppe.",
      },
      {
        head: "2. Gemeinsame Werte",
        body: "Fairness & Achtung\nSchutz des Lebens\nGleichberechtigte Teilhabe",
        colour: P.teal,
        detail:
          "Werte bilden das gemeinsame Leitbild dafür, wie die Gruppe zusammenleben möchte.",
      },
      {
        head: "3. Konkrete Normen",
        body: "Verbot von Gewalt\nVerteilungsregeln für Vorräte\nAbstimmung im Mehrheitskreis",
        colour: P.amber,
        detail:
          "Normen übersetzen Werte in verlässliche Alltagsregeln und klare Verfahren.",
      },
      {
        head: "4. Grundrechte als Schutz",
        body: "Grenze für Mehrheiten\nWürde & Mitsprache für jeden\nSchutz für Minderheiten",
        colour: P.green,
        detail:
          "Grundrechte schützen jede einzelne Person selbst dann, wenn eine Mehrheit sie überstimmen oder benachteiligen will.",
      },
    ],
    active,
  );
}

export function hobbesStaatsvertrag(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Staatsvertrag und Gewaltmonopol nach Thomas Hobbes (1651)",
    [
      {
        head: "Naturzustand",
        body: "Keine übergeordnete Macht\nDauerndes Misstrauen\n„Krieg aller gegen alle“",
        colour: P.red,
        detail:
          "Im gedachten Zustand vor dem Staat muss jeder seine Sicherheit selbst verteidigen – Angst und Konflikt eskalieren.",
      },
      {
        head: "Gesellschaftsvertrag",
        body: "Vernunfteinsicht aller\nVerzicht auf private Gewalt\nÜbertragung von Zwangsrecht",
        colour: P.amber,
        detail:
          "Um dauerhaft sicher zu leben, verzichten alle gegenseitig auf Selbstjustiz zugunsten einer gemeinsamen Ordnung.",
      },
      {
        head: "Gewaltmonopol (Leviathan)",
        body: "Schutz durch Polizei & Recht\nBeendigung privater Fehden\nInnere & äußere Sicherheit",
        colour: P.blue,
        detail:
          "Allein der Staat darf verbindlich Recht durchsetzen; damit endet das Recht des Stärkeren im Alltag.",
      },
      {
        head: "Demokratischer Fortschritt",
        body: "Hobbes: unbegrenzte Macht\nGrundgesetz: Gewaltenteilung\nSchutz durch Grundrechte",
        colour: P.green,
        detail:
          "Der demokratische Verfassungsstaat übernimmt das Gewaltmonopol, bindet es aber durch Wahlen, Gerichte und Grundrechte.",
      },
    ],
    active,
  );
}

export function demokratieKontrast(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Demokratische Werte im historischen Kontrast",
    [
      {
        head: "Absolutismus",
        body: "Ungeteilte Fürstenmacht\nStändische Ungleichheit\nZensur ohne Grundrechte",
        colour: P.amber,
        detail:
          "Bewohner galten als Untertanen ohne allgemeine Bürgerrechte; Gesetzgebung und Justiz standen unter fürstlichem Einfluss.",
      },
      {
        head: "NS-Diktatur (1933–1945)",
        body: "Ausschaltung von Parlament\nVerbot jeder Opposition\nTerror & Massenmord",
        colour: P.red,
        detail:
          "Gleichschaltung, Entmachtung der Justiz und rassistische Entrechtung führten zum vollständigen Zivilisationsbruch.",
      },
      {
        head: "Lehre von 1949 (Grundgesetz)",
        body: "Art. 1 GG: Menschenwürde\nGewaltenteilung & Kontrolle\nEwigkeitsklausel Art. 79 Abs. 3",
        colour: P.teal,
        detail:
          "Das Grundgesetz stellt Würde, unmittelbare Grundrechtsbindung und Machtbegrenzung bewusst an die erste Stelle.",
      },
    ],
    active,
    3,
  );
}

export function menschenwuerdeFundament(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Art. 1 GG als Fundament der Menschen- und Bürgerrechte",
    [
      {
        head: "Art. 1 Abs. 1 GG: Würde",
        body: "Unantastbar für jeden\nAchten & aktiv schützen\nKein Mensch bloßes Objekt",
        colour: P.teal,
        detail:
          "Die Menschenwürde gilt absolut – unabhängig von Herkunft, Alter, Leistung oder politischer Ansicht.",
      },
      {
        head: "Art. 1 Abs. 3 GG: Bindung",
        body: "Bindet Gesetzgebung\nBindet vollziehende Gewalt\nBindet Rechtsprechung",
        colour: P.blue,
        detail:
          "Grundrechte sind unmittelbar geltendes Recht für Parlament, Verwaltung, Polizei und Gerichte.",
      },
      {
        head: "Menschenrechte („Jeder“)",
        body: "Art. 2: Freie Entfaltung\nArt. 3: Gleichheit vor Gesetz\nArt. 5: Meinungsfreiheit",
        colour: P.amber,
        detail:
          "Jedermann-Rechte schützen jeden Menschen auf dem Gebiet der Bundesrepublik Deutschland.",
      },
      {
        head: "Bürgerrechte („Deutsche“)",
        body: "Art. 8: Versammlungsfreiheit\nArt. 9: Vereinigungsfreiheit\nArt. 12: Berufsfreiheit",
        colour: P.green,
        detail:
          "Deutschengrundrechte werden durch allgemeine Menschenrechte (Art. 2 GG) und EU-Recht für alle Bewohner ergänzt.",
      },
    ],
    active,
  );
}

export function grundrechteKollision(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Grundrechte im Spannungsfeld abwägen (Art. 5 GG)",
    [
      {
        head: "1. Schutzbereich klären",
        body: "Meinung vs. reine Schmähung\nTatsachen vs. Werturteil\nKunst- & Versammlungsrecht",
        colour: P.teal,
        detail:
          "Kritische und überspitzte Werturteile schützt Art. 5 GG; bewusste Tatsachenlügen und bloße Herabwürdigung fallen heraus.",
      },
      {
        head: "2. Schranken (Art. 5 Abs. 2)",
        body: "Allgemeine Gesetze\nJugendschutzbestimmungen\nRecht der persönlichen Ehre",
        colour: P.amber,
        detail:
          "Nur allgemeine Gesetze ohne Sondergerichte gegen einzelne Meinungen, Jugendschutz und Ehrenschutz dürfen begrenzen.",
      },
      {
        head: "3. Verhältnismäßigkeit",
        body: "Legitimer Zweck & geeignet\nErforderlich (mildestes Mittel)\nAngemessen im Ergebnis",
        colour: P.blue,
        detail:
          "Ein Totalverbot scheitert oft an der Erforderlichkeit, wenn mildere Auflagen Konflikte ebenfalls lösen.",
      },
      {
        head: "4. Praktische Konkordanz",
        body: "Beide Grundrechte wahren\nKein pauschaler Vorrang\nAusgleich im Einzelfall",
        colour: P.green,
        detail:
          "Ziel der Abwägung ist ein fairer Ausgleich, sodass Schutz der Ehre und freie Debatte nebeneinander bestehen.",
      },
    ],
    active,
  );
}

export function verfassungsSchutzring(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Art. 1 GG · Würde",
      detail:
        "Unantastbare Menschenwürde (Abs. 1), Bekenntnis zu Menschenrechten (Abs. 2) und unmittelbare Bindung aller Staatsgewalten (Abs. 3).",
    },
    {
      label: "Art. 20 GG · Prinzipien",
      detail:
        "Demokratie (Volkssouveränität), Rechtsstaat (Bindung an Gesetz & Recht), Sozialstaat, Bundesstaat sowie Widerstandsrecht (Abs. 4).",
    },
    {
      label: "Art. 79 Abs. 2 · Änderung",
      detail:
        "Normale Verfassungsänderungen benötigen zwei Drittel der Mitglieder des Bundestages und zwei Drittel der Stimmen des Bundesrates.",
    },
    {
      label: "Art. 79 Abs. 3 · Ewigkeitsklausel",
      detail:
        "Sperrt Änderungen der Ländergliederung, Ländermitwirkung sowie der Grundsätze aus Art. 1 und Art. 20 GG für jede Mehrheit.",
    },
  ];
  const diagram = svg(
    640,
    248,
    "Schutzarchitektur der wehrhaften Demokratie: Art. 1, Art. 20 und Art. 79 Abs. 2–3 GG",
    `${panel(8, 8, 624, 232, "panel-bg")}
     ${label(320, 32, "Dreifacher Schutzring des Grundgesetzes (Wehrhafte Demokratie)", "lbl small strong")}
     ${expGroup(
       3,
       active,
       parts[3].label,
       `<rect class="exp-frame" x="44" y="48" width="552" height="176" rx="22" fill="var(--surface)" stroke="${P.red}" stroke-width="2.5"/>
        ${label(320, 72, "Art. 79 Abs. 3 GG · Ewigkeitsklausel (unantastbarer Kern)", "lbl tiny strong")}`,
     )}
     ${expGroup(
       2,
       active,
       parts[2].label,
       `<rect class="exp-frame" x="78" y="84" width="484" height="126" rx="16" fill="var(--accent-soft)" stroke="${P.amber}" stroke-width="2"/>
        ${label(320, 105, "Art. 79 Abs. 2 GG · 2/3 Bundestag + 2/3 Bundesrat für sonstige Artikel", "lbl tiny strong")}`,
     )}
     ${expGroup(
       0,
       active,
       parts[0].label,
       `<rect class="exp-frame" x="104" y="120" width="206" height="76" rx="12" fill="var(--surface)" stroke="${P.teal}" stroke-width="2.2"/>
        ${label(207, 145, "Art. 1 GG · Menschenwürde", "lbl tiny strong")}
        ${label(207, 168, "Unmittelbare Bindung (Abs. 3)", "lbl tiny muted")}`,
     )}
     ${expGroup(
       1,
       active,
       parts[1].label,
       `<rect class="exp-frame" x="330" y="120" width="206" height="76" rx="12" fill="var(--surface)" stroke="${P.blue}" stroke-width="2.2"/>
        ${label(433, 145, "Art. 20 GG · Strukturprinzipien", "lbl tiny strong")}
        ${labels(433, 163, "Demokratie · Rechtsstaat\nSozialstaat · Bundesstaat", "lbl tiny muted", "middle", 14)}`,
     )}`,
  );
  return { svg: diagram, parts };
}

export function karikaturAnalyseSchema(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "1. Bildbeschreibung",
      detail:
        "Links steht eine kleine Figur mit Megafon („Meinung“) hinter einem Schutzschild („Persönlichkeitsrecht“), rechts blockiert eine riesige rote Schranke („Filter“) fast den Weg.",
    },
    {
      label: "2. Symbolik & Überzeichnung",
      detail:
        "Das Megafon steht für Art. 5 GG, der Schild für Ehrenschutz, die überdimensionale Schranke überzeichnet das Risiko pauschaler Überregulierung.",
    },
    {
      label: "3. Kontext & Botschaft",
      detail:
        "Im Kontext digitaler Plattformdebatten warnt die Zeichnung davor, dass übermäßige automatische Filter auch berechtigte Kritik mit blockieren.",
    },
    {
      label: "4. Kritische Stellungnahme",
      detail:
        "Zu prüfen bleibt, welche Schutzmaßnahmen gegen Hassrede nötig sind – die Zuspitzung blendet konkrete Probleme unmoderierter Angriffe teilweise aus.",
    },
  ];
  const diagram = svg(
    680,
    254,
    "Modell-Karikatur zur Auswertung von Grundrechtsdebatten: Meinungsfreiheit, Ehrenschutz und überzeichnete Schranke",
    `${panel(8, 8, 664, 238, "panel-bg")}
     ${label(340, 30, "Modell-Karikatur (eigens gezeichnet): „Gut gemeinter Schutz?“", "lbl small strong")}
     <!-- Linke Szene: Sprecher + Schild -->
     ${expGroup(
       0,
       active,
       parts[0].label,
       `<rect class="exp-frame" x="24" y="46" width="246" height="178" rx="12" fill="var(--f-sky)" stroke="${P.teal}" stroke-width="2"/>
        <rect x="24" y="182" width="246" height="42" rx="8" fill="var(--f-land)"/>
        ${person(80, 182, 0.9, "cloth-a", "out")}
        <polygon points="98,144 134,132 134,160" fill="${P.amber}" stroke="var(--f-ink)" stroke-width="1.2"/>
        <rect x="148" y="128" width="96" height="28" rx="10" fill="var(--surface)" stroke="var(--f-ink)" stroke-width="1.4"/>
        ${label(196, 146, "„Meinung“", "lbl tiny strong")}
        <path d="M188 164 L216 172 V190 C216 202 204 210 188 214 C172 210 160 202 160 190 V172 Z" fill="var(--surface)" stroke="${P.teal}" stroke-width="1.8"/>
        ${label(188, 192, "Ehre", "lbl tiny strong")}`,
     )}
     <!-- Rechte Szene: Überzeichnete Schranke -->
     ${expGroup(
       1,
       active,
       parts[1].label,
       `<rect class="exp-frame" x="282" y="46" width="178" height="178" rx="12" fill="var(--surface)" stroke="${P.red}" stroke-width="2"/>
        <rect x="282" y="182" width="178" height="42" rx="8" fill="var(--f-land)"/>
        <rect x="330" y="64" width="26" height="130" rx="4" fill="${P.red}"/>
        <rect x="304" y="88" width="132" height="22" rx="6" fill="var(--f-orange)" stroke="var(--f-ink)" stroke-width="1.2"/>
        <rect x="304" y="124" width="132" height="22" rx="6" fill="var(--f-orange)" stroke="var(--f-ink)" stroke-width="1.2"/>
        ${label(370, 103, "FILTER", "lbl tiny strong")}
        ${label(370, 139, "SPERRE", "lbl tiny strong")}
        ${label(370, 208, "Überzeichnung", "lbl tiny muted")}`,
     )}
     <!-- Schritte 3 & 4 rechts -->
     ${expGroup(
       2,
       active,
       parts[2].label,
       `<rect class="exp-frame" x="474" y="46" width="182" height="82" rx="10" fill="var(--surface)" stroke="${P.blue}" stroke-width="2"/>
        ${label(486, 68, "3. Kontext & Botschaft", "lbl tiny strong", "start")}
        ${labels(486, 88, "Debatte um Art. 5 GG:\nMaßvolle Grenzen vs.\nÜberregulierung im Netz", "lbl tiny muted", "start", 15)}`,
     )}
     ${expGroup(
       3,
       active,
       parts[3].label,
       `<rect class="exp-frame" x="474" y="142" width="182" height="82" rx="10" fill="var(--surface)" stroke="${P.green}" stroke-width="2"/>
        ${label(486, 164, "4. Stellungnahme", "lbl tiny strong", "start")}
        ${labels(486, 184, "Trifft die Zuspitzung?\nWelche Schutzgründe\nfehlen im Bild?", "lbl tiny muted", "start", 15)}`,
     )}`,
  );
  return { svg: diagram, parts };
}

export function mitwirkungsSpektrum(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Politische Mitwirkung und Volkssouveränität (Art. 20 Abs. 2 GG)",
    [
      {
        head: "Wahlen (verbindlich)",
        body: "Bundestag, Landtag, Kommune\nVergabe von Mandaten auf Zeit\nBasis aller Legitimation",
        colour: P.teal,
        detail:
          "Freie, gleiche und geheime Wahlen entscheiden über Mehrheiten und demokratische Kontrolle.",
      },
      {
        head: "Petitionen (Art. 17 GG)",
        body: "Für jedes Alter möglich\nPrüfpflicht des Ausschusses\nKeine Gesetzgebungsmacht",
        colour: P.blue,
        detail:
          "Auch Jugendliche dürfen Bitten und Beschwerden einreichen; der Petitionsausschuss muss sich damit befassen.",
      },
      {
        head: "Initiativen & Demos",
        body: "Bürgerinitiativen vor Ort\nVersammlungen (Art. 8 GG)\nHohe öffentliche Sichtbarkeit",
        colour: P.amber,
        detail:
          "Sie setzen Themen auf die Tagesordnung, brauchen aber Verbündete in Parlamenten oder Bürgerentscheide.",
      },
      {
        head: "Parteien & Jugendräte",
        body: "Langfristige Programmarbeit\nSchülerrat & Jugendparlament\nDigitale Kampagnen",
        colour: P.green,
        detail:
          "Dauerhafte Mitwirkung verbindet thematisches Engagement mit institutionellen Entscheidungswegen.",
      },
    ],
    active,
  );
}

export function pluralismusArena(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Pluralistische Demokratie: Vielfalt und Gemeinwohl",
    [
      {
        head: "Verbände & NGOs",
        body: "Gewerkschaften & Wirtschaft\nUmwelt- & Sozialinitiativen\nBündelung von Teilinteressen",
        colour: P.teal,
        detail:
          "Organisierte Interessen bringen gegensätzliche Alltagserfahrungen und Fachwissen in die Politik ein.",
      },
      {
        head: "Unabhängige Massenmedien",
        body: "Presse, Rundfunk & Online\nAufdeckung & Einordnung\nVielfalt der Perspektiven",
        colour: P.blue,
        detail:
          "Freie Medien ermöglichen Kritik an Mächtigen und informieren über unterschiedliche politische Positionen.",
      },
      {
        head: "Regeln & Gemeinwohl",
        body: "Gewaltfreiheit & Grundgesetz\nFaire Anhörung aller Seiten\nKompromiss im Parlament",
        colour: P.green,
        detail:
          "Das Gemeinwohl steht nicht vorab fest, sondern entsteht im verfassungsgebundenen Ausgleich konkurrierender Gruppen.",
      },
    ],
    active,
    3,
  );
}

export function filterblaseMechanismus(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Wie Filterblasen entstehen – und wie du sie durchbrichst",
    [
      {
        head: "1. Klicks & Umfeld",
        body: "Algorithmen messen Verweildauer\nFreundeskreis teilt Ähnliches\nStarke Emotionen klicken öfter",
        colour: P.amber,
        detail:
          "Personalisierte Feeds verstärken gezielt Beiträge, auf die du bereits geklickt oder emotional reagiert hast.",
      },
      {
        head: "2. Verengtes Weltbild",
        body: "Wiederholung gleicher Thesen\nGegenargumente verschwinden\nRisiko der Polarisierung",
        colour: P.red,
        detail:
          "In Echokammern erscheinen abweichende Meinungen irgendwann fremd oder unredlich.",
      },
      {
        head: "3. Quellen & Gegenblick",
        body: "Urheber & Belege prüfen\nQualitätsmedien vergleichen\nPrimärtexte selbst lesen",
        colour: P.blue,
        detail:
          "Bewusste Gegenlektüre und ein Blick in Gesetze oder amtliche Daten brechen die Einseitigkeit auf.",
      },
      {
        head: "4. Sach- & Werturteil",
        body: "Erst Faktenlage klären\nDann Werte abwägen\nBegründet Position beziehen",
        colour: P.green,
        detail:
          "Sauberes Trennen von überprüfbaren Tatsachen (Sachurteil) und begründeter Bewertung (Werturteil) macht unabhängig.",
      },
    ],
    active,
  );
}

export function interessenGruppenFeld(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Interessengruppen zwischen Fachwissen und Partikularinteresse",
    [
      {
        head: "Wirtschaft & Arbeit",
        body: "Arbeitgeberverbände\nGewerkschaften & Kammern\nBerufs- und Branchenschutz",
        colour: P.teal,
        detail:
          "Sie vertreten konkrete materielle und berufliche Interessen gegenüber Regierung, Parlament und Tarifpartnern.",
      },
      {
        head: "Gesellschaft & NGOs",
        body: "Umwelt- und Klimaverbände\nMenschenrechts- & Sozial-NGOs\nVerbraucherschutz",
        colour: P.green,
        detail:
          "Ideelle Organisationen bündeln bürgerschaftliches Engagement häufig für übergreifende Schutzziele.",
      },
      {
        head: "Strategien & Chancen",
        body: "Anhörung in Ausschüssen\nPraxiswissen & Gutachten\nÖffentliche Kampagnen",
        colour: P.blue,
        detail:
          "Verbände liefern unverzichtbare Detailkenntnisse über praktische Folgen geplanter Gesetze.",
      },
      {
        head: "Risiko & Lobbyregister",
        body: "Ungleiche Finanzressourcen\nPartikular- vs. Gemeinwohl\nOffenlegung beim Bundestag",
        colour: P.amber,
        detail:
          "Transparenzregeln wie das Lobbyregister machen sichtbar, wer in wessen Auftrag und mit welchen Mitteln wirbt.",
      },
    ],
    active,
  );
}

export function parteienVsVerbaende(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Politische Parteien und Interessengruppen im Verfassungsvergleich",
    [
      {
        head: "Politische Parteien (Art. 21 GG)",
        colour: P.teal,
        points: [
          "Kandidatur zu Bundestag & Landtag (§ 2 PartG)",
          "Gesamtprogramm für alle Politikfelder",
          "Ziel: Sitze, Mehrheiten & Regierung stellen",
          "Innere demokratische Ordnung vorgeschrieben",
          "Pflicht zur öffentlichen Rechenschaft über Finanzen",
        ],
        detail:
          "Parteien stehen als Scharnier zwischen Volk und Parlament im Mittelpunkt von Art. 21 GG und müssen bereits intern Interessen ausgleichen.",
      },
      {
        head: "Interessengruppen & NGOs (Art. 9 GG)",
        colour: P.amber,
        points: [
          "Keine eigene Kandidatur bei Parlamentswahlen",
          "Konzentration auf ausgewählte Teilinteressen",
          "Ziel: Einflussnahme von außen auf Entscheider",
          "Allgemeine Vereins- und Vereinigungsfreiheit",
          "Transparenzpflichten im Lobbyregister (bei Kontakt)",
        ],
        detail:
          "Verbände und NGOs vertreten spezialisierte Gruppen- oder Gemeinwohlinteressen und bleiben rechtlich außerhalb der Parlamente.",
      },
    ],
    active,
  );
}

export function parteienFunktionen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Aufgaben der Parteien und Wandel des Parteienspektrums",
    [
      {
        head: "1. Bündeln & Programmieren",
        body: "Interessen aufnehmen\nKonzepte abwägen\nWahlprogramme vorlegen",
        colour: P.teal,
        detail:
          "Parteien verdichten zahllose Einzelwünsche aus der Gesellschaft zu wählbaren Gesamtprogrammen.",
      },
      {
        head: "2. Personal & Regierung",
        body: "Kandidierende aufstellen\nMehrheiten organisieren\nOpposition sichtbar machen",
        colour: P.blue,
        detail:
          "Sie schlagen Personal für Parlamente und Ämter vor und tragen entweder die Regierung oder die parlamentarische Kontrolle.",
      },
      {
        head: "3. Wandel des Spektrums",
        body: "Vom 3-Fraktionen- zum\nVielparteiensystem\nDreierkoalitionen häufiger",
        colour: P.amber,
        detail:
          "Eine stärkere Fragmentierung erweitert das Angebot für Wählende, erschwert aber die Bildung stabiler Regierungsbündnisse.",
      },
      {
        head: "4. Mediale Rahmenbedingungen",
        body: "Weniger feste Bindungen\nKurze Video-Kommunikation\nStarke Personalisierung",
        colour: P.plum,
        detail:
          "In der modernen Medienwelt konkurrieren schnelle Kampagnen oft mit vertiefter programmatischer Gremienarbeit.",
      },
    ],
    active,
  );
}

export function wahlFunktionenRad(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Funktionen demokratischer Wahlen und Bedeutung der Beteiligung",
    [
      {
        head: "1. Legitimation auf Zeit",
        body: "Zustimmung der Bürgerschaft\nZeitlich begrenztes Mandat\nVertrauen für Gesetze",
        colour: P.teal,
        detail:
          "Nur regelmäßige freie Wahlen geben Parlament und Regierung das Recht, für alle verbindlich zu entscheiden.",
      },
      {
        head: "2. Repräsentation",
        body: "Abbild politischer Vielfalt\nVerschiedene Gruppen im Blick\nEinfluss von Beteiligung",
        colour: P.blue,
        detail:
          "Wahlen spiegeln Meinungen der Wählerschaft – Altersgruppen mit höherer Beteiligung prägen Programme stärker mit.",
      },
      {
        head: "3. Kontrolle & Wechsel",
        body: "Rechenschaft am Wahltag\nAbwahl ohne Gewalt möglich\nSchutz vor Machtmissbrauch",
        colour: P.red,
        detail:
          "Die Möglichkeit eines demokratischen Machtwechsels hält Regierungen dauerhaft rechenschaftspflichtig.",
      },
      {
        head: "4. Integration",
        body: "Wettbewerb um Mehrheiten\nBündelung über Gruppen hinweg\nAkzeptanz durch Verfahren",
        colour: P.green,
        detail:
          "Im Wahlkampf werben Parteien über enge Teilgruppen hinaus um breite gesellschaftliche Unterstützung.",
      },
    ],
    active,
  );
}

export function bundestagswahlSystem(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Erststimme (Wahlkreis)",
      detail:
        "Linke Stimmzettelhälfte: Personenwahl in 299 Wahlkreisen. Wer die relative Mehrheit hat, gewinnt den Wahlkreis – zieht aber nur bei Zweitstimmendeckung ein.",
    },
    {
      label: "Zweitstimme (Landesliste)",
      detail:
        "Rechte Stimmzettelhälfte: Verhältniswahl einer Partei. Allein die Zweitstimmen bestimmen, wie viele der 630 Sitze eine Partei insgesamt erhält.",
    },
    {
      label: "Sperrklausel & Ausnahmen",
      detail:
        "Grundsätzlich mindestens 5 % der Zweitstimmen; Ausnahmen für Parteien nationaler Minderheiten und über die Grundmandatsklausel (ab 3 Direktmandate).",
    },
    {
      label: "630 Sitze & Zweitstimmendeckung",
      detail:
        "Seit der Wahlrechtsreform 2025 bleiben Überhang- und Ausgleichsmandate weg: Der Bundestag umfasst fest 630 Abgeordnete.",
    },
  ];
  const diagram = svg(
    640,
    228,
    "System der Bundestagswahl nach Art. 38 GG: Erststimme, Zweitstimme, Zweitstimmendeckung und 630 Sitze",
    `${panel(8, 8, 624, 212, "panel-bg")}
     ${label(320, 32, "Personalisierte Verhältniswahl zum Deutschen Bundestag (ab 2025)", "lbl small strong")}
     ${expGroup(
       0,
       active,
       parts[0].label,
       `<rect class="exp-frame" x="22" y="50" width="286" height="72" rx="10" fill="var(--surface)" stroke="${P.teal}" stroke-width="2"/>
        ${label(165, 72, "1. Erststimme · Wahlkreis (Mehrheitswahl)", "lbl tiny strong")}
        ${label(165, 92, "Direktkandidat/-in vor Ort", "lbl tiny muted")}
        ${label(165, 110, "Mandat nur bei Zweitstimmendeckung", "lbl tiny muted")}`,
     )}
     ${expGroup(
       1,
       active,
       parts[1].label,
       `<rect class="exp-frame" x="332" y="50" width="286" height="72" rx="10" fill="var(--surface)" stroke="${P.blue}" stroke-width="2"/>
        ${label(475, 72, "2. Zweitstimme · Landesliste (maßgeblich)", "lbl tiny strong")}
        ${label(475, 92, "Anteil einer Partei im Parlament", "lbl tiny muted")}
        ${label(475, 110, "Bestimmt Gesamtzahl der Sitze", "lbl tiny muted")}`,
     )}
     ${arrow(308, 86, 332, 86)}
     ${expGroup(
       2,
       active,
       parts[2].label,
       `<rect class="exp-frame" x="22" y="138" width="286" height="68" rx="10" fill="var(--surface)" stroke="${P.amber}" stroke-width="2"/>
        ${label(165, 160, "5-%-Sperrklausel & Ausnahmen", "lbl tiny strong")}
        ${labels(165, 178, "Hürde gegen Zersplitterung;\nGrundmandate (3 WK) & Minderheiten", "lbl tiny muted", "middle", 14)}`,
     )}
     ${expGroup(
       3,
       active,
       parts[3].label,
       `<rect class="exp-frame" x="332" y="138" width="286" height="68" rx="10" fill="var(--surface)" stroke="${P.green}" stroke-width="2"/>
        ${label(475, 160, "630 feste Sitze (Art. 38 GG)", "lbl tiny strong")}
        ${labels(475, 178, "Keine Überhang-/Ausgleichsmandate;\nMehrheit ab 316 Sitzen", "lbl tiny muted", "middle", 14)}`,
     )}`,
  );
  return { svg: diagram, parts };
}

export function verantwortungPraxis(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Politische Verantwortung einüben: Vom Anliegen zur Beteiligung",
    [
      {
        head: "1. Thema & Zuständigkeit",
        body: "Konkretes Problem wählen\nKommune, Schule oder Bund\nRichtigen Adressaten prüfen",
        colour: P.teal,
        detail:
          "Kläre zuerst genau, wer eine Regel ändern kann – Schulleitung, Gemeinderat oder Bundestag.",
      },
      {
        head: "2. Belege & Gegenblick",
        body: "Fakten & Rechtslage sammeln\nEinwände sachlich einbeziehen\nKeine bloßen Schlagworte",
        colour: P.blue,
        detail:
          "Wer Gegenargumente vorwegnimmt und belegte Zahlen nennt, gewinnt Glaubwürdigkeit.",
      },
      {
        head: "3. Beitrag & Simulation",
        body: "Jugendportal mitmischen.de\nWahlsimulation in Klasse\nAntrag in SMV oder Rat",
        colour: P.amber,
        detail:
          "Im geschützten Lernraum der Schule oder in Jugendportalen erprobst du Argumente unter realitätsnahen Regeln.",
      },
      {
        head: "4. Dialog & Ausdauer",
        body: "Rückmeldungen ernst nehmen\nKompromisse ausloten\nVerantwortung gemeinsam tragen",
        colour: P.green,
        detail:
          "Demokratisches Handeln endet nicht nach dem ersten Beitrag, sondern lebt von sachlicher Rückkopplung.",
      },
    ],
    active,
  );
}
