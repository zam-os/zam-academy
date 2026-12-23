import type { Lesson, SafetyNote } from "../model/types";
import { EXERTION_NOTES, STOP_NOTE } from "./lb2-bewegung";

/** Who gets advice before starting; every lesson of this Lernbereich shows it (concept, section 5.3). */
export const GUIDANCE_NOTE: SafetyNote = {
  title: "Schwangerschaft, Geburt, Operation, Osteoporose, Beschwerden: erst fachlichen Rat holen",
  body: "In der Schwangerschaft fängst du kein neues anstrengendes Training an und besprichst Kraftübungen mit der Hebamme oder der Praxis. Nach einer unkomplizierten Geburt fängst du sanft an, sobald du dich gut fühlst. Vor anstrengendem Training fragst du die Hebamme oder die Praxis, nach einem Kaiserschnitt oder einer schwierigen Geburt auf jeden Fall. Mit Osteoporose hängt es auch von deinen Knochen und früheren Brüchen ab, was sich eignet. Auch nach einer Operation, bei Beschwerden am Beckenboden, mit einem geschwollenen, schmerzenden Gelenk oder einer Herzkrankheit klärst du vorher, welche Übungen zu dir passen.",
  refs: ["nhs-schwangerschaft", "nhs-nach-geburt", "iqwig-knochen", "iqwig-knie-uebungen", "hs-ausdauer"],
};

/** Lernbereich 3 · Grundkraft (concept, section 5.3). */
export const LB3_LESSONS: readonly Lesson[] = [
  {
    id: "kraft-kleine-dosis",
    lb: 3,
    title: "Wie wenig Krafttraining reicht?",
    subtitle: "Zwei kurze Einheiten, geprüfte Kraftzuwächse und beobachtete Zusammenhänge",
    intro:
      "Kim hat abends 20 Minuten, wenn das Kind schläft. Lohnt sich dafür Krafttraining? Ja. Du brauchst weder ein Studio noch viele Stunden. Hier lernst du, was schon ein kleines Programm bringt, und du unterscheidest, was geprüft und was nur beobachtet ist.",
    safetyFirst: true,
    safetyNotes: [STOP_NOTE, GUIDANCE_NOTE],
    paragraphs: [
      {
        text: "Dass Krafttraining stärker macht, ist in Experimenten geprüft: Eine Gruppe trainiert, die andere nicht. In einer Auswertung von 178 Studien zur Kraft waren alle Arten von Training besser als kein Training. Mit schweren Gewichten wuchs die Kraft am meisten. Mehr Muskeln brachten leichte und schwere Gewichte ungefähr gleich gut.",
        claims: [
          {
            statement: "Alle geprüften Trainingsformen brachten mehr Kraft und mehr Muskeln als kein Training (178 Studien zur Kraft, 119 zur Muskelmasse).",
            kind: "experiment",
            refs: ["currier-2023", "acsm-2026"],
          },
        ],
      },
      {
        text: "Ein sparsames Programm hat drei Übungen: eine für die Beine, eine zum Drücken und eine zum Ziehen. Pro Woche kommen auf jede Muskelgruppe mindestens vier Sätze mit 6 bis 15 Wiederholungen. Verteilt auf zwei Tage sind das zwei Sätze je Übung. Grob gerechnet sind es pro Tag sechs Sätze von einer Minute und fünf Pausen von zwei Minuten, also etwa eine Viertelstunde.",
        claims: [
          {
            statement: "Wenig Zeit? Mindestens vier Sätze je Muskelgruppe und Woche mit 6 bis 15 Wiederholungen, dazu je eine Übung für Beine, Drücken und Ziehen.",
            kind: "recommendation",
            refs: ["iversen-2021"],
          },
          {
            statement: "Kräftigung für alle großen Muskelgruppen an mindestens zwei Tagen pro Woche.",
            kind: "recommendation",
            refs: ["bull-2020", "nhs-kraft"],
          },
        ],
      },
      {
        text: "Du musst nicht trainieren, bis gar nichts mehr geht. In 15 Studien mit jungen Erwachsenen brachte Training bis zum Muskelversagen keinen klaren Vorteil, weder bei der Kraft noch bei den Muskeln. Hör auf, wenn dir eine weitere saubere Wiederholung schwerfallen würde.",
        claims: [
          {
            statement: "Zwischen Training bis zum Versagen und früherem Aufhören gab es im Schnitt keinen klaren Unterschied (15 Studien).",
            kind: "experiment",
            refs: ["grgic-2022", "acsm-2026"],
          },
        ],
      },
      {
        text: "Auch später im Leben wächst Kraft noch. In 47 Studien mit Menschen ab 50, im Mittel 67 Jahre alt, stieg sie durch das Training je nach Übung im Schnitt um 24 bis 33 %.",
        claims: [
          {
            statement: "Kraftzuwachs bei Menschen ab 50: Beinpresse 29 %, Brustpresse 24 %, Kniestrecken 33 %, Latzug 25 % (47 Studien, 1 079 Teilnehmende).",
            kind: "experiment",
            refs: ["peterson-2010"],
          },
        ],
      },
      {
        text: "Beim Thema Krankheit und Lebensdauer sieht die Beleglage anders aus. Hier haben Fachleute Menschen über Jahre beobachtet. Wer die Muskeln kräftigte, hatte ein um 10 bis 17 % niedrigeres Risiko, zu sterben oder an Herz, Krebs oder Diabetes zu erkranken. Beim Sterberisiko lag der tiefste Punkt bei etwa 40 Minuten pro Woche. Menschen, die Kraft trainieren, leben aber oft auch sonst anders. Es bleibt deshalb ein Zusammenhang, und seine Beweiskraft stufen die Fachleute beim Sterberisiko als sehr niedrig ein.",
        claims: [
          {
            statement: "Menschen mit Kräftigungsübungen hatten ein um 10 bis 17 % niedrigeres Risiko für Tod, Herz-Kreislauf-Krankheiten, Krebs und Diabetes.",
            kind: "association",
            refs: ["momma-2022"],
          },
          {
            statement: "Menschen mit großer Handkraft hatten ein um 31 % niedrigeres Sterberisiko als Menschen mit geringer.",
            kind: "association",
            refs: ["garcia-hermoso-2018"],
          },
        ],
      },
    ],
    takeaway:
      "Zwei kurze Einheiten pro Woche mit je einer Übung für die Beine, zum Drücken und zum Ziehen sind ein guter Anfang. Geprüft ist, dass du davon stärker wirst. Ein längeres Leben ist nur als Zusammenhang beobachtet.",
    figureId: "strength-evidence",
    quiz: {
      question: "In einer Zeitschrift steht: „Krafttraining senkt dein Sterberisiko um 17 %.“ Was ist daran falsch?",
      answer: "Beobachtet ist nur ein Zusammenhang. Ob das Training die Ursache ist, bleibt offen.",
      wrong: [
        "Untersucht wurden nur Profis im Kraftsport. Für den Alltag sagt die Zahl gar nichts aus.",
        "Gemessen wurde nur die Kraft. Zur Sterblichkeit gibt es bisher gar keine Daten.",
      ],
      explanation:
        "Die 17 % stammen aus Beobachtungsstudien. Wer Kraft trainiert, isst, schläft und bewegt sich oft auch anders. Geprüft ist dagegen, dass Training stärker macht.",
    },
    workshop: {
      kind: "classify",
      title: "Geprüft, beobachtet oder empfohlen?",
      instruction: "Ordne jede Aussage der Art ihres Belegs zu.",
      categories: ["In Experimenten geprüft", "In Daten beobachtet", "Fachliche Empfehlung"],
      entries: [
        {
          text: "Das Los entscheidet, wer zwölf Wochen lang trainiert. Danach ist diese Gruppe stärker als die andere.",
          target: 0,
          feedback: "Das Los macht die Gruppen vergleichbar. So lässt sich eine Wirkung prüfen.",
        },
        {
          text: "Menschen mit kräftigem Händedruck sterben seltener früh.",
          target: 1,
          feedback: "Hier wurde gemessen und dann abgewartet. Niemand hat die Kraft gezielt verändert.",
        },
        {
          text: "Kräftige an mindestens zwei Tagen pro Woche alle großen Muskelgruppen.",
          target: 2,
          feedback: "Das ist ein Rat der WHO. Er stützt sich auf viele Studien, ist aber selbst kein Versuchsergebnis.",
        },
        {
          text: "Das niedrigste Sterberisiko hatten Menschen mit etwa 40 Minuten Kräftigung pro Woche.",
          target: 1,
          feedback: "Die Zahl kommt aus Studien, die Menschen über Jahre begleiten. Sie beweist keine Wirkung.",
        },
        {
          text: "Zwei Gruppen trainieren gleich viel, nur eine bis zum Muskelversagen. Beide werden ähnlich stark.",
          target: 0,
          feedback: "Der Unterschied zwischen den Gruppen war geplant. Das ist ein Experiment.",
        },
        {
          text: "Wer wenig Zeit hat, plant mindestens vier Sätze je Muskelgruppe und Woche.",
          target: 2,
          feedback: "Diese Untergrenze schlägt ein Fachteam nach Durchsicht vieler Studien vor.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim kann an zwei Abenden pro Woche je 20 Minuten trainieren. Stell ein Programm aus drei Übungen zusammen und rechne nach, ob vier Sätze je Übung und Woche herauskommen.",
        hints: [
          "Welche drei Arten von Übungen decken das Wichtigste ab?",
          "Wie viele Sätze je Übung brauchst du an einem Abend?",
          "Wie viele Wiederholungen hat ein Satz, und wann ist er zu Ende?",
        ],
        model:
          "Am Dienstag und am Freitag macht Kim je zwei Sätze Aufstehen vom Stuhl, Liegestütze an der Wand und Rudern mit dem Übungsband. Zwei Sätze an zwei Abenden sind vier Sätze je Übung und Woche. Jeder Satz hat 6 bis 15 Wiederholungen und endet, wenn eine weitere saubere Wiederholung schwerfallen würde. Das sind sechs Sätze pro Abend. Mit zwei Minuten Pause dazwischen dauert es etwa eine Viertelstunde und passt in die 20 Minuten.",
        criteria: [
          "Dein Programm hat eine Übung für die Beine, eine zum Drücken und eine zum Ziehen.",
          "Du rechnest zwei Sätze mal zwei Abende und kommst auf vier Sätze.",
          "Du nennst 6 bis 15 Wiederholungen und hörst vor dem Muskelversagen auf.",
        ],
      },
      2: {
        prompt:
          "Eine Anzeige wirbt: „Nur 40 Minuten Krafttraining pro Woche verlängern dein Leben, wissenschaftlich bewiesen!“ Schreib dem Anbieter, was daran stimmt und was nicht.",
        hints: [
          "Woher stammt die Zahl 40?",
          "Was unterscheidet Beobachten von Prüfen?",
          "Welche Wirkung von Krafttraining ist wirklich geprüft?",
        ],
        model:
          "Die 40 Minuten kommen aus Studien, die Menschen über Jahre beobachtet haben. Bei dieser Menge war das Sterberisiko am niedrigsten. Bewiesen ist damit nicht, dass das Training das Leben verlängert, denn wer Kraft trainiert, lebt oft auch sonst anders. Die Fachleute nennen diese Belege selbst sehr unsicher. In Experimenten geprüft ist etwas anderes: Krafttraining macht stärker, auch noch im Alter. Damit dürfen Sie werben.",
        criteria: [
          "Du erklärst, dass die Zahl aus Beobachtungen stammt.",
          "Du nennst einen Grund, warum daraus keine Ursache folgt.",
          "Du nennst den Kraftzuwachs als geprüfte Wirkung.",
        ],
      },
    },
  },
  {
    id: "grundbewegungen-zuhause",
    lb: 3,
    title: "Fünf Bewegungen ohne Geräte",
    subtitle: "Beine beugen, Hüfte strecken, drücken, ziehen, Rumpf halten",
    intro:
      "Renate, 67, mag kein Fitnessstudio und Kim hat keine Zeit dafür. Beide brauchen keines. Fünf Bewegungen, die du vom Aufstehen, Tragen und Türaufdrücken kennst, erreichen zusammen alle großen Muskelgruppen.",
    safetyFirst: true,
    safetyNotes: [...EXERTION_NOTES, GUIDANCE_NOTE],
    paragraphs: [
      {
        text: "Kräftigen sollst du Beine, Hüften, Rücken, Bauch, Brust, Schultern und Arme. Dafür brauchst du keine sieben Übungen, denn die meisten Bewegungen fordern mehrere Muskelgruppen zugleich. Als Merkhilfe reichen fünf: Beinbeuge, Hüftstreckung, Drücken, Ziehen und Rumpfspannung. Andere Kurse teilen anders ein, das ist genauso richtig.",
        claims: [
          {
            statement: "Alle großen Muskelgruppen kräftigen: Beine, Hüften, Rücken, Bauch, Brust, Schultern und Arme.",
            kind: "recommendation",
            refs: ["nhs-kraft", "bull-2020"],
          },
          {
            statement: "Übungen, die mehrere Gelenke zugleich bewegen, sparen Zeit: mindestens eine für die Beine, eine zum Drücken und eine zum Ziehen.",
            kind: "recommendation",
            refs: ["iversen-2021"],
          },
        ],
      },
      {
        text: "Die Beinbeuge kennst du vom Aufstehen: Stell die Füße hüftbreit auf, lehn dich leicht vor, steh langsam auf und setz dich langsam wieder hin. Für die Hüftstreckung hältst du dich an einer Stuhllehne fest und führst ein gestrecktes Bein nach hinten, ohne ins Hohlkreuz zu gehen. Das spürst du im Gesäß und hinten im Oberschenkel.",
        claims: [
          {
            statement: "Aufstehen vom Stuhl und das Bein nach hinten führen sind einfache Kraftübungen für zu Hause.",
            kind: "recommendation",
            refs: ["nhs-kraftuebungen"],
          },
        ],
      },
      {
        text: "Drücken übst du mit dem Liegestütz, am Anfang an der Wand. Ziehen übst du im Sitzen mit einem Übungsband, das um deine Füße liegt: Zieh die Ellbogen nach hinten, als würdest du rudern. Rumpfspannung heißt, dass du den Körper gerade hältst, zum Beispiel auf Unterarmen und Knien. Dass solche Übungen Kraft bringen, ist geprüft: Training mit Bändern und Training zu Hause machten stärker als kein Training.",
        claims: [
          {
            statement: "Training mit Übungsbändern und Training zu Hause steigerten die Kraft gegenüber keinem Training.",
            kind: "experiment",
            refs: ["acsm-2026"],
          },
          {
            statement: "In einem kleinen Versuch mit 18 jungen Männern brachten Liegestütze in acht Wochen ähnlich viel Kraft wie Bankdrücken mit gleicher Last.",
            kind: "experiment",
            refs: ["kikuchi-2017"],
          },
        ],
      },
      {
        text: "Ohne Gewichte machst du eine Übung schwerer, indem du ihre Form änderst. Beim Liegestütz wandern die Hände von der Wand auf die Küchenzeile, dann gehst du auf die Knie und zuletzt auf die Zehenspitzen. Je flacher dein Körper liegt, desto mehr Gewicht tragen die Arme. Beim Aufstehen hilft umgekehrt ein höherer Sitz. Es passt die Variante, von der du 6 bis 15 saubere Wiederholungen schaffst und nach der du eine kurze Pause brauchst.",
        claims: [
          {
            statement: "Übungen mit dem eigenen Körpergewicht werden durch eine andere Form schwerer, etwa vom Liegestütz an der Wand bis zum Boden.",
            kind: "recommendation",
            refs: ["iversen-2021"],
          },
          {
            statement: "Üb so, dass eine weitere Wiederholung ohne Hilfe schwerfallen würde.",
            kind: "recommendation",
            refs: ["nhs-kraft"],
          },
        ],
      },
      {
        text: "Nimm einen festen Stuhl ohne Rollen, der nicht wegrutscht, und beweg dich langsam. Zum Rumpf gehört auch der Beckenboden. Bei Schwangeren ohne Beschwerden senkte Beckenbodentraining das Risiko, gegen Ende der Schwangerschaft Urin zu verlieren, um 62 %. Wer schon Beschwerden hat oder gerade ein Kind bekommen hat, lässt sich die Übungen zeigen.",
        claims: [
          {
            statement: "Fester Stuhl ohne Rollen, langsame Bewegungen, die Wiederholungen nach und nach steigern.",
            kind: "recommendation",
            refs: ["nhs-kraftuebungen"],
          },
          {
            statement: "Beckenbodentraining in der Schwangerschaft senkte das Risiko für Harninkontinenz am Ende der Schwangerschaft bei Frauen ohne Beschwerden um 62 % (6 Studien, 624 Frauen).",
            kind: "experiment",
            refs: ["woodley-2020"],
          },
        ],
      },
    ],
    takeaway:
      "Beine beugen, Hüfte strecken, drücken, ziehen, Rumpf halten: Damit erreichst du alle großen Muskelgruppen. Wähl die Variante, von der du 6 bis 15 saubere Wiederholungen schaffst.",
    figureId: "movement-patterns",
    quiz: {
      question: "Renate schafft vom normalen Stuhl nur drei saubere Wiederholungen. Was ist der beste nächste Schritt?",
      answer: "Einen höheren Sitz nehmen und dort 6 bis 15 Wiederholungen üben.",
      wrong: [
        "Die Beine auslassen und erst einmal nur noch die Arme trainieren.",
        "Vom gleichen Stuhl weitermachen, bis gar keine Wiederholung mehr geht.",
      ],
      explanation:
        "Drei Wiederholungen zeigen, dass die Variante noch zu schwer ist. Mit einem höheren Sitz ist der Weg nach oben kürzer. Klappen dort 15, nimmt Renate wieder den normalen Stuhl.",
    },
    workshop: {
      kind: "classify",
      title: "Welche Bewegung ist das?",
      instruction: "Ordne jede Szene der Grundbewegung zu, die sie vor allem übt.",
      categories: ["Beinbeuge", "Hüftstreckung", "Drücken", "Ziehen", "Rumpfspannung"],
      entries: [
        {
          text: "Kim geht vor dem Spielzeugregal in die Hocke und kommt langsam wieder hoch.",
          target: 0,
          feedback: "Knie und Hüfte beugen und strecken sich zusammen. Das ist dieselbe Bewegung wie beim Aufstehen.",
        },
        {
          text: "Toni hält sich an der Stuhllehne fest und führt das gestreckte Bein nach hinten.",
          target: 1,
          feedback: "Nur die Hüfte arbeitet, das Knie bleibt gestreckt. Das kräftigt Gesäß und hintere Oberschenkel.",
        },
        {
          text: "Alex macht Liegestütze mit den Händen auf der Küchenzeile.",
          target: 2,
          feedback: "Die Arme schieben den Körper weg. Das fordert Brust, Schultern und Arme.",
        },
        {
          text: "Renate sitzt auf dem Stuhl und zieht das Übungsband mit den Ellbogen nach hinten.",
          target: 3,
          feedback: "Beim Rudern arbeiten der obere Rücken und die Arme.",
        },
        {
          text: "Sam stützt sich auf Unterarme und Knie und hält den Körper 20 Sekunden lang gerade.",
          target: 4,
          feedback: "Hier bewegt sich nichts. Bauch und Rücken halten den Körper in einer Linie.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renate hat einen festen Stuhl, eine freie Wand und ein Übungsband. Stell eine Einheit aus allen fünf Grundbewegungen zusammen und schreib dazu, wie jede Übung geht.",
        hints: [
          "Welche der fünf Bewegungen geht mit dem Stuhl, welche an der Wand?",
          "Wozu dient das Band?",
          "Was macht den Stuhl für die Übungen geeignet?",
        ],
        model:
          "Beinbeuge: Renate steht langsam vom Stuhl auf und setzt sich langsam wieder hin. Hüftstreckung: Renate hält sich an der Lehne fest und führt ein gestrecktes Bein nach hinten, dann das andere. Drücken: Liegestütze an der Wand. Ziehen: im Sitzen das Band um die Füße legen und die Ellbogen nach hinten ziehen. Rumpfspannung: auf Unterarmen und Knien den Körper gerade halten. Der Stuhl hat keine Rollen und steht so, dass er nicht wegrutscht. Weil Renate lange nicht aktiv war, bespricht Renate den Anfang vorher in der Praxis.",
        criteria: [
          "Alle fünf Grundbewegungen kommen vor.",
          "Jede Übung passt zu Stuhl, Wand, Band oder Boden.",
          "Du nennst mindestens einen Punkt zur Absicherung.",
        ],
      },
      2: {
        prompt:
          "Alex schafft an der Wand mühelos mehr als 20 Liegestütze, am Boden aber keinen einzigen. Alex sagt: „Dann ist Drücken eben nichts für mich.“ Schlag zwei Zwischenstufen vor und erkläre, warum sie schwerer werden.",
        hints: [
          "Was ändert sich, wenn die Hände tiefer stehen?",
          "Welche Stütze gibt es zwischen Wand und Boden?",
          "Woran merkt Alex, dass eine Stufe passt?",
        ],
        model:
          "Zwischen Wand und Boden liegen noch Stufen. Zuerst stützt sich Alex mit den Händen auf die feste Küchenzeile. Danach macht Alex den Liegestütz am Boden auf den Knien. Je flacher der Körper liegt, desto mehr Gewicht tragen die Arme, deshalb wird jede Stufe schwerer. Eine Stufe passt, wenn Alex 6 bis 15 saubere Wiederholungen schafft und dann eine Pause braucht. Mehr als 20 an der Wand zeigen nur, dass die Wand zu leicht geworden ist.",
        criteria: [
          "Du nennst zwei Stufen zwischen Wand und Boden in sinnvoller Reihenfolge.",
          "Du erklärst, dass die Arme bei flacherem Körper mehr Gewicht tragen.",
          "Du nennst 6 bis 15 Wiederholungen als Zeichen für die passende Stufe.",
        ],
      },
    },
  },
  {
    id: "kraft-steigern",
    lb: 3,
    title: "Schritt für Schritt schwerer",
    subtitle: "Erst Wiederholungen, dann Schwierigkeit, und nach Pausen leichter zurück",
    intro:
      "Sam hat vier Wochen gut trainiert, dann kam ein Umzug dazwischen. Jetzt fragt sich Sam, ob alles umsonst war. War es nicht. Hier planst du, wie Kraft wächst, wann eine Übung schwerer wird und wie du nach einer Pause zurückkommst.",
    safetyFirst: true,
    safetyNotes: [...EXERTION_NOTES, GUIDANCE_NOTE],
    paragraphs: [
      {
        text: "Muskeln stellen sich auf das ein, was du von ihnen verlangst. Damit es weitergeht, steigerst du die Anforderung nach und nach. Plane dafür zwei Einheiten pro Woche. Auch Fachleute für Sportmedizin empfehlen mindestens zwei Einheiten, wenn die Kraft wachsen soll.",
        claims: [
          {
            statement: "Für mehr Kraft: mindestens zwei Einheiten pro Woche mit zwei bis drei Sätzen je Übung, nach und nach steigern.",
            kind: "recommendation",
            refs: ["acsm-2026"],
          },
        ],
      },
      {
        text: "Steigere zuerst die Wiederholungen. Bleib bei deiner Variante, bis du in jedem Satz 15 saubere Wiederholungen schaffst. Dann wechselst du zur nächstschwereren Variante und fängst dort mit weniger wieder an, zum Beispiel mit acht. In einem Versuch wurden 43 Geübte in zwei Gruppen gelost: Die eine steigerte acht Wochen lang die Wiederholungen, die andere das Gewicht. Beide Wege brachten ähnlich viel.",
        claims: [
          {
            statement: "Mehr Wiederholungen oder mehr Gewicht: Nach acht Wochen waren die Unterschiede gering (43 Geübte).",
            kind: "experiment",
            refs: ["plotkin-2022"],
          },
          {
            statement: "Übungen mit 6 bis 15 Wiederholungen, bei Körpergewichtsübungen erst mehr Wiederholungen und dann eine schwerere Form.",
            kind: "recommendation",
            refs: ["iversen-2021"],
          },
        ],
      },
      {
        text: "Hör auf, solange noch ein oder zwei saubere Wiederholungen möglich wären. Bis zum Muskelversagen musst du nicht gehen, denn das brachte in Studien keinen klaren Vorteil. Tut etwas weh, brichst du die Übung ab. Schmerz ist kein Zeichen für gutes Training.",
        claims: [
          {
            statement: "Training bis zum Muskelversagen brachte im Schnitt nicht mehr Kraft und nicht mehr Muskeln (15 Studien).",
            kind: "experiment",
            refs: ["grgic-2022"],
          },
        ],
      },
      {
        text: "Urlaub, Umzug, krankes Kind: Pausen gehören dazu. In einem Versuch mit 39 Geübten setzte eine Gruppe mitten in neun Wochen eine Woche lang aus. Ihre Kraft wuchs etwas weniger, ihre Muskeln wuchsen genauso. In einem anderen Versuch holten Untrainierte sogar zehn Wochen Pause schnell wieder auf. Du fängst also nicht bei null an. In diesem Kurs steigst du eine Stufe leichter wieder ein. Das ist eine vorsichtige Faustregel und kein Studienergebnis.",
        claims: [
          {
            statement: "Eine Woche Pause kostete etwas Kraftzuwachs, aber keine Muskeln (39 Geübte).",
            kind: "experiment",
            refs: ["coleman-2024"],
          },
          {
            statement: "Gruppen mit und ohne lange Pause waren nach gleich vielen Trainingswochen ähnlich stark. Auch nach einer Woche Pause blieb der Rückstand klein.",
            kind: "experiment",
            refs: ["halonen-2024", "coleman-2024"],
          },
        ],
      },
      {
        text: "Nach einer Krankheit gilt das erst, wenn du wieder ohne Beschwerden bist. Gib dann noch zwei bis drei Tage dazu, nach einer echten Grippe mindestens 14 Tage Pause insgesamt. Hattest du Fieber, frag in der Praxis, wann du anfangen kannst. Solange Fieber oder Beschwerden da sind, ruht der Plan. Luftnot, Brustschmerz oder Herzstolpern lässt du ärztlich abklären, bevor du wieder trainierst. Bei Brustschmerz oder Atemnot in Ruhe gilt die 112.",
        claims: [
          {
            statement: "Nach einem Infekt erst beschwerdefrei werden, dann zwei bis drei Tage warten und sanft beginnen. Nach einer Grippe mindestens 14 Tage Pause.",
            kind: "recommendation",
            refs: ["hs-infekt", "hs-ausdauer"],
          },
          {
            statement: "Luftnot, Brustschmerz oder Herzstolpern nach einem Infekt können auf eine Herzmuskelentzündung hinweisen.",
            kind: "recommendation",
            refs: ["hs-myokarditis"],
          },
        ],
      },
    ],
    takeaway:
      "Erst mehr Wiederholungen, dann eine schwerere Variante, und immer aufhören, bevor nichts mehr geht. Nach einer Pause steigst du eine Stufe leichter wieder ein, nach einer Krankheit erst ohne Beschwerden.",
    figureId: "set-end",
    lab: "strength-planner",
    quiz: {
      question: "Kim schafft in jedem Satz 15 Liegestütze an der Wand und könnte noch mehr. Was kommt als Nächstes?",
      answer: "Zur Küchenzeile wechseln und dort mit weniger Wiederholungen beginnen.",
      wrong: [
        "An der Wand bleiben und jeden Satz machen, bis die Arme versagen.",
        "Zur Küchenzeile wechseln und dort sofort wieder 15 Stück verlangen.",
      ],
      explanation:
        "Bei 15 Wiederholungen ist die Variante zu leicht geworden. Die nächste Stufe ist schwerer, deshalb sinkt die Zahl der Wiederholungen erst einmal wieder.",
    },
    workshop: {
      kind: "timeline",
      title: "Kims acht Wochen",
      instruction: "Bring Kims Training in eine sinnvolle Reihenfolge.",
      entries: [
        {
          text: "Kim sucht an der Wand den Abstand, bei dem acht saubere Liegestütze gelingen.",
          target: 0,
          feedback: "Am Anfang steht eine Variante, die zu Kims Kraft passt.",
        },
        {
          text: "Kim steigert an der Wand Woche für Woche bis auf 15 Wiederholungen.",
          target: 1,
          feedback: "Zuerst wachsen die Wiederholungen, die Variante bleibt gleich.",
        },
        {
          text: "Kim wechselt zur Küchenzeile und beginnt dort wieder mit acht Wiederholungen.",
          target: 2,
          feedback: "Erst nach 15 Wiederholungen kommt die schwerere Variante, mit weniger Wiederholungen.",
        },
        {
          text: "Kim liegt eine Woche mit einer Erkältung im Bett und trainiert nicht.",
          target: 3,
          feedback: "Mit Beschwerden ruht der Plan.",
        },
        {
          text: "Kim ist seit drei Tagen ohne Beschwerden und übt noch einmal an der Wand.",
          target: 4,
          feedback: "Eine Stufe leichter ist ein vorsichtiger Wiedereinstieg. Bei null fängt Kim nicht an.",
        },
        {
          text: "Kim macht an der Küchenzeile da weiter, wo die Pause begann.",
          target: 5,
          feedback: "Fühlt sich die leichtere Stufe gut an, geht es zurück auf den alten Stand.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam steht zweimal pro Woche in zwei Sätzen vom Stuhl auf und schafft neun saubere Wiederholungen. Schreib Sams Plan für die nächsten vier Wochen und sag, was danach kommt.",
        hints: [
          "Was steigerst du zuerst, die Wiederholungen oder die Schwierigkeit?",
          "Bei welcher Zahl wird die Übung schwerer?",
          "Wann ist ein Satz zu Ende?",
        ],
        model:
          "Sam bleibt bei zwei Einheiten mit je zwei Sätzen und beim gleichen Stuhl. In der ersten Woche macht Sam neun Wiederholungen, dann elf, dann 13 und in der vierten Woche 15. Jeder Satz endet, solange noch ein oder zwei saubere Wiederholungen möglich wären. Klappt ein Schritt nicht, bleibt Sam eine Woche länger auf dem Stand. Sind in jedem Satz 15 geschafft, nimmt Sam einen niedrigeren Sitz und beginnt dort wieder mit acht.",
        criteria: [
          "Dein Plan steigert zuerst die Wiederholungen bis 15.",
          "Danach wird die Übung schwerer und die Wiederholungen sinken wieder.",
          "Du hörst vor dem Muskelversagen auf und lässt Zeit, wenn ein Schritt nicht klappt.",
        ],
      },
      2: {
        prompt:
          "Renate war eine Woche mit Fieber im Bett. Heute ist das Fieber weg, aber auf der Treppe bekommt Renate schlecht Luft. Renate schreibt: „Ich fange heute wieder an, nur eine Stufe leichter.“ Was antwortest du?",
        hints: [
          "Ab wann gilt die Regel mit der leichteren Stufe nach einer Krankheit?",
          "Was kann Luftnot nach einem Infekt bedeuten?",
          "Wann rufst du die 112?",
        ],
        model:
          "Bitte fang heute noch nicht an, auch nicht leichter. Luftnot nach einem Infekt kann vom Herzmuskel kommen. Lass das noch heute ärztlich abklären. Kommt die Luftnot auch in Ruhe oder tut dir die Brust weh, ruf sofort die 112. Wenn die Praxis dir das Training erlaubt und du ein paar Tage ohne Beschwerden bist, steigst du eine Stufe leichter wieder ein. Bei null beginnst du dann nicht, deine Kraft ist zum größten Teil noch da.",
        criteria: [
          "Du rätst vom Training heute ab, auch von einem leichteren.",
          "Du rätst zur ärztlichen Abklärung und nennst, wann die 112 gilt.",
          "Du sagst, dass Renate später eine Stufe leichter und nicht bei null beginnt.",
        ],
      },
    },
  },
  {
    id: "gleichgewicht-knochen",
    lb: 3,
    title: "Sicher stehen, stark altern",
    subtitle: "Gleichgewicht gegen Stürze und ein ehrlicher Blick auf die Knochen",
    intro:
      "Renate ist im Winter auf der Treppe gestolpert. Passiert ist nichts, aber der Schreck sitzt. Gegen Stürze gibt es eine der am besten geprüften Übungsformen in diesem Kurs. Sie braucht nur eine Küchenzeile und ein paar Minuten.",
    safetyFirst: true,
    safetyNotes: [
      {
        title: "Üb nur mit Halt in Reichweite",
        body: "Stell dich an eine Küchenzeile, eine Wand oder einen festen Stuhl, sodass du sofort zugreifen kannst. Bist du in letzter Zeit gestürzt, wird dir oft schwindlig oder fühlst du dich beim Stehen unsicher, sprich vorher in der Praxis darüber und üb nicht allein.",
        refs: ["nhs-gleichgewicht", "hs-ausdauer"],
      },
      STOP_NOTE,
      GUIDANCE_NOTE,
    ],
    paragraphs: [
      {
        text: "Übungen für Gleichgewicht und Alltagsbewegungen senkten die Zahl der Stürze älterer Menschen um 24 %. Das zeigen 39 Studien, und die Beweissicherheit ist hoch. Die Teilnehmenden waren im Mittel 76 Jahre alt. Kam Krafttraining dazu, waren es wahrscheinlich noch weniger Stürze. Ob Krafttraining allein, Tanzen oder Gehen vor Stürzen bewahrt, blieb unklar.",
        claims: [
          {
            statement: "Gleichgewichts- und Funktionsübungen senkten die Sturzrate um 24 % (39 Studien, 7 920 Personen).",
            kind: "experiment",
            refs: ["sherrington-2019"],
          },
          {
            statement: "Mehrere Übungsarten zusammen, meist Gleichgewicht und Kraft, senkten sie wahrscheinlich um 34 % (11 Studien).",
            kind: "experiment",
            refs: ["sherrington-2019"],
          },
        ],
      },
      {
        text: "Deshalb empfiehlt die WHO ab 65 an mindestens drei Tagen pro Woche Übungen, die Gleichgewicht und Kraft verbinden. Anfangen kannst du auch früher. Je mehr du schon kannst, wenn du älter wirst, desto besser.",
        claims: [
          {
            statement: "Ab 65 an mindestens drei Tagen pro Woche vielseitiges Training mit Gleichgewicht und Kraft.",
            kind: "recommendation",
            refs: ["bull-2020", "who-europa"],
          },
        ],
      },
      {
        text: "Gleichgewicht steigerst du über den Stand: Je schmaler er wird, desto schwerer ist es. Du beginnst mit den Füßen nebeneinander. Dann stellst du einen Fuß halb vor den anderen, danach die Ferse direkt vor die Zehen und zuletzt stehst du auf einem Bein. Halte den Einbeinstand 5 bis 10 Sekunden, dreimal auf jeder Seite. Die Fingerspitzen bleiben am Halt, bis die Stufe ruhig gelingt.",
        claims: [
          {
            statement: "In der Nähe einer Wand oder eines festen Stuhls üben, zum Beispiel Gehen Ferse an Zehe und Einbeinstand für 5 bis 10 Sekunden.",
            kind: "recommendation",
            refs: ["nhs-gleichgewicht"],
          },
        ],
      },
      {
        text: "Und die Knochen? Bei Frauen nach den Wechseljahren war die Knochendichte mit Training etwas höher als ohne: an der Wirbelsäule um knapp 1 %, am Oberschenkelhals mit Krafttraining um rund 1 %. Nur Programme, die mehrere Trainingsarten mischten, kamen an der Wirbelsäule auf rund 3 %. Der Effekt ist klein. Ob dadurch weniger Knochen brechen, ließ sich in diesen Studien nicht sicher zeigen.",
        claims: [
          {
            statement: "Knochendichte der Wirbelsäule bei Frauen nach den Wechseljahren: 0,85 % höher mit Training (24 Studien, 1 441 Frauen), 3,2 % bei gemischten Programmen (4 Studien, 258 Frauen). Bei Brüchen blieb das Ergebnis unsicher.",
            kind: "experiment",
            refs: ["howe-2011"],
          },
        ],
      },
      {
        text: "Trotzdem lohnt sich das Üben für die Knochen, denn die meisten Brüche im Alter passieren bei einem Sturz. Wer seltener fällt, bricht sich seltener etwas. Dazu passt, dass in zehn Studien mit älteren Menschen die Trainierenden etwas seltener sturzbedingte Brüche hatten, auch wenn die Beweissicherheit hier niedrig ist. Krafttraining und Gleichgewicht ersetzen keine Behandlung, wenn schon eine Osteoporose festgestellt ist.",
        claims: [
          {
            statement: "Brüche im Alter entstehen meist durch Stürze. Bewegung stärkt Muskeln und Gleichgewicht.",
            kind: "recommendation",
            refs: ["iqwig-osteoporose"],
          },
          {
            statement: "Mit Training hatten etwas weniger Menschen einen sturzbedingten Bruch (10 Studien, niedrige Beweissicherheit).",
            kind: "experiment",
            refs: ["sherrington-2019"],
          },
        ],
      },
    ],
    takeaway:
      "Üb Gleichgewicht und Kraft zusammen, ab 65 an mindestens drei Tagen pro Woche und immer mit Halt in Reichweite. Das senkt die Zahl der Stürze deutlich. Der Effekt auf die Knochendichte ist klein.",
    figureId: "balance-ladder",
    quiz: {
      question: "Renate, 67, möchte Stürzen vorbeugen. Welches Programm ist dafür am besten geprüft?",
      answer: "Gleichgewicht und Beinkraft üben, an mindestens drei Tagen pro Woche.",
      wrong: [
        "Den ganzen Körper im Sitzen dehnen, an mindestens drei Tagen pro Woche.",
        "Nur Arme und Brust mit Gewichten trainieren, an jedem zweiten Tag.",
      ],
      explanation:
        "Übungen für Gleichgewicht und Alltagsbewegungen senkten die Sturzrate um etwa ein Viertel. Für Krafttraining allein ist das unklar, und zu Dehnen allein fand die Übersicht keine Studie.",
    },
    workshop: {
      kind: "timeline",
      title: "Die Leiter an der Küchenzeile",
      instruction: "Ordne die Übungen von der leichtesten zur schwersten.",
      entries: [
        {
          text: "Beide Füße stehen hüftbreit, beide Hände liegen auf der Küchenzeile.",
          target: 0,
          feedback: "Breiter Stand und zwei Hände: So beginnt die Leiter.",
        },
        {
          text: "Die Füße stehen eng nebeneinander, eine Hand liegt auf der Küchenzeile.",
          target: 1,
          feedback: "Die Standfläche wird schmaler, eine Hand reicht.",
        },
        {
          text: "Ein Fuß steht halb vor dem anderen, die Fingerspitzen berühren die Küchenzeile.",
          target: 2,
          feedback: "Versetzt zu stehen fordert mehr als der enge Stand.",
        },
        {
          text: "Die Ferse steht direkt vor den Zehen des anderen Fußes, die Fingerspitzen sind am Halt.",
          target: 3,
          feedback: "Die Füße bilden eine Linie. Zur Seite bleibt kaum noch Standfläche.",
        },
        {
          text: "Ein Bein hebt sich, die Fingerspitzen berühren den Halt.",
          target: 4,
          feedback: "Auf einem Bein ist die Standfläche am kleinsten.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renate steht mit einem Fuß halb vor dem anderen schon ruhig. Mit der Ferse direkt vor den Zehen wackelt Renate. Plane die nächste Woche: Ort, Stufe, Halt und Tage.",
        hints: [
          "Welche Stufe ist gerade schwer genug?",
          "Woran hält sich Renate fest?",
          "Wie viele Tage empfiehlt die WHO ab 65?",
        ],
        model:
          "Renate übt am Montag, Mittwoch und Freitag an der Küchenzeile. Zum Anfang steht Renate noch einmal mit einem Fuß halb vor dem anderen. Dann kommt die Ferse direkt vor die Zehen, die Fingerspitzen bleiben auf der Küchenzeile. Renate hält 5 bis 10 Sekunden, dreimal mit jedem Fuß vorn. Danach steht Renate zehnmal vom Stuhl auf, damit auch die Beine Kraft bekommen. Der Einbeinstand kommt erst dran, wenn das ruhig gelingt.",
        criteria: [
          "Renate übt die Stufe, die gerade schwerfällt, mit Halt in Reichweite.",
          "Du planst mindestens drei Tage.",
          "Zum Gleichgewicht kommt eine Kraftübung für die Beine.",
        ],
      },
      2: {
        prompt:
          "Renates Nachbarin sagt: „Seit ich Gewichte hebe, sind meine Knochen so fest, dass ich mir nichts mehr brechen kann.“ Was stimmt daran, was nicht, und was rätst du?",
        hints: [
          "Wie groß war der Effekt auf die Knochendichte?",
          "Was weiß man über Brüche?",
          "Wodurch entstehen die meisten Brüche im Alter?",
        ],
        model:
          "Das Training ist eine gute Idee, und die Knochendichte kann davon etwas steigen. Der Effekt ist aber klein, meist rund 1 %. Ob dadurch weniger Knochen brechen, ist nicht sicher belegt. Die meisten Brüche passieren im Alter bei Stürzen. Deshalb würde ich Gleichgewichtsübungen dazunehmen, an mindestens drei Tagen pro Woche und mit Halt in Reichweite. Gegen Stürze hilft das nachweislich. Hast du schon eine Osteoporose, sprich mit der Praxis über das Training und über eine Behandlung.",
        criteria: [
          "Du nennst den Effekt auf die Knochendichte klein.",
          "Du sagst, dass weniger Brüche nicht sicher belegt sind.",
          "Du rätst zu Gleichgewichtsübungen gegen Stürze.",
        ],
      },
    },
  },
];
