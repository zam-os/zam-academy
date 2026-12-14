import { buffer, spectrum } from "../lab/explore";
import { lesson, choiceField, numberField, withSlips } from "./helpers";
import type { ExerciseGenerator, LabDefinition, LessonDiagram, Stage } from "../model/types";
import { curve } from "../lab/curve";
import { scene } from "../lab/scenes";
import { esc, fmt } from "../exercises/format";
import { createRng, seedFrom } from "../exercises/rng";

type Case = [setting: string, symbol: string, outcome: string, reason: string, application: string];
export interface Topic {
  id: string;
  title: string;
  why: string;
  explanation: string;
  example: string;
  rule: string;
  question: string;
  advanced: boolean;
  cases: [Case, Case, Case];
}

function experiment(topic: Topic): LabDefinition {
  const { id, cases, question } = topic;
  if (id === "spektrum") return spectrum();
  if (id === "puffer") return buffer();
  if (id === "titration" || id === "halbtitration") return curve(id === "halbtitration");
  const answers = createRng(seedFrom(id)).shuffle(
    cases.map((row, value) => ({ label: row[2], value })),
  );
  return {
    kind: id,
    title: "Vorhersage prüfen",
    intro:
      question + " Wähle einen Fall und sage das Ergebnis voraus. Prüfe danach deine Begründung.",
    params: [
      {
        type: "choice",
        key: "case",
        label: "Fall",
        value: 0,
        options: cases.map((row, value) => ({ value, label: row[0] })),
      },
      {
        type: "choice",
        key: "guess",
        label: "Meine Vorhersage",
        value: -1,
        options: [{ label: "Bitte wählen", value: -1 }, ...answers],
      },
      { type: "state", key: "checked", value: 0, resetOnChange: true },
    ],
    actions: [
      {
        id: "check",
        label: "Vorhersage prüfen",
        apply: (v) => ({ ...v, checked: v.guess < 0 ? 0 : 1 }),
      },
    ],
    readouts: [
      {
        key: "result",
        label: "Auswertung",
        emphasis: true,
        compute: (v) =>
          !v.checked
            ? "Vorhersage offen"
            : v.guess === v.case
              ? "Richtig · " + cases[v.case][2]
              : "Prüfe deine Wahl nochmals.",
      },
    ],
    goals: cases.map(([setting], i) => ({
      id: "case" + i,
      text: "Erkläre den Fall „" + setting + "“.",
      check: (v) => v.checked === 1 && v.case === i && v.guess === i,
    })),
    view: {
      render: (v) => {
        const [setting, symbol, , reason] = cases[v.case];
        return `<figure><svg class="lab-svg" viewBox="0 0 150 84" role="img" aria-label="${esc(setting + " · " + symbol)}">${scene(id, v.case, symbol)}</svg><figcaption aria-live="polite">${esc(!v.checked ? cases[v.case][4] : v.guess === v.case ? reason : topic.rule)}</figcaption></figure>`;
      },
    },
  };
}

function practice(t: Topic, reasoning: boolean): ExerciseGenerator {
  return {
    id: t.id + (reasoning ? "-erklaeren" : "-zuordnen"),
    make(rng, level) {
      const i = rng.int(0, 2),
        row = t.cases[i];
      const context = level === 1 ? row[0] + " (" + row[1] + ")" : row[4];
      const column = reasoning ? 3 : 2;
      return {
        prompt: esc(
          context + " · " + t.question + (reasoning ? " Wähle die passende Begründung." : ""),
        ),
        given: [],
        formulaHint: esc(t.rule),
        fields: [
          choiceField(
            rng,
            reasoning ? "Begründung" : "Ergebnis",
            row[column],
            t.cases.filter((r) => r !== row).map((r) => r[column]),
          ),
        ],
        steps: [esc(t.rule), esc(row[3]), "<strong>" + esc(row[2]) + "</strong>"],
      };
    },
  };
}

function calculation(id: string): ExerciseGenerator {
  return {
    id: id + "-rechnen",
    make(rng, level) {
      let prompt: string,
        formula: string,
        step: string,
        unit = "",
        answer: number,
        slip: number,
        hint: string;
      const transfer = level === 2;
      if (id === "faraday") {
        const amps = rng.int(2, 8),
          seconds = rng.int(5, 15) * 60,
          z = transfer ? 3 : 2,
          m = transfer ? 26.98 : 63.55;
        prompt = `${transfer ? "In einer Schmelze wird Aluminium aus Al³⁺ gewonnen" : "Kupfer wird aus Cu²⁺ abgeschieden"}. Welche Masse entsteht ideal bei ${amps} A in ${transfer ? seconds / 60 + " min" : seconds + " s"}? M = ${fmt(m)} g/mol, F = 96 485 C/mol.`;
        formula = "m = M · I · t / (z · F)";
        step = `Q = ${fmt(amps * seconds)} C, z = ${z}. Teile die Elektronenmenge durch ${z}.`;
        answer = (m * amps * seconds) / (z * 96485);
        unit = "g";
        slip = answer * z;
        hint = "Beachte die Ladungszahl des Metall-Ions.";
      } else if (id === "titration") {
        const sample = rng.pick([10, 20, 25]),
          volume = rng.int(10, 30);
        prompt = `${sample} mL ${transfer ? "NaOH-Probe benötigen " + volume + " mL Salzsäure" : "Salzsäure benötigen " + volume + " mL Natronlauge"} mit 0,1 mol/L bis zur Äquivalenz. ${transfer ? "Die Probe war vorher zehnfach verdünnt worden. Gesucht ist die ursprüngliche Konzentration." : "Berechne die Konzentration der Probe."}`;
        answer = (volume / 10 / sample) * (transfer ? 10 : 1);
        unit = "mol/L";
        formula = "c(Probe) · V(Probe) = c(Maßlösung) · V(Maßlösung)";
        step = `${fmt(volume / 10)} mmol durch ${sample} mL teilen${transfer ? ", anschließend mit 10 multiplizieren" : ""}.`;
        slip = transfer ? answer / 10 : volume / 10 / (sample + volume);
        hint = transfer
          ? "Rechne die Verdünnung zurück."
          : "Teile durch das vorgelegte Probevolumen.";
      } else if (id === "puffer") {
        const a = rng.int(2, 8),
          b = rng.int(10, 18),
          add = transfer ? rng.int(1, 5) : 0;
        prompt = `Ein Puffer enthält ${a} mmol Essigsäure und ${b} mmol Acetat (pKₛ = 4,8).${transfer ? " Du gibst " + add + " mmol HCl hinzu." : ""} Berechne den pH.`;
        formula = "pH ≈ pKₛ + lg(n(A⁻)/n(HA))";
        step = `Setze ${b - add} mmol Acetat und ${a + add} mmol Säure ein.`;
        answer = 4.8 + Math.log10((b - add) / (a + add));
        slip = 9.6 - answer;
        hint = "Die Pufferbase gehört in den Zähler.";
      } else {
        const exp = rng.int(1, 3),
          pk = rng.int(5, 7);
        prompt = transfer
          ? `Eine schwache Base (pKᵦ = ${pk}) liegt mit ${fmt(10 ** -exp, 3)} mol/L bei 25 °C vor. Schätze den pH.`
          : `Bestimme den pH von Salzsäure mit ${fmt(10 ** -exp, 3)} mol/L bei 25 °C.`;
        formula = transfer ? "pOH ≈ (pKᵦ − lg c₀) / 2" : "pH ≈ −lg c₀";
        step = transfer
          ? `pOH ≈ ${fmt((pk + exp) / 2)}. Ergänze auf 14.`
          : `Der negative Zehnerlogarithmus der Konzentrationszahl ergibt ${exp}.`;
        answer = transfer ? 14 - (pk + exp) / 2 : exp;
        slip = 14 - answer;
        hint = "Unterscheide pH und pOH.";
      }
      const field = withSlips(
        { ...numberField(unit ? "Ergebnis" : "pH", answer, unit, 3), tolerance: 0.00001 },
        [slip, hint],
      );
      return {
        prompt: prompt + " Runde bei Bedarf auf drei Nachkommastellen.",
        given: [],
        formulaHint: formula,
        fields: [field],
        steps: [formula, step, `<strong>${fmt(answer, 3)} ${unit}</strong>`],
      };
    },
  };
}

export function stage(
  lb: number,
  id: string,
  title: string,
  subtitle: string,
  iconSvg: string,
  accent: string,
  topics: Topic[],
): Stage {
  return {
    lb,
    id,
    stageNumber: lb,
    title,
    subtitle,
    iconSvg,
    icon: "⚗",
    accent,
    badgeTitle: title,
    lehrplanLabel: `C13 LB ${lb} · gA und eA`,
    lessons: topics.map((t, index) => {
      const parts = t.cases.map(([label, symbol, result, why], i) => ({
        label,
        badge: "Fall " + "ABC"[i],
        detail: result + " · " + why,
        svg: scene(t.id, i, symbol),
      })) as LessonDiagram["parts"];
      const exercises = [practice(t, false), practice(t, true)];
      if (["titration", "ph", "puffer", "faraday"].includes(t.id))
        exercises.push(calculation(t.id));
      const [a, b, c] = t.cases;
      return lesson(id, index + 1, {
        id: t.id,
        title: t.title,
        subtitle: t.cases.map((c) => c[0]).join(" · "),
        bindings: t.advanced ? { eA: lb } : { gA: lb, eA: lb },
        why: t.why,
        html: `<p>${esc(t.explanation)}</p><div class="example"><strong>Beispiel</strong><p>${esc(t.example)}</p></div><div class="merke">${esc(t.rule)}</div>`,
        rule: t.rule,
        terms: t.cases.map(([name, , result, why]) => [name, esc(result), why]),
        diagram: { title: t.question, ariaLabel: t.title + " · Drei Fälle vergleichen", parts },
        quiz: [a[0] + " · " + t.question, a[2], b[2], c[2], a[3]],
        lab: experiment(t),
        exercises,
      });
    }),
  };
}
