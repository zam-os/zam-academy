import type { Lesson } from "../model/types";

export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "schwangerschaft-beikost",
    lb: 5,
    title: "Schwangerschaft, Stillzeit & Beikoststart (1 000 Tage)",
    subtitle: "Infektionsschutz, kritische Supplemente & Beikost-Reifezeichen nach Gesund ins Leben",
    intro:
      "Die ersten 1 000 Tage von der Empfängnis bis zum zweiten Geburtstag stellen besondere fachliche Anforderungen — doch wenige klare Leitplanken schaffen viel Sicherheit statt Dauerstress.",
    paragraphs: [
      "Vor und während der Schwangerschaft gelten laut den aktualisierten Handlungsempfehlungen des Netzwerks Gesund ins Leben (Alaze-Hagemann et al., 2026) wenige, aber verbindliche Schutzregeln: strikt 0 g Alkohol bereits ab Kinderwunsch, höchstens 200 mg Koffein pro Tag (und keine Energy-Drinks), Folsäure (400 µg/Tag ab mindestens 4 Wochen vor Konzeption bzw. 800 µg bei Spätstart, jeweils bis zum Ende der 12. SSW) sowie 100 bis 150 µg Jod/Tag während der gesamten Schwangerschaft und Stillzeit (bei bekannter Schilddrüsenerkrankung erst nach ärztlicher Rücksprache).",
      "Ebenso zentral ist der Schutz vor Lebensmittelinfektionen — besonders Listeriose und Toxoplasmose: Schwangere sollen keine rohen tierischen Lebensmittel essen (kein rohes oder nicht durchgebratenes Fleisch, keine Rohwurst wie Mettwurst oder Salami, keinen rohen Fisch, keine Rohmilch und keinen Rohmilch-Weichkäse). Eier gehören nur auf den Teller, wenn Eigelb und Eiweiß durch Erhitzung vollständig fest sind; Tiefkühlbeeren und rohe Sprossen werden vor dem Verzehr stark durcherhitzt, und auch bei pflanzlichen Ersatzprodukten gelten die Lager- und Hygieneregeln des jeweiligen Produkts sowie die Herstellerangaben.",
      "Im 1. Lebensjahr prägen Stillen bzw. Säuglingsanfangsnahrung und der schrittweise Beikoststart die frühe Nährstoffversorgung und Geschmacksentwicklung (De Cosmi, Scaglioni & Agostoni, 2017). Laut Netzwerk Gesund ins Leben (Abou-Dakn et al., 2024) wird Beikost bei reif geborenen Säuglingen frühestens mit Beginn des 5. Monats (nicht vor 17 Wochen) und spätestens mit Beginn des 7. Monats (nicht nach 26 Wochen) eingeführt — orientiert an individuellen Reifezeichen: Der Zungenstoßreflex lässt nach, das Baby hält seinen Kopf sicher, kann mit leichter Unterstützung aufrecht sitzen und zeigt Interesse an Essen. Auch nach Beikoststart wird Weiterstillen ausdrücklich empfohlen; ein Meiden oder verzögertes Einführen häufiger Allergene (z. B. Fisch, Ei, fein gemahlene Nüsse/Mus) bietet keinen Allergieschutz.",
      "Warum beginnt der „Ernährungsplan für das 1. Lebensjahr“ klassisch mit einem eisenreichen Gemüse-Kartoffel-Fleisch-Brei (oder fachlich gut geplanten Alternativen inkl. 1–2×/Woche auch fettreichem Fisch für EPA/DHA) und verzichtet auf zugesetztes Salz und starken Süßgeschmack? Weil die kindlichen Eisenvorräte nach 4 bis 6 Monaten weitgehend aufgebraucht sind. Zusätzliche Getränke braucht ein voll gestilltes oder mit Anfangsnahrung ernährtes Baby noch nicht — spätestens mit dem 3. Beikostbrei kommt kalt abgelaufenes Leitungswasser (nicht aus Bleileitungen) aus Becher oder Tasse hinzu, ohne Dauernuckeln.",
    ],
    takeaway:
      "Schwangerschaft: 0 g Alkohol, ≤ 200 mg Koffein, Folsäure (400/800 µg bis Ende 12. SSW), Jod (100–150 µg, Schilddrüse ärztlich prüfen) & keine rohen tierischen Produkte / unerhitzten TK-Beeren. Beikost: Beginn 5.–7. Monat (17–26 Wochen) nach Reifezeichen, Weiterstillen und ab 3. Brei Leitungswasser aus dem Becher.",
    safetyNote: {
      title: "Medizinische Begleitung in Schwangerschaft & 1. Lebensjahr",
      body: "Die Beikost-Zeitspanne (17–26 Wochen) gilt für reif geborene, gesunde Säuglinge. Bei Frühgeburtlichkeit, Gestationsdiabetes, Schilddrüsenerkrankungen, rein veganer Kost in Schwangerschaft/Stillzeit/Säuglingsalter oder anhaltenden Trink-/Gedeihsorgen gehören ärztliche Betreuung, Hebamme und qualifizierte Ernährungsberatung zwingend dazu.",
    },
    figureId: "schwangerschaft-beikost",
    quiz: {
      question:
        "Welche Kombination entspricht den Handlungsempfehlungen des Netzwerks Gesund ins Leben für Schwangerschaft und Beikoststart?",
      answer:
        "In der Schwangerschaft keine rohen tierischen Lebensmittel und Eier nur vollständig durchgegart; Beikoststart bei reif geborenen Babys zwischen Beginn 5. und Beginn 7. Monat nach Reifezeichen bei gleichzeitigem Weiterstillen.",
      wrong: [
        "Weichgekochte Eier und rohe Tiefkühlbeeren sind in der Schwangerschaft unbedenklich, und häufige Allergene wie Fisch sollten aus Allergieschutz erst nach dem 2. Geburtstag gegeben werden.",
        "Voll gestillte Babys brauchen schon ab dem 2. Lebensmonat zusätzlich Kräutertee aus der Nuckelflasche, und Beikost startet strikt erst ab dem 9. Monat.",
      ],
      explanation:
        "Laut Netzwerk Gesund ins Leben meiden Schwangere rohe tierische Produkte, essen Eier nur mit festem Eigelb/Eiweiß und erhitzen TK-Beeren/Sprossen stark. Beikost startet je nach Reifezeichen zwischen Beginn 5. (17 Wochen) und Beginn 7. Monat (26 Wochen), Weiterstillen wird empfohlen, und verspätetes Meiden häufiger Allergene schützt nicht vor Allergien.",
    },
    workshop: {
      kind: "classify",
      title: "1 000-Tage-Praxischeck (Alex & Sam)",
      instruction:
        "Ordne jede fiktive Alltagssituation von Alex & Sam der passenden Einordnung nach Netzwerk Gesund ins Leben zu.",
      categories: [
        "Sicher & empfohlen",
        "Infektionsrisiko (Schwangerschaft)",
        "Überholte Beikost-Regel",
      ],
      entries: [
        {
          text: "Schwangere isst hartgekochtes Ei (Eigelb & Eiweiß fest) und heiß aufgekochte TK-Beeren als Kompott.",
          target: 0,
          feedback:
            "Richtig: Vollständig durcherhitzte Eier und stark erhitzte TK-Beeren erfüllen den Schutz vor Salmonellen, Listerien und Noroviren.",
        },
        {
          text: "Schwangere isst Brötchen mit roher Zwiebelmettwurst und ungewaschenen Sprossen direkt aus der Packung.",
          target: 1,
          feedback:
            "Infektionsrisiko: Rohwurst (Toxoplasmose/Listeriose) und unerhitzte rohe Sprossen gehören in der Schwangerschaft gemieden bzw. stark erhitzt.",
        },
        {
          text: "Reif geborenes Baby (21 Wochen) hält den Kopf sicher, sitzt gestützt, der Zungenstoßreflex lässt nach — Eltern bieten ersten Gemüse-Kartoffel-Brei an und stillen weiter.",
          target: 0,
          feedback:
            "Richtig: Das liegt exakt im 17–26-Wochen-Fenster (Beginn 5.–7. Monat) mit klaren Reifezeichen und empfohlenem Weiterstillen.",
        },
        {
          text: "Eltern schieben Fisch und fein gemahlene Nüsse wegen familiärer Allergien pauschal bis zum 2. Geburtstag auf.",
          target: 2,
          feedback:
            "Überholte Regel: Laut Netzwerk Gesund ins Leben bietet das Vermeiden oder Aufschieben häufiger Allergene keinen Allergieschutz (Nüsse für Babys/Kleinkinder natürlich stets nur fein gemahlen oder als glattes Mus!).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im fiktiven Haushalt von Alex & Sam ist eine Schwangerschaft eingetreten. Nenne in 3–5 Sätzen die wichtigsten Lebensmittelinfektions-Schutzregeln (Listeriose/Toxoplasmose, Eier, TK-Beeren/Sprossen) und die zwei Supplement-Anker (Folsäure und Jod inkl. Vorbehalt).",
        hints: [
          "Was gilt für rohe tierische Produkte, Eier sowie TK-Beeren/Sprossen?",
          "Welche Folsäure-Dosis gilt bei frühem Start vs. Spätstart und bis wann?",
          "Welcher Vorbehalt gilt beim Jod-Supplement (100–150 µg/Tag)?",
        ],
        model:
          "Zum Schutz vor Listeriose, Toxoplasmose und anderen Lebensmittelinfektionen meidet die Schwangere alle rohen tierischen Produkte (Rohmilch/-Weichkäse, rohes/nicht durchgegartes Fleisch, Rohwurst, roher Fisch), isst Eier nur mit festem Eigelb und Eiweiß und erhitzt Tiefkühlbeeren sowie rohe Sprossen stark. Bei Folsäure gelten bis zum Ende der 12. SSW 400 µg/Tag ab mindestens 4 Wochen vor Konzeption bzw. sofort 800 µg/Tag bei Spätstart. Zusätzlich empfiehlt das Netzwerk Gesund ins Leben 100 bis 150 µg Jod/Tag während der gesamten Schwangerschaft und Stillzeit — bei bekannter Schilddrüsenerkrankung jedoch ausdrücklich erst nach ärztlicher Rücksprache.",
        criteria: [
          "Ich nenne das Meiden roher tierischer Produkte sowie durcherhitzte Eier und TK-Beeren/Sprossen.",
          "Ich unterscheide Folsäure 400 vs. 800 µg bis Ende der 12. SSW.",
          "Ich nenne Jod 100–150 µg inklusive ärztlicher Rücksprache bei Schilddrüsenerkrankung.",
        ],
      },
      2: {
        prompt:
          "Transfer: Das reif geborene Baby von Alex & Sam ist 5,5 Monate alt. Die Großeltern raten zu einer Nuckelflasche mit gesüßtem Fencheltee und dazu, Fisch erst ab 18 Monaten einzuführen. Formuliere eine freundliche, sachliche Antwort auf Basis des Netzwerks Gesund ins Leben.",
        hints: [
          "Prüfe die Reifezeichen im 5.–7.-Monats-Fenster (17–26 Wochen) und das Weiterstillen.",
          "Wann kommen zusätzliche Getränke dazu, was ist das beste Getränk und aus welchem Gefäß?",
          "Warum sollte Fisch (1–2×/Woche in der Beikost) nicht wegen Allergieangst aufgeschoben werden?",
        ],
        model:
          "Mit 5,5 Monaten liegt das Baby genau im empfohlenen Beikostfenster (Beginn 5. bis Beginn 7. Monat), sofern die Reifezeichen passen (Kopf halten, gestützt sitzen, nachlassender Zungenstoßreflex, Interesse), und es wird einfach weitergestillt. Solange es noch voll gestillt wird, braucht es kein zusätzliches Getränk; spätestens ab dem 3. Brei bieten wir kalt abgelaufenes Leitungswasser aus dem Becher statt gesüßtem Tee aus der Nuckelflasche an, um die Zähne zu schützen. Fisch (auch fettreicher Fisch, 1–2× pro Woche) darf ausdrücklich in die Beikost, weil er wichtige Omega-3-Fettsäuren liefert und ein spätes Meiden häufiger Allergene keinen Schutz vor Allergien bietet.",
        criteria: [
          "Ich nenne das 5.–7.-Monats-Fenster anhand der Reifezeichen und das Weiterstillen.",
          "Ich lehne gesüßten Tee/Nuckelflasche ab und nenne Leitungswasser aus dem Becher ab dem 3. Brei.",
          "Ich erkläre, dass das Aufschieben von Fisch keinen Allergieschutz bietet.",
        ],
      },
    },
    sourceIds: [
      "gil-schwangerschaft",
      "gil-ss-infektionen",
      "gil-stillzeit",
      "gil-beikost",
      "gil-beikost-auswahl",
      "gil-beikost-getraenke",
      "gil-folsaeure",
      "gil-jod",
      "gil-alkohol",
      "gil-koffein",
    ],
    studyCitations: [
      "Alaze-Hagemann, F. et al. (2026). Geburtshilfe und Frauenheilkunde, 86(06), e60–e97 (10.1055/a-2827-5905).",
      "Abou-Dakn, M. et al. (2024). Monatsschrift Kinderheilkunde, 173(S1), 69–93 (10.1007/s00112-024-02014-7).",
      "De Cosmi, V., Scaglioni, S., & Agostoni, C. (2017). Nutrients, 9(2), 107 (10.3390/nu9020107).",
    ],
  },

  {
    id: "sicherheit-kleinkind-essen",
    lb: 5,
    title: "Akute Lebensmittelsicherheit im 1.–4. Lebensjahr",
    subtitle: "Honig-Verbot < 1 J., Aspirationsschutz (Nüsse, Karotten, Trauben) & Rohkost-Regeln",
    intro:
      "Fast alle schweren Ernährungsunfälle im Baby- und Kleinkindalter lassen sich mit vier konkreten, leicht merkbaren Schutzregeln zuverlässig verhindern.",
    paragraphs: [
      "Regel 1 — Botulismus-Schutz im 1. Lebensjahr: Natürlicher Bienenhonig kann Sporen des Bakteriums Clostridium botulinum enthalten. Während der Darm älterer Kinder und Erwachsener diese Sporen abwehrt, können sie im noch unreifen Darm von Säuglingen auskeimen und den lebensbedrohlichen Säuglingsbotulismus auslösen. Das BfR rät daher klar: kein Honig für Säuglinge unter einem Jahr — weder im Brei noch zum Süßen von Tee noch auf Schnuller oder Brustwarze. Normales Erwärmen im Haushalt tötet die Sporen nicht sicher ab.",
      "Regel 2 — Aspirationsschutz exakt nach Textur unterscheiden: Kinder unter vier Jahren tragen das höchste Risiko, kleine oder harte Lebensmittelstücke in die Luftröhre einzuatmen (Aspiration). Laut BfR-Presseinformation 37/2009 geschieht dies bei Nüssen (besonders Erdnüssen) und Karottenstückchen häufiger als bei Spielzeugkleinteilen. Deshalb gilt nach Netzwerk Gesund ins Leben und BIÖG: Nüsse, Erdnüsse und Mandeln niemals im Ganzen oder in gehackten Stücken geben, sondern nur fein gemahlen in Speisen eingerührt oder als glattes Mus. Hartes rohes Wurzelgemüse (z. B. Karotten) und ungeschälte harte Apfelstücke werden durch bloßes Vierteln NICHT sicher — sie gehören für Kleinkinder fein gerieben oder weich gegart! Glatte, weiche runde Lebensmittel (Weintrauben, Kirschtomaten, Oliven) müssen hingegen längs halbiert bzw. längs geviertelt (und entkernt) werden.",
      "Regel 3 — Infektionsschutz bei tierischen Produkten & Tiefkühlbeeren: Da die Immunabwehr im Kleinkindalter noch reift, sollen Kleinkinder laut Netzwerk Gesund ins Leben keine rohen oder nicht durchgegarten tierischen Lebensmittel essen — also kein rohes oder halbgares Fleisch, keine Rohwurst (z. B. Zwiebelmettwurst), keinen rohen Fisch, keine Rohmilch und keinen Rohmilch-Weichkäse sowie keine rohen oder weichen Eier. Fleisch, Fisch, Eier sowie Tiefkühlbeeren und rohe Sprossen werden vor dem Verzehr vollständig durcherhitzt (≥ 70 °C für mindestens 2 Minuten an allen Stellen).",
      "Regel 4 — Salz- und Zucker-Schutz in der Familienkost: Der bekannte DGE-Orientierungswert von höchstens 6 g Salz pro Tag gilt für Erwachsene. Für Kleinkinder von 1 bis 3 Jahren nennt die DGE einen Natrium-Schätzwert von 400 mg pro Tag — das entspricht nur rund 1 g Salz pro Tag. Die einfachste Alltagsregel nach BIÖG lautet daher: Das gemeinsame Familiengericht salzarm kochen, die Kinderportion zuerst abnehmen und erst dann den Erwachsenenteil am Tisch würzen.",
    ],
    takeaway:
      "Kein Honig unter 1 Jahr (BfR Botulismus); Nüsse für Kleinkinder nur fein gemahlen oder als glattes Mus; harte rohe Karotten fein gerieben oder weich gegart; weiche Trauben/Kirschtomaten längs geviertelt; keine rohen tierischen Produkte oder unerhitzten TK-Beeren; Kinderportion vor dem Salzen abnehmen.",
    safetyNote: {
      title: "Notruf 112 bei akuter Atemnot oder schwerer Vergiftung",
      body: "Bei plötzlichem heftigem Husten, pfeifender Atmung, Blauverfärbung oder Atemnot nach dem Essen (Verdacht auf Fremdkörper-Aspiration) sofort den Notruf 112 wählen! Ebenso sofort ärztliche Hilfe holen bei Verdacht auf Säuglingsbotulismus (Muskelschwäche, Trinkschwäche, schlaffe Haltung) oder schwere Lebensmittelinfektion mit Fieber, anhaltendem Erbrechen oder Apathie.",
    },
    figureId: "sicherheit-kleinkind-essen",
    lab: "child-safety",
    quiz: {
      question:
        "Welche Zubereitung schützt ein 2-jähriges Kleinkind fachlich korrekt vor Aspiration?",
      answer:
        "Mandeln fein gemahlen in den Brei rühren, Karotten weich garen oder fein reiben und weiche Weintrauben längs vierteln.",
      wrong: [
        "Rohe Karotten längs vierteln und gehackte Erdnüsse über das Gemüse streuen.",
        "Ganze kernlose Weintrauben und ungeschälte harte Apfelspalten zum Üben des Kauens geben.",
      ],
      explanation:
        "Nüsse im Ganzen oder in Stücken sowie harte rohe Karottenstücke bergen laut BfR, BIÖG und Netzwerk Gesund ins Leben eine hohe Aspirationsgefahr. Nüsse gehören fein gemahlen oder als glattes Mus, harte rohe Karotten fein gerieben oder weich gegart, und glatte runde Früchte wie Trauben längs geviertelt.",
    },
    workshop: {
      kind: "classify",
      title: "Gefahren-Triage am Kleinkind-Tisch",
      instruction:
        "Ordne jede Gefährdung im Baby- und Kleinkindalter der passenden Ursache und Gegenmaßnahme zu.",
      categories: [
        "Botulismus- & Infektionsschutz",
        "Aspirationsschutz (Atemwege)",
        "Sicher & altersgerecht",
      ],
      entries: [
        {
          text: "Natürlicher Bienenhonig im Tee oder auf dem Schnuller bei einem 8 Monate alten Baby.",
          target: 0,
          feedback:
            "Botulismus-Schutz (BfR): Honig kann Clostridium-botulinum-Sporen enthalten und ist im gesamten 1. Lebensjahr strikt tabu.",
        },
        {
          text: "Grob gehackte Cashews und harte rohe Karotten-Viertel für ein 2-jähriges Kind.",
          target: 1,
          feedback:
            "Aspirationsschutz (BfR / BIÖG / Gesund ins Leben): Nüsse nur fein gemahlen/Mus, rohe Karotten fein gerieben oder weich gegart!",
        },
        {
          text: "Ganze Kirschtomaten und ganze kernlose Trauben in der Snack-Schale eines 2,5-jährigen Kindes.",
          target: 1,
          feedback:
            "Aspirationsschutz: Glatte runde Früchte können die Luftröhre verschließen — stets längs vierteln!",
        },
        {
          text: "Weichgekochtes Ei mit flüssigem Eigelb, rohe Mettwurst oder ungekochte TK-Beeren für ein 2-jähriges Kind.",
          target: 0,
          feedback:
            "Infektionsschutz (Gesund ins Leben / BfR): Keine rohen tierischen Produkte und TK-Beeren vollständig durcherhitzen (≥ 70 °C / 2 Min.).",
        },
        {
          text: "Weich gedünstete Karottenstücke, 1 TL fein gemahlene Mandeln im Haferbrei und vor dem Salzen abgenommene Linsensoße (2 Jahre).",
          target: 2,
          feedback:
            "Altersgerecht & sicher: Kein Aspirationsrisiko, kein Honig und Schutz vor zu viel Natrium.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Hauptlabor 5 hast du 10 Familienfälle geprüft. Erkläre in 3–5 Sätzen den entscheidenden Unterschied zwischen dem sicheren Zubereiten von (a) Nüssen, (b) harten rohen Karotten und (c) weichen Weintrauben für ein 2-jähriges Kind — plus die Honig-Regel im 1. Lebensjahr.",
        hints: [
          "Wie werden Nüsse bzw. Erdnüsse sicher angeboten?",
          "Warum reicht Vierteln bei rohen Karotten NICHT, wohl aber bei weichen Trauben?",
          "Welches Risiko steckt hinter Honig unter 1 Jahr?",
        ],
        model:
          "Nüsse und Mandeln dürfen Kleinkinder weder im Ganzen noch in Stücken bekommen, sondern nur fein gemahlen oder als glattes Mus (BfR / Netzwerk Gesund ins Leben). Harte rohe Karotten bergen selbst als Viertel-Sticks noch hohe Aspirationsgefahr und müssen deshalb fein gerieben oder weich gegart werden; weiche, glatte runde Früchte wie Weintrauben oder Kirschtomaten werden dagegen längs geviertelt (und entkernt). Für Säuglinge unter einem Jahr gilt zusätzlich ein striktes Honig-Verbot (auch nicht im Tee oder auf dem Schnuller), um vor Säuglingsbotulismus durch Clostridium-botulinum-Sporen zu schützen.",
        criteria: [
          "Ich nenne Nüsse ausschließlich fein gemahlen oder als glattes Mus.",
          "Ich trenne sauber zwischen harten rohen Karotten (fein gerieben/weich gegart) und weichen Trauben (längs geviertelt).",
          "Ich begründe das Honig-Verbot im 1. Lebensjahr mit Säuglingsbotulismus.",
        ],
      },
      2: {
        prompt:
          "Transfer: Auf einer Familienfeier stehen für das 18 Monate alte Kind von Alex & Sam bereit: gesalzene Linsensuppe mit grob gehackten Walnüssen, ungesüßter Joghurt mit aufgetauten unerhitzten TK-Himbeeren und ganze Kirschtomaten. Erstelle in 4 Sätzen einen sicheren Umbauplan ohne Sonderkosten.",
        hints: [
          "Wie löst du die Walnüsse und das Salz in der Linsensuppe?",
          "Was muss mit den TK-Himbeeren passieren?",
          "Wie bereitest du die Kirschtomaten altersgerecht vor?",
        ],
        model:
          "Zuerst nehmen Alex & Sam die Kinderportion Linsensuppe ab, bevor der Familientopf kräftig gesalzen wird, und rühren fein gemahlene Walnüsse statt gehackter Stücke ein. Die Tiefkühl-Himbeeren werden vor dem Unterrühren in den Joghurt vollständig durcherhitzt (≥ 70 °C für mindestens 2 Minuten) und wieder abgekühlt, damit mögliche Noroviren sicher abgetötet sind. Die Kirschtomaten werden längs geviertelt, damit sie nicht als glatte runde Kugel in die Luftröhre geraten. So isst das Kleinkind sicher am gemeinsamen Essen mit.",
        criteria: [
          "Ich nehme die Kinderportion vor dem Salzen ab und ersetze gehackte durch fein gemahlene Nüsse/Mus.",
          "Ich erhitze die TK-Himbeeren vollständig (≥ 70 °C / 2 Min.) vor dem Servieren.",
          "Ich viertele die Kirschtomaten längs.",
        ],
      },
    },
    sourceIds: [
      "bfr-botulismus",
      "bfr-nuesse",
      "gil-kleinkind",
      "gil-infektionen-kleinkind",
      "bioeg-familienkost",
      "dge-natrium",
      "bfr-infektionen",
    ],
    studyCitations: [
      "Abou-Dakn, M. et al. (2022). Monatsschrift Kinderheilkunde, 171, 7–27 (10.1007/s00112-022-01519-3).",
      "Abou-Dakn, M. et al. (2024). Monatsschrift Kinderheilkunde, 173(S1), 69–93 (10.1007/s00112-024-02014-7).",
    ],
  },

  {
    id: "getraenke-quetschies-brotdose",
    lb: 5,
    title: "Kindgerechte Getränke, Quetschbeutel-Kritik & Kita-/Schul-Brotdose",
    subtitle: "820 ml Wasser, Karies-/Motorik-Schutz & entspannte Baukasten-Pausenbox",
    intro:
      "Im Kinderregal wimmelt es von bunten Quetschbeuteln, „Kinder“-Trinkpäckchen und Comic-Snacks — doch Zähne, Mundmotorik und Sättigung profitieren von schlichten, günstigen Alltagsbausteinen.",
    paragraphs: [
      "Durstlöscher Nummer eins für Kinder ist klares Wasser (Leitungswasser ist in Deutschland ideal; vor der Nutzung kurz ablaufen lassen, bis es kalt läuft) oder ungesüßter, kindgerechter Tee — stets aus Becher oder Tasse statt aus der Dauer-Nuckelflasche. Die D-A-CH-Referenzwerte nennen für Kinder von 1 bis unter 4 Jahren einen Richtwert von 820 ml Wasser über Getränke pro Tag (Netzwerk Gesund ins Leben). Zuckergesüßte Getränke und auch Fruchtsäfte sind bei Kindern mit höherer Energiezufuhr, ungünstigerer Ernährungsqualität und Karies assoziiert; zudem greifen Säuren in Limonade, Saft, Smoothies und Quetschies den Zahnschmelz an.",
      "Warum warnen Netzwerk Gesund ins Leben (2023) und Kinderzahnmedizin ausdrücklich vor Obst-Quetschbeuteln im Alltag, selbst wenn „100 % Frucht — ohne Zuckerzusatz“ aufgedruckt ist? Erstens liefern pürierte Fruchtkonzentrate reichlich leicht verfügbaren Zucker plus Fruchtsäuren. Zweitens verleiten Quetschbeutel genau wie Saugflaschen zum Dauernuckeln, sodass Zähne lange von Zucker und Säure umspült werden. Drittens umgeht das Aussaugen das gründliche Kauen — doch Kauen regt den zahnschützenden Speichelfluss an, trainiert die Mundmotorik und fördert die Sättigungswahrnehmung. Obst gehört daher altersgerecht in Stücken auf den Teller (für Kleinkinder weich bzw. bei runden Früchten längs geviertelt).",
      "Dasselbe gilt für spezielle „Kinderlebensmittel“: Laut Netzwerk Gesund ins Leben braucht ein gesundes Kind keine speziell an Kinder gerichteten Produkte. Im Marktcheck Kinderlebensmittel 2025 der Verbraucherzentrale Baden-Württemberg zeigten viele mit Comicfiguren beworbene Riegel, Kekse und Milchsnacks hohe Zucker- oder Fettgehalte bei deutlich höherem Grundpreis als normale Vollkorn- und Naturprodukte.",
      "Die alltagstaugliche Kita- oder Schul-Brotdose (BIÖG) braucht kein Instagram-Kunstwerk, sondern vier einfache Baukasten-Fächer: (1) eine sättigende Vollkornbasis (Vollkornbrot, -brötchen oder Hafer-Vollkornwaffel), (2) einen milden Eiweiß-Belag oder Dip (Frischkäse, Hummus, Quark, mildes Käsewürfelchen oder gekochtes Ei), (3) buntes, altersgerecht geschnittenes Gemüse und Obst zum Kauen (Paprikastreifen, Gurke, weiche Birne, längs geviertelte Trauben — unter 4 Jahren keine ganzen Nüsse oder harten rohen Karottenstücke!) und (4) Wasser in einer gut zu reinigenden Trinkflasche bzw. im Becher.",
    ],
    takeaway:
      "Wasser oder ungesüßter Tee aus Becher/Tasse (1–< 4 J.: 820 ml Richtwert), Obst zum Kauen statt Quetschbeutel-Dauernuckeln, keine speziellen „Kinderlebensmittel“ nötig — und eine einfache 4-Bausteine-Brotdose schlägt teure Comic-Snacks bei Preis, Zahnschutz und Sättigung.",
    figureId: "getraenke-quetschies-brotdose",
    quiz: {
      question:
        "Warum rät das Netzwerk Gesund ins Leben bei Kleinkindern von Obst-Quetschbeuteln als Alltags-Snack ab — selbst ohne zugesetzten Zucker?",
      answer:
        "Weil sie wie Saugflaschen zum Dauernuckeln von Fruchtzucker und Säuren verleiten (Karies-/Erosionsrisiko) und das für Speichelfluss, Mundmotorik und Sättigung wichtige Kauen umgehen.",
      wrong: [
        "Weil Obst-Quetschbeutel gesetzlich immer zugesetzten Haushaltszucker enthalten müssen.",
        "Weil Kleinkinder grundsätzlich überhaupt kein Obst essen sollten.",
      ],
      explanation:
        "Auch „100 % Frucht — ohne Zuckerzusatz“ enthält konzentrierten Fruchtzucker und Fruchtsäuren. Dauernuckeln umspült die Milchzähne anhaltend, während gründliches Kauen von altersgerechten Obststücken den Speichelfluss und die Mundmotorik fördert.",
    },
    workshop: {
      kind: "classify",
      title: "Brotdosen- & Getränke-Check (Alex & Sam)",
      instruction:
        "Sortiere jede Pausenbox- oder Getränke-Wahl für ein 3- bis 5-jähriges Kita-Kind fachlich ein.",
      categories: [
        "Zahnschonend & alltagstauglich",
        "Karies- & Dauernuckel-Falle",
        "Marketing- & Aspirationsfalle",
      ],
      entries: [
        {
          text: "Kalt abgelaufenes Leitungswasser aus dem offenen Becher zu den Mahlzeiten und zwischendurch.",
          target: 0,
          feedback:
            "Richtig: Wasser ist der ideale Durstlöscher (Richtwert 1–< 4 J.: 820 ml/Tag), zucker- und säurefrei und schützt die Milchzähne.",
        },
        {
          text: "„100 % Bio-Frucht“-Quetschbeutel zum Nuckeln im Kinderwagen plus süße „Kinder“-Fruchtschorle aus der Nuckelflasche.",
          target: 1,
          feedback:
            "Karies- & Dauernuckel-Falle: Ständiges Nuckeln von Fruchtzucker und Fruchtsäuren erhöht das Karies- und Erosionsrisiko deutlich und umgeht das Kauen.",
        },
        {
          text: "Vollkornbrot mit Hummus, Gurken- und Paprikastreifen sowie längs geviertelte kernlose Weintrauben.",
          target: 0,
          feedback:
            "Richtig: Alle vier Baukasten-Kriterien erfüllt — Vollkorn, Eiweiß, buntes Gemüse/Obst zum Kauen und altersgerechter Aspirationsschutz.",
        },
        {
          text: "Bunter „Kinder-Knusperriegel“ mit Comic-Bär (36 g Zucker/100 g) plus ganze Haselnüsse in der Dose für ein 3-jähriges Kind.",
          target: 2,
          feedback:
            "Doppelte Falle: Teure Zucker-Marketingware (VZ Marktcheck 2025) UND akute Aspirationsgefahr durch ganze Nüsse unter 4 Jahren!",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam liest auf einem Quetschbeutel „100 % Bio-Frucht, ohne Zuckerzusatz“ und denkt, das sei genauso gut wie ein Apfel. Erkläre in 3–5 Sätzen die drei fachlichen Kritikpunkte an Quetschbeuteln und nenne die bessere Alternative.",
        hints: [
          "Was passiert mit Zähnen durch Fruchtzucker, Säuren und Dauernuckeln?",
          "Welche Rolle spielt gründliches Kauen für Speichelfluss, Mundmotorik und Sättigung?",
          "Was passt stattdessen in die Hand bzw. Brotdose (inkl. Wasser aus Becher/Tasse)?",
        ],
        model:
          "Auch ein Quetschbeutel mit „100 % Frucht, ohne Zuckerzusatz“ liefert konzentrierten Fruchtzucker und Fruchtsäuren. Erstens verleitet der Ausgießer laut Netzwerk Gesund ins Leben wie eine Saugflasche zum Dauernuckeln, wodurch Karies- und Zahnschmelzerosion steigen. Zweitens entfällt das gründliche Kauen, das den zahnschützenden Speichelfluss anregt und die Mundmotorik trainiert; drittens sättigt püriertes Obst schlechter als gekautes. Besser sind altersgerechte Obststücke zum Kauen (z. B. weiche Birne oder längs geviertelte Trauben) kombiniert mit Wasser aus Becher oder Tasse.",
        criteria: [
          "Ich erkläre, dass „ohne Zuckerzusatz“ weiterhin Fruchtzucker und Säuren bedeutet.",
          "Ich nenne Dauernuckeln/Kariesrisiko sowie das fehlende Kauen (Speichelfluss/Motorik).",
          "Ich schlage altersgerechte Obststücke plus Wasser aus Becher/Tasse vor.",
        ],
      },
      2: {
        prompt:
          "Transfer: Plane eine entspannte 5-Minuten-Kita-Brotdose für das 3-jährige Kind von Alex & Sam ohne spezielle Kinderlebensmittel — inklusive Getränk, Zahnschutz und Aspirationssicherheit.",
        hints: [
          "Nutze das 4-Bausteine-Schema (Vollkorn + Eiweiß + Gemüse/Obst + Wasser).",
          "Achte bei einem 3-jährigen Kind auf sichere Schnitte (keine ganzen Nüsse, keine harten rohen Karottenstücke, Trauben längs vierteln).",
          "Erwähne feste Essenspausen als Zahnpausen.",
        ],
        model:
          "In die 5-Minuten-Kita-Brotdose kommen ein weiches Vollkornbrot mit mildem Frischkäse oder Hummus (Vollkorn + Eiweiß), schmale Paprika- und Gurkenstreifen sowie längs geviertelte kernlose Trauben oder weiche Birnenspalten — bewusst ohne ganze Nüsse und ohne harte rohe Karottenstücke. Dazu bekommt das Kind kalt abgelaufenes Leitungswasser für den Becher. Durch die feste Frühstückszeit in der Kita bleiben zwischen den Mahlzeiten klare Essens- und Zahnpausen ohne Dauernuckeln oder teure Comic-Snacks.",
        criteria: [
          "Ich kombiniere Vollkorn, Eiweißbaustein, buntes Gemüse/Obst und Wasser.",
          "Ich beachte den altersgerechten Aspirationsschutz für ein 3-jähriges Kind.",
          "Ich begründe den Verzicht auf Kinder-Snacks/Quetschies mit Zahnschutz oder Essenspausen.",
        ],
      },
    },
    sourceIds: [
      "gil-kleinkind-getraenke",
      "gil-quetschies",
      "gil-kleinkind",
      "gil-beikost-getraenke",
      "bioeg-kita",
      "bioeg-kinderernaehrung",
      "vz-kinderlebensmittel",
      "lebensmittelklarheit-zucker",
    ],
    studyCitations: [
      "Abou-Dakn, M. et al. (2022). Monatsschrift Kinderheilkunde, 171, 7–27 (10.1007/s00112-022-01519-3).",
    ],
  },
];
