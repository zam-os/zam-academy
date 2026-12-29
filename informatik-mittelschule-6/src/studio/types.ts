import type { LabValues, ReadoutValues } from "../model/types";
import type { Picture } from "./scenes/picture";

/** What a piece of a short explanation stands for; each role has its own colour. */
export type Role =
  | "first"
  | "second"
  | "result"
  | "rule"
  | "warn"
  | "plain";

export interface Chip {
  role: Role;
  text: string;
  label?: string;
}

/** One short thought of the second step. */
export interface Piece {
  title: string;
  text: string;
  /** The look of the key picture beside the text. */
  look?: string;
  /** Or the model of the lesson with these values. */
  lab?: LabValues;
  chips?: Chip[][];
}

/** A place in the picture that can be tapped. */
export interface Target {
  id: string;
  x: number;
  y: number;
  r?: number;
  /** Half the width of a frame, `r` is half its height. */
  w?: number;
  /** Where it is and how it looks, for people who do not see the picture. */
  label: string;
}

export interface Spot extends Target {
  ask: string;
  answer: string;
}

/** How the learner sets the picture in motion in the first step. */
export type Explore =
  /** One button plays the picture beat by beat; the first caption opens. */
  | { kind: "beats"; calls: string[]; captions: string[] }
  /**
   * Trying an option shows what follows from it: look "1", "2", …
   * Options with a place can also be tapped in the picture.
   */
  | {
      kind: "choose";
      options: {
        text: string;
        say: string;
        at?: [x: number, y: number, r?: number, w?: number];
      }[];
    }
  | { kind: "finds"; spots: Spot[] }
  /** A slider with one look and one caption per stop. */
  | {
      kind: "slide";
      from: string;
      to: string;
      label: string;
      stops: string[];
      goal: number;
    }
  /** The model of the lesson, already in the first step. */
  | {
      kind: "lab";
      start: LabValues;
      /** Only these controls are shown. */
      only: string[];
      goal: (values: LabValues) => boolean;
    };

/** An order for the workshop. Its text and check are the lesson's lab goal. */
export interface Order {
  /** Said when the model does not fit yet. */
  hint: string;
  /** Said when it does: what the setting shows. */
  done: string;
}

export interface StudioLesson {
  id: string;
  picture: Picture;
  explore: Explore;
  /** The look of the picture once everything has been seen. */
  finalLook: string;
  /** What the companion says before the learner touches the picture. */
  hook: string;
  /** What the picture has shown once the learner has used it. */
  found: string;
  pieces: Piece[];
  /** One line below the model that follows the setting. */
  read: (values: LabValues, readouts: ReadoutValues) => string;
  /** In the order of the lab goals. */
  orders: [Order, Order, Order];
  /** Help for the quick check. */
  tip: string;
  /** What each wrong answer of the quick check mixes up. */
  slips: [string, string];
  /** What to configure and explain in the last step. */
  job: string;
  /** The beginning of a sentence that helps to start writing. */
  start: string;
  /** One possible text, for comparing. */
  sample: string;
  /** What a good text says; the learner ticks it off. */
  points: [string, string];
  /** The setting on the page of the folder until the learner has made its own. */
  plan: LabValues;
  /** The topic in a few words, for the list of lessons. */
  topic: string;
  /** The line under the drawing on the page of the folder. */
  note: string;
}

export const STEPS = [
  { id: "discover", label: "Entdecken" },
  { id: "understand", label: "Verstehen" },
  { id: "workshop", label: "Werkstatt" },
  { id: "practice", label: "Üben" },
  { id: "show", label: "Zeigen" },
] as const;

export type StepId = (typeof STEPS)[number]["id"];
