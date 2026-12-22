import type { Lesson } from "../model/types";

/** LB 1 · Erschöpfung verstehen (concept, section 5.3). Lesson ids are a public contract. */
export const LB1_LESSONS: readonly Lesson[] = [
  {
    id: "erholungsparadox-teufelskreis",
    lb: 1,
    title: "Das Erholungsparadox",
    subtitle: "Warum Erholung an vollen Tagen schwerer fällt",
    intro:
      "Alex hatte heute drei Termine zu viel. Am Abend will Alex nur noch Ruhe, denkt aber bis nachts an die Arbeit. Das liegt nicht an fehlender Disziplin: Nach belastenden Tagen fällt Erholung im Schnitt schwerer, obwohl sie dann besonders nötig ist.",
    paragraphs: [
      {
        text: "Fachleute nennen das Erholungsparadox. Je höher die Anforderungen bei der Arbeit sind, desto schlechter gelingt es im Schnitt, am Abend gedanklich Abstand zu bekommen. Wer viel Erholung braucht, bekommt also oft weniger davon.",
        claims: [
          {
            statement: "Hohe Anforderungen gehen mit weniger Abschalten einher, der Zusammenhang ist eher klein.",
            kind: "association",
            refs: ["wendsche-2017", "steed-2021", "sonnentag-2018"],
          },
        ],
      },
      {
        text: "Daraus kann ein Kreislauf mit vier Stationen werden: Belastung, Abend, Schlaf, nächster Tag. Die Gedanken kreisen weiter, der Schlaf wird schlechter, am Morgen fehlt Kraft, und dieselbe Arbeit wirkt schwerer als gestern. Der Kreislauf ist ein Denkmodell. Er läuft nicht bei allen Menschen gleich ab.",
        claims: [
          {
            statement: "Wer besser abschaltet, berichtet im Schnitt weniger Erschöpfung und besseren Schlaf.",
            kind: "association",
            refs: ["wendsche-2017"],
          },
        ],
      },
      {
        text: "Ein Kreislauf lässt sich an mehreren Stellen unterbrechen. Du kannst die Belastung am Tag verringern, den Übergang in den Abend bewusst gestalten oder deinen Schlaf schützen. Abschalten lässt sich außerdem üben, zum Beispiel in kurzen Kursen.",
        claims: [
          {
            statement: "Trainings verbessern das Abschalten im Schnitt etwas (d = 0,36 über 34 Maßnahmen).",
            kind: "experiment",
            refs: ["hahn-2011", "karabinski-2021"],
          },
        ],
      },
      {
        text: "Bleibt die Last über Monate zu hoch, reicht ein guter Abend nicht. Dann muss die Belastung selbst sinken: Aufgaben fallen weg, werden verschoben oder anders verteilt. Im Arbeitsschutz gilt derselbe Gedanke. Gefahren werden zuerst an der Quelle bekämpft, Maßnahmen bei der einzelnen Person kommen danach.",
        claims: [
          {
            statement: "Bei Belastung durch Arbeit setzt man zuerst an den Arbeitsbedingungen an.",
            kind: "recommendation",
            refs: ["who-arbeit", "arbschg-4"],
          },
        ],
      },
      {
        text: "Abschalten ist trotzdem keine Pflicht. Wer am Abend gern an einer Idee weiterdenkt, macht nichts falsch. Mit Stresswerten des Körpers hing Abschalten in der Auswertung vieler Studien nicht zusammen, mit Kreativität sogar etwas negativ.",
        claims: [
          {
            statement: "Mehr Abschalten ist nicht in jeder Hinsicht besser.",
            kind: "association",
            refs: ["wendsche-2017"],
          },
        ],
      },
    ],
    takeaway:
      "Nach schweren Tagen fällt Erholung schwerer. Setze an mehreren Stellen an: Last senken, den Übergang gestalten, Schlaf schützen.",
    figureId: "recovery-cycle",
    lab: "recovery-model",
    quiz: {
      question: "Was beschreibt das Erholungsparadox?",
      answer: "Nach belastenden Tagen gelingt Abschalten schlechter, obwohl es dann nötiger ist.",
      wrong: [
        "Wer sich am Abend viel erholt, ist am nächsten Morgen müder als ohne Erholung.",
        "Erholung wirkt nur im Urlaub, an gewöhnlichen Abenden bringt sie so gut wie nichts.",
      ],
      explanation:
        "Hohe Belastung geht im Schnitt mit schlechterem Abschalten einher. Gerade dann fehlt also die Erholung, die besonders gebraucht wird.",
    },
    workshop: {
      kind: "classify",
      title: "Wo setzt die Idee an?",
      instruction:
        "Alex und Sam sammeln Ideen gegen den Kreislauf. Ordne jede Idee der Station zu, an der sie zuerst ansetzt.",
      categories: ["Belastung am Tag", "Abend", "Schlaf"],
      entries: [
        {
          text: "Alex sagt einen Termin ab, der diese Woche nicht nötig ist.",
          target: 0,
          feedback: "Der Tag selbst wird leichter. Das ist der Hebel, den ein guter Abend nicht ersetzen kann.",
        },
        {
          text: "Alex klärt mit der Teamleitung, welche Aufgabe jemand anderes übernimmt.",
          target: 0,
          feedback: "Eine Aufgabe weniger senkt die Last an der Quelle.",
        },
        {
          text: "Alex schreibt auf, womit es morgen losgeht, und klappt dann den Laptop zu.",
          target: 1,
          feedback: "Die Notiz schließt den Arbeitstag ab und gestaltet den Übergang in den Abend.",
        },
        {
          text: "Alex und Sam kochen zusammen, das Diensthandy bleibt in der Tasche.",
          target: 1,
          feedback: "Hier bekommt der Abend Abstand von der Arbeit.",
        },
        {
          text: "Alex macht zu der Uhrzeit das Licht aus, die sich Alex vorgenommen hat.",
          target: 2,
          feedback: "Wer nicht später als geplant ins Bett geht, schützt die Schlafdauer.",
        },
        {
          text: "Alex lässt die letzte Folge der Serie weg, damit die Nacht nicht zu kurz wird.",
          target: 2,
          feedback: "Das Ziel ist hier die Nacht: Sie wird nicht verkürzt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Erkläre an Alex’ Tag, warum Erholung ausgerechnet nach viel Arbeit schwerfällt. Nenne dann zwei Stellen im Kreislauf, an denen Alex ansetzen kann.",
        hints: [
          "Was macht ein voller Tag mit den Gedanken am Abend?",
          "Welche vier Stationen hat der Kreislauf?",
          "Welche Idee senkt die Last, welche gestaltet den Abend oder schützt den Schlaf?",
        ],
        model:
          "Nach einem vollen Tag kreisen Alex’ Gedanken weiter um die Arbeit. Abschalten gelingt dann im Schnitt schlechter, obwohl es nötiger wäre. Alex kann zum Beispiel einen unnötigen Termin absagen, damit die Belastung sinkt. Außerdem kann Alex vor Feierabend aufschreiben, womit es morgen weitergeht, damit der Abend mehr Abstand bekommt.",
        criteria: [
          "Du erklärst, dass Erholung bei hoher Belastung nötiger ist und schlechter gelingt.",
          "Du nennst zwei verschiedene Stationen des Kreislaufs.",
          "Zu jeder Station gehört eine konkrete Idee für Alex.",
        ],
      },
      2: {
        prompt:
          "Kim arbeitet seit vier Monaten für eine ausgefallene Kollegin mit. Kim hat schon Yoga, Tee und frühes Zubettgehen ausprobiert und ist trotzdem jeden Morgen erschöpft. Welchen Rat gibst du Kim, und warum?",
        hints: [
          "Was ist hier anders als nach einem einzelnen schweren Tag?",
          "Welche Station hat Kim noch gar nicht verändert?",
          "Mit wem könnte Kim darüber sprechen?",
        ],
        model:
          "Kim hat bisher nur am Abend und am Schlaf angesetzt. Die Last ist aber seit Monaten zu hoch, und dagegen reicht ein gutes Abendprogramm nicht. Kim sollte mit der Leitung klären, welche Aufgaben wegfallen, warten können oder anders verteilt werden. Hält die Erschöpfung trotzdem an, gehört sie in die Arztpraxis.",
        criteria: [
          "Du erkennst, dass die Belastung dauerhaft zu hoch ist.",
          "Du schlägst vor, die Belastung selbst zu senken, und nennst ein Beispiel.",
          "Du gibst Kim nicht die Schuld an der Erschöpfung.",
        ],
      },
    },
  },
  {
    id: "muedigkeit-richtig-lesen",
    lb: 1,
    title: "Müde, leer oder unterfordert?",
    subtitle: "Vier Zustände, vier erste Reaktionen",
    intro:
      "„Ich bin müde“ kann vieles heißen. Toni fallen nach dem Nachtdienst die Augen zu. Sam hat Stunden über Tabellen gesessen. Kim hat Möbel geschleppt. Und Alex langweilt sich in einer Besprechung. Alle vier sagen denselben Satz und brauchen etwas anderes.",
    paragraphs: [
      {
        text: "Schläfrigkeit ist der Drang einzuschlafen. Du erkennst sie an schweren Lidern, häufigem Gähnen oder daran, dass du im Sitzen wegnickst. Eine Arbeitspause beseitigt sie nicht unbedingt. Passend ist Schlaf, notfalls ein kurzer.",
        claims: [
          {
            statement: "Schläfrigkeit und Ermüdung sind verschiedene Zustände und brauchen verschiedene Maßnahmen.",
            kind: "recommendation",
            refs: ["barham-2023"],
          },
        ],
      },
      {
        text: "Geistige Ermüdung kommt nach langer Konzentration. Du liest einen Satz dreimal, machst Flüchtigkeitsfehler und wirst gereizt, bist aber nicht unbedingt schläfrig. Dann hilft eine kurze Pause oder ein Wechsel der Tätigkeit. Nach sehr anstrengender Kopfarbeit reichen zehn Minuten womöglich nicht.",
        claims: [
          {
            statement: "Pausen bis zehn Minuten senken Ermüdung und steigern Tatkraft ein wenig (d = 0,35 und 0,36).",
            kind: "experiment",
            refs: ["albulescu-2022"],
          },
        ],
      },
      {
        text: "Körperliche Ermüdung spürst du in den Muskeln: Arme und Beine sind schwer, der Kopf kann klar sein. Passend sind Ausruhen, Essen und Trinken. Auf Dauer macht regelmäßige Bewegung im Schnitt weniger müde. Eine Ausnahme ist wichtig: Werden deine Beschwerden nach Anstrengung länger schlechter, überanstrenge dich nicht und lass das abklären.",
        claims: [
          {
            statement: "Training über mehrere Wochen verringert Ermüdung etwas (g = −0,374 aus 37 Effektschätzungen).",
            kind: "experiment",
            refs: ["wender-2022"],
          },
          {
            statement: "Bei Verschlechterung nach Anstrengung Überanstrengung meiden und abklären lassen.",
            kind: "recommendation",
            refs: ["degam-muedigkeit"],
          },
        ],
      },
      {
        text: "Langeweile fühlt sich leicht wie Müdigkeit an. Du möchtest dich mit etwas beschäftigen, findest aber nichts, das deinen Kopf fordert. Ausruhen macht das eher schlimmer. Passend ist eine Aufgabe mit etwas mehr Anspruch, Neuem oder Sinn.",
        claims: [
          {
            statement: "Fachleute verstehen Langeweile als Signal, dass der Kopf gerade nicht passend gefordert ist.",
            kind: "recommendation",
            refs: ["trudel-2025"],
          },
        ],
      },
      {
        text: "Oft mischen sich die Zustände. Frag dann in dieser Reihenfolge: Könnte ich jetzt einschlafen? Was habe ich in den letzten Stunden getan, mit dem Kopf oder mit dem Körper? Oder hat mich nichts gefordert? Eine einzelne Einheit Bewegung kann sofort Energie geben, senkt Ermüdung im Schnitt aber nicht.",
        claims: [
          {
            statement: "Eine Einheit Bewegung hebt das Energiegefühl, die Ermüdung sinkt dadurch im Schnitt nicht.",
            kind: "experiment",
            refs: ["loy-2013", "wender-2022"],
          },
        ],
      },
    ],
    takeaway:
      "Frag zuerst, welche Müdigkeit du hast. Schläfrigkeit braucht Schlaf, Kopfarbeit eine Pause, Muskeln brauchen Ruhe und Langeweile braucht eine Aufgabe.",
    safetyNotes: [
      {
        title: "Schläfrig am Steuer oder seit Wochen erschöpft?",
        body: "Wer am Steuer gegen den Schlaf kämpft, hält sofort sicher an oder fährt gar nicht erst los. Hält Müdigkeit über Wochen an und lässt sich nicht erklären, gehört sie in die Arztpraxis. Mehr dazu steht in der Lektion „Warnzeichen erkennen, Hilfe holen“.",
        refs: ["dguv-muedigkeit", "degam-muedigkeit"],
      },
    ],
    figureId: "state-compass",
    quiz: {
      question:
        "Sam hat vier Stunden Tabellen geprüft und macht Flüchtigkeitsfehler, könnte aber nicht einschlafen. Welche erste Reaktion passt?",
      answer: "Eine kurze Pause ohne Tabellen, danach wenn möglich eine andere Aufgabe.",
      wrong: [
        "Sofort ins Bett gehen, denn jede Müdigkeit verschwindet durch Schlaf.",
        "Ohne Pause weitermachen, damit die Tabellen schneller fertig werden.",
      ],
      explanation:
        "Sam ist geistig ermüdet und nicht schläfrig. Kurze Pausen verringern diese Ermüdung ein wenig, und ein Wechsel entlastet die Konzentration.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Zustand ist es?",
      instruction: "Ordne jede Szene dem Zustand zu, der am besten passt.",
      categories: ["Schläfrigkeit", "Geistige Ermüdung", "Körperliche Ermüdung", "Langeweile"],
      entries: [
        {
          text: "Toni sitzt nach dem Nachtdienst im Bus, die Augen fallen immer wieder zu.",
          target: 0,
          feedback: "Der Drang einzuschlafen ist das Kennzeichen von Schläfrigkeit. Passend ist Schlaf.",
        },
        {
          text: "Sam nickt nach einer kurzen Nacht beim Zuhören auf dem Sofa weg.",
          target: 0,
          feedback: "Wegnicken im Sitzen zeigt Schläfrigkeit, hier nach zu wenig Schlaf.",
        },
        {
          text: "Kim liest nach zwei Stunden Formularen denselben Absatz zum dritten Mal.",
          target: 1,
          feedback: "Lange Konzentration ermüdet den Kopf. Passend ist eine Pause oder ein Wechsel.",
        },
        {
          text: "Kim hat beim Umzug geholfen: Die Arme zittern, der Kopf ist klar.",
          target: 2,
          feedback: "Die Muskeln sind müde. Passend sind Ausruhen, Essen und Trinken.",
        },
        {
          text: "Alex will in der Besprechung etwas Sinnvolles tun, aber nichts daran fordert den Kopf.",
          target: 3,
          feedback: "Alex ist unterfordert. Ausruhen hilft hier nicht, eine passende Aufgabe schon eher.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam sagt um 15 Uhr: „Ich bin so müde.“ Welche drei Fragen stellst du, um herauszufinden, welche Müdigkeit es ist? Nenne zu jeder möglichen Antwort eine erste Reaktion.",
        hints: [
          "Woran erkennst du Schläfrigkeit?",
          "Was sagt dir, womit Sam die letzten Stunden verbracht hat?",
          "Welche Reaktion passt zu Langeweile, welche zu müden Muskeln?",
        ],
        model:
          "Zuerst frage ich, ob Sam jetzt einschlafen könnte. Falls ja, braucht Sam Schlaf. Dann frage ich, was Sam zuletzt getan hat: Nach langer Kopfarbeit passt eine kurze Pause oder ein Wechsel, nach körperlicher Arbeit passen Ausruhen, Essen und Trinken. Zuletzt frage ich, ob Sam überhaupt etwas zu tun hatte, das den Kopf fordert. Bei Langeweile hilft eine Aufgabe mit mehr Anspruch.",
        criteria: [
          "Du unterscheidest Schläfrigkeit von Ermüdung nach Anstrengung.",
          "Du nennst zu jedem Zustand eine passende erste Reaktion.",
          "Du denkst auch an Langeweile.",
        ],
      },
      2: {
        prompt:
          "Toni kommt um 6:30 Uhr aus dem Nachtdienst und sagt: „Ich trinke schnell einen Kaffee, dann fahre ich heim. Müde bin ich ja immer.“ Was antwortest du?",
        hints: [
          "Welche Art von Müdigkeit ist nach einer Nacht ohne Schlaf wahrscheinlich?",
          "Was kann Kaffee, was kann er nicht?",
          "Welche sicheren Wege nach Hause gibt es?",
        ],
        model:
          "Nach einer durchwachten Nacht ist Toni wahrscheinlich schläfrig, und dagegen hilft Schlaf. Kaffee kann einen Kurzschlaf ergänzen, ihn aber nicht ersetzen. Ich schlage vor, dass Toni vor der Fahrt 10 bis 20 Minuten schläft. Ist Toni danach noch schläfrig, fährt Toni nicht selbst, sondern nimmt den Bus oder lässt sich abholen.",
        criteria: [
          "Du benennst Tonis Zustand als Schläfrigkeit.",
          "Du erklärst, dass Kaffee den Schlaf nicht ersetzt.",
          "Du nennst einen sicheren Weg nach Hause.",
        ],
      },
    },
  },
  {
    id: "willenskraft-und-umgebung",
    lb: 1,
    title: "Umgebung schlägt Willenskraft",
    subtitle: "Früh ansetzen statt am Ende kämpfen",
    intro:
      "Sam will am Abend an einer Bewerbung schreiben. Die Serie startet von selbst, das Handy liegt daneben, die Unterlagen sind im Keller. „Ich habe einfach keine Willenskraft“, sagt Sam. Vielleicht liegt es weniger an Sam als an der Situation.",
    paragraphs: [
      {
        text: "Oft heißt es, Willenskraft sei wie ein Akku: Wer sie tagsüber verbraucht, habe abends keine mehr. Zwei große Studien haben das geprüft. 23 Labore mit 2 141 Personen und später 36 Labore mit 3 531 Personen führten vorher festgelegte Versuche durch. Beide Male war der Unterschied winzig und nicht verlässlich nachweisbar.",
        claims: [
          {
            statement: "Der Akku-Effekt ließ sich in zwei Mehrlabor-Studien nicht sicher zeigen (d = 0,04 und 0,06).",
            kind: "experiment",
            refs: ["hagger-2016", "vohs-2021"],
          },
        ],
      },
      {
        text: "Müde Abende gibt es trotzdem. Geprüft wurde nur ein bestimmtes Modell: dass eine kurze Anstrengung im Labor die nächste schwächt. In einer nachträglichen Auswertung war der Unterschied bei Personen größer, die sich erschöpfter fühlten. „Akku leer“ ist also kein gesicherter Mechanismus, Erschöpfung aber echt.",
        claims: [
          {
            statement: "Bei stärker ermüdeten Personen war der Unterschied in einer nachträglichen Auswertung größer.",
            kind: "association",
            refs: ["vohs-2021"],
          },
        ],
      },
      {
        text: "Im Alltag kommt es wohl weniger auf das Durchhalten an als darauf, wie viele Versuchungen dir begegnen. Studierende wurden über ein Semester immer wieder befragt. Wer mehr Versuchungen erlebte, erreichte seine Ziele seltener. Wie stark sich jemand dagegen anstrengte, sagte den Erfolg nicht voraus.",
        claims: [
          {
            statement: "Weniger erlebte Versuchungen gingen mit mehr Zielerfolg einher, angestrengte Selbstkontrolle nicht.",
            kind: "association",
            refs: ["milyavskaya-2017"],
          },
        ],
      },
      {
        text: "Eine Versuchung wächst Schritt für Schritt. Deshalb kannst du an fünf Punkten eingreifen: die Situation wählen, sie verändern, die Aufmerksamkeit lenken, anders darüber denken oder den Drang unterdrücken. Je früher du ansetzt, desto schwächer ist der Drang noch.",
        claims: [
          {
            statement: "Frühe Strategien an der Situation gelten als weniger anstrengend als spätes Unterdrücken.",
            kind: "recommendation",
            refs: ["duckworth-2016"],
          },
        ],
      },
      {
        text: "Für müde Abende heißt das: Bereite sie vor, solange du noch wach bist. Sam legt mittags die Unterlagen auf den Tisch, schaltet die automatische Wiedergabe aus und lässt das Handy im Flur. Am Abend braucht der erste Schritt dann wenig Überwindung.",
        claims: [
          {
            statement: "Richte Situation und Umgebung ein, bevor die Versuchung da ist.",
            kind: "recommendation",
            refs: ["duckworth-2016"],
          },
        ],
      },
    ],
    takeaway:
      "Verlass dich abends nicht auf Willenskraft. Richte die Situation vorher so ein, dass das Richtige leicht und die Ablenkung mühsam ist.",
    figureId: "impulse-timeline",
    quiz: {
      question: "Was zeigen die beiden großen Mehrlabor-Studien zum „Willenskraft-Akku“?",
      answer: "Der vermutete Effekt war sehr klein und ließ sich nicht sicher nachweisen.",
      wrong: [
        "Die Willenskraft war nach jeder Aufgabe kleiner und abends verbraucht.",
        "Müdigkeit gibt es gar nicht, sie ist nur eine Ausrede für fehlende Disziplin.",
      ],
      explanation:
        "In beiden Studien lag der Unterschied nahe null und war nicht verlässlich. Das widerlegt nicht die Müdigkeit, sondern spricht gegen ein bestimmtes Labormodell.",
    },
    workshop: {
      kind: "timeline",
      title: "Von früh nach spät",
      instruction:
        "Sam will abends an der Bewerbung schreiben. Sortiere die fünf Strategien danach, wann sie ansetzen: die früheste zuerst.",
      entries: [
        {
          text: "Sam verabredet sich zum Schreiben in der Bücherei, dort läuft keine Serie.",
          target: 0,
          feedback: "Situation wählen: Die Versuchung kommt gar nicht erst in die Nähe.",
        },
        {
          text: "Sam bleibt zu Hause, bringt aber das Handy in den Flur und legt die Unterlagen hin.",
          target: 1,
          feedback: "Situation verändern: Der Ort bleibt, die Ablenkung ist weiter weg.",
        },
        {
          text: "Das Handy liegt da, Sam schaut aber bewusst auf den Text statt auf das Display.",
          target: 2,
          feedback: "Aufmerksamkeit lenken: Die Versuchung ist schon im Raum.",
        },
        {
          text: "Sam denkt: „Die Serie läuft mir nicht weg, die Bewerbung hat ein Ende.“",
          target: 3,
          feedback: "Anders bewerten: Der Reiz hat schon gewirkt, Sam gibt ihm eine andere Bedeutung.",
        },
        {
          text: "Der Drang ist stark, Sam reißt sich zusammen und lässt die Finger vom Handy.",
          target: 4,
          feedback: "Unterdrücken setzt zuletzt an, wenn der Drang schon am größten ist.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Jemand sagt: „Abends ist mein Akku leer, da kann ich nichts machen.“ Antworte mit dem Ergebnis der zwei großen Studien und schlage zwei Änderungen an der Umgebung vor.",
        hints: [
          "Wie viele Labore haben mitgemacht, und wie groß war der Unterschied?",
          "Was haben die Studien nicht widerlegt?",
          "Was kann man schon mittags vorbereiten?",
        ],
        model:
          "23 und später 36 Labore haben den Akku-Effekt geprüft, und der Unterschied war so klein, dass er sich nicht sicher nachweisen ließ. Müde sein kannst du natürlich trotzdem. Hilfreicher als Zusammenreißen ist eine vorbereitete Umgebung: Leg die Unterlagen schon mittags auf den Tisch und lass das Handy im Flur.",
        criteria: [
          "Du nennst zwei große Studien ohne sicheren Akku-Effekt.",
          "Du sagst, dass Müdigkeit trotzdem echt ist.",
          "Du schlägst zwei Änderungen an der Umgebung vor.",
        ],
      },
      2: {
        prompt:
          "Kim möchte nach der Arbeit mit einer Freundin spazieren gehen, bleibt aber meistens auf dem Sofa. Plane für Kim eine frühe und eine späte Strategie und begründe, welche weniger Überwindung kostet.",
        hints: [
          "Was könnte Kim schon am Vormittag tun?",
          "Was bleibt Kim, wenn Kim bereits auf dem Sofa sitzt?",
          "An welchem Punkt ist der Drang, sitzen zu bleiben, noch klein?",
        ],
        model:
          "Früh: Kim verabredet sich am Vormittag fest mit der Freundin, und beide treffen sich direkt nach der Arbeit an der Haltestelle. Spät: Kim sitzt schon auf dem Sofa und muss sich aufraffen. Die frühe Strategie kostet weniger Überwindung, weil Kim gar nicht erst nach Hause kommt und der Drang, sitzen zu bleiben, noch nicht da ist.",
        criteria: [
          "Du nennst eine Strategie, die an der Situation ansetzt.",
          "Du nennst zum Vergleich eine späte Strategie.",
          "Du begründest den Unterschied mit dem Zeitpunkt.",
        ],
      },
    },
  },
  {
    id: "warnzeichen-und-hilfe",
    lb: 1,
    title: "Warnzeichen erkennen, Hilfe holen",
    subtitle: "Was sofort, was heute und was in Ruhe dran ist",
    intro:
      "Die meiste Müdigkeit ist harmlos. Manchmal steckt aber etwas dahinter, das Selbsthilfe nicht löst. In dieser Lektion lernst du zwei Fragen: Was muss jetzt sofort passieren? Und was kommt danach? Lies zuerst die vier Hinweise.",
    safetyFirst: true,
    safetyNotes: [
      {
        title: "Suizidgedanken oder akute Krise: bei Gefahr sofort 112",
        body: "Nimm Ankündigungen immer ernst und sprich sie ruhig an. Bei akuter Gefahr rufst du die 112 und lässt die Person nicht allein, bis Hilfe da ist. Zum Reden ist die TelefonSeelsorge Tag und Nacht da: 0800 1110111, 0800 1110222 oder 116 123. Hast du selbst solche Gedanken? Dann hol dir noch heute Hilfe. Den allermeisten Betroffenen kann gut geholfen werden.",
        refs: ["sdd-suizid", "sdd-akut", "psychenet", "telefonseelsorge", "gbund-notfall"],
      },
      {
        title: "Alkoholentzug: bei Krampfanfall oder Verwirrtheit 112",
        body: "Krampfanfall, Verwirrtheit oder Bewusstseinsstörung nach dem Aufhören sind ein Notfall: 112. Wer täglich oder viel trinkt, hört nicht allein und nicht abrupt auf, sondern geht vorher in eine Arztpraxis. Beratung: BIÖG 0221 892031, Sucht- und Drogen-Hotline 01806 313031 (0,20 € pro Anruf) oder eine Beratungsstelle aus dem DHS-Verzeichnis.",
        refs: ["kdl-entzug", "bioeg-sucht", "dhs-verzeichnis"],
      },
      {
        title: "Schläfrig am Steuer: sofort sicher anhalten",
        body: "Wer einnickt oder gegen den Schlaf kämpft, hält sofort sicher an oder fährt gar nicht erst los. Dann 10 bis 20 Minuten schlafen. Bist du danach noch schläfrig, fährst du nicht weiter und gibst die Fahrt ab. Kaffee, frische Luft und Musik ersetzen den Schlaf nicht.",
        refs: ["dvr-hellwach", "dguv-muedigkeit", "adac-sekundenschlaf", "runter-vom-gas"],
      },
      {
        title: "Zwei Wochen gedrückt oder lange ungeklärt müde: Termin in der Praxis",
        body: "Gedrückte Stimmung, Freudlosigkeit oder fehlender Antrieb über zwei Wochen oder länger sind ein Grund, Hilfe zu suchen, schon wenn nur eines davon zutrifft. Das ist noch keine Diagnose. Auch ungeklärte Müdigkeit über Wochen gehört in die Praxis, besonders wenn es nach kleiner Anstrengung länger schlechter wird. Überanstrenge dich bis dahin nicht. Wege: Hausarztpraxis oder psychotherapeutische Sprechstunde, Vermittlung über 116 117. Informationen: Info-Telefon Depression 0800 3344533 (Mo, Di, Do 13–17 Uhr; Mi, Fr 8:30–12:30 Uhr).",
        refs: ["iqwig-depression", "iqwig-hilfe", "degam-muedigkeit", "116117", "sdd-telefon"],
      },
    ],
    paragraphs: [
      {
        text: "Beginne immer mit der Gefahr. Ist gerade ein Leben bedroht, rufst du die 112. Ist die Lage ernst, aber nicht lebensbedrohlich, holst du noch heute Hilfe. Alles andere kann auf einen Termin warten oder lässt sich selbst ausprobieren.",
        claims: [
          {
            statement: "Bei Lebensgefahr 112, bei dringenden Beschwerden außerhalb der Sprechzeiten 116 117.",
            kind: "recommendation",
            refs: ["gbund-notfall"],
          },
        ],
      },
      {
        text: "Die drei Hauptsymptome einer Depression sind gedrückte Stimmung, Freudlosigkeit und Antriebsmangel. Dazu können Schlafprobleme, Schuldgefühle oder schlechte Konzentration kommen. Fachleute stellen eine Depression erst fest, wenn mehrere Haupt- und Nebensymptome zwei Wochen oder länger bestehen. Ein einzelnes Symptom reicht für einen Termin, nicht für eine Diagnose.",
        claims: [
          {
            statement: "Mehrere Haupt- und Nebensymptome über mindestens zwei Wochen gehören zur Diagnose.",
            kind: "recommendation",
            refs: ["iqwig-depression"],
          },
        ],
      },
      {
        text: "„Das ist nur Burnout“ ist ein riskanter Satz. Burnout und Depression ähneln sich stark, und so kann eine Depression übersehen werden. Das ist wichtig, weil eine Auszeit bei reiner Überlastung helfen kann, bei einer Depression aber eine Behandlung nötig ist.",
        claims: [
          {
            statement: "Eine Depression kann für ein Burnout gehalten werden, braucht aber andere Hilfe.",
            kind: "recommendation",
            refs: ["iqwig-burnout"],
          },
          {
            statement: "Die Erschöpfung beim Burnout hängt eng mit depressiven Beschwerden zusammen (messfehlerbereinigt r = 0,80 in 14 Stichproben).",
            kind: "association",
            refs: ["bianchi-2021"],
          },
        ],
      },
      {
        text: "Bei Müdigkeit ohne klaren Grund fragt die Hausarztpraxis nach Schlaf, Stimmung, Medikamenten und Krankheiten. Wichtig ist eine Frage: Wird es nach körperlicher oder geistiger Anstrengung länger schlechter? Diese Belastungsintoleranz kommt beim chronischen Fatigue-Syndrom ME/CFS vor. „Beweg dich einfach mehr“ kann dann schaden.",
        claims: [
          {
            statement: "Nach Belastungsintoleranz soll früh gefragt werden, um Überanstrengung zu vermeiden.",
            kind: "recommendation",
            refs: ["degam-muedigkeit"],
          },
        ],
      },
      {
        text: "Am Steuer zählt nur Schlaf. Offene Fenster und laute Musik helfen nicht. In einem kleinen Versuch im Fahrsimulator mit zehn schläfrigen Personen half ein Kurzschlaf, eine bloße Pause dagegen nicht. Koffein half dort auch, es wirkt aber erst nach etwa einer halben Stunde und ersetzt den Schlaf nicht.",
        claims: [
          {
            statement: "Kurzschlaf senkte im Versuch die Fahrfehler, eine Pause ohne Schlaf nicht (10 Personen).",
            kind: "experiment",
            refs: ["horne-1996", "dvr-hellwach"],
          },
        ],
      },
    ],
    takeaway:
      "Erst die Gefahr, dann der Rest: 112 bei Lebensgefahr, anhalten bei Schläfrigkeit, Arztpraxis vor dem Alkoholentzug, Termin bei Beschwerden über zwei Wochen.",
    figureId: "help-ladder",
    lab: "help-guide",
    quiz: {
      question:
        "Ein Bekannter ist seit drei Wochen fast täglich niedergeschlagen und hat an nichts mehr Freude. Was stimmt?",
      answer: "Das ist ein Grund für einen Termin in der Praxis, aber noch keine Diagnose.",
      wrong: [
        "Das ist sicher eine Depression, die er am besten mit einem Selbsttest bestätigt.",
        "Das ist nur Burnout, eine Auszeit reicht, ein Termin in der Praxis ist unnötig.",
      ],
      explanation:
        "Zwei Hauptsymptome über mehr als zwei Wochen sind ein klarer Grund, Hilfe zu holen. Ob es eine Depression ist, stellen Fachleute fest.",
    },
    workshop: {
      kind: "classify",
      title: "Wie dringend ist es?",
      instruction: "Ordne jede Lage der passenden Dringlichkeit zu.",
      categories: ["Sofort 112", "Sofort anhalten", "Termin in der Praxis", "Selbst ausprobieren"],
      entries: [
        {
          text: "Eine Nachbarin hat vor zwei Tagen aufgehört zu trinken und ist plötzlich verwirrt.",
          target: 0,
          feedback: "Verwirrtheit im Entzug kann lebensbedrohlich sein: 112.",
        },
        {
          text: "Ein Freund schreibt, dass er sich heute etwas antun wird, und verabschiedet sich.",
          target: 0,
          feedback: "Das ist akute Gefahr: 112 rufen und, wenn möglich, bei ihm bleiben.",
        },
        {
          text: "Alex merkt auf der Autobahn, dass die Augen für einen Moment zugefallen sind.",
          target: 1,
          feedback: "Sofort an einer sicheren Stelle anhalten und 10 bis 20 Minuten schlafen.",
        },
        {
          text: "Kim ist seit sechs Wochen müde, ohne dass es dafür eine Erklärung gibt.",
          target: 2,
          feedback: "Ungeklärte Müdigkeit über Wochen gehört in die Hausarztpraxis.",
        },
        {
          text: "Sam hat seit drei Wochen kaum noch Antrieb und Freude.",
          target: 2,
          feedback: "Zwei Hauptsymptome über mehr als zwei Wochen: Termin machen, nicht selbst diagnostizieren.",
        },
        {
          text: "Toni ist nach zwei langen Diensten platt, sonst geht es Toni gut.",
          target: 3,
          feedback: "Eine klare Ursache und keine Warnzeichen: Schlaf und ein ruhiger Tag sind der erste Schritt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Eine Freundin sagt: „Ich trinke jeden Abend eine Flasche Wein. Ab morgen höre ich einfach auf.“ Was antwortest du ihr? Begründe die Reihenfolge deiner Schritte.",
        hints: [
          "Was kann bei plötzlichem Aufhören passieren?",
          "Wohin geht sie, bevor sie aufhört?",
          "Bei welchen Zeichen rufst du die 112?",
        ],
        model:
          "Gut, dass du aufhören willst. Hör aber nicht allein und nicht von heute auf morgen auf, denn ein Entzug kann Krampfanfälle und Verwirrtheit auslösen und lebensgefährlich werden. Geh zuerst in eine Arztpraxis und lass den Entzug begleiten. Eine Beratungsstelle unterstützt dich zusätzlich. Kommt es zu Krampfanfall, Verwirrtheit oder Bewusstlosigkeit, ruf ich sofort die 112.",
        criteria: [
          "Du rätst davon ab, allein und abrupt aufzuhören.",
          "Du nennst die Arztpraxis als ersten Schritt vor dem Aufhören.",
          "Du nennst Zeichen, bei denen du die 112 rufst.",
        ],
      },
      2: {
        prompt:
          "Alex macht sich Sorgen um einen Kollegen. Er sagt seit Tagen, dass alles keinen Sinn mehr hat, und wirkt sehr bedrückt. Einen Plan für heute nennt er nicht. Was sollte Alex heute noch tun, und was ändert sich, wenn sich die Lage zuspitzt?",
        hints: [
          "Darf Alex das Thema direkt ansprechen?",
          "Welche Stellen helfen noch am selben Tag?",
          "Wann ist die 112 dran?",
        ],
        model:
          "Alex spricht den Kollegen ruhig und direkt auf Suizidgedanken an. Das löst keinen Suizid aus, sondern entlastet meistens. Noch heute sucht Alex mit ihm Hilfe: in seiner Praxis, in einer psychiatrischen Klinik oder beim Krisendienst. Zum Reden ist auch die TelefonSeelsorge da. Spricht der Kollege davon, sich jetzt etwas anzutun, ruft Alex die 112 und lässt ihn nicht allein.",
        criteria: [
          "Alex spricht das Thema direkt und ruhig an.",
          "Hilfe wird noch am selben Tag gesucht.",
          "Bei akuter Gefahr ruft Alex die 112 und bleibt da.",
        ],
      },
    },
  },
];
