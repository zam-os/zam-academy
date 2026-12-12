import { cc, cases, explain, type LessonInput } from "./helpers";
import type { LabDefinition } from "../model/types";

export type Topic = Omit<LessonInput, "lehrplan">;

type Exercise = [
  prompt: string,
  answer: string,
  wrong1: [answer: string, feedback: string],
  wrong2: [answer: string, feedback: string],
  explanation: string,
  hint: string,
];

type Pair = [situation: string, outcome: string, explanation: string];
interface Comparison {
  question: string;
  hint: string;
  pairs: [Pair, Pair, Pair, Pair];
}

// The two guided variants predict an outcome. The transfer variants work backwards
// from two other outcomes, so the learner has to identify the matching situation.
function comparisonTask({ question, hint, pairs }: Comparison, index: number) {
  const [situation, outcome, why] = pairs[index];
  const reverse = index >= 2;
  const others = pairs
    .filter((_, i) => i !== index)
    .slice(0, 2)
    .map(([given, result, explanation]): [string, string] =>
      reverse ? [given, explanation] : [result, `Dieses Ergebnis passt zu „${given}“. ${explanation}`],
    );
  return cc(
    reverse
      ? `${question} Wähle den Fall, zu dem „${outcome}“ passt.`
      : `${question} Untersuche den Fall „${situation}“.`,
    reverse ? situation : outcome,
    others,
    why,
    hint,
  );
}

export function topic(input: {
  comparison: Comparison;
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
    html: explain(input.paragraphs, input.example, input.rule),
    rule: input.rule,
    terms: input.terms.map(([name, definition]) => [name, definition, ""]),
    quiz: input.quiz,
    lab,
    exercises: ["trace", "justify"].map((id, i) =>
      cases(
        id,
        [guided[i], comparisonTask(input.comparison, i)],
        [transfer[i], comparisonTask(input.comparison, i + 2)],
      ),
    ),
  };
}
