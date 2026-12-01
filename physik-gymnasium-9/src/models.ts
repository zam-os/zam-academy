import type { ModelKind } from "./model/types";

type Values = Record<string, number>;
export type ModelState = Values;
export interface Param {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  unit: string;
  options?: string[];
}

const range = (
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  initial: number,
  unit: string,
): Param => ({ key, label, min, max, step, initial, unit });
const choice = (
  key: string,
  label: string,
  initial: number,
  ...options: string[]
): Param => ({
  key,
  label,
  min: 0,
  max: options.length - 1,
  step: 1,
  initial,
  unit: "",
  options,
});
const onOff = (key: string, label: string, initial: number): Param =>
  choice(key, label, initial, "Aus", "An");

/** Ortsfaktor auf der Erde in N/kg (= m/s²). */
export const G = 9.81;
/** Elementarladung in C. */
export const ELEMENTARY_CHARGE = 1.602e-19;
/** Stefan-Boltzmann-Konstante in W/(m²·K⁴); nur das Strahlungsmodell nutzt sie. */
export const SIGMA = 5.67e-8;

export const PARAMS: Record<ModelKind, Param[]> = {
  halfpipe: [
    range("pos", "Weg bis zum Umkehrpunkt rechts", 0, 100, 5, 0, "%"),
    choice("friction", "Reibung", 0, "Ohne", "Mit"),
  ],
  energiegroessen: [
    range("m", "Masse", 1, 10, 1, 2, "kg"),
    range("h", "Höhe", 0, 10, 1, 2, "m"),
    range("v", "Geschwindigkeit", 0, 10, 1, 2, "m/s"),
  ],
  energiebilanz: [
    range("h0", "Starthöhe", 1, 20, 1, 10, "m"),
    range("h", "Momentane Höhe", 0, 20, 1, 10, "m"),
  ],
  hubarbeit: [
    choice("way", "Weg nach oben", 0, "Senkrecht heben", "Über die Rampe"),
    range("l", "Länge der Rampe", 1.5, 6, 0.5, 4.5, "m"),
  ],
  leistung: [
    range("m", "Masse der Person", 40, 80, 10, 50, "kg"),
    range("t", "Zeit für die Treppe", 2, 10, 1, 8, "s"),
  ],
  treppenlauf: [
    range("n", "Anzahl der Stufen", 10, 30, 2, 16, ""),
    range("step", "Höhe einer Stufe", 15, 20, 1, 16, "cm"),
    range("t", "Gestoppte Zeit", 4, 12, 0.5, 8, "s"),
  ],
  ladung: [
    range("i", "Stromstärke", 0.1, 2, 0.1, 0.5, "A"),
    range("t", "Zeit", 1, 60, 1, 10, "s"),
  ],
  potential: [
    range("u", "Quellenspannung", 2, 12, 1, 6, "V"),
    range("r2", "Widerstand R₂", 10, 50, 10, 20, "Ω"),
  ],
  "drei-widerstaende": [
    choice(
      "mode",
      "Schaltung",
      0,
      "Drei in Reihe",
      "R₁ vor zwei Zweigen",
      "Drei parallel",
    ),
    range("r3", "Widerstand R₃", 5, 60, 5, 20, "Ω"),
  ],
  leistungsbilanz: [
    choice("mode", "Schaltung", 0, "Reihenschaltung", "Parallelschaltung"),
    range("r2", "Widerstand R₂", 10, 50, 10, 20, "Ω"),
  ],
  wirkungsgrad: [
    range("pin", "Aufgenommene Leistung", 10, 100, 10, 40, "W"),
    range("eta", "Wirkungsgrad", 10, 90, 10, 50, "%"),
    range("t", "Betriebsdauer", 1, 10, 1, 2, "h"),
  ],
  fluoreszenz: [
    choice(
      "light",
      "Lichtquelle",
      2,
      "Infrarot 950 nm",
      "Rot 650 nm",
      "Grün 530 nm",
      "Blau 450 nm",
      "UV 365 nm",
    ),
    range("bright", "Helligkeit (Photonen pro Sekunde, relativ)", 1, 10, 1, 3, ""),
  ],
  spektrum: [
    choice(
      "source",
      "Lichtquelle",
      0,
      "Glühlampe",
      "Wasserstofflampe",
      "Natriumdampflampe",
      "Glühlampe hinter kaltem Natriumdampf",
    ),
  ],
  energiestufen: [
    choice("from", "Startniveau", 2, "E₂", "E₃", "E₄", "E₅"),
    choice("to", "Zielniveau", 2, "E₁", "E₂", "E₃", "E₄"),
  ],
  atmosphaere: [
    onOff("h2o", "Wasserdampf", 1),
    onOff("co2", "Kohlenstoffdioxid", 0),
    onOff("o3", "Ozon", 0),
  ],
  temperatur: [range("t", "Absolute Temperatur", 0, 600, 20, 300, "K")],
  teilchen: [
    range("n", "Anzahl der Teilchen", 10, 40, 10, 20, ""),
    range("theta", "Temperatur", 0, 100, 10, 20, "°C"),
  ],
  erwaermungskurve: [range("t", "Heizdauer", 0, 10, 0.5, 0, "min")],
  gasdruck: [
    range("n", "Anzahl der Teilchen", 10, 40, 10, 20, ""),
    range("v", "Volumen", 1, 4, 1, 2, "L"),
    range("t", "Absolute Temperatur", 200, 400, 50, 300, "K"),
  ],
  druckaenderung: [
    range("v", "Volumen (Start = 100 %)", 25, 200, 25, 100, "%"),
    range("t", "Absolute Temperatur", 250, 450, 25, 300, "K"),
    choice("valve", "Ventil nach außen", 0, "Zu", "Offen"),
  ],
  waermekapazitaet: [
    choice("material", "Stoff", 0, "Wasser", "Aluminium", "Kupfer"),
    range("m", "Masse", 0.2, 1, 0.2, 0.6, "kg"),
    range("e", "Zugeführte Energie", 5, 50, 5, 10, "kJ"),
  ],
  "waerme-arbeit": [
    range("q", "Zugeführte Wärme Q", -30, 30, 10, 10, "kJ"),
    range("w", "Am Körper verrichtete Arbeit W", -30, 30, 10, 0, "kJ"),
  ],
  thermoskanne: [
    choice("vacuum", "Doppelwand mit Vakuum", 0, "Ohne", "Mit"),
    choice("mirror", "Verspiegelte Innenwände", 0, "Ohne", "Mit"),
    choice("lid", "Verschluss", 0, "Offen", "Zu"),
  ],
  treibhausversuch: [
    choice("gas", "Füllung von Glas B", 0, "Luft", "Luft mit viel CO₂"),
    range("d", "Abstand der Lampe", 20, 60, 10, 40, "cm"),
    range("t", "Zeit seit dem Einschalten", 0, 20, 2, 0, "min"),
  ],
  strahlungsgleichgewicht: [
    range("eps", "Anteil der Bodenstrahlung, den die Atmosphäre absorbiert", 0, 0.9, 0.1, 0.5, ""),
    range("s", "Vom Boden absorbierte Sonnenstrahlung", 220, 260, 10, 240, "W/m²"),
  ],
  argumentkette: [
    choice(
      "cause",
      "Ursache",
      1,
      "Mehr CO₂ aus fossilen Energieträgern",
      "Wasserdampf aus Kühltürmen",
      "Abwärme von Motoren",
    ),
    choice(
      "mech",
      "Mechanismus",
      1,
      "Absorption von Infrarotstrahlung",
      "Blockieren von sichtbarem Licht",
      "Wärme durch chemische Reaktion",
    ),
    choice(
      "effect",
      "Folge",
      1,
      "Meerwasser dehnt sich aus",
      "Die Ozonschicht wächst",
      "Mehr Sonnenlicht wird reflektiert",
    ),
  ],
  einsparung: [
    range("p", "Leistung des Geräts", 1, 20, 1, 10, "W"),
    range("h", "Betrieb pro Tag", 1, 24, 1, 4, "h"),
  ],
  ozean: [
    range("d", "Tiefe der Wassersäule", 100, 1000, 100, 200, "m"),
    range("dt", "Erwärmung", 0.1, 1, 0.1, 0.2, "K"),
  ],
  rueckkopplung: [
    range("dt0", "Erwärmung durch den Anstoß", 0.5, 2, 0.5, 1, "K"),
    range("f", "Rückkopplungsfaktor", -0.4, 0.6, 0.1, 0, ""),
  ],
  fingerabdruck: [
    choice(
      "hyp",
      "Hypothese",
      1,
      "Stärkere Sonne",
      "Mehr Treibhausgase",
      "Wärme aus dem Ozean umverteilt",
    ),
    choice(
      "test",
      "Prüfmerkmal",
      1,
      "Stratosphäre",
      "Infrarot im CO₂-Bereich",
      "Energie im Ozean",
    ),
  ],
  daemmung: [
    range("d", "Dicke der Dämmschicht", 0, 20, 2, 0, "cm"),
    choice("window", "Fenster in der Wand", 0, "Ohne Fenster", "Mit 2 m² Fenster"),
  ],
};

interface Goal {
  id: string;
  label: string;
  reached: (values: Values) => boolean;
}
function goals(entries: [string, Goal["reached"]][]): Goal[] {
  return entries.map(([label, reached], i) => ({
    id: String(i + 1),
    label,
    reached,
  }));
}
const near = (a: number, b: number, tolerance = 1e-6) =>
  Math.abs(a - b) < tolerance;

export const MODEL_SCENARIOS: Record<ModelKind, Goal[]> = {
  halfpipe: goals([
    [
      "Lass die Skaterin bis zum tiefsten Punkt rollen: Dort ist die kinetische Energie am größten.",
      (v) => v.pos === 50,
    ],
    [
      "Schalte die Reibung ein und lass die Skaterin bis zum Umkehrpunkt rechts fahren.",
      (v) => v.friction === 1 && v.pos === 100,
    ],
  ]),
  energiegroessen: goals([
    [
      "Stelle eine Höhenenergie von 98,1 J ein.",
      (v) => near(heightEnergy(v.m, v.h), 98.1),
    ],
    [
      "Erreiche bei 4 kg eine kinetische Energie von 200 J.",
      (v) => v.m === 4 && near(kineticEnergy(v.m, v.v), 200),
    ],
  ]),
  energiebilanz: goals([
    [
      "Lass den Wagen aus 5 m Höhe bis zum Boden rollen.",
      (v) => v.h0 === 5 && v.h === 0,
    ],
    [
      "Finde bei 20 m Starthöhe die Stelle, an der Höhenenergie und kinetische Energie gleich groß sind.",
      (v) => v.h0 === 20 && v.h === 10,
    ],
  ]),
  hubarbeit: goals([
    [
      "Halbiere die nötige Kraft gegenüber dem senkrechten Heben.",
      (v) => v.way === 1 && v.l === 3,
    ],
    [
      "Schiebe die Kiste über eine 6 m lange Rampe und vergleiche die Arbeit.",
      (v) => v.way === 1 && v.l === 6,
    ],
  ]),
  leistung: goals([
    [
      "Erreiche eine Hubleistung von mehr als 500 W.",
      (v) => stairPower(v.m, 3, v.t) > 500,
    ],
    [
      "Stelle für 60 kg genau 294,3 W ein.",
      (v) => v.m === 60 && v.t === 6,
    ],
  ]),
  treppenlauf: goals([
    [
      "Stelle 20 Stufen zu je 17 cm ein: Das sind 3,4 m Höhe.",
      (v) => v.n === 20 && v.step === 17,
    ],
    [
      "Wähle die kürzeste Laufzeit und lies ab, wie stark ±0,2 s die Leistung verändern.",
      (v) => v.t === 4,
    ],
  ]),
  ladung: goals([
    ["Lass genau 1 C Ladung fließen.", (v) => near(v.i * v.t, 1)],
    [
      "Lass in einer Minute 60 C fließen.",
      (v) => v.t === 60 && near(v.i, 1),
    ],
  ]),
  potential: goals([
    [
      "Stelle die Quelle so ein, dass jedes Coulomb 9 J Energie erhält.",
      (v) => v.u === 9,
    ],
    [
      "Erreiche, dass jedes Coulomb an R₂ dreimal so viel Energie abgibt wie an R₁.",
      (v) => v.r2 === 30,
    ],
  ]),
  "drei-widerstaende": goals([
    [
      "Lege in der Reihenschaltung die halbe Quellenspannung an R₃.",
      (v) => v.mode === 0 && v.r3 === 40,
    ],
    [
      "Verteile im gemischten Kreis die Spannung gleichmäßig auf R₁ und den Parallelzweig.",
      (v) => v.mode === 1 && v.r3 === 15,
    ],
  ]),
  leistungsbilanz: goals([
    [
      "Lass in der Reihenschaltung beide Widerstände gleich viel Leistung umsetzen.",
      (v) => v.mode === 0 && v.r2 === 10,
    ],
    [
      "Erreiche in der Parallelschaltung eine Gesamtleistung von 4,8 W.",
      (v) => v.mode === 1 && v.r2 === 30,
    ],
  ]),
  wirkungsgrad: goals([
    [
      "Stelle ein Gerät mit 60 W Aufnahme ein, das 48 W ungenutzt an die Umgebung abgibt.",
      (v) => v.pin === 60 && v.eta === 20,
    ],
    [
      "Erreiche eine aufgenommene Energie von genau 1 kWh.",
      (v) => v.pin * v.t === 1000,
    ],
  ]),
  fluoreszenz: goals([
    [
      "Bringe die Leuchtfarbe mit ultraviolettem Licht zum Leuchten.",
      (v) => v.light === 4,
    ],
    [
      "Zeige, dass selbst sehr helles rotes Licht keine Fluoreszenz auslöst.",
      (v) => v.light === 1 && v.bright === 10,
    ],
  ]),
  spektrum: goals([
    [
      "Finde die Lichtquelle mit hellen Linien bei 656 nm und 486 nm.",
      (v) => v.source === 1,
    ],
    [
      "Erzeuge ein Absorptionsspektrum mit einer dunklen Linie bei 589 nm.",
      (v) => v.source === 3,
    ],
  ]),
  energiestufen: goals([
    [
      "Erzeuge die rote Wasserstofflinie bei 656 nm.",
      (v) => v.from === 1 && v.to === 1,
    ],
    [
      "Finde einen Übergang, dessen Photon im Ultraviolett liegt.",
      (v) => v.to === 0,
    ],
  ]),
  atmosphaere: goals([
    [
      "Schalte nur Kohlenstoffdioxid ein und finde seine starke Absorption um 15 µm.",
      (v) => v.co2 === 1 && !v.h2o && !v.o3,
    ],
    [
      "Schalte alle drei Gase ein und finde das Fenster zwischen 8 µm und 13 µm.",
      (v) => v.co2 === 1 && v.h2o === 1 && v.o3 === 1,
    ],
  ]),
  temperatur: goals([
    ["Kühle das Gas bis zum absoluten Nullpunkt ab.", (v) => v.t === 0],
    [
      "Verdopple die mittlere kinetische Energie der Teilchen gegenüber 300 K.",
      (v) => v.t === 600,
    ],
  ]),
  teilchen: goals([
    [
      "Verdopple die innere Energie, ohne die Temperatur zu ändern.",
      (v) => v.n === 40 && v.theta === 20,
    ],
    [
      "Erreiche mit 10 Teilchen eine höhere Temperatur, aber weniger innere Energie als die Startprobe.",
      (v) => v.n === 10 && v.theta > 20,
    ],
  ]),
  erwaermungskurve: goals([
    [
      "Halte an, während das Eis schmilzt: Die Temperatur bleibt bei 0 °C.",
      (v) => heatingState(v.t).phase === "schmelzen",
    ],
    [
      "Halte an, während das Wasser siedet: Die Temperatur bleibt bei 100 °C.",
      (v) => heatingState(v.t).phase === "sieden",
    ],
  ]),
  gasdruck: goals([
    [
      "Verdopple den Druck nur durch zusätzliche Teilchen.",
      (v) => v.n === 40 && v.v === 2 && v.t === 300,
    ],
    [
      "Erreiche wieder 1 bar bei halbem Volumen.",
      (v) => v.v === 1 && near(gasPressure(v.n, v.v, v.t), 1),
    ],
  ]),
  druckaenderung: goals([
    [
      "Verdopple bei 300 K den Druck durch Zusammendrücken.",
      (v) => v.v === 50 && v.t === 300,
    ],
    [
      "Öffne das Ventil so, dass Außenluft in das Gefäß strömt.",
      (v) => v.valve === 1 && closedPressure(v.v, v.t) < 1 - 1e-9,
    ],
  ]),
  waermekapazitaet: goals([
    [
      "Erwärme 0,4 kg Wasser um mehr als 20 K.",
      (v) =>
        v.material === 0 &&
        near(v.m, 0.4) &&
        temperatureRise(v.e, v.material, v.m) > 20,
    ],
    [
      "Erwärme 0,4 kg Kupfer mit nur 5 kJ um mehr als 30 K.",
      (v) => v.material === 2 && near(v.m, 0.4) && v.e === 5,
    ],
  ]),
  "waerme-arbeit": goals([
    [
      "Erhöhe die innere Energie um 20 kJ allein durch Arbeit.",
      (v) => v.q === 0 && v.w === 20,
    ],
    [
      "Halte die innere Energie gleich, obwohl der Körper Wärme abgibt.",
      (v) => v.q < 0 && v.q + v.w === 0,
    ],
  ]),
  thermoskanne: goals([
    [
      "Unterbinde Wärmeleitung und Konvektion durch die Wand.",
      (v) => v.vacuum === 1,
    ],
    [
      "Verringere alle drei Transportwege gleichzeitig.",
      (v) => v.vacuum === 1 && v.mirror === 1 && v.lid === 1,
    ],
  ]),
  treibhausversuch: goals([
    [
      "Zeige nach 20 Minuten einen Temperaturunterschied zwischen beiden Gläsern.",
      (v) => v.gas === 1 && v.t === 20,
    ],
    [
      "Halbiere den Lampenabstand gegenüber 40 cm und miss nach 20 Minuten.",
      (v) => v.d === 20 && v.t === 20,
    ],
  ]),
  strahlungsgleichgewicht: goals([
    [
      "Entferne bei 240 W/m² alle Treibhausgase: Wie kalt wäre die Erdoberfläche?",
      (v) => near(v.eps, 0) && v.s === 240,
    ],
    [
      "Erreiche eine mittlere Oberflächentemperatur zwischen 13 °C und 17 °C.",
      (v) => {
        const celsius = surfaceTemperature(v.eps, v.s) - 273.15;
        return celsius >= 13 && celsius <= 17;
      },
    ],
  ]),
  argumentkette: goals([
    [
      "Verknüpfe eine Ursache mit dem physikalisch passenden Mechanismus.",
      (v) => v.cause === 0 && v.mech === 0,
    ],
    [
      "Vervollständige die Kette mit einer passenden Folge.",
      (v) => v.cause === 0 && v.mech === 0 && v.effect === 0,
    ],
  ]),
  einsparung: goals([
    [
      "Bestimme den Jahresbedarf eines Geräts, das mit 5 W rund um die Uhr läuft.",
      (v) => v.p === 5 && v.h === 24,
    ],
    [
      "Finde eine Einstellung mit genau 36,5 kWh pro Jahr.",
      (v) => v.p * v.h === 100,
    ],
  ]),
  ozean: goals([
    [
      "Finde die Wassertiefe, deren Erwärmung um 0,1 K mehr als 400 MJ pro m² braucht.",
      (v) => near(v.dt, 0.1) && oceanEnergy(v.d, v.dt) > 400,
    ],
    [
      "Lass die Wassersäule durch Ausdehnung um 10 cm steigen.",
      (v) => near(oceanRise(v.d, v.dt), 10),
    ],
  ]),
  rueckkopplung: goals([
    ["Stelle eine dämpfende Rückkopplung ein.", (v) => v.f < -1e-9],
    [
      "Verdopple die Erwärmung durch eine verstärkende Rückkopplung.",
      (v) => near(v.f, 0.5),
    ],
  ]),
  fingerabdruck: goals([
    [
      "Prüfe die Sonnen-Hypothese an der Stratosphäre.",
      (v) => v.hyp === 0 && v.test === 0,
    ],
    [
      "Prüfe die Ozean-Hypothese an der Energie im Ozean.",
      (v) => v.hyp === 2 && v.test === 2,
    ],
  ]),
  daemmung: goals([
    [
      "Senke den Wärmestrom durch die Wand unter 100 W.",
      (v) => wallFlux(v.d) < 100,
    ],
    [
      "Zeige: Bei 20 cm Dämmung lässt das Fenster mehr Energie durch als die ganze Wand.",
      (v) => v.window === 1 && windowFlux() > wallFlux(v.d),
    ],
  ]),
};

export const initialModelState = (): ModelState => ({});
export function modelValues(kind: ModelKind, state: ModelState): Values {
  return Object.fromEntries(
    PARAMS[kind].map((p) => [p.key, state[p.key] ?? p.initial]),
  );
}
export function setModelValue(
  kind: ModelKind,
  state: ModelState,
  key: string,
  value: number,
): ModelState {
  const param = PARAMS[kind].find((p) => p.key === key);
  if (!param || !Number.isFinite(value)) return state;
  const steps = Math.round(
    (Math.min(param.max, Math.max(param.min, value)) - param.min) / param.step,
  );
  const next = Number((param.min + steps * param.step).toFixed(3));
  return { ...state, [key]: next === 0 ? 0 : next };
}
export const modelReady = (kind: ModelKind, reached: string[]): boolean =>
  MODEL_SCENARIOS[kind].every((goal) => reached.includes(goal.id));
export function recordExploration(
  kind: ModelKind,
  reached: string[],
  state: ModelState,
): string[] {
  const values = modelValues(kind, state);
  return [
    ...new Set([
      ...reached,
      ...MODEL_SCENARIOS[kind]
        .filter((goal) => goal.reached(values))
        .map((goal) => goal.id),
    ]),
  ];
}

/* ---------- Mechanische Energie ---------- */
export const heightEnergy = (m: number, h: number): number => m * G * h;
export const kineticEnergy = (m: number, v: number): number => 0.5 * m * v * v;

/**
 * Halfpipe: Anteile der Gesamtenergie in Prozent. Mit Reibung gehen auf dem
 * ganzen Weg 20 % in innere Energie über; der Umkehrpunkt rechts liegt dann
 * nur bei 80 % der Starthöhe.
 */
export function halfpipeShares(pos: number, friction: number) {
  const reach = pos > 50 && friction ? 0.8 : 1;
  const height = reach * ((pos - 50) / 50) ** 2;
  const inner = friction ? 0.2 * pos : 0;
  const potential = 100 * height;
  return {
    height,
    potential,
    inner,
    kinetic: Math.max(0, 100 - potential - inner),
  };
}

/** Geschwindigkeit in Höhe h bei Start aus der Ruhe in h0; null, wenn die Höhe nicht erreicht wird. */
export const speedAt = (h0: number, h: number): number | null =>
  h > h0 ? null : Math.sqrt(2 * G * (h0 - h));

export const LIFT_MASS = 20;
export const LIFT_HEIGHT = 1.5;
/** Kraft längs des Weges für die reibungsfreie Hubarbeit. */
export const liftForce = (way: number, l: number): number =>
  way ? (LIFT_MASS * G * LIFT_HEIGHT) / l : LIFT_MASS * G;
export const liftPath = (way: number, l: number): number =>
  way ? l : LIFT_HEIGHT;

export const stairPower = (m: number, h: number, t: number): number =>
  (m * G * h) / t;
export const RUNNER_MASS = 55;

/* ---------- Elektrische Energie ---------- */
export const charge = (i: number, t: number): number => i * t;

export const POTENTIAL_R1 = 10;
/** Potentiale gegenüber dem Minuspol in einer Reihe aus R₁ = 10 Ω und R₂. */
export function seriesPotentials(u: number, r2: number) {
  const i = u / (POTENTIAL_R1 + r2);
  return { i, plus: u, middle: u - i * POTENTIAL_R1, u1: i * POTENTIAL_R1, u2: i * r2 };
}

export const THREE_U = 12;
export const THREE_R1 = 10;
export const THREE_R2 = 30;
/** Spannungen, Stromstärken und Knotenpotential für drei Widerstände. */
export function threeResistors(mode: number, r3: number) {
  const r = [THREE_R1, THREE_R2, r3];
  if (mode === 0) {
    const i = THREE_U / (r[0] + r[1] + r[2]);
    const u = r.map((x) => i * x);
    return { u, i: [i, i, i], total: i, node: THREE_U - u[0] };
  }
  if (mode === 1) {
    const parallel = (r[1] * r[2]) / (r[1] + r[2]);
    const total = THREE_U / (r[0] + parallel);
    const node = total * parallel;
    return {
      u: [THREE_U - node, node, node],
      i: [total, node / r[1], node / r[2]],
      total,
      node,
    };
  }
  const i = r.map((x) => THREE_U / x);
  return { u: [THREE_U, THREE_U, THREE_U], i, total: i[0] + i[1] + i[2], node: THREE_U };
}

export const BALANCE_U = 6;
export const BALANCE_R1 = 10;
export function powerBalance(mode: number, r2: number) {
  if (mode === 0) {
    const i = BALANCE_U / (BALANCE_R1 + r2);
    const p1 = i * i * BALANCE_R1,
      p2 = i * i * r2;
    return { p1, p2, source: BALANCE_U * i, i1: i, i2: i, u1: i * BALANCE_R1, u2: i * r2 };
  }
  const i1 = BALANCE_U / BALANCE_R1,
    i2 = BALANCE_U / r2;
  return {
    p1: BALANCE_U * i1,
    p2: BALANCE_U * i2,
    source: BALANCE_U * (i1 + i2),
    i1,
    i2,
    u1: BALANCE_U,
    u2: BALANCE_U,
  };
}

/* ---------- Atome ---------- */
/** Photonenenergie in eV aus der Wellenlänge in nm (E · λ ≈ 1240 eV · nm). */
export const photonEnergy = (nm: number): number => 1239.84 / nm;
export const wavelength = (ev: number): number => 1239.84 / ev;
export const LIGHT_NM = [950, 650, 530, 450, 365];
/** Mindestenergie eines Photons, die der Modell-Leuchtstoff zur Anregung braucht. */
export const DYE_THRESHOLD = 2.6;
export const excites = (light: number): boolean =>
  photonEnergy(LIGHT_NM[light]) >= DYE_THRESHOLD;

export const HYDROGEN_LINES = [656, 486, 434, 410];
export const SODIUM_LINE = 589;
/** Energiestufen des Wasserstoffatoms über dem Grundzustand (eV). */
export const HYDROGEN_LEVELS = [0, 10.2, 12.09, 12.75, 13.06];
/** Photon beim Übergang n → m; null, wenn das Ziel nicht tiefer liegt. */
export function transition(fromIndex: number, toIndex: number) {
  const from = fromIndex + 2,
    to = toIndex + 1;
  if (to >= from) return null;
  const ev = HYDROGEN_LEVELS[from - 1] - HYDROGEN_LEVELS[to - 1];
  return { from, to, ev, nm: wavelength(ev) };
}
export function spectralRegion(nm: number): string {
  if (nm < 380) return "Ultraviolett";
  if (nm > 750) return "Infrarot";
  if (nm < 425) return "sichtbar, violett";
  if (nm < 470) return "sichtbar, blau";
  if (nm < 500) return "sichtbar, blaugrün";
  if (nm < 570) return "sichtbar, grün";
  if (nm < 590) return "sichtbar, gelb";
  if (nm < 620) return "sichtbar, orange";
  return "sichtbar, rot";
}

/**
 * Schematische Absorption (0 bis 1) eines Gases bei der Wellenlänge λ in µm.
 * Die Banden sind vereinfacht und dienen nur dem Vergleich der Lage.
 */
const band = (lambda: number, centre: number, width: number, depth: number) =>
  depth * Math.exp(-(((Math.log(lambda) - Math.log(centre)) / width) ** 2));
export const GAS_ABSORPTION = {
  h2o: (l: number) =>
    Math.min(
      1,
      band(l, 1.4, 0.04, 0.6) +
        band(l, 1.9, 0.04, 0.7) +
        band(l, 2.7, 0.05, 0.9) +
        band(l, 6.3, 0.14, 1) +
        (l > 18 ? Math.min(1, (l - 18) / 6) : 0),
    ),
  co2: (l: number) =>
    Math.min(1, band(l, 2.7, 0.03, 0.4) + band(l, 4.3, 0.05, 1) + band(l, 15, 0.1, 1)),
  o3: (l: number) =>
    Math.min(1, (l < 0.3 ? 1 : band(l, 0.3, 0.05, 1)) + band(l, 9.6, 0.04, 0.7)),
} as const;
export function atmosphereAbsorption(lambda: number, on: Values): number {
  let transmitted = 1;
  for (const gas of ["h2o", "co2", "o3"] as const)
    if (on[gas]) transmitted *= 1 - GAS_ABSORPTION[gas](lambda);
  return 1 - transmitted;
}

/* ---------- Teilchenmodell ---------- */
export const celsius = (kelvin: number): number => kelvin - 273.15;
/** Mittlere kinetische Energie relativ zu 300 K. */
export const relativeKinetic = (kelvin: number): number => kelvin / 300;
/** Innere Energie in Modelleinheiten: kinetischer Anteil ∝ N · T, potentieller Anteil ∝ N. */
export function innerEnergy(n: number, theta: number) {
  const kinetic = (n * (theta + 273.15)) / 293.15;
  const potential = 0.5 * n;
  return { kinetic, potential, total: kinetic + potential };
}

/** 0,1 kg Eis von −20 °C, Heizleistung 500 W (30 kJ pro Minute). */
export const HEATING = {
  mass: 0.1,
  perMinute: 30,
  cIce: 2.1,
  melt: 334,
  cWater: 4.19,
  vaporise: 2257,
} as const;
export function heatingState(minutes: number) {
  const { mass, perMinute, cIce, melt, cWater, vaporise } = HEATING;
  const e = minutes * perMinute;
  const warmIce = mass * cIce * 20,
    melting = mass * melt,
    warmWater = mass * cWater * 100,
    boiling = mass * vaporise;
  if (e <= warmIce)
    return { phase: "fest" as const, temperature: -20 + e / (mass * cIce), liquid: 0, steam: 0, energy: e };
  if (e <= warmIce + melting)
    return { phase: "schmelzen" as const, temperature: 0, liquid: (e - warmIce) / melting, steam: 0, energy: e };
  if (e <= warmIce + melting + warmWater)
    return {
      phase: "fluessig" as const,
      temperature: (e - warmIce - melting) / (mass * cWater),
      liquid: 1,
      steam: 0,
      energy: e,
    };
  const steam = Math.min(1, (e - warmIce - melting - warmWater) / boiling);
  return { phase: "sieden" as const, temperature: 100, liquid: 1 - steam, steam, energy: e };
}

/** Druck in bar; Start: 20 Teilchen, 2 L, 300 K entsprechen 1 bar. */
export const gasPressure = (n: number, v: number, t: number): number =>
  (n / 20) * (t / 300) * (2 / v);
/** Druck im eingeschlossenen Gas (bar), Start 100 % Volumen und 300 K = 1 bar. */
export const closedPressure = (volumePercent: number, t: number): number =>
  (100 / volumePercent) * (t / 300);

/* ---------- Wärme ---------- */
export const HEAT_CAPACITY = [4.19, 0.9, 0.38];
export const temperatureRise = (e: number, material: number, m: number): number =>
  e / (HEAT_CAPACITY[material] * m);

export function flaskLosses(vacuum: number, mirror: number, lid: number) {
  const conduction = vacuum ? 2.5 : 15;
  const convection = (vacuum ? 0 : 8) + (lid ? 0 : 4);
  const radiation = mirror ? 0.8 : 8;
  const total = conduction + convection + radiation;
  // 1 kg Tee kühlt von 90 °C auf 60 °C ab: 4190 J/K · 30 K.
  const hours = (4190 * 30) / total / 3600;
  return { conduction, convection, radiation, total, hours };
}

export const jarRise = (d: number, co2: number, t: number): number =>
  6 * (40 / d) ** 2 * (1 + 0.2 * co2) * (1 - Math.exp(-t / 6));

/** Einschichtmodell: Oberflächentemperatur in K. */
export const surfaceTemperature = (eps: number, s: number): number =>
  ((s / SIGMA) * (2 / (2 - eps))) ** 0.25;

export const yearlyEnergy = (p: number, h: number): number =>
  (p * h * 365) / 1000;

/* ---------- Klima (NTG) ---------- */
/** Energie pro m² Meeresoberfläche (MJ): 4,19 MJ pro m³ und Kelvin. */
export const oceanEnergy = (d: number, dt: number): number => 4.19 * d * dt;
/** Anstieg der Wassersäule durch Ausdehnung (cm) bei 0,0002 pro Kelvin. */
export const oceanRise = (d: number, dt: number): number => d * 0.0002 * dt * 100;

export const feedbackTotal = (dt0: number, f: number): number => dt0 / (1 - f);
export const feedbackSteps = (dt0: number, f: number, count = 6): number[] =>
  Array.from({ length: count }, (_, n) => dt0 * f ** n);

/** Vorhersage je Hypothese und Prüfmerkmal und ob sie zur Beobachtung passt. */
export const FINGERPRINTS = [
  [
    { prediction: "Die Stratosphäre erwärmt sich ebenfalls.", fits: false },
    { prediction: "Im CO₂-Bereich entweicht nicht weniger Infrarot ins All.", fits: false },
    { prediction: "Die Energie im Ozean steigt.", fits: true },
  ],
  [
    { prediction: "Die Stratosphäre kühlt sich ab.", fits: true },
    { prediction: "Im CO₂-Bereich entweicht weniger Infrarot ins All.", fits: true },
    { prediction: "Die Energie im Ozean steigt.", fits: true },
  ],
  [
    { prediction: "Die Stratosphäre ändert sich dadurch kaum.", fits: false },
    { prediction: "Im CO₂-Bereich ändert sich die Abstrahlung nicht.", fits: false },
    { prediction: "Die Energie im Ozean sinkt.", fits: false },
  ],
] as const;
export const OBSERVATIONS = [
  "Beobachtet: Die Stratosphäre kühlt sich ab, die untere Atmosphäre erwärmt sich.",
  "Beobachtet: Satelliten messen im CO₂-Bereich weniger Abstrahlung ins All.",
  "Beobachtet: Die im Ozean gespeicherte Energie nimmt zu.",
] as const;

export const DELTA_T_HOUSE = 20;
/** Wärmestrom (W) durch 10 m² Mauerwerk (24 cm, λ = 0,6) mit Dämmung (λ = 0,04) bei 20 K. */
export const wallFlux = (dCm: number): number =>
  DELTA_T_HOUSE / (0.24 / (0.6 * 10) + dCm / 100 / (0.04 * 10));
/** 2 m² Fenster mit 1 W pro m² und Kelvin. */
export const windowFlux = (): number => 2 * 1 * DELTA_T_HOUSE;
