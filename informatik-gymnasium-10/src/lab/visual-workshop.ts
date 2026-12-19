import type { LabDefinition, LabValues } from "../model/types";
import { arrow, line, open, rect, text } from "./svg";

interface Box {
  title: string;
  lines: string[];
}

interface Outcome {
  label: string;
  feedback: string;
  result?: Box;
}

export interface WorkshopStep {
  name: string;
  question: string;
  boxes: [Box, Box];
  link: string;
  outcomes: [Outcome, Outcome, Outcome];
  correct: number;
  associationEnds?: [string | null, string | null];
}

export function box(title: string, ...lines: string[]): Box {
  return { title, lines };
}

export function outcome(
  label: string,
  feedback: string,
  result?: Box,
): Outcome {
  return { label, feedback, result };
}

function drawBox(
  x: number,
  y: number,
  width: number,
  item: Box,
  tone: string,
): string {
  return (
    rect(x, y, width, 42 + item.lines.length * 22, tone, 'rx="12"') +
    text(x + 13, y + 25, item.title, "lab-text") +
    item.lines
      .map((line, index) =>
        text(x + 13, y + 48 + index * 22, line, "lab-text-small"),
      )
      .join("")
  );
}

/** Each study case keeps its own answer when the learner switches the diagram. */
export function visualWorkshop(
  kind: string,
  title: string,
  intro: string,
  steps: [WorkshopStep, WorkshopStep, WorkshopStep],
): LabDefinition {
  const keys = ["case1", "case2", "case3"];
  const active = (values: LabValues) => steps[values.focus];
  const selection = (values: LabValues) =>
    active(values).outcomes[values[keys[values.focus]] - 1];
  const witnesses = { focus: 0 };
  steps.forEach((step, index) =>
    Object.assign(witnesses, { [keys[index]]: step.correct + 1 }),
  );

  return {
    kind,
    title,
    intro,
    params: [
      {
        type: "choice",
        key: "focus",
        label: "Ansicht",
        value: 0,
        options: steps.map((step, index) => ({
          value: index,
          label: step.name,
        })),
      },
      ...steps.map((step, index) => ({
        type: "choice" as const,
        key: keys[index],
        label: step.question,
        value: 0,
        showIf: (values: LabValues) => values.focus === index,
        options: [
          { value: 0, label: "Auswählen …" },
          ...step.outcomes.map((item, choice) => ({
            value: choice + 1,
            label: item.label,
          })),
        ],
      })),
    ],
    readouts: [
      {
        key: "feedback",
        label: "Beobachtung",
        emphasis: true,
        compute: (values) =>
          selection(values)?.feedback ??
          "Wähle eine Einstellung und vergleiche die Ansicht davor und danach.",
      },
    ],
    goals: steps.map((step, index) => ({
      id: keys[index],
      text: step.name,
      check: (values) => values[keys[index]] === step.correct + 1,
    })),
    witnesses: Object.fromEntries(keys.map((key) => [key, witnesses])),
    view: {
      render(values) {
        const step = active(values);
        const selected = selection(values);
        const result = selected?.result;
        const ends = step.associationEnds?.map(
          (end) => end ?? selected?.label ?? "?",
        );
        return (
          open(
            `${step.boxes[0].title} → ${step.boxes[1].title}: ${step.link}. ${ends ? `Kardinalitäten ${ends.join(" und ")}. ` : ""}${selected?.feedback ?? step.question}`,
          ) +
          text(18, 30, step.name, "lab-text") +
          drawBox(18, 58, 210, step.boxes[0], "lab-fill-a") +
          drawBox(292, 58, 210, step.boxes[1], "lab-fill-c") +
          (ends
            ? line(228, 93, 292, 93, "lab-axis") +
              text(232, 85, ends[0], "lab-text-small") +
              text(288, 85, ends[1], "lab-text-small", "end")
            : arrow(234, 93, 286, 93, "lab-axis")) +
          text(260, 187, step.link, "lab-text-muted", "middle") +
          (result
            ? drawBox(
                18,
                207,
                484,
                result,
                values[keys[values.focus]] === step.correct + 1
                  ? "lab-fill-ok"
                  : "lab-fill-b",
              )
            : selected
              ? ""
              : text(18, 238, step.question, "lab-text-small")) +
          "</svg>"
        );
      },
    },
  };
}

export function step(
  name: string,
  question: string,
  left: Box,
  right: Box,
  link: string,
  outcomes: [Outcome, Outcome, Outcome],
  correct: number,
  associationEnds?: WorkshopStep["associationEnds"],
): WorkshopStep {
  return {
    name,
    question,
    boxes: [left, right],
    link,
    outcomes,
    correct,
    associationEnds,
  };
}
