import type { Lesson, SafetyNote } from "../model/types";
import { EXERTION_NOTES, STOP_NOTE } from "./lb2-bewegung";

/** The back emergency of the five notes on exertion: at once to the hospital, never "later today". */
export const BACK_NOTE: SafetyNote = EXERTION_NOTES.find((note) => note.title.startsWith("Rückenschmerz mit Taubheit"))!;

const NECK_NOTE: SafetyNote = {
  title: "Nackenschmerz mit diesen Zeichen: schnell in ärztliche Hände",
  body: "Lass dir sofort helfen, wenn du den Kopf nicht mehr zur Brust beugen kannst, wenn Kopfschmerz mit Übelkeit, Schwindel oder Lichtempfindlichkeit dazukommt, wenn ein Unfall vorausging oder wenn du Arm oder Finger schlecht bewegen, Urin oder Stuhl nicht halten kannst. Kommt eine Lähmung oder ein starker Kopfschmerz plötzlich, ruf die 112. Auch Fieber, ungeklärter Gewichtsverlust und Schmerzen, die in Ruhe gleich stark bleiben, gehören schnell abgeklärt. Dauerndes Kribbeln, oft eingeschlafene Hände oder Beine, schwache Beine oder einen unsicheren Gang lässt du ebenfalls ärztlich untersuchen.",
  refs: ["iqwig-nacken", "gbund-schlaganfall"],
};

/** Lernbereich 4 · Rücken & Gelenke (concept, section 5.3). */
export const LB4_LESSONS: readonly Lesson[] = [
  {
    id: "rueckenschmerz-verstehen",
    lb: 4,
    title: "Warum der Rücken schmerzt",
    subtitle: "Meist keine einzelne Ursache, meist wird es besser, Bilder erklären wenig",
    intro:
      "Alex hat seit drei Tagen Kreuzschmerzen und möchte ein MRT, um zu sehen, was kaputt ist. Der Wunsch ist verständlich. Meistens ist aber nichts kaputt, und ein Bild kann sogar mehr verwirren als helfen. Hier erfährst du, warum.",
    safetyFirst: true,
    safetyNotes: [BACK_NOTE],
    paragraphs: [
      {
        text: "Fast jeder Mensch hat irgendwann Schmerzen im unteren Rücken. Bei mehr als 85 % der Betroffenen findet sich keine eindeutige Ursache. Fachleute sprechen dann von unspezifischem Rückenschmerz. Eingebildet ist er nicht. Oft kommen mehrere Dinge zusammen, etwa wenig Bewegung, langes Sitzen, ungewohnt schwere Arbeit und Stress.",
        claims: [
          {
            statement: "Bei über 85 % der Menschen mit Rückenschmerzen lässt sich keine eindeutige Ursache finden, die WHO nennt rund 90 %.",
            kind: "association",
            refs: ["iqwig-kreuzschmerz", "who-kreuzschmerz"],
          },
        ],
      },
      {
        text: "Der Verlauf ist meist gut. In einer Auswertung mit gut 11 000 Personen gaben Menschen mit frischem Schmerz am Anfang im Schnitt 52 von 100 Punkten an. Nach sechs Wochen waren es 23, nach einem halben Jahr 12 und nach einem Jahr 6. Wer schon länger Schmerzen hatte, erholte sich langsamer: Nach einem Jahr waren es noch 23 Punkte.",
        claims: [
          {
            statement: "Mittlerer Schmerzwert bei frischem Kreuzschmerz: 52 am Anfang, 23 nach sechs Wochen, 6 nach einem Jahr (von 100).",
            kind: "association",
            refs: ["menezes-costa-2012"],
          },
        ],
      },
      {
        text: "Bilder zeigen Veränderungen, aber nicht den Schmerz. In 33 Studien wurden Menschen ganz ohne Rückenschmerzen untersucht. Abgenutzte Bandscheiben hatten 37 % der 20-Jährigen, 80 % der 50-Jährigen und 96 % der 80-Jährigen. Auch vorgewölbte Bandscheiben sind häufig. Solche Befunde gehören meist zum Älterwerden wie graue Haare.",
        claims: [
          {
            statement: "Abgenutzte Bandscheiben bei Menschen ohne Schmerzen: 37 % mit 20 Jahren, 80 % mit 50, 96 % mit 80 (33 Studien, 3 110 Personen).",
            kind: "association",
            refs: ["brinjikji-2015"],
          },
        ],
      },
      {
        text: "Deshalb raten Fachleute von Röntgen und MRT ab, solange nichts auf eine ernste Ursache hinweist. Ein auffälliges Bild kann zu unnötigen Behandlungen führen oder Angst machen. Wer dem eigenen Rücken nicht mehr traut, bewegt sich weniger, und das kann die Schmerzen verstärken. Bei Warnzeichen, nach einem Unfall oder wenn es über Wochen nicht besser wird, sieht das anders aus. Dann entscheidet die Praxis, welche Untersuchung hilft.",
        claims: [
          {
            statement: "Bei akutem oder wiederkehrendem Kreuzschmerz keine Bilder ohne Hinweis auf eine ernste Ursache.",
            kind: "recommendation",
            refs: ["degam-2026", "iqwig-kreuzschmerz"],
          },
        ],
      },
      {
        text: "Schmerz und Schaden sind zwei verschiedene Dinge. Unspezifischer Rückenschmerz bedeutet nicht, dass der Rücken verletzt ist. Du musst dich also vor Bewegung nicht fürchten.",
        claims: [
          {
            statement: "Unspezifischer Rückenschmerz heißt nicht, dass der Rücken verletzt ist. Angst vor Bewegung ist unnötig.",
            kind: "recommendation",
            refs: ["iqwig-kreuzschmerz", "iqwig-ruecken-bewegung"],
          },
        ],
      },
    ],
    takeaway:
      "Rückenschmerz hat meist keine einzelne Ursache und wird meist in Wochen besser. Abgenutzte Bandscheiben haben auch viele Menschen ohne Schmerzen. Ohne Warnzeichen brauchst du deshalb in der Regel kein Bild.",
    figureId: "disc-findings",
    quiz: {
      question: "Im Befund eines 50-Jährigen mit Rückenschmerz steht „abgenutzte Bandscheibe“. Was folgt daraus?",
      answer: "Wenig, denn das haben auch acht von zehn Gleichaltrigen ohne Schmerzen.",
      wrong: [
        "Die Bandscheibe ist der Auslöser und sollte bald operiert werden.",
        "Der Rücken ist verletzt und sollte ab jetzt möglichst wenig belastet werden.",
      ],
      explanation:
        "80 % der beschwerdefreien 50-Jährigen haben denselben Befund. Er erklärt den Schmerz also nicht. Ob mehr dahintersteckt, zeigen Beschwerden und Untersuchung.",
    },
    workshop: {
      kind: "classify",
      title: "Was sagt das über den Schmerz?",
      instruction: "Ordne zu, was die Beobachtung bedeutet.",
      categories: ["Kann zum Schmerz beitragen", "Meist normale Veränderung im Alter", "Warnzeichen, nicht abwarten"],
      entries: [
        {
          text: "Alex hat drei Wochen lang fast nur gesessen und viel Ärger im Büro gehabt.",
          target: 0,
          feedback: "Wenig Bewegung und Stress kommen oft zusammen, wenn der Rücken schmerzt.",
        },
        {
          text: "Ein 60-Jähriger ohne Beschwerden erfährt, dass seine Bandscheiben abgenutzt sind.",
          target: 1,
          feedback: "In diesem Alter haben das 88 % der Menschen ohne Schmerzen.",
        },
        {
          text: "Toni merkt neben den Kreuzschmerzen, dass die Haut am Gesäß taub ist.",
          target: 2,
          feedback: "Das kann ein Kauda-Syndrom sein. Toni muss sofort ins Krankenhaus.",
        },
        {
          text: "Kim hat am Wochenende zum ersten Mal seit Jahren Möbel geschleppt.",
          target: 0,
          feedback: "Ungewohnt schwere Arbeit ist ein häufiger Auslöser. Kaputt ist deshalb meist nichts.",
        },
        {
          text: "Eine 45-Jährige lässt sich vorsorglich untersuchen. Eine Bandscheibe ist leicht vorgewölbt.",
          target: 1,
          feedback: "Vorgewölbte Bandscheiben finden sich in diesem Alter bei etwa jedem zweiten Menschen ohne Schmerzen.",
        },
        {
          text: "Sam hat Rückenschmerzen, Fieber und Schüttelfrost.",
          target: 2,
          feedback: "Dahinter kann eine Infektion stecken. Das gehört schnell ärztlich abgeklärt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex, 36, hat seit drei Tagen Kreuzschmerzen, sonst nichts, und will unbedingt ein MRT. Erkläre Alex freundlich, warum die Praxis davon wahrscheinlich abrät und wann das anders wäre.",
        hints: [
          "Wie verläuft frischer Rückenschmerz meistens?",
          "Was zeigen Bilder bei Menschen ohne Schmerzen?",
          "Bei welchen Zeichen wäre eine Untersuchung wichtig?",
        ],
        model:
          "Ich verstehe, dass du wissen willst, was los ist. Frischer Rückenschmerz wird aber meist in Tagen bis Wochen besser. Ein MRT zeigt fast immer irgendetwas, denn schon mit 40 haben zwei von drei Menschen ohne Schmerzen abgenutzte Bandscheiben. Das würde dich beunruhigen und an der Behandlung nichts ändern. Anders ist es, wenn ein Bein gelähmt oder der Po taub ist oder wenn du die Blase nicht mehr spürst. Dann musst du sofort ins Krankenhaus. Mit Fieber oder nach einem Unfall lässt du es schnell abklären.",
        criteria: [
          "Du sagst, dass der Schmerz meist von selbst besser wird.",
          "Du erklärst, dass Bilder auch bei Gesunden Veränderungen zeigen.",
          "Du nennst mindestens ein Warnzeichen, bei dem sofort gehandelt wird.",
        ],
      },
      2: {
        prompt:
          "Eine Kollegin hat seit acht Monaten Rückenschmerzen. Sie sagt: „Die Ärztin findet nichts. Entweder bilde ich mir das ein oder sie übersieht etwas.“ Hilf ihr, das einzuordnen, ohne etwas zu versprechen.",
        hints: [
          "Was bedeutet es, wenn keine einzelne Ursache gefunden wird?",
          "Was kann zusammenwirken?",
          "Wie verläuft Schmerz, der schon länger dauert, und was bleibt wichtig?",
        ],
        model:
          "Du bildest dir das nicht ein. Bei den meisten Menschen mit Rückenschmerzen lässt sich keine einzelne Ursache finden, und der Schmerz ist trotzdem echt. Oft wirken mehrere Dinge zusammen, zum Beispiel wenig Bewegung, Belastung bei der Arbeit und Stress. Dass die Ärztin nichts Ernstes findet, ist eine gute Nachricht. Schmerz, der schon länger dauert, bessert sich im Schnitt langsamer, aber er bessert sich oft. Kommen neue Zeichen dazu, etwa Taubheit, Lähmung oder Fieber, geh sofort wieder hin.",
        criteria: [
          "Du nimmst den Schmerz ernst.",
          "Du erklärst, dass meist mehrere Dinge zusammenwirken.",
          "Du versprichst keine Heilung und nennst neue Warnzeichen.",
        ],
      },
    },
  },
  {
    id: "ruecken-aktiv-bleiben",
    lb: 4,
    title: "Aktiv bleiben, Warnzeichen kennen",
    subtitle: "Was bei Rückenschmerz hilft, was vorbeugt und wann du sofort losfährst",
    intro:
      "Kim hat sich beim Umzug den Rücken verrissen. Die Nachbarin rät zu drei Tagen Bettruhe, ein Kollege zum Stützgurt. Beides ist gut gemeint und hilft wenig. Hier lernst du, was besser ist und bei welchen Zeichen du nicht abwartest.",
    safetyFirst: true,
    safetyNotes: [BACK_NOTE, STOP_NOTE],
    paragraphs: [
      {
        text: "Bleib so aktiv, wie es geht. Bei frischem Schmerz ging es Menschen mit diesem Rat etwas besser als Menschen, die im Bett bleiben sollten. Der Unterschied war klein. Zog der Schmerz ins Bein, machte es kaum einen Unterschied. Schweres Heben lässt du ein paar Tage sein. Spazierengehen, leichter Alltag und Wärme sind in Ordnung.",
        claims: [
          {
            statement: "Der Rat, aktiv zu bleiben, half bei frischem Kreuzschmerz etwas mehr als Bettruhe (2 Studien, 401 Personen).",
            kind: "experiment",
            refs: ["dahm-2010"],
          },
          {
            statement: "Bei starkem akutem Schmerz vorübergehend nicht schwer heben, aber möglichst normal im Alltag bleiben.",
            kind: "recommendation",
            refs: ["iqwig-kreuzschmerz"],
          },
        ],
      },
      {
        text: "Hält der Schmerz länger als drei Monate an, gehört Bewegung zu den wirksamsten Mitteln. Mit Training sanken die Schmerzen um 15 von 100 Punkten stärker als ohne Behandlung, mit üblicher Versorgung oder mit Scheinbehandlung. Beim Zurechtkommen im Alltag war der Gewinn kleiner. Kräftigung, Pilates oder Yoga: Such dir aus, was du gern machst und durchhältst. Am Anfang kann der Schmerz kurz zunehmen.",
        claims: [
          {
            statement: "Training senkte lang anhaltenden Kreuzschmerz um 15 von 100 Punkten mehr als keine Behandlung, übliche Versorgung oder Scheinbehandlung.",
            kind: "experiment",
            refs: ["hayden-2021"],
          },
          {
            statement: "Bei lang anhaltendem Schmerz empfiehlt die WHO unter anderem Bewegungsprogramme und Aufklärung. Von Gurten und Opioiden rät sie ab.",
            kind: "recommendation",
            refs: ["who-rueckenleitlinie"],
          },
        ],
      },
      {
        text: "Vorbeugen kannst du mit Training. In einer Auswertung von 21 Studien sank das Risiko für eine neue Schmerzepisode mit Training um 35 %, mit Training und Aufklärung um 45 %. Aufklärung allein, Rückengurte und Einlagen halfen nicht erkennbar. Auch Gehen zählt: In einem Versuch mit 701 Personen kam der Schmerz mit einem betreuten Gehprogramm im Mittel erst nach 208 statt nach 112 Tagen zurück. Dafür hatten mehr Menschen Beschwerden an den Beinen, zum Beispiel an den Füßen.",
        claims: [
          {
            statement: "Neue Episoden: 45 % seltener mit Training und Aufklärung, 35 % seltener mit Training allein. Gurte, Einlagen und Aufklärung allein ohne erkennbaren Effekt.",
            kind: "experiment",
            refs: ["steffens-2016", "iqwig-ruecken-bewegung"],
          },
          {
            statement: "Ein betreutes Gehprogramm verlängerte die Zeit bis zur nächsten Episode von 112 auf 208 Tage (Median).",
            kind: "experiment",
            refs: ["pocovi-2024", "iqwig-ruecken-bewegung"],
          },
        ],
      },
      {
        text: "Manche Zeichen dulden keinen Aufschub. Sofort ins Krankenhaus gehörst du mit Taubheit im Genital- oder Gesäßbereich, mit neuen Störungen beim Wasserlassen oder Stuhlgang und mit einem Bein, das neu deutlich schwach oder gelähmt ist. Ein gequetschtes Nervenbündel, das Kauda-Syndrom, muss schnell entlastet werden. Es ist sehr selten und trifft im Jahr weniger als 3 von 100 000 Erwachsenen.",
        claims: [
          {
            statement: "Taubheit am Gesäß oder Genital, gestörte Blase oder gestörter Darm können ein Kauda-Syndrom anzeigen. Die Nerven müssen schnell operativ entlastet werden.",
            kind: "recommendation",
            refs: ["iqwig-ruecken"],
          },
        ],
      },
      {
        text: "Schnell in die Praxis führen Fieber, Schüttelfrost, Nachtschweiß, ungeklärter Gewichtsverlust, eine frühere Krebserkrankung oder ein Unfall. Mit Osteoporose reicht dafür schon ein kleiner Sturz oder ungünstiges Heben. Zieht der Schmerz bis unter das Knie oder in den Fuß und kribbelt es dort oder wird es taub, ist oft ein Nerv gereizt. Auch das lässt du untersuchen, bei starken Beschwerden sofort.",
        claims: [
          {
            statement: "Ausstrahlung bis in den Fuß mit Taubheit, Kribbeln oder Muskelschwäche gehört untersucht, starke Beschwerden oder Lähmungen sofort. Fieber, Nachtschweiß, Gewichtsverlust, früherer Krebs und Unfälle sind ebenfalls Warnzeichen.",
            kind: "recommendation",
            refs: ["iqwig-ruecken"],
          },
        ],
      },
      {
        text: "Ohne solche Zeichen darfst du abwarten und dich bewegen. In die Praxis gehst du, wenn der Schmerz stärker wird, nach einigen Wochen nicht nachlässt oder dich im Alltag stark einschränkt. Dort lässt sich auch klären, ob Physiotherapie oder ein Kurs passt. Schmerzmittel wie Ibuprofen sind nur für kurze Zeit gedacht, höchstens für zwei Wochen.",
        claims: [
          {
            statement: "Beschwerden, die nach Wochen nicht nachlassen oder schlimmer werden, können weitere Untersuchungen nötig machen. Schmerzmittel wie Ibuprofen höchstens zwei Wochen.",
            kind: "recommendation",
            refs: ["iqwig-kreuzschmerz", "iqwig-ruecken-bewegung"],
          },
        ],
      },
    ],
    takeaway:
      "Bleib mit Rückenschmerz so aktiv, wie es geht, und beug mit regelmäßigem Training vor. Bei Taubheit am Gesäß, gestörter Blase oder neu gelähmtem Bein fährst du sofort ins Krankenhaus oder rufst die 112. Mit Kribbeln oder Taubheit im Fuß gehst du in die Praxis.",
    figureId: "back-traffic-light",
    quiz: {
      question: "Kim hat seit gestern einen Hexenschuss ohne Warnzeichen. Was hilft am ehesten?",
      answer: "So normal wie möglich weitermachen und nur schweres Heben meiden.",
      wrong: [
        "Drei Tage im Bett bleiben und danach langsam wieder aufstehen.",
        "Einen Stützgurt tragen, bis der Schmerz ganz verschwunden ist.",
      ],
      explanation:
        "Aktivbleiben war in Studien leicht im Vorteil gegenüber Bettruhe. Gurte beugen nicht erkennbar vor, und die WHO rät bei lang anhaltendem Schmerz davon ab.",
    },
    workshop: {
      kind: "classify",
      title: "Welche Farbe hat die Ampel?",
      instruction: "Entscheide für jeden Fall, was jetzt richtig ist.",
      categories: ["Sofort ins Krankenhaus, sonst 112", "Schnell ärztlich abklären", "Aktiv bleiben und beobachten"],
      entries: [
        {
          text: "Toni hat Kreuzschmerzen und merkt seit heute nicht mehr, wann die Blase voll ist.",
          target: 0,
          feedback: "Das kann ein Kauda-Syndrom sein. Jede Stunde zählt, auch am Wochenende.",
        },
        {
          text: "Sams Rücken schmerzt, und seit dem Aufwachen lässt sich ein Bein kaum noch bewegen.",
          target: 0,
          feedback: "Eine neue Lähmung gehört sofort ins Krankenhaus.",
        },
        {
          text: "Renate hat neue Rückenschmerzen, dazu Fieber und Schüttelfrost.",
          target: 1,
          feedback: "Dahinter kann eine Infektion an der Wirbelsäule stecken. Renate wartet nicht ab.",
        },
        {
          text: "Eine Nachbarin hatte vor Jahren Krebs. Jetzt hat sie Rückenschmerzen und nimmt ungewollt ab.",
          target: 1,
          feedback: "Das kann harmlos sein, muss aber schnell untersucht werden.",
        },
        {
          text: "Kims Rückenschmerz zieht seit gestern bis in den Fuß, und die Zehen kribbeln.",
          target: 1,
          feedback: "Oft ist dann ein Nerv gereizt. Kim lässt das untersuchen. Wird das Bein schwach, fährt Kim sofort ins Krankenhaus.",
        },
        {
          text: "Alex hat seit zwei Tagen Kreuzschmerzen. Beim Gehen wird es etwas besser.",
          target: 2,
          feedback: "Keine Warnzeichen: Alex geht weiter zur Arbeit, steht öfter auf und geht spazieren.",
        },
        {
          text: "Kim hat nach dem Umzug einen Hexenschuss, aber kein Kribbeln und kein Fieber.",
          target: 2,
          feedback: "Kim hebt ein paar Tage nichts Schweres und bleibt sonst in Bewegung.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex hat zwei- bis dreimal im Jahr Rückenschmerzen und gerade keine Beschwerden. Plane eine normale Woche, die vorbeugt, und sag, worauf Alex verzichten kann.",
        hints: [
          "Was senkte in Studien das Risiko für neue Episoden?",
          "Welche Bewegung macht Alex vielleicht gern?",
          "Welche Hilfsmittel brachten nichts?",
        ],
        model:
          "Alex macht am Montag und am Donnerstag je eine Viertelstunde Krafttraining für Beine, Rücken und Bauch. An drei weiteren Tagen geht Alex zügig spazieren, zuerst 15 Minuten und jede Woche etwas länger. Alles, was Spaß macht und bleibt, ist gut, auch Yoga. Einen Rückengurt und Einlagen kann sich Alex sparen, denn sie beugten in Studien nicht erkennbar vor. Ganz verhindern lässt sich Rückenschmerz so nicht, er kommt aber seltener.",
        criteria: [
          "Dein Plan enthält regelmäßiges Training oder Gehen.",
          "Du nennst Gurt oder Einlagen als verzichtbar.",
          "Du versprichst nicht, dass der Schmerz nie wiederkommt.",
        ],
      },
      2: {
        prompt:
          "Renate ruft am Samstag an: „Mein Rücken tut seit zwei Tagen weh, und seit heute ist mein Po taub. Am Montag gehe ich in die Praxis.“ Was sagst du Renate?",
        hints: [
          "Was bedeutet Taubheit am Gesäß zusammen mit Rückenschmerz?",
          "Reicht die Praxis am Montag?",
          "Wie kommt Renate jetzt am schnellsten hin?",
        ],
        model:
          "Warte nicht bis Montag. Ein tauber Po bei Rückenschmerzen kann bedeuten, dass Nerven stark gequetscht sind. Das ist selten, muss aber sofort im Krankenhaus untersucht werden, sonst können Schäden bleiben. Ich komme jetzt und fahre dich in die Notaufnahme. Wenn wir nicht sofort loskommen, rufen wir die 112. Sag dort gleich, dass der Po taub ist, und ob beim Wasserlassen etwas anders ist.",
        criteria: [
          "Du rätst, sofort ins Krankenhaus zu fahren.",
          "Du nennst die 112, falls Renate nicht gleich hinkommt.",
          "Du erklärst kurz, warum Warten schaden kann.",
        ],
      },
    },
  },
  {
    id: "heben-tragen",
    lb: 4,
    title: "Lasten klug bewegen",
    subtitle: "Erst vermeiden, dann teilen, dann nah heran, und zuletzt die Technik",
    intro:
      "Toni hebt im Dienst Menschen und Material, Alex schleppt beim Umzug Bücherkisten. Beide haben gelernt: „Immer mit geradem Rücken!“ Dass diese Regel Schmerzen verhindert, ist nicht belegt. Stell dir deshalb zuerst drei andere Fragen: Muss ich das heben? Geht es leichter? Geht es näher?",
    safetyFirst: true,
    safetyNotes: [BACK_NOTE, STOP_NOTE],
    paragraphs: [
      {
        text: "Eine Last zieht nach unten. Wie stark sie am unteren Rücken dreht, hängt auch vom Abstand ab. Fachleute nennen das Lastmoment: Gewichtskraft mal waagerechter Abstand. Eine Kiste mit 15 kg wiegt rund 147 Newton. In 60 cm Abstand ergibt das 88 Newtonmeter, in 30 cm nur noch 44. Halber Abstand heißt halbes Lastmoment. Dein eigener Oberkörper kommt beim Bücken noch dazu.",
        claims: [
          {
            statement: "Gewicht, Abstand vom Körper, Drehen, Häufigkeit und Dauer sind Merkmale, aus denen sich eine Gefährdung ergeben kann.",
            kind: "law",
            refs: ["lasthandhabv-anhang"],
          },
          {
            statement: "Bei einer einzigen Versuchsperson sank der Druck in einer Bandscheibe mit 20 kg von 2,3 auf 1,1 Megapascal, wenn die Last nah am Körper war. In Musterregeln für Betriebe steht deshalb: Last körpernah heben.",
            kind: "experiment",
            refs: ["wilke-1999", "dguv-208-033"],
          },
        ],
      },
      {
        text: "Wer bei der Arbeit schwerer oder häufiger hebt, bekommt etwas öfter Rückenschmerzen. In acht Studien stieg die Chance dafür um 11 % je zehn Kilogramm und um 9 % je zehn Hebevorgänge am Tag. Das ist ein beobachteter Zusammenhang. Er spricht dafür, zuerst an Gewicht und Häufigkeit zu gehen.",
        claims: [
          {
            statement: "Chance für neuen Kreuzschmerz: 11 % höher je zehn Kilogramm und 9 % höher je zehn Hebevorgänge am Tag (8 Studien).",
            kind: "association",
            refs: ["coenen-2014", "who-kreuzschmerz"],
          },
        ],
      },
      {
        text: "Bei der Arbeit ist das keine Privatsache. Der Arbeitgeber muss gefährliches Heben von Hand zuerst vermeiden, durch andere Abläufe oder Hilfsmittel wie Lifter und Rollwagen. Geht das nicht, muss er die Arbeit beurteilen und die Gefährdung möglichst gering halten. Auch eine Unterweisung zum richtigen Umgang mit Lasten gehört dazu. Sie ersetzt das Vermeiden nicht. Fehlen Hilfsmittel, sprich mit der Leitung, dem Betriebs- oder Personalrat oder dem betriebsärztlichen Dienst.",
        claims: [
          {
            statement: "Der Arbeitgeber muss Heben von Hand, das den Rücken gefährdet, durch Organisation oder Hilfsmittel vermeiden. Ist das nicht möglich, muss er es beurteilen und die Gefährdung gering halten (§ 2 LasthandhabV).",
            kind: "law",
            refs: ["lasthandhabv-2"],
          },
          {
            statement: "In der Unterweisung muss der Arbeitgeber, soweit möglich, genaue Angaben zum sachgemäßen Umgang mit Lasten und zu den Gefahren machen (§ 4 LasthandhabV).",
            kind: "law",
            refs: ["lasthandhabv-4"],
          },
        ],
      },
      {
        text: "Und die Technik? „In die Knie gehen, Rücken gerade“ steht in vielen Betriebsanweisungen und ist nicht falsch. Dass solche Schulungen Rückenschmerzen verhindern, ließ sich aber nicht zeigen. Auch ein runder Rücken beim Heben war in Studien kein erkennbarer Risikofaktor, die Beweissicherheit ist allerdings niedrig. In einem Versuch mit 15 kg war der Druck auf die Lendenwirbel beim Bücken sogar kleiner als in der Hocke, die Scherkräfte waren meist größer. Welche Haltung besser schützt, ist damit offen. Mit Osteoporose ist mehr Vorsicht nötig: Dann kann schon ungünstiges Heben einen Wirbel brechen. Lass dir in diesem Fall zeigen, wie du Lasten bewegst.",
        claims: [
          {
            statement: "Schulungen zum Heben, auch mit Hilfsmitteln, senkten Rückenschmerzen nicht erkennbar (7 Studien, 19 317 Beschäftigte).",
            kind: "experiment",
            refs: ["verbeek-2011"],
          },
          {
            statement: "Eine stärker gebeugte Lendenwirbelsäule beim Heben war kein erkennbarer Risikofaktor (niedrige Beweissicherheit). Dazu passt, dass Schulungen zur Technik nichts Erkennbares änderten.",
            kind: "association",
            refs: ["saraceni-2020", "verbeek-2011"],
          },
          {
            statement: "15 kg vom Boden: beim Bücken weniger Druck als in der Hocke, aber meist mehr Scherkraft (30 Gesunde, Rechenmodell).",
            kind: "experiment",
            refs: ["vonarx-2021"],
          },
          {
            statement: "Bei geringerer Knochendichte kann es für einen Wirbelbruch reichen, einen schweren Gegenstand ungünstig zu heben.",
            kind: "recommendation",
            refs: ["iqwig-ruecken", "iqwig-osteoporose"],
          },
        ],
      },
      {
        text: "So gehst du vor: Prüf, ob die Last überhaupt gehoben werden muss. Nimm eine Sackkarre oder ein Rollbrett. Teil den Rest auf oder trag zu zweit. Räum den Weg frei, tritt nah heran und stell dich fest hin. Heb langsam, ohne Ruck, halt die Last nah am Körper und dreh dich mit den Füßen.",
        claims: [
          {
            statement: "Hilfsmittel benutzen, sonst zu mehreren heben. Fester Stand, körpernah, ohne Ruck und ohne Verdrehen.",
            kind: "recommendation",
            refs: ["dguv-208-033"],
          },
        ],
      },
    ],
    takeaway:
      "Vermeiden, rollen, teilen, nah heran: In dieser Reihenfolge gehst du vor. Halber Abstand bedeutet halbes Lastmoment. Dass eine bestimmte Rückenhaltung vor Schmerzen bewahrt, ist nicht belegt.",
    figureId: "lifting-order",
    lab: "lever-bench",
    quiz: {
      question: "Alex hält eine Kiste mit 15 kg in 60 cm Abstand. Was senkt das Lastmoment am stärksten?",
      answer: "Die Kiste auf 30 cm heranholen, dann halbiert es sich.",
      wrong: [
        "Zwei Kilogramm Bücher herausnehmen, dann halbiert es sich.",
        "Den Rücken beim Halten gerade machen, dann halbiert es sich.",
      ],
      explanation:
        "Lastmoment ist Gewichtskraft mal Abstand. Halber Abstand heißt halbes Lastmoment. Zwei Kilogramm weniger senken es nur um etwa 13 %, und die Form des Rückens kommt in der Rechnung nicht vor.",
    },
    workshop: {
      kind: "timeline",
      title: "Erst denken, dann heben",
      instruction: "Alex zieht um. Bring die Schritte in die Reihenfolge, in der Alex vorgehen sollte.",
      entries: [
        {
          text: "Alex sortiert aus, was gar nicht mit umziehen muss.",
          target: 0,
          feedback: "Was nicht gehoben wird, belastet niemanden.",
        },
        {
          text: "Alex leiht für den Rest eine Sackkarre und ein Rollbrett.",
          target: 1,
          feedback: "Rollen ist leichter als Tragen.",
        },
        {
          text: "Für die Treppe packt Alex kleine Kisten und trägt große zu zweit.",
          target: 2,
          feedback: "Wo nichts rollt, wird die Last geteilt.",
        },
        {
          text: "Alex räumt den Weg frei und tritt ganz nah an die Kiste heran.",
          target: 3,
          feedback: "Erst jetzt geht es ans Heben. Der Abstand entscheidet über das Lastmoment.",
        },
        {
          text: "Alex hebt langsam, hält die Kiste am Körper und dreht sich mit den Füßen.",
          target: 4,
          feedback: "Die Ausführung kommt zuletzt. Sie ist wichtig, ersetzt aber die Schritte davor nicht.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim will einen Getränkekasten mit 16 kg aus dem Kofferraum holen. Der Kasten steht ganz hinten, 60 cm von Kims Körper entfernt. Rechne das Lastmoment aus (1 kg ≈ 10 N) und zeig, wie Kim es halbiert.",
        hints: [
          "Wie viel Newton sind 16 kg ungefähr?",
          "Welchen Abstand setzt du in Meter ein?",
          "Was passiert, wenn der Kasten erst nach vorn gezogen wird?",
        ],
        model:
          "16 kg sind rund 160 N. In 60 cm Abstand ist das Lastmoment 160 N · 0,6 m = 96 Nm. Zieht Kim den Kasten zuerst bis an die Ladekante, ist er noch etwa 30 cm entfernt. Dann sind es 160 N · 0,3 m = 48 Nm, also genau die Hälfte. Noch weniger wird es, wenn Kim einen Teil der Flaschen einzeln trägt oder den Kasten mit jemandem zusammen nimmt.",
        criteria: [
          "Du rechnest mit rund 160 N und 0,6 m und kommst auf 96 Nm.",
          "Du halbierst den Abstand und kommst auf 48 Nm.",
          "Du nennst mindestens eine weitere Hilfe, zum Beispiel aufteilen oder zu zweit tragen.",
        ],
      },
      2: {
        prompt:
          "Tonis Leitung sagt: „Bei uns heben zu viele falsch. Deshalb gibt es jetzt eine Schulung ‚Rücken gerade‘ und keinen neuen Lifter.“ Schreib Toni eine sachliche Antwort.",
        hints: [
          "Was haben Studien zu Schulungen allein gezeigt?",
          "Womit muss der Arbeitgeber nach § 2 LasthandhabV anfangen?",
          "Wen kann Toni ansprechen?",
        ],
        model:
          "Eine Unterweisung zum Umgang mit Lasten ist sogar Pflicht (§ 4 der Lastenhandhabungsverordnung), sie reicht aber nicht. In sieben Studien mit mehr als 19 000 Beschäftigten hatten Geschulte ähnlich oft Rückenschmerzen wie andere. Nach § 2 derselben Verordnung muss der Arbeitgeber gefährliches Heben von Hand zuerst vermeiden, zum Beispiel mit einem Lifter. Erst wenn das nicht geht, wird die Arbeit beurteilt und die Gefährdung so klein wie möglich gehalten. Ich bitte deshalb darum, die Beurteilung für unsere Station anzusehen, und hole den Personalrat und die Betriebsärztin dazu.",
        criteria: [
          "Du sagst, dass Schulungen allein Rückenschmerz nicht erkennbar verhindern.",
          "Du nennst die Pflicht, Heben zuerst zu vermeiden, mit § 2 LasthandhabV.",
          "Du nennst eine Stelle im Betrieb, die Toni unterstützen kann.",
        ],
      },
    },
  },
  {
    id: "arbeitsplatz-gelenke",
    lb: 4,
    title: "Schreibtisch, Nacken, Knie",
    subtitle: "Haltung wechseln statt perfekt sitzen, Gelenke bewegen statt schonen",
    intro:
      "Alex hat einen teuren Bürostuhl gekauft und trotzdem Nackenschmerzen. Renate schont das Knie, seit die Praxis „Arthrose“ gesagt hat. Beide suchen die eine richtige Haltung oder die richtige Schonung. Besser ist für beide: öfter wechseln und gezielt bewegen.",
    safetyFirst: true,
    safetyNotes: [NECK_NOTE, STOP_NOTE],
    paragraphs: [
      {
        text: "Die eine richtige Sitzhaltung gibt es nicht. Ob bestimmte Haltungen Rückenschmerzen verursachen, ist unter Fachleuten nicht geklärt. Langes unbewegliches Sitzen kann aber Nacken und Schultern verspannen. Stell deshalb ein, was dir bequem ist, und wechsle oft: zurücklehnen, aufrecht sitzen, stehen, ein paar Schritte gehen.",
        claims: [
          {
            statement: "Langes Sitzen am Schreibtisch mit dauernd leicht angespannten Muskeln kann zu Schmerzen im Nacken führen. Oft ist keine eindeutige Ursache erkennbar.",
            kind: "recommendation",
            refs: ["iqwig-nacken"],
          },
          {
            statement: "Viele Übersichten fanden Zusammenhänge zwischen Haltungen und Kreuzschmerz. Ob die Haltung die Ursache ist, bleibt offen.",
            kind: "association",
            refs: ["swain-2020", "iqwig-kreuzschmerz"],
          },
        ],
      },
      {
        text: "Möbel und Zubehör helfen weniger, als die Werbung verspricht. Eine Unterarmauflage zusammen mit einer anderen Maus halbierte in zwei Studien das Risiko für Beschwerden an Nacken und Schulter etwa. Jede Maßnahme für sich brachte nichts Erkennbares, ebenso ein Steh-Sitz-Tisch in einer Studie. Zusätzliche Pausen verringerten Beschwerden leicht, allerdings mit sehr niedriger Beweissicherheit.",
        claims: [
          {
            statement: "Unterarmauflage und andere Maus zusammen: 48 % niedrigeres Risiko für Beschwerden an Nacken und Schulter (2 Studien). Einzeln kein klarer Unterschied.",
            kind: "experiment",
            refs: ["hoe-2018"],
          },
        ],
      },
      {
        text: "Dein Arbeitgeber muss dafür sorgen, dass Bildschirmarbeit durch andere Tätigkeiten oder regelmäßige Erholungszeiten unterbrochen wird. Für wechselnde Haltungen muss genug Platz sein. Leg also Wege, Telefonate und Ausdrucke zwischen lange Bildschirmphasen.",
        claims: [
          {
            statement: "Bildschirmarbeit muss durch andere Tätigkeiten oder regelmäßige Erholungszeiten unterbrochen werden, und für wechselnde Haltungen muss Raum sein (Anhang Nr. 6.1 ArbStättV).",
            kind: "law",
            refs: ["arbstaettv-anhang"],
          },
        ],
      },
      {
        text: "Frische Nackenschmerzen vergehen meist in ein bis zwei Wochen. Bleib in Bewegung und mach deinen Alltag weiter. Übungen für den Nacken können neuen Schmerzen vorbeugen. Auch hier helfen Röntgenbilder ohne Warnzeichen meist nicht weiter.",
        claims: [
          {
            statement: "Bei Nackenschmerz ohne Warnzeichen aktiv bleiben. Gezieltes Training kann vorbeugen, Bilder sind meist nicht nötig.",
            kind: "recommendation",
            refs: ["iqwig-nacken"],
          },
        ],
      },
      {
        text: "Knorpel nutzt sich nicht einfach ab wie ein Reifen. Er lebt vom Wechsel: Unter Last gibt er wie ein Schwamm Flüssigkeit ab, bei Entlastung nimmt er Nährstoffe auf. Bei Kniearthrose verringerte Training die Schmerzen um knapp 9 von 100 Punkten mehr als Scheinbehandlung oder bloße Zuwendung. Das ist ein kleiner Gewinn, und er ist nur für die Zeit gleich nach dem Training gut untersucht. Ist das Knie gerade geschwollen und entzündet, frag vorher in der Praxis.",
        claims: [
          {
            statement: "Training bei Kniearthrose: knapp 9 von 100 Punkten weniger Schmerz als mit Scheinbehandlung oder Zuwendung (28 Studien, niedrige Beweissicherheit).",
            kind: "experiment",
            refs: ["lawford-2024"],
          },
          {
            statement: "Arthrose-Knie zu schonen ist ein Irrtum: Bewegung kräftigt die Muskeln und versorgt den Knorpel.",
            kind: "recommendation",
            refs: ["iqwig-knie", "iqwig-knie-uebungen"],
          },
        ],
      },
      {
        text: "Dass Laufen die Knie kaputt macht, ist nicht belegt. In einer Übersicht mit 17 Studien hatten Laufende nicht häufiger Knieschmerzen als andere, und auf Röntgenbildern fanden mehrere Studien keinen klaren Unterschied. Ein Beweis, dass Laufen die Knie schützt, ist das nicht: Die Laufenden waren im Schnitt jünger, und wer schon Beschwerden hat, fängt oft gar nicht erst an.",
        claims: [
          {
            statement: "Laufende hatten nicht häufiger Knieschmerzen als andere. Mehrere Studien fanden im Röntgenbild keinen klaren Unterschied bei Kniearthrose (Übersicht mit 17 Studien, kurze Beobachtungszeit).",
            kind: "association",
            refs: ["dhillon-2023"],
          },
        ],
      },
    ],
    takeaway:
      "Am Schreibtisch zählt der Wechsel mehr als die eine Haltung. Nacken und Knie brauchen Bewegung, auch mit Arthrose. Ein geschwollenes, entzündetes Gelenk lässt du vorher ansehen.",
    figureId: "posture-switch",
    quiz: {
      question: "Renate hat Kniearthrose und will das Knie „nicht noch mehr abnutzen“. Was stimmt?",
      answer: "Knorpel braucht Bewegung. Gezieltes Training kann die Schmerzen lindern.",
      wrong: [
        "Knorpel verbraucht sich. Jede vermiedene Treppe verlängert seine Lebenszeit.",
        "Knorpel lässt sich mit Training neu aufbauen, bis die Arthrose weg ist.",
      ],
      explanation:
        "Knorpel wird beim Wechsel von Last und Entlastung versorgt. Training lindert die Schmerzen etwas. Heilen lässt sich Arthrose bisher nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Wechseln, trainieren oder abklären?",
      instruction: "Was hilft in jeder Szene zuerst?",
      categories: ["Haltung wechseln", "Gezielt trainieren", "Erst ärztlich abklären"],
      entries: [
        {
          text: "Alex sitzt seit zwei Stunden reglos vor dem Bildschirm und wird im Nacken steif.",
          target: 0,
          feedback: "Aufstehen, ein paar Schritte gehen, dann anders sitzen. Das kostet zwei Minuten.",
        },
        {
          text: "Renate hat seit Jahren Kniearthrose, das Knie ist nicht geschwollen. Die Kraft in den Beinen lässt nach.",
          target: 1,
          feedback: "Kräftigung ist bei Arthrose eine der wichtigsten Behandlungen.",
        },
        {
          text: "Toni kann seit heute den Kopf nicht mehr zur Brust beugen und hat starke Kopfschmerzen.",
          target: 2,
          feedback: "Ein steifer Nacken mit starken Kopfschmerzen kann ein Notfall sein. Toni wartet nicht und ruft die 112.",
        },
        {
          text: "Sams Knie ist seit gestern rot, dick und heiß.",
          target: 2,
          feedback: "Ein entzündetes, geschwollenes Gelenk wird erst angesehen und dann trainiert.",
        },
        {
          text: "Alex steht am neuen Steh-Sitz-Tisch und steht dort nun den ganzen Tag.",
          target: 0,
          feedback: "Auch dauerndes Stehen ist eine starre Haltung. Der Tisch hilft nur, wenn er oft verstellt wird.",
        },
        {
          text: "Kim hat alle paar Monate einen verspannten Nacken, gerade ist er schmerzfrei.",
          target: 1,
          feedback: "In der schmerzfreien Zeit können Übungen für den Nacken vorbeugen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex arbeitet acht Stunden am Bildschirm. Schreib einen Plan für eine Stunde mit mindestens drei verschiedenen Haltungen und nenne zwei Tätigkeiten, die Alex im Stehen oder Gehen erledigen kann.",
        hints: [
          "Welche Haltungen sind am Schreibtisch möglich?",
          "Welche Aufgaben brauchen keinen Bildschirm?",
          "Was sagt die Arbeitsstättenverordnung zu Unterbrechungen?",
        ],
        model:
          "Alex sitzt die ersten 25 Minuten aufrecht und tippt. Dann telefoniert Alex zehn Minuten im Stehen. Danach geht Alex fünf Minuten zum Drucker und holt Wasser. Die letzten 20 Minuten liest Alex zurückgelehnt. Telefonate und Wege zum Drucker gehen gut ohne Sitzen. Dass Bildschirmarbeit unterbrochen wird, muss auch der Arbeitgeber möglich machen. Welche der Haltungen die beste ist, muss Alex nicht wissen, denn der Wechsel zählt.",
        criteria: [
          "Dein Plan enthält mindestens drei Haltungen.",
          "Du nennst zwei Tätigkeiten für Stehen oder Gehen.",
          "Du suchst nicht nach der einen richtigen Haltung.",
        ],
      },
      2: {
        prompt:
          "Renates Bekannter sagt: „Mit Arthrose darfst du auf keinen Fall Kniebeugen machen, sonst ist der Knorpel bald ganz weg.“ Antworte ihm und nenne auch die Grenze, bei der Renate erst fragen sollte.",
        hints: [
          "Wie wird Knorpel versorgt?",
          "Wie groß war der Nutzen von Training bei Kniearthrose?",
          "Bei welchem Zustand des Knies fragt Renate vorher in der Praxis?",
        ],
        model:
          "Das hat man früher geglaubt. Heute weiß man: Knorpel braucht Bewegung, weil er dabei mit Nährstoffen versorgt wird. Passende Kräftigung schadet dem Gelenk nicht und kann die Schmerzen etwas lindern, im Schnitt um knapp 9 von 100 Punkten. Heilen kann sie die Arthrose nicht. Renate kann mit dem Aufstehen von einem hohen Stuhl beginnen und sich an der Lehne abstützen. Ist das Knie geschwollen, heiß oder stark entzündet, fragt Renate vorher in der Praxis.",
        criteria: [
          "Du erklärst, warum Knorpel Bewegung braucht.",
          "Du nennst den Nutzen, ohne Heilung zu versprechen.",
          "Du nennst das geschwollene oder entzündete Knie als Grenze.",
        ],
      },
    },
  },
];
