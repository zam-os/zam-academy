import {
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  type ExplorerPart,
  label,
  labels,
  P,
  svg,
} from "./draw";
import type { ExplorerFigureOutput } from "./scenes-lb1-2";

export function rechtsstaatSaeulen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Kennzeichen des Rechtsstaats und aktuelle Bewährungsproben",
    [
      {
        head: "Gesetzesbindung & Rechtsweg",
        body: "Art. 20 Abs. 3 GG\nRechtsweggarantie Art. 19 IV\nUnabhängige Gerichte",
        colour: P.blue,
        detail:
          "Jede Behörde und Polizei handelt nur auf gesetzlicher Grundlage; jeder belastende Akt ist gerichtlich überprüfbar.",
      },
      {
        head: "Unschuldsvermutung & Schutz",
        body: "Unschuldig bis Urteil\nVerhältnismäßigkeit\nMinderheitenschutz",
        colour: P.teal,
        detail:
          "Niemand darf ohne Beweis vorverurteilt werden; Grundrechte schützen Minderheiten vor staatlicher Übermacht.",
      },
      {
        head: "Freiheit vs. Sicherheit",
        body: "Terrorabwehr vs. Datenschutz\nPre-Crime ohne Tatverdacht\nGrenzen der Vorfeldüberwachung",
        colour: P.amber,
        detail:
          "Vorbeugende Sicherheitsmaßnahmen dürfen nicht dazu führen, dass jeder Bürger pauschal unter Generalverdacht gerät.",
      },
      {
        head: "Algorithmen & KI-Haftung",
        body: "Prognosesoftware vor Gericht\nVerzerrte Trainingsdaten?\nJuristische Verantwortung",
        colour: P.red,
        detail:
          "Rechtsstaatlichkeit verlangt erklärbare Entscheidungen und klare menschliche Verantwortung statt geheimer „Black-Box“-Urteile.",
      },
    ],
    active,
  );
}

export function extremismusAbgrenzung(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Herausforderungen für die FDGO und demokratische Antworten",
    [
      {
        head: "Extremismus",
        body: "Ablehnung der FDGO\nRechts, Links, Islamismus\nGegen Gleichheit & Gewaltmonopol",
        colour: P.red,
        detail:
          "Extremistische Strömungen bekämpfen den Kern der freiheitlichen demokratischen Grundordnung, oft niedrigschwellig über soziale Medien.",
      },
      {
        head: "Fundamentalismus",
        body: "Absolutheitsanspruch\nDogma über Staatsrecht\nKeine Kompromisse",
        colour: P.amber,
        detail:
          "Fundamentalismus erkennt keine gleichberechtigte Meinungsvielfalt an und stellt absolute Glaubens- oder Ideologiesätze über Verfassung und Gesetz.",
      },
      {
        head: "Terrorismus",
        body: "Gezielte Gewalt gegen Menschen\nVerbreitung von Schrecken\nErpressung von Politik",
        colour: P.plum,
        detail:
          "Terroristische Taten nutzen Gewalt und Angst, um Demokratie zu destabilisieren und Einschüchterung zu erzeugen.",
      },
      {
        head: "Staatliche & zivile Abwehr",
        body: "Antiterrorgesetze (verhältnismäßig)\nAntisemitismusbeauftragte\nPolitische Bildung & Zivilcourage",
        colour: P.green,
        detail:
          "Sicherheitspolitik wirkt erst dauerhaft zusammen mit Prävention, Aussteigerhilfen und starker demokratischer Zivilgesellschaft.",
      },
    ],
    active,
  );
}

export function wehrhafteDemokratieSchild(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Kern: Art. 1, 20 & 79 Abs. 3 GG",
      detail:
        "Die Ewigkeitsklausel entzieht Menschenwürde, Demokratie-, Rechts-, Sozial- und Bundesstaatsprinzip jeder Verfassungsänderung.",
    },
    {
      label: "Art. 9 Abs. 2 & Art. 21 GG",
      detail:
        "Verfassungsfeindliche Vereine verbietet der Innenminister (Art. 9 Abs. 2); Parteiverbot und Finanzierungsausschluss (Art. 21 Abs. 2–3) prüft allein das BVerfG.",
    },
    {
      label: "Art. 18 & Art. 20 Abs. 4 GG",
      detail:
        "Art. 18 GG erlaubt dem BVerfG die Grundrechtsverwirkung bei Einzelnen; Art. 20 Abs. 4 GG gewährt das Widerstandsrecht als letztes Notrecht.",
    },
  ];

  const body = `
    ${expGroup(
      0,
      active,
      "Verfassungskern",
      `<rect x="18" y="18" width="210" height="176" rx="14" class="exp-frame panel-bg"/>
       <rect x="34" y="34" width="178" height="32" rx="8" fill="${P.blue}"/>
       ${label(123, 55, "1. Wertgebundener Kern", "lbl tiny on-dark strong")}
       ${labels(123, 92, "Art. 1 GG · Menschenwürde\nArt. 20 GG · Staatsprinzipien\nArt. 79 Abs. 3 · Ewigkeitsklausel", "lbl tiny", "middle", 20)}
       ${label(123, 174, "Unveränderlich (Lehre 1949)", "lbl tiny muted")}`,
    )}
    ${expGroup(
      1,
      active,
      "Organisationsverbote",
      `<rect x="242" y="18" width="186" height="176" rx="14" class="exp-frame panel-bg"/>
       <rect x="256" y="34" width="158" height="32" rx="8" fill="${P.red}"/>
       ${label(335, 55, "2. Vereine & Parteien", "lbl tiny on-dark strong")}
       ${labels(335, 92, "Art. 9 II: Vereinigungsverbot\nArt. 21 II: Parteiverbot (BVerfG)\nArt. 21 III: Finanzierung stoppen", "lbl tiny", "middle", 20)}
       ${label(335, 174, "Schutz der Demokratie-Struktur", "lbl tiny muted")}`,
    )}
    ${expGroup(
      2,
      active,
      "Einzelabwehr & Notrecht",
      `<rect x="442" y="18" width="180" height="176" rx="14" class="exp-frame panel-bg"/>
       <rect x="456" y="34" width="152" height="32" rx="8" fill="${P.amber}"/>
       ${label(532, 55, "3. Einzelne & Notrecht", "lbl tiny on-dark strong")}
       ${labels(532, 92, "Art. 18 GG: Grundrechts-\nverwirkung (BVerfG)\nArt. 20 IV: Widerstandsrecht", "lbl tiny", "middle", 20)}
       ${label(532, 174, "Äußerstes Sicherungsnetz", "lbl tiny muted")}`,
    )}`;

  return {
    svg: svg(640, 212, "Schutzschild der wehrhaften Demokratie im Grundgesetz", body),
    parts,
  };
}

export function gegenAusgrenzungEbenen(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Strategien gegen Rassismus, Antisemitismus und Sexismus",
    [
      {
        head: "1. Verfassung & Gesetz",
        body: "Art. 3 GG Gleichheit\nAGG Diskriminierungsschutz\nStrafrecht & Hassrede-Verfolgung",
        colour: P.blue,
        detail:
          "Grundrechte, AGG und Strafgesetze ziehen verbindliche rechtliche Grenzen in Behörden, Betrieben und im Netz.",
      },
      {
        head: "2. Institutionen & Zivilgesellschaft",
        body: "Antisemitismusbeauftragte\nBeratungs- & Meldestellen\nBündnisse & Schulprojekte",
        colour: P.teal,
        detail:
          "Staatliche Ansprechstellen und geförderte Initiativen dokumentieren Vorfälle und stärken präventive Bildung.",
      },
      {
        head: "3. Persönliche Zivilcourage",
        body: "Klar widersprechen\nBetroffene unterstützen\nVerbündete suchen & melden",
        colour: P.green,
        detail:
          "Im Schulalltag, Verein und Chat entscheidet sichtbare Solidarität darüber, ob Ausgrenzung hingenommen oder gestoppt wird.",
      },
    ],
    active,
  );
}

export function populismusLogik(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Funktionsweisen von Populismus und Gefahren für die Demokratie",
    [
      {
        head: "Volk gegen Elite",
        body: "Moralische Zweiteilung:\n„reines Volk“ vs.\n„abgehobene Elite“",
        colour: P.amber,
        detail:
          "Komplexe Interessenkonflikte werden auf einen moralischen Kampf zwischen „denen da unten“ und „denen da oben“ verkürzt.",
      },
      {
        head: "Anti-Pluralismus",
        body: "Alleinvertretungsanspruch\nGegner als „Volksfeinde“\nAbwertung von Minderheiten",
        colour: P.red,
        detail:
          "Populismus bestreitet, dass vielfältige Gruppen gleichberechtigt verschiedene Vorstellungen vom Gemeinwohl vertreten dürfen.",
      },
      {
        head: "Social-Media-Strategie",
        body: "Emotionale Kurzclips\nKalkulierte Tabubrüche\nEmpörung bringt Reichweite",
        colour: P.plum,
        detail:
          "Algorithmen belohnen zugespitzte Wut und Feindbilder mit hoher Sichtbarkeit unter Umgehung ruhiger Sachprüfung.",
      },
      {
        head: "Druck auf Institutionen",
        body: "Justiz & Presse im Visier\nKompromiss als „Verrat“\nErosion demokratischer Regeln",
        colour: P.blue,
        detail:
          "In Regierungsverantwortung greifen populistische Kräfte in Europa häufig unabhängige Gerichte, Sender und Wahlregeln an.",
      },
    ],
    active,
  );
}

export function rechtFreiheitBalance(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Die doppelte Funktion von Recht im demokratischen Staat (SWG)",
    [
      {
        head: "Schranke gegen Willkür",
        colour: P.amber,
        points: [
          "Begrenzt rücksichtsloses Verhalten",
          "Verbote bei Gefahr für andere",
          "Art. 2 Abs. 1 GG: Rechte anderer",
          "Verbindliche Verkehrs- & Netzregeln",
        ],
        detail:
          "Ohne Schranken für jeden Einzelnen setzt sich im Alltag die Übermacht des Stärkeren durch.",
      },
      {
        head: "Schutz- & Ordnungsfunktion",
        colour: P.green,
        points: [
          "Sichert Leben, Gesundheit, Ehre",
          "Macht Verträge verlässlich",
          "Schützt Schwächere vor Übergriffen",
          "Ermöglicht gleiche Freiheit aller",
        ],
        detail:
          "Recht schafft den verlässlichen Raum, in dem alle ihre Freiheit ohne Angst entfalten können.",
      },
    ],
    active,
  );
}

export function verbotAnreizSpektrum(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Verhaltenssteuerung zwischen Verbot und Anreiz am Klimaschutz (SWG)",
    [
      {
        head: "Verbot & Grenzwert",
        body: "Klare rote Linie für alle\nSchnell wirksam bei Gefahr\nHoher Eingriff in Freiheit",
        colour: P.red,
        detail:
          "Ordnungsrechtliche Verbote sichern verbindliche Mindeststandards, erfordern aber Kontrollen und engen Spielräume ein.",
      },
      {
        head: "Anreiz & Bepreisung",
        body: "CO₂-Preis & Förderprämie\nWahlfreiheit & Innovation\nSozialen Ausgleich beachten",
        colour: P.teal,
        detail:
          "Ökonomische Anreize lassen Spielraum für verschiedene Lebenslagen, wirken aber langsamer und müssen sozial abgefedert werden.",
      },
      {
        head: "Eigenverantwortung & Info",
        body: "Energielabel & Beratung\nFreiwilliges Engagement\nAkzeptanz durch Einsicht",
        colour: P.green,
        detail:
          "Kluge Rahmenregeln setzen auf mitdenkende Bürgerinnen und Bürger statt lückenlose Detailkontrolle.",
      },
    ],
    active,
    3,
  );
}

export function spaltungVsKompromiss(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Polarisierte Spaltung versus demokratische Kompromisskultur (SWG)",
    [
      {
        head: "Polarisierung & Spaltung",
        colour: P.red,
        points: [
          "Lager moralisieren statt zu prüfen",
          "Maximalforderungen ohne Spielraum",
          "Gesprächsabbruch in Krisen (Migration)",
          "Handlungsblockade schwächt Vertrauen",
        ],
        detail:
          "Wo Andersdenkende zu moralischen Feinden erklärt werden, verliert die Demokratie ihre Fähigkeit zur gemeinsamen Problemlösung.",
      },
      {
        head: "Lösungsorientierung & Kompromiss",
        colour: P.green,
        points: [
          "Menschenwürde bleibt unverhandelbar",
          "Sorgen aller Gruppen ernst nehmen",
          "Geteilte Faktenbasis vor Maßnahmen",
          "Tragfähiger Ausgleich sichert Stabilität",
        ],
        detail:
          "Kompromisse führen berechtigte Anliegen zusammen und halten eine vielfältige Gesellschaft stabil und arbeitsfähig.",
      },
    ],
    active,
  );
}

export function argumentationsSchritte(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Vier Schritte gegen pauschale „Stammtischparolen“ (SWG)",
    [
      {
        head: "1. Klar widersprechen",
        body: "Ruhig Position beziehen\nGrenze bei Abwertung\nSchweigen durchbrechen",
        colour: P.red,
        detail:
          "Bereits ein kurzer, ruhiger Widerspruch verhindert, dass Anwesende eine Parole für allgemein akzeptiert halten.",
      },
      {
        head: "2. Gezielt nachfragen",
        body: "„Wen genau meinst du?“\n„Woher stammt die Zahl?“\nPauschalisierung auflösen",
        colour: P.amber,
        detail:
          "Rückfragen entlarven fehlende Belege, ohne dass du selbst sofort in Rechtfertigungsdruck gerätst.",
      },
      {
        head: "3. Beleg & Wert setzen",
        body: "Fakten & Gegenbeispiel\nGrundrecht oder Fairness\nklar verständlich nennen",
        colour: P.blue,
        detail:
          "Konkrete Gegenbeispiele und demokratische Grundwerte geben Zuhörerinnen und Zuhörern Orientierung.",
      },
      {
        head: "4. Lösung & Publikum",
        body: "Kompromissfähig bleiben\nStille Zuhörer ansprechen\nGespräch konstruktiv öffnen",
        colour: P.green,
        detail:
          "Ziel des Trainings ist vor allem, unsichere Dritte in der Runde zu ermutigen und echte Sachlösungen einzufordern.",
      },
    ],
    active,
  );
}

export function foederaleEbenenBayern(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Aufgaben und Mitwirkung im föderalen Aufbau (Kommune · Bayern · Bund)",
    [
      {
        head: "Kommune vor Ort",
        body: "Art. 28 II GG · Art. 11 BV\nRadwege, Schule (Bau), Treffs\nBürgerantrag & Ratssitzung",
        colour: P.green,
        detail:
          "In Gemeinde, Stadt und Landkreis greifen Menschen unmittelbar in alltägliche Infrastruktur und Daseinsvorsorge ein.",
      },
      {
        head: "Freistaat Bayern",
        body: "Art. 30 & Art. 70 GG\nSchule, Polizei, Landesplanung\nLandtagswahl & Petition",
        colour: P.blue,
        detail:
          "Bayerischer Landtag und Staatsregierung prägen Bildung, innere Sicherheit und landesweite Umwelt- sowie Integrationsprogramme.",
      },
      {
        head: "Bund & Bundesrat",
        body: "Einheitliche Bundesgesetze\nLänderwirken im Bundesrat\nAsyl-, Straf- & Zivilrecht",
        colour: P.teal,
        detail:
          "Bundestag und Bundesrat regeln einheitliche Bundesaufgaben – die Länder bringen dort ihre Perspektive ein.",
      },
      {
        head: "Interesse vs. Gemeinwohl",
        body: "Subsidiaritätsprinzip\nLegitime Einzelwünsche\nAusgleich im Repräsentativsystem",
        colour: P.amber,
        detail:
          "Gewählte Mandatsträger prüfen Einzelinteressen stets am Wohl und den Finanzen der gesamten Gemeinde oder des Landes.",
      },
    ],
    active,
  );
}

export function direkteDemokratieBayern(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Direkte Demokratie in Bayern: Gemeindeebene vs. Landesebene",
    [
      {
        head: "Kommunal: Bürgerentscheid (Art. 18a BayGO)",
        colour: P.green,
        points: [
          "Thema: eigener Wirkungskreis (z. B. Bad)",
          "Begehren: 10 % (≤ 10 Tsd.) bis 3 % (> 500 Tsd.)",
          "Entscheid: Mehrheit + Quorum 20 % / 15 % / 10 %",
          "Wirkung: bindet Rat mindestens 1 Jahr",
        ],
        detail:
          "Die gestaffelten Quoren der bayerischen Gemeindeordnung passen Hürden an kleine Dörfer wie an Millionenstädte an.",
      },
      {
        head: "Landesweit: Volksentscheid (Art. 74 f. BV)",
        colour: P.blue,
        points: [
          "Thema: Landesgesetze & Verfassung",
          "Antrag: 25 000 Stimmen + Gesetzentwurf",
          "Volksbegehren: 10 % binnen 14 Tagen",
          "Entscheid: Mehrheit (Verfassung: 25 % Quorum)",
        ],
        detail:
          "Ein ausgearbeiteter Entwurf durchläuft drei Hürden – oder der Landtag übernimmt ihn direkt wie 2019 bei „Rettet die Bienen!“.",
      },
    ],
    active,
  );
}

export function bundesPlebiszitSzenarien(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Plebiszitäre Elemente auf Bundesebene: Recht, Chancen und Leitplanken",
    [
      {
        head: "Aktuelles Grundgesetz",
        body: "Art. 20 II: „Abstimmungen“\nBisher nur Art. 29 (Länder)\nund Art. 146 GG (Verfassung)",
        colour: P.slate,
        detail:
          "Für normale Bundesgesetze existiert bislang kein Bundesvolksentscheid; seine Einführung erfordert eine Zweidrittelmehrheit nach Art. 79 Abs. 2 GG.",
      },
      {
        head: "Chancen bundesweiter Entscheide",
        body: "Mehr Mitsprache zwischen Wahlen\nLösen politischer Blockaden\nVerantwortungsgefühl stärken",
        colour: P.green,
        detail:
          "Befürworter erwarten höhere demokratische Legitimation und lebhafte Sachdebatten über zentrale Zukunftsfragen.",
      },
      {
        head: "Risiken & Bedenken",
        body: "Finanzstarke Kampagnen\nJa/Nein statt Kompromiss\nSpannung zu Bundestag/Bundesrat",
        colour: P.red,
        detail:
          "Skeptiker befürchten vereinfachte Zuspitzung komplexer Gesetze und eine Verdrängung parlamentarischer Ausgleichsarbeit.",
      },
      {
        head: "Szenario mit Leitplanken",
        body: "Tabu: Haushalt & Art. 79 III GG\nDreistufiges Beratungsmodell\nQuoren + Ländermehrheit",
        colour: P.blue,
        detail:
          "Themenausschlüsse, lange parlamentarische Prüfungsfristen und föderale Mehrheitsregeln können Missbrauch deutlich begrenzen.",
      },
    ],
    active,
  );
}

export function foederalVsZentral(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Kriteriengeleiteter Vergleich: Föderalismus versus Zentralismus",
    [
      {
        head: "Föderalistischer Staat (z. B. Deutschland)",
        colour: P.teal,
        points: [
          "Vertikale Gewaltenteilung (Bund & Länder)",
          "Hohe Bürgernähe & kulturelle Vielfalt",
          "Viele Mitwirkungs- & Wahlebenen",
          "Ideenwettbewerb der Landeslösungen",
        ],
        detail:
          "Föderalismus verteilt Macht, schützt Minderheiten vor Ort und erleichtert passgenaue Politik – kostet aber Abstimmungszeit.",
      },
      {
        head: "Zentralistischer Staat (z. B. klass. Einheitsstaat)",
        colour: P.amber,
        points: [
          "Einheitliche Gesetze im ganzen Land",
          "Hohe Geschwindigkeit ohne Länderveto",
          "Klare, gebündelte Zuständigkeit",
          "Risiko großer Machtkonzentration",
        ],
        detail:
          "Zentralistische Ordnungen vermeiden Flickenteppiche, können regionale Eigenarten und lokale Opposition aber leichter übergehen.",
      },
    ],
    active,
  );
}

export function jugendbeteiligungWege(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Bausteine wirksamer kommunaler Jugendbeteiligung (SWG)",
    [
      {
        head: "1. Gewählter Jugendrat",
        body: "Kontinuierliche Vertretung\nRederecht im Stadtrat\nAnträge einbringen",
        colour: P.blue,
        detail:
          "Feste Gremien geben Jugendlichen über Jahre hinweg eine sichtbare Stimme in kommunalen Ausschüssen.",
      },
      {
        head: "2. Offenes Jugendforum",
        body: "Niedrigschwelliger Workshop\nProjektideen vor Ort\nOhne mehrjähriges Amt",
        colour: P.teal,
        detail:
          "Themenworkshops zu Radweg, Schulhof oder Treffpunkt holen viele Jugendliche auch ohne formelles Mandat ab.",
      },
      {
        head: "3. Eigenes Jugendbudget",
        body: "Feste Projektsumme\nSelbstständige Auswahl\nEchte Haushaltserfahrung",
        colour: P.green,
        detail:
          "Wenn Jugendliche eigene Mittel direkt vergeben dürfen, erleben sie unmittelbar Verantwortung und Wirksamkeit.",
      },
      {
        head: "4. Verbindliche Rückmeldung",
        body: "Frist für Ratsprüfung\nBegründung bei Ablehnung\nKeine Alibi-Veranstaltung",
        colour: P.amber,
        detail:
          "Verbindliche Antwortpflichten des Gemeinderats verhindern Frust und zeigen echtes Ernstnehmen junger Perspektiven.",
      },
    ],
    active,
  );
}

export function gemeinderatPraxis(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Kommunale Entscheidungen vor Ort verstehen (SWG)",
    [
      {
        head: "1. Themen & Wirkungskreis",
        body: "Freiwillige Aufgaben (Kultur)\nPflichtaufgaben (Schulbau)\nÜbertragen (Ausweise/Wahl)",
        colour: P.teal,
        detail:
          "Nicht alles im Rathaus ist frei entscheidbar: Pflicht- und übertragene Aufgaben binden Haushalt und Personal.",
      },
      {
        head: "2. Beratung & Haushalt",
        body: "Ausschüsse & Verwaltung\nKnappe Finanzmittel abwägen\nRechtliche Prüfung beachten",
        colour: P.blue,
        detail:
          "Im Vorfeld öffentlicher Sitzungen prüfen Fachämter und Ausschüsse Kosten, Rechtssicherheit und Alternativen.",
      },
      {
        head: "3. Öffentliche Ratssitzung",
        body: "Ehrenamtliche Ratsmitglieder\nStreitgespräch & Beschluss\nBürgernähe direkt erlebbar",
        colour: P.green,
        detail:
          "Beim Besuch vor Ort wird sichtbar, wie Nachbarinnen und Nachbarn im Ehrenamt Kompromisse für das Gemeinwohl finden.",
      },
    ],
    active,
  );
}
