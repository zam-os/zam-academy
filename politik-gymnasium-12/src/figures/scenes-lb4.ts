/**
 * Explorer figures for stage 4: Politische Systeme vergleichen und
 * Demokratie wertschätzen (gA LB 3 · eA LB 4).
 */
import {
  arrow,
  expGroup,
  explorerCards,
  explorerChain,
  explorerCompare,
  explorerLayers,
  explorerSpectrum,
  type ExplorerFigureOutput,
  type ExplorerPart,
  label,
  P,
  svg,
} from "./draw";

export function indexKriterien(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Wie Demokratie-Indizes messen",
    [
      {
        head: "Freedom House",
        body: "Politische Rechte (0–40 Punkte)\nBürgerliche Freiheiten (0–60)\nStatus aus Bewertungen 1–7",
        colour: P.blue,
        detail:
          "Durchschnitt der Bewertungen: 1,0 bis 2,5 frei, 3,0 bis 5,0 teilweise frei, 5,5 bis 7,0 nicht frei.",
      },
      {
        head: "BTI",
        body: "Staatlichkeit, Partizipation,\nRechtsstaat, Institutionen,\nIntegration",
        colour: P.teal,
        detail:
          "Der Transformationsindex unterscheidet Demokratien in Konsolidierung, defekte und stark defekte Demokratien sowie gemäßigte und harte Autokratien.",
      },
      {
        head: "Grenzen",
        body: "Expertenurteile, Gewichtung,\nDatenlage, Durchschnitte\nverdecken Profile",
        colour: P.rust,
        detail:
          "Vergleiche mehrere Indizes und prüfe Methode, Jahr und Herausgeber, bevor du Schlüsse ziehst.",
      },
    ],
    active,
    3,
  );
}

export function herrschaftsDimensionen(active = 0): ExplorerFigureOutput {
  const rows = [
    ["Legitimation", "Volkssouveränität", "Ideologie, Religion, Führer"],
    ["Zugang", "offen: freie Wahlen", "eingeschränkt oder geschlossen"],
    ["Monopol", "legitimierte Institutionen", "Militär, Partei, Clan"],
    ["Struktur", "pluralistisch, gewaltenteilig", "monistisch, konzentriert"],
    ["Anspruch", "begrenzt durch Grundrechte", "begrenzt bis umfassend (total)"],
    ["Weise", "rechtsstaatlich", "repressiv bis terroristisch"],
  ];
  const parts: ExplorerPart[] = rows.map(([dim, dem, dik]) => ({
    label: dim,
    detail: `Herrschafts${dim.toLowerCase()} – Demokratie: ${dem}; Diktatur: ${dik}.`,
  }));
  const body = `
    ${label(150, 26, "Dimension", "lbl small strong")}
    ${label(360, 26, "Demokratie", "lbl small strong")}
    ${label(570, 26, "Diktatur", "lbl small strong")}
    ${rows
      .map(([dim, dem, dik], i) => {
        const y = 40 + i * 44;
        return expGroup(
          i,
          active,
          dim,
          `<rect class="exp-frame panel-bg" x="20" y="${y}" width="660" height="38" rx="10"/>
           <rect x="20" y="${y}" width="8" height="38" rx="4" fill="var(--accent)"/>
           ${label(150, y + 24, `Herrschafts${dim.toLowerCase()}`, "lbl tiny strong")}
           <rect x="262" y="${y + 6}" width="196" height="26" rx="8" fill="${P.green}" opacity="0.18"/>
           ${label(360, y + 24, dem, "lbl tiny")}
           <rect x="472" y="${y + 6}" width="196" height="26" rx="8" fill="${P.red}" opacity="0.18"/>
           ${label(570, y + 24, dik, "lbl tiny")}`,
        );
      })
      .join("")}`;
  return {
    svg: svg(700, 312, "Sechs Dimensionen von Herrschaft nach Wolfgang Merkel", body),
    parts,
  };
}

export function normRealitaet(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Menschenrechte zwischen Verfassungsnorm und Verfassungsrealität",
    [
      {
        head: "Diktatur",
        colour: P.red,
        points: [
          "Norm: Grundrechte stehen in der Verfassung",
          "Realität: Zensur, Haft ohne Verfahren",
          "Partei oder Führer über dem Recht",
          "Kritiker werden verfolgt",
        ],
        detail:
          "Beispiel: Art. 35 der chinesischen Verfassung garantiert Rede- und Pressefreiheit, in der Realität werden Kritiker zensiert und inhaftiert.",
      },
      {
        head: "Demokratie",
        colour: P.green,
        points: [
          "Norm: Grundrechte Art. 1 bis 19 GG",
          "Realität: auch hier Verletzungen",
          "Einklagbar bis zum Verfassungsgericht",
          "Freie Medien und Opposition decken auf",
        ],
        detail:
          "Auch Demokratien verletzen Rechte, haben aber Mechanismen, Fehler aufzudecken und zu korrigieren.",
      },
    ],
    active,
  );
}

export function systemSchaubild(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Deutschland · parlamentarisch",
      detail:
        "Volk → Bundestag → Bundeskanzler (Art. 63 GG) → Regierung. Abwahl durch konstruktives Misstrauensvotum (Art. 67 GG); Regierung und Mehrheit sind verschränkt.",
    },
    {
      label: "USA · präsidentiell",
      detail:
        "Volk wählt Kongress und (über Wahlleute) den Präsidenten getrennt. Keine politische Abwahl, keine Auflösung des Kongresses; checks and balances durch Veto, Senat und Haushaltsrecht.",
    },
  ];
  const col = (i: number, x: number, c: string, top: string, mid: string, low: string, link: string) =>
    expGroup(
      i,
      active,
      parts[i].label,
      `<rect class="exp-frame panel-bg" x="${x}" y="14" width="320" height="300" rx="14"/>
       <rect x="${x}" y="14" width="320" height="30" rx="12" fill="${c}"/>
       ${label(x + 160, 34, parts[i].label, "lbl small on-dark strong")}
       <rect x="${x + 90}" y="62" width="140" height="34" rx="8" fill="var(--line)" opacity="0.6"/>
       ${label(x + 160, 84, top, "lbl tiny strong")}
       <rect x="${x + 70}" y="148" width="180" height="34" rx="8" fill="${c}" opacity="0.25"/>
       ${label(x + 160, 170, mid, "lbl tiny strong")}
       <rect x="${x + 70}" y="234" width="180" height="34" rx="8" fill="${c}" opacity="0.25"/>
       ${label(x + 160, 256, low, "lbl tiny strong")}
       ${label(x + 160, 298, link, "lbl tiny")}`,
    );
  const body = `
    ${col(0, 14, P.blue, "Volk (Wahl)", "Bundestag", "Kanzler und Regierung", "Abwahl durch Misstrauensvotum")}
    ${arrow(174, 98, 174, 144)}
    ${arrow(174, 184, 174, 230)}
    ${col(1, 356, P.rust, "Volk (zwei Wahlen)", "Kongress", "Präsident", "keine politische Abwahl")}
    ${arrow(470, 98, 470, 144)}
    ${arrow(560, 98, 560, 230)}
    <line x1="470" y1="186" x2="470" y2="230" stroke="var(--f-ink)" stroke-width="2" stroke-dasharray="5 4"/>
    ${label(486, 212, "Veto · Bestätigung", "lbl tiny", "start")}`;
  return {
    svg: svg(690, 328, "Legitimationsketten im parlamentarischen und präsidentiellen System", body),
    parts,
  };
}

export function semipraesidentiellFrankreich(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Die doppelte Exekutive Frankreichs",
    [
      {
        head: "Präsident",
        body: "Direkt gewählt (seit 1962)\nernennt Premier, löst\nNationalversammlung auf",
        colour: P.blue,
        detail:
          "Der Präsident hat eine eigene Legitimation durch das Volk und starke Befugnisse, besonders in Außen- und Verteidigungspolitik.",
      },
      {
        head: "Premierminister",
        body: "Führt die Regierung\nbraucht Vertrauen der\nNationalversammlung",
        colour: P.teal,
        detail:
          "Die Regierung kann durch einen Misstrauensantrag gestürzt werden – wie im parlamentarischen System.",
      },
      {
        head: "Kohabitation",
        body: "Präsident und Mehrheit aus\nverschiedenen Lagern\n1986–88, 1993–95, 1997–2002",
        colour: P.amber,
        detail:
          "In der Kohabitation bestimmt der Premier die Innenpolitik, der Präsident behält Einfluss vor allem nach außen.",
      },
    ],
    active,
    3,
  );
}

export function systemwahlWaage(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Parlamentarisch oder präsidentiell für eine junge Demokratie?",
    [
      {
        head: "Präsidentiell",
        colour: P.rust,
        points: [
          "+ direkte Wahl, klare Verantwortlichkeit",
          "+ stabile Regierung für feste Amtszeit",
          "– duale Legitimität, Blockaden (Linz)",
          "– Gewinner bekommt alles",
          "– Gefahr der Machtausdehnung",
        ],
        detail:
          "Juan Linz warnte vor den Gefahren des Präsidentialismus gerade in jungen Demokratien.",
      },
      {
        head: "Parlamentarisch",
        colour: P.blue,
        points: [
          "+ flexibel: Regierung austauschbar",
          "+ Koalitionen binden Gruppen ein",
          "– braucht gefestigte Parteien",
          "– bei Zersplitterung instabil",
          "Sicherungen: Sperrklausel, Gericht",
        ],
        detail:
          "Parlamentarische Systeme integrieren gespaltene Gesellschaften, brauchen aber ein funktionsfähiges Parteiensystem.",
      },
    ],
    active,
  );
}

export function personalisierungWaage(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Personalisierung und Präsidentialisierung",
    [
      {
        head: "Chancen",
        colour: P.green,
        points: [
          "klare Verantwortlichkeiten",
          "Bürgernähe durch bekannte Gesichter",
          "Identifikationspotenzial",
          "erreicht politikferne Menschen",
        ],
        detail:
          "Wer weiß, wer verantwortlich ist, kann gezielt wählen oder abwählen.",
      },
      {
        head: "Gefahren",
        colour: P.red,
        points: [
          "Vereinfachung politischer Inhalte",
          "Personenkult",
          "Machtkonzentration",
          "Parteien und Parlamente verlieren Einfluss",
        ],
        detail:
          "Wenn Kontrolle schwindet, kann Personalisierung in autoritäre Tendenzen umschlagen.",
      },
    ],
    active,
  );
}

export function regimeKontinuum(active = 0): ExplorerFigureOutput {
  return explorerSpectrum(
    "Zwischen Demokratie und Diktatur",
    [
      {
        head: "Liberale Demokratie",
        body: "freie, faire Wahlen\nRechtsstaat, Grundrechte\nfreie Medien",
        colour: P.green,
        detail:
          "Alle Teilregime funktionieren; Machtwechsel durch Wahlen sind jederzeit möglich.",
      },
      {
        head: "Defekte Demokratie",
        body: "Wahlen, aber Defekte:\nexklusiv, illiberal,\ndelegativ, Enklaven",
        colour: P.amber,
        detail:
          "Nach Wolfgang Merkel sind einzelne Teilregime beschädigt, etwa Rechtsstaat oder Kontrolle der Exekutive.",
      },
      {
        head: "Wahlautokratie",
        body: "Wahlen ohne fairen\nWettbewerb, Medien kontrolliert",
        colour: P.rust,
        detail:
          "Die Opposition darf antreten, hat aber kaum Chancen; das EP bezeichnete Ungarn 2022 als hybrides Regime der Wahlautokratie.",
      },
      {
        head: "Geschlossene Autokratie",
        body: "keine echten Wahlen\nRepression",
        colour: P.red,
        detail:
          "Die Macht ist gegen jeden Wettbewerb abgeschirmt; im Extremfall totalitär.",
      },
    ],
    active,
    ["Demokratie", "Diktatur"],
  );
}

export function freiheitsSicherung(active = 0): ExplorerFigureOutput {
  return explorerLayers(
    "Was Freiheit in der Demokratie sichert",
    [
      {
        head: "Demokratische Grundhaltung",
        body: "Wahlniederlagen anerkennen, andere Meinungen aushalten, Institutionen achten",
        colour: P.green,
        detail:
          "Ohne Bürgerinnen und Bürger, die Demokratie tragen, bleiben auch gute Regeln wirkungslos.",
      },
      {
        head: "Einklagbare Grundrechte",
        body: "Rechtsweg und Verfassungsbeschwerde nach Art. 93 GG",
        colour: P.blue,
        detail:
          "Wer sich in Grundrechten verletzt sieht, kann bis zum Bundesverfassungsgericht klagen.",
      },
      {
        head: "Minderheitenschutz & Diskriminierungsverbot",
        body: "Art. 3 GG: auch keine Benachteiligung wegen Behinderung; UN-Behindertenrechtskonvention",
        colour: P.plum,
        detail:
          "Gleiche Rechte gelten auch für die, die nicht zur Mehrheit gehören.",
      },
      {
        head: "Demokratische Problemlösung",
        body: "Beratung, Anhörung, gerichtliche Kontrolle – langsam, aber korrigierbar",
        colour: P.teal,
        detail:
          "Verfahren verhindern, dass jemand unbegrenzte Macht erhält, und machen Fehler korrigierbar.",
      },
    ],
    active,
    "Freiheit",
  );
}

export function projektBausteine(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Bausteine für ein Projekt gegen antidemokratische Einstellungen",
    [
      {
        head: "Gegen Parolen",
        body: "Nachfragen, Fakten, Grenzen\nGefühle ernst nehmen\nBetroffene unterstützen",
        colour: P.blue,
        detail:
          "Argumentationstrainings üben, ruhig und klar auf Stammtischparolen zu reagieren.",
      },
      {
        head: "Antisemitismusprävention",
        body: "Wissen über jüdisches Leben\nGedenkorte, Zeitzeugen\nMythen im Netz entlarven",
        colour: P.plum,
        detail:
          "Begegnung und Wissen wirken gegen Vorurteile und Verschwörungserzählungen.",
      },
      {
        head: "Schule mit Courage",
        body: "70 Prozent unterschreiben\nSelbstverpflichtung\nregelmäßige Projekte",
        colour: P.amber,
        detail:
          "Das Netzwerk „Schule ohne Rassismus – Schule mit Courage“ verbindet Schulen, die sich gegen Diskriminierung engagieren.",
      },
      {
        head: "Integration & Inklusion",
        body: "Patenschaften, barrierefreie\nVeranstaltungen, gemeinsamer\nSport",
        colour: P.green,
        detail:
          "Wer dazugehört, ist weniger anfällig für Ausgrenzung – und grenzt seltener selbst aus.",
      },
    ],
    active,
    2,
  );
}

export function wandelReaktionen(active = 0): ExplorerFigureOutput {
  return explorerChain(
    "Gesellschaftlicher Wandel und politische Reaktionen",
    [
      {
        head: "Frauenrechte",
        body: "Wahlrecht 1918, Art. 3 GG\nQuote 2015, Vorstände 2021",
        colour: P.plum,
        detail:
          "Gleichberechtigung wurde über Jahrzehnte schrittweise in Gesetze übersetzt.",
      },
      {
        head: "LGBTIQ+-Rechte",
        body: "§ 175 gestrichen 1994\nEhe für alle 2017, divers 2018",
        colour: P.blue,
        detail:
          "Über Lebenspartnerschaft (2001) führte der Weg zur Ehe für alle; das Bundesverfassungsgericht stieß die Option „divers“ an.",
      },
      {
        head: "Klimaproteste",
        body: "Fridays for Future 2018/19\nKlimaschutzgesetz 2019",
        colour: P.green,
        detail:
          "Proteste erhöhten den Druck; der Bundestag beschloss erstmals verbindliche Klimaziele.",
      },
      {
        head: "Gericht & Kompromiss",
        body: "Klimabeschluss 2021\nKlimaneutralität bis 2045",
        colour: P.amber,
        detail:
          "Das Bundesverfassungsgericht verlangte Nachbesserungen; über den Weg wird weiter gestritten – Ausdruck pluralistischer Demokratie.",
      },
    ],
    active,
  );
}

export function reformPruefung(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Reformvorschläge für die Bundesrepublik",
    [
      {
        head: "Plebiszite im Bund",
        body: "Volksentscheide über Gesetze\nheute nur Neugliederung\nin allen Ländern möglich",
        colour: P.teal,
        detail:
          "Mehr direkte Beteiligung, aber Gefahr der Vereinfachung komplexer Fragen.",
      },
      {
        head: "Wahlrecht ab 16",
        body: "Europawahl seit 2024\nBundestag: Art. 38 ändern\n2/3 Bundestag und Bundesrat",
        colour: P.green,
        detail:
          "Junge Menschen sind von langfristigen Entscheidungen besonders betroffen. Für Bundestagswahlen müsste Art. 38 GG geändert werden: zwei Drittel der Mitglieder des Bundestages und zwei Drittel der Stimmen des Bundesrates (Art. 79 Abs. 2 GG).",
      },
      {
        head: "E-Voting",
        body: "Bequemer wählen?\nBVerfG 2009: Wahl muss\nfür alle überprüfbar sein",
        colour: P.slate,
        detail:
          "Der Grundsatz der Öffentlichkeit der Wahl setzt elektronischen Verfahren enge Grenzen.",
      },
      {
        head: "Bürgerräte & Direktwahl",
        body: "Bürgerrat des Bundestags 2023\nDirektwahl des Bundes-\npräsidenten?",
        colour: P.amber,
        detail:
          "Bürgerräte beraten, entscheiden aber nicht; eine Direktwahl würde das Amt aufwerten und könnte Konflikte erzeugen.",
      },
    ],
    active,
    2,
  );
}

export function digitalDemokratieDiktatur(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Digitalisierung und politische Willensbildung",
    [
      {
        head: "In der Demokratie",
        colour: P.blue,
        points: [
          "+ Missstände aufdecken, Gegenöffentlichkeit",
          "+ Mobilisierung, z. B. #MeToo",
          "– Desinformation, Social Bots",
          "– Microtargeting, Deepfakes",
          "– Polarisierung durch Algorithmen",
        ],
        detail:
          "Regeln für Plattformen, Faktenchecks und Medienbildung müssen die Meinungsfreiheit nach Art. 5 GG wahren.",
      },
      {
        head: "In der Diktatur",
        colour: P.red,
        points: [
          "– Zensur, Netzsperren",
          "– Überwachung der Kommunikation",
          "– Trollfabriken, Propaganda",
          "– Internet abschalten bei Protesten",
          "+ trotzdem Mobilisierung möglich",
        ],
        detail:
          "Beispiele: Zensursystem in China; Proteste im Arabischen Frühling 2011 und im Iran seit 2022.",
      },
    ],
    active,
  );
}
