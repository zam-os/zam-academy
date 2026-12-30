// Short learner texts. A term between asterisks carries the thought; it is
// set in bold, so the eye finds it quickly.
import { esc } from "../practice";

const NBSP = "\u00a0";

/** A number and its unit stay on one line, and so do the parts of 3 · 4. */
export const units = (text: string): string =>
  text
    .replace(
      /(\d|[¼½¾]) (%|°C|pt|px|mm|cm|m|km|KB|MB|GB|min|h|s|d|×|W\.|Std\.)(?![\wäöüß])/g,
      `$1${NBSP}$2`,
    )
    .replace(/ ([·:]) (?=[\d(a-z])/g, `${NBSP}$1${NBSP}`);

const bold = (text: string): string =>
  text.replace(/\*([^*]+)\*/g, '<b class="term">$1</b>');

const breakPaths = (text: string): string =>
  text.replace(/([\\/])(?=[A-Za-zÄÖÜäöüß0-9_])/g, "$1<wbr>");

export const rich = (text: string): string =>
  bold(breakPaths(esc(units(text))));

/** The words of a generated task, which bring their own markup. */
export const taskHtml = (html: string): string =>
  units(html).replace(/(<[^>]+>)|([^<]+)/g, (_, tag, chunk) =>
    tag ? tag : breakPaths(chunk),
  );

/** Where long German informatics words may break on a phone: at the joint. */
const JOINTS = [
  "Informations|darstellung",
  "Darstellungs|formen",
  "Darstellungs|form",
  "Punkt|notation",
  "Attribut|wert",
  "Attribut|werte",
  "Attribut|namen",
  "Objekt|karte",
  "Objekt|diagramm",
  "Klassen|karte",
  "Klassen|diagramm",
  "Klassen|diagramme",
  "Klassen|namen",
  "Enthält|beziehung",
  "Enthält-Bezieh|ung",
  "Vektor|grafik|dokumente",
  "Vektor|grafik|dokument",
  "Vektor|grafik|software",
  "Vektor|grafik",
  "Pixel|grafik",
  "Pixel|raster",
  "Treppen|effekte",
  "Treppen|effekt",
  "Ver|größerung",
  "Ebenen|reihen|folge",
  "Text|dokumente",
  "Text|dokument",
  "Text|verarbeitungs|software",
  "Text|verarbeitung",
  "Layout|objekte",
  "Zeilen|abstand",
  "Schrift|größe",
  "Schrift|farbe",
  "Schrift|schnitt",
  "Seiten|ränder",
  "Aus|richtung",
  "Multi|media|dokumente",
  "Multi|media|dokument",
  "Multi|media|präsentation",
  "Präsentations|programme",
  "Präsentations|folie",
  "Präsen|tationen",
  "Präsen|tation",
  "Bearbeitungs|modus",
  "Vorführ|modus",
  "Qualitäts|kriterien",
  "Animations|schritt",
  "Urheber|recht",
  "Quellen|angaben",
  "Quellen|angabe",
  "Namens|nennung",
  "Hier|archische",
  "Struk|turen",
  "Baum|diagramme",
  "Baum|diagramm",
  "Baum|strukturen",
  "Ver|zweigungs|tiefe",
  "Datei|system",
  "Datei|manager",
  "Datei|pfade",
  "Datei|pfad",
  "Datei|zugriff",
  "Datei|name",
  "Datei|namen",
  "Ordner|struktur",
  "Unter|ordner",
  "Eltern|ordner",
  "Netz|lauf|werk",
  "Netz|lauf|werken",
  "Trenn|zeichen",
  "Standard|software",
  "GRAFIK|DOKUMENT",
  "TEXT|DOKUMENT",
  "MULTI|MEDIA|DOKUMENT",
].map((joint) => joint.split("|"));

/** A title or label for a narrow place, with soft hyphens at the joints. */
export const narrow = (text: string): string =>
  JOINTS.reduce((html, parts) => {
    const whole = parts.join("");
    const split = parts.join("&shy;");
    return html.replaceAll(whole, split);
  }, rich(text));

/** Strip markup and hyphenation hints for aria labels or plain text. */
export const plain = (text: string): string =>
  units(
    text
      .replaceAll("*", "")
      .replaceAll("&shy;", "")
      .replaceAll("\u00ad", ""),
  )
    .replace(/[ \t\r\n]+/g, " ")
    .trim();

export const praise = (text: string): string => `Richtig! ${text}`;
