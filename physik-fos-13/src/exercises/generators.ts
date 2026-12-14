import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import {
  C_LIGHT,
  E1_BOX_NM,
  E_CHARGE,
  HC_EV_NM,
  H_PLANCK,
  M_E,
  M_P,
  U_ATOMIC,
} from "../models/labs";
import { fmt } from "./format";
import type { Rng } from "./rng";

type Context = (n: number) => [prompt: string, answer: number, steps: string];
type Exercises = [
  unit: string,
  guided: Context,
  transfer: Context,
  transferUnit: string,
];
const F = fmt;
const RYDBERG = 1.097373156816e7;

/** Transfer items ask for an inverse, a changed unit, or a second model step. */
const tasks: Record<string, Exercises> = {
  "ef-beschleunigen": [
    "10⁶ m/s",
    (n) => {
      const U = n * 50;
      const v = Math.sqrt((2 * E_CHARGE * U) / M_E);
      return [
        `Ein Elektron startet aus der Ruhe und durchläuft die Spannung U = ${U} V. Berechne seine Endgeschwindigkeit in 10⁶ m/s.`,
        v / 1e6,
        "Aus qU = mv²/2 folgt v = √(2qU/m) mit q = e und m = mₑ = 9,11 · 10⁻³¹ kg. Teile das Ergebnis in m/s durch 10⁶.",
      ];
    },
    (n) => {
      const U = n * 100;
      const v = Math.sqrt((2 * E_CHARGE * U) / M_P);
      return [
        `Ein Proton durchläuft aus der Ruhe die Spannung U = ${U} V. Berechne seine Endgeschwindigkeit in km/s.`,
        v / 1000,
        "Setze q = e, m = mₚ = 1,67 · 10⁻²⁷ kg und U in V in v = √(2qU/m) ein. Rechne m/s in km/s um.",
      ];
    },
    "km/s",
  ],
  "ef-lorentz": [
    "cm",
    (n) => {
      const v = n * 1e4;
      const B = 5e-3;
      const r = (v * M_P) / (E_CHARGE * B);
      return [
        `Ein Proton fliegt mit v = ${n} · 10⁴ m/s senkrecht zu B = 5,0 mT. Berechne den Bahnradius in cm. Verwende q/m = 9,58 · 10⁷ C/kg.`,
        r * 100,
        "Aus qvB = mv²/r folgt r = v/((q/m) · B). Setze v in m/s und B in T ein und rechne in cm um.",
      ];
    },
    (n) => {
      const B = 2e-3;
      const r = n * 0.01;
      const v = ((E_CHARGE / M_E) * B * r);
      return [
        `Ein Elektron läuft senkrecht zu B = 2,0 mT auf einer Kreisbahn mit r = ${n} cm. Berechne seine Geschwindigkeit in 10⁶ m/s.`,
        v / 1e6,
        "Forme r = mv/(qB) nach v um: v = (q/m) · B · r mit q/m = 1,76 · 10¹¹ C/kg. Rechne r in m und das Ergebnis in 10⁶ m/s um.",
      ];
    },
    "10⁶ m/s",
  ],
  "ef-filter": [
    "10⁵ m/s",
    (n) => {
      const E = n * 4e3;
      const B = 8e-3;
      return [
        `Im Geschwindigkeitsfilter herrscht bei B = 8,0 mT ein elektrisches Feld E = ${n * 4} kV/m. Berechne die Geschwindigkeit der Teilchen, die geradlinig passieren, in 10⁵ m/s.`,
        E / B / 1e5,
        "Bei geradlinigem Durchgang gilt qE = qvB, also v = E/B. Rechne kV/m in V/m und mT in T um.",
      ];
    },
    (n) => {
      const v = 2e6;
      const B = n * 1e-3;
      return [
        `Ein Geschwindigkeitsfilter mit B = ${n} mT soll Teilchen mit v = 2,0 · 10⁶ m/s passieren lassen. Berechne die nötige elektrische Feldstärke in kV/m.`,
        (v * B) / 1000,
        "Forme v = E/B nach E um: E = v · B. Setze B in T ein und teile durch 1000 für kV/m.",
      ];
    },
    "kV/m",
  ],
  "ef-massenspektrometer": [
    "cm",
    (n) => {
      const m = n * U_ATOMIC;
      const U = 500;
      const B = 0.2;
      const r = Math.sqrt((2 * m * U) / E_CHARGE) / B;
      return [
        `Ein einfach geladenes Ion mit ${n} u Masse wird mit 500 V beschleunigt und tritt senkrecht in B = 0,20 T ein. Berechne seinen Bahnradius in cm. Verwende 1 u = 1,66 · 10⁻²⁷ kg.`,
        r * 100,
        "Aus qU = mv²/2 und r = mv/(qB) folgt r = (1/B)√(2mU/q). Setze m in kg und U in V ein.",
      ];
    },
    (n) => {
      const r = n * 0.01;
      const B = 0.2;
      const U = 500;
      const m = (E_CHARGE * B * B * r * r) / (2 * U);
      return [
        `Im Massenspektrometer hat ein einfach geladenes Ion bei B = 0,20 T und U = 500 V den Bahnradius r = ${n} cm. Berechne seine Masse in u.`,
        m / U_ATOMIC,
        "Forme m/q = B²r²/(2U) um: m = qB²r²/(2U). Rechne r in m ein und teile die Masse in kg durch 1,66 · 10⁻²⁷ kg/u.",
      ];
    },
    "u",
  ],
  "ef-bucherer": [
    "c",
    (n) => [
      `Ein Elektron hat die Gesamtenergie E = ${n} · 0,511 MeV. Berechne seine Geschwindigkeit als Anteil v/c der Lichtgeschwindigkeit.`,
      Math.sqrt(1 - 1 / (n * n)),
      "Die Ruheenergie des Elektrons beträgt 0,511 MeV, also ist γ = E/E₀ = " + n + ". Aus γ = 1/√(1 − v²/c²) folgt v/c = √(1 − 1/γ²).",
    ],
    (n) => {
      const gamma = n + 1;
      const p = Math.sqrt(gamma * gamma - 1) * 0.511;
      return [
        `Ein Elektron hat die kinetische Energie E_kin = ${n} · 0,511 MeV. Berechne seinen Impuls in MeV/c. Die Ruheenergie beträgt 0,511 MeV.`,
        p,
        "Die Gesamtenergie ist E = E_kin + 0,511 MeV, also γ = (n + 1). Aus E² = (pc)² + E₀² folgt pc = √(γ² − 1) · 0,511 MeV.",
      ];
    },
    "MeV/c",
  ],
  "ef-beschleuniger": [
    "T",
    (n) => [
      `Ein Elektron mit dem Impuls p = ${n} GeV/c soll auf einer Ringbahn mit r = 100 m laufen. Berechne die nötige magnetische Flussdichte in T.`,
      n / (0.299792458 * 100),
      "Für ein Teilchen mit Ladung e gilt p = eBr. In den Einheiten p in GeV/c, B in T und r in m gilt p = 0,2998 · B · r, also B = p/(0,2998 · r).",
    ],
    (n) => {
      const B = n * 0.1;
      return [
        `In einem Synchrotron mit r = 100 m herrscht die Flussdichte B = ${n * 100} mT. Welchen Impuls in GeV/c hat ein Teilchen mit Ladung e auf dieser Bahn?`,
        0.299792458 * B * 100,
        "Rechne mT in T um. Aus p = eBr folgt in den Einheiten p in GeV/c: p = 0,2998 · B · r mit B in T und r in m.",
      ];
    },
    "GeV/c",
  ],
  "ew-schwingkreis": [
    "ms",
    (n) => {
      const C = n * 50e-6;
      const L = 0.1;
      const T = 2 * Math.PI * Math.sqrt(L * C);
      return [
        `Ein Schwingkreis hat die Induktivität L = 0,10 H und die Kapazität C = ${n * 50} µF. Berechne die Periodendauer in ms.`,
        T * 1000,
        "Nach der Thomson-Gleichung gilt T = 2π√(LC). Setze C in F ein und multipliziere das Ergebnis in s mit 1000.",
      ];
    },
    (n) => {
      const f = n * 100;
      const C = 1e-6;
      const L = 1 / (4 * Math.PI ** 2 * f * f * C);
      return [
        `Ein Schwingkreis soll mit f = ${n * 100} Hz schwingen und hat die Kapazität C = 1,0 µF. Berechne die Induktivität in mH.`,
        L * 1000,
        "Forme f = 1/(2π√(LC)) nach L um: L = 1/(4π²f²C). Setze C in F ein und rechne H in mH um.",
      ];
    },
    "mH",
  ],
  "ew-energie": [
    "mJ",
    (n) => {
      const C = n * 10e-6;
      const U = 100;
      const E = (C * U * U) / 2;
      return [
        `Ein Kondensator mit C = ${n * 10} µF wird auf 100 V geladen. Berechne die gespeicherte elektrische Energie in mJ.`,
        E * 1000,
        "E_el = CU²/2. Rechne µF in F um; 1 J entspricht 1000 mJ.",
      ];
    },
    (n) => {
      const C = 2e-6;
      const U = 100;
      const L = n * 100e-3;
      const I = U * Math.sqrt(C / L);
      return [
        `Ein Schwingkreis mit C = 2,0 µF wird auf 100 V geladen und hat L = ${n * 100} mH. Berechne die maximale Stromstärke in A.`,
        I,
        "Aus CU²/2 = LI²/2 folgt Î = U · √(C/L). Rechne mH in H um.",
      ];
    },
    "A",
  ],
  "ew-abstrahlung": [
    "m",
    (n) => {
      const f = n * 10e6;
      return [
        `Ein λ/2-Dipol soll bei f = ${n * 10} MHz senden. Berechne seine optimale Länge in m. Verwende c = 3,0 · 10⁸ m/s.`,
        C_LIGHT / (2 * f),
        "λ = c/f und für den λ/2-Dipol gilt ℓ = λ/2 = c/(2f). Rechne MHz in Hz um.",
      ];
    },
    (n) => {
      const length = n * 0.5;
      return [
        `Ein Dipol hat die Länge ℓ = ${n * 50} cm. Berechne seine Resonanzfrequenz in MHz für c = 3,0 · 10⁸ m/s.`,
        C_LIGHT / (2 * length) / 1e6,
        "Aus ℓ = c/(2f) folgt f = c/(2ℓ). Rechne cm in m um und Hz in MHz.",
      ];
    },
    "MHz",
  ],
  "ew-dipol-interferenz": [
    "°",
    (n) => {
      const d = n * 10;
      const lambda = 4;
      return [
        `Zwei gleichphasige Dipole im Abstand d = ${n * 10} cm strahlen mit λ = 4,0 cm. Berechne den Winkel des Maximums 1. Ordnung in Grad.`,
        (Math.asin(lambda / d) * 180) / Math.PI,
        "Für das Maximum 1. Ordnung gilt d sinθ = λ, also sinθ = λ/d. Berechne θ mit dem Arkussinus.",
      ];
    },
    (n) => {
      const d = 12;
      const dy = n * 5;
      const L = 120;
      return [
        `Zwei Dipole im Abstand d = 12 cm strahlen mit gleicher Wellenlänge. Auf einem Schirm im Abstand L = 1,2 m liegen benachbarte Maxima ${n * 5} cm auseinander. Berechne die Wellenlänge in cm.`,
        (d * dy) / L,
        "Für kleine Winkel gilt Δy = λL/d, also λ = d · Δy/L. Rechne L in cm um.",
      ];
    },
    "cm",
  ],
  "ew-gitter": [
    "°",
    (n) => {
      const d = n * 1000;
      return [
        `Ein optisches Gitter hat die Gitterkonstante d = ${n} µm. Licht der Wellenlänge 600 nm fällt senkrecht ein. Berechne den Winkel des Maximums 1. Ordnung in Grad.`,
        (Math.asin(600 / d) * 180) / Math.PI,
        "Für das Maximum 1. Ordnung gilt d sinθ = λ. Rechne 600 nm in µm um und berechne θ mit dem Arkussinus.",
      ];
    },
    (n) => {
      const theta = 25 + 2 * n;
      const d = 2000;
      return [
        `Ein Gitter mit 500 Linien pro Millimeter zeigt das Maximum 2. Ordnung bei θ = ${theta}°. Berechne die Wellenlänge in nm.`,
        (d * Math.sin((theta * Math.PI) / 180)) / 2,
        "Die Gitterkonstante ist d = 1/500 mm = 2000 nm. Aus d sinθ = kλ mit k = 2 folgt λ = d sinθ/2.",
      ];
    },
    "nm",
  ],
  "ew-spektren": [
    "nm",
    (n) => {
      const theta = 10 + 2 * n;
      const d = 1e6 / 600;
      return [
        `Ein Gitter mit 600 Linien pro Millimeter zerlegt Licht in 1. Ordnung. Eine Linie erscheint unter θ = ${theta}°. Berechne ihre Wellenlänge in nm.`,
        d * Math.sin((theta * Math.PI) / 180),
        "Die Gitterkonstante ist d = 1 mm/600 = 1667 nm. Für die 1. Ordnung gilt λ = d sinθ.",
      ];
    },
    (n) => {
      const theta = 15 + 2 * n;
      const d = 1e6 / 400;
      return [
        `Ein Gitter mit 400 Linien pro Millimeter zeigt das Maximum 2. Ordnung bei θ = ${theta}°. Berechne die Wellenlänge in nm.`,
        (d * Math.sin((theta * Math.PI) / 180)) / 2,
        "Die Gitterkonstante ist d = 1 mm/400 = 2500 nm. Aus d sinθ = 2λ folgt λ = d sinθ/2.",
      ];
    },
    "nm",
  ],
  "qa-doppelspalt": [
    "pm",
    (n) => {
      const U = n * 100;
      const lambda = H_PLANCK / Math.sqrt(2 * M_E * E_CHARGE * U);
      return [
        `Ein Elektron wird mit U = ${n * 100} V aus der Ruhe beschleunigt. Berechne seine De-Broglie-Wellenlänge in pm.`,
        lambda * 1e12,
        "λ = h/√(2meU) mit h = 6,63 · 10⁻³⁴ J·s, mₑ = 9,11 · 10⁻³¹ kg und e = 1,60 · 10⁻¹⁹ C. Rechne m in pm um.",
      ];
    },
    (n) => {
      const v = n * 1e6;
      const lambda = H_PLANCK / (M_E * v);
      return [
        `Ein Elektron hat die Geschwindigkeit v = ${n} · 10⁶ m/s. Berechne seine De-Broglie-Wellenlänge in pm.`,
        lambda * 1e12,
        "λ = h/(mv). Setze die Elektronenmasse und die Geschwindigkeit in m/s ein und rechne m in pm um.",
      ];
    },
    "pm",
  ],
  "qa-elektronenbeugung": [
    "pm",
    (n) => {
      const U = n * 500;
      const lambda = H_PLANCK / Math.sqrt(2 * M_E * E_CHARGE * U);
      return [
        `In einer Elektronenbeugungsröhre beträgt die Beschleunigungsspannung U = ${n * 500} V. Berechne die De-Broglie-Wellenlänge in pm.`,
        lambda * 1e12,
        "λ = h/√(2meU) oder genähert λ = 1,226 nm/√(U in V). Rechne nm in pm um.",
      ];
    },
    (n) => {
      const R = n * 5e-3;
      const L = 0.135;
      const d = 0.213e-9;
      const lambda = (d * R) / L;
      return [
        `Bei einer Elektronenbeugungsröhre mit L = 13,5 cm Abstand zum Schirm hat der innere Graphitring (d = 0,213 nm) den Radius R = ${n * 5} mm. Berechne die Wellenlänge der Elektronen nach λ ≈ d R/L in pm.`,
        lambda * 1e12,
        "Setze L, R und d in dieselbe Längeneinheit um und berechne λ ≈ dR/L. Rechne das Ergebnis in pm um.",
      ];
    },
    "pm",
  ],
  "qa-fotoeffekt": [
    "eV",
    (n) => {
      const f = (n + 5) * 1e14;
      const Ekin = 4.135667696e-15 * f - 2.0;
      return [
        `Licht der Frequenz f = ${n + 5} · 10¹⁴ Hz trifft auf ein Metall mit der Austrittsarbeit W = 2,0 eV. Berechne die maximale kinetische Energie der Elektronen in eV. Verwende h = 4,136 · 10⁻¹⁵ eV·s.`,
        Ekin,
        "E_Ph = hf und E_kin,max = E_Ph − W. Setze h in eV·s und f in Hz ein.",
      ];
    },
    (n) => {
      const W = n * 0.5;
      return [
        `Ein Metall hat die Austrittsarbeit W = ${n} · 0,50 eV. Berechne die Grenzwellenlänge in nm. Verwende hc = 1240 eV·nm.`,
        HC_EV_NM / W,
        "Aus W = hf_G = hc/λ_G folgt λ_G = hc/W. Setze W in eV ein.",
      ];
    },
    "nm",
  ],
  "qa-compton": [
    "pm",
    (n) => [
      `Ein Röntgenphoton der Wellenlänge λ = ${n * 10} pm wird an einem Elektron um 90° gestreut. Berechne die Wellenlänge des gestreuten Photons in pm. Verwende λ_C = 2,43 pm.`,
      n * 10 + 2.42631023867,
      "Δλ = λ_C(1 − cosφ). Bei 90° ist cosφ = 0, also λ' = λ + λ_C.",
    ],
    (n) => {
      const E = n * 100;
      return [
        `Ein Röntgenphoton hat die Energie E = ${n * 100} keV. Berechne seine Wellenlänge in pm. Verwende hc = 1239,84 keV·pm.`,
        1239.841984 / E,
        "Aus E = hc/λ folgt λ = hc/E. Setze E in keV ein und nutze hc = 1239,84 keV·pm.",
      ];
    },
    "pm",
  ],
  "qa-atomanregung": [
    "nm",
    (n) => {
      const dE = n * 0.5;
      return [
        `Ein angeregtes Atom hat die Niveaudifferenz ΔE = ${n} · 0,50 eV. Berechne die Wellenlänge des emittierten Photons in nm. Verwende hc = 1240 eV·nm.`,
        HC_EV_NM / dE,
        "Aus ΔE = hf = hc/λ folgt λ = hc/ΔE. Setze ΔE in eV ein.",
      ];
    },
    (n) => {
      const lambda = n * 50;
      return [
        `Ein Photon hat die Wellenlänge λ = ${n * 50} nm. Berechne seine Energie in eV. Verwende hc = 1240 eV·nm.`,
        HC_EV_NM / lambda,
        "E = hc/λ. Setze λ in nm und hc in eV·nm ein.",
      ];
    },
    "eV",
  ],
  "qa-wasserstoff": [
    "nm",
    (n) => {
      const n2 = n + 2;
      const lambda = 1e9 / (RYDBERG * (1 / 4 - 1 / (n2 * n2)));
      return [
        `Beim Wasserstoffatom geht ein Elektron vom Niveau n₂ = ${n2} in das Niveau n₁ = 2 über. Berechne die Wellenlänge des emittierten Photons in nm. Verwende 1/λ = R∞(1/n₁² − 1/n₂²) mit R∞ = 1,097 · 10⁷ m⁻¹.`,
        lambda,
        "Setze n₁ = 2 und n₂ in die Serienformel ein. Der Kehrwert ergibt die Wellenlänge in m; multipliziere mit 10⁹ für nm.",
      ];
    },
    (n) => {
      const n2 = n + 2;
      const dE = 13.605693 * (1 - 1 / (n2 * n2));
      return [
        `Beim Übergang von n₂ = ${n2} auf n₁ = 1 im Wasserstoffatom wird ein Photon ausgesendet. Berechne seine Energie in eV. Verwende E_n = −13,6 eV/n².`,
        dE,
        "ΔE = E_n₂ − E_n₁ = 13,6 eV · (1/n₁² − 1/n₂²). Setze n₁ = 1 und n₂ ein.",
      ];
    },
    "eV",
  ],
  "qa-potenzialtopf": [
    "meV",
    (n) => {
      const L = n * 0.5e-9;
      const E = (H_PLANCK ** 2) / (8 * M_E * L * L);
      return [
        `Ein Elektron befindet sich in einem unendlich hohen Potenzialtopf der Breite L = ${n} · 0,50 nm. Berechne die Grundzustandsenergie E₁ in meV. Verwende h = 6,63 · 10⁻³⁴ J·s, m = 9,11 · 10⁻³¹ kg und 1 eV = 1,60 · 10⁻¹⁹ J.`,
        (E / E_CHARGE) * 1000,
        "E₁ = h²/(8mL²). Setze L in m ein, rechne das Ergebnis in eV und dann in meV um.",
      ];
    },
    (n) => {
      const dE = E1_BOX_NM * (n * n - (n - 1) ** 2);
      return [
        `Ein Elektron im Potenzialtopf der Breite 1,0 nm fällt vom Niveau n = ${n} auf das Niveau n = ${n - 1}. Berechne die Wellenlänge des emittierten Photons in nm. Verwende E₁ = 0,376 eV und hc = 1240 eV·nm.`,
        HC_EV_NM / dE,
        "Die Energien sind E_n = n²E₁. Berechne ΔE = (n² − (n − 1)²)E₁ und daraus λ = hc/ΔE.",
      ];
    },
    "nm",
  ],
  "qa-mehrelektronen": [
    "eV",
    (n) => {
      const Lnm = n * 0.5;
      const E1 = E1_BOX_NM / (Lnm * Lnm);
      const dE = 5 * E1;
      return [
        `Vier Elektronen befinden sich in einem unendlich hohen Potenzialtopf der Breite L = ${n} · 0,50 nm. Berechne die Energie der ersten Anregung in eV. Verwende E₁ = 0,376 eV/(L in nm)².`,
        dE,
        "Vier Elektronen besetzen n = 1 und n = 2 doppelt. Die erste Anregung geht von n = 2 auf n = 3 und kostet (9 − 4)E₁ = 5E₁.",
      ];
    },
    (n) => {
      const dE = E1_BOX_NM * (n * n - (n - 1) ** 2);
      return [
        `In einem Topf der Breite 1,0 nm füllen ${2 * (n - 1)} Elektronen die Niveaus n = 1 bis n = ${n - 1} doppelt. Berechne die Energie des Photons, das ein Elektron vom Niveau n = ${n - 1} in das Niveau n = ${n} anregt, in eV. Verwende E₁ = 0,376 eV.`,
        dE,
        "Die Anregung kostet ΔE = E_n − E_(n−1) = (n² − (n − 1)²) · E₁ = (2n − 1)E₁.",
      ];
    },
    "eV",
  ],
  "qa-roentgen": [
    "pm",
    (n) => [
      `Eine Röntgenröhre arbeitet mit der Beschleunigungsspannung U = ${n * 10} kV. Berechne die Grenzwellenlänge der Bremsstrahlung in pm. Verwende hc = 1239,84 eV·nm.`,
      1239841.984 / (n * 10000),
      "Die Grenzwellenlänge folgt aus eU = hc/λ_min, also λ_min = hc/(eU). Setze U in V ein und rechne nm in pm um.",
    ],
    (n) => {
      const lambda = n * 10;
      const d = 282;
      return [
        `Röntgenstrahlung der Wellenlänge λ = ${n * 10} pm fällt auf einen Kristall mit dem Netzebenenabstand d = 0,282 nm. Berechne den Bragg-Winkel 1. Ordnung in Grad.`,
        (Math.asin(lambda / (2 * d)) * 180) / Math.PI,
        "Rechne λ und d in dieselbe Einheit um. Aus 2d sinθ = λ folgt sinθ = λ/(2d); berechne θ mit dem Arkussinus.",
      ];
    },
    "°",
  ],
  "kp-kernaufbau": [
    "MeV",
    (n) => [
      `Ein Kern hat den Massendefekt Δm = ${n * 25} · 10⁻³ u. Berechne die Bindungsenergie in MeV. Verwende 1 u = 931,5 MeV/c².`,
      n * 25e-3 * 931.5,
      "E_B = Δm · c². Ein Massendefekt von 1 u entspricht 931,5 MeV. Multipliziere Δm in u mit 931,5 MeV/u.",
    ],
    (n) => {
      const A = n * 30;
      const EB = n * 200 + 100;
      return [
        `Ein Kern mit der Massenzahl A = ${A} hat die Bindungsenergie E_B = ${EB} MeV. Berechne die Bindungsenergie pro Nukleon in MeV.`,
        EB / A,
        "Teile die Bindungsenergie durch die Massenzahl A.",
      ];
    },
    "MeV",
  ],
  "kp-kernreaktionen": [
    "MeV",
    (n) => [
      `Bei einer Kernreaktion beträgt die Massendifferenz Δm = ${n * 5} · 10⁻³ u (m_Anfang − m_Ende). Berechne den Q-Wert in MeV. Verwende 1 u = 931,5 MeV/c².`,
      n * 5e-3 * 931.5,
      "Q = Δm · c². Multipliziere die Massendifferenz in u mit 931,5 MeV/u.",
    ],
    (n) => {
      const Q = n * 4;
      return [
        `Bei einer Kernreaktion werden Q = ${n * 4} MeV frei. Wie groß ist der Massendefekt in 10⁻³ u? Verwende 1 u = 931,5 MeV/c².`,
        (Q / 931.5) * 1000,
        "Forme Q = Δm · 931,5 MeV/u nach Δm um und rechne das Ergebnis von u in 10⁻³ u um.",
      ];
    },
    "10⁻³ u",
  ],
  "kp-zerfallsspektren": [
    "MeV",
    (n) => [
      `Ein Kern zerfällt mit der Zerfallsenergie Q = ${n * 3} MeV. Bei einem Ereignis trägt das Antineutrino ${n} MeV davon. Wie groß ist die kinetische Energie des Elektrons in MeV (Rückstoß vernachlässigt)?`,
      2 * n,
      "Energieerhaltung: Q = E_kin,Elektron + E_ν. Löse nach E_kin auf.",
    ],
    (n) => [
      `Ein angeregter Tochterkern hat die Anregungsenergie E = ${n} MeV über dem Grundzustand. Er geht unter Aussendung eines Gammaquants in den Grundzustand über. Berechne die Wellenlänge des Photons in pm. Verwende hc = 1,23984 MeV·pm.`,
      1.239841984 / n,
      "Aus E = hf = hc/λ folgt λ = hc/E. Setze E in MeV ein.",
    ],
    "pm",
  ],
  "kp-zerfallsgesetz": [
    "%",
    (n) => [
      `Ein Radionuklid hat die Halbwertszeit T₁/₂ = ${n} Tage. Wie viel Prozent der Anfangsaktivität sind nach ${n + 3} Tagen noch vorhanden?`,
      100 * 2 ** (-(n + 3) / n),
      "A/A₀ = 2^(−t/T). Setze t und T in Tagen ein und multipliziere das Verhältnis mit 100.",
    ],
    (n) => {
      const t = n * 2;
      return [
        `Die Aktivität einer Probe sinkt in ${t} Tagen von 1600 Bq auf 400 Bq. Berechne die Halbwertszeit in Tagen.`,
        t / 2,
        "1600/400 = 4 = 2². Nach zwei Halbwertszeiten ist die Aktivität auf ein Viertel gesunken, also T = t/2.",
      ];
    },
    "Tage",
  ],
  "kp-abschirmung": [
    "%",
    (n) => [
      `Ein Absorber hat die Halbwertsdicke d₁/₂ = ${n} mm. Wie viel Prozent der Intensität bleiben nach ${n + 6} mm Absorberdicke übrig?`,
      100 * 2 ** (-(n + 6) / n),
      "I/I₀ = 2^(−x/d₁/₂). Setze x und d₁/₂ in mm ein und multipliziere mit 100.",
    ],
    (n) => {
      const x = n * 3;
      return [
        `Die Intensität eines Gammabündels sinkt nach ${x} mm Blei von 800 Impulsen pro Minute auf 100 Impulse pro Minute (Untergrund abgezogen). Berechne die Halbwertsdicke in mm.`,
        x / 3,
        "800/100 = 8 = 2³. Nach drei Halbwertsdicken bleibt ein Achtel übrig, also d₁/₂ = x/3.",
      ];
    },
    "mm",
  ],
  "ef-ladung": [
    "10⁻¹⁹ C",
    (n) => [
      `Ein Öltröpfchen der Masse m = ${n} · 1,63 · 10⁻¹⁵ kg schwebt bei U = 500 V zwischen Platten im Abstand d = 5,0 mm. Berechne seine Ladung in 10⁻¹⁹ C. Verwende g = 9,81 m/s².`,
      ((n * 1.63e-15 * 9.81 * 0.005) / 500) * 1e19,
      "Im Gleichgewicht gilt qU/d = mg, also q = mgd/U. Setze die Masse in kg, d in m und U in V ein und multipliziere das Ergebnis mit 10¹⁹.",
    ],
    (n) => {
      const U = n * 100;
      const B = 1e-3;
      const r = 0.048;
      return [
        `Im Fadenstrahlrohr werden Elektronen mit U = ${n * 100} V beschleunigt und laufen bei B = 1,0 mT auf einem Kreis mit r = 4,8 cm. Berechne die spezifische Ladung e/m in 10¹¹ C/kg.`,
        (2 * U) / (B * B * r * r) / 1e11,
        "Aus qU = mv²/2 und r = mv/(qB) folgt q/m = 2U/(B²r²). Setze B in T und r in m ein und teile das Ergebnis durch 10¹¹.",
      ];
    },
    "10¹¹ C/kg",
  ],
  "ew-anwendung": [
    "µm",
    (n) => [
      `Ein Laser mit λ = 650 nm erzeugt auf einem Schirm im Abstand L = 10 cm das Maximum 1. Ordnung bei x = ${n} cm von der Mitte. Berechne die Spurbreite d in µm.`,
      (0.65 * Math.sqrt(n * n + 100)) / n,
      "Berechne sinθ = x/√(x² + L²) mit x und L in cm. Aus d sinθ = λ folgt d = λ/sinθ; mit λ = 650 nm = 0,65 µm.",
    ],
    (n) => {
      const sin = (2 * 0.65) / 1.6;
      const tan = sin / Math.sqrt(1 - sin * sin);
      return [
        `Ein optischer Datenträger hat die Spurbreite d = 1,6 µm. Mit λ = 650 nm erscheint das Maximum 2. Ordnung auf einem Schirm im Abstand L = ${n * 5} cm von der Mitte bei welchem Abstand x in cm?`,
        n * 5 * tan,
        "Berechne sinθ = kλ/d = 2 · 0,65/1,6 = 0,8125. Daraus folgt tanθ = sinθ/√(1 − sin²θ) und x = L · tanθ mit L in cm.",
      ];
    },
    "cm",
  ],
  "qa-mehrdimensional": [
    "eV",
    (n) => {
      const L = n * 0.5;
      return [
        `Ein Elektron befindet sich in einem Würfel der Kantenlänge L = ${n} · 0,50 nm. Berechne die Energie des Grundzustands (1,1,1) in eV. Verwende E₁ = 0,376 eV/(L in nm)².`,
        (3 * E1_BOX_NM) / (L * L),
        "Für den Würfel ist E(1,1,1) = (1² + 1² + 1²)E₁ = 3E₁. Berechne E₁ mit L in nm und multipliziere mit 3.",
      ];
    },
    (n) => {
      const L = n * 0.5;
      return [
        `Ein Elektron befindet sich in einem Würfel der Kantenlänge L = ${n} · 0,50 nm. Berechne die Energie des Zustands (1,1,2) in eV. Verwende E₁ = 0,376 eV/(L in nm)².`,
        (6 * E1_BOX_NM) / (L * L),
        "Für den Würfel ist E(1,1,2) = (1² + 1² + 2²)E₁ = 6E₁. Berechne E₁ mit L in nm und multipliziere mit 6.",
      ];
    },
    "eV",
  ],
  "kp-streuung": [
    "fm",
    (n) => {
      const E = n * 20;
      const pc = Math.sqrt((E + 0.511) ** 2 - 0.511 ** 2);
      return [
        `Ein Elektron hat die kinetische Energie E = ${n * 20} MeV. Berechne seine de-Broglie-Wellenlänge in fm. Verwende hc = 1239,84 MeV·fm und m₀c² = 0,511 MeV.`,
        1239.841984 / pc,
        "Berechne p c = √((E + m₀c²)² − (m₀c²)²) und dann λ = h c/(p c). Setze E und m₀c² in MeV ein.",
      ];
    },
    (n) => {
      const E = n * 5;
      const pc = Math.sqrt(2 * 938.27 * E);
      return [
        `Ein Proton hat die kinetische Energie E = ${n * 5} MeV (nichtrelativistisch). Berechne seine de-Broglie-Wellenlänge in fm. Verwende hc = 1239,84 MeV·fm und mₚc² = 938,27 MeV.`,
        1239.841984 / pc,
        "Nichtrelativistisch ist p c = √(2 · mₚc² · E). Setze E und mₚc² in MeV ein und berechne λ = h c/(p c).",
      ];
    },
    "fm",
  ],
  "kp-strahlenschutz": [
    "mSv",
    (n) => [
      `Ein Gewebe erhält durch Alpha-Strahlung eine Energiedosis D = ${n} mGy. Berechne die Äquivalentdosis H in mSv. Verwende w_R = 20.`,
      20 * n,
      "Für die Äquivalentdosis gilt H = w_R · D. Setze D in mGy ein; das Ergebnis hat die Einheit mSv.",
    ],
    (n) => [
      `Ein Organ der Masse 2,0 kg nimmt bei einer Untersuchung die Energie E = ${n} · 0,1 J auf. Berechne die Energiedosis D in mGy.`,
      (n * 0.1 / 2) * 1000,
      "D = E/m mit E in J und m in kg ergibt Gy. Multipliziere das Ergebnis mit 1000 für mGy.",
    ],
    "mGy",
  ],
};

export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
  const [guidedUnit, guided, transfer, transferUnit] = tasks[kind];
  const [prompt, answer, steps] = (level === 1 ? guided : transfer)(
    rng.int(2, 8),
  );
  const unit = level === 1 ? guidedUnit : transferUnit;
  return {
    prompt,
    answer,
    unit,
    digits: 3,
    tolerance: 0.005,
    formulaHint: level === 1 ? steps : undefined,
    solutionHtml: `${steps}\nErgebnis: ${F(answer, 3)} ${unit}.`,
  };
}
