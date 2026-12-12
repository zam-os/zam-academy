import { cc, cases, explain, type LessonInput } from "./helpers";
import type { LabDefinition } from "../model/types";

export type Topic = Omit<LessonInput, "lehrplan">;

type Exercise = [
  prompt: string,
  answer: string,
  wrong1: string,
  wrong2: string,
  explanation: string,
  hint: string,
];

export function topic(input: {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  example: string;
  rule: string;
  terms: [string, string][];
  quiz: Topic["quiz"];
  guided: [Exercise, Exercise];
  transfer: [Exercise, Exercise];
  lab: LabDefinition;
}): Topic {
  const convert = ([prompt, answer, wrong1, wrong2, explanation, hint]: Exercise) =>
    cc(prompt, answer, [wrong1, wrong2], explanation, hint);
  const guided = input.guided.map(convert);
  const transfer = input.transfer.map(convert);
  const lab = input.lab;
  return {
    id: `inf13-${input.id}`,
    title: input.title,
    subtitle: input.subtitle,
    why: input.subtitle,
    html: explain(input.paragraphs, input.example, input.rule),
    rule: input.rule,
    terms: input.terms.map(([name, definition]) => [name, definition, ""]),
    quiz: input.quiz,
    lab,
    exercises: [
      cases("trace", [guided[0]], [transfer[0]]),
      cases("justify", [guided[1]], [transfer[1]]),
    ],
  };
}
