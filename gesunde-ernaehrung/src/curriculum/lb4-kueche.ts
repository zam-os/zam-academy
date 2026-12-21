import type { Lesson } from "../model/types";

export const LB4_LESSONS: readonly Lesson[] = [
  {
    id: "basisvorrat-komponenten",
    lb: 4,
    title: "Der 12-Teile-Basisvorrat & modulares Komponenten-Prep",
    subtitle: "Zwölf drehbare Grundzutaten und zwei Komponenten tragen die ganze Arbeitswoche",
    intro:
      "Wer am erschöpften Feierabend erst überlegen muss, was fehlt, bestellt schneller als er schneidet — ein schlanker 12-Teile-Basisvorrat macht gesunde Küche mühelos.",
    paragraphs: [
      "Mehrere große Beobachtungsstudien zeigen einen stabilen Zusammenhang zwischen häufigerem Selbstkochen zu Hause und einer besseren Ernährungsqualität — etwa mehr Obst und Gemüse sowie ausgewogeneren Nährwertprofilen (Mills et al., 2017; Monsivais, Aggarwal & Drewnowski, 2014; Wolfson & Bleich, 2014). Wichtig zur fairen Einordnung: Da es sich um Beobachtungsstudien handelt, belegen sie Zusammenhänge und keinen alleinigen Kausalbeweis — praktisch entscheidend ist, warum Selbstkochen im Alltag oft scheitert: nicht an fehlenden Kochkünsten, sondern an unvollständigen Grundzutaten um 18:30 Uhr.",
      "Statt voller Regale mit selten genutzten Spezialitäten reicht ein klarer 12-Teile-Basisvorrat nach dem 4-mal-3-Prinzip: (1) Sättigungs- & Vollkornbasis — Vollkorn-Haferflocken, Roggen-Vollkornbrot oder Vollkornpasta, Kartoffeln oder Naturreis; (2) Eiweiß haltbar & frisch — gekochte Linsen/Kichererbsen im Glas (oder rote Linsen), Naturjoghurt/Quark oder Tofu, Eier; (3) Gemüse & Geschmack — Tiefkühl-Naturgemüse (z. B. Brokkoli, Erbsen, Spinat), passierte Tomaten, haltbares Basisgemüse wie Zwiebeln und Karotten; (4) Fette & Würze — Raps- oder Olivenöl, Nüsse/Samen (für Kleinkinder nur gemahlen/Mus), sparsam jodiertes Speisesalz mit Kräutern und Gewürzen.",
      "Noch entspannter wird die Woche durch modulares Komponenten-Prep statt starrer Tupper-Pflicht: Statt sonntags fünf identische Fertigboxen vorzukochen, die bis Mittwoch niemand mehr sehen mag, bereitest du ein- bis zweimal pro Woche nur zwei neutrale Grundkomponenten vor — etwa ein Blech Ofengemüse und einen Topf Vollkorngetreide oder Hülsenfrüchte (nach dem Garen rasch in flachen Schalen auf unter +7 °C kühlen und binnen 2 bis 3 Tagen verbrauchen!). Mit wechselnden Toppings (Kräuterquark, Tomaten-Gewürz-Soße, Hummus oder Ei) entstehen in wenigen Minuten ganz unterschiedliche Gerichte.",
    ],
    takeaway:
      "Zwölf gut drehbare Grundzutaten (4 × 3 Prinzip) plus zwei neutrale Wochenkomponenten — rasch auf < 7 °C gekühlt und in 2–3 Tagen verbraucht — machen gesundes Kochen ohne stundenlanges Sonntags-Prep alltagstauglich.",
    figureId: "basisvorrat-komponenten",
    quiz: {
      question:
        "Worin liegt der größte Alltagsvorteil von modularem Komponenten-Prep (z. B. ein Blech Ofengemüse + ein Topf Getreide/Hülsenfrüchte) gegenüber fünf identischen Fertigboxen am Sonntag?",
      answer:
        "Die neutralen Grundkomponenten lassen sich unter der Woche in wenigen Minuten abwechslungsreich kombinieren und innerhalb der sicheren BfR-Frist von 2 bis 3 Tagen frisch aufbrauchen.",
      wrong: [
        "Vorgegarte Komponenten bleiben im Kühlschrank problemlos zwei Wochen lang keimfrei.",
        "Beobachtungsstudien zum Selbstkochen (Mills 2017) beweisen, dass nur fünf identische Boxen gesundheitlich wirken.",
      ],
      explanation:
        "Modulares Komponenten-Prep verbindet Zeiteinsparung mit Abwechslung — und passt direkt zur BfR-Sicherheitsregel, gekühlte gekochte Speisen (unter +7 °C) innerhalb von 2 bis 3 Tagen zu verzehren.",
    },
    workshop: {
      kind: "classify",
      title: "Vorrat & Komponenten-Plan prüfen (Alex & Sam)",
      instruction:
        "Bewerte vier Vorrats- und Vorbereitungs-Ideen nach Alltagstauglichkeit und Lebensmittelsicherheit.",
      categories: [
        "Trägt den Wochenalltag (flexibel & sicher)",
        "Gute Basis, aber ein Baustein fehlt noch",
        "Bricht im Alltag ab oder verletzt BfR-Regel",
      ],
      entries: [
        {
          text: "Alex hält TK-Naturbrokkoli, Linsen im Glas, passierte Tomaten, Vollkornpasta, Hafer, Rapsöl und Quark als Standard vorrätig.",
          target: 0,
          feedback:
            "Alle vier Basisgruppen abgedeckt — daraus entstehen sofort dutzende 15-Minuten-Gerichte.",
        },
        {
          text: "Sam kocht am Sonntagabend zehn Portionen Reis-Hähnchen-Boxen für die nächsten sechs Tage und lässt den heißen Topf über Nacht abkühlen.",
          target: 2,
          feedback:
            "Doppeltes Problem: Über Nacht bei Raumtemperatur verletzt BfR/WHO, und 6 Tage überschreiten die 2–3-Tage-Frist deutlich.",
        },
        {
          text: "Im Schrank stehen Vollkornnudeln, passierte Tomaten und Olivenöl — aber weder Gemüse noch eine schnelle Eiweißquelle.",
          target: 1,
          feedback:
            "Mit einer Packung TK-Naturgemüse und einem Glas Linsen oder Naturquark wird die Basis sofort rund.",
        },
        {
          text: "Sonntagabend: Ein Blech Ofengemüse und ein Topf gekochter Dinkel werden flach abgekühlt (< 7 °C) und bis Dienstagabend auf drei Arten kombiniert.",
          target: 0,
          feedback:
            "Perfektes Komponenten-Prep: flexibel, abwechslungsreich und sicher innerhalb von 2 bis 3 Tagen verbraucht.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam möchte abends öfter selbst kochen, scheitert aber regelmäßig daran, dass nach Feierabend einzelne Spezialzutaten für aufwändige Rezepte fehlen. Stelle für Sam einen kompakten 12-Teile-Basisvorrat aus den vier Gruppen zusammen und erkläre, wie zwei vorgegarte Komponenten die Woche retten.",
        hints: [
          "Nenne Beispiele aus allen vier Gruppen (Vollkorn/Stärke, Eiweiß, Gemüse/Tomaten, Pflanzenöl/Gewürze).",
          "Erkläre das Prinzip „zwei neutrale Grundkomponenten + wechselnde Toppings“.",
          "Erwähne die sichere Kühllagerung (< 7 °C, Verzehr in 2 bis 3 Tagen).",
        ],
        model:
          "Ein schlanker 12-Teile-Basisvorrat deckt alle vier Gruppen ab: (1) Haferflocken, Vollkornbrot/-pasta und Kartoffeln; (2) gekochte Linsen/Kichererbsen im Glas, Naturjoghurt/Quark und Eier; (3) TK-Naturgemüse, passierte Tomaten und Zwiebeln/Karotten; (4) Raps-/Olivenöl, Nüsse/Samen und sparsam jodiertes Speisesalz mit Gewürzen. Wenn Sam zusätzlich zweimal pro Woche nur zwei neutrale Komponenten vorbereitet — etwa ein Blech Ofengemüse und einen Topf Vollkorngetreide, rasch flach auf unter +7 °C gekühlt und binnen 2 bis 3 Tagen gegessen — entstehen abends in wenigen Minuten abwechslungsreiche Mahlzeiten ganz ohne fehlende Spezialzutaten.",
        criteria: [
          "Du deckst alle vier Gruppen des 12-Teile-Basisvorrats mit konkreten Beispielen ab.",
          "Du erklärst den Nutzen von modularem Komponenten-Prep gegenüber starren Fertigboxen.",
          "Du berücksichtigst das sichere Abkühlen (< 7 °C) und die 2–3-Tage-Verbrauchsfrist.",
        ],
      },
      2: {
        prompt:
          "In einem Blog liest Alex die Schlagzeile: „Wissenschaftlich bewiesen: Allein 60 Minuten tägliches Kochen macht automatisch schlank und gesund!“ Ordne diese Aussage methodisch sauber anhand der Koch-Studien (Mills 2017, Monsivais 2014, Wolfson 2014) und praktischer Alltagstauglichkeit ein.",
        hints: [
          "Stelle klar, dass die bekannten Koch-Studien (Mills 2017, Monsivais 2014, Wolfson 2014) Beobachtungsstudien sind.",
          "Erkläre, dass Beobachtungsdaten Zusammenhänge zeigen, aber keinen isolierten Kausalbeweis für 60-Minuten-Zwang liefern.",
          "Zeige, wie ein kurzer Basisvorrat + Komponenten-Prep denselben praktischen Kern (bessere Zutatenqualität) in viel weniger Zeit erreicht.",
        ],
        model:
          "Die großen Studien zum Selbstkochen (Mills et al., 2017; Monsivais et al., 2014; Wolfson & Bleich, 2014) zeigen zwar konsistent, dass häufigeres Kochen zu Hause mit einer höheren Ernährungsqualität einhergeht — es handelt sich jedoch um Beobachtungsstudien, die Zusammenhänge zeigen und keine pauschale Kausalität für stundenlanges tägliches Kochen beweisen. Im Berufsalltag führt ein 60-Minuten-Anspruch meist eher zum Abbruch. Entscheidend ist die bessere Zutatenqualität (mehr Gemüse, Vollkorn, weniger Zucker/Salz), die sich mit einem 12-Teile-Basisvorrat und modularem Komponenten-Prep problemlos in 10 bis 20 Minuten erreichen lässt.",
        criteria: [
          "Du ordnest die Koch-Studien ehrlich als Beobachtungsstudien ohne alleinigen Kausalbeweis ein.",
          "Du benennst die Zutatenqualität statt reiner Kochdauer als praktischen Hebel.",
          "Du verbindest die Einordnung mit dem 12-Teile-Vorrat bzw. Komponenten-Prep.",
        ],
      },
    },
    sourceIds: ["dge-empfehlungen", "dge-kreis", "bzfe-haltbarkeit", "bfr-kuehlen"],
    studyCitations: [
      "Mills, S. et al. (2017): Frequency of eating home cooked meals and potential benefits for diet and health: cross-sectional analysis of a population-based cohort study. International Journal of Behavioral Nutrition and Physical Activity, 14, 109 (DOI: 10.1186/s12966-017-0567-y).",
      "Monsivais, P., Aggarwal, A. & Drewnowski, A. (2014): Time Spent on Home Food Preparation and Indicators of Healthy Eating. American Journal of Preventive Medicine, 47(6), 796–802 (DOI: 10.1016/j.amepre.2014.07.033).",
      "Wolfson, J. A. & Bleich, S. N. (2014): Is cooking at home associated with better diet quality or weight-loss intention? Public Health Nutrition, 18(8), 1397–1406 (DOI: 10.1017/s1368980014001943).",
    ],
  },
  {
    id: "feierabend-low-energy",
    lb: 4,
    title: "15–25-Minuten-Küche & 5–10-Minuten-Low-Energy-Abendessen",
    subtitle: "Zwei verlässliche Modi schlagen den 18:30-Uhr-Lieferdienst-Reflex",
    intro:
      "Ein realistisches Küchensystem fragt um 18:30 Uhr zuerst nach Zeitbudget und Restenergie — und hat für erschöpfte Abende eine fertige 5-bis-10-Minuten-Antwort parat.",
    paragraphs: [
      "Die häufigste Ursache für ungeplante Lieferdienst-Bestellungen ist ein Alles-oder-nichts-Denken in der Küche: Entweder es wird „richtig gekocht“, oder man gibt komplett auf. Erfolgreiche Alltagsküche arbeitet stattdessen mit genau zwei stabilen Geschwindigkeiten, die sich an deiner realen Energie orientieren: der 15-bis-25-Minuten-Feierabendküche für normale Werktage und dem 5-bis-10-Minuten-Low-Energy-Abendessen für Tage, an denen der Akku leer ist.",
      "Im 15-bis-25-Minuten-Modus nutzt du den Parallel-Effekt aus einer Pfanne oder einem Topf: Während die Vollkornpasta oder vorgekochte Kartoffeln garen (8 bis 13 Minuten), ziehen Tiefkühl-Naturgemüse und gekochte Linsen oder Kichererbsen aus dem Glas in passierten Tomaten mit Raps-/Olivenöl und Gewürzen in derselben Zeit durch. Alles wird vollständig auf mindestens 70 °C für mindestens 2 Minuten erhitzt — in 15 bis 20 Minuten steht ein vollständiger Drei-Bausteine-Teller (Gemüse + Vollkorn + Eiweiß) auf dem Tisch, schneller als fast jeder Lieferbote.",
      "Im 5-bis-10-Minuten-Low-Energy-Modus bleibt der Herd auf Wunsch sogar komplett aus: Zwei Scheiben echtes Roggen-Vollkornbrot (≥ 90 % Vollkorngetreide) mit Kräuterquark, Hummus oder hartgekochtem Ei, dazu ein bunter Rohkost-Teller (Paprika, Gurke, Karotten) und eine kleine Handvoll Nüsse liefern in rund 6 Minuten die komplette Sättigungsarchitektur — hygienisch sicher direkt aus dem Kühlschrank. Im Hauptlabor 4 probierst du beide Modi live mit Zeitbudget, Teller-Bausteinen und BfR-Sicherheit aus.",
    ],
    takeaway:
      "Trenne normale Abende (15–25 Min. parallel aus dem Basisvorrat, sicher ≥ 70 °C) klar von erschöpften Low-Energy-Abenden (5–10 Min. kalte Vollkorn-Quark-Rohkost-Platte oder heiße Linsensuppe) — beide schlagen den Lieferdienst.",
    figureId: "feierabend-low-energy",
    lab: "kitchen",
    quiz: {
      question:
        "Donnerstag, 18:30 Uhr: Alex hat nur 10 Minuten Zeit und ist völlig erschöpft. Welche Option erfüllt zugleich das Zeitbudget, alle drei Teller-Bausteine (Gemüse, Vollkorn, Eiweiß) und die BfR-Küchensicherheit?",
      answer:
        "Zwei Scheiben echtes Roggen-Vollkornbrot mit Kräuterquark/Hummus und frischem Rohkost-Teller (direkt kalt zusammengestellt in ~6 Minuten).",
      wrong: [
        "Frisches Hähnchenbrustfilet in 5 Minuten kurz von außen anbraten, damit es im 10-Minuten-Budget bleibt.",
        "Hellen Toast mit Butter essen und dafür komplett auf Gemüse und Eiweiß verzichten.",
      ],
      explanation:
        "Die kalte Vollkorn-Quark-Rohkost-Kombination liefert alle drei Sättigungsbausteine in rund 6 Minuten ohne Hektik. Rohes Geflügel in 5 Minuten zu hetzen riskiert dagegen lebensgefährliche Untergarung unter 70 °C (Campylobacter/Salmonellen).",
    },
    workshop: {
      kind: "timeline",
      title: "Vom 18:30-Uhr-Erschöpfungstief zum sicheren Feierabend-Teller",
      instruction:
        "Bringe die vier Schritte einer entspannten, lebensmittelsicheren Feierabend-Routine in die sinnvollste Reihenfolge.",
      entries: [
        {
          text: "18:30-Uhr-Check: Ehrliches Zeitbudget (10 oder 20 Min.) und Energielevel prüfen statt blind ein langes Rezept zu starten.",
          target: 0,
          feedback:
            "Der kurze Realitätscheck verhindert Überforderung und wählt direkt den passenden Modus.",
        },
        {
          text: "Drei Bausteine greifen: Gemüse (Rohkost/TK), echte Vollkornbasis und schnelles Eiweiß aus dem 12-Teile-Vorrat kombinieren.",
          target: 1,
          feedback:
            "Gemüse + Vollkorn + Eiweiß sichern ruhige Sättigung bis zur Nacht.",
        },
        {
          text: "Sicher zubereiten: Kalte Küche direkt frisch servieren ODER warme Speisen an allen Stellen mindestens 2 Minuten auf ≥ 70 °C erhitzen.",
          target: 2,
          feedback:
            "Keine lauwarme Gefahrenzone (~50 °C) — klare BfR-Temperatursicherheit.",
        },
        {
          text: "Reste sofort versorgen: Übrig gebliebene Portionen innerhalb von höchstens 2 Stunden (WHO) in flachen Schalen auf < 7 °C kühlen.",
          target: 3,
          feedback:
            "Rasches Kühlen schützt die Reste für die nächsten 2 bis 3 Tage im Kühlschrank.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam kommt dienstags um 19 Uhr völlig erschöpft heim und bestellt dann meist Pizza (35 Minuten Wartezeit, 16 €), obwohl ein 12-Teile-Vorrat vorhanden ist. Entwickle für Sam genau eine 5–10-Minuten-Low-Energy-Option (ohne Herd) und eine 15–20-Minuten-Pfanne (mit Herd) inklusive Sicherheits-Check.",
        hints: [
          "Stelle sicher, dass beide Optionen alle drei Bausteine (Gemüse, Vollkorn/Stärke, Eiweiß) enthalten.",
          "Achte auf das realistische Zeitbudget (≤ 10 Min. bzw. 15–20 Min. parallel).",
          "Nenne für die warme Pfanne das sichere Durcherhitzen (≥ 70 °C / 2 Min.) und das rasche Kühlen von Resten (< 7 °C).",
        ],
        model:
          "Für die 5–10-Minuten-Low-Energy-Option bleibt der Herd aus: zwei Scheiben Roggen-Vollkornbrot mit Hummus oder Kräuterquark, ein Teller Paprika- und Gurkenstifte plus eine kleine Handvoll Nüsse sind in 6 Minuten komplett fertig und deutlich schneller als der Lieferdienst. Für die 15–20-Minuten-Pfanne kocht Sam Vollkornpasta, während parallel TK-Brokkoli, gekochte Linsen aus dem Glas und passierte Tomaten mit Rapsöl mindestens 2 Minuten sprudelnd auf ≥ 70 °C durchgegart werden. Übrige Portionen kommen rasch (max. 2 Stunden Raumtemperatur) in flachen Schalen unter +7 °C in den Kühlschrank.",
        criteria: [
          "Du formulierst je eine vollständige 5–10-Minuten-Option und eine 15–20-Minuten-Option mit Gemüse, Vollkorn und Eiweiß.",
          "Du zeigst klar, wie beide Optionen zeitlich den Lieferdienst schlagen.",
          "Du integrierst die BfR-/WHO-Sicherheitsregeln (≥ 70 °C / 2 Min. und flaches Kühlen < 7 °C).",
        ],
      },
      2: {
        prompt:
          "Im Hauptlabor 4 versucht Alex, im 10-Minuten-Low-Energy-Budget frisches rohes Geflügel zuzubereiten und wählt „nur kurz lauwarm (~50 °C)“. Warum scheitert dieser Plan an zwei völlig unterschiedlichen Stellen gleichzeitig — und wie löst man den Fall sauber?",
        hints: [
          "Begründe das Zeitproblem (Geflügel + Zubereitung sprengt 10 Min. deutlich).",
          "Benenne das akute BfR-Infektionsrisiko bei unvollständig gegartem Geflügel (< 70 °C / 2 Min.).",
          "Nenne den passenden Protein-Tausch für 10 Minuten (Quark/Hummus/Ei oder Linsen aus dem Glas auf ≥ 70 °C).",
        ],
        model:
          "Der Plan scheitert erstens am Zeitbudget (frisches Geflügel braucht für sicheres Schneiden, Braten und Durchgaren deutlich über 10 Minuten) und zweitens an einer harten Sicherheitsgrenze des BfR: Rohes Geflügel kann Campylobacter oder Salmonellen tragen und muss an allen Stellen mindestens 2 Minuten auf ≥ 70 °C durchgegart werden — lauwarmes Erhitzen (~50 °C) liegt mitten in der Gefahrenzone. Im 10-Minuten-Low-Energy-Budget tauscht Alex Geflügel daher konsequent gegen Quark, Hummus oder hartgekochtes Ei (kalt sicher) oder erhitzt vorgegarte Linsen aus dem Glas vollständig auf ≥ 70 °C.",
        criteria: [
          "Du benennst sowohl den Zeitbudget-Konflikt als auch das BfR-Infektionsrisiko bei rohem Geflügel.",
          "Du nennst die exakte Durchgar-Regel (≥ 70 °C für ≥ 2 Min. an allen Stellen).",
          "Du schlägst einen passenden sicheren Eiweiß-Tausch für das 10-Minuten-Budget vor.",
        ],
      },
    },
    sourceIds: [
      "dge-empfehlungen",
      "bzfe-pyramide",
      "bfr-infektionen",
      "bfr-kuehlen",
      "who-five-keys",
    ],
    studyCitations: [
      "Mills, S. et al. (2017): Frequency of eating home cooked meals and potential benefits for diet and health: cross-sectional analysis of a population-based cohort study. International Journal of Behavioral Nutrition and Physical Activity, 14, 109 (DOI: 10.1186/s12966-017-0567-y).",
      "Monsivais, P., Aggarwal, A. & Drewnowski, A. (2014): Time Spent on Home Food Preparation and Indicators of Healthy Eating. American Journal of Preventive Medicine, 47(6), 796–802 (DOI: 10.1016/j.amepre.2014.07.033).",
    ],
  },
  {
    id: "gar-kuehl-sicherheit",
    lb: 4,
    title: "Sicher durchgaren, heißhalten, abkühlen & aufwärmen (BfR / WHO)",
    subtitle: "Die vier Temperatur- und Zeitgrenzen, die Lebensmittelinfektionen im Haushalt stoppen",
    intro:
      "Fast alle schweren Küchenfehler passieren in der unsichtbaren Temperatur-Gefahrenzone zwischen +7 °C und +60 °C — vier klare Zahlen schützen den ganzen Haushalt zuverlässig.",
    paragraphs: [
      "Lebensmittelinfektionen im Privathaushalt entstehen vor allem durch drei Fehler: unvollständiges Erhitzen, zu langsames Abkühlen gekochter Speisen und Kreuzkontamination (etwa wenn rohes Geflügel und Salat dasselbe Schneidebrett teilen). Das Bundesinstitut für Risikobewertung (BfR) nennt deshalb eine klare Gar- und Aufwärmregel: Empfindliche Speisen — insbesondere Geflügel, Hackfleisch, Eierspeisen und wiederaufgewärmte Reste — müssen an allen Stellen (auch im Inneren) für mindestens 2 Minuten auf mindestens 70 °C erhitzt werden. Ein kurzes lauwarmes Aufwärmen bei etwa 50 °C tötet viele Krankheitserreger nicht ab.",
      "Genauso wichtig ist die Zeit nach dem Kochen: Speisen dürfen laut BfR nicht stundenlang in der Gefahrenzone zwischen +7 °C und +60 °C stehen, weil sich dort Bakterien und hitzestabile Toxine (etwa durch Sporenbildner wie Bacillus cereus in gegartem Reis oder Nudeln) rasch vermehren können. Es gibt nur zwei sichere Wege: Entweder die Speise wird an allen Stellen durchgehend bei mindestens 60 °C heiß gehalten, ODER sie wird binnen weniger Stunden zügig abgekühlt und gekühlt gelagert. Als klare Alltagsobergrenze nennt die WHO (Five Keys to Safer Food) höchstens 2 Stunden bei Raumtemperatur — niemals einen großen heißen Topf über Nacht auf dem Herd lassen! Teile große Mengen in flache Schalen auf, damit sie rasch auf unter +7 °C herunterkühlen.",
      "Im Kühlschrank selbst empfiehlt das BfR eine Temperatur von maximal +7 °C (besser unter +5 °C) und den Verbrauch gekühlter gekochter Reste innerhalb von 2 bis 3 Tagen — vor dem Verzehr nochmals vollständig auf ≥ 70 °C (≥ 2 Min.) durcherhitzen. Für eingekaufte Ware ergänzt das BZfE die klare Datums-Regel: Das Mindesthaltbarkeitsdatum (MHD) ist ein Qualitätsdatum (nach Ablauf oft noch gut — ansehen, riechen, probieren!), während das Verbrauchsdatum („zu verbrauchen bis“ auf Hackfleisch, frischem Geflügel oder Fisch) eine harte Sicherheitsgrenze ist — nach Ablauf nicht mehr essen.",
    ],
    takeaway:
      "Merke die vier Schutzgrenzen: ≥ 70 °C für ≥ 2 Min. durchgaren/aufwärmen, ≥ 60 °C heiß halten ODER in flachen Schalen rasch auf < 7 °C abkühlen (WHO: max. 2 h Raumtemperatur), Reste binnen 2–3 Tagen essen — und Verbrauchsdatum niemals überschreiten.",
    safetyNote: {
      title: "Verbindliche BfR-/WHO-Küchensicherheit",
      body: "Durchgaren & Aufwärmen: ≥ 70 °C für ≥ 2 Min. an allen Stellen. Heißhalten: ≥ 60 °C. Reste-Kühlung: max. 2 Stunden bei Raumtemperatur (WHO), flach abfüllen und rasch auf < 7 °C kühlen (Kühlschrank besser < 5 °C), binnen 2–3 Tagen verbrauchen (BfR). Rohes Geflügel/Fleisch strikt getrennt von verzehrfertigen Speisen verarbeiten; Verbrauchsdatum strikt beachten.",
    },
    figureId: "gar-kuehl-sicherheit",
    quiz: {
      question:
        "Alex kocht abends um 19 Uhr einen großen Topf Linsen-Reis-Eintopf für zwei Tage. Wie werden die übrigen Portionen nach BfR und WHO sicher behandelt?",
      answer:
        "In flache Schalen umfüllen, rasch (höchstens 2 Stunden bei Raumtemperatur) auf unter +7 °C kühlen, im Kühlschrank in 2 bis 3 Tagen verbrauchen und vor dem Essen wieder mindestens 2 Minuten auf ≥ 70 °C erhitzen.",
      wrong: [
        "Den geschlossenen großen Topf über Nacht auf dem ausgeschalteten Herd abkühlen lassen und erst am nächsten Mittag einräumen.",
        "Am nächsten Tag kurz auf etwa 45–50 °C lauwarm machen, damit die Vitamine erhalten bleiben.",
      ],
      explanation:
        "Ein großer Topf über Nacht bei Raumtemperatur überschreitet die WHO-2-Stunden-Grenze massiv und hält Reis/Eintopf stundenlang in der Keim-Gefahrenzone (< 60 °C bis > 7 °C). Flache Schalen, rasches Kühlen auf < 7 °C, 2–3-Tage-Frist und Aufwärmen ≥ 70 °C (2 Min.) schützen zuverlässig.",
    },
    workshop: {
      kind: "classify",
      title: "Temperatur-, Kühl- & Datums-Check in der Küche",
      instruction:
        "Prüfe vier reale Küchensituationen nach BfR, WHO (Five Keys) und BZfE.",
      categories: [
        "Sicher nach BfR & WHO",
        "Kritischer Fehler (Gefahrenzone / Sicherheitsgrenze)",
        "MHD-Prüfung (Sehen–Riechen–Probieren)",
      ],
      entries: [
        {
          text: "Gekochtes Gemüse-Curry wird nach 45 Minuten in zwei flache Schalen gefüllt, im Kühlschrank (< 5 °C) gelagert und am Übermorgen 2 Minuten auf ≥ 70 °C erhitzt.",
          target: 0,
          feedback:
            "Alle Regeln erfüllt: unter 2 Stunden Raumtemperatur, flach gekühlt, innerhalb von 2–3 Tagen verzehrt und sauber ≥ 70 °C erhitzt.",
        },
        {
          text: "Gekochter Reis bleibt nach dem Abendessen bis zum nächsten Morgen ungekühlt auf dem Herd stehen.",
          target: 1,
          feedback:
            "Klassisches Risiko für hitzestabile Sporenbildner (z. B. Bacillus cereus) — verstößt massiv gegen WHO (max. 2 h) und BfR (< 7 °C).",
        },
        {
          text: "Ungeöffneter Naturjoghurt im Kühlschrank hat das Mindesthaltbarkeitsdatum (MHD) vor vier Tagen erreicht.",
          target: 2,
          feedback:
            "Das MHD ist ein Qualitätsdatum (BZfE): Wenn Geruch, Aussehen und Geschmack einwandfrei sind, ist der Joghurt meist problemlos genießbar.",
        },
        {
          text: "Rohes Hähnchen-Hackfleisch mit überschrittenem Verbrauchsdatum („zu verbrauchen bis gestern“) soll gut durchgebraten noch gegessen werden.",
          target: 1,
          feedback:
            "Harte Sicherheitsgrenze (BZfE/BfR): Lebensmittel mit abgelaufenem Verbrauchsdatum dürfen nicht mehr verzehrt werden — auch nicht durchgebraten!",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam hat gelernt, man dürfe niemals warme Speisen in den Kühlschrank stellen, und lässt deshalb große Töpfe mit Suppe oder Nudeln regelmäßig über Nacht auf dem Herd stehen. Erkläre Sam mit den BfR- und WHO-Regeln, warum diese alte Haushaltsregel riskant ist und wie es in der Praxis richtig geht.",
        hints: [
          "Benenne die Gefahrenzone zwischen +7 °C und +60 °C (schnelle Keimvermehrung, z. B. Sporenbildner in Reis/Pasta).",
          "Nenne die WHO-Obergrenze (höchstens 2 Stunden bei Raumtemperatur) und das BfR-Umfüllen in flache Schalen (< 7 °C).",
          "Nenne die Lagerdauer gekühlter Reste (2 bis 3 Tage) und das Aufwärmen (≥ 70 °C für ≥ 2 Min.).",
        ],
        model:
          "Einen großen heißen Topf über Nacht auf dem Herd stehen zu lassen, hält die Speise stundenlang in der mikrobiellen Gefahrenzone unter 60 °C bis über 7 °C — dort können sich Keime und hitzestabile Toxine (etwa in Reis oder Pasta) stark vermehren. Laut WHO (Five Keys) sollten gekochte Speisen höchstens 2 Stunden bei Raumtemperatur stehen, und laut BfR füllt man größere Mengen am besten sofort in flache Schalen um, damit sie zügig ausdampfen und im Kühlschrank (< 7 °C, besser < 5 °C) rasch durchkühlen. Gekühlte Reste verbraucht man binnen 2 bis 3 Tagen und erhitzt sie vor dem Essen erneut an allen Stellen für mindestens 2 Minuten auf ≥ 70 °C.",
        criteria: [
          "Du erklärst das Risiko der Temperatur-Gefahrenzone (< 60 °C bis > 7 °C) über Nacht.",
          "Du nennst WHO-2-Stunden-Grenze und BfR-Abkühlen in flachen Schalen (< 7 °C).",
          "Du ergänzt die 2–3-Tage-Frist und das Wiedererhitzen auf ≥ 70 °C (2 Min.).",
        ],
      },
      2: {
        prompt:
          "Im Kühlschrank liegen zwei Artikel von gestern: (1) eine verschlossene Packung frisches Geflügel-Geschnetzeltes mit „zu verbrauchen bis gestern“ und (2) ein Glas gekochte Linsen mit abgelaufenem Mindesthaltbarkeitsdatum (MHD). Zudem fragt Alex, welche Temperatur beim Warmhalten für spät heimkommende Familienmitglieder gilt. Kläre alle drei Punkte exakt.",
        hints: [
          "Grenze Verbrauchsdatum (harte Sicherheitsgrenze → entsorgen) sauber vom MHD (Qualitätsdatum → Sinnesprüfung) ab.",
          "Nenne die BfR-Warmhaltetemperatur (≥ 60 °C an allen Stellen) vs. rasches Kühlen (< 7 °C) und späteres Durcherhitzen (≥ 70 °C / 2 Min.).",
          "Weise auf strikte Hygiene bei rohem Geflügel hin.",
        ],
        model:
          "Das frische Geflügel mit abgelaufenem Verbrauchsdatum („zu verbrauchen bis“) muss entsorgt werden — es markiert eine harte mikrobiologische Sicherheitsgrenze und darf auch nicht „scharf angebraten“ gerettet werden. Das Glas Linsen trägt dagegen ein Mindesthaltbarkeitsdatum (MHD): Hier greift laut BZfE die Sinnesprüfung (Deckel unversehrt, Geruch/Aussehen/Geschmack prüfen). Für spät heimkommende Familienmitglieder gibt es nach BfR nur zwei sichere Optionen: Speisen durchgehend an allen Stellen bei ≥ 60 °C heiß halten — oder besser die Portion sofort flach abkühlen (< 7 °C) und später 2 Minuten auf ≥ 70 °C durcherhitzen.",
        criteria: [
          "Du trennst Verbrauchsdatum (entsorgen) und MHD (Sinnesprüfung) eindeutig.",
          "Du nennst die BfR-Warmhaltegrenze (≥ 60 °C) korrekt.",
          "Du benennst das rasche Kühlen (< 7 °C) + erneute Erhitzen (≥ 70 °C / 2 Min.) als bessere Alternative zu stundenlangem Warmhalten.",
        ],
      },
    },
    sourceIds: ["bfr-infektionen", "bfr-kuehlen", "who-five-keys", "bzfe-haltbarkeit"],
  },
  {
    id: "naehrstoffschonung-acrylamid",
    lb: 4,
    title: "Vitaminschonend garen, Acrylamid senken & Reste nutzen",
    subtitle: "Dünsten statt Auskochen, „Vergolden statt verkohlen“ (≤ 180 °C) & sichere Reste-Küche",
    intro:
      "Wie du garst, entscheidet nicht nur über den Geschmack: Schonendes Dünsten bewahrt Vitamine, und goldgelbes statt verkohltes Bräunen senkt Acrylamid drastisch.",
    paragraphs: [
      "Viele hitze- und wasserempfindliche Nährstoffe — allen voran Vitamin C und Folat — gehen vor allem verloren, wenn Gemüse fein geschnitten lange in viel sprudelndem Wasser liegt und das Kochwasser anschließend abgegossen wird. Mit wenigen Handgriffen bleibt deutlich mehr im Essen: Gemüse erst kurz vor dem Garen waschen und schneiden, mit wenig Wasser bei geschlossenem Deckel kurz dünsten oder dämpfen, oder gleich in Suppen und Eintöpfen verarbeiten, bei denen die Brühe mitgegessen wird. Ein echter Alltags-Trumpf ist ungesüßtes, ungewürztes Tiefkühl-Naturgemüse: Es wird direkt nach der Ernte kurz blanchiert und schockgefrostet und bewahrt direkt aus dem Gefrierfach gedünstet Vitamine oft besser als tagelang gelagertes Frischgemüse.",
      "Beim starken trockenen Erhitzen stärkereicher Lebensmittel — etwa Kartoffelspalten, Pommes frites, Bratkartoffeln, Toast oder Gebäck — entsteht aus natürlichen Inhaltsstoffen (Asparagin und reduzierenden Zuckern) der Prozesskontaminant Acrylamid, der im Tierversuch erbgutschädigend und krebserregend wirkt. Laut Bundesinstitut für Risikobewertung (BfR, 2024) steigt die Acrylamidbildung ab 170 bis 180 °C sprunghaft an. Die griffige BfR-Schutzregel lautet „Vergolden statt verkohlen“: stärkereiche Speisen möglichst nicht über 180 °C und nicht länger als nötig erhitzen, nur goldgelb bräunen und stark gebräunte oder verkohlte Stellen konsequent entfernen.",
      "Eine kluge Alltagsküche verbindet diese Gartechnik mit sicherer Resteverwertung statt Wegwerf-Reflex: Gekühlt gelagertes Ofengemüse oder gekochte Kartoffeln (unter +7 °C, innerhalb von 2 bis 3 Tagen) verwandeln sich in 10 Minuten in eine Gemüse-Ei-Pfanne, eine cremige Suppe oder ein warmes Vollkorn-Sandwich — vor dem Servieren an allen Stellen mindestens 2 Minuten auf ≥ 70 °C erhitzen. So schützt du Gesundheit, Budget und Ressourcen gleichzeitig.",
    ],
    takeaway:
      "Dünste Gemüse kurz mit wenig Wasser (TK-Naturgemüse direkt garen), halte bei stärkereichen Speisen die BfR-Acrylamid-Regel „Vergolden statt verkohlen“ (möglichst ≤ 180 °C) ein und verwerte gekühlte Reste sicher binnen 2–3 Tagen.",
    safetyNote: {
      title: "BfR-Acrylamid- & Reste-Leitplanke",
      body: "Acrylamid entsteht sprunghaft ab 170–180 °C beim trockenen starken Bräunen stärkereicher Lebensmittel (Kartoffeln, Toast, Gebäck): möglichst ≤ 180 °C, nur goldgelb bräunen und verkohlte Stellen abschneiden (BfR). Gekühlte Reste (< 7 °C) binnen 2–3 Tagen auf ≥ 70 °C (2 Min.) erhitzen; abgelaufenes Verbrauchsdatum niemals überschreiten.",
    },
    figureId: "naehrstoffschonung-acrylamid",
    quiz: {
      question:
        "Was empfiehlt das Bundesinstitut für Risikobewertung (BfR) unter der Regel „Vergolden statt verkohlen“ beim Backen, Braten oder Toasten stärkereicher Lebensmittel?",
      answer:
        "Ab 170–180 °C steigt die Acrylamidbildung sprunghaft an — deshalb stärkereiche Lebensmittel möglichst nicht über 180 °C und nicht länger als nötig nur goldgelb bräunen sowie stark gebräunte Stellen entfernen.",
      wrong: [
        "Stärkereiche Lebensmittel erst ab 230 °C backen, weil hohe Hitze Acrylamid wieder zerstört.",
        "Gemüse immer 30 Minuten in reichlich Wasser auskochen, weil sich Acrylamid nur in rohem Salat bildet.",
      ],
      explanation:
        "Acrylamid bildet sich beim starken trockenen Erhitzen stärkereicher Lebensmittel (z. B. Kartoffeln, Toast) ab 170–180 °C sprunghaft. Niedrigere Hitze (≤ 180 °C), goldgelbe Bräunung und das Entfernen verkohlter Stellen senken die Belastung deutlich (BfR).",
    },
    workshop: {
      kind: "classify",
      title: "Gartechnik, Acrylamid & Reste-Check (Alex & Sam)",
      instruction:
        "Ordne vier typische Küchen-Gewohnheiten der passenden Bewertungskategorie zu.",
      categories: [
        "Nährstoffschonend & acrylamidarm",
        "Erhöhtes Acrylamid- oder Nährstoffverlust-Risiko",
        "Sicherer Reste- & MHD-Umgang",
      ],
      entries: [
        {
          text: "Alex dünstet tiefgekühlten Natur-Brokkoli direkt aus dem Gefrierfach in wenig Wasser mit geschlossenem Deckel bissfest.",
          target: 0,
          feedback:
            "Hervorragend: Kurze Garzeit und wenig Wasser erhalten Vitamin C und Folat sehr gut.",
        },
        {
          text: "Sam backt Ofenkartoffeln bei 230 °C bis die Kanten tiefbraun-schwarz und knusprig verbrannt sind.",
          target: 1,
          feedback:
            "Über 180 °C schießt die Acrylamidbildung laut BfR stark nach oben — besser bei höchstens 180 °C goldgelb backen und dunkle Stellen entfernen.",
        },
        {
          text: "Gekühlte Ofengemüse-Reste von gestern (< 5 °C) wandern mit Eiern in die Pfanne und werden mindestens 2 Minuten auf ≥ 70 °C durchgegart.",
          target: 2,
          feedback:
            "Sicher innerhalb der 2–3-Tage-Frist, vollständig durcherhitzt und lecker weiterverwertet.",
        },
        {
          text: "Frischer Brokkoli wird fein geschnitten 25 Minuten in einem großen Topf kochendem Wasser gegart und das Kochwasser weggekippt.",
          target: 1,
          feedback:
            "Hohe Verluste an wasserlöslichem Vitamin C und Folat durch langes Kochen in viel Wasser.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex liebt knusprige Ofenkartoffeln und dunklen Toast, bäckt Kartoffelspalten aber meist bei 225 °C tiefbraun und kocht frisches Gemüse nebenher 20 Minuten in reichlich Wasser. Welche zwei konkreten Änderungen verbessern sowohl die Vitamin-Bilanz als auch den Acrylamid-Schutz sofort?",
        hints: [
          "Erkläre das Problem von viel Kochwasser und langer Garzeit für wasserlösliche Vitamine (Vitamin C, Folat) und nenne Dünsten/Dämpfen bzw. TK-Naturgemüse.",
          "Nenne die BfR-Temperaturschwelle (sprunghafter Acrylamid-Anstieg ab 170–180 °C) und die Regel „Vergolden statt verkohlen“ (≤ 180 °C).",
          "Erwähne das Entfernen stark gebräunter oder verkohlter Stellen.",
        ],
        model:
          "Erstens sollte Alex das Gemüse nicht 20 Minuten in viel Wasser auskochen, weil dabei wasserlösliche und hitzeempfindliche Vitamine wie Vitamin C und Folat verloren gehen — kurzes Dünsten mit wenig Wasser bei geschlossenem Deckel (oder direkt gegartes TK-Naturgemüse) erhält deutlich mehr Nährstoffe. Zweitens sollte Alex bei Ofenkartoffeln und Toast die BfR-Regel „Vergolden statt verkohlen“ anwenden: Da die Acrylamidbildung ab 170 bis 180 °C sprunghaft ansteigt, werden stärkereiche Speisen möglichst nicht über 180 °C nur goldgelb gegart und stark gebräunte Stellen konsequent entfernt.",
        criteria: [
          "Du begründest vitaminschonendes Dünsten/Dämpfen statt langem Auskochen in viel Wasser.",
          "Du nennst die BfR-Regel „Vergolden statt verkohlen“ inklusive 170–180 °C-Schwelle.",
          "Du ergänzt das Entfernen stark gebräunter/verkohlter Stellen beim Toast oder Ofengemüse.",
        ],
      },
      2: {
        prompt:
          "Im Kühlschrank von Alex & Sam warten von vorgestern sicher gekühlte Ofenkartoffeln (< 5 °C), eine halbe Tüte TK-Erbsen und eine Packung Eier (MHD vor zwei Tagen erreicht, unauffälliger Geruch). Wie entsteht daraus in 15 Minuten ein nährstoffschonendes, acrylamidarmes und lebensmittelsicheres Feierabend-Gericht?",
        hints: [
          "Prüfe Haltbarkeit/Sicherheit: Ofenkartoffeln von vorgestern (innerhalb 2–3 Tage bei < 7 °C), Eier nach MHD sorgfältig prüfen und vollständig durchgaren.",
          "Beschreibe das schonende Garen (TK-Erbsen kurz mitdünsten, Kartoffeln goldgelb statt dunkel braten ≤ 180 °C).",
          "Nenne die BfR-Garregel für Eierspeisen und Reste (≥ 70 °C für ≥ 2 Min. an allen Stellen).",
        ],
        model:
          "Zuerst der Sicherheits-Check: Die vorgestern sicher gekühlten Ofenkartoffeln liegen innerhalb der 2–3-Tage-Frist (BfR); die Eier mit abgelaufenem MHD werden einzeln auf Aussehen und Geruch geprüft und anschließend vollständig durchgegart. In einer Pfanne mit wenig Rapsöl werden die Kartoffeln bei mittlerer Hitze nur goldgelb erwärmt (Acrylamid-Schutz, nicht verkohlen), die TK-Erbsen direkt kurz mitgedünstet (vitaminschonend) und die verquirlten Eier samt Gewürzen dazugegeben. Alles wird mit Deckel so lange gestockt und durchgegart, bis das gesamte Gericht an allen Stellen mindestens 2 Minuten ≥ 70 °C erreicht — fertig in unter 15 Minuten.",
        criteria: [
          "Du prüfst Frist (< 7 °C, 2–3 Tage) und MHD-Prüfung/Durchgaren der Eier sauber.",
          "Du kombinierst vitaminschonendes Mitdünsten (TK-Erbsen) und goldgelbes Braten (Acrylamid-Schutz).",
          "Du stellst das vollständige Durcherhitzen (≥ 70 °C für ≥ 2 Min.) sicher.",
        ],
      },
    },
    sourceIds: [
      "bfr-acrylamid",
      "bfr-infektionen",
      "bfr-kuehlen",
      "bzfe-haltbarkeit",
      "dge-empfehlungen",
    ],
  },
];
