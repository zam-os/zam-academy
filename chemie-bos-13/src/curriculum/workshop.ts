import { substitution } from "../lab/substitution";
import { network, balance, activity, glucose } from "../lab/explore";
import { counting } from "../exercises/counting";
import { lesson, choiceField } from "./helpers";
import type { ExerciseGenerator, LabDefinition, LessonDiagram, Stage } from "../model/types";
import { scene } from "../lab/scenes";
import { esc } from "../exercises/format";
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
  abuOnly?: boolean;
  cases: [Case, Case, Case];
}

function experiment(topic: Topic): LabDefinition {
  const { id, cases, question } = topic;
  if (id === "glucose") return glucose();
  if (id === "lenkung") return substitution();
  if (id === "versuch") return activity();
  if (id === "bilanz") return balance();
  if (id === "netze") return network();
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
      text: "Prüfe deine Vorhersage für „" + setting + "“.",
      check: (v) => v.checked === 1 && v.case === i && v.guess === i,
    })),
    view: {
      render: (v) => {
        const [setting, symbol, , reason] = cases[v.case];
        return `<figure><svg class="lab-svg" viewBox="0 0 150 84" role="img" aria-label="${esc(setting + " · " + symbol)}">${scene(id, v.case, symbol)}</svg><figcaption aria-live="polite">${esc(!v.checked ? setting : v.guess === v.case ? reason : topic.rule)}</figcaption></figure>`;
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
      // In the transfer exercise the learner must defend the decision.
      const columns: (2 | 3)[] = !reasoning ? [2] : level === 1 ? [3] : [2, 3];
      const instruction = !reasoning
        ? ""
        : level === 1
          ? " Wähle die passende Begründung."
          : " Wähle das Ergebnis und begründe deine Entscheidung.";
      return {
        prompt: esc(context + (level === 1 ? " · " : " ") + t.question + instruction),
        given: [],
        formulaHint: esc(t.rule),
        fields: columns.map((column) => ({
          hint: t.rule,
          ...choiceField(
            rng,
            column === 3 ? "Begründung" : "Ergebnis",
            row[column],
            t.cases.filter((r) => r !== row).map((r) => r[column]),
          ),
        })),
        steps: [esc(t.rule), esc(row[3]), "<strong>" + esc(row[2]) + "</strong>"],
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
    badgeTitle: title,
    lehrplanLabel: (track) => `C13 LB ${lb} · ${track === "alle" ? "T und ABU" : track}`,
    lessons: topics.map((t, index) => {
      const parts = t.cases.map(([label, symbol, result, why], i) => ({
        label,
        badge: "Fall " + "ABC"[i],
        detail: result + " · " + why,
        svg: scene(t.id, i, symbol),
      })) as LessonDiagram["parts"];
      const exercises = [practice(t, false), practice(t, true)];
      if (["ester", "seife", "peptid", "pla"].includes(t.id)) exercises.push(counting(t.id));
      const [a, b, c] = t.cases;
      return lesson(id, index + 1, {
        id: t.id,
        title: t.title,
        subtitle: t.cases.map((c) => c[0]).join(" · "),
        bindings: t.abuOnly ? { ABU: lb } : { T: lb, ABU: lb },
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
