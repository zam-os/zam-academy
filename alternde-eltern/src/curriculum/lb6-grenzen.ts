import { R } from "../data/rechtsstand";
import type { Lesson } from "../model/types";
import { safety } from "./safety";

/** Lernbereich 6 · Eigene Grenzen, Krise und Abschied (concept, section 5.3). Amounts, periods and thresholds come from `R` only. */
export const LB6_LESSONS: readonly Lesson[] = [
  {
    id: "aufgaben-teilen-entlastung",
    lb: 6,
    title: "Aufgaben teilen, Entlastung holen",
    subtitle: "Unter Geschwistern, aus der Ferne und mit Diensten",
    intro:
      "Alex fährt jeden Morgen und jeden Abend zu Gerda. Der Bruder wohnt dreihundert Kilometer entfernt und ruft sonntags an: „Sag Bescheid, wenn du etwas brauchst.“ Alex sagt nie Bescheid. Am Mittwoch schläft Alex beim Vorlesen ein, mitten im Satz. „Du bist gar nicht mehr da“, sagt das Kind.",
    paragraphs: [
      {
        text: "Schreibt zuerst alles auf, auch das Unsichtbare: Termine ausmachen, Anträge ausfüllen, Rezepte bestellen, nachts wachliegen. Dann bekommt jede Aufgabe einen Namen und einen Tag. Gebt ganze Aufgaben ab und nicht nur Handgriffe: „Du kümmerst dich um alle Rechnungen“ entlastet, „Kannst du mal anrufen?“ kaum. Gerda gehört mit an den Tisch, denn es geht um Gerdas Alltag. Gleich viel muss nicht jeder tun. Aber alle sollten wissen, wer was macht.",
        claims: [
          {
            statement: "Fachstellen raten Pflegenden, sich früh Unterstützung zu suchen und Aufgaben auf mehrere Menschen zu verteilen.",
            kind: "recommendation",
            refs: ["gb-belastung"],
          },
        ],
      },
      {
        text: "Rechnet mit Reibung. In einer Befragung von 450 erwachsenen Kindern aus 214 Familien in den USA gab es nach schweren Erkrankungen der Mutter mehr Spannungen, wenn jemand pflegte und wenn jemand meinte, die Mutter ziehe für die künftige Pflege ein bestimmtes Kind vor. Wer das weiß, spricht es eher an, bevor es sich staut. Ein festes Gespräch im Monat hilft, auch am Telefon: Was läuft gut? Was ist zu viel? Was ändern wir?",
        claims: [
          {
            statement:
              "In 214 Familien hingen Pflegeaufgaben und das Gefühl, die Mutter bevorzuge für die künftige Pflege ein Kind, mit mehr Spannungen unter den Geschwistern zusammen.",
            kind: "association",
            refs: ["suitor-2014"],
          },
        ],
      },
      {
        text: "Vieles geht aus der Ferne: Rechnungen und Anträge, Telefonate mit der Pflegekasse, Termine und Rezepte, der Anruf am Abend, die Vertretung im Urlaub. Auch Helfen aus der Ferne ist Arbeit. Eine Übersicht über 34 Studien beschreibt Nähe und Zufriedenheit, aber auch Belastung, Sorgen und Einsamkeit. Gute Absprachen und Menschen vor Ort erleichterten es. Sagt dem Bruder deshalb, was ihr seht, und fragt, wie es ihm geht.",
        claims: [
          {
            statement:
              "Angehörige, die aus der Ferne helfen, berichten von Zufriedenheit und persönlichem Gewinn, aber auch von hoher Belastung, Isolation und Angst. Kommunikation und Unterstützung am Ort prägen, wie gut es gelingt.",
            kind: "association",
            refs: ["bei-2023"],
          },
        ],
      },
      {
        text: "Pflege kostet Kraft, und das ist messbar. In großen Befragungen aus Deutschland, den Niederlanden und Australien sank das Wohlbefinden, nachdem jemand mit der Pflege begonnen hatte, und zwar umso stärker, je mehr Stunden es waren. Eltern in Großbritannien, die neben Kindern auch Angehörige pflegten, ging es seelisch schlechter, besonders bei mehr als 20 Stunden in der Woche. Eine Grenze, ab der es kippt, ist das nicht. In einer Studie aus Deutschland wurde der Unterschied mit den Jahren kleiner. Und eine Studie aus den USA fand bei Pflegenden keine höhere Sterblichkeit. Pflege macht also nicht zwangsläufig krank.",
        claims: [
          {
            statement:
              "Bei 28 663 Pflegenden aus drei Ländern verschlechterte sich das Wohlbefinden nach Beginn der Pflege, stärker bei mehr Pflegezeit. Eltern in Großbritannien, die mehr als 20 Stunden in der Woche pflegten, ging es seelisch besonders deutlich schlechter.",
            kind: "association",
            refs: ["kraemer-2024", "xue-2025"],
          },
          {
            statement:
              "Bei Frauen in Deutschland war die seelische Gesundheit kurz nach Beginn der Pflege schlechter, nach fünf Jahren war der Unterschied kleiner und nicht mehr gesichert. In einer US-Studie starben Pflegende nicht häufiger als vergleichbare andere Menschen.",
            kind: "association",
            refs: ["schmitz-2015", "roth-2013"],
          },
        ],
      },
      {
        text: "Achte auf Zeichen, die länger bleiben: Du schläfst schlecht, bist gereizt, ziehst dich zurück, vergisst viel, hast Rückenschmerzen oder greifst öfter zu Alkohol oder Tabletten. Das kann Überlastung sein, aber auch eine Krankheit. Sprich in deiner Hausarztpraxis darüber und sag dazu, dass du pflegst. Das ist kein Eingeständnis, es ist eine wichtige Angabe.",
        claims: [
          {
            statement:
              "Schlafstörungen, Schmerzen, Reizbarkeit, Rückzug, Niedergeschlagenheit und mehr Medikamente oder Alkohol können auf Überlastung hinweisen, haben aber manchmal andere Ursachen. Empfohlen wird ein Gespräch in der Hausarztpraxis.",
            kind: "recommendation",
            refs: ["gb-belastung"],
          },
        ],
      },
      {
        text: "Holt euch Hilfe, die zu euch passt. Am besten belegt ist Unterstützung, bei der Pflegende lernen, mit schwierigen Lagen umzugehen: In einem Londoner Programm mit acht Gesprächen ging es Angehörigen von Menschen mit Demenz auch nach sechs Jahren seelisch etwas besser als der Vergleichsgruppe. Ein Pflegekurs der Pflegekasse und die psychologische Online-Beratung, die pflegenden Angehörigen mit gesetzlicher Krankenversicherung offensteht, gehen in diese Richtung. Tagespflege und Vertretung geben Zeit zurück. Ob sie auch die Stimmung heben, konnten vier kleine Versuche nicht zeigen. Probiert es aus und schaut nach einem Monat, ob es euch hilft.",
        claims: [
          {
            statement:
              "Von 260 Angehörigen von Menschen mit Demenz erhielten per Los zwei Drittel acht Gespräche zum Umgang mit Belastungen. Über sechs Jahre hatten sie etwas weniger Angst und depressive Beschwerden als die Vergleichsgruppe.",
            kind: "experiment",
            refs: ["livingston-2020"],
          },
          {
            statement:
              "Vier Versuche zu Entlastungsangeboten bei Demenz zeigten für Angehörige weder Nutzen noch Schaden. Die Qualität der Belege ist sehr niedrig, ein Nutzen ist damit nicht ausgeschlossen.",
            kind: "experiment",
            refs: ["maayan-2014"],
          },
          {
            statement: "Für gesetzlich Versicherte, die sich um Pflegebedürftige kümmern, gibt es eine kostenlose psychologische Online-Beratung.",
            kind: "recommendation",
            refs: ["pflegen-und-leben"],
          },
        ],
      },
    ],
    takeaway:
      "Schreibt alle Aufgaben auf und gebt ganze Aufgaben ab. Vieles geht auch aus der Ferne. Bleiben Schlafprobleme, Gereiztheit oder Rückzug, sprich in deiner Praxis darüber und hol Hilfe, bevor es nicht mehr geht.",
    safetyNotes: safety("losingControl", "lifeWeary"),
    safetyFirst: true,
    figureId: "task-board",
    lab: "load-scale",
    quiz: {
      question: "Der Bruder wohnt weit weg und sagt: „Sag Bescheid, wenn du etwas brauchst.“ Welche Antwort entlastet Alex am meisten?",
      answer: "„Übernimm ab Montag bitte alle Rechnungen und Anträge für Gerda.“",
      wrong: [
        "„Danke, ich melde mich, wenn es hier wirklich gar nicht mehr geht.“",
        "„Aus der Ferne kannst du nichts tun, komm lieber mal zu Besuch.“",
      ],
      explanation:
        "Eine ganze Aufgabe mit festem Beginn nimmt Alex auch das Drandenken ab. Rechnungen und Anträge gehen gut aus der Ferne. Wer erst Bescheid sagt, wenn nichts mehr geht, wartet meist zu lange.",
    },
    workshop: {
      kind: "classify",
      title: "Wer kann was übernehmen?",
      instruction: "Ordne jede Aufgabe rund um Gerda zu.",
      categories: ["Geht aus der Ferne", "Geht nur vor Ort", "Gehört zu einer Fachkraft"],
      entries: [
        {
          text: "Den Widerspruch gegen einen Bescheid schreiben und abschicken.",
          target: 0,
          feedback: "Papiere lassen sich von überall erledigen. Der Bruder braucht dafür eine Vollmacht von Gerda und die Unterlagen als Foto.",
        },
        {
          text: "Gerda beim Aufstehen stützen und die Strümpfe anziehen.",
          target: 1,
          feedback: "Dafür muss jemand da sein, aus der Familie oder von einem Dienst.",
        },
        {
          text: "Eine offene Wunde am Bein versorgen.",
          target: 2,
          feedback: "Wundversorgung gehört in geübte Hände. Die Praxis kann dafür einen Pflegedienst verordnen.",
        },
        {
          text: "Rezepte bestellen, Termine ausmachen und in den gemeinsamen Kalender schreiben.",
          target: 0,
          feedback: "Das geht am Telefon oder online. Ein geteilter Kalender hält alle auf demselben Stand.",
        },
        {
          text: "Alex schläft seit Wochen kaum und weint oft ohne Anlass.",
          target: 2,
          feedback: "Das ist eine Aufgabe für die Hausarztpraxis, nicht für die Familienrunde allein.",
        },
        {
          text: "Den Einkauf in den Kühlschrank räumen und schauen, was abgelaufen ist.",
          target: 1,
          feedback: "Bestellen kann jemand aus der Ferne, einräumen und nachsehen nicht.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Schreib die Nachricht, mit der Alex dem Bruder zwei feste Aufgaben überträgt, die aus der Ferne gehen. Sie soll freundlich sein und keine Vorwürfe enthalten.",
        hints: [
          "Welche zwei Aufgaben kosten Alex Zeit und brauchen niemanden vor Ort?",
          "Ab wann gilt das, und was braucht der Bruder dafür?",
          "Wie sagst du, wie es dir geht, ohne eine Rechnung aufzumachen?",
        ],
        model:
          "„Hallo, du hast gefragt, was du tun kannst. Zwei Dinge würden mir wirklich helfen. Erstens: Übernimm bitte ab dem Ersten alle Rechnungen und Briefe der Pflegekasse. Ich fotografiere dir die Post, und Mama unterschreibt dir eine Vollmacht. Zweitens: Ruf Mama bitte jeden Dienstag und Donnerstag um sieben an, dann kann ich mit den Kindern essen. Ich bin gerade sehr müde und froh, wenn ich daran nicht mehr denken muss. Passt das für dich, oder tauschen wir etwas?“",
        criteria: [
          "Es sind zwei ganze Aufgaben mit Beginn oder Tag.",
          "Der Bruder bekommt, was er dafür braucht.",
          "Alex spricht von sich und macht keine Vorwürfe.",
        ],
      },
      2: {
        prompt:
          "Alex, Sam und der Bruder treffen sich mit Gerda am Telefon. Plane das Gespräch: Reihenfolge, drei Aufgaben für drei Menschen, ein Dienst von außen und wann ihr wieder sprecht.",
        hints: [
          "Womit beginnt ihr, damit Gerda nicht nur zuhört?",
          "Was kann jede Person verlässlich leisten, auch neben Beruf und Kindern oder aus der Ferne?",
          "Was passiert, wenn jemand ausfällt?",
        ],
        model:
          "Zuerst sagt Gerda, was gut läuft und was nicht. Dann liest Alex die Liste aller Aufgaben vor, ohne sie zu bewerten. Der Bruder übernimmt Rechnungen, Anträge und zwei Anrufe in der Woche. Sam übernimmt den Einkauf am Samstag und alle Fahrten zur Augenarztpraxis. Alex behält die Abende von Montag bis Mittwoch. Für den Morgen fragen wir einen Pflegedienst an, darum kümmert sich der Bruder bis zum 15. Fällt jemand aus, schreibt die Person in die Gruppe und sucht mit nach Ersatz. In vier Wochen sprechen wir wieder, sonntags um fünf, und fragen zuerst: Was ist zu viel?",
        criteria: [
          "Gerda kommt zu Wort.",
          "Jede Person hat eine Aufgabe, die zu Entfernung und Arbeit passt.",
          "Es gibt einen Dienst von außen und einen festen nächsten Termin.",
        ],
      },
    },
  },
  {
    id: "krise-und-gewalt",
    lb: 6,
    title: "Bevor es kippt",
    subtitle: "Wut, Gewalt und Lebensmüdigkeit früh erkennen und Hilfe holen",
    intro:
      "Mehmet schlägt beim Waschen nach Ayşes Hand. Ayşe packt fester zu, als nötig wäre. Am Abend sagt Ayşe am Telefon: „Heute habe ich mich vor mir selbst erschreckt.“ Toni sagt nicht „Das hast du sicher nicht so gemeint“. Toni sagt: „Gut, dass du es mir erzählst.“",
    paragraphs: [
      {
        text: "Darüber spricht kaum jemand, dabei kennen es viele. In einer deutschen Befragung von 1 006 Pflegenden berichteten 45 %, dass sie im letzten halben Jahr angeschrien, beleidigt oder auf andere Weise seelisch verletzt wurden, 11 % von körperlicher Gewalt gegen sie. Umgekehrt räumten 32 % ein, selbst laut oder verletzend geworden zu sein, 12 % berichteten von eigener körperlicher Gewalt. Das ist keine Entschuldigung. Es heißt: Du bist damit nicht allein, und es gibt Menschen, die genau dabei helfen.",
        claims: [
          {
            statement:
              "In einer Befragung von 1 006 pflegenden Angehörigen in Deutschland berichteten 45 % von psychischer und 11 % von körperlicher Gewalt durch die gepflegte Person im letzten halben Jahr. 32 % berichteten von eigener psychischer, 12 % von eigener körperlicher Gewalt.",
            kind: "association",
            refs: ["zqp-analyse"],
          },
          {
            statement:
              "In einer britischen Befragung von 220 Angehörigen von Menschen mit Demenz gab etwa die Hälfte an, sich mindestens gelegentlich verletzend verhalten zu haben, meist mit Worten. Körperliche Gewalt war selten.",
            kind: "association",
            refs: ["cooper-2009"],
          },
        ],
      },
      {
        text: "Gewalt beginnt nicht erst beim Schlagen. Auch Anschreien, Beschämen, grobes Anfassen, Einsperren, Ruhigstellen oder das Vorenthalten von Essen und Hilfe gehören dazu. Achte auf deine eigenen Vorzeichen: Du wirst laut, deine Griffe werden fester, du denkst „Gleich knallt es“. Dann hörst du auf mit dem, was du gerade tust. Kann die Person sicher allein sein, geh kurz aus dem Zimmer. Sonst tritt zurück, atme langsam und ruf jemanden dazu. Das Waschen kann warten.",
        claims: [
          {
            statement:
              "In kritischen Momenten helfen Techniken wie Abstand, ruhiges Atmen oder kurzes Hinausgehen. Überlastung kann eine Ursache für Wut und aggressives Verhalten sein, deshalb gehören Erholung und Entlastung zur Vorbeugung.",
            kind: "recommendation",
            refs: ["zqp-demenz-gewalt"],
          },
        ],
      },
      {
        text: `Schlägt oder schimpft Mehmet, steckt oft etwas dahinter: Schmerzen, Angst, Harndrang, Lärm, eine Berührung ohne Ankündigung. Halte nicht fest und diskutiere nicht. Geh auf Abstand, sprich leise und versuch es später noch einmal, vielleicht mit einem anderen Anfang. Schreib auf, wann es passiert, dann wird ein Muster sichtbar. Ist Mehmet plötzlich ganz anders als sonst, denk an eine akute Krankheit und ruf die ${R.notruf}. Auch du musst dich nicht verletzen lassen. Bist du in Gefahr, geh weg und hol Hilfe.`,
        claims: [
          {
            statement:
              "Bei Menschen mit Demenz können Schmerzen, Angst, Hunger, Harndrang oder zu viele Reize hinter aggressivem Verhalten stehen. Empfohlen wird, nicht zu drängen oder zu widersprechen, Handlungen anzukündigen und Abstand zu halten, wenn Berührung bedrohlich wirkt.",
            kind: "recommendation",
            refs: ["zqp-demenz-gewalt"],
          },
          {
            statement: "Eine plötzliche Veränderung von Denken, Wachheit oder Verhalten kann ein Delir sein und muss sofort ärztlich abgeklärt werden.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
      {
        text: `Und wenn jemand anderes deinen Eltern etwas antut? Blaue Flecken an den Armen, Angst vor einer Person, plötzlicher Rückzug, fehlendes Geld oder Erklärungen, die nicht zusammenpassen, können Hinweise sein. Eindeutig sind sie selten, auch ein Sturz oder eine Krankheit kommt infrage. Sprich mit deiner Mutter oder deinem Vater allein und in Ruhe: „Mir ist aufgefallen, dass … Magst du mir erzählen, was los war?“ Schreib auf, was du siehst, und hol dir Rat, etwa bei einem Krisentelefon aus der Übersicht der Stiftung ZQP. Bei akuter Gefahr rufst du die ${R.polizei} oder die ${R.notruf}.`,
        claims: [
          {
            statement:
              "Verletzungen, Angst, Rückzug, verschwundenes Geld und widersprüchliche Erklärungen können Anzeichen für Gewalt sein, sind aber nicht immer eindeutig. Empfohlen wird, die pflegebedürftige Person einfühlsam und möglichst allein anzusprechen, zu dokumentieren und fachlichen Rat zu holen. Bei akuter Gefahr sind Polizei und Rettungsdienst zuständig.",
            kind: "recommendation",
            refs: ["zqp-schutz"],
          },
          {
            statement: "Die Stiftung ZQP führt eine Übersicht spezialisierter Krisentelefone zu Gewalt in der Pflege.",
            kind: "recommendation",
            refs: ["zqp-krise"],
          },
        ],
      },
      {
        text: `Sagt jemand „Ich falle euch nur zur Last“ oder „Es wäre besser, wenn ich nicht mehr aufwache“, dann überhör es nicht. Frag ruhig und direkt: „Denkst du daran, dir das Leben zu nehmen?“ Die Frage bringt niemanden auf die Idee, meist entlastet sie. Ist die Gefahr akut oder bist du unsicher, ruf die ${R.notruf} und bleib da. Sonst hol so schnell wie möglich einen Termin in der Praxis, auch über die ${R.bereitschaft}. Dasselbe gilt, wenn dir selbst solche Gedanken kommen. Die TelefonSeelsorge hört rund um die Uhr zu.`,
        claims: [
          {
            statement:
              "Suizidankündigungen sind immer ernst zu nehmen. Ruhiges, direktes Nachfragen löst keinen Suizid aus und entlastet meist. In akuter Gefahr gilt der Notruf, und die Person soll nicht allein bleiben.",
            kind: "recommendation",
            refs: ["dh-suizid"],
          },
        ],
      },
      {
        text: "Ist etwas passiert, dann rede es nicht klein. Sieh nach, ob jemand verletzt ist, und entschuldige dich. Erzähl es am selben Tag einem Menschen, dem du vertraust. Dann verändert etwas, bevor dieselbe Lage wiederkommt: Ein Pflegedienst übernimmt das Waschen, Toni kommt an den schwierigen Tagen, Ayşe spricht mit der Beratung. Gute Vorsätze allein halten selten bis zur nächsten schlechten Nacht.",
        claims: [
          {
            statement:
              "Wer die Beherrschung verloren hat, soll das eigene Verhalten nicht verharmlosen, nach den Ursachen suchen und Beratung nutzen, damit es nicht wieder geschieht.",
            kind: "recommendation",
            refs: ["zqp-demenz-gewalt"],
          },
        ],
      },
    ],
    takeaway:
      "Merkst du, dass es kippt, hör auf und geh auf Abstand. Danach sprichst du mit jemandem und ihr ändert etwas. Wer vom Sterben-Wollen spricht, wird ernst genommen, gefragt und nicht allein gelassen.",
    safetyNotes: safety("losingControl", "lifeWeary", "restraint"),
    safetyFirst: true,
    figureId: "escalation-steps",
    quiz: {
      question: "Ayşe merkt beim Waschen, wie die Wut steigt. Mehmet sitzt sicher im Sessel. Was tut Ayşe zuerst?",
      answer: "Aufhören, kurz aus dem Zimmer gehen und erst später weitermachen.",
      wrong: [
        "Schneller weitermachen, damit das Waschen für beide bald vorbei ist.",
        "Mehmet deutlich sagen, dass es so nicht weitergeht, und fertig waschen.",
      ],
      explanation:
        "Der Abstand schützt beide, und das Waschen kann warten. Schneller zu werden macht Griffe gröber. Schimpfen verstärkt die Angst, die oft hinter der Abwehr steckt. Danach braucht Ayşe jemanden zum Reden und Hilfe beim Waschen.",
    },
    workshop: {
      kind: "timeline",
      title: "Vom ersten Anzeichen bis zur Lösung",
      instruction: "Bring die Schritte in eine Reihenfolge, die Ayşe und Mehmet schützt.",
      entries: [
        {
          text: "Ayşe merkt, dass die eigene Stimme lauter und der Griff fester wird.",
          target: 0,
          feedback: "Das eigene Vorzeichen zu kennen ist der erste Schritt.",
        },
        {
          text: "Ayşe legt den Waschlappen weg und hört auf.",
          target: 1,
          feedback: "Erst unterbrechen, dann alles andere.",
        },
        {
          text: "Mehmet sitzt sicher, also geht Ayşe für ein paar Minuten in die Küche und atmet durch.",
          target: 2,
          feedback: "Aus dem Zimmer geht Ayşe erst, wenn Mehmet sicher sitzt und allein sein kann.",
        },
        {
          text: "Ayşe schaut nach Mehmet und sagt, dass das Waschen heute ausfällt.",
          target: 3,
          feedback: "Das nimmt beiden den Druck.",
        },
        {
          text: "Ayşe ruft Toni an und erzählt, was fast passiert wäre.",
          target: 4,
          feedback: "Am selben Tag darüber zu reden verhindert, dass es ein Geheimnis wird.",
        },
        {
          text: "Gemeinsam mit der Pflegeberatung organisieren sie einen Dienst für das Waschen.",
          target: 5,
          feedback: "Jetzt ändert sich die Lage und nicht nur der Vorsatz.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ayşe erzählt Toni am Telefon: „Heute habe ich Mehmet am Arm gerissen. Ich schäme mich so.“ Schreib auf, was Toni antwortet und was beide noch heute klären.",
        hints: [
          "Wie zeigst du, dass Ayşe es erzählen durfte, ohne es kleinzureden?",
          "Wie geht es Mehmet, und muss jemand nachsehen?",
          "Was wird schon morgen früh anders?",
        ],
        model:
          "„Danke, dass du es mir sagst. Das war nicht in Ordnung, und ich merke, wie erschöpft du bist. Beides stimmt. Hat Papa Schmerzen, oder sieht man etwas am Arm? Dann rufen wir jetzt den Bereitschaftsdienst an.“ Danach klären beide: Morgen früh wäscht niemand allein, Toni kommt vor der Schicht vorbei. Um neun ruft Toni die Pflegeberatung an und fragt nach einem Dienst für den Morgen. Ayşe spricht noch heute mit dem Pflegetelefon oder der TelefonSeelsorge, je nachdem, wer gerade erreichbar ist.",
        criteria: [
          "Toni nimmt die Tat ernst und lässt Ayşe nicht allein.",
          "Jemand sieht nach Mehmet.",
          "Schon am nächsten Tag ist etwas anders.",
        ],
      },
      2: {
        prompt:
          "Walter sagt am Telefon zu Kim: „Es wäre für alle leichter, wenn ich nicht mehr da wäre.“ Kim ist vierhundert Kilometer entfernt. Schreib auf, was Kim in den nächsten Minuten sagt und tut, und was am nächsten Tag folgt.",
        hints: [
          "Welche direkte Frage klärt, was Walter meint?",
          "Wer kann schnell bei Walter sein, und wann rufst du den Notruf?",
          "Wer hilft Walter und wer hilft Kim in den Tagen danach?",
        ],
        model:
          "Kim bleibt am Telefon und sagt: „Papa, das nehme ich ernst. Denkst du daran, dir das Leben zu nehmen?“ Kim hört zu und widerspricht nicht sofort. Sagt Walter Ja oder weicht Walter so aus, dass Kim unsicher ist, ruft Kim über ein zweites Telefon den Notruf, nennt Walters Adresse und bleibt mit Walter im Gespräch. Kim bittet auch die Nachbarin, hinüberzugehen, falls das ohne Gefahr geht. Sagt Walter glaubhaft Nein, verabredet Kim, dass die Nachbarin noch am Abend vorbeischaut, gibt Walter die Nummer der TelefonSeelsorge und ruft vor dem Schlafen noch einmal an. Am nächsten Morgen macht Kim für Walter einen schnellen Termin in der Praxis aus und sagt dort, worum es geht. Kim spricht selbst mit jemandem darüber.",
        criteria: [
          "Kim fragt direkt und ruhig nach.",
          "Bei Gefahr oder Unsicherheit kommt sofort der Notruf, und Walter bleibt nicht allein.",
          "Es folgt schnell ärztliche Hilfe, nicht nur ein weiterer Anruf.",
        ],
      },
    },
  },
  {
    id: "abschied-und-trauer",
    lb: 6,
    title: "Abschied und Trauer",
    subtitle: "Wer am Lebensende hilft, was danach zu tun ist und wann Trauer Hilfe braucht",
    intro:
      "Hilde isst nur noch wenig und schläft viel. Die Ärztin setzt sich zu Renate an den Küchentisch: „Gesund machen können wir Hilde nicht mehr. Aber wir können viel dafür tun, dass Hilde keine Schmerzen hat.“ Renate nickt. Und fragt sich, wer eigentlich „wir“ ist.",
    paragraphs: [
      {
        text: "Palliativ heißt nicht, dass nichts mehr getan wird. Es heißt: Wenn Heilung nicht mehr möglich ist, geht es darum, Schmerzen, Atemnot und Angst zu lindern und die Tage so gut wie möglich zu machen. Das kann lange vor den letzten Tagen beginnen und geht zu Hause, im Pflegeheim, im Krankenhaus und im Hospiz. In Studien starben Menschen mit Palliativversorgung zu Hause häufiger daheim und hatten etwas weniger Beschwerden. Am besten belegt ist das bei Krebs. Fragt deshalb früh und nicht erst, wenn es eilt.",
        claims: [
          {
            statement:
              "Palliativversorgung soll Beschwerden lindern und Lebensqualität erhalten, wenn eine Krankheit nicht mehr heilbar ist. Sie ist zu Hause, in Pflegeheimen, Krankenhäusern und Hospizen möglich.",
            kind: "recommendation",
            refs: ["bmg-sterbende", "iqwig-sterben"],
          },
          {
            statement:
              "Palliativversorgung zu Hause erhöhte die Chance, zu Hause zu sterben, und verringerte Beschwerden etwas, vor allem bei Menschen mit Krebs. Auf die Trauer der Angehörigen zeigte sich keine Wirkung.",
            kind: "experiment",
            refs: ["gomes-2013"],
          },
        ],
      },
      {
        text: "Vier Adressen reichen für den Anfang. Hausarztpraxis und Pflegedienst übernehmen die Grundversorgung. Ein SAPV-Team kommt zusätzlich, wenn Beschwerden schwer zu lindern sind, und ist Tag und Nacht erreichbar. Eine Ärztin oder ein Arzt verordnet es. Ein ambulanter Hospizdienst schickt geschulte Ehrenamtliche, die da sind, zuhören, vorlesen und Renate eine Pause verschaffen. Pflegen und Medikamente geben ist nicht ihre Aufgabe, und in der Regel kostet der Dienst euch nichts. Ein stationäres Hospiz ist ein Haus für die letzte Zeit, wenn es zu Hause nicht mehr geht und kein Krankenhaus nötig ist. Angebote in der Nähe zeigt der Wegweiser Hospiz- und Palliativversorgung.",
        claims: [
          {
            statement:
              "Versicherte mit einer nicht heilbaren, fortschreitenden und weit fortgeschrittenen Erkrankung, die eine besonders aufwendige Versorgung brauchen, haben Anspruch auf spezialisierte ambulante Palliativversorgung, auch im Pflegeheim. Sie wird ärztlich verordnet.",
            kind: "law",
            refs: ["sgb5-37b", "gba-sapv"],
          },
          {
            statement:
              "Ein stationäres Hospiz kommt infrage, wenn keine Krankenhausbehandlung nötig ist und die Versorgung zu Hause nicht möglich ist. Ambulante Hospizdienste begleiten mit geschulten Ehrenamtlichen, auch in Pflegeheimen und Krankenhäusern.",
            kind: "law",
            refs: ["sgb5-39a"],
          },
          {
            statement: "Ein SAPV-Team ist rund um die Uhr erreichbar. Ehrenamtliche der Hospizdienste leisten Sterbenden Gesellschaft und unterstützen Angehörige, in der Regel kostenlos. Ein bundesweiter Wegweiser verzeichnet die Angebote.",
            kind: "recommendation",
            refs: ["iqwig-sterben", "dhpv", "hospiz-wegweiser"],
          },
        ],
      },
      {
        text: "Am Lebensende essen und trinken viele Menschen immer weniger, schlafen viel und atmen anders, manchmal mit langen Pausen. Das gehört meist zum Sterben. Drängt nicht zum Essen. Feuchte Lippen, eine vertraute Stimme und eine Hand sind oft mehr. Bei schwerer Demenz gibt es keine Belege dafür, dass eine Magensonde das Leben verlängert. Klärt vorher mit Praxis oder SAPV-Team, was Hilde sich wünscht, welche Beschwerden kommen können und wen ihr auch nachts anruft. Diese Nummer hängt dann am Kühlschrank.",
        claims: [
          {
            statement:
              "Nachlassender Hunger und Durst, viel Schlaf und eine veränderte Atmung sind häufige Zeichen des Sterbeprozesses. Meist wird dann auf künstliche Ernährung verzichtet, und die Mundpflege rückt in den Vordergrund.",
            kind: "recommendation",
            refs: ["iqwig-sterben"],
          },
          {
            statement:
              "Für Menschen mit schwerer Demenz fanden sich keine Belege für ein längeres Leben mit Ernährungssonde. Druckgeschwüre traten mit Sonde häufiger auf.",
            kind: "association",
            refs: ["davies-2021"],
          },
        ],
      },
      {
        text: `Wer nahe Angehörige in der letzten Lebensphase begleitet, kann sich bis zu ${R.begleitungDauer} ganz oder teilweise von der Arbeit freistellen lassen, in Betrieben mit ${R.pflegezeitAb}. Dafür braucht es ein ärztliches Zeugnis und ${R.pflegezeitVorlauf} vorher eine Ankündigung in Textform. Gehalt gibt es in dieser Zeit in der Regel nicht, dafür auf Antrag ein zinsloses Darlehen. In kleineren Betrieben könnt ihr eine Vereinbarung beantragen. Eine Nichte wie Renate gehört nach dem Gesetz nicht zu den nahen Angehörigen. Für Söhne und Töchter gilt das Recht auch dann, wenn die Mutter im Hospiz oder im Pflegeheim lebt.`,
        claims: [
          {
            statement: `Beschäftigte können nahe Angehörige mit einer unheilbaren, weit fortgeschrittenen Krankheit und einer Lebenserwartung von Wochen oder wenigen Monaten bis zu ${R.begleitungDauer} begleiten und werden dafür ganz oder teilweise freigestellt. Der Anspruch gilt bei Arbeitgebern mit ${R.pflegezeitAb}, der Nachweis ist ein ärztliches Zeugnis. Die Ankündigung muss spätestens ${R.pflegezeitVorlauf} vorher in Textform kommen. Auf Antrag gibt es ein zinsloses Darlehen.`,
            kind: "law",
            refs: ["pflegezg-3", "pflegezg-4", "pflegezg-7", "fpfzg-3"],
          },
          {
            statement: "Auch wer eine sterbende Person in einer Einrichtung begleitet, kann sich dafür von der Arbeit freistellen lassen.",
            kind: "recommendation",
            refs: ["iqwig-sterben"],
          },
        ],
      },
      {
        text: `Findest du jemanden unerwartet leblos oder bist du nicht sicher, ob ein Mensch noch lebt, ruf sofort die ${R.notruf}. War Hildes Tod erwartet, muss nichts in Minuten geschehen. Setzt euch, haltet inne, ruft Menschen an, die Abschied nehmen möchten. Dann verständigt ihr die Hausarztpraxis oder die ${R.bereitschaft}, denn eine Ärztin oder ein Arzt muss den Tod bescheinigen. Im Heim und im Krankenhaus kümmert sich die Einrichtung darum. Wie lange Hilde zu Hause bleiben darf, regelt das Bundesland. In vielen Ländern sind es ${R.ueberfuehrung}. Ruft deshalb spätestens am nächsten Tag ein Bestattungsunternehmen an. Viele sind auch am Wochenende erreichbar.`,
        claims: [
          {
            statement: `Reagiert ein Mensch nicht, prüft man die Atmung und ruft die ${R.notruf}.`,
            kind: "recommendation",
            refs: ["drk-bewusstlos"],
          },
          {
            statement: `Stirbt jemand zu Hause, stellt die Hausarztpraxis oder der ärztliche Bereitschaftsdienst den Totenschein aus. Danach muss die verstorbene Person innerhalb der Frist überführt werden, die im Bundesland gilt, in vielen Ländern sind es ${R.ueberfuehrung}.`,
            kind: "recommendation",
            refs: ["test-todesfall"],
          },
        ],
      },
      {
        text: `In den Tagen danach hilft das Bestattungsunternehmen bei vielem. Holt trotzdem zwei Angebote ein, mit den Preisen schriftlich, und lasst euch nicht drängen. Einzelheiten der Trauerfeier haben Zeit. Beim Standesamt muss der Tod spätestens ${R.sterbefallFrist} angezeigt werden, das übernimmt meist das Unternehmen. Bestellt mehrere Sterbeurkunden, denn viele Stellen wollen eine sehen. Ein Testament gebt ihr gleich beim Nachlassgericht ab. Könnte es Schulden geben, lasst euch schnell beraten: Ein Erbe lässt sich in der Regel nur binnen ${R.ausschlagung} ausschlagen, und ein einfacher Brief genügt dafür nicht. Verkauft, verschenkt und verteilt bis zur Entscheidung nichts.`,
        claims: [
          {
            statement: `Ein Todesfall ist dem Standesamt spätestens ${R.sterbefallFrist} anzuzeigen. Dazu sind der Reihe nach die Menschen verpflichtet, die mit der Person zusammenlebten, in deren Wohnung sie starb oder die dabei waren. Krankenhäuser und Heime zeigen den Tod selbst an.`,
            kind: "law",
            refs: ["pstg-28", "pstg-29", "pstg-30"],
          },
          {
            statement:
              "Empfohlen werden mehrere Angebote von Bestattungsunternehmen und mehrere Sterbeurkunden. Ein Testament gehört sofort zum Nachlassgericht. Wer ein Erbe vielleicht ausschlägt, sichert die Wohnung nur und verfügt nicht über den Nachlass. Ausgeschlagen wird zur Niederschrift beim Nachlassgericht oder öffentlich beglaubigt.",
            kind: "recommendation",
            refs: ["test-todesfall"],
          },
          {
            statement: `Eine Erbschaft kann man nur binnen ${R.ausschlagung} ausschlagen. Die Frist beginnt, wenn man vom Erbfall und vom Grund des eigenen Erbrechts weiß, bei einem Testament nicht vor der Bekanntgabe durch das Nachlassgericht. In manchen Fällen mit Bezug zum Ausland ist sie länger.`,
            kind: "law",
            refs: ["bgb-1944"],
          },
        ],
      },
      {
        text: "Trauer ist keine Krankheit. Sie kommt in Wellen, wird bei den meisten Menschen über Monate langsam leichter und meldet sich an Geburtstagen wieder. Es tut gut, zwischen Trauer und Alltag zu wechseln. Auch Erleichterung darf sein, wenn eine schwere Zeit zu Ende ist. Hol dir Unterstützung, wenn dir danach ist, zum Beispiel in einem Trauercafé. Bestimmt die Trauer nach mehr als einem halben Jahr noch fast jeden Tag und kommst du im Alltag kaum zurecht, sprich mit deiner Hausarztpraxis oder einer Psychotherapeutin. Denkst du daran, selbst nicht mehr leben zu wollen, wart nicht so lange, sondern hol gleich Hilfe.",
        claims: [
          {
            statement:
              "Die Belastung durch Trauer lässt bei den meisten Menschen in den ersten Monaten langsam nach. Von einer anhaltenden Trauerstörung sprechen Fachleute, wenn sie meist mehr als ein halbes Jahr sehr stark bleibt und den Alltag erheblich einschränkt. Kultur und Lebenslage spielen dabei eine Rolle.",
            kind: "recommendation",
            refs: ["gb-trauer"],
          },
        ],
      },
    ],
    takeaway:
      "Palliativ heißt lindern, nicht aufgeben. Fragt früh nach SAPV-Team, Hospizdienst und Hospiz und klärt, wen ihr nachts anruft. Nach einem erwarteten Tod ist Zeit für den Abschied, und lange, lähmende Trauer verdient Hilfe.",
    safetyNotes: safety("lifeWeary", "onCall"),
    safetyFirst: true,
    figureId: "care-signpost",
    quiz: {
      question: "Hilde möchte zu Hause bleiben, die Schmerzen lassen sich mit der Hausarztpraxis allein aber nicht mehr gut lindern. Wonach fragt Renate?",
      answer: "Nach einer Verordnung für ein SAPV-Team, das zusätzlich ins Haus kommt.",
      wrong: [
        "Nach einem Hospizdienst, dessen Ehrenamtliche die Schmerzmittel geben.",
        "Nach einem Krankenhausbett, denn starke Schmerzen lindert man nur dort.",
      ],
      explanation:
        "Das SAPV-Team ist auf schwer zu lindernde Beschwerden spezialisiert und kommt nach Hause oder ins Pflegeheim. Ehrenamtliche begleiten, geben aber keine Medikamente. Ein Krankenhaus ist für die Schmerzlinderung oft nicht nötig.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Dienst hilft jetzt?",
      instruction: "Ordne jede Lage der Stelle zu, die Renate zuerst fragt.",
      categories: ["SAPV-Team", "Ambulanter Hospizdienst", "Stationäres Hospiz", `Hausarztpraxis oder ${R.bereitschaft}`],
      entries: [
        {
          text: "Hilde will zu Hause bleiben, aber Schmerzen und Atemnot sind schwer zu lindern.",
          target: 0,
          feedback: "Genau dafür ist das Team da. Die Praxis stellt die Verordnung aus.",
        },
        {
          text: "Renate möchte mittwochs zwei Stunden hinaus, und Hilde soll nicht allein sein.",
          target: 1,
          feedback: "Geschulte Ehrenamtliche leisten Gesellschaft und schenken Angehörigen Zeit.",
        },
        {
          text: "Die Pflege zu Hause geht nicht mehr, ein Krankenhaus ist nicht nötig, und Hilde wird nur noch kurze Zeit leben.",
          target: 2,
          feedback: "Ein Hospiz ist für diese Zeit gemacht. Weil Plätze knapp sein können, lohnt sich frühes Fragen.",
        },
        {
          text: "Hilde ist in der Nacht zu Hause gestorben, ruhig und von allen erwartet.",
          target: 3,
          feedback: "Eine Ärztin oder ein Arzt muss den Tod bescheinigen. Vorher ist Zeit, sich zu setzen und Abschied zu nehmen.",
        },
        {
          text: "Eine Freundin lebt im Pflegeheim und wünscht sich in der letzten Zeit jemanden, der vorliest und zuhört.",
          target: 1,
          feedback: "Hospizdienste kommen auch ins Pflegeheim.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renate hat morgen ein Gespräch mit der Hausärztin. Schreib vier Fragen auf, die Renate und Hilde stellen, damit die nächsten Wochen vorbereitet sind.",
        hints: [
          "Was wünscht sich Hilde, und was macht Hilde Angst?",
          "Welche Beschwerden können kommen, und was hilft dagegen?",
          "Wen ruft Renate nachts an?",
        ],
        model:
          "Hilde fragt zuerst: „Werde ich Schmerzen haben, und was tun Sie dagegen?“ Dann: „Kann ich zu Hause bleiben, und was brauchen wir dafür?“ Renate fragt: „Ist es Zeit für ein SAPV-Team, und stellen Sie die Verordnung aus?“ Und: „Wen rufe ich nachts um drei an, wenn Hilde unruhig wird oder schlecht Luft bekommt?“ Die Antworten schreibt Renate mit. Hildes Patientenverfügung liegt auf dem Tisch, damit alle dasselbe wissen.",
        criteria: [
          "Hilde kommt selbst zu Wort.",
          "Eine Frage klärt, wer Beschwerden zu Hause lindert.",
          "Eine Frage klärt, wer nachts erreichbar ist.",
        ],
      },
      2: {
        prompt:
          "Hilde ist am Freitagabend zu Hause gestorben, wie es alle erwartet hatten. Schreib für Renate einen Plan bis Dienstag: Was geschieht noch am Abend, was am Wochenende, was am Montag und Dienstag? Und was darf warten?",
        hints: [
          "Was muss als Erstes geschehen, und was ist nur gefühlt eilig?",
          "Welche Papiere werden gebraucht, und wer hilft beim Suchen?",
          "Wer ist bei Renate?",
        ],
        model:
          "Am Abend ruft Renate den Bereitschaftsdienst an, damit der Tod bescheinigt wird, und danach die Nachbarin und Hildes beste Freundin. Sie sitzen zusammen und nehmen Abschied. Am Samstagvormittag sucht Renate Ausweis, Geburtsurkunde, eine mögliche Verfügung zur Bestattung und das Testament. Dann ruft Renate zwei Bestattungsunternehmen an, lässt sich die Preise schriftlich schicken und beauftragt noch am Samstag eines davon. Renate fragt, bis wann Hilde überführt sein muss und wer den Tod beim Standesamt anzeigt. Am Montag bestellt Renate mehrere Sterbeurkunden und gibt das Testament beim Nachlassgericht ab. Am Dienstag informiert Renate Krankenkasse und Rentenversicherung und prüft, ob es Schulden gibt, denn dann eilt eine Beratung zum Erbe. Der Blumenschmuck darf warten, und aus der Wohnung nimmt niemand etwas mit, bis feststeht, wer erbt. Die Freundin schläft bis Sonntag bei Renate.",
        criteria: [
          "Zuerst kommen Bescheinigung und Abschied.",
          "Das Bestattungsunternehmen ist schon am Samstag beauftragt, Standesamt und Testament haben einen Platz im Plan.",
          "Es steht dabei, was warten darf und wer Renate zur Seite steht.",
        ],
      },
    },
  },
];
