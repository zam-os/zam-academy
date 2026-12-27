import type { Check, WrittenTask } from "../model/types";

export const check = (
  question: string,
  answer: string,
  wrong: [string, string],
  whyWrong: [string, string],
  explanation: string,
): Check => ({ question, answer, wrong, whyWrong, explanation });

export const writing = (
  prompt: string,
  hints: [string, string],
  model: string,
  criteria: [string, string, string],
): WrittenTask => ({ prompt, hints, model, criteria });
