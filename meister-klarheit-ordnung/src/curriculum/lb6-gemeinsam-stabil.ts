import type { Lesson } from "../model/types";

export const LB6_LESSONS: readonly Lesson[] = [
  {
    id: "mental-load-sichtbar",
    lb: 6,
    title: "Unsichtbaren Mental Load erkennen und ausfallsicher teilen",
    subtitle: "4 Phasen nach Daminger · Ganze Ketten statt Zuruf · Ausfall-Stresstest",
    intro:
      "Auch wenn zwei Erwachsene im Haushalt gleich viele Stunden putzen oder einkaufen, kann eine Person dauerhaft erschöpft sein — weil sie im Kopf an alles denkt, vorausplant und nachhakt. Erst wenn die unsichtbaren Phasen sichtbar werden, lässt sich Verantwortung wirklich teilen.",
    paragraphs: [
      "Unbezahlte Haushalts- und Sorgearbeit beansprucht im Alltag enorme Zeit: Laut der revidierten Zeitverwendungserhebung des Statistischen Bundesamtes (Destatis, ZVE 2022, Stand 6. Juni 2025) leisten Personen ab 18 Jahren in Deutschland im Schnitt knapp 25 Stunden pro Woche unbezahlte Arbeit (24 Stunden 58 Minuten gesamt; Frauen 29:18 Stunden, Männer 20:26 Stunden) — darunter Küche, Putzen/Waschen, Einkaufen/Haushaltsorganisation und Betreuung. Ein erheblicher Teil dieser Arbeit ist jedoch gar nicht sichtbar, weil er im Kopf stattfindet.",
      "Die Soziologin Allison Daminger (2019; qualitative Interviews mit 35 Paaren / 70 Personen) zerlegte diese kognitive Hausarbeit („Mental Load“) in vier klar unterscheidbare Phasen: 1. Antizipieren (Bedarf frühzeitig kommen sehen, z. B. Waschmittel wird bald leer oder Impftermin steht an), 2. Identifizieren (Optionen und Lösungen suchen), 3. Entscheiden (auswählen) und 4. Überwachen (nachhalten, ob es erledigt wurde). Neuere Querschnittsdaten trennen diese kognitive Planungsarbeit empirisch von der rein physischen Ausführung und zeigen deutliche Zusammenhänge mit erlebtem Stress und Wohlbefinden (Aviv et al., 2025; Übersicht: Perry-Jenkins & Gerstel, 2020) — wobei Beobachtungsdaten keine pauschale Stress-Formel liefern, sondern auf ein konkretes Organisationsproblem hinweisen.",
      "Die häufigste Alltagsfalle im fiktiven Haushalt von Alex & Sam ist die gespaltene Zuständigkeit: Alex führt zwar die sichtbare Aufgabe aus („Ich kaufe ein, schreib mir eine Liste!“ oder „Ich stelle die Maschine an!“ — oder sie teilen nur die Ausführung „gemeinsam“), doch Sam trägt weiter Antizipieren, Identifizieren, Entscheiden und Überwachen. Der einfachste Ausweg sind ganze Verantwortungsketten (alle vier kognitiven Phasen plus Ausführung geschlossen in einer Hand oder echt gemeinsam) kombiniert mit einer kurzen sichtbaren Übergabe-Checkliste — getestet durch den Ausfall-Stresstest: „Welche Planungs- und Ausführungsschritte bleiben liegen, wenn eine Person eine Woche ausfällt, und wie kann die andere Person sie per Checkliste vertreten?“",
    ],
    takeaway:
      "Teile im Haushalt nicht nur Handgriffe auf Zuruf, sondern ganze 4-Phasen-Verantwortungsketten (Antizipieren, Identifizieren, Entscheiden, Überwachen plus Ausführung) — und bereite Vertretungen für Ausfallwochen per kurzer Checkliste vor.",
    figureId: "mental-load-sichtbar",
    lab: "mentalload",
    quiz: {
      question:
        "Alex bedient zuverlässig die Waschmaschine, aber Sam merkt immer, wann Waschmittel leer wird, prüft das Wetter und erinnert an die 60-°C-Handtücher. Welcher Anteil der Arbeit liegt noch bei Sam?",
      answer:
        "Die unsichtbare kognitive Arbeit — insbesondere das Antizipieren (Bedarf erkennen) und Überwachen (Nachhalten) nach Daminger (2019).",
      wrong: [
        "Nur ein organisatorischer Restposten, da die reine Maschinenbedienung bereits alle vier Phasen nach Daminger abdeckt.",
        "Ausschließlich die Phase „Entscheiden“, während das rechtzeitige Erinnern und Nachkaufen zur sichtbaren Ausführung zählt.",
      ],
      explanation:
        "Nach Daminger (2019) gehören Antizipieren, Identifizieren, Entscheiden und Überwachen zur kognitiven Hausarbeit. Erst wenn alle vier Phasen zusammen mit der Ausführung als ganze Kette übergeben werden, sinkt diese Dauerbelastung.",
    },
    workshop: {
      kind: "classify",
      title: "Die 4 Phasen kognitiver Hausarbeit im Beispielhaushalt Alex & Sam erkennen",
      instruction:
        "Ordne jede alltägliche Handlung aus dem fiktiven Haushalt der passenden Phase nach Daminger (2019) bzw. der physischen Ausführung zu.",
      categories: [
        "Antizipieren (voraussehen)",
        "Identifizieren & Entscheiden",
        "Überwachen (nachhalten)",
        "Sichtbare physische Ausführung",
      ],
      entries: [
        {
          text: "Sam bemerkt vier Wochen vor dem Wintereinbruch, dass die Kinder-Winterstiefel wahrscheinlich zu klein geworden sind.",
          target: 0,
          feedback:
            "Antizipieren: künftigen Bedarf rechtzeitig kommen sehen, bevor es akut wird.",
        },
        {
          text: "Alex vergleicht zwei passende Handwerker-Angebote für den tropfenden Wasserhahn und wählt eines aus.",
          target: 1,
          feedback:
            "Identifizieren (Optionen recherchieren) und Entscheiden (verbindlich festlegen).",
        },
        {
          text: "Sam fragt am Donnerstagabend zum zweiten Mal nach, ob der Brief an die Krankenkasse schon eingeworfen wurde.",
          target: 2,
          feedback:
            "Überwachen (Monitoring): Nachhalten fremder Aufgaben bindet besonders viel mentale Energie.",
        },
        {
          text: "Alex saugt nach dem Abendessen das Wohnzimmer und bringt den Restmüll an die Tonne.",
          target: 3,
          feedback:
            "Klare physische Ausführung — im Unterschied zu Planung, Vorratscheck und Nachhalten.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nutze oben das 4-Phasen-Diagramm im Ausfall-Stresstest („Sam ist 1 Woche unterwegs“). Erkläre am fiktiven Beispiel Alex & Sam, warum eine 50/50-Verteilung der sichtbaren Ausführung trotzdem zu Ausfall-Lücken führt, und wie ganze 4-Phasen-Ketten plus Übergabe-Checkliste eine echte Vertretung ermöglichen.",
        hints: [
          "Was passiert bei „Wäsche & Nachkauf“ oder „Einkauf & Vorrat“, wenn alle vier kognitiven Phasen noch bei Sam liegen?",
          "Warum hilft auch eine „gemeinsame“ Ausführung nicht, wenn nur eine Person antizipiert, identifiziert, entscheidet und überwacht?",
          "Welche Aufgabe übernimmt die kurze Übergabe-Checkliste, wenn eine Person eine Woche ausfällt?",
        ],
        model:
          "Im Ausgangsbeispiel führt Alex zwar zwei von vier Aufgaben sichtbar aus (Wäsche anstellen, Einkaufen), doch alle vier unsichtbaren Kopfarbeits-Phasen (Antizipieren, Identifizieren, Entscheiden, Überwachen nach Daminger, 2019) liegen allein bei Sam. Fällt Sam eine Woche aus, fehlen Planung, Nachkauf, Fristen und bei Sams eigenen Ketten auch die Ausführung — und umgekehrt entstehen Lücken, wenn Alex ohne Übergabe ausfällt. Die strukturelle Lösung: Ganze Verantwortungsketten schließen (z. B. übernimmt Alex „Wäsche & Nachkauf“ und „Einkauf & Vorrat“ über alle vier kognitiven Phasen plus Ausführung komplett, Sam trägt „Termine“ und „Post/Fristen“) und pro Kette eine kurze sichtbare Übergabe-Checkliste hinterlegen, damit die anwesende Person in einer Ausfallwoche nahtlos vertreten kann.",
        criteria: [
          "Du trennst die vier kognitiven Phasen (Daminger, 2019) klar von der sichtbaren Ausführung.",
          "Du zeigst, warum gespaltene Ketten bei Ausfall sowohl Planungs- als auch Ausführungslücken hinterlassen.",
          "Du schlägst ganze 4-Phasen-Ketten plus sichtbare Übergabe-Checklisten für Vertretungswochen vor.",
        ],
      },
      2: {
        prompt:
          "Transferfall: In einer dreiköpfigen WG (oder Partnerschaft mit Kleinkind) soll künftig ohne Vorwürfe geregelt werden, wer für „Küche & Vorrat“ und wer für „Bad, Müll & Papierpost“ zuständig ist. Entwirf eine klare, sachliche Ketten-Definition (inklusive Standards und Vertretungs-Regel).",
        hints: [
          "Welche konkreten Schritte aus allen vier kognitiven Phasen gehören mit in die jeweilige Kette?",
          "Warum ist ein gemeinsam definierter Mindeststandard („Wann gilt die Küche abends als fertig?“) hilfreich?",
          "Wie funktioniert ein kurzes 10-Minuten-Wochenupdate ohne Mikromanagement?",
        ],
        model:
          "Statt loser Zurufe definieren alle Beteiligten zwei geschlossene Ketten über alle vier Phasen plus Ausführung: Die Kette „Küche & Vorrat“ umfasst Verbrauchsdaten antizipieren, Einkaufsoptionen identifizieren, Essensplan/Nachkauf entscheiden, Spüllappen-Wechsel überwachen und abends freie Arbeitsflächen nach gemeinsamem Standard. Die Kette „Bad, Müll & Papierpost“ umfasst Müll-Termine, Nachkauf der 4 UBA-Grundreiniger, 1× Postschale sichten und Fristen vermerken. Beide Ketten haben eine kurze Checkliste am gemeinsamen Brett für Vertretungen; in einem ruhigen 10-Minuten-Wochenupdate (z. B. Sonntag) werden Sondertermine und Vertretungen für Dienstreisen oder Krankheit abgestimmt — ohne tägliches Nachhaken.",
        criteria: [
          "Du definierst geschlossene Ketten inklusive Antizipieren, Identifizieren, Entscheiden, Überwachen und Ausführen.",
          "Du verankerst klare, sachliche Mindeststandards statt stiller Erwartungen.",
          "Du integrierst eine kurze Wochenabstimmung und echte Vertretungsfähigkeit.",
        ],
      },
    },
    sourceIds: ["destatis-zve"],
  },

  {
    id: "zonen-kueche-familie",
    lb: 6,
    title: "Sichtbare Zonen: Brücken zu Küche, Erholung und Familie",
    subtitle: "FIFO + BZfE-Verbrauchsdatum · Kaltzone (BfR) · Ruhe- & Familienzonen",
    intro:
      "Ein klarer Lebensraum ist kein Selbstzweck, sondern das Fundament für gesunde Ernährung, erholsamen Schlaf und entspanntes Familienleben. Drei konkrete Zonen-Regeln schlagen die Brücke zu den geplanten Schwester-Lernpfaden.",
    paragraphs: [
      "Der erste große Alltagshebel liegt in der Küche: Nach der revidierten Berichterstattung des Umweltbundesamtes (UBA, Berichtsjahr 2024) fielen in Deutschland rund 9,1 Millionen Tonnen Lebensmittelabfälle an — davon 4,74 Millionen Tonnen allein in privaten Haushalten, also 56,7 kg pro Kopf (trotz eines Rückgangs um 10,5 kg seit 2020 entsteht weiterhin gut die Hälfte aller Abfälle zu Hause). Zwei einfache Ordnungsregeln stoppen Doppelkäufe und vergessene Vorräte: Erstens bleibt die Haupt-Arbeitsfläche abends frei (niedrige Koch-Reibung für den nächsten Tag); zweitens hilft im Vorratsschrank und bei verzehrfertigen Kühlschrank-Waren das Sichtbarkeits- und FIFO-Prinzip (First In, First Out: Älteres nach vorn, ein gut sichtbares „Zuerst-verbrauchen“-Fach für Reste und offene Packungen).",
      "Dabei gelten zwei lebensmittelhygienische Regeln unbedingt gemeinsam (BZfE und BfR): Erstens unterscheidet das Bundeszentrum für Ernährung (BZfE) strikt zwischen Mindesthaltbarkeitsdatum (MHD: Qualitätsgarantie, nach Ablauf mit Augen, Nase und Zunge prüfen) und Verbrauchsdatum („zu verbrauchen bis …“ auf empfindlichen Waren wie rohem Hackfleisch, Geflügel oder Fisch — nach Ablauf aus Gesundheitsgründen nicht mehr essen!). Ein später gekauftes Produkt mit früherem Verbrauchsdatum hat beim Verbrauchen stets Vorrang vor dem Kaufdatum. Zweitens trenne Verbrauchsreihenfolge und sicheren Lagerort nach dem Bundesinstitut für Risikobewertung (BfR): Rohes Fleisch, Geflügel und roher Fisch gehören niemals auf Augenhöhe über offene Speisen, sondern immer gut abgedeckt ins unterste Fach direkt über dem Gemüsefach (nahe der Rückwand) bzw. ins 0-°C-Fach — dort ist es am kältesten und Fleischsaft kann nicht auf andere Lebensmittel tropfen! Ein kurzer Sicht-Hinweis am „Zuerst-verbrauchen“-Fach oder Einkaufszettel sorgt dafür, dass die rohe Ware im Kaltfach trotzdem zuerst gekocht wird.",
      "Die zweite und dritte Brücke betreffen Erholung und Familie: Aus der Grundlagenforschung zur visuellen Reizkonkurrenz (McMains & Kastner, 2011) wissen wir, dass konkurrierende Reize im Blickfeld die top-down-Aufmerksamkeitsanstrengung erhöhen; als pragmatische Alltagsübertragung lohnt es sich, Homeoffice-Unterlagen abends in eine geschlossene Box oder Schublade zu räumen, damit kein offener Arbeitsstapel im Ruhe- und Schlafbereich liegt. Und wo Kinder mitleben, gelten kindgerechte Rückgabezonen auf Augenhöhe (niedrige offene Kisten mit Symbolbildern für Spielzeug), während Reinigungsmittel und Medikamente strikt hoch oder verschlossen außerhalb jeder Kinderreichweite lagern (BfR, 2017; scharfe Werkzeuge/Messer ebenso sichern). Vertiefungen zu gesunder Ernährung, körperlicher Erholung und Familienalltag sind in den geplanten Schwester-Lernpfaden „Gesunde Ernährung“, „Gesunder Körper“ und „Super-Eltern“ vorgesehen.",
    ],
    takeaway:
      "Halte die Küchenfläche frei, trenne beim Verbrauchsdatum (BZfE) die Verbrauchsreihenfolge strikt vom sicheren Lagerort (rohes Fleisch/Geflügel immer abgedeckt ins unterste Fach bzw. 0-°C-Fach; BfR), räume Arbeitsstapel abends weg und trenne niedrige Spielzeugkisten strikt von kindersicherer Chemie.",
    figureId: "zonen-kueche-familie",
    quiz: {
      question:
        "Im Kühlschrank von Alex & Sam liegt älterer Joghurt (MHD noch 12 Tage, vor 5 Tagen gekauft) neben heute gekauftem rohem Geflügel (Verbrauchsdatum „zu verbrauchen bis morgen“). Was wird zuerst verbraucht — und wo lagert das rohe Geflügel sicher?",
      answer:
        "Das Geflügel wird wegen des morgigen Verbrauchsdatums zuerst zubereitet (BZfE), bleibt bis dahin aber gut abgedeckt im untersten Fach über dem Gemüsefach bzw. im 0-°C-Fach (BfR) — nicht über offenen Speisen auf Augenhöhe.",
      wrong: [
        "Das rohe Geflügel kommt sofort offen nach vorn ins „Zuerst-verbrauchen“-Fach auf Augenhöhe, damit es vor dem Joghurt gesehen wird.",
        "Der vor 5 Tagen gekaufte Joghurt muss strikt zuerst gegessen werden, weil FIFO immer nach dem Kaufdatum sortiert.",
      ],
      explanation:
        "Das Verbrauchsdatum entscheidet, was zuerst gegessen/gekocht wird (BZfE). Der sichere Lagerort für rohes Fleisch, Geflügel und Fisch bleibt laut BfR das kälteste unterste Fach (über dem Gemüsefach) bzw. das 0-°C-Fach, abgedeckt gegen Abtropfen.",
    },
    workshop: {
      kind: "classify",
      title: "Zonen- und Kühlschrank-Entscheidungen im Alltag von Alex & Sam prüfen",
      instruction:
        "Ordne jede Alltagssituation der passenden Zonen-, Hygiene- oder Haltbarkeitsregel zu.",
      categories: [
        "Verbrauchsdatum & Kaltzone (BZfE / BfR)",
        "MHD-Sinnescheck / Zuerst-verbrauchen-Fach",
        "Reizarme Ruhe- oder sichere Familienzone",
      ],
      entries: [
        {
          text: "Frisches Hackfleisch („zu verbrauchen bis heute“) abgedeckt im untersten Kaltfach über dem Gemüsefach lagern und heute zuerst verarbeiten (statt auf Augenhöhe über offenen Resten).",
          target: 0,
          feedback:
            "Richtig getrennt: Verbrauchsdatum bestimmt die erste Verwendung (BZfE), der sichere Lagerort für Rohfleisch bleibt abgedeckt im untersten Fach bzw. 0-°C-Fach (BfR).",
        },
        {
          text: "Ein ungeöffneter Naturjoghurt hat gestern sein Mindesthaltbarkeitsdatum erreicht, riecht frisch und zeigt keinen Schimmel.",
          target: 1,
          feedback:
            "MHD ist kein Wegwerfdatum: mit Augen, Nase und Zunge prüfen und im „Zuerst-verbrauchen“-Fach rasch aufbrauchen (BZfE).",
        },
        {
          text: "Am Ende des Homeoffice-Tags wandern Laptop, Notizen und Ladekabel in eine geschlossene Schreibtischbox außerhalb des Schlafbereichs.",
          target: 2,
          feedback:
            "Pragmatische visuelle Trennung von Erwerbsarbeit und Erholung am Abend (Übertragung visueller Reizruhe).",
        },
        {
          text: "Bausteine liegen in einer niedrigen offenen Bild-Kiste im Wohnzimmer; WC- und Spülmaschinen-Reiniger stehen hoch oben im verschlossenen Schrank.",
          target: 2,
          feedback:
            "Verbindet kindgerechtes Mitaufräumen (niedrige Reibung) mit strikter Kindersicherheit bei Reinigungsmitteln (BfR, 2017).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Kühlschrank von Alex & Sam landen jede Woche verdorbene Reste im Müll, und einmal wurde rohes Hackfleisch mit Verbrauchsdatum „heute“ neben offenen Resten auf Augenhöhe gelagert. Erkläre die Verbindung aus FIFO/„Zuerst-verbrauchen“-Fach, BZfE-Datumsregel und sicherem BfR-Lagerort.",
        hints: [
          "Was belegt das UBA (Berichtsjahr 2024) zur Rolle privater Haushalte bei Lebensmittelabfällen?",
          "Worin liegt laut BZfE der Unterschied zwischen MHD und Verbrauchsdatum?",
          "Warum trennst du die Verbrauchsreihenfolge (zuerst kochen) strikt vom Lagerort für rohes Fleisch/Geflügel (unterstes Fach / 0-°C-Fach, abgedeckt; BfR)?",
        ],
        model:
          "Laut UBA (Berichtsjahr 2024) entstehen in Deutschland 4,74 Mio. Tonnen Lebensmittelabfälle — 56,7 kg pro Kopf und gut die Hälfte der Gesamtmenge — in privaten Haushalten. Gegen vergessene Vorräte hilft ein gut sichtbares „Zuerst-verbrauchen“-Fach auf Augenhöhe für offene Packungen, Reste und zeitnahe MHD-Ware (MHD nach Ablauf laut BZfE mit Augen, Nase und Zunge prüfen, statt blind wegzuwerfen). Für empfindliche Waren mit Verbrauchsdatum („zu verbrauchen bis“, z. B. Hackfleisch oder Geflügel) gelten zwei Regeln zugleich: Sie haben beim Kochen Vorrang vor dem Kaufdatum und dürfen nach Ablauf nicht mehr gegessen werden (BZfE) — ihr Lagerort bleibt aber laut BfR strikt gut abgedeckt im untersten Fach direkt über dem Gemüsefach (bzw. 0-°C-Fach), damit es dort am kältesten ist und kein Fleischsaft auf offene Lebensmittel tropft. Ein kleiner Hinweis am „Zuerst-verbrauchen“-Fach erinnert ans heutige Kochen.",
        criteria: [
          "Du ordnest den Hebel im Privathaushalt mit den aktuellen UBA-2024-Daten sachlich ein.",
          "Du trennst MHD (Sinnescheck) und Verbrauchsdatum (Verzehrstopp, Vorrang beim Kochen) nach BZfE präzise.",
          "Du trennst Verbrauchsreihenfolge und sicheren Lagerort für rohes Fleisch/Geflügel nach BfR (abgedeckt, unterstes Fach / 0-°C-Fach).",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex & Sam leben in einer 3-Zimmer-Wohnung ohne separates Arbeitszimmer — das Homeoffice steht in einer Ecke des Schlafzimmers, und das Wohnzimmer teilen sich abends Erwachsene und ein vierjähriges Kind. Entwirf ein realistisches Zonen-Konzept für abendliche Ruhe, freies Kochen und sicheres Familien-Aufräumen.",
        hints: [
          "Wie trennst du die Homeoffice-Ecke abends visuell vom Schlafbereich?",
          "Welche Sicherheitsgrenze gilt trotz kindgerechter Spielzeugkisten für Reiniger und Medikamente (BfR, 2017)?",
          "Welche Rolle spielt die abends freie Küchen-Arbeitsfläche für den nächsten Tag?",
        ],
        model:
          "Für die Homeoffice-Ecke im Schlafzimmer richte ich ein 2-Minuten-Feierabend-Ritual ein: Laptop, Unterlagen und Kabel verschwinden abends in einer geschlossenen Box oder Schublade (pragmatische visuelle Ruhe statt offener Arbeitsreize im Blickfeld). Im Wohnzimmer bekommt das Kind zwei niedrige, offene Kisten mit Symbolbildern (WIP-Limit auf Augenhöhe für spielerisches Mitaufräumen), während Reinigungsmittel und Medikamente strikt im hochgelegenen bzw. kindersicher verschlossenen Schrank bleiben (BfR, 2017; Werkzeuge/Messer ebenso sicher verwahren). In der Küche stellt der kurze Abend-Reset eine freie Arbeitsfläche sicher, und ein Blick ins „Zuerst-verbrauchen“-Fach plus Kaltzone steuert das Kochen am nächsten Tag.",
        criteria: [
          "Du entwirfst eine praxistaugliche visuelle Trennung von Arbeit und Erholung ohne Extrazimmer.",
          "Du verbindest niedrige kindgerechte Rückgabezonen mit strikter Kindersicherheit bei Reinigungsmitteln/Medikamenten.",
          "Du verknüpfst freie Küchenfläche und hygienische Kühlschrank-Sichtbarkeit als Brücke zum Alltagskochen.",
        ],
      },
    },
    sourceIds: [
      "bzfe-haltbarkeit",
      "bfr-kuehlen",
      "bfr-lebensmittel",
      "uba-lebensmittel",
      "mcmains-kastner-2011",
      "bfr-vergiftung",
    ],
  },

  {
    id: "wochen-quartals-rhythmus",
    lb: 6,
    title: "Wochen- und Quartalsrhythmus ohne Rückfall-Drama",
    subtitle: "Tages-, Wochen- & Monats-/Saisonanker · Fresh-Start-Effekt · Sachlich neu starten",
    intro:
      "Einzelne gute Tage verändern noch keinen Alltag — und ein chaotisches Wochenende ruiniert kein gutes System. Wer alle Bausteine aus LB 1 bis LB 6 in drei schlanke Rhythmus-Ebenen packt, bleibt selbst nach Krankheit, Urlaub oder Stresswochen gelassen auf Kurs.",
    paragraphs: [
      "Fast alle Ordnungs- und Pflegeroutinen, die du in diesem Lernpfad gelernt hast, folgen nicht dem täglichen Stress, sondern drei ruhigen Zeitebenen: 1. Täglich (12 Minuten — oder an schweren Tagen der 3-Minuten-Niedrigenergie-Modus): freie Küchenfläche, Müll, Geschirr in die Maschine, Stoßlüften und Vorsortieren in die Wäschekörbe. 2. Wöchentlich (ca. 30 bis 45 Minuten an einem festen Anker, z. B. Samstagvormittag oder Sonntag): die eine Postschale leeren, Spüllappen und Handtücher bei 60 °C mit Vollwaschpulver waschen, Kühlschrank-„Zuerst-verbrauchen“-Fach samt Kaltzone prüfen und 10 Minuten gemeinsames Wochenupdate für Termine und Zuständigkeiten.",
      "3. Monatlich bis halbjährlich (15 bis 30 Minuten): die 60-°C-Maschinenpflege mit Vollwaschpulver (nach BZgA/BIÖG nach etwa jeder fünften Wäsche oder alle zwei Wochen, mindestens jedoch monatlich bei vorwiegender Niedrigtemperatur-Wäsche) inklusive Flusensieb- und Dichtungs-Check, mindestens monatlich (bzw. nach wichtigen Änderungen, je nach Nutzungshäufigkeit laut BSI) das kurze Offline-Backup-Update samt Stichproben-Test (LB 5) sowie zweimal im Jahr der Saisonwechsel im Kleiderschrank (Winter-Wolle sauber gewaschen und dicht vor Kleidermotten geschützt in die Saisonbox, Sommerteile luftig einräumen; LB 4). Einmal im Jahr genügt ein 20-Minuten-Fristen-Check im Jahresordner, um abgelaufene Belege datenschutzgerecht auszusortieren.",
      "Der wichtigste Schutz gegen dauerhafte Aufgabe ist schließlich der Umgang mit unvermeidlichen Unterbrechungen (Krankheit, Dienstreise, Schulferien, Erschöpfung). Gewohnheitsforschung zeigt, dass einzelne verpasste Tage den langfristigen Gewohnheitsaufbau kaum schädigen (Lally et al., 2010; Gardner, Lally & Wardle, 2012) — und zeitliche Orientierungspunkte wie Montagmorgen, Monatsanfang oder der erste Tag nach dem Urlaub wirken als „Fresh Start“-Anker, die den sachlichen Neustart erleichtern (Dai, Milkman & Riis, 2014). Statt nach einer Chaos-Woche aus Schuldgefühl einen erschöpfenden Sechs-Stunden-Großputz zu starten, greifst du schlicht zum 3-Minuten-Einstieg, baust den Rückstau mit leichtem Kapazitätspuffer über zwei bis drei Tage ab (LB 1) und lässt das System wieder für dich arbeiten. Und falls anhaltende Erschöpfung oder Überforderung über Wochen bleibt, hol dir frühzeitig und ohne Scham Unterstützung — etwa über Hausarztpraxis, Familien- oder Schuldnerberatung.",
    ],
    takeaway:
      "Bündele alle Routinen aus LB 1 bis LB 6 in drei schlanke Rhythmen (Tagesreset / 30–45-min-Wochen-Anker / Monats- & Saison-Check inkl. monatlichem Offline-Backup) und nutze nach Aussetzern sachliche Fresh-Start-Anker statt Schuldgefühl.",
    figureId: "wochen-quartals-rhythmus",
    quiz: {
      question:
        "Nach einer zweiwöchigen Krankheitswelle ist die Wohnung durcheinander und die Postschale voll. Welche Rückkehr-Strategie ist am tragfähigsten?",
      answer:
        "Ohne Schuldgefühl an einem klaren Fresh-Start-Anker mit dem 3-Minuten-Basisreset starten, Post nach Frist sichern und den Rückstau über zwei bis drei Tage mit Puffer abbauen.",
      wrong: [
        "Zuerst das gesamte System durch eine strengere 60-Minuten-Tagesroutine ersetzen, damit künftig kein Ausfalltag mehr vorkommt.",
        "Am ersten fieberfreien Abend alles liegengebliebene inklusive Saison-Schrank und Jahresordner in einem Durchgang aufholen.",
      ],
      explanation:
        "Einzelne Aussetzer zerstören keine Gewohnheit (Gardner et al., 2012); zeitliche Anker (Dai et al., 2014) und schrittweiser Rückstau-Abbau schützen vor Überlastung und Abbruch.",
    },
    workshop: {
      kind: "timeline",
      title: "Die vier Rhythmus-Ebenen von der täglichen Basis bis zum Jahres-Check ordnen",
      instruction:
        "Bringe die vier Wartungs- und Klarheits-Ebenen vom häufigsten zum seltensten Rhythmus in die richtige Reihenfolge.",
      entries: [
        {
          text: "Täglicher 12-Minuten-Reset (oder 3-Minuten-Minimum), kurzes Stoßlüften und sofortiges Vorsortieren am Entstehungsort.",
          target: 0,
          feedback:
            "Tägliche Basis: hält sichtbaren Bestand L klein und schützt Raumklima sowie Küchenfläche.",
        },
        {
          text: "Wöchentlicher 30–45-Minuten-Anker: Postschale abarbeiten, Spüllappen bei 60 °C waschen, Kühlschrank prüfen und 10-Minuten-Wochenupdate.",
          target: 1,
          feedback:
            "Wöchentlicher Fluss-Anker: fängt Fristen, Hygiene und gemeinsame Abstimmung zuverlässig ab.",
        },
        {
          text: "Zweiwöchentlicher bis monatlicher Kurzcheck: 60-°C-Maschinenpflege (BZgA/BIÖG: ca. jede 5. Wäsche / alle 2 Wochen), Flusensieb prüfen und Offline-Backup samt Stichprobe aktualisieren.",
          target: 2,
          feedback:
            "Verlängert Gerätelebensdauer und verhindert, dass monatelang ungesicherte Daten auflaufen.",
        },
        {
          text: "Halbjährlicher Saison- & jährlicher Fristen-Check: gewaschene Wolle mottensicher in die Saisonbox lagern und abgelaufene Belege datenschutzgerecht aussortieren.",
          target: 3,
          feedback:
            "Hält Kleiderschrank (20–30 % Luft) und Aktenordner dauerhaft schlank.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Stelle für den fiktiven Haushalt von Alex & Sam einen kompakten, realistischen 3-Ebenen-Rhythmusplan (Täglich / Wöchentlich / Monatlich–Halbjährlich) zusammen, der mindestens je einen Baustein aus LB 1 bis LB 6 integriert.",
        hints: [
          "Was passiert täglich in 12 Minuten (und was im 3-Minuten-Minimum)?",
          "Welche vier Aufgaben bündelt der feste 30–45-Minuten-Wochen-Anker (Post, 60-°C-Lappen, Kühlschrank, Mental-Load-Update)?",
          "Was sichern regelmäßige Wartungs- und Saison-Checks (Maschinenpflege nach BZgA/BIÖG, monatliches Offline-Backup, Saison-Wolle, Fristen)?",
        ],
        model:
          "Täglich (12 min, an schweren Tagen 3 min): Stoßlüften (LB 2), Geschirr direkt in die Maschine & freie Küchenfläche (LB 1/6), Kleidung auf Lüfthaken oder in 3 Vorsortier-Körbe (LB 3/4), Werbung am Briefkasten aussortieren (LB 5). Wöchentlich (30–45 min am Samstag/Sonntag): Eine Postschale abarbeiten (LB 5), Spüllappen & Handtücher bei 60 °C mit Vollwaschpulver waschen (LB 2/3), Kühlschrank („Zuerst-verbrauchen“-Fach + Kaltzone) prüfen (LB 6) und 10-Minuten-Wochenupdate zu Ketten und Vertretung (LB 6). Regelmäßig monatlich bis halbjährlich (15–30 min): 60-°C-Maschinenpflege & Flusensieb (BZgA/BIÖG: ca. alle 2 Wochen bzw. jede 5. Wäsche; LB 3), mindestens monatlich Offline-Backup + Stichprobentest (LB 5), halbjährlich Saisonwechsel mit sauber gelagerter Wolle (LB 4) und jährlich abgelaufene Belege schreddern (LB 5).",
        criteria: [
          "Du verknüpfst konkrete Bausteine aus allen sechs Lernbereichen logisch auf den drei Zeitebenen.",
          "Du planst realistische, kurze Zeitfenster inklusive 3-Minuten-Niedrigenergie-Option.",
          "Du verbindest physische Ordnung, Raumklima/Hygiene, Textilpflege, monatliches Digital-Backup und gemeinsame Abstimmung.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Nach zwei Wochen Grippewelle im Haushalt von Alex & Sam ist fast jede Routine aus dem Takt geraten: Wäscheberge, volle Postschale, abgelaufene Lebensmittel im Kühlschrank und Gereiztheit zwischen beiden. Beschreibe einen ruhigen 3-Tage-Wiedereinstiegsplan nach Fresh-Start-Prinzip (Dai et al., 2014) und Fluss-Kapazität (LB 1).",
        hints: [
          "Womit startest du am Tag 1 in 15–20 Minuten (höchste Konsequenz zuerst: Gesundheit, Fristen, freie Basisfläche)?",
          "Wie verhinderst du am Tag 2 und 3 einen neuen Rückstau oder Schuldzuweisungen?",
          "Woran erkennst du, wann statt Selbsthilfe externe Entlastung oder ärztliche/beratende Unterstützung sinnvoll ist?",
        ],
        model:
          "Statt Schuldzuweisungen nutzen Alex & Sam den ersten fieberfreien Tag als sachlichen Fresh-Start-Anker (Dai et al., 2014) und räumen den Stau mit leichtem Kapazitätspuffer über drei Tage ab (LB 1): Tag 1 (höchste Konsequenz, 20 min): Stoßlüften, verdorbene Lebensmittel mit abgelaufenem Verbrauchsdatum entsorgen, Küchenfläche freiräumen, eine 60-°C-Hygienewäsche (Handtücher/Bettwäsche) starten und Postschale nur auf dringende 3-Tages-Fristen prüfen. Tag 2: Zweite Wäscheladung direkt knitterarm trocknen und einräumen, restliche Post im 15-Minuten-Block klären. Tag 3: Kurzes 10-Minuten-Wochenupdate zur neuen Woche und Rückkehr zum normalen 12-Minuten-Tagesreset. Bleibt die Erschöpfung über Wochen anhaltend bestehen, ist frühzeitige Unterstützung (z. B. Hausarztpraxis oder Familienberatung) ein sinnvoller nächster Schritt.",
        criteria: [
          "Du priorisierst am Tag 1 nach Konsequenz (Gesundheit/Hygiene, Fristen, freie Arbeitsfläche) statt Perfektionismus.",
          "Du verteilst den Rückstau realistisch über 3 Tage statt eines erschöpfenden Gewaltakts.",
          "Du schließt sachliche Rückkehr ohne Schuldgefühl und bei anhaltender Überlastung den Hinweis auf Unterstützung ein.",
        ],
      },
    },
    sourceIds: [
      "gardner-lally-2012",
      "bzga-hygiene",
      "uba-waschen",
      "bsi-backup",
      "bsi-backup-praxis",
      "uba-motten",
    ],
  },
];
