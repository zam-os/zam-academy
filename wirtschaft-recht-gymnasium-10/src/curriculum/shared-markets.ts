import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

/** The market model: WWG LB 3 and LB 1 of the other plan share the same competence and contents. */
export const MARKETS = place({ WWG: "3", andere: "1" }, [
  {
    id: "marktmodell",
    title: "Das Marktmodell: Angebot, Nachfrage, Gleichgewichtspreis",
    intro: "Warum pendelt sich auf einem Flohmarkt ein Preis ein, zu dem fast alles verkauft wird?",
    paragraphs: [
      "Auf einem **Markt** treffen Angebot und Nachfrage nach einem Gut zusammen. Die **Nachfrage** gibt an, welche Menge die Käufer zu verschiedenen Preisen kaufen wollen: Je höher der Preis, desto weniger wird nachgefragt, die Nachfragekurve fällt. Das **Angebot** gibt an, welche Menge die Verkäufer zu verschiedenen Preisen anbieten wollen: Je höher der Preis, desto mehr lohnt sich das Verkaufen, die Angebotskurve steigt.",
      "Beim **Gleichgewichtspreis** ist die nachgefragte Menge genauso groß wie die angebotene; der Markt wird geräumt. Liegt der Preis darüber, entsteht ein **Angebotsüberhang**: Verkäufer bleiben auf Ware sitzen und senken die Preise. Liegt der Preis darunter, entsteht ein **Nachfrageüberhang**: Käufer gehen leer aus und sind bereit, mehr zu zahlen. Im Modell bewegt sich der Preis deshalb so lange, bis das Gleichgewicht erreicht ist.",
      "Beispiel: Für gebrauchte Jacken auf einem Flohmarkt gilt im Modell: nachgefragte Menge = 140 − 4 · Preis, angebotene Menge = 3 · Preis − 14 (Preis in Euro, Mengen in Jacken). Bei 22 € wollen Käufer 140 − 88 = 52 Jacken kaufen, und Verkäufer bieten 66 − 14 = 52 Jacken an: Das ist das Gleichgewicht. Bei 18 € wollen Käufer 68 Jacken, angeboten werden nur 40. Es fehlen 28 Jacken, also besteht ein Nachfrageüberhang.",
    ],
    terms: [
      term("Gleichgewichtspreis", "Preis, bei dem angebotene und nachgefragte Menge übereinstimmen."),
      term("Angebotsüberhang", "Zu einem Preis wird mehr angeboten als nachgefragt."),
      term("Nachfrageüberhang", "Zu einem Preis wird mehr nachgefragt als angeboten."),
    ],
    visual: sequence(
      "Vom Überhang zum Gleichgewicht",
      "Der Preis liegt unter dem Gleichgewichtspreis",
      "Nachfrageüberhang: Käufer gehen leer aus",
      "Verkäufer verlangen mehr",
      "Nachgefragte Menge sinkt, angebotene steigt",
      "Gleichgewicht: Der Markt wird geräumt",
    ),
    takeaway:
      "Die Nachfrage sinkt mit steigendem Preis, das Angebot steigt. Beim Gleichgewichtspreis sind beide Mengen gleich; jeder Überhang drückt den Preis im Modell in Richtung Gleichgewicht.",
    quiz: check(
      "Im Flohmarktmodell werden bei 30 € nur 20 Jacken nachgefragt, aber 76 angeboten. Was liegt vor?",
      "Ein Angebotsüberhang von 56 Jacken",
      ["Ein Nachfrageüberhang von 56 Jacken", "Das Marktgleichgewicht, weil beide Seiten handeln wollen"],
      "Das Angebot übersteigt die Nachfrage um 76 − 20 = 56 Jacken. Die Verkäufer werden den Preis senken.",
    ),
    workshop: sort(
      "Überhang oder Gleichgewicht?",
      "Ordne jede Beobachtung zu.",
      ["Angebotsüberhang", "Nachfrageüberhang", "Gleichgewicht"],
      [
        ["Nach dem Konzert bleiben an der Abendkasse 200 Karten unverkauft.", 0, "Zu diesem Preis wollten weniger Menschen kaufen, als Karten da waren."],
        ["Für eine limitierte Sneaker-Edition stehen weit mehr Menschen an, als Paare vorrätig sind.", 1, "Zu diesem Preis wollen mehr kaufen, als angeboten wird."],
        ["Eine Bäckerei verkauft zum üblichen Preis genau alle Brezen, niemand geht leer aus.", 2, "Angebotene und nachgefragte Menge stimmen überein."],
        ["Ein Händler bietet im März noch dicke Wintermäntel an, kaum jemand kauft.", 0, "Das Angebot ist größer als die Nachfrage; Rabatte folgen."],
        ["Festivaltickets sind nach Minuten ausverkauft, viele gehen leer aus.", 1, "Der Preis lag unter dem Preis, der den Markt geräumt hätte."],
      ],
      "Ein Überhang zeigt, dass der Preis nicht zum Gleichgewicht passt.",
    ),
    casework: file(
      "Jacken für 18 €",
      "Auf dem Flohmarkt gilt das Modell aus der Erklärung: nachgefragte Menge = 140 − 4 · Preis, angebotene Menge = 3 · Preis − 14. Zu Beginn verlangen alle **18 €** je Jacke.",
      [
        decide(
          "Was liegt bei 18 € vor?",
          "Ein Nachfrageüberhang von 28 Jacken",
          "Ein Angebotsüberhang von 28 Jacken",
          "Nachgefragt werden 140 − 72 = 68 Jacken, angeboten 54 − 14 = 40. Es fehlen 28 Jacken.",
        ),
        decide(
          "Wie verändert sich der Preis im Modell?",
          "Er steigt, bis bei 22 € beide Mengen 52 Jacken betragen.",
          "Er sinkt weiter, weil zu wenige Jacken da sind.",
          "Leer ausgehende Käufer bieten mehr. Mit steigendem Preis sinkt die Nachfrage und das Angebot wächst.",
        ),
      ],
      "Ein Nachfrageüberhang treibt den Preis nach oben, bis der Markt geräumt ist.",
    ),
    tasks: {
      1: write(
        "Erkläre am Flohmarkt-Beispiel, warum sich ein Preis von 18 € nicht hält.",
        ["Wie viele Jacken werden bei 18 € nachgefragt und angeboten?", "Wie reagieren Käufer, die leer ausgehen?"],
        "Bei 18 € wollen Käufer 68 Jacken, angeboten werden nur 40. Es gibt einen Nachfrageüberhang von 28 Jacken. Käufer, die leer ausgehen, bieten mehr, und Verkäufer merken, dass sie mehr verlangen können. Mit steigendem Preis kaufen weniger und es werden mehr Jacken angeboten, bis bei 22 € beide Mengen 52 betragen.",
        ["Berechnet beide Mengen", "Benennt den Nachfrageüberhang", "Erklärt die Bewegung zum Gleichgewicht"],
      ),
      2: write(
        "Ein Club verkauft Karten für eine Party für 5 €, obwohl der Gleichgewichtspreis im Modell bei 12 € läge. Erkläre die Folgen für Gäste und Veranstalter und beurteile, ob der niedrige Preis fair ist.",
        ["Was passiert mit der Zahl der Interessierten?", "Wer bekommt bei 5 € eine Karte, wer nicht?"],
        "Bei 5 € wollen mehr Gäste kommen, als Karten da sind; es entsteht ein Nachfrageüberhang. Die Karten werden nicht nach Zahlungsbereitschaft verteilt, sondern danach, wer am schnellsten ist oder jemanden kennt. Es kann ein Weiterverkauf zu höheren Preisen entstehen. Der Veranstalter verzichtet auf Einnahmen. Fair kann der Preis sein, wenn auch Gäste mit wenig Geld kommen sollen; dann sollte die Vergabe aber nachvollziehbar sein, etwa per Los.",
        ["Erkennt den Nachfrageüberhang", "Nennt Folgen für beide Seiten", "Begründet ein eigenes Urteil"],
      ),
    },
    lab: "markt",
    labGoals: ["gleichgewicht", "angebotsueberhang"],
    practice: "markt",
  },
  {
    id: "koordination-praemissen",
    title: "Wie Märkte koordinieren und wo das Modell an Grenzen stößt",
    intro: "Niemand plant, wie viele Ventilatoren in einer Hitzewelle im Laden stehen. Trotzdem passt es meistens.",
    paragraphs: [
      "Auf Märkten planen Millionen Menschen unabhängig voneinander. Der Preis bringt ihre Pläne zusammen, das ist die **Koordinationsfunktion** von Märkten. Er erfüllt dabei mehrere Aufgaben: Als **Signal** zeigt ein steigender Preis, dass ein Gut knapp ist. Er **lenkt** Arbeit, Material und Kapital dorthin, wo Käufer viel zahlen. Er **gleicht** Angebot und Nachfrage im Gleichgewicht aus. Und er **sortiert aus**: Wer zu teuer anbietet oder weniger zu zahlen bereit ist, kommt nicht zum Zug.",
      "Ändern sich die Bedingungen, verschiebt sich eine Kurve. Steigt die Nachfrage, etwa nach Ventilatoren in einer Hitzewelle, steigen im Modell Preis und gehandelte Menge. Sinkt das Angebot, etwa nach einer Missernte, steigt der Preis und die gehandelte Menge sinkt. Im Flohmarktmodell aus der vorigen Lektion führt eine um 14 Jacken höhere Nachfrage zu 24 € und 58 Jacken, ein um 14 Jacken geringeres Angebot zu 24 € und 44 Jacken.",
      "Das Modell beruht auf **Prämissen** des vollkommenen Marktes: Die Güter sind gleichartig, alle kennen alle Preise (vollständige Markttransparenz), niemand bevorzugt einen Anbieter aus persönlichen, räumlichen oder zeitlichen Gründen, alle reagieren sofort, und es gibt viele Anbieter und Nachfrager. In der Wirklichkeit gibt es Marken, Suchkosten, Lieblingsläden und Zeitdruck. Das Modell beschreibt deshalb Tendenzen, aber keine exakten Preise.",
    ],
    terms: [
      term("Koordinationsfunktion", "Der Preis stimmt die Pläne vieler Käufer und Verkäufer ohne zentrale Planung aufeinander ab."),
      term("Prämissen", "Vereinfachende Annahmen, unter denen ein Modell gilt."),
      term("Markttransparenz", "Überblick der Marktteilnehmer über Preise und Qualitäten aller Angebote."),
    ],
    visual: compare(
      "Modell und Wirklichkeit",
      "Modell: gleichartige Güter · Wirklichkeit: Marken, Design und Qualität unterscheiden sich",
      "Modell: alle kennen alle Preise · Wirklichkeit: Vergleichen kostet Zeit",
      "Modell: keine Vorlieben · Wirklichkeit: Nähe, Öffnungszeiten und Gewohnheit zählen",
      "Modell: sofortige Reaktion · Wirklichkeit: Produktion und Lieferung brauchen Zeit",
    ),
    takeaway:
      "Preise koordinieren als Signal, Lenkung, Ausgleich und Auslese. Das Marktmodell sagt Richtungen voraus; seine Prämissen sind in der Wirklichkeit selten ganz erfüllt.",
    quiz: check(
      "Nach einer Missernte werden weniger Kartoffeln angeboten, die Nachfrage bleibt gleich. Was sagt das Marktmodell voraus?",
      "Der Preis steigt und die gehandelte Menge sinkt.",
      ["Der Preis sinkt, weil weniger gehandelt wird.", "Preis und gehandelte Menge steigen."],
      "Die Angebotskurve verschiebt sich nach links. Beim alten Preis entsteht ein Nachfrageüberhang, der Preis steigt.",
    ),
    workshop: sort(
      "Welche Prämisse ist verletzt?",
      "Ordne jede Beobachtung der Prämisse zu, die sie verletzt.",
      ["Gleichartige Güter", "Markttransparenz", "Keine räumlichen oder zeitlichen Vorlieben"],
      [
        ["Zwei Smartphones unterscheiden sich in Kamera, Speicher und Betriebssystem.", 0, "Die Güter sind nicht gleichartig."],
        ["Kaum jemand vergleicht die Preise aller Bäckereien einer Großstadt.", 1, "Ein vollständiger Preisüberblick fehlt."],
        ["An der Autobahn tanken viele teurer, weil die Tankstelle gerade am Weg liegt.", 2, "Der Standort beeinflusst die Wahl."],
        ["Ein Onlineshop zeigt nicht, dass ein anderer Shop dieselbe Ware günstiger hat.", 1, "Die Kundin kennt nicht alle Angebote."],
        ["Kurz vor Ladenschluss kauft jemand im nächsten Kiosk statt im günstigeren Supermarkt.", 2, "Zeit und Nähe zählen mehr als der Preis."],
      ],
      "Je stärker Prämissen verletzt sind, desto mehr Spielraum haben Anbieter bei ihren Preisen.",
    ),
    casework: file(
      "Ventilatoren in der Hitzewelle",
      "Eine Woche mit über 35 Grad wird angekündigt. In den Märkten der Stadt sind Ventilatoren nach zwei Tagen fast ausverkauft. Ein Händler erhöht den Preis und bestellt per Express nach.",
      [
        decide(
          "Was hat sich im Marktmodell verändert?",
          "Die Nachfrage ist gestiegen.",
          "Das Angebot ist gestiegen.",
          "Bei jedem Preis wollen mehr Menschen einen Ventilator kaufen; die Nachfragekurve verschiebt sich nach rechts.",
        ),
        decide(
          "Welche Aufgabe erfüllt der höhere Preis hier?",
          "Er zeigt Knappheit an und lenkt zusätzliche Ware in den Markt.",
          "Er sorgt dafür, dass weniger Ventilatoren nachbestellt werden.",
          "Höhere Preise lohnen eine teure Expresslieferung. Signal- und Lenkungsfunktion wirken zusammen.",
        ),
      ],
      "Der Preis koordiniert ohne Zentrale, auch wenn manche Käufer den Preissprung als unfair empfinden.",
    ),
    tasks: {
      1: write(
        "Erkläre an einem selbst gewählten Beispiel, wie ein steigender Preis Käufer und Verkäufer koordiniert.",
        ["Warum steigt der Preis?", "Wie reagieren Käufer, wie Verkäufer?"],
        "Nach einem Unwetter sind Dachziegel knapp, ihr Preis steigt. Der Preis zeigt den Händlern, dass sich zusätzliche Lieferungen lohnen, und Hersteller produzieren mehr. Käufer, die nicht dringend reparieren müssen, warten. So werden die vorhandenen Ziegel dort eingesetzt, wo sie am dringendsten gebraucht werden, ohne dass jemand das zentral planen muss.",
        ["Benennt die Ursache der Knappheit", "Beschreibt Reaktionen beider Marktseiten", "Nennt eine Funktion des Preises"],
      ),
      2: write(
        "Beurteile, ob das Marktmodell den Markt für Konzertkarten gut beschreibt. Gehe auf mindestens zwei Prämissen ein.",
        ["Sind Karten für verschiedene Konzerte gleichartig?", "Wie schnell passt sich der Preis an?"],
        "Das Modell erklärt, warum bei beliebten Konzerten Karten knapp sind und auf dem Zweitmarkt teurer werden. Viele Prämissen sind aber verletzt: Ein Konzert ist nicht gegen ein anderes austauschbar, weil Fans eine bestimmte Band sehen wollen. Der Veranstalter legt den Preis vorher fest und ändert ihn nicht sofort. Deshalb entstehen dauerhafte Überhänge. Das Modell zeigt die Richtung, aber nicht den Preis, den Fans tatsächlich zahlen.",
        ["Nennt mindestens zwei Prämissen", "Prüft sie am Beispiel", "Kommt zu einem begründeten Urteil"],
      ),
    },
    lab: "markt",
    labGoals: ["nachfrage-steigt", "angebot-sinkt"],
  },
]);

/** Investment decisions are taught only in LB 1 of the plan for the other Ausbildungsrichtungen. */
export const SAVING = place({ andere: "1" }, [
  {
    id: "geldanlage",
    title: "Geld anlegen: Rendite, Liquidität und Sicherheit",
    intro: "Du hast 1 000 € gespart. Tagesgeld, Festgeld oder Aktienfonds?",
    paragraphs: [
      "Bei jeder Geldanlage geht es um drei Ziele: **Rentabilität** ist der Ertrag, etwa Zinsen, Dividenden, Kursgewinne oder Mieten. **Liquidität** bedeutet, wie schnell du an dein Geld kommst, ohne Verluste zu machen. **Sicherheit** beschreibt, wie wahrscheinlich du dein Geld vollständig zurückbekommst. Diese Ziele stehen in Konflikt: Keine Anlage erfüllt alle drei am besten. Man spricht vom **magischen Dreieck** der Geldanlage. Viele Menschen achten zusätzlich auf **ethische Aspekte**, etwa ob mit ihrem Geld Waffen oder Kohlekraftwerke finanziert werden.",
      "Wichtige Anlagearten: **Spareinlagen und Tagesgeld** sind sofort oder kurzfristig verfügbar und bis 100 000 € je Person und Bank gesetzlich gesichert, bringen aber meist wenig Zinsen. **Termineinlagen** wie Festgeld sind für eine feste Laufzeit angelegt und bringen dafür oft etwas mehr. **Wertpapiere** sind etwa Anleihen, mit denen du Staaten oder Unternehmen Geld leihst, und **Aktien**, mit denen du Miteigentümer eines Unternehmens wirst. Ihre Kurse schwanken; eine einzelne Aktie kann wertlos werden. Fonds verteilen das Geld auf viele Wertpapiere und streuen so das Risiko. **Immobilien** bringen Mieten, brauchen aber viel Kapital und lassen sich nicht schnell verkaufen.",
      "Der Ertrag einer Anlage muss sich auch gegen die **Inflation** behaupten. Bringt ein Sparkonto 2 % Zinsen und steigen die Preise um 3 %, wächst zwar der Betrag auf dem Konto, er kauft aber am Jahresende weniger als vorher. Man sagt: Der **Realzins** ist negativ, er liegt hier ungefähr bei −1 %. Deshalb ist ein stabiler Geldwert für Sparerinnen und Sparer so wichtig. Diese Lektion erklärt Kriterien; sie ersetzt keine persönliche Beratung.",
    ],
    terms: [
      term("Rentabilität", "Ertrag einer Geldanlage im Verhältnis zum eingesetzten Geld."),
      term("Liquidität", "Wie schnell eine Anlage ohne Verlust wieder zu Geld gemacht werden kann."),
      term("Sicherheit", "Wie wahrscheinlich das eingesetzte Geld erhalten bleibt."),
      term("Realzins", "Zins nach Abzug der Inflation; er zeigt den Zuwachs an Kaufkraft."),
    ],
    law: [
      {
        ref: "§ 8 EinSiG",
        text: "Die gesetzliche Einlagensicherung entschädigt Einlagen wie Tagesgeld oder Festgeld grundsätzlich bis 100 000 € je Einleger und Bank, wenn die Bank ausfällt. Wertpapiere zählen nicht zu diesen Einlagen.",
        url: "https://www.gesetze-im-internet.de/einsig/__8.html",
      },
    ],
    visual: compare(
      "Drei Anlagen im Vergleich",
      "Tagesgeld: hohe Liquidität · hohe Sicherheit · geringe Rendite",
      "Festgeld: geringe Liquidität während der Laufzeit · hohe Sicherheit · etwas mehr Rendite",
      "Aktienfonds: börsentäglich verkäuflich, aber zu ungewissem Kurs · schwankender Wert · höhere Renditechance",
    ),
    takeaway:
      "Rentabilität, Liquidität und Sicherheit lassen sich nie gleichzeitig maximieren. Wer anlegt, wählt nach Ziel, Zeitraum und Risikobereitschaft und vergleicht den Zins mit der Inflation.",
    quiz: check(
      "Lena braucht ihr Geld vielleicht schon nächsten Monat für eine Reparatur. Welche Anlage passt am besten?",
      "Tagesgeld, weil es jederzeit verfügbar und sicher ist",
      ["Festgeld über drei Jahre, weil es mehr Zinsen bringt", "Eine einzelne Aktie, weil sie die höchste Rendite verspricht"],
      "Für kurzfristig benötigtes Geld zählt Liquidität. Bei Festgeld ist das Geld gebunden, eine Aktie kann im falschen Moment im Minus stehen.",
    ),
    workshop: sort(
      "Welches Ziel steht im Vordergrund?",
      "Ordne jede Aussage dem Anlageziel zu, um das es vor allem geht.",
      ["Rentabilität", "Liquidität", "Sicherheit"],
      [
        ["„Ich will an mein Geld, wenn mein Handy kaputtgeht.“", 1, "Es geht um schnelle Verfügbarkeit."],
        ["„Ich will auf keinen Fall weniger zurückbekommen, als ich eingezahlt habe.“", 2, "Es geht um den Erhalt des Geldes."],
        ["„Über 20 Jahre soll mein Geld möglichst stark wachsen.“", 0, "Es geht um den Ertrag."],
        ["„Mir ist wichtig, dass mein Erspartes bei einer Bankpleite gesichert ist.“", 2, "Die Einlagensicherung betrifft die Sicherheit."],
        ["„Ich nehme Kursschwankungen hin, wenn die Ertragschance höher ist.“", 0, "Ertrag geht hier vor Sicherheit."],
      ],
      "Jede Anlageentscheidung gewichtet die drei Ziele anders.",
    ),
    casework: file(
      "Konfirmationsgeld",
      "Jonas hat 1 000 € geschenkt bekommen. 300 € will er als Reserve für Notfälle behalten. Den Rest braucht er frühestens in acht Jahren für sein Studium. Seine Bank bietet Tagesgeld, Festgeld für zwei Jahre und einen breit gestreuten Aktienfonds an.",
      [
        decide(
          "Wo legt Jonas die Notreserve am besten an?",
          "Auf dem Tagesgeldkonto",
          "Im Aktienfonds",
          "Die Reserve muss jederzeit ohne Verlust verfügbar sein; das ist Liquidität und Sicherheit.",
        ),
        decide(
          "Was spricht beim langfristigen Rest für einen Anteil im Fonds?",
          "Über viele Jahre kann er Kursschwankungen aussitzen und hat eine höhere Ertragschance.",
          "Fonds sind wie Tagesgeld bis 100 000 € gesetzlich gesichert.",
          "Wertpapiere fallen nicht unter die Einlagensicherung. Der lange Zeitraum macht Schwankungen aber besser tragbar.",
        ),
      ],
      "Ziel und Zeitraum bestimmen, welche Anlage passt. Eine Aufteilung verbindet Sicherheit und Ertragschance.",
    ),
    tasks: {
      1: write(
        "Erkläre das magische Dreieck der Geldanlage am Beispiel Tagesgeld und Aktienfonds.",
        ["Welches Ziel erfüllt Tagesgeld gut, welches schlecht?", "Wie ist es beim Aktienfonds?"],
        "Das magische Dreieck besteht aus Rentabilität, Liquidität und Sicherheit. Tagesgeld ist sehr liquide und sicher, bringt aber wenig Zinsen. Ein Aktienfonds hat eine höhere Ertragschance und lässt sich börsentäglich verkaufen, sein Wert schwankt aber, sodass man bei einem Verkauf im falschen Moment Verlust macht. Keine der beiden Anlagen erfüllt alle drei Ziele gleichzeitig.",
        ["Nennt alle drei Ziele", "Ordnet beide Anlagen richtig ein", "Erklärt den Zielkonflikt"],
      ),
      2: write(
        "Ein Sparkonto bringt 1,5 % Zinsen, die Inflationsrate liegt bei 2,5 %. Beurteile, ob sich das Sparen für Mia trotzdem lohnt, und beziehe ethische Aspekte einer möglichen Alternative ein.",
        ["Wie entwickelt sich die Kaufkraft?", "Welche Gründe sprechen trotzdem für das Sparkonto?"],
        "Real verliert Mia etwa 1 % Kaufkraft im Jahr, weil die Preise schneller steigen als ihr Guthaben. Trotzdem kann das Sparkonto sinnvoll sein, wenn sie das Geld bald braucht oder kein Risiko tragen will. Für langfristiges Geld könnte sie einen Fonds wählen. Wenn ihr Umwelt und Menschenrechte wichtig sind, achtet sie auf einen Fonds, der Unternehmen etwa aus der Waffen- oder Kohleindustrie ausschließt, und prüft, was dieses Versprechen genau bedeutet.",
        ["Berechnet oder schätzt den Realzins", "Wägt Liquidität und Sicherheit ab", "Bezieht einen ethischen Aspekt ein"],
      ),
    },
    lab: "dreieck",
    practice: "zinsen",
    sourceIds: ["einsig", "vz-anlegen", "bafin", "destatis-vpi"],
  },
]);
