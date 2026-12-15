import { G_EARTH, p, s, type Params, type Scenarios } from "./shared";

/**
 * Modelle der Etappe "Dynamik" (Newton'sche Gesetze, Reibung, geneigte
 * Ebene, Stöße). Jede physikalische Größe ist eine reine Funktion; die
 * Zeichnung in src/ui/dy.ts und die Aufgaben in src/exercises/dy.ts benutzen
 * dieselben Funktionen, damit Zeichnung, Text und Aufgabe nicht
 * auseinanderlaufen.
 */

/** Kabinenmasse des Aufzugs, wenn der Lernende sie nicht verändert (kg). */
export const AUFZUG_KABINE = 600;
/** Dauer des Stoßes im Modell (s). */
export const STOSS_DAUER = 0.05;
/** Bogenmaß zu Grad. */
const rad = (grad: number): number => (grad * Math.PI) / 180;

/** Die drei Fälle des eindimensionalen Stoßes im Modell. */
export const STOSS_ARTEN = [
  "Gemeinsame Bewegung",
  "Erster Körper bleibt stehen",
  "Zweiter Körper bleibt stehen",
] as const;

export interface AufzugZustand {
  /** Gewichtskraft der Person (N). */
  fG: number;
  /** Bodenkraft auf die Person (N). */
  fN: number;
  /** Masse aus Kabine und Personen (kg). */
  masse: number;
  /** Gewichtskraft der ganzen Last (N). */
  fLast: number;
  /** Seilkraft der Kabine (N). */
  fSeil: number;
  /** Wägewert, den die Waage anzeigt (kg). */
  anzeige: number;
}

/**
 * Personenaufzug: Gewichtskraft und Bodenkraft auf eine Person, Seilkraft
 * für die ganze Last. Der Wägewert ist die Bodenkraft geteilt durch g.
 */
export function aufzugZustand(
  m: number,
  n: number,
  kabine: number,
  a: number,
): AufzugZustand {
  const masse = kabine + n * m;
  return {
    fG: m * G_EARTH,
    fN: m * (G_EARTH + a),
    masse,
    fLast: masse * G_EARTH,
    fSeil: masse * (G_EARTH + a),
    anzeige: (m * (G_EARTH + a)) / G_EARTH,
  };
}

export interface KraefteplanZustand {
  /** Gewichtskraft (N). */
  fG: number;
  /** Normalkraft der Unterlage (N). */
  fN: number;
  /** Waagerechte Komponente der Zugkraft (N). */
  fX: number;
  /** Resultierende Kraft in Fahrtrichtung (N). */
  fRes: number;
  /** Beschleunigung (m/s²). */
  a: number;
  /** Zugwinkel (Grad). */
  winkel: number;
}

/**
 * Kräfteplan eines Kistenwagens, der mit einer Seilkraft unter dem Winkel
 * alpha gezogen wird: Gewichtskraft, Normalkraft, waagerechte Komponente
 * der Zugkraft und die daraus folgende Beschleunigung.
 */
export function kraefteplanZustand(
  m: number,
  fZ: number,
  alpha: number,
): KraefteplanZustand {
  const winkel = rad(alpha);
  const fG = m * G_EARTH;
  const fN = fG - fZ * Math.sin(winkel);
  const fX = fZ * Math.cos(winkel);
  return { fG, fN, fX, fRes: fX, a: fX / m, winkel: alpha };
}

export interface ReibungZustand {
  /** Gewichtskraft (N). */
  fG: number;
  /** Normalkraft (N). */
  fN: number;
  /** Reibungsgrenze μ · F_N (N). */
  fRmax: number;
  /** Wirkende Reibungskraft (N). */
  fR: number;
  /** Resultierende Kraft (N). */
  fRes: number;
  /** Beschleunigung (m/s²). */
  a: number;
  /** true, wenn der Körper rutscht. */
  gleitet: boolean;
}

/**
 * Reibung auf einer waagerechten Unterlage: unterhalb der Reibungsgrenze
 * hält die Haftreibung den Körper fest, oberhalb gleitet er mit der
 * Gleitreibungskraft μ · F_N.
 */
export function reibungZustand(
  m: number,
  mu: number,
  fZ: number,
): ReibungZustand {
  const fG = m * G_EARTH;
  const fN = fG;
  const fRmax = mu * fN;
  const gleitet = fZ > fRmax;
  const fR = gleitet ? fRmax : fZ;
  const fRes = gleitet ? fZ - fR : 0;
  return { fG, fN, fRmax, fR, fRes, a: gleitet ? fRes / m : 0, gleitet };
}

export interface EbeneZustand {
  /** Gewichtskraft (N). */
  fG: number;
  /** Normalkraft (N). */
  fN: number;
  /** Hangabtriebskraft (N). */
  fPar: number;
  /** Reibungsgrenze μ · F_N (N). */
  fRmax: number;
  /**
   * Reibungskraft ohne Antrieb (N): beim Rollen ist sie μ · F_N, im Ruhefall
   * nur so groß wie die Hangabtriebskraft, die sie ausgleicht.
   */
  fR: number;
  /** Beschleunigung bergab ohne eigenen Antrieb (m/s²); null, wenn der Wagen ruht. */
  aAb: number;
  /** Motorkraft, die für die Bergauffahrt mindestens nötig ist (N). */
  fAntMin: number;
  /** Beschleunigung bergauf mit der eingestellten Motorkraft (m/s²); null, wenn der Wagen ruht. */
  aAuf: number;
}

/**
 * Bewegung auf der geneigten Ebene: Hangabtriebskraft, Normalkraft,
 * Reibungskraft, die Beschleunigung bergab ohne Antrieb und die Motorkraft,
 * die für die Bergauffahrt mindestens nötig ist.
 */
export function ebeneZustand(
  m: number,
  alpha: number,
  mu: number,
  fAnt: number,
): EbeneZustand {
  const winkel = rad(alpha);
  const fG = m * G_EARTH;
  const fN = fG * Math.cos(winkel);
  const fPar = fG * Math.sin(winkel);
  const fRmax = mu * fN;
  // Ohne Antrieb rollt der Wagen nur bergab, wenn die Hangabtriebskraft die
  // Reibungsgrenze übersteigt; sonst hält ihn die Haftreibung, und er ruht.
  const rollt = fPar > fRmax;
  const aAb = rollt ? (fPar - fRmax) / m : 0;
  // Mit Antrieb ist die Antriebstendenz bergauf fAnt − fPar. Liegt sie
  // innerhalb der Reibungsgrenze, bleibt der Wagen stehen.
  const t = fAnt - fPar;
  const aAuf = Math.abs(t) > fRmax ? (t - Math.sign(t) * fRmax) / m : 0;
  return {
    fG,
    fN,
    fPar,
    fRmax,
    fR: rollt ? fRmax : fPar,
    aAb,
    fAntMin: fPar + fRmax,
    aAuf,
  };
}

export interface StossZustand {
  /** Impuls von Körper 1 vorher (kg·m/s). */
  p1: number;
  /** Impuls von Körper 2 vorher (kg·m/s). */
  p2: number;
  /** Gesamtimpuls vorher und nachher (kg·m/s). */
  pGes: number;
  /** Geschwindigkeit von Körper 1 nach dem Stoß (m/s). */
  v1: number;
  /** Geschwindigkeit von Körper 2 nach dem Stoß (m/s). */
  v2: number;
  /** Impulsänderung von Körper 1 (kg·m/s). */
  dp1: number;
  /** Impulsänderung von Körper 2 (kg·m/s). */
  dp2: number;
  /** Betrag der mittleren Stoßkraft (N). */
  fMittel: number;
  /** Mittlere Beschleunigung von Körper 1 (m/s²). */
  a1: number;
  /** Mittlere Beschleunigung von Körper 2 (m/s²). */
  a2: number;
  /** Kinetische Energie vor dem Stoß (J). */
  eVor: number;
  /** Kinetische Energie nach dem Stoß (J). */
  eNach: number;
  /**
   * Der Fall ist mit diesen Werten möglich: Die kinetische Energie nimmt bei
   * einem Stoß nie zu. Die Impulserhaltung allein legt die Geschwindigkeiten
   * nicht fest, wenn ein Körper stehen bleiben soll.
   */
  moeglich: boolean;
}

/**
 * Eindimensionaler Stoß. Aus dem Impulserhaltungssatz folgt, was nach dem
 * Stoß gilt: art 0 beide Körper bewegen sich gemeinsam, art 1 der erste
 * Körper bleibt stehen, art 2 der zweite Körper bleibt stehen. Die
 * Impulsänderungen sind dabei stets gleich groß und entgegengesetzt. Die
 * Fälle 1 und 2 sind nur möglich, wenn die kinetische Energie dabei nicht
 * zunimmt; sonst meldet das Modell moeglich: false.
 */
export function stossZustand(
  m1: number,
  v1: number,
  m2: number,
  v2: number,
  art: number,
): StossZustand {
  const p1 = m1 * v1;
  const p2 = m2 * v2;
  const pGes = p1 + p2;
  let v1n = 0;
  let v2n = 0;
  if (art === 0) {
    v1n = pGes / (m1 + m2);
    v2n = v1n;
  } else if (art === 1) {
    v1n = 0;
    v2n = pGes / m2;
  } else {
    v1n = pGes / m1;
    v2n = 0;
  }
  const dp1 = m1 * (v1n - v1);
  const dp2 = m2 * (v2n - v2);
  const fMittel = Math.abs(dp1) / STOSS_DAUER;
  const eVor = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const eNach = 0.5 * m1 * v1n * v1n + 0.5 * m2 * v2n * v2n;
  return {
    p1,
    p2,
    pGes,
    v1: v1n,
    v2: v2n,
    dp1,
    dp2,
    fMittel,
    a1: fMittel / m1,
    a2: fMittel / m2,
    eVor,
    eNach,
    moeglich: eNach <= eVor + 1e-9 * Math.max(1, eVor),
  };
}

export interface Stoss2dZustand {
  /** Impuls von Körper 1 vorher (kg·m/s). */
  p1: number;
  /** Waagerechte Komponente von p1 (kg·m/s). */
  p1x: number;
  /** Senkrechte Komponente von p1 (kg·m/s). */
  p1y: number;
  /** Waagerechte Komponente von p1 nach dem Stoß (kg·m/s). */
  p1nx: number;
  /** Senkrechte Komponente von p1 nach dem Stoß (kg·m/s). */
  p1ny: number;
  /** Betrag des Impulses, den Körper 2 aufnimmt (kg·m/s). */
  j: number;
  /** Impuls von Körper 2 nach dem Stoß (kg·m/s). */
  p2n: number;
  /** Geschwindigkeit von Körper 1 nach dem Stoß (m/s). */
  v1n: number;
  /** Winkel der Geschwindigkeit von Körper 1 nach dem Stoß (Grad). */
  winkel: number;
  /** Geschwindigkeit von Körper 2 nach dem Stoß (m/s). */
  v2n: number;
  /** Betrag der mittleren Stoßkraft (N). */
  fMittel: number;
  /** Mittlere Beschleunigung von Körper 1 (m/s²). */
  a1: number;
}

/**
 * Zweidimensionaler Stoß: Körper 2 ruht, Körper 1 trifft unter dem Winkel
 * alpha. Zusätzlich zum Impulserhaltungssatz wird angenommen, dass der Stoß
 * elastisch ist und ohne Reibung verläuft; dann liegt der Impuls, den
 * Körper 2 aufnimmt, auf der Verbindungslinie. Aus dem Impulsdreieck folgt
 * die neue Richtung von Körper 1.
 */
export function stoss2dZustand(
  m1: number,
  v1: number,
  alpha: number,
  m2: number,
): Stoss2dZustand {
  const winkel = rad(alpha);
  const p1 = m1 * v1;
  const p1x = p1 * Math.cos(winkel);
  const p1y = p1 * Math.sin(winkel);
  const j = (2 * m1 * m2 * v1 * Math.cos(winkel)) / (m1 + m2);
  const p1nx = p1x - j;
  const p1ny = p1y;
  const v1n = Math.hypot(p1nx, p1ny) / m1;
  const fMittel = Math.abs(j) / STOSS_DAUER;
  return {
    p1,
    p1x,
    p1y,
    p1nx,
    p1ny,
    j,
    p2n: j,
    v1n,
    winkel: (Math.atan2(p1ny, p1nx) * 180) / Math.PI,
    v2n: j / m2,
    fMittel,
    a1: fMittel / m1,
  };
}

export interface KnautschZustand {
  /** Masse des Körpers (kg). */
  m: number;
  /** Geschwindigkeit in m/s. */
  v: number;
  /** Betrag der mittleren Beschleunigung (m/s²). */
  a: number;
  /** Bremskraft (N). */
  f: number;
  /** Einwirkzeit (s). */
  t: number;
  /** Betrag des Impulses (kg·m/s). */
  dp: number;
}

/**
 * Aufprall auf ein festes Hindernis: Die Geschwindigkeit wird über den Weg s
 * auf null abgebremst. Daraus folgen die mittlere Beschleunigung, die
 * Bremskraft und die Einwirkzeit.
 */
export function knautschZustand(
  m: number,
  vKmh: number,
  s: number,
): KnautschZustand {
  const v = vKmh / 3.6;
  const a = (v * v) / (2 * s);
  return { m, v, a, f: m * a, t: (2 * s) / v, dp: m * v };
}

export const params: Params = {
  aufzug: [
    p("m", "Masse einer Person", 40, 120, 5, "kg"),
    p("n", "Personen im Aufzug", 1, 6, 1, ""),
    p("M", "Masse der Kabine", 400, 1200, 50, "kg"),
    p("a", "Beschleunigung", -2, 2, 0.1, "m/s²"),
  ],
  kraefteplan: [
    p("m", "Masse der Kiste", 60, 200, 10, "kg"),
    p("fZ", "Zugkraft am Seil", 50, 600, 10, "N"),
    p("alpha", "Zugwinkel", 0, 60, 5, "°"),
  ],
  reibung: [
    p("m", "Masse der Kiste", 20, 200, 10, "kg"),
    p("mu", "Reibungsbeiwert", 0.05, 0.6, 0.05, ""),
    p("fZ", "Zugkraft", 0, 1500, 50, "N"),
  ],
  ebene: [
    p("m", "Masse des Wagens", 200, 2000, 100, "kg"),
    p("theta", "Neigungswinkel", 0, 40, 5, "°"),
    p("mu", "Reibungsbeiwert", 0, 0.4, 0.05, ""),
    p("fAnt", "Motorkraft", 0, 8000, 500, "N"),
  ],
  stoss: [
    p("m1", "Masse Körper 1", 0.1, 5, 0.1, "kg"),
    p("v1", "Geschwindigkeit Körper 1", -15, 15, 1, "m/s"),
    p("m2", "Masse Körper 2", 0.1, 5, 0.1, "kg"),
    p("v2", "Geschwindigkeit Körper 2", -15, 15, 1, "m/s"),
    p("art", "Fall des Stoßes", 0, 2, 1, "", [...STOSS_ARTEN]),
  ],
  stoss2d: [
    p("m1", "Masse Körper 1", 0.1, 3, 0.1, "kg"),
    p("v1", "Geschwindigkeit Körper 1", 2, 20, 1, "m/s"),
    p("alpha", "Anflugwinkel", 5, 80, 5, "°"),
    p("m2", "Masse Körper 2", 0.1, 3, 0.1, "kg"),
  ],
  knautsch: [
    p("m", "Masse des Körpers", 50, 2000, 10, "kg"),
    p("v", "Aufprallgeschwindigkeit", 10, 70, 5, "km/h"),
    p("s", "Weg des Aufpralls", 0.05, 1.5, 0.05, "m"),
  ],
};

export const scenarios: Scenarios = {
  aufzug: [
    s("gleichmaessig", "Gleichmäßige Fahrt", { m: 70, n: 3, M: 600, a: 0 }),
    s("start-oben", "Start nach oben", { m: 70, n: 3, M: 600, a: 0.8 }),
    s("absenkung", "Absenkung nach unten", { m: 70, n: 1, M: 600, a: -1.2 }),
  ],
  kraefteplan: [
    s("waagerecht", "Waagerechter Zug", { m: 80, fZ: 200, alpha: 0 }),
    s("schraeg", "Zug unter 30°", { m: 80, fZ: 300, alpha: 30 }),
    s("schwer", "Schwere Kiste", { m: 150, fZ: 300, alpha: 0 }),
  ],
  reibung: [
    s("ruht", "Kiste bleibt stehen", { m: 200, mu: 0.3, fZ: 300 }),
    s("rutscht", "Kiste rutscht", { m: 200, mu: 0.3, fZ: 800 }),
    s("glatt", "Glatter Boden", { m: 200, mu: 0.05, fZ: 300 }),
  ],
  ebene: [
    s("ebene", "Ebene Straße", { m: 1200, theta: 0, mu: 0.1, fAnt: 0 }),
    s("bergab", "Steigung bergab", { m: 1200, theta: 15, mu: 0.1, fAnt: 0 }),
    s("bergauf", "Steigung bergauf mit Motor", {
      m: 1200,
      theta: 15,
      mu: 0.1,
      fAnt: 5000,
    }),
  ],
  stoss: [
    s("gemeinsam", "Gemeinsame Bewegung", {
      m1: 0.5,
      v1: 6,
      m2: 1.5,
      v2: 0,
      art: 0,
    }),
    s("erster-steht", "Erster Körper bleibt stehen", {
      m1: 0.5,
      v1: 6,
      m2: 1.5,
      v2: 0,
      art: 1,
    }),
    s("gegenlauf", "Körper laufen gegeneinander", {
      m1: 0.5,
      v1: -4,
      m2: 1.5,
      v2: 2,
      art: 0,
    }),
  ],
  stoss2d: [
    s("gleiche-massen", "Gleiche Massen", {
      m1: 0.5,
      v1: 8,
      alpha: 30,
      m2: 0.5,
    }),
    s("schwerer", "Schwerer Ball trifft leichten", {
      m1: 1,
      v1: 10,
      alpha: 45,
      m2: 0.3,
    }),
    s("leichter", "Leichter Ball trifft schweren", {
      m1: 0.3,
      v1: 10,
      alpha: 45,
      m2: 1.2,
    }),
  ],
  knautsch: [
    s("ohne-knautschzone", "Ohne Knautschzone", { m: 1500, v: 50, s: 0.05 }),
    s("mit-knautschzone", "Mit Knautschzone", { m: 1500, v: 50, s: 0.5 }),
    s("helm", "Sturzhelm, seitlicher Stoß", { m: 70, v: 15, s: 0.1 }),
  ],
};
