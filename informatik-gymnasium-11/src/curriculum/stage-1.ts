import { bubblePass, Graph, maximum } from "../lab/computing";
import { explorer, trial } from "../lab/explorer";
import { arrow, circle, line, rect, text } from "../lab/svg";
import { cc } from "./helpers";
import { topic } from "./topic";

const nodes = ["A", "B", "C", "D"];
const roads = new Graph(nodes, [[0, 7, 2, 0], [7, 0, 0, 1], [2, 0, 0, 2], [0, 1, 2, 0]]);
const coordinates = [[80, 105], [254, 53], [254, 158], [436, 105]];
function mapDrawing(active: number[], weighted: boolean): string {
  const edges = nodes.flatMap((_, from) => roads.neighbours(from)
    .filter(([to]) => from < to)
    .map(([to, weight]) => {
      const [x, y] = coordinates[from], [tx, ty] = coordinates[to];
      return line(x, y, tx, ty, "lab-axis") +
        (weighted ? text((x + tx) / 2, (y + ty) / 2 - 11, String(weight), "lab-text-small", "middle") : "");
    }));
  const marks = nodes.map((node, index) => {
    const [x, y] = coordinates[index];
    return circle(x, y, 22, active.includes(index) ? "lab-fill-ok" : "lab-fill-a") +
      text(x, y + 5, node, "lab-text", "middle");
  });
  return [...edges, ...marks].join("");
}

export const graphs = [
  topic({
    id: "graphen", title: "Graph und Adjazenzmatrix", subtitle: "Knoten, Pfeile, Gewichte und eine Java-Klasse",
    why: "Mit einer Adjazenzmatrix kann ein Programm nachsehen, welche Orte direkt verbunden sind.",
    paragraphs: [
      "Ein Graph beschreibt Beziehungen. Orte sind Knoten, Verbindungen Kanten. Ein Pfad folgt Kanten in zulässiger Richtung. Ein Zyklus ist ein geschlossener Weg; bei einem ungerichteten einfachen Graphen zählt Hin- und Rückfahrt über dieselbe Kante allein nicht. Einen Graphen ohne Zyklen nennst du zyklenfrei.",
      "Ein gerichteter Graph ist stark zusammenhängend, wenn jeder Knoten jeden anderen erreichen kann. Für schwachen Zusammenhang ignorierst du die Richtungen. Gewichte können Wegzeit oder Entfernung darstellen.",
      "Nach der objektorientierten Modellierung aus Klasse 10 speichert eine Java-Klasse Graph die Matrix als privates Attribut. Zeile i ist der Start, Spalte j das Ziel. In unserem Modell steht 0 für keine Kante, positive Zahlen sind Gewichte. Eine echte Kante mit Gewicht 0 bräuchte eine andere Darstellung.",
    ],
    example: '<p>A → B kostet 4. In der Zeile A und Spalte B steht 4; der Rückweg fehlt. Ein Zugriff in Java lautet:</p><pre><code>class Graph {\n  private final int[][] w = new int[3][3];\n  void verbinden(int i, int j, int gewicht) {\n    w[i][j] = gewicht;\n  }\n  boolean hatKante(int i, int j) { return w[i][j] > 0; }\n}</code></pre>',
    rule: "Bei einer gerichteten Kante können die Einträge A→B und B→A verschieden sein.",
    terms: [["Adjazenzmatrix", "Zeile: Start; Spalte: Ziel", "Bei einem ungerichteten Graphen ist sie symmetrisch."]],
    quiz: ["Wo markierst du B → A?", "Zeile B, Spalte A", "Zeile A, Spalte B", "Zeile B, Spalte B", "Der Start bestimmt die Zeile."],
    lab: explorer("graphen", "Vom Pfeil zur Matrix", "Verbindung", [
      {
        goal: "Schalte den Rückweg frei", options: ["A → B", "A ↔ B"], start: 0, success: 1,
        scene: (value) => ({
          input: ["Matrix", value ? "A→B = 4, B→A = 4" : "A→B = 4, B→A = 0"],
          process: ["Regel", "Zeile = Start, Spalte = Ziel"],
          output: ["Erreichbarkeit", value ? "A und B erreichen einander." : "B kann A nicht erreichen."],
          summary: value ? "Stark zusammenhängend." : "Nur schwach zusammenhängend.",
          drawing: circle(100, 100, 24, "lab-fill-a") + circle(420, 100, 24, "lab-fill-c") +
            text(100, 105, "A", "lab-text", "middle") + text(420, 105, "B", "lab-text", "middle") +
            arrow(126, 92, 394, 92, "lab-axis") + (value ? arrow(394, 108, 126, 108, "lab-axis") : ""),
        }),
      },
      trial("Schließe einen gerichteten Zyklus", ["C → D", "C → A"], "A → B → C", "Neue Kante an C", ["A → B → C → D bleibt offen.", "A → B → C → A ist geschlossen."], 1),
      trial("Mache die Matrix symmetrisch", ["A→B = 3, B→A = 5", "A→B = 3, B→A = 3"], "Zwei Ortsknoten", "Vergleiche Zeile und Spalte", ["Die gespiegelten Einträge unterscheiden sich.", "Gleiche Gewichte in beiden Richtungen."], 1),
    ]),
    variants: {
      guided: [
        cc("C → A kostet 6. An welcher Stelle steht die 6?", "Zeile C, Spalte A", ["Zeile A, Spalte C", "Zeile C, Spalte C"], "Die Zeile gehört zum Start C.", "Beginne beim Ausgangspunkt."),
        cc("A → B → C, ohne weitere Kanten. Gibt es einen Zyklus?", "Nein, kein Pfeil führt zu einem vorherigen Knoten zurück.", ["Ja, weil C erreichbar ist.", "Ja, weil der Pfad zwei Kanten hat."], "Kein Weg kann sich hier schließen.", "Versuche, vom letzten Knoten zurückzukommen."),
      ],
      transfer: [
        cc("Im Park gilt A → B → C → A. Können alle drei Plätze einander erreichen?", "Ja, der Graph ist stark zusammenhängend.", ["Er ist nur schwach zusammenhängend.", "A und C sind in getrennten Komponenten."], "Der Umlauf erreicht von jedem Start die anderen Knoten.", "Prüfe die Erreichbarkeit in Richtung der Pfeile."),
        cc("Die Matrix zeigt w(A,B) = 2 und w(B,A) = 5. Was kann das für einen Radweg bedeuten?", "Bergauf dauert der Rückweg länger.", ["Die beiden Orte haben dieselbe Wegzeit.", "Die Orte sind gar nicht verbunden."], "Der Betrag kann je Fahrtrichtung eine eigene Zeit angeben.", "Lies die Werte in der jeweiligen Richtung."),
      ],
    },
    guided: [
      cc("A → C hat Gewicht 8. Welche Zelle erhält 8?", "Zeile A, Spalte C", ["Zeile C, Spalte A", "Zeile A, Spalte A"], "Nur die angegebene Richtung wird eingetragen.", "Lies erst den Start, dann das Ziel."),
      cc("Du hast A → B → C → A. Was siehst du?", "Einen Zyklus", ["Einen isolierten Knoten", "Zwei Komponenten"], "Du kommst zum Start zurück.", "Folge den drei Pfeilen."),
    ],
    transfer: [
      cc("Alle Haltestellen sind verbunden, wenn du Richtungen ignorierst. A ist aus B aber unerreichbar. Wie hängt der Graph zusammen?", "Schwach", ["Stark", "Gar nicht"], "Mindestens ein gerichtetes Paar ist unerreichbar.", "Prüfe beide Begriffe an ihrem Erreichbarkeitskriterium."),
      cc("Ein Programm soll eine direkte Kante mit Gewicht 0 zulassen. Was änderst du?", "Fehlende Kante getrennt markieren", ["Alle Wege umdrehen", "Beim Zugriff 0 als fehlend behandeln"], "Sonst würde die Kante als fehlend gelesen.", "Unterscheide Kantengewicht und Existenz."),
    ],
  }),
  topic({
    id: "breitensuche", title: "Breitensuche", subtitle: "Warteschlange und erreichbare Ziele",
    why: "Eine Breitensuche findet Ziele in der Reihenfolge ihrer Kantenzahl vom Start.",
    paragraphs: [
      "Lege den Start in eine Warteschlange und markiere ihn als besucht. Nimm jeweils vorne einen Knoten heraus; hänge seine noch unbesuchten Nachbarn hinten an und markiere sie sofort. Die Reihenfolge innerhalb einer Schicht hängt von der Nachbarreihenfolge ab.",
      "Für eine Suche nach erreichbaren barrierefreien Haltestellen prüfst du beim Entnehmen, ob der Knoten in die Ergebnisliste gehört. Auch andere Knoten bleiben im Suchlauf, sofern du dort entlanggehen darfst. Ein gesperrter Weg wäre dagegen eine ausgeschlossene Kante.",
    ],
    example: "<p>Bei A—B, A—C, B—D wächst die Schlange von [A] zu [B,C], dann zu [C,D]. Ergebnisreihenfolge: A, B, C, D. Markiere während des Einreihens, damit C und B denselben Nachbarn nicht doppelt aufnehmen.</p><pre><code>function breitensuche(matrix, start, zeige = () => true) {\n  const queue = [start], gesehen = new Set(queue);\n  const ergebnis = [];\n  for (let i = 0; i &lt; queue.length; i++) {\n    const knoten = queue[i];\n    if (zeige(knoten)) ergebnis.push(knoten);\n    matrix[knoten].forEach((gewicht, n) => {\n      if (gewicht > 0 &amp;&amp; !gesehen.has(n)) {\n        gesehen.add(n);\n        queue.push(n);\n      }\n    });\n  }\n  return ergebnis;\n}</code></pre>",
    rule: "Bei der Breitensuche kommen zuerst alle Knoten mit kleinerer minimaler Kantenzahl.",
    terms: [["FIFO", "Zuerst hinein, zuerst heraus", "Eine Warteschlange implementiert FIFO."]],
    quiz: ["Wann markierst du einen neu gefundenen Nachbarn?", "Beim Einreihen", "Nach jedem vollständigen Durchlauf", "Erst beim zweiten Besuch", "Frühes Markieren vermeidet doppelte Einträge."],
    lab: explorer("breitensuche", "Wer steht in der Warteschlange?", "Suchschritt", [
      { goal: "Finde die erste Nachbarschicht", options: ["Start", "Nach A", "Nach B"], start: 0, success: 1,
        scene: (step) => {
          const order = roads.breadthFirst(0);
          const queue = [order.slice(0, 1), order.slice(1, 3), order.slice(2)][step];
          const display = queue.map((node) => nodes[node]).join(", ");
          return { input: ["Start", "A"], process: ["Schritt", ["Einreihen", "A entnehmen", "B entnehmen"][step]], output: ["FIFO", display],
            summary: `Warteschlange: ${display}.`, drawing: mapDrawing(queue, false) };
        },
      },
      trial("Halte alle Wege offen und gib nur D aus", ["Knoten B sperren", "Ergebnis filtern"], "A—B—D", "Suche ab A", ["D wird nicht erreicht.", "D ist erreichbar und erscheint im Ergebnis."], 1),
      trial("Verhindere das zweite Einreihen", ["Bei der Entnahme markieren", "Beim Einreihen markieren"], "B und C sehen beide D.", "Markierzeitpunkt", ["D kann schon zweimal in der Schlange stehen.", "Nach B erkennt C, dass D bereits eingereiht ist."], 1),
    ]),
    variants: {
      guided: [
        cc("Schlange [C,D], C entdeckt E und F. Welche Schlange bleibt?", "[D,E,F]", ["[E,F,D]", "[C,D,E,F]"], "C geht vorn heraus, E und F kommen hinten hinzu.", "Ordne die Liste nach FIFO."),
        cc("Schlange [A,B]. Bei der Bearbeitung von A werden keine neuen Knoten entdeckt. Was folgt?", "[B]", ["[A]", "[]"], "Nur A wird herausgenommen.", "Der nächste Eintrag bleibt in der Schlange."),
      ],
      transfer: [
        cc("Ein Spiel sucht einen Weg mit möglichst wenigen Zügen. Jeder Zug zählt gleich. Was gewinnt durch die Breitensuche?", "Der Zielzustand in der frühesten erreichbaren Schicht.", ["Der zuletzt eingereihte Zustand.", "Der Zustand mit dem längsten Namen."], "Schichten zählen die minimale Zahl von Zügen.", "Jede Kante entspricht einem Spielzug."),
        cc("In einer Bibliothek soll die Suche nicht durch gesperrte Türen gehen. Wo setzt du die Sperre um?", "Beim Ermitteln zulässiger Nachbarn.", ["Erst beim Filtern der Ergebnisliste.", "Nach Abschluss durch Entfernen der Startbibliothek."], "Ein gesperrter Übergang darf im Suchlauf nicht benutzt werden.", "Trenne Sperren von der Darstellung des Ergebnisses."),
      ],
    },
    guided: [
      cc("Schlange [B,C], B hat den neuen Nachbarn D. Was folgt?", "[C,D]", ["[D,C]", "[B,C,D]"], "Entnimm B vorn und füge D hinten an.", "Nutze FIFO."),
      cc("A hat keine Nachbarn. Welche Knoten erreichst du ab A?", "Nur A", ["Keinen Knoten", "Jeden Knoten"], "Der Start gehört zur besuchten Menge.", "Die Schlange beginnt mit A."),
    ],
    transfer: [
      cc("Eine Kontaktkette hat gleichwertige Kanten. Welcher Ansatz findet die wenigsten Vermittlungen?", "Breitensuche", ["Zuerst immer der letzte Nachbar", "Knoten alphabetisch sortieren"], "BFS untersucht die erreichbaren Schichten nach Kantenzahl.", "Welche Suche prüft zuerst alle direkten Kontakte?"),
      cc("Ein Ort soll nicht im Ergebnis stehen, bleibt aber als Durchgang nutzbar. Wo prüfst du das?", "Beim Schreiben ins Ergebnis", ["Vor jedem Einreihen", "Beim Entfernen aller seiner Kanten"], "Das Filtern ändert die Teilmenge, die du ausgibst.", "Trenne Erreichbarkeit und Auswahl."),
    ],
  }),
  topic({
    id: "dijkstra", title: "Kürzeste Wege mit Dijkstra", subtitle: "Vorläufige Distanzen und Vorgänger",
    why: "Eine Navigation kann je nach Gewicht die kürzeste oder die schnellste Route anzeigen.",
    paragraphs: [
      "Setze die Distanz des Starts auf 0, alle anderen auf ∞. Wähle den Knoten mit der kleinsten vorläufigen Distanz unter den noch offenen Knoten. Addiere seine Distanz und das Kantengewicht für jeden Nachbarn. Ist die Summe kleiner, aktualisiere Distanz und Vorgänger.",
      "Dijkstra braucht nichtnegative Gewichte. Wenn das Ziel endgültig bearbeitet ist, verfolge seine Vorgänger zurück zum Start. Bei Routen hängen Ergebnisse davon ab, ob das Gewicht etwa Minuten, Entfernung oder Barrieren ausdrückt.",
    ],
    example: "<p>A→B kostet 7, A→C kostet 2, C→D kostet 2 und D→B kostet 1. Nach A ist B vorläufig bei 7. Über C und D sinkt B auf 2 + 2 + 1 = 5. Der Vorgängerpfad führt rückwärts B, D, C, A.</p>",
    rule: "Vergleiche die ganze neue Wegsumme mit der bisherigen Distanz.",
    terms: [["Relaxation", "d(neu) = d(aktuell) + Kantengewicht", "Distanz nur bei einer Verbesserung übernehmen."]],
    quiz: ["Welcher Knoten kommt als Nächstes dran?", "Der offene Knoten mit kleinster vorläufiger Distanz", "Der zuletzt geänderte Knoten", "Der Knoten mit den meisten Nachbarn", "Bei nichtnegativen Gewichten ist diese Distanz dann endgültig."],
    lab: explorer("dijkstra", "Zwei Wege zum selben Ziel", "Route", [
      { goal: "Erreiche B in fünf Minuten", options: ["A → B", "A → C → D → B"], start: 0, success: 1,
        scene: (value) => {
          const cost = value ? roads.shortestPaths(0).distances[1] : 7;
          return { input: ["Start / Ziel", "A → B"], process: ["Route", value ? "über C und D" : "direkte Kante"], output: ["Wegzeit", `${cost} min`],
            summary: `Der gewählte Weg dauert ${cost} min.`, drawing: mapDrawing(value ? [0, 2, 3, 1] : [0, 1], true) };
        },
      },
      trial("Entscheide nach der kleinsten Summe", ["B mit 7", "C mit 2"], "Offen: B (7), C (2)", "Wähle die nächste Bearbeitung", ["B bleibt zunächst vorläufig.", "C wird mit Distanz 2 endgültig."], 1),
      trial("Lies den verbesserten Weg zurück", ["B ← A", "B ← D ← C ← A"], "Distanz von B sinkt von 7 auf 5.", "Vorgänger lesen", ["Der direkte Weg kostet 7.", "Die gespeicherten Kanten ergeben zusammen 5."], 1),
    ]),
    variants: {
      guided: [
        cc("C steht bei 3. C → F kostet 4; F steht bei 8. Welche Distanz bleibt für F?", "7", ["8", "4"], "3 + 4 ergibt 7 und verbessert 8.", "Vergleiche den neuen Gesamtweg mit dem alten."),
        cc("F steht bei 7 mit Vorgänger C, C hat Vorgänger A. Wie lautet die Route?", "A → C → F", ["F → C → A", "A → F → C"], "Die Vorgänger liefern zunächst die umgekehrte Reihenfolge.", "Lies zurück und drehe die Liste um."),
      ],
      transfer: [
        cc("Ein Radweg soll so wenig steile Abschnitte wie möglich enthalten. Was müssen die Gewichte ausdrücken?", "Den bewerteten Aufwand durch Steigung.", ["Ausschließlich die Zahl der Knoten.", "Die alphabetische Reihenfolge der Ziele."], "Dijkstra minimiert die Summe der gewählten Kosten.", "Formuliere, was ein idealer Weg klein machen soll."),
        cc("Eine spätere Rechnung ergibt für den bereits endgültigen Knoten plötzlich einen kleineren Wert. Welche Annahme prüfst du zuerst?", "Ob alle Kantengewichte nichtnegativ sind.", ["Ob der Startknoten einen kurzen Namen hat.", "Ob der Zielknoten seinen Vorgänger kennt."], "Die Dijkstra-Garantie beruht auf nichtnegativen Gewichten.", "Beachte, wodurch spätere Umwege Kosten senken könnten."),
      ],
    },
    guided: [
      cc("D hat Distanz 4. D→B kostet 1; B steht bei 7. Wie lautet der neue Wert?", "5", ["1", "8"], "4 + 1 = 5 ist kleiner als 7.", "Addiere Distanz und Gewicht."),
      cc("B steht endgültig bei 5. Der Vorgänger ist D. Welche Kante liegt zuletzt auf dem Weg?", "D → B", ["B → D", "A → B"], "Der Vorgänger liegt unmittelbar vor B.", "Lies vom Ziel aus rückwärts."),
    ],
    transfer: [
      cc("Die wenigen Übergänge einer Route kosten 14 min, eine Route mit einer zusätzlichen Kante 10 min. Welche liefert Dijkstra bei Zeitgewichten?", "Die Route mit 10 min", ["Die Route mit 14 min", "Immer beide"], "Die Summe der Gewichte entscheidet.", "Unterscheide Anzahl und Gewicht."),
      cc("Bei einer Wegemodellierung kann eine Kante negative Kosten haben. Ist Dijkstra dafür allgemein korrekt?", "Nein, spätere Verbesserungen sind möglich.", ["Ja, solange alle Wege nur zwei Kanten haben.", "Ja, man sortiert lediglich die Kanten."], "Eine negative Kante kann eine bereits endgültige Distanz unterbieten.", "Prüfe, wann ein Zwischenstand endgültig wird."),
    ],
  }),
];

export const algorithms = [
  topic({
    id: "variablen", title: "Variablen und Bedingungen", subtitle: "Werte speichern und Entscheidungen treffen",
    why: "Ein Programm prüft mit denselben Regeln viele Eingaben.",
    paragraphs: [
      "Eine Variable hat einen Namen und hält einen Wert. In JavaScript deklariert let eine Variable mit änderbarem Wert. 4 ist eine Zahl, '4' eine Zeichenkette, true oder false ein Wahrheitswert. Eine Zuweisung wertet rechts aus und speichert links.",
      "Eine Sequenz läuft von oben nach unten. Die Bedingung hinter if steuert, welcher Zweig ausgeführt wird. Bei === werden Wert und Typ verglichen; eine Zuweisung mit = speichert dagegen einen Wert.",
    ],
    example: "<p>Bei 3 verfügbaren Plätzen reserviert das Programm einen Platz und meldet anschließend 2 freie Plätze.</p><pre><code>let frei = 3;\nif (frei > 0) { frei = frei - 1; }\nconsole.log(frei);</code></pre>",
    rule: "Verfolge eine Zuweisung mit dem bisherigen Wert auf der rechten Seite.",
    terms: [["Wertzuweisung", "links = Ergebnis von rechts", "Eine Bedingung ergibt true oder false."]],
    quiz: ["Welchen Typ hat der Ausdruck frei > 0?", "Wahrheitswert", "Zahl", "Zeichenkette", "Ein Vergleich ergibt true oder false."],
    lab: explorer("variablen", "Ein Platz im Kurs", "Eingabe", [
      trial("Löse eine Reservierung aus", ["frei = 0", "frei = 2"], "Kurs mit begrenzten Plätzen", "if (frei > 0)", ["0 Plätze: keine Reservierung.", "Reserviert: 1 Platz bleibt."], 1),
      trial("Vergleiche zwei Werte desselben Typs", ["4 und '4'", "4 und 4"], "Strikter Vergleich ===", "Typ und Wert prüfen", ["false: Zahl und Zeichenkette", "true: zweimal dieselbe Zahl"], 1),
      trial("Stoppe bei leerem Vorrat", ["frei = 1", "frei = 0"], "Eine weitere Buchung", "Prüfung vor Abzug", ["Eine Buchung ist möglich.", "Die Bedingung ist falsch."], 1),
    ]),
    variants: {
      guided: [
        cc("bestand beginnt bei 9. Danach läuft bestand = bestand − 4. Welcher Wert bleibt?", "5", ["9", "4"], "Die rechte Seite berechnet 9 − 4.", "Lies den bisherigen Wert."),
        cc("Bei x = 7 lautet die Bedingung x === 7. Welcher Zweig läuft?", "if", ["else", "Beide gleichzeitig"], "Zahl und Wert stimmen überein.", "Vergleiche die beiden Seiten."),
      ],
      transfer: [
        cc("Ein Sensor soll bei 30 Grad ebenfalls Alarm auslösen. Welche Bedingung passt?", "temperatur ≥ 30", ["temperatur > 30", "temperatur = 30"], "Der Wert 30 gehört zum Alarmbereich.", "Teste die Grenze und einen höheren Wert."),
        cc("Welche Folge hat = statt === in einer Bedingung in JavaScript?", "Der linke Wert kann überschrieben werden.", ["Der Vergleich wird strenger.", "Die Variablen werden automatisch zu Zeichenketten."], "Die Zuweisung speichert die rechte Seite.", "Unterscheide Speicheroperation und Test."),
      ],
    },
    guided: [
      cc("n beginnt bei 5. Danach läuft n = n + 2. Wie lautet n?", "7", ["5", "2"], "Lies rechts zuerst 5 + 2.", "Nimm den alten Wert."),
      cc("Bei x = 4 steht die Bedingung x > 4. Welcher Zweig?", "else", ["if", "beide"], "Die strenge Ungleichung gilt bei 4 nicht.", "Prüfe den Grenzwert."),
    ],
    transfer: [
      cc("Ein Ticket ist ab 16 erlaubt. Welche Bedingung lässt den Geburtstag mit 16 zu?", "alter >= 16", ["alter > 16", "alter === 15"], "Der Grenzwert gehört zur zulässigen Menge.", "Teste 15, 16 und 17."),
      cc("Zusammensetzen mit '4' + '2' liefert '42'. Wie erhältst du 6?", "Beide Eingaben als Zahlen umwandeln", ["Nur die Reihenfolge umdrehen", "Die Anführungszeichen in der Ausgabe ändern"], "Bei Zahlen ist + die Addition.", "Betrachte den Typ beider Operanden."),
    ],
  }),
  topic({
    id: "schleifen", title: "Wiederholungen", subtitle: "Feste Anzahl oder Abbruchbedingung",
    why: "Eine Schleife erledigt dieselbe Arbeit für unterschiedlich viele Eingaben.",
    paragraphs: [
      "Bei einer festen Anzahl ist eine Zählschleife sinnvoll. In for (let i = 0; i &lt; 4; i++) nimmt i die Werte 0, 1, 2, 3 an. Eine while-Schleife prüft die Bedingung vor jedem Durchlauf und kann nullmal laufen.",
      "Verändere bei einer bedingten Wiederholung den Zustand so, dass die Bedingung irgendwann falsch wird. Verfolge Grenzwerte und beschreibe nach jeder Iteration, was sich geändert hat.",
    ],
    example: "<p>Bei Startwert 8 halbiert diese Schleife zweimal: 8 → 4 → 2. Dann endet sie.</p><pre><code>let n = 8;\nwhile (n > 2) { n = n / 2; }</code></pre>",
    rule: "Prüfe die Schleifenbedingung am Start und unmittelbar nach dem letzten erlaubten Durchlauf.",
    terms: [["Iteration", "Eine Ausführung des Schleifenrumpfs", "for zählt typischerweise, while prüft eine Bedingung."]],
    quiz: ["Was passiert, wenn die while-Bedingung schon am Anfang falsch ist?", "Der Rumpf läuft keinmal.", "Der Rumpf läuft genau einmal.", "Die Schleife läuft unbegrenzt.", "Die Prüfung findet vor dem Rumpf statt."],
    lab: explorer("schleifen", "Zähler und Stopp", "Variante", [
      trial("Erzeuge genau drei Durchläufe", ["i ≤ 3", "i < 3"], "i startet bei 0, i++", "Zählerschleife", ["i läuft über 0, 1, 2, 3.", "i läuft über 0, 1, 2."], 1),
      trial("Sorge für einen Abbruch", ["n = n + 1", "n = n − 1"], "n startet bei 3.", "while (n > 0)", ["n wächst und bleibt positiv.", "n erreicht 0 nach drei Durchläufen."], 1),
      trial("Erzeuge null Durchläufe", ["n = 8", "n = 2"], "while (n > 2)", "Vor dem Rumpf prüfen", ["8 → 4 → 2: zwei Durchläufe", "2 > 2 ist sofort falsch."], 1),
    ]),
    variants: {
      guided: [
        cc("i beginnt bei 0, Bedingung i < 2, Schritt i++. Welche Werte erreicht der Rumpf?", "0 und 1", ["0, 1 und 2", "Nur 2"], "Bei 2 ist die Bedingung falsch.", "Zähle ab 0 bis vor die Grenze."),
        cc("n startet bei 5. while (n > 1) zieht jeweils 2 ab. Welches Ergebnis?", "1", ["3", "−1"], "5 → 3 → 1; danach endet die Schleife.", "Prüfe nach jedem Abzug erneut."),
      ],
      transfer: [
        cc("Eine Maschine wiederholt eine Prüfung höchstens für sechs Gegenstände. Was hilft bei bekannter Anzahl?", "Ein Zähler, der bis zur Zahl der Gegenstände läuft.", ["Eine Wiederholung ohne Abbruch.", "Ein Zufallstest nach jedem Gegenstand."], "Aus der Eingabezahl folgt die nötige Durchlaufzahl.", "Ordne pro Gegenstand genau einen Durchlauf zu."),
        cc("Eine while-Schleife soll enden, sobald kein Paket vorliegt. Was muss der Rumpf aktualisieren?", "Ob noch ein Paket bereitliegt.", ["Nur die Beschriftung der Schaltfläche.", "Nur die Farbe des letzten Pakets."], "Die Abbruchbedingung muss den neuen Zustand sehen.", "Finde die Größe, die beim nächsten Test gelesen wird."),
      ],
    },
    guided: [
      cc("i beginnt bei 1. Bedingung i ≤ 3; Schritt i++. Wie oft läuft der Rumpf?", "3", ["2", "4"], "i ist 1, 2 und 3.", "Notiere alle zulässigen Zählerwerte."),
      cc("Start n = 4, while (n > 1) halbiert n. Welches Ergebnis?", "1", ["2", "0"], "4 → 2 → 1, dann ist die Bedingung falsch.", "Prüfe n nach jedem Schritt."),
    ],
    transfer: [
      cc("Eingaben sollen bis zum Wort Ende gelesen werden. Welche Art Wiederholung passt?", "Wiederholung mit Bedingung", ["Wiederholung genau zwölfmal", "Eine einzelne Verzweigung"], "Die Anzahl ist vorab unbekannt.", "Was bestimmt den Stopp?"),
      cc("Ein Array mit Länge n soll vollständig durchlaufen werden. Wo endet ein Zähler ab 0?", "Vor n", ["Bei n einschließlich", "Vor n − 1"], "Der letzte gültige Index ist n − 1.", "Prüfe ein Array mit einem Eintrag."),
    ],
  }),
  topic({
    id: "funktionen", title: "Funktionen und Testfälle", subtitle: "Parameter, Rückgabe und Grenzwerte",
    why: "Kleine Funktionen kannst du getrennt testen und in verschiedenen Programmen verwenden.",
    paragraphs: [
      "Parameter sind Namen für Eingaben innerhalb der Funktion. Beim Aufruf übergibst du konkrete Argumente. return beendet den Aufruf und gibt einen Wert an die aufrufende Stelle zurück. Eine Ausgabe auf dem Bildschirm ersetzt die Rückgabe nicht.",
      "Lege für Tests Eingabe und erwartetes Ergebnis fest, bevor du den Code ausführst. Wähle typische Fälle und Grenzen. Bei ganzzahligen Eingaben rund um eine Grenze genügen Werte direkt darunter, darauf und direkt darüber als erste Stichprobe.",
    ],
    example: "<pre><code>function darfRein(alter) { return alter >= 16; }\nconst erlaubt = darfRein(16);</code></pre><p>Tests mit 15, 16, 17 erwarten false, true, true. Ein versehentliches > fällt beim mittleren Fall auf.</p>",
    rule: "Ein Test vergleicht eine vorher festgelegte Erwartung mit der tatsächlichen Rückgabe.",
    terms: [["Rückgabewert", "Ergebnis eines Funktionsaufrufs", "Ein Argument belegt beim Aufruf einen Parameter."]],
    quiz: ["Was ist in darfRein(16) das Argument?", "16", "alter", "return", "Der Wert 16 wird beim Aufruf an alter gebunden."],
    lab: explorer("funktionen", "Testtisch für eine Zutrittsregel", "Testfall", [
      trial("Entlarve > statt ≥", ["Alter 18", "Alter 16"], "Einlass ab 16", "Soll / fehlerhafte Funktion", ["true / true: Fehler bleibt unsichtbar.", "true / false: Test schlägt fehl."], 1),
      trial("Gib das Ergebnis an die aufrufende Zeile", ["console.log(wert)", "return wert"], "const ergebnis = f(3)", "Ausgabe oder Rückgabe", ["Die Konsole zeigt den Wert; ergebnis bleibt undefined.", "ergebnis nimmt den Rückgabewert an."], 1),
      trial("Prüfe einen abgelehnten Fall", ["Alter 17", "Alter 15"], "Einlass ab 16", "Grenztest", ["Erwartung: true.", "Erwartung: false."], 1),
    ]),
    variants: {
      guided: [
        cc("fläche(breite, länge) multipliziert beide Werte. Was liefert fläche(3, 5)?", "15", ["8", "35"], "3 · 5 ergibt 15.", "Setze beide Argumente ein."),
        cc("Freier Eintritt gilt bis 12 einschließlich. Welches Alter trennt < von ≤?", "12", ["11", "13"], "Nur für 12 unterscheiden sich die Vergleiche.", "Untersuche die genaue Grenze."),
      ],
      transfer: [
        cc("Zwei Funktionen sollen denselben Temperaturwert verwenden. Wie gibst du den berechneten Wert weiter?", "Mit return und einem Argument beim nächsten Aufruf.", ["Nur mit einem Konsolenausdruck.", "Durch Löschen des Parameters."], "Return gibt den Wert an die aufrufende Stelle zurück.", "Trenne Berechnung und Ausgabe für Menschen."),
        cc("Ein Formular akzeptiert 1 bis 5 Karten. Welche Werte treffen die Grenzen und ihre äußeren Nachbarn?", "0, 1, 5, 6", ["1, 2, 3, 4", "0, 3, 6"], "Die Fälle prüfen beide eingeschlossenen und benachbarten ausgeschlossenen Werte.", "Prüfe jede Grenze im gültigen und ungültigen Bereich."),
      ],
    },
    guided: [
      cc("verdoppeln(x) liefert x + x. Was liefert verdoppeln(7)?", "14", ["7", "x"], "x ist beim Aufruf an 7 gebunden.", "Setze das Argument für x ein."),
      cc("Ein Rabatt gilt ab 10 Stück. Welcher Test prüft die Grenze?", "10 Stück erwarten Rabatt", ["50 Stück erwarten Rabatt", "0 Stück erwarten Rabatt"], "Genau an der Schwelle unterscheiden sich ≥ und >.", "Setze den Grenzwert ein."),
    ],
    transfer: [
      cc("Eine Funktion zeigt 8 an, aber ihre Aufruferin erhält keinen Wert. Was fehlt?", "return 8", ["Ein zweites console.log", "Ein weiterer Parameter"], "Ein Aufruf braucht eine Rückgabe, um den Wert zu verwenden.", "Trenne Darstellung und Berechnung."),
      cc("Ein Sensor soll von 0 bis 100 einschließlich zulässig sein. Welche Folge prüft beide Grenzen und beide Außenseiten?", "−1, 0, 100, 101", ["25, 50, 75", "0, 50, 100"], "Die Folge enthält gültige Grenzen und ihre nächsten ungültigen Nachbarn.", "Teste beide Enden."),
    ],
  }),
  topic({
    id: "listen", title: "Listen durchsuchen und sortieren", subtitle: "Maximum, leere Liste und ein Sortierdurchgang",
    why: "Ein Suchalgorithmus untersucht Messwerte nach einer klaren Regel.",
    paragraphs: [
      "Ein Array speichert Werte in einer Reihenfolge. Der erste Index ist 0; bei n Elementen ist der letzte n − 1. Für ein Maximum startest du mit dem ersten vorhandenen Element und vergleichst jedes weitere mit dem bisherigen Maximum.",
      "Definiere für eine leere Liste ein eigenes Ergebnis. 0 ist als Startwert für beliebige Zahlen ungeeignet, weil alle Zahlen negativ sein können. Beim Bubblesort vergleicht ein Durchgang benachbarte Werte und vertauscht ein absteigendes Paar. Das größte Element wandert dabei ans Ende des betrachteten Bereichs.",
    ],
    example: "<pre><code>function maximum(werte) {\n  if (werte.length === 0) return null;\n  let best = werte[0];\n  for (const n of werte) if (n > best) best = n;\n  return best;\n}</code></pre><p>Für [−8, −3, −5] wechselt best von −8 zu −3 und bleibt dort. Ein Bubblesort-Durchgang für [3, 1, 2] ergibt [1, 2, 3].</p>",
    rule: "Initialisiere das Maximum mit einem vorhandenen Wert und behandle die leere Liste ausdrücklich.",
    terms: [["Index", "Position ab 0", "Beim Sortieren ändert sich die Reihenfolge, die vorhandenen Werte bleiben erhalten."]],
    quiz: ["Warum ist 0 kein allgemeiner Startwert für die Maximumsuche?", "Alle Werte können negativ sein.", "0 lässt sich nicht vergleichen.", "Jede Liste beginnt bei 0.", "Das gesuchte Maximum muss aus der Liste stammen."],
    lab: explorer("listen", "Messwerte auf dem Prüfstand", "Programmwahl", [
      {
        goal: "Bestimme das Maximum negativer Zahlen", options: ["Startwert 0", "Startwert erstes Element"], start: 0, success: 1,
        scene: (value) => {
          const values = [-8, -3, -5];
          const best = maximum(values, value ? values[0] : 0);
          const format = (number: number | null) => String(number).replace("-", "−");
          return {
            input: ["Messwerte", values.map(format).join(", ")],
            process: ["Maximumsuche", value ? "Mit dem ersten Messwert beginnen" : "Bei 0 beginnen"],
            output: ["Ergebnis", format(best)],
            summary: values.includes(best ?? 0) ? `Größter Messwert: ${format(best)}.` : "0 kommt in der Liste nicht vor.",
          };
        },
      },
      trial("Behandle die leere Liste", ["0 zurückgeben", "null zurückgeben"], "[]", "Vereinbarung: null ohne Messwert", ["0 würde einen Messwert vortäuschen.", "null kennzeichnet den leeren Fall."], 1),
      {
        goal: "Schiebe 4 ans Ende", options: ["Ein Nachbarpaar", "Alle Nachbarpaare"], start: 0, success: 1,
        scene: (value) => {
          const values = [4, 1, 3, 2];
          const result = bubblePass(values, value ? 3 : 1);
          const drawing = result.map((number, index) => {
            const x = 70 + index * 108;
            const y = 172 - number * 33;
            return rect(x, y, 56, number * 33, number === 4 ? "lab-fill-c" : "lab-fill-a") +
              text(x + 28, y - 10, String(number), "lab-text", "middle");
          }).join("");
          return {
            input: ["Startliste", values.join(", ")],
            process: ["Vergleiche", value ? "3 Nachbarpaare" : "1 Nachbarpaar"],
            output: ["Reihenfolge", result.join(", ")],
            summary: `Die Liste lautet [${result.join(", ")}].`, drawing,
          };
        },
      },
    ]),
    variants: {
      guided: [
        cc("Was ist das Maximum von [−7, −1, −4]?", "−1", ["−7", "0"], "−1 ist der größte gespeicherte Wert.", "Vergleiche die Werte auf dem Zahlenstrahl."),
        cc("Welchen Index hat bei fünf Einträgen das letzte Element?", "4", ["5", "3"], "Die fünf Indizes laufen von 0 bis 4.", "Zähle ab 0."),
      ],
      transfer: [
        cc("Welche Testeingabe prüft, ob die Maximumfunktion den leeren Fall ausdrücklich behandelt?", "[]", ["[0]", "[−1, 1]"], "Nur diese Liste enthält kein Element.", "Unterscheide eine leere Liste von der Zahl 0."),
        cc("Ein Bubblesort-Durchgang bearbeitet [5, 4, 1, 3]. Welche Liste entsteht?", "[4, 1, 3, 5]", ["[1, 3, 4, 5]", "[4, 5, 1, 3]"], "Die 5 wird nacheinander mit 4, 1 und 3 getauscht.", "Vergleiche die Nachbarpaare von links nach rechts."),
      ],
    },
    guided: [
      cc("Was ist das Maximum von [−2, −5, −1]?", "−1", ["−5", "0"], "−1 ist der größte vorhandene Wert.", "Laufe alle Messwerte ab."),
      cc("Welchen Index hat der dritte Eintrag?", "2", ["3", "1"], "Die Indizes wachsen ab 0.", "Zähle 0, 1, …"),
    ],
    transfer: [
      cc("Welcher Test deckt einen Startwert 0 in der Maximumsuche auf?", "[−6, −2]", ["[4, 8]", "[0, 0]"], "0 wäre größer als beide Werte, kommt aber nicht vor.", "Suche eine Liste ohne nichtnegative Werte."),
      cc("Nach einem einzigen Bubblesort-Durchgang steht das Maximum rechts. Was folgt für eine längere Liste?", "Der übrige Bereich kann noch unsortiert sein.", ["Die ganze Liste ist immer sortiert.", "Das Maximum wurde gelöscht."], "Ein Durchgang garantiert nur das Ende des bearbeiteten Bereichs.", "Simuliere [4, 3, 2, 1]."),
    ],
  }),
];
