import type { Lesson } from "../model/types";

export const LB4_LESSONS: readonly Lesson[] = [
  {
    id: "unfallschutz-wasser-knopfzellen",
    lb: 4,
    title: "Akute Unfallprävention: Stilles Ertrinken, Knopfzellen, Sturz & Verbrühung",
    subtitle: "Die vier schwersten vermeidbaren Alltagsrisiken (0–10 Jahre) sicher beherrschen — ohne überängstliches Verbot-Klima",
    intro:
      "Kinder brauchen Bewegung und freies Entdecken — gleichzeitig sind Kinderunfälle laut Bundesministerium für Gesundheit (BMG) die häufigste Todesursache für Kinder ab einem Jahr in Deutschland und Europa (rund 1,9 Millionen ärztlich versorgte Unfallverletzungen unter 15 Jahren pro Jahr). Wer die wenigen wirklich kritischen Mechanismen kennt, schützt zuverlässig und bleibt im Alltag gelassen.",
    paragraphs: [
      "Daten des BMG (KiGGS 2014–2017; Saß et al. 2014) und der Bundesarbeitsgemeinschaft Mehr Sicherheit für Kinder (BAG) zeigen ein klares Muster: Im ersten Lebensjahr passieren Unfälle überwiegend zu Hause, mit wachsender Mobilität kommen Garten, Wasser, Spielplatz und Verkehr hinzu. Ein Cochrane-Review (Kendrick et al. 2012) zeigt, dass häusliche Sicherheitsaufklärung vor allem konkretes Sicherheitsverhalten nachweislich verbessert (etwa Treppengitter, sichere Heißwassertemperatur und sichere Lagerung von Medikamenten und Reinigern); für einen Rückgang tatsächlicher Verletzungen fanden die Autoren dagegen nur begrenzte Hinweise („some evidence“) — und für thermische Verletzungen oder Vergiftungen allein noch keinen eigenen Wirksamkeitsnachweis. Die praktischen Schutzmaßnahmen selbst stützen sich deshalb klar auf die Empfehlungen der BAG und des BfR.",
      "1. Stilles Ertrinken (BAG): Mehr als jeder fünfte tödliche Kinderunfall ist ein Ertrinkungsunfall. Kleine Kinder ertrinken bereits in wenigen Zentimetern Wasser — in der Badewanne, im Planschbecken, im Gartenteich oder in einer Regentonne — binnen Sekunden völlig lautlos, ohne zu schreien oder zu winken. Die BAG stellt unmissverständlich klar: Schwimmflügel und Auftriebshilfen sind kein zuverlässiger Schutz vor Ertrinken. Am und im Wasser zählt nur permanente aktive Griffnähe einer ausdrücklich zuständigen erwachsenen Person (ältere Geschwister ersetzen keine Aufsicht), und mobile Planschbecken werden sofort nach Gebrauch ausgeleert. Frühe Schwimmkurse senken das Risiko laut Fall-Kontroll-Studie (Brenner et al. 2009), ersetzen aber niemals Aufsicht und bauliche Sicherung.",
      "2. Knopfzellen-Batterien (BfR & ESPGHAN): Verschluckte Knopfzellen können in der Speiseröhre durch Stromfluss binnen kurzer Zeit lebensgefährliche Verätzungen und Gewebeperforationen auslösen — oft noch bevor deutliche Symptome auftreten. Laut Bundesinstitut für Risikobewertung (BfR) gilt deshalb: Schon beim bloßen Verdacht auf eine verschluckte Knopfzelle — oder eine Knopfzelle in Nase oder Ohr — unverzüglich Kinderklinik oder Notaufnahme aufsuchen (bei akuter Notlage Notruf 112). Nach dem ESPGHAN-Positionspapier (Mubarak et al. 2021) niemals Erbrechen auslösen; eine in der Speiseröhre steckende Knopfzelle sollte möglichst innerhalb von weniger als 2 Stunden entfernt werden. Vorbeugend gehören alle Batteriefächer verschraubt und leere Zellen sofort kindersicher entsorgt.",
      "3. Stürze & Verbrühungen (BAG): Stürze stehen in jeder Altersgruppe auf Platz 1 der Kinderunfälle — pro Jahr kommen laut BAG etwa 125 000 Kinder unter fünf Jahren mit Sturzverletzungen in die Arztpraxis (typisch beim Säugling: Wickeltisch; beim Kleinkind: Treppen und ungesicherte Fenster). Regel am Wickeltisch: immer eine Hand am Baby behalten oder das Kind kurz sicher auf den Boden legen. Bei Hitze verzeichnen Arztpraxen laut BAG jährlich etwa 30 000 Kinder mit Verbrennungen und Verbrühungen (rund 7 000 im Krankenhaus); mehr als zwei Drittel der Verbrühungsunfälle treffen Kleinkinder, und Kinder bis zwei Jahre bilden die Hochrisikogruppe — meist durch heiße Getränke, Wasserkocher oder Herd. Deshalb: keine heißen Getränke mit Baby auf dem Arm, Kabel und Topfgriffe nach hinten drehen, Herdschutzgitter und Temperaturbegrenzer am Wasserhahn prüfen.",
      "4. Haushaltschemie & Vergiftungen (BAG, BIÖG & BfR): Bunte Waschmittel-Caps, Reinigungsmittel und Medikamente wirken auf Kleinkinder wie Süßigkeiten. Sie gehören konsequent hoch und verschlossen gelagert (ausführlich im Schwesterpaket Meister der Klarheit und Ordnung; Kleinkind-Essenssicherheit zu Honig < 1 Jahr, Nüssen und Trauben im Schwesterpaket Gesunde Ernährung). Bei Vergiftungsverdacht sofort die regionale 24/7-Giftinformationszentrale (BfR-/BIÖG-Liste) oder bei akuten Symptomen 112 anrufen — laut BIÖG („Im Vergiftungsfall handeln“) auf keinen Fall Erbrechen auslösen und keine Milch geben.",
    ],
    takeaway:
      "Vier Schutzregeln retten Leben: am Wasser permanente erwachsene Griffnähe (Schwimmflügel kein Schutz, BAG); bei Knopfzellen-Verdacht sofort Kinderklinik/Notaufnahme bzw. 112 ohne Erbrechen (BfR/ESPGHAN); eine Hand am Wickeltisch; keine heißen Getränke mit Kind auf dem Arm.",
    safetyNote: {
      title: "Akut-Regeln: Stilles Ertrinken, Knopfzellen & Vergiftung (24/7)",
      body: "Verdacht auf Knopfzelle (verschluckt, Nase oder Ohr): SOFORT Kinderklinik / Notaufnahme (bei akuter Notlage 112), KEIN Erbrechen auslösen (BfR; ESPGHAN < 2 Std.). Vergiftungsverdacht (Reiniger, Medikamente, Pflanzen): regionale 24/7-Giftnotrufzentrale (BfR/BIÖG) oder bei Atemnot/Bewusstlosigkeit sofort 112. Am Wasser (auch 20 cm Planschbecken): permanente erwachsene Griffnähe, Becken danach sofort leeren.",
    },
    figureId: "acute-hazards-home",
    lab: "child-safety",
    quiz: {
      question:
        "Das unverschraubte Batteriefach einer Lichterkette steht offen, eine flache Knopfzelle fehlt, und Noah (3 Jahre) wirkt nach kurzem Husten wieder munter. Was ist richtig?",
      answer:
        "Auch ohne Symptome unverzüglich eine Kinderklinik oder Notaufnahme aufsuchen (bei akuter Notlage Notruf 112) und KEIN Erbrechen auslösen.",
      wrong: [
        "Erst einmal abwarten und beobachten, ob in den nächsten Stunden Bauchschmerzen auftreten, und reichlich Wasser zum Nachspülen geben.",
        "Sofort Erbrechen auslösen, damit die Batterie wieder aus dem Magen kommt, und gleich am nächsten Morgen zur Kontrolle zum Kinderarzt gehen.",
      ],
      explanation:
        "Laut BfR und ESPGHAN (Mubarak et al. 2021) können verschluckte Knopfzellen die Speiseröhre binnen kurzer Zeit schwer verätzen, oft bevor äußere Symptome auftreten. Deshalb niemals abwarten und kein Erbrechen auslösen — sofort in die Kinderklinik!",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Vier akute Unfallrisiken dem richtigen Schutzprinzip zuordnen",
      instruction:
        "Ordne jede häusliche Szene dem passenden akuten Schutzprinzip zu.",
      categories: [
        "Wasser / Ertrinkungsschutz (BAG)",
        "Knopfzellen / Vergiftung (BfR)",
        "Sturzschutz (BAG)",
        "Verbrühungsschutz (BAG)",
      ],
      entries: [
        {
          text: "Im 20 cm tiefen Planschbecken trägt Mika Schwimmflügel, während die Eltern kurz in die Küche gehen wollen.",
          target: 0,
          feedback:
            "Ertrinken geschieht lautlos in wenigen Zentimetern Wasser — Schwimmflügel ersetzen niemals erwachsene Griffnähe.",
        },
        {
          text: "Die Fernbedienung liegt auf dem Sofatisch mit losem Batteriefachdeckel und flacher Lithium-Zelle.",
          target: 1,
          feedback:
            "Batteriefächer verschrauben und Knopfzellen unerreichbar lagern; bei Verdacht sofort Kinderklinik/Notaufnahme.",
        },
        {
          text: "Auf dem Wickeltisch liegt Mika (5 Mon.) — das Telefon klingelt zwei Schritte entfernt.",
          target: 2,
          feedback:
            "Wickeltischstürze sind der klassische Säuglingsunfall — immer eine Hand am Kind oder Baby sicher auf den Boden legen.",
        },
        {
          text: "Alex trinkt heißen Kaffee mit Mika auf dem Arm, daneben hängt das Kabel des Wasserkochers herunter.",
          target: 3,
          feedback:
            "Heißgetränke und Wasserkocher sind die Hauptauslöser schwerer Kleinkind-Verbrühungen — beides strikt auf Abstand halten.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex und Sam planen ein Gartenfest mit Planschbecken, Grill/Kaffee und Nachbarskindern (Mika 2 J., Noah 4 J., Lina 7 J.). Entwirf eine kurze, umsetzbare Sicherheits-Checkliste für Wasser, Heißgetränke und versteckte Kleinteile/Batterien.",
        hints: [
          "Lege eine klare erwachsene Wasseraufsicht in Griffnähe fest (keine Delegation an Lina oder Schwimmflügel) und plane das Ausleeren ein.",
          "Trenne Kaffee/Heißes räumlich vom Spielbereich kleiner Kinder.",
          "Prüfe Garten-Lichterketten/Fernbedienungen auf verschraubte Batteriefächer und habe Giftnotruf/112 parat.",
        ],
        model:
          "1) Wasser (BAG): Solange Wasser im Planschbecken ist, übernimmt immer genau eine benannte erwachsene Person im Wechsel die aktive Griffnähe-Aufsicht (weder Schwimmflügel noch die 7-jährige Lina ersetzen Aufsicht); direkt nach dem Planschen wird das Becken ausgeleert. 2) Hitze/Verbrühung (BAG): Heiße Kaffeetassen und Thermoskannen stehen nur auf dem hohen Stehtisch abseits der Spieldecke — niemand trägt heiße Getränke mit Mika auf dem Arm. 3) Knopfzellen & Kleinteile (BfR): Alle Lichterketten-Batteriefächer werden vorab geprüft/verschraubt; für Notfälle liegen regionale Giftnotrufnummer und 112 griffbereit.",
        criteria: [
          "Ich regle eine benannte erwachsene Wasseraufsicht in Griffnähe plus sofortiges Ausleeren (kein Vertrauen auf Schwimmflügel/Geschwister).",
          "Ich schütze konsequent vor Heißgetränken und Verbrühungen.",
          "Ich denke an verschraubte Batteriefächer/Knopfzellen und klare Notfallwege.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Nachbarin Kim entdeckt abends, dass Noah (3 Jahre) eine aufgeschraubte Taschenlampe in der Hand hält und eine Knopfzelle fehlt. Ein Freund sagt am Telefon: „Solange er nicht weint, warte bis morgen früh beim Kinderarzt.“ Formuliere Kims Entscheidung und begründe sie mit BfR und ESPGHAN.",
        hints: [
          "Lehne jedes Abwarten klar ab — begründe mit der schnellen Stromfluss-Verätzung auch ohne frühe Symptome.",
          "Nenne den sofortigen Weg (Kinderklinik/Notaufnahme, bei Atemnot/Notfall 112) und das Verbot, Erbrechen auszulösen.",
          "Ergänze die Präventionsmaßnahme für den Haushalt danach.",
        ],
        model:
          "Kim wartet keinesfalls bis morgen früh, sondern fährt sofort mit Noah in die nächste Kinderklinik bzw. Notaufnahme (bei Hustennot, Speichelfluss oder akuter Verschlechterung sofort Notruf 112) und löst kein Erbrechen aus. Nach BfR und dem ESPGHAN-Positionspapier (Mubarak et al. 2021) erzeugen Knopfzellen in der Speiseröhre durch Stromfluss binnen kurzer Zeit schwere Verätzungen — oft bevor ein Kind Schmerzen zeigt; eine Entfernung sollte möglichst in unter 2 Stunden erfolgen. Zuhause prüft Kim anschließend alle Geräte mit Knopfzellen und sichert Batteriefächer konsequent.",
        criteria: [
          "Ich widerspreche dem Abwarten eindeutig und erkläre das symptomarme Verätzungsrisiko.",
          "Ich nenne Kinderklinik/Notaufnahme bzw. 112 und schließe Erbrechen-Auslösen ausdrücklich aus.",
          "Ich ergänze die anschließende Haushaltssicherung der Batteriefächer.",
        ],
      },
    },
    sourceIds: [
      "bmg-kinderunfaelle",
      "bioeg-sicher-aufwachsen",
      "bag-unfallarten",
      "bag-ertrinken",
      "bag-schwimmhilfen",
      "bag-sturz",
      "bag-verbruehung",
      "bag-vergiftung",
      "bfr-knopfzellen",
      "bfr-giftzentren",
      "bioeg-giftnotruf",
      "bioeg-vergiftungsfall",
    ],
    studyCitations: [
      "Saß, Poethko-Müller & Rommel (2014), Bundesgesundheitsblatt (KiGGS-Unfalldaten)",
      "Kendrick et al. (2012), Cochrane Database (Home Safety Education & Equipment)",
      "Brenner et al. (2009), Arch Pediatr Adolesc Med (Swimming Lessons & Drowning)",
      "Mubarak et al. (2021), JPGN (ESPGHAN Button Battery Position Paper)",
    ],
  },

  {
    id: "verkehr-vorsorge-notfall",
    lb: 4,
    title: "Verkehrssicherheit (§§ 21, 21a StVO), Vorsorge (U1–U9 + neue U10), STIKO & Notfallkette",
    subtitle: "Gesetz und Empfehlung sauber trennen, Vorsorgetermine im Gelben Heft nutzen und im Ernstfall sicher wählen",
    intro:
      "Darf Lina (6 Jahre, 122 cm) auf der 5-Minuten-Strecke mal ohne Sitzerhöhung mitfahren? Ist der Fahrradhelm in Deutschland eigentlich Pflicht? Und was ändert sich durch die neue U10 im Gelben Heft? Wer Gesetz, Empfehlung und Vorsorge klar auseinanderhält, handelt im Alltag souverän und ohne Panik.",
    paragraphs: [
      "Im Straßenverkehr lohnt die exakte Trennung zwischen gesetzlicher Pflicht und dringender Sicherheitsempfehlung: Nach § 21 Abs. 1a StVO dürfen Kinder bis zum vollendeten 12. Lebensjahr, die kleiner als 150 cm sind, in Kraftfahrzeugen auf gegurteten Sitzen grundsätzlich nur mit amtlich genehmigten Kinderrückhalteeinrichtungen mitgenommen werden — es gibt im regulären Pkw KEINE Kurzstrecken-Ausnahme (auch nicht für 500 Meter zur Kita oder Schule). Erst wenn eine der beiden Grenzen erreicht ist (12 Jahre vollendet ODER mindestens 150 cm groß), endet die Pflicht. Wichtig für Alltagsfälle sind die drei engen gesetzlichen Ausnahmen in § 21 Abs. 1a Satz 2 StVO: (1) Kraftomnibusse über 3,5 t, (2) Kinder ab dem vollendeten 3. Lebensjahr auf Rücksitzen mit dem normalen Gurt, wenn wegen der Sicherung anderer Personen kein weiterer Kindersitz befestigt werden kann, sowie (3) eine eng begrenzte Sonderregelung für Taxis.",
      "Ganz anders ist die Rechtslage beim Fahrradhelm: § 21a Abs. 2 StVO schreibt Schutzhelme nur für Krafträder und bestimmte offene Kraftfahrzeuge über 20 km/h vor — eine gesetzliche Fahrradhelmpflicht existiert in Deutschland nicht. Dennoch bleibt ein gut sitzender Fahrradhelm ab Laufrad, Fahrrad-Kindersitz und Kinderfahrrad eine dringende Sicherheitsempfehlung zum Schutz vor schweren Kopfverletzungen. Wichtige Praxisregel der BAG („Richtiges Verhalten auf dem Spielplatz“): Vor dem Klettern auf Spielplatzgeräten den Helm wegen Strangulationsgefahr unbedingt abnehmen!",
      "Präventive Medizin begleitet Familien kostenfrei über die Kinder-Richtlinie des Gemeinsamen Bundesausschusses (G-BA) im Gelben Heft: Die regulären Früherkennungsuntersuchungen U1 bis U9 reichen von der Geburt bis zum vollendeten 6. Lebensjahr und prüfen Wachstum, Sehen, Hören, Motorik, Sprache und seelische Entwicklung, ergänzt durch die J1 im Jugendalter. Um die lange Lücke zwischen U9 (um den 5. Geburtstag) und J1 zu schließen, hat der G-BA am 20. August 2026 die neue U10 für 9- bis 10-Jährige beschlossen (veröffentlicht im Bundesanzeiger am 17. Dezember 2026, in Kraft getreten am 18. Dezember 2026). Schwerpunkte der neuen U10 sind Übergewicht, körperliche Aktivität, digitaler Medienkonsum, psychische Auffälligkeiten (mit Fragebogen zur gesundheitsbezogenen Lebensqualität), Familienanamnese (z. B. familiäre Hypercholesterinämie) sowie Impfberatung (insb. HPV); zugleich wird die J1-Dokumentation ins Gelbe Heft aufgenommen. Wichtig zum Übergangsstand (Stand Dezember 2026): Erst nachdem der Bewertungsausschuss innerhalb von 6 Monaten die ärztliche Vergütung im EBM festgelegt hat, wird die U10 regulär in den Kinderarztpraxen als Kassenleistung durchgeführt.",
      "Zur sachlichen Vorsorge gehören außerdem der aktuelle Impfkalender der Ständigen Impfkommission (STIKO am RKI) — als fundierte Gesprächsgrundlage mit der Kinderarztpraxis ohne Moraldruck — sowie regelmäßige Auffrischungskurse „Erste Hilfe am Kind“ (BIÖG), damit Eltern bei Fieberkrampf, Verschlucken oder Bewusstlosigkeit routiniert handeln können.",
      "Für akute Situationen hilft eine klare dreistufige Notfallkette: 1) Notruf 112 (24/7) bei jeder akuten Lebensgefahr, Atemnot, Bewusstlosigkeit, starker Blutung, schwerem Unfall, Verdacht auf Schütteltrauma oder Knopfzellen-Notfall; 2) Ärztlicher Bereitschaftsdienst 116 117 (24/7) bei dringenden, aber nicht lebensbedrohlichen Beschwerden außerhalb der Praxiszeiten; 3) Regionale Giftinformationszentralen (BfR/BIÖG, 24/7) bei Vergiftungsverdacht mit Haushaltsmitteln, Medikamenten oder Pflanzen (laut BIÖG kein Erbrechen auslösen und keine Milch geben).",
    ],
    takeaway:
      "§ 21 Abs. 1a StVO verpflichtet zum Kindersitz bis 12 Jahre / < 150 cm; der Fahrradhelm ist dagegen keine Pflicht (§ 21a StVO), aber dringende Empfehlung. U1–U9 (plus beschlossene U10 für 9–10 J. nach EBM-Start), STIKO, Erste-Hilfe-Kurse und 112 vs. 116 117 sichern den Rahmen.",
    safetyNote: {
      title: "Notfallkette 112 vs. 116 117 vs. Giftnotruf & Helm-Hinweis",
      body: "Bei Lebensgefahr, Atemnot, Bewusstlosigkeit oder schwerem Unfall sofort 112 wählen; bei dringenden Beschwerden ohne Lebensgefahr außerhalb der Praxiszeiten 116 117; bei Vergiftungsverdacht die regionale 24/7-Giftinformationszentrale (BfR/BIÖG). Fahrradhelm auf Laufrad/Rad tragen — aber vor dem Klettern auf Spielgeräten unbedingt abnehmen.",
    },
    figureId: "traffic-u10-emergency",
    quiz: {
      question:
        "Welche Aussage trennt die deutsche Rechtslage zu Kindersitz und Fahrradhelm (§§ 21, 21a StVO) exakt richtig?",
      answer:
        "Im Pkw gilt Kindersitzpflicht bis zum vollendeten 12. Lebensjahr unter 150 cm; auf dem Fahrrad ist der Helm keine Pflicht, aber dringend empfohlen.",
      wrong: [
        "Sowohl der Kindersitz im Pkw als auch der Fahrradhelm auf dem Schulweg sind für Kinder bis zum vollendeten 12. Lebensjahr in der StVO vorgeschrieben.",
        "Auf kurzen Fahrten unter 1 Kilometer im Wohngebiet darf ein 6-jähriges Kind ausnahmsweise ohne Kindersitz und nur mit dem Erwachsenengurt fahren.",
      ],
      explanation:
        "§ 21 Abs. 1a StVO kennt keine Kurzstrecken-Ausnahme für Kinder unter 12 Jahren und unter 150 cm. § 21a Abs. 2 StVO gilt nur für Krafträder und offene Kraftfahrzeuge > 20 km/h — nicht für Fahrräder.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Gesetz, Empfehlung, Vorsorge oder Akutnotfall?",
      instruction:
        "Ordne vier Alltagssituationen aus Verkehr, Vorsorge und Notfall der passenden Kategorie zu.",
      categories: [
        "Gesetzliche Pflicht (§ 21 StVO)",
        "Dringende Empfehlung (ohne Pflicht)",
        "Vorsorge (G-BA / STIKO)",
        "Notfallkette (112 / 116 117 / Gift)",
      ],
      entries: [
        {
          text: "Lina (6 Jahre, 122 cm) soll 800 m im Auto mit zur Schule genommen werden — geeigneter Kindersitz nötig.",
          target: 0,
          feedback:
            "§ 21 Abs. 1a StVO schreibt Kinderrückhalteeinrichtungen bis zum vollendeten 12. Lebensjahr (< 150 cm) im regulären Pkw ohne Kurzstrecken-Ausnahme vor (Satz 2 regelt nur enge Sonderfälle wie Busse > 3,5 t, Taxis oder eine beengte Rückbank ab 3 J.).",
        },
        {
          text: "Noah (4 Jahre) fährt Laufrad auf dem Gehweg — gut sitzender Helm schützt den Kopf (zum Klettern abnehmen).",
          target: 1,
          feedback:
            "Keine gesetzliche Fahrradhelmpflicht nach § 21a StVO, aber eine klare, dringende Schutzempfehlung (Helm vor dem Klettern abnehmen laut BAG).",
        },
        {
          text: "Die neue G-BA-U10 (9–10 J.) prüft u. a. Bewegung, Medienkonsum, psychische Gesundheit und HPV-Impfberatung nach EBM-Start.",
          target: 2,
          feedback:
            "Beschluss vom 20. August 2026 (in Kraft 18. Dezember 2026); reguläre Praxisdurchführung nach 6-Monats-EBM-Festlegung.",
        },
        {
          text: "Mika (2 Jahre) atmet plötzlich pfeifend und ringt nach Luft — sofort 112 wählen statt auf einen Praxistermin zu warten.",
          target: 3,
          feedback:
            "Atemnot ist ein akuter Notfall für 112 (nicht 116 117).",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ein Vater aus der Kita behauptet: „Die U-Untersuchungen enden mit 5 Jahren komplett, und auf 1 km bis zum Bäcker reicht bei einem 6-Jährigen der normale Autogurt.“ Korrigiere beide Aussagen sachlich mit § 21 Abs. 1a StVO, U1–U9, der neuen G-BA-U10 (inkl. Übergangsstand) und J1.",
        hints: [
          "Nenne die exakten Grenzen aus § 21 Abs. 1a StVO (bis vollendetes 12. Lebensjahr UND kleiner als 150 cm — keine Kurzstrecken-Ausnahme).",
          "Erkläre U1–U9 bis zum 6. Lebensjahr, die J1 im Jugendalter sowie den G-BA-Beschluss zur neuen U10 für 9–10 Jahre.",
          "Erwähne ehrlich den Übergangsstand der U10 (in Kraft 18. Dezember 2026, regulärer Praxisstart nach EBM-Vergütungsbeschluss innerhalb von 6 Monaten).",
        ],
        model:
          "Im Auto gilt nach § 21 Abs. 1a StVO für reguläre Privatfahrten keine Kurzstrecken-Ausnahme: Kinder bis zum vollendeten 12. Lebensjahr, die kleiner als 150 cm sind, brauchen eine amtlich genehmigte Kinderrückhalteeinrichtung (die engen Satz-2-Ausnahmen gelten nur für Busse > 3,5 t, Taxis oder eine volle Rückbank ab 3 Jahren). Bei der Vorsorge begleiten zunächst U1 bis U9 bis zum vollendeten 6. Lebensjahr und später die J1 im Jugendalter. Um die Lücke dazwischen zu schließen, hat der G-BA am 20. August 2026 die neue U10 für 9- bis 10-Jährige beschlossen (in Kraft getreten am 18. Dezember 2026; Themen u. a. Bewegung, Medienkonsum, psychisches Wohlbefinden, Impfberatung). Sobald der Bewertungsausschuss innerhalb von 6 Monaten die EBM-Vergütung festlegt, starten die Kinderarztpraxen regulär mit der U10.",
        criteria: [
          "Ich nenne § 21 Abs. 1a StVO (12 Jahre / < 150 cm) ohne Kurzstrecken-Ausnahme korrekt.",
          "Ich erkläre U1–U9, J1 und die neue G-BA-U10 (9–10 Jahre) inklusive ihrer Schwerpunkte.",
          "Ich gebe den EBM-Übergangsstand sachlich und aktuell wieder.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Stelle für die Kühlschranktür von Alex, Sam und Kim eine knappe 3-Stufen-Notfallkarte zusammen, die 112, 116 117 und den Giftnotruf klar voneinander abgrenzt, und erkläre kurz, warum ein Auffrischungskurs „Erste Hilfe am Kind“ (BIÖG) sinnvoll ist.",
        hints: [
          "Grenze Lebensgefahr (112) sauber von dringenden Beschwerden ohne Lebensgefahr außerhalb der Sprechzeiten (116 117) ab.",
          "Nenne den 24/7-Giftnotruf (BfR/BIÖG-Liste) für Vergiftungsverdacht.",
          "Erwähne, dass praktisches Üben im Kurs im Ernstfall Handlungssicherheit gibt.",
        ],
        model:
          "Notfallkarte (alle 24/7): 1) 112 — Notruf bei Lebensgefahr, Atemnot, Bewusstlosigkeit, Krampfanfall, starker Blutung, schwerem Unfall, Verdacht auf Schütteltrauma oder akutem Knopfzellen-Notfall. 2) 116 117 — Ärztlicher Bereitschaftsdienst bei dringenden, nicht lebensbedrohlichen Beschwerden (z. B. hohes Fieber am Wochenende) außerhalb der Praxiszeiten. 3) Regionale Giftinformationszentrale (BfR/BIÖG-Liste) — sofort bei Verdacht auf Verschlucken von Reinigern, Medikamenten oder Giftpflanzen (laut BIÖG kein Erbrechen auslösen und keine Milch geben). Ein Kurs „Erste Hilfe am Kind“ (BIÖG) trainiert genau diese Handgriffe praktisch, sodass Eltern unter Adrenalin sicher reagieren können.",
        criteria: [
          "Ich trenne 112, 116 117 und regionale Giftnotrufzentrale eindeutig nach Anlass.",
          "Ich weise alle drei korrekt als 24/7-Stellen aus.",
          "Ich begründe den praktischen Nutzen eines Erste-Hilfe-am-Kind-Kurses.",
        ],
      },
    },
    sourceIds: [
      "stvo-21",
      "stvo-21a",
      "bag-spielplatz",
      "gba-kinder-richtlinie",
      "gba-u10-pm",
      "gba-u10-beschluss",
      "bioeg-u-untersuchungen",
      "rki-stiko-kalender",
      "bioeg-erste-hilfe-kurse",
      "kbv-116117",
      "bfr-giftzentren",
      "bioeg-giftnotruf",
      "bioeg-vergiftungsfall",
    ],
    studyCitations: [
      "G-BA Kinder-Richtlinie & U10-Beschluss (20. August 2026 / BAnz AT 17. Dezember 2026 B4 / in Kraft 18. Dezember 2026)",
    ],
  },

  {
    id: "bildschirmzeit-awmf-vorbild",
    lb: 4,
    title: "Altersgerechte Bildschirmzeiten (AWMF S2k 027-075) & Schutz vor Technoference",
    subtitle: "Klare medizinische Leitplanken von 0 bis 12 Jahren, Co-Viewing statt Panik und der Einfluss des elterlichen Smartphones",
    intro:
      "Kaum ein Thema sorgt in Familien schneller für Streit und Schuldgefühle als Bildschirme. Statt diffuser Bauchregeln oder technophober Panik hilft die deutsche kinderärztliche AWMF-S2k-Leitlinie 027-075 — kombiniert mit einem ehrlichen Blick auf unsere eigenen Smartphones.",
    paragraphs: [
      "Die AWMF-S2k-Leitlinie 027-075 (DGKJ u. a., Online-Ausgabe medienleitlinie.de) formuliert altersdifferenzierte Richtwerte für die freizeitliche Bildschirmnutzung: Unter 3 Jahren gilt konsequent 0 Minuten — keine aktive und auch keine passive Bildschirmnutzung (kein Hintergrund-Fernseher; Bilderbücher und kurze Hörmedien bleiben analoge Alternativen, BIÖG). Für 3 bis 6 Jahre empfiehlt die Leitlinie höchstens 30 Minuten an einzelnen Tagen und nur in gemeinsamer Anwesenheit der Eltern. Für 6 bis 9 Jahre gelten höchstens 30 bis 45 Minuten an einzelnen Tagen (Empfehlung 27) — zusätzlich sollen Kinder unter 9 Jahren keinen freien Internetzugang erhalten, auch nicht beaufsichtigt (Empfehlung 28), und keine eigene Spielkonsole besitzen (Empfehlung 29, Starker Konsens).",
      "Ab dem späten Grundschulalter öffnet die Leitlinie den Rahmen behutsam: Für 9 bis 12 Jahre nennt Empfehlung 30 höchstens 45 bis 60 Minuten täglich, möglichst gemeinsam genutzt und nachbesprochen. Empfehlung 32 beschränkt den Internetzugang auf beaufsichtigte Nutzung, und Empfehlung 31 rät, ein eigenes Smartphone mit eingeschränktem Internetzugang frühestens ab 9 Jahren, besser frühestens ab 12 Jahren zu überlassen. Für alle Altersstufen gemeinsam gelten vier goldene Familienregeln: Bildschirmmedien niemals zur Beruhigung, Belohnung oder Bestrafung einsetzen, keine Bildschirme beim Essen (und kein Essen vor dem Bildschirm), keine Bildschirmmedien in der letzten Stunde vor dem Schlafengehen (Empfehlung 5, Starker Konsens) sowie bewusstes elterliches Vorbild.",
      "Die empirische Forschung stützt diesen altersdifferenzierten Ansatz und schützt zugleich vor Übertreibung: In einer großen 3-Wellen-Längsschnittstudie (Madigan et al. 2019, JAMA Pediatrics; N = 2 441 Kinder) sagte höhere Bildschirmzeit bei 24 und 36 Monaten niedrigere Entwicklungs-Screening-Werte bei 36 bzw. 60 Monaten voraus (nicht umgekehrt). Eine Meta-Analyse zur Sprachentwicklung (Madigan et al. 2020, JAMA Pediatrics) zeigte einen wichtigen qualitativen Unterschied: Höhere Bildschirmzeit-Dauer und Hintergrund-TV korrelierten negativ mit kindlichen Sprachfähigkeiten, während qualitativ hochwertige Lerninhalte und gemeinsames Begleiten (Co-Viewing) positiv korrelierten.",
      "Gleichzeitig bleibt epistemische Nüchternheit wichtig: Die AWMF-027-075 ist eine S2k-Konsensleitlinie (kein höchstes S3-Evidenzlevel), und großskalige Re-Analysen bei älteren Kindern und Jugendlichen (Orben & Przybylski 2019, Nature Human Behaviour) fanden im Mittel nur sehr kleine pauschale Zusammenhänge zwischen Bildschirmzeit und Wohlbefinden. Darum geht es nicht um Panik bei einer einzelnen Kindersendung am Regentag, sondern um klaren Schutz in den frühen Jahren (0–6 J.), verlässliche Grenzen vor 9 Jahren, gute Inhalte und echtes Co-Viewing.",
      "Mindestens so wichtig wie Kinder-Bildschirmzeiten ist elterliche „Technoference“ — das häufige Unterbrechen gemeinsamer Momente durch Blicke aufs eigene Smartphone. McDaniel und Radesky (2018, Child Development; 170 Familien, Kinder im Mittel 3 Jahre) fanden einen Zusammenhang zwischen elterlicher Technoference (in den Modellen insbesondere mütterlicher Technoference) und erhöhten kindlichen Verhaltensproblemen, wobei die Autoren ausdrücklich betonen, dass die kausale Wirkrichtung offen bleibt. Praktisch überzeugt die Regel sofort: Handy beim Essen, beim Vorlesen und in bewussten 15-Minuten-Spielblöcken außer Sichtweite legen.",
    ],
    takeaway:
      "AWMF S2k 027-075: < 3 J. 0 Min. · 3–6 J. ≤ 30 Min. begleitet an einzelnen Tagen · 6–9 J. ≤ 30–45 Min. an einzelnen Tagen (kein freier Internetzugang & keine eigene Spielkonsole < 9 J.) · 9–12 J. ≤ 45–60 Min. täglich, Internet beaufsichtigt, Smartphone besser ab 12 J. Nie zur Beruhigung, beim Essen oder in der letzten Stunde vor dem Schlafen; Technoference senken.",
    safetyNote: {
      title: "Medizinische S2k-Leitlinie vs. pädagogische Ratgeber klar trennen",
      body: "Die kinderärztliche AWMF-S2k-Leitlinie 027-075 setzt besonders bis 9 Jahre enge Grenzen (an einzelnen Tagen statt täglich; unter 9 J. keine eigene Spielkonsole und kein freies Internet). Pädagogische Portale wie SCHAU HIN! und klicksafe ergänzen praktische Umsetzungshilfen wie Gesprächsleitfäden oder ab ca. 9–12 Jahren Wochenkontingente.",
    },
    figureId: "awmf-screen-bands",
    lab: "media-awmf",
    quiz: {
      question:
        "Was empfiehlt die AWMF-S2k-Leitlinie 027-075 ausdrücklich für Kinder zwischen 6 und 9 Jahren (Empfehlungen 27–29)?",
      answer:
        "Höchstens 30 bis 45 Minuten an einzelnen Tagen, kein freier Internetzugang (auch nicht beaufsichtigt) und keine eigene Spielkonsole.",
      wrong: [
        "Täglich 60 Minuten freie Medienzeit, beaufsichtigten freien Internetzugang sowie ab 7 Jahren eine eigene Spielkonsole im Kinderzimmer.",
        "Überhaupt keine Bildschirmmedien bis zum 12. Geburtstag, auch nicht gemeinsam mit den Eltern und auch nicht an einzelnen Tagen.",
      ],
      explanation:
        "Die AWMF-S2k-Leitlinie 027-075 zieht bei 9 Jahren eine klare Schwelle: Bis 9 Jahre höchstens 30–45 Min. an einzelnen Tagen, kein freier Internetzugang (Empf. 28) und keine eigene Spielkonsole (Empf. 29, Starker Konsens).",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Vier Altersstufen nach AWMF S2k 027-075 zuordnen",
      instruction:
        "Ordne jede Empfehlung der richtigen Altersstufe aus der AWMF-S2k-Leitlinie 027-075 zu.",
      categories: [
        "Unter 3 Jahre",
        "3 bis 6 Jahre",
        "6 bis 9 Jahre",
        "9 bis 12 Jahre",
      ],
      entries: [
        {
          text: "0 Minuten aktive oder passive Bildschirmnutzung (kein Hintergrund-TV, keine Beruhigungs-Videos).",
          target: 0,
          feedback:
            "In den ersten drei Lebensjahren rät die Leitlinie vollständig von Bildschirmmedien ab.",
        },
        {
          text: "Höchstens 30 Minuten an einzelnen Tagen — ausschließlich in gemeinsamer Anwesenheit der Eltern.",
          target: 1,
          feedback:
            "Im Kita-Alter (3–6 J.) kurz, nicht täglich und immer gemeinsam begleitet.",
        },
        {
          text: "Höchstens 30 bis 45 Minuten an einzelnen Tagen; kein freier Internetzugang und keine eigene Spielkonsole.",
          target: 2,
          feedback:
            "Empfehlungen 27–29 schützen das frühe Grundschulalter vor ungesteuertem Internet- und Konsolensog.",
        },
        {
          text: "Höchstens 45 bis 60 Minuten täglich, beaufsichtigter Internetzugang, Smartphone frühestens ab 9 / besser ab 12 Jahren.",
          target: 3,
          feedback:
            "Empfehlungen 30–32 begleiten den schrittweisen Einstieg vor der weiterführenden Schule.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Lina wird bald 8 Jahre alt und wünscht sich unbedingt eine eigene Spielkonsole fürs Kinderzimmer und freien YouTube-Zugang. Formuliere eine wertschätzende, klare Antwort von Alex und Sam auf Basis von AWMF S2k 027-075 (Empfehlungen 27–29) plus einer konkreten gemeinsamen Alternative.",
        hints: [
          "Erkenne Linas Wunsch an, ohne zu schimpfen oder Medien pauschal zu verteufeln.",
          "Begründe ruhig mit der 9-Jahres-Schwelle der AWMF-S2k-Leitlinie (keine eigene Konsole, kein freies Internet, 30–45 Min. an einzelnen Tagen).",
          "Schlage eine attraktive gemeinsame Alternative im Wohnzimmer (z. B. kurzes gemeinsames Spiel oder ausgewählte Sendung am Wochenende + analoge Aktivität) vor.",
        ],
        model:
          "Alex und Sam nehmen Linas Wunsch ernst: „Ich verstehe total, dass eine eigene Konsole spannend klingt, wenn andere davon erzählen.“ Danach halten sie den Rahmen ruhig fest: „Kinderärztliche Empfehlungen raten unter 9 Jahren ausdrücklich von einer eigenen Konsole im Kinderzimmer und von freiem Internet wie YouTube ab, weil Videos und Spiele gezielt festhalten. Deshalb bleiben wir mit 8 Jahren bei höchstens 30 bis 45 Minuten an einzelnen Tagen im Wohnzimmer — und suchen zusammen etwas Gutes aus. Zum Geburtstag schenken wir dir stattdessen ein Kooperations-Brettspiel und planen einen gemeinsamen Ausflug mit deiner Freundin.“",
        criteria: [
          "Ich greife den Wunsch wertschätzend auf, ohne Panik oder Beschämung.",
          "Ich nenne alle Kernpunkte der AWMF-Stufe 6–9 Jahre (≤ 30–45 Min. einz. Tage, keine eigene Konsole, kein freies Internet).",
          "Ich biete eine konkrete begleitete bzw. analoge Alternative an.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Alex merkt selbstkritisch, dass er beim Abendessen und auf dem Spielplatz oft „nur kurz“ Nachrichten checkt, während Mika (2 Jahre) unruhiger wird. Entwirf einen realistischen 3-Punkte-Anti-Technoference-Plan für den Haushalt und ordne die Evidenz (McDaniel & Radesky 2018; Madigan et al. 2020) nüchtern ein.",
        hints: [
          "Nenne drei alltagstaugliche, bildschirmfreie Ankerzeiten (z. B. Esstisch, Spielplatz-Start, Vorlesen).",
          "Stelle den Zusammenhang aus McDaniel & Radesky (2018) korrekt dar — inklusive dem Hinweis, dass die kausale Wirkrichtung offen bleibt.",
          "Verbinde das mit dem Unterschied zwischen schädlichem Hintergrund-TV und bewusstem Co-Viewing (Madigan et al. 2020).",
        ],
        model:
          "Anti-Technoference-Plan: 1) Fester „Handy-Parkplatz“ im Flur während aller Mahlzeiten (keine Bildschirme beim Essen, kein Hintergrund-TV). 2) Auf dem Spielplatz und nach der Kita bleiben Smartphones die ersten 20 Minuten stumm in der Tasche für echte Serve-and-Return-Präsenz. 3) Wenn doch ein wichtiger Anruf nötig ist, sagt Alex kurz laut, was er tut („Ich schaue eine Minute nach dem Zug und bin gleich wieder da“). Einordnung: McDaniel & Radesky (2018) zeigten einen Zusammenhang zwischen elterlicher Technoference und kindlicher Unruhe (wobei die kausale Richtung laut Autoren offen bleibt); zugleich korrelierten in der Meta-Analyse von Madigan et al. (2020) höhere Bildschirmzeit-Dauer und Hintergrund-TV negativ mit Sprache, während qualitativ gute Inhalte und Co-Viewing positiv zusammenhingen.",
        criteria: [
          "Ich definiere drei konkrete, alltagstaugliche Handy-Parkzonen im Familienalltag.",
          "Ich ordne McDaniel & Radesky (2018) ehrlich inklusive offener Kausalrichtung ein.",
          "Ich schließe Hintergrund-TV beim Essen konsequent aus.",
        ],
      },
    },
    sourceIds: [
      "awmf-medien-ueberblick",
      "awmf-medien-detail",
      "bioeg-medien-dauer",
      "bioeg-medien-0-3",
      "bioeg-medien-3-6",
      "schau-hin-bildschirmzeiten",
      "schau-hin-smartphone",
      "klicksafe-medienzeit",
      "klicksafe-0-6",
      "klicksafe-6-12",
    ],
    studyCitations: [
      "Madigan et al. (2019), JAMA Pediatrics (N = 2 441, Bildschirmzeit & Entwicklungs-Screening)",
      "Madigan et al. (2020), JAMA Pediatrics (Screen Use & Child Language Skills; Co-Viewing)",
      "McDaniel & Radesky (2018), Child Development (Technoference; kausale Wirkrichtung offen)",
      "Orben & Przybylski (2019), Nature Human Behaviour (nüchterne Effektgrößen-Einordnung)",
    ],
  },

  {
    id: "medienregeln-sharenting-schutz",
    lb: 4,
    title: "Mitwachsende Medienregeln, Kinderschutz (§§ 12, 14 JuSchG) & Sharenting (§§ 22, 23 KunstUrhG)",
    subtitle: "Familien-Vereinbarungen statt Dauerstreit, FSK/USK richtig lesen und Kinderfotos rechtlich wie pädagogisch schützen",
    intro:
      "Ab dem Grundschulalter reichen bloße Verbote nicht mehr: Kinder sollen schrittweise lernen, gute Inhalte auszuwählen, Zeitfenster einzuhalten und digitale Risiken zu erkennen. Gleichzeitig stellen Eltern selbst oft unbedacht Fotos ihrer Kinder in WhatsApp-Statusmeldungen oder soziale Netzwerke.",
    paragraphs: [
      "Gemeinsam getragene Familien-Medienregeln funktionieren deutlich ruhiger als tägliche Einzelverhandlungen. Während bis 9 Jahre die engen AWMF-S2k-Grenzen (an einzelnen Tagen, kein freies Internet, keine eigene Konsole) die Richtung vorgeben, empfehlen medienpädagogische Initiativen wie SCHAU HIN! und klicksafe ab etwa 9 bis 12 Jahren ergänzend gemeinsame Absprachen — etwa ein überschaubares Wochenkontingent oder Mediengutscheine — sowie kindgerechte Startpunkte wie die geprüfte Kindersuchmaschine fragFINN.de. Wichtig: Technische Jugendschutz-Einstellungen stützen den Anfang, ersetzen aber niemals das Gespräch über Inhalte.",
      "Im deutschen Jugendmedienschutz legen §§ 1, 12 und 14 JuSchG verbindliche Regeln für Filme und Spielprogramme auf Bildträgern fest. Nach § 14 Abs. 2 JuSchG gibt es genau fünf Alterskennzeichnungen (FSK für Filme, USK für Spiele): „Freigegeben ohne Altersbeschränkung“, „ab 6“, „ab 12“, „ab 16“ und „Keine Jugendfreigabe“ — ergänzt nach § 14 Abs. 2a JuSchG um Inhalts-Deskriptoren (z. B. Gewalt, Angst, Kauf- oder Kommunikationsrisiken). Ein häufiger Denkfehler im Alltag: „FSK 0“ ist eine rechtliche Prüfung gegen Entwicklungsbeeinträchtigung, aber KEINE pädagogische Empfehlung für Säuglinge oder Zweijährige (dort bleibt die AWMF-Empfehlung bei 0 Minuten!).",
      "Ein oft übersehenes Schutzfeld betrifft die Erwachsenen selbst: Sharenting — das Teilen von Kinderfotos oder -videos durch Eltern. Wie SCHAU HIN! unter Bezug auf jugendschutz.net hervorhebt, umfasst Sharenting ausdrücklich nicht nur öffentliche Social-Media-Profile, sondern auch scheinbar private Messenger-Gruppen und Statusmeldungen (z. B. WhatsApp, Telegram, Signal), aus denen Bilder mit einem Screenshot jederzeit weiterverbreitet werden können.",
      "Rechtlich lohnt beim Sharenting höchste Präzision: § 22 KunstUrhG (Recht am eigenen Bild) ist eine Einwilligungsnorm — Bildnisse dürfen nur mit Einwilligung des Abgebildeten verbreitet oder öffentlich zur Schau gestellt werden (mit eng begrenzten gesetzlichen Ausnahmen in § 23 Abs. 1 KunstUrhG wie Beiwerk oder Versammlungen, die nach § 23 Abs. 2 niemals berechtigte Interessen des Kindes verletzen dürfen). § 22 KunstUrhG ist kein pauschales gesetzliches Totalverbot jedes Kinderfotos: Laut SCHAU HIN! entscheiden bei Kindern bis etwa 7 Jahre die Erziehungsberechtigten treuhänderisch im Kindeswohl; zwischen etwa 8 und 17 Jahren ist für eine Veröffentlichung in der Regel die gemeinsame Zustimmung von Kind UND Erziehungsberechtigten erforderlich (also beispielsweise bereits bei der 8- bis 10-jährigen Lina!).",
      "Genau deshalb steht neben der juristischen Mindestgrenze ein pädagogisch-präventiver Schutzgrundsatz, wie ihn SCHAU HIN! beschreibt: Auch wenn Eltern ein Foto rechtlich teilen dürften, gilt aus Schutz vor Daten- und KI-Missbrauch, Kontrollverlust und späterem Spott im Zweifel: keine leicht bekleideten, intimen, peinlichen oder klar erkennbaren Kinderbilder in öffentliche Feeds oder große Status-Verteiler stellen — und fremde Kinder (z. B. vom Kindergeburtstag) ohne ausdrückliche Einwilligung ihrer Eltern überhaupt nicht hochladen.",
    ],
    takeaway:
      "Mitwachsende Medienregeln verbinden AWMF-Grenzen mit pädagogischer Begleitung (fragFINN, FSK/USK nach §§ 12, 14 JuSchG als Mindestgrenze — keine Nutzungsempfehlung!). Beim Sharenting gilt: § 22 KunstUrhG ist eine Einwilligungsnorm (§ 23 Ausnahmen), und präventiv gehören erkennbare oder intime Kinderfotos nicht in Feeds oder große Messenger-Statusmeldungen.",
    safetyNote: {
      title: "Sharenting-Schutz, Zustimmung ab ca. 8 Jahren & fremde Kinderfotos",
      body: "Einmal in Social Media oder einen großen Messenger-Status gesendet, verlieren Eltern die Kontrolle über Kinderbilder (Screenshots, Weiterleitung, KI-Verarbeitung). Teile keine Bade-, Kranken-, Wut- oder erkennbaren Alltagsfotos online. Laut SCHAU HIN! entscheiden bis etwa 7 Jahre die Erziehungsberechtigten, zwischen etwa 8 und 17 Jahren ist in der Regel die Zustimmung von Kind UND Erziehungsberechtigten nötig — und fremde Kinderfotos dürfen niemals ohne Zustimmung ihrer Sorgeberechtigten verbreitet werden (§ 22 KunstUrhG).",
    },
    figureId: "media-rules-sharenting",
    quiz: {
      question:
        "Welche Aussage trennt Rechtslage (§§ 22, 23 KunstUrhG) und pädagogischen Schutzgrundsatz beim Sharenting präzise richtig?",
      answer:
        "§ 22 KunstUrhG ist eine Einwilligungsnorm, kein Totalverbot; präventiv rät SCHAU HIN! dazu, Kinderfotos möglichst nicht im Internet zu teilen.",
      wrong: [
        "Messenger-Statusmeldungen (z. B. WhatsApp) zählen nicht als Sharenting, weil nur Kontakte aus dem eigenen Adressbuch die Kinderbilder sehen können.",
        "Eine „FSK 0“-Kennzeichnung nach § 14 JuSchG bedeutet, dass ein Film für Kinder ab 1 Jahr medizinisch empfohlen und pädagogisch geprüft ist.",
      ],
      explanation:
        "§ 22 KunstUrhG regelt das Einwilligungserfordernis (mit Ausnahmen in § 23) und verbietet nicht pauschal jedes Kinderfoto. Unabhängig davon rät SCHAU HIN! präventiv, Kinderfotos möglichst nicht im Internet zu teilen; besondere Momente mit engen Verwandten und Freunden zu teilen bleibt möglich. Auch der Messenger-Status zählt laut jugendschutz.net zum Sharenting: Prüfe, wer ihn sehen kann, und stelle keine erkennbaren oder intimen Kinderbilder hinein. Und FSK 0 ist keine Nutzungsempfehlung für Kleinkinder.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Medienregeln, JuSchG & Sharenting sicher prüfen",
      instruction:
        "Ordne vier Alltagssituationen der passenden Regel ein.",
      categories: [
        "Gute Familien-Medienbegleitung",
        "FSK/USK-Missverständnis (§ 14 JuSchG)",
        "Sharenting-Risiko (§ 22 KunstUrhG / Schutz)",
      ],
      entries: [
        {
          text: "Lina (9 J.) recherchiert für ein Referat gemeinsam mit Sam über fragFINN.de innerhalb der vereinbarten Medienzeit.",
          target: 0,
          feedback:
            "Beaufsichtigter Zugang über eine geprüfte Kindersuchmaschine passt ideal zu 9–12 Jahren.",
        },
        {
          text: "„Der Film hat FSK 0 — also kann Mika (18 Monate) ihn doch ruhig allein schauen!“",
          target: 1,
          feedback:
            "FSK 0 (§ 14 JuSchG) ist eine Jugendschutz-Mindestgrenze, keine medizinische Empfehlung — unter 3 J. gilt nach AWMF 0 Min.",
        },
        {
          text: "Ein Foto von Noah (4 J.) im Planschbecken — zusammen mit zwei Kita-Kindern — wird in den WhatsApp-Status gestellt.",
          target: 2,
          feedback:
            "Doppeltes Risiko — leicht bekleidetes Kinderfoto im Status-Verteiler PLUS fehlende Einwilligung für fremde Kinder (§ 22 KunstUrhG).",
        },
        {
          text: "Ab 10 Jahren vereinbart die Familie schriftlich ein kleines Wochenkontingent und feste handyfreie Zonen für alle — auch für die Eltern.",
          target: 0,
          feedback:
            "Transparente, gemeinsam getragene Regeln (SCHAU HIN!, klicksafe) fördern Eigenverantwortung und reduzieren Streit.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Nach einem Kindergeburtstag will eine andere Mutter ein Gruppenfoto der fünf Kinder im Plantsch-Garten in ihren öffentlichen Instagram-Kanal und WhatsApp-Status stellen. Formuliere eine freundliche, klare Rückmeldung von Kim, die § 22 KunstUrhG (Einwilligung) und den präventiven Schutzgrundsatz (SCHAU HIN!) sauber erklärt.",
        hints: [
          "Bleibe freundlich und wertschätzend, statt moralisch anzugreifen.",
          "Verweise bei fremden Kindern klar auf die fehlende Einwilligung nach § 22 KunstUrhG.",
          "Erkläre den präventiven Schutzgrundsatz (auch Messenger-Status zählt zu Sharenting; kein Kontrollverlust über erkennbare/Bade-Bilder).",
        ],
        model:
          "Kim schreibt freundlich: „Danke fürs Organisieren und Fotografieren! Bitte stell keine Fotos von Noah ins Netz oder in den WhatsApp-Status — besonders keine Garten- oder Planschbilder. Rechtlich braucht die Veröffentlichung fremder Kinder ohnehin die Einwilligung der Eltern (§ 22 KunstUrhG), und wir schützen Noahs Bilder grundsätzlich vor Weiterleitung und späterem Wiederfinden im Netz, auch in großen Status-Verteilern. Im direkten Chat nur zwischen uns Eltern freuen wir uns sehr über ein Foto als Erinnerung!“",
        criteria: [
          "Ich bleibe freundlich-klar und grenze private Erinnerung vom öffentlichen/Status-Teilen ab.",
          "Ich nenne das Einwilligungserfordernis nach § 22 KunstUrhG korrekt (ohne falsches Totalverbot).",
          "Ich schließe auch Messenger-Statusmeldungen in den präventiven Sharenting-Schutz ein.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Lina wird 10 Jahre alt und wünscht sich mehr Mitbestimmung bei ihren Medienzeiten. Entwirf einen kompakten Familien-Medienplan für 9–10 Jahre, der die AWMF-S2k-Obergrenze, pädagogische Umsetzung (klicksafe/SCHAU HIN!/fragFINN), FSK/USK-Prüfung (§ 14 JuSchG) und elterliche Vorbildregeln vereint.",
        hints: [
          "Verankere AWMF S2k 9–12 J. (höchstens 45–60 Min. täglich, Internet nur beaufsichtigt, Smartphone-Reife sorgfältig prüfen).",
          "Integriere eine flexible Wochen-Absprache (klicksafe/SCHAU HIN!) und fragFINN.de als sicheren Einstieg.",
          "Halte fest, dass § 14 JuSchG (FSK/USK + Deskriptoren) vorab geprüft wird und handyfreie Zonen für Kinder UND Eltern gelten.",
        ],
        model:
          "Familien-Medienplan für Lina (10 J.): 1) Zeitrahmen: Orientierung an AWMF S2k (höchstens 45–60 Min. Freizeit-Bildschirmzeit pro Tag), organisiert als gemeinsam vereinbartes Wochenkontingent (klicksafe/SCHAU HIN!), sodass Lina mitentscheiden kann, wann sie ihre Minuten nutzt. 2) Inhalte & Sicherheit: Neue Filme und Spiele prüfen wir gemeinsam vorab anhand von FSK/USK und Inhalts-Deskriptoren (§ 14 Abs. 2 und 2a JuSchG) sowie eigener Eignung; Internetrecherchen laufen beaufsichtigt über kindgerechte Angebote wie fragFINN.de. 3) Regeln für alle: Keine Bildschirme beim Essen, keine Geräte nachts im Kinderzimmer, keine Medien als Strafe oder Trost — und auch Alex und Sam legen abends beim gemeinsamen Spiel ihre Handys weg.",
        criteria: [
          "Ich halte die AWMF-S2k-Empfehlungen für 9–12 Jahre (≤ 45–60 Min., beaufsichtigtes Internet) ein.",
          "Ich kombiniere sie sauber mit pädagogischen Werkzeugen (Wochenkontingent, fragFINN, FSK/USK-Vorabprüfung nach § 14 JuSchG).",
          "Ich formuliere verbindliche Regeln, die ausdrücklich auch die Eltern als Vorbilder einschließen.",
        ],
      },
    },
    sourceIds: [
      "juschg-1",
      "juschg-12",
      "juschg-14",
      "kunsturhg-22",
      "kunsturhg-23",
      "schau-hin-sharenting",
      "schau-hin-bildschirmzeiten",
      "klicksafe-6-12",
      "fragfinn",
      "awmf-medien-detail",
    ],
    studyCitations: [
      "§§ 1, 12, 14 JuSchG (Alterskennzeichnung & Inhalts-Deskriptoren); §§ 22, 23 KunstUrhG (Einwilligungsnorm & Ausnahmen)",
      "SCHAU HIN! & jugendschutz.net (Sharenting inkl. Messenger-Statusmeldungen)",
    ],
  },
];
