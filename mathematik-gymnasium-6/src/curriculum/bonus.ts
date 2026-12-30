import type { ExerciseTask } from "../model/types";
import { fmt, round } from "../exercises/format";
import { choiceField, numberField } from "./helpers";
import type { Rng } from "../exercises/rng";
type Story = (n: number, m: number) => ExerciseTask;

const money = (value: number) =>
  value.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Generated from exact measures. Every unknown has its own numeric entry. */
function problem(
  prompt: string,
  feedbackHint: string,
  label: string,
  unit: string,
  answer: number,
  reason: string,
): ExerciseTask {
  return {
    prompt,
    given: [],
    feedbackHint,
    fields: [{ kind: "number", label, unit, answer: round(answer, 4), digits: 4 }],
    steps: [
      reason,
      `<strong>${label} = ${unit === "€" ? money(answer) : fmt(answer, 4)}${unit ? " " + unit : ""}</strong>`,
    ],
  };
}

const problems: Record<string, Story[]> = {
  "share-anteile": [
    (n, m) =>
      problem(
        `Auf dem Markt sind 16 Stände. ${fmt(n, 4)} verkaufen Obst, ${fmt(m, 4)} weitere Brot. Welcher Anteil bleibt für andere Waren? Gib ihn als Dezimalzahl an.`,
        "Ziehe beide Gruppen ab. Teile den Rest durch die Gesamtzahl.",
        "Anteil",
        "",
        (16 - n - m) / 16,
        `16 − ${fmt(n, 4)} − ${fmt(m, 4)} = ${fmt(16 - n - m, 4)}. Davon ist der Anteil ${fmt(16 - n - m, 4)} : 16.`,
      ),
    (n) =>
      problem(
        `Von ${fmt(n * 8, 4)} Plätzen sind 3/8 für Busse reserviert. Die Hälfte der übrigen Plätze ist frei. Wie viele Plätze sind frei?`,
        "Berechne zuerst den Rest. Nur davon ist die Hälfte frei.",
        "Frei",
        "Plätze",
        (5 * n) / 2,
        `Nach der Reservierung bleiben ${fmt(n * 8, 4)} − ${fmt(n * 3, 4)} = ${fmt(5 * n, 4)} Plätze. Teile durch zwei.`,
      ),
  ],
  "share-ganzes": [
    (n) =>
      problem(
        `Nach einem Einkauf sind noch ${fmt(n * 3, 4)} € übrig. Du hast 2/5 deines Geldes ausgegeben. Wie viel hattest du vorher?`,
        "Der Rest ist der nicht ausgegebene Anteil.",
        "Vorher",
        "€",
        5 * n,
        `Drei Fünftel sind ${fmt(3 * n, 4)} €. Ein Fünftel sind ${fmt(n, 4)} €. Nimm das Fünffache.`,
      ),
    (n, m) =>
      problem(
        `Ein Weg ist zu 3/4 fertig. Für die letzten ${fmt(n, 4)} m brauchst du ${fmt(m, 4)} Bretter pro Meter. Wie viele Bretter braucht der ganze Weg bei gleicher Bauweise?`,
        "Vom fehlenden Viertel kommst du zur ganzen Länge.",
        "Gesamtbedarf",
        "Bretter",
        4 * n * m,
        `Der Weg misst 4 · ${fmt(n, 4)} m = ${fmt(n * 4, 4)} m. Nimm je Meter ${fmt(m, 4)} Bretter.`,
      ),
  ],
  "share-erweitern": [
    (n, m) =>
      problem(
        `In einer Kiste sind ${fmt(n * 2, 4)} rote und ${fmt(n * 3, 4)} blaue Kugeln. Wie viele rote stecken bei gleichem Anteil in ${fmt(m * 5, 4)} Kugeln?`,
        "Kürze den Anteil der roten Kugeln und erweitere auf die neue Anzahl.",
        "Rot",
        "Kugeln",
        m * 2,
        `${fmt(n * 2, 4)}/${fmt(n * 5, 4)} = 2/5. Der neue Nenner ist ${fmt(m * 5, 4)}. Der Faktor ist ${fmt(m, 4)}.`,
      ),
    (n, m) =>
      problem(
        `Für einen Saftmix kommen ${fmt(n * 2, 4)} Teile Saft auf ${fmt(n * 3, 4)} Teile Wasser. Die Mischung soll ${fmt(m * 10, 4)} l ergeben. Wie viel Wasser brauchst du?`,
        "Der Nenner umfasst Saft und Wasser zusammen.",
        "Wasser",
        "l",
        6 * m,
        `Kürze ${fmt(3 * n, 4)}/${fmt(5 * n, 4)} zu 3/5. Ein Fünftel sind ${fmt(m * 2, 4)} l, du brauchst drei Fünftel.`,
      ),
  ],
  "compare-groesse": [
    (n) =>
      problem(
        `Rot schafft 2/3 eines ${12 * n} m langen Kurses, Blau 3/4. Wie viele Meter liegt Blau vorn?`,
        "Schreibe beide Anteile in Zwölfteln.",
        "Vorsprung",
        "m",
        n,
        `9/12 sind ein Zwölftel mehr als 8/12. Teile ${12 * n} durch zwölf.`,
      ),
    (_n, m) =>
      problem(
        `Von zwei gleich langen Bändern bleiben 5/6 und 3/4 übrig. Der Unterschied beträgt ${m} cm. Wie lang war jedes Band?`,
        "Vergleiche die Brüche mit demselben Nenner.",
        "Bandlänge",
        "cm",
        m * 12,
        `10/12 und 9/12 unterscheiden sich um ein Zwölftel. Zwölf solche Stücke bilden das Band.`,
      ),
  ],
  "percent-schreibweise": [
    (n, m) =>
      problem(
        `Von ${fmt(n * 10, 4)} Stellplätzen sind ${fmt(n * m, 4)} belegt. Weitere ${fmt(n, 4)} werden gebucht. Wie viel Prozent sind jetzt frei?`,
        "Bestimme den freien Bruchteil und erweitere ihn auf Hundertstel.",
        "Frei",
        "%",
        (9 - m) * 10,
        `${fmt(10 * n, 4)} − ${fmt(n * m, 4)} − ${fmt(n, 4)} = ${fmt(n * (9 - m), 4)}. Teile durch ${fmt(10 * n, 4)} und rechne in Prozent um.`,
      ),
    (n, m) =>
      problem(
        `Von ${fmt(n * 8, 4)} Gästen steigen ${fmt(n * m, 4)} aus der Fähre. Wie viel Prozent fahren weiter?`,
        "Schreibe den Rest als Bruch der Gästezahl und teile.",
        "Fahren weiter",
        "%",
        (8 - m) * 12.5,
        `Es bleiben ${fmt(8 * n - n * m, 4)} Gäste. Ihr Anteil ist ${fmt(8 - m, 4)}/8. Multipliziere den Dezimalbruch mit 100.`,
      ),
  ],
  "ray-rational": [
    (n, m) =>
      problem(
        `Auf der Skala liegen A bei −${fmt(n / 2, 4)} und B bei ${fmt(m, 4)}. Welche Zahl liegt genau auf halbem Weg?`,
        "Halbiere den Abstand und gehe von links so weit nach rechts.",
        "Mitte",
        "",
        (m - n / 2) / 2,
        `Von A bis B sind es ${fmt(n / 2 + m, 4)} Einheiten. Gehe von A um ${fmt((n / 2 + m) / 2, 4)} nach rechts.`,
      ),
    (n, m) =>
      problem(
        `Eine Zahlengerade reicht von −${fmt(n, 4)} bis ${fmt(m, 4)}. Jede Einheit hat vier gleiche Abschnitte. Wie viele Striche brauchst du mit beiden Enden?`,
        "Die Anzahl der Striche übersteigt die der Zwischenräume um eins.",
        "Markierungen",
        "Striche",
        (n + m) * 4 + 1,
        `${fmt(n + m, 4)} Einheiten ergeben ${fmt((n + m) * 4, 4)} Zwischenräume. Zähle den Anfangsstrich dazu.`,
      ),
  ],
  "digits-stellen": [
    (n, m) =>
      problem(
        `Das Messgerät zeigt ${fmt(n, 4)} Einer und ${fmt(m, 4)} Tausendstel. Dazu kommen ${fmt(n, 4)} Hundertstel. Welche Zahl zeigt es jetzt?`,
        n === 10
          ? "Bündle zehn Hundertstel zu einem Zehntel. Behalte die Tausendstel bei."
          : "Schreibe die Hundertstel vor die Tausendstel. Die Zehntelstelle bleibt 0.",
        "Anzeige",
        "",
        n + m / 1000 + n / 100,
        `${fmt(m, 4)} Tausendstel und ${fmt(n, 4)} Hundertstel ergeben ${fmt(10 * n + m, 4)} Tausendstel. Ergänze die Einer.`,
      ),
    (n, m) =>
      problem(
        `Ein Seil misst ${fmt(n + m / 100, 4)} m. Bis zum Ziel fehlen ${fmt(n, 4)} mm. Wie lang muss das Seil in Metern sein?`,
        "Ein Millimeter ist ein Tausendstel Meter.",
        "Länge",
        "m",
        n + m / 100 + n / 1000,
        `Schreibe ${fmt(n, 4)} mm als ${fmt(n / 1000, 4)} m und addiere stellenweise.`,
      ),
  ],
  "round-dezimal": [
    (n, m) =>
      problem(
        `Eine Kabine fasst ${fmt(n, 4)} Personen. Für ${fmt(n * m + 1, 4)} Personen bestellt ihr genügend Fahrten. Wie viele Plätze bleiben insgesamt leer, wenn ihr so wenige Fahrten wie möglich macht?`,
        "Betrachte nur die letzte Fahrt.",
        "Leer",
        "Pl\u00e4tze",
        n - 1,
        `Nach ${fmt(m, 4)} vollen Fahrten fährt noch eine Person mit. Ziehe sie von der Platzzahl ab.`,
      ),
    (n, m) =>
      problem(
        `${fmt(n * m + 0.7, 4)} m Band reichen für mehrere Stücke von je ${fmt(m, 4)} m. Wie viel Band fehlt bis zum nächsten vollständigen Stück?`,
        "Teile ab, was ganz passt. Ergänze den Rest.",
        "Fehlende Länge",
        "m",
        m - 0.7,
        `Nach ${fmt(n, 4)} Stücken bleiben 0,7 m. Ergänze auf ${fmt(m, 4)} m.`,
      ),
  ],
  "share-vorstellung": [
    (n, m) =>
      problem(
        `${fmt(n, 4)} Brote teilst du gleichmäßig unter ${fmt(n * 2, 4)} Kindern. ${fmt(m, 4)} Kinder legen ihren ganzen Anteil zusammen. Wie viele Brote sind das als Dezimalzahl?`,
        "Bestimme den Anteil pro Kind und vervielfache ihn.",
        "Zusammen",
        "Brote",
        m / 2,
        `Jedes Kind hat ein halbes Brot. Zusammen sind es ${fmt(m, 4)} · 0,5 Brote.`,
      ),
    (n, m) =>
      problem(
        `Für ${fmt(n + 7, 4)} Kinder soll es je ein halbes Brot geben. Wie viele ganze Brote brauchst du zusätzlich, wenn schon ${fmt(m, 4)} Brote da sind?`,
        "Auch für das letzte halbe Brot brauchst du einen ganzen Laib.",
        "Einkauf",
        "Brote",
        n / 2 + 4 - m,
        `Für alle brauchst du ${fmt(n / 2 + 4, 4)} ganze Brote. Ziehe deinen Vorrat ab.`,
      ),
  ],
  "share-endlich": [
    (n, m) => {
      const d = n === 10 ? 12 : n;
      const finite = d === 4 || d === 8;
      const factor = 3 * m;
      return {
        prompt: `Kürze ${factor}/${factor * d} vollständig. Welcher Nenner bleibt? Entscheide daran, ob die Dezimalzahl endet.`,
        given: [],
        fields: [
          numberField("Nenner", d, "", 0),
          choiceField("Dezimalzahl", ["endlich", "periodisch"], finite ? 0 : 1),
        ],
        feedbackHint:
          "Teile beide Zahlen durch ihren größten gemeinsamen Teiler. Prüfe dann die Primfaktoren des Nenners.",
        steps: [
          `Nach dem Kürzen durch ${factor} bleibt 1/${d}.`,
          `<strong>${finite ? "Nur der Primfaktor 2 bleibt. Die Dezimalzahl endet." : "Der Faktor 3 bleibt. Die Dezimalzahl ist periodisch."}</strong>`,
        ],
      };
    },
    (n) =>
      problem(
        `Du rechnest mit 0,33 statt genau einem Drittel. Um wie viele Meter ist das Ergebnis bei ${fmt(n * 3, 4)} km zu klein?`,
        "Vergleiche den exakten Teil mit dem Produkt aus Länge und 0,33.",
        "Unterschied",
        "m",
        n * 10,
        `Genau sind es ${fmt(n, 4)} km. Der Näherungswert ist ${fmt(n * 0.99, 4)} km. Multipliziere die Differenz mit tausend.`,
      ),
  ],
  "tenth-umwandeln": [
    (n, m) =>
      problem(
        `Eine Anzeige zeigt 0,${n === 10 ? 5 : n}${n === 10 ? 5 : n}${n === 10 ? 5 : n}… mit immer derselben Ziffer. Wie viele Meter sind dieser Anteil von ${9 * m} m?`,
        "Schreibe die reine Periode als Neuntel.",
        "Strecke",
        "m",
        (n === 10 ? 5 : n) * m,
        `Ein Neuntel der Strecke sind ${m} m. Nimm davon so viele, wie die wiederholte Ziffer sagt.`,
      ),
    (n) =>
      problem(
        `Du rechnest mit 0,67 statt mit zwei Dritteln von ${3 * n} l. Wie viele Milliliter hast du zu viel eingeplant?`,
        "Vergleiche zuerst die beiden Mengen in Litern.",
        "Überschuss",
        "ml",
        10 * n,
        `Bei drei Litern ergeben sich 2,01 l statt 2 l. Der Unterschied von zehn Millilitern entsteht ${n}-mal.`,
      ),
  ],
  "sum-gleichnamig": [
    (n, m) =>
      problem(
        `Auf einem Blech fehlen ${m}/16 der Pizza. Dann gehen ${n}/16 an Gäste. Wie viele Sechzehntel bleiben auf dem Blech?`,
        "Beginne mit allen sechzehn Stücken.",
        "Rest",
        "Sechzehntel",
        16 - n - m,
        `Beide Anteile fehlen jetzt. Rechne 16 − ${m} − ${n}.`,
      ),
    (n, m) =>
      problem(
        `Eine Flasche enthält ${n}/16 l. Du gießt etwas nach und entnimmst danach ${m}/16 l. Jetzt sind es 11/16 l. Wie viele Sechzehntel eines Liters hast du nachgegossen?`,
        "Gehe von der letzten Menge rückwärts.",
        "Zugabe",
        "Sechzehntel",
        11 + m - n,
        `Vor der Entnahme waren es ${11 + m} Sechzehntel. Ziehe die Anfangsmenge ab.`,
      ),
  ],
  "compare-ungleich": [
    (n, m) =>
      problem(
        `Zwei Kanister enthalten ${fmt(n, 4)} 1/2 l und ${fmt(m, 4)} 1/4 l. Wie viel fehlt zusammen bis ${fmt(n + m + m, 4)} l?`,
        "Bringe beide Bruchteile auf Viertel. Ziehe die Summe vom Ziel ab.",
        "Fehlmenge",
        "l",
        m - 0.75,
        `Die Summe ist ${fmt(n + m, 4)} 3/4 l. Ziehe sie von ${fmt(n + m + m, 4)} l ab.`,
      ),
    (n, m) =>
      problem(
        `Ein Tank enthält ${fmt(n, 4)} l. Du entnimmst 1/2 l und danach ${fmt(m, 4)}/8 l. Wie viele Liter bleiben? Gib eine Dezimalzahl an.`,
        "Rechne in Achteln und ziehe beide Mengen ab.",
        "Rest",
        "l",
        n - 0.5 - m / 8,
        `Eine Hälfte ergibt vier Achtel. Ziehe ${fmt(4 + m, 4)} Achtel von ${fmt(8 * n, 4)} Achteln ab und teile durch acht.`,
      ),
  ],
  "mixed-gemischt": [
    (n, m) =>
      problem(
        `Ein Kanister enthält ${fmt(n, 4)} 3/4 l Saft. Beim Fest gehen ${fmt(m, 4)} Viertelliterbecher weg. Wie viele weitere Viertelliterbecher kannst du füllen?`,
        "Zähle zunächst alle Viertel, auch die in den ganzen Litern.",
        "Becher",
        "Becher",
        4 * n + 3 - m,
        `${fmt(n, 4)} · 4 + 3 = ${fmt(4 * n + 3, 4)} Viertel. Ziehe ${fmt(m, 4)} ab.`,
      ),
    (n, m) =>
      problem(
        `Die Fähre braucht ${fmt(4 * n + 3, 4)} Viertelstunden. Eine Pause von ${fmt(m, 4)} Viertelstunden kommt dazu. Wie lange dauert alles in Minuten?`,
        "Jede Viertelstunde dauert fünfzehn Minuten.",
        "Dauer",
        "min",
        (4 * n + 3 + m) * 15,
        `${fmt(4 * n + 3, 4)} + ${fmt(m, 4)} = ${fmt(4 * n + 3 + m, 4)} Viertelstunden. Multipliziere mit 15.`,
      ),
  ],
  "tenth2-dezimal": [
    (n, m) =>
      problem(
        `Du bezahlst ${money(n + 0.7)} €, ${money(m + 0.85)} € und 1,95 € mit 20,00 €. Wie viel bekommst du zurück?`,
        "Stelle alle Beträge mit zwei Nachkommastellen untereinander.",
        "Rest",
        "€",
        16.5 - n - m,
        `Zusammen kosten die Waren ${money(n + m + 3.5)} €. Ziehe die Summe von 20,00 € ab.`,
      ),
    (n, m) =>
      problem(
        `Eine Latte misst ${fmt(n + 0.25, 4)} m. Nach zwei Schnitten bleiben ${fmt(m / 10, 4)} m übrig. Das erste Stück misst 1,45 m. Wie lang ist das zweite? Die Schnittbreite zählt nicht.`,
        "Ziehe Rest und erstes Stück von der ganzen Länge ab.",
        "Zweites Stück",
        "m",
        n - 1.2 - m / 10,
        `Beide Stücke messen zusammen ${fmt(n + 0.25 - m / 10, 4)} m. Davon geht das erste noch ab.`,
      ),
  ],
  "tenth2-vorteile": [
    (n, m) =>
      problem(
        `Drei Pakete wiegen ${n},25 kg, ${m},4 kg und 3/4 kg. Wie viel fehlt zusammen bis 20 kg?`,
        "Bündle die Viertel zuerst.",
        "Fehlende Masse",
        "kg",
        18.6 - n - m,
        `Die Viertel ergeben ein Kilo. Ziehe ${fmt(n + m + 1.4)} kg von zwanzig Kilogramm ab.`,
      ),
    (n, m) =>
      problem(
        `Dein Konto ist um ${n},80 € im Minus. Du zahlst ${m},50 € und ${n},30 € ein. Wie viele Euro hast du jetzt?`,
        "Schreibe den Start als negative Zahl. Fasse zuerst die Beträge mit ähnlichen Einern zusammen.",
        "Guthaben",
        "€",
        m,
        `Die zweite Einzahlung lässt noch 50 Cent bis 0 offen. Ziehe sie von ${m},50 € ab.`,
      ),
  ],
  "tenth2-terme": [
    (n, m) =>
      problem(
        `Von ${2 * n} € ziehst du ${m},25 € und 0,75 € ab. Du rechnest versehentlich den letzten Betrag dazu. Um wie viel ist das Ergebnis zu hoch, wenn dir das an ${n} Tagen passiert?`,
        "Vergleiche plus und minus denselben Betrag.",
        "Fehler",
        "€",
        1.5 * n,
        `Jeden Tag beträgt die Abweichung zweimal 75 Cent. Multipliziere mit ${n}.`,
      ),
    (n, m) =>
      problem(
        `Nora rechnet ${m} · (${n} − (${m} − 0,5)). Tariq rechnet ${m} · (${n} − ${m} − 0,5). Um wie viel ist Noras Ergebnis größer?`,
        "Löse zuerst die innere Klammer bei Nora auf. Welches Vorzeichen hat die 0,5 dann?",
        "Unterschied",
        "",
        m,
        `Noras Klammer ergibt ${n} − ${m} + 0,5 = ${fmt(n - m + 0.5)}. Tariqs Klammer ergibt ${fmt(n - m - 0.5)}. Der Unterschied von 1 wird mit ${m} multipliziert.`,
      ),
  ],
  "compare-mal": [
    (n) =>
      problem(
        `Ein Beet hat ${fmt(n * 12, 4)} Felder. 3/4 sind bepflanzt. Davon tragen 2/3 Kräuter. Wie viele bepflanzte Felder tragen keine Kräuter?`,
        "Gesucht ist der übrige Teil der bepflanzten Fläche.",
        "Ohne Kräuter",
        "Felder",
        3 * n,
        `${fmt(9 * n, 4)} Felder sind bepflanzt. Ein Drittel davon trägt keine Kräuter.`,
      ),
    (n) =>
      problem(
        `Du läufst 2/3 einer Strecke von ${fmt(n * 6, 4)} km. Von diesem Abschnitt führt 1/4 am Wasser entlang. Wie weit läufst du abseits des Wassers?`,
        "Vom gelaufenen Teil bleiben drei Viertel abseits des Wassers.",
        "Abseits",
        "km",
        3 * n,
        `Du läufst ${fmt(n * 4, 4)} km. Davon liegt ${fmt(n, 4)} km am Wasser. Bilde die Differenz.`,
      ),
  ],
  "compare-div": [
    (n) =>
      problem(
        `Von ${fmt(n, 4)} Litern Saft verschenkst du ein Viertel. Wie viele Flaschen zu 3/8 Liter füllt der Rest?`,
        "Berechne zuerst drei Viertel der Menge.",
        "Volle Flaschen",
        "",
        2 * n,
        `Teile ${fmt(n * 0.75, 4)} l durch 3/8 l. Multipliziere dazu mit 8/3.`,
      ),
    (n) =>
      problem(
        `Aus einem Brett schneidest du ohne Verlust ${fmt(n, 4)} Teile zu je 3/4 m. Wie viele Teile zu 1/2 m hättest du stattdessen bekommen?`,
        "Bestimme die ursprüngliche Länge und teile durch die neue Stücklänge.",
        "Anzahl",
        "",
        1.5 * n,
        `Das Brett misst ${fmt(0.75 * n, 4)} m. Jeder Meter ergibt zwei halbe Meter.`,
      ),
  ],
  "tenth2-dezimal-mal": [
    (n, m) =>
      problem(
        `Ein Meter Stoff kostet ${fmt(n + 0.35, 4)} €. Du kaufst ${fmt(m + 0.5, 4)} m und zahlst mit 100 €. Wie viel bekommst du zurück? Runde den Preis auf Cent.`,
        "Multipliziere zuerst. Runde den Kaufpreis vor dem Abziehen.",
        "Zurück",
        "€",
        100 - Math.round(((100 * n + 35) * (2 * m + 1)) / 2) / 100,
        `Der Stoff kostet gerundet ${money(Math.round(((100 * n + 35) * (2 * m + 1)) / 2) / 100)} €. Ziehe das von 100 € ab.`,
      ),
    (n, m) =>
      problem(
        `Du füllst ${fmt(n + 0.5, 4)} l Saft in Flaschen zu 0,25 l. Davon verschenkst du ${fmt(m, 4)} volle Flaschen. Wie viele bleiben?`,
        "Teile den Vorrat durch den Inhalt je Flasche.",
        "Übrig",
        "Flaschen",
        4 * n + 2 - m,
        `Je Liter erhältst du vier Flaschen, insgesamt ${fmt(4 * n + 2, 4)}. Ziehe ${fmt(m, 4)} ab.`,
      ),
  ],
  "power-potenz": [
    (_n, m) =>
      problem(
        `Viermal halbiert ergibt ein Streifen ${m} cm lange Abschnitte. Wie lang war er vor dem Falten?`,
        "Mache jede Halbierung durch Verdoppeln rückgängig.",
        "Länge",
        "cm",
        16 * m,
        `Vier Halbierungen erzeugen zwei hoch vier, also sechzehn gleiche Teile.`,
      ),
    (n, m) =>
      problem(
        `Ein Sensor misst ${n} · 10 hoch −3 km. Wie viele Meter fehlen noch bis ${n + m} m?`,
        "Ein Tausendstel Kilometer ist ein Meter.",
        "Abstand",
        "m",
        m,
        `${n} Tausendstel Kilometer sind ${n} m. Ziehe das vom Ziel ab.`,
      ),
  ],
  "tenth2-mal-vorteil": [
    (n, m) =>
      problem(
        `Ein Päckchen enthält ${n} Rollen zu je 0,25 m. Vier Päckchen kommen an. ${fmt(m / 2)} m sind beschädigt. Wie viele Meter sind brauchbar?`,
        "Bündle die vier Viertelmeter.",
        "Nutzlänge",
        "m",
        n - m / 2,
        `Vier gleich große Päckchen ergeben ${n} m. Ziehe die beschädigte Länge ab.`,
      ),
    (n, m) =>
      problem(
        `Ihr kauft ${n} Schachteln zu je ${m} Tütchen mit je 25 Perlen. Wie viele volle Gruppen zu je hundert Perlen könnt ihr bilden?`,
        "Vier Tütchen bilden einen Hunderter. Zähle nur volle Gruppen.",
        "Volle Gruppen",
        "",
        Math.floor((n * m) / 4),
        `Du hast ${n * m} Tütchen. Zähle, wie viele Vierergruppen du daraus bilden kannst.`,
      ),
  ],
  "tenth2-struktur": [
    (n, m) =>
      problem(
        `Die Grundgebühr beträgt ${fmt(n, 4)},50 €. Für ${fmt(m, 4)} Pakete zahlst du je 0,75 € extra. Du bekommst 1,20 € Rabatt auf den Gesamtpreis. Wie viel zahlst du?`,
        "Die Gebühr fällt nur einmal an. Rechne zuerst den Paketpreis aus.",
        "Preis",
        "€",
        n + 0.5 + m * 0.75 - 1.2,
        `${fmt(m, 4)} · 0,75 € ergibt ${fmt(m * 0.75, 4)} €. Addiere die Gebühr und ziehe den Rabatt ab.`,
      ),
    (n, m) =>
      problem(
        `Zwei Stoffbahnen sind ${fmt(n, 4)},35 m und ${fmt(m, 4)},20 m lang. Beide sind 0,25 m breit. Welche Fläche haben sie zusammen? Runde auf Hundertstel.`,
        "Klammere die Summe der Längen. Runde erst das Produkt.",
        "Fläche",
        "m²",
        Math.round((100 * (n + m) + 55) / 4) / 100,
        `Gesamtlänge ${fmt(n + m + 0.55, 4)} m. Multipliziere mit 0,25 m und prüfe die dritte Nachkommastelle.`,
      ),
  ],
  "tenth2-kopf": [
    (n, m) =>
      problem(
        `Ein Eis kostet 1,50 €. Zu ${n} Eis kommt einmalig eine Lieferung für ${m} €. Was bleibt von 25 €?`,
        "Rechne pro Eis erst mit einem Euro. Addiere noch die Hälfte dieser Summe.",
        "Rückgeld",
        "€",
        25 - 1.5 * n - m,
        `${n} plus die Hälfte von ${n} ergibt ${1.5 * n}. Ziehe auch die Lieferkosten ab.`,
      ),
    (n, m) =>
      problem(
        `Die Hälfte einer Zahl plus ${m} ergibt ${n + m}. Wie groß ist ein Viertel dieser Zahl?`,
        "Rechne erst bis zur Hälfte zurück.",
        "Viertel",
        "",
        n / 2,
        `Ziehe ${m} ab. Die Hälfte ist ${n}. Halbiere noch einmal.`,
      ),
  ],
  "dist-gesetz": [
    (n, m) =>
      problem(
        `Ein Set kostet ${fmt(n, 4)} · 9,50 € plus ${fmt(n, 4)} · 0,50 €. Für die ganze Bestellung gibt es ${fmt(m, 4)} € Rabatt. Was zahlst du?`,
        "Klammere den gemeinsamen Faktor aus.",
        "Preis",
        "€",
        10 * n - m,
        `Zusammen sind es ${fmt(n, 4)} · (9,5 + 0,5) €. Ziehe dann ${fmt(m, 4)} € ab.`,
      ),
    (n, m) =>
      problem(
        `Nora rechnet ${fmt(n, 4)} · (10 − ${fmt(m, 4)}) als ${fmt(n, 4)} · 10 − ${fmt(m, 4)}. Um wie viel ist ihr Ergebnis zu groß?`,
        "Überlege, wie oft der zweite Klammerwert abgezogen werden muss.",
        "Unterschied",
        "",
        (n - 1) * m,
        `Nora zieht ${fmt(m, 4)} nur einmal ab. Es fehlen ${fmt(n - 1, 4)} weitere Abzüge.`,
      ),
  ],
  "compare-anteil": [
    (n) =>
      problem(
        `3/4 der ${n * 8} Plätze sind belegt. Von den belegten Plätzen sind 1/3 für Kinder. Wie viele Plätze sind frei oder von Kindern belegt?`,
        "Berechne die freien und die für Kinder belegten Plätze getrennt.",
        "Zusammen",
        "Plätze",
        4 * n,
        `${2 * n} sind frei. Ein Drittel von ${6 * n} belegten Plätzen sind ${2 * n}.`,
      ),
    (_n, m) =>
      problem(
        `Ein Viertel der Flaschen ist grün. Die Hälfte davon ist leer. Das sind ${m} Flaschen. Wie viele Flaschen sind nicht grün?`,
        "Bestimme aus den leeren grünen Flaschen zuerst alle grünen.",
        "Andere Farben",
        "Flaschen",
        m * 6,
        `Es gibt ${m * 2} grüne Flaschen. Die übrigen drei Viertel sind dreimal so viele.`,
      ),
  ],
  "tenth2-sach": [
    (n) =>
      problem(
        `Von ${n * 20} Gästen buchen 1/4 ein Boot. Davon bestellen 20 % Tee. Die anderen Bootsfahrer trinken Wasser. Wie viele Gläser Wasser brauchst du bei einem Glas pro Person?`,
        "Nur ein Teil aller Gäste fährt Boot.",
        "Wasser",
        "Gläser",
        4 * n,
        `${5 * n} Personen buchen ein Boot. Vier Fünftel dieser Gruppe trinken Wasser.`,
      ),
    (n) =>
      problem(
        `Eine Gruppe ist zu 3/5 mit dem Rad unterwegs. Von den Radlern tragen 50 % rote Jacken. Du zählst ${3 * n} rote Jacken bei den Radlern. Wie groß ist die ganze Gruppe?`,
        "Rechne erst zu allen Radfahrenden zurück.",
        "Gruppe",
        "Personen",
        10 * n,
        `Doppelt so viele fahren Rad. ${6 * n} sind drei Fünftel. Ein Fünftel sind ${2 * n}.`,
      ),
  ],
  "para-herleitung": [
    (n, m) =>
      problem(
        `Ein Parallelogramm hat ${n * m} cm² Fläche und eine Grundlinie von ${n} cm. Um wie viele Zentimeter muss die Höhe für die doppelte Fläche wachsen?`,
        "Die Grundlinie bleibt gleich. Finde die ursprüngliche Höhe.",
        "Zuwachs",
        "cm",
        m,
        `Die Höhe ist ${n * m} : ${n} cm. Für die Verdopplung kommt dieselbe Höhe hinzu.`,
      ),
    (n, m) =>
      problem(
        `Ein Parallelogramm hat die Grundlinie ${n} m und Höhe ${m} m. Bei gleicher Fläche wird die Höhe halbiert. Wie lang ist die neue Grundlinie?`,
        "Verteile die Fläche auf halb so viele Reihen.",
        "Grundlinie",
        "m",
        2 * n,
        `Die halbe Höhe verlangt die doppelte Grundlinie. Prüfe mit ${fmt(m / 2)} m Höhe.`,
      ),
  ],
  "tri-herleitung": [
    (n, m) =>
      problem(
        `Zwei gleich große dreieckige Segel haben je ${n * m} m² Fläche und je ${n} m Grundseite. Wie hoch ist jedes Segel?`,
        "Ergänze ein Segel mit seiner Kopie zum Parallelogramm.",
        "Höhe",
        "m",
        2 * m,
        `Beide ergeben ${2 * n * m} m². Teile durch die Grundseite.`,
      ),
    (n, m) =>
      problem(
        `Aus einem rechteckigen Tuch von ${n} m mal ${m} m entstehen drei gleiche Dreiecke mit Grundseite ${n / 2} m und Höhe ${m} m. Wie viel Stoff bleibt rechnerisch übrig?`,
        "Berechne den Bedarf für alle drei Dreiecke.",
        "Rest",
        "m²",
        (n * m) / 4,
        `Jedes Dreieck nimmt ein Viertel der Fläche ein. Ein Viertel bleibt übrig.`,
      ),
  ],
  "trap-herleitung": [
    (n, m) =>
      problem(
        `Ein Trapez hat ${n * m} m² Fläche und ${m} m Höhe. Eine parallele Seite ist ${n - 2} m lang. Wie lang ist die andere?`,
        "Finde die Summe der beiden parallelen Seiten.",
        "Seite",
        "m",
        n + 2,
        `Die doppelte Fläche geteilt durch die Höhe ergibt ${2 * n} m. Ziehe die bekannte Seite ab.`,
      ),
    (n, m) =>
      problem(
        `Ein Trapez mit den parallelen Seiten ${n} cm und ${n + 4} cm soll so groß sein wie ein Rechteck von ${n + 2} cm mal ${m} cm. Welche Höhe braucht das Trapez?`,
        "Vergleiche die mittlere Länge mit der Rechteckseite.",
        "Höhe",
        "cm",
        m,
        `Der Mittelwert der parallelen Seiten ist ${n + 2} cm. Die Höhe entspricht daher der anderen Rechteckseite.`,
      ),
  ],
  "para-anwenden": [
    (n, m) =>
      problem(
        `Ein Beet passt in ein Rechteck von ${n} m mal ${m} m. An einer Ecke fehlt etwa ein Dreieck mit Grundseite ${n / 2} m und Höhe 2 m. Schätze die Beetfläche.`,
        "Ziehe die fehlende Ecke ab.",
        "Schätzung",
        "m²",
        n * m - n / 2,
        `Das Rechteck hat ${n * m} m². Die Ecke ist etwa ${n / 2} m² groß.`,
      ),
    (n, m) =>
      problem(
        `Ein Weg wird durch ein Parallelogramm mit Grundseite ${n} m und Höhe ${m} m angenähert. Tatsächlich braucht ihr ${n * m + 3 * m} m² Pflaster. Wie viel fehlt bei der Schätzung?`,
        "Vergleiche Schätzung und tatsächlichen Verbrauch.",
        "Fehlfläche",
        "m²",
        3 * m,
        `Die Näherung ergibt ${n * m} m². Ziehe sie von der gepflasterten Fläche ab.`,
      ),
  ],
  "tri-vergleich": [
    (n, m) =>
      problem(
        `Ein Dreieck hat die Grundseite ${n} cm und die Höhe ${m} cm. Ein gleich hohes Parallelogramm mit Grundlinie ${n + 2} cm ist größer. Um wie viel?`,
        "Halbiere nur beim Dreieck.",
        "Unterschied",
        "cm²",
        (n / 2 + 2) * m,
        `Ziehe die Dreiecksfläche ${(n * m) / 2} cm² von ${(n + 2) * m} cm² ab.`,
      ),
    (n, m) =>
      problem(
        `Ein rechteckiger Hof von ${n} m mal ${m + 2} m hat eine rechteckige Aussparung von ${n / 2} m mal 2 m. Wie hoch wäre ein flächengleiches Rechteck mit ${n} m Grundseite?`,
        "Bestimme die Restfläche und teile sie durch die Grundseite.",
        "Höhe",
        "m",
        m + 1,
        `Die Aussparung nimmt ${n} m² ein. Sie entspricht einem Streifen von einem Meter Höhe über der ganzen Breite.`,
      ),
  ],
  "box-oberflaeche": [
    (n, m) =>
      problem(
        `Eine Schachtel hat innen ${fmt(n, 4)} cm Länge, ${fmt(m, 4)} cm Breite und 3 cm Höhe. Wie viel Karton braucht sie ohne Deckel und Klebelaschen? Vernachlässige die Dicke.`,
        "Berechne den Boden einmal und beide Wandpaare.",
        "Karton",
        "cm²",
        n * m + 6 * n + 6 * m,
        `Der Boden misst ${fmt(n * m, 4)} cm². Dazu kommen ${fmt(2 * n * 3, 4)} cm² und ${fmt(2 * m * 3, 4)} cm² für die Wände.`,
      ),
    (n) =>
      problem(
        `Ein Würfel hat ${fmt(6 * n * n, 4)} cm² Oberfläche. Wie lang ist eine Kante? Finde die passende Quadratzahl.`,
        "Sechs gleich große Quadrate bilden den Würfel.",
        "Kante",
        "cm",
        n,
        `Eine Fläche hat ${fmt(n * n, 4)} cm². Suche die Zahl, die mit sich selbst multipliziert diesen Inhalt ergibt.`,
      ),
  ],
  "box-messen": [
    (n, m) =>
      problem(
        `Eine Kiste misst innen ${fmt(n * 2, 4)} cm mal ${fmt(m * 2, 4)} cm mal 6 cm. Wie viele Würfel mit 2 cm Kante passen lückenlos hinein?`,
        "Teile jede Kantenlänge durch die Kante eines kleinen Würfels.",
        "Anzahl",
        "Würfel",
        n * m * 3,
        `In eine Schicht passen ${fmt(n, 4)} · ${fmt(m, 4)} Würfel. Staple drei Schichten.`,
      ),
    (n, m) =>
      problem(
        `Ein Stapel aus ${fmt(n * m, 4)} Würfeln hat ein Volumen von ${fmt(n * m * m * m * m, 4)} cm³. Welche Kantenlänge hat ein kleiner Würfel? Alle sind gleich groß.`,
        "Berechne den Rauminhalt eines einzelnen Würfels und probiere gleiche Faktoren.",
        "Kantenlänge",
        "cm",
        m,
        `Jeder Würfel hat ${fmt(m * m * m, 4)} cm³. Suche drei gleiche Faktoren mit diesem Produkt.`,
      ),
  ],
  "box-einheiten": [
    (n, m) =>
      problem(
        `Ein Tank enthält ${fmt(n, 4)} l und ${fmt(m * 100, 4)} ml. Du füllst 750 ml ab. Wie viele Kubikzentimeter bleiben im Tank?`,
        "Rechne in Milliliter um. Jeder Milliliter entspricht einem Kubikzentimeter.",
        "Rest",
        "cm³",
        n * 1000 + m * 100 - 750,
        `Vorher sind es ${fmt(n * 1000 + m * 100, 4)} ml. Ziehe die abgefüllte Menge ab.`,
      ),
    (n, m) =>
      problem(
        `Von ${fmt(n / 10, 4)} m³ Regenwasser entnimmst du ${fmt(m, 4)} Eimer zu je 8 l. Wie viele Liter bleiben?`,
        "Ein Kubikmeter fasst tausend Liter. Zähle alle Eimer zusammen.",
        "Rest",
        "l",
        n * 100 - m * 8,
        `${fmt(n / 10, 4)} m³ entsprechen ${fmt(n * 100, 4)} l. Entnommen werden ${fmt(8 * m, 4)} l.`,
      ),
  ],
  "box-quader": [
    (n, m) =>
      problem(
        `Ein Aquarium misst innen ${fmt(n * 10, 4)} cm mal ${fmt(m, 4)} dm mal 4 dm. Es ist zu drei Vierteln gefüllt. Wie viele Liter fehlen noch?`,
        "Gleiche die Einheiten an. Gesucht ist nur der leere Teil.",
        "Fehlen",
        "l",
        n * m,
        `Das Becken fasst ${fmt(n * m * 4, 4)} l. Ein Viertel ist noch frei.`,
      ),
    (n, m) =>
      problem(
        `Ein würfelförmiger Behälter mit ${fmt(n, 4)} dm Innenkante ist randvoll. Das Wasser wird in einen quaderförmigen Tank mit ${fmt((n * n * m) / 2, 4)} dm² Grundfläche gegossen. Wie hoch steht das Wasser? Der Tank ist anfangs leer.`,
        "Berechne das Würfelvolumen und verteile es auf die neue Grundfläche.",
        "Höhe",
        "dm",
        (2 * n) / m,
        `${fmt(n, 4)} · ${fmt(n, 4)} · ${fmt(n, 4)} ergibt ${fmt(n * n * n, 4)} dm³. Teile das durch die Fläche des Tankbodens.`,
      ),
  ],
  "box-naeherung": [
    (n, m) =>
      problem(
        `Ein Stein passt in einen Karton von ${n} dm mal ${m} dm mal 3 dm. Die Zwischenräume fassen ${n * m} l Sand. Schätze das Steinvolumen in Litern.`,
        "Ziehe das Volumen des Sandes vom Quader ab.",
        "Stein",
        "l",
        2 * n * m,
        `Der Karton fasst ${3 * n * m} l. Davon ist nur ein Teil Stein.`,
      ),
    (n, m) =>
      problem(
        `Eine Form nimmt ungefähr die Hälfte eines Quaders mit ${n} cm Länge, ${m} cm Breite und 10 cm Höhe ein. Wie viel überschätzt der volle Quader das Volumen in Millilitern?`,
        "Schätze zuerst den leeren Anteil.",
        "Überschätzung",
        "ml",
        5 * n * m,
        `Eine Hälfte bleibt leer. Teile ${n * m * 10} cm³ durch zwei. Jeder Kubikzentimeter entspricht einem Milliliter.`,
      ),
  ],
  "cut-zerlegen": [
    (n, m) =>
      problem(
        `Eine Kiste ist ${n} cm lang, ${m} cm breit und 3 cm hoch. Du teilst sie nach 1 cm quer zur Länge. Um wie viel ist das größere Teilvolumen größer?`,
        "Vergleiche die beiden Teillängen.",
        "Differenz",
        "cm³",
        (n - 2) * m * 3,
        `Die Längen unterscheiden sich um ${n - 2} cm. Multipliziere mit Breite und Höhe.`,
      ),
    (n, m) =>
      problem(
        `Zwei Quader haben dieselbe Grundfläche von ${n} cm². Zusammen messen sie ${n * (m + 2)} cm³. Der erste ist 2 cm hoch. Wie hoch ist der zweite?`,
        "Bestimme die Höhe beim Stapeln.",
        "Höhe",
        "cm",
        m,
        `Der Stapel ist ${m + 2} cm hoch. Ziehe die erste Höhe ab.`,
      ),
  ],
  "cut-kopf": [
    (n, m) =>
      problem(
        `Eine Platte von ${n} cm mal ${m + 2} cm und Höhe 2 cm enthält eine durchgehende rechteckige Aussparung von ${n / 2} cm mal ${m} cm. Wie viel Material steckt in drei solchen Platten?`,
        "Ziehe zuerst die Lücke in einer Platte ab.",
        "Material",
        "cm³",
        3 * n * (m + 4),
        `Eine Platte hat ${n * 2 * (m + 2)} cm³ abzüglich ${n * m} cm³. Verdreifache den Rest.`,
      ),
    (n, m) =>
      problem(
        `Ein Block hat ${n * 3 * m} cm³. Nach dem Ausschneiden bleiben ${n * 2 * m} cm³. Die rechteckige Öffnung geht durch die ganze Höhe von ${m} cm. Welche Fläche hat die Öffnung?`,
        "Bestimme das entfernte Volumen.",
        "Öffnung",
        "cm²",
        n,
        `Die Differenz beträgt ${n * m} cm³. Teile sie durch die Höhe.`,
      ),
  ],
  "percent-grund": [
    (n, m) =>
      problem(
        `Für eine Fahrt zahlen ${n} Personen je ${m * 10} €. Die Gruppe erhält 15 % zurück. Wie viel wird insgesamt erstattet?`,
        "Finde den gemeinsamen Grundwert.",
        "Erstattung",
        "€",
        n * m * 1.5,
        `Alle zahlen zusammen ${n * m * 10} €. Zehn Prozent davon sind ${n * m} €, fünf Prozent die Hälfte davon.`,
      ),
    (n, m) =>
      problem(
        `Eine Flotte hat ${20 * m} Boote. ${m} werden gewartet, ${m * n} andere sind vermietet. Wie viel Prozent stehen noch bereit?`,
        "Zähle die freien Boote und beziehe sie auf die ganze Flotte.",
        "Bereit",
        "%",
        95 - 5 * n,
        `Es bleiben ${19 * m - m * n} Boote von ${20 * m}. Teile die Zahl der freien Boote durch die Gesamtzahl und multipliziere mit hundert.`,
      ),
  ],
  "percent-schluss": [
    (n) =>
      problem(
        `Vom Budget von ${fmt(n * 10, 4)} € sind 20 % für den Bus und 15 % für Eintritt reserviert. Welcher Betrag bleibt für Essen?`,
        "Beide Anteile beziehen sich auf dieselbe Summe.",
        "Rest",
        "€",
        6.5 * n,
        `Für Bus und Eintritt gehen insgesamt 35 % ab. Für Essen bleiben 65 % von ${fmt(10 * n, 4)} €.`,
      ),
    (n) =>
      problem(
        `Für den Ausflug haben schon 75 % der Klasse bezahlt. Das sind ${fmt(3 * n, 4)} Kinder. Wie viele müssen noch bezahlen?`,
        "Berechne zuerst, wie viele Kinder zur ganzen Klasse gehören.",
        "Offen",
        "Kinder",
        n,
        `Die ganze Klasse hat ${fmt(4 * n, 4)} Kinder. Ziehe die Zahl der Kinder ab, die bereits bezahlt haben.`,
      ),
  ],
  "percent-rabatt": [
    (n) =>
      problem(
        `Ein Rad kostet nach 20 % Rabatt ${8 * n} €. Wie viel Euro hast du gespart?`,
        "Der reduzierte Preis entspricht achtzig Prozent.",
        "Ersparnis",
        "€",
        2 * n,
        `Teile den Endpreis durch vier. Das entspricht einem Viertel der achtzig Prozent.`,
      ),
    (n, m) =>
      problem(
        `Nach einem Jahr wurden ${m} % Zinsen gutgeschrieben. Auf dem Konto stehen jetzt ${fmt(n * (100 + m), 0)} €. Es gab keine weiteren Buchungen. Wie hoch sind die Zinsen in Euro?`,
        "Das Guthaben enthält das Kapital und die Zinsen.",
        "Zinsen",
        "€",
        n * m,
        `Das Guthaben entspricht ${100 + m} %. Ein Prozent sind ${n} €. Multipliziere mit ${m}.`,
      ),
  ],
  "percent-text": [
    (n, m) =>
      problem(
        `In Gruppe A wählen ${n} von 20 Kindern den Uferweg, in Gruppe B ${2 * n + m} von 40. Wie viele Prozentpunkte liegt B vor A?`,
        "Berechne zwei getrennte Prozentsätze.",
        "Abstand",
        "Prozentpunkte",
        m * 2.5,
        `Vergleiche ${5 * n} % mit ${fmt((2 * n + m) * 2.5)} %. Subtrahiere die Prozentsätze.`,
      ),
    (_n, m) =>
      problem(
        `„Jeder Vierte fährt Rad“ schrieb die Zeitung. Jetzt sind es ${25 + m * 5} %. Um wie viel Prozent ist der Anteil gegenüber früher gestiegen?`,
        "Beziehe den Unterschied auf den früheren Anteil.",
        "Relativer Anstieg",
        "%",
        20 * m,
        `Von 25 % auf ${25 + m * 5} % sind es ${m * 5} Prozentpunkte. Teile durch 25 und multipliziere mit hundert.`,
      ),
  ],
  "bars-haeufig": [
    (n, m) =>
      problem(
        `In einer Umfrage fehlen in der Tabelle die Stimmen für Rad. Zu Fuß kommen ${fmt(n, 4)}, mit dem Bus ${fmt(m, 4)} von insgesamt ${fmt(3 * n + m, 4)} Kindern. Wie hoch ist die Radsäule bei zwei Stimmen je Kästchen? Jedes Kind wählt genau einmal.`,
        "Ergänze die fehlende Kategorie. Wandle dann Stimmen in Kästchen um.",
        "Höhe",
        "Kästchen",
        n,
        `Für Rad bleiben ${fmt(2 * n, 4)} Stimmen. Zwei Stimmen entsprechen einem Kästchen.`,
      ),
    (n, m) =>
      problem(
        `Am Montag zählst du ${fmt(n, 4)} volle Fünferbündel und ${fmt(m - 1, 4)} ${m === 2 ? "weiteren Strich" : "weitere Striche"}. Am Dienstag sind es ${fmt(n * 5 + 10, 4)} Stimmen. Um wie viele Stimmen steigt die Zahl?`,
        "Wandle die Strichliste um, bevor du den Unterschied berechnest.",
        "Zunahme",
        "Stimmen",
        11 - m,
        `Am Montag sind es ${fmt(n * 5 + m - 1, 4)} Stimmen. Ziehe diesen Wert vom Dienstag ab.`,
      ),
  ],
  "bars-diagramm": [
    (n, m) =>
      problem(
        `In einem Kreisdiagramm belegt die Radgruppe ${n * 15}°. Die Busgruppe belegt ${m * 15}°. Wie viele der 24 Stimmen gehören zur übrigen Gruppe?`,
        "Wandle den Restwinkel in Stimmen um.",
        "Rest",
        "Stimmen",
        24 - m - n,
        `Eine Stimme entspricht fünfzehn Grad. Ziehe ${n + m} Stimmen von allen Stimmen ab.`,
      ),
    (n, m) =>
      problem(
        `Eine Säule steht für ${n} von 40 Stimmen. ${m} Stimmen kommen von einer anderen Gruppe dazu, die Gesamtzahl bleibt gleich. Wie groß ist ihr neuer Winkel im Kreis?`,
        "Eine Stimme entspricht einem Vierzigstel des Vollkreises.",
        "Neuer Winkel",
        "°",
        9 * (n + m),
        `Teile 360° durch vierzig und multipliziere das Ergebnis mit ${n + m}.`,
      ),
  ],
  "bars-trick": [
    (n) =>
      problem(
        `Ein Diagramm zeigt ${fmt(n * 10 + 20, 4)} und ${fmt(n * 10 + 10, 4)} Kisten. Die Achse beginnt bei ${fmt(n * 10, 4)}. Um wie viele Kisten ist der größere Wert kleiner als das echte Doppelte des kleineren?`,
        "Verdopple die echte Anzahl, nicht die sichtbare Höhe.",
        "Abstand",
        "Kisten",
        n * 10,
        `Das echte Doppelte wären ${fmt(n * 20 + 20, 4)} Kisten. Ziehe den größeren Wert ab.`,
      ),
    (n, m) =>
      problem(
        `Zwei Säulen für ${fmt(n * 10 + 2 * m, 4)} und ${fmt(n * 10 + m, 4)} Punkte wirken im Verhältnis zwei zu eins. Bei welcher Zahl beginnt die abgeschnittene Achse bei einheitlicher Skala?`,
        "Der Unterschied der Werte entspricht hier genau der kleineren sichtbaren Höhe.",
        "Beginn",
        "Punkte",
        n * 10,
        `Die Höhen unterscheiden sich um ${fmt(m, 4)}. Gehe vom kleineren Wert um diese Höhe zurück.`,
      ),
  ],
  "bars-mittel": [
    (n, m) =>
      problem(
        `An drei Tagen lag der Durchschnitt bei ${fmt(n, 4)} Fahrrädern. Am vierten Tag sind es ${fmt(n + m * 2, 4)}. Wie groß ist das neue Mittel?`,
        "Das alte Mittel steht für drei Tage. Rekonstruiere zuerst deren Summe.",
        "Neues Mittel",
        "Räder",
        n + m / 2,
        `Die ersten Tage ergeben ${fmt(n * 3, 4)} Räder. Addiere den vierten Tag und teile durch vier.`,
      ),
    (n, m) =>
      problem(
        `Vier Fähren befördern im Mittel ${fmt(n + 3, 4)} Gäste. Die ersten drei haben ${fmt(n, 4)}, ${fmt(n + 1, 4)} und ${fmt(m + 2, 4)} Gäste. Wie viele Gäste hat die letzte Fähre?`,
        "Bestimme die Gesamtsumme aus dem Mittel, dann ziehe die bekannten Werte ab.",
        "Letzte Fähre",
        "Gäste",
        2 * n - m + 9,
        `Alle vier befördern ${fmt(4 * (n + 3), 4)} Gäste. Die ersten drei kommen auf ${fmt(2 * n + m + 3, 4)}.`,
      ),
  ],
};
/** Even n keeps half portions integral. All measures terminate within four decimals. */
export function transfer(kind: string, index: number, rng: Rng): ExerciseTask {
  return problems[kind][index](rng.pick([4, 6, 8, 10]), rng.pick([2, 4, 5]));
}
