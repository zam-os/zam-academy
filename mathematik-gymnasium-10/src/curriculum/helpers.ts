import type { ChoiceField, NumberField } from "../model/types";

type SlipHint = { value: number; hint: string };

/** A field whose input expects a single number; duplicate slip values keep the first hint, and slips the checker would accept are dropped. */
export function numberField(
  label: string,
  answer: number,
  unit = "",
  digits = 2,
  extra: Partial<NumberField> = {},
): NumberField {
  // A "slip" that the checker would accept as the answer is no slip: drop it.
  const accepted = Math.max(
    0.51 * 10 ** -digits,
    (extra.tolerance ?? 0.01) * Math.abs(answer),
    extra.absTolerance ?? 0,
  );
  const slips = extra.slips?.filter(
    (slip: SlipHint, index: number, all: SlipHint[]) =>
      Math.abs(slip.value - answer) > accepted &&
      all.findIndex((other) => Math.abs(other.value - slip.value) < 1e-9) ===
        index,
  );
  return {
    kind: "number",
    label,
    answer,
    unit,
    digits,
    ...extra,
    ...(slips ? { slips } : {}),
  };
}

export type NumericalSlip = [value: number, hint: string];

/** Exact answers accept their displayed rounding and recognise these common mistakes. */
export function exactNumber(
  label: string,
  answer: number,
  unit = "",
  digits = 2,
  ...slips: NumericalSlip[]
): NumberField {
  return numberField(label, answer, unit, digits, {
    tolerance: 0,
    slips: slips.map(([value, hint]) => ({ value, hint })),
  });
}

/** Option labels keep their feedback when the options are shuffled. */
export function choiceField(
  label: string,
  options: string[],
  correctIndex: number,
  wrongHints?: Record<string, string>,
): ChoiceField {
  return { kind: "choice", label, options, correctIndex, wrongHints };
}
