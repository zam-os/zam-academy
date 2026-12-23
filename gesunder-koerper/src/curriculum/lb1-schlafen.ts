import type { Lesson } from "../model/types";

/** Lernbereich 1 · Schlafen (concept, section 5.3). */
export const LB1_LESSONS: readonly Lesson[] = [
  {
    id: "schlafdruck-innere-uhr",
    lb: 1,
    title: "Schlafdruck und innere Uhr",
    subtitle: "Warum du nachmittags müde und abends wach bist",
    intro:
      "Alex steht sonntags spät auf, schläft am Nachmittag anderthalb Stunden auf dem Sofa und sitzt abends lange im hellen Wohnzimmer. Um 23 Uhr liegt Alex wach. Zwei Vorgänge erklären das: der Schlafdruck und die innere Uhr.",
    paragraphs: [
      {
        text: "Der Schlafdruck wächst, solange du wach bist, und sinkt, während du schläfst. Wer spät aufsteht, ist abends kürzer wach und hat weniger davon. Ein langes Nickerchen am späten Nachmittag baut einen Teil vorzeitig ab. Er fehlt dann beim Einschlafen.",
        claims: [
          {
            statement: "Der Schlafdruck steigt mit der Zeit, die du wach bist, und sinkt im Schlaf.",
            kind: "recommendation",
            refs: ["niosh-schlafdruck", "borbely-2016"],
          },
        ],
      },
      {
        text: "Die innere Uhr ist ein eigener Rhythmus im Körper. Sie hält dich tagsüber wach und macht dich nachts müde, egal wie lange du schon wach bist. Für eine Runde braucht sie von allein meist etwas länger als 24 Stunden. Deshalb muss sie jeden Tag neu gestellt werden, und der stärkste Zeitgeber ist Licht.",
        claims: [
          {
            statement: "Die innere Uhr läuft von allein meist etwas länger als 24 Stunden. Licht stellt sie täglich neu.",
            kind: "recommendation",
            refs: ["niosh-innere-uhr"],
          },
        ],
      },
      {
        text: "Zusammen erklären beide zwei bekannte Momente. Am Nachmittag lässt der Wachantrieb der Uhr etwas nach, während schon Schlafdruck da ist: Du wirst müde. Am Abend, einige Stunden vor deiner üblichen Schlafenszeit, erreicht der Wachantrieb noch einmal einen Höhepunkt. Wer genau dann schlafen will, liegt leicht wach.",
        claims: [
          {
            statement: "Am Nachmittag überwiegt der Schlafdruck, am frühen Abend hält die innere Uhr noch einmal wach.",
            kind: "recommendation",
            refs: ["niosh-nachmittag", "niosh-abendwach"],
          },
        ],
      },
      {
        text: "Licht verschiebt die Uhr in beide Richtungen. Helles Licht am Abend schiebt sie nach hinten, du wirst später müde. Licht am Morgen zieht sie nach vorn. In einem Laborversuch lasen Menschen abends entweder am leuchtenden E-Reader oder in einem gedruckten Buch. Mit dem E-Reader schliefen sie später ein, und ihre innere Uhr lief später.",
        claims: [
          {
            statement: "Licht am Abend verschiebt die Uhr nach hinten, Licht am Morgen nach vorn.",
            kind: "recommendation",
            refs: ["niosh-licht"],
          },
          {
            statement: "Lesen am leuchtenden E-Reader verzögerte das Einschlafen und die innere Uhr gegenüber einem gedruckten Buch.",
            kind: "experiment",
            refs: ["chang-2015"],
          },
        ],
      },
      {
        text: "Daraus folgt ein einfacher Plan: viel helles Licht am Tag, am besten draußen, und gedimmtes Licht in den letzten drei Stunden vor dem Schlafen. Ein Nickerchen legst du kurz in den frühen Nachmittag. Und steh an den meisten Tagen etwa zur gleichen Zeit auf. Menschen mit regelmäßigem Schlaf hatten in einer großen Studie ein niedrigeres Sterberisiko. Ob die Regelmäßigkeit der Grund war, bleibt offen.",
        claims: [
          {
            statement: "Fachleute empfehlen helles Licht am Tag und wenig Licht ab drei Stunden vor dem Schlafen.",
            kind: "recommendation",
            refs: ["brown-2022"],
          },
          {
            statement: "Ein Nickerchen am Nachmittag hob die geistige Leistung, vor allem in den zwei Stunden danach.",
            kind: "experiment",
            refs: ["dutheil-2021"],
          },
          {
            statement: "Menschen mit regelmäßigem Schlaf starben seltener früh (rund 61 000 Personen, 20 bis 48 % niedrigeres Risiko).",
            kind: "association",
            refs: ["windred-2024"],
          },
        ],
      },
    ],
    takeaway:
      "Schlafdruck wächst, solange du wach bist. Die innere Uhr folgt dem Licht. Steh etwa zur gleichen Zeit auf, hol dir morgens Licht, dimm es abends und leg ein Nickerchen kurz in den frühen Nachmittag.",
    figureId: "two-processes",
    lab: "sleep-model",
    quiz: {
      question: "Alex hat von 17:00 bis 18:30 Uhr geschlafen und liegt um 23 Uhr wach. Was erklärt das am besten?",
      answer: "Das lange Nickerchen hat einen Teil des Schlafdrucks schon am Nachmittag abgebaut.",
      wrong: [
        "Das lange Nickerchen hat die innere Uhr angehalten, sie läuft erst morgens weiter.",
        "Das lange Nickerchen hat den Schlafdruck so erhöht, dass er Alex nicht schlafen lässt.",
      ],
      explanation:
        "Schlafdruck sinkt in jedem Schlaf, auch auf dem Sofa. Nach 18:30 Uhr bleiben bis 23 Uhr nur viereinhalb Stunden, um neuen aufzubauen.",
    },
    workshop: {
      kind: "classify",
      title: "Was bewegt was?",
      instruction: "Ordne jeder Szene die wichtigste Wirkung zu.",
      categories: ["Mehr Schlafdruck am Abend", "Weniger Schlafdruck am Abend", "Die Uhr rückt nach vorn", "Die Uhr rückt nach hinten"],
      entries: [
        {
          text: "Alex steht um 7 statt um 10 Uhr auf und bleibt bis zum Abend wach.",
          target: 0,
          feedback: "Drei Stunden länger wach bedeuten am Abend mehr Schlafdruck.",
        },
        {
          text: "Renate nickt von 20 bis 21 Uhr vor dem Fernseher ein.",
          target: 1,
          feedback: "Auch dieser Schlaf baut Schlafdruck ab. Er fehlt später im Bett.",
        },
        {
          text: "Kim geht jeden Morgen gleich nach dem Aufstehen eine halbe Stunde draußen zur Kita.",
          target: 2,
          feedback: "Licht am Morgen zieht die innere Uhr nach vorn. Du wirst abends eher müde.",
        },
        {
          text: "Sam sitzt bis Mitternacht unter hellem Licht am Schreibtisch.",
          target: 3,
          feedback: "Helles Licht am Abend schiebt die innere Uhr nach hinten.",
        },
        {
          text: "Sam schläft am Sonntag von 16:30 bis 18:30 Uhr.",
          target: 1,
          feedback: "Zwei Stunden Schlaf am späten Nachmittag senken den Schlafdruck zur Schlafenszeit deutlich.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex sagt: „Montags schlafe ich immer schlecht ein, obwohl ich sonntags ausgeschlafen habe.“ Erkläre, was am Sonntag mit Schlafdruck und innerer Uhr passiert, und schlage zwei Änderungen vor.",
        hints: [
          "Wie lange war Alex bis zum Abend wach, wenn der Tag um 10 Uhr begann?",
          "Was macht helles Licht am späten Abend mit der Uhr?",
          "Welche Änderung wirkt auf den Schlafdruck, welche auf die Uhr?",
        ],
        model:
          "Wer am Sonntag bis 10 Uhr schläft, ist um 23 Uhr erst 13 Stunden wach. Es fehlt Schlafdruck. Kommt noch helles Licht am späten Abend dazu, rückt auch die innere Uhr nach hinten. Ich würde vorschlagen, sonntags höchstens etwas später aufzustehen als sonst und morgens nach draußen zu gehen. Abends dimmt Alex das Licht. Ein Nickerchen bleibt kurz und liegt am frühen Nachmittag.",
        criteria: [
          "Du erklärst, dass spätes Aufstehen den Schlafdruck am Abend verringert.",
          "Du erklärst, in welche Richtung Abendlicht die innere Uhr schiebt.",
          "Du nennst zwei Änderungen, die zu diesen Ursachen passen.",
        ],
      },
      2: {
        prompt:
          "Renate geht um 20:30 Uhr ins Bett, „um mehr Schlaf zu bekommen“, und liegt dann zwei Stunden wach. Um 17 Uhr legt Renate sich nach dem Kaffee noch einmal hin. Was erklärst du, und was könnte Renate ausprobieren?",
        hints: [
          "Was macht die innere Uhr einige Stunden vor der üblichen Schlafenszeit?",
          "Was bewirkt das Hinlegen um 17 Uhr?",
          "Zu welcher Tageszeit hilft Licht, die Uhr nach vorn zu ziehen?",
        ],
        model:
          "Um 20:30 Uhr hält die innere Uhr viele Menschen noch einmal besonders wach. Mehr Zeit im Bett heißt dann nicht mehr Schlaf. Dazu kommt, dass der Schlaf um 17 Uhr schon Schlafdruck abgebaut hat. Renate könnte das Nickerchen kurz halten und auf den frühen Nachmittag legen oder ganz weglassen und erst ins Bett gehen, wenn die Augen schwer werden. Morgens hilft ein Gang nach draußen. Bleibt der Schlaf über Wochen schlecht, spricht Renate in der Praxis darüber.",
        criteria: [
          "Du erklärst, warum sehr frühes Zubettgehen oft nicht zu mehr Schlaf führt.",
          "Du nennst die Wirkung des späten Nickerchens auf den Schlafdruck.",
          "Du schlägst eine passende Änderung für den Tag oder den Abend vor.",
        ],
      },
    },
  },
  {
    id: "schlafbedarf-schlafmythen",
    lb: 1,
    title: "Genug Schlaf, weniger Mythen",
    subtitle: "Sieben Stunden sind ein Mittelwert, keine Pflicht",
    intro:
      "Renate, 67, schläft sechs Stunden, ist tagsüber munter und macht sich trotzdem Sorgen. Sam, 35, schläft unter der Woche auch sechs Stunden, schläft am Wochenende lange nach und sagt: „Daran habe ich mich gewöhnt.“ Beide schlafen gleich lang. Wahrscheinlich fehlt nur einem von beiden Schlaf.",
    paragraphs: [
      {
        text: "Niemand muss acht Stunden schlafen. Mit etwa 40 Jahren schlafen Erwachsene im Mittel rund sieben Stunden, zwischen 55 und 60 rund sechseinhalb und gesunde 80-Jährige rund sechs. Das sind Durchschnittswerte, und der Bedarf ist verschieden. Mehr sagt der Tag danach: Bist du überwiegend ausgeruht und wach?",
        claims: [
          {
            statement: "Mit etwa 40 schlafen Menschen im Schnitt sieben Stunden, im Alter weniger. Der Bedarf ist verschieden.",
            kind: "association",
            refs: ["iqwig-schlafdauer"],
          },
        ],
      },
      {
        text: "In Beobachtungsstudien war das Sterberisiko bei ungefähr sieben Stunden am niedrigsten. Wer deutlich kürzer oder länger schlief, hatte ein höheres. Das beweist keine Ursache, denn auch Krankheiten können den Schlaf verkürzen oder verlängern.",
        claims: [
          {
            statement: "Bei etwa sieben Stunden Schlaf war das Sterberisiko am niedrigsten, darunter und darüber höher.",
            kind: "association",
            refs: ["yin-2017"],
          },
        ],
      },
      {
        text: "Schlafmangel schleicht sich an. In einem Laborversuch durften gesunde Erwachsene zwei Wochen lang nur vier oder sechs Stunden im Bett verbringen. Aufmerksamkeit und Denken wurden von Tag zu Tag schlechter. Schläfriger fühlten sich die Leute nach den ersten Tagen aber kaum noch. Auf dein Gefühl kannst du dich hier also nicht verlassen.",
        claims: [
          {
            statement: "Bei sechs Stunden Bettzeit oder weniger sank die Leistung zwei Wochen lang weiter, ohne dass es die Leute deutlich merkten.",
            kind: "experiment",
            refs: ["vandongen-2003"],
          },
          {
            statement: "Übermüdete Menschen schätzen oft falsch ein, wie stark ihre Leistung nachlässt.",
            kind: "recommendation",
            refs: ["niosh-irrtuemer"],
          },
        ],
      },
      {
        text: "Schlaftipps sind unterschiedlich gut geprüft. In einer Übersicht halfen eine warme Dusche oder ein warmes Bad ein bis zwei Stunden vor dem Schlafen beim Einschlafen. Das Institut IQWiG hält den Nutzen solcher Hausmittel trotzdem für unklar. Sport am Abend störte den Schlaf im Allgemeinen nicht; nur sehr anstrengende Einheiten in der letzten Stunde davor können es. Viele andere Regeln klingen vernünftig, sind für Menschen ohne Schlafstörung aber kaum direkt geprüft. Probiere sie aus und behalte, was dir hilft.",
        claims: [
          {
            statement: "Warm duschen oder baden, ein bis zwei Stunden vor dem Schlafen, verkürzte in einer Übersicht die Zeit bis zum Einschlafen. Das IQWiG hält den Nutzen für unklar.",
            kind: "experiment",
            refs: ["haghayegh-2019", "sciencedaily-warmbad", "iqwig-schlaftipps"],
          },
          {
            statement: "Sport am Abend stört den Schlaf im Allgemeinen nicht. Sehr intensives Training in der letzten Stunde kann es.",
            kind: "experiment",
            refs: ["stutz-2019"],
          },
          {
            statement: "Ob einzelne Schlafregeln bei Menschen ohne Schlafstörung wirken, ist weitgehend ungeprüft.",
            kind: "recommendation",
            refs: ["irish-2015", "iqwig-schlaftipps"],
          },
        ],
      },
      {
        text: "Schlafuhren schätzen deinen Schlaf, vor allem aus Bewegung und Puls. Manche Menschen machen sich wegen der Werte Sorgen und jagen dem perfekten Schlaf hinterher. Fühlst du dich tagsüber gut, ist ein schlechter Wert auf der Uhr kein Grund zur Sorge. Fühlst du dich schlecht, zählt das mehr als ein guter Wert.",
        claims: [
          {
            statement: "Fachleute beschreiben Menschen, die wegen der Werte ihrer Schlafuhr Hilfe suchen und nach perfektem Schlaf streben.",
            kind: "association",
            refs: ["baron-2017"],
          },
        ],
      },
    ],
    takeaway:
      "Ungefähr sieben Stunden sind ein Mittelwert. Entscheidend ist, ob du tagsüber wach bist. An zu wenig Schlaf gewöhnst du dich nicht, du merkst den Mangel nur schlechter.",
    figureId: "tip-evidence",
    quiz: {
      question: "Sam schläft seit zwei Wochen sechs Stunden und sagt: „Daran habe ich mich gewöhnt.“ Was zeigte der Laborversuch?",
      answer: "Die Leistung sank weiter, obwohl sich die Leute kaum noch schläfriger fühlten.",
      wrong: [
        "Die Leistung erholte sich nach einer Woche, obwohl alle weiter kurz schliefen.",
        "Die Leistung blieb gleich, aber die Leute fühlten sich jeden Tag schläfriger.",
      ],
      explanation:
        "Bei vier und bei sechs Stunden Bettzeit wurden die Ergebnisse zwei Wochen lang schlechter. Das Gefühl der Schläfrigkeit stieg nach den ersten Tagen kaum noch.",
    },
    workshop: {
      kind: "classify",
      title: "Geprüft, plausibel oder falsch?",
      instruction: "Sortiere die Sätze danach, wie gut sie belegt sind.",
      categories: ["In Versuchen geprüft", "Klingt gut, kaum geprüft", "Stimmt so nicht"],
      entries: [
        {
          text: "Eine warme Dusche ein bis zwei Stunden vor dem Schlafen kann beim Einschlafen helfen.",
          target: 0,
          feedback: "Eine Übersicht mit 13 auswertbaren Studien fand das. Sicher ist es nicht: Das IQWiG hält den Nutzen für unklar.",
        },
        {
          text: "Wer am leuchtenden E-Reader liest, schläft später ein als mit einem gedruckten Buch.",
          target: 0,
          feedback: "Das hat ein Laborversuch direkt verglichen.",
        },
        {
          text: "Ein festes Abendritual macht gesunden Schlaf bei allen besser.",
          target: 1,
          feedback: "Ein Ritual schadet nicht und kann dir guttun. Welche Gewohnheit am meisten bringt, lässt sich aus der Forschung nicht ableiten.",
        },
        {
          text: "Jeder Erwachsene braucht acht Stunden Schlaf.",
          target: 2,
          feedback: "Der Bedarf ist verschieden. Mit etwa 40 sind sieben Stunden der Durchschnitt, im Alter sind es weniger.",
        },
        {
          text: "Nach zwei Wochen mit sechs Stunden hat sich der Körper daran gewöhnt.",
          target: 2,
          feedback: "Die Leistung sank im Versuch weiter. Nur das Gefühl der Schläfrigkeit stieg kaum noch.",
        },
        {
          text: "Jede Bewegung am Abend verdirbt den Schlaf.",
          target: 2,
          feedback: "In 23 Studien störte Sport am Abend den Schlaf im Allgemeinen nicht. Vorsicht gilt nur bei sehr harten Einheiten kurz vor dem Schlafen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renate und Sam schlafen beide sechs Stunden. Erkläre, warum sich nur Sam über den Schlaf Gedanken machen sollte, und nenne zwei Beobachtungen, die dafür sprechen.",
        hints: [
          "Was sagt der Tag danach über den Schlafbedarf?",
          "Wie verändert sich die Schlafdauer im Alter?",
          "Was bedeutet es, wenn jemand am Wochenende lange nachschläft?",
        ],
        model:
          "Renate ist 67 und tagsüber munter. In diesem Alter schlafen viele gesunde Menschen nur sechs bis sechseinhalb Stunden. Sam ist 35 und schläft am Wochenende lange nach. Das spricht dafür, dass unter der Woche Schlaf fehlt. Dass Sam sich daran gewöhnt fühlt, hilft nicht weiter: Im Laborversuch wurde die Leistung schlechter, ohne dass die Leute es deutlich merkten. Sam könnte zwei Wochen lang eine halbe Stunde früher ins Bett gehen und schauen, ob die Tage leichter werden.",
        criteria: [
          "Du beurteilst den Schlaf nach dem Tag und nicht nur nach der Stundenzahl.",
          "Du berücksichtigst das Alter von Renate.",
          "Du erklärst, warum Sams Gefühl der Gewöhnung täuschen kann.",
        ],
      },
      2: {
        prompt:
          "Kim liest: „Mit diesen zehn Regeln schläfst du garantiert perfekt.“ Darunter stehen acht Stunden Schlaf, kein Sport nach 18 Uhr, warm duschen und eine Schlafuhr. Prüfe jeden Punkt in einem Satz und sag Kim, was davon übrig bleibt.",
        hints: [
          "Welche Regel ist nur ein Durchschnitt?",
          "Was sagen Versuche zu Sport am Abend und zur warmen Dusche?",
          "Was kann eine Schlafuhr und was nicht?",
        ],
        model:
          "Acht Stunden sind keine Pflicht, der Bedarf ist verschieden. Sport nach 18 Uhr stört den Schlaf im Allgemeinen nicht, nur sehr hartes Training in der letzten Stunde davor kann es. Warm duschen ein bis zwei Stunden vor dem Schlafen half in einer Übersicht beim Einschlafen, ganz gesichert ist das nicht. Eine Schlafuhr schätzt den Schlaf nur, und ihr Wert sagt weniger als das eigene Befinden am Tag. Garantiert ist nichts davon. Kim kann die Dusche ausprobieren und behalten, was hilft.",
        criteria: [
          "Du trennst geprüfte Tipps von bloßen Behauptungen.",
          "Du korrigierst mindestens eine falsche Regel mit einer Begründung.",
          "Du versprichst Kim keinen sicheren Erfolg.",
        ],
      },
    },
  },
  {
    id: "schlafprobleme-hilfe",
    lb: 1,
    title: "Wenn Schlaf zum Problem wird",
    subtitle: "Insomnie, Schlafapnoe und was zuerst empfohlen wird",
    intro:
      "Kim schläft seit drei Monaten schlecht. Eine Freundin rät zu strengeren Schlafregeln, ein Kollege zu Tabletten. Beide meinen es gut. Fachleute empfehlen als Erstes etwas anderes: eine besondere Form der Verhaltenstherapie, kurz KVT-I.",
    paragraphs: [
      {
        text: "Zeitweise schlecht zu schlafen ist normal: Etwa jeder dritte Mensch kennt das. Von einer Schlafstörung (Insomnie) spricht man, wenn jemand über mehr als einen Monat in mindestens drei Nächten pro Woche schlecht schläft und das den Tag belastet. Das betrifft etwa 6 von 100 Menschen in Deutschland. Ob es bei dir so ist, klärt die Praxis und nicht diese App.",
        claims: [
          {
            statement: "Etwa jeder dritte Mensch hat zeitweise Schlafprobleme.",
            kind: "association",
            refs: ["iqwig-schlaftipps"],
          },
          {
            statement: "Kennzeichen einer Schlafstörung: mindestens drei schlechte Nächte pro Woche, länger als einen Monat, mit Folgen am Tag.",
            kind: "recommendation",
            refs: ["iqwig-kvt"],
          },
        ],
      },
      {
        text: "Erste Wahl bei Erwachsenen ist die kognitive Verhaltenstherapie für Insomnie, KVT-I. Sie dauert oft vier bis sechs Wochen mit etwa einer Sitzung pro Woche und geht auch in der Gruppe oder digital. Du lernst zum Beispiel, das Bett wieder mit Schlafen zu verbinden, und änderst Gewohnheiten und Gedanken, die dich wach halten. Die Zeit im Bett wird dabei manchmal eine Weile verkürzt. Wie viel kürzer, legst du mit der Fachperson fest.",
        claims: [
          {
            statement: "KVT-I ist bei Erwachsenen die Behandlung, die Leitlinien als Erstes empfehlen.",
            kind: "recommendation",
            refs: ["riemann-2023", "edinger-2021"],
          },
          {
            statement: "Mit KVT-I gingen die Beschwerden in 87 Studien deutlich zurück. Die Schlafdauer stieg nur wenig.",
            kind: "experiment",
            refs: ["vanstraten-2018", "iqwig-kvt"],
          },
        ],
      },
      {
        text: "Schlafregeln wie „kühl, dunkel, kein Handy“ sind sinnvoll, reichen bei einer Schlafstörung aber nicht. Eine Leitlinie aus den USA rät davon ab, sie als einzige Behandlung einzusetzen. Wer nach Monaten noch schlecht schläft, hat also nicht zu wenig Disziplin, sondern braucht eine Behandlung.",
        claims: [
          {
            statement: "Schlafregeln allein werden zur Behandlung einer Schlafstörung nicht empfohlen.",
            kind: "recommendation",
            refs: ["edinger-2021"],
          },
        ],
      },
      {
        text: "Benzodiazepine und Z-Substanzen sind verschreibungspflichtige Schlafmittel. Sie können kurz helfen, machen aber schnell abhängig. Bei älteren Menschen steigt die Sturzgefahr. Empfohlen werden sie höchstens für vier Wochen, das langsame Absetzen eingerechnet. Wer sie schon länger nimmt, setzt sie nicht plötzlich ab, sondern senkt die Dosis Schritt für Schritt mit ärztlicher Hilfe. Für andere verschriebene Mittel können andere Zeiten gelten, frag in der Praxis nach. Für pflanzliche Mittel fehlen aussagekräftige Studien.",
        claims: [
          {
            statement: "Benzodiazepine und Z-Substanzen höchstens vier Wochen nehmen, das Absetzen eingerechnet, und schrittweise absetzen.",
            kind: "recommendation",
            refs: ["iqwig-absetzen", "riemann-2023"],
          },
          {
            statement: "Benzodiazepine und Z-Substanzen können abhängig machen und bei Älteren die Sturzgefahr erhöhen. Pflanzliche Mittel sind nicht belegt.",
            kind: "recommendation",
            refs: ["iqwig-schlafmittel"],
          },
        ],
      },
      {
        text: "Schnarchen allein ist harmlos. Setzt der Atem dabei aber immer wieder für mehr als zehn Sekunden aus und bist du tagsüber sehr müde, kann eine Schlafapnoe dahinterstecken. Dann hilft es zu erzählen, was andere nachts hören. Schlafmittel sind hier besonders heikel, denn sie können die Atemaussetzer verstärken. Eine Schätzung kommt weltweit auf fast eine Milliarde Betroffene zwischen 30 und 69 Jahren. Bezahlt hat sie ein Hersteller von Schlafapnoe-Geräten.",
        claims: [
          {
            statement: "Atemaussetzer und Müdigkeit am Tag sprechen für eine Schlafapnoe. Schlafmittel können sie verstärken.",
            kind: "recommendation",
            refs: ["iqwig-schlafapnoe"],
          },
          {
            statement: "Geschätzt 936 Millionen Menschen zwischen 30 und 69 haben eine Schlafapnoe (vom Gerätehersteller ResMed bezahlt).",
            kind: "association",
            refs: ["benjafield-2019"],
          },
        ],
      },
    ],
    takeaway:
      "Länger als einen Monat schlechter Schlaf mit schweren Tagen oder Schnarchen mit Atempausen: Mach einen Termin in der Praxis und frag nach KVT-I. Schlafmittel sind höchstens kurz eine Hilfe, und nach längerer Zeit setzt du sie nie plötzlich ab.",
    safetyFirst: true,
    safetyNotes: [
      {
        title: "Du kämpfst am Steuer gegen den Schlaf?",
        body: "Halte sofort an einem sicheren Ort an. Mach 10 bis 20 Minuten Kurzschlaf und fahr nicht weiter, solange du schläfrig bist. Offenes Fenster, laute Musik und Kaffee ersetzen den Schlaf nicht. Passiert dir das öfter, lass es in der Praxis abklären. Ausführlich steht das im Paket „Trägheit besiegen & echte Erholung“.",
        refs: ["runter-vom-gas", "iqwig-schlafapnoe"],
      },
      {
        title: "Wann du einen Termin in der Praxis machst",
        body: "Lautes Schnarchen mit Atempausen und starker Müdigkeit am Tag, oder Schlafprobleme über mehr als einen Monat: Mach einen Termin in der Hausarztpraxis. Verschriebene Schlafmittel setzt du nach längerer Zeit nicht plötzlich ab, sondern besprichst das dort.",
        refs: ["iqwig-schlafapnoe", "iqwig-kvt", "iqwig-absetzen"],
      },
    ],
    figureId: "help-path",
    lab: "sleep-guide",
    quiz: {
      question: "Kim schläft seit drei Monaten in vier Nächten pro Woche schlecht und ist tagsüber erschöpft. Was empfehlen Leitlinien zuerst?",
      answer: "Eine kognitive Verhaltenstherapie für Insomnie, auf die Kim die Praxis anspricht.",
      wrong: [
        "Ein verschriebenes Schlafmittel, das Kim jeden Abend für einige Monate einnimmt.",
        "Strengere Regeln für Licht, Handy und Zimmer, bis der Schlaf von allein wiederkommt.",
      ],
      explanation:
        "KVT-I ist erste Wahl. Benzodiazepine und Z-Substanzen sollen höchstens vier Wochen genommen werden, und Schlafregeln allein reichen bei einer Schlafstörung nicht.",
    },
    workshop: {
      kind: "timeline",
      title: "Kims Weg zu besserem Schlaf",
      instruction: "Bring die Schritte in eine sinnvolle Reihenfolge.",
      entries: [
        {
          text: "Kim merkt: Seit mehr als einem Monat sind mindestens drei Nächte pro Woche schlecht, und die Tage sind schwer.",
          target: 0,
          feedback: "Dauer und Häufigkeit unterscheiden ein paar schlechte Nächte von einer möglichen Schlafstörung.",
        },
        {
          text: "Kim macht einen Termin in der Hausarztpraxis und beschreibt Nächte und Tage.",
          target: 1,
          feedback: "Die Praxis klärt, ob etwas anderes hinter dem schlechten Schlaf steckt.",
        },
        {
          text: "Kim fragt im Gespräch ausdrücklich nach einer KVT-I, vor Ort oder digital.",
          target: 2,
          feedback: "KVT-I ist erste Wahl. Danach zu fragen lohnt sich.",
        },
        {
          text: "Kim übt einige Wochen lang mit Begleitung neue Schlafgewohnheiten ein.",
          target: 3,
          feedback: "Oft dauert die Therapie vier bis sechs Wochen, manchmal länger.",
        },
        {
          text: "Kim prüft mit der Fachperson, was sich verbessert hat und wie es weitergeht.",
          target: 4,
          feedback: "Erst nach einigen Wochen lässt sich sagen, ob die Behandlung wirkt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ein Kollege sagt zu Kim: „Lass dir doch einfach Tabletten geben.“ Erkläre, warum das meist nicht die erste Wahl ist und was Kim in der Praxis stattdessen fragen kann.",
        hints: [
          "Wie lange sollen Benzodiazepine und Z-Substanzen höchstens genommen werden?",
          "Welche Nachteile haben sie?",
          "Wie heißt die Behandlung, die Leitlinien zuerst empfehlen?",
        ],
        model:
          "Benzodiazepine und Z-Substanzen können ein paar Nächte erleichtern, machen aber schnell abhängig. Deshalb sollen sie höchstens vier Wochen genommen werden, das Absetzen eingerechnet. Gegen drei Monate schlechten Schlaf sind sie keine Lösung. Auch bei anderen Mitteln entscheidet die Praxis, ob und wie lange sie passen. Kim kann fragen: „Kommt für mich eine kognitive Verhaltenstherapie für Insomnie infrage, vor Ort oder digital?“ Diese Behandlung empfehlen Leitlinien zuerst.",
        criteria: [
          "Du nennst die kurze Einnahmedauer von Benzodiazepinen und Z-Substanzen.",
          "Du nennst mindestens einen Nachteil wie Abhängigkeit oder Sturzgefahr.",
          "Du formulierst eine Frage nach KVT-I.",
        ],
      },
      2: {
        prompt:
          "Alex hört nachts, wie Sam laut schnarcht und der Atem immer wieder aussetzt. Sam nickt tagsüber am Schreibtisch ein und findet das normal. Wie sprichst du Sam an, und was sollte vor der nächsten Autofahrt geklärt sein?",
        hints: [
          "Welche zwei Zeichen zusammen sprechen für eine Schlafapnoe?",
          "Was sollte Sam in der Praxis erzählen?",
          "Was tut jemand, der am Steuer schläfrig wird?",
        ],
        model:
          "Ich würde Sam sagen: „Nachts setzt dein Atem immer wieder aus, und tagsüber schläfst du ein. Das kann eine Schlafapnoe sein. Bitte mach einen Termin.“ Alex kann mitkommen oder aufschreiben, was nachts zu hören ist. Ob es wirklich eine Schlafapnoe ist, klärt die Praxis. Bis dahin setzt sich Sam nicht schläfrig ans Steuer. Wird Sam unterwegs müde, hält Sam sofort sicher an.",
        criteria: [
          "Du verbindest Atempausen mit der Müdigkeit am Tag.",
          "Du stellst keine Diagnose, sondern rätst zu einem Termin.",
          "Du denkst an die Gefahr beim Autofahren.",
        ],
      },
    },
  },
  {
    id: "schlaf-schichtdienst",
    lb: 1,
    title: "Schlafen im Schichtdienst",
    subtitle: "Heimweg, Schlafraum, Licht und deine Rechte",
    intro:
      "Um 6:30 Uhr endet Tonis Nachtdienst in der Pflege. Draußen wird es hell, der Körper ist müde, und doch klappt es mit dem Schlaf oft nur bis zum späten Vormittag. Das liegt nicht an Toni. Schlafdruck und innere Uhr arbeiten gerade gegeneinander.",
    paragraphs: [
      {
        text: "Nach der Nachtschicht ist der Schlafdruck hoch, deshalb schläft Toni schnell ein. Die innere Uhr steht aber auf Tag und macht im Lauf des Vormittags immer wacher. Darum endet der Schlaf oft zu früh. Der Schlaf am Tag ist dadurch meist kürzer als in der Nacht. Mehr Willenskraft ändert daran nichts, bessere Bedingungen schon eher.",
        claims: [
          {
            statement: "Nach der Nachtschicht schlafen viele schnell ein, wachen aber früh wieder auf, weil die innere Uhr auf Tag steht.",
            kind: "association",
            refs: ["niosh-nacht"],
          },
        ],
      },
      {
        text: "Der Heimweg ist die gefährlichste Stelle. Nach einer Nacht ohne Schlaf sinken Aufmerksamkeit und Reaktion, und Sekundenschlaf droht. Besser sind Bus oder Bahn. Eine getönte Brille kann das helle Morgenlicht dämpfen, damit du leichter einschläfst. Bist du aber sehr müde, erhöht sie das Risiko im Straßenverkehr. Ob der Nutzen überwiegt, halten Fachleute für ungeklärt.",
        claims: [
          {
            statement: "Nach der Nachtschicht sind öffentliche Verkehrsmittel günstiger. Getönte Brillen können bei großer Müdigkeit gefährlich sein.",
            kind: "recommendation",
            refs: ["dguv-schicht", "shriane-2023"],
          },
        ],
      },
      {
        text: "Der Schlafraum am Tag soll dunkel, eher kühl und ruhig sein. Schlafmaske und Ohrstöpsel helfen dabei. Du kannst den Schlaf auch teilen: drei bis vier Stunden am Vormittag und drei bis vier am späteren Nachmittag. Dazwischen passt ein Spaziergang von 20 bis 30 Minuten bei Tageslicht, nur nicht kurz vor dem Schlafen.",
        claims: [
          {
            statement: "Dunkler, kühler, ruhiger Raum. Schlaf nach der Nachtschicht darf in zwei Teile von drei bis vier Stunden zerfallen.",
            kind: "recommendation",
            refs: ["dguv-schicht"],
          },
        ],
      },
      {
        text: "Ein kurzes Nickerchen von 15 bis 20 Minuten macht vor oder in der Schicht wacher. Ein langes von etwa 90 Minuten gleicht eher fehlenden Schlaf aus. Lange Nickerchen lässt du in den letzten vier bis sechs Stunden vor dem Hauptschlaf besser weg. Nach dem Aufwachen kannst du eine Weile benommen sein. Plane also etwas Zeit ein, bevor du fährst oder Medikamente richtest. Für Pausen im Dienst nennt die gesetzliche Unfallversicherung einen Kurzschlaf bis zu zehn Minuten, wenn der Betrieb es zulässt.",
        claims: [
          {
            statement: "Kurze Nickerchen (15 bis 20 Minuten) machen wacher, lange (90 Minuten) gleichen Schlafmangel aus. Danach Zeit zum Wachwerden lassen.",
            kind: "recommendation",
            refs: ["shriane-2023"],
          },
          {
            statement: "In der Pause ist ein Kurzschlaf bis zehn Minuten möglich, wenn der Betrieb es zulässt.",
            kind: "recommendation",
            refs: ["dguv-schicht"],
          },
        ],
      },
      {
        text: "Schichtarbeitende hatten in Beobachtungsstudien 17 % häufiger Herz-Kreislauf-Ereignisse als Menschen mit Tagarbeit. Ob die Schicht selbst der Grund ist, lässt sich so nicht sicher sagen. Das Arbeitszeitgesetz gibt Nachtarbeitnehmenden deshalb Rechte. Dazu zählt, wer normalerweise Nachtarbeit in Wechselschicht leistet oder an mindestens 48 Tagen im Jahr nachts arbeitet. Du kannst dich vor Beginn und danach alle drei Jahre arbeitsmedizinisch untersuchen lassen, ab 50 jedes Jahr. Die Kosten trägt der Arbeitgeber.",
        claims: [
          {
            statement: "Schichtarbeit ging mit einem 17 % höheren Risiko für Herz-Kreislauf-Ereignisse einher (21 Studien).",
            kind: "association",
            refs: ["torquati-2018"],
          },
          {
            statement: "Recht auf arbeitsmedizinische Untersuchung für Nachtarbeitnehmende, bezahlt vom Arbeitgeber (§ 6 Abs. 3, § 2 Abs. 5 ArbZG).",
            kind: "law",
            refs: ["arbzg-6", "arbzg-2"],
          },
        ],
      },
      {
        text: "Gefährdet die Nachtarbeit nach arbeitsmedizinischer Feststellung deine Gesundheit, kannst du verlangen, auf einen geeigneten Tagesarbeitsplatz zu wechseln. Dasselbe gilt, wenn in deinem Haushalt ein Kind unter zwölf Jahren lebt, das dort sonst niemand betreuen kann, oder wenn du einen schwerpflegebedürftigen Angehörigen versorgst, den im Haushalt kein anderer Angehöriger versorgen kann. Grenze: Dringende betriebliche Erfordernisse können dagegenstehen. Dann muss der Arbeitgeber den Betriebs- oder Personalrat anhören.",
        claims: [
          {
            statement: "Umsetzung auf einen Tagesarbeitsplatz auf Verlangen in drei Fällen, sofern keine dringenden betrieblichen Erfordernisse entgegenstehen (§ 6 Abs. 4 ArbZG).",
            kind: "law",
            refs: ["arbzg-6"],
          },
        ],
      },
    ],
    takeaway:
      "Komm nach der Nacht sicher heim, am besten mit Bus oder Bahn. Schlaf dunkel, kühl und ruhig, gern in zwei Teilen, und geh dazwischen ans Tageslicht. Lass dich arbeitsmedizinisch untersuchen, wenn du regelmäßig nachts arbeitest.",
    figureId: "shift-ring",
    quiz: {
      question: "Toni ist nach der Nachtschicht sehr müde und will mit dem Auto heim. Was gilt für die getönte Brille?",
      answer: "Bei großer Müdigkeit kann sie am Steuer gefährlich sein, Bus oder Bahn ist besser.",
      wrong: [
        "Sie gehört nach jeder Nachtschicht auf die Nase, weil sie am Steuer wach macht.",
        "Sie ersetzt den dunklen Schlafraum, wenn Toni sie auf dem ganzen Heimweg trägt.",
      ],
      explanation:
        "Die Brille dämpft das Licht, das wach macht. Das hilft beim Einschlafen, ist am Steuer bei großer Müdigkeit aber ein Risiko.",
    },
    workshop: {
      kind: "timeline",
      title: "Tonis Tag nach der Nachtschicht",
      instruction: "Bring den Tag in eine Reihenfolge, die zu den Empfehlungen passt. Am Abend beginnt die nächste Nachtschicht.",
      entries: [
        {
          text: "Toni fährt mit dem Bus nach Hause.",
          target: 0,
          feedback: "So kommt Toni sicher an und kann schon abschalten.",
        },
        {
          text: "Toni schläft vier Stunden im dunklen, kühlen Zimmer.",
          target: 1,
          feedback: "Am Morgen ist der Schlafdruck am höchsten. Der erste Teil des Schlafs kommt deshalb gleich.",
        },
        {
          text: "Toni geht mittags eine halbe Stunde spazieren.",
          target: 2,
          feedback: "Tageslicht um die Mittagszeit stützt den Rhythmus. Kurz vor dem Schlafen wäre es ungünstig.",
        },
        {
          text: "Toni schläft am späteren Nachmittag noch einmal drei Stunden.",
          target: 3,
          feedback: "Der zweite Teil bringt Toni ausgeruhter in die nächste Nacht.",
        },
        {
          text: "Toni steht auf, wird in Ruhe wach und fährt danach zum Dienst.",
          target: 4,
          feedback: "Nach dem Aufwachen dauert es etwas, bis Kopf und Reaktion wieder da sind.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Toni schläft nach der Nachtschicht nur von 8 bis 11 Uhr und liegt dann wach. Erkläre, warum das passiert, und schlage zwei Änderungen für Schlafraum und Tagesablauf vor.",
        hints: [
          "Was passiert mit dem Schlafdruck in den ersten Stunden Schlaf?",
          "Was macht die innere Uhr am Vormittag?",
          "Wie lässt sich der Schlaf auf zwei Zeiten verteilen?",
        ],
        model:
          "In den ersten drei Stunden sinkt der Schlafdruck, und gleichzeitig macht die innere Uhr am Vormittag immer wacher. Dann wacht Toni auf. Ein dunkles, eher kühles und ruhiges Zimmer mit Schlafmaske und Ohrstöpseln macht es leichter, länger zu schlafen. Gelingt das nicht, legt Toni am späteren Nachmittag einen zweiten Schlaf von drei bis vier Stunden ein. Dazwischen geht Toni eine halbe Stunde ans Tageslicht.",
        criteria: [
          "Du erklärst das frühe Aufwachen mit Schlafdruck und innerer Uhr.",
          "Du nennst mindestens zwei Eigenschaften eines guten Schlafraums am Tag.",
          "Du schlägst den geteilten Schlaf vor oder begründest eine andere Lösung.",
        ],
      },
      2: {
        prompt:
          "Eine Kollegin von Toni arbeitet seit zwölf Jahren in Wechselschicht mit Nachtdiensten und hat Bluthochdruck. Sie fragt, ob sie sich untersuchen lassen und in den Tagdienst wechseln darf. Was antwortest du?",
        hints: [
          "Wer zählt nach dem Gesetz als Nachtarbeitnehmerin?",
          "Wer bezahlt die Untersuchung?",
          "Unter welcher Bedingung kann sie die Umsetzung verlangen, und was kann dagegenstehen?",
        ],
        model:
          "Wer normalerweise Nachtarbeit in Wechselschicht leistet, gilt als Nachtarbeitnehmerin. Sie hat das Recht, sich alle drei Jahre arbeitsmedizinisch untersuchen zu lassen, ab 50 jedes Jahr, auf Kosten des Arbeitgebers. Stellt die Arbeitsmedizin fest, dass die Nachtarbeit ihre Gesundheit gefährdet, kann sie einen geeigneten Tagesarbeitsplatz verlangen. Dringende betriebliche Erfordernisse können dagegenstehen, dann wird der Betriebs- oder Personalrat gehört. Bluthochdruck allein reicht dafür nicht automatisch, entscheidend ist die Feststellung. Den Bluthochdruck behandelt die Hausarztpraxis.",
        criteria: [
          "Du nennst das Recht auf Untersuchung und wer sie bezahlt.",
          "Du nennst die arbeitsmedizinische Feststellung als Bedingung für die Umsetzung.",
          "Du nennst die Grenze durch dringende betriebliche Erfordernisse.",
        ],
      },
    },
  },
];
