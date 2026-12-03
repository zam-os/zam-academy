/** Interactive explorer diagrams for Lernbereich 3 (Politik und Gesellschaft). */
import { arrow, label, labels, panel, part, svg } from "./draw";

export function wirtschaftssystemeVergleich(): string {
  const body = `
  ${part(
    "ws-marktwirtschaft",
    "Soziale Marktwirtschaft (Bundesrepublik)",
    "Private Unternehmen, Wettbewerb und freie Preisbildung durch Angebot und Nachfrage – ergänzt durch Sozialversicherungen, Arbeitsrecht und Umweltschutz.",
    `${panel(20, 20, 368, 252, "box-blue")}${labels(204, 54, "Soziale Marktwirtschaft (BRD)\n\n• Privateigentum & freier Wettbewerb\n• Preise: Angebot & Nachfrage\n• Sozialstaat fängt Risiken ab\n\n+ Warenvielfalt & Innovation\n− Risiko von Arbeitslosigkeit", "lbl small", "middle", 22)}`,
  )}
  ${part(
    "ws-planwirtschaft",
    "Zentrale Planwirtschaft (DDR)",
    "Verstaatlichte Betriebe (VEB) produzierten nach zentralen Fünfjahresplänen zu staatlich festgesetzten Preisen.",
    `${panel(412, 20, 368, 252, "box-amber")}${labels(596, 54, "Zentrale Planwirtschaft (DDR)\n\n• Volkseigene Betriebe (VEB)\n• Fünfjahrespläne & feste Preise\n• Staatliches Recht auf Arbeit\n\n+ Sichere Grundversorgung\n− Mangelwirtschaft & Verschuldung", "lbl small", "middle", 22)}`,
  )}
  `;
  return svg(
    800,
    292,
    "Vergleich zwischen Sozialer Marktwirtschaft in der Bundesrepublik (Privateigentum, Wettbewerb, Sozialausgleich) und Planwirtschaft in der DDR (VEB, Fünfjahrespläne)",
    body,
  );
}

export function demokratieDiktaturSchema(): string {
  const rows: Array<[string, string, string, string, string]> = [
    [
      "dd-wahlen",
      "Wahlen & Parteien",
      "BRD: Freie, geheime Auswahl zwischen mehreren Parteien und echter Opposition. DDR: SED-Einheitsliste und offenes Abstimmen („Zettelfalten“).",
      "BRD: Geheime Auswahlwahlen · Opposition",
      "DDR: SED-Einheitsliste · Scheinwahlen",
    ],
    [
      "dd-medien",
      "Medien & Meinungsfreiheit",
      "BRD: Unabhängige Presse, freie Kritik an Regierung (Art. 5 GG). DDR: Staatliche Lenkung, Zensur und Kontrolle durch die SED.",
      "BRD: Freie Medien & Meinungsfreiheit",
      "DDR: Zensur & gelenkte Berichterstattung",
    ],
    [
      "dd-rechte",
      "Grundrechte & Kontrolle",
      "BRD: Gewaltenteilung und unabhängige Gerichte schützen vor Staatseingriffen. DDR: Stasi-Überwachung, Einschränkung von Reisen und politischer Kritik.",
      "BRD: Gewaltenteilung & Rechtsstaat",
      "DDR: MfS (Stasi) & Reisebeschränkungen",
    ],
  ];
  const body = rows
    .map(([id, title, info, left, right], i) => {
      const y = 44 + i * 82;
      return part(
        id,
        title,
        info,
        `${panel(20, y, 366, 66, "box-blue")}${label(203, y + 38, left, "lbl small strong")}${panel(414, y, 366, 66, "box-red")}${label(597, y + 38, right, "lbl small strong")}`,
      );
    })
    .join("");
  return svg(
    800,
    302,
    "Gegenüberstellung von parlamentarischer Demokratie in der Bundesrepublik und SED-Diktatur in der DDR bei Wahlen, Medien und Grundrechten",
    `${label(203, 28, "Demokratie (Bundesrepublik)", "lbl strong")}${label(597, 28, "SED-Diktatur (DDR)", "lbl strong")}${body}`,
  );
}

export function terrorismusFormenDiagramm(): string {
  const cards: Array<[string, string, string, string, string, number, number]> = [
    [
      "t-rechts",
      "Rechtsextremistischer Terrorismus",
      "Motiv: Rassismus, Antisemitismus, Ablehnung von Gleichheit und Demokratie (z. B. NSU, Walter Lübcke, Hanau 2020).",
      "box-red",
      "Rechtsextremismus\nRassismus & Hass\nauf Minderheiten",
      20,
      78,
    ],
    [
      "t-links",
      "Linksextremistischer Terrorismus",
      "Motiv: Gewaltsamer Umsturz von Rechtsstaat und kapitalistischer Wirtschaftsordnung (historisch etwa die RAF in den 1970er-Jahren).",
      "box-amber",
      "Linksextremismus\nGewaltsamer System-\numsturz (z. B. RAF)",
    410,
      78,
    ],
    [
      "t-rel",
      "Religiös-fundamentalistischer Terrorismus",
      "Motiv: Extremistische Verzerrung von Religion, Kampf gegen Demokratien und Andersdenkende (z. B. Al-Qaida, IS).",
      "box-purple",
      "Religiöser Extremismus\nDschihadismus gegen\noffene Gesellschaft",
      20,
      188,
    ],
    [
      "t-ethno",
      "Ethno-nationalistischer Terrorismus",
      "Motiv: Erzwungene Abspaltung oder Vorherrschaft einer Volksgruppe mit Gewalt gegen Staat und Zivilisten.",
      "box-blue",
      "Ethno-Nationalismus\nGewaltsame Abspaltung\noder Vorherrschaft",
      410,
      188,
    ],
  ];
  const boxes = cards
    .map(([id, title, info, cls, short, x, y]) =>
      part(
        id,
        title,
        info,
        `${panel(x, y, 370, 92, cls)}${labels(x + 185, y + 32, short, "lbl small strong", "middle", 19)}`,
      ),
    )
    .join("");
  return svg(
    800,
    296,
    "Vier Hauptformen des Terrorismus mit ihren unterschiedlichen politischen, ideologischen oder nationalistischen Motiven",
    `${panel(180, 14, 440, 44, "panel-bg")}${label(400, 41, "Gemeinsames Merkmal: Angst durch Gewalt als politisches Druckmittel", "lbl small strong")}${boxes}`,
  );
}

export function wehrhafteDemokratieSchild(): string {
  const pillars: Array<[string, string, string, string, string]> = [
    [
      "wd-recht",
      "1. Entschlossener Rechtsstaat",
      "Verbot von Terrorgruppen, konsequente Ermittlungen und faire Strafprozesse durch unabhängige Gerichte schützen Freiheit ohne Willkür.",
      "box-blue",
      "Rechtsstaat\nErmittlungen &\nVerbote nach Gesetz",
    ],
    [
      "wd-grundrecht",
      "2. Grundrechte bewahren",
      "Meinungs-, Versammlungs- und Religionsfreiheit gelten weiter – Terroristen dürfen Demokratien nicht zur Aufgabe ihrer Werte zwingen.",
      "box-purple",
      "Grundrechte\nSchutz vor Willkür\n& Überwachung",
    ],
    [
      "wd-zivil",
      "3. Wache Zivilgesellschaft",
      "Solidarität mit Opfern, Einsatz gegen Hass und sachliche Berichterstattung verhindern genau jene Spaltung, die Terror bezweckt.",
      "box-green",
      "Zivilgesellschaft\nSolidarität &\nFaktentreue",
    ],
  ];
  const items = pillars
    .map(([id, title, info, cls, short], i) => {
      const x = 20 + i * 260;
      return part(
        id,
        title,
        info,
        `${panel(x, 66, 240, 168, cls)}${labels(x + 120, 126, short, "lbl small strong", "middle", 22)}`,
      );
    })
    .join("");
  return svg(
    800,
    260,
    "Drei Säulen einer wehrhaften Demokratie gegen Terrorismus: Rechtsstaatliche Verfolgung, Wahrung der Grundrechte und solidarische Zivilgesellschaft",
    `${label(400, 34, "Wie eine wehrhafte Demokratie Sicherheit und Freiheit schützt", "lbl strong")}${items}`,
  );
}

export function unoOrganeSchema(): string {
  const body = `
  ${part(
    "uno-gv",
    "UN-Generalversammlung (193 Staaten)",
    "Alle 193 Mitgliedstaaten haben je eine Stimme, beraten über Weltprobleme und beschließen Empfehlungen (nicht völkerrechtlich erzwingbar).",
    `${panel(20, 20, 244, 134, "box-blue")}${labels(142, 60, "Generalversammlung\n193 Staaten · 1 Stimme je Land\nEmpfehlungen & Debatte", "lbl small strong", "middle", 20)}`,
  )}
  ${part(
    "uno-sr",
    "UN-Sicherheitsrat (5 Veto + 10 auf Zeit)",
    "Kann verbindliche Sanktionen oder Blauhelm-Mandate beschließen – wird aber blockiert, wenn USA, Russland, China, Frankreich oder Großbritannien ein Veto einlegen.",
    `${panel(280, 20, 260, 134, "box-red")}${labels(410, 56, "Sicherheitsrat (15)\n5 ständige Vetomächte\nVerbindliche Resolutionen", "lbl small strong", "middle", 20)}`,
  )}
  ${part(
    "uno-igh",
    "Generalsekretariat & Gerichtshof (IGH)",
    "Vermittlung durch den UN-Generalsekretär sowie friedliche Streitbeilegung vor dem Internationalen Gerichtshof in Den Haag.",
    `${panel(556, 20, 224, 134, "box-purple")}${labels(668, 56, "Generalsekretariat & IGH\nDiplomatie, Verwaltung &\nVölkerrecht", "lbl small strong", "middle", 20)}`,
  )}
  ${part(
    "uno-missionen",
    "Friedenssicherung: Humanitär bis Blauhelme",
    "Das Spektrum reicht von Diplomatie und Nahrungshilfe (UNICEF/WFP) über Wirtschaftssanktionen bis zu bewaffneten Blauhelm-Missionen.",
    `${panel(20, 174, 760, 86, "box-green")}${labels(400, 206, "Instrumente der UNO-Friedenssicherung:\nDiplomatie & Vermittlung  ·  Humanitäre Hilfe  ·  Sanktionen  ·  Blauhelm-Missionen", "lbl small strong", "middle", 22)}`,
  )}
  `;
  return svg(
    800,
    280,
    "Aufbau der Vereinten Nationen (Generalversammlung, Sicherheitsrat mit fünf Vetomächten, Generalsekretariat und IGH) sowie Instrumente zur Friedenssicherung",
    body,
  );
}

export function sicherheitsarchitekturEuropa(): string {
  const orgs: Array<[string, string, string, string, string, number, number]> = [
    [
      "sa-nato",
      "NATO (Kollektive Verteidigung)",
      "Militärisches Bündnis (Art. 5 Beistandspflicht): Schreckt Angriffe auf Mitgliedstaaten ab und sichert die Bündnisgrenzen.",
      "box-blue",
      "NATO\nKollektive Verteidigung\n(Art. 5 Beistandspflicht)",
      20,
      20,
    ],
    [
      "sa-osze",
      "OSZE (57 Staaten · Dialog & Kontrolle)",
      "Fördert Vertrauensbildung, Wahlbeobachtung und Rüstungskontrolle zwischen Europa, Nordamerika und Zentralasien.",
      "box-amber",
      "OSZE\nDialog, Wahlbeobachtung &\nRüstungskontrolle",
      280,
      20,
    ],
    [
      "sa-eu",
      "EU (Zivile & Ausbildungsmissionen)",
      "Entsendet Polizeiberaterinnen, Grenzschutz- und Ausbildungsmissionen sowie humanitäre Katastrophenhilfe.",
      "box-purple",
      "EU-Friedenspolitik\nZivile Missionen &\nWiederaufbau",
      540,
      20,
    ],
  ];
  const top = orgs
    .map(([id, title, info, cls, short, x, y]) =>
      part(
        id,
        title,
        info,
        `${panel(x, y, 240, 114, cls)}${labels(x + 120, y + 40, short, "lbl small strong", "middle", 20)}`,
      ),
    )
    .join("");
  const bottom = part(
    "sa-bundeswehr",
    "Bundeswehr als Parlamentsarmee (GG & Parlamentsbeteiligungsgesetz)",
    "Art. 87a GG regelt den Verteidigungsauftrag, Art. 24 GG die Mitwirkung in Bündnissen; der Parlamentsvorbehalt für bewaffnete Auslandseinsätze folgt aus Verfassungsrechtsprechung und Parlamentsbeteiligungsgesetz. Unbewaffnete Katastrophenhilfe im Inland braucht kein Bundestagsmandat.",
    `${panel(20, 158, 760, 108, "box-green")}${labels(400, 192, "Bundeswehr (deutsche Parlamentsarmee)\nUnbewaffnete Katastrophenhilfe  ·  Bündnisverteidigung & Schutzmandate\nBewaffnete Auslandseinsätze: Völkerrecht + Zustimmung des Deutschen Bundestages", "lbl small strong", "middle", 22)}`,
  );
  return svg(
    800,
    286,
    "Zusammenwirken von NATO, OSZE, EU und der deutschen Bundeswehr als Parlamentsarmee mit Bundestagsvorbehalt",
    `${top}${bottom}`,
  );
}

export function politikzyklusAnalyse(): string {
  const steps: Array<[string, string, string, string, string]> = [
    [
      "pa-fakten",
      "1. Fakten klären",
      "Mindestens zwei seriöse Quellen prüfen: Was ist geschehen, wer entscheidet, welche Kosten oder Gesetze gelten?",
      "box-blue",
      "1. Fakten prüfen\n(Mehrere seriöse\nQuellen)",
    ],
    [
      "pa-perspektive",
      "2. Perspektiven sammeln",
      "Argumente von Befürwortern, Kritikern, Fachverbänden und betroffenen Bürgerinnen fair nebeneinanderstellen.",
      "box-amber",
      "2. Perspektiven\n(Interessen aller\nBeteiligten)",
    ],
    [
      "pa-problem",
      "3. Problemgehalt benennen",
      "Den eigentlichen Zielkonflikt formulieren – welche wichtigen Ziele stehen hier gegeneinander?",
      "box-purple",
      "3. Problemgehalt\n(Zielkonflikt klar\nbenennen)",
    ],
    [
      "pa-loesung",
      "4. Lösungen entwerfen",
      "Realistische Kompromisse entwickeln und ihre voraussichtlichen Folgen, Kosten und Fairness prüfen.",
      "box-green",
      "4. Lösungsansatz\n(Folgen & Fairness\nabwägen)",
    ],
  ];
  const cards = steps
    .map(([id, title, info, cls, short], i) => {
      const x = 16 + i * 194;
      const conn = i < steps.length - 1 ? arrow(x + 178, 128, x + 194, 128, "arrow") : "";
      return (
        part(
          id,
          title,
          info,
          `${panel(x, 44, 176, 168, cls)}${labels(x + 88, 98, short, "lbl small strong", "middle", 20)}`,
        ) + conn
      );
    })
    .join("");
  return svg(
    800,
    240,
    "Vier-Schritte-Methode zur Analyse eines aktuellen politischen Ereignisses: Fakten, Perspektiven, Problemgehalt und Lösungsansatz",
    `${label(400, 26, "Methode (M-Zug): Ein aktuelles politisches Ereignis erschließen", "lbl strong")}${cards}`,
  );
}
