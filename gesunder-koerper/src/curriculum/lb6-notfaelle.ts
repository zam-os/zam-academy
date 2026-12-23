import type { Lesson, SafetyNote } from "../model/types";
import { EXERTION_NOTES, STOP_NOTE } from "./lb2-bewegung";

const NOW_NOTE: SafetyNote = {
  title: "Passiert es gerade? Hör auf zu lesen und ruf die 112",
  body: "Stell das Telefon laut und bleib bei der Person. Die Leitstelle sagt dir, was du tun sollst. Du musst nicht sicher sein, dass es ein Notfall ist. Ein Verdacht genügt.",
  refs: ["drk-reanimation", "gbund-herzinfarkt", "gbund-schlaganfall"],
};

const PRESSURE_NOTE: SafetyNote = {
  title: "Hoher Blutdruck und Luftnot, Enge in der Brust, Lähmung, Krampfanfall oder Verwirrtheit: sofort 112",
  body: "Das gilt auch bei Seh- oder Sprechstörungen. Dahinter kann ein Herzinfarkt oder Schlaganfall stecken. Misst du ohne solche Beschwerden oben mehr als 180 und unten mehr als 110 mmHg, ruh dich aus und miss nach 30 Minuten noch einmal. Bleiben die Werte so hoch, ruf noch heute in der Praxis oder unter 116 117 an. Ist nur einer der beiden Werte so hoch, miss ebenfalls noch einmal und frag in der Praxis nach. In der Schwangerschaft holst du bei so hohen Werten sofort ärztliche Hilfe.",
  refs: ["iqwig-blutdruck-messen", "gbund-herzinfarkt", "gbund-schlaganfall"],
};

const MEDICINE_NOTE: SafetyNote = {
  title: "Verordnete Medikamente setzt du nie allein ab",
  body: "Das gilt auch, wenn deine Werte gut sind oder dich Nebenwirkungen stören. Sprich vorher mit der Praxis. Oft hilft eine andere Dosis oder ein anderes Mittel. Hast du schon etwas weggelassen, sag es dort offen.",
  refs: ["iqwig-blutdruck-mittel"],
};

const SYMPTOM_NOTE: SafetyNote = {
  title: "Beschwerden sind kein Fall für die Früherkennung",
  body: "Früherkennung ist für Menschen ohne Beschwerden gedacht. Blut im Stuhl, ungewöhnliche Blutungen aus der Scheide oder einen tastbaren Knoten lässt du bald ärztlich untersuchen, auch wenn die letzte Früherkennung unauffällig war. Bei Schmerz oder Druck in der Brust, der in Ruhe auftritt oder länger als fünf Minuten anhält, rufst du die 112.",
  refs: ["gba-darm-frauen", "gba-zervix-20", "gba-mammographie", "gbund-herzinfarkt"],
};

/** Lernbereich 6 · Notfälle & Vorsorge (concept, section 5.3). */
export const LB6_LESSONS: readonly Lesson[] = [
  {
    id: "herzinfarkt-schlaganfall",
    lb: 6,
    title: "Die ersten Minuten",
    subtitle: "Herzinfarkt, Schlaganfall und Herzstillstand erkennen und sofort handeln",
    intro:
      "Renates Nachbarin ist blass, ihr ist übel, und sie bekommt schlecht Luft. „Ich lege mich hin, morgen ist es besser“, sagt sie. Genau diese Entscheidung kann das Leben kosten. In dieser Lektion geht es darum, was du in den ersten Minuten tust und warum es auf die Zeit ankommt.",
    safetyFirst: true,
    safetyNotes: [NOW_NOTE, ...EXERTION_NOTES.slice(0, 3)],
    paragraphs: [
      {
        text: "Bei einem Herzinfarkt ist ein Herzkranzgefäß verschlossen. Es muss so schnell wie möglich wieder geöffnet werden. Typisch ist ein Schmerz oder Druck in der Brust, der länger als fünf Minuten dauert und in Ruhe nicht nachlässt. Luftnot, Übelkeit und Erbrechen können dazukommen. Bei Frauen sind das manchmal die einzigen Zeichen, deshalb werden ihre Herzinfarkte häufiger übersehen. Warte auch nachts nicht bis zum Morgen.",
        claims: [
          {
            statement: "Bei Verdacht auf Herzinfarkt sofort die 112 und nicht den Bereitschaftsdienst rufen. Nachts nicht bis zum Morgen warten.",
            kind: "recommendation",
            refs: ["gbund-herzinfarkt"],
          },
        ],
      },
      {
        text: "Einen Verdacht auf Schlaganfall prüfst du mit dem FAST-Test. Face: Bitte die Person zu lächeln. Hängt ein Mundwinkel? Arms: Lass sie beide Arme nach vorn strecken, die Handflächen nach oben. Sinkt oder dreht sich ein Arm? Speech: Lass sie einen einfachen Satz nachsprechen. Klingt er verwaschen? Time: Schon ein auffälliges Zeichen reicht, dann rufst du sofort die 112. Merk dir, wann es angefangen hat. Der Test findet nicht jeden Schlaganfall. Auch plötzliche Sehstörungen, Taubheit, Schwindel mit unsicherem Gang und sehr starke Kopfschmerzen zählen.",
        claims: [
          {
            statement: "FAST-Test: lächeln, Arme strecken, Satz nachsprechen und bei einem auffälligen Zeichen unverzüglich die 112 wählen.",
            kind: "recommendation",
            refs: ["fast-test"],
          },
        ],
      },
      {
        text: "Warum ist die Uhrzeit wichtig? Ein Medikament kann das Gerinnsel im Gehirn auflösen, und je früher es kommt, desto mehr hilft es. Begann die Behandlung innerhalb von drei Stunden, waren später 33 von 100 Menschen ohne wesentliche Behinderung, ohne das Mittel 23. Nach drei bis viereinhalb Stunden waren es noch 35 gegen 30. Später ließ sich in diesen Versuchen kein sicherer Vorteil mehr zeigen. Das Mittel hat auch ein Risiko: Etwa 7 von 100 bekamen eine Blutung im Gehirn, ohne das Mittel 1 von 100. Ob es passt, entscheidet die Klinik.",
        claims: [
          {
            statement: "Ohne wesentliche Behinderung nach drei bis sechs Monaten: 32,9 gegen 23,1 % bei Behandlung bis drei Stunden, 35,3 gegen 30,1 % bis viereinhalb Stunden (9 Versuche, 6 756 Personen).",
            kind: "experiment",
            refs: ["emberson-2014"],
          },
        ],
      },
      {
        text: "Zu spät für den Anruf ist es trotzdem nie. Ruf auch dann sofort die 112, wenn es schon Stunden her ist oder jemand mit den Zeichen aufwacht. In der Klinik zeigen Bilder vom Gehirn, ob eine Behandlung noch möglich ist. In Studien half sie ausgewählten Menschen auch dann: das Medikament bei unbekanntem Beginn und ein Katheter, der das Gerinnsel herausholt, sogar 6 bis 24 Stunden später.",
        claims: [
          {
            statement: "Schlaganfall mit unbekanntem Beginn, nach MRT ausgewählt: 53,3 % mit dem Medikament und 41,8 % ohne hatten nach 90 Tagen keine wesentliche Behinderung (503 Personen). Eine Hirnblutung mit Beschwerden hatten 2,0 und 0,4 %.",
            kind: "experiment",
            refs: ["thomalla-2018", "gbund-schlaganfall"],
          },
          {
            statement: "Gerinnsel 6 bis 24 Stunden nach dem letzten gesunden Moment mit dem Katheter entfernt, nach Bildern ausgewählt: 49 % gegen 13 % waren nach 90 Tagen im Alltag selbstständig (206 Personen).",
            kind: "experiment",
            refs: ["nogueira-2018", "gbund-schlaganfall"],
          },
        ],
      },
      {
        text: "Bricht jemand zusammen und reagiert nicht, gilt seit den Leitlinien von 2025: prüfen, rufen, drücken. Vielleicht hast du in einem Kurs noch gelernt, erst die Atmung zu prüfen und dann anzurufen. Heute kommt der Notruf vorher. Die Atmung zu beurteilen ist schwer, und die Leitstelle hilft dir dabei am Telefon. So geht weniger Zeit verloren. Nach Auskunft des Deutschen Roten Kreuzes vom April 2026 sind noch nicht alle Lehrunterlagen umgestellt. Triffst du auf die alte Reihenfolge, weißt du jetzt, warum.",
        claims: [
          {
            statement: "Reagiert jemand nicht, sofort den Rettungsdienst rufen, das Telefon laut stellen und dann die Atmung beurteilen. Unklare oder schnappende Atmung gilt als keine Atmung.",
            kind: "recommendation",
            refs: ["drk-reanimation", "grc-2025"],
          },
        ],
      },
      {
        text: "Beim Drücken musst du den Oberkörper nicht freimachen, wenn du das Brustbein durch die Kleidung findest. Liegt die Person im Bett, bleibt sie dort, und du drückst tiefer, um die Matratze auszugleichen. Mindestens zwei Menschen bleiben bei ihr und wechseln sich alle ein bis zwei Minuten ab. Wer als dritte oder vierte Person da ist, kann einen Defibrillator holen. Die Bewegung selbst lernst du in einem Kurs, eine App kann sie dir nicht beibringen.",
        claims: [
          {
            statement: "Mindestens zu zweit bleiben, alle ein bis zwei Minuten wechseln, die Person nicht vom Bett auf den Boden legen und den AED anschließen, sobald er da ist.",
            kind: "recommendation",
            refs: ["drk-reanimation"],
          },
        ],
      },
    ],
    takeaway:
      "Beim Verdacht auf Herzinfarkt oder Schlaganfall rufst du sofort die 112 und merkst dir, wann es angefangen hat. Reagiert jemand nicht, gilt: prüfen, rufen, drücken. Die Leitstelle bleibt am Telefon und hilft dir.",
    figureId: "first-minutes",
    quiz: {
      question: "Warum rufst du bei einer Person, die nicht reagiert, erst die 112 und prüfst danach die Atmung?",
      answer: "Weil die Leitstelle dir hilft, die Atmung richtig zu beurteilen.",
      wrong: [
        "Weil die Atmung bei Bewusstlosen gar keine Rolle mehr spielt.",
        "Weil du vorher nicht drücken darfst, ohne dich strafbar zu machen.",
      ],
      explanation:
        "Schnappatmung wird leicht mit normaler Atmung verwechselt. Am Telefon bekommst du Hilfe, und der Rettungsdienst ist schon unterwegs. Die Atmung bleibt wichtig: Ist sie nicht normal, fängst du an zu drücken.",
    },
    workshop: {
      kind: "timeline",
      title: "Prüfen, rufen, drücken",
      instruction: "Im Treppenhaus liegt ein Mann. Bring die Schritte in die richtige Reihenfolge.",
      entries: [
        {
          text: "Schauen, ob es für dich sicher ist, dann laut ansprechen und an der Schulter rütteln",
          target: 0,
          feedback: "Prüfen heißt zuerst: Ist es sicher, und reagiert er?",
        },
        {
          text: "Er reagiert nicht: 112 rufen und das Telefon auf laut stellen",
          target: 1,
          feedback: "Der Notruf kommt vor der Atemkontrolle.",
        },
        {
          text: "Die Atmung beurteilen, die Leitstelle hilft dabei",
          target: 2,
          feedback: "Unklare oder schnappende Atmung behandelst du wie keine Atmung.",
        },
        {
          text: "Keine normale Atmung: sofort mit der Herzdruckmassage beginnen",
          target: 3,
          feedback: "Das Drücken ist für das Überleben mit Abstand am wichtigsten.",
        },
        {
          text: "Den geholten Defibrillator anschließen und seinen Ansagen folgen",
          target: 4,
          feedback: "Bis er bereit ist, wird weiter gedrückt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renates Nachbarin, 62, ist seit 20 Minuten blass, ihr ist übel, sie bekommt schlecht Luft und hat Druck im Oberbauch. Schmerzen in der Brust hat sie nicht. Sie möchte bis morgen warten. Was sagst und tust du?",
        hints: [
          "Welche Krankheit musst du auch ohne Brustschmerz bedenken?",
          "Welche Nummer rufst du an, und welche nicht?",
          "Was machst du, bis Hilfe kommt?",
        ],
        model:
          "Ich sage ihr, dass das ein Herzinfarkt sein kann, auch ohne Schmerzen in der Brust. Luftnot und Übelkeit sind bei Frauen manchmal die einzigen Zeichen. Ich rufe sofort die 112 und nicht den Bereitschaftsdienst. Ich nenne ihr Alter, die Beschwerden und dass es vor 20 Minuten angefangen hat. Ins Auto steigen wir nicht. Ich bleibe bei ihr, sie ruht sich aus, und ich folge den Anweisungen der Leitstelle. Reagiert sie nicht mehr und atmet nicht normal, beginne ich zu drücken.",
        criteria: [
          "Du denkst auch ohne Brustschmerz an einen Herzinfarkt.",
          "Du rufst sofort die 112 und wartest nicht bis morgen.",
          "Du bleibst bei ihr und weißt, was du bei einem Herzstillstand tust.",
        ],
      },
      2: {
        prompt:
          "Beim Abendessen redet ein Gast um 19:40 Uhr plötzlich undeutlich, und ein Arm sinkt ab. Um 19:50 Uhr ist alles wieder normal. „War wohl nur der Kreislauf“, sagt er. Beschreib, was du prüfst, was du der Leitstelle sagst und warum du nicht abwartest.",
        hints: [
          "Welche Teile des FAST-Tests sind auffällig?",
          "Welche Uhrzeit ist wichtig?",
          "Was kann es bedeuten, wenn die Zeichen wieder verschwinden?",
        ],
        model:
          "Ich lasse ihn lächeln, beide Arme nach vorn strecken und einen Satz nachsprechen. Sprache und Arm waren auffällig, also ist es ein Verdacht auf Schlaganfall. Ich rufe sofort die 112 und sage: Seit 19:40 Uhr sprach er undeutlich, und ein Arm sank ab. Um 19:50 Uhr war es wieder weg. Verschwundene Zeichen sind kein Grund zu warten. Es kann eine kurze Durchblutungsstörung gewesen sein, und die geht oft einem Schlaganfall voraus. In der Klinik wird die Ursache gesucht, und eine Behandlung hilft umso mehr, je früher sie beginnt.",
        criteria: [
          "Du nennst die Teile des FAST-Tests, die auffällig waren.",
          "Du sagst der Leitstelle, wann es angefangen hat.",
          "Du erklärst, warum die 112 auch nach dem Verschwinden der Zeichen gilt.",
        ],
      },
    },
  },
  {
    id: "blutdruck-rauchstopp",
    lb: 6,
    title: "Die großen Hebel fürs Herz",
    subtitle: "Blutdruck richtig messen und einordnen, Hilfe beim Rauchstopp nutzen",
    intro:
      "Sam raucht seit 15 Jahren, und in der Apotheke zeigte das Messgerät einen erhöhten Blutdruck. Beides tut nicht weh, und beides belastet Herz und Gefäße. Bei beidem kannst du viel erreichen, und du musst es nicht allein schaffen.",
    safetyFirst: true,
    safetyNotes: [PRESSURE_NOTE, MEDICINE_NOTE, STOP_NOTE],
    paragraphs: [
      {
        text: "Hohen Blutdruck spürst du meistens nicht. In Deutschland haben ihn etwa die Hälfte der Männer und vier von zehn Frauen, mit dem Alter immer mehr. Rund 15 % der Betroffenen wissen nichts davon. Nur eine Messung schafft Klarheit.",
        claims: [
          {
            statement: "Etwa 50 % der Männer und 40 % der Frauen in Deutschland haben erhöhten Blutdruck, rund 15 % der Betroffenen wissen es nicht.",
            kind: "association",
            refs: ["iqwig-blutdruck"],
          },
        ],
      },
      {
        text: "Der Grenzwert hängt davon ab, wo und wie lange du misst. In der Praxis gilt der Blutdruck ab 140 zu 90 mmHg als erhöht. Zu Hause zählt der Mittelwert einer Woche, und die Grenze liegt schon bei 135 zu 85. Setz dich dafür erst fünf Minuten ruhig hin, und sprich beim Messen nicht. Miss sieben Tage lang morgens und abends am Oberarm, jeweils zweimal mit ein bis zwei Minuten Abstand. Nimm den Arm mit dem höheren Wert. Ein einzelner Wert nach dem Treppensteigen sagt wenig. Es reicht, wenn einer der beiden Mittelwerte die Grenze erreicht.",
        claims: [
          {
            statement: "Erhöht ab 140/90 mmHg in der Praxis und ab 135/85 mmHg im Mittel aller Messungen einer Woche zu Hause.",
            kind: "recommendation",
            refs: ["nvl-hypertonie-3"],
          },
          {
            statement: "Vor dem Messen fünf Minuten zur Ruhe kommen, dabei ruhig sitzen und nicht sprechen, zweimal mit ein bis zwei Minuten Abstand messen.",
            kind: "recommendation",
            refs: ["iqwig-blutdruck-messen"],
          },
        ],
      },
      {
        text: "Niedrigere Werte lohnen sich. In großen Behandlungsstudien gab es für jeweils 10 mmHg weniger beim oberen Wert ein Fünftel weniger schwere Herz-Kreislauf-Ereignisse und gut ein Viertel weniger Schlaganfälle. Weil das relative Zahlen sind, profitierst du umso mehr, je höher dein eigenes Risiko ist. Ob du Medikamente brauchst, besprichst du deshalb in der Praxis.",
        claims: [
          {
            statement: "Je 10 mmHg niedrigerer oberer Wert: 20 % weniger schwere Herz-Kreislauf-Ereignisse, 27 % weniger Schlaganfälle, 13 % weniger Todesfälle (123 Studien, 613 815 Personen).",
            kind: "experiment",
            refs: ["ettehad-2016", "iqwig-blutdruck"],
          },
        ],
      },
      {
        text: "Einen Teil kannst du selbst tun: dich bewegen, weniger Salz essen und bei Übergewicht etwas abnehmen. Ausdauertraining senkte den oberen Wert in Studien im Schnitt um 3,5 mmHg, dynamisches Krafttraining um 1,8. Dynamisch heißt: Du hebst und senkst ein Gewicht. Halteübungen wie der Wandsitz schnitten mit 10,9 am besten ab, geprüft wurden sie aber nur in wenigen kleinen Studien. Einige Mittel können den Blutdruck erhöhen, etwa Ibuprofen, Diclofenac und abschwellende Nasensprays.",
        claims: [
          {
            statement: "Senkung des oberen Werts durch Training: Ausdauer 3,5, dynamisches Krafttraining 1,8 und Halteübungen 10,9 mmHg (93 Versuche, davon nur wenige mit Halteübungen).",
            kind: "experiment",
            refs: ["cornelissen-2013"],
          },
          {
            statement: "Bewegung, weniger Salz und Abnehmen bei Übergewicht helfen gegen hohen Blutdruck. Manche Medikamente können ihn etwas erhöhen.",
            kind: "recommendation",
            refs: ["iqwig-blutdruck"],
          },
        ],
      },
      {
        text: "Rauchen verkürzt das Leben um Jahre. In einer großen US-Auswertung lebten Menschen, die zwischen 25 und 34 aufhörten, rund zehn Jahre länger als Menschen, die weiterrauchten. Zwischen 35 und 44 waren es neun Jahre, zwischen 45 und 54 noch sechs. Auch ab 60 starben ehemals Rauchende seltener an Herz-Kreislauf-Krankheiten als Menschen, die weiterrauchten. Das sind Beobachtungen, aber sie passen über viele Studien zusammen. Zu spät ist es nie.",
        claims: [
          {
            statement: "Gewonnene Lebensjahre nach dem Rauchstopp mit 25 bis 34, 35 bis 44 und 45 bis 54 Jahren: etwa 10, 9 und 6.",
            kind: "association",
            refs: ["jha-2013", "iqwig-rauchen"],
          },
          {
            statement: "Ab 60 Jahren war das Risiko, an Herz-Kreislauf-Krankheiten zu sterben, bei Rauchenden etwa doppelt so hoch wie bei Menschen, die nie geraucht haben, bei ehemals Rauchenden 1,4-mal so hoch.",
            kind: "association",
            refs: ["mons-2015"],
          },
        ],
      },
      {
        text: "Mit Hilfe klappt der Rauchstopp häufiger. Beratung zusammen mit einem Medikament oder Nikotinersatz hatte in Studien deutlich mehr Erfolg als ein kurzer Rat. Nikotinpflaster und Nikotinkaugummi gibt es ohne Rezept, Vareniclin verschreibt die Praxis. E-Zigaretten mit Nikotin können manchen Menschen helfen, harmlos sind sie aber nicht, und viele bleiben dabei. Tabakerhitzer eignen sich zum Aufhören nicht. Auf rauchfrei-info.de findest du ein kostenloses Programm und Beratung. Mehrere Anläufe sind normal.",
        claims: [
          {
            statement: "Beratung plus Medikament oder Nikotinersatz: 1,8-mal so viele Menschen rauchfrei wie mit wenig oder keiner Unterstützung (52 Studien, 19 488 Personen).",
            kind: "experiment",
            refs: ["stead-2016"],
          },
          {
            statement: "Von je 100 Menschen werden mit Vareniclin oder Nikotin-E-Zigaretten etwa 8 mehr rauchfrei, mit einem Nikotinpflaster allein etwa 2 mehr.",
            kind: "experiment",
            refs: ["lindson-2023"],
          },
          {
            statement: "Am besten sind die Chancen, wenn ein Programm oder eine Beratung mit Nikotinersatz oder einem Medikament kombiniert wird.",
            kind: "recommendation",
            refs: ["iqwig-rauchen", "rauchfrei-info"],
          },
          {
            statement: "Tabakerhitzer sind zur Entwöhnung von Tabak oder Nikotin nicht geeignet.",
            kind: "recommendation",
            refs: ["iqwig-rauchen"],
          },
        ],
      },
    ],
    takeaway:
      "Erhöht ist der Blutdruck ab 140 zu 90 in der Praxis und ab 135 zu 85 im Wochenmittel zu Hause. Beim Rauchstopp helfen Beratung und Medikament zusammen am besten. Verordnete Mittel setzt du nie allein ab.",
    figureId: "heart-levers",
    quiz: {
      question: "Kim misst zu Hause eine Woche lang richtig. Der Mittelwert ist 138 zu 84 mmHg. Was bedeutet das?",
      answer: "Er ist erhöht, denn zu Hause liegt die Grenze bei 135 zu 85.",
      wrong: [
        "Er ist in Ordnung, denn erhöht ist er überall erst ab 140 zu 90.",
        "Er ist ein Notfall, und Kim muss sofort die 112 anrufen.",
      ],
      explanation:
        "Der obere Wert liegt über 135. Es genügt, wenn einer der beiden Werte die Grenze erreicht. Ein Notfall ist das ohne Beschwerden nicht. Kim bespricht die Liste mit den Messwerten in der Praxis.",
    },
    workshop: {
      kind: "classify",
      title: "Was sagen diese Werte?",
      instruction: "Ordne jede Messung ein. Achte darauf, wo und wie gemessen wurde.",
      categories: ["Unter dem Grenzwert", "Grenzwert erreicht, Praxis fragen", "Zählt so nicht, richtig messen", "Sofort 112"],
      entries: [
        {
          text: "In der Praxis nach fünf Minuten Ruhe: 134 zu 82 mmHg.",
          target: 0,
          feedback: "In der Praxis liegt die Grenze bei 140 zu 90.",
        },
        {
          text: "Mittelwert einer Woche zu Hause: 137 zu 83 mmHg.",
          target: 1,
          feedback: "Zu Hause gilt schon 135 zu 85. Der obere Wert reicht aus.",
        },
        {
          text: "Einmal gemessen, direkt nach vier Treppen: 152 zu 88 mmHg.",
          target: 2,
          feedback: "Nach Anstrengung ist der Wert immer höher. Erst fünf Minuten sitzen, dann messen, und das eine Woche lang.",
        },
        {
          text: "190 zu 115 mmHg, dazu Enge in der Brust und verschwommenes Sehen.",
          target: 3,
          feedback: "Mit solchen Beschwerden kann es ein Herzinfarkt oder Schlaganfall sein.",
        },
        {
          text: "Zwei Messungen in der Praxis an verschiedenen Tagen: 146 zu 92 und 144 zu 94 mmHg.",
          target: 1,
          feedback: "Beide Werte liegen über 140 zu 90. Die Praxis bestätigt das meist mit einer Langzeitmessung.",
        },
        {
          text: "Mittelwert einer Woche zu Hause: 126 zu 79 mmHg.",
          target: 0,
          feedback: "Beide Werte liegen unter 135 zu 85.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renate hat sieben Tage lang zu Hause gemessen. Die Tagesmittel des oberen Werts sind 141, 138, 136, 134, 140, 137 und 133 mmHg, der untere Wert lag im Mittel bei 82. Berechne den Mittelwert, ordne ihn ein und schreib auf, was Renate als Nächstes tut.",
        hints: [
          "Zähl die sieben Werte zusammen und teile durch sieben.",
          "Welche Grenze gilt für Messungen zu Hause?",
          "Was nimmt Renate zum Termin mit?",
        ],
        model:
          "Die Summe ist 959. Geteilt durch sieben ergibt das 137. Der Mittelwert ist also 137 zu 82 mmHg. Zu Hause gilt der Blutdruck ab 135 zu 85 als erhöht, und der obere Wert liegt darüber. Mit der Grenze der Praxis, 140 zu 90, dürfte Renate nicht vergleichen. Renate macht einen Termin, nimmt die Liste mit und fragt, ob eine Langzeitmessung sinnvoll ist. Bis dahin kann Renate sich regelmäßig bewegen und weniger Salz essen.",
        criteria: [
          "Du rechnest 959 : 7 = 137 richtig aus.",
          "Du vergleichst mit 135 zu 85 und nicht mit 140 zu 90.",
          "Du schlägst einen Termin mit der Liste der Werte vor.",
        ],
      },
      2: {
        prompt:
          "Sam raucht 20 Zigaretten am Tag und hat dreimal erfolglos versucht aufzuhören, immer allein. Sam sagt: „Ich habe einfach keinen Willen.“ Schreib Sam eine Nachricht mit einem Plan für den vierten Versuch.",
        hints: [
          "Was ist an mehreren Anläufen normal?",
          "Welche beiden Hilfen wirken zusammen besser als allein?",
          "Wo bekommt Sam sie, und was kostet das?",
        ],
        model:
          "Drei Anläufe sind ganz normal, die meisten schaffen es erst nach mehreren. Mit fehlendem Willen hat das wenig zu tun, denn Nikotin macht abhängig. Diesmal würde ich zwei Hilfen kombinieren. Erstens Beratung: Auf rauchfrei-info.de gibt es ein kostenloses Programm, und viele Kassen zahlen Kurse ganz oder teilweise. Zweitens Nikotinersatz aus der Apotheke, oder du fragst in der Praxis nach Vareniclin. Leg einen Tag fest und sag mir Bescheid, dann gehen wir abends zusammen spazieren. Klappt es wieder nicht, suchen wir gemeinsam nach dem Grund.",
        criteria: [
          "Du nimmst Sam die Schuldgefühle und nennst mehrere Anläufe normal.",
          "Du kombinierst Beratung mit Nikotinersatz oder einem Medikament.",
          "Du nennst eine konkrete Anlaufstelle.",
        ],
      },
    },
  },
  {
    id: "vorsorge-entscheiden",
    lb: 6,
    title: "Vorsorge informiert wählen",
    subtitle: "Anspruch, Empfehlung und belegter Nutzen sind drei verschiedene Dinge",
    intro:
      "Alex findet im Briefkasten ein Faltblatt: „Vorsorge rettet Leben, jetzt Termin machen!“ Stimmt das? Manche Angebote helfen nachweislich, bei anderen ist der Nutzen klein oder ungeklärt, und fast alle haben auch Nachteile. Du darfst dich entscheiden, dafür und dagegen. Dafür brauchst du die richtigen Zahlen.",
    safetyFirst: true,
    safetyNotes: [SYMPTOM_NOTE],
    paragraphs: [
      {
        text: "Ein Anspruch heißt: Die Krankenkasse bezahlt es dir. Eine Empfehlung heißt: Fachleute raten dir dazu. Ein belegter Nutzen heißt: Studien zeigen, dass es Menschen damit besser geht. Beim Check-up fällt das auseinander. Gesetzlich Versicherte haben ab 18 Jahren Anspruch darauf. In elf Studien starben mit allgemeinen Check-ups aber etwa genauso viele Menschen wie ohne. Der Gemeinsame Bundesausschuss prüft das Angebot gerade neu. Trotzdem kannst du den Termin nutzen, zum Beispiel für eine Blutdruckmessung und den Blick in den Impfpass. Noch deutlicher ist es bei der Prostata: Das jährliche Abtasten bezahlt die Kasse ab 45, Fachleute raten aber inzwischen davon ab. Fachgesellschaften setzen stattdessen auf ein angepasstes Vorgehen mit dem PSA-Test. Der gehört bisher nicht zum gesetzlichen Angebot.",
        claims: [
          {
            statement: "Gesetzlich Versicherte haben ab 18 Jahren Anspruch auf Gesundheitsuntersuchungen, dazu gehört die Prüfung des Impfstatus (§ 25 Abs. 1 SGB V).",
            kind: "law",
            refs: ["sgb5-25"],
          },
          {
            statement: "Allgemeine Check-ups änderten die Zahl der Todesfälle kaum oder gar nicht: relatives Risiko 1,00 (11 Versuche, 233 298 Personen, hohe Beweissicherheit).",
            kind: "experiment",
            refs: ["krogsboll-2019"],
          },
          {
            statement: "Vom Abtasten der Prostata zur Früherkennung raten Fachleute ab, obwohl es ab 45 Jahren noch zum gesetzlichen Angebot gehört.",
            kind: "recommendation",
            refs: ["kid-prostata"],
          },
        ],
      },
      {
        text: "Achte darauf, wie eine Zahl erzählt wird. In einer großen Studie bekam ein Teil der Menschen eine Einladung zur Darmspiegelung. Nach zehn Jahren hatten 98 von 10 000 Eingeladenen Darmkrebs, ohne Einladung waren es 120. Das sind „18 % weniger“ und zugleich 22 von 10 000 weniger. Beides stimmt. Nur die zweite Zahl zeigt dir, wie groß der Unterschied für dich ist. Von den Eingeladenen ging allerdings nicht einmal die Hälfte hin, und bei den Todesfällen durch Darmkrebs war der Unterschied nicht sicher. Wer wirklich hingeht, kann mehr Nutzen haben. Das schätzen die Merkblätter des Bundesausschusses.",
        claims: [
          {
            statement: "Darmkrebs nach zehn Jahren: 0,98 % mit und 1,20 % ohne Einladung zur Darmspiegelung. Tod durch Darmkrebs: 0,28 und 0,31 %, Unterschied nicht gesichert. 42 % der Eingeladenen nahmen teil.",
            kind: "experiment",
            refs: ["bretthauer-2022", "gba-darm-frauen", "gba-darm-maenner"],
          },
        ],
      },
      {
        text: "Früherkennung hat zwei typische Nachteile. Ein falscher Alarm beunruhigt und führt zu weiteren Untersuchungen, obwohl kein Krebs da ist. Eine Überdiagnose ist ein echter Befund, der dir ohne die Untersuchung nie Beschwerden gemacht hätte. Behandelt wird er trotzdem. Bei der Mammographie sieht das so aus: Gehen 1 000 Frauen 25 Jahre lang regelmäßig hin, sterben 3 bis 8 weniger an Brustkrebs. Dafür bekommen 11 bis 15 eine Überdiagnose. Manche entscheiden sich deshalb dafür, andere dagegen. Beides ist vernünftig.",
        claims: [
          {
            statement: "Je 1 000 Frauen mit 25 Jahren regelmäßiger Mammographie: 3 bis 8 Todesfälle durch Brustkrebs weniger und 11 bis 15 Überdiagnosen.",
            kind: "association",
            refs: ["gba-mammographie"],
          },
          {
            statement: "Die Teilnahme an der Krebsfrüherkennung ist freiwillig, denn jede Untersuchung kann auch Nachteile haben.",
            kind: "recommendation",
            refs: ["gbund-krebsfrueherkennung"],
          },
        ],
      },
      {
        text: "Welche Untersuchungen dir offenstehen, hängt von Alter, Geschlecht und Vorgeschichte ab. Das Labor weiter unten zeigt die Angebote auf einen Blick, Stand 23.12.2026. Solche Grenzen ändern sich. Die Früherkennung für Menschen, die lange stark geraucht haben, gibt es erst seit April 2026. Für Frauen von 45 bis 49 soll die Mammographie ab August 2027 dazukommen. Hatten enge Verwandte früh Krebs, frag in der Praxis, ob für dich andere Regeln gelten.",
        claims: [
          {
            statement: "Anspruch auf Krebsfrüherkennung (§ 25 SGB V) mit den Altersgrenzen des Gemeinsamen Bundesausschusses: Haut ab 35, Darm ab 50, Mammographie von 50 bis 75, Lunge von 50 bis 75 nach langem starkem Rauchen, Gebärmutterhals ab 20.",
            kind: "law",
            refs: ["sgb5-25", "gbund-krebsfrueherkennung", "gba-darm-frauen", "gba-lunge", "gba-zervix"],
          },
        ],
      },
      {
        text: "Impfungen gehören auch zur Vorsorge. Die Ständige Impfkommission am Robert Koch-Institut empfiehlt allen Erwachsenen, Tetanus und Diphtherie alle zehn Jahre aufzufrischen, die nächste Auffrischung einmal zusammen mit Keuchhusten. Wer nach 1970 geboren ist und nicht weiß, ob der Schutz gegen Masern besteht, soll eine Dosis nachholen. Ab 60 kommen Grippe, Pneumokokken und Gürtelrose dazu, ab 75 auch RSV und COVID-19. Der Impfkalender wird mindestens einmal im Jahr erneuert. Schau deshalb beim RKI nach und verlass dich nicht auf eine alte Liste.",
        claims: [
          {
            statement: "Td-Auffrischung alle zehn Jahre, eine Masern-Mumps-Röteln-Dosis bei unklarem Schutz nach 1970, ab 60 Grippe, Pneumokokken und Gürtelrose, ab 75 RSV.",
            kind: "recommendation",
            refs: ["rki-impfkalender"],
          },
          {
            statement: "Die jährliche COVID-19-Impfung empfiehlt die STIKO ohne besonderes Risiko erst ab 75 Jahren.",
            kind: "recommendation",
            refs: ["rki-epid-28-2026"],
          },
        ],
      },
      {
        text: "Eine gute Entscheidung braucht fünf Fragen. Wie viele von 1 000 haben einen Vorteil? Wie viele haben einen Nachteil? Über welchen Zeitraum? Was passiert, wenn ich nichts mache? Was ist mir wichtig? Nimm sie mit in die Praxis. Dort kannst du nach dem Check-up auch eine Empfehlung für einen Präventionskurs bekommen, etwa zu Bewegung, Ernährung oder Nichtrauchen. Die Kasse berücksichtigt sie, wenn sie über einen Zuschuss entscheidet. Fördern kann sie nur Kurse mit geprüfter Qualität.",
        claims: [
          {
            statement: "Krankenkassen können zertifizierte Präventionskurse fördern. Bei der Entscheidung berücksichtigen sie eine ärztliche Präventionsempfehlung (§ 20 Abs. 5 SGB V).",
            kind: "law",
            refs: ["sgb5-20"],
          },
        ],
      },
    ],
    takeaway:
      "Anspruch, Empfehlung und belegter Nutzen sind nicht dasselbe. Frag nach Zahlen für 1 000 oder 10 000 Menschen, für Vorteile und für Nachteile. Danach darfst du teilnehmen oder es lassen.",
    figureId: "risk-translation",
    lab: "screening-compass",
    quiz: {
      question: "Ein Faltblatt wirbt für die Darmspiegelung: „18 % weniger Darmkrebs“. Welche Angabe fehlt dir am meisten?",
      answer: "Wie viele von 10 000 Menschen mit und ohne Einladung erkranken.",
      wrong: [
        "Wie viele Praxen in deiner Nähe die Untersuchung machen können.",
        "Wie viele Fachgesellschaften das Faltblatt mit unterschrieben haben.",
      ],
      explanation:
        "Eine relative Zahl sagt nicht, wie häufig etwas überhaupt ist. Erst 98 gegen 120 von 10 000 zeigt dir die Größe des Unterschieds. Danach fragst du nach den Nachteilen.",
    },
    workshop: {
      kind: "classify",
      title: "Anspruch, Empfehlung oder Beleg?",
      instruction: "Was sagt jeder Satz genau aus?",
      categories: ["Anspruch: Die Kasse zahlt", "Empfehlung: Fachleute raten dazu", "Beleg: Studien haben gezählt"],
      entries: [
        {
          text: "Ab 35 kannst du alle drei Jahre einen Check-up machen lassen, ohne ihn zu bezahlen.",
          target: 0,
          feedback: "Das sagt noch nicht, ob er dir nützt.",
        },
        {
          text: "Tetanus und Diphtherie sollen Erwachsene alle zehn Jahre auffrischen lassen.",
          target: 1,
          feedback: "Das ist eine Empfehlung der Ständigen Impfkommission.",
        },
        {
          text: "Mit allgemeinen Check-ups starben in elf Studien etwa gleich viele Menschen wie ohne.",
          target: 2,
          feedback: "Hier wurden Gruppen verglichen und Todesfälle gezählt.",
        },
        {
          text: "Ab 50 darfst du zwischen einem Stuhltest und einer Darmspiegelung wählen.",
          target: 0,
          feedback: "Beides wird bezahlt. Welche Untersuchung zu dir passt, hängt auch von den Vor- und Nachteilen ab.",
        },
        {
          text: "Ab 60 wird jedes Jahr eine Impfung gegen Grippe geraten.",
          target: 1,
          feedback: "Auch das ist eine Empfehlung der Impfkommission. Du findest sie im Impfkalender.",
        },
        {
          text: "Nach zehn Jahren hatten 98 statt 120 von 10 000 Eingeladenen Darmkrebs.",
          target: 2,
          feedback: "Das ist eine absolute Zahl aus einer Studie mit einer Vergleichsgruppe.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "In einer erfundenen Anzeige steht: „Unser Test senkt das Sterberisiko um 50 %!“ Im Kleingedruckten steht: In zehn Jahren starben 2 von 10 000 Personen mit Test und 4 von 10 000 ohne. Erkläre einer Freundin beide Zahlen und nenne zwei Fragen, die noch offen sind.",
        hints: [
          "Wie rechnest du von 4 auf 2 auf die relative Zahl um?",
          "Wie viele Personen von 10 000 haben einen Vorteil?",
          "Was steht in der Anzeige gar nicht?",
        ],
        model:
          "Beides stimmt: 2 ist die Hälfte von 4, also 50 % weniger. Zugleich haben nur 2 von 10 000 Menschen in zehn Jahren einen Vorteil. Für 9 998 ändert sich beim Sterberisiko nichts. In der Anzeige fehlt, wie viele Menschen einen falschen Alarm oder eine unnötige Behandlung bekommen. Außerdem will ich wissen, ob die Zahlen aus einem Versuch mit Vergleichsgruppe stammen und wer ihn bezahlt hat.",
        criteria: [
          "Du erklärst, warum 50 % und 2 von 10 000 zusammenpassen.",
          "Du fragst nach den Nachteilen.",
          "Du fragst nach der Art oder der Herkunft der Studie.",
        ],
      },
      2: {
        prompt:
          "Eine Bekannte ist 52 und hat die Einladung zur Mammographie bekommen. Sie fragt dich: „Muss ich da hin?“ Schreib ihr eine Antwort mit Zahlen, die ihr hilft, selbst zu entscheiden.",
        hints: [
          "Was ist die ehrliche Antwort auf „muss ich“?",
          "Welche Zahlen kennst du für Nutzen und Schaden von 1 000 Frauen?",
          "Welche Fragen kann sie sich selbst stellen, und wer berät sie?",
        ],
        model:
          "Nein, du entscheidest selbst. Wenn 1 000 Frauen 25 Jahre lang alle zwei Jahre hingehen, sterben 3 bis 8 weniger an Brustkrebs. 11 bis 15 bekommen die Diagnose für einen Krebs, der sie nie gestört hätte, und werden oft trotzdem behandelt. Bei einer einzelnen Runde werden etwa 30 von 1 000 noch einmal eingeladen, und bei 24 von ihnen ist es kein Krebs. Überleg dir, was für dich schwerer wiegt. Du kannst dich vorher beraten lassen, zusagen, absagen oder später noch einmal darüber nachdenken. Spürst du einen Knoten, warte nicht auf die Einladung, sondern geh gleich in die Praxis.",
        criteria: [
          "Du sagst klar, dass die Teilnahme freiwillig ist.",
          "Du nennst Nutzen und Schaden mit absoluten Zahlen.",
          "Du trennst Früherkennung von Beschwerden, die sofort untersucht werden.",
        ],
      },
    },
  },
];
