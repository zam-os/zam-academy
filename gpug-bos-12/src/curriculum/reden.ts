import { classify, lesson } from "./helpers";

export const REDEN = [
  lesson(1, {
    id: "reden-diskutieren",
    title: "Reden analysieren und widersprechen",
    period: "Politische Sprache, Wirkung und Gespräch",
    intro: "Zerlege eine Rede in Behauptung, Beleg und Forderung. Erwäge anschließend einen begründeten Einwand.",
    paragraphs: [
      "Politische Reden reagieren auf eine Situation, wenden sich an bestimmte Adressaten und verfolgen eine Absicht. Unterscheide die Behauptung über die Wirklichkeit, den Beleg dafür und die Forderung nach einer Handlung. Wiederholung, Kontraste und Wir-Botschaften können Zustimmung fördern. Ihre Wirkung im Text und die tatsächliche Wirkung auf Menschen prüfst du getrennt.",
      "In der Rede an den US-Kongress vom Januar 1918 entwarf Woodrow Wilson Grundsätze für eine Nachkriegsordnung. Seine Forderung nach einem Staatenbund ist ein politisches Ziel. Ob sie verwirklicht wurde, prüfst du an späteren Quellen zum Völkerbund und zur amerikanischen Entscheidung über den Beitritt. Ein Redeziel ist kein Beleg für seine Umsetzung.",
      "Für eine heutige Diskussion kannst du dieselbe Methode verwenden. Jemand fordert einen Abendbus, weil viele Auszubildende spät Schichtende haben. Frage nach den Fahrzeiten und der Zahl der betroffenen Personen. Würdige zuerst das Anliegen und erkläre anschließend, welche Angaben für eine Entscheidung noch gebraucht werden.",
    ],
    takeaway: "Trenne Anliegen, Begründung und Wirkung. Antworte mit einem nachvollziehbaren Einwand und räume belegte Punkte ein.",
    sourceIds: ["curriculum", "wilson", "gg"],
    check: ["Welche Aussage ist eine politische Forderung?", "Die Gemeinde soll einen Abendbus einrichten.", ["Laut Fahrplan endet der Busbetrieb um 20 Uhr.", "Die Werksschicht endet laut Dienstplan um 21 Uhr."], "Die Forderung benennt eine Handlung. Fahrplan und Dienstplan können ihre Begründung stützen."],
    workshop: classify("Aussagen einer fiktiven Bürgerversammlung prüfen", ["Überprüfbare Angabe", "Forderung"], [
      ["Die letzte Haltestelle wird um 20 Uhr bedient.", 0, "Die Zeit ist im Fahrplan überprüfbar."],
      ["Die Gemeinde sollte eine spätere Fahrt bestellen.", 1, "Hier wird eine politische Handlung verlangt."],
      ["Zwei Schichten enden nach dem letzten Bus.", 0, "Dienstpläne können diese Aussage stützen."],
      ["Der Gemeinderat sollte eine Probephase beschließen.", 1, "Die Aussage formuliert einen gewünschten Beschluss."],
    ], "Prüfe die Tragfähigkeit der Belege, bevor du über die Forderung urteilst."),
    guided: ["Formuliere einen fairen Einwand zur Abendbus-Forderung. Nenne eine Zahl, die das Urteil verändern würde.", ["Erkenne das Problem an.", "Welche Information betrifft Reichweite oder Kosten?"], "Späte Schichten machen einen besseren Anschluss sinnvoll. Für die Entscheidung möchte ich wissen, wie viele Personen den Bus voraussichtlich nutzen. Eine befristete Probe würde zeigen, wann Bedarf besteht und welche Kosten entstehen.", ["Anliegen korrekt aufgegriffen.", "Konkrete Beleglücke benannt.", "Eigene Position begründet."]],
    transfer: ["In einer Schulversammlung fordert jemand eine spätere Bibliotheksschließung, weil alle nachmittags lernen wollten. Prüfe den Schluss und formuliere einen Gegenvorschlag.", ["Wie belastbar ist das Wort alle?", "Welche Prüfung macht den Gegenvorschlag fair?"], "Aus einzelnen Wortmeldungen folgt kein Bedarf aller Lernenden. Ich würde kurze Befragungen und die tatsächliche Auslastung vergleichen und bei erkennbarem Bedarf zunächst einen längeren Öffnungstag erproben. So bleibt das Anliegen ernst genommen und die Entscheidung überprüfbar.", ["Verallgemeinerung erkannt.", "Prüfung mit Daten vorgeschlagen.", "Faire Alternative begründet."]],
  }),
];
