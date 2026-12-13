import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { fmt } from "./format";
import type { Rng } from "./rng";

const PI2 = 2 * Math.PI;
const G_EARTH = 9.81;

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

/** The exercise generators of this Etappe. */
export const generators: Partial<
  Record<CalculationKind, (rng: Rng, level: Level) => ExerciseTask>
> = {
  circular: (rng, level) => {
    if (level === 1) {
      const r = rng.int(1, 9),
        T = rng.int(2, 12),
        v = (PI2 * r) / T;
      return task(
        `Ein Karussellsitz läuft auf einer Kreisbahn mit r = ${fmt(r)} m und braucht für einen Umlauf ${fmt(T)} s. Berechne die Bahngeschwindigkeit v.`,
        v,
        "m/s",
        2,
        "v = 2π · r / T",
        `v = 2π · ${fmt(r)} m / ${fmt(T)} s = ${fmt(v, 3)} m/s.`,
      );
    }
    const n = rng.int(12, 36),
      r = rng.int(20, 80) / 2,
      f = n / 60,
      v = PI2 * r * f;
    return task(
      `Ein Windrad macht ${fmt(n)} Umdrehungen pro Minute; die Flügelspitze liegt ${fmt(r)} m von der Drehachse entfernt. Berechne die Bahngeschwindigkeit der Flügelspitze.`,
      v,
      "m/s",
      2,
      "v = 2π · r · f mit f = 1 / T",
      `f = ${fmt(n)} / 60 s = ${fmt(f, 3)} Hz. v = 2π · ${fmt(r)} m · ${fmt(f, 3)} Hz = ${fmt(v, 3)} m/s.`,
    );
  },
  centripetal: (rng, level) => {
    if (level === 1) {
      const m = rng.int(1, 20) / 10,
        v = rng.int(2, 12),
        r = rng.int(1, 10) / 2,
        f = (m * v * v) / r;
      return task(
        `Ein Körper mit m = ${fmt(m)} kg läuft mit v = ${fmt(v)} m/s auf einer Kreisbahn mit r = ${fmt(r)} m. Berechne die Zentripetalkraft F_Z.`,
        f,
        "N",
        2,
        "F_Z = m · v² / r",
        `F_Z = ${fmt(m)} kg · (${fmt(v)} m/s)² / ${fmt(r)} m = ${fmt(f, 3)} N.`,
      );
    }
    const m = rng.int(1, 20) / 10,
      r = rng.int(1, 10) / 2,
      F = rng.int(2, 40),
      v = Math.sqrt((F * r) / m);
    return task(
      `Ein Faden reißt bei einer Zugkraft von ${fmt(F)} N. An ihm kreist ein Körper mit m = ${fmt(m)} kg waagrecht auf einer Bahn mit r = ${fmt(r)} m. Bis zu welcher Bahngeschwindigkeit hält der Faden?`,
      v,
      "m/s",
      2,
      "v = √(F_Z · r / m)",
      `v = √(${fmt(F)} N · ${fmt(r)} m / ${fmt(m)} kg) = ${fmt(v, 3)} m/s.`,
    );
  },
  centriexp: (rng, level) => {
    if (level === 1) {
      const F = rng.int(2, 20) / 2,
        c = rng.int(2, 4),
        answer = F * c * c;
      return task(
        `Im Versuch misst du bei einer festen Winkelgeschwindigkeit die Radialkraft ${fmt(F)} N. Die Winkelgeschwindigkeit wird auf das ${fmt(c)}-Fache erhöht, Masse und Radius bleiben gleich. Welche Kraft misst du dann?`,
        answer,
        "N",
        2,
        "F_Z = m · ω² · r",
        `F ist proportional zu ω²: ${fmt(F)} N · ${fmt(c)}² = ${fmt(answer, 3)} N.`,
      );
    }
    const m = rng.int(1, 10) / 10,
      r = rng.int(1, 10) / 2,
      n = rng.int(2, 10),
      T = rng.int(2, 10),
      omega = (PI2 * n) / T,
      F = m * omega * omega * r;
    return task(
      `Ein Körper mit m = ${fmt(m)} kg kreist auf einer Bahn mit r = ${fmt(r)} m. Für ${fmt(n)} Umläufe braucht er ${fmt(T)} s. Welche Radialkraft muss die Aufhängung aufbringen?`,
      F,
      "N",
      2,
      "F_Z = m · ω² · r mit ω = 2π · n / T",
      `ω = 2π · ${fmt(n)} / ${fmt(T)} s = ${fmt(omega, 3)} 1/s. F_Z = ${fmt(m)} kg · (${fmt(omega, 3)} 1/s)² · ${fmt(r)} m = ${fmt(F, 3)} N.`,
    );
  },
  curve: (rng, level) => {
    if (level === 1) {
      const m = rng.int(6, 20) * 100,
        v = rng.int(3, 12) * 10,
        r = rng.int(2, 20) * 10,
        need = (m * (v / 3.6) ** 2) / r;
      return task(
        `Ein Fahrzeug mit m = ${fmt(m)} kg fährt mit ${fmt(v)} km/h durch eine ebene Kurve mit r = ${fmt(r)} m. Berechne die nötige Zentripetalkraft.`,
        need,
        "N",
        1,
        "F_Z = m · v² / r",
        `v = ${fmt(v)} km/h = ${fmt(v / 3.6, 3)} m/s. F_Z = ${fmt(m)} kg · (${fmt(v / 3.6, 3)} m/s)² / ${fmt(r)} m = ${fmt(need, 3)} N.`,
      );
    }
    const mu = rng.int(2, 10) / 10,
      r = rng.int(2, 20) * 10,
      vmax = Math.sqrt(mu * G_EARTH * r) * 3.6;
    return task(
      `Auf einer ebenen Kurve mit r = ${fmt(r)} m beträgt der Haftbeiwert ${fmt(mu)}. Mit welcher Geschwindigkeit kann ein Fahrzeug höchstens fahren, ohne zu rutschen? g = 9,81 m/s².`,
      vmax,
      "km/h",
      1,
      "v_max = √(μ · g · r)",
      `v_max = √(${fmt(mu)} · 9,81 m/s² · ${fmt(r)} m) = ${fmt(vmax / 3.6, 3)} m/s = ${fmt(vmax, 1)} km/h.`,
    );
  },
  drehzahl: (rng, level) => {
    if (level === 1) {
      const n = rng.int(2, 20) * 60,
        r = rng.int(1, 12) / 10,
        m = rng.int(1, 20) / 2,
        omega = (PI2 * n) / 60,
        F = m * omega * omega * r;
      return task(
        `Ein Bauteil mit m = ${fmt(m)} kg dreht mit ${fmt(n)} Umdrehungen pro Minute; sein Schwerpunkt liegt ${fmt(r)} m von der Drehachse. Berechne die Kraft, die die Aufhängung aufnehmen muss.`,
        F,
        "N",
        1,
        "F_Z = m · ω² · r mit ω = 2π · n / 60",
        `ω = 2π · ${fmt(n)} / 60 s = ${fmt(omega, 3)} 1/s. F_Z = ${fmt(m)} kg · (${fmt(omega, 3)} 1/s)² · ${fmt(r)} m = ${fmt(F, 3)} N.`,
      );
    }
    const F = rng.int(50, 2000),
      m = rng.int(1, 20),
      r = rng.int(1, 10) / 20,
      omega = Math.sqrt(F / (m * r)),
      nmax = (omega * 60) / PI2;
    return task(
      `Eine Aufhängung darf mit ${fmt(F)} N belastet werden. Ein Bauteil mit m = ${fmt(m)} kg hat einen Abstand von ${fmt(r)} m zur Drehachse. Bis zu welcher Drehzahl darf es laufen?`,
      nmax,
      "1/min",
      0,
      "n_max = 60 / (2π) · √(F_max / (m · r))",
      `ω_max = √(${fmt(F)} N / (${fmt(m)} kg · ${fmt(r)} m)) = ${fmt(omega, 3)} 1/s. n_max = ${fmt(omega, 3)} 1/s · 60 s / (2π) = ${fmt(nmax, 1)} 1/min.`,
    );
  },
};
