import type { Exercise } from "../model/types";

/** Accept German/English decimals, grouping and an optional trailing unit. */
export function parseNumbers(raw: string): number[] {
  const value = raw
    .trim()
    .replaceAll("−", "-")
    .replace(/\s/g, "")
    .replace(/(?:€\/Std\.?|Euro\/Std\.?|€|Euro|EUR|USD|\$|%|Jahre?|Tage?|Stück|Einheiten|Punkte?|mal|Mrd\.?Euro|Mio\.?Euro|Mrd\.?|Mio\.?|Index)$/i, "");
  if (!/^[+-]?\d[\d.,]*$/.test(value)) return [];
  const candidates: string[] = [];
  if (value.includes(",") && value.includes(".")) {
    if (value.lastIndexOf(",") > value.lastIndexOf(".")) {
      if (!/^[+-]?\d{1,3}(\.\d{3})+,\d+$/.test(value)) return [];
      candidates.push(value.replaceAll(".", "").replace(",", "."));
    } else {
      if (!/^[+-]?\d{1,3}(,\d{3})+\.\d+$/.test(value)) return [];
      candidates.push(value.replaceAll(",", ""));
    }
  } else if (value.includes(",")) {
    if (!/^[+-]?\d+,\d+$/.test(value)) return [];
    candidates.push(value.replace(",", "."));
  } else {
    if (/^[+-]?\d+(\.\d+)?$/.test(value)) candidates.push(value);
    if (/^[+-]?\d{1,3}(\.\d{3})+$/.test(value)) candidates.push(value.replaceAll(".", ""));
  }
  return [...new Set(candidates.map(Number).filter(Number.isFinite))];
}
/**
 * Financial fields accept the correctly rounded hundredth, never a percentage
 * error band. Coefficients (Gini, Wechselkurs) are checked at three decimals.
 */
export const numberMatches = (raw: string, expected: number, places = 2): boolean => {
  const tolerance = 0.5 * 10 ** -places + 1e-9;
  return parseNumbers(raw).some((n) => Math.abs(n - expected) < tolerance);
};

export function checkExercise(task: Exercise, values: string[]): boolean {
  return (
    values.length === task.fields.length &&
    task.fields.every((f, i) => numberMatches(values[i], f.answer, placesOf(f)))
  );
}
/** Elastizitäten, Gini-Koeffizient und Wechselkurse werden auf drei Dezimalstellen geprüft. */
export const placesOf = (field: { unit: string }): number =>
  field.unit === "Koeffizient" || field.unit === "USD/Euro" || field.unit === "" ? 3 : 2;
