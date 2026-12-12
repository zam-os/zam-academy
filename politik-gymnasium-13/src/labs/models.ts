import { P, arrow, barRow, label, panel, person, svg } from "../figures/draw";
import type { LabKind } from "../model/types";
import { fmtDe, num, str, type LabControl, type LabDef, type LabState } from "./core";

const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  unit = "",
): LabControl => ({
  type: "range",
  key,
  label,
  min,
  max,
  step: 1,
  format: (n) => fmtDe(n) + unit,
});

const choice = (key: string, label: string, names: string[]): LabControl => ({
  type: "choice",
  key,
  label,
  options: names.map((value) => ({ value, label: value })),
});

const bars = (title: string, rows: [string, number][], max: number, unit: string) =>
  svg(
    480,
    60 * rows.length,
    title,
    rows
      .map(([name, value], i) =>
        barRow(
          18,
          30 + i * 60,
          444,
          value / max,
          [P.teal, P.plum, P.amber][i],
          name,
          fmtDe(value) + unit,
        ),
      )
      .join(""),
  );

export const gap = (men: number, women: number) => (100 * (men - women)) / men;

const lohn: LabDef = {
  title: "Lohnlücke unter der Lupe",
  prompt:
    "Ändere die durchschnittlichen Bruttostundenverdienste zweier Modellgruppen. Was bedeutet ein negatives Ergebnis?",
  init: () => ({ m: 25, w: 22 }),
  controls: () => [
    range("m", "Männer", 15, 35, " €"),
    range("w", "Frauen", 15, 35, " €"),
  ],
  draw: (s) =>
    bars(
      "Modellwerte pro Stunde",
      [
        ["Männer", num(s, "m")],
        ["Frauen", num(s, "w")],
      ],
      35,
      " €",
    ),
  readout: (s) => {
    const m = num(s, "m"),
      w = num(s, "w");
    return (
      `(${m} € − ${w} €) geteilt durch ${m} € ergibt ${fmtDe(gap(m, w), 1)} %. ` +
      (w > m
        ? "Frauen verdienen hier im Mittel mehr."
        : "Der Abstand sagt nichts über die Ursachen aus.")
    );
  },
  goals: (s) => {
    const d = gap(num(s, "m"), num(s, "w"));
    return [
      { text: "Erzeuge eine Lücke von 20 %.", met: d === 20 },
      { text: "Gleiche die Mittelwerte an.", met: d === 0 },
      { text: "Kehre die Richtung um.", met: d < 0 },
    ];
  },
};

const wirkung: LabDef = {
  title: "Was wäre ohne Kita-Ausbau passiert?",
  prompt:
    "In zwei Modellorten lag die Erwerbsquote zuvor bei 50 %. Im Ausbauort steigt sie auf 58 %. Verändere den Vergleichsort.",
  init: () => ({ other: 55 }),
  controls: () => [range("other", "Vergleichsort danach", 50, 65, " %")],
  draw: (s) =>
    bars(
      "Erwerbsquoten",
      [
        ["Beide Orte vorher", 50],
        ["Ausbauort danach", 58],
        ["Vergleichsort danach", num(s, "other")],
      ],
      100,
      " %",
    ),
  readout: (s) =>
    `Unterschied der Veränderungen: ${fmtDe(58 - num(s, "other"))} Prozentpunkte. Nur bei vergleichbarer Entwicklung ohne Ausbau lässt sich der Unterschied als Wirkung deuten.`,
  goals: (s) => [
    {
      text: "Halte die Vergleichsquote konstant auf dem Ausgangswert.",
      met: num(s, "other") === 50,
    },
    { text: "Lass beide Orte gleich stark zulegen.", met: num(s, "other") === 58 },
    {
      text: "Erzeuge trotz Anstieg im Ausbauort eine negative Differenz.",
      met: num(s, "other") > 58,
    },
  ],
};

const pensionShare = (s: LabState) =>
  fmtDe((1200 - num(s, "tax")) / num(s, "count"), 2) + " €";

const rente: LabDef = {
  title: "Eine Rente gemeinsam finanzieren",
  prompt:
    "Verteile eine Modellrente von 1 200 € gleichmäßig. Der Steueranteil kommt aus dem öffentlichen Haushalt. Das Modell vereinfacht die Finanzierung.",
  init: () => ({ count: 4, tax: 0 }),
  controls: () => [
    range("count", "Beitragszahlende", 2, 6),
    {
      type: "range",
      key: "tax",
      label: "Steuerzuschuss",
      min: 0,
      max: 600,
      step: 100,
      format: (v) => fmtDe(v) + " €",
    },
  ],
  draw: (s) => {
    const n = num(s, "count"),
      tax = num(s, "tax"),
      share = pensionShare(s);
    return svg(
      480,
      150,
      "Anteile an der Modellrente",
      Array.from({ length: n }, (_, i) => {
        const w = 450 / n,
          x = 15 + w * (i + 0.5);
        return (
          person(x, 52, 1, i % 2 ? "cloth-b" : "cloth-a") +
          label(x, 69, share, "lbl small strong pension-share")
        );
      }).join("") +
        `<rect x="15" y="88" width="450" height="22" rx="4" fill="${P.teal}"/>
       <rect x="15" y="88" width="${(450 * tax) / 1200}" height="22" rx="4" fill="${P.amber}"/>` +
        label(240, 134, `Steuern (ocker) ${tax} € · Beiträge (blau) ${1200 - tax} €`),
    );
  },
  readout: (s) =>
    `Pro Person sind auf Cent gerundet ${pensionShare(s)} an Beiträgen nötig. Der Steuerzuschuss verschiebt einen Teil der Last.`,
  goals: (s) => [
    {
      text: "Erreiche 400 € pro Person ohne Zuschuss.",
      met: num(s, "count") === 3 && !num(s, "tax"),
    },
    {
      text: "Halte bei drei Personen den Beitrag bei 300 €.",
      met: num(s, "count") === 3 && num(s, "tax") === 300,
    },
    { text: "Finanziere die Hälfte über Steuern.", met: num(s, "tax") === 600 },
  ],
};

const ranks = ["Fachkraft", "Teamleitung", "Bereichsleitung"];
const mobilitaet: LabDef = {
  title: "Zwei Achsen der Mobilität",
  prompt:
    "Untersuche eine fiktive Betriebshierarchie. Vergleiche die heutige Position mit dem Berufseinstieg oder mit einem Elternteil im gleichen Alter.",
  init: () => ({ base: "Berufseinstieg", now: ranks[1] }),
  controls: () => [
    choice("base", "Vergleich", ["Berufseinstieg", "Elternteil"]),
    choice("now", "Neue Stelle", ranks),
  ],
  draw: (s) => {
    const y = 155 - ranks.indexOf(str(s, "now")) * 55;
    return svg(
      480,
      210,
      "Vergleich des beruflichen Rangs",
      ranks
        .map(
          (r, i) =>
            panel(8, 132 - i * 55, 464, 46) +
            label(20, 160 - i * 55, r, "lbl small", "start"),
        )
        .join("") +
        person(230, 118, 0.88) +
        person(390, y + 18, 0.88, "cloth-b") +
        arrow(250, 100, 370, y) +
        label(230, 199, str(s, "base")) +
        label(390, 199, "Heute"),
    );
  },
  readout: (s) =>
    (s.base === "Elternteil" ? "Intergenerationenmobilität" : "Intragenerationenmobilität") +
    " · " +
    (s.now === ranks[1]
      ? s.base === "Elternteil"
        ? "Status bleibt über Generationen gleich"
        : "horizontaler Stellenwechsel bei gleichem Rang"
      : s.now === ranks[0]
        ? "vertikaler Abstieg"
        : "vertikaler Aufstieg") +
    ". Bezugsgröße ist die Leitungsverantwortung.",
  goals: (s) => [
    {
      text: "Steige im eigenen Berufsleben auf.",
      met: s.base === "Berufseinstieg" && s.now === ranks[2],
    },
    {
      text: "Zeige einen Abstieg gegenüber dem Elternteil.",
      met: s.base === "Elternteil" && s.now === ranks[0],
    },
    {
      text: "Vergleiche gleiche Ränge über Generationen.",
      met: s.base === "Elternteil" && s.now === ranks[1],
    },
  ],
};

const interests = [
  [
    "Äthiopien",
    "Stromerzeugung",
    "Die Lage am Oberlauf verleiht Einfluss auf die zeitliche Verteilung des Abflusses.",
  ],
  [
    "Sudan",
    "Planbare Abflüsse",
    "Informationen zum Betrieb helfen bei der Koordination flussabwärts.",
  ],
  [
    "Ägypten",
    "Wasserversorgung",
    "Planbarkeit in Dürrezeiten ist ein zentraler Verhandlungsgegenstand.",
  ],
];
const nil: LabDef = {
  title: "Vom Oberlauf zum Mittelmeer",
  prompt:
    "Folge dem Fluss nach Norden und wechsle die Perspektive. Das Schema zeigt ausgewählte Interessen und ist nicht maßstabsgetreu.",
  init: () => ({ country: "Überblick" }),
  controls: () => [
    choice("country", "Perspektive", ["Überblick", ...interests.map((row) => row[0])]),
  ],
  draw: (s) =>
    svg(
      460,
      300,
      "Bei Khartum treffen der Weiße Nil aus Süden und der Blaue Nil aus Südosten aufeinander. Der Nil fließt nach Norden.",
      '<g fill="none" stroke-width="7" stroke-linecap="round">' +
        '<path d="M37 287 Q29 198 66 138" stroke="#429ac4"/>' +
        '<path d="M146 219 Q140 165 66 138" stroke="#2365c1"/>' +
        '<path d="M66 138 C105 98 57 70 76 32" stroke="#429ac4"/></g>' +
        '<circle cx="66" cy="138" r="5" fill="currentColor"/>' +
        label(76, 18, "Mittelmeer", "lbl small") +
        label(110, 82, "Nil", "lbl small") +
        label(110, 129, "Khartum", "lbl small strong") +
        label(95, 209, "Blauer Nil", "lbl small") +
        label(96, 266, "Weißer Nil", "lbl small") +
        arrow(70, 53, 76, 27) +
        interests
          .map(([country, need], i) => {
            const y = 235 - i * 85;
            return (
              panel(162, y - 31, 284, 64) +
              label(
                304,
                y - 4,
                (country === s.country ? "✓ " : "") + country,
                "lbl strong",
              ) +
              label(304, y + 17, need, "lbl small") +
              (country === s.country
                ? `<rect x="162" y="${y - 31}" width="284" height="64" rx="14" fill="none" stroke="var(--accent)" stroke-width="4"/>`
                : "")
            );
          })
          .join(""),
    ),
  readout: (s) =>
    interests.find((row) => row[0] === s.country)?.[2] ??
    "Der Weiße Nil kommt aus Süden, der Blaue Nil aus dem äthiopischen Hochland im Südosten. Bei Khartum im Sudan vereinigen sie sich.",
  goals: (s) =>
    interests.map(([country, need]) => ({
      text: "Finde die Perspektive zum Schwerpunkt „" + need + "“.",
      met: s.country === country,
    })),
};

export const LABS: Record<LabKind, LabDef> = { lohn, wirkung, rente, mobilitaet, nil };
