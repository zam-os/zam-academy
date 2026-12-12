import { topic } from "./topic";
import { models } from "../lab/models";

export const wissen = topic({
  id: "wissen",
  title: "Eine Wissensbasis befragen",
  subtitle: "Mit Fakten und rekursiven Regeln Verwandtschaft ableiten",
  paragraphs: [
    "Ein Prädikat beschreibt eine Beziehung. Der Fakt eltern(A,B) sagt, dass A Elternteil von B ist. Lege für einen abgeschlossenen Stammbaum alle direkten Beziehungen als Fakten an. Eine Regel beschreibt indirekte Beziehungen, ohne sie einzeln zu speichern.",
    "Die Anfrage nachfahre(A,X) sucht alle X, die von A abstammen. Ein direkter Eintrag eltern(A,X) reicht. Alternativ finde ein Y mit eltern(A,Y) und löse nachfahre(Y,X) rekursiv. Unsere Inferenzmaschine verfolgt einen Zweig zuerst in die Tiefe, kehrt dann zu offenen Alternativen zurück und merkt sich gefundene Personen.",
  ],
  example:
    "<p>Aus A→B, B→C und A→D folgt zunächst B. Über B findest du C. Dann geht die Suche zurück zu A und findet D. Wähle in der Werkstatt Fakten und erstes Argument der Anfrage. Vergleiche die Lösungsfolge mit deiner Vorhersage.</p>",
  rule: "Fakten liefern die Ausgangsdaten. Die Inferenzmaschine wendet Regeln an und bindet Variablen.",
  terms: [
    ["Fakt", "Als gegeben gespeicherte Aussage."],
    ["Inferenz", "Ableiten neuer Aussagen aus vorhandenen Aussagen und Regeln."],
  ],
  quiz: [
    "Was ist X in nachfahre(A,X)?",
    "Eine zu bindende Variable",
    "Ein gesicherter Elternteil",
    "Der Name einer Regel",
    "Die Anfrage sucht passende Werte für X.",
  ],
  guided: [
    [
      "Welche direkte Beziehung folgt aus eltern(B,C)?",
      "C ist Kind von B.",
      "B ist Kind von C.",
      "C ist Kind von A.",
      "Das zweite Argument nennt das Kind.",
      "Lies von links nach rechts.",
    ],
    [
      "Was beendet einen Suchzweig ohne weitere Kinder?",
      "Keine passende Elternbeziehung",
      "Das Einfügen eines neuen Fakts",
      "Ein Rücksprung an den Anfang des gesamten Programms",
      "Die Suche kehrt zur letzten offenen Alternative zurück.",
      "Prüfe die ausgehenden Pfeile.",
    ],
  ],
  transfer: [
    [
      "Der Stammbaum enthält A→B und D→C. Welcher neue Fakt macht C zu einem indirekten Nachfahren von A?",
      "B→D",
      "C→D",
      "D→A",
      "Damit entsteht A→B→D→C.",
      "Suche eine gerichtete Brücke.",
    ],
    [
      "In einem Streckennetz gibt es Wege in beide Richtungen. Welche Ergänzung verhindert wiederholtes Verfolgen desselben Zyklus?",
      "Bereits besuchte Orte markieren",
      "Kanten alphabetisch sortieren",
      "Immer links abbiegen",
      "Die Markierung begrenzt die Suche auf neue Orte.",
      "Überlege, was bei A→B→A geschieht.",
    ],
  ],
  lab: models.wissen,
});

export const lernen = topic({
  id: "lernen",
  title: "Drei Arten des Lernens",
  subtitle: "Am Lernsignal das Verfahren erkennen",
  paragraphs: [
    "Beim überwachten Lernen (supervised learning) gehören zu Eingaben bekannte Zielwerte. Ein Modell lernt aus den Abweichungen. Beim unüberwachten Lernen (unsupervised learning) sucht ein Verfahren ohne solche Zielwerte nach Strukturen, etwa Gruppen ähnlicher Messungen.",
    "Beim bestärkenden Lernen (reinforcement learning) verändert eine Aktion die Situation. Ein Agent erprobt eine Strategie, die langfristig viel Belohnung erwarten lässt. Ein kurzfristiger Vorteil kann spätere Nachteile haben.",
  ],
  example:
    "<p>Ein Sortierroboter lernt aus beschrifteten Bildern den Materialtyp. Ohne Beschriftung gruppiert er ähnliche Bilder. Für eine geschickte Greifbewegung kann er Punkte erhalten, wenn ein Teil nach mehreren Bewegungen im richtigen Behälter liegt.</p>",
  rule: "Prüfe, ob das System Sollwerte, bloße Beobachtungen oder Folgen eigener Handlungen erhält.",
  terms: [
    ["Label", "Vorgegebener Zielwert eines Trainingsbeispiels."],
    ["Strategie", "Regel zur Auswahl von Aktionen in einer Situation."],
  ],
  quiz: [
    "Was fehlt bei unüberwachter Gruppierung?",
    "Vorgegebene Zielklassen",
    "Eingabedaten",
    "Messbare Merkmale",
    "Die Gruppierung entsteht anhand der Merkmale.",
  ],
  guided: [
    [
      "Wie lernt ein Modell aus Beispielen mit bekanntem Verkaufspreis den Preis vorherzusagen?",
      "Überwacht",
      "Unüberwacht",
      "Bestärkend",
      "Der Preis ist der Zielwert.",
      "Suche das Label.",
    ],
    [
      "Ein Agent bekommt Punkte erst nach einer ganzen Partie. Welches Verfahren passt?",
      "Bestärkendes Lernen",
      "Clustering",
      "Überwachtes Lernen aus Musterzügen",
      "Der Erfolg bewertet eine Folge eigener Aktionen.",
      "Beachte den Zeitpunkt des Signals.",
    ],
  ],
  transfer: [
    [
      "Eine Kamera liefert nur Bilder, gesucht sind Gruppen ähnlicher Motive. Wie ändert sich die Aufgabe mit verbindlichen Beispielklassen als Lernziel?",
      "Von unüberwacht zu überwacht",
      "Von überwacht zu bestärkend",
      "Sie bleibt unverändert.",
      "Jetzt gibt es Zielwerte.",
      "Die Kamera bleibt dieselbe.",
    ],
    [
      "Ein Roboter lernt nur aus protokollierten idealen Aktionen zu jedem Zustand. Welches Signal nutzt er?",
      "Vorgegebene Zielaktionen",
      "Spätere Belohnung",
      "Nur Abstände",
      "Die Aktion dient als Label für die Situation.",
      "Unterscheide Vormachen und Bewerten.",
    ],
  ],
  lab: models.lernen,
});

export const netz = topic({
  id: "netz",
  title: "Vom Eingang zum Fehler",
  subtitle: "Eine Forward Propagation selbst nachrechnen",
  paragraphs: [
    "Die Eingabeschicht reicht Merkmale weiter. Ein verdecktes Neuron multipliziert Eingaben mit Gewichten, summiert die Produkte und addiert einen Bias. Die Aktivierungsfunktion ReLU setzt negative Summen auf null. Die Ausgabeschicht berechnet daraus die Vorhersage.",
    "Bei der Forward Propagation rechnest du Schicht für Schicht nach vorn. Eine Kostenfunktion bewertet die Abweichung vom Ziel. Backpropagation berechnet mit der Kettenregel, wie sich die Kosten bei kleinen Änderungen einzelner Parameter verändern. Ein Lernschritt nutzt diese Gradienten, um die Kosten zu senken.",
  ],
  example:
    "<p>Für x = 2, Gewicht 2 und Bias −1 ergibt sich 2 · 2 − 1 = 3. ReLU lässt 3 stehen. Der lineare Ausgang mit Gewicht 1 und Bias 0 liefert 3. Beim Zielwert 3 ist die quadrierte Abweichung null.</p>",
  rule: "Zuerst entsteht eine Vorhersage. Erst der Vergleich mit dem Ziel liefert das Fehlersignal.",
  terms: [
    ["Bias", "Additive Verschiebung vor der Aktivierung."],
    ["Gradient", "Vektor der partiellen Ableitungen der Kosten."],
  ],
  quiz: [
    "Welchen Wert liefert ReLU für −4?",
    "0",
    "−4",
    "4",
    "Negative Eingaben werden auf null gesetzt.",
  ],
  guided: [
    [
      "Welche Summe entsteht vor ReLU bei x = 1, w = 2 und Bias −1?",
      "1",
      "2",
      "3",
      "Rechne 1 · 2 − 1.",
      "Addiere den Bias zum Produkt.",
    ],
    [
      "Wie groß ist die quadrierte Abweichung zwischen 1 und 3?",
      "4",
      "2",
      "−2",
      "Das Quadrat von −2 ist 4.",
      "Quadriere die Differenz.",
    ],
  ],
  transfer: [
    [
      "Ein Neuron erhält 2 und 3 mit Gewichten 4 und −2 sowie Bias 1. Was liefert ReLU?",
      "3",
      "2",
      "15",
      "8 − 6 + 1 ist positiv.",
      "Gewichte beide Eingänge getrennt.",
    ],
    [
      "Ein Programm berechnet Kosten, verändert aber nie Gewichte oder Bias. Was fehlt zum Trainieren?",
      "Eine Aktualisierung anhand des Fehlers",
      "Ein zusätzlicher Testdatensatz allein",
      "Nur eine weitere Ausgabe",
      "Ohne Anpassung bleibt dieselbe Eingabe gleich bewertet.",
      "Prüfe, was zwischen Durchläufen gespeichert wird.",
    ],
  ],
  lab: models.netz,
});

export const training = topic({
  id: "training",
  title: "Ein Netz trainieren und testen",
  subtitle: "Den Einfluss von Daten, Breite und Tiefe trennen",
  paragraphs: [
    "Ein Messwagen fährt auf einer normierten Strecke von −1 bis 1. Lerne aus seiner Position x den quadratischen Abstand x² zur Mitte. Die Werkstatt nutzt entweder zweimal beide Ränder oder die vier Orte −1, −0,5, 0,5 und 1. Nur die zweite Reihe zeigt auch kleine Zielwerte.",
    "Wähle die Hyperparameter vor dem Training. Das Modell nutzt tanh als Aktivierung, eine feste Startregel für die Gewichte, Lernrate 0,08 und 150 Durchgänge. Vergleiche den mittleren quadratischen Fehler auf vier zurückgehaltenen Orten. Ändere je Vergleich nur eine Einstellung. Mehr Neuronen oder Schichten garantieren keinen besseren Wert.",
  ],
  example:
    "<p>Am Testort 0,2 ist der Sollwert 0,04. Schätzt das Netz 0,34, trägt der Punkt 0,09 zur Summe der quadratischen Fehler bei. Vergleiche beide Datenreihen bei einer Schicht mit vier Neuronen. Begründe, welcher Trainingssatz die Mitte besser beschreibt. Für eine abschließende Bewertung nach mehreren Vergleichen brauchst du nochmals unabhängige Daten.</p>",
  rule: "Die Auswahl der Beispiele beeinflusst, was ein Netz außerhalb des Trainings vorhersagt.",
  terms: [
    ["Hyperparameter", "Vor dem Lernen festgelegte Einstellung wie die Schichtbreite."],
    ["Generalisierung", "Übertragung des Gelernten auf neue Beispiele."],
  ],
  quiz: [
    "Welcher Parameter wird hier beim Training angepasst?",
    "Gewicht",
    "Schichtzahl",
    "Anzahl der Testorte",
    "Der Lernschritt verändert die Verbindungsstärken.",
  ],
  guided: [
    [
      "Welche Zielwerte sieht das Netz bei Training nur an den Rändern?",
      "Nur 1",
      "Nur 0",
      "−1 und 1",
      "Beide Randpositionen haben das Quadrat 1.",
      "Quadriere die Orte.",
    ],
    [
      "Wie hoch ist der mittlere quadratische Fehler bei Fehlerquadraten 0 und 0,5?",
      "0,25",
      "0,5",
      "0,125",
      "Die Summe 0,5 wird durch zwei geteilt.",
      "Die Fehler sind schon quadriert.",
    ],
  ],
  transfer: [
    [
      "Daten und Breite wechseln gleichzeitig. Was kannst du aus einem kleineren Fehler folgern?",
      "Nur die Kombination war im Versuch besser.",
      "Breite allein war entscheidend.",
      "Daten allein waren entscheidend.",
      "Die Einflüsse sind vermischt.",
      "Suche einen kontrollierten Vergleich.",
    ],
    [
      "Ein Team wählt aus vielen Netzen das mit dem kleinsten Fehler auf vier Prüfstellen. Wie prüft es die Auswahl unabhängig?",
      "Mit weiteren unbenutzten Orten",
      "Mit denselben vier Stellen",
      "Nur mit den Trainingsorten",
      "Die vier Prüfstellen beeinflussten bereits die Auswahl.",
      "Vermeide eine doppelte Nutzung.",
    ],
  ],
  lab: models.training,
});

export const cluster = topic({
  id: "cluster",
  title: "k-Means in Schritten",
  subtitle: "Messreihen aufteilen und neue Zentren bestimmen",
  paragraphs: [
    "Wähle k Startzentren. Ordne jeden Messwert dem nächstgelegenen Zentrum zu. Ersetze jedes Zentrum durch den Mittelwert seiner Gruppe. Wiederhole die Schritte, bis sich die Zuordnung nicht mehr ändert. Das Verfahren sucht kleine quadratische Abstände innerhalb der Gruppen. Der Start kann das Ergebnis beeinflussen.",
    "In unserer eindimensionalen Werkstatt starten die ersten k Werte als Zentren. Bei gleichem Abstand gewinnt das frühere Zentrum. Leere Gruppen behalten ihr Zentrum. Die Anzeige ordnet die Punkte nach jeder Aktualisierung neu zu. Probiere einen Extremwert und vergleiche verschiedene k. Begründe, welche Gruppen für deinen Messzweck sinnvoll sind.",
  ],
  example:
    "<p>Für 1, 2, 8, 9 und k = 2 starten die Zentren bei 1 und 2. Die erste Zuordnung ergibt {1} und {2, 8, 9}. Nach dem Mitteln liegen die Zentren bei 1 und etwa 6,33. Jetzt wechselt 2 zur ersten Gruppe. Es folgen 1,5 und 8,5. Implementiere Zuordnung und Mittelwert als getrennte Funktionen und teste diesen Wechsel.</p>",
  rule: "k gibt die gewünschte Gruppenzahl vor. Die Daten bestimmen die Lage der Zentren mit.",
  terms: [
    ["Cluster", "Gruppe von Datenpunkten."],
    ["Zentrum", "Bei k-Means der Mittelwert der zugeordneten Punkte nach dem Update."],
  ],
  quiz: [
    "Was geschieht direkt vor dem Neuberechnen der Zentren?",
    "Punkte zuordnen",
    "Labels nachschlagen",
    "k verdoppeln",
    "Die Mittelwerte brauchen Gruppenmitglieder.",
  ],
  guided: [
    [
      "Wo liegt das Zentrum von 2, 4 und 9?",
      "5",
      "4",
      "7,5",
      "15 geteilt durch 3 ergibt 5.",
      "Addiere alle Werte.",
    ],
    [
      "Wohin geht 5 bei den Zentren 2 und 8 im Modell?",
      "Zum ersten Zentrum",
      "Zum zweiten Zentrum",
      "In eine neue Gruppe",
      "Beide Abstände sind 3, deshalb entscheidet die Reihenfolge.",
      "Prüfe die Gleichstandsregel.",
    ],
  ],
  transfer: [
    [
      "Eine Gruppe enthält 8 und 9. Was passiert mit ihrem Mittel, wenn 9 durch 15 ersetzt wird?",
      "Es wächst um 3.",
      "Es wächst um 6.",
      "Es bleibt bei 8,5.",
      "Die Gesamtsumme wächst um 6 bei zwei Punkten.",
      "Halte die Zuordnung fest.",
    ],
    [
      "Vier verschiedene Punkte haben bei vier Zentren Fehler null. Was beweist das?",
      "Jeder kann sein eigenes Zentrum sein.",
      "Vier Gruppen sind fachlich ideal.",
      "Weitere Messungen sind überflüssig.",
      "Der Fehler allein belohnt viele Zentren.",
      "Prüfe den Nutzen der Verdichtung.",
    ],
  ],
  lab: models.cluster,
});

export const urteil = topic({
  id: "urteil",
  title: "Gesichtserkennung am Eingang",
  subtitle: "Fehlentscheidungen aus Sicht der Betroffenen bewerten",
  paragraphs: [
    "Ein automatischer Einlass könnte Wartezeiten verkürzen. Wer fälschlich abgewiesen wird, verliert Zeit oder verpasst eine Veranstaltung. Vergleiche Fehlerraten getrennt nach Gruppen. Unterscheide dabei abgewiesene Berechtigte von eingelassenen Unberechtigten.",
    "In der Werkstatt sind alle Personen berechtigt und die Zahlen erfunden. Sie sagen nichts über unberechtigte Zutritte aus. Wäge den Nutzen für den Veranstalter gegen den Umgang mit biometrischen Daten und mögliche Benachteiligung ab. Welche Alternative würdest du selbst nutzen? Wer nimmt Beschwerden an?",
  ],
  example:
    "<p>Bei einer Abweisung unter 20 in A und fünf unter 20 in B sind die Raten 5 % und 25 %. Insgesamt 15 % verdecken den Unterschied. Ich würde eine gleichwertige Karte und eine erreichbare Ansprechperson anbieten und bei anhaltenden Unterschieden den Scan aussetzen.</p>",
  rule: "Begründe eine Entscheidung mit Nutzen, möglichen Schäden, betroffenen Gruppen und einer überprüfbaren Alternative.",
  terms: [
    ["Fehlablehnung", "Eine berechtigte Person erhält keinen Zugang."],
    ["Prüfgruppe", "Teilmenge, für die das Ergebnis gesondert beurteilt wird."],
  ],
  quiz: [
    "Welche Größe fehlt bei einem Test nur mit Berechtigten?",
    "Rate fälschlich eingelassener Unberechtigter",
    "Zahl der Berechtigten",
    "Zahl der Ablehnungen",
    "Für diese Rate braucht man unberechtigte Testfälle.",
  ],
  guided: [
    [
      "Welcher Anteil entspricht fünf von zwanzig?",
      "25 %",
      "5 %",
      "20 %",
      "Fünf ist ein Viertel von zwanzig.",
      "Kürze den Bruch.",
    ],
    [
      "Vier von fünf Fehlern werden korrigiert. Wie viele bleiben?",
      "1",
      "4",
      "5",
      "Fünf minus vier ergibt eins.",
      "Zähle nur verbleibende Fälle.",
    ],
  ],
  transfer: [
    [
      "Eine Gruppe wird doppelt so oft abgewiesen wie eine gleich große zweite. Was fehlt im Bericht mit nur einer Gesamtrate?",
      "Die Verteilung der Nachteile",
      "Die Gesamtzahl allein",
      "Die Modellbezeichnung allein",
      "Eine mittlere Rate zeigt die Unterschiede nicht.",
      "Betrachte Betroffene getrennt.",
    ],
    [
      "Ein Verein verspricht eine Alternative, die erst nach Veranstaltungsende verfügbar ist. Was verbessert sie konkret?",
      "Zeitgleicher Zugang mit Karte",
      "Ein längerer Datenschutzhinweis",
      "Ein größeres Trainingsprotokoll",
      "Betroffene müssen die Veranstaltung erreichen können.",
      "Bewerte die Alternative aus Sicht der Gäste.",
    ],
  ],
  lab: models.urteil,
});
