import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { fmt } from "./format";
import type { Rng } from "./rng";

const task = (
  prompt: string,
  answer: number,
  unit: string,
  digits: number,
  formulaHint: string,
  solutionHtml: string,
): ExerciseTask => ({ prompt, answer, unit, digits, formulaHint, solutionHtml });

/** The exercise generators of this Etappe. */
export const generators: Partial<
  Record<CalculationKind, (rng: Rng, level: Level) => ExerciseTask>
> = {
  ausgleich: (rng, level) => {
    if (level === 1) {
      const v = rng.int(2, 12) / 2,
        t1 = rng.int(1, 5) / 2,
        t2 = t1 + rng.int(2, 6) / 2,
        s1 = Number((v * t1 * (1 + 0.02 * (rng.int(0, 20) - 10) / 10)).toFixed(3)),
        s2 = Number((v * t2 * (1 + 0.02 * (rng.int(0, 20) - 10) / 10)).toFixed(3)),
        steigung = (s2 - s1) / (t2 - t1);
      return task(
        `Eine Messreihe einer gleichförmigen Bewegung enthält die beiden Messpunkte t = ${fmt(t1)} s mit s = ${fmt(s1)} m und t = ${fmt(t2)} s mit s = ${fmt(s2)} m. Bestimme die Steigung der Ausgleichsgeraden, also die Proportionalitätskonstante der Geschwindigkeit.`,
        steigung,
        "m/s",
        2,
        "v = Δs / Δt",
        `Δs = ${fmt(s2)} m − ${fmt(s1)} m = ${fmt(s2 - s1, 3)} m. Δt = ${fmt(t2)} s − ${fmt(t1)} s = ${fmt(t2 - t1)} s. v = ${fmt(s2 - s1, 3)} m / ${fmt(t2 - t1)} s = ${fmt(steigung, 3)} m/s.`,
      );
    }
    const a = rng.int(6, 20) / 10,
      t1 = rng.int(2, 8) / 4,
      t2 = t1 + rng.int(4, 10) / 4,
      s1 = Number(
        (0.5 * a * t1 * t1 * (1 + 0.02 * (rng.int(0, 20) - 10) / 10)).toFixed(3),
      ),
      s2 = Number(
        (0.5 * a * t2 * t2 * (1 + 0.02 * (rng.int(0, 20) - 10) / 10)).toFixed(3),
      ),
      k = (s2 - s1) / (t2 * t2 - t1 * t1),
      beschleunigung = 2 * k;
    return task(
      `Eine Messreihe einer gleichmäßig beschleunigten Bewegung aus der Ruhe enthält die Messpunkte t = ${fmt(t1)} s mit s = ${fmt(s1)} m und t = ${fmt(t2)} s mit s = ${fmt(s2)} m. Trage den Weg über dem Quadrat der Zeit auf, bestimme die Proportionalitätskonstante k und gib die Beschleunigung an.`,
      beschleunigung,
      "m/s²",
      2,
      "k = Δs / Δ(t²); a = 2 · k",
      `t₁² = ${fmt(t1 * t1, 3)} s², t₂² = ${fmt(t2 * t2, 3)} s². Δs = ${fmt(s2 - s1, 3)} m, Δ(t²) = ${fmt(t2 * t2 - t1 * t1, 3)} s². k = ${fmt(s2 - s1, 3)} m / ${fmt(t2 * t2 - t1 * t1, 3)} s² = ${fmt(k, 3)} m/s². Aus s = ½ · a · t² folgt a = 2 · k = ${fmt(beschleunigung, 3)} m/s².`,
    );
  },
  messgeraet: (rng, level) => {
    if (level === 1) {
      const bereich = rng.int(4, 10),
        teilung = [0.1, 0.2, 0.5, 1][rng.int(0, 3)]!,
        ableswert = (rng.int(2, Math.round(bereich / teilung) - 2) + 0.5) * teilung,
        relativ = (teilung / 2 / ableswert) * 100;
      return task(
        `Ein analoger Kraftmesser reicht von 0 N bis ${fmt(bereich)} N und hat eine Teilung von ${fmt(teilung)} N. Der Zeiger steht bei ${fmt(ableswert)} N. Bestimme die relative Unsicherheit dieses Ablesewerts in Prozent.`,
        relativ,
        "%",
        2,
        "Ableseunsicherheit = halbe Teilung; relative Unsicherheit = Δx / x",
        `Die Ableseunsicherheit ist die halbe Teilung: ${fmt(teilung / 2)} N. Die relative Unsicherheit beträgt ${fmt(teilung / 2)} N / ${fmt(ableswert)} N = ${fmt(relativ / 100, 4)}, also ${fmt(relativ, 2)} %.`,
      );
    }
    const wert = rng.int(20, 100) * 5,
      stelle = [1, 2, 5][rng.int(0, 2)]!,
      anteil = (stelle / 2 / wert) * 100;
    return task(
      `Ein digitales Kraftmessgerät zeigt einen Wert von ${fmt(wert)} N; der letzte Stellenwert der Anzeige beträgt ${fmt(stelle / 1000, 3)} kN. Berechne die relative Unsicherheit dieser digitalen Anzeige in Prozent.`,
      anteil,
      "%",
      2,
      "Unsicherheit = halber letzter Stellenwert; relative Unsicherheit = Δx / x",
      `Der letzte Stellenwert ${fmt(stelle / 1000, 3)} kN entspricht ${fmt(stelle)} N, die halbe Stelle ist ${fmt(stelle / 2)} N. Die relative Unsicherheit beträgt ${fmt(stelle / 2)} N / ${fmt(wert)} N = ${fmt(anteil / 100, 4)}, also ${fmt(anteil, 2)} %.`,
    );
  },
  unsicherheit: (rng, level) => {
    if (level === 1) {
      const a = rng.int(2, 20),
        da = rng.int(1, 5) / 10,
        b = rng.int(2, 10) / 2,
        db = rng.int(1, 5) / 10,
        dx = b * da + a * db;
      return task(
        `Aus einer gemessenen Länge a = ${fmt(a)} m mit der Messunsicherheit Δa = ${fmt(da)} m und einer gemessenen Zeit b = ${fmt(b)} s mit der Messunsicherheit Δb = ${fmt(db)} s wird das Produkt x = a · b gebildet. Schätze die maximale Abweichung von x ab.`,
        dx,
        "m·s",
        2,
        "Δx_max = |b| · Δa + |a| · Δb",
        `x = ${fmt(a)} m · ${fmt(b)} s = ${fmt(a * b)} m·s. Δx_max = ${fmt(b)} s · ${fmt(da)} m + ${fmt(a)} m · ${fmt(db)} s = ${fmt(b * da, 3)} m·s + ${fmt(a * db, 3)} m·s = ${fmt(dx, 3)} m·s.`,
      );
    }
    const s = rng.int(4, 30) / 2,
      ds = rng.int(1, 6) / 10,
      t = rng.int(2, 20) / 2,
      dt = rng.int(1, 4) / 10,
      v = s / t,
      dv = v * (ds / s + dt / t);
    return task(
      `Eine Wegstrecke von ${fmt(s)} m wird mit der Unsicherheit Δs = ${fmt(ds)} m gemessen, die Zeit mit ${fmt(t)} s und der Unsicherheit Δt = ${fmt(dt)} s. Bestimme die maximale Abweichung der Geschwindigkeit v = s / t.`,
      dv,
      "m/s",
      2,
      "v = s / t; Δv_max = |v| · (Δs / s + Δt / t)",
      `v = ${fmt(s)} m / ${fmt(t)} s = ${fmt(v, 3)} m/s. Die relativen Unsicherheiten betragen ${fmt(ds)} m / ${fmt(s)} m = ${fmt(ds / s, 4)} und ${fmt(dt)} s / ${fmt(t)} s = ${fmt(dt / t, 4)}. Δv_max = ${fmt(v, 3)} m/s · ${fmt(ds / s + dt / t, 4)} = ${fmt(dv, 3)} m/s.`,
    );
  },
  regression: (rng, level) => {
    if (level === 1) {
      const b0 = rng.int(0, 20) / 10,
        b1 = rng.int(1, 40) / 10;
      return task(
        `Eine Regression der Geschwindigkeit über der Zeit ergibt die Gerade v(t) = ${fmt(b0)} m/s + ${fmt(b1)} m/s² · t. Bestimme die Beschleunigung des Körpers.`,
        b1,
        "m/s²",
        2,
        "a = Steigung der v-t-Geraden",
        `Die Steigung der Geraden ist der Koeffizient von t: a = ${fmt(b1)} m/s². Der Abschnitt ${fmt(b0)} m/s ist die Geschwindigkeit zur Zeit t = 0 s.`,
      );
    }
    const c2 = rng.int(4, 30) / 10,
      cm = c2 * 100;
    return task(
      `Eine Regression des Weges über der Zeit ergibt die Parabel s(t) = ${fmt(cm, 1)} cm/s² · t². Bestimme die Beschleunigung des Körpers in m/s².`,
      2 * c2,
      "m/s²",
      2,
      "a = 2 · (Koeffizient von t²); 100 cm/s² = 1 m/s²",
      `Der Koeffizient von t² beträgt ${fmt(cm, 1)} cm/s² = ${fmt(c2)} m/s². Er ist die halbe Beschleunigung, also a = 2 · ${fmt(c2)} m/s² = ${fmt(2 * c2, 3)} m/s².`,
    );
  },
  videoanalyse: (rng, level) => {
    if (level === 1) {
      const fps = [25, 30, 50, 60][rng.int(0, 3)]!,
        dx = rng.int(4, 40) / 100,
        v = dx * fps;
      return task(
        `Ein Film wurde mit ${fmt(fps)} Bildern pro Sekunde aufgenommen. Zwischen zwei aufeinanderfolgenden Bildern verschiebt sich der markierte Punkt des Balls um ${fmt(dx, 3)} m. Bestimme die Geschwindigkeit, die der Film zeigt.`,
        v,
        "m/s",
        2,
        "Δt = 1 / f; v = Δx / Δt",
        `Zwischen zwei Bildern liegen Δt = 1 / ${fmt(fps)} s = ${fmt(1 / fps, 4)} s. v = ${fmt(dx, 3)} m / ${fmt(1 / fps, 4)} s = ${fmt(v, 3)} m/s.`,
      );
    }
    const fps = [25, 30, 50, 60][rng.int(0, 3)]!,
      bilder = rng.int(5, 40),
      dt = bilder / fps,
      v1 = rng.int(4, 20) / 2,
      dv = rng.int(1, 10) / 2,
      v2 = v1 - dv,
      a = (v2 - v1) / dt,
      masse = 0.45,
      f = masse * Math.abs(a);
    return task(
      `In einer Videoanalyse ändert sich die vertikale Geschwindigkeit eines Balls zwischen Bild 10 und Bild ${fmt(10 + bilder)} von ${fmt(v1)} m/s auf ${fmt(v2)} m/s. Die Bildrate beträgt ${fmt(fps)} Bilder pro Sekunde, die Masse des Balls beträgt ${fmt(masse)} kg. Bestimme die Beschleunigung und die Kraft auf den Ball.`,
      f,
      "N",
      2,
      "Δt = (Bildzahl-Differenz) / Bildrate; a = Δv / Δt; F = m · a",
      `Die Zeitdifferenz beträgt Δt = ${fmt(bilder)} / ${fmt(fps)} s = ${fmt(dt, 4)} s. a = (${fmt(v2)} m/s − ${fmt(v1)} m/s) / ${fmt(dt, 4)} s = ${fmt(a, 3)} m/s². Die Kraft ist F = m · a = ${fmt(masse)} kg · ${fmt(Math.abs(a), 3)} m/s² = ${fmt(f, 3)} N.`,
    );
  },
};
