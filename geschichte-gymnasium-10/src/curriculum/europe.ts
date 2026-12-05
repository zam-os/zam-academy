import { classify, lesson, timeline } from "./helpers";

export const EUROPE = [
  lesson(2, {
    id: "europaeische-integration", title: "Wie aus Zusammenarbeit die EU wurde", period: "1950–1993",
    intro: "Welche Erfahrungen führten zur europäischen Integration, und was vereinbarten die Staaten Schritt für Schritt?",
    paragraphs: [
      "Nach zwei Weltkriegen suchten westeuropäische Regierungen nach dauerhaften Formen der Zusammenarbeit. Sechs Staaten unterzeichneten 1951 den Vertrag über die Europäische Gemeinschaft für Kohle und Stahl (EGKS). Er trat am 23. Juli 1952 in Kraft. Die gemeinsame Kontrolle zweier Schlüsselindustrien sollte wirtschaftliche Zusammenarbeit sichern und eigenmächtige Aufrüstung erschweren.",
      "Die Römischen Verträge von 1957 schufen unter anderem die Europäische Wirtschaftsgemeinschaft (EWG). Der deutsch-französische Élysée-Vertrag von 1963 regelte eigene Treffen und Zusammenarbeit zwischen zwei früheren Kriegsgegnern. Er war ein bilateraler Vertrag, während EWG und spätere EU mehrere Staaten verbanden.",
      "Der Vertrag von Maastricht wurde 1992 unterzeichnet und trat 1993 in Kraft. Er gründete die Europäische Union und legte den Weg zur Wirtschafts- und Währungsunion fest. Beispiel: Ein Binnenmarkt erleichtert grenzüberschreitenden Handel; gemeinsame europäische Regeln können Hindernisse dafür abbauen.",
    ],
    takeaway: "Europäische Integration verbindet Friedenssicherung und gemeinsame Regeln. Unterscheide bilaterale Verträge, europäische Gemeinschaften und die EU.",
    sourceIds: ["elysee", "eu-vertraege"],
    check: ["Warum begann die Zusammenarbeit bei Kohle und Stahl?", "Beide waren Grundlagen für Industrie und Rüstung und konnten gemeinsam kontrolliert werden.", ["Die sechs Staaten wollten alle Grenzen sofort aufheben.", "Beide Branchen sollten allein durch nationale Zölle gesteuert werden."], "Gemeinsame Aufsicht machte das Handeln früherer Gegner berechenbarer und unterstützte den Wiederaufbau."],
    workshop: timeline([
      ["Sechs Staaten unterzeichnen den Vertrag über die Montanunion.", "18. April 1951: Der Vertrag wird in Paris unterzeichnet. Mit dem Inkrafttreten am 23. Juli 1952 beginnt die gemeinsame Aufsicht."],
      ["Die Römischen Verträge werden geschlossen.", "1957: Mit der EWG weitet sich die wirtschaftliche Zusammenarbeit aus."],
      ["Deutschland und Frankreich unterzeichnen den Élysée-Vertrag.", "1963: Die beiden Staaten vereinbaren eine bilaterale Zusammenarbeit."],
      ["Der Vertrag von Maastricht wird unterzeichnet.", "1992: Der EU-Gründungsvertrag tritt 1993 in Kraft."],
    ], "Ordne Verträge nach Zeitpunkt, Beteiligten und der Frage, die sie regeln."),
    guided: ["Erkläre, weshalb gemeinsame Kontrolle von Kohle und Stahl nach zwei Weltkriegen zur Friedenssicherung beitragen sollte.", ["Wofür wurden Kohle und Stahl gebraucht?", "Was änderte sich durch gemeinsame Regeln?"], "Kohle und Stahl waren für Industrie und Rüstung unverzichtbar. Durch gemeinsame Aufsicht wurden Entscheidungen über wichtige Industrien weniger leicht einseitig getroffen. So konnten früher verfeindete Staaten Vertrauen aufbauen.", ["Ich nenne den historischen Ausgangspunkt.", "Ich erläutere die Wahl der Branchen.", "Ich erkläre, wie gemeinsame Aufsicht Frieden fördern sollte."]],
    transfer: ["Jemand setzt Élysée-Vertrag und Maastricht gleich. Zeige den Unterschied anhand von Beteiligten und politischer Wirkung.", ["Wie viele Staaten waren beteiligt?", "Was wurde jeweils organisiert oder geschaffen?"], "Der Élysée-Vertrag organisierte 1963 die Zusammenarbeit zwischen Frankreich und der Bundesrepublik. Maastricht gründete als Vertrag mehrerer europäischer Staaten die EU. Beide förderten Zusammenarbeit in verschiedener Reichweite.", ["Ich ordne beide Verträge zeitlich ein.", "Ich unterscheide ihre Beteiligten.", "Ich nenne den jeweiligen Zweck."]],
  }),
  lesson(2, {
    id: "eu-osterweiterung", title: "Die EU wächst und verändert ihre Regeln", period: "1993–2009",
    intro: "Was bedeutet es, wenn eine Union gleichzeitig neue Mitglieder aufnimmt und ihre Entscheidungsregeln verändert?",
    paragraphs: [
      "Nach der Systemwende konnten mittel- und osteuropäische Staaten einen EU-Beitritt anstreben. 2004 traten zehn Länder bei: Estland, Lettland, Litauen, Polen, Tschechien, die Slowakei, Ungarn, Slowenien, Malta und Zypern. 2007 folgten Bulgarien und Rumänien. Der Begriff Osterweiterung bezeichnet vor allem die Beitritte aus Mittel- und Osteuropa; Malta und Zypern sind Beispiele für die breitere Erweiterungsrunde von 2004.",
      "Beitrittskandidaten mussten politische und wirtschaftliche Bedingungen erfüllen und EU-Recht übernehmen können. Der Beitritt Polens erweiterte die Rechte und Pflichten des Landes in der EU und verringerte die frühere politische Trennung Europas. Grenzen und Unterschiede zwischen Regionen blieben für viele Fragen wichtig.",
      "Die EU änderte auch ihre Institutionen. Der Vertrag von Lissabon wurde 2007 unterzeichnet und trat 2009 in Kraft. Er weitete in vielen Bereichen die Mitentscheidung des gewählten Europäischen Parlaments aus. Beispiel: Wenn das Parlament neben dem Rat an einem Gesetz mitentscheidet, wirken Vertretungen der Bürgerinnen und Bürger und der Regierungen zusammen.",
    ],
    takeaway: "Erweiterung verändert den Kreis der Mitgliedstaaten. Vertiefung und institutionelle Reform verändern die Zusammenarbeit.",
    sourceIds: ["eu-erweiterung", "eu-vertraege"],
    check: ["Was ist ein Beispiel für Erweiterung?", "Polen tritt im Jahr 2004 der EU bei.", ["Das Europäische Parlament erhält zusätzliche Mitentscheidungsrechte.", "Der Vertrag von Lissabon ändert Entscheidungsverfahren."], "Beim Beitritt wächst die Zahl der Mitgliedstaaten. Reformen können Regeln ändern, ohne die Mitgliederzahl zu erhöhen."],
    workshop: { ...classify("Beitritt und Reform unterscheiden", ["Erweiterung", "Reform der Zusammenarbeit"], [
      ["Polen, Tschechien, Ungarn und weitere Länder treten 2004 bei.", 0, "Die Mitgliedschaft ist der Maßstab für Erweiterung."],
      ["Mit Lissabon wächst der Bereich gemeinsamer Entscheidungen von Rat und Parlament.", 1, "Das betrifft die Verfahren innerhalb der EU."],
      ["Bulgarien und Rumänien treten 2007 bei.", 0, "Zwei weitere Länder werden Mitglieder."],
    ], "Vergleiche die Kartenansichten und prüfe, welche Veränderungen sich auf einer Mitgliedschaftskarte zeigen."), materials: ["eu-erweiterung"] },
    guided: ["Erkläre mithilfe des Kartenvergleichs, warum 2004 als Schritt zur Überwindung der europäischen Teilung gilt.", ["Nenne zwei Beitrittsländer.", "Was änderte sich durch gemeinsame Institutionen?"], "Polen und Tschechien gehörten vor 1989 zum sowjetisch geprägten Osten. Mit dem Beitritt wirkten sie in denselben EU-Institutionen mit wie frühere westliche Mitglieder. Das veränderte die politische Ordnung in Europa.", ["Ich nenne zwei passende Länder.", "Ich verknüpfe den Beitritt mit der früheren Teilung.", "Ich erläutere eine konkrete Veränderung."]],
    transfer: ["Entscheide, welche Frage eine Mitgliedschaftskarte beantworten kann und wofür du zusätzlich den Vertrag von Lissabon brauchst.", ["Zeigt die Karte Mitentscheidungsrechte?", "Welche Aussage lässt sich an zwei Jahresständen prüfen?"], "Die Karte zeigt, ob und seit wann Polen in der EU ist. Sie zeigt keine Befugnisse des Europäischen Parlaments. Dafür muss ich die Vertragsbestimmungen oder eine Erklärung dazu auswerten.", ["Ich benenne eine aus der Karte ableitbare Aussage.", "Ich erkenne eine Grenze der Karte.", "Ich wähle für die zweite Frage die passende Quelle."]],
  }),
];
