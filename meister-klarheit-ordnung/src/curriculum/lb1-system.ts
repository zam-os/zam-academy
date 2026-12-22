import type { Lesson } from "../model/types";

export const LB1_LESSONS: readonly Lesson[] = [
  {
    id: "visuelle-ruhe",
    lb: 1,
    title: "Warum Chaos erschöpft (und Willenskraft allein nicht reicht)",
    subtitle: "Reizkonkurrenz · Cognitive Offloading · Umgebungsreibung",
    intro:
      "Nach einem langen Arbeitstag scheitert Ordnung selten an fehlendem Wissen, sondern an zu vielen offenen Reizen und zu hoher Startreibung. Wer sein Umfeld klug gestaltet, entlastet Kopf und Nerven schon vor dem ersten Handgriff.",
    paragraphs: [
      "Alex kommt abends müde nach Hause: Auf dem Esstisch liegen Post, Ladekabel, Einkaufstaschen und zwei Kaffeebecher. Bevor Alex überhaupt kochen kann, muss erst Platz geschaffen werden. Aus Sicht der Kognitions- und Umweltpsychologie ist das kein bloßes Luxusproblem: Mehrere gleichzeitig sichtbare Objekte konkurrieren im visuellen Kortex um Verarbeitungskapazität (McMains & Kastner), und chronische Unordnung hängt in Alltagsstudien mit erhöhtem Stresserleben und geringerem Wohlbefinden zusammen (Saxbe & Repetti; Roster, Ferrari & Jurkat).",
      "Viele Ratgeber rufen in dieser Lage nach mehr Disziplin. Die neuere Verhaltensforschung mahnt jedoch zur Nüchternheit: Einfache Willenskraft-Modelle („Ego Depletion“) erwiesen sich in großen Multilab-Replikationen als deutlich fragiler als früher angenommen (Hagger et al.; Friese et al.). Noch wichtiger für deinen Alltag: Unter Müdigkeit und Zeitdruck greift das Gehirn automatisch zu den Handlungen mit der geringsten Reibung (Wood & Rünger).",
      "Die Lösung heißt deshalb Umgebungsdesign statt Heldentum. Durch Cognitive Offloading (Risko & Gilbert) lagerst du Erinnerungen aus dem Arbeitsgedächtnis in feste, sichtbare Orte aus: ein klarer Platz für Schlüssel und Post am Eingang, eine freie Hauptarbeitsfläche in der Küche, ein offener Korb dort, wo Textilien wirklich anfallen. Gute Handlungen brauchen einen Griff; ablenkende Gewohnheiten bekommen eine kleine Hürde.",
    ],
    takeaway:
      "Verlasse dich am erschöpften Feierabend nicht auf Willenskraft: Halte Hauptflächen visuell ruhig, lagere Erinnerungen an feste Orte aus und senke die Startreibung für den ersten Handgriff.",
    figureId: "visuelle-ruhe",
    quiz: {
      question:
        "Warum hilft ein fester, gut sichtbarer Ablageplatz im Flur im erschöpften Feierabend besser als der Vorsatz „Ich muss disziplinierter werden“?",
      answer:
        "Weil er Such- und Entscheidungsaufwand aus dem Arbeitsgedächtnis auslagert und die Startreibung auf einen Handgriff senkt.",
      wrong: [
        "Weil die abendliche Willenskraft ein biologisch messbarer Muskel ist, der durch Vorsätze sofort wächst.",
        "Weil sichtbare Gegenstände im Raum die Aufmerksamkeit im visuellen Kortex grundsätzlich verbessern.",
      ],
      explanation:
        "Kontextgekoppelte Ablagen (Cognitive Offloading) und niedrige Reibung funktionieren auch dann zuverlässig, wenn Aufmerksamkeit und Energie nach der Arbeit niedrig sind.",
    },
    workshop: {
      kind: "classify",
      title: "Reibung und visuelle Ruhe im Haushalt von Alex & Sam prüfen",
      instruction:
        "Ordne jede Alltagsmaßnahme dem passenden Wirkprinzip zu: senkt sie visuelle Reizlast, lagert sie Merkarbeit aus oder steuert sie gezielt die Handlungsreibung?",
      categories: ["Visuelle Ruhe", "Cognitive Offloading", "Reibungsdesign"],
      entries: [
        {
          text: "Der Esstisch bleibt abends komplett frei; Kleinteile wandern in eine geschlossene Schublade.",
          target: 0,
          feedback:
            "Eine freie Hauptfläche reduziert gleichzeitige visuelle Reizkonkurrenz im Blickfeld.",
        },
        {
          text: "Neben der Wohnungstür hängt eine feste Leiste mit Haken für Schlüssel und einem Fach für dringende Briefe.",
          target: 1,
          feedback:
            "Der feste sichtbare Ort entlastet das Arbeitsgedächtnis — du musst dir nicht mehr merken, wo Schlüssel und Post liegen.",
        },
        {
          text: "Der Wäschekorb steht ohne Deckel genau dort, wo Alex und Sam abends ihre Kleidung ablegen.",
          target: 2,
          feedback:
            "Kein Deckel, kein Umweg: Die Startreibung für das richtige Ablegen sinkt auf einen einzigen Handgriff.",
        },
        {
          text: "Die Spielekonsole liegt abends im Schrank statt griffbereit auf dem Couchtisch, während das Buch offen bereitliegt.",
          target: 2,
          feedback:
            "Du erhöhst die Reibung für automatische Scheinerholung und senkst sie für die gewünschte Alternative.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Wohnzimmer von Alex & Sam stapeln sich jeden Abend Briefe, Jacken und Becher auf dem Esstisch. Erkläre mit zwei Begriffen aus dieser Lektion, warum das am nächsten Tag Energie kostet, und schlage eine konkrete Umgebungsänderung mit geringer Reibung vor.",
        hints: [
          "Nenne die Wirkung vieler sichtbarer Gegenstände auf Aufmerksamkeit oder Stress.",
          "Erkläre, warum ein bloßer Disziplin-Vorsatz abends oft scheitert.",
          "Beschreibe einen konkreten festen Ort mit höchstens einem Handgriff.",
        ],
        model:
          "Viele verstreute Gegenstände auf dem Esstisch erzeugen visuelle Reizkonkurrenz und blockieren die Fläche, sodass schon vor dem Kochen oder Essen Reibung entsteht. Weil abendliche Vorsätze unter Müdigkeit unzuverlässig sind, hilft Cognitive Offloading mit geringer Reibung: Ein offener Postkorb im Flur und ein festes Tablett nahe der Spüle machen das sofortige Ablegen zum Ein-Handgriff-Reflex.",
        criteria: [
          "Du erklärst den Zusammenhang zwischen sichtbarer Unordnung und kognitiver Belastung bzw. Reibung.",
          "Du begründest, warum Umgebungsdesign tragfähiger ist als bloße Willenskraft.",
          "Du schlägst eine konkrete, schrittarme Änderung am Entstehungsort vor.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Sam arbeitet zweimal pro Woche im Homeoffice am Esstisch. Nach Feierabend bleiben Laptop, Notizen und Kaffeetasse oft liegen, sodass der Abend im selben Raum unruhig wirkt. Entwirf eine praxistaugliche Umgebungsänderung, die visuelle Ruhe, Auslagerung und niedrige Reibung verbindet — ohne teure Möbel zu kaufen.",
        hints: [
          "Überlege, wie Arbeitsmaterial in 30 Sekunden aus dem Sichtfeld verschwinden kann.",
          "Achte auf eine eindeutige feste Heimatbox statt verstreuter Stapel.",
          "Prüfe, wie der Übergang am nächsten Morgen trotzdem schnell bleibt.",
        ],
        model:
          "Eine feste, schmale Arbeitsbox (oder ein Fach direkt neben dem Tisch) dient als mobiler Heimatplatz für Laptop, Ladegerät und Notizblock. Um 17:30 Uhr wandert alles in einem Handgriff in diese Box und aus dem Sichtfeld: So entsteht sofort visuelle Ruhe für den Feierabend, das Arbeitsgedächtnis wird entlastet, und am nächsten Morgen ist der Arbeitsplatz mit einem Griff wieder startklar.",
        criteria: [
          "Du löst den Raumkonflikt mit einer konkreten, sofort nutzbaren Auslagerung aus dem Sichtfeld.",
          "Du hältst die Startreibung sowohl abends (Wegräumen) als auch morgens (Starten) extrem niedrig.",
          "Du verzichtest auf Perfektionismus oder unnötige Anschaffungen.",
        ],
      },
    },
    sourceIds: ["mcmains-kastner-2011", "hagger-2016"],
  },

  {
    id: "fluss-und-wip",
    lb: 1,
    title: "Ordnung als Fluss (Little’s Law), 5S und Sicherheitsgrenzen",
    subtitle: "Little’s Law · WIP-Limits · Batching · Kindersicherheit",
    intro:
      "Wer nur am Wochenende aufräumt, kämpft gegen ein einfaches Gesetz der Warteschlangentheorie. Wenn du Durchlaufzeit, Behältergrenzen, volle Maschinen und Sicherheitsregeln sauber trennst, bleiben Flächen dauerhaft frei.",
    paragraphs: [
      "Nach Little’s Law (Little, 1961) entspricht der mittlere Bestand L im System dem Produkt aus Ankunftsrate λ und mittlerer Verweildauer W. Räumst du bei gleichmäßigem Zustrom alle T Tage vollständig auf, wartet ein Gegenstand im Mittel W = T / 2 Tage — der mittlere Bestand ist L = λ · T / 2 und die Spitze kurz vor dem Aufräumen L_max = λ · T. Bei 6 Teilen pro Tag bedeutet tägliches Zurücksetzen (T = 1 Tag) im Mittel 3 Teile (Spitze 6), ein Wochenend-Großputz (T = 7 Tage) dagegen 21 Teile im Mittel und 42 in der Spitze: der 7-fache Rückstau.",
      "Wichtig ist dabei Ehrlichkeit über die Zeit: Little’s Law beweist den 7-fach kleineren Stau, nicht automatisch „mehrere Stunden“ weniger Gesamtarbeitszeit, denn jeder Reset hat auch kleine Rüstzeiten. Der echte Alltagsgewinn entsteht, weil freie Flächen nichtlineare Sekundärkosten verhindern (kein Freiräumen vor dem Kochen, kein Suchen, kein eingetrockneter Schmutz). Außerdem zeigt das Ausfalltag-Modell: Fällt ein Tag weg, bleibt der Rückstau dauerhaft stehen, solange die Tageskapazität c nicht größer als der Zustrom λ ist.",
      "Gleichzeitig gibt es einen wichtigen Zielkonflikt: Kurze Intervalle sind ideal für freie Flächen, aber Wasch- und Spülmaschine arbeiten erst bei voller Beladung energie- und kosteneffizient (UBA). Die Lösung verbindet 5S-Heimatplätze und WIP-Limits (ein begrenzter Korb pro Kategorie) mit sofortigem Vorsortieren direkt in Korb oder Maschine. Und für Point-of-Use-Ablagen gilt eine strenge Sicherheitsgrenze: Tücher dürfen griffbereit neben der Spüle liegen — Reinigungsmittel gehören immer kindersicher außer Reichweite, auch wenn das einen Schritt mehr kostet (UBA).",
    ],
    takeaway:
      "Kurze Rücksetz-Intervalle senken den sichtbaren Rückstau um ein Vielfaches; sofortiges Vorsortieren löst den Konflikt zur vollen Maschine — und Kindersicherheit schlägt bei Reinigungsmitteln immer die Griffnähe.",
    figureId: "fluss-und-wip",
    lab: "flow",
    quiz: {
      question:
        "Im Haushalt fallen täglich 6 Teile an. Was passiert mit dem mittleren sichtbaren Bestand L, wenn du statt einmal pro Woche (T = 7) täglich (T = 1) zurücksetzt?",
      answer:
        "Der mittlere sichtbare Bestand sinkt von 21 Teilen auf 3 Teile (Faktor 7); die reine Arbeitszeit hängt zusätzlich von den Rüstzeiten ab.",
      wrong: [
        "Die reine wöchentliche Arbeitszeit sinkt automatisch um den Faktor 7, unabhängig von Rüstzeiten.",
        "Der Bestand bleibt gleich, weil über sieben Tage insgesamt 42 Teile anfallen.",
      ],
      explanation:
        "Little’s Law lautet allgemein L = λ · W; bei periodischem Reset alle T Tage gilt W = T / 2 und damit L = λ · T / 2. Das Gesetz beschreibt den Bestand im System, nicht die Gesamtmenge der Ankünfte und nicht ohne Weiteres die Rüstzeit.",
    },
    workshop: {
      kind: "classify",
      title: "Systemregeln im Alltag von Alex & Sam anwenden",
      instruction:
        "Ordne jede Maßnahme dem passenden Prinzip zu: Durchlauf/WIP, Batching-Kompromiss oder Sicherheitsgrenze.",
      categories: [
        "Fluss & WIP-Limit",
        "Batching-Kompromiss",
        "Sicherheitsgrenze (Vorrang)",
      ],
      entries: [
        {
          text: "Im Flur gibt es genau eine Schuhleiste für sechs Paar Alltagsschuhe; zusätzliche Paare wandern in den Schrank.",
          target: 0,
          feedback:
            "Die feste Kapazität wirkt als sichtbares WIP-Limit und verhindert überquellende Schuhberge.",
        },
        {
          text: "Schmutzige Tassen wandern sofort in die Spülmaschine, gestartet wird sie aber erst, wenn sie voll ist.",
          target: 1,
          feedback:
            "Sofortiges Einräumen hält die Arbeitsfläche frei, während das Sammeln bis zur vollen Maschine Wasser und Strom spart.",
        },
        {
          text: "Kalkreiniger und Spülmaschinentabs stehen oben im verschließbaren Hochschrank statt griffbereit unter der Spüle.",
          target: 2,
          feedback:
            "Bei Reinigungsmitteln hat Kindersicherheit laut UBA immer Vorrang vor kurzen Wegen.",
        },
        {
          text: "Nach einem Krankheitstag erhöht Alex die Tageskapazität drei Tage lang leicht (8 statt 6 Teile), bis der Stau auf 0 fällt.",
          target: 0,
          feedback:
            "Nur mit Kapazitätspuffer (c > λ) baut sich ein Ausfalltag-Rückstau wieder vollständig ab.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben das Fluss-Labor und erkläre mit eigenen Zahlen, warum ein einmal übersprungener Tag (Tag 3) bei unveränderter Kapazität (c = λ = 6) einen dauerhaften Rückstau hinterlässt — und wie du ihn bis Tag 6 auflöst.",
        hints: [
          "Nenne den Endbestand an Tag 3, wenn nicht aufgeräumt wird.",
          "Zeige, was an Tag 4 passiert, wenn wieder 6 Teile ankommen und nur 6 weggeräumt werden.",
          "Nenne eine Kapazität c > 6 und den Verlauf bis Tag 6.",
        ],
        model:
          "Fällt Tag 3 bei 6 neuen Teilen pro Tag aus, bleiben am Ende von Tag 3 genau 6 Teile liegen. Räume ich ab Tag 4 täglich nur wieder 6 Teile weg, fangen diese genau die 6 neuen Teile ab — der Rückstau von 6 Teilen bleibt unbegrenzt stehen. Erhöhe ich die Kapazität dagegen kurzzeitig auf 8 Teile pro Tag, schrumpft der Restbestand täglich um 2 Teile (6 → 4 → 2 → 0) und ist an Tag 6 wieder vollständig weg.",
        criteria: [
          "Du erklärst rechnerisch, warum c = λ den alten Rückstau nicht abbaut.",
          "Du nennst eine konkrete Pufferkapazität (c > λ) und den schrittweisen Abbau.",
          "Du unterscheidest sauber zwischen Bestand und täglichem Zugang.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex möchte im Bad „maximale Griffnähe“ nach 5S einführen und Badreiniger offen auf dem niedrigen Badewannenrand abstellen; gleichzeitig möchte Sam jede halbvolle Wäscheladung sofort waschen, damit der Korb immer leer bleibt. Beurteile beide Ideen sachlich und schlage bessere Lösungen vor.",
        hints: [
          "Prüfe die Sicherheitsgrenze bei offen zugänglichen Reinigungsmitteln.",
          "Prüfe den Batching-Zielkonflikt bei halbvollen Waschmaschinen.",
          "Schlage für beide Probleme eine praxistaugliche Alternative vor.",
        ],
        model:
          "Beide Ideen überziehen ein an sich gutes Prinzip: Offene Badreiniger in Griffhöhe widersprechen der Sicherheitsgrenze (UBA: Reinigungsmittel gehören kindersicher außer Reichweite, besonders bei Besuch oder Kindern; nur Lappen oder Abzieher bleiben griffbereit). Halbvolle Waschgänge verschwenden Strom, Wasser und Waschmittel; besser lösen zwei vorsortierte Wäschekörbe mit festem Volumen das Problem, sodass die Wäsche aus dem Weg ist und erst bei voller Trommel gewaschen wird.",
        criteria: [
          "Du stellst bei Reinigungsmitteln die Kindersicherheit klar vor kurze Wege.",
          "Du löst den Batching-Konflikt durch Vorsortieren statt halbvoller Waschgänge.",
          "Du formulierst für beide Fälle konkrete, umsetzbare Alternativen.",
        ],
      },
    },
    sourceIds: ["uba-reinigung", "uba-waschen", "gardner-lally-2012"],
  },

  {
    id: "tagesreset-notfall",
    lb: 1,
    title: "Der 12-Minuten-Tagesreset und der 3-Minuten-Niedrigenergie-Modus",
    subtitle: "Wenn-Dann-Pläne · 3-Minuten-Minimum · Wiederanknüpfen",
    intro:
      "Gute Systeme beweisen sich nicht an sonnigen Samstagen, sondern an einem grauen Dienstag nach Überstunden. Mit einem klaren Auslöser, einer 3-Minuten-Minimalstufe und ruhigem Wiederanknüpfen bricht deine Ordnung nicht mehr weg.",
    paragraphs: [
      "Vage Vorsätze wie „Ich will abends ordentlicher sein“ verpuffen im Alltag regelmäßig. Besser wirken Wenn-Dann-Pläne (Implementation Intentions): Du koppelst eine konkrete Handlung an ein festes Alltagsereignis, etwa „Wenn abends die Spülmaschine eingeschaltet wird, stelle ich den Timer auf 12 Minuten und setze Küche, Tisch und Flur zurück“. Die Wirkung ist belegt, für verändertes Verhalten aber klein (Sheeran, Listrom & Gollwitzer 2025: d = 0,27). Eine ältere Auswertung nannte für das Erreichen von Zielen noch d = 0,65 (Gollwitzer & Sheeran 2006). Ein Plan verbessert also deine Chancen, er garantiert nichts.",
      "Entscheidend für realistische Erwartungen ist der Blick auf die Gewohnheitsforschung: In der bekannten Feldstudie von Lally et al. (2010; praxisnah zusammengefasst von Gardner, Lally & Wardle, 2012) lag der Median bis zum Erreichen von 95 % der individuellen Automatizitäts-Asymptote bei 66 Tagen (modelliert aus 84 Beobachtungstagen bei 39 Teilnehmenden mit guter Kurvenanpassung für Alltagsroutinen; Spannweite 18 bis 254 Tage). Zwei Lehren sind Gold wert: Erstens gibt es keine magische „21-Tage-Grenze“. Zweitens zerstört ein einzelner ausgelassener Tag den Fortschritt nicht wesentlich — solange du am nächsten Auslöser ruhig wieder anknüpfst.",
      "Damit aus einem schlechten Tag keine Abwärtsspirale wird, steht allen Lernenden der 3-Minuten-Niedrigenergie-Modus offen (benannt nach Zeit und Energie, nicht nach einer Diagnose): Wenn du krank, erschöpft oder spät dran bist, schützt du nur drei Kernpunkte — offener Müll weg, Geschirr in die Spüle oder Maschine, saubere Kleidung für morgen bereitlegen. Alles andere wartet ohne Schuldgefühl auf einen normalen Tag.",
    ],
    takeaway:
      "Koppel deinen kurzen Tagesreset an einen festen Wenn-Dann-Auslöser, nutze an schwachen Tagen den 3-Minuten-Modus und knüpfe nach einem Aussetzer ruhig am nächsten Auslöser wieder an.",
    figureId: "tagesreset-notfall",
    quiz: {
      question:
        "Du hast den abendlichen Tagesreset zweimal in dieser Woche wegen Überstunden ausgelassen. Welche Reaktion entspricht der Gewohnheitsforschung am besten?",
      answer:
        "Am nächsten festen Auslöser mit dem 3-Minuten-Modus wieder einsteigen, statt alles abzubrechen oder ein stundenlanges Strafprogramm zu starten.",
      wrong: [
        "Den Plan neu bei Tag 1 beginnen und erst am Monatsanfang wieder starten, weil die Kette gerissen ist.",
        "Am Wochenende drei Stunden durchputzen, damit genau 66 lückenlose Tage zusammenkommen.",
      ],
      explanation:
        "Lally et al. zeigen, dass einzelne Aussetzer die langfristige Gewohnheitsbildung nicht zerstören; entscheidend ist das niedrigschwellige Wiederanknüpfen am Kontextreiz.",
    },
    workshop: {
      kind: "timeline",
      title: "Den 12-Minuten-Tagesreset in sinnvolle Reihenfolge bringen",
      instruction:
        "Sortiere die vier Schritte des abendlichen Resets so, dass die wichtigsten Hygiene- und Funktionsflächen zuerst frei werden und keine Reibung entsteht.",
      entries: [
        {
          text: "Auslöser nutzen (z. B. Abendessen beendet) und sichtbaren Müll sowie Verpackungen direkt entsorgen.",
          target: 0,
          feedback:
            "Müll und Verpackungen sofort zu entfernen schafft Raum und verhindert Gerüche.",
        },
        {
          text: "Geschirr in die Spülmaschine räumen und die Küchen-Arbeitsfläche feucht abwischen.",
          target: 1,
          feedback:
            "Eine freie, saubere Küche sichert Hygiene und einen reibungslosen Start am nächsten Morgen.",
        },
        {
          text: "Esstisch und Flur-Eingang in ihre festen Heimatplätze zurücksetzen (Postkorb, Schlüssel, Schuhe).",
          target: 2,
          feedback:
            "Das räumt die wichtigsten Sichtachsen im Wohn- und Eingangsbereich frei.",
        },
        {
          text: "Kleidung für den nächsten Morgen kurz prüfen und bereitlegen (oder im 3-Minuten-Modus direkt nach dem Geschirr erledigen).",
          target: 3,
          feedback:
            "So entfällt morgendlicher Such- und Entscheidungsstress.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Formuliere einen konkreten Wenn-Dann-Plan für einen abendlichen 12-Minuten-Reset im Haushalt von Alex & Sam und ergänze die passende 3-Minuten-Version für einen Tag mit Überstunden.",
        hints: [
          "Benenne einen präzisen täglichen Auslöser (Wann/Wo?).",
          "Nenne 2–3 konkrete Handgriffe für die 12-Minuten-Version.",
          "Ist die 3-Minuten-Version konsequent auf den unverzichtbaren Kern zusammengestrichen?",
        ],
        model:
          "Normaltag (12 min): Wenn ich abends nach dem Essen meinen Teller in die Küche trage, stelle ich einen 12-Minuten-Timer, räume Geschirr ein, wische die Arbeitsfläche frei und lege Post sowie Schlüssel in den Flurkorb. Niedrigenergie-Tag (3 min): Wenn ich erst nach 21 Uhr erschöpft heimkomme, entsorge ich nur Essensreste/Müll, stelle benutztes Geschirr in die Maschine und lege ein frisches Oberteil für morgen bereit.",
        criteria: [
          "Der Wenn-Dann-Plan nennt einen eindeutigen, alltäglichen Auslöser statt einer vagen Absicht.",
          "Die 12-Minuten-Routine nennt konkrete, überschaubare Handgriffe.",
          "Die 3-Minuten-Version reduziert realistisch auf den Kern ohne Perfektionsdruck.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Nach drei guten Wochen liegt Alex vier Tage mit einem grippalen Infekt im Bett. Als Alex wieder aufsteht, wirkt die Wohnung chaotisch und der Gedanke kommt auf: „Jetzt ist die Gewohnheit ohnehin kaputt.“ Schreibe eine sachliche, forschungsbasierte Handlungsstrategie für die nächsten drei Tage.",
        hints: [
          "Korrigiere den „Alles-oder-Nichts“-Denkfehler mithilfe der Gewohnheitsforschung.",
          "Nutze den 3-Minuten-Modus für Tag 1 der Genesung.",
          "Plane einen kurzen, begrenzten Kapazitätspuffer (z. B. 15 min) statt eines erschöpfenden Kraftakts.",
        ],
        model:
          "Eine Krankheitspause löscht die aufgebaute Gewohnheit nicht aus — Forschung zur Gewohnheitsbildung (Lally et al.) zeigt, dass Aussetzer die langfristige Automatisierung kaum beschädigen, solange man wieder anknüpft. An Tag 1 nach dem Infekt startet Alex nur mit dem 3-Minuten-Modus (Müll, Geschirr, Trinkwasser). An Tag 2 und 3 ergänzt Alex jeweils einmalig 10 Minuten Pufferzeit für eine Zone (z. B. Wäsche vorsortieren, dann Tisch freiräumen), statt in einer erschöpfenden Aktion einen Rückfall auszulösen.",
        criteria: [
          "Du entkräftest das Alles-oder-Nichts-Denken sachlich und ohne Selbstvorwürfe.",
          "Du schützt die Genesung am ersten Tag durch einen echten Niedrigenergie-Einstieg.",
          "Du baust den Rückstau dosiert über 2–3 kleine Schritte ab.",
        ],
      },
    },
    sourceIds: ["gollwitzer-sheeran-2006", "sheeran-2025", "gardner-lally-2012"],
  },

  {
    id: "entruempeln-zufluss",
    lb: 1,
    title: "Entrümpeln ohne Schuldgefühl und Zufluss-Kontrolle",
    subtitle: "Zufluss λ bremsen · Sunk-Cost-Falle · Frühe Unterstützung",
    intro:
      "Aufräumen allein hilft kaum, wenn mehr Dinge in die Wohnung fließen als sie verlassen. Mit klaren Entscheidungskriterien, einer einfachen Zufluss-Bremse und ehrlichen Grenzen wird dein Lebensraum dauerhaft leichter.",
    paragraphs: [
      "In Little’s Law (L = λ · W, bei periodischem Reset alle T Tage L = λ · T / 2) gibt es neben der kürzeren Verweildauer eine zweite starke Stellschraube: die Ankunftsrate λ. Viele Haushalte entrümpeln einmal pro Jahr mühsam mehrere Kisten, lassen aber jede Woche Werbepost, Gratisbeigaben, Spontankäufe und unpassende Schnäppchen ungefiltert herein. Drei schlichte Regeln bremsen den Zufluss direkt an der Haustür: ein „Keine Werbung“-Hinweis am Briefkasten, eine 48-Stunden-Pause vor nicht notwendigen Käufen und das Prinzip Ein-Rein-Ein-Raus für volle Kategorien (Kleidung, Tassen, Kabel).",
      "Beim Aussortieren blockiert oft die Sunk-Cost-Falle: „Das Gerät war teuer, das kann ich nicht weggeben.“ Wirtschaftlich ist dieses Geld aber bereits ausgegeben — der Gegenstand zahlt dir nichts zurück, indem er Platz, Reinigungszeit und Aufmerksamkeit bindet. Sachliche Fragen lösen Schuldgefühle ab: Habe ich es in den letzten 12 Monaten genutzt? Passt es zu meinem heutigen Leben? Hält es den Alltag funktional — oder bindet es nur Pflegezeit?",
      "Gleichzeitig gehört eine faire, menschliche Grenze zu diesem Thema: Gelegentliche Überforderung kennt fast jeder Erwachsene. Wenn es dir jedoch anhaltend sehr schwerfällt, Dinge wegzugeben, und du deshalb etwa deine Küche, deinen Esstisch oder dein Bett kaum noch wie vorgesehen nutzen kannst, kannst du dir frühzeitig Unterstützung holen — lange bevor eine Wohnung gesundheitsgefährdend wird (APA). Deine Hausarztpraxis oder eine psychotherapeutische Sprechstunde ist dafür eine mögliche erste Anlaufstelle.",
    ],
    takeaway:
      "Bremse neuen Unrat vor dem Kauf (48-Stunden-Filter, Ein-Rein-Ein-Raus), entscheide nach heutigem Nutzen statt nach früherem Kaufpreis — und hole dir bei anhaltender Trennungsschwierigkeit frühzeitig Unterstützung.",
    figureId: "entruempeln-zufluss",
    quiz: {
      question:
        "Warum ist das Argument „Ich behalte die ungenutzte Küchenmaschine, weil sie 120 Euro gekostet hat“ ein typischer Denkfehler beim Entrümpeln?",
      answer:
        "Weil der Kaufpreis bereits bezahlt ist (Sunk Cost) und das ungenutzte Gerät weiter Platz und Aufmerksamkeit kostet, statt Geld zurückzuholen.",
      wrong: [
        "Weil jedes Küchengerät nach genau zwölf Monaten gesetzlich entsorgt werden muss.",
        "Weil gebrauchte Geräte im Schrank automatisch ihren ursprünglichen Neuwert behalten.",
      ],
      explanation:
        "Entscheidungen sollten auf heutigem und künftigem Nutzen beruhen, nicht auf unwiederbringlich vergangenen Kosten.",
    },
    workshop: {
      kind: "classify",
      title: "Entscheidungs- und Zufluss-Triage im Haushalt von Alex & Sam",
      instruction:
        "Ordne jede Situation der sinnvollsten Maßnahme zu: Behalten (fester Platz), Weitergeben/Entsorgen, Zufluss-Filter oder frühe Unterstützung ansprechen.",
      categories: [
        "Behalten (fester Platz)",
        "Weitergeben oder entsorgen",
        "Zufluss-Filter setzen",
        "Frühe Unterstützung erwägen",
      ],
      entries: [
        {
          text: "Eine gut sitzende Regenjacke, die Alex bei jedem nassen Arbeitsweg trägt.",
          target: 0,
          feedback:
            "Aktiver, regelmäßiger Nutzen — bleibt am festen Platz im Flur.",
        },
        {
          text: "Ein seit drei Jahren ungenutzter Sandwichmaker, der Platz im wichtigsten Küchenschrank blockiert, „weil er mal 45 Euro gekostet hat“.",
          target: 1,
          feedback:
            "Typische Sunk-Cost-Falle: Verschenken oder verkaufen schafft sofort Platz für täglich Genutztes.",
        },
        {
          text: "Sam sieht abends im Online-Shop eine günstige dritte Sporttasche im Angebot.",
          target: 2,
          feedback:
            "48-Stunden-Kaufpause und Ein-Rein-Ein-Raus verhindern neuen Überbestand schon vor der Haustür.",
        },
        {
          text: "Ein Bekannter berichtet, dass er trotz starkem Wunsch nichts wegwerfen kann und seine Küche wegen voller Stapel kaum noch nutzen kann.",
          target: 3,
          feedback:
            "Wenn Trennungsschwierigkeit die normale Raumnutzung einschränkt, ist frühzeitige professionelle Unterstützung (z. B. über die Hausarztpraxis) sinnvoll.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Flurschrank von Alex & Sam stapeln sich alte Kabel, vier leere Schuhkartons und zwei zu klein gewordene Jacken. Beschreibe, wie du den Schrank in 20 Minuten ohne Schuldgefühl sortierst und danach den neuen Zufluss bremst.",
        hints: [
          "Wende klare Kriterien an (heutiger Nutzen, Passform, Funktion).",
          "Entkräfte die Sunk-Cost-Falle bei den zu kleinen Jacken.",
          "Nenne eine konkrete Zufluss-Regel für die Zukunft (z. B. Ein-Rein-Ein-Raus).",
        ],
        model:
          "Ich teile den Inhalt in drei klare Gruppen: täglich Genutztes bleibt (mit festem Platz), intakte zu kleine Jacken gehen direkt in die Kleiderspende (ihr früherer Kaufpreis kommt durch Liegenlassen nicht zurück), defekte Kabel und überzählige Kartons werden entsorgt. Danach gilt für den Schrank die Regel Ein-Rein-Ein-Raus: Zieht eine neue Jacke ein, verlässt eine alte den Schrank, und vor Spontankäufen liegt eine 48-Stunden-Pause.",
        criteria: [
          "Du sortierst nach heutigem Nutzen statt nach vergangenen Kaufpreisen.",
          "Du benennst klare Zielwege (behalten, weitergeben, entsorgen).",
          "Du verankerst eine konkrete Zufluss-Bremse gegen erneutes Volllaufen.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Ein Familienmitglied sagt dir im Vertrauen: „Ich schäme mich, aber ich schaffe es seit Monaten nicht, Zeitungen und Verpackungen wegzugeben — an meinen Küchentisch komme ich kaum noch heran.“ Wie reagierst du respektvoll, sachlich und ohne Laien-Diagnose?",
        hints: [
          "Vermeide Vorwürfe, Druck oder ungefragtes „einfach alles wegwerfen“.",
          "Erkenne an, dass die eingeschränkte Nutzbarkeit der Küche ein ernstes Signal ist.",
          "Nenne eine niedrigschwellige erste Anlaufstelle (z. B. Hausarztpraxis).",
        ],
        model:
          "Ich reagiere ohne Bewertung oder Moralisieren und nehme die Scham raus: Es geht nicht um Faulheit, und niemand räumt einfach über deinen Kopf hinweg alles weg. Gleichzeitig spreche ich offen an, dass eine kaum noch nutzbare Küche ein wichtiges Zeichen ist, sich frühzeitig fachliche Unterstützung zu holen — ein erster, unverbindlicher Schritt kann ein Gespräch in der Hausarztpraxis sein, zu dem ich auf Wunsch begleiten kann.",
        criteria: [
          "Du reagierst wertschätzend, ohne Scham oder Zwang zu erzeugen.",
          "Du stellst keine eigene Diagnose, erkennst aber die Grenze von Aufräumtipps.",
          "Du benennst konkret eine niedrigschwellige Anlaufstelle (z. B. Hausarztpraxis).",
        ],
      },
    },
    sourceIds: ["apa-hoarding", "mcmains-kastner-2011"],
  },
];
