import { fmt } from "../exercises/format";
import type { Lesson, ModelKind } from "../model/types";
import {
  acFilterState,
  applyScenario,
  braggReflection,
  capacitorState,
  coulombForce,
  dampedOscillation,
  daqSampling,
  deflectionTrajectory,
  dielectricState,
  dipoleState,
  doubleSlitState,
  eddyDecay,
  efieldForce,
  EM_UTILITY_CRITERIA,
  EM_UTILITY_OPTIONS,
  emSpectrumBand,
  emUtilityScore,
  emWaveState,
  generatorPeak,
  gratingDiffraction,
  hallSensor,
  helmholtzAxis,
  inductionPulse,
  initialModelState,
  lcMechAnalogy,
  lcOscillator,
  lorentzOrbit,
  malusLaw,
  massSpecState,
  MODEL_SCENARIOS,
  modelReady,
  type ModelState,
  modelValues,
  multiSlitIntensity,
  PARAMS,
  phasorWave,
  potentialState,
  rcDischarge,
  rcEulerCompare,
  rcRegressionData,
  relParticle,
  resonanceCurve,
  rlSwitch,
  selfInductionState,
  singleSlitIntensity,
  solenoidField,
  structureUncertainty,
  superposFields,
  wavePhasorSum,
  xraySpectrum,
} from "../models";
import { esc } from "../workshop";
import { colourName, renderFigure } from "./figures";

export { applyScenario, initialModelState, type ModelState };

const table = (heads: string[], rows: (string | number)[][], caption: string) =>
  `<div class="table-scroll"><table><caption>${esc(caption)}</caption><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c, i) => `<${i === 0 ? 'th scope="row"' : "td"}>${esc(typeof c === "number" ? fmt(c, 3) : c)}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const kv = (rows: (string | number)[][], caption: string) =>
  `<div class="readouts"><p class="readout-caption">${esc(caption)}</p><dl>${rows.map(([label, value]) => `<div><dt>${esc(String(label))}</dt><dd>${esc(typeof value === "number" ? fmt(value, 3) : value)}</dd></div>`).join("")}</dl></div>`;

const note = (text: string) => `<p class="small model-note">${esc(text)}</p>`;

function modelBody(kind: ModelKind, v: Record<string, number>): string {
  switch (kind) {
    case "efield": {
      const r = efieldForce(v.q, v.E);
      const form =
        v.mode === 0
          ? "Homogenes Feld zwischen parallelen Platten"
          : v.mode === 1
            ? "Radialfeld einer positiven Punktladung"
            : "Dipolfeld zwischen zwei entgegengesetzten Ladungen";
      return (
        kv(
          [
            ["Feldstärke E in kV/m", v.E],
            ["Probeladung q in µC", v.q],
            ["Elektrische Kraft F_el in mN", r.mN],
          ],
          form,
        ) +
        note("Die elektrische Feldstärke E = F_el / q ist unabhängig von der Größe der Probeladung. Feldlinien zeigen die Richtung der Kraft auf eine positive Probeladung.")
      );
    }
    case "superpos": {
      const r = superposFields(v.e1, v.e2, v.angle);
      return (
        kv(
          [
            ["Betrag von E₁ in kV/m", v.e1],
            ["Betrag von E₂ in kV/m", v.e2],
            ["Resultierendes Feld E_res in kV/m", r.eRes],
            ["Richtung gegen E₁ in °", r.resDeg],
          ],
          "Superposition zweier elektrischer Felder",
        ) +
        note("Elektrische und magnetische Felder überlagern sich vektoriell. Am selben Ort addierst du die Feldvektoren nach dem Kräfteparallelogramm.")
      );
    }
    case "coulomb": {
      const r = coulombForce(v.q1, v.q2, v.r);
      return (
        kv(
          [
            ["Coulomb-Kraft F_C in N", r.F],
            ["Radialfeld von q₁ am Ort r in kV/m", r.E1 / 1000],
            ["Richtung", v.sign === 0 ? "abstoßend" : "anziehend"],
          ],
          "Coulomb’sches Gesetz im Radialfeld",
        ) +
        note("F_C = (1 / (4π·ε₀)) · (q₁ · q₂) / r². Halbierst du den Abstand, vervierfacht sich die Kraft.")
      );
    }
    case "capacitor": {
      const r = capacitorState(v.mode, v.A, v.d, v.u0);
      return (
        kv(
          [
            ["Kapazität C in pF", r.C * 1e12],
            ["Ladung Q in nC", r.Q * 1e9],
            ["Aktuelle Spannung U in V", r.U],
            ["Feldstärke E in kV/m", r.E / 1000],
            ["Feldenergie W_el in µJ", r.W * 1e6],
          ],
          v.mode === 0 ? "Plattenkondensator an Quelle (U fest)" : "Plattenkondensator getrennt (Q fest)",
        ) +
        note("Bei konstanter Ladung Q steigt die Feldenergie beim Auseinanderziehen der Platten: Du verrichtest mechanische Trennarbeit gegen die Anziehung.")
      );
    }
    case "dielectric": {
      const r = dielectricState(v.mode, v.A, v.d, v.er, v.u0);
      return (
        kv(
          [
            ["Kapazität ohne Material C₀ in pF", r.C0 * 1e12],
            ["Kapazität mit Dielektrikum C in pF", r.C * 1e12],
            ["Aktuelle Spannung U in V", r.U],
            ["Feldenergie W_el in µJ", r.W * 1e6],
          ],
          "Dielektrikum im Plattenkondensator",
        ) +
        note("Durch Polarisation im Isolator entsteht ein Gegenfeld; die Kapazität steigt um den Faktor ε_r. Bei konstanter Ladung sinken Feldstärke und Energie.")
      );
    }
    case "rc": {
      const r = rcDischarge(v.mode, v.R, v.C, v.u0, 5);
      return (
        kv(
          [
            ["Zeitkonstante τ = R · C in s", r.tau],
            ["Anfangsstromstärke I₀ = U₀ / R in mA", r.i0 * 1000],
            ["Gesamte Ladung Q₀ = C · U₀ in mC", r.q0 * 1000],
            ["Fläche ∫I(t) dt bis 5 s in mC", r.qNum * 1000],
          ],
          v.mode === 0 ? "Entladung des Kondensators" : "Aufladung des Kondensators",
        ) +
        note("Nach einer Zeitkonstanten τ sinkt die Stromstärke auf 1/e ≈ 36,8 %. Die Fläche unter dem t-I-Diagramm liefert die insgesamt geflossene Ladung.")
      );
    }
    case "rcdgl": {
      const r = rcEulerCompare(v.R, v.C, v.u0, v.dt, 5);
      return (
        kv(
          [
            ["Zeitkonstante τ = R · C in s", r.tau],
            ["Spannung bei t = τ in V", r.uAtTau],
            ["Anfangssteigung dU/dt in V/s", -v.u0 / r.tau],
          ],
          "Differentialgleichung dU/dt = −U / (R · C)",
        ) +
        note("Die Änderungsrate dU/dt ist jederzeit proportional zum aktuellen Wert U(t). Die Tangente bei t = 0 trifft die Zeitachse genau bei t = τ.")
      );
    }
    case "potential": {
      const r = potentialState(v.U, v.d, v.pos, v.q);
      return (
        kv(
          [
            ["Feldstärke E = U / d in V/m", r.E],
            ["Ort x von der Minusplatte in cm", r.x * 100],
            ["Elektrisches Potential φ in V", r.phi],
            ["Potentielle Energie E_pot = q · φ in mJ", r.Wpot * 1000],
          ],
          "Potential und Spannung als Potentialdifferenz",
        ) +
        note("Analog zur Höhenenergie im homogenen Schwerefeld gilt im Plattenkondensator ΔE_pot = q · Δφ = q · U.")
      );
    }
    case "relparticle": {
      const r = relParticle(v.particle, v.U);
      const klassBeta = r.vClass / 2.99792458e8;
      return (
        kv(
          [
            ["Kinetische Energie in keV", v.U],
            ["Lorentzfaktor γ", r.gamma],
            ["Geschwindigkeit relativistisch in c", r.beta],
            ["Geschwindigkeit klassisch in c", klassBeta],
            ["Impuls p_rel / p_klass", r.pRel / r.pClass],
          ],
          v.particle === 0 ? "Elektron im Längsfeld" : "Proton im Längsfeld",
        ) +
        note("Für leichte Elektronen reicht schon eine Spannung von einigen Hundert Kilovolt, damit die klassische Rechnung v > c vorhersagt und der relativistische Impuls p = γ·m₀·v nötig wird.")
      );
    }
    case "deflection": {
      const r = deflectionTrajectory(v.Ub, v.Uy, v.d, v.l);
      return (
        kv(
          [
            ["Eintrittsgeschwindigkeit v_x in 10⁶ m/s", r.vx / 1e6],
            ["Ablenkung y am Plattenende in cm", r.yEnd * 100],
            ["Austrittswinkel in °", r.angleDeg],
            ["Platte berührt?", r.hitsPlate ? "Ja (y ≥ d/2)" : "Nein"],
          ],
          "Bewegung im homogenen elektrischen Querfeld",
        ) +
        note("Im Querfeld beschreibt das Elektron eine Wurfparabel: gleichförmig entlang der Platten, konstant beschleunigt senkrecht dazu.")
      );
    }
    case "solenoid": {
      const r = solenoidField(v.N, v.l, v.I, v.core);
      return (
        kv(
          [
            ["Windungsdichte N / l in 1/m", v.N / (v.l / 100)],
            ["Relative Permeabilität μ_r", r.mur],
            ["Flussdichte B in mT", r.mT],
          ],
          "Magnetfeld im Innern einer langgestreckten Spule",
        ) +
        note("Im Innern einer langen Spule ist B = μ₀ · μ_r · (N / l) · I nahezu homogen. Ferromagnetische Kerne erhöhen μ_r stark.")
      );
    }
    case "lorentz": {
      const r = lorentzOrbit(v.Ub, v.B);
      return (
        kv(
          [
            ["Elektronengeschwindigkeit v in 10⁶ m/s", r.v / 1e6],
            ["Bahnradius r in cm", r.r * 100],
            ["Lorentzkraft F_L in 10⁻¹⁵ N", r.fL * 1e15],
            ["Umlaufdauer T in ns", r.T * 1e9],
          ],
          "Kreisbahn im homogenen Magnetfeld",
        ) +
        note("Weil die Lorentzkraft senkrecht auf der Geschwindigkeit steht, ändert sie nur die Richtung und verrichtet keine Arbeit.")
      );
    }
    case "massspec": {
      const r = massSpecState(v.E, v.B1, v.B2, v.A);
      return (
        kv(
          [
            ["Filtergeschwindigkeit v₀ = E / B₁ in km/s", r.v0 / 1000],
            ["Bahnradius r für Masse A in cm", r.r * 100],
            ["Bahnradius für Masse A + 2 in cm", r.rNext * 100],
            ["Auftreffabstand Δs am Detektor in cm", r.deltaS * 100],
          ],
          "Wien-Filter und Massenspektrometer",
        ) +
        note("Der Wien-Filter lässt unabhängig von Masse und Ladung nur Teilchen mit v₀ = E / B₁ passieren; das zweite Magnetfeld trennt dann nach der Masse.")
      );
    }
    case "hall": {
      const r = hallSensor(v.mat, v.I, v.B, v.d);
      return (
        kv(
          [
            ["Ladungsträgerdichte n in 1/m³", r.n.toExponential(2)],
            ["Hall-Spannung U_H", v.mat === 0 ? `${fmt(r.mV, 2)} mV` : `${fmt(r.uH * 1e6, 3)} µV`],
          ],
          "Hall-Effekt im stromdurchflossenen Plättchen",
        ) +
        note("Da Halbleiter viel weniger freie Ladungsträger n als Metalle haben, liefert eine Hall-Sonde aus dotiertem Halbleiter eine rund millionenfach größere Hall-Spannung.")
      );
    }
    case "induction": {
      const r = inductionPulse(v.N, v.A, v.dB, v.dt);
      return (
        kv(
          [
            ["Flussänderung pro Windung ΔΦ in µWb", r.dPhi * 1e6],
            ["Induktionsspannung |U_ind| in V", r.uInd],
            ["Spannungsstoß |U_ind| · Δt in V·s", r.uInd * v.dt],
          ],
          "Induktionsgesetz U_ind = −N · dΦ/dt",
        ) +
        note("Die Induktionsspannung ist proportional zur zeitlichen Ableitung des magnetischen Flusses; die Fläche unter U_ind(t) entspricht umgekehrt der gesamten Flussänderung −N·ΔΦ.")
      );
    }
    case "generator": {
      const r = generatorPeak(v.N, v.A, v.B, v.f);
      return (
        kv(
          [
            ["Maximaler Fluss Φ_max in mWb", r.phiMax * 1000],
            ["Kreisfrequenz ω = 2π · f in 1/s", r.omega],
            ["Scheitelspannung Û in V", r.uMax],
            ["Effektivwert U_eff = Û / √2 in V", r.uEff],
          ],
          "Erzeugung sinusförmiger Wechselspannung",
        ) +
        note("Dreht sich die Spule gleichmäßig, ändert sich Φ(t) = B·A·cos(ωt) kosinusförmig und U_ind(t) = N·B·A·ω·sin(ωt) sinusförmig.")
      );
    }
    case "selfind": {
      const r = selfInductionState(v.L, v.I, v.dt);
      return (
        kv(
          [
            ["Mittlere Selbstinduktionsspannung |U_ind| in V", r.uInd],
            ["Gespeicherte Magnetenergie W_mag in mJ", r.wMag * 1000],
          ],
          "Selbstinduktion in einer Spule",
        ) +
        note("Beim plötzlichen Abschalten wird Δt sehr klein und die Selbstinduktionsspannung kann ein Vielfaches der Betriebsspannung erreichen (Schaltfunke, Schutzbeschaltung mit Freilaufdiode).")
      );
    }
    case "rldgl": {
      const r = rlSwitch(v.mode, v.u0, v.R, v.L);
      return (
        kv(
          [
            ["Endstromstärke I_max = U₀ / R in A", r.iMax],
            ["Zeitkonstante τ = L / R in ms", r.tau * 1000],
          ],
          v.mode === 0 ? "Einschaltvorgang im RL-Glied" : "Ausschaltvorgang im RL-Glied",
        ) +
        note("Die Differentialgleichung U₀ = R·I + L·dI/dt verzögert den Stromanstieg: Je größer die Induktivität L und je kleiner R, desto länger dauert der Übergang.")
      );
    }
    case "eddybrake": {
      const r = eddyDecay(v.B, v.v0, v.mat);
      return (
        kv(
          [
            ["Geschwindigkeit nach 1 s in m/s", r.vAt1s],
            ["Halbwertszeit der Abbremsung in s", r.halfTime !== null ? fmt(r.halfTime, 2) : "∞ (Isolator)"],
          ],
          "Wirbelstrombremse (Lenz’sche Regel)",
        ) +
        note("In einem guten Leiter induziert die Bewegung Wirbelströme, deren Magnetfeld nach der Lenz’schen Regel der Ursache entgegenwirkt. Ein Isolator leitet keine Wirbelströme.")
      );
    }
    case "lc": {
      const r = lcOscillator(v.L, v.C, v.u0, v.phase);
      return (
        kv(
          [
            ["Periodendauer T = 2π·√(L·C) in ms", r.T * 1000],
            ["Eigenfrequenz f₀ in Hz", r.f0],
            ["Maximaler Strom Î in A", r.iMax],
            ["Gesamtenergie W_ges in mJ", r.wTotal * 1000],
          ],
          "Freier ungedämpfter Schwingkreis",
        ) +
        note("Im ungedämpften Schwingkreis pendelt die Gesamtenergie periodisch zwischen dem elektrischen Feld des Kondensators und dem magnetischen Feld der Spule.")
      );
    }
    case "lcanalogy": {
      const r = lcMechAnalogy(v.inertia, v.restore, v.amp);
      return (
        kv(
          [
            ["Kapazität C (zu 1/C) in mF", r.C_mF],
            ["Periodendauer T in s", r.T],
            ["Eigenfrequenz f₀ in Hz", r.f0],
          ],
          "Analogie Federpendel ↔ LC-Schwingkreis",
        ) +
        note("Beide Systeme folgen derselben Differentialgleichung: m·ẍ + D·x = 0 bzw. L·Q̈ + Q/C = 0. Trägheit entspricht Induktivität, Federhärte dem Kehrwert der Kapazität.")
      );
    }
    case "damped": {
      const r = dampedOscillation(v.f0, v.delta, v.A0);
      return (
        kv(
          [
            ["Periodendauer T_d in s", r.Td],
            ["Amplitude bei t = 2 s in cm", r.ampAt2s],
            ["Halbwertszeit der Amplitude in s", r.tHalf !== null ? fmt(r.tHalf, 2) : "∞"],
          ],
          "Geschwindigkeitsproportional gedämpfte Schwingung",
        ) +
        note("Bei geschwindigkeitsproportionaler Dämpfung (z. B. Wirbelstromdämpfung oder Ohm’scher Widerstand R) nimmt die Amplitude exponentiell mit e^(−δ·t) ab.")
      );
    }
    case "resonance": {
      const r = resonanceCurve(v.f0, v.f, v.damp);
      return (
        kv(
          [
            ["Amplitudenverhältnis A / A_stat", r.amp],
            ["Phasenverschiebung φ in °", r.phaseDeg],
            ["Maximalwert bei schwacher/aktueller Dämpfung", r.peakAmp],
          ],
          "Erzwungene Schwingung und Resonanz",
        ) +
        note("Bei Resonanz (f ≈ f₀) wird die Amplitude maximal und die Phasenverschiebung zwischen Erreger und Oszillator beträgt 90°. Kleinere Dämpfung macht das Maximum schmal und hoch.")
      );
    }
    case "phasor": {
      const r = phasorWave(v.u0, v.f, v.phi, v.t);
      return (
        kv(
          [
            ["Kreisfrequenz ω in 1/s", r.omega],
            ["Momentanspannung u(t) in V", r.u],
            ["Phasenwinkel ω·t in °", ((r.angleU * 180) / Math.PI) % 360],
          ],
          "Zeigerdiagramm sinusförmiger Größen",
        ) +
        note("Die Projektion eines mit ω im Gegenuhrzeigersinn rotierenden Zeigers auf die senkrechte Achse ergibt genau die Sinusfunktion.")
      );
    }
    case "acfilter": {
      const r = acFilterState(v.circuit, v.R, v.C, v.L, v.f);
      return (
        kv(
          [
            [`Blindwiderstand ${r.reactanceLabel} in Ω`, r.reactance],
            ["Scheinwiderstand Z in Ω", r.Z],
            ["Spannungsverhältnis U_aus / U_ein", r.ratio],
            ["Grenzfrequenz f_g in Hz", r.fg],
            ["Phasenwinkel φ in °", r.phiDeg],
          ],
          "Frequenzfilter aus R, C oder L",
        ) +
        note("Beim Tiefpass werden tiefe Frequenzen gut durchgelassen und hohe gedämpft; beim Hochpass ist es umgekehrt. Bei f = f_g gilt U_aus / U_ein = 1/√2 ≈ 0,707.")
      );
    }
    case "dipole": {
      const r = dipoleState(v.f, v.phase);
      return (
        kv(
          [
            ["Wellenlänge λ = c / f in m", r.lambda],
            ["Passende Halbwellendipol-Länge λ/2 in m", r.dipoleLen],
            ["Normierte Ladung Q / Q₀", r.qRel],
            ["Normierte Stromstärke I / Î", r.iRel],
          ],
          "Schwingung und Nahfeld des Hertz’schen Dipols",
        ) +
        note("Im Nahfeld sind Ladung (E-Feld) und Stromstärke (B-Feld) um T/4 phasenverschoben. Im Fernbereich schnüren sich geschlossene Feldlinien ab und laufen in Phase weiter.")
      );
    }
    case "maxwell": {
      const steps = [
        "1. Eine zeitliche Änderung des elektrischen Feldes (∂E/∂t) oder ein Strom erzeugt ein magnetisches Wirbelfeld B.",
        "2. Eine zeitliche Änderung des magnetischen Feldes (∂B/∂t) erzeugt umgekehrt ein elektrisches Wirbelfeld E.",
        "3. Durch gegenseitiges Anstoßen beider Wirbel entsteht eine elektromagnetische Welle, die sich im Vakuum mit c ausbreitet.",
      ];
      return (
        `<p><strong>${esc(steps[v.step])}</strong></p>` +
        note("Maxwells Vakuumgleichungen zeigen, dass sich ändernde E- und B-Felder gegenseitig bedingen und ohne Trägermedium ausbreiten.")
      );
    }
    case "polarization": {
      const r = malusLaw(v.mode, v.alpha, v.i0);
      return (
        kv(
          [
            ["Durchgelassene Intensität I in W/m²", r.iOut],
            ["Anteil I / I₀ in %", r.factor * 100],
          ],
          "Polarisation als Merkmal transversaler Wellen",
        ) +
        note("Nur Transversalwellen haben eine Schwingungsebene senkrecht zur Ausbreitungsrichtung und sind deshalb polarisierbar. Bei gekreuzten Polfiltern (90°) kommt kein Licht durch.")
      );
    }
    case "emwave": {
      const r = emWaveState(v.E0, v.lambda, v.t);
      return (
        kv(
          [
            ["Frequenz f = c / λ in MHz", r.f / 1e6],
            ["Magnetfeld-Amplitude B₀ = E₀ / c in nT", r.b0 * 1e9],
            ["Feldstärke E(0, t) in V/m", r.eAt0],
          ],
          "Ebene elektromagnetische Welle im Fernfeld",
        ) +
        note("Im Fernbereich schwingen E und B senkrecht zueinander und senkrecht zur Ausbreitungsrichtung in Phase mit E(x, t) = E₀ · sin(ωt − kx) und E₀ = c · B₀.")
      );
    }
    case "doubleslit": {
      const r = doubleSlitState(v.lambda, v.b, v.a, v.k);
      return (
        kv(
          [
            ["Lichtfarbe", colourName(v.lambda)],
            ["Winkel sin α = k·λ / b", r.sinA],
            ["Abstand auf Schirm (exakt) in mm", r.sMm !== null ? r.sMm : "–"],
            ["Kleinwinkelnäherung k·λ·a / b in mm", r.sApproxMm],
          ],
          "Doppelspaltinterferenz und Kleinwinkelnäherung",
        ) +
        note("Die Näherung s_k ≈ k·λ·a / b gilt nur für kleine Winkel (sin α ≈ tan α). Bei stehenden Wellen durch Reflexion liegen Knoten genau λ/2 auseinander.")
      );
    }
    case "wavephasor": {
      const r = wavePhasorSum(v.ds, v.a1, v.a2);
      return (
        kv(
          [
            ["Phasenunterschied Δφ in °", r.dphiDeg],
            ["Resultierende Amplitude A_res", r.aRes],
            ["Relative Intensität I / I_max", r.iNorm],
          ],
          "Zeigeraddition und Intensität",
        ) +
        note("Die Intensität ist proportional zum Quadrat der resultierenden Amplitude. Für stabile Interferenz müssen beide Wellen dieselbe Frequenz und feste Phasenbeziehung haben (Kohärenz).")
      );
    }
    case "grating": {
      const r = gratingDiffraction(v.lambda, v.g, v.k);
      return (
        kv(
          [
            ["Lichtfarbe", colourName(v.lambda)],
            ["sin α = k·λ / g", r.sinA],
            ["Beugungswinkel α in °", r.alphaDeg !== null ? r.alphaDeg : "nicht existent"],
          ],
          "Wellenlängenbestimmung am optischen Gitter",
        ) +
        note("Da am Gitter typischerweise große Winkel auftreten, benutzt du exakt k·λ = g·sin α statt der Kleinwinkelnäherung.")
      );
    }
    case "multislit": {
      const r = multiSlitIntensity(v.N, v.dphi);
      return (
        kv(
          [
            ["Resultierende Zeigerlänge", r.amp],
            ["Relative Intensität I / I_max", r.iRel],
            ["Nebenmaxima zwischen Hauptmaxima", Math.max(0, v.N - 2)],
          ],
          "Interferenz am N-fach-Spalt",
        ) +
        note("Mit wachsender Spaltzahl N werden die Hauptmaxima bei Δφ = k·360° schärfer und intensiver (I_max ∝ N²), während die N − 2 Nebenmaxima dazwischen immer schwächer bleiben.")
      );
    }
    case "singleslit": {
      const r = singleSlitIntensity(v.b, v.lambda, v.alpha);
      return (
        kv(
          [
            ["Relative Intensität I / I₀", r.iRel],
            ["Erstes Minimum bei α₁ in °", r.firstMinDeg !== null ? r.firstMinDeg : "–"],
          ],
          "Beugung am Einfachspalt (Zeigerbogen)",
        ) +
        note("Das erste Minimum des Einfachspalts entsteht bei b·sin α₁ = λ, weil die Zeigerkette der Spaltteile sich genau zu einem geschlossenen Kreis schließt. Diese Einhüllende überlagert Doppelspalt und Gitter.")
      );
    }
    case "bragg": {
      const r = braggReflection(v.d, v.lambda, v.k);
      return (
        kv(
          [
            ["sin ϑ = k·λ / (2·d)", r.sinTheta],
            ["Glanzwinkel ϑ in °", r.thetaDeg !== null ? r.thetaDeg : "kein Reflex"],
          ],
          "Bragg-Bedingung an räumlichen Netzebenen",
        ) +
        note("Konstruktive Interferenz tritt bei 2·d·sin ϑ = k·λ auf, wobei ϑ der Glanzwinkel zur Netzebene ist. Im Modellversuch gilt dieselbe Beziehung für Zentimeter-Mikrowellen am Kristallmodell.")
      );
    }
    case "xray": {
      const r = xraySpectrum(v.U, v.target);
      return (
        kv(
          [
            ["Maximale Photonenenergie in keV", v.U],
            ["Grenzwellenlänge λ_min in pm", r.lambdaMinPm],
            ["Grenzfrequenz f_max in 10¹⁸ Hz", r.fMax / 1e18],
            ["Charakteristische K_α-Linie aktiv?", r.hasKLine ? `Ja (${fmt(r.kAlphaPm, 1)} pm)` : `Nein (ab ${fmt(r.kEdgeKv, 1)} kV)`],
          ],
          "Röntgenröhre und Bremsspektrum",
        ) +
        note("Gibt ein Elektron seine gesamte Energie e·U_B auf einmal in ein Photon ab, entsteht die kurzwellige Grenze λ_min = h·c / (e·U_B) – unabhängig vom Anodenmaterial.")
      );
    }
    case "spectrum": {
      const r = emSpectrumBand(v.logF);
      return (
        kv(
          [
            ["Spektralbereich", r.band],
            ["Frequenz f in Hz", r.f.toExponential(2)],
            ["Wellenlänge λ in m", r.lambda.toExponential(2)],
            ["Photonenenergie E in eV", r.energyEv.toExponential(2)],
          ],
          "Das gesamte elektromagnetische Spektrum",
        ) +
        note(`Alle Bereiche teilen dieselbe Natur als elektromagnetische Welle mit c = λ·f. Typisches Messverfahren hier: ${r.method}.`)
      );
    }
    case "emutility": {
      const weights = [v.w1, v.w2, v.w3];
      const scores = EM_UTILITY_OPTIONS.map((o) => emUtilityScore(weights, o.scores));
      const wSum = v.w1 + v.w2 + v.w3;
      const bestIdx = scores.indexOf(Math.max(...scores));
      return (
        table(
          ["Kriterium", "Gewicht", ...EM_UTILITY_OPTIONS.map((o) => o.name.split(" ")[0])],
          [
            ...EM_UTILITY_CRITERIA.map((c, i) => [c, weights[i], ...EM_UTILITY_OPTIONS.map((o) => o.scores[i])]),
            ["Nutzwert (Mittelwert)", wSum, ...scores],
          ],
          "Nutzwertanalyse · Beispielwerte von 1 (ungünstig) bis 5 (günstig)",
        ) +
        `<p><strong>${wSum === 0 ? "Ohne Gewichte gibt es keine Gesamtbewertung." : `Bei dieser Gewichtung führt: ${esc(EM_UTILITY_OPTIONS[bestIdx].name)}.`}</strong></p>` +
        note("Frei gewählte Beispielbewertungen zur Einübung der Strukturierung; reale SAR-Grenzwerte und Bewertungen prüfst du beim Bundesamt für Strahlenschutz.")
      );
    }
    case "rcregress": {
      const r = rcRegressionData(v.R, v.C, v.noise);
      return (
        table(
          ["Zeit t in s", "Messwert U in V", "ln(U / U₀)"],
          r.rows.map((row) => [row.t, row.uMeas, row.lnRatio]),
          `Linearisierte Auswertung · Soll-τ = ${fmt(r.tauTrue, 3)} s · Fit-τ = ${fmt(r.tauFit, 3)} s`,
        ) +
        note("Nachgebildete Messreihe mit wählbarer Streuung. Die Logarithmierung macht aus der Exponentialkurve eine Ursprungsgerade mit Steigung −1/τ.")
      );
    }
    case "helmholtz": {
      const r = helmholtzAxis(v.R, v.I, v.sep);
      return (
        kv(
          [
            ["Zentralfeld B(0) in mT", r.bCenter * 1000],
            ["Feld bei x = 0,25·R in mT", r.bEdge * 1000],
            ["Abweichung bei 0,25·R in %", r.devPct],
          ],
          "Helmholtz-Spulenpaar (N = 100 je Spule)",
        ) +
        note("Genau beim Spulenabstand d = R (Helmholtz-Bedingung) verschwindet die zweite Ableitung d²B/dx² im Zentrum und das Feld bleibt besonders weit homogen.")
      );
    }
    case "daq": {
      const r = daqSampling(v.fSig, v.fSample, v.bits);
      return (
        kv(
          [
            ["Quantisierungsstufen 2^n", r.levels],
            ["Spannungsauflösung ΔU in V", r.lsb],
            ["Nyquist-Grenze 2·f_sig in Hz", r.fNyquist],
            ["Abtastung", r.nyquistOk ? "eindeutig (f_abtast > 2·f_sig)" : "Aliasing!"],
          ],
          "Digitales Messwerterfassungssystem",
        ) +
        note("Ein Messwerterfassungssystem tastet diskret in der Zeit ab (Nyquist-Bedingung f_abtast > 2·f_sig) und rundet auf 2^n Spannungsstufen (Quantisierungsunsicherheit).")
      );
    }
    case "structure": {
      const r = structureUncertainty(v.lambda, v.a, v.d, v.dx);
      return (
        kv(
          [
            ["Streifenabstand s in mm", r.sMm],
            ["Relative Unsicherheit Δs / s in %", r.relS * 100],
            ["Gesamtunsicherheit Δd / d in %", r.relTotal * 100],
            ["Ergebnis d in µm", `${fmt(v.d, 0)} ± ${fmt(r.dUncertUm, 1)}`],
          ],
          "Messunsicherheitsanalyse bei Strukturbestimmung",
        ) +
        note("Bei Produkten und Quotienten addieren sich die relativen Unsicherheiten (Δa = 5 mm, Δλ = 2 nm fest angenommen). Ein größerer Schirmabstand vergrößert s und drückt Δs/s.")
      );
    }
  }
}

export function renderModelOutput(
  kind: ModelKind,
  v: Record<string, number>,
  playing = false,
): string {
  return `<div class="model-output">${renderFigure(kind, v, playing)}${modelBody(kind, v)}</div>`;
}

export const controlValue = (kind: ModelKind, key: string, value: number) => {
  const param = PARAMS[kind].find((pm) => pm.key === key);
  return `${fmt(value)}${param?.unit ? ` ${param.unit}` : ""}`;
};

export function renderModel(
  lesson: Lesson,
  seen: string[],
  state: ModelState,
  playing = false,
): string {
  const kind = lesson.model!;
  const v = modelValues(kind, state);
  return `<section class="panel exploration"><div class="panel-heading"><span class="eyebrow">MODELLLABOR</span><span class="done-mark">${modelReady(kind, seen) ? "✓ Vergleiche geöffnet" : `${seen.length} / ${MODEL_SCENARIOS[kind].length} Vergleiche geöffnet`}</span></div><h2>Verändern, vergleichen, erklären</h2><p>Öffne die Vergleichssituationen. Verändere danach eine Größe und begründe die Wirkung. Geöffnete Vergleiche sind noch kein Verständnisnachweis.</p><div class="scenario-buttons">${MODEL_SCENARIOS[kind].map((sc) => `<button type="button" class="button secondary${seen.includes(sc.id) ? " seen" : ""}" data-scenario="${sc.id}" aria-pressed="${state.selected === sc.id}">${seen.includes(sc.id) ? "✓ " : ""}${esc(sc.label)}</button>`).join("")}</div><div class="model-controls">${PARAMS[kind]
    .map((pm) =>
      pm.options
        ? `<fieldset class="control"><legend>${esc(pm.label)}</legend><div class="segmented">${pm.options.map((option, i) => `<button type="button" data-model-choice="${pm.key}" data-value="${pm.min + i * pm.step}" aria-pressed="${v[pm.key] === pm.min + i * pm.step}">${esc(option)}</button>`).join("")}</div></fieldset>`
        : `<label class="control"><span class="control-head"><span>${esc(pm.label)}</span><output data-value-for="${pm.key}">${esc(controlValue(kind, pm.key, v[pm.key]))}</output></span><input type="range" data-model-range="${pm.key}" min="${pm.min}" max="${pm.max}" step="${pm.step}" value="${v[pm.key]}"></label>`,
    )
    .join("")}</div>${renderModelOutput(kind, v, playing)}</section>`;
}
