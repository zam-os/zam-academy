import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { fmt } from "../exercises/format";
import { badge, lines, node, wrapLines } from "../lab/draw";
import { aufbereitungLab, histogrammLab, median, simulationLab, wachstumLab } from "../lab/labs-data";
import { arrow, rect, text } from "../lab/svg";

/*
 * Lernbereiche „Visualisierung von Daten“ (W LB 7, T LB 8) and
 * „Modellbildung und Simulation“ (W LB 12; not in the course T).
 */

function verdict(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

// ─── Daten aufbereiten ───────────────────────────────────────────────────

export const datenaufbereitung = topic({
  id: "datenaufbereitung",
  title: "Daten für Analysen aufbereiten",
  subtitle: "Bereinigen, filtern, sortieren, aggregieren",
  why: "Rohdaten enthalten Doppelungen, Lücken und Tippfehler. Wer sie nicht aufbereitet, zieht aus korrekten Rechnungen falsche Schlüsse.",
  workshop: "Werkstatt: Eine Umfrage aufbereiten",
  paragraphs: [
    "Vor jeder Analyse werden Daten <strong>bereinigt</strong>: Doppelte Datensätze (Duplikate) werden entfernt, fehlende Werte erkannt und Werte in eine einheitliche Form gebracht (Einheiten, Datumsformat, Schreibweise). Unplausible Werte wie 999 Minuten Schulweg sind meist Tipp- oder Platzhalterfehler; man prüft sie und schließt sie begründet aus.",
    "Die wichtigsten <strong>Methoden der Datenanalyse</strong>: <strong>Filtern</strong> wählt die Datensätze aus, die zur Frage gehören (nur Klasse 12b). <strong>Sortieren</strong> ordnet nach einem Merkmal, z. B. um Extremwerte zu finden. <strong>Aggregieren</strong> fasst zusammen: Anzahl, Summe, Mittelwert, Median, Minimum, Maximum, oft je Gruppe. In der Tabellenkalkulation helfen Autofilter, Sortieren und Pivot-Tabellen, in Datenbanken WHERE, ORDER BY und GROUP BY.",
    "Der <strong>Mittelwert</strong> (Summe durch Anzahl) reagiert stark auf Ausreißer. Der <strong>Median</strong> ist der mittlere Wert der sortierten Liste (bei gerader Anzahl der Mittelwert der beiden mittleren) und bleibt bei Ausreißern stabil. Welche Kennzahl man wählt, hängt von der Frage und den Daten ab.",
  ],
  example:
    "<p>Zehn Antworten zum Schulweg enthalten ein Duplikat (Ali), einen fehlenden Wert (Emil) und den Tippfehler 999. Unbereinigt ist der Mittelwert der neun Zahlen 1 189 : 9 ≈ 132 Minuten, der Median 25 Minuten. Nach der Bereinigung bleiben sieben Werte mit Mittelwert 175 : 7 = 25 Minuten.</p>",
  rule:
    "Erst bereinigen (Duplikate, Lücken, unplausible Werte), dann filtern, sortieren und aggregieren. Der Median ist robust gegen Ausreißer, der Mittelwert nicht.",
  terms: [
    ["Bereinigung", "Duplikate entfernen, fehlende und unplausible Werte prüfen, Formate vereinheitlichen."],
    ["Aggregation", "Zusammenfassen vieler Werte, z. B. Anzahl, Summe, Mittelwert je Gruppe."],
    ["Median", "mittlerer Wert der sortierten Liste; robust gegen Ausreißer."],
  ],
  quiz: [
    "Die Werte 12, 15, 18, 20 und 500 sollen beschrieben werden. Welche Kennzahl beschreibt die typische Größe besser?",
    "der Median, 18",
    "der Mittelwert, 113",
    "das Maximum, 500",
    "Der Ausreißer 500 zieht den Mittelwert nach oben; der Median bleibt beim typischen Wert.",
  ],
  lab: aufbereitungLab(),
  numeric: [
    numeric("kennzahlen", (rng, level) => {
      const basis = Array.from({ length: 6 }, () => rng.int(8, 40));
      if (level === 1) {
        const m = median(basis);
        return {
          prompt: "Bestimme den Median der Werte.",
          given: [`Werte: ${basis.join(", ")}`],
          formulaHint: "Sortiere die Werte. Bei gerader Anzahl ist der Median der Mittelwert der beiden mittleren.",
          fields: [numberField("Median =", m, "", 1, [{ value: basis.reduce((a, b) => a + b, 0) / basis.length, hint: "Das ist der Mittelwert. Für den Median sortierst du und nimmst die Mitte." }])],
          steps: [`Sortiert: ${[...basis].sort((a, b) => a - b).join(", ")}`, "Die beiden mittleren Werte mitteln.", `<strong>${fmt(m, 1)}</strong>`],
        };
      }
      const mitFehler = [...basis, 999];
      const mw = basis.reduce((a, b) => a + b, 0) / basis.length;
      return {
        prompt: `Eine Messreihe enthält die Werte ${mitFehler.join(", ")}. Der Wert 999 ist ein Platzhalter für „keine Messung“. Bestimme den Mittelwert nach der Bereinigung.`,
        given: [],
        fields: [numberField("Mittelwert =", mw, "", 2, [{ value: mitFehler.reduce((a, b) => a + b, 0) / mitFehler.length, hint: "Der Platzhalter 999 muss vor der Berechnung entfernt werden." }])],
        steps: ["999 ist kein Messwert und wird entfernt.", `Summe ${basis.reduce((a, b) => a + b, 0)} : ${basis.length}`, `<strong>${fmt(mw, 2)}</strong>`],
      };
    }),
  ],
  guided: [
    ["Was bedeutet Filtern bei der Datenanalyse?", "nur die Datensätze auswählen, die zur Frage gehören", "Daten nach Größe ordnen", "Daten zu einer Summe zusammenfassen", "Filtern wählt aus, Sortieren ordnet, Aggregieren fasst zusammen.", "Auswählen, ordnen oder zusammenfassen?"],
    ["In einer Liste steht dieselbe Bestellung zweimal. Wie heißt der Schritt, der das behebt?", "Duplikate entfernen (Bereinigung)", "Aggregation", "Visualisierung", "Doppelte Datensätze verfälschen Anzahl und Summe.", "Was ist doppelt?"],
    ["Welche Kennzahl reagiert stark auf einen einzelnen Ausreißer?", "der Mittelwert", "der Median", "die Anzahl", "Im Mittelwert steckt jeder Wert mit seinem ganzen Betrag.", "Was passiert mit der Summe bei 999?"],
    ["Mit welchem Werkzeug der Tabellenkalkulation fasst man Umsätze je Region zusammen?", "Pivot-Tabelle", "Rechtschreibprüfung", "Seitenansicht", "Die Pivot-Tabelle aggregiert je Gruppe.", "Zusammenfassen je Gruppe …"],
  ],
  transfer: [
    ["Ein Onlineshop erfasst Preise teils als „19,90 €“, teils als „EUR 19,9“ und teils als „19 Euro 90“. Was ist vor der Auswertung nötig?", "die Werte in ein einheitliches Zahlenformat bringen", "nur die Werte mit € behalten", "die Spalte löschen", "Uneinheitliche Formate lassen sich nicht rechnen oder sortieren.", "Kann man so summieren?"],
    ["Gehälter in einer Firma: viele zwischen 2 500 € und 4 000 €, ein Vorstand mit 40 000 €. Welche Kennzahl beschreibt ein „typisches“ Gehalt?", "der Median", "der Mittelwert", "das Maximum", "Der Median wird vom Spitzengehalt nicht verzerrt.", "Welche Kennzahl ist robust?"],
    ["In einer Umfrage fehlen bei 30 von 200 Personen die Altersangaben. Was ist ein sinnvolles Vorgehen?", "die Lücken erkennen, dokumentieren und bei Altersauswertungen nur vollständige Angaben verwenden", "fehlende Werte durch 0 ersetzen", "die ganze Umfrage verwerfen", "0 würde den Mittelwert verfälschen; transparent mit Lücken umgehen.", "Was bedeutet eine 0 als Alter?"],
    ["Gesucht: die fünf Artikel mit dem höchsten Umsatz. Welche Schritte?", "Umsatz je Artikel aggregieren, absteigend sortieren, die ersten fünf nehmen", "nach Artikelname sortieren", "nur die teuersten Artikel filtern", "Erst zusammenfassen, dann ordnen.", "Was muss zuerst berechnet werden?"],
  ],
});

// ─── Daten visualisieren ─────────────────────────────────────────────────

export const diagramme = topic({
  id: "diagramme",
  title: "Daten zielgruppengerecht visualisieren",
  subtitle: "Diagrammarten, Histogramm, ehrliche Achsen",
  why: "Ein gutes Diagramm macht einen Zusammenhang auf einen Blick sichtbar; ein schlechtes führt in die Irre, auch wenn jede Zahl stimmt.",
  workshop: "Werkstatt: Ein Histogramm gestalten",
  paragraphs: [
    "Die Diagrammart folgt der Frage: <strong>Säulen- oder Balkendiagramme</strong> vergleichen Kategorien, <strong>Liniendiagramme</strong> zeigen Entwicklungen über die Zeit, <strong>Kreisdiagramme</strong> zeigen Anteile an einem Ganzen (nur bei wenigen Anteilen), <strong>Streudiagramme</strong> zeigen den Zusammenhang zweier Merkmale.",
    "Ein <strong>Histogramm</strong> zeigt die Verteilung eines Merkmals: Die Werte werden in Klassen gleicher Breite eingeteilt (z. B. 0 bis unter 10 Minuten), und die Säulen stehen ohne Lücke nebeneinander. Die <strong>Klassenbreite</strong> entscheidet über die Aussage: Zu schmale Klassen zerfasern die Verteilung, zu breite verwischen sie. Oft passen 5 bis 10 Klassen.",
    "<strong>Zielgruppenorientiert</strong> heißt: aussagekräftiger Titel, beschriftete Achsen mit Einheiten, Quellenangabe, wenige und gut unterscheidbare Farben, keine 3D-Effekte. Bei Säulendiagrammen beginnt die Hochachse bei 0; eine abgeschnittene Achse übertreibt Unterschiede. Für die Geschäftsleitung genügt die Kernaussage, für Fachleute darf es detaillierter sein.",
  ],
  example:
    "<p>40 Schulwege in Klassen zu 10 Minuten ergeben die Häufigkeiten 2, 6, 13, 9, 6 und 4. Das Histogramm zeigt sofort: Die meisten brauchen 20 bis unter 30 Minuten. Beginnt die Hochachse bei 3 statt bei 0, ragt die höchste Säule 10 statt 13 Einheiten auf, die zweithöchste nur 6 statt 9: Der Unterschied wirkt wie das 1,7-Fache, obwohl 13 zu 9 nur etwa das 1,4-Fache ist.</p>",
  rule:
    "Die Frage bestimmt die Diagrammart: Vergleich (Säulen), Entwicklung (Linie), Anteil (Kreis), Verteilung (Histogramm), Zusammenhang (Streudiagramm). Achsen beschriften, bei Säulen bei 0 beginnen, Quelle nennen.",
  terms: [
    ["Histogramm", "Verteilung eines Merkmals in Klassen gleicher Breite, Säulen ohne Lücken."],
    ["Klassenbreite", "Spanne einer Klasse; Anzahl der Klassen = Spannweite : Klassenbreite."],
    ["Abgeschnittene Achse", "Hochachse beginnt nicht bei 0 und übertreibt Unterschiede."],
  ],
  quiz: [
    "Der Umsatz eines Shops soll für jeden Monat der letzten drei Jahre gezeigt werden. Welches Diagramm passt?",
    "ein Liniendiagramm",
    "ein Kreisdiagramm",
    "ein Histogramm",
    "Entwicklungen über die Zeit zeigt man mit einer Linie; Kreise zeigen Anteile, Histogramme Verteilungen.",
  ],
  lab: histogrammLab(),
  numeric: [
    numeric("klassen", (rng, level) => {
      const werte = Array.from({ length: 12 }, () => rng.int(0, 49));
      const von = rng.pick([10, 20, 30]);
      const anzahl = werte.filter((w) => w >= von && w < von + 10).length;
      if (level === 1) {
        return {
          prompt: `Wie viele Werte gehören in die Klasse ${von} bis unter ${von + 10}?`,
          given: [`Werte: ${werte.join(", ")}`],
          formulaHint: `Zähle alle Werte w mit ${von} ≤ w < ${von + 10}; der Wert ${von + 10} gehört schon zur nächsten Klasse.`,
          fields: [numberField("Anzahl =", anzahl, "", 0)],
          steps: [`Gesucht: ${von} ≤ w < ${von + 10}`, `Treffer: ${werte.filter((w) => w >= von && w < von + 10).join(", ") || "keine"}`, `<strong>${anzahl}</strong>`],
        };
      }
      const anteil = (anzahl / werte.length) * 100;
      return {
        prompt: `Eine Spedition misst 12 Lieferzeiten in Stunden: ${werte.join(", ")}. Welcher Anteil der Lieferungen liegt in der Klasse ${von} bis unter ${von + 10} Stunden? Gib den Anteil in Prozent an.`,
        given: [],
        fields: [numberField("Anteil =", anteil, "%", 1, [{ value: anzahl, hint: "Das ist die absolute Häufigkeit. Teile durch 12 und rechne in Prozent um." }])],
        steps: [`Anzahl in der Klasse: ${anzahl}`, `${anzahl} : 12 · 100 %`, `<strong>${fmt(anteil, 1)} %</strong>`],
      };
    }),
  ],
  guided: [
    ["Welches Diagramm zeigt die Anteile von drei Parteien an allen Stimmen?", "ein Kreisdiagramm", "ein Liniendiagramm", "ein Streudiagramm", "Anteile an einem Ganzen mit wenigen Kategorien: Kreis.", "Ganzes und Anteile …"],
    ["Was unterscheidet ein Histogramm von einem Säulendiagramm?", "Die Säulen stehen für Klassen eines Merkmals und berühren sich.", "Ein Histogramm hat immer Farben.", "Ein Histogramm zeigt Anteile am Ganzen.", "Die Klassen grenzen lückenlos aneinander.", "Kategorien oder Klassen?"],
    ["Wo sollte die Hochachse eines Säulendiagramms beginnen?", "bei 0", "beim kleinsten Wert", "beim Mittelwert", "Sonst wirken Unterschiede größer, als sie sind.", "Was passiert, wenn man die Achse abschneidet?"],
    ["Welches Diagramm zeigt, ob Lernzeit und Note zusammenhängen?", "ein Streudiagramm", "ein Kreisdiagramm", "ein Histogramm", "Zwei Merkmale je Person: Punkte im Koordinatensystem.", "Wie viele Merkmale je Person?"],
  ],
  transfer: [
    ["Ein Werbeplakat zeigt zwei Säulen „Wir 98 %, Konkurrenz 95 %“; unsere Säule ist dreimal so hoch. Was ist passiert?", "Die Hochachse beginnt nicht bei 0.", "Die Säulen sind falsch beschriftet.", "Es ist ein Histogramm.", "Eine abgeschnittene Achse übertreibt den kleinen Unterschied.", "Wo beginnt die Achse?"],
    ["Werte von 0 bis 60 Minuten sollen mit 6 Klassen dargestellt werden. Welche Klassenbreite?", "10 Minuten", "6 Minuten", "60 Minuten", "Spannweite : Anzahl der Klassen = 60 : 6 = 10.", "Teile die Spannweite durch die Anzahl der Klassen."],
    ["Die Schulleitung soll in einer Minute erfassen, wie sich die Anmeldezahlen seit 2015 entwickelt haben. Was präsentierst du?", "ein Liniendiagramm mit Titel, beschrifteten Achsen und Quelle", "eine Tabelle mit allen Einzelanmeldungen", "ein 3D-Kreisdiagramm", "Zielgruppengerecht: eine Kernaussage, sofort lesbar.", "Welche Darstellung zeigt Entwicklung auf einen Blick?"],
    ["Ein Histogramm mit Klassenbreite 1 Minute zeigt viele Säulen mit 0 oder 1 Wert. Was verbessert die Aussage?", "breitere Klassen wählen", "Farben ändern", "ein Kreisdiagramm wählen", "Zu schmale Klassen zerfasern die Verteilung.", "Wie viele Werte stecken in einer Klasse?"],
  ],
});

// ─── Wortmodell, Wirkungsdiagramm, Flussdiagramm ─────────────────────────

function wirkung(nodes: Array<[number, number, string]>, edges: Array<[number, number, string]>, highlight = -1): string {
  let svg = "";
  edges.forEach(([a, b, sign], i) => {
    const [x1, y1] = nodes[a];
    const [x2, y2] = nodes[b];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ox = (-dy / len) * 12;
    const oy = (dx / len) * 12;
    svg += arrow(x1 + (dx / len) * 60 + ox, y1 + (dy / len) * 24 + oy, x2 - (dx / len) * 60 + ox, y2 - (dy / len) * 24 + oy, i === highlight ? "lab-ok-stroke" : "lab-axis", 1.8);
    svg += text((x1 + x2) / 2 + ox * 2, (y1 + y2) / 2 + oy * 2 + 4, sign, `lab-text lab-text-strong ${sign === "+" ? "lab-text-a" : sign === "−" ? "lab-text-b" : ""}`, "middle");
  });
  nodes.forEach(([x, y, name]) => {
    svg += node(x - 60, y - 20, 120, 40, name, "lab-fill-c");
  });
  return svg;
}

export const wirkungsdiagramm = topic({
  id: "wirkungsdiagramm",
  title: "Vom Wortmodell zum Flussdiagramm",
  subtitle: "Kausale Zusammenhänge, Rückkopplungen, Bestände und Flüsse",
  why: "Wer einen Vorgang aus Wirtschaft, Ökologie oder Technik modelliert, muss erst die Ursachen und Wirkungen sauber ordnen. Das ist die Grundlage jeder Simulation.",
  workshop: "Werkstatt: Wirkungen und Bestände ordnen",
  paragraphs: [
    "Modellbildung beginnt mit der <strong>Analyse des realen Systems</strong>: Welche Größen sind wichtig, welche kann man vernachlässigen? Das <strong>Wortmodell</strong> beschreibt die Zusammenhänge in Sätzen: „Je mehr Geld auf dem Konto ist, desto mehr Zinsen gibt es; die Zinsen erhöhen das Guthaben.“",
    "Im <strong>Kausal- oder Wirkungsdiagramm</strong> stehen die Größen mit Pfeilen. Ein <strong>+</strong> bedeutet gleichgerichtet (mehr Ursache, mehr Wirkung), ein <strong>−</strong> entgegengerichtet (mehr Ursache, weniger Wirkung). Ein geschlossener Kreis ist eine <strong>Rückkopplung</strong>: Mit einer geraden Anzahl von Minuszeichen (auch null) ist sie <strong>verstärkend</strong> (Wachstum), mit einer ungeraden Anzahl <strong>ausgleichend</strong> (Stabilisierung).",
    "Das <strong>Flussdiagramm</strong> nach System Dynamics (der Wirkungsplan einer Modellbildungssoftware) unterscheidet <strong>Bestandsgrößen</strong> (Rechteck, sie speichern: Guthaben, Bevölkerung, Wasser im Becken), <strong>Flussgrößen</strong> (Ventil, sie ändern einen Bestand je Zeiteinheit: Zinsen, Geburten, Zulauf) und <strong>Hilfsgrößen und Konstanten</strong> (Kreis, z. B. Zinssatz, Geburtenrate). Die Software berechnet daraus Schritt für Schritt: neuer Bestand = alter Bestand + (Zufluss − Abfluss) · Δt.",
  ],
  example:
    "<p>Wortmodell Sparkonto: Guthaben → (+) Zinsen → (+) Guthaben ist eine verstärkende Rückkopplung. Flussdiagramm: Bestand „Guthaben“, Zufluss „Zinsen“ mit Zinsen = Zinssatz · Guthaben, Konstante „Zinssatz“ = 0,03 je Jahr. Abhebungen wären ein Abfluss.</p>",
  rule:
    "+ heißt gleichgerichtet, − entgegengerichtet. Eine Rückkopplung mit gerader Zahl von Minuszeichen verstärkt, mit ungerader gleicht aus. Bestände speichern, Flüsse ändern sie je Zeiteinheit, Konstanten steuern die Flüsse.",
  terms: [
    ["Wortmodell", "sprachliche Beschreibung der kausalen Zusammenhänge eines Systems."],
    ["Rückkopplung", "geschlossene Wirkungskette; verstärkend oder ausgleichend."],
    ["Bestand und Fluss", "Bestand speichert eine Menge, Fluss ändert sie je Zeiteinheit."],
  ],
  quiz: [
    "Bevölkerung → (+) Todesfälle → (−) Bevölkerung. Welche Rückkopplung ist das?",
    "eine ausgleichende Rückkopplung",
    "eine verstärkende Rückkopplung",
    "gar keine Rückkopplung",
    "Die Kette enthält ein Minuszeichen, also eine ungerade Zahl: Sie wirkt ausgleichend.",
  ],
  stations: [
    {
      goal: "Welches Vorzeichen hat der Pfeil von „Guthaben“ zu „Zinsen“?",
      options: ["+", "−", "kein Pfeil"],
      outcomes: [
        "Richtig: Mehr Guthaben bringt mehr Zinsen.",
        "Falsch: Mehr Guthaben bringt nicht weniger Zinsen.",
        "Falsch: Die Zinsen hängen direkt vom Guthaben ab.",
      ],
      success: 0,
      draw: (choice) => wirkung([[120, 70, "Guthaben"], [400, 70, "Zinsen"]], choice === 2 ? [[1, 0, "+"]] : [[0, 1, ["+", "−", ""][choice]], [1, 0, "+"]], 0) +
        verdict(160, ["Verstärkende Rückkopplung: exponentielles Wachstum.", "Dann würde mehr Guthaben das Wachstum bremsen.", "Ohne diesen Pfeil gäbe es keinen Zinseszins."][choice], choice === 0),
    },
    {
      goal: "Bestimme die Art der Rückkopplung Raumtemperatur → (−) Heizleistung → (+) Raumtemperatur.",
      options: ["verstärkend", "ausgleichend", "keine Rückkopplung"],
      outcomes: [
        "Falsch: Ein Minuszeichen in der Kette macht sie ausgleichend.",
        "Richtig: Wird es wärmer, heizt das Thermostat weniger; die Temperatur pendelt sich ein.",
        "Falsch: Die Kette ist geschlossen.",
      ],
      success: 1,
      draw: (choice) => wirkung([[120, 70, "Raumtemperatur"], [400, 70, "Heizleistung"]], [[0, 1, "−"], [1, 0, "+"]]) +
        verdict(160, ["Verstärkend bräuchte null oder zwei Minuszeichen.", "Ausgleichend: Regelkreis wie beim Thermostat.", "Die Kette ist geschlossen."][choice], choice === 1),
    },
    {
      goal: "Ordne im Modell „Wasserbecken mit Zulauf und Ablauf“ die Bestandsgröße zu.",
      options: ["Zulauf", "Wassermenge im Becken", "Öffnung des Ablaufs"],
      outcomes: [
        "Der Zulauf ist eine Flussgröße: Liter pro Minute.",
        "Richtig: Die Wassermenge wird gespeichert und ändert sich durch Zu- und Ablauf.",
        "Die Öffnung ist eine Konstante oder Hilfsgröße, die den Ablauf steuert.",
      ],
      success: 1,
      draw: (choice) =>
        rect(190, 40, 140, 70, choice === 1 ? "lab-fill-ok" : "lab-fill-a", 'rx="4"') + text(260, 80, "Wasser im Becken", "lab-text-small", "middle") +
        arrow(60, 75, 186, 75, choice === 0 ? "lab-ok-stroke" : "lab-axis", 3) + text(110, 66, "Zulauf", "lab-text-small", "middle") +
        arrow(334, 75, 460, 75, "lab-axis", 3) + text(400, 66, "Ablauf", "lab-text-small", "middle") +
        `<circle cx="400" cy="135" r="20" class="${choice === 2 ? "lab-fill-ok" : "lab-fill-c"}" />` + text(400, 172, "Öffnung", "lab-text-small", "middle") + arrow(400, 115, 400, 82, "lab-thin", 1.2) +
        verdict(195, ["Fluss, kein Bestand.", "Bestand: wird gespeichert.", "Konstante, kein Bestand."][choice], choice === 1),
    },
  ],
  guided: [
    ["Was bedeutet ein „+“ an einem Pfeil im Wirkungsdiagramm?", "Mehr Ursache führt zu mehr Wirkung.", "Die Größen werden addiert.", "Die Wirkung ist immer positiv für alle.", "+ heißt gleichgerichtet.", "Je mehr …, desto …"],
    ["Welche Größe ist im Modell einer Stadtbevölkerung ein Bestand?", "die Einwohnerzahl", "die Geburten pro Jahr", "die Geburtenrate", "Bestände speichern; Geburten pro Jahr sind ein Fluss, die Rate eine Konstante.", "Was wird gespeichert?"],
    ["Wie heißt die sprachliche Beschreibung der Zusammenhänge zu Beginn der Modellierung?", "Wortmodell", "Flussdiagramm", "Simulation", "Das Wortmodell steht am Anfang und wird dann konkretisiert.", "Mit Worten …"],
    ["Eine Rückkopplung enthält zwei Minuszeichen. Wie wirkt sie?", "verstärkend", "ausgleichend", "gar nicht", "Gerade Anzahl von Minuszeichen: verstärkend.", "Zähle die Minuszeichen."],
  ],
  transfer: [
    ["Mehr Fische im Teich → mehr Futterverbrauch → weniger Futter → weniger Nachwuchs → weniger Fische. Wie wirkt die Schleife?", "ausgleichend", "verstärkend", "gar nicht", "Ein Minuszeichen (mehr Verbrauch, weniger Futter) macht die Schleife ausgleichend.", "Zähle die entgegengerichteten Wirkungen."],
    ["Im Modell eines Lagers: Wareneingang pro Tag, Lagerbestand, Verkäufe pro Tag. Was ist Bestand, was Fluss?", "Lagerbestand ist Bestand; Wareneingang und Verkäufe sind Flüsse.", "Alle drei sind Bestände.", "Verkäufe sind der Bestand.", "Flüsse haben die Einheit „pro Zeit“.", "Welche Größe hat die Einheit Stück pro Tag?"],
    ["Warum lässt man bei einem Modell der Verzinsung die Bankgebühren zunächst weg?", "Ein Modell vereinfacht bewusst und betrachtet nur die für die Frage wichtigen Größen.", "Weil Gebühren verboten sind.", "Weil Software keine Gebühren kann.", "Modellieren heißt abstrahieren.", "Was ist der Zweck eines Modells?"],
    ["Mehr Nutzer einer App → mehr Empfehlungen → mehr Nutzer. Was erwartest du zunächst?", "schnelles, verstärktes Wachstum", "einen gleichbleibenden Bestand", "eine Schwingung", "Eine verstärkende Rückkopplung ohne Bremse führt zu exponentiellem Wachstum.", "Welche Rückkopplung liegt vor?"],
  ],
});

// ─── Wachstumsmodelle ────────────────────────────────────────────────────

export const wachstum = topic({
  id: "wachstum",
  title: "Modelltypen und Modellgleichungen",
  subtitle: "Lineares, exponentielles, beschränktes und logistisches Wachstum",
  why: "Ob Sparplan, Abkühlung oder Ausbreitung einer Nachricht: Wenige Grundmodelle beschreiben viele Vorgänge. Wer ihren typischen Verlauf kennt, erkennt sie wieder.",
  workshop: "Werkstatt: Vier Wachstumsmodelle",
  paragraphs: [
    "<strong>Lineares Wachstum</strong>: In jedem Schritt kommt derselbe Betrag d dazu, B(n) = B(0) + n · d; der Graph ist eine Gerade (z. B. Sparen ohne Zinsen, Geschwindigkeit im freien Fall v = g · t). <strong>Exponentielles Wachstum</strong>: In jedem Schritt kommt derselbe Anteil p dazu, B(n + 1) = B(n) · (1 + p) und B(n) = B(0) · (1 + p)<sup>n</sup>; der Graph wird immer steiler (Verzinsung mit Zinseszins).",
    "<strong>Beschränktes Wachstum</strong>: Der Zuwachs ist proportional zum Abstand zur Schranke S, B(n + 1) = B(n) + p · (S − B(n)); der Bestand nähert sich S immer langsamer (Abkühlen eines Getränks auf Raumtemperatur, Erwärmen). <strong>Logistisches Wachstum</strong>: B(n + 1) = B(n) + p · B(n) · (1 − B(n) : S); erst fast exponentiell, dann gebremst: eine S-Kurve (Ausbreitung einer neuen Technik, Population mit begrenztem Lebensraum).",
    "Modellgleichungen lassen sich schrittweise (rekursiv) mit einer Modellbildungssoftware oder Tabellenkalkulation berechnen; für lineares und exponentielles Wachstum gibt es auch die geschlossene, analytische Lösung. Der freie Fall ist ein weiteres Beispiel: s(t) = ½ · g · t<sup>2</sup> wächst quadratisch.",
  ],
  example:
    "<p>1 000 € werden mit 5 % Zinsen angelegt: nach einem Jahr 1 050 €, nach zwei Jahren 1 102,50 €, nach zehn Jahren 1 000 € · 1,05<sup>10</sup> ≈ 1 628,89 €. Ohne Zinseszins (linear, 50 € je Jahr) wären es nur 1 500 €.</p>",
  rule:
    "Linear: gleicher Betrag je Schritt (Gerade). Exponentiell: gleicher Anteil je Schritt, B(n) = B(0) · (1 + p)<sup>n</sup>. Beschränkt: Zuwachs ∼ Abstand zur Schranke. Logistisch: S-Kurve zwischen exponentiellem Start und Schranke.",
  terms: [
    ["Exponentielles Wachstum", "B(n) = B(0) · (1 + p)<sup>n</sup>, z. B. Zinseszins."],
    ["Beschränktes Wachstum", "B(n + 1) = B(n) + p · (S − B(n)), z. B. Abkühlung."],
    ["Logistisches Wachstum", "S-förmiger Verlauf mit Schranke S."],
  ],
  quiz: [
    "Ein heißer Tee kühlt in einem 20 °C warmen Raum ab. Welches Modell passt?",
    "beschränktes Wachstum (bzw. beschränkte Abnahme) mit der Schranke 20 °C",
    "exponentielles Wachstum ohne Schranke",
    "lineare Abnahme bis 0 °C",
    "Die Abkühlung ist umso schneller, je größer der Abstand zur Raumtemperatur ist; die Temperatur nähert sich 20 °C.",
  ],
  lab: wachstumLab(),
  numeric: [
    numeric("modellrechnung", (rng, level) => {
      if (level === 1) {
        const k0 = rng.pick([500, 1000, 2000, 4000]);
        const p = rng.pick([2, 3, 4, 5]);
        const n = rng.int(2, 5);
        const kn = k0 * (1 + p / 100) ** n;
        return {
          prompt: `Ein Kapital von ${fmt(k0, 0)} € wird ${n} Jahre lang mit ${p} % verzinst (Zinseszins). Wie hoch ist es am Ende?`,
          given: [`K(0) = ${fmt(k0, 0)} €`, `p = ${p} %`, `n = ${n}`],
          formulaHint: "Exponentielles Wachstum: K(n) = K(0) · (1 + p)^n mit p als Dezimalzahl.",
          fields: [numberField("K(n) =", kn, "€", 2, [{ value: k0 * (1 + (p / 100) * n), hint: "Das wäre lineares Wachstum ohne Zinseszins. Die Zinsen werden mitverzinst." }])],
          steps: [`K(${n}) = ${fmt(k0, 0)} · ${fmt(1 + p / 100, 2)}^${n}`, `${fmt(1 + p / 100, 2)}^${n} ≈ ${fmt((1 + p / 100) ** n, 4)}`, `<strong>${fmt(kn, 2)} €</strong>`],
        };
      }
      const t0 = rng.pick([80, 90]);
      const k = rng.pick([0.1, 0.2, 0.25]);
      const t1 = t0 + k * (20 - t0);
      const t2 = t1 + k * (20 - t1);
      return {
        prompt: `Ein Kaffee hat ${t0} °C, der Raum 20 °C. In jeder Minute nimmt die Temperatur um ${fmt(k * 100, 0)} % des Abstands zur Raumtemperatur ab. Welche Temperatur hat er nach 2 Minuten?`,
        given: [],
        fields: [numberField("T(2) =", t2, "°C", 1, [{ value: t0 - 2 * k * (t0 - 20), hint: "Der Abstand wird nach der ersten Minute kleiner; rechne Schritt für Schritt neu." }])],
        steps: [`T(1) = ${t0} + ${fmt(k, 2)} · (20 − ${t0}) = ${fmt(t1, 1)}`, `T(2) = ${fmt(t1, 1)} + ${fmt(k, 2)} · (20 − ${fmt(t1, 1)})`, `<strong>${fmt(t2, 1)} °C</strong>`],
      };
    }),
  ],
  guided: [
    ["Ein Bestand wächst jedes Jahr um 50 Stück. Welches Modell?", "linear", "exponentiell", "logistisch", "Gleicher Betrag je Schritt: linear.", "Betrag oder Anteil?"],
    ["Ein Bestand wächst jedes Jahr um 5 %. Welches Modell?", "exponentiell", "linear", "beschränkt", "Gleicher Anteil je Schritt: exponentiell.", "Betrag oder Anteil?"],
    ["Welcher Graph gehört zum logistischen Wachstum?", "eine S-Kurve, die sich der Schranke nähert", "eine Gerade", "eine immer steiler werdende Kurve ohne Grenze", "Erst schnell, dann gebremst durch die Schranke.", "Wie sieht ein gebremstes Wachstum aus?"],
    ["Wie lautet die Modellgleichung des exponentiellen Wachstums?", "B(n + 1) = B(n) + p · B(n)", "B(n + 1) = B(n) + d", "B(n + 1) = B(n) + p · (S − B(n))", "Der Zuwachs ist ein Anteil des aktuellen Bestands.", "Wovon hängt der Zuwachs ab?"],
  ],
  transfer: [
    ["Ein Smartphone-Modell verbreitet sich: Anfangs kaufen wenige, dann sehr viele, schließlich haben es fast alle Interessierten. Welches Modell?", "logistisch", "linear", "exponentiell ohne Grenze", "Wachstum mit Sättigung zeigt die S-Kurve.", "Gibt es eine Obergrenze?"],
    ["Bei einem Medikament baut der Körper jede Stunde 20 % des Wirkstoffs ab. Welcher Modelltyp beschreibt die Menge im Blut?", "exponentielle Abnahme", "lineare Abnahme", "logistisches Wachstum", "Gleicher Anteil je Schritt nimmt ab: Faktor 0,8.", "Betrag oder Anteil?"],
    ["Ein Stein fällt frei. Wie wächst die zurückgelegte Strecke mit der Zeit?", "quadratisch, s = ½ · g · t²", "linear, s = g · t", "beschränkt mit Schranke g", "Die Geschwindigkeit wächst linear, die Strecke quadratisch.", "Wie hängt s von t ab?"],
    ["Ein Modell sagt für eine Fischpopulation unbegrenztes exponentielles Wachstum voraus. Was ist die wichtigste Kritik?", "Der Lebensraum ist begrenzt; ein beschränktes oder logistisches Modell ist realistischer.", "Fische können sich nicht vermehren.", "Exponentielles Wachstum gibt es nie.", "Ein Modell muss zum realen System passen.", "Was begrenzt eine Population?"],
  ],
});

// ─── Simulation und Modellkritik ─────────────────────────────────────────

export const simulation = topic({
  id: "simulation",
  title: "Simulieren und Modelle bewerten",
  subtitle: "Räuber-Beute-Modell, Zeitschritt und Vergleich mit der Wirklichkeit",
  why: "Simulationen stützen Entscheidungen in Klimaforschung, Wirtschaft und Technik. Ihre Ergebnisse sind nur so gut wie das Modell und seine Parameter.",
  workshop: "Werkstatt: Räuber und Beute simulieren",
  paragraphs: [
    "Eine <strong>Simulation</strong> berechnet ein Modell Schritt für Schritt: Aus dem aktuellen Bestand und den Flüssen ergibt sich der Bestand nach einem Zeitschritt Δt (Euler-Verfahren). Man verändert <strong>Parameter</strong> gezielt, einen nach dem anderen, und beobachtet die Wirkung.",
    "Das <strong>Räuber-Beute-Modell</strong> (Lotka-Volterra) koppelt zwei Bestände: Beutetiere vermehren sich (a · B) und werden gefressen (b · B · R); Räuber vermehren sich durch Beute (c · B · R) und sterben (d · R). Die Simulation zeigt Schwingungen: Erst wächst die Beute, dann die Räuber, dann bricht die Beute ein, danach die Räuber. Die Räuberkurve folgt der Beutekurve phasenverschoben.",
    "Ergebnisse muss man <strong>überprüfen und bewerten</strong>: Stimmen sie mit Beobachtungen überein? Sind die Vereinfachungen vertretbar (keine Zufälle, konstante Raten, keine Krankheiten oder Jäger)? Ist der Zeitschritt klein genug? Ein zu großer Zeitschritt erzeugt Rechenfehler bis zu unmöglichen negativen Beständen. Ein Modell gilt nur in seinem Gültigkeitsbereich.",
  ],
  example:
    "<p>Bestand 60 Beutetiere, 10 Räuber, a = 0,6, Δt = 0,05. Änderung der Beute: (0,6 · 60 − 0,02 · 60 · 10) · 0,05 = (36 − 12) · 0,05 = 1,2. Neuer Bestand: 61,2 Beutetiere. Mit Δt = 1 wäre die Änderung 24 auf einmal: Der Rechenfehler wächst mit dem Zeitschritt.</p>",
  rule:
    "Simulation: neuer Bestand = alter Bestand + Änderungsrate · Δt, Schritt für Schritt. Parameter einzeln variieren, Ergebnisse mit der Wirklichkeit vergleichen und Vereinfachungen sowie Zeitschritt kritisch prüfen.",
  terms: [
    ["Euler-Verfahren", "B(t + Δt) = B(t) + Änderungsrate · Δt."],
    ["Räuber-Beute-Modell", "gekoppelte Bestände mit phasenverschobenen Schwingungen."],
    ["Modellkritik", "Vergleich mit der Realität, Vereinfachungen, Gültigkeitsbereich, Zeitschritt."],
  ],
  quiz: [
    "In einer Simulation werden Bestände plötzlich negativ. Was ist eine naheliegende Ursache?",
    "Der Zeitschritt Δt ist zu groß.",
    "Die Software rechnet mit zu vielen Nachkommastellen.",
    "Negative Bestände sind ein typisches Ergebnis des Modells.",
    "Beim Euler-Verfahren wachsen Rechenfehler mit Δt; ein kleinerer Zeitschritt verbessert die Näherung.",
  ],
  lab: simulationLab(),
  numeric: [
    numeric("eulerschritt", (rng, level) => {
      if (level === 1) {
        const b = rng.pick([200, 400, 500, 800]);
        const zu = rng.pick([20, 30, 40]);
        const ab = rng.pick([5, 10]);
        const neu = b + zu - (ab / 100) * b;
        return {
          prompt: `Ein Lager enthält ${b} Teile. Pro Tag kommen ${zu} Teile hinzu, ${ab} % des Bestands werden verkauft. Wie groß ist der Bestand nach einem Tag (Δt = 1)?`,
          given: [`Bestand: ${b}`, `Zufluss: ${zu} pro Tag`, `Abfluss: ${ab} % des Bestands pro Tag`],
          formulaHint: "Neuer Bestand = Bestand + (Zufluss − Abfluss) · Δt.",
          fields: [numberField("Bestand =", neu, "Teile", 0)],
          steps: [`Abfluss: ${ab} % von ${b} = ${(ab / 100) * b}`, `${b} + ${zu} − ${(ab / 100) * b}`, `<strong>${fmt(neu, 0)} Teile</strong>`],
        };
      }
      const a = rng.pick([0.4, 0.5, 0.6]);
      const bb = rng.pick([50, 60, 80]);
      const r = rng.pick([5, 10, 20]);
      const dt = rng.pick([0.1, 0.5]);
      const neu = bb + (a * bb - 0.02 * bb * r) * dt;
      return {
        prompt: `Räuber-Beute-Modell: ${bb} Beutetiere, ${r} Räuber, Vermehrungsrate a = ${fmt(a, 1)}, Fressrate 0,02, Zeitschritt Δt = ${fmt(dt, 1)}. Wie viele Beutetiere ergibt der nächste Simulationsschritt?`,
        given: [],
        fields: [numberField("B neu =", neu, "", 2, [{ value: bb + (a * bb - 0.02 * bb * r), hint: "Die Änderungsrate muss noch mit Δt multipliziert werden." }])],
        steps: [`Änderungsrate: ${fmt(a, 1)} · ${bb} − 0,02 · ${bb} · ${r} = ${fmt(a * bb - 0.02 * bb * r, 2)}`, `· Δt = ${fmt((a * bb - 0.02 * bb * r) * dt, 2)}`, `<strong>${fmt(neu, 2)}</strong>`],
      };
    }),
  ],
  guided: [
    ["Was bewirkt ein kleinerer Zeitschritt Δt?", "Die Simulation wird genauer, braucht aber mehr Rechenschritte.", "Die Simulation wird ungenauer.", "Das Ergebnis ändert sich nie.", "Kleinere Schritte verringern den Fehler des Euler-Verfahrens.", "Wie groß sind die Sprünge?"],
    ["Wie verlaufen Räuber- und Beutepopulation im Lotka-Volterra-Modell?", "Beide schwingen, die Räuber phasenverschoben hinter der Beute.", "Beide wachsen unbegrenzt.", "Die Räuber sterben sofort aus.", "Viel Beute → mehr Räuber → weniger Beute → weniger Räuber.", "Wer reagiert auf wen?"],
    ["Was passiert im Räuber-Beute-Modell, wenn es keine Räuber gibt?", "Die Beute wächst exponentiell.", "Die Beute stirbt aus.", "Die Beute bleibt konstant.", "Ohne Fressverluste bleibt nur der Term a · B.", "Welcher Term fällt weg?"],
    ["Warum verändert man in einer Simulation immer nur einen Parameter auf einmal?", "um seine Wirkung eindeutig zu erkennen", "weil die Software nur einen Regler hat", "weil Parameter sich nie beeinflussen", "Sonst weiß man nicht, welcher Parameter die Veränderung bewirkt hat.", "Wie findet man Ursachen?"],
  ],
  transfer: [
    ["Reale Daten über Luchse und Schneehasen zeigen Schwingungen, aber unregelmäßige. Wie bewertest du das Lotka-Volterra-Modell?", "Es erklärt das Grundmuster; Zufälle, Wetter und weitere Arten sind vereinfacht.", "Es ist wertlos, weil es nicht exakt passt.", "Es ist exakt, die Daten sind falsch.", "Modelle vereinfachen; man prüft, was sie erklären und was nicht.", "Was darf man von einem Modell erwarten?"],
    ["Eine Simulation der Lagerhaltung zeigt einen negativen Bestand. Was prüfst du?", "Zeitschritt und ob das Modell Verkäufe bei leerem Lager zulässt", "nur die Farbe des Diagramms", "nichts, negative Lager sind normal", "Negative Bestände zeigen Modell- oder Rechenfehler.", "Was ist in der Realität unmöglich?"],
    ["Ein Modell der Verzinsung soll mit der Wirklichkeit verglichen werden. Was ist ein sinnvoller Vergleich?", "die simulierten Kontostände mit echten Kontoauszügen über mehrere Jahre", "das Modell mit sich selbst bei gleichem Zinssatz", "die Farben der Diagramme", "Validierung: Simulationsergebnis mit realen Daten vergleichen.", "Womit vergleicht man ein Modell?"],
    ["Eine Klimasimulation liefert je nach angenommener Emission sehr verschiedene Ergebnisse. Was bedeutet das?", "Die Ergebnisse sind Szenarien; sie hängen von den gewählten Parametern ab.", "Die Simulation ist fehlerhaft.", "Nur das höchste Ergebnis ist richtig.", "Simulationen beantworten Wenn-dann-Fragen.", "Was wurde variiert?"],
  ],
});
