import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import {
  C_LIGHT,
  E_CHARGE,
  EPS0,
  H_PLANCK,
  K_COULOMB,
  M_E,
  MU0,
  acFilterState,
  braggReflection,
  daqSampling,
  deflectionTrajectory,
  dipoleState,
  doubleSlitState,
  generatorPeak,
  gratingDiffraction,
  hallSensor,
  helmholtzAxis,
  lcMechAnalogy,
  lorentzOrbit,
  malusLaw,
  massSpecState,
  multiSlitIntensity,
  rcRegressionData,
  singleSlitIntensity,
  structureUncertainty,
  wavePhasorSum,
} from "../models";
import { fmt } from "./format";
import type { Rng } from "./rng";

const PI2 = 2 * Math.PI;

/**
 * Level 1 ist geführt (Werte passen direkt zur Grundgleichung).
 * Level 2 verlangt Transfer: Umstellen, Einheitenumrechnung oder Verknüpfen zweier Schritte.
 */
export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
  const a = rng.int(2, 8);
  const b = rng.int(2, 6);
  const c = rng.int(2, 5);
  const task = (
    prompt: string,
    answer: number,
    unit: string,
    formula: string,
    solution: string,
    digits = 3,
  ): ExerciseTask => ({
    prompt,
    answer,
    unit,
    digits,
    tolerance: 0.015,
    formulaHint: formula,
    solutionHtml: solution,
  });

  switch (kind) {
    case "efield": {
      const qMicro = a;
      const eKvm = b * 10;
      const fMn = qMicro * eKvm;
      const fMn2 = a * 4;
      const eKvm2 = (fMn2 * 10) / c;
      return level === 1
        ? task(
            `Eine Probeladung von q = ${qMicro} µC befindet sich in einem elektrischen Feld der Stärke E = ${eKvm} kV/m. Berechne die wirkende elektrische Kraft in Millinewton.`,
            fMn,
            "mN",
            "F_el = q · E",
            `${qMicro} · 10⁻⁶ C · ${eKvm} · 10³ V/m = ${fmt(fMn * 1e-3, 4)} N = ${fmt(fMn, 3)} mN.`,
          )
        : task(
            `Auf eine Probeladung von q = ${fmt(c * 0.1, 1)} µC wirkt im homogenen Feld eine elektrische Kraft von ${fmt(fMn2, 1)} mN. Wie groß ist die elektrische Feldstärke in kV/m?`,
            eKvm2,
            "kV/m",
            "E = F_el / q",
            `E = (${fmt(fMn2, 1)} · 10⁻³ N) / (${fmt(c * 0.1, 1)} · 10⁻⁶ C) = ${fmt(eKvm2 * 1e3, 1)} V/m = ${fmt(eKvm2, 3)} kV/m.`,
          );
    }

    case "coulomb": {
      const q1 = a;
      const q2 = b;
      const rCm = c * 10;
      const rM = rCm / 100;
      const f1 = (K_COULOMB * q1 * 1e-6 * q2 * 1e-6) / (rM * rM);
      const e2Kvm = (K_COULOMB * q1 * 1e-6) / (rM * rM) / 1000;
      return level === 1
        ? task(
            `Zwei Punktladungen q₁ = ${q1} µC und q₂ = ${q2} µC haben im Vakuum den Abstand r = ${rCm} cm. Berechne den Betrag der Coulomb-Kraft.`,
            f1,
            "N",
            "F_C = (1 / (4π·ε₀)) · (q₁ · q₂) / r²",
            `F_C = 8,988 · 10⁹ · (${q1} · 10⁻⁶ · ${q2} · 10⁻⁶) / ${fmt(rM, 2)}² = ${fmt(f1, 3)} N.`,
          )
        : task(
            `Eine einzelne Punktladung q = ${q1} µC erzeugt im Abstand r = ${rCm} cm ein Radialfeld. Berechne die elektrische Feldstärke E dort in kV/m.`,
            e2Kvm,
            "kV/m",
            "E = (1 / (4π·ε₀)) · q / r²",
            `E = 8,988 · 10⁹ · (${q1} · 10⁻⁶) / ${fmt(rM, 2)}² = ${fmt(e2Kvm * 1000, 1)} V/m = ${fmt(e2Kvm, 3)} kV/m.`,
          );
    }

    case "capacitor": {
      const areaCm2 = a * 50;
      const dMm = b;
      const uV = c * 100;
      const capPf = (EPS0 * (areaCm2 * 1e-4)) / (dMm * 1e-3) * 1e12;
      const wMicroJ = 0.5 * capPf * 1e-12 * uV * uV * 1e6;
      const wAfterDouble = wMicroJ * 2;
      return level === 1
        ? task(
            `Ein Plattenkondensator hat die Fläche A = ${areaCm2} cm² und den Plattenabstand d = ${dMm} mm (Luft). Berechne seine Kapazität in Picofarad.`,
            capPf,
            "pF",
            "C = ε₀ · A / d",
            `C = 8,854 · 10⁻¹² · ${fmt(areaCm2 * 1e-4, 4)} m² / ${fmt(dMm * 1e-3, 4)} m = ${fmt(capPf, 3)} pF.`,
          )
        : task(
            `Der Plattenkondensator (A = ${areaCm2} cm², d = ${dMm} mm) wird auf U = ${uV} V geladen, von der Quelle getrennt und der Abstand anschließend verdoppelt. Welche Feldenergie in µJ ist danach gespeichert?`,
            wAfterDouble,
            "µJ",
            "Q konstant → W_el = Q² / (2·C) verdoppelt sich bei Halbierung von C",
            `Anfangsenergie W₀ = 0,5 · C · U² = ${fmt(wMicroJ, 3)} µJ. Bei konstantem Q verdoppelt sich W_el auf ${fmt(wAfterDouble, 3)} µJ.`,
          );
    }

    case "dielectric": {
      const cap0Pf = a * 20;
      const er = b * 0.5 + 1;
      const capPf = cap0Pf * er;
      const u0 = c * 100;
      const uAfter = u0 / er;
      return level === 1
        ? task(
            `Ein luftgefüllter Plattenkondensator hat die Kapazität C₀ = ${cap0Pf} pF. Er wird vollständig mit einem Dielektrikum der Zahl ε_r = ${fmt(er, 1)} gefüllt. Welche Kapazität in pF entsteht?`,
            capPf,
            "pF",
            "C = ε_r · C₀",
            `C = ${fmt(er, 1)} · ${cap0Pf} pF = ${fmt(capPf, 3)} pF.`,
          )
        : task(
            `Ein Plattenkondensator (C₀ = ${cap0Pf} pF) wird auf U₀ = ${u0} V aufgeladen und dann von der Quelle getrennt. Anschließend schiebt man ein Dielektrikum mit ε_r = ${fmt(er, 1)} vollständig hinein. Welche Spannung liegt danach an?`,
            uAfter,
            "V",
            "Q = C₀ · U₀ bleibt konstant → U = U₀ / ε_r",
            `Da Q konstant bleibt und C sich um ${fmt(er, 1)} vergrößert, sinkt U = ${u0} V / ${fmt(er, 1)} = ${fmt(uAfter, 3)} V.`,
          );
    }

    case "rc": {
      const rKohm = a * 10;
      const cMicro = b * 10;
      const tau = rKohm * 1e3 * (cMicro * 1e-6);
      const u0 = c * 2;
      const iAtTauMa = ((u0 / (rKohm * 1e3)) * Math.exp(-1)) * 1000;
      return level === 1
        ? task(
            `Ein Kondensator mit C = ${cMicro} µF wird über einen Widerstand R = ${rKohm} kΩ entladen. Berechne die Zeitkonstante τ des RC-Glieds in Sekunden.`,
            tau,
            "s",
            "τ = R · C",
            `τ = ${rKohm} · 10³ Ω · ${cMicro} · 10⁻⁶ F = ${fmt(tau, 3)} s.`,
          )
        : task(
            `Ein auf U₀ = ${u0} V geladener Kondensator (C = ${cMicro} µF) entlädt sich über R = ${rKohm} kΩ. Welche Stromstärke in mA fließt genau nach einer Zeitkonstanten t = τ?`,
            iAtTauMa,
            "mA",
            "I(t) = (U₀ / R) · e^(−t / τ)",
            `I₀ = ${u0} V / ${rKohm} kΩ = ${fmt((u0 / rKohm), 3)} mA; nach t = τ gilt I(τ) = I₀ / e = ${fmt(iAtTauMa, 3)} mA.`,
          );
    }

    case "rcdgl": {
      const tau = a * 0.5;
      const u0 = b * 2;
      const t = c * 0.5;
      const uT = u0 * Math.exp(-t / tau);
      const slope = -u0 / tau;
      return level === 1
        ? task(
            `Für eine Kondensatorentladung mit U₀ = ${u0} V gilt die Zeitkonstante τ = ${fmt(tau, 1)} s. Berechne die Spannung U(t) zum Zeitpunkt t = ${fmt(t, 1)} s.`,
            uT,
            "V",
            "U(t) = U₀ · e^(−t / τ)",
            `U(${fmt(t, 1)} s) = ${u0} V · e^(−${fmt(t, 1)} / ${fmt(tau, 1)}) = ${fmt(uT, 3)} V.`,
          )
        : task(
            `Beim Entladen eines Kondensators (U₀ = ${u0} V, τ = ${fmt(tau, 1)} s) lautet die Differentialgleichung dU/dt = −U / τ. Berechne die Änderungsrate dU/dt in V/s ganz zu Beginn bei t = 0.`,
            slope,
            "V/s",
            "dU/dt = −U(0) / τ",
            `Bei t = 0 ist U(0) = ${u0} V, also dU/dt = −${u0} V / ${fmt(tau, 1)} s = ${fmt(slope, 3)} V/s.`,
          );
    }

    case "potential": {
      const uV = a * 40;
      const dCm = b * 2;
      const eKvm = uV / (dCm / 100) / 1000;
      const qMicro = c;
      const deltaPhi = (uV * b) / 8;
      const wMj = qMicro * 1e-6 * deltaPhi * 1e3;
      return level === 1
        ? task(
            `Zwischen zwei parallelen Platten im Abstand d = ${dCm} cm liegt die Spannung U = ${uV} V an. Berechne die elektrische Feldstärke im Innenraum in kV/m.`,
            eKvm,
            "kV/m",
            "E = U / d",
            `E = ${uV} V / ${fmt(dCm / 100, 2)} m = ${fmt(eKvm * 1000, 1)} V/m = ${fmt(eKvm, 3)} kV/m.`,
          )
        : task(
            `Eine Probeladung q = ${qMicro} µC wird im elektrischen Feld zwischen zwei Äquipotentiallinien mit der Potentialdifferenz Δφ = ${fmt(deltaPhi, 1)} V verschoben. Welche Arbeit in mJ wird dabei umgesetzt?`,
            wMj,
            "mJ",
            "W = q · Δφ = q · U",
            `W = ${qMicro} · 10⁻⁶ C · ${fmt(deltaPhi, 1)} V = ${fmt(wMj * 1e-3, 5)} J = ${fmt(wMj, 3)} mJ.`,
          );
    }

    case "relparticle": {
      const uKv = a * 20;
      const ekinEv = uKv * 1000;
      const gamma = 1 + (E_CHARGE * uKv * 1e3) / (M_E * C_LIGHT * C_LIGHT);
      const beta = Math.sqrt(1 - 1 / (gamma * gamma));
      const pRelScaled = (gamma * M_E * beta * C_LIGHT) / 1e-22;
      return level === 1
        ? task(
            `Ein Elektron wird aus der Ruhe durch U_B = ${uKv} kV beschleunigt. Berechne seine kinetische Energie in keV (Zahlenwert wie kV, nutze die Definition des eV).`,
            uKv,
            "keV",
            "E_kin = e · U_B",
            `Mit q = 1 e beträgt die Energie ${uKv} keV (entspricht ${fmt((ekinEv * E_CHARGE) * 1e15, 3)} fJ).`,
          )
        : task(
            `Ein Elektron erreicht nach Durchlaufen der Spannung U_B = ${uKv} kV den Lorentzfaktor γ = ${fmt(gamma, 4)}. Berechne seinen relativistischen Impuls in Einheiten von 10⁻²² kg·m/s.`,
            pRelScaled,
            "10⁻²² kg·m/s",
            "v = c · √(1 − 1/γ²), p = γ · m_e · v",
            `β = ${fmt(beta, 4)} ⇒ v = ${fmt(beta * C_LIGHT * 1e-8, 3)} · 10⁸ m/s ⇒ p = γ · m_e · v = ${fmt(pRelScaled, 3)} · 10⁻²² kg·m/s.`,
          );
    }

    case "deflection": {
      const ubKv = b;
      const uyV = a * 30;
      const dCm = c;
      const lCm = 8;
      const tr = deflectionTrajectory(ubKv, uyV, dCm, lCm);
      const ayScale = tr.ay / 1e13;
      return level === 1
        ? task(
            `Elektronen treten senkrecht mit v_x in ein Querfeld der Spannung U_y = ${uyV} V und Plattenabstand d = ${dCm} cm ein. Berechne den Betrag der Querbeschleunigung a_y in 10¹³ m/s².`,
            ayScale,
            "10¹³ m/s²",
            "a_y = e · U_y / (m_e · d)",
            `a_y = (1,602 · 10⁻¹⁹ · ${uyV}) / (9,109 · 10⁻³¹ · ${fmt(dCm / 100, 2)}) = ${fmt(ayScale, 3)} · 10¹³ m/s².`,
          )
        : task(
            `Elektronen (U_B = ${ubKv} kV) durchfliegen einen Plattenkondensator der Länge l = ${lCm} cm, Abstand d = ${dCm} cm und Ablenkspannung U_y = ${uyV} V. Wie groß ist die seitliche Auslenkung y am Plattenende in cm?`,
            tr.yEnd * 100,
            "cm",
            "y = U_y · l² / (4 · U_B · d)",
            `y = (${uyV} V · 0,08² m²) / (4 · ${ubKv * 1000} V · ${fmt(dCm / 100, 2)} m) = ${fmt(tr.yEnd * 100, 3)} cm.`,
          );
    }

    case "solenoid": {
      const N = a * 100;
      const lCm = b * 10;
      const I = c * 0.5;
      const B_mT = MU0 * (N / (lCm / 100)) * I * 1000;
      const bTargetMt = a * 2;
      const iNeeded = (bTargetMt * 1e-3 * (lCm / 100)) / (MU0 * N);
      return level === 1
        ? task(
            `Eine lange Luftspule (l = ${lCm} cm, N = ${N} Windungen) wird vom Strom I = ${fmt(I, 1)} A durchflossen. Berechne die magnetische Flussdichte B im Innern in mT.`,
            B_mT,
            "mT",
            "B = μ₀ · (N / l) · I",
            `B = 4π · 10⁻⁷ · (${N} / ${fmt(lCm / 100, 2)} m) · ${fmt(I, 1)} A = ${fmt(B_mT, 3)} mT.`,
          )
        : task(
            `Eine Luftspule mit l = ${lCm} cm und N = ${N} Windungen soll im Innern genau B = ${bTargetMt} mT erzeugen. Welche Stromstärke I ist dafür nötig?`,
            iNeeded,
            "A",
            "I = B · l / (μ₀ · N)",
            `I = (${bTargetMt} · 10⁻³ T · ${fmt(lCm / 100, 2)} m) / (4π · 10⁻⁷ · ${N}) = ${fmt(iNeeded, 3)} A.`,
          );
    }

    case "lorentz": {
      const ubV = a * 50;
      const bMt = b * 0.5;
      const orb = lorentzOrbit(ubV, bMt);
      const rCm = orb.r * 100;
      const eDivM = ((2 * ubV) / ((bMt * 1e-3) ** 2 * orb.r ** 2)) / 1e11;
      return level === 1
        ? task(
            `Ein Elektron wird mit U_B = ${ubV} V beschleunigt und tritt senkrecht in ein homogenes Magnetfeld B = ${fmt(bMt, 1)} mT ein. Berechne den Bahnradius im Fadenstrahlrohr in cm.`,
            rCm,
            "cm",
            "v = √(2·e·U_B / m_e), r = m_e · v / (e · B)",
            `v = ${fmt(orb.v * 1e-6, 3)} · 10⁶ m/s ⇒ r = ${fmt(rCm, 3)} cm.`,
          )
        : task(
            `Im Fadenstrahlrohr misst man bei U_B = ${ubV} V und B = ${fmt(bMt, 1)} mT einen Bahnradius von r = ${fmt(rCm, 2)} cm. Berechne daraus die spezifische Ladung e / m_e in 10¹¹ C/kg.`,
            eDivM,
            "10¹¹ C/kg",
            "e / m_e = 2 · U_B / (B² · r²)",
            `e / m_e = (2 · ${ubV}) / ((${fmt(bMt, 1)} · 10⁻³)² · (${fmt(orb.r, 4)})²) = ${fmt(eDivM, 3)} · 10¹¹ C/kg.`,
          );
    }

    case "massspec": {
      const eKvm = a * 5;
      const b1Mt = b * 25;
      const b2Mt = c * 50;
      const massU = 12 + b;
      const st = massSpecState(eKvm, b1Mt, b2Mt, massU);
      return level === 1
        ? task(
            `In einem Wien-Filter stehen E = ${eKvm} kV/m und B₁ = ${b1Mt} mT senkrecht aufeinander. Welche Geschwindigkeit v₀ in km/s passieren Ionen unabgelenkt?`,
            st.v0 / 1000,
            "km/s",
            "v₀ = E / B₁",
            `v₀ = ${eKvm * 1000} V/m / ${fmt(b1Mt * 1e-3, 3)} T = ${fmt(st.v0, 0)} m/s = ${fmt(st.v0 / 1000, 3)} km/s.`,
          )
        : task(
            `Ionen der Masse ${massU} u (einfach geladen) treten mit v₀ = ${fmt(st.v0 / 1000, 1)} km/s aus dem Wien-Filter senkrecht in ein zweites Magnetfeld B₂ = ${b2Mt} mT ein. Berechne den Radius ihrer Halbkreisbahn in cm.`,
            st.r * 100,
            "cm",
            "r = m · v₀ / (e · B₂)",
            `m = ${massU} · 1,661 · 10⁻²⁷ kg; r = ${fmt(st.r * 100, 3)} cm.`,
          );
    }

    case "hall": {
      const I = a * 0.5;
      const B = b * 0.2;
      const dMm = c * 0.2;
      const res = hallSensor(0, I, B, dMm);
      const bFromU =
        (res.mV * 1e-3 * 1e22 * E_CHARGE * (dMm * 1e-3)) / I;
      return level === 1
        ? task(
            `Durch ein Halbleiter-Hall-Plättchen (n = 1 · 10²² 1/m³, Dicke d = ${fmt(dMm, 1)} mm) fließt I = ${fmt(I, 1)} A im Magnetfeld B = ${fmt(B, 1)} T. Berechne die Hall-Spannung in mV.`,
            res.mV,
            "mV",
            "U_H = I · B / (n · e · d)",
            `U_H = (${fmt(I, 1)} · ${fmt(B, 1)}) / (10²² · 1,602 · 10⁻¹⁹ · ${fmt(dMm * 1e-3, 4)}) = ${fmt(res.mV, 3)} mV.`,
          )
        : task(
            `Eine Hall-Sonde (n = 1 · 10²² 1/m³, d = ${fmt(dMm, 1)} mm, I = ${fmt(I, 1)} A) zeigt U_H = ${fmt(res.mV, 2)} mV an. Wie groß ist die gemessene Flussdichte B in T?`,
            bFromU,
            "T",
            "B = U_H · n · e · d / I",
            `B = (${fmt(res.mV * 1e-3, 5)} · 10²² · 1,602 · 10⁻¹⁹ · ${fmt(dMm * 1e-3, 4)}) / ${fmt(I, 1)} = ${fmt(bFromU, 3)} T.`,
          );
    }

    case "induction": {
      const N = a * 100;
      const areaCm2 = b * 10;
      const dBmT = c * 30;
      const dt = 0.5;
      const uInd = (N * dBmT * 1e-3 * areaCm2 * 1e-4) / dt;
      const dPhiMwb = (uInd * dt * 1000) / N;
      return level === 1
        ? task(
            `In einer Spule (N = ${N}, Fläche A = ${areaCm2} cm²) ändert sich ein senkrecht durchsetzendes Magnetfeld in Δt = ${fmt(dt, 1)} s gleichmäßig um ΔB = ${dBmT} mT. Berechne den Betrag der Induktionsspannung.`,
            uInd,
            "V",
            "|U_ind| = N · A · ΔB / Δt",
            `|U_ind| = ${N} · ${fmt(areaCm2 * 1e-4, 4)} m² · ${fmt(dBmT * 1e-3, 3)} T / ${fmt(dt, 1)} s = ${fmt(uInd, 3)} V.`,
          )
        : task(
            `Beim Herausziehen einer Spule (N = ${N}) misst man über Δt = ${fmt(dt, 1)} s eine mittlere Induktionsspannung von ${fmt(uInd, 3)} V. Welche Flussänderung ΔΦ pro Windung in mWb lag vor?`,
            dPhiMwb,
            "mWb",
            "ΔΦ = |U_ind| · Δt / N",
            `ΔΦ = (${fmt(uInd, 3)} V · ${fmt(dt, 1)} s) / ${N} = ${fmt(dPhiMwb, 3)} mWb.`,
          );
    }

    case "generator": {
      const N = a * 50;
      const areaCm2 = b * 10;
      const bMt = c * 50;
      const f = 10;
      const pk = generatorPeak(N, areaCm2, bMt, f);
      return level === 1
        ? task(
            `Eine Generatorspule (N = ${N}, A = ${areaCm2} cm²) rotiert mit f = ${f} Hz im homogenen Magnetfeld B = ${bMt} mT. Berechne die Scheitelspannung Û.`,
            pk.uMax,
            "V",
            "Û = N · B · A · 2π · f",
            `Û = ${N} · ${fmt(bMt * 1e-3, 3)} · ${fmt(areaCm2 * 1e-4, 4)} · 2π · ${f} = ${fmt(pk.uMax, 3)} V.`,
          )
        : task(
            `Eine Generatorspule (N = ${N}, A = ${areaCm2} cm²) dreht sich mit f = ${f} Hz im Feld B = ${bMt} mT. Berechne den Effektivwert U_eff der erzeugten Wechselspannung.`,
            pk.uEff,
            "V",
            "U_eff = Û / √2 mit Û = N · B · A · 2π · f",
            `Û = ${fmt(pk.uMax, 3)} V ⇒ U_eff = ${fmt(pk.uMax, 3)} / √2 = ${fmt(pk.uEff, 3)} V.`,
          );
    }

    case "selfind": {
      const lMh = a * 50;
      const I = b * 0.5;
      const dtMs = c * 2;
      const uInd = ((lMh * 1e-3) * I) / (dtMs * 1e-3);
      const wMj = 0.5 * (lMh * 1e-3) * I * I * 1000;
      return level === 1
        ? task(
            `Durch eine Spule mit L = ${lMh} mH fließt der Strom I = ${fmt(I, 1)} A, der innerhalb von Δt = ${dtMs} ms gleichmäßig abgeschaltet wird. Berechne den Betrag der Selbstinduktionsspannung.`,
            uInd,
            "V",
            "|U_ind| = L · ΔI / Δt",
            `|U_ind| = ${fmt(lMh * 1e-3, 3)} H · ${fmt(I, 1)} A / ${fmt(dtMs * 1e-3, 3)} s = ${fmt(uInd, 3)} V.`,
          )
        : task(
            `In einer Spule der Induktivität L = ${lMh} mH fließt ein Strom von I = ${fmt(I, 1)} A. Berechne die im Magnetfeld der Spule gespeicherte Energie in mJ.`,
            wMj,
            "mJ",
            "W_mag = 0,5 · L · I²",
            `W_mag = 0,5 · ${fmt(lMh * 1e-3, 3)} H · (${fmt(I, 1)} A)² = ${fmt(wMj * 1e-3, 5)} J = ${fmt(wMj, 3)} mJ.`,
          );
    }

    case "rldgl": {
      const rOhm = a * 5;
      const lMh = b * 100;
      const tauMs = ((lMh * 1e-3) / rOhm) * 1000;
      const u0 = c * 4;
      const iAtTau = (u0 / rOhm) * (1 - Math.exp(-1));
      return level === 1
        ? task(
            `Eine Reihenschaltung besteht aus R = ${rOhm} Ω und L = ${lMh} mH. Berechne die Zeitkonstante τ des RL-Glieds in Millisekunden.`,
            tauMs,
            "ms",
            "τ = L / R",
            `τ = ${fmt(lMh * 1e-3, 2)} H / ${rOhm} Ω = ${fmt(tauMs * 1e-3, 4)} s = ${fmt(tauMs, 3)} ms.`,
          )
        : task(
            `Ein RL-Glied (R = ${rOhm} Ω, L = ${lMh} mH) wird an U₀ = ${u0} V eingeschaltet. Welche Stromstärke fließt zum Zeitpunkt t = τ = L / R?`,
            iAtTau,
            "A",
            "I(t) = (U₀ / R) · (1 − e^(−t / τ))",
            `I_max = ${u0} / ${rOhm} = ${fmt(u0 / rOhm, 3)} A; nach t = τ gilt I(τ) = I_max · (1 − 1/e) = ${fmt(iAtTau, 3)} A.`,
          );
    }

    case "lc": {
      const lMh = a * 10;
      const cMicro = b * 2;
      const L = lMh * 1e-3;
      const C = cMicro * 1e-6;
      const f0 = 1 / (PI2 * Math.sqrt(L * C));
      const u0 = c * 2;
      const iMax = u0 * Math.sqrt(C / L);
      return level === 1
        ? task(
            `Ein ungedämpfter Schwingkreis besitzt L = ${lMh} mH und C = ${cMicro} µF. Berechne seine Eigenfrequenz f₀ in Hz.`,
            f0,
            "Hz",
            "f₀ = 1 / (2π · √(L · C))",
            `T = 2π · √(${fmt(L, 3)} · ${fmt(C * 1e6, 0)} · 10⁻⁶) = ${fmt(1 / f0, 5)} s ⇒ f₀ = ${fmt(f0, 3)} Hz.`,
          )
        : task(
            `In diesem Schwingkreis (L = ${lMh} mH, C = ${cMicro} µF) wird der Kondensator auf U₀ = ${u0} V geladen. Berechne über die Energieerhaltung die maximale Stromstärke Î.`,
            iMax,
            "A",
            "0,5 · C · U₀² = 0,5 · L · Î² ⇒ Î = U₀ · √(C / L)",
            `Î = ${u0} V · √(${cMicro} · 10⁻⁶ F / ${fmt(L, 3)} H) = ${fmt(iMax, 3)} A.`,
          );
    }

    case "lcanalogy": {
      const mKg = a * 0.1;
      const dNm = b * 10;
      const res = lcMechAnalogy(mKg, dNm, 4);
      const cNewMf = (1000 / dNm) * 4;
      const tDoubled = res.T * 2;
      return level === 1
        ? task(
            `Ein Federpendel hat m = ${fmt(mKg, 1)} kg und Federhärte D = ${dNm} N/m. Berechne die Periodendauer T (entspricht der Schwingkreisperiode bei L = ${fmt(mKg, 1)} H, C = ${fmt(res.C_mF, 1)} mF).`,
            res.T,
            "s",
            "T = 2π · √(m / D) = 2π · √(L · C)",
            `T = 2π · √(${fmt(mKg, 1)} / ${dNm}) = ${fmt(res.T, 3)} s.`,
          )
        : task(
            `Ein LC-Schwingkreis schwingt mit Periodendauer T = ${fmt(res.T, 3)} s. Die Kapazität C = ${fmt(res.C_mF, 1)} mF wird auf ${fmt(cNewMf, 1)} mF vervierfacht. Welche neue Periodendauer ergibt sich?`,
            tDoubled,
            "s",
            "T ∝ √C (Vervierfachung von C verdoppelt T)",
            `Mit T_neu = 2 · T_alt = 2 · ${fmt(res.T, 3)} s = ${fmt(tDoubled, 3)} s.`,
          );
    }

    case "damped": {
      const a0 = a;
      const delta = b * 0.2;
      const t = c;
      const ampT = a0 * Math.exp(-delta * t);
      const tHalf = Math.LN2 / delta;
      return level === 1
        ? task(
            `Eine gedämpfte Schwingung startet mit der Einhüllenden A₀ = ${a0} cm und Abklingkonstante δ = ${fmt(delta, 1)} 1/s. Berechne die maximale Amplitude nach t = ${t} s.`,
            ampT,
            "cm",
            "A(t) = A₀ · e^(−δ · t)",
            `A(${t} s) = ${a0} cm · e^(−${fmt(delta, 1)} · ${t}) = ${fmt(ampT, 3)} cm.`,
          )
        : task(
            `Eine Schwingung klingt exponentiell mit δ = ${fmt(delta, 1)} 1/s ab. Nach welcher Zeit t_H ist die Amplitude genau auf die Hälfte des Startwerts gefallen?`,
            tHalf,
            "s",
            "0,5 = e^(−δ · t_H) ⇒ t_H = ln(2) / δ",
            `t_H = ln(2) / ${fmt(delta, 1)} 1/s = ${fmt(tHalf, 3)} s.`,
          );
    }

    case "resonance": {
      const f0 = a * 0.5;
      const lMh = b * 100;
      const cMicro = 1e6 / (PI2 * PI2 * f0 * f0 * (lMh * 1e-3));
      const f2 = c * 100;
      const l2Mh = 100;
      const c2Nf = (1 / (PI2 * PI2 * f2 * f2 * (l2Mh * 1e-3))) * 1e9;
      return level === 1
        ? task(
            `Ein Schwingkreis soll bei der Erregerfrequenz f₀ = ${fmt(f0, 1)} Hz in Resonanz geraten (L = ${lMh} mH). Berechne die nötige Kapazität C in µF.`,
            cMicro,
            "µF",
            "f₀ = 1 / (2π · √(L · C)) ⇒ C = 1 / (4π² · f₀² · L)",
            `C = 1 / (4π² · ${fmt(f0, 1)}² · ${fmt(lMh * 1e-3, 2)}) = ${fmt(cMicro, 3)} µF.`,
          )
        : task(
            `Für ein Experiment bei einer Anregung von f = ${f2} Hz steht eine Spule mit L = ${l2Mh} mH zur Verfügung. Welche Kapazität C in Nanofarad stellt genau Resonanz ein?`,
            c2Nf,
            "nF",
            "C = 1 / (4π² · f² · L)",
            `C = 1 / (4π² · ${f2}² · 0,1) = ${fmt(c2Nf * 1e-9, 9)} F = ${fmt(c2Nf, 3)} nF.`,
          );
    }

    case "phasor": {
      const u0 = a * 2;
      const f = b * 10;
      const tMs = c * 2;
      const uT = u0 * Math.sin(PI2 * f * (tMs * 1e-3));
      // Ensure non-zero: if angle is integer multiple of pi, shift slightly by using tMs+1 if needed.
      const safeMs = Math.abs(uT) < 0.05 ? tMs + 1 : tMs;
      const safeU = u0 * Math.sin(PI2 * f * (safeMs * 1e-3));
      const uEff = u0 / Math.SQRT2;
      return level === 1
        ? task(
            `Ein Zeiger der Länge Û = ${u0} V rotiert mit f = ${f} Hz (Start auf der waagrechten Achse bei t = 0). Berechne den Momentanwert u(t) = Û · sin(2π·f·t) bei t = ${safeMs} ms.`,
            safeU,
            "V",
            "u(t) = Û · sin(2π · f · t) (Winkel im Bogenmaß!)",
            `u(${safeMs} ms) = ${u0} · sin(2π · ${f} · ${fmt(safeMs * 1e-3, 3)}) = ${fmt(safeU, 3)} V.`,
          )
        : task(
            `Ein rotierender Spannungszeiger hat die Länge Û = ${u0} V. Berechne den zugehörigen Effektivwert U_eff.`,
            uEff,
            "V",
            "U_eff = Û / √2",
            `U_eff = ${u0} V / √2 = ${fmt(uEff, 3)} V.`,
          );
    }

    case "acfilter": {
      const R = a * 50;
      const C = b * 2;
      const L = c * 50;
      const f = 100;
      const st = acFilterState(0, R, C, L, f);
      const fg = st.fg;
      return level === 1
        ? task(
            `Berechne den Betrag des Scheinwiderstands Z einer Reihenschaltung aus R = ${R} Ω und einem Kondensator C = ${C} µF bei der Frequenz f = ${f} Hz.`,
            st.Z,
            "Ω",
            "X_C = 1 / (2π · f · C), Z = √(R² + X_C²)",
            `X_C = ${fmt(st.reactance, 2)} Ω ⇒ Z = √(${R}² + ${fmt(st.reactance, 2)}²) = ${fmt(st.Z, 3)} Ω.`,
          )
        : task(
            `Ein RC-Tiefpass besteht aus R = ${R} Ω und C = ${C} µF. Berechne seine Grenzfrequenz f_g in Hz, bei der X_C = R gilt.`,
            fg,
            "Hz",
            "f_g = 1 / (2π · R · C)",
            `f_g = 1 / (2π · ${R} Ω · ${C} · 10⁻⁶ F) = ${fmt(fg, 3)} Hz.`,
          );
    }

    case "dipole": {
      const fMhz = a * 50;
      const st = dipoleState(fMhz, 0);
      const lDipole = b * 0.25;
      const fMatchMhz = C_LIGHT / (2 * lDipole) / 1e6;
      return level === 1
        ? task(
            `Ein Hertzscher Dipol strahlt elektromagnetische Wellen der Frequenz f = ${fMhz} MHz ab. Berechne die Wellenlänge λ in Metern.`,
            st.lambda,
            "m",
            "λ = c / f",
            `λ = 2,998 · 10⁸ m/s / (${fMhz} · 10⁶ Hz) = ${fmt(st.lambda, 3)} m.`,
          )
        : task(
            `Ein Stabdipol besitzt eine Gesamtlänge von l = ${fmt(lDipole, 2)} m und schwingt in der Grundschwingung (λ = 2·l). Berechne seine Resonanzfrequenz in MHz.`,
            fMatchMhz,
            "MHz",
            "f = c / (2 · l)",
            `λ = ${fmt(2 * lDipole, 2)} m ⇒ f = 2,998 · 10⁸ / ${fmt(2 * lDipole, 2)} = ${fmt(fMatchMhz, 3)} MHz.`,
          );
    }

    case "polarization": {
      const i0 = a * 10;
      const deg = b * 10;
      const r1 = malusLaw(0, deg, i0);
      const iFinal = 0.5 * i0 * Math.cos((deg * Math.PI) / 180) ** 2;
      return level === 1
        ? task(
            `Linear polarisiertes Licht der Intensität I₀ = ${i0} W/m² trifft auf einen Analysator, der um α = ${deg}° gedreht ist. Berechne die durchgelassene Intensität.`,
            r1.iOut,
            "W/m²",
            "I = I₀ · cos²(α)",
            `I = ${i0} · cos²(${deg}°) = ${fmt(r1.iOut, 3)} W/m².`,
          )
        : task(
            `Unpolarisiertes Licht (I₀ = ${i0} W/m²) fällt nacheinander durch zwei ideale Polfilter, die um α = ${deg}° gegeneinander verdreht sind. Welche Intensität tritt hinten aus?`,
            iFinal,
            "W/m²",
            "Nach 1. Filter I₁ = 0,5·I₀; danach Gesetz von Malus",
            `I₁ = ${fmt(0.5 * i0, 1)} W/m² ⇒ I₂ = ${fmt(0.5 * i0, 1)} · cos²(${deg}°) = ${fmt(iFinal, 3)} W/m².`,
          );
    }

    case "emwave": {
      const e0 = a * 2;
      const b0Nt = (e0 / C_LIGHT) * 1e9;
      const lambda = b * 0.5;
      const k = PI2 / lambda;
      return level === 1
        ? task(
            `Im Fernfeld einer elektromagnetischen Welle hat die elektrische Feldstärke die Amplitude E₀ = ${e0} V/m. Berechne die Amplitude der magnetischen Flussdichte B₀ in Nanotesla.`,
            b0Nt,
            "nT",
            "B₀ = E₀ / c",
            `B₀ = ${e0} V/m / (2,998 · 10⁸ m/s) = ${fmt(b0Nt, 3)} nT.`,
          )
        : task(
            `Eine ebene elektromagnetische Welle hat die Wellenlänge λ = ${fmt(lambda, 1)} m. Berechne die Wellenzahl k = 2π / λ in 1/m.`,
            k,
            "1/m",
            "k = 2π / λ",
            `k = 2π / ${fmt(lambda, 1)} m = ${fmt(k, 3)} 1/m.`,
          );
    }

    case "doubleslit": {
      const lambdaNm = 400 + a * 30;
      const bMm = b * 0.1;
      const aM = c;
      const st = doubleSlitState(lambdaNm, bMm, aM, 1);
      const dxCm = b * 0.5;
      const lambdaStehCm = 2 * dxCm;
      return level === 1
        ? task(
            `Licht der Wellenlänge λ = ${lambdaNm} nm fällt auf einen Doppelspalt (Spaltabstand b = ${fmt(bMm, 1)} mm). In der Entfernung a = ${aM} m steht ein Schirm. Berechne den Abstand des 1. Maximums von der Mitte (Kleinwinkelnäherung) in mm.`,
            st.sApproxMm,
            "mm",
            "s₁ ≈ λ · a / b",
            `s₁ ≈ (${lambdaNm} · 10⁻⁹ m · ${aM} m) / (${fmt(bMm, 1)} · 10⁻³ m) = ${fmt(st.sApproxMm, 3)} mm.`,
          )
        : task(
            `Vor einer Metallplatte entsteht durch Reflexion eine stehende Mikrowelle. Der Abstand zwischen zwei benachbarten Knoten beträgt Δx = ${fmt(dxCm, 1)} cm. Welche Wellenlänge λ in cm hat die Strahlung?`,
            lambdaStehCm,
            "cm",
            "Knotenabstand Δx = λ / 2",
            `λ = 2 · Δx = 2 · ${fmt(dxCm, 1)} cm = ${fmt(lambdaStehCm, 3)} cm.`,
          );
    }

    case "wavephasor": {
      const a1 = a;
      const a2 = b;
      const ds = 0.25;
      const res = wavePhasorSum(ds, a1, a2);
      const iRatio = res.iNorm;
      return level === 1
        ? task(
            `Zwei kohärente Teilwellen der Amplituden A₁ = ${a1} und A₂ = ${a2} überlagern sich mit einem Gangunterschied von Δs = 0,25 λ (90° Phasenunterschied). Berechne die resultierende Amplitude.`,
            res.aRes,
            "",
            "A_res = √(A₁² + A₂² + 2·A₁·A₂·cos Δφ)",
            `Bei Δφ = 90° gilt cos 90° = 0 ⇒ A_res = √(${a1}² + ${a2}²) = ${fmt(res.aRes, 3)}.`,
          )
        : task(
            `Zwei kohärente Wellen mit A₁ = ${a1} und A₂ = ${a2} überlagern sich mit Δs = 0,25 λ. Welcher Anteil I / I_max der maximal möglichen Intensität entsteht dort?`,
            iRatio,
            "",
            "I / I_max = A_res² / (A₁ + A₂)²",
            `A_res² = ${a1 * a1 + a2 * a2}, (A₁ + A₂)² = ${(a1 + a2) ** 2} ⇒ I / I_max = ${fmt(iRatio, 3)}.`,
          );
    }

    case "grating": {
      const lambdaNm = 440 + a * 30;
      const gUm = b * 0.5 + 1;
      const res = gratingDiffraction(lambdaNm, gUm, 1);
      const linesPerMm = 1000 / gUm;
      const res2 = gratingDiffraction(lambdaNm, gUm, 2);
      return level === 1
        ? task(
            `Licht der Wellenlänge λ = ${lambdaNm} nm fällt senkrecht auf ein Gitter mit der Gitterkonstanten g = ${fmt(gUm, 1)} µm. Berechne den Beugungswinkel α₁ der 1. Ordnung in Grad.`,
            res.alphaDeg!,
            "°",
            "sin α_k = k · λ / g",
            `sin α₁ = ${lambdaNm} · 10⁻⁹ / (${fmt(gUm, 1)} · 10⁻⁶) = ${fmt(res.sinA, 4)} ⇒ α₁ = ${fmt(res.alphaDeg!, 3)}°.`,
          )
        : task(
            `Ein Gitter hat ${fmt(linesPerMm, 1)} Striche pro Millimeter und wird mit λ = ${lambdaNm} nm beleuchtet. Unter welchem Beugungswinkel α₂ in Grad liegt das Maximum 2. Ordnung?`,
            res2.alphaDeg!,
            "°",
            "g = 1 mm / Strichzahl, dann sin α₂ = 2 · λ / g",
            `g = ${fmt(gUm, 2)} µm ⇒ sin α₂ = ${fmt(res2.sinA, 4)} ⇒ α₂ = ${fmt(res2.alphaDeg!, 3)}°.`,
          );
    }

    case "multislit": {
      const N = a + 1;
      const res = multiSlitIntensity(N, 60);
      const ratioMax = N * N;
      return level === 1
        ? task(
            `Ein ${N}-fach-Spalt hat bei einem Winkel zwischen benachbarten Spalten eine Phasendifferenz Δφ = 60°. Berechne durch Zeigeraddition die relative Intensität I / I_max.`,
            res.iRel,
            "",
            "Zeigerkette mit N Einheitszeigern um je 60° drehen, I / I_max = A_res² / N²",
            `Addition der ${N} Zeiger liefert A_res = ${fmt(res.amp, 3)} ⇒ I / I_max = ${fmt(res.iRel, 3)}.`,
          )
        : task(
            `Um welchen Faktor ist die Intensität im Hauptmaximum eines ${N}-fach-Spalts größer als bei einem einzelnen geöffneten Spalt gleicher Breite?`,
            ratioMax,
            "",
            "A_ges = N · A_einzel ⇒ I_max = N² · I_einzel",
            `Alle ${N} Zeiger zeigen in dieselbe Richtung: A_ges = ${N} · A₁, daher I_max / I₁ = ${N}² = ${ratioMax}.`,
          );
    }

    case "singleslit": {
      const bUm = a * 10;
      const lambdaNm = 400 + b * 40;
      const st = singleSlitIntensity(bUm, lambdaNm, 0);
      const aM = c;
      const yMinMm = ((lambdaNm * 1e-9 * aM) / (bUm * 1e-6)) * 1000;
      return level === 1
        ? task(
            `Licht (λ = ${lambdaNm} nm) fällt auf einen Einfachspalt der Breite b = ${bUm} µm. Berechne den Winkel α₁ in Grad, unter dem das 1. Beugungsminimum entsteht.`,
            st.firstMinDeg!,
            "°",
            "sin α₁ = λ / b",
            `sin α₁ = ${lambdaNm} · 10⁻⁹ / (${bUm} · 10⁻⁶) = ${fmt(lambdaNm / (bUm * 1000), 5)} ⇒ α₁ = ${fmt(st.firstMinDeg!, 3)}°.`,
          )
        : task(
            `Ein Einfachspalt (b = ${bUm} µm) wird mit λ = ${lambdaNm} nm beleuchtet. In a = ${aM} m Entfernung misst man den Abstand des 1. Minimums von der Mitte (Kleinwinkelnäherung) in mm.`,
            yMinMm,
            "mm",
            "y₁ ≈ λ · a / b",
            `y₁ ≈ (${lambdaNm} · 10⁻⁹ · ${aM}) / (${bUm} · 10⁻⁶) = ${fmt(yMinMm, 3)} mm.`,
          );
    }

    case "bragg": {
      const dPm = a * 50 + 100;
      const lambdaPm = b * 25 + 25;
      const res1 = braggReflection(dPm, lambdaPm, 1);
      const lambda2 = 2 * dPm * Math.sin((15 + c * 3) * Math.PI / 180);
      const deg2 = 15 + c * 3;
      return level === 1
        ? task(
            `Röntgenstrahlung (λ = ${lambdaPm} pm) trifft auf einen Kristall mit Netzebenenabstand d = ${dPm} pm. Berechne den Glanzwinkel ϑ₁ der 1. Bragg-Ordnung in Grad.`,
            res1.thetaDeg!,
            "°",
            "2 · d · sin ϑ = k · λ",
            `sin ϑ₁ = ${lambdaPm} / (2 · ${dPm}) = ${fmt(res1.sinTheta, 4)} ⇒ ϑ₁ = ${fmt(res1.thetaDeg!, 3)}°.`,
          )
        : task(
            `Bei einem Kristall mit d = ${dPm} pm tritt die 1. Bragg-Ordnung unter dem Glanzwinkel ϑ = ${deg2}° auf. Berechne die Wellenlänge λ in Pikometern.`,
            lambda2,
            "pm",
            "λ = 2 · d · sin ϑ",
            `λ = 2 · ${dPm} pm · sin(${deg2}°) = ${fmt(lambda2, 3)} pm.`,
          );
    }

    case "xray": {
      const uKv = a * 10;
      const lambdaMinPm = ((H_PLANCK * C_LIGHT) / (E_CHARGE * uKv * 1e3)) * 1e12;
      const fMax18 = (E_CHARGE * uKv * 1e3) / H_PLANCK / 1e18;
      return level === 1
        ? task(
            `Eine Röntgenröhre wird mit U_B = ${uKv} kV betrieben. Berechne die kurzwellige Grenzwellenlänge λ_min des Bremsspektrums in Pikometern.`,
            lambdaMinPm,
            "pm",
            "λ_min = h · c / (e · U_B)",
            `λ_min = (6,626 · 10⁻³⁴ · 2,998 · 10⁸) / (1,602 · 10⁻¹⁹ · ${uKv * 1000}) = ${fmt(lambdaMinPm, 3)} pm.`,
          )
        : task(
            `In einer Röntgenröhre liegt die Beschleunigungsspannung U_B = ${uKv} kV an. Berechne die maximale Frequenz f_max der Bremsstrahlung in 10¹⁸ Hz.`,
            fMax18,
            "10¹⁸ Hz",
            "f_max = e · U_B / h",
            `f_max = (1,602 · 10⁻¹⁹ · ${uKv * 1000}) / (6,626 · 10⁻³⁴) = ${fmt(fMax18, 3)} · 10¹⁸ Hz.`,
          );
    }

    case "spectrum": {
      const fGhz = a * 5;
      const lambdaMm = (C_LIGHT / (fGhz * 1e9)) * 1000;
      const lambdaNm = 400 + b * 40;
      const eEv = (H_PLANCK * (C_LIGHT / (lambdaNm * 1e-9))) / E_CHARGE;
      return level === 1
        ? task(
            `Ein Radarsender arbeitet im Mikrowellenbereich mit der Frequenz f = ${fGhz} GHz. Berechne die Wellenlänge λ in Millimetern.`,
            lambdaMm,
            "mm",
            "λ = c / f",
            `λ = 2,998 · 10⁸ m/s / (${fGhz} · 10⁹ Hz) = ${fmt(lambdaMm * 1e-3, 5)} m = ${fmt(lambdaMm, 3)} mm.`,
          )
        : task(
            `Sichtbares Licht der Wellenlänge λ = ${lambdaNm} nm wird im Photonenbild betrachtet. Berechne die Photonenenergie in Elektronenvolt (eV).`,
            eEv,
            "eV",
            "E = h · c / λ, dann durch e teilen",
            `E = (6,626 · 10⁻³⁴ · 2,998 · 10⁸) / (${lambdaNm} · 10⁻⁹ · 1,602 · 10⁻¹⁹) = ${fmt(eEv, 3)} eV.`,
          );
    }

    case "rcregress": {
      const rKohm = a * 10;
      const cMicro = b * 10;
      const res = rcRegressionData(rKohm, cMicro, 0);
      const tauFromSlope = res.tauTrue;
      const slope = -1 / tauFromSlope;
      const u1 = 10 * Math.exp(-1 / tauFromSlope);
      const u2 = 10 * Math.exp(-2 / tauFromSlope);
      return level === 1
        ? task(
            `Bei der Auswertung einer RC-Entladung liefert die Regression von ln(U / U₀) über der Zeit t die Geradensteigung m = ${fmt(slope, 3)} 1/s. Berechne die Zeitkonstante τ in Sekunden.`,
            tauFromSlope,
            "s",
            "m = −1 / τ ⇒ τ = −1 / m",
            `τ = −1 / (${fmt(slope, 3)} 1/s) = ${fmt(tauFromSlope, 3)} s.`,
          )
        : task(
            `Bei t₁ = 1 s misst du U₁ = ${fmt(u1, 3)} V, bei t₂ = 2 s misst du U₂ = ${fmt(u2, 3)} V. Bestimme die Zeitkonstante τ aus dem Verhältnis ln(U₁ / U₂) = (t₂ − t₁) / τ.`,
            tauFromSlope,
            "s",
            "τ = (t₂ − t₁) / ln(U₁ / U₂)",
            `τ = 1 s / ln(${fmt(u1, 3)} / ${fmt(u2, 3)}) = ${fmt(tauFromSlope, 3)} s.`,
          );
    }

    case "helmholtz": {
      const rCm = a * 5;
      const I = b * 0.5;
      const bCenterMt = helmholtzAxis(rCm, I, 1).bCenter * 1000;
      const bSingleMt = bCenterMt / 2;
      return level === 1
        ? task(
            `Ein Helmholtz-Spulenpaar (N = 100 je Spule, Radius = Abstand R = ${rCm} cm) führt den Strom I = ${fmt(I, 1)} A. Berechne die Flussdichte in der Mitte (B = (4/5)^(3/2) · μ₀ · N · I / R ≈ 0,7155 · μ₀ · N · I / R) in mT.`,
            bCenterMt,
            "mT",
            "B_Helmholtz = (8 / 5^(3/2)) · μ₀ · N · I / R",
            `B = 0,7155 · 4π · 10⁻⁷ · 100 · ${fmt(I, 1)} / ${fmt(rCm / 100, 2)} = ${fmt(bCenterMt, 3)} mT.`,
          )
        : task(
            `In der Mitte zwischen zwei Helmholtz-Spulen beträgt die gesamte Flussdichte ${fmt(bCenterMt, 3)} mT. Welche Flussdichte in mT misst eine Hall-Sonde dort, wenn eine der beiden Spulen abgeschaltet wird?`,
            bSingleMt,
            "mT",
            "Superpositionsprinzip: B_gesamt = B₁ + B₂ = 2 · B₁",
            `Beide Spulen tragen gleich viel bei, also B₁ = ${fmt(bCenterMt, 3)} mT / 2 = ${fmt(bSingleMt, 3)} mT.`,
          );
    }

    case "daq": {
      const bits = a + 2;
      const fSig = b * 10;
      const st = daqSampling(fSig, 2 * fSig + 10, bits);
      return level === 1
        ? task(
            `Ein Messwerterfassungssystem besitzt einen ${bits}-Bit-Analog-Digital-Wandler für den Messbereich −5 V bis +5 V (Gesamtspanne 10 V). Berechne die kleinste unterscheidbare Spannungsstufe ΔU = 10 V / (2^n − 1) in mV.`,
            st.lsb * 1000,
            "mV",
            "ΔU = U_Spanne / (2^n − 1)",
            `2^${bits} − 1 = ${st.levels - 1} Intervalle ⇒ ΔU = 10 V / ${st.levels - 1} = ${fmt(st.lsb * 1000, 3)} mV.`,
          )
        : task(
            `Ein Wechselsignal der Frequenz f_sig = ${fSig} Hz soll mit einem Messwerterfassungssystem untersucht werden. Wie groß muss die Abtastrate mindestens sein (Nyquist-Grenze 2 · f_sig)?`,
            st.fNyquist,
            "Hz",
            "Nyquist-Bedingung: f_abtast > 2 · f_sig",
            `f_Nyquist = 2 · ${fSig} Hz = ${st.fNyquist} Hz.`,
          );
    }

    case "structure": {
      const lambdaNm = 650;
      const aM = c * 0.5;
      const dUm = a * 15;
      const dxMm = 0.5;
      const res = structureUncertainty(lambdaNm, aM, dUm, dxMm);
      return level === 1
        ? task(
            `Ein dünnes Haar wird mit einem roten Laser (λ = 650 nm) im Schirmabstand a = ${fmt(aM, 1)} m beleuchtet. Der Abstand benachbarter Beugungsminima beträgt s = ${fmt(res.sMm, 2)} mm. Berechne die Haardicke d in µm.`,
            dUm,
            "µm",
            "d = λ · a / s",
            `d = (650 · 10⁻⁹ · ${fmt(aM, 1)}) / (${fmt(res.sMm, 2)} · 10⁻³) = ${fmt(dUm, 3)} µm.`,
          )
        : task(
            `Bei der Messung (d = ${dUm} µm, a = ${fmt(aM, 1)} m, λ = 650 nm) betragen die relativen Unsicherheiten Δs/s = ${fmt(res.relS * 100, 2)} %, Δa/a = ${fmt(res.relA * 100, 2)} % und Δλ/λ = ${fmt(res.relL * 100, 2)} %. Berechne die absolute Maximalunsicherheit Δd in µm.`,
            res.dUncertUm,
            "µm",
            "Δd = d · (Δs/s + Δa/a + Δλ/λ)",
            `Δd/d = ${fmt(res.relTotal * 100, 2)} % ⇒ Δd = ${dUm} µm · ${fmt(res.relTotal, 4)} = ${fmt(res.dUncertUm, 3)} µm.`,
          );
    }
  }
}
