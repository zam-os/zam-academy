/**
 * Number and term formatting the way a German maths lesson writes it:
 * decimal comma, a real minus sign (−), terms without "+ −", "1x" or "+ 0",
 * and no thousands point: four digits stay together (1000, 1024), from five
 * digits on a narrow space groups them (12 500). A point after "1" in
 * "√1.000" would read as a decimal.
 */
const formatters = new Map<number, Intl.NumberFormat>();

function formatter(maxDigits: number): Intl.NumberFormat {
  let cached = formatters.get(maxDigits);
  if (!cached) {
    cached = new Intl.NumberFormat("de-DE", {
      maximumFractionDigits: maxDigits,
      minimumFractionDigits: 0,
      useGrouping: false,
    });
    formatters.set(maxDigits, cached);
  }
  return cached;
}

export const MINUS = "−";

/** The narrow no-break space that groups the thousands of a number with five or more digits. */
export const THOUSANDS = " ";

/** `fmt(1234.5)` → "1234,5", `fmt(12500)` → "12 500"; up to `digits` decimals, trailing zeros dropped, "−" for negatives. */
export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "–";
  const rounded = Number(value.toFixed(digits));
  // Avoid "-0".
  const text = formatter(digits)
    .format(rounded === 0 ? 0 : rounded)
    .replace("-", MINUS);
  // Only the whole-number part is grouped, never the decimals (3,659091).
  return text.replace(
    /^(−?)(\d{5,})/,
    (_, sign: string, whole: string) =>
      sign + whole.replace(/\B(?=(\d{3})+$)/g, THOUSANDS),
  );
}

/** `fmtUnit(2.5, "cm")` → "2,5 cm". */
export function fmtUnit(value: number, unit: string, digits = 2): string {
  const text = fmt(value, digits);
  return unit ? `${text} ${unit}` : text;
}

/** A number in brackets when negative, for products: "3 · (−2)". */
export function paren(value: number, digits = 2): string {
  const text = fmt(value, digits);
  return value < 0 && text !== "0" ? `(${text})` : text;
}

/** Rounds to `n` significant digits, for readable generated values. */
export function roundSig(value: number, n = 3): number {
  if (value === 0 || !Number.isFinite(value)) return value;
  const magnitude = Math.floor(Math.log10(Math.abs(value)));
  const factor = 10 ** (n - 1 - magnitude);
  return Math.round(value * factor) / factor;
}

/** Rounds to `digits` decimals. */
export function round(value: number, digits = 2): number {
  return Number(value.toFixed(digits));
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

/** The fraction as written, without cancelling: `rawFrac(6, 8)` → "6/8". */
export function rawFrac(numerator: number, denominator: number): string {
  const sign = numerator * denominator < 0 ? MINUS : "";
  const n = Math.abs(Math.round(numerator));
  const d = Math.abs(Math.round(denominator));
  return d === 1 ? `${sign}${n}` : `${sign}${n}/${d}`;
}

/** A reduced fraction as text: `fracText(6, 20)` → "3/10", `fracText(4, 2)` → "2". */
export function fracText(numerator: number, denominator: number): string {
  const g = gcd(numerator, denominator);
  const sign = numerator * denominator < 0 ? MINUS : "";
  const n = Math.abs(numerator) / g;
  const d = Math.abs(denominator) / g;
  return d === 1 ? `${sign}${n}` : `${sign}${n}/${d}`;
}

/** A stacked fraction in HTML: numerator over denominator. */
export function frac(
  numerator: string | number,
  denominator: string | number,
): string {
  return `<span class="frac"><span>${numerator}</span><span>${denominator}</span></span>`;
}

/** A reduced stacked fraction of two integers. */
export function fracHtml(numerator: number, denominator: number): string {
  const g = gcd(numerator, denominator);
  const sign = numerator * denominator < 0 ? MINUS : "";
  const n = Math.abs(numerator) / g;
  const d = Math.abs(denominator) / g;
  return d === 1 ? `${sign}${n}` : `${sign}${frac(n, d)}`;
}

/** A square root with its bar over the radicand, in HTML. */
export function sqrtHtml(radicand: string | number): string {
  return `√<span class="radicand">${radicand}</span>`;
}

/**
 * One term of a sum: `term(-2, "x", false)` → " − 2x", `term(1, "x²", true)`
 * → "x²", `term(0, "x", false)` → "". `variable` empty gives a constant.
 */
export function term(
  coefficient: number,
  variable: string,
  first: boolean,
  digits = 2,
): string {
  const rounded = round(coefficient, digits);
  if (rounded === 0) return "";
  const abs = Math.abs(rounded);
  const number = variable && abs === 1 ? "" : fmt(abs, digits);
  const body = `${number}${variable}`;
  if (first) return rounded < 0 ? `${MINUS}${body}` : body;
  return rounded < 0 ? ` ${MINUS} ${body}` : ` + ${body}`;
}

/** A sum of terms; "0" when every coefficient is zero. */
export function sum(parts: Array<[number, string]>, digits = 2): string {
  let out = "";
  for (const [coefficient, variable] of parts) {
    out += term(coefficient, variable, out === "", digits);
  }
  return out || "0";
}

/** `linear(0.5, -2)` → "0,5x − 2". */
export function linear(m: number, t: number, digits = 2): string {
  return sum(
    [
      [m, "x"],
      [t, ""],
    ],
    digits,
  );
}

/** `quadratic(2, -4, -6)` → "2x² − 4x − 6". */
export function quadratic(a: number, b: number, c: number, digits = 2): string {
  return sum(
    [
      [a, "x²"],
      [b, "x"],
      [c, ""],
    ],
    digits,
  );
}

/**
 * The number written in front of a term: `coefficient(2.5)` → "2,5",
 * `coefficient(1)` → "", `coefficient(-1)` → "−". Every generator writes a
 * factor through this, so no task shows "1x" or "1 · (x − 3)²".
 */
export function coefficient(a: number, digits = 2): string {
  const rounded = round(a, digits);
  return rounded === 1 ? "" : rounded === -1 ? MINUS : fmt(rounded, digits);
}

/**
 * A product with a written dot: `times(2, "(x − 3)²")` → "2 · (x − 3)²",
 * `times(1, "(x − 3)²")` → "(x − 3)²", `times(-1, "(x − 3)²")` → "−(x − 3)²".
 */
export function times(a: number, expression: string, digits = 2): string {
  const factor = coefficient(a, digits);
  return factor === "" || factor === MINUS
    ? `${factor}${expression}`
    : `${factor} · ${expression}`;
}

/** `shifted(3)` → "(x − 3)", `shifted(-2)` → "(x + 2)", `shifted(0)` → "x". */
export function shifted(d: number, digits = 2): string {
  const rounded = round(d, digits);
  if (rounded === 0) return "x";
  return rounded > 0
    ? `(x ${MINUS} ${fmt(rounded, digits)})`
    : `(x + ${fmt(-rounded, digits)})`;
}

/** `shiftedSquare(3)` → "(x − 3)²", `shiftedSquare(0)` → "x²". */
export function shiftedSquare(d: number, digits = 2): string {
  const inner = shifted(d, digits);
  return inner === "x" ? "x²" : `${inner}²`;
}

/** `shiftedBare(3)` → "x − 3" without brackets, `shiftedBare(0)` → "x". */
export function shiftedBare(d: number, digits = 2): string {
  return shifted(d, digits).replace(/^\((.*)\)$/, "$1");
}

/** `vertexForm(2, 3, 1)` → "2(x − 3)² + 1". */
export function vertexForm(
  a: number,
  d: number,
  e: number,
  digits = 2,
): string {
  return `${coefficient(a, digits)}${shiftedSquare(d, digits)}${term(e, "", false, digits)}`;
}

/** `factorForm(1, 2, -5)` → "(x − 2)(x + 5)"; a double root gives a square. */
export function factorForm(
  a: number,
  x1: number,
  x2: number,
  digits = 2,
): string {
  const factor = coefficient(a, digits);
  let f1 = shifted(x1, digits);
  let f2 = shifted(x2, digits);
  if (round(x1, digits) === round(x2, digits)) {
    return `${factor}${f1 === "x" ? "x²" : `${f1}²`}`;
  }
  // A bare x goes first: "x(x − 5)", never "(x − 5)x".
  if (f2 === "x") [f1, f2] = [f2, f1];
  return `${factor}${f1}${f2}`;
}

/** A point as the German school writes it: "(3 | −2)". */
export function point(x: number, y: number, digits = 2): string {
  return `(${fmt(x, digits)} | ${fmt(y, digits)})`;
}

/** Escapes text for insertion into HTML. */
export function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
