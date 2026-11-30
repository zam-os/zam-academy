import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import { fmt } from "./format";
import type { Rng } from "./rng";

/**
 * Two task generators per calculation lesson: Level 1 gives the formula as a
 * hint and asks for one step, Level 2 is a transfer task with a unit change
 * or an extra step. Every value is drawn so that the result is plausible.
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
    formulaHint: string,
    steps: string,
  ): ExerciseTask => ({
    prompt,
    answer,
    unit,
    digits: 3,
    formulaHint,
    solutionHtml: `${steps} = ${fmt(answer, 3)} ${unit}.`,
  });
  switch (kind) {
    case "energiegroessen":
      return level === 1
        ? task(
            `Ein Körper mit ${a} kg wird ${b} m hoch gehoben. Welche Höhenenergie hat er dann gegenüber dem Boden? Rechne mit g = 9,81 N/kg.`,
            a * 9.81 * b,
            "J",
            "E = m · g · h",
            `${a} kg · 9,81 N/kg · ${b} m`,
          )
        : task(
            `Ein Ball mit ${100 * a} g wird mit ${fmt(7.2 * b)} km/h geworfen. Welche kinetische Energie hat er beim Abwurf?`,
            0.5 * (a / 10) * (2 * b) ** 2,
            "J",
            "Rechne Gramm in kg und km/h in m/s um (durch 3,6). E = ½ · m · v²",
            `½ · ${fmt(a / 10)} kg · (${2 * b} m/s)²`,
          );
    case "energiebilanz":
      return level === 1
        ? task(
            `Ein Stein fällt aus ${5 * a} m Höhe. Mit welcher Geschwindigkeit trifft er ohne Luftwiderstand auf dem Boden auf?`,
            Math.sqrt(2 * 9.81 * 5 * a),
            "m/s",
            "m · g · h = ½ · m · v², also v = √(2 · g · h)",
            `√(2 · 9,81 m/s² · ${5 * a} m)`,
          )
        : task(
            `Eine Achterbahn hat auf einem Hügel in ${10 * b + 10} m Höhe eine Geschwindigkeit von ${a} m/s. Wie schnell ist sie ohne Reibung im Tal in ${c} m Höhe?`,
            Math.sqrt(a * a + 2 * 9.81 * (10 * b + 10 - c)),
            "m/s",
            "Oben: Höhenenergie und kinetische Energie. Teile die Bilanz durch die Masse.",
            `√((${a} m/s)² + 2 · 9,81 m/s² · ${10 * b + 10 - c} m)`,
          );
    case "arbeit":
      return level === 1
        ? task(
            `Du schiebst einen Wagen mit einer Kraft von ${20 * a} N in Wegrichtung ${b} m weit. Wie viel Arbeit verrichtest du?`,
            20 * a * b,
            "J",
            "W = F · s",
            `${20 * a} N · ${b} m`,
          )
        : task(
            `Eine Kiste mit ${10 * a} kg wird über eine reibungsfreie, ${b + 1} m lange Rampe auf eine ${fmt(c / 2)} m hohe Ladefläche geschoben. Welche Kraft parallel zur Rampe ist dafür nötig?`,
            (10 * a * 9.81 * (c / 2)) / (b + 1),
            "N",
            "Die Hubarbeit m · g · h ist gleich F · l.",
            `${10 * a} kg · 9,81 N/kg · ${fmt(c / 2)} m / ${b + 1} m`,
          );
    case "leistung":
      return level === 1
        ? task(
            `Ein Motor verrichtet in ${b} s eine Arbeit von ${100 * a * b} J. Welche Leistung hat er?`,
            100 * a,
            "W",
            "P = W / t",
            `${100 * a * b} J / ${b} s`,
          )
        : task(
            `Ein Aufzugsmotor mit ${a} kW hebt eine Kabine mit ${100 * (b + 2)} kg um ${3 * c} m. Wie lange dauert das mindestens?`,
            (100 * (b + 2) * 9.81 * 3 * c) / (1000 * a),
            "s",
            "Hubarbeit m · g · h berechnen, kW in W umrechnen, t = W / P",
            `${100 * (b + 2)} kg · 9,81 N/kg · ${3 * c} m / ${1000 * a} W`,
          );
    case "treppenlauf": {
      if (level === 1) {
        const m = 45 + 5 * a,
          n = 10 + 2 * b,
          h = 15 + c;
        return task(
          `Eine Schülerin mit ${m} kg läuft ${n} Stufen zu je ${h} cm in ${4 + b} s hinauf. Welche Hubleistung erreicht sie?`,
          (m * 9.81 * n * (h / 100)) / (4 + b),
          "W",
          "h = Anzahl · Stufenhöhe in m, P = m · g · h / t",
          `${m} kg · 9,81 N/kg · ${n} · ${fmt(h / 100)} m / ${4 + b} s`,
        );
      }
      const m = 50 + 5 * a,
        n = 2 * (b + 7),
        p = 100 * (c + 1);
      return task(
        `Ein Schüler mit ${m} kg will auf einer Treppe mit ${n} Stufen zu je 17 cm eine Hubleistung von ${p} W erreichen. Wie viele Sekunden darf er dafür höchstens brauchen?`,
        (m * 9.81 * n * 0.17) / p,
        "s",
        "Erst die Hubarbeit, dann t = W / P",
        `${m} kg · 9,81 N/kg · ${n} · 0,17 m / ${p} W`,
      );
    }
    case "ladung":
      return level === 1
        ? task(
            `Durch eine Lampe fließt ${a} min lang eine Stromstärke von ${fmt(b / 10)} A. Welche Ladung fließt durch die Lampe?`,
            (b / 10) * 60 * a,
            "C",
            "Q = I · t mit t in Sekunden",
            `${fmt(b / 10)} A · ${60 * a} s`,
          )
        : task(
            `Ein Akku hat die Angabe ${500 * a} mAh. Wie viel Ladung in Coulomb kann er speichern?`,
            ((500 * a) / 1000) * 3600,
            "C",
            "mAh bedeutet Milliampere mal Stunden: in A und s umrechnen.",
            `${fmt((500 * a) / 1000)} A · 3600 s`,
          );
    case "potential":
      return level === 1
        ? task(
            `Durch eine Lampe an ${2 * a} V fließt eine Ladung von ${b} C. Wie viel Energie wird in der Lampe umgesetzt?`,
            2 * a * b,
            "J",
            "E = Q · U",
            `${b} C · ${2 * a} V`,
          )
        : task(
            `Gegenüber dem Minuspol liegt Punkt A auf ${a + c + 2} V und Punkt B auf ${c} V. Ein Bauteil zwischen A und B setzt in ${10 * b} s eine Energie von ${(a + 2) * c} J um. Welche Stromstärke fließt durch das Bauteil?`,
            c / (10 * b),
            "A",
            "U als Potentialdifferenz, Q = E / U, dann I = Q / t",
            `(${(a + 2) * c} J / ${a + 2} V) / ${10 * b} s`,
          );
    case "drei-widerstaende":
      return level === 1
        ? task(
            `In einer Reihe aus drei Widerständen liegen die beiden Verbindungspunkte gegenüber dem Minuspol auf ${2 * (a + b)} V und ${2 * b} V. Der mittlere Widerstand hat ${10 * c} Ω. Welche Stromstärke fließt?`,
            (2 * a) / (10 * c),
            "A",
            "Spannung am mittleren Widerstand = Potentialdifferenz, I = U / R",
            `(${2 * (a + b)} V − ${2 * b} V) / ${10 * c} Ω`,
          )
        : task(
            `Zwischen dem Pluspol (12 V) und dem Knoten P liegt R₁. Von P führen zwei gleiche Widerstände mit je ${10 * b} Ω parallel zum Minuspol (0 V). Am Knoten misst du ${c + 1} V. Wie groß ist R₁?`,
            ((11 - c) * 10 * b) / (2 * (c + 1)),
            "Ω",
            "Zweigströme aus dem Knotenpotential, ihre Summe fließt durch R₁.",
            `(12 V − ${c + 1} V) / (2 · ${c + 1} V / ${10 * b} Ω)`,
          );
    case "leistungsbilanz":
      return level === 1
        ? task(
            `An einem Widerstand liegen ${a} V, und es fließen ${fmt(b / 10)} A. Welche Leistung setzt er um?`,
            (a * b) / 10,
            "W",
            "P = U · I",
            `${a} V · ${fmt(b / 10)} A`,
          )
        : task(
            `R₁ = ${10 * b} Ω und R₂ = ${10 * c} Ω liegen in Reihe an ${3 * a} V. Welche Leistung setzt R₂ um?`,
            ((3 * a) / (10 * (b + c))) ** 2 * 10 * c,
            "W",
            "Erst I = U / (R₁ + R₂), dann U₂ = I · R₂ und P₂ = U₂ · I",
            `(${3 * a} V / ${10 * (b + c)} Ω)² · ${10 * c} Ω`,
          );
    case "wirkungsgrad":
      return level === 1
        ? task(
            `Eine Lampe nimmt ${10 * a} W elektrische Leistung auf und gibt ${b} W als Licht ab. Wie groß ist ihr Wirkungsgrad in Prozent?`,
            (100 * b) / (10 * a),
            "%",
            "η = genutzte Leistung / aufgenommene Leistung",
            `${b} W / ${10 * a} W · 100 %`,
          )
        : task(
            `Ein Elektromotor mit einem Wirkungsgrad von ${10 * (a + 1)} % hebt ein Massestück von ${c} kg in ${b} s um 2 m. Welche elektrische Leistung nimmt er auf?`,
            (c * 9.81 * 2) / b / ((a + 1) / 10),
            "W",
            "Genutzte Leistung m · g · h / t, dann durch η teilen",
            `(${c} kg · 9,81 N/kg · 2 m / ${b} s) / ${fmt((a + 1) / 10)}`,
          );
    case "energiestufen": {
      if (level === 1) {
        const e2 = 1 + 0.2 * b,
          e3 = e2 + 0.3 * a;
        return task(
          `Ein Modellatom hat Energiestufen bei 0 eV, ${fmt(e2)} eV und ${fmt(e3)} eV. Welche Energie hat das Photon beim Übergang von der obersten auf die mittlere Stufe?`,
          e3 - e2,
          "eV",
          "E(Photon) = E(oben) − E(unten)",
          `${fmt(e3)} eV − ${fmt(e2)} eV`,
        );
      }
      const e2 = 1 + 0.3 * c,
        e3 = e2 + 0.2 * a;
      return task(
        `Ein Atom im Grundzustand (0 eV) absorbiert ein Photon mit ${fmt(e3)} eV und gelangt auf seine dritte Energiestufe. Beim Zurückfallen sendet es zuerst ein Photon mit ${fmt(e3 - e2)} eV aus und landet auf der zweiten Stufe. Welche Energie hat das Photon beim letzten Übergang in den Grundzustand?`,
        e2,
        "eV",
        "Die Summe der ausgesandten Photonenenergien ist die aufgenommene Energie.",
        `${fmt(e3)} eV − ${fmt(e3 - e2)} eV`,
      );
    }
    case "temperatur": {
      if (level === 1) {
        const theta = 10 * a - 30;
        return task(
          `Ein Gas hat eine Temperatur von ${fmt(theta)} °C. Wie groß ist seine absolute Temperatur?`,
          theta + 273.15,
          "K",
          "T in K = ϑ in °C + 273,15",
          `${fmt(theta)} + 273,15 in K`,
        );
      }
      const theta = 5 * (a + b) - 30;
      return task(
        `Ein Gas hat ${fmt(theta)} °C. Auf welche Celsius-Temperatur muss man es erwärmen, damit sich die mittlere kinetische Energie seiner Teilchen verdoppelt?`,
        2 * (theta + 273.15) - 273.15,
        "°C",
        "Verdopple die absolute Temperatur, rechne dann zurück in °C.",
        `2 · (${fmt(theta)} + 273,15) − 273,15 in °C`,
      );
    }
    case "gasdruck":
      return level === 1
        ? task(
            `Ein Gas drückt mit ${20 * a} N auf einen Kolben mit ${b} cm² Fläche. Wie groß ist der Druck in bar?`,
            (2 * a) / b,
            "bar",
            "p = F / A, 1 cm² = 0,0001 m², 1 bar = 100 000 Pa",
            `${20 * a} N / ${fmt(b / 10000, 4)} m² / 100 000 Pa/bar`,
          )
        : task(
            `Welche Kraft übt der Luftdruck von 1 bar auf eine Tischplatte von ${fmt((c + 2) / 4)} m mal ${fmt((b + 2) / 4)} m aus? Gib das Ergebnis in kN an.`,
            100 * ((c + 2) / 4) * ((b + 2) / 4),
            "kN",
            "F = p · A mit p = 100 000 N/m²",
            `100 000 N/m² · ${fmt((c + 2) / 4)} m · ${fmt((b + 2) / 4)} m in kN`,
          );
    case "druckaenderung": {
      if (level === 1) {
        const k = 2 + (c % 3),
          volume = 10 * a,
          p1 = 1 + 0.5 * (b - 2);
        return task(
          `Bei gleicher Temperatur wird ein eingeschlossenes Gas von ${k * volume} cm³ auf ${volume} cm³ zusammengedrückt. Am Anfang herrschen ${fmt(p1)} bar. Welcher Druck stellt sich ein?`,
          p1 * k,
          "bar",
          "Bei gleicher Temperatur: ein k-tel des Volumens ergibt den k-fachen Druck.",
          `${fmt(p1)} bar · ${k}`,
        );
      }
      const t1 = 240 + 10 * a,
        factor = 1 + 0.1 * ((c % 2) + 1),
        t2 = Math.round(t1 * factor),
        p = b / 2 + 1;
      return task(
        `In einer verschlossenen Dose herrschen bei ${t1} K genau ${fmt(p)} bar. In der Sonne erwärmt sie sich auf ${t2} K. Welcher Druck stellt sich bei gleichem Volumen ein?`,
        (p * t2) / t1,
        "bar",
        "Der Druck wächst proportional zur absoluten Temperatur.",
        `${fmt(p)} bar · ${t2} K / ${t1} K`,
      );
    }
    case "waermekapazitaet":
      return level === 1
        ? task(
            `Wie viel Energie brauchst du, um ${fmt(b / 2)} kg Wasser um ${5 * a} K zu erwärmen? Rechne mit c = 4,19 kJ/(kg · K).`,
            4.19 * (b / 2) * 5 * a,
            "kJ",
            "ΔE = c · m · ΔT",
            `4,19 kJ/(kg · K) · ${fmt(b / 2)} kg · ${5 * a} K`,
          )
        : task(
            `Ein Wasserkocher mit ${500 * (c + 1)} W erwärmt ${fmt(b / 4)} kg Wasser von ${10 + a} °C auf 100 °C. Wie viele Sekunden dauert das ohne Verluste mindestens? Rechne mit c = 4,19 kJ/(kg · K).`,
            (4190 * (b / 4) * (90 - a)) / (500 * (c + 1)),
            "s",
            "Erst ΔE = c · m · ΔT in J, dann t = ΔE / P",
            `4190 J/(kg · K) · ${fmt(b / 4)} kg · ${90 - a} K / ${500 * (c + 1)} W`,
          );
    case "waerme-arbeit":
      return level === 1
        ? task(
            `An einem Körper wird eine Arbeit von ${10 * a} kJ verrichtet, und er nimmt zusätzlich ${5 * b} kJ Wärme auf. Um wie viel ändert sich seine innere Energie?`,
            10 * a + 5 * b,
            "kJ",
            "ΔU = W + Q",
            `${10 * a} kJ + ${5 * b} kJ`,
          )
        : task(
            `Eine Bohrmaschine verrichtet am Werkstück eine Arbeit von ${10 * a} kJ. Gleichzeitig gibt das Werkstück ${6 * c + 5} kJ Wärme an die Umgebung ab. Um wie viel ändert sich seine innere Energie? Eine Abnahme gibst du negativ an.`,
            10 * a - (6 * c + 5),
            "kJ",
            "ΔU = W + Q; abgegebene Wärme zählt negativ.",
            `${10 * a} kJ + (${fmt(-(6 * c + 5))} kJ)`,
          );
    case "strahlungsgleichgewicht":
      return level === 1
        ? task(
            `Im Modell absorbiert die Erdoberfläche ${200 + 10 * a} W/m² Sonnenstrahlung und ${100 + 20 * b} W/m² Gegenstrahlung der Atmosphäre. Wie viel Leistung pro m² muss sie im Gleichgewicht abstrahlen?`,
            200 + 10 * a + 100 + 20 * b,
            "W/m²",
            "Im Gleichgewicht: abgestrahlt = absorbiert",
            `${200 + 10 * a} W/m² + ${100 + 20 * b} W/m²`,
          )
        : task(
            `Der Boden strahlt ${300 + 10 * a} W/m² ab. Die Atmosphäre absorbiert davon den Anteil ${fmt(0.1 * (c + 2))} und strahlt die aufgenommene Energie je zur Hälfte nach oben und nach unten ab. Wie viel Leistung pro m² gelangt insgesamt ins All?`,
            (1 - (0.1 * (c + 2)) / 2) * (300 + 10 * a),
            "W/m²",
            "Direkt durchgelassen: (1 − Anteil) · Bodenstrahlung; dazu die Hälfte des absorbierten Teils",
            `(1 − ${fmt(0.1 * (c + 2))}) · ${300 + 10 * a} W/m² + ½ · ${fmt(0.1 * (c + 2))} · ${300 + 10 * a} W/m²`,
          );
    case "einsparung":
      return level === 1
        ? task(
            `Ein Gerät mit ${a} W läuft ${2 * b} h pro Tag. Wie viel Energie braucht es in einem Jahr mit 365 Tagen? Gib das Ergebnis in kWh an.`,
            (a * 2 * b * 365) / 1000,
            "kWh",
            "E = P · t, dann Wh durch 1000 teilen",
            `${a} W · ${2 * b} h · 365 / 1000`,
          )
        : task(
            `Eine Lampe mit ${10 * (a + 2)} W wird durch eine gleich helle Lampe mit ${b + 3} W ersetzt. Sie leuchtet ${c} h am Tag. Wie viele kWh spart man in einem Jahr mit 365 Tagen?`,
            ((10 * (a + 2) - (b + 3)) * c * 365) / 1000,
            "kWh",
            "Leistungsunterschied · Betriebsdauer im Jahr",
            `(${10 * (a + 2)} W − ${b + 3} W) · ${c} h · 365 / 1000`,
          );
    case "ozean":
      return level === 1
        ? task(
            `Wie viel Energie braucht man, um eine ${100 * a} m tiefe Wassersäule unter 1 m² Meeresoberfläche um ${fmt(b / 10)} K zu erwärmen? Rechne mit 4,19 MJ pro m³ und Kelvin und gib das Ergebnis in MJ an.`,
            4.19 * 100 * a * (b / 10),
            "MJ",
            "Volumen der Säule in m³ mal 4,19 MJ/(m³ · K) mal ΔT",
            `4,19 MJ/(m³ · K) · ${100 * a} m³ · ${fmt(b / 10)} K`,
          )
        : task(
            `Eine ${100 * (a + 2)} m tiefe Wassersäule erwärmt sich um ${fmt(c / 10)} K. Um wie viele Zentimeter steigt ihre Oberfläche, wenn sich Wasser um 0,0002 pro Kelvin ausdehnt?`,
            100 * (a + 2) * 0.0002 * (c / 10) * 100,
            "cm",
            "Δh = h · 0,0002 pro K · ΔT, dann in cm umrechnen",
            `${100 * (a + 2)} m · 0,0002 · ${fmt(c / 10)} · 100 cm/m`,
          );
    case "rueckkopplung":
      return level === 1
        ? task(
            `Ein Anstoß erwärmt die Erde im Modell um ${fmt(a / 4)} K. Eine verstärkende Rückkopplung fügt in der ersten Runde das ${fmt(b / 10)}-Fache dieses Anstoßes hinzu. Wie groß ist die Erwärmung nach der ersten Runde?`,
            (a / 4) * (1 + b / 10),
            "K",
            "Anstoß + Faktor · Anstoß",
            `${fmt(a / 4)} K + ${fmt(b / 10)} · ${fmt(a / 4)} K`,
          )
        : task(
            `Eine Eisfläche reflektiert ${70 + 5 * (c - 2)} % der Sonnenstrahlung, offenes Wasser ${5 + b} %. Es treffen ${50 * (a + 2)} W/m² auf. Um wie viel W/m² steigt die absorbierte Leistung, wenn das Eis schmilzt?`,
            (50 * (a + 2) * (70 + 5 * (c - 2) - (5 + b))) / 100,
            "W/m²",
            "Absorbiert = (100 % − reflektierter Anteil) · Einstrahlung; vergleiche beide Flächen.",
            `${50 * (a + 2)} W/m² · (${70 + 5 * (c - 2)} % − ${5 + b} %)`,
          );
    case "daemmung":
      return level === 1
        ? task(
            `Eine ${2 * b} cm dicke Dämmplatte mit λ = 0,04 W/(m · K) bedeckt ${2 * a} m² Wand. Innen ist es ${5 * c} K wärmer als außen. Welcher Wärmestrom fließt durch die Platte?`,
            (0.04 * 2 * a * 5 * c) / ((2 * b) / 100),
            "W",
            "R = d / (λ · A), Φ = ΔT / R",
            `0,04 W/(m · K) · ${2 * a} m² · ${5 * c} K / ${fmt((2 * b) / 100)} m`,
          )
        : task(
            `Eine 10 m² große Wand hat Mauerwerk mit dem Wärmewiderstand 0,04 K/W und darauf eine ${2 * a} cm dicke Dämmschicht mit λ = 0,04 W/(m · K). Welcher Wärmestrom fließt bei ${5 * (b + 1)} K Temperaturunterschied durch die Wand?`,
            (5 * (b + 1)) / (0.04 + (2 * a) / 100 / 0.4),
            "W",
            "Wärmewiderstände in Reihe addieren, dann Φ = ΔT / R",
            `${5 * (b + 1)} K / (0,04 K/W + ${fmt((2 * a) / 100)} m / (0,04 W/(m · K) · 10 m²))`,
          );
  }
}
