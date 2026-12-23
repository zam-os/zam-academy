import type { Lesson, SafetyNote } from "../model/types";

/**
 * The five notes on exertion of the concept (section 5.2), the most urgent action first. Every lesson can be opened on
 * its own, so lessons that ask learners to train show them again on top.
 */
export const EXERTION_NOTES: readonly SafetyNote[] = [
  {
    title: "Schmerz, Druck oder Enge in der Brust: sofort 112",
    body: "Hält es länger als fünf Minuten an oder tritt es in Ruhe auf, ist das ein Verdacht auf Herzinfarkt. Ruf sofort die 112. Die Beschwerden können in Arm, Rücken, Hals oder Oberbauch ausstrahlen, dazu kommen manchmal Schweißausbruch, Atemnot oder Übelkeit. Besonders bei Frauen können Atemnot und Übelkeit auch die einzigen Zeichen sein. Ruf auch im Zweifel die 112. Fahr nicht selbst und ruf nicht den Bereitschaftsdienst an.",
    refs: ["gbund-herzinfarkt", "gbund-khk"],
  },
  {
    title: "Mundwinkel hängt, Arm oder Bein schwach, Sprache oder Sehen gestört: sofort 112",
    body: "Kommt so etwas plötzlich, ist es ein Verdacht auf Schlaganfall. Dasselbe gilt für plötzliche Taubheit auf einer Körperseite, Schwindel mit unsicherem Gang und ungewohnt starke Kopfschmerzen. Ruf sofort die 112, auch wenn die Zeichen nach einigen Minuten wieder verschwinden.",
    refs: ["gbund-schlaganfall", "fast-test"],
  },
  {
    title: "Jemand bricht zusammen und reagiert nicht: 112 und drücken",
    body: "Ruf die 112 und stell das Telefon laut. Prüf die Atmung mit Hilfe der Leitstelle. Atmet die Person nicht, unklar oder nur schnappend, beginn sofort mit der Herzdruckmassage. Lass einen Defibrillator (AED) holen, wenn genug Helfende da sind, und mach weiter, bis der Rettungsdienst übernimmt.",
    refs: ["drk-reanimation", "grc-2025"],
  },
  {
    title: "Rückenschmerz mit Taubheit im Genital- oder Gesäßbereich: sofort ins Krankenhaus",
    body: "Dasselbe gilt, wenn Wasserlassen oder Stuhlgang neu gestört sind oder ein Bein neu deutlich schwach oder gelähmt ist. Warte nicht bis später am Tag. Kommst du nicht sofort hin, ruf die 112. Rückenschmerz mit Fieber, Schüttelfrost, Nachtschweiß oder ungeklärtem Gewichtsverlust lässt du schnell ärztlich abklären. Das gilt auch, wenn der Schmerz bis in den Fuß zieht und der Fuß kribbelt oder taub ist, bei starken Beschwerden sofort.",
    refs: ["iqwig-ruecken"],
  },
  {
    title: "Krank oder überhitzt: kein Training",
    body: "Ist jemand in der Hitze verwirrt, benommen oder bricht zusammen, ruf die 112, bring die Person in den Schatten und kühl sie sofort. Mit Fieber oder Gliederschmerzen machst du keinen Sport. Luftnot, Brustschmerz oder Herzstolpern nach einem Infekt lässt du ärztlich abklären, bevor du wieder trainierst. Bei Brustschmerz oder Atemnot in Ruhe gilt auch hier die 112.",
    refs: ["gbund-hitze", "hs-infekt", "hs-myokarditis"],
  },
];

/** Short version for lessons that suggest brisk movement in everyday life. */
export const STOP_NOTE: SafetyNote = {
  title: "Hör sofort auf, wenn dein Körper warnt",
  body: "Schmerz, Druck oder Enge in der Brust länger als fünf Minuten oder in Ruhe, Atemnot in Ruhe, Zusammenbruch, plötzliche Lähmung oder Taubheit einer Körperseite, gestörte Sprache oder gestörtes Sehen: sofort 112, auch wenn es wieder verschwindet. Kommt Enge in der Brust nur bei Anstrengung und geht in der Pause weg, hör auf und lass das noch heute ärztlich abklären. Mit Fieber machst du keinen Sport. Alle Warnzeichen stehen in der Lektion „Sicher starten, rechtzeitig stoppen“.",
  refs: ["gbund-herzinfarkt", "gbund-schlaganfall", "gbund-khk", "hs-infekt"],
};

/** Lernbereich 2 · In Bewegung kommen (concept, section 5.3). */
export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "sicher-beginnen-warnzeichen",
    lb: 2,
    title: "Sicher starten, rechtzeitig stoppen",
    subtitle: "Wer vorher in die Praxis geht und wann du sofort handelst",
    intro:
      "Renate, 67, will nach vielen Jahren ohne Sport wieder anfangen und fragt sich, ob das gefährlich ist. Für die meisten Menschen ist Bewegung sicher und nützlich. Ein paar Zeichen musst du trotzdem kennen, denn bei ihnen zählen Minuten.",
    safetyFirst: true,
    safetyNotes: EXERTION_NOTES,
    paragraphs: [
      {
        text: "Regelmäßige Bewegung senkt das Risiko für Herzkrankheiten. Während einer sehr anstrengenden Einheit steigt das Risiko für Herzinfarkt und plötzlichen Herztod aber kurz an, vor allem bei Menschen mit einer Herzkrankheit und bei Ungeübten, die plötzlich hart trainieren. Deshalb fängst du leicht an und steigerst langsam.",
        claims: [
          {
            statement: "Regelmäßige Bewegung schützt das Herz. Ungewohnt harte Belastung erhöht das Risiko bei Gefährdeten kurzzeitig.",
            kind: "recommendation",
            refs: ["thompson-2007"],
          },
        ],
      },
      {
        text: "Wer sollte vorher in die Praxis? Hier sind sich Fachleute nicht einig. Die Deutsche Herzstiftung rät allen, die mit Sport beginnen, zu einem Check, besonders bei Bluthochdruck, Diabetes oder Übergewicht und allen Untrainierten über 45. US-Fachleute haben ihre eigenen breiten Regeln 2015 gelockert, weil zu viele Menschen in die Praxis geschickt wurden und das vom Anfangen abhalten kann. Sie fragen seitdem nach drei Dingen: Bist du schon aktiv? Hast du eine Herz-, Stoffwechsel- oder Nierenkrankheit oder Beschwerden? Wie anstrengend soll es werden? Einig sind sich beide: Mit einer Herzkrankheit oder Beschwerden klärst du es zuerst ab.",
        claims: [
          {
            statement: "Die Deutsche Herzstiftung rät vor dem Einstieg zum Check, besonders mit Risikofaktoren und untrainiert über 45.",
            kind: "recommendation",
            refs: ["hs-ausdauer"],
          },
          {
            statement: "US-Fachleute entscheiden nach bisheriger Aktivität, Krankheit oder Beschwerden und geplanter Anstrengung.",
            kind: "recommendation",
            refs: ["riebe-2015"],
          },
        ],
      },
      {
        text: "Brustschmerz ist bei Frauen und Männern das häufigste Zeichen einer akuten Durchblutungsstörung des Herzens: In 27 Studien hatten ihn 74 % der Frauen und 79 % der Männer. Frauen hatten öfter Schmerzen zwischen den Schulterblättern, Übelkeit oder Atemnot dazu. Etwa jeder vierte bis fünfte Fall verlief also ohne Brustschmerz. Deshalb zählt auch plötzliche Atemnot in Ruhe.",
        claims: [
          {
            statement: "74 % der Frauen und 79 % der Männer mit akutem Koronarsyndrom hatten Brustschmerz.",
            kind: "association",
            refs: ["vanoosterhout-2020"],
          },
        ],
      },
      {
        text: "Bei einem Herzstillstand entscheiden die ersten drei bis fünf Minuten. So schnell ist der Rettungsdienst selten da. Die Reihenfolge ist: Reagiert die Person nicht, rufst du die 112 und stellst das Telefon laut. Dann prüfst du die Atmung mit Hilfe der Leitstelle und drückst. In Schweden überlebten 10,5 % der Menschen, wenn schon vor dem Rettungsdienst gedrückt wurde, und 4,0 %, wenn nicht.",
        claims: [
          {
            statement: "Erst Notruf, dann Atmung mit Hilfe der Leitstelle prüfen: Das sagen die Leitlinien von 2025.",
            kind: "recommendation",
            refs: ["grc-2025", "drk-reanimation"],
          },
          {
            statement: "Mit Wiederbelebung vor Eintreffen des Rettungsdienstes überlebten mehr als doppelt so viele die ersten 30 Tage (30 381 Fälle). Auf die ersten Minuten kommt es an.",
            kind: "association",
            refs: ["hasselqvist-2015", "grc-2025"],
          },
        ],
      },
      {
        text: "Vieles ist harmlos. Du kommst außer Atem, kannst aber noch sprechen, dir wird warm und dein Herz schlägt schneller: Das gehört dazu. Auch Muskelkater ein bis zwei Tage später ist kein Notfall. Die Herzstiftung rät, zu pausieren, bis er weg ist. Dehnen ändert an Muskelkater fast nichts.",
        claims: [
          {
            statement: "Du darfst schwitzen und etwas außer Puste sein, solange du dich noch unterhalten kannst. Bei Muskelkater pausieren.",
            kind: "recommendation",
            refs: ["hs-ausdauer"],
          },
          {
            statement: "Dehnen vor oder nach dem Sport verringerte Muskelkater in zwölf Studien kaum oder gar nicht.",
            kind: "experiment",
            refs: ["cochrane-muskelkater"],
          },
        ],
      },
      {
        text: "Nach einem Infekt wartest du, bis alle Beschwerden weg sind, und gibst noch zwei bis drei Tage dazu. Nach einer echten Grippe pausierst du mindestens 14 Tage. Hattest du Fieber, frag in der Praxis, wann du wieder anfangen kannst. Dann beginnst du leicht. Spürst du danach Luftnot, Brustschmerz oder Herzstolpern, kann der Herzmuskel entzündet sein. Dann trainierst du nicht, sondern lässt es abklären.",
        claims: [
          {
            statement: "Nach einem Infekt erst beschwerdefrei werden, dann zwei bis drei Tage warten und sanft beginnen. Nach einer Grippe mindestens 14 Tage Pause, nach Fieber ärztlich fragen.",
            kind: "recommendation",
            refs: ["hs-ausdauer", "hs-infekt"],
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
      "Fang leicht an und steigere langsam. Mit einer Herzkrankheit oder Beschwerden gehst du vorher in die Praxis. Bei Druck in der Brust, Lähmung oder Zusammenbruch rufst du sofort die 112.",
    figureId: "stop-ladder",
    lab: "warning-guide",
    quiz: {
      question: "Beim Lauftreff hängt einem Läufer plötzlich der Mundwinkel. Nach zehn Minuten ist alles wieder normal. Was ist richtig?",
      answer: "Sofort die 112 rufen, auch wenn die Zeichen schon wieder verschwunden sind.",
      wrong: [
        "Abwarten und die 112 erst rufen, wenn die Zeichen ein zweites Mal auftreten.",
        "Den Läufer nach Hause bringen, damit er morgen in die Hausarztpraxis geht.",
      ],
      explanation:
        "Auch Zeichen, die wieder verschwinden, können eine Durchblutungsstörung im Gehirn anzeigen. Eine solche Attacke geht oft einem Schlaganfall voraus. Das klärt die Klinik.",
    },
    workshop: {
      kind: "classify",
      title: "Vorher in die Praxis?",
      instruction: "Alle wollen mit Sport beginnen. Was passt zuerst?",
      categories: ["Erst in die Praxis", "Leicht anfangen", "Heute nicht, erst gesund werden"],
      entries: [
        {
          text: "Ein Nachbar hatte vor vier Jahren einen Herzinfarkt und will in den Laufkurs.",
          target: 0,
          feedback: "Mit einer Herzkrankheit ist die Untersuchung vorher ein Muss. Darin sind sich die Fachleute einig.",
        },
        {
          text: "Renate, 67, hat Bluthochdruck, war jahrelang nicht aktiv und möchte Tennis spielen.",
          target: 0,
          feedback: "Risikofaktor, untrainiert und eine anstrengende Sportart: Die Herzstiftung rät hier besonders zum Check.",
        },
        {
          text: "Kim, 34 und gesund, will dreimal pro Woche zügig spazieren gehen.",
          target: 1,
          feedback: "Ohne Krankheit und Beschwerden ist zügiges Gehen ein guter Anfang. Wer unsicher ist, kann trotzdem fragen.",
        },
        {
          text: "Alex, 36 und gesund, fährt täglich Rad und will am Wochenende etwas weiter fahren.",
          target: 1,
          feedback: "Alex ist schon aktiv und steigert langsam.",
        },
        {
          text: "Sam hat 38,2 °C Fieber und wollte heute mit dem Laufen beginnen.",
          target: 2,
          feedback: "Mit Fieber ist Sport tabu. Sam wartet, bis die Beschwerden weg sind, und fragt nach Fieber in der Praxis.",
        },
        {
          text: "Eine Kollegin ist erkältet, hat Gliederschmerzen und heute ihre erste Kursstunde.",
          target: 2,
          feedback: "Gliederschmerzen sind ein Zeichen, dass der Körper mit einem Infekt kämpft. Die Kursstunde läuft nicht weg.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Beim Lauftreff bricht ein Mann zusammen. Er reagiert nicht und schnappt nur ab und zu nach Luft. Du bist mit drei anderen da. Beschreibe, wer was in welcher Reihenfolge tut.",
        hints: [
          "Was kommt zuerst, wenn jemand nicht reagiert?",
          "Was bedeutet schnappende Atmung?",
          "Welche Aufgabe kann die dritte oder vierte Person übernehmen?",
        ],
        model:
          "Ich spreche ihn an und rüttle ihn an der Schulter. Er reagiert nicht, also ruft jemand sofort die 112 und stellt das Telefon laut. Die Leitstelle hilft uns, die Atmung zu beurteilen. Schnappende Atmung gilt wie keine Atmung. Ich beginne deshalb gleich mit der Herzdruckmassage. Zu zweit wechseln wir uns alle ein bis zwei Minuten ab. Die vierte Person holt einen Defibrillator, falls einer in der Nähe ist. Wir machen weiter, bis der Rettungsdienst übernimmt.",
        criteria: [
          "Der Notruf kommt vor der Prüfung der Atmung.",
          "Schnappende Atmung führt sofort zur Herzdruckmassage.",
          "Die Aufgaben sind verteilt, auch das Holen des Defibrillators.",
        ],
      },
      2: {
        prompt:
          "Ein Freund schreibt: „Beim Bergaufgehen wird es mir seit ein paar Wochen eng in der Brust. Nach zwei Minuten Pause ist es weg, also ist es wohl nur fehlende Kondition.“ Was antwortest du, und ab wann gilt die 112?",
        hints: [
          "Was kann Enge in der Brust bei Anstrengung bedeuten, wenn sie in Ruhe verschwindet?",
          "Wie schnell sollte er das abklären lassen?",
          "Welche Veränderung macht daraus einen Notfall?",
        ],
        model:
          "Das klingt nicht nach fehlender Kondition. Enge in der Brust bei Anstrengung, die in der Pause weggeht, kann von verengten Herzkranzgefäßen kommen. Bitte hör für jetzt mit dem Training auf und lass das noch heute ärztlich abklären. Kommt die Enge in Ruhe, hält sie länger als fünf Minuten an oder kommen Atemnot oder Übelkeit dazu, ruf sofort die 112. Ruf sie auch an, wenn du dir nicht sicher bist.",
        criteria: [
          "Du nimmst die Beschwerden ernst und stellst keine sichere Diagnose.",
          "Du rätst zum Trainingsstopp und zur Abklärung noch heute.",
          "Du nennst mindestens ein Zeichen, bei dem sofort die 112 gilt.",
        ],
      },
    },
  },
  {
    id: "bewegungswoche",
    lb: 2,
    title: "Deine Bewegungswoche",
    subtitle: "Ausdauer, zwei Krafttage und ab 65 Gleichgewicht",
    intro:
      "Kim sagt: „Für Sport habe ich keine Zeit.“ Dann zählt Kim zusammen: mit dem Rad zur Kita, Fangen auf dem Spielplatz, zügig zum Einkaufen. Das ist schon mehr als die halbe Wochenmenge. Hier lernst du, wie du aus solchen Bausteinen eine Woche baust.",
    safetyFirst: true,
    safetyNotes: EXERTION_NOTES,
    paragraphs: [
      {
        text: "Die Weltgesundheitsorganisation empfiehlt Erwachsenen pro Woche 150 bis 300 Minuten mäßig anstrengende Bewegung oder 75 bis 150 Minuten sehr anstrengende. Beides lässt sich mischen, denn eine sehr anstrengende Minute zählt ungefähr wie zwei mäßige. Dazu kommen Kräftigungsübungen für die großen Muskelgruppen an mindestens zwei Tagen.",
        claims: [
          {
            statement: "150 bis 300 Minuten mäßig oder 75 bis 150 Minuten sehr anstrengend, dazu an mindestens zwei Tagen Kräftigung.",
            kind: "recommendation",
            refs: ["bull-2020", "who-europa"],
          },
        ],
      },
      {
        text: "Kraft zählt extra. Eine Woche mit fünf Stunden Radfahren erfüllt den Ausdauerteil, aber noch keinen Krafttag. Umgekehrt füllen zwei Krafteinheiten nicht die Ausdauerminuten. Kräftigung heißt, dass du die Muskeln von Beinen, Rücken, Bauch, Brust, Schultern und Armen so forderst, dass du danach eine kurze Pause brauchst.",
        claims: [
          {
            statement: "Kräftigung ist ein eigener Teil der Empfehlung: alle großen Muskelgruppen, bis eine kurze Pause nötig ist.",
            kind: "recommendation",
            refs: ["bull-2020", "nhs-bewegung"],
          },
        ],
      },
      {
        text: "Ab 65 kommen an mindestens drei Tagen Übungen dazu, die Gleichgewicht und Kraft verbinden. Das ist Teil der Wochenmenge. Es braucht also keine zusätzlichen Tage: Eine kombinierte Einheit zählt für Kraft und Gleichgewicht zugleich. In 59 Studien mit älteren Menschen verringerte Training die Zahl der Stürze um etwa ein Viertel.",
        claims: [
          {
            statement: "Ab 65 an mindestens drei Tagen vielseitiges Training mit Gleichgewicht und Kraft, als Teil der Wochenmenge.",
            kind: "recommendation",
            refs: ["who-europa", "bull-2020"],
          },
          {
            statement: "Training senkte die Zahl der Stürze bei älteren Menschen um 23 % (59 Studien, 12 981 Personen).",
            kind: "experiment",
            refs: ["sherrington-2019"],
          },
        ],
      },
      {
        text: "Weniger als empfohlen ist deutlich besser als nichts. In einer Auswertung großer Studien war das Sterberisiko schon unterhalb der Empfehlung um 20 % niedriger als ganz ohne Bewegung in der Freizeit. Beim Ein- bis Zweifachen der Mindestmenge waren es 31 %, beim Zwei- bis Dreifachen 37 %. Danach kam kaum noch etwas dazu. Beobachtet wurde ein Zusammenhang, keine Ursache.",
        claims: [
          {
            statement: "Sterberisiko gegenüber keiner Freizeitbewegung: 20 % niedriger unterhalb der Empfehlung, 31 % beim Ein- bis Zweifachen.",
            kind: "association",
            refs: ["arem-2015"],
          },
        ],
      },
      {
        text: "Du darfst stückeln. Die alte Regel, dass Bewegung erst ab zehn Minuten am Stück zählt, hat die WHO gestrichen. Auch die Verteilung ist weniger wichtig als die Menge: Menschen, die alles auf ein oder zwei Tage legten, hatten bei gleicher Menge kein erkennbar anderes Sterberisiko als Menschen, die sich über die Woche verteilt bewegten.",
        claims: [
          {
            statement: "Auch Bewegung unter zehn Minuten hängt mit besserer Gesundheit zusammen. Die Mindestdauer ist gestrichen.",
            kind: "recommendation",
            refs: ["bull-2020", "jakicic-2019"],
          },
          {
            statement: "Zwischen „nur am Wochenende“ und „über die Woche verteilt“ gab es bei gleicher Menge keinen klaren Unterschied.",
            kind: "association",
            refs: ["dossantos-2022"],
          },
        ],
      },
    ],
    takeaway:
      "150 bis 300 mäßig anstrengende Minuten oder die Hälfte sehr anstrengend, dazu zwei Krafttage. Ab 65 an drei Tagen Gleichgewicht mit Kraft. Und auch weniger ist viel besser als nichts.",
    figureId: "dose-curve",
    lab: "week-budget",
    quiz: {
      question: "Renate, 67, geht an fünf Tagen je 30 Minuten zügig spazieren. Was fehlt dieser Woche noch zur Empfehlung?",
      answer: "An mindestens drei Tagen Übungen, die Kraft und Gleichgewicht verbinden.",
      wrong: [
        "Noch einmal 150 Minuten Gehen, weil ab 65 die doppelte Menge empfohlen wird.",
        "Gar nichts, denn zügiges Gehen zählt ab 65 auch als Kräftigung der Beine.",
      ],
      explanation:
        "150 Minuten Ausdauer sind geschafft. Kraft und Gleichgewicht sind eigene Teile. Eine kombinierte Einheit deckt beide zugleich ab.",
    },
    workshop: {
      kind: "classify",
      title: "Was zählt wofür?",
      instruction: "Ordne jeden Baustein dem Teil der Woche zu, den er vor allem füllt.",
      categories: ["Ausdauerminuten", "Krafttag", "Kraft und Gleichgewicht zugleich"],
      entries: [
        {
          text: "Alex fährt jeden Tag 15 Minuten zügig mit dem Rad zur Arbeit und 15 Minuten zurück.",
          target: 0,
          feedback: "Das sind 30 mäßig anstrengende Minuten pro Tag. Kraft ersetzen sie nicht.",
        },
        {
          text: "Kim spielt auf dem Spielplatz eine halbe Stunde Fangen mit.",
          target: 0,
          feedback: "Mitspielen bringt dich außer Atem und zählt als Ausdauer. Auf der Bank sitzen zählt nicht.",
        },
        {
          text: "Sam macht zu Hause Kniebeugen, Liegestütze an der Wand und Rudern mit einem Band.",
          target: 1,
          feedback: "Damit sind Beine, Brust, Arme und Rücken dran. Das ist ein Krafttag.",
        },
        {
          text: "Renate steht zehnmal ohne Hände vom Stuhl auf und übt danach an der Küchenzeile den Einbeinstand.",
          target: 2,
          feedback: "Aufstehen kräftigt die Beine, der Einbeinstand übt das Gleichgewicht. An der Küchenzeile findet Renate sicheren Halt.",
        },
        {
          text: "Alex geht in der Mittagspause 20 Minuten zügig um den Block.",
          target: 0,
          feedback: "Zügiges Gehen ist mäßig anstrengend, solange du dabei noch sprechen, aber nicht mehr singen kannst.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim fährt an fünf Tagen je 20 Minuten mit dem Rad zur Kita und zurück und spielt samstags 30 Minuten Fangen mit. Rechne die Woche zusammen und sag, was noch fehlt.",
        hints: [
          "Wie viele Minuten ergeben die Radwege in fünf Tagen?",
          "Wie viele Minuten empfiehlt die WHO mindestens?",
          "Welcher Teil der Empfehlung kommt in Kims Woche noch nicht vor?",
        ],
        model:
          "Fünfmal 20 Minuten Rad sind 100 Minuten, dazu 30 Minuten Fangen. Das macht 130 Minuten. Bis zu den empfohlenen 150 fehlen 20 Minuten, zum Beispiel ein zügiger Weg zum Einkaufen. Schon die 130 Minuten sind viel besser als nichts. Was noch ganz fehlt, sind zwei Tage mit Kräftigungsübungen. Dafür reichen Kim zwei kurze Einheiten zu Hause, wenn das Kind schläft.",
        criteria: [
          "Du rechnest 130 Minuten aus.",
          "Du nennst die fehlenden 20 Minuten und die zwei Krafttage.",
          "Du sagst, dass auch die jetzige Menge schon etwas wert ist.",
        ],
      },
      2: {
        prompt:
          "Renate, 67, sagt: „150 Minuten plus zwei Krafttage plus drei Gleichgewichtstage, das schaffe ich nie.“ Zeige, dass das keine fünf Extratage sind, und plane eine machbare erste Woche.",
        hints: [
          "Welche Einheit zählt für Kraft und Gleichgewicht zugleich?",
          "Was ist, wenn die erste Woche noch unter der Empfehlung liegt?",
          "Was klärt Renate vor dem Anfang?",
        ],
        model:
          "Drei kombinierte Einheiten mit Kraft und Gleichgewicht decken die zwei Krafttage gleich mit ab. Es sind also drei Tage und nicht fünf. In der ersten Woche plant Renate drei Einheiten von 15 Minuten, zum Beispiel Aufstehen vom Stuhl und Einbeinstand mit Halt, und dreimal 15 Minuten zügiges Gehen. Das sind erst 45 Minuten Ausdauer, aber schon das ist besser als nichts. Später wird es Schritt für Schritt mehr. Vorher spricht Renate in der Praxis darüber, weil der letzte Sport lange her ist.",
        criteria: [
          "Du erklärst, dass kombinierte Einheiten doppelt zählen.",
          "Dein Plan enthält Ausdauer und Gleichgewicht mit Kraft.",
          "Du beginnst unterhalb der Empfehlung und lässt Raum zum Steigern.",
        ],
      },
    },
  },
  {
    id: "schritte-intensitaet",
    lb: 2,
    title: "Schritte, Puste und Uhren",
    subtitle: "Der Sprechtest und eine Kurve ohne magische Zahl",
    intro:
      "Sams Uhr zeigt abends 6 200 Schritte und ein rotes Symbol: Ziel verfehlt. Sam ärgert sich. Dabei waren es vor einem Monat noch 3 500. Was sagen Schritte wirklich, und woher weißt du ohne Uhr, ob du dich genug anstrengst?",
    safetyFirst: true,
    safetyNotes: [STOP_NOTE],
    paragraphs: [
      {
        text: "Wie anstrengend etwas ist, merkst du an deinem Atem. Kannst du noch sprechen, aber nicht mehr singen, ist es mäßig anstrengend. Schaffst du nur ein paar Wörter, bevor du Luft holen musst, ist es sehr anstrengend. Dieser Sprechtest passt sich dir an: Was für Renate mäßig anstrengend ist, kann für Alex leicht sein.",
        claims: [
          {
            statement: "Sprechen ja, singen nein: mäßig anstrengend. Nur noch einzelne Wörter: sehr anstrengend.",
            kind: "recommendation",
            refs: ["nhs-bewegung"],
          },
        ],
      },
      {
        text: "10 000 Schritte sind keine Grenze der Medizin. Die Zahl stammt aus einer Werbekampagne in Japan. In 15 Studien mit rund 47 000 Erwachsenen sank das Sterberisiko mit jedem Schritt mehr am steilsten am Anfang: Das Viertel mit etwa 5 800 Schritten hatte ein 40 % niedrigeres Risiko als das Viertel mit etwa 3 500.",
        claims: [
          {
            statement: "Mehr Schritte hingen mit einem niedrigeren Sterberisiko zusammen, am stärksten beim Schritt von rund 3 500 auf 5 800.",
            kind: "association",
            refs: ["paluch-2022"],
          },
        ],
      },
      {
        text: "Irgendwann wird die Kurve flach. Ab 60 Jahren war das bei etwa 6 000 bis 8 000 Schritten am Tag der Fall, darunter bei etwa 8 000 bis 10 000. Darüber blieb das Risiko niedrig, es sank nur kaum noch weiter. Auch höheres Tempo ging mit weniger Risiko einher. Dieser Zusammenhang schrumpfte aber, wenn man die Zahl der Schritte berücksichtigte.",
        claims: [
          {
            statement: "Die Kurve flacht ab 60 bei 6 000 bis 8 000 Schritten ab, bei Jüngeren bei 8 000 bis 10 000.",
            kind: "association",
            refs: ["paluch-2022"],
          },
        ],
      },
      {
        text: "Zähler können anstoßen. In Studien gingen Menschen mit Schrittzähler in den ersten vier Monaten rund 1 100 Schritte pro Tag mehr als Menschen ohne. Nach einem Jahr waren es noch rund 460. Nutze die Zahl also als Vergleich mit dir selbst. Zwei Wochen messen, dann ein bisschen mehr: Das bringt dir mehr als ein fremdes Ziel.",
        claims: [
          {
            statement: "Schrittzähler brachten rund 1 100 Schritte pro Tag mehr in den ersten vier Monaten, nach einem Jahr noch rund 460.",
            kind: "experiment",
            refs: ["chaudhry-2020"],
          },
        ],
      },
      {
        text: "Nicht alles zählt als Schritt. Radfahren, Schwimmen und Krafttraining erkennt eine Uhr schlecht oder gar nicht, für die WHO-Woche gehören sie trotzdem dazu. Wer nicht gehen kann, bewegt sich mit Rollstuhl oder Armergometer. Ein niedriger Wert ist deshalb kein Urteil über dich.",
        claims: [
          {
            statement: "Zur Bewegung zählen Gehen, Radfahren, Fahren mit dem Rollstuhl, Sport und Spiel, auf jedem Niveau.",
            kind: "recommendation",
            refs: ["who-bewegung"],
          },
        ],
      },
    ],
    takeaway:
      "Der Sprechtest zeigt dir die Anstrengung. Es gibt keine magische Schrittzahl. Jeder Schritt mehr als bisher zählt, am meisten für Menschen, die sich wenig bewegen.",
    figureId: "step-curve",
    quiz: {
      question: "Renate, 67, geht im Schnitt 3 500 Schritte am Tag. Was sagt die Schrittkurve?",
      answer: "Schon rund 2 000 Schritte mehr gehen mit einem deutlich niedrigeren Risiko einher.",
      wrong: [
        "Erst ab 10 000 Schritten ändert sich etwas, davor lohnt sich die Mühe noch nicht.",
        "Ab 60 spielt die Zahl der Schritte für das Sterberisiko überhaupt keine Rolle mehr.",
      ],
      explanation:
        "Am Anfang fällt die Kurve am steilsten. Ab 60 flacht sie bei etwa 6 000 bis 8 000 Schritten ab. Es ist ein beobachteter Zusammenhang.",
    },
    workshop: {
      kind: "classify",
      title: "Der Sprechtest",
      instruction: "Wie anstrengend ist es für die Person in der Szene?",
      categories: ["Leicht", "Mäßig anstrengend", "Sehr anstrengend"],
      entries: [
        {
          text: "Alex schlendert durch die Stadt und singt ein Lied mit.",
          target: 0,
          feedback: "Wer singen kann, bewegt sich leicht. Auch das ist besser als sitzen.",
        },
        {
          text: "Kim geht zügig zur Kita und erzählt dabei von der Arbeit. Singen ginge nicht mehr.",
          target: 1,
          feedback: "Sprechen ja, singen nein: mäßig anstrengend.",
        },
        {
          text: "Sam sprintet zum Bus und bringt danach nur einzelne Wörter heraus.",
          target: 2,
          feedback: "Nur noch einzelne Wörter: sehr anstrengend. Diese Minuten zählen ungefähr doppelt.",
        },
        {
          text: "Renate geht einen sanften Hügel hinauf und kann noch in ganzen Sätzen sprechen, aber nicht singen.",
          target: 1,
          feedback: "Für Renate ist das mäßig anstrengend, auch wenn es für andere leicht wäre.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam will die Uhr wegwerfen, weil sie nie grün wird. Erkläre mit der Schrittkurve, was der Anstieg von 3 500 auf 6 200 Schritte bedeutet, und schlage ein besseres Ziel vor.",
        hints: [
          "Wo fällt die Kurve am steilsten?",
          "Woher stammen die 10 000 Schritte?",
          "Womit sollte Sam die eigene Zahl vergleichen?",
        ],
        model:
          "Sam geht 2 700 Schritte mehr als vor einem Monat, und genau in diesem Bereich fällt die Kurve am steilsten. Menschen mit etwa 5 800 Schritten hatten ein deutlich niedrigeres Sterberisiko als Menschen mit 3 500. Das ist ein Zusammenhang und kein Beweis, aber ein guter Grund weiterzumachen. Die 10 000 stammen aus der Werbung. Sam kann das Ziel in der Uhr auf 7 000 stellen und nur mit den eigenen letzten Wochen vergleichen.",
        criteria: [
          "Du erkennst den Anstieg als Erfolg an.",
          "Du erklärst, dass 10 000 keine medizinische Grenze ist.",
          "Du schlägst ein Ziel vor, das an Sams bisherige Werte anknüpft.",
        ],
      },
      2: {
        prompt:
          "In deiner Firma soll eine Schritt-Challenge starten: Wer unter 10 000 bleibt, verliert Punkte. Eine Kollegin sitzt im Rollstuhl, ein Kollege fährt täglich Rad. Was schlägst du stattdessen vor?",
        hints: [
          "Welche Bewegung zählt eine Schrittzähler-Regel nicht mit?",
          "Für wen lohnt sich ein kleiner Zuwachs am meisten?",
          "Wie könnte jede Person mit sich selbst verglichen werden?",
        ],
        model:
          "Ich würde keine feste Zahl nehmen, denn 10 000 ist keine medizinische Grenze. Besser zählen Minuten, in denen man etwas außer Atem kommt, egal ob beim Gehen, auf dem Rad oder im Rollstuhl. Jede Person vergleicht sich mit der eigenen Woche davor, und niemand verliert Punkte. So haben auch die etwas davon, die sich bisher am wenigsten bewegen. Bei ihnen ist der Unterschied am größten. Wer nicht mitmachen will, muss keinen Grund nennen.",
        criteria: [
          "Du ersetzt die feste Schrittzahl durch ein Maß, das andere Bewegung mitzählt.",
          "Du vergleichst jede Person mit sich selbst.",
          "Du begründest, warum auch kleine Zuwächse zählen.",
        ],
      },
    },
  },
  {
    id: "sitzen-wege-snacks",
    lb: 2,
    title: "Weniger sitzen, kurz und kräftig",
    subtitle: "Gehpausen, Wege, Treppen und schwere Arbeit",
    intro:
      "Alex sitzt im Büro sieben Stunden am Tag. Toni läuft, hebt und lagert im Pflegedienst fast die ganze Schicht. Alex denkt, Toni habe den Sport schon bei der Arbeit erledigt. So einfach ist es nicht. Beide brauchen Bewegung, aber nicht dieselbe.",
    safetyFirst: true,
    safetyNotes: [STOP_NOTE],
    paragraphs: [
      {
        text: "Viel sitzen und sich wenig bewegen ging in großen Studien mit einem höheren Sterberisiko einher. Bei Menschen, die sich am meisten bewegten, etwa 60 bis 75 Minuten mäßig anstrengend am Tag, war dieser Unterschied nicht mehr zu sehen. So viel schaffen die wenigsten. Deshalb hilft beides: weniger sitzen und mehr bewegen.",
        claims: [
          {
            statement: "Langes Sitzen hing mit höherem Sterberisiko zusammen, bei den Aktivsten aber nicht mehr (über eine Million Menschen).",
            kind: "association",
            refs: ["ekelund-2016", "bull-2020"],
          },
          {
            statement: "Mehr Bewegung jeder Stärke und weniger Sitzen hingen mit einem niedrigeren Sterberisiko zusammen.",
            kind: "association",
            refs: ["ekelund-2019"],
          },
        ],
      },
      {
        text: "Kurze Gehpausen wirken noch am selben Tag. In sieben Versuchen, die je einen Tag dauerten, stieg der Blutzucker nach dem Essen weniger, wenn die Leute das Sitzen mit leichtem Gehen unterbrachen. Aufstehen half auch, aber weniger. In einem kleinen Versuch mit elf Personen schnitten fünf Minuten Gehen jede halbe Stunde beim Blutzucker am besten ab. Ob daraus über Jahre weniger Krankheit wird, haben diese Versuche nicht geprüft.",
        claims: [
          {
            statement: "Leichtes Gehen zwischendurch senkte den Blutzucker nach dem Essen stärker als Stehen (sieben Eintagesversuche).",
            kind: "experiment",
            refs: ["buffey-2022"],
          },
          {
            statement: "Fünf Minuten Gehen jede halbe Stunde senkten den Blutzucker nach dem Essen deutlich (elf Personen, ein Tag je Variante).",
            kind: "experiment",
            refs: ["duran-2023", "columbia-pausen"],
          },
        ],
      },
      {
        text: "Ein Steh-Sitz-Tisch verringert das Sitzen im Büro: in den ersten drei Monaten um rund 100 Minuten pro Arbeitstag, später um rund 57. Die Studien dazu sind aber von niedriger Qualität. Stehen ist auch noch kein Gehen. Nutze den Tisch als Anlass, dich zu bewegen, und nicht als Ersatz.",
        claims: [
          {
            statement: "Steh-Sitz-Tische verringerten das Sitzen um rund 100 Minuten pro Arbeitstag, nach drei bis zwölf Monaten um rund 57.",
            kind: "experiment",
            refs: ["shrestha-2018"],
          },
        ],
      },
      {
        text: "Wege und Treppen sind Bewegung ohne Extratermin. Wer mit dem Rad zur Arbeit fuhr, hatte in einer britischen Studie ein deutlich niedrigeres Sterberisiko als Menschen im Auto oder in der Bahn. Auch kurze, kräftige Einheiten von höchstens fünf Minuten bringen etwas: Untrainierte Erwachsene wurden damit in sechs Studien ausdauernder. Bei Blutdruck, Blutfetten und Körperfett zeigte sich kein deutlicher Effekt.",
        claims: [
          {
            statement: "Mit dem Rad zur Arbeit: 41 % niedrigeres Sterberisiko als mit Auto oder Bahn (rund 263 000 Menschen).",
            kind: "association",
            refs: ["celis-2017"],
          },
          {
            statement: "Bewegungshäppchen von höchstens fünf Minuten verbesserten die Ausdauer untrainierter Erwachsener (sechs Studien aus einer Übersicht mit elf).",
            kind: "experiment",
            refs: ["rodriguez-2026", "bmj-snacks"],
          },
          {
            statement: "Drei kurze, sehr anstrengende Momente im Alltag pro Tag gingen bei Menschen ohne Freizeitsport mit einem 38 bis 40 % niedrigeren Sterberisiko einher.",
            kind: "association",
            refs: ["stamatakis-2022"],
          },
        ],
      },
      {
        text: "Schwere Arbeit ist ein eigener Fall. Die WHO zählt Bewegung bei der Arbeit mit. In einer dänischen Studie hatten Menschen mit sehr schwerer körperlicher Arbeit trotzdem ein höheres Sterberisiko, Menschen mit viel Bewegung in der Freizeit ein niedrigeres. Als mögliche Gründe gelten einseitige und statische Belastung über Stunden und zu wenig Erholung. Für Toni heißt das: Erst Erholung, dann selbst gewählte Bewegung, die guttut.",
        claims: [
          {
            statement: "Sehr schwere Arbeit: 27 % höheres Sterberisiko. Viel Freizeitbewegung: 41 % niedrigeres (rund 104 000 Menschen).",
            kind: "association",
            refs: ["holtermann-2021"],
          },
          {
            statement: "Bewegung findet in der Freizeit, bei der Arbeit, im Haushalt und auf Wegen statt.",
            kind: "recommendation",
            refs: ["bull-2020"],
          },
        ],
      },
    ],
    takeaway:
      "Unterbrich langes Sitzen mit kurzen Gehpausen und mach Wege und Treppen zu Bewegung. Schwere Arbeit ersetzt keine freie Bewegung und keine Erholung.",
    figureId: "workday-bars",
    quiz: {
      question: "Alex steht jetzt am Steh-Sitz-Tisch und fragt, ob damit die Gehpausen erledigt sind. Was passt zu den Versuchen?",
      answer: "Nein, leichtes Gehen senkte den Blutzucker nach dem Essen stärker als Stehen.",
      wrong: [
        "Ja, denn Stehen senkte den Blutzucker nach dem Essen stärker als leichtes Gehen.",
        "Ja, denn wer steht, sammelt die gleichen Ausdauerminuten wie beim Gehen.",
      ],
      explanation:
        "Stehen half in den Versuchen ein wenig, Gehen mehr. Mäßig anstrengende Minuten sammelst du im Stehen nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Pause, Bewegung oder Erholung?",
      instruction: "Was hilft der Person in dieser Szene als Nächstes am meisten?",
      categories: ["Aufstehen und kurz gehen", "Zügige oder kräftige Bewegung einbauen", "Erst ausruhen"],
      entries: [
        {
          text: "Alex sitzt seit zwei Stunden in einer Videokonferenz.",
          target: 0,
          feedback: "Ein paar Minuten leichtes Gehen unterbrechen das Sitzen. Telefonate gehen oft auch im Gehen.",
        },
        {
          text: "Alex geht jede halbe Stunde kurz über den Flur, kommt aber die ganze Woche nie außer Atem.",
          target: 1,
          feedback: "Gehpausen sind gut. Für die Ausdauerminuten braucht es zusätzlich etwas, bei dem du nicht mehr singen könntest.",
        },
        {
          text: "Toni hat acht Stunden gehoben und gelagert und hat müde, schwere Beine.",
          target: 2,
          feedback: "Nach schwerer Arbeit fehlt vor allem Erholung. Freie Bewegung passt an einen anderen Tag.",
        },
        {
          text: "Sam hat keine Zeit für Sport, wohnt aber im vierten Stock und nimmt immer den Aufzug.",
          target: 1,
          feedback: "Vier Stockwerke zügig hinauf sind eine kurze, kräftige Einheit ohne Extratermin.",
        },
        {
          text: "Renate sitzt nach dem Mittagessen meist bis zum Kaffee im Sessel.",
          target: 0,
          feedback: "Gerade nach dem Essen senkt leichtes Gehen den Blutzucker. Zehn Minuten vor die Tür reichen für den Anfang.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex sitzt von 9 bis 17 Uhr mit einer Stunde Mittagspause und fährt mit der Bahn zur Arbeit. Baue in diesen Tag drei Dinge ein: Gehpausen, einen Weg und eine kurze kräftige Einheit.",
        hints: [
          "Wie oft kann Alex realistisch aufstehen, und wohin geht der Weg?",
          "Welcher Teil des Arbeitswegs lässt sich zu Fuß oder mit dem Rad machen?",
          "Wo gibt es im Alltag eine Treppe oder eine Steigung?",
        ],
        model:
          "Alex steht jede halbe oder ganze Stunde auf und holt Wasser oder geht beim Telefonieren umher. In der Mittagspause geht Alex 20 Minuten zügig um den Block, so dass Singen nicht mehr ginge. Morgens steigt Alex eine Haltestelle früher aus und geht den Rest zu Fuß. Die kurze kräftige Einheit sind die Treppen bis ins vierte Stockwerk, einmal zügig. Alex beginnt langsam und hört auf, wenn Druck in der Brust oder Schwindel auftritt.",
        criteria: [
          "Du nennst feste Anlässe für die Gehpausen.",
          "Du baust einen Weg und eine kurze kräftige Einheit ein.",
          "Mindestens ein Teil ist so anstrengend, dass Singen nicht mehr ginge.",
        ],
      },
      2: {
        prompt:
          "Alex sagt zu Toni: „Du brauchst keinen Sport, du läufst doch den ganzen Tag.“ Erkläre, warum das zu kurz greift, ohne Toni ein schlechtes Gewissen zu machen, und schlage eine passende Woche vor.",
        hints: [
          "Was unterscheidet Heben im Dienst von einer Radtour?",
          "Was zeigt die dänische Studie, und was zeigt sie nicht?",
          "Was braucht Toni nach einer schweren Schicht zuerst?",
        ],
        model:
          "Tonis Arbeit ist Bewegung und zählt auch dazu. Schweres Heben über Stunden ist aber etwas anderes als eine Radtour, bei der Toni Tempo und Pausen selbst bestimmt. In einer großen dänischen Studie hatten Menschen mit sehr schwerer Arbeit ein höheres Sterberisiko, Menschen mit viel Freizeitbewegung ein niedrigeres. Das beweist keine Ursache, auch andere Lebensumstände können dahinterstecken. Nach einer schweren Schicht ruht sich Toni zuerst aus. An zwei freien Tagen passt etwas, das Freude macht, zum Beispiel 30 Minuten Radfahren und ein paar Kräftigungsübungen. Auch der Arbeitgeber ist gefragt: Hilfsmittel zum Heben entlasten Toni jeden Tag.",
        criteria: [
          "Du erklärst den Unterschied zwischen schwerer Arbeit und freier Bewegung.",
          "Du nennst den Befund als Zusammenhang und nicht als Beweis.",
          "Dein Vorschlag beginnt mit Erholung und bleibt klein.",
        ],
      },
    },
  },
];
