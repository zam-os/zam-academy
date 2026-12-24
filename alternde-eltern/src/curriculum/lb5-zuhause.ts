import { R } from "../data/rechtsstand";
import type { Lesson } from "../model/types";
import { safety } from "./safety";

/** Lernbereich 5 · Zu Hause sicher und selbstbestimmt (concept, section 5.3). Amounts, periods and thresholds come from `R` only. */
export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "sturz-und-wohnung",
    lb: 5,
    title: "Stürzen vorbeugen",
    subtitle: "Erst das Risiko, dann die Wohnung, und Hilde entscheidet mit",
    intro:
      "Hilde, 91, ist im Frühjahr im Flur gestolpert und mit blauen Flecken davongekommen. Am Samstag steht Renate mit einem Karton voller Haltegriffe vor der Tür und will als Erstes den alten Läufer wegwerfen. „Der bleibt“, sagt Hilde. „Den hat deine Mutter ausgesucht.“",
    paragraphs: [
      {
        text: "Frag zuerst nach dem Risiko und dann nach dem Teppich. Von 100 Menschen über 65, die zu Hause leben, stürzen etwa 30 mindestens einmal im Jahr. Die meisten Stürze gehen glimpflich aus. Bei 5 bis 10 von 100 Stürzen zu Hause kommt es zu einer Verletzung wie einem Knochenbruch oder einer Kopfverletzung. Wer schon einmal gestürzt ist, stürzt eher wieder. Auch schwache Beine, Schwindel, schlechtes Sehen, Alkohol und manche Medikamente erhöhen das Risiko. Bei Hilde kommt einiges zusammen: der Sturz im Frühjahr, ein unsicherer Gang und Hilfe am Morgen.",
        claims: [
          {
            statement:
              "Etwa 30 von 100 Menschen über 65, die zu Hause leben, stürzen mindestens einmal im Jahr. 5 bis 10 von 100 Stürzen zu Hause führen zu Verletzungen wie Knochenbrüchen oder Kopfverletzungen. Ein früherer Sturz, schwache Beine, Schwindel, schlechtes Sehen, Alkohol und manche Medikamente gehen mit mehr Stürzen einher.",
            kind: "association",
            refs: ["gb-sturz"],
          },
        ],
      },
      {
        text: "Bei erhöhtem Risiko lohnt sich der Rundgang durch die Wohnung. In Versuchen wurden Wohnungen auf Gefahren abgesucht und angepasst. Bei Menschen, die im letzten Jahr gestürzt waren, vor Kurzem im Krankenhaus lagen oder im Alltag Hilfe brauchten, gab es danach deutlich weniger Stürze: rechnerisch etwa 115 statt 185 je 100 Personen und Jahr. Bei Menschen, die nicht nach ihrem Risiko ausgewählt waren, zeigte sich kein Unterschied. Geprüft wurde immer das ganze Paket. Wie viel ein einzelner Teppich ausmacht, weiß niemand. Ob dadurch auch weniger Knochen brechen, ist nicht gesichert.",
        claims: [
          {
            statement:
              "Bei Menschen mit erhöhtem Sturzrisiko senkte das Beseitigen von Gefahren in der Wohnung die Zahl der Stürze um 38 %, von rechnerisch 1 847 auf 1 145 je 1 000 Personen und Jahr. Ohne Auswahl nach Risiko fand sich kein Rückgang. Für Brüche ist kein klarer Unterschied belegt.",
            kind: "experiment",
            refs: ["clemson-2023"],
          },
        ],
      },
      {
        text: "Bewegung lohnt sich für alle, mit und ohne erhöhtes Risiko. Übungen für Kraft und Gleichgewicht verringerten in 59 Versuchen die Zahl der Stürze um etwa ein Viertel. Ist das Risiko erhöht, gehört auch die Praxis dazu: Nach einem Sturz lassen sich dort Medikamente, Blutdruck, Augen und Gang prüfen. Internationale Leitlinien raten, die Maßnahmen danach gemeinsam mit der Person auszuwählen und nicht für sie.",
        claims: [
          {
            statement:
              "Training verringerte die Zahl der Stürze bei zu Hause lebenden Menschen ab 60 um 23 %. Der Effekt unterschied sich nicht erkennbar danach, ob sie ein erhöhtes Risiko hatten.",
            kind: "experiment",
            refs: ["sherrington-2019"],
          },
          {
            statement:
              "Leitlinien empfehlen, alle älteren Menschen zu Stürzen und Bewegung zu beraten, bei hohem Risiko die Ursachen umfassend abzuklären und die Maßnahmen gemeinsam mit der Person zu planen.",
            kind: "recommendation",
            refs: ["montero-2022"],
          },
        ],
      },
      {
        text: "Geht dann die Wege ab, die Hilde wirklich jeden Tag geht: nachts vom Bett zur Toilette, morgens in die Küche, am Nachmittag zum Sessel. Achtet auf lose Teppiche, Kabel, Schwellen, nasse Böden und auf das, was Hilde an den Füßen trägt. Eine Ergotherapeutin oder ein Ergotherapeut kann mitgehen. Hilde sagt bei jeder Stelle Ja oder Nein, denn es ist Hildes Wohnung. Sagt Hilde Nein, ist das Gespräch nicht zu Ende: Vielleicht darf der Läufer an die Wand.",
        claims: [
          {
            statement:
              "In der Wohnung sind Teppiche, Kabel, Schwellen, nasse Böden und ungeeignete Schuhe typische Stolperfallen. Angehörige oder Fachleute für Ergotherapie können beim Prüfen und Beseitigen helfen.",
            kind: "recommendation",
            refs: ["gb-sturz"],
          },
          {
            statement: "Menschen mit Hilfe- und Pflegebedarf haben das Recht, über ihren Alltag und ihre Wohnung selbst zu bestimmen.",
            kind: "recommendation",
            refs: ["pflege-charta"],
          },
        ],
      },
      {
        text: `Hat Hilde einen Pflegegrad, kann die Pflegekasse einen Umbau bezuschussen, zum Beispiel eine bodengleiche Dusche: mit bis zu ${R.wohnumfeld} je Maßnahme. Klärt das, bevor jemand den ersten Bohrer ansetzt. Ein Hausnotruf verhindert keinen Sturz, aber er holt Hilfe. Den Knopf trägt Hilde am Handgelenk oder um den Hals. Am Haken im Flur nützt er nichts. Mit Pflegegrad übernimmt die Pflegekasse bis zu ${R.hausnotruf} im Monat, wenn jemand die meiste Zeit allein ist, jederzeit ein Notfall möglich ist und der Weg zum Telefon dann nicht zu schaffen wäre. Für Menschen mit Demenz passt der Knopf oft nicht, weil sie ihn im Notfall nicht gezielt drücken.`,
        claims: [
          {
            statement: `Die Pflegekasse kann Umbauten mit bis zu ${R.wohnumfeld} je Maßnahme bezuschussen, wenn sie die Pflege zu Hause ermöglichen, erheblich erleichtern oder wieder mehr Selbstständigkeit bringen.`,
            kind: "law",
            refs: ["sgb11-40"],
          },
          {
            statement: `Mit Pflegegrad übernimmt die Pflegekasse unter Voraussetzungen bis zu ${R.hausnotruf} im Monat für den Hausnotruf. Für Menschen mit Demenz ist er weniger geeignet.`,
            kind: "recommendation",
            refs: ["vz-hausnotruf"],
          },
        ],
      },
      {
        text: `Nach einem Sturz ziehst du niemanden sofort hoch. Frag zuerst, was wehtut, und sieh hin. Schmerzen in Hüfte, Leiste oder Oberschenkel, ein verkürztes oder nach außen gedrehtes Bein, oder die Person kann nicht auftreten: Das kann ein Bruch sein. Ruf die ${R.notruf}, lass die Person liegen und deck sie zu. Selten ist die Hüfte gebrochen, obwohl jemand noch gehen kann. Schmerzen, die bleiben, gehören deshalb am selben Tag in ärztliche Hände.`,
        claims: [
          {
            statement:
              "Zeichen eines Bruchs an der Hüfte sind Schmerzen in Hüfte, Leiste, Gesäß oder Oberschenkel, ein verkürztes und nach außen gedrehtes Bein und die Unfähigkeit, aufzutreten oder allein aufzustehen. Selten sind die Schmerzen gering und Gehen ist noch möglich.",
            kind: "recommendation",
            refs: ["gb-huefte"],
          },
        ],
      },
    ],
    takeaway:
      "Erst das Risiko, dann die Wohnung. Nach einem Sturz, nach einem Klinikaufenthalt oder bei Hilfebedarf lohnt sich ein Rundgang, Bewegung lohnt sich für alle. Über jede Änderung entscheidet, wer dort wohnt.",
    safetyNotes: safety("headFall", "sudden"),
    safetyFirst: true,
    figureId: "daily-paths",
    lab: "home-check",
    quiz: {
      question: "Hilde ist im Frühjahr gestolpert und geht seither unsicher. Womit fängt Renate an?",
      answer: "Mit Hilde die täglichen Wege abgehen und den Sturz in der Praxis ansprechen.",
      wrong: [
        "Alle Teppiche entfernen, solange Hilde beim Friseur ist, dann gibt es keinen Streit.",
        "Erst einmal abwarten, denn ein Sturz ohne Verletzung sagt nichts über das Risiko.",
      ],
      explanation:
        "Ein früherer Sturz ist eines der wichtigsten Zeichen für ein erhöhtes Risiko, auch ohne Verletzung. In der Praxis lassen sich Ursachen wie Medikamente oder Schwindel klären, und beim Rundgang entscheidet Hilde mit. Heimlich umräumen kostet Vertrauen.",
    },
    workshop: {
      kind: "classify",
      title: "Wer hilft bei welcher Ursache?",
      instruction: "Ordne jede Beobachtung bei Hilde dem ersten Schritt zu.",
      categories: ["In der Praxis ansprechen", "In der Wohnung lösen", `Sofort ${R.notruf}`],
      entries: [
        {
          text: "Seit das neue Blutdruckmittel dazugekommen ist, wird Hilde beim Aufstehen schwindlig.",
          target: 0,
          feedback: "Manche Medikamente erhöhen das Sturzrisiko. Ob etwas geändert wird, entscheidet die Praxis, nicht die Familie.",
        },
        {
          text: "Nachts ist es auf dem Weg vom Bett zur Toilette stockdunkel, und Hilde geht auf Socken.",
          target: 1,
          feedback: "Ein Nachtlicht und feste Hausschuhe neben dem Bett sind schnell besorgt, wenn Hilde einverstanden ist.",
        },
        {
          text: "Hilde liegt nach einem Sturz am Boden, ein Bein ist verkürzt und nach außen gedreht.",
          target: 2,
          feedback: "Das kann ein Bruch an der Hüfte sein. Hilde bleibt liegen, bis der Rettungsdienst da ist.",
        },
        {
          text: "Hilde kommt nur noch mit viel Schwung aus dem Sessel, die Beine sind schwach geworden.",
          target: 0,
          feedback: "Kraft lässt sich auch mit 91 noch üben. Die Praxis kann nach der Ursache sehen und Krankengymnastik verordnen.",
        },
        {
          text: "Vor der Badewanne liegt eine Matte, die auf den nassen Fliesen wegrutscht.",
          target: 1,
          feedback: "Nasse Böden sind eine typische Gefahr. Eine Matte, die haftet, ist ein kleiner Schritt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Geh in Gedanken den Weg deiner Eltern oder von Hilde nachts vom Bett zur Toilette. Schreib drei Stellen auf, an denen man stolpern oder ausrutschen kann, und zu jeder eine Frage, die du stellen würdest.",
        hints: [
          "Was liegt zwischen Bett und Tür, und wie hell ist es?",
          "Was haben sie nachts an den Füßen?",
          "Woran halten sie sich im Bad fest?",
        ],
        model:
          "Erstens: Neben dem Bett steht kein Licht. „Wie findest du nachts den Schalter?“ Zweitens: Im Flur läuft das Kabel der Lampe quer über den Weg. „Stört es dich, wenn wir es an der Wand festmachen?“ Drittens: Im Bad hält sich Hilde am Handtuchhalter fest. „Fühlst du dich dort sicher, oder wäre etwas Festes besser?“ Ich frage und ordne nichts an, denn Hilde wohnt dort.",
        criteria: [
          "Die Stellen liegen auf einem Weg, der wirklich gegangen wird.",
          "Jede Stelle hat eine echte Frage statt einer Anweisung.",
          "Es geht nicht nur um Teppiche, sondern auch um Licht, Schuhe oder Halt.",
        ],
      },
      2: {
        prompt:
          "Hilde will den Läufer im Flur behalten und keinen Haltegriff im Bad: „Das sieht ja aus wie im Krankenhaus.“ Schreib, was Renate antwortet, und nenn für beides eine andere Lösung, der Hilde zustimmen könnte.",
        hints: [
          "Was ist Hilde am Läufer und am Aussehen des Bads wichtig?",
          "Welche Lösung nimmt die Gefahr weg und lässt Hilde das Wichtige?",
          "Wie fragst du so, dass ein Nein möglich bleibt?",
        ],
        model:
          "„Der Läufer ist eine Erinnerung an Mama, der kommt nicht weg. Du bist aber genau dort gestolpert. Magst du ihn als Wandbehang im Wohnzimmer haben? Da siehst du ihn auch öfter.“ Zum Bad: „Wie im Krankenhaus soll es nicht aussehen. Es gibt Griffe in Weiß oder Messing, und es gibt Hocker für die Dusche. Wollen wir uns das zusammen ansehen, und du suchst aus?“ Sagt Hilde wieder Nein, lässt Renate es für heute gut sein und fragt in zwei Wochen noch einmal. Den Sturz spricht Hilde beim nächsten Termin in der Praxis an, darauf haben sich beide geeinigt.",
        criteria: [
          "Renate nimmt den Grund für das Nein ernst.",
          "Für beides gibt es eine andere Lösung, die eine Gefahr verringert.",
          "Hilde kann weiterhin Nein sagen.",
        ],
      },
    },
  },
  {
    id: "medikamente-trinken-hitze",
    lb: 5,
    title: "Medikamente, Trinken, Hitze",
    subtitle: "Was ihr selbst prüft und was die Praxis entscheidet",
    intro:
      "Kim ist übers Wochenende bei Walter, 84. In der Schuhschachtel im Küchenschrank liegen elf Packungen, auf dem Medikationsplan stehen sieben Mittel. „Die anderen sind nur für manchmal“, sagt Walter. Für die nächste Woche sind 35 Grad angesagt, und Kim ist dann wieder vierhundert Kilometer weit weg.",
    paragraphs: [
      {
        text: "Legt alles auf den Tisch: verordnete Tabletten, Tropfen, Salben, Sprays und alles, was Walter ohne Rezept kauft. Dann vergleicht ihr Packung für Packung mit dem Plan. Was steht nicht darauf? Was ist doppelt, vielleicht unter zwei Namen? Was nimmt Walter anders, als es dort steht? Schreibt die Fragen auf. In den Plan gehören auch Mittel ohne Rezept. Ändert sich etwas, ergänzt ihn die Praxis, auf Wunsch auch die Apotheke.",
        claims: [
          {
            statement:
              "Der Medikationsplan führt verordnete Medikamente und solche, die jemand ohne Verordnung nimmt. Bei Änderungen aktualisiert ihn die ärztliche Praxis, auf Wunsch der versicherten Person auch die Apotheke.",
            kind: "law",
            refs: ["sgb5-31a"],
          },
        ],
      },
      {
        text: "Danach endet eure Aufgabe. Kein Mittel wird eigenmächtig abgesetzt, geteilt oder ergänzt, auch wenn elf Packungen nach viel klingen. Fachleute haben eine Liste mit 187 Wirkstoffen aufgestellt, die im Alter eher ungeeignet sein können, zum Beispiel, weil sie müde oder schwindlig machen. Steht ein Mittel darauf, ist das ein Grund zu fragen und keiner, es wegzulassen. Ob es Menschen spürbar besser geht, wenn Fachleute lange Medikamentenlisten gezielt durchsehen, ist auch nach 38 Studien offen. Fragen lohnt sich trotzdem, vor allem nach einem Sturz, bei Müdigkeit oder Schwindel.",
        claims: [
          {
            statement:
              "Die deutsche PRISCUS-Liste nennt 187 Wirkstoffe, die Fachleute für ältere Menschen als potenziell ungeeignet einstufen. Sie soll bei Entscheidungen helfen und ersetzt sie nicht.",
            kind: "recommendation",
            refs: ["mann-2023"],
          },
          {
            statement:
              "Ob Programme für einen besseren Umgang mit vielen Medikamenten zu klinisch bedeutsamen Verbesserungen führen, blieb in einer Übersicht über 38 Studien unklar.",
            kind: "experiment",
            refs: ["cole-2023"],
          },
        ],
      },
      {
        text: `Eine gute Adresse ist die Apotheke. Wer dauerhaft mindestens ${R.medikationsberatungAb} verordnete Medikamente nimmt, die im ganzen Körper wirken oder inhaliert werden, kann dort ${R.medikationsberatungTakt} alles gemeinsam durchgehen lassen, auch die Mittel ohne Rezept. Ändern sich auf einmal mehrere Medikamente, geht das auch früher. Nehmt dafür die ganze Schachtel mit. Fragt dabei auch, welche Tabletten in einen Wochendosierer dürfen, denn nicht jede verträgt es, ohne Packung zu liegen. Ein solches Kästchen zeigt auf einen Blick, ob der Mittwoch schon genommen ist. Walter füllt es selbst, solange das gut klappt, und Kim sieht beim Besuch mit hin.`,
        claims: [
          {
            statement: `Bei mindestens ${R.medikationsberatungAb} dauerhaft verordneten Medikamenten mit Wirkung im ganzen Körper oder zum Inhalieren gibt es ${R.medikationsberatungTakt} eine erweiterte Beratung in der Apotheke. Geprüft wird die gesamte Medikation, auch die ohne Rezept, zum Beispiel auf doppelte Mittel und Wechselwirkungen. Nach einer erheblichen Umstellung, also wenn in kurzer Zeit drei oder mehr dieser Medikamente neu oder anders sind, ist die Beratung schon vorher wieder möglich.`,
            kind: "recommendation",
            refs: ["abda-poly"],
          },
        ],
      },
      {
        text: "Genug zu trinken lässt sich planen. Als Richtwert an heißen Tagen gelten mindestens 1,5 bis 2 Liter, über den Tag verteilt. Bei Herz- oder Nierenschwäche kann das zu viel sein. Dann gilt, was die Praxis festlegt. Eine Kanne in Reichweite hilft beim Planen, und „Wie voll ist die Kanne noch?“ lässt sich leichter beantworten als „Hast du genug getrunken?“.",
        claims: [
          {
            statement:
              "Bei Hitze werden mindestens 1,5 bis 2 Liter am Tag empfohlen. Bei Herz- und Nierenschwäche kann zu viel schaden, die Praxis erstellt dafür einen eigenen Trinkplan.",
            kind: "recommendation",
            refs: ["gb-hitze"],
          },
          {
            statement: "Empfohlen wird, ein gefülltes Trinkgefäß immer in Griffweite zu stellen und die tägliche Trinkmenge mit einem Protokoll zu planen.",
            kind: "recommendation",
            refs: ["zqp-trinken"],
          },
        ],
      },
      {
        text: `Ob jemandem Wasser fehlt, zeigt kein einzelnes Zeichen sicher: nicht der Durst, nicht der trockene Mund, nicht die Farbe des Urins und auch nicht die Trinkmenge. Mit Fieber, Durchfall oder entwässernden Medikamenten kann es trotz leerer Kanne zu wenig sein. Schau deshalb auf den ganzen Menschen. Ist Walter ungewohnt müde, schwach oder schwindlig, ruft in der Praxis an, außerhalb der Sprechzeiten die ${R.bereitschaft}. Ist Walter plötzlich verwirrt, ruft sofort die ${R.notruf}.`,
        claims: [
          {
            statement:
              "Weder Durst noch ein trockener Mund noch die Farbe des Urins noch die Trinkmenge zeigen für sich allein zuverlässig, ob einem älteren Menschen Wasser fehlt.",
            kind: "experiment",
            refs: ["hooper-2015"],
          },
          {
            statement:
              "Starke Müdigkeit, Schwäche, Kopfschmerzen oder Schwindel können auf Flüssigkeitsmangel hinweisen und gehören ärztlich geklärt. Fieber, Durchfall und entwässernde Medikamente erhöhen das Risiko. Kommen Schwäche, Kreislaufprobleme und Verwirrtheit innerhalb von Stunden oder Tagen zusammen, braucht es sofort Hilfe.",
            kind: "recommendation",
            refs: ["zqp-trinken"],
          },
        ],
      },
      {
        text: `Der Hitzetag beginnt im Frühling. Am Anfang des Sommers fragt Walter in der Praxis, ob an sehr heißen Tagen bei den Medikamenten etwas anders läuft. Warnt der Wetterdienst, habt ihr mindestens zwei Tage Zeit. Dann heißt es: früh morgens lüften, danach abdunkeln, den Tag im kühlsten Zimmer verbringen, Getränke hinstellen, Medikamente kühl lagern. Kim ruft am Vormittag an, eine Nachbarin klingelt am Nachmittag. Kopfschmerzen, Erbrechen oder Kreislaufprobleme sind ein Grund für die Praxis oder die ${R.bereitschaft}. Ist Walter überhitzt und verwirrt oder benommen, ruft jemand sofort die ${R.notruf}.`,
        claims: [
          {
            statement:
              "Empfohlen wird, Medikamente zu Beginn des Sommers ärztlich zu besprechen und die Dosis nie ohne ärztlichen Rat zu ändern, nachts und früh zu lüften, tagsüber abzudunkeln und auch am Telefon nach dem Befinden zu fragen und ans Trinken zu erinnern.",
            kind: "recommendation",
            refs: ["gb-hitze"],
          },
          {
            statement: "Überhitzung mit Verwirrtheit, Benommenheit oder Bewusstlosigkeit kann ein Hitzschlag sein. Das ist ein Notfall.",
            kind: "recommendation",
            refs: ["drk-hitzschlag"],
          },
        ],
      },
    ],
    takeaway:
      "Vergleicht alle Packungen mit dem Plan und nehmt eure Fragen mit in die Praxis oder Apotheke. Setzt nichts eigenmächtig ab, teilt und ergänzt nichts. An Hitzetagen plant ihr das Trinken, und jeden Tag fragt jemand nach. Bei Schwäche oder Schwindel ruft ihr die Praxis an, auch wenn die Kanne leer ist.",
    safetyNotes: safety("medicines", "sudden", "onCall"),
    safetyFirst: true,
    figureId: "plan-and-heat",
    quiz: {
      question: "Auf Walters Plan stehen sieben Mittel, in der Schachtel liegen elf Packungen. Was macht Kim?",
      answer: "Alle Packungen mitnehmen und in der Praxis oder Apotheke mit dem Plan abgleichen.",
      wrong: [
        "Die vier Packungen entsorgen, die nicht auf dem Plan stehen, und den Rest sortieren.",
        "Nichts unternehmen, denn Mittel ohne Rezept gehören ohnehin nicht auf diesen Plan.",
      ],
      explanation:
        "Auch Mittel ohne Rezept gehören auf den Plan, denn sie können mit den verordneten zusammenwirken. Was weg darf, entscheidet nicht Kim. Vielleicht fehlt auf dem Plan ein Mittel, das Walter braucht.",
    },
    workshop: {
      kind: "classify",
      title: "Wer entscheidet das?",
      instruction: "Ordne zu, was ihr selbst tun könnt, was die Praxis entscheidet und was ein Notfall ist.",
      categories: ["Das könnt ihr selbst tun", "Das entscheidet die Praxis", `Sofort ${R.notruf}`],
      entries: [
        {
          text: "Alle Packungen mit dem Plan vergleichen und die Unterschiede aufschreiben.",
          target: 0,
          feedback: "Vergleichen und aufschreiben ändert nichts an der Behandlung. Das macht den nächsten Termin kürzer und besser.",
        },
        {
          text: "Walter ist bei der Hitze schwindlig und fragt, ob die halbe Blutdrucktablette reicht.",
          target: 1,
          feedback: "Die Dosis ändert nur die Praxis. Ruft dort gleich an, außerhalb der Sprechzeiten beim Bereitschaftsdienst.",
        },
        {
          text: "Früh lüften, dann die Vorhänge schließen und eine Kanne auf den Tisch stellen.",
          target: 0,
          feedback: "Das kann Walter allein oder mit der Nachbarin. Kim erinnert am Telefon daran.",
        },
        {
          text: "Walter saß in der Mittagssonne, ist sehr heiß, benommen und redet wirr.",
          target: 2,
          feedback: "Das kann ein Hitzschlag sein. Erst der Notruf, dann in den Schatten und kühlen. Zu trinken gibt es nur, wenn Walter ganz wach ist.",
        },
        {
          text: "Walter hat eine Herzschwäche, und niemand weiß, wie viel Walter an heißen Tagen trinken soll.",
          target: 1,
          feedback: "Bei Herzschwäche kann zu viel schaden. Die Praxis legt die Menge fest, am besten schon vor dem Sommer.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "In Walters Schachtel liegen neben den Mitteln vom Plan: ein Schlafmittel ohne Rezept, zwei Schmerzmittel mit verschiedenen Namen und Augentropfen ohne Datum. Schreib vier Fragen für die Apotheke auf.",
        hints: [
          "Was könnte doppelt sein, ohne dass es auffällt?",
          "Was könnte müde oder schwindlig machen?",
          "Wie lange ist etwas haltbar, und wer trägt es in den Plan ein?",
        ],
        model:
          "Erstens: „Steckt in den zwei Schmerzmitteln derselbe Wirkstoff?“ Zweitens: „Passt das Schlafmittel zu den anderen Medikamenten, und kann es mit dem Schwindel am Morgen zu tun haben?“ Drittens: „Wie lange darf man die Augentropfen nach dem Öffnen verwenden?“ Viertens: „Können Sie alles, was mein Vater wirklich nimmt, in den Medikationsplan eintragen?“ Bis zur Antwort lässt Walter nichts Verordnetes weg und nimmt nicht beide Schmerzmittel zusammen, ohne gefragt zu haben.",
        criteria: [
          "Eine Frage klärt, ob etwas doppelt ist.",
          "Eine Frage verbindet ein Mittel mit einer Beschwerde.",
          "Du änderst bis zur Antwort nichts an den verordneten Mitteln.",
        ],
      },
      2: {
        prompt:
          "Der Wetterdienst warnt für Mittwoch bis Freitag vor starker Hitze. Walter lebt allein, Kim ist weit weg. Plane den Mittwoch: Wer tut wann was, und woran merkt ihr, dass ihr Hilfe braucht?",
        hints: [
          "Was lässt sich schon am Montag und Dienstag vorbereiten?",
          "Wer sieht oder hört Walter am Vormittag, am Nachmittag und am Abend?",
          "Wer hat einen Schlüssel, wenn Walter nicht ans Telefon geht?",
        ],
        model:
          "Am Montag fragt Walter in der Praxis, ob an den heißen Tagen etwas anders sein soll und wie viel getrunken werden darf. Am Dienstag bringt die Nachbarin Getränke, Suppe und Obst. Am Mittwoch lüftet Walter um sechs, schließt um neun die Läden und bleibt im Schlafzimmer nach Norden. Zwei Kannen stehen bereit, eine bis zum Mittag, eine bis zum Abend. Kim ruft um zehn an und fragt: „Wie voll ist die Kanne noch?“ Die Nachbarin klingelt um drei, abends ruft Kim noch einmal an. Geht Walter zweimal nicht ans Telefon, sieht die Nachbarin mit dem Schlüssel nach. Bei Kopfschmerzen, Übelkeit, Schwäche oder Schwindel rufen wir die Praxis oder den Bereitschaftsdienst an, auch wenn die Kanne leer ist. Ist Walter überhitzt und verwirrt oder benommen, ruft die Nachbarin sofort den Notruf.",
        criteria: [
          "Mindestens zwei Menschen schauen oder hören am selben Tag nach Walter.",
          "Trinken ist über den Tag verteilt und richtet sich nach der Praxis.",
          "Es steht fest, wann wer den Notruf wählt.",
        ],
      },
    },
  },
  {
    id: "wohnen-wenn-es-nicht-mehr-geht",
    lb: 5,
    title: "Wenn es zu Hause nicht mehr geht",
    subtitle: "Betreuungskraft, betreutes Wohnen oder Heim, und wer zahlt",
    intro:
      "Mehmet steht nachts viermal auf und findet nicht zurück ins Bett. Ayşe hat seit Wochen keine Nacht durchgeschlafen. „Ins Heim kommt Mehmet nicht“, sagt Ayşe, und dann, leiser: „Ich weiß aber nicht, wie es weitergeht.“ Toni denkt an die Kosten und schämt sich dafür.",
    paragraphs: [
      {
        text: "Beginnt nicht mit der Frage „Heim, ja oder nein?“. Schreibt auf, was gerade nicht mehr geht: nachts, beim Waschen, beim Alleinsein. Fragt Mehmet, was Mehmet auf keinen Fall aufgeben will, etwa das eigene Zimmer, die Musik, das Essen von zu Hause. Fragt auch Ayşe, denn eine Lösung muss für beide halten. Dann schaut ihr, ob Tagespflege, ein Pflegedienst oder Hilfe in der Nacht die Lücke schließt. Erst wenn das nicht reicht, vergleicht ihr andere Wege. Eine Pflegeberatung hilft dabei kostenlos.",
        claims: [
          {
            statement: "Auch bei Pflegebedarf haben Menschen das Recht auf Selbstbestimmung. Ihre Wünsche zu Wohnen, Tagesablauf und Pflege sollen erfragt und beachtet werden.",
            kind: "recommendation",
            refs: ["pflege-charta"],
          },
          {
            statement: "Wer Leistungen der Pflegeversicherung bezieht oder beantragt hat, hat Anspruch auf kostenlose Pflegeberatung.",
            kind: "law",
            refs: ["sgb11-7a"],
          },
        ],
      },
      {
        text: `Eine Betreuungskraft, die mit im Haushalt wohnt, kocht, putzt, hilft beim Anziehen und ist da. Rund um die Uhr geht das mit einer Person aber nicht: Angestellte und aus dem Ausland entsandte Kräfte dürfen im Durchschnitt höchstens ${R.betreuungskraftZeit} am Tag arbeiten, brauchen freie Tage und Urlaub und müssen auch für Bereitschaft in der Nacht den Mindestlohn bekommen. Wunden versorgen oder Spritzen geben dürfen sie ohne anerkannte Ausbildung nicht. Zu den Kosten nennen Fachstellen verschiedene Spannen. Verlangt deshalb ein schriftliches Angebot, in dem auch Vermittlung und Fahrten stehen. Lasst euch vor der Unterschrift beraten, denn manche Vertragsmodelle, vor allem mit angeblich Selbstständigen, können teure Nachzahlungen auslösen.`,
        claims: [
          {
            statement: `Angestellte und entsandte Betreuungskräfte im Haushalt dürfen im Durchschnitt höchstens ${R.betreuungskraftZeit} am Tag arbeiten. Eine Versorgung rund um die Uhr durch eine einzige Person ist rechtlich nicht möglich. Medizinische Behandlungspflege dürfen sie ohne anerkannte Ausbildung nicht übernehmen.`,
            kind: "recommendation",
            refs: ["gb-livein", "vz-betreuung"],
          },
          {
            statement:
              "Die Angaben zu den monatlichen Kosten gehen auseinander. Oft kommen Gebühren der Vermittlungsagentur und Fahrtkosten dazu. Bei angeblich Selbstständigen drohen Nachzahlungen.",
            kind: "recommendation",
            refs: ["vz-betreuung", "gb-livein"],
          },
          {
            statement: "Aus dem Ausland entsandte Betreuungskräfte haben Anspruch auf den gesetzlichen Mindestlohn, auch für Bereitschaftsdienst.",
            kind: "law",
            refs: ["bag-505"],
          },
        ],
      },
      {
        text: "„Betreutes Wohnen“ klingt nach Betreuung, ist aber kein geschützter Begriff. Meist bekommt ihr eine barrierearme Wohnung, eine Ansprechperson und Dienste, die ihr dazubucht. Oft sind es mehrere Verträge. Pflege kommt wie zu Hause über einen Pflegedienst. Das passt gut für Menschen, die ihren Tag noch selbst gestalten. Bei schwerem Pflegebedarf oder fortgeschrittener Demenz reicht es selten. Fragt deshalb genau: Wer ist nachts erreichbar? Was kostet extra? Was passiert, wenn mehr Pflege nötig wird?",
        claims: [
          {
            statement:
              "Der Begriff „Betreutes Wohnen“ ist nicht gesetzlich geschützt. Üblich sind eine Wohnung mit Ansprechperson und zubuchbaren Diensten, häufig mit mehreren Verträgen, aber keine Betreuung rund um die Uhr.",
            kind: "recommendation",
            refs: ["vz-betreutes"],
          },
        ],
      },
      {
        text: `Im Pflegeheim ist Tag und Nacht jemand da. Die Pflegekasse zahlt im Monat ${R.heim2} bei Pflegegrad 2, ${R.heim3} bei Pflegegrad 3, ${R.heim4} bei Pflegegrad 4 und ${R.heim5} bei Pflegegrad 5. Vom Eigenanteil an der Pflege übernimmt sie zusätzlich ${R.heimZuschlag}. Unterkunft, Essen und Investitionskosten zahlt Mehmet selbst. Listen mit Preisen und Leistungen gibt es bei der Pflegekasse. Vor dem Vertrag muss das Heim schriftlich und verständlich über Leistungen und Preise informieren. Wer dort wohnt, kann spätestens ${R.heimKuendigung} zum Ende dieses Monats kündigen, in den ersten ${R.heimProbezeit} jederzeit.`,
        claims: [
          {
            statement: `Bei vollstationärer Pflege zahlt die Pflegekasse monatlich ${R.heim2}, ${R.heim3}, ${R.heim4} oder ${R.heim5} bei den Pflegegraden 2 bis 5. Der Zuschlag zum pflegebedingten Eigenanteil beträgt ${R.heimZuschlag}.`,
            kind: "law",
            refs: ["sgb11-43", "sgb11-43c"],
          },
          {
            statement: `Der Betreiber muss rechtzeitig vor dem Vertrag in Textform und leicht verständlich über Leistungen und Entgelte informieren. Verbraucher können spätestens ${R.heimKuendigung} zum Ende desselben Monats schriftlich kündigen, innerhalb von ${R.heimProbezeit} nach Beginn jederzeit.`,
            kind: "law",
            refs: ["wbvg-3", "wbvg-11"],
          },
          {
            statement: "Unterkunft, Verpflegung und Investitionskosten tragen Bewohnerinnen und Bewohner zusätzlich zum pflegebedingten Eigenanteil. Pflegekassen stellen Vergleichslisten zu Leistungen und Preisen bereit.",
            kind: "recommendation",
            refs: ["bmg-heim"],
          },
        ],
      },
      {
        text: `Muss Toni zahlen? Zuerst zählen Mehmets Rente, Vermögen und die Pflegekasse, und auch Ayşe muss sich als Ehepartner in der Regel beteiligen. Reicht das nicht, springt das Sozialamt ein. Von Kindern fordert es nur dann Unterhalt, wenn ihr eigenes Gesamteinkommen über ${R.elternunterhalt} brutto im Jahr liegt. Jedes Kind wird für sich betrachtet, das Einkommen von Ehepartnern zählt nicht mit. Etwas anderes sind Geschenke: Wer verarmt, kann sie grundsätzlich zurückfordern, solange seit der Schenkung nicht ${R.schenkungFrist} vergangen sind, und das Sozialamt kann diesen Anspruch übernehmen. Geht es um ein Haus oder viel Geld, lasst euch beraten.`,
        claims: [
          {
            statement: `Unterhaltsansprüche gegen Kinder gehen erst auf das Sozialamt über, wenn das jährliche Gesamteinkommen des Kindes mehr als ${R.elternunterhalt} beträgt. Das Bundesverfassungsgericht hat eine Beschwerde von Städten und Kreisen gegen diese Regel zurückgewiesen.`,
            kind: "law",
            refs: ["sgb12-94", "bverfg-31"],
          },
          {
            statement: "Für die Grenze zählt nur das Einkommen des Kindes, nicht das von Ehepartnern. Zwischen Eheleuten gilt die Grenze nicht.",
            kind: "recommendation",
            refs: ["vz-elternunterhalt"],
          },
          {
            statement: `Wer nach einer Schenkung verarmt, kann das Geschenk zurückfordern. Das ist ausgeschlossen, wenn seit der Schenkung ${R.schenkungFrist} verstrichen sind. Das Sozialamt kann den Anspruch auf sich überleiten.`,
            kind: "law",
            refs: ["bgb-528", "bgb-529", "sgb12-93"],
          },
        ],
      },
      {
        text: "Ein Umzug ins Heim ist kein Versagen und kein Ende eurer Fürsorge. In einer Studie mit 1 610 Angehörigen von Menschen mit Demenz fühlten sich nach dem Einzug weniger von ihnen stark belastet oder niedergeschlagen als vorher. Bei einigen, vor allem bei Ehepartnern und Töchtern, blieb die Belastung. Ihr bringt jetzt anderes mit: Zeit, Musik, Neuigkeiten und das Wissen, was Mehmet mag. Und ihr achtet darauf, dass es Mehmet dort gut geht.",
        claims: [
          {
            statement:
              "Sechs und zwölf Monate nach dem Heimeinzug berichteten weniger Angehörige von starker Belastung und depressiven Beschwerden als davor. Ehefrauen und Töchter blieben am ehesten belastet, Ehemänner am ehesten niedergeschlagen.",
            kind: "association",
            refs: ["gaugler-2010"],
          },
        ],
      },
    ],
    takeaway: `Klärt zuerst, was fehlt und was deine Eltern wollen, dann vergleicht die Angebote. Eine einzelne Betreuungskraft kann nicht rund um die Uhr da sein. Unterhalt fordert das Sozialamt von Kindern erst ab einem eigenen Einkommen von über ${R.elternunterhalt} im Jahr.`,
    safetyNotes: safety("losingControl", "restraint"),
    safetyFirst: true,
    figureId: "living-options",
    quiz: {
      question: "Eine Agentur wirbt: „Unsere Kraft wohnt bei Ihnen und ist Tag und Nacht für Mehmet da.“ Was stimmt?",
      answer: "Eine Person allein darf das nicht leisten, es braucht Pausen, freie Tage und Vertretung.",
      wrong: [
        "Wer im Haushalt wohnt, ist immer im Dienst, deshalb zählen die Nächte nicht als Arbeit.",
        "Mit einem Vertrag aus dem Ausland gelten die deutschen Regeln zur Arbeitszeit nicht.",
      ],
      explanation:
        "Für angestellte und aus dem Ausland entsandte Betreuungskräfte gelten das deutsche Arbeitszeitgesetz und der Mindestlohn. Bereitschaft in der Nacht ist zu bezahlen. Plant deshalb, wer nachts und an freien Tagen da ist.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Weg passt eher?",
      instruction: "Ordne jede Lage dem Weg zu, der am ehesten zum Bedarf passt. Besser oder schlechter ist keiner.",
      categories: ["Betreuungskraft im Haushalt", "Betreutes Wohnen", "Pflegeheim"],
      entries: [
        {
          text: "Eine Nachbarin versorgt sich selbst. Das Haus ist zu groß geworden, ein Aufzug und eine Ansprechperson wären gut.",
          target: 1,
          feedback: "Eine barrierearme Wohnung mit Ansprechperson reicht hier. Pflege lässt sich später über einen Pflegedienst dazuholen.",
        },
        {
          text: "Ein Paar will zusammenbleiben. Beide schlafen nachts durch, tagsüber fehlen Hilfe im Haushalt und Gesellschaft.",
          target: 0,
          feedback: "Für den Tag kann eine Person im Haushalt viel übernehmen. Freie Tage und Urlaub müssen trotzdem geplant sein.",
        },
        {
          text: "Jemand muss auch nachts alle paar Stunden umgelagert werden, und die Familie kann nicht mehr.",
          target: 2,
          feedback: "Hier braucht es Tag und Nacht Fachkräfte. Das kann eine einzelne Person im Haushalt nicht leisten.",
        },
        {
          text: "Das Angebot nennt Hausmeister, Notruf und Mittagstisch. Für Pflege braucht es einen eigenen Vertrag.",
          target: 1,
          feedback: "So sieht ein typisches Angebot aus. Fragt, was extra kostet und wer nachts erreichbar ist.",
        },
        {
          text: "Die Pflegekasse zahlt einen Zuschlag zum Eigenanteil, der mit der Dauer des Aufenthalts steigt.",
          target: 2,
          feedback: "Diesen Zuschlag gibt es nur bei vollstationärer Pflege. Unterkunft und Essen bleiben davon unberührt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ein Onkel sagt zu Toni: „Wenn dein Vater ins Heim kommt, holen sie sich alles von dir.“ Erklär in einfachen Worten, was stimmt und was nicht.",
        hints: [
          "Wessen Geld kommt zuerst an die Reihe?",
          "Ab wann fragt das Sozialamt bei Kindern nach, und wessen Einkommen zählt?",
          "Was gilt für große Geschenke der letzten Jahre?",
        ],
        model: `„Zuerst zahlen Papas Rente, sein Erspartes und die Pflegekasse, und auch Mama muss sich in der Regel beteiligen. Wenn das nicht reicht, hilft das Sozialamt. Von mir will es nur etwas, wenn ich selbst mehr als ${R.elternunterhalt} brutto im Jahr verdiene, und das tue ich nicht. Etwas anderes wäre es, wenn Papa mir vor Kurzem das Haus geschenkt hätte. So etwas kann zurückgefordert werden. Für unsere Lage fragen wir bei der Pflegeberatung oder der Verbraucherzentrale nach.“`,
        criteria: [
          "Die Reihenfolge stimmt: eigenes Geld, Pflegekasse, dann das Sozialamt.",
          "Die Grenze gilt für das eigene Einkommen des Kindes.",
          "Geschenke werden getrennt vom Unterhalt erklärt.",
        ],
      },
      2: {
        prompt:
          "Toni und Ayşe wollen zwei Pflegeheime vergleichen, und Mehmet kann beim Gespräch nur kurz dabei sein. Schreib sechs Fragen an das Heim und einen Vorschlag, wie Mehmet trotzdem mitentscheidet.",
        hints: [
          "Was ist Mehmet wichtig, und wie sieht ein ganz normaler Tag im Heim aus?",
          "Wer ist nachts da, und was passiert bei Unruhe?",
          "Welche Kosten kommen im Monat zusammen, und was ist nicht enthalten?",
        ],
        model:
          "Fragen: Wann stehen die Leute hier auf, und darf Mehmet länger schlafen? Wie viele Pflegekräfte sind nachts da? Was tun Sie, wenn jemand nachts unruhig ist, bevor Sie an Gitter oder Medikamente denken? Gibt es Essen, das Mehmet kennt, und dürfen wir etwas von zu Hause mitbringen? Was kostet der Platz im Monat insgesamt, aufgeteilt nach Pflege, Unterkunft, Essen und Investitionen? Dürfen wir kommen, wann wir wollen, und mithelfen? Mehmet besucht beide Häuser vormittags für eine Stunde, trinkt dort Tee und hört in den Aufenthaltsraum hinein. Danach fragt Toni einfach: „Wo hat es dir besser gefallen?“ Vor der Entscheidung probieren wir zwei Wochen Kurzzeitpflege in dem Haus aus.",
        criteria: [
          "Mindestens eine Frage betrifft die Nacht und eine die gesamten Kosten.",
          "Mindestens eine Frage kommt aus Mehmets Gewohnheiten.",
          "Mehmet erlebt die Häuser selbst, statt nur davon zu hören.",
        ],
      },
    },
  },
];
