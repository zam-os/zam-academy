import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { dynamicPressure, mixedWater, orbitSpeed, tau } from "../models/labs";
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
  "kb-umlauf": [
    "m/s",
    (n) => [
      `Eine Markierung sitzt bei r = 0,25 m. Die Scheibe dreht sich mit f = ${n} Hz. Berechne v.`,
      (tau * n) / 4,
      `ω = 2πf, danach v = ω · 0,25 m.`,
    ],
    (n) => [
      `Ein Rotor läuft mit ${n * 60} Umdrehungen pro Minute. Zwei Punkte liegen bei 15 cm und 40 cm. Um wie viel ist der äußere Punkt schneller?`,
      (tau * n) / 4,
      "Teile die Drehzahl durch 60 und berechne Δv = 2πf · (0,40 − 0,15) m.",
    ],
  ],
  "kb-radial": [
    "N",
    (n) => [
      `Eine 200 g schwere Probe rotiert auf einer Kreisbahn von 0,5 m Radius mit ω = ${n} rad/s. Berechne Fᵣ.`,
      0.1 * n * n,
      "Fᵣ = mω²r. Verwende 0,2 kg.",
    ],
    (n) => [
      `Der Sensor zeigt ${F(0.2 * n * n)} N für eine Masse von 0,2 kg auf einem Kreis mit 1 m Radius. Bestimme das Bahntempo.`,
      n,
      "Fᵣ = mv²/r. Löse nach v auf und ziehe die positive Wurzel.",
    ],
    "m/s",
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
  "wa-groessen": [
    "K",
    (n) => [
      `Ein Thermometer zeigt ${n * 4} °C. Gib die absolute Temperatur an.`,
      n * 4 + 273.15,
      "Addiere 273,15 zur Celsiuszahl.",
    ],
    (n) => [
      `Ein Kolben drückt mit ${n * 10} N senkrecht auf 25 cm². Wie groß ist der Druck in kPa?`,
      4 * n,
      "Rechne 25 cm² in 0,0025 m² um. p = F/A, dann Pa in kPa.",
    ],
    "kPa",
  ],
  "wa-mischung": [
    "°C",
    (n) => [
      `100 g Wasser bei 60 °C treffen auf ${n * 25} g Wasser bei 15 °C. Berechne die isolierte Mischtemperatur.`,
      mixedWater(n * 25),
      "Bilde das mit den Massen gewichtete Temperaturmittel.",
    ],
    (n) => [
      `Ein isolierter Becher enthält ${n * 50} g Wasser mit 20 °C. Welche Eismasse bei 0 °C kann es höchstens schmelzen? Verwende c = 4,18 J/(g·K) und Lₛ = 334 J/g.`,
      (n * 50 * 20 * 4.18) / 334,
      "Das Wasser darf bis 0 °C abkühlen. Teile seine abgegebene Wärme durch Lₛ.",
    ],
    "g",
  ],
  "wa-gas": [
    "kPa",
    (n) => [
      `Ein starres Gefäß enthält Gas bei 300 K und 100 kPa. Bestimme den Druck bei ${300 + n * 10} K.`,
      (300 + n * 10) / 3,
      "Bei unverändertem V gilt p₂ = p₁T₂/T₁.",
    ],
    (n) => [
      `Unter einem beweglichen Kolben nimmt ein Gas bei 27 °C vereinfachend 2 l ein. Bei gleichbleibendem Druck soll das Volumen um ${n * 5} % wachsen. Berechne die Zieltemperatur in °C.`,
      300.15 * (1 + 0.05 * n) - 273.15,
      "Verwende T₁ = 300,15 K und T₂/T₁ = V₂/V₁. Zum Schluss wieder in °C umrechnen.",
    ],
    "°C",
  ],
  "wa-anwendung": [
    "kPa",
    (n) => [
      `Der Reifen hat zu Beginn absolut 300 kPa bei 300 K. Bei welchem absoluten Druck liegt er nach Erwärmung auf ${300 + 5 * n} K, wenn sein Volumen gleich bleibt?`,
      300 + 5 * n,
      "Bei gleicher Stoffmenge und gleichem Volumen ist der absolute Druck proportional zu T.",
    ],
    (n) => [
      `Ein kalter Reifen zeigt bei 100 kPa Umgebung und 300 K einen Überdruck von ${n * 25 + 100} kPa. Welche Anzeige erwartest du bei 330 K und gleichem Volumen?`,
      1.1 * (200 + n * 25) - 100,
      "Addiere zuerst den Außendruck. Multipliziere mit 330/300 und ziehe dann den Außendruck ab.",
    ],
  ],
  "wa-kreisprozess": [
    "J",
    (n) => [
      `Ein rechteckiger Zyklus im Uhrzeigersinn liegt zwischen 100 und ${100 + n * 25} kPa sowie 1 und 3 l. Bestimme die Nettoarbeit.`,
      n * 50,
      "W = Δp · ΔV. Dabei gilt 1 kPa · l = 1 J.",
    ],
    (n) => [
      `Ein Rechteckzyklus mit 2 l Volumenhub und ${n * 50} kPa Druckunterschied nimmt 2.000 J Wärme auf. Berechne den Wirkungsgrad in Prozent.`,
      5 * n,
      "Bestimme zuerst die Nettoarbeit. Teile durch 2.000 J und multipliziere mit 100.",
    ],
    "%",
  ],
  "wa-daemmung": [
    "W",
    (n) => [
      `Ein Dämmstoff hat λ = 0,04 W/(m·K). A = 1 m², ΔT = 20 K, d = ${n} cm. Bestimme die stationäre Wärmeleistung durch die Schicht.`,
      80 / n,
      "P = λAΔT/d. Rechne die Dicke in m um.",
    ],
    (n) => [
      `Bei ΔT = 25 K und 2 m² Wandfläche soll durch die Dämmschicht höchstens ${n} W fließen. λ = 0,04 W/(m·K). Berechne die Mindestdicke in cm.`,
      200 / n,
      "Forme P = λAΔT/d nach d um. Rechne die Dicke in cm um.",
    ],
    "cm",
  ],
  "fl-kontinuitaet": [
    "m/s",
    (n) => [
      `Ein Rohr hat 12 cm² Fläche und 1 m/s Strömungstempo. Es verengt sich auf ${n} cm². Berechne die mittlere Geschwindigkeit dort bei konstanter Dichte.`,
      12 / n,
      "v₂ = v₁A₁/A₂.",
    ],
    (n) => [
      `Ein rundes Rohr mit Durchmesser 4 cm führt Wasser mit ${n} m/s. Nach einer Verengung hat das Tempo den vierfachen Wert. Bestimme den Durchmesser der Engstelle.`,
      2,
      "Die Fläche muss auf ein Viertel sinken. Der Durchmesser ändert sich um die Quadratwurzel des Flächenverhältnisses.",
    ],
    "cm",
  ],
  "fl-bernoulli": [
    "kPa",
    (n) => [
      `Wasser mit ρ = 1.000 kg/m³ fließt mit ${n} m/s. Bestimme den Staudruck.`,
      dynamicPressure(1000, n) / 1000,
      "q = ρv²/2. Gib das Ergebnis in kPa an.",
    ],
    (n) => [
      `In einem horizontalen Rohr steigt das Tempo von 1 auf ${n + 1} m/s. Welche vorzeichenbehaftete Druckänderung folgt für Wasser mit ρ = 1.000 kg/m³ ohne Reibungsverlust?`,
      (1 - (n + 1) ** 2) / 2,
      "Der statische Druck fällt um den Anstieg der Bewegungsenergie pro Volumen.",
    ],
  ],
  "fl-anwendung": [
    "m/s",
    (n) => [
      `Ein Staurohr misst bei ρ = 1,2 kg/m³ eine Druckdifferenz von ${F(n * n * 0.6)} Pa. Berechne das Tempo.`,
      n,
      "v = √(2q/ρ).",
    ],
    (n) => [
      `Ein Ventil misst 200 Pa Überdruck. Draußen sinkt der Druck an der Fläche um weitere ${n * 10} Pa gegenüber dem Bezugsdruck. Welche Kraft wirkt auf 0,5 m² bei gleichmäßiger Druckverteilung?`,
      100 + n * 5,
      "Addiere die Beträge der beidseitigen Druckabweichungen. Multipliziere mit 0,5 m².",
    ],
    "N",
  ],
  "fl-viskos": [
    "l/s",
    (n) => [
      `A = ${n} cm² und vₘₐₓ = 0,8 m/s. Bestimme den Volumenstrom im voll entwickelten laminaren Profil.`,
      0.04 * n,
      "Mittle vₘₐₓ/2. Rechne cm² in m² und m³/s in l/s um.",
    ],
    (n) => [
      `Ein Rohr mit 5 cm² Querschnitt liefert im laminaren Parabelprofil ${F(0.1 * n)} l/s. Berechne die Geschwindigkeit auf der Achse.`,
      0.4 * n,
      "Berechne zuerst v̄ = V̇/A in m/s und verdopple für vₘₐₓ.",
    ],
    "m/s",
  ],
};

export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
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
