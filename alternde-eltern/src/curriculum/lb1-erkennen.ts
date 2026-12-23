import { R } from "../data/rechtsstand";
import type { Lesson } from "../model/types";
import { safety } from "./safety";

/** Lernbereich 1 · Veränderungen und Notfälle erkennen (concept, section 5.3). */
export const LB1_LESSONS: readonly Lesson[] = [
  {
    id: "ploetzlich-verwirrt-notfall",
    lb: 1,
    title: "Plötzlich verwirrt ist ein Notfall",
    subtitle: "Was in Stunden kommt, wartet nicht bis morgen",
    intro:
      "Gerda, 79, hat am Vormittag noch Kuchen gebacken. Am Nachmittag steht Gerda in der eigenen Küche und fragt, wessen Wohnung das ist. „Mama ist eben alt“, denkt Alex zuerst. Doch so schnell altert niemand. Hier lernst du, woran du einen Notfall erkennst und was du dann tust.",
    paragraphs: [
      {
        text: "Achte zuerst auf das Tempo. Was sich innerhalb von Stunden oder Tagen ändert, ist etwas anderes als Vergesslichkeit, die über Monate oder Jahre zunimmt. Eine plötzliche Verwirrtheit heißt in der Medizin Delir. Das Gehirn arbeitet dann gestört, weil im Körper etwas nicht stimmt. Auslöser sind zum Beispiel ein Infekt, zu wenig Flüssigkeit, Medikamente, ein Sturz oder eine Operation.",
        claims: [
          {
            statement: "Ein Delir beginnt plötzlich, innerhalb von Stunden bis Tagen. Eine Demenz entwickelt sich schleichend über Monate oder Jahre.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
      {
        text: "Ein Delir kann laut oder leise sein. Manche Menschen sind unruhig, ängstlich oder sehen Dinge, die nicht da sind. Andere werden still, schläfrig und teilnahmslos. Diese leise Form fällt weniger auf und wird deshalb oft übersehen. Wer auf einmal ungewöhnlich still ist, braucht genauso schnell Hilfe wie jemand, der ruft und umherläuft.",
        claims: [
          {
            statement: "Die ruhige Form des Delirs mit Schläfrigkeit und Teilnahmslosigkeit wird oft übersehen.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
      {
        text: `Zu Hause kannst du nicht unterscheiden, ob ein Delir, ein Schlaganfall, eine Kopfverletzung oder eine schwere Infektion dahintersteckt. Die deutsche Patientenleitlinie nennt jedes Delir einen Notfall und rät, schnellstmöglich Hilfe zu holen. Eine Nummer nennt sie nicht. Dieser Kurs macht daraus eine einfache, vorsichtige Regel: Ist jemand zu Hause neu und plötzlich verwirrt oder teilnahmslos, rufst du die ${R.notruf}.`,
        claims: [
          {
            statement: "Ein Delir ist immer ein Notfall. Es soll schnellstmöglich ärztliche oder pflegerische Hilfe geholt werden.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
          {
            statement: "Wer nicht sicher ist, ob Lebensgefahr besteht, soll im Zweifel den Notruf wählen.",
            kind: "recommendation",
            refs: ["gb-notfallnummern"],
          },
        ],
      },
      {
        text: `Beim Schlaganfall kommen die Zeichen schlagartig: Ein Arm oder Bein ist schwach, ein Mundwinkel hängt, jemand findet keine Worte, versteht dich nicht oder sieht plötzlich schlecht. Ruf die ${R.notruf} auch dann, wenn alles nach kurzer Zeit wieder verschwindet. Dahinter kann eine TIA stecken, eine vorübergehende Durchblutungsstörung im Gehirn, auf die ein Schlaganfall folgen kann.`,
        claims: [
          {
            statement: "Plötzliche einseitige Schwäche, Sprach- oder Sehstörungen sind ein Fall für den Notruf, auch wenn sie wieder vergehen.",
            kind: "recommendation",
            refs: ["gb-schlaganfall", "gb-tia"],
          },
        ],
      },
      {
        text: "Bis der Rettungsdienst kommt, bleibst du da. Sprich ruhig und in kurzen Sätzen. Gib der Person ihre Brille und ihre Hörgeräte. Merk dir, seit wann sie anders ist, und leg die Medikamentenliste bereit. Reagiert sie nicht mehr, prüfst du die Atmung und tust, was die Leitstelle sagt.",
        claims: [
          {
            statement: "Ruhige Ansprache, kurze Sätze, Brille und Hörgeräte helfen einer verwirrten Person bei der Orientierung.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
          {
            statement: "Bei einer bewusstlosen Person wird die Atmung geprüft. Fehlt eine normale Atmung, beginnt sofort die Wiederbelebung.",
            kind: "recommendation",
            refs: ["drk-bewusstlos"],
          },
        ],
      },
      {
        text: "In der Klinik oder im Heim gilt dasselbe Tempo, nur ein anderer Weg: Sag dem Personal sofort, dass die Person anders ist als sonst. Dort kommen Delirien häufig vor, etwa nach einer Operation. Du kannst mithelfen: Bring Brille, Hörgeräte, eine Uhr, einen Kalender und vertraute Fotos mit und komm oft zu Besuch. Programme mit solchen Bausteinen senkten die Zahl neuer Delirien im Krankenhaus in Studien um 43 %. Dass dadurch weniger Menschen starben, zeigte sich nicht.",
        claims: [
          {
            statement: "Mehrere Bausteine ohne Medikamente (Orientierung, Bewegung, Schlaf, Brille, Hörgerät, Trinken) senkten die Zahl neuer Delirien im Krankenhaus um 43 %. Ein Unterschied bei den Todesfällen zeigte sich nicht.",
            kind: "experiment",
            refs: ["burton-2021"],
          },
          {
            statement: "Angehörige sollen Auffälligkeiten sofort dem Behandlungsteam melden.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
    ],
    takeaway:
      `Neu und plötzlich verwirrt, teilnahmslos oder einseitig schwach: ${R.notruf}. Auch die leise Form zählt. Bleib da, merk dir die Uhrzeit und leg die Medikamentenliste bereit. Was über Monate kommt, gehört in die Praxis.`,
    safetyNotes: safety("sudden", "headFall", "medicines", "onCall"),
    safetyFirst: true,
    figureId: "tempo-axis",
    lab: "sign-guide",
    quiz: {
      question: "Walter ist sonst gesprächig. Seit heute früh sitzt Walter still im Sessel, antwortet kaum und schläft immer wieder ein. Was passt?",
      answer: `Die ${R.notruf} rufen, denn auch eine plötzliche stille Veränderung kann ein Delir sein.`,
      wrong: [
        "Abwarten, denn nur Unruhe und Umherlaufen sprechen im Alter für ein Delir.",
        "Einen Termin vereinbaren, denn Schläfrigkeit ist im hohen Alter fast immer harmlos.",
      ],
      explanation:
        "Entscheidend ist das Tempo: seit heute früh. Die leise Form des Delirs wird leicht übersehen, und auch ein Schlaganfall oder eine Infektion kann so beginnen. Das klärt der Rettungsdienst, nicht das Wohnzimmer.",
    },
    workshop: {
      kind: "timeline",
      title: "Gerda und die fremde Küche",
      instruction: "Bring die Schritte in die richtige Reihenfolge.",
      entries: [
        {
          text: "Du merkst: Gerda erkennt seit einer Stunde die eigene Küche nicht.",
          target: 0,
          feedback: "Am Anfang steht das Tempo: Vor einer Stunde war noch alles wie immer.",
        },
        {
          text: `Du rufst die ${R.notruf} und sagst, was du siehst und seit wann.`,
          target: 1,
          feedback: "Der Anruf kommt vor allem anderen. Beschreib, was du siehst, eine Diagnose brauchst du nicht.",
        },
        {
          text: "Du beantwortest die Fragen und legst erst auf, wenn die Leitstelle das Gespräch beendet.",
          target: 2,
          feedback: "Die Leitstelle sagt dir auch, was du bis zum Eintreffen tun kannst.",
        },
        {
          text: "Du bleibst bei Gerda, sprichst ruhig und reichst Brille und Hörgeräte.",
          target: 3,
          feedback: "Gut sehen und hören hilft bei der Orientierung. Die Wartezeit ist auch Zeit für die Medikamentenliste.",
        },
        {
          text: "Du gibst dem Rettungsdienst Uhrzeit und Medikamentenliste mit.",
          target: 4,
          feedback: "Beginn und Medikamente gehören zu den ersten Fragen des Teams.",
        },
        {
          text: "Du erzählst in der Klinik, wie Gerda an einem normalen Tag ist.",
          target: 5,
          feedback: "Nur wer Gerda kennt, kann sagen, was heute anders ist.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex ruft dich an: „Mama redet seit heute Mittag wirres Zeug. Ich warte mal bis morgen, sie hat schlecht geschlafen.“ Was antwortest du, und wie begründest du es?",
        hints: [
          "Wie schnell ist die Veränderung gekommen?",
          "Welche Ursachen kann Alex zu Hause nicht ausschließen?",
          "Was soll Alex tun, bis der Rettungsdienst da ist?",
        ],
        model:
          `Ich sage: „Warte nicht, ruf jetzt die ${R.notruf}.“ Die Verwirrtheit ist in Stunden gekommen, so beginnt keine Demenz. Dahinter kann ein Delir, ein Schlaganfall oder eine Infektion stecken, und das lässt sich zu Hause nicht unterscheiden. Bis der Rettungsdienst kommt, bleibt Alex bei Gerda, spricht ruhig, merkt sich die Uhrzeit und legt die Medikamentenliste bereit.`,
        criteria: [
          "Du begründest die Eile mit dem Tempo der Veränderung.",
          `Du nennst die ${R.notruf} und nicht den Termin am nächsten Tag.`,
          "Du nennst mindestens zwei Dinge, die Alex bis zum Eintreffen tut.",
        ],
      },
      2: {
        prompt:
          "Hilde liegt nach einer Hüftoperation im Krankenhaus. Als Renate zu Besuch kommt, schläft Hilde fast nur, schaut an Renate vorbei und isst nicht. Gestern war das noch anders. Die Zimmernachbarin sagt: „Immerhin ist sie ruhig.“ Was tut Renate jetzt, und was bringt Renate morgen mit?",
        hints: [
          "Welche Form des Delirs wird leicht übersehen?",
          "Wer ist in der Klinik der schnellste Ansprechpartner?",
          "Was hilft beim Orientieren in einem fremden Zimmer?",
        ],
        model:
          "Still heißt nicht harmlos. Hilde ist seit gestern verändert, das kann ein leises Delir sein. Renate sagt sofort dem Pflegepersonal: „Hilde ist anders als gestern, bitte kommen Sie jetzt gleich.“ In der Klinik ist das der schnellste Weg. Morgen bringt Renate Brille, Hörgeräte, eine Uhr, einen Kalender und ein vertrautes Foto mit und erzählt dem Team, wie Hilde an einem normalen Tag ist.",
        criteria: [
          "Du erkennst die stille Veränderung als möglichen Notfall.",
          "Du nennst das Personal der Station als sofortigen Weg.",
          "Du nennst Dinge, die bei der Orientierung helfen.",
        ],
      },
    },
  },
  {
    id: "veraenderungen-beobachten",
    lb: 1,
    title: "Beobachten statt deuten",
    subtitle: "Datum, Beispiel, Häufigkeit: was in der Praxis wirklich hilft",
    intro:
      "Kim telefoniert jeden Abend mit Vater Walter, 84, der 400 Kilometer entfernt wohnt. Seit dem Sommer fällt Kim einiges auf. „Papa wird dement“, sagt Kim zu Freunden. Einer Ärztin hilft dieser Satz kaum. Was ihr hilft, passt auf einen Zettel.",
    paragraphs: [
      {
        text: "„Am Dienstag lag das Portemonnaie im Kühlschrank“ ist eine Beobachtung. „Walter wird dement“ ist eine Deutung. Mit der Beobachtung kann eine Praxis arbeiten, denn sie lässt mehrere Erklärungen zu. Die Deutung legt das Ergebnis fest, bevor jemand untersucht hat, und sie verletzt leicht. Schreib deshalb auf, was du gesehen oder gehört hast.",
        claims: [
          {
            statement: "Es hilft, das Verhalten über einen längeren Zeitraum aufzuschreiben und Verwandte oder Nachbarn einzubeziehen.",
            kind: "recommendation",
            refs: ["bmg-diagnose"],
          },
        ],
      },
      {
        text: "Manches gehört zum Älterwerden: einen Namen suchen, etwas langsamer sein, sich schwerer umgewöhnen. Aufmerksam wirst du, wenn etwas neu ist, öfter vorkommt und den Alltag stört.",
        claims: [
          {
            statement: "Manchmal etwas zu vergessen oder langsamer zu werden ist im Alter normal.",
            kind: "recommendation",
            refs: ["gb-psyche-alter"],
          },
        ],
      },
      {
        text: "Notieren lohnt sich zum Beispiel, wenn kurz zurückliegende Ereignisse fehlen, gewohnte Handgriffe nicht mehr gelingen, Worte ausbleiben, Rechnungen liegen bleiben, der Weg in fremder Umgebung schwerfällt, Hobbys uninteressant werden oder die Stimmung ungewohnt schwankt. Ein einzelner Punkt beweist nichts. Auch eine Depression kann dahinterstecken.",
        claims: [
          {
            statement: "Vergessen kurz zurückliegender Ereignisse, Mühe mit gewohnten Tätigkeiten, fehlender Überblick über Geld und nachlassendes Interesse können auf eine Demenz hindeuten.",
            kind: "recommendation",
            refs: ["bmg-diagnose"],
          },
        ],
      },
      {
        text: "Ein guter Eintrag beantwortet vier Fragen: Wann war es? Was genau ist passiert? Wie oft kommt es vor? Was war an dem Tag anders, etwa ein Infekt, eine neue Tablette oder eine schlechte Nacht? Zwei Sätze genügen. Schreib auch auf, was gut klappt. Vor dem Termin ergänzt ihr die Medikamente und die wichtigsten Fragen.",
        claims: [
          {
            statement: "Vor einem Arztbesuch hilft es, Beschwerden, Medikamente und Fragen aufzuschreiben.",
            kind: "recommendation",
            refs: ["gb-arztbesuch"],
          },
        ],
      },
      {
        text: "Beobachten ist kein Überwachen. Sag offen, dass du dir Sorgen machst, und zeig deine Notizen, wenn Walter sie sehen will. Du darfst der Praxis erzählen, was dir auffällt. Umgekehrt darf die Praxis dir ohne Walters Einverständnis grundsätzlich nichts über Walter sagen. Am einfachsten geht ihr zusammen hin, wenn Walter das möchte.",
        claims: [
          {
            statement: "Ärztinnen und Ärzte dürfen Geheimnisse ihrer Patientinnen und Patienten nicht unbefugt weitergeben. Das gilt auch gegenüber erwachsenen Kindern.",
            kind: "law",
            refs: ["stgb-203"],
          },
        ],
      },
      {
        text: `Einen Fall gibt es, in dem du nichts mehr aufschreibst: Kommt die Veränderung plötzlich, in Stunden oder wenigen Tagen, ist das kein Eintrag für den Bogen. Dann rufst du die ${R.notruf}.`,
        claims: [
          {
            statement: "Plötzliche Verwirrtheit oder Teilnahmslosigkeit kann ein Delir sein und braucht schnellstmöglich Hilfe.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
    ],
    takeaway:
      `Schreib auf, was du siehst, mit Datum und Beispiel. Lass die Diagnose weg. Nimm die Notizen mit in die Praxis. Kommt etwas plötzlich, hilft kein Bogen, sondern die ${R.notruf}.`,
    safetyNotes: safety("sudden", "headFall", "losingControl", "onCall"),
    safetyFirst: true,
    figureId: "observation-sheet",
    quiz: {
      question: "Welcher Satz von Kim hilft der Ärztin am meisten?",
      answer: "„Am 3. und am 9. November hat Walter die Herdplatte angelassen.“",
      wrong: [
        "„Seit einiger Zeit ist Walter im Haushalt nicht mehr so zuverlässig.“",
        "„Walter hat bestimmt Alzheimer, bei Opa fing es genauso an.“",
      ],
      explanation:
        "Datum und Beispiel lassen sich einordnen und später vergleichen. „Nicht mehr so zuverlässig“ ist zu ungenau, und „bestimmt Alzheimer“ ist eine Deutung.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Satz kommt auf den Bogen?",
      instruction: "Ordne die Sätze über Walter ein. Nur Beobachtungen mit Zeit und Beispiel kommen auf den Bogen.",
      categories: ["Beobachtung für den Bogen", "Zu ungenau, noch einmal nachfragen", "Deutung"],
      entries: [
        {
          text: "Am 3. Dezember hat Walter in einer Stunde dreimal dieselbe Frage gestellt.",
          target: 0,
          feedback: "Datum, Beispiel und Häufigkeit stehen in einem Satz.",
        },
        {
          text: "In letzter Zeit war öfter mal etwas.",
          target: 1,
          feedback: "Was war es, und wann? Frag nach, bis ein Beispiel dasteht.",
        },
        {
          text: "Das ist bestimmt der Anfang von Alzheimer.",
          target: 2,
          feedback: "Das ist eine Vermutung über die Ursache. Sie gehört in die Praxis, nicht auf den Bogen.",
        },
        {
          text: "Seit Anfang November liegen vier ungeöffnete Mahnungen auf dem Küchentisch.",
          target: 0,
          feedback: "Seit wann, was und wie viele: Das kann eine Praxis einordnen.",
        },
        {
          text: "Walter ist zu stolz, um Hilfe anzunehmen.",
          target: 2,
          feedback: "Du deutest den Grund. Beobachtet wäre: „Walter hat am Sonntag zweimal Nein zur Haushaltshilfe gesagt.“",
        },
        {
          text: "Mit dem Kochen klappt es manchmal nicht so.",
          target: 1,
          feedback: "Was klappt nicht, und wie oft? Vielleicht fehlt nur eine Brille, vielleicht wird die Reihenfolge vergessen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex schreibt über Gerda auf: „Mama ist in letzter Zeit total durcheinander und will es nicht zugeben.“ Mach daraus zwei Einträge für den Bogen. Erfinde dazu passende Einzelheiten.",
        hints: [
          "An welchem Tag ist etwas passiert, und was genau?",
          "Wie oft ist es bisher vorgekommen?",
          "Welches Wort im Satz von Alex ist eine Deutung?",
        ],
        model:
          "Erstens: „Am 12. Oktober hat Gerda mich um 8 und um 9 Uhr angerufen und beide Male nach dem Zahnarzttermin gefragt.“ Zweitens: „Seit September hat Gerda dreimal den Bus in die falsche Richtung genommen, davor nie.“ „Durcheinander“ ist zu ungenau, und „will es nicht zugeben“ ist eine Deutung. Beides lasse ich weg.",
        criteria: [
          "Jeder Eintrag nennt einen Zeitpunkt oder Zeitraum.",
          "Jeder Eintrag beschreibt etwas, das man sehen oder hören kann.",
          "Deutungen wie „durcheinander“ oder „will nicht“ fehlen.",
        ],
      },
      2: {
        prompt:
          "Kim sieht Walter nur alle sechs bis acht Wochen. Plane, wie Kim trotzdem zu brauchbaren Beobachtungen kommt, ohne Walter zu überwachen.",
        hints: [
          "Wer sieht Walter im Alltag, und was sagt Walter dazu, dass Kim dort fragt?",
          "Was lässt sich am Telefon beobachten?",
          "Worauf achtet Kim beim nächsten Besuch?",
        ],
        model:
          "Kim sagt Walter offen: „Ich mache mir Gedanken und möchte ein paar Dinge aufschreiben. Ist es in Ordnung, wenn ich auch Frau Schulz von nebenan frage?“ Am Telefon notiert Kim mit Datum, ob Walter sich an das letzte Gespräch erinnert. Beim Besuch schaut Kim auf Post, Kühlschrank und Medikamente und fragt nach, statt Schubladen zu durchsuchen. Die Notizen nehmen beide mit in die Praxis, wenn Walter einverstanden ist.",
        criteria: [
          "Du beziehst Walter offen ein.",
          "Du nennst mindestens zwei Quellen für Beobachtungen mit Datum.",
          "Du achtest darauf, dass Walter über die Weitergabe mitentscheidet.",
        ],
      },
    },
  },
  {
    id: "vergesslichkeit-abklaeren",
    lb: 1,
    title: "Vergesslich, dement oder depressiv?",
    subtitle: "Warum Abklären sich lohnt und wo Hilfe wartet",
    intro:
      "Mehmet, Mitte 70, der Vater von Toni, vergisst Verabredungen und geht nicht mehr zum Kartenspielen. „Das ist das Alter“, sagt Ayşe. Toni denkt an Demenz. Beides ist geraten. Es gibt mehrere Erklärungen, und einige davon lassen sich behandeln.",
    paragraphs: [
      {
        text: "Vergesslichkeit hat viele mögliche Ursachen: eine Depression, zu wenig Flüssigkeit, ein Vitaminmangel, eine gestörte Schilddrüse, Nebenwirkungen von Medikamenten oder ein Schlaganfall. Manche davon lassen sich gut behandeln. Deshalb lohnt sich die Abklärung auch dann, wenn alle das Ergebnis fürchten.",
        claims: [
          {
            statement: "Vergesslichkeit und Orientierungsprobleme haben verschiedene Ursachen, und einige sind oft gut behandelbar.",
            kind: "recommendation",
            refs: ["iqwig-alzheimer", "bmg-diagnose"],
          },
        ],
      },
      {
        text: "Der Weg beginnt meist in der Hausarztpraxis: Gespräch, Untersuchung, Blutprobe, ein Blick auf alle Medikamente. Bleibt der Verdacht, kommen Fachleute für Neurologie oder Psychiatrie dazu und ein Bild des Gehirns. Gerade am Anfang einer möglichen Demenz kann eine Gedächtnisambulanz oder Gedächtnissprechstunde weiterhelfen.",
        claims: [
          {
            statement: "Erste Anlaufstelle ist meist die Hausarztpraxis. Fachpraxen und im frühen Stadium eine Gedächtnisambulanz ergänzen die Untersuchung.",
            kind: "recommendation",
            refs: ["iqwig-alzheimer", "bmg-diagnose", "gb-psyche-alter"],
          },
        ],
      },
      {
        text: "Viele warten lange. Zwischen den ersten Anzeichen und der Diagnose einer Demenz lagen in einer Auswertung von zehn Studien im Mittel 3,5 Jahre. Früh Bescheid zu wissen hat einen praktischen Vorteil: Wer noch selbst entscheiden kann, kann auch noch selbst festlegen, wer später helfen und entscheiden soll.",
        claims: [
          {
            statement: "Vom Beginn der Beschwerden bis zur Demenzdiagnose vergingen im Mittel 3,5 Jahre (zehn Studien).",
            kind: "association",
            refs: ["kusoro-2025"],
          },
          {
            statement: "Eine frühe Diagnose gibt Betroffenen die Chance, sich mit den Folgen zu befassen, solange sie es können.",
            kind: "recommendation",
            refs: ["bmg-diagnose"],
          },
        ],
      },
      {
        text: "Ein Test aus dem Internet ersetzt diesen Weg nicht. Selbst ein gut untersuchter Fragebogen für Angehörige würde, allein angewendet, viele Gesunde als krank einordnen und viele Kranke übersehen. Ein schlechtes Ergebnis macht unnötig Angst, ein gutes beruhigt vielleicht zu Unrecht. Deine datierten Beobachtungen sind für die Praxis mehr wert.",
        claims: [
          {
            statement: "Der Angehörigen-Fragebogen IQCODE allein würde zu vielen Fehldiagnosen und vielen falschen Entwarnungen führen.",
            kind: "association",
            refs: ["quinn-2021"],
          },
        ],
      },
      {
        text: "Eine Depression sieht im Alter oft anders aus als erwartet. Statt Traurigkeit fallen eher Rückzug, Konzentrationsprobleme, Schmerzen ohne klare Ursache oder Gewichtsverlust auf. Deshalb wird sie leicht mit einer Demenz verwechselt. Sie ist behandelbar, auch mit 80. Für Mehmet heißt das: Der lustlose Vater gehört genauso in die Praxis wie der vergessliche.",
        claims: [
          {
            statement: "Eine Depression zeigt sich im Alter seltener durch Traurigkeit und kann leicht mit einer Demenz verwechselt werden. Sie lässt sich behandeln.",
            kind: "recommendation",
            refs: ["gb-psyche-alter", "iqwig-depression"],
          },
        ],
      },
      {
        text: `Sagt jemand „Ich will nicht mehr leben“ oder „Ohne mich hättet ihr es leichter“, nimm es ernst und frag ruhig nach. Deine Frage bringt niemanden auf die Idee, sie entlastet eher. Ist die Gefahr akut oder bist du unsicher, rufst du die ${R.notruf} und bleibst da. Sonst hilft ein schneller Termin in der Praxis, und zum Reden ist die TelefonSeelsorge Tag und Nacht erreichbar.`,
        claims: [
          {
            statement: "Ankündigungen sind immer ernst zu nehmen. Offen nachzufragen löst keine Suizidgedanken aus und kann entlasten.",
            kind: "recommendation",
            refs: ["dh-suizid"],
          },
        ],
      },
    ],
    takeaway:
      "Vergesslichkeit kann behandelbare Gründe haben. Geh den Weg über die Praxis, nicht über einen Test im Internet. Denk auch an eine Depression. Und nimm es ernst, wenn jemand nicht mehr leben will.",
    safetyNotes: safety("sudden", "lifeWeary", "losingControl", "medicines", "driving"),
    safetyFirst: true,
    figureId: "clarify-path",
    quiz: {
      question: "Mehmet ist seit drei Monaten vergesslich, müde und lustlos. Toni hat im Internet einen Gedächtnistest gefunden. Was ist der beste nächste Schritt?",
      answer: "Einen Termin in der Hausarztpraxis machen und datierte Beobachtungen mitnehmen.",
      wrong: [
        "Den Test zu Hause machen und nur bei einem schlechten Ergebnis in die Praxis gehen.",
        "Noch ein Jahr abwarten, weil eine Demenz vorher niemand feststellen kann.",
      ],
      explanation:
        "In der Praxis lassen sich auch behandelbare Ursachen finden, etwa eine Depression oder Nebenwirkungen. Ein gutes Testergebnis zu Hause könnte zu Unrecht beruhigen, und Abwarten kostet Zeit.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Weg passt jetzt?",
      instruction: "Ordne jeder Lage den nächsten Schritt zu.",
      categories: ["Termin in der Hausarztpraxis", "Fachpraxis oder Gedächtnisambulanz", `Sofort ${R.notruf}`],
      entries: [
        {
          text: "Mehmet vergisst seit Monaten Verabredungen und war deswegen noch nie in einer Praxis.",
          target: 0,
          feedback: "Die Hausarztpraxis kennt Vorgeschichte und Medikamente und beginnt die Suche.",
        },
        {
          text: "Die Hausärztin hat Blut und Medikamente geprüft. Der Verdacht auf eine frühe Demenz bleibt.",
          target: 1,
          feedback: "Jetzt helfen genaue Gedächtnistests und ein Bild des Gehirns weiter.",
        },
        {
          text: "Walter ist seit einer Stunde verwirrt und spricht undeutlich.",
          target: 2,
          feedback: "Das kam plötzlich. Es kann ein Schlaganfall oder ein Delir sein.",
        },
        {
          text: "Ayşe schläft seit Wochen schlecht, hat an nichts mehr Freude und klagt über Schmerzen.",
          target: 0,
          feedback: "So kann eine Depression im Alter aussehen. Die Hausarztpraxis ist ein guter Anfang.",
        },
        {
          text: "Hilde sagt am Telefon: „Heute mache ich Schluss“, und legt auf.",
          target: 2,
          feedback: `Das klingt nach akuter Gefahr. Ruf die ${R.notruf}, nenn die Adresse und fahr hin oder schick jemanden, der in der Nähe ist.`,
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ayşe sagt: „Wozu zum Arzt? Gegen Demenz kann man sowieso nichts machen.“ Antworte Ayşe mit zwei Gründen, warum sich die Abklärung für Mehmet lohnt.",
        hints: [
          "Steht überhaupt fest, dass es eine Demenz ist?",
          "Welche Ursachen lassen sich behandeln?",
          "Was kann Mehmet regeln, solange Mehmet es noch selbst kann?",
        ],
        model:
          "Erstens wissen wir gar nicht, ob es eine Demenz ist. Auch eine Depression, ein Vitaminmangel, die Schilddrüse oder eine Tablette kann vergesslich machen, und das lässt sich behandeln. Zweitens hilft es selbst dann, wenn es eine Demenz ist: Mehmet kann jetzt noch selbst festlegen, wer später entscheiden soll und was gewünscht ist, und ihr bekommt früher Unterstützung.",
        criteria: [
          "Du nennst mindestens eine behandelbare Ursache.",
          "Du nennst einen Vorteil einer frühen Diagnose.",
          "Du versprichst keine Heilung.",
        ],
      },
      2: {
        prompt:
          "Walter sagt am Telefon: „Es wäre für alle leichter, wenn ich nicht mehr da wäre.“ Kim ist 400 Kilometer entfernt. Beschreibe, was Kim sagt und welche Hilfe Kim wann holt.",
        hints: [
          "Welche ruhige Frage kann Kim jetzt stellen?",
          "Woran entscheidet sich, ob Kim sofort den Notruf wählt?",
          "Wer kann heute noch bei Walter vorbeischauen?",
        ],
        model:
          `Kim bleibt am Telefon und fragt ruhig: „Denkst du daran, dir das Leben zu nehmen?“ Sagt Walter Ja, hat Walter etwas vor oder ist Kim unsicher, ruft Kim über ein zweites Telefon die ${R.notruf} und nennt Walters Adresse. Sagt Walter klar, dass keine Gefahr besteht, bittet Kim heute noch eine Nachbarin vorbeizugehen und macht so schnell wie möglich einen Termin in der Hausarztpraxis, notfalls über die ${R.bereitschaft}. Die Nummer der TelefonSeelsorge gibt Kim ebenfalls weiter.`,
        criteria: [
          "Du lässt Kim den Satz ernst nehmen und offen nachfragen.",
          `Du nennst die ${R.notruf} bei akuter Gefahr oder Unsicherheit.`,
          "Du sorgst für einen Menschen vor Ort und einen schnellen Termin.",
        ],
      },
    },
  },
  {
    id: "hoeren-sehen-kontakt",
    lb: 1,
    title: "Hören, Sehen und Kontakt",
    subtitle: "Warum sich jemand zurückzieht und was der erste Schritt ist",
    intro:
      "Beim Geburtstag sitzt Hilde, 91, am Rand, nickt und sagt wenig. „Tante Hilde wird wunderlich“, flüstert jemand. Renate stellt das Radio aus und setzt sich gegenüber. Auf einmal erzählt Hilde eine lange Geschichte.",
    paragraphs: [
      {
        text: "Etwa ein Drittel der Menschen über 65 hört schlecht. Meist kommt das so langsam, dass es ihnen selbst kaum auffällt. Du bemerkst es vielleicht eher: Der Fernseher wird lauter, in großer Runde wird nur noch genickt, Nachfragen häufen sich. Wer einem Gespräch nicht folgen kann, geht ihm bald aus dem Weg. Von außen sieht das leicht nach Desinteresse aus.",
        claims: [
          {
            statement: "Etwa ein Drittel der über 65-Jährigen ist schwerhörig (Schätzung der Weltgesundheitsorganisation).",
            kind: "association",
            refs: ["iqwig-schwerhoerig", "gb-schwerhoerig"],
          },
          {
            statement: "Wer Gesprächen nicht mehr folgen kann, meidet sie leicht oder beteiligt sich kaum noch.",
            kind: "recommendation",
            refs: ["iqwig-hoer-tipps"],
          },
        ],
      },
      {
        text: "Am meisten hilft oft der Raum. Schalte Radio und Fernseher aus, wende dich zu, achte auf Licht in deinem Gesicht, sprich deutlich und etwas tiefer. Schreien ist nicht nötig. Wird etwas nicht verstanden, sag es mit anderen Worten. In großer Runde hilft es, wenn immer nur eine Person spricht.",
        claims: [
          {
            statement: "Wenig Hintergrundgeräusch, zugewandtes Gesicht und deutliche, eher tiefe Sprache erleichtern das Verstehen.",
            kind: "recommendation",
            refs: ["iqwig-hoer-tipps"],
          },
        ],
      },
      {
        text: `Der erste Schritt ist ein Termin in der Hausarztpraxis, danach meist in der HNO-Praxis. Manchmal verstopft nur Ohrenschmalz den Gehörgang. Hört jemand dagegen plötzlich auf einem Ohr schlecht, holt umgehend ärztlichen Rat. Kommen Schwäche, Sprach- oder Sehstörungen dazu, gilt die ${R.notruf}.`,
        claims: [
          {
            statement: "Bei Hörproblemen ist die Hausarztpraxis eine gute erste Anlaufstelle, danach die HNO-Praxis.",
            kind: "recommendation",
            refs: ["iqwig-hoer-tipps", "gb-schwerhoerig"],
          },
          {
            statement: "Hält eine plötzliche Hörminderung an, soll umgehend ärztlicher Rat eingeholt werden.",
            kind: "recommendation",
            refs: ["gb-hoersturz"],
          },
        ],
      },
      {
        text: "Ein Hörgerät hilft beim Mitreden. In Studien kamen Menschen mit leichter bis mittlerer Schwerhörigkeit damit im Alltag wahrscheinlich deutlich besser zurecht. Trotzdem vergingen in einer US-Studie vom messbaren Bedarf bis zum Hörgerät im Mittel 8,9 Jahre. Anfangs klingt vieles laut und fremd, daran gewöhnen sich die meisten, wenn sie es regelmäßig tragen. Versprich nicht mehr, als belegt ist: In einem Versuch mit 977 Menschen bremsten Hörgeräte den geistigen Abbau in drei Jahren insgesamt nicht.",
        claims: [
          {
            statement: "Mit Hörgerät kamen Menschen mit leichter bis mittlerer Schwerhörigkeit im Alltag wahrscheinlich deutlich besser zurecht.",
            kind: "experiment",
            refs: ["ferguson-2026"],
          },
          {
            statement: "Vom messbaren Bedarf bis zum Hörgerät vergingen im Mittel 8,9 Jahre.",
            kind: "association",
            refs: ["simpson-2019"],
          },
          {
            statement: "Hörgeräte und Beratung bremsten den geistigen Abbau in drei Jahren in der gesamten Gruppe nicht.",
            kind: "experiment",
            refs: ["lin-2023"],
          },
        ],
      },
      {
        text: `Auch schlechtes Sehen macht Wege, Lesen und Treffen mühsam. Passt die Brille noch? Der Graue Star lässt sich operieren. Sehen gerade Linien verbogen aus oder fehlt ein Stück im Bild, soll dringend eine Augenpraxis draufschauen. Kommt eine Sehstörung ganz plötzlich, denk an einen Schlaganfall und ruf die ${R.notruf}.`,
        claims: [
          {
            statement: "Sehhilfen sollen regelmäßig angepasst werden. Verzerrte Linien oder fehlende Bereiche sind ein Grund, dringend eine Augenpraxis aufzusuchen.",
            kind: "recommendation",
            refs: ["gb-sehen"],
          },
          {
            statement: "Der Graue Star kann operiert werden, wenn er im Alltag stört.",
            kind: "recommendation",
            refs: ["iqwig-katarakt"],
          },
        ],
      },
      {
        text: "Rückzug kann auch von Trauer, Schmerzen oder einer Depression kommen. Frag deshalb, was fehlt: das Verstehen, die Brille, die Mitfahrgelegenheit oder die Freude? Ältere Menschen, die isoliert, allein oder einsam lebten, starben in Studien früher. Ob die Einsamkeit der Grund war, lässt sich daraus nicht ablesen. Ein guter Grund für den nächsten Anruf ist sie auch so.",
        claims: [
          {
            statement: "Isolation, Alleinleben und Einsamkeit gingen bei älteren Menschen mit einem höheren Sterberisiko einher (86 Studien).",
            kind: "association",
            refs: ["nakou-2025"],
          },
          {
            statement: "Soziale Isolation, schlechtes Sehen und schlechtes Hören gehen mit Depressionen einher.",
            kind: "association",
            refs: ["gb-psyche-alter"],
          },
        ],
      },
    ],
    takeaway:
      "Rückzug kann heißen: Ich verstehe euch nicht. Mach es zuerst leise und hell, dann frag nach. Hören und Sehen gehören geprüft. Kommt eine Hör- oder Sehstörung plötzlich, wartet ihr nicht.",
    safetyNotes: safety("sudden", "headFall", "lifeWeary", "driving", "onCall"),
    safetyFirst: true,
    figureId: "table-talk",
    quiz: {
      question: "Hilde sagt beim Familienessen kaum etwas und geht früh ins Bett. Was probierst du zuerst?",
      answer: "Das Radio ausschalten, gegenüber sitzen, deutlich sprechen und nach dem Hören fragen.",
      wrong: [
        "Laut in Hildes Ohr sprechen, am besten in ganz einfachen Sätzen wie mit einem Kind.",
        "Hilde in Ruhe lassen, denn im hohen Alter gehört Rückzug eben ganz normal zum Leben dazu.",
      ],
      explanation:
        "Weniger Lärm und ein zugewandtes Gesicht helfen sofort und zeigen dir, ob das Hören das Problem ist. Schreien und Babysprache helfen nicht. Rückzug kann einen Grund haben, den man ändern kann.",
    },
    workshop: {
      kind: "classify",
      title: "Was könnte hinter dem Rückzug stecken?",
      instruction: "Ordne jeder Szene den passenden ersten Schritt zu.",
      categories: ["Hören prüfen lassen", "Sehen prüfen lassen", "Stimmung ansprechen und in die Praxis"],
      entries: [
        {
          text: "Walter stellt den Fernseher so laut, dass die Nachbarn klingeln.",
          target: 0,
          feedback: "Ein immer lauterer Fernseher ist ein typischer Hinweis auf schlechteres Hören.",
        },
        {
          text: "Gerda hält die Zeitung weit weg und tastet auf der Treppe nach der Stufe.",
          target: 1,
          feedback: "Unsicherheit auf der Treppe ist ein guter Grund für einen Termin in der Augenpraxis.",
        },
        {
          text: "Mehmet hat seit Wochen an nichts mehr Freude und sagt jede Verabredung ab.",
          target: 2,
          feedback: "Das kann eine Depression sein. Sie ist behandelbar.",
        },
        {
          text: "Hilde versteht im Gespräch zu zweit alles, in großer Runde kaum ein Wort.",
          target: 0,
          feedback: "Stimmengewirr macht Hörprobleme zuerst bemerkbar.",
        },
        {
          text: "Ayşe sieht die Kanten der Badezimmerfliesen seit Kurzem wellig.",
          target: 1,
          feedback: "Verbogene Linien können auf die Netzhaut hinweisen. Das soll dringend eine Augenpraxis ansehen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Walter sagt: „Ein Hörgerät? So alt bin ich nicht.“ Formuliere eine Antwort von Kim, die ehrlich ist, nicht drängt und einen kleinen ersten Schritt vorschlägt.",
        hints: [
          "Welche Szene hat Kim selbst erlebt?",
          "Was kann ein Hörgerät, und was kann es nicht versprechen?",
          "Welcher Schritt kostet Walter wenig?",
        ],
        model:
          "„Beim Essen am Sonntag hast du dreimal gelacht, obwohl niemand einen Witz gemacht hat. Ich glaube, du hast uns nicht verstanden, und das fände ich schade. Vielleicht ist es nur Ohrenschmalz. Lass uns das in der Hausarztpraxis anschauen, danach entscheidest du. Ein Hörgerät hält niemanden jung, aber es hilft beim Mitreden.“",
        criteria: [
          "Du nennst eine konkrete Beobachtung statt eines Vorwurfs.",
          "Du versprichst keinen Schutz vor Demenz.",
          "Du schlägst einen kleinen Schritt vor und lässt Walter entscheiden.",
        ],
      },
      2: {
        prompt:
          "Renate möchte Hildes 92. Geburtstag feiern: zwölf Gäste, Restaurant, Musik. Plane die Feier so um, dass Hilde mitreden kann.",
        hints: [
          "Welche Geräusche lassen sich vermeiden?",
          "Wo sitzt Hilde, und wer sitzt gegenüber?",
          "Wie kommt Hilde zu Pausen und zu Gesprächen zu zweit?",
        ],
        model:
          "Renate bucht einen Nebenraum ohne Musik und teilt die Gäste auf zwei Tische auf. Hilde sitzt mit dem Rücken zur Wand, das Licht fällt auf die Gesichter gegenüber. Beim Erzählen spricht immer nur eine Person. Nach dem Essen kommen die Gäste einzeln zu Hilde an den Tisch. Brille und Hörgeräte liegen am Morgen bereit, und ein ruhiger Raum für eine Pause ist abgesprochen.",
        criteria: [
          "Du senkst den Hintergrundlärm.",
          "Du achtest auf Sitzplatz, Licht oder Blickkontakt.",
          "Du ermöglichst Gespräche in kleiner Runde.",
        ],
      },
    },
  },
];
