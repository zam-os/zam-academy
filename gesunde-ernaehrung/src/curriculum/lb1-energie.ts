import type { Lesson } from "../model/types";

export const LB1_LESSONS: readonly Lesson[] = [
  {
    id: "energie-saettigung-alltag",
    lb: 1,
    title: "Sättigungsarchitektur & Energiedichte statt Nachmittagstief",
    subtitle: "Warum Volumen, Ballaststoffe und Eiweiß länger tragen als Kalorienzählen",
    intro:
      "Wer mittags nur ein helles Brötchen oder einen süßen Riegel isst, fällt um 15 Uhr ins Energietief — nicht aus mangelnder Disziplin, sondern wegen niedriger Sättigungsdichte.",
    paragraphs: [
      "Experimentelle Humanstudien zur Energiedichte (Rolls, 2009) zeigen ein alltagsentscheidendes Muster: Menschen essen bei einer Mahlzeit eher ein relativ stabiles Gewicht und Volumen als eine exakte Kalorienzahl. Lebensmittel mit viel Wasser und Ballaststoffen — etwa Gemüse, Suppen, Obst und gekochte Hülsenfrüchte — haben eine niedrige Energiedichte (wenig kcal pro Gramm) und füllen den Magen zuverlässig, ohne träge zu machen.",
      "Die große Übersichtsarbeit von Reynolds et al. (2019, The Lancet; knapp 135 Millionen Personenjahre und 58 Interventionsstudien) belegt den langfristigen Nutzen hoher Kohlenhydratqualität: Eine hohe Ballaststoffzufuhr ging mit 15 bis 30 % geringerer Gesamt- und Herz-Kreislauf-Mortalität sowie seltenerem Typ-2-Diabetes einher. Die DGE empfiehlt Erwachsenen mindestens 30 g Ballaststoffe pro Tag (mindestens 14,6 g je 1 000 kcal), die WHO mindestens 25 g natürlich vorkommende Ballaststoffe.",
      "Kombiniere für ruhigere Tagesenergie drei einfache Bausteine auf dem Teller: reichlich Volumen aus Gemüse oder Obst, komplexe Kohlenhydrate aus echtem Vollkorn oder Hülsenfrüchten und eine klare Eiweißquelle (z. B. Hülsenfrüchte, Naturjoghurt, Quark, Ei oder Fisch) plus etwas ungesättigtes Pflanzenöl. Gesunde Menschen brauchen dafür weder starres Kalorienzählen noch teure Blutzucker-Sensoren: Normale Blutzuckeranstiege nach Vollkorn oder Obst sind völlig physiologisch.",
    ],
    takeaway:
      "Stabile Alltagsenergie entsteht durch niedrige Energiedichte, echtes Vollkorn (Ziel ≥ 30 g Ballaststoffe/Tag) und Eiweiß — nicht durch Kalorienzählen oder Angst vor normalem Blutzucker nach Obst.",
    safetyNote: {
      title: "Klinisch-ethische Leitplanke (Stufe 1)",
      body: "Dieses Lernpaket vermittelt Alltagswissen ohne Körpergewichts- oder Kalorien-Tracking und ersetzt keine ärztliche Diagnostik. Bei zwanghaftem Kontrollieren von Essen, Essanfällen oder starker Angst vor Gewichtszunahme wende dich an deine Hausarztpraxis oder das BIÖG-Informationsportal Essstörungen (essstoerungen.bioeg.de).",
    },
    figureId: "energie-saettigung-alltag",
    quiz: {
      question:
        "Alex und Sam essen mittags zwei Mahlzeiten mit ähnlich vielen Kalorien: einmal ein helles Käse-Croissant mit süßem Riegel, einmal eine Schüssel Linsen-Gemüse-Eintopf mit einer Scheibe Roggen-Vollkornbrot. Warum hält der Eintopf deutlich länger satt?",
      answer:
        "Er liefert durch Wasser, Gemüse, Hülsenfrüchte und Vollkorn deutlich mehr Volumen und Ballaststoffe bei niedrigerer Energiedichte.",
      wrong: [
        "Warme Speisen enthalten grundsätzlich keine verwertbaren Kohlenhydrate.",
        "Nur strenges Abwiegen jeder Zutat verhindert ein Nachmittagstief.",
      ],
      explanation:
        "Nach Rolls (2009) reagiert unsere Sättigung stark auf Volumen und Gewicht der Mahlzeit. Ballaststoffe aus Linsen, Gemüse und Vollkorn sowie Eiweiß verzögern die Magenentleerung und stabilisieren die Sättigung deutlich besser als energiedichte Weißmehl-Fett-Snacks.",
    },
    workshop: {
      kind: "classify",
      title: "Sättigungs-Check am Arbeitsalltag (Alex & Sam)",
      instruction:
        "Ordne vier reale Alltags-Mahlzeiten von Alex & Sam der passenden Sättigungs-Kategorie zu.",
      categories: [
        "Hohe Sättigungsdichte (Volumen + Vollkorn/Eiweiß)",
        "Mittlere Basis (leicht ergänzbar)",
        "Niedrige Sättigungsdichte (hohe Energiedichte, kurzes Sattgefühl)",
      ],
      entries: [
        {
          text: "Haferflocken-Porridge mit Naturjoghurt, Leinsamen und Beeren",
          target: 0,
          feedback:
            "Kombiniert Vollkorn-Ballaststoffe, Wasservolumen, Eiweiß und ungesättigte Fettsäuren.",
        },
        {
          text: "Zwei Butter-Laugenstangen mit süßem Schoko-Riegel am Schreibtisch",
          target: 2,
          feedback:
            "Wenig Volumen, kaum Ballaststoffe und viel Weißmehl/Zucker begünstigen raschen neuen Hunger.",
        },
        {
          text: "Nudeln mit schlichter Tomatensoße ohne Gemüse und ohne Eiweißbeilage",
          target: 1,
          feedback:
            "Als Basis brauchbar — mit Vollkornnudeln, einer Portion Linsen oder TK-Gemüse wird daraus eine stabile Mahlzeit.",
        },
        {
          text: "Ofenkartoffeln mit Kräuterquark, großem Gurken-Tomaten-Salat und Rapsöl",
          target: 0,
          feedback:
            "Hohes Volumen, reichlich Eiweiß und geringe Energiedichte halten zuverlässig bis abends satt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam klagt jeden Werktag um 15:30 Uhr über Heißhunger auf Süßes, nachdem es mittags meist nur ein belegtes Weißmehl-Brötchen auf dem Weg zwischen zwei Terminen gab. Erkläre den Mechanismus der Energiedichte und schlage ein konkretes, alltagstaugliches Upgrade ohne Kalorienzählen vor.",
        hints: [
          "Erkläre den Zusammenhang zwischen Volumen, Ballaststoffen und Sättigung (Energiedichte).",
          "Nenne den DGE-Richtwert für Ballaststoffe pro Tag (mindestens 30 g).",
          "Formuliere ein konkretes 5-Minuten-Upgrade für Sams Mittagessen.",
        ],
        model:
          "Ein helles Weißmehl-Brötchen hat wenig Wasser, kaum Ballaststoffe und eine hohe Energiedichte, weshalb der Magen schnell wieder leer ist und am Nachmittag Heißhunger entsteht. Da Sättigung stark über Volumen, Ballaststoffe (DGE-Richtwert mindestens 30 g pro Tag) und Eiweiß wirkt, hilft ein einfaches Upgrade ohne Kalorienzählen: echtes Roggen-Vollkornbrot mit Hummus oder Käse plus eine große Handvoll Paprika und Karotten oder ein Linsen-Salat im Glas.",
        criteria: [
          "Du erklärst die Rolle von Volumen und Energiedichte für die Sättigung.",
          "Du beziehst Ballaststoffe (z. B. Vollkorn, Hülsenfrüchte, Gemüse) und Eiweiß ein.",
          "Du schlägst eine realistische Alltagsänderung ohne Diätzwang vor.",
        ],
      },
      2: {
        prompt:
          "Ein Kollege von Alex kauft sich als gesunder Erwachsener einen teuren Blutzucker-Sensor (CGM) und streicht ab sofort alle Äpfel und Haferflocken, weil die Kurve nach dem Essen ansteigt. Wie ordnest du dieses Vorgehen evidenzbasiert und ohne Panik ein?",
        hints: [
          "Unterscheide normalen physiologischen Blutzuckeranstieg bei Gesunden von Diabetes.",
          "Stelle den nachgewiesenen Nutzen von Vollkorn und Obst (Reynolds 2019 / DGE) dagegen.",
          "Zeige, wie Obst oder Haferflocken einfach kombiniert werden können.",
        ],
        model:
          "Ein vorübergehender Blutzuckeranstieg nach Obst oder Haferflocken ist bei gesunden Menschen eine normale körperliche Reaktion und kein Krankheitssignal. Große Übersichtsarbeiten wie Reynolds et al. (2019) zeigen im Gegenteil, dass Vollkorn und ballaststoffreiche Kost das Risiko für Typ-2-Diabetes und Herz-Kreislauf-Erkrankungen um 15 bis 30 % senken. Statt Obst oder Hafer zu meiden, kombiniert man sie im Alltag einfach mit Eiweiß und etwas Fett (z. B. Naturjoghurt und Nüsse) — ohne zwanghaftes Messen.",
        criteria: [
          "Du stellst klar, dass normale Blutzuckeranstiege nach Obst/Vollkorn bei Gesunden physiologisch sind.",
          "Du begründest mit Evidenz, warum Vollkorn und Obst gesundheitlich schützen.",
          "Du nennst eine entspannte Kombination statt Verzicht oder Messzwang.",
        ],
      },
    },
    sourceIds: [
      "dge-ballaststoffe",
      "dge-kreis",
      "who-healthy-diet",
      "bzfe-pyramide",
      "bioeg-essstoerungen",
      "dge-beratung",
      "sgb5-43",
    ],
  },
  {
    id: "trinken-koffein-alkohol",
    lb: 1,
    title: "Wasser, Zuckergetränke, Süßstoffe, Koffein-Timing & Alkohol",
    subtitle: "Der schnellste tägliche Hebel für stabile Energie und erholsamen Schlaf",
    intro:
      "Flüssige Kalorien sättigen kaum, später Kaffee oder hohe Koffeindosen sabotieren den Tiefschlaf — und Feierabend-Alkohol verstärkt genau die Müdigkeit des nächsten Tages.",
    paragraphs: [
      "Die einfachste Basis für Konzentration und Kreislauf ist ausreichend Wasser oder ungesüßter Tee: Die DGE nennt rund 1,5 l pro Tag über Getränke. Zuckergesüßte Getränke (Limonaden, Eistee, Energy-Drinks, süße Säfte) liefern dagegen viel freie Zucker ohne Sättigungssignal. Die WHO empfiehlt, freie Zucker auf unter 10 % der Gesamtenergie zu begrenzen (bei 2 000 kcal etwa 50 g), für zusätzlichen Nutzen bedingt sogar auf unter 5 % (~25 g). Wichtig nach der WHO-Leitlinie von 2023: Freie Zucker sollten nicht einfach dauerhaft durch Süßstoffe zur Gewichtskontrolle ersetzt werden — sinnvoller ist die schrittweise Gewöhnung an Wasser und ungesüßte Getränke.",
      "Bei Koffein entscheiden Dosis und Zeitpunkt gemeinsam: In der Meta-Analyse von Gardiner et al. (2023) verkürzte Koffein die Gesamtschlafzeit im Schnitt um 45 Minuten und den Tiefschlaf um 11,4 Minuten; als meta-analytischer Modell-Schätzwert ergaben sich 8,8 Stunden Abstand für eine Tasse Kaffee (107 mg). Das ist jedoch kein starrer Universal-Grenzwert: Eine doppelblinde Crossover-Studie derselben Arbeitsgruppe (Gardiner et al., 2025) fand bei 100 mg Koffein selbst 4 Stunden vor dem Schlafen im Mittel keinen signifikanten Schlafeffekt, während 400 mg als Einzeldosis noch 12 Stunden vor dem Zubettgehen Einschlafen und Schlafarchitektur deutlich verschlechterten.",
      "Beim Alkohol hat die DGE im August 2024 alle früheren Grenzwerte für einen „unbedenklichen“ Tageskonsum gestrichen: Es gibt keinen gesundheitlich risikofreien Alkoholkonsum. Erst Mengen unter 27 g reinem Alkohol pro Woche (rund ein bis zwei kleine Gläser) gelten für gesunde, nicht schwangere und nicht stillende Erwachsene als risikoarm. Wer Alkohol gegen Feierabend-Erschöpfung nutzt, verschlechtert Schlafqualität und Energie am Folgetag doppelt.",
    ],
    takeaway:
      "Rund 1,5 l Wasser/ungesüßter Tee, freie Zucker unter 50 g (besser ≤ 25 g) ohne Süßstoff-Ersatz, Koffein dosis- und zeitbewusst nutzen und Alkohol möglichst auf 0 g senken.",
    safetyNote: {
      title: "Sicherheits-Leitplanke Schwangerschaft & Kinderwunsch (Stufe 1)",
      body: "Für Frauen mit Kinderwunsch und Schwangere gelten laut Netzwerk Gesund ins Leben strengere Schutzgrenzen: strikt 0 g Alkohol (bereits ab Kinderwunsch) und höchstens 200 mg Koffein über den gesamten Tag verteilt (etwa zwei Tassen Filterkaffee à 200 ml).",
    },
    figureId: "trinken-koffein-alkohol",
    lab: "drinks",
    quiz: {
      question:
        "Welche Aussage verbindet die aktuellen Empfehlungen von DGE (2024), WHO (2023) und die Koffein-Studien von Gardiner et al. (2023/2025) fachlich korrekt?",
      answer:
        "Es gibt keinen risikofreien Alkoholkonsum; freie Zucker sollten ohne pauschalen Süßstoff-Ersatz sinken, und der Koffein-Effekt auf den Schlaf hängt stark von Dosis und Abstand ab.",
      wrong: [
        "Ein tägliches Glas Wein ist laut DGE 2024 für gesunde Erwachsene gesundheitsfördernd.",
        "Jede noch so kleine Tasse Kaffee nach 12 Uhr zerstört bei allen Menschen nachweislich den Schlaf, weshalb 8,8 Stunden eine ausnahmslose Sperrgrenze sind.",
      ],
      explanation:
        "Die DGE (August 2024) stellt klar, dass es keinen risikofreien Alkoholkonsum gibt. Die WHO (2023) empfiehlt weniger Süße statt Süßstoff-Ersatz, und Gardiner et al. (2023 vs. 2025) zeigen, dass 8,8 Stunden ein meta-analytischer Modell-Schätzwert ist, während 400 mg deutlich länger wirken als 100 mg.",
    },
    workshop: {
      kind: "classify",
      title: "Getränke- & Timing-Entscheidungen im Alltag (Alex & Sam)",
      instruction:
        "Bewerte vier konkrete Alltags-Situationen anhand der DGE-, WHO- und Schwangerschafts-Leitplanken.",
      categories: [
        "Alltagstauglich & empfehlenswert",
        "Individuell prüfen / nur begrenzt sinnvoll",
        "Überschreitet klare Sicherheits- oder Gesundheitsgrenze",
      ],
      entries: [
        {
          text: "Alex trinkt über den Arbeitstag 1,8 l Leitungswasser, morgens um 8 Uhr einen Filterkaffee (100 mg) und abends Kräutertee.",
          target: 0,
          feedback:
            "Trifft den DGE-Trinkrichtwert, vermeidet freie Zucker und hält großen Koffein-Abstand zum Schlaf.",
        },
        {
          text: "Sam ersetzt zwei große Gläser Cola täglich dauerhaft durch zwei Liter zuckerfreie Süßstoff-Limonade zur Gewichtskontrolle.",
          target: 1,
          feedback:
            "Kurzfristig weniger Zucker als Cola, aber laut WHO-Leitlinie (2023) kein empfohlener Langzeit-Ersatz — besser auf Wasser und ungesüßten Tee umsteigen.",
        },
        {
          text: "Bei bestehendem Kinderwunsch trinkt eine Person abends „nur ein kleines Glas Sekt“ und über den Tag 350 mg Koffein.",
          target: 2,
          feedback:
            "Überschreitet beide Leitplanken des Netzwerks Gesund ins Leben: ab Kinderwunsch strikt 0 g Alkohol und in der Schwangerschaft maximal 200 mg Koffein/Tag.",
        },
        {
          text: "Alex trinkt um 14 Uhr zwei doppelte Energy-Drinks (400 mg Koffein) und geht um 22:30 Uhr schlafen.",
          target: 2,
          feedback:
            "In Gardiner et al. (2025) beeinträchtigten 400 mg Koffein selbst 12 Stunden vor dem Zubettgehen Einschlafen und Schlafarchitektur signifikant.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex steckt im Müdigkeits-Kreislauf: 16 Uhr großer Doppel-Espresso gegen das Nachmittagstief, abends 0,5 l Eistee und zwei Bier zum Abschalten, morgens wieder erschöpft. Erkläre den Zusammenhang zwischen Zuckergetränken, Koffein-Timing und Alkohol und skizziere drei konkrete Änderungen.",
        hints: [
          "Benenne das Problem flüssiger freier Zucker (WHO-Grenze ~50 g bzw. 25 g) ohne bloßen Süßstoff-Tausch.",
          "Erkläre das dosis- und zeitabhängige Koffein-Schlafrisiko (Gardiner 2023/2025).",
          "Ordne Feierabend-Alkohol nach DGE 2024 (kein risikofreier Konsum, Schlafstörung) ein.",
        ],
        model:
          "Der Eistee liefert freie Zucker ohne nachhaltige Sättigung und bringt Alex rasch an die WHO-Grenze (~50 g/Tag), während der späte doppelte Kaffee und die beiden Feierabend-Biere den Schlaf fragmentieren und den nächsten Arbeitstag noch müder machen. Laut DGE (2024) gibt es keinen risikofreien Alkoholkonsum, und laut WHO (2023) sollten Zuckergetränke nicht bloß durch Süßstoffe ersetzt werden. Drei wirksame Hebel sind: 1,5 bis 2 l Wasser/ungesüßter Tee als Standard, moderates Koffein auf den Vormittag vorziehen und abends alkoholfreien Tee oder Sprudel mit Zitrone statt Bier und Eistee wählen.",
        criteria: [
          "Du verknüpfst Zuckergetränke, Koffein-Timing und Alkohol schlüssig mit Tagesenergie und Schlaf.",
          "Du nennst zentrale Orientierungswerte (DGE Wasser/Alkohol oder WHO Zucker/Süßstoffe).",
          "Du formulierst drei konkret umsetzbare Alltagsänderungen.",
        ],
      },
      2: {
        prompt:
          "Sam möchte im Hauptlabor wissen, ob ein einzelner Kaffee um 15 Uhr (100 mg Koffein, Bettzeit 23 Uhr) immer verboten ist — und was sich ändert, sobald Kinderwunsch oder Schwangerschaft dazukommen. Erkläre beides differenziert.",
        hints: [
          "Trenne den 8,8-h-Modell-Schätzwert (Gardiner 2023) von der 100-mg- vs. 400-mg-Crossover-RCT (Gardiner 2025).",
          "Benenne die Schwangerschafts-Leitplanken (≤ 200 mg Koffein/Tag und 0 g Alkohol).",
          "Betone die individuelle Prüfung der Schlafqualität.",
        ],
        model:
          "Die 8,8 Stunden aus der Meta-Analyse von Gardiner et al. (2023) sind ein Modell-Schätzwert für 107 mg Kaffee, aber keine starre Sperre für alle Menschen: In der Crossover-Studie von Gardiner et al. (2025) zeigten 100 mg selbst 4 Stunden vor dem Schlafen im Mittel keinen signifikanten Effekt, während 400 mg noch 12 Stunden vorher den Schlaf störten. Sam kann also bei 100 mg um 15 Uhr ruhig testen, ob das eigene Einschlafen leidet — bei Kinderwunsch und Schwangerschaft gelten aber klar die Schutzgrenzen des Netzwerks Gesund ins Leben: insgesamt höchstens 200 mg Koffein am Tag und strikt 0 g Alkohol.",
        criteria: [
          "Du ordnest 8,8 Stunden korrekt als Modell-Schätzwert statt starrer Regel ein.",
          "Du nennst die Dosisabhängigkeit (100 mg vs. 400 mg nach Gardiner 2025).",
          "Du benennst die Schwangerschafts-Leitplanken (≤ 200 mg Koffein/Tag, 0 g Alkohol) richtig.",
        ],
      },
    },
    sourceIds: [
      "dge-wasser",
      "dge-alkohol",
      "who-sugars",
      "who-nss",
      "gil-koffein",
      "gil-alkohol",
    ],
  },
  {
    id: "upf-verarbeitungsgrad",
    lb: 1,
    title: "Ultra-Processed Foods differenziert bewerten",
    subtitle: "Warum Textur und Essgeschwindigkeit verführen — und welche verarbeiteten Basics helfen",
    intro:
      "Nicht jedes verarbeitete Lebensmittel ist schlecht: Tiefkühl-Brokkoli und gekochte Linsen im Glas retten den Feierabend, während weiche hochverarbeitete Snacks unbemerkt zum Weiteressen verleiten.",
    paragraphs: [
      "In einer viel zitierten stationären Crossover-Studie von Hall et al. (2019, Cell Metabolism; n = 20 Erwachsene) erhielten Teilnehmende zwei Wochen lang eine hochverarbeitete Kost (NOVA-Gruppe 4) und zwei Wochen eine unverarbeitete Kost — mit identischem Angebot an Kalorien, Makronährstoffen, Zucker, Salz und Ballaststoffen. Trotz gleicher Nährstoff-Vorgaben aßen die Teilnehmenden bei der hochverarbeiteten Kost ad libitum im Schnitt 508 kcal pro Tag mehr und nahmen 0,9 kg zu (gegenüber −0,9 kg in der unverarbeiteten Phase).",
      "Warum passierte das? Mechanistische Studien von Forde, Mars und de Graaf (2020) zeigen, dass vor allem zwei Eigenschaften typischer hochverarbeiteter Produkte den Effekt treiben: eine hohe Energiedichte und eine weiche, kaum zu kauende Textur, die die Essgeschwindigkeit stark erhöht. Eine große Umbrella-Review im BMJ (Lane et al., 2024) fand breite Beobachtungs-Zusammenhänge zwischen hoher UPF-Aufnahme und kardiometabolischen sowie psychischen Risiken, betonte aber methodisch ehrlich, dass die GRADE-Evidenzqualität dieser Beobachtungsstudien überwiegend niedrig bis sehr niedrig ist.",
      "Die alltagstaugliche Lehre lautet daher Differenzierung statt Verarbeitungs-Panik: Verzichte im Alltag möglichst auf weiche, energiedichte Fertigsnacks (Chips, gezuckerte Riegel, süße Backwaren, Instant-Nudeln, gezuckerte Fertiggetränke). Nutze dagegen bewusst sinnvoll verarbeitete Helfer mit kurzer, klarer Zutatenliste — etwa Tiefkühl-Naturgemüse, passierte Tomaten, gekochte Hülsenfrüchte im Glas, Naturjoghurt, echtes Vollkornbrot oder angereicherte ungesüßte Pflanzendrinks.",
    ],
    takeaway:
      "Nicht Verarbeitung an sich ist das Problem, sondern die Kombination aus hoher Energiedichte, weicher Textur und schnellem Essen — nutze kluge Basics (TK-Gemüse, Hülsenfrüchte im Glas, Vollkornbrot) ohne Panik.",
    figureId: "upf-verarbeitungsgrad",
    quiz: {
      question:
        "Was war das bemerkenswerte Ergebnis der stationären RCT von Hall et al. (2019) beim Vergleich hochverarbeiteter und unverarbeiteter Kost?",
      answer:
        "Obwohl beide Diäten auf gleiche angebotene Kalorien, Zucker, Salz und Ballaststoffe gematcht waren, aßen die Teilnehmenden bei der hochverarbeiteten Kost im Schnitt 508 kcal/Tag mehr.",
      wrong: [
        "Hochverarbeitete Kost führte nur deshalb zur Gewichtszunahme, weil sie doppelt so viel Haushaltszucker enthielt.",
        "Tiefkühl-Naturgemüse und gekochte Linsen im Glas führten zur stärksten Überaufnahme.",
      ],
      explanation:
        "Hall et al. (2019) matchten das Nährstoffprofil beider Kostformen; die deutliche Mehraufnahme (+508 kcal/Tag) hing eng mit schnellerer Essgeschwindigkeit und höherer Energiedichte der festen Speisen zusammen (Forde et al., 2020).",
    },
    workshop: {
      kind: "classify",
      title: "Verarbeitungs-Kompass: Alltagshelfer vs. Überessens-Treiber",
      instruction:
        "Sortiere fünf typische Supermarkt-Produkte ehrlich nach ihrem praktischen Nutzen im Berufs- und Familienalltag.",
      categories: [
        "Sinnvoll verarbeitetes Alltags-Basic (kaufen & nutzen)",
        "Prüfen über Zutatenliste & 100-g-Werte",
        "Typischer UPF-Überessens-Treiber (selten / bewusst)",
      ],
      entries: [
        {
          text: "Tiefkühl-Brokkoli und TK-Erbsen naturbelassen (100 % Gemüse)",
          target: 0,
          feedback:
            "Schockgefrostet, lange haltbar, null Schneidezeit — ein erstklassiger Feierabend-Helfer.",
        },
        {
          text: "Gekochte Kichererbsen und Linsen im Glas (Zutaten: Hülsenfrüchte, Wasser, wenig Salz)",
          target: 0,
          feedback:
            "Spart eine Stunde Kochzeit und bringt sofort Eiweiß und Ballaststoffe auf den Tisch.",
        },
        {
          text: "Weiche Schoko-Milch-Riegel mit Zucker an Platz 1 und Palmöl",
          target: 2,
          feedback:
            "Sehr hohe Energiedichte, weiche Textur und blitzschnell gegessen — klassischer UPF-Treiber.",
        },
        {
          text: "Fertiger Linseneintopf aus der Dose oder angereicherter Pflanzendrink",
          target: 1,
          feedback:
            "Je nach Rezeptur sehr gut oder zu salzig/gezuckert — hier entscheidet ein kurzer Blick auf Zutatenliste und Big 7.",
        },
        {
          text: "Geschmacksintensive Käse-Mais-Flips aus der Großpackung abends auf dem Sofa",
          target: 2,
          feedback:
            "Schmelzende Textur, Salz-Fett-Kombination und hohe Essgeschwindigkeit begünstigen unbemerktes Weiteressen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam hat im Netz gelesen, man dürfe gar nichts „Verarbeitetes“ mehr essen, und will ab sofort auch auf Tiefkühl-Gemüse, Dosentomaten und gekochte Linsen im Glas verzichten — merkt aber nach drei Tagen, dass dafür abends die Zeit fehlt. Berate Sam evidenzbasiert.",
        hints: [
          "Erkläre, welche Mechanismen (Energiedichte, weiche Textur, Essgeschwindigkeit) das eigentliche UPF-Risiko antreiben.",
          "Grenze sinnvolle Alltags-Basics (TK-Naturgemüse, Dosentomaten, Hülsenfrüchte) klar ab.",
          "Ordne Beobachtungsstudien (Lane 2024: GRADE meist niedrig) nüchtern ein.",
        ],
        model:
          "Eine pauschale Angst vor jeder Verarbeitung schadet im Alltag mehr, als sie hilft. Studien wie Hall et al. (2019) und Forde et al. (2020) zeigen, dass vor allem energiedichte, weiche Produkte mit hoher Essgeschwindigkeit zur Überaufnahme (+508 kcal/Tag) führen — und auch die große BMJ-Übersicht (Lane 2024) stuft die Beobachtungsevidenz als überwiegend niedrig ein. Sinnvoll verarbeitete Basics wie TK-Naturgemüse, passierte Tomaten, Vollkornbrot und gekochte Linsen im Glas behalten ihre hohe Nährstoff- und Ballaststoffdichte und machen gesundes Feierabendkochen überhaupt erst realistisch.",
        criteria: [
          "Du benennst Energiedichte und Essgeschwindigkeit/Textur als Treiber der UPF-Mehraufnahme.",
          "Du grenzt nützliche verarbeitete Basics sauber von typischen UPF-Snacks ab.",
          "Du argumentierst alltagstauglich und ohne pauschale Verarbeitungs-Panik.",
        ],
      },
      2: {
        prompt:
          "Zwei Produkte im Regal sind beide verarbeitet: (A) ein abgepackter Linsen-Gemüse-Eintopf mit 0,58 g Salz und 4,5 g Ballaststoffen pro 100 ml und (B) eine cremige Instant-Nudelsuppe mit 1,2 g Salz, Palmöl und 0,6 g Ballaststoffen. Warum greift das reine Etikett „verarbeitet“ hier zu kurz?",
        hints: [
          "Vergleiche Nährstoffdichte, Ballaststoffe und Salz statt nur den Verarbeitungsstatus.",
          "Beziehe Textur und Sättigungswirkung der Linsen und des Gemüses mit ein.",
          "Formuliere eine praktische Entscheidungsregel für den Supermarkt.",
        ],
        model:
          "Beide Produkte sind industriell haltbar gemacht, wirken im Körper aber völlig unterschiedlich: Der Linseneintopf liefert echte Hülsenfrüchte, Gemüse, Kaukonsistenz, 4,5 g Ballaststoffe und moderates Salz, während die Instant-Suppe fast nur schnelle Stärke, gesättigtes Fett und doppelt so viel Salz bringt. Das bloße Label „verarbeitet“ greift deshalb zu kurz — im Alltag entscheidet die Kombination aus erkennbaren Grundzutaten, Ballaststoffdichte, moderatem Salz/Zucker und echter Kaukonsistenz.",
        criteria: [
          "Du zeigst am konkreten Vergleich, warum Verarbeitungsgrad allein nicht ausreicht.",
          "Du vergleichst Ballaststoffe, Salz und Zutatenqualität nachvollziehbar.",
          "Du leitest eine klare Einkaufsregel für den Alltag ab.",
        ],
      },
    },
    sourceIds: ["dge-empfehlungen", "dge-kreis", "who-healthy-diet"],
  },
  {
    id: "alltagsteller-makros",
    lb: 1,
    title: "Der Alltagsteller nach DGE 2024: Makros, gute Fette & weniger Salz",
    subtitle: "Pflanzenbetont, herzschützend und ohne starren Wochenplan",
    intro:
      "Ein alltagstauglicher Teller braucht kein Gramm-Zählen: Gemüse, Vollkorn, Hülsenfrüchte oder Fisch, gute Pflanzenöle und spürbar weniger Salz decken die wichtigsten Gesundheitshebel ab.",
    paragraphs: [
      "Die 2024 aktualisierten lebensmittelbezogenen Empfehlungen der DGE („Gut essen und trinken“) übersetzen Gesundheits- und Umweltforschung in handfeste Alltagsanker für gesunde Erwachsene: täglich mindestens 5 Portionen Obst und Gemüse, konsequent Vollkorn (Ziel ≥ 30 g Ballaststoffe/Tag), mindestens einmal pro Woche Hülsenfrüchte, täglich eine kleine Handvoll Nüsse, pflanzliche Öle (besonders Raps-, Walnuss-, Lein- und Olivenöl), ein- bis zweimal pro Woche Fisch und höchstens 300 g Fleisch und Wurst pro Woche.",
      "Warum betont die Forschung Fettqualität statt „Fettfrei“? Die Cochrane-Analyse von Hooper et al. (2020) zeigt, dass das Ersetzen gesättigter Fette durch mehrfach ungesättigte Pflanzenfette über mindestens zwei Jahre Herz-Kreislauf-Ereignisse senkt. Auch die 2018 nach sorgfältiger Re-Analyse neu publizierte PREDIMED-Studie (Estruch et al., 2018; Intention-to-treat-Analyse aller 7 447 Teilnehmenden mit hohem Risiko) fand für eine mediterrane Kost mit nativem Olivenöl extra (HR = 0,69) oder gemischten Nüssen (HR = 0,72) deutlich weniger schwere Herz-Kreislauf-Ereignisse als in der fettärmeren Kontrollgruppe.",
      "Ein besonders großer, oft unterschätzter Hebel ist Salz: Laut DGE-Speisesalz-FAQ (DEGS1) nehmen Frauen in Deutschland im Schnitt 8,4 g und Männer 10,0 g Salz pro Tag auf — weit über dem DGE-Orientierungswert von bis zu 6 g/Tag (WHO-Ziel: unter 5 g/Tag). Moderate, langfristige Salzreduktion senkt den Blutdruck dosisabhängig (He, Li & MacGregor, 2013). Im Alltag steckt der Großteil nicht im eigenen Salzstreuer, sondern in Brot, Wurst, Käse und Fertigprodukten; wenn du zu Hause salzt, wähle sparsam jodiertes und fluoridiertes Speisesalz.",
    ],
    takeaway:
      "Halber Teller Gemüse/Obst, echtes Vollkorn, pflanzliche Öle und Hülsenfrüchte, höchstens 300 g Fleisch/Wurst pro Woche und gezielt Salz reduzieren (≤ 6 g/Tag, WHO < 5 g).",
    safetyNote: {
      title: "Sicherheits-Leitplanken Kleinkinder & vegane Kost (Stufe 1)",
      body: "Essen Kleinkinder am Familientisch mit, gelten Nüsse und Mandeln weder im Ganzen noch in Stücken (Aspirationsgefahr) — nur fein gemahlen in Speisen eingerührt oder als glattes Mus (Netzwerk Gesund ins Leben). Bei rein pflanzlicher (veganer) Kost ist für gesunde Erwachsene laut DGE 2024 zwingend ein Vitamin-B12-Präparat nötig (Vertiefung in Stufe 2 & 3).",
    },
    figureId: "alltagsteller-makros",
    lab: "plate",
    quiz: {
      question:
        "Welche Kombination entspricht den aktualisierten DGE-Empfehlungen (2024) für gesunde Mischkost-Erwachsene?",
      answer:
        "Mindestens 5 Portionen Gemüse/Obst täglich, Vollkorn bevorzugen, pflanzliche Öle nutzen, maximal 300 g Fleisch und Wurst pro Woche und bis zu 6 g Salz am Tag.",
      wrong: [
        "Möglichst alle Fette inklusive Rapsöl und Nüssen streichen und bis zu 600 g Wurst pro Woche essen.",
        "Meersalz unjodiert in beliebiger Menge nutzen, solange keine Süßigkeiten gegessen werden.",
      ],
      explanation:
        "Die DGE (2024) empfiehlt pflanzliche Öle und Nüsse statt Fettverzicht, begrenzt Fleisch und Wurst auf höchstens 300 g pro Woche und nennt 6 g/Tag als Orientierungswert für (jodiertes) Speisesalz.",
    },
    workshop: {
      kind: "classify",
      title: "DGE-2024-Alltagsteller: Tauschen mit größtem Hebel",
      instruction:
        "Ordne vier reale Ernährungsgewohnheiten dem passenden Verbesserungs-Hebel im Alltagsteller zu.",
      categories: [
        "Fettqualität verbessern (Pflanzenöl/Nüsse statt gesättigtem Fett)",
        "Salz- und Wurstlast senken (DGE ≤ 300 g Fleisch/Wurst, ≤ 6 g Salz)",
        "Ballaststoff- & Gemüseanteil heben (≥ 5 Portionen, ≥ 30 g Ballaststoffe)",
      ],
      entries: [
        {
          text: "Alex brät fast alles in reichlich Butter und Kokosfett an und nutzt kaum Raps- oder Olivenöl.",
          target: 0,
          feedback:
            "Raps-, Oliven- und Walnussöl liefern günstige ungesättigte Fettsäuren (Hooper 2020; DGE 2024).",
        },
        {
          text: "Auf dem Abendbrot liegen täglich Salami, Schinken und salzige Fertig-Aufstriche (rund 700 g Wurst/Woche).",
          target: 1,
          feedback:
            "Wurst treibt gleichzeitig die Wochenmenge über 300 g und die tägliche Salzlast weit über 6 g.",
        },
        {
          text: "Mittags gibt es regelmäßig weiße Pasta oder Brötchen ohne Gemüsebeilage und ohne Hülsenfrüchte.",
          target: 2,
          feedback:
            "Vollkorn, Hülsenfrüchte und eine kräftige Portion Gemüse schließen die Ballaststofflücke am schnellsten.",
        },
        {
          text: "Fertige Tütensoßen und Brühwürfel liefern bereits vor dem Nachsalzen über 5 g Salz am Tag.",
          target: 1,
          feedback:
            "Kräuter, Gewürze, Zwiebeln, Knoblauch und weniger Fertigmischungen senken das Salz spürbar ohne Geschmacksverlust.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam isst bisher werktags viel Wurstbrot aus Weißmehl (ca. 650 g Fleisch/Wurst pro Woche, rund 9,5 g Salz/Tag) und nur 2 Portionen Gemüse am Tag. Baue daraus einen realistischen DGE-2024-Alltagsteller mit drei konkreten Tauschschritten.",
        hints: [
          "Nenne die DGE-Eckwerte für Gemüse/Obst (≥ 5 Portionen), Fleisch/Wurst (≤ 300 g/Woche) und Salz (≤ 6 g/Tag).",
          "Tausche gesättigte Fette gezielt gegen pflanzliche Öle oder Nüsse.",
          "Bleibe konkret und praxistauglich (z. B. Brotbelag, Öl, Beilage).",
        ],
        model:
          "Drei praxisnahe Tauschschritte bringen Sam nah an die DGE-Empfehlungen 2024: Erstens ersetzt Sam einen Teil der täglichen Wurst durch Hummus, Kräuterquark, Ei oder Linsenaufstrich — so sinken Fleisch/Wurst unter 300 g pro Woche und die Salzlast Richtung 6 g/Tag. Zweitens wechselt Sam von Weißmehl auf echtes Vollkornbrot plus zwei zusätzliche Portionen Rohkost oder TK-Gemüse (Ziel mindestens 5 Portionen/Tag und ≥ 30 g Ballaststoffe). Drittens kommen Raps- oder Olivenöl und eine kleine Handvoll Nüsse statt Butter als Hauptfettquelle dazu.",
        criteria: [
          "Du nennst mindestens zwei zentrale DGE-2024-Richtwerte korrekt.",
          "Du schlägst drei realistische Tauschschritte (Gemüse/Vollkorn, Fleisch/Salz, Fettqualität) vor.",
          "Dein Vorschlag verzichtet auf starres Kalorienzählen.",
        ],
      },
      2: {
        prompt:
          "Bei Alex und Sam essen am Wochenende ein zweijähriges Patenkind und eine vegan lebende Freundin mit. Worauf müssen beide beim DGE-Alltagsteller (Nüsse, Salz, vegane Kost) unbedingt achten?",
        hints: [
          "Benenne die Kleinkind-Sicherheitsregel für Nüsse (weder ganz noch in Stücken!).",
          "Erkläre den klugen Umgang mit Salz beim gemeinsamen Kochen.",
          "Nenne die zwingende DGE-2024-Regel zu Vitamin B12 bei veganer Ernährung.",
        ],
        model:
          "Für das zweijährige Kind dürfen Nüsse und Mandeln wegen akuter Erstickungs- und Aspirationsgefahr weder im Ganzen noch gehackt in Stücken angeboten werden — sicher sind sie nur fein gemahlen in Speisen eingerührt oder als glattes Nussmus (Netzwerk Gesund ins Leben). Das gemeinsame Essen wird salzarm gekocht, damit die Kinderportion vor dem Salzen abgenommen werden kann und Erwachsene am eigenen Teller nachwürzen. Für die vegan lebende Freundin ist eine vollwertige pflanzliche Mahlzeit problemlos möglich — langfristig ist bei veganer Kost laut DGE 2024 aber zwingend ein Vitamin-B12-Präparat notwendig.",
        criteria: [
          "Du schließt ganze UND gehackte Nüsse für Kleinkinder aus und nennst gemahlen/Mus als sichere Form.",
          "Du trennst salzarmes Kochen für die Kinderportion vom Nachsalzen der Erwachsenen.",
          "Du nennst die zwingende Vitamin-B12-Supplementierung bei veganer Ernährung (DGE 2024).",
        ],
      },
    },
    sourceIds: [
      "dge-empfehlungen",
      "dge-ballaststoffe",
      "dge-speisesalz",
      "dge-vegan",
      "who-sodium",
      "gil-kleinkind",
      "bfr-nuesse",
    ],
  },
];
