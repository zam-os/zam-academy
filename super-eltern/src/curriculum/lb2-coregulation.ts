import type { Lesson } from "../model/types";

export const LB2_LESSONS: readonly Lesson[] = [
  {
    id: "coregulation-autonomiephase",
    lb: 2,
    title: "Emotionale Co-Regulation & Wutanfälle in der Autonomiephase",
    subtitle: "Warum starke Gefühle ein Entwicklungsschritt sind — und wie ruhige Begleitung Eskalationen entschärft",
    intro:
      "Mika (2 Jahre) wirft sich an der Supermarktkasse schreiend auf den Boden, weil das bunte Päckchen nicht in den Wagen wandert. Für erschöpfte Eltern wirkt das leicht wie gezielter „Trotz“. Entwicklungspsychologie und NZFH zeichnen ein anderes Bild: Kinder lernen Selbstregulation erst durch ruhige Co-Regulation mit Erwachsenen.",
    paragraphs: [
      "Das Nationale Zentrum Frühe Hilfen (NZFH) spricht statt von der „Trotzphase“ heute bewusst von der Autonomiephase (das BIÖG nutzt den Begriff „Trotzverhalten“ bzw. „Trotzphase“ und nennt „Autonomiephase“ als weiteren Namen). Ab etwa eineinhalb Jahren entdecken Kinder ihren eigenen Willen und stoßen dabei ständig an ihre eigenen Grenzen und an die Grenzen der Erwachsenenwelt. Weil der präfrontale Kortex erst sehr langsam reift, schießt Frustration ungefiltert in den ganzen Körper. Laut NZFH werden die heftigen Wutausbrüche in der Regel im dritten Lebensjahr schwächer und im vierten Lebensjahr seltener.",
      "Kinder können sich in einem akuten Gefühlssturm noch nicht allein beruhigen — sie leihen sich das ruhige Nervensystem einer verlässlichen Bezugsperson (Co-Regulation). Forschungsübersichten zur Emotionssozialisation (Eisenberg, Cumberland & Spinrad 1998; Gottman, Katz & Hooven 1996, Emotion Coaching) berichten — überwiegend auf Basis korrelativer Befunde mit möglichen wechselseitigen Effekten — günstige Zusammenhänge zwischen gefühlsbenennender, unterstützender Begleitung und kindlicher Emotionsregulation sowie Sozialkompetenz, während abwertende oder strafende Reaktionen ungünstiger ausfallen.",
      "Co-Regulation bedeutet ausdrücklich nicht, jede Grenze aufzugeben. Der Kern folgt drei ruhigen Schritten: 1) Sicherheit sichern und selbst einmal tief ausatmen, 2) das Gefühl kurz und echt spiegeln („Du bist richtig wütend, weil du das Päckchen wolltest“) und gleichzeitig die klare Grenze ruhig halten („Heute nehmen wir es nicht mit“), 3) erst nach dem Abklingen des Sturms kurz besprechen oder eine kleine Wahl im Rahmen anbieten. Lange moralische Vorträge mitten im Wutanfall prallen neurobiologisch ab. Gut zu wissen bei den verlinkten Fachportalen: Das NZFH rät ergänzend zu Ablenkung, kleinen Kompromissen („noch einmal rutschen“) und möglichst wenigen, wirklich wichtigen Grenzen; das BIÖG empfiehlt, dem Ausbruch selbst nach Sicherung der Lage möglichst wenig zusätzliche Aufmerksamkeit zu schenken — beides zielt auf ruhiges, gewaltfreies Deeskalieren ohne Machtkampf.",
      "Gerade abends — etwa wenn alleinerziehende Kim nach der Arbeit mit Noah (3 Jahre) ums Zähneputzen ringt — sind die Energiereserven von Kind und Erwachsenem gleichermaßen leer. Vorhersehbare Übergänge (5-Minuten-Ankündigung vor dem Spielplatz-Abschied), Humor oder eine kleine Wahl innerhalb der festen Regel („Putzt erst das Krokodil oder erst der Bär?“) sparen enorme Reibung, ohne den verlässlichen Rahmen zu verlieren.",
      "Wenn Eltern merken, dass sie selbst am Rand der Erschöpfung stehen — besonders nachts bei untröstlichem Babyschreien —, ist Selbstschutz zugleich Kinderschutz: Erst die eigene Anspannung senken (NZFH-Atempause, reale 24/7-Hilfe wie Partner, TelefonSeelsorge 0800 111 0 111 oder 116 117), statt im Affekt laut oder grob zu werden.",
    ],
    takeaway:
      "Wutanfälle ab etwa 1,5 Jahren sind normale Autonomie-Entwicklung (NZFH/BIÖG). Co-Regulation verbindet ruhiges Gefühlsspiegeln mit einer klaren, gewaltfreien Grenze — erklärt und gelöst wird erst, wenn der Sturm abgeklungen ist.",
    safetyNote: {
      title: "Schutzgrenze bei eigener Überforderung & 24/7- vs. Tages-Hilfen",
      body: "Wenn Wut oder Erschöpfung überkochen — besonders nachts beim untröstlich schreienden Baby — gilt die NZFH-Notfallkette: Baby sicher ablegen (Gitterbett oder Boden), Raum kurz verlassen, tief durchatmen, alle paar Minuten nach dem Kind schauen, Hilfe holen. Beachte die realen Zeiten: Nachts um 2 Uhr helfen Partner/Umfeld, TelefonSeelsorge (0800 111 0 111 / 0800 111 0 222, 24/7) oder 116 117 (24/7) — das Elterntelefon (0800 111 0 550) ist nur tagsüber (Mo/Mi/Fr 9–17, Di/Do 9–19 Uhr) besetzt. Bei jedem Verdacht auf Schütteln sofort Kinderklinik oder Notruf 112.",
    },
    figureId: "coregulation-cycle",
    lab: "conflict-coregulation",
    quiz: {
      question:
        "Mika (2 Jahre) schreit an der Supermarktkasse voller Wut, weil ein Spielzeug im Regal bleibt. Welche Reaktion entspricht Emotion Coaching und Co-Regulation?",
      answer:
        "Ruhig auf Augenhöhe gehen, das Gefühl kurz benennen („Du bist sauer“), die Grenze freundlich halten und erst nach der Beruhigung weiterreden.",
      wrong: [
        "Mitten im lautesten Schreien in fünf Sätzen erklären, warum Geld nicht auf Bäumen wächst und weshalb man sich in der Öffentlichkeit benehmen muss.",
        "Das Spielzeug schnell doch kaufen oder laut androhen, Mika an der Kasse stehen zu lassen, damit die anderen Kunden nicht weiter schauen.",
      ],
      explanation:
        "Im akuten Gefühlssturm sind lange Erklärungen noch nicht erreichbar; Drohungen verletzen die Bindung, und Nachgeben löst die Grenze auf. Ruhiges Gefühlsspiegeln bei stabiler Grenze (Eisenberg 1998; Gottman 1996) hilft dem Kind, sich über dich zu regulieren.",
    },
    workshop: {
      kind: "timeline",
      title: "Werkstatt: Der 4-Schritte-Ablauf bei einem Wutanfall",
      instruction:
        "Bringe die vier Schritte einer ruhigen Co-Regulation bei Mikas Wutanfall in die wirksamste Reihenfolge.",
      entries: [
        {
          text: "Selbst tief ausatmen, innere Alarmglocke senken und körperliche Sicherheit im Umfeld gewährleisten",
          target: 0,
          feedback:
            "Ohne eigene Grundruhe überträgt sich elterliche Anspannung sofort auf das Kind — Co-Regulation startet immer bei dir.",
        },
        {
          text: "In der Nähe bleiben, auf Augenhöhe gehen und das Gefühl kurz ohne Wertung spiegeln",
          target: 1,
          feedback:
            "Das Benennen („Du bist richtig wütend“) zeigt dem Kind, dass es mit dem großen Gefühl nicht allein ist.",
        },
        {
          text: "Die gesetzte Grenze ruhig, knapp und gewaltfrei halten, ohne zu beschämen oder einzuknicken",
          target: 2,
          feedback:
            "Gefühle sind immer erlaubt, aber die sachliche Grenze bleibt verlässlich stehen.",
        },
        {
          text: "Erst nachdem das Schreien abgeklungen ist, kurz nachspüren und einen einfachen nächsten Schritt anbieten",
          target: 3,
          feedback:
            "Erst wenn das Nervensystem wieder ruhiger ist, kann das Kind Vorschläge aufnehmen und mitwirken.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Stell dir vor, Kim holt Noah (3 Jahre) nach einem langen Arbeitstag ab; beim Einsteigen in die Schuhe bricht ein heftiger Wutanfall aus. Formuliere eine kurze, ruhige Co-Regulations-Antwort in drei Schritten (eigenes Durchatmen, Gefühlsspiegeln + Grenze, nächster Schritt nach der Beruhigung).",
        hints: [
          "Ordne den Ausbruch innerlich der normalen Autonomiephase zu (kein gezieltes Ärgern).",
          "Nutze einen kurzen Satz für das Gefühl und einen klaren, warmen Satz für die Grenze.",
          "Verzichte auf lange Vorträge im Gefühlssturm und biete erst danach eine kleine Wahl im Rahmen an.",
        ],
        model:
          "Kim atmet zweimal ruhig aus und denkt: „Noah ist müde und in der Autonomiephase — er ärgert mich nicht absichtlich.“ Dann geht sie in die Hocke: „Du willst gerade noch gar nicht los und bist richtig wütend. Ich sehe das. Wir ziehen gleich die Schuhe an, damit wir nach Hause kommen.“ Sie bleibt ruhig daneben, ohne zu schimpfen oder zu drohen. Sobald das Schreien etwas abebbt, bietet sie eine kleine Wahl an: „Möchtest du den linken Schuh zuerst allein probieren oder soll ich starten?“",
        criteria: [
          "Ich beginne bei eigener Ruhe und ordne die Wut als normalen Entwicklungsschritt ein.",
          "Ich verbinde kurzes Gefühlsspiegeln mit einer klaren, beschämungsfreien Grenze.",
          "Ich verlege Erklärungen oder eine kleine Wahl erst hinter das Abklingen des Sturms.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall (2 Uhr nachts): Alex ist seit 90 Minuten mit dem untröstlich schreienden Baby Mika (4 Monate) wach und spürt plötzlich starke Wut und Kontrollverlust. Ein Bekannter meinte früher: „Ruf nachts einfach beim Elterntelefon an oder halte das Baby einfach noch fester.“ Schreibe eine sichere Korrektur mit der vollständigen NZFH-Notfallkette und real 24/7 erreichbaren Hilfen.",
        hints: [
          "Nenne alle Schritte der NZFH-Notfallkette in richtiger Reihenfolge (inkl. alle paar Minuten nachschauen).",
          "Trenne sauber zwischen 24/7-Notfallhilfen (Partner, TelefonSeelsorge 0800 111 0 111 / 0800 111 0 222, 116 117, Klinik/112) und dem nur tagsüber besetzten Elterntelefon (0800 111 0 550).",
          "Benenne auch den Anschluss am nächsten Tag (Frühe Hilfen / Schreiambulanz).",
        ],
        model:
          "Bei drohendem Kontrollverlust darf Alex das schreiende Baby nicht einfach weiter festhalten — das birgt akute Schütteltrauma-Gefahr. Stattdessen greift sofort die vollständige NZFH-Notfallkette: 1) Mika sicher ablegen (im Gitterbett oder auf dem Boden), 2) kurz den Raum verlassen, 3) tief durchatmen und sich sammeln, 4) alle paar Minuten kurz nach Mika schauen, 5) sofort Hilfe holen. Um 2 Uhr nachts ist das Elterntelefon (0800 111 0 550, nur Mo/Mi/Fr 9–17 und Di/Do 9–19 Uhr) nicht erreichbar — real 24/7 erreichbar sind Sam/Vertrauenspersonen, die kostenfreie anonyme TelefonSeelsorge (0800 111 0 111 oder 0800 111 0 222) sowie bei medizinischer Unsicherheit 116 117 (bei jedem Verdacht auf Schütteln sofort Kinderklinik oder Notruf 112). Am nächsten Tag holt sich die Familie präventiv Unterstützung über Frühe Hilfen oder eine Schreiambulanz (elternsein.info).",
        criteria: [
          "Ich lehne das bloße Weiterhalten am Limit klar ab und nenne alle NZFH-Schritte in Reihenfolge (inkl. Nachschauen).",
          "Ich unterscheide reale 24/7-Hilfen (TelefonSeelsorge, 116 117, 112) klar vom nur tagsüber besetzten Elterntelefon.",
          "Ich ergänze die nachhaltige Entlastung am nächsten Tag (Frühe Hilfen / Schreiambulanz).",
        ],
      },
    },
    sourceIds: [
      "nzfh-autonomiephase",
      "bioeg-trotz",
      "nzfh-schuetteln",
      "nzfh-schreiambulanzen",
      "telefonseelsorge",
      "kbv-116117",
      "ngk-eltern",
      "bgb-1631",
    ],
    studyCitations: [
      "Eisenberg, Cumberland & Spinrad (1998), Psychological Inquiry (Parental Socialization of Emotion)",
      "Gottman, Katz & Hooven (1996), Journal of Family Psychology (Parental Meta-Emotion Philosophy / Emotion Coaching)",
      "Barr (2012), PNAS (Preventing Abusive Head Trauma)",
    ],
  },

  {
    id: "autoritative-grenzen-gewaltfrei",
    lb: 2,
    title: "Autoritative Grenzen, Gewaltfreiheit (§ 1631 Abs. 2 BGB) & Schütteltrauma-Schutz",
    subtitle: "Warum Wärme plus klare Struktur wirksamer sind als Härte oder Beliebigkeit — und wo das Gesetz absolut schützt",
    intro:
      "Viele Eltern schwanken im Alltag zwischen zwei Extremen: Entweder geben sie aus Erschöpfung jede Regel auf — oder sie greifen zu Druck, Drohungen und „einem kleinen Klaps“, weil sie fürchten, sonst die Kontrolle zu verlieren. Forschung und deutsches Familienrecht ziehen hier eine klare, entlastende Linie.",
    paragraphs: [
      "Aufbauend auf Diana Baumrinds klassischer Unterscheidung (1966) prüfte Martin Pinquart in zwei monumentalen Meta-Analysen (2017a: 1 435 Studien zu externalisierenden Auffälligkeiten; 2017b: 1 015 Studien zu internalisierenden Symptomen), wie Erziehungsdimensionen mit der kindlichen Entwicklung zusammenhängen. Das Ergebnis ist über Kulturen hinweg konsistent: Autoritative Erziehung — also die Verbindung aus spürbarer Wärme, klarer und verlässlicher Verhaltenssteuerung sowie altersgerechter Autonomiegewährung — hängt mit weniger Verhaltens- und emotionalen Problemen zusammen. Wichtig für eine ehrliche Einordnung: Die durchschnittlichen Effektstärken sind sehr klein bis klein, doch die Richtung ist stabil, während harte Kontrolle und psychologische Kontrolle (Beschämung, Schuldgefühle, Liebesentzug) die stärksten ungünstigen Zusammenhänge zeigen.",
      "Die beiden häufigsten Alternativen scheitern an jeweils einer Achse: Autoritäre Härte liefert zwar Druck, zerstört aber Vertrauen und innere Kooperation; permissive Grenzenlosigkeit liefert zwar Freundlichkeit, lässt Kinder aber mit ihrer eigenen Überforderung allein. Eine Meta-Analyse zu Elterntrainings (Leijten et al. 2019) bestätigt genau die beiden Kernbausteine autoritativer Führung als wirksamste Komponenten: positive Verstärkung erwünschten Verhaltens und klare, ruhige, gewaltfreie Grenzsetzung.",
      "In Deutschland schützt § 1631 Abs. 2 BGB das Recht auf gewaltfreie Erziehung gesetzlich (seit dem Jahr 2000; aktueller Wortlaut seit 2023): „Das Kind hat ein Recht auf Pflege und Erziehung unter Ausschluss von Gewalt, körperlichen Bestrafungen, seelischen Verletzungen und anderen entwürdigenden Maßnahmen.“ Empirisch stützen zwei große Übersichtsarbeiten dieses Verbot eindeutig: Gershoff und Grogan-Kaylor (2016; 111 einzigartige Effektstärken, N = 160 927 Kinder) fanden bei 13 von 17 Outcomes ungünstige Zusammenhänge mit „Klapsen“ (Spanking) ohne positiven Langzeiteffekt auf Kooperation; Heilmann et al. (2021, The Lancet) bestätigten in ihrer Übersicht prospektiver Längsschnittstudien, dass körperliche Bestrafung kindliche Verhaltensprobleme im Zeitverlauf sogar verschärft.",
      "Die akut lebensbedrohlichste Folge elterlichen Kontrollverlusts im Säuglingsalter ist das Schütteltrauma (Abusive Head Trauma). Laut Nationalem Zentrum Frühe Hilfen (NZFH) und Barr (2012) werden in Deutschland jährlich schätzungsweise 100 bis 200 Babys klinisch wegen Schütteltraumas behandelt (bei hoher Dunkelziffer): 50 bis 70 % erleiden schwere bleibende Schäden (u. a. Krampfanfälle, Erblindung, Entwicklungsstörungen), 10 bis 30 % sterben, und nur etwa 10 bis 20 % überleben ohne bleibende Beeinträchtigung. Schon wenige Sekunden Schütteln genügen, weil der schwere Säuglingskopf bei noch schwacher Nackenmuskulatur heftig vor- und zurückschleudert.",
      "Gewaltfreie Grenzen schützen außerdem die kindliche Selbstbestimmung über den eigenen Körper: Kinder lernen von klein auf, dass auch Erwachsene ihre körperlichen Grenzen respektieren — etwa bei Küsschen, Kitzeln oder Umarmungen. Wer klare Grenzen ohne körperlichen Druck oder Beschämung vorlebt, gibt Kindern ein stabiles Modell dafür mit, selbst „Stopp“ zu sagen.",
    ],
    takeaway:
      "Autoritative Führung verbindet Wärme mit klarer, verlässlicher Struktur (Pinquart 2017a/b). Körperliche Bestrafungen und seelische Verletzungen sind nach § 1631 Abs. 2 BGB unzulässig und empirisch schädlich (Gershoff 2016; Heilmann 2021); bei akuter Belastung durch Babyschreien schützt die NZFH-Notfallkette Leben.",
    safetyNote: {
      title: "Absolutes Gewaltverbot (§ 1631 Abs. 2 BGB) & NZFH-Schütteltrauma-Schutz",
      body: "Ein „Klaps“, grobes Rütteln, Anschreien mit Abwertung oder Liebesentzug sind keine Erziehungsmittel, sondern verletzen § 1631 Abs. 2 BGB. Niemals ein Baby schütteln — bei drohendem Kontrollverlust sofort sicher ablegen, kurz den Raum verlassen, tief durchatmen, alle paar Minuten nachschauen, Hilfe holen (24/7: TelefonSeelsorge 0800 111 0 111, 116 117; bei Verdacht auf Schütteln sofort Kinderklinik / 112). Bei häuslicher Gewalt: 116 016 (Frauen, 24/7) oder 0800 1239900 (Männer, Beratungszeiten).",
    },
    figureId: "parenting-matrix-nzfh",
    quiz: {
      question:
        "Was zeigt die internationale Forschung (Gershoff & Grogan-Kaylor 2016; Heilmann et al. 2021) zu sogenannten „leichten Klapsen“ in der Erziehung?",
      answer:
        "Sie zeigen keinen positiven Langzeiteffekt auf Kooperation, gehen mit verschlechtertem Verhalten einher und sind nach § 1631 Abs. 2 BGB verboten.",
      wrong: [
        "Gelegentliche leichte Klapse senken langfristig Trotzanfälle, sofern Eltern sich danach entschuldigen und dem Kind den Grund ruhig erklären.",
        "§ 1631 Abs. 2 BGB verbietet nur schwere Misshandlung, nicht aber leichte körperliche Züchtigung oder Beschämung, wenn das Kind vorher gewarnt wurde.",
      ],
      explanation:
        "Sowohl Gershoff & Grogan-Kaylor (2016; N = 160 927) als auch Heilmann et al. (2021, The Lancet) widerlegen den Mythos des „harmlosen Klapses“: Körperliche Bestrafungen gehen mit verschlechtertem Verhalten und mehr Risiken einher. § 1631 Abs. 2 BGB schließt ausdrücklich jede körperliche Bestrafung und seelische Verletzung aus.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Vier Erziehungsreaktionen sicher einordnen",
      instruction:
        "Ordne jede Eltern-Reaktion der passenden Achse zu (Autoritativ · Autoritär / Gewalt · Permissiv · Psychologische Kontrolle).",
      categories: [
        "Autoritativ (Wärme + Grenze)",
        "Autoritär / Gewalt (§ 1631 BGB)",
        "Permissiv (ohne Grenze)",
        "Psychologische Kontrolle",
      ],
      entries: [
        {
          text: "„Ich sehe, dass du weiterspielen willst. Die Sanduhr ist abgelaufen — wir räumen jetzt gemeinsam die drei Autos ein.“",
          target: 0,
          feedback:
            "Anerkennung des Wunsches (Wärme) kombiniert mit klarer, ruhig durchgesetzter Regel (Struktur).",
        },
        {
          text: "„Wenn du das noch einmal anfasst, setzt es was — und ab auf dein Zimmer, bis du gehorchst!“",
          target: 1,
          feedback:
            "Drohung mit körperlicher Strafe und harter Kontrolle — unvereinbar mit § 1631 Abs. 2 BGB und ohne nachhaltiges Lernen.",
        },
        {
          text: "„Ach, dann iss die Schokolade eben vor dem Abendessen und bleib auf, solange du willst — ich habe keine Kraft für Diskussionen.“",
          target: 2,
          feedback:
            "Permissive Grenzenlosigkeit verweigert dem Kind Orientierung und verlässlichen Rhythmus.",
        },
        {
          text: "„Wenn du so frech bist, hat Mama dich nicht mehr lieb — schäm dich, was sollen die Nachbarn denken!“",
          target: 3,
          feedback:
            "Liebesentzug und Beschämung gehören zur psychologischen Kontrolle — nach Pinquart (2017a/b) besonders ungünstig und nach § 1631 Abs. 2 BGB eine seelische Verletzung.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Im Freundeskreis sagt jemand: „Uns hat ein kleiner Klaps früher auch nicht geschadet, und ohne Strenge tanzen Kinder einem auf der Nase herum!“ Verfasse eine ruhige, sachliche Antwort auf Basis von autoritativer Führung (Baumrind / Pinquart), § 1631 Abs. 2 BGB und den Befunden gegen Körperstrafen.",
        hints: [
          "Trenne klare, verlässliche Grenzen (autoritative Struktur) sauber von autoritärer Härte und permissiver Beliebigkeit.",
          "Nenne § 1631 Abs. 2 BGB (Verbot körperlicher Bestrafungen und seelischer Verletzungen).",
          "Stütze dich auf Gershoff & Grogan-Kaylor (2016) bzw. Heilmann et al. (2021): kein Nutzen, sondern mehr Probleme im Verlauf.",
        ],
        model:
          "Klare Grenzen sind wichtig — Kinder brauchen verlässliche Führung, keine Beliebigkeit. Aber Klarheit braucht weder Härte noch Klapse. Die Forschung unterscheidet autoritative Führung (Wärme plus klare, ruhige Struktur; Pinquart 2017a/b) klar von autoritärer Gewalt und permissivem Nachgeben. Große Übersichtsarbeiten (Gershoff & Grogan-Kaylor 2016; Heilmann et al. 2021 im Lancet) zeigen, dass Körperstrafen langfristig nicht zu mehr Kooperation führen, sondern Verhaltensprobleme sogar verstärken. Deshalb schützt § 1631 Abs. 2 BGB Kinder in Deutschland klar vor jeder körperlichen Bestrafung und seelischen Verletzung.",
        criteria: [
          "Ich stelle autoritative Führung (Wärme + klare Struktur) der falschen Alternative „Härte oder Grenzenlosigkeit“ gegenüber.",
          "Ich nenne das gesetzliche Gewaltverbot aus § 1631 Abs. 2 BGB korrekt.",
          "Ich begründe mit der empirischen Befundlage (Gershoff 2016 / Heilmann 2021), warum Klapse schaden statt zu helfen.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Ein frisch gebackener Vater vertraut Alex an: „Gestern Nacht war ich beim Dauerschreien kurz davor, das Baby an den Schultern zu packen — ich schäme mich furchtbar.“ Formuliere eine unterstützende, schamfreie Antwort mit sachlicher Aufklärung zum Schütteltrauma-Risiko (NZFH) und konkretem Notfall- und Hilfsplan.",
        hints: [
          "Normalisiere die Belastung (ohne Schütteln zu verharmlosen): Überforderung früh zu bemerken ist verantwortungsvoll.",
          "Nenne die enorme Gefahr von Schütteln (NZFH: schwere bleibende Schäden/Lebensgefahr schon nach Sekunden) und die genaue NZFH-Notfallkette.",
          "Nenne konkrete 24/7- und Tages-Anlaufstellen (TelefonSeelsorge 0800 111 0 111, Schreiambulanz, Frühe Hilfen elternsein.info, Elterntelefon 0800 111 0 550).",
        ],
        model:
          "Es ist stark und verantwortungsvoll, das rechtzeitig auszusprechen — anhaltendes Babyschreien bringt fast alle Eltern irgendwann ans Limit. Gleichzeitig ist wichtig zu wissen: Schon wenige Sekunden Schütteln können lebensgefährliche Hirnblutungen auslösen (laut NZFH behalten 50–70 % der eingelieferten Babys schwere Schäden, 10–30 % sterben). Darum braucht jede Familie einen festen Plan für den Akutfall: Baby sofort sicher ins Gitterbett oder auf den Boden legen, kurz den Raum verlassen, tief durchatmen, alle paar Minuten nachschauen und Hilfe dazuholen. Nachts ist rund um die Uhr die TelefonSeelsorge (0800 111 0 111) anonym da; tagsüber helfen kostenfrei die Frühen Hilfen und Schreiambulanzen (elternsein.info) sowie das Elterntelefon (0800 111 0 550). Wenn jemals Zweifel bestehen, ob ein Baby geschüttelt wurde, sofort in die Kinderklinik oder 112 wählen.",
        criteria: [
          "Ich reagiere schamfrei und ermutige zum frühen Hilfeholen, ohne das Risiko kleinzureden.",
          "Ich benenne die Schwere des Schütteltraumas und alle Schritte der NZFH-Notfallkette.",
          "Ich nenne konkrete 24/7- und Tages-Hilfsangebote sauber getrennt.",
        ],
      },
    },
    sourceIds: [
      "bgb-1631",
      "nzfh-schuetteln",
      "nzfh-buendnis",
      "nzfh-fruehe-hilfen",
      "nzfh-schreiambulanzen",
      "hilfetelefon-frauen",
      "hilfetelefon-maenner",
    ],
    studyCitations: [
      "Baumrind (1966), Child Development (Effects of Authoritative Parental Control)",
      "Pinquart (2017a), Developmental Psychology (1 435 Studien, externalisierend) & Pinquart (2017b), Marriage & Family Review (1 015 Studien, internalisierend)",
      "Gershoff & Grogan-Kaylor (2016), Journal of Family Psychology (N = 160 927); Heilmann et al. (2021), The Lancet",
      "Leijten et al. (2019), JAACAP; Barr (2012), PNAS",
    ],
  },

  {
    id: "geschwister-konflikte-reparieren",
    lb: 2,
    title: "Konflikte fair begleiten, Reparieren nach Eskalation & ohne Beschämung führen",
    subtitle: "Wie Geschwisterstreit moderiert wird — und wie Eltern nach eigenen lauten Momenten ehrlich wieder anknüpfen",
    intro:
      "Mika (3 Jahre) stößt versehentlich Linas (7 Jahre) großen Baustein-Bahnhof um, Lina schubst zurück — und am nächsten Morgen verliert Sam selbst im Flur die Nerven und schreit Lina an. Beides gehört zum echten Familienalltag. Entscheidend ist nicht ein konfliktfreies Ideal, sondern wie Fairplay und Reparatur gelingen.",
    paragraphs: [
      "Im Geschwister- und Spielstreit verfallen Erwachsene oft reflexhaft in die Richterrolle („Wer hat angefangen? Sag sofort Entschuldigung!“). Häufig verschärft genau diese Schuldsuche die Rivalität, weil das ältere Kind sich abgestempelt und das jüngere sich unverstanden fühlt. Tragfähige Konfliktmoderation folgt einer ruhigen Reihenfolge: Zuerst körperliche Sicherheit herstellen („Stopp — geschubst wird nicht“), dann knapp und beschämungsfrei beschreiben, was passiert ist, beide Gefühle kurz spiegeln und anschließend gemeinsam eine konkrete Lösung oder Wiedergutmachung suchen.",
      "Erzwungene Floskeln („Sag sofort Entschuldigung!“) lehren Kinder selten echtes Mitgefühl — im Gegenteil wirken sie oft wie eine bloße Unterwerfungsformel. Im Alltag bewährt sich tätige Wiedergutmachung, sobald beide ruhiger sind: ein kühles Tuch holen, beim Wiederaufbauen helfen oder gemeinsam überlegen, wie das nächste Bauwerk geschützt werden kann (z. B. auf dem Tisch statt mitten im Laufweg). In der Meta-Analyse wirksamer Elterntrainings-Komponenten (Leijten et al. 2019; Fokus auf kindliches Problemverhalten, nicht speziell Geschwisterstreit) gingen sowohl positive Verstärkung (Lob) als auch klare, gewaltfreie natürliche und logische Konsequenzen mit stärkeren kurzfristigen Verbesserungen einher — während im längeren Follow-up keine einzelne Technik einen Sondervorteil zeigte.",
      "Genauso unvermeidlich sind Momente, in denen Eltern selbst laut, unfair oder sarkastisch werden. Schon frühe Interaktionsforschung im Säuglingsalter (etwa das Still-Face-Experiment von Tronick et al. 1978 zu widersprüchlichen Signalen und Wiederabstimmung im Gegenüber) lenkte den Blick darauf, dass Interaktionen ständig kurz abreißen und wieder angeknüpft werden. Für den Alltag mit älteren Kindern leitet die Familienpädagogik daraus eine hilfreiche Praxisempfehlung ab: Kinder profitieren im Miteinander davon, wenn Erwachsene Fehler offen eingestehen und Verantwortung übernehmen.",
      "Als pädagogische Praxisempfehlung für eine ehrliche elterliche Reparatur haben sich vier klare Bausteine bewährt: 1) Konkret benennen, was nicht in Ordnung war („Ich habe dich heute Morgen im Flur angeschrien“), 2) volle Verantwortung übernehmen ohne „Aber“-Schuldumkehr (nicht: „… aber du hättest deine Mappe ja suchen können“!), 3) das kindliche Erleben anerkennen („Das war erschreckend und unfair für dich“) und 4) einen konkreten Vorsatz fürs nächste Mal vereinbaren („Wir legen die Mappe abends zusammen an die Tür, und ich atme erst durch, bevor ich rede“).",
      "Ohne Beschämung zu führen heißt auch, dauerhafte Rollen-Etiketten zu vermeiden („der wilde Chaot“, „die kleine Zicke“). Sprache trennt immer Verhalten von Person: Das Schubsen ist tabu — das Kind bleibt geliebt und handlungsfähig.",
    ],
    takeaway:
      "Bei Kinderstreit schützt Moderation (Sicherheit → beide Gefühle spiegeln → gemeinsame Lösung) besser als die Richterrolle. Nach eigenen Ausrutschern hilft als pädagogische Praxisempfehlung eine ehrliche Reparatur ohne Schuldumkehr.",
    safetyNote: {
      title: "Schutz vor Beschämung & Eskalation im Konflikt",
      body: "Abwertende Etiketten, Spott oder demonstratives Anschweigen verletzen Kinder nachhaltig (§ 1631 Abs. 2 BGB). Wenn Familienkonflikte dauerhaft eskalieren oder sich verhärten, helfen kostenfreie und vertrauliche Stellen wie das Elterntelefon (0800 111 0 550, Tageszeiten) oder örtliche Erziehungs- und Familienberatungsstellen.",
    },
    figureId: "conflict-repair-steps",
    quiz: {
      question:
        "Sam hat Lina (7 Jahre) im Morgenstress angeschrien. Welche Entschuldigung leistet echte Beziehungsreparatur ohne Schuldumkehr?",
      answer:
        "„Es tut mir leid, dass ich dich angeschrien habe. Mein Zeitdruck war nicht deine Schuld — lass uns abends die Mappe zusammen bereitlegen.“",
      wrong: [
        "„Tut mir leid, dass ich laut wurde — aber wenn du morgens endlich schneller angezogen wärst, müsste ich dich auch gar nicht erst anschreien.“",
        "Das Thema einfach totschweigen und abends ohne ein Wort ein extra Eis hinstellen, damit der Vorfall möglichst schnell vergessen ist.",
      ],
      explanation:
        "Ein „Aber“ schiebt die Verantwortung fürs eigene Schreien zurück aufs Kind; Totschweigen lässt Unsicherheit stehen. Echte Reparatur übernimmt ungeteilte Verantwortung für das eigene Verhalten und zeigt eine konkrete Lösung.",
    },
    workshop: {
      kind: "timeline",
      title: "Werkstatt: Vier Schritte einer ehrlichen elterlichen Reparatur",
      instruction:
        "Ordne die vier Bausteine von Sams Reparaturgespräch mit Lina nach dem lauten Morgen in eine tragfähige Reihenfolge.",
      entries: [
        {
          text: "In einer ruhigen Minute das Gespräch aktiv eröffnen und das eigene Verhalten konkret benennen",
          target: 0,
          feedback:
            "Kinder warten oft unsicher ab — Erwachsene gehen den ersten Schritt und sprechen das Vorgefallene klar aus.",
        },
        {
          text: "Uneingeschränkt Verantwortung übernehmen, ohne dem Kind mit einem „Aber“ die Schuld zuzuschieben",
          target: 1,
          feedback:
            "Die Verantwortung für Tonfall und Selbstkontrolle liegt immer bei den Erwachsenen.",
        },
        {
          text: "Kurz Raum für das Gefühl des Kindes geben („Das hat dich bestimmt erschreckt“)",
          target: 2,
          feedback:
            "So spürt das Kind, dass seine Perspektive zählt und die Verbindung wieder sicher ist.",
        },
        {
          text: "Einen einfachen, alltagstauglichen Plan für den nächsten Morgen vereinbaren",
          target: 3,
          feedback:
            "Reparatur schaut nach vorn: Eine kleine Struktur-Änderung entlastet beide am nächsten Tag.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Mika (3 Jahre) zerstört versehentlich Linas (7 Jahre) Turm; Lina schubst Mika. Beschreibe, wie Alex ohne Richterrolle und ohne Beschämung in vier knappen Schritten moderiert.",
        hints: [
          "Starte mit der körperlichen Grenze („Stopp — geschubst wird nicht“) ohne abwertendes Etikett.",
          "Spiegele sowohl Linas Frust über den Turm als auch Mikas Schreck.",
          "Schlage statt einer erzwungenen Entschuldigung eine konkrete Wiedergutmachung und einen Schutzplan fürs nächste Bauen vor.",
        ],
        model:
          "1) Alex geht ruhig dazwischen und sichert beide Körper: „Stopp, geschubst wird nicht.“ 2) Ohne Schuldfrage spiegelt Alex beide Seiten: „Lina, du bist richtig wütend, weil dein großer Turm kaputt ist. Und Mika, du hast dich beim Fallen erschreckt.“ 3) Sobald beide ruhiger sind, trennt Alex Verhalten und Person: „Ärger ist okay, Schubsen nicht — wie können wir Mika helfen, dass es ihm wieder gut geht?“ 4) Gemeinsam vereinbaren sie einen neuen Bauplatz auf dem Tisch, damit Mika beim Vorbeilaufen nichts mehr versehentlich umstößt.",
        criteria: [
          "Ich sichere zuerst die körperliche Grenze ohne Beschämung oder Etiketten.",
          "Ich spiegele die Perspektiven beider Kinder neutral statt Richter zu spielen.",
          "Ich leite zu einer konkreten Lösung bzw. Strukturänderung statt zu einer bloßen Pflicht-Floskel an.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Nach einer extrem kurzen Nacht blafft Kim ihren Sohn Noah (4 Jahre) wegen verschütteter Milch an („Nie passt du auf!“). Am Nachmittag möchte sie sauber reparieren. Schreibe ihren konkreten Gesprächseinstieg und begründe kurz, warum ehrliche Reparatur die elterliche Autorität nicht schwächt.",
        hints: [
          "Integriere alle vier pädagogischen Reparaturbausteine (konkret benennen, Verantwortung ohne „Aber“, Gefühl anerkennen, praktischer Blick nach vorn).",
          "Unterscheide ehrliche Fehlerverantwortung klar von Autoritätsverlust.",
          "Erkläre, was Noah dadurch als Modell für eigene Fehler lernt.",
        ],
        model:
          "Kim setzt sich am Nachmittag zu Noah: „Noah, ich möchte noch etwas von heute Morgen klären. Ich habe dich angefahren, als die Milch umgekippt ist, und das war nicht fair. Ich war sehr müde, aber anschreien darf ich dich nicht — das hat dich bestimmt erschreckt. Wenn etwas umkippt, holen wir einfach zusammen ein Tuch.“ Diese pädagogische Reparatur schwächt Kims Führung nicht, sondern stärkt Verlässlichkeit und Vertrauen im Alltag: Noah erlebt ein klares Vorbild dafür, wie man zu eigenen Fehlern steht, ohne jemanden abzuwerten.",
        criteria: [
          "Der Gesprächseinstieg übernimmt volle Verantwortung ohne verstecktes „Aber“.",
          "Die Formulierung erkennt Noahs Erleben an und nennt eine einfache nächste Praxis.",
          "Ich begründe nachvollziehbar, warum Reparatur Bindung und Vorbildfunktion stärkt.",
        ],
      },
    },
    sourceIds: ["bgb-1631", "bioeg-trotz", "nzfh-autonomiephase", "ngk-eltern", "ngk-kinder"],
    studyCitations: [
      "Tronick et al. (1978), JAACAP (Still-Face & Beziehungsreparatur)",
      "Eisenberg, Cumberland & Spinrad (1998), Psychological Inquiry",
      "Leijten et al. (2019), JAACAP (Key Parenting Program Components)",
    ],
  },

  {
    id: "frustration-autonomie-mut",
    lb: 2,
    title: "Frustrationstoleranz stärken statt „Rasenmäher-Eltern“",
    subtitle: "Scaffolding im Alltag: Wie Kinder an lösbaren Hürden wachsen, ohne überfordert oder überbehütet zu werden",
    intro:
      "Lina (7 Jahre) wirft den Stift hin, weil die erste Mathe-Zeile schief aussieht; Noah (4 Jahre) scheitert am Reißverschluss und ruft sofort „Mach du!“. Wer aus Zeitdruck oder Mitleid jede Hürde sofort aus dem Weg räumt („Rasenmäher-Eltern“), nimmt Kindern genau die Übungsfelder, an denen Mut und Ausdauer entstehen.",
    paragraphs: [
      "Nach der Selbstbestimmungstheorie (Ryan & Deci 2000) gedeihen Lernfreude und innerer Antrieb dann, wenn Kinder drei Grundbedürfnisse erleben: Autonomie (selbst mitentscheiden und probieren), Kompetenzerleben (spüren „Ich schaffe das Schritt für Schritt“) und soziale Eingebundenheit (sich dabei sicher begleitet fühlen). Gleichzeitig reifen die Exekutiven Funktionen — insbesondere Frustration aushalten, Pläne anpassen und eine Strategie wechseln — über die gesamte Kindheit schrittweise heran (Diamond 2013).",
      "Zwischen zwei ungesunden Extremen liegt das wirksamste Prinzip der Entwicklungspsychologie: Scaffolding (wörtlich: ein Baugerüst aufstellen). „Rasenmäher-Eltern“ nehmen dem Kind jede Reibung sofort ab — dadurch bleibt kurzfristig zwar Harmonie, aber das Kind erlebt unbewusst die Botschaft „Allein schaffst du es nicht“. Das gegenteilige Extrem — kaltes Alleinlassen („Sieh selbst zu, du bist groß genug“) — führt bei zu hohen Hürden zu Resignation und Blockade.",
      "Gutes Scaffolding gibt genau so viel Hilfe, wie im Moment nötig ist, und baut das Gerüst wieder ab, sobald der nächste Schritt sitzt. Beim klemmenden Reißverschluss bedeutet das: Kim fädelt den untersten Anfang ein, und Noah zieht den Rest hoch. Bei Linas schwerer Aufgabe teilt Alex das Problem in einen winzigen ersten Teil („Lass uns nur die erste Zeile anschauen — welchen Schritt kennst du schon?“) statt die Lösung vorzusagen.",
      "Ein oft unterschätzter Schlüssel ist das elterliche Aushalten kleiner Frustrationen. Wenn ein Kind kurz schimpft oder ringt, ist das kein Alarmsignal, das sofort abgestellt werden muss — es ist die normale Arbeitstemperatur beim Lernen. Ein ruhiger Satz („Das klemmt echt hartnäckig — probier ruhig noch zweimal, ich bin hier, falls du einen Tipp brauchst“) hält die Verbindung warm und lässt dem Kind den Erfolg.",
      "Auch hier gilt Realismus statt Ideologie: Morgens fünf Minuten vor dem Bus ist nicht der richtige Moment für eine zehnminütige Schnürsenkel-Übung. Bewusst gewählte Übungsfenster am Nachmittag oder Wochenende — gekoppelt mit nüchternem Prozess-Lob (LB 1) — machen Selbstständigkeit alltagstauglich und stressfrei.",
    ],
    takeaway:
      "Scaffolding hält die Mitte zwischen Abnehmen („Rasenmäher-Eltern“) und Alleinlassen: Du gibst nur den kleinsten nötigen Anschub, hältst kleine Frustrationen ruhig mit aus und lässt dem Kind das echte Kompetenzerleben (Ryan & Deci 2000; Diamond 2013).",
    figureId: "scaffolding-spectrum",
    quiz: {
      question:
        "Noah (4 Jahre) kämpft am Nachmittag mit seinem Jackenreißverschluss und wird ungeduldig. Welche Reaktion zeigt echtes Scaffolding?",
      answer:
        "„Der Anfang ist echt knifflig — ich hake unten kurz ein, und du ziehst ihn bis oben hoch.“",
      wrong: [
        "„Gib her, das dauert sonst ewig!“ — und die komplette Jacke rasch selbst schließen, damit es losgeht.",
        "„Du bist jetzt vier, solange du das nicht komplett allein schaffst, gehen wir nicht raus.“",
      ],
      explanation:
        "Scaffolding überbrückt gezielt nur die noch zu schwere Teilstelle (das Einfädeln) und lässt Noah den lösbaren Rest selbst meistern — so wächst echte Selbstwirksamkeit.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Abnehmen, Scaffolding oder Überfordern?",
      instruction:
        "Ordne vier Alltagssituationen dem passenden Unterstützungsmodus zu.",
      categories: [
        "Überbehütung / Abnehmen",
        "Gezieltes Scaffolding (Gerüst)",
        "Alleinlassen / Überfordern",
      ],
      entries: [
        {
          text: "Alex löst die knifflige Bastel-Faltung komplett für Lina (7 J.), bevor sie selbst einen zweiten Versuch macht.",
          target: 0,
          feedback:
            "Sofortiges Abnehmen verhindert die eigene Erfolgserfahrung und fördert rasches Aufgeben.",
        },
        {
          text: "Sam faltet eine Muster-Ecke vor, benennt den Trick und lässt Lina die anderen drei Ecken selbst falten.",
          target: 1,
          feedback:
            "Vormachen am ersten Schritt und selbstständiges Umsetzen der nächsten Schritte ist klassisches Scaffolding.",
        },
        {
          text: "Mika (2 J.) scheitert an der schweren Trinkflasche; niemand hilft, mit dem Kommentar „Da musst du jetzt durch“.",
          target: 2,
          feedback:
            "Eine motorisch noch unlösbare Hürde ohne Unterstützung erzeugt Hilflosigkeit statt Ausdauer.",
        },
        {
          text: "Kim bleibt am Klettergerüst ruhig in Sichtweite, gibt Noah (4 J.) einen verbalen Halt-Tipp („Schau mal links auf die Stufe“) und greift nur ein, wenn es unsicher wird.",
          target: 1,
          feedback:
            "Sichere Begleitung mit kleinem Hinweis stärkt Körpereinschätzung, Mut und Problemlösen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Lina (7 Jahre) wirft beim Üben der Schreibschrift frustriert den Bleistift weg („Ich kann das sowieso nie!“). Entwickle eine konkrete Scaffolding-Reaktion mit drei Elementen: Frustration kurz aushalten/spiegeln, Aufgabe verkleinern und den Erfolg bei Lina lassen.",
        hints: [
          "Vermeide abwertende Kommentare („Stell dich nicht so an“) ebenso wie vorschnelles Übernehmen.",
          "Verkleinere den nächsten Schritt auf eine wirklich lösbare Mini-Etappe (z. B. ein einzelner Bogen).",
          "Schließe mit einem kurzen, konkreten Hinweis auf ihre Strategie statt pauschalem Eigenschafts-Lob.",
        ],
        model:
          "Sam bleibt ruhig sitzen und spiegelt erst den Frust: „Der Buchstabe nervt dich gerade richtig, weil der Schwung zweimal verrutscht ist.“ Statt die Zeile selbst zu schreiben oder das Heft wegzupacken, verkleinert Sam die Hürde: „Lass uns den Rest der Seite erst mal abdecken — wir probieren nur zwei große Schwünge ganz langsam auf dem Schmierblatt.“ Nach dem zweiten Versuch merkt Sam konkret an: „Diesmal hast du den Stift lockerer gehalten, dadurch wurde der Bogen viel gleichmäßiger.“ So bleibt die Leistung bei Lina.",
        criteria: [
          "Ich spiegele die Frustration ruhig, statt sie wegzureden oder abzuwerten.",
          "Ich teile die Hürde per Scaffolding in einen lösbaren ersten Teilschritt.",
          "Ich belasse Handlung und Erfolgserlebnis klar beim Kind.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Morgens um 07:40 Uhr droht der Bus abzufahren, und Noah (4 Jahre) möchte unbedingt selbst seine Schleife binden, was sonst noch 10 Minuten dauert. Wie trennst du realistischen Alltags-Zeitdruck von guten Scaffolding-Übungsfenstern, ohne in Machtkämpfe oder Dauer-Abnehmen zu kippen?",
        hints: [
          "Erkenne an, dass nicht jede Zeitdruck-Minute ein Übungsfenster sein muss.",
          "Kombiniere transparente Pragmatik am Morgen mit einem klaren, verlässlichen Übungsmoment am Nachmittag.",
          "Nutze eine kleine Teilaufgabe (z. B. Klettverschluss oder einen Knoten), damit Autonomie trotzdem spürbar bleibt.",
        ],
        model:
          "Gutes Scaffolding heißt nicht, unter akutem Zeitdruck jeden Morgen zu eskalieren. Kim erklärt klar und freundlich: „Ich weiß, du möchtest das selbst schaffen — jetzt fährt in vier Minuten der Bus, deshalb mache ich heute schnell den ersten Knoten und du ziehst fest zu. Heute Nachmittag vor dem Spielplatz nehmen wir uns fünf Minuten extra nur für die ganze Schleife.“ So schützt Kim den Morgenfrieden, wahrt Noahs Autonomie über einen Mini-Beitrag und schafft ein entspanntes Übungsfenster mit echtem Kompetenzerleben (Ryan & Deci 2000).",
        criteria: [
          "Ich unterscheide klug zwischen akuter Zeitdruck-Situation und entspanntem Übungsfenster.",
          "Ich halte trotzdem eine kleine passende Teilaufgabe für das Kind offen.",
          "Ich vermeide sowohl Machtkampf als auch generelles Abnehmen im ganzen Alltag.",
        ],
      },
    },
    sourceIds: ["bioeg-entwicklung", "bioeg-trotz", "nzfh-autonomiephase"],
    studyCitations: [
      "Ryan & Deci (2000), American Psychologist (Self-Determination Theory)",
      "Diamond (2013), Annual Review of Psychology (Executive Functions)",
    ],
  },
];
