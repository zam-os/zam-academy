import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { fmt } from "./format";
import { G_EARTH } from "../models/shared";
import type { Rng } from "./rng";

/** Level 1 ist geführt, Level 2 ist Transfer: Einheitenumrechnung, Umstellen oder zwei Schritte. */
const task = (
  prompt: string,
  answer: number,
  unit: string,
  digits: number,
  formulaHint: string,
  solutionHtml: string,
): ExerciseTask => ({
  prompt,
  answer,
  unit,
  digits,
  formulaHint,
  solutionHtml,
});

/** Die Rechenaufgaben dieser Etappe. */
export const generators: Partial<
  Record<CalculationKind, (rng: Rng, level: Level) => ExerciseTask>
> = {
  energieformen: (rng, level) => {
    const m = rng.int(1, 10) / 2,
      v = rng.int(4, 40) / 2,
      h = rng.int(2, 20) / 2;
    if (level === 1) {
      const e = 0.5 * m * v * v;
      return task(
        `Eine Kugel mit der Masse m = ${fmt(m)} kg bewegt sich mit der Geschwindigkeit v = ${fmt(v)} m/s. Berechne die kinetische Energie des Balles.`,
        e,
        "J",
        1,
        "E_kin = ½ · m · v²",
        `E_kin = ½ · ${fmt(m)} kg · (${fmt(v)} m/s)² = ${fmt(e)} J.`,
      );
    }
    const vEnd = Math.sqrt(2 * G_EARTH * h),
      ePot = m * G_EARTH * h;
    return task(
      `Ein Körper mit der Masse m = ${fmt(m)} kg liegt ${fmt(h)} m über dem Boden und fällt aus der Ruhe frei. Berechne die Geschwindigkeit, mit der er auftrifft (ohne Luftwiderstand).`,
      vEnd,
      "m/s",
      2,
      "E_pot = E_kin, also v = √(2 · g · h)",
      `E_pot = ${fmt(m)} kg · ${fmt(G_EARTH)} m/s² · ${fmt(h)} m = ${fmt(ePot)} J. Aus E_pot = ½ · m · v² folgt v = √(2 · ${fmt(G_EARTH)} m/s² · ${fmt(h)} m) = ${fmt(vEnd)} m/s.`,
    );
  },
  arbeit: (rng, level) => {
    if (level === 1) {
      const F = rng.int(2, 40) * 50,
        s = rng.int(5, 50),
        w = F * s;
      return task(
        `Eine Kraft von F = ${fmt(F)} N verschiebt einen Körper in Richtung der Kraft über s = ${fmt(s)} m. Berechne die verrichtete Arbeit.`,
        w,
        "J",
        0,
        "W = F · s",
        `W = ${fmt(F)} N · ${fmt(s)} m = ${fmt(w)} J. Die Arbeit ist positiv, weil die Kraft in Richtung der Bewegung wirkt.`,
      );
    }
    const F = rng.int(2, 20) * 50,
      s = rng.int(5, 40),
      phi = [30, 45, 60][rng.int(0, 2)],
      rad = (phi * Math.PI) / 180,
      w = F * s * Math.cos(rad);
    return task(
      `Eine Kraft von F = ${fmt(F)} N wirkt unter einem Winkel von ${phi}° auf den Weg. Der Körper wird dabei über s = ${fmt(s)} m bewegt. Berechne die verrichtete Arbeit.`,
      w,
      "J",
      1,
      "W = F · s · cos φ",
      `W = ${fmt(F)} N · ${fmt(s)} m · cos(${phi}°) = ${fmt(w)} J. Nur die Kraftkomponente in Wegrichtung zählt, sie ist ${fmt(F * Math.cos(rad))} N.`,
    );
  },
  xf: (rng, level) => {
    if (level === 1) {
      const D = rng.int(2, 20) * 10,
        x = rng.int(1, 10) / 10,
        w = 0.5 * D * x * x;
      return task(
        `Eine Feder mit der Federhärte D = ${fmt(D)} N/m wird um x = ${fmt(x)} m zusammengedrückt. Berechne die dabei verrichtete Arbeit als Fläche unter dem Weg-Kraft-Diagramm.`,
        w,
        "J",
        2,
        "W = ½ · D · x² (Dreiecksfläche)",
        `Die Federkraft wächst linear mit der Auslenkung, die Fläche unter dem Graphen ist ein Dreieck: W = ½ · ${fmt(D)} N/m · (${fmt(x)} m)² = ${fmt(w)} J.`,
      );
    }
    const m = rng.int(5, 25) * 100,
      a = rng.int(1, 6) / 2,
      k = rng.int(0, 15) / 10,
      s = rng.int(2, 20) * 10,
      v2 = 2 * a * s,
      f0 = m * a,
      fEnd = m * a + k * v2,
      w = ((f0 + fEnd) / 2) * s;
    return task(
      `Ein Fahrzeug mit m = ${fmt(m)} kg beschleunigt aus dem Stand über s = ${fmt(s)} m mit der konstanten Nettobeschleunigung a = ${fmt(a)} m/s². Der Luftwiderstand ist F_L = k · v² mit k = ${fmt(k)} N·s²/m². Bestimme die Arbeit der Antriebskraft.`,
      w,
      "J",
      0,
      "W = (F_A(0) + F_A(s)) / 2 · s",
      `Aus v² = 2 · a · s folgt v² = ${fmt(v2)} m²/s². Die Antriebskraft steigt linear von F_A(0) = m · a = ${fmt(f0)} N auf F_A(s) = ${fmt(fEnd)} N. Die Fläche ist ein Trapez: W = (${fmt(f0)} N + ${fmt(fEnd)} N) / 2 · ${fmt(s)} m = ${fmt(w)} J.`,
    );
  },
  energiebilanz: (rng, level) => {
    if (level === 1) {
      const m = rng.int(2, 40),
        h = rng.int(1, 20) / 2,
        e = m * G_EARTH * h;
      return task(
        `Ein Körper mit der Masse m = ${fmt(m)} kg ruht in der Höhe h = ${fmt(h)} m über dem Boden. Berechne seine Lageenergie.`,
        e,
        "J",
        0,
        "E_pot = m · g · h",
        `E_pot = ${fmt(m)} kg · ${fmt(G_EARTH)} m/s² · ${fmt(h)} m = ${fmt(e)} J.`,
      );
    }
    const m = rng.int(2, 40),
      h = rng.int(2, 20) / 2,
      mu = rng.int(1, 10) / 20,
      sMax = Math.max(1, Math.min(80, Math.floor((h - 0.1) / mu))),
      s = rng.int(1, sMax),
      vEnd = Math.sqrt(2 * G_EARTH * (h - mu * s));
    return task(
      `Ein Körper mit m = ${fmt(m)} kg startet aus der Ruhe in der Höhe h = ${fmt(h)} m und gleitet über eine waagerechte Bahn der Länge s = ${fmt(s)} m. Der Reibungskoeffizient ist μ = ${fmt(mu)}. Berechne die Geschwindigkeit am Ende der Bahn.`,
      vEnd,
      "m/s",
      2,
      "v = √(2 · g · (h − μ · s))",
      `Die Reibungsarbeit ist W_R = μ · m · g · s = ${fmt(mu)} · ${fmt(m)} kg · ${fmt(G_EARTH)} m/s² · ${fmt(s)} m = ${fmt(mu * m * G_EARTH * s)} J. Aus E_pot = E_kin, Ende + W_R folgt E_kin, Ende = ${fmt(m * G_EARTH * (h - mu * s))} J und v = √(2 · ${fmt(m * G_EARTH * (h - mu * s))} J / ${fmt(m)} kg) = ${fmt(vEnd)} m/s. Die Masse kürzt sich heraus.`,
    );
  },
  looping: (rng, level) => {
    if (level === 1) {
      const r = rng.int(2, 20) / 2,
        vMin = Math.sqrt(5 * G_EARTH * r);
      return task(
        `Ein Wagen fährt unten mit welcher Mindestgeschwindigkeit in ein Looping mit dem Radius r = ${fmt(r)} m, damit er den höchsten Punkt ohne Kontaktverlust erreicht?`,
        vMin,
        "m/s",
        2,
        "v_min = √(5 · g · r)",
        `Am höchsten Punkt muss v_top² ≥ g · r gelten, dazu kommt der Höhenunterschied 2 · r = ${fmt(2 * r)} m: v_unten² = g · r + 4 · g · r = 5 · g · r = ${fmt(5 * G_EARTH * r)} m²/s². Also v_min = ${fmt(vMin)} m/s.`,
      );
    }
    const m1 = rng.int(5, 25) * 100,
      v1 = rng.int(4, 40),
      m2 = rng.int(5, 25) * 100,
      v2 = rng.int(0, 20),
      vNach = (m1 * v1 + m2 * v2) / (m1 + m2);
    return task(
      `Zwei Fahrzeuge stoßen zentral zusammen und verhaken sich. Fahrzeug 1 hat m1 = ${fmt(m1)} kg und v1 = ${fmt(v1)} m/s, Fahrzeug 2 hat m2 = ${fmt(m2)} kg und v2 = ${fmt(v2)} m/s. Berechne die gemeinsame Geschwindigkeit nach dem Stoß.`,
      vNach,
      "m/s",
      2,
      "Impulserhaltung: m1 · v1 + m2 · v2 = (m1 + m2) · v′",
      `Der Gesamtimpuls bleibt erhalten: ${fmt(m1)} kg · ${fmt(v1)} m/s + ${fmt(m2)} kg · ${fmt(v2)} m/s = ${fmt(m1 * v1 + m2 * v2)} kg · m/s. Die Gesamtmasse ist ${fmt(m1 + m2)} kg, also v′ = ${fmt(m1 * v1 + m2 * v2)} kg · m/s / ${fmt(m1 + m2)} kg = ${fmt(vNach)} m/s.`,
    );
  },
  leistung: (rng, level) => {
    if (level === 1) {
      const w = rng.int(2, 50) * 10,
        t = rng.int(1, 60) * 10,
        p = (w * 1000) / t;
      return task(
        `Eine Maschine verrichtet in t = ${fmt(t)} s die Arbeit W = ${fmt(w)} kJ. Berechne ihre Leistung in Watt.`,
        p,
        "W",
        0,
        "P = W / t",
        `W = ${fmt(w)} kJ = ${fmt(w * 1000)} J. P = ${fmt(w * 1000)} J / ${fmt(t)} s = ${fmt(p)} W.`,
      );
    }
    const pKW = rng.int(1, 50) / 10,
      t = rng.int(1, 12),
      e = pKW * t;
    return task(
      `Ein Gerät mit der Leistung P = ${fmt(pKW)} kW läuft ${t} Stunden. Berechne die Energie, die es in dieser Zeit aufnimmt, in Kilowattstunden.`,
      e,
      "kWh",
      2,
      "E = P · t (kW · h = kWh)",
      `E = ${fmt(pKW)} kW · ${t} h = ${fmt(e)} kWh. Zur Kontrolle: 1 kWh sind 1000 W · 3600 s = 3600000 J, das sind ${fmt((e * 3600000) / 1000)} kJ.`,
    );
  },
  wirkungsgrad: (rng, level) => {
    if (level === 1) {
      const e = rng.int(4, 20) * 100,
        eta = rng.int(2, 9) * 10,
        eNutz = (e * eta) / 100;
      return task(
        `Eine Anlage nimmt E_auf = ${fmt(e)} kJ auf und nutzt davon E_nutz = ${fmt(eNutz)} kJ. Berechne den Wirkungsgrad in Prozent.`,
        eta,
        "%",
        0,
        "η = E_nutz / E_auf · 100 %",
        `η = ${fmt(eNutz)} kJ / ${fmt(e)} kJ · 100 % = ${fmt(eta)} %. Der Rest, ${fmt(e - eNutz)} kJ, geht als Wärme und Reibung verloren.`,
      );
    }
    const e = rng.int(2, 20) * 100,
      eta1 = rng.int(2, 9) * 10,
      eta2 = rng.int(2, 9) * 10,
      eNutz = e * (eta1 / 100) * (eta2 / 100);
    return task(
      `Zwei Stufen mit den Wirkungsgraden η1 = ${fmt(eta1)} % und η2 = ${fmt(eta2)} % liegen hintereinander. Wie viel Energie in Kilojoule erreicht die zweite Stufe, wenn E_auf = ${fmt(e)} kJ zugeführt wird?`,
      eNutz,
      "kJ",
      1,
      "E_nutz = E_auf · η1 / 100 · η2 / 100",
      `Nach der ersten Stufe bleiben ${fmt((e * eta1) / 100)} kJ, nach der zweiten ${fmt((e * eta1) / 100)} kJ · ${fmt(eta2 / 100)} = ${fmt(eNutz)} kJ. Der Gesamtwirkungsgrad ist ${fmt((eta1 / 100) * (eta2 / 100) * 100, 1)} %.`,
    );
  },
};
