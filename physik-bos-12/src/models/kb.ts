import type { Params, Scenarios } from "./shared";
import { G_EARTH, p, pseudoNoise, s } from "./shared";

/** Slider parameters and comparison situations of the models of this Etappe. */
export const params: Params = {
  circular: [
    p("r", "Bahnradius", 0.5, 10, 0.5, "m"),
    p("T", "Umlaufdauer", 0.5, 12, 0.5, "s"),
    p("phi", "Drehwinkel φ", 0, 330, 30, "°"),
  ],
  centripetal: [
    p("m", "Masse", 0.1, 2, 0.1, "kg"),
    p("v", "Bahngeschwindigkeit", 1, 12, 1, "m/s"),
    p("r", "Bahnradius", 0.5, 5, 0.5, "m"),
  ],
  centriexp: [
    p("vary", "Variierte Größe", 0, 2, 1, "", [
      "Masse",
      "Radius",
      "Winkelgeschwindigkeit",
    ]),
    p("noise", "Messabweichung", 0, 8, 1, "%"),
  ],
  curve: [
    p("v", "Geschwindigkeit", 20, 130, 10, "km/h"),
    p("r", "Kurvenradius", 20, 200, 10, "m"),
    p("mu", "Haftbeiwert", 0.1, 1, 0.1, ""),
    p("m", "Fahrzeugmasse", 800, 3000, 200, "kg"),
  ],
  drehzahl: [
    p("n", "Drehzahl", 60, 1200, 60, "1/min"),
    p("r", "Radius des rotierenden Teils", 0.05, 0.6, 0.05, "m"),
    p("m", "Masse des Teils", 0.5, 15, 0.5, "kg"),
    p("nmax", "Zulässige Höchstdrehzahl", 300, 1800, 100, "1/min"),
  ],
};

export const scenarios: Scenarios = {
  circular: [
    s("karussell", "Karussell · 8 s je Umlauf", { r: 4, T: 8, phi: 0 }),
    s("schneller", "Halbe Umlaufdauer", { r: 4, T: 4, phi: 0 }),
    s("weiter", "Doppelter Radius", { r: 8, T: 8, phi: 0 }),
    s("gedreht", "Anderer Drehwinkel", { r: 4, T: 8, phi: 120 }),
  ],
  centripetal: [
    s("base", "Ausgangswerte", { m: 0.5, v: 4, r: 2 }),
    s("schneller", "Doppelte Bahngeschwindigkeit", { m: 0.5, v: 8, r: 2 }),
    s("weiter", "Doppelter Radius", { m: 0.5, v: 4, r: 4 }),
    s("schwerer", "Doppelte Masse", { m: 1, v: 4, r: 2 }),
  ],
  centriexp: [
    s("masse", "Masse variieren", { vary: 0, noise: 3 }),
    s("radius", "Radius variieren", { vary: 1, noise: 3 }),
    s("winkel", "Winkelgeschwindigkeit variieren", { vary: 2, noise: 3 }),
    s("ideal", "Ohne Messabweichung", { vary: 2, noise: 0 }),
  ],
  curve: [
    s("trocken", "Trockene Fahrbahn", { v: 70, r: 80, mu: 0.8, m: 1200 }),
    s("nass", "Nasse Fahrbahn", { v: 70, r: 80, mu: 0.5, m: 1200 }),
    s("glatteis", "Glatteis", { v: 70, r: 80, mu: 0.1, m: 1200 }),
    s("eng", "Engere Kurve · trocken", { v: 70, r: 40, mu: 0.8, m: 1200 }),
  ],
  drehzahl: [
    s("schleifscheibe", "Schleifscheibe", {
      n: 600,
      r: 0.15,
      m: 1,
      nmax: 1200,
    }),
    s("luefterrad", "Lüfterrad im Stall", { n: 900, r: 0.3, m: 4, nmax: 1200 }),
    s("ruehrwerk", "Rührwerk im Tank", { n: 300, r: 0.5, m: 8, nmax: 900 }),
    s("trommel", "Schleudertrommel", { n: 1200, r: 0.6, m: 12, nmax: 900 }),
  ],
};

/**
 * Kenngrößen einer Kreisbewegung mit konstanter Winkelgeschwindigkeit:
 * Umlaufdauer T, Frequenz f, Winkelgeschwindigkeit ω und Bahngeschwindigkeit v.
 */
export function circular(r: number, T: number) {
  const omega = (2 * Math.PI) / T;
  return { f: 1 / T, omega, v: omega * r, umfang: 2 * Math.PI * r };
}

/** Zentripetalbeschleunigung a_Z und Zentripetalkraft F_Z einer Kreisbahn. */
export function centripetal(m: number, v: number, r: number) {
  const omega = v / r;
  return { omega, a: (v * v) / r, f: (m * v * v) / r };
}

export interface SeriesRow {
  /** Die variierte Größe selbst. */
  x: number;
  /** Wert auf der waagerechten Achse: bei ω ist das ω². */
  plotX: number;
  m: number;
  r: number;
  omega: number;
  /** Radialbeschleunigung a_Z = ω² · r. */
  a: number;
  /** Gemessene Radialkraft. */
  f: number;
  /** Kraft ohne Messabweichung. */
  ideal: number;
  /** F geteilt durch den Wert auf der waagerechten Achse. */
  quotient: number;
}

const SERIES_BASE = { m: 0.2, r: 0.4, omega: 5 };
/**
 * Nachgebildete Messreihe zu F_Z = m · ω² · r. Variiert wird genau eine
 * Größe: 0 Masse, 1 Radius, 2 Winkelgeschwindigkeit. noisePercent streut
 * die Messwerte um den theoretischen Wert; der Quotient F / x bleibt dabei
 * bis auf diese Streuung konstant.
 */
export function centriSeries(vary: number, noisePercent: number): SeriesRow[] {
  const which = Math.min(2, Math.max(0, Math.round(vary)));
  const grid = [
    [0.1, 0.2, 0.3, 0.4, 0.5],
    [0.2, 0.3, 0.4, 0.5, 0.6],
    [2, 3, 4, 5, 6],
  ][which];
  return grid.map((x, i) => {
    const m = which === 0 ? x : SERIES_BASE.m;
    const r = which === 1 ? x : SERIES_BASE.r;
    const omega = which === 2 ? x : SERIES_BASE.omega;
    const a = omega * omega * r;
    const ideal = m * a;
    const plotX = which === 2 ? omega * omega : x;
    const f = ideal * (1 + (noisePercent / 100) * pseudoNoise(i, which + 3));
    return { x, plotX, m, r, omega, a, f, ideal, quotient: f / plotX };
  });
}

/**
 * Kurvenfahrt: die nötige Zentripetalkraft, die größtmögliche Haftkraft
 * μ · m · g und die daraus folgende Höchstgeschwindigkeit.
 */
export function curve(m: number, vKmh: number, r: number, mu: number) {
  const v = vKmh / 3.6;
  const need = (m * v * v) / r;
  const max = mu * m * G_EARTH;
  return {
    v,
    need,
    max,
    safe: need <= max,
    vMaxKmh: Math.sqrt(mu * G_EARTH * r) * 3.6,
  };
}

/**
 * Belastung eines rotierenden Teils: aus der Drehzahl n in 1/min folgen
 * Winkelgeschwindigkeit ω, Bahngeschwindigkeit, Radialbeschleunigung und die
 * Kraft F_Z = m · ω² · r, die die Aufhängung aufnehmen muss.
 */
export function drehzahlWerte(nUpm: number, r: number, m: number) {
  const omega = (2 * Math.PI * nUpm) / 60;
  const v = omega * r;
  const a = omega * omega * r;
  return { omega, v, a, f: m * a, gFactor: a / G_EARTH };
}

/** Vergleich einer eingestellten Drehzahl mit der zulässigen Höchstdrehzahl. */
export function drehzahlGrenze(
  nUpm: number,
  r: number,
  m: number,
  nmax: number,
) {
  const ist = drehzahlWerte(nUpm, r, m);
  const soll = drehzahlWerte(nmax, r, m);
  return { ...ist, nmax, limitF: soll.f, ueberLimit: nUpm > nmax };
}
