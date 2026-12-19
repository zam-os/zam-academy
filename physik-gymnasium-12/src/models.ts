import type { ModelKind } from "./model/types";

export interface ModelState {
  selected: string;
  values: Record<string, number>;
}

export interface Param {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  /** Names of the settings when the values stand for a choice instead of a number. */
  options?: string[];
}

interface Scenario {
  id: string;
  label: string;
  values: Record<string, number>;
}

/** Elektrische Feldkonstante in A·s/(V·m). */
export const EPS0 = 8.8541878128e-12;
/** Magnetische Feldkonstante in V·s/(A·m). */
export const MU0 = 4 * Math.PI * 1e-7;
/** Coulomb-Konstante 1 / (4π·ε₀) in N·m²/C². */
export const K_COULOMB = 1 / (4 * Math.PI * EPS0);
/** Elementarladung in C. */
export const E_CHARGE = 1.602176634e-19;
/** Elektronenmasse in kg. */
export const M_E = 9.1093837015e-31;
/** Protonenmasse in kg. */
export const M_P = 1.67262192369e-27;
/** Atomare Masseneinheit u in kg. */
export const U_ATOMIC = 1.6605390666e-27;
/** Lichtgeschwindigkeit im Vakuum in m/s. */
export const C_LIGHT = 2.99792458e8;
/** Planck'sches Wirkungsquantum in J·s. */
export const H_PLANCK = 6.62607015e-34;

/** Frei gewählte Beispielbewertungen (1 schwach … 5 stark) für die Alltagsbewertung. */
export const EM_UTILITY_OPTIONS = [
  { name: "Headset / Freisprechen bei gutem Empfang", scores: [4, 4, 4] },
  { name: "Telefonat am Ohr bei schwachem Netz", scores: [1, 5, 5] },
  { name: "Flugmodus / Kabelverbindung", scores: [5, 2, 3] },
];
export const EM_UTILITY_CRITERIA = [
  "Geringe Feldexposition (SAR)",
  "Erreichbarkeit und Alltagstauglichkeit",
  "Geringer Aufwand und Kosten",
];

function p(
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  unit: string,
  options?: string[],
): Param {
  return { key, label, min, max, step, unit, ...(options ? { options } : {}) };
}

function s(
  id: string,
  label: string,
  values: Record<string, number>,
): Scenario {
  return { id, label, values };
}

export const PARAMS: Record<ModelKind, Param[]> = {
  efield: [
    p("mode", "Feldform", 0, 2, 1, "", [
      "Plattenkondensator",
      "Punktladung +",
      "Elektrischer Dipol",
    ]),
    p("q", "Probeladung q", 1, 5, 1, "µC"),
    p("E", "Elektrische Feldstärke E", 10, 100, 10, "kV/m"),
  ],
  superpos: [
    p("e1", "Feldstärke E₁ (waagrecht)", 10, 50, 10, "kV/m"),
    p("e2", "Feldstärke E₂", 10, 50, 10, "kV/m"),
    p("angle", "Winkel zwischen E₁ und E₂", 0, 180, 30, "°"),
  ],
  coulomb: [
    p("q1", "Ladung q₁", 1, 5, 1, "µC"),
    p("q2", "Ladung q₂", 1, 5, 1, "µC"),
    p("r", "Abstand r", 10, 50, 5, "cm"),
    p("sign", "Vorzeichen", 0, 1, 1, "", [
      "Gleichnamig (Abstoßung)",
      "Ungleichnamig (Anziehung)",
    ]),
  ],
  capacitor: [
    p("mode", "Zustand", 0, 1, 1, "", [
      "An Quelle (U₀ fest)",
      "Getrennt nach Laden bei d₀ = 2 mm (Q fest)",
    ]),
    p("A", "Plattenfläche A", 100, 500, 50, "cm²"),
    p("d", "Plattenabstand d", 1, 10, 1, "mm"),
    p("u0", "Ladespannung U₀", 100, 500, 50, "V"),
  ],
  dielectric: [
    p("mode", "Zustand", 0, 1, 1, "", [
      "An Quelle (U fest)",
      "Getrennt (Q fest)",
    ]),
    p("A", "Plattenfläche A", 100, 400, 50, "cm²"),
    p("d", "Plattenabstand d", 1, 5, 1, "mm"),
    p("er", "Dielektrizitätszahl ε_r", 1, 6, 0.5, ""),
    p("u0", "Ladespannung U₀", 100, 400, 100, "V"),
  ],
  rc: [
    p("mode", "Vorgang", 0, 1, 1, "", ["Entladung", "Aufladung"]),
    p("R", "Widerstand R", 10, 100, 10, "kΩ"),
    p("C", "Kapazität C", 10, 100, 10, "µF"),
    p("u0", "Spannung U₀", 2, 12, 2, "V"),
  ],
  rcdgl: [
    p("R", "Widerstand R", 10, 50, 10, "kΩ"),
    p("C", "Kapazität C", 20, 100, 20, "µF"),
    p("u0", "Anfangsspannung U₀", 4, 12, 2, "V"),
    p("dt", "Zeitschritt Δt (Euler)", 0.1, 1, 0.1, "s"),
  ],
  potential: [
    p("U", "Plattenspannung U", 50, 300, 50, "V"),
    p("d", "Plattenabstand d", 2, 10, 2, "cm"),
    p("pos", "Position zwischen den Platten", 0, 100, 10, "%"),
    p("q", "Probeladung q", 1, 5, 1, "µC"),
  ],
  relparticle: [
    p("particle", "Teilchen", 0, 1, 1, "", ["Elektron", "Proton"]),
    p("U", "Beschleunigungsspannung U_B", 20, 500, 20, "kV"),
  ],
  deflection: [
    p("Ub", "Beschleunigungsspannung U_B", 1, 5, 0.5, "kV"),
    p("Uy", "Ablenkspannung U_y", 50, 300, 50, "V"),
    p("d", "Plattenabstand d", 2, 6, 1, "cm"),
    p("l", "Plattenlänge l", 4, 12, 2, "cm"),
  ],
  solenoid: [
    p("N", "Windungszahl N", 100, 1000, 100, ""),
    p("l", "Spulenlänge l", 10, 50, 5, "cm"),
    p("I", "Stromstärke I", 0.5, 5, 0.5, "A"),
    p("core", "Kern", 0, 1, 1, "", ["Luftkern (μ_r = 1)", "Eisenkern (μ_r = 400)"]),
  ],
  lorentz: [
    p("Ub", "Beschleunigungsspannung U_B", 100, 500, 50, "V"),
    p("B", "Flussdichte B", 0.5, 3, 0.25, "mT"),
    p("dir", "Feldrichtung B", 0, 1, 1, "", [
      "In die Ebene (×)",
      "Aus der Ebene (·)",
    ]),
  ],
  massspec: [
    p("E", "Feldstärke E im Wien-Filter", 10, 50, 5, "kV/m"),
    p("B1", "Flussdichte B₁ (Wien-Filter)", 50, 200, 25, "mT"),
    p("B2", "Flussdichte B₂ (Ablenkung)", 100, 400, 50, "mT"),
    p("A", "Massenzahl A des Ions", 12, 24, 2, "u"),
  ],
  hall: [
    p("mat", "Material", 0, 1, 1, "", [
      "Silizium dotiert (Halbleiter)",
      "Kupfer (Metall)",
    ]),
    p("I", "Querstrom I", 0.5, 5, 0.5, "A"),
    p("B", "Flussdichte B", 0.1, 1, 0.1, "T"),
    p("d", "Plättchendicke d", 0.1, 1, 0.1, "mm"),
  ],
  induction: [
    p("N", "Windungszahl N", 100, 1000, 100, ""),
    p("A", "Spulenfläche A", 10, 50, 10, "cm²"),
    p("dB", "Änderung ΔB", 20, 200, 20, "mT"),
    p("dt", "Änderungsdauer Δt", 0.1, 1, 0.1, "s"),
  ],
  generator: [
    p("N", "Windungszahl N", 50, 500, 50, ""),
    p("A", "Spulenfläche A", 20, 100, 20, "cm²"),
    p("B", "Flussdichte B", 50, 300, 50, "mT"),
    p("f", "Drehfrequenz f", 1, 10, 1, "Hz"),
  ],
  selfind: [
    p("L", "Induktivität L", 50, 500, 50, "mH"),
    p("I", "Stromstärke I", 0.5, 3, 0.5, "A"),
    p("dt", "Schaltzeit Δt", 1, 10, 1, "ms"),
  ],
  rldgl: [
    p("mode", "Schaltvorgang", 0, 1, 1, "", ["Einschalten", "Ausschalten"]),
    p("u0", "Quellenspannung U₀", 2, 12, 2, "V"),
    p("R", "Widerstand R", 5, 50, 5, "Ω"),
    p("L", "Induktivität L", 100, 1000, 100, "mH"),
  ],
  eddybrake: [
    p("B", "Flussdichte B des Bremsmagneten", 0.1, 1, 0.1, "T"),
    p("v0", "Anfangsgeschwindigkeit v₀", 1, 5, 0.5, "m/s"),
    p("mat", "Scheibenmaterial", 0, 2, 1, "", [
      "Aluminium (guter Leiter)",
      "Kupfer (sehr guter Leiter)",
      "Kunststoff (Isolator)",
    ]),
  ],
  lc: [
    p("L", "Induktivität L", 10, 200, 10, "mH"),
    p("C", "Kapazität C", 1, 20, 1, "µF"),
    p("u0", "Startspannung U₀", 2, 12, 2, "V"),
    p("phase", "Zeitpunkt in T", 0, 1, 0.125, "T"),
  ],
  lcanalogy: [
    p("inertia", "Trägheit (L in H bzw. m in kg)", 0.1, 1, 0.1, ""),
    p("restore", "Rückstellgröße (1/C in F⁻¹ bzw. D in N/m)", 10, 100, 10, ""),
    p("amp", "Startauslenkung (relativ)", 1, 5, 1, ""),
  ],
  damped: [
    p("f0", "Eigenfrequenz f₀", 1, 5, 0.5, "Hz"),
    p("delta", "Abklingkonstante δ", 0, 2, 0.25, "1/s"),
    p("A0", "Startamplitude", 1, 5, 1, "cm"),
  ],
  resonance: [
    p("f0", "Eigenfrequenz f₀", 2, 6, 0.5, "Hz"),
    p("f", "Erregerfrequenz f", 0.5, 10, 0.5, "Hz"),
    p("damp", "Dämpfung", 0, 2, 1, "", ["Schwach", "Mittel", "Stark"]),
  ],
  phasor: [
    p("u0", "Scheitelspannung Û", 5, 20, 5, "V"),
    p("f", "Frequenz f", 1, 5, 1, "Hz"),
    p("phi", "Phasenverschiebung φ", -90, 90, 30, "°"),
    p("t", "Zeitpunkt t", 0, 500, 25, "ms"),
  ],
  acfilter: [
    p("circuit", "Schaltung", 0, 2, 1, "", [
      "RC-Tiefpass",
      "RC-Hochpass",
      "RL-Tiefpass",
    ]),
    p("R", "Widerstand R", 100, 500, 100, "Ω"),
    p("C", "Kapazität C", 2, 10, 2, "µF"),
    p("L", "Induktivität L", 100, 500, 100, "mH"),
    p("f", "Frequenz f", 50, 500, 50, "Hz"),
  ],
  dipole: [
    p("f", "Frequenz f", 50, 300, 50, "MHz"),
    p("phase", "Phase t / T", 0, 0.875, 0.125, "T"),
  ],
  maxwell: [
    p("step", "Kausalkette", 0, 2, 1, "", [
      "E-Feld-Änderung → B-Wirbel",
      "B-Feld-Änderung → E-Wirbel",
      "Verkettete Welle im Raum",
    ]),
    p("rate", "Änderungsrate", 1, 5, 1, ""),
  ],
  polarization: [
    p("mode", "Einfallendes Licht", 0, 1, 1, "", [
      "Linear polarisiert",
      "Unpolarisiert",
    ]),
    p("alpha", "Filterwinkel α", 0, 90, 15, "°"),
    p("i0", "Ausgangsintensität I₀", 10, 100, 10, "W/m²"),
  ],
  emwave: [
    p("E0", "Amplitude E₀", 1, 10, 1, "V/m"),
    p("lambda", "Wellenlänge λ", 1, 4, 0.5, "m"),
    p("t", "Zeitpunkt t", 0, 20, 2, "ns"),
  ],
  doubleslit: [
    p("lambda", "Wellenlänge λ", 400, 700, 50, "nm"),
    p("b", "Spaltabstand b", 0.1, 0.5, 0.1, "mm"),
    p("a", "Schirmabstand a", 1, 4, 1, "m"),
    p("k", "Ordnung k", 1, 3, 1, ""),
  ],
  wavephasor: [
    p("ds", "Gangunterschied Δs", 0, 2, 0.125, "λ"),
    p("a1", "Amplitude 1", 1, 5, 1, ""),
    p("a2", "Amplitude 2", 1, 5, 1, ""),
  ],
  grating: [
    p("lambda", "Wellenlänge λ", 420, 660, 40, "nm"),
    p("g", "Gitterkonstante g", 1, 5, 0.5, "µm"),
    p("k", "Beugungsordnung k", 1, 3, 1, ""),
  ],
  multislit: [
    p("N", "Spaltzahl N", 2, 8, 1, ""),
    p("dphi", "Phasendifferenz Δφ", 0, 360, 15, "°"),
  ],
  singleslit: [
    p("b", "Spaltbreite b", 10, 100, 10, "µm"),
    p("lambda", "Wellenlänge λ", 400, 700, 50, "nm"),
    p("alpha", "Winkel α", 0, 8, 0.5, "°"),
  ],
  bragg: [
    p("d", "Netzebenenabstand d", 150, 400, 50, "pm"),
    p("lambda", "Wellenlänge λ", 50, 200, 25, "pm"),
    p("k", "Ordnung k", 1, 3, 1, ""),
  ],
  xray: [
    p("U", "Röhrenspannung U_B", 10, 100, 10, "kV"),
    p("target", "Anodenmaterial", 0, 1, 1, "", [
      "Molybdän (Z = 42)",
      "Wolfram (Z = 74)",
    ]),
  ],
  spectrum: [
    p("logF", "Frequenz-Exponent lg(f / Hz)", 4, 20, 0.5, ""),
  ],
  emutility: [
    p("w1", "Gewicht Feldexposition", 0, 10, 1, ""),
    p("w2", "Gewicht Alltagstauglichkeit", 0, 10, 1, ""),
    p("w3", "Gewicht Aufwand & Kosten", 0, 10, 1, ""),
  ],
  rcregress: [
    p("R", "Widerstand R", 20, 100, 20, "kΩ"),
    p("C", "Kapazität C", 10, 50, 10, "µF"),
    p("noise", "Messstreuung", 0, 5, 1, "%"),
  ],
  helmholtz: [
    p("R", "Spulenradius R", 10, 25, 5, "cm"),
    p("I", "Stromstärke I", 1, 4, 0.5, "A"),
    p("sep", "Spulenabstand in R", 0.5, 2, 0.25, "R"),
  ],
  daq: [
    p("fSig", "Signalfrequenz f_sig", 1, 10, 1, "Hz"),
    p("fSample", "Abtastrate f_abtast", 5, 50, 5, "Hz"),
    p("bits", "Auflösung des Wandlers", 2, 6, 1, "Bit"),
  ],
  structure: [
    p("lambda", "Wellenlänge λ", 450, 650, 50, "nm"),
    p("a", "Schirmabstand a", 1, 3, 0.5, "m"),
    p("d", "Strukturgröße d", 40, 120, 20, "µm"),
    p("dx", "Ableseunsicherheit Δs", 0.2, 2, 0.2, "mm"),
  ],
};

export const MODEL_SCENARIOS: Record<ModelKind, Scenario[]> = {
  efield: [
    s("plate", "Plattenkondensator · homogen", { mode: 0, q: 2, E: 50 }),
    s("point", "Punktladung · radial", { mode: 1, q: 2, E: 50 }),
    s("dipole", "Elektrischer Dipol", { mode: 2, q: 2, E: 50 }),
    s("strong", "Doppelte Feldstärke", { mode: 0, q: 2, E: 100 }),
  ],
  superpos: [
    s("parallel", "Gleichgerichtet (0°)", { e1: 30, e2: 20, angle: 0 }),
    s("ortho", "Orthogonal (90°)", { e1: 30, e2: 40, angle: 90 }),
    s("anti", "Entgegengesetzt (180°)", { e1: 40, e2: 30, angle: 180 }),
    s("oblique", "Winkel 60°", { e1: 30, e2: 30, angle: 60 }),
  ],
  coulomb: [
    s("base", "Ausgangsabstand 20 cm", { q1: 2, q2: 2, r: 20, sign: 0 }),
    s("half", "Halber Abstand (10 cm)", { q1: 2, q2: 2, r: 10, sign: 0 }),
    s("double", "Doppelte Ladung q₁", { q1: 4, q2: 2, r: 20, sign: 0 }),
    s("attract", "Anziehung", { q1: 2, q2: 2, r: 20, sign: 1 }),
  ],
  capacitor: [
    s("source2", "An Quelle · d = 2 mm", { mode: 0, A: 200, d: 2, u0: 200 }),
    s("source4", "An Quelle · d verdoppelt", { mode: 0, A: 200, d: 4, u0: 200 }),
    s("iso2", "Getrennt · Start bei d = 2 mm", { mode: 1, A: 200, d: 2, u0: 200 }),
    s("iso4", "Getrennt · d verdoppelt", { mode: 1, A: 200, d: 4, u0: 200 }),
  ],
  dielectric: [
    s("air", "Luft (ε_r = 1)", { mode: 0, A: 200, d: 2, er: 1, u0: 200 }),
    s("paper", "Papier an Quelle (ε_r = 2,5)", { mode: 0, A: 200, d: 2, er: 2.5, u0: 200 }),
    s("glass", "Glas an Quelle (ε_r = 5)", { mode: 0, A: 200, d: 2, er: 5, u0: 200 }),
    s("iso", "Glas bei getrennten Platten", { mode: 1, A: 200, d: 2, er: 5, u0: 200 }),
  ],
  rc: [
    s("base", "Entladung · τ = 1 s", { mode: 0, R: 50, C: 20, u0: 10 }),
    s("slow", "Doppelte Kapazität · τ = 2 s", { mode: 0, R: 50, C: 40, u0: 10 }),
    s("fast", "Kleiner Widerstand · τ = 0,4 s", { mode: 0, R: 20, C: 20, u0: 10 }),
    s("charge", "Aufladung · τ = 1 s", { mode: 1, R: 50, C: 20, u0: 10 }),
  ],
  rcdgl: [
    s("exact", "Kleiner Schritt (Δt = 0,1 s)", { R: 20, C: 40, u0: 10, dt: 0.1 }),
    s("coarse", "Grober Schritt (Δt = 0,8 s)", { R: 20, C: 40, u0: 10, dt: 0.8 }),
    s("slow", "Doppelte Zeitkonstante", { R: 40, C: 40, u0: 10, dt: 0.1 }),
  ],
  potential: [
    s("mid", "Mitte (50 %)", { U: 200, d: 4, pos: 50, q: 2 }),
    s("high", "Nahe Plusplatte (90 %)", { U: 200, d: 4, pos: 90, q: 2 }),
    s("wide", "Doppelter Abstand", { U: 200, d: 8, pos: 50, q: 2 }),
  ],
  relparticle: [
    s("low", "Elektron · 20 kV", { particle: 0, U: 20 }),
    s("mid", "Elektron · 200 kV", { particle: 0, U: 200 }),
    s("high", "Elektron · 500 kV", { particle: 0, U: 500 }),
    s("proton", "Proton · 500 kV", { particle: 1, U: 500 }),
  ],
  deflection: [
    s("base", "Mittlere Ablenkung", { Ub: 2, Uy: 150, d: 4, l: 8 }),
    s("strong", "Hohe Ablenkspannung", { Ub: 2, Uy: 300, d: 4, l: 8 }),
    s("fast", "Schnelle Elektronen (U_B hoch)", { Ub: 4, Uy: 150, d: 4, l: 8 }),
  ],
  solenoid: [
    s("air", "Luftspule", { N: 500, l: 25, I: 2, core: 0 }),
    s("doubleI", "Doppelter Strom", { N: 500, l: 25, I: 4, core: 0 }),
    s("iron", "Mit Eisenkern", { N: 500, l: 25, I: 2, core: 1 }),
  ],
  lorentz: [
    s("base", "Kreisbahn im Fadenstrahlrohr", { Ub: 250, B: 1.5, dir: 0 }),
    s("tight", "Stärkeres Magnetfeld", { Ub: 250, B: 3, dir: 0 }),
    s("wide", "Höhere Beschleunigungsspannung", { Ub: 450, B: 1.5, dir: 0 }),
    s("flip", "Umgekehrte Feldrichtung", { Ub: 250, B: 1.5, dir: 1 }),
  ],
  massspec: [
    s("c12", "Kohlenstoff-12", { E: 20, B1: 100, B2: 200, A: 12 }),
    s("o16", "Sauerstoff-16", { E: 20, B1: 100, B2: 200, A: 16 }),
    s("ne20", "Neon-20", { E: 20, B1: 100, B2: 200, A: 20 }),
    s("strongB2", "Stärkeres Trennfeld B₂", { E: 20, B1: 100, B2: 400, A: 16 }),
  ],
  hall: [
    s("si", "Dotierter Halbleiter", { mat: 0, I: 2, B: 0.5, d: 0.5 }),
    s("siDouble", "Doppeltes Magnetfeld", { mat: 0, I: 2, B: 1, d: 0.5 }),
    s("cu", "Kupfer (Metall)", { mat: 1, I: 2, B: 0.5, d: 0.5 }),
  ],
  induction: [
    s("base", "Ausgangspuls", { N: 500, A: 30, dB: 100, dt: 0.5 }),
    s("fast", "Schnellere Änderung", { N: 500, A: 30, dB: 100, dt: 0.2 }),
    s("turns", "Doppelte Windungszahl", { N: 1000, A: 30, dB: 100, dt: 0.5 }),
  ],
  generator: [
    s("base", "2 Hz · Standard", { N: 200, A: 40, B: 150, f: 2 }),
    s("fast", "Doppelte Drehfrequenz (4 Hz)", { N: 200, A: 40, B: 150, f: 4 }),
    s("strong", "Doppeltes B-Feld", { N: 200, A: 40, B: 300, f: 2 }),
  ],
  selfind: [
    s("base", "Langsam ausschalten", { L: 200, I: 2, dt: 10 }),
    s("fast", "Schnell unterbrechen (1 ms)", { L: 200, I: 2, dt: 1 }),
    s("bigL", "Große Induktivität", { L: 500, I: 2, dt: 10 }),
  ],
  rldgl: [
    s("on", "Einschalten · τ = 20 ms", { mode: 0, u0: 10, R: 25, L: 500 }),
    s("fastOn", "Kleineres L · τ = 4 ms", { mode: 0, u0: 10, R: 25, L: 100 }),
    s("off", "Ausschalten", { mode: 1, u0: 10, R: 25, L: 500 }),
  ],
  eddybrake: [
    s("alu", "Aluminiumscheibe", { B: 0.6, v0: 4, mat: 0 }),
    s("cu", "Kupferscheibe (weniger Widerstand)", { B: 0.6, v0: 4, mat: 1 }),
    s("plastic", "Kunststoffscheibe", { B: 0.6, v0: 4, mat: 2 }),
  ],
  lc: [
    s("start", "t = 0 · Energie im Kondensator", { L: 50, C: 10, u0: 10, phase: 0 }),
    s("quarter", "t = T/4 · Energie in der Spule", { L: 50, C: 10, u0: 10, phase: 0.25 }),
    s("eighth", "t = T/8 · Energie geteilt", { L: 50, C: 10, u0: 10, phase: 0.125 }),
    s("fourL", "Vierfache Induktivität (2·T)", { L: 200, C: 10, u0: 10, phase: 0.25 }),
  ],
  lcanalogy: [
    s("base", "Ausgangsschwingung", { inertia: 0.4, restore: 40, amp: 3 }),
    s("heavy", "Vierfache Trägheit (L bzw. m)", { inertia: 1, restore: 40, amp: 3 }),
    s("stiff", "Stärkere Rückstellung (1/C bzw. D)", { inertia: 0.4, restore: 100, amp: 3 }),
  ],
  damped: [
    s("free", "Ungedämpft (δ = 0)", { f0: 2, delta: 0, A0: 4 }),
    s("weak", "Schwache Dämpfung", { f0: 2, delta: 0.5, A0: 4 }),
    s("strong", "Starke Dämpfung", { f0: 2, delta: 1.5, A0: 4 }),
  ],
  resonance: [
    s("below", "Unter Resonanz (1,5 Hz)", { f0: 4, f: 1.5, damp: 0 }),
    s("peak", "Resonanzfall (f = f₀ = 4 Hz)", { f0: 4, f: 4, damp: 0 }),
    s("damped", "Resonanz bei starker Dämpfung", { f0: 4, f: 4, damp: 2 }),
    s("above", "Oberhalb Resonanz (7 Hz)", { f0: 4, f: 7, damp: 0 }),
  ],
  phasor: [
    s("inphase", "Ohmscher Widerstand (φ = 0°)", { u0: 10, f: 2, phi: 0, t: 50 }),
    s("cap", "Kondensator (Strom eilt 90° vor)", { u0: 10, f: 2, phi: 90, t: 50 }),
    s("coil", "Spule (Strom eilt 90° nach)", { u0: 10, f: 2, phi: -90, t: 50 }),
  ],
  acfilter: [
    s("low50", "RC-Tiefpass bei 50 Hz", { circuit: 0, R: 200, C: 6, L: 200, f: 50 }),
    s("low400", "RC-Tiefpass bei 400 Hz", { circuit: 0, R: 200, C: 6, L: 200, f: 400 }),
    s("high400", "RC-Hochpass bei 400 Hz", { circuit: 1, R: 200, C: 6, L: 200, f: 400 }),
    s("rl400", "RL-Tiefpass bei 400 Hz", { circuit: 2, R: 200, C: 6, L: 200, f: 400 }),
  ],
  dipole: [
    s("t0", "t = 0 · Ladung maximal, I = 0", { f: 150, phase: 0 }),
    s("tquarter", "t = T/4 · Strom maximal", { f: 150, phase: 0.25 }),
    s("thalf", "t = T/2 · umgekehrte Polung", { f: 150, phase: 0.5 }),
  ],
  maxwell: [
    s("eToB", "Änderung von E erzeugt B-Wirbel", { step: 0, rate: 3 }),
    s("bToE", "Änderung von B erzeugt E-Wirbel", { step: 1, rate: 3 }),
    s("chain", "Selbstständige Ausbreitung im Raum", { step: 2, rate: 3 }),
  ],
  polarization: [
    s("parallel", "Parallel (0°)", { mode: 0, alpha: 0, i0: 80 }),
    s("fortyfive", "45° (halbe Intensität)", { mode: 0, alpha: 45, i0: 80 }),
    s("crossed", "Gekreuzt (90°)", { mode: 0, alpha: 90, i0: 80 }),
    s("unpol", "Unpolarisiert durch Polarisator", { mode: 1, alpha: 45, i0: 80 }),
  ],
  emwave: [
    s("t0", "t = 0 ns", { E0: 6, lambda: 2, t: 0 }),
    s("shift", "t = 2 ns (Welle wandert rechts)", { E0: 6, lambda: 2, t: 2 }),
    s("long", "Doppelte Wellenlänge", { E0: 6, lambda: 4, t: 0 }),
  ],
  doubleslit: [
    s("red", "Rotes Licht (650 nm)", { lambda: 650, b: 0.2, a: 2, k: 1 }),
    s("blue", "Blaues Licht (450 nm)", { lambda: 450, b: 0.2, a: 2, k: 1 }),
    s("narrow", "Halber Spaltabstand", { lambda: 650, b: 0.1, a: 2, k: 1 }),
    s("order2", "Zweite Ordnung", { lambda: 650, b: 0.2, a: 2, k: 2 }),
  ],
  wavephasor: [
    s("max", "Gleichphasig (Δs = 0)", { ds: 0, a1: 3, a2: 3 }),
    s("min", "Auslöschung (Δs = 0,5 λ)", { ds: 0.5, a1: 3, a2: 3 }),
    s("quarter", "Viertelwellenlänge (Δs = 0,25 λ)", { ds: 0.25, a1: 3, a2: 3 }),
    s("unequal", "Ungleiche Amplituden bei 0,5 λ", { ds: 0.5, a1: 4, a2: 2 }),
  ],
  grating: [
    s("green1", "Grüne LED · 1. Ordnung", { lambda: 540, g: 2, k: 1 }),
    s("red1", "Rote LED · 1. Ordnung", { lambda: 620, g: 2, k: 1 }),
    s("red2", "Rote LED · 2. Ordnung", { lambda: 620, g: 2, k: 2 }),
    s("fine", "Feineres Gitter (g = 1 µm)", { lambda: 540, g: 1, k: 1 }),
  ],
  multislit: [
    s("two", "Doppelspalt (N = 2)", { N: 2, dphi: 180 }),
    s("four", "Vierfachspalt (N = 4)", { N: 4, dphi: 90 }),
    s("eight", "Achtfachspalt (N = 8)", { N: 8, dphi: 45 }),
    s("max", "Hauptmaximum (Δφ = 360°)", { N: 8, dphi: 360 }),
  ],
  singleslit: [
    s("center", "Mitte (0°)", { b: 40, lambda: 600, alpha: 0 }),
    s("min1", "Erstes Minimum (~0,86° → 1°)", { b: 40, lambda: 600, alpha: 1 }),
    s("narrow", "Schmalerer Spalt (20 µm)", { b: 20, lambda: 600, alpha: 1 }),
  ],
  bragg: [
    s("first", "1. Ordnung · kleine Wellenlänge", { d: 250, lambda: 100, k: 1 }),
    s("second", "2. Ordnung", { d: 250, lambda: 100, k: 2 }),
    s("tight", "Engere Netzebenen", { d: 150, lambda: 100, k: 1 }),
  ],
  xray: [
    s("mo30", "Molybdän · 30 kV", { U: 30, target: 0 }),
    s("mo60", "Molybdän · 60 kV", { U: 60, target: 0 }),
    s("w80", "Wolfram · 80 kV", { U: 80, target: 1 }),
  ],
  spectrum: [
    s("radio", "Radiowellen (10⁸ Hz)", { logF: 8 }),
    s("light", "Sichtbares Licht (10¹⁴·⁵ Hz)", { logF: 14.5 }),
    s("xray", "Röntgenstrahlung (10¹⁸ Hz)", { logF: 18 }),
  ],
  emutility: [
    s("health", "Strahlenminimierung betont", { w1: 9, w2: 2, w3: 2 }),
    s("balanced", "Ausgewogene Gewichtung", { w1: 5, w2: 5, w3: 5 }),
    s("comfort", "Alltagstauglichkeit betont", { w1: 1, w2: 9, w3: 5 }),
  ],
  rcregress: [
    s("ideal", "Ideale Messung (0 % Streuung)", { R: 40, C: 20, noise: 0 }),
    s("noisy", "Reale Messung (3 % Streuung)", { R: 40, C: 20, noise: 3 }),
    s("slow", "Große Zeitkonstante", { R: 80, C: 40, noise: 3 }),
  ],
  helmholtz: [
    s("helmholtz", "Helmholtz-Abstand (1,0 R)", { R: 15, I: 2, sep: 1 }),
    s("close", "Zu nah (0,5 R)", { R: 15, I: 2, sep: 0.5 }),
    s("far", "Zu weit (2,0 R)", { R: 15, I: 2, sep: 2 }),
  ],
  daq: [
    s("good", "Sauber abgetastet (30 Hz bei 3 Hz)", { fSig: 3, fSample: 30, bits: 5 }),
    s("coarseBits", "Grobe Quantisierung (2 Bit)", { fSig: 3, fSample: 30, bits: 2 }),
    s("alias", "Unterabtastung (Aliasing: 5 Hz bei 4 Hz)", { fSig: 4, fSample: 5, bits: 5 }),
  ],
  structure: [
    s("hair", "Haar · d = 80 µm, Δs = 0,4 mm", { lambda: 650, a: 2, d: 80, dx: 0.4 }),
    s("uncertain", "Große Ableseunsicherheit", { lambda: 650, a: 2, d: 80, dx: 1.6 }),
    s("far", "Größerer Schirmabstand (3 m)", { lambda: 650, a: 3, d: 80, dx: 0.4 }),
  ],
};

export function initialModelState(): ModelState {
  return { selected: "", values: {} };
}

export function modelValues(
  kind: ModelKind,
  state: ModelState,
): Record<string, number> {
  return { ...MODEL_SCENARIOS[kind][0].values, ...state.values };
}

export function applyScenario(
  kind: ModelKind,
  state: ModelState,
  id: string,
): ModelState {
  const scenario = MODEL_SCENARIOS[kind].find((x) => x.id === id);
  return scenario
    ? { selected: id, values: { ...scenario.values } }
    : { ...state, values: { ...state.values } };
}

export function recordExploration(
  kind: ModelKind,
  seen: string[],
  id: string,
): string[] {
  return [
    ...new Set(
      [...seen, id].filter((x) =>
        MODEL_SCENARIOS[kind].some((sc) => sc.id === x),
      ),
    ),
  ];
}

export const modelReady = (kind: ModelKind, seen: string[]): boolean =>
  MODEL_SCENARIOS[kind].every((sc) => seen.includes(sc.id));

export function setModelValue(
  kind: ModelKind,
  state: ModelState,
  key: string,
  value: number,
): ModelState {
  const param = PARAMS[kind].find((pm) => pm.key === key);
  if (
    !param ||
    !Number.isFinite(value) ||
    value < param.min - 1e-9 ||
    value > param.max + 1e-9
  )
    return state;
  const steps = Math.round((value - param.min) / param.step);
  if (Math.abs(param.min + steps * param.step - value) > 1e-7) return state;
  return {
    selected: "",
    values: { ...modelValues(kind, state), [key]: value },
  };
}

/** Deterministic noise in [−1; 1] for reproducible "measurements". */
export function pseudoNoise(index: number, seed = 7): number {
  let state = (Math.imul(index + 1, 2654435761) ^ Math.imul(seed, 40503)) >>> 0;
  state = (Math.imul(state ^ (state >>> 15), 2246822519) ^ (state >>> 13)) >>> 0;
  return (state / 4294967295) * 2 - 1;
}

/* ---------- Pure physics computations for models & tests ---------- */

export function efieldForce(qMicro: number, eKvm: number) {
  const F = qMicro * 1e-6 * (eKvm * 1e3);
  return { F, mN: F * 1e3 };
}

export function superposFields(e1: number, e2: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const ex = e1 + e2 * Math.cos(rad);
  const ey = e2 * Math.sin(rad);
  const eRes = Math.hypot(ex, ey);
  const resDeg = (Math.atan2(ey, ex) * 180) / Math.PI;
  return { ex, ey, eRes, resDeg };
}

export function coulombForce(q1Micro: number, q2Micro: number, rCm: number) {
  const r = rCm / 100;
  const F = (K_COULOMB * q1Micro * 1e-6 * (q2Micro * 1e-6)) / (r * r);
  const E1 = (K_COULOMB * q1Micro * 1e-6) / (r * r);
  return { F, E1 };
}

export function capacitorState(
  mode: number,
  aCm2: number,
  dMm: number,
  u0V: number,
) {
  const A = aCm2 * 1e-4;
  const d = dMm * 1e-3;
  const C = (EPS0 * A) / d;
  const Cref = (EPS0 * A) / 2e-3;
  const Q = mode === 1 ? Cref * u0V : C * u0V;
  const U = mode === 1 ? Q / C : u0V;
  const E = U / d;
  const W = 0.5 * C * U * U;
  return { C, Q, U, E, W };
}

export function dielectricState(
  mode: number,
  aCm2: number,
  dMm: number,
  er: number,
  u0V: number,
) {
  const A = aCm2 * 1e-4;
  const d = dMm * 1e-3;
  const C0 = (EPS0 * A) / d;
  const C = er * C0;
  const Q = mode === 1 ? C0 * u0V : C * u0V;
  const U = mode === 1 ? Q / C : u0V;
  const E = U / d;
  const W = 0.5 * C * U * U;
  return { C0, C, Q, U, E, W };
}

export function rcDischarge(
  mode: number,
  rKohm: number,
  cMicroF: number,
  u0: number,
  tMax = 5,
) {
  const R = rKohm * 1e3;
  const C = cMicroF * 1e-6;
  const tau = R * C;
  const i0 = u0 / R;
  const q0 = C * u0;
  const steps = 100;
  const dt = tMax / steps;
  let qNum = 0;
  const points: Array<{ t: number; i: number; u: number }> = [];
  for (let k = 0; k <= steps; k++) {
    const t = k * dt;
    const exp = Math.exp(-t / tau);
    const i = i0 * exp;
    const u = mode === 0 ? u0 * exp : u0 * (1 - exp);
    points.push({ t, i, u });
    if (k > 0) {
      qNum += 0.5 * (points[k - 1].i + i) * dt;
    }
  }
  return { tau, i0, q0, qNum, points };
}

export function rcEulerCompare(
  rKohm: number,
  cMicroF: number,
  u0: number,
  dt: number,
  tMax = 5,
) {
  const tau = rKohm * 1e3 * (cMicroF * 1e-6);
  const euler: [number, number][] = [];
  let u = u0;
  const count = Math.round(tMax / dt);
  for (let k = 0; k <= count; k++) {
    const t = k * dt;
    euler.push([t, u]);
    u = u - (u / tau) * dt;
  }
  const exact: [number, number][] = Array.from({ length: 101 }, (_, k) => {
    const t = (k / 100) * tMax;
    return [t, u0 * Math.exp(-t / tau)];
  });
  return { tau, euler, exact, uAtTau: u0 * Math.exp(-1) };
}

export function potentialState(
  U: number,
  dCm: number,
  posPct: number,
  qMicro: number,
) {
  const d = dCm / 100;
  const E = U / d;
  const x = (posPct / 100) * d;
  const phi = (posPct / 100) * U;
  const Wpot = qMicro * 1e-6 * phi;
  return { E, x, phi, Wpot };
}

export function relParticle(particle: number, uKv: number) {
  const m0 = particle === 1 ? M_P : M_E;
  const e0 = m0 * C_LIGHT * C_LIGHT;
  const ekin = E_CHARGE * uKv * 1e3;
  const eges = e0 + ekin;
  const gamma = eges / e0;
  const beta = Math.sqrt(Math.max(0, 1 - 1 / (gamma * gamma)));
  const vRel = beta * C_LIGHT;
  const vClass = Math.sqrt((2 * ekin) / m0);
  const pRel = gamma * m0 * vRel;
  const pClass = m0 * vClass;
  return { m0, e0, ekin, eges, gamma, beta, vRel, vClass, pRel, pClass };
}

export function deflectionTrajectory(
  ubKv: number,
  uyV: number,
  dCm: number,
  lCm: number,
) {
  const Ub = ubKv * 1e3;
  const d = dCm / 100;
  const l = lCm / 100;
  const vx = Math.sqrt((2 * E_CHARGE * Ub) / M_E);
  const ay = (E_CHARGE * uyV) / (M_E * d);
  const t = l / vx;
  const yEnd = (uyV * l * l) / (4 * Ub * d);
  const vyEnd = ay * t;
  const angleDeg = (Math.atan2(vyEnd, vx) * 180) / Math.PI;
  const hitsPlate = yEnd >= d / 2;
  return { vx, ay, yEnd, angleDeg, hitsPlate };
}

export function solenoidField(
  N: number,
  lCm: number,
  I: number,
  core: number,
) {
  const mur = core === 1 ? 400 : 1;
  const B = MU0 * mur * (N / (lCm / 100)) * I;
  return { mur, B, mT: B * 1e3 };
}

export function lorentzOrbit(ubV: number, bMt: number) {
  const B = bMt * 1e-3;
  const v = Math.sqrt((2 * E_CHARGE * ubV) / M_E);
  const r = (M_E * v) / (E_CHARGE * B);
  const fL = E_CHARGE * v * B;
  const T = (2 * Math.PI * M_E) / (E_CHARGE * B);
  return { v, r, fL, T };
}

export function massSpecState(
  eKvm: number,
  b1Mt: number,
  b2Mt: number,
  massU: number,
) {
  const v0 = (eKvm * 1e3) / (b1Mt * 1e-3);
  const m = massU * U_ATOMIC;
  const B2 = b2Mt * 1e-3;
  const r = (m * v0) / (E_CHARGE * B2);
  const rNext = (((massU + 2) * U_ATOMIC) * v0) / (E_CHARGE * B2);
  return { v0, r, rNext, deltaS: 2 * (rNext - r) };
}

export function hallSensor(mat: number, I: number, B: number, dMm: number) {
  // Typical charge carrier density: doped Si ~ 1e22 m^-3, Cu ~ 8.5e28 m^-3.
  const n = mat === 0 ? 1e22 : 8.5e28;
  const d = dMm * 1e-3;
  const uH = (I * B) / (n * E_CHARGE * d);
  return { n, uH, mV: uH * 1e3 };
}

export function inductionPulse(N: number, aCm2: number, dBmT: number, dt: number) {
  const dPhi = dBmT * 1e-3 * (aCm2 * 1e-4);
  const uInd = (N * dPhi) / dt;
  return { dPhi, uInd };
}

export function generatorPeak(N: number, aCm2: number, bMt: number, f: number) {
  const phiMax = bMt * 1e-3 * (aCm2 * 1e-4);
  const omega = 2 * Math.PI * f;
  const uMax = N * phiMax * omega;
  const uEff = uMax / Math.SQRT2;
  return { phiMax, omega, uMax, uEff };
}

export function selfInductionState(lMh: number, I: number, dtMs: number) {
  const L = lMh * 1e-3;
  const dt = dtMs * 1e-3;
  const uInd = (L * I) / dt;
  const wMag = 0.5 * L * I * I;
  return { L, uInd, wMag };
}

export function rlSwitch(mode: number, u0: number, R: number, lMh: number) {
  const L = lMh * 1e-3;
  const tau = L / R;
  const iMax = u0 / R;
  const tMax = 0.5;
  const points = Array.from({ length: 101 }, (_, k) => {
    const t = (k / 100) * tMax;
    const exp = Math.exp(-t / tau);
    const i = mode === 0 ? iMax * (1 - exp) : iMax * exp;
    const uL = mode === 0 ? u0 * exp : -u0 * exp;
    return { t, i, uL };
  });
  return { tau, iMax, points };
}

export function eddyDecay(B: number, v0: number, mat: number) {
  const sigmaScale = mat === 0 ? 1 : mat === 1 ? 1.6 : 0;
  const rate = 2.5 * B * B * sigmaScale;
  const points: [number, number][] = Array.from({ length: 61 }, (_, k) => {
    const t = k / 20;
    return [t, v0 * Math.exp(-rate * t)];
  });
  return {
    rate,
    vAt1s: v0 * Math.exp(-rate),
    halfTime: rate > 0 ? Math.LN2 / rate : null,
    points,
  };
}

export function lcOscillator(
  lMh: number,
  cMicroF: number,
  u0: number,
  phaseT: number,
) {
  const L = lMh * 1e-3;
  const C = cMicroF * 1e-6;
  const T = 2 * Math.PI * Math.sqrt(L * C);
  const f0 = 1 / T;
  const wTotal = 0.5 * C * u0 * u0;
  const iMax = u0 * Math.sqrt(C / L);
  const angle = 2 * Math.PI * phaseT;
  const u = u0 * Math.cos(angle);
  const i = -iMax * Math.sin(angle);
  const wEl = 0.5 * C * u * u;
  const wMag = wTotal - wEl;
  return { T, f0, wTotal, iMax, u, i, wEl, wMag };
}

export function lcMechAnalogy(inertia: number, restore: number, amp: number) {
  // L = inertia (H), C = 1/(restore) (F); m = inertia (kg), D = restore (N/m).
  const T = 2 * Math.PI * Math.sqrt(inertia / restore);
  const f0 = 1 / T;
  const wMax = 0.5 * restore * (amp / 100) ** 2;
  return { T, f0, wMax, C_mF: 1000 / restore };
}

export function dampedOscillation(f0: number, delta: number, A0: number) {
  const omega0 = 2 * Math.PI * f0;
  const omegaD = Math.sqrt(Math.max(1e-6, omega0 * omega0 - delta * delta));
  const Td = (2 * Math.PI) / omegaD;
  const tHalf = delta > 0 ? Math.LN2 / delta : null;
  const points: Array<{ t: number; y: number; env: number }> = Array.from(
    { length: 121 },
    (_, k) => {
      const t = (k / 120) * 3;
      const env = A0 * Math.exp(-delta * t);
      return { t, y: env * Math.cos(omegaD * t), env };
    },
  );
  return { Td, tHalf, ampAt2s: A0 * Math.exp(-delta * 2), points };
}

export function resonanceCurve(f0: number, f: number, dampIdx: number) {
  const zeta = dampIdx === 0 ? 0.12 : dampIdx === 1 ? 0.25 : 0.5;
  const ampAt = (freq: number) => {
    const r = freq / f0;
    return 1 / Math.hypot(1 - r * r, 2 * zeta * r);
  };
  const phaseDegAt = (freq: number) => {
    const r = freq / f0;
    return (Math.atan2(2 * zeta * r, 1 - r * r) * 180) / Math.PI;
  };
  return {
    zeta,
    amp: ampAt(f),
    phaseDeg: phaseDegAt(f),
    peakAmp: 1 / (2 * zeta * Math.sqrt(1 - zeta * zeta)),
    ampAt,
    phaseDegAt,
  };
}

export function phasorWave(
  u0: number,
  f: number,
  phiDeg: number,
  tMs: number,
) {
  const omega = 2 * Math.PI * f;
  const t = tMs / 1000;
  const phi = (phiDeg * Math.PI) / 180;
  const angleU = omega * t;
  const angleI = omega * t + phi;
  const u = u0 * Math.sin(angleU);
  const i = 0.7 * u0 * Math.sin(angleI);
  return { omega, u, i, angleU, angleI };
}

export function acFilterState(
  circuit: number,
  R: number,
  cMicro: number,
  lMh: number,
  f: number,
) {
  const omega = 2 * Math.PI * f;
  const C = cMicro * 1e-6;
  const L = lMh * 1e-3;
  if (circuit === 2) {
    const xL = omega * L;
    const Z = Math.hypot(R, xL);
    const ratio = R / Z;
    const fg = R / (2 * Math.PI * L);
    const phiDeg = (-Math.atan2(xL, R) * 180) / Math.PI;
    return { reactance: xL, reactanceLabel: "X_L", Z, ratio, fg, phiDeg };
  }
  const xC = 1 / (omega * C);
  const Z = Math.hypot(R, xC);
  const ratio = circuit === 0 ? xC / Z : R / Z;
  const fg = 1 / (2 * Math.PI * R * C);
  const phiDeg = (Math.atan2(xC, R) * 180) / Math.PI;
  return { reactance: xC, reactanceLabel: "X_C", Z, ratio, fg, phiDeg };
}

export function dipoleState(fMhz: number, phaseT: number) {
  const f = fMhz * 1e6;
  const lambda = C_LIGHT / f;
  const dipoleLen = lambda / 2;
  const qRel = Math.cos(2 * Math.PI * phaseT);
  const iRel = -Math.sin(2 * Math.PI * phaseT);
  return { lambda, dipoleLen, qRel, iRel };
}

export function malusLaw(mode: number, alphaDeg: number, i0: number) {
  if (mode === 1) return { iOut: 0.5 * i0, factor: 0.5 };
  const c = Math.cos((alphaDeg * Math.PI) / 180);
  return { iOut: i0 * c * c, factor: c * c };
}

export function emWaveState(e0: number, lambda: number, tNs: number) {
  const f = C_LIGHT / lambda;
  const b0 = e0 / C_LIGHT;
  const k = (2 * Math.PI) / lambda;
  const omega = 2 * Math.PI * f;
  const t = tNs * 1e-9;
  const eAt0 = e0 * Math.sin(omega * t);
  const bAt0 = b0 * Math.sin(omega * t);
  return { f, b0, k, omega, eAt0, bAt0 };
}

export function doubleSlitState(
  lambdaNm: number,
  bMm: number,
  aM: number,
  k: number,
) {
  const sinA = (k * lambdaNm * 1e-9) / (bMm * 1e-3);
  const angleDeg =
    sinA <= 1 ? (Math.asin(sinA) * 180) / Math.PI : null;
  const sMm =
    sinA < 1 ? aM * Math.tan(Math.asin(sinA)) * 1e3 : null;
  const sApproxMm = ((k * lambdaNm * 1e-9 * aM) / (bMm * 1e-3)) * 1e3;
  return { sinA, angleDeg, sMm, sApproxMm };
}

export function wavePhasorSum(dsLambda: number, a1: number, a2: number) {
  const dphi = 2 * Math.PI * dsLambda;
  const rx = a1 + a2 * Math.cos(dphi);
  const ry = a2 * Math.sin(dphi);
  const aRes = Math.hypot(rx, ry);
  const iNorm = (aRes * aRes) / ((a1 + a2) * (a1 + a2));
  return { dphiDeg: (dsLambda * 360) % 360, rx, ry, aRes, iNorm };
}

export function gratingDiffraction(lambdaNm: number, gUm: number, k: number) {
  const sinA = (k * lambdaNm * 1e-9) / (gUm * 1e-6);
  const exists = sinA <= 1;
  const alphaDeg = exists ? (Math.asin(sinA) * 180) / Math.PI : null;
  return { sinA, exists, alphaDeg };
}

export function multiSlitIntensity(N: number, dphiDeg: number) {
  const rad = (dphiDeg * Math.PI) / 180;
  let rx = 0;
  let ry = 0;
  for (let j = 0; j < N; j++) {
    rx += Math.cos(j * rad);
    ry += Math.sin(j * rad);
  }
  const amp = Math.hypot(rx, ry);
  const iRel = (amp * amp) / (N * N);
  return { rx, ry, amp, iRel };
}

export function singleSlitIntensity(
  bUm: number,
  lambdaNm: number,
  alphaDeg: number,
) {
  const sinA = Math.sin((alphaDeg * Math.PI) / 180);
  const x = (Math.PI * bUm * 1e-6 * sinA) / (lambdaNm * 1e-9);
  const iRel = Math.abs(x) < 1e-9 ? 1 : (Math.sin(x) / x) ** 2;
  const sinFirstMin = (lambdaNm * 1e-9) / (bUm * 1e-6);
  const firstMinDeg =
    sinFirstMin <= 1 ? (Math.asin(sinFirstMin) * 180) / Math.PI : null;
  return { x, iRel, firstMinDeg };
}

export function braggReflection(dPm: number, lambdaPm: number, k: number) {
  const sinTheta = (k * lambdaPm) / (2 * dPm);
  const exists = sinTheta <= 1;
  const thetaDeg = exists ? (Math.asin(sinTheta) * 180) / Math.PI : null;
  return { sinTheta, exists, thetaDeg };
}

export function xraySpectrum(uKv: number, target: number) {
  const eMaxJ = E_CHARGE * uKv * 1e3;
  const fMax = eMaxJ / H_PLANCK;
  const lambdaMinPm = (C_LIGHT / fMax) * 1e12;
  // Characteristic K-alpha lines (approximate textbook values in pm).
  const kAlphaPm = target === 0 ? 71.1 : 21.1;
  const kEdgeKv = target === 0 ? 20 : 69.5;
  const hasKLine = uKv >= kEdgeKv;
  return { fMax, lambdaMinPm, kAlphaPm, kEdgeKv, hasKLine };
}

export function emSpectrumBand(logF: number) {
  const f = 10 ** logF;
  const lambda = C_LIGHT / f;
  const energyEv = (H_PLANCK * f) / E_CHARGE;
  const band =
    logF < 9
      ? "Radiowellen"
      : logF < 11.5
        ? "Mikrowellen"
        : logF < 14.58
          ? "Infrarot"
          : logF <= 14.9
            ? "Sichtbares Licht"
            : logF < 16.5
              ? "Ultraviolett (UV)"
              : logF < 19
                ? "Röntgenstrahlung"
                : "Gammastrahlung";
  const method =
    logF < 10
      ? "Schwingkreis / Antenne"
      : logF < 12
        ? "Stehende Welle / Mikrowellendoppelspalt"
        : logF < 17
          ? "Optisches Gitter / Doppelspalt"
          : "Bragg-Kristallbeugung / Bremsspektrum";
  return { f, lambda, energyEv, band, method };
}

export function emUtilityScore(weights: number[], scores: number[]): number {
  const sum = weights.reduce((a, b) => a + b, 0);
  return sum === 0 ? 0 : weights.reduce((a, w, i) => a + w * scores[i], 0) / sum;
}

export function rcRegressionData(rKohm: number, cMicroF: number, noisePct: number) {
  const tauTrue = rKohm * 1e3 * (cMicroF * 1e-6);
  const times = [0.2, 0.5, 1.0, 1.5, 2.0, 2.5];
  const u0 = 10;
  const rows = times.map((t, idx) => {
    const exact = u0 * Math.exp(-t / tauTrue);
    const factor = 1 + (noisePct / 100) * pseudoNoise(idx, 19);
    const uMeas = Math.max(0.05, exact * factor);
    const lnRatio = Math.log(uMeas / u0);
    return { t, uMeas, exact, lnRatio };
  });
  // Fit ln(U/U0) = slope * t through origin -> slope = sum(t * y) / sum(t^2)
  const num = rows.reduce((acc, r) => acc + r.t * r.lnRatio, 0);
  const den = rows.reduce((acc, r) => acc + r.t * r.t, 0);
  const slope = num / den;
  const tauFit = -1 / slope;
  const relErrPct = ((tauFit - tauTrue) / tauTrue) * 100;
  return { tauTrue, tauFit, slope, relErrPct, rows };
}

export function helmholtzAxis(rCm: number, I: number, sepInR: number) {
  const N = 100;
  const R = rCm / 100;
  const halfSep = 0.5 * sepInR * R;
  const bAt = (x: number) => {
    const b1 =
      (MU0 * N * I * R * R) / (2 * Math.pow(R * R + (x + halfSep) ** 2, 1.5));
    const b2 =
      (MU0 * N * I * R * R) / (2 * Math.pow(R * R + (x - halfSep) ** 2, 1.5));
    return b1 + b2;
  };
  const bCenter = bAt(0);
  const bEdge = bAt(0.25 * R);
  const devPct = ((bEdge - bCenter) / bCenter) * 100;
  const xs = Array.from({ length: 81 }, (_, k) => -1.5 * R + (k / 80) * 3 * R);
  const profile = xs.map((x): [number, number] => [x / R, bAt(x) * 1e3]);
  return { bCenter, bEdge, devPct, profile };
}

export function daqSampling(fSig: number, fSample: number, bits: number) {
  const levels = 2 ** bits;
  const uMax = 5;
  const lsb = (2 * uMax) / (levels - 1);
  const nyquistOk = fSample > 2 * fSig;
  const dt = 1 / fSample;
  const duration = 1;
  const samples: Array<{ t: number; analog: number; quant: number }> = [];
  const count = Math.floor(duration * fSample);
  for (let k = 0; k <= count; k++) {
    const t = k * dt;
    const analog = uMax * Math.sin(2 * Math.PI * fSig * t);
    const step = Math.round((analog + uMax) / lsb);
    const quant = -uMax + step * lsb;
    samples.push({ t, analog, quant });
  }
  return { levels, lsb, nyquistOk, fNyquist: 2 * fSig, samples };
}

export function structureUncertainty(
  lambdaNm: number,
  aM: number,
  dUm: number,
  dxMm: number,
) {
  const sMm = ((lambdaNm * 1e-9 * aM) / (dUm * 1e-6)) * 1e3;
  // Assume delta_a = 5 mm (0.005 m) and delta_lambda = 2 nm.
  const relS = dxMm / sMm;
  const relA = 0.005 / aM;
  const relL = 2 / lambdaNm;
  const relTotal = relS + relA + relL;
  const dUncertUm = dUm * relTotal;
  return { sMm, relS, relA, relL, relTotal, dUncertUm };
}
