// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

const NBSP = "\u00a0";

/** A number and its unit stay on one line, and so do the parts of 3 · 4. */
export const units = (text: string): string =>
  text
    .replace(
      /(\d|[¼½¾]) (%|°C|MB|GB|KB|cm|mm|m|km|min|h|s|d|ct|€|Uhr|Grad|J\.|Z\.)(?![\wäöüß])/g,
      `$1${NBSP}$2`,
    )
    .replace(/ ([·:]) (?=[\d(a-z])/g, `${NBSP}$1${NBSP}`);

const bold = (text: string): string =>
  text.replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');

export const rich = (text: string): string => bold(esc(units(text)));

/** The words of a generated task, which bring their own markup. */
export const taskHtml = (html: string): string => units(html);

/** Where long German informatics words may break on a phone: at the joint. */
const JOINTS = [
  "Informations|austausch",
  "Informations|qualität",
  "Informations|gehalt",
  "Vertrauens|würdigkeit",
  "Medien|wirkung",
  "Such|strategien",
  "Such|operatoren",
  "Urheber|recht",
  "Lizenz|modelle",
  "Quellen|angabe",
  "Personen|bezogene",
  "Daten|sparsamkeit",
  "Daten|sicherung",
  "Daten|verlust",
  "Speicher|medium",
  "Speicher|medien",
  "Sicherungs|abstand",
  "Schad|software",
  "Viren|schutz",
  "Sicherheits|updates",
  "Sicherheits|lücken",
  "Passwort|länge",
  "Zeichen|vorrat",
  "Zeichen|arten",
  "Strukto|gramm",
  "Grund|strukturen",
  "Wieder|holung",
  "Endlos|schleife",
  "Entwicklungs|umgebung",
  "Entwicklungs|umgebungen",
  "Optimier|ungs|werkstatt",
  "Vergleichs|zeichen",
  "Bedingungs|scanner",
  "Gegen|prüfung",
  "Namens|nennung",
  "Weiter|gabe",
  "Ein|willigung",
  "Bildschirm|sperre",
  "Be|rechtigungen",
  "Zusammen|stöße",
  "Durch|läufe",
  "Reihen|folge",
  "Blick|richtung",
  "Schachtel|ung",
  "Rand|fälle",
  "Test|fälle",
  "Einzel|schritt",
].map((joint) => joint.split("|"));

/** A title or label for a narrow place, with soft hyphens at the joints. */
export const narrow = (text: string): string =>
  JOINTS.reduce((html, parts) => {
    const whole = parts.join("");
    const split = parts.join("&shy;");
    return html.replaceAll(whole, split);
  }, rich(text));

/** The same text without marks, as it can be read on the page. */
export const plain = (text: string): string => units(text).replace(/\*/g, "");

/** Praise with the reason; some reasons already open with "Richtig:". */
export const praise = (explain: string): string =>
  explain.startsWith("Richtig: ") ? explain : `Richtig! ${explain}`;
