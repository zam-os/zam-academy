import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { fmt } from "./format";
import type { Rng } from "./rng";
import { G_EARTH } from "../models/shared";

/**
 * Die Rechenaufgaben der Etappe Bewegung. Level 1 ist geführt: die Werte
 * passen direkt zur Formel. Level 2 ist Transfer: eine Einheit muss
 * umgerechnet, eine Formel umgestellt oder ein zweiter Schritt ergänzt werden.
 */
export const generators: Partial<
  Record<CalculationKind, (rng: Rng, level: Level) => ExerciseTask>
> = {
  strobo: (rng, level) => {
    if (level === 1) {
      const dt = rng.int(5, 30) / 100;
      const dx = rng.int(2, 30) / 10;
      const v = dx / dt;
      return {
        prompt: `Zwischen zwei Blitzen eines Stroboskopbildes liegen ${fmt(dt, 3)} s. Die beiden Punkte des Bildes haben den Abstand ${fmt(dx, 2)} m. Berechne die mittlere Geschwindigkeit des Körpers.`,
        formulaHint: "v̄ = Δx / Δt",
        answer: v,
        unit: "m/s",
        digits: 2,
        solutionHtml: `v̄ = Δx / Δt = ${fmt(dx, 2)} m / ${fmt(dt, 3)} s = ${fmt(v, 3)} m/s`,
      };
    }
    const dxCm = (rng.int(30, 300) / 5) * 5;
    const dtMs = (rng.int(150, 500) / 10) * 10;
    const v = dxCm / 100 / (dtMs / 1000);
    const kmh = v * 3.6;
    return {
      prompt: `Ein Stroboskopbild zeigt zwei Punkte im Abstand von ${dxCm} cm. Zwischen den Blitzen liegen ${dtMs} ms. Berechne die mittlere Geschwindigkeit und gib sie in km/h an.`,
      formulaHint: "v̄ = Δx / Δt, dann · 3,6 für km/h",
      answer: kmh,
      unit: "km/h",
      digits: 2,
      solutionHtml: `v̄ = ${fmt(dxCm / 100, 2)} m / ${fmt(dtMs / 1000, 3)} s = ${fmt(v, 3)} m/s = ${fmt(v, 3)} m/s · 3,6 = ${fmt(kmh, 3)} km/h`,
    };
  },

  gleichfoermig: (rng, level) => {
    if (level === 1) {
      const v = rng.int(4, 25);
      const t = rng.int(3, 20);
      const s = v * t;
      return {
        prompt: `Ein Pkw fährt gleichförmig mit ${v} m/s und startet bei x₀ = 0 m. Wie weit ist er nach ${t} s von seinem Startpunkt entfernt?`,
        formulaHint: "x(t) = x₀ + v · t",
        answer: s,
        unit: "m",
        digits: 2,
        solutionHtml: `x = x₀ + v · t = 0 m + ${v} m/s · ${t} s = ${fmt(s, 2)} m`,
      };
    }
    const vKmh = rng.int(8, 26) * 5;
    const tMin = rng.int(2, 10);
    const x0 = rng.int(-2, 2) * 250;
    const v = vKmh / 3.6;
    const t = tMin * 60;
    const xKm = (x0 + v * t) / 1000;
    return {
      prompt: `Ein Messfahrzeug startet bei x₀ = ${fmt(x0, 0)} m und fährt gleichförmig mit ${vKmh} km/h in positiver x-Richtung. Wo ist es nach ${tMin} min? Gib den Ort in km an.`,
      formulaHint: "x(t) = x₀ + v · t mit v in m/s und t in s, danach in km",
      answer: xKm,
      unit: "km",
      digits: 2,
      solutionHtml: `v = ${vKmh} km/h = ${fmt(v, 3)} m/s und t = ${tMin} min = ${t} s. x = ${fmt(x0, 0)} m + ${fmt(v, 3)} m/s · ${t} s = ${fmt(xKm, 3)} km`,
    };
  },

  beschleunigt: (rng, level) => {
    if (level === 1) {
      const a = rng.int(10, 60) / 10;
      const t = rng.int(3, 12);
      const s = 0.5 * a * t * t;
      return {
        prompt: `Ein Körper startet aus der Ruhe (v₀ = 0 m/s) und wird gleichmäßig mit ${fmt(a, 1)} m/s² beschleunigt. Wie weit ist er nach ${t} s?`,
        formulaHint: "s(t) = v₀ · t + ½ · a · t²",
        answer: s,
        unit: "m",
        digits: 2,
        solutionHtml: `s = v₀ · t + ½ · a · t² = ½ · ${fmt(a, 1)} m/s² · ${t}² s² = ${fmt(s, 3)} m`,
      };
    }
    const t = rng.int(6, 12);
    const s = rng.int(40, 180);
    const a = (2 * s) / (t * t);
    return {
      prompt: `Ein Pkw startet aus der Ruhe und ist nach ${t} s genau ${s} m gefahren. Wie groß ist die konstante Beschleunigung, mit der es gefahren ist?`,
      formulaHint: "a = 2 · s / t² (umgestellt aus s = ½ · a · t²)",
      answer: a,
      unit: "m/s²",
      digits: 2,
      solutionHtml: `a = 2 · s / t² = 2 · ${s} m / ${t}² s² = ${fmt(a, 3)} m/s²`,
    };
  },

  diagramm: (rng, level) => {
    const vEnd = level === 1 ? rng.int(10, 40) : rng.int(20, 60);
    const T = level === 1 ? rng.int(4, 20) : rng.int(4, 16);
    const s = 0.5 * vEnd * T;
    if (level === 1) {
      return {
        prompt: `Ein Fahrzeug beschleunigt gleichmäßig. Sein t-v-Diagramm ist eine Gerade, die von 0 m/s auf ${vEnd} m/s in ${T} s ansteigt. Berechne den zurückgelegten Weg als Fläche unter dem Graphen.`,
        formulaHint: "Weg = Fläche unter dem t-v-Diagramm = ½ · Δt · v_max",
        answer: s,
        unit: "m",
        digits: 2,
        solutionHtml: `s = ½ · ${T} s · ${vEnd} m/s = ${fmt(s, 2)} m`,
      };
    }
    const km = s / 1000;
    return {
      prompt: `Ein Fahrzeug beschleunigt gleichmäßig von der Ruhe aus. Sein t-v-Diagramm ist eine Gerade von 0 m/s auf ${vEnd} m/s in ${T} s. Bestimme den Weg und gib ihn in km an.`,
      formulaHint: "Fläche unter dem t-v-Diagramm = ½ · Δt · v_max, Weg in m",
      answer: km,
      unit: "km",
      digits: 3,
      solutionHtml: `s = ½ · ${T} s · ${vEnd} m/s = ${fmt(s, 2)} m = ${fmt(km, 3)} km`,
    };
  },

  sprint: (rng, level) => {
    if (level === 1) {
      const t = rng.int(95, 145) / 10;
      const v = 100 / t;
      return {
        prompt: `Ein Sprinter läuft die 100 m in ${fmt(t, 1)} s. Berechne seine mittlere Geschwindigkeit.`,
        formulaHint: "v̄ = s / t = 100 m / t",
        answer: v,
        unit: "m/s",
        digits: 2,
        solutionHtml: `v̄ = 100 m / ${fmt(t, 1)} s = ${fmt(v, 3)} m/s`,
      };
    }
    const vMax = rng.int(6, 12);
    const t1 = rng.int(2, 5);
    const s1 = 0.5 * vMax * t1;
    const rest = 100 - s1;
    const tRest = rest / vMax;
    const t100 = t1 + tRest;
    return {
      prompt: `Ein Sprinter beschleunigt gleichmäßig in ${t1} s auf ${vMax} m/s und läuft danach gleichförmig weiter. Berechne die Gesamtzeit für die 100 m.`,
      formulaHint: "s₁ = ½ · v_max · t₁, dann Restweg = 100 m − s₁",
      answer: t100,
      unit: "s",
      digits: 2,
      solutionHtml: `s₁ = ½ · ${vMax} m/s · ${t1} s = ${fmt(s1, 2)} m. Restweg = 100 m − ${fmt(s1, 2)} m = ${fmt(rest, 2)} m. Restzeit = ${fmt(rest, 2)} m / ${vMax} m/s = ${fmt(tRest, 3)} s. Gesamtzeit = ${fmt(t100, 3)} s`,
    };
  },

  begegnung: (rng, level) => {
    if (level === 1) {
      const v1 = rng.int(10, 30);
      const v2 = rng.int(10, 30);
      const ab = rng.int(10, 40) * 10;
      const t = ab / (v1 + v2);
      return {
        prompt: `Zwei Fahrzeuge fahren auf einer geraden Straße aufeinander zu. Ihre Geschwindigkeiten betragen ${v1} m/s und ${v2} m/s, ihr Abstand beträgt ${ab} m. Nach wie vielen Sekunden begegnen sie sich?`,
        formulaHint: "t = Abstand / (v₁ + v₂)",
        answer: t,
        unit: "s",
        digits: 2,
        solutionHtml: `t = ${ab} m / (${v1} m/s + ${v2} m/s) = ${fmt(t, 3)} s`,
      };
    }
    const vLkw = rng.int(6, 9) * 10;
    const vPkw = vLkw + rng.int(4, 8) * 5;
    const luecke = rng.int(2, 5) * 50;
    const vorsprung = rng.int(1, 3) * 50;
    const gain = luecke + vorsprung;
    const dv = (vPkw - vLkw) / 3.6;
    const t = gain / dv;
    return {
      prompt: `Ein Pkw mit ${vPkw} km/h holt einen Lkw mit ${vLkw} km/h auf. Zu Beginn des Überholvorgangs liegt der Pkw ${luecke} m hinter dem Lkw. Wie lange dauert es, bis der Pkw ${vorsprung} m Vorsprung hat?`,
      formulaHint: "t = Δs / (v₂ − v₁), beide Geschwindigkeiten in m/s",
      answer: t,
      unit: "s",
      digits: 2,
      solutionHtml: `v₂ − v₁ = ${vPkw - vLkw} km/h = ${fmt(dv, 3)} m/s. Δs = ${luecke} m + ${vorsprung} m = ${gain} m. t = ${gain} m / ${fmt(dv, 3)} m/s = ${fmt(t, 3)} s`,
    };
  },

  fall: (rng, level) => {
    if (level === 1) {
      const h = rng.int(1, 12) * 5;
      const t = Math.sqrt((2 * h) / G_EARTH);
      return {
        prompt: `Ein Körper fällt aus ${h} m Höhe ohne Luftwiderstand aus der Ruhe. Wie lange dauert der Fall bis zum Boden?`,
        formulaHint: "t = sqrt(2 · h / g)",
        answer: t,
        unit: "s",
        digits: 2,
        solutionHtml: `t = sqrt(2 · ${h} m / 9,81 m/s²) = ${fmt(t, 3)} s`,
      };
    }
    const aZiel = rng.int(60, 100) / 10;
    const t = rng.int(10, 20) / 10;
    const h = Math.round(0.5 * aZiel * t * t * 10) / 10;
    const a = (2 * h) / (t * t);
    return {
      prompt: `Bei einem Versuch fällt eine Kugel aus ${fmt(h, 1)} m Höhe senkrecht nach unten und trifft nach ${fmt(t, 1)} s mit der Fallgeschwindigkeit 0 am Anfang auf. Berechne die Fallbeschleunigung, die dieser Versuch ergibt.`,
      formulaHint: "a = 2 · h / t² (umgestellt aus h = ½ · a · t²)",
      answer: a,
      unit: "m/s²",
      digits: 2,
      solutionHtml: `a = 2 · h / t² = 2 · ${fmt(h, 1)} m / ${fmt(t, 1)}² s² = ${fmt(a, 3)} m/s²`,
    };
  },

  wurf: (rng, level) => {
    if (level === 1) {
      const v0 = rng.int(8, 25);
      const h = rng.int(2, 20);
      const t = Math.sqrt((2 * h) / G_EARTH);
      const x = v0 * t;
      return {
        prompt: `Ein Ball wird waagrecht mit ${v0} m/s aus ${h} m Höhe abgesprungen. Wie weit kommt er bis zum Aufprall auf dem Boden (Reichweite)?`,
        formulaHint: "Fallzeit t = sqrt(2 · h / g), Reichweite x = v₀ · t",
        answer: x,
        unit: "m",
        digits: 2,
        solutionHtml: `t = sqrt(2 · ${h} m / 9,81 m/s²) = ${fmt(t, 3)} s. x = ${v0} m/s · ${fmt(t, 3)} s = ${fmt(x, 3)} m`,
      };
    }
    const t = rng.int(12, 24) / 10;
    const h = 0.5 * G_EARTH * t * t;
    return {
      prompt: `Ein Ball wird waagrecht abgesprungen und landet nach ${fmt(t, 1)} s auf dem Boden. Aus welcher Höhe wurde er abgesprungen?`,
      formulaHint: "h = ½ · g · t²",
      answer: h,
      unit: "m",
      digits: 2,
      solutionHtml: `h = ½ · 9,81 m/s² · ${fmt(t, 1)}² s² = ${fmt(h, 3)} m`,
    };
  },

  proportional: (rng, level) => {
    if (level === 1) {
      const k = rng.int(2, 20) / 10;
      const t1 = rng.int(1, 5);
      const t2 = rng.int(6, 15);
      const v1 = k * t1;
      const v2 = k * t2;
      return {
        prompt: `Eine Messreihe zeigt, dass die Geschwindigkeit proportional zur Zeit ist (v = k · t). Bei t = ${t1} s misst man v = ${fmt(v1, 2)} m/s. Welche Geschwindigkeit misst man bei t = ${t2} s?`,
        formulaHint: "v₁ / v₂ = t₁ / t₂ (direkte Proportionalität)",
        answer: v2,
        unit: "m/s",
        digits: 2,
        solutionHtml: `v₂ = v₁ · t₂ / t₁ = ${fmt(v1, 2)} m/s · ${t2} s / ${t1} s = ${fmt(v2, 3)} m/s`,
      };
    }
    const aZiel = rng.int(40, 120) / 10;
    const t1 = rng.int(10, 30) / 10;
    const t2 = rng.int(31, 60) / 10;
    const s1 = Math.round(0.5 * aZiel * t1 * t1 * 10) / 10;
    const s2 = s1 * (t2 / t1) ** 2;
    return {
      prompt: `Bei einer gleichmäßig beschleunigten Bewegung aus der Ruhe gilt s ∝ t². Für t = ${fmt(t1, 1)} s misst man s = ${fmt(s1, 1)} m. Welchen Weg misst man bei t = ${fmt(t2, 1)} s?`,
      formulaHint: "s₂ = s₁ · (t₂ / t₁)² (mit transformierten Werten)",
      answer: s2,
      unit: "m",
      digits: 2,
      solutionHtml: `s₂ = s₁ · (t₂ / t₁)² = ${fmt(s1, 1)} m · (${fmt(t2, 1)} s / ${fmt(t1, 1)} s)² = ${fmt(s2, 3)} m`,
    };
  },
};
