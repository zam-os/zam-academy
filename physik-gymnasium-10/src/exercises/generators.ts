import type { CalculationKind, ExerciseTask, Level } from "../model/types";
import {
  braking,
  fallTime,
  G,
  joinedSpeed,
  MEV_PER_U,
  motion,
  remaining,
  transformer,
} from "../models";
import { fmt } from "./format";
import type { Rng } from "./rng";

export function makeExercise(
  kind: CalculationKind,
  rng: Rng,
  level: Level,
): ExerciseTask {
  const guided = level === 1;
  const task = (
    prompt: string,
    answer: number,
    unit: string,
    formulaHint: string,
    route: string,
  ): ExerciseTask => ({
    prompt,
    answer,
    unit,
    digits: 3,
    formulaHint,
    solutionHtml: `${route} ≈ ${fmt(answer, 3)} ${unit}.`,
  });
  const a = rng.int(2, 8);
  const b = rng.int(2, 6);
  switch (kind) {
    case "transformer": {
      const n1 = 100 * a,
        n2 = 100 * b,
        voltage = rng.int(6, 24),
        i2 = rng.int(2, 8) / 10;
      const { u2, i1 } = transformer(voltage, n1, n2, i2);
      return guided
        ? task(
            `Ein idealer Transformator hat ${n1} Primärwindungen und ${n2} Sekundärwindungen. Primär liegen ${voltage} V Wechselspannung an. Bestimme die Sekundärspannung.`,
            u2,
            "V",
            "U₂ = U₁ · N₂ / N₁",
            `Die Windungszahlen liefern U₂ = ${voltage} V · ${n2} / ${n1}`,
          )
        : task(
            `Ein idealer Transformator mit ${n1} Primärwindungen und ${n2} Sekundärwindungen speist eine ohmsche Last. Dort fließen ${fmt(i2)} A. Welchen Strom liefert die Quelle auf der Primärseite?`,
            i1,
            "A",
            "Leistungsbilanz mit U₂ / U₁ = N₂ / N₁ verbinden.",
            `I₁ = I₂ · N₂ / N₁ = ${fmt(i2)} A · ${n2} / ${n1}`,
          );
    }
    case "vectors": {
      const sign = rng.int(0, 1) ? 1 : -1;
      const x = a,
        y = sign * b;
      return guided
        ? task(
            `Ein Impuls von ${x} kg·m/s zeigt in x-Richtung, ein weiterer von ${b} kg·m/s steht senkrecht dazu. Bestimme den Betrag der Summe.`,
            Math.hypot(x, y),
            "kg·m/s",
            "Setze die senkrechten Komponenten in den Satz des Pythagoras ein.",
            `|p⃗| = √(${x}² + ${b}²) kg·m/s`,
          )
        : task(
            `Der Gesamtimpuls zweier Gleiter beträgt (${x}; ${fmt(y)}) kg·m/s. Gleiter A hat den Impuls (${fmt(x - 3)}; 1) kg·m/s. Wie groß ist der Betrag des Impulses von Gleiter B?`,
            Math.hypot(3, y - 1),
            "kg·m/s",
            "Ziehe zuerst die Komponenten des ersten Gleiters ab.",
            `Der zweite Impuls ist (3; ${fmt(y - 1)}) kg·m/s; sein Betrag ist √(3² + (${fmt(y - 1)})²) kg·m/s`,
          );
    }
    case "collision": {
      const speed = rng.int(4, 9);
      const other = guided ? 0 : -rng.int(1, 3);
      const end = joinedSpeed(a, b, speed, other);
      return guided
        ? task(
            `Ein Wagen mit ${a} kg fährt mit ${speed} m/s auf einen ruhenden Wagen mit ${b} kg. Sie koppeln an. Wie schnell fahren sie gemeinsam?`,
            end,
            "m/s",
            "Teile die Summe der Impulse durch die Gesamtmasse.",
            `v = (${a} kg · ${speed} m/s) / (${a + b} kg)`,
          )
        : task(
            `Zwei Wagen mit ${a} kg und ${b} kg haben vor dem Ankoppeln die Geschwindigkeiten ${speed} m/s und ${fmt(other)} m/s. Um wie viel nimmt die kinetische Energie beim Stoß ab? Äußere Kräfte sind vernachlässigbar.`,
            (a * speed ** 2 + b * other ** 2 - (a + b) * end ** 2) / 2,
            "J",
            "Bilanziere erst den Impuls und danach die kinetische Energie.",
            `Die gemeinsame Geschwindigkeit ist (${a} · ${speed} + ${b} · (${fmt(other)})) / ${a + b} m/s. Setze diesen Wert in E_vor − E_nach ein: ½ · (${a} · ${speed}² + ${b} · (${fmt(other)})² − ${a + b} · v²) J`,
          );
    }
    case "motion": {
      const time = rng.int(3, 10) / 10;
      const distance = motion(0, G, time).x;
      return guided
        ? task(
            `Ein Körper fällt im Modell ohne Luftwiderstand aus der Ruhe. Wie weit fällt er in ${fmt(time)} s bei g = 9,81 m/s²?`,
            distance,
            "m",
            "s = ½ · g · t²",
            `s = ½ · 9,81 m/s² · (${fmt(time)} s)²`,
          )
        : task(
            `Ein Aufzug startet ruhend und legt bis zum Ende seiner gleichmäßigen Beschleunigung ${a} m zurück. Nach ${b} s erreicht er sein Fahrtempo. Wie groß ist dann die Geschwindigkeit?`,
            (2 * a) / b,
            "m/s",
            "Die Fläche im t-v-Diagramm ist ein Dreieck.",
            `Der Weg ist ½ · t · v. Daraus folgt v = 2 · ${a} m / ${b} s`,
          );
    }
    case "throw": {
      const h = a / 4,
        reach = b / 2;
      return guided
        ? task(
            `Ein Ball wird aus ${fmt(h)} m Höhe waagrecht geworfen. Bestimme seine Fallzeit mit g = 9,81 m/s² ohne Luftwiderstand.`,
            fallTime(h),
            "s",
            "h = ½ · g · t² nach t auflösen.",
            `t = √(2 · ${fmt(h)} m / (9,81 m/s²))`,
          )
        : task(
            `Ein Ball landet ${fmt(reach)} m von einer ${fmt(h)} m hohen Tischkante entfernt. Schätze sein waagrechtes Starttempo. Der Abwurf war waagrecht; verwende g = 9,81 m/s².`,
            reach / fallTime(h),
            "m/s",
            "Nutze die Fallzeit aus der vertikalen Bewegung auch horizontal.",
            `Berechne t = √(2 · ${fmt(h)} m / (9,81 m/s²)). Dann ist v₀ = ${fmt(reach)} m / t`,
          );
    }
    case "braking": {
      const speed = 3.6 * a,
        reaction = rng.int(6, 12) / 10;
      const r = braking(a, reaction, b);
      return guided
        ? task(
            `Ein Fahrrad fährt ${fmt(speed)} km/h. Die Reaktion dauert ${fmt(reaction)} s, danach beträgt die konstante Verzögerung ${b} m/s². Berechne den Anhalteweg.`,
            r.reactionDistance + r.brakingDistance,
            "m",
            "s = v · tᵣ + v² / (2 · aᵦ). Setze v in m/s ein.",
            `s = ${a} m/s · ${fmt(reaction)} s + (${a} m/s)² / (2 · ${b} m/s²)`,
          )
        : task(
            `Ein Fahrzeug fährt ${fmt(speed)} km/h und braucht ab dem Signal ${fmt(r.reactionDistance + a, 2)} m zum Anhalten. Es reagiert nach ${fmt(reaction)} s ohne Tempoänderung. Welcher konstante Verzögerungsbetrag passt zur anschließenden Bremsung?`,
            a / 2,
            "m/s²",
            "Ziehe den Reaktionsweg ab und löse die Bremswegformel nach aᵦ.",
            `Nach dem Reaktionsweg von ${fmt(r.reactionDistance)} m bleiben ${a} m Bremsweg. aᵦ = (${a} m/s)² / (2 · ${a} m)`,
          );
    }
    case "massEnergy": {
      const delta = a / 1000;
      const after = 4 + b / 1000;
      const before = after + delta;
      return guided
        ? task(
            `Bei einer Kernumwandlung ist die Summe der Ruhemassen hinterher um ${fmt(delta, 3)} u kleiner. Welche Energie wird dabei frei? Nutze 1 u · c² ≈ 931,5 MeV.`,
            delta * MEV_PER_U,
            "MeV",
            "ΔE = Δm · c²",
            `ΔE = ${fmt(delta, 3)} · 931,5 MeV`,
          )
        : task(
            `Für eine Reaktion erhältst du aus einer Tabelle konsistenter Kernmassen die Ausgangssumme ${fmt(before, 3)} u und die Produktsumme ${fmt(after, 3)} u. Berechne die Energie, die in Bewegung oder Strahlung übergehen kann. Verwende 1 u · c² ≈ 931,5 MeV.`,
            delta * MEV_PER_U,
            "MeV",
            "Bilde vor der Umrechnung die Differenz der Massensummen.",
            `ΔE = (${fmt(before, 3)} − ${fmt(after, 3)}) · 931,5 MeV`,
          );
    }
    case "halfLife": {
      const count = 80 * b,
        periods = rng.int(2, 4),
        time = a * periods;
      const rest = remaining(count, a, time);
      const background = rng.int(5, 15);
      return guided
        ? task(
            `Die Nettozählrate beträgt zuerst ${count} Impulse/min. Die Halbwertszeit beträgt ${a} min. Welche Nettozählrate erwartest du nach ${time} min?`,
            rest,
            "Impulse/min",
            "Halbiere den verbleibenden Wert einmal pro Halbwertszeit.",
            `Nettozählrate = ${count} · (½)^${periods} Impulse/min`,
          )
        : task(
            `Ein Detektor misst zunächst ${count + background} Impulse/min, nach ${time} min noch ${rest + background} Impulse/min. Der konstante Hintergrund liegt bei ${background} Impulsen/min. Welche Halbwertszeit ergibt sich im Modell für ein einzelnes Isotop?`,
            a,
            "min",
            "Korrigiere erst den Hintergrund, dann zähle die Halbierungen.",
            `Die korrigierte Rate sinkt von ${count} auf ${rest} Impulse/min. Das sind ${periods} Halbierungen, also T½ = ${time} min / ${periods}`,
          );
    }
  }
}
