import type { Lab } from "./labs";

/**
 * Models of the Physik Additum (ABU): mechanical oscillations, waves and the
 * lessons on nuclear physics that only this Fachlehrplan has.
 */
const TAU = 2 * Math.PI;
const G = 9.81;
const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** ms-zeitpunkte: A = 4,0 cm, T = 1,2 s, released at the upper turning point. */
export const TIMES = { A: 4, T: 1.2 };
/** ms-energie: D = 40 N/m, m = 0,40 kg, A = 10 cm. */
export const ENERGY = { D: 40, m: 0.4, A: 0.1 };
/** Amplitude factor per period for weak and strong damping. */
export const DAMPING = [0, 0.1, 0.8];
/** mw-interferenz: λ = 2,0 cm. */
export const RIPPLE = 2;
/** Grating of mw-licht: 300 lines per millimetre. */
export const GRATING_NM = 1e6 / 300;
export const gratingAngle = (nm: number, k: number, d = GRATING_NM) =>
  (Math.asin((k * nm) / d) * 180) / Math.PI;

export interface Nuclide {
  symbol: string;
  A: number;
  Z: number;
  /** How this nuclide was formed from the one before it. */
  by: string;
}
const nuclide = (symbol: string, A: number, Z: number, by: string): Nuclide => ({
  symbol,
  A,
  Z,
  by,
});
/** The uranium series from U-238 to stable Pb-206. */
export const URANIUM_SERIES: Nuclide[] = [
  nuclide("U", 238, 92, "Anfang"),
  nuclide("Th", 234, 90, "α-Zerfall"),
  nuclide("Pa", 234, 91, "β⁻-Zerfall"),
  nuclide("U", 234, 92, "β⁻-Zerfall"),
  nuclide("Th", 230, 90, "α-Zerfall"),
  nuclide("Ra", 226, 88, "α-Zerfall"),
  nuclide("Rn", 222, 86, "α-Zerfall"),
  nuclide("Po", 218, 84, "α-Zerfall"),
  nuclide("Pb", 214, 82, "α-Zerfall"),
  nuclide("Bi", 214, 83, "β⁻-Zerfall"),
  nuclide("Po", 214, 84, "β⁻-Zerfall"),
  nuclide("Pb", 210, 82, "α-Zerfall"),
  nuclide("Bi", 210, 83, "β⁻-Zerfall"),
  nuclide("Po", 210, 84, "β⁻-Zerfall"),
  nuclide("Pb", 206, 82, "α-Zerfall"),
];
/** Counts per minute behind no absorber, paper and 5 mm aluminium. */
export const COUNTS = [630, 330, 130];
export const BACKGROUND = 30;

export const ABU_LABS: Record<string, Lab> = {
  "ms-kenngroessen": {
    input: {
      label: "Periodendauer",
      unit: "s",
      min: 0.4,
      max: 2,
      step: 0.1,
    },
    cases: ["Schnelle Schwingung", "Langsame Schwingung"],
    question:
      "Vergleiche die Zahl der Schwingungen in vier Sekunden. Wo liest du im Diagramm Amplitude und Periodendauer ab?",
    plot: (T) => ({
      horizontal: "Zeit in s",
      vertical: "Elongation in cm",
      from: 0,
      to: 4,
      series: [
        { label: "x(t) mit A = 4 cm", at: (t) => 4 * Math.sin((TAU * t) / T) },
      ],
    }),
    readouts: (T) => [
      ["Frequenz in Hz", 1 / T],
      ["Kreisfrequenz in 1/s", TAU / T],
      ["Amplitude in cm", 4],
    ],
  },
  "ms-gleichungen": {
    input: { label: "Zeigerwinkel ωt", unit: "°", min: 0, max: 360, step: 15 },
    cases: ["Durch die Ruhelage nach oben", "Oberer Umkehrpunkt"],
    caseValues: [0, 90],
    question:
      "Drehe den Zeiger einmal herum. Wo ist die Geschwindigkeit am größten, wo die Beschleunigung?",
    plot: (degrees) => ({
      horizontal: "Zeigerwinkel ωt in °",
      vertical: "Anteil am größten Wert",
      from: 0,
      to: 360,
      series: [
        { label: "x/A", at: (w) => Math.sin(rad(w)) },
        { label: "v/v_max", at: (w) => Math.cos(rad(w)) },
        { label: "a/a_max", at: (w) => -Math.sin(rad(w)) },
      ],
      cursor: degrees,
    }),
    readouts: (degrees) => [
      ["x/A", Math.sin(rad(degrees))],
      ["v/v_max", Math.cos(rad(degrees))],
      ["a/a_max", -Math.sin(rad(degrees))],
    ],
  },
  "ms-zeitpunkte": {
    input: { label: "Zeit t", unit: "s", min: 0, max: 1.2, step: 0.1 },
    cases: ["t = 0,2 s", "t = 1,0 s"],
    caseValues: [0.2, 1],
    question:
      "Suche zwei Zeiten mit gleicher Elongation. Worin unterscheidet sich die Bewegung?",
    plot: (t) => ({
      horizontal: "Zeit in s",
      vertical: "Elongation in cm",
      from: 0,
      to: TIMES.T,
      series: [
        {
          label: "x(t) = 4,0 cm · cos(ωt)",
          at: (u) => TIMES.A * Math.cos((TAU * u) / TIMES.T),
        },
        {
          label: "Elongation zur gewählten Zeit",
          at: () => TIMES.A * Math.cos((TAU * t) / TIMES.T),
        },
      ],
      cursor: t,
    }),
    readouts: (t) => {
      const w = TAU / TIMES.T;
      return [
        ["Elongation in cm", TIMES.A * Math.cos(w * t)],
        ["Geschwindigkeit in cm/s", -TIMES.A * w * Math.sin(w * t)],
        ["Beschleunigung in cm/s²", -TIMES.A * w * w * Math.cos(w * t)],
      ];
    },
  },
  "ms-rueckstellkraft": {
    input: { label: "Masse", unit: "kg", min: 0.1, max: 2, step: 0.1 },
    cases: ["0,5 kg", "2,0 kg"],
    caseValues: [0.5, 2],
    question:
      "Vervierfache die Masse. Um welchen Faktor wächst die Periodendauer an derselben Feder?",
    plot: (m) => ({
      horizontal: "Masse in kg",
      vertical: "Periodendauer in s",
      from: 0.1,
      to: 2,
      series: [
        { label: "Feder mit D = 20 N/m", at: (x) => TAU * Math.sqrt(x / 20) },
        { label: "Feder mit D = 80 N/m", at: (x) => TAU * Math.sqrt(x / 80) },
      ],
      cursor: m,
    }),
    readouts: (m) => [
      ["Periodendauer bei D = 20 N/m in s", TAU * Math.sqrt(m / 20)],
      ["Periodendauer bei D = 80 N/m in s", TAU * Math.sqrt(m / 80)],
      ["Verlängerung der weichen Feder in cm", ((m * G) / 20) * 100],
    ],
  },
  "ms-pendel": {
    input: { label: "Fadenlänge", unit: "m", min: 0.1, max: 2, step: 0.1 },
    cases: ["0,5 m", "2,0 m"],
    caseValues: [0.5, 2],
    question:
      "Vergleiche die Periodendauer auf der Erde und auf dem Mond. Wie ändert sie sich mit der Fadenlänge?",
    plot: (l) => ({
      horizontal: "Fadenlänge in m",
      vertical: "Periodendauer in s",
      from: 0.1,
      to: 2,
      series: [
        { label: "Erde, g = 9,81 m/s²", at: (x) => TAU * Math.sqrt(x / G) },
        { label: "Mond, g = 1,62 m/s²", at: (x) => TAU * Math.sqrt(x / 1.62) },
      ],
      cursor: l,
    }),
    readouts: (l) => [
      ["Periodendauer auf der Erde in s", TAU * Math.sqrt(l / G)],
      ["Periodendauer auf dem Mond in s", TAU * Math.sqrt(l / 1.62)],
      ["Schwingungen je Minute auf der Erde", 60 / (TAU * Math.sqrt(l / G))],
    ],
  },
  "ms-energie": {
    input: { label: "Elongation", unit: "cm", min: -10, max: 10, step: 1 },
    cases: ["Ruhelage", "Umkehrpunkt"],
    caseValues: [0, 10],
    question:
      "Schiebe den Körper von der Ruhelage zum Umkehrpunkt. Wie teilt sich die Energie auf?",
    plot: (x) => {
      const pot = (cm: number) => 500 * ENERGY.D * (cm / 100) ** 2;
      const total = 500 * ENERGY.D * ENERGY.A ** 2;
      return {
        horizontal: "Elongation in cm",
        vertical: "Energie in mJ",
        from: -10,
        to: 10,
        series: [
          { label: "Potenzielle Energie", at: pot },
          { label: "Kinetische Energie", at: (cm) => total - pot(cm) },
          { label: "Schwingungsenergie", at: () => total },
        ],
        cursor: x,
      };
    },
    readouts: (x) => {
      const pot = 0.5 * ENERGY.D * (x / 100) ** 2;
      const kin = Math.max(0, 0.5 * ENERGY.D * ENERGY.A ** 2 - pot);
      return [
        ["Potenzielle Energie in mJ", pot * 1000],
        ["Kinetische Energie in mJ", kin * 1000],
        ["Betrag der Geschwindigkeit in m/s", Math.sqrt((2 * kin) / ENERGY.m)],
      ];
    },
  },
  "ms-daempfung": {
    input: {
      label: "Dämpfung",
      unit: "",
      min: 0,
      max: 2,
      step: 1,
      options: ["Ohne Reibung", "Schwach gedämpft", "Stark gedämpft"],
    },
    cases: ["Schwach gedämpft", "Stark gedämpft"],
    caseValues: [1, 2],
    question:
      "Vergleiche die Kurven. Wie viel der Schwingungsenergie ist nach drei Perioden noch übrig?",
    plot: (mode) => ({
      horizontal: "Zeit in Perioden",
      vertical: "Elongation x/A",
      from: 0,
      to: 5,
      series: [
        {
          label: "Schwingung",
          at: (t) => Math.exp(-DAMPING[mode] * t) * Math.cos(TAU * t),
        },
        { label: "Einhüllende", at: (t) => Math.exp(-DAMPING[mode] * t) },
      ],
    }),
    readouts: (mode) => [
      ["Amplitude nach 3 Perioden in %", 100 * Math.exp(-3 * DAMPING[mode])],
      ["Energie nach 3 Perioden in %", 100 * Math.exp(-6 * DAMPING[mode])],
    ],
  },
  "mw-ausbreitung": {
    input: {
      label: "Frequenz des Erregers",
      unit: "Hz",
      min: 0.5,
      max: 4,
      step: 0.5,
    },
    cases: ["1 Hz", "2 Hz"],
    caseValues: [1, 2],
    question:
      "Verdopple die Frequenz am selben Seil. Was geschieht mit der Wellenlänge, was mit der Ausbreitungsgeschwindigkeit?",
    plot: (f) => ({
      horizontal: "Ort in m",
      vertical: "Elongation in cm",
      from: 0,
      to: 8,
      series: [
        {
          label: "Momentbild des Seils",
          at: (x) => 5 * Math.sin((TAU * x * f) / 4),
        },
      ],
    }),
    readouts: (f) => [
      ["Wellenlänge in m", 4 / f],
      ["Periodendauer in s", 1 / f],
      ["Ausbreitungsgeschwindigkeit in m/s", 4],
    ],
  },
  "mw-huygens": {
    input: {
      label: "Spaltbreite",
      unit: "",
      min: 0,
      max: 2,
      step: 1,
      options: ["Schmal (b = λ/2)", "Mittel (b = 2 λ)", "Breit (b = 5 λ)"],
    },
    cases: ["Schmaler Spalt", "Breiter Spalt"],
    caseValues: [0, 2],
    question:
      "Vergleiche die Elementarwellen und ihre Einhüllende. Wie weit läuft die Welle in den Schattenraum?",
    readouts: (mode) => [
      ["Spaltbreite in Wellenlängen", [0.5, 2, 5][mode]],
      ["Gezeichnete Elementarwellen", [1, 4, 9][mode]],
      [
        "Form der Front",
        ["fast kreisförmig", "leicht gekrümmt", "in der Mitte gerade"][mode],
      ],
      ["Beugung", ["stark", "mittel", "schwach"][mode]],
    ],
  },
  "mw-interferenz": {
    input: {
      label: "Gangunterschied",
      unit: "cm",
      min: 0,
      max: 6,
      step: 0.5,
    },
    cases: ["Δs = 1,0 cm", "Δs = 2,0 cm"],
    caseValues: [1, 2],
    question:
      "Suche alle Gangunterschiede mit Auslöschung. Welches Vielfache der Wellenlänge ist das?",
    plot: (ds) => ({
      horizontal: "Gangunterschied in cm",
      vertical: "Amplitude der Überlagerung (Einzelwelle = 1)",
      from: 0,
      to: 6,
      series: [
        {
          label: "Überlagerung bei λ = 2,0 cm",
          at: (x) => 2 * Math.abs(Math.cos((Math.PI * x) / RIPPLE)),
        },
      ],
      cursor: ds,
    }),
    readouts: (ds) => {
      const k = ds / RIPPLE;
      return [
        ["Gangunterschied in Wellenlängen", k],
        ["Winkel zwischen den Zeigern in °", 360 * k],
        [
          "Amplitude (Einzelwelle = 1)",
          2 * Math.abs(Math.cos(Math.PI * k)),
        ],
        [
          "Ergebnis",
          Number.isInteger(k)
            ? `Maximum ${k}. Ordnung`
            : Number.isInteger(k + 0.5)
              ? "Minimum"
              : "dazwischen",
        ],
      ];
    },
  },
  "mw-licht": {
    input: {
      label: "Wellenlänge des Lichts",
      unit: "nm",
      min: 400,
      max: 750,
      step: 10,
    },
    cases: ["Blau (450 nm)", "Rot (650 nm)"],
    caseValues: [450, 650],
    question:
      "Vergleiche die Lage der Maxima bei blauem und bei rotem Licht am Gitter mit 300 Strichen pro Millimeter.",
    plot: (nm) => ({
      horizontal: "Wellenlänge in nm",
      vertical: "Winkel des Maximums in °",
      from: 400,
      to: 750,
      series: [
        { label: "1. Ordnung", at: (l) => gratingAngle(l, 1) },
        { label: "2. Ordnung", at: (l) => gratingAngle(l, 2) },
      ],
      cursor: nm,
    }),
    readouts: (nm) => [
      ["Winkel 1. Ordnung in °", gratingAngle(nm, 1)],
      ["Winkel 2. Ordnung in °", gratingAngle(nm, 2)],
      [
        "Abstand x₁ auf dem Schirm in 2 m in cm",
        200 * Math.tan(rad(gratingAngle(nm, 1))),
      ],
    ],
  },
  "kp-kernenergie": {
    input: {
      label: "Spaltungen, die eine Spaltung auslöst",
      unit: "",
      min: 0,
      max: 2,
      step: 1,
      options: ["0 (bricht ab)", "1 (Reaktor)", "2 (Lawine)"],
    },
    cases: ["Faktor 1", "Faktor 2"],
    caseValues: [1, 2],
    question:
      "Vergleiche die Zahl der Spaltungen von Generation zu Generation. Welcher Fall gehört in einen Reaktor?",
    readouts: (k) => [
      ["Spaltungen in der 5. Generation", k ** 4],
      [
        "Spaltungen in Generation 1 bis 5 zusammen",
        [1, 5, 31][k],
      ],
      ["Freigesetzte Energie in MeV (Generation 1 bis 5)", [1, 5, 31][k] * 200],
    ],
  },
  "kp-umwandlungen": {
    input: {
      label: "Schritt in der Uranreihe",
      unit: "",
      min: 0,
      max: URANIUM_SERIES.length - 1,
      step: 1,
    },
    cases: ["Uran-238 (Anfang)", "Blei-206 (Ende)"],
    question:
      "Gehe die Uranreihe Schritt für Schritt durch. Wie ändern sich A und Z bei einem α- und wie bei einem β⁻-Zerfall?",
    readouts: (step) => {
      const { symbol, A, Z, by } = URANIUM_SERIES[step];
      const past = URANIUM_SERIES.slice(1, step + 1);
      return [
        ["Nuklid", `${symbol}-${A}`],
        ["Massenzahl A", A],
        ["Kernladungszahl Z", Z],
        ["Entstanden durch", step ? by : "Ausgangsnuklid"],
        [
          "Bisher α- und β⁻-Zerfälle",
          `${past.filter((x) => x.by.startsWith("α")).length} und ${past.filter((x) => x.by.startsWith("β")).length}`,
        ],
      ];
    },
  },
  "kp-nachweis": {
    input: {
      label: "Absorber vor dem Zählrohr",
      unit: "",
      min: 0,
      max: 2,
      step: 1,
      options: ["Keiner", "Blatt Papier", "5 mm Aluminium"],
    },
    cases: ["Ohne Absorber", "5 mm Aluminium"],
    caseValues: [0, 2],
    question:
      "Welche Strahlung kommt hinter welchem Absorber noch an? Ziehe von jeder Zählrate die Nullrate ab.",
    readouts: (mode) => [
      ["Zählrate in Impulsen pro Minute", COUNTS[mode]],
      ["Nullrate in Impulsen pro Minute", BACKGROUND],
      [
        "Das Zählrohr erreichen",
        ["α, β und γ", "β und γ", "γ"][mode],
      ],
    ],
  },
  "kp-abstand": {
    input: {
      label: "Abstand von der Quelle",
      unit: "m",
      min: 0.5,
      max: 4,
      step: 0.25,
    },
    cases: ["0,5 m", "2,0 m"],
    caseValues: [0.5, 2],
    question:
      "Verdopple den Abstand. Auf welchen Anteil sinkt die Dosisleistung, und warum?",
    plot: (r) => ({
      horizontal: "Abstand in m",
      vertical: "Dosisleistung in µSv/h",
      from: 0.5,
      to: 4,
      series: [{ label: "proportional zu 1/r²", at: (x) => 10 / (x * x) }],
      cursor: r,
    }),
    readouts: (r) => [
      ["Dosisleistung in µSv/h", 10 / (r * r)],
      ["Dosis in zwei Stunden in µSv", 20 / (r * r)],
      ["Anteil gegenüber 0,5 m", 0.25 / (r * r)],
    ],
  },
};
