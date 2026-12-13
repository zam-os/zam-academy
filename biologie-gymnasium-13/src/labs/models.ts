import { P } from "../figures/draw";
import { glyph } from "../figures/glyphs";
import { choice, fmtDe as fmt, range, type LabControl, type LabDef, type LabState } from "./core";
import { labSvg, tx, type LabBar } from "./frame";

const path = (points: string, color: string = P.blue) =>
  `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`;
const icon = (name: string, x: number) => `<g transform="translate(${x} 83)">${glyph(name)}</g>`;
const pair = (a: string, b: string, caption: string) =>
  icon(a, 105) +
  path("180,83 246,83 235,74 246,83 235,92", P.teal) +
  icon(b, 330) +
  tx(215, 182, caption);
const toggle = (id: string, label: string) =>
  choice(id, label, [
    ["nein", "Nein"],
    ["ja", "Ja"],
  ]);
const slider = (key: string, label: string, min: number, max: number, step = 1, unit = "") =>
  range(key, label, min, max, step, (v) => fmt(v) + unit);

// The vertical scale stays constant across controls. The dot shows the selected input.
function plot(
  f: (x: number) => number,
  x: number,
  maxX: number,
  maxY: number,
  label: string,
  minY = 0,
) {
  const px = (v: number) => 60 + (v * 340) / maxX;
  const py = (v: number) => 155 - (130 * (v - minY)) / (maxY - minY);
  return (
    path("60,22 60,155 406,155", P.line) +
    tx(48, 30, fmt(maxY), "lbl tiny", "end") +
    tx(48, 159, fmt(minY), "lbl tiny", "end") +
    tx(60, 174, "0") +
    tx(400, 174, fmt(maxX)) +
    tx(227, 195, label) +
    path(
      Array.from({ length: 121 }, (_, i) => {
        const v = (i * maxX) / 120;
        return `${px(v)},${py(f(v))}`;
      }).join(" "),
    ) +
    `<circle cx="${px(x)}" cy="${py(f(x))}" r="7" stroke="var(--surface)" stroke-width="2" fill="${P.red}"/>`
  );
}

interface View {
  scene: string;
  bars: LabBar[];
  unit: string;
  message: string;
  reached: [boolean, boolean, boolean];
}
function model(
  kind: string,
  title: string,
  prompt: string,
  start: LabState,
  controls: LabControl[],
  targets: [string, string, string],
  compute: (s: LabState) => View,
): LabDef {
  return {
    title,
    prompt,
    init: () => ({ ...start }),
    controls: () => controls,
    goals: (s) => {
      const v = compute(s);
      return targets.map((text, i) => ({ text, met: v.reached[i] }));
    },
    draw: (s) => {
      const v = compute(s);
      return labSvg(kind, title, "Vereinfachtes Modell · " + v.message, v.scene, v.bars, v.unit);
    },
    readout: (s) => compute(s).message,
  };
}

// A two-ion Goldman approximation at body temperature. Relative Na permeability is 0.04.
export const resting = (outside: number) =>
  61.5 * Math.log10((outside + 0.04 * 145) / (140 + 0.04 * 15));
export const ruhe = model(
  "ruhe",
  "Kalium außen und Ruhepotential",
  "Variiere nur die äußere K⁺-Konzentration. Innen bleiben 140 mmol/l K⁺. Das Zwei-Ionen-Modell gewichtet Na⁺ mit 0,04 und lässt Chlorid weg.",
  { k: 5 },
  [slider("k", "K⁺ außen", 1, 30, 1, " mmol/l")],
  ["Senke K⁺ auf 2 mmol/l.", "Verdopple den Startwert.", "Erreiche ein Potential über −40 mV."],
  (s) => {
    const k = Number(s.k),
      v = resting(k);
    return {
      scene: plot(resting, k, 30, 0, "K⁺ außen (mmol/l) → Spannung (mV)", -90),
      bars: [
        ["K⁺ außen", k, P.teal],
        ["K⁺ außen zu Beginn", 5, P.amber],
      ],
      unit: "mmol/l",
      message: `Innen gegen außen: ${fmt(v, 1)} mV. Mehr K⁺ außen schwächt den Auswärtsantrieb.`,
      reached: [k === 2, k === 10, v > -40],
    };
  },
);

export const impuls = model(
  "impuls",
  "Ein Impuls in fünf Millisekunden",
  "Gehe mit dem Zeitregler durch die schematische Kurve. Vergleiche einen wirksamen Reiz mit einer unterschwelligen Auslenkung.",
  { zeit: 0, schwach: "nein" },
  [
    range("zeit", "Zeit", 0, 5, 0.5, (v) => fmt(v, 1) + " ms"),
    toggle("schwach", "Reiz unterschwellig"),
  ],
  [
    "Finde den Gipfel bei +30 mV.",
    "Finde das Minimum nach dem Impuls.",
    "Zeige die Antwort auf einen unterschwelligen Reiz.",
  ],
  (s) => {
    const t = Number(s.zeit),
      weak = s.schwach === "ja";
    const samples = weak
      ? [-70, -66, -60, -65, -69, -70, -70, -70, -70, -70, -70]
      : [-70, -55, 30, 0, -55, -80, -77, -74, -72, -70, -70];
    const value = (x: number) => {
      const i = Math.floor(x * 2);
      return samples[i] + ((samples[i + 1] ?? samples[i]) - samples[i]) * (x * 2 - i);
    };
    const v = value(t);
    return {
      scene: plot(value, t, 5, 40, "Zeit (ms) → Spannung (mV)", -90),
      bars: [
        ["Zeit seit Beginn", t, P.blue],
        ["Gesamtes Fenster", 5, P.teal],
      ],
      unit: "ms",
      message: `${fmt(v)} mV · ${weak ? "Unter der Schwelle entsteht kein Impuls." : t < 0.5 ? "Ausgangslage in Ruhe." : t < 1 ? "Der Na⁺-Einstrom nimmt zu." : t < 2.5 ? "Na⁺-Kanäle inaktivieren, K⁺ strömt aus." : t < 4.5 ? "Die K⁺-Leitfähigkeit klingt ab." : "Der Ruhewert ist wieder erreicht."}`,
      reached: [v === 30, v === -80, weak],
    };
  },
);

export const code = model(
  "code",
  "Zähle Impulse im Zeitfenster",
  "Stelle die Frequenz und die Dauer einer gleichmäßigen Serie ein. Die Höhe jedes Impulses bleibt gleich.",
  { hz: 20, dauer: 200 },
  [slider("hz", "Frequenz", 10, 50, 10, " Hz"), slider("dauer", "Dauer", 100, 500, 100, " ms")],
  ["Erzeuge acht Impulse bei 40 Hz.", "Erzeuge acht Impulse bei 20 Hz.", "Erreiche 25 Impulse."],
  (s) => {
    const hz = Number(s.hz),
      ms = Number(s.dauer),
      n = (hz * ms) / 1000;
    const points = Array.from({ length: n }, (_, i) => {
      const x = 22 + ((i + 0.5) * 760) / hz;
      return `${x - 4},132 ${x},30 ${x + 4},132`;
    });
    return {
      scene:
        path(`22,132 ${points.join(" ")} ${22 + ms * 0.76},132`) +
        tx(22, 164, "0") +
        tx(402, 164, "500 ms", "lbl tiny", "end") +
        tx(212, 186, "Gleich hohe Impulse"),
      bars: [
        ["Impulszahl", n, P.teal],
        ["Bei gleicher Dauer mit 10 Hz", ms / 100, P.amber],
      ],
      unit: "",
      message: `${fmt(hz)} Hz über ${ms} ms ergeben ${n} Impulse. Die Frequenz bestimmt den Abstand.`,
      reached: [hz === 40 && n === 8, hz === 20 && n === 8, n === 25],
    };
  },
);

export const leitung = model(
  "leitung",
  "Wie lange dauert der Weg?",
  "Vergleiche bei gleicher Strecke zwei Beispielgeschwindigkeiten. Die Werte sind keine universellen Fasergeschwindigkeiten.",
  { cm: 50 },
  [slider("cm", "Leitungsweg", 10, 100, 10, " cm")],
  [
    "Vergleiche den kürzesten Weg.",
    "Erreiche bei 2 m/s genau 300 ms.",
    "Erreiche bei 50 m/s genau 20 ms.",
  ],
  (s) => {
    const cm = Number(s.cm);
    return {
      scene: pair("axon", "spike", `${cm} cm bis zum Ziel`),
      bars: [
        ["Nicht myelinisiert · 2 m/s", 5 * cm, P.amber],
        ["Myelinisiert · 50 m/s", cm / 5, P.teal],
      ],
      unit: "ms",
      message: `Die Laufzeiten betragen ${5 * cm} und ${cm / 5} ms. Der schnelle Weg braucht ein Fünfundzwanzigstel.`,
      reached: [cm === 10, cm === 60, cm === 100],
    };
  },
);

function synapticCleft(released: boolean, blocked: boolean) {
  const receptors = [110, 215, 320]
    .map(
      (x) =>
        `<g transform="translate(${x} 0)">
      <circle cy="44" r="18" stroke="${P.blue}" stroke-width="3" fill="none"/>
      <circle cy="44" r="7" fill="${P.amber}"/>
      ${released ? `<circle class="free-transmitter" cy="87" r="7" fill="${P.amber}"/>` : ""}
      <path d="M-14 112v26h28v-26" fill="none" stroke="${P.purple}" stroke-width="7"/>
      ${blocked ? `<rect x="-10" y="106" width="20" height="22" rx="3" fill="${P.red}"/>` : ""}
    </g>`,
    )
    .join("");
  return (
    tx(215, 15, "Endknöpfchen") +
    path("40,22 40,68 390,68 390,22") +
    path("40,126 390,126", P.teal) +
    receptors +
    tx(215, 166, blocked ? "Rezeptoren blockiert" : "Rezeptoren frei") +
    tx(215, 190, released ? "Transmitter im Spalt" : "Kein Transmitter im Spalt")
  );
}

export const synapse = model(
  "synapse",
  "Spalt und Zielzelle",
  "Vergleiche die Übertragung bei freien und blockierten Rezeptoren. Die Balken zeigen idealisierte Zustände, keine Messwerte.",
  { reiz: "nein", rezeptor: "frei" },
  [
    toggle("reiz", "Impuls angekommen"),
    choice("rezeptor", "Rezeptoren", [
      ["frei", "Frei"],
      ["blockiert", "Blockiert"],
    ]),
  ],
  [
    "Lass einen Impuls eintreffen.",
    "Blockiere die Rezeptoren.",
    "Zeige die Blockade ohne eintreffenden Impuls.",
  ],
  (s) => {
    const r = s.reiz === "ja",
      b = s.rezeptor === "blockiert";
    return {
      scene: synapticCleft(r, b),
      bars: [
        ["Freisetzung", r ? 100 : 0, P.blue],
        ["Antwort", r && !b ? 100 : 0, P.teal],
      ],
      unit: "%",
      message: !r
        ? "Ohne Impuls wird im Modell kein Transmitter freigesetzt. " +
          (b ? "Die Rezeptoren sind blockiert." : "Die Rezeptoren sind frei.")
        : b
          ? "Rezeptoren blockiert. Der freigesetzte Transmitter löst keine Antwort aus."
          : "Transmitter bindet und die Zielmembran depolarisiert.",
      reached: [r, b, b && !r],
    };
  },
);

export const summation = model(
  "summation",
  "Reicht die Summe für einen Impuls?",
  "Addiere am Initialsegment erregende Beiträge zu −70 mV. Schalte einen gleichzeitigen hemmenden Beitrag von −6 mV hinzu. Die Schwelle liegt bei −55 mV.",
  { epsp: 6, hemmung: "nein" },
  [slider("epsp", "Summe der EPSP", 0, 24, 3, " mV"), toggle("hemmung", "IPSP zuschalten")],
  [
    "Erreiche oder überschreite die Schwelle.",
    "Verhindere bei +18 mV die Auslösung.",
    "Erreiche die Schwelle trotz Hemmung.",
  ],
  (s) => {
    const e = Number(s.epsp),
      b = s.hemmung === "ja",
      v = -70 + e - (b ? 6 : 0);
    return {
      scene: pair(
        "neuron",
        v >= -55 ? "spike" : "layer",
        v >= -55 ? "Impuls" : "Unter der Schwelle",
      ),
      bars: [
        ["Erregender Beitrag", e, P.blue],
        ["Betrag der Hemmung", b ? 6 : 0, P.red],
        ["Abstand Ruhe bis Schwelle", 15, P.amber],
      ],
      unit: "mV",
      message: `Rechnerische Summe: ${fmt(v)} mV. ${v >= -55 ? "Ein Impuls wird ausgelöst." : "Es entsteht kein Impuls."}`,
      reached: [v >= -55, b && e === 18, b && v >= -55],
    };
  },
);

export const messung = model(
  "messung",
  "Nervenleitung aus zwei Latenzen",
  "Der nahe Reizort liefert eine Latenz von 3 ms. Verändere den Abstand und die zusätzliche Laufzeit vom fernen Ort.",
  { cm: 20, ms: 5 },
  [
    slider("cm", "Abstand", 10, 30, 5, " cm"),
    slider("ms", "Zusätzliche Laufzeit", 3, 10, 1, " ms"),
  ],
  [
    "Miss 50 m/s bei 20 cm.",
    "Miss 50 m/s bei 30 cm.",
    "Verringere die Geschwindigkeit auf 20 m/s.",
  ],
  (s) => {
    const x = Number(s.cm),
      t = Number(s.ms),
      v = (x * 10) / t;
    return {
      scene: pair("axon", "wave", `${x} cm in ${t} ms`),
      bars: [
        ["Nah", 3, P.teal],
        ["Fern", 3 + t, P.blue],
      ],
      unit: "ms",
      message: `Nach Abzug der gemeinsamen 3 ms ergibt sich ${fmt(v, 1)} m/s.`,
      reached: [v === 50 && x === 20, v === 50 && x === 30, v === 20],
    };
  },
);

export const licht = model(
  "licht",
  "Wann lohnt sich mehr Licht?",
  "Vergleiche relative Bruttoraten bei zwei CO₂-Angeboten. Die Modellkurve zeigt vereinfachte Sättigung bei konstanter Temperatur.",
  { licht: 20, reich: "nein" },
  [slider("licht", "Relative Beleuchtung", 0, 100, 10, " %"), toggle("reich", "Viel CO₂")],
  [
    "Zeige die Bruttorate im Dunkeln.",
    "Erreiche das niedrige Plateau bei mindestens 80 % Licht.",
    "Steigere die Rate auf über 80 %.",
  ],
  (s) => {
    const x = Number(s.licht),
      rich = s.reich === "ja";
    const rate = (v: number) => Math.min(rich ? 100 : 45, 100 * (1 - Math.exp(-v / 38)));
    return {
      scene: plot(rate, x, 100, 100, "Licht (%) → Rate (%)"),
      bars: [
        ["Relative Bruttorate", rate(x), P.green],
        ["CO₂-bedingte Obergrenze", rich ? 100 : 45, P.amber],
      ],
      unit: "%",
      message: `Rate ${fmt(rate(x))} %. ${rate(x) === 45 ? "CO₂ begrenzt die Rate." : "Bei mehr Licht flacht der Zugewinn allmählich ab."}`,
      reached: [x === 0, !rich && x >= 80, rate(x) > 80],
    };
  },
);

export const calvin = model(
  "calvin",
  "Kohlenstoff im Kreis",
  "Variiere die Anzahl fixierter CO₂-Moleküle in Dreierschritten. Prüfe, wie viel Kohlenstoff nach der Regeneration bleibt.",
  { co2: 3 },
  [slider("co2", "Fixierte CO₂", 0, 18, 3)],
  [
    "Bestimme die Bilanz für eine Hexose.",
    "Erreiche drei freie C₃-Einheiten.",
    "Bilde drei Hexoseäquivalente.",
  ],
  (s) => {
    const n = Number(s.co2),
      free = n / 3;
    return {
      scene: pair("cycle", "dots", `${free} freie C₃-Einheiten`),
      bars: [
        ["C-Atome in allen Triosen", n * 6, P.blue],
        ["Zur Regeneration", n * 5, P.amber],
        ["Netto verfügbar", n, P.green],
      ],
      unit: "C",
      message: `${n} CO₂ erfordern ${3 * n} ATP und ${2 * n} NADPH. Netto bleiben ${n} C-Atome für den Aufbau.`,
      reached: [n === 6, free === 3, n === 18],
    };
  },
);

export const enzymeRate = (x: number, mode: string) =>
  ((mode === "nicht" ? 50 : 100) * x) / (x + (mode === "konk" ? 30 : 10));
export const enzyme = model(
  "enzyme",
  "Hemmung und Sättigung",
  "Verändere das relative Substratangebot. Vergleiche die gewählte Kurve mit den drei Raten beim selben Angebot. Alle Raten beziehen sich auf das ungehemmte Maximum.",
  { angebot: 10, typ: "frei" },
  [
    slider("angebot", "Substrat in relativen Einheiten", 0, 200, 10),
    choice("typ", "Hemmung", [
      ["frei", "Keine"],
      ["konk", "Kompetitiv"],
      ["nicht", "Rein nichtkompetitiv"],
    ]),
  ],
  [
    "Erreiche kompetitiv die halbe ungestörte Maximalrate.",
    "Erreiche kompetitiv über 85 %.",
    "Zeige die nichtkompetitive Grenze bei höchstem Angebot.",
  ],
  (s) => {
    const x = Number(s.angebot),
      mode = String(s.typ),
      v = enzymeRate(x, mode);
    return {
      scene: plot((t) => enzymeRate(t, mode), x, 200, 100, "Substrat (relativ) → Rate (%)"),
      bars: [
        ["Ohne Hemmung", enzymeRate(x, "frei"), P.green],
        ["Kompetitiv", enzymeRate(x, "konk"), P.amber],
        ["Nichtkompetitiv", enzymeRate(x, "nicht"), P.purple],
      ],
      unit: "%",
      message: `Gewählte Rate: ${fmt(v)} %. Grenzwert bei sehr viel Substrat: ${mode === "nicht" ? 50 : 100} %.`,
      reached: [
        mode === "konk" && v === 50,
        mode === "konk" && v > 85,
        mode === "nicht" && x === 200,
      ],
    };
  },
);

export const gaerung = model(
  "gaerung",
  "Kohlenstoff bei der Gärung",
  "Verfolge die C-Atome der Glucose. Die Höhe der Balken zählt Atome, keine Moleküle.",
  { n: 1, alk: "nein" },
  [slider("n", "Glucosemoleküle", 1, 6), toggle("alk", "Alkoholische Gärung statt Lactatbildung")],
  ["Zeige CO₂-Freisetzung.", "Erzeuge sechs Ethanolmoleküle.", "Erzeuge zehn Lactatmoleküle."],
  (s) => {
    const n = Number(s.n),
      alk = s.alk === "ja";
    return {
      scene: pair("chain", "atp", `${2 * n} ATP netto`),
      bars: [
        ["Glucose vor dem Abbau", 6 * n, P.blue],
        [alk ? "Ethanol" : "Lactat", (alk ? 4 : 6) * n, P.teal],
        ["CO₂", alk ? 2 * n : 0, P.amber],
      ],
      unit: "C",
      message: `${n} Glucose → ${2 * n} ${alk ? "Ethanol und " + 2 * n + " CO₂" : "Lactat"}. Die Glykolyse liefert ${2 * n} ATP netto.`,
      reached: [alk, alk && n === 3, !alk && n === 5],
    };
  },
);

export const fatYield = (n: number) => (10 * n) / 2 + 4 * (n / 2 - 1) - 2;
export const fett = model(
  "fett",
  "β-Oxidation bilanzieren",
  "Rechne mit 10 ATP je Acetyl-CoA und 4 je Runde, abzüglich 2 für die Aktivierung. Das Modell gilt für geradzahlige, gesättigte Fettsäuren.",
  { c: 12 },
  [slider("c", "Kettenlänge in C-Atomen", 8, 20, 2)],
  ["Erhalte 106 ATP aus Palmitat.", "Erreiche 120 ATP.", "Finde die Kette mit vier Abbaurunden."],
  (s) => {
    const n = Number(s.c);
    return {
      scene: pair("chain", "mito", `${n / 2 - 1} Runden · ${n / 2} Acetyl-CoA`),
      bars: [
        ["Über Acetyl-CoA", 5 * n, P.blue],
        ["Über Träger der β-Oxidation", 2 * n - 4, P.amber],
        ["Netto nach Aktivierung", fatYield(n), P.green],
      ],
      unit: "ATP",
      message: `${n / 2} Acetyl-CoA, ${n / 2 - 1} Runden, 2 ATP Kosten: ${fatYield(n)} ATP netto.`,
      reached: [n === 16, n === 18, n === 10],
    };
  },
);

export const toleranz = model(
  "toleranz",
  "Temperatur und Fortpflanzung",
  "Vergleiche die relative Fortpflanzungsleistung mit und ohne Konkurrenz. Die Kurve zeigt keine Überlebensgrenzen.",
  { temp: 15, konkurrenz: "nein" },
  [slider("temp", "Temperatur", 0, 40, 1, " °C"), toggle("konkurrenz", "Konkurrenz vorhanden")],
  [
    "Finde das Optimum ohne Konkurrenz.",
    "Erreiche mit Konkurrenz 70 %.",
    "Zeige bei 26 °C den Verlust der Fortpflanzung durch Konkurrenz.",
  ],
  (s) => {
    const x = Number(s.temp),
      k = s.konkurrenz === "ja";
    const rate = (t: number, b: boolean) =>
      (b ? 70 : 100) * Math.max(0, 1 - ((t - 20) / (b ? 6 : 15)) ** 2);
    return {
      scene: plot((t) => rate(t, k), x, 40, 100, "Temperatur (°C) → Leistung (%)"),
      bars: [
        ["Ohne Konkurrenz", rate(x, false), P.teal],
        ["Mit Konkurrenz", rate(x, true), P.amber],
      ],
      unit: "%",
      message: `Bei ${x} °C beträgt die gewählte Leistung ${fmt(rate(x, k))} % des konkurrenzfreien Maximums.`,
      reached: [!k && x === 20, k && x === 20, k && x === 26],
    };
  },
);

export const logistic = (t: number, k: number) => k / (1 + (k / 10 - 1) * Math.exp(-0.5 * t));
export const population = model(
  "population",
  "Wachstum bei begrenztem Platz",
  "Der Bestand startet mit zehn Individuen. Vergleiche zwei konstante Kapazitäten. Die Linie zeigt die jeweilige Modellrechnung ohne Zufallsschwankungen.",
  { t: 1, klein: "nein" },
  [slider("t", "Zeit in Jahren", 0, 16), toggle("klein", "Kapazität 100 statt 200")],
  [
    "Erreiche etwa halbe Kapazität bei 200 (90 bis 110 Tiere).",
    "Überschreite 190 Tiere.",
    "Erreiche bei kleiner Kapazität über 95 Tiere.",
  ],
  (s) => {
    const k = s.klein === "ja" ? 100 : 200,
      t = Number(s.t),
      v = logistic(t, k);
    return {
      scene: plot((x) => logistic(x, k), t, 16, 200, "Zeit (Jahre) → Bestand"),
      bars: [
        ["Bestand", v, P.teal],
        ["Kapazität", k, P.amber],
      ],
      unit: "",
      message: `Jahr ${t}: rund ${fmt(v)} Tiere. Momentaner Zuwachs: ${fmt(0.5 * v * (1 - v / k), 1)} Tiere pro Jahr.`,
      reached: [k === 200 && v >= 90 && v <= 110, v > 190, k === 100 && v > 95],
    };
  },
);

export const wiederfang = model(
  "wiederfang",
  "Wie viele Tiere sind markiert?",
  "30 markierte Tiere haben sich mit dem Bestand gemischt. Der zweite Fang umfasst 60 Tiere. Verändere die Zahl der darin erkannten Markierungen.",
  { m: 10 },
  [slider("m", "Markierte im zweiten Fang", 0, 30)],
  [
    "Schätze 300 Tiere.",
    "Verdopple die Schätzung auf 600.",
    "Prüfe den Grenzfall ohne Wiederfang.",
  ],
  (s) => {
    const m = Number(s.m);
    const dots = Array.from(
      { length: 60 },
      (_, i) =>
        `<circle cx="${46 + (i % 12) * 30}" cy="${20 + Math.floor(i / 12) * 30}" r="9" stroke="${P.blue}" stroke-width="2" fill="${i < m ? P.blue : "none"}"/>`,
    ).join("");
    return {
      scene: dots + tx(210, 184, "Gefüllt = wiedererkannt"),
      bars: [
        ["Markiert", m, P.blue],
        ["Ohne Markierung", 60 - m, P.amber],
      ],
      unit: "",
      message: m
        ? `30 · 60 geteilt durch ${m} ergibt geschätzt ${fmt(1800 / m)} Tiere.`
        : "Ohne Wiederfang ist kein endlicher Quotient möglich.",
      reached: [m === 6, m === 3, m === 0],
    };
  },
);

export const management = model(
  "management",
  "Wann lohnt sich eine Maßnahme?",
  "Einmalig fallen 60 000 € an. Die Maßnahme vermeidet jährlich 8 000 € Schäden. Vergleiche zwei Ertragsverluste ohne Abzinsung und beachte, was die Bilanz auslässt.",
  { jahre: 5, hoch: "ja" },
  [
    slider("jahre", "Zeitraum in Jahren", 0, 20),
    toggle("hoch", "Ertragsverlust 3 000 statt 2 000 € pro Jahr"),
  ],
  [
    "Erreiche mit hohem Verlust den Ausgleich.",
    "Erreiche mit niedrigem Verlust den Ausgleich.",
    "Erziele mindestens 50 000 € Überschuss.",
  ],
  (s) => {
    const t = Number(s.jahre),
      loss = s.hoch === "ja" ? 3 : 2;
    const saldo = (year: number) => (8 - loss) * year - 60;
    return {
      scene: plot(saldo, t, 20, 60, "Jahre → Saldo (Tsd. €)", -60),
      bars: [
        ["Vermiedene Schäden", 8 * t, P.green],
        ["Kosten mit Ertragsverlust", 60 + loss * t, P.red],
      ],
      unit: "Tsd. €",
      message: `Saldo nach ${t} Jahren: ${fmt(saldo(t) * 1000)} €. Artenvielfalt ist hier nicht eingepreist.`,
      reached: [loss === 3 && saldo(t) === 0, loss === 2 && saldo(t) === 0, saldo(t) >= 50],
    };
  },
);
