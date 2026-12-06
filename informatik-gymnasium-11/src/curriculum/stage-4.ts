import { classify, nearest, neuron, train, type Point } from "../lab/computing";
import { explorer, trial } from "../lab/explorer";
import { circle, line, text } from "../lab/svg";
import { cc } from "./helpers";
import { topic } from "./topic";

const samples: Point[] = [
  { x: 2, y: 1, label: "A" },
  { x: 3, y: 2, label: "B" },
  { x: 4, y: 1, label: "B" },
  { x: 7, y: 3, label: "A" },
  { x: 8, y: 2, label: "A" },
];

export const intelligence = [
  topic({
    id: "ki-verfahren", title: "Was nennen wir künstliche Intelligenz?", subtitle: "Regeln, gelernte Muster und Anwendungen",
    why: "Wenn du weißt, wie ein Verfahren Entscheidungen trifft, kannst du seine Vorschläge besser prüfen.",
    paragraphs: [
      "Eine mögliche Definition fasst KI als Systeme auf, die Aufgaben bearbeiten, für die Menschen Fähigkeiten wie Erkennen, Planen oder Sprache verwenden. Eine engere Sicht hebt die Anpassung aus Beispielen hervor. Ob eine einfache Suchregel schon KI ist, hängt von der Definition ab.",
      "Ein regelbasiertes System wendet formulierte Regeln an. Ein lernendes System nutzt Daten, um etwa eine Klassifikation vorzunehmen. Überwachtes Lernen verwendet Beispiele mit bekannten Klassen; unüberwachtes Lernen sucht Strukturen ohne solche Vorgaben. Generative Modelle können neue Ausgaben wie Text oder Bilder erzeugen.",
    ],
    example: "<p>Ein Filter prüft regelbasiert auf einen einzelnen Werbebegriff. Ein gelernter Filter nutzt markierte Werbe- und normale Nachrichten, um mehrere Signale zu kombinieren. Beide können sich irren, der gelernte Filter auch bei veränderten Formulierungen.</p>",
    rule: "Erkläre eine Anwendung über Aufgabe, verwendete Daten und die Art der Entscheidung.",
    terms: [["Überwachtes Lernen", "Beispiele mit bekannten Zielwerten", "Bei einer Klassifikation sind die Ziele Klassen."]],
    quiz: ["Woran erkennst du überwachtes Lernen?", "Beispiele haben bekannte Zielwerte.", "Es werden keine Daten verwendet.", "Es gibt grundsätzlich keine Fehler.", "Die vorgegebenen Ziele dienen als Lernsignal."],
    lab: explorer("ki-verfahren", "Welche Angaben braucht das Verfahren?", "Verfahren", [
      trial("Sortiere beschriftete Bilder nach Klassen", ["Regel ohne Beispiele", "Überwachtes Lernen"], "Fotos mit Artzuordnung", "Verwende vorhandene Klassen.", ["Vorhandene Zuordnungen bleiben ungenutzt.", "Die Artzuordnungen dienen als Lernsignal."], 1),
      trial("Suche Gruppen ohne vorgegebene Namen", ["Überwachtes Lernen", "Unüberwachtes Lernen"], "Messpunkte ohne Klassennamen", "Finde ähnliche Messpunkte.", ["Zielklassen sind nicht vorhanden.", "Das Verfahren kann Gruppen in den Daten suchen."], 1),
      trial("Erzeuge einen neuen Bildentwurf", ["Feste Klassifikationsregel", "Generatives Modell"], "Beschreibung eines Bildes", "Erstelle eine Ausgabe.", ["Eine Klasse erzeugt keinen Bildentwurf.", "Das Modell kann einen Bildvorschlag ausgeben."], 1),
    ]),
    guided: [
      cc("Eine Regel lautet: Wenn Temperatur > 30, zeige Warnung. Woher kommt die Grenze?", "Aus der geschriebenen Regel", ["Aus beschrifteten Trainingsbeispielen", "Aus einem generierten Bild"], "In diesem Beispiel ist die Grenze fest vorgegeben.", "Lies die Bedingung."),
      cc("Welches Lernziel passt zu beschrifteten Tierbildern?", "Eine Tierart zuordnen", ["Ohne Klassen freie Gruppen suchen", "Einen Router konfigurieren"], "Die Arten sind Zielklassen.", "Nutze die vorhandenen Namen."),
    ],
    transfer: [
      cc("Ein Chatbot gibt flüssige Antworten. Was zeigt das unmittelbar?", "Er kann sprachliche Ausgaben erzeugen.", ["Er kennt jede wahre Aussage.", "Er hat eigene Absichten."], "Flüssigkeit belegt keine sachliche Richtigkeit.", "Trenne beobachtetes Verhalten und Zuschreibung."),
      cc("Ein Filter und ein Mensch urteilen unterschiedlich. Welche Information hilft beim Vergleich?", "Die Aufgabe und das jeweilige Entscheidungskriterium", ["Nur die Bildschirmgröße", "Nur die Länge des Modellnamens"], "Kriterien machen unterschiedliche Ziele und Fehler prüfbar.", "Frage, wie beide Urteile zustande kommen."),
    ],
  }),
  topic({
    id: "knn", title: "Die k nächsten Nachbarn", subtitle: "Abstände, Stimmen und der Parameter k",
    why: "Die Punktwolke macht sichtbar, welche Beispiele die Vorhersage beeinflussen.",
    paragraphs: [
      "Ein beschriftetes Trainingsbeispiel hat Merkmale und eine Klasse. Für einen neuen Punkt berechnest du Abstände zu den Beispielen, wählst die k nächsten und zählst ihre Klassen. Bei zwei Klassen und ungeradem k gibt es keinen Stimmengleichstand.",
      "Für den euklidischen Abstand vergleichst du die Summe quadrierter Koordinatendifferenzen. Die Wurzel brauchst du für die Reihenfolge nicht. Bei unterschiedlich skalierten Merkmalen kann ein Merkmal den Abstand dominieren; die gewählte Skala gehört zum Modell.",
    ],
    example: "<p>Gesucht ist die Klasse des Punkts (2, 1). Punkte A(1, 1), B(2, 3) und B(4, 1) liegen in quadriertem Abstand 1, 4 und 4. Für k = 1 gewinnt A, für k = 3 gewinnt B mit zwei Stimmen.</p>",
    rule: "Entscheide mit der Mehrheit der k nächstgelegenen beschrifteten Beispiele.",
    terms: [["k", "Zahl der berücksichtigten Nachbarn", "Kleine Werte reagieren empfindlicher auf einzelne Beispiele."]],
    quiz: ["Bei k = 3 stimmen A, B und B. Welche Klasse erhält der neue Punkt?", "B", "A", "Keine Klasse", "B erhält zwei der drei Stimmen."],
    lab: explorer("knn", "Klassen in einer Punktwolke", "Nachbarschaft", [
      {
        goal: "Ändere die Prognose von A nach B", options: ["k = 1", "k = 3", "k = 5"], start: 0, success: 1,
        scene: (value) => {
          const k = [1, 3, 5][value];
          const chosen = nearest(samples, 2, 2, k);
          const predicted = classify(chosen);
          const px = (x: number) => 83 + x * 42;
          const py = (y: number) => 178 - y * 42;
          const drawing = line(86, 178, 455, 178, "lab-axis") + line(86, 178, 86, 23, "lab-axis") +
            text(455, 199, "Merkmal 1", "lab-text-small", "end") + text(16, 23, "Merkmal 2", "lab-text-small") +
            samples.map((point) => circle(px(point.x), py(point.y), chosen.includes(point) ? 18 : 12, point.label === "A" ? "lab-fill-a" : "lab-fill-c") +
              text(px(point.x), py(point.y) + 5, point.label, "lab-text-small", "middle")).join("") +
            circle(px(2), py(2), 14, "lab-fill-b") + text(px(2), py(2) + 5, "?", "lab-text-small", "middle");
          return { input: ["Testpunkt", "(2, 2)"], process: ["Stimmen", chosen.map((point) => point.label).join(", ")],
            output: ["Prognose", predicted], summary: `Bei k = ${k} gewinnt ${predicted}.`, drawing };
        },
      },
      trial("Vergleiche gleich skalierte Merkmale", ["Meter und Zentimeter unverändert", "Beide Längen in Meter"], "Beide Merkmale sollen gleich zählen.", "Abstand vergleichen", ["Die Zentimeterwerte können den Abstand dominieren.", "Die Werte haben dieselbe Einheit."], 1),
      trial("Mache die Entscheidung weniger abhängig von einem Punkt", ["k = 1", "k = 3"], "A, B, B sind die nächsten Beispiele.", "Stimmen sammeln", ["Das einzelne A entscheidet.", "Drei Stimmen ergeben eine Mehrheit für B."], 1),
    ]),
    guided: [
      cc("Welche Klasse gewinnt bei A, A, B, A, B?", "A", ["B", "Keine Klasse"], "A erhält drei von fünf Stimmen.", "Zähle beide Klassen."),
      cc("Welche quadrierte Distanz trennt (0, 0) und (3, 4)?", "25", ["7", "12"], "3² + 4² = 25.", "Quadriere beide Differenzen."),
    ],
    transfer: [
      cc("Eine Distanz benutzt Einkommen in Euro und Alter in Jahren. Was könnte die Altersinformation überdecken?", "Der wesentlich größere Zahlenbereich des Einkommens.", ["Ein zu kurzer Name der Zielklasse.", "Eine ungerade Anzahl an Nachbarn."], "Große Differenzen tragen quadratisch zur Distanz bei.", "Vergleiche die Größenordnungen."),
      cc("Ein einzelner falsch beschrifteter Punkt liegt besonders nah. Welche Variante ist unmittelbar davon abhängig?", "k = 1", ["k = 5", "Die Mehrheitsentscheidung einer großen Menge unabhängig von k"], "Bei k = 1 entscheidet dieser Punkt allein.", "Zähle die eingeholten Stimmen."),
    ],
  }),
  topic({
    id: "trainingsdaten", title: "Trainingsdaten und Testdaten", subtitle: "Fehler zählen und Datenauswahl überprüfen",
    why: "Eine hohe Trefferquote kann eine schlecht vertretene Gruppe verbergen.",
    paragraphs: [
      "Trainingsdaten dienen zum Aufbau des Modells. Separate Testdaten prüfen neue Fälle. Stellst du k anhand von Testergebnissen immer wieder ein, wird der Test Teil der Auswahl. Nutze dafür einen eigenen Validierungssatz und prüfe das fertige Modell anschließend mit unangetasteten Fällen.",
      "Ausgewogene und passende Beispiele sind wichtig. Untersuche neben der Gesamtquote auch Fehler pro Gruppe. Bei kleinen Gruppen kann schon ein einzelner Fehler die Quote stark verändern; gib deshalb auch die Anzahl an.",
    ],
    example: "<p>Bei 90 Alltagsfotos ist das Modell 89-mal richtig, bei 10 Nachtfotos nur einmal. Insgesamt sind 90 von 100 richtig. Für Nachtfotos beträgt die Quote aber nur 1 von 10. Das ist bei einer Nachtanwendung entscheidend.</p>",
    rule: "Prüfe ein Modell an Fällen außerhalb des Trainings und untersuche relevante Teilgruppen.",
    terms: [["Trefferquote", "Richtige Vorhersagen ÷ geprüfte Vorhersagen", "Berichte bei kleinen Gruppen auch die absoluten Zahlen."]],
    quiz: ["Welcher Satz sollte bis zur abschließenden Bewertung unangetastet bleiben?", "Der Testsatz", "Der Trainingssatz", "Der für die Wahl von k genutzte Satz", "Der abschließende Test soll unabhängig von der Wahl des Modells sein."],
    lab: explorer("trainingsdaten", "Was verbirgt die Gesamtquote?", "Auswertung", [
      trial("Decke Fehler bei Nacht auf", ["Nur Gesamtquote", "Nacht separat"], "90 von 100 insgesamt richtig", "Betrachte eine Teilgruppe.", ["90 % insgesamt", "Nacht: 1 von 10 richtig."], 1),
      trial("Halte den Abschlusstest unabhängig", ["Testbilder zum Einstellen verwenden", "Separate Validierungsbilder verwenden"], "Mehrere Werte für k", "Wähle anhand unabhängiger Rollen.", ["Das Ergebnis wird auf den Test zugeschnitten.", "Der Testsatz bleibt für die Endmessung frei."], 1),
      trial("Prüfe den Einsatzort", ["Nur helle Fotos", "Auch schwierige Nachtfotos"], "Modell soll nachts eingesetzt werden.", "Testdaten auswählen", ["Wichtige Einsatzbedingungen fehlen.", "Der Test enthält die spätere Umgebung."], 1),
    ]),
    guided: [
      cc("Ein Modell trifft bei 15 von 20 Testfällen. Wie hoch ist die Quote?", "75 %", ["20 %", "5 %"], "15 ÷ 20 = 0,75.", "Teile richtige durch alle Antworten."),
      cc("Welche Daten werden für die abschließende Überprüfung genutzt?", "Testdaten", ["Trainingsdaten", "Nur die größte Gruppe"], "Der Testsatz soll neue Fälle enthalten.", "Welcher Satz ist bis dahin unbenutzt?"),
    ],
    transfer: [
      cc("Zwei Modelle liegen insgesamt gleichauf. Eins übersieht mehr seltene Fälle. Was prüfst du vor dem Einsatz?", "Fehlerquote für die seltenen Fälle", ["Nur den Durchschnitt beider Modelle", "Nur die Laufzeit"], "Bei wichtigen seltenen Fällen kann die Verteilung der Fehler entscheidend sein.", "Betrachte die Gruppen getrennt."),
      cc("Eine Testperson probiert 20 Varianten an denselben Testfällen. Warum solltest du erneut unabhängig testen?", "Die Auswahl wurde an diese Fälle angepasst.", ["Das Modell vergisst sonst seinen Namen.", "Die Fehlerquote kann nur sinken."], "Auch reine Modellauswahl nutzt Informationen aus dem ursprünglichen Test.", "Analysiere, welche Fälle die Entscheidung beeinflusst haben."),
    ],
  }),
  topic({
    id: "perzeptron", title: "Perzeptron und Delta-Lernregel", subtitle: "Gewichtete Summe, Schwelle und Trainingsschritt",
    why: "An einem einzelnen Neuron kannst du jeden Rechenschritt von der Eingabe bis zur Ausgabe verfolgen.",
    paragraphs: [
      "Das Perzeptron berechnet s = w₁ · x₁ + w₂ · x₂ + b. Hier gibt es 1 für s ≥ 0, sonst 0. Der Bias b verschiebt die Grenze. In einem neuronalen Netz liefert die Ausgabe eines Neurons Eingaben für weitere Neuronen; eine Schicht kann viele solcher Einheiten enthalten.",
      "Für das Schwellenmodell verwenden wir die Perzeptron-Lernregel mit Lernrate 1: δ = Soll − Ist. Addiere δ · xᵢ zum jeweiligen Gewicht und δ zum Bias. Bei richtiger Antwort ändert sich nichts. Eine einzelne lineare Grenze kann XOR nicht trennen.",
    ],
    example: "<p>Für x = (1, 0), w = (0, 0) und b = −1 erhältst du s = −1, also 0. Soll ist 1. δ = 1, damit werden w zu (1, 0) und b zu 0. Für dieselbe Eingabe ist s jetzt 1, also Ausgabe 1.</p><pre><code>function neuron(x, w, b) {\n  const summe = x.reduce((s, wert, i) => s + wert * w[i], b);\n  return summe >= 0 ? 1 : 0;\n}</code></pre>",
    rule: "Gewichte und Bias bestimmen die Grenze; der Fehler bestimmt die Richtung des Lernschritts.",
    terms: [["Bias", "Additiver Beitrag zur Summe", "Entspricht dem Gewicht eines konstanten Eingangs 1."]],
    quiz: ["Was ändert die Perzeptron-Lernregel bei einer richtigen Ausgabe?", "Nichts", "Jedes Gewicht steigt um 1.", "Nur der Bias wird 0.", "Soll und Ist sind gleich, damit ist δ = 0."],
    lab: explorer("perzeptron", "Ein Neuron rechnet sichtbar", "Einstellung", [
      {
        goal: "Löse am Schwellenwert die Ausgabe 1 aus", options: ["b = −2", "b = −1", "b = 0"], start: 0, success: 1,
        scene: (step) => {
          const bias = step - 2;
          const result = neuron([1, 0], [1, 1], bias);
          const drawing = line(90, 50, 260, 100, "lab-axis") + line(90, 150, 260, 100, "lab-axis") + line(260, 100, 430, 100, "lab-axis") +
            circle(90, 50, 26, "lab-fill-a") + circle(90, 150, 26, "lab-fill-a") + circle(260, 100, 38, "lab-fill-c") + circle(430, 100, 29, "lab-fill-ok") +
            text(90, 55, "x₁ = 1", "lab-text-small", "middle") + text(90, 155, "x₂ = 0", "lab-text-small", "middle") +
            text(260, 105, "Σ + b", "lab-text", "middle") + text(430, 105, String(result.output), "lab-text", "middle");
          const fmt = (n: number) => String(n).replace("-", "−");
          return { input: ["Eingaben", "(1, 0)"], process: ["Summe", `1 + 0 + (${fmt(bias)}) = ${fmt(result.sum)}`], output: ["Schwelle ≥ 0", String(result.output)], summary: `Summe ${fmt(result.sum)}, Ausgabe ${result.output}.`, drawing };
        },
      },
      {
        goal: "Trainiere den zunächst fehlenden Treffer", options: ["Vor dem Lernschritt", "Nach dem Lernschritt"], start: 0, success: 1,
        scene: (step) => {
          const config = step ? train([1, 0], [0, 0], -1, 1) : { weights: [0, 0], bias: -1 };
          const result = neuron([1, 0], config.weights, config.bias);
          const bias = String(config.bias).replace("-", "−");
          return { input: ["Sollwert 1", "x = (1, 0)"], process: ["Gewichte/Bias", `(${config.weights.join(", ")}), b = ${bias}`], output: ["Istwert", String(result.output)], summary: `Das Neuron gibt ${result.output} aus.` };
        },
      },
      trial("Leite eine Ausgabe in die nächste Schicht", ["Keine Verbindung", "Mit Gewicht 2 verbinden"], "Erstes Neuron gibt 1 aus.", "Signalübergabe", ["Die nächste Einheit erhält kein Signal daraus.", "1 · 2 ergibt dort einen Beitrag von 2."], 1),
    ]),
    guided: [
      cc("x = (1, 1), w = (1, 2), b = −2. Was gibt das Perzeptron aus?", "1", ["0", "2"], "Die Summe ist 1 + 2 − 2 = 1 und damit nichtnegativ.", "Rechne erst die Summe, prüfe dann die Schwelle."),
      cc("Soll = 0, Ist = 1, x₁ = 1. Was passiert mit w₁ bei Lernrate 1?", "Es sinkt um 1.", ["Es steigt um 1.", "Es bleibt gleich."], "δ = 0 − 1 = −1. Addiere δ · 1.", "Bestimme die Richtung des Fehlers."),
    ],
    transfer: [
      cc("Bei einer Eingabe ist x₂ = 0, δ ist ungleich 0. Was passiert mit w₂ in diesem Lernschritt?", "Es bleibt gleich.", ["Es steigt immer.", "Es wird zu 0."], "Die Änderung δ · x₂ ist 0.", "Betrachte den Beitrag dieses Eingangs."),
      cc("Ein Klassifikator soll beide Wertepaare (0, 1), (1, 0) annehmen und (0, 0), (1, 1) ablehnen. Was ist die Schwierigkeit?", "Eine Gerade trennt diese Klassen nicht.", ["Beide Klassen haben verschieden viele Fälle.", "Der Bias darf mathematisch nie negativ sein."], "Die gleich klassifizierten Punkte liegen jeweils diagonal gegenüber.", "Skizziere die vier Punkte."),
    ],
  }),
  topic({
    id: "ki-entscheidung", title: "KI-Vorschläge beurteilen", subtitle: "Nutzen, Schäden und menschliche Entscheidungen",
    why: "Eine KI-Ausgabe kann helfen und trotzdem eine Prüfung oder einen Widerspruch erfordern.",
    paragraphs: [
      "Wäge Nutzen und Fehlerfolgen für unterschiedliche Betroffene ab. Frage, wer Daten liefert, wer von einer Entscheidung profitiert und wer fehlerhafte Ergebnisse korrigieren kann. Eine automatische Vorauswahl kann Arbeit sparen, bei systematischen Fehlern aber Menschen benachteiligen.",
      "Bei generierten Texten prüfst du nachprüfbare Aussagen an geeigneten Quellen. Füge bei sensiblen Entscheidungen eine zuständige Person und einen Weg für Einspruch hinzu. Gute Regeln nennen den Zweck und die Fälle, in denen ein Modell nicht eingesetzt werden soll.",
    ],
    example: "<p>Eine Schule erwägt automatisch erzeugte Untertitel. Sie helfen einigen Lernenden; Namen und Fachbegriffe können falsch sein. Die Lehrkraft prüft zentrale Stellen, bietet einen Korrekturweg an und nutzt für die Entscheidung keine vertraulichen Schülerdaten.</p>",
    rule: "Begründe eine Einsatzentscheidung mit Nutzen, Fehlerfolgen und einer konkreten Kontrolle.",
    terms: [["Menschliche Kontrolle", "Eine zuständige Person kann Ergebnisse prüfen und korrigieren.", "Ein bloßes Bestätigen ohne Prüfung reicht dafür nicht aus."]],
    quiz: ["Welche Hilfe macht einen falschen KI-Vorschlag korrigierbar?", "Eine kontrollierende Person mit Entscheidungsspielraum", "Eine längere Antwort", "Eine automatisch angehängte Zustimmung", "Menschen müssen das Ergebnis tatsächlich ändern können."],
    lab: explorer("ki-entscheidung", "Ein Vorschlag für die Schule", "Maßnahme", [
      trial("Prüfe wichtige Fachwörter", ["Ungeprüft übernehmen", "Untertitel stichprobenartig abgleichen"], "Automatische Untertitel", "Gleiche kritische Stellen mit dem Ton ab.", ["Fehlende Begriffe können unbemerkt bleiben.", "Die Lehrkraft kann Begriffe korrigieren."], 1),
      trial("Ermögliche Einspruch", ["Automatische Ablehnung ohne Kontakt", "Entscheidung durch zuständige Person prüfen"], "Falsche Einstufung", "Gib einen Korrekturweg an.", ["Betroffene können nichts ändern.", "Die Person kann die Entscheidung revidieren."], 1),
      trial("Prüfe eine erzeugte Behauptung", ["Den überzeugenden Ton bewerten", "Mit einer Primärquelle abgleichen"], "Ein Text nennt eine Regel.", "Beleg suchen", ["Sprachstil sagt wenig über die Richtigkeit.", "Die Quelle macht die Aussage überprüfbar."], 1),
    ]),
    guided: [
      cc("Welcher Schaden ist bei falschen Untertiteln naheliegend?", "Fachbegriffe werden missverstanden.", ["Der Bildschirm löst sich auf.", "Alle vorhandenen Videos werden schneller."], "Die Zielgruppe erhält falsche Informationen.", "Betrachte, wer sich auf den Text verlässt."),
      cc("Welche Aussage gehört zu einer begründeten Bewertung?", "Wer profitiert und wer Fehler korrigiert", ["Nur die Länge des Produktnamens", "Nur ein Werbespruch"], "Nutzen und Risiken wirken auf verschiedene Beteiligte.", "Nenne mindestens eine betroffene Gruppe."),
    ],
    transfer: [
      cc("Ein Portal sortiert Bewerbungen vor. Nach welchem Kriterium solltest du neben Zeitgewinn fragen?", "Wer wird häufig fälschlich ausgeschlossen?", ["Wie viele Farben hat das Portal?", "Wie lang ist der Login-Text?"], "Fehlentscheidungen können sich ungleich verteilen.", "Frage nach konkreten Folgen einer Fehlentscheidung."),
      cc("Ein Mitschüler nennt eine Statistik aus einer Chatbot-Antwort. Welcher nächste Schritt eignet sich?", "Quelle und Bezugsgröße überprüfen", ["Noch einen längeren Chatbot-Text anfordern", "Alle Prozentzahlen mitteln"], "Statistik benötigt überprüfbare Herkunft und Bezugsgruppe.", "Trenne Beleg und Behauptung."),
    ],
  }),
];
