import type { ExerciseTask } from "../model/types";
import { fmt, round } from "../exercises/format";
import type { Rng } from "../exercises/rng";
type Story = (n: number, m: number) => ExerciseTask;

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
      `<strong>${label} = ${fmt(answer, 4)}${unit ? " " + unit : ""}</strong>`,
    ],
  };
}

const problems: Record<string, [Story, Story]> = {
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
        `Von ${fmt(n * 8, 4)} Plätzen sind 3/8 für Boote reserviert. Die Hälfte der übrigen Plätze ist frei. Wie viele Plätze sind frei?`,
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
        `Die Fähre braucht ${fmt(4 * n + 3, 4)} Viertelstunden. Eine Pause von ${fmt(m, 4)} Viertelstunden kommt dazu. Wie lange dauert alles in Minuten?`,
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
  representations: [
    (n, m) =>
      problem(
        `Von ${fmt(n * 10, 4)} Segelplätzen sind ${fmt(n * m, 4)} belegt. Weitere ${fmt(n, 4)} werden gebucht. Wie viel Prozent sind jetzt frei?`,
        "Bestimme den freien Bruchteil und erweitere ihn auf Hundertstel.",
        "Frei",
        "%",
        (9 - m) * 10,
        `${fmt(10 * n, 4)} − ${fmt(n * m, 4)} − ${fmt(n, 4)} = ${fmt(n * (9 - m), 4)}. Teile durch ${fmt(10 * n, 4)} und rechne in Prozent um.`,
      ),
    (n, m) =>
      problem(
        `Von ${fmt(n * 8, 4)} Gästen gehen ${fmt(n * m, 4)} an Land. Wie viel Prozent bleiben an Bord?`,
        "Schreibe den Rest als Bruch der Gästezahl und teile.",
        "An Bord",
        "%",
        (8 - m) * 12.5,
        `Es bleiben ${fmt(8 * n - n * m, 4)} Gäste. Ihr Anteil ist ${fmt(8 - m, 4)}/8. Multipliziere den Dezimalbruch mit 100.`,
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
        `Die Fähre fährt ${fmt(n, 4)} Abschnitte zu je ${fmt(m * 15, 4)} min. Dazu kommen 15 min Wartezeit. Wie viele Stunden dauert die Reise?`,
        "Zähle die Minuten zusammen und teile durch die Minutenzahl einer Stunde.",
        "Dauer",
        "h",
        (n * m + 1) / 4,
        `${fmt(n, 4)} · ${fmt(m * 15, 4)} + 15 ergibt ${fmt(n * m * 15 + 15, 4)} Minuten. Teile durch 60.`,
      ),
  ],
  "decimal-add": [
    (n, m) =>
      problem(
        `Du bezahlst ${fmt(n + 0.7, 4)} €, ${fmt(m + 0.85, 4)} € und 1,95 € mit 20 €. Wie viel bekommst du zurück?`,
        "Stelle alle Beträge mit zwei Nachkommastellen untereinander.",
        "Rest",
        "€",
        16.5 - n - m,
        `Zusammen kosten die Waren ${fmt(n + m + 3.5, 4)} €. Ziehe die Summe von 20 € ab.`,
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
  "divide-natural": [
    (n, m) =>
      problem(
        `Verteile ${fmt(n, 4)}/4 l Saft gleichmäßig auf ${fmt(m, 4)} Gläser. Wie viele Milliliter bekommt jedes Glas?`,
        "Ein Viertelliter sind 250 ml. Teile erst die Gesamtmenge auf.",
        "Je Glas",
        "ml",
        (n * 250) / m,
        `${fmt(n, 4)} Viertel ergeben ${fmt(n * 250, 4)} ml. Teile durch ${fmt(m, 4)}.`,
      ),
    (n, m) =>
      problem(
        `Von ${fmt(n, 4)}/2 kg Mehl bleibt nach dem Backen die Hälfte übrig. Du verteilst den Rest auf ${fmt(m, 4)} Beutel. Wie viele Gramm kommen in jeden Beutel?`,
        "Halbiere die Menge vor dem Verteilen.",
        "Je Beutel",
        "g",
        (n * 250) / m,
        `${fmt(n, 4)}/2 kg sind ${fmt(n * 500, 4)} g. Verteile die restlichen ${fmt(n * 250, 4)} g gleichmäßig.`,
      ),
  ],
  order: [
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
        `Hafen A liegt bei −${fmt(n, 4)},5 m und Hafen B bei −${fmt(m / 10, 4)} m bezogen auf die Messmarke. Wie viele Meter liegt B höher?`,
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
  "rational-change": [
    (n, m) =>
      problem(
        `Nach einem Anstieg um ${fmt(n, 4)},5 Grad und einem Abfall um ${fmt(m / 10, 4)} Grad sind es 1,2 °C. Wie warm war es anfangs?`,
        "Kehre erst den letzten Pfeil um, dann den ersten.",
        "Start",
        "°C",
        1.2 + m / 10 - n - 0.5,
        `Vor dem Abfall waren es ${fmt(1.2 + m / 10, 4)} °C. Gehe um ${fmt(n + 0.5, 4)} nach links.`,
      ),
    (n, m) =>
      problem(
        `Dein Konto steht bei −${fmt(n, 4)},75 €. Nach einer Einzahlung und einer Abbuchung von ${fmt(m, 4)} € bleiben 2,25 €. Wie viel hast du eingezahlt?`,
        "Rechne vom Endstand zurück zur Summe vor der Abbuchung.",
        "Einzahlung",
        "€",
        n + 3 + m,
        `Vor der Abbuchung standen ${fmt(m + 2.25, 4)} € auf dem Konto. Überbrücke auch den Abstand vom Start zur Null.`,
      ),
  ],
  "repeated-change": [
    (n, m) =>
      problem(
        `Die Temperatur sinkt ${fmt(n, 4)} Stunden lang um je ${fmt(m / 10, 4)} Grad. Zu Beginn sind es 1,5 °C. Wie warm ist es am Ende?`,
        "Zähle alle Abkühlungen zusammen und gehe vom Start nach links.",
        "Ende",
        "°C",
        1.5 - (n * m) / 10,
        `Der gesamte Rückgang beträgt ${fmt((n * m) / 10, 4)} Grad. Ziehe ihn vom Startwert ab.`,
      ),
    (n, m) =>
      problem(
        `Ein Taucher sinkt in ${fmt(n, 4)} gleich großen Schritten von −1 m auf −${fmt(1 + (n * m) / 10, 4)} m. Wie groß ist eine Änderung mit Vorzeichen?`,
        "Bestimme zuerst die gesamte Änderung ohne den Startwert mitzuzählen.",
        "Schritt",
        "m",
        -m / 10,
        `Insgesamt ändert sich die Höhe um ${fmt((-n * m) / 10, 4)} m. Teile die Änderung durch die Schrittzahl.`,
      ),
  ],
  "quad-types": [
    (n, m) =>
      problem(
        `Ein rechteckiges Fenster hat ${fmt(2 * (n + m + 1), 4)} dm Umfang. Es ist ${fmt(m, 4)} dm breit. Wie lang ist die andere Seite?`,
        "Gegenüberliegende Seiten sind gleich lang. Der halbe Umfang reicht für Länge und Breite.",
        "Länge",
        "dm",
        n + 1,
        `Die halbe Runde misst ${fmt(n + m + 1, 4)} dm. Ziehe die Breite einmal ab.`,
      ),
    (n, m) =>
      problem(
        `Ein Drachen hat zwei Seiten zu je ${fmt(n, 4)} cm und zwei weitere gleich lange Seiten. Sein Umfang ist ${fmt(n * 2 + m * 2, 4)} cm. Wie lang ist eine der anderen Seiten?`,
        "Ziehe das bekannte Seitenpaar ab und halbiere den Rest.",
        "Andere Seite",
        "cm",
        m,
        `Das bekannte Paar misst ${fmt(2 * n, 4)} cm. Für das andere Paar bleiben ${fmt(2 * m, 4)} cm.`,
      ),
  ],
  "circle-ms": [
    (n, m) =>
      problem(
        `Ein rundes Beet hat ${fmt(n * 2, 4)} m Durchmesser. Außen kommt ringsum ein Weg von ${fmt(m / 10, 4)} m Breite dazu. Wie groß ist der neue Durchmesser?`,
        "Den Weg überquerst du auf beiden Seiten des Mittelpunktes.",
        "Außenmaß",
        "m",
        2 * (n + m / 10),
        `Der Radius wächst von ${fmt(n, 4)} m auf ${fmt(n + m / 10, 4)} m. Verdopple ihn.`,
      ),
    (n, m) =>
      problem(
        `Bei einem Rundbecken mit Durchmesser ${fmt(n * 2, 4)} m ist der Punkt P genau ${fmt(m / 2, 4)} m vom Mittelpunkt entfernt. Wie weit ist der nächste Rand von P entfernt?`,
        "Bestimme den Radius. Der kürzeste Weg geht vom Mittelpunkt aus durch P weiter.",
        "Restweg",
        "m",
        n - m / 2,
        `Der Radius beträgt ${fmt(n, 4)} m. Ziehe den Abstand von P zum Mittelpunkt ab.`,
      ),
  ],
  coords: [
    (n, m) =>
      problem(
        `Ein Rechteck hat die Ecken A(−${fmt(n, 4)}∣−1) und C(${fmt(m, 4)}∣2) gegenüber. Die Seiten verlaufen entlang der Gitterlinien. Wie groß ist der Flächeninhalt?`,
        "Lies Breite und Höhe als Abstände ab, auch über die Null.",
        "Fläche",
        "Kästchen",
        (n + m) * 3,
        `Die Breite beträgt ${fmt(n + m, 4)} und die Höhe drei Kästchen. Multipliziere beide Werte.`,
      ),
    (n, m) =>
      problem(
        `Ein Boot fährt von (−${fmt(n, 4)}∣2) erst waagrecht, dann senkrecht bis (1∣−${fmt(m, 4)}). Wie viele Felder fährt es insgesamt?`,
        "Zähle den waagrechten und den senkrechten Weg getrennt.",
        "Strecke",
        "Felder",
        n + m + 3,
        `Bis zur neuen x-Koordinate sind es ${fmt(n + 1, 4)} Felder. Nach unten kommen ${fmt(m + 2, 4)} dazu.`,
      ),
  ],
  solids: [
    (n, m) =>
      problem(
        `Du baust ${fmt(n, 4)} Würfel und ${fmt(m, 4)} Dreiecksprismen als getrennte Kantenmodelle. Jede Kante braucht einen Stab. Wie viele Stäbe brauchst du?`,
        "Zähle pro Prisma zwei Dreiecke und die verbindenden Kanten.",
        "Stäbe",
        "Stäbe",
        n * 12 + m * 9,
        `Die Würfel brauchen ${fmt(12 * n, 4)} Stäbe. Dazu kommen ${fmt(m, 4)} · 9 für die Prismen.`,
      ),
    (n, m) =>
      problem(
        `Du hast ${fmt(n * 8 + m * 5, 4)} Verbinder. Zuerst baust du ${fmt(m, 4)} Pyramiden mit quadratischer Grundfläche. Jede Ecke braucht einen Verbinder. Für wie viele Würfel reicht der Rest genau?`,
        "Zähle bei jeder Pyramide die Spitze mit. Jeder Würfel benötigt acht Verbinder.",
        "Würfel",
        "Würfel",
        n,
        `Die Pyramiden verbrauchen ${fmt(m * 5, 4)} Verbinder. Teile den Rest durch acht.`,
      ),
  ],
  "box-net": [
    (n, m) =>
      problem(
        `Aus ${fmt(4 * (n + 2 * m + 1), 4)} cm Draht formst du die zwölf Kanten eines Quaders. Länge ${fmt(n, 4)} cm, Breite ${fmt(m, 4)} cm. Welche Höhe bleibt?`,
        "Jede der drei Längen kommt viermal vor.",
        "Höhe",
        "cm",
        m + 1,
        `Ein Viertel des Drahts misst ${fmt(n + 2 * m + 1, 4)} cm. Ziehe Länge und Breite ab.`,
      ),
    (n, m) =>
      problem(
        `Ein Quadernetz hat vier Seitenwände im Streifen, abwechselnd ${fmt(n, 4)} cm und ${fmt(m, 4)} cm breit. Rechts brauchst du noch eine Klebelasche von 1,5 cm. Wie breit wird der Streifen insgesamt?`,
        "Jede der zwei Breiten kommt zweimal vor. Die Lasche zählt einmal.",
        "Breite",
        "cm",
        2 * (n + m) + 1.5,
        `Ein Paar misst ${fmt(n + m, 4)} cm. Nimm zwei Paare und addiere die Lasche.`,
      ),
  ],
  oblique: [
    (n) =>
      problem(
        `Im Schrägbild sind die vier Tiefenkanten eines Quaders zusammen ${fmt(2 * n, 4)} cm lang. Wie tief ist der echte Quader bei halber Zeichentiefe?`,
        "Teile die Gesamtlänge durch vier und mache die Verkürzung rückgängig.",
        "Tiefe",
        "cm",
        n,
        `Eine schräge Kante misst ${fmt(n / 2, 4)} cm. Verdopple die gezeichnete Länge.`,
      ),
    (n, m) =>
      problem(
        `Die Front eines Quaders ist ${fmt(n, 4)} cm breit und ${fmt(m, 4)} cm hoch. Die Tiefe misst ${fmt(n + 1, 4)} cm. Wie lang sind alle gezeichneten Kanten zusammen, auch die gestrichelten? Zeichne die Tiefe halbiert.`,
        "Zähle für jede Richtung vier Kanten. Verkürze nur die Tiefenkanten.",
        "Zeichnung",
        "cm",
        4 * (n + m) + 2 * (n + 1),
        `Eine Gruppe aus Breite, Höhe und halber Tiefe misst ${fmt(n + m + (n + 1) / 2, 4)} cm. Nimm vier Gruppen.`,
      ),
  ],
  "cube-net": [
    (n) =>
      problem(
        `Bei ${fmt(n, 4)} üblichen Spielwürfeln sind nur die vier Seitenflächen sichtbar. Oben und unten bleiben verdeckt. Wie viele Augen siehst du insgesamt?`,
        "Die sichtbaren Flächen bilden pro Würfel zwei Gegenpaare.",
        "Augen",
        "Augen",
        n * 14,
        `Ein Gegenpaar ergibt sieben. Du siehst ${fmt(n * 2, 4)} solche Paare.`,
      ),
    (n, m) =>
      problem(
        `Du schneidest ${fmt(n)} Würfelnetze aus je sechs Quadraten mit ${fmt(m)} cm Kantenlänge aus. Pro Netz treffen fünf Kantenpaare aufeinander. Wie viele Zentimeter lang sind alle Außenränder zusammen?`,
        "Jedes gemeinsame Kantenpaar nimmt zwei Kanten aus dem Außenrand.",
        "Gesamtlänge",
        "cm",
        14 * n * m,
        `Jedes Netz hat 6 · 4 − 2 · 5 = 14 freie Kanten. Multipliziere mit ${fmt(m)} cm und der Anzahl der Netze.`,
      ),
  ],
  "surface-net": [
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
  "contact-surface": [
    (n, m) =>
      problem(
        `Du klebst ${fmt(n, 4)} Würfel mit je ${fmt(m, 4)} cm Kantenlänge in einer geraden Reihe flächig zusammen. Wie groß ist die Außenfläche?`,
        "Es gibt eine Klebestelle weniger als Würfel. Jede verdeckt zwei Quadrate.",
        "Außen",
        "cm²",
        (4 * n + 2) * m * m,
        `Von ${fmt(6 * n, 4)} Flächen bleiben ${fmt(4 * n + 2, 4)} außen. Jede misst ${fmt(m * m, 4)} cm².`,
      ),
    (n, m) =>
      problem(
        `Zwei Kisten mit je ${fmt(2 * (n * m + 3 * n + 3 * m), 4)} cm² Oberfläche berühren sich auf einem Rechteck von ${fmt(n, 4)} cm mal ${fmt(m, 4)} cm. Welche Fläche bleibt außen?`,
        "Ziehe die Rechteckfläche bei jeder Kiste ab.",
        "Außen",
        "cm²",
        2 * (n * m + 3 * n + 3 * m) * 2 - 2 * n * m,
        `Die Berührung verdeckt zweimal ${fmt(n * m, 4)} cm². Ziehe das von der Summe beider Oberflächen ab.`,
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
        `Ein Tank enthält ${fmt(n, 4)} l und ${fmt(m * 100, 4)} ml. Nach der Abfüllung von 750 ml bleiben wie viele Kubikzentimeter übrig?`,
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
        `Ein würfelförmiger Behälter mit ${fmt(n, 4)} dm Innenkante ist randvoll. Sein Wasser kommt in einen Tank mit ${fmt(n * m, 4)} dm² Grundfläche gegossen. Wie hoch steht das Wasser? Der Tank ist anfangs leer.`,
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
        `Ein Becken ist ${fmt(m, 4)} m breit. Es ist auf ${fmt(n, 4)} m Länge 1 m tief und auf weiteren 2 m Länge 1,5 m tief. Wie viele Stunden dauert das Füllen mit 4 m³ pro Stunde?`,
        "Bestimme beide Teilvolumina und teile ihre Summe durch die Füllrate.",
        "Füllzeit",
        "h",
        (m * (n + 3)) / 4,
        `Die beiden Teile fassen ${fmt(n * m, 4)} m³ und ${fmt(3 * m, 4)} m³. Teile die Gesamtmenge durch vier.`,
      ),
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
  "cube-stacks": [
    (n, m) =>
      problem(
        `Vorne stehen Stapel der Höhen ${fmt(n, 4)} und 1. Hinten stehen ${fmt(m, 4)} und ${fmt(m + 1, 4)}. Wie viele Würfel sind von vorne ganz verdeckt? Schaue gerade auf den Bau.`,
        "Die kleinere Höhe einer Sichtlinie gibt die verdeckte Anzahl an.",
        "Verdeckt",
        "Würfel",
        Math.min(n, m) + 1,
        `Du hast ${fmt(n + 2 * m + 2, 4)} Würfel. Sichtbar sind links ${fmt(Math.max(n, m), 4)} und rechts ${fmt(m + 1, 4)} Würfel.`,
      ),
    (n, m) =>
      problem(
        `In der vorderen Reihe stehen Stapel der Höhen ${n} und 2. Hinten links steht ein Stapel der Höhe ${m}. Der Bau hat insgesamt ${n + 2 + 2 * m + 1} Würfel. Wie hoch ist der Stapel hinten rechts?`,
        "Ziehe die drei bekannten Stapelhöhen von der Gesamtzahl ab.",
        "Hinten rechts",
        "Würfel",
        m + 1,
        `Die drei bekannten Stapel enthalten ${n + 2 + m} Würfel. Alle übrigen stehen hinten rechts.`,
      ),
  ],
  chart: [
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
  "truncated-axis": [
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
  mean: [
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
  "inverse-volume": [
    (n, m) =>
      problem(
        `In einem Becken mit ${fmt(n, 4)} dm Länge und ${fmt(m, 4)} dm Breite stehen ${fmt(n * m * m, 4)} l Wasser. Wie hoch steht es in Zentimetern, wenn ${fmt(n * m, 4)} l dazukommen?`,
        "Addiere die Wassermengen. Teile durch die Grundfläche und rechne in Zentimeter um.",
        "Wasserstand",
        "cm",
        (m + 1) * 10,
        `Verteile ${fmt(n * m * (m + 1), 4)} dm³ auf ${fmt(n * m, 4)} dm². Multipliziere die Höhe in dm mit zehn.`,
      ),
    (n, m) =>
      problem(
        `Eine Kiste hat ein Volumen von ${fmt(n * m * (m + 1), 4)} dm³. Der Boden misst ${fmt(n, 4)} dm mal ${fmt(m, 4)} dm. Wie viel höher müsste sie bei gleichem Boden für das doppelte Volumen sein?`,
        "Berechne beide Höhen und bilde den Unterschied.",
        "Zusätzliche Höhe",
        "dm",
        m + 1,
        `Die alte Höhe beträgt ${fmt(m + 1, 4)} dm, die neue ${fmt(2 * m + 2, 4)} dm. Subtrahiere die alte von der neuen Höhe.`,
      ),
  ],
};
/** Even n keeps half portions integral. All measures terminate within four decimals. */
export function transfer(kind: string, index: number, rng: Rng): ExerciseTask {
  return problems[kind][index](rng.pick([4, 6, 8, 10]), rng.pick([2, 4, 5]));
}
