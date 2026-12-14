import { G_EARTH, p, type Params, s, type Scenarios } from "./shared";

/** Slider parameters and comparison situations of the models of this Etappe. */
export const params: Params = {
  energieformen: [
    p("m", "Masse des Körpers", 0.5, 5, 0.5, "kg"),
    p("v", "Geschwindigkeit", 0, 20, 0.5, "m/s"),
    p("h", "Höhe über dem Boden", 0, 10, 0.5, "m"),
    p("D", "Federhärte", 10, 200, 10, "N/m"),
    p("x", "Auslenkung der Feder", 0, 1, 0.05, "m"),
  ],
  arbeit: [
    p("F", "Kraft", 0, 2000, 50, "N"),
    p("s", "Weg", 0, 50, 1, "m"),
    p("phi", "Winkel zwischen Kraft und Weg", 0, 180, 15, "°"),
  ],
  xf: [
    p("D", "Federhärte", 10, 200, 10, "N/m"),
    p("x", "Auslenkung der Feder", 0.05, 1, 0.05, "m"),
    p("m", "Fahrzeugmasse", 500, 2500, 100, "kg"),
    p("a", "Beschleunigung", 0.5, 3, 0.5, "m/s²"),
    p("k", "Luftwiderstandskoeffizient", 0, 3, 0.1, "N·s²/m²"),
  ],
  energiebilanz: [
    p("m", "Masse des Körpers", 2, 20, 2, "kg"),
    p("v0", "Anfangsgeschwindigkeit", 0, 10, 1, "m/s"),
    p("h", "Höhe des Startpunkts", 0, 10, 0.5, "m"),
    p("mu", "Reibungskoeffizient", 0, 0.6, 0.05, ""),
    p("s", "Weg auf der waagerechten Bahn", 0, 50, 5, "m"),
  ],
  looping: [
    p("m1", "Masse Fahrzeug 1", 500, 2500, 100, "kg"),
    p("v1", "Geschwindigkeit Fahrzeug 1", 0, 40, 1, "m/s"),
    p("m2", "Masse Fahrzeug 2", 500, 2500, 100, "kg"),
    p("v2", "Geschwindigkeit Fahrzeug 2", 0, 40, 1, "m/s"),
    p("r", "Radius des Loopings", 2, 10, 0.5, "m"),
  ],
  leistung: [
    p("w", "Arbeit je Gerät", 20, 500, 10, "kJ"),
    p("t", "Dauer", 10, 600, 10, "s"),
    p("n", "Anzahl Geräte", 1, 10, 1, ""),
  ],
  wirkungsgrad: [
    p("e", "Zugeführte Energie", 100, 5000, 100, "kJ"),
    p("eta1", "Wirkungsgrad Stufe 1", 10, 95, 5, "%"),
    p("eta2", "Wirkungsgrad Stufe 2", 10, 95, 5, "%"),
  ],
};

/** Vergleichssituationen: jede Modeldart hat mindestens zwei mit verschiedenen Werten. */
export const scenarios: Scenarios = {
  energieformen: [
    s("tal", "Kugel rollt ins Tal", { m: 2, v: 4, h: 3, D: 60, x: 0.2 }),
    s("fall", "Ball fällt aus 6 m Höhe", { m: 0.5, v: 0, h: 6, D: 60, x: 0 }),
    s("feder", "Feder ist gespannt", { m: 2, v: 0, h: 0, D: 120, x: 0.4 }),
  ],
  arbeit: [
    s("parallel", "Kraft parallel zum Weg", { F: 500, s: 20, phi: 0 }),
    s("schraeg", "Kraft schräg zum Weg", { F: 500, s: 20, phi: 60 }),
    s("bremsen", "Kraft gegen den Weg", { F: 800, s: 10, phi: 180 }),
  ],
  xf: [
    s("weich", "Weiche Feder, kleine Auslenkung", {
      D: 40,
      x: 0.3,
      m: 1200,
      a: 1.5,
      k: 1.5,
    }),
    s("steif", "Steife Feder, große Auslenkung", {
      D: 160,
      x: 0.6,
      m: 1200,
      a: 1.5,
      k: 1.5,
    }),
    s("auto", "Fahrzeug mit Luftwiderstand", {
      D: 60,
      x: 0.2,
      m: 1500,
      a: 1.5,
      k: 1.2,
    }),
  ],
  energiebilanz: [
    s("glatt", "Glatte Bahn ohne Reibung", {
      m: 10,
      v0: 0,
      h: 5,
      mu: 0,
      s: 20,
    }),
    s("reibung", "Reibung auf der waagerechten Bahn", {
      m: 10,
      v0: 0,
      h: 5,
      mu: 0.2,
      s: 20,
    }),
    s("stopp", "Reibung zu groß: der Körper bleibt stehen", {
      m: 10,
      v0: 0,
      h: 2,
      mu: 0.4,
      s: 20,
    }),
  ],
  looping: [
    s("zulangsam", "Looping: zu langsam", {
      m1: 1200,
      v1: 12,
      m2: 1200,
      v2: 0,
      r: 6,
    }),
    s("schnell", "Looping: ausreichend schnell", {
      m1: 1200,
      v1: 22,
      m2: 1200,
      v2: 0,
      r: 6,
    }),
    s("anhänger", "Zentraler Zusammenstoß mit Anhänger", {
      m1: 1200,
      v1: 20,
      m2: 800,
      v2: 0,
      r: 6,
    }),
  ],
  leistung: [
    s("melkanlage", "Melkanlage: 120 kJ in 60 s", { w: 120, t: 60, n: 2 }),
    s("presse", "Ballenpresse: 240 kJ in 120 s", { w: 240, t: 120, n: 1 }),
    s("maehdrescher", "Mähdrescher: 450 kJ in 300 s", { w: 450, t: 300, n: 1 }),
  ],
  wirkungsgrad: [
    s("pumpe", "Wasserpumpe: 80 % und 90 %", { e: 2000, eta1: 80, eta2: 90 }),
    s("traktor", "Traktor mit Generator: 35 % und 80 %", {
      e: 5000,
      eta1: 35,
      eta2: 80,
    }),
    s("direkt", "Motor direkt: 90 % und 95 %", { e: 2000, eta1: 90, eta2: 95 }),
  ],
};

/** Wegstrecke, die das Fahrzeug im Modell xf zurücklegt (fest, damit die Figur lesbar bleibt). */
export const XF_WEG = 100;

/** Größtwerte der Slider: sie legen den Maßstab der Energiebalken in den Figuren fest. */
export const E_MAX = 0.5 * 5 * 20 ** 2 + 5 * G_EARTH * 10 + 0.5 * 200 * 1;
export const BILANZ_MAX = 0.5 * 20 * 10 ** 2 + 20 * G_EARTH * 10;
export const STOSS_MAX = 0.5 * 2500 * 40 ** 2 + 0.5 * 2500 * 40 ** 2;
export const LEISTUNG_MAX = (500 * 1000) / 10;

/**
 * Die drei mechanischen Energieformen eines Körpers.
 * E_kin = ½ · m · v², E_pot = m · g · h, E_spann = ½ · D · x².
 */
export function energieformen(
  m: number,
  v: number,
  h: number,
  D: number,
  x: number,
) {
  const eKin = 0.5 * m * v * v,
    ePot = m * G_EARTH * h,
    eSpann = 0.5 * D * x * x;
  return { eKin, ePot, eSpann, eGesamt: eKin + ePot + eSpann };
}

/**
 * Arbeit bei konstanter Kraft als Skalarprodukt: W = F · s · cos φ.
 * φ ist der Winkel zwischen Kraft- und Wegvektor in Grad.
 */
export function arbeit(F: number, s: number, phi: number) {
  const rad = (phi * Math.PI) / 180,
    komponente = F * Math.cos(rad);
  return { w: komponente * s, komponente, phi };
}

/**
 * Arbeit als Fläche im Weg-Kraft-Diagramm.
 * Feder: F(x) = D · x, damit Dreiecksfläche W = ½ · D · x².
 * Fahrzeug: konstante Nettobeschleunigung a aus dem Stand, damit v² = 2 · a · s
 * und die Antriebskraft linear wächst: F_A(x) = m · a + 2 · k · a · x.
 * Die Antriebskraft bildet deshalb eine Trapezfläche.
 */
export function xf(D: number, x: number, m: number, a: number, k: number) {
  const s = XF_WEG,
    fFederEnd = D * x,
    wFeder = 0.5 * D * x * x,
    fAntrieb0 = m * a,
    fLuftEnd = k * 2 * a * s,
    fAntriebEnd = fAntrieb0 + fLuftEnd,
    wAntrieb = ((fAntrieb0 + fAntriebEnd) / 2) * s,
    eKin = m * a * s;
  return {
    s,
    fFederEnd,
    wFeder,
    fAntrieb0,
    fAntriebEnd,
    wAntrieb,
    eKin,
    wReib: wAntrieb - eKin,
  };
}

/**
 * Energiebilanz: ein Körper startet mit der Energie E_kin,0 + E_pot und gleitet
 * über eine waagerechte Bahn. Die Reibungsarbeit ist der Abfluss.
 * Reicht die Energie nicht, bleibt der Körper stehen.
 */
export function energiebilanz(
  m: number,
  v0: number,
  h: number,
  mu: number,
  s: number,
) {
  const eKin0 = 0.5 * m * v0 * v0,
    ePot = m * G_EARTH * h,
    eStart = eKin0 + ePot,
    wReib = mu * m * G_EARTH * s,
    rest = eStart - wReib,
    bleibtStehen = rest <= 0,
    eEnde = Math.max(0, rest),
    vEnde = bleibtStehen ? 0 : Math.sqrt((2 * eEnde) / m);
  return {
    eKin0,
    ePot,
    eStart,
    wReib,
    eEnde,
    vEnde,
    bleibtStehen,
    eVerlust: eStart - eEnde,
  };
}

/**
 * Loopingfahrt und zentraler Zusammenstoß.
 * Looping: aus der Energieerhaltung folgt v_top² = v_unten² − 4 · g · r;
 * die Schiene wird nur verlassen, wenn v_top² < g · r. Kleinste Einfahrgeschwindigkeit
 * ist v_min = √(5 · g · r).
 * Zusammenstoß: Impulserhaltung liefert die gemeinsame Geschwindigkeit;
 * die Differenz der kinetischen Energien ist die Verformungsarbeit.
 */
export function looping(
  m1: number,
  v1: number,
  m2: number,
  v2: number,
  r: number,
) {
  const vTop2 = v1 * v1 - 4 * G_EARTH * r,
    erreichtOben = vTop2 > 0,
    vTop = erreichtOben ? Math.sqrt(vTop2) : 0,
    haeltKontakt = erreichtOben && vTop2 >= G_EARTH * r,
    fNorm = erreichtOben ? m1 * (vTop2 / r - G_EARTH) : 0,
    vMin = Math.sqrt(5 * G_EARTH * r),
    pVor = m1 * v1 + m2 * v2,
    vNach = pVor / (m1 + m2),
    eVor = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2,
    eNach = 0.5 * (m1 + m2) * vNach * vNach;
  return {
    vTop,
    erreichtOben,
    haeltKontakt,
    fNorm,
    vMin,
    vNach,
    eVor,
    eNach,
    verlust: eVor - eNach,
  };
}

/**
 * Leistung als Arbeit pro Zeit: P = W / t.
 * w in kJ, t in s, n Anzahl gleicher Geräte. 1 kWh sind 3600 kJ.
 */
export function leistung(w: number, t: number, n: number) {
  const p = (w * 1000) / t;
  return {
    p,
    pKW: p / 1000,
    eKwh: w / 3600,
    pGesamt: p * n,
    eGesamtKwh: (w / 3600) * n,
  };
}

/**
 * Wirkungsgrad einer Kette aus zwei Stufen: η_ges = η1 · η2.
 * e in kJ, eta1 und eta2 in Prozent.
 */
export function wirkungsgrad(e: number, eta1: number, eta2: number) {
  const nachStufe1 = e * (eta1 / 100),
    eNutz = nachStufe1 * (eta2 / 100);
  return {
    etaGesamt: (eta1 / 100) * (eta2 / 100),
    eNutz,
    eVerlust1: e - nachStufe1,
    eVerlust2: nachStufe1 - eNutz,
    eVerlust: e - eNutz,
  };
}
