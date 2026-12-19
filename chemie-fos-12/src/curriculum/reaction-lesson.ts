import { reactionScene, type ReactionScene } from "../lab/reaction-view";
import { arrow, rect, text, wrapToWidth } from "../lab/svg";
import type { LabDefinition, Lesson, LessonDiagram, Stage, Track } from "../model/types";
import { cases, cc, lehrplanLabel, lesson, type ChoiceCase } from "./helpers";

type Question = [prompt: string, answer: string, wrong: [string, string], reason: string, hint: string];
type Comparison = [name: string, left: string, change: string, right: string, question: Question];

interface ReactionLesson {
  id: string;
  title: string;
  why: string;
  explanation: string[];
  example: string;
  rule: string;
  terms: Array<[name: string, formula: string, description: string]>;
  scenes: [Comparison, Comparison, Comparison];
  check: Question;
  transfer: [Question, Question, ...Question[]];
  lab?: LabDefinition;
  draw?: (example: number) => string;
  practice?: Lesson["exercises"][number];
  /** Further generators after the two standard ones, e.g. a second calculation. */
  extra?: Lesson["exercises"];
  bindings?: Partial<Record<Track, number>>;
  /** A drawn three-part diagram instead of the three text scenes. */
  diagram?: LessonDiagram;
  /** HTML between the explanation and the example, e.g. a structure drawing. */
  figure?: string;
}

/**
 * Eine Kachel des Schaubilds: 142 breit, 32 hoch, der Text mittig und bei
 * Bedarf zweizeilig. Im Schaubild gilt für `lab-text-small` eine kleinere
 * Schrift (10 px statt 12,5 px); gemessen wird mit der Laborschrift, deshalb
 * bricht der Text schon bei der 1,25-fachen Breite um.
 */
function tileBox(content: string, y: number): string {
  const lines = wrapToWidth(content, 132 * 1.25, "lab-text-small");
  const start = y + 20 - ((lines.length - 1) * 12) / 2;
  return (
    rect(4, y, 142, 32, "lab-box", 'rx="7"') +
    lines.map((line, i) => text(75, start + i * 12, line, "lab-text-small", "middle")).join("")
  );
}

export function reactionLesson(stage: Stage, input: ReactionLesson): Lesson {
  const [first, second, third] = input.scenes;
  const scene = ([, left, change, right]: Comparison): ReactionScene => ({ left, change, right });
  const diagram: LessonDiagram = input.diagram ?? {
    title: "Drei Beispiele im Vergleich",
    ariaLabel: input.scenes.map(([name, left, change, right]) => `${name}. ${left}. ${change}. ${right}.`).join(" "),
    parts: input.scenes.map(([name, left, change, right]) => ({
      label: name,
      badge: change,
      detail: `${left} → ${right}`,
      svg:
        tileBox(left, 2) +
        arrow(75, 36, 75, 46, "lab-side-a") +
        tileBox(right, 48),
    })) as LessonDiagram["parts"],
  };
  const makeCase = (question: Question): ChoiceCase => cc(...question);
  const guidedCase = ([name, left, , , [prompt, answer, wrong, reason, hint]]: Comparison): ChoiceCase =>
    cc(`${name} (${left}). ${prompt}`, answer, wrong, reason, hint);
  const [prompt, correct, wrong, reason] = input.check;
  const lab: LabDefinition = input.lab ?? {
    kind: input.id,
    title: input.title,
    intro: "Wähle einen Fall. Untersuche das Schaubild, entscheide und prüfe deine Erklärung.",
    params: [
      { type: "choice", key: "example", label: "Fall", value: 0, options: input.scenes.map(([label], value) => ({ label, value })) },
      { type: "state", key: "observed", value: 0, resetOnChange: true },
    ],
    readouts: [],
    goals: [],
  };
  if (!input.lab) {
    // Separate controls keep the possible explanations readable and preserve each case's choice.
    input.scenes.forEach(([, , , , question], index) => {
      lab.params.push({
        type: "choice",
        key: `answer-${index}`,
        label: question[0],
        value: 0,
        options: ["Erklärung wählen", question[2][0], question[1], question[2][1]].map((label, value) => ({
          label,
          value: value === 0 ? 0 : 1 + ((value - 1 + index) % 3),
        })).sort((a, b) => a.value - b.value),
        showIf: (values) => values.example === index,
      });
    });
    const correctChoice = (index: number) => 1 + ((1 + index) % 3);
    lab.actions = [{ id: "observe", label: "Erklärung prüfen", apply: (values) => ({ ...values, observed: 1 }) }];
    lab.readouts = [{
      key: "feedback",
      label: "Auswertung",
      emphasis: true,
      compute: (values) => {
        const picked = values[`answer-${values.example}`];
        if (!picked) return "Wähle zuerst eine Erklärung.";
        if (!values.observed) return "Prüfe deine Erklärung.";
        const question = input.scenes[values.example][4];
        return picked === correctChoice(values.example) ? question[3] : question[4];
      },
    }];
    lab.goals = input.scenes.map(([name], index) => ({
      id: `case-${index}`,
      text: `${name} erklären`,
      check: (values) => values.example === index && values.observed === 1 && values[`answer-${index}`] === correctChoice(index),
    }));
    lab.view = {
      render: ({ example }) => input.draw?.(example) ?? reactionScene(input.title, scene(input.scenes[example]), input.scenes[example][0]),
    };
  }
  const bindings = input.bindings ?? stage.bindings;
  const entry = lesson(stage.id, stage.lessons.length + 1, {
    id: input.id,
    title: input.title,
    subtitle: input.terms.map(([name]) => name).join(" · "),
    why: input.why,
    html: input.explanation.map((paragraph) => `<p>${paragraph}</p>`).join("") +
      (input.figure ?? "") +
      `<div class="example"><strong>Beispiel</strong><p>${input.example}</p></div><div class="merke">${input.rule}</div>`,
    rule: input.rule,
    terms: input.terms,
    diagram,
    quiz: [prompt, correct, ...wrong, reason],
    bindings,
    lab,
    exercises: [
      cases(`${input.id}-modell`, [guidedCase(first), guidedCase(second)], input.transfer.map(makeCase)),
      input.practice ?? cases(`${input.id}-anwenden`, [guidedCase(third), makeCase(input.check)], input.transfer.map(makeCase).reverse()),
      ...(input.extra ?? []),
    ],
  });
  stage.lessons.push(entry);
  return entry;
}

export function reactionStage(
  id: string,
  stageNumber: number,
  title: string,
  subtitle: string,
  accent: string,
  icon: string,
  bindings: Partial<Record<Track, number>>,
  badgeTitle = title,
): Stage {
  return {
    id, stageNumber, title, subtitle, icon, accent, lehrplanLabel: lehrplanLabel(bindings), bindings,
    badgeTitle,
    iconSvg: `<svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true"><text x="16" y="23" text-anchor="middle" fill="currentColor" font-size="21">${icon}</text></svg>`,
    lessons: [],
  };
}

export function q(
  prompt: string, answer: string, wrong1: string, wrong2: string, reason: string, hint: string,
): Question {
  return [prompt, answer, [wrong1, wrong2], reason, hint];
}
