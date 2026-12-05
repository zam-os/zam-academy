import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

export const DIGITAL_MARKETS = place({ WWG: "3" }, [
  {
    id: "digitale-maerkte",
    title: "Virtuelle Marktplätze: Wer gewinnt durch die Digitalisierung?",
    intro: "Ein Klick, tausend Angebote: Warum landen trotzdem fast alle bei denselben wenigen Plattformen?",
    paragraphs: [
      "Auf einem **virtuellen Marktplatz** treffen sich Anbieter und Nachfrager im Internet. Eine **Plattform** wie ein Online-Marktplatz, ein Vergleichsportal oder eine Vermittlungs-App bringt beide Seiten zusammen und verdient meist an Gebühren oder Werbung. Merkmale sind: Der Markt ist rund um die Uhr geöffnet, räumliche Entfernungen spielen kaum eine Rolle, Preise lassen sich in Sekunden vergleichen, und die Plattform sammelt bei jedem Klick **Daten**.",
      "Für Nachfrager steigt die **Markttransparenz**: Wer Preise vergleicht, findet schnell das günstigste Angebot, und kleine Anbieter erreichen Kunden weit über ihren Ort hinaus. Zugleich wirken **Netzwerkeffekte**: Je mehr Käufer eine Plattform nutzen, desto mehr Händler wollen dort verkaufen und umgekehrt. Deshalb wachsen wenige Plattformen besonders schnell. Dieser **Konzentrationsprozess** kann den Wettbewerb schwächen, denn Händler sind auf die Plattform angewiesen, die Regeln und Gebühren bestimmt. Die EU hat mit dem Gesetz über digitale Märkte (Digital Markets Act) besondere Pflichten für sehr große Plattformen, sogenannte Torwächter, eingeführt; in Deutschland wacht das Bundeskartellamt über den Wettbewerb.",
      "Mit den gesammelten Daten können Anbieter Werbung und Preise auf einzelne Kunden zuschneiden. Bei der **dynamischen Preisgestaltung** ändern sich Preise je nach Nachfrage und Tageszeit. Bei der **individuellen Preisdifferenzierung** zahlt ein Kunde je nach seinem Profil einen anderen Preis. Wird ein Preis auf Grundlage einer automatisierten Entscheidung personalisiert, muss der Händler darauf hinweisen. Für Anbieter bedeutet das mehr Umsatz, für Nachfrager weniger Klarheit darüber, ob sie einen fairen Preis zahlen.",
      "Beispiel: Ein kleiner Fahrradladen aus Passau verkauft Ersatzteile zusätzlich über eine große Online-Plattform. So erreicht er Kunden in ganz Deutschland, zahlt der Plattform aber für jeden Verkauf eine Gebühr, angenommen 12 % des Preises. Erhöht die Plattform die Gebühr, kann der Laden kaum ausweichen, denn fast alle seine Online-Kunden suchen dort. Die Kunden gewinnen durch den Preisvergleich, der Laden durch die Reichweite, und die Plattform gewinnt an Marktmacht.",
    ],
    terms: [
      term("Virtueller Marktplatz", "Ort im Internet, an dem Angebot und Nachfrage zusammentreffen, oft über eine Plattform."),
      term("Netzwerkeffekt", "Der Nutzen einer Plattform steigt mit der Zahl ihrer Nutzer auf beiden Seiten."),
      term("Preisdifferenzierung", "Ein Anbieter verlangt für dasselbe Gut von verschiedenen Kunden verschiedene Preise."),
    ],
    visual: compare(
      "Chancen und Risiken virtueller Marktplätze",
      "Chancen: hohe Markttransparenz · Preisvergleich in Sekunden · Reichweite für kleine Anbieter · Einkauf rund um die Uhr",
      "Risiken: Konzentration auf wenige Plattformen · Abhängigkeit der Händler · personalisierte Preise · Sammeln persönlicher Daten",
    ),
    takeaway:
      "Virtuelle Marktplätze erhöhen die Markttransparenz und die Reichweite, fördern aber durch Netzwerkeffekte die Konzentration. Daten ermöglichen personalisierte Werbung und Preise; das nützt vor allem den Anbietern.",
    quiz: check(
      "Warum wachsen große Plattformen oft immer weiter?",
      "Wegen Netzwerkeffekten: Viele Käufer locken viele Händler an und umgekehrt.",
      ["Weil das Gesetz kleine Plattformen verbietet.", "Weil Preise im Internet immer gleich hoch sind."],
      "Jede zusätzliche Nutzerin macht die Plattform für die andere Marktseite attraktiver.",
    ),
    workshop: sort(
      "Chance oder Risiko – und für wen?",
      "Ordne jede Folge der Digitalisierung danach ein, wem sie vor allem nützt oder schadet.",
      ["Chance für Nachfrager", "Chance für Anbieter", "Risiko für Nachfrager", "Risiko für Anbieter"],
      [
        ["Preise lassen sich in einer Vergleichs-App in Sekunden prüfen.", 0, "Die Markttransparenz steigt."],
        ["Eine kleine Töpferei verkauft ihre Tassen deutschlandweit.", 1, "Die Reichweite wächst ohne eigenen Laden."],
        ["Ein Kunde zahlt mehr, weil sein Profil auf hohe Zahlungsbereitschaft schließen lässt.", 2, "Individuelle Preisdifferenzierung schöpft seine Zahlungsbereitschaft ab."],
        ["Die Plattform erhöht ihre Verkaufsgebühren, und Händler haben keine Ausweichmöglichkeit.", 3, "Konzentration macht Händler abhängig."],
        ["Kaufdaten werden für Werbung in anderen Apps genutzt.", 2, "Persönliche Daten verlassen die Kontrolle des Nutzers."],
      ],
      "Dieselbe Entwicklung kann einer Marktseite nützen und der anderen schaden.",
    ),
    casework: file(
      "Die Fahrradplattform",
      "Ein Start-up vermittelt gebrauchte Fahrräder zwischen Privatleuten. Nach drei Jahren nutzen es fast alle Verkäufer in Deutschland. Nun verdoppelt es die Gebühren und zeigt Käufern, die oft teure Räder ansehen, zuerst die teuersten Angebote.",
      [
        decide(
          "Warum wechseln die Verkäufer trotz höherer Gebühren nicht einfach?",
          "Weil fast alle Käufer auf dieser Plattform suchen",
          "Weil Verkaufen im Internet nur auf einer Plattform erlaubt ist",
          "Netzwerkeffekte binden die Verkäufer an die Plattform mit den meisten Käufern.",
        ),
        decide(
          "Welche Gefahr zeigt die Sortierung nach dem Kundenprofil?",
          "Käufer sehen nicht mehr den ganzen Markt; die Transparenz sinkt.",
          "Die Räder werden dadurch automatisch billiger.",
          "Datennutzung kann die Markttransparenz, die das Internet verspricht, wieder einschränken.",
        ),
      ],
      "Die Plattform hat Marktmacht gewonnen; Wettbewerbsrecht und kritische Nutzer sind gefragt.",
    ),
    tasks: {
      1: write(
        "Beschreibe drei Merkmale virtueller Marktplätze und erkläre an einem Beispiel, wie sie die Markttransparenz verändern.",
        ["Denke an Öffnungszeiten, Entfernung und Preisvergleich.", "Wer weiß auf dem Markt was?"],
        "Virtuelle Marktplätze sind immer geöffnet, unabhängig vom Ort erreichbar und erlauben schnelle Preisvergleiche. Wenn ich Kopfhörer kaufen will, sehe ich in einer Vergleichs-App sofort, welcher Händler sie am günstigsten anbietet. Die Markttransparenz steigt also, weil ich mehr Angebote kenne als im Laden vor Ort.",
        ["Nennt drei Merkmale", "Gibt ein passendes Beispiel", "Erklärt die Wirkung auf die Transparenz"],
      ),
      2: write(
        "Bewerte die Folgen der Digitalisierung eines Marktes deiner Wahl, etwa für Konzertkarten oder Fahrdienste, aus Sicht der Anbieter und der Nachfrager.",
        ["Nutze die Begriffe Konzentration, Transparenz, Preisdifferenzierung, Daten.", "Wäge Vor- und Nachteile beider Seiten ab."],
        "Konzertkarten werden heute fast nur online verkauft. Veranstalter erreichen viele Fans und passen Preise der Nachfrage an; bei beliebten Konzerten steigen die Preise in Minuten. Fans können schnell vergleichen, sind aber oft auf eine große Ticketplattform angewiesen, die Gebühren festlegt und ihre Daten sammelt. Für Anbieter überwiegen die Vorteile, für Nachfrager ist das Ergebnis gemischt; mehr Wettbewerb und klare Preisangaben würden ihre Lage verbessern.",
        ["Betrachtet beide Marktseiten", "Verwendet die Fachbegriffe richtig", "Kommt zu einem begründeten Urteil"],
      ),
    },
    sourceIds: ["bkarta", "vz"],
  },
  {
    id: "online-einkauf",
    title: "Reflektiert einkaufen auf virtuellen Marktplätzen",
    intro: "Markenschuhe für ein Drittel des Preises, Zahlung nur per Vorkasse: Schnäppchen oder Falle?",
    paragraphs: [
      "Der Einkauf im Internet hat **Vorzüge**: großes Angebot, Preisvergleich, Lieferung nach Hause. Kauft ein Verbraucher bei einem Unternehmer im Internet, hat er außerdem meist ein **Widerrufsrecht** von 14 Tagen und kann die Ware ohne Begründung zurückschicken. Dieses Recht gilt nicht, wenn eine Privatperson verkauft, etwa auf einer Kleinanzeigen-Plattform. Ein reflektierter Kauf beginnt also mit der Frage: Wer ist mein Vertragspartner?",
      "Zu den **Problemen** gehören **Fakeshops**: täuschend echte Seiten, die Geld kassieren und nie liefern. Warnzeichen sind auffällig niedrige Preise, Zahlung nur per Vorkasse, ein fehlendes oder merkwürdiges Impressum, eine seltsame Internetadresse und Zeitdruck. Die Verbraucherzentrale bietet einen Fakeshop-Finder an, der Seiten prüft. Auch **Kundenbewertungen** können gekauft oder gefälscht sein. Viele Seiten setzen außerdem auf Gestaltungstricks, etwa Countdowns, „nur noch 2 auf Lager“ oder vorab angehakte Zusatzleistungen.",
      "Eine sichere **Zahlungsart** schützt: Beim Kauf auf Rechnung zahlt man erst nach Erhalt der Ware. Eine Lastschrift kann man innerhalb von acht Wochen zurückholen lassen, bei Kreditkarten gibt es ein Rückforderungsverfahren. Eine Überweisung per Vorkasse an einen unbekannten Shop ist dagegen meist verloren. Wer reflektiert entscheidet, prüft Anbieter, Gesamtpreis mit Versand, Zahlungsart und Rückgaberecht, bevor er klickt, und fragt sich, ob er die Ware wirklich braucht.",
      "Beispiel: Mia findet Kopfhörer, die sonst überall 120 € kosten, in einem unbekannten Shop für 49 €. Zahlen kann sie nur per Vorkasse, das Impressum nennt keine Anschrift, und ein Countdown drängt: „Angebot endet in 5 Minuten“. Das sind gleich vier Warnzeichen. Mia prüft den Shop im Fakeshop-Finder der Verbraucherzentrale und kauft lieber bei einem bekannten Händler für 115 € auf Rechnung. Dort hat sie 14 Tage Widerrufsrecht und zahlt erst, wenn die Ware angekommen ist.",
    ],
    terms: [
      term("Widerrufsrecht", "Recht des Verbrauchers, einen online mit einem Unternehmer geschlossenen Vertrag binnen 14 Tagen ohne Grund zu widerrufen."),
      term("Fakeshop", "Betrügerischer Online-Shop, der Zahlungen annimmt, aber keine oder gefälschte Ware liefert."),
      term("Vorkasse", "Zahlung vor der Lieferung; bei unbekannten Händlern besonders riskant."),
    ],
    law: [
      {
        ref: "§ 312g und § 355 BGB",
        text: "Bei Verträgen, die ein Verbraucher außerhalb von Geschäftsräumen oder im Fernabsatz mit einem Unternehmer schließt, steht ihm grundsätzlich ein Widerrufsrecht zu. Die Frist beträgt 14 Tage.",
        url: "https://www.gesetze-im-internet.de/bgb/__355.html",
      },
    ],
    visual: sequence(
      "Vor dem Klick auf „Kaufen“",
      "Brauche ich das wirklich?",
      "Wer verkauft: Unternehmer oder Privatperson?",
      "Impressum, Adresse und Fakeshop-Warnzeichen prüfen",
      "Gesamtpreis mit Versand vergleichen",
      "Sichere Zahlungsart wählen",
    ),
    takeaway:
      "Online einkaufen ist bequem, aber nur bei Unternehmern gibt es das 14-tägige Widerrufsrecht. Warnzeichen für Fakeshops prüfen, Bewertungen kritisch lesen und eine Zahlungsart mit Rückholmöglichkeit wählen.",
    quiz: check(
      "Lea kauft über eine Kleinanzeigen-Plattform ein gebrauchtes Handy von einer Privatperson. Kann sie es innerhalb von 14 Tagen ohne Grund widerrufen?",
      "Nein, das Widerrufsrecht gilt nur gegenüber Unternehmern.",
      ["Ja, jeder Kauf im Internet kann 14 Tage widerrufen werden.", "Ja, aber nur, wenn das Handy noch originalverpackt ist."],
      "Das Widerrufsrecht schützt Verbraucher gegenüber Unternehmern bei Fernabsatzverträgen, nicht bei Privatverkäufen.",
    ),
    workshop: sort(
      "Warnzeichen oder gutes Zeichen?",
      "Ordne jede Beobachtung bei einem unbekannten Online-Shop ein.",
      ["Warnzeichen", "Gutes Zeichen"],
      [
        ["Die Sneaker kosten 70 % weniger als überall sonst.", 0, "Unrealistisch niedrige Preise locken in Fakeshops."],
        ["Im Bestellvorgang wird nur Vorkasse per Überweisung angeboten.", 0, "Das Geld wäre bei Betrug kaum zurückzuholen."],
        ["Das Impressum nennt Firma, Anschrift und Handelsregister.", 1, "Ein vollständiges Impressum spricht für einen echten Anbieter."],
        ["Ein Countdown drängt: „Angebot endet in 4:59 Minuten!“", 0, "Zeitdruck soll das Nachdenken verhindern."],
        ["Kauf auf Rechnung ist möglich.", 1, "Man zahlt erst, wenn die Ware da ist."],
        ["Die Internetadresse lautet „sneaker-original-outlet-store.shop“.", 0, "Ungewöhnliche Adressen sind ein typisches Warnzeichen."],
      ],
      "Ein einzelnes Zeichen beweist nichts, mehrere Warnzeichen zusammen sollten dich stoppen.",
    ),
    casework: file(
      "Die Konzertjacke",
      "Mia findet eine Designerjacke für 59 € statt 240 €. Der Shop hat viele Fünf-Sterne-Bewertungen, die alle am selben Tag geschrieben wurden. Bezahlt werden kann nur per Überweisung.",
      [
        decide(
          "Wie sollte Mia die Bewertungen einschätzen?",
          "Skeptisch: Viele gleichartige Bewertungen am selben Tag können gekauft sein.",
          "Als Beweis, dass der Shop seriös ist",
          "Bewertungen sind nur aussagekräftig, wenn sie glaubwürdig und von echten Käufern sind.",
        ),
        decide(
          "Was ist der beste nächste Schritt?",
          "Den Shop mit dem Fakeshop-Finder prüfen und ohne sichere Zahlungsart nicht kaufen",
          "Schnell überweisen, bevor das Angebot weg ist",
          "Mehrere Warnzeichen treffen zusammen; Vorkasse an einen unbekannten Shop ist riskant.",
        ),
      ],
      "Ein reflektierter Kauf prüft Anbieter und Zahlungsweg, bevor das Geld fließt.",
    ),
    tasks: {
      1: write(
        "Erstelle eine Checkliste mit fünf Punkten für einen sicheren Online-Kauf und begründe jeden Punkt kurz.",
        ["Denke an Anbieter, Preis, Zahlung, Rückgabe.", "Welche Warnzeichen kennst du?"],
        "1. Impressum prüfen, weil ein echter Händler erreichbar sein muss. 2. Preis mit anderen Shops vergleichen, weil extreme Rabatte auf Betrug hindeuten. 3. Auf Rechnung oder per Lastschrift zahlen, weil man das Geld zurückholen kann. 4. Klären, ob ein Unternehmer verkauft, weil nur dann das Widerrufsrecht gilt. 5. Bewertungen kritisch lesen, weil sie gefälscht sein können.",
        ["Nennt fünf sinnvolle Punkte", "Begründet jeden Punkt", "Bezieht Widerrufsrecht oder Zahlungsart ein"],
      ),
      2: write(
        "Beurteile, ob es sinnvoll ist, eine Spielkonsole bei einem großen Online-Händler statt im Elektromarkt vor Ort zu kaufen. Berücksichtige Vorzüge und Probleme des Interneteinkaufs.",
        ["Welche Rechte hast du jeweils?", "Welche Folgen hat dein Kauf über den Preis hinaus?"],
        "Online ist die Auswahl größer, ich kann Preise vergleichen und habe gegenüber dem Händler 14 Tage Widerrufsrecht, das im Laden nicht gesetzlich gilt. Bei einem bekannten Händler ist das Betrugsrisiko gering. Dafür sammelt der Händler Daten über mich, und Versand und Rücksendungen belasten die Umwelt. Im Laden kann ich die Konsole sofort mitnehmen und mich beraten lassen. Wenn der Preisunterschied gering ist, spricht die Beratung vor Ort für den Laden; sonst ist der Online-Kauf bei einem seriösen Händler sinnvoll.",
        ["Vergleicht beide Wege", "Nennt das Widerrufsrecht richtig", "Begründet eine Entscheidung"],
      ),
    },
    sourceIds: ["bgb", "vz-fakeshop", "vz"],
  },
]);
