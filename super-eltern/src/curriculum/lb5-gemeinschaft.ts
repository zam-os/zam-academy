import type { Lesson } from "../model/types";

export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "elternnetzwerk-modernes-dorf",
    lb: 5,
    title: "Raus aus der Isolation: Eltern-Kontakte & das moderne Dorf",
    subtitle: "Offene Treffs, feste Gruppen und kleine Einladungen, die auch mit wenig Kraft gelingen",
    intro:
      "Den ganzen Tag allein mit Baby oder Kleinkind, abends zu müde für Verabredungen: So rutschen viele Familien in die Isolation, ohne es zu wollen. Ein tragendes Umfeld entsteht selten auf einen Schlag. Es wächst aus kleinen, wiederholten Kontakten, und dafür gibt es in Deutschland viele kostenfreie Orte.",
    paragraphs: [
      "Für den ersten Schritt eignen sich zwei Formen von Angeboten, die das Nationale Zentrum Frühe Hilfen (NZFH) klar unterscheidet. Offene Treffs (etwa Mütter-Café, Spieletreff oder Eltern-Treff) sind kostenfrei und in der Regel ohne Anmeldung; dort kommen immer wieder andere Menschen vorbei. Eltern-Kind-Gruppen sind dagegen feste Gruppen mit denselben Personen über mehrere Wochen, für Eltern mit Kindern unter 3 Jahren, meistens kostenfrei und mit einer Gruppenleitung. Kurz gesagt: Der offene Treff senkt die Hürde, die feste Gruppe schafft Vertrautheit.",
      "Auch wenn deine Kinder älter sind, findest du Orte ohne Konsumzwang. In den über 520 Mehrgenerationenhäusern des Bundesprogramms treffen sich alle Generationen. Familienzentren, Bibliotheken, Spielplätze und Vereine kommen je nach Ort dazu. Dass es solche Angebote gibt, ist kein Zufall: § 16 SGB VIII sieht vor, dass Müttern, Vätern und anderen Erziehungsberechtigten Leistungen der Familienförderung angeboten werden sollen; dazu zählt auch, Familien zur Selbst- und Nachbarschaftshilfe zu befähigen.",
      "Aus einer Begegnung wird ein Kontakt, wenn drei Dinge zusammenkommen: derselbe Ort, ein Wiedersehen und eine kleine, konkrete Einladung. „Wir sind mittwochs ab drei wieder hier“ ist leichter anzunehmen als „Wir müssen uns unbedingt mal treffen“. Diese Kontaktbrücke ist eine pädagogische Praxisempfehlung, kein Studienergebnis. Dasselbe gilt für den wichtigsten Hürden-Senker zu Hause: Lade ein, obwohl die Wohnung nicht aufgeräumt ist, und begrenze den Besuch auf eine Stunde.",
      "Was sagt die Forschung? Eine Meta-Analyse über 148 Studien mit rund 309 000 Teilnehmenden fand: Menschen mit stärkeren sozialen Beziehungen hatten im Beobachtungszeitraum eine höhere Überlebenswahrscheinlichkeit (Odds Ratio 1,50; Holt-Lunstad et al. 2010). Das ist ein Zusammenhang aus der Allgemeinbevölkerung, keine Studie über Eltern und kein Beweis, dass ein einzelnes Eltern-Café dein Leben verlängert. Für Eltern konkreter ist das BR²-Modell: Es führt fehlende Unterstützung von außen als Belastungsfaktor und vorhandene Unterstützung als Ressource (Mikolajczak & Roskam 2018).",
      "Ein modernes Dorf muss nicht groß sein. Eine Person, die du im Notfall anrufen kannst, und eine Familie, mit der du dich regelmäßig triffst, können im Alltag mehr tragen als eine Chatgruppe mit 40 Namen. Wer lieber wenige Menschen um sich hat, macht nichts falsch. Und wenn sich ein Kontakt nicht gut anfühlt, darfst du ihn freundlich auslaufen lassen.",
    ],
    takeaway:
      "Gleicher Ort, Wiedersehen, kleine konkrete Einladung: So wächst ein Netz Schritt für Schritt. Offene Treffs sind kostenfrei und meist ohne Anmeldung, Eltern-Kind-Gruppen geben feste Gesichter. Oft tragen zwei verlässliche Kontakte im Alltag mehr als viele lose.",
    safetyNote: {
      title: "Wenn Einsamkeit oder Erschöpfung zu schwer werden",
      body: "Denkst du daran, nicht mehr leben zu wollen, oder könntest du dir oder deinem Kind etwas antun? Dann ruf sofort 112. In allen anderen Fällen gilt: Du musst nicht warten, bis ein Netzwerk steht. Die TelefonSeelsorge ist rund um die Uhr kostenfrei erreichbar (0800 111 0 111 oder 0800 111 0 222). Das Elterntelefon (0800 111 0 550) berät montags, mittwochs und freitags von 9 bis 17 Uhr sowie dienstags und donnerstags von 9 bis 19 Uhr. Eltern mit Kindern von 0 bis 3 Jahren finden über die Suche der Frühen Hilfen eine Anlaufstelle in ihrer Nähe.",
    },
    figureId: "contact-bridges",
    quiz: {
      question:
        "Kim ist mit Noah (4 Jahre) neu im Viertel und hat abends kaum noch Kraft. Welcher erste Schritt passt am besten?",
      answer:
        "Einen festen Nachmittag am selben Spielplatz oder in einem offenen Treff einplanen und beim Wiedersehen klein einladen.",
      wrong: [
        "Warten, bis die Wohnung fertig eingerichtet ist, und dann alle Familien aus Noahs Kita-Gruppe auf einmal zu einem großen Fest einladen.",
        "In möglichst viele Eltern-Chatgruppen eintreten und hoffen, dass sich daraus von allein Treffen ergeben.",
      ],
      explanation:
        "Wiederholung an einem festen Ort kostet wenig Kraft und macht aus fremden vertraute Gesichter. Ein großes Fest erhöht die Hürde, und reine Chatgruppen ersetzen noch keine Begegnung.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Welcher Ort passt zu welchem Bedarf?",
      instruction:
        "Ordne fünf Situationen der Anlaufstelle zu, die am besten zum beschriebenen Bedarf passt.",
      categories: [
        "Offener Treff (spontan)",
        "Feste Eltern-Kind-Gruppe",
        "Mehrgenerationenhaus / Familienzentrum",
        "Beratung oder Seelsorge",
      ],
      entries: [
        {
          text: "Sam möchte mit Mika (8 Monate) heute einfach unter Leute, weiß aber nicht, ob es nächste Woche wieder klappt.",
          target: 0,
          feedback:
            "Offene Treffs sind kostenfrei und in der Regel ohne Anmeldung. Du gehst hin, wenn es passt, und bleibst, solange es guttut.",
        },
        {
          text: "Alex wünscht sich für Mika (1 Jahr) über mehrere Wochen dieselben Familien, um sich in Ruhe kennenzulernen.",
          target: 1,
          feedback:
            "Eltern-Kind-Gruppen treffen sich als feste Gruppe über mehrere Wochen. Die Kinder sind oft ähnlich alt, und eine Gruppenleitung organisiert die Treffen.",
        },
        {
          text: "Kim sucht mit Noah (5 Jahre) einen Ort, an dem auch ältere Menschen aus der Nachbarschaft zusammenkommen.",
          target: 2,
          feedback:
            "Die über 520 Mehrgenerationenhäuser sind ausdrücklich Treffpunkte für alle Generationen und nicht auf Kinder unter 3 Jahren begrenzt.",
        },
        {
          text: "Seit Wochen weint eine Mutter fast täglich und sagt: „Ich will niemanden sehen, ich schaffe nichts mehr.“",
          target: 3,
          feedback:
            "Hier geht es um mehr als fehlende Kontakte. Anhaltende Niedergeschlagenheit gehört zu Hebamme, Praxis oder Beratungsstelle; die TelefonSeelsorge ist rund um die Uhr erreichbar. Bei Gedanken, nicht mehr leben zu wollen, gilt sofort 112.",
        },
        {
          text: "Ein Vater mit Zwillingen (6 Monate) hat am Vormittag ein freies Zeitfenster und will sich nicht vorher anmelden.",
          target: 0,
          feedback:
            "Ohne Anmeldung kommen und gehen zu können ist der große Vorteil offener Treffs. Manche richten sich sogar eigens an Familien mit Mehrlingen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Formuliere für Alex eine kleine, konkrete Einladung an einen Vater, den Alex dreimal am selben Spielplatz gesehen hat. Erkläre danach in zwei Sätzen, warum sie leichter anzunehmen ist als „Wir sollten uns mal treffen“.",
        hints: [
          "Nenne einen festen Ort und eine feste Zeit, die ohnehin zu deinem Alltag passen.",
          "Halte den Rahmen klein: etwa eine Stunde, nichts vorbereiten, jederzeit absagbar.",
          "Begründe mit der Hürde: Je weniger die andere Person entscheiden oder leisten muss, desto leichter fällt ein Ja.",
        ],
        model:
          "„Hallo, wir sehen uns hier ja öfter. Mika und ich sind am Mittwoch ab halb vier wieder da, kommt gern dazu. Und wenn es nicht passt, ist das auch völlig in Ordnung.“ Die Einladung nennt Ort und Zeit, kostet nichts und verlangt keine Vorbereitung, deshalb ist ein Ja einfach. „Wir sollten uns mal treffen“ überlässt dagegen alles Weitere der anderen Person und verläuft oft im Sande.",
        criteria: [
          "Meine Einladung nennt einen konkreten Ort und eine konkrete Zeit.",
          "Sie ist klein, kostenlos und ohne schlechtes Gewissen absagbar.",
          "Ich begründe, warum eine niedrige Hürde den ersten Schritt erleichtert.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Eine Freundin sagt: „Studien beweisen, dass Eltern ohne Freundeskreis früher sterben. Ich muss sofort zehn neue Leute kennenlernen!“ Ordne die Studienlage sachlich ein und schlage ihr einen realistischen Plan für die nächsten vier Wochen vor.",
        hints: [
          "Prüfe, wen die Meta-Analyse von Holt-Lunstad et al. (2010) untersucht hat und ob sie Ursache und Wirkung beweisen kann.",
          "Trenne zwischen einem statistischen Zusammenhang und einer Vorhersage für eine einzelne Person.",
          "Plane klein: ein fester Ort pro Woche, ein Wiedersehen, eine Einladung.",
        ],
        model:
          "Die Meta-Analyse von Holt-Lunstad et al. (2010) fasst 148 Studien mit rund 309 000 Teilnehmenden zusammen und findet einen Zusammenhang: Wer stärkere soziale Beziehungen hatte, hatte im Beobachtungszeitraum eine höhere Überlebenswahrscheinlichkeit (Odds Ratio 1,50). Untersucht wurde aber nicht speziell die Lage von Eltern, und ein Zusammenhang aus Beobachtungsstudien beweist keine Ursache und sagt nichts Sicheres über eine einzelne Person. Druck hilft hier nicht. Mein Vorschlag: In Woche 1 und 2 gehst du am selben Tag in denselben offenen Treff. In Woche 3 schlägst du einer sympathischen Person ein kurzes Treffen auf dem Spielplatz vor. In Woche 4 schaust du, was dir gutgetan hat, und behältst nur das bei. Ein oder zwei verlässliche Kontakte sind ein guter Anfang.",
        criteria: [
          "Ich ordne die Meta-Analyse als Zusammenhang ein und nicht als Beweis für Eltern.",
          "Ich nehme den Druck heraus, statt neue Angst zu erzeugen.",
          "Mein Plan besteht aus kleinen, wiederholbaren und kostenlosen Schritten.",
        ],
      },
    },
    sourceIds: [
      "nzfh-offene-treffs",
      "nzfh-eltern-kind-gruppen",
      "mehrgenerationenhaeuser",
      "sgb8-16",
      "plos-holt-lunstad",
      "frontiers-br2",
      "telefonseelsorge",
      "ngk-eltern",
      "nzfh-fruehe-hilfen",
    ],
    studyCitations: [
      "Holt-Lunstad, Smith & Layton (2010), PLOS Medicine 7(7): e1000316 (Meta-Analyse, 148 Studien, Allgemeinbevölkerung)",
      "Mikolajczak & Roskam (2018), Frontiers in Psychology 9: 886 (BR²-Modell)",
    ],
  },

  {
    id: "kinderfreundschaften-ausserhalb-kita",
    lb: 5,
    title: "Kinderfreundschaften & Sozialkompetenz außerhalb von Kita und Schule",
    subtitle: "Erste Verabredungen, Streit unter Kindern und Raum für eigenes Spiel ohne Dauer-Regie",
    intro:
      "Ob auf dem Spielplatz, im Hof oder zu Hause: Im freien Spiel mit anderen Kindern üben Kinder, Kontakt aufzunehmen, zu verhandeln und sich wieder zu vertragen. Du musst dabei weder das Programm gestalten noch jeden Streit entscheiden. Hilfreich ist, wenn du weißt, was in welchem Alter schon geht und wann du wirklich gebraucht wirst.",
    paragraphs: [
      "Freundschaft entwickelt sich in Schritten (BIÖG): Mit einem oder zwei Jahren spielen Kinder meist noch nebeneinander und behalten sich dabei aufmerksam im Auge. Mit etwa drei Jahren können sie in der Regel selbst Kontakt knüpfen und erste, oft noch kurzlebige Freundschaften schließen. Gegen Ende des vierten Lebensjahres können sie sich erstmals vorstellen, dass andere etwas anders fühlen und denken als sie selbst; Freundschaften können nun Monate oder sogar Jahre halten. Das sind Orientierungswerte, keine Prüfungstermine.",
      "Streit gehört dazu. Das BIÖG empfiehlt, Kinder ihren Streit möglichst selbst austragen zu lassen und nur einzugreifen, wenn es wirklich nötig ist. Einige Regeln setzt du trotzdem durch: nicht mehrere gegen einen, nicht gegen Schwächere, keine harten oder spitzen Gegenstände, nicht an den Kopf treten und sofort aufhören, wenn jemand weint oder nicht mehr will. Wenn du eingreifst, dann ohne Vorwürfe: beide trösten, klären, was erlaubt ist, und eine möglichst einfache Lösung vorschlagen.",
      "Kinder brauchen auch Zeit, in der nicht ständig ein Erwachsener zuschaut. Das BIÖG rät Eltern, nach gefahrlosen Spielräumen zu suchen, in denen Kinder unter sich sein können, während du sicherheitshalber in Rufnähe bleibst. Dahinter steht auch eine rechtliche Leitidee: Nach § 1626 Abs. 2 BGB berücksichtigen Eltern das wachsende Bedürfnis des Kindes nach selbständigem Handeln. Rufnähe reicht aber nicht überall. An Wasser gilt für kleine Kinder weiter Griffnähe, das kennst du aus Lernbereich 4.",
      "Eine erste Verabredung darf klein sein: ein Kind, ein vertrauter Ort, ein bis zwei Stunden, ein klares Ende. Lass die Kinder selbst entscheiden, was sie spielen, und stelle nur Raum, Wasser und einen Snack bereit. Ein schüchternes Kind entscheidet mit, wen es einlädt und wo ihr euch trefft; Sätze wie „Stell dich nicht so an“ helfen ihm nicht. Dieser Ablauf ist eine pädagogische Praxisempfehlung und kein geprüftes Programm.",
      "Was Freundschaften bewirken, lässt sich nur vorsichtig sagen. Freunde zu haben hängt über die Lebensspanne mit Wohlbefinden zusammen, doch es kommt auch darauf an, wer die Freunde sind und wie gut die Beziehung ist (Hartup & Stevens 1997). In einer Studie mit 125 Kindern im US-Vorschuljahr („kindergarten“) entwickelten Kinder, die zum Start mehr Freunde in der Klasse hatten, bis zum zweiten Monat eine positivere Sicht auf die Schule (Ladd 1990). Beides sind Zusammenhänge. Eine beste Freundin auf Bestellung oder eine bestimmte Anzahl an Kontakten lässt sich daraus nicht ableiten.",
    ],
    takeaway:
      "Kleine Verabredungen, wenig Regie, klare Schutzregeln: Lass Kinder Spiel und Streit möglichst selbst gestalten, bleib erreichbar und greife ein, wenn jemand verletzt, bedrängt oder überfordert ist. Ab etwa drei Jahren entstehen erste Freundschaften, im eigenen Tempo.",
    safetyNote: {
      title: "Zu Besuch bei anderen: kurz klären, dann loslassen",
      body: "Sprich vor dem ersten Besuch über Abholzeit, Telefonnummern, Allergien, Tiere und Wasser am Haus. Vereinbare mit deinem Kind, dass es jederzeit anrufen oder abgeholt werden darf und dass es dir alles erzählen kann, auch wenn jemand sagt, es sei ein Geheimnis. Wasser: bei kleinen Kindern immer Griffnähe. Bei Lebensgefahr sofort 112.",
    },
    figureId: "friendship-steps",
    lab: "community-playdate",
    quiz: {
      question:
        "Noah und Mila (beide 4 Jahre) streiten laut um eine Schaufel. Niemand schlägt, niemand weint. Was passt am besten zur Empfehlung des BIÖG?",
      answer:
        "In der Nähe bleiben, Zeit für eine eigene Lösung geben und bei Schlägen, Tränen oder Überforderung eingreifen.",
      wrong: [
        "Sofort dazwischengehen, genau herausfinden, wer angefangen hat, und dieses Kind zur Strafe für zehn Minuten auf die Bank setzen.",
        "Die Verabredung sofort beenden, weil Streit in diesem Alter zeigt, dass die beiden Kinder nicht zusammenpassen.",
      ],
      explanation:
        "Beim Streiten üben Kinder Kompromisse und lernen, mit Wut und Enttäuschung umzugehen. Erwachsene greifen ein, wenn es nötig ist, und dann ohne Schuldspruch: beide trösten, Regel klären, einfache Lösung anbieten.",
    },
    workshop: {
      kind: "classify",
      title: "Werkstatt: Lassen, begleiten oder stoppen?",
      instruction:
        "Entscheide für fünf Spielsituationen, wie viel Erwachsenen-Hilfe gerade sinnvoll ist.",
      categories: [
        "Kinder machen lassen (Rufnähe)",
        "Kurz begleiten, dann zurückziehen",
        "Sofort stoppen und schützen",
      ],
      entries: [
        {
          text: "Lina (7 Jahre) und eine Freundin verhandeln laut, wer im Rollenspiel die Tierärztin sein darf.",
          target: 0,
          feedback:
            "Verhandeln ist Teil des Spiels. Solange beide mitmachen, brauchen sie keine Schiedsrichterin.",
        },
        {
          text: "Zwei Vierjährige zerren an derselben Schaufel, beide wirken ratlos, einer beginnt zu weinen.",
          target: 1,
          feedback:
            "Weinen ist ein Signal für kurze Hilfe: beide trösten, sagen, was gilt, und eine einfache Lösung wie Abwechseln anbieten. Danach spielen sie wieder allein.",
        },
        {
          text: "Drei Kinder halten ein jüngeres Kind fest und lachen, obwohl es „Aufhören!“ ruft.",
          target: 2,
          feedback:
            "Mehrere gegen einen und gegen Schwächere: Hier gilt sofort Stopp. Zuerst das jüngere Kind schützen, danach in Ruhe klären.",
        },
        {
          text: "Noah (4 Jahre) steht am Rand der Sandkiste, schaut zu und möchte offenbar mitspielen, traut sich aber nicht.",
          target: 1,
          feedback:
            "Eine kleine Brücke genügt: „Sollen wir fragen, ob ihr noch einen Bagger braucht?“ Sobald er mitspielt, ziehst du dich zurück.",
        },
        {
          text: "Zwei Zweijährige sitzen nebeneinander im Sand, jedes baut für sich, und beide schauen immer wieder zum anderen.",
          target: 0,
          feedback:
            "Nebeneinander spielen ist in diesem Alter typisch. Aufforderungen wie „Jetzt spielt doch mal zusammen“ sind nicht nötig.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Lina (8 Jahre) möchte sich mit Samira aus der Parallelklasse verabreden, hat aber Angst, dass es peinlich wird. Beschreibe, wie Sam die erste Verabredung mit ihr zusammen plant, ohne sie zu drängen oder das Spiel zu übernehmen.",
        hints: [
          "Lass Lina mitentscheiden: Wer kommt, wo trefft ihr euch, wie lange dauert es?",
          "Halte den Rahmen klein und benenne ein klares Ende.",
          "Überlege, was Sam während der Verabredung tut und was Sam ausdrücklich lässt.",
        ],
        model:
          "Sam sagt: „Du würdest gern etwas mit Samira machen und bist aufgeregt. Das geht vielen so.“ Danach überlegen sie gemeinsam: nur Samira, am Samstag von zwei bis halb vier, bei Lina zu Hause, weil sie sich dort sicher fühlt. Lina sucht zwei Spiele aus, die ihr leichtfallen. Sam fragt Samiras Eltern nach Allergien und tauscht Telefonnummern aus, bleibt während der Verabredung in der Küche erreichbar, erklärt keine Spielregeln und füllt keine Pausen. Hinterher fragt Sam: „Wie war es für dich?“, und nur wenn Lina mag, vereinbaren sie ein zweites Treffen.",
        criteria: [
          "Lina entscheidet bei Person, Ort oder Spiel erkennbar mit.",
          "Der Rahmen ist klein, zeitlich begrenzt und kommt ohne Animation aus.",
          "Sam bleibt erreichbar, beschämt nicht und überlässt den Kindern das Spiel.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Auf einem Elternabend sagt jemand: „Wer bis zur Einschulung keine drei festen Freunde hat, bleibt später allein. Das ist wissenschaftlich erwiesen.“ Antworte ruhig und fachlich mit den Entwicklungsschritten des BIÖG sowie Hartup & Stevens (1997) und Ladd (1990).",
        hints: [
          "Was können Kinder mit etwa drei und mit etwa vier Jahren laut BIÖG in der Regel?",
          "Prüfe, ob die beiden Studien Zusammenhänge zeigen oder Ursache und Wirkung beweisen.",
          "Nenne, worauf es neben der bloßen Anzahl an Freunden ankommt.",
        ],
        model:
          "Eine feste Zahl gibt es nicht. Laut BIÖG schließen Kinder mit etwa drei Jahren erste, oft kurzlebige Freundschaften; gegen Ende des vierten Lebensjahres können Freundschaften Monate oder Jahre halten, und jedes Kind hat sein eigenes Tempo. Hartup und Stevens (1997) beschreiben in ihrer Übersicht, dass Freundschaften mit Wohlbefinden zusammenhängen, betonen aber, dass es auch auf die Personen und die Qualität der Beziehung ankommt. Ladd (1990) beobachtete 125 Kinder in den USA: Mehr befreundete Kinder in der Klasse gingen mit einer positiveren Sicht auf die Schule einher. Beide Arbeiten zeigen Zusammenhänge und keine Vorhersage für ein einzelnes Kind. Hilfreicher als Zählen ist, regelmäßig Gelegenheiten zum Spielen zu schaffen und genau hinzuschauen, wie es dem Kind geht.",
        criteria: [
          "Ich gebe die Entwicklungsschritte als Orientierung und nicht als Frist wieder.",
          "Ich ordne beide Studien als Zusammenhänge ein und nenne ihre Grenzen.",
          "Ich nenne Qualität und eigenes Tempo statt einer festen Zahl an Freunden.",
        ],
      },
    },
    sourceIds: [
      "bioeg-soziale-entwicklung",
      "bioeg-spielgefaehrten",
      "bioeg-fairness",
      "bgb-1626",
      "bag-ertrinken",
      "hpm-fragen",
    ],
    studyCitations: [
      "Hartup & Stevens (1997), Psychological Bulletin 121(3): 355–370, doi:10.1037/0033-2909.121.3.355 (Übersicht zu Freundschaften über die Lebensspanne)",
      "Ladd (1990), Child Development 61(4): 1081–1100 (Beobachtungsstudie, 125 Kinder, USA)",
    ],
  },

  {
    id: "mehrfamilien-rituale-entlastung",
    lb: 5,
    title: "Mehr-Familien-Rituale, offene Treffs & wechselseitige Entlastung",
    subtitle: "Wiederkehrende 0-€-Treffen, faire Abhol-Tausche und eine klare Übergabe",
    intro:
      "Einmal gemeinsam in den Wald gehen ist schön. Entlastend wird Gemeinschaft, wenn sie wiederkommt, ohne dass jemand jedes Mal alles neu organisiert. In dieser Lektion planst du ein kostenloses Ritual für mehrere Familien und einen Abhol-Tausch, der fair, sicher und rechtlich sauber gedacht ist.",
    paragraphs: [
      "Ein gutes Ritual spart Entscheidungen: gleicher Tag, gleicher Treffpunkt, gleiche einfache Regel fürs Essen. Zum Beispiel am zweiten Samstag im Monat, zehn Uhr, Waldparkplatz, alle bringen ihr eigenes Vesper mit. Wer nicht kann, kommt beim nächsten Mal. Das kostet 0 € und niemand muss Gastgeber sein. Diese Bausteine sind eine pädagogische Praxisempfehlung aus dem Alltag; eine Studie, die genau dieses Format geprüft hat, führen wir hier nicht an.",
      "Aus dem Treffen wird Entlastung, wenn Aufgaben wandern. Bewährt sich eine klare Absprache wie „Von zehn bis halb elf schaue ich, danach du“, haben die anderen in dieser Zeit wirklich Pause. „Wir passen alle ein bisschen auf“ klingt nett, lässt aber offen, wer gerade hinschaut. An Wasser, an Straßen und bei sehr kleinen Kindern bleibt jede Familie zusätzlich bei ihrem Kind.",
      "Der Abhol-Tausch ist für viele Familien die größte Hilfe im Alltag, gerade für Alleinerziehende wie Kim. Vorher klärt ihr vier Dinge: Welche Einrichtung verlangt eine schriftliche Abholberechtigung? Wer ist wann erreichbar? Welche Allergien und Medikamente gibt es? Und gibt es für jedes Kind den passenden Kindersitz? Im normalen Pkw brauchen Kinder bis zum vollendeten 12. Lebensjahr, die kleiner als 150 cm sind, einen geeigneten Sitz, auch auf kurzen Wegen (§ 21 Abs. 1a StVO).",
      "Fair heißt nicht, Stunden aufzurechnen. Kim holt vielleicht seltener ab, bringt dafür einmal im Monat Suppe mit oder hört zu. Sprecht nach vier Wochen kurz darüber, ob es für alle noch passt. Ein Nein muss erlaubt sein. Reicht das private Netz nicht, gibt es Unterstützung: Familienpatinnen und Familienpaten kommen meist zwei bis vier Stunden pro Woche zu Familien mit Kindern bis 3 Jahren, in der Regel kostenfrei (NZFH). Fällt der Elternteil aus, der die Kinder überwiegend betreut, kann unter bestimmten Voraussetzungen ein Anspruch auf Hilfe nach § 20 SGB VIII bestehen.",
      "Zwei Rechtsfragen tauchen häufig auf. Erstens die Haftung: Nach § 832 BGB haftet, wer kraft Gesetzes oder durch Vertrag aufsichtspflichtig ist, für Schäden, die das Kind anderen widerrechtlich zufügt; die Haftung entfällt, wenn die Aufsichtspflicht erfüllt wurde oder der Schaden auch sonst entstanden wäre. Ob eine Gefälligkeit unter Freunden schon ein Vertrag ist, hängt vom Einzelfall ab. Schau deshalb in deine Privathaftpflichtversicherung. Zweitens die Erlaubnis: Eine Pflegeerlaubnis nach § 43 SGB VIII ist für Betreuung außerhalb des Elternhaushalts nötig, wenn sie mehr als 15 Stunden pro Woche, gegen Entgelt und länger als drei Monate laufen soll. Ein unbezahlter Abhol-Tausch erfüllt das nicht. Das ist eine Orientierung und keine Rechtsberatung.",
    ],
    takeaway:
      "Fester Tag, fester Ort, einfache Regel: So trägt ein Ritual sich selbst. Aufsicht wird klar übergeben, der Abhol-Tausch bekommt Notfallkarte und passende Kindersitze, und fair ist, was zu den Kräften aller passt.",
    safetyNote: {
      title: "Notfallkarte für jede Übergabe",
      body: "Auf die Karte gehören: Name und Geburtsdatum des Kindes, Telefonnummern von zwei Erwachsenen, Allergien und Medikamente, Kinderarztpraxis, Abholzeit sowie die Nummern 112 (Lebensgefahr) und 116 117 (ärztlicher Bereitschaftsdienst). Nimm Kinder im Pkw nur mit passendem Kindersitz mit. Wer aufpasst, sagt es laut: „Ich übernehme jetzt.“",
    },
    figureId: "family-ritual-planner",
    quiz: {
      question:
        "Alex und Kim möchten sich dienstags und donnerstags beim Abholen ihrer Kinder abwechseln. Was macht den Tausch sicher und tragfähig?",
      answer:
        "Abholberechtigung, Erreichbarkeit, Allergien und Kindersitze klären, feste Tage vereinbaren und später kurz nachfragen.",
      wrong: [
        "Auf Kindersitze verzichten, weil der Weg nur drei Minuten dauert, und dafür jeden Morgen neu per Nachricht ausmachen, wer fährt.",
        "Jede Stunde genau aufschreiben und am Monatsende einen Ausgleich verlangen, damit niemand weniger leistet als der andere.",
      ],
      explanation:
        "Feste Tage und eine Notfallkarte nehmen Druck aus dem Alltag. § 21 Abs. 1a StVO kennt für den normalen Pkw keine Ausnahme für kurze Strecken, und eine strenge Stundenrechnung belastet gerade Alleinerziehende.",
    },
    workshop: {
      kind: "timeline",
      title: "Werkstatt: Vom ersten Treffen zum verlässlichen Abhol-Tausch",
      instruction:
        "Bringe die Schritte in eine sinnvolle Reihenfolge, vom ersten Kennenlernen bis zur gemeinsamen Auswertung.",
      entries: [
        {
          text: "Zwei Familien lernen sich bei wiederholten Treffen auf dem Spielplatz kennen, die Kinder spielen gern zusammen.",
          target: 0,
          feedback:
            "Vertrauen kommt zuerst. Kinder und Erwachsene sollten sich kennen, bevor jemand allein aufpasst.",
        },
        {
          text: "Eine kurze Spielverabredung bei einer der Familien zeigt, wie es den Kindern ohne die eigenen Eltern geht.",
          target: 1,
          feedback:
            "Ein kleiner Probelauf mit klarem Ende ist leichter abzubrechen als ein fester Abholplan.",
        },
        {
          text: "Die Eltern tauschen Notfallkarte, Allergien, Telefonnummern und Kindersitze aus und klären die Abholberechtigung.",
          target: 2,
          feedback:
            "Diese Klärung gehört vor den ersten Abholtag, nicht in den Moment, in dem etwas schiefgeht.",
        },
        {
          text: "Der Tausch startet mit einem festen Tag pro Woche, und die Übergabe wird jedes Mal klar ausgesprochen.",
          target: 3,
          feedback:
            "Ein Tag reicht für den Anfang. Ein fester Termin erspart das tägliche Absprechen.",
        },
        {
          text: "Nach vier Wochen fragen sich beide Familien, ob Aufwand und Entlastung noch passen, und ändern bei Bedarf den Plan.",
          target: 4,
          feedback:
            "Wer früh nachfragt, muss Ärger nicht sammeln. Fair ist, was beide tragen können.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Plane für Alex und Sam, Kim und eine dritte Familie ein monatliches 0-€-Treffen im Wald. Lege Tag, Treffpunkt, Essensregel, Aufsicht und Absage-Regel fest und begründe, wie dein Plan den Organisationsaufwand klein hält.",
        hints: [
          "Wähle eine Regel, die ohne neue Abstimmung funktioniert, etwa „am zweiten Samstag im Monat, zehn Uhr“.",
          "Verteile die Aufsicht zeitlich, damit alle Erwachsenen einmal Pause haben.",
          "Denke an Wasser, Wetter und daran, dass eine Absage kein Drama sein darf.",
        ],
        model:
          "Treffen ist am zweiten Samstag im Monat um zehn Uhr am Waldparkplatz, Ende ist um halb eins. Alle bringen ihr eigenes Vesper und Wasser mit, niemand kauft für andere ein. Die Kinder entscheiden selbst, was sie spielen. Die Aufsicht wechselt alle 30 Minuten und wird laut übergeben: „Ich schaue jetzt.“ Am Bach bleibt jede Familie zusätzlich in Griffnähe bei ihrem kleinen Kind. Absagen gehen mit einer kurzen Nachricht und ohne Begründung, das Treffen findet auch mit zwei Familien statt. Weil Tag, Ort und Essensregel feststehen, muss niemand jeden Monat neu organisieren.",
        criteria: [
          "Tag, Ort, Essens- und Absage-Regel stehen fest und kosten nichts.",
          "Die Aufsicht ist zeitlich klar verteilt und berücksichtigt Wasser.",
          "Ich begründe, warum feste Regeln den Aufwand senken.",
        ],
      },
      2: {
        prompt:
          "Transfer-Fall: Kim möchte den Abhol-Tausch absagen: „Ich kann nie so viel zurückgeben, und wenn etwas passiert, hafte ich.“ Antworte wertschätzend und ordne Fairness, § 832 BGB und § 43 SGB VIII richtig ein.",
        hints: [
          "Fairness bedeutet hier: nach Möglichkeit beitragen, nicht Stunden aufrechnen.",
          "Gib § 832 BGB vollständig wieder: Wer haftet, und wann entfällt die Haftung? Was hängt vom Einzelfall ab?",
          "Prüfe bei § 43 SGB VIII alle Bedingungen: Umfang, Entgelt, Dauer und Ort.",
        ],
        model:
          "„Kim, du musst nichts aufrechnen. Du holst an einem Tag ab, wenn es geht, und wenn nicht, freuen wir uns, dass Noah da ist. Zum Rechtlichen: Nach § 832 BGB haftet, wer kraft Gesetzes oder durch Vertrag aufsichtspflichtig ist, wenn das Kind anderen widerrechtlich schadet. Die Haftung entfällt, wenn die Aufsicht in Ordnung war oder der Schaden auch sonst passiert wäre. Ob unser Tausch rechtlich ein Vertrag ist, kommt auf den Einzelfall an; lass uns beide in die Privathaftpflicht schauen. Eine Erlaubnis nach § 43 SGB VIII brauchen wir nicht, denn wir nehmen kein Geld und liegen weit unter 15 Stunden pro Woche. Und wenn es dir zu viel wird, sagst du einfach Stopp.“",
        criteria: [
          "Ich antworte wertschätzend und ohne Stundenrechnung.",
          "Ich gebe § 832 BGB mit seinen Ausnahmen und dem offenen Einzelfall wieder.",
          "Ich nenne bei § 43 SGB VIII Entgelt und Stundenumfang als Bedingungen.",
        ],
      },
    },
    sourceIds: [
      "nzfh-familienpaten",
      "nzfh-offene-treffs",
      "nzfh-alleinerziehende",
      "bgb-832",
      "sgb8-20",
      "sgb8-43",
      "stvo-21",
      "bag-ertrinken",
      "kbv-116117",
    ],
  },
];
