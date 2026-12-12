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
  question: string;
  plot?: (x: number) => Plot;
  readouts: (x: number) => Array<[string, number | string]>;
}

export const g = 9.81;
export const tau = 2 * Math.PI;
export const orbitSpeed = (rKm: number) => Math.sqrt(398600 / rKm);
export const phase = (degrees: number) => (degrees * Math.PI) / 180;
export const mixedWater = (coldGrams: number) =>
  (100 * 60 + coldGrams * 15) / (100 + coldGrams);
export const dynamicPressure = (density: number, speed: number) =>
  (density * speed ** 2) / 2;

const input = (
  label: string,
  unit: string,
  min: number,
  max: number,
  step = 1,
): Input => ({ label, unit, min, max, step });
const series = (label: string, at: Series["at"]): Series => ({ label, at });
const plot = (
  horizontal: string,
  vertical: string,
  from: number,
  to: number,
  series: Series[],
  cursor?: number,
): Plot => ({ horizontal, vertical, from, to, series, cursor });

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

export const LABS: Record<string, Lab> = {
  "kb-umlauf": {
    input: input("Drehwinkel", "°", 0, 360, 15),
    cases: ["Am Start", "Nach einer Umdrehung"],
    question:
      "Verfolge die Tangente und vergleiche bei einer halben Umdrehung die Bogenlängen der beiden Punkte.",
    readouts: (x) => [
      ["Winkel in rad", phase(x)],
      ["Bogen innen in m (r = 0,25 m)", 0.25 * phase(x)],
      ["Bogen außen in m (r = 0,5 m)", 0.5 * phase(x)],
    ],
  },
  "kb-radial": relation(
    input("Winkelgeschwindigkeit", "rad/s", 1, 8),
    ["Langsam", "Schnell"],
    "Vergleiche die Kraft bei 2 und 4 rad/s. Was ändert sich, wenn der Radius verdoppelt wird?",
    "Radialkraft in N bei m = 0,2 kg",
    series("r = 0,5 m", (x) => 0.1 * x ** 2),
    series("r = 1 m", (x) => 0.2 * x ** 2),
  ),
  "kb-kurve": relation(
    input("Bahntempo", "km/h", 18, 90, 6),
    ["Niedriges Tempo", "Hohes Tempo"],
    "Finde ein Tempo, bei dem die erforderliche Seitenbeschleunigung die Haftgrenze übersteigt.",
    "Beschleunigung in m/s² (r = 40 m)",
    series("Benötigte Radialbeschleunigung", (v) => (v / 3.6) ** 2 / 40),
    series("Haftgrenze bei μₕ = 0,4", () => 0.4 * g),
  ),
  "kb-orbit": relation(
    input("Bahnradius", "km", 7000, 43000, 1000),
    ["Tiefe Bahn", "Hohe Bahn"],
    "Vergleiche das Bahntempo einer tiefen Bahn mit der eines geostationären Satelliten (r ≈ 42.164 km).",
    "Bahntempo in km/s",
    series("Tempo auf der Kreisbahn", orbitSpeed),
  ),
  "sw-messen": {
    input: input("Periodendauer", "s", 0.5, 1.5, 0.1),
    cases: ["Kurze Periode", "Lange Periode"],
    question:
      "Zähle die Maxima. Wodurch ändert sich ihre Zahl im gleichen Zeitfenster?",
    plot: (x) =>
      plot("Zeit in s", "Auslenkung in cm", 0, 4, [
        series("Weg-Zeit-Kurve", (t) => 4 * Math.cos((tau * t) / x)),
      ]),
    readouts: (x) => [
      ["Frequenz in Hz", 1 / x],
      ["Amplitude in cm", 4],
    ],
  },
  "sw-phase": {
    input: input("Anfangsphase", "°", -90, 90, 15),
    cases: ["Start in positiver Richtung", "Start in negativer Richtung"],
    question:
      "Finde die Phase für den Start am positiven Umkehrpunkt. Vergleiche die drei normierten Anfangswerte.",
    plot: (x) =>
      plot("Zeit in Perioden", "Normierte Werte ohne Einheit", 0, 1, [
        series("y/A", (t) => Math.cos(tau * t + phase(x))),
        series("v/(ωA)", (t) => -Math.sin(tau * t + phase(x))),
        series("a/(ω²A)", (t) => -Math.cos(tau * t + phase(x))),
      ]),
    readouts: (x) => [
      ["y(0)/A", Math.cos(phase(x))],
      ["v(0)/(ωA)", -Math.sin(phase(x))],
    ],
  },
  "sw-pendel": relation(
    input("Pendelmasse", "kg", 0.1, 1, 0.1),
    ["Leichte Masse", "Schwere Masse"],
    "Entscheide anhand der beiden Geraden, welche Feder die größere Richtgröße hat.",
    "Quadrierte Periodendauer in s²",
    series("D = 10 N/m", (m) => (tau ** 2 * m) / 10),
    series("D = 20 N/m", (m) => (tau ** 2 * m) / 20),
  ),
  "sw-energie": {
    input: input("Amplitude", "cm", 2, 12),
    cases: ["Kleine Amplitude", "Große Amplitude"],
    question:
      "Finde einen Zeitpunkt, an dem die beiden Energieformen gleich groß sind. Wie ändert sich die Gesamtenergie bei doppelter Amplitude?",
    plot: (x) => {
      const energy = 20 * (x / 100) ** 2;
      return plot("Zeit in Perioden", "Energie in J (D = 40 N/m)", 0, 1, [
        series("Spannenergie", (t) => energy * Math.cos(tau * t) ** 2),
        series("Kinetische Energie", (t) => energy * Math.sin(tau * t) ** 2),
        series("Gesamtenergie", () => energy),
      ]);
    },
    readouts: (x) => [["Gesamtenergie in J", 20 * (x / 100) ** 2]],
  },
  "sw-welle": {
    input: input("Zeitpunkt", "s", 0, 0.4, 0.05),
    cases: ["Momentanbild zu Beginn", "Nach zwei Perioden"],
    question:
      "Verfolge einen Wellenberg relativ zur gestrichelten Startkurve. Wie weit wandert er in einer Viertelperiode?",
    plot: (x) =>
      plot("Ort in m", "Auslenkung in cm", 0, 2.4, [
        series(
          "Aktuelles Momentanbild",
          (pos) => 3 * Math.sin(tau * (x / 0.2 - pos / 0.8)),
        ),
        series(
          "Momentanbild bei t = 0",
          (pos) => 3 * Math.sin((-tau * pos) / 0.8),
        ),
      ]),
    readouts: (x) => [
      ["Phasenfortschritt in m", 4 * x],
      ["Ausbreitungsgeschwindigkeit in m/s", 4],
    ],
  },
  "sw-beugung": {
    input: input("Öffnung relativ zur Wellenlänge", "", 0, 2),
    cases: ["Spalt schmal", "Spalt breit"],
    question:
      "Vergleiche die Form der Fronten hinter der Öffnung. In welchem Fall breiten sie sich am stärksten seitlich aus?",
    readouts: (x) => [
      [
        "Form in der Mitte",
        ["Fast kreisförmig", "Deutlich gekrümmt", "Fast eben"][x],
      ],
    ],
  },
  "sw-interferenz": relation(
    input("Gangunterschied", "m", 0, 1.2, 0.05),
    ["Gleiche Laufwege", "Drei ganze Wellenlängen"],
    "Suche die erste Auslöschung und beschreibe den Abstand bis zur nächsten.",
    "Resultierende Amplitude in cm (λ = 0,4 m)",
    series(
      "Zwei Beiträge von je 2 cm",
      (x) => 4 * Math.abs(Math.cos((Math.PI * x) / 0.4)),
    ),
  ),
  "sw-resonator": {
    input: input("Resonator und harmonische Form", "", 0, 1),
    cases: [
      "Halbwelle: zwei offene Enden",
      "Viertelwelle: ein Ende geschlossen",
    ],
    question: "Vergleiche die Lage der Bäuche und Knoten in beiden Grundmoden.",
    plot: (x) => {
      const shape = (pos: number) =>
        Math.cos(Math.PI * pos * (x === 0 ? 1 : 0.5));
      return plot("Ort als Anteil der Länge", "Normierte Auslenkung", 0, 1, [
        series("Eine Extremphase", shape),
        series("Gegenphase", (pos) => -shape(pos)),
      ]);
    },
    readouts: (x) => [
      ["Grundfrequenz in Hz bei L = 0,85 m", x === 0 ? 200 : 100],
    ],
  },
  "fe-feldlinien": {
    input: input("Anordnung", "", 0, 2),
    cases: ["Gleichnamige Ladungen", "Ungleichnamige Ladungen"],
    question:
      "Vergleiche die Pfeile zwischen den Quellen. Wann heben sich die Beiträge in der Mitte auf?",
    readouts: (x) => [
      [
        "Elektrisches Feld in der Mitte",
        ["Null", "Von der Einzelquelle weg", "Von Plus nach Minus"][x],
      ],
    ],
  },
  "fe-coulomb": relation(
    input("Abstand", "m", 0.1, 0.5, 0.05),
    ["Nah an der Quelle", "Weit von der Quelle"],
    "Lies die Werte bei 0,1 m und 0,2 m ab. Prüfe das Verhältnis.",
    "Feldstärke in N/C",
    series("Punktladung Q = 1 nC", (r) => 8.99 / r ** 2),
  ),
  "fe-potenzial": relation(
    input("Weg entlang des Felds", "cm", 0, 5),
    ["An der Plusplatte", "An der Minusplatte"],
    "Finde den Ort, an dem das Potenzial beider gezeigten Felder noch halb so groß ist wie zu Beginn.",
    "Potenzial in V (Minusplatte bei 0 V)",
    series("60 V Plattenspannung", (x) => 60 - 12 * x),
    series("30 V Plattenspannung", (x) => 30 - 6 * x),
  ),
  "fe-magnet": relation(
    input("Winkel", "°", 0, 180, 15),
    ["Parallel", "Antiparallel"],
    "Finde die Lage mit der größten Kraft. Beide Vergleichslagen haben trotz Strom keine Kraft.",
    "Kraftbetrag in mN (B = 0,4 T, I = 2 A, ℓ = 5 cm)",
    series("Kraft auf den Leiter", (x) => 40 * Math.sin(phase(x))),
  ),
  "fe-bewegung": {
    input: input("Querbeschleunigung", "m/s²", -2, 2, 0.5),
    cases: ["Kraft nach unten", "Kraft nach oben"],
    question:
      "Vergleiche zwei Ladungsvorzeichen. Finde die Einstellung, bei der die Bahn gerade bleibt.",
    plot: (x) =>
      plot("Horizontaler Flugweg in m", "Querablenkung in m", 0, 2, [
        series("Bahn bei horizontal 2 m/s", (pos) => (x / 2) * (pos / 2) ** 2),
        series("Ohne Querbeschleunigung", () => 0),
      ]),
    readouts: (x) => [["Auslenkung nach 2 m in m", x / 2]],
  },
  "fe-kondensator": relation(
    input("Spannung", "V", 2, 12),
    ["Kleines U", "Großes U"],
    "Verdopple die Spannung bei gleichem C. Überprüfe, um welchen Faktor die Energie wächst.",
    "Feldenergie in mJ",
    series("C = 200 µF", (u) => 0.1 * u ** 2),
    series("C = 400 µF", (u) => 0.2 * u ** 2),
  ),
  "fe-entladung": {
    input: input("Kapazität", "µF", 100, 400, 50),
    cases: ["Kleine Kapazität", "Große Kapazität"],
    question:
      "Finde für beide Kurven, wann die Spannung ungefähr 37 % ihres Anfangswerts erreicht.",
    plot: (x) =>
      plot("Zeit in s", "Klemmenspannung in V", 0, 12, [
        series("R = 10 kΩ", (t) => 5 * Math.exp(-t / (0.01 * x))),
        series("37 % des Startwerts", () => 5 / Math.E),
      ]),
    readouts: (x) => [
      ["Zeitkonstante in s", 0.01 * x],
      ["Anfangsladung in mC", 0.005 * x],
    ],
  },
  "in-fluss": {
    input: input("Schematischer Messzeitpunkt", "s", 0, 3, 0.1),
    cases: ["Beginn der Feldzunahme", "Ende des Feldabfalls"],
    question:
      "Lies an der Flusskurve ab, wann die Induktionsspannung negativ, null und positiv sein muss.",
    plot: (x) =>
      plot(
        "Zeit in s",
        "Fluss je Windung in mWb",
        0,
        3,
        [series("Flussänderung", (t) => (t < 1 ? 2 * t : t < 2 ? 2 : 4 - t))],
        x,
      ),
    readouts: (x) => [
      [
        "Uᵢ in V bei N = 100",
        x === 1 || x === 2
          ? "Steigungswechsel"
          : x < 1
            ? -0.2
            : x < 2
              ? 0
              : 0.1,
      ],
    ],
  },
  "in-generator": {
    input: input("Drehfrequenz", "Hz", 2, 8),
    cases: ["Langsame Drehung", "Schnelle Drehung"],
    question:
      "Vergleiche die Zahl der Spannungswechsel und den Scheitelwert. Welche Linie behält ihr Vorzeichen?",
    plot: (x) => {
      const voltage = (t: number) => 0.2 * tau * x * Math.sin(tau * x * t);
      return plot("Zeit in s", "Spannung in V", 0, 0.5, [
        series("Wechselspannung", voltage),
        series("Gleichgerichtet", (t) => Math.abs(voltage(t))),
      ]);
    },
    readouts: (x) => [["Scheitelwert in V", 0.2 * tau * x]],
  },
  "in-spule": {
    input: input("Induktivität", "H", 0.1, 1, 0.1),
    cases: ["Kleine Induktivität", "Große Induktivität"],
    question:
      "Vergleiche die Bezugsgerade bei 0,3 A und untersuche, wie sich die Anfangssteigung ändert.",
    plot: (x) =>
      plot("Zeit in s", "Strom in A", 0, 0.25, [
        series(
          "Einschalten bei 6 V, 20 Ω",
          (t) => 0.3 * (1 - Math.exp((-20 * t) / x)),
        ),
        series("Stationärer Endwert", () => 0.3),
      ]),
    readouts: (x) => [
      ["Startsteigung in A/s", 6 / x],
      ["Zeitkonstante in ms", 50 * x],
    ],
  },
  "wa-groessen": relation(
    input("Temperatur", "°C", -20, 100, 10),
    ["Unter 0 °C", "Siedepunkt bei Normaldruck"],
    "Finde zu 0 °C die absolute Temperatur und vergleiche beide Skalenabstände.",
    "Absolute Temperatur in K",
    series("Temperatur in Kelvin", (x) => x + 273.15),
  ),
  "wa-mischung": relation(
    input("Kalte Wassermasse", "g", 50, 300, 25),
    ["Wenig kaltes Wasser", "Viel kaltes Wasser"],
    "Finde die Einstellung mit gleich großen Massen. Vergleiche die Mischtemperatur mit dem Mittelwert.",
    "Mischtemperatur in °C",
    series("100 g bei 60 °C, kaltes Wasser bei 15 °C", mixedWater),
  ),
  "wa-gas": {
    input: input("Zustandsänderung", "", 0, 2),
    cases: [
      "Isotherm: Druck gegen Volumen",
      "Isobar: Volumen gegen Temperatur",
    ],
    question:
      "Vergleiche die Diagramme. Wähle die mittlere Einstellung für die isochore Messreihe.",
    plot: (x) =>
      [
        plot("Volumen in l", "Druck in kPa", 0.5, 3, [
          series("T = 300 K", (v) => 200 / v),
        ]),
        plot("Temperatur in K", "Druck in kPa", 200, 400, [
          series("V = 2 l", (t) => t / 3),
        ]),
        plot("Temperatur in K", "Volumen in l", 200, 400, [
          series("p = 100 kPa", (t) => t / 150),
        ]),
      ][x],
    readouts: (x) => [["Festgehalten", ["Temperatur", "Volumen", "Druck"][x]]],
  },
  "wa-anwendung": relation(
    input("Tiefe im Wasser", "m", 0, 10),
    ["Oberfläche", "Zehn Meter Tiefe"],
    "Vergleiche das Blasenvolumen an der Oberfläche und in zehn Metern Tiefe.",
    "Volumen der Blase in cm³ bei konstantem T",
    series("1 cm³ an der Oberfläche", (h) => 100 / (100 + g * h)),
  ),
  "wa-kreisprozess": {
    input: input("Oberer Druck", "kPa", 150, 450, 50),
    cases: ["Kleine Druckdifferenz", "Große Druckdifferenz"],
    question:
      "Vergrößere den oberen Druck. Welche Seite der Arbeitsfläche verändert sich?",
    readouts: (x) => [
      ["Nettoarbeit in J", (x - 100) * 2],
      ["Volumenhub in l", 2],
    ],
  },
  "wa-daemmung": {
    input: input("Zeitkonstante mit Dämmung", "min", 5, 25, 5),
    cases: ["Gleich schnell wie Referenz", "Stark verzögerte Abkühlung"],
    question:
      "Vergleiche die Zeit bis zur Halbierung des Temperaturüberschusses.",
    plot: (x) =>
      plot("Zeit in min", "Temperatur in °C", 0, 30, [
        series(
          "Vergleichsbecher: τ = 5 min",
          (t) => 20 + 40 * Math.exp(-t / 5),
        ),
        series("Variabler Becher", (t) => 20 + 40 * Math.exp(-t / x)),
        series("Umgebung", () => 20),
      ]),
    readouts: (x) => [
      ["Temperatur nach 10 min in °C", 20 + 40 * Math.exp(-10 / x)],
    ],
  },
  "fl-kontinuitaet": {
    input: input("Fläche der Engstelle", "cm²", 2, 8),
    cases: ["Starke Einengung", "Keine Einengung"],
    question:
      "Finde eine Engstelle, bei der sich das Tempo verdoppelt. Die Querschnitte stehen als Zahlen unter der schematischen Rohransicht.",
    readouts: (x) => [
      ["Engstelle in m/s", 8 / x],
      ["Zulauf in m/s", 1],
      ["Volumenstrom in l/s", 0.8],
    ],
  },
  "fl-bernoulli": relation(
    input("Strömungsgeschwindigkeit", "m/s", 0, 10),
    ["Staupunkt", "Schnelle Strömung"],
    "Verfolge die Aufteilung eines Gesamtdrucks von 160 kPa auf Druckterm und Bewegungsterm.",
    "Druckterme in kPa (Wasser, gleiche Höhe)",
    series("Statischer Druck", (v) => 160 - v ** 2 / 2),
    series("Staudruck", (v) => v ** 2 / 2),
  ),
  "fl-anwendung": relation(
    input("Windtempo", "m/s", 0, 30, 2),
    ["Windstille", "Schnelle Strömung"],
    "Lies die Druckdifferenz eines Staurohrs bei 10 und 20 m/s ab und vergleiche sie.",
    "Staudruck in Pa (ρ = 1,2 kg/m³)",
    series("Gesamtdruck minus statischer Druck", (v) =>
      dynamicPressure(1.2, v),
    ),
  ),
  "fl-viskos": {
    input: input("Geschwindigkeit auf der Achse", "m/s", 0.2, 1.2, 0.1),
    cases: ["Kleiner Durchfluss", "Großer Durchfluss"],
    question:
      "Vergleiche Rohrmitte und Wand. Wo liegt die Kurve oberhalb der mittleren Geschwindigkeit?",
    plot: (x) =>
      plot(
        "Radialer Ort in Einheiten des Rohrradius",
        "Geschwindigkeit in m/s",
        -1,
        1,
        [
          series("Laminares Profil", (r) => x * (1 - r ** 2)),
          series("Flächenmittel", () => x / 2),
        ],
      ),
    readouts: (x) => [
      ["Mittlere Geschwindigkeit in m/s", x / 2],
      ["Wandgeschwindigkeit in m/s", 0],
    ],
  },
};

const choices: Record<string, string[]> = {
  "sw-beugung": ["Schmal", "Mittel", "Breit"],
  "sw-resonator": ["Beide Enden offen", "Ein Ende geschlossen"],
  "fe-feldlinien": ["Zwei positive Ladungen", "Einzelladung", "Dipol"],
  "wa-gas": ["Isotherm", "Isochor", "Isobar"],
};
for (const [kind, options] of Object.entries(choices)) {
  LABS[kind].input = { ...LABS[kind].input, options };
}
