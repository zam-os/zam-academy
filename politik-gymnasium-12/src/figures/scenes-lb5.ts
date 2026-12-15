/**
 * Explorer figures for stage 5: Möglichkeiten der Demokratieförderung
 * beurteilen (gA LB 4 · eA LB 5).
 */
import {
  expGroup,
  explorerCards,
  explorerCompare,
  explorerLayers,
  type ExplorerFigureOutput,
  type ExplorerPart,
  label,
  labels,
  P,
  svg,
} from "./draw";

export function staatsfunktionen(active = 0): ExplorerFigureOutput {
  return explorerCards(
    "Kernfunktionen des Staates und fragile Staatlichkeit",
    [
      {
        head: "Sicherheit",
        body: "Staatliches Gewaltmonopol\nPolizei, Justiz\nfehlt: Milizen, Banden",
        colour: P.red,
        detail:
          "Das Gewaltmonopol ist die Grundlage aller anderen Funktionen. Fällt es weg, spricht man von verfallenden oder gescheiterten Staaten.",
      },
      {
        head: "Infrastruktur",
        body: "Verwaltung, Straßen, Schulen\nGerichte, Standesämter\nfehlt: Staat nur in der Hauptstadt",
        colour: P.amber,
        detail:
          "Mangelnde staatliche Infrastruktur zeigt sich, wenn Behörden große Teile des Landes nicht erreichen.",
      },
      {
        head: "Wohlfahrt",
        body: "Gesundheit, Bildung\nsoziale Unterstützung\nfehlt: Hilfsorganisationen springen ein",
        colour: P.teal,
        detail:
          "Ist die Wohlfahrtsfunktion eingeschränkt, sind Menschen auf Familie oder internationale Hilfe angewiesen.",
      },
    ],
    active,
    3,
  );
}

export function stateBuildingHaus(active = 0): ExplorerFigureOutput {
  return explorerLayers(
    "Das Haus des State Building",
    [
      {
        head: "Ziel: funktionsfähige Institutionen",
        body: "Regierung, Verwaltung, Sicherheitskräfte, Steuer- und Bildungswesen",
        colour: P.blue,
        detail:
          "Ohne Institutionen lassen sich weder Wahlen organisieren noch Entscheidungen umsetzen.",
      },
      {
        head: "Ziel: Rechtsstaatlichkeit & Souveränität",
        body: "Unabhängige Gerichte, Bindung an Recht · Eigenständigkeit statt Abhängigkeit",
        colour: P.teal,
        detail:
          "Der Staat soll an Recht gebunden sein und aus eigener Kraft über sein Gebiet bestimmen.",
      },
      {
        head: "Voraussetzung: Stabilität & Kontrolle",
        body: "Mindestmaß an Sicherheit, damit Verwaltung arbeiten kann",
        colour: P.amber,
        detail:
          "Solange Kämpfe toben, kann kein Staat aufgebaut werden.",
      },
      {
        head: "Voraussetzung: kohärente Ziele & Akzeptanz",
        body: "Abgestimmte Akteure · Rückhalt der Bevölkerung",
        colour: P.green,
        detail:
          "Widersprüchliche Ziele der Geber und fehlendes Vertrauen der Bevölkerung ließen etwa den Aufbau in Afghanistan scheitern.",
      },
    ],
    active,
    "Demokratisierung",
  );
}

export function innenAussen(active = 0): ExplorerFigureOutput {
  const parts: ExplorerPart[] = [
    {
      label: "Demokratisierung von innen",
      detail:
        "Interessenverbände, Foren der Willensbildung und eine plurale Öffentlichkeit entstehen aus der Gesellschaft selbst.",
    },
    {
      label: "Zivilgesellschaftlich",
      detail:
        "Stiftungen und NGOs fördern lokale Initiativen, Medien und Bildung.",
    },
    {
      label: "Wirtschaftlich",
      detail:
        "Hilfen und Handelsvorteile werden an Reformen geknüpft (Konditionalität).",
    },
    {
      label: "Diplomatisch",
      detail:
        "Wahlbeobachtung, Vermittlung, politischer Druck oder Sanktionen.",
    },
    {
      label: "Militärisch",
      detail:
        "Friedensmissionen können ein sicheres Umfeld für Wahlen schaffen – mit dem Risiko, als Fremdherrschaft wahrgenommen zu werden.",
    },
  ];
  const outer = [
    { i: 1, x: 120, y: 60, c: P.teal, t: "zivilgesellschaftlich" },
    { i: 2, x: 560, y: 60, c: P.amber, t: "wirtschaftlich" },
    { i: 3, x: 120, y: 250, c: P.blue, t: "diplomatisch" },
    { i: 4, x: 560, y: 250, c: P.slate, t: "militärisch" },
  ];
  const body = `
    <rect x="20" y="20" width="640" height="270" rx="18" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 6"/>
    ${label(340, 40, "Förderung von außen", "lbl small strong")}
    ${expGroup(
      0,
      active,
      parts[0].label,
      `<circle cx="340" cy="155" r="82" class="exp-frame panel-bg"/>
       <circle cx="340" cy="155" r="82" fill="${P.green}" opacity="0.16"/>
       ${labels(340, 132, "Von innen:\nVerbände · Foren\nplurale Öffentlichkeit", "lbl tiny strong", "middle", 16)}`,
    )}
    ${outer
      .map((o) =>
        expGroup(
          o.i,
          active,
          parts[o.i].label,
          `<rect class="exp-frame panel-bg" x="${o.x - 90}" y="${o.y - 22}" width="180" height="44" rx="12"/>
           <rect x="${o.x - 90}" y="${o.y - 22}" width="8" height="44" rx="4" fill="${o.c}"/>
           ${label(o.x + 4, o.y + 5, o.t, "lbl small strong")}`,
        ),
      )
      .join("")}`;
  return {
    svg: svg(680, 310, "Demokratisierung von innen und Förderung von außen", body),
    parts,
  };
}

export function chancenHemmnisse(active = 0): ExplorerFigureOutput {
  return explorerCompare(
    "Bilanz der Demokratieförderung",
    [
      {
        head: "Chancen",
        colour: P.green,
        points: [
          "starke Reformkräfte im Land",
          "attraktive Anreize (z. B. EU-Beitritt)",
          "langfristige, abgestimmte Begleitung",
          "Schutz für Aktivistinnen und Medien",
        ],
        detail:
          "Die EU-Osterweiterung gilt als Beispiel, wie innerer Reformwille und äußere Anreize zusammenwirken.",
      },
      {
        head: "Hemmnisse",
        colour: P.rust,
        points: [
          "fehlende Eigenverantwortung",
          "Zielkonflikte der Geberländer",
          "kurzfristige Programme",
          "autoritäre Gegenangebote",
        ],
        detail:
          "Afghanistan zeigt, dass auch große Mittel ohne Rückhalt im Land und mit widersprüchlichen Zielen scheitern können.",
      },
    ],
    active,
  );
}
