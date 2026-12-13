import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { fmt } from "../exercises/format";
import { badge, chain, lines, struktogramm, table, wrapLines, type Block } from "../lab/draw";
import { codePanel } from "../lab/labs-db";
import { euro } from "../lab/shop";
import { durchlaeufe, kapital, quadratLab, schleifeLab } from "../lab/labs-programming";
import { polygon, rect, text } from "../lab/svg";

/*
 * Lernbereich „Grundlagen der Softwareentwicklung“ (W LB 8, T LB 1, there
 * compulsory). Code examples use Python; the Struktogramme are language-free.
 */

function verdict(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

// ─── Problem analysieren, Struktogramm und PAP ───────────────────────────

function pap(): string {
  let svg = `<ellipse cx="80" cy="30" rx="44" ry="16" class="lab-fill-a" />` + text(80, 34, "Start", "lab-text-small", "middle");
  svg += polygon([{ x: 30, y: 60 }, { x: 140, y: 60 }, { x: 130, y: 88 }, { x: 20, y: 88 }], "lab-fill-c") + text(80, 78, "Eingabe x", "lab-text-small", "middle");
  svg += polygon([{ x: 80, y: 100 }, { x: 140, y: 125 }, { x: 80, y: 150 }, { x: 20, y: 125 }], "lab-fill-ok") + text(80, 129, "x > 0 ?", "lab-text-small", "middle");
  svg += rect(170, 112, 110, 28, "lab-fill-a") + text(225, 130, "Operation", "lab-text-small", "middle");
  return svg + lines(300, 40, ["Oval: Start / Ende", "Parallelogramm: Ein-/Ausgabe", "Raute: Verzweigung", "Rechteck: Operation", "Pfeile: Ablaufrichtung"], "lab-text-small", 20);
}

export const struktogramm_ = topic({
  id: "struktogramm",
  title: "Probleme analysieren und Abläufe darstellen",
  subtitle: "Algorithmus, EVA, Struktogramm und Programmablaufplan",
  why: "Bevor man programmiert, muss der Lösungsweg feststehen. Eine programmorientierte Darstellung macht ihn prüfbar und für alle lesbar.",
  workshop: "Werkstatt: Einen Ablauf darstellen",
  paragraphs: [
    "Ein <strong>Algorithmus</strong> ist eine endliche, eindeutige Folge ausführbarer Schritte, die ein Problem löst. Zur <strong>Analyse</strong> einer Problemstellung klärt man: Welche Daten werden eingegeben? Was soll ausgegeben werden? Welche Verarbeitung führt von der Eingabe zur Ausgabe (EVA)? Welche Sonderfälle gibt es?",
    "Das <strong>Struktogramm</strong> (Nassi-Shneiderman-Diagramm, DIN 66261) setzt Blöcke ineinander: Rechteck für eine <strong>Anweisung</strong>, Block mit Dreieck und den Ausgängen ja/nein für eine <strong>Verzweigung</strong>, Block mit Rahmen für eine <strong>Schleife</strong> (Bedingung oben: kopfgesteuert, unten: fußgesteuert). Weil Blöcke nur ineinander stehen können, entsteht automatisch ein strukturiertes Programm.",
    "Der <strong>Programmablaufplan</strong> (PAP, DIN 66001) zeigt den Ablauf mit Symbolen und Pfeilen: Oval für Start und Ende, Parallelogramm für Ein- und Ausgabe, Rechteck für Operationen, Raute für Verzweigungen. Beide Darstellungen sind unabhängig von der Programmiersprache und werden anschließend in Code übertragen.",
  ],
  example:
    "<p>Problem: Bremsweg eines Autos. Eingabe: Geschwindigkeit v in km/h. Verarbeitung: Faustformel Bremsweg = (v : 10)². Ausgabe: Bremsweg in m. Sonderfall: v &lt; 0 ist ungültig.</p><pre><code>v = float(input(\"Geschwindigkeit in km/h: \"))\nif v &lt; 0:\n    print(\"Ungültige Eingabe\")\nelse:\n    print(\"Bremsweg:\", (v / 10) ** 2, \"m\")</code></pre>",
  rule:
    "Erst analysieren (Eingabe, Verarbeitung, Ausgabe, Sonderfälle), dann den Ablauf als Struktogramm oder PAP darstellen, dann programmieren. Bausteine: Anweisung, Verzweigung, Schleife.",
  terms: [
    ["Algorithmus", "endliche, eindeutige Folge ausführbarer Schritte zur Lösung eines Problems."],
    ["Struktogramm", "Nassi-Shneiderman-Diagramm aus Anweisungs-, Verzweigungs- und Schleifenblöcken."],
    ["Programmablaufplan", "Ablaufdiagramm mit Oval, Parallelogramm, Rechteck, Raute und Pfeilen."],
  ],
  quiz: [
    "Welches Symbol steht im Programmablaufplan für eine Verzweigung?",
    "die Raute",
    "das Parallelogramm",
    "das Oval",
    "Die Raute enthält die Bedingung und hat zwei Ausgänge; das Parallelogramm steht für Ein- und Ausgabe, das Oval für Start und Ende.",
  ],
  stations: [
    {
      goal: "Ordne die Schritte für „Bruttopreis berechnen“ nach dem EVA-Prinzip.",
      options: ["Ausgabe Brutto → Eingabe Netto → Brutto ← Netto · 1,19", "Eingabe Netto → Brutto ← Netto · 1,19 → Ausgabe Brutto", "Brutto ← Netto · 1,19 → Ausgabe Brutto → Eingabe Netto"],
      outcomes: [
        "Die Ausgabe kommt, bevor es etwas zum Ausgeben gibt.",
        "Richtig: Eingabe, Verarbeitung, Ausgabe.",
        "Gerechnet wird mit einem Netto, das noch nicht eingegeben ist.",
      ],
      success: 1,
      draw: (choice) => {
        const steps = [["Ausgabe Brutto", "Eingabe Netto", "Brutto ← Netto · 1,19"], ["Eingabe Netto", "Brutto ← Netto · 1,19", "Ausgabe Brutto"], ["Brutto ← Netto · 1,19", "Ausgabe Brutto", "Eingabe Netto"]][choice];
        return struktogramm(16, 10, 300, steps.map((t) => ({ kind: "do" as const, text: t, on: choice === 1 }))) +
          chain(16, 100, ["E", "V", "A"], choice === 1 ? 2 : -1, 300, choice === 1 ? 2 : -1) + verdict(170, ["Falsche Reihenfolge.", "EVA eingehalten.", "Falsche Reihenfolge."][choice], choice === 1);
      },
    },
    {
      goal: "Wähle das PAP-Symbol für die Eingabe einer Zahl.",
      options: ["Raute", "Parallelogramm", "Oval"],
      outcomes: [
        "Die Raute steht für eine Verzweigung.",
        "Richtig: Ein- und Ausgaben stehen im Parallelogramm.",
        "Das Oval markiert Start und Ende.",
      ],
      success: 1,
      draw: (choice) => pap() + verdict(180, ["Raute = Verzweigung.", "Parallelogramm = Ein-/Ausgabe.", "Oval = Start/Ende."][choice], choice === 1),
    },
    {
      goal: "Ein Programm soll eine Eingabe so lange wiederholen, bis sie gültig ist. Welche Schleife passt?",
      options: ["Zählschleife mit 3 Durchläufen", "kopfgesteuerte Schleife ohne vorherige Eingabe", "fußgesteuerte Schleife: erst eingeben, dann prüfen"],
      outcomes: [
        "Nach drei falschen Eingaben ginge das Programm mit einem ungültigen Wert weiter.",
        "Die Bedingung prüft einen Wert, der noch gar nicht eingegeben wurde.",
        "Richtig: Der Rumpf läuft mindestens einmal; geprüft wird danach.",
      ],
      success: 2,
      draw: (choice) => {
        const blocks: Block[][] = [
          [{ kind: "loop", head: "wiederhole 3-mal", body: [{ kind: "do", text: "Eingabe alter" }] }],
          [{ kind: "loop", head: "solange alter < 0", body: [{ kind: "do", text: "Eingabe alter" }] }],
          [{ kind: "loop", head: "solange alter < 0", foot: true, on: true, body: [{ kind: "do", text: "Eingabe alter", on: true }] }],
        ];
        return struktogramm(16, 10, 300, blocks[choice]) + verdict(110, ["Feste Anzahl passt nicht.", "alter ist vor der Prüfung unbekannt.", "Fußgesteuert: mindestens ein Durchlauf."][choice], choice === 2);
      },
    },
  ],
  guided: [
    ["Wofür steht EVA?", "Eingabe, Verarbeitung, Ausgabe", "Entwurf, Version, Abgabe", "Ereignis, Variable, Anweisung", "Das Grundschema jeder Datenverarbeitung.", "Was passiert mit Daten?"],
    ["Welche Eigenschaft muss ein Algorithmus haben?", "Er endet nach endlich vielen eindeutigen Schritten.", "Er muss in Python geschrieben sein.", "Er muss mindestens eine Schleife enthalten.", "Endlich, eindeutig, ausführbar.", "Was, wenn er nie endet?"],
    ["Wo steht bei einer kopfgesteuerten Schleife im Struktogramm die Bedingung?", "oben, vor dem Schleifenrumpf", "unten, nach dem Rumpf", "gar nicht", "Kopfgesteuert: erst prüfen, dann ausführen.", "Kopf = oben."],
    ["Welches Symbol hat der Programmablaufplan für Start und Ende?", "Oval", "Raute", "Rechteck", "Start und Ende sind abgerundet.", "Rund …"],
  ],
  transfer: [
    ["Ein Programm soll den Zinseszins für eine Anlage berechnen. Was sind die Eingaben?", "Startkapital, Zinssatz und Laufzeit", "nur das Endkapital", "die Ausgabe des Programms", "Die Eingaben sind die bekannten Größen, aus denen gerechnet wird.", "Was muss man wissen, um zu rechnen?"],
    ["Eine Kollegin beschreibt einen Ablauf in einem langen Fließtext. Warum ist ein Struktogramm besser für die Umsetzung?", "Es zeigt Verzweigungen und Schleifen eindeutig und sprachunabhängig.", "Es ist kürzer zu tippen.", "Es läuft direkt auf dem Computer.", "Programmorientierte Darstellungen machen den Ablauf eindeutig.", "Was ist im Fließtext oft mehrdeutig?"],
    ["Bei der Analyse eines Ticketautomaten: Welcher Sonderfall muss in den Ablauf?", "zu wenig Geld eingeworfen", "die Farbe des Automaten", "der Name des Herstellers", "Sonderfälle sind Eingaben, die besonders behandelt werden müssen.", "Was kann schiefgehen?"],
    ["Ein Programm soll für 30 Schüler jeweils die Note eingeben. Welche Schleife passt?", "eine Zählschleife mit 30 Durchläufen", "eine fußgesteuerte Schleife ohne Zähler", "keine Schleife, 30 Anweisungen", "Die Anzahl ist vorher bekannt.", "Ist die Zahl der Wiederholungen bekannt?"],
  ],
});

// ─── Datentypen, Zuweisung, Operatoren ───────────────────────────────────

export const datentypen = topic({
  id: "datentypen",
  title: "Variablen, Datentypen und Operatoren",
  subtitle: "Zuweisung, Rechnen, Ein- und Ausgabe",
  why: "Jeder Wert im Programm hat einen Datentyp. Wer ihn kennt, vermeidet Fehler wie 2 + 3 = „23“ oder Kartons mit 4,17 Flaschen.",
  workshop: "Werkstatt: Werte, Typen und Operatoren",
  paragraphs: [
    "Eine <strong>Variable</strong> ist ein benannter Speicherplatz. Die <strong>Zuweisung</strong> <code>x = x + 1</code> rechnet rechts und speichert das Ergebnis links; sie ist keine Gleichung. Zum Vergleichen schreibt man <code>==</code>.",
    "Einfache <strong>Datentypen</strong>: ganze Zahlen (<code>int</code>), Kommazahlen (<code>float</code>, in Java <code>double</code>), Wahrheitswerte (<code>bool</code>: True/False) und Text (<code>str</code>, in Java <code>String</code>, einzelne Zeichen <code>char</code>). Operationen hängen vom Typ ab: <code>/</code> liefert eine Kommazahl, <code>//</code> die ganzzahlige Division (Python; in Java <code>/</code> bei zwei <code>int</code>), <code>%</code> den Rest. Vergleiche liefern <code>bool</code>, logische Operatoren sind <code>and</code>, <code>or</code>, <code>not</code>.",
    "<strong>Ein- und Ausgabe</strong>: <code>input()</code> liefert immer Text. Wer damit rechnen will, wandelt um: <code>int(input())</code> oder <code>float(input())</code>. Sonst ergibt <code>\"2\" + \"3\"</code> den Text „23“. <code>print()</code> gibt Werte aus.",
  ],
  example:
    "<pre><code>flaschen = int(input(\"Flaschen: \"))   # Eingabe: 50\nkartons = flaschen // 12             # 4 volle Kartons\nrest = flaschen % 12                 # 2 Flaschen übrig\nprint(kartons, \"Kartons,\", rest, \"Flaschen übrig\")</code></pre><p>Mit <code>/</code> käme 4,1666… heraus: richtig gerechnet, aber falsche Antwort auf die Frage.</p>",
  rule:
    "Zuweisung: rechts berechnen, links speichern. int, float, bool und str verhalten sich verschieden; // liefert ganze Teile, % den Rest. input() liefert Text und muss zum Rechnen umgewandelt werden.",
  terms: [
    ["Zuweisung", "x = Ausdruck: Wert berechnen und in der Variablen speichern."],
    ["Ganzzahlige Division und Rest", "17 // 5 = 3 und 17 % 5 = 2."],
    ["Typumwandlung", "int(), float(), str() wandeln einen Wert in einen anderen Datentyp um."],
  ],
  quiz: [
    "Welchen Wert hat x nach x = 7, dann x = x * 2 + 1?",
    "15",
    "7",
    "21",
    "Rechts wird mit dem alten Wert gerechnet: 7 · 2 + 1 = 15. Das Ergebnis ersetzt den alten Wert.",
  ],
  stations: [
    {
      goal: "Wähle den Datentyp für die Anzahl der Schülerinnen und Schüler einer Klasse.",
      options: ["float", "int", "str"],
      outcomes: [
        "Möglich, aber 27,0 Schüler ist unsinnig; Kommazahlen haben Rundungsfehler.",
        "Richtig: Anzahlen sind ganze Zahlen.",
        "Mit Text kann man nicht rechnen: \"27\" + 1 ist ein Fehler.",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 10, 488, [["anzahl = 27.0", "anzahl = 27", "anzahl = \"27\""][choice], "anzahl = anzahl + 1", "print(anzahl)"]) +
        table(16, 90, "Speicher", ["Variable", "Typ", "Wert"], [["anzahl", ["float", "int", "str"][choice], ["28.0", "28", "Fehler"][choice]]], { widths: [100, 80, 100], bad: choice === 1 ? [] : [[0, 2]] }) +
        verdict(170, ["Unnötige Kommastelle.", "Ganze Zahl für eine Anzahl.", "Text lässt sich nicht addieren."][choice], choice === 1),
    },
    {
      goal: "Das Alter wird eingegeben; das Programm soll das Alter im nächsten Jahr ausgeben.",
      options: ["alter = input(); print(alter + 1)", "alter = int(input()); print(alter + 1)", "alter = input(); print(alter + \"1\")"],
      outcomes: [
        "Fehler: Text und Zahl lassen sich nicht addieren.",
        "Richtig: Die Eingabe wird in eine ganze Zahl umgewandelt.",
        "Ausgabe „171“ statt 18: Texte werden aneinandergehängt.",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 10, 488, [["alter = input(\"Alter: \")", "alter = int(input(\"Alter: \"))", "alter = input(\"Alter: \")"][choice], ["print(alter + 1)", "print(alter + 1)", "print(alter + \"1\")"][choice]]) +
        text(16, 90, `Eingabe: 17   Ausgabe: ${["TypeError", "18", "171"][choice]}`, `lab-text lab-code ${choice === 1 ? "lab-text-ok" : "lab-text-bad"}`) +
        verdict(120, ["Typfehler.", "Typumwandlung mit int().", "Verkettung statt Addition."][choice], choice === 1),
    },
    {
      goal: "Berechne, wie viele volle Kartons zu 12 Flaschen 50 Flaschen füllen.",
      options: ["50 / 12", "50 // 12", "50 % 12"],
      outcomes: [
        "4,1666…: Teilkartons gibt es nicht.",
        "Richtig: 4 volle Kartons.",
        "2: Das ist der Rest, nicht die Zahl der Kartons.",
      ],
      success: 1,
      draw: (choice) =>
        Array.from({ length: 5 }, (_, k) => {
          const full = k < 4;
          const tone = choice === 1 ? (full ? "lab-fill-ok" : "lab-shape") : choice === 2 ? (full ? "lab-shape" : "lab-fill-b") : "lab-fill-a";
          return rect(16 + k * 96, 20, 86, 60, tone, 'rx="6"') + text(59 + k * 96, 56, full ? "12" : "2", "lab-text", "middle");
        }).join("") + text(16, 110, `Ergebnis: ${["4,1666…", "4", "2"][choice]}`, "lab-text lab-text-strong") + verdict(130, ["Kommazahl statt Kartons.", "Ganzzahlige Division.", "Rest statt Anzahl."][choice], choice === 1),
    },
  ],
  numeric: [
    numeric("operatoren", (rng, level) => {
      if (level === 1) {
        const x0 = rng.int(2, 9);
        const m = rng.int(2, 4);
        const a = rng.int(1, 6);
        const x1 = x0 * m + a;
        const x2 = x1 - x0;
        return {
          prompt: `Welchen Wert hat <code>x</code> am Ende? <code>x = ${x0}</code>, dann <code>y = x</code>, dann <code>x = x * ${m} + ${a}</code>, dann <code>x = x - y</code>.`,
          given: [],
          formulaHint: "Gehe Zeile für Zeile vor und notiere nach jeder Zuweisung die aktuellen Werte. y behält den alten Wert von x.",
          fields: [numberField("x =", x2, "", 0, [{ value: x1, hint: "Die letzte Zeile zieht noch y ab." }, { value: 0, hint: "y wurde vor der Änderung von x gespeichert und hat den alten Wert behalten." }])],
          steps: [`x = ${x0}, y = ${x0}`, `x = ${x0} · ${m} + ${a} = ${x1}`, `<strong>x = ${x1} − ${x0} = ${x2}</strong>`],
        };
      }
      const teile = rng.int(40, 140);
      const pack = rng.pick([6, 8, 12, 24]);
      return {
        prompt: `Ein Versand packt ${teile} Artikel in Kartons zu je ${pack} Stück. Das Programm gibt <code>${teile} // ${pack}</code> volle Kartons und <code>${teile} % ${pack}</code> übrige Artikel aus. Wie viele Kartons braucht man insgesamt, wenn die übrigen Artikel einen eigenen Karton bekommen?`,
        given: [],
        fields: [numberField("Kartons =", Math.ceil(teile / pack), "", 0, [{ value: Math.floor(teile / pack), hint: "Das sind nur die vollen Kartons. Für einen Rest größer als 0 kommt ein Karton dazu." }])],
        steps: [`${teile} // ${pack} = ${Math.floor(teile / pack)}`, `${teile} % ${pack} = ${teile % pack}`, `<strong>${Math.ceil(teile / pack)} Kartons</strong>`],
      };
    }),
  ],
  guided: [
    ["Welcher Datentyp passt zu „Ist das Mitglied volljährig?“", "bool", "float", "str", "Wahrheitswerte haben genau zwei Werte: True oder False.", "Ja oder nein …"],
    ["Was ergibt 17 % 5?", "2", "3", "3,4", "17 = 3 · 5 + 2; % liefert den Rest.", "Rest der Division …"],
    ["Was liefert input() in Python?", "immer einen Text", "immer eine ganze Zahl", "den Datentyp, den der Nutzer wählt", "Zum Rechnen muss man umwandeln.", "Was tippt man auf der Tastatur?"],
    ["Was ist der Unterschied zwischen = und ==?", "= weist zu, == vergleicht", "beide vergleichen", "beide weisen zu", "x = 5 speichert, x == 5 prüft.", "Speichern oder prüfen?"],
  ],
  transfer: [
    ["Ein Programm addiert zwei eingegebene Zahlen 4 und 5 und gibt „45“ aus. Was ist der Fehler?", "Die Eingaben wurden nicht in Zahlen umgewandelt.", "Der Computer kann nicht addieren.", "Die Variablen haben zu lange Namen.", "Texte werden mit + aneinandergehängt.", "Welchen Typ liefert input()?"],
    ["Aus Sekunden sollen Minuten und Sekunden werden, z. B. 135 s. Welche Operatoren?", "135 // 60 = 2 Minuten und 135 % 60 = 15 Sekunden", "135 / 60 = 2,25 Minuten", "135 * 60", "Ganzzahlige Division und Rest zerlegen die Zeit.", "Volle Minuten und Rest …"],
    ["Ein Preis wird als float gespeichert: 0,1 + 0,2 ergibt 0,30000000000000004. Was ist die Ursache?", "Kommazahlen werden im Binärsystem nur näherungsweise gespeichert.", "Der Prozessor ist defekt.", "float kann nur ganze Zahlen.", "Für Geldbeträge rundet man oder rechnet in Cent.", "Wie speichert ein Computer Kommazahlen?"],
    ["Welche Bedingung prüft „Alter mindestens 16 und höchstens 18“?", "alter >= 16 and alter <= 18", "alter >= 16 or alter <= 18", "alter = 16 and 18", "Beide Teilbedingungen müssen gelten: and.", "Muss beides gelten?"],
  ],
});

// ─── Verzweigungen ───────────────────────────────────────────────────────

export const verzweigung = topic({
  id: "verzweigung",
  title: "Verzweigungen",
  subtitle: "Ein-, Zwei- und Mehrfachverzweigung am Beispiel der quadratischen Gleichung",
  why: "Programme müssen auf verschiedene Fälle verschieden reagieren. Vergessene Fälle sind eine der häufigsten Fehlerquellen.",
  workshop: "Werkstatt: Welcher Zweig läuft?",
  paragraphs: [
    "Eine <strong>einseitige Verzweigung</strong> führt Anweisungen nur aus, wenn die Bedingung wahr ist (<code>if</code>). Die <strong>zweiseitige Verzweigung</strong> hat einen Sonst-Zweig (<code>if … else</code>). Die <strong>Mehrfachverzweigung</strong> unterscheidet mehrere Fälle (<code>if … elif … else</code>, in Java <code>else if</code> oder <code>switch</code>); geprüft wird von oben nach unten, der erste wahre Fall gewinnt.",
    "Beispiel quadratische Gleichung a · x² + b · x + c = 0: Für a ≠ 0 entscheidet die <strong>Diskriminante</strong> D = b² − 4ac: D &gt; 0 zwei Lösungen, D = 0 eine Lösung, D &lt; 0 keine reelle Lösung. Für a = 0 ist es keine quadratische Gleichung; diesen Sonderfall muss das Programm zuerst abfangen, sonst teilt es durch 0.",
    "Bedingungen verbinden sich mit <code>and</code>, <code>or</code> und <code>not</code>. Bei Grenzen ist genau zu klären, ob <code>&lt;</code> oder <code>&lt;=</code> gemeint ist.",
  ],
  example:
    "<pre><code>d = b**2 - 4*a*c\nif d &gt; 0:\n    print(\"zwei Lösungen\")\nelif d == 0:\n    print(\"eine Lösung:\", -b / (2*a))\nelse:\n    print(\"keine reelle Lösung\")</code></pre><p>Für x² − 4 = 0 (a = 1, b = 0, c = −4) ist D = 16 &gt; 0: x₁ = −2, x₂ = 2.</p>",
  rule:
    "if: ein Fall; if … else: zwei Fälle; if … elif … else: mehrere Fälle, der erste wahre gewinnt. Sonderfälle (a = 0) zuerst abfangen, Grenzen (<, ≤) genau festlegen.",
  terms: [
    ["Zweiseitige Verzweigung", "if Bedingung: … else: …"],
    ["Mehrfachverzweigung", "if … elif … else bzw. switch; der erste zutreffende Fall wird ausgeführt."],
    ["Diskriminante", "D = b² − 4ac entscheidet über die Zahl der Lösungen."],
  ],
  quiz: [
    "Für 2x² + 4x + 2 = 0 berechnet das Programm D. Welcher Zweig läuft?",
    "„eine Lösung“, weil D = 16 − 16 = 0",
    "„zwei Lösungen“, weil D = 16",
    "„keine reelle Lösung“, weil D < 0",
    "D = 4² − 4 · 2 · 2 = 0; also läuft der Zweig für genau eine Lösung (x = −1).",
  ],
  lab: quadratLab(),
  numeric: [
    numeric("verzweigung", (rng, level) => {
      if (level === 1) {
        const a = rng.pick([1, 2, -1]);
        const b = rng.int(-6, 6);
        const c = rng.int(-5, 5);
        const d = b * b - 4 * a * c;
        return {
          prompt: `Welchen Wert berechnet <code>d = b**2 - 4*a*c</code> für a = ${fmt(a, 0)}, b = ${fmt(b, 0)}, c = ${fmt(c, 0)}?`,
          given: [`a = ${fmt(a, 0)}`, `b = ${fmt(b, 0)}`, `c = ${fmt(c, 0)}`],
          formulaHint: "D = b² − 4 · a · c; achte auf die Vorzeichen.",
          fields: [numberField("D =", d, "", 0, [{ value: b * b + 4 * a * c, hint: "Vorzeichenfehler: Es heißt minus 4ac." }])],
          steps: [`b² = ${fmt(b * b, 0)}`, `4 · a · c = ${fmt(4 * a * c, 0)}`, `<strong>D = ${fmt(d, 0)}</strong>`],
        };
      }
      const wert = rng.pick([18, 35, 49.99, 50, 72, 120]);
      const express = rng.next() < 0.5;
      const kosten = (wert >= 50 ? 0 : 4.9) + (express ? 5 : 0);
      return {
        prompt: `Ein Shop berechnet Versandkosten: <code>if wert &gt;= 50: kosten = 0</code>, sonst 4,90 €; bei Expressversand kommen 5 € hinzu. Bestellwert ${euro(wert)} €, ${express ? "mit" : "ohne"} Express. Welche Versandkosten gibt das Programm aus?`,
        given: [],
        fields: [numberField("Versand =", kosten, "€", 2, [{ value: (wert > 50 ? 0 : 4.9) + (express ? 5 : 0), hint: "Grenze genau lesen: >= 50 schließt 50 € ein." }])],
        steps: [`Bedingung wert >= 50: ${wert >= 50 ? "wahr" : "falsch"}`, express ? "Express: + 5 €" : "kein Express", `<strong>${euro(kosten)} €</strong>`],
      };
    }),
  ],
  guided: [
    ["Welche Verzweigung braucht man für „Wenn es regnet, nimm einen Schirm mit“?", "einseitig (if ohne else)", "zweiseitig (if … else)", "Mehrfachverzweigung", "Nur im wahren Fall passiert etwas.", "Gibt es einen Sonst-Fall?"],
    ["Notenstufen 1 bis 6 aus Punkten: Welche Struktur passt?", "Mehrfachverzweigung (if … elif … else)", "einseitige Verzweigung", "Zählschleife", "Mehrere Fälle werden nacheinander geprüft.", "Wie viele Fälle gibt es?"],
    ["D = −8. Welche Ausgabe macht das Programm zur quadratischen Gleichung?", "keine reelle Lösung", "zwei Lösungen", "eine Lösung", "D < 0: keine reelle Lösung.", "Vorzeichen von D …"],
    ["Warum prüft das Programm a = 0 vor der Lösungsformel?", "Sonst würde durch 2 · a = 0 geteilt.", "Weil a immer 0 ist.", "Weil die Diskriminante dann positiv wird.", "Sonderfälle zuerst abfangen.", "Was steht im Nenner der Lösungsformel?"],
  ],
  transfer: [
    ["Rabatt: ab 100 € 5 %, ab 500 € 10 %. Ein Programm prüft erst „ab 100“, dann „ab 500“ (elif). Was passiert bei 600 €?", "Es gibt nur 5 %, weil der erste wahre Fall gewinnt.", "Es gibt 15 %.", "Es gibt 10 %.", "Bei elif endet die Prüfung beim ersten wahren Fall; die größere Grenze muss zuerst stehen.", "Welcher Fall wird zuerst geprüft?"],
    ["Ein Parkhaus: erste Stunde frei, danach 2 € je angefangene Stunde. Welche Bedingung prüft „erste Stunde frei“?", "minuten <= 60", "minuten < 0", "minuten == 60", "Bis einschließlich 60 Minuten kostet es nichts.", "Sind genau 60 Minuten noch frei?"],
    ["Ein Programm soll Eingaben außerhalb 0 bis 100 abweisen. Welche Bedingung erkennt ungültige Werte?", "wert < 0 or wert > 100", "wert < 0 and wert > 100", "wert >= 0 and wert <= 100", "Eine von beiden Grenzen verletzt genügt: or.", "Kann ein Wert zugleich kleiner 0 und größer 100 sein?"],
    ["Ein Notenprogramm gibt für 0 Punkte keine Note aus. Was fehlt wahrscheinlich?", "ein else-Zweig bzw. der Fall für 0 Punkte", "eine Schleife", "ein zweites print", "Vergessene Fälle führen zu fehlenden Ausgaben.", "Welcher Fall ist nicht abgedeckt?"],
  ],
});

// ─── Schleifen ───────────────────────────────────────────────────────────

export const schleifen = topic({
  id: "schleifen",
  title: "Schleifen",
  subtitle: "Zählschleife, kopf- und fußgesteuerte Schleife, Zinseszins",
  why: "Schleifen lassen den Computer das tun, was er am besten kann: dieselben Schritte sehr oft und fehlerfrei wiederholen.",
  workshop: "Werkstatt: Die Zinseszins-Schleife",
  paragraphs: [
    "Die <strong>Zählschleife</strong> wiederholt eine feste Anzahl von Malen: <code>for i in range(1, 11)</code> läuft mit i = 1 bis 10. Die <strong>bedingungsgesteuerte Schleife</strong> läuft, solange eine Bedingung gilt: <strong>kopfgesteuert</strong> (<code>while</code>, Prüfung vor jedem Durchlauf, eventuell kein Durchlauf) oder <strong>fußgesteuert</strong> (<code>do … while</code> in Java, Prüfung nach dem Durchlauf, mindestens ein Durchlauf).",
    "Typische Muster: Summieren (<code>summe = summe + wert</code>), Zählen (<code>anzahl = anzahl + 1</code>) und Fortschreiben eines Werts (<code>kapital = kapital * 1.05</code>). Damit eine bedingungsgesteuerte Schleife endet, muss der Rumpf die Bedingung verändern; sonst entsteht eine <strong>Endlosschleife</strong>.",
    "Ein <strong>Ablaufprotokoll</strong> (Trace-Tabelle) notiert nach jedem Durchlauf die Werte der Variablen und das Ergebnis der Bedingung. So prüft man, ob die Schleife genau so oft läuft wie gewollt.",
  ],
  example:
    "<pre><code>kapital = 1000\njahre = 0\nwhile kapital &lt; 2000:\n    kapital = kapital * 1.05\n    jahre = jahre + 1\nprint(jahre)</code></pre><p>Nach 14 Durchläufen sind es 1 979,93 €, die Bedingung ist noch wahr; nach 15 Durchläufen 2 078,93 €, die Bedingung ist falsch: Ausgabe 15.</p>",
  rule:
    "Zählschleife: Anzahl bekannt. Kopfgesteuert: prüfen, dann ausführen. Fußgesteuert: ausführen, dann prüfen, mindestens einmal. Der Rumpf muss die Bedingung irgendwann falsch machen.",
  terms: [
    ["Zählschleife", "for i in range(start, ende): feste Zahl von Durchläufen."],
    ["Kopfgesteuerte Schleife", "while Bedingung: Prüfung vor jedem Durchlauf."],
    ["Endlosschleife", "Schleife, deren Bedingung nie falsch wird."],
  ],
  quiz: [
    "Wie oft läuft der Rumpf von for i in range(3, 8)?",
    "5-mal",
    "8-mal",
    "6-mal",
    "range(3, 8) liefert 3, 4, 5, 6, 7; die Obergrenze 8 gehört nicht dazu.",
  ],
  lab: schleifeLab(),
  numeric: [
    numeric("schleife", (rng, level) => {
      if (level === 1) {
        const n = rng.int(4, 12);
        const summe = (n * (n + 1)) / 2;
        return {
          prompt: `Welchen Wert hat <code>summe</code> nach <code>summe = 0</code> und <code>for i in range(1, ${n + 1}): summe = summe + i</code>?`,
          given: [`i läuft von 1 bis ${n}`],
          formulaHint: "Schreibe das Ablaufprotokoll oder addiere 1 + 2 + … + n.",
          fields: [numberField("summe =", summe, "", 0, [{ value: summe + n + 1, hint: "range(1, n + 1) endet bei n; die Obergrenze gehört nicht dazu." }, { value: summe - n, hint: "Der letzte Wert n wird noch addiert." }])],
          steps: [`i = 1, 2, …, ${n}`, `1 + 2 + … + ${n}`, `<strong>${summe}</strong>`],
        };
      }
      const p = rng.int(2, 9);
      const faktor = rng.pick([1.5, 2]);
      const n = durchlaeufe(p, faktor);
      return {
        prompt: `Ein Sparplan: <code>kapital = 1000</code>, <code>jahre = 0</code>, <code>while kapital &lt; ${fmt(1000 * faktor, 0)}: kapital = kapital * ${fmt(1 + p / 100, 2)}; jahre = jahre + 1</code>. Welchen Wert gibt <code>print(jahre)</code> aus?`,
        given: [],
        fields: [numberField("jahre =", n, "", 0, [{ value: n - 1, hint: `Nach ${n - 1} Jahren ist das Kapital noch unter dem Ziel; es folgt ein weiterer Durchlauf.` }])],
        steps: [`Nach ${n - 1} Jahren: ${fmt(kapital(p, n - 1), 2)} € &lt; ${fmt(1000 * faktor, 0)} €`, `Nach ${n} Jahren: ${fmt(kapital(p, n), 2)} € – Bedingung falsch`, `<strong>${n}</strong>`],
      };
    }),
  ],
  guided: [
    ["Welche Schleife läuft mindestens einmal?", "die fußgesteuerte Schleife", "die kopfgesteuerte Schleife", "jede Zählschleife", "Die Bedingung wird erst nach dem Rumpf geprüft.", "Wann wird geprüft?"],
    ["Was fehlt in while x < 10: print(x), wenn x vorher 0 ist?", "eine Anweisung, die x erhöht", "ein zweites print", "ein else-Zweig", "Ohne Änderung von x bleibt die Bedingung wahr: Endlosschleife.", "Ändert sich x im Rumpf?"],
    ["Welche Schleife passt, wenn die Zahl der Wiederholungen vorher feststeht?", "die Zählschleife", "die fußgesteuerte Schleife", "gar keine", "for mit bekannter Anzahl.", "Weiß man vorher, wie oft?"],
    ["Wofür dient ein Ablaufprotokoll?", "um nach jedem Durchlauf die Variablenwerte nachzuvollziehen", "um das Programm schneller zu machen", "um Kommentare zu ersetzen", "Trace-Tabellen machen Schleifen nachprüfbar.", "Was notiert man?"],
  ],
  transfer: [
    ["Ein Programm soll so lange Messwerte einlesen, bis −1 eingegeben wird, und dann den Durchschnitt ausgeben. Welche Schleife?", "eine bedingungsgesteuerte Schleife mit Abbruch bei −1", "eine Zählschleife mit 10 Durchläufen", "keine Schleife", "Die Anzahl ist vorher unbekannt.", "Weiß man vorher, wie viele Werte kommen?"],
    ["Eine Schleife soll 1 + 2 + … + 100 berechnen, liefert aber 4 950. Was ist falsch?", "Sie endet bei 99, z. B. range(1, 100).", "Sie beginnt bei 0.", "Die Variable heißt falsch.", "4 950 = 1 + … + 99; die Obergrenze von range gehört nicht dazu.", "Welcher Summand fehlt?"],
    ["Eine Bakterienkultur verdoppelt sich stündlich. Ein Programm soll ausgeben, nach wie vielen Stunden 1 Million erreicht ist. Welches Muster?", "while anzahl < 1000000: anzahl = anzahl * 2; stunden = stunden + 1", "for i in range(1000000): anzahl = anzahl + 2", "if anzahl < 1000000: stunden = 1", "Fortschreiben und Zählen bis zur Bedingung.", "Bekannt ist das Ziel, nicht die Zahl der Durchläufe."],
    ["Warum kann eine kopfgesteuerte Schleife gar nicht durchlaufen werden?", "Wenn die Bedingung schon vor dem ersten Durchlauf falsch ist.", "Wenn der Rumpf zu lang ist.", "Das ist unmöglich.", "Kopfgesteuert prüft zuerst.", "Was passiert bei kapital = 3000 und while kapital < 2000?"],
  ],
});

// ─── Lesbarkeit und Testen ───────────────────────────────────────────────

const RABATT_CODE = [
  "def rabatt(betrag):",
  "    # Ab 100 Euro gibt es laut AGB 5 % Rabatt.",
  "    if betrag >= 100:",
  "        return betrag * 0.05",
  "    return 0",
];

export const testen = topic({
  id: "testen",
  title: "Lesbarer Code und Testfälle",
  subtitle: "Kommentieren, strukturieren und mit Grenzwerten testen",
  why: "Code wird öfter gelesen als geschrieben, und jeder Fehler, den ein Test findet, erreicht keinen Kunden.",
  workshop: "Werkstatt: Testfälle für den Rabatt",
  paragraphs: [
    "<strong>Übersichtlicher Code</strong> nutzt sprechende Namen (<code>bruttopreis</code> statt <code>x</code>), einheitliche Einrückung, kurze Abschnitte und <strong>Kommentare</strong>, die erklären, <em>warum</em> etwas geschieht (Geschäftsregel, Formel, Quelle), nicht was ohnehin dasteht. Ein Kommentar am Anfang beschreibt Zweck, Eingaben und Ausgabe. So bleibt ein Programm lesbar und wiederverwendbar.",
    "Ein <strong>Testfall</strong> besteht aus Eingabe, erwartetem Ergebnis und tatsächlichem Ergebnis. Man wählt Testfälle aus <strong>Äquivalenzklassen</strong> (Eingaben, die gleich behandelt werden sollen, z. B. „unter 100 €“ und „ab 100 €“) und an den <strong>Grenzwerten</strong> (99,99 €, 100 €, 100,01 €), denn dort passieren die meisten Fehler. Dazu kommen ungültige Eingaben (negativer Betrag, Text).",
    "Das <strong>Testprotokoll</strong> hält jeden Testfall fest. Weicht das tatsächliche vom erwarteten Ergebnis ab, wird der Fehler gesucht, korrigiert und der Test wiederholt. Tests prüfen das Programm gegen die ursprüngliche Problemstellung, nicht gegen das, was der Code zufällig tut.",
  ],
  example:
    "<pre><code>def rabatt(betrag):\n    # Ab 100 Euro gibt es laut AGB 5 % Rabatt.\n    if betrag &gt;= 100:\n        return betrag * 0.05\n    return 0</code></pre><p>Testfälle: 50 € → 0 € (Klasse unter 100), 99,99 € → 0 € und 100 € → 5 € (Grenze), 200 € → 10 € (Klasse ab 100). Stünde im Code <code>&gt;</code> statt <code>&gt;=</code>, fiele der Fehler nur beim Grenzwert 100 € auf.</p>",
  rule:
    "Sprechende Namen, Einrückung und Kommentare zum Warum machen Code lesbar. Testfälle: je Äquivalenzklasse einer, dazu Grenzwerte und ungültige Eingaben; erwartetes und tatsächliches Ergebnis protokollieren.",
  terms: [
    ["Testfall", "Eingabe, erwartetes Ergebnis, tatsächliches Ergebnis."],
    ["Äquivalenzklasse", "Gruppe von Eingaben, die das Programm gleich behandeln soll."],
    ["Grenzwerttest", "Test genau an und neben einer Grenze, z. B. 99,99 €, 100 €, 100,01 €."],
  ],
  quiz: [
    "Rabatt gibt es ab 100 €. Welcher Satz von Testfällen ist am aussagekräftigsten?",
    "50 €, 99,99 €, 100 €, 250 € und −10 €",
    "100 €, 100 € und 100 €",
    "1 000 €, 2 000 € und 3 000 €",
    "Je ein Wert pro Äquivalenzklasse, die Grenze von beiden Seiten und eine ungültige Eingabe decken die typischen Fehler auf.",
  ],
  stations: [
    {
      goal: "Wähle Testfälle, die einen Fehler an der Rabattgrenze 100 € sicher finden.",
      options: ["50 € und 500 €", "99,99 €, 100 € und 100,01 €", "nur 100 €"],
      outcomes: [
        "Beide Werte liegen weit weg von der Grenze; ein Fehler bei > statt >= bleibt unentdeckt.",
        "Richtig: Grenzwerte von beiden Seiten und die Grenze selbst.",
        "Die Grenze allein zeigt nicht, ob knapp darunter korrekt kein Rabatt gegeben wird.",
      ],
      success: 1,
      draw: (choice) => {
        const faelle = [[["50,00", "0,00", "0,00"], ["500,00", "25,00", "25,00"]], [["99,99", "0,00", "0,00"], ["100,00", "5,00", "0,00"], ["100,01", "5,00", "5,00"]], [["100,00", "5,00", "0,00"]]][choice];
        return codePanel(16, 6, 488, ["def rabatt(betrag):", "    if betrag > 100:   # Fehler: müsste >= sein", "        return betrag * 0.05", "    return 0"]) +
          table(16, 90, "Testprotokoll", ["Eingabe €", "erwartet €", "tatsächlich €"], faelle, { widths: [110, 110, 110], bad: faelle.flatMap((r, i) => (r[1] !== r[2] ? [[i, 2] as [number, number]] : [])) }) +
          verdict(220, ["Fehler nicht gefunden.", "Fehler bei 100 € gefunden.", "Fehler gefunden, aber die Grenze ist nur von einer Seite geprüft."][choice], choice === 1);
      },
    },
    {
      goal: "Wähle den hilfreichsten Kommentar für die Rabattregel.",
      options: ["# i um 1 erhöhen", "# Ab 100 Euro gibt es laut AGB 5 % Rabatt.", "kein Kommentar"],
      outcomes: [
        "Passt nicht und erklärt nichts.",
        "Richtig: Der Kommentar nennt die Geschäftsregel und ihre Quelle.",
        "Wer den Code später ändert, kennt die Regel nicht.",
      ],
      success: 1,
      draw: (choice) =>
        codePanel(16, 10, 488, ["def rabatt(betrag):", ["    # i um 1 erhöhen", RABATT_CODE[1], "    "][choice], ...RABATT_CODE.slice(2)]) +
        verdict(120, ["Kommentar ohne Bezug.", "Erklärt das Warum.", "Regel bleibt verborgen."][choice], choice === 1),
    },
    {
      goal: "Der Grenzwerttest 100 € ergibt 0 € statt 5 €. Behebe den Fehler.",
      options: ["Test löschen", "if betrag > 99:", "if betrag >= 100:"],
      outcomes: [
        "Der Fehler bleibt, nur sieht ihn keiner mehr.",
        "Jetzt bekommt auch 99,50 € Rabatt: neuer Fehler.",
        "Richtig: Die Bedingung entspricht der Regel „ab 100 €“.",
      ],
      success: 2,
      draw: (choice) =>
        codePanel(16, 10, 488, ["def rabatt(betrag):", ["    if betrag > 100:", "    if betrag > 99:", "    if betrag >= 100:"][choice], "        return betrag * 0.05", "    return 0"]) +
        table(16, 100, "Test erneut", ["Eingabe €", "erwartet €", "tatsächlich €"], [["99,50", "0,00", choice === 1 ? "4,98" : "0,00"], ["100,00", "5,00", choice === 2 ? "5,00" : choice === 1 ? "5,00" : "–"]], { widths: [110, 110, 110], bad: choice === 1 ? [[0, 2]] : choice === 0 ? [[1, 2]] : [] }) +
        verdict(200, ["Fehler versteckt.", "Neuer Fehler.", "Alle Tests bestanden."][choice], choice === 2),
    },
  ],
  guided: [
    ["Welcher Variablenname ist am lesbarsten?", "bruttopreis", "bp", "x1", "Sprechende Namen erklären sich selbst.", "Was versteht man ohne Erklärung?"],
    ["Was gehört in einen Testfall?", "Eingabe, erwartetes und tatsächliches Ergebnis", "nur das tatsächliche Ergebnis", "nur der Programmcode", "Erst der Vergleich zeigt einen Fehler.", "Womit vergleicht man?"],
    ["Ein Programm gilt für Alter 0 bis 120. Welche Werte sind Grenzwerte?", "−1, 0, 120 und 121", "50 und 60", "nur 60", "An und neben den Grenzen testen.", "Wo liegen die Grenzen?"],
    ["Was sollte ein guter Kommentar erklären?", "warum etwas so programmiert ist", "jede einzelne Zeile wörtlich", "nichts, Kommentare sind überflüssig", "Das Was steht im Code, das Warum nicht.", "Was steht nicht schon im Code?"],
  ],
  transfer: [
    ["Ein Notenrechner: 85 bis 100 Punkte = Note 1. Welche Testfälle prüfen diese Grenze?", "84, 85 und 100 (dazu 101 als ungültig)", "nur 90", "50 und 60", "Grenzwerte von beiden Seiten und die Obergrenze.", "Welche Werte liegen an der Grenze?"],
    ["Ein Test schlägt fehl. Ein Kollege schlägt vor, das erwartete Ergebnis an die Ausgabe anzupassen. Was ist richtig?", "Erst prüfen, was die Problemstellung verlangt; meist ist der Code falsch.", "Immer das erwartete Ergebnis anpassen.", "Den Test löschen.", "Tests prüfen gegen die Anforderung.", "Wogegen wird getestet?"],
    ["Warum testet man auch mit ungültigen Eingaben wie −5 € oder Text?", "um zu sehen, ob das Programm sie sicher abfängt", "weil sie häufiger sind als gültige", "um den Code zu verlängern", "Robuste Programme reagieren kontrolliert auf Fehleingaben.", "Was tippen Nutzer manchmal?"],
    ["Ein Programm berechnet Versand: unter 50 € 4,90 €, sonst frei. Welche Äquivalenzklassen gibt es?", "Beträge unter 50 €, Beträge ab 50 € und ungültige Beträge", "nur gültige Beträge", "jeden Cent-Betrag einzeln", "Gleich behandelte Eingaben bilden eine Klasse.", "Welche Eingaben behandelt das Programm gleich?"],
  ],
});

export { struktogramm_ as struktogramm };
