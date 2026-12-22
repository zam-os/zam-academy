import type { Lesson } from "../model/types";

export const LB3_LESSONS: readonly Lesson[] = [
  {
    id: "freies-spiel-weniger-spielzeug",
    lb: 3,
    title: "Freies Spiel, Risikospiel & Spielzeug-Reduktion („Weniger ist tiefer“)",
    subtitle: "Spielformen, Spielzeug-Rotation & Risiko sauber von versteckter Gefahr trennen",
    intro:
      "Kinder brauchen kein volles Kinderzimmer voller Blink-Spielzeug: Wenige offene Materialien und echtes freies Spiel stärken Kreativität, Problemlösen und Motorik weit tiefer.",
    paragraphs: [
      "Spielen ist kein bloßer Zeitvertreib, sondern die Hauptlernform der Kindheit (Yogman et al. 2018; BIÖG). Im kindlichen Alltag tragen vier offene Spielformen besonders breit: Bauen und Konstruieren (Bauklötze, Kartons, Naturmaterialien stärken Raumdenken und Geduld), Rollenspiel und Alltagsbeteiligung (Laden, Arztpraxis, Kochen trainieren Perspektivübernahme und Sprache), Kooperations- und Regelspiele (gemeinsame Aufgaben fördern Teamgeist und Frustrationstoleranz) sowie freies Bewegungsspiel draußen.",
      "Überfüllte Spielzeugkisten bewirken oft das Gegenteil von Ruhe: In einer viel beachteten kleinen Laborstudie mit 36 Kleinkindern beobachteten Dauch et al. (2018), dass Kinder mit 4 statt 16 verfügbaren Spielzeugen deutlich länger und fantasievoller mit dem einzelnen Gegenstand spielten. Auch wenn eine Laborstichprobe von n = 36 kein starres Dogma begründet, liefert sie eine einfache, kostenlose Praxishilfe: Spielzeug-Rotation. Zwei Drittel wandern in eine geschlossene Kiste im Schrank; nach zwei bis drei Wochen wirkt das „alte“ Spielzeug wie neu — bei weniger Aufräumstress und null Kosten.",
      "Draußen gehört auch maßvolles Risikospiel zur Entwicklung — etwa Balancieren auf einem Baumstamm, Klettern auf ein bekanntes Gerüst oder Versteckspielen im Park. Eine systematische Übersicht (Brussoni et al. 2015) fand überwiegend positive Zusammenhänge mit Bewegung und Sozialkompetenz, bewertete viele Einzelstudien nach GRADE jedoch als „sehr niedrige“ Evidenzqualität und rief zu stärkeren Studien auf. Für Eltern heißt die kluge Leitlinie: Risiko klar von versteckter Gefahr trennen! Ein sichtbarer Kletterast, bei dem das Kind seine Kraft selbst spürt, ist ein lernbares Risiko; eine ungesicherte Knopfzelle oder unbewachtes Wasser ist eine tödliche Gefahr.",
      "Besonders für Kleinkinder bis 3 Jahre zählt beim freien Erkunden zu Hause eine unsichtbare Sicherheitsgrenze: Knopfzellen-Batterien aus Fernbedienungen, Spieluhren, blinkenden Schuhen oder LED-Teelichtern können beim Verschlucken in der Speiseröhre innerhalb weniger Stunden lebensgefährliche Verätzungen auslösen — und auch Knopfzellen in Nase oder Ohr müssen sofort entfernt werden (BfR). Deshalb bleiben alle Batteriefächer verschraubt und Ersatzbatterien strikt außer Kinderreichweite.",
    ],
    takeaway:
      "Wenige offene Materialien, Spielzeug-Rotation und vielfältiges freies Spiel (Bauen, Rollenspiel, Kooperation, Bewegung) vertiefen das Spiel für 0 € — während Risiko beim Klettern klar von versteckten Gefahren wie Knopfzellen getrennt bleibt.",
    safetyNote: {
      title: "Stufe-1-Schutzregel: Knopfzellen-Batterien (BfR / ESPGHAN) & stilles Ertrinken (BAG)",
      body: "1. Knopfzellen-Batterien: Alle Batteriefächer fest verschrauben und Ersatz- sowie Altbatterien außer Reichweite aufbewahren. Schon beim bloßen Verdacht, dass ein Kind eine Knopfzelle verschluckt oder in Nase beziehungsweise Ohr gesteckt hat: sofort in die Kinderklinik oder Notaufnahme (BfR; bei Atemnot oder akuter Notlage Notruf 112) — niemals abwarten und kein Erbrechen auslösen (ESPGHAN / Mubarak et al. 2021)! 2. Stilles Ertrinken (BAG): Schon wenige Zentimeter Wasser (Planschbecken, Gartenteich, Regentonne, Bach) können lebensgefährlich sein; Kinder ertrinken lautlos — am Wasser gilt permanente Griffnähe, Schwimmflügel bieten keinen zuverlässigen Schutz.",
    },
    figureId: "play-depth-risk-hazard",
    quiz: {
      question:
        "Worin liegt der entscheidende Unterschied zwischen kalkuliertem Risikospiel und einer versteckten Gefahr im Kindesalter?",
      answer:
        "Beim Risikospiel erkennt das Kind die Herausforderung selbst und übt Einschätzung; versteckte Gefahren erkennt es nicht, Eltern müssen sie ausschließen.",
      wrong: [
        "Risikospiel bedeutet, Kinder draußen komplett unbeaufsichtigt zu lassen, damit sie durch schmerzhafte Unfälle lernen, versteckte Gefahren zu meiden.",
        "Jede Art von Klettern oder Balancieren ist genauso gefährlich wie verschluckbare Knopfzellen und sollte bis zur Einschulung konsequent verboten werden.",
      ],
      explanation:
        "Gute Begleitung schaltet unsichtbare Gefahren (Knopfzellen, Wasser ohne Griffnähe, lose Kleinteile) strikt aus und lässt bei sichtbaren motorischen Herausforderungen (z. B. Balancieren) altersgerechten Spielraum.",
    },
    workshop: {
      kind: "classify",
      title: "Risiko, versteckte Gefahr oder Spielzeug-Rotation?",
      instruction:
        "Ordne jede Szene aus der Nachbarschaft von Alex, Sam & Kim richtig ein.",
      categories: [
        "Sinnvolles Risikospiel (begleitet)",
        "Versteckte Gefahr (sofort sichern / handeln)",
        "Tieferes Spiel durch Reduktion / offenes Material",
      ],
      entries: [
        {
          text: "Noah (4 Jahre) balanciert auf einem niedrigen Baumstamm im Park; Kim steht entspannt in der Nähe und lässt ihn selbst Schritt für Schritt testen.",
          target: 0,
          feedback:
            "Sichtbare, einschätzbare Herausforderung mit ruhiger Präsenz — ideal für Körpergefühl und Mut.",
        },
        {
          text: "Mika (20 Monate) spielt mit einer alten Fernbedienung, deren Batteriefach-Deckel locker sitzt; eine Knopfzelle fehlt plötzlich.",
          target: 1,
          feedback:
            "Akuter medizinischer Notfall (BfR): Schon bei Verdacht auf eine verschluckte Knopfzelle sofort in die Kinderklinik oder 112 wählen!",
        },
        {
          text: "Alex packt zwei Drittel der Spielsachen in eine Kiste im Keller und lässt nur Holzbausteine, Tücher, zwei Fahrzeuge und Bilderbücher im Regal.",
          target: 2,
          feedback:
            "Spielzeug-Rotation senkt Reizüberflutung und verlängert oft das vertiefte Spiel — ganz ohne Neukauf.",
        },
        {
          text: "Im Garten steht nach einem Sommerregen ein 15 cm tiefes Planschbecken; Mika (2 Jahre) trägt Schwimmflügel, während die Erwachsenen kurz in die Küche gehen wollen.",
          target: 1,
          feedback:
            "Lebensgefahr (BAG): Schwimmflügel sind kein zuverlässiger Schutz vor Ertrinken — am Wasser gilt ausnahmslos permanente Griffnähe, Becken danach leeren!",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Wohnzimmer von Alex und Sam stapeln sich 30 Spielzeuge, trotzdem ruft Noah (4 Jahre) beim Besuch nach fünf Minuten „Mir ist langweilig!“. Erkläre das Phänomen und schlage eine einfache 0-€-Umstellung mit offenen Spielformen vor.",
        hints: [
          "Erkläre kurz den Zusammenhang zwischen Überangebot und kurzer Spielspanne (mit realistischer Einordnung von Dauch et al. 2018).",
          "Schlage die Spielzeug-Rotation vor.",
          "Nenne mindestens zwei offene Spielformen (z. B. Bauen, Rollenspiel, Kooperationsspiel) aus Alltagsmaterialien.",
        ],
        model:
          "Zu viele gleichzeitige Reize führen oft dazu, dass Kinder rasch von einem Teil zum nächsten springen, statt in eine Idee einzutauchen — eine kleine Laborstudie (Dauch et al. 2018, n = 36) liefert dafür eine gute Praxisanregung. Alex und Sam können zwei Drittel des Spielzeugs für drei Wochen in eine Kiste räumen und nur wenige offene Dinge stehen lassen, etwa Bauklötze, zwei Decken und leere Kartons. Daraus entstehen mit Noah sofort Bauen (Karton-Höhle) und Rollenspiel (Bäckerei oder Tierklinik) für 0 € — und das Aufräumen dauert am Abend nur zwei Minuten.",
        criteria: [
          "Erklärt Reizfülle vs. Spieltiefe nachvollziehbar und ohne starre Übertreibung.",
          "Schlägt Spielzeug-Rotation konkret vor.",
          "Nennt mindestens zwei offene Spielformen mit kostenfreien Materialien.",
        ],
      },
      2: {
        prompt:
          "Bei einem Besuch fällt auf, dass eine kleine Musik-Grußkarte mit Knopfzelle auf dem niedrigen Couchtisch liegt und das Fach nur zugeklebt ist — plötzlich fehlt die Batterie und Mika (18 Monate) hustet kurz. Beschreibe sofortige Reaktion und künftige Vorbeugung.",
        hints: [
          "Nenne die kompromisslose Sofortmaßnahme bei Verdacht (Kinderklinik / Notruf 112 — nicht abwarten).",
          "Erkläre kurz, warum Knopfzellen so schnell gefährlich werden (Verätzung der Speiseröhre durch Stromfluss).",
          "Formuliere zwei konkrete Vorbeugungsregeln für den Alltag zu Hause.",
        ],
        model:
          "Schon bei dem bloßen Verdacht auf eine verschluckte Knopfzelle darf nicht abgewartet werden: Sofort in die nächste Kinderklinik oder Notaufnahme fahren (BfR; bei akuter Notlage Notruf 112) und kein Erbrechen auslösen (ESPGHAN). Knopfzellen erzeugen in der feuchten Speiseröhre Strom und können das Gewebe binnen Stunden schwer verätzen — auch Knopfzellen in Nase oder Ohr gehören sofort in die Klinik. Künftig gehören Musik-Karten, LED-Teelichter, Waagen und Fernbedienungen ohne fest verschraubtes Fach sowie alle neuen und leeren Knopfzellen strikt in verschlossene, für Kinder unerreichbare Fächer.",
        criteria: [
          "Benennt sofortige Kinderklinik bzw. Notruf 112 ohne Abwarten bereits bei Verdacht.",
          "Erklärt den Gefahrenmechanismus (Verätzung binnen kurzer Zeit) zutreffend.",
          "Nennt konkrete, alltagstaugliche Präventionsregeln für Batterien und Geräte.",
        ],
      },
    },
    sourceIds: [
      "bioeg-spielen",
      "bioeg-spielen-1-3",
      "bioeg-spielen-3-6",
      "nzfh-spiele",
      "bfr-knopfzellen",
      "bag-ertrinken",
      "bag-schwimmhilfen",
      "bioeg-giftnotruf",
    ],
    studyCitations: [
      "Yogman, M., et al. (2018). Pediatrics, 142(3), e20182058.",
      "Dauch, C., et al. (2018). Infant Behavior and Development, 50, 78–87.",
      "Brussoni, M., et al. (2015). Int. J. Environ. Res. Public Health, 12(6), 6423–6454.",
      "Mubarak, A., et al. (2021). JPGN, 73(1), 129–136 (ESPGHAN Button Battery).",
    ],
  },
  {
    id: "dialogisches-vorlesen-sprache",
    lb: 3,
    title: "Dialogisches Vorlesen, Gesprächswechsel & frühe Lernfreude für 0 €",
    subtitle: "Wie 15 Minuten Bilderbuch-Dialog Sprache, Bindung und Fantasie stärken",
    intro:
      "Kaum ein Alltagsritual verbindet so wenig Aufwand und 0 € Kosten (Stadtbibliothek) mit so belastbarer Evidenz für Sprache, Nähe und frühe Lernfreude wie gemeinsames Vorlesen im Dialog.",
    paragraphs: [
      "Beim klassischen Vorlesen liest ein Erwachsener den Text vor und das Kind hört stumm zu. Beim dialogischen Vorlesen (Whitehurst et al. 1988) wird das Buch zum gemeinsamen Gespräch: Du stellst offene Fragen („Was denkst du, warum der Hund unter den Tisch schaut?“), greifst die Antwort des Kindes auf, erweiterst sie behutsam („Ja, er hat Angst vor dem Gewitter und sucht ein Versteck“) und verknüpfst sie mit dem eigenen Alltag. So bleibt das Kind aktiver Gesprächspartner statt bloßer Zuhörer.",
      "Die empirische Basis ist gut untersucht und lohnt einen nüchternen Blick: In der Meta-Analyse von Dowdall et al. (2020) über 19 randomisierte kontrollierte Studien (N = 2 594 Kinder von 1–6 Jahren) zeigten Vorlese-Interventionen konsistente, aber ausdrücklich kleine („small sized“) Vorteile für den expressiven (d = 0,41) und rezeptiven Wortschatz (d = 0,26) sowie einen großen Effekt auf die Vorlese-Kompetenz der Bezugspersonen (d = 1,01). Wichtig dabei: Bei Dowdall et al. (2020) hing das Kindesalter nicht mit der Effektgröße zusammen — entscheidend war die Dosis, denn bei sehr geringer Dosis war die Wirkung minimal. Ältere Analysen von Mol et al. (2008; d = 0,59 für expressiven Wortschatz bei k = 9, n = 322) hatten zwar kleinere Zusatzgewinne bei 4–5-Jährigen und Kindern mit Sprachrisiko beobachtet; zusammengenommen zählt vor allem verlässliche Regelmäßigkeit (ausreichende Dosis) im Alltag.",
      "Sprache wächst jedoch nicht nur am Buch, sondern in jedem wechselseitigen Gesprächswechsel im Alltag: Romeo et al. (2018) beobachteten per Hirnbildgebung bei 36 Kindern im Alter von 4 bis 6 Jahren einen Zusammenhang zwischen wechselseitigen Gesprächswechseln („Conversational Turns“) und sprachbezogener Hirnaktivierung — eine Korrelationsstudie, kein strenger Kausalbeweis, aber ein plausibler Hinweis auf den Wert echten Hin-und-her-Sprechens gegenüber bloßem passivem Berieseln. Gleichzeitig korrigierten Sperry et al. (2019) vereinfachte Defizit-Mythen über verschiedene Lebenslagen: Lebendige Sprache findet in vielen Formen, Dialekten und Mehrfach-Gesprächen im Familienumfeld statt.",
      "Für müde Eltern ist dialogisches Vorlesen ein Geschenk (Stiftung Lesen): Es kostet über die öffentliche Bücherei 0 €, funktioniert auf dem Sofa sogar bei sehr niedriger Eltern-Energie, beruhigt abends zuverlässig und stärkt ganz nebenbei Bindung und Lesefreude — auch in mehrsprachigen Familien, in denen Eltern am besten in der Sprache vorlesen und erzählen, in der sie sich selbst sicher und warm fühlen.",
    ],
    takeaway:
      "Dialogisches Vorlesen (offene Fragen, Aufgreifen, Nachfragen) und echte Alltagsgespräche fördern Wortschatz und Nähe mit starker RCT-Evidenz (Dowdall 2020) — kostenlos über die Bibliothek und selbst an müden Tagen machbar.",
    figureId: "dialogic-reading-loop",
    quiz: {
      question:
        "Was unterscheidet dialogisches Vorlesen (Whitehurst 1988; Dowdall 2020) vom reinen Ablesen eines Bilderbuchtexts?",
      answer:
        "Offene Fragen zum Bild, echtes Zuhören, sprachliches Aufgreifen und Weiterdenken machen das Kind zum aktiven Gesprächspartner.",
      wrong: [
        "Möglichst viele Seiten pro Abend ohne Unterbrechung vorzulesen und Rückfragen des Kindes erst ganz am Ende der Geschichte zuzulassen.",
        "Das Kind nach jeder Seite Vokabeln abzufragen und jeden Grammatikfehler sofort streng zu korrigieren, damit er sich nicht einprägt.",
      ],
      explanation:
        "Gerade das wechselseitige Hin-und-her-Sprechen (Conversational Turns, Romeo 2018) und das freundliche Erweitern kindlicher Äußerungen tragen die Sprachwirkung und halten die Freude am Buch lebendig.",
    },
    workshop: {
      kind: "timeline",
      title: "Den 4-Schritte-Kreislauf beim dialogischen Vorlesen ordnen",
      instruction:
        "Bringe die vier Schritte eines entspannten Bilderbuch-Dialogs (PEER-Prinzip nach Whitehurst) in eine sinnvolle Reihenfolge.",
      entries: [
        {
          text: "Offenen Impuls setzen: „Schau mal auf das Bild — was macht die kleine Katze da wohl gerade?“",
          target: 0,
          feedback:
            "Ein offener W-Impuls (Prompt) lädt das Kind ein, selbst zu beobachten und zu sprechen.",
        },
        {
          text: "Zuhören und die Idee des Kindes wertschätzend aufnehmen („Aha, du denkst, sie sucht ihre Mama!“).",
          target: 1,
          feedback:
            "Bestätigendes Aufgreifen (Evaluate) zeigt dem Kind, dass sein Gedanke zählt.",
        },
        {
          text: "Sprachlich sanft erweitern: „Genau, sie schaut neugierig hinter die rote Gießkanne, ob ihre Mama dort schläft.“",
          target: 2,
          feedback:
            "Das beiläufige Erweitern (Expand) liefert neue Wörter und Satzmuster ganz ohne Korrektur-Druck.",
        },
        {
          text: "Zum eigenen Aufgreifen einladen: „Magst du noch mal zeigen und sagen, was die neugierige Katze hinter der roten Gießkanne macht?“",
          target: 3,
          feedback:
            "Der Schritt Wiederholen/Aufgreifen (Repeat) lädt das Kind ein, das neue Wort selbst zu nutzen (Übertragen ins eigene Leben / Distancing nutzt Whitehurst separat zum Start einer neuen Frage-Runde).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim ist abends erschöpft und denkt: „Ich bin keine gute Vorleserin, und ständig neue Kinderbücher sind mir zu teuer.“ Erkläre Kim konkret, wie dialogisches Vorlesen für 0 € auch an müden Abenden gelingt.",
        hints: [
          "Nenne die kostenlose Quelle (Stadt- oder Gemeindebibliothek, oft beitragsfrei für Kinder).",
          "Beschreibe kurz zwei Bausteine des dialogischen Vorlesens (offene Frage + Aufgreifen/Erweitern).",
          "Ordne den Zeitaufwand realistisch ein (z. B. 10–15 Minuten ruhig auf dem Sofa).",
        ],
        model:
          "Für gutes Vorlesen braucht es weder schauspielerisches Talent noch gekaufte Bücher: In fast jeder Stadt- oder Gemeindebibliothek leihen Kinder Bilderbücher kostenlos aus. Schon 10 bis 15 Minuten abends auf dem Sofa reichen — selbst wenn Kim müde ist. Statt perfekt vorzutragen, stellt sie ein oder zwei offene Fragen zum Bild („Was könnte gleich passieren?“), hört Noah zu und greift seine Antwort mit einem neuen Wort auf. Die Forschung (Dowdall et al. 2020, 19 RCTs) zeigt bei regelmäßiger Dosis positive Effekte auf Wortschatz und Vorlese-Kompetenz der Bezugspersonen — und als fester Teil einer Abendroutine (Mindell et al. 2015) hilft Vorlesen zusätzlich beim ruhigen Herunterfahren.",
        criteria: [
          "Zeigt einen konkreten 0-€-Zugang über die Bibliothek oder vorhandene Bücher.",
          "Beschreibt offene Fragen und wertschätzendes Aufgreifen/Erweitern konkret.",
          "Entlastet Kim realistisch bei niedriger Abendenergie.",
        ],
      },
      2: {
        prompt:
          "Beim Vorlesen deutet Mika (2 Jahre) auf ein Feuerwehrauto und sagt: „Tatütata! Groß!“ Formuliere zwei mögliche Reaktionen im Sinne dialogischen Vorlesens und begründe anhand von Romeo et al. (2018), warum das Hin-und-her-Sprechen wirksamer ist als stummes Weiterlesen.",
        hints: [
          "Formuliere eine direkte sprachliche Erweiterung ohne schulmeisterliches Verbessern.",
          "Stelle eine einfache, altersgerechte Anschlussfrage für ein 2-jähriges Kind.",
          "Begründe die Wirkung über wechselseitige Gesprächswechsel (Conversational Turns).",
        ],
        model:
          "Eine passende Antwort wäre: „Ja, genau — das große rote Feuerwehrauto fährt ganz schnell mit Blaulicht! Wohin fährt es wohl?“ Wenn Mika auf ein Haus zeigt, kann der Erwachsene anknüpfen: „Oh, da ist Rauch — die Feuerwehrleute spritzen Wasser!“ In einer Hirnbildgebungsstudie mit 36 Kindern (4–6 Jahre) beobachteten Romeo et al. (2018) einen positiven Zusammenhang zwischen solchen wechselseitigen Gesprächswechseln und sprachbezogener Hirnaktivierung — zwar kein strenger Kausalbeweis für Zweijährige, aber ein guter Grund, im Dialog aktiv auf kindliche Worte einzugehen statt nur stumm weiterzulesen.",
        criteria: [
          "Enthält eine natürliche sprachliche Erweiterung ohne Korrekturdruck.",
          "Setzt eine altersgerechte, offene Anschlussfrage für ein 2-jähriges Kind.",
          "Erklärt den Mehrwert wechselseitiger Gesprächswechsel (Romeo et al. 2018) verständlich.",
        ],
      },
    },
    sourceIds: [
      "stiftung-lesen-monitor",
      "stiftung-lesen-gruende",
      "bioeg-spielen-1-3",
      "nzfh-spiele",
    ],
    studyCitations: [
      "Whitehurst, G. J., et al. (1988). Developmental Psychology, 24(4), 552–559.",
      "Mol, S. E., et al. (2008). Early Education and Development, 19(1), 7–26.",
      "Dowdall, N., et al. (2020). Child Development, 91(2), e383–e399.",
      "Romeo, R. R., et al. (2018). Psychological Science, 29(5), 700–710.",
      "Sperry, D. E., et al. (2019). Child Development, 90(4), 1303–1318.",
    ],
  },
  {
    id: "bewegung-natur-null-euro",
    lb: 3,
    title: "Bewegung (BIÖG & WHO altersgenau), Natur & 0-€-Freizeit-Repertoire",
    subtitle: "Exakte Altersstufen (inkl. < 1 J. Bauchlage) & kostenfreie Natur-Ideen — inkl. Hauptlabor 3",
    intro:
      "Kinder brauchen täglich reichlich freie Bewegung — aber keine teuren Freizeitparks. Wer die altersgenauen Richtwerte von BIÖG und WHO kennt, gestaltet lebendige 0-€-Tage bei jedem Wetter.",
    paragraphs: [
      "Die Empfehlungen von BIÖG (Deutschland) und WHO sind erstaunlich klar, unterscheiden sich aber genau nach Lebensalter und trennen Gesamtbewegung von mittlerer bis hoher Intensität (MVPA — also Spielen, bei dem Kinder leicht außer Atem kommen). Für Säuglinge unter 1 Jahr gilt ausdrücklich KEIN 180-Minuten-Ziel: Die WHO (2019) empfiehlt mehrmals täglich aktive Bodenzeit — und für noch nicht mobile Babys darunter mindestens 30 Minuten wache Bauchlage („Tummy Time“) über den Tag verteilt (zum Schlafen bleibt natürlich immer die Rückenlage!) — sowie möglichst wenig langes Sitzen in Wippen oder Kinderwagen. Das BIÖG nennt für 0–3 Jahre bewusst keine feste Minutenzahl, sondern rät zu so viel freier Bewegung wie möglich.",
      "Ab dem ersten Geburtstag steigen die Umfänge: Für 1–2 Jahre empfiehlt die WHO mindestens 180 Minuten Gesamtbewegung verschiedener Intensitäten pro Tag; für 3–4 Jahre mindestens 180 Minuten Gesamtbewegung, davon mindestens 60 Minuten MVPA. Das BIÖG bündelt 4–6 Jahre auf mindestens 180 Minuten tägliche Alltags- und Spielbewegung. Ab dem Grundschulalter greifen engere Intensitätsziele: Die WHO (2020) empfiehlt für 5–17 Jahre im Durchschnitt mindestens 60 Minuten MVPA pro Tag (inkl. Muskel- und Knochenstärkung an mindestens 3 Tagen pro Woche); das BIÖG empfiehlt für 7–18 Jahre mindestens 90 Minuten tägliche Bewegung, davon mindestens 30 Minuten anstrengend (Pfeifer & Rütten 2017).",
      "Draußen im Park, im Wald oder auf dem Nachbarschafts-Spielplatz entstehen diese Bewegungszeiten fast von selbst — und das für 0 €. Eine systematische Übersicht zu Naturkontakten bei Kindern und Jugendlichen (Tillmann et al. 2018) fand bei etwa der Hälfte der ausgewerteten Befunde signifikant positive Zusammenhänge mit dem Wohlbefinden, während fast die Hälfte nicht signifikant blieb und überwiegend Querschnittstudien vorlagen — die Evidenz ist also begrenzt, aber alltagspraktisch ermutigend. Besonders entlastend für erschöpfte Eltern ist der Mehr-Familien-Effekt: Treffen sich Alex, Sam und Nachbarin Kim am Samstagnachmittag im Park oder bei Regen zur Pfützen-Expedition, kommen Mika, Noah und Lina spielerisch in Bewegung, während die Erwachsenen sich am Rand unterhalten können — ganz ohne teure Eintrittspreise.",
      "Bei allen Aktivitäten draußen am Wasser — Bach, Parkteich, Planschbecken oder Regentonne — gilt ausnahmslos eine kompromisslose Schutzregel der BAG Mehr Sicherheit für Kinder: Ertrinken geschieht bei Kindern lautlos und binnen Sekunden, schon wenige Zentimeter Wasser genügen. Schwimmflügel und aufblasbare Auftriebshilfen bieten keinen zuverlässigen Schutz vor Ertrinken — und selbst wenn frühe Schwimmkurse das Risiko ab dem Kita-Alter senken können (Brenner et al. 2009), ersetzen weder Kurs noch Auftriebshilfe die permanente Griffnähe und eine eindeutig benannte Aufsichtsperson.",
    ],
    takeaway:
      "Bewegungsempfehlungen immer altersgenau und getrennt nach Gesamtbewegung vs. MVPA lesen (WHO < 1 J., noch nicht mobil: ≥ 30 Min. wache Bauchlage; 1–4 J.: ≥ 180 Min.; ab 5 J.: Ø ≥ 60 Min. MVPA; BIÖG 0–3 J. so viel wie möglich, 4–6 J. ≥ 180 Min., 7–18 J. ≥ 90 Min. davon 30 Min. anstrengend) — am leichtesten erfüllbar durch 0-€-Natur- und Mehr-Familien-Spiele.",
    safetyNote: {
      title: "Stufe-1-Schutzregel: Stilles Ertrinken (BAG) & Knopfzellen (BfR / ESPGHAN)",
      body: "1. Stilles Ertrinken (BAG Mehr Sicherheit für Kinder): Kinder ertrinken lautlos — ohne Rufen und Planschen — oft schon in wenigen Zentimetern Wasser (Planschbecken, Teich, Bach, Regentonne). Am Wasser gilt permanente Griffnähe und eine eindeutig benannte Aufsichtsperson („Du schaust jetzt, ich koche“). Schwimmflügel und Schwimmreifen bieten keinen zuverlässigen Schutz! 2. Knopfzellen: Auch bei Outdoor- oder Taschenlampen-Spielen Batteriefächer verschraubt halten; schon bei Verdacht auf Verschlucken oder Knopfzellen in Nase/Ohr sofort Kinderklinik oder Notaufnahme (BfR; bei akuter Notlage 112, kein Erbrechen auslösen laut ESPGHAN).",
    },
    figureId: "movement-age-ladder",
    lab: "play-leisure",
    quiz: {
      question:
        "Welche Bewegungs-Empfehlung gilt laut WHO (2019) für einen gesunden, noch nicht mobilen Säugling im Alter von 6 Monaten (< 1 Jahr)?",
      answer:
        "Mehrmals täglich freie Bodenbewegung, davon mindestens 30 Minuten wache Bauchlage (Tummy Time) über den Tag verteilt.",
      wrong: [
        "Mindestens 180 Minuten Gesamtbewegung pro Tag, davon 60 Minuten mit hoher Herzfrequenz, verteilt auf mehrere aktive Phasen.",
        "Babys unter 1 Jahr sollten möglichst selten auf den Bauch gelegt werden — auch im wachen Zustand und unter Aufsicht nicht.",
      ],
      explanation:
        "Die WHO trennt Säuglinge (< 1 J.: ≥ 30 Min. wache Bauchlage) sauber von 1–4-Jährigen (≥ 180 Min.); das 180-Minuten-Ziel beginnt also erst ab 1 Jahr. Zum Schlafen bleibt natürlich immer die Rückenlage, im wachen Zustand trainiert die beaufsichtigte Bauchlage Nacken, Rumpf und Motorik.",
    },
    workshop: {
      kind: "classify",
      title: "BIÖG & WHO altersgenau zuordnen",
      instruction:
        "Ordne jede Aussage dem exakten Alter zu, für das sie nach WHO bzw. BIÖG zutrifft.",
      categories: [
        "Säugling (6 Monate · < 1 J.)",
        "Kita-Kind (4 Jahre)",
        "Grundschulkind (7–9 Jahre)",
      ],
      entries: [
        {
          text: "Mehrmals täglich aktive Bodenzeit, davon mindestens 30 Min. wache Bauchlage über den Tag verteilt (WHO 2019).",
          target: 0,
          feedback:
            "Die wache Bauchlage („Tummy Time“) stärkt noch nicht mobile Säuglinge unter 1 Jahr; 180 Min. gelten erst ab 1 Jahr.",
        },
        {
          text: "Mindestens 180 Min. Gesamtbewegung am Tag (BIÖG 4–6 J. & WHO 3–4 J.), davon mindestens 60 Min. mittlere bis hohe Intensität (WHO).",
          target: 1,
          feedback:
            "Exakt für 4 Jahre decken sich die 180 Min. Gesamtbewegung bei BIÖG und WHO — plus 60 Min. MVPA bei der WHO.",
        },
        {
          text: "Mindestens 90 Min. tägliche Bewegung, davon 30 Min. anstrengend (BIÖG 7–18 J.) und Ø mindestens 60 Min. MVPA (WHO 5–17 J.).",
          target: 2,
          feedback:
            "Im Grundschulalter zählt neben Gesamtbewegung vor allem spürbar aktive, außer-Atem-bringende Spielzeit plus 3×/Woche Kraft & Knochen.",
        },
        {
          text: "Möglichst nicht länger als eine Stunde am Stück im Kinderwagen, Hochstuhl oder in der Babywippe fixiert sitzen (WHO < 1 J.).",
          target: 0,
          feedback:
            "Auch für Babys gilt: kurze Transportzeiten sind normal, aber freie Deckenzeit am Boden schlägt langes Fixieren.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Am verregneten Samstag sind Alex und Sam müde und überlegen, für 60 € in einen lauten Indoor-Spielpark zu fahren, damit Lina (7 Jahre) und Noah (4 Jahre, zu Besuch) sich bewegen. Entwickle einen kostenfreien Alternativplan, der beide Altersstufen nach BIÖG/WHO abdeckt.",
        hints: [
          "Nenne die unterschiedlichen Bewegungsziele für 4 Jahre (180 Min., davon 60 Min. MVPA) und 7 Jahre (90 Min., davon 30 Min. anstrengend / WHO 60 Min. MVPA).",
          "Nutze Wetterkleidung oder einen Wohnzimmer-Bewegungsparcours kombiniert mit einem Kooperationsspiel.",
          "Zeige, wie mehrere Familien (Alex, Sam & Kim) die Eltern-Energie schonen.",
        ],
        model:
          "Statt 60 € und Dauerlärm planen Alex, Sam und Kim einen 0-€-Regentag in zwei Blöcken: Vormittags geht es 60 Minuten mit Matschhosen zur Pfützen- und Waldschatz-Expedition mit kleinem Team-Staffellauf — dabei sammeln Noah (4 Jahre) und Lina (7 Jahre) spielend den Großteil ihrer MVPA-Zeit (WHO ≥ 60 Min. bzw. BIÖG 30 Min. anstrengend). Nachmittags bauen die Kinder drinnen eine Kissen- und Karton-Landschaft für Rollenspiel und Bewegung, bis Noah auf seine 180 Min. und Lina locker auf über 90 Min. kommt — während die Erwachsenen sich bei Kaffee abwechseln und Kosten sowie Überreizung niedrig bleiben.",
        criteria: [
          "Trennt die Bewegungsziele für 4 Jahre und 7 Jahre altersgenau (inkl. Gesamtbewegung vs. MVPA).",
          "Schlägt konkrete 0-€-Bausteine für Regenwetter vor.",
          "Bezieht Entlastung der Eltern durch Zusammenarbeit / ruhigen Rahmen ein.",
        ],
      },
      2: {
        prompt:
          "Bei einem Sommerpicknick mit drei Familien spielen vier Kinder (2 bis 7 Jahre) neben einem flachen Parkbach; der 2-jährige Mika trägt Schwimmflügel. Formuliere eine klare, freundliche Sicherheitsabsprache für die Erwachsenen.",
        hints: [
          "Erkläre kurz, warum flaches Wasser und Schwimmflügel eine trügerische Sicherheit erzeugen (BAG).",
          "Lege eine eindeutige Aufsichtszuständigkeit mit Griffnähe fest (keine geteilte „Irgendwer schaut schon“-Lücke).",
          "Nenne eine konkrete Regel für den Wechsel der Aufsichtsperson.",
        ],
        model:
          "Flaches Wasser und Schwimmflügel wirken harmlos, sind aber eine gefährliche Täuschung: Kinder ertrinken lautlos in wenigen Zentimetern Wasser, und Schwimmflügel bieten keinen zuverlässigen Schutz (BAG). Wenn drei Familien gemeinsam picknicken, entsteht sonst schnell die Lücke, dass jede Person glaubt, jemand anderes schaue hin. Deshalb vereinbaren die Erwachsenen eine feste, sichtbare Staffelübergabe: Immer genau eine Person bleibt in direkter Griffnähe zu Mika am Bach (z. B. je 20 Minuten ohne Smartphone) und übergibt erst nach ausdrücklichem „Ich übernehme jetzt!“ an die nächste Person.",
        criteria: [
          "Benennt stilles Ertrinken in flachem Wasser und fehlende Schutzwirkung von Schwimmflügeln.",
          "Vermeidet Verantwortungsdiffusion durch eindeutige Einzelzuständigkeit in Griffnähe.",
          "Regelt eine klare, ausdrückliche Übergabe zwischen den Erwachsenen.",
        ],
      },
    },
    sourceIds: [
      "who-under-5",
      "who-under-5-news",
      "who-2020",
      "who-fact-sheet",
      "bioeg-bewegung",
      "bioeg-bewegungsideen",
      "bag-ertrinken",
      "bag-schwimmhilfen",
      "bfr-knopfzellen",
    ],
    studyCitations: [
      "Pfeifer, K., & Rütten, A. (2017). Das Gesundheitswesen, 79(S 01), S2–S3.",
      "Tillmann, S., et al. (2018). J. Epidemiol. Community Health, 72(10), 958–966.",
      "Brenner, R. A., et al. (2009). Arch. Pediatr. Adolesc. Med., 163(3), 203–210.",
    ],
  },
  {
    id: "spielimpuls-ohne-animateur",
    lb: 3,
    title: "Spiel begleiten ohne Dauer-Animation & Konsum-Events durchschauen",
    subtitle: "Kurze 5-Minuten-Impulse, produktive Langeweile & entspannte Wochenenden",
    intro:
      "Viele erschöpfte Eltern glauben, sie müssten ihre Kinder ständig bespaßen oder teure Wochenend-Events buchen. Dabei ersticken Dauer-Animation und Reizüberflutung oft genau das freie Spiel.",
    paragraphs: [
      "In einem bekannten klinischen Bericht der American Academy of Pediatrics warnte Ginsburg (2007) vor dem Trend zu durchgetakteten, konsumorientierten Kindheits-Programmen — und Yogman et al. (2018) unterstrichen erneut, wie entscheidend unstrukturierte Spielzeit für Eigeninitiative, Stressregulation und familiäre Wärme ist. Ein teures Wochenend-Event mit Anfahrt, Parkplatzsuche, Lärmpegel, Warteschlangen und teurer Gastronomie kostet nicht nur 50 bis 100 €, sondern endet erstaunlich oft in überreizten Kindern und erschöpften Eltern.",
      "Die befreiende Alternative heißt: Rahmen halten statt Dauer-Animateur sein. Kinder brauchen keine 120 Minuten Eltern-Bespaßung, sondern häufig nur einen kurzen, warmen 5-Minuten-Spielimpuls („Wollen wir den Start der Kugelbahn zusammen festkleben — und danach baust du weiter, während ich kurz Kaffee trinke?“). Gerade bei Bauen, Rollenspiel oder Kooperationsspielen unter Geschwistern und Nachbarskindern gelingt der Übergang ins eigene Spiel viel leichter, wenn Erwachsene präsent im Raum sind, aber nicht jeden Spielzug diktieren.",
      "Selbst der gefürchtete Satz „Mir ist langweilig!“ ist kein pädagogischer Notfall. Nach einer kurzen, manchmal zähen Übergangsphase von 10 bis 15 Minuten wird Langeweile zum kreativen Motor: Kinder erfinden eigene Regeln, bauen aus Kartons eine Poststation oder malen Schatzkarten für die Wohnung. Wer sofort mit Programm oder dem Tablet einspringt, nimmt dem Kind genau die Erfahrung, eine eigene Idee entstehen zu lassen.",
      "Das entlastet Eltern doppelt: Du gewinnst echte Verschnaufpausen im selben Raum (lesen, durchatmen, Essen vorbereiten), ohne ein schlechtes Gewissen haben zu müssen — und hältst gleichzeitig die klaren Bildschirmzeit-Leitplanken der AWMF-S2k-Leitlinie 027-075 mühelos ein, weil Langeweile nicht automatisch zum Handy führt.",
    ],
    takeaway:
      "Eltern sind keine Freizeit-Animateure: Ein ruhiger Rahmen, kurze 5-Minuten-Impulse und ausgehaltene Langeweile schlagen teure Konsum-Events für Kindesentwicklung, Familienbudget und Eltern-Energie.",
    safetyNote: {
      title: "Stufe-1-Schutzregel: AWMF-S2k-Bildschirmzeit-Anker bei Langeweile (027-075)",
      body: "Wenn Langeweile aufkommt, ist das Smartphone kein Pausenknopf: Laut AWMF-S2k-Leitlinie 027-075 (medienleitlinie.de) gelten unter 3 Jahren 0 Min. Bildschirmzeit, 3–6 Jahre höchstens 30 Min. begleitet an einzelnen Tagen, 6–9 Jahre höchstens 30–45 Min. an einzelnen Tagen ohne freien Internetzugang und ohne eigene Spielkonsole sowie 9–12 Jahre höchstens 45–60 Min. täglich beaufsichtigt. Bildschirme niemals zur Beruhigung, gegen Langeweile im Vorbeigehen, als Belohnung oder als Bestrafung einsetzen — analoge 5-Minuten-Impulse und Langeweile-Übergänge wirken nachhaltiger.",
    },
    figureId: "event-vs-microadventure",
    quiz: {
      question:
        "Warum ist ein kurzer 5-Minuten-Spielimpuls mit anschließendem Rückzug oft hilfreicher als ständige Eltern-Animation oder ein teures Konsum-Event?",
      answer:
        "Er gibt Sicherheit für den Einstieg, lässt danach Raum für eigene Spielideen, vermeidet Überreizung und schont Budget sowie Eltern-Energie.",
      wrong: [
        "Weil Kinder ab drei Jahren gar keine gemeinsame Zeit mit Eltern mehr brauchen und am besten den ganzen Nachmittag allein im Zimmer bleiben.",
        "Weil teure Freizeitparks nur deshalb problematisch sind, weil sie zu wenig Bildschirmzeit bieten und Kinder sich dort zu viel bewegen.",
      ],
      explanation:
        "Verbindung und Autonomie gehören zusammen: Kurze, ungeteilte Start-Aufmerksamkeit stillt das Bedürfnis nach Nähe; danach übernimmt das Kind im freien Spiel die Regie (Ginsburg 2007; Yogman 2018).",
    },
    workshop: {
      kind: "classify",
      title: "Wochenend-Entscheidungen durchschauen",
      instruction:
        "Ordne jede Idee der passenden Kategorie zu: 0-€-Spielimpuls, hilfreiches Aushalten von Langeweile oder typische Event-/Überreizungsfalle.",
      categories: [
        "Starker 0-€-Spielimpuls",
        "Produktive Langeweile zulassen",
        "Event-, Konsum- oder Bildschirmfalle",
      ],
      entries: [
        {
          text: "Alex baut mit Lina (7 Jahre) 5 Minuten lang das erste Fundament einer Deckenburg, sagt „Jetzt bin ich gespannt, wie der Eingang wird“ und trinkt in Sichtweite seinen Tee.",
          target: 0,
          feedback:
            "Kurze warme Verbindung am Start plus echtes Zutrauen — maximale Spieltiefe bei minimalem Energieverbrauch.",
        },
        {
          text: "Noah (4 Jahre) seufzt „Mir ist langweilig!“; Kim antwortet freundlich: „Hm, blödes Gefühl. In der Kiste liegen Kreide, Kartons und deine Tiere — mal sehen, was dir einfällt.“",
          target: 1,
          feedback:
            "Gefühl annehmen, ohne sofort zu animieren oder das Tablet zu reichen — nach wenigen Minuten startet meist eigenes Spiel.",
        },
        {
          text: "Obwohl alle nach einer anstrengenden Arbeitswoche müde sind, buchen die Eltern aus schlechtem Gewissen drei Programmpunkte an einem Wochenende (Freizeitpark, Kinderkino, Shoppingcenter).",
          target: 2,
          feedback:
            "Zu viel Programm bei leeren Akkus erzeugt fast sicher Reizüberflutung, Streit und unnötige Kosten.",
        },
        {
          text: "Beim kleinsten Warten im Alltag wandert automatisch das Smartphone in die Hände eines Zweijährigen.",
          target: 2,
          feedback:
            "Widerspricht AWMF S2k 027-075 (< 3 J.: 0 Min., keine Bildschirme zur Beruhigung) und nimmt Gelegenheiten zum Beobachten und Sprechen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam hat sonntags oft ein schlechtes Gewissen, weil befreundete Familien auf Fotos ständig Ausflüge in teure Erlebniswelten zeigen, während Sam nach der Arbeitswoche einfach erschöpft ist. Formuliere eine fundierte, entlastende Einordnung.",
        hints: [
          "Vergleiche kurz die Wirkung von teuren Konsum-Events (Überreizung, Kosten, Stress) mit 0-€-Mikroabenteuern.",
          "Erkläre das Prinzip „5-Minuten-Impuls statt Dauer-Animation“.",
          "Nenne ein konkretes 0-€-Sonntagsbeispiel für Mika (2 Jahre) und Lina (7 Jahre).",
        ],
        model:
          "Hochglanz-Ausflugsfotos zeigen nie die übermüdete Heimfahrt oder das strapazierte Budget. Kinderärztliche Empfehlungen (Ginsburg 2007; Yogman et al. 2018) betonen, dass Kinder vor allem entspannte, ansprechbare Eltern und Raum für eigenes Spiel brauchen — keine Dauer-Events. Schon ein ruhiger Sonntag mit einem 5-Minuten-Impuls (z. B. morgens eine Karton-Poststation starten, nachmittags eine Stunde mit Nachbarin Kim im Park oder in der Bibliothek) gibt Lina und Mika mehr echte Verbindung und Spieltiefe für 0 €, während Sam neue Kraft tanken kann.",
        criteria: [
          "Entkräftet den Event-Vergleich sachlich über Überreizung, Kosten und echte Kinderbedürfnisse.",
          "Integriert das Prinzip des kurzen Spielimpulses statt Dauer-Animation.",
          "Nennt ein alltagsnahes 0-€-Beispiel für den Sonntag.",
        ],
      },
      2: {
        prompt:
          "Lina (7 Jahre) ruft am verregneten Nachmittag nach zehn Minuten „Mir ist langweilig, darf ich jetzt sofort eine Stunde Videos schauen?“. Wie kann Alex freundlich bleiben, die AWMF-S2k-Regel schützen und den Übergang ins eigene Spiel ermöglichen?",
        hints: [
          "Wende die AWMF-S2k-Regel für 6–9 Jahre an (höchstens 30–45 Min. an einzelnen Tagen, keine Bildschirme als spontaner Langeweile-Stopper).",
          "Nimm das Gefühl kurz an, ohne in Dauer-Animation zu verfallen.",
          "Biete einen kleinen analogen Start-Impuls oder Wahlraum aus Bauen, Rollenspiel oder Vorlesen an.",
        ],
        model:
          "Alex nimmt das Gefühl kurz ernst, ohne den Bildschirm als Sofort-Lösung einzusetzen: „Ja, Regen-Nachmittage fühlen sich manchmal zäh an. Die Bildschirmzeit bleibt bei unserer abgemachten halben Stunde später — jetzt schauen wir erst mal, worauf du Lust hast.“ Statt Lina zwei Stunden zu unterhalten, bietet Alex einen 5-Minuten-Impuls an: „Wollen wir kurz zwei Ideen anstoßen — eine Schatzkarte für die Wohnung oder ein Laden-Spiel mit Mika — und dann legst du selbst los?“ So bleiben die AWMF-S2k-Grenzen stabil und Lina erlebt, dass Langeweile eigene Kreativität weckt.",
        criteria: [
          "Hält die AWMF-S2k-Leitlinie für 6–9 Jahre (kein spontaner Beruhigungs-/Langeweile-Bildschirm, höchstens 30–45 Min. an einzelnen Tagen) klar ein.",
          "Reagiert empathisch, ohne in komplette Eltern-Animation zu rutschen.",
          "Setzt einen konkreten, kurzen analogen Spielimpuls.",
        ],
      },
    },
    sourceIds: [
      "bioeg-spielen",
      "bioeg-spielen-3-6",
      "awmf-medien-ueberblick",
      "awmf-medien-detail",
      "bioeg-medien-dauer",
    ],
    studyCitations: [
      "Ginsburg, K. R. (2007). Pediatrics, 119(1), 182–191.",
      "Yogman, M., et al. (2018). Pediatrics, 142(3), e20182058.",
    ],
  },
];
