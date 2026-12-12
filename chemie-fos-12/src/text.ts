/**
 * Tief- und Hochstellungen in Lerntexten.
 *
 * Lerntexte tragen `<sub>` und `<sup>` als einzige Auszeichnung. `escRich`
 * maskiert alles andere und gibt genau diese beiden Tags frei, `escSvg` macht
 * daraus tspans, und `plainText` schreibt für Kontexte ohne Markup (Attribute,
 * `<option>`, `textContent`) die ASCII-Notation zurück.
 */

/** Die einzigen Tags, die Lerntexte tragen dürfen. */
const RICH_TAG = /<\/?(?:sub|sup)>/g;

/** Maskiert die Zeichen, die in HTML und SVG Text einleiten oder beenden. */
function mask(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** True, wenn jedes geöffnete Tag wieder geschlossen wird. */
function balanced(text: string): boolean {
  let depth = 0;
  for (const tag of text.match(RICH_TAG) ?? []) {
    depth += tag.startsWith("</") ? -1 : 1;
    if (depth < 0) return false;
  }
  return depth === 0;
}

/**
 * Maskiert Text für HTML und lässt `<sub>` und `<sup>` zu. Unbalancierte Tags
 * werden vollständig maskiert, damit kein halbes Tag im Dokument landet.
 */
export function escRich(text: string): string {
  if (!balanced(text)) return mask(text);
  let out = "";
  let last = 0;
  RICH_TAG.lastIndex = 0;
  let hit: RegExpExecArray | null;
  while ((hit = RICH_TAG.exec(text))) {
    out += mask(text.slice(last, hit.index)) + hit[0];
    last = hit.index + hit[0].length;
  }
  return out + mask(text.slice(last));
}

/**
 * Maskiert Text für SVG und gibt `<sub>` und `<sup>` als tspans aus. Die
 * Klassen `lab-sub` und `lab-sup` in styles.css setzen Größe und Grundlinie.
 */
export function escSvg(text: string): string {
  if (!balanced(text)) return mask(text);
  return mask(text)
    .replace(/&lt;sub&gt;/g, '<tspan class="lab-sub">')
    .replace(/&lt;\/sub&gt;/g, "</tspan>")
    .replace(/&lt;sup&gt;/g, '<tspan class="lab-sup">')
    .replace(/&lt;\/sup&gt;/g, "</tspan>");
}

/**
 * Reiner Text ohne Auszeichnung: `<sub>x</sub>` wird zu `_x`, `<sup>x</sup>`
 * zu `^x`, alle anderen Tags entfallen. Für Kontexte, die kein Markup
 * annehmen, bleibt die Aussage so lesbar wie vorher.
 */
export function plainText(html: string): string {
  return html
    .replace(/<sub>([^<]*)<\/sub>/g, "_$1")
    .replace(/<sup>([^<]*)<\/sup>/g, "^$1")
    .replace(/<\/?[a-zA-Z][^>]*>/g, "");
}

/**
 * Entfernt Formatierungs-Tags wie `<strong>` und lässt `<sub>` und `<sup>`
 * stehen. Für Texte, die als HTML mit `escRich` ausgegeben werden.
 */
export function stripFormatting(html: string): string {
  return html.replace(/<(?!\/?(?:sub|sup)>)\/?[a-zA-Z][^>]*>/g, "");
}

/** Maskierter reiner Text für Attribute und `<option>`. */
export function escPlain(html: string): string {
  return mask(plainText(html));
}
