import { R } from "../data/rechtsstand";
import type { Lesson } from "../model/types";
import { safety } from "./safety";

/** Lernbereich 2 · Auf Augenhöhe reden (concept, section 5.3). No sentence here is said to convince anyone. */
export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "selbstbestimmung-achten",
    lb: 2,
    title: "Deine Eltern entscheiden",
    subtitle: "Zwischen Schutz und Selbstbestimmung abwägen",
    intro:
      "Gerda, 79, steigt zum Fensterputzen auf eine wacklige Leiter. Alex will die Leiter beim nächsten Besuch heimlich mitnehmen. „Nur zur Sicherheit“, sagt Alex. Sam fragt: „Dürfen wir das einfach?“",
    paragraphs: [
      {
        text: "Gerda ist erwachsen. Erwachsene dürfen Dinge tun, die andere unvernünftig finden, auch mit 79. Das Alter ändert daran nichts. Nicht einmal ein Gericht darf eine Betreuung einrichten, wenn jemand sie aus freiem Willen ablehnt. Auch wer Pflege braucht, behält beide Rechte: möglichst selbstbestimmt zu leben und vor Gefahren geschützt zu werden.",
        claims: [
          {
            statement: "Gegen den freien Willen eines Volljährigen darf keine Betreuung bestellt werden.",
            kind: "law",
            refs: ["bgb-1814"],
          },
          {
            statement: "Die Pflege-Charta nennt beides als Recht pflegebedürftiger Menschen: ein möglichst selbstbestimmtes Leben und den Schutz vor Gefahren für Leib und Seele.",
            kind: "recommendation",
            refs: ["pflege-charta"],
          },
        ],
      },
      {
        text: "Schutz und Freiheit ziehen oft in verschiedene Richtungen. Nimmt Alex die Leiter mit, verschwindet eine Gefahr. Gerda verliert aber auch etwas: eine Arbeit, die Gerda selbst erledigt hat, und vielleicht das Vertrauen zu Alex. Frag deshalb in beide Richtungen. Was kann passieren, wenn wir nichts tun? Und was geht verloren, wenn wir eingreifen?",
        claims: [
          {
            statement: "Für Menschen mit Demenz empfiehlt die Deutsche Alzheimer Gesellschaft: die Freiheit nicht unnötig einschränken, zum Wohl der Person handeln und gefährdete Dritte schützen.",
            kind: "recommendation",
            refs: ["dalzg-gefaehrdung"],
          },
        ],
      },
      {
        text: "Vier Fragen ordnen deine Sorge. Was genau befürchte ich? Kennt Gerda die Gefahr und versteht die Folgen? Trifft es nur Gerda oder auch andere? Welcher kleine Schritt macht es sicherer, ohne Gerda etwas wegzunehmen? Bei der Leiter gibt es mehrere: eine standfeste Leiter mit Haltebügel, putzen nur, wenn jemand da ist, oder eine Hilfe für die oberen Scheiben. Bleibt ein Rest an Gefahr, sprecht offen darüber, ob ihr damit leben könnt.",
        claims: [
          {
            statement: "Bei Demenz gilt als Reihenfolge: Ursachen suchen, die Umgebung anpassen und dann mit allen Beteiligten offen besprechen, ob die verbleibende Gefahr tragbar ist.",
            kind: "recommendation",
            refs: ["dalzg-gefaehrdung"],
          },
        ],
      },
      {
        text: "Sagt Gerda Nein, ist das für sich genommen kein Zeichen von Krankheit. In einer Befragung von 189 Paaren aus Eltern und erwachsenen Kindern sagten gut 77 % der Kinder, dass ihre Eltern sich zumindest manchmal stur verhalten. Von den Eltern sagten das 66 % über sich selbst. Was von außen stur aussieht, kann heißen: Das will ich noch selbst können. Frag danach.",
        claims: [
          {
            statement: "Von 189 Paaren aus Eltern und erwachsenen Kindern berichteten gut 77 % der Kinder und 66 % der Eltern, dass die Eltern zumindest manchmal stur sind. Die Kinder sahen mehr Sturheit als die Eltern selbst.",
            kind: "association",
            refs: ["heid-2016"],
          },
        ],
      },
      {
        text: `Zwei Dinge verschieben die Grenze. Erstens: Andere sind in Gefahr, zum Beispiel auf der Straße oder durch einen vergessenen Herd im Mehrfamilienhaus. Zweitens: Eine Krankheit nimmt das Verstehen, und Gerda kann die Folgen nicht mehr überblicken. Ist jemand akut in Gefahr, rufst du ${R.notruf} oder ${R.polizei}. Sonst holst du Hilfe in der Praxis und bei der bevollmächtigten Person. Kann Gerda nicht mehr selbst entscheiden und gibt es keine Vollmacht, ist das Betreuungsgericht zuständig. Auch dann zählen Gerdas Wünsche, und es gilt der kleinste Eingriff, der hilft.`,
        claims: [
          {
            statement: "Auch eine gerichtlich bestellte Betreuung folgt den Wünschen der betreuten Person. Abweichen darf sie zum Beispiel, wenn sich die Person sonst erheblich gefährdet und das wegen ihrer Krankheit nicht erkennt.",
            kind: "law",
            refs: ["bgb-1821"],
          },
          {
            statement: "Auch bei Demenz soll man zuerst den Willen der Person erkunden und eine Ablehnung achten.",
            kind: "recommendation",
            refs: ["dalzg-selbstbestimmung"],
          },
        ],
      },
    ],
    takeaway:
      "Deine Eltern entscheiden, auch wenn du es anders machen würdest. Frag in beide Richtungen und such den kleinsten Schritt, der hilft. Sind andere in Gefahr oder nimmt eine Krankheit das Verstehen, hol Hilfe.",
    safetyNotes: safety("sudden", "driving", "restraint"),
    safetyFirst: true,
    figureId: "freedom-scale",
    quiz: {
      question: "Gerda kennt die Sturzgefahr und will trotzdem weiter selbst Fenster putzen. Was ist der beste nächste Schritt?",
      answer: "Offen sagen, was dir Sorgen macht, und mit Gerda eine sicherere Lösung suchen.",
      wrong: [
        "Die Leiter beim nächsten Besuch mitnehmen und erst danach mit Gerda darüber reden.",
        "Beim Gericht eine Betreuung anregen, weil Gerda die Gefahr offenbar nicht ernst nimmt.",
      ],
      explanation:
        "Gerda versteht die Folgen, und es trifft nur Gerda selbst. Also entscheidet Gerda. Ein offenes Gespräch lässt Platz für kleine Schritte wie eine standfeste Leiter. Wer heimlich etwas wegnimmt, setzt Vertrauen aufs Spiel, und für eine Betreuung gibt es keinen Grund.",
    },
    workshop: {
      kind: "classify",
      title: "Wer ist jetzt am Zug?",
      instruction: "Ordne jeder Lage zu, wie es weitergeht.",
      categories: ["Die Eltern entscheiden selbst", "Erst abklären, was dahintersteckt", "Sofort handeln"],
      entries: [
        {
          text: "Walter will im alten Haus bleiben. Die Treppe ist steil, und Walter weiß das.",
          target: 0,
          feedback: "Walter kennt die Gefahr und trägt sie selbst. Ihr könnt über Handläufe und Licht reden, die Entscheidung bleibt bei Walter.",
        },
        {
          text: "Gerda isst fast jeden Tag Torte, obwohl die Praxis davon abrät.",
          target: 0,
          feedback: "Das ist Gerdas Leben und Gerdas Entscheidung. Eine Meinung darfst du haben, ein Verbot nicht aussprechen.",
        },
        {
          text: "Hilde sagt seit einigen Wochen, die Nachbarn vergiften das Essen, und isst kaum noch.",
          target: 1,
          feedback: "Neues Misstrauen kann von einer Krankheit kommen. Bald in die Praxis, denn Hilde isst zu wenig.",
        },
        {
          text: "Mehmet gibt an der Haustür mehrmals Geld weg und weiß am nächsten Tag nichts mehr davon.",
          target: 1,
          feedback: "Hier ist offen, ob Mehmet die Folgen noch überblickt. Sprecht mit der Praxis und klärt, wer mit Vollmacht helfen kann.",
        },
        {
          text: "Walter steht im Schlafanzug auf der Straße, ist seit einer Stunde verwirrt und erkennt Kim nicht.",
          target: 2,
          feedback: `Plötzliche Verwirrtheit ist ein Notfall: ${R.notruf}. Um Selbstbestimmung geht es in diesem Moment nicht.`,
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex will Gerdas Leiter heimlich mitnehmen. Schreib Alex eine kurze Nachricht: Was spricht dagegen, und was schlägst du stattdessen vor?",
        hints: [
          "Was verliert Gerda, wenn die Leiter plötzlich fehlt?",
          "Versteht Gerda die Gefahr, und trifft sie noch jemanden?",
          "Welcher kleine Schritt macht das Putzen sicherer?",
        ],
        model:
          "Alex, ich verstehe deine Sorge. Aber wenn die Leiter einfach weg ist, fühlt sich Gerda übergangen und erzählt uns das nächste Mal vielleicht nichts mehr. Gerda weiß, dass man stürzen kann, und bringt damit niemand anderen in Gefahr. Lass uns am Samstag offen sagen, was uns Angst macht, und zwei Dinge anbieten: eine standfeste Leiter mit Haltebügel, oder wir putzen die oberen Scheiben gemeinsam.",
        criteria: [
          "Du nennst, was Gerda durch das heimliche Wegnehmen verliert.",
          "Du sagst, dass Gerda die Folgen versteht und selbst entscheidet.",
          "Du schlägst mindestens einen kleinen Schritt vor, der das Putzen sicherer macht.",
        ],
      },
      2: {
        prompt:
          "Nimm eine Sorge aus deiner eigenen Familie oder diese: Walter, 84, geht im Winter allein im Wald spazieren und nimmt das Handy nicht mit. Beantworte die vier Fragen aus der Lektion und wähle einen kleinen Schritt.",
        hints: [
          "Schreib die Gefahr so genau auf, dass man sie prüfen könnte.",
          "Unterscheide: Trifft es nur Walter oder auch andere? Versteht Walter die Folgen?",
          "Ein guter Schritt nimmt nichts weg, was Walter wichtig ist.",
        ],
        model:
          "Ich befürchte, dass Walter auf Glatteis stürzt und niemand es merkt. Walter kennt die Gefahr und versteht die Folgen. Es trifft nur Walter. Der Spaziergang ist Walter wichtig, also soll er bleiben. Mein kleiner Schritt: Ich frage Walter, ob eine kurze Nachricht vor und nach dem Weg in Ordnung wäre, oder ob das Handy fest in die Jackentasche kommt. Sagt Walter Nein, lasse ich das stehen und frage beim nächsten Schnee noch einmal.",
        criteria: [
          "Deine Sorge ist genau beschrieben, nicht nur „es könnte etwas passieren“.",
          "Du hast geprüft, ob die Person die Folgen versteht und ob andere betroffen sind.",
          "Dein Schritt lässt der Person das, was ihr wichtig ist.",
        ],
      },
    },
  },
  {
    id: "hilfe-anbieten",
    lb: 2,
    title: "Hilfe anbieten, ohne zu bestimmen",
    subtitle: "Anlass, Frage und zwei Möglichkeiten",
    intro:
      "Kim ist zu Besuch bei Walter. Im Flur stehen drei Säcke Wäsche, der Kühlschrank ist fast leer. „So geht das nicht weiter“, sagt Kim, „ich bestelle dir jetzt eine Haushaltshilfe.“ Walter verlässt das Zimmer. Was wäre ein besserer Anfang gewesen?",
    paragraphs: [
      {
        text: "Druck macht Gespräche selten leichter. In einer Befragung von 383 erwachsenen Kindern hing Streiten mit einer schlechteren Beziehung zu den Eltern zusammen. Wer häufiger ruhig Gründe nannte, berichtete eher von einer guten Beziehung. Was davon Ursache ist und was Folge, zeigt eine Befragung nicht. Einen Satz, der Eltern sicher überzeugt, kennt niemand.",
        claims: [
          {
            statement: "Unter 383 erwachsenen Kindern hing Streiten mit einer schlechteren Beziehung zu den Eltern zusammen, Begründen mit einer besseren.",
            kind: "association",
            refs: ["heid-2017"],
          },
        ],
      },
      {
        text: "Drei Bausteine helfen dir beim Anfang. Zuerst der Anlass: Sag, was du gesehen hast, und bleib bei dir. „Mir ist aufgefallen, dass die Wäsche im Flur steht.“ Dann eine offene Frage: „Wie kommst du damit zurecht?“ oder „Was wünschst du dir?“ Jetzt hörst du zu. Erst danach kommen zwei Möglichkeiten, zwischen denen Walter wirklich wählen kann.",
        claims: [
          {
            statement: "Empfohlen wird, eigene Sorgen in Ich-Botschaften zu sagen, nach Wünschen zu fragen und Vorschläge vorsichtig zu machen.",
            kind: "recommendation",
            refs: ["pwnrw-reden"],
          },
        ],
      },
      {
        text: "Fang klein an. Eine Haushaltshilfe einmal in der Woche ist leichter anzunehmen als ein ganzer Plan. Klappt es, kommt später etwas dazu. So kann sich Walter an die Unterstützung gewöhnen. Am besten sprecht ihr darüber, bevor es eilt, und immer wieder, nicht nur einmal.",
        claims: [
          {
            statement: "Weil der Hilfebedarf meist nach und nach zunimmt, kann Unterstützung schrittweise dazukommen. Das Thema sollte früh und immer wieder zur Sprache kommen.",
            kind: "recommendation",
            refs: ["pwnrw-reden"],
          },
        ],
      },
      {
        text: "Walter darf Nein sagen. Ein Nein ist oft kein Ende, sondern der Stand von heute. Lass es stehen, bedank dich für die Offenheit und macht aus, wann ihr wieder darüber redet. Wenn du sofort nachlegst, geht es bald nicht mehr um die Wäsche, sondern darum, wer recht hat.",
        claims: [
          {
            statement: "Eltern dürfen Vorschläge ablehnen und brauchen oft Zeit zum Nachdenken. Wichtig ist, im Gespräch zu bleiben.",
            kind: "recommendation",
            refs: ["pwnrw-reden"],
          },
        ],
      },
      {
        text: "Zur Augenhöhe gehört auch deine Seite. Sag offen, was du übernehmen kannst und was nicht. „Ich kann jeden Sonntag anrufen und die Lieferung bestellen. Jedes Wochenende herfahren kann ich nicht.“ So entstehen keine falschen Erwartungen, und Walter weiß, worüber ihr redet.",
        claims: [
          {
            statement: "Angehörige sollten klar sagen, welche Aufgaben sie übernehmen können und wo ihre Grenzen liegen.",
            kind: "recommendation",
            refs: ["pwnrw-reden"],
          },
        ],
      },
    ],
    takeaway:
      "Sag, was du gesehen hast, frag nach dem Wunsch und biete zwei echte Möglichkeiten an. Ein Nein lässt du stehen und machst einen neuen Termin aus. Sag auch, was du selbst leisten kannst.",
    safetyNotes: safety("sudden", "lifeWeary"),
    safetyFirst: true,
    figureId: "offer-bricks",
    lab: "talk-lab",
    quiz: {
      question: "Welcher Satz lässt Walter eine echte Wahl?",
      answer: "„Möchtest du den Einkauf lieber liefern lassen, oder bestellen wir am Telefon zusammen?“",
      wrong: [
        "„Du willst doch bestimmt auch, dass endlich jemand kommt und dir den Haushalt macht?“",
        "„Ich habe dir schon eine Hilfe bestellt. Wenn es dir nicht passt, sag ihr am Montag ab.“",
      ],
      explanation:
        "Der erste Satz nennt zwei Wege, die beide möglich sind. „Du willst doch bestimmt auch“ ist als Frage verkleideter Druck. Und wer schon bestellt hat, fragt nicht mehr.",
    },
    workshop: {
      kind: "timeline",
      title: "Ein Gespräch in fünf Schritten",
      instruction: "Bring die Schritte in eine sinnvolle Reihenfolge.",
      entries: [
        {
          text: "Einen ruhigen Zeitpunkt suchen und fragen, ob es gerade passt.",
          target: 0,
          feedback: "Zwischen Tür und Angel oder vor Publikum fühlt sich fast jeder überrumpelt.",
        },
        {
          text: "Sagen, was dir aufgefallen ist und dass es dich beschäftigt.",
          target: 1,
          feedback: "Der Anlass kommt vor der Frage, damit Walter weiß, worum es geht.",
        },
        {
          text: "Fragen, wie Walter es sieht, und zuhören.",
          target: 2,
          feedback: "Vielleicht ist das Problem ein anderes, als du denkst. Deshalb kommt die Frage vor dem Vorschlag.",
        },
        {
          text: "Zwei Möglichkeiten nennen und Zeit zum Überlegen lassen.",
          target: 3,
          feedback: "Jetzt passen die Vorschläge zu dem, was Walter gesagt hat.",
        },
        {
          text: "Ausmachen, wann ihr wieder darüber sprecht, auch nach einem Nein.",
          target: 4,
          feedback: "So bleibt das Thema offen, ohne dass jemand drängt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim hat gesagt: „So geht das nicht weiter, ich bestelle dir jetzt eine Haushaltshilfe.“ Schreib den Anfang des Gesprächs neu, mit Anlass, Frage und zwei Möglichkeiten.",
        hints: [
          "Beginn mit „Mir ist aufgefallen …“ und bleib bei dem, was Kim gesehen hat.",
          "Stell eine Frage, auf die Walter mehr als Ja oder Nein antworten kann.",
          "Nenn zwei Wege, mit denen Kim wirklich leben könnte.",
        ],
        model:
          "Papa, mir ist aufgefallen, dass die Wäsche im Flur steht und der Kühlschrank fast leer ist. Das beschäftigt mich. Wie kommst du im Moment mit dem Haushalt zurecht? – Wenn du magst, könnten wir den Einkauf liefern lassen, oder es kommt einmal in der Woche jemand für die Wäsche. Was wäre dir lieber? Du musst das nicht heute entscheiden.",
        criteria: [
          "Der Anfang beschreibt etwas, das Kim gesehen hat, ohne Vorwurf.",
          "Es gibt eine offene Frage, bevor ein Vorschlag kommt.",
          "Walter kann zwischen zwei Möglichkeiten wählen und hat Zeit.",
        ],
      },
      2: {
        prompt:
          "Plan ein eigenes Gespräch mit deinen Eltern oder für Kim und Walter über den Umzug in eine Wohnung ohne Treppen. Schreib deinen ersten Satz, deine Frage, zwei Möglichkeiten und deine Antwort auf ein klares Nein.",
        hints: [
          "Wann und wo habt ihr Ruhe dafür?",
          "Welche zwei Möglichkeiten sind kleiner als ein Umzug?",
          "Was sagst du nach dem Nein, ohne nachzulegen?",
        ],
        model:
          "Am Sonntag nach dem Kaffee frage ich, ob es gerade passt. Dann: „Mir ist aufgefallen, dass du auf der Treppe Pausen machst. Ich denke oft daran. Wie ist das für dich?“ Danach nenne ich zwei Möglichkeiten: einen zweiten Handlauf anbringen lassen, oder wir sehen uns einmal zusammen eine Wohnung ohne Treppen an, nur zum Schauen. Sagt Papa Nein, antworte ich: „Gut, dass du es mir so sagst. Darf ich im Frühling noch einmal danach fragen?“",
        criteria: [
          "Erster Satz, offene Frage und zwei Möglichkeiten sind da.",
          "Die Antwort auf das Nein lässt die Ablehnung stehen.",
          "Es gibt einen neuen Zeitpunkt für das Thema.",
        ],
      },
    },
  },
  {
    id: "reden-bei-demenz",
    lb: 2,
    title: "Reden, wenn die Erinnerung nicht stimmt",
    subtitle: "Auf das Gefühl antworten statt auf den Irrtum",
    intro:
      "Zwei Jahre nach den ersten Zeichen steht fest: Mehmet hat eine Demenz. Am Abend zieht Mehmet die Jacke an. „Ich muss los, meine Mutter wartet mit dem Essen.“ Mehmets Mutter ist seit dreißig Jahren tot. Toni überlegt, was jetzt eine gute Antwort ist.",
    paragraphs: [
      {
        text: "Für Mehmet ist der Satz wahr. Die Erinnerung an die Mutter ist da, die Erinnerung an ihren Tod gerade nicht. „Deine Mutter ist doch lange tot“ stimmt, hilft aber nicht weiter. Günstiger ist es, über die Mutter ins Gespräch zu kommen: „Deine Mutter kocht wohl sehr gut?“ Damit musst du nichts behaupten, was nicht stimmt.",
        claims: [
          {
            statement: "Die Deutsche Alzheimer Gesellschaft rät, statt zu berichtigen, ein Gespräch über das Thema anzufangen und auf die Gefühle zu reagieren, die die Person zeigt.",
            kind: "recommendation",
            refs: ["dalzg-reden"],
          },
        ],
      },
      {
        text: "Hinter dem Satz steckt oft ein Bedürfnis: Hunger, Sehnsucht, Unruhe, Schmerzen oder eine Pflicht von früher. Sprich das Gefühl an und führ dann behutsam weiter: „Du denkst an sie. Komm, wir decken den Tisch.“ Oft wird es ruhiger, manchmal nicht. Dann liegt das nicht an dir.",
        claims: [
          {
            statement: "Unruhe bei Demenz hat viele Ursachen, etwa fehlende Orientierung, Langeweile oder Pflichten aus der Vergangenheit. Es lohnt sich, danach zu suchen.",
            kind: "recommendation",
            refs: ["dalzg-gefaehrdung", "dalzg-reden"],
          },
        ],
      },
      {
        text: "Mach es dem Gespräch leicht. Schau Mehmet an, bevor du sprichst. Sag einen Gedanken pro Satz. Frag so, dass Ja oder Nein genügt, oder biete zwei Dinge an: „Tee oder Kaffee?“ Lass Zeit für die Antwort. Und nimm Mehmet nicht alles ab. Tisch decken oder Kartoffeln schälen geht oft noch und tut gut.",
        claims: [
          {
            statement: "Empfohlen werden Blickkontakt, einfache Fragen mit Ja oder Nein und nur zwei Angebote zur Auswahl. Aufgaben soll man nicht abnehmen, nur weil sie schwerer fallen.",
            kind: "recommendation",
            refs: ["dalzg-reden"],
          },
        ],
      },
      {
        text: "Einfach heißt nicht kindlich. „Na, haben wir fein aufgegessen?“ macht aus Mehmet ein Kind. In Videos aus der Pflege im Heim wehrten sich Menschen mit Demenz nach solcher Babysprache häufiger als nach normalen Sätzen. In einer Studie mit 13 Heimen entschied das Los, welche Teams eine Schulung bekamen. Die Schulung verringerte die Babysprache. Und wo sie stärker zurückging, ließ auch die Abwehr stärker nach. Beides wurde in Heimen untersucht, nicht in Familien.",
        claims: [
          {
            statement: "In 80 gefilmten Pflegesituationen mit 20 Menschen mit Demenz ging Babysprache häufiger mit Abwehr einher als normales Sprechen.",
            kind: "association",
            refs: ["williams-2009"],
          },
          {
            statement: "In einer Studie mit 13 ausgelosten Heimen verringerte eine Schulung des Personals die Babysprache.",
            kind: "experiment",
            refs: ["williams-2017"],
          },
          {
            statement: "In derselben Studie ging ein stärkerer Rückgang der Babysprache mit einem stärkeren Rückgang der Abwehr einher. Einen direkten Vergleich der Abwehr zwischen geschulten und nicht geschulten Heimen nennt die Zusammenfassung nicht.",
            kind: "association",
            refs: ["williams-2017"],
          },
        ],
      },
      {
        text: "Nicht jede Veränderung ist die Demenz. Wird Mehmet innerhalb von Stunden oder Tagen viel verwirrter, unruhiger oder auffallend still, kann ein Delir dahinterstecken, zum Beispiel durch eine Infektion oder ein neues Medikament. Dann geht es nicht mehr um die richtige Antwort, sondern um schnelle Hilfe.",
        claims: [
          {
            statement: "Ein Delir beginnt plötzlich, innerhalb von Stunden oder Tagen, und muss sofort ärztlich abgeklärt werden. Menschen mit Demenz haben ein höheres Risiko dafür.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
    ],
    takeaway:
      "Antworte auf das Gefühl, nicht auf den Irrtum. Sprich in einfachen Sätzen wie mit einem Erwachsenen und biete zwei Dinge zur Wahl an. Wird jemand plötzlich viel verwirrter, ist das ein Notfall.",
    safetyNotes: safety("sudden", "losingControl", "restraint"),
    safetyFirst: true,
    figureId: "two-answers",
    quiz: {
      question: "Mehmet sagt zum dritten Mal: „Ich muss die Kinder von der Schule abholen.“ Die Kinder sind längst erwachsen. Wie antwortet Toni am besten?",
      answer: "„Dir ist wichtig, dass es ihnen gut geht. Erzähl mal, wie war das mit der Schule?“",
      wrong: [
        "„Das hast du jetzt dreimal gesagt. Die Kinder sind groß, ich stehe doch vor dir.“",
        "„Na, da machen wir uns aber mal keine Sorgen, gell? Fein hinsetzen, dann ist gut.“",
      ],
      explanation:
        "Die Antwort greift das Gefühl auf, nämlich Fürsorge, und lädt zum Erzählen ein. Berichtigen und Zählen beschämt. Der dritte Satz klingt freundlich, spricht aber mit Mehmet wie mit einem kleinen Kind.",
    },
    workshop: {
      kind: "classify",
      title: "Was macht dieser Satz?",
      instruction: "Ordne jedem Satz zu, was bei Mehmet ankommt.",
      categories: ["Greift das Gefühl auf", "Berichtigt den Irrtum", "Behandelt Mehmet wie ein Kind"],
      entries: [
        {
          text: "Mehmet sucht das alte Auto. – „Das haben wir vor zehn Jahren verkauft, das weißt du doch.“",
          target: 1,
          feedback: "Der Satz ist richtig und hilft trotzdem nicht. „Mit dem Auto seid ihr viel gefahren, oder?“ öffnet ein Gespräch.",
        },
        {
          text: "Mehmet will „nach Hause“, obwohl Mehmet zu Hause ist. – „Du möchtest es gemütlich haben. Magst du die warme Decke?“",
          target: 0,
          feedback: "„Nach Hause“ kann Geborgenheit meinen. Der Satz bietet sie an, ohne zu streiten.",
        },
        {
          text: "Mehmet kleckert beim Essen. – „Hoppla, da nehmen wir aber mal brav das Lätzchen.“",
          target: 2,
          feedback: "„Wir“, „brav“ und „Lätzchen“ passen nicht zu einem Erwachsenen. „Hier ist eine Serviette“ genügt.",
        },
        {
          text: "Mehmet nennt Toni mit dem Namen des Bruders. – „Ich bin Toni, nicht dein Bruder. Streng dich doch mal an!“",
          target: 1,
          feedback: "Anstrengung bringt den Namen nicht zurück. Der Vorwurf macht nur Druck.",
        },
        {
          text: "Mehmet weint, weil die Mutter nicht kommt. – „Sie fehlt dir. Was habt ihr gern zusammen gemacht?“",
          target: 0,
          feedback: "Die Trauer ist echt, auch wenn die Zeiten durcheinandergeraten. Darauf antwortet der Satz.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Mehmet steht mit Jacke an der Tür und sagt: „Meine Mutter wartet mit dem Essen.“ Schreib Tonis Antwort in zwei bis drei kurzen Sätzen.",
        hints: [
          "Welches Gefühl oder Bedürfnis könnte dahinterstecken?",
          "Fang ein Gespräch über die Mutter an, ohne etwas Falsches zu behaupten.",
          "Biete danach etwas an, das jetzt möglich ist.",
        ],
        model:
          "„Du denkst an deine Mutter. Was hat sie am liebsten gekocht? – Linsensuppe! Komm, wir schauen, was es heute bei uns gibt.“",
        criteria: [
          "Die Antwort berichtigt Mehmet nicht.",
          "Sie spricht ein Gefühl an oder lädt zum Erzählen ein.",
          "Die Sätze sind kurz und klingen wie unter Erwachsenen.",
        ],
      },
      2: {
        prompt:
          "Ayşe erzählt erschöpft: „Mehmet fragt zwanzigmal am Tag, wann Toni kommt. Heute habe ich geschrien.“ Schreib Ayşe eine Antwort: Was könnte hinter der Frage stecken, was kann Ayşe versuchen, und was braucht Ayşe selbst?",
        hints: [
          "Beginn mit Verständnis für Ayşe, nicht mit einem Ratschlag.",
          "Was gibt Mehmet Orientierung, wenn das Gedächtnis fehlt?",
          "Wo findet Ayşe Entlastung, bevor es wieder zu viel wird?",
        ],
        model:
          "Zwanzigmal dieselbe Frage, das hält kaum jemand aus. Vielleicht sucht Mehmet Sicherheit und kann die Antwort nicht festhalten. Du könntest auf eine Tafel schreiben: „Toni kommt am Samstag“, und beim nächsten Mal darauf zeigen und fragen, was die beiden vorhaben. Und du brauchst Pausen. Wenn es wieder kocht, geh kurz aus dem Zimmer, sofern Mehmet allein sein kann. Ich übernehme den Donnerstagnachmittag, und wir rufen zusammen bei der Pflegeberatung an.",
        criteria: [
          "Ayşes Erschöpfung wird ernst genommen, ohne Vorwurf.",
          "Es gibt eine Idee, die Mehmet Orientierung oder Sicherheit gibt.",
          "Es gibt mindestens eine konkrete Entlastung für Ayşe.",
        ],
      },
    },
  },
  {
    id: "autofahren-ansprechen",
    lb: 2,
    title: "Autofahren ansprechen",
    subtitle: "Warnzeichen, Klärung und ein Ersatz für jeden Weg",
    intro:
      "Walter, 84, fährt seit sechzig Jahren Auto. Beim Besuch sitzt Kim auf dem Beifahrersitz. Walter überfährt ein Stoppschild und weiß an der nächsten Kreuzung nicht, wohin. Kim sagt nichts. Auf der Heimfahrt im Zug denkt Kim an nichts anderes.",
    paragraphs: [
      {
        text: "Das Alter allein sagt wenig darüber, wie sicher jemand fährt. Es kommt auf Zeichen an. Bei Demenz gelten als Warnzeichen: auffällig langsames Fahren, Unsicherheit an Kreuzungen, unentschlossenes Verhalten, Verfahren auf bekannten Strecken und übersehene Verkehrsschilder. Auch Medikamente, Müdigkeit oder Schwindel können das Fahren stören. Eine einfache Frage hilft dir weiter: Würde ich mein Kind mitfahren lassen?",
        claims: [
          {
            statement: "Das Informationsblatt der Deutschen Alzheimer Gesellschaft nennt diese fünf Warnzeichen und die Frage, ob man das eigene Kind oder Enkelkind mitfahren lassen würde.",
            kind: "recommendation",
            refs: ["dalzg-autofahren"],
          },
        ],
      },
      {
        text: "Sprich es bald an, in Ruhe und nicht während der Fahrt. Bleib bei dem, was du gesehen hast: „Am Dienstag hast du das Stoppschild übersehen. Das hat mir Angst gemacht.“ Dann vereinbart ihr einen Weg, es zu klären. In der Praxis geht es um Augen, Medikamente und Gedächtnis. Eine Fahrverhaltensprobe mit einer Fahrlehrerin oder einem Fahrlehrer zeigt, wie es auf der Straße läuft.",
        claims: [
          {
            statement: "Angehörige sollten das Thema möglichst früh ansprechen. Eine Fahrverhaltensprobe auf der Straße mit einer fachkundigen Person erlaubt in der Regel eine aussagekräftige Bewertung.",
            kind: "recommendation",
            refs: ["dalzg-autofahren"],
          },
        ],
      },
      {
        text: "Bei Demenz kommt es auf das Stadium an. Mit einer leichten Demenz können viele noch sicher fahren, das muss aber im Einzelfall und immer wieder geprüft werden. Ab einer mittelschweren Demenz ist Schluss. Bei der frontotemporalen Demenz raten Fachleute, so früh wie möglich aufzuhören. Das Recht schließt die Eignung bei schwerer Altersdemenz aus.",
        claims: [
          {
            statement: "Bei leichter Demenz ist eine individuelle Abklärung nötig. Bei mittelschwerer und schwerer Demenz muss das Fahren enden.",
            kind: "recommendation",
            refs: ["dalzg-autofahren"],
          },
          {
            statement: "Nach der Fahrerlaubnis-Verordnung besteht bei schwerer Altersdemenz keine Eignung zum Führen von Kraftfahrzeugen.",
            kind: "law",
            refs: ["fev-anlage4"],
          },
        ],
      },
      {
        text: "Was, wenn Walter trotz klarer Zeichen weiterfährt? Hier prallen zwei Dinge aufeinander: Walters Selbstbestimmung und das Leben anderer. Deshalb gilt am Steuer nicht mehr nur Walters Wille. Sag offen, was du tun wirst. Die Praxis darf in einem solchen Fall die Behörde informieren, obwohl sie sonst schweigt. Auch du kannst dich an die Fahrerlaubnisbehörde wenden. Sie kann ein Gutachten verlangen und muss die Fahrerlaubnis entziehen, wenn jemand nicht mehr geeignet ist.",
        claims: [
          {
            statement: "Bei Tatsachen, die Bedenken an der Eignung begründen, kann die Fahrerlaubnisbehörde ein Gutachten anordnen. Ist jemand ungeeignet, muss sie die Fahrerlaubnis entziehen.",
            kind: "law",
            refs: ["fev-46", "fev-11"],
          },
          {
            statement: "Fährt jemand mit Demenz trotz fehlender Eignung und trotz Belehrung weiter, darf die Ärztin oder der Arzt die Behörde informieren.",
            kind: "recommendation",
            refs: ["dalzg-autofahren"],
          },
        ],
      },
      {
        text: "In Ratgebern stehen auch heimliche Wege: den Schlüssel verstecken, die Batterie abklemmen, eine Ausrede erfinden. Das Informationsblatt nennt sie für den Fall, dass jemand mit Demenz die Gefahr nicht einsieht. Dahinter steht ein echter Konflikt zwischen Sicherheit und Ehrlichkeit. Dieser Kurs lehrt solche Tricks nicht. Sein Weg ist: offen reden, klären lassen, die Behörde einschalten. Bei unmittelbarer Gefahr auf der Straße rufst du die Polizei.",
        claims: [
          {
            statement: "Das Informationsblatt beschreibt die Lage der Angehörigen als Konflikt zwischen Selbstbestimmung und Gefahr und nennt bei fehlender Einsicht auch heimliche Maßnahmen.",
            kind: "recommendation",
            refs: ["dalzg-autofahren"],
          },
        ],
      },
      {
        text: "Mit dem Auto verschwinden auch Wege: zum Chor, zum Friedhof, zum Arzt. In fünf Studien hatten ältere Menschen, die nicht mehr fuhren, deutlich häufiger depressive Beschwerden als Menschen, die weiter fuhren. Ob das Aufhören der Grund war oder eine Krankheit dahinter, bleibt offen. Plant den Ersatz deshalb früh und zusammen, am besten Weg für Weg. Je mehr Walter selbst entscheidet, desto besser.",
        claims: [
          {
            statement: "In einer Auswertung von fünf Studien war die Chance für depressive Beschwerden bei Menschen, die das Fahren aufgegeben hatten, fast doppelt so hoch (OR 1,91; 95-%-KI 1,61 bis 2,27).",
            kind: "association",
            refs: ["chihuri-2016"],
          },
          {
            statement: "Eine Übersicht über zwölf Arbeiten rät, früh zu planen, die Entscheidung gemeinsam zu treffen und andere Wege vorzubereiten. Nur drei davon waren kontrollierte Studien, und auch sie hatten Schwächen.",
            kind: "recommendation",
            refs: ["dickerson-2024"],
          },
        ],
      },
    ],
    takeaway:
      "Sprich Warnzeichen bald und offen an und lasst das Fahren klären. Ab mittelschwerer Demenz ist Schluss. Plant für jeden Weg einen Ersatz. Am Steuer zählt auch die Sicherheit der anderen.",
    safetyNotes: safety("driving", "sudden"),
    safetyFirst: true,
    figureId: "trip-week",
    quiz: {
      question: "Kim hat gesehen, wie Walter ein Stoppschild überfuhr und sich auf bekannter Strecke verfuhr. Was ist der beste nächste Schritt?",
      answer: "Walter bald in Ruhe darauf ansprechen und das Fahren zusammen klären lassen.",
      wrong: [
        "Abwarten, bis etwas passiert, denn Walter fährt seit sechzig Jahren ohne Unfall.",
        "Walter den Autoschlüssel abnehmen, weil Menschen über 80 nicht mehr fahren dürfen.",
      ],
      explanation:
        "Zwei Warnzeichen sind ein Grund, es bald zu klären, in der Praxis und mit einer Fahrverhaltensprobe. Viele unfallfreie Jahre sagen wenig über heute. Eine Altersgrenze für das Autofahren gibt es dabei nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Wie dringend ist es?",
      instruction: "Ordne jeder Beobachtung zu, was sie bedeutet.",
      categories: ["Für sich allein kein Warnzeichen", "Bald ansprechen und klären lassen", "Sofort handeln"],
      entries: [
        {
          text: "Walter wird 84.",
          target: 0,
          feedback: "Das Alter allein sagt wenig. Es kommt darauf an, wie Walter fährt.",
        },
        {
          text: "Walter verfährt sich auf dem Weg zum Supermarkt, den Walter seit Jahren fährt.",
          target: 1,
          feedback: "Verfahren auf bekannten Strecken gehört zu den Warnzeichen.",
        },
        {
          text: "Walter bleibt an einer Kreuzung lange stehen und weiß nicht, wohin.",
          target: 1,
          feedback: "Auch Unsicherheit an Kreuzungen steht auf der Liste.",
        },
        {
          text: "Walter braucht zwei Anläufe zum Einparken und schimpft über die enge Lücke.",
          target: 0,
          feedback: "Das passiert vielen. Häufen sich Schrammen, sieht es anders aus.",
        },
        {
          text: "Walter fährt in Schlangenlinien auf der Landstraße. Kim ist im Auto dahinter und erreicht Walter nicht.",
          target: 2,
          feedback: `Das ist eine unmittelbare Gefahr für alle: ${R.polizei}. Halte zum Telefonieren sicher an oder lass jemanden im Auto anrufen.`,
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim will Walter am Telefon auf das Stoppschild ansprechen. Schreib Kims Anfang: was Kim gesehen hat, wie es Kim damit geht, und einen Vorschlag zum Klären.",
        hints: [
          "Nenn einen Tag und einen Ort, kein „immer“ und kein „nie“.",
          "Bleib bei dir: Was hat das in Kim ausgelöst?",
          "Wer könnte die Frage beantworten, damit nicht Kim urteilen muss?",
        ],
        model:
          "Papa, am Dienstag bist du an der Schule über das Stoppschild gefahren, und danach wusstest du an der Kreuzung nicht weiter. Das hat mir Angst gemacht, um dich und um die Kinder dort. Wie hast du das erlebt? Ich würde gern, dass wir es klären lassen: erst in der Praxis, wegen der Augen und der Tabletten, und dann mit einer Probefahrt in der Fahrschule. Ich komme mit, wenn du möchtest.",
        criteria: [
          "Kim beschreibt eine bestimmte Beobachtung ohne Vorwurf.",
          "Walter bekommt eine Frage und kann die eigene Sicht erzählen.",
          "Es gibt einen Vorschlag, wer das Fahren beurteilt.",
        ],
      },
      2: {
        prompt:
          "Walter hört auf zu fahren. Diese Wege bleiben: Chor am Mittwochabend, Großeinkauf, Friedhof am Sonntag, Facharzt in der Kreisstadt. Plan für jeden Weg einen Ersatz und schreib dazu, was Walter selbst entscheidet.",
        hints: [
          "Welche Wege können Menschen übernehmen, die ohnehin fahren?",
          "Welcher Weg wird überflüssig, wenn etwas geliefert wird?",
          "Was kostet das Auto im Jahr, und was wäre damit an Taxifahrten möglich?",
        ],
        model:
          "Chor: Fahrgemeinschaft mit einer Person aus dem Tenor, Walter fragt selbst. Großeinkauf: Lieferung am Freitag, die Liste schreibt Walter. Friedhof: Bus um halb elf, bei Regen Taxi. Facharzt: Taxi, bezahlt von dem Geld, das Steuer, Versicherung und Benzin nicht mehr kosten. Walter entscheidet, wann das Auto verkauft wird und wer es bekommt. Nach vier Wochen fragen wir, was fehlt.",
        criteria: [
          "Jeder der vier Wege hat einen Ersatz.",
          "Mindestens eine Entscheidung trifft Walter selbst.",
          "Es gibt einen Zeitpunkt, an dem ihr prüft, ob der Plan passt.",
        ],
      },
    },
  },
];
