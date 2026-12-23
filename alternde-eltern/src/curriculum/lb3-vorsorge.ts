import { R } from "../data/rechtsstand";
import type { Lesson } from "../model/types";
import { safety } from "./safety";

/** Lernbereich 3 · Vorsorge und Ordnung (concept, section 5.3). Hints on the law as of the date in `rechtsstand.ts`. */
export const LB3_LESSONS: readonly Lesson[] = [
  {
    id: "vollmacht-und-betreuung",
    lb: 3,
    title: "Wer darf entscheiden?",
    subtitle: "Vollmacht, Betreuung und Notvertretung auseinanderhalten",
    intro:
      "Walter, 84 und verwitwet, hatte einen Schlaganfall und ist nicht ansprechbar. Kim steht auf dem Klinikflur. „Haben Sie eine Vollmacht?“, fragt die Ärztin. Kim ist das einzige Kind und dachte, das reicht. Es reicht nicht.",
    paragraphs: [
      {
        text: "Volljährige entscheiden selbst, auch mit 84 und auch, wenn sie krank sind. Können sie es nicht mehr, rücken die Kinder nicht von allein nach. Kinder brauchen eine Vollmacht. Sonst bestellt, wenn nötig, ein Gericht eine Betreuung. Eine Notfallbehandlung wartet darauf nicht.",
        claims: [
          {
            statement: "Kann ein Volljähriger seine Angelegenheiten wegen Krankheit oder Behinderung nicht regeln, bestellt das Betreuungsgericht eine Betreuung. Genügt eine Vollmacht, ist sie nicht erforderlich.",
            kind: "law",
            refs: ["bgb-1814"],
          },
          {
            statement: "Eine unaufschiebbare Behandlung darf ohne Einwilligung beginnen, wenn sie dem mutmaßlichen Willen entspricht und niemand rechtzeitig zustimmen kann.",
            kind: "law",
            refs: ["bgb-630d"],
          },
        ],
      },
      {
        text: `Für Ehepaare gibt es eine Ausnahme, die Notvertretung. Eheleute und eingetragene Lebenspartner dürfen einander vertreten, wenn einer von ihnen wegen Bewusstlosigkeit oder Krankheit nicht über die eigene Behandlung entscheiden kann. Das gilt nur für Gesundheitsfragen, auch für den Vertrag mit der Klinik oder über eine eilige Reha, und höchstens ${R.notvertretungDauer}. Es gilt nicht bei Trennung, bei bekannter Ablehnung oder wenn für diese Fragen schon eine Vollmacht oder Betreuung besteht. Für Konto, Mietvertrag und Post hilft es nicht.`,
        claims: [
          {
            statement: `Die Notvertretung unter Eheleuten umfasst Gesundheitsfragen samt Behandlungsverträgen und eiligen Maßnahmen der Reha und Pflege. Sie endet spätestens ${R.notvertretungDauer} nach dem ärztlich bestätigten Beginn.`,
            kind: "law",
            refs: ["bgb-1358", "bmjv-notvertretung"],
          },
          {
            statement: "Für eingetragene Lebenspartner gilt dieselbe Regel.",
            kind: "law",
            refs: ["lpartg-21"],
          },
        ],
      },
      {
        text: "Mit einer Vorsorgevollmacht bestimmt Walter selbst, wer handeln darf und wofür: Gesundheit, Geld, Wohnung, Post, Behörden. Sie gilt nur für die Bereiche, die darin stehen. Für besonders gefährliche Eingriffe und für Maßnahmen, die jemandem die Freiheit nehmen, muss sie schriftlich sein und genau das ausdrücklich nennen. Manche Banken erkennen Musterformulare nicht an. Eine eigene Bankvollmacht bei der Bank löst das.",
        claims: [
          {
            statement: "Für gefährliche Eingriffe, Unterbringung und freiheitsentziehende Maßnahmen muss die Vollmacht schriftlich erteilt sein und diese Maßnahmen ausdrücklich umfassen.",
            kind: "law",
            refs: ["bgb-1820"],
          },
          {
            statement: "Weil manche Banken gängige Musterformulare nicht akzeptieren, ist eine gesonderte Bankvollmacht ratsam.",
            kind: "recommendation",
            refs: ["vz-vollmacht"],
          },
        ],
      },
      {
        text: `Meistens genügt die Unterschrift. Soll die Vollmacht auch für ein Haus oder ein Grundstück gelten, muss sie öffentlich beglaubigt sein. Auch sonst räumt eine Beglaubigung Zweifel an der Unterschrift aus. Die Betreuungsbehörde nimmt dafür nach Bundesrecht ${R.beglaubigung}, die Länder können davon abweichen. Für ein Darlehen braucht es praktisch ein Notariat. Wichtiger als der Stempel ist das Vertrauen: Eine Vollmacht lässt sich missbrauchen. Wer mehrere Kinder hat, spricht am besten mit allen darüber, wer was übernimmt.`,
        claims: [
          {
            statement: `Die Betreuungsbehörde darf Unterschriften unter Vorsorgevollmachten und Betreuungsverfügungen öffentlich beglaubigen. Je Beglaubigung fallen ${R.beglaubigung} an, sofern das Land nichts anderes regelt.`,
            kind: "law",
            refs: ["btog-7"],
          },
          {
            statement: "Für Eintragungen im Grundbuch müssen Erklärungen in öffentlicher oder öffentlich beglaubigter Form nachgewiesen werden. Das gilt auch für die Vollmacht.",
            kind: "law",
            refs: ["gbo-29", "vz-vollmacht"],
          },
          {
            statement: "Eine Vollmacht für ein Verbraucherdarlehen muss bereits die Angaben des Vertrags enthalten, es sei denn, sie ist notariell beurkundet.",
            kind: "law",
            refs: ["bgb-492", "vz-vollmacht"],
          },
          {
            statement: "Eine Vollmacht setzt volles Vertrauen voraus, denn sie kann missbraucht werden.",
            kind: "recommendation",
            refs: ["vz-vollmacht", "polizei-vollmacht"],
          },
        ],
      },
      {
        text: "Fehlt eine Person, der Walter so weit vertraut, hilft eine Betreuungsverfügung. Darin steht, wen das Gericht zur Betreuung bestellen soll und wen auf keinen Fall. Das Gericht folgt diesem Wunsch, wenn die Person geeignet ist. Auch eine bestellte Betreuung ist kein Vormund: Sie richtet sich grundsätzlich nach den Wünschen der betreuten Person. Und gegen den freien Willen eines Menschen darf gar keine Betreuung eingerichtet werden.",
        claims: [
          {
            statement: "Das Gericht entspricht dem Wunsch nach einer bestimmten Person, es sei denn, sie ist nicht geeignet.",
            kind: "law",
            refs: ["bgb-1816"],
          },
          {
            statement: "Betreuende richten sich grundsätzlich nach den Wünschen der betreuten Person. Ausnahmen gibt es etwa, wenn sie sich krankheitsbedingt erheblich gefährden würde.",
            kind: "law",
            refs: ["bgb-1821"],
          },
          {
            statement: "Gegen den freien Willen eines Volljährigen darf keine Betreuung bestellt werden.",
            kind: "law",
            refs: ["bgb-1814"],
          },
        ],
      },
      {
        text: "Manches darf niemand allein entscheiden, auch nicht mit Vollmacht. Sollen Gurte, Bettgitter oder dämpfende Medikamente jemandem in Klinik oder Heim über längere Zeit oder regelmäßig die Freiheit nehmen, muss das Betreuungsgericht zustimmen. Zustimmen muss es auch bei Eingriffen mit begründeter Lebensgefahr, wenn sich Ärztin und Vertretung über den Willen der Person nicht einig sind.",
        claims: [
          {
            statement: "Länger dauernde oder regelmäßige freiheitsentziehende Maßnahmen in Klinik oder Heim brauchen die Genehmigung des Betreuungsgerichts, auch wenn eine bevollmächtigte Person zustimmt.",
            kind: "law",
            refs: ["bgb-1831"],
          },
          {
            statement: "Besonders gefährliche Eingriffe und ihr Unterlassen brauchen eine Genehmigung, wenn sich Vertretung und Ärztin oder Arzt über den Willen nicht einig sind.",
            kind: "law",
            refs: ["bgb-1829"],
          },
        ],
      },
    ],
    takeaway:
      "Kinder brauchen eine Vollmacht. Eheleute dürfen einander nur in Gesundheitsfragen und nur befristet vertreten. Ohne Vollmacht entscheidet ein Gericht, wer betreut. Eine Notfallbehandlung wartet auf nichts davon.",
    safetyNotes: safety("sudden", "restraint"),
    safetyFirst: true,
    figureId: "who-decides",
    lab: "care-compass",
    quiz: {
      question: "Walter, verwitwet, ist nach einem Schlaganfall nicht ansprechbar. Eine Vollmacht gibt es nicht. Wer entscheidet über die geplante Reha?",
      answer: "Niemand aus der Familie von selbst. Das Gericht bestellt dafür eine Betreuung.",
      wrong: [
        "Kim als einziges Kind, denn bei Krankheit rücken nahe Verwandte nach.",
        "Die Klinik allein, denn ohne Vollmacht entscheidet das ärztliche Team über alles.",
      ],
      explanation:
        "Kinder haben kein automatisches Vertretungsrecht, und die Notvertretung gibt es nur unter Eheleuten und eingetragenen Lebenspartnern. Das Gericht kann Kim als Betreuung bestellen, wenn Kim geeignet ist.",
    },
    workshop: {
      kind: "classify",
      title: "Wer ist am Zug?",
      instruction: "Ordne jeder Lage zu, wer rechtlich entscheidet.",
      categories: ["Die Person selbst", "Die bevollmächtigte Person", "Der Ehepartner in Notvertretung", "Eine Betreuung, die das Gericht bestellt"],
      entries: [
        {
          text: "Gerda ist im Kopf klar und lehnt eine Operation ab. Alex ist dagegen.",
          target: 0,
          feedback: "Wer einwilligen kann, entscheidet selbst. Alex darf fragen und bitten, mehr nicht.",
        },
        {
          text: "Walter ist bewusstlos. Kim hat eine Vollmacht für Gesundheitsfragen.",
          target: 1,
          feedback: "Die Vollmacht deckt den Bereich ab. Kim entscheidet so, wie Walter es wollte.",
        },
        {
          text: "Ayşe ist bewusstlos und hat keine Vollmacht erteilt. Es geht um eine Untersuchung. Mehmet und Ayşe leben zusammen.",
          target: 2,
          feedback: "Unter Eheleuten greift die Notvertretung, solange nichts dagegenspricht.",
        },
        {
          text: "Walter kann dauerhaft nichts mehr regeln. Eine Vollmacht gibt es nicht.",
          target: 3,
          feedback: "Walter ist verwitwet. Kim wird nicht von selbst zuständig, kann dem Gericht aber die eigene Hilfe anbieten.",
        },
        {
          text: "Mehmet kann dauerhaft nichts mehr regeln. Ohne Vollmacht soll nun der Mietvertrag gekündigt werden.",
          target: 3,
          feedback: "Die Notvertretung von Ayşe gilt nur für Gesundheitsfragen. Für die Wohnung braucht es eine Betreuung.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Toni sagt: „Wir brauchen keinen Papierkram. Im Notfall darf ich doch für Mama und Papa entscheiden.“ Erkläre Toni, was daran nicht stimmt und was Toni den Eltern vorschlagen kann.",
        hints: [
          "Wer darf ohne Vollmacht handeln, und wie weit?",
          "Was passiert im Notfall trotzdem sofort?",
          "Was gehört in eine Vollmacht hinein?",
        ],
        model:
          "Toni darf ohne Vollmacht nicht für die Eltern entscheiden. Ayşe und Mehmet dürfen einander vertreten, aber nur in Gesundheitsfragen und nur befristet. Behandelt wird im Notfall trotzdem sofort. Danach fehlt aber jemand, der das Konto, die Wohnung oder einen Heimvertrag regeln darf. Toni kann vorschlagen, dass beide je eine Vollmacht schreiben, solange sie es selbst können, die Bereiche genau nennen und mit der Bank eine Bankvollmacht klären.",
        criteria: [
          "Du sagst klar, dass Kinder kein automatisches Vertretungsrecht haben.",
          "Du nennst eine Grenze der Notvertretung unter Eheleuten.",
          "Du schlägst eine Vollmacht vor, die die Eltern selbst erteilen.",
        ],
      },
      2: {
        prompt:
          "Alex und der Bruder von Alex streiten: Der Bruder will, dass Gerda „endlich unter Betreuung gestellt“ wird, weil Gerda Geld für Reisen ausgibt. Gerda ist klar im Kopf und sagt Nein. Wie ordnest du das ein?",
        hints: [
          "Was gilt für Entscheidungen, die anderen unvernünftig vorkommen?",
          "Was sagt das Gesetz zu einer Betreuung gegen den freien Willen?",
          "Welches Gespräch könnte weiterhelfen?",
        ],
        model:
          "Gerda darf das eigene Geld für Reisen ausgeben, auch wenn die Kinder es anders sehen. Gegen den freien Willen darf ein Gericht keine Betreuung bestellen. Anders wäre es, wenn Gerda wegen einer Krankheit den eigenen Willen nicht mehr frei bilden könnte; das prüft das Gericht und nicht der Bruder. Sinnvoller ist ein Gespräch: Wovor hat der Bruder Angst, und wem würde Gerda eine Vollmacht geben, falls es später nötig wird?",
        criteria: [
          "Du achtest Gerdas Recht, selbst zu entscheiden.",
          "Du nennst den freien Willen als Grenze für die Betreuung.",
          "Du schlägst einen Schritt vor, der ohne Zwang auskommt.",
        ],
      },
    },
  },
  {
    id: "patientenverfuegung-wuensche",
    lb: 3,
    title: "Was soll geschehen?",
    subtitle: "Patientenverfügung, Behandlungswünsche und das Gespräch dazu",
    intro:
      "„An Schläuche will ich nicht“, sagt Gerda beim Abwasch. Alex nickt. Was wäre, wenn Alex das eines Tages einer Ärztin erklären müsste? Gilt es auch für zwei Tage Beatmung nach einer Operation? Ein Satz beim Abwasch beantwortet das nicht.",
    paragraphs: [
      {
        text: "Eine Patientenverfügung ist eine schriftliche Anweisung für den Fall, dass jemand nicht mehr selbst einwilligen kann. Verfassen kann sie jede volljährige Person, die versteht, worum es geht. Eine eigenhändige Unterschrift genügt, beglaubigt werden muss sie dann nicht. Niemand darf dazu gezwungen werden, auch nicht für einen Heimplatz. Widerrufen lässt sie sich jederzeit, auch mündlich.",
        claims: [
          {
            statement: "Eine Patientenverfügung ist schriftlich, jederzeit formlos widerrufbar und darf nicht zur Bedingung für einen Vertrag gemacht werden.",
            kind: "law",
            refs: ["bgb-1827"],
          },
          {
            statement: "Bei eigenhändiger Unterschrift ist keine Beglaubigung nötig.",
            kind: "recommendation",
            refs: ["iqwig-verfuegung"],
          },
        ],
      },
      {
        text: "Sie wirkt nur, wenn sie zur Lage passt. Deshalb braucht sie zwei Angaben: In welcher Situation soll sie gelten? Und welche Behandlung ist dann gewünscht oder nicht? „Keine Schläuche“ lässt beides offen. „Wenn ich dauerhaft bewusstlos bin und nach ärztlicher Einschätzung nicht mehr aufwachen werde, möchte ich nicht künstlich beatmet werden“ sagt beides.",
        claims: [
          {
            statement: "Geprüft wird, ob die Festlegungen auf die aktuelle Lebens- und Behandlungssituation zutreffen. Dann ist der Wille umzusetzen.",
            kind: "law",
            refs: ["bgb-1827"],
          },
          {
            statement: "Situationen und gewünschte oder abgelehnte Maßnahmen sollen möglichst genau beschrieben sein.",
            kind: "recommendation",
            refs: ["iqwig-verfuegung", "gb-verfuegung"],
          },
        ],
      },
      {
        text: "Jemand muss die Verfügung vertreten. Das ist die bevollmächtigte Person oder die Betreuung. Fehlt eine Verfügung oder passt sie nicht, zählen Behandlungswünsche und der mutmaßliche Wille: frühere Sätze, Überzeugungen, Werte. Die Frage lautet dann „Was hätte Gerda gewollt?“ und nicht „Was würde ich wollen?“. Nahe Angehörige sollen sich dazu äußern können, wenn dafür Zeit ist.",
        claims: [
          {
            statement: "Ohne passende Patientenverfügung entscheiden Betreuende und Bevollmächtigte nach Behandlungswünschen oder mutmaßlichem Willen, gestützt auf konkrete Anhaltspunkte.",
            kind: "law",
            refs: ["bgb-1827"],
          },
          {
            statement: "Nahe Angehörige und Vertrauenspersonen sollen Gelegenheit zur Äußerung bekommen, sofern das ohne erhebliche Verzögerung möglich ist.",
            kind: "law",
            refs: ["bgb-1828"],
          },
        ],
      },
      {
        text: "Verlass dich nicht aufs Erraten. In gedachten Krankheitslagen trafen Angehörige die Behandlungswünsche in rund zwei Dritteln der Fälle, in einem Drittel lagen sie daneben. Frühere Gespräche allein verbesserten das in diesen Studien nicht. Redet deshalb konkret, schreibt auf, was dabei herauskommt, und fragt auch: Was macht für dich einen guten Tag aus?",
        claims: [
          {
            statement: "Angehörige sagten Behandlungswünsche in 68 % der Fälle richtig voraus. Frühere Gespräche verbesserten die Trefferquote nicht.",
            kind: "association",
            refs: ["shalowitz-2006", "bryant-2013"],
          },
        ],
      },
      {
        text: "Hilft das Planen? Die Belege sind gemischt. In einem Krankenhaus in Australien waren mit begleiteten Gesprächen die Wünsche bei 25 von 29 Verstorbenen bekannt und befolgt, ohne Begleitung bei 8 von 27. In 44 deutschen Pflegeheimen zeigte ein Planungsprogramm dagegen keinen messbaren Unterschied. Es kam dort aber auch nicht genügend an, unter anderem wegen der Pandemie. Eine Verfügung ist also keine Garantie. Sie macht aber den Willen sichtbar.",
        claims: [
          {
            statement: "Mit begleiteter Vorausplanung waren die Wünsche bei 86 % der Verstorbenen bekannt und befolgt, ohne bei 30 % (56 Verstorbene, eine Klinik).",
            kind: "experiment",
            refs: ["detering-2010"],
          },
          {
            statement: "In 44 deutschen Pflegeheimen unterschied sich die Behandlung nach den Wünschen mit und ohne Programm nicht messbar.",
            kind: "experiment",
            refs: ["goetze-2025"],
          },
        ],
      },
      {
        text: "Eine Verfügung gilt unbegrenzt, sie sollte aber ab und zu neu gelesen werden, etwa nach einer Diagnose. Ein Kärtchen im Portemonnaie sagt, wo sie liegt. Beim Schreiben helfen die Hausarztpraxis, Verbraucherzentralen und Hospizdienste. Textbausteine gibt es kostenlos beim Bundesministerium der Justiz.",
        claims: [
          {
            statement: "Die Verfügung gilt unbegrenzt. Sie regelmäßig zu prüfen und ihren Aufbewahrungsort zu notieren ist sinnvoll.",
            kind: "recommendation",
            refs: ["iqwig-verfuegung", "bmjv-verfuegung"],
          },
        ],
      },
    ],
    takeaway:
      "Die Vollmacht klärt, wer entscheidet. Die Patientenverfügung sagt, was gewünscht ist: in welcher Lage und bei welcher Behandlung. Redet darüber, schreibt es auf und lest es ab und zu neu.",
    safetyNotes: safety("sudden", "lifeWeary"),
    safetyFirst: true,
    figureId: "situation-match",
    quiz: {
      question: "In Gerdas Patientenverfügung steht nur: „Keine Schläuche.“ Warum ist das ein Problem?",
      answer: "Es bleibt offen, in welcher Lage und für welche Behandlung der Satz gelten soll.",
      wrong: [
        "Eine Patientenverfügung gilt erst, wenn ein Notariat die Unterschrift bestätigt hat.",
        "So ein Satz gilt nur ein Jahr lang und muss danach neu geschrieben werden.",
      ],
      explanation:
        "Bindend ist, was auf die aktuelle Situation zutrifft. Bei „Schläuchen“ könnte eine Infusion, eine Magensonde oder eine Beatmung gemeint sein. Eine Beglaubigung ist bei eigenhändiger Unterschrift nicht nötig, und ein Ablaufdatum gibt es nicht.",
    },
    workshop: {
      kind: "classify",
      title: "Passt die Verfügung zur Lage?",
      instruction:
        "Gerda hat geschrieben: „Wenn ich dauerhaft bewusstlos bin und nach ärztlicher Einschätzung nicht mehr aufwachen werde, möchte ich nicht künstlich beatmet werden.“ Ordne jede Lage zu.",
      categories: ["Trifft zu: umsetzen", "Trifft nicht zu: Gerdas Willen ermitteln", "Gerda entscheidet selbst"],
      entries: [
        {
          text: "Gerda ist seit Monaten bewusstlos. Fachleute sehen keine Aussicht auf ein Erwachen. Nun soll eine Beatmung beginnen.",
          target: 0,
          feedback: "Situation und Behandlung stimmen mit dem Text überein.",
        },
        {
          text: "Gerda ist nach einem Unfall in Narkose. Die Ärztin rechnet damit, dass Gerda nach zwei Tagen Beatmung aufwacht.",
          target: 1,
          feedback: "Die Bewusstlosigkeit ist nicht dauerhaft. Der Text gilt für diese Lage nicht.",
        },
        {
          text: "Gerda ist wach und klar. Die Ärztin schlägt eine Beatmung vor.",
          target: 2,
          feedback: "Wer einwilligen kann, wird selbst gefragt. Die Verfügung bleibt in der Mappe.",
        },
        {
          text: "Gerda ist wach, klar und sagt: „Das Papier gilt nicht mehr. Ich will beatmet werden.“",
          target: 2,
          feedback: "Der Widerruf ist jederzeit möglich, auch mündlich.",
        },
        {
          text: "Gerda ist dauerhaft bewusstlos, ohne Aussicht auf ein Erwachen. Es geht um eine Dialyse, davon steht nichts im Text.",
          target: 1,
          feedback: "Die Situation passt, die Behandlung nicht. Der Text ist trotzdem ein wichtiger Anhaltspunkt für das, was Gerda wollte.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Mehmet will eine Patientenverfügung schreiben und beginnt: „Ich will keine unnötige Quälerei.“ Hilf mit zwei Rückfragen und mach aus dem Satz ein Beispiel, das Situation und Behandlung nennt.",
        hints: [
          "Welche Lage meint Mehmet?",
          "Welche Behandlung wäre dann „Quälerei“?",
          "Wer kann beim Formulieren fachlich helfen?",
        ],
        model:
          "Ich frage: „An welche Situation denkst du?“ und „Welche Behandlung würdest du dann ablehnen, und was soll trotzdem geschehen?“ Daraus könnte werden: „Wenn ich mich nach ärztlicher Einschätzung unabwendbar im Sterben befinde, möchte ich keine Wiederbelebung. Schmerzen und Atemnot sollen behandelt werden.“ Ob das wirklich Mehmets Wille ist, klärt Mehmet in Ruhe, am besten mit der Hausärztin.",
        criteria: [
          "Du fragst nach der Situation.",
          "Du fragst nach der Behandlung.",
          "Dein Beispielsatz nennt beides, und Mehmet entscheidet.",
        ],
      },
      2: {
        prompt:
          "Im Krankenhaus sagt eine Pflegekraft zu Kim, Kim hat eine Vollmacht: „Ihr Vater hat nichts aufgeschrieben. Was wollen Sie denn?“ Wie kann Kim antworten, und worauf stützt sich die Entscheidung?",
        hints: [
          "Um wessen Willen geht es?",
          "Welche früheren Sätze oder Erlebnisse kennt Kim?",
          "Wer kann noch etwas dazu sagen?",
        ],
        model:
          "Kim kann sagen: „Es geht nicht darum, was ich will, sondern was mein Vater wollen würde.“ Dann nennt Kim Anhaltspunkte: Nach dem Tod eines Freundes hat Walter gesagt: „So lange möchte ich nicht an Geräten liegen.“ Und zu Hause zu sein war Walter immer wichtig. Kim fragt auch Walters Schwester und den Hausarzt. Im Gespräch mit der Ärztin klären sie, was medizinisch sinnvoll ist und was dazu passt.",
        criteria: [
          "Du stellst Walters mutmaßlichen Willen in den Mittelpunkt.",
          "Du nennst konkrete Anhaltspunkte wie frühere Äußerungen.",
          "Du beziehst andere nahe Menschen oder das ärztliche Gespräch ein.",
        ],
      },
    },
  },
  {
    id: "notfallmappe-digital",
    lb: 3,
    title: "Die Mappe für fünf Minuten",
    subtitle: "Medikationsplan, Kontakte, Papiere und digitale Konten griffbereit",
    intro:
      "Samstagabend, der Rettungsdienst steht bei Ayşe im Flur. „Welche Medikamente nehmen Sie?“ Mehmet sucht in drei Schubladen, Toni telefoniert vom Dienst aus. Eine dünne Mappe hätte die Frage in einer Minute beantwortet.",
    paragraphs: [
      {
        text: "Die Mappe ist für fremde Menschen in Eile gedacht. Nach vorn gehören: Telefonnummern von Angehörigen und Praxen, Krankheiten, Allergien und Implantate, der aktuelle Medikationsplan, dazu eine Kopie von Vollmacht und Patientenverfügung mit dem Fundort der Originale. Steuerbescheide und Fotos bleiben woanders.",
        claims: [
          {
            statement: "Ins Krankenhaus gehören Kontaktadressen von Angehörigen und Praxen sowie gegebenenfalls Patientenverfügung und Vorsorgevollmacht.",
            kind: "recommendation",
            refs: ["gb-krankenhaus"],
          },
          {
            statement: "Im Notfall sind Angaben zu Erkrankungen, Medikamenten, Unverträglichkeiten und Implantaten entscheidend.",
            kind: "recommendation",
            refs: ["gb-notfalldaten"],
          },
        ],
      },
      {
        text: `Das wichtigste Blatt ist der Medikationsplan. Gesetzlich Versicherte haben Anspruch darauf, wenn sie mindestens ${R.medikationsplan} verordnete Medikamente, die im ganzen Körper wirken, gleichzeitig nehmen, und das mindestens ${R.medikationsplanDauer} lang. Hinein gehört auch, was ohne Rezept gekauft wurde, vom Schmerzmittel bis zum Johanniskraut. Die Praxis hält ihn aktuell, die Apotheke ergänzt ihn auf Wunsch. Prüf das Datum: Ein alter Plan führt in die Irre.`,
        claims: [
          {
            statement: `Wer mindestens ${R.medikationsplan} verordnete, im ganzen Körper wirkende Arzneimittel gleichzeitig und mindestens ${R.medikationsplanDauer} lang anwendet, hat Anspruch auf einen Medikationsplan. Auch Mittel ohne Verordnung gehören hinein.`,
            kind: "law",
            refs: ["sgb5-31a", "kbv-medikationsplan"],
          },
        ],
      },
      {
        text: "Vieles geht auch elektronisch. Notfalldaten kann die Praxis auf Wunsch auf der Gesundheitskarte speichern, und Rettungskräfte können sie im Notfall lesen. Auch der Fundort von Vollmacht und Patientenverfügung lässt sich dort eintragen. In der elektronischen Patientenakte liegen Arztbriefe und Befunde. Beides ist freiwillig. Die Mappe aus Papier ersetzt es noch nicht, denn sie hilft auch ohne Lesegerät.",
        claims: [
          {
            statement: "Notfalldaten auf der Gesundheitskarte sind freiwillig. Fachkräfte dürfen sie im Notfall lesen, und der Aufbewahrungsort wichtiger Dokumente lässt sich hinterlegen.",
            kind: "recommendation",
            refs: ["gb-notfalldaten"],
          },
          {
            statement: "In der elektronischen Patientenakte lassen sich Befunde, Arztbriefe und Angaben zu Medikamenten speichern. Ihre Nutzung ist freiwillig.",
            kind: "recommendation",
            refs: ["gb-epa"],
          },
        ],
      },
      {
        text: "Das Original der Vollmacht muss zu Hause auffindbar sein, und die bevollmächtigte Person muss wissen, wo. Das Zentrale Vorsorgeregister verwahrt keine Originale. Es hilft Gerichten sowie Ärztinnen und Ärzten herauszufinden, ob es eine Vollmacht gibt und wer sie hat. Erfährst du, dass ein Gericht eine Betreuung prüft, und du hast eine Vollmacht in der Schublade, musst du das Gericht unverzüglich informieren.",
        claims: [
          {
            statement: "Das Zentrale Vorsorgeregister ersetzt die Vollmacht nicht und verwahrt keine Originale. Betreuungsgerichte sowie behandelnde Ärztinnen und Ärzte können darin suchen.",
            kind: "recommendation",
            refs: ["zvr-irrtuemer", "zvr-privat"],
          },
          {
            statement: "Wer eine Vollmacht besitzt und von einem Betreuungsverfahren erfährt, muss das Betreuungsgericht unverzüglich unterrichten.",
            kind: "law",
            refs: ["bgb-1820"],
          },
        ],
      },
      {
        text: "Denk an die digitalen Konten: E-Mail, Krankenkasse, Strom, Telefon, Fotos. Eine Liste mit Zugängen gehört an einen sicheren Ort, nicht vorn in die Mappe. In die Mappe kommt nur, wo die Liste liegt. Beim Konto ist es anders: Fragt die Bank, wie eine bevollmächtigte Person einen eigenen Zugang bekommt. Zugangsdaten weiterzugeben kann Ärger mit der Bank bringen und reicht wegen des zweiten Faktors oft gar nicht aus. Auch nach einem Todesfall hilft die Liste: Dann kümmern sich die Erben um laufende Verträge.",
        claims: [
          {
            statement: "Eine Vollmacht für digitale Angelegenheiten und eine sicher aufbewahrte Kontenliste helfen der Vertrauensperson.",
            kind: "recommendation",
            refs: ["vz-digital"],
          },
          {
            statement: "Mit dem Tod geht das Vermögen als Ganzes auf die Erben über. Viele Verträge laufen weiter, bis sie jemand kündigt.",
            kind: "law",
            refs: ["bgb-1922", "vz-digital"],
          },
        ],
      },
      {
        text: "Die Mappe gehört deinen Eltern. Sie entscheiden, was hineinkommt und wer sie öffnen darf. Einigt euch auf einen festen Platz, den auch die Nachbarin findet, und auf einen Termin zum Durchsehen, etwa die Zeitumstellung. Unvollständige Angaben helfen im Notfall wenig.",
        claims: [
          {
            statement: "Notfallangaben sollen vollständig und aktuell sein, damit sie im Ernstfall nützen.",
            kind: "recommendation",
            refs: ["gb-notfalldaten"],
          },
        ],
      },
    ],
    takeaway:
      "Eine dünne Mappe am festen Platz: Kontakte, Krankheiten, aktueller Medikationsplan, Fundort der Originale. Zugänge und Originale liegen sicher, die Vertrauensperson weiß wo. Zweimal im Jahr durchsehen.",
    safetyNotes: safety("sudden", "shockCall", "medicines"),
    safetyFirst: true,
    figureId: "folder-layers",
    quiz: {
      question: "Welche Mappe hilft dem Rettungsdienst am meisten?",
      answer: "Eine dünne Mappe am festen Platz mit aktuellem Medikationsplan und Telefonnummern.",
      wrong: [
        "Ein dicker Ordner im Schließfach mit allen Originalen, Kontoauszügen und Passwörtern.",
        "Eine Sammlung im gesperrten Handy mit Fotos von Arztbriefen und Rezepten.",
      ],
      explanation:
        "Im Notfall zählen Minuten. Ein Schließfach ist am Wochenende zu, ein gesperrtes Handy bleibt gesperrt. Kontakte und Medikamente beantworten die ersten Fragen.",
    },
    workshop: {
      kind: "classify",
      title: "Die Mappe packen",
      instruction: "Entscheide für jedes Stück, wohin es gehört.",
      categories: ["Vorn in die Mappe", "Sicher aufbewahren, Fundort notieren", "Gehört nicht hinein"],
      entries: [
        {
          text: "Medikationsplan vom letzten Praxisbesuch, mit Datum",
          target: 0,
          feedback: "Das Blatt, nach dem zuerst gefragt wird.",
        },
        {
          text: "Telefonnummern von Toni und der Hausarztpraxis",
          target: 0,
          feedback: "So erreicht das Team jemanden, der Ayşe kennt.",
        },
        {
          text: "Original der Vorsorgevollmacht",
          target: 1,
          feedback: "Es muss auffindbar sein, aber nicht mit jedem Rettungswagen mitfahren. In die Mappe kommt eine Kopie.",
        },
        {
          text: "Liste mit Benutzernamen und Passwörtern",
          target: 1,
          feedback: "Offen in der Mappe könnte sie jeder lesen. Notiere nur, wo sie liegt.",
        },
        {
          text: "Kopie der Patientenverfügung",
          target: 0,
          feedback: "Die Klinik sieht damit sofort, dass es eine Verfügung gibt.",
        },
        {
          text: "Medikationsplan von vor vier Jahren",
          target: 2,
          feedback: "Ein überholter Plan kann zu falschen Medikamenten führen. Weg damit.",
        },
        {
          text: "Kontoauszüge der letzten zehn Jahre",
          target: 2,
          feedback: "Im Notfall braucht sie niemand. Sie machen die Mappe dick und verraten viel.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Schreib den Inhalt einer Notfallmappe für Ayşe auf ein Blatt: fünf Angaben, dazu den Platz in der Wohnung und wer davon weiß.",
        hints: [
          "Was fragt der Rettungsdienst zuerst?",
          "Wen soll die Klinik anrufen?",
          "Was liegt sicher an einem anderen Ort?",
        ],
        model:
          "Vorn liegen: 1. Telefonnummern von Mehmet, Toni und der Hausarztpraxis, 2. Krankheiten und die Penicillin-Allergie, 3. der Medikationsplan mit Datum, 4. Kopien von Vollmacht und Patientenverfügung, 5. ein Zettel, wo die Originale und die Liste der Zugänge liegen. Die Mappe hängt innen an der Wohnungstür. Mehmet, Toni und die Nachbarin wissen Bescheid, und Ayşe hat entschieden, was hineinkommt.",
        criteria: [
          "Kontakte und ein aktueller Medikationsplan sind dabei.",
          "Du nennst einen festen Platz und wer ihn kennt.",
          "Passwörter und Originale liegen nicht offen in der Mappe.",
        ],
      },
      2: {
        prompt:
          "Walter verwaltet Strom, Telefon und Bank nur noch online. Kim wohnt 400 Kilometer entfernt. Was regeln beide jetzt, damit Kim später handeln kann, ohne Walters Passwörter zu benutzen?",
        hints: [
          "Was muss in der Vollmacht stehen?",
          "Welchen Weg bietet die Bank an?",
          "Was hilft Kim, überhaupt von den Verträgen zu wissen?",
        ],
        model:
          "Walter nennt in der Vollmacht ausdrücklich auch die digitalen Angelegenheiten. Bei der Bank fragen beide nach einer Bankvollmacht mit eigenem Zugang für Kim. Walter schreibt eine Liste aller Verträge und Konten mit Kundennummern und verwahrt die Liste an einem sicheren Platz, den Kim kennt. Alte Konten löscht Walter gleich. So kann Kim später mit der Vollmacht kündigen oder ändern, statt sich als Walter auszugeben.",
        criteria: [
          "Du nennst eine Vollmacht, die digitale Angelegenheiten umfasst.",
          "Du schlägst für die Bank einen eigenen Zugang vor.",
          "Du nennst eine Übersicht der Verträge an einem sicheren Ort.",
        ],
      },
    },
  },
  {
    id: "telefonbetrug-erkennen",
    lb: 3,
    title: "Auflegen ist erlaubt",
    subtitle: "Schockanruf, Enkeltrick und falsche Polizei",
    intro:
      "Bei Walter klingelt das Telefon. Eine Stimme schluchzt: „Papa, ich hatte einen Unfall!“ Dann übernimmt jemand, angeblich von der Polizei: 30 000 Euro Kaution, sofort, und kein Wort zu niemandem. Zur selben Zeit sitzt Kim gesund im Büro.",
    paragraphs: [
      {
        text: "Die Geschichten wechseln, das Muster bleibt: Erst kommt Angst, dann Eile, dann die Anweisung, mit niemandem zu reden, und am Ende geht es um Geld, Gold oder Schmuck. Oft sollen die Angerufenen in der Leitung bleiben, sogar auf dem Weg zur Bank. So kommt niemand zum Nachdenken oder Nachfragen.",
        claims: [
          {
            statement: "Schockanrufe erzeugen Angst und Zeitdruck und zielen auf Bargeld, Gold oder Schmuck. Betroffene werden teils bis zur Übergabe in der Leitung gehalten.",
            kind: "recommendation",
            refs: ["polizei-schockanrufe"],
          },
        ],
      },
      {
        text: `Dagegen hilft eine Regel, die immer passt: auflegen, die bekannte Nummer selbst wählen und nichts übergeben. „Bekannt“ heißt: aus dem eigenen Telefonbuch, von der Rückseite der Bankkarte oder selbst nachgeschlagen, nie aus dem Gespräch und nicht über die Rückruftaste. Denn die Nummer im Display lässt sich fälschen. Kommt dir ein Anruf verdächtig vor, melde ihn unter ${R.polizei}.`,
        claims: [
          {
            statement: `Die Polizei rät: sofort auflegen, die Person unter der bekannten Nummer anrufen, nie Geld oder Wertsachen an Unbekannte übergeben, verdächtige Anrufe unter ${R.polizei} melden.`,
            kind: "recommendation",
            refs: ["polizei-schockanrufe", "polizei-enkeltrick"],
          },
          {
            statement: "Täter können eine fremde Nummer im Display anzeigen lassen, auch die der Polizei.",
            kind: "recommendation",
            refs: ["polizei-falsche"],
          },
        ],
      },
      {
        text: "Auflegen ist nicht unhöflich. Eine echte Praxis, eine echte Bank und die echte Polizei haben nichts dagegen, wenn du auflegst und selbst zurückrufst. Echte Polizeikräfte fragen nie nach Bargeld oder Schmuck und bewahren beides auch nicht für dich auf. Wer dich am Auflegen hindern will, zeigt dir gerade, dass du auflegen solltest.",
        claims: [
          {
            statement: "Echte Polizistinnen und Polizisten fragen nie nach Bargeld oder Schmuck und verwahren keine Wertsachen.",
            kind: "recommendation",
            refs: ["polizei-falsche"],
          },
          {
            statement: "Sofort aufzulegen ist nicht unhöflich, sondern verschafft Zeit zum Durchatmen.",
            kind: "recommendation",
            refs: ["polizei-schockanrufe"],
          },
        ],
      },
      {
        text: "Sprecht darüber, bevor es klingelt. In einem Feldversuch wurden frühere Betrugsopfer vorgewarnt und zwei oder vier Wochen später zum Schein angerufen. Vorgewarnte sagten seltener klar zu. Die genau passende Warnung verlor mit der Zeit an Wirkung. Einmal warnen reicht also nicht. Übt die Rückrufregel immer wieder, am besten mit einem erfundenen Anruf am Küchentisch.",
        claims: [
          {
            statement: "Eine Vorwarnung senkte bei früheren Betrugsopfern die klare Zusage bei einem Scheinanruf. Die Wirkung der passenden Warnung ließ nach.",
            kind: "experiment",
            refs: ["scheibe-2014"],
          },
        ],
      },
      {
        text: "Ein paar Vorkehrungen machen es Betrügern schwerer. Vereinbart ein Kennwort in der Familie. Kürzt den Vornamen im Telefonbuch ab, denn ältere Vornamen verraten das Alter. Legt die Rückrufregel neben das Telefon. Auch bei Nachrichten gilt sie: „Hallo Papa, das ist meine neue Handynummer“ beantwortet ihr mit einem Anruf auf der alten Nummer.",
        claims: [
          {
            statement: "Ein Familienkennwort und ein abgekürzter oder gelöschter Vorname im Telefonbuch werden von der Polizei empfohlen.",
            kind: "recommendation",
            refs: ["polizei-schockanrufe", "polizei-enkeltrick"],
          },
          {
            statement: "Auch über Messenger geben sich Betrüger mit einer angeblich neuen Handynummer als Kinder aus.",
            kind: "recommendation",
            refs: ["polizei-enkeltrick"],
          },
        ],
      },
      {
        text: `Ist es doch passiert, zählt Tempo, nicht Schuld: sofort die ${R.polizei} und die Bank anrufen, Karten und Onlinebanking über ${R.sperrnotruf} sperren, Anzeige erstatten. Mach deinen Eltern keine Vorwürfe. Die Täter üben das jeden Tag. In US-Studien traf Finanzbetrug im Jahr rund eine von 18 älteren Personen, die geistig fit sind und zu Hause leben. Wer sich schämt, erzählt beim nächsten Mal nichts mehr.`,
        claims: [
          {
            statement: `Unter ${R.sperrnotruf} lassen sich Karten und Onlinebanking rund um die Uhr sperren.`,
            kind: "recommendation",
            refs: ["sperr-notruf"],
          },
          {
            statement: "In US-Studien wurde im Jahr rund eine von 18 geistig gesunden, zu Hause lebenden älteren Personen Opfer von Finanzbetrug.",
            kind: "association",
            refs: ["burnes-2017"],
          },
        ],
      },
    ],
    takeaway:
      `Angst, Eile, Schweigen, Geld: Dann auflegen. Die bekannte Nummer selbst wählen, nichts übergeben, ${R.polizei} anrufen. Echte Anrufer halten das aus. Übt die Regel, bevor es klingelt.`,
    safetyNotes: safety("shockCall"),
    safetyFirst: true,
    figureId: "call-script",
    lab: "call-bench",
    quiz: {
      question: "Eine Stimme sagt: „Hier ist die Polizei. Legen Sie auf keinen Fall auf.“ Was ist richtig?",
      answer: "Auflegen und die Polizei selbst über eine nachgeschlagene Nummer anrufen.",
      wrong: [
        "Dranbleiben und Dienstnummer, Namen und Rückrufnummer genau notieren.",
        "Dranbleiben, aber nur einen Teil der Wertsachen nennen und später nachfragen.",
      ],
      explanation:
        "Auflegen beendet den Druck. Eine Dienstnummer und eine Rückrufnummer aus dem Gespräch beweisen nichts, denn beides kommt von der Person am anderen Ende.",
    },
    workshop: {
      kind: "classify",
      title: "Welches Druckmittel ist das?",
      instruction: "Ordne jeden Satz aus einem Betrugsanruf dem Druckmittel zu.",
      categories: ["Angst machen", "Eile machen", "Von anderen abschirmen", "Geld oder Wertsachen fordern"],
      entries: [
        {
          text: "„Ihr Sohn hat einen Menschen totgefahren und sitzt in der Zelle.“",
          target: 0,
          feedback: "Der Schock am Anfang soll das Nachdenken ausschalten.",
        },
        {
          text: "„In zwanzig Minuten entscheidet die Richterin, danach ist es zu spät.“",
          target: 1,
          feedback: "Eine kurze Frist verhindert, dass jemand prüft oder fragt.",
        },
        {
          text: "„Bleiben Sie am Apparat, auch auf dem Weg zur Bank.“",
          target: 2,
          feedback: "Wer telefoniert, kann niemanden anrufen und niemandem davon erzählen.",
        },
        {
          text: "„Sagen Sie der Bank nichts, das Verfahren ist geheim.“",
          target: 2,
          feedback: "Ein Schweigegebot hält Menschen fern, die den Betrug erkennen würden.",
        },
        {
          text: "„Legen Sie den Schmuck in eine Tüte. Eine Kollegin holt ihn ab.“",
          target: 3,
          feedback: "Spätestens hier steht das Ziel fest. Die Polizei holt keine Wertsachen ab.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Formuliere mit Walter eine Rückrufregel in höchstens drei kurzen Sätzen, die neben das Telefon passt. Sie soll auch bei echten Anrufen richtig sein.",
        hints: [
          "Was kommt als Erstes?",
          "Woher kommt die Nummer für den Rückruf?",
          "Was gibt Walter nie heraus?",
        ],
        model:
          "„Ich lege auf. Ich rufe selbst an, mit der Nummer aus meinem Telefonbuch. Geld, Schmuck und PIN gebe ich niemandem.“ Das passt auch, wenn wirklich die Bank anruft: Dann erreicht Walter sie eben über die eigene Nummer, und es geht nichts verloren.",
        criteria: [
          "Auflegen steht am Anfang.",
          "Die Rückrufnummer stammt nicht aus dem Gespräch.",
          "Die Regel sagt, dass kein Geld und keine Wertsachen übergeben werden.",
        ],
      },
      2: {
        prompt:
          "Hilde hat gestern einem Unbekannten 4 000 Euro übergeben und erzählt es Renate erst heute, unter Tränen. Was tut Renate zuerst, was danach, und welche Sätze lässt Renate besser weg?",
        hints: [
          "Welche Stellen müssen es sofort wissen?",
          "Kennen die Täter vielleicht auch Konto oder Karte?",
          "Was braucht Hilde, damit es beim nächsten Mal früher zur Sprache kommt?",
        ],
        model:
          `Zuerst sagt Renate: „Gut, dass du es mir erzählst.“ Dann ruft Renate mit Hilde die ${R.polizei} an und danach die Bank. Hat Hilde Karte, PIN oder Zugangsdaten genannt, sperrt die ${R.sperrnotruf} Karten und Onlinebanking. Beide schreiben auf, was gesagt wurde und wie die Person aussah, für die Anzeige. „Wie konntest du nur?“ lässt Renate weg. In den nächsten Wochen üben beide die Rückrufregel, denn die Täter kennen jetzt Hildes Nummer.`,
        criteria: [
          "Du nennst Polizei und Bank als erste Schritte.",
          "Du denkst an gesperrte Karten oder Zugänge, falls Daten genannt wurden.",
          "Du vermeidest Vorwürfe und sicherst Hilde Unterstützung zu.",
        ],
      },
    },
  },
];
