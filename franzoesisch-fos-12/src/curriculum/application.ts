import type { Course, Lesson } from "../model/types";
import { UNITS } from "./lehrplan";
import { WORKSHOP_EXCERPTS } from "./f12-sort";

type Checkpoint = [question: string, answer: string, wrong: string, explanation: string];
type Task = [prompt: string, model: string, hints: [string, string], criteria: [string, string, string]];
type Phase = [label: string, example: string, explanation: string];

export interface Application {
  id: string;
  unit: string;
  tracks: Course[];
  covers: string[];
  title: string;
  intro: string;
  paragraphs: [string, string, string];
  rule: string;
  phases: [Phase, Phase, Phase];
  example: [text: string, analysis: string];
  check: [question: string, answer: string, wrong: [string, string], explanation: string];
  scenario: string;
  decisions: [Checkpoint, Checkpoint, Checkpoint];
  guided: Task;
  transfer: Task;
  listening?: { transcript: string; instruction: string };
}

function task([prompt, model, hints, criteria]: Task) {
  return { prompt, model, hints, criteria };
}

export function application(spec: Application): Lesson {
  const [question, answer, wrong, explanation] = spec.check;
  return {
    id: `frfos12-${spec.id}`,
    unit: spec.unit,
    lb: UNITS[spec.unit].lb,
    covers: spec.covers,
    tracks: spec.tracks,
    title: spec.title,
    intro: spec.intro,
    paragraphs: spec.paragraphs,
    takeaway: spec.rule,
    terms: spec.phases.map(([term, , text]) => ({ term, text })),
    visual: spec.phases.map(([label, example, note]) => ({ label, example, note })),
    examples: [{ title: "So kann es klingen", text: spec.example[0], analysis: spec.example[1] }],
    sourceIds: [],
    quiz: { question, answer, wrong, explanation },
    workshop: {
      kind: "classify",
      title: "Bausteine zuordnen",
      instruction: "Wähle zu jedem Ausschnitt seine Funktion. Prüfe danach deine Zuordnung.",
      categories: spec.phases.map(([label]) => label),
      entries: spec.phases.map(([label, , note], target) => ({
        text: WORKSHOP_EXCERPTS[spec.id][target], target, feedback: `${label}: ${note}`,
      })),
      conclusion: spec.rule,
    },
    casework: {
      title: "Ein neuer Fall",
      story: spec.scenario,
      steps: spec.decisions.map(([question, answer, alternative, explanation]) => ({
        question, options: [answer, alternative], answer: 0, explanation,
      })),
      verdict: spec.rule,
    },
    tasks: { 1: task(spec.guided), 2: task(spec.transfer) },
    listening: spec.listening,
  };
}
