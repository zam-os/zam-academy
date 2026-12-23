import type { Lesson, SafetyNote } from "../model/types";
import { STOP_NOTE } from "./lb2-bewegung";

const INJURY_NOTE: SafetyNote = {
  title: "Plötzlicher, stechender Schmerz im Muskel: aufhören",
  body: "Trainier nicht weiter und kühl die Stelle mit einem kalten Umschlag. Kannst du Arm oder Bein kaum noch belasten oder siehst du eine Schwellung, einen Bluterguss oder eine Delle, lass es ärztlich untersuchen. Mit Muskelkater hat das nichts zu tun.",
  refs: ["gbund-muskelfaserriss"],
};

/** After an infection no plan and no number of days replaces the examination (concept, section 5.3). */
const HEART_NOTE: SafetyNote = {
  title: "Luftnot, Brustschmerz oder Herzstolpern nach einem Infekt: kein Sport",
  body: "Lass das noch heute ärztlich abklären, auch wenn es nur bei Anstrengung kommt. Treten Luftnot oder Brustschmerz in Ruhe auf, bricht jemand zusammen oder bist du unsicher, ruf sofort die 112. Kein Trainingsplan und keine Zahl von Tagen ersetzt die Untersuchung.",
  refs: ["hs-myokarditis", "hs-infekt", "gbund-herzinfarkt"],
};

const HEAT_NOTE: SafetyNote = {
  title: "Überhitzt und verwirrt, benommen oder bewusstlos: sofort 112",
  body: "Das kann ein Hitzschlag sein. Ruf zuerst die 112. Bring die Person in den Schatten, zieh ihr warme Kleidung aus und kühl sie so schnell wie möglich: nasse Tücher, kaltes Wasser aufsprühen, Luft zufächeln. Zu trinken gibst du nur, wenn sie ganz wach ist. Reagiert sie nicht, beurteile mit der Leitstelle am Telefon die Atmung: Atmet sie normal, kommt sie in die stabile Seitenlage. Atmet sie nicht normal, fang sofort an zu drücken. Auch nach einem kurzen Zusammenbruch in der Hitze rufst du die 112. Bist du unsicher, handle wie bei einem Hitzschlag.",
  refs: ["gbund-hitze", "drk-hitzschlag", "drk-reanimation"],
};

/** Lernbereich 5 · Belastung steuern (concept, section 5.3). */
export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "steigern-muskelkater",
    lb: 5,
    title: "Mehr machen, ohne sich zu überladen",
    subtitle: "Auf die einzelne lange Einheit kommt es an, nicht nur auf die Woche",
    intro:
      "Alex läuft seit einigen Monaten, zuletzt höchstens 10 km am Stück, und hat sich für einen Lauf über 15 km angemeldet. Die Beine fühlen sich gut an. Trotzdem wäre es ein großer Sprung, die Strecke am nächsten Wochenende schon zu laufen.",
    safetyFirst: true,
    safetyNotes: [STOP_NOTE, INJURY_NOTE],
    paragraphs: [
      {
        text: "Eine Studie hat 5 205 Läuferinnen und Läufer 18 Monate lang begleitet. Die Forschenden verglichen jeden Lauf mit dem längsten Lauf der 30 Tage davor. War er um mehr als 10 bis 30 % länger, kamen Überlastungsverletzungen um 64 % häufiger vor als bei Läufen, die höchstens 10 % länger waren. War er mehr als doppelt so lang, kamen sie gut doppelt so oft vor.",
        claims: [
          {
            statement:
              "Verletzungsrate nach Läufen, die mehr als 10 bis 30 % länger waren als der längste der letzten 30 Tage: 64 % höher, bei mehr als doppelter Länge gut doppelt so hoch (588 071 Läufe, Verletzungen selbst gemeldet).",
            kind: "association",
            refs: ["schuster-2025"],
          },
        ],
      },
      {
        text: "Der Vergleich von einer Woche zur nächsten zeigte in dieser Studie keinen Zusammenhang mit Verletzungen. Die Wochensumme allein warnt dich also nicht. Bewiesen ist damit nicht, dass kürzere Läufe Verletzungen verhindern, denn die Studie hat nur beobachtet. Die Forschenden warnen außerdem davor, mehrmals in derselben Woche 10 % draufzulegen. Aus 10 km werden so in drei Schritten schon mehr als 13 km.",
        claims: [
          {
            statement: "Das Verhältnis der Wochenkilometer zur Vorwoche hing in dieser Studie nicht mit Verletzungen zusammen.",
            kind: "association",
            refs: ["schuster-2025"],
          },
        ],
      },
      {
        text: "Für Alex heißt das: Der nächste lange Lauf hat höchstens 11 km. Geht das ohne Beschwerden, darf es in der Woche darauf wieder ein Kilometer mehr sein. Bis 15 km braucht Alex so fünf lange Läufe. Beim Radfahren, Wandern oder Schwimmen kannst du ähnlich vorgehen und die längste Einheit der letzten 30 Tage als Maß nehmen. Das ist eine vorsichtige Faustregel dieses Kurses, untersucht wurde nur das Laufen.",
        claims: [
          {
            statement: "Als Vergleichsgröße in der Studie dienten Läufe, die höchstens 10 % länger waren als der längste der letzten 30 Tage.",
            kind: "association",
            refs: ["schuster-2025"],
          },
        ],
      },
      {
        text: "Muskelkater kommt meist ein bis zwei Tage nach einer ungewohnten Belastung und vergeht von allein. Die Herzstiftung rät, so lange zu pausieren. Eine Massage kann ihn etwas lindern. In einer Übersicht mit 99 Studien schnitt sie unter den geprüften Methoden am besten ab. Dehnen ändert dagegen fast nichts.",
        claims: [
          {
            statement: "Massage linderte Muskelkater und das Gefühl von Ermüdung nach dem Training unter den verglichenen Methoden am stärksten (99 Studien).",
            kind: "experiment",
            refs: ["dupuy-2018"],
          },
          {
            statement: "Bei Muskelkater pausieren, bis er weg ist.",
            kind: "recommendation",
            refs: ["hs-ausdauer"],
          },
          {
            statement: "Dehnen vor oder nach dem Sport verringerte Muskelkater kaum oder gar nicht.",
            kind: "experiment",
            refs: ["cochrane-muskelkater"],
          },
        ],
      },
      {
        text: "Eine Verletzung fühlt sich anders an. Bei einem Muskelfaserriss sticht es plötzlich, der Schmerz bleibt, und du kannst Arm oder Bein kaum noch belasten. Manchmal siehst du eine Schwellung oder einen Bluterguss. Dann hörst du auf, kühlst und schonst die Stelle und lässt sie ärztlich untersuchen. Bis der Muskel wieder voll belastbar ist, dauert es je nach Schwere etwa zwei bis sechs Wochen, manchmal länger.",
        claims: [
          {
            statement: "Zeichen eines Muskelfaserrisses: plötzlicher, stechender und anhaltender Schmerz, der Muskel ist kaum noch belastbar. Bei Verdacht in die Praxis.",
            kind: "recommendation",
            refs: ["gbund-muskelfaserriss"],
          },
        ],
      },
    ],
    takeaway:
      "Vergleich die nächste lange Einheit mit der längsten der letzten 30 Tage und leg höchstens etwa 10 % drauf. Muskelkater kommt später und vergeht von allein. Bei einem plötzlichen, stechenden Schmerz hörst du auf.",
    figureId: "longest-run",
    quiz: {
      question: "Sam ist in den letzten 30 Tagen höchstens 8 km am Stück gelaufen. Welcher nächste lange Lauf passt am besten?",
      answer: "Knapp 9 km, also nur wenig mehr als der bisher längste Lauf.",
      wrong: [
        "12 km, wenn Sam dafür an den anderen Tagen der Woche weniger läuft.",
        "16 km, wenn Sam langsamer läuft und unterwegs genug trinkt.",
      ],
      explanation:
        "10 % mehr als 8 km sind 8,8 km. Die Wochensumme gleicht einen großen Sprung nicht aus: In der Studie hingen Verletzungen mit dem einzelnen langen Lauf zusammen und nicht mit dem Vergleich der Wochen.",
    },
    workshop: {
      kind: "classify",
      title: "Muskelkater, Verletzung oder zu großer Sprung?",
      instruction: "Ordne jede Beobachtung zu.",
      categories: ["Klingt nach Muskelkater", "Klingt nach einer Verletzung", "Zu großer Sprung geplant"],
      entries: [
        {
          text: "Am Tag nach der ersten Bergwanderung ziehen Renate beide Oberschenkel.",
          target: 0,
          feedback: "Beide Seiten, einen Tag nach ungewohnter Belastung: Das passt zu Muskelkater.",
        },
        {
          text: "Beim Sprint zum Bus sticht es Kim plötzlich in der Wade. Auftreten geht kaum noch.",
          target: 1,
          feedback: "Plötzlich, stechend und kaum belastbar: Kim hört auf, kühlt die Wade und lässt sie untersuchen.",
        },
        {
          text: "Toni war zuletzt höchstens 30 km Rad gefahren und plant für Samstag 70 km.",
          target: 2,
          feedback: "Das ist mehr als doppelt so weit. Ein Zwischenziel von 33 km wäre vorsichtiger.",
        },
        {
          text: "Zwei Tage nach neuen Übungen tun Sam beide Oberarme beim Heben weh.",
          target: 0,
          feedback: "Der Schmerz kam später und auf beiden Seiten. Sam macht weniger, bis er weg ist.",
        },
        {
          text: "Seit dem Fußballspiel hat Alex am Oberschenkel einen Bluterguss und eine tastbare Delle.",
          target: 1,
          feedback: "Eine Delle kann auf einen größeren Riss hinweisen. Alex lässt das ärztlich untersuchen.",
        },
        {
          text: "Nach drei Wochen ohne langen Lauf will Kim gleich wieder die alten 18 km laufen.",
          target: 2,
          feedback: "Es zählt der längste Lauf der letzten 30 Tage und nicht, was früher einmal ging.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex ist in den letzten 30 Tagen höchstens 10 km am Stück gelaufen. In sechs Wochen sind 15 km geplant. Schreib für jede Woche einen langen Lauf auf und prüfe, ob kein Schritt größer als etwa 10 % ist.",
        hints: [
          "Womit vergleichst du den nächsten langen Lauf?",
          "Wie viele Kilometer sind 10 % von 10 km?",
          "Was machst du, wenn eine Woche nicht gut läuft?",
        ],
        model:
          "Ausgangspunkt sind 10 km. Woche 1: 11 km, Woche 2: 12 km, Woche 3: 13 km, Woche 4: 14 km, Woche 5: 15 km. Der erste Schritt ist mit 10 % der größte, danach ist ein Kilometer immer etwas weniger als 10 %. Pro Woche gibt es nur einen langen Lauf. Woche 6 ist Reserve. Hat Alex Schmerzen oder ist krank, bleibt die Strecke gleich oder wird kürzer.",
        criteria: [
          "Du beginnst beim längsten Lauf der letzten 30 Tage.",
          "Kein Schritt ist größer als etwa 10 %.",
          "Du planst Reserve für schlechte Wochen ein.",
        ],
      },
      2: {
        prompt:
          "Eine Freundin schreibt nach dem Volleyball: „Gestern hat es beim Hochspringen plötzlich in der Wade gestochen. Ist bestimmt Muskelkater. Ich dehne kräftig und spiele am Freitag wieder.“ Was antwortest du?",
        hints: [
          "Wann beginnt Muskelkater, und wann begann dieser Schmerz?",
          "Was sollte sie jetzt tun und was lieber lassen?",
          "Wovon hängt ab, wann sie wieder spielen kann?",
        ],
        model:
          "Nach Muskelkater klingt das nicht. Der kommt meist erst ein bis zwei Tage später und sticht nicht plötzlich. Es könnte ein Muskelfaserriss sein. Bitte dehn die Wade jetzt nicht, kühl sie, schon sie und lass sie in der Hausarztpraxis oder einer Sportpraxis ansehen. Ob du am Freitag spielen kannst, hängt davon ab, was dort herauskommt. Ein Faserriss braucht oft zwei bis sechs Wochen.",
        criteria: [
          "Du begründest am Beginn des Schmerzes, warum es kein Muskelkater sein muss.",
          "Du rätst zu Kühlen, Schonen und Untersuchen statt zu Dehnen.",
          "Du versprichst keinen festen Termin für das nächste Spiel.",
        ],
      },
    },
  },
  {
    id: "infekt-wiedereinstieg",
    lb: 5,
    title: "Nach dem Infekt zurück",
    subtitle: "Pausieren, beschwerdefrei werden, sanft anfangen",
    intro:
      "Kim lag mit Husten und Fieber im Bett. Seit gestern geht es besser, und der Trainingsplan hängt an der Wand. Wann darf es wieder losgehen? Eine Zahl, die für alle stimmt, gibt es nicht. Es gibt aber klare Zeichen, auf die du achten kannst.",
    safetyFirst: true,
    safetyNotes: [HEART_NOTE, STOP_NOTE],
    paragraphs: [
      {
        text: "Schon bei Halsschmerzen, Schnupfen oder Husten rät die Deutsche Herzstiftung zu einer Trainingspause. Mit Fieber oder Gliederschmerzen ist Sport tabu, dann brauchst du Ruhe. Fühlst du dich wieder fitter, kannst du an der frischen Luft spazieren gehen. Das ist noch kein Training.",
        claims: [
          {
            statement: "Bei leichten Infektzeichen das Training pausieren. Mit Fieber oder Gliederschmerzen keinen Sport treiben und sich schonen.",
            kind: "recommendation",
            refs: ["hs-infekt"],
          },
        ],
      },
      {
        text: "Wie lange die Pause dauert, lässt sich nicht für alle gleich sagen. Bei einem gewöhnlichen Infekt passen meist 7 bis 14 Tage, nach einer echten Grippe sind es mindestens 14. Wichtiger als der Kalender sind zwei Fragen. Bist du seit zwei bis drei Tagen ganz ohne Beschwerden? Schaffst du die Treppe wieder so leicht wie vorher? Hattest du Fieber, frag zusätzlich in der Praxis nach. Diese Fristen sind fachliche Empfehlungen und keine Messwerte.",
        claims: [
          {
            statement: "Meist 7 bis 14 Tage Pause bei einem gewöhnlichen Infekt, mindestens 14 nach einer Grippe, dazu wenigstens zwei bis drei Tage ohne Beschwerden.",
            kind: "recommendation",
            refs: ["hs-infekt"],
          },
          {
            statement: "Nach einem Infekt mit Fieber ärztlich klären, wann das Training wieder beginnen kann.",
            kind: "recommendation",
            refs: ["hs-ausdauer"],
          },
        ],
      },
      {
        text: "Dann fängst du locker an und steigerst über ein bis zwei Wochen. Halb so lang wie sonst und so langsam, dass du dich dabei unterhalten kannst, ist ein guter Anfang. „Halb so lang“ ist eine Faustregel dieses Kurses. Bist du danach ungewöhnlich matt, wartest du noch.",
        claims: [
          {
            statement: "Mit niedriger Belastung beginnen und über ein bis zwei Wochen nach Befinden steigern. Bei Mattigkeit noch warten.",
            kind: "recommendation",
            refs: ["hs-infekt"],
          },
        ],
      },
      {
        text: "Selten entzündet sich bei einem Infekt der Herzmuskel. Fachleute nennen das Myokarditis. Drei von vier Betroffenen bekommen schlecht Luft, jede dritte Person hat Schmerzen in der Brust, jede fünfte spürt Herzstolpern. Auch starke oder ungewöhnlich lange Erschöpfung gehört dazu. Mit solchen Zeichen machst du gar keinen Sport, auch keinen leichten, und lässt es noch heute ärztlich abklären. In Ruhe gilt die 112.",
        claims: [
          {
            statement: "Von den Menschen mit Herzmuskelentzündung haben drei von vier Luftnot, ein Drittel Brustschmerzen und ein Fünftel Herzstolpern.",
            kind: "association",
            refs: ["hs-myokarditis"],
          },
          {
            statement: "Treten solche Beschwerden im Zusammenhang mit einem Infekt auf, gehören sie ärztlich untersucht.",
            kind: "recommendation",
            refs: ["hs-myokarditis", "hs-infekt"],
          },
        ],
      },
      {
        text: "Stellt sich eine Herzmuskelentzündung heraus, pausierst du nach dem Rat der Herzstiftung mindestens drei Monate. Danach wird das Herz noch einmal untersucht. Erst wenn die Kardiologie zustimmt, beginnst du wieder. Die europäische Leitlinie von 2025 empfiehlt dafür Pläne, die zur einzelnen Person passen, oft nach zusätzlichen Untersuchungen. Eine Frist abzuwarten reicht also nicht.",
        claims: [
          {
            statement: "Nach einer Herzmuskelentzündung mindestens drei Monate kein Sport und erst nach einer neuen Herzuntersuchung wieder anfangen.",
            kind: "recommendation",
            refs: ["hs-infekt", "hs-myokarditis"],
          },
          {
            statement: "Die Leitlinie von 2025 gibt persönliche Empfehlungen für die Rückkehr zu Arbeit und Sport, oft nach weiteren Tests.",
            kind: "recommendation",
            refs: ["esc-2025-presse"],
          },
        ],
      },
      {
        text: "Bekommst du durch regelmäßige Bewegung weniger Erkältungen? In den bisherigen Versuchen war das nicht so. Mit und ohne Training steckten sich gleich viele Menschen an. Die Tage mit Beschwerden waren über die ganze Studienzeit etwas weniger, die Beweissicherheit ist aber niedrig.",
        claims: [
          {
            statement: "Regelmäßiges Ausdauertraining änderte die Zahl der Atemwegsinfekte nicht (14 Versuche, 1 377 Erwachsene, niedrige Beweissicherheit).",
            kind: "experiment",
            refs: ["grande-2020"],
          },
        ],
      },
    ],
    takeaway:
      "Werde erst ganz beschwerdefrei, warte noch zwei bis drei Tage und fang dann halb so lang und locker an. Bei Luftnot, Brustschmerz oder Herzstolpern nach einem Infekt trainierst du nicht, sondern lässt es noch heute abklären.",
    figureId: "return-path",
    lab: "load-planner",
    quiz: {
      question: "Kim war eine Woche erkältet, ohne Fieber. Seit heute früh sind alle Beschwerden weg. Wann passt die erste lockere Einheit?",
      answer: "In zwei bis drei Tagen, wenn Kim bis dahin beschwerdefrei bleibt.",
      wrong: [
        "Noch heute Abend, weil die Beschwerden seit heute früh ganz weg sind.",
        "Genau nach 14 Tagen, egal wie Kim sich dann wirklich fühlt.",
      ],
      explanation:
        "Wenigstens zwei bis drei Tage ohne Beschwerden sollten vor dem Neustart liegen. Danach entscheidet, wie es Kim geht, und nicht allein der Kalender.",
    },
    workshop: {
      kind: "timeline",
      title: "Der Weg zurück",
      instruction: "Kim hatte Fieber und will wieder joggen. Bring die Schritte in die richtige Reihenfolge.",
      entries: [
        {
          text: "Fieber und Gliederschmerzen: ausruhen, kein Sport",
          target: 0,
          feedback: "Mit Fieber ist Sport tabu.",
        },
        {
          text: "Kein Fieber mehr, noch Husten: weiter kein Training, kleine Spaziergänge",
          target: 1,
          feedback: "Solange Beschwerden da sind, zählt noch kein Tag für den Neustart.",
        },
        {
          text: "Zwei bis drei Tage ganz ohne Beschwerden, die Treppe geht wieder leicht",
          target: 2,
          feedback: "Erst jetzt ist der Körper bereit für die nächste Frage.",
        },
        {
          text: "Die Praxis hat nach dem Fieber zugestimmt: halb so lang und locker joggen",
          target: 3,
          feedback: "Nach Fieber fragst du nach, bevor du wieder anfängst.",
        },
        {
          text: "Über ein bis zwei Wochen zur gewohnten Strecke steigern",
          target: 4,
          feedback: "Du gehst nach deinem Befinden vor. Bist du matt, bleibst du auf der Stufe.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim joggt sonst dreimal pro Woche 40 Minuten. Nach einem Infekt mit Fieber ist Kim seit drei Tagen beschwerdefrei. Schreib auf, was Kim zuerst klärt und wie die nächsten zwei Wochen aussehen können.",
        hints: [
          "Was gilt nach Fieber, bevor es losgeht?",
          "Wie lang ist die erste Einheit, wenn du mit der Hälfte beginnst?",
          "Woran merkt Kim, dass eine Pause nötig ist?",
        ],
        model:
          "Kim fragt zuerst in der Praxis nach, weil Fieber dabei war. Ist alles in Ordnung, joggt Kim in der ersten Woche dreimal locker, erst 20 Minuten, dann 25. In der zweiten Woche sind es 30 und am Ende 40 Minuten. Fühlt Kim sich danach matt, bleibt es bei der kürzeren Zeit. Kommen Luftnot, Brustschmerz oder Herzstolpern, hört Kim sofort auf und lässt es noch heute abklären.",
        criteria: [
          "Nach dem Fieber kommt zuerst die Rückfrage in der Praxis.",
          "Du beginnst etwa mit der Hälfte und steigerst über ein bis zwei Wochen.",
          "Du nennst Zeichen, bei denen Kim aufhört und es abklären lässt.",
        ],
      },
      2: {
        prompt:
          "In der Laufgruppe schreibt jemand: „Die Grippe ist drei Wochen her, damit bin ich durch. Nur auf der Treppe stolpert mein Herz manchmal. Ich laufe am Sonntag die kurze Runde mit.“ Formuliere eine Antwort für die Gruppe.",
        hints: [
          "Hilft hier die Zahl der Wochen weiter?",
          "Was kann hinter dem Herzstolpern stecken?",
          "Was ist heute zu tun, und wann gilt die 112?",
        ],
        model:
          "Bitte lauf am Sonntag nicht mit, auch nicht die kurze Runde. Drei Wochen Abstand helfen nicht, solange dein Herz stolpert. Nach einer Grippe kann der Herzmuskel entzündet sein, und dann kann Sport gefährlich werden. Lass das noch heute ärztlich untersuchen. Bekommst du in Ruhe schlecht Luft oder hast du Schmerzen in der Brust, ruf sofort die 112. Wir freuen uns, wenn du nach dem Okay der Praxis wieder dabei bist.",
        criteria: [
          "Du sagst klar, dass auch die kurze Runde ausfällt.",
          "Du erklärst, warum die Zahl der Wochen nicht reicht.",
          "Du nennst die Abklärung noch heute und die 112 bei Beschwerden in Ruhe.",
        ],
      },
    },
  },
  {
    id: "hitze-uv",
    lb: 5,
    title: "Bewegung bei Hitze und Sonne",
    subtitle: "Verlegen, verkürzen, ausfallen lassen und im Notfall kühlen",
    intro:
      "Toni läuft gern in der Mittagspause. Für diese Woche sagt der Wetterdienst bis zu 35 °C voraus. Ganz ausfallen muss die Bewegung nicht. Zwei Zahlen helfen bei der Entscheidung: die Temperatur und der UV-Index.",
    safetyFirst: true,
    safetyNotes: [HEAT_NOTE, STOP_NOTE],
    paragraphs: [
      {
        text: "Beim Sport macht dein Körper zusätzliche Wärme und gibt sie vor allem über den Schweiß ab. Bei großer Hitze gelingt das schlechter. Hält es mehrere Tage an, mit 30 °C und mehr am Tag und 20 °C und mehr in der Nacht, steigt das Risiko stark. Besonders gefährdet sind ältere und chronisch kranke Menschen. Gesunde Erwachsene bekommen einen Hitzschlag dagegen meist, weil sie sich in der Hitze zu sehr anstrengen.",
        claims: [
          {
            statement: "Ab 30 °C am Tag und 20 °C in der Nacht über mehrere Tage steigt das Gesundheitsrisiko stark. Bei gesunden Erwachsenen führt meist zu viel Anstrengung in der Hitze zum Hitzschlag.",
            kind: "recommendation",
            refs: ["gbund-hitze"],
          },
          {
            statement: "Geschätzte Todesfälle durch Hitze in Deutschland: rund 8 700 im Jahr 2018, 6 900 im Jahr 2019 und 3 700 im Jahr 2020.",
            kind: "association",
            refs: ["winklmayr-2022"],
          },
        ],
      },
      {
        text: "Der Deutsche Wetterdienst warnt in zwei Stufen. „Starke Wärmebelastung“ heißt: Am frühen Nachmittag fühlt es sich an wie etwa 32 °C oder mehr, und die Wohnungen kühlen nachts nicht genug ab. Ab etwa 38 °C gefühlter Temperatur ist die Belastung „extrem“. Gilt eine Warnung, gehst du nicht in die direkte Sonne und nicht in der heißesten Zeit nach draußen. Anstrengendes legst du auf die frühen Morgenstunden.",
        claims: [
          {
            statement: "Bei Hitzewarnung direkte Sonne und die heißeste Zeit am Nachmittag meiden und körperliche Aktivität auf die frühen Morgenstunden verschieben.",
            kind: "recommendation",
            refs: ["dwd-hitze"],
          },
        ],
      },
      {
        text: "Der UV-Index zeigt, wie schnell ungeschützte Haut verbrennt. Er hängt vor allem vom Stand der Sonne ab und ist deshalb mittags am höchsten, während es oft erst am Nachmittag am heißesten wird. Ab 3 suchst du mittags Schatten und trägst passende Kleidung, Hut, Sonnenbrille und Sonnencreme. Ab 8 hältst du dich mittags möglichst nicht draußen auf. Leichte Wolken ändern daran kaum etwas. Im Sommer erreicht Deutschland Werte von 8 bis 9.",
        claims: [
          {
            statement: "UV-Index 3 bis 7: mittags Schatten, Kleidung, Hut, Sonnenbrille und Sonnencreme. Ab 8 mittags möglichst nicht draußen aufhalten.",
            kind: "recommendation",
            refs: ["bfs-uvi"],
          },
        ],
      },
      {
        text: "Kleidung und Schatten kommen zuerst, Sonnencreme ist für die freien Stellen da. Nimm mindestens Lichtschutzfaktor 30 und trag sie etwa eine halbe Stunde vorher auf. Nachcremen erhält den Schutz, verlängert ihn aber nicht.",
        claims: [
          {
            statement: "Sonnenschutzmittel mit mindestens Lichtschutzfaktor 30 benutzen. Nachcremen erhält die Schutzzeit, verlängert sie aber nicht.",
            kind: "recommendation",
            refs: ["bfs-uv-tipps"],
          },
        ],
      },
      {
        text: "Dein Körper kann sich an Hitze gewöhnen. Fachleute empfehlen Sporttreibenden dafür ein bis zwei Wochen mit wiederholtem Training in der Wärme. Die ersten heißen Tage im Jahr sind deshalb heikel. Fang kürzer und langsamer an und geh mit genug Flüssigkeit in die Einheit. Während einer Hitzewarnung ist nicht die richtige Zeit, um dich zu gewöhnen.",
        claims: [
          {
            statement: "Zur Gewöhnung an Hitze gehören wiederholte Einheiten über ein bis zwei Wochen und genug Flüssigkeit vor dem Training.",
            kind: "recommendation",
            refs: ["racinais-2015"],
          },
        ],
      },
      {
        text: "Starker Durst, Schwäche, Schwindel und kalte, feuchte Haut sprechen für eine Hitzeerschöpfung. Dann hörst du auf, gehst in den Schatten, kühlst dich und trinkst. Steigt die Körpertemperatur über 38 °C oder wird es in einer Stunde nicht besser, lässt du dich ärztlich untersuchen. Wird jemand verwirrt oder benommen, ist es ein Verdacht auf Hitzschlag. Dann rufst du sofort die 112 und kühlst, bis Hilfe da ist. Reagiert die Person nicht mehr, beurteilst du mit der Leitstelle die Atmung: bei normaler Atmung stabile Seitenlage, sonst drücken.",
        claims: [
          {
            statement: "Hitzeerschöpfung: Schatten, kühlen, trinken, bei über 38 °C oder nach einer Stunde ohne Besserung ärztlich abklären. Bewusstseinsstörung: 112 und sofort kühlen, bei Bewusstlosigkeit stabile Seitenlage, bei Herz-Kreislauf-Stillstand wiederbeleben.",
            kind: "recommendation",
            refs: ["gbund-hitze", "drk-hitzschlag"],
          },
        ],
      },
    ],
    takeaway:
      "Bei Hitzewarnung legst du die Bewegung auf den frühen Morgen, machst sie kürzer oder lässt sie ausfallen. Ab UV-Index 3 brauchst du mittags Schatten und Schutz. Ist jemand überhitzt und verwirrt, rufst du die 112 und kühlst sofort.",
    figureId: "heat-day",
    quiz: {
      question: "Heute gilt eine Hitzewarnung: 34 °C am Nachmittag, UV-Index 8 am Mittag. Toni will eigentlich 6 km laufen. Was passt am besten?",
      answer: "Früh am Morgen eine kürzere Runde laufen, oder heute ganz pausieren.",
      wrong: [
        "Mittags laufen, weil es da noch nicht so heiß ist wie am Nachmittag.",
        "Wie geplant am Nachmittag laufen und dafür deutlich mehr Wasser trinken.",
      ],
      explanation:
        "Mittags ist die UV-Strahlung am stärksten, am Nachmittag die Hitze. Der Wetterdienst rät bei einer Warnung, Anstrengendes auf die frühen Morgenstunden zu legen. Trinken allein macht den Lauf in der Hitze nicht sicher.",
    },
    workshop: {
      kind: "classify",
      title: "Laufen, verlegen oder 112?",
      instruction: "Entscheide für jede Lage.",
      categories: ["Geht wie geplant", "Verlegen, verkürzen oder ausfallen lassen", "Sofort 112"],
      entries: [
        {
          text: "19 °C, bewölkt, UV-Index 2. Renate will mittags eine Stunde zügig gehen.",
          target: 0,
          feedback: "Keine Hitze und wenig UV-Strahlung. Bei langer Zeit im Freien schadet Sonnenschutz trotzdem nicht.",
        },
        {
          text: "Hitzewarnung, 33 °C. Sam hat sich um 15 Uhr zum Radfahren verabredet.",
          target: 1,
          feedback: "Am Nachmittag ist es am heißesten. Sam fährt lieber früh am Morgen und kürzer.",
        },
        {
          text: "Beim Benefizlauf taumelt eine Läuferin, ist ganz heiß und antwortet wirr.",
          target: 2,
          feedback: "Verdacht auf Hitzschlag. Erst die 112, dann sofort in den Schatten bringen und kühlen.",
        },
        {
          text: "24 °C und Sonne, UV-Index 7. Kim plant um 13 Uhr zwei Stunden Tennis ohne Schatten.",
          target: 1,
          feedback: "Heiß ist es nicht, aber die UV-Strahlung ist hoch. Am späten Nachmittag passt das Spiel besser.",
        },
        {
          text: "22 °C um 7 Uhr früh, UV-Index 1. Toni läuft die gewohnte kurze Runde.",
          target: 0,
          feedback: "Am frühen Morgen sind Hitze und UV-Strahlung gering.",
        },
        {
          text: "Ein Mann ist bei der Gartenarbeit in der Hitze kurz bewusstlos geworden und jetzt wieder wach.",
          target: 2,
          feedback: "Auch nach einer kurzen Bewusstlosigkeit in der Hitze rufst du die 112. Dahinter kann ein Hitzschlag stecken.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Toni will am Montag, Mittwoch und Freitag laufen, sonst immer um 12 Uhr. Vorhersage: Montag 23 °C und UV-Index 3, Mittwoch 32 °C und UV-Index 8 mit Hitzewarnung, Freitag 36 °C, eine sehr warme Nacht davor und weiter Hitzewarnung. Plane die drei Tage und begründe.",
        hints: [
          "Was ändert sich ab UV-Index 3 um die Mittagszeit?",
          "Wohin verschiebst du Bewegung bei Hitzewarnung?",
          "Was spricht am Freitag dafür, ganz zu pausieren?",
        ],
        model:
          "Montag: Laufen geht, am besten auf einer schattigen Strecke, mit Kopfbedeckung und Sonnencreme, denn ab UV-Index 3 brauche ich mittags Schutz. Mittwoch: Wegen der Hitzewarnung laufe ich früh um 6:30 Uhr und nur eine kurze Runde. Freitag: Ich pausiere. Nach einer sehr warmen Nacht ist es schon morgens heiß, und ich habe wahrscheinlich schlecht geschlafen. Statt zu laufen, mache ich drinnen ein paar ruhige Übungen, wenn mir danach ist.",
        criteria: [
          "Am Montag denkst du an Schatten und Sonnenschutz.",
          "Am Mittwoch liegt der Lauf am frühen Morgen und ist kürzer.",
          "Am Freitag begründest du, warum eine Pause besser ist.",
        ],
      },
      2: {
        prompt:
          "Du leitest an einem heißen Abend einen Lauftreff. Ein Teilnehmer ist blass, schwitzt stark, hat Durst und fühlt sich schwach. Er antwortet klar. Zehn Minuten später redet er wirr. Beschreib, was du am Anfang tust und was sich dann ändert.",
        hints: [
          "Wofür sprechen Schwäche, Durst und klare Antworten?",
          "Welches neue Zeichen macht daraus einen Notfall?",
          "Was machst du, während ihr auf Hilfe wartet?",
        ],
        model:
          "Am Anfang spricht es für eine Hitzeerschöpfung. Er hört auf, ich bringe ihn in den Schatten, lockere die Kleidung, kühle ihn mit nassen Tüchern und gebe ihm zu trinken. Ich lasse ihn nicht allein. Als er wirr redet, ist es ein Verdacht auf Hitzschlag. Jemand ruft sofort die 112. Zu trinken bekommt er jetzt nichts mehr, weil er nicht ganz wach ist. Wir kühlen weiter so schnell wie möglich mit kaltem Wasser und fächeln Luft zu, bis der Rettungsdienst da ist. Reagiert er nicht mehr und atmet nicht normal, beginnen wir mit der Herzdruckmassage.",
        criteria: [
          "Am Anfang: aufhören, Schatten, kühlen, trinken, dabeibleiben.",
          "Bei Verwirrtheit rufst du sofort die 112.",
          "Du kühlst weiter und gibst nichts mehr zu trinken.",
        ],
      },
    },
  },
];
