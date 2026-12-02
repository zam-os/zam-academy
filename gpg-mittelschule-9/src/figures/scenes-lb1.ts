/** Interactive explorer diagrams for Lernbereich 1 (Lebensraum Erde). */
import { arrow, label, labels, panel, part, svg } from "./draw";

export function euOrganeBinnenmarkt(): string {
  const body = `
  ${part(
    "eu-kommission",
    "Europäische Kommission",
    "Schlägt neue EU-Gesetze vor, verwaltet den Haushalt und wacht als Hüterin der Verträge über die Einhaltung von EU-Recht.",
    `${panel(20, 20, 240, 120, "box-amber")}${labels(140, 56, "Europäische Kommission\nSchlägt Gesetze vor\nund prüft Verträge", "lbl small strong", "middle", 20)}`,
  )}
  ${arrow(265, 80, 305, 55, "arrow")}
  ${arrow(265, 80, 305, 110, "arrow")}
  ${part(
    "eu-parlament",
    "Europäisches Parlament",
    "Alle fünf Jahre direkt von den EU-Bürgerinnen und -Bürgern gewählt; beschließt gemeinsam mit dem Ministerrat Gesetze und Haushalt.",
    `${panel(310, 16, 250, 74, "box-blue")}${labels(435, 44, "Europäisches Parlament\nDirekt gewählt · Gesetzgebung", "lbl small strong", "middle", 19)}`,
  )}
  ${part(
    "eu-rat",
    "Rat der EU (Ministerrat) & Europäischer Rat",
    "Ministerinnen und Staats-/Regierungschefs vertreten die 27 Mitgliedstaaten, geben Leitlinien vor und beschließen Gesetze mit.",
    `${panel(310, 102, 250, 74, "box-purple")}${labels(435, 130, "Ministerrat & Europäischer Rat\nVertretung der 27 Staaten", "lbl small strong", "middle", 19)}`,
  )}
  ${part(
    "eu-eugh",
    "Europäischer Gerichtshof (EuGH)",
    "Stellt sicher, dass EU-Recht in allen 27 Staaten einheitlich ausgelegt und angewendet wird.",
    `${panel(585, 46, 195, 92, "box-green")}${labels(682, 82, "EuGH (Luxemburg)\nSichert einheitliches\nEU-Recht", "lbl small strong", "middle", 18)}`,
  )}
  ${part(
    "eu-binnenmarkt",
    "Der Binnenmarkt: Vier Grundfreiheiten",
    "Ohne Zölle und Grenzhürden bewegen sich Waren, Personen, Dienstleistungen und Kapital frei – das stärkt auch Bayerns Betriebe.",
    `${panel(20, 196, 760, 102, "panel-bg")}${label(400, 224, "Wirtschaftlicher Kern: Der EU-Binnenmarkt (vier Grundfreiheiten)", "lbl strong")}
    <rect class="box-blue" x="38" y="242" width="166" height="40" rx="8"/>${label(121, 266, "1. Waren", "lbl small strong")}
    <rect class="box-green" x="220" y="242" width="166" height="40" rx="8"/>${label(303, 266, "2. Personen", "lbl small strong")}
    <rect class="box-amber" x="402" y="242" width="166" height="40" rx="8"/>${label(485, 266, "3. Dienstleistungen", "lbl small strong")}
    <rect class="box-purple" x="584" y="242" width="176" height="40" rx="8"/>${label(672, 266, "4. Kapital", "lbl small strong")}`,
  )}`;
  return svg(
    800,
    318,
    "Schema der EU-Institutionen (Kommission, Parlament, Räte, EuGH) und der vier Grundfreiheiten des Binnenmarktes",
    body,
  );
}

export function euKopenhagenerKriterien(): string {
  const cols: Array<[string, string, string, string, string]> = [
    [
      "kopp-politik",
      "1. Politisches Kriterium",
      "Stabile Demokratie, freie Wahlen, Rechtsstaatlichkeit, unabhängige Gerichte sowie Schutz von Menschen- und Minderheitenrechten.",
      "box-blue",
      "Politik\nDemokratie &\nRechtsstaat",
    ],
    [
      "kopp-wirtschaft",
      "2. Wirtschaftliches Kriterium",
      "Funktionsfähige Marktwirtschaft, die dem Wettbewerb und den Qualitätsstandards im EU-Binnenmarkt standhalten kann.",
      "box-green",
      "Wirtschaft\nMarktwirtschaft &\nWettbewerb",
    ],
    [
      "kopp-recht",
      "3. Rechtliches Kriterium (Acquis)",
      "Übernahme und praktische Anwendung aller gemeinsamen EU-Verträge, Gesetze und Standards.",
      "box-purple",
      "EU-Recht\nÜbernahme der\nEU-Regeln",
    ],
  ];
  const top = cols
    .map(([id, title, info, cls, short], i) => {
      const x = 20 + i * 256;
      return part(
        id,
        title,
        info,
        `${panel(x, 20, 240, 128, cls)}${labels(x + 120, 62, short, "lbl strong", "middle", 22)}`,
      );
    })
    .join("");
  const bottom = part(
    "kopp-aufnahmefaehigkeit",
    "Prüfpunkt: Aufnahmefähigkeit der EU",
    "Neben dem Bewerberland muss auch die EU selbst durch Reformen bei Abstimmungen und Haushalt entscheidungsfähig bleiben.",
    `${panel(20, 168, 752, 82, "box-amber")}${labels(396, 200, "Zudem prüft die EU ihre eigene Aufnahmefähigkeit:\nAbstimmungsregeln, Haushalt und Zusammenhalt unter mehr Mitgliedern", "lbl small strong", "middle", 20)}`,
  );
  return svg(
    792,
    270,
    "Die drei Kopenhagener Beitrittskriterien (Politik, Wirtschaft, EU-Recht) sowie die Aufnahmefähigkeit der EU",
    `${top}${bottom}`,
  );
}

export function treibhauseffektSchema(): string {
  const body = `
  <rect x="0" y="0" width="800" height="320" fill="var(--f-sky)" rx="14"/>
  <rect x="0" y="250" width="800" height="70" fill="var(--f-earth)"/>
  <path d="M0 95 Q400 40 800 95 L800 250 L0 250 Z" fill="var(--accent-soft)" opacity="0.55"/>
  <circle cx="95" cy="70" r="36" fill="#f2cf3d"/>
  ${label(95, 124, "Sonne", "lbl small strong")}
  ${part(
    "sonnenlicht",
    "Kurzwelliges Sonnenlicht",
    "Sonnenstrahlung durchdringt die Atmosphäre weitgehend ungehindert und erwärmt die Erdoberfläche.",
    `${arrow(136, 86, 280, 242, "arrow power")}${labels(228, 152, "Sonnenlicht\ntrifft auf Erde", "lbl tiny strong", "middle", 15)}`,
  )}
  ${part(
    "nat-treibhaus",
    "Natürlicher Treibhauseffekt (rund +15 °C)",
    "Wasserdampf, CO₂ und Methan halten einen Teil der Wärme zurück – ohne sie läge die Erde im Mittel bei etwa −18 °C.",
    `${panel(320, 114, 212, 116, "box-green")}${labels(426, 148, "Natürliche Gase\n+15 °C statt −18 °C\n(macht Leben möglich)", "lbl tiny strong", "middle", 18)}${arrow(345, 245, 385, 196, "arrow")}`,
  )}
  ${part(
    "mensch-treibhaus",
    "Verstärkter (menschengemachter) Treibhauseffekt",
    "Zusätzliches CO₂ aus Kohle, Öl und Gas sowie Methan aus Landwirtschaft lassen weniger Wärme ins All entweichen – das Klima heizt sich auf.",
    `${panel(554, 96, 224, 134, "box-red")}${labels(666, 132, "Zusätzliche Emissionen\nCO₂ (fossile Energie)\nMethan · Lachgas\n→ starke Erwärmung", "lbl tiny strong", "middle", 18)}${arrow(620, 245, 650, 206, "arrow power")}`,
  )}
  ${label(400, 290, "Erdoberfläche (Wärmeabstrahlung)", "lbl small strong")}
  `;
  return svg(
    800,
    320,
    "Schema zum natürlichen Treibhauseffekt (+15 °C statt −18 °C) und der Verstärkung durch menschliche CO₂-, Methan- und Lachgasemissionen",
    body,
  );
}

export function klimaschutzEbenen(): string {
  const levels: Array<[string, string, string, string, string, number, number, number]> = [
    [
      "ebene-global",
      "Global: Pariser Abkommen (2015) & Agenda 21/2030",
      "Weltweite Klimakonferenzen setzen das Ziel von deutlich unter 2 °C (möglichst 1,5 °C) und 17 Nachhaltigkeitsziele (SDG 13).",
      "box-blue",
      "GLOBAL · Paris 2015 (< 2 °C / 1,5 °C) & Agenda 2030",
      40,
      20,
      720,
    ],
    [
      "ebene-eu-staat",
      "EU & Staat: Gesetze, Erneuerbare & CO₂-Preis",
      "Ausbau von Wind und Solar, Gebäudestandards, Stromnetze und steigende CO₂-Preise setzen rechtliche Rahmenbedingungen.",
      "box-purple",
      "EU & STAAT · Gesetze, Stromwende & CO₂-Bepreisung",
      80,
      110,
      640,
    ],
    [
      "ebene-lokal",
      "Kommune & Alltag: „Global denken, lokal handeln“",
      "Sichere Radwege, ÖPNV, Solardächer auf Schulen, Regionalkauf und eigenes Energiesparen setzen Klimaschutz täglich um.",
      "box-green",
      "LOKAL & ALLTAG · Radwege, ÖPNV, Solardach & eigenes Handeln",
      120,
      200,
      560,
    ],
  ];
  const body = levels
    .map(([id, title, info, cls, short, x, y, w]) =>
      part(
        id,
        title,
        info,
        `${panel(x, y, w, 68, cls)}${label(400, y + 39, short, "lbl small strong")}`,
      ),
    )
    .join("");
  return svg(
    800,
    290,
    "Drei ineinandergreifende Ebenen des Klimaschutzes: Global (Pariser Abkommen), EU/Staat und Lokal/Alltag",
    `${body}${arrow(400, 90, 400, 108, "arrow")}${arrow(400, 180, 400, 198, "arrow")}`,
  );
}
