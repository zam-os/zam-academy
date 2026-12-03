import {
  check,
  compare,
  decide,
  file,
  sequence,
  sort,
  term,
  timeline,
  unit,
  write,
} from "./lesson-parts";

export const RECHT = unit(
  "1",
  1,
  ["bgb"],
  [
    {
      id: "kaufvertrag",
      title: "Wie ein Kaufvertrag entsteht",
      intro: "Wann wird aus einem Preisschild ein verbindlicher Kauf?",
      paragraphs: [
        "Ein Vertrag entsteht durch zwei übereinstimmende Willenserklärungen: **Angebot** (auch Antrag) und **Annahme**. Beide müssen sich auf dasselbe Geschäft beziehen. Im Laden ist die Warenauslage normalerweise eine Einladung, selbst ein Angebot abzugeben. Willenserklärungen sind auch durch eindeutiges Verhalten möglich.",
        "Beispiel: Nika legt ein Schloss mit Preisschild 18 € an die Kasse und will es zu diesem Preis kaufen. Die Kassiererin nimmt an. Nun muss der Laden das Schloss übergeben, Eigentum verschaffen und es frei von Sach- und Rechtsmängeln liefern. Nika muss 18 € zahlen und das Schloss abnehmen (§ 433 BGB).",
      ],
      terms: [
        term(
          "Angebot",
          "Eine Erklärung, durch deren unveränderte Annahme der Vertrag zustande kommen kann.",
        ),
        term("Annahme", "Zustimmung zum Angebot ohne Änderungen."),
      ],
      visual: sequence(
        "Vom Regal bis zum Vertrag",
        "Preisschild · Einladung",
        "Kaufwunsch · Angebot",
        "Zustimmung · Annahme",
        "Kaufvertrag · beiderseitige Pflichten",
      ),
      takeaway:
        "Erst übereinstimmendes Angebot und Annahme lösen die Pflichten aus dem Kaufvertrag aus.",
      quiz: check(
        "Wodurch kommt ein Kaufvertrag zustande?",
        "Durch übereinstimmende Erklärungen",
        ["Durch jedes Preisschild", "Erst durch die Zahlung"],
        "Zahlung erfüllt eine Pflicht aus dem bereits geschlossenen Vertrag.",
      ),
      workshop: sort(
        "Angebot, Annahme oder Einladung?",
        "Ordne den Äußerungen ihre Rolle im selben Fall zu.",
        ["Einladung", "Angebot", "Annahme"],
        [
          [
            "Das Schloss liegt ausgezeichnet im Regal.",
            0,
            "Das Schild fordert Kundschaft zum Kaufangebot auf.",
          ],
          [
            "Nika bietet an der Kasse 18 € für das Schloss.",
            1,
            "Nika bietet ein bestimmtes Geschäft an.",
          ],
          ["Die Kassiererin sagt: Einverstanden.", 2, "Sie stimmt dem Kauf zu."],
        ],
        "Das Verhalten an der Kasse gibt den Ausschlag.",
      ),
      casework: file(
        "Ein anderer Preis",
        "Am Regal stehen 18 €. An der Kasse bietet der Laden das Schloss für 20 € an. Nika lehnt ab.",
        [
          decide(
            "Ist das Regalschild schon ein verbindliches Angebot?",
            "Im Regelfall ist es eine Einladung.",
            "Ja, der Laden ist immer daran gebunden.",
            "Das Preisschild ist im Selbstbedienungsladen grundsätzlich eine Einladung.",
          ),
          decide(
            "Was passiert durch Nikas Ablehnung?",
            "Zu 20 € kommt kein Vertrag zustande.",
            "Nika schuldet schon 20 €.",
            "Die Erklärungen stimmen nicht überein.",
          ),
        ],
        "Ohne Annahme des Angebots gibt es in diesem Fall keinen Vertrag.",
      ),
      tasks: {
        1: write(
          "Formuliere zwei passende Erklärungen für den Kauf einer Klingel für 6 € und nenne je eine Pflicht.",
          ["Wer nennt Preis und Ware?", "Was schulden Käufer und Verkäufer?"],
          "„Ich kaufe diese Klingel für 6 €.“ „Einverstanden.“ Die Käuferin muss 6 € zahlen, der Verkäufer muss ihr eine mangelfreie Klingel übergeben und übereignen.",
          ["Zwei passende Erklärungen", "Pflicht des Käufers", "Pflicht des Verkäufers"],
        ),
        2: write(
          "Ein Händler bietet ein Rad für 180 € an. Die Kundin antwortet „für 160 € nehme ich es“. Was muss geschehen, damit ein Vertrag zu 160 € entsteht?",
          ["Vergleiche die Preise.", "Prüfe, wer das neue Angebot abgibt."],
          "Die Antwort ändert das Angebot und gilt als Ablehnung verbunden mit einem neuen Angebot. Der Händler muss dem Preis von 160 € zustimmen.",
          ["Abweichung erkannt", "Neues Angebot erkannt", "Passende Annahme beschrieben"],
        ),
      },
      lab: "vertrag",
    },
    {
      id: "besitz-eigentum",
      title: "Besitz, Eigentum und Erfüllung",
      intro: "Ein geliehenes Fahrrad kann bei dir stehen und jemand anderem gehören.",
      paragraphs: [
        "**Besitz** ist die tatsächliche Herrschaft über eine Sache (§ 854 BGB). **Eigentum** ist die rechtliche Zuordnung (§ 903 BGB). Beim Leihen kannst du Besitzer werden, während die Verleiherin Eigentümerin bleibt.",
        "Ein Kaufvertrag ist ein Verpflichtungsgeschäft. Wird ein gekauftes Rad später bei Abholung übergeben und sind sich beide über den Eigentumsübergang einig, wird das Rad in diesem einfachen Fall übereignet (§ 929 Satz 1 BGB). Die Zahlung erfüllt die Pflicht des Käufers. Beispiel: Am Montag bestellst du verbindlich ein Rad, am Mittwoch holst du es ab und bezahlst. Der Vertrag bindet bereits am Montag.",
      ],
      terms: [
        term("Verpflichtungsgeschäft", "Begründet Leistungspflichten."),
        term("Erfüllungsgeschäft", "Bewirkt die geschuldete Leistung, etwa die Übereignung."),
      ],
      visual: compare(
        "Ein Rad, zwei Fragen",
        "Besitz · Wer hat es tatsächlich?",
        "Eigentum · Wem gehört es rechtlich?",
      ),
      takeaway: "Prüfe Vertrag, Besitzwechsel und Eigentumswechsel getrennt.",
      quiz: check(
        "Wer hat ein geliehenes Rad während der Ausleihe in unmittelbarem Besitz?",
        "Die Person, die das Rad ausgeliehen hat und nutzt",
        ["Immer ausschließlich die Eigentümerin", "Beide werden automatisch Eigentümer"],
        "Ausleihen gibt der nutzenden Person die tatsächliche Herrschaft.",
      ),
      workshop: sort(
        "Pflicht oder Erfüllung?",
        "Ordne die Ereignisse aus einem Barkauf zu.",
        ["Verpflichtung", "Erfüllung"],
        [
          ["Wir werden uns über den Kauf des Rads einig.", 0, "Damit entstehen die Pflichten."],
          ["Der Händler übergibt und übereignet das Rad.", 1, "Damit erfüllt er die Lieferpflicht."],
          [
            "Die Kundin übergibt die vereinbarten Geldscheine zur Zahlung.",
            1,
            "Damit wird der Kaufpreis bezahlt.",
          ],
        ],
        "Ein Alltagskauf kann mehrere Rechtsgeschäfte enthalten.",
      ),
      casework: file(
        "Das reservierte Werkzeug",
        "Ein Laden nimmt Leos Angebot für eine Luftpumpe an. Leo holt sie erst morgen ab. Ein Ersatzwerkzeug leiht ihm seine Nachbarin.",
        [
          decide(
            "Was hat Leo am Abend an der Pumpe?",
            "Einen Anspruch aus dem Kaufvertrag",
            "Schon unmittelbaren Besitz",
            "Die Pumpe wurde noch nicht übergeben.",
          ),
          decide(
            "Wem gehört das geliehene Werkzeug weiterhin?",
            "Der Nachbarin",
            "Leo",
            "Die Leihe sieht keinen Eigentumsübergang vor.",
          ),
        ],
        "Der Anspruch auf eine Leistung und der Besitz einer Sache sind verschiedene Dinge.",
      ),
      tasks: {
        1: write(
          "Du kaufst morgens ein Buch und bekommst es abends. Erkläre beide Zeitpunkte aus rechtlicher Sicht.",
          ["Wann entstehen die Pflichten?", "Wann findet die Übergabe statt?"],
          "Morgens entstehen die Pflichten durch den Kaufvertrag. Abends wird das Buch übergeben und bei Einigung über den Eigentumsübergang übereignet.",
          ["Kaufvertrag benannt", "Zeitpunkte unterschieden", "Voraussetzung der Übereignung genannt"],
        ),
        2: write(
          "Eine Werkstatt hat dein Rad zur Reparatur. Wer hat währenddessen unmittelbaren Besitz und wer Eigentum? Begründe.",
          ["Wer kontrolliert gerade das Rad?", "Was wurde mit der Werkstatt vereinbart?"],
          "Die Werkstatt hat unmittelbaren Besitz, weil das Rad bei ihr steht. Das Eigentum bleibt bei mir, weil ich keiner Übereignung zugestimmt habe.",
          ["Besitz zugeordnet", "Eigentum zugeordnet", "Reparatur und Übereignung unterschieden"],
        ),
      },
    },
    {
      id: "geschaeftsfaehigkeit",
      title: "Kaufen als Minderjährige oder Minderjähriger",
      intro: "Ob ein Vertrag wirksam ist, hängt bei Jugendlichen auch von Zustimmung und Zahlung ab.",
      paragraphs: [
        "Kinder unter 7 Jahren sind geschäftsunfähig. Ihre Willenserklärungen sind nichtig. Von 7 bis einschließlich 17 Jahren ist man beschränkt geschäftsfähig. Ab 18 ist man im Regelfall voll geschäftsfähig.",
        "Ein lediglich rechtlich vorteilhaftes Geschäft kann ein beschränkt Geschäftsfähiger selbst wirksam abschließen. Beim Kauf entstehen Zahlungspflichten. Ohne vorherige Einwilligung hängt seine Wirksamkeit grundsätzlich von der späteren Genehmigung ab (§§ 107, 108 BGB). Beispiel: Bei 32 € auf Rechnung bleibt die Zahlung offen. Mit vorheriger Einwilligung kann der Kauf sofort wirksam sein.",
        "§ 110 BGB kann den Vertrag von Anfang an wirksam machen, sobald die eigene vertragsmäßige Leistung vollständig mit dafür oder zur freien Verfügung überlassenen Mitteln bewirkt ist. Die Zahlungsart ist dabei nicht ausschlaggebend. Eine Anzahlung reicht nicht.",
      ],
      terms: [
        term("Einwilligung", "Vorherige Zustimmung"),
        term("Genehmigung", "Nachträgliche Zustimmung"),
        term("Schwebend unwirksam", "Die ausstehende Genehmigung kann den Vertrag wirksam machen."),
      ],
      visual: sequence(
        "Prüfpfad für das Alter 7 bis 17",
        "Nur rechtlich vorteilhaft?",
        "Vorherige Einwilligung?",
        "Vollständig mit freigegebenen Mitteln bezahlt?",
        "Sonst Genehmigung prüfen",
      ),
      takeaway:
        "§ 110 BGB setzt die vollständige Leistung mit dafür oder frei überlassenen Mitteln voraus.",
      quiz: check(
        "Was reicht bei einem Kauf ohne Einwilligung für § 110 BGB aus?",
        "Vollständige Zahlung mit dafür oder frei überlassenen Mitteln",
        ["Eine Anzahlung aus Taschengeld", "Eine bloß angekündigte Zahlung"],
        "Eine Restschuld bedeutet, dass die eigene Leistung noch nicht vollständig erbracht ist.",
      ),
      workshop: sort(
        "Wirksam oder offen?",
        "Ordne neu geschlossene Verträge ohne vorherige Einwilligung ein.",
        ["Wirksam", "Schwebend unwirksam", "Nichtig"],
        [
          [
            "Mit 15 ein Heft vollständig vom frei verfügbaren Taschengeld bezahlt",
            0,
            "§ 110 BGB greift hier.",
          ],
          [
            "Mit 15 auf Rechnung bestellt, noch nicht bezahlt",
            1,
            "Hier kommt es auf eine Genehmigung an.",
          ],
          ["Mit 6 selbst einen Kaufvertrag erklärt", 2, "Die Willenserklärung ist nichtig."],
        ],
        "Alter, Zustimmung und Leistung sind getrennte Prüffragen.",
      ),
      casework: file(
        "Das Smartphone auf Rechnung",
        "Ein 15-Jähriger bestellt ohne Einwilligung ein Smartphone für 500 €. Er bezahlt nichts, eine Genehmigung liegt noch nicht vor.",
        [
          decide(
            "Ist der Kauf lediglich rechtlich vorteilhaft?",
            "Nein, er begründet eine Zahlungspflicht.",
            "Ja, das Smartphone hat einen Wert.",
            "Der rechtliche Vorteil bemisst sich nach Rechten und Pflichten.",
          ),
          decide(
            "Welcher Rechtszustand gilt vor der Genehmigung?",
            "Schwebend unwirksam",
            "Sofort wirksam",
            "Ohne vollständige Leistung greift § 110 BGB hier nicht.",
          ),
        ],
        "Die Genehmigung entscheidet über die Wirksamkeit dieses Vertrags.",
      ),
      tasks: {
        1: write(
          "Seda, 14, bezahlt 12 € für eine Pumpe vollständig mit frei verfügbarem Taschengeld. Prüfe, ob sie eine weitere Zustimmung braucht.",
          ["Bestimme die Altersstufe.", "Prüfe Mittel und vollständige Leistung."],
          "Seda ist beschränkt geschäftsfähig. Die 12 € stammen aus freigegebenen Mitteln und sind vollständig bezahlt. § 110 BGB macht den Vertrag auch ohne weitere Zustimmung wirksam.",
          ["Altersstufe", "Herkunft der Mittel", "Ergebnis mit § 110 BGB"],
        ),
        2: write(
          "Sami, 16, bezahlt von 60 € erst 20 € mit freigegebenem Geld. Es gibt keine Einwilligung. Was ändert eine spätere Genehmigung?",
          ["Prüfe die Restschuld.", "Unterscheide vorher und nachher."],
          "40 € sind noch offen, also liegt zunächst kein Fall des § 110 BGB vor. Der Vertrag ist schwebend unwirksam. Durch die Genehmigung wird er wirksam.",
          ["Restschuld", "Rechtszustand vor Genehmigung", "Wirkung der Genehmigung"],
        ),
      },
      lab: "minderjaehrig",
    },
    {
      id: "sachmangel",
      title: "Sachmangel und Nacherfüllung",
      intro: "Was kannst du verlangen, wenn die neue Luftpumpe undicht ist?",
      paragraphs: [
        "Ein **Sachmangel** liegt etwa vor, wenn die Ware die vereinbarte oder übliche Funktion nicht erfüllt. Gesetzliche Mängelrechte richten sich gegen den Verkäufer. Beim Verbrauchsgüterkauf kauft ein Verbraucher eine Ware von einem Unternehmer.",
        "Bei einem behebbaren Mangel steht zunächst die **Nacherfüllung** im Vordergrund. Du kannst grundsätzlich Reparatur oder mangelfreie Ersatzlieferung wählen. Der Verkäufer darf die gewählte Art unter gesetzlichen Voraussetzungen verweigern, etwa bei unverhältnismäßigen Kosten. Er trägt die erforderlichen Nacherfüllungskosten (§ 439 BGB).",
        "Beispiel: Deine neue Pumpe verliert beim ersten Aufpumpen Luft. Melde dem Geschäft den Defekt und verlange eine funktionierende Ersatzpumpe. Ist die Nacherfüllung etwa trotz angemessener Zeit nach der Meldung ausgeblieben, kommen unter weiteren Voraussetzungen Minderung, Rücktritt oder Schadensersatz in Betracht (§§ 437, 475d BGB). Bei einem unerheblichen Mangel ist der Rücktritt grundsätzlich ausgeschlossen.",
      ],
      terms: [
        term("Nachbesserung", "Der Verkäufer behebt den Mangel."),
        term("Nachlieferung", "Der Verkäufer liefert eine mangelfreie Sache."),
        term("Minderung", "Der Kaufpreis wird herabgesetzt."),
      ],
      visual: sequence(
        "Vom Defekt zur möglichen Lösung",
        "Sachmangel feststellen",
        "Verkäufer informieren",
        "Nacherfüllung verlangen",
        "Bei Vorliegen der Voraussetzungen weitere Rechte prüfen",
      ),
      takeaway: "Beschreibe den Mangel konkret und verlange zuerst eine passende Nacherfüllung.",
      quiz: check(
        "Welches Recht steht bei einem behebbaren Sachmangel zunächst im Vordergrund?",
        "Nacherfüllung",
        ["Sofortige Rückzahlung in jedem Fall", "Widerruf auch beim Privatkauf"],
        "Reparatur und Ersatzlieferung sind Formen der gesetzlichen Nacherfüllung.",
      ),
      workshop: sort(
        "Welche Lösung ist gemeint?",
        "Ordne die Reaktionen auf den Mangel zu.",
        ["Nachbesserung", "Nachlieferung", "Minderung"],
        [
          ["Der Händler tauscht das defekte Ventil.", 0, "Er repariert die Pumpe."],
          ["Der Händler liefert eine andere, mangelfreie Pumpe.", 1, "Er liefert Ersatz."],
          [
            "Die Kundin behält die Pumpe und der Preis wird herabgesetzt.",
            2,
            "Der Preis sinkt, die Ware bleibt bei der Kundin.",
          ],
        ],
        "Reparieren und ersetzen sind zwei Arten der Nacherfüllung.",
      ),
      casework: file(
        "Die schief sitzende Klingel",
        "Eine neue Klingel lässt sich wegen einer verbogenen Halterung nicht befestigen. Der Laden kann die Halterung austauschen.",
        [
          decide(
            "Ist die fehlende Montierbarkeit ein Hinweis auf einen Mangel?",
            "Ja, die Klingel lässt sich nicht wie vorgesehen nutzen.",
            "Nein, der Klang ist entscheidend.",
            "Die Nutzung setzt eine montierbare Halterung voraus.",
          ),
          decide(
            "An wen richtet die Käuferin das Verlangen nach Reparatur?",
            "An den Verkäufer",
            "Zwingend an den Hersteller",
            "Der Kaufvertrag wurde mit dem Verkäufer geschlossen.",
          ),
        ],
        "Die Käuferin kann den Fehler sachlich beschreiben und Reparatur als Nacherfüllung verlangen.",
      ),
      tasks: {
        1: write(
          "Schreib eine kurze Nachricht zu einer am Montag gekauften Lampe, deren Schalter klemmt. Verlange Reparatur.",
          ["Nenne Kauf und Fehler.", "Formuliere die gewünschte Lösung."],
          "Guten Tag, bei der am Montag bei Ihnen gekauften Lampe klemmt der Schalter. Ich bitte um Reparatur als Nacherfüllung. Wann kann ich die Lampe vorbeibringen?",
          ["Kauf erkennbar", "Fehler konkret", "Reparatur verlangt"],
        ),
        2: write(
          "Ein Rucksack hat einen reparierbaren Nahtfehler. Der Verkäufer wurde informiert und bessert auch nach angemessener Zeit nicht nach. Erkläre den Unterschied zwischen Rücktritt und Minderung und nenne eine Grenze des Rücktritts.",
          ["Was passiert jeweils mit Ware und Geld?", "Prüfe die Erheblichkeit."],
          "Bei der Minderung behält die Kundin den Rucksack zu einem herabgesetzten Preis. Ein wirksamer Rücktritt führt zur Rückabwicklung. Ein unerheblicher Mangel schließt den Rücktritt grundsätzlich aus.",
          ["Minderung erklärt", "Rücktritt erklärt", "Grenze genannt"],
        ),
      },
    },
    {
      id: "widerruf-beweislast",
      title: "Widerruf und Beweislastumkehr",
      intro:
        "Eine mangelfreie Onlinebestellung widerrufen oder einen Defekt reklamieren sind zwei unterschiedliche Wege.",
      paragraphs: [
        "Bei typischen Onlinekäufen von einem Unternehmen haben Verbraucher grundsätzlich ein **Widerrufsrecht**. Bei einem normalen Warenkauf läuft die Frist bei ordnungsgemäßer Information regelmäßig 14 Tage ab Erhalt (§§ 312g, 355 und 356 BGB). Es gibt Ausnahmen, beispielsweise bei eindeutig personalisierter Ware. Bei einem Kauf im Laden gibt es wegen bloßen Nichtgefallens meist nur einen freiwillig angebotenen Umtausch.",
        "Bei einem gewöhnlichen Verbrauchsgüterkauf wird bei einem innerhalb eines Jahres ab Gefahrübergang (hier: Übergabe) sichtbaren Mangel grundsätzlich vermutet, dass die Ware schon bei Übergabe mangelhaft war (§ 477 BGB). Der Käufer muss das Auftreten des Mangels darlegen. Der Verkäufer kann die Vermutung widerlegen. Die Vermutung gilt nicht, wenn sie mit der Art der Ware oder des Mangels unvereinbar ist.",
        "Beispiel: Eine unbeschädigte Standardklingel aus dem Onlinehandel gefällt dir nach fünf Tagen nicht: Prüfe Widerruf. Bricht eine bei Übergabe äußerlich intakte neue Klingel im vierten Monat ohne ersichtliche äußere Einwirkung, geht es um Mängelrechte und die Vermutung nach § 477 BGB.",
      ],
      terms: [
        term(
          "Widerruf",
          "Erklärung, mit der man sich im Rahmen eines Widerrufsrechts vom Vertrag löst.",
        ),
        term("Beweislastumkehr", "Im Modellfall wird der Mangel bereits bei Übergabe vermutet."),
      ],
      visual: compare(
        "Zwei verschiedene Fragen",
        "Widerruf · Willst du dich vom gewöhnlichen Onlinekauf lösen?",
        "Mängelrecht · Weicht die Ware von ihrer geschuldeten Beschaffenheit ab?",
      ),
      takeaway:
        "Die Widerrufsfrist und die Zeitspanne der Beweislastumkehr beantworten unterschiedliche Fragen.",
      quiz: check(
        "Was wird unter den Voraussetzungen von § 477 BGB bei einem im vierten Monat sichtbaren Mangel vermutet?",
        "Die Ware war schon bei Übergabe mangelhaft.",
        [
          "Der Kauf kann stets ohne Grund widerrufen werden.",
          "Jeder Schaden nach Übergabe wurde vom Händler verursacht.",
        ],
        "Vermutet wird der Zustand bei Übergabe, nicht die Ursache jedes späteren Schadens.",
      ),
      workshop: sort(
        "Welcher Weg passt?",
        "Ordne die Situationen dem zuerst zu prüfenden Weg zu.",
        ["Widerruf", "Mängelrechte", "Kulanz"],
        [
          [
            "Mangelfreie Standardware aus einem Onlineshop gefällt nach fünf Tagen nicht.",
            0,
            "Prüfe das Widerrufsrecht beim Fernabsatz.",
          ],
          [
            "Ein Laden verkauft eine neue Trinkflasche mit undichtem Deckel.",
            1,
            "Der Defekt ist Anlass zur Reklamation.",
          ],
          [
            "Mangelfreie Ware aus dem Laden gefällt zu Hause nicht.",
            2,
            "Ein freiwilliger Umtausch hängt vom Angebot des Händlers ab.",
          ],
        ],
        "Kaufweg und Zustand der Ware sind getrennt zu prüfen.",
      ),
      casework: file(
        "Zwei Lieferungen",
        "Anton erhält eine mangelfreie Standardjacke vom Onlineshop. Fünf Tage später möchte er eine andere Farbe. Bei seiner anderen Bestellung klemmt ein Schloss nach drei Monaten ohne erkennbare äußere Einwirkung.",
        [
          decide(
            "Was passt zur Jacke?",
            "Widerruf prüfen",
            "Nacherfüllung wegen eines Mangels verlangen",
            "Eine andere Wunschfarbe macht die korrekt gelieferte Jacke nicht mangelhaft.",
          ),
          decide(
            "Wobei hilft § 477 BGB beim Schloss?",
            "Beim Zeitpunkt des Mangels im gewöhnlichen Fall",
            "Er verlängert pauschal die Widerrufsfrist.",
            "Die Norm betrifft die Vermutung zum Zustand bei Übergabe.",
          ),
        ],
        "Ein Kauf kann je nach Voraussetzungen verschiedene Verbraucherrechte auslösen.",
      ),
      tasks: {
        1: write(
          "Eine Standardpumpe kommt am Dienstag aus einem Onlineshop. Du möchtest sie am Freitag allein wegen der Farbe zurückgeben. Welchen Weg prüfst du?",
          ["Liegt ein Defekt vor?", "Wie wurde gekauft?"],
          "Es geht um den Widerruf eines gewöhnlichen Fernabsatzkaufs. Die Ware kam erst vor drei Tagen an und die Farbe entspricht der Bestellung. Bei ordnungsgemäßer Belehrung liegt Freitag innerhalb der regulären 14 Tage.",
          ["Kein Sachmangel behauptet", "Fernabsatz erkannt", "Zeit eingeordnet"],
        ),
        2: write(
          "Eine Lampe aus dem Laden hat nach zehn Monaten einen Wackelkontakt. Der Händler behauptet ohne Nachweis, er sei erst später entstanden. Erkläre, was die gesetzliche Vermutung leistet.",
          ["Ist es ein Verbrauchsgüterkauf?", "Wann zeigte sich der Fehler?"],
          "Ist es ein gewöhnlicher Verbrauchsgüterkauf und greift keine Ausnahme, wird beim innerhalb eines Jahres sichtbaren Mangel vermutet, dass die Lampe schon bei Übergabe mangelhaft war. Der Händler kann dies widerlegen.",
          ["Kaufart geprüft", "Jahresgrenze angewandt", "Widerlegbarkeit erläutert"],
        ),
      },
      lab: "kaufschutz",
    },
    {
      id: "rechtsnorm",
      title: "Rechtsnormen prüfen und Rechtsfunktionen erklären",
      intro: "Löse einen Fall, indem du Gesetz und Tatsachen Schritt für Schritt vergleichst.",
      paragraphs: [
        "Eine Rechtsnorm verbindet **Tatbestandsmerkmale** mit einer **Rechtsfolge**. Im Fall prüfst du jedes Merkmal anhand der Tatsachen. Beispiel zu § 110 BGB: Mayra ist 15, hat 14 € zur freien Verfügung und bezahlt damit das ganze Schloss. Damit sind Alter, Mittel und vollständige Leistung im vereinfachten Fall geprüft. Rechtsfolge: Der Vertrag ist von Anfang an wirksam.",
        "Recht erfüllt mehrere Funktionen. Es ordnet das Zusammenleben durch verlässliche Regeln, schützt etwa Minderjährige vor überfordernden Verpflichtungen und ermöglicht friedliche Konfliktlösung durch durchsetzbare Ansprüche. Gewährleistungsregeln verteilen Aufgaben und Risiken zwischen Käufer und Verkäufer.",
      ],
      terms: [
        term("Tatbestand", "Voraussetzungen, die bei Anwendung der Norm erfüllt sein müssen."),
        term("Rechtsfolge", "Das Ergebnis, das die Norm an ihre Voraussetzungen knüpft."),
      ],
      visual: sequence(
        "Vom Gesetz zum Ergebnis",
        "Rechtsfrage stellen",
        "Merkmale aus der Norm entnehmen",
        "Merkmale mit dem Sachverhalt vergleichen",
        "Rechtsfolge oder fehlende Voraussetzung nennen",
      ),
      takeaway: "Begründe das Ergebnis mit den konkreten Tatsachen zu jedem Merkmal.",
      quiz: check(
        "Was ist bei § 110 BGB die Rechtsfolge?",
        "Der Vertrag gilt als von Anfang an wirksam.",
        ["Der Schüler ist 15 Jahre alt.", "Das Geld wurde zur freien Verfügung überlassen."],
        "Alter und Mittel prüfst du als Voraussetzungen des Ergebnisses.",
      ),
      workshop: timeline("Den Fall aufbauen", [
        ["Frage: Ist der Kauf wirksam?", "Die Rechtsfrage legt das Ziel der Prüfung fest."],
        ["Merkmale der passenden Norm herausarbeiten", "Die Norm gibt die Prüfbausteine vor."],
        ["Tatsachen mit jedem Merkmal vergleichen", "Hier begründest du die Anwendung."],
        ["Rechtsfolge oder Hindernis nennen", "Die Schlussfolgerung stützt sich auf deine Prüfung."],
      ]),
      casework: file(
        "Geplante Monatsraten",
        "Die 15-jährige Eli will ohne Einwilligung ein Rad in sechs Monatsraten bezahlen. Die erste Rate kommt aus frei verfügbarem Geld.",
        [
          decide(
            "Welches Merkmal von § 110 BGB fehlt?",
            "Vollständige Bewirkung der Leistung",
            "Das Alter von mindestens 7 Jahren",
            "Nur eine Rate ist bezahlt.",
          ),
          decide(
            "Was zeigt die Regel hier?",
            "Sie schützt vor offenen Verpflichtungen.",
            "Sie soll Minderjährigen sämtliche Käufe verbieten.",
            "Die Regel lässt erfüllte Käufe unter bestimmten Bedingungen zu.",
          ),
        ],
        "Ein fehlendes Tatbestandsmerkmal reicht, damit die Rechtsfolge dieser Norm hier ausbleibt.",
      ),
      tasks: {
        1: write(
          "Prüfe die drei Merkmale für einen 13-jährigen Käufer, der ein Heft vollständig vom frei verfügbaren Geld bezahlt.",
          ["Alter, Mittel, Leistung", "Schließe mit einem Ergebnis."],
          "Er ist beschränkt geschäftsfähig. Das Geld ist frei überlassen und der Preis vollständig bezahlt. Der Vertrag gilt im Beispiel nach § 110 BGB als von Anfang an wirksam.",
          ["Altersmerkmal", "Mittel und Leistung", "Rechtsfolge"],
        ),
        2: write(
          "Erkläre an einer defekten Pumpe, wie ein gesetzliches Nacherfüllungsrecht zugleich Rechtssicherheit und Konfliktlösung unterstützt.",
          ["Wer ist Ansprechpartner?", "Welche Schritte sind für beide Seiten vorhersehbar?"],
          "Die Käuferin weiß, dass sie sich an den Verkäufer wenden und Reparatur oder Ersatz verlangen kann. Der Verkäufer kann den Mangel beheben. Die klaren Rechte geben beiden Seiten einen geordneten Weg, den Streit zu lösen.",
          ["Sachverhalt genutzt", "Rechtssicherheit erklärt", "Konfliktlösung erklärt"],
        ),
      },
    },
  ],
);
