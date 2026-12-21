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
      "Unbezahlte Haushalts- und Sorgearbeit beansprucht im Alltag enorme Zeit: Laut der revidierten Zeitverwendungserhebung des Statistischen Bundesamtes (Destatis, ZVE 2022, Stand 6. Juni 2025) leisten Menschen in Deutschland im Schnitt knapp 25 Stunden pro Woche unbezahlte Arbeit (24 Stunden 58 Minuten gesamt; Frauen 29:18 Stunden, Männer 20:26 Stunden) — darunter Küche, Putzen/Waschen, Einkaufen/Haushaltsorganisation und Betreuung. Ein erheblicher Teil dieser Arbeit ist jedoch gar nicht sichtbar, weil er im Kopf stattfindet.",
      "Die Soziologin Allison Daminger (2019; qualitative Interviews mit 35 Paaren / 70 Personen) zerlegte diese kognitive Hausarbeit („Mental Load“) in vier klar unterscheidbare Phasen: 1. Antizipieren (Bedarf frühzeitig kommen sehen, z. B. Waschmittel wird bald leer oder Impftermin steht an), 2. Identifizieren (Optionen und Lösungen suchen), 3. Entscheiden (auswählen) und 4. Überwachen (nachhalten, ob es erledigt wurde). Neuere Querschnittsdaten trennen diese kognitive Planungsarbeit empirisch von der rein physischen Ausführung und zeigen deutliche Zusammenhänge mit erlebtem Stress und Wohlbefinden (Aviv et al., 2025; Übersicht: Perry-Jenkins & Gerstel, 2020) — wobei Beobachtungsdaten keine pauschale Stress-Formel liefern, sondern auf ein konkretes Organisationsproblem hinweisen.",
      "Die häufigste Alltagsfalle im fiktiven Haushalt von Alex & Sam ist die gespaltene Zuständigkeit: Alex führt zwar die sichtbare Aufgabe aus („Ich kaufe ein, schreib mir eine Liste!“ oder „Ich stelle die Maschine an!“), aber Sam trägt weiter das Antizipieren und Überwachen (Vorräte prüfen, Liste schreiben, Waschmittel nachbestellen). Der einfachste Ausweg sind ganze Verantwortungsketten (eine Person trägt Planung, Ausführung UND Überwachung einer Kette komplett) kombiniert mit einem kurzen sichtbaren Übergabe-Zettel bzw. gemeinsamen Wochen-Check — getestet durch die nüchterne Frage: „Welche Ketten bleiben stehen, wenn eine Person eine Woche lang ausfällt?“",
    ],
    takeaway:
      "Teile im Haushalt nicht nur einzelne Handgriffe auf Zuruf, sondern ganze Verantwortungsketten (Antizipieren, Entscheiden, Ausführen und Überwachen) — und sichere kritische Routinen per kurzer Checkliste für Ausfallwochen ab.",
    figureId: "mental-load-sichtbar",
    lab: "mentalload",
    quiz: {
      question:
        "Alex bedient zuverlässig die Waschmaschine, aber Sam merkt immer, wann Waschmittel leer wird, prüft das Wetter und erinnert an die 60-°C-Handtücher. Welcher Anteil der Arbeit liegt noch bei Sam?",
      answer:
        "Die unsichtbare kognitive Arbeit — insbesondere das Antizipieren (Bedarf erkennen) und Überwachen (Nachhalten) nach Daminger (2019).",
      wrong: [
        "Gar keiner, weil nur die reine Zeit direkt vor der Waschmaschine als Hausarbeit zählt.",
        "Ausschließlich die körperliche Ausführung, während Alex den gesamten Mental Load trägt.",
      ],
      explanation:
        "Nach Daminger (2019) gehören Antizipieren, Identifizieren, Entscheiden und Überwachen zur kognitiven Hausarbeit. Erst wenn ganze Ketten übergeben werden, sinkt diese Dauerbelastung.",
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
          "Nutze oben das 4-Phasen-Diagramm im Ausfall-Stresstest („Sam ist 1 Woche unterwegs“). Erkläre am fiktiven Beispiel Alex & Sam, warum eine 50/50-Verteilung der sichtbaren Ausführung trotzdem zu Ausfall-Lücken führt, und wie ganze Verantwortungsketten plus Übergabe-Checkliste das lösen.",
        hints: [
          "Was passiert bei „Wäsche & Nachkauf“ oder „Einkauf & Vorrat“, wenn Ausführung und Überwachung bei verschiedenen Personen liegen?",
          "Welche Rolle spielen die 4 Phasen nach Daminger (2019) dabei?",
          "Wie wird der Haushalt ausfallsicher für eine Woche Abwesenheit (ohne Schuldzuweisungen)?",
        ],
        model:
          "Im Ausgangsbeispiel führt Alex zwar zwei von vier Aufgaben sichtbar aus (Wäsche anstellen, Einkaufen), doch das Antizipieren und Überwachen (Vorräte prüfen, Liste schreiben, Waschmittel nachkaufen, Fristen merken) liegt bei Sam. Fällt Sam eine Woche aus, bleiben unbesetzte Planungs- und Erinnerungslücken zurück — obwohl die Ausführungsstunden gleichmäßig wirkten. Die Lösung ist rein strukturell: Ganze Verantwortungsketten übergeben (z. B. übernimmt Alex „Wäsche & Nachkauf“ sowie „Einkauf & Vorrat“ inklusive Planung und Nachkauf komplett, Sam übernimmt „Termine“ und „Post/Fristen“) und pro Kette eine knappe, sichtbare 4-Zeilen-Checkliste am gemeinsamen Wochenboard hinterlegen, sodass eine Vertretung sofort einspringen kann.",
        criteria: [
          "Du erklärst den Unterschied zwischen physischer Ausführung und kognitiver Arbeit (Daminger, 2019).",
          "Du deckst die konkrete Ausfall-Lücke gespaltener Zuständigkeiten auf.",
          "Du schlägst ganze Verantwortungsketten plus kurze sichtbare Übergabe-Checklisten vor.",
        ],
      },
      2: {
        prompt:
          "Transferfall: In einer dreiköpfigen WG (oder Partnerschaft mit Kleinkind) soll künftig ohne Vorwürfe geregelt werden, wer für „Küche & Vorrat“ und wer für „Bad, Müll & Papierpost“ zuständig ist. Entwirf eine klare, sachliche Ketten-Definition (inklusive Standards und Vertretungs-Regel).",
        hints: [
          "Welche konkreten Planungs- und Überwachungsschritte gehören mit in die jeweilige Kette?",
          "Warum ist ein gemeinsam definierter Mindeststandard („Wann gilt die Küche abends als fertig?“) hilfreich?",
          "Wie funktioniert ein kurzes 10-Minuten-Wochenupdate ohne Mikromanagement?",
        ],
        model:
          "Statt loser Zurufe definieren alle Beteiligten zwei geschlossene Ketten inklusive Planung, Einkauf und Nachkontrolle: Die Kette „Küche & Vorrat“ umfasst Verbrauchsdaten prüfen, fehlende Grundvorräte nachkaufen, Spüllappen bei 60 °C wechseln und abends freie Arbeitsflächen nach dem gemeinsam vereinbarten Standard. Die Kette „Bad, Müll & Papierpost“ umfasst Müll-Termine, Nachkauf der 4 UBA-Grundreiniger, 1× Postschale sichten und Fristen vermerken. Beide Ketten haben eine kurze Checkliste am gemeinsamen Brett; in einem ruhigen 10-Minuten-Wochenupdate (z. B. Sonntag) werden Sondertermine und Vertretungen für Dienstreisen oder Krankheit abgestimmt — ohne tägliches Nachhaken im Kleinen.",
        criteria: [
          "Du definierst geschlossene Ketten inklusive Antizipieren, Nachkauf und Überwachung.",
          "Du verankerst klare, sachliche Mindeststandards statt stiller Erwartungen.",
          "Du integrierst eine kurze Wochenabstimmung und Vertretungsfähigkeit.",
        ],
      },
    },
    sourceIds: ["destatis-zve"],
  },

  {
    id: "zonen-kueche-familie",
    lb: 6,
    title: "Sichtbare Zonen: Brücken zu Küche, Erholung und Familie",
    subtitle: "FIFO + BZfE-Verbrauchsdatum · Freie Küchenfläche · Reizarme Ruhezonen",
    intro:
      "Ein klarer Lebensraum ist kein Selbstzweck, sondern das Fundament für gesunde Ernährung, erholsamen Schlaf und entspanntes Familienleben. Drei konkrete Zonen-Regeln schlagen die Brücke zu den übrigen Erwachsenen-Lernpfaden.",
    paragraphs: [
      "Der erste große Alltagshebel liegt in der Küche: Nach der revidierten Berichterstattung des Umweltbundesamtes (UBA, Berichtsjahr 2024) fielen in Deutschland rund 9,1 Millionen Tonnen Lebensmittelabfälle an — davon 4,74 Millionen Tonnen allein in privaten Haushalten, also 56,7 kg pro Kopf (trotz eines erfreulichen Rückgangs um 10,5 kg seit 2020 entsteht weiterhin gut die Hälfte aller Abfälle zu Hause). Zwei einfache Ordnungsregeln stoppen Doppelkäufe und vergessene Vorräte: Erstens bleibt die Haupt-Arbeitsfläche abends frei (niedrige Koch-Reibung für den nächsten Tag); zweitens gilt im Kühlschrank und Vorratsschrank das Sichtbarkeits- und FIFO-Prinzip (First In, First Out: Älteres nach vorn, ein sichtbares „Zuerst-verbrauchen“-Fach).",
      "Dabei gilt eine wichtige lebensmittelhygienische Ausnahme nach dem Bundeszentrum für Ernährung (BZfE): Mindesthaltbarkeitsdatum (MHD) und Verbrauchsdatum sind grundverschieden! Bis zum MHD garantiert der Hersteller die Qualität — nach Ablauf ist das Produkt oft noch völlig genießbar und wird mit Augen, Nase und Zunge geprüft. Sehr empfindliche Lebensmittel wie frisches Hackfleisch, Geflügel oder Fisch tragen dagegen ein Verbrauchsdatum („zu verbrauchen bis …“) und sollten nach Ablauf aus Gesundheitsgründen nicht mehr gegessen werden (BZfE). Für deine Kühlschrankordnung heißt das: Ein später gekauftes Produkt mit früherem Verbrauchsdatum gehört strikt nach vorn — das Verbrauchsdatum schlägt immer das Kaufdatum!",
      "Die zweite und dritte Brücke betreffen Erholung und Familie: Trenne Arbeits- und Erholungszonen sichtbar (Homeoffice-Unterlagen abends in eine geschlossene Box oder Klapplösung — keine offenen Arbeitsstapel neben dem Bett, um visuelle Reizkonkurrenz vor dem Schlafen zu vermeiden; McMains & Kastner, 2011). Und wo Kinder mitleben, gelten kindgerechte Rückgabezonen auf Augenhöhe (niedrige offene Kisten mit Symbolbildern für Spielzeug, während Reinigungsmittel, Medikamente und scharfe Gegenstände strikt hoch oder verschlossen außerhalb jeder Kinderreichweite bleiben; BfR, 2023). Vertiefungen zu gesunder Ernährung, erholsamem Schlaf und altersgerechtem Familienalltag warten in den Schwester-Lernpfaden „Gesunde Ernährung“, „Gesunder Körper“ und „Super-Eltern“.",
    ],
    takeaway:
      "Halte die Küchenfläche frei, nutze ein sichtbares „Zuerst-verbrauchen“-Fach mit der BZfE-Ausnahme (Verbrauchsdatum schlägt Kaufdatum!), trenne Arbeits- und Schlafzone sichtbar und verbinde niedrige Spielzeugkisten mit strikter Kindersicherheit bei Chemie.",
    figureId: "zonen-kueche-familie",
    quiz: {
      question:
        "Im Kühlschrank von Alex & Sam steht ein Joghurt (MHD noch 12 Tage, vor 5 Tagen gekauft) neben frischem Geflügel (heute gekauft, Verbrauchsdatum „zu verbrauchen bis morgen“). Was gehört nach vorn ins „Zuerst-verbrauchen“-Fach?",
      answer:
        "Das heute gekaufte Geflügel mit Verbrauchsdatum morgen — denn ein früheres Verbrauchsdatum schlägt die normale FIFO-Kaufreihenfolge strikt (BZfE).",
      wrong: [
        "Immer streng der älter gekaufte Joghurt, weil Kaufdatum beim FIFO-Prinzip niemals überschrieben werden darf.",
        "Keines von beiden, weil Verbrauchsdatum und Mindesthaltbarkeitsdatum laut BZfE exakt dasselbe bedeuten.",
      ],
      explanation:
        "Empfindliche Lebensmittel mit Verbrauchsdatum („zu verbrauchen bis“) sollten laut BZfE nach Ablauf nicht mehr gegessen werden; Produkte mit abgelaufenem MHD hingegen lassen sich mit Augen, Nase und Zunge prüfen.",
    },
    workshop: {
      kind: "classify",
      title: "Zonen- und Kühlschrank-Entscheidungen im Alltag von Alex & Sam prüfen",
      instruction:
        "Ordne jede Alltagssituation der passenden Zonen- oder Haltbarkeitsregel zu.",
      categories: [
        "Verbrauchsdatum strikt zuerst (BZfE)",
        "MHD-Sinnescheck / FIFO (Food-Waste-Stopp)",
        "Reizarme Ruhe- oder sichere Familienzone",
      ],
      entries: [
        {
          text: "Frisches Hackfleisch mit Aufdruck „zu verbrauchen bis heute“ liegt ganz hinten im Kühlschrank hinter älteren Käsepackungen.",
          target: 0,
          feedback:
            "Sofort nach vorn und heute verarbeiten (oder nach Ablauf nicht mehr essen): Verbrauchsdatum schlägt Kaufdatum (BZfE).",
        },
        {
          text: "Ein ungeöffneter Naturjoghurt hat gestern sein Mindesthaltbarkeitsdatum erreicht, riecht frisch und zeigt keinen Schimmel.",
          target: 1,
          feedback:
            "MHD ist kein Wegwerfdatum: mit Augen, Nase und Zunge prüfen und im „Zuerst-verbrauchen“-Fach rasch aufbrauchen (BZfE; UBA).",
        },
        {
          text: "Am Ende des Homeoffice-Tags wandern Laptop, Notizen und Ladekabel in eine geschlossene Schreibtischbox außerhalb des Schlafbereichs.",
          target: 2,
          feedback:
            "Schafft eine klare visuelle Grenze zwischen Erwerbsarbeit und Erholung am Abend (McMains & Kastner, 2011).",
        },
        {
          text: "Bausteine liegen in einer niedrigen offenen Bild-Kiste im Wohnzimmer; WC- und Spülmaschinen-Reiniger stehen hoch oben im verschlossenen Schrank.",
          target: 2,
          feedback:
            "Verbindet kindgerechtes Mitaufräumen (niedrige Reibung) mit strikter Kindersicherheit bei Reinigungsmitteln (BfR, 2023).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Kühlschrank von Alex & Sam landen jede Woche verdorbene Reste im Müll, weil neue Einkäufe einfach vor alte Packungen geschoben werden — und einmal wurde abgelaufenes Hackfleisch mit einem MHD-Joghurt verwechselt. Erkläre die FIFO-Ordnung samt BZfE-Datums-Ausnahme und einem einfachen „Zuerst-verbrauchen“-Fach.",
        hints: [
          "Was belegt das UBA (Berichtsjahr 2024) zur Rolle privater Haushalte bei Lebensmittelabfällen?",
          "Worin liegt laut BZfE der entscheidende Unterschied zwischen MHD und Verbrauchsdatum?",
          "Wie verhindert das sichtbare „Zuerst-verbrauchen“-Fach Doppelkäufe und Gesundheitsrisiken?",
        ],
        model:
          "Laut UBA (Berichtsjahr 2024) entstehen in Deutschland 4,74 Mio. Tonnen Lebensmittelabfälle — also 56,7 kg pro Kopf und gut die Hälfte der Gesamtmenge — in privaten Haushalten. Gegen vergessene Vorräte hilft klare Sichtbarkeit: neue Produkte nach hinten, ältere nach vorn (FIFO) sowie ein gut sichtbares „Zuerst-verbrauchen“-Fach auf Augenhöhe für offene Packungen und zeitnahe Reste. Dabei gilt zwingend die BZfE-Ausnahme: Produkte mit Mindesthaltbarkeitsdatum (MHD) werden nach Ablauf mit Augen, Nase und Zunge geprüft; empfindliche Waren wie Hackfleisch oder Geflügel mit Verbrauchsdatum („zu verbrauchen bis“) gehören unabhängig vom Kaufdatum strikt ganz nach vorn und dürfen nach Ablauf nicht mehr gegessen werden.",
        criteria: [
          "Du ordnest den Hebel im Privathaushalt mit den aktuellen UBA-Daten sachlich ein.",
          "Du trennst MHD (Sinnescheck nach Ablauf) und Verbrauchsdatum (Verzehrstopp nach Ablauf, schlägt Kaufdatum) nach BZfE präzise.",
          "Du beschreibst das sichtbare „Zuerst-verbrauchen“-Fach als einfache Alltagsroutine.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Alex & Sam leben in einer 3-Zimmer-Wohnung ohne separates Arbeitszimmer — das Homeoffice steht in einer Ecke des Schlafzimmers, und das Wohnzimmer teilen sich abends Erwachsene und ein vierjähriges Kind. Entwirf ein realistisches Zonen-Konzept für Schlafruhe, freies Kochen und sicheres Familien-Aufräumen.",
        hints: [
          "Wie trennst du die Homeoffice-Ecke abends visuell vom Schlafbereich?",
          "Welche Sicherheitsgrenze gilt trotz kindgerechter Spielzeugkisten im Haushalt?",
          "Welche Rolle spielt die abends freie Küchen-Arbeitsfläche für den nächsten Tag?",
        ],
        model:
          "Für die Homeoffice-Ecke im Schlafzimmer richte ich ein 2-Minuten-Feierabend-Ritual ein: Laptop, Unterlagen und Kabel verschwinden abends in einer geschlossenen Box oder Schublade (visuelle Ruhe statt offener Arbeitsreize neben dem Bett; McMains & Kastner, 2011). Im Wohnzimmer bekommt das Kind zwei niedrige, offene Kisten mit Symbolbildern (WIP-Limit auf Augenhöhe, damit Mitaufräumen spielerisch klappt), während Reinigungsmittel, Werkzeuge und Medikamente strikt im hochgelegenen bzw. kindersicher verschlossenen Schrank bleiben (BfR, 2023). In der Küche stellt der kurze Abend-Reset eine freie Arbeitsfläche sicher und ein Blick ins „Zuerst-verbrauchen“-Fach steuert das Kochen am nächsten Tag.",
        criteria: [
          "Du entwirfst eine praxistaugliche visuelle Trennung von Arbeit und Schlaf ohne Extrazimmer.",
          "Du verbindest niedrige kindgerechte Rückgabezonen mit strikter Kindersicherheit bei Gefahrenstoffen.",
          "Du verknüpfst freie Küchenfläche und Kühlschrank-Sichtbarkeit als Brücke zum Alltagskochen.",
        ],
      },
    },
    sourceIds: ["bzfe-haltbarkeit", "uba-lebensmittel", "mcmains-kastner-2011", "bfr-vergiftung"],
  },

  {
    id: "wochen-quartals-rhythmus",
    lb: 6,
    title: "Wochen- und Quartalsrhythmus ohne Rückfall-Drama",
    subtitle: "Wochen-, Monats- & Quartalsanker · Fresh-Start-Effekt · Sachlich neu starten",
    intro:
      "Einzelne gute Tage verändern noch keinen Alltag — und ein chaotisches Wochenende ruiniert kein gutes System. Wer alle Bausteine aus LB 1 bis LB 6 in drei schlanke Rhythmus-Ebenen packt, bleibt selbst nach Krankheit, Urlaub oder Stresswochen gelassen auf Kurs.",
    paragraphs: [
      "Fast alle Ordnungs- und Pflegeroutinen, die du in diesem Lernpfad gelernt hast, folgen nicht dem täglichen Stress, sondern drei ruhigen Zeitebenen: 1. Täglich (12 Minuten — oder an schweren Tagen der 3-Minuten-Niedrigenergie-Modus): freie Küchenfläche, Müll, Geschirr in die Maschine, Stoßlüften und Vorsortieren in die Wäschekörbe. 2. Wöchentlich (ca. 30 bis 45 Minuten an einem festen Anker, z. B. Samstagvormittag oder Sonntag): die eine Postschale leeren, Spüllappen und Handtücher bei 60 °C mit Vollwaschpulver waschen, Kühlschrank-„Zuerst-verbrauchen“-Fach prüfen und 10 Minuten gemeinsames Wochenupdate für Termine und Zuständigkeiten.",
      "3. Monatlich bis halbjährlich (15 bis 30 Minuten): mindestens einmal monatlich die 60-°C-Maschinenpflege mit Vollwaschpulver (bzw. alle zwei Wochen nach BZgA/BIÖG) inklusive Flusensieb- und Dichtungs-Check, vierteljährlich das kurze Offline-Backup-Update samt Stichproben-Test (LB 5) sowie zweimal im Jahr der Saisonwechsel im Kleiderschrank (Winter-Wolle sauber gewaschen und dicht vor Kleidermotten geschützt in die Saisonbox, Sommerteile luftig einräumen; LB 4). Einmal im Jahr genügt ein 20-Minuten-Fristen-Check im Jahresordner, um abgelaufene Belege datenschutzgerecht auszusortieren.",
      "Der wichtigste Schutz gegen dauerhafte Aufgabe ist schließlich der Umgang mit unvermeidlichen Unterbrechungen (Krankheit, Dienstreise, Schulferien, Erschöpfung). Gewohnheitsforschung zeigt, dass einzelne verpasste Tage den langfristigen Gewohnheitsaufbau kaum schädigen (Lally et al., 2010; Gardner, Lally & Wardle, 2012) — und zeitliche Orientierungspunkte wie Montagmorgen, Monatsanfang oder der erste Tag nach dem Urlaub wirken als „Fresh Start“-Anker, die den sachlichen Neustart erleichtern (Dai, Milkman & Riis, 2014). Statt nach einer Chaos-Woche aus Schuldgefühl einen erschöpfenden Sechs-Stunden-Großputz zu starten, greifst du schlicht zum 3-Minuten-Einstieg, baust den Rückstau mit leichtem Kapazitätspuffer über zwei bis drei Tage ab (LB 1) und lässt das System wieder für dich arbeiten. Und falls anhaltende Erschöpfung oder Überforderung über Wochen bleibt, hol dir frühzeitig und ohne Scham Unterstützung — etwa über Hausarztpraxis, Familien- oder Schuldnerberatung.",
    ],
    takeaway:
      "Bündele alle Routinen aus LB 1 bis LB 6 in drei schlanke Rhythmen (Tagesreset / Wochen-Anker / Monats- & Saison-Check) und nutze nach Aussetzern sachliche Fresh-Start-Anker statt Schuldgefühl oder Großputz-Drama.",
    figureId: "wochen-quartals-rhythmus",
    quiz: {
      question:
        "Nach einer zweiwöchigen Krankheitswelle ist die Wohnung durcheinander und die Postschale voll. Welche Rückkehr-Strategie ist am tragfähigsten?",
      answer:
        "Ohne Schuldgefühl an einem klaren Fresh-Start-Anker mit dem 3-Minuten-Basisreset starten, Post nach Frist sichern und den Rückstau über zwei bis drei Tage mit Puffer abbauen.",
      wrong: [
        "Das gesamte System als gescheitert abschreiben und erst im nächsten Kalenderjahr wieder neu anfangen.",
        "Trotz Erschöpfung nachts sechs Stunden am Stück alle Schränke komplett ausräumen.",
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
          text: "Wöchentlicher 30-Minuten-Anker: Postschale abarbeiten, Spüllappen bei 60 °C waschen, „Zuerst-verbrauchen“-Fach prüfen und 10-Minuten-Wochenupdate.",
          target: 1,
          feedback:
            "Wöchentlicher Fluss-Anker: fängt Fristen, Hygiene und gemeinsame Abstimmung zuverlässig ab.",
        },
        {
          text: "Monatlicher bis quartalsweiser Kurzcheck: 60-°C-Maschinenpflege mit Vollwaschpulver, Flusensieb prüfen und Offline-Backup samt Stichprobe aktualisieren.",
          target: 2,
          feedback:
            "Verlängert Gerätelebensdauer und schließt stille Daten- oder Biofilm-Risiken.",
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
          "Welche vier Aufgaben bündelt der feste Wochen-Anker (Post, 60-°C-Lappen, Kühlschrank, Mental-Load-Update)?",
          "Was sichern Monats-, Quartals- und Saison-Checks (Maschinenpflege, Offline-Backup, Saison-Wolle, Fristen)?",
        ],
        model:
          "Täglich (12 min, an schweren Tagen 3 min): Stoßlüften (LB 2), Geschirr direkt in die Maschine & freie Küchenfläche (LB 1/6), Kleidung auf Lüfthaken oder in 3 Vorsortier-Körbe (LB 3/4), Werbung am Briefkasten aussortieren (LB 5). Wöchentlich (30–45 min am Samstag/Sonntag): Eine Postschale abarbeiten (LB 5), Spüllappen & Handtücher bei 60 °C mit Vollwaschpulver waschen (LB 2/3), „Zuerst-verbrauchen“-Fach im Kühlschrank prüfen (LB 6) und 10-Minuten-Wochenupdate zu Ketten und Vertretung (LB 6). Monatlich bis halbjährlich (15–30 min): 60-°C-Maschinenpflege & Flusensieb (LB 3), vierteljährlich Offline-Backup + Stichprobentest (LB 5), halbjährlich Saisonwechsel mit sauber gelagerter Wolle (LB 4) und jährlich abgelaufene Belege schreddern (LB 5).",
        criteria: [
          "Du verknüpfst konkrete Bausteine aus allen sechs Lernbereichen logisch auf den drei Zeitebenen.",
          "Du planst realistische, kurze Zeitfenster inklusive 3-Minuten-Niedrigenergie-Option.",
          "Du verbindest physische Ordnung, Raumklima/Hygiene, Textilpflege, Digital-Backup und gemeinsame Abstimmung.",
        ],
      },
      2: {
        prompt:
          "Transferfall: Nach zwei Wochen Grippewelle im Haushalt von Alex & Sam ist fast jede Routine aus dem Takt geraten: Wäscheberge, volle Postschale, abgelaufene Lebensmittel im Kühlschrank und Gereiztheit zwischen beiden. Beschreibe einen ruhigen 3-Tage-Wiedereinstiegsplan nach Fresh-Start-Prinzip (Dai et al., 2014) und Fluss-Kapazität (LB 1).",
        hints: [
          "Womit startest du am Tag 1 in 15 Minuten (höchste Konsequenz zuerst: Gesundheit, Fristen, freie Basisfläche)?",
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
    sourceIds: ["gardner-lally-2012", "uba-waschen", "bsi-backup", "uba-motten"],
  },
];
