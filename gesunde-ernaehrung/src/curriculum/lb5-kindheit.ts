import type { Lesson } from "../model/types";

export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "schwangerschaft-beikost",
    lb: 5,
    title: "Schwangerschaft, Stillzeit & Beikoststart (1 000 Tage)",
    subtitle: "Infektionsschutz, kritische Supplemente & Beikost-Reifezeichen nach Gesund ins Leben",
    intro:
      "Die ersten 1 000 Tage von der Empfängnis bis zum zweiten Geburtstag stellen besondere fachliche Anforderungen — doch wenige klare Leitplanken schaffen Orientierung statt Dauerstress.",
    paragraphs: [
      "Vor und während der Schwangerschaft gelten laut den aktualisierten Handlungsempfehlungen des Netzwerks Gesund ins Leben (Alaze-Hagemann et al., 2026) wenige, aber verbindliche Schutzregeln: strikt 0 g Alkohol bereits ab Kinderwunsch, höchstens 200 mg Koffein pro Tag (und keine Energy-Drinks), Folsäure (400 µg/Tag ab mindestens 4 Wochen vor Konzeption bzw. 800 µg bei Spätstart, jeweils bis zum Ende der 12. SSW) sowie ein Jod-Supplement. Hier lohnt präzises Trennen: In der Schwangerschaft empfiehlt das Netzwerk Gesund ins Leben 100 bis 150 µg Jod/Tag, in der Stillzeit 100 µg Jod/Tag (die DGE nennt in der FAQ Jod für Schwangere und Stillende 100 [bis 150] µg/Tag) — bei bekannter Schilddrüsenerkrankung jeweils erst nach ärztlicher Rücksprache.",
      "Ebenso zentral ist der Schutz vor Lebensmittelinfektionen — besonders Listeriose und Toxoplasmose: Schwangere meiden alle rohen tierischen Lebensmittel (rohes oder nicht durchgebratenes Fleisch, Rohwurst wie Mettwurst oder Salami, rohen Fisch, Rohmilch und Rohmilch-Weichkäse), zusätzlich aber auch geräucherten Fisch, Weichkäse mit Oberflächenschmiere sowie halbfesten Blauschimmelkäse (z. B. Gorgonzola). Gegen Toxoplasmose gehört zudem gründliches Waschen oder Schälen von bodennah wachsendem Obst, Gemüse, Salaten und Kräutern dazu. Eier werden nur mit vollständig festem Eigelb und Eiweiß gegessen; rohe Sprossen werden stark durcherhitzt, Tiefkühlbeeren laut BfR auf etwa 90 °C (kurz sprudelnd aufkochen), und bei pflanzlichen Ersatzprodukten gelten die Lager- und Hygieneregeln des jeweiligen Produkts sowie die Herstellerangaben.",
      "Im 1. Lebensjahr prägen Stillen bzw. Säuglingsanfangsnahrung und der schrittweise Beikoststart die frühe Nährstoffversorgung und Geschmacksentwicklung (De Cosmi, Scaglioni & Agostoni, 2017). Laut Netzwerk Gesund ins Leben (Abou-Dakn et al., 2024) wird Beikost bei reif geborenen Säuglingen frühestens mit Beginn des 5. Monats (nicht vor 17 Wochen) und spätestens mit Beginn des 7. Monats (nicht nach 26 Wochen) eingeführt — orientiert an individuellen Reifezeichen: Der Zungenstoßreflex lässt nach, das Baby hält seinen Kopf sicher, kann mit leichter Unterstützung aufrecht sitzen und zeigt Interesse an Essen. Auch nach Beikoststart wird Weiterstillen ausdrücklich empfohlen; ein Meiden oder verzögertes Einführen häufiger Allergene (z. B. Fisch, Ei, fein gemahlene Nüsse/Mus) bietet keinen Allergieschutz.",
      "Warum beginnt der „Ernährungsplan für das 1. Lebensjahr“ klassisch mit einem eisenreichen Gemüse-Kartoffel-Fleisch-Brei (oder fachlich geplanten Alternativen inkl. 1–2×/Woche auch fettreichem Fisch für EPA/DHA) und verzichtet auf zugesetztes Salz und starken Süßgeschmack? Weil die kindlichen Eisenvorräte nach 4 bis 6 Monaten weitgehend aufgebraucht sind. Zwei wichtige Praxishinweise des Netzwerks Gesund ins Leben: Säuglinge, die ausschließlich selbst zubereitete Breie erhalten, sollten etwa 50 µg Jod pro Tag als Supplement bekommen (handelsübliche Getreidebreie können bereits angereichert sein), und von einer ausschließlich veganen Säuglingsernährung wird wegen des hohen Mangelrisikos ausdrücklich abgeraten. Zusätzliche Getränke braucht ein voll gestilltes oder mit Anfangsnahrung ernährtes Baby noch nicht — spätestens mit dem 3. Beikostbrei kommt kalt abgelaufenes Leitungswasser (nicht aus Bleileitungen) aus Becher oder Tasse hinzu, ohne Dauernuckeln.",
    ],
    takeaway:
      "Schwangerschaft: 0 g Alkohol, ≤ 200 mg Koffein, Folsäure (400/800 µg bis Ende 12. SSW), Jod (Schwangerschaft 100–150 µg / Stillzeit 100 µg nach GIL; bei Schilddrüsenerkrankung erst ärztlich klären), keine rohen tierischen Produkte, kein geräucherter Fisch/Schmiere-/Blauschimmelkäse, bodennahes Obst/Gemüse waschen/schälen, TK-Beeren ~90 °C. Beikost: Beginn 5.–7. Monat (17–26 Wochen) nach Reifezeichen, Weiterstillen, bei nur selbst gekochtem Brei ~50 µg Jod/Tag beachten, ab 3. Brei Leitungswasser aus dem Becher.",
    safetyNote: {
      title: "Medizinische Begleitung in Schwangerschaft & 1. Lebensjahr",
      body: "Die Beikost-Zeitspanne (17–26 Wochen) gilt für reif geborene, gesunde Säuglinge. Das Netzwerk Gesund ins Leben rät von einer ausschließlich veganen Säuglingsernährung ab; soll sie dennoch umgesetzt werden, ist eine dauerhafte ärztliche und qualifizierte ernährungstherapeutische Begleitung samt Vitamin-B12- und kritischer Nährstoff-Supplementierung zwingend nötig. Dasselbe gilt bei Frühgeburtlichkeit, Gestationsdiabetes, Schilddrüsenerkrankungen oder anhaltenden Trink-/Gedeihsorgen.",
    },
    figureId: "schwangerschaft-beikost",
    quiz: {
      question:
        "Welche Kombination entspricht den Handlungsempfehlungen des Netzwerks Gesund ins Leben für Schwangerschaft, Stillzeit und Beikoststart?",
      answer:
        "In der Schwangerschaft keine rohen tierischen Produkte, keinen geräucherten Fisch/Weichkäse mit Schmiere und bodennahes Gemüse gründlich waschen/schälen; Beikoststart bei reif geborenen Babys zwischen Beginn 5. und Beginn 7. Monat nach Reifezeichen bei gleichzeitigem Weiterstillen.",
      wrong: [
        "Weichgekochte Eier, geräucherter Lachs und unerhitzte Tiefkühlbeeren sind in der Schwangerschaft unbedenklich, und häufige Allergene wie Fisch sollten aus Allergieschutz erst nach dem 2. Geburtstag gegeben werden.",
        "Voll gestillte Babys brauchen schon ab dem 2. Lebensmonat zusätzlich Kräutertee aus der Nuckelflasche, und Beikost startet strikt erst ab dem 9. Monat.",
      ],
      explanation:
        "Laut Netzwerk Gesund ins Leben meiden Schwangere rohe tierische Produkte, geräucherten Fisch, Weichkäse mit Oberflächenschmiere sowie Blauschimmelkäse, waschen/schälen bodennahes Obst und Gemüse gründlich und erhitzen Eier vollständig (TK-Beeren laut BfR auf ~90 °C). Beikost startet je nach Reifezeichen zwischen Beginn 5. (17 Wochen) und Beginn 7. Monat (26 Wochen) bei empfohlenem Weiterstillen.",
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
          text: "Schwangere isst hartgekochtes Ei (Eigelb & Eiweiß fest), gründlich gewaschenes Gemüse und auf ca. 90 °C aufgekochte TK-Beeren als Kompott.",
          target: 0,
          feedback:
            "Richtig: Vollständig durchgegarte Eier, gewaschenes Gemüse und auf etwa 90 °C erhitzte TK-Beeren erfüllen den Schutz vor Salmonellen, Toxoplasmen, Listerien und Noroviren.",
        },
        {
          text: "Schwangere isst Brötchen mit Räucherlachs, Gorgonzola, roher Zwiebelmettwurst und ungewaschenem Feldsalat.",
          target: 1,
          feedback:
            "Infektionsrisiko: Geräucherter Fisch, Blauschimmelkäse (Listerien), Rohwurst und ungewaschenes bodennahes Gemüse (Toxoplasmose) sind in der Schwangerschaft zu meiden.",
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
          "Im fiktiven Haushalt von Alex & Sam ist eine Schwangerschaft eingetreten. Nenne in 3–5 Sätzen die wichtigsten Lebensmittelinfektions-Schutzregeln (Listeriose/Toxoplasmose inkl. Fisch/Käse/Waschen, Eier, TK-Beeren ~90 °C) und trenne Folsäure sowie Jod in Schwangerschaft vs. Stillzeit sauber.",
        hints: [
          "Was gilt für rohe tierische Produkte, geräucherten Fisch, Weich-/Blauschimmelkäse, bodennahes Gemüse, Eier und TK-Beeren (~90 °C)?",
          "Welche Folsäure-Dosis gilt bei frühem Start vs. Spätstart und bis wann?",
          "Welche Jod-Dosis empfiehlt das Netzwerk Gesund ins Leben in der Schwangerschaft (100–150 µg) vs. in der Stillzeit (100 µg), und welcher Vorbehalt gilt?",
        ],
        model:
          "Zum Schutz vor Listeriose und Toxoplasmose meidet die Schwangere rohe tierische Produkte (Rohmilch/-Weichkäse, rohes/nicht durchgegartes Fleisch, Rohwurst, roher Fisch), aber auch geräucherten Fisch, Weichkäse mit Oberflächenschmiere und halbfesten Blauschimmelkäse; bodennahes Obst, Gemüse und Salate werden gründlich gewaschen oder geschält, Eier nur mit festem Eigelb/Eiweiß gegessen und TK-Beeren laut BfR auf etwa 90 °C aufgekocht. Bei Folsäure gelten bis zum Ende der 12. SSW 400 µg/Tag ab mindestens 4 Wochen vor Konzeption bzw. sofort 800 µg/Tag bei Spätstart. Bei Jod empfiehlt das Netzwerk Gesund ins Leben 100 bis 150 µg/Tag in der Schwangerschaft und 100 µg/Tag in der Stillzeit (DGE FAQ Jod: 100 [bis 150] µg) — bei bekannter Schilddrüsenerkrankung jeweils erst nach ärztlicher Rücksprache.",
        criteria: [
          "Ich nenne rohe Tierprodukte, geräucherten Fisch/Weich- bzw. Blauschimmelkäse, Waschen/Schälen von Gemüse, feste Eier und TK-Beeren (~90 °C).",
          "Ich unterscheide Folsäure 400 vs. 800 µg bis Ende der 12. SSW.",
          "Ich trenne Jod in Schwangerschaft (100–150 µg) und Stillzeit (100 µg nach GIL) inkl. Schilddrüsen-Vorbehalt.",
        ],
      },
      2: {
        prompt:
          "Transfer: Das reif geborene Baby von Alex & Sam ist 5,5 Monate alt. Die Großeltern raten zu einer Nuckelflasche mit gesüßtem Fencheltee und dazu, Fisch erst ab 18 Monaten einzuführen. Formuliere eine freundliche, sachliche Antwort auf Basis des Netzwerks Gesund ins Leben — inkl. Hinweis auf selbst gekochten Brei.",
        hints: [
          "Prüfe die Reifezeichen im 5.–7.-Monats-Fenster (17–26 Wochen) und das Weiterstillen.",
          "Wann kommen zusätzliche Getränke dazu, was ist das beste Getränk und aus welchem Gefäß?",
          "Warum sollte Fisch (1–2×/Woche) nicht aufgeschoben werden, und worauf achten Eltern bei ausschließlich selbst gekochtem Brei (~50 µg Jod/Tag)?",
        ],
        model:
          "Mit 5,5 Monaten liegt das Baby genau im empfohlenen Beikostfenster (Beginn 5. bis Beginn 7. Monat), sofern die Reifezeichen passen (Kopf halten, gestützt sitzen, nachlassender Zungenstoßreflex, Interesse), und es wird einfach weitergestillt. Solange es noch voll gestillt wird, braucht es kein zusätzliches Getränk; spätestens ab dem 3. Brei bieten wir kalt abgelaufenes Leitungswasser aus dem Becher statt gesüßtem Tee aus der Nuckelflasche an, um die Zähne zu schützen. Fisch (auch fettreicher Fisch, 1–2× pro Woche) darf ausdrücklich in die Beikost, weil er wichtige Omega-3-Fettsäuren liefert und ein spätes Meiden häufiger Allergene keinen Schutz vor Allergien bietet; kochen wir die Breie ausschließlich selbst, sprechen wir zudem das Jod-Supplement (ca. 50 µg/Tag laut Gesund ins Leben) kinderärztlich ab.",
        criteria: [
          "Ich nenne das 5.–7.-Monats-Fenster anhand der Reifezeichen und das Weiterstillen.",
          "Ich lehne gesüßten Tee/Nuckelflasche ab und nenne Leitungswasser aus dem Becher ab dem 3. Brei.",
          "Ich erkläre, dass das Aufschieben von Fisch keinen Allergieschutz bietet (und beachte ggf. 50 µg Jod bei nur selbst gekochtem Brei).",
        ],
      },
    },
    sourceIds: [
      "gil-schwangerschaft",
      "gil-ss-infektionen",
      "gil-stillzeit",
      "gil-stillzeit-jod",
      "gil-beikost",
      "gil-beikost-auswahl",
      "gil-beikost-getraenke",
      "gil-folsaeure",
      "gil-jod",
      "dge-jod",
      "gil-alkohol",
      "gil-koffein",
      "bfr-vorkochen",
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
      "Wichtige, vermeidbare Ernährungsrisiken im Baby- und Kleinkindalter lassen sich mit vier konkreten, leicht merkbaren Schutzregeln deutlich verringern.",
    paragraphs: [
      "Regel 1 — Botulismus-Schutz im 1. Lebensjahr: Natürlicher Bienenhonig kann Sporen des Bakteriums Clostridium botulinum enthalten. Während der Darm älterer Kinder und Erwachsener diese Sporen abwehrt, können sie im noch unreifen Darm von Säuglingen auskeimen und den lebensbedrohlichen Säuglingsbotulismus auslösen. Das BfR rät daher klar: kein Honig für Säuglinge unter einem Jahr — weder im Brei noch zum Süßen von Tee noch auf Schnuller oder Brustwarze. Normales Erwärmen im Haushalt tötet die Sporen nicht sicher ab.",
      "Regel 2 — Aspirationsschutz exakt nach Alter und Textur unterscheiden: Kinder unter vier Jahren tragen das höchste Risiko, kleine oder harte Lebensmittelstücke in die Luftröhre einzuatmen (Aspiration). Laut BfR-Presseinformation 37/2009 geschieht dies bei Nüssen (besonders Erdnüssen) und Karottenstückchen häufiger als bei Spielzeugkleinteilen. Deshalb gilt nach Netzwerk Gesund ins Leben und BIÖG: Nüsse, Erdnüsse und Mandeln niemals im Ganzen oder in gehackten Stücken geben, sondern nur fein gemahlen eingerührt oder glattes Mus dünn aufgestrichen bzw. in Brei/Soße gerührt (keine zähen Löffel pur). Hartes rohes Wurzelgemüse (z. B. Karotten) und ungeschälte harte Apfelstücke werden durch bloßes Vierteln NICHT sicher — sie gehören für Kleinkinder fein gerieben, püriert oder weich gegart (Gesund ins Leben). Glatte, weiche runde Lebensmittel wie Weintrauben, Kirschtomaten oder Oliven rät das BIÖG für Babys im 1. Lebensjahr ganz zu meiden; für Kleinkinder gilt laut NHS: stets längs vierteln und Kerne entfernen.",
      "Regel 3 — Infektionsschutz bei tierischen Produkten & Tiefkühlbeeren: Da die Immunabwehr im Kleinkindalter noch reift, sollen Kleinkinder laut Netzwerk Gesund ins Leben keine rohen oder nicht durchgegarten tierischen Lebensmittel essen — also kein rohes oder halbgares Fleisch, keine kalt gegessene Rohwurst (z. B. Zwiebelmettwurst), keinen rohen Fisch, keine Rohmilch und keinen Rohmilch-Weichkäse sowie keine rohen oder weichen Eier. Fleisch, Fisch, Eier und rohe Sprossen werden vor dem Verzehr vollständig durcherhitzt (≥ 70 °C für mindestens 2 Minuten an allen Stellen). Für Tiefkühlbeeren gilt laut BfR wegen hitzeresistenter Viren (z. B. Noroviren) sogar eine strengere Schwelle: vor dem Verzehr auf etwa 90 °C (kurz sprudelnd aufkochen) durcherhitzen und danach abkühlen lassen.",
      "Regel 4 — Salz- und Zucker-Schutz in der Familienkost: Der bekannte DGE-Orientierungswert von höchstens 6 g Salz pro Tag gilt für Erwachsene. Für Kleinkinder von 1 bis 3 Jahren nennt die DGE einen Natrium-Schätzwert von 400 mg pro Tag — das entspricht nur rund 1 g Salz pro Tag. Die einfachste Alltagsregel nach BIÖG lautet daher: Das gemeinsame Familiengericht salzarm kochen, die Kinderportion zuerst abnehmen und erst dann den Erwachsenenteil am Tisch würzen — und Kinder stets aufrecht sitzend und beaufsichtigt essen lassen, nicht im Gehen oder im fahrenden Buggy.",
    ],
    takeaway:
      "Kein Honig unter 1 Jahr (BfR Botulismus); Nüsse für Kleinkinder nur fein gemahlen oder als dünn aufgestrichenes/eingerührtes Mus; harte rohe Karotten fein gerieben oder weich gegart; glatte runde Früchte wie Trauben bei Babys meiden (BIÖG) und für Kleinkinder längs vierteln (NHS); tierische Produkte ≥ 70 °C (2 Min.), Tiefkühlbeeren auf ~90 °C aufkochen (BfR); Kinderportion vor dem Salzen abnehmen.",
    safetyNote: {
      title: "Notruf 112 & Erste Hilfe bei Verschlucken (Aspiration)",
      body: "Bei plötzlichem heftigem Husten, pfeifender Atmung, Blauverfärbung oder Atemnot sofort Notruf 112 wählen (lassen)! Kann das Kind noch kräftig husten, zum Weiterhusten ermutigen. Ist Husten nicht möglich oder wirkungslos, bis zum Eintreffen der Hilfe im Wechsel 5 kräftige Rückenschläge zwischen die Schulterblätter und 5 Stöße anwenden — streng nach Alter getrennt (Gesundheitsportal): im 1. Lebensjahr ausschließlich 5 Bruststöße mit zwei Fingern/Daumen (NIEMALS Bauchstöße bei Babys!), ab dem 1. Geburtstag 5 Bauchstöße. Ein praktischer Kurs „Erste Hilfe am Kind“ (BIÖG / DRK) trainiert diese Handgriffe sicher. Bei Verdacht auf Botulismus (Trink-/Muskelschwäche) oder schwere Infektion ebenfalls sofort ärztliche Hilfe / 112 holen.",
    },
    figureId: "sicherheit-kleinkind-essen",
    lab: "child-safety",
    quiz: {
      question:
        "Welche Zubereitung schützt ein 2-jähriges Kleinkind fachlich korrekt vor Aspiration und Lebensmittelinfektionen?",
      answer:
        "Mandeln fein gemahlen in den Brei rühren, Karotten weich garen oder fein reiben, weiche Weintrauben längs vierteln, Eier/Fleisch ≥ 70 °C (2 Min.) durchgaren und TK-Beeren auf etwa 90 °C aufkochen.",
      wrong: [
        "Rohe Karotten längs vierteln, gehackte Erdnüsse über das Gemüse streuen und aufgetaute Tiefkühl-Himbeeren unerhitzt in den Joghurt rühren.",
        "Ganze kernlose Weintrauben, ungeschälte harte Apfelspalten und ein weichgekochtes Ei mit flüssigem Eigelb servieren.",
      ],
      explanation:
        "Nüsse im Ganzen oder in Stücken sowie harte rohe Karottenstücke bergen laut BfR, BIÖG und Netzwerk Gesund ins Leben eine hohe Aspirationsgefahr. Nüsse gehören fein gemahlen/als eingerührtes Mus, harte rohe Karotten fein gerieben oder weich gegart, weiche Trauben für Kleinkinder längs geviertelt (NHS), tierische Speisen ≥ 70 °C (2 Min.) durchgegart und TK-Beeren laut BfR auf etwa 90 °C erhitzt.",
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
            "Aspirationsschutz (BfR / BIÖG / Gesund ins Leben): Nüsse nur fein gemahlen/dünnes Mus, rohe Karotten fein gerieben oder weich gegart!",
        },
        {
          text: "Ganze Kirschtomaten und ganze kernlose Trauben in der Snack-Schale eines 2,5-jährigen Kindes.",
          target: 1,
          feedback:
            "Aspirationsschutz (NHS / BIÖG): Glatte runde Früchte bei Babys meiden und für Kleinkinder stets längs vierteln!",
        },
        {
          text: "Weichgekochtes Ei mit flüssigem Eigelb, rohe Mettwurst oder ungekochte TK-Beeren für ein 2-jähriges Kind.",
          target: 0,
          feedback:
            "Infektionsschutz (Gesund ins Leben / BfR): Keine rohen tierischen Produkte (≥ 70 °C / 2 Min. durchgaren) und TK-Beeren auf etwa 90 °C aufkochen!",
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
          "Wie werden Nüsse bzw. Erdnüsse (inkl. Nussmus) sicher angeboten?",
          "Warum reicht Vierteln bei rohen Karotten NICHT, wohl aber bei weichen Trauben für Kleinkinder (und was gilt bei Babys)?",
          "Welches Risiko steckt hinter Honig unter 1 Jahr?",
        ],
        model:
          "Nüsse und Mandeln dürfen Kleinkinder weder im Ganzen noch in Stücken bekommen, sondern nur fein gemahlen eingerührt oder als glattes Mus dünn aufgestrichen bzw. eingerührt (BfR / Netzwerk Gesund ins Leben). Harte rohe Karotten bergen selbst als Viertel-Sticks noch hohe Aspirationsgefahr und müssen deshalb fein gerieben oder weich gegart werden; glatte runde Früchte wie Weintrauben oder Kirschtomaten werden bei Babys am besten ganz gemieden (BIÖG) und für Kleinkinder längs geviertelt und entkernt (NHS). Für Säuglinge unter einem Jahr gilt zusätzlich ein striktes Honig-Verbot (auch nicht im Tee oder auf dem Schnuller), um vor Säuglingsbotulismus durch Clostridium-botulinum-Sporen zu schützen.",
        criteria: [
          "Ich nenne Nüsse ausschließlich fein gemahlen oder als dünn aufgestrichenes/eingerührtes glattes Mus.",
          "Ich trenne sauber zwischen harten rohen Karotten (fein gerieben/weich gegart) und weichen Trauben (Babys meiden, Kleinkinder längs geviertelt).",
          "Ich begründe das Honig-Verbot im 1. Lebensjahr mit Säuglingsbotulismus.",
        ],
      },
      2: {
        prompt:
          "Transfer: Vor einer Familienfeier planen Alex & Sam das Menü für alle inklusive ihres 18 Monate alten Kindes: Linsensuppe mit Walnuss-Topping, Naturjoghurt mit Tiefkühl-Himbeeren und einen Teller mit Kirschtomaten. Erstelle in 4 Sätzen einen sicheren Zubereitungsplan vor dem Anrichten.",
        hints: [
          "Wie lösen sie Salz und Walnüsse bei der Linsensuppe schon vor dem Würzen?",
          "Auf welche Temperatur müssen die Tiefkühl-Himbeeren laut BfR erhitzt werden?",
          "Wie bereiten sie die Kirschtomaten altersgerecht vor?",
        ],
        model:
          "Zuerst kochen Alex & Sam die Linsensuppe salzarm, schöpfen die Kinderportion vor dem Salzen ab und rühren dort 1 TL fein gemahlene Walnüsse statt gehackter Stücke ein (Erwachsene salzen und toppen ihre Teller selbst). Die Tiefkühl-Himbeeren werden vor dem Unterrühren in den Joghurt laut BfR kurz sprudelnd auf etwa 90 °C aufgekocht und wieder abgekühlt, damit auch hitzeresistente Viren wie Noroviren inaktiviert werden. Die Kirschtomaten für das 18 Monate alte Kind werden längs geviertelt, damit sie nicht als glatte runde Kugel in die Luftröhre geraten. So isst das Kleinkind aufrecht sitzend und beaufsichtigt sicher am gemeinsamen Familienessen mit.",
        criteria: [
          "Ich nehme die Kinderportion vor dem Salzen ab und nutze fein gemahlene Nüsse statt Stücke.",
          "Ich erhitze die TK-Himbeeren laut BfR auf etwa 90 °C (aufkochen) und lasse sie abkühlen.",
          "Ich viertele die Kirschtomaten längs.",
        ],
      },
    },
    sourceIds: [
      "bfr-botulismus",
      "bfr-nuesse",
      "bfr-vorkochen",
      "gil-kleinkind",
      "gil-kleinkind-tabu",
      "gil-infektionen-kleinkind",
      "bioeg-familienkost",
      "nhs-preparing-food",
      "gesundheit-gv-erstehilfe",
      "bioeg-erstehilfe-kurse",
      "dge-natrium",
      "bfr-infektionen",
    ],
    studyCitations: [
      "Abou-Dakn, M. et al. (2022). Monatsschrift Kinderheilkunde, 171(S1), 7–27 (10.1007/s00112-022-01519-3).",
      "Abou-Dakn, M. et al. (2024). Monatsschrift Kinderheilkunde, 173(S1), 69–93 (10.1007/s00112-024-02014-7).",
    ],
  },

  {
    id: "getraenke-quetschies-brotdose",
    lb: 5,
    title: "Kindgerechte Getränke, Quetschbeutel-Kritik & Kita-/Schul-Brotdose",
    subtitle: "820 ml Wasser, Karies-/Kau-Schutz & entspannte Baukasten-Pausenbox",
    intro:
      "Im Kinderregal wimmelt es von bunten Quetschbeuteln, „Kinder“-Trinkpäckchen und Comic-Snacks — doch Zähne, Kauen und Sättigung profitieren von schlichten, günstigen Alltagsbausteinen.",
    paragraphs: [
      "Durstlöscher Nummer eins für Kinder ist klares Wasser (Leitungswasser ist in Deutschland ideal; vor der Nutzung kurz ablaufen lassen, bis es kalt läuft) oder ungesüßter, kindgerechter Tee — stets aus Becher oder Tasse statt aus der Dauer-Nuckelflasche. Die D-A-CH-Referenzwerte nennen für Kinder von 1 bis unter 4 Jahren einen Richtwert von 820 ml Wasser über Getränke pro Tag (Netzwerk Gesund ins Leben). Zuckergesüßte Getränke und auch Fruchtsäfte sind bei Kindern mit höherer Energiezufuhr, ungünstigerer Ernährungsqualität und Karies assoziiert; zudem greifen Säuren in Limonade, Saft, Smoothies und Quetschies den Zahnschmelz an.",
      "Warum warnt das Netzwerk Gesund ins Leben (2023) im Alltag vor Obst-Quetschbeuteln, selbst wenn „100 % Frucht — ohne Zuckerzusatz“ aufgedruckt ist? Erstens enthält auch reines Fruchtpüree reichlich von Natur aus vorkommenden Fruchtzucker plus Fruchtsäuren. Zweitens verleiten Quetschbeutel genau wie Saugflaschen zum Dauernuckeln, sodass die Milchzähne anhaltend von Zucker und Säure umspült werden (Karies- und Erosionsrisiko). Drittens entfällt das gründliche Kauen — doch Kauen regt den Speichelfluss an, der die Zähne aktiv schützt. Obst gehört daher am besten ganz oder in altersgerechten Stücken auf den Teller (bei Kleinkindern weich bzw. bei runden Früchten längs geviertelt), gegessen in einer ruhigen Sitzpause.",
      "Dasselbe gilt für spezielle „Kinderlebensmittel“: Laut Netzwerk Gesund ins Leben braucht ein gesundes Kind keine speziell an Kinder gerichteten Produkte. Im Marktcheck Kinderlebensmittel 2025 prüfte die Verbraucherzentrale Baden-Württemberg 152 Produkte mit Kinderoptik (u. a. aus Kategorien wie Schokolade & Süßwaren, Kuchen & Kekse sowie Milchgetränke) anhand des WHO-Nährwertprofils — fast alle verfehlten die Kriterien wegen zu viel Zucker, Fett oder Salz (2024 erfüllten nur 2 alle Kriterien). Ergänzend weist die Verbraucherzentrale NRW darauf hin, dass Kinderlebensmittel oft nicht nur reichlich Zucker, Fett und Zusatzstoffe enthalten, sondern häufig auch teurer sind als normale Grundlebensmittel.",
      "Für die alltagstaugliche Kita- oder Schul-Brotdose bündelt ein praxisnahes didaktisches 4-Bausteine-Schema (auf Basis der Hinweise von BIÖG und Netzwerk Gesund ins Leben) alles Wesentliche ohne Instagram-Druck: (1) eine sättigende Vollkornbasis (Vollkornbrot, -brötchen oder Hafer-Vollkornwaffel), (2) einen milden Eiweiß-Belag oder Dip (Frischkäse, Hummus, Quark, mildes Käsewürfelchen oder gekochtes Ei), (3) buntes, altersgerecht geschnittenes Gemüse und Obst zum Kauen (Paprikastreifen, Gurke, weiche Birne, längs geviertelte Trauben — unter 4 Jahren keine ganzen Nüsse oder harten rohen Karottenstücke!) und (4) Wasser in einer gut zu reinigenden Trinkflasche bzw. im Becher.",
    ],
    takeaway:
      "Wasser oder ungesüßter Tee aus Becher/Tasse (1–< 4 J.: 820 ml Richtwert), Obst zum Kauen statt Quetschbeutel-Dauernuckeln, keine speziellen „Kinderlebensmittel“ nötig — und ein einfaches 4-Bausteine-Schema (Vollkorn, Eiweiß, Gemüse/Obst sicher geschnitten, Wasser) schlägt Comic-Snacks bei Nährwert und Zahnschutz.",
    figureId: "getraenke-quetschies-brotdose",
    quiz: {
      question:
        "Warum rät das Netzwerk Gesund ins Leben bei Kleinkindern von Obst-Quetschbeuteln als Alltags-Snack ab — selbst ohne zugesetzten Zucker?",
      answer:
        "Weil sie wie Saugflaschen zum Dauernuckeln von Fruchtzucker und Säuren verleiten (Karies-/Erosionsrisiko) und das den zahnschützenden Speichelfluss anregende Kauen umgehen.",
      wrong: [
        "Weil Obst-Quetschbeutel gesetzlich immer zugesetzten Haushaltszucker enthalten müssen.",
        "Weil Kleinkinder grundsätzlich überhaupt kein Obst essen sollten.",
      ],
      explanation:
        "Auch „100 % Frucht — ohne Zuckerzusatz“ liefert im Fruchtpüree natürlichen Fruchtzucker und Fruchtsäuren. Dauernuckeln umspült die Milchzähne anhaltend, während gründliches Kauen von altersgerechten Obststücken den schützenden Speichelfluss anregt.",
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
          text: "Vollkornbrot mit Hummus, Gurken- und Paprikastreifen, längs geviertelte kernlose Weintrauben und Leitungswasser im Trinkbecher.",
          target: 0,
          feedback:
            "Richtig: Alle vier Baukasten-Bausteine sind dabei — Vollkorn, Eiweiß, buntes Gemüse/Obst zum Kauen mit altersgerechtem Schnitt sowie Wasser.",
        },
        {
          text: "Bunter „Kinder“-Keks mit Comic-Bär (36 g Zucker/100 g) plus ganze Haselnüsse in der Dose für ein 3-jähriges Kind.",
          target: 2,
          feedback:
            "Doppelte Falle: Zuckerreiche Kinder-Marketingware (VZ Marktcheck 2025 / VZ NRW) UND akute Aspirationsgefahr durch ganze Nüsse unter 4 Jahren!",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam liest auf einem Quetschbeutel „100 % Bio-Frucht, ohne Zuckerzusatz“ und denkt, das sei genauso gut wie frisches Obst. Erkläre in 3–5 Sätzen die fachlichen Kritikpunkte des Netzwerks Gesund ins Leben an Quetschbeuteln und nenne die bessere Alternative.",
        hints: [
          "Was passiert mit den Milchzähnen durch Fruchtzucker, Fruchtsäuren und Dauernuckeln?",
          "Welche Rolle spielt gründliches Kauen für den zahnschützenden Speichelfluss?",
          "Was passt stattdessen in einer ruhigen Pause (altersgerechte Obststücke + Wasser aus Becher/Tasse)?",
        ],
        model:
          "Auch ein Quetschbeutel mit „100 % Frucht, ohne Zuckerzusatz“ liefert im Fruchtpüree natürlichen Fruchtzucker und Fruchtsäuren. Erstens verleitet der Ausgießer laut Netzwerk Gesund ins Leben (2023) genau wie eine Saugflasche zum Dauernuckeln, wodurch das Risiko für Karies und Zahnschmelzerosion steigt. Zweitens entfällt beim Aussaugen das gründliche Kauen, das den zahnschützenden Speichelfluss anregt. Besser sind in einer kurzen Sitzpause altersgerechte Obststücke zum Kauen (z. B. weiche Birne oder für Kleinkinder längs geviertelte Trauben) kombiniert mit Wasser aus Becher oder Tasse.",
        criteria: [
          "Ich erkläre, dass „ohne Zuckerzusatz“ im Fruchtpüree weiterhin natürlichen Zucker und Säuren bedeutet.",
          "Ich nenne Dauernuckeln/Kariesrisiko sowie das fehlende Kauen für den zahnschützenden Speichelfluss.",
          "Ich schlage altersgerechte Obststücke zum Kauen plus Wasser aus Becher/Tasse vor.",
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
          "In die 5-Minuten-Kita-Brotdose kommen ein weiches Vollkornbrot mit mildem Frischkäse oder Hummus (Vollkorn + Eiweiß), schmale Paprika- und Gurkenstreifen sowie längs geviertelte kernlose Trauben oder weiche Birnenspalten — bewusst ohne ganze Nüsse und ohne harte rohe Karottenstücke. Dazu bekommt das Kind kalt abgelaufenes Leitungswasser für den Becher. Durch die feste Frühstückszeit in der Kita bleiben zwischen den Mahlzeiten klare Essens- und Zahnpausen ohne Dauernuckeln oder unnötige Comic-Snacks.",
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
      "vz-nrw-kinder",
      "lebensmittelklarheit-zucker",
    ],
    studyCitations: [
      "Abou-Dakn, M. et al. (2022). Monatsschrift Kinderheilkunde, 171(S1), 7–27 (10.1007/s00112-022-01519-3).",
    ],
  },
];
