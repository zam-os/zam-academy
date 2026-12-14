import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "fr12-apprendre-strategies",
    lb: 6,
    unit: "4",
    covers: ["ga:063","ga:069","ga:070","ea:075","ea:081","ea:082","sp:045"],
    title: "Lernstrategien und Online-Angebote gezielt auswählen",
    intro: "Strategien werden nach Ziel, Schwierigkeit und Rückmeldung gewählt, nicht nach bloßer Gewohnheit.",
    explanation:
      "Kläre zuerst, was du später sicher können willst: Wort abrufen, Text verstehen, Aussprache steuern oder Argument formulieren. Wähle dann Abstandswiederholung, Retrieval, Vokabelnetz, Modelltext oder Hörbeispiel. Ein Online-Angebot wird nach Autor, Niveau, Aufgabe und Datenschutz geprüft; die Quantität von Übungen ist kein Qualitätsmerkmal.",
    takeaway:
      "Eine wirksame Lernstrategie verbindet konkretes Ziel, passende Übungsform, verteilte Wiederholung und überprüfbare Rückmeldung.",
    terms: [
      { term: "rappel actif", text: "bewusstes Abrufen aus dem Gedächtnis statt bloßem Wiedererkennen" },
      { term: "révision espacée", text: "planmäßiges Wiederholen in wachsenden Abständen über mehrere Tage" },
      { term: "feedback", text: "Rückmeldung, die den Fehler und den nächsten gezielten Übungsschritt sichtbar macht" },
    ],
    example: {
      title: "Wortschatz für eine Debatte",
      text: "Du brauchst « pourtant, suggérer, condition ». Du rufst sie ohne Liste ab, baust zwei Sätze und prüfst nach drei Tagen erneut.",
      analysis:
        "Aktives Abrufen und Satzgebrauch bearbeiten dasselbe spätere Leistungsziel. Das einfache Durchlesen des Hefts würde nur Wiedererkennen erzeugen.",
    },
    quiz: {
      question: "Welche Strategie passt am besten zu einem produktiven Sprachziel?",
      answer: "Aktiv abrufen, im Satz verwenden und zeitversetzt kontrollieren",
      wrong: ["Eine Liste nur mehrfach lesen und markieren", "Viele verschiedene Tools öffnen, ohne Ziel zu definieren"],
      explanation:
        "Produktives Können entsteht durch Abruf und Verwendung. Verteilte Kontrolle zeigt, ob es auch später verfügbar ist.",
    },
    steps: [
      "Formuliere das spätere Können als konkrete Aufgabe und Erfolgskriterium.",
      "Wähle eine Strategie nach Abruf, Verstehen, Produktion oder Aussprache.",
      "Plane zeitversetzte Wiederholung und eine verlässliche Rückmeldung ein.",
      "Prüfe das Ergebnis und ersetze unwirksame oder zu breite Übungen.",
    ],
    casework: {
      title: "Zwölf Apps statt eines Plans",
      story:
        "Eine Lernerin öffnet jeden Abend eine andere Plattform und wiederholt zehn Minuten Karten. In der schriftlichen Diskussion fehlen dennoch Konnektoren und Belegstruktur.",
    },
    tasks: {
      guided:
        "Erstelle einen Sieben-Tage-Lernplan mit Ziel, Methode, Rückmeldung und zwei Zeitpunkten für Abruf ohne Vorlage.",
      transfer:
        "Vergleiche drei Lernangebote für ein persönliches Ziel und entscheide anhand von Niveau, Aufgabe, Feedback, Datenschutz und Kosten.",
      guidedModel:
        "Ziel: zehn Konnektoren in einem Kommentar. Tag 1 aktiv abrufen und Satz schreiben, Tag 2 Text prüfen, Tag 4 ohne Liste abrufen, Tag 7 in neue Transferaufgabe. Rückmeldung erfolgt durch Kriterien und einen selbst markierten Fehler.",
      transferModel:
        "Ein Angebot enthält viele Inhalte, aber keine Aufgabe. Das zweite gibt freie Textproduktion und Kriterien, verlangt aber persönliche Daten. Das dritte liefert Modellaufgaben ohne Kontozwang. Für mein Ziel wähle ich das dritte und plane zusätzlich eigene Rückmeldung; die Auswahl bleibt transparent.",
    },
    sourceIds: ["larousse"],
  },
  {
    id: "fr12-dictionnaire-monolingue",
    lb: 6,
    unit: "4",
    covers: ["ga:064","ga:065","ea:076","ea:077","sp:047","sp:048"],
    title: "Das einsprachige Wörterbuch selbständig nutzen",
    intro: "Ein Wörterbucheintrag ist eine Forschungsquelle: Form, Bedeutung, Konstruktion, Register und Beispiele werden geprüft.",
    explanation:
      "Suche mit der passenden Grundform und lies zuerst das Kurzbeispiel, nicht nur die deutsche Übersetzung. Prüfe Wortart, Bedeutung, Präposition, Ergänzung, Register und Kollokationen. Mehrere Bedeutungen ordnest du durch Kontext. Bei Online-Wörterbüchern klärst du zusätzlich Urheber und Aktualität; ein Maschinenvorschlag ersetzt den lexikografischen Eintrag nicht.",
    takeaway:
      "Ein einsprachiges Wörterbuch nutzt du vollständig: Definition, Wortart, Konstruktion, Kollokation, Register und Beispielsatz werden im Kontext abgeglichen.",
    terms: [
      { term: "définition", text: "die einsprachige Bedeutungserklärung eines lexikografisch erfassten Wortes" },
      { term: "construction", text: "die Ergänzungen und Präpositionen, mit denen ein Verb oder Adjektiv verwendet wird" },
      { term: "exemple", text: "ein ausgewählter Satz, der Bedeutung und grammatische Verbindung demonstriert" },
    ],
    example: {
      title: "« Répondre à » statt direkte Übersetzung",
      text: "Die deutsche Frage « auf etwas antworten » wird im Wörterbuch als « répondre à quelque chose » gezeigt; ein Beispielsatz steht im formellen Kontext.",
      analysis:
        "Konstruktion und Register werden gleichzeitig sichtbar. Nur die deutsche Übersetzung zu übertragen könnte die Präposition falsch machen.",
    },
    quiz: {
      question: "Welche Reihenfolge nutzt den Wörterbucheintrag am sichersten?",
      answer: "Bedeutung → Wortart/Konstruktion → Beispiel/Register → Kontext",
      wrong: ["Erster Vorschlag → direkte Übersetzung → Satz", "Nur Synonyme vergleichen → längstes wählen"],
      explanation:
        "Der Eintrag muss in alle Teile zerlegt und anschließend mit dem Zielkontext verglichen werden.",
    },
    steps: [
      "Klare den Kontext und suche die richtige Grundform oder Schreibvariante.",
      "Lies Definition, Wortart, Konstruktion und Register vollständig.",
      "Vergleiche Kollokation oder Beispielsatz mit der eigenen Aussageabsicht.",
      "Setze die Form ein und kontrolliere Präposition, Ergänzung und Satzbezug.",
    ],
    casework: {
      title: "Zwei Bedeutungen von « issue »",
      story:
        "Ein Wörterbuch zeigt Ausgang, Lösung und Ergebnis. Im Bewerbungstext geht es um den Abschluss einer Ausbildung, im Umwelttext um eine Lösung eines Problems. Eine einzige Übersetzung passt nicht.",
    },
    tasks: {
      guided:
        "Dokumentiere zu sechs Wörtern Definition, Konstruktion, Register, Kollokation und selbst gebildeten Beispielsatz.",
      transfer:
        "Korrigiere zwölf Wörterbucheinträge in einem Text; entscheide bei Mehrdeutigkeit nach Kontext und erkläre eine falsche erste Übersetzung.",
      guidedModel:
        "Ich suche « participer » und lese « prendre part à ». Das Wörterbuch nennt die Präposition à; der Beispielsatz zeigt formellen Gebrauch. Mein Satz « participer à un projet européen » übernimmt Konstruktion und Kontext statt einer freien Übersetzung.",
      transferModel:
        "Bei « issue » prüfe ich die beiden Bedeutungseinträge gegen den Satz. Ergebnis der Prüfung verlangt « issue de », Lösung das Substantiv mit « trouver ». Ich wähle nicht die erste Bedeutung, sondern die, die Semantik und Konstruktion erfüllt; ein zweites Beispiel bestätigt.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr12-travail-scientifique",
    lb: 6,
    unit: "4",
    covers: ["ga:066","ga:067","ga:068","ea:078","ea:079","ea:080","sp:048"],
    title: "Einfach wissenschaftlich recherchieren, exzerpieren und belegen",
    intro: "Wissenschaftliches Arbeiten macht Weg, Quelle und Schlussfolgerung prüfbar.",
    explanation:
      "Formuliere eine Frage, recherchiere begrenzt und exzerpiere mit Fundstelle. Unterscheide Zitat, Paraphrase und eigene Deutung. Ein Exzerpt enthält Quelle, Seite oder Abschnitt, Kernaussage und mögliche Verwendung; erst mehrere Belege tragen eine Schlussfolgerung. Kennzeichne auch Widerspruch und relevante Lücken, statt eine einheitliche Linie künstlich zu bauen.",
    takeaway:
      "Recherche, Exzerpt und Textbeleg trennen Fundstelle, wörtliche oder paraphrasierte Aussage und eigene Deutung sichtbar voneinander.",
    terms: [
      { term: "question de recherche", text: "eine begrenzte, überprüfbare Leitfrage, die den Rechercheweg lenkt" },
      { term: "extrait", text: "ein ausgewähltes Zitat oder Paraphrase mit genauer Fundstelle und Aussage" },
      { term: "citation", text: "eine wörtlich übernommene Passage, deren Herkunft und Funktion erkennbar bleiben" },
    ],
    example: {
      title: "Kultursequenz mit drei Belegen",
      text: "Ein Exzerpt notiert Autor, Datierung, Abschnitt, Kernaussage und Frage « Wofür kann ich die Stelle nutzen? »; Zitatwörter bleiben in Anführungszeichen.",
      analysis:
        "Später kann unterschieden werden, was Quelle, was Paraphrase und was eigene Interpretation ist. Die Fundstelle macht Widerspruch und Wiederprüfung möglich.",
    },
    quiz: {
      question: "Welche Notiz ist ein brauchbares Exzerpt?",
      answer: "Quelle, Fundstelle, Kernaussage oder Zitat und eigene Verwendungsidee",
      wrong: ["Nur ein Satz ohne Autor und Fundstelle", "Eine fertig formulierte Deutung, die den Quellentext ersetzt"],
      explanation:
        "Das Exzerpt verbindet Material und mögliche Nutzung, ohne die Herkunft oder eigene Lesart zu verstecken.",
    },
    steps: [
      "Formuliere eine enge Frage und dokumentiere Suchbegriffe und Quellenweg.",
      "Notiere bei jedem Exzerpt Quelle, Fundstelle, Zitat oder Paraphrase und Kernaussage.",
      "Trenne eigene Deutung, mögliche Verwendung und Widerspruch.",
      "Baue die Schlussfolgerung aus mehreren Belegen und kennzeichne Grenzen.",
    ],
    casework: {
      title: "Ein Kommentar ohne Fundstelle",
      story:
        "Drei Aussagen stammen aus zwei Seiten, aber die Notizen enthalten weder Autor noch Seitenbereich. Eine wörtliche Stelle wurde paraphrasiert und fälschlich als eigene Formulierung übernommen.",
    },
    tasks: {
      guided:
        "Erstelle zu einem Thema fünf Exzerpte mit Quelle, Fundstelle, Zitat/Paraphrase, Kernaussage und möglicher Verwendung.",
      transfer:
        "Baue aus drei Quellen eine kurze, belegt begrenzte Antwort. Integriere ein Zitat, eine Paraphrase und einen Widerspruch korrekt.",
      guidedModel:
        "Quelle A: offizielles Dokument, Abschnitt 2, wörtliches Zitat zur Regel. Kernaussage: Zugang ist an Bedingungen geknüpft. Verwendung: Ausgangsbeleg. Quelle B: Interview, Absatz 3, Paraphrase zur Erfahrung. Widerspruch: Die persönliche Wirkung ist ungleich. Ein eigener Satz verbindet, ohne Quelle und Deutung zu vermischen.",
      transferModel:
        "Ich antworte mit dem beurteilten Unterschied zwischen Regel und Erfahrung. Das Zitat belegt den offiziellen Rahmen, die Paraphrase zeigt eine betroffene Perspektive, der Widerspruch begrenzt die Verallgemeinerung. Jede Aussage bleibt mit Quelle und Fundstelle überprüfbar.",
    },
    sourceIds: ["cnrtl"],
  },
  {
    id: "fr12-langues-comparer",
    lb: 6,
    unit: "4",
    covers: ["ga:071","ga:072","ea:074","ea:083","ea:084","ea:085","sp:049"],
    title: "Deutsch, Englisch und weitere Sprachen zum Lernen nutzen",
    intro: "Mehrsprachigkeit liefert Hypothesen über Wortbildung und Grammatik, aber keine automatische Gleichheit.",
    explanation:
      "Vergleiche Strukturen wie gérondif/gerund, Stilebenen, Wortfamilien und falsche Freunde. Achte auf gemeinsame Vorbilder und reale Funktionsunterschiede. Eine englische Form kann das Erkennen unterstützen, ist aber kein Beweis für gleiche französische Konstruktion. Halte positive Übertragung und abweichende Regel getrennt fest.",
    takeaway:
      "Sprachvergleich nutzt Ähnlichkeiten als Lernhypothese und testet deutsche, englische oder weitere Formen an französischer Funktion und Konstruktion.",
    terms: [
      { term: "transfert positif", text: "eine hilfreiche Ähnlichkeit, die im Zielsystem tatsächlich trägt" },
      { term: "faux ami", text: "ein ähnlich klingendes Wort in zwei Sprachen mit unterschiedlicher Bedeutung oder Verwendung" },
      { term: "catégorie grammaticale", text: "Funktion wie Subjekt, Objekt, Adverbiale oder Gerundium, die vor der Übertragung geprüft wird" },
    ],
    example: {
      title: "« gérondif » und « gerund »",
      text: "Englisch « by working » kann « en travaillant » unterstützen. « I enjoy working » und « j’aime travailler » zeigen jedoch unterschiedliche Konstruktionen.",
      analysis:
        "Die Ähnlichkeit liegt in Wortform und teilweise in Bedeutung, nicht in jeder syntaktischen Funktion. Der französische Kontext entscheidet.",
    },
    quiz: {
      question: "Was ist ein erfolgreicher Sprachvergleich?",
      answer: "Er prüft Ähnlichkeit und Funktion an konkreten französischen Sätzen",
      wrong: ["Er überträgt jede ähnlich klingende Form unverändert", "Er vermeidet alle Vergleiche, damit kein Fehler entsteht"],
      explanation:
        "Vergleich erhöht Aufmerksamkeit, wenn er als Hypothese getestet wird. Funktionsunterschiede werden ausdrücklich notiert.",
    },
    steps: [
      "Wähle ein Lernproblem und eine vergleichbare Struktur oder Wortfamilie.",
      "Formuliere die Hypothese aus einer bekannten Sprache präzise.",
      "Teste sie an mindestens zwei französischen Beispielen und markiere Funktionsunterschiede.",
      "Speichere positiven Transfer oder Warnung als konkrete, abrufbare Regel.",
    ],
    casework: {
      title: "Eine englische -ing-Form",
      story:
        "Ein Lernender setzt jedes « -ing » mit französischem gérondif gleich und schreibt « en travaillant » nach einem Verb des Gefallens. Zwei französische Beispiele zeigen unterschiedliche Funktion.",
    },
    tasks: {
      guided:
        "Vergleiche acht Wörter oder Strukturen aus Deutsch, Englisch und Französisch; markiere positiven Transfer, falschen Freund oder Funktionsunterschied.",
      transfer:
        "Erstelle eine sprachvergleichende Korrekturkarte für gérondif, Stilebene und zwei falsche Freunde; teste jede Warnregel an zwei Sätzen.",
      guidedModel:
        "Positiver Transfer: by doing → en faisant für eine Art und Weise. Warnung: to enjoy doing → aimer faire, kein gérondif. Faux ami: demander bedeutet fragen oder bitten; das ähnlich klingende deutsche demandieren bedeutet dagegen nachdrücklich fordern.",
      transferModel:
        "Ich leite keine pauschale Gleichheit ab. « en sachant » kann eine Bedingung ausdrücken; nach aimer steht der Infinitiv. Jedes Beispiel erhält einen deutschen oder englischen Vergleich und einen Satz, in dem die französische Funktion von der fremdsprachlichen abweicht.",
    },
    sourceIds: ["larousse", "cnrtl"],
  },
  {
    id: "fr12-strategies-comprendre-produire",
    lb: 6,
    unit: "4",
    covers: ["ga:073","ga:074","ea:086","sp:046","sp:050"],
    title: "Rezeptions- und Produktionsstrategien kombinieren",
    intro: "Kursorisch, selektiv und detailliert lesen oder hören wird erst durch eine spätere Produktionsabsicht routiniert.",
    explanation:
      "Wähle die Verstehensstrategie aus Auftrag und Text: kursorisch für Gesamtidee, selektiv für konkrete Information, detailliert für Beleg oder Sprache. Verbinde die Rezeptionsnotizen direkt mit einer Produktionsstruktur wie Präsentation, Kommentar oder Mediation. Ein erneuter Blick gilt nicht als Versagen, sondern als zielgerichtete Vertiefung nach einer ersten Orientierung.",
    takeaway:
      "Verstehens- und Produktionsstrategien werden je nach Aufgabe kombiniert: Orientierung, gezielte Suche, Detailprüfung und geordnete Verwendung.",
    terms: [
      { term: "lecture cursive", text: "ein zügiges Lesen zur ersten Gesamtorientierung und Struktur" },
      { term: "lecture sélective", text: "gezielte Suche nach konkreten Stellen oder Angaben" },
      { term: "lecture détaillée", text: "präzises Lesen einer ausgewählten Passage für Sprache, Beleg oder Deutung" },
    ],
    example: {
      title: "Vom Bericht zur Präsentation",
      text: "Zuerst liest du Titel und Struktur; dann suchst du drei Daten; anschließend liest du die Problempassage detailliert. Aus den Notizen entsteht eine These mit Gegenargument.",
      analysis:
        "Jeder Lesedurchgang hat ein anderes Ziel. Die Produktionsform legt fest, was als Notiz und was als genauer Beleg gebraucht wird.",
    },
    quiz: {
      question: "Wann wechselt man vom kursorischen zum detaillierten Lesen?",
      answer: "Wenn eine ausgewählte Stelle Sprache, Beleg oder Deutung genau tragen muss",
      wrong: ["Sobald das erste unbekannte Wort erscheint", "Erst nachdem die ganze Präsentation fertig ist"],
      explanation:
        "Detaillesen folgt einer Auswahlabsicht. Es wird dort eingesetzt, wo Genauigkeit für die spätere Nutzung entscheidend ist.",
    },
    steps: [
      "Kläre die spätere Produktionsform und ihre benötigten Informationen.",
      "Gewinne mit kursorischer Rezeption Thema, Struktur und Gesamtabsicht.",
      "Suche selektiv nach Daten und lese tragende Stellen detailliert.",
      "Überführe die Notizen in gegliederte Produktion und prüfe Belege erneut.",
    ],
    casework: {
      title: "Artikel wird zu Kommentar",
      story:
        "Du bekommst einen langen Artikel, brauchst aber nur These, zwei Belege und einen Gegenpunkt für einen Kommentar. Ein erster Durchgang kann noch nicht jeden Fachbegriff klären.",
    },
    tasks: {
      guided:
        "Plane zu einem langen Text drei Rezeptionstakte und daraus eine vierteilige Präsentation oder Kommentarstruktur.",
      transfer:
        "Kombiniere Hör- und Lesestrategien für eine Mediation: Markiere Orientierung, selektive Suche, Detailprüfung und Produktionscheck in beiden Quellen.",
      guidedModel:
        "Takt 1: Überschrift, Einstieg, Schluss und Zwischenüberschriften. Takt 2: drei Begriffe und Zahlen selektiv. Takt 3: zwei Passagen detailliert für die Perspektive. Die Produktionsstruktur beginnt mit These, dann Beleg, Gegenposition und Schluss.",
      transferModel:
        "Aus dem Hörtext notiere ich Entscheidung, Sprecher und Frist global und selektiv; aus dem Lesetext Bedingungen und Quellen detailliert. Meine Mediation ordnet zuerst Handlung, dann Begründung. Vor Abschluss prüfe ich verbindliche Daten in beiden Quellen erneut.",
    },
    sourceIds: ["larousse"],
  },
];

export const S6: Lesson[] = specs.map(makeLesson);
