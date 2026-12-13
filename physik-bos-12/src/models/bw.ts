import type { Params, Scenarios } from "./shared";
import { G_EARTH, p, pseudoNoise, s } from "./shared";

/* ------------------------------------------------------------------ Stroboskop */

/** Anzahl der Blitze im Stroboskopbild. */
export const STROBO_BILDER = 6;
/** Radius der gekrümmten Bahn im Stroboskopmodell in m. */
export const STROBO_RADIUS = 8;

export interface StrobePunkt {
  t: number;
  x: number;
  y: number;
}

export interface StrobeDaten {
  punkte: StrobePunkt[];
  /** Betrag der Ortsänderung zwischen zwei aufeinanderfolgenden Bildern in m. */
  schritte: number[];
  /** Betrag der Ortsänderung zwischen dem ersten und dem letzten Bild in m. */
  strecke: number;
  /** Betrag der mittleren Geschwindigkeit in m/s. */
  vMittel: number;
  /** Vektor der mittleren Geschwindigkeit in m/s. */
  vx: number;
  vy: number;
  /** Betrag der momentanen Geschwindigkeit an den Zwischenzeiten in m/s. */
  vMomentan: number[];
  /** Bogenlänge der Bahn in m. */
  bogen: number;
  /** Gesamtzeit des Bildes in s. */
  tGesamt: number;
  gekruemmt: boolean;
}

/**
 * Stroboskopbild eines Körpers: n Blitze im Abstand dt. Auf der geraden Bahn
 * bleibt der Betrag der Geschwindigkeit konstant, auf der gekrümmten Bahn
 * ändert sich nur die Richtung. Der Betrag der mittleren Geschwindigkeit ist
 * auf der gekrümmten Bahn kleiner als der Betrag der momentanen Geschwindigkeit.
 */
export function stroboSequence(
  dt: number,
  v: number,
  gekruemmt: boolean,
): StrobeDaten {
  const n = STROBO_BILDER;
  const schritt = Math.max(dt, 1e-6);
  const speed = Math.max(v, 0);
  const punkte: StrobePunkt[] = [];
  for (let i = 0; i < n; i++) {
    const t = i * schritt;
    if (gekruemmt) {
      const theta = (speed * t) / STROBO_RADIUS;
      punkte.push({
        t,
        x: STROBO_RADIUS * Math.sin(theta),
        y: STROBO_RADIUS * (1 - Math.cos(theta)),
      });
    } else {
      punkte.push({ t, x: speed * t, y: 0 });
    }
  }
  const schritte: number[] = [];
  const vMomentan: number[] = [];
  for (let i = 1; i < n; i++) {
    const dx = punkte[i].x - punkte[i - 1].x;
    const dy = punkte[i].y - punkte[i - 1].y;
    const ds = Math.hypot(dx, dy);
    schritte.push(ds);
    vMomentan.push(ds / schritt);
  }
  const tGesamt = (n - 1) * schritt;
  const dx = punkte[n - 1].x - punkte[0].x;
  const dy = punkte[n - 1].y - punkte[0].y;
  const vx = dx / tGesamt;
  const vy = dy / tGesamt;
  return {
    punkte,
    schritte,
    strecke: Math.hypot(dx, dy),
    vMittel: Math.hypot(vx, vy),
    vx,
    vy,
    vMomentan,
    bogen: speed * tGesamt,
    tGesamt,
    gekruemmt,
  };
}

/* ------------------------------------------------------------------ Bewegung */

export interface BewegungsPunkt {
  t: number;
  x: number;
  v: number;
  a: number;
}

/** Koordinatengleichung der gleichförmigen Bewegung. */
export function gleichfoermigPosition(
  x0: number,
  v: number,
  t: number,
): number {
  return x0 + v * t;
}

export function gleichfoermigTabelle(
  x0: number,
  v: number,
  tMax: number,
): BewegungsPunkt[] {
  const rows: BewegungsPunkt[] = [];
  const n = Math.max(1, Math.round(tMax));
  for (let i = 0; i <= n; i++) {
    const t = i;
    rows.push({ t, x: gleichfoermigPosition(x0, v, t), v, a: 0 });
  }
  return rows;
}

/** Koordinatengleichung der konstant beschleunigten Bewegung. */
export function beschleunigtPosition(
  x0: number,
  v0: number,
  a: number,
  t: number,
): number {
  return x0 + v0 * t + 0.5 * a * t * t;
}

/** Geschwindigkeit der konstant beschleunigten Bewegung. */
export function beschleunigtGeschwindigkeit(
  v0: number,
  a: number,
  t: number,
): number {
  return v0 + a * t;
}

export function beschleunigtTabelle(
  x0: number,
  v0: number,
  a: number,
  tMax: number,
): BewegungsPunkt[] {
  const rows: BewegungsPunkt[] = [];
  const n = Math.max(1, Math.round(tMax));
  for (let i = 0; i <= n; i++) {
    const t = i;
    rows.push({
      t,
      x: beschleunigtPosition(x0, v0, a, t),
      v: beschleunigtGeschwindigkeit(v0, a, t),
      a,
    });
  }
  return rows;
}

/* ------------------------------------------------------------------- Diagramme */

/** 0 = Zeit-Ort, 1 = Zeit-Geschwindigkeit, 2 = Zeit-Beschleunigung. */
export type DiagrammArt = 0 | 1 | 2;

export const DIAGRAMM_ARTEN = [
  "Zeit-Ort-Diagramm",
  "Zeit-Geschwindigkeits-Diagramm",
  "Zeit-Beschleunigungs-Diagramm",
] as const;

export function diagrammWert(
  art: DiagrammArt,
  v0: number,
  a: number,
  t: number,
): number {
  if (art === 0) return beschleunigtPosition(0, v0, a, t);
  if (art === 1) return beschleunigtGeschwindigkeit(v0, a, t);
  return a;
}

export function diagrammPunkte(
  art: DiagrammArt,
  v0: number,
  a: number,
  tMax: number,
): { t: number; y: number }[] {
  const rows: { t: number; y: number }[] = [];
  const n = Math.max(1, Math.round(tMax));
  for (let i = 0; i <= n; i++) {
    const t = i;
    rows.push({ t, y: diagrammWert(art, v0, a, t) });
  }
  return rows;
}

/** Steigung des Diagramms: im t-x-Diagramm die Geschwindigkeit, im t-v die Beschleunigung. */
export function diagrammSteigung(
  art: DiagrammArt,
  v0: number,
  a: number,
  t: number,
): number {
  if (art === 0) return beschleunigtGeschwindigkeit(v0, a, t);
  if (art === 1) return a;
  return 0;
}

/** Fläche unter dem Diagramm: im t-v-Diagramm der Weg, im t-a die Geschwindigkeitsänderung. */
export function diagrammFlaeche(
  art: DiagrammArt,
  v0: number,
  a: number,
  tMax: number,
): number {
  if (art === 1) return v0 * tMax + 0.5 * a * tMax * tMax;
  if (art === 2) return a * tMax;
  return 0;
}

/* ---------------------------------------------------------------------- Sprint */

export interface SprintPunkt {
  t: number;
  v: number;
  s: number;
  a: number;
}

/**
 * Zeitpunkt, in dem der Sprinter die 100 m erreicht: Anlaufphase mit
 * konstanter Beschleunigung, danach gleichförmiges Laufen.
 */
export function sprintTime(vMax: number, tAnlauf: number): number {
  const speed = Math.max(vMax, 1e-6);
  const anlauf = Math.max(tAnlauf, 1e-6);
  return anlauf / 2 + 100 / speed;
}

/** Mittlere Geschwindigkeit über die 100 m. */
export function sprintVmittel(vMax: number, tAnlauf: number): number {
  return 100 / sprintTime(vMax, tAnlauf);
}

/** Geschwindigkeit des Sprinters zur Zeit t in m/s. */
export function sprintV(
  t: number,
  vMax: number,
  tAnlauf: number,
  tBrems: number,
): number {
  const speed = Math.max(vMax, 1e-6);
  const anlauf = Math.max(tAnlauf, 1e-6);
  const brems = Math.max(tBrems, 1e-6);
  const t100 = sprintTime(speed, anlauf);
  if (t <= anlauf) return (speed / anlauf) * t;
  if (t <= t100) return speed;
  if (t <= t100 + brems) return speed - (speed / brems) * (t - t100);
  return 0;
}

/** Zurückgelegter Weg des Sprinters zur Zeit t in m. */
export function sprintS(
  t: number,
  vMax: number,
  tAnlauf: number,
  tBrems: number,
): number {
  const speed = Math.max(vMax, 1e-6);
  const anlauf = Math.max(tAnlauf, 1e-6);
  const brems = Math.max(tBrems, 1e-6);
  const t100 = sprintTime(speed, anlauf);
  const s1 = 0.5 * speed * anlauf;
  if (t <= anlauf) return 0.5 * (speed / anlauf) * t * t;
  if (t <= t100) return s1 + speed * (t - anlauf);
  if (t <= t100 + brems) {
    const dt = t - t100;
    return 100 + speed * dt - 0.5 * (speed / brems) * dt * dt;
  }
  return 100 + 0.5 * speed * brems;
}

/**
 * Die Bewegung eines Sprinters: Anlauf mit konstanter Beschleunigung, Lauf
 * mit konstanter Geschwindigkeit, nach dem Zieleinlauf Abbremsen. Die
 * Beschleunigung ist also nicht konstant.
 */
export function sprintPunkte(
  vMax: number,
  tAnlauf: number,
  tBrems: number,
  tEnd: number,
): SprintPunkt[] {
  const speed = Math.max(vMax, 1e-6);
  const anlauf = Math.max(tAnlauf, 1e-6);
  const brems = Math.max(tBrems, 1e-6);
  const t100 = sprintTime(speed, anlauf);
  const aAnlauf = speed / anlauf;
  const aBrems = -speed / brems;
  const s1 = 0.5 * speed * anlauf;
  const rows: SprintPunkt[] = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const t = (tEnd * i) / steps;
    let v = 0;
    let s = 0;
    let a = 0;
    if (t <= anlauf) {
      a = aAnlauf;
      v = aAnlauf * t;
      s = 0.5 * aAnlauf * t * t;
    } else if (t <= t100) {
      a = 0;
      v = speed;
      s = s1 + speed * (t - anlauf);
    } else if (t <= t100 + brems) {
      const dt = t - t100;
      a = aBrems;
      v = speed + aBrems * dt;
      s = 100 + speed * dt + 0.5 * aBrems * dt * dt;
    } else {
      a = 0;
      v = 0;
      s = 100 + 0.5 * speed * brems;
    }
    rows.push({ t, v, s, a });
  }
  return rows;
}

/* ------------------------------------------------------------------ Begegnung */

export interface BegegnungFahrzeug {
  label: string;
  x0: number;
  v: number;
}

export interface BegegnungDaten {
  a: BegegnungFahrzeug;
  b: BegegnungFahrzeug;
  /** Zeitpunkt der Begegnung bzw. des Überholvorgangs in s. */
  zeit: number;
  /** Ort der Begegnung in m. */
  ort: number;
  /** Betrag der Relativgeschwindigkeit in m/s. */
  relativ: number;
  punkte: { t: number; a: number; b: number }[];
}

/**
 * Zwei Fahrzeuge auf einer geraden Straße. Bei der Begegnung fahren sie
 * aufeinander zu, beim Überholvorgang fährt das zweite schneller hinterher.
 * Der Abstand zum Zeitpunkt der Begegnung ist durch die Relativgeschwindigkeit
 * bestimmt: t = Abstand / relative Geschwindigkeit.
 */
export function begegnung(
  situation: number,
  vA: number,
  dv: number,
  abstand: number,
): BegegnungDaten {
  const vA0 = Math.max(vA, 0);
  const vB = Math.max(vA0 + Math.max(dv, 1), 0.001);
  const ab = Math.max(abstand, 1);
  const gegenseitig = situation !== 1;
  const a: BegegnungFahrzeug = { label: "Fahrzeug A", x0: 0, v: vA0 };
  const b: BegegnungFahrzeug = gegenseitig
    ? { label: "Fahrzeug B", x0: ab, v: -vB }
    : { label: "Fahrzeug B", x0: -ab, v: vB };
  const relativ = Math.abs(a.v - b.v);
  const zeit = ab / relativ;
  const ort = a.x0 + a.v * zeit;
  const punkte: { t: number; a: number; b: number }[] = [];
  const tEnd = Math.max(zeit * 1.25, 2);
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = (tEnd * i) / steps;
    punkte.push({ t, a: a.x0 + a.v * t, b: b.x0 + b.v * t });
  }
  return { a, b, zeit, ort, relativ, punkte };
}

/* ----------------------------------------------------------------------- Fall */

/** Proportionaler Luftwiderstand: a = g − k · v mit k in 1/m. */
export const LUFT_K = 0.25;

/** Endgeschwindigkeit bei linearem Luftwiderstand in m/s. */
export const LUFT_VEND = G_EARTH / LUFT_K;

/** Fall ohne Luftwiderstand: Weg und Geschwindigkeit nach der Zeit t. */
export function fallOhneLuft(v0: number, t: number): { s: number; v: number } {
  return { s: v0 * t + 0.5 * G_EARTH * t * t, v: v0 + G_EARTH * t };
}

/** Fall mit linearem Luftwiderstand: Weg und Geschwindigkeit nach der Zeit t. */
export function fallMitLuft(v0: number, t: number): { s: number; v: number } {
  const e = Math.exp(-LUFT_K * t);
  return {
    s: LUFT_VEND * t + ((v0 - LUFT_VEND) * (1 - e)) / LUFT_K,
    v: LUFT_VEND + (v0 - LUFT_VEND) * e,
  };
}

/** Fallzeit bis zur Höhe hoehe, gesucht durch Halbierung des Intervalls. */
export function fallZeit(hoehe: number, v0: number, mitLuft: boolean): number {
  const h = Math.max(hoehe, 0);
  const weg = (t: number) =>
    mitLuft ? fallMitLuft(v0, t).s : fallOhneLuft(v0, t).s;
  if (h <= 0) return 0;
  let hi = 1;
  while (weg(hi) < h && hi < 600) hi *= 2;
  let lo = 0;
  for (let i = 0; i < 90; i++) {
    const mid = 0.5 * (lo + hi);
    if (weg(mid) < h) lo = mid;
    else hi = mid;
  }
  return 0.5 * (lo + hi);
}

export interface FallDaten {
  rows: { t: number; v: number; h: number }[];
  tFall: number;
  vImpact: number;
  /** Vergleichswerte ohne Luftwiderstand. */
  tOhne: number;
  vOhne: number;
  mitLuft: boolean;
}

/** Fallbewegung mit und ohne Luftwiderstand zum Vergleich. */
export function fallDaten(
  hoehe: number,
  mitLuft: boolean,
  v0: number,
): FallDaten {
  const h = Math.max(hoehe, 0);
  const tFall = fallZeit(h, v0, mitLuft);
  const rows: { t: number; v: number; h: number }[] = [];
  const steps = 30;
  for (let i = 0; i <= steps; i++) {
    const t = (tFall * i) / steps;
    const z = mitLuft ? fallMitLuft(v0, t) : fallOhneLuft(v0, t);
    rows.push({ t, v: z.v, h: h - z.s });
  }
  const z = mitLuft ? fallMitLuft(v0, tFall) : fallOhneLuft(v0, tFall);
  const tOhne = fallZeit(h, v0, false);
  return {
    rows,
    tFall,
    vImpact: z.v,
    tOhne,
    vOhne: fallOhneLuft(v0, tOhne).v,
    mitLuft,
  };
}

/* ----------------------------------------------------------------------- Wurf */

/** Fallzeit beim waagrechten Wurf aus der Höhe hoehe in s. */
export function wurfFallzeit(hoehe: number): number {
  return Math.sqrt((2 * Math.max(hoehe, 0)) / G_EARTH);
}

export interface WurfPunkt {
  t: number;
  x: number;
  y: number;
}

/** Bahnkurve des waagrechten Wurfes: Superposition aus horizontaler und vertikaler Bewegung. */
export function wurfPunkte(
  v0: number,
  hoehe: number,
  schritte = 24,
): WurfPunkt[] {
  const tF = wurfFallzeit(hoehe);
  const rows: WurfPunkt[] = [];
  for (let i = 0; i <= schritte; i++) {
    const t = (tF * i) / schritte;
    rows.push({ t, x: v0 * t, y: hoehe - 0.5 * G_EARTH * t * t });
  }
  return rows;
}

/** Reichweite des waagrechten Wurfes in m. */
export function wurfReichweite(v0: number, hoehe: number): number {
  return v0 * wurfFallzeit(hoehe);
}

/** Geschwindigkeitsvektor beim Aufprall: waagrechte und senkrechte Komponente. */
export function wurfEndvektor(
  v0: number,
  hoehe: number,
): { vx: number; vy: number; v: number; winkel: number } {
  const tF = wurfFallzeit(hoehe);
  const vy = G_EARTH * tF;
  return {
    vx: v0,
    vy,
    v: Math.hypot(v0, vy),
    winkel: (Math.atan2(vy, Math.max(v0, 1e-6)) * 180) / Math.PI,
  };
}

/* ----------------------------------------------------------------- Messreihe */

export interface Messwert {
  t: number;
  v: number;
  s: number;
  t2: number;
  s2: number;
}

/**
 * Nachgebildete Messreihe einer gleichmäßig beschleunigten Bewegung aus der
 * Ruhe: v ist proportional zu t, der Weg proportional zu t². Die Streuung
 * bildet den Messfehler nach; ohne Streuung liegen die Werte exakt auf der
 * Geraden.
 */
export function messReihe(
  a: number,
  streuung: number,
  tMax: number,
): Messwert[] {
  const n = 5;
  const ende = Math.max(tMax, 1);
  const ts: number[] = [];
  const vs: number[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (ende * i) / n;
    ts.push(t);
    vs.push(a * t * (1 + (pseudoNoise(i, 11) * streuung) / 100));
  }
  const rows: Messwert[] = [];
  let s = 0;
  for (let i = 0; i <= n; i++) {
    if (i > 0) s += 0.5 * (vs[i] + vs[i - 1]) * (ts[i] - ts[i - 1]);
    rows.push({ t: ts[i], v: vs[i], s, t2: ts[i] * ts[i], s2: s * s });
  }
  return rows;
}

/** Ausgleichsgerade mit Achsenabschnitt. */
export function ausgleichsGerade(punkte: { x: number; y: number }[]): {
  steigung: number;
  abschnitt: number;
} {
  const n = punkte.length;
  if (n === 0) return { steigung: 0, abschnitt: 0 };
  const mx = punkte.reduce((sum, p) => sum + p.x, 0) / n;
  const my = punkte.reduce((sum, p) => sum + p.y, 0) / n;
  let zaehler = 0;
  let nenner = 0;
  for (const p of punkte) {
    zaehler += (p.x - mx) * (p.y - my);
    nenner += (p.x - mx) ** 2;
  }
  const steigung = nenner > 0 ? zaehler / nenner : 0;
  return { steigung, abschnitt: my - steigung * mx };
}

/** Steigung einer Geraden durch den Ursprung: der Proportionalitätsfaktor. */
export function proportionalitaetskonstante(
  punkte: { x: number; y: number }[],
): number {
  let zaehler = 0;
  let nenner = 0;
  for (const p of punkte) {
    zaehler += p.x * p.y;
    nenner += p.x * p.x;
  }
  return nenner > 0 ? zaehler / nenner : 0;
}

/* ------------------------------------------------------------- Slider und Szenen */

export const params: Params = {
  strobo: [
    p("bahn", "Bahn", 0, 1, 1, "", ["gerade Bahn", "gekrümmte Bahn"]),
    p("dt", "Blitzabstand", 0.02, 0.1, 0.01, "s"),
    p("v", "Geschwindigkeit", 1, 20, 1, "m/s"),
  ],
  gleichfoermig: [
    p("x0", "Startort x₀", -40, 40, 5, "m"),
    p("v", "Geschwindigkeit v", -20, 20, 1, "m/s"),
    p("tMax", "Beobachtungsdauer", 2, 20, 1, "s"),
  ],
  beschleunigt: [
    p("x0", "Startort x₀", -40, 40, 5, "m"),
    p("v0", "Anfangsgeschwindigkeit v₀", -20, 20, 1, "m/s"),
    p("a", "Beschleunigung a", -8, 8, 0.5, "m/s²"),
    p("tMax", "Beobachtungsdauer", 2, 20, 1, "s"),
  ],
  diagramm: [
    p("art", "Diagramm", 0, 2, 1, "", [
      "Zeit-Ort",
      "Zeit-Geschwindigkeit",
      "Zeit-Beschleunigung",
    ]),
    p("v0", "Anfangsgeschwindigkeit v₀", -20, 20, 1, "m/s"),
    p("a", "Beschleunigung a", -8, 8, 0.5, "m/s²"),
    p("tMax", "Beobachtungsdauer", 2, 20, 1, "s"),
  ],
  sprint: [
    p("vMax", "Höchstgeschwindigkeit", 6, 12, 0.5, "m/s"),
    p("tAnlauf", "Anlaufzeit", 1, 4, 0.5, "s"),
    p("tBrems", "Abbremszeit", 1, 6, 0.5, "s"),
  ],
  begegnung: [
    p("situation", "Situation", 0, 1, 1, "", ["Begegnung", "Überholvorgang"]),
    p("vA", "Geschwindigkeit von Fahrzeug A", 5, 30, 1, "m/s"),
    p("dv", "Geschwindigkeitsvorteil von B", 1, 20, 1, "m/s"),
    p("abstand", "Anfangsabstand", 50, 300, 10, "m"),
  ],
  fall: [
    p("hoehe", "Fallhöhe", 1, 20, 0.5, "m"),
    p("luft", "Luftwiderstand", 0, 1, 1, "", ["ohne", "mit"]),
    p("v0", "Anfangsgeschwindigkeit", 0, 10, 0.5, "m/s"),
  ],
  wurf: [
    p("v0", "Anfangsgeschwindigkeit", 5, 25, 1, "m/s"),
    p("hoehe", "Absprunghöhe", 1, 15, 0.5, "m"),
  ],
  proportional: [
    p("a", "Beschleunigung", 0.5, 4, 0.5, "m/s²"),
    p("streuung", "Streuung der Messwerte", 0, 10, 1, "%"),
    p("tMax", "Messdauer", 4, 12, 1, "s"),
  ],
};

export const scenarios: Scenarios = {
  strobo: [
    s("base", "Gerade Bahn, ruhige Bewegung", {
      bahn: 0,
      dt: 0.08,
      v: 6,
    }),
    s("fein", "Gleiche Bahn, feinerer Blitzabstand", {
      bahn: 0,
      dt: 0.04,
      v: 6,
    }),
    s("krumm", "Gekrümmte Bahn", { bahn: 1, dt: 0.06, v: 10 }),
  ],
  gleichfoermig: [
    s("base", "Start am Ursprung", { x0: 0, v: 8, tMax: 10 }),
    s("startweg", "Start vor dem Ursprung", { x0: -30, v: 12, tMax: 8 }),
    s("zurueck", "Fahrt in negativer Richtung", { x0: 20, v: -10, tMax: 12 }),
  ],
  beschleunigt: [
    s("base", "Anlauf aus der Ruhe", { x0: 0, v0: 0, a: 2, tMax: 10 }),
    s("start", "Start mit Geschwindigkeit", {
      x0: -40,
      v0: 12,
      a: 1.5,
      tMax: 12,
    }),
    s("bremsen", "Bremsvorgang", { x0: 40, v0: 20, a: -3, tMax: 8 }),
  ],
  diagramm: [
    s("base", "Zeit-Ort-Diagramm", { art: 0, v0: 6, a: 2, tMax: 10 }),
    s("tempo", "Zeit-Geschwindigkeits-Diagramm", {
      art: 1,
      v0: 10,
      a: -2,
      tMax: 12,
    }),
    s("brems", "Zeit-Beschleunigungs-Diagramm", {
      art: 2,
      v0: 15,
      a: -4,
      tMax: 8,
    }),
  ],
  sprint: [
    s("base", "Sprint mit gleichmäßigem Anlauf", {
      vMax: 10,
      tAnlauf: 2,
      tBrems: 3,
    }),
    s("steiler", "Sprint mit steilem Anlauf", {
      vMax: 12,
      tAnlauf: 4,
      tBrems: 2,
    }),
    s("gemach", "Sprint mit langsamem Anlauf", {
      vMax: 8,
      tAnlauf: 1,
      tBrems: 5,
    }),
  ],
  begegnung: [
    s("base", "Begegnung auf der Landstraße", {
      situation: 0,
      vA: 15,
      dv: 5,
      abstand: 200,
    }),
    s("eng", "Begegnung mit großem Tempo", {
      situation: 0,
      vA: 25,
      dv: 10,
      abstand: 100,
    }),
    s("ueberholen", "Überholvorgang", {
      situation: 1,
      vA: 20,
      dv: 10,
      abstand: 150,
    }),
  ],
  fall: [
    s("base", "Fall ohne Luftwiderstand", { hoehe: 10, luft: 0, v0: 0 }),
    s("mitLuft", "Fall mit Luftwiderstand", { hoehe: 20, luft: 1, v0: 0 }),
    s("geworfen", "Fall mit Anfangsgeschwindigkeit", {
      hoehe: 5,
      luft: 0,
      v0: 4,
    }),
  ],
  wurf: [
    s("base", "Wurf aus mittlerer Höhe", { v0: 12, hoehe: 5 }),
    s("weit", "Weiter Wurf aus großer Höhe", { v0: 20, hoehe: 10 }),
    s("tief", "Wurf aus niedriger Höhe", { v0: 8, hoehe: 2 }),
  ],
  proportional: [
    s("base", "Messreihe ohne Streuung", { a: 2, streuung: 0, tMax: 10 }),
    s("streuung", "Messreihe mit Streuung", { a: 2, streuung: 8, tMax: 10 }),
    s("schnell", "Messreihe mit größerer Beschleunigung", {
      a: 3.5,
      streuung: 4,
      tMax: 8,
    }),
  ],
};
