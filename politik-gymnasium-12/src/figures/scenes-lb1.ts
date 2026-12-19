/**
 * Explorer figures for stage 1: Frieden und Sicherheit als zentrale Motive
 * deutscher Außenpolitik (gA LB 1 · eA LB 1).
 */
import {
  arrow,
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  explorerCycle,
  explorerLayers,
  explorerSpectrum,
  type ExplorerFigureOutput,
  type ExplorerPart,
  label,
  labels,
  P,
  svg,
} from "./draw";

export function friedensbegriffeSpektrum(active = 0): ExplorerFigureOutput {
  return explorerSpectrum(
    "Vom negativen zum positiven Frieden",
    [
      {
        head: "Negativer Frieden",
        body: "Keine direkte Gewalt\nWaffenstillstand, kein Krieg\nUrsachen bleiben bestehen",
        colour: P.slate,
        detail:
          "Negativer Frieden ist die Abwesenheit direkter, personaler Gewalt. Er schützt Leben, bleibt aber brüchig, solange Konfliktursachen fortbestehen.",
      },
      {
        head: "Frieden als Prozess",
        body: "Gewaltmonopol, Rechtsstaat\nBeteiligung, Konfliktkultur\nSenghaas: Hexagon",
        colour: P.teal,
        detail:
          "Dieter Senghaas beschreibt mit dem zivilisatorischen Hexagon Bausteine dauerhafter Friedensfähigkeit. Frieden muss ständig gepflegt werden.",
      },
      {
        head: "Positiver Frieden",
        body: "Auch keine strukturelle Gewalt\nGerechtigkeit, Teilhabe\nMenschenrechte für alle",
        colour: P.green,
        detail:
          "Nach Johan Galtung verlangt positiver Frieden den Abbau struktureller Gewalt wie Armut, Unterdrückung und Diskriminierung.",
      },
    ],
    active,
    ["enger Friedensbegriff", "weiter Friedensbegriff"],
  );
}

export function kriegsformenMatrix(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Erscheinungsformen von Krieg im 21. Jahrhundert",
    [
      {
        head: "Zwischenstaatlicher Krieg",
        body: "Reguläre Armeen zweier Staaten\nKlassischer Kriegsbegriff\nSeit 2022 wieder in Europa",
        colour: P.slate,
        detail:
          "Staaten kämpfen mit regulären Streitkräften gegeneinander. Der russische Angriff auf die Ukraine zeigt, dass diese Form nicht verschwunden ist.",
      },
      {
        head: "Bürgerkrieg",
        body: "Innerstaatlicher Konflikt\nRegierung gegen Rebellen\nOft mit Einmischung von außen",
        colour: P.rust,
        detail:
          "Bewaffnete Gruppen kämpfen innerhalb eines Staates um Macht oder Gebiete; Nachbarstaaten und Großmächte greifen häufig ein.",
      },
      {
        head: "Asymmetrischer Krieg",
        body: "Ungleich starke Gegner\nGuerilla, Anschläge, Zermürbung\nZivilbevölkerung stark betroffen",
        colour: P.amber,
        detail:
          "Die schwächere Seite meidet die offene Schlacht und gleicht ihre Unterlegenheit durch andere Kampfweisen aus.",
      },
      {
        head: "Hybride Kriegführung",
        body: "Militär plus Desinformation\nCyberangriffe, verdeckte Kräfte\nUrheber werden verschleiert",
        colour: P.plum,
        detail:
          "Militärische und nichtmilitärische Mittel werden verdeckt kombiniert, etwa bei der Besetzung der Krim 2014 durch Soldaten ohne Hoheitszeichen.",
      },
    ],
    active,
    2,
  );
}

export function herausforderungenNetz(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Klimawandel & Ressourcen",
      detail:
        "Dürren und Wassermangel verknappen Ernten und Weideland und verschärfen Verteilungskonflikte.",
    },
    {
      label: "Staatszerfall",
      detail:
        "Kann der Staat Konflikte nicht schlichten, übernehmen bewaffnete Gruppen die Kontrolle über Gebiete.",
    },
    {
      label: "Transnationaler Terrorismus",
      detail:
        "In Räumen ohne staatliche Kontrolle finden Terrornetzwerke Rückzugsorte, Rekruten und Einnahmen.",
    },
    {
      label: "Flucht & Migration",
      detail:
        "Gewalt und Not treiben Menschen in Nachbarstaaten, die dadurch selbst unter Druck geraten können.",
    },
    {
      label: "Umfassender Sicherheitsbegriff",
      detail:
        "Vernetzte Sicherheit verbindet Diplomatie, Entwicklung, Polizei, Justiz und Militär, um die ganze Wirkungskette zu bearbeiten.",
    },
  ];
  const nodes = [
    { x: 140, y: 70, c: P.green },
    { x: 500, y: 70, c: P.rust },
    { x: 500, y: 230, c: P.plum },
    { x: 140, y: 230, c: P.amber },
  ];
  const box = (i: number, line: string) =>
    expGroup(
      i,
      active,
      parts[i].label,
      `<rect class="exp-frame panel-bg" x="${nodes[i].x - 110}" y="${nodes[i].y - 30}" width="220" height="60" rx="12"/>
       <rect x="${nodes[i].x - 110}" y="${nodes[i].y - 30}" width="220" height="8" rx="4" fill="${nodes[i].c}"/>
       ${label(nodes[i].x, nodes[i].y + 2, parts[i].label, "lbl small strong")}
       ${label(nodes[i].x, nodes[i].y + 20, line, "lbl tiny")}`,
    );
  const body = `
    ${box(0, "Dürre, Wasser, Weideland")}
    ${box(1, "Gewaltmonopol geht verloren")}
    ${box(2, "Rückzugsräume, Rekrutierung")}
    ${box(3, "Druck auf Nachbarstaaten")}
    ${arrow(252, 70, 388, 70)}
    ${arrow(500, 102, 500, 198)}
    ${arrow(388, 230, 252, 230)}
    ${arrow(140, 198, 140, 102)}
    ${expGroup(
      4,
      active,
      parts[4].label,
      `<circle cx="320" cy="150" r="58" class="exp-frame panel-bg"/>
       <circle cx="320" cy="150" r="58" fill="none" stroke="${P.teal}" stroke-width="3"/>
       ${labels(320, 140, "Umfassender\nSicherheits-\nbegriff", "lbl tiny strong", "middle", 13)}`,
    )}`;
  return {
    svg: svg(
      640,
      300,
      "Wechselwirkungen sicherheitspolitischer Herausforderungen",
      body,
    ),
    parts,
  };
}

export function aussenpolitikMittel(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Mittel und Einflussfaktoren deutscher Außenpolitik",
    [
      {
        head: "Mittel",
        colour: P.blue,
        points: [
          "Diplomatie: Verhandlung, Gipfel, Botschaften",
          "Bündnisse: NATO, EU, Partnerschaften",
          "Sanktionen: Konten, Handel, Einreise",
          "Entwicklungszusammenarbeit",
          "Militär: nur mit Mandat des Bundestages",
        ],
        detail:
          "Diplomatie ist das wichtigste Mittel; Bündnisse machen Zusagen glaubwürdig, Sanktionen setzen Druck ohne Gewalt. Militärische Mittel sind an den Parlamentsvorbehalt gebunden.",
      },
      {
        head: "Einflussfaktoren",
        colour: P.plum,
        points: [
          "Historische Verantwortung (NS-Zeit, Holocaust)",
          "Geostrategische Lage in der Mitte Europas",
          "Einbindung in UN, NATO, EU, OSZE",
          "Werte des Grundgesetzes, wirtschaftliche Interessen",
          "Öffentliche Meinung",
        ],
        detail:
          "Diese Faktoren bestimmen, welches Mittel gewählt wird. Sie können sich widersprechen, etwa Exportinteressen und Menschenrechte.",
      },
    ],
    active,
  );
}

export function terrorNarrativ(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Wie terroristische Narrative wirken – und wo Gegenstrategien ansetzen",
    [
      {
        head: "Krise & Kränkung",
        body: "Einsamkeit, Diskriminierung,\nSinnsuche",
        colour: P.slate,
        detail:
          "Persönliche Krisen und Erfahrungen von Ausgrenzung machen empfänglich für einfache Erklärungen. Prävention setzt hier mit Beratung und Bildung an.",
      },
      {
        head: "Narrativ",
        body: "Feindbild, Opfer- und\nHeldenerzählung",
        colour: P.amber,
        detail:
          "Rechtsterroristische und islamistische Narrative bieten Feindbilder, Zugehörigkeit und eine Heldenrolle. Gegenerzählungen und Medienbildung entkräften sie.",
      },
      {
        head: "Gruppe & Netz",
        body: "Online-Szenen bestätigen\nund radikalisieren",
        colour: P.rust,
        detail:
          "In geschlossenen Gruppen verstärken sich Weltbilder. Ausstiegsprogramme und Moderation auf Plattformen unterbrechen diesen Prozess.",
      },
      {
        head: "Gewalt",
        body: "Anschlag als Botschaft\nan Gesellschaft und Anhänger",
        colour: P.red,
        detail:
          "Terrorismus ist Kommunikationsstrategie. Repression, internationale Zusammenarbeit und besonnene Berichterstattung nehmen der Tat ihre Wirkung.",
      },
    ],
    active,
  );
}

export function hybridSpektrum(active = 0): ExplorerFigureOutput {
  return explorerSpectrum(
    "Einstufung hybrider Maßnahmen",
    [
      {
        head: "Auffälligkeit",
        body: "Einzelne Akteure\nGeringe Reichweite\nKaum Störung von Entscheidungen",
        colour: P.amber,
        detail:
          "Einzelne Falschmeldungen oder Störaktionen ohne erkennbare Organisation werden beobachtet und dokumentiert.",
      },
      {
        head: "Bedrohung",
        body: "Organisierte, oft staatliche Akteure\nGezielte Störung von Wahlen\noder Infrastruktur",
        colour: P.rust,
        detail:
          "Koordinierte Kampagnen hemmen Entscheidungsprozesse und destabilisieren die Gesellschaft; Antworten sind Aufklärung, Sanktionen und Resilienz.",
      },
      {
        head: "Krieg",
        body: "Militärische Gewalt oder Wirkung\nwie ein bewaffneter Angriff\nSelbstverteidigung möglich",
        colour: P.red,
        detail:
          "Erst militärische Gewalt oder eine gleichwertige Wirkung überschreitet die Schwelle; dann gilt das Recht auf Selbstverteidigung nach Art. 51 UN-Charta.",
      },
    ],
    active,
    ["Grauzone", "Schwelle zum bewaffneten Angriff"],
  );
}

export function resilienzSchichten(active = 0): ExplorerFigureOutput {
  return explorerLayers(
    "Schichten der Resilienz",
    [
      {
        head: "Vernetzte Gefahrenanalyse",
        body: "Gemeinsame Lagebilder: Terrorabwehrzentrum, Cyber-Abwehrzentrum, Hybrid CoE",
        colour: P.blue,
        detail:
          "Informationen verschiedener Behörden und Staaten werden zusammengeführt, um koordinierte Kampagnen zu erkennen.",
      },
      {
        head: "Staatliche Resilienz",
        body: "BSI, Bevölkerungsschutz, redundante Netze, Notfallpläne, Übungen",
        colour: P.teal,
        detail:
          "Behörden schützen kritische Infrastruktur, warnen die Bevölkerung und halten zentrale Funktionen auch im Krisenfall aufrecht.",
      },
      {
        head: "Gesellschaftliche Resilienz",
        body: "Datensicherheit, Medienkompetenz, Vorsorge, Ehrenamt, politische Bildung",
        colour: P.green,
        detail:
          "Informierte und vorbereitete Bürgerinnen und Bürger machen Desinformation und Störungen weniger wirksam.",
      },
      {
        head: "Rüstungskontrolle",
        body: "Verträge begrenzen Waffen und schaffen Vorhersehbarkeit",
        colour: P.plum,
        detail:
          "Internationale Abkommen wie der Atomwaffensperrvertrag senken Risiken, setzen aber voraus, dass alle Seiten sie einhalten.",
      },
    ],
    active,
    "Integrierte Sicherheit",
  );
}

export function bundeswehrRecht(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Rechtsgrundlagen für Einsätze der Bundeswehr",
    [
      {
        head: "Verteidigung · Art. 87a",
        body: "Streitkräfte zur Verteidigung\nVerteidigungsfall: Art. 115a\nBundestag 2/3 + Bundesrat",
        colour: P.slate,
        detail:
          "Außer zur Verteidigung darf die Bundeswehr nur eingesetzt werden, soweit das Grundgesetz es ausdrücklich zulässt. Den Verteidigungsfall stellt der Bundestag mit Zustimmung des Bundesrates fest, mit zwei Dritteln der abgegebenen Stimmen, mindestens der Mehrheit seiner Mitglieder.",
      },
      {
        head: "Ausland · Art. 24 Abs. 2",
        body: "Kollektive Sicherheit: UN, NATO, EU\nOut-of-Area-Urteil 1994\nVorherige Zustimmung Bundestag",
        colour: P.blue,
        detail:
          "Bewaffnete Einsätze in Systemen kollektiver Sicherheit brauchen grundsätzlich die vorherige konstitutive Zustimmung des Bundestages.",
      },
      {
        head: "Eilfall · ParlBG § 5",
        body: "Gefahr im Verzug, z. B. Evakuierung\nZustimmung unverzüglich nachholen\nRückholrecht des Bundestages",
        colour: P.amber,
        detail:
          "Bei Gefahr im Verzug darf der Einsatz sofort beginnen; lehnt der Bundestag nachträglich ab, ist er zu beenden.",
      },
      {
        head: "Inland · Art. 35",
        body: "Hilfe bei Katastrophen\nund schweren Unglücksfällen\nKein Bundestagsmandat nötig",
        colour: P.green,
        detail:
          "Bei Hochwasser oder Waldbränden unterstützt die Bundeswehr die Länder. Ein bewaffneter Einsatz im Inneren ist nur in engen Ausnahmen zulässig.",
      },
    ],
    active,
    2,
  );
}

export function ruestungsexportWaage(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Bündnistreue & Engagement",
      detail:
        "Partner nicht allein lassen und das Selbstverteidigungsrecht angegriffener Staaten unterstützen: Argumente für Lieferungen.",
    },
    {
      label: "Rechtlicher Rahmen",
      detail:
        "Art. 26 Abs. 2 GG, Kriegswaffenkontrollgesetz, Außenwirtschaftsgesetz, Gemeinsamer Standpunkt der EU und Waffenhandelsvertrag bilden den Maßstab.",
    },
    {
      label: "Menschenrechte & Eskalation",
      detail:
        "Gefahr des Missbrauchs gegen die eigene Bevölkerung, regionale Instabilität und Eskalationsrisiken: Argumente gegen Lieferungen.",
    },
  ];
  const body = `
    <line x1="120" y1="96" x2="520" y2="66" stroke="var(--f-ink)" stroke-width="4" stroke-linecap="round"/>
    <path d="M320 82 L300 230 L340 230 Z" fill="var(--line)"/>
    ${expGroup(
      0,
      active,
      parts[0].label,
      `<rect class="exp-frame panel-bg" x="20" y="104" width="200" height="86" rx="12"/>
       <rect x="20" y="104" width="200" height="8" rx="4" fill="${P.blue}"/>
       ${labels(120, 134, "Bündnistreue\nInternationales Engagement\nWirtschaftliche Interessen", "lbl tiny strong", "middle", 16)}`,
    )}
    ${expGroup(
      1,
      active,
      parts[1].label,
      `<rect class="exp-frame panel-bg" x="230" y="20" width="180" height="40" rx="12"/>
       ${label(320, 45, "Art. 26 Abs. 2 GG · Gesetze", "lbl tiny strong")}`,
    )}
    ${expGroup(
      2,
      active,
      parts[2].label,
      `<rect class="exp-frame panel-bg" x="420" y="74" width="200" height="86" rx="12"/>
       <rect x="420" y="74" width="200" height="8" rx="4" fill="${P.red}"/>
       ${labels(520, 104, "Menschenrechte\nRegionale Stabilität\nEskalationsrisiko", "lbl tiny strong", "middle", 16)}`,
    )}`;
  return {
    svg: svg(640, 240, "Abwägung bei Waffenlieferungen", body),
    parts,
  };
}

export function zivilKonfliktbearbeitung(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Methoden ziviler Konfliktbearbeitung",
    [
      {
        head: "Mediation & Dialog",
        body: "Neutrale Vermittlung\nInteressen statt Positionen\nGemeinsame Lösungen",
        colour: P.teal,
        detail:
          "Vermittlerinnen und Vermittler helfen Konfliktparteien, ihre Interessen zu benennen und tragfähige Kompromisse zu finden.",
      },
      {
        head: "Friedenspädagogik",
        body: "Begegnung, Jugendarbeit\nVorurteile abbauen\nKonfliktkultur lernen",
        colour: P.green,
        detail:
          "Bildungs- und Begegnungsprojekte verändern Einstellungen langfristig und stärken gewaltfreie Konfliktlösung.",
      },
      {
        head: "Trauma- & Versöhnungsarbeit",
        body: "Gewalterfahrungen verarbeiten\nErinnerung gemeinsam gestalten\nHass nicht weitergeben",
        colour: P.plum,
        detail:
          "Wer Gewalt verarbeitet hat, gibt Hass seltener weiter. Versöhnungsarbeit bereitet ein gemeinsames Zusammenleben vor.",
      },
      {
        head: "Schutz & Beobachtung",
        body: "Menschenrechtsbeobachtung\nSchutzbegleitung Bedrohter\nFrühwarnung",
        colour: P.amber,
        detail:
          "Internationale Präsenz und Dokumentation schützen Aktivistinnen und Aktivisten und machen Gewalt sichtbar.",
      },
    ],
    active,
    2,
  );
}

export function bmzInstrumente(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Elemente deutscher Entwicklungszusammenarbeit",
    [
      {
        head: "Finanzielle Zusammenarbeit",
        body: "KfW Entwicklungsbank\nKredite und Zuschüsse\nz. B. Wasser, Schulen, Energie",
        colour: P.blue,
        detail:
          "Die KfW Entwicklungsbank finanziert im Auftrag des BMZ Infrastruktur und Programme in Partnerländern.",
      },
      {
        head: "Technische Zusammenarbeit",
        body: "GIZ berät Behörden\nWissen und Ausbildung\nInstitutionen stärken",
        colour: P.teal,
        detail:
          "Die GIZ vermittelt Fachwissen und unterstützt Partner beim Aufbau leistungsfähiger Verwaltungen.",
      },
      {
        head: "Krisenbewältigung",
        body: "Beschäftigungsoffensive Nahost\nCash for Work seit 2016\nGeflüchtete und Gastgemeinden",
        colour: P.amber,
        detail:
          "Bezahlte Arbeit für Geflüchtete und Einheimische schafft Einkommen, Infrastruktur und senkt Spannungen in aufnehmenden Gemeinden.",
      },
      {
        head: "Zivilgesellschaft & Frieden",
        body: "Kirchen, Stiftungen, NGOs\nZiviler Friedensdienst\nMultilaterale Beiträge",
        colour: P.green,
        detail:
          "Nichtstaatliche Träger und internationale Organisationen ergänzen die staatliche Zusammenarbeit.",
      },
    ],
    active,
    2,
  );
}

export function konfliktzyklusKurve(active = 0): ExplorerFigureOutput {
  return explorerCycle(
    "Der Konfliktzyklus und seine Instrumente",
    [
      {
        head: "Latente Spannung",
        body: "Krisenfrüherkennung\nWahlbeobachtung",
        colour: P.green,
        detail:
          "Prävention: Botschaften melden Warnzeichen, OSZE-Wahlbeobachtung macht Wahlen überprüfbar, Rechtsstaatsförderung bearbeitet Ursachen.",
      },
      {
        head: "Eskalation",
        body: "Diplomatie, Vermittlung\nSanktionen androhen",
        colour: P.amber,
        detail:
          "Noch vor dem Gewaltausbruch versuchen Diplomatie und Vermittlung, die Lage zu entschärfen.",
      },
      {
        head: "Gewaltsamer Konflikt",
        body: "Mediation, Sanktionen\nFriedensmission",
        colour: P.red,
        detail:
          "Konfliktmanagement: Gewalt eindämmen und beenden, etwa durch Mediation, Sanktionen und Waffenstillstandsüberwachung.",
      },
      {
        head: "Waffenstillstand",
        body: "Überwachung, Entwaffnung\nhumanitäre Hilfe",
        colour: P.blue,
        detail:
          "Die Deeskalation muss gesichert werden; Entwaffnung und Hilfe schaffen Vertrauen.",
      },
      {
        head: "Nachbereitung",
        body: "Polizeiausbildung, Justizaufbau\nVersöhnungsprojekte",
        colour: P.teal,
        detail:
          "Friedenskonsolidierung: Polizei-Ausbildungsmissionen und Rechtsstaatsmissionen wie EULEX bauen Institutionen auf und beugen einem Rückfall vor.",
      },
    ],
    active,
    "Vernetzte\nSicherheit",
  );
}
