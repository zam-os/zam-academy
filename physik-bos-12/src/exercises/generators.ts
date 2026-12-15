import * as bw from "./bw";
import * as dy from "./dy";
import * as en from "./en";
import * as kb from "./kb";
import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { orbitSpeed, tau } from "../models/labs";
import { fmt } from "./format";
import type { Rng } from "./rng";

type Context = (n: number) => [prompt: string, answer: number, steps: string];
type Exercises = [
  unit: string,
  guided: Context,
  transfer: Context,
  transferUnit?: string,
];
const F = fmt;

/** Transfer items ask for an inverse, a changed unit, or a second model step. */
const tasks: Record<string, Exercises> = {
  "bw-schraeg": [
    "s",
    (n) => [
      `Ein Ball startet mit ${n + 8} m/s unter 30° zur Waagrechten. Wann erreicht er wieder die Abwurfhöhe? Vernachlässige Luftwiderstand und nutze g = 9,81 m/s².`,
      (n + 8) / 9.81,
      "Die senkrechte Anfangskomponente ist v₀ · sin(30°). Verdopple die Steigzeit v₀ᵧ/g.",
    ],
    (n) => [
      `Ein Handball fliegt unter 45° ab und wird auf gleicher Höhe nach ${n + 5} m gefangen. Berechne das Abwurftempo ohne Luftwiderstand mit g = 9,81 m/s².`,
      Math.sqrt(9.81 * (n + 5)),
      "Setze die Flugzeit 2v₀ · sin(45°)/g in die horizontale Bewegung ein. Aus R = v₀²/g folgt v₀ = √(Rg).",
    ],
    "m/s",
  ],
  "dy-atwood": [
    "m/s²",
    (n) => [
      `Eine ideale Atwood-Maschine trägt links 100 g und rechts ${n * 100} g. Berechne den Beschleunigungsbetrag mit g = 9,81 m/s².`,
      (9.81 * (n - 1)) / (n + 1),
      "Teile die Gewichtsdifferenz durch die Gesamtmasse. Im Massenverhältnis kürzen sich die Einheiten.",
    ],
    (n) => [
      `An einer idealen Atwood-Maschine hängen insgesamt ${n * 100} g. Die rechte Seite beschleunigt abwärts mit 1,962 m/s². Welche Masse hängt rechts? Nutze g = 9,81 m/s².`,
      n * 60,
      "Die Massendifferenz ist a/g = 0,2 mal so groß wie die Summe. Die rechte Masse ist die Hälfte aus Summe plus Differenz.",
    ],
    "g",
  ],
  "kb-kurve": [
    "m/s²",
    (n) => [
      `Ein Wagen fährt mit ${n} m/s durch eine ebene Kurve mit r = 40 m. Berechne aᵣ.`,
      (n * n) / 40,
      "aᵣ = v²/r.",
    ],
    (n) => [
      `Die Haftgrenze einer ebenen Kurve von ${n * 10} m Radius liegt bei 4 m/s². Gib die Modellgrenze für das Tempo in km/h an.`,
      Math.sqrt(40 * n) * 3.6,
      "Aus aᵣ = v²/r folgt v = √(aᵣr). Multipliziere dann mit 3,6.",
    ],
    "km/h",
  ],
  "kb-orbit": [
    "km/s",
    (n) => [
      `Ein Satellit befindet sich bei r = ${n * 3000} km. Bestimme v mit GM = 398.600 km³/s².`,
      orbitSpeed(n * 3000),
      "Setze v = √(GM/r) ein.",
    ],
    (n) => [
      `Ein Satellit umkreist die Erde bei r = ${n * 3000} km. Berechne die Umlaufzeit in Minuten. Verwende GM = 398.600 km³/s².`,
      (tau * n * 3000) / orbitSpeed(n * 3000) / 60,
      "Berechne zuerst v = √(GM/r). Teile den Umfang durch v, anschließend durch 60.",
    ],
    "min",
  ],
  "sw-messen": [
    "s",
    (n) => [
      `Zwischen dem ersten und fünften Maximum liegen ${F(0.4 * n)} s. Berechne T.`,
      n / 10,
      "Zwischen fünf Maxima liegen vier Perioden.",
    ],
    (n) => [
      `Im Video mit 100 Bildern pro Sekunde liegen zwischen zwei Maxima ${10 * n} Bildabstände. Berechne f.`,
      10 / n,
      "T = Bildabstände / 100 Hz, f = 1/T.",
    ],
    "Hz",
  ],
  "sw-phase": [
    "cm",
    (n) => [
      `Das Pendel startet am positiven Umkehrpunkt mit A = ${n} cm. Berechne die Auslenkung nach T/3.`,
      -n / 2,
      "In der Kosinusform ist φ₀ = 0. cos(2π/3) = −0,5.",
    ],
    (n) => [
      `Ein Federpendel läuft bei t = 0 mit positiver Geschwindigkeit durch die Ruhelage. A = ${n} cm, T = 0,5 s. Berechne die Geschwindigkeit nach einer halben Periode.`,
      (-tau * n) / 0.5,
      "Beim Nulldurchgang nach T/2 ist der Betrag ωA, die Richtung ist negativ.",
    ],
    "cm/s",
  ],
  "sw-pendel": [
    "s",
    (n) => [
      `Welche Periodendauer hat eine Masse von ${F(n / 10)} kg an einer idealen Feder mit D = 25 N/m?`,
      tau * Math.sqrt(n / 250),
      "T = 2π√(m/D).",
    ],
    (n) => [
      `An einer Feder hängt m = ${n * 50} g und schwingt mit T = 0,8 s. Bestimme D.`,
      (tau ** 2 * (n * 0.05)) / 0.8 ** 2,
      "Rechne in kg um und forme um zu D = 4π²m/T².",
    ],
    "N/m",
  ],
  "sw-energie": [
    "mJ",
    (n) => [
      `Ein Federpendel mit D = 40 N/m hat eine Amplitude von ${n} cm. Berechne seine Gesamtenergie in Millijoule.`,
      2 * n * n,
      "E = DA²/2. Setze A in m ein. 1 J entspricht 1.000 mJ.",
    ],
    (n) => [
      `Ein ungedämpftes Federpendel hat E = ${2 * n * n} mJ und A = ${n} cm. Wie groß ist seine kinetische Energie an einem Punkt mit y = A/2?`,
      1.5 * n * n,
      "Bei halber Elongation steckt ein Viertel der Gesamtenergie in der Feder.",
    ],
  ],
  "sw-welle": [
    "m/s",
    (n) => [
      `Eine Welle hat f = ${n} Hz und λ = 0,8 m. Berechne c.`,
      0.8 * n,
      "c = λf.",
    ],
    (n) => [
      `Ein Wellenberg erreicht zwei Messorte im Abstand von 80 cm mit ${n * 50} ms Zeitversatz. Bei 4 Hz, wie groß ist λ?`,
      4 / n,
      "Rechne 0,8 m und Δt in s. Bestimme c = Δx/Δt, dann λ = c/f.",
    ],
    "m",
  ],
  "sw-interferenz": [
    "m",
    (n) => [
      `Zwei Wellen gleicher Phase haben λ = 0,2 m. Wie groß ist der Gangunterschied des Maximums der Ordnung ${n}?`,
      0.2 * n,
      "Für Maxima gilt Δs = kλ.",
    ],
    (n) => [
      `Zwei gleichphasige Beiträge mit λ = 0,2 m haben einen Gangunterschied von ${F(0.2 * n + 0.1)} m. Welche Zahl k ergibt sich in der Bedingung Δs = (k + ½)λ?`,
      n,
      "Teile die Wegdifferenz durch λ und ziehe ½ ab.",
    ],
    "Ordnung k",
  ],
  "sw-resonator": [
    "Hz",
    (n) => [
      `Eine beidseitig offene Pfeife der Länge ${F(n / 10)} m hat c = 340 m/s. Bestimme f₁.`,
      1700 / n,
      "Die Grundmode hat λ = 2L.",
    ],
    (n) => [
      `Eine einseitig geschlossene Pfeife ist ${n * 10} cm lang. Welche Frequenz liegt direkt über der Grundfrequenz? Verwende c = 340 m/s.`,
      2550 / n,
      "Die nächste Mode hat drei Viertelwellen. Rechne L in m und berechne 3c/(4L).",
    ],
  ],
  "fe-coulomb": [
    "mN",
    (n) => [
      `Eine positive Probeladung von ${n} µC befindet sich in einem Feld von 500 N/C. Berechne den Kraftbetrag.`,
      0.5 * n,
      "F = qE. Rechne µC in C und N in mN um.",
    ],
    (n) => [
      `Im Betrag von ${F(n * 0.5)} mN wirkt die Kraft auf eine Probe mit −2 µC. Wie groß ist der Feldstärkebetrag?`,
      250 * n,
      "Berechne E = |F/q|. Setze F in N und q in C ein.",
    ],
    "N/C",
  ],
  "fe-potenzial": [
    "V/m",
    (n) => [
      `Zwischen idealen Platten liegen ${n * 5} V bei 2 cm Abstand. Berechne den Betrag von E.`,
      250 * n,
      "Teile die Spannung durch 0,02 m.",
    ],
    (n) => [
      `Zwischen zwei Platten von ${n} cm Abstand liegen 50 V. Die positive Probe legt ein Viertel des Plattenabstands in Feldrichtung zurück. Gib ihre vorzeichenbehaftete Potenzialänderung an.`,
      -12.5,
      "Bei homogenem Feld sinkt φ auf einem Viertel der Strecke um ein Viertel der Gesamtspannung.",
    ],
    "V",
  ],
  "fe-magnet": [
    "mN",
    (n) => [
      `Ein 5 cm langer Leiterabschnitt führt ${n} A senkrecht zu B = 0,2 T. Berechne den Kraftbetrag.`,
      10 * n,
      "F = BIℓ. Rechne N in mN um.",
    ],
    (n) => [
      `Ein 5 cm langer Leiter führt 4 A und bildet mit B einen Winkel von 30°. Der Kraftbetrag ist ${10 * n} mN. Bestimme B.`,
      0.1 * n,
      "B = F/(Iℓ sin 30°). Verwende N und m.",
    ],
    "T",
  ],
  "fe-bewegung": [
    "cm",
    (n) => [
      `Ein geladenes Plättchen ist ${F(n / 10)} s in einem Querfeld mit aᵧ = 2 m/s². Es startet bei y = vᵧ = 0. Berechne y.`,
      n * n,
      "y = aᵧt²/2. Rechne in cm um.",
    ],
    (n) => [
      `Ein geladenes Plättchen bewegt sich horizontal mit 2 m/s durch einen ${n * 20} cm langen Feldabschnitt. aᵧ = 2 m/s² und vᵧ = 0 beim Eintritt. Bestimme den seitlichen Ausschlag.`,
      n * n,
      "Berechne t = Strecke / Längsgeschwindigkeit. Verwende y = aᵧt²/2 und gib cm an.",
    ],
  ],
  "fe-kondensator": [
    "mJ",
    (n) => [
      `Ein Kondensator mit 200 µF liegt an ${n} V. Berechne seine Energie.`,
      0.1 * n * n,
      "E = CU²/2. Rechne µF in F und J in mJ.",
    ],
    (n) => [
      `Ein Ladungspuffer soll bei 10 V ${n * 5} mJ speichern. Wie groß muss seine Kapazität mindestens sein?`,
      100 * n,
      "C = 2E/U². Setze die Energie in J ein und gib µF an.",
    ],
    "µF",
  ],
  "fe-entladung": [
    "µF",
    (n) => [
      `Am 10 kΩ Widerstand erreicht der Kondensator 1/e seiner Anfangsspannung nach ${n} s. Berechne C.`,
      100 * n,
      "C = τ/R. Verwende 10.000 Ω.",
    ],
    (n) => [
      `Die Entladekurve beginnt bei ${n} V. Nach 2 s ist U auf U₀/e gesunken. Bei R = 10 kΩ, welche Ladung war vor der Entladung getrennt?`,
      0.2 * n,
      "Berechne aus τ die Kapazität und setze Q₀ = CU₀ ein.",
    ],
    "mC",
  ],
  "in-fluss": [
    "V",
    (n) => [
      `Der Fluss steigt in 0,2 s linear um ${n} mWb pro Windung. N = 100. Berechne die vorzeichenbehaftete Spannung.`,
      -0.5 * n,
      "Uᵢ = −NΔΦ/Δt. Rechne mWb in Wb um.",
    ],
    (n) => [
      `Eine Spule mit 50 Windungen und senkrecht durchsetzter konstanter Fläche 100 cm² misst −${F(n / 2)} V. Mit welcher Rate nimmt B zu?`,
      n,
      "Bei festem A und α = 0 gilt dB/dt = −Uᵢ/(NA). Verwende 100 cm² = 0,01 m².",
    ],
    "T/s",
  ],
  "in-generator": [
    "V",
    (n) => [
      `Eine Drehspule hat NBA = 0,2 Wb und f = ${n} Hz. Berechne Û.`,
      0.2 * tau * n,
      "Û = NBA · 2πf.",
    ],
    (n) => [
      `Ein Generator dreht mit ${60 * n} Umdrehungen je Minute. Bestimme den Effektivwert bei sinusförmiger Spannung und NBA = 0,2 Wb. Für Sinus gilt Uₑ𝒻𝒻 = Û/√2.`,
      (0.2 * tau * n) / Math.SQRT2,
      "Teile die Drehzahl durch 60, berechne Û und teile durch √2.",
    ],
  ],
  "in-spule": [
    "H",
    (n) => [
      `Beim Einschalten an 6 V wächst I anfänglich mit ${n * 2} A/s. Bestimme die Induktivität.`,
      3 / n,
      "Bei I = 0 liegt die ganze Spannung am induktiven Anteil. L = U/(dI/dt)₀.",
    ],
    (n) => [
      `Bei 6 V misst du anfänglich 12 A/s und am Ende ${n * 50} mA. Berechne die magnetische Feldenergie im Endzustand.`,
      0.625 * n * n,
      "L = 0,5 H. Rechne den Endstrom in A und berechne LI²/2 in mJ.",
    ],
    "mJ",
  ],
};

const mechanics = {
  ...bw.generators,
  ...dy.generators,
  ...en.generators,
  ...kb.generators,
} as Record<string, (rng: Rng, level: Level) => ExerciseTask>;

export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
  if (mechanics[kind]) return mechanics[kind](rng, level);
  const [guidedUnit, guided, transfer, transferUnit = guidedUnit] = tasks[kind];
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
    solutionHtml: `${steps}\nErgebnis: ${fmt(answer, 3)} ${unit}.`,
  };
}
