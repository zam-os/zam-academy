import {
  ablaufplanLab,
  dokumentationLab,
  praesentationLab,
  themencheckLab,
} from "../lab/labs-7-projekt";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import { cases, cc, explain, lesson, task, textField } from "./helpers";

const id = "projekt";
const module = "7";

/*
 * Lernbereich 7: Einfache kompetenzorientierte Projektarbeit. Die Lektionen
 * begleiten die vier Schritte eines Projekts: Themen finden und Ziele
 * formulieren, den Ablauf planen und steuern, die Arbeit dokumentieren und
 * präsentieren sowie das eigene Vorgehen kritisch reflektieren.
 */

interface TextFall {
  prompt: string;
  answers: string[];
  placeholder: string;
  hint: string;
  why: string;
  result: string;
  slips: Array<[string, string]>;
  /** The sentence Level 1 appends to the prompt. */
  suffix: string;
  /** The label of the input field. */
  label: string;
}

/** A task that asks for a term or a sequence: Level 1 guides, Level 2 transfers. */
function textCases(
  generatorId: string,
  guided: TextFall[],
  transfer: TextFall[],
): ExerciseGenerator {
  return {
    id: generatorId,
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? guided : transfer);
      return task({
        prompt: level === 1 ? `${item.prompt} ${item.suffix}` : item.prompt,
        hint: item.hint,
        steps: [item.why],
        result: item.result,
        fields: [textField(item.label, item.answers, item.placeholder, item.slips)],
      });
    },
  };
}

// ─── Generatoren: Themenfindung und Zielformulierung ─────────────────────

const themenPruefen = cases(
  "themen-pruefen",
  [
    cc(
      "Eine Gruppe schlägt das Thema „Bauen und Wohnen“ vor. Warum ist es als Projektthema noch nicht geeignet?",
      "Das Thema ist zu breit und muss eingegrenzt werden",
      [
        "Das Thema hat keinen Bezug zu einem technologischen Themengebiet",
        "Das Thema ist zu leicht zu lösen",
      ],
      "Unter „Bauen und Wohnen“ verbergen sich viele verschiedene Aufgaben: Bauplanung, Heizung, Elektroinstallation, Hausgeräte. Erst nach der Eingrenzung ist daraus ein Projekt.",
      "Frage dich: Welche einzelne Aufgabe ist hier gemeint?",
    ),
    cc(
      "Welche Angabe braucht ein Thema, damit es einen konkreten technologischen Bezug hat?",
      "Einen Gegenstand und ein Verfahren aus einem technologischen Themengebiet",
      ["Eine Schätzung des Zeitaufwands", "Die Namen aller Gruppenmitglieder"],
      "Der Bezug entsteht durch Fachbegriffe: Ein Sensor, ein Messverfahren, eine Berechnung oder ein Bauteil machen aus einem Thema ein Technikthema.",
      "Suche im Thema nach einem Fachbegriff aus einem technologischen Themengebiet.",
    ),
    cc(
      "Welche Zielangabe macht ein Projektziel überprüfbar?",
      "Ein sichtbares Ergebnis, an dem man erkennen kann, ob das Ziel erreicht ist",
      ["Der Name der Lehrkraft", "Die Zahl der Gruppenmitglieder"],
      "Ein Ziel ist messbar, wenn am Ende ein Ergebnis vorliegt, das man prüfen kann: eine Messreihe, ein Diagramm, ein Gerät oder eine Dokumentation.",
      "Was liegt am Ende vor, wenn ihr fertig seid?",
    ),
  ],
  [
    cc(
      "Ein Thema lautet: „Wie kann man den Stromverbrauch im Schulgebäude senken?“. Was fehlt ihm?",
      "Ein konkreter Gegenstand, ein Messverfahren und ein Ort",
      ["Der Name der Auftraggeberin", "Eine kurze Zusammenfassung des Themas"],
      "Das Thema nennt ein großes Ziel, aber keinen Ort, kein Verfahren und keine Messgröße. Erst diese Angaben machen es bearbeitbar.",
      "Wo genau wird gemessen und was wird gemessen?",
    ),
    cc(
      "Welche Rolle gehört in eine sinnvolle Rollenverteilung einer Projektgruppe?",
      "Eine Person sammelt die Ergebnisse und führt das Protokoll",
      ["Eine Person entscheidet jede Fachfrage allein", "Eine Person schreibt nichts mit"],
      "Eine Gruppe braucht klare Aufgaben: jemand führt zusammen, jemand schreibt mit, jemand dokumentiert, jemand prüft nach. So bleibt die Verantwortung sichtbar.",
      "Welche Aufgaben muss eine Gruppe unter sich aufteilen?",
    ),
    cc(
      "Welches Ziel ist am besten formuliert?",
      "Wir messen an drei Tagen die Temperatur am Fenster und stellen den Verlauf als Diagramm vor.",
      ["Wir bauen etwas Technisches.", "Wir arbeiten an einem interessanten Thema."],
      "Das erste Ziel nennt Messverfahren, Anzahl der Messungen und Ergebnis. Die beiden anderen Ziele lassen offen, was erreicht werden soll.",
      "Enthält das Ziel ein überprüfbares Ergebnis?",
    ),
  ],
);

const zielKriterien = cases(
  "ziel-kriterien",
  [
    cc(
      "Ein Ziel lautet: „Wir untersuchen das Thema Klima in der Schule.“ Welches Kriterium ist verletzt?",
      "Spezifisch: Es ist nicht festgelegt, was genau untersucht wird",
      ["Terminiert: Es fehlt ein Datum", "Messbar: Es fehlt eine Einheit"],
      "Das Ziel benennt weder Gegenstand noch Verfahren und Ort. Erst eine Eingrenzung macht es spezifisch.",
      "Kann man aus dem Ziel ablesen, was genau gemacht wird?",
    ),
    cc(
      "Ein Ziel lautet: „Wir messen die Temperatur und stellen das Ergebnis vor.“ Welches Kriterium ist verletzt?",
      "Terminiert: Es steht kein Termin fest",
      ["Erreichbar: Das Ziel ist zu schwer", "Relevant: Das Thema ist uninteressant"],
      "Ohne Termin ist nicht entscheidbar, wann das Ziel erreicht sein muss. Erst der Termin macht die Arbeit planbar.",
      "Bis wann soll das Ergebnis vorliegen?",
    ),
    cc(
      "Welches Kriterium prüfst du, wenn du fragst: „Ist das Ziel für meine Gruppe zu schwer?“",
      "Erreichbarkeit",
      ["Spezifischheit", "Terminiertheit"],
      "Erreichbar heißt: Das Ziel liegt im zeitlichen und fachlichen Rahmen der Gruppe.",
      "Welches Kriterium fragt nach dem Aufwand der Gruppe?",
    ),
  ],
  [
    cc(
      "Eine Gruppe schreibt: „Wir bauen einen Roboter, der uns im Unterricht hilft.“ Welches Kriterium ist verletzt?",
      "Messbar: Es ist kein überprüfbares Ergebnis beschrieben",
      ["Terminiert: Es fehlt ein Datum", "Spezifisch: Es fehlt ein Ort"],
      "Ein Ziel ist messbar, wenn am Ende ein überprüfbares Ergebnis vorliegt. Der Roboter wird gebaut, aber es steht nicht, woran ihr den Erfolg erkennt.",
      "Woran erkennt ihr, dass der Roboter fertig ist?",
    ),
    cc(
      "Welcher Satz ist eine bessere Zielformulierung?",
      "„Wir dokumentieren jede Woche unseren Stand und geben am Ende einen Vortrag.“",
      [
        "„Wir machen ein möglichst modernes Projekt.“",
        "„Wir arbeiten an einem Thema, das uns gefällt.“",
      ],
      "Das erste Ziel nennt Vorgehen und überprüfbares Ergebnis. Die beiden anderen Ziele sind Absichtserklärungen ohne Ergebnis.",
      "Welche Fassung nennt ein überprüfbares Ergebnis?",
    ),
    cc(
      "Was bedeutet es, wenn ein Ziel erreichbar ist?",
      "Die Gruppe kann das Ziel mit ihren Mitteln und in der vorgesehenen Zeit erreichen",
      ["Das Ziel ist leicht verständlich", "Das Ziel passt zu allen Interessen"],
      "Erreichbarkeit betrifft den Aufwand: Fachwissen, Zeit und Mittel der Gruppe müssen reichen.",
      "Reichen unsere Zeit und unsere Mittel?",
    ),
  ],
);

// ─── Generatoren: Projektmanagement ───────────────────────────────────────

const phasenZuordnen = cases(
  "phasen-zuordnen",
  [
    cc(
      "Welche Phase gehört zu dieser Aufgabe: Die Gruppe legt fest, wer welche Teilaufgabe übernimmt?",
      "Planung",
      ["Durchführung", "Abschluss"],
      "Rollen, Ziele und die Aufteilung der Arbeit stehen am Anfang, also in der Planungsphase.",
      "Wird die Aufgabe vor der Umsetzung erledigt?",
    ),
    cc(
      "Welche Phase gehört zu dieser Aufgabe: Die Gruppe misst die Temperatur über mehrere Tage?",
      "Durchführung",
      ["Planung", "Abschluss"],
      "Messen ist die Umsetzung des Vorhabens, also Durchführung.",
      "Wird hier gearbeitet statt geplant?",
    ),
    cc(
      "Welche Aufgabe gehört zum Abschluss?",
      "Die Gruppe präsentiert das Ergebnis und schreibt die Reflexion.",
      ["Die Gruppe formuliert das Ziel.", "Die Gruppe verteilt die Aufgaben."],
      "Am Ende werden vorgestellt, dokumentiert und reflektiert.",
      "Was passiert am Ende des Projekts?",
    ),
  ],
  [
    cc(
      "Welche Aufgabe gehört in die Phase Planung?",
      "Die Gruppe schreibt das Lastenheft mit den Anforderungen des Auftraggebers.",
      ["Die Gruppe baut den Prototyp.", "Die Gruppe stellt das Ergebnis vor."],
      "Das Lastenheft klärt die Anforderungen vor der Umsetzung und gehört deshalb in die Planungsphase.",
      "Wird hier etwas festgelegt oder schon umgesetzt?",
    ),
    cc(
      "Welche Aufgabe gehört in die Phase Durchführung?",
      "Die Gruppe testet den Prototyp und verbessert ihn nach den Testergebnissen.",
      ["Die Gruppe benennt die Rollen.", "Die Gruppe schreibt die Selbstreflexion."],
      "Testen und Verbessern ist Arbeit am Produkt, also Durchführung.",
      "Wird hier am Produkt gearbeitet?",
    ),
    cc(
      "Welche Aufgabe gehört in den Abschluss?",
      "Die Gruppe sammelt Ergebnisse und Zwischenschritte in ihrem Portfolio.",
      ["Die Gruppe legt die Meilensteine fest.", "Die Gruppe klärt die Anforderungen."],
      "Das Portfolio entsteht, wenn das Projekt fertig ist, und fasst die Arbeit der Gruppe zusammen.",
      "Wann ist das Produkt fertig?",
    ),
  ],
);

const phasenReihenfolge = textCases(
  "phasen-reihenfolge",
  [
    {
      prompt: "Bringe die drei Phasen des einfachen Projektphasenmodells in die richtige Reihenfolge.",
      suffix: "Nenne sie mit Komma getrennt.",
      label: "Phasen",
      answers: ["Planung, Durchführung, Abschluss", "Planung,Durchführung,Abschluss"],
      placeholder: "z. B. Planung, Durchführung, Abschluss",
      hint: "Überlege, was zuerst festgelegt wird, wann gearbeitet wird und wann abgeschlossen wird.",
      why: "Das einfache Phasenmodell kennt drei Phasen: Planung, Durchführung und Abschluss. Erst die Planung gibt der Durchführung ihren Auftrag.",
      result: "Planung, Durchführung, Abschluss",
      slips: [
        [
          "Planung, Abschluss, Durchführung",
          "Die Durchführung liegt vor dem Abschluss: Erst wird gearbeitet, dann wird abgeschlossen.",
        ],
        [
          "Durchführung, Planung, Abschluss",
          "Am Anfang wird geplant. Ohne Planung fehlt der Auftrag an die Durchführung.",
        ],
      ],
    },
  ],
  [
    {
      prompt: "Ein zweites Projekt durchläuft dieselben drei Phasen. Nenne sie in der Reihenfolge, in der sie stattfinden.",
      suffix: "Nenne sie mit Komma getrennt.",
      label: "Phasen",
      answers: ["Planung, Durchführung, Abschluss", "Planung,Durchführung,Abschluss"],
      placeholder: "z. B. Planung, Durchführung, Abschluss",
      hint: "Beginne mit der Phase, in der Ziel, Rollen und Aufgaben festgelegt werden.",
      why: "Auch beim zweiten Projekt gilt dieselbe Reihenfolge: erst planen, dann durchführen, dann abschließen.",
      result: "Planung, Durchführung, Abschluss",
      slips: [
        [
          "Abschluss, Durchführung, Planung",
          "Das ist die Reihenfolge rückwärts. Am Anfang steht immer die Planung.",
        ],
        [
          "Durchführung, Abschluss, Planung",
          "Die Planung kommt zuerst, die Durchführung vor dem Abschluss.",
        ],
      ],
    },
  ],
);

// ─── Generatoren: Dokumentation ───────────────────────────────────────────

const dokumentenzuordnung = cases(
  "dokumentenzuordnung",
  [
    cc(
      "In welchem Dokument steht, welche Anforderungen der Auftraggeber an die Lösung hat?",
      "Im Lastenheft",
      ["Im Pflichtenheft", "Im Portfolio"],
      "Das Lastenheft beschreibt die Anforderungen aus Sicht des Auftraggebers und legt die technische Umsetzung nicht fest.",
      "Frage: Was will der Auftraggeber?",
    ),
    cc(
      "In welchem Dokument steht, wie die Lösung technisch umgesetzt wird?",
      "Im Pflichtenheft",
      ["Im Lastenheft", "Im Portfolio"],
      "Das Pflichtenheft ist die Antwort des Teams: Aufbau, Schnittstellen, Mittel und Vorgehen.",
      "Frage: Wie baut das Team das?",
    ),
    cc(
      "Welche Aussage passt zum Portfolio?",
      "Es sammelt die Ergebnisse, die Zwischenschritte und die Reflexion der Gruppe.",
      [
        "Es legt die Anforderungen des Auftraggebers fest.",
        "Es beschreibt die Schnittstellen der Lösung.",
      ],
      "Das Portfolio dokumentiert den Lern- und Arbeitsweg, nicht nur das Endergebnis.",
      "Frage: Was sammelt die Gruppe über das Projekt hinweg?",
    ),
  ],
  [
    cc(
      "Die Schule ist Auftraggeber, die Gruppe liefert eine Temperaturmessung. Welches Dokument klärt zuerst, was gemessen werden muss?",
      "Das Lastenheft",
      ["Das Pflichtenheft", "Das Portfolio"],
      "Vor der Umsetzung klärt das Lastenheft die Anforderungen: Welche Größe wird gemessen, in welchem Zeitraum, mit welchem Ergebnis.",
      "Wer formuliert die Anforderung: der Auftraggeber oder das Team?",
    ),
    cc(
      "Welche Aussage gehört in ein Pflichtenheft?",
      "Die Gruppe wählt den Sensor und beschreibt den Anschluss an den Auswertungsrechner.",
      [
        "Die Schule beschreibt, welche Temperaturen sie gerne messen würde.",
        "Die Gruppe sammelt ihre Skizzen und Ergebnisse.",
      ],
      "Die technische Umsetzung ist Sache des Pflichtenhefts. Die Aussage der Schule gehört ins Lastenheft, die Sammlung ins Portfolio.",
      "Geht es um Anforderung, Umsetzung oder um den Lernweg?",
    ),
    cc(
      "Warum gehört die Systemdarstellung in die Projektdokumentation und nicht in den Vortrag?",
      "Sie zeigt den Aufbau des Systems so, dass andere ihn nachvollziehen können.",
      [
        "Weil ein Vortrag keine Zeichnungen enthalten darf.",
        "Weil die Systemdarstellung erst nach dem Projekt entsteht.",
      ],
      "Die Systemdarstellung macht die Lösung nachvollziehbar und gehört deshalb zur Dokumentation, nicht in den Vortrag.",
      "Wofür ist die Systemdarstellung da?",
    ),
  ],
);

const dokumentBegriff = textCases(
  "dokumentbegriff",
  [
    {
      prompt: "Wie heißt das Dokument, in dem steht, wie die Lösung des Auftraggebers technisch umgesetzt wird?",
      suffix: "Notiere den Fachbegriff.",
      label: "Fachbegriff",
      answers: ["Pflichtenheft"],
      placeholder: "z. B. Pflichtenheft",
      hint: "Es ist die Antwort des Teams auf die Anforderungen des Auftraggebers.",
      why: "Das Pflichtenheft beschreibt die technische Umsetzung durch das Team. Das Lastenheft beschreibt dagegen, was der Auftraggeber fordert.",
      result: "Pflichtenheft",
      slips: [
        [
          "Lastenheft",
          "Das Lastenheft steht auf der Seite des Auftraggebers: Es sagt, was gefordert wird.",
        ],
        [
          "Portfolio",
          "Das Portfolio sammelt die eigene Arbeit der Gruppe, nicht die technische Umsetzung.",
        ],
      ],
    },
  ],
  [
    {
      prompt: "Die Gruppe legt fest, welchen Sensor sie nimmt und wie sie die Messung auswertet. Wie heißt das Dokument dafür?",
      suffix: "Notiere den Fachbegriff.",
      label: "Fachbegriff",
      answers: ["Pflichtenheft"],
      placeholder: "z. B. Pflichtenheft",
      hint: "Es beschreibt nicht die Anforderung, sondern die technische Lösung.",
      why: "Sensor, Anschluss und Auswertung sind die technische Umsetzung. Diese Beschreibung steht im Pflichtenheft.",
      result: "Pflichtenheft",
      slips: [
        [
          "Lastenheft",
          "Im Lastenheft stehen die Anforderungen des Auftraggebers, ohne die Umsetzung festzulegen.",
        ],
        [
          "Portfolio",
          "Das Portfolio sammelt die eigene Arbeit der Gruppe über das Projekt hinweg.",
        ],
      ],
    },
  ],
);

// ─── Generatoren: Präsentation und Reflexion ──────────────────────────────

const praesentationsform = cases(
  "praesentationsform",
  [
    cc(
      "Welche Präsentationsform passt, wenn das Publikum im Vorbeigehen liest?",
      "Das wissenschaftliche Plakat",
      ["Der Vortrag in der Vortragsreihe", "Der Stand auf dem Projekttag"],
      "Ein Plakat lebt von großer Schrift, wenig Text und einer klaren Aussage, weil es im Vorbeigehen gelesen wird.",
      "Wie viel Zeit hat das Publikum für deinen Beitrag?",
    ),
    cc(
      "Was ist der Unterschied zwischen Projekttag und Vortragsreihe?",
      "Auf dem Projekttag stehen die Gruppen an Ständen, in der Vortragsreihe tragen sie nacheinander vor.",
      [
        "Der Projekttag dauert länger als eine Vortragsreihe.",
        "Die Vortragsreihe wird ohne Publikum gehalten.",
      ],
      "Beim Projekttag wird an einem Stand im Gespräch gewonnen, in der Vortragsreihe spricht eine Gruppe nacheinander vor Publikum.",
      "Wie sieht der Beitrag in beiden Formen aus?",
    ),
    cc(
      "Was passt in eine digitale Ausstellung?",
      "Kurze Texte, Bilder und ein vorbereitetes Beispiel, das auch ohne Vortrag funktioniert.",
      ["Ein Vortrag mit genau 90 Minuten.", "Nur ein Link auf das Lastenheft."],
      "In der digitalen Ausstellung ist niemand da, der etwas erklärt. Jede Station muss für sich verständlich sein.",
      "Kann jemand die Station ohne dich verstehen?",
    ),
  ],
  [
    cc(
      "Deine Gruppe präsentiert vor Lehrkräften und Fachpublikum. Was ist für diesen Vortrag wichtig?",
      "Die technische Begründung der Entscheidungen wird knapp und mit Kriterien dargestellt.",
      [
        "Jeder Fachbegriff wird ausführlich erklärt.",
        "Der Vortrag zeigt nur das Ergebnis ohne Begründung.",
      ],
      "Ein Fachpublikum erwartet Begründungen und Kennzahlen. Ausführliche Erklärungen und ein reines Ergebnisshow passen nicht.",
      "Was erwartet dieses Publikum?",
    ),
    cc(
      "Die Vortragsreihe gibt dir 15 Minuten. Was tust du?",
      "Du wählst wenige Folien mit je einer Aussage und hältst deinen Vortrag mündlich.",
      ["Du liest das komplette Portfolio vor.", "Du verteilst den Vortrag auf drei Termine."],
      "Die Zeitvorgabe verlangt wenige klare Folien und einen gesprochenen Vortrag, nicht das Vorlesen eines Textes.",
      "Was passt in 15 Minuten?",
    ),
    cc(
      "Welche Form eignet sich, wenn Besucherinnen auch nach dem Unterricht vorbeikommen sollen?",
      "Die digitale Ausstellung",
      ["Der Projekttag", "Die Vortragsreihe"],
      "Eine digitale Ausstellung ist rund um die Uhr erreichbar, ein Projekttag und eine Vortragsreihe finden nur zu einem festen Termin statt.",
      "Wann können die Interessierten kommen?",
    ),
  ],
);

const reflexionsbegriff = textCases(
  "reflexionsbegriff",
  [
    {
      prompt: "Wie heißt die Prüfung des eigenen Vorgehens am Ende des Projekts, bei der die Gruppe ehrlich Fehler und Lernerfahrung benennt?",
      suffix: "Notiere den Fachbegriff.",
      label: "Fachbegriff",
      answers: ["kritische Selbstreflexion", "Selbstreflexion"],
      placeholder: "z. B. kritische Selbstreflexion",
      hint: "Du schreibst auf, was gut lief, wo ihr gescheitert seid und was ihr beim nächsten Mal anders macht.",
      why: "Die kritische Selbstreflexion gehört zum Projektabschluss. Sie benennt Fehler und Fehlentscheidungen, statt sie zu verschweigen.",
      result: "kritische Selbstreflexion",
      slips: [
        [
          "Projektpräsentation",
          "Die Präsentation zeigt das Ergebnis nach außen. Die Reflexion prüft das eigene Vorgehen.",
        ],
        [
          "Projektmanagement",
          "Das Projektmanagement plant und steuert den Ablauf, es prüft nicht das eigene Vorgehen am Ende.",
        ],
      ],
    },
  ],
  [
    {
      prompt: "Beim Abschluss schreibt die Gruppe auf, was gut lief und was sie beim nächsten Mal anders machen würde. Wie heißt diese Prüfung des eigenen Vorgehens?",
      suffix: "Notiere den Fachbegriff.",
      label: "Fachbegriff",
      answers: ["kritische Selbstreflexion", "Selbstreflexion"],
      placeholder: "z. B. kritische Selbstreflexion",
      hint: "Die Gruppe spricht über ihr eigenes Vorgehen, nicht über das Produkt.",
      why: "Diese ehrliche Prüfung des eigenen Handelns am Projektende ist die kritische Selbstreflexion.",
      result: "kritische Selbstreflexion",
      slips: [
        [
          "Zwischenreflexion",
          "Die Zwischenreflexion liegt mitten im Projekt. Am Ende prüfst du dein Vorgehen kritisch und abschließend.",
        ],
        [
          "Portfolio",
          "Das Portfolio sammelt deine Ergebnisse und Schritte. Die Prüfung des Vorgehens selbst hat einen eigenen Namen.",
        ],
      ],
    },
  ],
);

// ─── Lektionen ────────────────────────────────────────────────────────────

const projektentstehung = lesson(
  id,
  module,
  1,
  {
    id: "kit11-projektentstehung",
    title: "Themen finden und Ziele formulieren",
    subtitle: "Vom ersten Thema zum eingegrenzten Projekt mit klarem Ziel",
    why: "Ein Projekt gelingt nur, wenn das Thema eng genug ist und das Ziel überprüfbar bleibt. Wer beides früh klärt, verhindert die typische Fehlsteuerung: Die Gruppe arbeitet an zu viel und merkt zu spät, dass der Termin nicht mehr zu halten ist.",
    html: explain(
      [
        "Ein Projekt beginnt mit einem Thema, nicht mit einer Lösung. Themen entstehen aus Beobachtungen in der Schule, aus dem Alltag oder aus einem Fach, das dich interessiert. Wichtig ist, dass dein Thema einen konkreten Bezug zu einem technologischen Themengebiet hat: Es muss sich mit künstlicher Intelligenz, Informatik, Elektrotechnik, Maschinenbau oder Bautechnik verbinden lassen. Steht am Ende kein Fachbegriff und kein technisches Verfahren, ist es kein Thema für dieses Fach.",
        "Aus einem interessanten Thema wird ein Projekt durch Eingrenzung. Frage dich: Für wen ist das Ergebnis gedacht? Welche Frage genau soll beantwortet werden? Was steht am Ende als Ergebnis vor? Das Thema „Digitalisierung“ ist zu breit, weil sich darunter völlig verschiedene Aufgaben verbergen. Das Thema „Wie misst eine Wärmekamera die Wärmeverluste am Fenster einer Fachoberschule“ ist eingegrenzt: Es nennt den Gegenstand, das Messverfahren und den Ort.",
        "Ein gutes Ziel ist spezifisch, messbar, erreichbar, relevant und terminiert. Spezifisch heißt: Es ist klar, was genau erreicht werden soll. Messbar heißt: Du kannst am Ende prüfen, ob es erreicht ist. Erreichbar heißt: Es liegt im zeitlichen und fachlichen Rahmen deiner Gruppe. Relevant heißt: Es lohnt sich, das zu bearbeiten. Terminiert heißt: Es steht ein Termin fest, bis zu dem das Ergebnis vorliegt.",
        "Im Projekt arbeitest du mit anderen. Deshalb gehören Rollen und Aufgaben von Anfang an festgelegt: Wer führt die Gruppe zusammen, wer schreibt mit, wer dokumentiert, wer prüft nach? Eine Rolle kann bei mehreren Personen liegen, aber sie sollte immer benannt sein. Jede und jeder trägt Verantwortung für den eigenen Teil und sagt früh Bescheid, wenn etwas nicht klappt. Erst dadurch wird die lösungsorientierte Arbeit in der Gruppe sichtbar.",
      ],
      "Die Gruppe will „Energie im Schulgebäude“ untersuchen. Nach der Eingrenzung lautet das Thema: „Wie hoch ist der Anteil der Heizenergie, der im Winter durch die Fenster der Bibliothek verloren geht?“ Dazu kommt das Ziel: „Wir messen an drei Messtagen die Raumtemperatur und die Temperatur am Fensterrahmen, vergleichen die Werte und stellen das Ergebnis am Projekttag als Diagramm vor.“ Das Ziel ist erreicht, wenn das Diagramm vorliegt und die Messwerte nachvollziehbar dokumentiert sind.",
      "Ein Projekt wird aus einem eingegrenzten Thema mit technologischem Bezug und einem Ziel, das spezifisch, messbar, erreichbar, relevant und terminiert ist. Jede Rolle in der Gruppe wird benannt, damit die Verantwortung sichtbar bleibt.",
    ),
    rule: "Ein Projekt wird aus einem eingegrenzten Thema mit technologischem Bezug und einem Ziel, das spezifisch, messbar, erreichbar, relevant und terminiert ist. Jede Rolle in der Gruppe wird benannt, damit die Verantwortung sichtbar bleibt.",
    terms: [
      [
        "Eingrenzung",
        "Die Stufe vom weiten Themengebiet zum konkreten Projektthema: Für wen, welche Frage, welches Ergebnis?",
        "Ergebnis: ein bearbeitbares Thema mit technologischem Bezug.",
      ],
      [
        "Zielformulierung",
        "Ein Ziel ist spezifisch, messbar, erreichbar, relevant und terminiert.",
        "Prüfbar: Am Ende lässt sich feststellen, ob das Ziel erreicht ist.",
      ],
      [
        "Rollen- und Aufgabenverteilung",
        "Die Gruppe benennt, wer zusammenführt, wer mitschreibt, wer dokumentiert und wer nachprüft.",
        "Jede Rolle ist einer Person oder einer klaren Gruppe zugeordnet.",
      ],
    ],
    quiz: [
      "Welches Thema ist für ein Projekt in diesem Fach am besten geeignet?",
      "Wie wir mit einem Temperatursensor die Raumtemperatur im Computerlabor über einen Schultag messen",
      "Digitalisierung",
      "Technik in der Schule",
      "Das erste Thema nennt Gegenstand, Verfahren und Ort und hat einen technologischen Bezug. Die beiden anderen Themen sind so breit, dass sich dahinter mehrere völlig verschiedene Aufgaben verbergen.",
    ],
    lab: themencheckLab(),
    exercises: [themenPruefen, zielKriterien],
  },
);

const projektmanagement = lesson(
  id,
  module,
  2,
  {
    id: "kit11-projektmanagement",
    title: "Projektmanagement: Phasen, Meilensteine, Feedback",
    subtitle: "Mit einem einfachen Phasenmodell und einem Ablaufplan bleibt das Projekt auf Kurs",
    why: "Projekte scheitern selten an fehlendem Wissen, sondern an fehlender Struktur. Phasen, Meilensteine und Feedback-Runden machen sichtbar, wo die Gruppe steht und was als Nächstes ansteht.",
    html: explain(
      [
        "Projektmanagement bedeutet hier: mit einfachen Mitteln das eigene Vorgehen planen, sichtbar machen und bei Bedarf anpassen. Ein einfaches Projektphasenmodell teilt die Arbeit in Abschnitte, die immer wiederkehren: Planung, Durchführung und Abschluss. Die Phasen laufen nicht streng nacheinander, sondern greifen ineinander: Was du in der Durchführung lernst, passt du in der Planung an, und die Reflexion am Ende fließt in das nächste Projekt ein.",
        "Der Ablaufplan macht aus den Phasen einen Terminplan. Für jede Phase legst du Dauer, Arbeitsauftrag und Ergebnis fest. Meilensteine sind die Punkte im Ablaufplan, an denen ein Ergebnis vorliegt, das man beurteilen kann, zum Beispiel „Prototyp getestet“ oder „Präsentation geplant“. An einem Meilenstein steht nicht eine Aufgabe, sondern ein überprüfbares Ergebnis.",
        "Plane einen Zeitpuffer ein. Die Umsetzung dauert meist länger als geplant, weil nicht vorhergesehene Fehler auftreten. Ein Puffer von ungefähr einem Fünftel der geplanten Zeit gibt Reserven, ohne den Termin zu verschieben. Ein Ablaufplan ohne Puffer wird beim ersten Problem zur Wunschliste.",
        "Feedback-Runden und Zwischenreflexion halten die Gruppe in Bewegung. Bei einer Feedback-Runde legt die Gruppe einen Zwischenstand vor und holt Rückmeldung von Lehrkraft, Mitschülerinnen oder Expertinnen und Experten ein. In der Zwischenreflexion beantwortet die Gruppe drei Fragen: Was ist erreicht? Was blockiert uns? Was ändern wir ab jetzt? Feedback ist keine Kritik an Personen, sondern eine Rückmeldung zum Produkt und zum Vorgehen.",
      ],
      "Die Gruppe plant vier Wochen Planung, sechs Wochen Durchführung und zwei Wochen Abschluss; das sind zwölf Wochen, ein Puffer ist noch nicht eingerechnet. Sie setzt Meilensteine nach der Planung, nach dem getesteten Prototyp und vor der Präsentation. In der dritten Woche hält die Gruppe eine Zwischenreflexion: Der Prototyp ist fertig, aber die Messreihe braucht länger. Daraufhin verschiebt die Gruppe den Dokumentationsschritt um eine Woche in den Puffer.",
      "Ein Ablaufplan nennt Phasen, Arbeitsaufträge, Meilensteine, einen Zeitpuffer und Feedback-Runden. Erst mit einem überprüfbaren Meilenstein und einer Reserve wird aus einer Aufgabenliste ein steuerbarer Plan.",
    ),
    rule: "Ein Ablaufplan nennt Phasen, Arbeitsaufträge, Meilensteine, einen Zeitpuffer und Feedback-Runden. Erst mit einem überprüfbaren Meilenstein und einer Reserve wird aus einer Aufgabenliste ein steuerbarer Plan.",
    terms: [
      [
        "Projektphasenmodell",
        "Planung, Durchführung und Abschluss als wiederkehrende Abschnitte des Projekts.",
        "Die Phasen greifen ineinander; Erkenntnisse fließen zurück.",
      ],
      [
        "Meilenstein",
        "Ein überprüfbares Ergebnis an einem festen Termin im Ablaufplan.",
        "Beispiel: Prototyp getestet.",
      ],
      [
        "Zeitpuffer",
        "Eingeplante Reserve, weil die Umsetzung länger dauert als geplant.",
        "Richtwert: ungefähr ein Fünftel der geplanten Zeit.",
      ],
      [
        "Zwischenreflexion",
        "Kurze Prüfung der Gruppe: Was ist erreicht? Was blockiert? Was ändern wir?",
        "Ergebnis: eine Anpassung des Plans.",
      ],
    ],
    quiz: [
      "Was unterscheidet einen Meilenstein von einer Aufgabe im Ablaufplan?",
      "Ein Meilenstein ist ein überprüfbares Ergebnis an einem festen Termin",
      "Ein Meilenstein dauert immer länger als die Aufgabe davor",
      "Ein Meilenstein steht immer am Anfang des Projekts",
      "Am Meilenstein steht ein Ergebnis, das man beurteilen kann, zum Beispiel ein getesteter Prototyp. Eine Aufgabe beschreibt nur die Tätigkeit, und der Meilenstein kann in jeder Phase liegen.",
    ],
    lab: ablaufplanLab(),
    exercises: [phasenZuordnen, phasenReihenfolge],
  },
);

const projektdokumentation = lesson(
  id,
  module,
  3,
  {
    id: "kit11-projektdokumentation",
    title: "Dokumentieren: Lastenheft, Pflichtenheft, Portfolio",
    subtitle: "Was der Auftraggeber fordert, was das Team umsetzt und wie dein Lernweg sichtbar wird",
    why: "Dokumentation ist der Teil deiner Arbeit, den andere beurteilen können. Sie zeigt, ob die Gruppe strukturiert vorgegangen ist, und macht deinen eigenen Lernweg nachvollziehbar.",
    html: explain(
      [
        "Am Anfang eines Projekts steht die Frage des Auftraggebers: Was soll das System oder das Produkt leisten? Die Antwort steht im Lastenheft. Es beschreibt die Anforderungen aus Sicht des Auftraggebers: Ziel, gewünschte Funktionen, Anforderungen an Bedienung und Umgebung, Liefergegenstände und Kriterien für die Abnahme. Das Lastenheft legt bewusst nicht fest, wie technisch gearbeitet wird. Es ist die Grundlage, auf der das Team die Lösung plant.",
        "Das Pflichtenheft beantwortet die zweite Frage: Wie setzen wir die Anforderungen um? Es beschreibt die technische Lösung, den Aufbau, die Schnittstellen, die verwendeten Mittel, die geplante Vorgehensweise und die Prüfung. Der Unterschied in einem Satz: Das Lastenheft sagt, was der Auftraggeber braucht, das Pflichtenheft sagt, wie das Team es baut.",
        "Eine Systemdarstellung macht das Ergebnis anschaulich, zum Beispiel als Ablaufdiagramm, als Aufbau- oder Blockschaltbild, als Zustandsdiagramm oder als Tabelle der Bauteile und ihrer Funktion. Sie zeigt, wie die einzelnen Teile zusammenspielen, damit jemand anderes das System nachvollziehen kann. Die Systemdarstellung gehört in die Projektdokumentation und nicht in den Vortrag.",
        "Die Projektdokumentation hält die Bearbeitungsschritte fest. Je nachdem, was zur Verfügung steht, dokumentierst du analog auf Papier oder digital, zum Beispiel in einem Ordner, in einem Wiki oder in einer gemeinsamen Ablage. Ein Portfolio bündelt die Dokumentation: Es sammelt die Ergebnisse, die Skizzen, die Zwischenergebnisse und die Reflexion deines eigenen Vorgehens. Ein Portfolio sagt nicht nur, was ihr geschafft habt, sondern wie ihr dahin gekommen seid.",
      ],
      "Die Schule ist Auftraggeber, die Gruppe liefert ein Messsystem für den Raum. Im Lastenheft steht: „Das System misst die Raumtemperatur und zeigt den Verlauf als Diagramm. Die Messung startet ohne Bedienung.“ Technisch offen bleibt, mit welchem Sensor gearbeitet wird. Im Pflichtenheft wählt die Gruppe den Sensor, beschreibt den Anschluss an den Auswertungsrechner und den Ablauf der Messung. Die Systemdarstellung zeigt den Weg von der Messung zur Anzeige. Das Portfolio sammelt die Messreihen, die Zwischenstände und die Reflexion.",
      "Das Lastenheft beschreibt, was der Auftraggeber fordert, das Pflichtenheft, wie das Team es umsetzt. Die Systemdarstellung macht den Aufbau anschaulich, die Projektdokumentation hält die Bearbeitungsschritte fest, das Portfolio bündelt Ergebnisse und Reflexion.",
    ),
    rule: "Das Lastenheft beschreibt, was der Auftraggeber fordert, das Pflichtenheft, wie das Team es umsetzt. Die Systemdarstellung macht den Aufbau anschaulich, die Projektdokumentation hält die Bearbeitungsschritte fest, das Portfolio bündelt Ergebnisse und Reflexion.",
    terms: [
      [
        "Lastenheft",
        "Die Anforderungen aus Sicht des Auftraggebers: Ziel, Funktionen, Liefergegenstände, Abnahmekriterien.",
        "Ohne Festlegung der technischen Umsetzung.",
      ],
      [
        "Pflichtenheft",
        "Die technische Lösung des Teams: Aufbau, Schnittstellen, Mittel, Vorgehen, Prüfung.",
        "Die Antwort auf das Lastenheft.",
      ],
      [
        "Systemdarstellung",
        "Anschauliche Darstellung des Systems, zum Beispiel als Ablaufdiagramm oder Blockschaltbild.",
        "Zeigt, wie die Teile zusammenspielen.",
      ],
      [
        "Portfolio",
        "Die Sammlung der eigenen Ergebnisse, Zwischenschritte und der Reflexion.",
        "Zeigt den Arbeitsweg, nicht nur das Ergebnis.",
      ],
    ],
    quiz: [
      "In welchem Dokument steht, wie das Team die Anforderungen technisch umsetzt?",
      "Im Pflichtenheft",
      "Im Lastenheft",
      "Im Portfolio",
      "Das Pflichtenheft beschreibt die Umsetzung durch das Team: Aufbau, Schnittstellen, Mittel und Prüfung. Das Lastenheft steht auf der Seite des Auftraggebers, das Portfolio sammelt die eigene Arbeit der Gruppe.",
    ],
    lab: dokumentationLab(),
    exercises: [dokumentenzuordnung, dokumentBegriff],
  },
);

const praesentationReflexion = lesson(
  id,
  module,
  4,
  {
    id: "kit11-praesentation-reflexion",
    title: "Präsentieren und reflektieren",
    subtitle: "Die Präsentation für die richtige Zielgruppe und ein ehrlicher Blick auf das eigene Vorgehen",
    why: "Die Präsentation ist der Moment, in dem dein Projekt sichtbar wird. Adressatengerecht präsentieren heißt: Der Aufbau richtet sich nach der Zielgruppe, nicht nach deiner Sammelmappe.",
    html: explain(
      [
        "Für die Präsentation deines Projekts stehen dir mehrere Formen offen. Auf einem Projekttag stellen Gruppen ihr Ergebnis an einem Stand oder in einem kurzen Vortrag vor. In einer digitalen Ausstellung erreichst du Interessierte auch nach Unterrichtsschluss; dort zählen kurze Texte, klare Bilder und ein gut vorbereitetes Beispiel. In einer Vortragsreihe stehen mehrere Vorträge nacheinander vor Publikum, und das Publikum wechselt. Wissenschaftliche Plakate hängen an einer Wand und werden im Vorbeigehen gelesen; sie leben von großer Schrift, wenig Text und einer klaren Aussage.",
        "Der Aufbau folgt der Zielgruppe. Für Mitschülerinnen ohne Vorwissen bedeutet das: Fachbegriffe kurz erklären, ein Beispiel aus dem Alltag zeigen, langsam sprechen. Für Lehrkräfte und Fachpublikum bedeutet es: technische Grundlagen knapp voraussetzen, Entscheidungen begründen, Messwerte und Quellen nennen. Für ein gemischtes Publikum baust du zwei Ebenen ein: Der Einstieg bleibt verständlich, die Fachdetails stehen in Zusatzmaterial oder im Gespräch danach.",
        "Auch die Zeit braucht einen festen Rahmen. Eine kurze Zeitvorgabe bedeutet weniger Folien und ein strengeres Zeitmanagement. Wer 90 Minuten für einen Vortrag in einer Vortragsreihe ansetzt, sprengt den Rahmen. Plane eine Probe ein und halte eine kürzere Fassung bereit, falls die Zeit knapp wird.",
        "Beim Projektabschluss schreibt die Gruppe eine kritische Selbstreflexion. Sie beantwortet Fragen wie: Was hat gut funktioniert? Wo sind wir gescheitert? Welche Entscheidung hat uns Zeit gekostet? Was haben wir gelernt, das wir beim nächsten Projekt anders machen? Kritisch heißt hier nicht streng, sondern ehrlich: Du benennst deine Fehler und Fehlentscheidungen, statt sie zu verschweigen. Gerade diese Reflexion ist der Teil, der aus einer einmaligen Aufgabe eine Erfahrung macht.",
      ],
      "Die Gruppe präsentiert ihr Messsystem auf einem Projekttag. Der Stand zeigt die Messreihe als Diagramm, das Lastenheft und das Pflichtenheft sind an einer zweiten Tafel ausgehängt. Der Vortrag selbst dauert fünf Minuten und richtet sich an Besucherinnen und Besucher ohne Vorwissen; die Fachdetails stehen in einer Mappe auf dem Stand. In der Reflexion hält die Gruppe fest: Der Sensor war schlechter geeignet als angenommen, und die Messreihe hätte früher beginnen sollen.",
      "Die Präsentation richtet sich nach Form und Zielgruppe: Projekttag, digitale Ausstellung, Vortragsreihe oder wissenschaftliches Plakat verlangen unterschiedliche Aufbauten und Zeitbudgets. Der Projektabschluss endet mit einer kritischen Selbstreflexion, die Fehler und Gelerntes ehrlich benennt.",
    ),
    rule: "Die Präsentation richtet sich nach Form und Zielgruppe: Projekttag, digitale Ausstellung, Vortragsreihe oder wissenschaftliches Plakat verlangen unterschiedliche Aufbauten und Zeitbudgets. Der Projektabschluss endet mit einer kritischen Selbstreflexion, die Fehler und Gelerntes ehrlich benennt.",
    terms: [
      [
        "Projekttag",
        "Präsentationsform, bei der Gruppen ihr Ergebnis an einem Stand oder in einem kurzen Vortrag vorstellen.",
        "Gespräche mit den Besucherinnen und Besuchern gehören dazu.",
      ],
      [
        "Digitale Ausstellung",
        "Präsentation als Sammlung digitaler Stationen, die auch außerhalb des Unterrichts erreichbar ist.",
        "Kurze Texte, Bilder, ein vorbereitetes Beispiel.",
      ],
      [
        "Vortragsreihe",
        "Mehrere Vorträge nacheinander vor Publikum; das Publikum wechselt zwischen den Beiträgen.",
        "Fester Zeitrahmen je Vortrag.",
      ],
      [
        "Kritische Selbstreflexion",
        "Die ehrliche Prüfung des eigenen Vorgehens am Projektabschluss.",
        "Nennt Fehler und Fehlentscheidungen, nicht nur Erfolge.",
      ],
    ],
    quiz: [
      "Welche Präsentationsform passt am besten zu einem Publikum, das die Beiträge im Vorbeigehen liest?",
      "Das wissenschaftliche Plakat",
      "Der Vortrag in der Vortragsreihe",
      "Der Stand auf dem Projekttag",
      "Ein Plakat wird im Vorbeigehen gelesen und lebt deshalb von großer Schrift, wenig Text und einer klaren Aussage. Ein Vortrag braucht ein Publikum, das zuhört, und ein Stand auf dem Projekttag braucht Gespräche.",
    ],
    lab: praesentationLab(),
    exercises: [praesentationsform, reflexionsbegriff],
  },
);

export const STAGE_PROJEKT: Stage = {
  id,
  stageNumber: 7,
  title: "Einfache kompetenzorientierte Projektarbeit",
  subtitle: "Vom Thema über das Projektmanagement bis zu Präsentation und Reflexion",
  icon: "🧭",
  accent: "teal",
  badgeTitle: "Ein Projekt planen, dokumentieren und präsentieren",
  lehrplanLabel: "KIT11 LB 7 · ca. 12 Std.",
  module,
  lessons: [projektentstehung, projektmanagement, projektdokumentation, praesentationReflexion],
};
