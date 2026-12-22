import type { Lesson } from "../model/types";

export const LB6_LESSONS: readonly Lesson[] = [
  {
    id: "coparenting-familienformen",
    lb: 6,
    title: "Co-Parenting & faire Sorgearbeit in allen Familienformen",
    subtitle: "Als Eltern-Team handeln: zusammen, getrennt, allein mit Netz oder im Patchwork",
    intro:
      "Kinder brauchen keine perfekte Familie und keine bestimmte Familienform. Ihnen hilft, wenn die Erwachsenen, die für sie sorgen, sich absprechen, einander nicht vor dem Kind schlechtmachen und Lasten fair teilen. Diese Zusammenarbeit rund ums Kind heißt Co-Parenting. Sie ist etwas anderes als eine glückliche Paarbeziehung.",
    paragraphs: [
      "Co-Parenting beschreibt, wie Erwachsene als Erziehungsteam zusammenwirken (Feinberg 2003). Zu den Bereichen, die Forschende dabei erfassen, gehören Einigkeit in Erziehungsfragen, gegenseitige Unterstützung oder Untergrabung, die Aufteilung der Sorgearbeit und die Frage, wie viel Konflikt das Kind miterlebt (Feinberg et al. 2012). Eine Meta-Analyse über 59 Studien fand Zusammenhänge zwischen Co-Parenting und der Anpassung von Kindern; die Effekte waren im Allgemeinen klein, blieben aber auch dann bestehen, wenn Erziehungsverhalten und Paarqualität berücksichtigt wurden (Teubert & Pinquart 2010).",
      "Streit unter Eltern kommt vor. Dass Konflikte zwischen Eltern Kinder belasten können, ist gut dokumentiert; wie stark, hängt laut Forschungsübersicht unter anderem davon ab, wie gestritten wird und in welchem Zusammenhang (Cummings & Davies 2002). Für den Alltag heißt das: Klärt Streitpunkte möglichst nicht vor dem Kind, wertet einander nicht ab und macht das Kind nicht zum Boten. Bekommt es einen Streit mit, hilft ein kurzer Satz: „Das war laut. Du bist nicht schuld, und wir kümmern uns darum.“ Der Satz ist eine pädagogische Praxisempfehlung.",
      "Eine Trennung beendet die Partnerschaft, nicht die Elternschaft. Laut NZFH gelingt es den meisten Kindern, sich an eine Trennung anzupassen und sich gut zu entwickeln; entscheidend sind ein stabiles Umfeld und möglichst wenig heftiger Elternstreit. Rechtlich gilt: Eltern üben die Sorge in gegenseitigem Einvernehmen aus und müssen bei Uneinigkeit versuchen, sich zu einigen (§ 1627 BGB). Leben sie bei gemeinsamer Sorge dauerhaft getrennt, brauchen Entscheidungen von erheblicher Bedeutung das Einvernehmen beider. Alltägliches entscheidet der Elternteil allein, bei dem das Kind rechtmäßig gewöhnlich lebt (§ 1687 BGB). Beide unterlassen alles, was das Verhältnis des Kindes zum anderen Elternteil beeinträchtigt (§ 1684 Abs. 2 BGB).",
      "Alleinerziehende, Patchwork- und Regenbogenfamilien, Pflegefamilien oder Großeltern im Haushalt: Ein Team kann viele Formen haben. Für Kim kann das eine verlässliche Freundin sein, die Noah dienstags abholt. Stiefeltern haben allerdings nur begrenzte Rechte: Das sogenannte kleine Sorgerecht nach § 1687b BGB setzt voraus, dass sie mit einem allein sorgeberechtigten Elternteil verheiratet sind, und es gilt nur im Einvernehmen mit ihm und für Angelegenheiten des täglichen Lebens. In anderen Fällen braucht es Absprachen und, wo nötig, eine Vollmacht.",
      "Fair geteilte Sorgearbeit beginnt mit Sichtbarkeit. Ein fester Termin von 15 Minuten pro Woche genügt oft: Was steht an, wer übernimmt es vollständig, und wann hat jede Person freie Zeit? Das NZFH empfiehlt klare Absprachen und rät, sich gegenseitig freie Zeit zu schenken, am besten zu festen Zeiten. Wie du Aufgaben im Haushalt aufteilst, vertieft der Lernpfad „Klarheit & Ordnung“. Beratung steht dir rechtlich zu: Mütter und Väter haben Anspruch auf Beratung bei Partnerschaft, Trennung und Scheidung (§ 17 SGB VIII); wer allein für ein Kind sorgt, hat Anspruch auf Beratung und Unterstützung bei der Personensorge (§ 18 SGB VIII).",
    ],
    takeaway:
      "Co-Parenting heißt: absprechen, unterstützen, nicht vor dem Kind abwerten und Sorgearbeit sichtbar teilen. Das geht in jeder Familienform. Bei Gewalt oder Drohung gilt keine Team-Regel, sondern Schutz.",
    safetyNote: {
      title: "Bei Gewalt gilt Schutz vor Absprache",
      body: "Tipps zum Co-Parenting setzen voraus, dass sich niemand fürchten muss. Bei akuter Gewalt oder Bedrohung ruf die Polizei unter 110. Das Hilfetelefon Gewalt gegen Frauen ist rund um die Uhr erreichbar (116 016), das Hilfetelefon Gewalt an Männern montags bis donnerstags von 8 bis 20 Uhr und freitags von 8 bis 15 Uhr (0800 1239900). Das Familiengericht kann den Umgang einschränken, ausschließen oder nur in Begleitung erlauben, soweit es zum Wohl des Kindes erforderlich ist; für längere Zeit oder auf Dauer geht das nur, wenn das Kindeswohl sonst gefährdet wäre (§ 1684 Abs. 4 BGB).",
    },
    figureId: "coparenting-bridge",
    quiz: {
      question:
        "Alex' Schwester lebt getrennt vom Vater ihrer Tochter, beide haben das gemeinsame Sorgerecht. Wer entscheidet was nach § 1687 BGB?",
      answer:
        "Fragen von erheblicher Bedeutung brauchen das Einvernehmen beider; Alltägliches entscheidet der Elternteil allein, bei dem das Kind rechtmäßig gewöhnlich lebt.",
      wrong: [
        "Jede Entscheidung, auch über Brotdose und Schlafenszeit, muss der andere Elternteil vorher schriftlich genehmigen, sonst darf sie nicht umgesetzt werden.",
        "Wer den größeren Teil des Unterhalts zahlt, entscheidet allein über Schule, Operationen und Wohnort des Kindes; der andere Elternteil wird darüber nur informiert.",
      ],
      explanation:
        "§ 1687 BGB trennt erhebliche Angelegenheiten von solchen des täglichen Lebens, die häufig vorkommen und keine schwer abzuändernden Folgen haben. Während des Umgangs entscheidet der andere Elternteil über die tatsächliche Betreuung.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Team-Satz, Falle oder Schutzfall?",
      instruction:
        "Ordne fünf Situationen ein: Stärkt sie das Eltern-Team, zieht sie das Kind in den Konflikt oder geht es zuerst um Schutz?",
      categories: [
        "Stärkt das Eltern-Team",
        "Zieht das Kind hinein",
        "Schutz geht vor",
      ],
      entries: [
        {
          text: "„Papa macht das beim Zubettgehen anders als ich, und beides ist in Ordnung.“",
          target: 0,
          feedback:
            "Unterschiede dürfen sein. Das Kind hört, dass beide Erwachsenen einander respektieren.",
        },
        {
          text: "„Sag deiner Mutter, sie soll endlich das Geld für die Klassenfahrt überweisen!“",
          target: 1,
          feedback:
            "Das Kind wird zum Boten eines Erwachsenenkonflikts. Geldfragen klären Erwachsene direkt miteinander oder mit Hilfe einer Beratungsstelle.",
        },
        {
          text: "Kim bittet ihren Bruder, jeden Dienstag fest das Abendbrot mit Noah zu übernehmen.",
          target: 0,
          feedback:
            "Ein Erziehungsteam braucht keinen zweiten Elternteil im Haushalt. Verlässlichkeit und eine klare Zuständigkeit zählen.",
        },
        {
          text: "Eine Mutter hat Angst vor den Drohungen ihres Ex-Partners bei jeder Übergabe des Kindes.",
          target: 2,
          feedback:
            "Hier ist keine bessere Kommunikation gefragt, sondern Schutz: 110 bei akuter Gefahr, 116 016 rund um die Uhr, dazu Jugendamt oder Familiengericht wegen begleiteter Umgänge.",
        },
        {
          text: "„Bei deinem Vater darfst du wieder alles, kein Wunder, dass du so bist.“",
          target: 1,
          feedback:
            "Abwertung des anderen Elternteils bringt Kinder in einen Loyalitätskonflikt. § 1684 Abs. 2 BGB verlangt, alles zu unterlassen, was dieses Verhältnis beeinträchtigt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex und Sam streiten vor Lina (7 Jahre) darüber, wer die Kinder ins Bett bringt. Schreibe erstens einen Satz, den Lina danach hören sollte, und zweitens eine Tagesordnung mit drei Punkten für ein 15-minütiges Wochengespräch.",
        hints: [
          "Entlaste Lina von Schuld und sage ihr, dass die Erwachsenen sich kümmern.",
          "Plane das Gespräch zu einer Zeit, in der die Kinder nicht zuhören.",
          "Denke an Aufgaben mit vollständiger Zuständigkeit und an freie Zeit für beide.",
        ],
        model:
          "Zu Lina: „Wir waren gerade laut. Du bist nicht schuld, und wir beide finden eine Lösung.“ Das Wochengespräch ist sonntags um halb neun, wenn die Kinder schlafen. Erstens: Was steht nächste Woche an? Zweitens: Wer übernimmt welchen Abend komplett, also mit Zähneputzen, Vorlesen und Licht aus? Drittens: Wann hat jede Person einen Abend für sich? Beide schreiben das Ergebnis in den Familienkalender.",
        criteria: [
          "Mein Satz entlastet das Kind und zieht es nicht in den Konflikt.",
          "Meine Tagesordnung enthält klare, vollständige Zuständigkeiten.",
          "Beide Erwachsenen bekommen feste freie Zeit.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Ein Bekannter sagt: „Ich bin seit einem Jahr Stiefvater und wohne mit Mutter und Kind zusammen. Damit habe ich automatisch dasselbe Sorgerecht wie der Vater.“ Prüfe die Aussage mit §§ 1687 und 1687b BGB und schlage vor, wie er sich trotzdem gut ins Eltern-Team einbringt.",
        hints: [
          "Welche zwei Voraussetzungen nennt § 1687b Abs. 1 BGB für das kleine Sorgerecht?",
          "Für welche Angelegenheiten gilt es, und was gilt bei Gefahr im Verzug?",
          "Überlege, welche Rolle ohne Rechtstitel im Alltag möglich ist und wo eine Vollmacht hilft.",
        ],
        model:
          "So stimmt das nicht. Das kleine Sorgerecht nach § 1687b BGB bekommt nur, wer mit einem allein sorgeberechtigten Elternteil verheiratet ist. Es erlaubt die Mitentscheidung im täglichen Leben und nur im Einvernehmen mit diesem Elternteil. Bei Gefahr im Verzug darf der Ehegatte alles Notwendige zum Wohl des Kindes tun und muss den Elternteil sofort informieren. Haben Mutter und Vater das Sorgerecht gemeinsam, entscheiden sie erhebliche Fragen nach § 1687 BGB miteinander. Einbringen kann er sich trotzdem: verlässlich da sein, Regeln mit der Mutter abstimmen, den Vater nicht abwerten und sich für Kita oder Arztbesuch eine Vollmacht geben lassen. Bei Unsicherheit hilft eine Beratungsstelle nach § 17 oder § 28 SGB VIII.",
        criteria: [
          "Ich nenne Ehe und alleiniges Sorgerecht als Voraussetzungen des § 1687b BGB.",
          "Ich beschränke die Befugnis auf das tägliche Leben im Einvernehmen.",
          "Ich zeige eine wertschätzende Rolle ohne falsche Rechtsbehauptung.",
        ],
      },
    },
    sourceIds: [
      "bgb-1626",
      "bgb-1627",
      "bgb-1684",
      "bgb-1687",
      "bgb-1687b",
      "sgb8-17",
      "sgb8-18",
      "nzfh-partnerschaft",
      "nzfh-trennung",
      "nzfh-alleinerziehende",
      "hilfetelefon-frauen",
      "hilfetelefon-maenner",
      "hpm-krise",
    ],
    studyCitations: [
      "Feinberg (2003), Parenting: Science and Practice 3(2): 95–131, doi:10.1207/S15327922PAR0302_01 (Rahmenmodell Co-Parenting)",
      "Feinberg, Brown & Kan (2012), Parenting: Science and Practice, doi:10.1080/15295192.2012.638870 (Messung von Co-Parenting)",
      "Teubert & Pinquart (2010), Parenting: Science and Practice 10(4), doi:10.1080/15295192.2010.492040 (Meta-Analyse, 59 Studien)",
      "Cummings & Davies (2002), Journal of Child Psychology and Psychiatry 43(1): 31–63, doi:10.1111/1469-7610.00003 (Forschungsübersicht Elternkonflikt)",
    ],
  },

  {
    id: "parental-burnout-energie",
    lb: 6,
    title: "Parental Burnout vorbeugen: BR²-Waage, gut genug statt perfekt & eigene Inseln",
    subtitle: "Belastungen senken, Ressourcen aktivieren und Warnzeichen ernst nehmen",
    intro:
      "Müde Eltern sind normal. Parental Burnout ist mehr als Müdigkeit: ein Zustand nach lang anhaltendem Elternstress, der Hilfe verdient und keine Vorwürfe. Das BR²-Modell zeigt anschaulich, worauf es ankommt. Es zählt nicht nur, wie viel auf dir lastet, sondern auch, was dich trägt.",
    paragraphs: [
      "Forschende beschreiben Parental Burnout mit drei Merkmalen: überwältigende Erschöpfung in der Elternrolle, emotionale Distanz zu den eigenen Kindern und das Gefühl, als Mutter oder Vater nichts mehr zu bewirken (Mikolajczak et al. 2018). Das ist eine Beschreibung aus der Forschung und keine Checkliste, mit der du dir selbst eine Diagnose stellst. Ob eine Depression oder eine körperliche Ursache dahintersteckt, klärt eine Ärztin, ein Arzt oder eine psychotherapeutische Praxis.",
      "BR² steht für „Balance between Risks and Resources“, das Gleichgewicht aus Belastungen und Ressourcen (Mikolajczak & Roskam 2018). Zu den Belastungen zählt das Forschungsteam zum Beispiel Perfektionismus, sehr viele Pflichten und fehlende Unterstützung durch den anderen Elternteil oder das Umfeld. Zu den Ressourcen zählen Selbstmitgefühl, freie Zeit, gutes Co-Parenting und Hilfe von außen. In ihrer Befragung von 923 Eltern zu zwei Zeitpunkten hing die Bilanz deutlich mit den Burnout-Werten zusammen. Es war aber eine Beobachtungsstudie mit französischsprachigen Eltern, und die Gewichte der einzelnen Faktoren sind laut dem Forschungsteam noch vorläufig.",
      "Der Druck kommt nicht nur von innen. In einer Untersuchung mit 17 409 Eltern aus 42 Ländern unterschied sich die Häufigkeit von Parental Burnout stark, und in individualistischen Kulturen war sie höher (Roskam et al. 2021). Das ist ein Zusammenhang auf Länderebene und erklärt nicht, warum es einer einzelnen Person schlecht geht. Er macht aber plausibel, dass „alles allein und alles perfekt“ kein guter Maßstab ist. „Gut genug“ geht auf den Kinderarzt Donald Winnicott (1953) zurück und meint verlässliche Fürsorge, in der Fehler vorkommen dürfen und wieder repariert werden.",
      "Die BR²-Idee macht Entlastung praktisch: Frage zuerst, welche Belastung du überhaupt verändern kannst. Nächte mit einem Baby lassen sich nur begrenzt beeinflussen, der dritte Freizeittermin und der selbst gebackene Kuchen schon. Wähle dann höchstens drei kleine Schritte: einen Anspruch senken, eine feste Pause von 10 bis 15 Minuten schützen, eine Person oder Stelle einbinden. Die Zahl drei und die Minuten sind eine Praxisempfehlung. Das NZFH rät allgemein zu kurzen Auszeiten im Alltag und zu fest vereinbarten freien Zeiten.",
      "Reicht das nicht, gibt es Hilfen mit guter Grundlage. Elterntrainings in Gruppen, also strukturierte Kurse und keine offenen Treffs, verbesserten in einer Cochrane-Übersicht über 48 Studien kurzfristig unter anderem Stress, Angst und depressive Beschwerden, meist in eher kleinem Ausmaß; nach sechs Monaten waren nur noch Stress und Zuversicht messbar besser, nach einem Jahr nichts mehr (Barlow et al. 2014). Dranbleiben ist also sinnvoll. Aus medizinischen Gründen kann auch eine Mutter-Kind- oder Vater-Kind-Maßnahme in Frage kommen (§ 24 SGB V). Laut NZFH dauert sie in der Regel drei Wochen, die Krankenkasse entscheidet über den Antrag, und die Beratungsstellen des Müttergenesungswerks helfen kostenlos.",
    ],
    takeaway:
      "BR² heißt: Belastungen, die du ändern kannst, senken und Ressourcen aufbauen. Fang mit höchstens drei kleinen Schritten an. Gut genug und verlässlich schlägt perfekt und ausgebrannt. Bei Hoffnungslosigkeit oder Gedanken, nicht mehr leben zu wollen, zählt sofortige Hilfe.",
    safetyNote: {
      title: "Diese Zeichen gehören nicht in eine Waage, sondern zu Menschen, die helfen",
      body: "Gedanken, dir oder deinem Kind etwas anzutun oder nicht mehr leben zu wollen: sofort 112 rufen oder in die nächste psychiatrische Notaufnahme gehen und nicht allein bleiben. Zum Reden ist die TelefonSeelsorge rund um die Uhr da (0800 111 0 111 oder 0800 111 0 222). Merkst du, dass du beim schreienden Baby die Kontrolle verlierst: Baby sicher ablegen, Raum kurz verlassen, durchatmen, alle paar Minuten nachschauen, Hilfe holen. Hält Erschöpfung oder Niedergeschlagenheit an, sprich zeitnah mit deiner Hausarztpraxis.",
    },
    figureId: "br2-balance",
    lab: "energy-balance",
    quiz: {
      question:
        "Was sagt das BR²-Modell von Mikolajczak und Roskam (2018) über die Entstehung von Parental Burnout?",
      answer:
        "Das Risiko steigt, wenn Belastungen die Ressourcen auf Dauer überwiegen; an beiden Seiten lässt sich etwas verändern.",
      wrong: [
        "Allein die Anzahl der Kinder und ihre Schlafdauer legen fest, ob Eltern ausbrennen, deshalb lässt sich vorbeugend nichts tun.",
        "Wer gut organisiert ist und hohe Ansprüche an sich stellt, ist vor Parental Burnout zuverlässig geschützt.",
      ],
      explanation:
        "BR² betrachtet das Verhältnis von Belastungen und Ressourcen. Perfektionismus gilt darin als Belastung, nicht als Schutz. Die Befunde stammen aus einer Befragung zu zwei Zeitpunkten und beweisen keine Ursache im Einzelfall.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Belastung, Ressource oder Warnzeichen?",
      instruction:
        "Ordne sechs Beispiele aus fiktiven Familien ein. Warnzeichen brauchen zuerst persönliche oder ärztliche Hilfe.",
      categories: [
        "Veränderbare Belastung",
        "Ressource, die trägt",
        "Warnzeichen: zuerst Hilfe holen",
      ],
      entries: [
        {
          text: "Alex backt für jedes Kita-Fest nachts drei Bleche Muffins, damit niemand schlecht denkt.",
          target: 0,
          feedback:
            "Hoher Anspruch bei wenig Schlaf ist eine Belastung, an der sich etwas ändern lässt: Ein Teller Obst genügt.",
        },
        {
          text: "Kim hat dienstags von halb fünf bis fünf Uhr frei, weil Alex und Sam Noah mitnehmen.",
          target: 1,
          feedback:
            "Verlässliche Unterstützung von außen und freie Zeit gelten im BR²-Modell beide als Ressourcen.",
        },
        {
          text: "Ein Vater sagt seit Tagen: „Ohne mich wären alle besser dran.“",
          target: 2,
          feedback:
            "Solche Sätze immer ernst nehmen und direkt ansprechen. Nicht allein lassen; bei akuter Gefahr 112, zum Reden rund um die Uhr die TelefonSeelsorge.",
        },
        {
          text: "Sams Woche hat vier Kurstermine der Kinder, zu denen immer jemand fahren muss.",
          target: 0,
          feedback:
            "Termine lassen sich streichen oder teilen. Eine Pause von einem Kurs ist kein Versagen.",
        },
        {
          text: "Alex und Sam teilen sonntags auf, wer welchen Abend komplett übernimmt und wer frei hat.",
          target: 1,
          feedback:
            "Unterstützendes Co-Parenting zählt im BR²-Modell zu den Ressourcen.",
        },
        {
          text: "Eine Mutter fühlt drei Wochen nach der Geburt nur noch Leere und kann auch dann nicht schlafen, wenn das Baby schläft.",
          target: 2,
          feedback:
            "Das kann auf eine Depression rund um die Geburt hinweisen, und die ist gut behandelbar. Hebamme, Frauenarzt- oder Hausarztpraxis sind jetzt die richtige Adresse.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim (alleinerziehend, Noah 4 Jahre) schreibt: „Ich mache alles, aber nichts richtig.“ Sortiere ihre Lage nach BR²: eine Belastung, die sich kaum ändern lässt, eine veränderbare Belastung und zwei Ressourcen. Schlage dann höchstens drei kleine Schritte vor.",
        hints: [
          "Alleinverantwortung und Beruf sind da; Ansprüche und Zusatztermine lassen sich eher verändern.",
          "Ressourcen können Menschen, feste Zeiten oder Beratungsstellen sein.",
          "Formuliere Schritte so klein, dass sie in dieser Woche beginnen können.",
        ],
        model:
          "Kaum zu ändern ist gerade, dass Kim allein verantwortlich ist und arbeitet. Veränderbar ist der Anspruch, jeden Abend frisch zu kochen und samstags ein Ausflugsprogramm zu bieten. Als Ressourcen hat sie Noahs Kita-Platz und Alex und Sam aus der Nachbarschaft. Drei Schritte: Erstens gibt es zweimal pro Woche Brotzeit ohne schlechtes Gewissen. Zweitens gehört ihr am Dienstag die halbe Stunde, in der Noah bei Mika spielt, und zwar ohne Hausarbeit. Drittens ruft sie bei der Erziehungsberatung an, kostenlos und vertraulich. Wenn die Erschöpfung bleibt, spricht sie mit ihrer Hausarztpraxis.",
        criteria: [
          "Ich trenne veränderbare von kaum veränderbaren Belastungen.",
          "Ich nenne mindestens zwei konkrete Ressourcen.",
          "Ich schlage höchstens drei kleine Schritte vor und stelle keine Diagnose.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: In einem Forum steht: „Der BR²-Test beweist: Wer mehr Stress als Ressourcen hat, bekommt Burnout und wird gewalttätig. Einziger Ausweg ist ein Elternkurs, der wirkt für immer.“ Korrigiere die drei Fehler mit den Studien aus dieser Lektion, ohne die Gefahr kleinzureden.",
        hints: [
          "Was für eine Studie war die BR²-Untersuchung, und was kann sie nicht beweisen?",
          "Mikolajczak et al. (2019) fanden in zwei Längsschnittstudien, dass Burnout späterer Vernachlässigung und Gewalt vorausging. Was heißt das für eine einzelne Person?",
          "Was zeigt die Cochrane-Übersicht nach sechs Monaten und nach einem Jahr?",
        ],
        model:
          "Erstens: Die BR²-Studie befragte 923 Eltern zu zwei Zeitpunkten. Sie zeigt einen deutlichen Zusammenhang zwischen der Bilanz und Burnout-Werten, aber keinen Automatismus für eine einzelne Person, und der Fragebogen ersetzt keine Diagnose. Zweitens: In zwei Längsschnittstudien sagte Parental Burnout spätere Fluchtgedanken, Vernachlässigung und Gewalt gegenüber Kindern statistisch voraus (Mikolajczak et al. 2019). Das ist ein ernster Grund, früh zu helfen, und kein Urteil über jeden erschöpften Menschen. Wer Hilfe sucht, schützt sich und sein Kind. Drittens: Elterntrainings in Gruppen verbesserten das Befinden kurzfristig, meist in eher kleinem Ausmaß. Nach sechs Monaten waren noch Stress und Zuversicht besser, nach einem Jahr war kein Effekt mehr nachweisbar (Barlow et al. 2014). Sinnvoll ist deshalb eine Mischung: Ansprüche senken, Unterstützung organisieren, bei Bedarf Beratung und ärztliche Hilfe. Bei akuter Gefahr zählt 112.",
        criteria: [
          "Ich benenne Beobachtungsdaten als Zusammenhang ohne Automatismus.",
          "Ich nehme das Risiko für Kinder ernst, ohne Eltern pauschal zu verurteilen.",
          "Ich gebe die zeitlich begrenzten Effekte der Elterntrainings richtig wieder.",
        ],
      },
    },
    sourceIds: [
      "frontiers-br2",
      "cochrane-elterngruppen",
      "nzfh-elternkurse",
      "nzfh-alleinerziehende",
      "nzfh-partnerschaft",
      "nzfh-kur",
      "sgb5-24",
      "nzfh-schuetteln",
      "telefonseelsorge",
      "hpm-krise",
    ],
    studyCitations: [
      "Mikolajczak & Roskam (2018), Frontiers in Psychology 9: 886, doi:10.3389/fpsyg.2018.00886 (BR²-Modell, 923 Eltern, zwei Zeitpunkte)",
      "Mikolajczak, Brianda, Avalosse & Roskam (2018), Child Abuse & Neglect 80: 134–145, doi:10.1016/j.chiabu.2018.03.025 (Querschnitt, 1 551 Eltern)",
      "Mikolajczak, Gross & Roskam (2019), Clinical Psychological Science, doi:10.1177/2167702619858430 (zwei Längsschnittstudien)",
      "Roskam et al. (2021), Affective Science 2(1): 58–79, doi:10.1007/s42761-020-00028-4 (42 Länder, 17 409 Eltern)",
      "Barlow et al. (2014), Cochrane Database of Systematic Reviews, CD002020 (Elterntrainings in Gruppen, 48 Studien)",
      "Winnicott (1953), International Journal of Psycho-Analysis 34(2): 89–97 (Begriff „gut genug“)",
    ],
  },

  {
    id: "fruehe-hilfen-grenzen-anlaufstellen",
    lb: 6,
    title: "Professionelle Hilfen ohne Scham: Beratung, Depression nach der Geburt & Kinderschutz",
    subtitle: "Die richtige Stelle zur richtigen Zeit finden und bei Verdacht besonnen handeln",
    intro:
      "Hilfe zu holen ist ein Zeichen von Verantwortung. Viele Angebote sind kostenlos, vertraulich und ohne Antrag erreichbar, und trotzdem melden sich Familien oft spät, weil sie sich schämen oder das Jugendamt fürchten. Diese Lektion zeigt dir, welche Stelle wofür da ist und was du tust, wenn du dir ernste Sorgen um ein Kind machst.",
    paragraphs: [
      "Frühe Hilfen begleiten Familien ab der Schwangerschaft und mit Kindern bis 3 Jahre. Sie sind kostenlos, freiwillig und vertraulich; dazu gehören zum Beispiel Familienhebammen, Schreiambulanzen, Familienpatenschaften und offene Sprechstunden (NZFH). Für ältere Kinder und alle Familienformen gibt es die Erziehungs- und Familienberatung: Nach § 28 SGB VIII sollen Beratungsstellen Kinder, Jugendliche und Eltern bei familiären Problemen, Erziehungsfragen sowie Trennung und Scheidung unterstützen. Bundesweit sind das über 1 000 Stellen, streng vertraulich und kostenfrei; die bke berät Eltern und Jugendliche auch online.",
      "Rund um die Geburt sind Stimmungstiefs häufig. Der sogenannte Baby Blues betrifft laut NZFH etwa 50 bis 70 Prozent der Mütter, beginnt meist drei bis fünf Tage nach der Geburt und klingt nach wenigen Tagen ab, spätestens nach etwa zwei Wochen (Deutsche Depressionshilfe). Halten Niedergeschlagenheit, innere Leere, Schuldgefühle oder Schlafstörungen an, kann eine Depression dahinterstecken. Je nach Studie sind etwa 10 bis 20 Prozent der Mütter betroffen, sie kann bis zu einem Jahr nach der Geburt auftreten, und auch Väter können erkranken. Sie ist gut behandelbar. Sprich früh mit Hebamme, Frauenarzt- oder Hausarztpraxis.",
      "Sofortige Hilfe ist nötig, wenn jemand nicht mehr leben will, sich oder dem Kind etwas antun könnte, Stimmen hört oder den Bezug zur Wirklichkeit verliert. Eine solche Psychose nach der Geburt ist selten (etwa 1 bis 2 von 1 000 Müttern), muss aber sofort stationär behandelt werden (Deutsche Depressionshilfe). Dann gilt: nicht allein lassen, 112 rufen oder in eine psychiatrische Notaufnahme fahren.",
      "Schutz vor sexualisierter Gewalt ist Aufgabe der Erwachsenen. „Kein Kind kann sich alleine schützen“, schreibt das Hilfe-Portal Sexueller Missbrauch. Kinder sind besser geschützt, wenn es ihnen gut geht und sie altersgerecht über Körper und Sexualität Bescheid wissen. Hilfreich ist auch die Botschaft: Über Geheimnisse, die sich schlecht anfühlen, darfst du sprechen. Im Alltag passt dazu, dass dein Kind auch zu Küsschen von Verwandten Nein sagen darf. Bei einer Vermutung bleibst du ruhig, hörst zu, glaubst dem Kind und stellst offene Fragen ohne Druck und ohne nach Details zu bohren. Schreib auf, was das Kind gesagt hat. Versprich nicht, alles für dich zu behalten, und stell die verdächtigte Person nicht selbst zur Rede: Die Ansprache sollst du laut Polizeilicher Kriminalprävention der Polizei überlassen.",
      "Hol dir dann fachliche Unterstützung, zum Beispiel beim Hilfe-Telefon Sexueller Missbrauch (0800 22 55 530) oder in einer Fachberatungsstelle. Eine Pflicht, einen Verdacht bei der Polizei anzuzeigen, gibt es laut Hilfe-Portal für Privatpersonen nicht; bei akuter Gefahr für ein Kind informierst du sofort die Polizei (110). Das Jugendamt schätzt bei gewichtigen Anhaltspunkten das Risiko mit mehreren Fachkräften ein, bezieht die Familie in der Regel ein und bietet Hilfen an. In Obhut nehmen muss es ein Kind, wenn eine dringende Gefahr besteht und eine Entscheidung des Gerichts nicht abgewartet werden kann (§ 8a SGB VIII). Auch wenn ein Kind selbst um Obhut bittet, muss das Jugendamt es aufnehmen (§ 42 SGB VIII). Kinder dürfen sich außerdem jederzeit ans Jugendamt wenden und haben Anspruch auf eigene Beratung, unter Umständen ohne Wissen der Eltern (§ 8 SGB VIII).",
    ],
    takeaway:
      "Suizidgedanken oder Lebensgefahr: 112. Akute Gewalt: 110. Anhaltende Niedergeschlagenheit: Hebamme oder Arztpraxis. 0 bis 3 Jahre: Frühe Hilfen. Ältere Kinder und alle Familienformen: Erziehungsberatung nach § 28 SGB VIII. Bei Verdacht auf Missbrauch ruhig bleiben, zuhören, aufschreiben und Fachleute einbeziehen.",
    safetyNote: {
      title: "Wer ist wann erreichbar?",
      body: "Rund um die Uhr: 112 (Lebensgefahr, Suizidgefahr), 110 (akute Gewalt), 116 117 (ärztlicher Bereitschaftsdienst), TelefonSeelsorge 0800 111 0 111 oder 0800 111 0 222, Hilfetelefon Gewalt gegen Frauen 116 016. Zu festen Zeiten: Hilfe-Telefon Sexueller Missbrauch 0800 22 55 530 (Mo, Mi, Fr 9–14 Uhr; Di, Do 15–20 Uhr; nicht an bundesweiten Feiertagen, am 24. und 31. Dezember), Elterntelefon 0800 111 0 550 (Mo, Mi, Fr 9–17 Uhr; Di, Do 9–19 Uhr), Kinder- und Jugendtelefon 116 111 (Mo–Sa 14–20 Uhr), Hilfetelefon Gewalt an Männern 0800 1239900 (Mo–Do 8–20 Uhr, Fr 8–15 Uhr).",
    },
    figureId: "help-triage",
    quiz: {
      question:
        "Ein Kind (6 Jahre) erzählt dir stockend von einem „komischen Geheimnis“ mit einem Bekannten der Familie. Welche Reaktion schützt das Kind?",
      answer:
        "Ruhig zuhören, dem Kind glauben, offen und ohne Druck fragen, das Gesagte notieren und dann fachliche Beratung holen.",
      wrong: [
        "Das Kind genau nach allen Einzelheiten befragen und den Bekannten noch am selben Abend zur Rede stellen, damit er gestehen kann.",
        "Dem Kind fest versprechen, dass niemand davon erfährt, und erst einmal einige Wochen abwarten, ob es noch einmal davon anfängt.",
      ],
      explanation:
        "So rät es das Hilfe-Portal Sexueller Missbrauch. Die Ansprache der verdächtigten Person sollst du laut Polizeilicher Kriminalprävention der Polizei überlassen. Drängende oder geschlossene Fragen können Aussagen verfälschen, und eine vorgewarnte Person kann das Kind unter Druck setzen. Verschwiegenheit zu versprechen würde Hilfe verhindern. Bei akuter Gefahr gilt 110.",
    },
    workshop: {
      kind: "classify",
      title: "Triage-Werkstatt: Welche Hilfe passt jetzt?",
      instruction:
        "Ordne sechs fiktive Situationen der Stelle zu, die als Erstes gefragt ist. Entscheidend sind Gefahr, Tageszeit und Alter des Kindes.",
      categories: [
        "Sofort 112 oder 110",
        "Hebamme oder Arztpraxis",
        "Frühe Hilfen (0–3 Jahre)",
        "Erziehungsberatung § 28 SGB VIII",
      ],
      entries: [
        {
          text: "Eine Mutter hört sechs Tage nach der Geburt Stimmen und ist überzeugt, ihr Baby sei ausgetauscht worden.",
          target: 0,
          feedback:
            "Das passt zu einer Psychose nach der Geburt: selten, aber ein Notfall. Nicht allein lassen, Baby mitversorgen und 112 rufen.",
        },
        {
          text: "Vier Wochen nach der Geburt fühlt sich Jana leer und schuldig, weint täglich und schläft kaum. Gefährliche Gedanken verneint sie.",
          target: 1,
          feedback:
            "Nach vier Wochen ist das kein Baby Blues mehr. Hebamme, Frauenarzt- oder Hausarztpraxis vermitteln die Behandlung; Frühe Hilfen können zusätzlich entlasten.",
        },
        {
          text: "Alex und Sam suchen für Mika (10 Monate) nach Entlastung im Alltag, weil Familie und Freunde weit weg wohnen.",
          target: 2,
          feedback:
            "Frühe Hilfen vermitteln zum Beispiel Familienpatenschaften, kostenlos, freiwillig und vertraulich.",
        },
        {
          text: "Zu Hause bei einem Schulfreund von Lina (8 Jahre) wird seit Monaten gestritten, seine Eltern denken über eine Trennung nach.",
          target: 3,
          feedback:
            "Für Familienkonflikte, Trennung und Kinder über 3 Jahren ist die Erziehungsberatung nach § 28 SGB VIII zuständig. Auch Kinder dürfen sich dort melden.",
        },
        {
          text: "Am Abend droht ein Mann im Treppenhaus, seine Partnerin und das Kind zu schlagen.",
          target: 0,
          feedback:
            "Akute Bedrohung ist ein Fall für die Polizei: 110. Das Hilfetelefon 116 016 berät danach rund um die Uhr.",
        },
        {
          text: "Kim streitet mit Noah (5 Jahre) fast jeden Abend und wünscht sich neue Ideen, bevor alles festfährt.",
          target: 3,
          feedback:
            "Beratung ist auch für alltägliche Erziehungsfragen da. Du musst nicht warten, bis nichts mehr geht.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Eine Freundin sagt vier Wochen nach der Geburt: „Ich bin eine schlechte Mutter. Wenn ich das jemandem erzähle, nimmt mir das Jugendamt mein Kind weg.“ Schreibe ihr eine kurze, warme Nachricht mit einer sachlichen Einordnung und einem konkreten nächsten Schritt.",
        hints: [
          "Entlaste zuerst: Depressionen rund um die Geburt sind häufig und gut behandelbar.",
          "Erkläre knapp, was Frühe Hilfen und Jugendamt tun (freiwillig, vertraulich; § 8a SGB VIII).",
          "Frage behutsam und direkt nach Gedanken, sich etwas anzutun, und nenne den Weg für den Notfall.",
        ],
        model:
          "„Du bist keine schlechte Mutter, dir geht es gerade schlecht. Das passiert vielen: Je nach Studie bekommen 10 bis 20 Prozent der Mütter rund um die Geburt eine Depression, und sie ist gut behandelbar. Hilfe zu holen ist kein Grund, dir dein Kind wegzunehmen. Die Frühen Hilfen sind freiwillig und vertraulich, und auch das Jugendamt soll zuerst unterstützen. Ein Baby in Obhut nehmen darf es nur, wenn dringende Gefahr das erfordert. Darf ich dich etwas fragen: Denkst du manchmal daran, dir etwas anzutun? Dann rufen wir jetzt 112. Wenn nicht, rufe ich morgen früh mit dir zusammen deine Hebamme oder deine Frauenarztpraxis an, und ich komme mit. Nachts erreichst du die TelefonSeelsorge unter 0800 111 0 111.“",
        criteria: [
          "Meine Nachricht entlastet, ohne die Beschwerden kleinzureden.",
          "Ich ordne Frühe Hilfen und Jugendamt sachlich richtig ein.",
          "Ich nenne einen konkreten nächsten Schritt und den Weg für den Notfall.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Ein Trainer schreibt Lina (8 Jahre) private Nachrichten und sagt ihr, das sei „euer Geheimnis“. Alex will sofort zum Verein fahren und ihn anschreien. Beschreibe ein besonnenes Vorgehen in fünf Schritten und begründe, warum Alex den Trainer nicht zuerst konfrontieren sollte.",
        hints: [
          "Beginne beim Kind: zuhören, glauben, loben, keine bohrenden Fragen.",
          "Sichere, was ihr wisst: Notizen und vorhandene Nachrichten. Verändere oder verschicke nichts.",
          "Wer hilft fachlich, wann gilt 110, und was könnte passieren, wenn der Trainer vorgewarnt ist?",
        ],
        model:
          "Erstens bleibt Alex ruhig und sagt Lina: „Gut, dass du mir das erzählt hast. Du hast nichts falsch gemacht.“ Zweitens hört Alex zu, fragt offen („Was ist dann passiert?“) und bohrt nicht nach. Drittens schreibt Alex Linas Worte mit Datum auf und lässt die Nachrichten auf dem Gerät unverändert. Viertens sorgt die Familie dafür, dass Lina vorerst keinen Kontakt zum Trainer hat, und ruft das Hilfe-Telefon Sexueller Missbrauch unter 0800 22 55 530 oder eine Fachberatungsstelle an, sobald sie erreichbar sind. Fünftens entscheiden sie mit dieser Beratung über Verein, Jugendamt und Polizei. Bei akuter Gefahr rufen sie sofort 110. Alex konfrontiert den Trainer nicht zuerst, weil der Trainer Lina sonst unter Druck setzen, sich absprechen oder Nachrichten löschen könnte. Ob ein Verdacht stimmt, müssen Fachleute klären.",
        criteria: [
          "Das Kind wird gehört, entlastet und nicht ausgefragt.",
          "Ich beziehe eine Fachstelle ein und nenne 110 für akute Gefahr.",
          "Ich begründe, warum eine vorschnelle Konfrontation das Kind gefährden kann.",
        ],
      },
    },
    sourceIds: [
      "nzfh-fruehe-hilfen",
      "kkg-1",
      "sgb8-28",
      "nzfh-beratungsstellen",
      "bke-beratung",
      "nzfh-schwere-gefuehle",
      "depressionshilfe-geburt",
      "schatten-und-licht",
      "hpm-fragen",
      "hpm-praevention",
      "hpm-telefon",
      "hpm-krise",
      "bioeg-praevention-gewalt",
      "polizei-handeln",
      "sgb8-8",
      "sgb8-8a",
      "sgb8-42",
      "telefonseelsorge",
      "hilfe-portal-missbrauch",
      "ngk-kinder",
    ],
  },
];
