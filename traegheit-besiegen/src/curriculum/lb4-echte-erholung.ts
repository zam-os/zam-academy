import type { Lesson } from "../model/types";

/** LB 4 · Echte Erholung (concept, section 5.3). Lesson ids are a public contract. */
export const LB4_LESSONS: readonly Lesson[] = [
  {
    id: "vier-erholungserfahrungen",
    lb: 4,
    title: "Vier Wege, sich zu erholen",
    subtitle: "Abschalten, Entspannung, Können, Selbstbestimmung",
    intro:
      "Alex kocht ein neues Rezept, Toni schraubt an einem alten Fahrrad, und Kim sitzt mit einer Tasse Tee am offenen Fenster. Am nächsten Morgen sagen alle drei: „Das hat gutgetan.“ Was haben so verschiedene Abende gemeinsam?",
    paragraphs: [
      {
        text: "Es kommt weniger auf die Tätigkeit an als darauf, was du dabei erlebst. Fachleute unterscheiden vier Erfahrungen. Abschalten heißt, die Arbeit ist aus dem Kopf. Entspannung heißt, Körper und Gedanken werden ruhig. Ein Könnenserlebnis hast du, wenn dir etwas Neues oder Kniffliges gelingt. Selbstbestimmung spürst du, wenn du selbst entscheidest, was du tust.",
        claims: [
          {
            statement: "Vier Erholungserfahrungen ließen sich in Befragungen mit 930 Personen voneinander trennen.",
            kind: "association",
            refs: ["sonnentag-fritz-2007"],
          },
        ],
      },
      {
        text: "Die vier hängen mit verschiedenen Dingen zusammen. Eine Auswertung von 54 Stichproben mit 26 592 Personen zeigt es: Mit weniger Müdigkeit hing das Abschalten stärker zusammen als Entspannung oder Selbstbestimmung. Mit mehr Tatkraft hing die Selbstbestimmung stärker zusammen als Abschalten oder Entspannung.",
        claims: [
          {
            statement: "Abschalten passt am ehesten zu weniger Müdigkeit, Selbstbestimmung zu mehr Tatkraft.",
            kind: "association",
            refs: ["bennett-2018"],
          },
        ],
      },
      {
        text: "Daraus wird eine einfache Frage: Was hat mir heute gefehlt? Kreisen die Gedanken um die Arbeit, suchst du etwas, das dich ganz beansprucht. Bist du angespannt, brauchst du Ruhe. Hat dich nichts gefordert, tut etwas Kniffliges gut. Haben den ganzen Tag andere über dich bestimmt, ist freie Zeit ohne Programm das Richtige. Das ist eine Denkhilfe, keine Vorschrift.",
        claims: [
          {
            statement: "Wähle die Erholung danach, was am Tag gefehlt hat.",
            kind: "recommendation",
            refs: ["sonnentag-fritz-2007", "newman-2014"],
          },
        ],
      },
      {
        text: "Alle vier an einem Abend sind nicht nötig. 74 Berufstätige führten fünf Tage lang Tagebuch. An Tagen mit mehr Zeit für Geselliges, für Bewegung oder für ganz mühelose Dinge starteten sie am nächsten Morgen mit mehr Tatkraft. Ein ruhiger Abend mit einer guten Serie kann also genau richtig sein.",
        claims: [
          {
            statement: "Geselliges, Bewegung und Müheloses gingen mit mehr Tatkraft am nächsten Morgen einher.",
            kind: "association",
            refs: ["tenbrummelhuis-2012"],
          },
        ],
      },
      {
        text: "Das Gegenteil gibt es auch. Mehr Zeit für Arbeit und Haushalt am Abend ging in derselben Studie mit weniger Tatkraft einher, weil Abschalten und Entspannung zu kurz kamen. Und ein Feierabend, der von Training bis Sprachkurs lückenlos verplant ist, fühlt sich schnell wie eine zweite Schicht an. Lass deshalb Luft.",
        claims: [
          {
            statement: "Arbeit und Haushalt am Abend gingen mit weniger Tatkraft am nächsten Morgen einher.",
            kind: "association",
            refs: ["tenbrummelhuis-2012"],
          },
        ],
      },
    ],
    takeaway:
      "Frag dich, was dir heute gefehlt hat: Abstand, Ruhe, ein Erfolg oder freie Wahl. Danach suchst du den Abend aus, und zwar mit Luft.",
    figureId: "four-experiences",
    lab: "recovery-mix",
    quiz: {
      question: "Toni repariert nach dem Dienst ein Fahrrad und denkt kein einziges Mal an die Station. Was steckt darin?",
      answer: "Abschalten von der Arbeit und dazu ein Könnenserlebnis.",
      wrong: [
        "Nur Entspannung, denn mit den Händen ruht der Kopf aus.",
        "Gar keine Erholung, denn Reparieren ist selbst Arbeit.",
      ],
      explanation:
        "Die Station ist aus dem Kopf, und etwas Kniffliges gelingt. Ob etwas erholt, hängt daran, was Toni dabei erlebt. Entspannt im Sinne von ruhig muss das nicht sein.",
    },
    workshop: {
      kind: "classify",
      title: "Welche Erfahrung steht im Vordergrund?",
      instruction: "Achte auf das, was die Person erlebt. Oft ist mehr dabei, gesucht ist das Deutlichste.",
      categories: ["Abschalten", "Entspannung", "Könnenserlebnis", "Selbstbestimmung"],
      entries: [
        {
          text: "Kim merkt beim Abspülen, dass die Arbeit seit Stunden kein Thema war.",
          target: 0,
          feedback: "Der Kopf war woanders, und genau das ist Abschalten.",
        },
        {
          text: "Alex liegt in der warmen Badewanne, und die Schultern werden locker.",
          target: 1,
          feedback: "Körper und Gedanken kommen zur Ruhe.",
        },
        {
          text: "Sam hört leise Musik, atmet langsamer und wird ganz ruhig.",
          target: 1,
          feedback: "Ruhiger Atem, ruhiger Kopf: Entspannung.",
        },
        {
          text: "Alex backt zum ersten Mal Sauerteigbrot, und es geht auf.",
          target: 2,
          feedback: "Etwas Neues ist gelungen.",
        },
        {
          text: "Sam übt auf der Gitarre einen schweren Wechsel, bis er endlich sitzt.",
          target: 2,
          feedback: "Üben strengt an und tut gut, wenn es klappt.",
        },
        {
          text: "Nach einer Woche voller Dienste nach Plan entscheidet Toni erst am Morgen, was der Tag bringt.",
          target: 3,
          feedback: "Niemand gibt etwas vor, Toni wählt selbst.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex hatte fünf Besprechungen, und abends kreisen die Gedanken weiter um das Projekt. Alex legt sich aufs Sofa, grübelt und sagt: „Entspannen klappt bei mir nicht.“ Welche Erfahrung fehlt Alex, und was könnte besser passen als das Sofa?",
        hints: [
          "Was läuft in Alex’ Kopf weiter?",
          "Welche der vier Erfahrungen ist das Gegenteil davon?",
          "Welche Tätigkeit lässt wenig Platz zum Grübeln?",
        ],
        model:
          "Alex fehlt vor allem das Abschalten. Auf dem Sofa ist viel Platz zum Grübeln, deshalb kommt keine Ruhe auf. Besser passt etwas, das Alex ganz beansprucht, zum Beispiel ein neues Rezept kochen oder mit Sam eine Runde spazieren gehen und über etwas anderes reden. Danach fällt vielleicht auch das Sofa leichter.",
        criteria: [
          "Du erkennst, dass Abschalten fehlt.",
          "Du erklärst, warum das Sofa gerade nicht hilft.",
          "Dein Vorschlag beschäftigt den Kopf mit etwas anderem.",
        ],
      },
      2: {
        prompt:
          "Kim hat gelesen, dass vier Erfahrungen wichtig sind, und plant jeden Abend Yoga, Sprachkurs, Tagebuch und eine Stunde für sich. Nach einer Woche ist Kim erschöpfter als vorher. Was ist passiert, und wie könnte ein guter Abend für Kim aussehen?",
        hints: [
          "Müssen alle vier Erfahrungen jeden Abend vorkommen?",
          "Was ist aus der freien Zeit geworden?",
          "Was fehlt Kim an einem normalen Tag am meisten?",
        ],
        model:
          "Kim hat aus der Erholung ein Pflichtprogramm gemacht. Bei vier Terminen am Abend bleibt keine Luft, und selbst bestimmt fühlt es sich auch nicht mehr an. Alle vier Erfahrungen braucht es an einem Abend nicht. Weil tagsüber Arbeit und Kind den Takt vorgeben, könnte ein guter Abend so aussehen: eine Folge der Lieblingsserie oder ein Tee, und der Rest bleibt offen.",
        criteria: [
          "Du erkennst das Pflichtprogramm als Problem.",
          "Du sagst, dass nicht alle vier Erfahrungen nötig sind.",
          "Dein Abend für Kim enthält freie Zeit.",
        ],
      },
    },
  },
  {
    id: "pausen-mikropausen",
    lb: 4,
    title: "Pausen, die etwas bringen",
    subtitle: "Kurz, rechtzeitig und möglichst ohne Handy",
    intro:
      "Um drei liest Alex dieselbe Zeile zum dritten Mal, greift zum Handy und scrollt zehn Minuten durch Angebote. Danach geht es weiter wie vorher. „Pausen bringen bei mir nichts“, sagt Alex. Vielleicht lag es nicht an der Pause, sondern daran, womit sie gefüllt war.",
    paragraphs: [
      {
        text: "Schon Pausen von höchstens zehn Minuten wirken. In 22 Stichproben mit zusammen 2 335 Personen fühlten sich Menschen danach etwas tatkräftiger und etwas weniger müde. Bessere Leistung ließ sich über alle Aufgaben hinweg nicht sicher zeigen. Du machst die Pause also für dich und nicht, um mehr zu schaffen.",
        claims: [
          {
            statement: "Kurze Pausen heben die Tatkraft ein wenig, mehr Leistung ist nicht gesichert.",
            kind: "experiment",
            refs: ["albulescu-2022"],
          },
        ],
      },
      {
        text: "Der Inhalt zählt. In einem Versuch lösten 414 Studierende Worträtsel. Zwischendurch bekamen sie dieselbe kleine Aufgabe auf dem Handy, am Computer, auf Papier oder gar keine Pause. Nach der Handypause schafften sie im Schnitt 6,4 Rätsel, nach den anderen Pausen 8,1. Ganz ohne Pause waren es 5,3. Das Handy war also besser als nichts, aber die schwächste Pause.",
        claims: [
          {
            statement: "Eine Pause am Handy erholte in diesem Versuch schlechter als andere Pausen.",
            kind: "experiment",
            refs: ["kang-2019"],
          },
        ],
      },
      {
        text: "Was tut stattdessen gut? 86 Büroangestellte in Südkorea notierten zehn Arbeitstage lang ihre kurzen Pausen. An anstrengenden Tagen war die Stimmung nach Feierabend besser, wenn sie sich in den Pausen entspannt oder mit anderen geredet hatten. Kopfarbeit in der Pause machte es eher schlimmer. Also: Tee mit einer Kollegin, Blick aus dem Fenster, ein paar Schritte.",
        claims: [
          {
            statement: "Ruhe und Gespräche in kurzen Pausen gingen mit besserem Befinden einher, Arbeit in der Pause nicht.",
            kind: "association",
            refs: ["kim-2017", "albulescu-2022"],
          },
        ],
      },
      {
        text: "Ein Mindestmaß an Pausen schreibt das Gesetz vor. Wer als Angestellte oder Angestellter mehr als sechs Stunden arbeitet, hat 30 Minuten Ruhepause, bei mehr als neun Stunden 45 Minuten. Sie darf in Abschnitte von mindestens 15 Minuten geteilt werden. Spätestens nach sechs Stunden am Stück ist eine Pause fällig. Tarifverträge können davon abweichen, etwa in Schichtbetrieben oder in der Pflege.",
        claims: [
          {
            statement: "Mindestens 30 Minuten Ruhepause bei mehr als 6 bis 9 Stunden Arbeit, darüber 45 Minuten.",
            kind: "recommendation",
            refs: ["arbzg-4", "arbzg-7"],
          },
        ],
      },
      {
        text: "Eine kurze Pause ersetzt weder die Ruhepause noch den Schlaf. Nach sehr anstrengender Kopfarbeit reichen zehn Minuten womöglich nicht. Plane sie trotzdem ein, bevor gar nichts mehr geht: „Wenn ich den Bericht abgeschickt habe, dann gehe ich fünf Minuten ans Fenster.“",
        claims: [
          {
            statement: "Binde die kurze Pause mit einem Wenn-Dann-Plan an einen festen Moment.",
            kind: "recommendation",
            refs: ["sheeran-2025", "albulescu-2022"],
          },
        ],
      },
    ],
    takeaway:
      "Mach kurze Pausen, bevor du leer bist, und füll sie mit Ruhe oder Gesellschaft statt mit dem Handy. Die gesetzliche Ruhepause kommt dazu.",
    figureId: "workday-breaks",
    quiz: {
      question: "Alex arbeitet acht Stunden im Büro. Welche Ruhepause schreibt das Gesetz mindestens vor?",
      answer: "30 Minuten, teilbar in Abschnitte ab 15 Minuten.",
      wrong: [
        "45 Minuten, und zwar am Stück in der Mitte des Tages.",
        "Fünf Minuten je Stunde, am Bildschirm auch 10.",
      ],
      explanation:
        "Bei mehr als sechs bis zu neun Stunden sind es 30 Minuten, erst darüber 45. Geteilt werden darf in Abschnitte von mindestens 15 Minuten. Kurze Pausen zwischendurch kommen dazu.",
    },
    workshop: {
      kind: "classify",
      title: "Wie gut ist diese Pause?",
      instruction: "Beurteile, was nach dieser Lektion dafür oder dagegen spricht. Sonderregeln eines Tarifvertrags gelten hier nicht.",
      categories: ["Gute kurze Pause", "Erholt vermutlich weniger", "Gesetzlich zu wenig"],
      entries: [
        {
          text: "Alex steht fünf Minuten am offenen Fenster und schaut in die Bäume.",
          target: 0,
          feedback: "Kurz, ruhig und weg vom Bildschirm.",
        },
        {
          text: "Toni trinkt mit einer Kollegin einen Tee, und sie reden über das Wochenende.",
          target: 0,
          feedback: "Gesellschaft tat auch in der Tagebuchstudie gut.",
        },
        {
          text: "Alex scrollt in der Pause zehn Minuten durch Angebote auf dem Handy.",
          target: 1,
          feedback: "Besser als keine Pause. Im Versuch schnitt das Handy aber schlechter ab als andere Pausen.",
        },
        {
          text: "Sam liest beim Kaffee schon die Unterlagen für den nächsten Termin.",
          target: 1,
          feedback: "Der Kopf arbeitet weiter, da bleibt wenig Pause übrig.",
        },
        {
          text: "Alex arbeitet acht Stunden und macht insgesamt nur dreimal fünf Minuten Pause.",
          target: 2,
          feedback: "Nötig wären 30 Minuten in Abschnitten von mindestens 15 Minuten.",
        },
        {
          text: "Sam arbeitet sieben Stunden durch und geht dafür früher nach Hause.",
          target: 2,
          feedback: "Länger als sechs Stunden am Stück ohne Pause ist nicht erlaubt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex arbeitet von 8 bis 16:30 Uhr am Bildschirm und macht bisher nur eine Mittagspause von 30 Minuten. Plane zwei kurze Pausen dazu. Sag, wann sie liegen, womit Alex sie füllt und was Alex davon erwarten darf.",
        hints: [
          "Wann lässt die Konzentration vermutlich nach?",
          "Was machen gute kurze Pausen aus?",
          "Wie groß ist die Wirkung in den Studien?",
        ],
        model:
          "Die erste Pause legt Alex auf zehn Uhr, gleich nach der Besprechung: fünf Minuten am offenen Fenster. Die zweite kommt um drei, dann holt Alex mit einem Kollegen einen Tee. Das Handy bleibt am Platz. Alex darf erwarten, sich etwas frischer zu fühlen. Mehr Leistung verspricht das nicht sicher.",
        criteria: [
          "Beide Pausen haben einen festen Moment.",
          "Du füllst sie mit Ruhe, Gesellschaft oder Schritten.",
          "Du beschreibst die Wirkung ehrlich als klein.",
        ],
      },
      2: {
        prompt:
          "In Tonis Frühdienst von acht Stunden fällt die Pause ständig aus. Die Leitung sagt: „Dafür trinkt ihr ja zwischendurch mal einen Schluck Kaffee.“ Was ist daran falsch, und was könnte Toni vorschlagen?",
        hints: [
          "Was verlangt das Gesetz bei acht Stunden?",
          "Ersetzt ein Schluck Kaffee eine Ruhepause?",
          "Wer könnte Toni in der Pause vertreten?",
        ],
        model:
          "Bei acht Stunden sind 30 Minuten Ruhepause vorgeschrieben, teilbar in zwei Abschnitte von 15 Minuten. Ein Schluck Kaffee zwischendurch ersetzt das nicht. Es kann sein, dass ein Tarifvertrag etwas anderes regelt, das sollte Toni nachsehen. Toni könnte vorschlagen, die Pausen in den Dienstplan zu schreiben und festzulegen, wer solange die Klingel übernimmt. Kommt nichts in Gang, ist die Mitarbeitervertretung oder der Betriebsrat der nächste Weg.",
        criteria: [
          "Du nennst 30 Minuten und die Aufteilung ab 15 Minuten.",
          "Du trennst kurze Pausen von der Ruhepause.",
          "Dein Vorschlag regelt, wer in der Pause übernimmt.",
        ],
      },
    },
  },
  {
    id: "bewegung-natur",
    lb: 4,
    title: "Bewegung und Natur als Energiequelle",
    subtitle: "Was eine Runde bringt und was erst Wochen bringen",
    intro:
      "Kim ist nach der Arbeit platt und geht trotzdem eine Runde um den Block. Danach ist Kim immer noch müde. Und zugleich wacher als vorher. Das klingt nach einem Widerspruch, ist aber keiner.",
    paragraphs: [
      {
        text: "Energie und Müdigkeit sind nicht zwei Enden derselben Skala. In 16 Studien mit 678 Personen stieg nach einer einzigen Einheit Bewegung das Gefühl von Energie, im Schnitt mittelstark. Die Müdigkeit änderte sich dagegen kaum. Meist waren es 20 bis 40 Minuten Radfahren oder Krafttraining. Du darfst nach der Runde also müde sein und dich trotzdem besser fühlen.",
        claims: [
          {
            statement: "Eine Einheit Bewegung gab im Schnitt Energie (Δ = 0,47), die Müdigkeit blieb gleich (Δ = 0,03).",
            kind: "experiment",
            refs: ["loy-2013"],
          },
        ],
      },
      {
        text: "Anders ist es, wenn du dranbleibst. Wer über mehrere Wochen regelmäßig trainierte, fühlte sich im Schnitt weniger müde und hatte mehr Energie als Menschen ohne Training. Der Unterschied ist klein bis mittel. Es lohnt sich also, etwas zu wählen, das du nächste Woche wieder machst.",
        claims: [
          {
            statement: "Regelmäßiges Training senkte Müdigkeit (g = −0,37) und hob Energie (g = 0,42).",
            kind: "experiment",
            refs: ["wender-2022"],
          },
        ],
      },
      {
        text: "Es muss kein Sportprogramm sein. Die Weltgesundheitsorganisation schreibt, dass jede Bewegung besser ist als keine und dass alles zählt: Treppen, Radwege, Gartenarbeit. An müden Tagen reicht ein Anfang, der fast nichts kostet, zum Beispiel die Schuhe anziehen und bis zur Ecke gehen.",
        claims: [
          {
            statement: "Jede Bewegung ist besser als keine, und jede zählt.",
            kind: "recommendation",
            refs: ["who-bewegung"],
          },
        ],
      },
      {
        text: "Und die Natur? In England wurden 19 806 Menschen befragt. Wer in der letzten Woche mindestens 120 Minuten im Grünen war, berichtete häufiger gute Gesundheit und Zufriedenheit. Ob am Stück oder verteilt, war gleich. Eine Ursache belegt das nicht, denn wer sich gut fühlt, geht vermutlich auch öfter hinaus. Zwei Stunden sind deshalb eine Anregung und keine Dosis.",
        claims: [
          {
            statement: "Ab 120 Minuten Natur pro Woche war gute Gesundheit häufiger. Die Ursache ist offen.",
            kind: "association",
            refs: ["white-2019"],
          },
        ],
      },
      {
        text: "Für manche Menschen ist mehr Bewegung der falsche Rat. Geht es dir nach kleiner Anstrengung über Stunden oder Tage schlechter, dann nennt man das Belastungsintoleranz. Sie kommt zum Beispiel beim chronischen Fatigue-Syndrom vor. „Reiß dich zusammen und geh laufen“ kann dann schaden. Lass das zuerst ärztlich klären.",
        claims: [
          {
            statement: "Bei Verschlechterung nach Anstrengung gilt: Überanstrengung meiden und abklären lassen.",
            kind: "recommendation",
            refs: ["degam-muedigkeit"],
          },
        ],
      },
    ],
    takeaway:
      "Eine Runde gibt Energie, die Müdigkeit sinkt erst mit der Zeit. Fang klein an. Wird es nach Anstrengung schlechter, geh in die Praxis statt auf die Laufstrecke.",
    safetyNotes: [
      {
        title: "Wann du nicht weitermachst",
        body: "Schmerz oder Druck in der Brust, auch wenn er leicht ist, Atemnot oder kalter Schweiß: Hör auf und ruf die 112. Geht es dir nach kleiner Anstrengung regelmäßig über Stunden oder Tage schlechter, schone dich und mach einen Termin in der Hausarztpraxis.",
        refs: ["gbund-notfall", "gbund-herzinfarkt", "degam-muedigkeit"],
      },
    ],
    figureId: "movement-effects",
    quiz: {
      question: "Was bringt im Schnitt eine einzelne Runde Bewegung an einem müden Tag?",
      answer: "Mehr Energie, die Müdigkeit bleibt dabei meist gleich.",
      wrong: [
        "Weniger Müdigkeit, dafür ist die Energie danach weg.",
        "Gar nichts, denn erst nach Wochen verändert sich etwas.",
      ],
      explanation:
        "Nach einer Einheit stieg das Energiegefühl, die Müdigkeit änderte sich kaum. Weniger müde wurden Menschen im Schnitt erst durch regelmäßiges Training.",
    },
    workshop: {
      kind: "classify",
      title: "Sofort, mit der Zeit, unklar oder Stopp?",
      instruction: "Ordne jede Aussage dem passenden Feld zu.",
      categories: ["Wirkt nach einer Einheit", "Braucht mehrere Wochen", "Nur ein Zusammenhang", "Erst ärztlich klären"],
      entries: [
        {
          text: "Nach dem Radfahren hat Alex wieder Energie für den Abend.",
          target: 0,
          feedback: "Das Energiegefühl steigt im Schnitt schon nach einer Einheit.",
        },
        {
          text: "Toni trainiert regelmäßig und ist inzwischen im Alltag seltener erschöpft.",
          target: 1,
          feedback: "Die Müdigkeit sinkt im Schnitt erst, wenn man dranbleibt.",
        },
        {
          text: "Kim ist nach der ersten Runde noch müde und fragt, wann sich das ändert.",
          target: 1,
          feedback: "Eine Einheit senkt die Müdigkeit im Schnitt nicht. Regelmäßigkeit schon.",
        },
        {
          text: "Wer zwei Stunden pro Woche im Grünen ist, berichtet häufiger gute Gesundheit.",
          target: 2,
          feedback: "Das stammt aus einer Befragung. Vielleicht gehen gesunde Menschen auch öfter hinaus.",
        },
        {
          text: "Nach jedem kurzen Spaziergang liegt eine Freundin zwei Tage im Bett.",
          target: 3,
          feedback: "Das spricht für eine Belastungsintoleranz. Sie sollte sich schonen und einen Termin machen.",
        },
        {
          text: "Ein Kollege ist seit Monaten ohne Grund müde und will jetzt hart trainieren.",
          target: 3,
          feedback: "Lange ungeklärte Müdigkeit gehört zuerst in die Praxis.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim war gestern zum ersten Mal wieder eine halbe Stunde spazieren und sagt: „Ich bin immer noch müde, das bringt also nichts.“ Erkläre Kim den Unterschied zwischen Energie und Müdigkeit und schlag einen nächsten Schritt vor.",
        hints: [
          "Wie hat sich Kim direkt nach dem Spaziergang gefühlt?",
          "Was ändert sich erst mit der Zeit?",
          "Welcher Schritt ist klein genug für einen müden Tag?",
        ],
        model:
          "Energie und Müdigkeit sind zwei verschiedene Dinge. Nach einer Runde fühlen sich viele wacher, obwohl sie noch müde sind. Dass die Müdigkeit nachlässt, zeigt sich im Schnitt erst nach Wochen. Kim könnte sich für Mittwoch und Sonntag wieder verabreden und an schlechten Tagen nur bis zur Ecke gehen.",
        criteria: [
          "Du trennst Energie und Müdigkeit.",
          "Du sagst, was sofort und was erst mit der Zeit kommt.",
          "Dein nächster Schritt ist klein und lässt sich wiederholen.",
        ],
      },
      2: {
        prompt:
          "Eine Freundin von Sam liegt nach jedem Einkauf zwei Tage flach. Ihr Bruder schickt ihr einen Trainingsplan und schreibt: „Zwei Stunden Natur pro Woche machen gesund, das ist bewiesen.“ Was stimmt daran nicht, und was rätst du?",
        hints: [
          "Was zeigt die Befragung aus England und was nicht?",
          "Was fällt dir an der Beschreibung der Freundin auf?",
          "Wer sollte sich das ansehen?",
        ],
        model:
          "Die Befragung zeigt einen Zusammenhang: Menschen mit zwei Stunden Natur berichten häufiger gute Gesundheit. Bewiesen ist damit keine Wirkung, denn Gesunde gehen vielleicht öfter hinaus. Wichtiger ist, dass es der Freundin nach kleiner Anstrengung tagelang schlechter geht. Das spricht für eine Belastungsintoleranz, und ein Trainingsplan könnte ihr schaden. Sie sollte sich schonen und bald in die Hausarztpraxis gehen.",
        criteria: [
          "Du erklärst, dass ein Zusammenhang keine Ursache beweist.",
          "Du erkennst die Verschlechterung nach Anstrengung.",
          "Du rätst zu Schonung und einem Termin statt zum Trainingsplan.",
        ],
      },
    },
  },
  {
    id: "menschen-hobby-sinn",
    lb: 4,
    title: "Menschen, Hobby, Sinn",
    subtitle: "Erholung, die auch in zwanzig Minuten passt",
    intro:
      "Kims Kind schläft endlich. Bis Kim selbst ins Bett muss, bleibt eine knappe Stunde. „Für ein Hobby lohnt sich das nicht“, denkt Kim. Da fällt Kim ein, dass Toni heute frei hat und bestimmt noch wach ist.",
    paragraphs: [
      {
        text: "Warum tut Freizeit gut? Ein Forschungsteam hat Theorien aus 363 Fachartikeln gesammelt und daraus ein Modell mit fünf möglichen Gründen gebaut. Drei kennst du schon: Abstand und Erholung, freie Wahl, Können. Zwei kommen dazu: Verbundenheit mit anderen und das Gefühl, etwas Sinnvolles zu tun. Schau bei einem leeren Abend also auch, ob dir Menschen oder ein Sinn fehlen.",
        claims: [
          {
            statement: "Ein Modell aus der Forschung nennt neben Abstand, freier Wahl und Können auch Sinn und Verbundenheit.",
            kind: "recommendation",
            refs: ["newman-2014"],
          },
        ],
      },
      {
        text: "Menschen können Kraft geben. In der Tagebuchstudie mit 74 Berufstätigen gehörten gesellige Stunden zu denen, nach denen der nächste Morgen besser begann. Such dir dafür am besten Leute, bei denen du dich nicht verstellen musst. Zu Pflichtbesuchen, vor denen dir graut, sagt die Studie nichts.",
        claims: [
          {
            statement: "Gesellige Stunden am Abend gingen mit mehr Tatkraft am nächsten Morgen einher.",
            kind: "association",
            refs: ["tenbrummelhuis-2012"],
          },
        ],
      },
      {
        text: "Ein Hobby geht mit mehr Wohlbefinden einher, zumindest bei Älteren. Forschende verglichen 93 263 Menschen ab 65 Jahren in 16 Ländern über mehrere Jahre. Wer ein Hobby hatte, berichtete weniger depressive Beschwerden, mehr Zufriedenheit und bessere Gesundheit. Die Unterschiede waren klein, und ob das Hobby die Ursache ist, bleibt offen.",
        claims: [
          {
            statement: "Bei Menschen ab 65 ging ein Hobby mit etwas mehr Wohlbefinden einher.",
            kind: "association",
            refs: ["mak-2023"],
          },
        ],
      },
      {
        text: "Mehr freie Zeit ist nicht immer besser. In Daten von 35 375 Menschen aus den USA fühlten sich die mit sehr wenig freier Zeit schlechter. Ab etwa zwei Stunden am Tag brachte mehr kaum noch etwas, und ab rund fünf Stunden ging es wieder abwärts. Der Rückgang zeigte sich aber nicht, wenn die Zeit mit anderen oder mit einer erfüllenden Beschäftigung verging. Was du tust, zählt also mit.",
        claims: [
          {
            statement: "Sehr wenig und sehr viel freie Zeit gingen mit geringerem Wohlbefinden einher.",
            kind: "association",
            refs: ["sharif-2021"],
          },
        ],
      },
      {
        text: "Such dir deshalb Bausteine, die wenig kosten. Ein Telefonat braucht zwanzig Minuten und kein Umziehen. Ein Puzzle darf angefangen liegen bleiben. Ein Beet im Hof, eine Stunde im Reparaturcafé oder ein Lied für den Chor geben dem Abend einen Sinn. Leg für müde Tage eine kleine Liste an, dann musst du nicht erst überlegen. Wird ein Baustein zur Pflicht, darf er Pause machen.",
        claims: [
          {
            statement: "Halte Bausteine mit wenig Zeit und Kraft für müde Tage bereit.",
            kind: "recommendation",
            refs: ["newman-2014", "duckworth-2016"],
          },
        ],
      },
    ],
    takeaway:
      "Erholung mit Menschen, Können oder Sinn braucht keinen freien Tag. Halte zwei, drei kleine Bausteine bereit, die auch an müden Abenden gehen.",
    figureId: "recovery-blocks",
    quiz: {
      question: "Kim hat zwanzig Minuten und wenig Kraft. Welcher Baustein passt am besten?",
      answer: "Toni anrufen und erzählen, was heute lustig war.",
      wrong: [
        "Bis zum Wochenende warten, kurz lohnt sich nicht.",
        "Den Wäscheberg vorziehen, dann ist er später weg.",
      ],
      explanation:
        "Das Telefonat kostet wenig und bringt Verbundenheit. Die Wäsche ist eine Pflicht und gibt an einem leeren Abend selten Kraft. Auch kurze Zeit darf dir gehören.",
    },
    workshop: {
      kind: "classify",
      title: "Was gibt der Baustein her?",
      instruction: "Ordne nach dem, was am deutlichsten drinsteckt. Eine Karte kostet eher Kraft.",
      categories: ["Verbundenheit", "Können", "Sinn", "Kostet eher Kraft"],
      entries: [
        {
          text: "Kim und Toni telefonieren und lachen über den Tag.",
          target: 0,
          feedback: "Zwanzig Minuten mit einem vertrauten Menschen.",
        },
        {
          text: "Alex und Sam kochen mit Freunden, alle schnippeln mit.",
          target: 0,
          feedback: "Das Essen ist fast Nebensache, das Zusammensein zählt.",
        },
        {
          text: "Sam löst ein kniffliges Rätsel, das seit Tagen auf dem Tisch liegt.",
          target: 1,
          feedback: "Etwas Schwieriges ist geschafft.",
        },
        {
          text: "Alex hilft einmal im Monat im Reparaturcafé, damit weniger weggeworfen wird.",
          target: 2,
          feedback: "Alex tut etwas, das auch anderen nützt.",
        },
        {
          text: "Toni liest einem Nachbarn, der schlecht sieht, aus der Zeitung vor.",
          target: 2,
          feedback: "Es bedeutet jemandem etwas. Verbundenheit steckt auch darin.",
        },
        {
          text: "Kim geht zu einer Feier, vor der es Kim schon seit Tagen graut.",
          target: 3,
          feedback: "Unter Leuten zu sein genügt nicht. Ein Pflichttermin kostet an müden Tagen eher Kraft.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Stell für Kim eine Liste mit drei Bausteinen zusammen: einen für fünf Minuten, einen für zwanzig und einen für eine Stunde. Kim ist abends müde und kann die Wohnung nicht verlassen, weil das Kind schläft. Schreib dazu, was jeder Baustein gibt.",
        hints: [
          "Was geht in fünf Minuten ohne Vorbereitung?",
          "Wer könnte zu Kim kommen oder anrufen?",
          "Was möchte Kim gern können oder fertig machen?",
        ],
        model:
          "In fünf Minuten kann Kim einer Freundin eine Sprachnachricht schicken, das gibt Verbundenheit. In zwanzig Minuten legt Kim ein paar Teile am Puzzle, das schon auf dem Tisch liegt, das gibt ein kleines Erfolgserlebnis. Für eine Stunde kommt Toni auf einen Tee vorbei. Alles geht in der Wohnung, und nichts davon muss sein.",
        criteria: [
          "Du nennst drei Bausteine mit verschiedener Dauer.",
          "Alle drei gehen, während das Kind schläft.",
          "Du sagst, was jeder Baustein gibt.",
        ],
      },
      2: {
        prompt:
          "Sam ist arbeitslos und hat viel freie Zeit. Abends sagt Sam: „Ich habe den ganzen Tag nichts gemacht und bin trotzdem fertig.“ Erkläre das mit dem, was du über freie Zeit weißt, und schlag zwei Bausteine vor, die zu Sam passen.",
        hints: [
          "Was sagen die Daten über sehr viel freie Zeit?",
          "Wann blieb der Rückgang aus?",
          "Was verbindet Sam mit anderen oder gibt dem Tag einen Sinn?",
        ],
        model:
          "Sehr viel freie Zeit geht im Schnitt nicht mit mehr Wohlbefinden einher, vor allem wenn sie allein und ohne etwas Erfüllendes vergeht. Sam fehlen vermutlich Menschen und das Gefühl, etwas geschafft zu haben. Zwei Bausteine wären: dienstags zwei Stunden im Reparaturcafé mithelfen und jeden Nachmittag eine halbe Stunde Gitarre üben. Fehlen Freude und Antrieb seit Wochen, sollte Sam das in der Praxis ansprechen.",
        criteria: [
          "Du nutzt den Befund zu sehr viel freier Zeit richtig.",
          "Deine Bausteine bringen Verbundenheit, Können oder Sinn.",
          "Du machst Sam keinen Vorwurf.",
        ],
      },
    },
  },
];
