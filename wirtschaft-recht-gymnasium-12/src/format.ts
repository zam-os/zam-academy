const nf = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 });

/**
 * German number with decimal comma; Intl writes negatives with an ASCII hyphen, so use the real minus sign.
 * Adding 0 turns −0 into 0, which Intl would otherwise print as "−0".
 */
export const fmt = (value: number): string => nf.format(value + 0).replace("-", "\u2212");

const euroFormat = new Intl.NumberFormat("de-DE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
/** An amount with two decimals and the real minus sign, for example "1.234,50". */
export const euro = (value: number): string => euroFormat.format(value + 0).replace("-", "\u2212");

/** Commercial rounding: an exact half cent rounds away from zero. */
export function money(value: number): number {
  if (!Number.isFinite(value)) throw new Error("Geldbeträge müssen endliche Zahlen sein.");
  const [mantissa, exponent = "0"] = String(Math.abs(value)).split("e");
  const [integer, fraction = ""] = mantissa.split(".");
  const units = BigInt(integer + fraction);
  const places = fraction.length - Number(exponent) - 2;
  const scale = 10n ** BigInt(Math.abs(places));
  const cents = places > 0 ? (2n * units + scale) / (2n * scale) : units * scale;
  return cents === 0n ? 0 : (Math.sign(value) * Number(cents)) / 100;
}

export const esc = (text: string): string =>
  text.replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
  );

/** Escapes first, then allows **bold** only, so lesson text stays inert HTML. */
export const rich = (text: string): string => esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

export function shuffle<T>(items: readonly T[], key: string): T[] {
  let seed = 2166136261;
  for (const char of key) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619) >>> 0;
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
