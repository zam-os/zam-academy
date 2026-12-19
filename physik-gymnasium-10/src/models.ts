import type { ModelKind } from "./model/types";

export const G = 9.81;
export const MEV_PER_U = 931.5;
export type Values = Readonly<Record<string, number>>;

export const motion = (v0: number, a: number, t: number) => ({
  x: v0 * t + 0.5 * a * t ** 2,
  v: v0 + a * t,
});
export const fallTime = (h: number) => Math.sqrt((2 * h) / G);
export const throwing = (v: number, t: number) => ({
  x: v * t,
  y: motion(0, G, t).x,
  vx: v,
  vy: G * t,
});
export const braking = (v: number, reaction: number, deceleration: number) => ({
  reactionDistance: v * reaction,
  brakingDistance: v ** 2 / (2 * deceleration),
});
export const remaining = (initial: number, halfLife: number, time: number) =>
  initial * 2 ** (-time / halfLife);
export const transformer = (
  voltage: number,
  n1: number,
  n2: number,
  i2: number,
) => ({
  u2: (voltage * n2) / n1,
  i1: (i2 * n2) / n1,
});
export const joinedSpeed = (m1: number, m2: number, v1: number, v2: number) =>
  (m1 * v1 + m2 * v2) / (m1 + m2);
export function collision(
  m1: number,
  m2: number,
  v1: number,
  v2: number,
  elastic: boolean,
) {
  const centre = joinedSpeed(m1, m2, v1, v2);
  const u1 = elastic ? 2 * centre - v1 : centre;
  const u2 = elastic ? 2 * centre - v2 : centre;
  return {
    u1,
    u2,
    p: m1 * v1 + m2 * v2,
    after: m1 * u1 + m2 * u2,
    e: (m1 * v1 ** 2 + m2 * v2 ** 2) / 2,
    eAfter: (m1 * u1 ** 2 + m2 * u2 ** 2) / 2,
  };
}
export const diodeCurrent = (voltage: number) =>
  0.019 * Math.expm1(voltage / 0.105);
export const collectorCurrent = (base: number, limit: number) =>
  Math.min(base * 100, limit);
export const induction = (turns: number, speed: number, direction: number) =>
  0.2 * (turns / 100) * speed * (direction ? -1 : 1);

export interface Param {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  options?: string[];
}
const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  unit: string,
): Param => ({ key, label, min, max, step, unit });
const choice = (key: string, label: string, ...options: string[]): Param => ({
  ...range(key, label, 0, options.length - 1, 1, ""),
  options,
});

export interface Scenario {
  id: string;
  label: string;
  values: Values;
}
export interface Lab {
  question: string;
  note: string;
  controls: Param[];
  start: Values;
  scenarios: Scenario[];
}
const compare = (
  first: string,
  a: Values,
  second: string,
  b: Values,
): Scenario[] => [
  { id: "a", label: first, values: a },
  { id: "b", label: second, values: b },
];

export const LABS: Record<ModelKind, Lab> = {
  field: {
    question: "Wo zeigen die Feldlinien aus der Feldquelle heraus?",
    note: "Feldlinien geben die Richtung der Kompass-Nordspitze an. Die Erde ist vereinfacht als Dipol gezeichnet; ihre magnetische Achse ist gegen die Drehachse geneigt.",
    controls: [
      choice("source", "Feldquelle", "Stabmagnet", "Spule", "Erde"),
      choice(
        "flip",
        "Technischer Strom an der linken Spulenseite",
        "Gegen Uhrzeigersinn",
        "Im Uhrzeigersinn",
      ),
    ],
    start: { source: 0, flip: 0 },
    scenarios: compare("Spule mit Strom", { source: 1 }, "Spule umpolen", {
      source: 1,
      flip: 1,
    }),
  },
  motor: {
    question: "Wann kann ein Kräftepaar die Spule am stärksten drehen?",
    note: "Blick entlang der Achse in einem gleichmäßigen Feld nach rechts. Die idealisierte Spule hat nur zwei aktive Leiterseiten. Der Drehmomentwert ist auf den Maximalbetrag normiert.",
    controls: [
      range("angle", "Spulenstellung", 0, 360, 15, "°"),
      choice("commutator", "Stromwender", "Ohne Umpolung", "Mit Umpolung"),
    ],
    start: { angle: 45, commutator: 1 },
    scenarios: compare(
      "Senkrechte Lage · Totlage",
      { angle: 90 },
      "Nach halber Drehung",
      { angle: 225 },
    ),
  },
  induction: {
    question:
      "Was ändern Tempo, Windungszahl und Bewegungsrichtung am Ausschlag?",
    note: "Idealisierter Spitzenwert bei gleicher Geometrie, in der Nähe der Spule. Der Maßstab ist frei gewählt; die Kurve dient als Vergleich, nicht als Messreihe.",
    controls: [
      range("turns", "Windungszahl", 100, 500, 100, ""),
      range("speed", "Betrag des Tempos", 0, 2, 0.25, "m/s"),
      choice("direction", "Magnetbewegung", "Hinein", "Heraus"),
    ],
    start: { turns: 200, speed: 0.5, direction: 0 },
    scenarios: compare("Hineinschieben", { speed: 1.5 }, "Herausziehen", {
      speed: 1.5,
      direction: 1,
    }),
  },
  generator: {
    question:
      "Wie verschieben sich die Maxima von Fluss und Spannung gegeneinander?",
    note: "Ein Polpaar und gleichmäßige Drehung. Fluss und Spannung sind normiert; die Spannungskurve zeigt zusätzlich, wie ihr Spitzenbetrag bei höherer Drehzahl wächst.",
    controls: [range("frequency", "Drehzahl", 0, 2, 0.25, "U/s")],
    start: { frequency: 0.75 },
    scenarios: compare(
      "Eine Umdrehung pro Sekunde",
      { frequency: 1 },
      "Doppelte Drehzahl",
      { frequency: 2 },
    ),
  },
  transformer: {
    question:
      "Was ändert sich an Spannung und Stromstärke, wenn du N₂ änderst?",
    note: "Ideales Modell bei 12 V Wechselspannung und vorgegebener Sekundärstromstärke, also jeweils passend gewählter ohmscher Last.",
    controls: [
      range("n2", "Sekundärwindungen", 100, 800, 100, ""),
      range("i2", "Sekundärstrom", 0.2, 1, 0.2, "A"),
    ],
    start: { n2: 300, i2: 0.6 },
    scenarios: compare(
      "Halbes Windungsverhältnis",
      { n2: 200 },
      "Doppeltes Windungsverhältnis",
      { n2: 800 },
    ),
  },
  vectors: {
    question:
      "Welche Pfeile können sich aufheben? Wann tragen beide zu verschiedenen Komponenten bei?",
    note: "Der erste Impuls beträgt (3; 0) kg·m/s. Das Diagramm zeigt den zweiten Pfeil an seiner Spitze und die Summe vom Ursprung aus.",
    controls: [
      range("px", "x-Komponente des zweiten Impulses", -5, 5, 1, "kg·m/s"),
      range("py", "y-Komponente des zweiten Impulses", -5, 5, 1, "kg·m/s"),
    ],
    start: { px: 1, py: 2 },
    scenarios: compare(
      "Senkrechte Pfeile",
      { px: 0, py: 4 },
      "Entgegengesetzte Pfeile",
      { px: -3, py: 0 },
    ),
  },
  collision: {
    question:
      "Welche Bilanz bleibt beim Umschalten zwischen den Stoßarten gleich?",
    note: "Wagen auf einer reibungsfreien Bahn. Positive Richtung nach rechts. Der elastische Grenzfall ändert die Geschwindigkeit beider Wagen relativ zum Schwerpunkt im Vorzeichen.",
    controls: [
      range("mass", "Masse Wagen B", 1, 4, 1, "kg"),
      range("v2", "Anfangstempo Wagen B mit Vorzeichen", -3, 1, 1, "m/s"),
      choice("elastic", "Stoßart", "Koppeln", "Elastisch"),
    ],
    start: { mass: 2, v2: -1, elastic: 0 },
    scenarios: compare(
      "Wagen koppeln",
      { mass: 3, v2: 0 },
      "Elastischer Stoß",
      { mass: 3, v2: 0, elastic: 1 },
    ),
  },
  interaction: {
    question: "Wie ändern sich die Pfeile, wenn du die Massen änderst?",
    note: "Nur die horizontalen Kräfte während des Abstoßens. Die vertikalen Kräfte sind bereits ausgeglichen.",
    controls: [
      range("f", "Kraftbetrag", 10, 50, 5, "N"),
      range("m", "Masse Rollbrett B mit Person", 30, 70, 5, "kg"),
    ],
    start: { f: 25, m: 45 },
    scenarios: compare("Gleiche Massen", { m: 50 }, "Leichteres Rollbrett B", {
      m: 30,
    }),
  },
  motion: {
    question:
      "Was ändert sich in beiden Graphen, wenn du die Beschleunigung veränderst?",
    note: "Geradlinige Bewegung ab x₀ = 0. Für die freien Fall-Vergleiche kannst du unten als positive Richtung wählen und a auf 9,81 m/s² setzen.",
    controls: [
      range("v0", "Startgeschwindigkeit", -4, 4, 1, "m/s"),
      range("a", "Beschleunigung", -4, 10, 0.01, "m/s²"),
      range("t", "Messzeitpunkt", 0, 4, 0.25, "s"),
    ],
    start: { v0: 1, a: 1, t: 2 },
    scenarios: compare(
      "Gleichförmig rückwärts",
      { v0: -2, a: 0 },
      "Ideal freier Fall",
      { v0: 0, a: G },
    ),
  },
  throw: {
    question: "Welche Koordinate reagiert auf mehr Anfangstempo?",
    note: "Abwurf in x-Richtung. Die Höhe nach unten ist positiv. Punkte stehen für gleiche Zeitabstände; die Unterschiede der Punktabstände zeigen den Geschwindigkeitsverlauf.",
    controls: [
      range("height", "Abwurfhöhe", 0.5, 2.5, 0.25, "m"),
      range("speed", "Waagrechtes Anfangstempo", 1, 6, 0.5, "m/s"),
    ],
    start: { height: 1.25, speed: 2.5 },
    scenarios: compare(
      "Langsamer Start",
      { speed: 2 },
      "Doppeltes Anfangstempo",
      { speed: 4 },
    ),
  },
  braking: {
    question:
      "Welcher Abschnitt des Anhaltewegs wächst stärker, wenn du das Tempo erhöhst?",
    note: "Ebene Strecke, konstantes Tempo in der Reaktionsphase und danach gleichmäßige Verzögerung bis zum Stillstand.",
    controls: [
      range("speed", "Anfangstempo", 18, 90, 6, "km/h"),
      range("reaction", "Reaktionsdauer", 0.5, 2, 0.1, "s"),
      range("a", "Verzögerungsbetrag", 2, 8, 0.5, "m/s²"),
    ],
    start: { speed: 42, reaction: 1, a: 5 },
    scenarios: compare("36 km/h", { speed: 36 }, "72 km/h", { speed: 72 }),
  },
  shield: {
    question: "Welche Nettozählraten unterscheiden die Modellstrahlungsarten?",
    note: "Illustrative Zählraten bei gleicher Geometrie; keine Messwerte und keine Schutzdimensionierung. Je nach Energie und Material sind andere Werte zu erwarten.",
    controls: [
      choice("radiation", "Strahlung", "α", "β⁻", "γ"),
      choice(
        "material",
        "Zwischen Quelle und Zähler",
        "Luft",
        "Papier",
        "Kunststoff",
        "Dichtes Material",
      ),
    ],
    start: { radiation: 1, material: 0 },
    scenarios: compare(
      "α mit Papier",
      { radiation: 0, material: 1 },
      "γ mit Papier",
      { radiation: 2, material: 1 },
    ),
  },
  decay: {
    question: "Was passiert mit A und Z bei den drei Kernübergängen?",
    note: "Dargestellt sind drei getrennte Beispiele. Der Quarkwechsel beim β⁻-Übergang ist im Neutron hervorgehoben.",
    controls: [choice("type", "Kernübergang", "α", "β⁻", "γ")],
    start: { type: 0 },
    scenarios: compare(
      "Ein Neutron wandelt sich um",
      { type: 1 },
      "Ein Kern gibt Anregungsenergie ab",
      { type: 2 },
    ),
  },
  halfLife: {
    question: "Wie liegen zwei aufeinanderfolgende Halbierungen auf der Kurve?",
    note: "Das Exponentialmodell zeigt Erwartungswerte; bei kleinen Stichproben schwanken wirkliche Messwerte.",
    controls: [
      range("half", "Halbwertszeit", 2, 8, 1, "min"),
      range("time", "Ablesezeit", 0, 24, 1, "min"),
    ],
    start: { half: 4, time: 3 },
    scenarios: compare(
      "Eine Halbwertszeit",
      { time: 4 },
      "Zwei Halbwertszeiten",
      { time: 8 },
    ),
  },
  reactor: {
    question:
      "Welche Energiepfade bleiben im Modell nach dem Abschalten wichtig?",
    note: "Prinzipmodell mit getrenntem Wärme- und Strompfad. Die Breite der Pfeile stellt keine Leistungsangaben dar.",
    controls: [
      choice("off", "Betriebszustand", "Leistungsbetrieb", "Abgeschaltet"),
    ],
    start: { off: 0 },
    scenarios: compare("Leistungsbetrieb", { off: 0 }, "Nach der Abschaltung", {
      off: 1,
    }),
  },
  diode: {
    question: "Wie unterscheiden sich die Bereiche links und rechts von U = 0?",
    note: "Eine illustrative Silicium-Kennlinie bei fester Temperatur. Der Bereich eines möglichen Sperrdurchbruchs liegt außerhalb der Zeichnung.",
    controls: [range("u", "Diodenspannung", -0.5, 0.75, 0.05, "V")],
    start: { u: 0.3 },
    scenarios: compare("Sperrpolung", { u: -0.4 }, "Durchlasspolung", {
      u: 0.7,
    }),
  },
  transistor: {
    question:
      "Wo reagiert der Laststrom am stärksten auf Änderungen am Eingang?",
    note: "NPN-Modell mit β = 100 im aktiven Bereich. Die harte Grenze vereinfacht den sanften Übergang in die Sättigung.",
    controls: [
      range("base", "Basisstrom", 0, 0.2, 0.01, "mA"),
      range("limit", "Lastgrenze", 4, 12, 1, "mA"),
    ],
    start: { base: 0.04, limit: 8 },
    scenarios: compare("Sperre", { base: 0 }, "Sättigung", { base: 0.16 }),
  },
  eddy: {
    question:
      "Welche Kontrollkurve brauchst du, um die magnetische Bremsung sichtbar zu machen?",
    note: "Fiktive Drehzahlkurven mit abnehmender Bremswirkung bei kleinerem Tempo. Die Zahlen sind eine Modellannahme und dienen zum Entwurf einer eigenen Messreihe.",
    controls: [
      choice("magnet", "Aufbau", "Ohne Magnet", "Mit Magnet"),
      choice("slit", "Scheibe", "Durchgehend", "Geschlitzt"),
    ],
    start: { magnet: 0, slit: 0 },
    scenarios: compare(
      "Durchgehende Scheibe mit Magnet",
      { magnet: 1 },
      "Geschlitzte Scheibe mit Magnet",
      { magnet: 1, slit: 1 },
    ),
  },
};
export const MODEL_SCENARIOS = Object.fromEntries(
  Object.entries(LABS).map(([kind, lab]) => [kind, lab.scenarios]),
) as Record<ModelKind, Scenario[]>;

export interface ModelState {
  selected: string;
  values: Values;
}
export const initialModelState = (): ModelState => ({
  selected: "",
  values: {},
});
export const modelValues = (kind: ModelKind, state: ModelState): Values => ({
  ...LABS[kind].start,
  ...state.values,
});
export function applyScenario(
  kind: ModelKind,
  state: ModelState,
  id: string,
): ModelState {
  const scenario = LABS[kind].scenarios.find((entry) => entry.id === id);
  return scenario ? { selected: id, values: scenario.values } : state;
}
export function setModelValue(
  kind: ModelKind,
  state: ModelState,
  key: string,
  value: number,
): ModelState {
  const control = LABS[kind].controls.find((entry) => entry.key === key);
  if (!control || !Number.isFinite(value)) return state;
  return {
    selected: "",
    values: {
      ...state.values,
      [key]: Math.min(control.max, Math.max(control.min, value)),
    },
  };
}
export const modelReady = (kind: ModelKind, seen: string[]): boolean =>
  MODEL_SCENARIOS[kind].every(({ id }) => seen.includes(id));
export function recordExploration(
  kind: ModelKind,
  seen: string[],
  id: string,
): string[] {
  return MODEL_SCENARIOS[kind].some((entry) => entry.id === id)
    ? [...new Set([...seen, id])]
    : seen;
}
