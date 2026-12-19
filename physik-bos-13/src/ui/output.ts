import { fmt } from "../exercises/format";
import { esc, rich } from "../workshop";

export { esc };

/** A table of values with a caption; numbers are formatted the German way. */
export const table = (
  heads: string[],
  rows: (string | number)[][],
  caption: string,
): string =>
  `<div class="table-scroll"><table><caption>${esc(caption)}</caption><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c, i) => `<${i === 0 ? 'th scope="row"' : "td"}>${esc(typeof c === "number" ? fmt(c, 3) : c)}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`).join("")}</tbody></table></div>`;
/** Single values as tiles: the name of the quantity above, its value below. */
export const kv = (rows: (string | number)[][], caption: string): string =>
  `<div class="readouts"><p class="readout-caption">${esc(caption)}</p><dl>${rows.map(([label, value]) => `<div><dt>${rich(String(label))}</dt><dd>${rich(typeof value === "number" ? fmt(value, 3) : value)}</dd></div>`).join("")}</dl></div>`;
/** What the model assumes and what it leaves out. */
export const note = (text: string): string =>
  `<p class="small model-note">${esc(text)}</p>`;
