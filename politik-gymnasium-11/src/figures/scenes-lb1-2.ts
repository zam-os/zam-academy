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
  svg,
} from "./draw";

export interface ExplorerFigureOutput {
  svg: string;
  parts: ExplorerPart[];
}

export function altersaufbauPyramide(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Klassische Pyramide",
      detail:
        "Breite Basis aus vielen Geburten und schmale Spitze bei niedrigerer Lebenserwartung: viele Erwerbstätige tragen wenige Ältere.",
    },
    {
      label: "Urnen- / Pilzform heute",
      detail:
        "Schmale jüngere Jahrgänge unter stark besetzten mittleren und oberen Kohorten erhöhen den Altenquotienten im Umlageverfahren deutlich.",
    },
    {
      label: "Struktur & Raum",
      detail:
        "Neben dem Alter prägen Haushaltsgröße (mehr Einpersonenhaushalte), Einkommen und Zuzug vs. Abwanderung zwischen Stadt und Land den Bedarf.",
    },
  ];

  const body = `
    ${expGroup(
      0,
      active,
      "Klassische Pyramide",
      `${panel(14, 14, 192, 186)}
       ${label(110, 36, "1. Pyramidenform", "lbl small strong")}
       <polygon points="110,54 156,162 64,162" fill="${P.teal}" opacity="0.28" stroke="${P.teal}" stroke-width="2"/>
       ${label(110, 182, "Viele Junge · breite Basis", "lbl tiny muted")}`,
    )}
    ${expGroup(
      1,
      active,
      "Urnen- / Pilzform heute",
      `${panel(224, 14, 192, 186)}
       ${label(320, 36, "2. Urnenform (heute)", "lbl small strong")}
       <path d="M294 162 Q284 114 274 84 Q320 52 366 84 Q356 114 346 162 Z" fill="${P.amber}" opacity="0.4" stroke="${P.amber}" stroke-width="2"/>
       ${label(320, 182, "Weniger Junge · hoher Quotient", "lbl tiny muted")}`,
    )}
    ${expGroup(
      2,
      active,
      "Struktur & Raum",
      `${panel(434, 14, 192, 186)}
       ${label(530, 36, "3. Haushalt & Region", "lbl small strong")}
       ${labels(530, 80, "Einpersonenhaushalte\nEinkommen & Bildung\nStadt-Land-Gefälle", "lbl tiny", "middle", 20)}
       ${label(530, 182, "Regionale Unterschiede", "lbl tiny muted")}`,
    )}`;

  return {
    svg: svg(640, 214, "Wandel des Altersaufbaus und Strukturfaktoren", body),
    parts,
  };
}

export function diagrammManipulation(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wie Diagrammwahl denselben Datensatz verschieden wirken lässt",
    [
      {
        head: "1. Achsenstart bei 0 vs. Schnitt",
        body: "Volle Skala zeigt Stabilität\nAbgeschnittene Y-Achse\nstreckt kleinste Ausschläge",
        colour: P.red,
        detail:
          "Beginnt die Größenachse knapp unter dem kleinsten Messwert, wirkt ein leichter Rückgang optisch wie ein steiler Absturz.",
      },
      {
        head: "2. Zeitfenster gezielt wählen",
        body: "30-Jahres-Trend vs.\nkurze 3-Jahres-Auswahl\nab günstigem Tiefpunkt",
        colour: P.amber,
        detail:
          "Je nach gewähltem Startjahr lässt sich aus derselben langen Datenreihe wahlweise ein Anstieg oder ein Rückgang erzählen.",
      },
      {
        head: "3. Absolut vs. relativ",
        body: "Gesamtzahl der Geburten\nvs. Kinder je Frau\noder Anteil je 1 000 Ew.",
        colour: P.blue,
        detail:
          "Ohne Bezugsgröße täuschen absolute Zahlen oft über die tatsächliche Entwicklung von Geburtenverhalten oder Abwanderung hinweg.",
      },
      {
        head: "4. Darstellungsintention",
        body: "Quelle & Zeitraum prüfen\nAlarmismus vs. Verharmlosung\nEigenes Urteil bilden",
        colour: P.teal,
        detail:
          "Wer Quelle, Maßstab und Bezugsgröße prüft, erkennt sofort, ob informiert oder einseitig zugespitzt werden soll.",
      },
    ],
    active,
  );
}

export function demografieUrsachenNetz(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Ursachen des demografischen Wandels und staatliche Grenzen",
    [
      {
        head: "Niedrige Geburtenrate",
        body: "Längere Ausbildung\nVereinbarkeit Beruf/Familie\nNur indirekt förderbar",
        colour: P.teal,
        detail:
          "Staatliche Vorgaben zur Kinderzahl verbietet Art. 6 GG; Politik kann nur über Betreuung, Wohnraum und Entlastung Rahmen setzen.",
      },
      {
        head: "Steigende Lebenserwartung",
        body: "Medizin & Hygiene\nBessere Arbeitsbedingungen\nLängere Rentenbezugszeit",
        colour: P.green,
        detail:
          "Höhere Lebenszeiten sind ein großer zivilisatorischer Erfolg, verlängern aber die Finanzierungsdauer von Rente und Pflege.",
      },
      {
        head: "Migration & Wanderung",
        body: "Jüngerer Altersdurchschnitt\nArbeitsmarkt- & Fachkräfte\nRecht & Integration nötig",
        colour: P.blue,
        detail:
          "Zuwanderung dämpft Alterung teilweise, hängt aber von Anerkennung, Qualifikation, Wohnraum und rechtlichen Regeln ab.",
      },
      {
        head: "Grenzen staatlicher Lenkung",
        body: "Freiheitsschutz (Art. 2 & 6 GG)\nKeine Zwangsvorgaben\nLangfristige Zeithorizonte",
        colour: P.amber,
        detail:
          "Demografische Trends wirken über Jahrzehnte und lassen sich in freien Gesellschaften nicht kurzfristig per Gesetz umkehren.",
      },
    ],
    active,
  );
}

export function lebensbereicheWandel(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Auswirkungen des demografischen Wandels auf zentrale Lebensbereiche",
    [
      {
        head: "Generationenvertrag",
        body: "Umlageverfahren Rente\nWeniger Beitragszahler\nBeitrags- vs. Rentenhöhe",
        colour: P.teal,
        detail:
          "Steigt der Altenquotient, müssen Rentenniveau, Beitragssatz, Renteneintrittsalter und Steuerzuschüsse neu ausbalanciert werden.",
      },
      {
        head: "Wohnungsmarkt",
        body: "Enge Ballungsräume\nHohe Mieten für Junge\nRemanenzeffekt auf Land",
        colour: P.amber,
        detail:
          "Wachsende Zuzugsregionen kämpfen mit Wohnungsmangel, während andernorts große Häuser von Alleinlebenden genutzt oder leer stehen.",
      },
      {
        head: "ÖPNV & Mobilität",
        body: "Ausgedünnte Buslinien\nKosten pro Fahrgast hoch\nTeilhabe ohne Pkw sichern",
        colour: P.blue,
        detail:
          "Ohne angepasste Angebote wie Rufbusse droht Jugendlichen und älteren Menschen ohne Auto in dünn besiedelten Kreisen Isolation.",
      },
      {
        head: "Bildung & Pflege",
        body: "Ungleiche Schülerzahlen\nFachkräftemangel akut\nSteigender Pflegebedarf",
        colour: P.red,
        detail:
          "Regionale Schwankungen verlangen flexible Schulplanung sowie Investitionen in Ausbildung und Arbeitsbedingungen in der Pflege.",
      },
    ],
    active,
  );
}

export function solidaritaetStabilitaet(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Solidarität und staatliche Daseinsvorsorge für Zusammenhalt",
    [
      {
        head: "Spaltungsrisiken ohne Ausgleich",
        colour: P.red,
        points: [
          "Abwanderungsregionen verlieren Arzt & Bus",
          "Generationen streiten über Haushaltslast",
          "Vertrauen in Demokratie sinkt vor Ort",
          "Rückzug aus Ehrenamt & Vereinen",
        ],
        detail:
          "Wo Gleichwertigkeit der Lebensverhältnisse verloren geht, wachsen Gefühl des Abgehängtseins und gesellschaftliche Konflikte.",
      },
      {
        head: "Staatliche & solidarische Antworten",
        colour: P.green,
        points: [
          "Sozialstaat (Art. 20 I GG) & Daseinsvorsorge",
          "Rufbusse, Telemedizin & Glasfaser",
          "Mehrgenerationenhäuser im Viertel",
          "Förderung von Ehrenamt & Vereinen",
        ],
        detail:
          "Gezielte Daseinsvorsorge und gelebte Solidarität zwischen Alt, Jung, Stadt und Land halten den gesellschaftlichen Zusammenhalt stabil.",
      },
    ],
    active,
  );
}

export function familienpolitikGrenzen(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Familienpolitik zwischen Förderung und Grundrechtsschutz (SWG)",
    [
      {
        head: "Maßnahme (z. B. Elterngeld / Kita)",
        body: "Einkommensersatz (BEEG)\nPartnermonate\nRechtsanspruch Betreuung",
        colour: P.teal,
        detail:
          "Jüngere Reformen erleichtern Vereinbarkeit von Beruf und Familie und stärken partnerschaftliche Sorgearbeit.",
      },
      {
        head: "Wirkung auf den Alltag",
        body: "Weniger Einkommenseinbruch\nMehr Erwerbsbeteiligung\nBegrenzter Geburtenanstieg",
        colour: P.blue,
        detail:
          "Hohe Mieten, Fachkräftemangel in Kitas und persönliche Lebenspläne begrenzen den rein demografischen Effekt.",
      },
      {
        head: "Grenze: Privatleben (Art. 6 GG)",
        body: "Angebot ja, Zwang nein\nSchutz von Ehe & Familie\nFreie Lebensgestaltung",
        colour: P.red,
        detail:
          "Der Staat darf unterstützen und Hindernisse abbauen, niemals aber Kinderzahlen oder Lebensformen vorschreiben.",
      },
    ],
    active,
  );
}

export function wertewandelTheorienBild(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Wertewandeltheorien: Ronald Inglehart und Helmut Klages (SWG)",
    [
      {
        head: "Ronald Inglehart (Postmaterialismus)",
        colour: P.teal,
        points: [
          "Materialismus: Sicherheit & Wohlstand",
          "Postmaterialismus: Mitsprache & Ökologie",
          "Mangelhypothese: Knappes zählt hoch",
          "Sozialisationshypothese: Jugend prägt",
        ],
        detail:
          "Inglehart erklärt die Verlagerung zu postmaterialistischen Werten durch wachsenden Wohlstand in der Jugendphase – bei Krisen kehren Sicherheitswerte zurück.",
      },
      {
        head: "Helmut Klages (Wertesynthese)",
        colour: P.blue,
        points: [
          "Pflicht-/Akzeptanzwerte: Treue & Disziplin",
          "Selbstentfaltung: Autonomie & Teilhabe",
          "Kein bloßer Werteverfall, sondern Wandel",
          "Wertesynthese verbindet beide Pole",
        ],
        detail:
          "Klages betont das Nebeneinander: Menschen können Zuverlässigkeit und Leistung mit Selbstbestimmung verknüpfen.",
      },
    ],
    active,
  );
}

export function individualisierungLebenswege(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Wechselwirkung von soziokulturellem Wandel und Wertewandel (SWG)",
    [
      {
        head: "Enttraditionalisierung",
        body: "Milieu- & Rollenbindungen\nverlieren starre Vorgabe\nMehr eigene Entscheidungen",
        colour: P.amber,
        detail:
          "Herkunft, Konfession oder traditionelle Geschlechterrollen geben Lebensläufe heute deutlich seltener fest vor.",
      },
      {
        head: "Individualisierung",
        body: "Freiheit bei Beruf & Ort\nPluralisierte Lebensformen\nSelbstverantwortung steigt",
        colour: P.teal,
        detail:
          "Mehr Wahlmöglichkeiten bedeuten große Chancen, aber auch persönlichen Druck bei Ausbildung, Karriere und Familie.",
      },
      {
        head: "Eigene Lebensgestaltung",
        body: "Work-Life & Projektengagement\nFreiheit mit Solidarität\nbewusst verbinden",
        colour: P.green,
        detail:
          "Wer seinen Weg frei gestaltet, braucht Orientierung, Verlässlichkeit und freiwillige Verantwortung für andere.",
      },
    ],
    active,
  );
}

export function medienWandelKohorten(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wandel der Medienlandschaft über Generationen hinweg",
    [
      {
        head: "Print & öffentlich-rechtlich",
        body: "Tageszeitung & Radio\nAbendnachrichten als Takt\nRedaktionelle Vorauswahl",
        colour: P.slate,
        detail:
          "Ältere Kohorten nutzen häufiger feste Sendungen und Abonnements mit klarem redaktionellem Gesamtpaket.",
      },
      {
        head: "Privatfernsehen & Streaming",
        body: "Duales System ab 1984\nMarktdruck & Reichweite\nAbrufbare Mediatheken",
        colour: P.amber,
        detail:
          "Kommerzielle Anbieter und Streaming vergrößerten das Unterhaltungsangebot und verstärkten Wettbewerb um Aufmerksamkeit.",
      },
      {
        head: "Social Media & Feeds",
        body: "Algorithmen & Kurzclips\nBeiläufige Information\nHohes Tempo, viele Quellen",
        colour: P.teal,
        detail:
          "Jüngere Altersgruppen begegnen politischen Themen oft im Algorithmus-Feed – was bewusste Quellenprüfung verlangt.",
      },
      {
        head: "Printkrise & Bürgerjournalismus",
        body: "Weniger Zeitungsabos\nDirektberichte per Handy\nQualitätssicherung nötig",
        colour: P.red,
        detail:
          "Wo Lokalzeitungen schrumpfen, schließen Initiativen manchmal Lücken – ersetzen aber selten dauerhafte professionelle Recherche.",
      },
    ],
    active,
  );
}

export function vierteGewaltSpannung(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Kontrollfunktion (Art. 5 GG)",
      detail:
        "Investigativer Journalismus deckt Missstände in Politik, Verwaltung und Wirtschaft auf und informiert die Wählerschaft.",
    },
    {
      label: "Freiwillige Selbstkontrolle",
      detail:
        "Der Deutsche Presserat wacht über den Pressekodex (Wahrhaftigkeit, Sorgfalt, Trennung von Werbung) – ohne staatliche Zensur.",
    },
    {
      label: "Grenzen & Abhängigkeiten",
      detail:
        "Medien sind nicht gewählt (keine Staatsgewalt) und stehen unter Druck von Werbekunden, Klicks, Eigentümern oder Gremien.",
    },
  ];
  const body = `
    ${expGroup(
      0,
      active,
      "Kontrollfunktion",
      `${panel(18, 22, 186, 152)}
       ${label(111, 48, "1. Kontrollauftrag", "lbl small strong")}
       ${labels(111, 80, "Art. 5 Abs. 1 GG\nZensurverbot\nInvestigative Recherche", "lbl tiny", "middle", 18)}
       ${label(111, 154, "Transparenz für Wähler", "lbl tiny muted")}`,
    )}
    ${arrow(208, 98, 224, 98)}
    ${expGroup(
      1,
      active,
      "Presserat",
      `${panel(228, 22, 186, 152)}
       ${label(321, 48, "2. Pressekodex", "lbl small strong")}
       ${labels(321, 80, "Deutscher Presserat\nPressekodex-Prüfung\nÖffentliche Rügen", "lbl tiny", "middle", 18)}
       ${label(321, 154, "Staatsferne Ethik", "lbl tiny muted")}`,
    )}
    ${arrow(418, 98, 434, 98)}
    ${expGroup(
      2,
      active,
      "Abhängigkeiten",
      `${panel(438, 22, 186, 152)}
       ${label(531, 48, "3. Kritikpunkte", "lbl small strong")}
       ${labels(531, 80, "Keine Wahllegitimation\nWerbe- & Klickdruck\nEigentümerinteressen", "lbl tiny", "middle", 18)}
       ${label(531, 154, "Pluralismus als Schutz", "lbl tiny muted")}`,
    )}`;
  return {
    svg: svg(640, 196, "Medien als Vierte Gewalt zwischen Kontrolle und Kritik", body),
    parts,
  };
}

export function politikInszenierungBuehne(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Mediale Politikvermittlung: Verständlichkeit vs. Inszenierung",
    [
      {
        head: "Chancen der Vermittlung",
        colour: P.green,
        points: [
          "Alltagsnahe Zuspitzung weckt Interesse",
          "Breite Pluralität von Positionen sichtbar",
          "Direkte Ansprache durch Abgeordnete",
          "Leichterer Einstieg in komplexe Debatten",
        ],
        detail:
          "Klare, anschauliche Formate senken Hürden und ermöglichen es vielen Bürgerinnen und Bürgern, Positionen zu vergleichen.",
      },
      {
        head: "Gefahren von Infotainment & Show",
        colour: P.red,
        points: [
          "Personalisierung verdrängt Sachprogramme",
          "Schlagworte kürzen Zielkonflikte weg",
          "Inszenierte Einblicke ins Privatleben",
          "Kompromisse wirken wie Schwäche",
        ],
        detail:
          "Wenn Auftritt, Emotion und Privatstorys das Gesetzgebungsvorhaben überdecken, erschwert das eine sachliche Wahlprüfung.",
      },
    ],
    active,
  );
}

export function diskursEinflussMatrix(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Einflussnahme auf den politischen Diskurs in digitalisierten Gesellschaften",
    [
      {
        head: "Wahl-O-Mat & Befragungen",
        body: "Transparente Thesen\nProgrammvergleich\nNiedrigschwellige Teilhabe",
        colour: P.green,
        detail:
          "Offen dokumentierte Digitalwerkzeuge erleichtern es Bürgerinnen und Bürgern, Parteien sachlich an ihren Aussagen zu messen.",
      },
      {
        head: "Social Bots",
        body: "Automatisierte Konten\nVorgetäuschte Mehrheit\nVerzerrte Trends",
        colour: P.red,
        detail:
          "Koordinierte Bot-Netze täuschen breite Zustimmung oder Empörung vor und manipulieren Empfehlungsalgorithmen.",
      },
      {
        head: "Gezielte Desinformation",
        body: "Erfundene Zitate & Clips\nEmotionaler Sog\nErosion gemeinsamer Fakten",
        colour: P.amber,
        detail:
          "Absichtliche Falschmeldungen und KI-Fälschungen säen Misstrauen gegenüber Wahlen, Behörden und repräsentativer Demokratie.",
      },
      {
        head: "Hacker-Angriffe & Leaks",
        body: "Diebstahl interner Daten\nGezielte Veröffentlichung\nStörung von Wahlkämpfen",
        colour: P.plum,
        detail:
          "Cyberangriffe auf Parteien oder Parlamente greifen die Sicherheit demokratischer Institutionen unmittelbar an.",
      },
    ],
    active,
  );
}

export function verschwoerungsMerkmale(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wirkmechanismen und Gefahren von Verschwörungsmythen",
    [
      {
        head: "Kein Zufall · geheimer Plan",
        body: "Komplexe Krisen werden\nauf eine dunkle Macht\nmonokausal reduziert",
        colour: P.amber,
        detail:
          "Verschwörungsmythen ersetzen Zufälle, Fehler und Interessenkonflikte durch die Erzählung einer allmächtigen geheimen Steuerung.",
      },
      {
        head: "Immunisierung gegen Kritik",
        body: "Fehlende Belege gelten als\nBeweis der Vertuschung\nKritiker sind „Komplizen“",
        colour: P.red,
        detail:
          "Weil jede Widerlegung als Teil der Verschwörung abgetan wird, ist der Mythos für sachliche Argumente kaum erreichbar.",
      },
      {
        head: "Feindbilder & Sündenböcke",
        body: "Antisemitismus & Rassismus\nHolocaustleugnung (§ 130 StGB)\n„Bevölkerungsaustausch“",
        colour: P.plum,
        detail:
          "Menschenfeindliche Verschwörungserzählungen entmenschlichen Minderheiten und bereiten Diskriminierung sowie Gewalt vor.",
      },
      {
        head: "Angriff auf Verfassung",
        body: "Pandemiemythen\nSog. „Reichsbürger“\nLeugnung des Rechtsstaats",
        colour: P.blue,
        detail:
          "Wo Staat, Medizin oder Gerichte pauschal als unrechtmäßige Verschwörung gelten, schwinden Gesprächsbereitschaft und Rechtsfrieden.",
      },
    ],
    active,
  );
}

export function netzRegulierungWaage(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Schutz gegen Desinformation: Notwendigkeit und Grenzen",
    [
      {
        head: "Warum Regulierung nötig ist",
        colour: P.blue,
        points: [
          "Schutz vor Volksverhetzung (§ 130 StGB)",
          "Persönlichkeitsrecht & Ehre (Art. 5 Abs. 2)",
          "DSA: Meldewege & Werbetransparenz",
          "Schutz vor koordinierter Wahldesinformation",
        ],
        detail:
          "Hasskriminalität, Morddrohungen und verdeckte Manipulation verletzen Rechte anderer und erfordern rechtsstaatliche Regeln.",
      },
      {
        head: "Wo Grenzen liegen",
        colour: P.amber,
        points: [
          "Art. 5 Abs. 1 GG: Keine Vorzensur",
          "Irrtum ist nicht automatisch strafbar",
          "Risiko von Overblocking durch Konzerne",
          "Unabhängige Gerichte statt Wahrheitsamt",
        ],
        detail:
          "Wer Plattformen zu pauschalem Löschen zwingt, gefährdet scharfe Satire und Kritik – deshalb braucht es Einspruchsrechte und Medienbildung.",
      },
    ],
    active,
  );
}

export function medienStaatsformenVergleich(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Medien in verschiedenen Staatsformen im Vergleich (SWG)",
    [
      {
        head: "Demokratischer Verfassungsstaat",
        body: "Art. 5 GG schützt Vielfalt\nKritik an Regierung frei\nStaatsferne Redaktionen",
        colour: P.green,
        detail:
          "Pluralistische Medien sichern freie Information, decken Machtmissbrauch auf und ermöglichen echte Wahlalternativen.",
      },
      {
        head: "Autoritäres System",
        body: "Schein-Vielfalt am Rand\nLizenzentzug & Netzsperren\nDruck auf Kritiker",
        colour: P.amber,
        detail:
          "Kritische Medien werden juristisch oder wirtschaftlich ausgehungert, während staatsnahe Kanäle den Hauptstrom bilden.",
      },
      {
        head: "Totalitäre Diktatur",
        body: "Vollständige Gleichschaltung\nPropagandamonopol\nVerfolgung freier Reporter",
        colour: P.red,
        detail:
          "Alle Medien dienen der verbindlichen Ideologie; abweichende Berichterstattung wird kriminalisiert.",
      },
    ],
    active,
    3,
  );
}

export function digitaleTeilhabeChancen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Chancen digitaler Teilhabe und barrierefreier Zugänge (SWG)",
    [
      {
        head: "Mitgliederbeteiligung",
        body: "Basisabstimmungen online\nAntragsberatung in Parteien\nUnabhängig vom Wohnort",
        colour: P.teal,
        detail:
          "Digitale Werkzeuge beziehen Mitglieder in Parteien, Gewerkschaften und Verbänden direkter ein als einzelne Delegiertentreffen.",
      },
      {
        head: "Barrierefreies Sehen & Lesen",
        body: "Screenreader & Alt-Texte\nHohe Farbkontraste\nAngebote in Leichter Sprache",
        colour: P.blue,
        detail:
          "Klare Strukturierung und Leichte Sprache erschließen Politik für Menschen mit Seh- oder Lesebeeinträchtigung.",
      },
      {
        head: "Barrierefreies Hören",
        body: "Untertitel in Livestreams\nDeutsche Gebärdensprache\nTextprotokolle von Debatten",
        colour: P.green,
        detail:
          "Untertitelte Rats- und Parlamentsdebatten ermöglichen gehörlosen und schwerhörigen Menschen unmittelbare Teilhabe.",
      },
    ],
    active,
    3,
  );
}

export function medienskepsisBedrohung(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Von Medienskepsis zu Gefahren für die Pressefreiheit (SWG)",
    [
      {
        head: "1. Ursachen & Skepsis",
        body: "Fehler unter Zeitdruck\nGefühlte Lebensweltferne\nKampagnen im Netz",
        colour: P.amber,
        detail:
          "Sowohl reale Redaktionsfehler als auch gezielte politische Stimmungsmache schwächen Vertrauen.",
      },
      {
        head: "2. Kampfbegriffe",
        body: "„Lügenpresse“\n„System-Medien“\nPauschale Unterstellung",
        colour: P.red,
        detail:
          "Statt konkrete Fehler zu kritisieren, erklären Schlagworte jede freie Redaktion pauschal zum Feind.",
      },
      {
        head: "3. Gefahr für Art. 5 GG",
        body: "Angriffe auf Reporter\nSelbstzensur vor Ort\nVerlust gemeinsamer Fakten",
        colour: P.plum,
        detail:
          "Schwindende Sicherheit und Vertrauen bedrohen freie Berichterstattung und den demokratischen Grundkonsens.",
      },
    ],
    active,
  );
}
