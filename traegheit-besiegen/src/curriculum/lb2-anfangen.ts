import type { Lesson } from "../model/types";

/** LB 2 · Anfangen statt aufschieben (concept, section 5.3). Lesson ids are a public contract. */
export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "aufschieben-gefuehle",
    lb: 2,
    title: "Aufschieben ist kein Charakterfehler",
    subtitle: "Das Gefühl hinter dem Ausweichen erkennen",
    intro:
      "Kim setzt sich an die Steuererklärung, spürt einen Druck im Bauch und räumt plötzlich die Küche auf. Die Küche ist danach sauber, das unangenehme Gefühl kurz weg und die Steuererklärung noch da. Kim ist nicht faul. Kim weicht einem Gefühl aus.",
    paragraphs: [
      {
        text: "Beim Aufschieben läuft oft derselbe Kreislauf ab. Eine Aufgabe löst ein unangenehmes Gefühl aus, etwa Unsicherheit, Langeweile oder Überforderung. Du weichst aus, und das Gefühl lässt sofort nach. Diese Erleichterung belohnt das Ausweichen. Die Aufgabe bleibt liegen und wird beim nächsten Mal unangenehmer.",
        claims: [
          {
            statement: "Aufgeschoben wird vor allem, was unangenehm ist oder dessen Nutzen weit weg liegt.",
            kind: "association",
            refs: ["sirois-pychyl-2013", "steel-2007"],
          },
        ],
      },
      {
        text: "Nicht jedes Verschieben ist Aufschieben. Aufschieben heißt: Du verzögerst freiwillig etwas, das du tun wolltest, und rechnest selbst mit Nachteilen. Beim klugen Umplanen gibt es einen sachlichen Grund und einen neuen Termin. Wer krank ist oder auf ein Dokument wartet, plant um.",
        claims: [
          {
            statement: "Fachleute definieren Aufschieben als freiwillige Verzögerung trotz erwarteter Nachteile.",
            kind: "recommendation",
            refs: ["rozental-2018", "steel-2007"],
          },
        ],
      },
      {
        text: "Viel Aufschieben geht mit mehr Stress und gedrückter Stimmung einher. Das zeigte eine Befragung in Deutschland mit 2 527 Personen zwischen 14 und 95 Jahren. Bei 3 525 Studierenden in Schweden hing es neun Monate später mit etwas mehr Beschwerden zusammen. Was Ursache und was Folge ist, bleibt dabei offen.",
        claims: [
          {
            statement: "Mehr Aufschieben hängt mit mehr Stress und depressiven Beschwerden zusammen.",
            kind: "association",
            refs: ["beutel-2016", "johansson-2023"],
          },
        ],
      },
      {
        text: "Sich zu beschimpfen macht die Aufgabe nicht angenehmer. Wer viel aufschiebt, geht im Schnitt strenger mit sich um. Ob mehr Freundlichkeit das Aufschieben verringert, zeigt dieser Zusammenhang nicht. Eine sachliche Reaktion hilft dir aber, zur Aufgabe zurückzukommen: Was habe ich gefühlt? Was ist der nächste kleine Schritt?",
        claims: [
          {
            statement: "Viel Aufschieben geht mit weniger Selbstmitgefühl einher, die Wirkrichtung ist offen.",
            kind: "association",
            refs: ["sirois-2014"],
          },
        ],
      },
      {
        text: "Aufschieben lässt sich verringern. Psychologische Programme halfen in zwölf kontrollierten Studien, der Effekt war eher klein. Manchmal steckt mehr dahinter: Wer seit der Kindheit in vielen Lebensbereichen unaufmerksam und unruhig ist und darunter leidet, sollte an eine ADHS-Abklärung denken statt an mehr Disziplin. Auch eine Depression kann den Antrieb nehmen.",
        claims: [
          {
            statement: "Psychologische Programme verringern Aufschieben etwas (g = 0,34 in 12 Studien).",
            kind: "experiment",
            refs: ["rozental-2018"],
          },
          {
            statement: "Bei 54 Studierenden hing Aufschieben mit Unaufmerksamkeit zusammen.",
            kind: "association",
            refs: ["niermann-2014", "gbund-adhs"],
          },
        ],
      },
    ],
    takeaway:
      "Hinter dem Aufschieben steckt meist ein Gefühl. Benenne es ohne Vorwurf und wähle dann den nächsten kleinen Schritt.",
    safetyNotes: [
      {
        title: "Wann Aufschieben ein Thema für die Praxis ist",
        body: "Fehlen dir seit zwei Wochen oder länger Freude oder Antrieb, oder begleitet dich starke Unaufmerksamkeit seit der Kindheit durch fast alle Lebensbereiche, dann mach einen Termin. Eine Diagnose stellst nicht du und auch keine App.",
        refs: ["iqwig-depression", "gbund-adhs"],
      },
    ],
    figureId: "avoidance-loop",
    quiz: {
      question: "Wodurch unterscheidet sich kluges Umplanen vom Aufschieben?",
      answer: "Es gibt einen sachlichen Grund und einen neuen Termin für die Aufgabe.",
      wrong: [
        "Es fühlt sich sofort besser an, und die Aufgabe ist damit vom Tisch.",
        "Es dauert höchstens einen Tag, alles Längere zählt immer als Aufschieben.",
      ],
      explanation:
        "Entscheidend sind Grund und neuer Termin. Schnelle Erleichterung ist gerade ein Kennzeichen des Ausweichens, und eine feste Zeitgrenze gibt es nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Aufschieben, Umplanen oder abklären?",
      instruction: "Ordne jede Szene zu. Achte auf Grund, neuen Termin und Dauer.",
      categories: ["Aufschieben", "Kluges Umplanen", "Ärztlich abklären"],
      entries: [
        {
          text: "Kim wollte Belege sortieren, fühlt sich überfordert und putzt stattdessen das Bad.",
          target: 0,
          feedback: "Kim weicht dem Gefühl aus. Einen neuen Termin für die Belege gibt es nicht.",
        },
        {
          text: "Alex öffnet die Mail der Vermietung, bekommt ein flaues Gefühl und schließt sie wieder.",
          target: 0,
          feedback: "Das Gefühl ist kurz weg, die Mail wartet weiter.",
        },
        {
          text: "Sams Zeugnis kommt erst am Mittwoch. Sam trägt die Bewerbung für Mittwoch ein.",
          target: 1,
          feedback: "Es gibt einen sachlichen Grund und einen neuen Termin.",
        },
        {
          text: "Kim hat Fieber, sagt den Behördentermin ab und vereinbart gleich einen neuen.",
          target: 1,
          feedback: "Krankheit ist ein guter Grund, und der neue Termin steht schon.",
        },
        {
          text: "Seit der Grundschule verliert ein Freund überall den Faden und leidet sehr darunter.",
          target: 2,
          feedback: "Beginn in der Kindheit, viele Lebensbereiche und Leidensdruck sprechen für eine Abklärung.",
        },
        {
          text: "Sams Schwester hat seit einem Monat an nichts mehr Freude und schafft kaum den Haushalt.",
          target: 2,
          feedback: "Freudlosigkeit und fehlender Antrieb über Wochen gehören in die Praxis.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim sagt: „Ich bin einfach faul, schon wieder keine Steuererklärung.“ Erkläre den Kreislauf dahinter und formuliere einen sachlichen Satz, den Kim sich stattdessen sagen kann.",
        hints: [
          "Welches Gefühl löst die Aufgabe bei Kim aus?",
          "Was belohnt das Ausweichen?",
          "Wie klingt ein Satz ohne Vorwurf, der zum nächsten Schritt führt?",
        ],
        model:
          "Die Steuererklärung löst bei Kim Überforderung aus. Wenn Kim ausweicht, lässt das Gefühl sofort nach, und genau das belohnt das Ausweichen. Die Aufgabe bleibt aber liegen. Ein sachlicher Satz wäre: „Ich habe gemerkt, dass mich die Belege überfordern. Ich lege jetzt nur die Mappe auf den Tisch.“",
        criteria: [
          "Du nennst das Gefühl hinter dem Ausweichen.",
          "Du erklärst, warum die Erleichterung das Aufschieben verstärkt.",
          "Dein Satz enthält keinen Vorwurf und einen kleinen Schritt.",
        ],
      },
      2: {
        prompt:
          "Toni verschiebt ein Gespräch mit der Stationsleitung zum dritten Mal. Beim ersten Mal war die Leitung im Urlaub, danach hatte Toni „irgendwie nie den richtigen Moment“. Was war kluges Umplanen, was Aufschieben, und was könnte Toni jetzt tun?",
        hints: [
          "Welcher Grund war sachlich?",
          "Welches Gefühl könnte vor einem solchen Gespräch auftauchen?",
          "Was ist ein nächster Schritt, der nur wenige Minuten dauert?",
        ],
        model:
          "Beim ersten Mal war die Leitung nicht da, das war Umplanen. Danach fehlte ein sachlicher Grund. Wahrscheinlich ist Toni vor dem Gespräch unwohl, und das Warten nimmt dieses Gefühl kurz weg. Toni könnte das Gefühl benennen und jetzt eine kurze Nachricht mit zwei Terminvorschlägen schreiben.",
        criteria: [
          "Du trennst das erste Verschieben von den späteren.",
          "Du vermutest ein Gefühl, ohne Toni abzuwerten.",
          "Du nennst einen kleinen, konkreten nächsten Schritt.",
        ],
      },
    },
  },
  {
    id: "erster-handgriff",
    lb: 2,
    title: "Der erste Handgriff",
    subtitle: "Klein und sichtbar beginnen, Reibung senken",
    intro:
      "„Steuererklärung machen“ steht seit Wochen auf Kims Zettel. Das ist keine Handlung, sondern ein ganzes Projekt. „Die Mappe mit den Belegen auf den Küchentisch legen“ dauert zwei Minuten. Damit kann Kim sofort anfangen.",
    paragraphs: [
      {
        text: "Vage Aufgaben laden zum Verschieben ein, konkrete eher zum Handeln. In Versuchen sollten Personen einen Fragebogen innerhalb von drei Wochen zurückschicken. Brachte der Fragebogen sie dazu, konkret zu denken, antworteten sie früher als bei abstraktem Denken. Das galt auch, wenn die Aufgabe gleich wichtig und gleich schwierig wirkte.",
        claims: [
          {
            statement: "Wer konkret über eine Aufgabe nachdenkt, schiebt sie seltener auf.",
            kind: "experiment",
            refs: ["mccrea-2008"],
          },
        ],
      },
      {
        text: "Ein guter erster Handgriff beginnt mit einem Verb, ist von außen sichtbar und nach wenigen Minuten fertig. „Laptop aufklappen und die alte Bewerbung öffnen“ passt. „Mich endlich kümmern“ passt nicht, denn niemand könnte sehen, ob du es getan hast. Wie viele Minuten ideal sind, ist nicht geprüft. Die kurze Dauer ist eine Faustregel.",
        claims: [
          {
            statement: "Zerlege eine Aufgabe, bis der erste Schritt sichtbar und kurz ist.",
            kind: "recommendation",
            refs: ["mccrea-2008", "rozental-2018"],
          },
        ],
      },
      {
        text: "Danach kommt die Reibung dran, also alles, was den Start mühsam macht: ein weiter Weg zum Material, fehlende Vorbereitung, Ablenkung in Griffweite. Leg am Vorabend bereit, was du brauchst. Stell beiseite, was dich wegzieht. So veränderst du die Situation, bevor der Drang zum Ausweichen da ist.",
        claims: [
          {
            statement: "Verändere die Situation, damit der Start leicht und die Ablenkung mühsam wird.",
            kind: "recommendation",
            refs: ["duckworth-2016"],
          },
        ],
      },
      {
        text: "Der kleine Anfang hat einen zweiten Vorteil. Wer bei einer Aufgabe unterbrochen wird, nimmt sie später oft von selbst wieder auf. Die bekannte Behauptung, dass wir uns Unerledigtes besser merken, bestätigte sich in derselben Auswertung nicht.",
        claims: [
          {
            statement: "Begonnene Aufgaben werden eher wieder aufgenommen, besser erinnert werden sie nicht.",
            kind: "experiment",
            refs: ["ghibellini-2025"],
          },
        ],
      },
      {
        text: "„Ich muss nur motivierter sein“ ist kein Schritt. Der Vorsatz verändert weder den Weg noch das Material noch die Ablenkung. Bei Studierenden sagte angestrengte Selbstkontrolle nicht voraus, wer seine Ziele erreicht. Warte also nicht auf Motivation, sondern verkleinere den Anfang.",
        claims: [
          {
            statement: "Mehr Anstrengung allein ging bei Studierenden nicht mit mehr Zielerfolg einher.",
            kind: "association",
            refs: ["milyavskaya-2017"],
          },
        ],
      },
    ],
    takeaway:
      "Mach aus der Aufgabe einen Handgriff, den man sehen kann und der wenige Minuten dauert. Räum dann aus dem Weg, was den Start bremst.",
    figureId: "first-step-stairs",
    lab: "start-friction",
    quiz: {
      question: "Sam will eine Bewerbung schreiben. Was ist ein guter erster Handgriff?",
      answer: "Den Laptop aufklappen und den alten Lebenslauf öffnen.",
      wrong: [
        "Sich morgen fest vornehmen, wirklich motiviert zu sein.",
        "Die komplette Bewerbung an einem Abend fertig machen.",
      ],
      explanation:
        "Der Handgriff ist sichtbar, dauert wenige Minuten und beginnt mit einer Handlung. Ein Vorsatz ändert nichts, und die ganze Bewerbung ist ein Projekt.",
    },
    workshop: {
      kind: "classify",
      title: "Handgriff, Projekt oder Vorsatz?",
      instruction: "Prüfe jeden Satz: Kann man die Handlung sehen? Ist sie in wenigen Minuten fertig?",
      categories: ["Erster Handgriff", "Ganzes Projekt", "Nur ein Vorsatz"],
      entries: [
        {
          text: "Die Mappe mit den Belegen auf den Küchentisch legen.",
          target: 0,
          feedback: "Sichtbar, kurz und mit klarem Ende.",
        },
        {
          text: "Die Nummer der Praxis heraussuchen und auf einen Zettel schreiben.",
          target: 0,
          feedback: "Zwei Minuten, danach liegt der Zettel da.",
        },
        {
          text: "Die Steuererklärung für das letzte Jahr machen.",
          target: 1,
          feedback: "Darin stecken viele Schritte. Such den ersten heraus.",
        },
        {
          text: "Den Keller ausmisten und alles verkaufen.",
          target: 1,
          feedback: "Das sind mehrere Nachmittage. Ein Anfang wäre: einen Karton nach oben tragen.",
        },
        {
          text: "Mich diese Woche endlich mehr anstrengen.",
          target: 2,
          feedback: "Niemand könnte sehen, ob das passiert ist. Es fehlt eine Handlung.",
        },
        {
          text: "Ab jetzt nichts mehr aufschieben.",
          target: 2,
          feedback: "Das ist ein guter Wunsch, aber kein Schritt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Auf Alex’ Liste steht „Arbeitszimmer in Ordnung bringen“. Mach daraus einen ersten Handgriff und senke die Reibung an zwei Stellen. Begründe deine Wahl.",
        hints: [
          "Womit könnte Alex in den nächsten Minuten anfangen?",
          "Was müsste schon bereitliegen?",
          "Was zieht Alex vom Aufräumen weg?",
        ],
        model:
          "Der erste Handgriff ist: einen leeren Karton neben den Schreibtisch stellen und fünf Blätter Altpapier hineinlegen. Das sieht man, und es dauert zwei Minuten. Den Karton stellt Alex schon am Vorabend hin, das spart den Weg in den Keller. Das Handy bleibt in der Küche, damit es Alex nicht ablenkt.",
        criteria: [
          "Der Handgriff ist sichtbar und dauert wenige Minuten.",
          "Du senkst zwei verschiedene Arten von Reibung.",
          "Du kommst ohne „mehr Motivation“ aus.",
        ],
      },
      2: {
        prompt:
          "Toni will nach dem Frühdienst wieder regelmäßig schwimmen gehen, „aber mir fehlt die Motivation“. Plane einen Start, der ohne mehr Motivation auskommt.",
        hints: [
          "Welcher Handgriff führt fast von selbst ins Schwimmbad?",
          "Was kann Toni am Abend davor vorbereiten?",
          "Was macht das Nachhausegehen so verlockend, und wie lässt sich das ändern?",
        ],
        model:
          "Toni packt am Vorabend die Schwimmtasche und stellt sie neben die Arbeitsschuhe. Der erste Handgriff nach dem Dienst ist, die Tasche aus dem Spind zu nehmen und in den Bus zum Schwimmbad zu steigen. So liegt alles bereit, und der Umweg über das Sofa fällt weg. Auf Motivation muss Toni dafür nicht warten.",
        criteria: [
          "Du nennst einen konkreten ersten Handgriff.",
          "Du bereitest etwas vor oder verkürzt einen Weg.",
          "Du erklärst, warum mehr Motivation nicht nötig ist.",
        ],
      },
    },
  },
  {
    id: "wenn-dann-plaene",
    lb: 2,
    title: "Wenn-Dann-Pläne, die halten",
    subtitle: "Auslöser, Handlung und ein eingeplantes Hindernis",
    intro:
      "Sam hat sich für diese Woche „mehr Bewerbungen“ vorgenommen. Am Freitag ist keine fertig. Besser klappt: „Wenn ich am Dienstag den Frühstücksteller weggeräumt habe, dann öffne ich die Stellenanzeige.“ Und falls das Telefon klingelt? Auch das lässt sich planen.",
    paragraphs: [
      {
        text: "Ein Wenn-Dann-Plan verbindet einen Auslöser mit einer Handlung. Das Wenn muss eindeutig sein, das Dann so konkret wie ein erster Handgriff. Pläne in dieser Form schnitten in der aktuellen Auswertung besser ab als bloße Zeitpläne mit Wann, Wo und Wie.",
        claims: [
          {
            statement: "Echte Wenn-Dann-Pläne wirkten stärker als reine Zeitpläne (d = 0,43 gegenüber 0,29).",
            kind: "experiment",
            refs: ["sheeran-2025"],
          },
        ],
      },
      {
        text: "Als Auslöser eignet sich mehr als eine Uhrzeit. Möglich sind ein fester Zeitpunkt mit Ort, ein Abschnitt der Aufgabe („Wenn ich die Anzeige gelesen habe …“) oder ein Gefühl („Wenn ich nervös werde …“). In den Studien zeigte sich für alle drei Arten eine Wirkung. „Wenn ich mal Zeit habe“ ist dagegen kein Auslöser, denn du merkst nie, dass er eingetreten ist.",
        claims: [
          {
            statement: "Zeit mit Ort, Aufgabenabschnitte und Gefühle taugten alle als Auslöser.",
            kind: "experiment",
            refs: ["sheeran-2025"],
          },
        ],
      },
      {
        text: "Pläne scheitern oft am selben Hindernis. Stell dir deshalb vorher dein Ziel vor und das, was dich am ehesten davon abhält. Plane dafür ein zweites Wenn-Dann. Diese Kombination wurde in 21 Studien geprüft. Sie half im Schnitt etwas. Der wahre Effekt könnte kleiner sein, weil schwache Ergebnisse seltener veröffentlicht werden.",
        claims: [
          {
            statement: "Hindernis bedenken und einplanen hilft im Schnitt etwas (g = 0,34, vermutlich überschätzt).",
            kind: "experiment",
            refs: ["wang-2021"],
          },
        ],
      },
      {
        text: "Erwarte keine Wunder. Für verändertes Verhalten liegt der Effekt heute bei d = 0,27, also klein. Rechnet man die Publikationsverzerrung heraus, bleiben über alle Zielgrößen etwa 0,15. Eine ältere Auswertung nannte noch 0,65. Ein Plan verschiebt deine Chancen ein Stück, er garantiert nichts.",
        claims: [
          {
            statement: "Die Wirkung ist belegt, aber klein: d = 0,27 für Verhalten, korrigiert etwa 0,15.",
            kind: "experiment",
            refs: ["sheeran-2025", "gollwitzer-2006"],
          },
        ],
      },
      {
        text: "Wie viele Pläne gleichzeitig sinnvoll sind, ist offen. In einem Versuch ging der Vorteil bei mehreren Zielen verloren. Die große Auswertung zeigt je nach Zahl der Pläne hohe und niedrige Werte ohne klares Muster. Fang vorsichtig mit einem oder zwei Plänen an.",
        claims: [
          {
            statement: "Beginne mit einem oder zwei Plänen. Eine gesicherte Obergrenze gibt es nicht.",
            kind: "recommendation",
            refs: ["sheeran-2025", "dalton-2012"],
          },
        ],
      },
    ],
    takeaway:
      "Eindeutiger Auslöser, konkrete Handlung, ein eingeplantes Hindernis. Das hilft nachweislich, aber nur ein Stück.",
    figureId: "plan-anatomy",
    lab: "if-then-plan",
    quiz: {
      question: "Wie beschreibst du die Wirkung von Wenn-Dann-Plänen ehrlich?",
      answer: "Die Wirkung ist gut geprüft, im Durchschnitt aber klein.",
      wrong: [
        "Wer einen Plan hat, erreicht sein Ziel fast immer sicher.",
        "Die Wirkung wurde nie geprüft, das ist Ansichtssache.",
      ],
      explanation:
        "In 642 Vergleichen zeigte sich ein kleiner Effekt auf das Verhalten. Er ist vermutlich etwas überschätzt, weil schwache Ergebnisse seltener veröffentlicht werden.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Auslöser steckt im Plan?",
      instruction: "Lies nur den Wenn-Teil. Welche Art von Auslöser ist das?",
      categories: ["Zeit und Ort", "Abschnitt einer Aufgabe", "Gefühl", "Kein klarer Auslöser"],
      entries: [
        {
          text: "Wenn ich am Montag um 18 Uhr am Küchentisch sitze, dann öffne ich die Mappe.",
          target: 0,
          feedback: "Tag, Uhrzeit und Ort stehen fest.",
        },
        {
          text: "Wenn ich die Stellenanzeige gelesen habe, dann schreibe ich drei Stichworte auf.",
          target: 1,
          feedback: "Das Ende eines Arbeitsschritts löst den nächsten aus.",
        },
        {
          text: "Wenn der erste Beleg eingetragen ist, dann nehme ich den nächsten vom Stapel.",
          target: 1,
          feedback: "Auch hier folgt ein Abschnitt der Aufgabe auf den anderen.",
        },
        {
          text: "Wenn ich merke, dass ich mich überfordert fühle, dann lese ich nur die erste Zeile.",
          target: 2,
          feedback: "Das Gefühl selbst wird zum Startsignal.",
        },
        {
          text: "Wenn ich irgendwann mal Luft habe, dann kümmere ich mich darum.",
          target: 3,
          feedback: "„Irgendwann“ tritt nie erkennbar ein. Der Plan startet nicht.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Hilf Kim: Mach aus „Ich will mich um die Steuer kümmern“ einen Wenn-Dann-Plan und plane ein Hindernis ein.",
        hints: [
          "Welcher Moment kommt sicher und ist eindeutig?",
          "Welcher Handgriff folgt darauf?",
          "Was hält Kim am wahrscheinlichsten auf, und was tut Kim dann?",
        ],
        model:
          "Wenn ich am Samstag die Kaffeetasse abgestellt habe, dann lege ich die Belegmappe auf den Tisch und öffne sie. Wenn dabei das Telefon klingelt, dann lasse ich es klingeln und rufe nach zehn Minuten zurück.",
        criteria: [
          "Der Auslöser ist eindeutig zu erkennen.",
          "Die Handlung ist sichtbar und klein.",
          "Ein wahrscheinliches Hindernis hat einen eigenen Wenn-Dann-Satz.",
        ],
      },
      2: {
        prompt:
          "Alex schreibt zwölf Wenn-Dann-Pläne für den nächsten Monat und sagt: „Damit klappt es garantiert, der Effekt ist riesig.“ Was antwortest du?",
        hints: [
          "Wie groß ist der Effekt auf Verhalten wirklich?",
          "Was weiß man über die Zahl der Pläne?",
          "Womit könnte Alex anfangen?",
        ],
        model:
          "Wenn-Dann-Pläne helfen, aber der Effekt ist klein, und wahrscheinlich ist er sogar noch etwas überschätzt. Eine Garantie sind sie nicht. Ob zwölf Pläne auf einmal schaden, ist nicht geklärt. Vorsichtiger ist es, mit einem oder zwei wichtigen Plänen zu beginnen und nach einer Woche zu prüfen, ob sie passen.",
        criteria: [
          "Du beschreibst den Effekt als klein statt riesig.",
          "Du sagst, dass es für die Zahl der Pläne keine gesicherte Grenze gibt.",
          "Du schlägst einen überschaubaren Anfang vor.",
        ],
      },
    },
  },
  {
    id: "zeit-fristen-streichen",
    lb: 2,
    title: "Zeit schätzen, Puffer, Streichen",
    subtitle: "Mit Erfahrung planen statt mit Bauchgefühl",
    intro:
      "Kim rechnet für die Belege mit 45 Minuten. Bei den letzten drei Malen waren es 80, 90 und 95 Minuten. Trotzdem fühlt sich 45 richtig an. Viele verschätzen sich so. Mit drei Handgriffen wird der Plan ehrlicher.",
    paragraphs: [
      {
        text: "Menschen unterschätzen häufig, wie lange ihre eigenen Aufgaben dauern. Sie stellen sich den glatten Ablauf vor und vergessen, was sonst dazwischenkam. In Versuchen verschwand der Fehler, als Personen ihre früheren Erfahrungen ausdrücklich auf die neue Aufgabe bezogen. Wer dieselbe Aufgabe schon einmal gemacht hatte, schätzte ebenfalls genauer.",
        claims: [
          {
            statement: "Erfahrung mit derselben Aufgabe macht Zeitschätzungen genauer.",
            kind: "experiment",
            refs: ["thomas-koenig-2018", "buehler-1994"],
          },
        ],
      },
      {
        text: "Frag also: Wie lange hat genau diese Aufgabe die letzten Male gedauert, und was kam dazwischen? Dazu legst du einen Puffer. Wie groß er sein soll, hat niemand allgemein festgelegt. Nimm mehr, wenn viel dazwischenkommen kann, und weniger bei Routine. Notiere danach die echte Dauer für das nächste Mal.",
        claims: [
          {
            statement: "Plane mit der Dauer der letzten Male und einem Puffer statt mit dem Bauchgefühl.",
            kind: "recommendation",
            refs: ["thomas-koenig-2018"],
          },
        ],
      },
      {
        text: "Mach Fortschritt sichtbar. Wer regelmäßig festhält, wie weit er ist, erreicht Ziele eher. Das zeigten 138 kontrollierte Studien mit fast 20 000 Personen. Besonders gut wirkte es, wenn der Stand aufgeschrieben oder anderen gezeigt wurde. Ein Strich auf Papier genügt.",
        claims: [
          {
            statement: "Den eigenen Fortschritt festzuhalten hilft beim Erreichen von Zielen (d = 0,40).",
            kind: "experiment",
            refs: ["harkin-2016"],
          },
        ],
      },
      {
        text: "Manches gehört gar nicht auf die Liste. Streich, was niemand vermisst, bevor du den Rest verplanst. Wer seine Zeit gut einteilt, ist im Schnitt zufriedener und weniger belastet. Der Zusammenhang mit Zufriedenheit ist sogar stärker als der mit Leistung.",
        claims: [
          {
            statement: "Gutes Zeitmanagement hängt mäßig mit Wohlbefinden und Leistung zusammen.",
            kind: "association",
            refs: ["aeon-2021"],
          },
        ],
      },
      {
        text: "Zwischentermine ordnen die Arbeit, ein Wundermittel sind sie nicht. Studierende wünschten sich in einem Feldversuch oft eigene Fristen und überschätzten dabei teilweise ihre Selbstkontrolle. Eine Wiederholung der bekanntesten Studie zu Zwischenfristen fand kaum Wirkung. Der ursprüngliche Artikel wurde 2026 zurückgezogen.",
        claims: [
          {
            statement: "Selbst gesetzte Zwischenfristen sind kein verlässliches Mittel gegen Aufschieben.",
            kind: "experiment",
            refs: ["bisin-hyndman-2020", "hyndman-2026"],
          },
        ],
      },
    ],
    takeaway:
      "Erst streichen, dann mit der Dauer der letzten Male und Puffer planen, Fortschritt sichtbar machen. Zwischentermine ordnen, garantieren aber nichts.",
    figureId: "time-bars",
    quiz: {
      question:
        "Kim schätzt 45 Minuten für die Belege. Die letzten Male waren es 80, 90 und 95 Minuten. Womit plant Kim am besten?",
      answer: "Mit rund 90 Minuten und dazu etwas Puffer.",
      wrong: [
        "Mit 45 Minuten, denn Übung macht schneller.",
        "Mit 70 Minuten, der Mitte aus beidem.",
      ],
      explanation:
        "Die letzten Male sagen am meisten über das nächste Mal. Der Puffer fängt auf, was dazwischenkommt. Die Mitte aus Gefühl und Erfahrung wäre immer noch zu knapp.",
    },
    workshop: {
      kind: "timeline",
      title: "Kims Plan für Samstag",
      instruction: "Bring Kims Schritte in eine sinnvolle Reihenfolge, vom Streichen bis zum Lernen fürs nächste Mal.",
      entries: [
        {
          text: "Kim streicht von der Liste, was am Samstag niemand vermisst.",
          target: 0,
          feedback: "Was wegfällt, muss Kim gar nicht erst schätzen.",
        },
        {
          text: "Kim schaut nach, wie lange die Belege die letzten Male gedauert haben.",
          target: 1,
          feedback: "Die Erfahrung kommt vor dem Eintragen, sonst zählt nur das Bauchgefühl.",
        },
        {
          text: "Kim trägt diese Dauer und einen Puffer in den Kalender ein.",
          target: 2,
          feedback: "Jetzt gibt es eine ehrliche Zahl, und der Plan verträgt eine Störung.",
        },
        {
          text: "Kim macht beim Arbeiten für jeden sortierten Monat einen Strich.",
          target: 3,
          feedback: "So bleibt der Fortschritt während der Arbeit sichtbar.",
        },
        {
          text: "Kim schreibt die tatsächliche Dauer auf die Mappe.",
          target: 4,
          feedback: "Diese Zahl macht die nächste Schätzung besser.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam will am Samstag die Bewerbung schreiben und schätzt eine Stunde. Die letzten zwei Bewerbungen haben jeweils gut drei Stunden gedauert. Mach einen ehrlichen Plan und begründe ihn.",
        hints: [
          "Welche Zahl sagt mehr über Samstag aus?",
          "Was könnte dazwischenkommen?",
          "Wie sieht Sam unterwegs, dass es vorangeht?",
        ],
        model:
          "Sam plant mit gut drei Stunden, weil die letzten Bewerbungen so lange gedauert haben. Dazu kommt ein Puffer von etwa einer halben Stunde für Rückfragen und Druckerprobleme. Sam teilt den Text in fünf Abschnitte und hakt jeden ab. Am Ende notiert Sam die echte Dauer.",
        criteria: [
          "Du planst mit der Erfahrung statt mit der ersten Schätzung.",
          "Du legst einen Puffer dazu und begründest ihn.",
          "Du machst den Fortschritt sichtbar.",
        ],
      },
      2: {
        prompt:
          "Alex hat neun Aufgaben für einen freien Tag notiert und für jede eine Zwischenfrist gesetzt. „Mit Fristen schaffe ich alles.“ Wie verbesserst du den Plan?",
        hints: [
          "Was muss an diesem Tag wirklich sein?",
          "Was weiß man über selbst gesetzte Fristen?",
          "Woher nimmt Alex eine ehrliche Dauer?",
        ],
        model:
          "Zuerst streicht oder verschiebt Alex, was an diesem Tag nicht nötig ist, bis zwei oder drei Aufgaben übrig bleiben. Für diese schätzt Alex die Dauer nach den letzten Malen und legt Puffer dazu. Fristen dürfen die Reihenfolge ordnen. Verlassen sollte sich Alex nicht darauf, denn in der Wiederholungsstudie änderten sie kaum etwas.",
        criteria: [
          "Du streichst oder verschiebst Aufgaben.",
          "Du schätzt mit früheren Erfahrungen und Puffer.",
          "Du behandelst Fristen als Ordnungshilfe ohne Garantie.",
        ],
      },
    },
  },
];
