import { ABU_LABS } from "./labs-abu";
import { boundState, POTENTIALS } from "./schroedinger";
import { pseudoNoise } from "./shared";

/** A slider takes an independent variable or changes a parameter of the plotted experiment. */
export interface Input {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  options?: string[];
}
export interface Series {
  label: string;
  at: (x: number) => number;
}
export interface Plot {
  horizontal: string;
  vertical: string;
  from: number;
  to: number;
  series: Series[];
  cursor?: number;
}
export interface Lab {
  input: Input;
  cases: [string, string];
  /** Preset values for the two comparison buttons; defaults to min and max. */
  caseValues?: [number, number];
  question: string;
  plot?: (x: number) => Plot;
  readouts: (x: number) => Array<[string, number | string]>;
}

/** Physikalische Konstanten in SI-Einheiten, wie sie in den Modellen verwendet werden. */
export const E_CHARGE = 1.602176634e-19;
export const M_E = 9.1093837015e-31;
export const M_P = 1.67262192369e-27;
export const U_ATOMIC = 1.6605390666e-27;
export const H_PLANCK = 6.62607015e-34;
export const C_LIGHT = 299792458;
export const HC_EV_NM = 1239.841984;
export const HC_EV_PM = 1239841.984;
export const HC_MEV_PM = 1.239841984;
export const EV_J = 1.602176634e-19;
export const E1_BOX_NM = 0.3760275;
export const g = 9.81;
export const tau = 2 * Math.PI;
export const phase = (degrees: number) => (degrees * Math.PI) / 180;
export const energy1Box = (n: number) => E1_BOX_NM * n * n;

const input = (
  label: string,
  unit: string,
  min: number,
  max: number,
  step = 1,
): Input => ({ label, unit, min, max, step });
const choice = (label: string, options: string[]): Input => ({
  label,
  unit: "",
  min: 0,
  max: options.length - 1,
  step: 1,
  options,
});
const series = (label: string, at: Series["at"]): Series => ({ label, at });
const plot = (
  horizontal: string,
  vertical: string,
  from: number,
  to: number,
  curves: Series[],
  cursor?: number,
): Plot => ({ horizontal, vertical, from, to, series: curves, cursor });

/** When the slider selects a point on a fixed curve, plot it and mark the point. */
function relation(
  variable: Input,
  cases: Lab["cases"],
  question: string,
  vertical: string,
  ...curves: Series[]
): Lab {
  return {
    input: variable,
    cases,
    question,
    plot: (x) =>
      plot(
        variable.unit
          ? `${variable.label} in ${variable.unit}`
          : variable.label,
        vertical,
        variable.min,
        variable.max,
        curves,
        x,
      ),
    readouts: (x) => curves.map(({ label, at }) => [label, at(x)]),
  };
}

/** Detection probability along the screen, largest value 1. */
export const fringe = (y: number) => Math.cos((Math.PI * y) / 2) ** 2;
const EVENT_BINS = 24;
/** Reproducible single events: position on the screen and height, both drawn by rejection. */
export function doubleSlitEvents(count: number): Array<[number, number]> {
  const random = (index: number, seed: number) =>
    (pseudoNoise(index, seed) + 1) / 2;
  const events: Array<[number, number]> = [];
  for (let i = 0; events.length < count; i++) {
    const y = -3 + 6 * random(i, 11);
    if (random(i, 23) <= fringe(y)) events.push([y, random(i, 37)]);
  }
  return events;
}
/** Events per quarter unit, scaled so that the expected curve has the maximum 1. */
function eventBins(count: number): number[] {
  const bins = new Array<number>(EVENT_BINS).fill(0);
  for (const [y] of doubleSlitEvents(count))
    bins[Math.min(EVENT_BINS - 1, Math.floor((y + 3) * 4))] += 1;
  return bins.map((value) => (value * EVENT_BINS) / (2 * count));
}

const electronSpeed = (U: number) => Math.sqrt((2 * E_CHARGE * U) / M_E);
const protonSpeed = (U: number) => Math.sqrt((2 * E_CHARGE * U) / M_P);
export const electronRadius = (v: number, B: number) => (M_E * v) / (E_CHARGE * B);
const protonRadius = (v: number, B: number) => (M_P * v) / (E_CHARGE * B);
export const gammaOf = (vOverC: number) => 1 / Math.sqrt(1 - vOverC * vOverC);
export const deBroglieNm = (U: number) =>
  (H_PLANCK / Math.sqrt(2 * M_E * E_CHARGE * U)) * 1e9;
export const ringRadiusMm = (U: number, dNm = 0.213, Lm = 0.135) => {
  const lambdaM = (H_PLANCK / Math.sqrt(2 * M_E * E_CHARGE * U));
  return (Lm * lambdaM / (dNm * 1e-9)) * 1000;
};
/** Contrast of the fringes for a pure state: D² + V² = 1. */
export const visibility = (percent: number) =>
  Math.sqrt(Math.max(0, 1 - (percent / 100) ** 2));
const photonEnergyEv = (f: number) => 4.135667696e-15 * f;
export const comptonShiftPm = (angleDeg: number) =>
  2.42631023867 * (1 - Math.cos(phase(angleDeg)));
export const hydrogenWavelengthNm = (n1: number, n2: number) =>
  1e9 / (1.097373156816e7 * (1 / n1 ** 2 - 1 / n2 ** 2));
const bindingPerNucleon = (A: number) =>
  A <= 56
    ? 8.8 - 1.8 * ((56 - A) / 52) ** 2
    : 8.8 - 1.2 * ((A - 56) / 184);

/**
 * Share of the radiation behind x mm of aluminium: charged particles stop at
 * the end of their range (simplified curves), photons are removed one by one.
 */
const transmitted = (mode: number, x: number) =>
  mode === 0
    ? x < 0.02
      ? 1
      : 0
    : mode === 1
      ? Math.max(0, 1 - x / 3.5) ** 1.5
      : Math.exp(-0.0166 * x);
/** Energy in keV that removes a K electron of molybdenum. */
export const MO_K_EDGE = 20;

export const colorOf = (nm: number) =>
  nm < 10
    ? "Röntgenbereich"
    : nm < 380
      ? "ultraviolett"
      : nm < 450
        ? "violett"
        : nm < 490
          ? "blau"
          : nm < 560
            ? "grün"
            : nm < 590
              ? "gelb"
              : nm < 630
                ? "orange"
                : nm <= 750
                  ? "rot"
                  : "infrarot";

export const LABS: Record<string, Lab> = {
  "ef-beschleunigen": relation(
    input("Beschleunigungsspannung", "V", 50, 500, 50),
    ["Niedrige Spannung", "Hohe Spannung"],
    "Vergleiche die Geschwindigkeit von Elektron und Proton bei gleicher Spannung. Warum liegen die Kurven so weit auseinander?",
    "Geschwindigkeit in 10⁶ m/s",
    series("Elektron", (U) => electronSpeed(U) / 1e6),
    series("Proton", (U) => protonSpeed(U) / 1e6),
  ),
  "ef-lorentz": {
    input: input("Magnetische Flussdichte", "mT", 1, 10, 1),
    cases: ["2 mT", "8 mT"],
    caseValues: [2, 8],
    question:
      "Vergleiche die Bahnradien bei 2 mT und 8 mT. Welche Rolle spielt das Verhältnis von Masse und Ladung?",
    plot: (B) => {
      return plot(
        "Magnetische Flussdichte in mT",
        "Bahnradius in mm",
        1,
        10,
        [
          series(
            "Elektron (2,0 · 10⁶ m/s)",
            (b) => electronRadius(2e6, b * 1e-3) * 1000,
          ),
          series(
            "Elektron (4,0 · 10⁶ m/s)",
            (b) => electronRadius(4e6, b * 1e-3) * 1000,
          ),
        ],
        B,
      );
    },
    readouts: (B) => [
      ["Elektron (2,0 · 10⁶ m/s) in mm", electronRadius(2e6, B * 1e-3) * 1000],
      ["Proton (2,0 · 10⁶ m/s) in m", protonRadius(2e6, B * 1e-3)],
      ["Kraft auf Elektron in fN", E_CHARGE * 2e6 * B * 1e-3 * 1e15],
    ],
  },
  "ef-filter": relation(
    input("Plattenspannung", "V", 100, 500, 50),
    ["Niedrige Spannung", "Hohe Spannung"],
    "Vergleiche die Filtergeschwindigkeit bei verschiedenen Spannungen. Was ändert sich, wenn du B verdoppelst?",
    "Filtergeschwindigkeit in 10⁶ m/s",
    series("v = E/B bei d = 2 cm, B = 5 mT", (U) => U / 100),
  ),
  "ef-massenspektrometer": relation(
    input("Masse des einfach geladenen Ions", "u", 1, 20, 1),
    ["Wasserstoffion", "Ion mit 20 u"],
    "Vergleiche die Bahnradien leichter und schwerer Ionen bei gleicher Spannung und Flussdichte.",
    "Bahnradius in cm",
    series("U₀ = 500 V, B = 0,20 T", (u) => {
      const m = u * U_ATOMIC;
      return Math.sqrt((2 * m * 500) / E_CHARGE) / 0.2 * 100;
    }),
  ),
  "ef-bucherer": {
    input: input("Geschwindigkeit in Einheiten von c", "c", 0.1, 0.95, 0.05),
    cases: ["0,10 c", "0,95 c"],
    question:
      "Vergleiche den Lorentzfaktor und die kinetische Energie bei kleiner und sehr großer Geschwindigkeit.",
    plot: (v) =>
      plot("Geschwindigkeit v/c", "Lorentzfaktor γ", 0.1, 0.95, [
        series("γ = 1/√(1 − v²/c²)", (x) => gammaOf(x)),
      ], v),
    readouts: (v) => [
      ["Lorentzfaktor γ", gammaOf(v)],
      ["E_kin eines Elektrons in keV", (gammaOf(v) - 1) * 511],
      ["p/(m₀c)", Math.sqrt(gammaOf(v) ** 2 - 1)],
    ],
  },
  "ef-beschleuniger": relation(
    input("Teilchenimpuls", "GeV/c", 1, 10, 1),
    ["1 GeV/c", "10 GeV/c"],
    "Vergleiche die nötige Flussdichte für einen Ring mit 100 m Radius. Warum wächst B linear mit dem Impuls?",
    "Flussdichte in T bei r = 100 m",
    series("B = p/(e r)", (p) => p / (0.299792458 * 100)),
  ),
  "ew-schwingkreis": {
    input: input("Kapazität", "µF", 0.5, 5, 0.5),
    cases: ["Kleine Kapazität", "Große Kapazität"],
    caseValues: [0.5, 5],
    question:
      "Vergleiche die Zahl der Schwingungen im gleichen Zeitfenster bei kleiner und großer Kapazität.",
    plot: (C) => {
      const f = 1 / (tau * Math.sqrt(0.1 * C * 1e-6));
      return plot(
        "Zeit in ms",
        "Normierte Spannung und Stromstärke",
        0,
        10,
        [
          series("U/U₀ = cos(ωt)", (t) => Math.cos(tau * f * t * 1e-3)),
          series("I/I₀ = −sin(ωt)", (t) => -Math.sin(tau * f * t * 1e-3)),
        ],
      );
    },
    readouts: (C) => {
      const L = 0.1;
      const f = 1 / (tau * Math.sqrt(L * C * 1e-6));
      return [
        ["Eigenfrequenz in Hz", f],
        ["Periodendauer in ms", 1000 / f],
        ["Induktivität in H", L],
      ];
    },
  },
  "ew-energie": {
    input: input("Phasenwinkel", "°", 0, 360, 15),
    cases: ["Spannung maximal", "Strom maximal"],
    caseValues: [0, 90],
    question:
      "Verfolge die beiden Energieanteile über eine Periode. Wann ist die elektrische, wann die magnetische Energie maximal?",
    plot: (deg) =>
      plot(
        "Phasenwinkel ωt in °",
        "Energie in mJ",
        0,
        360,
        [
          series("Elektrische Feldenergie", (x) => 10 * Math.cos(phase(x)) ** 2),
          series("Magnetische Feldenergie", (x) => 10 * Math.sin(phase(x)) ** 2),
          series("Gesamtenergie", () => 10),
        ],
        deg,
      ),
    readouts: (deg) => [
      ["Elektrische Feldenergie in mJ", 10 * Math.cos(phase(deg)) ** 2],
      ["Magnetische Feldenergie in mJ", 10 * Math.sin(phase(deg)) ** 2],
      ["Gesamtenergie in mJ", 10],
    ],
  },
  "ew-daempfung": {
    input: choice("Dämpfung", ["Ideal", "Schwach gedämpft", "Stark gedämpft"]),
    cases: ["Ideal", "Stark gedämpft"],
    caseValues: [0, 2],
    question:
      "Vergleiche die drei Kurven. Wie verändert die Dämpfung die Amplitude und die Zahl sichtbarer Perioden?",
    plot: (mode) => {
      const decay = [0, 0.15, 0.8][mode] ?? 0;
      return plot(
        "Zeit in Perioden",
        "Normierte Spannung U/U₀",
        0,
        5,
        [
          series("Gedämpfte Schwingung", (t) =>
            Math.exp(-decay * t) * Math.cos(tau * t),
          ),
          series("Einhüllende", (t) => Math.exp(-decay * t)),
        ],
      );
    },
    readouts: (mode) => {
      const decay = [0, 0.15, 0.8][mode] ?? 0;
      return [
        ["Dämpfungsart", ["Ideal", "Schwach", "Stark"][mode] ?? "Ideal"],
        ["Amplitude nach 3 Perioden", Math.exp(-decay * 3)],
        ["Amplitude nach 5 Perioden", Math.exp(-decay * 5)],
      ];
    },
  },
  "ew-dipol": {
    input: input("Ort auf dem Dipol vom Ende aus", "%", 0, 100, 5),
    cases: ["Ende des Stabes", "Mitte des Stabes"],
    caseValues: [0, 50],
    question:
      "Fahre den Stab entlang. Wo hat der Strom seinen Bauch, wo die Spannung?",
    plot: (pos) =>
      plot(
        "Ort vom Ende aus als Anteil der Dipollänge",
        "Normierte Amplituden",
        0,
        1,
        [
          series("Stromamplitude I/Î", (u) => Math.sin(Math.PI * u)),
          series("Spannungsamplitude U/Û", (u) => Math.cos(Math.PI * u)),
        ],
        pos / 100,
      ),
    readouts: (pos) => [
      ["Stromamplitude relativ zum Maximum", Math.sin(Math.PI * (pos / 100))],
      ["Spannungsamplitude relativ zum Maximum", Math.cos(Math.PI * (pos / 100))],
      ["Position", pos / 100],
    ],
  },
  "ew-abstrahlung": relation(
    input("Frequenz", "MHz", 50, 150, 10),
    ["Niedrige Frequenz", "Hohe Frequenz"],
    "Vergleiche die optimale Dipollänge bei 50 MHz und 150 MHz. Wie hängt sie mit der Wellenlänge zusammen?",
    "Optimale Dipollänge in m",
    series("ℓ = c/(2f)", (f) => 299.792458 / (2 * f)),
  ),
  "ew-dipol-interferenz": {
    input: input("Gangunterschied", "cm", 0, 8, 0.5),
    cases: ["Gleicher Weg", "Zwei Wellenlängen"],
    caseValues: [0, 8],
    question:
      "Suche das erste Minimum und das nächste Maximum. Wie groß ist der Gangunterschied dort in Wellenlängen?",
    plot: (ds) =>
      plot(
        "Gangunterschied in cm",
        "Relative Intensität",
        0,
        8,
        [series("cos²(π · Δs/λ) mit λ = 4 cm", (x) => Math.cos((Math.PI * x) / 4) ** 2)],
        ds,
      ),
    readouts: (ds) => [
      ["Relative Intensität", Math.cos((Math.PI * ds) / 4) ** 2],
      ["Phasendifferenz in °", (360 * ds) / 4],
      ["Gangunterschied in Wellenlängen", ds / 4],
    ],
  },
  "ew-lichtwelle": relation(
    input("Drehwinkel des zweiten Polarisators", "°", 0, 90, 15),
    ["Filter parallel", "Filter gekreuzt"],
    "Vergleiche die durchgelassene Intensität bei parallelen und gekreuzten Filtern. Warum verschwindet das Licht bei 90°?",
    "Relative Intensität",
    series("I/I₀ = cos²θ", (deg) => Math.cos(phase(deg)) ** 2),
  ),
  "ew-gitter": {
    input: input("Wellenlänge", "nm", 400, 700, 50),
    cases: ["Violett (400 nm)", "Rot (700 nm)"],
    question:
      "Vergleiche die Winkel der 1. und 2. Ordnung bei violettem und rotem Licht. Warum gibt es bei 700 nm keine 3. Ordnung?",
    plot: (nm) =>
      plot(
        "Wellenlänge in nm",
        "Beugungswinkel in °",
        400,
        700,
        [
          series("1. Ordnung", (l) => (Math.asin(l / 2000) * 180) / Math.PI),
          series("2. Ordnung", (l) => (Math.asin((2 * l) / 2000) * 180) / Math.PI),
        ],
        nm,
      ),
    readouts: (nm) => [
      ["Winkel 1. Ordnung in °", (Math.asin(nm / 2000) * 180) / Math.PI],
      ["Winkel 2. Ordnung in °", (Math.asin(Math.min(1, (2 * nm) / 2000)) * 180) / Math.PI],
      ["Gitterkonstante in nm", 2000],
    ],
  },
  "ew-spektren": {
    input: input("Beugungswinkel", "°", 5, 30, 5),
    cases: ["5°", "30°"],
    question:
      "Ordne jedem Winkel eine Wellenlänge und eine Farbe zu. Finde einen Winkel im roten Bereich.",
    plot: (deg) =>
      plot(
        "Beugungswinkel in °",
        "Wellenlänge in nm (1. Ordnung)",
        5,
        30,
        [
          series("λ = d sinθ, d = 1/600 mm", (a) => (1e6 / 600) * Math.sin(phase(a))),
        ],
        deg,
      ),
    readouts: (deg) => {
      const nm = (1e6 / 600) * Math.sin(phase(deg));
      return [
        ["Wellenlänge in nm", nm],
        ["Farbe", colorOf(nm)],
        ["Ordnung", 1],
      ];
    },
  },
  "qa-doppelspalt": {
    input: input("Zahl der Einzelereignisse", "", 20, 400, 20),
    cases: ["Wenige Ereignisse", "Viele Ereignisse"],
    caseValues: [20, 400],
    question:
      "Beobachte, wie sich die gemessene Verteilung mit wachsender Ereigniszahl der erwarteten Interferenzkurve annähert.",
    plot: (count) => {
      const bins = eventBins(count);
      return plot(
        "Ort auf dem Schirm",
        "Relative Häufigkeit",
        -3,
        3,
        [
          series(
            "Gezählte Ereignisse je Streifen",
            (y) =>
              bins[
                Math.min(EVENT_BINS - 1, Math.max(0, Math.floor((y + 3) * 4)))
              ],
          ),
          series("Erwartete Verteilung", fringe),
        ],
      );
    },
    readouts: (count) => [
      ["Zahl der Ereignisse", count],
      ["Relative Schwankung in %", 100 / Math.sqrt(count)],
      ["Interferenzmuster erkennbar", count >= 200 ? "deutlich" : "kaum"],
    ],
  },
  "qa-welcher-weg": {
    input: input("Unterscheidbarkeit der Wege D", "%", 0, 100, 10),
    cases: ["Wege nicht unterscheidbar", "Wege eindeutig markiert"],
    question:
      "Vergleiche den Kontrast des Musters bei fehlender und bei vollständiger Weginformation.",
    plot: (p) =>
      plot(
        "Ort auf dem Schirm",
        "Relative Intensität",
        -2,
        2,
        [
          series("Intensitätsverlauf", (y) => 1 + visibility(p) * Math.cos(Math.PI * y)),
          series("Mittelwert", () => 1),
        ],
      ),
    readouts: (p) => [
      ["Sichtbarkeit der Streifen V", visibility(p)],
      ["Unterscheidbarkeit der Wege D", p / 100],
      ["Es gilt höchstens D² + V²", (p / 100) ** 2 + visibility(p) ** 2],
    ],
  },
  "qa-elektronenbeugung": {
    input: input("Beschleunigungsspannung", "V", 1000, 6000, 500),
    cases: ["1000 V", "6000 V"],
    question:
      "Vergleiche den Ringradius bei niedriger und hoher Spannung. Wie ändert sich die Wellenlänge?",
    plot: (U) =>
      plot(
        "Beschleunigungsspannung in V",
        "Ringradius in mm",
        1000,
        6000,
        [
          series("Innerer Graphitring (d = 0,213 nm)", (u) => ringRadiusMm(u)),
        ],
        U,
      ),
    readouts: (U) => [
      ["Wellenlänge in pm", deBroglieNm(U) * 1000],
      ["Ringradius in mm", ringRadiusMm(U)],
      ["Netzebenenabstand in nm", 0.213],
    ],
  },
  "qa-fotoeffekt": {
    input: input("Frequenz", "10¹⁴ Hz", 4, 12, 0.5),
    cases: ["Unter der Grenzfrequenz", "Über der Grenzfrequenz"],
    caseValues: [4, 12],
    question:
      "Vergleiche die beiden Metallkurven. Warum beginnt die kinetische Energie nicht bei null, sondern erst bei einer Grenzfrequenz?",
    plot: (f) =>
      plot(
        "Frequenz in 10¹⁴ Hz",
        "Maximale kinetische Energie in eV",
        4,
        12,
        [
          series("W = 2,0 eV", (x) => Math.max(0, photonEnergyEv(x * 1e14) - 2.0)),
          series("W = 3,0 eV", (x) => Math.max(0, photonEnergyEv(x * 1e14) - 3.0)),
        ],
        f,
      ),
    readouts: (f) => {
      const e = photonEnergyEv(f * 1e14);
      return [
        ["Photonenenergie in eV", e],
        ["E_kin,max bei W = 2,0 eV in eV", Math.max(0, e - 2.0)],
        ["Elektronen bei W = 2,0 eV?", e >= 2.0 ? "ja" : "nein"],
      ];
    },
  },
  "qa-compton": {
    input: input("Streuwinkel des Photons", "°", 0, 180, 15),
    cases: ["Vorwärtsstreuung (0°)", "Rückstreuung (180°)"],
    question:
      "Vergleiche die Wellenlängenverschiebung bei 0°, 90° und 180°. Bei welchem Winkel ist sie maximal?",
    plot: (deg) =>
      plot(
        "Streuwinkel φ in °",
        "Δλ in Compton-Wellenlängen",
        0,
        180,
        [series("1 − cos φ", (a) => 1 - Math.cos(phase(a)))],
        deg,
      ),
    readouts: (deg) => [
      ["Δλ in pm", comptonShiftPm(deg)],
      ["1 − cos φ", 1 - Math.cos(phase(deg))],
      ["λ' bei λ = 10 pm in pm", 10 + comptonShiftPm(deg)],
    ],
  },
  "qa-atomanregung": {
    input: input("Kinetische Energie der Elektronen", "eV", 0, 10, 0.5),
    cases: ["Unter der Schwelle", "Über der Schwelle"],
    caseValues: [3, 7],
    question:
      "Finde die Schwelle, ab der ein Elektron ein Atom mit 4,9-eV-Niveau anregen kann. Was geschieht mit der Restenergie?",
    plot: (E) =>
      plot(
        "Anfangsenergie in eV",
        "Restenergie nach Stoß in eV",
        0,
        10,
        [
          series("Elastischer oder Anregungsstoß", (e) =>
            e >= 4.9 ? e - 4.9 : e,
          ),
        ],
        E,
      ),
    readouts: (E) => [
      ["Anregung mit 4,9 eV möglich?", E >= 4.9 ? "ja" : "nein"],
      ["Abgegebene Energie in eV", E >= 4.9 ? 4.9 : 0],
      ["Restenergie in eV", E >= 4.9 ? E - 4.9 : E],
    ],
  },
  "qa-wasserstoff": {
    input: input("Oberes Niveau n₂", "", 3, 8, 1),
    cases: ["n₂ = 3 (Hα)", "n₂ = 8"],
    caseValues: [3, 8],
    question:
      "Vergleiche die Wellenlängen der Balmer-Linien. Wie nähern sie sich der Seriengrenze?",
    plot: (n2) =>
      plot(
        "Oberes Niveau n₂",
        "Wellenlänge in nm",
        3,
        8,
        [
          series("Übergang n₂ → n₁ = 2", (n) => hydrogenWavelengthNm(2, n)),
        ],
        n2,
      ),
    readouts: (n2) => [
      ["Wellenlänge in nm", hydrogenWavelengthNm(2, n2)],
      ["Energiedifferenz in eV", 13.605693 * (1 / 4 - 1 / n2 ** 2)],
      ["Serie", "Balmer"],
    ],
  },
  "qa-potenzialtopf": {
    input: input("Niveau n", "", 1, 4, 1),
    cases: ["n = 1", "n = 4"],
    question:
      "Vergleiche Wellenfunktion und Wahrscheinlichkeitsdichte für n = 1 und n = 2. Wo liegen Knoten und Bäuche?",
    plot: (n) =>
      plot(
        "Ort x/L",
        "Normierte Wellenfunktion",
        0,
        1,
        [
          series("ψ_n · √L", (u) => Math.SQRT2 * Math.sin(n * Math.PI * u)),
          series("|ψ_n|² · L", (u) => 2 * Math.sin(n * Math.PI * u) ** 2),
        ],
      ),
    readouts: (n) => [
      ["E_n in eV (L = 1,0 nm)", E1_BOX_NM * n * n],
      ["Knoten im Inneren", n - 1],
      ["|ψ(0,5)|² · L", 2 * Math.sin((n * Math.PI) / 2) ** 2],
    ],
  },
  "qa-mehrelektronen": {
    input: input("Elektronenzahl", "", 2, 8, 2),
    cases: ["2 Elektronen", "8 Elektronen"],
    question:
      "Vergleiche die Besetzung und die erste Anregungsenergie bei zwei und bei acht Elektronen.",
    plot: () =>
      plot(
        "Niveau n",
        "Energie in eV",
        1,
        6,
        [
          series("E_n = n² · 0,376 eV", (n) => E1_BOX_NM * n * n),
        ],
      ),
    readouts: (N) => {
      const k = N / 2;
      const occupied = Array.from({ length: k }, (_, i) => i + 1)
        .map((n) => `n=${n}: ↑↓`)
        .join(", ");
      const sum = Array.from({ length: k }, (_, i) => (i + 1) ** 2).reduce(
        (a, b) => a + b,
        0,
      );
      const delta = (2 * k + 1) * E1_BOX_NM;
      return [
        ["Besetzung", occupied],
        ["Gesamtenergie in eV", 2 * E1_BOX_NM * sum],
        ["Erste Anregung in eV", delta],
        ["Wellenlänge erste Anregung in nm", HC_EV_NM / delta],
      ];
    },
  },
  "qa-potenziale": {
    input: choice(
      "Potenzial",
      POTENTIALS.map(({ label }) => label),
    ),
    cases: ["Unendlich hoher Topf", "Wasserstoffatom"],
    caseValues: [0, 3],
    question:
      "Das Modell löst die Schrödingergleichung numerisch. Bei welchem Potenzial sind die Abstände der Niveaus gleich, bei welchem wachsen oder schrumpfen sie?",
    readouts: (mode) => {
      const [e1, e2, e3] = [1, 2, 3].map((n) => boundState(mode, n).energy);
      return [
        ["E₁ in eV", e1],
        ["E₂ in eV", e2],
        ["E₃ in eV", e3],
        ["E₂ − E₁ in eV", e2 - e1],
        ["E₃ − E₂ in eV", e3 - e2],
        mode === 3
          ? ["Zum Vergleich −13,6 eV/n²", "−13,6 · −3,4 · −1,51"]
          : ["Niveauabstände", mode === 2 ? "gleich groß" : "wachsen mit n"],
      ];
    },
  },
  "qa-roentgen": {
    input: input("Beschleunigungsspannung", "kV", 20, 100, 10),
    cases: ["20 kV", "100 kV"],
    question:
      "Vergleiche die Lage der Grenzwellenlänge und der festen Kα-Linie. Welcher Anteil hängt von U ab, welcher vom Anodenmaterial?",
    plot: (U) => {
      const lmin = 1239.841984 / U;
      const maxRaw = 0.5 / (1.5 * lmin) ** 2 / 1.5; // (w-lmin)/w³ bei w = 1,5 lmin
      return plot(
        "Wellenlänge in pm",
        "Relative Intensität (schematisch)",
        5,
        150,
        [
          series(
            "Bremsstrahlung (Mo)",
            (w) =>
              w > lmin ? ((w - lmin) / w ** 3) / maxRaw : 0,
          ),
          series(
            "Kα-Linie (Mo, 71 pm)",
            (w) =>
              U > MO_K_EDGE ? 0.75 * Math.exp(-(((w - 71) / 3.0) ** 2)) : 0,
          ),
        ],
      );
    },
    readouts: (U) => [
      ["Grenzwellenlänge in pm", 1239.841984 / U],
      ["Maximale Photonenenergie in keV", U],
      [
        "Kα-Linie von Mo (17,5 keV, 71 pm)",
        U > MO_K_EDGE ? "erscheint" : "fehlt, eU reicht nicht",
      ],
      ["Anodenmaterial", "Molybdän"],
    ],
  },
  "kp-kernaufbau": {
    input: input("Massenzahl A", "", 4, 240, 4),
    cases: ["A = 4", "A = 240"],
    question:
      "Vergleiche die Bindungsenergie pro Nukleon bei leichten, mittelschweren und schweren Kernen. Wo liegt das Maximum?",
    plot: (A) =>
      plot(
        "Massenzahl A",
        "Bindungsenergie pro Nukleon in MeV (schematisch)",
        4,
        240,
        [series("E_B/A", (a) => bindingPerNucleon(a))],
        A,
      ),
    readouts: (A) => [
      ["E_B/A in MeV (schematisch)", bindingPerNucleon(A)],
      ["Bereich", A < 20 ? "leicht" : A < 120 ? "mittelschwer" : "schwer"],
      ["Massenzahl A", A],
    ],
  },
  "kp-radioaktivitaet": {
    input: choice("Strahlungsart", [
      "Alpha-Strahlung",
      "Beta-Strahlung",
      "Gamma-Strahlung",
    ]),
    cases: ["Alpha-Strahlung", "Gamma-Strahlung"],
    caseValues: [0, 2],
    question:
      "Vergleiche, wie viel der drei Strahlungsarten durch Aluminium dringt. Welche hat eine feste Reichweite, welche nicht?",
    plot: (mode) =>
      plot(
        "Dicke des Aluminiums in mm",
        "Durchgelassener Anteil",
        0,
        8,
        [
          series(
            [
              "α mit 5 MeV: Reichweite etwa 0,02 mm",
              "β mit höchstens 2 MeV: Reichweite etwa 3,5 mm",
              "γ mit 1 MeV: exponentielle Schwächung",
            ][mode] ?? "",
            (x) => transmitted(mode, x),
          ),
        ],
      ),
    readouts: (mode) => [
      ["Ladung", ["+2e", "−e (Elektron) / +e (Positron)", "0"][mode] ?? ""],
      ["Anteil hinter 5 mm Aluminium", transmitted(mode, 5)],
      [
        "Typische Abschirmung",
        ["Papier, Haut", "einige mm Aluminium", "mehrere cm Blei"][mode] ?? "",
      ],
    ],
  },
  "kp-kernreaktionen": {
    input: input("Massendifferenz Δm = m_Anfang − m_Ende", "u", -0.05, 0.05, 0.01),
    cases: ["Endotherm (Δm < 0)", "Exotherm (Δm > 0)"],
    caseValues: [-0.04, 0.04],
    question:
      "Vergleiche die Q-Werte für positive und negative Massendifferenz. Wann ist die Reaktion exotherm?",
    plot: (dm) =>
      plot(
        "Massendifferenz Δm in u",
        "Q in MeV",
        -0.05,
        0.05,
        [series("Q = Δm · 931,5 MeV/u", (x) => x * 931.5)],
        dm,
      ),
    readouts: (dm) => [
      ["Q in MeV", dm * 931.5],
      ["Energiebilanz", dm >= 0 ? "exotherm" : "endotherm"],
      ["Massendifferenz in u", dm],
    ],
  },
  "kp-zerfallsspektren": {
    input: choice("Spektrum", [
      "Alpha-Spektrum (Am-241)",
      "Beta-Spektrum (Co-60)",
      "Gamma-Spektrum (Co-60)",
    ]),
    cases: ["Alpha-Spektrum", "Gamma-Spektrum"],
    caseValues: [0, 2],
    question:
      "Vergleiche die Form der drei Spektren. Warum ist das Betaspektrum breit und das Alphaspektrum eine scharfe Linie?",
    plot: (mode) =>
      plot(
        "Energie in MeV",
        "Relative Häufigkeit (schematisch)",
        [5.3, 0, 1][mode] ?? 0,
        [5.6, 0.4, 1.5][mode] ?? 6,
        [
          series(
            mode === 0
              ? "Alpha-Linie bei 5,49 MeV"
              : mode === 1
                ? "Kontinuierliches Betaspektrum bis 0,32 MeV"
                : "Gamma-Linien bei 1,17 und 1,33 MeV",
            (w) =>
              mode === 0
                ? Math.exp(-(((w - 5.49) / 0.008) ** 2))
                : mode === 1
                  ? w > 0 && w < 0.317
                    ? 2.6 * Math.sqrt(w / 0.317) * (1 - w / 0.317)
                    : 0
                  : Math.exp(-(((w - 1.17) / 0.008) ** 2)) +
                    Math.exp(-(((w - 1.33) / 0.008) ** 2)),
          ),
        ],
      ),
    readouts: (mode) => [
      [
        "Spektrumsform",
        ["scharfe Linie", "kontinuierlich", "zwei scharfe Linien"][mode] ?? "",
      ],
      [
        "Maximale Energie in MeV",
        [5.49, 0.317, 1.33][mode] ?? 0,
      ],
      [
        "Endteilchen",
        ["Tochterkern + Alpha", "Tochterkern + Elektron + Antineutrino", "Tochterkern + γ"]
          [mode] ?? "",
      ],
    ],
  },
  "kp-zerfallsgesetz": {
    input: input("Zeit", "d", 0, 40, 2),
    cases: ["0 Tage", "40 Tage"],
    question:
      "Vergleiche die relative Aktivität nach einer und nach drei Halbwertszeiten. Warum ist die Kurve keine Gerade?",
    plot: (t) =>
      plot(
        "Zeit in Tagen",
        "Relative Aktivität",
        0,
        40,
        [series("A/A₀ = e^{−λt} mit T₁/₂ = 8 d", (x) => 2 ** (-x / 8))],
        t,
      ),
    readouts: (t) => [
      ["Relative Aktivität", 2 ** (-t / 8)],
      ["Anzahl Halbwertszeiten", t / 8],
      ["Aktivität bei A₀ = 1200 Bq", 1200 * 2 ** (-t / 8)],
    ],
  },
  "kp-abschirmung": {
    input: input("Absorberdicke", "mm", 0, 12, 1),
    cases: ["0 mm", "12 mm"],
    question:
      "Vergleiche die Intensität nach einer und nach drei Halbwertsdicken. Warum halbiert sich die Intensität in gleichen Dickenabständen?",
    plot: (x) =>
      plot(
        "Absorberdicke in mm",
        "Relative Intensität",
        0,
        12,
        [series("I/I₀ = 2^{−x/4 mm}", (d) => 2 ** (-d / 4))],
        x,
      ),
    readouts: (x) => [
      ["Relative Intensität", 2 ** (-x / 4)],
      ["Anzahl Halbwertsdicken", x / 4],
      ["Intensität bei I₀ = 800 Imp/min", 800 * 2 ** (-x / 4)],
    ],
  },
  "ef-ladung": {
    input: input("Anzahl Elementarladungen n", "", 1, 5, 1),
    cases: ["n = 1", "n = 5"],
    question:
      "Vergleiche die Schwebespannung bei n = 1 und n = 5. Warum sind nur ganzzahlige Vielfache von e möglich?",
    plot: (n) =>
      plot(
        "Anzahl Elementarladungen n",
        "Ladung q in 10⁻¹⁹ C",
        1,
        5,
        [series("q = n · e", (x) => (x * E_CHARGE) / 1e-19)],
        n,
      ),
    readouts: (n) => {
      const mass = 8.2e-15;
      const d = 0.005;
      const voltage = (mass * g * d) / (n * E_CHARGE);
      return [
        ["Ladung in 10⁻¹⁹ C", (n * E_CHARGE) / 1e-19],
        ["Schwebespannung in V", voltage],
        ["Anzahl Elementarladungen n", n],
      ];
    },
  },
  "ef-forschung": {
    input: input("Energie des Elektrons", "GeV", 1, 20, 1),
    cases: ["1 GeV", "20 GeV"],
    question:
      "Vergleiche die Wellenlänge bei 1 und 20 GeV. Warum braucht man hohe Energien für die Untersuchung kleiner Strukturen?",
    plot: (E) =>
      plot(
        "Energie in GeV",
        "de-Broglie-Wellenlänge in fm",
        1,
        20,
        [series("λ = h c/E", (x) => 1.239841984 / x)],
        E,
      ),
    readouts: (E) => [
      ["de-Broglie-Wellenlänge in fm", 1.239841984 / E],
      ["Energie in GeV", E],
      [
        "Verhältnis zum Protonendurchmesser (1,7 fm)",
        1.239841984 / E / 1.7,
      ],
    ],
  },
  "ew-rueckkopplung": {
    input: choice("Rückkopplung", [
      "Gegenphase (dämpfend)",
      "Ohne wirksame Rückkopplung",
      "In Phase, ausreichend",
    ]),
    cases: ["Gegenphase (dämpfend)", "In Phase, ausreichend"],
    caseValues: [0, 2],
    question:
      "Vergleiche die drei Kurven. Wie wirkt sich die Phasenlage der Rückkopplung auf die Amplitude aus?",
    plot: (mode) => {
      const decay = [0.25, 0.08, 0][mode] ?? 0.25;
      return plot(
        "Zeit in Perioden",
        "Normierte Spannung U/U₀",
        0,
        5,
        [
          series("Schwingung mit Rückkopplung", (t) =>
            Math.exp(-decay * t) * Math.cos(tau * t),
          ),
          series("Einhüllende", (t) => Math.exp(-decay * t)),
        ],
      );
    },
    readouts: (mode) => {
      const decay = [0.25, 0.08, 0][mode] ?? 0.25;
      return [
        [
          "Rückkopplung",
          ["Gegenphase", "Ohne wirksame Rückkopplung", "In Phase, ausreichend"][
            mode
          ] ?? "",
        ],
        ["Amplitude nach 1 Periode", Math.exp(-decay)],
        ["Amplitude nach 5 Perioden", Math.exp(-decay * 5)],
      ];
    },
  },
  "ew-gekoppelt": {
    input: input("Erregerfrequenz", "kHz", 50, 150, 10),
    cases: ["50 kHz (verstimmt)", "100 kHz (Resonanz)"],
    caseValues: [50, 100],
    question:
      "Vergleiche 100 kHz mit 50 kHz. Bei welcher Frequenz ist die Resonatorspannung maximal, und wie ändert sich die Phasenverschiebung?",
    plot: (f) => {
      const f0 = 100;
      const Q = 4;
      const det = (x: number) => Q * (x / f0 - f0 / x);
      return plot(
        "Erregerfrequenz in kHz",
        "Relative Werte",
        50,
        150,
        [
          series(
            "Resonatorspannung U_R/U_max",
            (x) => 1 / Math.sqrt(1 + det(x) ** 2),
          ),
          series(
            "Phasenverschiebung / 90°",
            (x) => (90 + (180 / Math.PI) * Math.atan(det(x))) / 90,
          ),
        ],
        f,
      );
    },
    readouts: (f) => {
      const f0 = 100;
      const Q = 4;
      const det = Q * (f / f0 - f0 / f);
      return [
        ["Resonatorspannung U_R/U_max", 1 / Math.sqrt(1 + det ** 2)],
        ["Phasenverschiebung in °", 90 + (180 / Math.PI) * Math.atan(det)],
        ["Verstimmung in kHz", f - f0],
      ];
    },
  },
  "ew-strahlung": relation(
    input("Abstand von einer 1-W-Quelle", "m", 0.2, 4, 0.2),
    ["0,2 m", "4,0 m"],
    "Vergleiche die Intensität bei kleinem und großem Abstand. Warum schützt Abstand, und warum ionisiert WLAN-Strahlung nicht?",
    "Intensität in W/m²",
    series("I = P/(4πr²) mit P = 1 W", (r) => 1 / (4 * Math.PI * r * r)),
  ),
  "ew-anwendung": {
    input: input("Abstand x des Maximums auf dem Schirm", "cm", 2, 8, 0.1),
    cases: ["x = 2 cm", "x = 8 cm"],
    question:
      "Vergleiche den berechneten Spurabstand bei x = 2 cm und x = 8 cm. Wie hängt d mit dem Beugungswinkel zusammen?",
    plot: (x) =>
      plot(
        "Abstand x auf dem Schirm in cm",
        "Spurabstand d in µm",
        2,
        8,
        [
          series(
            "λ = 650 nm, L = 10 cm, k = 1",
            (value) => 0.65 * Math.sqrt(value * value + 100) / value,
          ),
        ],
        x,
      ),
    readouts: (x) => {
      const sin = x / Math.sqrt(x * x + 100);
      return [
        ["sin θ", sin],
        ["Spurabstand d in µm", 0.65 / sin],
        ["Abstand x in cm", x],
      ];
    },
  },
  "qa-mehrdimensional": {
    input: input("Kantenverhältnis Ly/Lx", "", 1, 2, 0.25),
    cases: ["Würfel (1:1)", "Quader (2:1)"],
    question:
      "Vergleiche die Zustände (1,1,2), (1,2,1) und (2,1,1) bei Ly/Lx = 1 und bei Ly/Lx = 2. Wann sind sie entartet, wann spaltet sich ein Niveau ab?",
    plot: (ratio) =>
      plot(
        "Kantenverhältnis Ly/Lx",
        "relative Energie in E₁",
        1,
        2,
        [
          series("(1,1,2) und (2,1,1)", (r) => 5 + 1 / (r * r)),
          series("(1,2,1)", (r) => 2 + 4 / (r * r)),
        ],
        ratio,
      ),
    readouts: (ratio) => [
      ["Verhältnis Ly/Lx", ratio],
      [
        "Zustand (1,2,1)",
        ratio === 1
          ? "energiegleich mit (1,1,2) und (2,1,1)"
          : "energetisch tiefer als (1,1,2) und (2,1,1)",
      ],
      [
        "Entartung von (1,1,2), (1,2,1), (2,1,1)",
        ratio === 1
          ? "dreifach entartet"
          : "nur (1,1,2) und (2,1,1) bleiben gleich",
      ],
    ],
  },
  "kp-streuung": {
    input: input("Kinetische Energie des Elektrons", "MeV", 10, 300, 10),
    cases: ["10 MeV", "300 MeV"],
    question:
      "Vergleiche die Wellenlänge bei 10 MeV und 300 MeV. Warum braucht man für kleinere Strukturen höhere Energien?",
    plot: (E) =>
      plot(
        "Kinetische Energie in MeV",
        "de-Broglie-Wellenlänge in fm",
        10,
        300,
        [
          series("λ = h c/(p c) für ein Elektron", (value) => {
            const pc = Math.sqrt((value + 0.511) ** 2 - 0.511 ** 2);
            return 1239.841984 / pc;
          }),
        ],
        E,
      ),
    readouts: (E) => {
      const pc = Math.sqrt((E + 0.511) ** 2 - 0.511 ** 2);
      const lambda = 1239.841984 / pc;
      return [
        ["Impuls p c in MeV", pc],
        ["de-Broglie-Wellenlänge in fm", lambda],
        ["Auflösung von 5 fm?", lambda <= 5 ? "möglich" : "nicht möglich"],
      ];
    },
  },
  "kp-strahlenschutz": {
    input: input("Energiedosis", "mGy", 1, 20, 1),
    cases: ["1 mGy", "20 mGy"],
    question:
      "Vergleiche die Äquivalentdosis für Gamma- und Alpha-Strahlung bei gleicher Energiedosis. Warum ist der Wichtungsfaktor unterschiedlich?",
    plot: (D) =>
      plot(
        "Energiedosis D in mGy",
        "Äquivalentdosis H in mSv",
        1,
        20,
        [
          series("Gamma- und Betastrahlung (w_R = 1)", (x) => x),
          series("Alpha-Strahlung (w_R = 20)", (x) => 20 * x),
        ],
        D,
      ),
    readouts: (D) => [
      ["Äquivalentdosis Gamma in mSv", D],
      ["Äquivalentdosis Alpha in mSv", 20 * D],
      ["Verhältnis Alpha zu Gamma", 20],
    ],
  },
  ...ABU_LABS,
};
