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
import type { ExplorerFigureOutput } from "./scenes-lb1-2";

export function globalisierungDimensionen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Globale wirtschaftliche Verflechtung und ihre weltweiten Auswirkungen",
    [
      {
        head: "Soziale Auswirkungen",
        body: "Neue Jobs & Einkommen vs.\nPrekäre Lieferkettenarbeit\nTechnologietransfer & Bildung",
        colour: P.amber,
        detail:
          "Exportproduktion und Technologietransfer können Armut senken, erzeugen ohne Arbeitsrechte aber Ausbeutung und soziale Ungleichheit.",
      },
      {
        head: "Kulturelle Auswirkungen",
        body: "Digitale Kommunikation\nWandel von Rollenbildern\nVielfalt vs. Vereinheitlichung",
        colour: P.plum,
        detail:
          "Weltweite Medien und Vernetzung beflügeln Gleichberechtigungsdebatten, setzen lokale Traditionen teils aber unter Druck.",
      },
      {
        head: "Ökologische Auswirkungen",
        body: "Klimawandel & Emissionen\nRessourcenverbrauch weltweit\nUngleiche Betroffenheit",
        colour: P.green,
        detail:
          "Globaler Transport und Produktion treffen Regionen des Globalen Südens besonders hart durch Dürren, Stürme und Meeresspiegelanstieg.",
      },
    ],
    active,
    3,
  );
}

export function steuerungsebenenGlobal(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Spannungsfeld politischer Einflussnahme auf globale Folgen",
    [
      {
        head: "Nationalstaatlich",
        body: "Schnelle eigene Gesetze\nDirekt demokratisch gewählt\nAllein bei Klimawandel zu klein",
        colour: P.blue,
        detail:
          "Nationalstaaten setzen unmittelbar verbindliches Recht durch, lösen grenzüberschreitende Fragen wie Erderwärmung aber nicht allein.",
      },
      {
        head: "Bilateral (2 Staaten)",
        body: "Passgenaue Partnerverträge\nSchneller als Weltgipfel\nGefahr von Machtgefällen",
        colour: P.teal,
        detail:
          "Zweiseitige Abkommen (z. B. Energie oder Migration) reagieren flexibel, erreichen jedoch nur begrenzte Reichweite.",
      },
      {
        head: "Multilateral (viele Staaten)",
        body: "Gemeinsame Weltstandards\nStoppt Trittbrettfahrer\nLange Verhandlungskompromisse",
        colour: P.plum,
        detail:
          "Multilaterale Verträge wie das Pariser Klimaabkommen binden viele Staaten gemeinsam, tun sich mit harten Sanktionen aber schwer.",
      },
    ],
    active,
    3,
  );
}

export function unOrganigramm(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Generalversammlung (193 Staaten)",
      detail:
        "Alle 193 Mitgliedstaaten beraten mit je einer Stimme (Art. 9 ff. UN-Charta); Beschlüsse drücken Weltmeinung aus, sind meist aber unverbindlich.",
    },
    {
      label: "UN-Sicherheitsrat (15 · P5-Veto)",
      detail:
        "Fünf ständige Mitglieder mit Vetorecht plus zehn rotierende Mitglieder; einziges Organ für verbindliche Sanktionen und Friedensmandate.",
    },
    {
      label: "Sekretariat, ECOSOC & IGH",
      detail:
        "Generalsekretariat führt laufende Geschäfte, ECOSOC koordiniert Entwicklung & Fachwerke, der IGH in Den Haag entscheidet Rechtsstreite (Treuhandrat ruht).",
    },
  ];
  const body = `
    ${panel(12, 10, 616, 36, "panel-bg")}
    ${label(320, 33, "Charta der Vereinten Nationen (1945) · Weltfrieden, Gewaltverbot, Menschenrechte", "lbl small strong")}
    ${arrow(120, 48, 120, 68)}
    ${arrow(320, 48, 320, 68)}
    ${arrow(520, 48, 520, 68)}
    ${expGroup(
      0,
      active,
      "Generalversammlung",
      `<rect x="14" y="70" width="194" height="128" rx="12" class="exp-frame panel-bg"/>
       <rect x="14" y="70" width="194" height="28" rx="10" fill="${P.teal}"/>
       ${label(111, 89, "Generalversammlung", "lbl tiny on-dark strong")}
       ${labels(111, 118, "193 Mitgliedstaaten\n1 Staat = 1 Stimme\nResolutionen (Empfehlung)\nHaushalt & Wahlen", "lbl tiny", "middle", 17)}`,
    )}
    ${expGroup(
      1,
      active,
      "UN-Sicherheitsrat",
      `<rect x="223" y="70" width="194" height="128" rx="12" class="exp-frame panel-bg"/>
       <rect x="223" y="70" width="194" height="28" rx="10" fill="${P.plum}"/>
       ${label(320, 89, "Sicherheitsrat", "lbl tiny on-dark strong")}
       ${labels(320, 118, "15 Mitglieder (5 P5 + 10)\nVetorecht der P5\nVerbindliche Resolutionen\nSanktionen & Blauhelme", "lbl tiny", "middle", 17)}`,
    )}
    ${expGroup(
      2,
      active,
      "Sekretariat, ECOSOC & IGH",
      `<rect x="432" y="70" width="194" height="128" rx="12" class="exp-frame panel-bg"/>
       <rect x="432" y="70" width="194" height="28" rx="10" fill="${P.blue}"/>
       ${label(529, 89, "ECOSOC · Sekretariat · IGH", "lbl tiny on-dark strong")}
       ${labels(529, 118, "Generalsekretariat\nWirtschafts-/Sozialrat\nIGH (Den Haag)\n(Treuhandrat ruht)", "lbl tiny", "middle", 17)}`,
    )}`;

  return {
    svg: svg(640, 212, "Aufbau und Hauptorgane der Vereinten Nationen", body),
    parts,
  };
}

export function unDreieckPruefung(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Kriterien für UN-Handeln in aktuellen Konflikten",
    [
      {
        head: "1. Legitimation",
        body: "193 Staaten in der Charta\nVölkerrechtlicher Rahmen\nAber ungleiche P5-Rechte",
        colour: P.teal,
        detail:
          "Keine Organisation weltweit verfügt über eine ähnlich breite Mitgliedschaft; dennoch mindert das P5-Privileg die empfundene Fairness.",
      },
      {
        head: "2. Entscheidungsfähigkeit",
        body: "Art. 27 Abs. 3 UN-Charta\nMind. 9 von 15 Stimmen\nP5-Nein = Veto-Blockade",
        colour: P.amber,
        detail:
          "Stimmt eine der fünf Vetomächte mit Nein, bleibt der Sicherheitsrat handlungsunfähig – Enthaltung blockiert dagegen nicht.",
      },
      {
        head: "3. Durchsetzbarkeit",
        body: "Keine eigene UN-Armee\nKapitel VI vs. Kapitel VII\nAbhängig von Mitgliedstaaten",
        colour: P.plum,
        detail:
          "Selbst gültige Resolutionen greifen nur, wenn Staaten Truppen, Gelder und Sanktionskontrollen konsequent beisteuern.",
      },
    ],
    active,
    3,
  );
}

export function identitaetSchichten(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Regional & vor Ort",
      detail:
        "Heimatort, Dialekt, Verein und kurze regionale Wirtschaftskreisläufe (Regionalisierung) geben Überschaubarkeit und Zugehörigkeit.",
    },
    {
      label: "National & europäisch",
      detail:
        "Als Staatsbürgerin/Staatsbürger sowie Europäerin/Europäer genießt man Grundrechte und Demokratie – bei Gefahr übersteigerter Renationalisierung.",
    },
    {
      label: "Global & weltoffen",
      detail:
        "Globales Bewusstsein verbindet lokale Wurzeln (Glokalisierung) mit Verantwortung für Weltklima, Frieden und Menschenrechte.",
    },
  ];
  const body = `
    ${expGroup(
      2,
      active,
      "Global",
      `<ellipse cx="320" cy="120" rx="284" ry="104" class="exp-frame" fill="${P.plum}" fill-opacity="0.12" stroke="${P.plum}" stroke-width="2.2"/>
       ${label(320, 41, "Global · Weltgesellschaft", "lbl small strong")}`,
    )}
    ${expGroup(
      1,
      active,
      "National & Europäisch",
      `<ellipse cx="320" cy="134" rx="204" ry="80" class="exp-frame" fill="${P.blue}" fill-opacity="0.16" stroke="${P.blue}" stroke-width="2.2"/>
       ${label(320, 81, "Staat & Europa", "lbl small strong")}`,
    )}
    ${expGroup(
      0,
      active,
      "Regional",
      `<ellipse cx="320" cy="148" rx="122" ry="52" class="exp-frame" fill="${P.green}" fill-opacity="0.24" stroke="${P.green}" stroke-width="2.4"/>
       ${label(320, 153, "Region & Heimatort", "lbl small strong")}`,
    )}`;
  return {
    svg: svg(640, 240, "Mehrdimensionale Identität zwischen Region, Nation und Welt", body),
    parts,
  };
}

export function globalisierungProKontra(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Globalisierungsdebatte: Chancen und Kritik im Blick auf Frieden & Demokratie",
    [
      {
        head: "Argumente von Befürwortern",
        colour: P.green,
        points: [
          "Handel macht Kriege extrem teuer",
          "Austausch stärkt Wissen & Offenheit",
          "Technologietransfer bekämpft Armut",
          "Multilaterale Foren lösen Konflikte",
        ],
        detail:
          "Befürworter betonen friedensfördernde Interdependenz und wirtschaftlich-technologische Fortschritte durch offene Kooperation.",
      },
      {
        head: "Argumente von Kritikern",
        colour: P.red,
        points: [
          "Rohstoffabhängigkeit macht erpressbar",
          "Handel schützt Diktaturen oft indirekt",
          "Konzernmacht umgeht Parlamente",
          "Verlierer wenden sich von Demokratie ab",
        ],
        detail:
          "Kritiker verlangen verbindliche Sozial-, Steuer- und Umweltregeln sowie weniger strategische Abhängigkeit von Autokratien.",
      },
    ],
    active,
  );
}

export function sdgHilfsorganisationen(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Agenda 2030: 17 SDGs und praktische Arbeit von UN-Hilfswerken (SWG)",
    [
      {
        head: "1. Agenda 2030 (17 SDGs)",
        body: "Einstimmig 2015 beschlossen\nSoziales, Wirtschaft, Ökologie\nFür alle Staaten weltweit",
        colour: P.teal,
        detail:
          "Die 17 Ziele für nachhaltige Entwicklung gelten universell für arme wie reiche Länder – ohne rechtliche Strafgewalt.",
      },
      {
        head: "2. Beispiel UNICEF (Kinder)",
        body: "Impfungen & Trinkwasser\nNotschulen in Krisengebieten\nSchutz vor Kinderarbeit",
        colour: P.blue,
        detail:
          "UN-Hilfswerke wie UNICEF, UNHCR und WFP übersetzen globale Ziele in konkrete Überlebens- und Bildungshilfe.",
      },
      {
        head: "3. Finanzierung & Grenzen",
        body: "Freiwillige Staatenbeiträge\nPrivate Spenden unverzichtbar\nKrisen verzögern Ziel 2030",
        colour: P.amber,
        detail:
          "Ohne verlässliche Mittelzusagen der Mitgliedstaaten bleiben viele Hilfsprogramme chronisch unterfinanziert.",
      },
    ],
    active,
  );
}

export function unReformHuerden(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Reformdebatte um den UN-Sicherheitsrat und Art. 108 UN-Charta (SWG)",
    [
      {
        head: "G4-Erweiterungsmodell",
        body: "Deutschland, Japan,\nIndien, Brasilien + Afrika\nNeue ständige Sitze",
        colour: P.blue,
        detail:
          "Die G4 wollen die heutige Bedeutung von Weltregionen abbilden – stoßen aber auf Widerstand regionaler Rivalen.",
      },
      {
        head: "Uniting for Consensus",
        body: "Keine neuen ständigen Sitze\nMehr längere Wahlsitze\nRotierende Rechenschaft",
        colour: P.teal,
        detail:
          "Gegner neuer Privilegien bevorzugen mehr wiederwählbare nichtständige Sitze für alle Regionen.",
      },
      {
        head: "Vetobegrenzung",
        body: "GV-Debatte nach Veto (Res. 76/262)\nFreiwilliger Verzicht (Vorschlag)\nOhne Charta-Umbau diskutiert",
        colour: P.green,
        detail:
          "Selbstbeschränkungen beim Veto erhöhen politischen Druck auf Blockierer bereits unter geltender UN-Charta.",
      },
      {
        head: "Hürde: Art. 108 UN-Charta",
        body: "2/3 der Generalversammlung\nRatifikation: 2/3 aller Staaten\ninkl. aller 5 P5 (Reform-Veto)",
        colour: P.red,
        detail:
          "Solange jedes einzelne der fünf ständigen Mitglieder zustimmen muss, scheitern tiefgreifende Sitzreformen meist an Eigeninteressen.",
      },
    ],
    active,
  );
}

export function globalGovernanceNetz(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Global Governance: Kooperative Weltordnung ohne Weltregierung (SWG)",
    [
      {
        head: "Staatliche Mehrebenen",
        body: "Kommunen & Regionen\nNationalstaaten & EU\nVereinte Nationen",
        colour: P.blue,
        detail:
          "Aufgaben werden abgestimmt zwischen lokaler Umsetzung, nationalem Recht und internationalen Organisationen gelöst.",
      },
      {
        head: "Zivilgesellschaft & Wissenschaft",
        body: "NGOs als Wächter\nFachgremien (z. B. IPCC)\nFreiwillige Kodizes & Druck",
        colour: P.teal,
        detail:
          "Nichtstaatliche Akteure bringen Fachwissen ein, kontrollieren Vertragsumsetzung und stärken öffentliche Transparenz.",
      },
      {
        head: "Chancen des Konzepts",
        body: "Flexible Sachregeln möglich\nKeine globale Überzentrale\nEinbindung von Betroffenen",
        colour: P.green,
        detail:
          "Global Governance ermöglicht gemeinsame Regeln für Klima, Gesundheit und Verkehr, ohne nationale Demokratien aufzulösen.",
      },
      {
        head: "Hemmnisse in der Praxis",
        body: "Nationale Machtpolitik\nDemokratische Ferne\nUngleiche Verhandlungsmacht",
        colour: P.red,
        detail:
          "Wo Staaten auf Souveränität pochen oder Konzerne zu viel Einfluss gewinnen, verliert Kooperation an Verbindlichkeit.",
      },
    ],
    active,
  );
}

export function regimePraxisVergleich(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Internationale Regime im Vergleich: Montreal-Protokoll vs. Paris (SWG)",
    [
      {
        head: "Montrealer Protokoll (Ozonschutz, 1987)",
        colour: P.green,
        points: [
          "Begrenzte Stoffgruppe (FCKW)",
          "Technische Ersatzstoffe verfügbar",
          "Hilfsfonds für ärmere Länder",
          "Handelssanktionen sichern Treue",
        ],
        detail:
          "Das Montreal-Protokoll gilt als erfolgreichstes Umweltregime: Die Ozonschicht erholt sich messbar.",
      },
      {
        head: "Pariser Klimaabkommen (Klima, 2015)",
        colour: P.amber,
        points: [
          "Betrifft gesamte Energiewirtschaft",
          "Freiwillige nationale Beiträge (NDCs)",
          "Transparenz- & Nachschärfungszyklus",
          "Ohne harte Sanktionen zähe Umsetzung",
        ],
        detail:
          "Wegen tiefer wirtschaftlicher Eingriffe setzt Paris auf schrittweise Selbstverpflichtung und öffentlichen Vergleich statt Strafzölle.",
      },
    ],
    active,
  );
}
