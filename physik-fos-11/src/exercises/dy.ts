import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { G_EARTH } from "../models/shared";
import { fmt } from "./format";
import type { Rng } from "./rng";

/**
 * Rechenaufgaben der Etappe "Dynamik". Level 1 ist geführt: die Werte passen
 * direkt zur Formel. Level 2 ist Transfer: eine Größe muss umgerechnet,
 * umgestellt oder in zwei Schritten bestimmt werden. Die Werte bleiben so
 * gewählt, dass keine Zahl vier Stellen überschreitet und alle Beträge in
 * der Aufgabe gesetzliche Größenordnungen haben.
 */
const rad = (grad: number): number => (grad * Math.PI) / 180;

const aufzug = (rng: Rng, level: Level): ExerciseTask => {
  const m = rng.int(8, 16) * 5;
  if (level === 1) {
    const a = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2][rng.int(0, 8)];
    const fN = m * (G_EARTH + a);
    const bewegung =
      a > 0
        ? `mit ${fmt(a, 1)} m/s² nach oben beschleunigt`
        : a < 0
          ? `mit ${fmt(-a, 1)} m/s² nach unten beschleunigt`
          : "gleichmäßig fährt";
    return {
      prompt: `Eine Person mit ${m} kg steht in einem Aufzug, der ${bewegung}. Berechne die Kraft, mit der der Kabinenboden auf die Person wirkt (g = 9,81 m/s²).`,
      formulaHint: "F_N = m · (g + a) mit g = 9,81 m/s²",
      answer: fN,
      unit: "N",
      digits: 1,
      solutionHtml: `F_N = m · (g + a) = ${m} kg · (9,81 m/s² ${a >= 0 ? "+" : "−"} ${fmt(Math.abs(a), 1)} m/s²) = ${m} · ${fmt(G_EARTH + a, 2)} = ${fmt(fN, 1)} N.\nDie Waage zeigt damit ${fmt(fN, 1)} N / 9,81 m/s² = ${fmt(fN / G_EARTH, 1)} kg.`,
    };
  }
  const a = [-1.5, -1, -0.5, 0.5, 1, 1.5][rng.int(0, 5)];
  const fN = m * (G_EARTH + a);
  return {
    prompt: `Der Aufzug zeigt für eine Person mit ${m} kg eine Bodenkraft von ${fmt(fN, 1)} N. Er beschleunigt gerade ${a > 0 ? "nach oben" : "nach unten"}. Berechne die Beschleunigung (g = 9,81 m/s²).`,
    formulaHint: "a = F_N / m − g mit g = 9,81 m/s²",
    answer: a,
    unit: "m/s²",
    digits: 1,
    solutionHtml: `F_N / m = ${fmt(fN, 1)} N / ${m} kg = ${fmt(fN / m, 2)} m/s².\na = ${fmt(fN / m, 2)} m/s² − 9,81 m/s² = ${fmt(a, 1)} m/s².`,
  };
};

const kraefteplan = (rng: Rng, level: Level): ExerciseTask => {
  const m = rng.int(6, 10) * 10;
  const alpha = rng.int(0, 12) * 5;
  if (level === 1) {
    const grenze = Math.min(
      600,
      Math.floor((0.7 * m * G_EARTH) / Math.max(Math.sin(rad(alpha)), 0.05)),
    );
    const hoechst = Math.max(Math.ceil(50 / 10), Math.floor(grenze / 10));
    const fZ = rng.int(Math.ceil(50 / 10), hoechst) * 10;
    const fN = m * G_EARTH - fZ * Math.sin(rad(alpha));
    return {
      prompt: `Eine Kiste mit ${m} kg steht auf einer waagerechten Unterlage. Sie wird mit ${fZ} N am Seil unter einem Winkel von ${alpha}° zur Waagerechten gezogen. Berechne die Normalkraft, mit der die Unterlage auf die Kiste wirkt (g = 9,81 m/s²).`,
      formulaHint: "F_N = F_G − F_Z · sin(α) mit F_G = m · g",
      answer: fN,
      unit: "N",
      digits: 1,
      solutionHtml: `F_G = m · g = ${m} kg · 9,81 m/s² = ${fmt(m * G_EARTH, 1)} N.\nDer senkrechte Anteil der Zugkraft ist F_Z · sin(${alpha}°) = ${fZ} N · ${fmt(Math.sin(rad(alpha)), 3)} = ${fmt(fZ * Math.sin(rad(alpha)), 1)} N.\nF_N = ${fmt(m * G_EARTH, 1)} N − ${fmt(fZ * Math.sin(rad(alpha)), 1)} N = ${fmt(fN, 1)} N.`,
    };
  }
  const a = rng.int(5, 35) / 10;
  const fZ = (m * a) / Math.cos(rad(alpha));
  return {
    prompt: `Eine Kiste mit ${m} kg soll auf einer waagerechten Unterlage mit ${fmt(a, 1)} m/s² beschleunigt werden. Dazu wird sie mit einem Seil gezogen, das ${alpha}° zur Waagerechten geneigt ist. Berechne die Zugkraft am Seil (g = 9,81 m/s²).`,
    formulaHint: "F_Z = m · a / cos(α)",
    answer: fZ,
    unit: "N",
    digits: 1,
    solutionHtml: `Der waagerechte Anteil der Zugkraft muss die resultierende Kraft ergeben: F_Z · cos(${alpha}°) = m · a = ${m} kg · ${fmt(a, 1)} m/s² = ${fmt(m * a, 1)} N.\nF_Z = ${fmt(m * a, 1)} N / ${fmt(Math.cos(rad(alpha)), 3)} = ${fmt(fZ, 1)} N.`,
  };
};

const reibung = (rng: Rng, level: Level): ExerciseTask => {
  const m = rng.int(2, 10) * 10;
  const mu = rng.int(1, 12) / 20;
  const fN = m * G_EARTH;
  if (level === 1) {
    const fR = mu * fN;
    return {
      prompt: `Ein Kasten mit ${m} kg wird über eine waagerechte Unterlage gezogen. Der Reibungsbeiwert beträgt ${fmt(mu, 2)}. Berechne die Reibungskraft, die beim Gleiten wirkt (g = 9,81 m/s²).`,
      formulaHint: "F_R = μ · F_N mit F_N = m · g",
      answer: fR,
      unit: "N",
      digits: 1,
      solutionHtml: `F_N = m · g = ${m} kg · 9,81 m/s² = ${fmt(fN, 1)} N.\nF_R = ${fmt(mu, 2)} · ${fmt(fN, 1)} N = ${fmt(fR, 1)} N.`,
    };
  }
  const a = rng.int(5, 30) / 10;
  const fR = mu * fN;
  const fZ = Math.round((fR + a * m) * 10) / 10;
  const aGerechnet = (fZ - fR) / m;
  return {
    prompt: `Ein Wagen mit ${m} kg wird auf einer waagerechten Straße mit ${fmt(fZ, 1)} N gezogen. Der Reibungsbeiwert beträgt ${fmt(mu, 2)}. Berechne die Beschleunigung des Wagens (g = 9,81 m/s²).`,
    formulaHint: "a = (F_Z − F_R) / m mit F_R = μ · m · g",
    answer: aGerechnet,
    unit: "m/s²",
    digits: 2,
    solutionHtml: `F_R = μ · m · g = ${fmt(mu, 2)} · ${m} kg · 9,81 m/s² = ${fmt(fR, 1)} N.\nF_res = ${fmt(fZ, 1)} N − ${fmt(fR, 1)} N = ${fmt(fZ - fR, 1)} N.\na = ${fmt(fZ - fR, 1)} N / ${m} kg = ${fmt(aGerechnet, 2)} m/s².`,
  };
};

const ebene = (rng: Rng, level: Level): ExerciseTask => {
  const m = rng.int(10, 100) * 10;
  const alpha = rng.int(1, 7) * 5;
  if (level === 1) {
    const fPar = (m * G_EARTH * Math.sin(rad(alpha))) / 1000;
    return {
      prompt: `Ein Wagen mit ${m} kg steht auf einer Straße, die ${alpha}° ansteigt. Berechne die Hangabtriebskraft, also den Anteil der Gewichtskraft, der den Wagen den Hang hinunter zieht (g = 9,81 m/s²).`,
      formulaHint: "F_par = m · g · sin(α)",
      answer: fPar,
      unit: "kN",
      digits: 2,
      solutionHtml: `F_par = m · g · sin(${alpha}°) = ${m} kg · 9,81 m/s² · ${fmt(Math.sin(rad(alpha)), 3)} = ${fmt(fPar, 3)} kN.\nDer senkrechte Anteil der Gewichtskraft ist die Normalkraft: F_N = m · g · cos(${alpha}°) = ${fmt((m * G_EARTH * Math.cos(rad(alpha))) / 1000, 3)} kN.`,
    };
  }
  const mu = rng.int(1, 8) / 20;
  const fPar = (m * G_EARTH * Math.sin(rad(alpha))) / 1000;
  const fN = (m * G_EARTH * Math.cos(rad(alpha))) / 1000;
  const fR = mu * fN;
  const fMin = fPar + fR;
  return {
    prompt: `Ein Wagen mit ${m} kg soll eine Straße hinauffahren, die ${alpha}° ansteigt. Der Reibungsbeiwert der Reifen beträgt ${fmt(mu, 2)}. Berechne die Motorkraft, die mindestens nötig ist, damit der Wagen gleichmäßig bergauf fährt (g = 9,81 m/s²).`,
    formulaHint: "F_Ant,min = m · g · (sin(α) + μ · cos(α))",
    answer: fMin,
    unit: "kN",
    digits: 2,
    solutionHtml: `F_par = m · g · sin(${alpha}°) = ${fmt(fPar, 3)} kN.\nF_N = m · g · cos(${alpha}°) = ${fmt(fN, 3)} kN, damit F_R = μ · F_N = ${fmt(mu, 2)} · ${fmt(fN, 3)} kN = ${fmt(fR, 3)} kN.\nF_Ant,min = ${fmt(fPar, 3)} kN + ${fmt(fR, 3)} kN = ${fmt(fMin, 3)} kN.`,
  };
};

const stoss = (rng: Rng, level: Level): ExerciseTask => {
  if (level === 1) {
    const m = rng.int(2, 50) / 10;
    const v1 = rng.int(-12, 10);
    const dv = rng.int(2, 20);
    const v2 = v1 + dv;
    const dp = m * dv;
    return {
      prompt: `Ein Körper mit ${fmt(m, 1)} kg ändert beim Zusammenstoß seine Geschwindigkeit von ${fmt(v1)} m/s auf ${fmt(v2)} m/s. Berechne die Änderung seines Impulses.`,
      formulaHint: "Δp = m · Δv",
      answer: dp,
      unit: "N·s",
      digits: 2,
      solutionHtml: `Δv = ${fmt(v2)} m/s − (${fmt(v1)} m/s) = ${dv} m/s.\nΔp = m · Δv = ${fmt(m, 1)} kg · ${dv} m/s = ${fmt(dp, 2)} N·s.`,
    };
  }
  const m1 = rng.int(2, 15) / 10;
  // Der zweite Ball muss schwerer sein: Nur dann nimmt die kinetische Energie
  // ab, wenn der erste Ball liegen bleibt.
  const m2 = m1 + rng.int(1, 30) / 10;
  const v1 = rng.int(2, 12);
  const v2 = (m1 * v1) / m2;
  return {
    prompt: `Ein Ball mit ${fmt(m1, 1)} kg prallt mit ${v1} m/s auf einen ruhenden Ball mit ${fmt(m2, 1)} kg. Der erste Ball bleibt nach dem Stoß liegen. Berechne die Geschwindigkeit des zweiten Balls direkt nach dem Stoß.`,
    formulaHint: "p₁ = p₂ → v₂ = m₁ · v₁ / m₂",
    answer: v2,
    unit: "m/s",
    digits: 2,
    solutionHtml: `Der Impuls bleibt erhalten: m₁ · v₁ = m₂ · v₂.\nv₂ = ${fmt(m1, 1)} kg · ${v1} m/s / ${fmt(m2, 1)} kg = ${fmt(v2, 2)} m/s.\nDabei nimmt die kinetische Energie ab, der Stoß ist also unelastisch.`,
  };
};

const knautsch = (rng: Rng, level: Level): ExerciseTask => {
  if (level === 1) {
    const m = rng.int(5, 80) * 10;
    const v = rng.int(3, 15);
    const s = rng.int(4, 40) / 20;
    const a = (v * v) / (2 * s);
    const f = m * a;
    return {
      prompt: `Ein Körper mit ${m} kg prallt mit ${v} m/s gegen ein festes Hindernis und wird dabei auf einem Weg von ${fmt(s, 2)} m auf null abgebremst. Berechne die Bremskraft.`,
      formulaHint: "a = v² / (2 · s), F = m · a",
      answer: f / 1000,
      unit: "kN",
      digits: 1,
      solutionHtml: `a = v² / (2 · s) = (${v} m/s)² / (2 · ${fmt(s, 2)} m) = ${fmt(v * v, 0)} / ${fmt(2 * s, 2)} = ${fmt(a, 1)} m/s².\nF = m · a = ${m} kg · ${fmt(a, 1)} m/s² = ${fmt(f / 1000, 1)} kN.`,
    };
  }
  const m = rng.int(20, 80) * 10;
  const vKmh = rng.int(6, 14) * 5;
  const s = rng.int(4, 40) / 20;
  const v = vKmh / 3.6;
  const a = (v * v) / (2 * s);
  const f = m * a;
  const fK = Math.round(f / 10) / 100;
  const vGerechnet = Math.sqrt((2 * fK * 1000 * s) / m);
  return {
    prompt: `Ein Körper mit ${m} kg prallt auf ein Hindernis und wird dabei über einen Weg von ${fmt(s, 2)} m abgebremst. Die Bremskraft beträgt ${fmt(fK, 1)} kN. Berechne die Geschwindigkeit, mit der der Körper aufgetroffen ist.`,
    formulaHint: "a = F / m und v = √(2 · a · s)",
    answer: vGerechnet * 3.6,
    unit: "km/h",
    digits: 1,
    solutionHtml: `a = F / m = ${fmt(fK, 1)} kN / ${m} kg = ${fmt(fK, 1)} · 1000 N / ${m} kg = ${fmt((fK * 1000) / m, 1)} m/s².\nv = √(2 · a · s) = √(2 · ${fmt((fK * 1000) / m, 1)} m/s² · ${fmt(s, 2)} m) = ${fmt(vGerechnet, 2)} m/s.\nMit 3,6 sind das ${fmt(vGerechnet * 3.6, 1)} km/h.`,
  };
};

export const generators: Partial<
  Record<CalculationKind, (rng: Rng, level: Level) => ExerciseTask>
> = {
  aufzug,
  kraefteplan,
  reibung,
  ebene,
  stoss,
  knautsch,
};
