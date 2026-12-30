// Content shape of one lesson in the five-step Objekt-Werkstatt studio.
import type { LabValues, ReadoutValues } from "../model/types";
import type { Picture } from "./scenes/picture";

export type StepId = "discover" | "understand" | "workshop" | "practice" | "show";

export const STEPS: ReadonlyArray<{ id: StepId; label: string }> = [
  { id: "discover", label: "Entdecken" },
  { id: "understand", label: "Verstehen" },
  { id: "workshop", label: "Werkstatt" },
  { id: "practice", label: "Üben" },
  { id: "show", label: "Zeigen" },
];

export type ChipRole = "first" | "second" | "result" | "rule" | "warn";

export interface Chip {
  role: ChipRole;
  text: string;
  label?: string;
}

export interface Piece {
  title: string;
  text: string;
  look: string;
  chips: Chip[][];
}

export interface Spot {
  id: string;
  x: number;
  y: number;
  r?: number;
  w?: number;
  label: string;
  ask: string;
  answer: string;
}

export type Explore =
  | {
      kind: "beats";
      calls: string[];
      lines: string[];
    }
  | {
      kind: "choose";
      options: Array<{ text: string; say: string }>;
      spots?: Array<{
        x: number;
        y: number;
        r?: number;
        w?: number;
        label: string;
      }>;
    }
  | {
      kind: "slide";
      from: string;
      to: string;
      label: string;
      stops: string[];
      goal: number;
    }
  | {
      kind: "finds";
      spots: Spot[];
    };

export interface Order {
  hint: string;
  done: string;
}

export interface StudioLesson {
  id: string;
  picture: Picture;
  explore: Explore;
  finalLook: string;
  hook: string;
  found: string;
  pieces: [Piece, Piece, Piece];
  read: (values: LabValues, readouts: ReadoutValues) => string;
  orders: [Order, Order, Order];
  tip: string;
  slips: [string, string];
  job: string;
  start: string;
  sample: string;
  points: [string, string];
  plan: LabValues;
  topic: string;
  note: string;
}
