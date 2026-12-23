import type { Lesson } from "../model/types";

/** LB 6 · Stabil bleiben & Belastung senken (concept, section 5.3). Lesson ids are a public contract. */
export const LB6_LESSONS: readonly Lesson[] = [
  {
    id: "gewohnheiten-schlechte-tage",
    lb: 6,
    title: "Gewohnheiten für schlechte Tage",
    subtitle: "Fester Auslöser, kleine Fassung, nach dem Aussetzer weiter",
    intro:
      "Seit drei Wochen geht Sam nach dem Abendessen eine Runde um den Block. Dann kommt eine Woche mit Fieber, Überstunden und Regen. Am Montag sagt Sam: „Jetzt ist es eh vorbei.“ Ist es das?",
    paragraphs: [
      {
        text: "Eine Gewohnheit hängt an einem Auslöser, nicht an guter Laune. Häng deine Erholung deshalb an etwas, das ohnehin jeden Tag passiert: das Abendessen, das Zähneputzen, das Heimkommen. Wiederholst du dieselbe kleine Handlung immer im selben Moment, geht sie mit der Zeit leichter von selbst.",
        claims: [
          {
            statement: "Je öfter eine Handlung im selben Moment wiederholt wurde, desto mehr lief sie von selbst.",
            kind: "association",
            refs: ["lally-2010", "singh-2024"],
          },
        ],
      },
      {
        text: "Wie lange das dauert, ist sehr verschieden. Rechne mit Wochen bis Monaten. In einer Übersicht nannten nur vier von 20 Studien überhaupt Zeiten, und bei einzelnen Menschen lagen sie zwischen 4 und 335 Tagen. Eine feste Zahl, nach der es klappt, gibt es nicht.",
        claims: [
          {
            statement: "Bis eine Handlung zur Gewohnheit wird, vergehen meist Wochen bis Monate, mit großen Unterschieden.",
            kind: "association",
            refs: ["singh-2024"],
          },
        ],
      },
      {
        text: "Plan die schlechten Tage gleich mit ein. Leg neben der normalen Fassung eine kleine fest, die auch mit Kopfweh und wenig Zeit geht. Aus „20 Minuten um den Block“ wird „zwei Minuten vor die Haustür“. Der Auslöser bleibt derselbe. So musst du nicht jeden Abend neu verhandeln, ob heute ein guter Tag ist.",
        claims: [
          {
            statement: "Leg eine kleine Fassung für schlechte Tage fest, und behalte den Auslöser bei.",
            kind: "recommendation",
            refs: ["singh-2024", "gardner-2012"],
          },
        ],
      },
      {
        text: "Fällt die Handlung einmal aus, ist wenig verloren. In einer Studie mit 96 Freiwilligen schadete eine verpasste Gelegenheit dem Aufbau der Gewohnheit nicht wesentlich. Schwieriger ist oft der Satz danach: „Jetzt ist es eh egal.“ Hol nichts nach, und verdopple nichts. Beim nächsten Auslöser geht es weiter, notfalls mit der kleinen Fassung.",
        claims: [
          {
            statement: "Eine verpasste Gelegenheit warf den Aufbau einer Gewohnheit nicht wesentlich zurück.",
            kind: "association",
            refs: ["lally-2010", "gardner-2012"],
          },
          {
            statement: "Mach nach einem Aussetzer beim nächsten Auslöser weiter, ohne nachzuholen.",
            kind: "recommendation",
            refs: ["gardner-2012"],
          },
        ],
      },
      {
        text: "Rutschst du länger zurück in Abende, die nur müde machen, dann such keine Schuld, sondern den Grund. Fehlte der Auslöser, weil der Tag anders lief? War die Handlung zu groß? Oder war die Last zu hoch? Ändere genau eine Sache. Sind fast alle Tage schlechte Tage, und das seit zwei Wochen oder länger, liegt es nicht an der Gewohnheit. Dann hol dir Hilfe.",
        claims: [
          {
            statement: "Zwei Wochen oder länger gedrückt, freudlos oder ohne Antrieb: Das ist ein Grund für einen Termin in der Praxis.",
            kind: "recommendation",
            refs: ["iqwig-depression"],
          },
        ],
      },
    ],
    takeaway:
      "Häng eine kleine Erholung an einen festen Auslöser, und leg eine Fassung für schlechte Tage fest. Nach einem Aussetzer geht es beim nächsten Auslöser weiter, ohne Nachholen.",
    figureId: "habit-curve",
    quiz: {
      question: "Drei Tage lang fiel Sams Abendrunde aus. Was bringt die Gewohnheit am ehesten zurück?",
      answer: "Heute nach dem Essen wieder losgehen, notfalls nur bis zur Ecke.",
      wrong: [
        "Heute eine ganze Stunde gehen, damit die drei Tage aufgeholt sind.",
        "Bis zum Monatsersten warten und dann mit neuem Schwung starten.",
      ],
      explanation:
        "Der Auslöser ist das Abendessen, und das kommt heute wieder. Nachholen macht die Hürde nur höher, und drei verpasste Abende sind kein Grund aufzuhören.",
    },
    workshop: {
      kind: "classify",
      title: "Normal, klein oder ganz oder gar nicht?",
      instruction: "Achte auf den Auslöser und auf die Größe der Handlung.",
      categories: ["Normale Fassung", "Fassung für schlechte Tage", "Ganz oder gar nicht"],
      entries: [
        {
          text: "Nach dem Abendessen geht Sam 20 Minuten um den Block, wie an den meisten Tagen.",
          target: 0,
          feedback: "Auslöser und gewohnte Länge, alles wie geplant.",
        },
        {
          text: "Das Kind schläft, und Kim trinkt wie jeden Abend eine Viertelstunde in Ruhe Tee.",
          target: 0,
          feedback: "Der Auslöser ist das schlafende Kind.",
        },
        {
          text: "Sam hat Kopfweh und stellt sich nach dem Abendessen zwei Minuten vor die Tür.",
          target: 1,
          feedback: "Gleicher Auslöser, kleinere Handlung.",
        },
        {
          text: "Das Kind ist krank. Als es schläft, trinkt Kim ein paar Schlucke Tee am Fenster.",
          target: 1,
          feedback: "Kurz, aber der Moment bleibt erhalten.",
        },
        {
          text: "„Eine halbe Stunde schaffe ich heute nicht, also lasse ich es ganz.“",
          target: 2,
          feedback: "Genau dafür gibt es die kleine Fassung.",
        },
        {
          text: "„Gestern vergessen, also muss ich heute doppelt so lange.“",
          target: 2,
          feedback: "Nachholen macht die Hürde nur höher.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Toni arbeitet im Schichtdienst und nimmt sich vor: „Ab jetzt jeden Abend um acht eine Stunde Yoga.“ Bau daraus eine Gewohnheit, die zu Tonis Leben passt: Auslöser, normale Fassung und kleine Fassung.",
        hints: [
          "Ist Toni um acht Uhr abends jeden Tag zu Hause?",
          "Was passiert nach jedem Dienst, egal wann er endet?",
          "Was ginge auch nach einem sehr schweren Dienst?",
        ],
        model:
          "Eine feste Uhrzeit passt nicht, weil die Dienste wechseln. Als Auslöser nimmt Toni das Heimkommen: Schuhe aus, Matte ausrollen. Die normale Fassung sind zehn Minuten Dehnen. Nach einem schweren Dienst reicht die kleine Fassung, eine Minute auf der Matte liegen und tief atmen. Eine Stunde Yoga darf es an freien Tagen geben, wenn Toni Lust hat.",
        criteria: [
          "Der Auslöser passt zum Schichtdienst.",
          "Die normale Fassung ist deutlich kleiner als eine Stunde.",
          "Die kleine Fassung geht auch an einem sehr schweren Tag.",
        ],
      },
      2: {
        prompt:
          "Sechs Wochen lang hat Kim jeden Abend zehn Minuten gelesen. Dann war das Kind zwei Wochen krank, und abends liefen nur noch Videos. Kim sagt: „Ich bin eben nicht der Typ dafür.“ Was sagst du dazu, und wie geht es weiter?",
        hints: [
          "Was sagt die Forschung über einen Aussetzer, und was sagt sie nicht?",
          "Was hat sich in den zwei Wochen geändert: Auslöser, Größe oder Last?",
          "Wie sähe der allernächste Abend aus?",
        ],
        model:
          "Mit dem Typ hat das nichts zu tun, das Kind war krank und die Last hoch. Eine einzelne verpasste Gelegenheit schadet kaum. Zwei Wochen sind länger als das, was die Studie untersucht hat, deshalb fängt Kim klein neu an. Heute Abend, sobald das Kind schläft, liest Kim eine Seite, und das Tablet liegt in der Küche. Für die nächste Krankheitswoche gilt von vornherein: eine Seite genügt.",
        criteria: [
          "Du widersprichst dem Satz über den „Typ“.",
          "Du sagst ehrlich, dass zwei Wochen mehr sind als ein Aussetzer.",
          "Der Wiedereinstieg ist klein und beginnt am alten Auslöser.",
        ],
      },
    },
  },
  {
    id: "wochenrhythmus-neustart",
    lb: 6,
    title: "Eine Woche mit Erholung und Neustart",
    subtitle: "Erst die Erholung eintragen, dann den Rest",
    intro:
      "Kims Woche ist voll, bevor sie anfängt. Erholung soll sein, was übrig bleibt, und übrig bleibt nichts. Zuletzt liefen drei Wochen lang jeden Abend Videos bis Mitternacht. Kim will da raus, aber wie?",
    paragraphs: [
      {
        text: "Dreh die Reihenfolge um. Trag zuerst zwei Zeiten für Erholung in die Woche ein, dann einen Puffer und erst danach Arbeit und Pflichten. Was zuletzt kommt, bekommt nur, was übrig ist. Zwei Zeiten, die wirklich stattfinden, sind mehr wert als sieben gute Vorsätze. Sie dürfen klein sein, und wechselt dein Dienstplan, dürfen sie wandern. Dann verschiebst du sie, statt sie zu streichen.",
        claims: [
          {
            statement: "Trag Termine für Erholung bewusst in den Kalender ein, und plan Pufferzeiten.",
            kind: "recommendation",
            refs: ["gvat-erholung", "tk-zeitmanagement"],
          },
          {
            statement: "Wer seine Zeit gut einteilt, berichtet im Schnitt etwas mehr Wohlbefinden.",
            kind: "association",
            refs: ["aeon-2021"],
          },
        ],
      },
      {
        text: "Das Wochenende wirkt in die Woche hinein. 229 Berufstätige wurden vor, an und nach einem Wochenende befragt. Wer sich gut erholt hatte, berichtete im Schnitt auch in der folgenden Arbeitswoche eine bessere Stimmung. Im Schichtdienst ist dein Wochenende vielleicht ein Dienstag. Dann gehört die Erholung auf den Dienstag.",
        claims: [
          {
            statement: "Gute Erholung am Wochenende ging mit besserer Stimmung in der Woche danach einher.",
            kind: "association",
            refs: ["fritz-2010"],
          },
        ],
      },
      {
        text: "Voll heißt nicht erholsam. Menschen mit sehr wenig freier Zeit fühlen sich im Schnitt schlechter. Lass deshalb zwischen den Terminen Luft. Der Puffer fängt auf, was dazwischenkommt. Kommt nichts, gehört er dir.",
        claims: [
          {
            statement: "Sehr wenig freie Zeit ging mit geringerem Wohlbefinden einher.",
            kind: "association",
            refs: ["sharif-2021"],
          },
        ],
      },
      {
        text: "Auch Urlaub hilft, und zwar länger, als man früher dachte. In 32 Studien stieg das Wohlbefinden deutlich und sank danach langsamer als angenommen. Welche Erholung im Urlaub am meisten bringt, untersuchten die Forschenden an acht Studien. Dort hingen Abschalten und Bewegung am engsten mit dem Wohlbefinden zusammen. 24 Werktage Urlaub im Jahr sind das gesetzliche Minimum, das sind vier Wochen. Die kleine Erholung im Alltag brauchst du trotzdem.",
        claims: [
          {
            statement: "Rund um den Urlaub stieg das Wohlbefinden deutlich und sank langsamer als gedacht.",
            kind: "association",
            refs: ["grant-2025"],
          },
          {
            statement: "Beschäftigten stehen mindestens 24 Werktage Urlaub im Jahr zu (§ 3 BUrlG).",
            kind: "law",
            refs: ["burlg-3"],
          },
        ],
      },
      {
        text: "Nach Wochen voller Scheinerholung brauchst du keinen großen Plan. Es genügt ein Neustart mit drei Angaben: ein Tag, eine Handlung, ein Hindernis weniger. „Am Mittwoch, wenn das Kind schläft, rufe ich Toni an, und das Tablet liegt in der Küche.“ Viele fangen so etwas gern am Montag oder am Monatsersten an, und nach solchen Daten nehmen Menschen ihre Ziele tatsächlich häufiger in Angriff. Warten musst du darauf nicht.",
        claims: [
          {
            statement: "Plan den Neustart mit einem Tag, einer Handlung und einem Hindernis weniger.",
            kind: "recommendation",
            refs: ["gollwitzer-2006"],
          },
          {
            statement: "Nach Wochen- und Monatsbeginn gingen Studierende häufiger ins Fitnessstudio.",
            kind: "association",
            refs: ["dai-2014"],
          },
        ],
      },
    ],
    takeaway:
      "Trag zuerst die Erholung ein, dann einen Puffer, dann die Pflichten. Nach einer schlechten Phase genügt ein Neustart mit einem Tag, einer Handlung und einem Hindernis weniger.",
    figureId: "week-grid",
    quiz: {
      question: "Nach drei Wochen mit Videos bis Mitternacht will Kim neu anfangen. Welcher Plan trägt am ehesten?",
      answer: "Mittwoch, wenn das Kind schläft, Toni anrufen, Tablet in der Küche.",
      wrong: [
        "Ab Montag jeden Abend Sport, danach lesen und um zehn Uhr ins Bett.",
        "Ab sofort abends vernünftiger sein und deutlich weniger Videos schauen.",
      ],
      explanation:
        "Der erste Plan nennt einen Tag und eine Handlung und räumt ein Hindernis weg. „Vernünftiger sein“ ist kein Handgriff, und vier neue Vorsätze auf einmal überfordern schnell.",
    },
    workshop: {
      kind: "timeline",
      title: "Kims Neustart-Woche",
      instruction: "Bring die Schritte in die Reihenfolge aus der Lektion: zuerst die Woche füllen, dann den Neustart vorbereiten und beginnen.",
      entries: [
        {
          text: "Zwei Zeiten für Erholung eintragen: Mittwochabend und Samstagvormittag.",
          target: 0,
          feedback: "Die Erholung steht zuerst, sonst bleibt nichts übrig.",
        },
        {
          text: "Am Donnerstag eine Stunde als Puffer frei halten.",
          target: 1,
          feedback: "Auch der Puffer steht vor den Pflichten, sonst ist er schnell weg.",
        },
        {
          text: "Arbeit, Schule und Fahrten in die Lücken schreiben.",
          target: 2,
          feedback: "Die Pflichten kommen in die Felder, die noch frei sind.",
        },
        {
          text: "Am Dienstagabend das Tablet in die Küche legen.",
          target: 3,
          feedback: "Das Hindernis verschwindet, bevor der Neustart kommt.",
        },
        {
          text: "Am Mittwoch, sobald das Kind schläft, Toni anrufen.",
          target: 4,
          feedback: "Ein Tag und eine Handlung: Das ist der Neustart.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Toni hat nächste Woche Montag, Dienstag, Donnerstag und Freitag Spätdienst. Mittwoch und Sonntag sind frei, am Samstag will ein Freund umziehen. Plan Tonis Woche in der Reihenfolge aus der Lektion.",
        hints: [
          "Welche zwei Zeiten sind für Erholung geeignet?",
          "Wo bleibt Platz, falls ein Dienst länger dauert?",
          "Welche Pflichten kommen danach?",
        ],
        model:
          "Zuerst trägt Toni die Erholung ein: Mittwochvormittag ausschlafen und Rad fahren, Sonntagnachmittag Kletterhalle. Der Mittwochabend bleibt als Puffer frei. Danach kommen die vier Spätdienste und zwei Stunden Umzugshilfe am Samstagvormittag, nicht der ganze Tag. Dauert ein Dienst länger oder braucht der Haushalt Zeit, ist im Puffer Platz. Kommt nichts dazwischen, gehört der Abend Toni.",
        criteria: [
          "Zwei Zeiten für Erholung stehen zuerst.",
          "Ein Puffer ist frei gehalten.",
          "Die Pflichten kommen erst danach.",
        ],
      },
      2: {
        prompt:
          "Zwei Wochen nach dem Urlaub sagt Alex: „Alles wie vorher. Urlaub bringt doch nichts.“ Was stimmt daran nicht, und was könnte Alex jetzt ändern?",
        hints: [
          "Was zeigen 32 Studien über das Wohlbefinden rund um den Urlaub?",
          "Was ist mit den Wochen danach passiert?",
          "Was, wenn die Last auf Dauer zu hoch ist?",
        ],
        model:
          "Ganz stimmt das nicht. In 32 Studien stieg das Wohlbefinden rund um den Urlaub deutlich und sank langsamer, als man früher dachte. Für immer hält es aber nicht. Alex kann ab dieser Woche zwei feste Zeiten für Erholung eintragen, zum Beispiel Dienstagabend Gitarre und Samstag eine Radtour, und nach dem nächsten Urlaub den ersten Arbeitstag frei von Terminen halten. Ist die Last seit Monaten zu hoch, reicht das nicht. Dann muss eine Aufgabe weg.",
        criteria: [
          "Du sagst, dass Urlaub wirkt, aber nicht für immer.",
          "Alex bekommt feste Erholung im Alltag.",
          "Du nennst die Grenze, wenn die Last dauerhaft zu hoch ist.",
        ],
      },
    },
  },
  {
    id: "belastung-senken-rechte",
    lb: 6,
    title: "Wenn die Last das Problem ist",
    subtitle: "Was du ändern kannst und was der Arbeitgeber ändern muss",
    intro:
      "Toni hat alles probiert: Spaziergänge, Wenn-Dann-Pläne, freie Abende. Auf der Station fehlen aber seit Monaten zwei Leute, und die Pause fällt fast jeden Tag aus. „Was mache ich falsch?“, fragt Toni. Vermutlich nichts.",
    paragraphs: [
      {
        text: "Ist die Last auf Dauer zu hoch, reicht mehr Erholung nicht. Dann muss etwas weg: Eine Aufgabe fällt aus, wird verschoben, oder jemand anderes übernimmt sie. Bei Ärztinnen und Ärzten wirkten Maßnahmen, die am Betrieb ansetzten, stärker gegen Burnout als solche, die nur bei der einzelnen Person ansetzten. Auch die Weltgesundheitsorganisation rät Arbeitgebern, die Arbeitsbedingungen selbst zu verbessern.",
        claims: [
          {
            statement: "Gegen Burnout bei Ärztinnen und Ärzten wirkten Änderungen im Betrieb stärker als Hilfen für Einzelne.",
            kind: "experiment",
            refs: ["panagioti-2017"],
          },
          {
            statement: "Arbeitgeber sollen Belastungen an den Arbeitsbedingungen selbst senken.",
            kind: "recommendation",
            refs: ["who-arbeit"],
          },
        ],
      },
      {
        text: "Sortier zuerst, wer etwas ändern kann. Zu Hause und bei freiwilligen Zusagen bist du es oft selbst: absagen, abgeben, verschieben, um Hilfe bitten. Für Arbeitsmenge, Personal, Dienstplan und Pausen ist der Arbeitgeber zuständig. Er muss Gefahren an der Quelle bekämpfen. Schutzmaßnahmen, die nur bei der einzelnen Person ansetzen, kommen erst danach. Außerdem muss er in einer Gefährdungsbeurteilung prüfen, was an der Arbeit krank machen kann, auch seelisch.",
        claims: [
          {
            statement: "Der Arbeitgeber setzt zuerst an der Quelle an und beurteilt auch psychische Belastungen (§§ 4, 5 ArbSchG).",
            kind: "law",
            refs: ["arbschg-4", "arbschg-5"],
          },
        ],
      },
      {
        text: "Du hast dabei Rechte. Du darfst dem Arbeitgeber Vorschläge zum Gesundheitsschutz machen. Reichen seine Maßnahmen nicht aus und hast du dafür konkrete Anhaltspunkte, beschwerst du dich nach dem Arbeitsschutzgesetz zuerst bei ihm. Hilft er nicht ab, kannst du dich an die Arbeitsschutzbehörde wenden. Nachteile dürfen dir daraus nicht entstehen. Eine unmittelbare erhebliche Gefahr meldest du dagegen sofort, das ist sogar Pflicht.",
        claims: [
          {
            statement: "Erst Beschwerde beim Arbeitgeber, dann der Weg zur Behörde, ohne Nachteile (§ 17 ArbSchG).",
            kind: "law",
            refs: ["arbschg-17"],
          },
          {
            statement: "Unmittelbare erhebliche Gefahren müssen Beschäftigte unverzüglich melden (§ 16 ArbSchG).",
            kind: "law",
            refs: ["arbschg-16"],
          },
        ],
      },
      {
        text: "Auch für deine Gesundheit gibt es Wege im Betrieb. Auf deinen Wunsch muss der Arbeitgeber in der Regel arbeitsmedizinische Vorsorge ermöglichen. Warst du innerhalb eines Jahres länger als sechs Wochen arbeitsunfähig, am Stück oder zusammengezählt, muss er mit dir klären, was hilft, aber nur, wenn du zustimmst. Das heißt betriebliches Eingliederungsmanagement. Kurse gegen Stress können Krankenkassen fördern. Eine Entlastung ersetzen sie nicht.",
        claims: [
          {
            statement: "Arbeitsmedizinische Vorsorge gibt es auf Wunsch, außer es ist kein Gesundheitsschaden zu erwarten (§ 5a ArbMedVV).",
            kind: "law",
            refs: ["arbmedvv-5a"],
          },
          {
            statement: "Eingliederungsmanagement nach mehr als sechs Wochen Arbeitsunfähigkeit geht nur mit deiner Zustimmung (§ 167 SGB IX).",
            kind: "law",
            refs: ["sgb9-167"],
          },
          {
            statement: "Krankenkassen können zertifizierte Kurse zur Vorbeugung fördern (§ 20 SGB V).",
            kind: "law",
            refs: ["sgb5-20"],
          },
        ],
      },
      {
        text: "Ein Gespräch gelingt leichter mit einem Zettel. Vier Zeilen genügen: ein Beispiel, die Folge, ein Vorschlag, ein Termin zum Nachfragen. „In den letzten vier Wochen fiel die Pause an elf Tagen aus. Zweimal habe ich danach etwas falsch eingetragen. Ich schlage eine feste Ablösung um 18 Uhr vor. Können wir in drei Wochen schauen, ob es klappt?“ Der Betriebs- oder Personalrat kann dich vorher beraten und begleiten.",
        claims: [
          {
            statement: "Beschreib die Überlastung konkret, nenn die Folgen, und schlag Abhilfe vor.",
            kind: "recommendation",
            refs: ["bpr-ueberlastung"],
          },
        ],
      },
    ],
    takeaway:
      "Ist die Last auf Dauer zu hoch, muss etwas weg. Klär, was du selbst ändern kannst und was Aufgabe des Arbeitgebers ist. Geh mit Beispiel, Folge, Vorschlag und Termin ins Gespräch.",
    safetyNotes: [
      {
        title: "Für wen gilt das Arbeitsschutzgesetz?",
        body: "Es gilt für Arbeitnehmerinnen und Arbeitnehmer, Auszubildende und auch für Beamtinnen und Beamte. Für deren Vorschläge gilt das Beamtenrecht. Ausgenommen sind zum Beispiel Hausangestellte in privaten Haushalten. Das hier sind Hinweise, keine Rechtsberatung. Auskunft geben Betriebs- oder Personalrat, Gewerkschaft und Arbeitsschutzbehörde.",
        refs: ["arbschg-1", "arbschg-2", "arbschg-17"],
      },
      {
        title: "Warte mit deiner Gesundheit nicht auf den Betrieb",
        body: "Halten Erschöpfung, gedrückte Stimmung oder schlechter Schlaf an, mach gleich einen Termin in der Hausarztpraxis. Dahinter kann eine Krankheit stecken, die sich behandeln lässt.",
        refs: ["iqwig-burnout", "iqwig-depression", "degam-muedigkeit"],
      },
    ],
    figureId: "load-stairs",
    lab: "load-balance",
    quiz: {
      question: "Auf Tonis Station fehlen seit Monaten zwei Leute, und Pausen fallen aus. Wer ist zuerst am Zug?",
      answer: "Der Arbeitgeber, denn er muss Gefahren zuerst an der Quelle angehen.",
      wrong: [
        "Toni selbst, denn mit einem Entspannungskurs wird die Last tragbar.",
        "Das Team, denn fehlende Leute gleichen Kolleginnen untereinander aus.",
      ],
      explanation:
        "Personal und Pausen liegen in der Hand des Arbeitgebers. Ein Kurs kann Toni guttun, ändert an der Last aber nichts, und das Team hat selbst zu wenig Leute.",
    },
    workshop: {
      kind: "classify",
      title: "Wer kann hier etwas ändern?",
      instruction: "Ordne jeden Fall der Stelle zu, die zuerst gefragt ist.",
      categories: ["Das kann ich selbst ändern", "Aufgabe des Arbeitgebers", "Ärztliche Hilfe"],
      entries: [
        {
          text: "Für das Schulfest hat Kim zwei Kuchen und den Aufbau zugesagt.",
          target: 0,
          feedback: "Eine freiwillige Zusage lässt sich kleiner machen oder abgeben.",
        },
        {
          text: "Toni hilft fast jeden freien Samstag bei einem Umzug.",
          target: 0,
          feedback: "Hier darf Toni auch einmal absagen.",
        },
        {
          text: "Seit Monaten sind auf der Station zu wenige Leute eingeplant.",
          target: 1,
          feedback: "Personal und Dienstplan sind Sache des Arbeitgebers.",
        },
        {
          text: "Zeitdruck kommt in der Gefährdungsbeurteilung der Station gar nicht vor.",
          target: 1,
          feedback: "Auch psychische Belastungen gehören hinein.",
        },
        {
          text: "Sam ist seit fünf Wochen erschöpft, auch nach freien Tagen.",
          target: 2,
          feedback: "Ungeklärte Müdigkeit über Wochen gehört in die Praxis.",
        },
        {
          text: "Seit drei Wochen schläft Alex schlecht und hat an nichts mehr Freude.",
          target: 2,
          feedback: "Länger als zwei Wochen: Das ist ein Grund für einen Termin.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim hat das Kind, eine Teilzeitstelle mit ständigen Überstunden, die Fahrten zum Training und einen vollen Keller. Dazu will Kim jetzt jeden Morgen meditieren, „damit ich das alles schaffe“. Warum reicht das vermutlich nicht, und was könnte weg?",
        hints: [
          "Wird durch das Meditieren eine Aufgabe kleiner?",
          "Was davon kann Kim selbst ändern?",
          "Was ist Sache der Chefin?",
        ],
        model:
          "Meditieren kann guttun, aber die Aufgaben bleiben alle da, und morgens kommt sogar noch eine dazu. Kim kann den Keller auf die Ferien verschieben und für die Fahrten eine andere Familie fragen. Die Überstunden sind Sache der Chefin. Mit ihr klärt Kim, was in den vereinbarten Stunden zu schaffen ist und was liegen bleibt.",
        criteria: [
          "Du erklärst, warum Meditieren allein nicht reicht.",
          "Mindestens eine Aufgabe fällt weg, wird verschoben oder abgegeben.",
          "Du trennst Kims Möglichkeiten von den Aufgaben der Chefin.",
        ],
      },
      2: {
        prompt:
          "Bereite für Toni das Gespräch mit der Stationsleitung vor: Seit vier Wochen fallen Pausen aus, und zwei Stellen sind unbesetzt. Schreib vier Zeilen. Und was kann Toni tun, wenn sich danach nichts ändert?",
        hints: [
          "Welches Beispiel lässt sich zählen?",
          "Was folgt daraus für Toni oder für die Arbeit?",
          "Wer im Betrieb hilft, und wer außerhalb?",
        ],
        model:
          "Beispiel: „In vier Wochen fiel die Pause an elf Tagen aus.“ Folge: „Am Ende des Dienstes unterlaufen mir Fehler, und ich schlafe schlecht.“ Vorschlag: „Eine feste Ablösung um 18 Uhr, bis die Stellen besetzt sind.“ Termin: „Können wir in drei Wochen darüber sprechen?“ Ändert sich nichts, beschwert sich Toni schriftlich und holt den Betriebsrat dazu. Hilft auch das nicht, kann Toni sich an die Arbeitsschutzbehörde wenden. Nachteile dürfen dadurch nicht entstehen.",
        criteria: [
          "Beispiel, Folge, Vorschlag und Termin sind da.",
          "Der nächste Schritt geht zuerst an den Arbeitgeber.",
          "Du nennst danach die Arbeitsschutzbehörde.",
        ],
      },
    },
  },
];
