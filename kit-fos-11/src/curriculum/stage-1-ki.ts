import { bewertungsLab, grenzenLab, lernverfahrenLab, promptLab } from "../lab/labs-1-ki";
import type { ExerciseGenerator, ExerciseTask, Stage } from "../model/types";
import { cases, cc, explain, lesson, task, textField } from "./helpers";

const id = "ki";
const module = "1";

// ─── Generators ───────────────────────────────────────────────────────────

const verfahrenZuordnen = cases(
  "verfahren-zuordnen",
  [
    cc(
      "Ein Spamfilter lernt aus E-Mails, die als Spam oder harmlos markiert sind. Welches Lernverfahren ist das?",
      "Überwachtes Lernen",
      ["Unüberwachtes Lernen", "Bestärkendes Lernen"],
      "Die Zielwerte sind vorgegeben: Jede E-Mail ist markiert.",
      "Achte darauf, ob die Beispiele markiert sind.",
    ),
    cc(
      "Ein Programm sucht in Wetterdaten von 30 Jahren nach Mustern, ohne dass jemand Kategorien vorgibt. Welches Lernverfahren ist das?",
      "Unüberwachtes Lernen",
      ["Überwachtes Lernen", "Bestärkendes Lernen"],
      "Es gibt keine Zielvorgabe; das Verfahren findet selbst Muster.",
      "Gibt es vorgegebene Kategorien?",
    ),
    cc(
      "Ein Staubsaugerroboter lernt, welche Wege ihn schneller zum Ziel bringen; ein Umweg kostet Zeit. Welches Lernverfahren ist das?",
      "Bestärkendes Lernen",
      ["Überwachtes Lernen", "Unüberwachtes Lernen"],
      "Der Roboter lernt aus Belohnung und Bestrafung.",
      "Was passiert nach einer guten oder schlechten Aktion?",
    ),
  ],
  [
    cc(
      "Eine Klinik lässt ein System aus 100 000 Röntgenbildern lernen, die Ärztinnen als gesund oder krank markiert haben. Welches Lernverfahren ist das?",
      "Überwachtes Lernen",
      ["Unüberwachtes Lernen", "Bestärkendes Lernen"],
      "Die Bilder sind markiert; damit sind die Zielwerte vorgegeben.",
      "Sind die Beispiele mit einem Zielwert versehen?",
    ),
    cc(
      "Eine Stadt möchte wissen, welche Stadtteile sich ähnlich verhalten, und hat keine Einteilung vorgegeben. Welches Lernverfahren passt?",
      "Unüberwachtes Lernen",
      ["Überwachtes Lernen", "Bestärkendes Lernen"],
      "Ohne vorgegebene Gruppen sucht das Verfahren selbst Muster.",
      "Wer legt die Gruppen fest?",
    ),
    cc(
      "Ein Schachprogramm verbessert sich, indem es Millionen Partien spielt und jede Partie als Sieg oder Niederlage wertet. Welches Lernverfahren ist das?",
      "Bestärkendes Lernen",
      ["Überwachtes Lernen", "Unüberwachtes Lernen"],
      "Sieg und Niederlage wirken als Belohnung und Bestrafung.",
      "Wie erfährt das Programm, ob eine Partie gut war?",
    ),
  ],
);

interface TextFall {
  prompt: string;
  answers: string[];
  placeholder: string;
  hint: string;
  why: string;
  result: string;
  slips: Array<[string, string]>;
}

/** A task that asks for a term: Level 1 guides, Level 2 transfers. */
function textCases(id: string, guided: TextFall[], transfer: TextFall[]): ExerciseGenerator {
  return {
    id,
    make(rng, level): ExerciseTask {
      const item = rng.pick(level === 1 ? guided : transfer);
      return task({
        prompt: level === 1 ? `${item.prompt} Notiere den Fachbegriff.` : item.prompt,
        hint: item.hint,
        steps: [item.why],
        result: item.result,
        fields: [textField("Fachbegriff", item.answers, item.placeholder, item.slips)],
      });
    },
  };
}

const kiEinordnung = textCases(
  "ki-einordnung",
  [
    {
      prompt: "Ein System übersetzt Texte und kann sonst nichts. Wie nennt man ein solches KI-System?",
      answers: ["schwache KI", "schwache künstliche Intelligenz"],
      placeholder: "z. B. schwache KI",
      hint: "Es löst eine begrenzte Aufgabe.",
      why: "Ein System, das nur eine begrenzte Aufgabe löst, ist schwache KI. Alle Systeme, die es heute gibt, sind schwache KI.",
      result: "schwache KI",
      slips: [
        [
          "starke KI",
          "Starke KI wäre ein System, das in allen Bereichen so denkt und lernt wie ein Mensch. Das gibt es nicht.",
        ],
        [
          "keine KI",
          "Das System löst eine Aufgabe, die sonst menschliche Intelligenz erfordert. Es ist also KI.",
        ],
      ],
    },
    {
      prompt: "Ein hypothetisches System, das in allen Bereichen so denkt und lernt wie ein Mensch. Wie nennt man es?",
      answers: ["starke KI", "starke künstliche Intelligenz"],
      placeholder: "z. B. starke KI",
      hint: "Es wäre nicht auf eine Aufgabe begrenzt.",
      why: "Ein System mit menschlicher Lern- und Denkfähigkeit in allen Bereichen wäre starke KI. Es existiert bisher nicht.",
      result: "starke KI",
      slips: [
        [
          "schwache KI",
          "Schwache KI ist auf eine Aufgabe begrenzt. Ein System, das alles wie ein Mensch lernt, wäre starke KI.",
        ],
      ],
    },
    {
      prompt: "Ein Taschenrechner addiert zwei Zahlen nach einer festen Regel. Ist das KI?",
      answers: ["keine KI", "keine künstliche Intelligenz"],
      placeholder: "z. B. keine KI",
      hint: "Lernt das System aus Daten?",
      why: "Eine feste Rechenregel ist kein Lernen aus Daten. Dafür braucht es keine KI.",
      result: "keine KI",
      slips: [
        [
          "schwache KI",
          "Schwache KI löst eine begrenzte Aufgabe, die sonst menschliche Intelligenz erfordert, und lernt dabei aus Daten. Ein Taschenrechner rechnet nur nach einer festen Regel.",
        ],
      ],
    },
  ],
  [
    {
      prompt: "Ein Bildgenerator erzeugt Bilder aus einer Beschreibung und kann sonst keine Texte schreiben. Wie nennt man ein solches System?",
      answers: ["schwache KI", "schwache künstliche Intelligenz"],
      placeholder: "z. B. schwache KI",
      hint: "Es löst eine begrenzte Aufgabe.",
      why: "Auch ein Bildgenerator ist auf seine Aufgabe begrenzt und damit schwache KI.",
      result: "schwache KI",
      slips: [
        [
          "starke KI",
          "Starke KI wäre nicht auf das Erzeugen von Bildern begrenzt.",
        ],
      ],
    },
    {
      prompt: "Ein System, das selbstständig beliebige neue Aufgaben lernt und mit Menschen über jedes Thema spricht, gibt es bisher nur in der Vorstellung. Wie nennt man es?",
      answers: ["starke KI", "starke künstliche Intelligenz"],
      placeholder: "z. B. starke KI",
      hint: "Es wäre nicht auf eine Aufgabe begrenzt.",
      why: "Ein System, das in allen Bereichen wie ein Mensch lernt und denkt, wäre starke KI.",
      result: "starke KI",
      slips: [
        [
          "schwache KI",
          "Schwache KI bleibt auf eine Aufgabe begrenzt. Hier ist ein System mit allgemeiner Lernfähigkeit gemeint.",
        ],
      ],
    },
    {
      prompt: "Eine Fußgängerampel schaltet nach einer festen Zeitspanne um. Ist das KI?",
      answers: ["keine KI", "keine künstliche Intelligenz"],
      placeholder: "z. B. keine KI",
      hint: "Lernt die Ampel aus Daten?",
      why: "Eine feste Zeitspanne ist eine Regel ohne Lernen. Dafür braucht es keine KI.",
      result: "keine KI",
      slips: [
        [
          "schwache KI",
          "Die Ampel folgt einer festen Regel und lernt nicht aus Daten. Das ist keine KI.",
        ],
      ],
    },
  ],
);

const promptTeile = cases(
  "prompt-teile",
  [
    cc(
      "Welcher Baustein fehlt im Prompt „Du bist Fachlehrkraft für Informatik. Erkläre den Begriff Normalspannung.“, wenn die Antwort zur 11. Klasse passen soll?",
      "Kontext und Format",
      ["Die Rolle", "Die Aufgabe"],
      "Rolle und Aufgabe sind genannt. Für die Zielgruppe und die Form der Antwort fehlen Kontext und Format.",
      "Zähle die Bausteine: Rolle, Aufgabe, Kontext, Format.",
    ),
    cc(
      "Welcher Baustein fehlt im Prompt „Erkläre den Begriff Normalspannung in drei Sätzen für die 11. Klasse. Kontext: Unterricht an einer Fachoberschule.“?",
      "Die Rolle",
      ["Das Format", "Der Kontext"],
      "Aufgabe und Kontext sind genannt; wer das Modell sein soll, steht nicht im Prompt.",
      "Wer soll das Modell sein?",
    ),
    cc(
      "Ein Prompt enthält Rolle, Kontext und Format, aber keine Aufgabe. Was passiert?",
      "Das Modell weiß nicht, was es tun soll",
      ["Das Modell liefert immer die gleiche Antwort", "Das Modell antwortet schneller"],
      "Ohne Aufgabe fehlt der Auftrag; das Modell kann nur raten.",
      "Was soll das Modell tun?",
    ),
  ],
  [
    cc(
      "Du willst eine Zusammenfassung für eine Mitschülerin, die den Stoff nicht kennt. Welcher Prompt ist besser?",
      "„Du bist Fachlehrkraft. Fasse den Abschnitt in fünf Sätzen für eine Mitschülerin ohne Vorkenntnisse zusammen. Format: Fließtext.“",
      ["„Fasse zusammen.“", "„Du bist Fachlehrkraft.“"],
      "Der bessere Prompt nennt Rolle, Aufgabe mit Umfang, Kontext und Format.",
      "Vergleiche die vier Bausteine.",
    ),
    cc(
      "Zwei Modelle beantworten dieselbe Frage. Woran erkennst du die bessere Antwort?",
      "Am Inhalt, an der Passung zur Aufgabe und an überprüfbaren Quellen",
      ["An der Länge der Antwort", "An der schnelleren Antwortzeit"],
      "Bewertet wird nach denselben Kriterien: Inhalt, Passung und Quellen.",
      "Welche Kriterien gelten für beide Antworten?",
    ),
    cc(
      "Ein Prompt nennt die Aufgabe, aber keinen Kontext. Welche Folge hat das am ehesten?",
      "Die Antwort kann zu viel oder zu wenig voraussetzen",
      ["Die Antwort wird automatisch falsch", "Das Modell antwortet gar nicht"],
      "Ohne Kontext kennt das Modell die Zielgruppe nicht und trifft das Niveau möglicherweise nicht.",
      "Was weiß das Modell über die Zielgruppe?",
    ),
  ],
);

const fehlenderTeil = textCases(
  "fehlender-teil",
  [
    {
      prompt:
        "Ein Prompt lautet: „Du bist Fachlehrkraft für Informatik. Erkläre den Begriff Normalspannung.“ Welcher Baustein fehlt, damit das Modell weiß, für wen es schreibt?",
      answers: ["Kontext", "der Kontext"],
      placeholder: "z. B. Kontext",
      hint: "Es geht um die Zielgruppe und die Grundlage.",
      why: "Der Kontext nennt, für wen und auf welcher Grundlage das Modell antwortet.",
      result: "Kontext",
      slips: [
        [
          "Format",
          "Das Format beschreibt die Form der Antwort. Hier fehlt die Angabe zur Zielgruppe: der Kontext.",
        ],
        ["Rolle", "Die Rolle ist genannt. Es fehlt die Angabe zur Zielgruppe: der Kontext."],
      ],
    },
    {
      prompt:
        "Ein Prompt nennt Aufgabe, Kontext und Format, aber nicht, wer das Modell sein soll. Welcher Baustein fehlt?",
      answers: ["Rolle", "die Rolle"],
      placeholder: "z. B. Rolle",
      hint: "Wer soll das Modell sein?",
      why: "Die Rolle legt fest, aus welcher Perspektive das Modell antwortet.",
      result: "Rolle",
      slips: [
        ["Aufgabe", "Die Aufgabe ist genannt. Es fehlt die Perspektive des Modells: die Rolle."],
      ],
    },
    {
      prompt:
        "Ein Prompt lautet: „Du bist Prüferin. Fasse den Text zusammen.“ Es fehlt die Angabe, wie lang die Antwort sein soll. Welcher Baustein fehlt?",
      answers: ["Format", "das Format"],
      placeholder: "z. B. Format",
      hint: "Es geht um die Form der Antwort.",
      why: "Das Format legt fest, wie die Antwort aussehen soll, zum Beispiel als Fließtext mit Längenvorgabe.",
      result: "Format",
      slips: [
        ["Kontext", "Der Kontext nennt die Zielgruppe. Hier fehlt die Form der Antwort: das Format."],
      ],
    },
  ],
  [
    {
      prompt:
        "Ein Prompt nennt Rolle, Aufgabe und Format, aber nicht, auf welcher Grundlage das Modell antworten soll. Welcher Baustein fehlt?",
      answers: ["Kontext", "der Kontext"],
      placeholder: "z. B. Kontext",
      hint: "Es geht um Zielgruppe und Grundlage.",
      why: "Ohne Kontext weiß das Modell nicht, für wen und auf welcher Grundlage es antwortet.",
      result: "Kontext",
      slips: [
        ["Format", "Das Format ist genannt. Es fehlt die Grundlage der Antwort: der Kontext."],
      ],
    },
    {
      prompt:
        "Ein Prompt lautet: „Kontext: Unterricht an einer Fachoberschule. Format: Fließtext mit höchstens 80 Wörtern.“ Welcher Baustein fehlt?",
      answers: ["Aufgabe", "die Aufgabe"],
      placeholder: "z. B. Aufgabe",
      hint: "Was soll das Modell tun?",
      why: "Kontext und Format sind genannt, der Auftrag fehlt. Ohne Aufgabe ist der Prompt unbrauchbar.",
      result: "Aufgabe",
      slips: [
        ["Rolle", "Die Rolle ist wichtig, aber zuerst fehlt der Auftrag: die Aufgabe."],
      ],
    },
    {
      prompt: "Ein Prompt nennt Rolle und Kontext, aber keinen Auftrag. Welcher Baustein fehlt?",
      answers: ["Aufgabe", "die Aufgabe"],
      placeholder: "z. B. Aufgabe",
      hint: "Was soll das Modell tun?",
      why: "Ohne Aufgabe weiß das Modell nicht, was es tun soll.",
      result: "Aufgabe",
      slips: [
        ["Format", "Das Format ist ebenfalls wichtig, aber es fehlt der Auftrag: die Aufgabe."],
      ],
    },
  ],
);

const grenzeErkennen = cases(
  "grenze-erkennen",
  [
    cc(
      "Eine KI erfindet eine Studie, die es nicht gibt. Welche Grenze ist das?",
      "Halluzination",
      ["Bias", "Stand der Trainingsdaten"],
      "Eine plausibel klingende, aber falsche Aussage ist eine Halluzination.",
      "Klingt die Aussage nur plausibel oder ist sie belegt?",
    ),
    cc(
      "Eine KI kennt ein Gesetz nicht, das sich nach ihrem Trainingsstand geändert hat. Welche Grenze ist das?",
      "Stand der Trainingsdaten",
      ["Halluzination", "Bias"],
      "Das Modell kennt nur Daten bis zu seinem Trainingsstand.",
      "Bis zu welchem Zeitpunkt reichen die Daten?",
    ),
    cc(
      "Ein Auswahlverfahren benachteiligt eine Gruppe, weil die Trainingsdaten nur Beispiele einer anderen Gruppe enthalten. Welche Grenze ist das?",
      "Bias",
      ["Halluzination", "Stand der Trainingsdaten"],
      "Verzerrte Trainingsdaten führen zu verzerrten Ergebnissen: Bias.",
      "Sind die Trainingsdaten repräsentativ?",
    ),
  ],
  [
    cc(
      "Eine KI nennt eine Zahl mit Nachkommastelle, die du nicht belegen kannst. Welche Grenze könnte vorliegen?",
      "Halluzination",
      ["Bias", "Stand der Trainingsdaten"],
      "Eine unbelegte, aber plausibel klingende Angabe kann eine Halluzination sein.",
      "Kannst du die Zahl in einer Quelle nachschlagen?",
    ),
    cc(
      "Ein Sprachmodell beantwortet Fragen zu einem Ereignis von gestern falsch, obwohl es die Frage verstanden hat. Welche Grenze wirkt?",
      "Stand der Trainingsdaten",
      ["Bias", "Halluzination"],
      "Das Ereignis liegt nach dem Trainingsstand des Modells.",
      "Kennt das Modell Ereignisse von gestern?",
    ),
    cc(
      "Ein Bildgenerator zeichnet eine bestimmte Berufsgruppe immer gleich, weil seine Trainingsbilder das so zeigen. Welche Grenze ist das?",
      "Bias",
      ["Halluzination", "Stand der Trainingsdaten"],
      "Die Trainingsdaten bilden die Wirklichkeit verzerrt ab: Bias.",
      "Warum entsteht immer dasselbe Bild?",
    ),
  ],
);

const grenzeNennen = textCases(
  "grenze-nennen",
  [
    {
      prompt:
        "Eine KI behauptet, ein Buch habe 500 Seiten, das Buch hat aber 320. Wie nennt man diese falsche, aber plausibel klingende Aussage?",
      answers: ["Halluzination", "Halluzinationen", "eine Halluzination"],
      placeholder: "z. B. Halluzination",
      hint: "Die Aussage klingt sicher, ist aber falsch.",
      why: "Eine plausibel klingende, aber falsche Aussage eines KI-Systems nennt man Halluzination.",
      result: "Halluzination",
      slips: [
        [
          "Bias",
          "Bias entsteht durch verzerrte Trainingsdaten. Hier ist die Aussage schlicht falsch: eine Halluzination.",
        ],
      ],
    },
    {
      prompt: "Ein Modell kennt nur Daten bis zu einem bestimmten Zeitpunkt. Wie nennt man diese Grenze?",
      answers: ["Stand der Trainingsdaten", "Trainingsstand", "Aktualität der Trainingsdaten"],
      placeholder: "z. B. Stand der Trainingsdaten",
      hint: "Es geht um den Zeitpunkt, bis zu dem das Modell gelernt hat.",
      why: "Das Modell kennt nur Daten bis zu seinem Trainingsstand.",
      result: "Stand der Trainingsdaten",
      slips: [
        [
          "Halluzination",
          "Eine Halluzination ist eine erfundene Aussage. Hier geht es um den Zeitpunkt der Daten.",
        ],
      ],
    },
    {
      prompt: "Verzerrte Trainingsdaten führen zu unfairen Ergebnissen. Wie nennt man das?",
      answers: ["Bias", "Verzerrung"],
      placeholder: "z. B. Bias",
      hint: "Der Fachbegriff stammt aus dem Englischen.",
      why: "Verzerrte Trainingsdaten führen zu verzerrten Ergebnissen: Bias.",
      result: "Bias",
      slips: [
        [
          "Halluzination",
          "Eine Halluzination ist eine erfundene Aussage. Hier wirken verzerrte Daten: Bias.",
        ],
      ],
    },
  ],
  [
    {
      prompt: "Eine KI erfindet eine Quelle, die du nicht finden kannst. Wie nennt man das?",
      answers: ["Halluzination", "Halluzinationen", "eine Halluzination"],
      placeholder: "z. B. Halluzination",
      hint: "Die Quelle klingt plausibel, existiert aber nicht.",
      why: "Eine erfundene Quelle ist eine Halluzination.",
      result: "Halluzination",
      slips: [
        ["Bias", "Bias beschreibt verzerrte Daten. Eine erfundene Quelle ist eine Halluzination."],
      ],
    },
    {
      prompt:
        "Ein Modell beantwortet Fragen zu einem Thema, zu dem es kaum Daten gibt, mit sehr allgemeinen Aussagen. Welche Grenze wirkt?",
      answers: ["Stand der Trainingsdaten", "Umfang der Trainingsdaten", "Trainingsdaten"],
      placeholder: "z. B. Umfang der Trainingsdaten",
      hint: "Es geht darum, wie viel das Modell zu dem Thema gelernt hat.",
      why: "Umfang und Stand der Trainingsdaten begrenzen, was ein Modell wissen kann.",
      result: "Umfang der Trainingsdaten",
      slips: [
        [
          "Bias",
          "Bias beschreibt eine Verzerrung. Hier fehlt schlicht Material: der Umfang der Trainingsdaten.",
        ],
      ],
    },
    {
      prompt: "Ein Verfahren sortiert Bewerbungen und bevorzugt eine Gruppe. Wie nennt man diese Verzerrung?",
      answers: ["Bias", "Verzerrung"],
      placeholder: "z. B. Bias",
      hint: "Der Fachbegriff stammt aus dem Englischen.",
      why: "Eine systematische Benachteiligung durch verzerrte Daten nennt man Bias.",
      result: "Bias",
      slips: [
        [
          "Halluzination",
          "Eine Halluzination ist eine erfundene Aussage. Hier wirkt eine Verzerrung: Bias.",
        ],
      ],
    },
  ],
);

const beurteilenBewerten = cases(
  "beurteilen-bewerten",
  [
    cc(
      "Du prüfst, wie oft ein KI-System richtige Antworten liefert. Was tust du?",
      "Beurteilen mit einem fachlichen Kriterium",
      ["Bewerten mit gesellschaftlichen Werten", "Vergleichen der Antwortzeiten"],
      "Die Trefferquote ist ein fachliches Kriterium: Du beurteilst.",
      "Geht es um die Leistung des Systems oder um die Folgen für Menschen?",
    ),
    cc(
      "Du fragst, ob ein KI-Einsatz die Privatsphäre verletzt. Was tust du?",
      "Bewerten mit gesellschaftlichen Werten",
      ["Beurteilen mit einem fachlichen Kriterium", "Messen der Geschwindigkeit"],
      "Privatsphäre ist ein gesellschaftlicher Wert: Du bewertest.",
      "Welches Kriterium ist die Privatsphäre?",
    ),
    cc(
      "Ein System ist technisch zuverlässig, aber niemand kann seine Entscheidung nachvollziehen. Wie fällt das Urteil aus?",
      "Technisch gut, gesellschaftlich problematisch",
      ["Insgesamt empfehlenswert", "Insgesamt unbrauchbar"],
      "Hohe Zuverlässigkeit ist ein fachliches Plus; fehlende Transparenz ist ein gesellschaftliches Problem.",
      "Prüfe beide Schritte getrennt.",
    ),
  ],
  [
    cc(
      "Eine Bewerbungs-Vorauswahl mit KI trifft zu 95 % die gleiche Entscheidung wie Menschen. Was fehlt für ein vollständiges Urteil?",
      "Die Bewertung mit Werten wie Fairness und Transparenz",
      ["Eine noch höhere Trefferquote", "Eine schnellere Berechnung"],
      "Die Trefferquote ist nur das fachliche Urteil. Ob der Einsatz vertretbar ist, entscheiden Werte und Normen.",
      "Welche Fragen stellen sich zusätzlich?",
    ),
    cc(
      "Ein Sprachassistent sammelt viele Daten, um Antworten zu personalisieren. Welcher Wert steht auf dem Prüfstand?",
      "Der Schutz der Privatsphäre",
      ["Die Rechenleistung", "Die Geschwindigkeit der Antwort"],
      "Starke Personalisierung berührt die Privatsphäre.",
      "Welche Daten sammelt das Gerät?",
    ),
    cc(
      "Eine KI erzeugt Bilder im Stil einer bekannten Künstlerin. Welche Frage stellst du vor der Nutzung?",
      "Wem gehören die Rechte an Trainingsmaterial und Ausgabe?",
      ["Wie schnell ist das Bild fertig?", "Wie viele Farben hat das Bild?"],
      "Urheberrecht ist ein gesellschaftlicher und rechtlicher Aspekt.",
      "Wer hat die Vorlagen geliefert?",
    ),
  ],
);

const kriteriumNennen = textCases(
  "kriterium-nennen",
  [
    {
      prompt: "Du prüfst, ob ein KI-System zuverlässig antwortet. Welches fachliche Kriterium nutzt du?",
      answers: ["Zuverlässigkeit", "die Zuverlässigkeit"],
      placeholder: "z. B. Zuverlässigkeit",
      hint: "Es geht um die Trefferquote des Systems.",
      why: "Zuverlässigkeit ist ein fachliches Kriterium: Wie oft liefert das System die richtige Antwort?",
      result: "Zuverlässigkeit",
      slips: [
        [
          "Transparenz",
          "Transparenz ist ein gesellschaftliches Kriterium. Hier prüfst du die Leistung: die Zuverlässigkeit.",
        ],
      ],
    },
    {
      prompt:
        "Du fragst, ob die Kriterien einer Entscheidung nachvollziehbar sind. Welches gesellschaftliche Kriterium ist das?",
      answers: ["Transparenz", "die Transparenz", "Nachvollziehbarkeit"],
      placeholder: "z. B. Transparenz",
      hint: "Man kann in das Verfahren hineinschauen.",
      why: "Transparenz bedeutet, dass Kriterien und Entscheidungen nachvollziehbar sind.",
      result: "Transparenz",
      slips: [
        [
          "Zuverlässigkeit",
          "Zuverlässigkeit beschreibt die Trefferquote. Hier geht es um die Nachvollziehbarkeit: die Transparenz.",
        ],
      ],
    },
    {
      prompt: "Du fragst, ob ein Verfahren alle Gruppen gleich behandelt. Welches Kriterium ist das?",
      answers: ["Fairness", "die Fairness", "Gerechtigkeit"],
      placeholder: "z. B. Fairness",
      hint: "Der Fachbegriff stammt aus dem Englischen.",
      why: "Fairness fragt, ob alle Gruppen gleich behandelt werden.",
      result: "Fairness",
      slips: [
        [
          "Transparenz",
          "Transparenz betrifft die Nachvollziehbarkeit. Hier geht es um die Gleichbehandlung: die Fairness.",
        ],
      ],
    },
  ],
  [
    {
      prompt:
        "Ein System entscheidet über Menschen. Welches Kriterium muss erfüllt sein, damit eine betroffene Person die Entscheidung anfechten kann?",
      answers: ["Transparenz", "die Transparenz", "Nachvollziehbarkeit"],
      placeholder: "z. B. Transparenz",
      hint: "Die Entscheidung muss nachvollziehbar sein.",
      why: "Ohne Transparenz kann niemand prüfen, warum entschieden wurde.",
      result: "Transparenz",
      slips: [
        [
          "Zuverlässigkeit",
          "Eine hohe Trefferquote ersetzt keine Nachvollziehbarkeit. Hier zählt die Transparenz.",
        ],
      ],
    },
    {
      prompt:
        "Ein Sprachassistent sammelt Daten für personalisierte Antworten. Welches Kriterium ist betroffen?",
      answers: ["Privatsphäre", "die Privatsphäre", "Datenschutz"],
      placeholder: "z. B. Privatsphäre",
      hint: "Es geht um die Daten der Nutzerinnen und Nutzer.",
      why: "Starke Personalisierung sammelt Daten und berührt damit die Privatsphäre.",
      result: "Privatsphäre",
      slips: [
        [
          "Fairness",
          "Fairness betrifft die Gleichbehandlung. Hier geht es um die gesammelten Daten: die Privatsphäre.",
        ],
      ],
    },
    {
      prompt:
        "Eine KI erzeugt ein Bild aus Trainingsbildern. Welches Recht musst du vor der Nutzung klären?",
      answers: ["Urheberrecht", "das Urheberrecht"],
      placeholder: "z. B. Urheberrecht",
      hint: "Es geht um die Rechte an Vorlagen und Ergebnis.",
      why: "Urheberrecht klärt, wem die Rechte an Trainingsmaterial und Ausgabe gehören.",
      result: "Urheberrecht",
      slips: [
        [
          "Transparenz",
          "Transparenz betrifft die Nachvollziehbarkeit. Hier geht es um Rechte an Bildern: das Urheberrecht.",
        ],
      ],
    },
  ],
);

// ─── Lektionen ────────────────────────────────────────────────────────────

const kiBegriff = lesson(
  id,
  module,
  1,
  {
    id: "kit11-ki-begriff",
    title: "Was ist Künstliche Intelligenz?",
    subtitle: "Schwache und starke KI, maschinelles Lernen und seine drei Teilbereiche",
    why: "Wer KI nutzt, sollte wissen, was sie leisten kann und was nicht. Die drei Lernverfahren zu unterscheiden hilft dir, Ausgaben und Grenzen richtig einzuschätzen.",
    html: explain(
      [
        "Künstliche Intelligenz (KI) ist ein Teilgebiet der Informatik. Es geht um Systeme, die Aufgaben lösen, für die man sonst menschliche Intelligenz braucht: Texte verstehen, Bilder erkennen, Entscheidungen treffen. Eine einheitliche Definition gibt es nicht; man diskutiert verschiedene Ansätze. Zwei Begriffe helfen dabei, die Diskussion zu ordnen.",
        "Schwache KI ist auf eine Aufgabe begrenzt: Sie übersetzt Texte, erkennt Gesichter oder spielt Schach. Alle Systeme, die es heute gibt, sind schwache KI. Starke KI wäre ein System, das in allen Bereichen so denkt und lernt wie ein Mensch. Sie gibt es nicht.",
        "Maschinelles Lernen ist ein Verfahren der KI: Das System lernt aus Daten, statt dass man ihm jede Regel von Hand vorgibt. Drei Teilbereiche unterscheidet man. Beim überwachten Lernen sind die Zielwerte vorgegeben, die Beispiele sind also markiert. Beim unüberwachten Lernen sucht das Verfahren selbst Muster in Daten ohne Zielvorgabe. Beim bestärkenden Lernen lernt ein Agent durch Belohnung und Bestrafung.",
        "Anwendungsbereiche findest du überall: Sprachassistenten, Bilddiagnose in der Medizin, Empfehlungen im Online-Shop, Spamfilter, autonome Fahrzeuge. Welches Verfahren dahintersteckt, hängt davon ab, was das System aus den Daten lernen soll.",
      ],
      "Ein Spamfilter bekommt 10 000 E-Mails, die als Spam oder harmlos markiert sind. Er lernt, welche Merkmale Spam ausmachen, und sortiert neue E-Mails. Weil die Zielwerte vorgegeben sind, ist das überwachtes Lernen. Ein Online-Shop gruppiert dagegen 50 000 Kundinnen und Kunden nach ähnlichem Kaufverhalten, ohne dass jemand Gruppen vorgibt: unüberwachtes Lernen.",
      "Heute gibt es nur schwache KI: Systeme, die eine begrenzte Aufgabe lösen. Maschinelles Lernen unterscheidet überwachtes Lernen (Zielwerte vorgegeben), unüberwachtes Lernen (Muster ohne Zielvorgabe) und bestärkendes Lernen (Belohnung und Bestrafung).",
    ),
    rule: "Heute gibt es nur schwache KI: Systeme, die eine begrenzte Aufgabe lösen. Maschinelles Lernen unterscheidet überwachtes Lernen (Zielwerte vorgegeben), unüberwachtes Lernen (Muster ohne Zielvorgabe) und bestärkendes Lernen (Belohnung und Bestrafung).",
    terms: [
      [
        "Starke und schwache KI",
        "Schwache KI löst eine begrenzte Aufgabe, starke KI wäre ein System mit menschlicher Lern- und Denkfähigkeit in allen Bereichen.",
        "Heute existiert nur schwache KI.",
      ],
      [
        "Überwachtes Lernen",
        "Das Verfahren lernt aus Beispielen mit vorgegebenem Zielwert.",
        "Beispiel: Spamfilter mit markierten E-Mails.",
      ],
      [
        "Unüberwachtes Lernen",
        "Das Verfahren sucht selbst Muster in Daten ohne Zielvorgabe.",
        "Beispiel: Kundengruppen im Online-Shop.",
      ],
      [
        "Bestärkendes Lernen",
        "Ein Agent lernt durch Belohnung und Bestrafung.",
        "Beispiel: Roboter im Labyrinth.",
      ],
    ],
    quiz: [
      "Ein Online-Shop gruppiert Kundinnen und Kunden nach Kaufverhalten, ohne dass jemand Gruppen vorgibt. Welches Verfahren ist das?",
      "Unüberwachtes Lernen",
      "Überwachtes Lernen",
      "Bestärkendes Lernen",
      "Es gibt keine vorgegebenen Zielwerte. Das Verfahren sucht selbst Muster in den Daten; das ist unüberwachtes Lernen.",
    ],
    lab: lernverfahrenLab(),
    exercises: [verfahrenZuordnen, kiEinordnung],
  },
);

const sprachmodelle = lesson(
  id,
  module,
  2,
  {
    id: "kit11-sprachmodelle",
    title: "Sprachmodelle und gute Prompts",
    subtitle: "Wie ein Sprachmodell antwortet und wie du es gezielt steuerst",
    why: "Ein Sprachmodell ist ein Werkzeug. Wer Auftrag, Kontext und Format klar nennt, bekommt brauchbare Antworten und kann sie prüfen.",
    html: explain(
      [
        "Ein Sprachmodell ist ein KI-System, das Texte verarbeitet und fortsetzt. Es hat aus sehr vielen Texten gelernt, welche Wortfolge wahrscheinlich ist, und berechnet für jedes nächste Wort eine Wahrscheinlichkeit. Es versteht dabei nichts im menschlichen Sinn; es rechnet mit Mustern aus Texten.",
        "Damit das Modell weiß, was du willst, braucht es einen guten Prompt. Vier Bausteine helfen: die Rolle (wer das Modell sein soll), die Aufgabe (was es tun soll, mit Ziel und Umfang), der Kontext (für wen und auf welcher Grundlage) und das Format (wie die Antwort aussehen soll).",
        "Unterschiedliche Modelle unterscheiden sich in Größe, Umfang der Trainingsdaten, Geschwindigkeit und Kosten. Ein kleines Modell reicht für einfache Zusammenfassungen; ein großes Modell kommt mit längeren Texten und schwierigeren Aufgaben besser zurecht. Vergleichen heißt: dieselbe Aufgabe mit mehreren Modellen stellen und die Antworten nach denselben Kriterien bewerten.",
        "Bewerte jede Ausgabe: Stimmt der Inhalt? Passt die Antwort zur Aufgabe? Sind die Quellen überprüfbar? Eine plausibel klingende Antwort ist noch kein Beweis.",
      ],
      "Prompt: „Du bist Fachlehrkraft für Informatik. Erkläre den Begriff Normalspannung in drei Sätzen für die 11. Klasse. Kontext: Unterricht an einer Fachoberschule; die Schülerinnen kennen Kraft und Fläche. Format: Fließtext mit höchstens 80 Wörtern.“ Ohne die Aufgabe („Erkläre …“) wüsste das Modell nicht, was es tun soll; ohne den Kontext könnte es zu viel oder zu wenig voraussetzen.",
      "Ein guter Prompt nennt Rolle, Aufgabe, Kontext und Format. Ausgaben werden mit denselben Kriterien bewertet: Inhalt, Passung zur Aufgabe und überprüfbare Quellen.",
    ),
    rule: "Ein guter Prompt nennt Rolle, Aufgabe, Kontext und Format. Ausgaben werden mit denselben Kriterien bewertet: Inhalt, Passung zur Aufgabe und überprüfbare Quellen.",
    terms: [
      [
        "Sprachmodell",
        "Ein KI-System, das für das nächste Wort eines Textes Wahrscheinlichkeiten berechnet.",
        "Es setzt Texte fort, ohne sie zu verstehen.",
      ],
      [
        "Prompt",
        "Die Eingabe an ein Sprachmodell mit den Bausteinen Rolle, Aufgabe, Kontext und Format.",
        "Je klarer die vier Bausteine, desto brauchbarer die Antwort.",
      ],
      [
        "Modellvergleich",
        "Dieselbe Aufgabe mit mehreren Modellen stellen und nach denselben Kriterien bewerten.",
        "Kriterien: Inhalt, Passung, überprüfbare Quellen.",
      ],
    ],
    quiz: [
      "Welcher Baustein fehlt im Prompt „Du bist Fachlehrkraft. Erkläre den Begriff Normalspannung.“, wenn die Antwort für die 11. Klasse passen soll?",
      "Kontext und Format",
      "Die Rolle",
      "Die Aufgabe",
      "Rolle und Aufgabe sind genannt. Für die Zielgruppe und die Form der Antwort fehlen Kontext und Format.",
    ],
    lab: promptLab(),
    exercises: [promptTeile, fehlenderTeil],
  },
);

const kiGrenzen = lesson(
  id,
  module,
  3,
  {
    id: "kit11-ki-grenzen",
    title: "Grenzen von KI-Systemen",
    subtitle: "Halluzinationen, Stand der Trainingsdaten und Bias",
    why: "KI-Ausgaben klingen oft sicherer, als sie sind. Wer die typischen Grenzen kennt, prüft genau dort, wo Fehler entstehen.",
    html: explain(
      [
        "KI-Systeme arbeiten mit Mustern aus ihren Trainingsdaten. Daraus folgen drei typische Grenzen: Halluzinationen, ein begrenzter Stand der Trainingsdaten und Bias.",
        "Halluzinationen sind Aussagen, die plausibel klingen, aber falsch sind. Ein Sprachmodell erfindet zum Beispiel eine Studie, die es nicht gibt, oder nennt eine falsche Zahl. Weil das Modell Wahrscheinlichkeiten berechnet, merkt es nicht, ob eine Aussage stimmt.",
        "Stand und Umfang der Trainingsdaten begrenzen, was ein Modell wissen kann. Ereignisse nach dem Trainingsstand kennt es nicht; bei einem sehr speziellen Thema fehlen ihm möglicherweise Daten. Ein genannter Literaturhinweis hilft nur, wenn du ihn selbst aufsuchen kannst.",
        "Bias entsteht, wenn die Trainingsdaten die Wirklichkeit verzerrt abbilden. Ein System, das Bewerbungen vorsortiert und nur Beispiele aus einer Gruppe gelernt hat, benachteiligt andere Gruppen. Bias ist oft schwer zu sehen, weil das System seine Entscheidung nicht erklärt.",
      ],
      "Eine KI beantwortet die Frage nach der aktuellen Fassung eines Gesetzes und nennt eine Quelle, die es nicht gibt. Zwei Grenzen wirken zusammen: Der Stand der Trainingsdaten ist veraltet, und die Ausgabe ist eine Halluzination. Wer die Antwort prüft, sucht die Quelle im Gesetzestext und findet sie nicht.",
      "Prüfe jede KI-Ausgabe an drei Stellen: Ist die Aussage belegt? Ist der Stand der Daten aktuell? Sind die Trainingsdaten repräsentativ?",
    ),
    rule: "Prüfe jede KI-Ausgabe an drei Stellen: Ist die Aussage belegt? Ist der Stand der Daten aktuell? Sind die Trainingsdaten repräsentativ?",
    terms: [
      [
        "Halluzination",
        "Eine plausibel klingende, aber falsche Aussage eines KI-Systems.",
        "Beispiel: eine erfundene Studie.",
      ],
      [
        "Stand der Trainingsdaten",
        "Das Modell kennt nur Daten bis zu seinem Trainingsstand.",
        "Ereignisse danach fehlen.",
      ],
      [
        "Bias",
        "Verzerrte Trainingsdaten führen zu verzerrten Ergebnissen.",
        "Beispiel: ein Auswahlverfahren, das eine Gruppe benachteiligt.",
      ],
    ],
    quiz: [
      "Eine KI nennt drei Studien zu einem Medikament, ohne Quellen anzugeben. Was prüfst du zuerst?",
      "Ob die Studien existieren und was sie wirklich zeigen",
      "Ob die Antwort grammatikalisch richtig ist",
      "Ob die KI schneller antwortet als ein Mensch",
      "Fehlt die Quelle, kannst du die Aussage nicht belegen. Prüfe zuerst, ob die genannten Studien existieren und was sie zeigen.",
    ],
    lab: grenzenLab(),
    exercises: [grenzeErkennen, grenzeNennen],
  },
);

const kiChancenRisiken = lesson(
  id,
  module,
  4,
  {
    id: "kit11-ki-chancen-risiken",
    title: "Chancen und Risiken von KI",
    subtitle: "Fachlich beurteilen, mit Werten und Normen bewerten",
    why: "Ob ein KI-Einsatz sinnvoll ist, entscheidet sich nicht nur an der Technik. Du brauchst fachliche Kriterien und ein Urteil über die Folgen für Menschen.",
    html: explain(
      [
        "Beurteilen heißt: Du prüfst mit fachlichen Kriterien. Bei KI-Systemen sind das vor allem Zuverlässigkeit, die Qualität von Prognosen und die Rolle des Systems bei Entscheidungen. Eine hohe Zuverlässigkeit ist die Grundlage; wer Entscheidungen über Menschen trifft, braucht zusätzlich nachvollziehbare Kriterien.",
        "Bewerten heißt: Du beurteilst zusätzlich mit gesellschaftlichen Werten und Normen. Dazu gehören Transparenz, Fairness, der Schutz der Privatsphäre bei starker Personalisierung, die Gesetzgebung und das Urheberrecht. Ein technisch gutes System kann gesellschaftlich trotzdem problematisch sein.",
        "Generative KI erzeugt neben Text auch Bilder und Ton. Das eröffnet Chancen: Entwürfe entstehen schneller, Barrieren werden abgebaut, Inhalte lassen sich anpassen. Es bringt aber auch Risiken: Fälschungen, Urheberrechtsfragen und die Frage, wer für eine fehlerhafte Ausgabe geradesteht.",
        "Was erlaubt ist, hängt von aktuellen Gesetzen ab und ändert sich. Nutze deshalb keine Faustregeln aus dem Gedächtnis, sondern schlage die geltenden Regeln nach und nenne die Quelle, auf die du dich stützt.",
      ],
      "Eine Bewerbungs-Vorauswahl mit KI sortiert Bewerbungen nach einem gelernten Muster. Fachlich beurteilt: Die Trefferquote ist hoch, die Entscheidung ist reproduzierbar. Gesellschaftlich bewertet: Ist das Verfahren transparent? Werden Gruppen benachteiligt? Kann eine abgelehnte Person die Entscheidung anfechten? Erst beide Schritte zusammen ergeben ein Urteil.",
      "Beurteile einen KI-Einsatz mit fachlichen Kriterien (Zuverlässigkeit, Prognose, Entscheidungsfindung) und bewerte ihn mit Werten und Normen (Transparenz, Fairness, Privatsphäre, Gesetzgebung, Urheberrecht).",
    ),
    rule: "Beurteile einen KI-Einsatz mit fachlichen Kriterien (Zuverlässigkeit, Prognose, Entscheidungsfindung) und bewerte ihn mit Werten und Normen (Transparenz, Fairness, Privatsphäre, Gesetzgebung, Urheberrecht).",
    terms: [
      [
        "Beurteilen",
        "Mit fachlichen Kriterien prüfen: Zuverlässigkeit, Prognose, Entscheidungsfindung.",
        "Frage: Wie gut funktioniert das System?",
      ],
      [
        "Bewerten",
        "Mit gesellschaftlichen Werten und Normen abwägen.",
        "Frage: Ist der Einsatz vertretbar?",
      ],
      [
        "Transparenz",
        "Nachvollziehbarkeit der Kriterien und Entscheidungen eines Systems.",
        "Ohne Transparenz keine Überprüfung.",
      ],
      [
        "Urheberrecht",
        "Rechte an Trainingsmaterial und an erzeugten Inhalten.",
        "Vor der Nutzung klären.",
      ],
    ],
    quiz: [
      "Worin unterscheidet sich das Bewerten vom Beurteilen eines KI-Einsatzes?",
      "Beim Bewerten fließen gesellschaftliche Werte und Normen ein",
      "Beim Bewerten zählt nur die Geschwindigkeit",
      "Beim Bewerten bleibt die Technik außen vor",
      "Beurteilen prüft mit fachlichen Kriterien, Bewerten fragt zusätzlich nach Werten und Normen wie Fairness, Transparenz und Privatsphäre.",
    ],
    lab: bewertungsLab(),
    exercises: [beurteilenBewerten, kriteriumNennen],
  },
);

export const STAGE_KI: Stage = {
  id,
  stageNumber: 1,
  title: "Arbeiten und Lernen mit KI",
  subtitle: "Was KI ist, wie Sprachmodelle arbeiten und wo ihre Grenzen liegen",
  icon: "🤖",
  accent: "cyan",
  badgeTitle: "KI verstehen und verantwortlich nutzen",
  lehrplanLabel: "KIT11 LB 1 · ca. 12 Std.",
  module,
  lessons: [kiBegriff, sprachmodelle, kiGrenzen, kiChancenRisiken],
};
