import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import {
  ATOMIC_MASS,
  C14_HALF,
  C_LIGHT,
  COULOMB_MEV_FM,
  E_CHARGE,
  EBEAM_L,
  ebeamRing,
  electronLambda,
  FISSION_MEV,
  GRAPHITE_D_PM,
  H_PLANCK,
  HC_EV_NM,
  hydrogenLevel,
  kclActivity,
  M_E,
  M_N,
  MEV_PER_U,
  N_A,
  PHOTO_MATERIALS,
  RYDBERG_EV,
  specPosition,
  U_ATOMIC,
  YEAR_S,
} from "../models";
import { fmt } from "./format";
import type { Rng } from "./rng";

const HBAR = H_PLANCK / (2 * Math.PI);
const ln2 = Math.LN2;

/**
 * Level 1 ist geführt (Werte passen direkt zur Grundgleichung, Formelhilfe sichtbar).
 * Level 2 verlangt Transfer: Umstellen, zwei Schritte verknüpfen oder einen Sachkontext deuten.
 */
export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
  const a = rng.int(2, 8);
  const b = rng.int(2, 6);
  const c = rng.int(1, 5);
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
    case "ebeam": {
      const u = 2 + a * 0.5;
      const lam = electronLambda(u * 1000) * 1e12;
      const ring = b % 2;
      const r = ebeamRing(u, ring).rMm;
      return level === 1
        ? task(
            `Elektronen werden in einer Elektronenbeugungsröhre mit U_B = ${fmt(u, 1)} kV beschleunigt. Berechne ihre De-Broglie-Wellenlänge in pm (nicht relativistisch).`,
            lam,
            "pm",
            "λ = h / √(2 · m_e · e · U_B)",
            `p = √(2 · 9,109 · 10⁻³¹ kg · 1,602 · 10⁻¹⁹ C · ${fmt(u * 1000, 0)} V) = ${fmt(Math.sqrt(2 * M_E * E_CHARGE * u * 1000) * 1e23, 3)} · 10⁻²³ N·s; λ = 6,626 · 10⁻³⁴ J·s / p = ${fmt(lam, 3)} pm.`,
          )
        : task(
            `In einer Elektronenbeugungsröhre (Abstand Graphitfolie–Schirm L = 13,5 cm) werden Elektronen mit U_B = ${fmt(u, 1)} kV beschleunigt. Berechne den Radius des Rings, der zu Netzebenen mit d = ${GRAPHITE_D_PM[ring]} pm gehört, in mm. Nutze 2 · d · sin ϑ = λ und r = L · tan(2ϑ).`,
            r,
            "mm",
            "λ = h / p · sin ϑ = λ / (2d) · r = L · tan(2ϑ)",
            `λ = ${fmt(lam, 3)} pm; sin ϑ = ${fmt(lam, 3)} / ${2 * GRAPHITE_D_PM[ring]} ⇒ ϑ = ${fmt(ebeamRing(u, ring).thetaDeg, 3)}°; r = 135 mm · tan(${fmt(2 * ebeamRing(u, ring).thetaDeg, 3)}°) = ${fmt(r, 3)} mm.`,
          );
    }

    case "dbfit": {
      const u = 3 + c;
      const lam = electronLambda(u * 1000);
      const lamPm = Number((lam * 1e12).toFixed(2));
      const p = Math.sqrt(2 * M_E * E_CHARGE * u * 1000);
      const h = (lamPm * 1e-12 * p) / 1e-34;
      const relU = a;
      const relLam = b;
      return level === 1
        ? task(
            `Bei U_B = ${u} kV liefert die Auswertung des Beugungsrings λ = ${fmt(lamPm, 2)} pm. Berechne den Impuls der Elektronen und daraus h = λ · p in 10⁻³⁴ J·s.`,
            h,
            "· 10⁻³⁴ J·s",
            "p = √(2 · m_e · e · U_B), h = λ · p",
            `p = √(2 · 9,109 · 10⁻³¹ · 1,602 · 10⁻¹⁹ · ${u * 1000}) N·s = ${fmt(p * 1e23, 3)} · 10⁻²³ N·s; h = ${fmt(lamPm, 2)} · 10⁻¹² m · ${fmt(p * 1e23, 3)} · 10⁻²³ N·s = ${fmt(h, 3)} · 10⁻³⁴ J·s.`,
          )
        : task(
            `Für h = λ · √(2 · m_e · e · U_B) sind die relativen Unsicherheiten Δλ/λ = ${relLam} % und ΔU_B/U_B = ${relU} %. Wie groß ist die relative Größtunsicherheit von h in Prozent?`,
            relLam + relU / 2,
            "%",
            "Δh/h = Δλ/λ + ½ · ΔU/U",
            `U_B steht unter der Wurzel, geht also mit dem Faktor ½ ein: Δh/h = ${relLam} % + ½ · ${relU} % = ${fmt(relLam + relU / 2, 1)} %.`,
          );
    }

    case "qslit": {
      const u = 50 + a * 10;
      const lam = electronLambda(u);
      const dNm = 200 + b * 100;
      const L = 0.2 + c * 0.1;
      const dx = (lam * L) / (dNm * 1e-9) * 1e6;
      return level === 1
        ? task(
            `Elektronen mit der Wellenlänge λ = ${fmt(lam * 1e12, 1)} pm treffen auf einen Doppelspalt mit Spaltabstand d = ${dNm} nm. Der Schirm steht a = ${fmt(L, 1)} m entfernt. Berechne den Abstand benachbarter Maxima in µm.`,
            dx,
            "µm",
            "Δx = λ · a / d (Kleinwinkelnäherung)",
            `Δx = ${fmt(lam * 1e12, 1)} · 10⁻¹² m · ${fmt(L, 1)} m / (${dNm} · 10⁻⁹ m) = ${fmt(dx, 3)} µm.`,
          )
        : task(
            `Elektronen werden mit U_B = ${u} V beschleunigt und fallen auf einen Doppelspalt (d = ${dNm} nm, Schirmabstand a = ${fmt(L, 1)} m). Berechne den Streifenabstand in µm.`,
            dx,
            "µm",
            "λ = h / √(2 · m_e · e · U_B), Δx = λ · a / d",
            `λ = ${fmt(lam * 1e12, 2)} pm; Δx = λ · a / d = ${fmt(dx, 3)} µm. Das ist so klein, dass man die Streifen elektronenoptisch vergrößern muss.`,
          );
    }

    case "photonslit": {
      const lamNm = [405, 450, 532, 589, 633, 650][b - 1];
      const eEv = HC_EV_NM / lamNm;
      const pMw = a;
      const rate = (pMw * 1e-3) / (eEv * E_CHARGE) / 1e15;
      return level === 1
        ? task(
            `Berechne die Energie eines Photons mit der Wellenlänge λ = ${lamNm} nm in eV.`,
            eEv,
            "eV",
            "E = h · f = h · c / λ",
            `E = 6,626 · 10⁻³⁴ J·s · 2,998 · 10⁸ m/s / (${lamNm} · 10⁻⁹ m) = ${fmt(eEv * E_CHARGE * 1e19, 3)} · 10⁻¹⁹ J = ${fmt(eEv, 3)} eV.`,
          )
        : task(
            `Ein Laser (λ = ${lamNm} nm) gibt die Leistung P = ${pMw} mW ab. Wie viele Photonen verlassen ihn pro Sekunde? Gib das Ergebnis in 10¹⁵ s⁻¹ an.`,
            rate,
            "· 10¹⁵ s⁻¹",
            "N / t = P / (h · f) = P · λ / (h · c)",
            `E_Photon = ${fmt(eEv, 3)} eV = ${fmt(eEv * E_CHARGE * 1e19, 3)} · 10⁻¹⁹ J; N/t = ${pMw} · 10⁻³ W / E_Photon = ${fmt(rate, 3)} · 10¹⁵ s⁻¹.`,
          );
    }

    case "photonmomentum": {
      const lamPm = a * 10;
      const p = (H_PLANCK / (lamPm * 1e-12)) / 1e-24;
      const pW = a * 2;
      const force = (pW / C_LIGHT) * 1e9;
      return level === 1
        ? task(
            `Berechne den Impuls eines Röntgenphotons mit λ = ${lamPm} pm in 10⁻²⁴ N·s.`,
            p,
            "· 10⁻²⁴ N·s",
            "p = h / λ",
            `p = 6,626 · 10⁻³⁴ J·s / (${lamPm} · 10⁻¹² m) = ${fmt(p, 3)} · 10⁻²⁴ N·s.`,
          )
        : task(
            `Ein Laserstrahl mit P = ${pW} W wird von einer schwarzen Fläche vollständig absorbiert. Welche Kraft übt er auf die Fläche aus? Gib das Ergebnis in nN an.`,
            force,
            "nN",
            "Jedes Photon überträgt p = E / c ⇒ F = Δp/Δt = P / c",
            `Pro Sekunde wird der Impuls P / c übertragen: F = ${pW} W / (2,998 · 10⁸ m/s) = ${fmt(force, 3)} nN.`,
          );
    }

    case "bremsspektrum": {
      const u = 10 + a * 5;
      const lamMin = (HC_EV_NM / (u * 1000)) * 1000;
      const lamMeas = Number(lamMin.toFixed(1));
      const h = (E_CHARGE * u * 1000 * lamMeas * 1e-12) / C_LIGHT / 1e-34;
      return level === 1
        ? task(
            `Eine Röntgenröhre wird mit U_B = ${u} kV betrieben. Berechne die Grenzwellenlänge des Bremsspektrums in pm.`,
            lamMin,
            "pm",
            "e · U_B = h · c / λ_min",
            `λ_min = h · c / (e · U_B) = 1239,8 eV·nm / ${u * 1000} eV = ${fmt(lamMin, 3)} pm.`,
          )
        : task(
            `Bei U_B = ${u} kV liest du am Bremsspektrum die Grenzwellenlänge λ_min = ${fmt(lamMeas, 1)} pm ab. Bestimme daraus das Planck’sche Wirkungsquantum in 10⁻³⁴ J·s.`,
            h,
            "· 10⁻³⁴ J·s",
            "h = e · U_B · λ_min / c",
            `h = 1,602 · 10⁻¹⁹ C · ${u * 1000} V · ${fmt(lamMeas, 1)} · 10⁻¹² m / (2,998 · 10⁸ m/s) = ${fmt(h, 3)} · 10⁻³⁴ J·s.`,
          );
    }

    case "mzi": {
      const angles = [30, 60, 90, 120, 150, 240, 300];
      const phi = angles[a - 2];
      const p1 = Math.cos((phi * Math.PI) / 360) ** 2;
      const n = 100 * b;
      const lamNm = 600 + 10 * c;
      const ds = (lamNm * angles[(a + c) % 7]) / 360;
      const phi2 = (360 * ds) / lamNm;
      const p2 = Math.cos((phi2 * Math.PI) / 360) ** 2;
      return level === 1
        ? task(
            `Im Mach-Zehnder-Interferometer beträgt der Phasenunterschied φ = ${phi}°. Wie viele von ${n} einzelnen Photonen erwartest du am Detektor D1 (P = cos²(φ/2))?`,
            n * p1,
            "Photonen",
            "P(D1) = cos²(φ/2), N₁ = N · P(D1)",
            `cos²(${phi / 2}°) = ${fmt(p1, 4)} ⇒ N₁ = ${n} · ${fmt(p1, 4)} = ${fmt(n * p1, 2)}. Einzelne Zählungen streuen um diesen Erwartungswert.`,
          )
        : task(
            `Ein Arm eines Mach-Zehnder-Interferometers wird um Δs = ${fmt(ds, 1)} nm verlängert (λ = ${lamNm} nm). Berechne die Wahrscheinlichkeit, ein Photon an D1 nachzuweisen, in Prozent (anfangs P(D1) = 100 %).`,
            p2 * 100,
            "%",
            "φ = 360° · Δs / λ, P(D1) = cos²(φ/2)",
            `φ = 360° · ${fmt(ds, 1)} / ${lamNm} = ${fmt(phi2, 2)}°; P(D1) = cos²(${fmt(phi2 / 2, 2)}°) = ${fmt(p2 * 100, 2)} %.`,
          );
    }

    case "photoeffect": {
      const mat = PHOTO_MATERIALS[c % 2];
      const lamNm = [365, 405, 436, 470, 500, 546][b - 1];
      const ekin = HC_EV_NM / lamNm - mat.w;
      const uG = Number((0.4 + 0.1 * a).toFixed(1));
      const lam2 = [365, 405, 436][c % 3];
      const w2 = HC_EV_NM / lam2 - uG;
      return level === 1
        ? task(
            `Licht der Wellenlänge λ = ${lamNm} nm fällt auf eine ${mat.name}kathode (W_A = ${fmt(mat.w, 2)} eV). Berechne die maximale kinetische Energie der Photoelektronen in eV.`,
            ekin,
            "eV",
            "E_kin,max = h · f − W_A = h · c / λ − W_A",
            `h · c / λ = 1239,8 eV·nm / ${lamNm} nm = ${fmt(HC_EV_NM / lamNm, 3)} eV; E_kin,max = ${fmt(HC_EV_NM / lamNm, 3)} eV − ${fmt(mat.w, 2)} eV = ${fmt(ekin, 3)} eV.`,
          )
        : task(
            `Mit der Gegenfeldmethode misst du bei λ = ${lam2} nm die Gegenspannung U_G = ${fmt(uG, 1)} V, bei der der Photostrom verschwindet. Bestimme die Austrittsarbeit der Kathode in eV.`,
            w2,
            "eV",
            "e · U_G = h · f − W_A ⇒ W_A = h · c / λ − e · U_G",
            `W_A = ${fmt(HC_EV_NM / lam2, 3)} eV − ${fmt(uG, 1)} eV = ${fmt(w2, 3)} eV.`,
          );
    }

    case "psi": {
      const dens = a * 0.1;
      const dxPm = b * 10;
      const prob = dens * dxPm * 1e-3;
      const n = 1000 * c;
      const dphi = [0, 60, 90, 120, 150, 45][b - 1];
      const single = a * 10;
      const both = 2 * single * (1 + Math.cos((dphi * Math.PI) / 180));
      return level === 1
        ? task(
            `An einer Stelle des Schirms beträgt die Nachweiswahrscheinlichkeitsdichte |ψ|² = ${fmt(dens, 1)} · 10⁹ m⁻¹. Ein Detektor hat dort die Breite Δx = ${dxPm} pm. Wie viele von ${n} Elektronen erwartest du in diesem Detektor?`,
            n * prob,
            "Elektronen",
            "P ≈ |ψ|² · Δx, N_erwartet = N · P",
            `P = ${fmt(dens, 1)} · 10⁹ m⁻¹ · ${dxPm} · 10⁻¹² m = ${fmt(prob, 4)}; erwartet ${n} · ${fmt(prob, 4)} = ${fmt(n * prob, 2)} Elektronen.`,
          )
        : task(
            `Ist nur Spalt 1 offen, zählt ein Detektor ${single} Nachweise pro Minute, mit nur Spalt 2 ebenso viele. Beide Anteile der Wellenfunktion kommen dort mit dem Phasenunterschied Δφ = ${dphi}° an. Wie viele Nachweise pro Minute erwartest du mit beiden Spalten?`,
            both,
            "1/min",
            "|ψ₁ + ψ₂|² = |ψ₁|² + |ψ₂|² + 2 · |ψ₁| · |ψ₂| · cos Δφ",
            `Mit |ψ₁|² = |ψ₂|² ∝ ${single}: ${single} + ${single} + 2 · ${single} · cos ${dphi}° = ${fmt(both, 2)} pro Minute.`,
          );
    }

    case "whichpath": {
      const imax = 200 + 20 * a;
      const imin = 10 * b;
      const vis = (imax - imin) / (imax + imin);
      const D = [0.2, 0.4, 0.5, 0.6, 0.8][c - 1];
      return level === 1
        ? task(
            `Im Interferenzmuster zählst du im Maximum ${imax} und im benachbarten Minimum ${imin} Nachweise. Berechne die Sichtbarkeit V = (N_max − N_min)/(N_max + N_min) in Prozent.`,
            vis * 100,
            "%",
            "V = (N_max − N_min) / (N_max + N_min)",
            `V = (${imax} − ${imin}) / (${imax} + ${imin}) = ${fmt(vis * 100, 2)} %.`,
          )
        : task(
            `Eine Markierung liefert die Weginformation D = ${fmt(D, 1)}. Welche Sichtbarkeit bleibt höchstens? (Ergänzung: V² + D² ≤ 1.) Gib V in Prozent an.`,
            Math.sqrt(1 - D * D) * 100,
            "%",
            "V = √(1 − D²)",
            `V = √(1 − ${fmt(D, 1)}²) = ${fmt(Math.sqrt(1 - D * D) * 100, 2)} %. Mehr Weginformation bedeutet weniger Interferenz.`,
          );
    }

    case "measurement": {
      const ang = [15, 30, 45, 60, 75, 20, 40][a - 2];
      const n = 100 * b;
      const pr = Math.cos((ang * Math.PI) / 180) ** 2;
      const a1 = [30, 45, 60][c % 3];
      const n2 = 1000 * b;
      const two = n2 * Math.cos((a1 * Math.PI) / 180) ** 2 * Math.cos(((90 - a1) * Math.PI) / 180) ** 2;
      return level === 1
        ? task(
            `${n} Photonen sind vertikal polarisiert und treffen auf ein Polarisationsfilter, dessen Durchlassrichtung um ${ang}° gegen die Vertikale gedreht ist. Wie viele Photonen erwartest du hinter dem Filter?`,
            n * pr,
            "Photonen",
            "P = cos²(α − β), N = N₀ · P",
            `P = cos²(${ang}°) = ${fmt(pr, 4)} ⇒ N = ${n} · ${fmt(pr, 4)} = ${fmt(n * pr, 2)}.`,
          )
        : task(
            `${n2} vertikal polarisierte Photonen laufen durch ein Filter unter ${a1}° und danach durch ein horizontales Filter (90°). Wie viele Photonen erwartest du hinter beiden Filtern?`,
            two,
            "Photonen",
            "Nach jeder Messung ist das Photon in der Filterrichtung polarisiert: P = cos²(α₁) · cos²(90° − α₁)",
            `P = cos²(${a1}°) · cos²(${90 - a1}°) = ${fmt(two / n2, 4)} ⇒ ${fmt(two, 2)} Photonen, obwohl gekreuzte Filter allein kein Photon durchlassen.`,
          );
    }

    case "entangled": {
      const d = [15, 30, 45, 60, 75, 20, 40][a - 2];
      const same = Math.cos((d * Math.PI) / 180) ** 2;
      const n = 200 * b;
      return level === 1
        ? task(
            `Alice und Bob messen verschränkte Photonenpaare mit Filtern, deren Richtungen sich um ${d}° unterscheiden. Mit welcher Wahrscheinlichkeit erhalten beide dasselbe Ergebnis? Gib sie in Prozent an.`,
            same * 100,
            "%",
            "P(gleich) = cos²(α − β)",
            `P(gleich) = cos²(${d}°) = ${fmt(same * 100, 2)} %.`,
          )
        : task(
            `Bei ${n} verschränkten Paaren stehen die Filter um ${d}° gegeneinander. Wie viele Paare mit verschiedenen Ergebnissen erwartest du?`,
            n * (1 - same),
            "Paare",
            "P(verschieden) = 1 − cos²(α − β) = sin²(α − β)",
            `sin²(${d}°) = ${fmt(1 - same, 4)} ⇒ ${n} · ${fmt(1 - same, 4)} = ${fmt(n * (1 - same), 2)} Paare.`,
          );
    }

    case "wavepacket": {
      const dxPm = 50 * a;
      const dp = H_PLANCK / (4 * Math.PI * dxPm * 1e-12);
      const dv = dp / M_E / 1e3;
      const m = 0.05 * b;
      const dxUm = c;
      const dv2 = H_PLANCK / (4 * Math.PI * dxUm * 1e-6) / m;
      return level === 1
        ? task(
            `Ein Elektron ist auf Δx = ${dxPm} pm lokalisiert. Wie groß ist die Geschwindigkeitsunbestimmtheit mindestens? Gib Δv in km/s an.`,
            dv,
            "km/s",
            "Δx · Δp ≥ h / (4π), Δv = Δp / m_e",
            `Δp ≥ 6,626 · 10⁻³⁴ / (4π · ${dxPm} · 10⁻¹²) N·s = ${fmt(dp * 1e25, 3)} · 10⁻²⁵ N·s; Δv = Δp / m_e = ${fmt(dv, 3)} km/s.`,
          )
        : task(
            `Eine Kugel (m = ${fmt(m, 2)} kg) wird auf Δx = ${dxUm} µm genau gemessen. Berechne die kleinstmögliche Geschwindigkeitsunbestimmtheit in 10⁻²⁸ m/s und beurteile, ob sie messbar ist.`,
            dv2 / 1e-28,
            "· 10⁻²⁸ m/s",
            "Δv ≥ h / (4π · m · Δx)",
            `Δv ≥ 6,626 · 10⁻³⁴ / (4π · ${fmt(m, 2)} · ${dxUm} · 10⁻⁶) m/s = ${fmt(dv2 / 1e-28, 3)} · 10⁻²⁸ m/s: weit unter jeder Messgenauigkeit, die klassische Beschreibung genügt.`,
          );
    }

    case "eraser": {
      const th = 15 * c;
      const vis = Math.abs(Math.sin((2 * th * Math.PI) / 180));
      const phi = [0, 60, 90, 120, 150, 30][b - 1];
      const n = 1000 * a;
      const p1 = 0.25 * (1 + Math.sin((2 * th * Math.PI) / 180) * Math.cos((phi * Math.PI) / 180));
      return level === 1
        ? task(
            `Die Wege eines Interferometers sind mit Polarisation 0° und 90° markiert. Hinter dem Ausgang steht ein Radierer-Polarisator unter θ = ${th}°. Berechne die Sichtbarkeit V = |sin(2θ)| in Prozent.`,
            vis * 100,
            "%",
            "V = |sin(2θ)|",
            `V = |sin(${2 * th}°)| = ${fmt(vis * 100, 2)} %.`,
          )
        : task(
            `Im Quantenradierer (Markierung 0°/90°, Radierer θ = ${th}°, Phasenunterschied φ = ${phi}°) gilt P(D1) = ¼ · (1 + sin(2θ) · cos φ). Wie viele von ${n} Photonen erwartest du an D1?`,
            n * p1,
            "Photonen",
            "P(D1) = ¼ · (1 + sin 2θ · cos φ)",
            `P(D1) = ¼ · (1 + ${fmt(Math.sin((2 * th * Math.PI) / 180), 3)} · ${fmt(Math.cos((phi * Math.PI) / 180), 3)}) = ${fmt(p1, 4)} ⇒ ${fmt(n * p1, 2)} Photonen.`,
          );
    }

    case "decoherence": {
      const v = 100 + 50 * a;
      const lam = H_PLANCK / (720 * U_ATOMIC * v) / 1e-12;
      const mG = 50 + 10 * b;
      const v2 = 10 * c;
      const lam2 = H_PLANCK / (mG * 1e-3 * v2) / 1e-35;
      return level === 1
        ? task(
            `C₆₀-Moleküle (m = 720 u) fliegen mit v = ${v} m/s durch ein Gitter. Berechne ihre De-Broglie-Wellenlänge in pm.`,
            lam,
            "pm",
            "λ = h / (m · v), 1 u = 1,661 · 10⁻²⁷ kg",
            `m = 720 · 1,661 · 10⁻²⁷ kg = ${fmt(720 * U_ATOMIC * 1e24, 3)} · 10⁻²⁴ kg; λ = h / (m · v) = ${fmt(lam, 3)} pm.`,
          )
        : task(
            `Ein Tennisball (m = ${mG} g) fliegt mit v = ${v2} m/s. Berechne seine De-Broglie-Wellenlänge in 10⁻³⁵ m und begründe, warum kein Interferenzmuster beobachtbar ist.`,
            lam2,
            "· 10⁻³⁵ m",
            "λ = h / (m · v)",
            `λ = 6,626 · 10⁻³⁴ / (${fmt(mG / 1000, 3)} · ${v2}) m = ${fmt(lam2, 3)} · 10⁻³⁵ m. Das ist viel kleiner als jedes Atom; außerdem zerstören ständige Stöße mit Luftmolekülen jede Kohärenz (Dekohärenz).`,
          );
    }

    case "qkd": {
      const f = 10 * a;
      const qber = 0.25 * (f / 100);
      const k = 400 * b;
      return level === 1
        ? task(
            `Ein Lauscher misst ${f} % der Photonen in zufälliger Basis und schickt sie weiter. Welche Fehlerrate (QBER) erwarten Alice und Bob im gesiebten Schlüssel? Gib sie in Prozent an.`,
            qber * 100,
            "%",
            "QBER = 25 % · Anteil abgehörter Photonen",
            `Bei einem abgehörten Photon wählt der Lauscher in der Hälfte der Fälle die falsche Basis; dann ist Bobs Bit zur Hälfte falsch: 0,5 · 0,5 = 25 %. QBER = 25 % · ${fmt(f / 100, 1)} = ${fmt(qber * 100, 2)} %.`,
          )
        : task(
            `Alice und Bob vergleichen ${k} Bits ihres gesiebten Schlüssels öffentlich. Ein Lauscher hat ${f} % der Photonen abgehört. Wie viele abweichende Bits erwarten sie in der Stichprobe?`,
            k * qber,
            "Bits",
            "N_Fehler = N_Stichprobe · 0,25 · f",
            `${k} · 0,25 · ${fmt(f / 100, 1)} = ${fmt(k * qber, 2)} Bits. So viele Fehler verraten den Lauscher; die verglichenen Bits werden danach verworfen.`,
          );
    }

    case "well": {
      const L = 0.2 + 0.1 * a;
      const n = c;
      const e = (n * n * H_PLANCK ** 2) / (8 * M_E * (L * 1e-9) ** 2) / E_CHARGE;
      const L2 = 0.8 + 0.1 * b;
      const dE = (3 * H_PLANCK ** 2) / (8 * M_E * (L2 * 1e-9) ** 2) / E_CHARGE;
      return level === 1
        ? task(
            `Ein Elektron ist in einem unendlich hohen Potentialtopf der Breite L = ${fmt(L, 1)} nm eingeschlossen. Berechne die Energie des Zustands n = ${n} in eV.`,
            e,
            "eV",
            "E_n = n² · h² / (8 · m_e · L²)",
            `E_${n} = ${n * n} · (6,626 · 10⁻³⁴)² / (8 · 9,109 · 10⁻³¹ · (${fmt(L, 1)} · 10⁻⁹)²) J = ${fmt(e * E_CHARGE * 1e19, 3)} · 10⁻¹⁹ J = ${fmt(e, 3)} eV.`,
          )
        : task(
            `Ein Farbstoffmolekül wird als Potentialtopf der Länge L = ${fmt(L2, 1)} nm für ein Elektron modelliert. Welche Wellenlänge in nm hat ein Photon, das das Elektron von n = 1 nach n = 2 anregt?`,
            HC_EV_NM / dE,
            "nm",
            "ΔE = (2² − 1²) · h² / (8 · m_e · L²), λ = h · c / ΔE",
            `ΔE = 3 · h² / (8 · m_e · L²) = ${fmt(dE, 3)} eV; λ = 1239,8 eV·nm / ${fmt(dE, 3)} eV = ${fmt(HC_EV_NM / dE, 3)} nm.`,
          );
    }

    case "shooting": {
      const n = c;
      const L = 0.5 + 0.1 * a;
      const k = (n * Math.PI) / L;
      const frac = [0.25, 0.5, 0.2, 0.4, 0.3][b - 2] ?? 0.25;
      const n2 = (a % 3) + 1;
      const P = frac - Math.sin(2 * n2 * Math.PI * frac) / (2 * n2 * Math.PI);
      return level === 1
        ? task(
            `Für den Topf der Breite L = ${fmt(L, 1)} nm lösen ψ_n(x) = A · sin(k · x) die stationäre Schrödinger-Gleichung, wenn ψ(L) = 0 gilt. Berechne die Wellenzahl k für n = ${n} in nm⁻¹.`,
            k,
            "nm⁻¹",
            "ψ(L) = 0 ⇒ k · L = n · π",
            `k = n · π / L = ${n} · π / ${fmt(L, 1)} nm = ${fmt(k, 3)} nm⁻¹.`,
          )
        : task(
            `Ein Elektron befindet sich im Zustand n = ${n2} eines unendlich hohen Topfs der Breite L. Mit welcher Wahrscheinlichkeit wird es zwischen x = 0 und x = ${fmt(frac, 2)} · L nachgewiesen? Gib sie in Prozent an.`,
            P * 100,
            "%",
            "P = ∫ |ψ|² dx mit ψ = √(2/L) · sin(nπx/L) ⇒ P = x/L − sin(2nπx/L) / (2nπ)",
            `P = ${fmt(frac, 2)} − sin(2 · ${n2} · π · ${fmt(frac, 2)}) / (2 · ${n2} · π) = ${fmt(P * 100, 2)} %.`,
          );
    }

    case "finitewell": {
      const diff = a;
      const delta = HBAR / Math.sqrt(2 * M_E * diff * E_CHARGE) / 1e-12;
      const bNm = 0.1 * c;
      const T = Math.exp((-2 * bNm * 1e-9) / (delta * 1e-12)) * 100;
      return level === 1
        ? task(
            `Ein Elektron liegt ${diff} eV unter dem Rand eines endlich tiefen Topfs. Berechne seine Eindringtiefe δ = ħ / √(2 · m_e · (V₀ − E)) in pm.`,
            delta,
            "pm",
            "δ = ħ / √(2 · m_e · (V₀ − E)), ħ = h / (2π)",
            `δ = 1,055 · 10⁻³⁴ J·s / √(2 · 9,109 · 10⁻³¹ kg · ${diff} · 1,602 · 10⁻¹⁹ J) = ${fmt(delta, 3)} pm.`,
          )
        : task(
            `Dasselbe Elektron (${diff} eV unter der Barrierenhöhe) trifft auf eine Wand der Breite b = ${fmt(bNm, 1)} nm. Schätze die Tunnelwahrscheinlichkeit T ≈ e^(−2b/δ) in Prozent ab.`,
            T,
            "%",
            "δ = ħ / √(2 · m_e · (V₀ − E)), T ≈ e^(−2b/δ)",
            `δ = ${fmt(delta, 2)} pm; T ≈ e^(−2 · ${fmt(bNm * 1000, 0)} / ${fmt(delta, 2)}) = ${fmt(T, 4)} %.`,
            4,
          );
    }

    case "orbital": {
      const n = c;
      const l = Math.min(n - 1, b - 2);
      return level === 1
        ? task(
            `Wie viele Elektronenzustände (einschließlich Spin) gibt es im Wasserstoffatom zur Hauptquantenzahl n = ${n}?`,
            2 * n * n,
            "Zustände",
            "Zu n gehören l = 0 … n − 1, zu l gehören m = −l … +l, dazu zwei Spinstellungen: 2n²",
            `2 · ${n}² = ${2 * n * n} Zustände.`,
            0,
          )
        : task(
            `Wie viele Elektronen können nach dem Pauli-Prinzip die Zustände mit n = ${Math.max(n, l + 1)} und l = ${l} höchstens besetzen?`,
            2 * (2 * l + 1),
            "Elektronen",
            "m = −l … +l (2l + 1 Werte), je zwei Spinstellungen",
            `2 · (2 · ${l} + 1) = ${2 * (2 * l + 1)} Elektronen.`,
            0,
          );
    }

    case "hspec": {
      const lower = (c % 2) + 1;
      const upper = lower + b - 1;
      const dE = hydrogenLevel(upper) - hydrogenLevel(lower);
      const lam = HC_EV_NM / dE;
      const n = (a % 4) + 2;
      const lim = HC_EV_NM / (RYDBERG_EV / (n * n));
      return level === 1
        ? task(
            `Ein Wasserstoffatom geht von n = ${upper} nach n = ${lower} über. Berechne die Wellenlänge des emittierten Photons in nm (E_n = −13,6 eV / n²).`,
            lam,
            "nm",
            "ΔE = 13,6 eV · (1/n₁² − 1/n₂²), λ = h · c / ΔE",
            `ΔE = 13,6 eV · (1/${lower * lower} − 1/${upper * upper}) = ${fmt(dE, 3)} eV; λ = 1239,8 eV·nm / ${fmt(dE, 3)} eV = ${fmt(lam, 3)} nm.`,
          )
        : task(
            `Welche Wellenlänge in nm hat die Seriengrenze der Serie, deren Linien alle auf n = ${n} enden? Gegen diesen Wert drängen sich die Linien zusammen.`,
            lim,
            "nm",
            "Seriengrenze: Übergang von n = ∞ nach n₁, ΔE = 13,6 eV / n₁²",
            `ΔE = 13,6 eV / ${n * n} = ${fmt(RYDBERG_EV / (n * n), 3)} eV; λ = 1239,8 / ${fmt(RYDBERG_EV / (n * n), 3)} nm = ${fmt(lim, 3)} nm.`,
          );
    }

    case "hlike": {
      const Z = c + 1;
      const dE = RYDBERG_EV * Z * Z * 0.75;
      const Z2 = 20 + a * 2;
      const dE2 = RYDBERG_EV * (Z2 - 1) ** 2 * 0.75;
      return level === 1
        ? task(
            `Ein wasserstoffähnliches Ion mit Z = ${Z} besitzt nur ein Elektron. Berechne die Wellenlänge des Übergangs n = 2 → n = 1 in nm.`,
            HC_EV_NM / dE,
            "nm",
            "E_n = −13,6 eV · Z² / n², λ = h · c / ΔE",
            `ΔE = 13,6 eV · ${Z * Z} · (1 − 1/4) = ${fmt(dE, 2)} eV; λ = 1239,8 eV·nm / ${fmt(dE, 2)} eV = ${fmt(HC_EV_NM / dE, 3)} nm.`,
          )
        : task(
            `Schätze mit dem Moseley-Gesetz die Wellenlänge der K_α-Linie eines Elements mit Z = ${Z2} in pm ab.`,
            (HC_EV_NM / dE2) * 1000,
            "pm",
            "E_Kα ≈ 13,6 eV · (Z − 1)² · (1 − 1/4)",
            `E ≈ 13,6 eV · ${Z2 - 1}² · ¾ = ${fmt(dE2, 0)} eV; λ = 1239,8 eV·nm / ${fmt(dE2, 0)} eV = ${fmt((HC_EV_NM / dE2) * 1000, 3)} pm.`,
          );
    }

    case "levels": {
      const dE = 1.5 + 0.3 * a;
      const lam = HC_EV_NM / dE;
      const lamNm = 400 + 25 * b;
      return level === 1
        ? task(
            `Zwei Energieniveaus eines Atoms liegen ΔE = ${fmt(dE, 1)} eV auseinander. Welche Wellenlänge in nm hat das Licht beim Übergang zwischen ihnen?`,
            lam,
            "nm",
            "λ = h · c / ΔE",
            `λ = 1239,8 eV·nm / ${fmt(dE, 1)} eV = ${fmt(lam, 3)} nm.`,
          )
        : task(
            `In einem Absorptionsspektrum fehlt Licht der Wellenlänge ${lamNm} nm. Wie groß ist der Abstand der beteiligten Energieniveaus in eV?`,
            HC_EV_NM / lamNm,
            "eV",
            "ΔE = h · c / λ",
            `ΔE = 1239,8 eV·nm / ${lamNm} nm = ${fmt(HC_EV_NM / lamNm, 3)} eV. Genau diese Photonen werden absorbiert und nach allen Seiten wieder abgestrahlt.`,
          );
    }

    case "pauli": {
      const eg = 1.4 + 0.2 * a;
      const L = 2 + 0.5 * b;
      const dE = (3 * H_PLANCK ** 2) / (8 * M_E * (L * 1e-9) ** 2) / E_CHARGE;
      return level === 1
        ? task(
            `Eine LED hat die Energielücke E_g = ${fmt(eg, 1)} eV. Welche Wellenlänge in nm hat ihr Licht?`,
            HC_EV_NM / eg,
            "nm",
            "λ = h · c / E_g",
            `λ = 1239,8 eV·nm / ${fmt(eg, 1)} eV = ${fmt(HC_EV_NM / eg, 3)} nm.`,
          )
        : task(
            `Ein Quantenpunkt wird für ein Elektron als eindimensionaler Topf der Breite L = ${fmt(L, 1)} nm modelliert (Elektronenmasse m_e). Welche Energie in eV braucht der Übergang von n = 1 nach n = 2?`,
            dE,
            "eV",
            "ΔE = 3 · h² / (8 · m_e · L²)",
            `ΔE = 3 · (6,626 · 10⁻³⁴)² / (8 · 9,109 · 10⁻³¹ · (${fmt(L, 1)} · 10⁻⁹)²) J = ${fmt(dE, 3)} eV. Kleinere Quantenpunkte leuchten blauer.`,
          );
    }

    case "franckhertz": {
      const e = [4.9, 4.67, 5.46, 6.7, 4.9, 16.7][b - 1];
      const v = Math.sqrt((2 * 4.9 * E_CHARGE) / M_E) / 1e6;
      const u = 10 + a * 2.5;
      return level === 1
        ? task(
            `Quecksilberatome werden durch Elektronenstöße um ΔE = ${fmt(e, 2)} eV angeregt. Welche Wellenlänge in nm hat das Licht, das sie beim Zurückfallen aussenden?`,
            HC_EV_NM / e,
            "nm",
            "λ = h · c / ΔE",
            `λ = 1239,8 eV·nm / ${fmt(e, 2)} eV = ${fmt(HC_EV_NM / e, 3)} nm${e === 4.9 ? " (ultraviolett)" : ""}.`,
          )
        : level === 2 && a % 2 === 0
          ? task(
              `Wie schnell ist ein Elektron, das gerade die Anregungsenergie 4,9 eV von Quecksilber erreicht hat? Gib v in 10⁶ m/s an.`,
              v,
              "· 10⁶ m/s",
              "½ · m_e · v² = e · U",
              `v = √(2 · 4,9 · 1,602 · 10⁻¹⁹ J / 9,109 · 10⁻³¹ kg) = ${fmt(v, 3)} · 10⁶ m/s.`,
            )
          : task(
              `In einer Franck-Hertz-Röhre mit Quecksilber steigt U_B bis ${fmt(u, 1)} V. Wie viele unelastische Stöße mit je 4,9 eV kann ein Elektron auf seinem Weg höchstens ausführen?`,
              Math.floor(u / 4.9),
              "Stöße",
              "k_max = ganzzahliger Anteil von U_B / 4,9 V",
              `${fmt(u, 1)} V / 4,9 V = ${fmt(u / 4.9, 2)} ⇒ höchstens ${Math.floor(u / 4.9)} Stöße; entsprechend viele Strommaxima liegen unter ${fmt(u, 1)} V.`,
              0,
            );
    }

    case "probe": {
      const eKev = 5 * a;
      const lam = (HC_EV_NM / (eKev * 1000)) * 1000;
      const eGev = c;
      const mc2 = 0.000511;
      const pc = Math.sqrt(eGev * eGev + 2 * eGev * mc2);
      const lam2 = (HC_EV_NM / (pc * 1e9)) * 1e6;
      return level === 1
        ? task(
            `Welche Wellenlänge in pm hat ein Röntgenphoton mit der Energie E = ${eKev} keV?`,
            lam,
            "pm",
            "λ = h · c / E",
            `λ = 1239,8 eV·nm / ${eKev * 1000} eV = ${fmt(lam, 3)} pm.`,
          )
        : task(
            `Elektronen mit der kinetischen Energie ${eGev} GeV sollen Protonen abtasten. Berechne ihre Wellenlänge relativistisch in fm.`,
            lam2,
            "fm",
            "p · c = √(E_kin² + 2 · E_kin · m_e · c²), λ = h · c / (p · c)",
            `p · c = √(${eGev}² + 2 · ${eGev} · 0,000511) GeV = ${fmt(pc, 5)} GeV; λ = 1239,8 eV·nm / (${fmt(pc, 5)} · 10⁹ eV) = ${fmt(lam2, 3)} fm. Das ist etwa so groß wie ein Proton.`,
          );
    }

    case "xrd": {
      const lam = [154, 71][c % 2];
      const th = 10 + 2 * a;
      const d = lam / (2 * Math.sin((th * Math.PI) / 180));
      const dPm = 200 + 25 * b;
      const D = 50 + 10 * c;
      const th2 = Math.asin(154 / (2 * dPm));
      const r = D * Math.tan(2 * th2);
      return level === 1
        ? task(
            `Röntgenstrahlung mit λ = ${lam} pm wird an einer Netzebenenschar unter dem Glanzwinkel ϑ = ${th}° in erster Ordnung reflektiert. Berechne den Netzebenenabstand d in pm.`,
            d,
            "pm",
            "2 · d · sin ϑ = k · λ",
            `d = λ / (2 · sin ϑ) = ${lam} pm / (2 · sin ${th}°) = ${fmt(d, 3)} pm.`,
          )
        : task(
            `Beim Debye-Scherrer-Verfahren (Cu-K_α, λ = 154 pm) steht ein ebener Schirm D = ${D} mm hinter der Probe. Welchen Radius in mm hat der Ring zu Netzebenen mit d = ${dPm} pm?`,
            r,
            "mm",
            "sin ϑ = λ / (2d), Ablenkung um 2ϑ, r = D · tan(2ϑ)",
            `ϑ = arcsin(154 / ${2 * dPm}) = ${fmt((th2 * 180) / Math.PI, 3)}°; r = ${D} mm · tan(${fmt((2 * th2 * 180) / Math.PI, 3)}°) = ${fmt(r, 3)} mm.`,
          );
    }

    case "binding": {
      const list = [
        { name: "He-4", Z: 2, N: 2, m: ATOMIC_MASS.He4 },
        { name: "C-12", Z: 6, N: 6, m: ATOMIC_MASS.C12 },
        { name: "O-16", Z: 8, N: 8, m: ATOMIC_MASS.O16 },
        { name: "Fe-56", Z: 26, N: 30, m: ATOMIC_MASS.Fe56 },
        { name: "U-235", Z: 92, N: 143, m: ATOMIC_MASS.U235 },
      ];
      const k = list[(a + b) % list.length];
      const dm = k.Z * ATOMIC_MASS.H1 + k.N * ATOMIC_MASS.n - k.m;
      const eb = dm * MEV_PER_U;
      return level === 1
        ? task(
            `Berechne die Bindungsenergie des Kerns ${k.name} in MeV. Atommasse ${fmt(k.m, 6)} u, m(H-1) = 1,007825 u, m_n = 1,008665 u, 1 u · c² = 931,494 MeV.`,
            eb,
            "MeV",
            "Δm = Z · m(H-1) + N · m_n − m_Atom, E_B = Δm · c²",
            `Δm = ${k.Z} · 1,007825 u + ${k.N} · 1,008665 u − ${fmt(k.m, 6)} u = ${fmt(dm, 6)} u; E_B = ${fmt(dm, 6)} · 931,494 MeV = ${fmt(eb, 3)} MeV.`,
          )
        : task(
            `Bestimme die mittlere Bindungsenergie je Nukleon von ${k.name} in MeV (Atommasse ${fmt(k.m, 6)} u, m(H-1) = 1,007825 u, m_n = 1,008665 u).`,
            eb / (k.Z + k.N),
            "MeV",
            "E_B / A mit E_B = (Z · m(H-1) + N · m_n − m_Atom) · c²",
            `E_B = ${fmt(eb, 3)} MeV; E_B / A = ${fmt(eb, 3)} MeV / ${k.Z + k.N} = ${fmt(eb / (k.Z + k.N), 3)} MeV.`,
          );
    }

    case "qvalue": {
      const dm = 0.001 * a + 0.0001 * b;
      const list = [
        { name: "Po-210 → Pb-206 + α", m: [ATOMIC_MASS.Po210, ATOMIC_MASS.Pb206, ATOMIC_MASS.He4] },
        { name: "Ra-226 → Rn-222 + α", m: [ATOMIC_MASS.Ra226, ATOMIC_MASS.Rn222, ATOMIC_MASS.He4] },
        { name: "U-238 → Th-234 + α", m: [ATOMIC_MASS.U238, ATOMIC_MASS.Th234, ATOMIC_MASS.He4] },
      ];
      const k = list[c % 3];
      const dm2 = k.m[0] - k.m[1] - k.m[2];
      return level === 1
        ? task(
            `Bei einer Kernreaktion nimmt die Gesamtmasse um Δm = ${fmt(dm, 4)} u ab. Welche Energie in MeV wird frei?`,
            dm * MEV_PER_U,
            "MeV",
            "Q = Δm · c², 1 u · c² = 931,494 MeV",
            `Q = ${fmt(dm, 4)} · 931,494 MeV = ${fmt(dm * MEV_PER_U, 3)} MeV.`,
          )
        : task(
            `Berechne den Q-Wert des α-Zerfalls ${k.name} in MeV. Atommassen: ${fmt(k.m[0], 6)} u, ${fmt(k.m[1], 6)} u und 4,002603 u.`,
            dm2 * MEV_PER_U,
            "MeV",
            "Q = (m_Mutter − m_Tochter − m_He) · c² (Atommassen; Elektronen heben sich weg)",
            `Δm = ${fmt(k.m[0], 6)} − ${fmt(k.m[1], 6)} − 4,002603 = ${fmt(dm2, 6)} u; Q = ${fmt(dm2 * MEV_PER_U, 3)} MeV.`,
          );
    }

    case "recoil": {
      const Q = 4 + 0.5 * a;
      const A = 200 + 4 * b;
      const eA = (Q * (A - 4)) / A;
      const E = 8 + c;
      const Eo = 2 + 0.5 * (a % 3);
      const At = 12 + 4 * (b % 3);
      const rec = (Math.sqrt(E) + Math.sqrt(Eo)) ** 2 / At;
      return level === 1
        ? task(
            `Ein ruhender Kern mit A = ${A} zerfällt unter α-Emission, Q = ${fmt(Q, 1)} MeV. Welche kinetische Energie in MeV erhält das α-Teilchen (Massen ≈ A · u, nicht relativistisch)?`,
            eA,
            "MeV",
            "Impulserhaltung: p_α = p_Y ⇒ E_α = Q · m_Y / (m_Y + m_α)",
            `E_α = ${fmt(Q, 1)} MeV · ${A - 4} / ${A} = ${fmt(eA, 3)} MeV; der Tochterkern erhält ${fmt((Q - eA) * 1000, 1)} keV.`,
          )
        : task(
            `Ein Neutron mit E = ${E} MeV wird an einem ruhenden Kern (A = ${At}) um 180° zurückgestreut und hat danach E′ = ${fmt(Eo, 1)} MeV. Berechne die Anregungsenergie des Kerns in MeV (Massen ≈ A · u).`,
            E - Eo - rec,
            "MeV",
            "Impuls: P_Kern = p + p′ ⇒ E_Rück = (m/M) · (√E + √E′)², E* = E − E′ − E_Rück",
            `E_Rück = (1/${At}) · (√${E} + √${fmt(Eo, 1)})² MeV = ${fmt(rec, 3)} MeV; E* = ${E} − ${fmt(Eo, 1)} − ${fmt(rec, 3)} = ${fmt(E - Eo - rec, 3)} MeV.`,
          );
    }

    case "nucleuswell": {
      const L = 5 + 1 * a;
      const e1 = H_PLANCK ** 2 / (8 * M_N * (L * 1e-15) ** 2) / E_CHARGE / 1e6;
      const L2 = 6 + b;
      const dE = (3 * H_PLANCK ** 2) / (8 * M_N * (L2 * 1e-15) ** 2) / E_CHARGE / 1e6;
      return level === 1
        ? task(
            `Ein Nukleon (m = 1,675 · 10⁻²⁷ kg) wird in einem eindimensionalen Topf der Breite L = ${L} fm modelliert. Berechne E₁ in MeV.`,
            e1,
            "MeV",
            "E₁ = h² / (8 · m · L²)",
            `E₁ = (6,626 · 10⁻³⁴)² / (8 · 1,675 · 10⁻²⁷ · (${L} · 10⁻¹⁵)²) J = ${fmt(e1, 3)} MeV: Kernenergien liegen im MeV-Bereich, Hüllenenergien im eV-Bereich.`,
          )
        : task(
            `Im Topfmodell (L = ${L2} fm, Nukleonenmasse 1,675 · 10⁻²⁷ kg) geht ein Nukleon von n = 2 nach n = 1 über. Welche Wellenlänge in pm hätte das γ-Photon?`,
            (HC_EV_NM / (dE * 1e6)) * 1000,
            "pm",
            "ΔE = 3 · h² / (8 · m · L²), λ = h · c / ΔE",
            `ΔE = ${fmt(dE, 3)} MeV; λ = 1239,8 eV·nm / (${fmt(dE, 3)} · 10⁶ eV) = ${fmt((HC_EV_NM / (dE * 1e6)) * 1000, 4)} pm.`,
            4,
          );
    }

    case "barrier": {
      const Z = 80 + 2 * a;
      const R = 7 + c;
      const eC = (COULOMB_MEV_FM * 2 * Z) / R;
      const Ea = 4 + 0.5 * b;
      const rT = (COULOMB_MEV_FM * 2 * Z) / Ea;
      return level === 1
        ? task(
            `Schätze die Höhe der Coulomb-Barriere für ein α-Teilchen (Ladung 2e) an einem Tochterkern mit Z = ${Z} im Abstand R = ${R} fm ab (e²/(4π·ε₀) = 1,44 MeV·fm).`,
            eC,
            "MeV",
            "E_C = 1,44 MeV·fm · 2 · Z / R",
            `E_C = 1,44 · 2 · ${Z} / ${R} MeV = ${fmt(eC, 3)} MeV, weit mehr als die typische α-Energie von 4 bis 9 MeV.`,
          )
        : task(
            `Ein α-Teilchen mit E_α = ${fmt(Ea, 1)} MeV verlässt einen Tochterkern mit Z = ${Z}. Ab welchem Abstand r_t in fm wäre es klassisch frei?`,
            rT,
            "fm",
            "E_α = 1,44 MeV·fm · 2 · Z / r_t",
            `r_t = 1,44 · 2 · ${Z} / ${fmt(Ea, 1)} fm = ${fmt(rT, 3)} fm. Zwischen Kernrand und r_t muss es tunneln.`,
          );
    }

    case "spectra": {
      const Q = [0.156, 0.514, 0.546, 1.311, 0.019][c - 1];
      const ee = Number((Q * (0.2 + 0.1 * (a % 5))).toFixed(3));
      const eMev = [0.662, 1.173, 1.333, 0.186, 0.511, 2.614][b - 1];
      return level === 1
        ? task(
            `Ein β⁻-Strahler hat den Q-Wert ${fmt(Q, 3)} MeV. Ein Elektron wird mit ${fmt(ee, 3)} MeV registriert. Welche Energie in MeV trägt das Antineutrino (Rückstoß vernachlässigt)?`,
            Q - ee,
            "MeV",
            "Q = E_e + E_ν̄",
            `E_ν̄ = ${fmt(Q, 3)} MeV − ${fmt(ee, 3)} MeV = ${fmt(Q - ee, 3)} MeV.`,
          )
        : task(
            `Eine γ-Linie liegt bei ${fmt(eMev, 3)} MeV. Berechne die Wellenlänge der Photonen in pm.`,
            HC_EV_NM / (eMev * 1e6) * 1000,
            "pm",
            "λ = h · c / E",
            `λ = 1239,8 eV·nm / (${fmt(eMev * 1e6, 0)} eV) = ${fmt((HC_EV_NM / (eMev * 1e6)) * 1000, 4)} pm.`,
            4,
          );
    }

    case "chart": {
      const series = [
        { from: "U-238", z1: 92, a1: 238, to: "Pb-206", z2: 82, a2: 206 },
        { from: "Th-232", z1: 90, a1: 232, to: "Pb-208", z2: 82, a2: 208 },
        { from: "U-235", z1: 92, a1: 235, to: "Pb-207", z2: 82, a2: 207 },
      ][c % 3];
      const alphas = (series.a1 - series.a2) / 4;
      const betas = 2 * alphas - (series.z1 - series.z2);
      return level === 1
        ? task(
            `Die Zerfallsreihe von ${series.from} endet beim stabilen ${series.to}. Wie viele α-Zerfälle kommen darin vor?`,
            alphas,
            "α-Zerfälle",
            "Nur α-Zerfälle ändern A, und zwar um 4: n_α = ΔA / 4",
            `n_α = (${series.a1} − ${series.a2}) / 4 = ${alphas}.`,
            0,
          )
        : task(
            `Wie viele β⁻-Zerfälle enthält die Reihe von ${series.from} (Z = ${series.z1}) nach ${series.to} (Z = ${series.z2})?`,
            betas,
            "β⁻-Zerfälle",
            "n_α = ΔA / 4; ΔZ = 2 · n_α − n_β",
            `n_α = ${alphas}; Z sinkt um ${series.z1 - series.z2}: n_β = 2 · ${alphas} − ${series.z1 - series.z2} = ${betas}.`,
            0,
          );
    }

    case "gm": {
      const gross = 1200 + 100 * a;
      const t = 5;
      const bg = 20 + 2 * b;
      const m = 1000 * c;
      const tau = 100e-6;
      const nTrue = m / (1 - m * tau);
      return level === 1
        ? task(
            `Ein Zählrohr registriert mit Präparat in ${t} min ${gross} Impulse. Ohne Präparat misst du einen Nulleffekt von ${bg} Impulsen pro Minute. Berechne die Netto-Zählrate in 1/min.`,
            gross / t - bg,
            "1/min",
            "n_netto = N / t − n₀",
            `${gross} / ${t} min − ${bg} 1/min = ${fmt(gross / t - bg, 1)} 1/min.`,
          )
        : task(
            `Ein Zählrohr mit der Totzeit τ = 100 µs zeigt m = ${m} Impulse pro Sekunde an. Wie groß ist die wahre Zählrate in 1/s?`,
            nTrue,
            "1/s",
            "n = m / (1 − m · τ)",
            `n = ${m} / (1 − ${m} · 10⁻⁴) 1/s = ${fmt(nTrue, 2)} 1/s; ${fmt((1 - m / nTrue) * 100, 1)} % der Ereignisse gehen verloren.`,
          );
    }

    case "decay": {
      const n0 = 1000 * a;
      const T = 5 * b;
      const t = 5 * c * 2;
      const nT = n0 * 0.5 ** (t / T);
      const half = [8.02, 30.08, 5.27, 2.7][c % 4];
      const names = ["I-131", "Cs-137", "Co-60", "Au-198"];
      const units = ["d", "a", "a", "d"];
      const mol = [131, 137, 60, 198][c % 4];
      const massUg = a;
      const sec = half * (units[c % 4] === "d" ? 86400 : YEAR_S);
      const N = ((massUg * 1e-6) / mol) * N_A;
      const A = (ln2 / sec) * N / 1e9;
      return level === 1
        ? task(
            `Von ${n0} instabilen Kernen mit T½ = ${T} min: Wie viele sind nach ${t} min im Mittel noch nicht zerfallen?`,
            nT,
            "Kerne",
            "N(t) = N₀ · (1/2)^(t / T½)",
            `N = ${n0} · 0,5^(${t}/${T}) = ${fmt(nT, 2)}. Eine echte Zählung streut um diesen Wert.`,
          )
        : task(
            `Berechne die Aktivität von ${massUg} µg ${names[c % 4]} (T½ = ${fmt(half, 2)} ${units[c % 4]}, molare Masse ${mol} g/mol) in GBq.`,
            A,
            "GBq",
            "N = m / M · N_A, λ = ln 2 / T½, A = λ · N",
            `N = ${massUg} · 10⁻⁶ g / ${mol} g/mol · 6,022 · 10²³ /mol = ${fmt(N / 1e16, 3)} · 10¹⁶; λ = ln 2 / (${fmt(sec, 0)} s) ⇒ A = ${fmt(A, 3)} GBq.`,
          );
    }

    case "decayeuler": {
      const T = 2 * a;
      const tau = T / ln2;
      const t = 5 * b;
      const lam = 0.01 * c * 5;
      const frac = Math.exp(-lam * t) * 100;
      return level === 1
        ? task(
            `Ein Nuklid hat die Halbwertszeit T½ = ${T} min. Berechne seine mittlere Lebensdauer τ in min.`,
            tau,
            "min",
            "τ = 1 / λ = T½ / ln 2",
            `τ = ${T} min / 0,6931 = ${fmt(tau, 3)} min. τ ist um etwa 44 % größer als T½.`,
          )
        : task(
            `Aus dN/dt = −λ · N mit λ = ${fmt(lam, 2)} s⁻¹ folgt N(t) = N₀ · e^(−λt). Wie viel Prozent der Kerne sind nach t = ${t} s noch vorhanden?`,
            frac,
            "%",
            "N / N₀ = e^(−λ · t)",
            `e^(−${fmt(lam, 2)} · ${t}) = ${fmt(frac / 100, 4)} ⇒ ${fmt(frac, 2)} %.`,
          );
    }

    case "c14": {
      const pct = [70, 60, 50, 40, 30, 25, 20, 10][a - 1] ?? 50;
      const age = C14_HALF * Math.log2(100 / pct);
      const ratio = 1.2e-12;
      const ga = (ln2 / (C14_HALF * YEAR_S)) * (ratio * N_A) / 12;
      const share = [80, 60, 40, 20, 10][c - 1];
      return level === 1
        ? task(
            `Ein Holzstück zeigt nur noch ${pct} % der C-14-Aktivität von frischem Holz. Wie alt ist es (T½ = 5730 a)?`,
            age,
            "a",
            "A = A₀ · (1/2)^(t / T½) ⇒ t = T½ · log₂(A₀ / A)",
            `t = 5730 a · log₂(100 / ${pct}) = ${fmt(age, 0)} a.`,
            0,
          )
        : task(
            `Lebender Kohlenstoff enthält je C-12-Atom 1,2 · 10⁻¹² C-14-Atome (T½ = 5730 a). Berechne die Aktivität von 1 g Kohlenstoff einer Probe, die nur noch ${share} % des ursprünglichen C-14 enthält, in Bq.`,
            ga * (share / 100),
            "Bq",
            "N(C-14) = 1,2 · 10⁻¹² · (1 g / 12 g/mol) · N_A, A = ln 2 / T½ · N",
            `Frisch: N = 1,2 · 10⁻¹² · 6,022 · 10²³ / 12 = ${fmt((ratio * N_A) / 12 / 1e10, 3)} · 10¹⁰; A₀ = ln 2 / (5730 · 3,156 · 10⁷ s) · N = ${fmt(ga, 3)} Bq. Probe: ${fmt(ga * (share / 100), 3)} Bq.`,
          );
    }

    case "dose": {
      const eMj = a * 2;
      const m = 60 + 5 * b;
      const D = (eMj * 1e-3) / m;
      const w = c % 2 ? 20 : 1;
      const r1 = 1;
      const r2 = 1 + c;
      const h1 = 10 * a;
      return level === 1
        ? task(
            `Ein Mensch (m = ${m} kg) absorbiert durch ${w === 20 ? "α-Strahlung" : "γ-Strahlung"} die Energie ${eMj} mJ. Berechne die Äquivalentdosis in mSv (Strahlungswichtungsfaktor w_R = ${w}).`,
            D * w * 1000,
            "mSv",
            "D = E / m, H = w_R · D",
            `D = ${eMj} · 10⁻³ J / ${m} kg = ${fmt(D * 1000, 4)} mGy; H = ${w} · D = ${fmt(D * w * 1000, 3)} mSv.`,
          )
        : task(
            `In ${r1} m Abstand von einer punktförmigen γ-Quelle beträgt die Dosisleistung ${h1} µSv/h. Wie groß ist sie in ${r2} m Abstand?`,
            (h1 * r1 * r1) / (r2 * r2),
            "µSv/h",
            "Abstandsquadratgesetz: Ḣ ∼ 1 / r²",
            `Ḣ = ${h1} µSv/h · (${r1} / ${r2})² = ${fmt((h1 * r1 * r1) / (r2 * r2), 3)} µSv/h.`,
          );
    }

    case "chain": {
      const P = 1000 * a;
      const rate = (P * 1e6) / (FISSION_MEV * 1e6 * E_CHARGE) / 1e19;
      const massKg = rate * 1e19 * 86400 * 235 * U_ATOMIC;
      return level === 1
        ? task(
            `Ein Reaktor gibt die thermische Leistung P = ${P} MW ab. Bei jeder Spaltung werden etwa 200 MeV frei. Wie viele Spaltungen finden pro Sekunde statt? Gib das Ergebnis in 10¹⁹ s⁻¹ an.`,
            rate,
            "· 10¹⁹ s⁻¹",
            "N / t = P / E_Spaltung",
            `E = 200 · 10⁶ · 1,602 · 10⁻¹⁹ J = 3,204 · 10⁻¹¹ J; N/t = ${P} · 10⁶ W / 3,204 · 10⁻¹¹ J = ${fmt(rate, 3)} · 10¹⁹ s⁻¹.`,
          )
        : task(
            `Wie viel U-235 in kg spaltet ein Reaktor mit P = ${P} MW (thermisch) an einem Tag? Rechne mit 200 MeV je Spaltung und m(U-235) = 235 u.`,
            massKg,
            "kg",
            "N = P · t / E_Spaltung, m = N · 235 u",
            `N = ${fmt(rate, 3)} · 10¹⁹ s⁻¹ · 86400 s = ${fmt((rate * 86400) / 1e5, 3)} · 10²⁴; m = N · 235 · 1,661 · 10⁻²⁷ kg = ${fmt(massKg, 3)} kg.`,
          );
    }

    case "malus": {
      const ang = 10 * a;
      const i0 = 100 * b;
      const frac = [0.75, 0.5, 0.25, 0.1, 0.9][c - 1];
      return level === 1
        ? task(
            `Hinter dem ersten Polarisationsfilter misst du ${i0} lx. Das zweite Filter ist um α = ${ang}° gedreht. Welche Beleuchtungsstärke in lx erwartest du dahinter?`,
            i0 * Math.cos((ang * Math.PI) / 180) ** 2,
            "lx",
            "I = I₀ · cos² α",
            `I = ${i0} lx · cos²(${ang}°) = ${fmt(i0 * Math.cos((ang * Math.PI) / 180) ** 2, 2)} lx.`,
          )
        : task(
            `Unter welchem Winkel α (zwischen 0° und 90°) lässt das zweite Filter nur ${fmt(frac * 100, 0)} % der Intensität hinter dem ersten Filter durch?`,
            (Math.acos(Math.sqrt(frac)) * 180) / Math.PI,
            "°",
            "cos² α = I / I₀ ⇒ α = arccos(√(I / I₀))",
            `α = arccos(√${fmt(frac, 2)}) = ${fmt((Math.acos(Math.sqrt(frac)) * 180) / Math.PI, 2)}°.`,
          );
    }

    case "optlink": {
      const bias = 5 * a;
      const amp = 5 * c;
      const bw = 10 * b;
      const sp = [0.5, 1, 2, 2.5, 5][c - 1];
      return level === 1
        ? task(
            `Eine LED wird mit dem Arbeitspunkt I₀ = ${bias} mA betrieben, das Audiosignal ändert den Strom um ΔI = ${amp} mA. Berechne den Modulationsgrad m = ΔI / I₀ in Prozent.`,
            (amp / bias) * 100,
            "%",
            "m = ΔI / I₀ (unverzerrt nur für m ≤ 100 %)",
            `m = ${amp} mA / ${bias} mA = ${fmt((amp / bias) * 100, 2)} %${amp > bias ? ": größer als 100 %, das Signal wird abgeschnitten" : ""}.`,
          )
        : task(
            `Ein Übertragungsweg stellt eine Bandbreite von ${bw} kHz bereit. Jedes Audiosignal braucht beim Frequenz-Multiplexing einschließlich Abstand ${fmt(sp, 1)} kHz. Wie viele Signale passen höchstens gleichzeitig hinein?`,
            Math.floor(bw / sp),
            "Signale",
            "Anzahl = ganzzahliger Anteil von Bandbreite / Kanalbreite",
            `${bw} kHz / ${fmt(sp, 1)} kHz = ${fmt(bw / sp, 2)} ⇒ höchstens ${Math.floor(bw / sp)} Signale.`,
            0,
          );
    }

    case "ehunc": {
      const u = 3 + 0.5 * a;
      const r = Number(ebeamRing(u, 0).rMm.toFixed(1));
      const lam = (GRAPHITE_D_PM[0] * 1e-12 * r) / 1000 / EBEAM_L;
      const p = Math.sqrt(2 * M_E * E_CHARGE * u * 1000);
      const h = (lam * p) / 1e-34;
      const dr = 0.5 * c;
      const du = b;
      const rel = (dr / r) * 100 + du / 2 + 1.5;
      return level === 1
        ? task(
            `Bei U_B = ${fmt(u, 1)} kV misst du für den inneren Ring (d = 213 pm) den Radius r = ${fmt(r, 1)} mm, der Schirm steht L = 135 mm hinter der Folie. Bestimme h mit λ ≈ d · r / L in 10⁻³⁴ J·s.`,
            h,
            "· 10⁻³⁴ J·s",
            "λ ≈ d · r / L, p = √(2 · m_e · e · U_B), h = λ · p",
            `λ ≈ 213 pm · ${fmt(r, 1)} / 135 = ${fmt(lam * 1e12, 3)} pm; p = ${fmt(p * 1e23, 3)} · 10⁻²³ N·s; h = ${fmt(h, 3)} · 10⁻³⁴ J·s.`,
          )
        : task(
            `Für dieselbe Messung gilt Δr = ${fmt(dr, 1)} mm bei r = ${fmt(r, 1)} mm, ΔU/U = ${du} % und ΔL/L = 1,5 %. Wie groß ist die relative Größtunsicherheit von h in Prozent?`,
            rel,
            "%",
            "Δh/h = Δr/r + ΔL/L + ½ · ΔU/U",
            `Δh/h = ${fmt((dr / r) * 100, 2)} % + 1,5 % + ½ · ${du} % = ${fmt(rel, 2)} %.`,
          );
    }

    case "gegenfeld": {
      const f1 = 5 + 0.5 * (a % 3);
      const f2 = f1 + 1 + 0.5 * (b % 3);
      const w = PHOTO_MATERIALS[c % 2].w;
      const u1 = Number(((H_PLANCK * f1 * 1e14) / E_CHARGE - w).toFixed(3));
      const u2 = Number(((H_PLANCK * f2 * 1e14) / E_CHARGE - w).toFixed(3));
      const h = (E_CHARGE * (u2 - u1)) / ((f2 - f1) * 1e14) / 1e-34;
      const f3 = 7 + 0.5 * (a % 4);
      const u3 = Number(((H_PLANCK * f3 * 1e14) / E_CHARGE - w).toFixed(2));
      return level === 1
        ? task(
            `Gegenfeldmethode: Bei f₁ = ${fmt(f1, 1)} · 10¹⁴ Hz ist U_G = ${fmt(u1, 3)} V, bei f₂ = ${fmt(f2, 1)} · 10¹⁴ Hz ist U_G = ${fmt(u2, 3)} V. Bestimme h in 10⁻³⁴ J·s.`,
            h,
            "· 10⁻³⁴ J·s",
            "e · U_G = h · f − W_A ⇒ h = e · ΔU_G / Δf",
            `h = 1,602 · 10⁻¹⁹ C · ${fmt(u2 - u1, 3)} V / (${fmt(f2 - f1, 1)} · 10¹⁴ Hz) = ${fmt(h, 3)} · 10⁻³⁴ J·s.`,
          )
        : task(
            `Bei f = ${fmt(f3, 1)} · 10¹⁴ Hz misst du U_G = ${fmt(u3, 2)} V. Bestimme mit h = 6,626 · 10⁻³⁴ J·s die Austrittsarbeit in eV.`,
            (H_PLANCK * f3 * 1e14) / E_CHARGE - u3,
            "eV",
            "W_A = h · f − e · U_G",
            `h · f = ${fmt((H_PLANCK * f3 * 1e14) / E_CHARGE, 3)} eV; W_A = ${fmt((H_PLANCK * f3 * 1e14) / E_CHARGE, 3)} eV − ${fmt(u3, 2)} eV = ${fmt((H_PLANCK * f3 * 1e14) / E_CHARGE - u3, 3)} eV.`,
          );
    }

    case "calibration": {
      const lines = [300, 600][c % 2];
      const ang = 10 + a;
      const lam = ((1e6 / lines) * Math.sin((ang * Math.PI) / 180));
      const x1 = Number(specPosition(435.8, 600).toFixed(1));
      const x2 = Number(specPosition(546.1, 600).toFixed(1));
      const x = Number((x1 + ((x2 - x1) * b) / 7).toFixed(1));
      const interp = 435.8 + ((x - x1) * (546.1 - 435.8)) / (x2 - x1);
      return level === 1
        ? task(
            `Ein Gitter hat ${lines} Linien pro mm. Das Maximum 1. Ordnung einer Linie erscheint unter α = ${ang}°. Berechne die Wellenlänge in nm.`,
            lam,
            "nm",
            "g · sin α = k · λ, g = 1 mm / Linienzahl",
            `g = 1 mm / ${lines} = ${fmt(1e6 / lines, 1)} nm; λ = g · sin ${ang}° = ${fmt(lam, 2)} nm.`,
          )
        : task(
            `Kalibrierung: Die Hg-Linie 435,8 nm liegt bei x₁ = ${fmt(x1, 1)} mm, die Linie 546,1 nm bei x₂ = ${fmt(x2, 1)} mm. Eine unbekannte Linie liegt bei x = ${fmt(x, 1)} mm. Bestimme ihre Wellenlänge durch lineare Interpolation in nm.`,
            interp,
            "nm",
            "λ = λ₁ + (x − x₁) · (λ₂ − λ₁) / (x₂ − x₁)",
            `λ = 435,8 nm + (${fmt(x, 1)} − ${fmt(x1, 1)}) · 110,3 / ${fmt(x2 - x1, 1)} nm = ${fmt(interp, 2)} nm.`,
          );
    }

    case "absorber": {
      const mu = [0.2, 0.4, 0.57, 0.8, 1.2][c - 1];
      const n1 = 300 + 50 * a;
      const d = 0.5 * b;
      const muTrue = 0.3 + 0.1 * (a % 5);
      const n2 = Number((n1 * Math.exp(-muTrue * d)).toFixed(0));
      const muCalc = Math.log(n1 / n2) / d;
      return level === 1
        ? task(
            `Ein Material schwächt Gammastrahlung mit μ = ${fmt(mu, 2)} cm⁻¹. Berechne die Halbwertsdicke in cm.`,
            ln2 / mu,
            "cm",
            "d½ = ln 2 / μ",
            `d½ = 0,6931 / ${fmt(mu, 2)} cm⁻¹ = ${fmt(ln2 / mu, 3)} cm.`,
          )
        : task(
            `Nach Abzug des Nulleffekts misst du ohne Absorber ${n1} Impulse pro Minute, mit ${fmt(d, 1)} cm Absorber noch ${n2} Impulse pro Minute. Bestimme den Schwächungskoeffizienten μ in cm⁻¹.`,
            muCalc,
            "cm⁻¹",
            "N = N₀ · e^(−μd) ⇒ μ = ln(N₀ / N) / d",
            `μ = ln(${n1} / ${n2}) / ${fmt(d, 1)} cm = ${fmt(muCalc, 3)} cm⁻¹.`,
          );
    }

    case "everyday": {
      const m = 10 * a;
      const r = kclActivity(m);
      return level === 1
        ? task(
            `Kalium enthält 0,0117 % K-40. Wie viele K-40-Kerne stecken in ${m} g Kaliumchlorid (KCl, M = 74,55 g/mol)? Gib das Ergebnis in 10¹⁹ an.`,
            r.nK40 / 1e19,
            "· 10¹⁹",
            "N(K) = m / M · N_A, N(K-40) = 1,17 · 10⁻⁴ · N(K)",
            `N(K) = ${m} / 74,55 · 6,022 · 10²³ = ${fmt(((m / 74.55) * N_A) / 1e23, 3)} · 10²³; N(K-40) = 1,17 · 10⁻⁴ · N(K) = ${fmt(r.nK40 / 1e19, 3)} · 10¹⁹.`,
          )
        : task(
            `Berechne die Aktivität von ${m} g Kaliumchlorid durch K-40 in Bq (Anteil K-40: 0,0117 %, T½ = 1,25 · 10⁹ a, M(KCl) = 74,55 g/mol).`,
            r.activity,
            "Bq",
            "A = λ · N, λ = ln 2 / T½",
            `N(K-40) = ${fmt(r.nK40 / 1e19, 3)} · 10¹⁹; λ = ln 2 / (1,25 · 10⁹ · 3,156 · 10⁷ s) = ${fmt((ln2 / (1.25e9 * YEAR_S)) * 1e17, 3)} · 10⁻¹⁷ s⁻¹; A = ${fmt(r.activity, 1)} Bq.`,
          );
    }
  }
}
