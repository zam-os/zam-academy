import type { Params, Scenarios } from "./shared";
import { G_EARTH, p, pseudoNoise, s } from "./shared";

/** Slider parameters and comparison situations of the models of this Etappe. */
export const params: Params = {
  ausgleich: [
    p("achse", "Achsenwahl", 0, 2, 1, "", [
      "s über t",
      "v über t",
      "s über t²",
    ]),
    p("tmax", "Messdauer", 2, 8, 1, "s"),
    p("rauschen", "Messabweichung", 0, 8, 1, "%"),
    p("v0", "Anfangsgeschwindigkeit", 0, 4, 0.5, "m/s"),
    p("a", "Beschleunigung", 0, 4, 0.5, "m/s²"),
  ],
  messgeraet: [
    p("wert", "Messwert", 0, 10, 0.1, "N"),
    p("bereich", "Messbereich", 1, 10, 1, "N"),
    p("teilung", "Teilung der Skala", 0.1, 1, 0.1, "N"),
    p("letzter", "Letzter Stellenwert digital", 0.01, 1, 0.01, "N"),
  ],
  unsicherheit: [
    p("art", "Rechenart", 0, 1, 1, "", ["Produkt", "Quotient"]),
    p("a", "Gemessene Länge a", 1, 20, 1, "m"),
    p("da", "Unsicherheit Δa", 0, 0.5, 0.05, "m"),
    p("b", "Gemessene Zeit b", 0.5, 10, 0.5, "s"),
    p("db", "Unsicherheit Δb", 0, 0.5, 0.05, "s"),
  ],
  regression: [
    p("kurve", "Angepasste Kurve", 0, 2, 1, "", [
      "Gerade",
      "Parabel",
      "Kubisch",
    ]),
    p("a", "Beschleunigung", 0.5, 4, 0.5, "m/s²"),
    p("rate", "Messrate", 5, 50, 5, "1/s"),
    p("dauer", "Messdauer", 2, 10, 1, "s"),
    p("rauschen", "Rauschen", 0, 8, 1, "%"),
  ],
  videoanalyse: [
    p("v0", "Anfangsgeschwindigkeit", 5, 25, 1, "m/s"),
    p("winkel", "Abwurfwinkel", 15, 75, 5, "°"),
    p("fps", "Bildrate", 25, 60, 5, "1/s"),
    p("massstab", "Längenmaßstab", 0.005, 0.025, 0.005, "m/Bildpunkt"),
    p("punkt", "Messpunkt (Anteil der Flugzeit)", 10, 90, 10, "%"),
  ],
};

export const scenarios: Scenarios = {
  ausgleich: [
    s("gleichfoermig", "Gleichförmig · s über t", {
      achse: 0,
      tmax: 6,
      rauschen: 2,
      v0: 2,
      a: 0,
    }),
    s("beschleunigt_v", "Beschleunigt · v über t", {
      achse: 1,
      tmax: 6,
      rauschen: 2,
      v0: 1,
      a: 2,
    }),
    s("beschleunigt_st", "Beschleunigt · s über t²", {
      achse: 2,
      tmax: 6,
      rauschen: 2,
      v0: 0,
      a: 2,
    }),
    s("ohne_rauschen", "Beschleunigt · ohne Streuung", {
      achse: 2,
      tmax: 8,
      rauschen: 0,
      v0: 0,
      a: 4,
    }),
  ],
  messgeraet: [
    s("kraftmesser", "Kraftmesser · feine Teilung", {
      wert: 6.4,
      bereich: 10,
      teilung: 0.2,
      letzter: 0.01,
    }),
    s("multimeter", "Multimeter · grobe Teilung", {
      wert: 3.2,
      bereich: 5,
      teilung: 1,
      letzter: 0.1,
    }),
    s("ueberbereich", "Wert über dem Messbereich", {
      wert: 9.7,
      bereich: 5,
      teilung: 0.5,
      letzter: 0.01,
    }),
  ],
  unsicherheit: [
    s("produkt", "Produkt aus Länge und Zeit", {
      art: 0,
      a: 4,
      da: 0.2,
      b: 3,
      db: 0.15,
    }),
    s("quotient", "Quotient: Weg durch Zeit", {
      art: 1,
      a: 12,
      da: 0.3,
      b: 4,
      db: 0.2,
    }),
    s("grob", "Grobe Abschätzung", {
      art: 1,
      a: 20,
      da: 0.5,
      b: 0.5,
      db: 0.05,
    }),
  ],
  regression: [
    s("gerade", "Gerade angepasst", {
      kurve: 0,
      a: 2,
      rate: 20,
      dauer: 4,
      rauschen: 2,
    }),
    s("parabel", "Parabel angepasst", {
      kurve: 1,
      a: 2,
      rate: 20,
      dauer: 4,
      rauschen: 2,
    }),
    s("kubisch", "Kubische Kurve angepasst", {
      kurve: 2,
      a: 2,
      rate: 20,
      dauer: 4,
      rauschen: 2,
    }),
    s("ohne_rauschen", "Parabel ohne Rauschen", {
      kurve: 1,
      a: 3,
      rate: 50,
      dauer: 3,
      rauschen: 0,
    }),
  ],
  videoanalyse: [
    s("basis", "Ausgangslage · 45 Grad", {
      v0: 15,
      winkel: 45,
      fps: 50,
      massstab: 0.01,
      punkt: 50,
    }),
    s("flach", "Flacher Wurf · 30 Grad", {
      v0: 20,
      winkel: 30,
      fps: 50,
      massstab: 0.01,
      punkt: 50,
    }),
    s("steil", "Steiler Wurf · 70 Grad", {
      v0: 12,
      winkel: 70,
      fps: 30,
      massstab: 0.005,
      punkt: 50,
    }),
    s("grob", "Grobe Bildauflösung", {
      v0: 15,
      winkel: 45,
      fps: 25,
      massstab: 0.025,
      punkt: 30,
    }),
  ],
};

/** Rundet auf die angegebene Teilung und entfernt den Rechenfehler der Gleitkommazahl. */
export const roundTo = (value: number, step: number): number =>
  Number((Math.round(value / step) * step).toPrecision(12));

export interface MessPunkt {
  /** Zeitpunkt der Messung. */
  t: number;
  /** Weg ohne Messabweichung. */
  s: number;
  /** Geschwindigkeit ohne Messabweichung. */
  v: number;
  /** Wert auf der waagerechten Achse: bei s über t² ist das t². */
  x: number;
  /** Messwert auf der senkrechten Achse. */
  y: number;
  /** Wert auf der senkrechten Achse ohne Messabweichung. */
  ideal: number;
}

export interface Ausgleichsgerade {
  /** Steigung der Geraden. */
  slope: number;
  /** Abschnitt auf der senkrechten Achse. */
  intercept: number;
  /** Größte Abweichung der Punkte von der Geraden, bezogen auf die Spannweite. */
  streuung: number;
  /** true, wenn die Gerade durch den Ursprung geht. */
  durchUrsprung: boolean;
}

/**
 * Nachgebildete Messreihe einer geradlinigen Bewegung mit konstanter
 * Beschleunigung: s(t) = v0 · t + ½ · a · t² und v(t) = v0 + a · t. Die
 * Achsenwahl bestimmt, was aufgetragen wird. rauschen streut die Messwerte
 * reproduzierbar um den theoretischen Wert.
 */
export function messReihe(
  achse: number,
  tmax: number,
  rauschen: number,
  v0: number,
  a: number,
): MessPunkt[] {
  const n = 6,
    punkte: MessPunkt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (tmax * i) / n,
      s = v0 * t + 0.5 * a * t * t,
      v = v0 + a * t,
      x = achse === 2 ? t * t : t,
      ideal = achse === 1 ? v : s,
      y = ideal * (1 + (rauschen / 100) * pseudoNoise(i, 11));
    punkte.push({ t, s, v, x, y, ideal });
  }
  return punkte;
}

/**
 * Ausgleichsgerade durch die Messpunkte: Steigung und Abschnitt aus der
 * kleinsten quadratischen Abweichung. Die Streuung beziffert, wie weit die
 * Punkte von der Geraden abweichen.
 */
export function ausgleichsgerade(punkte: MessPunkt[]): Ausgleichsgerade {
  const n = punkte.length || 1,
    mx = punkte.reduce((sum, p) => sum + p.x, 0) / n,
    my = punkte.reduce((sum, p) => sum + p.y, 0) / n;
  let sxx = 0,
    sxy = 0;
  for (const p of punkte) {
    sxx += (p.x - mx) ** 2;
    sxy += (p.x - mx) * (p.y - my);
  }
  const slope = sxx > 1e-12 ? sxy / sxx : 0,
    intercept = my - slope * mx,
    ys = punkte.map((p) => p.y),
    spread = Math.max(...ys) - Math.min(...ys),
    abweichung = Math.max(
      ...punkte.map((p) => Math.abs(p.y - (slope * p.x + intercept))),
    );
  return {
    slope,
    intercept,
    streuung: spread > 1e-12 ? abweichung / spread : 0,
    durchUrsprung: spread > 1e-12 && Math.abs(intercept) < 0.05 * spread,
  };
}

export interface GeraeteWerte {
  /** Zeigerstand auf der analogen Skala, auf die Teilung gerundet. */
  analog: number;
  /** Ableseunsicherheit des analogen Geräts: die halbe Teilung. */
  analogUnsicherheit: number;
  /** Anzeigewert des digitalen Geräts, auf den letzten Stellenwert gerundet. */
  digital: number;
  /** Unsicherheit des digitalen Geräts: der halbe letzte Stellenwert. */
  digitalUnsicherheit: number;
  /** Relative Unsicherheit des analogen Ablesewerts. */
  relativAnalog: number;
  /** Relative Unsicherheit der digitalen Anzeige. */
  relativDigital: number;
  /** true, wenn der Messwert außerhalb des Messbereichs liegt. */
  ueberBereich: boolean;
  /** Zeigerstand, auf den Messbereich begrenzt. */
  zeiger: number;
}

/**
 * Ablesen an einem analogen und an einem digitalen Messgerät. Das analoge
 * Gerät zeigt nur die Teilung seiner Skala, das digitale nur die letzte
 * Stelle seiner Anzeige.
 */
export function ablesung(
  wert: number,
  bereich: number,
  teilung: number,
  letzter: number,
): GeraeteWerte {
  const zeiger = Math.min(Math.max(wert, 0), bereich),
    analog = roundTo(zeiger, teilung),
    digital = roundTo(wert, letzter),
    analogUnsicherheit = teilung / 2,
    digitalUnsicherheit = letzter / 2;
  return {
    analog,
    analogUnsicherheit,
    digital,
    digitalUnsicherheit,
    relativAnalog: analog > 0 ? analogUnsicherheit / analog : 0,
    relativDigital: digital > 0 ? digitalUnsicherheit / digital : 0,
    ueberBereich: wert > bereich,
    zeiger,
  };
}

export interface FehlerRechnung {
  /** Ergebniss der Rechnung. */
  x: number;
  /** Maximale Abweichung des Ergebnisses. */
  dx: number;
  /** Relative Abweichung. */
  relativ: number;
  /** Kleinster möglicher Wert. */
  min: number;
  /** Größter möglicher Wert. */
  max: number;
}

/**
 * Grobe Abschätzung der maximalen Abweichung. Für ein Produkt gilt
 * Δx = |b| · Δa + |a| · Δb, für einen Quotienten Δx = |x| · (Δa / a + Δb / b).
 */
export function maxFehler(
  art: number,
  a: number,
  da: number,
  b: number,
  db: number,
): FehlerRechnung {
  const x = art === 1 ? a / b : a * b,
    dx =
      art === 1
        ? Math.abs(x) * (da / a + db / b)
        : Math.abs(b) * da + Math.abs(a) * db;
  return {
    x,
    dx,
    relativ: x !== 0 ? dx / Math.abs(x) : 0,
    min: x - dx,
    max: x + dx,
  };
}

export interface RegressionsPunkt {
  /** Zeitpunkt der Messung. */
  t: number;
  /** Weg ohne Messabweichung. */
  s: number;
  /** Gemessener Weg. */
  y: number;
}

export interface Regression {
  /** Koeffizienten von t⁰ bis tⁿ. */
  coeff: number[];
  /** Bestimmtheitsmaß: Anteil der erklärten Streuung. */
  r2: number;
  /** Größte Abweichung der Messpunkte von der Kurve. */
  abweichung: number;
}

/**
 * Nachgebildete Messreihe einer Bewegung, die aus der Ruhe gleichmäßig
 * beschleunigt wird: s(t) = ½ · a · t². Die Messrate legt fest, wie viele
 * Werte je Sekunde erfasst werden, das Rauschen streut sie.
 */
export function messSerie(
  a: number,
  rate: number,
  dauer: number,
  rauschen: number,
): RegressionsPunkt[] {
  const n = Math.max(4, Math.round(rate * dauer)),
    punkte: RegressionsPunkt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = (dauer * i) / n,
      s = 0.5 * a * t * t,
      y = s * (1 + (rauschen / 100) * pseudoNoise(i, 23));
    punkte.push({ t, s, y });
  }
  return punkte;
}

/** Löst ein Gleichungssystem mit Spaltenpivotsuche. */
function solveLinear(A: number[][]): number[] {
  const n = A.length,
    M = A.map((row) => [...row]);
  for (let k = 0; k < n; k++) {
    let pivot = k;
    for (let i = k + 1; i < n; i++)
      if (Math.abs(M[i]![k]!) > Math.abs(M[pivot]![k]!)) pivot = i;
    if (Math.abs(M[pivot]![k]!) < 1e-12) continue;
    [M[k], M[pivot]] = [M[pivot]!, M[k]!];
    for (let i = k + 1; i < n; i++) {
      const factor = M[i]![k]! / M[k]![k]!;
      for (let j = k; j <= n; j++) M[i]![j]! -= factor * M[k]![j]!;
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = M[i]![n]!;
    for (let j = i + 1; j < n; j++) sum -= M[i]![j]! * x[j]!;
    x[i] = Math.abs(M[i]![i]!) > 1e-12 ? sum / M[i]![i]! : 0;
  }
  return x;
}

/**
 * Regression der Messpunkte auf ein Polynom vom Grad degree. Gerechnet wird
 * mit der auf das Intervall normierten Zeit, damit die Gleichungen gut
 * konditioniert sind; die Koeffizienten werden zurückgerechnet.
 */
export function regression(
  punkte: RegressionsPunkt[],
  degree: number,
): Regression {
  const k = degree + 1,
    tMax = punkte.length ? punkte[punkte.length - 1]!.t : 1,
    scale = tMax > 0 ? tMax : 1,
    A: number[][] = Array.from({ length: k }, () =>
      new Array<number>(k + 1).fill(0),
    );
  for (const p of punkte) {
    const u = p.t / scale,
      basis: number[] = [];
    let b = 1;
    for (let i = 0; i < k; i++) {
      basis.push(b);
      b *= u;
    }
    for (let i = 0; i < k; i++) {
      for (let j = 0; j < k; j++) A[i]![j]! += basis[i]! * basis[j]!;
      A[i]![k]! += basis[i]! * p.y;
    }
  }
  const c = solveLinear(A),
    coeff = c.map((value, i) => value / scale ** i),
    mid = punkte.reduce((sum, p) => sum + p.y, 0) / (punkte.length || 1);
  let rest = 0,
    total = 0,
    abweichung = 0;
  for (const p of punkte) {
    let wert = 0;
    for (let i = 0; i < coeff.length; i++) wert += coeff[i]! * p.t ** i;
    rest += (p.y - wert) ** 2;
    total += (p.y - mid) ** 2;
    abweichung = Math.max(abweichung, Math.abs(p.y - wert));
  }
  return {
    coeff,
    r2: total > 1e-12 ? 1 - rest / total : 1,
    abweichung,
  };
}

export interface FilmBild {
  /** Nummer des Bildes, beginnend mit 0. */
  nr: number;
  /** Zeitpunkt des Bildes. */
  t: number;
  /** Ort in Metern, ohne Bildraster. */
  x: number;
  y: number;
  /** Ort, wie er aus dem Bildraster gemessen wird. */
  xm: number;
  ym: number;
}

export interface VideoWerte {
  bilder: FilmBild[];
  /** Nummer des ausgewerteten Bildes. */
  index: number;
  /** Zeitpunkt des ausgewerteten Bildes. */
  t: number;
  /** Gemessener Ort des ausgewerteten Bildes. */
  x: number;
  y: number;
  /** Horizontale Geschwindigkeit. */
  vx: number;
  /** Vertikale Geschwindigkeit. */
  vy: number;
  /** Betrag der Geschwindigkeit. */
  v: number;
  /** Vertikale Beschleunigung, negativ nach unten. */
  ay: number;
  /** Betrag der Beschleunigung. */
  a: number;
  /** Resultierende Kraft auf den Ball. */
  f: number;
  /** Weite des Fluges. */
  weite: number;
  /** Höhe des Scheitels. */
  hoehe: number;
  /** Masse des Balls im Modell. */
  masse: number;
}

/** Masse des nachgebildeten Balls in kg. */
export const BALLMASSE = 0.45;

/**
 * Nachgebildeter Film eines schiefen Wurfes. Jedes Bild liegt um 1 / fps
 * Sekunden auseinander; der Ort wird auf das Bildraster gerundet, so wie ihn
 * eine Videoanalyse aus dem Bild abliest.
 */
export function filmBilder(
  v0: number,
  winkel: number,
  fps: number,
  massstab: number,
): FilmBild[] {
  const rad = (winkel * Math.PI) / 180,
    vx = v0 * Math.cos(rad),
    vy = v0 * Math.sin(rad),
    tEnd = (2 * vy) / G_EARTH,
    n = Math.max(2, Math.round(tEnd * fps)),
    bilder: FilmBild[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / fps,
      x = vx * t,
      y = vy * t - 0.5 * G_EARTH * t * t;
    bilder.push({
      nr: i,
      t,
      x,
      y,
      xm: roundTo(x, massstab),
      ym: roundTo(y, massstab),
    });
  }
  return bilder;
}

/**
 * Auswertung eines Bildes: Aus den gemessenen Orten aller Bilder werden die
 * Bahnen angepasst (waagrecht eine Gerade, senkrecht eine Parabel). Daraus
 * folgen Geschwindigkeit und Beschleunigung am gewählten Bild und die Kraft.
 */
export function videoWerte(
  v0: number,
  winkel: number,
  fps: number,
  massstab: number,
  punkt: number,
  masse = BALLMASSE,
): VideoWerte {
  const bilder = filmBilder(v0, winkel, fps, massstab),
    n = bilder.length - 1,
    index = Math.min(n - 1, Math.max(1, Math.round((punkt / 100) * n))),
    frame = bilder[index]!,
    fitX = regression(
      bilder.map((b) => ({ t: b.t, s: 0, y: b.xm })),
      1,
    ),
    fitY = regression(
      bilder.map((b) => ({ t: b.t, s: 0, y: b.ym })),
      2,
    ),
    vx = fitX.coeff[1] ?? 0,
    ay = 2 * (fitY.coeff[2] ?? 0),
    vy = (fitY.coeff[1] ?? 0) + ay * frame.t,
    v = Math.hypot(vx, vy),
    a = Math.abs(ay),
    weite = bilder[n]!.x,
    hoehe = Math.max(...bilder.map((b) => b.y));
  return {
    bilder,
    index,
    t: frame.t,
    x: frame.xm,
    y: frame.ym,
    vx,
    vy,
    v,
    ay,
    a,
    f: masse * a,
    weite,
    hoehe,
    masse,
  };
}
