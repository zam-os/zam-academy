/**
 * The ten interactive models of Politik und Gesellschaft 12 FOS. Every model
 * is pure: `draw`, `readout` and `goals` depend only on the state, so the
 * tests can visit every control combination without a DOM. Legal thresholds
 * follow the Grundgesetz, the Bundeswahlgesetz (Fassung 2023), the
 * Geschäftsordnung des Bundestages and the Charta der Vereinten Nationen.
 */
import { P, arrow, barRow, label, labels, panel, person, svg } from "../figures/draw";
import type { LabKind } from "../model/types";
import { bool, fmtDe, num, str, type LabControl, type LabDef } from "./core";

const range = (
  key: string,
  text: string,
  min: number,
  max: number,
  step = 1,
  unit = "",
): LabControl => ({
  type: "range",
  key,
  label: text,
  min,
  max,
  step,
  format: (n) => fmtDe(n) + unit,
});

const choice = (
  key: string,
  text: string,
  options: Array<[string, string]>,
): LabControl => ({
  type: "choice",
  key,
  label: text,
  options: options.map(([value, optionLabel]) => ({ value, label: optionLabel })),
});

/* ------------------------------------------------------------------ */
/* LB 1 · Schaubilder: eine gekürzte y-Achse                           */
/* ------------------------------------------------------------------ */

export const ACHSE_WERTE = { a: 31, b: 29 } as const;

/** How many times taller bar A looks than bar B when the axis starts at `start`. */
export function scheinVerhaeltnis(start: number): number {
  return (ACHSE_WERTE.a - start) / (ACHSE_WERTE.b - start);
}

const achse: LabDef = {
  title: "Die gekürzte Achse",
  prompt:
    "Zwei Modellparteien liegen in einer Umfrage bei 31 % und 29 %. Verschiebe den Beginn der y-Achse und beobachte, wie sich der Eindruck ändert, obwohl die Zahlen gleich bleiben.",
  init: () => ({ start: 20, bruch: false }),
  controls: () => [
    range("start", "y-Achse beginnt bei", 0, 28, 2, " %"),
    { type: "toggle", key: "bruch", label: "Achsenbruch kennzeichnen" },
  ],
  draw: (s) => {
    const start = num(s, "start");
    const top = 32;
    const scale = (v: number) => 230 - (200 * (v - start)) / (top - start);
    const bars = (
      [
        ["Partei A", ACHSE_WERTE.a, P.teal, 120],
        ["Partei B", ACHSE_WERTE.b, P.amber, 260],
      ] as const
    )
      .map(
        ([name, value, colour, x]) =>
          `<rect x="${x}" y="${scale(value).toFixed(1)}" width="90" height="${(230 - scale(value)).toFixed(1)}" rx="6" fill="${colour}"/>` +
          label(x + 45, scale(value) - 8, fmtDe(value) + " %", "lbl strong") +
          label(x + 45, 252, name, "lbl small"),
      )
      .join("");
    const ticks = [start, (start + top) / 2, top]
      .map(
        (v) =>
          `<line x1="66" x2="72" y1="${scale(v).toFixed(1)}" y2="${scale(v).toFixed(1)}" stroke="currentColor"/>` +
          label(60, scale(v) + 5, fmtDe(v) + " %", "lbl tiny", "end"),
      )
      .join("");
    const zigzag =
      bool(s, "bruch") && start > 0
        ? '<path d="M60 236 l8 -6 l8 6 l8 -6" fill="none" stroke="var(--danger)" stroke-width="3"/>' +
          label(150, 274, "Achse unterbrochen: Sie beginnt nicht bei 0 %", "lbl tiny strong")
        : "";
    return svg(
      440,
      284,
      `Säulendiagramm mit y-Achse ab ${fmtDe(start)} %`,
      `<line x1="72" y1="20" x2="72" y2="230" stroke="currentColor" stroke-width="2"/><line x1="72" y1="230" x2="400" y2="230" stroke="currentColor" stroke-width="2"/>${ticks}${bars}${zigzag}`,
    );
  },
  readout: (s) => {
    const start = num(s, "start");
    return `Säule A wirkt ${fmtDe(scheinVerhaeltnis(start), 1)}-mal so hoch wie Säule B. Tatsächlich ist 31 % nur ${fmtDe(31 / 29, 2)}-mal so viel wie 29 %, und der Abstand liegt innerhalb der üblichen Fehlertoleranz einer Umfrage.`;
  },
  goals: (s) => [
    {
      text: "Lass Partei A mindestens doppelt so stark wirken wie Partei B.",
      met: scheinVerhaeltnis(num(s, "start")) >= 2,
    },
    {
      text: "Stelle die ehrliche Darstellung mit einer Achse ab 0 % her.",
      met: num(s, "start") === 0,
    },
    {
      text: "Mach eine gekürzte Achse durch einen Achsenbruch sichtbar.",
      met: num(s, "start") > 0 && bool(s, "bruch"),
    },
  ],
};

/* ------------------------------------------------------------------ */
/* LB 1 · Thematische Karten: die Klassengrenze                        */
/* ------------------------------------------------------------------ */

export const KREISE: Array<[string, number]> = [
  ["Nordkreis", 58],
  ["Seekreis", 61],
  ["Waldkreis", 63],
  ["Talkreis", 66],
  ["Bergkreis", 70],
  ["Stadtkreis", 74],
];

export const dunkleKreise = (grenze: number) =>
  KREISE.filter(([, wert]) => wert >= grenze).length;

const karte: LabDef = {
  title: "Eine Karte, viele Eindrücke",
  prompt:
    "Die Modellkarte zeigt die Wahlbeteiligung in sechs Landkreisen. Kreise ab der Klassengrenze erscheinen dunkel. Verschiebe die Grenze: Die Daten bleiben gleich, die Botschaft der Karte nicht.",
  init: () => ({ grenze: 68 }),
  controls: () => [range("grenze", "Klassengrenze", 56, 76, 2, " %")],
  draw: (s) => {
    const grenze = num(s, "grenze");
    const cells = KREISE.map(([name, wert], i) => {
      const x = 30 + (i % 3) * 130;
      const y = 26 + Math.floor(i / 3) * 104;
      const dark = wert >= grenze;
      return (
        `<path d="M${x + 14} ${y}h92l18 44-18 44h-92l-18-44z" fill="${dark ? P.blue : "var(--soft)"}" stroke="var(--line)" stroke-width="2"/>` +
        label(x + 60, y + 40, name, dark ? "lbl small on-dark strong" : "lbl small strong") +
        label(x + 60, y + 62, fmtDe(wert) + " %", dark ? "lbl small on-dark" : "lbl small")
      );
    }).join("");
    return svg(
      440,
      280,
      `Choroplethenkarte mit Klassengrenze ${fmtDe(grenze)} %`,
      `${cells}<rect x="30" y="244" width="22" height="16" fill="${P.blue}"/>${label(60, 257, `ab ${fmtDe(grenze)} %`, "lbl tiny", "start")}<rect x="190" y="244" width="22" height="16" fill="var(--soft)" stroke="var(--line)"/>${label(220, 257, `unter ${fmtDe(grenze)} %`, "lbl tiny", "start")}`,
    );
  },
  readout: (s) => {
    const n = dunkleKreise(num(s, "grenze"));
    return `${n} von 6 Kreisen erscheinen dunkel. Die Werte reichen unverändert von 58 % bis 74 %; nur die Klassengrenze entscheidet, ob die Karte „hohe“ oder „niedrige“ Beteiligung suggeriert.`;
  },
  goals: (s) => {
    const n = dunkleKreise(num(s, "grenze"));
    return [
      { text: "Lass die Karte überwiegend dunkel wirken (mindestens 4 Kreise).", met: n >= 4 },
      { text: "Lass nur einen einzigen Kreis hervortreten.", met: n === 1 },
      { text: "Teile die Kreise genau in zwei gleich große Klassen.", met: n === 3 },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 2 · Wehrhafte Demokratie: Parteiverbot und Finanzierungsausschluss */
/* ------------------------------------------------------------------ */

export type ParteiErgebnis = "verbot" | "finanzierung" | "keine";

/**
 * Art. 21 Abs. 2 GG in der Auslegung des BVerfG (2017): Ziele gegen die
 * freiheitliche demokratische Grundordnung, planvolles Hinarbeiten und
 * konkrete Anhaltspunkte von Gewicht, dass der Erfolg möglich erscheint
 * (Potentialität). Art. 21 Abs. 3 GG verlangt keine Potentialität.
 */
export function pruefePartei(params: {
  ziele: string;
  planvoll: boolean;
  gewicht: string;
}): ParteiErgebnis {
  if (params.ziele !== "feindlich" || !params.planvoll) return "keine";
  return params.gewicht === "potenzial" ? "verbot" : "finanzierung";
}

const parteiverbot: LabDef = {
  title: "Parteiverbot vor dem Bundesverfassungsgericht",
  prompt:
    "Stelle die Merkmale einer Modellpartei ein. Nur das Bundesverfassungsgericht entscheidet, auf Antrag von Bundestag, Bundesrat oder Bundesregierung.",
  init: () => ({ ziele: "treu", planvoll: false, gewicht: "gering" }),
  controls: () => [
    choice("ziele", "Ziele der Partei", [
      ["treu", "im Rahmen des Grundgesetzes"],
      ["feindlich", "gegen die freiheitliche demokratische Grundordnung"],
    ]),
    { type: "toggle", key: "planvoll", label: "arbeitet planvoll und organisiert auf diese Ziele hin" },
    choice("gewicht", "Gewicht der Partei", [
      ["gering", "kaum Aussicht, die Ziele zu erreichen"],
      ["potenzial", "konkrete Anhaltspunkte, dass Erfolg möglich ist"],
    ]),
  ],
  draw: (s) => {
    const result = pruefePartei({
      ziele: str(s, "ziele"),
      planvoll: bool(s, "planvoll"),
      gewicht: str(s, "gewicht"),
    });
    const steps: Array<[string, boolean]> = [
      ["1 · Ziele gegen die FDGO?", str(s, "ziele") === "feindlich"],
      ["2 · Planvolles Hinarbeiten?", bool(s, "planvoll")],
      ["3 · Potentialität?", str(s, "gewicht") === "potenzial"],
    ];
    const boxes = steps
      .map(([text, ok], i) => {
        const y = 14 + i * 62;
        return (
          panel(14, y, 250, 48) +
          `<circle cx="38" cy="${y + 24}" r="12" fill="${ok ? P.green : P.red}"/>` +
          label(38, y + 29, ok ? "✓" : "✗", "lbl small on-dark strong") +
          label(60, y + 29, text, "lbl small strong", "start") +
          (i < 2 ? arrow(139, y + 50, 139, y + 60) : "")
        );
      })
      .join("");
    const out: Record<ParteiErgebnis, [string, string, string]> = {
      verbot: ["Verbot möglich", "Art. 21 Abs. 2 GG", P.red],
      finanzierung: ["Kein Verbot, aber", "Ausschluss von staatlicher\nFinanzierung (Abs. 3)", P.amber],
      keine: ["Keine Maßnahme", "Parteienprivileg:\nauch Kritik ist geschützt", P.green],
    };
    const [head, body, colour] = out[result];
    return svg(
      470,
      206,
      "Prüfschema für ein Parteiverbot",
      `${boxes}${arrow(268, 100, 296, 100)}<rect x="300" y="44" width="156" height="112" rx="14" fill="${colour}"/>${labels(378, 80, head, "lbl small on-dark strong", "middle", 16)}${labels(378, 108, body, "lbl tiny on-dark", "middle", 15)}`,
    );
  },
  readout: (s) => {
    const result = pruefePartei({
      ziele: str(s, "ziele"),
      planvoll: bool(s, "planvoll"),
      gewicht: str(s, "gewicht"),
    });
    if (result === "verbot")
      return "Alle drei Merkmale liegen vor: Das Bundesverfassungsgericht kann die Partei für verfassungswidrig erklären und auflösen.";
    if (result === "finanzierung")
      return "So entschied das Gericht 2017 über die NPD: verfassungsfeindlich, aber zu schwach für ein Verbot. Seit 2017 erlaubt Art. 21 Abs. 3 GG den Ausschluss von der staatlichen Finanzierung; 2024 traf er die Partei „Die Heimat“.";
    return "Ohne verfassungsfeindliche Ziele und planvolles Hinarbeiten gibt es keine Maßnahme. Das Parteienprivileg schützt auch radikale Kritik, solange sie die Grundordnung nicht beseitigen will.";
  },
  goals: (s) => {
    const result = pruefePartei({
      ziele: str(s, "ziele"),
      planvoll: bool(s, "planvoll"),
      gewicht: str(s, "gewicht"),
    });
    return [
      { text: "Erfülle alle Voraussetzungen für ein Verbot.", met: result === "verbot" },
      { text: "Bilde den NPD-Fall von 2017 nach: verfassungsfeindlich, aber kein Verbot.", met: result === "finanzierung" },
      {
        text: "Finde eine Partei mit verfassungsfeindlichen Zielen, gegen die keine Maßnahme greift.",
        met: str(s, "ziele") === "feindlich" && result === "keine",
      },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 2 · Gesetzgebung: Einspruchs- und Zustimmungsgesetz (Art. 77 GG) */
/* ------------------------------------------------------------------ */

/**
 * The Vermittlungsausschuss has already met without result. A Zustimmungsgesetz
 * fails without the Bundesrat's consent. Against an Einspruch the Bundestag
 * needs the majority of its members (Art. 77 Abs. 4 Satz 1); against an
 * Einspruch carried by two thirds it needs two thirds of the votes cast,
 * at least the majority of its members (Satz 2). The option "zweidrittel"
 * therefore always includes the majority of the members.
 */
export function gesetzErgebnis(params: {
  art: string;
  bundesrat: string;
  bundestag: string;
}): "zustande" | "gescheitert" {
  const { art, bundesrat, bundestag } = params;
  if (bundesrat === "zustimmung") return "zustande";
  if (art === "zustimmung") return "gescheitert";
  if (bundesrat === "einspruch") return bundestag === "keine" ? "gescheitert" : "zustande";
  return bundestag === "zweidrittel" ? "zustande" : "gescheitert";
}

const gesetz: LabDef = {
  title: "Der Bundesrat im Gesetzgebungsverfahren",
  prompt:
    "Der Bundestag hat ein Gesetz beschlossen, der Vermittlungsausschuss fand keinen Kompromiss. Wähle die Art des Gesetzes, die Haltung des Bundesrates und die Mehrheit, die der Bundestag aufbringt.",
  init: () => ({ art: "einspruch", bundesrat: "zustimmung", bundestag: "keine" }),
  controls: () => [
    choice("art", "Art des Gesetzes", [
      ["einspruch", "Einspruchsgesetz"],
      ["zustimmung", "Zustimmungsgesetz"],
    ]),
    choice("bundesrat", "Bundesrat", [
      ["zustimmung", "stimmt zu / legt keinen Einspruch ein"],
      ["einspruch", "lehnt mit Mehrheit seiner Stimmen ab"],
      ["einspruch23", "lehnt mit zwei Dritteln ab"],
    ]),
    choice("bundestag", "Bundestag weist zurück mit", [
      ["keine", "keiner besonderen Mehrheit"],
      ["kanzler", "Mehrheit seiner Mitglieder"],
      ["zweidrittel", "zwei Dritteln der Abstimmenden, mindestens der Mehrheit der Mitglieder"],
    ]),
  ],
  draw: (s) => {
    const result = gesetzErgebnis({
      art: str(s, "art"),
      bundesrat: str(s, "bundesrat"),
      bundestag: str(s, "bundestag"),
    });
    const brNo = str(s, "bundesrat") !== "zustimmung";
    const ok = result === "zustande";
    return svg(
      480,
      200,
      "Weg eines Gesetzes durch Bundestag und Bundesrat",
      panel(10, 20, 130, 70) +
        label(75, 50, "Bundestag", "lbl strong") +
        label(75, 72, "beschließt", "lbl small") +
        arrow(142, 55, 178, 55) +
        `<rect x="180" y="20" width="130" height="70" rx="14" fill="${brNo ? P.red : P.green}"/>` +
        label(245, 50, "Bundesrat", "lbl strong on-dark") +
        label(245, 72, brNo ? "lehnt ab" : "billigt", "lbl small on-dark") +
        arrow(312, 55, 348, 55) +
        `<rect x="350" y="20" width="120" height="70" rx="14" fill="${ok ? P.teal : "var(--soft)"}" stroke="var(--line)"/>` +
        label(410, 50, "Gesetz", ok ? "lbl strong on-dark" : "lbl strong") +
        label(410, 72, ok ? "kommt zustande" : "gescheitert", ok ? "lbl small on-dark" : "lbl small") +
        (brNo && str(s, "art") === "einspruch"
          ? `<path d="M245 92 Q245 150 75 150 L75 96" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="6 5"/>` +
            label(160, 172, "Zurückweisung des Einspruchs durch den Bundestag", "lbl tiny strong")
          : "") +
        label(240, 194, str(s, "art") === "zustimmung" ? "Zustimmungsgesetz: Der Bundesrat hat ein absolutes Veto." : "Einspruchsgesetz: Der Bundestag hat das letzte Wort.", "lbl tiny"),
    );
  },
  readout: (s) => {
    const art = str(s, "art");
    const br = str(s, "bundesrat");
    const bt = str(s, "bundestag");
    const result = gesetzErgebnis({ art, bundesrat: br, bundestag: bt });
    if (br === "zustimmung") return "Der Bundesrat billigt das Gesetz. Es kann ausgefertigt und verkündet werden.";
    if (art === "zustimmung")
      return "Ohne Zustimmung des Bundesrates scheitert ein Zustimmungsgesetz, gleich welche Mehrheit der Bundestag hat.";
    if (result === "zustande")
      return br === "einspruch23"
        ? "Gegen einen mit zwei Dritteln beschlossenen Einspruch braucht der Bundestag zwei Drittel der Abstimmenden, mindestens die Mehrheit seiner Mitglieder. Beides ist erreicht; das Gesetz kommt zustande."
        : bt === "kanzler"
          ? "Der Bundestag weist den Einspruch mit der Mehrheit seiner Mitglieder zurück. Das Gesetz kommt zustande."
          : "Nötig wäre nur die Mehrheit der Mitglieder des Bundestages; die gewählte Mehrheit schließt sie ein. Das Gesetz kommt zustande.";
    return br === "einspruch23" && bt === "kanzler"
      ? "Die Mehrheit der Mitglieder reicht hier nicht: Ein mit zwei Dritteln beschlossener Einspruch verlangt auch im Bundestag zwei Drittel."
      : "Der Einspruch bleibt bestehen, weil der Bundestag ihn nicht mit der nötigen Mehrheit zurückweist.";
  },
  goals: (s) => {
    const art = str(s, "art");
    const br = str(s, "bundesrat");
    const bt = str(s, "bundestag");
    const result = gesetzErgebnis({ art, bundesrat: br, bundestag: bt });
    return [
      { text: "Lass ein Zustimmungsgesetz am Bundesrat scheitern.", met: art === "zustimmung" && result === "gescheitert" },
      { text: "Setze ein Einspruchsgesetz gegen den Bundesrat durch.", met: art === "einspruch" && br !== "zustimmung" && result === "zustande" },
      {
        text: "Zeige, dass die Mehrheit der Mitglieder des Bundestages einmal nicht genügt.",
        met: art === "einspruch" && br === "einspruch23" && bt === "kanzler",
      },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 2 · Kontrolle: Minderheitenrechte der Opposition                  */
/* ------------------------------------------------------------------ */

/** Gesetzliche Mitgliederzahl des Bundestages nach § 1 BWahlG (seit 2025). */
export const BUNDESTAG_SITZE = 630;
export const SCHWELLEN = {
  /** § 10 und § 76 GO-BT: fünf vom Hundert der Mitglieder. */
  fraktion: Math.ceil(BUNDESTAG_SITZE * 0.05),
  /** Art. 44 Abs. 1 und Art. 94 Abs. 1 Nr. 2 GG (Fassung seit 2024): ein Viertel der Mitglieder. */
  viertel: Math.ceil(BUNDESTAG_SITZE / 4),
  /** Art. 39 Abs. 3 Satz 3 GG: ein Drittel der Mitglieder. */
  drittel: Math.ceil(BUNDESTAG_SITZE / 3),
} as const;

const opposition: LabDef = {
  title: "Was kann die Opposition erzwingen?",
  prompt:
    "Lege fest, wie viele der 630 Abgeordneten gemeinsam ein Kontrollrecht beantragen. Einige Rechte hängen an Mindestzahlen aus Grundgesetz und Geschäftsordnung.",
  init: () => ({ sitze: 20 }),
  controls: () => [range("sitze", "Abgeordnete der Opposition", 0, 315, 1)],
  draw: (s) => {
    const sitze = num(s, "sitze");
    const rows: Array<[string, number]> = [
      ["Fraktion: Große und Kleine Anfragen", SCHWELLEN.fraktion],
      ["Viertel: Untersuchungsausschuss, Normenkontrolle", SCHWELLEN.viertel],
      ["Drittel: Einberufung des Bundestages", SCHWELLEN.drittel],
    ];
    return svg(
      480,
      230,
      `${fmtDe(sitze)} von 630 Abgeordneten`,
      barRow(18, 36, 444, sitze / 315, P.plum, "Opposition", `${fmtDe(sitze)} Sitze`) +
        rows
          .map(([text, needed], i) => {
            const y = 82 + i * 48;
            const ok = sitze >= needed;
            return (
              `<rect x="18" y="${y}" width="444" height="38" rx="10" fill="${ok ? P.green : "var(--soft)"}" stroke="var(--line)"/>` +
              label(32, y + 24, (ok ? "✓ " : "○ ") + text, ok ? "lbl small on-dark strong" : "lbl small", "start") +
              label(450, y + 24, `ab ${fmtDe(needed)}`, ok ? "lbl tiny on-dark" : "lbl tiny", "end")
            );
          })
          .join(""),
    );
  },
  readout: (s) => {
    const sitze = num(s, "sitze");
    const rights = [
      sitze >= SCHWELLEN.fraktion ? "Anfragen" : "",
      sitze >= SCHWELLEN.viertel ? "Untersuchungsausschuss und abstrakte Normenkontrolle" : "",
      sitze >= SCHWELLEN.drittel ? "Einberufung einer Sitzung" : "",
    ].filter(Boolean);
    return `${fmtDe(sitze)} Abgeordnete sind ${fmtDe((100 * sitze) / BUNDESTAG_SITZE, 1)} % der Mitglieder. ${rights.length ? `Erzwingbar: ${rights.join(", ")}.` : "Allein lässt sich keines dieser Minderheitenrechte erzwingen; Fragen an die Regierung kann aber jede einzelne Abgeordnete und jeder Abgeordnete stellen."}`;
  },
  goals: (s) => {
    const sitze = num(s, "sitze");
    return [
      { text: `Erreiche Fraktionsstärke (${SCHWELLEN.fraktion} Abgeordnete).`, met: sitze >= SCHWELLEN.fraktion },
      { text: "Ermögliche einen Untersuchungsausschuss.", met: sitze >= SCHWELLEN.viertel },
      { text: "Erzwinge die Einberufung des Bundestages.", met: sitze >= SCHWELLEN.drittel },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 2 · Parteien: ein Positionsvergleich nach dem Wahl-O-Mat-Prinzip  */
/* ------------------------------------------------------------------ */

export const THESEN = [
  "Höhere Einkommen sollen stärker besteuert werden.",
  "Klimaschutz soll Vorrang vor niedrigen Energiepreisen haben.",
  "Die Polizei soll mehr Befugnisse zur Überwachung erhalten.",
  "Deutschland soll mehr Entscheidungen auf die EU übertragen.",
] as const;
type Antwort = "ja" | "neutral" | "nein";
/** Fictional model parties; they stand for no real party. */
export const MODELLPARTEIEN: Array<{ name: string; colour: string; pos: Antwort[] }> = [
  { name: "Partei Nord", colour: P.teal, pos: ["ja", "ja", "nein", "ja"] },
  { name: "Partei Süd", colour: P.amber, pos: ["nein", "nein", "ja", "nein"] },
  { name: "Partei Ost", colour: P.plum, pos: ["ja", "nein", "ja", "neutral"] },
  { name: "Partei West", colour: P.blue, pos: ["nein", "ja", "neutral", "ja"] },
];

/** Wahl-O-Mat rule: equal answer 2 points, one side neutral 1 point, opposite 0. */
export function uebereinstimmung(antworten: Antwort[], pos: Antwort[]): number {
  const points = antworten.reduce((sum, a, i) => {
    if (a === pos[i]) return sum + 2;
    if (a === "neutral" || pos[i] === "neutral") return sum + 1;
    return sum;
  }, 0);
  return Math.round((100 * points) / (2 * antworten.length));
}

const antwortenAus = (s: Record<string, unknown>): Antwort[] =>
  THESEN.map((_, i) => String(s[`t${i}`]) as Antwort);

const kompass: LabDef = {
  title: "Positionen vergleichen",
  prompt:
    "Beantworte vier Thesen. Das Modell vergleicht deine Antworten mit vier erfundenen Parteien nach der Rechenregel des Wahl-O-Mat. Es ersetzt keinen Blick in echte Wahlprogramme.",
  init: () => ({ t0: "ja", t1: "ja", t2: "ja", t3: "nein" }),
  controls: () =>
    THESEN.map((these, i) =>
      choice(`t${i}`, these, [
        ["ja", "stimme zu"],
        ["neutral", "neutral"],
        ["nein", "stimme nicht zu"],
      ]),
    ),
  draw: (s) => {
    const a = antwortenAus(s);
    return svg(
      480,
      60 * MODELLPARTEIEN.length,
      "Übereinstimmung mit vier Modellparteien",
      MODELLPARTEIEN.map((p, i) => {
        const value = uebereinstimmung(a, p.pos);
        return barRow(18, 34 + i * 60, 444, value / 100, p.colour, p.name, `${fmtDe(value)} %`);
      }).join(""),
    );
  },
  readout: (s) => {
    const a = antwortenAus(s);
    const values = MODELLPARTEIEN.map((p) => uebereinstimmung(a, p.pos));
    const best = Math.max(...values);
    const leaders = MODELLPARTEIEN.filter((_, i) => values[i] === best).map((p) => p.name);
    return `Höchste Übereinstimmung: ${leaders.join(" und ")} mit ${fmtDe(best)} %. Gewichtung, Glaubwürdigkeit und Kandidierende berücksichtigt die Rechnung nicht.`;
  },
  goals: (s) => {
    const a = antwortenAus(s);
    const values = MODELLPARTEIEN.map((p) => uebereinstimmung(a, p.pos));
    const best = Math.max(...values);
    return [
      { text: "Stimme mit einer Modellpartei vollständig überein.", met: best === 100 },
      {
        text: "Erzeuge einen Gleichstand an der Spitze.",
        met: values.filter((v) => v === best).length >= 2,
      },
      { text: "Antworte so, dass keine Partei über 50 % kommt.", met: best <= 50 },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 2 · Wahlrecht 2023: Zweitstimmendeckung                          */
/* ------------------------------------------------------------------ */

/** § 6 BWahlG (2023): Wahlkreissitze nur, soweit Zweitstimmen sie decken. */
export function verteileSitze(zweit: number, wahlkreise: number) {
  const direkt = Math.min(zweit, wahlkreise);
  return { direkt, liste: zweit - direkt, ohneSitz: wahlkreise - direkt };
}

const zweitstimme: LabDef = {
  title: "Zweitstimmendeckung",
  prompt:
    "Eine Modellpartei gewinnt in einem Land einige Wahlkreise. Wie viele Sitze ihr dort zustehen, bestimmen die Zweitstimmen. Verändere beide Werte.",
  init: () => ({ zweit: 6, wahlkreise: 4 }),
  controls: () => [
    range("zweit", "Sitze nach Zweitstimmen", 0, 10),
    range("wahlkreise", "gewonnene Wahlkreise", 0, 10),
  ],
  draw: (s) => {
    const { direkt, liste, ohneSitz } = verteileSitze(num(s, "zweit"), num(s, "wahlkreise"));
    const seats =
      Array.from({ length: direkt }, (): string => P.plum)
        .concat(Array.from({ length: liste }, (): string => P.teal))
        .map(
          (colour, i) =>
            `<circle cx="${40 + i * 42}" cy="70" r="16" fill="${colour}"/>`,
        )
        .join("") || label(240, 76, "keine Sitze", "lbl small");
    const lost = Array.from(
      { length: ohneSitz },
      (_, i) =>
        person(40 + i * 42, 162, 0.7, "cloth-b") +
        `<path d="M${26 + i * 42} 132l28 28M${54 + i * 42} 132l-28 28" stroke="var(--danger)" stroke-width="3"/>`,
    ).join("");
    return svg(
      480,
      206,
      "Sitzverteilung einer Modellpartei in einem Land",
      label(18, 30, "Sitze im Bundestag", "lbl small strong", "start") +
        seats +
        label(18, 118, "Wahlkreissieger ohne Sitz", "lbl small strong", "start") +
        (lost || label(240, 160, "niemand", "lbl small")) +
        `<circle cx="300" cy="192" r="7" fill="${P.plum}"/>` +
        label(312, 197, "Wahlkreis", "lbl tiny", "start") +
        `<circle cx="390" cy="192" r="7" fill="${P.teal}"/>` +
        label(402, 197, "Landesliste", "lbl tiny", "start"),
    );
  },
  readout: (s) => {
    const { direkt, liste, ohneSitz } = verteileSitze(num(s, "zweit"), num(s, "wahlkreise"));
    return (
      `${fmtDe(direkt)} Sitze über Wahlkreise, ${fmtDe(liste)} über die Landesliste.` +
      (ohneSitz
        ? ` ${fmtDe(ohneSitz)} Wahlkreissieger mit den schwächsten Erststimmenanteilen erhalten keinen Sitz, weil die Zweitstimmen sie nicht decken. Überhang- und Ausgleichsmandate gibt es seit der Reform von 2023 nicht mehr.`
        : " Alle Wahlkreissieger der Partei sind durch Zweitstimmen gedeckt.")
    );
  },
  goals: (s) => {
    const zweit = num(s, "zweit");
    const wk = num(s, "wahlkreise");
    const { ohneSitz } = verteileSitze(zweit, wk);
    return [
      { text: "Lass einen Wahlkreissieger ohne Sitz bleiben.", met: ohneSitz > 0 },
      { text: "Besetze alle Sitze der Partei genau mit Wahlkreissiegern.", met: wk === zweit && zweit > 0 },
      { text: "Gib der Partei Sitze nur über die Landesliste.", met: wk === 0 && zweit > 0 },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 3 · Soziale Ungleichheit: die Armutsgefährdungsschwelle          */
/* ------------------------------------------------------------------ */

export const HAUSHALTE = [900, 1200, 1500, 1800, 2100, 2400, 2700, 3200] as const;

export function armutsSchwelle(spitze: number, basis: string) {
  const all = [...HAUSHALTE, spitze].sort((x, y) => x - y);
  const median = all[Math.floor(all.length / 2)];
  const mittel = all.reduce((sum, v) => sum + v, 0) / all.length;
  const schwelle = 0.6 * (basis === "median" ? median : mittel);
  return { median, mittel, schwelle, unter: all.filter((v) => v < schwelle).length, all };
}

const armut: LabDef = {
  title: "Wo liegt die Armutsgefährdungsschwelle?",
  prompt:
    "Neun Modellhaushalte, Nettoäquivalenzeinkommen pro Monat. Als armutsgefährdet gilt, wer weniger als 60 % des mittleren Einkommens hat. Ändere das Spitzeneinkommen und die Bezugsgröße.",
  init: () => ({ spitze: 3200, basis: "mittel" }),
  controls: () => [
    range("spitze", "Einkommen des reichsten Haushalts", 3200, 12000, 400, " €"),
    choice("basis", "Bezugsgröße", [
      ["mittel", "arithmetisches Mittel"],
      ["median", "Median (amtlich)"],
    ]),
  ],
  draw: (s) => {
    const { schwelle, all } = armutsSchwelle(num(s, "spitze"), str(s, "basis"));
    const max = 12000;
    const x = (v: number) => 30 + (420 * v) / max;
    const dots = all
      .map((v, i) => {
        const below = v < schwelle;
        return (
          `<circle cx="${x(v).toFixed(1)}" cy="${60 + (i % 3) * 26}" r="9" fill="${below ? P.red : P.teal}"/>`
        );
      })
      .join("");
    return svg(
      480,
      190,
      "Einkommen der neun Modellhaushalte und Schwelle",
      `<line x1="30" y1="150" x2="450" y2="150" stroke="currentColor" stroke-width="2"/>` +
        [0, 3000, 6000, 9000, 12000]
          .map((v) => label(x(v), 170, `${fmtDe(v)} €`, "lbl tiny"))
          .join("") +
        `<line x1="${x(schwelle).toFixed(1)}" y1="30" x2="${x(schwelle).toFixed(1)}" y2="150" stroke="var(--danger)" stroke-width="3" stroke-dasharray="6 4"/>` +
        label(x(schwelle) + 8, 26, `Schwelle ${fmtDe(schwelle)} €`, "lbl tiny strong", "start") +
        dots,
    );
  },
  readout: (s) => {
    const { median, mittel, schwelle, unter } = armutsSchwelle(num(s, "spitze"), str(s, "basis"));
    return `Median ${fmtDe(median)} €, Mittelwert ${fmtDe(mittel)} €. Schwelle: 60 % davon = ${fmtDe(schwelle)} €. ${fmtDe(unter)} von 9 Haushalten liegen darunter (${fmtDe((100 * unter) / 9)} %).`;
  },
  goals: (s) => {
    const spitze = num(s, "spitze");
    const basis = str(s, "basis");
    const { unter } = armutsSchwelle(spitze, basis);
    return [
      { text: "Berechne die Schwelle nach dem amtlichen Maßstab.", met: basis === "median" },
      {
        text: "Lass nach dem Mittelwert ein Drittel der Haushalte armutsgefährdet erscheinen.",
        met: basis === "mittel" && unter === 3,
      },
      {
        text: "Prüfe beim höchsten Spitzeneinkommen, was der Median anzeigt.",
        met: basis === "median" && spitze === 12000,
      },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 5 · UNO: Abstimmung im Sicherheitsrat (Art. 27 Abs. 3 UN-Charta)  */
/* ------------------------------------------------------------------ */

export const STAENDIGE = ["China", "Frankreich", "Russland", "USA", "Vereinigtes Königreich"] as const;
const KUERZEL = ["CN", "FR", "RU", "US", "UK"] as const;

/**
 * Substantive decisions need nine affirmative votes including the concurring
 * votes of the permanent members; by long practice an abstention of a
 * permanent member is no veto.
 */
export function sicherheitsratErgebnis(staendig: string[], nichtstaendigJa: number) {
  const ja = staendig.filter((v) => v === "ja").length + nichtstaendigJa;
  const veto = staendig.some((v) => v === "nein");
  return { ja, veto, angenommen: ja >= 9 && !veto };
}

const stimmenAus = (s: Record<string, unknown>) => STAENDIGE.map((_, i) => String(s[`p${i}`]));

const sicherheitsrat: LabDef = {
  title: "Abstimmung im Sicherheitsrat",
  prompt:
    "Ein Resolutionsentwurf liegt vor. Stelle die Stimmen der fünf ständigen Mitglieder und die Ja-Stimmen der zehn gewählten Mitglieder ein.",
  init: () => ({ p0: "ja", p1: "ja", p2: "ja", p3: "ja", p4: "ja", e: 6 }),
  controls: () => [
    ...STAENDIGE.map((name, i) =>
      choice(`p${i}`, name, [
        ["ja", "Ja"],
        ["enthaltung", "Enthaltung"],
        ["nein", "Nein"],
      ]),
    ),
    range("e", "Ja-Stimmen der zehn gewählten Mitglieder", 0, 10),
  ],
  draw: (s) => {
    const stimmen = stimmenAus(s);
    const e = num(s, "e");
    const { ja, angenommen } = sicherheitsratErgebnis(stimmen, e);
    const colourOf = (v: string) => (v === "ja" ? P.green : v === "nein" ? P.red : P.amber);
    const p5 = stimmen
      .map((v, i) => {
        const angle = Math.PI * (0.15 + (0.7 * i) / 4);
        const x = 240 - 150 * Math.cos(angle);
        const y = 150 - 110 * Math.sin(angle);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="${colourOf(v)}"/>` + label(x, y + 5, KUERZEL[i], "lbl tiny on-dark strong");
      })
      .join("");
    const e10 = Array.from({ length: 10 }, (_, i) => {
      const x = 60 + i * 40;
      return `<rect x="${x - 13}" y="176" width="26" height="26" rx="6" fill="${i < e ? P.green : "var(--soft)"}" stroke="var(--line)"/>`;
    }).join("");
    return svg(
      480,
      214,
      "Sitzordnung: fünf ständige und zehn gewählte Mitglieder",
      `<path d="M90 150 A150 110 0 0 1 390 150" fill="none" stroke="var(--line)" stroke-width="2"/>${p5}${e10}` +
        `<rect x="185" y="96" width="110" height="52" rx="12" fill="${angenommen ? P.teal : P.red}"/>` +
        label(240, 118, angenommen ? "angenommen" : "abgelehnt", "lbl small on-dark strong") +
        label(240, 138, `${fmtDe(ja)} von 15 Ja`, "lbl tiny on-dark"),
    );
  },
  readout: (s) => {
    const stimmen = stimmenAus(s);
    const { ja, veto, angenommen } = sicherheitsratErgebnis(stimmen, num(s, "e"));
    if (angenommen)
      return `${fmtDe(ja)} Ja-Stimmen und kein Veto: Die Resolution ist angenommen.${stimmen.includes("enthaltung") ? " Eine Enthaltung eines ständigen Mitglieds gilt nach jahrzehntelanger Praxis nicht als Veto." : ""}`;
    if (veto)
      return `Ein ständiges Mitglied stimmt mit Nein: Das ist ein Veto. Die Resolution scheitert trotz ${fmtDe(ja)} Ja-Stimmen.`;
    return `Nur ${fmtDe(ja)} Ja-Stimmen: Nötig sind mindestens 9 von 15.`;
  },
  goals: (s) => {
    const stimmen = stimmenAus(s);
    const { ja, veto, angenommen } = sicherheitsratErgebnis(stimmen, num(s, "e"));
    return [
      { text: "Lass eine Resolution trotz Enthaltung eines ständigen Mitglieds passieren.", met: angenommen && stimmen.includes("enthaltung") },
      { text: "Lass eine Resolution mit mindestens 9 Ja-Stimmen an einem Veto scheitern.", met: veto && ja >= 9 },
      { text: "Lass eine Resolution ohne Veto an zu wenigen Ja-Stimmen scheitern.", met: !veto && ja < 9 },
    ];
  },
};

/* ------------------------------------------------------------------ */
/* LB 5 · Bevölkerung: natürliches Wachstum                            */
/* ------------------------------------------------------------------ */

/** Natural growth in percent per year from birth and death rates per 1 000. */
export const wachstum = (geburten: number, sterbe: number) => (geburten - sterbe) / 10;

const transition: LabDef = {
  title: "Geburten, Sterbefälle, Wachstum",
  prompt:
    "Stelle Geburten- und Sterberate (je 1 000 Einwohner und Jahr) eines Modelllandes ein. Die Kurve zeigt die Bevölkerung in 50 Jahren, wenn die Raten gleich bleiben und niemand zu- oder abwandert.",
  init: () => ({ geburten: 20, sterbe: 10 }),
  controls: () => [
    range("geburten", "Geburtenrate", 8, 40, 2, " ‰"),
    range("sterbe", "Sterberate", 6, 30, 2, " ‰"),
  ],
  draw: (s) => {
    const r = wachstum(num(s, "geburten"), num(s, "sterbe")) / 100;
    const points = Array.from({ length: 11 }, (_, i) => {
      const t = i * 5;
      const value = 100 * (1 + r) ** t;
      return [40 + i * 40, 190 - Math.min(160, (value / 400) * 160)] as const;
    });
    const end = 100 * (1 + r) ** 50;
    return svg(
      480,
      220,
      "Bevölkerungsentwicklung über 50 Jahre",
      `<line x1="40" y1="190" x2="450" y2="190" stroke="currentColor" stroke-width="2"/><line x1="40" y1="30" x2="40" y2="190" stroke="currentColor" stroke-width="2"/>` +
        `<line x1="40" y1="150" x2="450" y2="150" stroke="var(--line)" stroke-dasharray="4 4"/>` +
        label(36, 154, "100", "lbl tiny", "end") +
        label(36, 34, "400", "lbl tiny", "end") +
        label(245, 212, "Jahre 0 bis 50", "lbl tiny") +
        `<polyline points="${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}" fill="none" stroke="${r > 0 ? P.teal : r < 0 ? P.red : P.amber}" stroke-width="4"/>` +
        label(440, 24, `nach 50 Jahren: ${fmtDe(end)}`, "lbl small strong", "end"),
    );
  },
  readout: (s) => {
    const g = num(s, "geburten");
    const d = num(s, "sterbe");
    const w = wachstum(g, d);
    const base = `Natürliche Wachstumsrate: (${fmtDe(g)} ‰ − ${fmtDe(d)} ‰) = ${fmtDe(w, 1)} % pro Jahr.`;
    if (w > 0) return `${base} Nach der 70er-Regel verdoppelt sich die Bevölkerung in etwa ${fmtDe(70 / w)} Jahren.`;
    if (w < 0) return `${base} Ohne Zuwanderung schrumpft die Bevölkerung.`;
    return `${base} Die Bevölkerung bleibt ohne Wanderungen gleich groß.`;
  },
  goals: (s) => {
    const w = wachstum(num(s, "geburten"), num(s, "sterbe"));
    return [
      { text: "Stelle ein Wachstum von mindestens 2 % pro Jahr ein, wie in der zweiten Phase des Übergangs.", met: w >= 2 },
      { text: "Erreiche Nullwachstum.", met: w === 0 },
      { text: "Lass die Bevölkerung ohne Zuwanderung schrumpfen.", met: w < 0 },
    ];
  },
};

export const LABS: Record<LabKind, LabDef> = {
  achse,
  karte,
  parteiverbot,
  gesetz,
  opposition,
  kompass,
  zweitstimme,
  armut,
  sicherheitsrat,
  transition,
};
