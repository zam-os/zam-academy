import type { Exercise } from "../model/types";

/** Accept German/English decimals, grouping and an optional trailing unit. */
export function parseNumbers(raw: string): number[] {
  const value = raw
    .trim()
    .replaceAll("−", "-")
    .replace(/\s/g, "")
    .replace(/(?:Euro\/(?:Std\.?|Stück|t)|€\/(?:Std\.?|Stück|t)|Stück\/Std\.?|Mrd\.?(?:€|Euro)|Mio\.?(?:€|Euro)|T€|€|Euro|%|Prozentpunkte|Prozent|Jahre?|Stück|Maschinen|Personen|Punkte?|Std\.?|Tsd\.?|kWh|t)$/i, "");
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
 * error band. Fields with their own number of places say so in the task.
 */
export const numberMatches = (raw: string, expected: number, places = 2): boolean => {
  const tolerance = 0.5 * 10 ** -places + 1e-9;
  return parseNumbers(raw).some((n) => Math.abs(n - expected) < tolerance);
};

/** Two decimals unless the field names its own precision (HDI: three). */
export const placesOf = (field: { places?: number }): number => field.places ?? 2;
export function checkExercise(task: Exercise, values: string[]): boolean {
  return (
    values.length === task.fields.length &&
    task.fields.every((f, i) => numberMatches(values[i], f.answer, placesOf(f)))
  );
}
