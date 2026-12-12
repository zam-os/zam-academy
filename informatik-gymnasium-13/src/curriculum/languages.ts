import { topic } from "./topic";
import { models } from "../lab/models";

export const sprache = topic({
  id: "sprache",
  title: "Vom Aufdruck zur Sprache",
  subtitle: "Regeln für Schließfachnummern formulieren",
  paragraphs: [
    "Ein Alphabet ist ein endlicher Zeichenvorrat. Eine endliche Folge dieser Zeichen heißt Wort. Auch die leere Folge ε ist ein Wort. Eine formale Sprache wählt aus allen möglichen Wörtern genau die zulässigen aus.",
    "Die Syntax beschreibt die Form. Die Semantik gibt an, was ein Wort bedeutet. Formuliere eine Regel so, dass sich auch bei unbekannten Aufdrucken entscheiden lässt, ob sie passen. Teste dazu gezielt zu kurze Wörter und vertauschte Zeichen.",
  ],
  example:
    "<p>Auf A folgt genau eine Ziffer aus 0 bis 9. A0 und A9 bestehen den Formtest, AA und A10 scheitern. Im Flur gibt es nur die Fächer A1 bis A3. Daher bezeichnet A9 dort kein Fach.</p>",
  rule: "Ein syntaktisch korrektes Wort kann in seiner Umgebung ohne gültigen Bezug sein.",
  terms: [
    ["Alphabet", "Endliche Menge verfügbarer Zeichen."],
    ["Sprache", "Menge von Wörtern über einem Alphabet."],
  ],
  quiz: [
    "Was ist ε?",
    "Das Wort der Länge null",
    "Ein leeres Alphabet",
    "Eine Sprache ohne Wörter",
    "Die Länge zählt die Zeichen der Folge.",
  ],
  guided: [
    [
      "Wie viele Wörter erlaubt A mit genau einer Dezimalziffer?",
      "10",
      "9",
      "11",
      "Auch 0 ist eine Ziffer.",
      "Zähle von 0 bis 9.",
    ],
    [
      "Was scheitert schon am Formtest für A mit einer Ziffer?",
      "A12",
      "A0",
      "A9",
      "12 besteht aus zwei Zeichen.",
      "Zähle Zeichen nach A.",
    ],
  ],
  transfer: [
    [
      "Ein Datum muss aus zwei Ziffern, Punkt, Leerzeichen und Monatsname bestehen. Was zeigt 31. Februar als Kalendertag?",
      "Die Form stimmt, der Tag existiert nicht.",
      "Der Monatsname ist zu lang.",
      "Der Formtest prüft auch den Monat.",
      "Der Februar hat höchstens 29 Tage.",
      "Trenne Schreibweise und Bedeutung.",
    ],
    [
      "Ein Etikett hat zuerst R oder S, dann zweimal unabhängig 0 oder 1. Wie viele verschiedene Etiketten gibt es?",
      "8",
      "6",
      "4",
      "Jede der drei Positionen verdoppelt die Zahl der Folgen.",
      "Zeichne den Entscheidungsbaum.",
    ],
  ],
  lab: models.sprache,
});

export const grammatik = topic({
  id: "grammatik",
  title: "Grammatik und Syntaxdiagramm",
  subtitle: "Aus einer Regel einen Ableitungsbaum entwickeln",
  paragraphs: [
    "Eine Grammatik beginnt bei einem Startsymbol. Ersetze Nichtterminale nach Produktionsregeln, bis nur Terminalsymbole bleiben. Im Ableitungsbaum stehen die eingesetzten Regeln an Verzweigungen. Lies die Blätter von links nach rechts.",
    "In EBNF kennzeichnen Anführungszeichen Terminalsymbole. Der senkrechte Strich trennt Alternativen, eckige Klammern erlauben null oder ein Vorkommen, geschweifte null oder mehr. Im Syntaxdiagramm entsprechen ihnen Verzweigung, Umgehung und Rückweg.",
  ],
  example:
    '<p><code>S = "A" D {D}. D = "1" | "2".</code> Wähle eine Wiederholung. Aus S wird A D D, daraus A1 D und schließlich A12. Ohne die erste Pflichtziffer wäre auch A möglich. Zeichne für die Regel mit höchstens zwei Ziffern eine Umgehung der zweiten Ziffer.</p>',
  rule: "Jeder vollständige Weg durch das Diagramm erzeugt ein zulässiges Wort.",
  terms: [
    ["Nichtterminal", "Platzhalter mit Produktionsregel."],
    ["Terminal", "Zeichen, das bei der Ableitung stehen bleibt."],
  ],
  quiz: [
    "Was erzeugt eine Schleife mit Umgehung in EBNF?",
    "Wiederholung ab null",
    "Genau ein Zeichen",
    "Mindestens zwei Durchläufe",
    "Die Umgehung erlaubt auch den direkten Weg.",
  ],
  guided: [
    [
      "Wie viele Ziffern erlaubt A D [D]?",
      "Einmal oder zweimal",
      "Nur zweimal",
      "Beliebig oft",
      "Die erste Stelle ist Pflicht.",
      "Nur die zweite Stelle ist eingeklammert.",
    ],
    [
      "Welche Blätter ergeben sich aus S → A D und D → 2?",
      "A und 2",
      "S und D",
      "D und 2",
      "D wird durch 2 ersetzt.",
      "Lies nur Blätter.",
    ],
  ],
  transfer: [
    [
      "Ein Kürzel besteht aus mindestens einem B und optional einem X am Ende. Welche Struktur passt mit B und X als Terminalen?",
      "B {B} [X]",
      "{B} X",
      "[B] {X}",
      "Ein festes B sichert die Mindestlänge.",
      "Teste B und BBX.",
    ],
    [
      "Eine Bahnkarte erlaubt 1 oder 2, danach beliebig viele weitere Ziffern 1 oder 2. Wie schließt du das leere Wort aus?",
      "Eine Ziffer vor der Schleife erzwingen",
      "Eine Umgehung um alles legen",
      "Nur die Rückkante entfernen",
      "Eine Pflichtstelle muss auf jedem Weg liegen.",
      "Prüfe den kürzesten Weg.",
    ],
  ],
  lab: models.grammatik,
});

export const dea = topic({
  id: "dea",
  title: "Einen Automaten programmieren",
  subtitle: "Die Endung ab mit drei Zuständen erkennen",
  paragraphs: [
    "Ein deterministischer endlicher Automat (DEA) braucht Zustandsmenge, Eingabealphabet, Übergangsfunktion, Startzustand und Endzustandsmenge. Pro Zustand und Zeichen gibt es genau einen Nachfolger. Beim nichtdeterministischen Modell sind mehrere möglich. Ein Fangzustand hält jeden weiteren Lauf fest, etwa nach einem verbotenen Präfix.",
    "Für die Endung ab bedeutet q0 kein passender Rest, q1 zuletzt a und q2 zuletzt ab. Nur q2 akzeptiert. Auch von dort geht es weiter, falls Zeichen übrig sind. Eine Sprache heißt regulär, wenn ein endlicher Automat sie erkennt.",
  ],
  example:
    '<p>Für aab ist die Folge q0 → q1 → q1 → q2. Mit Zeilen für q0 bis q2 und Spalten für a und b kannst du den DEA so in Python testen.</p><pre><code>def endet_ab(wort):\n    t = [[1, 0], [1, 2], [1, 0]]\n    q = 0\n    for c in wort:\n        if c not in "ab": return False\n        q = t[q][int(c == "b")]\n    return q == 2</code></pre><p>Ändere die Tabelle für die Endung ba und teste ba, bba, bab und ε.</p>',
  rule: "Entscheide erst nach dem letzten Zeichen, ob der aktuelle Zustand akzeptiert.",
  terms: [
    ["Fangzustand", "Zustand, aus dem kein Zeichen herausführt."],
    ["Übergangsfunktion", "Ordnet Zustand und Eingabezeichen den Folgezustand zu."],
  ],
  quiz: [
    "Wo endet aba im korrekten Modell?",
    "q1",
    "q2",
    "q0",
    "Das letzte a eröffnet einen neuen möglichen Treffer.",
  ],
  guided: [
    [
      "Was folgt aus q1 bei b?",
      "q2",
      "q1",
      "q0",
      "Das gemerkte a wird zu ab ergänzt.",
      "Nutze die Bedeutung von q1.",
    ],
    [
      "Wie viele Tabelleneinträge braucht ein vollständiger DEA mit drei Zuständen und zwei Zeichen?",
      "6",
      "5",
      "9",
      "Jede Zeile enthält zwei Einträge.",
      "Multipliziere Zeilen und Spalten.",
    ],
  ],
  transfer: [
    [
      "Ein Entwickler beendet den Test beim ersten Besuch in q2. Welches Wort deckt den Fehler auf?",
      "abb",
      "ab",
      "aab",
      "Der letzte Buchstabe führt nach q0 zurück.",
      "Hänge an einen Treffer ein b an.",
    ],
    [
      "Bei der Endung ba steht q1 für ein letztes b. Wohin führt q1 bei b?",
      "q1",
      "q2",
      "Fangzustand",
      "Das neue b bleibt als möglicher Anfang verfügbar.",
      "Teste bba.",
    ],
  ],
  lab: models.dea,
});

export const klammern = topic({
  id: "klammern",
  title: "Wo endliche Zustände nicht reichen",
  subtitle: "Beliebig tiefe Schachtelung begründen",
  paragraphs: [
    "Für eine Klammerart genügt eine Bilanz. Erhöhe sie beim Öffnen, senke sie beim Schließen. Sie darf nie negativ sein und muss am Ende null sein. Ein fester Grenzwert für die Tiefe lässt sich mit endlich vielen Zuständen und einem Fehlerzustand überwachen.",
    "Betrachte einen DEA mit m Zuständen und die m + 1 Präfixe aus null bis m öffnenden Klammern. Zwei verschiedene Tiefen erreichen denselben Zustand. Hänge genau so viele schließende Klammern an, wie zur kleineren Tiefe passen. Der Automat entscheidet beide Wörter gleich, obwohl eines offen bleibt.",
  ],
  example:
    "<p>Bei (()) lautet die Bilanz 0, 1, 2, 1, 0. Bei ())( erhältst du 0, 1, 0, −1, 0. Das zweite Wort scheitert schon vor dem Ende. Eine Programmiersprache mit beliebig verschachtelten Blöcken braucht für diese Prüfung zusätzlichen Speicher.</p>",
  rule: "Keine feste endliche Zustandszahl unterscheidet alle benötigten Schachtelungstiefen.",
  terms: [
    ["Präfix", "Anfangsstück eines Wortes."],
    ["Nicht regulär", "Von keinem endlichen Automaten erkennbar."],
  ],
  quiz: [
    "Was fehlt bei einer bloßen Zählung beider Klammerarten?",
    "Die Reihenfolge der Präfixe",
    "Die Länge des Wortes",
    "Der Zeichenvorrat",
    "Eine Klammer kann schon vor dem ersten Öffnen schließen.",
  ],
  guided: [
    [
      "Welche maximale Tiefe hat ()(())?",
      "2",
      "3",
      "1",
      "Das erste Paar ist vor dem zweiten Teil geschlossen.",
      "Verfolge die höchste Bilanz.",
    ],
    [
      "Wie viele reine Öffnungspräfixe erzwingen bei fünf Zuständen eine Kollision?",
      "6",
      "5",
      "4",
      "Sechs Präfixe verteilen sich auf fünf Zustände.",
      "Nutze das Schubfachprinzip.",
    ],
  ],
  transfer: [
    [
      "Ein Protokoll begrenzt die Tiefe auf drei. Was genügt für eine Klammerart?",
      "Zustände für 0 bis 3 und ein Fangzustand",
      "Unbeschränkter Speicher",
      "Nur ein Zustand für gerade Länge",
      "Auch Unterlauf und Überlauf lassen sich abfangen.",
      "Die Grenze ist fest.",
    ],
    [
      "Zwei Öffnungspräfixe mit Tiefe 2 und 5 enden im selben Zustand. Welcher Anhang belegt den Fehler?",
      "Zwei schließende Klammern",
      "Eine öffnende Klammer",
      "Das leere Wort",
      "Nur Tiefe 2 wird vollständig geschlossen.",
      "Wähle einen Anhang, der genau ein Wort gültig macht.",
    ],
  ],
  lab: models.klammern,
});

export const nea = topic({
  id: "nea",
  title: "Nichtdeterminismus",
  subtitle: "Eine Vermutung durch einen vollständigen Lauf belegen",
  paragraphs: [
    "Ein nichtdeterministischer endlicher Automat (NEA) darf für dasselbe Paar aus Zustand und Zeichen keinen, einen oder mehrere Nachfolger haben. Ein Wort gehört dazu, sobald mindestens ein vollständiger Lauf in einem Endzustand endet.",
    "Soll das zweitletzte Zeichen a sein, bleibt der Startzustand bei a oder b aktiv. Bei a kannst du zusätzlich nach q1 wechseln. Von dort führt genau ein weiteres Zeichen ins Ziel. Das Ziel hat keine Ausgänge. Ein DEA kann die Menge aller momentan möglichen Zustände speichern.",
  ],
  example:
    "<p>Bei aab wechselt ein Lauf schon beim ersten a und endet zu früh. Ein zweiter wechselt beim zweiten a und verbraucht b als letztes Zeichen. Dieser Lauf belegt die Zugehörigkeit.</p>",
  rule: "Für die Annahme genügt ein erfolgreicher Lauf. Für die Ablehnung müssen alle Möglichkeiten scheitern.",
  terms: [
    ["Nichtdeterminismus", "Mehrere mögliche Fortsetzungen einer Rechnung."],
    ["Potenzmengenkonstruktion", "Mengen möglicher NEA-Zustände werden zu DEA-Zuständen."],
  ],
  quiz: [
    "Was belegt ein einzelner gescheiterter Lauf?",
    "Nur das Scheitern dieser Wahl",
    "Ablehnung des Wortes",
    "Eine nicht reguläre Sprache",
    "Eine andere Wahl kann zum Ziel führen.",
  ],
  guided: [
    [
      "Wo wechselt ein erfolgreicher Lauf bei baa?",
      "Beim zweiten Zeichen",
      "Am Anfang",
      "Beim letzten Zeichen",
      "Nach dem Wechsel muss ein Zeichen bleiben.",
      "Zähle vom Ende.",
    ],
    [
      "Warum scheitert abb?",
      "Das einzige a kommt zu früh.",
      "Das letzte Zeichen muss a sein.",
      "Das Wort ist zu kurz.",
      "Nach a bleiben zwei Zeichen.",
      "Vom Ziel führt keine Kante weiter.",
    ],
  ],
  transfer: [
    [
      "Wie viele Teilmengen liefern vier Zustände höchstens für die Umwandlung?",
      "16",
      "8",
      "24",
      "Jeder Zustand ist enthalten oder fehlt.",
      "Zähle auch die leere Menge.",
    ],
    [
      "Ein NEA soll a an drittletzter Stelle erkennen. Wie änderst du den Zweig nach der Vermutung?",
      "Zwei weitere Zeichen verlangen",
      "Beliebig oft im Ziel bleiben",
      "Direkt ins Ziel wechseln",
      "Nach dem drittletzten Zeichen bleiben genau zwei.",
      "Teste abb und abbb.",
    ],
  ],
  lab: models.nea,
});

export const turing = topic({
  id: "turing",
  title: "Eine Sprache auf dem Band erkennen",
  subtitle: "Konfigurationen einer Turingmaschine vergleichen",
  paragraphs: [
    "Eine Turingmaschine hat endlich viele Zustände und ein unbegrenzt erweiterbares Band. Das Bandalphabet enthält neben den Eingabezeichen etwa das Leerzeichen □. Ein Übergang liest am Kopf, schreibt ein Zeichen, bewegt den Kopf und wählt den nächsten Zustand.",
    "Bandinhalt, Kopfposition und Zustand bilden eine Konfiguration. Ein Erkenner muss auf jedem Wort seiner Sprache akzeptierend halten. Bei anderen darf er ablehnen oder endlos laufen. Ein Entscheider hält auf jeder Eingabe.",
  ],
  example:
    "<p>Entwirf den Test auf eine gerade Anzahl Einsen. Starte in gerade, wechsle bei 1 zwischen gerade und ungerade und behalte bei 0 den Zustand. Schreibe jeweils das gelesene Bit und gehe nach rechts. Bei □ halte mit Ja in gerade und sonst mit Nein. Für 101 ergeben sich ungerade, ungerade, gerade und Ja.</p>",
  rule: "Ein Entscheider liefert auch für jedes Wort außerhalb der Sprache in endlicher Zeit eine Antwort.",
  terms: [
    ["Bandalphabet", "Zeichenvorrat des Arbeitsspeichers."],
    ["Konfiguration", "Vollständige Momentaufnahme einer Rechnung."],
  ],
  quiz: [
    "Was geschieht mit ε im Paritätsbeispiel?",
    "Sofortige Annahme",
    "Sofortige Ablehnung",
    "Endlosschleife",
    "Der Startzustand bedeutet null Einsen.",
  ],
  guided: [
    [
      "In welchem Zustand steht der Kopf nach 11 vor dem Leerzeichen?",
      "gerade",
      "ungerade",
      "Nein",
      "Zwei Wechsel heben einander auf.",
      "Starte bei gerade.",
    ],
    [
      "Was bleibt bei einer gelesenen 0 im Modell gleich?",
      "Zustand",
      "Kopfposition",
      "Zahl der gelesenen Zeichen",
      "Nur eine 1 schaltet um.",
      "Beachte die Bewegung nach rechts.",
    ],
  ],
  transfer: [
    [
      "Wie erkennst du stattdessen eine ungerade Zahl von Einsen?",
      "Ja und Nein bei □ vertauschen",
      "Nur die Laufrichtung ändern",
      "Bei beiden Bits umschalten",
      "Die gespeicherte Parität reicht weiter aus.",
      "Ändere die Endentscheidung.",
    ],
    [
      "Eine Maschine läuft auf 00 endlos, akzeptiert aber genau die Wörter mit mindestens einer 1. Was ist sie für diese Sprache?",
      "Erkenner ohne Entscheidereigenschaft",
      "Entscheider",
      "Kein Erkenner",
      "00 gehört nicht zur Sprache, trotzdem müsste ein Entscheider halten.",
      "Prüfe die Anforderung für negative Fälle.",
    ],
  ],
  lab: models.turing,
});
