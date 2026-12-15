/**
 * Explorer figures for stage 3 (eA only): Politische Theorien und Utopien
 * für die Gestaltung der Zukunft nutzen (eA LB 3).
 */
import {
  expGroup,
  explorerCards,
  explorerCompare,
  explorerSpectrum,
  type ExplorerFigureOutput,
  type ExplorerPart,
  label,
  labels,
  P,
  svg,
} from "./draw";

export function ideologienDreieck(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Liberalismus · Freiheit",
      detail:
        "Locke, Smith, Mill: Das freie Individuum steht im Mittelpunkt; der Staat schützt Rechte und bleibt begrenzt.",
    },
    {
      label: "Konservatismus · Ordnung",
      detail:
        "Burke: Gewachsene Ordnungen, Tradition und Gemeinschaft geben Halt; Wandel soll behutsam erfolgen.",
    },
    {
      label: "Sozialismus · Gleichheit",
      detail:
        "Marx und Engels, später die Sozialdemokratie: Gleichheit durch Umverteilung, Arbeitsrecht oder Vergesellschaftung.",
    },
    {
      label: "Grundgesetz · Ausgleich",
      detail:
        "Das Grundgesetz verbindet liberale Grundrechte, eine stabile Ordnung und das Sozialstaatsprinzip.",
    },
  ];
  const corner = (i: number, x: number, y: number, c: string, head: string, sub: string) =>
    expGroup(
      i,
      active,
      parts[i].label,
      `<rect class="exp-frame panel-bg" x="${x - 110}" y="${y - 30}" width="220" height="60" rx="12"/>
       <rect x="${x - 110}" y="${y - 30}" width="220" height="24" rx="10" fill="${c}"/>
       ${label(x, y - 13, head, "lbl small on-dark strong")}
       ${label(x, y + 18, sub, "lbl tiny")}`,
    );
  const body = `
    <path d="M340 70 L130 290 L550 290 Z" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>
    ${corner(0, 340, 44, P.blue, "Liberalismus", "Freiheit des Individuums")}
    ${corner(1, 130, 300, P.slate, "Konservatismus", "Ordnung und Tradition")}
    ${corner(2, 550, 300, P.red, "Sozialismus", "Gleichheit und Solidarität")}
    ${expGroup(3, active, parts[3].label, `<circle cx="340" cy="210" r="46" class="exp-frame panel-bg"/>${labels(340, 204, "Grundgesetz\nals Ausgleich", "lbl tiny strong", "middle", 14)}`)}`;
  return {
    svg: svg(680, 340, "Drei politische Theorien zum Verhältnis von Individuum und Staat", body),
    parts,
  };
}

export function aufklaererVergleich(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Staatstheorien der Aufklärung",
    [
      {
        head: "John Locke (1689)",
        body: "Natürliche Rechte: Leben,\nFreiheit, Eigentum\nZustimmung, Widerstandsrecht",
        colour: P.blue,
        detail:
          "Der Staat entsteht durch Vertrag, um natürliche Rechte zu schützen. Verletzt er sie, dürfen die Bürger Widerstand leisten. Heute: Grundrechte, Art. 1 GG.",
      },
      {
        head: "Montesquieu (1748)",
        body: "Gewaltenteilung:\nLegislative, Exekutive, Judikative\nMacht begrenzt Macht",
        colour: P.teal,
        detail:
          "Liegen die Gewalten in einer Hand, droht Willkür. Heute: Art. 20 Abs. 2 GG und die checks and balances der USA.",
      },
      {
        head: "Rousseau (1762)",
        body: "Volkssouveränität\nGemeinwille (volonté générale)\nunveräußerlich",
        colour: P.plum,
        detail:
          "Alle Herrschaft geht vom Volk aus, das sich selbst Gesetze gibt. Heute: „Alle Staatsgewalt geht vom Volke aus“ (Art. 20 GG).",
      },
    ],
    active,
    3,
  );
}

export function utopieMerkmale(active = 0): ExplorerFigureOutput {
  return explorerSpectrum(
    "Von der Utopie zur Dystopie",
    [
      {
        head: "Utopie",
        body: "Idealer Gegenentwurf\nferner Ort oder Zukunft\nz. B. Morus: Utopia (1516)",
        colour: P.green,
        detail:
          "Utopien zeigen eine bessere Gesellschaft als Kontrast zu den Missständen ihrer Zeit.",
      },
      {
        head: "Gegenwartsbezug",
        body: "Zugespitzte Entwicklungen:\nDaten, Gesundheit, KI, Klima\nFrage: Was wäre, wenn …?",
        colour: P.amber,
        detail:
          "Beide Formen beziehen sich auf die Gegenwart; sie verstärken Tendenzen, die schon heute zu beobachten sind.",
      },
      {
        head: "Dystopie",
        body: "Albtraumhafte Gesellschaft\nÜberwachung, Kontrolle\nz. B. Corpus Delicti, QualityLand",
        colour: P.red,
        detail:
          "Dystopien warnen vor Fehlentwicklungen – oft vor Utopien, die mit Zwang verwirklicht werden.",
      },
    ],
    active,
    ["Ideal", "Warnung"],
  );
}

export function prognoseVsUtopie(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Utopie und wissenschaftliche Prognose im Vergleich",
    [
      {
        head: "Utopie / Dystopie",
        colour: P.plum,
        points: [
          "fiktional, ganzheitliches Gesellschaftsbild",
          "normativ: was sein soll oder droht",
          "Gegenwartskritik und Warnung",
          "Idealvorstellungen, Antrieb zur Veränderung",
        ],
        detail:
          "Utopien und Dystopien geben Ziele, Motivation und Warnungen, können aber die Komplexität der Wirklichkeit verkennen.",
      },
      {
        head: "Wissenschaftliche Prognose",
        colour: P.teal,
        points: [
          "Daten, Modelle, offene Annahmen",
          "empirisch: was wahrscheinlich ist",
          "Wissenstransfer, Folgeabschätzung",
          "Handlungsoptionen für die Politik",
        ],
        detail:
          "Politikberatung durch TAB, Sachverständigenräte, Enquete-Kommissionen oder den Weltklimarat nutzt Prognosen und Szenarien.",
      },
    ],
    active,
  );
}

export function nutzbarmachungWaage(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Utopien nutzbar machen – und ihre Grenzen",
    [
      {
        head: "Möglichkeiten",
        body: "Machbares ausloten\nAlternativen aufzeigen\nImpulse für neue Ideen",
        colour: P.green,
        detail:
          "Utopien öffnen den Blick über das scheinbar Alternativlose hinaus und regen Pilotprojekte an.",
      },
      {
        head: "Grenzen",
        body: "Komplexität verkannt\nKosten, Nebenwirkungen fehlen\nInteressen ausgeblendet",
        colour: P.rust,
        detail:
          "Wer nur das Ideal sieht, übersieht Zielkonflikte und die Menschen, die anders leben wollen.",
      },
      {
        head: "Maßstab: fdGO",
        body: "Menschenwürde, Demokratie,\nRechtsstaat, Opposition\nkorrigierbare Schritte",
        colour: P.blue,
        detail:
          "Demokratisch nutzbar ist eine Utopie, wenn sie durch Überzeugung, Wahlen und änderbare Gesetze verwirklicht werden kann.",
      },
    ],
    active,
    3,
  );
}
