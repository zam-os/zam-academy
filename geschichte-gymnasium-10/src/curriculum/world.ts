import { classify, lesson, timeline } from "./helpers";

export const WORLD = [
  lesson(2, {
    id: "weltpolitik-uno", title: "USA, Russland, China und die UNO", period: "nach 1990",
    intro: "Welche Interessen treffen in der Weltpolitik aufeinander, und wann kann der UN-Sicherheitsrat handeln?",
    paragraphs: [
      "Nach dem Kalten Krieg hatten die USA großen militärischen und wirtschaftlichen Einfluss. Russland übernahm nach dem Ende der Sowjetunion 1991 deren Sitz im Sicherheitsrat und blieb eine Großmacht. China gewann durch wirtschaftliche Öffnung und den WTO-Beitritt 2001 zusätzliches Gewicht. Die Staaten nutzten verschiedene Mittel, um ihre Interessen zu verfolgen.",
      "Die Vereinten Nationen (UNO) wurden 1945 gegründet. Der Sicherheitsrat kann unter anderem Sanktionen beschließen und Mitgliedstaaten zu militärischen Maßnahmen ermächtigen. Bei Sachentscheidungen kann ein Nein eines seiner fünf ständigen Mitglieder den Beschluss verhindern. Eine Enthaltung ist kein Veto.",
      "Beispiel: 1990 besetzte der Irak Kuwait. Die USA trieben eine Koalition zur Durchsetzung des Rückzugs voran. Die Sowjetunion stimmte der Resolution 678 zu, China enthielt sich. Die Resolution setzte eine Frist und ermächtigte dann mit Kuwait kooperierende Mitgliedstaaten zum Einsatz der notwendigen Mittel. Der Kartenvergleich verortet den regionalen Konflikt. Das Abstimmungsprotokoll zeigt, wie die ständigen Mitglieder in diesem Fall handelten.",
    ],
    takeaway: "Unterscheide das Interesse eines Staates, seine Stimme im Sicherheitsrat und das gemeinsame Mandat. Eine Karte erklärt die Lage, eine Abstimmung die Entscheidung.",
    sourceIds: ["uno", "golf", "kuwait", "china"],
    check: ["Warum konnte die Resolution 678 trotz Chinas Enthaltung angenommen werden?", "Die Enthaltung eines ständigen Mitglieds ist kein Veto.", ["China war 1990 noch kein ständiges Mitglied.", "Bei Sachentscheidungen zählen nur die Stimmen der USA."], "Auch der Sicherheitsrat braucht eine Mehrheit. Die Enthaltung Chinas blockierte sie nicht."],
    workshop: { ...classify("Karte und Beschluss auswerten", ["Kartenbefund", "Beschluss oder Abstimmung", "Deutung eines Interesses"], [
      ["Kuwait grenzt an Irak, Saudi-Arabien und den Persischen Golf.", 0, "Das lässt sich an der UN-Karte ablesen."],
      ["China enthielt sich bei der Abstimmung über Resolution 678.", 1, "Das ergibt das Abstimmungsprotokoll."],
      ["Die USA wollten den irakischen Rückzug durch eine internationale Koalition durchsetzen.", 2, "Diese Aussage ordnet das Verhalten nach einem politischen Ziel ein."],
      ["Der Sicherheitsrat ermächtigte unter Bedingungen Mitgliedstaaten zum Handeln.", 1, "Die Ermächtigung steht im Resolutionstext."],
    ], "Verwende Karte, Resolution und Abstimmungsprotokoll für unterschiedliche Teile deines Urteils."), materials: ["kuwait", "golf"], sourceExcerpts: [{
      title: "Resolution 678, Absatz 2 (Auszug, Englisch)", author: "Sicherheitsrat der Vereinten Nationen", date: "29. November 1990", audience: "UN-Mitgliedstaaten",
      text: "Authorizes Member States co-operating with the Government of Kuwait", sourceId: "golf",
      context: "Der Rat ermächtigt Mitgliedstaaten, die mit Kuwaits Regierung zusammenarbeiten. Im vollständigen Absatz findest du die Frist und den Zweck der Ermächtigung.",
    }] },
    guided: ["Verorte Kuwait und erkläre anhand der Resolution 678, welche Rolle der Sicherheitsrat spielte.", ["Welche Staaten grenzen an Kuwait?", "Wer erhielt unter welchen Bedingungen Handlungsspielraum?"], "Kuwait liegt am Golf zwischen Irak und Saudi-Arabien. Der Sicherheitsrat setzte dem Irak eine Frist und ermächtigte danach mit Kuwait kooperierende Staaten zur Durchsetzung seiner Beschlüsse. Die Koalition handelte mit einem Mandat.", ["Ich verorte Kuwait richtig.", "Ich beziehe mich auf Resolution 678.", "Ich unterscheide Beschluss und Durchführung."]],
    transfer: ["Beurteile die Aussage: „Die Abstimmung zeigt, dass China, die Sowjetunion und die USA dasselbe wollten.“", ["Vergleiche Ja und Enthaltung.", "Welche Information fehlt für ein Urteil über Motive?"], "USA und Sowjetunion stimmten zu; China ließ den Beschluss durch Enthaltung zu. Das belegt unterschiedliche Abstimmungsentscheidungen. Um identische oder abweichende Motive zu beurteilen, müsste ich etwa die Redebeiträge der Delegationen vergleichen.", ["Ich nenne die unterschiedlichen Stimmen.", "Ich unterscheide Abstimmungsverhalten und Motiv.", "Ich nenne eine passende zusätzliche Quelle."]],
  }),
  lesson(2, {
    id: "globalisierung", title: "Globalisierung am Beispiel eines T-Shirts", period: "1990er–2000er",
    intro: "Warum kann ein einziges Produkt von Entscheidungen in mehreren Ländern abhängen?",
    paragraphs: [
      "Globalisierung bezeichnet die zunehmende weltweite Verflechtung, etwa durch Handel, Kapital, Kommunikation und Migration. Günstigere Transporte, digitale Kommunikation und Handelsregeln erleichterten grenzüberschreitende Abläufe. Chinas WTO-Beitritt 2001 ist ein Beispiel dafür, wie ein bedeutender Produktionsstandort enger in gemeinsame Handelsregeln einbezogen wurde.",
      "Stell dir eine vereinfachte Lieferkette vor: Baumwolle wird in einem Land angebaut, Stoff in einem zweiten verarbeitet, ein T-Shirt in einem dritten genäht und in Deutschland verkauft. Arbeit und Einkommen entstehen an mehreren Orten. Zugleich können Abhängigkeiten, Druck auf Löhne und Umweltbelastungen entstehen.",
      "Wenn eine Lieferung ausfällt, spüren das Beschäftigte, Unternehmen und Kundschaft unterschiedlich. Unternehmen können Lieferanten wechseln. Staaten können Mindeststandards oder Handelsregeln vereinbaren. Ob eine Maßnahme sinnvoll ist, hängt davon ab, wessen Chancen und Kosten du prüfst.",
    ],
    takeaway: "Untersuche Globalisierung als Verflechtung. Frage an jeder Station, wer Chancen gewinnt und wer Risiken trägt.",
    sourceIds: ["china"],
    check: ["Welche Beobachtung zeigt eine grenzüberschreitende Abhängigkeit?", "Ein Produktionsausfall in einem Land verzögert den Verkauf in einem anderen.", ["Ein Betrieb verteilt seine Produktion auf mehrere Standorte im eigenen Land.", "Eine Näherei stellt mit neuen Maschinen mehr Stücke pro Stunde her."], "Die Standorte in verschiedenen Ländern sind durch Handel und Transport miteinander verbunden. Die anderen Beispiele zeigen Arbeitsteilung innerhalb eines Landes und eine Steigerung der Produktivität."],
    workshop: classify("Chancen und Risiken zuordnen", ["Chance", "Risiko", "Politische Reaktion"], [
      ["Ein Produktionsstandort erhält Zugang zu weiteren Absatzmärkten.", 0, "Ein größerer Absatzmarkt kann neue Aufträge ermöglichen."],
      ["Ein Ausfall an einer Station verzögert die gesamte Lieferung.", 1, "Starke Spezialisierung kann Abhängigkeiten schaffen."],
      ["Staaten vereinbaren gemeinsame Mindeststandards für Arbeitsbedingungen.", 2, "Das ist ein Ansatz, auf Folgen der Verflechtung zu reagieren."],
      ["Ein Betrieb kann zwischen mehreren Zulieferern wählen.", 0, "Mehr Bezugsquellen erweitern seine Möglichkeiten."],
    ], "Dieselbe Verflechtung kann Beteiligten zugleich Vorteile und Nachteile bringen."),
    guided: ["Erkläre einen Vorteil und ein Risiko der T-Shirt-Lieferkette für zwei unterschiedliche Beteiligte.", ["Wer erhält Arbeit oder neue Aufträge?", "Wer hängt von anderen Stationen ab?"], "Eine Näherei kann Aufträge aus anderen Ländern gewinnen. Beschäftigte können aber Einkommen verlieren, wenn ein Käufer kurzfristig den Lieferanten wechselt. Die Folgen unterscheiden sich je nach Position in der Kette.", ["Ich beziehe mich auf die Lieferkette.", "Ich nenne einen Vorteil und ein Risiko.", "Ich erkläre, wen die Folgen treffen."]],
    transfer: ["Ein Staat möchte Risiken von Importabhängigkeit verringern. Vergleiche zusätzliche Lieferländer und strengere Anforderungen an Zulieferer.", ["Welche Maßnahme verteilt Ausfallrisiken?", "Welche Maßnahme zielt auf Arbeitsbedingungen?"], "Weitere Lieferländer können Ausfälle einzelner Standorte abfedern. Gemeinsame Anforderungen können Arbeitsbedingungen verbessern, brauchen aber Kontrolle und erhöhen möglicherweise Kosten. Je nach Ziel sind die Maßnahmen unterschiedlich geeignet.", ["Ich unterscheide beide Ziele.", "Ich erläutere mindestens einen Vorteil und einen Zielkonflikt.", "Ich begründe eine Abwägung."]],
  }),
  lesson(2, {
    id: "terrorismus-2001", title: "11. September 2001 und die Reaktionen", period: "2001",
    intro: "Wie reagierten Staaten und internationale Organisationen, und welche Fragen stellten sich für Sicherheit und Freiheitsrechte?",
    paragraphs: [
      "Am 11. September 2001 verübte das Terrornetzwerk al-Qaida Anschläge in den USA. Zu den Zielen gehörte das World Trade Center in New York. Terrorismus setzt Gewalt oder Gewaltandrohung ein, um über die unmittelbaren Opfer hinaus Angst zu verbreiten und politische Ziele zu verfolgen.",
      "Der UN-Sicherheitsrat verurteilte die Anschläge am 12. September in Resolution 1368 und wertete sie als Bedrohung des Weltfriedens. Er rief die Staaten zur Zusammenarbeit auf und erkannte das Recht auf individuelle und kollektive Selbstverteidigung an. Die NATO kündigte an, Artikel 5 anzuwenden, falls sich eine Steuerung aus dem Ausland bestätigte. Anfang Oktober stellte sie fest, dass die Voraussetzungen erfüllt waren.",
      "Beispiel: Wenn ein Staat zur Gefahrenabwehr zusätzliche personenbezogene Daten erfassen will, solltest du nach dem Zweck, der Wirksamkeit, der Eingriffstiefe und der gerichtlichen Kontrolle fragen. Politische Reaktionen lassen sich anhand dieser Kriterien vergleichen.",
    ],
    takeaway: "Unterscheide den Anschlag, die Beschlüsse internationaler Organisationen und die Abwägung zwischen Sicherheit und Grundrechten.",
    sourceIds: ["anschlaege", "uno", "nato"],
    check: ["Was tat der UN-Sicherheitsrat mit Resolution 1368?", "Er verurteilte die Anschläge und rief zur Zusammenarbeit auf.", ["Er erteilte einer Staatenkoalition ein Mandat für einen Militäreinsatz.", "Er stellte den NATO-Bündnisfall nach Artikel 5 fest."], "Der Sicherheitsrat bekräftigte das Recht auf Selbstverteidigung nach der UN-Charta. Ein Mandat für einen Militäreinsatz erteilte er damit nicht. Über den Bündnisfall entschied die NATO."],
    workshop: { ...classify("Dokument und politische Folgen unterscheiden", ["Ereignis", "Internationale Reaktion", "Abwägung"], [
      ["Am 11. September 2001 wird das World Trade Center angegriffen.", 0, "Dies ist eine Aussage über das historische Ereignis."],
      ["Der UN-Sicherheitsrat verurteilt die Anschläge in Resolution 1368.", 1, "Das ist die Reaktion eines internationalen Organs."],
      ["Eine erweiterte Kontrolle braucht einen klaren Zweck und eine Aufsicht.", 2, "Das sind Maßstäbe zum Beurteilen einer Maßnahme."],
    ], "Beschreibe zuerst, wer was tat. Begründe erst dann dein Urteil über eine Reaktion."), materials: ["anschlaege"], sourceExcerpts: [{
      title: "Resolution 1368, Absatz 1 (Auszug, Englisch)", author: "Sicherheitsrat der Vereinten Nationen", date: "12. September 2001", audience: "UN-Mitgliedstaaten",
      text: "as a threat to international peace and security", sourceId: "anschlaege",
      context: "Der Rat bewertet die Anschläge als Bedrohung des Weltfriedens und der internationalen Sicherheit. Absatz 3 konkretisiert die gewünschte Zusammenarbeit.",
    }] },
    guided: ["Vergleiche den Anschlag mit der Reaktion des Sicherheitsrats. Was sagt Resolution 1368 über Zusammenarbeit aus?", ["Wer handelte jeweils?", "Welche gemeinsame Aufgabe nennt der Sicherheitsrat?"], "Die Anschläge waren Taten eines Terrornetzwerks. Der Sicherheitsrat verurteilte sie als Bedrohung für den Frieden und forderte internationale Zusammenarbeit, etwa bei der Strafverfolgung.", ["Ich unterscheide die Akteure.", "Ich benenne Datum und Beschluss.", "Ich nenne eine konkrete Aufgabe der Zusammenarbeit."]],
    transfer: ["Eine fiktive Regierung plant nach einem Anschlag unbegrenzte Datenspeicherung. Beurteile den Vorschlag anhand von zwei rechtsstaatlichen Kriterien.", ["Welche Daten wären für den Zweck erforderlich?", "Wer überwacht Dauer und Zugriff?"], "Eine Maßnahme braucht einen nachvollziehbaren Sicherheitsnutzen und muss auf erforderliche Daten begrenzt sein. Unbegrenzte Speicherung erschwert Verhältnismäßigkeit. Eine zeitliche Begrenzung und unabhängige Aufsicht wären wichtig.", ["Ich benenne das Sicherheitsziel.", "Ich nutze zwei konkrete Kriterien.", "Ich begründe ein Urteil über den fiktiven Vorschlag."]],
  }),
  lesson(2, {
    id: "deutschland-international", title: "Was kann das vereinte Deutschland international tun?", period: "1990–2000er",
    intro: "Souveränität erweitert Handlungsspielräume. Wie wirken Partnerschaften, Völkerrecht und der Bundestag zusammen?",
    paragraphs: [
      "Mit dem Zwei-plus-Vier-Vertrag erhielt das vereinte Deutschland volle Souveränität. Es blieb in internationale Strukturen eingebunden und konnte an Entscheidungen der EU, NATO und Vereinten Nationen mitwirken. Einfluss entsteht etwa durch Diplomatie, gemeinsame Politik und Beteiligung an Friedensmissionen.",
      "Das Bundesverfassungsgericht stellte 1994 klar, dass bewaffnete Auslandseinsätze im Rahmen eines Systems gegenseitiger kollektiver Sicherheit grundsätzlich möglich sind. In der Regel muss der Bundestag vorher zustimmen. Zusätzlich ist der völkerrechtliche Rahmen des Einsatzes zu prüfen.",
      "Kosovo 1999 zeigt den Unterschied zweier Entscheidungen: Die NATO-Luftangriffe, an denen Deutschland teilnahm, waren völkerrechtlich umstritten und hatten kein ausdrückliches Mandat des Sicherheitsrats. Die spätere internationale Sicherheitstruppe KFOR stützte sich auf Resolution 1244. Der Bundestag stimmte der deutschen Beteiligung an KFOR im Juni 1999 zu.",
    ],
    takeaway: "Prüfe für internationale Einsätze Ziel, völkerrechtliche Grundlage, Bündnisrahmen und parlamentarische Zustimmung getrennt.",
    sourceIds: ["zweiplusvier", "parlament", "kosovo", "kfor-mandat", "uno"],
    check: ["Welche Institution stimmt einem deutschen bewaffneten Auslandseinsatz im Regelfall vorher zu?", "Der Deutsche Bundestag.", ["Das Europäische Parlament allein.", "Der UN-Sicherheitsrat anstelle des Bundestags."], "Der Parlamentsvorbehalt betrifft die innerstaatliche Zustimmung. Ein UN-Mandat betrifft eine andere Ebene."],
    workshop: timeline([
      ["Die äußeren Fragen der deutschen Einheit werden vertraglich geregelt.", "1990: Der Zwei-plus-Vier-Vertrag sichert volle Souveränität."],
      ["Das Bundesverfassungsgericht konkretisiert den Parlamentsvorbehalt.", "1994: Es klärt die Voraussetzungen bewaffneter Auslandseinsätze."],
      ["Die NATO führt Luftangriffe im Kosovo-Konflikt durch.", "Frühjahr 1999: Die völkerrechtliche Grundlage ist umstritten."],
      ["Der Bundestag beschließt die deutsche Beteiligung an KFOR.", "Juni 1999: Der Einsatz folgt auf die UN-Resolution 1244."],
    ], "Die deutsche Beteiligung und die internationale Grundlage müssen für jeden Einsatz einzeln betrachtet werden."),
    guided: ["Erkläre den Unterschied zwischen der UN-Grundlage von KFOR und der Zustimmung des Bundestags.", ["Welche Ebene bildet die UN-Resolution?", "Was entschied der Bundestag?"], "Resolution 1244 bildete die internationale Grundlage für KFOR. Der Bundestag beschloss die Beteiligung deutscher Streitkräfte. Die beiden Entscheidungen beantworten unterschiedliche Fragen.", ["Ich benenne beide Ebenen.", "Ich belege den Unterschied am Beispiel KFOR.", "Ich unterscheide Mandat und Teilnahme."]],
    transfer: ["Beurteile die Aussage: „Volle Souveränität bedeutet, dass die Bundesregierung jeden Auslandseinsatz allein entscheiden kann.“", ["Welche innenpolitische Prüfung bleibt?", "Welche internationale Grundlage ist zu klären?"], "Volle Souveränität erweitert Deutschlands Handlungsmöglichkeiten. Ein bewaffneter Einsatz braucht regelmäßig die Zustimmung des Bundestags und eine tragfähige völkerrechtliche Grundlage. Souveränität ersetzt diese Prüfungen nicht.", ["Ich erkläre den Zuwachs an Handlungsspielraum.", "Ich nenne die parlamentarische Grenze.", "Ich berücksichtige die internationale Ebene."]],
  }),
];
