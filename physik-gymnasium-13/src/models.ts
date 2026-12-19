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

/* ---------- Naturkonstanten (CODATA, exakt oder gerundet) ---------- */

/** Planck'sches Wirkungsquantum in J·s. */
export const H_PLANCK = 6.62607015e-34;
/** Elementarladung in C. */
export const E_CHARGE = 1.602176634e-19;
/** Elektronenmasse in kg. */
export const M_E = 9.1093837015e-31;
/** Protonenmasse in kg. */
export const M_P = 1.67262192369e-27;
/** Neutronenmasse in kg. */
export const M_N = 1.67492749804e-27;
/** Atomare Masseneinheit u in kg. */
export const U_ATOMIC = 1.6605390666e-27;
/** Lichtgeschwindigkeit im Vakuum in m/s. */
export const C_LIGHT = 2.99792458e8;
/** Avogadro-Konstante in 1/mol. */
export const N_A = 6.02214076e23;
/** h·c in eV·nm. */
export const HC_EV_NM = (H_PLANCK * C_LIGHT) / E_CHARGE / 1e-9;
/** Energie zu 1 u in MeV. */
export const MEV_PER_U = 931.494;
/** Ionisierungsenergie des Wasserstoffatoms in eV. */
export const RYDBERG_EV = 13.6057;
/** e²/(4π·ε₀) in MeV·fm. */
export const COULOMB_MEV_FM = 1.44;
/** Sekunden eines Jahres (365,25 d). */
export const YEAR_S = 365.25 * 24 * 3600;

/** Atommassen in u (Tabellenwerte, gerundet auf 10⁻⁶ u). */
export const ATOMIC_MASS = {
  n: 1.008665,
  H1: 1.007825,
  H2: 2.014102,
  H3: 3.016049,
  He4: 4.002603,
  C12: 12,
  C14: 14.003242,
  N14: 14.003074,
  O16: 15.994915,
  O18: 17.99916,
  F18: 18.000938,
  Fe56: 55.934936,
  Kr92: 91.926156,
  Ba141: 140.914411,
  Pb206: 205.974465,
  Po210: 209.982874,
  Rn222: 222.017578,
  Ra226: 226.02541,
  U235: 235.04393,
  Th234: 234.043601,
  U238: 238.050788,
  e: 0.000549,
} as const;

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

/* ---------- Auswahllisten, die mehrere Modelle teilen ---------- */

/** Graphitfolie der Elektronenbeugungsröhre: Netzebenenabstände in pm. */
export const GRAPHITE_D_PM = [213, 123] as const;
/** Abstand Folie–Schirm der Elektronenbeugungsröhre in m. */
export const EBEAM_L = 0.135;

export const PHOTO_MATERIALS = [
  { name: "Cäsium", w: 1.94 },
  { name: "Kalium", w: 2.25 },
  { name: "Zink", w: 4.27 },
];

export const LEVEL_ATOMS = [
  {
    name: "Wasserstoff",
    levels: [0, 10.2, 12.09, 12.75, 13.06],
    ionisation: 13.6,
  },
  {
    name: "Quecksilber (stark vereinfacht)",
    levels: [0, 4.9, 6.7],
    ionisation: 10.4,
  },
  {
    name: "Modellatom",
    levels: [0, 2.1, 3.2, 3.8],
    ionisation: 5.1,
  },
];

export const PROBES = [
  { name: "Photon", mass: 0 },
  { name: "Elektron", mass: M_E },
  { name: "Proton", mass: M_P },
  { name: "α-Teilchen", mass: 4.001506 * U_ATOMIC },
];

export const QUARKS = [
  { sym: "u", charge: 2 / 3, baryon: 1 / 3, strange: 0 },
  { sym: "d", charge: -1 / 3, baryon: 1 / 3, strange: 0 },
  { sym: "s", charge: -1 / 3, baryon: 1 / 3, strange: -1 },
  { sym: "ū", charge: -2 / 3, baryon: -1 / 3, strange: 0 },
  { sym: "d̄", charge: 1 / 3, baryon: -1 / 3, strange: 0 },
  { sym: "s̄", charge: 1 / 3, baryon: -1 / 3, strange: 1 },
  { sym: "leer", charge: 0, baryon: 0, strange: 0 },
];

/** Frei gewählte Beispielbewertungen (1 schwach … 5 stark) für die Nutzwertanalyse. */
export const RESEARCH_OPTIONS = [
  { name: "Großforschungsanlage weiter betreiben", scores: [5, 4, 1, 5] },
  { name: "Mittel in angewandte Projekte umschichten", scores: [2, 4, 4, 3] },
  { name: "Kleinere Experimente an Hochschulen", scores: [3, 3, 4, 4] },
];
export const RESEARCH_CRITERIA = [
  "Neue Erkenntnisse über die Natur",
  "Technische Anwendungen und Spin-offs",
  "Geringe Kosten",
  "Ausbildung und internationale Zusammenarbeit",
];

export const QVALUE_PROCESSES = [
  {
    name: "α-Zerfall Ra-226 → Rn-222 + α",
    before: [ATOMIC_MASS.Ra226],
    after: [ATOMIC_MASS.Rn222, ATOMIC_MASS.He4],
    extra: 0,
  },
  {
    name: "β⁻-Zerfall C-14 → N-14 + e⁻ + ν̄",
    before: [ATOMIC_MASS.C14],
    after: [ATOMIC_MASS.N14],
    extra: 0,
  },
  {
    name: "β⁺-Zerfall F-18 → O-18 + e⁺ + ν",
    before: [ATOMIC_MASS.F18],
    after: [ATOMIC_MASS.O18],
    extra: 2 * ATOMIC_MASS.e,
  },
  {
    name: "Fusion H-2 + H-3 → He-4 + n",
    before: [ATOMIC_MASS.H2, ATOMIC_MASS.H3],
    after: [ATOMIC_MASS.He4, ATOMIC_MASS.n],
    extra: 0,
  },
  {
    name: "Spaltung U-235 + n → Ba-141 + Kr-92 + 3 n",
    before: [ATOMIC_MASS.U235, ATOMIC_MASS.n],
    after: [ATOMIC_MASS.Ba141, ATOMIC_MASS.Kr92, 3 * ATOMIC_MASS.n],
    extra: 0,
  },
];

/** Mittlere Bindungsenergie je Nukleon in MeV (Tabellenwerte, gerundet). */
export const BINDING_TABLE = [
  { name: "H-2", A: 2, ba: 1.112 },
  { name: "H-3", A: 3, ba: 2.827 },
  { name: "He-4", A: 4, ba: 7.074 },
  { name: "Li-6", A: 6, ba: 5.332 },
  { name: "C-12", A: 12, ba: 7.68 },
  { name: "O-16", A: 16, ba: 7.976 },
  { name: "Ne-20", A: 20, ba: 8.032 },
  { name: "Fe-56", A: 56, ba: 8.79 },
  { name: "Ni-62", A: 62, ba: 8.795 },
  { name: "Sn-120", A: 120, ba: 8.504 },
  { name: "Ba-138", A: 138, ba: 8.393 },
  { name: "Pb-208", A: 208, ba: 7.868 },
  { name: "U-235", A: 235, ba: 7.591 },
  { name: "U-238", A: 238, ba: 7.57 },
];

/** Uran-Radium-Reihe; Halbwertszeiten als Tabellenwerte (gerundet). */
export const U238_SERIES = [
  { name: "U-238", Z: 92, A: 238, decay: "α", half: "4,47 · 10⁹ a" },
  { name: "Th-234", Z: 90, A: 234, decay: "β⁻", half: "24,1 d" },
  { name: "Pa-234", Z: 91, A: 234, decay: "β⁻", half: "1,17 min" },
  { name: "U-234", Z: 92, A: 234, decay: "α", half: "2,46 · 10⁵ a" },
  { name: "Th-230", Z: 90, A: 230, decay: "α", half: "7,54 · 10⁴ a" },
  { name: "Ra-226", Z: 88, A: 226, decay: "α", half: "1600 a" },
  { name: "Rn-222", Z: 86, A: 222, decay: "α", half: "3,82 d" },
  { name: "Po-218", Z: 84, A: 218, decay: "α", half: "3,10 min" },
  { name: "Pb-214", Z: 82, A: 214, decay: "β⁻", half: "26,8 min" },
  { name: "Bi-214", Z: 83, A: 214, decay: "β⁻", half: "19,9 min" },
  { name: "Po-214", Z: 84, A: 214, decay: "α", half: "164 µs" },
  { name: "Pb-210", Z: 82, A: 210, decay: "β⁻", half: "22,2 a" },
  { name: "Bi-210", Z: 83, A: 210, decay: "β⁻", half: "5,01 d" },
  { name: "Po-210", Z: 84, A: 210, decay: "α", half: "138 d" },
  { name: "Pb-206", Z: 82, A: 206, decay: "stabil", half: "stabil" },
];

/** Reaktionen mit Ladung Q, Baryonenzahl B, Leptonenzahl L und Massen in MeV/c². */
export const REACTIONS = [
  {
    text: "n → p + e⁻ + ν̄ₑ",
    before: { Q: 0, B: 1, L: 0, m: 939.565 },
    after: { Q: 0, B: 1, L: 0, m: 938.272 + 0.511 },
  },
  {
    text: "n → p + e⁻",
    before: { Q: 0, B: 1, L: 0, m: 939.565 },
    after: { Q: 0, B: 1, L: 1, m: 938.272 + 0.511 },
  },
  {
    text: "p → n + e⁺ + νₑ (freies Proton)",
    before: { Q: 1, B: 1, L: 0, m: 938.272 },
    after: { Q: 1, B: 1, L: 0, m: 939.565 + 0.511 },
  },
  {
    text: "p → e⁺ + γ",
    before: { Q: 1, B: 1, L: 0, m: 938.272 },
    after: { Q: 1, B: 0, L: -1, m: 0.511 },
  },
  {
    text: "e⁻ + e⁺ → γ + γ",
    before: { Q: 0, B: 0, L: 0, m: 1.022 },
    after: { Q: 0, B: 0, L: 0, m: 0 },
  },
  {
    text: "π⁺ → μ⁺ + ν_μ",
    before: { Q: 1, B: 0, L: 0, m: 139.57 },
    after: { Q: 1, B: 0, L: 0, m: 105.658 },
  },
];

export const EVERYDAY_SAMPLES = [
  { name: "Nulleffekt (keine Probe)", alpha: 0, beta: 0, gamma: 0 },
  { name: "Kaliumchlorid (Diätsalz)", alpha: 0, beta: 38, gamma: 4 },
  { name: "Uranglas-Perle", alpha: 60, beta: 45, gamma: 6 },
];
export const ABSORBERS = [
  { name: "ohne Absorber", alpha: 1, beta: 1, gamma: 1 },
  { name: "Papier", alpha: 0, beta: 0.9, gamma: 1 },
  { name: "3 mm Aluminium", alpha: 0, beta: 0.05, gamma: 0.95 },
  { name: "5 cm Blei", alpha: 0, beta: 0, gamma: 0.05 },
];

/** Linear-Schwächungskoeffizienten für 662-keV-Gammastrahlung in 1/cm (Modellwerte, gerundet). */
export const ABSORBER_MATERIALS = [
  { name: "Blei", mu: 1.2 },
  { name: "Eisen", mu: 0.57 },
  { name: "Aluminium", mu: 0.2 },
];

/** Quecksilberlinien in nm für Gegenfeldmethode und Spektrometer. */
export const HG_LINES = [365.0, 404.7, 435.8, 546.1, 578.0];

export const PARAMS: Record<ModelKind, Param[]> = {
  ebeam: [
    p("U", "Beschleunigungsspannung U_B", 2, 8, 0.5, "kV"),
    p("ring", "Ausgewerteter Ring", 0, 1, 1, "", [
      "Innen (d₁ = 213 pm)",
      "Außen (d₂ = 123 pm)",
    ]),
  ],
  dbfit: [
    p("noise", "Streuung der Ablesungen", 0, 5, 1, "%"),
    p("dr", "Ableseunsicherheit Δr", 0.5, 2, 0.5, "mm"),
    p("ring", "Ausgewerteter Ring", 0, 1, 1, "", [
      "Innen (d₁ = 213 pm)",
      "Außen (d₂ = 123 pm)",
    ]),
  ],
  qslit: [
    p("n", "Anzahl Elektronen", 0, 3, 1, "", ["10", "100", "1.000", "10.000"]),
    p("mode", "Aufbau", 0, 2, 1, "", [
      "Beide Spalte offen",
      "Nur Spalt 1 offen",
      "Weg wird gemessen",
    ]),
  ],
  photonslit: [
    p("particle", "Quantenobjekt", 0, 1, 1, "", ["Elektron", "Photon"]),
    p("n", "Anzahl Nachweise", 0, 3, 1, "", ["10", "100", "1.000", "10.000"]),
    p("mode", "Aufbau", 0, 1, 1, "", ["Beide Spalte offen", "Weg wird gemessen"]),
  ],
  photonmomentum: [
    p("lambda", "Wellenlänge λ (Zehnerpotenz)", -12, -6, 1, "m"),
  ],
  bremsspektrum: [
    p("U", "Beschleunigungsspannung U_B", 10, 40, 5, "kV"),
    p("anode", "Anodenmaterial", 0, 1, 1, "", ["Molybdän", "Kupfer"]),
  ],
  mzi: [
    p("phi", "Phasenunterschied φ", 0, 360, 30, "°"),
    p("block", "Weg B", 0, 1, 1, "", ["offen", "blockiert"]),
    p("n", "Anzahl Photonen", 0, 2, 1, "", ["10", "100", "1.000"]),
  ],
  photoeffect: [
    p("f", "Frequenz f", 4, 12, 0.5, "· 10¹⁴ Hz"),
    p("mat", "Kathode", 0, 2, 1, "", PHOTO_MATERIALS.map((m) => m.name)),
    p("I", "Lichtintensität (relativ)", 1, 5, 1, ""),
  ],
  psi: [
    p("ratio", "Amplitude ψ₂ / ψ₁", 0, 1, 0.25, ""),
    p("dphi", "Phasenunterschied Δφ", 0, 360, 30, "°"),
  ],
  whichpath: [p("D", "Weginformation D", 0, 1, 0.1, "")],
  measurement: [
    p("alpha", "Polarisation der Photonen α", 0, 90, 15, "°"),
    p("beta", "Polarisationsfilter β", 0, 180, 15, "°"),
    p("n", "Anzahl Photonen", 0, 2, 1, "", ["10", "100", "1.000"]),
  ],
  entangled: [
    p("a", "Filter bei Alice α", 0, 90, 15, "°"),
    p("b", "Filter bei Bob β", 0, 90, 15, "°"),
    p("n", "Anzahl Paare", 0, 2, 1, "", ["10", "100", "1.000"]),
  ],
  wavepacket: [
    p("dk", "Breite im Impulsraum Δp", 1, 5, 0.5, "· 10⁻²⁵ N·s"),
    p("waves", "Überlagerte Teilwellen", 1, 15, 2, ""),
  ],
  eraser: [
    p("mark", "Wegmarkierung", 0, 1, 1, "", [
      "keine",
      "Polarisatoren 0° und 90°",
    ]),
    p("theta", "Radierer-Polarisator θ", 0, 90, 15, "°"),
    p("phi", "Phasenunterschied φ", 0, 360, 30, "°"),
  ],
  decoherence: [
    p("obj", "Objekt", 0, 2, 1, "", ["Elektron", "C₆₀-Molekül", "Staubkorn (1 µg)"]),
    p("rate", "Stoßrate mit der Umgebung (Zehnerpotenz)", 0, 12, 1, "1/s"),
  ],
  qkd: [
    p("eve", "Anteil abgehörter Photonen", 0, 100, 10, "%"),
    p("n", "Gesendete Photonen", 0, 2, 1, "", ["100", "1.000", "10.000"]),
  ],
  well: [
    p("L", "Topfbreite L", 0.2, 2, 0.1, "nm"),
    p("n", "Quantenzahl n", 1, 5, 1, ""),
  ],
  shooting: [p("e", "Probeenergie E / E₁", 0.5, 10, 0.25, "")],
  finitewell: [
    p("V0", "Topftiefe V₀", 2, 20, 2, "eV"),
    p("L", "Topfbreite L", 0.2, 1, 0.1, "nm"),
    p("b", "Breite einer Wand (Barriere) b", 0.1, 0.5, 0.1, "nm"),
  ],
  orbital: [
    p("n", "Hauptquantenzahl n", 1, 4, 1, ""),
    p("l", "Nebenquantenzahl l", 0, 3, 1, ""),
    p("m", "Magnetquantenzahl m", -3, 3, 1, ""),
  ],
  hspec: [
    p("upper", "Oberes Niveau n₂", 2, 7, 1, ""),
    p("lower", "Unteres Niveau n₁", 1, 4, 1, ""),
  ],
  hlike: [
    p("Z", "Kernladungszahl Z", 1, 42, 1, ""),
    p("mode", "Beschreibung", 0, 1, 1, "", [
      "Wasserstoffähnliches Ion (Z²)",
      "K_α-Linie nach Moseley ((Z − 1)²)",
    ]),
  ],
  levels: [
    p("atom", "Atom", 0, 2, 1, "", LEVEL_ATOMS.map((a) => a.name)),
    p("E", "Energie des Stoßpartners E", 1, 14, 0.1, "eV"),
    p("how", "Anregung durch", 0, 1, 1, "", ["Photon", "Elektronenstoß"]),
  ],
  pauli: [p("Z", "Anzahl Elektronen Z", 1, 18, 1, "")],
  franckhertz: [
    p("U", "Beschleunigungsspannung U_B", 0, 30, 0.5, "V"),
    p("UG", "Gegenspannung U_G", 0, 2, 0.5, "V"),
  ],
  probe: [
    p("probe", "Sonde", 0, 3, 1, "", PROBES.map((x) => x.name)),
    p("logE", "Kinetische Energie (Zehnerpotenz)", 0, 10, 1, "eV"),
  ],
  quarks: [
    p("q1", "Quark 1", 0, 6, 1, "", QUARKS.map((q) => q.sym)),
    p("q2", "Quark 2", 0, 6, 1, "", QUARKS.map((q) => q.sym)),
    p("q3", "Quark 3", 0, 6, 1, "", QUARKS.map((q) => q.sym)),
  ],
  research: [
    p("w1", "Gewicht Erkenntnis", 0, 3, 1, ""),
    p("w2", "Gewicht Anwendungen", 0, 3, 1, ""),
    p("w3", "Gewicht Kosten", 0, 3, 1, ""),
    p("w4", "Gewicht Ausbildung", 0, 3, 1, ""),
  ],
  xrd: [
    p("tube", "Röntgenlinie", 0, 1, 1, "", ["Cu-K_α (154 pm)", "Mo-K_α (71 pm)"]),
    p("a", "Gitterkonstante a (kubisch)", 300, 600, 25, "pm"),
  ],
  binding: [p("i", "Nuklid (Tabelle)", 0, BINDING_TABLE.length - 1, 1, "")],
  qvalue: [
    p("proc", "Vorgang", 0, QVALUE_PROCESSES.length - 1, 1, "", QVALUE_PROCESSES.map((x) => x.name)),
  ],
  recoil: [
    p("mode", "Vorgang", 0, 1, 1, "", ["α-Zerfall", "Inelastische Rückstreuung"]),
    p("E", "Q-Wert bzw. Einschussenergie E", 2, 10, 0.5, "MeV"),
    p("Eout", "Energie des rückgestreuten Nukleons E′", 0.5, 9.5, 0.5, "MeV"),
    p("A", "Massenzahl des Kerns", 12, 240, 4, ""),
  ],
  nucleuswell: [
    p("Z", "Protonenzahl Z", 10, 30, 1, ""),
    p("N", "Neutronenzahl N", 10, 40, 1, ""),
  ],
  barrier: [
    p("Z", "Ordnungszahl des Tochterkerns Z", 60, 92, 2, ""),
    p("E", "Energie des α-Teilchens E_α", 4, 9, 0.1, "MeV"),
  ],
  spectra: [
    p("type", "Strahlung", 0, 2, 1, "", [
      "α (Ra-226)",
      "β⁻ (Cs-137)",
      "γ (Co-60)",
    ]),
    p("E", "Abgelesene Energie E", 0, 5, 0.05, "MeV"),
  ],
  chart: [p("step", "Schritt in der Zerfallsreihe", 0, U238_SERIES.length - 1, 1, "")],
  conservation: [
    p("r", "Reaktion", 0, REACTIONS.length - 1, 1, "", REACTIONS.map((x) => x.text)),
  ],
  gm: [
    p("U", "Zählrohrspannung U", 200, 700, 25, "V"),
    p("n", "Wahre Zählrate n", 100, 3000, 100, "1/s"),
  ],
  decay: [
    p("n0", "Anfangszahl N₀", 0, 2, 1, "", ["100", "1.000", "10.000"]),
    p("T", "Halbwertszeit T½", 10, 60, 10, "s"),
    p("t", "Beobachtete Zeit t", 0, 180, 10, "s"),
  ],
  decayeuler: [
    p("lambda", "Zerfallskonstante λ", 0.05, 0.5, 0.05, "1/s"),
    p("dt", "Zeitschritt Δt", 0.5, 5, 0.5, "s"),
  ],
  c14: [p("ratio", "Gemessene Aktivität A / A₀", 5, 100, 5, "%")],
  dose: [
    p("A", "Aktivität der Quelle A", 50, 500, 50, "MBq"),
    p("r", "Abstand r", 0.5, 3, 0.5, "m"),
    p("t", "Aufenthaltsdauer t", 0.5, 8, 0.5, "h"),
    p("hvl", "Abschirmung (Halbwertsdicken)", 0, 3, 1, ""),
  ],
  chain: [
    p("k", "Vermehrungsfaktor k", 0.9, 1.1, 0.01, ""),
    p("g", "Neutronengenerationen", 0, 50, 5, ""),
  ],
  malus: [
    p("alpha", "Winkel zwischen den Filtern α", 0, 180, 15, "°"),
    p("noise", "Messstreuung", 0, 1, 1, "", ["ohne", "mit"]),
  ],
  optlink: [
    p("bias", "Arbeitspunkt I₀ der LED", 5, 30, 5, "mA"),
    p("amp", "Signalamplitude ΔI", 0, 30, 5, "mA"),
    p("ch", "Kanäle", 0, 1, 1, "", ["ein Signal", "zwei Signale (Rot und Grün)"]),
  ],
  ehunc: [
    p("U", "Beschleunigungsspannung U_B", 3, 7, 0.5, "kV"),
    p("dr", "Ableseunsicherheit Δr", 0.5, 2, 0.5, "mm"),
    p("du", "Relative Unsicherheit ΔU / U", 1, 5, 1, "%"),
  ],
  gegenfeld: [
    p("noise", "Streuung der Gegenspannung", 0, 50, 10, "mV"),
    p("offset", "Kontaktspannung (systematisch)", -0.4, 0.4, 0.2, "V"),
    p("mat", "Kathode", 0, 1, 1, "", ["Cäsium", "Kalium"]),
  ],
  calibration: [
    p("x", "Lage der unbekannten Linie x", 70, 130, 5, "mm"),
    p("cal", "Kalibrierlinien", 0, 1, 1, "", ["2 Linien (436 und 546 nm)", "4 Linien (405 bis 578 nm)"]),
  ],
  absorber: [
    p("mat", "Absorbermaterial", 0, 2, 1, "", ABSORBER_MATERIALS.map((m) => m.name)),
    p("d", "Absorberdicke d", 0, 5, 0.5, "cm"),
    p("bg", "Nulleffekt", 0, 40, 10, "1/min"),
  ],
  everyday: [
    p("sample", "Probe", 0, 2, 1, "", EVERYDAY_SAMPLES.map((x) => x.name)),
    p("abs", "Absorber", 0, 3, 1, "", ABSORBERS.map((x) => x.name)),
  ],
};

export const MODEL_SCENARIOS: Record<ModelKind, Scenario[]> = {
  ebeam: [
    s("low", "U_B = 3 kV · innerer Ring", { U: 3, ring: 0 }),
    s("high", "U_B = 6 kV · innerer Ring", { U: 6, ring: 0 }),
    s("outer", "U_B = 6 kV · äußerer Ring", { U: 6, ring: 1 }),
  ],
  dbfit: [
    s("ideal", "Ohne Streuung", { noise: 0, dr: 0.5, ring: 0 }),
    s("real", "Typische Streuung 2 %", { noise: 2, dr: 1, ring: 0 }),
    s("rough", "Große Streuung 5 %", { noise: 5, dr: 2, ring: 0 }),
  ],
  qslit: [
    s("few", "10 Elektronen · beide Spalte", { n: 0, mode: 0 }),
    s("many", "10.000 Elektronen · beide Spalte", { n: 3, mode: 0 }),
    s("one", "10.000 Elektronen · ein Spalt", { n: 3, mode: 1 }),
    s("which", "10.000 Elektronen · Weg gemessen", { n: 3, mode: 2 }),
  ],
  photonslit: [
    s("e", "Elektronen · 1.000 Nachweise", { particle: 0, n: 2, mode: 0 }),
    s("ph", "Photonen · 1.000 Nachweise", { particle: 1, n: 2, mode: 0 }),
    s("single", "Photonen · 10 Nachweise", { particle: 1, n: 0, mode: 0 }),
    s("which", "Photonen · Weg gemessen", { particle: 1, n: 3, mode: 1 }),
  ],
  photonmomentum: [
    s("gamma", "Gammastrahlung (1 pm)", { lambda: -12 }),
    s("xray", "Röntgen (100 pm)", { lambda: -10 }),
    s("visible", "Sichtbar (1 µm)", { lambda: -6 }),
  ],
  bremsspektrum: [
    s("20", "Molybdän · 20 kV", { U: 20, anode: 0 }),
    s("40", "Molybdän · 40 kV", { U: 40, anode: 0 }),
    s("cu", "Kupfer · 20 kV", { U: 20, anode: 1 }),
  ],
  mzi: [
    s("zero", "φ = 0° · beide Wege", { phi: 0, block: 0, n: 2 }),
    s("half", "φ = 180° · beide Wege", { phi: 180, block: 0, n: 2 }),
    s("blocked", "Weg B blockiert", { phi: 0, block: 1, n: 2 }),
    s("few", "Nur 10 Photonen", { phi: 90, block: 0, n: 0 }),
  ],
  photoeffect: [
    s("below", "Cäsium · 4 · 10¹⁴ Hz (rot)", { f: 4, mat: 0, I: 3 }),
    s("above", "Cäsium · 7 · 10¹⁴ Hz (blau)", { f: 7, mat: 0, I: 3 }),
    s("bright", "Cäsium · blau · doppelte Intensität", { f: 7, mat: 0, I: 5 }),
    s("zinc", "Zink · 7 · 10¹⁴ Hz", { f: 7, mat: 2, I: 5 }),
  ],
  psi: [
    s("one", "Nur ψ₁ (ein Spalt)", { ratio: 0, dphi: 0 }),
    s("max", "Gleiche Amplituden · Δφ = 0°", { ratio: 1, dphi: 0 }),
    s("min", "Gleiche Amplituden · Δφ = 180°", { ratio: 1, dphi: 180 }),
    s("ninety", "Gleiche Amplituden · Δφ = 90°", { ratio: 1, dphi: 90 }),
  ],
  whichpath: [
    s("none", "Keine Weginformation", { D: 0 }),
    s("part", "Teilweise Weginformation (D = 0,6)", { D: 0.6 }),
    s("full", "Vollständige Weginformation", { D: 1 }),
  ],
  measurement: [
    s("same", "Filter parallel (α = β = 0°)", { alpha: 0, beta: 0, n: 1 }),
    s("cross", "Filter gekreuzt (β = 90°)", { alpha: 0, beta: 90, n: 1 }),
    s("diag", "Filter unter 45°", { alpha: 0, beta: 45, n: 1 }),
  ],
  entangled: [
    s("par", "Gleiche Filterstellung", { a: 0, b: 0, n: 2 }),
    s("cross", "Filter um 90° verdreht", { a: 0, b: 90, n: 2 }),
    s("diag", "Filter um 45° verdreht", { a: 0, b: 45, n: 2 }),
  ],
  wavepacket: [
    s("wave", "Eine einzelne Welle", { dk: 1, waves: 1 }),
    s("narrow", "Schmales Impulsspektrum", { dk: 1, waves: 15 }),
    s("wide", "Breites Impulsspektrum", { dk: 5, waves: 15 }),
  ],
  eraser: [
    s("plain", "Ohne Markierung", { mark: 0, theta: 0, phi: 0 }),
    s("marked", "Wege markiert, kein Radierer (θ = 0°)", { mark: 1, theta: 0, phi: 0 }),
    s("erased", "Radierer unter 45°", { mark: 1, theta: 45, phi: 0 }),
  ],
  decoherence: [
    s("electron", "Elektron · ungestört", { obj: 0, rate: 0 }),
    s("c60", "C₆₀ · wenige Stöße", { obj: 1, rate: 2 }),
    s("dust", "Staubkorn · viele Stöße", { obj: 2, rate: 12 }),
  ],
  qkd: [
    s("safe", "Ohne Lauscher", { eve: 0, n: 1 }),
    s("half", "Die Hälfte wird abgehört", { eve: 50, n: 1 }),
    s("all", "Alles wird abgehört", { eve: 100, n: 1 }),
  ],
  well: [
    s("ground", "Grundzustand · L = 1 nm", { L: 1, n: 1 }),
    s("third", "n = 3 · L = 1 nm", { L: 1, n: 3 }),
    s("narrow", "Grundzustand · L = 0,5 nm", { L: 0.5, n: 1 }),
  ],
  shooting: [
    s("low", "Zu kleine Energie (E = 0,75 E₁)", { e: 0.75 }),
    s("eigen", "Eigenwert E = E₁", { e: 1 }),
    s("second", "Eigenwert E = 4 E₁", { e: 4 }),
  ],
  finitewell: [
    s("shallow", "Flacher Topf (V₀ = 2 eV)", { V0: 2, L: 0.5, b: 0.2 }),
    s("deep", "Tiefer Topf (V₀ = 20 eV)", { V0: 20, L: 0.5, b: 0.2 }),
    s("thin", "Dünne Wand (b = 0,1 nm)", { V0: 6, L: 0.5, b: 0.1 }),
  ],
  orbital: [
    s("1s", "1s-Orbital", { n: 1, l: 0, m: 0 }),
    s("2p", "2p-Orbital (m = 0)", { n: 2, l: 1, m: 0 }),
    s("3d", "3d-Orbital (m = 0)", { n: 3, l: 2, m: 0 }),
    s("2s", "2s-Orbital", { n: 2, l: 0, m: 0 }),
  ],
  hspec: [
    s("halpha", "Balmer H_α (3 → 2)", { upper: 3, lower: 2 }),
    s("lyman", "Lyman (2 → 1)", { upper: 2, lower: 1 }),
    s("paschen", "Paschen (4 → 3)", { upper: 4, lower: 3 }),
  ],
  hlike: [
    s("h", "Wasserstoff (Z = 1)", { Z: 1, mode: 0 }),
    s("he", "He⁺ (Z = 2)", { Z: 2, mode: 0 }),
    s("cu", "Kupfer K_α (Z = 29)", { Z: 29, mode: 1 }),
  ],
  levels: [
    s("photon", "Hg · Photon mit 4,9 eV", { atom: 1, E: 4.9, how: 0 }),
    s("photonmiss", "Hg · Photon mit 5,5 eV", { atom: 1, E: 5.5, how: 0 }),
    s("electron", "Hg · Elektron mit 5,5 eV", { atom: 1, E: 5.5, how: 1 }),
    s("hydrogen", "H · Photon mit 10,2 eV", { atom: 0, E: 10.2, how: 0 }),
  ],
  pauli: [
    s("he", "Helium (Z = 2)", { Z: 2 }),
    s("li", "Lithium (Z = 3)", { Z: 3 }),
    s("ne", "Neon (Z = 10)", { Z: 10 }),
  ],
  franckhertz: [
    s("low", "U_B = 4 V", { U: 4, UG: 0.5 }),
    s("first", "U_B = 5,5 V (erstes Minimum)", { U: 5.5, UG: 0.5 }),
    s("three", "U_B = 15 V", { U: 15, UG: 0.5 }),
  ],
  probe: [
    s("light", "Licht · 2 eV", { probe: 0, logE: 0 }),
    s("electron", "Elektron · 10 keV", { probe: 1, logE: 4 }),
    s("highe", "Elektron · 1 GeV", { probe: 1, logE: 9 }),
    s("alpha", "α-Teilchen · 5 MeV", { probe: 3, logE: 6 }),
  ],
  quarks: [
    s("p", "u u d", { q1: 0, q2: 0, q3: 1 }),
    s("n", "u d d", { q1: 0, q2: 1, q3: 1 }),
    s("pi", "u d̄ (Meson)", { q1: 0, q2: 4, q3: 6 }),
  ],
  research: [
    s("knowledge", "Erkenntnis zählt am meisten", { w1: 3, w2: 1, w3: 1, w4: 1 }),
    s("cost", "Kosten zählen am meisten", { w1: 1, w2: 1, w3: 3, w4: 1 }),
    s("equal", "Alle Kriterien gleich", { w1: 1, w2: 1, w3: 1, w4: 1 }),
  ],
  xrd: [
    s("cu", "Cu-K_α · a = 400 pm", { tube: 0, a: 400 }),
    s("mo", "Mo-K_α · a = 400 pm", { tube: 1, a: 400 }),
    s("big", "Cu-K_α · a = 575 pm", { tube: 0, a: 575 }),
  ],
  binding: [
    s("he", "He-4", { i: 2 }),
    s("fe", "Fe-56", { i: 7 }),
    s("u", "U-235", { i: 12 }),
  ],
  qvalue: [
    s("alpha", "α-Zerfall", { proc: 0 }),
    s("fusion", "Fusion", { proc: 3 }),
    s("fission", "Spaltung", { proc: 4 }),
  ],
  recoil: [
    s("ra", "α-Zerfall · Q = 5 MeV · A = 226", { mode: 0, E: 5, Eout: 3.5, A: 224 }),
    s("light", "α-Zerfall · leichter Kern (A = 20)", { mode: 0, E: 5, Eout: 3.5, A: 20 }),
    s("scatter", "Rückstreuung an A = 12", { mode: 1, E: 10, Eout: 3.5, A: 12 }),
  ],
  nucleuswell: [
    s("stable", "Ne-20 (Z = 10, N = 10)", { Z: 10, N: 10 }),
    s("nrich", "Na-24 (Z = 11, N = 13)", { Z: 11, N: 13 }),
    s("prich", "Na-22 (Z = 11, N = 11)", { Z: 11, N: 11 }),
  ],
  barrier: [
    s("u", "U-238 → Th-234 (E_α = 4,2 MeV)", { Z: 90, E: 4.2 }),
    s("po", "Po-212 → Pb-208 (E_α = 8,8 MeV)", { Z: 82, E: 8.8 }),
    s("mid", "Ra-226 → Rn-222 (E_α = 4,8 MeV)", { Z: 86, E: 4.8 }),
  ],
  spectra: [
    s("alpha", "α-Spektrum von Ra-226", { type: 0, E: 4.8 }),
    s("beta", "β⁻-Spektrum von Cs-137", { type: 1, E: 0.2 }),
    s("gamma", "γ-Spektrum von Co-60", { type: 2, E: 1.35 }),
  ],
  chart: [
    s("start", "Start: U-238", { step: 0 }),
    s("radium", "Ra-226", { step: 5 }),
    s("end", "Ende: Pb-206", { step: 14 }),
  ],
  conservation: [
    s("beta", "β⁻-Zerfall des Neutrons", { r: 0 }),
    s("nolepton", "Ohne Antineutrino", { r: 1 }),
    s("pdecay", "Zerfall p → e⁺ + γ", { r: 3 }),
  ],
  gm: [
    s("low", "U = 250 V", { U: 250, n: 500 }),
    s("plateau", "U = 500 V (Plateau)", { U: 500, n: 500 }),
    s("fast", "Plateau · hohe Zählrate", { U: 500, n: 3000 }),
  ],
  decay: [
    s("small", "N₀ = 100", { n0: 0, T: 30, t: 60 }),
    s("large", "N₀ = 10.000", { n0: 2, T: 30, t: 60 }),
    s("long", "N₀ = 10.000 · t = 180 s", { n0: 2, T: 30, t: 180 }),
  ],
  decayeuler: [
    s("fine", "Feiner Zeitschritt", { lambda: 0.1, dt: 0.5 }),
    s("coarse", "Grober Zeitschritt", { lambda: 0.1, dt: 5 }),
    s("fast", "Schneller Zerfall", { lambda: 0.5, dt: 0.5 }),
  ],
  c14: [
    s("half", "A / A₀ = 50 %", { ratio: 50 }),
    s("quarter", "A / A₀ = 25 %", { ratio: 25 }),
    s("old", "A / A₀ = 10 %", { ratio: 10 }),
  ],
  dose: [
    s("near", "Nah und ohne Abschirmung", { A: 200, r: 0.5, t: 1, hvl: 0 }),
    s("far", "Doppelter Abstand", { A: 200, r: 1, t: 1, hvl: 0 }),
    s("shield", "Zwei Halbwertsdicken Blei", { A: 200, r: 0.5, t: 1, hvl: 2 }),
  ],
  chain: [
    s("sub", "Unterkritisch (k = 0,95)", { k: 0.95, g: 30 }),
    s("crit", "Kritisch (k = 1)", { k: 1, g: 30 }),
    s("super", "Überkritisch (k = 1,05)", { k: 1.05, g: 30 }),
  ],
  malus: [
    s("par", "Parallel (0°)", { alpha: 0, noise: 1 }),
    s("diag", "45°", { alpha: 45, noise: 1 }),
    s("cross", "Gekreuzt (90°)", { alpha: 90, noise: 1 }),
  ],
  optlink: [
    s("good", "Arbeitspunkt passt", { bias: 20, amp: 10, ch: 0 }),
    s("clip", "Signal zu groß", { bias: 10, amp: 20, ch: 0 }),
    s("multi", "Zwei Signale", { bias: 20, amp: 10, ch: 1 }),
  ],
  ehunc: [
    s("good", "Kleine Unsicherheiten", { U: 5, dr: 0.5, du: 1 }),
    s("ring", "Große Ableseunsicherheit", { U: 5, dr: 2, du: 1 }),
    s("volt", "Unsichere Spannung", { U: 5, dr: 0.5, du: 5 }),
  ],
  gegenfeld: [
    s("ideal", "Ohne Streuung und Offset", { noise: 0, offset: 0, mat: 0 }),
    s("noisy", "Streuung 50 mV", { noise: 50, offset: 0, mat: 0 }),
    s("offset", "Kontaktspannung 0,4 V", { noise: 0, offset: 0.4, mat: 0 }),
  ],
  calibration: [
    s("inside", "Innerhalb der Kalibrierung (2 Linien)", { x: 95, cal: 0 }),
    s("outside", "Rote Linie: Extrapolation", { x: 130, cal: 0 }),
    s("four", "Rote Linie mit 4 Kalibrierlinien", { x: 130, cal: 1 }),
  ],
  absorber: [
    s("none", "Blei · ohne Absorber", { mat: 0, d: 0, bg: 20 }),
    s("lead", "Blei · 1 cm", { mat: 0, d: 1, bg: 20 }),
    s("al", "Aluminium · 1 cm", { mat: 2, d: 1, bg: 20 }),
  ],
  everyday: [
    s("bg", "Nulleffekt", { sample: 0, abs: 0 }),
    s("kcl", "Kaliumchlorid · ohne Absorber", { sample: 1, abs: 0 }),
    s("glass", "Uranglas · Papier", { sample: 2, abs: 1 }),
    s("glassal", "Uranglas · Aluminium", { sample: 2, abs: 2 }),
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

/** Deterministic uniform number in [0; 1). */
export const pseudoUniform = (index: number, seed = 7): number =>
  Math.min(0.999999, (pseudoNoise(index, seed) + 1) / 2);

export const DETECTIONS = [10, 100, 1000, 10000];

/* ---------- LB 1 · Quantenobjekte ---------- */

/** De-Broglie-Wellenlänge eines Elektrons nach Beschleunigung mit U (V), nicht relativistisch, in m. */
export const electronLambda = (uVolt: number): number =>
  H_PLANCK / Math.sqrt(2 * M_E * E_CHARGE * uVolt);

/** Impuls eines Elektrons nach Beschleunigung mit U (V) in N·s. */
export const electronMomentum = (uVolt: number): number =>
  Math.sqrt(2 * M_E * E_CHARGE * uVolt);

/** Elektronenbeugung an Graphit: Bragg-Winkel und Ringradius auf dem Schirm. */
export function ebeamRing(uKv: number, ring: number) {
  const lambda = electronLambda(uKv * 1000);
  const d = GRAPHITE_D_PM[ring] * 1e-12;
  const theta = Math.asin(lambda / (2 * d));
  const r = EBEAM_L * Math.tan(2 * theta);
  return { lambdaPm: lambda * 1e12, thetaDeg: (theta * 180) / Math.PI, rMm: r * 1000, p: electronMomentum(uKv * 1000) };
}

/** Wellenlänge aus dem Ringradius (umgekehrte Auswertung) in m. */
export function lambdaFromRing(rMm: number, ring: number): number {
  const theta = Math.atan(rMm / 1000 / EBEAM_L) / 2;
  return 2 * GRAPHITE_D_PM[ring] * 1e-12 * Math.sin(theta);
}

export const DBFIT_VOLTAGES = [3, 4, 5, 6, 7];

/** Nachgebildete Messreihe zur Elektronenbeugung mit Ursprungsgeraden-Fit λ = h · (1/p). */
export function dbFit(noisePct: number, drMm: number, ring: number) {
  const rows = DBFIT_VOLTAGES.map((u, i) => {
    const ideal = ebeamRing(u, ring).rMm;
    const rMm = ideal * (1 + (noisePct / 100) * pseudoNoise(i, 13));
    const lambda = lambdaFromRing(rMm, ring);
    const p = electronMomentum(u * 1000);
    return { u, rMm, invP: 1 / p, lambdaPm: lambda * 1e12 };
  });
  const sxy = rows.reduce((a, r) => a + r.invP * r.lambdaPm * 1e-12, 0);
  const sxx = rows.reduce((a, r) => a + r.invP * r.invP, 0);
  const h = sxy / sxx;
  const rMean = rows.reduce((a, r) => a + r.rMm, 0) / rows.length;
  const relUnc = drMm / rMean + 0.01 / 2;
  return { rows, h, devPct: ((h - H_PLANCK) / H_PLANCK) * 100, relUnc, hUnc: h * relUnc };
}

/** Wahrscheinlichkeitsdichte auf dem Schirm (x in [−1; 1]) für den Doppelspalt. */
export function slitDensity(x: number, mode: number): number {
  const env = (u: number) => {
    const a = 3.2 * u;
    return a === 0 ? 1 : (Math.sin(a) / a) ** 2;
  };
  if (mode === 1) return env(x + 0.08);
  if (mode === 2) return (env(x + 0.08) + env(x - 0.08)) / 2;
  return env(x) * Math.cos(5.5 * Math.PI * x) ** 2;
}

/** Deterministisch „gewürfelte“ Auftreffpunkte durch Verwerfungsmethode. */
export function slitHits(count: number, mode: number, seed = 3): number[] {
  const hits: number[] = [];
  let i = 0;
  while (hits.length < count && i < count * 40) {
    const x = pseudoNoise(2 * i, seed);
    const y = pseudoUniform(2 * i + 1, seed);
    if (y <= slitDensity(x, mode)) hits.push(x);
    i++;
  }
  return hits;
}

export function histogram(hits: number[], bins = 30): number[] {
  const out = Array.from({ length: bins }, () => 0);
  for (const x of hits) {
    const k = Math.min(bins - 1, Math.max(0, Math.floor(((x + 1) / 2) * bins)));
    out[k]++;
  }
  return out;
}

/** Sichtbarkeit (Max − Min)/(Max + Min) im mittleren Bereich des Histogramms. */
export function fringeVisibility(counts: number[]): number {
  const mid = counts.slice(12, 18);
  const max = Math.max(...mid);
  const min = Math.min(...mid);
  return max + min === 0 ? 0 : (max - min) / (max + min);
}

export function slitExperiment(nIdx: number, mode: number, seed = 3) {
  const hits = slitHits(DETECTIONS[nIdx], mode, seed);
  const counts = histogram(hits);
  return { hits, counts, visibility: fringeVisibility(counts), fringes: mode === 0 && nIdx >= 2 };
}

/** Photon: Energie, Impuls und ein Elektron mit gleichem Impuls. */
export function photonMomentum(lambdaM: number) {
  const p = H_PLANCK / lambdaM;
  const eJ = p * C_LIGHT;
  const mc2 = M_E * C_LIGHT ** 2;
  const eElectronKin = Math.sqrt((p * C_LIGHT) ** 2 + mc2 ** 2) - mc2;
  return { p, eEv: eJ / E_CHARGE, electronKinEv: eElectronKin / E_CHARGE };
}

export const ANODES = [
  { name: "Molybdän", kAlpha: 71, kBeta: 63, edgeKv: 20 },
  { name: "Kupfer", kAlpha: 154, kBeta: 139, edgeKv: 9 },
];

/** Grenzwellenlänge des Bremsspektrums (Duane-Hunt) und daraus bestimmtes h. */
export function bremsSpectrum(uKv: number, anode: number) {
  const lambdaMin = (H_PLANCK * C_LIGHT) / (E_CHARGE * uKv * 1000);
  const a = ANODES[anode];
  return {
    lambdaMinPm: lambdaMin * 1e12,
    fMax: C_LIGHT / lambdaMin,
    hFromData: (E_CHARGE * uKv * 1000 * lambdaMin) / C_LIGHT,
    lines: uKv > a.edgeKv,
    kAlpha: a.kAlpha,
    kBeta: a.kBeta,
  };
}

/** Relative Bremsstrahlungsintensität (Kramers-Form) für die Zeichnung. */
export const kramers = (lambdaPm: number, lambdaMinPm: number): number =>
  lambdaPm <= lambdaMinPm ? 0 : ((lambdaPm / lambdaMinPm - 1) / (lambdaPm / lambdaMinPm) ** 3) * 3;

/** Mach-Zehnder-Interferometer mit einzelnen Photonen. */
export function mziState(phiDeg: number, blocked: number, nIdx: number) {
  const phi = (phiDeg * Math.PI) / 180;
  const p1 = blocked ? 0.25 : Math.cos(phi / 2) ** 2;
  const p2 = blocked ? 0.25 : Math.sin(phi / 2) ** 2;
  const n = DETECTIONS[nIdx];
  let c1 = 0;
  let c2 = 0;
  for (let i = 0; i < n; i++) {
    const u = pseudoUniform(i, 21 + phiDeg + blocked);
    if (u < p1) c1++;
    else if (u < p1 + p2) c2++;
  }
  return { p1, p2, pAbs: 1 - p1 - p2, n, c1, c2 };
}

/** Photoeffekt: maximale kinetische Energie, Gegenspannung und Photostrom (relativ). */
export function photoEffect(f14: number, mat: number, intensity: number) {
  const f = f14 * 1e14;
  const w = PHOTO_MATERIALS[mat].w;
  const photonEv = (H_PLANCK * f) / E_CHARGE;
  const ekin = photonEv - w;
  return {
    photonEv,
    w,
    ekin: Math.max(0, ekin),
    emits: ekin > 0,
    uG: Math.max(0, ekin),
    fG: (w * E_CHARGE) / H_PLANCK,
    current: ekin > 0 ? intensity : 0,
  };
}

/* ---------- LB 1 · Weltbild der Quantenphysik ---------- */

/** Überlagerung zweier Amplituden: |ψ₁ + ψ₂|² gegenüber |ψ₁|² + |ψ₂|². */
export function superposition(ratio: number, dphiDeg: number) {
  const dphi = (dphiDeg * Math.PI) / 180;
  const quantum = 1 + ratio ** 2 + 2 * ratio * Math.cos(dphi);
  const classical = 1 + ratio ** 2;
  return { quantum, classical, interference: quantum - classical };
}

/** Komplementarität: Sichtbarkeit V = √(1 − D²). */
export const visibilityFromD = (D: number): number =>
  Math.sqrt(Math.max(0, 1 - D * D));

/** Polarisationsmessung an einzelnen Photonen. */
export function polarMeasurement(alpha: number, beta: number, nIdx: number) {
  const prob = Math.cos(((alpha - beta) * Math.PI) / 180) ** 2;
  const n = DETECTIONS[nIdx];
  const outcomes: boolean[] = [];
  for (let i = 0; i < n; i++) outcomes.push(pseudoUniform(i, 31 + alpha + 7 * beta) < prob);
  return { prob, n, passed: outcomes.filter(Boolean).length, outcomes };
}

/** Verschränkte Photonenpaare: Wahrscheinlichkeit gleicher Messergebnisse cos²(α − β). */
export function entangledPairs(a: number, b: number, nIdx: number) {
  const same = Math.cos(((a - b) * Math.PI) / 180) ** 2;
  const n = DETECTIONS[nIdx];
  let matches = 0;
  let aliceUp = 0;
  for (let i = 0; i < n; i++) {
    const up = pseudoUniform(2 * i, 41 + a + 7 * b) < 0.5;
    const agree = pseudoUniform(2 * i + 1, 41 + a + 7 * b) < same;
    if (up) aliceUp++;
    if (agree) matches++;
  }
  return { same, n, matches, aliceUp };
}

/** Wellenpaket aus überlagerten Wellen; Δx·Δp für ein Gauß-Paket. */
export function wavePacket(dpE25: number, waves: number) {
  const dp = dpE25 * 1e-25;
  const hbar = H_PLANCK / (2 * Math.PI);
  const dx = waves <= 1 ? Infinity : hbar / (2 * dp);
  return { dp, dx, product: waves <= 1 ? Infinity : dx * dp, bound: H_PLANCK / (4 * Math.PI) };
}

/** Summe von Teilwellen mit Gauß-Gewichten (für die Zeichnung, x in nm). */
export function packetShape(dpE25: number, waves: number, xNm: number): number {
  const hbar = H_PLANCK / (2 * Math.PI);
  const k0 = 2e10;
  const dk = (dpE25 * 1e-25) / hbar;
  if (waves <= 1) return Math.cos(k0 * xNm * 1e-9);
  let sum = 0;
  let norm = 0;
  for (let j = 0; j < waves; j++) {
    const u = -2 + (4 * j) / (waves - 1);
    const w = Math.exp((-u * u) / 2);
    sum += w * Math.cos((k0 + u * dk) * xNm * 1e-9);
    norm += w;
  }
  return sum / norm;
}

/** Quantenradierer: Wahrscheinlichkeit am Detektor D1 und Sichtbarkeit. */
export function eraserState(mark: number, thetaDeg: number, phiDeg: number) {
  const phi = (phiDeg * Math.PI) / 180;
  const th = (thetaDeg * Math.PI) / 180;
  if (!mark) {
    return { p1: Math.cos(phi / 2) ** 2, visibility: 1, transmitted: 1 };
  }
  const v = Math.abs(Math.sin(2 * th));
  return { p1: 0.25 * (1 + Math.sin(2 * th) * Math.cos(phi)), visibility: v, transmitted: 0.5 };
}

export const DECOHERENCE_OBJECTS = [
  { name: "Elektron", mass: M_E, v: 1e6 },
  { name: "C₆₀-Molekül", mass: 720 * U_ATOMIC, v: 200 },
  { name: "Staubkorn (1 µg)", mass: 1e-9, v: 1e-3 },
];

/** Dekohärenz: De-Broglie-Wellenlänge und verbleibende Interferenzfähigkeit nach 1 ms Flugzeit. */
export function decoherenceState(obj: number, logRate: number) {
  const o = DECOHERENCE_OBJECTS[obj];
  const lambda = H_PLANCK / (o.mass * o.v);
  const gammaT = 10 ** logRate * 1e-3;
  return { lambda, visibility: Math.exp(-gammaT), collisions: gammaT, ...o };
}

/** BB84: Fehlerrate im gesiebten Schlüssel bei abgehörtem Anteil f. */
export function bb84(evePct: number, nIdx: number) {
  const n = [100, 1000, 10000][nIdx];
  const qber = 0.25 * (evePct / 100);
  const sifted = n / 2;
  return { n, qber, sifted, errors: sifted * qber };
}

/* ---------- LB 2 · Atommodell ---------- */

/** Unendlich hoher Potentialtopf: Energie E_n in eV. */
export const wellEnergyEv = (n: number, lNm: number): number =>
  (n * n * H_PLANCK ** 2) / (8 * M_E * (lNm * 1e-9) ** 2) / E_CHARGE;

export function wellState(lNm: number, n: number) {
  const en = wellEnergyEv(n, lNm);
  const e1 = wellEnergyEv(1, lNm);
  const down = n > 1 ? en - wellEnergyEv(n - 1, lNm) : 0;
  return { e1, en, down, lambdaDownNm: n > 1 ? HC_EV_NM / down : Infinity, nodes: n - 1 };
}

/** Schießverfahren: numerische Lösung von ψ'' = −k²ψ mit ψ(0) = 0 (L = 1). */
export function shootingSolve(eRatio: number, steps = 400) {
  const k = Math.PI * Math.sqrt(eRatio);
  const dx = 1 / steps;
  let psi = 0;
  let dpsi = 1;
  const points: Array<[number, number]> = [[0, 0]];
  for (let i = 1; i <= steps; i++) {
    // Leapfrog (Verlet) für ψ'' = −k²·ψ
    dpsi += -k * k * psi * (dx / 2);
    psi += dpsi * dx;
    dpsi += -k * k * psi * (dx / 2);
    points.push([i * dx, psi]);
  }
  const amplitude = Math.max(...points.map(([, y]) => Math.abs(y))) || 1;
  const end = psi / amplitude;
  return { points: points.map(([x, y]) => [x, y / amplitude] as [number, number]), end, ok: Math.abs(end) < 0.05 };
}

/** Endlich tiefer Topf: gebundene Zustände (exakt per Bisektion), Eindringtiefe und Tunnelwahrscheinlichkeit. */
export function finiteWell(v0: number, lNm: number, bNm: number) {
  const L = lNm * 1e-9;
  const hbar = H_PLANCK / (2 * Math.PI);
  const V = v0 * E_CHARGE;
  const z0 = (L / 2) * Math.sqrt(2 * M_E * V) / hbar;
  const count = Math.ceil((2 * z0) / Math.PI);
  const energies: number[] = [];
  for (let j = 0; j < count; j++) {
    const lo = (j * Math.PI) / 2 + 1e-9;
    const hi = Math.min(((j + 1) * Math.PI) / 2 - 1e-9, z0);
    if (lo >= z0) break;
    const f = (z: number) =>
      j % 2 === 0
        ? z * Math.tan(z) - Math.sqrt(Math.max(0, z0 * z0 - z * z))
        : -z / Math.tan(z) - Math.sqrt(Math.max(0, z0 * z0 - z * z));
    let a = lo;
    let b = hi;
    if (f(a) * f(b) > 0) continue;
    for (let it = 0; it < 80; it++) {
      const m = (a + b) / 2;
      if (f(a) * f(m) <= 0) b = m;
      else a = m;
    }
    const z = (a + b) / 2;
    energies.push(((2 * hbar * z) / L) ** 2 / (2 * M_E) / E_CHARGE);
  }
  const e1 = energies[0] ?? v0;
  const kappa = Math.sqrt(2 * M_E * (v0 - e1) * E_CHARGE) / hbar;
  const delta = kappa > 0 ? 1 / kappa : Infinity;
  const tunnel = Math.exp(-2 * kappa * bNm * 1e-9);
  return { energies, count: energies.length, e1, deltaPm: delta * 1e12, tunnel, eInf: wellEnergyEv(1, lNm) };
}

/** Assoziierte Legendre-Funktion P_l^m(x) für m ≥ 0. */
function legendre(l: number, m: number, x: number): number {
  let pmm = 1;
  const somx2 = Math.sqrt(Math.max(0, 1 - x * x));
  let fact = 1;
  for (let i = 1; i <= m; i++) {
    pmm *= -fact * somx2;
    fact += 2;
  }
  if (l === m) return pmm;
  let pmmp1 = x * (2 * m + 1) * pmm;
  if (l === m + 1) return pmmp1;
  let pll = 0;
  for (let ll = m + 2; ll <= l; ll++) {
    pll = (x * (2 * ll - 1) * pmmp1 - (ll + m - 1) * pmm) / (ll - m);
    pmm = pmmp1;
    pmmp1 = pll;
  }
  return pll;
}

/** Verallgemeinertes Laguerre-Polynom L_k^α(x). */
function laguerre(k: number, alpha: number, x: number): number {
  if (k === 0) return 1;
  let l0 = 1;
  let l1 = 1 + alpha - x;
  for (let i = 1; i < k; i++) {
    const l2 = ((2 * i + 1 + alpha - x) * l1 - (i + alpha) * l0) / (i + 1);
    l0 = l1;
    l1 = l2;
  }
  return l1;
}

/** Aufenthaltswahrscheinlichkeitsdichte (unnormiert) eines Wasserstofforbitals in einer Schnittebene; r in Bohr-Radien. */
export function orbitalDensity(n: number, l: number, m: number, x: number, z: number): number {
  const r = Math.hypot(x, z);
  const rho = (2 * r) / n;
  const radial = Math.exp(-rho / 2) * rho ** l * laguerre(n - l - 1, 2 * l + 1, rho);
  const cosT = r === 0 ? 1 : z / r;
  const ang = legendre(l, Math.abs(m), cosT);
  return (radial * ang) ** 2;
}

export const ORBITAL_LETTERS = ["s", "p", "d", "f"];

export function orbitalState(n: number, l: number, m: number) {
  const valid = l < n && Math.abs(m) <= l;
  return {
    valid,
    name: `${n}${ORBITAL_LETTERS[l]}`,
    radialNodes: valid ? n - l - 1 : 0,
    angularNodes: valid ? l : 0,
    energy: -RYDBERG_EV / (n * n),
    shellStates: 2 * n * n,
    subshellStates: 2 * (2 * l + 1),
    extent: 1.5 * n * n + 3,
  };
}

export const hydrogenLevel = (n: number): number => -RYDBERG_EV / (n * n);

export const SERIES = ["Lyman", "Balmer", "Paschen", "Brackett"];

export function hydrogenLine(upper: number, lower: number) {
  const valid = upper > lower;
  const dE = valid ? hydrogenLevel(upper) - hydrogenLevel(lower) : 0;
  return {
    valid,
    dE,
    lambdaNm: valid ? HC_EV_NM / dE : Infinity,
    series: SERIES[lower - 1],
    limitNm: HC_EV_NM / (RYDBERG_EV / (lower * lower)),
  };
}

/** Wasserstoffähnliche Systeme: E_n = −13,6 eV · Z² / n²; Moseley: K_α mit (Z − 1)². */
export function hydrogenLike(Z: number, mode: number) {
  const zEff = mode === 0 ? Z : Math.max(0, Z - 1);
  const dE = RYDBERG_EV * zEff * zEff * (1 - 1 / 4);
  return {
    zEff,
    ground: -RYDBERG_EV * zEff * zEff,
    dE,
    lambdaNm: dE > 0 ? HC_EV_NM / dE : Infinity,
    oneElectron: mode === 0,
  };
}

/** Anregung eines Atoms durch Photon (Energie muss passen) oder Elektronenstoß (Energie reicht). */
export function excitation(atom: number, e: number, how: number) {
  const a = LEVEL_ATOMS[atom];
  const diffs = a.levels.slice(1);
  const hit = diffs.find((d) => Math.abs(d - e) < 0.05);
  const reachable = diffs.filter((d) => d <= e + 1e-9);
  const ionised = e >= a.ionisation;
  const lines: number[] = [];
  for (let i = 1; i < a.levels.length; i++)
    for (let j = 0; j < i; j++) lines.push(HC_EV_NM / (a.levels[i] - a.levels[j]));
  if (how === 0) {
    return { excited: hit !== undefined || ionised, level: hit ?? (ionised ? a.ionisation : null), rest: ionised ? e - a.ionisation : 0, lines, ionised };
  }
  const top = reachable.length ? reachable[reachable.length - 1] : null;
  return { excited: top !== null, level: top, rest: top !== null ? e - top : e, lines, ionised };
}

export const SUBSHELLS = [
  { name: "1s", cap: 2, n: 1 },
  { name: "2s", cap: 2, n: 2 },
  { name: "2p", cap: 6, n: 2 },
  { name: "3s", cap: 2, n: 3 },
  { name: "3p", cap: 6, n: 3 },
];
export const ELEMENTS = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];

export function pauliFilling(Z: number) {
  let left = Z;
  const shells = SUBSHELLS.map((sh) => {
    const take = Math.min(sh.cap, left);
    left -= take;
    return { ...sh, count: take };
  });
  const outerN = Math.max(...shells.filter((x) => x.count > 0).map((x) => x.n));
  const valence = shells.filter((x) => x.n === outerN).reduce((a, x) => a + x.count, 0);
  return {
    shells,
    symbol: ELEMENTS[Z - 1],
    config: shells.filter((x) => x.count > 0).map((x) => `${x.name}${x.count}`).join(" "),
    valence,
    closed: [2, 10, 18].includes(Z),
  };
}

/** Franck-Hertz-Kurve (Modell): Anodenstrom in willkürlichen Einheiten. */
export function franckHertzCurrent(u: number, uG: number): number {
  const eExc = 4.9;
  if (u <= uG) return 0;
  const k = Math.floor(u / eExc);
  const rest = u - k * eExc;
  const step = (x: number) => {
    const c = Math.min(1, Math.max(0, x));
    return c * c * (3 - 2 * c);
  };
  const reach = step((rest - uG) / 1.2);
  return 0.1 * u * (k === 0 ? reach : 0.2 + 0.8 * reach);
}

export function franckHertzState(u: number, uG: number) {
  return {
    current: franckHertzCurrent(u, uG),
    collisions: Math.floor(u / 4.9),
    lambdaNm: HC_EV_NM / 4.9,
    vBefore: Math.sqrt((2 * 4.9 * E_CHARGE) / M_E),
  };
}

/* ---------- LB 3 · Strukturuntersuchungen ---------- */

/** Wellenlänge einer Sonde mit kinetischer Energie E (relativistisch exakt). */
export function probeLambda(probe: number, eEv: number): number {
  const m = PROBES[probe].mass;
  const eJ = eEv * E_CHARGE;
  if (m === 0) return (H_PLANCK * C_LIGHT) / eJ;
  const mc2 = m * C_LIGHT ** 2;
  const pc = Math.sqrt(eJ * eJ + 2 * eJ * mc2);
  return (H_PLANCK * C_LIGHT) / pc;
}

export function probeState(probe: number, logE: number) {
  const lambda = probeLambda(probe, 10 ** logE);
  const target =
    lambda > 1e-7 ? "Zellen und Bakterien (Mikrometer)" : lambda > 1e-11 ? "Atome und Moleküle" : lambda > 1e-15 ? "Atomkerne" : "Nukleonen und ihre Bausteine";
  return { lambda, target };
}

export function hadron(q1: number, q2: number, q3: number) {
  const picked = [q1, q2, q3].map((i) => QUARKS[i]).filter((q) => q.sym !== "leer");
  const quarks = picked.filter((q) => q.baryon > 0).length;
  const anti = picked.filter((q) => q.baryon < 0).length;
  const charge = Math.round(picked.reduce((a, q) => a + q.charge, 0) * 3) / 3;
  const baryon = Math.round(picked.reduce((a, q) => a + q.baryon, 0) * 3) / 3;
  const strange = picked.reduce((a, q) => a + q.strange, 0);
  const kind =
    picked.length === 3 && (quarks === 3 || anti === 3)
      ? quarks === 3
        ? "Baryon"
        : "Antibaryon"
      : picked.length === 2 && quarks === 1 && anti === 1
        ? "Meson"
        : "kein beobachtbares Hadron";
  const key = picked.map((q) => q.sym).sort().join("");
  const names: Record<string, string> = {
    duu: "Proton p",
    ddu: "Neutron n",
    uuu: "Δ⁺⁺-Teilchen",
    ddd: "Δ⁻-Teilchen",
    dsu: "Λ⁰- oder Σ⁰-Teilchen",
    "d̄u": "Pion π⁺",
    "dū": "Pion π⁻",
    "s̄u": "Kaon K⁺",
    "sū": "Kaon K⁻",
  };
  return { charge, baryon, strange, kind, name: names[key] ?? "", count: picked.length };
}

export const researchScore = (weights: number[], scores: number[]): number => {
  const sum = weights.reduce((a, w) => a + w, 0);
  return sum === 0 ? 0 : weights.reduce((a, w, i) => a + w * scores[i], 0) / sum;
};

export const XRD_LINES = [154.06, 70.93];
export const XRD_PLANES: Array<[number, number, number]> = [
  [1, 0, 0],
  [1, 1, 0],
  [1, 1, 1],
  [2, 0, 0],
];

/** Debye-Scherrer-Reflexe eines kubisch primitiven Gitters: Glanzwinkel und Ablenkwinkel 2ϑ. */
export function xrdRings(tube: number, aPm: number) {
  const lambda = XRD_LINES[tube];
  return XRD_PLANES.map(([h, k, l]) => {
    const d = aPm / Math.hypot(h, k, l);
    const sin = lambda / (2 * d);
    const theta = sin <= 1 ? (Math.asin(sin) * 180) / Math.PI : null;
    return { hkl: `(${h}${k}${l})`, d, theta, twoTheta: theta === null ? null : 2 * theta };
  });
}

/* ---------- LB 4 · Kernphysik ---------- */

/** Massendefekt und Bindungsenergie aus Atommassen (Z Wasserstoffatome + N Neutronen). */
export function massDefect(Z: number, N: number, atomicMass: number) {
  const dm = Z * ATOMIC_MASS.H1 + N * ATOMIC_MASS.n - atomicMass;
  const eb = dm * MEV_PER_U;
  return { dm, eb, perNucleon: eb / (Z + N) };
}

export function qValue(proc: number) {
  const pr = QVALUE_PROCESSES[proc];
  const before = pr.before.reduce((a, m) => a + m, 0);
  const after = pr.after.reduce((a, m) => a + m, 0) + pr.extra;
  const dm = before - after;
  return { before, after, dm, q: dm * MEV_PER_U };
}

/** α-Zerfall (Impulserhaltung) bzw. inelastische Rückstreuung eines Nukleons (nicht relativistisch). */
export function recoilState(mode: number, e: number, eOut: number, A: number) {
  if (mode === 0) {
    const mY = A - 4;
    return { eAlpha: (e * mY) / (mY + 4), eRecoil: (e * 4) / (mY + 4), excitation: 0, possible: true };
  }
  const recoil = ((Math.sqrt(e) + Math.sqrt(eOut)) ** 2) / A;
  const exc = e - eOut - recoil;
  return { eAlpha: 0, eRecoil: recoil, excitation: exc, possible: exc >= 0 };
}

/** Weizsäcker-Massenformel (Näherung) in MeV für Bindungsenergie B(Z, N). */
export function semfBinding(Z: number, N: number): number {
  const A = Z + N;
  const pair = Z % 2 === 0 && N % 2 === 0 ? 1 : Z % 2 === 1 && N % 2 === 1 ? -1 : 0;
  return (
    15.75 * A -
    17.8 * A ** (2 / 3) -
    (0.711 * Z * (Z - 1)) / A ** (1 / 3) -
    (23.7 * (N - Z) ** 2) / A +
    (pair * 11.18) / Math.sqrt(A)
  );
}

/** Kernmodell zweier Potentialtöpfe: Füllstand und Zerfallsprognose aus der Energiebilanz. */
export function nucleusWell(Z: number, N: number) {
  const A = Z + N;
  const dnp = 0.782; // (m_n − m_p − m_e)·c² in MeV
  const qMinus = semfBinding(Z + 1, N - 1) - semfBinding(Z, N) + dnp;
  const qPlus = semfBinding(Z - 1, N + 1) - semfBinding(Z, N) - dnp - 1.022;
  const spacing = (8 * 23.7) / A;
  const coulomb = (0.711 * (2 * Z - 1)) / A ** (1 / 3) / 2;
  const verdict = qMinus > 0 ? "β⁻" : qPlus > 0 ? "β⁺" : "stabil";
  return {
    A,
    qMinus,
    qPlus,
    spacing,
    coulomb,
    verdict,
    nLevels: Math.ceil(N / 2),
    pLevels: Math.ceil(Z / 2),
  };
}

/** Coulomb-Barriere beim α-Zerfall und klassischer Umkehrpunkt. */
export function alphaBarrier(zDaughter: number, eAlpha: number) {
  const aDaughter = Math.round(2.55 * zDaughter);
  const R = 1.2 * (aDaughter ** (1 / 3) + 4 ** (1 / 3));
  const eC = (COULOMB_MEV_FM * 2 * zDaughter) / R;
  const rT = (COULOMB_MEV_FM * 2 * zDaughter) / eAlpha;
  return { R, eC, rT, width: rT - R, aDaughter };
}

export const SPECTRA = [
  { name: "α (Ra-226)", lines: [{ e: 4.784, share: 0.94 }, { e: 4.601, share: 0.06 }], q: 0, max: 5.5 },
  { name: "β⁻ (Cs-137)", lines: [], q: 0.514, max: 0.7 },
  { name: "γ (Co-60)", lines: [{ e: 1.173, share: 1 }, { e: 1.333, share: 1 }], q: 0, max: 1.6 },
];

/** Form des β-Spektrums (vereinfachte Fermi-Form ohne Coulomb-Korrektur). */
export function betaShape(e: number, q: number): number {
  if (e <= 0 || e >= q) return 0;
  const me = 0.511;
  const W = e + me;
  const pc = Math.sqrt(W * W - me * me);
  return pc * W * (q - e) ** 2;
}

export function spectrumState(type: number, e: number) {
  const sp = SPECTRA[type];
  if (type === 1) {
    const inRange = e > 0 && e < sp.q;
    return { discrete: false, neutrino: inRange ? sp.q - e : 0, inRange, line: null as number | null };
  }
  const line = sp.lines.find((l) => Math.abs(l.e - e) <= 0.03) ?? null;
  return { discrete: true, neutrino: 0, inRange: line !== null, line: line ? line.e : null };
}

export function chartStep(step: number) {
  const cur = U238_SERIES[step];
  const done = U238_SERIES.slice(0, step);
  return {
    ...cur,
    N: cur.A - cur.Z,
    alphas: done.filter((x) => x.decay === "α").length,
    betas: done.filter((x) => x.decay === "β⁻").length,
  };
}

export function conservationCheck(r: number) {
  const re = REACTIONS[r];
  const charge = re.before.Q === re.after.Q;
  const baryon = re.before.B === re.after.B;
  const lepton = re.before.L === re.after.L;
  const energy = re.before.m >= re.after.m;
  return { ...re, charge, baryon, lepton, energy, allowed: charge && baryon && lepton && energy };
}

/** Geiger-Müller-Zählrohr: Arbeitsbereich und Totzeitverlust (τ = 100 µs). */
export function gmState(u: number, n: number) {
  const tau = 100e-6;
  const regime =
    u < 300 ? "Ionisationskammer: keine zählbaren Impulse" : u < 425 ? "Proportionalbereich: kleine Impulse" : u <= 600 ? "Auslösebereich (Plateau)" : "Dauerentladung";
  const counting = u >= 425 && u <= 600;
  const efficiency = u < 300 ? 0 : u < 425 ? (u - 300) / 125 : 1;
  const discharge = u > 600;
  const m = discharge ? 0 : (efficiency * n) / (1 + efficiency * n * tau);
  return { regime, counting, discharge, measured: m, tau, loss: counting ? 1 - m / n : 0 };
}

/** Statistische „Messung“ des radioaktiven Zerfalls (deterministisch). */
export function decaySimulation(n0Idx: number, T: number, tMax: number) {
  const n0 = [100, 1000, 10000][n0Idx];
  const lambda = Math.LN2 / T;
  const dt = 10;
  const rows: Array<{ t: number; theory: number; sim: number }> = [{ t: 0, theory: n0, sim: n0 }];
  let n = n0;
  for (let t = dt, i = 0; t <= 180; t += dt, i++) {
    const p = 1 - Math.exp(-lambda * dt);
    const mean = n * p;
    const sd = Math.sqrt(n * p * (1 - p));
    const decays = Math.max(0, Math.min(n, Math.round(mean + sd * 1.4 * pseudoNoise(i, 50 + n0Idx + T))));
    n -= decays;
    rows.push({ t, theory: n0 * Math.exp(-lambda * t), sim: n });
  }
  const at = rows.find((r) => r.t === tMax) ?? rows[0];
  return { n0, lambda, rows, theory: at.theory, sim: at.sim, activity: lambda * at.theory, relScatter: at.theory > 0 ? 1 / Math.sqrt(at.theory) : 0 };
}

/** Euler-Verfahren für dN/dt = −λ·N im Vergleich zur exakten Lösung. */
export function decayEuler(lambda: number, dt: number) {
  const tau = 1 / lambda;
  const tEnd = 3 * tau;
  const points: Array<[number, number, number]> = [];
  let n = 1;
  for (let t = 0; t <= tEnd + 1e-9; t += dt) {
    points.push([t, n, Math.exp(-lambda * t)]);
    n += -lambda * n * dt;
  }
  const last = points[points.length - 1];
  return { tau, half: Math.LN2 / lambda, points, errorPct: ((last[1] - last[2]) / last[2]) * 100, tEnd: last[0] };
}

export const C14_HALF = 5730;

export function c14Age(ratioPct: number) {
  const r = ratioPct / 100;
  return { age: C14_HALF * Math.log2(1 / r), halves: Math.log2(1 / r) };
}

/** Modellwert der Dosisleistungskonstante in mSv·m²/(h·GBq). */
export const DOSE_CONSTANT = 0.1;

export function doseState(aMbq: number, r: number, t: number, hvl: number) {
  const rate = (DOSE_CONSTANT * (aMbq / 1000)) / (r * r) / 2 ** hvl;
  return { rate, dose: rate * t, rateUsv: rate * 1000, doseUsv: rate * t * 1000 };
}

export function chainReaction(k: number, g: number) {
  const n = 1000 * k ** g;
  const state = Math.abs(k - 1) < 1e-9 ? "kritisch" : k < 1 ? "unterkritisch" : "überkritisch";
  return { n, state };
}

/** Energie je Spaltung in MeV (Näherungswert). */
export const FISSION_MEV = 200;

/* ---------- LB 5 · Experimentelles Arbeiten ---------- */

export function malusState(alpha: number, noise: number) {
  const ideal = 100 * Math.cos((alpha * Math.PI) / 180) ** 2;
  const measured = noise ? Math.max(0, ideal + 2.5 * pseudoNoise(alpha, 61) + 1.5) : ideal;
  return { ideal, measured };
}

export function optLink(bias: number, amp: number, ch: number) {
  const clipped = amp > bias;
  return { clipped, depth: bias > 0 ? Math.min(1, amp / bias) : 0, maxAmp: bias, channels: ch ? 2 : 1 };
}

/** Elektronenbeugung zur h-Bestimmung mit Größtunsicherheit (Kleinwinkelnäherung λ ≈ d·r/L). */
export function ehUncertainty(uKv: number, drMm: number, duPct: number) {
  const ring = ebeamRing(uKv, 0);
  const lambda = (GRAPHITE_D_PM[0] * 1e-12 * ring.rMm) / 1000 / EBEAM_L;
  const h = lambda * electronMomentum(uKv * 1000);
  const relR = drMm / ring.rMm;
  const relU = duPct / 100 / 2;
  const relL = 0.002 / EBEAM_L;
  const rel = relR + relU + relL;
  return { rMm: ring.rMm, h, rel, dh: h * rel, relR, relU, relL };
}

/** Gegenfeldmethode: nachgebildete Messwerte und Regressionsgerade U_G(f). */
export function gegenfeldData(noiseMv: number, offset: number, mat: number) {
  const w = PHOTO_MATERIALS[mat].w;
  const rows = HG_LINES.map((lam, i) => {
    const f = C_LIGHT / (lam * 1e-9);
    const ideal = (H_PLANCK * f) / E_CHARGE - w;
    const u = ideal + offset + (noiseMv / 1000) * pseudoNoise(i, 71);
    return { lam, f, u, valid: ideal > 0 };
  }).filter((r) => r.valid);
  const n = rows.length;
  const mx = rows.reduce((a, r) => a + r.f, 0) / n;
  const my = rows.reduce((a, r) => a + r.u, 0) / n;
  const slope = rows.reduce((a, r) => a + (r.f - mx) * (r.u - my), 0) / rows.reduce((a, r) => a + (r.f - mx) ** 2, 0);
  const intercept = my - slope * mx;
  return { rows, slope, intercept, h: slope * E_CHARGE, w, wFit: -intercept, devPct: ((slope * E_CHARGE - H_PLANCK) / H_PLANCK) * 100 };
}

/** Schirmabstand des Gitterspektrometers in mm. */
export const SPEC_D = 300;

export const specPosition = (lambdaNm: number, linesPerMm: number): number => {
  const g = 1e6 / linesPerMm;
  return SPEC_D * Math.tan(Math.asin(lambdaNm / g));
};

export const specLambda = (xMm: number, linesPerMm: number): number => {
  const g = 1e6 / linesPerMm;
  return g * Math.sin(Math.atan(xMm / SPEC_D));
};

/** Gitterspektrometer mit 600 Linien/mm; lineare Kalibrierung an Hg-Linien. */
export function calibrationState(x: number, cal: number) {
  const lines = 600;
  const calLines = cal ? [404.7, 435.8, 546.1, 578.0] : [435.8, 546.1];
  const pts = calLines.map((l) => [specPosition(l, lines), l] as [number, number]);
  const n = pts.length;
  const mx = pts.reduce((a, q) => a + q[0], 0) / n;
  const my = pts.reduce((a, q) => a + q[1], 0) / n;
  const slope = pts.reduce((a, q) => a + (q[0] - mx) * (q[1] - my), 0) / pts.reduce((a, q) => a + (q[0] - mx) ** 2, 0);
  const fitted = my + slope * (x - mx);
  const truth = specLambda(x, lines);
  const inside = x >= Math.min(...pts.map((q) => q[0])) && x <= Math.max(...pts.map((q) => q[0]));
  return { lines, pts, slope, fitted, truth, dev: fitted - truth, inside };
}

export function absorberData(mat: number, d: number, bg: number) {
  const mu = ABSORBER_MATERIALS[mat].mu;
  const n0 = 600;
  const gross = n0 * Math.exp(-mu * d) + bg;
  return { mu, half: Math.LN2 / mu, gross, net: gross - bg, n0 };
}

export function everydayRate(sample: number, abs: number) {
  const s = EVERYDAY_SAMPLES[sample];
  const a = ABSORBERS[abs];
  const background = 18;
  const net = s.alpha * a.alpha + s.beta * a.beta + s.gamma * a.gamma;
  return { gross: net + background, net, background };
}

/** Spezifische Aktivität von KCl durch K-40 (Häufigkeit 0,0117 %, T½ = 1,25 · 10⁹ a). */
export function kclActivity(massG: number) {
  const nK40 = (massG / 74.55) * N_A * 1.17e-4;
  const lambda = Math.LN2 / (1.25e9 * YEAR_S);
  return { nK40, activity: lambda * nK40 };
}
