/**
 * Gemeinsame Chemie von Chemie 12 an der Fachoberschule: Atommassen, molare
 * Massen, Naturkonstanten und Zeichen-Helfer, die Modelle und Aufgaben aller
 * Lernbereiche teilen. Was nur ein Lernbereich braucht, steht in
 * model-lb1.ts bis model-lb4.ts.
 */

/** Atommassen in u (gerundete Schulwerte des Tafelwerks). */
export const ATOMIC_MASSES: Record<string, number> = {
  H: 1.008, C: 12.01, N: 14.01, O: 16.0, Na: 22.99, Mg: 24.31, Al: 26.98,
  S: 32.06, Cl: 35.45, K: 39.1, Ca: 40.08, Fe: 55.85, Ni: 58.69, Cu: 63.55,
  Zn: 65.38, Br: 79.9, Ag: 107.87, Sn: 118.71, I: 126.9, Ba: 137.33, Pb: 207.2,
};

/** Molare Masse in g/mol aus Symbol und Anzahl: molarMass({ C: 2, H: 6, O: 1 }). */
export function molarMass(counts: Record<string, number>): number {
  let sum = 0;
  for (const [symbol, count] of Object.entries(counts)) {
    const mass = ATOMIC_MASSES[symbol];
    if (mass === undefined) throw new RangeError(`Unbekanntes Element ${symbol}`);
    sum += mass * count;
  }
  return sum;
}

/** Ionenprodukt des Wassers bei 25 °C: c(H₃O⁺) · c(OH⁻) = 10⁻¹⁴ mol²/L². */
export const KW = 1e-14;

/** Faraday-Konstante in C/mol. */
export const FARADAY = 96485;

/** Gaskonstante in J/(mol·K). */
export const R_GAS = 8.314;

const SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
const SUPERSCRIPTS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];

/** Ziffern tiefgestellt: sub(2) → "₂". */
export function sub(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => SUBSCRIPTS[Number(digit)]);
}

/** Ziffern hochgestellt: sup(2) → "²". */
export function sup(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => SUPERSCRIPTS[Number(digit)]);
}

/** Zehnerpotenz mit hochgestelltem Exponenten: pow10(-14) → "10⁻¹⁴". */
export function pow10(exponent: number): string {
  const text = String(exponent).replace("-", "⁻");
  return `10${text.replace(/\d/g, (digit) => SUPERSCRIPTS[Number(digit)])}`;
}

export * from "./model-lb1";
export * from "./model-lb2";
export * from "./model-lb3";
export * from "./model-lb4";
