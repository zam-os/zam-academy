/** Flagship lab 5: building contacts and playdates. Every scene carries its own options and its own feedback. */

export type AxisLevel = 1 | 2 | 3;
export type AxisId = "barrier" | "freedom" | "relief" | "continuity";
export type CommunityCategory = "contact" | "children" | "community";

export interface FirstStepOption {
  readonly id: string;
  readonly label: string;
  /** Feedback written for this scene only. */
  readonly feedback: string;
  /** Contact barrier: 1 = low (helpful), 3 = high. */
  readonly barrier: AxisLevel;
  /** How much room the children keep for their own play. */
  readonly freedom: AxisLevel;
  readonly violatesSafety?: true;
}

export interface FollowUpOption {
  readonly id: string;
  readonly label: string;
  readonly feedback: string;
  /** Relief for the parents. */
  readonly relief: AxisLevel;
  /** How likely the contact becomes dependable. */
  readonly continuity: AxisLevel;
  readonly violatesSafety?: true;
}

export interface CommunityScene {
  readonly id: string;
  readonly category: CommunityCategory;
  readonly categoryLabel: string;
  readonly who: string;
  readonly title: string;
  readonly timeHint: string;
  readonly situation: string;
  readonly home: string;
  readonly partners: readonly string[];
  readonly firstPrompt: string;
  readonly firstSteps: readonly [FirstStepOption, FirstStepOption, FirstStepOption];
  readonly expectedFirst: string;
  readonly followPrompt: string;
  readonly followUps: readonly [FollowUpOption, FollowUpOption, FollowUpOption];
  readonly expectedFollow: string;
  readonly basis: string;
}

export interface CommunityPlaydateState {
  sceneId: string;
  firstStep: string;
  followUp: string;
}

export interface CommunityAxis {
  readonly id: AxisId;
  readonly label: string;
  /** 0 = still open, no bar is drawn. */
  readonly level: 0 | AxisLevel;
  readonly tone: "open" | "good" | "medium" | "poor" | "unsafe";
  readonly text: string;
}

export interface CommunityPlaydateEvaluation {
  readonly scene: CommunityScene;
  readonly first: FirstStepOption | undefined;
  readonly follow: FollowUpOption | undefined;
  readonly firstOk: boolean;
  readonly followOk: boolean;
  readonly allOk: boolean;
  readonly safetyViolation: boolean;
  readonly statusLevel: "ok" | "caution" | "hazard";
  readonly pill: string;
  readonly summary: string;
  readonly notes: readonly string[];
  readonly axes: readonly CommunityAxis[];
  readonly goals: readonly { readonly id: string; readonly label: string; readonly done: boolean }[];
}

export const COMMUNITY_SCENES: readonly CommunityScene[] = [
  {
    id: "bench-third-time",
    category: "contact",
    categoryLabel: "Kontakt knüpfen",
    who: "Alex mit Mika (1 Jahr)",
    title: "Zum dritten Mal dieselbe Familie am Sandkasten",
    timeHint: "Mittwoch, 15:40 Uhr · Spielplatz",
    situation:
      "Alex sieht zum dritten Mal dieselbe Mutter mit einem Kleinkind am Sandkasten. Man nickt sich zu, mehr ist bisher nicht passiert. Mika schaut dem anderen Kind neugierig beim Schaufeln zu.",
    home: "Alex & Sam",
    partners: ["Familie am Sandkasten"],
    firstPrompt: "1. Wie beginnst du den Kontakt?",
    firstSteps: [
      {
        id: "wait-silently",
        label: "Weiter nicken und warten, bis die andere Mutter das Gespräch beginnt",
        feedback:
          "Abwarten ist verständlich, aber vielleicht wartet die andere Seite genauso. So bleibt es beim Nicken.",
        barrier: 3,
        freedom: 2,
      },
      {
        id: "small-question",
        label: "Kurz grüßen und eine Alltagsfrage stellen: „Seid ihr auch öfter mittwochs hier?“",
        feedback:
          "Eine kleine Alltagsfrage verpflichtet zu nichts. Die Kinder spielen weiter, und ihr habt ein erstes gemeinsames Thema.",
        barrier: 1,
        freedom: 3,
      },
      {
        id: "found-group",
        label: "Gleich vorschlagen, zusammen eine Chatgruppe für das ganze Viertel zu gründen",
        feedback:
          "Das ist für ein erstes Gespräch ein großes Projekt. Eine kleine Frage lässt sich viel leichter beantworten.",
        barrier: 3,
        freedom: 2,
      },
    ],
    expectedFirst: "small-question",
    followPrompt: "2. Ihr habt nett geplaudert. Und jetzt?",
    followUps: [
      {
        id: "same-day-again",
        label: "Tag und Uhrzeit nennen: „Wir sind nächsten Mittwoch ab halb vier wieder da.“",
        feedback:
          "Ort und Zeit passen in deinen Alltag, und die andere Familie darf ohne Absage fehlen. So kommt es zum Wiedersehen.",
        relief: 2,
        continuity: 3,
      },
      {
        id: "big-dinner",
        label: "Für Samstagabend gleich die ganze Familie zu einem großen selbst gekochten Essen einladen",
        feedback:
          "Ein großes Essen kostet dich viel Kraft und kann die andere Familie unter Zugzwang setzen. Nach dem ersten Gespräch genügt ein Wiedersehen am Sandkasten.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "daily-messages",
        label: "Nummern tauschen und von nun an jeden Tag nachfragen, ob sie Zeit haben",
        feedback:
          "Tägliche Nachfragen können Druck machen. Ein fester Mittwoch lässt beiden Seiten Luft.",
        relief: 1,
        continuity: 1,
      },
    ],
    expectedFollow: "same-day-again",
    basis: "Praxisempfehlung „Kontaktbrücke“: gleicher Ort, Wiedersehen, kleine Einladung.",
  },
  {
    id: "messy-flat",
    category: "contact",
    categoryLabel: "Kontakt knüpfen",
    who: "Sam mit Mika und Lina",
    title: "Kim fragt nach einem Besuch, und überall liegt Wäsche",
    timeHint: "Samstag, 10:00 Uhr · Regen",
    situation:
      "Kim schreibt: „Noah dreht durch, dürfen wir vorbeikommen?“ In der Wohnung von Alex und Sam liegen Wäsche und Bausteine auf dem Boden. Sam hat Lust auf Besuch, aber keine Kraft zum Putzen.",
    home: "Alex & Sam",
    partners: ["Kim & Noah"],
    firstPrompt: "1. Was antwortest du Kim?",
    firstSteps: [
      {
        id: "come-as-is",
        label: "„Kommt gern! Es ist unaufgeräumt. Passt euch elf bis zwölf Uhr?“",
        feedback:
          "Du sagst ehrlich, wie es aussieht, und setzt ein Ende. Das nimmt beiden Seiten Druck.",
        barrier: 1,
        freedom: 3,
      },
      {
        id: "clean-first",
        label: "„Heute nicht. Ich lade euch ein, sobald hier alles ordentlich ist.“",
        feedback:
          "Eine Absage ist erlaubt. Hier hast du aber Lust auf Besuch, und die Bedingung „alles ordentlich“ schiebt das Treffen auf unbestimmte Zeit.",
        barrier: 3,
        freedom: 1,
      },
      {
        id: "rush-perfect",
        label: "Zusagen und bis elf Uhr noch schnell putzen, backen und den Tisch schmücken",
        feedback:
          "So wird aus der Entlastung eine zweite Schicht. Kim braucht am Regentag Gesellschaft und keinen gedeckten Tisch.",
        barrier: 3,
        freedom: 2,
      },
    ],
    expectedFirst: "come-as-is",
    followPrompt: "2. Es ist kurz vor zwölf. Wie endet der Besuch?",
    followUps: [
      {
        id: "craft-program",
        label: "Noch ein Bastelprogramm anleiten, damit sich der Besuch für die Kinder lohnt",
        feedback:
          "Die Kinder haben schon gespielt. Ein zusätzliches Programm kostet dich Kraft und verlängert den vereinbarten Rahmen.",
        relief: 1,
        continuity: 2,
      },
      {
        id: "tidy-together",
        label: "Fünf Minuten gemeinsam aufräumen und den nächsten Regentag genauso locker planen",
        feedback:
          "Alle helfen kurz mit, und das Treffen lässt sich ohne Vorbereitung wiederholen. Das entlastet euch beide.",
        relief: 3,
        continuity: 3,
      },
      {
        id: "tidy-alone",
        label: "Abwinken, als Kim beim Aufräumen helfen will, und danach eine Stunde lang allein putzen",
        feedback:
          "Kims Angebot abzulehnen macht den Besuch für dich teurer. Hilfe annehmen gehört zu einem tragenden Netz dazu.",
        relief: 1,
        continuity: 2,
      },
    ],
    expectedFollow: "tidy-together",
    basis: "Praxisempfehlung; BR² nennt Perfektionismus als Belastung (Mikolajczak & Roskam 2018).",
  },
  {
    id: "shovel-dispute",
    category: "children",
    categoryLabel: "Kinder begleiten",
    who: "Noah und Mila (beide 4 Jahre)",
    title: "Eine Schaufel, zwei Kinder, lauter Streit",
    timeHint: "Verabredung im Hof · Kim ist dabei",
    situation:
      "Noah und Mila ziehen an der einzigen Schaufel und rufen beide „Meine!“. Niemand schlägt, niemand weint. Kim sitzt drei Meter entfernt auf der Treppe.",
    home: "Kim & Noah",
    partners: ["Familie von Mila"],
    firstPrompt: "1. Was macht Kim in den ersten Augenblicken?",
    firstSteps: [
      {
        id: "find-culprit",
        label: "Die Schaufel wegnehmen und klären, wer mit dem Streit angefangen hat",
        feedback:
          "Die Schuldfrage lässt sich selten klären und beendet das Üben, bevor es begonnen hat. Noch ist niemand in Not.",
        barrier: 2,
        freedom: 1,
      },
      {
        id: "leave-immediately",
        label: "Die Verabredung beenden und mit Noah sofort nach oben gehen",
        feedback:
          "Ein lauter Streit um eine Schaufel ist mit vier Jahren normal und kein Grund, das Treffen abzubrechen.",
        barrier: 3,
        freedom: 1,
      },
      {
        id: "stay-near-watch",
        label: "In der Nähe bleiben, ruhig zuschauen und beiden Kindern Zeit für eine Lösung lassen",
        feedback:
          "Das passt zur Empfehlung des BIÖG: Kinder tragen Streit möglichst selbst aus, und du bist da, falls es kippt.",
        barrier: 1,
        freedom: 3,
      },
    ],
    expectedFirst: "stay-near-watch",
    followPrompt: "2. Nach zwei Minuten weint Noah. Was jetzt?",
    followUps: [
      {
        id: "comfort-both",
        label: "Beide trösten, kurz sagen, was gilt, und dann Abwechseln vorschlagen",
        feedback:
          "Weinen ist das Signal zum Eingreifen. Beide werden getröstet, die Lösung ist einfach, und das Spiel gehört danach wieder den Kindern.",
        relief: 2,
        continuity: 3,
      },
      {
        id: "blame-parents",
        label: "Milas Eltern anrufen und sie bitten, ihrem Kind endlich das Teilen beizubringen",
        feedback:
          "Vorwürfe belasten den Kontakt zwischen den Familien. Abwechseln lernen beide Kinder am besten jetzt, mit kurzer Hilfe.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "ban-shovel",
        label: "Bestimmen, dass heute niemand mehr mit Schaufel, Eimer oder Sand spielen darf",
        feedback:
          "Das Verbot trifft beide und löst den Konflikt nicht. Noah braucht zuerst Trost und danach eine einfache Regel zum Abwechseln.",
        relief: 1,
        continuity: 2,
      },
    ],
    expectedFollow: "comfort-both",
    basis: "BIÖG kindergesundheit-info.de: Fairness und Rücksicht lernen.",
  },
  {
    id: "forest-meeting",
    category: "community",
    categoryLabel: "Gemeinschaft tragen",
    who: "Mika (2), Noah (4) und Lina (8 Jahre)",
    title: "Drei Familien am Waldbach für 0 €",
    timeHint: "Samstag, 10:00 Uhr · Waldparkplatz",
    situation:
      "Alex und Sam, Kim und eine dritte Familie treffen sich zum ersten gemeinsamen Waldvormittag. Zum Bach sind es 200 Meter. Alle haben ihr eigenes Vesper dabei.",
    home: "Alex & Sam",
    partners: ["Kim & Noah", "Dritte Familie"],
    firstPrompt: "1. Wie startet ihr am Parkplatz?",
    firstSteps: [
      {
        id: "send-ahead",
        label: "Lina mit den beiden Kleinen schon zum Bach vorausschicken und in Ruhe nachkommen",
        feedback:
          "Lebensgefahr: Kleine Kinder können auch in flachem Wasser lautlos ertrinken. Eine Achtjährige kann diese Aufsicht nicht übernehmen. Ein Erwachsener bleibt am Bach in Griffnähe.",
        barrier: 1,
        freedom: 1,
        violatesSafety: true,
      },
      {
        id: "assign-supervision",
        label: "Aufsicht laut einteilen; am Bach bleiben Erwachsene in Griffnähe von Mika und Noah",
        feedback:
          "„Ich schaue jetzt“ macht klar, wer hinschaut. Am Wasser bleibt der Freiraum der Kleinen bewusst begrenzt, im Wald danach ist er größer.",
        barrier: 1,
        freedom: 2,
      },
      {
        id: "station-rally",
        label: "Eine Rallye mit Stationen, Material und Urkunden aufbauen, damit niemand sich langweilt",
        feedback:
          "Wald und Stöcke reichen meist als Programm. Eine Rallye kostet Vorbereitung und lässt weniger Raum für eigene Ideen.",
        barrier: 3,
        freedom: 1,
      },
    ],
    expectedFirst: "assign-supervision",
    followPrompt: "2. Wie wird daraus ein Ritual?",
    followUps: [
      {
        id: "host-cooks",
        label: "Reihum kauft und kocht jedes Mal eine Familie für alle anderen mit",
        feedback:
          "Die Idee ist nett, aber wer dran ist, hat viel Arbeit und Kosten. Mit eigenem Vesper bleibt es bei 0 € und wenig Aufwand.",
        relief: 1,
        continuity: 2,
      },
      {
        id: "sometime-again",
        label: "Offen lassen, wann ihr euch wieder trefft, damit sich niemand gedrängt fühlt",
        feedback:
          "Ohne Termin muss jedes Treffen neu organisiert werden, und oft bleibt es beim ersten Mal.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "fixed-saturday",
        label: "Den zweiten Samstag im Monat festlegen; alle bringen ihr Vesper mit",
        feedback:
          "Tag, Ort und Essensregel stehen fest. Niemand muss jedes Mal neu planen, und eine Absage bringt das Ritual nicht zu Fall.",
        relief: 3,
        continuity: 3,
      },
    ],
    expectedFollow: "fixed-saturday",
    basis: "Wasser: BAG Mehr Sicherheit für Kinder. Ritual: Praxisempfehlung.",
  },
  {
    id: "pickup-swap",
    category: "community",
    categoryLabel: "Gemeinschaft tragen",
    who: "Alex holt Mika und Noah (4 Jahre) ab",
    title: "Abhol-Tausch mit Kim am Dienstag",
    timeHint: "Kita-Schluss 16:30 Uhr · 3 Minuten Autofahrt",
    situation:
      "Kim schafft es dienstags selten vor Kita-Schluss. Alex holt Mika ohnehin mit dem Auto ab und könnte Noah mitnehmen. Im Auto gibt es bisher nur Mikas Kindersitz.",
    home: "Alex & Sam",
    partners: ["Kim & Noah"],
    firstPrompt: "1. Was klärt ihr vor dem ersten Dienstag?",
    firstSteps: [
      {
        id: "seat-and-card",
        label: "Passender Sitz für Noah, Abholberechtigung, Telefonnummern und Allergien",
        feedback:
          "Vier Punkte, einmal geklärt: Damit ist der Tausch für Noah sicher und für die Kita eindeutig.",
        barrier: 1,
        freedom: 2,
      },
      {
        id: "no-seat-short-trip",
        label: "Nur die Uhrzeit; für die drei Minuten fährt Noah angeschnallt ohne Sitz mit",
        feedback:
          "Unfallgefahr und Verstoß: Im normalen Pkw braucht Noah auch auf kurzen Wegen einen geeigneten Kindersitz (§ 21 Abs. 1a StVO). Erst den Sitz organisieren oder zu Fuß gehen.",
        barrier: 1,
        freedom: 1,
        violatesSafety: true,
      },
      {
        id: "written-contract",
        label: "Einen Vertrag, in dem jede Minute Betreuung mit Punkten verrechnet wird",
        feedback:
          "Eine Minutenabrechnung macht aus Hilfe eine Schuld und klärt trotzdem nicht, ob ein Sitz für Noah da ist.",
        barrier: 3,
        freedom: 2,
      },
    ],
    expectedFirst: "seat-and-card",
    followPrompt: "2. Wie bleibt der Tausch fair und einfach?",
    followUps: [
      {
        id: "instant-payback",
        label: "Kim gibt für jede Abholung noch in derselben Woche eine gleich große Hilfe zurück",
        feedback:
          "Kim ist allein verantwortlich und kann nicht immer sofort ausgleichen. Fair ist, was zu den Kräften beider Seiten passt.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "fixed-day-review",
        label: "Fester Dienstag, klare Übergabe und nach vier Wochen kurz nachfragen",
        feedback:
          "Ein fester Tag spart Absprachen, und die Nachfrage nach vier Wochen macht Änderungen leicht.",
        relief: 3,
        continuity: 3,
      },
      {
        id: "decide-each-morning",
        label: "Jeden Dienstagmorgen neu per Nachricht klären, wer die Kinder heute abholt",
        feedback:
          "So bleibt für Kim jede Woche offen, ob es klappt. Entlastung entsteht erst, wenn sie sich auf den Tag verlassen kann.",
        relief: 1,
        continuity: 1,
      },
    ],
    expectedFollow: "fixed-day-review",
    basis: "Kindersitz: § 21 Abs. 1a StVO. Fairness: Praxisempfehlung.",
  },
  {
    id: "shy-lina",
    category: "children",
    categoryLabel: "Kinder begleiten",
    who: "Lina (8 Jahre) und Samira",
    title: "„Ich trau mich nicht zu fragen“",
    timeHint: "Montag nach der Schule",
    situation:
      "Samira aus der Parallelklasse steht mit ihrem Vater am Schultor. Lina möchte sich gern mit ihr verabreden, flüstert Sam aber zu: „Ich trau mich nicht.“",
    home: "Lina, Alex & Sam",
    partners: ["Samiras Familie"],
    firstPrompt: "1. Wie geht Sam auf Linas Unsicherheit ein?",
    firstSteps: [
      {
        id: "shame-publicly",
        label: "Laut vor Samira sagen: „Sei kein Angsthase, frag sie endlich!“",
        feedback:
          "Lina vor anderen bloßzustellen verletzt sie und macht den nächsten Versuch schwerer. Nimm den Satz zurück und biete ihr leise deine Hilfe an.",
        barrier: 3,
        freedom: 1,
        violatesSafety: true,
      },
      {
        id: "plan-party",
        label: "Für Lina entscheiden und gleich fünf Kinder zu einem Spielefest einladen",
        feedback:
          "Lina wünscht sich ein Treffen mit Samira. Fünf Gäste machen es für ein schüchternes Kind größer und anstrengender.",
        barrier: 3,
        freedom: 1,
      },
      {
        id: "plan-with-lina",
        label: "Die Aufregung ernst nehmen und Lina mitbestimmen lassen, wer fragt, wo und wie lange",
        feedback:
          "Lina behält die Kontrolle, und der Schritt bleibt klein. Vielleicht fragt ihr gemeinsam, vielleicht fragt sie morgen allein.",
        barrier: 1,
        freedom: 3,
      },
    ],
    expectedFirst: "plan-with-lina",
    followPrompt: "2. Samira ist da, die beiden spielen in Linas Zimmer. Und Sam?",
    followUps: [
      {
        id: "call-distance",
        label: "In Rufnähe bleiben, Snack und Wasser hinstellen, das Spiel den Kindern überlassen",
        feedback:
          "Die Kinder haben Raum für ihr eigenes Spiel und wissen, wo sie Hilfe bekommen. Sam gewinnt eine ruhige halbe Stunde.",
        relief: 3,
        continuity: 3,
      },
      {
        id: "direct-play",
        label: "Dazusetzen, Spiele erklären und jede Pause mit einer neuen Idee füllen",
        feedback:
          "Pausen gehören zum Spiel. Wenn Sam alles anleitet, haben Lina und Samira wenig Gelegenheit, selbst etwas auszuhandeln.",
        relief: 1,
        continuity: 2,
      },
      {
        id: "leave-without-word",
        label: "Einkaufen gehen, ohne den Kindern oder Samiras Vater Bescheid zu sagen",
        feedback:
          "Im Notfall wüsste niemand, wie Sam zu erreichen ist, und Samiras Vater verlässt sich auf eine Aufsicht. Bleib erreichbar oder sprich es vorher mit allen ab.",
        relief: 1,
        continuity: 1,
        violatesSafety: true,
      },
    ],
    expectedFollow: "call-distance",
    basis: "BIÖG: Freiräume in Rufnähe; § 1626 Abs. 2 und § 1631 Abs. 2 BGB.",
  },
  {
    id: "two-cancellations",
    category: "contact",
    categoryLabel: "Kontakt knüpfen",
    who: "Kim mit Noah (4 Jahre)",
    title: "Zweimal eingeladen, zweimal abgesagt",
    timeHint: "Freitagabend · Nachricht auf dem Handy",
    situation:
      "Kim hat eine Mutter aus der Kita zweimal auf den Spielplatz eingeladen. Beide Male kam kurz vorher eine Absage: „Tut mir leid, gerade ist alles zu viel.“ Kim fühlt sich zurückgewiesen.",
    home: "Kim & Noah",
    partners: ["Familie aus der Kita"],
    firstPrompt: "1. Was schreibt Kim zurück?",
    firstSteps: [
      {
        id: "demand-reason",
        label: "„Habe ich etwas falsch gemacht? Ich hätte gern eine ehrliche Erklärung.“",
        feedback:
          "Die Kränkung ist verständlich. Wer gerade überlastet ist, erlebt eine Bitte um Erklärung aber leicht als weitere Aufgabe.",
        barrier: 3,
        freedom: 2,
      },
      {
        id: "open-door",
        label: "„Kein Problem. Wir sind samstags ab zehn am Spielplatz, kommt dazu, wenn es passt.“",
        feedback:
          "Die Tür bleibt offen, ohne dass jemand zusagen muss. Kim und Noah haben den Vormittag so oder so.",
        barrier: 1,
        freedom: 3,
      },
      {
        id: "delete-contact",
        label: "Gar nicht antworten und die Nummer löschen, weil zwei Absagen alles sagen",
        feedback:
          "Zwei Absagen mit Entschuldigung können viele Gründe haben. Eine kurze freundliche Antwort hält die Möglichkeit offen.",
        barrier: 3,
        freedom: 1,
      },
    ],
    expectedFirst: "open-door",
    followPrompt: "2. Was macht Kim für ihr eigenes Netz?",
    followUps: [
      {
        id: "wait-for-one",
        label: "Den Samstag frei halten und abwarten, ob sich genau diese Familie meldet",
        feedback:
          "So hängt Kims Wochenende an einer Familie, die gerade keine Kraft hat. Ein zweiter Weg macht unabhängiger.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "public-complaint",
        label: "In der Kita-Elterngruppe schreiben, wie enttäuscht sie von den Absagen ist",
        feedback:
          "Eine öffentliche Beschwerde stellt die andere Familie bloß und kann weitere Kontakte abschrecken.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "second-path",
        label: "Selbst zum Spielplatz gehen und zusätzlich einen Treffpunkt im Viertel ausprobieren",
        feedback:
          "Kim bleibt freundlich und baut parallel weiter. Mehrgenerationenhaus oder Familienzentrum sind auch mit einem vierjährigen Kind möglich.",
        relief: 2,
        continuity: 3,
      },
    ],
    expectedFollow: "second-path",
    basis: "Praxisempfehlung; Treffpunkte: Bundesprogramm Mehrgenerationenhaus.",
  },
  {
    id: "new-in-town",
    category: "contact",
    categoryLabel: "Kontakt knüpfen",
    who: "Mira mit Emil (5 Monate)",
    title: "Neu zugezogen und tagsüber allein mit Baby",
    timeHint: "Dienstagmorgen · acht Wochen nach dem Umzug",
    situation:
      "Mira kennt in der neuen Stadt noch niemanden. Tagsüber ist sie mit Emil allein, und morgens weiß sie nie, ob sie es pünktlich aus dem Haus schafft. Es geht ihr insgesamt gut, sie vermisst Gesellschaft.",
    home: "Mira & Emil",
    partners: ["Familien im Viertel"],
    firstPrompt: "1. Welcher erste Ort passt zu Miras Morgen?",
    firstSteps: [
      {
        id: "expensive-course",
        label: "Ein bezahlter Kurs mit zwölf festen Terminen, jeweils pünktlich um neun Uhr",
        feedback:
          "Feste Termine können guttun. Solange Mira nicht weiß, ob sie pünktlich loskommt, ist ein teurer Kurs um neun aber eine hohe Hürde.",
        barrier: 3,
        freedom: 2,
      },
      {
        id: "wait-for-daycare",
        label: "Zu Hause bleiben; Kontakte ergeben sich, wenn Emil später in die Kita geht",
        feedback:
          "Bis dahin wären es viele Monate allein. Gerade im ersten Jahr gibt es kostenfreie Treffpunkte für Eltern mit Baby.",
        barrier: 3,
        freedom: 1,
      },
      {
        id: "open-meeting",
        label: "Ein offener Treff in der Nähe, kostenfrei und in der Regel ohne Anmeldung",
        feedback:
          "Mira kann kommen, wann es passt, und wieder gehen, wenn Emil müde wird. Das NZFH beschreibt offene Treffs genau so.",
        barrier: 1,
        freedom: 2,
      },
    ],
    expectedFirst: "open-meeting",
    followPrompt: "2. Der erste Besuch war nett, aber noch fremd. Wie weiter?",
    followUps: [
      {
        id: "return-then-group",
        label: "Denselben Treff noch zwei- bis dreimal besuchen und nach einer festen Gruppe fragen",
        feedback:
          "Wiedersehen schafft Vertrautheit. In einer festen Eltern-Kind-Gruppe trifft Mira danach über mehrere Wochen dieselben Familien.",
        relief: 2,
        continuity: 3,
      },
      {
        id: "new-place-weekly",
        label: "Jede Woche einen anderen Treff testen, um möglichst viele Leute kennenzulernen",
        feedback:
          "Wer jede Woche wechselt, beginnt jedes Mal bei null. Erst das Wiedersehen macht aus Fremden Bekannte.",
        relief: 1,
        continuity: 1,
      },
      {
        id: "give-up-once",
        label: "Nicht mehr hingehen, weil beim ersten Mal keine Freundschaft entstanden ist",
        feedback:
          "Nach einem Vormittag ist das noch kein Zeichen. Offene Treffs leben davon, dass man wiederkommen kann, ohne sich zu binden.",
        relief: 1,
        continuity: 1,
      },
    ],
    expectedFollow: "return-then-group",
    basis: "NZFH elternsein.info: offene Treffs und Eltern-Kind-Gruppen.",
  },
];

export const COMMUNITY_PLAYDATE_INITIAL: CommunityPlaydateState = {
  sceneId: "bench-third-time",
  firstStep: "unselected",
  followUp: "unselected",
};

const LEVEL_TEXT: Record<AxisLevel, string> = { 1: "niedrig", 2: "mittel", 3: "hoch" };

function axis(
  id: AxisId,
  label: string,
  level: AxisLevel | undefined,
  unsafe: boolean,
  lowIsGood: boolean,
): CommunityAxis {
  if (level === undefined) return { id, label, level: 0, tone: "open", text: "offen" };
  if (unsafe) return { id, label, level: 0, tone: "unsafe", text: "unsicher" };
  const good = lowIsGood ? 1 : 3;
  const tone = level === 2 ? "medium" : level === good ? "good" : "poor";
  return { id, label, level, tone, text: LEVEL_TEXT[level] };
}

/** Pure transition: a new scene always starts with both steps open. */
export function changeCommunityPlaydate(
  state: CommunityPlaydateState,
  key: keyof CommunityPlaydateState,
  value: string,
): CommunityPlaydateState {
  return key === "sceneId"
    ? { sceneId: value, firstStep: "unselected", followUp: "unselected" }
    : { ...state, [key]: value };
}

export function evaluateCommunityPlaydate(state: CommunityPlaydateState): CommunityPlaydateEvaluation {
  const scene = COMMUNITY_SCENES.find((s) => s.id === state.sceneId) ?? COMMUNITY_SCENES[0]!;
  const first = scene.firstSteps.find((o) => o.id === state.firstStep);
  const follow = scene.followUps.find((o) => o.id === state.followUp);
  const firstOk = first?.id === scene.expectedFirst;
  const followOk = follow?.id === scene.expectedFollow;
  const allOk = firstOk && followOk;
  const firstUnsafe = first?.violatesSafety === true;
  const followUnsafe = follow?.violatesSafety === true;
  const safetyViolation = firstUnsafe || followUnsafe;
  const statusLevel = allOk ? "ok" : safetyViolation ? "hazard" : "caution";

  let pill: string;
  let summary: string;
  if (allOk) {
    pill = "✓ Beide Schritte passen";
    summary = "Beide Schritte passen zu dieser Szene.";
  } else if (safetyViolation) {
    pill = firstUnsafe && followUnsafe ? "✕ Schritt 1 und 2 ändern" : `✕ Schritt ${firstUnsafe ? 1 : 2} zuerst ändern`;
    summary =
      firstUnsafe && followUnsafe
        ? "Stopp: Beide gewählten Schritte sind hier nicht vertretbar."
        : `Stopp: Schritt ${firstUnsafe ? 1 : 2} ist hier nicht vertretbar und muss zuerst geändert werden.`;
  } else if (first && follow) {
    const which = !firstOk && !followOk ? "Schritt 1 und 2" : firstOk ? "Schritt 2" : "Schritt 1";
    pill = `○ 2 / 2 gewählt: ${which} prüfen`;
    summary = `Beide Schritte sind gewählt. ${which} ${which === "Schritt 1 und 2" ? "passen" : "passt"} hier noch nicht gut.`;
  } else if (first || follow) {
    const chosen = first ? 1 : 2;
    const open = first ? 2 : 1;
    const fits = firstOk || followOk;
    pill = fits ? `○ Schritt ${chosen} passt, ${open} ist offen` : `○ Schritt ${chosen} prüfen, ${open} ist offen`;
    summary = fits
      ? `Schritt ${chosen} passt. Wähle noch Schritt ${open}.`
      : `Schritt ${chosen} passt hier noch nicht gut. Ändere ihn und wähle auch Schritt ${open}.`;
  } else {
    pill = "○ Noch offen: Schritt 1 und 2";
    summary = "Lies die Szene und wähle zuerst Schritt 1, danach Schritt 2.";
  }

  const firstNote = first ? `Schritt 1${firstOk ? " passt" : ""}: ${first.feedback}` : undefined;
  const followNote = follow ? `Schritt 2${followOk ? " passt" : ""}: ${follow.feedback}` : undefined;
  // Unsafe choices come first so that the urgent correction is read before anything else.
  const ordered = followUnsafe && !firstUnsafe ? [followNote, firstNote] : [firstNote, followNote];
  const notes = ordered.filter((n): n is string => n !== undefined);

  const axes = [
    axis("barrier", "Kontakt-Hürde (niedrig hilft)", first?.barrier, firstUnsafe, true),
    axis("freedom", "Freiraum der Kinder", first?.freedom, firstUnsafe, false),
    axis("relief", "Entlastung der Eltern", follow?.relief, followUnsafe, false),
    axis("continuity", "Verlässlichkeit", follow?.continuity, followUnsafe, false),
  ];

  const solved = (c: CommunityCategory) => allOk && scene.category === c;
  const goals = [
    {
      id: "contact",
      label: "Kontakt knüpfen: eine Szene mit niedriger Hürde und Wiedersehen lösen",
      done: solved("contact"),
    },
    {
      id: "children",
      label: "Kinder begleiten: eine Szene mit Freiraum und Hilfe im richtigen Moment lösen",
      done: solved("children"),
    },
    {
      id: "community",
      label: "Gemeinschaft tragen: Waldtreff oder Abhol-Tausch sicher und verlässlich planen",
      done: solved("community"),
    },
  ];

  return {
    scene,
    first,
    follow,
    firstOk,
    followOk,
    allOk,
    safetyViolation,
    statusLevel,
    pill,
    summary,
    notes,
    axes,
    goals,
  };
}
