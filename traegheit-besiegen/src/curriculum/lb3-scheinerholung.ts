import type { Lesson } from "../model/types";

/** LB 3 · Scheinerholung erkennen (concept, section 5.3). Lesson ids are a public contract. */
export const LB3_LESSONS: readonly Lesson[] = [
  {
    id: "medien-erholung-oder-flucht",
    lb: 3,
    title: "Erholung oder Flucht?",
    subtitle: "Drei Fragen statt einer Stoppuhr",
    intro:
      "Am Montag schaut Sam eine Stunde Videos und lacht danach noch über den letzten Clip. Am Dienstag ist es wieder eine Stunde. Diesmal ist Sam hinterher gereizt, und die Bewerbung liegt noch da. Dieselbe App, dieselbe Zeit, zwei ganz verschiedene Abende.",
    paragraphs: [
      {
        text: "Die Uhr sagt dir also nicht, ob Medien dich erholen. Frag stattdessen dreimal. Warum habe ich angefangen? Wie geht es mir danach? Und was ist dafür weggefallen? Drei gute Antworten sprechen für Erholung, auch nach einem langen Abend. Ging es nur ums Ausweichen, warst du eher auf der Flucht.",
        claims: [
          {
            statement: "Beurteile einen Medienabend nach Grund, Gefühl danach und dem, was dafür wegfiel.",
            kind: "recommendation",
            refs: ["reinecke-2016", "reinecke-2014", "castelo-2025"],
          },
        ],
      },
      {
        text: "Der Grund macht einen Unterschied. 215 Personen wurden im Alltag immer wieder nach ihrer Mediennutzung gefragt, so kamen 1 094 Situationen zusammen. Wer Medien zur Erholung nutzte, fühlte sich besser unterhalten und wohler. Wer damit etwas aufschob, bewertete sich selbst schlechter, und das drückte das Wohlbefinden.",
        claims: [
          {
            statement: "Mediennutzung zur Erholung ging mit mehr Wohlbefinden einher, Mediennutzung zum Aufschieben nicht.",
            kind: "association",
            refs: ["reinecke-2016", "reinecke-2014"],
          },
        ],
      },
      {
        text: "Auch das schlechte Gewissen kann die Erholung stören. In einer Umfrage mit 471 Personen hielten gerade die Erschöpften ihren Fernseh- oder Spieleabend eher für vertrödelte Zeit. Wer sich deshalb schuldig fühlte, erholte sich schlechter. Triff lieber eine klare Entscheidung: Entweder ist jetzt Pause, oder du machst zuerst den kleinen Handgriff.",
        claims: [
          {
            statement: "Schuldgefühle beim Fernsehen oder Spielen gingen mit weniger Erholung einher.",
            kind: "association",
            refs: ["reinecke-2014"],
          },
        ],
      },
      {
        text: "Eine bekannte Faustregel lautet: Selbst posten tut gut, nur mitlesen schadet. Sie ist zu einfach. Eine Übersicht hat 40 Befragungsstudien dazu ausgewertet. Die meisten fanden den behaupteten Unterschied nicht. Ob du still mitliest oder schreibst, beantwortet die drei Fragen also nicht.",
        claims: [
          {
            statement: "Dass aktives Nutzen guttut und stilles Mitlesen schadet, fanden die meisten der 40 Studien nicht.",
            kind: "association",
            refs: ["valkenburg-2022"],
          },
        ],
      },
      {
        text: "Bleibt die dritte Frage. In einem Versuch sperrten Freiwillige zwei Wochen lang das mobile Internet auf ihrem Handy. Danach ging es ihnen im Schnitt besser. Ein Teil davon lässt sich damit erklären, dass sie mehr Zeit mit Menschen, mit Bewegung und in der Natur verbrachten. Du musst dafür nicht offline leben. Achte darauf, ob das Handy dir etwas wegnimmt, das dir guttut.",
        claims: [
          {
            statement: "Ohne mobiles Internet besserten sich Stimmung und Aufmerksamkeit, zum Teil durch andere Zeitnutzung.",
            kind: "experiment",
            refs: ["castelo-2025"],
          },
        ],
      },
    ],
    takeaway:
      "Frag nicht nur nach den Minuten. Frag, warum du angefangen hast, wie es dir danach geht und was dafür weggefallen ist.",
    figureId: "three-questions",
    quiz: {
      question: "Sam hat 90 Minuten eine Serie geschaut. Was verrät am ehesten, ob das Erholung war?",
      answer: "Warum Sam eingeschaltet hat und wie es Sam danach geht.",
      wrong: [
        "Ob es mehr als eine Stunde war, denn danach kippt es immer.",
        "Ob Sam dabei Nachrichten schrieb oder nur still zusah.",
      ],
      explanation:
        "Grund und Gefühl danach sagen mehr als die Dauer. Eine feste Grenze in Minuten gibt es nicht, und auch die Regel „aktiv gut, passiv schlecht“ hielt der Prüfung nicht stand.",
    },
    workshop: {
      kind: "classify",
      title: "Erholung, Flucht oder fehlt dir etwas?",
      instruction: "Stell die drei Fragen. Reicht die Beschreibung nicht für ein Urteil, wähle „Es fehlt eine Angabe“.",
      categories: ["Eher Erholung", "Eher Flucht", "Es fehlt eine Angabe"],
      entries: [
        {
          text: "Toni schaut nach dem Frühdienst zwei Folgen wie geplant und ist danach entspannt.",
          target: 0,
          feedback: "Der Abend war so gewollt, und Toni geht es danach gut.",
        },
        {
          text: "Alex und Sam haben frei, spielen drei Stunden zusammen und reden noch lange darüber.",
          target: 0,
          feedback: "Drei Stunden sind hier kein Problem. Beide wollten es, und es hat ihnen gutgetan.",
        },
        {
          text: "Sam will die Bewerbung nicht sehen, scrollt eine Stunde und ärgert sich danach.",
          target: 1,
          feedback: "Sam weicht aus und fühlt sich hinterher schlechter.",
        },
        {
          text: "Kim fürchtet sich vor einem Anruf und schaut Clips, bis die Praxis geschlossen hat.",
          target: 1,
          feedback: "Die Clips haben den Anruf verdrängt, und die Furcht ist morgen noch da.",
        },
        {
          text: "Toni war gestern 40 Minuten in einem sozialen Netzwerk.",
          target: 2,
          feedback: "Die Minuten allein genügen nicht. Du weißt weder den Grund noch das Gefühl danach.",
        },
        {
          text: "Alex hat abends Beiträge gelesen und selbst nichts geschrieben.",
          target: 2,
          feedback: "Aus stillem Mitlesen allein folgt noch nichts. Es fehlen Grund, Gefühl und Folgen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam hat gestern eine Stunde Videos geschaut, um die Bewerbung nicht öffnen zu müssen, und war danach gereizt. Heute sagt Sam: „Ab morgen nur noch 30 Minuten Handy.“ Geh die drei Fragen durch und sag, warum die Minutenzahl allein wenig hilft.",
        hints: [
          "Warum hat Sam angefangen?",
          "Wie ging es Sam danach, und was blieb liegen?",
          "Was würde sich ändern, wenn Sam nur 30 Minuten ausweicht?",
        ],
        model:
          "Sam hat angefangen, um die Bewerbung nicht zu sehen. Danach war Sam gereizt, und die Bewerbung lag noch da. Das spricht für Flucht. Mit 30 Minuten wäre der Grund derselbe, Sam würde nur kürzer ausweichen. Besser ist ein kleiner Handgriff zuerst, etwa die Anzeige zu öffnen. Danach kann Sam ohne schlechtes Gewissen schauen.",
        criteria: [
          "Du beantwortest alle drei Fragen für Sams Abend.",
          "Du erklärst, warum weniger Minuten den Grund nicht ändern.",
          "Du nennst einen Vorschlag, der am Ausweichen ansetzt.",
        ],
      },
      2: {
        prompt:
          "Toni kommt vom Spätdienst, spielt bis ein Uhr am Handy und sagt: „Das brauche ich zum Runterkommen, und Spaß macht es auch.“ Am Morgen ist Toni müde. Beurteile den Abend mit den drei Fragen und schlag eine Änderung vor, die das Spielen nicht verbietet.",
        hints: [
          "Welche der drei Antworten fallen gut aus?",
          "Was ist weggefallen?",
          "Wie könnte Toni spielen und trotzdem genug schlafen?",
        ],
        model:
          "Grund und Gefühl sind in Ordnung: Toni will abschalten, und das Spielen macht Spaß. Weggefallen ist aber Schlaf, deshalb ist Toni am Morgen müde. Toni muss nicht aufhören. Ein Ende vor dem Start würde reichen, zum Beispiel drei Runden, und danach kommt das Handy ans Ladekabel im Flur.",
        criteria: [
          "Du trennst, was am Abend gut war und was nicht.",
          "Du benennst den Schlaf als das, was weggefallen ist.",
          "Dein Vorschlag lässt das Spielen zu.",
        ],
      },
    },
  },
  {
    id: "serien-spiele-schlusspunkt",
    lb: 3,
    title: "Serien und Spiele mit Schlusspunkt",
    subtitle: "Das Ende festlegen, bevor es losgeht",
    intro:
      "Eine Folge wollte Alex schauen. Jetzt ist es 23:20 Uhr, und die vierte läuft. Ausgesucht hat Alex sie nicht. Sie fing einfach an, während Alex noch überlegte, ob das eine gute Idee ist.",
    paragraphs: [
      {
        text: "Startet die nächste Folge von selbst, brauchst du keinen Grund zum Weiterschauen, sondern einen zum Aufhören. In einem Versuch schaltete die Hälfte von 76 Netflix-Nutzenden in den USA die automatische Wiedergabe aus. Sie schauten danach pro Tag rund 20 Minuten weniger als die andere Hälfte. Der Versuch war klein und dauerte höchstens 17 Tage.",
        claims: [
          {
            statement: "Ohne automatische Wiedergabe wurde weniger geschaut, etwa 20 Minuten am Tag (76 Personen).",
            kind: "experiment",
            refs: ["schaffner-2025"],
          },
        ],
      },
      {
        text: "Leg den Schlusspunkt fest, bevor du anfängst. Dann ist der Drang weiterzuschauen noch klein. Sag dir, nach welcher Folge oder Runde Schluss ist und was danach kommt: „Wenn der Abspann der zweiten Folge läuft, dann putze ich mir die Zähne.“ Bei sozialen Medien half es, sich vorher selbst eine Grenze zu setzen.",
        claims: [
          {
            statement: "Vorab selbst gesetzte Grenzen senkten die Nutzung sozialer Medien deutlich.",
            kind: "experiment",
            refs: ["allcott-2022"],
          },
          {
            statement: "Lege das Ende fest, solange der Drang zum Weitermachen noch klein ist.",
            kind: "recommendation",
            refs: ["duckworth-2016", "sheeran-2025"],
          },
        ],
      },
      {
        text: "Viele Spiele haben keinen Abspann. Such dir dort einen Punkt, an dem das Aufhören leichtfällt: das Ende einer Runde, einen Speicherpunkt, den Abschluss einer Aufgabe. Spielst du mit anderen, kündige deine letzte Runde vorher an. So lässt du niemanden mitten im Spiel sitzen.",
        claims: [
          {
            statement: "Plane die Situation vorher, statt dich am Ende gegen den Drang zu stemmen.",
            kind: "recommendation",
            refs: ["duckworth-2016"],
          },
        ],
      },
      {
        text: "Spielen ist nicht der Feind der Erholung. In einer Befragung von 491 Erwachsenen berichteten Spielende, dass sie nach der Arbeit besser abschalten und entspannen können als Menschen, die nicht spielen. Ob das am Spielen liegt, zeigt eine einmalige Befragung nicht.",
        claims: [
          {
            statement: "Spielende berichteten mehr Abschalten und Entspannung nach der Arbeit, die Ursache ist offen.",
            kind: "association",
            refs: ["collins-2014"],
          },
        ],
      },
      {
        text: "Viel zu spielen ist noch keine Krankheit. Von einer Computerspielstörung spricht die Weltgesundheitsorganisation erst, wenn drei Dinge zusammenkommen: Die Kontrolle über das Spielen fehlt, Spielen verdrängt andere Interessen und den Alltag, und es geht trotz Schäden weiter. Außerdem muss das Leben deutlich darunter leiden, in der Regel über mindestens zwölf Monate. Das trifft nur einen kleinen Teil der Spielenden.",
        claims: [
          {
            statement: "Zur Computerspielstörung gehört eine erhebliche Beeinträchtigung, in der Regel über mindestens zwölf Monate.",
            kind: "recommendation",
            refs: ["who-gaming"],
          },
          {
            statement: "Fachleute warnen davor, ein intensives Hobby vorschnell zur Sucht zu erklären.",
            kind: "recommendation",
            refs: ["billieux-2015"],
          },
        ],
      },
    ],
    takeaway:
      "Leg das Ende vorher fest, schalte die automatische Wiedergabe aus und sag dir, was danach kommt. Viel Spielen allein ist keine Störung.",
    safetyNotes: [
      {
        title: "Wenn das Spielen nicht mehr aufhört",
        body: "Dir entgleitet seit Monaten die Kontrolle, und Arbeit, Familie oder Gesundheit leiden darunter? Dann such dir Unterstützung, auch wenn noch kein Jahr vergangen ist. Die BIÖG-Telefonberatung zur Suchtvorbeugung (0221 892031) nennt dir Beratungsstellen in der Nähe, das DHS-Verzeichnis ebenso. Ob eine Störung vorliegt, klären Fachleute.",
        refs: ["who-gaming", "bioeg-sucht", "dhs-verzeichnis"],
      },
    ],
    figureId: "evening-exits",
    quiz: {
      question: "Wann spricht die Weltgesundheitsorganisation von einer Computerspielstörung?",
      answer: "Wenn Kontrolle fehlt und das Leben längere Zeit deutlich leidet.",
      wrong: [
        "Wenn jemand fast jeden Abend länger als zwei Stunden lang spielt.",
        "Wenn jemand nach dem Spielen oft müde ist und schlecht einschläft.",
      ],
      explanation:
        "Entscheidend sind der Kontrollverlust und die erhebliche Beeinträchtigung, in der Regel über mindestens zwölf Monate. Eine Stundenzahl nennt die WHO nicht, und ein müder Morgen reicht nicht aus.",
    },
    workshop: {
      kind: "timeline",
      title: "Alex’ Abend mit Schlusspunkt",
      instruction: "Bring die Schritte in die Reihenfolge, in der Alex sie braucht. Was muss feststehen, bevor der Fernseher läuft?",
      entries: [
        {
          text: "Alex nimmt sich zwei Folgen vor und weiß, dass danach Zähneputzen kommt.",
          target: 0,
          feedback: "Das Ende steht fest, bevor irgendetwas läuft.",
        },
        {
          text: "Dazu passend schaltet Alex die automatische Wiedergabe aus.",
          target: 1,
          feedback: "Jetzt kann keine Folge mehr von selbst anfangen.",
        },
        {
          text: "Alex startet die erste Folge.",
          target: 2,
          feedback: "Alles ist vorbereitet, der gemütliche Teil beginnt.",
        },
        {
          text: "Das Bild bleibt stehen, und Alex startet die zweite Folge selbst.",
          target: 3,
          feedback: "Weiterschauen ist jetzt eine Entscheidung. Die zweite Folge war geplant.",
        },
        {
          text: "Der Abspann läuft, Alex macht den Fernseher aus und geht ins Bad.",
          target: 4,
          feedback: "Der Schlusspunkt löst den nächsten Schritt aus, ganz ohne neue Diskussion.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex sagt: „Heute schaue ich nur eine Folge.“ Meistens werden es vier. Baue Alex einen Abend mit Schlusspunkt. Nenne eine Einstellung, ein festes Ende und einen Wenn-Dann-Satz für danach.",
        hints: [
          "Was startet die nächste Folge, ohne dass Alex etwas tut?",
          "An welchem Moment merkt Alex sicher, dass Schluss ist?",
          "Was macht Alex direkt danach?",
        ],
        model:
          "Alex legt zuerst zwei Folgen fest, denn eine ist bisher nie realistisch gewesen. Dann schaltet Alex die automatische Wiedergabe aus. Der Satz lautet: „Wenn der Abspann der zweiten Folge läuft, dann schalte ich aus und gehe ins Bad.“ So muss Alex um halb elf nicht mehr mit sich verhandeln.",
        criteria: [
          "Du änderst etwas an der Wiedergabe oder am Gerät.",
          "Das Ende ist ein Moment, den man nicht übersehen kann.",
          "Der Wenn-Dann-Satz nennt eine konkrete Handlung.",
        ],
      },
      2: {
        prompt:
          "Sams Bruder spielt fast jeden Abend drei Stunden online. Er geht zur Arbeit, trifft Freunde und hört auf, wenn das Essen fertig ist. Die Mutter sagt: „Der Junge ist spielsüchtig.“ Prüfe das anhand der WHO-Merkmale. Was müsste anders sein, damit du zu einer Beratung rätst?",
        hints: [
          "Welche drei Merkmale nennt die WHO?",
          "Leidet sein Alltag deutlich?",
          "Welche Veränderungen wären ein Grund, Hilfe zu holen?",
        ],
        model:
          "Die Beschreibung spricht nicht für eine Computerspielstörung. Er kann aufhören, und Arbeit und Freunde kommen nicht zu kurz. Drei Stunden sind viel, die Zahl allein sagt aber nichts über eine Krankheit. Zu einer Beratung würde ich raten, wenn er über Monate nicht mehr aufhören kann, alles andere unwichtig wird und er trotz Ärger bei der Arbeit weiterspielt. Eine Diagnose stelle ich nicht.",
        criteria: [
          "Du prüfst Kontrolle, Vorrang vor anderem und Weiterspielen trotz Schäden.",
          "Du erklärst, warum die Stundenzahl nicht reicht.",
          "Du nennst Veränderungen, bei denen Beratung sinnvoll ist.",
        ],
      },
    },
  },
  {
    id: "smartphone-umgebung",
    lb: 3,
    title: "Das Handy unattraktiver machen",
    subtitle: "Bremsen einbauen und Platz für etwas anderes schaffen",
    intro:
      "Sams Handy liegt beim Essen neben dem Teller. Leuchtet es auf, geht die Hand hin, noch bevor Sam darüber nachdenkt. „Ich muss mich mehr zusammenreißen“, sagt Sam. Alex fragt: „Und wenn es im Flur läge?“",
    paragraphs: [
      {
        text: "Ein Handy stört schon, wenn es sich nur meldet. In einem Versuch lösten 166 Studierende eine Konzentrationsaufgabe. Kam dabei ein Anruf oder eine Nachricht an, schnitten sie schlechter ab, auch wenn sie das Handy nicht anfassten. In einem zweiten Versuch lebten 221 Studierende eine Woche mit Hinweisen und eine Woche ohne, mit dem Handy außer Reichweite. In der Woche ohne Hinweise berichteten sie weniger Unruhe und waren aufmerksamer.",
        claims: [
          {
            statement: "Schon ein ankommender Hinweis lenkt ab, auch wenn man das Handy nicht anfasst.",
            kind: "experiment",
            refs: ["stothart-2015", "kushlev-2016"],
          },
        ],
      },
      {
        text: "Manche Apps bauen eine kurze Wartezeit ein und fragen dann, ob du wirklich weitermachen willst. In einem Feldversuch mit 280 Personen brachen diese nach so einer Pause 36 % der Startversuche ab. Ein Zusatzversuch prüfte die Bausteine einzeln, und zwar vor Videoclips aus sozialen Medien. Am stärksten wirkte das Angebot abzubrechen, etwas schwächer das Warten. Ein bloßer Satz zum Nachdenken brachte nichts. Der Erfinder der App hat an der Studie mitgearbeitet.",
        claims: [
          {
            statement: "Vor Videoclips wirkte das Angebot abzubrechen am stärksten, Warten schwächer, eine bloße Mahnung nicht (500 Personen).",
            kind: "experiment",
            refs: ["gruening-2023"],
          },
        ],
      },
      {
        text: "Am einfachsten ist ein anderer Ort. Was in Griffweite liegt, nimmst du leichter in die Hand. Lade das Handy im Flur statt neben dem Sofa. Lösche Apps, die du nur aus Gewohnheit öffnest, oder nimm sie vom ersten Bildschirm. Mit solchen Bremsen setzt du früh an, wenn der Drang noch schwach ist.",
        claims: [
          {
            statement: "Verändere Ort und Umgebung, bevor der Griff zum Handy zur Willensfrage wird.",
            kind: "recommendation",
            refs: ["duckworth-2016"],
          },
        ],
      },
      {
        text: "Eine Sperre durchzuhalten ist schwer. Im Versuch ohne mobiles Internet schafften es nur 119 von 467 Personen an mindestens 10 von 14 Tagen. Im Schnitt verbrachten die Teilnehmenden in dieser Zeit mehr Stunden mit Menschen, Bewegung und Natur. Ob ein bereitgelegter Ersatz beim Durchhalten hilft, hat der Versuch nicht geprüft. Ein praktischer Rat ist es trotzdem: Entscheide vorher, was an die Stelle des Handys tritt, und leg es bereit, zum Beispiel das aufgeschlagene Buch, die gestimmte Gitarre, die Schuhe für den Spaziergang.",
        claims: [
          {
            statement: "Nur etwa jede vierte Person hielt die Sperre des mobilen Internets weitgehend durch.",
            kind: "experiment",
            refs: ["castelo-2025"],
          },
        ],
      },
      {
        text: "Wichtiges muss weiter ankommen. Im Modus „Nicht stören“ kannst du einzelne Personen und Apps zulassen, zum Beispiel den Pflegedienst, das Kind oder eine Warn-App. Prüfe das mit einem Testanruf. Der Flugmodus passt nicht, wenn dich jemand erreichen muss. Anrufe über das Mobilfunknetz kommen dann nicht an und amtliche Warnungen per Cell Broadcast auch nicht.",
        claims: [
          {
            statement: "Personen und Apps lassen sich als Ausnahmen vom Modus „Nicht stören“ festlegen.",
            kind: "recommendation",
            refs: ["android-dnd", "apple-focus"],
          },
          {
            statement: "Warnungen per Cell Broadcast brauchen ein eingeschaltetes Handy ohne Flugmodus.",
            kind: "recommendation",
            refs: ["bbk-cell-broadcast", "bbk-nina"],
          },
        ],
      },
    ],
    takeaway:
      "Mach den Weg zum Handy länger und den Weg zur Alternative kürzer. Lass dabei die Anrufe durch, die wirklich wichtig sind.",
    figureId: "two-ways",
    lab: "media-friction",
    quiz: {
      question: "Sam greift abends ständig zum Handy. Welche Idee setzt an der Umgebung an?",
      answer: "Das Handy lädt im Flur, auf dem Sofa liegt das Buch bereit.",
      wrong: [
        "Sam nimmt sich ganz fest vor, heute Abend stark zu bleiben.",
        "Sam liest vor jedem Öffnen den Satz: „Muss das jetzt sein?“",
      ],
      explanation:
        "Der längere Weg bremst, und das Buch liegt schon bereit. Ein Vorsatz ändert nichts an der Umgebung. Eine bloße Mahnung hatte im Versuch keine messbare Wirkung.",
    },
    workshop: {
      kind: "classify",
      title: "Was bewirkt die Änderung?",
      instruction: "Ordne jede Idee danach, was sie leistet.",
      categories: ["Bremst das Handy", "Erleichtert etwas anderes", "Hält Wichtiges erreichbar", "Nur ein Vorsatz"],
      entries: [
        {
          text: "Das Ladekabel zieht vom Sofa in den Flur um.",
          target: 0,
          feedback: "Jeder Blick kostet jetzt ein paar Schritte.",
        },
        {
          text: "Vor der App kommen zehn Sekunden Pause und ein Knopf „Doch nicht“.",
          target: 0,
          feedback: "Warten und ein leichter Ausstieg, beides wirkte im Versuch mit Videoclips.",
        },
        {
          text: "Das Buch liegt aufgeschlagen auf dem Sofakissen.",
          target: 1,
          feedback: "Der Weg zur Alternative ist kurz geworden.",
        },
        {
          text: "Die Karten für das Spiel mit Alex liegen schon auf dem Tisch.",
          target: 1,
          feedback: "Der Abend mit Alex kann sofort beginnen.",
        },
        {
          text: "Anrufe vom Pflegedienst klingeln auch bei „Nicht stören“ durch.",
          target: 2,
          feedback: "Diese Ausnahme hält das Wichtige offen. Ein Testanruf zeigt, ob sie klappt.",
        },
        {
          text: "Sam will ab heute wirklich weniger schauen.",
          target: 3,
          feedback: "Das ist ein Wunsch. Am Handy, am Weg und am Abend ändert sich noch nichts.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam möchte abends wieder lesen, landet aber immer am Handy. Plane eine Bremse, eine Erleichterung und eine Ausnahme für wichtige Anrufe. Begründe jede in einem Satz.",
        hints: [
          "Wo liegt das Handy, und wo liegt das Buch?",
          "Was macht das Öffnen der App mühsamer?",
          "Wer muss Sam abends erreichen können?",
        ],
        model:
          "Als Bremse lädt Sam das Handy im Flur, dann kostet jeder Blick einen Weg. Als Erleichterung liegt das Buch aufgeschlagen auf dem Sofa, damit sofort etwas anderes da ist. Als Ausnahme dürfen Alex und Sams Vater auch bei „Nicht stören“ anrufen. So geht im Notfall nichts verloren.",
        criteria: [
          "Die Bremse verändert Ort, App oder Hinweise.",
          "Du legst etwas bereit, das an die Stelle des Handys tritt.",
          "Wichtige Anrufe kommen weiter an.",
        ],
      },
      2: {
        prompt:
          "Kim schaltet abends das Handy in den Flugmodus, „damit endlich Ruhe ist“. Kims Kind übernachtet heute zum ersten Mal bei Freunden. Zeig Kim, was daran schiefgehen kann, und baue eine Lösung, bei der Kim Ruhe hat und erreichbar bleibt.",
        hints: [
          "Was kommt im Flugmodus alles nicht an?",
          "Wer muss durchkommen?",
          "Was macht Kim mit der ruhigen Zeit?",
        ],
        model:
          "Im Flugmodus klingelt das Handy auch dann nicht, wenn die Gastfamilie anruft, und Warnungen per Cell Broadcast kommen nicht an. Kim stellt stattdessen „Nicht stören“ ein und lässt die Nummer der Gastfamilie und die Warn-App zu. Vorher macht Kim einen Testanruf. Das Handy liegt mit lautem Klingelton im Flur, und Kim nimmt sich das Strickzeug aufs Sofa.",
        criteria: [
          "Du erklärst, was der Flugmodus verhindert.",
          "Du lässt gezielt die Gastfamilie durch und testest das.",
          "Kim hat etwas, das an die Stelle des Handys tritt.",
        ],
      },
    },
  },
  {
    id: "feierabend-alkohol",
    lb: 3,
    title: "Das Glas am Abend",
    subtitle: "Was Alkohol mit der Nacht macht",
    intro:
      "„Das habe ich mir verdient“, sagt Alex und schenkt sich nach dem langen Tag ein Glas Wein ein. Es soll beim Abschalten helfen und beim Schlafen gleich mit. Der erste Teil fühlt sich oft so an. Beim zweiten lohnt sich ein genauer Blick.",
    paragraphs: [
      {
        text: "Eine Auswertung von 27 Studien hat verglichen, wie Menschen mit und ohne Alkohol schlafen. Schon bei niedrigen Mengen begann der Traumschlaf (REM-Schlaf) später und fiel kürzer aus. Niedrig heißt dort: bis 0,50 g Alkohol pro Kilogramm Körpergewicht, ungefähr zwei Standardgetränke. Mit jeder größeren Menge nahm die Störung zu.",
        claims: [
          {
            statement: "Schon etwa zwei Standardgetränke verkürzten den Traumschlaf, größere Mengen noch stärker.",
            kind: "experiment",
            refs: ["gardiner-2025"],
          },
        ],
      },
      {
        text: "Und das schnellere Einschlafen? Bei großen Mengen sind sich die Übersichten einig. Bei kleinen widersprechen sie sich: Eine ältere von 2013 fand es bei jeder Menge, und auch das BIÖG schreibt, dass man nach Alkohol schneller einschläft. Die neuere sah es erst ab 0,85 g pro Kilogramm, ungefähr fünf Standardgetränken. Schneller eingeschlafen heißt aber nicht besser geschlafen.",
        claims: [
          {
            statement: "Nach viel Alkohol schliefen Menschen schneller ein. Ob das auch für kleine Mengen gilt, ist strittig.",
            kind: "experiment",
            refs: ["ebrahim-2013", "gardiner-2025", "kdl-schlaf"],
          },
        ],
      },
      {
        text: "Oft heißt es, Alkohol mache die zweite Nachthälfte unruhig. So beschreibt es die ältere Übersicht, und auch das BIÖG schreibt von häufigerem Aufwachen. Die neuere ist vorsichtiger: Für Wachzeiten und gesamte Schlafdauer waren die Ergebnisse zu ungenau für ein Urteil. Klarer ist die Sache beim Traumschlaf. Dass er später beginnt, fanden beide schon bei kleinen Mengen. Dass er kürzer wird, sah die ältere deutlich erst ab mittleren Mengen.",
        claims: [
          {
            statement: "Mehr Unruhe in der zweiten Nachthälfte wird beschrieben, ihr Ausmaß ist unsicher.",
            kind: "experiment",
            refs: ["ebrahim-2013", "kdl-schlaf", "gardiner-2025"],
          },
          {
            statement: "Nach Alkohol beginnt der Traumschlaf später, das fanden beide Übersichten schon bei kleinen Mengen.",
            kind: "experiment",
            refs: ["ebrahim-2013", "gardiner-2025"],
          },
        ],
      },
      {
        text: "Eine sichere Menge gibt es nicht. Die Deutsche Hauptstelle für Suchtfragen nennt deshalb keine Grenzwerte mehr. Ihr Rat: am besten gar keinen Alkohol, und wenn doch, dann so wenig wie möglich. Die Deutsche Gesellschaft für Ernährung empfiehlt ebenfalls, darauf zu verzichten. In Schwangerschaft und Stillzeit, für Kinder und Jugendliche und zusammen mit vielen Medikamenten gilt: gar keinen.",
        claims: [
          {
            statement: "DHS und DGE raten, am besten keinen Alkohol zu trinken. Einen sicheren Grenzwert nennen sie nicht.",
            kind: "recommendation",
            refs: ["dhs-empfehlung", "dge-alkohol", "who-alkohol"],
          },
        ],
      },
      {
        text: "Hinter dem Glas steckt oft ein Wunsch: Der Arbeitstag soll jetzt vorbei sein. Diesen Wunsch erfüllt auch ein anderes festes Zeichen, etwa umziehen, eine Runde um den Block oder ein alkoholfreies Lieblingsgetränk. Möchtest du weniger trinken, sprich es in der Hausarztpraxis an. Schon ein kurzes Gespräch kann helfen: In 34 Studien aus Hausarztpraxen und Notaufnahmen tranken Menschen mit riskantem Konsum danach im Schnitt 20 g Alkohol pro Woche weniger als ohne Gespräch, gemessen nach einem Jahr. In den Studien aus Hausarztpraxen waren es 26 g.",
        claims: [
          {
            statement: "Kurze Gespräche in Hausarztpraxen und Notaufnahmen senkten die Trinkmenge um etwa 20 g pro Woche (34 Studien).",
            kind: "experiment",
            refs: ["kaner-2018"],
          },
        ],
      },
    ],
    takeaway:
      "Alkohol stört den Traumschlaf, das beginnt schon bei kleinen Mengen. Such dir ein anderes Zeichen für den Feierabend. Wer viel trinkt, hört nur mit ärztlicher Begleitung auf.",
    safetyNotes: [
      {
        title: "Wer viel trinkt, hört nicht allein von heute auf morgen auf",
        body: "Nach längerem täglichem oder starkem Trinken kann ein plötzlicher Entzug lebensgefährlich werden. Geh deshalb zuerst in eine Arztpraxis; der Entzug wird dort oder in einer Klinik begleitet. Krampfanfall, Verwirrtheit oder Bewusstseinsstörung: sofort 112. Beratung bekommst du beim BIÖG unter 0221 892031 oder in einer Stelle aus dem DHS-Verzeichnis, auch als Angehörige oder Angehöriger.",
        refs: ["kdl-entzug", "gbund-notfall", "bioeg-sucht", "dhs-verzeichnis"],
      },
      {
        title: "Alkohol und Schlafmittel nie zusammen",
        body: "Beides dämpft. Zusammen kann sich die betäubende Wirkung verstärken. Frag bei anderen Medikamenten in der Apotheke nach.",
        refs: ["kdl-schlaf", "dhs-empfehlung"],
      },
    ],
    figureId: "alcohol-night",
    quiz: {
      question: "Was stimmt über das Glas Wein zum Einschlafen?",
      answer: "Schon wenig Alkohol lässt den Traumschlaf später beginnen.",
      wrong: [
        "Kleine Mengen vertiefen den Schlaf bis zum nächsten Morgen.",
        "Erst wer fünf Gläser trinkt, verliert etwas vom Traumschlaf.",
      ],
      explanation:
        "Das fanden beide Übersichten schon bei kleinen Mengen, und mit mehr Alkohol nahm die Störung zu. Ob ein Glas auch schneller einschlafen lässt, ist strittig.",
    },
    workshop: {
      kind: "classify",
      title: "Belegt, unsicher oder falsch?",
      instruction: "Wie gut ist jede Aussage nach dieser Lektion gestützt?",
      categories: ["Gut belegt", "Noch unsicher", "Falsch"],
      entries: [
        {
          text: "Nach Alkohol beginnt der Traumschlaf im Schnitt später.",
          target: 0,
          feedback: "Das fanden beide Übersichten, schon bei kleinen Mengen.",
        },
        {
          text: "Kurze Gespräche in der Hausarztpraxis senken die Trinkmenge im Schnitt etwas.",
          target: 0,
          feedback: "In den Hausarztpraxen waren es nach einem Jahr rund 26 g Alkohol pro Woche weniger, mit den Notaufnahmen zusammen rund 20 g.",
        },
        {
          text: "Schon ein Glas Wein lässt schneller einschlafen.",
          target: 1,
          feedback: "Die ältere Übersicht fand das bei jeder Menge, die neuere erst ab etwa fünf Standardgetränken.",
        },
        {
          text: "Alkohol verlängert die Wachzeiten in der Nacht.",
          target: 1,
          feedback: "Es wird oft beschrieben. In der neueren Auswertung blieb offen, wie groß der Unterschied ist.",
        },
        {
          text: "Ein Glas Rotwein ist gut für den Schlaf.",
          target: 2,
          feedback: "Selbst wenn du schneller einschläfst, beginnt der Traumschlaf später. Und eine sichere Menge gibt es nicht.",
        },
        {
          text: "Wer seit Jahren täglich viel trinkt, hört am besten sofort und allein auf.",
          target: 2,
          feedback: "Das kann lebensgefährlich sein. Der erste Weg führt in die Arztpraxis.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex sagt: „Mit zwei Gläsern Wein schlafe ich einfach besser.“ Antworte freundlich und genau. Sag, was belegt ist und was unsicher bleibt, und biete ein anderes Zeichen für den Feierabend an.",
        hints: [
          "Was passiert mit dem Traumschlaf?",
          "Worüber sind sich die Übersichten beim Einschlafen nicht einig?",
          "Welcher Wunsch steckt hinter dem Glas?",
        ],
        model:
          "Ich verstehe, dass dir der Wein beim Runterkommen hilft. Vielleicht schläfst du damit sogar schneller ein, bei kleinen Mengen widersprechen sich die Studien da. Nur beginnt danach der Traumschlaf später, und je mehr man trinkt, desto stärker ist er gestört. Wie oft man nachts aufwacht, ist noch nicht genau geklärt. Vielleicht brauchst du vor allem einen Punkt, an dem der Arbeitstag endet. Magst du dich gleich umziehen und eine Runde mit mir gehen?",
        criteria: [
          "Du nennst die Wirkung auf den Traumschlaf richtig.",
          "Du sagst, was noch unsicher ist.",
          "Du bietest ein anderes Zeichen für den Feierabend an, ohne Alex zu belehren.",
        ],
      },
      2: {
        prompt:
          "Eine Kollegin erzählt Toni, dass sie seit Jahren jeden Abend eine Flasche Wein trinkt. Am Wochenende will sie allein zu Hause aufhören, „kalt, dann habe ich es hinter mir“. Was sagt Toni?",
        hints: [
          "Warum ist dieser Plan gefährlich?",
          "Wer sollte vorher dabei sein?",
          "Bei welchen Zeichen zählt jede Minute?",
        ],
        model:
          "Toni sagt: „Gut, dass du aufhören willst. Mach es bitte nicht allein. Nach so langer Zeit kann der Körper mit Krampfanfällen oder Verwirrtheit reagieren, und das ist lebensgefährlich. Geh am Montag in die Hausarztpraxis, dort wird der Entzug geplant. Ich komme gern mit.“ Hat sie schon aufgehört und bekommt einen Krampf oder wird verwirrt, ruft Toni die 112 und bleibt bei ihr.",
        criteria: [
          "Du erklärst, warum plötzliches Aufhören gefährlich sein kann.",
          "Der erste Schritt führt in eine Arztpraxis.",
          "Du nennst Krampfanfall oder Verwirrtheit und die 112.",
        ],
      },
    },
  },
];
