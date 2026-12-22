import type { Lesson } from "../model/types";

export const LB1_LESSONS: readonly Lesson[] = [
  {
    id: "bindung-feinfuehligkeit",
    lb: 1,
    title: "Bindung, „Serve and Return“ & Beziehungsreparatur statt Perfektion",
    subtitle: "Verlässliche Antworten, Stresspuffer & sichere Grenzen bei Überforderung",
    intro:
      "Kinder brauchen keine fehlerfreien Eltern, sondern verlässliche Bezugspersonen, die Signale wahrnehmen, Stress abpuffern und nach holprigen Momenten wieder Verbindung aufbauen.",
    paragraphs: [
      "Im Alltag mit Baby Mika (8 Monate) zeigt sich das Grundprinzip frühkindlicher Entwicklung in Sekunden: Mika brabbelt und zeigt auf den roten Ball, Alex lächelt zurück und sagt „Ja, der rote Ball rollt!“. In der Entwicklungsforschung heißt dieses wechselseitige Hin und Her „Serve and Return“ (Shonkoff & Bales 2011). Wenn Bezugspersonen feinfühlig auf Blicke, Laute oder Kummer antworten, verknüpft das junge Gehirn emotionale Sicherheit mit Sprache und Neugier. Zugleich wirken verlässliche Erwachsene als biologischer Stresspuffer, damit Belastungen nicht zu dauerhaftem toxischem Stress werden (Shonkoff et al. 2012).",
      "Viele Eltern geraten jedoch unter Perfektionsdruck — als müsse jede einzelne Reaktion fehlerlos sein. Die Forschung entlastet ausdrücklich: In der großen Meta-Analyse von Bakermans-Kranenburg et al. (2003) zeigten randomisierte Bindungs- und Feinfühligkeits-Interventionen insgesamt robuste positive Effekte auf elterliche Feinfühligkeit (d = 0,33) und Bindungssicherheit (d = 0,20); die Moderatoranalyse ergab dabei den Leitsatz „Less is more“ — kurze, alltagsnahe Impulse mit klarem Fokus auf Feinfühligkeit wirkten oft besser als überladene Dauerprogramme. Auch neuere Befunde bestätigen die Rolle sensitiver Begleitung (Madigan et al. 2024). Entscheidend ist nicht ständige Harmonie, sondern Beziehungsreparatur: Schon Tronick et al. (1978) zeigten, dass selbst gut eingespielte Eltern-Kind-Paare sich ständig kurz verpassen und anschließend wieder zusammenfinden.",
      "Ein weiterer Irrtum entsteht aus enger westlicher Einzelfokus-Sicht (Keller 2018): Sichere Bindung hängt nicht an einer einzigen erschöpften Person rund um die Uhr. Kinder können tragfähige Bindungen zu mehreren verlässlichen Bezugspersonen aufbauen — zu beiden Elternteilen, vertrauten Großeltern, Kita-Fachkräften oder engen Bezugspersonen im Umfeld wie der alleinerziehenden Nachbarin Kim. Ein stützendes Netzwerk schützt gleichzeitig das Kind und die Energie der Eltern.",
      "Gerade in Erschöpfungsmomenten — etwa wenn ein Baby nachts nicht aufhört zu schreien — zählt neben Wärme eine klare Schutzgrenze: In Deutschland haben Kinder nach § 1631 Abs. 2 BGB (Recht seit 2000, aktueller Wortlaut seit 2023) ein uneingeschränktes Recht auf gewaltfreie Erziehung; körperliche Bestrafungen, seelische Verletzungen und andere entwürdigende Maßnahmen sind unzulässig. Niemand ist gegen akute Überforderung immun — deshalb rettet die feste Notfallkette gegen Schütteltrauma im Ernstfall Leben.",
    ],
    takeaway:
      "Bindungssicherheit wächst aus verlässlichen „Serve-and-Return“-Momenten, mehreren tragfähigen Bezugspersonen und ehrlicher Reparatur nach Fehlern — niemals aus Perfektion oder Härte.",
    safetyNote: {
      title: "Stufe-1-Schutzregel: Schütteltrauma-Notfallkette (NZFH) & § 1631 Abs. 2 BGB",
      body: "Ein Baby darf niemals geschüttelt werden — schon wenige Sekunden können lebensgefährliche Hirnverletzungen auslösen. Wenn dir bei anhaltendem Schreien die Kraft ausgeht: 1. Baby an einen sicheren Ort legen (ins Gitterbett oder auf eine freie Fläche am Boden), 2. Raum kurz verlassen, 3. tief durchatmen und beruhigen, 4. alle paar Minuten nach dem Kind schauen, 5. Hilfe holen (Partner/in, Vertrauensperson, 24/7 TelefonSeelsorge 0800 111 0 111 oder 0800 111 0 222, ärztlicher Bereitschaftsdienst 116 117; tagsüber Elterntelefon 0800 111 0 550 oder Frühe Hilfen / Schreiambulanz unter elternsein.info). Bei jedem Verdacht, dass ein Baby geschüttelt wurde: sofort Kinderklinik oder Notruf 112 — niemals abwarten! Nach § 1631 Abs. 2 BGB sind körperliche Bestrafungen, seelische Verletzungen und entwürdigende Maßnahmen generell unzulässig.",
    },
    figureId: "serve-return-repair",
    quiz: {
      question:
        "Was zeigt die Bindungsforschung (Tronick 1978; Bakermans-Kranenburg 2003; Keller 2018) zum Alltag mit Babys und Kindern?",
      answer:
        "Verlässliche Feinfühligkeit, ehrliche Reparatur nach Fehlern und mehrere vertraute Bezugspersonen tragen Bindung sicherer als Perfektionsdruck.",
      wrong: [
        "Eine einzige Bezugsperson muss pausenlos und fehlerfrei reagieren, sonst entsteht schon nach wenigen Missverständnissen eine dauerhafte Bindungsstörung.",
        "Schreien lassen ohne Zuwendung härtet Babys frühzeitig ab, stärkt ihre spätere Belastbarkeit und macht sie schneller selbstständig.",
      ],
      explanation:
        "Sichere Bindung entsteht durch wiederkehrendes Aufgreifen von Signalen, Beziehungsreparatur nach kurzen Missverständnissen und verlässliche Menschen im Umfeld — nicht durch Perfektion oder Kälte.",
    },
    workshop: {
      kind: "classify",
      title: "Alltagsszenen bei Alex, Sam & Kim einordnen",
      instruction:
        "Ordne jede Szene der passenden Handlungsweise zu: Feinfühliges Serve-and-Return, Beziehungsreparatur oder akute NZFH-Notfallkette.",
      categories: [
        "Feinfühliges Serve-and-Return",
        "Ehrliche Beziehungsreparatur",
        "Akute NZFH-Notfallkette & Hilfe",
      ],
      entries: [
        {
          text: "Mika (8 Monate) zeigt auf eine Krähe am Fenster und lacht; Sam folgt dem Blick und benennt den Vogel ruhig.",
          target: 0,
          feedback:
            "Blick aufgreifen, benennen und Freude teilen ist ein klassischer Serve-and-Return-Kreislauf.",
        },
        {
          text: "Nach einem hektischen Morgen ist Alex gegenüber Lina (7 Jahre) laut geworden. Am Nachmittag sagt Alex: „Es tut mir leid, dass ich geschrien habe. Ich war gestresst — das war nicht deine Schuld.“",
          target: 1,
          feedback:
            "Verantwortung übernehmen ohne Ausreden stärkt Vertrauen und lehrt Kinder konstruktive Fehlerkultur.",
        },
        {
          text: "Mika schreit nachts seit zwei Stunden untröstlich; Sam spürt Wut und Kontrollverlust, legt Mika sicher ins Gitterbett, geht kurz in die Küche zum Durchatmen, schaut alle paar Minuten nach und weckt Alex bzw. ruft 0800 111 0 111 an.",
          target: 2,
          feedback:
            "Genau so schützt die NZFH-Notfallkette das Baby vor Schütteltrauma: sicher ablegen, kurz Abstand gewinnen, alle paar Minuten nachschauen und reale 24/7-Hilfe nutzen.",
        },
        {
          text: "Kim (alleinerziehend) merkt am Abend, dass sie Noah (4 Jahre) im Stress abgewürgt hat, setzt sich ans Bett und fragt ruhig nach seinem Bild aus der Kita.",
          target: 1,
          feedback:
            "Auch nach einem angespannten Nachmittag stellt ehrliches Wiederanknüpfen die emotionale Sicherheit rasch her.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Sam macht sich Vorwürfe, weil Sam heute zweimal im Stress ungeduldig wurde, und fürchtet, dadurch die Bindung zu Mika dauerhaft zu beschädigen. Erkläre Sam anhand von Serve-and-Return und Beziehungsreparatur, worauf es wirklich ankommt.",
        hints: [
          "Erkläre kurz, wie Serve-and-Return im Alltag ohne großen Aufwand funktioniert.",
          "Nutze das Prinzip der Beziehungsreparatur (Tronick 1978) gegen Perfektionsdruck.",
          "Nenne eine konkrete Schutz- oder Entlastungsregel für Momente starker Erschöpfung.",
        ],
        model:
          "Bindungssicherheit hängt nicht von fehlerfreien Tagen ab, sondern von wiederkehrenden verlässlichen Serve-and-Return-Momenten und aktiver Beziehungsreparatur. Wenn man im Stress ungeduldig war, zählt das ehrliche Wiederanknüpfen danach — Verantwortung übernehmen, ruhig zuhören und Verbindung herstellen. Sobald die Erschöpfung sehr hoch wird, schützt rechtzeitiges Abgeben an eine vertraute Person oder im Akutfall beim schreienden Baby die NZFH-Notfallkette (sicher ablegen, kurz durchatmen, alle paar Minuten nachschauen, Hilfe holen).",
        criteria: [
          "Benennt Serve-and-Return oder feinfühlige Antworten im Alltag nachvollziehbar.",
          "Trennt verlässliche Beziehungsreparatur klar vom Anspruch auf Perfektion.",
          "Nennt einen konkreten Schutz- oder Entlastungsschritt bei hoher Erschöpfung.",
        ],
      },
      2: {
        prompt:
          "Ein befreundeter Vater sagt: „Wenn mein Baby nachts durchschreit, halte ich es einfach ganz fest auf dem Arm, bis es aufhört — Hilfe anrufen wäre mir peinlich.“ Begründe klar und respektvoll, warum die NZFH-Notfallkette und 24/7-Hilfen genau in solchen Nächten entscheidend sind.",
        hints: [
          "Benenne das konkrete Risiko von Kontrollverlust und Schütteltrauma ohne Schuldzuweisung.",
          "Beschreibe alle Schritte der NZFH-Notfallkette einschließlich Nachschauen und Notruf 112 bei Verdacht.",
          "Unterscheide eine nachts tatsächlich erreichbare 24/7-Stelle von Tages-Beratungszeiten.",
        ],
        model:
          "Anhaltendes nächtliches Schreien kann jeden erschöpften Erwachsenen binnen Minuten an die Grenze der Selbstkontrolle bringen — genau dann droht im Affekt ein lebensgefährliches Schütteltrauma. Stärke zeigt sich darin, das Baby rechtzeitig sicher ins Gitterbett oder auf den Boden zu legen, kurz den Raum zu verlassen, tief durchatmen, alle paar Minuten nach dem Kind zu schauen und Hilfe zu holen. Nachts sind die TelefonSeelsorge (0800 111 0 111 oder 0800 111 0 222, kostenfrei und anonym) sowie der ärztliche Bereitschaftsdienst 116 117 (kostenfrei rund um die Uhr) erreichbar, tagsüber ergänzen Elterntelefon (0800 111 0 550) und Schreiambulanzen der Frühen Hilfen. Besteht auch nur der geringste Verdacht auf Schütteln, zählen sofort Kinderklinik oder Notruf 112.",
        criteria: [
          "Begründet das akute Risiko bei Erschöpfung sachlich und ohne moralische Abwertung.",
          "Enthält die vollständige NZFH-Notfallkette inklusive regelmäßigem Nachschauen und 112 bei Verdacht.",
          "Unterscheidet eine reale 24/7-Anlaufstelle sauber von Tagesangeboten.",
        ],
      },
    },
    sourceIds: [
      "bgb-1631",
      "nzfh-schuetteln",
      "nzfh-buendnis",
      "nzfh-fruehe-hilfen",
      "nzfh-schreiambulanzen",
      "kbv-116117",
      "telefonseelsorge",
      "ngk-eltern",
      "ngk-kinder",
      "hilfetelefon-frauen",
      "hilfetelefon-maenner",
      "hilfe-portal-missbrauch",
    ],
    studyCitations: [
      "Shonkoff, J. P., & Bales, S. N. (2011). Child Development, 82(1), 17–32.",
      "Shonkoff, J. P., et al. (2012). Pediatrics, 129(1), e232–e246.",
      "Bakermans-Kranenburg, M. J., et al. (2003). Psychological Bulletin, 129(2), 195–215.",
      "Madigan, S., et al. (2024). Psychological Bulletin, 150(10), 1161–1189.",
      "Tronick, E., et al. (1978). J. Am. Acad. Child Psychiatry, 17(1), 1–13.",
      "Keller, H. (2018). PNAS, 115(45), 11414–11419.",
    ],
  },
  {
    id: "entwicklungsfenster-beduerfnisse",
    lb: 1,
    title: "Entwicklungsfenster (0–10 J.), Exekutive Funktionen & realistische Erwartungen",
    subtitle: "Warum typische Grenzen kein böser Wille sind — inkl. Hauptlabor 1a",
    intro:
      "Viele Familienkonflikte entstehen nicht aus Bosheit des Kindes, sondern weil Erwachsene Fähigkeiten erwarten, deren Gehirnstrukturen gerade erst wachsen.",
    paragraphs: [
      "Wenn Mika mit 20 Monaten wegen eines grünen Bechers weint oder Noah mit drei Jahren eine Schaufel wegnimmt, denken erschöpfte Erwachsene schnell an „Absicht“ oder „Provozieren“. Die Entwicklungsneurobiologie zeichnet ein anderes Bild: Die sogenannten Exekutiven Funktionen — Impulskontrolle, Arbeitsgedächtnis und geistiges Umschalten — sitzen vor allem im präfrontalen Kortex und reifen über mehr als zwei Jahrzehnte (Diamond 2013). Dass Selbstregulation für Gesundheit, Lernen und Zufriedenheit langfristig enorm wichtig ist, zeigte etwa die Dunedin-Längsschnittstudie (Moffitt et al. 2011) — genau deshalb lohnt sich geduldiges, altersgerechtes Üben statt frühem Leistungsdruck.",
      "Zwischen 0 und 10 Jahren verschieben sich die Kernbedürfnisse deutlich (BIÖG): Im ersten Lebensjahr stehen Sicherheit, körperliche Nähe, Verlässlichkeit und Reizschutz im Mittelpunkt — Fremdeln um 8 Monate zeigt gesunde Bindung, keinen Trotz. Zwischen 1 und 3 Jahren erwacht der eigene Wille, während die Gefühlsbremse noch winzig ist; kurze Wutanfälle sind normale Reifungsschritte der Autonomiephase. Im Kita-Alter (3–6 Jahre) blühen Sprache, Fantasie und erste Perspektivübernahme auf, gleichzeitig können magische Ängste im Dunkeln oder Streit ums Abwechseln noch heftig ausfallen.",
      "Im Grundschulalter (6–10 Jahre) wachsen Regelverständnis, Planung und Freundschaften stark, doch Daueraufmerksamkeit nach einem langen Schultag bleibt begrenzt: Eine 7-Jährige wie Lina braucht nachmittags zuerst Bewegung und kurze Etappen statt 45 Minuten Stillhalte-Druck. Wer Verhalten zuerst durch die Brille des aktuellen Entwicklungsfensters liest, reagiert ruhiger, setzt klarere Grenzen und spart enorm viel Familienenergie.",
      "Realistische Erwartungen schützen auch vor einer modernen Alltagsfalle: Wenn Kinder unruhig sind — im Restaurant, beim Warten oder nach der Kita — greifen viele Eltern erschöpft zum Smartphone. Doch gerade junge Kinder lernen Selbstregulation durch analoge Begleitung, nicht durch schnelle Bildschirmreize. Die deutsche AWMF-S2k-Leitlinie 027-075 setzt hier klare, altersgestaffelte Leitplanken für 0 bis 12 Jahre.",
    ],
    takeaway:
      "Was wie Trotz oder Unlust wirkt, ist zwischen 0 und 10 Jahren oft eine normale Reifungsgrenze der Exekutiven Funktionen. Wer das Altersfenster kennt, begleitet ruhiger und vermeidet unnötige Machtkämpfe.",
    safetyNote: {
      title: "Stufe-1-Schutzregel: AWMF-S2k-Bildschirmzeit-Anker (Leitlinie 027-075)",
      body: "Die kinderärztliche AWMF-S2k-Leitlinie 027-075 (DGKJ et al., medienleitlinie.de) nennt klare Obergrenzen für die Freizeit-Bildschirmnutzung: unter 3 Jahren 0 Min. (komplett bildschirmfrei); 3–6 Jahre höchstens 30 Min. an einzelnen Tagen, immer begleitet (nicht ohne Eltern); 6–9 Jahre höchstens 30–45 Min. an einzelnen Tagen, ohne freien Internetzugang und ohne eigene Spielkonsole; 9–12 Jahre höchstens 45–60 Min. täglich, Internet nur beaufsichtigt, eigenes Smartphone frühestens ab 9 (besser ab 12) Jahren. In jedem Alter gilt: Bildschirme niemals zur Beruhigung, beim Essen, als Belohnung oder als Bestrafung einsetzen — und mindestens 60 Minuten vor dem Schlafen ausschalten.",
    },
    figureId: "dev-windows-axis",
    lab: "dev-compass",
    quiz: {
      question:
        "Warum wirft ein 20 Monate altes Kind bei einem kleinen Anlass oft alle guten Vorsätze über Bord und weint heftig?",
      answer:
        "Weil die präfrontalen Exekutiven Funktionen (Impuls- und Emotionsbremse) erst zu reifen beginnen und starke Gefühle es rasch überfluten.",
      wrong: [
        "Weil Kleinkinder ab dem ersten Geburtstag gezielt Strategien planen, um Eltern zu manipulieren und so ihren Willen durchzusetzen.",
        "Weil Eltern noch nicht früh genug mit strengen Konsequenzen oder Bildschirm-Ablenkung eingegriffen und das Weinen damit gefördert haben.",
      ],
      explanation:
        "Nach Diamond (2013) reifen Impulskontrolle, Arbeitsgedächtnis und Flexibilität über viele Jahre. Im Kleinkindalter brauchen Gefühle zuerst ruhige Co-Regulation durch Erwachsene.",
    },
    workshop: {
      kind: "classify",
      title: "Entwicklungstypisch einordnen (0–10 Jahre)",
      instruction:
        "Ordne jede fiktive Alltagsszene dem passenden Entwicklungsfenster und Fokus zu.",
      categories: [
        "Säugling (0–1 J.): Sicherheit & Reizschutz",
        "Kleinkind (1–3 J.): Impulsgrenze & Autonomie",
        "Kita (3–6 J.): Fantasie & soziales Üben",
        "Grundschule (6–10 J.): Etappen & Medienrahmen",
      ],
      entries: [
        {
          text: "Mika (8 Monate) weint beim vertrauten Nachbarn und sucht sofort Blickkontakt und Arm bei Alex.",
          target: 0,
          feedback:
            "Fremdeln ab ca. 6–9 Monaten ist ein gesundes Zeichen für gefestigte Bindung an vertraute Bezugspersonen.",
        },
        {
          text: "Mika (2 Jahre) klettert nach 15 Minuten Warten unruhig vom Restaurantstuhl und braucht einen kurzen Gang vor die Tür statt eines Videos.",
          target: 1,
          feedback:
            "Kurze Sitzspanne ist normal; unter 3 Jahren gilt nach AWMF S2k 027-075: 0 Min. Bildschirmzeit.",
        },
        {
          text: "Noah (5 Jahre) hat abends nach einer Drachengeschichte Angst im dunklen Flur und bittet Kim um ein kleines Nachtlicht.",
          target: 2,
          feedback:
            "Starkes magisches Denken ist im Kita-Alter typisch; ruhige Sicherheit hilft besser als Ausreden.",
        },
        {
          text: "Lina (9 Jahre) möchte wie Klassenkameraden abends allein im Zimmer online chatten; Alex und Sam vereinbaren stattdessen klare Wohnraum-Zeiten nach AWMF S2k.",
          target: 3,
          feedback:
            "Mit 9–12 Jahren bleiben beaufsichtigtes Internet und max. 45–60 Min. Bildschirmzeit wichtige Leitplanken.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Auf dem Spielplatz sagt ein Bekannter zu Kim über den dreijährigen Noah: „Der weiß doch genau, dass man teilt — der will nur seinen Kopf durchsetzen!“ Formuliere eine ruhige Antwort für Kim auf Basis der Exekutiven Funktionen.",
        hints: [
          "Unterscheide zwischen „eine Regel theoretisch kennen“ und „einen Impuls im Moment bremsen“.",
          "Erkläre kurz den Reifungsstand der Exekutiven Funktionen im Alter von 3 Jahren.",
          "Beschreibe, wie Kim die Situation konkret und ohne Beschämung begleitet.",
        ],
        model:
          "Mit drei Jahren kennen Kinder das Wort „teilen“ oft schon, aber ihre Exekutiven Funktionen — besonders Impulskontrolle und Perspektivübernahme — stecken noch mitten im Aufbau (Diamond 2013). Im aufregenden Spielplatz-Moment gewinnt der spontane Impuls, nicht böser Wille. Statt zu schimpfen, geht Kim ruhig dazwischen, benennt beide Wünsche und übt mit den Kindern konkret das Abwechseln oder Tauschen.",
        criteria: [
          "Trennt Regelwissen sauber von noch reifender Impulskontrolle.",
          "Ordnet das Verhalten als typisches Entwicklungsfenster statt bewusster Provokation ein.",
          "Beschreibt eine konkrete, ruhige Begleitung ohne Beschämung.",
        ],
      },
      2: {
        prompt:
          "Im Familienurlaub sitzen Alex, Sam, Mika (2 Jahre) und Lina (7 Jahre) abends im Restaurant; das Essen dauert 40 Minuten. Entwirf einen realistischen, bildschirmfreien Plan für beide Kinder nach Entwicklungsstand und AWMF S2k 027-075.",
        hints: [
          "Nenne die AWMF-S2k-Obergrenze für unter 3 Jahre und das Verbot von Beruhigungs-Bildschirmen.",
          "Berücksichtige die unterschiedliche Aufmerksamkeitsspanne eines 2-Jährigen und einer 7-Jährigen.",
          "Baue konkrete analoge 0-€-Wechsel oder kurze Bewegungspausen ein.",
        ],
        model:
          "Nach der AWMF-S2k-Leitlinie 027-075 gilt für Mika (2 Jahre) 0 Min. Bildschirmzeit — und auch für Lina (7 Jahre) dienen Bildschirme nicht zur Beruhigung oder beim Essen. Weil ein Zweijähriger keine 40 Minuten stillsitzen kann, wechseln sich Alex und Sam mit kurzen 5-Minuten-Gängen vor die Tür ab und haben ein kleines Bilderbuch oder Holzfiguren dabei. Lina kann mit Papier und Stift Tic-Tac-Toe spielen, ein Suchspiel am Tisch erfinden („Ich sehe was, was du nicht siehst“) oder die Getränke mitbestellen — so bleiben beide Altersstufen ohne Handy-Konflikt entspannt.",
        criteria: [
          "Wendet die AWMF-S2k-Regeln (< 3 J. 0 Min., keine Beruhigungs-Bildschirme) korrekt an.",
          "Unterscheidet die altersgerechten Bedürfnisse von 2 und 7 Jahren.",
          "Schlägt konkrete analoge, alltagstaugliche Lösungen vor.",
        ],
      },
    },
    sourceIds: [
      "bioeg-entwicklung",
      "bioeg-trotz",
      "awmf-medien-ueberblick",
      "awmf-medien-detail",
      "bioeg-medien-dauer",
    ],
    studyCitations: [
      "Diamond, A. (2013). Annual Review of Psychology, 64, 135–168.",
      "Moffitt, T. E., et al. (2011). PNAS, 108(7), 2693–2698.",
    ],
  },
  {
    id: "kinderschlaf-sids-routinen",
    lb: 1,
    title: "Kindlicher Schlaf, Abendroutinen & sichere Schlafumgebung (SIDS-Schutz)",
    subtitle: "Lebensrettende SIDS-Regeln im 1. Jahr & ruhige Abende bis 10 Jahre — inkl. Hauptlabor 1b",
    intro:
      "Guter Kinderschlaf schützt Entwicklung, Stimmung und die Kraft der gesamten Familie — und im ersten Lebensjahr senken wenige klare Umgebungsregeln das Risiko des Plötzlichen Kindstods (SIDS) drastisch.",
    paragraphs: [
      "Im ersten Lebensjahr gilt ein eindeutiger medizinischer Goldstandard (BIÖG; AAP Moon et al. 2022): Das Baby wird zu jedem Schlaf — tags wie nachts — immer auf den Rücken gelegt, auf eine feste, ebene Matratze im eigenen Babybett oder Beistellbett im Schlafzimmer der Eltern. Ins Bett gehören ausschließlich ein passender Babyschlafsack und sonst nichts: keine Kissen, keine losen Decken, keine Nestchen (Bettumrandungen), keine Felle und keine großen Kuscheltiere. Als optimale Raumtemperatur fürs Baby-Schlafzimmer nennt das BIÖG 18 °C (kühl und ohne Überwärmung), das Baby trägt im Bett kein Mützchen (Überwärmungsgefahr, da Säuglinge Wärme über den Kopf abgeben), und die Wohnung ist vollständig rauchfrei. Ein Schnuller zum Einschlafen kann — bei gestillten Babys erst nach etabliertem Stillen — als optionaler Schutzfaktor angeboten werden.",
      "Eine häufige Unsicherheit ab etwa 5 bis 8 Monaten betrifft das Drehen: Einschlaf-Ablage und selbstständiges Weiterdrehen müssen sauber getrennt werden (BIÖG; AAP Moon et al. 2022). Das Baby wird im gesamten ersten Lebensjahr zum Einschlafen immer auf den Rücken gelegt. Solange es sich noch nicht sicher in beide Richtungen zurückdreht — oder gern auf dem Bauch einschläft —, rät das BIÖG, das Baby im Schlaf sanft wieder auf den Rücken zu drehen. Sobald es sich aber selbstständig sicher in beide Richtungen (Rücken auf Bauch und Bauch auf Rücken) dreht, darf es laut AAP in seiner selbst erreichten Position weiterschlafen, solange das Bett frei von losen Gegenständen bleibt. Lagerungskeile, Handtuchrollen oder Kissen zum Fixieren sind gefährlich und gehören niemals ins Babybett.",
      "Besonders wichtig sind realistische, klare Familienbett-Ausschlussregeln (BIÖG; Moon et al. 2022): Am sichersten schläft ein Baby im eigenen Bett im Elternschlafzimmer — das empfiehlt das BIÖG ausdrücklich auch bei Flaschennahrung. Absolutes Tabu — wegen extrem hoher Erstickungs- und Einklemmgefahr — ist gemeinsames Einschlafen auf einem Sofa, Sessel oder Wasserbett. Ebenso darf ein Baby niemals im Elternbett schlafen, wenn eine Bezugsperson raucht (laut AAP auch bei Rauchen in der Schwangerschaft), Alkohol, Drogen oder müde machende Medikamente genommen hat oder stark übermüdet ist.",
      "Über das Babyalter hinaus orientieren sich gesunde Schlafspannen am Konsens der American Academy of Sleep Medicine (Paruthi et al. 2016): 4–12 Monate 12–16 Stunden (inkl. Tagschlaf), 1–2 Jahre 11–14 Stunden, 3–5 Jahre 10–13 Stunden und 6–12 Jahre 9–12 Stunden. Für ruhige Abende bewährt sich eine konsistente, bildschirmfreie 3-Schritte-Abendroutine (z. B. Umziehen/Zähneputzen, Vorlesen, kurzes Kuscheln): Mindell et al. (2015) zeigten dosisabhängig besseres Einschlafen und längere Schlafdauer, je regelmäßiger die Abendroutine stattfand — und Bildschirme gehören nach AWMF S2k mindestens 60 Minuten vor dem Schlafen aus.",
    ],
    takeaway:
      "Im 1. Lebensjahr schützt die konsequente SIDS-Umgebung (Rücken-Ablage, eigenes festes Bett im Elternzimmer, Schlafsack, ~18 °C, kein Mützchen, rauchfrei, klare Familienbett-Ausschlüsse); bis 10 Jahre tragen AASM-Schlafspannen und ruhige 3-Schritte-Routinen den Abend.",
    safetyNote: {
      title: "Stufe-1-Schutzregel: Familienbett-Ausschlüsse, Drehen & nächtliche Notfallkette",
      body: "1. Familienbett-Ausschlüsse (BIÖG / AAP): Am sichersten ist das eigene Babybett im Elternschlafzimmer (ausdrücklich auch bei Flaschennahrung). Niemals mit einem Baby auf Sofa, Sessel oder Wasserbett einschlafen; kein gemeinsames Elternbett bei Rauchen (AAP: auch Rauchen in der Schwangerschaft), Alkohol, Drogen, müde machenden Medikamenten oder starker Übermüdung. Rollt ein Baby im Schlaf auf den Bauch, bevor es sich sicher in beide Richtungen dreht, sanft auf den Rücken zurückdrehen (BIÖG) — niemals mit Keilen fixieren. 2. Wenn nächtliches Schreien dich an deine Grenze bringt (NZFH): Baby sicher in Rückenlage ins Gitterbett oder auf den Boden legen, Raum kurz verlassen, tief durchatmen, alle paar Minuten nach dem Kind schauen, Hilfe holen (24/7 TelefonSeelsorge 0800 111 0 111 / 0800 111 0 222 anonym oder 116 117; tagsüber Elterntelefon 0800 111 0 550 & Schreiambulanzen unter elternsein.info). Bei jedem Verdacht auf Schütteln: sofort Kinderklinik oder Notruf 112!",
    },
    figureId: "safe-sleep-checklist",
    lab: "sleep-sids",
    quiz: {
      question:
        "Mika (8 Monate) dreht sich im wachen Spiel inzwischen sicher von Rücken auf Bauch und zurück. Wie legen Alex und Sam Mika abends zum Schlafen hin (AAP Moon et al. 2022)?",
      answer:
        "Weiterhin immer auf den Rücken im freien Babybett; dreht sich Mika im Schlaf selbst weiter, darf es ohne Fixierkeile so liegen bleiben.",
      wrong: [
        "Direkt auf den Bauch legen oder mit Kissenrollen in der Seitenlage abstützen, weil Mika sich ja schon drehen kann und so ruhiger schläft.",
        "Auf dem Wohnzimmer-Sofa neben einem Elternteil einschlafen lassen, weil man es dort besser beobachten kann als nebenan im Babybett.",
      ],
      explanation:
        "Die Einschlaf-Ablage bleibt im ganzen 1. Lebensjahr die Rückenlage. Dreht sich das Baby sicher in beide Richtungen, darf es seine Position halten; Kissen/Keile und Sofa-Schlaf sind strenge Gefahrenquellen.",
    },
    workshop: {
      kind: "classify",
      title: "Schlaf- & SIDS-Situationen sicher prüfen",
      instruction:
        "Prüfe jede Alltagssituation: Ist sie sicher nach BIÖG/AAP/AASM oder ein klares Risiko?",
      categories: [
        "Sicher & leitlinienkonform",
        "Kritisches SIDS- oder Erstickungsrisiko",
        "Schlafstörer (Abendroutine anpassen)",
      ],
      entries: [
        {
          text: "Mika (5 Monate) schläft im passenden Babyschlafsack in Rückenlage auf fester Matratze im eigenen Beistellbett im Elternzimmer bei 17 °C, ohne Mützchen und rauchfrei.",
          target: 0,
          feedback:
            "Alle zentralen BIÖG- und AAP-Schutzfaktoren sind erfüllt.",
        },
        {
          text: "Nach einem erschöpfenden Tag schläft ein stark übermüdeter Elternteil nach zwei Gläsern Wein mit Baby Mika auf dem Sofa ein.",
          target: 1,
          feedback:
            "Gleich mehrere harte Ausschlusskriterien verletzt: Sofa, Alkohol und starke Übermüdung erhöhen das Erstickungs- und SIDS-Risiko drastisch.",
        },
        {
          text: "Im Babybett von Mika (6 Monate) liegen ein flaches Babykissen, ein gestepptes Nestchen rund um die Gitterstäbe und eine lose Wolldecke.",
          target: 1,
          feedback:
            "Kissen, Nestchen und lose Decken bergen Erstickungs- und Überwärmungsrisiken — ins Babybett gehört nur der passende Schlafsack.",
        },
        {
          text: "Lina (8 Jahre) schaut abends bis 21:15 Uhr noch Videos auf dem Tablet im Bett und schläft regelmäßig nur 7,5 Stunden.",
          target: 2,
          feedback:
            "AASM empfiehlt für 6–12 Jahre 9–12 Stunden Schlaf; Bildschirme sollten mindestens 60 Minuten vor dem Schlafen enden.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Großeltern schenken Alex und Sam ein hübsches Bett-Nestchen, eine Daunendecke und ein dünnes Baumwollmützchen fürs Babybett von Mika (5 Monate). Erkläre freundlich und sachlich, wie Alex und Sam das Babybett stattdessen einrichten.",
        hints: [
          "Benenne die Gründe gegen Nestchen, lose Decke und Mützchen (Atemwege und Wärmeregulation über den Kopf).",
          "Nenne die sicheren Alternativen (Rückenlage, feste Matratze, Schlafsack, ~18 °C, eigenes Bett im Elternzimmer, rauchfrei).",
          "Bleibe wertschätzend, damit das Geschenk nicht zum Familienstreit wird.",
        ],
        model:
          "Danke fürs Mitdenken — heute empfehlen Kinderärztinnen und das BIÖG aus Sicherheitsgründen ein ganz freies Babybett. Lose Decken und Nestchen können vor das Gesicht rutschen oder die Luft stauen, und ein Mützchen im Bett begünstigt Überwärmung, weil Babys überschüssige Wärme über den Kopf abgeben. Deshalb schläft Mika im ersten Jahr immer in Rückenlage auf fester Matratze im passenden Schlafsack im eigenen Bett im Elternschlafzimmer bei etwa 18 °C und vollständig rauchfrei — die schöne Decke nutzen wir gern als Krabbeldecke tagsüber im Wohnzimmer.",
        criteria: [
          "Begründet das Weglassen von Nestchen, Decke und Mützchen sachlich (Erstickung & Überwärmung).",
          "Nennt mindestens vier zentrale SIDS-Schutzregeln korrekt (Rückenlage, Schlafsack, ~18 °C, eigenes Bett/rauchfrei).",
          "Formuliert respektvoll und lösungsorientiert.",
        ],
      },
      2: {
        prompt:
          "Kim ist alleinerziehend mit Noah (4 Jahre). Jeden Abend zieht sich das Zubettgehen über 90 Minuten mit Diskussionen hin, weil oft noch Serien laufen und die Zeiten stark schwanken. Entwirf eine alltagstaugliche 3-Schritte-Abendroutine mit realistischer AASM-Schlafspanne.",
        hints: [
          "Nenne die AASM-Schlafspanne für 3–5 Jahre (10–13 Stunden inkl. Tagschlaf).",
          "Plane einen bildschirmfreien Puffer (≥ 60 Min. vor dem Schlafen) und drei feste, kurze Schritte ein.",
          "Begründe anhand von Mindell et al. (2015), warum Gleichmäßigkeit wichtiger ist als Perfektion.",
        ],
        model:
          "Für einen 4-Jährigen empfiehlt die AASM 10–13 Stunden Schlaf in 24 Stunden. Kim kann den Abend entlasten, indem Bildschirme spätestens 60 Minuten vor dem Schlafen ausgeschaltet bleiben und eine feste 3-Schritte-Routine von etwa 20–30 Minuten entsteht: 1. ruhiges Umziehen und Zähneputzen, 2. ein gemeinsames Bilderbuch (dialogisches Vorlesen) im gedimmten Zimmer, 3. zwei Minuten Kuscheln und ein fester Gute-Nacht-Satz. Studien wie Mindell et al. (2015) zeigen, dass ein berechenbarer Ablauf Einschlafwiderstand senkt und die Schlafdauer verbessert — das schützt auch Kims eigene Abendenergie.",
        criteria: [
          "Nennt die korrekte AASM-Schlafspanne für 3–5 Jahre (10–13 Stunden).",
          "Schaltet Bildschirme rechtzeitig vor dem Schlafen ab und strukturiert drei klare Schritte.",
          "Begründet die Wirkung der Regelmäßigkeit für Kind und erschöpfte Eltern.",
        ],
      },
    },
    sourceIds: [
      "bioeg-schlafen",
      "bioeg-schlafumgebung",
      "bioeg-schlaf-infografik",
      "awmf-medien-ueberblick",
      "nzfh-schuetteln",
      "nzfh-schreiambulanzen",
      "telefonseelsorge",
      "kbv-116117",
      "ngk-eltern",
    ],
    studyCitations: [
      "Moon, R. Y., et al. (2022). Pediatrics, 150(1), e2022057990 (AAP Safe Sleep).",
      "Paruthi, S., et al. (2016). Journal of Clinical Sleep Medicine, 12(6), 785–786 (AASM).",
      "Mindell, J. A., et al. (2015). Sleep, 38(5), 717–722.",
    ],
  },
  {
    id: "selbstwirksamkeit-alltag",
    lb: 1,
    title: "Selbstwirksamkeit, Prozess-Lob & altersgerechte Alltagsbeteiligung",
    subtitle: "Wie Kinder Zutrauen entwickeln — realistisch statt Wundermittel",
    intro:
      "Kinder gewinnen Selbstvertrauen nicht durch leere Superlative, sondern indem sie im Alltag echte kleine Aufgaben meistern und ehrliche Rückmeldung zu ihrem Weg bekommen.",
    paragraphs: [
      "Die Selbstbestimmungstheorie (Ryan & Deci 2000) beschreibt drei psychologische Grundbedürfnisse, die intrinsische Motivation tragen: Kompetenz („Ich kann etwas bewirken“), Autonomie („Ich habe altersgerecht Mitsprache“) und soziale Verbundenheit („Ich gehöre dazu“). Im Familienalltag sind genau diese drei Bausteine kostenlos eingebaut — etwa wenn Noah (4 Jahre) selbst den Tisch mit Servietten deckt oder Lina (7 Jahre) die Einkaufsliste für drei Zutaten mit abhakt.",
      "Ein bekannter Forschungszweig unterscheidet zwischen Eigenschafts-Lob („Du bist so schlau!“) und Prozess-Lob („Du bist drangeblieben und hast eine zweite Lösung probiert“). In Experimenten von Mueller & Dweck (1998) und Alltagsbeobachtungen von Gunderson et al. (2013) hing konkretes Prozess-Lob mit höherer Bereitschaft zusammen, auch knifflige Aufgaben anzupacken. Zugleich lohnt ein nüchterner wissenschaftlicher Blick: Die großen Meta-Analysen von Sisk et al. (2018; k = 273 Studien, N = 365 915 sowie k = 43 Interventionsstudien) zeigen, dass isolierte „Growth-Mindset“-Interventionen im Durchschnitt nur kleine, stark kontextabhängige Effekte haben. Prozess-Lob ist also kein Zaubertrick, aber im Alltag klar nützlicher als starres Etikettieren oder dauerndes Abnehmen.",
      "Gerade erschöpfte Eltern tappen oft in die „Schneller-selbst-machen“-Falle: Schuhe anziehen, Rucksack packen oder verschüttetes Wasser aufwischen geht allein in 20 Sekunden, mit einem Kleinkind dauert es drei Minuten. Wer unter Zeitdruck abnimmt, entlastet sich kurzfristig — wenn aber im Wochenalltag gezielt ruhige Zeitfenster (z. B. nachmittags oder am Wochenende) für echte Mithilfe bleiben, erlebt das Kind echte Selbstwirksamkeit und entlastet die Familie über die Jahre spürbar.",
      "Wichtig ist die Balance: Aufgaben müssen schaffbar sein und dürfen scheitern, ohne dass Beschämung folgt. Ein 2-Jähriger kann schmutzige Wäsche in den Korb werfen, ein 5-Jähriger einfache Gemüse-Stücke mit kindgerechtem Messer teilen oder Blumen gießen, eine 8-Jährige ihren Schulranzen mit Checkliste vorpacken. Wenn etwas danebengeht, lautet die hilfreiche Reaktion nicht „Gib her, du kannst das noch nicht!“, sondern „Ups, ist übergelaufen — wir holen zusammen ein Tuch“.",
    ],
    takeaway:
      "Echte Selbstwirksamkeit wächst durch schaffbare Alltagsaufgaben (Kompetenz, Autonomie, Verbundenheit) und konkretes Prozess-Lob — realistisch als Alltagshaltung statt als Wundermittel verstanden.",
    figureId: "praise-and-agency",
    quiz: {
      question:
        "Welche Rückmeldung unterstützt Selbstwirksamkeit nach einem kniffligen Puzzle oder Bauprojekt am besten (und wie ordnet Sisk et al. 2018 die Forschung dazu ein)?",
      answer:
        "Konkretes Prozess-Lob („Du hast die Eckteile zuerst sortiert und bist drangeblieben“) — eine hilfreiche Alltagshaltung, kein Wundermittel.",
      wrong: [
        "Pauschales Eigenschafts-Lob („Du bist einfach ein Genie!“), weil es das Selbstbild festigt und zukünftige Lernprobleme garantiert verhindert.",
        "Gar kein Lob und sofortiges Abnehmen der schwierigen Schritte, damit niemals Frust entsteht und das Projekt ohne Tränen fertig wird.",
      ],
      explanation:
        "Konkretes Prozess-Lob lenkt den Blick auf beeinflussbare Strategien und Anstrengung (Mueller & Dweck 1998; Gunderson 2013), während Sisk et al. (2018) davor warnen, Mindset-Techniken als Allheilmittel zu überhöhen.",
    },
    workshop: {
      kind: "classify",
      title: "Rückmeldungen & Aufgaben im Alltag einordnen",
      instruction:
        "Ordne jede Eltern-Reaktion der passenden Kategorie zu: Prozess-Lob & Beteiligung, starres Eigenschafts-Lob oder übernehmende Entmutigung.",
      categories: [
        "Prozess-Lob & echte Beteiligung",
        "Starres Eigenschafts-Lob",
        "Übernehmend / entmutigend",
      ],
      entries: [
        {
          text: "„Du hast dreimal probiert, bis der Reißverschluss gegriffen hat — richtig geduldig gelöst!“",
          target: 0,
          feedback:
            "Konkret, ehrlich und auf die eigene Anstrengung und Strategie bezogen.",
        },
        {
          text: "„Du bist eben unser Naturtalent, dir fällt einfach alles ohne Üben zu!“",
          target: 1,
          feedback:
            "Eigenschafts-Lob bindet den Selbstwert an vermeintliche Begabung und macht Fehler später bedrohlicher.",
        },
        {
          text: "„Lass mich das schnell machen, bei dir dauert es zu lange und nachher kleckerst du wieder.“",
          target: 2,
          feedback:
            "Nimmt Kompetenzerfahrung weg; wenn morgens wirklich Eile herrscht, besser neutral ankündigen und nachmittags Zeit zum Selbermachen lassen.",
        },
        {
          text: "„Das Wasser ist übergelaufen — holst du den kleinen Lappen, dann wischen wir es gemeinsam weg?“",
          target: 0,
          feedback:
            "Vermittelt Fehlerfreundlichkeit, Problemlösung und echte Zugehörigkeit im Haushalt.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Lina (7 Jahre) hat nach mehreren Fehlversuchen endlich eine knifflige Konstruktion aus Karton und Klebeband fertiggebaut. Formuliere eine passende Rückmeldung im Stil des Prozess-Lobs und begründe kurz, warum du pauschale Etiketten vermeidest.",
        hints: [
          "Benenne konkret, was Lina ausprobiert oder durchgehalten hat.",
          "Erkläre den Unterschied zum starren Eigenschafts-Lob.",
          "Ordne den Nutzen realistisch ein (ohne übertriebene Wunderwirkung).",
        ],
        model:
          "„Man sieht, wie du die Stütze unten noch einmal verstärkt hast, als die Brücke zuerst gekippt ist — du hast eine eigene Lösung gefunden!“ Diese Rückmeldung würdigt Anstrengung und Strategie statt eines starren Etiketts wie „Du bist hochbegabt“. So erlebt Lina Kompetenz und bleibt eher neugierig auf neue Herausforderungen, ohne Angst, ein Etikett zu verlieren — als bodenständige Alltagshaltung neben liebevoller Verbundenheit.",
        criteria: [
          "Formuliert ein konkretes, strategie- oder anstrengungsbezogenes Lob.",
          "Erklärt nachvollziehbar den Nachteil pauschalen Eigenschafts-Lobs.",
          "Bleibt realistisch und frei von überzogenen Wundermittel-Behauptungen.",
        ],
      },
      2: {
        prompt:
          "Morgens vor der Arbeit und Kita ist Kim (alleinerziehend mit Noah, 4 Jahre) zeitlich knapp; jedes Mal endet das Schuheanziehen im Stress. Entwickle einen realistischen Plan, wie Kim morgens Zeit schützt und Noah trotzdem verlässlich Alltagsbeteiligung erlebt.",
        hints: [
          "Trenne den eng getakteten Morgen ehrlich von entspannteren Nachmittags- oder Wochenendfenstern.",
          "Nutze ein kleines Wahlangebot (Autonomie) statt offenem Machtkampf.",
          "Nenne zwei konkrete altersgerechte Aufgaben für einen 4-Jährigen im Alltag.",
        ],
        model:
          "Unter morgendlichem Zeitdruck muss Selbstständigkeit nicht erzwungen werden: Kim kann schon abends gemeinsam mit Noah Schuhe und Jacke griffbereit hinstellen und morgens ein klares Mikro-Angebot machen („Ziehst du zuerst den linken Schuh an, oder soll ich starten und du machst den Klettverschluss?“). Die eigentliche Übungszeit ohne Zeitdruck verlagert Kim bewusst auf den Nachmittag und das Wochenende — etwa wenn Noah beim Tischdecken hilft, beim Einkaufen zwei Äpfel aussucht oder nach dem Spielplatz allein die Schuhe auszieht. So bleiben Kims Nerven morgens geschont und Noah erlebt verlässlich Kompetenz und Zugehörigkeit.",
        criteria: [
          "Schützt den knappen Morgen pragmatisch, ohne Kim zusätzlichen Druck zu machen.",
          "Integriert Autonomie und Kompetenz (z. B. kleines Wahlangebot oder Teil-Schritt).",
          "Nennt mindestens zwei altersgerechte Alltagsaufgaben für ein 4-jähriges Kind.",
        ],
      },
    },
    sourceIds: ["bioeg-entwicklung", "bioeg-spielen-3-6", "nzfh-spiele"],
    studyCitations: [
      "Ryan, R. M., & Deci, E. L. (2000). American Psychologist, 55(1), 68–78.",
      "Mueller, C. M., & Dweck, C. S. (1998). J. Pers. Soc. Psychol., 75(1), 33–52.",
      "Gunderson, E. A., et al. (2013). Child Development, 84(5), 1526–1541.",
      "Sisk, V. F., et al. (2018). Psychological Science, 29(4), 549–571.",
    ],
  },
];
