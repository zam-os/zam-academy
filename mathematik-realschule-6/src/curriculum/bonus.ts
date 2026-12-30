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
  share: [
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
  "fraction-bar": [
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
  mixed: [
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
        `Die Bergbahn braucht ${fmt(4 * n + 3, 4)} Viertelstunden. Eine Pause von ${fmt(m, 4)} Viertelstunden kommt dazu. Wie lange dauert alles in Minuten?`,
        "Jede Viertelstunde dauert fünfzehn Minuten.",
        "Dauer",
        "min",
        (4 * n + 3 + m) * 15,
        `${fmt(4 * n + 3, 4)} + ${fmt(m, 4)} = ${fmt(4 * n + 3 + m, 4)} Viertelstunden. Multipliziere mit 15.`,
      ),
  ],
  "part-whole": [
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
  expand: [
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
  "place-value": [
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
  "long-division": [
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
  rounding: [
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
  representations: [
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
        `Von ${fmt(n * 8, 4)} Gästen steigen ${fmt(n * m, 4)} aus der Bergbahn. Wie viel Prozent fahren weiter?`,
        "Schreibe den Rest als Bruch der Gästezahl und teile.",
        "Fahren weiter",
        "%",
        (8 - m) * 12.5,
        `Es bleiben ${fmt(8 * n - n * m, 4)} Gäste. Ihr Anteil ist ${fmt(8 - m, 4)}/8. Multipliziere den Dezimalbruch mit 100.`,
      ),
  ],
  compare: [
    (n) =>
      problem(
        `Am Morgen sind es −${fmt(n, 4)}/4 °C, am Mittag 0,5 °C. Um wie viele Grad ist der wärmere Wert höher?`,
        "Die Temperaturen liegen auf verschiedenen Seiten von 0.",
        "Abstand",
        "Grad",
        n / 4 + 0.5,
        `Vom kälteren Wert bis 0 sind es ${fmt(n / 4, 4)} Grad. Addiere den positiven Abstand.`,
      ),
    (n, m) =>
      problem(
        `Punkt A liegt bei −${fmt(n, 4)},5 m und Punkt B bei −${fmt(m / 10, 4)} m bezogen auf die Messmarke. Wie viele Meter liegt B höher?`,
        "Beide Orte liegen unter der Messmarke. Vergleiche die Abstände.",
        "Unterschied",
        "m",
        n + 0.5 - m / 10,
        `A ist ${fmt(n + 0.5, 4)} m unter der Marke, B nur ${fmt(m / 10, 4)} m. Ziehe die kürzere Strecke ab.`,
      ),
  ],
  "number-line": [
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
  "add-fractions": [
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
  "mult-fractions": [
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
  "div-fractions": [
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
  "decimal-add": [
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
  "decimal-mult": [
    (n, m) =>
      problem(
        `Ein Meter Stoff kostet ${fmt(n + 0.35, 4)} €. Du kaufst ${fmt(m + 0.5, 4)} m und zahlst mit 100 €. Wie viel bekommst du zurück? Runde den Preis auf Cent.`,
        "Multipliziere zuerst. Runde den Kaufpreis vor dem Abziehen.",
        "Zurück",
        "€",
        100 - Math.round(((100 * n + 35) * (2 * m + 1)) / 2) / 100,
        `Der Stoff kostet gerundet ${fmt(Math.round(((100 * n + 35) * (2 * m + 1)) / 2) / 100, 4)} €. Ziehe das von 100 € ab.`,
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
  "sign-line": [
    (n, m) =>
      problem(
        `Oben sind es −${fmt(n, 4)} °C, unten ${fmt(m, 4)} °C. Auf halber Höhe liegt die Temperatur genau in der Mitte. Welchen Wert misst du dort?`,
        "Die Mitte ist die halbe Summe beider Temperaturen.",
        "Temperatur",
        "°C",
        (m - n) / 2,
        `Die Summe ist ${fmt(m - n, 4)} °C. Halbiere sie.`,
      ),
    (n, m) =>
      problem(
        `Dein Spielstand liegt bei −${fmt(n, 4)} Punkten. Pro Runde verlierst du weitere ${fmt(m, 4)} Punkte. Wie viele Punkte fehlen dir nach 3 Runden bis plus 5?`,
        "Stelle den neuen Spielstand mit Vorzeichen auf.",
        "Abstand",
        "Punkte",
        5 + n + 3 * m,
        `Nach den Runden bist du bei −${fmt(n + 3 * m, 4)}. Gehe bis 0 und dann fünf weiter.`,
      ),
  ],
  laws: [
    (n, m) =>
      problem(
        `Ein Set kostet ${fmt(n, 4)} · 9,5 € plus ${fmt(n, 4)} · 0,5 €. Für die ganze Bestellung gibt es ${fmt(m, 4)} € Rabatt. Was zahlst du?`,
        "Klammere den gemeinsamen Faktor aus.",
        "Preis",
        "€",
        10 * n - m,
        `Zusammen sind es ${fmt(n, 4)} · (9,5 + 0,5) €. Ziehe dann ${fmt(m, 4)} € ab.`,
      ),
    (n, m) =>
      problem(
        `Juna rechnet ${fmt(n, 4)} · (10 − ${fmt(m, 4)}) als ${fmt(n, 4)} · 10 − ${fmt(m, 4)}. Um wie viel ist ihr Ergebnis zu groß?`,
        "Überlege, wie oft der zweite Klammerwert abgezogen werden muss.",
        "Unterschied",
        "",
        (n - 1) * m,
        `Juna zieht ${fmt(m, 4)} nur einmal ab. Es fehlen ${fmt(n - 1, 4)} weitere Abzüge.`,
      ),
  ],
  recipe: [
    (n, m) =>
      problem(
        `Du kaufst ${fmt(n * 250, 4)} g Mehl und ${fmt(m, 4)} kg Mehl zum gleichen Preis von 2,40 € pro kg. Was kostet alles zusammen?`,
        "Wandle Gramm vor dem Addieren in Kilogramm um.",
        "Preis",
        "€",
        (n / 4 + m) * 2.4,
        `${fmt(n * 250, 4)} g sind ${fmt(n / 4, 4)} kg. Multipliziere ${fmt(n / 4 + m, 4)} kg mit dem Kilopreis.`,
      ),
    (n, m) =>
      problem(
        `Die Bergbahn fährt ${fmt(n, 4)} Abschnitte zu je ${fmt(m * 15, 4)} min. Dazu kommen 15 min Wartezeit. Wie viele Stunden dauert die Reise?`,
        "Zähle die Minuten zusammen und teile durch die Minutenzahl einer Stunde.",
        "Dauer",
        "h",
        (n * m + 1) / 4,
        `${fmt(n, 4)} · ${fmt(m * 15, 4)} + 15 ergibt ${fmt(n * m * 15 + 15, 4)} Minuten. Teile durch 60.`,
      ),
  ],
  "mirror-triangle": [
    (n) =>
      problem(
        `Ein gleichschenkliges Dreieck hat zwei Schenkel von je ${fmt(n, 4)} cm und eine Basis von ${fmt(n + 2, 4)} cm. Das Spiegelbild berührt es nur an einer Ecke. Wie lang ist der gesamte Rand beider Figuren?`,
        "Addiere die drei Seiten und nutze die Längentreue.",
        "Rand",
        "cm",
        6 * n + 4,
        `Jedes Dreieck hat ${fmt(3 * n + 2, 4)} cm Umfang. Es gibt keine gemeinsame Kante.`,
      ),
    (n, m) =>
      problem(
        `Zwischen P und seinem Spiegelpunkt liegen ${fmt(2 * n, 4)} cm. P wandert ${fmt(m / 2, 4)} cm senkrecht zur Achse hin. Wie lang ist die neue Verbindung zu seinem neuen Bild?`,
        "Der Bildpunkt rückt genauso weit heran.",
        "Verbindung",
        "cm",
        2 * n - m,
        `Die Verbindung wird von beiden Seiten je ${fmt(m / 2, 4)} cm kürzer.`,
      ),
  ],
  "mirror-coords": [
    (n, m) =>
      problem(
        `Spiegle P(−${fmt(n, 4)} ∣ ${fmt(m, 4)}) zuerst an x = 0, dann an x = ${fmt(n + 2, 4)}. Welche x-Koordinate hat der letzte Punkt?`,
        "Nutze die erste Spiegelung als Ausgangspunkt für die zweite.",
        "x",
        "",
        n + 4,
        `Nach der ersten Spiegelung ist x = ${fmt(n, 4)}. Gehe noch zweimal den Abstand zur zweiten Achse weiter.`,
      ),
    (n, m) =>
      problem(
        `P(${fmt(m, 4)} ∣ −${fmt(n, 4)}) und sein Bild P′(${fmt(m, 4)} ∣ ${fmt(n + 4, 4)}) bestimmen eine Achse. Spiegle Q(0 ∣ ${fmt(n + 2, 4)}) an derselben Achse. Welche y-Koordinate erhältst du?`,
        "Finde zuerst die halbe Höhe zwischen P und P′.",
        "y",
        "",
        2 - n,
        `Die Achse liegt bei y = 2. Ziehe die Höhe von Q vom Doppelten des Achsenwerts ab.`,
      ),
  ],
  "construct-perp": [
    (n) =>
      problem(
        `Eine Strecke misst ${fmt(n, 4)} cm. Dein Zirkel öffnet sich in Schritten von 0,5 cm. Wie groß ist der kleinste Radius für zwei Schnittpunkte gleich großer Kreise um die Enden?`,
        "Bei genau der halben Länge berühren sich die Kreise nur.",
        "Radius",
        "cm",
        n / 2 + 0.5,
        `Gehe von der Hälfte ${fmt(n / 2, 4)} cm noch einen Schritt weiter.`,
      ),
    (n, m) =>
      problem(
        `Zwei parallele Wege sind ${fmt(n, 4)} m voneinander entfernt. Ein Baum steht dazwischen, ${fmt(m / 2, 4)} m vom ersten Weg entfernt. Wie lang ist die Strecke zum zweiten Weg und auf demselben Lot zurück zusammen?`,
        "Der kürzeste Weg trifft beide Wege rechtwinklig.",
        "Hin und zurück",
        "m",
        2 * n - m,
        `Das Lot zum zweiten Weg misst ${fmt(n - m / 2, 4)} m. Verdopple diese Länge.`,
      ),
  ],
  "construct-bisector": [
    (n) =>
      problem(
        `Ein Winkel von ${fmt(n * 12, 4)}° wird halbiert. Eine Hälfte halbierst du nochmals. Wie groß ist der Winkel zwischen dem ursprünglichen äußeren Schenkel dieser Hälfte und der neuen Halbierenden?`,
        "Halbiere zweimal.",
        "Winkel",
        "°",
        3 * n,
        `Erst erhältst du ${fmt(6 * n, 4)}°. Teile nochmals durch zwei.`,
      ),
    (n) =>
      problem(
        `Ein Winkel misst ${fmt(n * 10, 4)}°. Du halbierst seinen Nebenwinkel. Wie groß ist eine der beiden Hälften?`,
        "Ergänze erst zum gestreckten Winkel.",
        "Hälfte",
        "°",
        90 - 5 * n,
        `Der Nebenwinkel misst ${fmt(180 - 10 * n, 4)}°. Halbiere diesen Wert.`,
      ),
  ],
  "symmetry-axes": [
    (n, m) =>
      problem(
        `Ein symmetrisches Muster hat ${fmt(n, 4)} Punkte links der senkrechten Achse und ${fmt(m, 4)} direkt darauf. Wie viele Punkte hat das ganze Muster?`,
        "Punkte auf der Achse sind Fixpunkte.",
        "Punkte",
        "",
        2 * n + m,
        `Rechts liegen ebenfalls ${fmt(n, 4)} Punkte. Zähle die auf der Achse einmal dazu.`,
      ),
    (n, m) =>
      problem(
        `Ein Muster ist zu beiden Koordinatenachsen symmetrisch. In jedem offenen Quadranten liegen ${fmt(n, 4)} Punkte. Auf beiden Achsen zusammen liegen zusätzlich ${fmt(m, 4)} Punkte. Wie viele sind es insgesamt?`,
        "Die Achsen teilen die Ebene in vier Bereiche.",
        "Punkte",
        "",
        4 * n + m,
        `Zähle die vier Gruppen mit je ${fmt(n, 4)} Punkten und dann die Achsenpunkte.`,
      ),
  ],
  "special-figures": [
    (n, m) =>
      problem(
        `Der Umfang eines symmetrischen Drachens beträgt ${fmt(6 * n + 2 * m, 4)} cm. Ein Paar gleich langer Seiten misst je ${fmt(n, 4)} cm. Wie lang ist eine der beiden übrigen Seiten?`,
        "Ziehe das bekannte Paar ab und halbiere den Rest.",
        "Seite",
        "cm",
        2 * n + m,
        `Für das andere Paar bleiben ${fmt(4 * n + 2 * m, 4)} cm. Teile durch zwei.`,
      ),
    (n) =>
      problem(
        `Zwei deckungsgleiche Rauten liegen mit einer ganzen Seite aneinander, ohne sich zu überdecken. Eine Raute hat ${fmt(4 * n, 4)} cm Umfang. Wie lang ist der äußere Rand zusammen?`,
        "Die gemeinsame Seite liegt innen.",
        "Rand",
        "cm",
        6 * n,
        `Eine Kante misst ${fmt(n, 4)} cm. Sechs solcher Kanten liegen außen.`,
      ),
  ],
  "unit-cubes": [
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
  "volume-units": [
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
  "volume-box": [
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
        `Ein würfelförmiger Behälter mit ${fmt(n, 4)} dm Innenkante ist randvoll. Das Wasser wird in einen Tank mit ${fmt(n * m, 4)} dm² Grundfläche gegossen. Wie hoch steht das Wasser? Der Tank ist anfangs leer.`,
        "Berechne das Würfelvolumen und verteile es auf die neue Grundfläche.",
        "Höhe",
        "dm",
        (n * n) / m,
        `${fmt(n, 4)} · ${fmt(n, 4)} · ${fmt(n, 4)} ergibt ${fmt(n * n * n, 4)} dm³. Teile das durch die Fläche des Tankbodens.`,
      ),
  ],
  "composite-solid": [
    (n, m) =>
      problem(
        `Ein Holzblock misst ${fmt(n + 2, 4)} cm mal ${fmt(m + 2, 4)} cm mal 4 cm. Eine Aussparung misst ${fmt(n, 4)} cm mal ${fmt(m, 4)} cm mal 3 cm. Wie viel Holz bleibt?`,
        "Ziehe das Volumen der Aussparung vom vollständigen Quader ab.",
        "Holz",
        "cm³",
        (n + 2) * (m + 2) * 4 - n * m * 3,
        `Der ganze Block misst ${fmt((n + 2) * (m + 2) * 4, 4)} cm³. Die Aussparung misst ${fmt(n * m * 3, 4)} cm³.`,
      ),
  ],
  "term-build": [
    (n, m) =>
      problem(
        `Eine Bahn verlangt ${fmt(m, 4)} € je Fahrt und ${fmt(n, 4)} € einmalig. Die Tageskarte kostet ${fmt(n + 4 * m, 4)} €. Wie viel sparst du mit der Tageskarte bei ${fmt(n + 2, 4)} Fahrten?`,
        "Vergleiche den Term für einzelne Fahrten mit dem Festpreis.",
        "Ersparnis",
        "€",
        m * (n - 2),
        `Einzeln zahlst du ${fmt(m * (n + 2) + n, 4)} €. Ziehe den Tagespreis ab.`,
      ),
    (n, m) =>
      problem(
        `Ein Muster startet mit ${fmt(n, 4)} Steinen in Figur 1 und wächst je Schritt um ${fmt(m, 4)}. Wie viele Steine brauchst du für Figur 4 und Figur 5 zusammen?`,
        "Zur ersten Figur kommen drei beziehungsweise vier Schritte hinzu.",
        "Steine",
        "",
        2 * n + 7 * m,
        `Addiere ${fmt(n + 3 * m, 4)} und ${fmt(n + 4 * m, 4)}. Der Anfangsbestand zählt zweimal.`,
      ),
  ],
  "term-table": [
    (n, m) =>
      problem(
        `In einer linearen Wertetabelle gehört zu x = 2 der Wert ${fmt(n + 2 * m, 4)}, zu x = 5 der Wert ${fmt(n + 5 * m, 4)}. Welcher Wert gehört zu x = 9?`,
        "Verteile die Zunahme auf drei gleich große Schritte.",
        "Wert",
        "",
        n + 9 * m,
        `Pro Schritt kommen ${fmt(m, 4)} dazu. Gehe von der zweiten Spalte vier Schritte weiter.`,
      ),
    (n, m) =>
      problem(
        `Ein Rechteck ist x cm breit und ${fmt(m, 4)} cm länger als breit. Um wie viel steigt sein Umfang, wenn x von ${fmt(n, 4)} auf ${fmt(n + m, 4)} steigt?`,
        "Alle vier Seiten ändern sich.",
        "Zunahme",
        "cm",
        4 * m,
        `Jede Seite wächst um ${fmt(m, 4)} cm. Addiere viermal diesen Zuwachs.`,
      ),
  ],
  "term-value": [
    (n, m) =>
      problem(
        `T(x) = ${fmt(n, 4)} − ${fmt(m, 4)} · x gilt für alle ganzen Zahlen. Um wie viel übersteigt T(−2) den Wert T(3)?`,
        "Setze die negative Zahl in Klammern ein.",
        "Abstand",
        "",
        5 * m,
        `Die Werte sind ${fmt(n + 2 * m, 4)} und ${fmt(n - 3 * m, 4)}. Subtrahiere den zweiten vom ersten.`,
      ),
    (n, m) =>
      problem(
        `Für x aus der Menge {−1, 0, 2} gilt T(x) = ${fmt(m, 4)} · x + ${fmt(n, 4)}. Wie groß ist die Summe aller zulässigen Termwerte?`,
        "Setze jeden erlaubten Wert genau einmal ein.",
        "Summe",
        "",
        3 * n + m,
        `Addiere ${fmt(n - m, 4)}, ${fmt(n, 4)} und ${fmt(n + 2 * m, 4)}.`,
      ),
  ],
  "term-equiv": [
    (n, m) =>
      problem(
        `Die Terme ${fmt(m, 4)} · (x + ${fmt(n, 4)}) und ${fmt(m, 4)} · x + k sollen für alle x gleich sein. Wie groß ist k?`,
        "Verteile den Faktor auf beide Teile.",
        "k",
        "",
        m * n,
        `Das konstante Glied entsteht aus ${fmt(m, 4)} · ${fmt(n, 4)}.`,
      ),
    (n, m) =>
      problem(
        `Juna behauptet, ${fmt(n, 4)} · x + ${fmt(m, 4)} und (${fmt(n, 4)} + ${fmt(m, 4)}) · x seien gleichwertig. Um wie viel ist der zweite Term für x = 4 größer?`,
        "Nutze ein Gegenbeispiel. Vergleiche die Werte.",
        "Unterschied",
        "",
        3 * m,
        `Die Werte sind ${fmt(4 * n + m, 4)} und ${fmt(4 * (n + m), 4)}. Ihr Unterschied widerlegt die Behauptung.`,
      ),
  ],
  "equation-try": [
    (n, m) =>
      problem(
        `Eine Zahl wird verdoppelt, um ${fmt(m, 4)} erhöht und dann halbiert. Das Ergebnis ist ${fmt(n + m / 2, 4)}. Wie groß war die Zahl zu Beginn?`,
        "Gehe vom Ergebnis aus. Kehre jeden Rechenschritt um.",
        "Zahl",
        "",
        n,
        `Verdopple zuerst das Ergebnis. Ziehe dann ${fmt(m, 4)} ab und halbiere den Rest.`,
      ),
    (n, m) =>
      problem(
        `Für welche Zahl aus der Liste ${fmt(n, 4)}, ${fmt(m + 12, 4)}, ${fmt(n + 1, 4)} hat das Dreifache plus ${fmt(m, 4)} genau den Wert ${fmt(3 * n + m, 4)}? Gib als Probe das Doppelte der gefundenen Zahl an.`,
        "Probiere die Zahlen nacheinander. Verdopple zum Schluss nur die Lösung.",
        "Doppelter Wert",
        "",
        2 * n,
        `Setzt du ${fmt(n, 4)} ein, so ergeben ${fmt(3 * n, 4)} und ${fmt(m, 4)} zusammen ${fmt(3 * n + m, 4)}. Verdopple nun ${fmt(n, 4)}.`,
      ),
  ],
  balance: [
    (n, m) => {
      const b = n + m;
      const c = m === 5 ? m : m + 0.5;
      const x = c - b;
      const integer = Number.isInteger(x);
      return {
        prompt: `Löse x + ${b} = ${fmt(c)} zuerst mit G = ℚ. Welche Lösungsmenge hat dieselbe Gleichung mit G = ℤ?`,
        given: [],
        fields: [
          numberField("x in ℚ", x, "", 1),
          choiceField("L in ℤ", ["dieselbe wie in ℚ", "leere Menge"], integer ? 0 : 1),
        ],
        feedbackHint:
          "Ziehe auf beiden Seiten den Summanden ab. Ist das Ergebnis eine ganze Zahl?",
        steps: [
          `x = ${fmt(c)} − ${b} = ${fmt(x)}. In ℚ gilt L = {${fmt(x)}}.`,
          `<strong>${integer ? "Auch in ℤ gilt L = {" + fmt(x) + "}." : "Das Ergebnis ist keine ganze Zahl. In ℤ gilt L = ∅."}</strong>`,
        ],
      };
    },
    (n, m) =>
      problem(
        `${fmt(m, 4)} gleiche Pakete wiegen zusammen ${fmt(n * m, 4)} kg. Wie viele dieser Pakete gleichen auf der Waage ein Gewicht von ${fmt(n * (m + 1), 4)} kg aus?`,
        "Teile auf beiden Seiten durch die Anzahl der Pakete. Stelle danach eine neue Gleichung auf.",
        "Pakete",
        "",
        m + 1,
        `Aus der ersten Gleichung erhältst du ${fmt(n, 4)} kg pro Paket. Teile die neue Masse durch die Masse eines Pakets.`,
      ),
  ],
  "word-equation": [
    (n, m) =>
      problem(
        `Nach einer Anzahlung von ${fmt(n, 4)} € bleiben für ${fmt(m, 4)} gleich teure Karten noch ${fmt(m * (n + 3) - n, 4)} € zu zahlen. Wie teuer ist eine Karte?`,
        "Stelle den Gesamtpreis wieder her.",
        "Karte",
        "€",
        n + 3,
        `Alle Karten kosten ${fmt(m * (n + 3), 4)} €. Teile durch ihre Anzahl.`,
      ),
    (n, m) =>
      problem(
        `Ein Verleih verlangt ${fmt(m, 4)} € Grundgebühr und ${fmt(n, 4)} € je voller oder angefangener Stunde. Du hast ${fmt(m + n * m + 1, 4)} €. Ein Freund schenkt dir noch ${fmt(n - 2, 4)} €. Wie viel Geld bleibt nach der längsten bezahlbaren Ausleihe?`,
        "Ziehe die Grundgebühr ab und bezahle nur ganze Stundenblöcke.",
        "Rest",
        "€",
        n - 1,
        `Nach der Grundgebühr bleiben ${fmt(n * m + n - 1, 4)} €. Bezahle ${fmt(m, 4)} Stunden.`,
      ),
  ],
  "fill-graph": [
    (n, m) =>
      problem(
        `Nach ${fmt(m, 4)} Minuten steht das Wasser in einer geraden Röhre bei ${fmt(n + 2 * m, 4)} cm, nach weiteren ${fmt(m, 4)} Minuten bei ${fmt(n + 4 * m, 4)} cm. Der Zufluss bleibt konstant. Welche Höhe hat es nach weiteren 3 Minuten?`,
        "Lies die Zunahme je Minute ab.",
        "Höhe",
        "cm",
        n + 4 * m + 6,
        `In ${fmt(m, 4)} Minuten kommen ${fmt(2 * m, 4)} cm hinzu. Gehe noch drei Schritte zu je zwei Zentimetern weiter.`,
      ),
    (n, m) =>
      problem(
        `Wasser steigt im schmalen unteren Teil eines Gefäßes um ${fmt(n, 4)} cm pro Minute. Oben ist die Querschnittsfläche doppelt so groß. Um wie viele Zentimeter steigt es dort in ${fmt(m, 4)} Minuten bei gleichem Zufluss?`,
        "Der breitere Teil braucht für jeden Zentimeter doppelt so lange.",
        "Anstieg",
        "cm",
        (n * m) / 2,
        `Oben steigt der Pegel um ${fmt(n / 2, 4)} cm pro Minute. Multipliziere mit ${fmt(m, 4)}.`,
      ),
  ],
  "proportion-check": [
    (n, m) =>
      problem(
        `Bei einer direkt proportionalen Zuordnung gehört zu ${fmt(m, 4)} der Wert ${fmt(n * m, 4)}. In einer Tabelle steht bei ${fmt(m + 3, 4)} fälschlich ${fmt(n * (m + 3) - m, 4)}. Um wie viel musst du diesen Wert erhöhen?`,
        "Berechne den Sollwert über den Quotienten.",
        "Korrektur",
        "",
        m,
        `Der Quotient ist ${fmt(n, 4)}. Vergleiche den Sollwert ${fmt(n * (m + 3), 4)} mit dem Eintrag.`,
      ),
    (n, m) =>
      problem(
        `Ein Tarif setzt sich aus einer Grundgebühr und einem festen Preis je Fahrt zusammen. Für 2 Fahrten zahlst du ${fmt(n + 2 * m, 4)} €, für 5 Fahrten ${fmt(n + 5 * m, 4)} €. Welche Grundgebühr verhindert die direkte Proportionalität?`,
        "Die Preisdifferenz gehört nur zu den zusätzlichen Fahrten.",
        "Grundgebühr",
        "€",
        n,
        `Jede weitere Fahrt kostet ${fmt(m, 4)} €. Ziehe den Preis für zwei Fahrten vom kleineren Betrag ab.`,
      ),
  ],
  "rule-of-three": [
    (n, m) =>
      problem(
        `Für ${fmt(m, 4)} Portionen brauchst du ${fmt(n * m, 4)} g Kerne. Im Vorrat sind ${fmt(n * 2, 4)} g. Wie viel musst du für ${fmt(m + 3, 4)} Portionen dazukaufen?`,
        "Gehe auf eine Portion zurück und berücksichtige den Vorrat erst am Ende.",
        "Einkauf",
        "g",
        n * (m + 1),
        `Eine Portion braucht ${fmt(n, 4)} g. Ziehe von ${fmt(n * (m + 3), 4)} g den Vorrat ab.`,
      ),
    (n, m) =>
      problem(
        `${fmt(n, 4)} m Stoff kosten ${fmt(n * m, 4)} €. Für einen Auftrag kaufst du ${fmt(n + 2, 4)} m und zahlst mit ${fmt(m * (n + 2) + n, 4)} €. Wie viel bekommst du zurück?`,
        "Berechne über den Meterpreis den Gesamtpreis.",
        "Rückgeld",
        "€",
        n,
        `Ein Meter kostet ${fmt(m, 4)} €. Ziehe den Preis von ${fmt(m * (n + 2), 4)} € vom gegebenen Betrag ab.`,
      ),
  ],
  "percent-terms": [
    (n, m) =>
      problem(
        `In Gruppe A wählen ${fmt(n, 4)} von 20 Kindern den Bergweg. In Gruppe B tun das ${fmt(2 * n + m, 4)} von 40. Um wie viele Prozentpunkte liegt der Prozentsatz von B über dem von A?`,
        "Jede Gruppe hat ihren eigenen Grundwert.",
        "Abstand",
        "Prozentpunkte",
        m * 2.5,
        `Vergleiche ${fmt(n * 5, 4)} % mit ${fmt((2 * n + m) * 2.5, 4)} %. Subtrahiere die Prozentsätze.`,
      ),
  ],
  "percent-calc": [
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
    (n, m) =>
      problem(
        `Von 50 Plätzen sind vorne ${fmt(n, 4)} und hinten ${fmt(n * 2 + m, 4)} belegt. Wie viel Prozent aller Plätze sind frei?`,
        "Ziehe beide Gruppen von der Gesamtzahl ab. Berechne dann den Prozentsatz.",
        "Frei",
        "%",
        2 * (50 - 3 * n - m),
        `Es sind ${fmt(50 - 3 * n - m, 4)} Plätze frei. Teile durch die Gesamtzahl und multipliziere mit hundert.`,
      ),
  ],
};
/** Even n keeps half portions integral. All measures terminate within four decimals. */
export function transfer(kind: string, index: number, rng: Rng): ExerciseTask {
  return problems[kind][index](rng.pick([4, 6, 8, 10]), rng.pick([2, 4, 5]));
}
