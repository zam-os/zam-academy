import { shuffle } from "../format";
import type { Lesson, WrittenTask } from "../model/types";
import { TRACKS } from "../model/types";

type Prompt = [prompt: string, model: string];
type Route = [category: string, entry: string, feedback: string];

interface LessonInput {
  title: string;
  places: Lesson["places"];
  hook: string;
  explanation: string[];
  example: string;
  terms: Array<[term: string, definition: string]>;
  advanced?: { title: string; paragraphs: string[]; terms: Array<[term: string, definition: string]> };
  takeaway: string;
  diagram: [title: string, ...steps: string[]];
  check: [question: string, answer: string, wrong1: string, wrong2: string, why: string];
  sort: [Route, Route, Route];
  case: [story: string, question: string, answer: string, wrong1: string, wrong2: string, why: string];
  guided: Prompt;
  transfer: Prompt;
  cues: [string, string, string];
  sources?: string[];
  law?: Lesson["law"];
  lab?: Lesson["lab"];
  practice?: Lesson["practice"];
  layout?: "comparison";
}

/** The two assignments share the lesson's assessment criteria but use different cases. */
export function defineLesson(id: string, input: LessonInput): Lesson {
  const [question, answer, wrong1, wrong2, explanation] = input.check;
  const [story, caseQuestion, verdict, caseWrong1, caseWrong2, reason] = input.case;
  const [diagramTitle, ...steps] = input.diagram;
  const criteria = input.cues;
  const categories = shuffle(
    input.sort.map(([category]) => category),
    `${id}:categories`,
  );
  const entries = shuffle(input.sort, `${id}:entries`).map(([category, text, feedback]) => ({
    text,
    feedback,
    target: categories.indexOf(category),
  }));
  const toTask = ([prompt, model]: Prompt): WrittenTask => ({
    prompt,
    model,
    hints: [criteria[0], criteria[1]],
    criteria,
  });
  return {
    id,
    title: input.title,
    places: input.places,
    intro: input.hook,
    paragraphs: [...input.explanation, `Beispiel: ${input.example}`],
    terms: input.terms.map(([term, text]) => ({ term, text })),
    advanced: input.advanced && {
      ...input.advanced,
      terms: input.advanced.terms.map(([term, text]) => ({ term, text })),
    },
    takeaway: input.takeaway,
    visual: { title: diagramTitle, steps, layout: input.layout },
    sourceIds: [
      ...TRACKS.filter((track) => input.places[track]).map((track) => track.toLowerCase()),
      ...(input.sources ?? []),
    ],
    law: input.law,
    quiz: { question, answer, wrong: [wrong1, wrong2], explanation },
    workshop: {
      kind: "classify",
      title: "Begriffe und Fälle zuordnen",
      instruction: "Wähle für jeden Fall den passenden Begriff.",
      categories,
      entries,
      conclusion: input.takeaway,
    },
    casework: {
      title: "Entscheide im Fall",
      story,
      steps: [
        {
          question: caseQuestion,
          options: [verdict, caseWrong1, caseWrong2],
          answer: 0,
          explanation: reason,
        },
      ],
      verdict: reason,
    },
    tasks: { 1: toTask(input.guided), 2: toTask(input.transfer) },
    practice: input.practice,
    lab: input.lab,
  };
}

/** Both plans number the economics units alike. */
export const shared = (unit: string): Lesson["places"] => ({ gA: unit, eA: unit });
/** The general system of breaches of duty: unit 1.1 in both plans. */
export const system = (): Lesson["places"] => ({ gA: "1.1", eA: "1.1" });
/** Sale of goods: gA 1.1, eA 1.2. */
export const kauf = (): Lesson["places"] => ({ gA: "1.1", eA: "1.2" });
/** Criminal law: gA 1.2, eA 1.3. */
export const straf = (): Lesson["places"] => ({ gA: "1.2", eA: "1.3" });
export const advanced = (unit: string): Lesson["places"] => ({ eA: unit });
