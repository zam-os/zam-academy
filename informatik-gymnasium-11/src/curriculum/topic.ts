import type { LabDefinition } from "../model/types";
import { cases, explain, type ChoiceCase } from "./helpers";
import type { Topic } from "./index";

export function topic(input: {
  id: string;
  title: string;
  subtitle: string;
  why: string;
  paragraphs: string[];
  example: string;
  rule: string;
  terms: [string, string, string][];
  quiz: Topic["quiz"];
  lab: LabDefinition;
  guided: [ChoiceCase, ChoiceCase];
  transfer: [ChoiceCase, ChoiceCase];
  variants: { guided: [ChoiceCase, ChoiceCase]; transfer: [ChoiceCase, ChoiceCase] };
  ntgOnly?: boolean;
}): Topic {
  return {
    ...input,
    id: `inf11-${input.id}`,
    html: explain(input.paragraphs, input.example, input.rule),
    exercises: [
      cases("predict", [input.guided[0], input.variants.guided[0]], [input.transfer[0], input.variants.transfer[0]]),
      cases("explain", [input.guided[1], input.variants.guided[1]], [input.transfer[1], input.variants.transfer[1]]),
    ],
  };
}
