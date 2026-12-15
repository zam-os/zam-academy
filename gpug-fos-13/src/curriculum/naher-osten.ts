import type { Lesson } from "../model/types";

export const NAHER_OSTEN: Lesson[] = [
  {
    id: "nahost-wurzeln-weichenstellungen",
    stage: "3.1",
    lb: "3.1",
    title: "Wurzeln und Weichenstellungen des Nahostkonflikts",
    period: "spätes 19. Jahrhundert – 1947",
    intro:
      "Der Nahostkonflikt ist kein jahrtausendealter Religionskrieg, sondern ein moderner politischer Konflikt um Land, Selbstbestimmung und Sicherheit mit Wurzeln im 19. und frühen 20. Jahrhundert.",
    paragraphs: [
      "Im späten 19. Jahrhundert gehörte Palästina zum zerfallenden Osmanischen Reich und war mehrheitlich von arabischen Muslimen, Christen sowie einer kleineren jüdischen Gemeinschaft bewohnt. Zwei moderne Nationalbewegungen erhoben zunehmend Anspruch auf dasselbe Land: Als Reaktion auf jahrhundertelange Diskriminierung und wachsenden Antisemitismus in Europa entstand der politische Zionismus (programmatisch formuliert von Theodor Herzl 1896), der eine gesicherte Heimstätte für das jüdische Volk anstrebte. Zugleich entwickelte sich in der arabischen Bevölkerung ein eigener arabischer Nationalismus bzw. Panarabismus, der nach Unabhängigkeit von osmanischer und europäischer Fremdherrschaft strebte.",
      "Während des Ersten Weltkriegs traf Großbritannien widersprüchliche politische Weichenstellungen: In der Hussein-McMahon-Korrespondenz (1915/16) stellte London den Arabern für ihren Aufstand gegen das Osmanische Reich Unabhängigkeit in Aussicht; im geheimen Sykes-Picot-Abkommen (1916) teilten Großbritannien und Frankreich den Nahen Osten jedoch in eigene Interessensphären auf; und in der Balfour-Deklaration (2. November 1917) erklärte Großbritannien sein Wohlwollen für die Errichtung einer „nationalen Heimstätte für das jüdische Volk“ in Palästina bei Wahrung der bürgerlichen und religiösen Rechte der bestehenden nichtjüdischen Gemeinschaften.",
      "Nach dem Krieg übertrug der Völkerbund Großbritannien 1922 das Mandat über Palästina. Mit zunehmender jüdischer Einwanderung – in den 1930er-Jahren dramatisch verstärkt durch die Flucht vor der nationalsozialistischen Verfolgung und später der Schoa – verschärften sich Konflikte um Landkauf, politische Macht und Unabhängigkeit. Aufstände, Gewalt zwischen beiden Seiten und Angriffe auf die Mandatsmacht führten dazu, dass Großbritannien 1947 das Mandat an die neu gegründeten Vereinten Nationen zurückgab.",
    ],
    takeaway:
      "Zionismus, arabischer Nationalismus, koloniale Großmachtpolitik im Ersten Weltkrieg (Sykes-Picot, Balfour-Deklaration) und die britische Mandatszeit schufen den modernen politischen Konflikt zweier Völker um dasselbe Land.",
    sourceIds: ["avalon-sykes", "avalon-balfour", "avalon-palmanda", "bpb-nahost-apuz"],
    quiz: {
      question:
        "Warum verschärften die britischen Zusagen im Ersten Weltkrieg die Konfliktlage in Palästina dauerhaft?",
      answer:
        "Weil Großbritannien sowohl arabische Unabhängigkeitserwartungen weckte als auch koloniale Einflusszonen mit Frankreich absprach und zugleich eine jüdische Heimstätte zusagte.",
      wrong: [
        "Weil Großbritannien Palästina bereits 1917 vollständig an das Osmanische Reich zurückgab.",
        "Weil in Palästina vor 1948 weder eine arabische noch eine jüdische Bevölkerung lebte.",
      ],
      explanation:
        "Die nebeneinanderstehenden Zusagen von 1915 bis 1917 schufen unvereinbare politische Erwartungen, die Großbritannien in der Mandatszeit nicht auflösen konnte.",
    },
    workshop: {
      kind: "timeline",
      title: "Weichenstellungen vor 1948 chronologisch ordnen",
      instruction:
        "Bringe die vier historischen Stationen von den nationalen Bewegungen bis zur Übergabe an die Vereinten Nationen in die richtige Reihenfolge.",
      sourceExcerpts: [
        {
          title: "Sykes-Picot-Abkommen (1916) und Balfour-Deklaration (1917) im Vergleich",
          author: "Britische und französische Regierung",
          date: "Mai 1916 / November 1917",
          audience: "Diplomatie der Entente / jüdische und internationale Öffentlichkeit",
          text: "Während das geheime Sykes-Picot-Abkommen britische und französische Einflusszonen im Nahen Osten festlegte, stellte die veröffentlichte Balfour-Deklaration eine nationale Heimstätte für das jüdische Volk in Palästina unter britischer Schirmherrschaft in Aussicht.",
          sourceId: "avalon-sykes",
          context:
            "Beide Texte zeigen, wie stark europäische Kriegs- und Kolonialinteressen die politische Landkarte des Nahen Ostens prägten.",
          kind: "summary",
        },
      ],
      categories: [],
      entries: [
        {
          text: "Entstehung des politischen Zionismus und Aufkommen des arabischen Nationalismus im späten Osmanischen Reich (ab spätem 19. Jh.).",
          target: 0,
          feedback:
            "Zwei moderne nationale Bewegungen entwickelten konkurrierende politische Ziele im selben Raum.",
        },
        {
          text: "Geheimes Sykes-Picot-Abkommen zwischen Großbritannien und Frankreich über Interessensphären im Nahen Osten (1916).",
          target: 1,
          feedback:
            "Die koloniale Aufteilung stand in scharfem Gegensatz zu arabischen Unabhängigkeitshoffnungen.",
        },
        {
          text: "Balfour-Deklaration: Großbritannien befürwortet eine jüdische „nationale Heimstätte“ in Palästina (2. November 1917).",
          target: 2,
          feedback:
            "Die bewusst vage Formulierung wurde von beiden Seiten unterschiedlich gedeutet und blieb ein zentraler Streitpunkt.",
        },
        {
          text: "Britisches Völkerbundsmandat für Palästina scheitert an eskalierenden Konflikten; Großbritannien übergibt die Frage an die UN (1922–1947).",
          target: 3,
          feedback:
            "Die ungelösten Widersprüche der Mandatszeit mündeten 1947 in den UN-Teilungsplan.",
        },
      ],
      conclusion:
        "Nur wer diese historischen Entscheidungen kennt, versteht, warum der Konflikt von Beginn an ein moderner Streit um Territorium, Anerkennung und Selbstbestimmung war.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, warum es historisch unzutreffend ist, den Nahostkonflikt bloß als uralten religiösen Konflikt zu deuten, und nenne drei historische Ursachen aus dem 19. und frühen 20. Jahrhundert.",
        hints: [
          "Nenne Zionismus, arabischen Nationalismus sowie die Rolle von Antisemitismus/Schoa und europäischem Imperialismus.",
          "Verweise auf die widersprüchlichen britischen Zusagen (Sykes-Picot, Balfour-Deklaration) und die Mandatszeit.",
        ],
        model:
          "Den Nahostkonflikt als uralten Religionskrieg zu deuten, verkennt seinen modernen politischen Kern: Im späten 19. und frühen 20. Jahrhundert trafen zwei moderne Nationalbewegungen aufeinander – der politische Zionismus als Antwort auf europäischen Antisemitismus und der arabische Nationalismus im zerfallenden Osmanischen Reich. Durch den europäischen Imperialismus im Ersten Weltkrieg (Sykes-Picot-Abkommen, Balfour-Deklaration) und die britische Mandatszeit entstanden unvereinbare Ansprüche auf dasselbe Territorium. Religiöse Symbole spielen im Konflikt zwar eine Rolle, doch im Kern geht es um Staatlichkeit, Land, Sicherheit und Selbstbestimmung.",
        criteria: [
          "Abgrenzung von einer bloßen Religionskriegs-Deutung klar formuliert",
          "Mindestens drei historische Ursachen (Zionismus, arabischer Nationalismus, Imperialismus/Mandat) korrekt erklärt",
          "Politischen Kern (Land, Selbstbestimmung, Sicherheit) benannt",
        ],
      },
      2: {
        prompt:
          "Beurteile die historische Verantwortung europäischer Mächte – insbesondere Großbritanniens und der europäischen Verfolgungsgeschichte – für die Zuspitzung in Palästina bis 1947.",
        hints: [
          "Berücksichtige sowohl die koloniale Machtpolitik (Sykes-Picot, Mandatsverwaltung) als auch Antisemitismus und Schoa in Europa.",
          "Vermeide einseitige Schuldzuweisungen, indem du auch die Handlungsspielräume regionaler Akteure einbeziehst.",
        ],
        model:
          "Europäische Geschichte und Kolonialpolitik trugen entscheidend zur Entstehung und Zuspitzung des Konflikts bei. Zum einen zwangen europäischer Antisemitismus, Pogrome und schließlich die nationalsozialistische Vernichtungspolitik (Schoa) hunderttausende Jüdinnen und Juden zur Flucht und verliehen der Forderung nach einem eigenen Schutzstaat existentielle Dringlichkeit. Zum anderen schufen Großbritannien und Frankreich mit Sykes-Picot, Balfour-Deklaration und Mandatspolitik künstliche Grenzen und widersprüchliche Zusagen ohne demokratische Beteiligung der Bevölkerung vor Ort. Zwar handelten auch regionale Kräfte eigenständig, doch die Grundkonstellation bis 1947 ist ohne diese europäische Vorgeschichte nicht zu verstehen.",
        criteria: [
          "Bedeutung von europäischem Antisemitismus und Schoa präzise eingeordnet",
          "Rolle der britisch-französischen Kolonial- und Mandatspolitik bewertet",
          "Differenziertes Urteil ohne monokausale Vereinfachung formuliert",
        ],
      },
    },
  },
  {
    id: "nahost-staatsgruendung-kriege",
    stage: "3.1",
    lb: "3.1",
    title: "Staatsgründung Israels, Flucht und zentrale Kriege",
    period: "1947–1979",
    intro:
      "Mit der Staatsgründung Israels 1948 begann eine Serie militärischer Auseinandersetzungen mit arabischen Nachbarstaaten, die Grenzen, Fluchtbewegungen und die politische Lage im Nahen Osten tief prägten.",
    paragraphs: [
      "Am 29. November 1947 empfahl die UN-Generalversammlung mit Resolution 181 die Teilung Palästinas in einen jüdischen und einen arabischen Staat bei internationaler Verwaltung Jerusalems. Die jüdische Führung stimmte dem Plan zu, während die palästinensische Führung und die arabischen Staaten ihn ablehnten, da sie die Teilung als ungerecht empfanden. Nach dem Ende des britischen Mandats rief David Ben-Gurion am 14. Mai 1948 den Staat Israel aus. Unmittelbar darauf griffen Truppen mehrerer arabischer Nachbarstaaten an. Israel behauptete seine Existenz im Krieg 1948/49 und dehnte sein Gebiet über den UN-Plan hinaus aus; Jordanien übernahm das Westjordanland und Ost-Jerusalem, Ägypten den Gazastreifen. Über 700 000 Palästinenserinnen und Palästinenser flohen oder wurden vertrieben; zugleich verließen in den folgenden Jahren hunderttausende Jüdinnen und Juden arabische Staaten in Richtung Israel.",
      "Nach der Suezkrise von 1956 veränderte vor allem der Sechstagekrieg im Juni 1967 die Landkarte tiefgreifend: In einer hochgespannten Krise griff Israel nach ägyptischer Blockade der Straße von Tiran präventiv an und eroberte innerhalb von sechs Tagen die Sinai-Halbinsel, den Gazastreifen, das Westjordanland, Ost-Jerusalem und die syrischen Golanhöhen. Die UN-Sicherheitsratsresolution 242 forderte danach den Rückzug aus besetzten Gebieten im Rahmen eines gerechten und dauerhaften Friedens („Land für Frieden“) – doch die Besatzung im Westjordanland und der schrittweise Siedlungsbau prägen den Konflikt bis heute.",
      "Im Oktober 1973 griffen Ägypten und Syrien Israel am höchsten jüdischen Feiertag im Jom-Kippur-Krieg überraschend an. Israel konnte den Angriff nach schweren Verlusten zurückschlagen, erlebte aber eine tiefe politische Erschütterung. Gerade diese Erfahrung öffnete erstmals den Weg zu diplomatischen Verhandlungen: Unter Vermittlung der USA unterzeichneten Israels Ministerpräsident Menachem Begin und Ägyptens Präsident Anwar as-Sadat 1978 die Abkommen von Camp David und 1979 den ersten Friedensvertrag zwischen Israel und einem arabischen Staat gegen vollständige Rückgabe des Sinai.",
    ],
    takeaway:
      "UN-Teilungsplan (1947), Staatsgründung und Krieg 1948/49, der Sechstagekrieg (1967) mit Beginn der Besatzung sowie der Jom-Kippur-Krieg (1973) mit anschließendem Frieden von Camp David (1978/79) bestimmen die historische Grundstruktur des Konflikts.",
    sourceIds: ["state-israel-1948", "state-suez", "bpb-arab-konflikte", "un-charta"],
    quiz: {
      question:
        "Welche tiefgreifende territoriale und politische Folge hatte der Sechstagekrieg vom Juni 1967?",
      answer:
        "Israel eroberte Westjordanland, Ost-Jerusalem, Gazastreifen, Sinai und Golanhöhen; damit begann die lang anhaltende Besatzung palästinensischer Gebiete.",
      wrong: [
        "Die Vereinten Nationen setzten den Teilungsplan von 1947 mit zwei souveränen Staaten sofort um.",
        "Israel und alle arabischen Staaten schlossen bereits im Juli 1967 einen umfassenden Friedensvertrag.",
      ],
      explanation:
        "Der Sechstagekrieg veränderte die Kräfteverhältnisse grundlegend und brachte mehr als eine Million Palästinenserinnen und Palästinenser unter israelische Militärverwaltung.",
    },
    workshop: {
      kind: "timeline",
      title: "Zentrale Stationen 1947–1979 chronologisch ordnen",
      instruction:
        "Ordne die vier Schlüsselereignisse vom UN-Teilungsplan bis zum ägyptisch-israelischen Friedensvertrag in der richtigen Reihenfolge.",
      categories: [],
      entries: [
        {
          text: "UN-Resolution 181 schlägt die Teilung Palästinas vor; am 14. Mai 1948 wird Israel gegründet, es folgt der erste arabisch-israelische Krieg.",
          target: 0,
          feedback:
            "1947/48 entstanden zugleich der Staat Israel und das bis heute ungelöste palästinensische Flüchtlingsproblem.",
        },
        {
          text: "Im Sechstagekrieg erobert Israel Sinai, Gazastreifen, Westjordanland, Ost-Jerusalem und Golanhöhen (Juni 1967).",
          target: 1,
          feedback:
            "1967 markiert den Beginn der Besatzung von Westjordanland und Ost-Jerusalem sowie die UN-Resolution 242.",
        },
        {
          text: "Ägypten und Syrien eröffnen den Jom-Kippur-Krieg; nach schweren Kämpfen entsteht neuer diplomatischer Druck (Oktober 1973).",
          target: 2,
          feedback:
            "Der Schock von 1973 zeigte beiden Seiten die Grenzen rein militärischer Sicherheit.",
        },
        {
          text: "Camp David (1978) und israelisch-ägyptischer Friedensvertrag (1979): Anerkennung Israels gegen Rückgabe des Sinai.",
          target: 3,
          feedback:
            "Ägypten schloss als erster arabischer Staat Frieden mit Israel nach dem Prinzip „Land für Frieden“.",
        },
      ],
      conclusion:
        "Zwischen 1948 und 1979 veränderte sich der Konflikt von einem reinen Staatenkrieg zunehmend zu einem ungelösten Streit um Besatzung und palästinensische Selbstbestimmung.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre, warum der Sechstagekrieg von 1967 als entscheidender Wendepunkt in der Geschichte des Nahostkonflikts gilt.",
        hints: [
          "Nenne die 1967 eroberten Gebiete (Westjordanland, Ost-Jerusalem, Gazastreifen, Sinai, Golan).",
          "Zeige, wie sich dadurch Besatzung, Siedlungsfrage und die Rolle der PLO veränderten.",
        ],
        model:
          "Der Sechstagekrieg im Juni 1967 veränderte den Nahostkonflikt dauerhaft. Durch die Eroberung von Sinai, Gazastreifen, Westjordanland, Ost-Jerusalem und den Golanhöhen gewann Israel zwar strategische Tiefe, übernahm aber zugleich die Besatzungsherrschaft über eine große palästinensische Bevölkerung. In der Folge entstanden jüdische Siedlungen in den besetzten Gebieten, während sich die palästinensische Nationalbewegung (PLO) eigenständiger gegenüber den arabischen Staaten profilierte. Bis heute bilden die Grenzen von 1967 und UN-Resolution 242 den zentralen Bezugspunkt fast aller Friedensinitiativen.",
        criteria: [
          "Eroberte Gebiete von 1967 zutreffend benannt",
          "Folgen für Besatzung, Siedlungsfrage und palästinensische Bewegung erklärt",
          "Langfristige Bedeutung bis heute (Grenzen von 1967 / Resolution 242) herausgearbeitet",
        ],
      },
      2: {
        prompt:
          "Beurteile die Bedeutung des ägyptisch-israelischen Friedens von Camp David (1978/79): Was gelang dort erstmals, und welche Kernfrage blieb ungelöst?",
        hints: [
          "Würdige das Prinzip „Land für Frieden“ und den stabilen bilateralen Frieden zwischen Israel und Ägypten.",
          "Zeige, dass die angekündigte palästinensische Autonomie damals nicht umgesetzt wurde.",
        ],
        model:
          "Der Frieden von Camp David (1978/79) war ein historischer Durchbruch, weil erstmals der größte arabische Nachbarstaat das Existenzrecht Israels vertraglich anerkannte und Israel im Gegenzug die gesamte Sinai-Halbinsel räumte. Das Prinzip „Land für Frieden“ bewies, dass dauerhafte zwischenstaatliche Verständigung möglich ist; der Vertrag hält bis heute. Zugleich blieb die zentrale Konfliktursache ungelöst: Die in Camp David vorgesehene Autonomie für die Palästinenserinnen und Palästinenser im Westjordanland und im Gazastreifen kam nicht zustande, sodass der israelisch-palästinensische Kernkonflikt unbewältigt weiterschwelte.",
        criteria: [
          "Durchbruch des Prinzips „Land für Frieden“ präzise gewürdigt",
          "Dauerhafte Stabilität des bilateralen Vertrags erwähnt",
          "Ungelöste palästinensische Frage als zentrale Grenze benannt",
        ],
      },
    },
  },
  {
    id: "nahost-narrative-lebensbedingungen",
    stage: "3.1",
    lb: "3.1",
    title: "Narrative, Akteure und gegenwärtige Lebensbedingungen",
    period: "1948 bis Gegenwart",
    intro:
      "Dasselbe historische Datum bedeutet für Israelis und Palästinenser oft völlig Gegensätzliches. Wer sich im Konflikt orientieren will, muss konkurrierende Narrative und reale Lebensbedingungen kennen.",
    paragraphs: [
      "Historische Ereignisse wirken nicht nur als Fakten, sondern über kollektive Erzählungen (Narrative), die Identität, Ängste und Ansprüche prägen. Im jüdisch-israelischen Narrativ steht der 14. Mai 1948 für den „Unabhängigkeitskrieg“ und die historische Rettung: Nach zweitausend Jahren Verfolgung, Pogromen und der Vernichtung von sechs Millionen Jüdinnen und Juden in der Schoa sicherte der demokratische Staat Israel erstmals Selbstverteidigung und Überleben. Im palästinensischen Narrativ dagegen heißt dasselbe Jahr „Nakba“ („Katastrophe“): Über 700 000 Menschen verloren Heimat, Dörfer und Eigentum und wurden zu Geflüchteten ohne eigenen Staat.",
      "Auch die heutige politische Landschaft auf beiden Seiten ist keineswegs einheitlich. Israel ist eine parlamentarische Demokratie mit vielfältigen Parteien – von liberalen und linken Gruppen über die Mitte bis zu nationalreligiösen und rechtsextremen Kräften, die den Siedlungsausbau im Westjordanland vorantreiben; eine bedeutende arabische Minderheit besitzt die israelische Staatsbürgerschaft. Auf palästinensischer Seite besteht seit 2007 eine tiefe Spaltung: Im Westjordanland verwaltet die von der Fatah geführte Palästinensische Autonomiebehörde Teilgebiete unter israelischer Militärkontrolle und wachsendem Siedlungsdruck, während im Gazastreifen die islamistische, von EU und USA als Terrororganisation eingestufte Hamas die Macht übernahm.",
      "Für die Menschen vor Ort prägen diese Gegensätze den Alltag tief: Auf israelischer Seite gehören Sicherheitsängste, Raketenalarm, Militärdienst und die Traumatisierung durch Terroranschläge – besonders durch das Massaker der Hamas vom 7. Oktober 2023 – zur Lebenswirklichkeit. Auf palästinensischer Seite bestimmen Checkpoints, eingeschränkte Bewegungsfreiheit, Siedlergewalt, wirtschaftliche Not sowie im Gazastreifen Blockade, zerstörte Infrastruktur und katastrophale humanitäre Not im Krieg den Alltag. Wer Medienberichte kritisch liest, prüft daher immer, welche Perspektive gezeigt und welche ausgeblendet wird.",
    ],
    takeaway:
      "„Unabhängigkeitskrieg“ und „Nakba“ zeigen unvereinbare Erinnerungen an dasselbe Jahr 1948; eine realistische Orientierung unterscheidet vielfältige Akteure und Lebensbedingungen auf beiden Seiten und prüft mediale Darstellungen multiperspektivisch.",
    sourceIds: ["bpb-nahost-apuz", "bpb-naher-osten", "bpb-medien"],
    quiz: {
      question:
        "Was bezeichnet der arabische Begriff „Nakba“ im palästinensischen Narrativ zum Jahr 1948?",
      answer:
        "Die „Katastrophe“ von Flucht, Vertreibung und Heimatverlust von über 700 000 Palästinenserinnen und Palästinensern im Zuge des Krieges von 1948/49.",
      wrong: [
        "Den ersten Friedensvertrag zwischen Israel und Ägypten im Jahr 1979.",
        "Die Teilung des Gazastreifens durch die Vereinten Nationen im Jahr 1993.",
      ],
      explanation:
        "Während 1948 im israelischen Narrativ den Unabhängigkeitskrieg und die Rettung nach der Schoa markiert, steht „Nakba“ im palästinensischen Gedächtnis für Verlust von Land und Staatlichkeit.",
    },
    workshop: {
      kind: "classify",
      title: "Narrative, politische Akteure und Lebensbedingungen unterscheiden",
      instruction:
        "Ordne die vier Sachverhalte dem jeweils passenden Bereich zu, um dich im Konflikt präzise zu orientieren.",
      categories: [
        "Jüdisch-israelisches Narrativ & Sicherheitslage",
        "Palästinensisches Narrativ & Lebensbedingungen",
        "Politische Vielfalt & innere Spaltung",
      ],
      entries: [
        {
          text: "Erinnerung an 1948 als „Unabhängigkeitskrieg“ und Schutzstaat nach Verfolgung und Schoa sowie Sorge um dauerhafte Sicherheit vor Terror",
          target: 0,
          feedback:
            "Existenzsicherung nach der Schoa und Schutz vor Angriffen prägen das israelische Selbstverständnis zentral.",
        },
        {
          text: "Erinnerung an 1948 als „Nakba“ sowie Alltag unter Besatzung, Checkpoints, Siedlungsausbau oder schwerer humanitärer Not in Gaza",
          target: 1,
          feedback:
            "Heimatverlust, fehlende eigene Staatlichkeit und eingeschränkte Bewegungsfreiheit prägen palästinensische Erfahrungen.",
        },
        {
          text: "Rivalität zwischen der Fatah-geführten Autonomiebehörde im Westjordanland und der islamistischen Hamas im Gazastreifen seit 2007",
          target: 2,
          feedback:
            "Die innere politische Spaltung erschwert auch eine einheitliche palästinensische Verhandlungsposition.",
        },
        {
          text: "Scharfe innenpolitische Debatten in Israel zwischen demokratischen Reformbewegungen, Sicherheitskonservativen und Siedlungsbefürwortern",
          target: 2,
          feedback:
            "Keine der beiden Gesellschaften ist ein homogener Block – innere politische Konflikte beeinflussen die Lage stark.",
        },
      ],
      conclusion:
        "Multiperspektivität bedeutet nicht, Gewalt zu relativieren, sondern historische Erfahrungen, politische Lager und menschliche Not auf beiden Seiten präzise zu erkennen.",
    },
    tasks: {
      1: {
        prompt:
          "Stelle die Begriffe „Unabhängigkeitskrieg“ und „Nakba“ für das Jahr 1948 gegenüber und erkläre, warum das Wissen um beide Narrative für den kritischen Umgang mit Medienberichten unverzichtbar ist.",
        hints: [
          "Beschreibe kurz, welche historischen Erfahrungen hinter beiden Begriffen stehen.",
          "Zeige, wie einseitige Medienbeiträge oft nur eines der beiden Narrative aufgreifen und dadurch Empathie nur für eine Seite wecken.",
        ],
        model:
          "Für viele Israelis steht 1948 für den „Unabhängigkeitskrieg“: die mühsam verteidigte Gründung eines eigenen Staates, der nach Antisemitismus und Schoa Schutz und Selbstbestimmung garantieren sollte. Für Palästinenserinnen und Palästinenser steht dasselbe Jahr als „Nakba“ („Katastrophe“) für Flucht, Vertreibung und den Verlust von Heimat und staatlicher Perspektive. Wer beide Narrative kennt, erkennt in Medienberichten sofort, welche Begriffe, Bilder und historischen Ausgangspunkte gewählt werden – und vermeidet es, sich von einseitigen Darstellungen vereinnahmen zu lassen.",
        criteria: [
          "Beide Narrative (Unabhängigkeitskrieg und Nakba) sachlich und respektvoll erklärt",
          "Zusammenhang zu medialer Darstellung und Wortwahl hergestellt",
          "Nutzen für die eigene kritische Urteilsbildung begründet",
        ],
      },
      2: {
        prompt:
          "Erörtere, warum pauschale Urteile über „die Israelis“ oder „die Palästinenser“ der politischen Wirklichkeit im Nahen Osten nicht gerecht werden.",
        hints: [
          "Verweise auf die demokratische Parteienvielfalt und Protestbewegungen in Israel sowie die arabische Minderheit im Land.",
          "Unterscheide auf palästinensischer Seite zwischen Zivilbevölkerung, Fatah/Autonomiebehörde und der Terrororganisation Hamas.",
        ],
        model:
          "Pauschale Urteile blenden die tiefe politische und soziale Vielfalt beider Gesellschaften aus. In Israel ringen sehr unterschiedliche politische Lager, eine starke Zivilgesellschaft und auch arabische Staatsbürgerinnen und Staatsbürger um den Kurs des Landes, etwa beim Umgang mit Siedlungen oder demokratischen Institutionen. Ebenso wenig darf die palästinensische Zivilbevölkerung mit der islamistischen Terrororganisation Hamas gleichgesetzt werden; zudem besteht seit 2007 ein scharfer politischer Bruch zwischen der Fatah im Westjordanland und der Hamas in Gaza. Erst eine differenzierte Unterscheidung zwischen Regierungen, militanten Gruppen und Zivilbevölkerung ermöglicht ein faires politisches Urteil.",
        criteria: [
          "Politische und gesellschaftliche Vielfalt auf israelischer Seite benannt",
          "Saubere Trennung zwischen Zivilbevölkerung, Fatah und Hamas vollzogen",
          "Begründung gegen Pauschalurteile überzeugend formuliert",
        ],
      },
    },
  },
  {
    id: "nahost-internationale-dimension",
    stage: "3.1",
    lb: "3.1",
    title: "Internationale Dimension und weltpolitische Folgen",
    period: "1948 bis Gegenwart",
    intro:
      "Der Nahostkonflikt war nie nur ein lokaler Streit. Großmächte, Nachbarstaaten und internationale Organisationen verfolgen eigene Interessen – mit weltweiten Auswirkungen.",
    paragraphs: [
      "Schon während des Kalten Krieges war der Nahe Osten ein zentrales Feld der Blockkonfrontation: Die USA entwickelten eine enge strategische Partnerschaft mit Israel, während die Sowjetunion zeitweise arabische Staaten wie Ägypten und Syrien militärisch und politisch unterstützte. Auch nach 1991 blieb die Region geopolitisch hochsensibel – wegen zentraler Seehandelswege wie Sueskanal und Straße von Hormus, bedeutender Öl- und Gasreserven sowie ihrer religiösen Bedeutung für Judentum, Christentum und Islam weltweit.",
      "Heute wirken zahlreiche regionale und globale Akteure gleichzeitig ein: Die USA sichern Israels militärische Verteidigungsfähigkeit, nutzen ihr Vetorecht im UN-Sicherheitsrat und versuchen zugleich als Vermittler aufzutreten. Die Europäische Union und Deutschland betonen das Existenzrecht Israels – in Deutschland aus historischer Verantwortung nach der Schoa als Teil der Staatsräson – und treten zugleich für Völkerrecht, humanitäre Hilfe und eine verhandelte Zweistaatenlösung ein. Die Vereinten Nationen verabschieden Resolutionen und leisten humanitäre Arbeit, sind im Sicherheitsrat aber oft durch Großmachtinteressen blockiert.",
      "Auf regionaler Ebene verfolgen Staaten eigene Macht- und Sicherheitsziele: Iran bekämpft Israels Existenzrecht und unterstützt ein Netzwerk militanter Verbündeter („Achse des Widerstands“, darunter Hisbollah im Libanon, Hamas und Huthi im Jemen). Gleichzeitig suchten mehrere arabische Golfstaaten (wie die Vereinigten Arabischen Emirate und Bahrain in den Abraham-Abkommen 2020) aus wirtschaftlichen und sicherheitspolitischen Gründen eine Normalisierung mit Israel. Eskalationen im Nahen Osten ziehen rasch globale Folgen nach sich – von Störungen weltweiter Lieferketten über Energiepreise bis zu gesellschaftlichen Spannungen und steigendem Antisemitismus sowie antimuslimischem Rassismus in Europa.",
    ],
    takeaway:
      "Strategische Seewege, Energieinteressen, Großmachtrivalitäten (USA, Russland, China), regionale Konflikte (insbesondere Iran) und historische Verantwortung machen den Nahostkonflikt zu einem weltpolitischen Brennpunkt mit direkten Folgen für Europa.",
    sourceIds: ["un-sc", "un-charta", "bpb-arab-konflikte", "bpb-nahost-apuz"],
    quiz: {
      question:
        "Warum haben militärische Eskalationen im Nahen Osten unmittelbare Folgen für die internationale Politik und Weltwirtschaft?",
      answer:
        "Weil Großmächte und Regionalmächte wie die USA und Iran beteiligt sind, zentrale Seehandelswege und Energiemärkte betroffen sind und der Konflikt weltweit Gesellschaften polarisiert.",
      wrong: [
        "Weil der Nahe Osten keinerlei Handelsverbindungen oder diplomatische Kontakte nach Europa oder Asien besitzt.",
        "Weil der UN-Sicherheitsrat alle Konflikte im Nahen Osten ohne Vetorecht sofort beenden kann.",
      ],
      explanation:
        "Von Angriffen auf Handelsschiffe im Roten Meer bis zu diplomatischen Blockaden im UN-Sicherheitsrat strahlt jede Eskalation global aus.",
    },
    workshop: {
      kind: "classify",
      title: "Internationale Akteure und ihre Interessen zuordnen",
      instruction:
        "Ordne die vier Handlungsweisen den jeweils passenden internationalen oder regionalen Akteuren im Nahostkonflikt zu.",
      categories: [
        "USA",
        "EU & Deutschland",
        "Iran & Verbündete",
        "Vereinte Nationen (UN)",
      ],
      entries: [
        {
          text: "Engster militärischer Verbündeter Israels, häufiges Vetorecht im Sicherheitsrat und wichtigster diplomatischer Vermittler",
          target: 0,
          feedback:
            "Die USA verbinden enge Sicherheitsgarantien für Israel mit strategischem Einfluss in der gesamten Region.",
        },
        {
          text: "Bekenntnis zu Israels Existenzrecht aus historischer Verantwortung bei gleichzeitigem Eintreten für Völkerrecht, humanitäre Hilfe und Zweistaatenlösung",
          target: 1,
          feedback:
            "Deutschland und die EU suchen den Ausgleich zwischen Sicherheitsverantwortung, humanitärer Hilfe und Diplomatie.",
        },
        {
          text: "Ablehnung des israelischen Existenzrechts und Unterstützung bewaffneter Gruppen wie Hisbollah, Hamas und Huthi zur regionalen Machtprojektion",
          target: 2,
          feedback:
            "Irans regionales Netzwerk macht lokale Kämpfe rasch zu einem regionalen Flächenbrand.",
        },
        {
          text: "Verabschiedung grundlegender Resolutionen (wie 181 und 242) und humanitäre Hilfe bei gleichzeitiger Handlungsbegrenzung durch das Großmacht-Veto",
          target: 3,
          feedback:
            "Die UN liefern völkerrechtliche Maßstäbe und Nothilfe, können aber ohne Einigkeit der ständigen Sicherheitsratsmitglieder keinen Frieden erzwingen.",
        },
      ],
      conclusion:
        "Da sich lokale Konfliktlinien mit globalen Macht- und Wirtschaftsinteressen überlagern, lässt sich der Nahostkonflikt weder rein lokal noch durch eine einzige Großmacht allein lösen.",
    },
    tasks: {
      1: {
        prompt:
          "Vergleiche die Interessen und Handlungsmöglichkeiten der USA, der EU und Irans im Nahostkonflikt.",
        hints: [
          "Benenne die sicherheits- und machtpolitischen Ziele der drei Akteure.",
          "Unterscheide militärischen Einfluss, wirtschaftlich-humanitäre Mittel und diplomatische Vermittlung.",
        ],
        model:
          "Die USA sind der einflussreichste äußere Akteur: Sie sichern Israels militärische Überlegenheit, schützen zentrale Handelswege im Roten Meer und am Golf und können als einziger Akteur starken diplomatischen Druck ausüben. Die EU und Deutschland verfügen kaum über militärische Macht in der Region, sind aber wichtige Wirtschafts- und humanitäre Partner und werben für Völkerrecht, Israels Sicherheit und eine Zweistaatenlösung. Iran dagegen verfolgt das Ziel, US-Einfluss zurückzudrängen und Israel strategisch unter Druck zu setzen, indem es militante Gruppen in Libanon, Gaza und Jemen unterstützt und dadurch regionale Eskalationsrisiken erheblich steigert.",
        criteria: [
          "Alle drei Akteure (USA, EU, Iran) sachlich korrekt dargestellt",
          "Unterschiedliche Interessen und Machtmittel klar verglichen",
          "Folgen für die Stabilität der Region benannt",
        ],
      },
      2: {
        prompt:
          "Beurteile, welche Folgen der Nahostkonflikt für die internationale Politik und das gesellschaftliche Zusammenleben in Deutschland und Europa hat.",
        hints: [
          "Gehe auf Völkerrecht, Handel/Lieferketten (Rotes Meer/Sueskanal) und globale Spaltungen (z. B. zwischen westlichen Staaten und Globalem Süden) ein.",
          "Thematisiere auch gesellschaftliche Polarisierung, Antisemitismus und antimuslimischen Rassismus in Europa.",
        ],
        model:
          "Weltpolitisch belastet der Nahostkonflikt das Vertrauen in einheitliche Maßstäbe des Völkerrechts und vertieft diplomatische Gräben zwischen westlichen Staaten und Teilen des Globalen Südens. Wirtschaftlich zeigen Angriffe auf Handelsschiffe im Roten Meer, wie unmittelbar regionale Eskalationen globale Lieferketten und Frachtkosten treffen. Auch in Deutschland und Europa wirkt der Konflikt tief in den Alltag hinein: Er polarisiert öffentliche Debatten und geht oft mit einem Anstieg von Antisemitismus und antimuslimischem Rassismus einher. Eine demokratische Gesellschaft muss daher Hass entschlossen entgegentreten und zugleich Raum für sachliche, menschenrechtsorientierte Debatten bewahren.",
        criteria: [
          "Internationale und wirtschaftliche Folgen konkret benannt",
          "Rückwirkungen auf Gesellschaften in Deutschland/Europa reflektiert",
          "Begründete demokratische Haltung formuliert",
        ],
      },
    },
  },
  {
    id: "nahost-friedensprozess-radikalisierung",
    stage: "3.1",
    lb: "3.1",
    title: "Friedensprozess seit den 1990er-Jahren und Gefahr der Radikalisierung",
    period: "1993 bis Gegenwart",
    intro:
      "In den 1990er-Jahren schien ein dauerhafter Frieden greifbar nah. Warum scheiterte der Oslo-Prozess – und wie zerstört Radikalisierung jede Verständigung?",
    paragraphs: [
      "Mit den Oslo-Abkommen von 1993 (Oslo I) und 1995 (Oslo II) gelang ein historischer Meilenstein: Erstmals erkannten sich Israel und die Palästinensische Befreiungsorganisation (PLO) gegenseitig an. Israel stimmte der Einrichtung einer Palästinensischen Autonomiebehörde im Gazastreifen und Teilen des Westjordanlands zu, während die PLO der Gewalt abschwor. Die vier schwierigsten Kernfragen – endgültige Grenzen und Siedlungen, Status von Jerusalem, Rückkehrrecht palästinensischer Geflüchteter sowie Sicherheitsgarantien – wurden bewusst auf spätere Endstatusverhandlungen vertagt.",
      "Genau in dieser empfindlichen Übergangszeit zeigten sich die verheerenden Folgen der Radikalisierung auf beiden Seiten. Gegner eines Ausgleichs versuchten gezielt, den Prozess durch Gewalt zu sprengen: 1995 ermordete ein jüdischer Rechtsextremist den israelischen Ministerpräsidenten Jitzchak Rabin; zugleich verübten die islamistische Hamas und der Islamische Dschihad schwere Selbstmordanschläge gegen israelische Zivilisten. Parallel dazu wuchs die Zahl der israelischen Siedler im Westjordanland weiter, was auf palästinensischer Seite das Vertrauen in einen kommenden eigenen Staat untergrub.",
      "Die Verhandlungen von Camp David (2000) blieben ohne Einigung; die anschließende Zweite Intifada mit tausenden Toten, der Bau der israelischen Sperranlage, der einseitige israelische Rückzug aus Gaza (2005) und die Machtübernahme der Hamas (2007) ließen den Friedensprozess faktisch zerbrechen. Spätere Schritte wie die Abraham-Abkommen (2020) normalisierten zwar Beziehungen zwischen Israel und mehreren arabischen Staaten, klammerten die palästinensische Frage aber weitgehend aus. Der brutale Terrorangriff der Hamas vom 7. Oktober 2023 und der darauffolgende verheerende Krieg im Gazastreifen zeigen drastisch: Wo Radikalisierung und Gewalt triumphieren, verlieren kompromissbereite Kräfte auf beiden Seiten ihren Spielraum – und doch bleibt eine politische Lösung unter Achtung der Sicherheit und Menschenrechte beider Völker langfristig alternativlos.",
    ],
    takeaway:
      "Die Oslo-Abkommen (1993/95) zeigten die Möglichkeit gegenseitiger Anerkennung, scheiterten aber an ungelösten Kernfragen, Siedlungsausbau, Terror und gegenseitiger Radikalisierung.",
    sourceIds: ["avalon-oslo", "state-oslo", "bpb-nahost-apuz", "bpb-menschenrechte"],
    quiz: {
      question:
        "Worin lag eine zentrale strukturelle Schwäche der Oslo-Abkommen von 1993/95?",
      answer:
        "Sie vertagten die vier schwierigsten Kernfragen (Grenzen, Jerusalem, Geflüchtete, Sicherheit), sodass Gewalt, Terror und Siedlungsausbau in der Übergangszeit das Vertrauen zerstören konnten.",
      wrong: [
        "Sie legten bereits 1993 den endgültigen Status Ost-Jerusalems und die vollständige Rückkehr aller Geflüchteten fest.",
        "Sie schlossen eine gegenseitige Anerkennung zwischen Israel und der PLO ausdrücklich aus.",
      ],
      explanation:
        "Das schrittweise Vorgehen von Oslo sollte zuerst Vertrauen aufbauen, machte den Prozess aber extrem verwundbar für Sabotage durch radikale Gegner auf beiden Seiten.",
    },
    workshop: {
      kind: "classify",
      title: "Chancen und Gefährdungen des Friedensprozesses seit 1993 ordnen",
      instruction:
        "Probiere zuerst den interaktiven Oslo-Kernfragen-Kompass oben aus und ordne dann die vier Ereignisse zwischen Chance und Gefährdung ein.",
      sourceExcerpts: [
        {
          title: "Oslo-Prinzipienerklärung (13. September 1993, Zusammenfassung)",
          author: "Regierung des Staates Israel und PLO-Führung",
          date: "13. September 1993",
          audience: "Israelische und palästinensische Bevölkerung, Weltöffentlichkeit",
          text: "Beide Seiten vereinbaren die Einrichtung einer palästinensischen Übergangs-Selbstverwaltung für zunächst fünf Jahre und kündigen direkte Verhandlungen über den endgültigen Status von Jerusalem, Geflüchteten, Siedlungen, Sicherheitsregelungen und Grenzen an.",
          sourceId: "avalon-oslo",
          context:
            "Unterzeichnet in Washington nach geheimen Vorgesprächen in Norwegen – verbunden mit großen Hoffnungen und erbittertem Widerstand radikaler Gruppen.",
          kind: "summary",
        },
      ],
      categories: [
        "Schritt zur Verständigung / Chance",
        "Strukturelle Hürde / ungelöste Kernfrage",
        "Radikalisierung / gewaltsame Sabotage",
      ],
      entries: [
        {
          text: "Gegenseitige Anerkennung von Israel und PLO in Oslo (1993) sowie israelisch-jordanischer Friedensvertrag (1994)",
          target: 0,
          feedback:
            "Direkte Anerkennung und Verträge zeigten, dass diplomatische Durchbrüche grundsätzlich möglich sind.",
        },
        {
          text: "Unvereinbare Ansprüche auf den Status Jerusalems, die Zukunft der Siedlungen und das Rückkehrrecht Geflüchteter",
          target: 1,
          feedback:
            "Diese Kernfragen berühren Identität und Sicherheit beider Seiten und blieben in Camp David 2000 ungelöst.",
        },
        {
          text: "Ermordung Jitzchak Rabins (1995), Selbstmordanschläge der Hamas sowie der Terrorangriff vom 7. Oktober 2023",
          target: 2,
          feedback:
            "Extremistische Gewalt zerstört Vertrauen, stärkt Hardliner und blockiert politische Lösungen auf Jahre.",
        },
        {
          text: "Anhaltender Ausbau israelischer Siedlungen im Westjordanland bei gleichzeitiger politischer Spaltung zwischen Fatah und Hamas",
          target: 1,
          feedback:
            "Faktische Veränderungen vor Ort und fehlende handlungsfähige Partner erschweren jede Zweistaatenlösung.",
        },
      ],
      conclusion:
        "Verständigung scheitert nicht an einer einzelnen Ursache, sondern am gefährlichen Zusammenspiel ungelöster Kernfragen und gezielter Radikalisierung.",
    },
    tasks: {
      1: {
        prompt:
          "Erkläre mithilfe des Oslo-Kernfragen-Kompasses, wie die vier offenen Endstatusfragen und gegenseitige Radikalisierung den Friedensprozess seit den 1990er-Jahren blockiert haben.",
        hints: [
          "Nenne die vier Kernfragen (Grenzen/Siedlungen, Jerusalem, Geflüchtete, Sicherheit).",
          "Zeige an konkreten Beispielen (Ermordung Rabins, Terroranschläge, Siedlungsausbau), wie Gewalt kompromissbereite Kräfte schwächt.",
        ],
        model:
          "Die Oslo-Abkommen von 1993 und 1995 brachten erstmals eine gegenseitige Anerkennung von Israel und PLO, vertagten aber die vier schwierigsten Kernfragen: Grenzen und Siedlungen, den Status Jerusalems, die Frage der Geflüchteten sowie verlässliche Sicherheitsgarantien. In der Zwischenzeit untergruben radikale Kräfte gezielt das fragile Vertrauen: Die Ermordung Jitzchak Rabins durch einen jüdischen Extremisten, Selbstmordanschläge der Hamas und die Gewalt der Zweiten Intifada stärkten auf beiden Seiten Angst und Misstrauen, während der fortgesetzte Siedlungsbau die Perspektive auf einen zusammenhängenden palästinensischen Staat schmälerte. So verengte Radikalisierung den Verhandlungskorridor immer weiter.",
        criteria: [
          "Alle vier Oslo-Kernfragen korrekt genannt",
          "Wirkung von Radikalisierung und Gewalt an konkreten Beispielen erklärt",
          "Zusammenhang zum Scheitern des Vertrauensaufbaus schlüssig dargestellt",
        ],
      },
      2: {
        prompt:
          "Erörtere Chancen und Risiken einer Zweistaatenlösung gegenüber alternativen Ansätzen im Lichte der Erfahrungen seit 1993.",
        hints: [
          "Wäge ab, warum viele Staaten an einer Zweistaatenlösung festhalten (Selbstbestimmung und Sicherheit für beide Völker).",
          "Benenne realistische Hindernisse (Siedlungen, zerstörtes Vertrauen, Sicherheitsfragen, interne Spaltungen) und prüfe Voraussetzungen für jeden neuen Anlauf.",
        ],
        model:
          "Eine verhandelte Zweistaatenlösung gilt international weiterhin als aussichtsreichstes Modell, weil sie beiden Völkern politische Selbstbestimmung in eigenen, gegenseitig anerkannten und sicheren Staaten ermöglichen würde. Zugleich sind die praktischen Hürden seit 1993 massiv gewachsen: Hunderttausende Siedler im Westjordanland, die politische Spaltung auf palästinensischer Seite, tiefe Traumatisierungen seit dem 7. Oktober 2023 und dem Gaza-Krieg sowie das Fehlen gegenseitigen Vertrauens erschweren eine rasche Umsetzung. Alternative Vorstellungen wie ein gemeinsamer Einstaat oder eine dauerhafte Besatzung bergen jedoch noch größere Gefahren für Demokratie, Gleichberechtigung und Sicherheit. Jeder künftige Friedensprozess braucht daher glaubwürdige Sicherheitsgarantien, internationale Einbindung und die entschiedene Eindämmung radikaler Kräfte.",
        criteria: [
          "Chancen einer Zweistaatenlösung klar begründet",
          "Reale Hindernisse und Risiken seit 1993 sachlich benannt",
          "Alternative Ansätze und notwendige Bedingungen abwägend beurteilt",
        ],
      },
    },
  },
];
