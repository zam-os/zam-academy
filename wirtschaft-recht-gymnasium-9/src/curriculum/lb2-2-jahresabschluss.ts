import { check, compare, decide, file, sequence, sort, term, unit, write } from "./lesson-parts";

export const ABSCHLUSS = unit(
  "2.2",
  3,
  ["hgb"],
  [
    {
      id: "bilanzaufbau",
      title: "Eine Bilanz aufbauen",
      intro: "In der Bilanz siehst du, was Radklar hat und wie es finanziert ist.",
      paragraphs: [
        "Die Bilanz zeigt die Lage **an einem Stichtag**. Auf der Aktivseite steht die Mittelverwendung. Das Anlagevermögen dient längerfristig, das Umlaufvermögen wird beispielsweise verbraucht oder ist kurzfristig verfügbar. Im vereinfachten Aufbau ordnest du von schwerer zu leichter liquidierbar, etwa Werkzeuge, Vorräte, Bankguthaben.",
        "Auf der Passivseite steht die Mittelherkunft. Eigenkapital und danach länger- und kurzfristiges Fremdkapital zeigen die Finanzierung nach zunehmender Fälligkeit. Beide Bilanzseiten haben dieselbe Summe.",
        "Beispiel: Werkzeuge 600 €, Material 150 € und Bankguthaben 250 € ergeben 1 000 € Aktiva. Bei einem Darlehen von 400 € stehen auf der Passivseite 600 € Eigenkapital und 400 € Fremdkapital.",
      ],
      terms: [
        term("Aktiva", "Vermögen und damit Verwendung der Mittel."),
        term("Passiva", "Eigenkapital und Fremdkapital als Herkunft der Mittel."),
        term("Eigenkapital", "Im Modell das Vermögen abzüglich der Schulden."),
      ],
      visual: compare(
        "Radklar am Stichtag",
        "Aktiva · 600 € Werkzeuge + 150 € Vorräte + 250 € Bank",
        "Passiva · 600 € Eigenkapital + 400 € Darlehen",
      ),
      takeaway:
        "Aktiva und Passiva zeigen dieselben Mittel aus zwei Blickwinkeln und haben die gleiche Summe.",
      quiz: check(
        "Wohin gehört ein Bankguthaben?",
        "Ins Umlaufvermögen auf der Aktivseite",
        ["Ins Eigenkapital auf der Passivseite", "Als langfristiges Darlehen zu den Passiva"],
        "Das Guthaben ist ein verfügbarer Vermögenswert.",
      ),
      workshop: sort(
        "Vier Felder der Bilanz",
        "Ordne die Posten der Werkstatt zu.",
        ["Anlagevermögen", "Umlaufvermögen", "Eigenkapital", "Fremdkapital"],
        [
          ["Langfristig genutztes Werkzeug", 0, "Das Werkzeug bleibt länger im Betrieb."],
          ["Schläuche auf Lager", 1, "Sie sollen verbraucht oder verkauft werden."],
          [
            "Rechnerischer Überschuss des Vermögens über die Schulden",
            2,
            "Das ist das Eigenkapital im vereinfachten Modell.",
          ],
          ["Darlehen mit fünf Jahren Laufzeit", 3, "Es besteht eine Rückzahlungspflicht."],
        ],
        "Eigen- und Fremdkapital finanzieren zusammen die Aktiva.",
      ),
      casework: file(
        "Werkzeuge und Vorräte",
        "Radklar besitzt Geräte für 500 €, Vorräte für 160 € und Bankguthaben von 240 €. Die Darlehensschuld beträgt 300 €.",
        [
          decide(
            "Wie hoch ist das Umlaufvermögen?",
            "400 €",
            "900 €",
            "160 € Vorräte plus 240 € Bankguthaben.",
          ),
          decide(
            "Wie hoch ist das Eigenkapital?",
            "600 €",
            "300 €",
            "900 € Vermögen minus 300 € Darlehen.",
          ),
        ],
        "Auf beiden Seiten stehen 900 €, jeweils unterschiedlich gegliedert.",
      ),
      tasks: {
        1: write(
          "Erstelle die Bilanz zu 500 € Werkzeug, 100 € Vorrat, 200 € Bank und 300 € Darlehen.",
          ["Ordne zuerst die Aktiva.", "Ermittle die fehlenden Passiva."],
          "Aktiva: Werkzeug 500 €, Vorrat 100 €, Bank 200 €. Passiva: Eigenkapital 500 €, Darlehen 300 €. Beide Summen sind 800 €.",
          ["Aktiva richtig gegliedert", "Eigenkapital berechnet", "Gleiche Bilanzsummen"],
        ),
        2: write(
          "Eine Werkstatt hat bei gleicher Bilanzsumme wie Radklar 100 € mehr langfristige Schulden und 100 € weniger Eigenkapital. Erkläre, was sich sicher ändert und was du über die Bank weißt.",
          ["Betrachte beide Bilanzseiten.", "Kannst du aus der Passivseite das Bankguthaben ablesen?"],
          "Die Finanzierung enthält mehr langfristiges Fremdkapital und weniger Eigenkapital. Aus diesen Angaben allein ergibt sich keine Änderung des Bankguthabens.",
          ["Finanzierung geändert", "Bilanzsumme gleich", "Keine unbegründete Guthabenaussage"],
        ),
      },
      lab: "bilanz",
      labGoals: ["verlaengerung"],
      practice: "bilanz",
    },
    {
      id: "bilanzveraenderungen",
      title: "Vier Bilanzveränderungen unterscheiden",
      intro: "Wechsle Geschäftsvorfälle und beobachte, welche Bilanzseiten sich bewegen.",
      paragraphs: [
        "Betrachte zunächst erfolgsneutrale Vorgänge. Beim **Aktivtausch** wächst ein Aktivposten, ein anderer schrumpft um denselben Betrag. Beim **Passivtausch** betrifft das zwei Passivposten. Bei der **Bilanzverlängerung** steigen Aktiv- und Passivseite gleich stark. Bei der **Bilanzverkürzung** sinken beide gleich stark.",
        "Beispiel: Werkzeug für 100 € per Banküberweisung kaufen ist ein Aktivtausch. Eine kurzfristige Lieferantenschuld in ein langfristiges Darlehen umwandeln ist ein Passivtausch. Eine Darlehensauszahlung aufs Konto verlängert die Bilanz. Die Tilgung per Bank verkürzt sie. Wir betrachten jeden Vorgang für sich und lassen Zinsen und Steuern in diesen Beispielen weg.",
      ],
      terms: [
        term(
          "Bilanzsumme",
          "Summe einer Bilanzseite. Sie ändert sich bei der Verlängerung und Verkürzung.",
        ),
        term("Tilgung", "Rückzahlung des geschuldeten Kreditbetrags."),
      ],
      visual: compare(
        "Wirkung auf die Summen",
        "Tausch · innerhalb einer Seite, Summen bleiben gleich",
        "Verlängerung · beide Summen steigen",
        "Verkürzung · beide Summen sinken",
      ),
      takeaway: "Bestimme beide betroffenen Posten und ihre Änderungsrichtung.",
      quiz: check(
        "Welche Veränderung bewirkt die Auszahlung eines neuen Darlehens aufs Bankkonto?",
        "Bilanzverlängerung",
        ["Aktivtausch", "Bilanzverkürzung"],
        "Bankguthaben und Darlehensschuld nehmen zu.",
      ),
      workshop: sort(
        "Vier Vorgänge, vier Muster",
        "Wähle die Veränderungsart.",
        ["Aktivtausch", "Passivtausch", "Verlängerung", "Verkürzung"],
        [
          ["Werkzeug wird sofort per Bank bezahlt.", 0, "Werkzeug steigt und Bank sinkt."],
          [
            "Lieferantenschuld wird in Darlehensschuld umgewandelt.",
            1,
            "Eine Schuld ersetzt die andere.",
          ],
          ["Ein Darlehen wird auf das Bankkonto ausgezahlt.", 2, "Bankguthaben und Schuld steigen."],
          [
            "Ein Darlehen wird über das Bankkonto teilweise getilgt.",
            3,
            "Bankguthaben und Schuld sinken.",
          ],
        ],
        "Vom Kontonamen allein kannst du die Veränderungsart nicht ablesen.",
      ),
      casework: file(
        "Geld aufs Konto und wieder zurück",
        "Die Werkstatt bekommt 200 € Kredit aufs Bankkonto. Später tilgt sie 50 € ohne Zinsen.",
        [
          decide(
            "Wie verändert die Auszahlung die Bilanzsumme?",
            "Sie steigt um 200 €.",
            "Sie bleibt unverändert.",
            "Bank und Fremdkapital steigen um 200 €.",
          ),
          decide(
            "Wie verändert die Tilgung die Summe gegenüber dem Zustand direkt davor?",
            "Sie sinkt um 50 €.",
            "Sie sinkt um 100 €.",
            "Jede Seite sinkt um 50 €. Bilanzsumme ist die Summe einer Seite.",
          ),
        ],
        "Insgesamt ergibt sich gegenüber dem Ausgangspunkt eine Erhöhung um 150 €.",
      ),
      tasks: {
        1: write(
          "Ordne Werkzeugkauf per Bank und Darlehenstilgung per Bank ein. Nenne in jedem Fall die zwei Posten.",
          ["Welche Seite hat das Guthaben?", "Wo stehen Werkzeug und Darlehen?"],
          "Werkzeugkauf: Werkzeug steigt, Bank sinkt, also Aktivtausch. Tilgung: Darlehen und Bank sinken, also Bilanzverkürzung.",
          ["Zwei Posten je Vorgang", "Richtungen richtig", "Arten richtig"],
        ),
        2: write(
          "Die Werkstatt kauft Werkzeug für 200 € auf Rechnung. Ein paar Tage später bezahlt sie per Bank. Erkläre die zwei Bilanzänderungen und den Endzustand.",
          ["Prüfe Kauf und Zahlung getrennt.", "Welche zwei Aktivposten bleiben verändert?"],
          "Beim Kauf entstehen Werkzeugzugang und Verbindlichkeit, die Bilanz verlängert sich. Bei Zahlung sinken Bank und Verbindlichkeit, sie verkürzt sich. Insgesamt sind Werkzeug 200 € höher und Bank 200 € niedriger, bei gleicher Bilanzsumme wie am Anfang.",
          ["Verlängerung begründet", "Verkürzung begründet", "Endzustand richtig"],
        ),
      },
      lab: "bilanz",
      labGoals: ["aktivtausch", "passivtausch", "verkuerzung"],
    },
    {
      id: "bestandskonten",
      title: "Bestandskonten und Buchungssätze",
      intro: "Bilde eine Bilanzänderung mit zwei Konten ab.",
      paragraphs: [
        "Bestandskonten übernehmen einzelne Bilanzposten. Die linke Kontoseite heißt **Soll**, die rechte **Haben**. Aktivkonten haben ihren Anfangsbestand und Zugänge im Soll, Abgänge im Haben. Bei Passivkonten stehen Anfangsbestand und Zugänge im Haben, Abgänge im Soll.",
        "Ein einfacher Buchungssatz lautet **Soll an Haben**. Beispiel ohne Umsatzsteuer: Radklar erhält 300 € Darlehen aufs Bankkonto. Das Aktivkonto Bank steigt im Soll, das Passivkonto Darlehen im Haben. Buchung: Bank an Darlehen 300 €. Bei jeder Buchung sind die Summen im Soll und Haben gleich.",
      ],
      terms: [
        term("Bestandskonto", "Konto für einen Posten der Bilanz."),
        term("Buchungssatz", "Buchungsanweisung mit Sollkonto, Habenkonto und Betrag."),
      ],
      visual: compare(
        "T-Konten im Überblick",
        "Aktivkonto · Zugang im Soll | Abgang im Haben",
        "Passivkonto · Abgang im Soll | Zugang im Haben",
      ),
      takeaway: "Entscheide pro Konto zuerst über die Kontoart und dann über Zu- oder Abgang.",
      quiz: check(
        "Auf welcher Seite buchst du einen Zugang des Passivkontos Darlehen?",
        "Im Haben",
        ["Im Soll", "Abwechselnd im Soll und Haben"],
        "Der Zugang wird auf der Bestandsseite des Passivkontos gebucht.",
      ),
      workshop: sort(
        "Soll oder Haben?",
        "Ordne den betroffenen Kontoeintrag zu.",
        ["Soll", "Haben"],
        [
          ["Zugang auf dem Aktivkonto Bank", 0, "Das Bankguthaben steigt im Soll."],
          ["Abgang auf dem Aktivkonto Werkzeug", 1, "Der Aktivabgang steht im Haben."],
          ["Zugang beim Passivkonto Darlehen", 1, "Die Schuld steigt im Haben."],
          ["Abgang beim Passivkonto Darlehen", 0, "Die Schuld sinkt im Soll."],
        ],
        "Soll und Haben bezeichnen Seiten, keine allgemeinen Plus- und Minuszeichen.",
      ),
      casework: file(
        "Kreditrate ohne Zinsanteil",
        "Radklar tilgt 80 € des Darlehens per Bank.",
        [
          decide(
            "Wo buchst du die Abnahme der Darlehensschuld?",
            "Im Soll des Darlehenskontos",
            "Im Haben des Darlehenskontos",
            "Darlehen ist ein Passivkonto und nimmt ab.",
          ),
          decide(
            "Wie lautet daraus der Buchungssatz?",
            "Darlehen an Bank 80 €",
            "Bank an Darlehen 80 €",
            "Das Sollkonto steht zuerst, die Bankabnahme im Haben folgt.",
          ),
        ],
        "Buchung und Bilanzverkürzung beschreiben denselben Geschäftsvorfall.",
      ),
      tasks: {
        1: write(
          "Ein Betrieb kauft einen Montageständer für 120 € und zahlt per Bank. Formuliere den Buchungssatz.",
          ["Nenne die beiden Aktivkonten.", "Welches Konto steigt?"],
          "Werkzeuge an Bank 120 €. Werkzeuge steigen im Soll, Bank sinkt im Haben.",
          ["Konten richtig", "Richtungen richtig", "Buchungssatz richtig"],
        ),
        2: write(
          "Ein Betrieb begleicht 90 € Lieferantenschuld per Bank. Leite den Buchungssatz ab und nenne die Bilanzänderung.",
          ["Welches Passivkonto sinkt?", "Was passiert mit den Bilanzsummen?"],
          "Verbindlichkeiten an Bank 90 €. Die Schuld sinkt im Soll, die Bank sinkt im Haben. Beide Bilanzseiten sinken um 90 €, also Bilanzverkürzung.",
          ["Soll und Haben hergeleitet", "Buchungssatz", "Bilanzänderung"],
        ),
      },
    },
    {
      id: "erfolgskonten",
      title: "Erfolgskonten und Eigenkapital",
      intro: "Unterscheide Zahlung, Aufwand und Ertrag anhand der Vorgänge bei Radklar.",
      paragraphs: [
        "**Erträge** erhöhen und **Aufwendungen** senken über das Ergebnis das Eigenkapital. Erfolgskonten sind deshalb Unterkonten des Eigenkapitals. Aufwandszugänge buchst du im Soll, Ertragszugänge im Haben. Typische Aufwendungen sind Materialverbrauch, Personalaufwand und Abschreibungen. Umsatzerlöse entstehen etwa aus ausgeführten Reparaturen.",
        "Beispiel: Radklar repariert ein Rad für 30 € auf Rechnung. Im vereinfachten Modell ohne Umsatzsteuer lautet die Buchung Forderungen an Umsatzerlöse 30 €. Der Erfolg steigt schon bei der Leistung. Zahlt der Kunde später, lautet die Buchung Bank an Forderungen 30 €. Jetzt fließt Geld zu, ohne einen zweiten Ertrag auszulösen.",
        "Eine Abschreibung verteilt im Modell den Wertverlust eines Werkzeugs auf die Nutzungsjahre. Kostet es 600 € und wird bei angenommenem Restwert von 0 € drei Jahre gleichmäßig abgeschrieben, entstehen 200 € Aufwand pro Jahr ohne erneute Auszahlung.",
      ],
      terms: [
        term("Aufwand", "Werteverzehr einer Periode."),
        term("Ertrag", "Wertzuwachs einer Periode, der den Erfolg erhöht."),
        term("Abschreibung", "Erfassung einer Wertminderung als Aufwand."),
      ],
      visual: compare(
        "Wirkung auf das Eigenkapital",
        "Aufwand im Soll · Ergebnis und Eigenkapital sinken",
        "Ertrag im Haben · Ergebnis und Eigenkapital steigen",
      ),
      takeaway: "Aufwand und Ertrag können in einer anderen Periode als die Zahlung entstehen.",
      quiz: check(
        "Was ist die Folge eines Materialverbrauchs aus dem Lager?",
        "Aufwand und ein geringeres Ergebnis",
        ["Ein zusätzlicher Umsatzerlös", "Immer eine erneute Überweisung"],
        "Das Material wird verbraucht, eine Zahlung ist für diesen Vorgang nicht nötig.",
      ),
      workshop: sort(
        "Ertrag, Aufwand oder erfolgsneutral?",
        "Ordne die Geschäftsvorfälle zu.",
        ["Ertrag", "Aufwand", "Erfolgsneutral"],
        [
          ["Eine erbrachte Reparatur wird bar bezahlt.", 0, "Die Leistung erzeugt Umsatzerlöse."],
          ["Schläuche werden aus dem Vorrat verbraucht.", 1, "Materialverbrauch mindert den Erfolg."],
          ["Die Bank zahlt ein Darlehen aus.", 2, "Bankguthaben und Schuld steigen gleich stark."],
          [
            "Ein Montageständer wird abgeschrieben.",
            1,
            "Er verliert Buchwert und erzeugt Abschreibungsaufwand.",
          ],
        ],
        "Zahlungsfluss und Erfolg können unterschiedliche Vorzeichen und Zeitpunkte haben.",
      ),
      casework: file(
        "Kurzer Auftrag, spätes Geld",
        "Radklar erledigt eine Reparatur für 50 € auf Rechnung. Am nächsten Tag geht die Zahlung ein.",
        [
          decide(
            "Wann erfasst der Betrieb den Umsatzerlös?",
            "Bei erbrachter Reparatur auf Rechnung",
            "Erst beim späteren Geldzufluss",
            "Mit der Leistung entsteht die Forderung und zugleich der Ertrag.",
          ),
          decide(
            "Was ändert die Zahlung direkt?",
            "Bank steigt, Forderung sinkt.",
            "Umsatz und Forderung steigen erneut.",
            "Die Zahlung gleicht die Forderung aus.",
          ),
        ],
        "Die Reparatur erhöht den Erfolg einmal, die Zahlung erfüllt die Forderung.",
      ),
      tasks: {
        1: write(
          "Ordne 35 € gezahlten Lohn, 20 € Barerlös aus Reparatur und 100 € ausgezahlten Kredit ein.",
          ["Suche Werteverzehr und Leistungserlöse.", "Welche Zahlung erzeugt eine Schuld?"],
          "Lohn ist Aufwand. Die bezahlte Reparatur ist Ertrag. Der Kredit ist erfolgsneutral.",
          ["Lohn zugeordnet", "Erlös zugeordnet", "Kredit zugeordnet"],
        ),
        2: write(
          "Ein Werkzeug kostet 900 € und wird im Modell drei Jahre linear auf 0 € abgeschrieben. Erkläre die Wirkung im ersten Jahr auf Ergebnis und Bank.",
          ["Teile die Kosten durch drei.", "Ist Abschreibung eine Zahlung?"],
          "300 € Abschreibung senken das Ergebnis und damit das Eigenkapital. Die Abschreibungsbuchung selbst ändert das Bankguthaben nicht. Die Anschaffung kann zuvor zur Zahlung geführt haben.",
          ["300 € berechnet", "Erfolgswirkung richtig", "Zahlung und Abschreibung unterschieden"],
        ),
      },
    },
    {
      id: "guv-ergebnis",
      title: "Gewinn und Verlust ermitteln",
      intro: "Rechne aus, wie erfolgreich Radklar in einem Zeitraum war.",
      paragraphs: [
        "Die **Gewinn- und Verlustrechnung** (GuV) stellt die Erträge und Aufwendungen **eines Zeitraums** gegenüber. Ertrag minus Aufwand ergibt Gewinn, falls der Betrag positiv ist, sonst bei negativem Betrag einen Verlust. Das Ergebnis verändert das Eigenkapital. Die Bilanz zeigt dagegen Bestände an einem Stichtag.",
        "Beispiel: 1 200 € Umsatzerlöse stehen 380 € Materialaufwand, 420 € Personalaufwand und 100 € Abschreibungen gegenüber. Aufwand: 900 €. Gewinn: 300 €. Ohne Einlagen und Entnahmen steigt im vereinfachten Modell das Eigenkapital um 300 €.",
      ],
      terms: [
        term("GuV", "Gegenüberstellung der Erfolgsposten einer Periode."),
        term("Jahresergebnis", "Erträge des Jahres − Aufwendungen des Jahres."),
      ],
      visual: sequence(
        "Von den Erfolgskonten zum Eigenkapital",
        "Erträge und Aufwendungen sammeln",
        "In der GuV gegenüberstellen",
        "Ergebnis berechnen",
        "Ergebnis verändert Eigenkapital",
      ),
      takeaway: "Ein Kredit erhöht den Kontostand, zählt aber nicht als Ertrag in der GuV.",
      quiz: check(
        "Eine Firma hat 800 € Erträge und 920 € Aufwendungen. Was ergibt sich?",
        "120 € Verlust",
        ["120 € Gewinn", "920 € Verlust"],
        "800 € − 920 € = −120 €.",
      ),
      workshop: sort(
        "Bilanz oder GuV?",
        "Ordne Posten ihrem unmittelbaren Ausweis zu.",
        ["Bilanz", "GuV"],
        [
          ["2026 erfasster Materialaufwand", 1, "Das ist ein Aufwand des Zeitraums."],
          ["Wert des Werkzeugs am Jahresende", 0, "Das ist ein Bestand am Stichtag."],
          ["Umsatzerlöse aus Reparaturen im Jahr", 1, "Das sind Erträge des Zeitraums."],
          ["Darlehensschuld am Jahresende", 0, "Das ist eine Kapitalquelle am Stichtag."],
        ],
        "Die GuV erklärt einen Teil der Veränderung zwischen zwei Bilanzen.",
      ),
      casework: file(
        "Voller Kontostand, Verlust im Betrieb",
        "Radklar erzielt 600 € Umsatz, hat 500 € Material und 180 € Personalaufwand. Die Bank zahlt zusätzlich 400 € Kredit aus.",
        [
          decide(
            "Wie hoch ist der Aufwand?",
            "680 €",
            "1 080 €",
            "Der Kredit ist weder Aufwand noch Ertrag.",
          ),
          decide("Wie hoch ist der Erfolg?", "80 € Verlust", "320 € Gewinn", "600 € − 680 € = −80 €."),
        ],
        "Das Eigenkapital sinkt durch den Verlust im Modell um 80 €, auch wenn der Kredit den Kontostand erhöht.",
      ),
      tasks: {
        1: write(
          "Erstelle eine GuV mit 900 € Erlös, 350 € Material, 300 € Personal und 50 € Abschreibung.",
          ["Fasse die drei Aufwandsarten zusammen.", "Ziehe den Aufwand vom Ertrag ab."],
          "Erträge 900 €. Aufwendungen 350 € + 300 € + 50 € = 700 €. Der Betrieb erzielt 200 € Gewinn.",
          ["Ertrag", "Aufwand", "Gewinn"],
        ),
        2: write(
          "Das Eigenkapital steigt von 800 € auf 1 100 €. Im selben Zeitraum legen die Inhaber 200 € zusätzlich ein. Es gibt keine Entnahmen. Ermittle das Ergebnis.",
          ["Bestimme die Änderung des Eigenkapitals.", "Trenne Einlage und Erfolg."],
          "Von 300 € Eigenkapitalzuwachs stammen 200 € aus der erfolgsneutralen Einlage. Der Betrieb hat 100 € Gewinn erwirtschaftet.",
          ["Änderung 300 €", "Einlage kein Ertrag", "Gewinn 100 €"],
        ),
      },
      lab: "guv",
      practice: "guv",
    },
    {
      id: "kennzahlen",
      title: "Drei Kennzahlen berechnen",
      intro: "Setze Gewinn, Umsatz und Kapital ins richtige Verhältnis.",
      paragraphs: [
        "**Eigenkapitalquote** = Eigenkapital am Stichtag : Gesamtkapital am Stichtag · 100. Sie zeigt den Anteil eigener Finanzierung. **Eigenkapitalrentabilität** = Jahresgewinn : durchschnittliches Eigenkapital · 100. Im Modell ist das durchschnittliche Eigenkapital der Mittelwert aus Anfangs- und Endbestand. **Umsatzrentabilität** = Jahresgewinn : Umsatzerlöse · 100. Sie zeigt das Ergebnis je 100 € Umsatz.",
        "Beispiel: 500 € Eigenkapital am Anfang und 700 € am Ende ergeben im Modell 600 € im Mittel. Bei 1 400 € Gesamtkapital am Ende, 1 600 € Umsatz und 200 € Gewinn ergeben sich 50 % Eigenkapitalquote, rund 33,33 % Eigenkapitalrentabilität und 12,5 % Umsatzrentabilität. Für den Branchenvergleich müssen die Unternehmen dieselben Definitionen verwenden.",
      ],
      terms: [
        term("Eigenkapitalquote", "Anteil des Eigenkapitals am Gesamtkapital."),
        term(
          "Eigenkapitalrentabilität",
          "Gewinn im Verhältnis zum durchschnittlich eingesetzten Eigenkapital.",
        ),
        term("Umsatzrentabilität", "Gewinn im Verhältnis zum Umsatz."),
      ],
      visual: compare(
        "Drei Nenner, drei Aussagen",
        "Gesamtkapital · eigene Finanzierung",
        "Durchschnittliches Eigenkapital · Ergebnis je eigenem Kapital",
        "Umsatz · Ergebnis je Umsatz",
      ),
      takeaway:
        "Quote und Rentabilität beantworten verschiedene Fragen. Nenne immer den passenden Bezugswert.",
      quiz: check(
        "Was bedeutet eine Umsatzrentabilität von 8 % im Modell?",
        "8 € Gewinn je 100 € Umsatz",
        ["8 € Eigenkapital je 100 € Gesamtkapital", "8 € Umsatz je 100 € Gewinn"],
        "Der Nenner der Umsatzrentabilität ist der Umsatz.",
      ),
      workshop: sort(
        "Der richtige Nenner",
        "Ordne den Bezugswert einer Kennzahl zu.",
        ["Eigenkapitalquote", "Eigenkapitalrentabilität", "Umsatzrentabilität"],
        [
          [
            "Gesamtkapital am Stichtag",
            0,
            "Die Quote vergleicht eigene Mittel mit allen Kapitalquellen.",
          ],
          [
            "Durchschnittliches Eigenkapital",
            1,
            "Der Jahresgewinn wird mit den eigenen Mitteln verglichen.",
          ],
          ["Umsatzerlöse des Jahres", 2, "Der Jahresgewinn wird mit der Leistung am Markt verglichen."],
        ],
        "Für alle drei Kennzahlen multiplizierst du das Verhältnis mit 100.",
      ),
      casework: file(
        "Gleicher Gewinn, anderer Umsatz",
        "Zwei Werkstätten erzielen 120 € Gewinn. A hat 1 200 € Umsatz und B hat 2 400 € Umsatz.",
        [
          decide(
            "Wie hoch ist die Umsatzrentabilität von A?",
            "10 %",
            "12 %",
            "120 € : 1 200 € · 100 = 10 %.",
          ),
          decide(
            "Wie hoch ist sie bei B?",
            "5 %",
            "20 %",
            "Bei doppeltem Umsatz und gleichem Gewinn halbiert sich der Quotient.",
          ),
        ],
        "A hat mehr Gewinn je 100 € Umsatz, aber keinen höheren absoluten Gewinn.",
      ),
      tasks: {
        1: write(
          "Berechne die drei Kennzahlen aus 500 € Eigenkapital am Anfang, 700 € am Ende, 1 400 € Gesamtkapital, 120 € Gewinn und 1 500 € Umsatz.",
          ["Durchschnitt aus Anfang und Ende.", "Wähle zu jeder Kennzahl den Nenner."],
          "Eigenkapitalquote: 700 : 1 400 · 100 = 50 %. Eigenkapitalrentabilität: 120 : 600 · 100 = 20 %. Umsatzrentabilität: 120 : 1 500 · 100 = 8 %.",
          ["Quote richtig", "Eigenkapitalrentabilität richtig", "Umsatzrentabilität richtig"],
        ),
        2: write(
          "Die Umsatzrentabilität sinkt bei einem Gewinn von weiterhin 100 € von 10 % auf 5 %. Wie hat sich der Umsatz verändert?",
          ["Stelle die Formel nach dem Umsatz um.", "Vergleiche die beiden Umsätze."],
          "Der Umsatz steigt von 100 € : 0,10 = 1 000 € auf 100 € : 0,05 = 2 000 €. Der Gewinn blieb gleich, verteilt sich aber auf mehr Umsatz.",
          ["Ausgangsumsatz", "Neuer Umsatz", "Bedeutung erklärt"],
        ),
      },
      lab: "kennzahlen",
      practice: "kennzahlen",
    },
    {
      id: "branchenvergleich",
      title: "Bilanz und GuV im Branchenvergleich",
      intro: "Prüfe, welche Aussagen Kennzahlen stützen und welche Daten dafür fehlen.",
      paragraphs: [
        "Leite aus der **Bilanz** ab, wie Vermögen und Finanzierung aufgebaut sind. Die **GuV** zeigt, wie Umsatz und Aufwendungen zum Ergebnis führen. Branchen brauchen unterschiedliche Mittel: Eine Reparaturwerkstatt braucht Werkzeuge und Material. Ein digitaler Beratungsbetrieb kann im Modell weniger Sachanlagen und mehr Personalaufwand haben.",
        "Beispiel: Eine Werkstatt erzielt 180 € Gewinn bei 1 800 € Umsatz, ein Beratungsbetrieb 150 € bei 1 000 €. Der absolute Gewinn ist in der Werkstatt höher, die Umsatzrentabilität in der Beratung mit 15 % gegenüber 10 % höher. Untersuche Kostenstruktur, Kapitalbedarf und Zeitraum, bevor du Vorteile begründest.",
      ],
      terms: [
        term(
          "Kostenstruktur",
          "Zusammensetzung der Kosten oder Aufwendungen, etwa Personal und Material.",
        ),
        term("Branchenvergleich", "Kennzahlen im Zusammenhang mit den Geschäftsmodellen einordnen."),
      ],
      visual: compare(
        "Modellwerte für zwei Unternehmen",
        "Werkstatt · Gewinn 180 € · 10 € je 100 € Umsatz",
        "Beratung · Gewinn 150 € · 15 € je 100 € Umsatz",
      ),
      takeaway:
        "Eine Kennzahl gibt einen Hinweis. Vergleiche zusätzlich Geschäftsmodell, Bezugsgröße und Zeitraum.",
      quiz: check(
        "Was darfst du aus 15 % statt 10 % Umsatzrentabilität sicher schließen?",
        "Mehr Gewinn je 100 € Umsatz",
        ["Sicher mehr Jahresgewinn in Euro", "Sicher einen höheren Kontostand"],
        "Die Verhältniszahl sagt nichts Eindeutiges über absolute Beträge oder Guthaben.",
      ),
      workshop: sort(
        "Was zeigen die Unterlagen?",
        "Ordne zu, wo du zuerst nachsiehst.",
        ["Bilanz", "GuV", "Zusatzinformation nötig"],
        [
          ["Wie viel Anlagevermögen hat die Werkstatt am Stichtag?", 0, "Das ist ein Bilanzbestand."],
          ["Wie hoch war der Materialaufwand im Jahr?", 1, "Aufwand steht in der GuV."],
          [
            "Wie zufrieden waren die Kunden mit der Reparatur?",
            2,
            "Das lässt sich aus keiner dieser Rechnungen direkt ableiten.",
          ],
        ],
        "Deute die Zahlen innerhalb der Fragen, die die jeweilige Rechnung beantworten kann.",
      ),
      casework: file(
        "Bäckerei und Reparaturdienst",
        "Eine Bäckerei hat im Modell einen teuren Ofen, hohe Abschreibungen und 9 % Umsatzrentabilität. Ein mobiler Dienst hat wenig Sachanlagen und 12 % Umsatzrentabilität.",
        [
          decide(
            "Welche Angabe erklärt einen Teil der branchenspezifischen Kostenstruktur?",
            "Der Ofen führt zu Abschreibungsaufwand.",
            "12 % beweisen, dass der Dienst mehr Geräte hat.",
            "Anschaffung und Nutzung des Ofens sind für das Geschäftsmodell relevant.",
          ),
          decide(
            "Was sollte man vor einem Urteil prüfen?",
            "Vergleichbare Zeiträume und die übrigen Kosten- und Kapitaldaten",
            "Ausschließlich die höhere Prozentzahl",
            "Mit einer einzigen Quote ist die Tragfähigkeit beider Modelle nicht entschieden.",
          ),
        ],
        "Kennzahlen sind der Startpunkt einer begründeten Analyse.",
      ),
      tasks: {
        1: write(
          "Ein Kiosk erzielt 200 € Gewinn bei 2 000 € Umsatz, eine Werkstatt 240 € bei 4 000 €. Vergleiche die Umsatzrentabilität.",
          ["Rechne je 100 € Umsatz.", "Vergleiche auch die Eurogewinne."],
          "Der Kiosk erreicht 10 %, die Werkstatt 6 %. Die Werkstatt erzielt trotzdem den höheren absoluten Gewinn von 240 €.",
          ["Beide Kennzahlen", "Absoluter Gewinn", "Unterschied erklärt"],
        ),
        2: write(
          "Zwei Firmen haben dieselbe Eigenkapitalquote. Die eine hat große Anlagen, die andere fast nur Bankguthaben. Was kannst du aus der Quote über ihre Zahlungsfähigkeit ableiten?",
          [
            "Quote betrachtet Herkunft der Mittel.",
            "Was zeigen Rolle und Fälligkeit der Vermögensposten?",
          ],
          "Der Eigenkapitalanteil ist gleich. Die Quote allein sagt wenig über die Zahlungsfähigkeit. Dafür braucht man unter anderem verfügbare Zahlungsmittel und die Fälligkeit von Zahlungsverpflichtungen.",
          ["Quote richtig gedeutet", "Verfügbare Mittel genannt", "Fälligkeit berücksichtigt"],
        ),
      },
    },
    {
      id: "diagramme",
      title: "Jahresabschlussdaten grafisch darstellen",
      intro:
        "Wähle ein Diagramm für eine Frage und verwende die Beispieldaten in einer Tabellenkalkulation.",
      paragraphs: [
        "Für den Vergleich mehrerer Größen in einem Jahr eignet sich ein Säulendiagramm. Für eine Entwicklung über mehrere Jahre eignet sich häufig ein Liniendiagramm. Verwende klare Achsen, Einheiten und bei mehreren Reihen eine Legende. Beginne die Wertachse eines Säulendiagramms bei null, damit Längenvergleiche stimmen.",
        "Beispiel: Radklar verzeichnet im dritten Modelljahr 1 800 € Erlös und 1 440 € Aufwand. Zwei nebeneinanderliegende Säulen zeigen den Abstand von 360 €. Eine Linie mit den Ergebnissen 120 €, 200 € und 360 € zeigt die Entwicklung über drei Jahre. Erstelle diese Darstellung nach dem CSV-Export selbst in deiner Tabellenkalkulation. Wähle die Datenspalten, füge ein Diagramm ein und beschrifte Achsen und Titel.",
      ],
      terms: [
        term("Datenreihe", "Zusammengehörige Messwerte, hier etwa die Ergebnisse mehrerer Jahre."),
        term(
          "Achsenbeschriftung",
          "Information darüber, welche Werte in welcher Einheit gezeigt werden.",
        ),
      ],
      visual: compare(
        "Die Frage bestimmt das Diagramm",
        "Vergleich im dritten Jahr · Säulen für Erlöse und Aufwendungen",
        "Entwicklung über drei Jahre · Linie für das Ergebnis",
      ),
      takeaway: "Wähle Achsen, Einheit, Datenreihe und Diagrammtyp für die Frage deiner Zielgruppe.",
      quiz: check(
        "Was eignet sich gut für den zeitlichen Verlauf des Gewinns über mehrere Jahre?",
        "Ein Liniendiagramm mit Jahren auf der waagerechten Achse",
        ["Ein Kreisdiagramm je ohne Jahresangaben", "Eine alphabetische Liste der Konten"],
        "Eine Linie macht die Richtung der Änderung über die Zeit sichtbar.",
      ),
      workshop: sort(
        "Welches Diagramm passt zuerst?",
        "Ordne die Fragen einer Darstellung zu.",
        ["Säulenvergleich", "Linienverlauf"],
        [
          [
            "Wie unterscheiden sich Umsatz und Aufwand im dritten Jahr?",
            0,
            "Die nebeneinanderliegenden Säulen zeigen den Abstand.",
          ],
          [
            "Wie hat sich der Gewinn über die drei Jahre verändert?",
            1,
            "Die Linie verbindet die aufeinanderfolgenden Messwerte.",
          ],
          [
            "Welches von zwei Unternehmen hat im selben Jahr den höheren Umsatz?",
            0,
            "Die Säulen vergleichen zwei Werte zum selben Zeitraum.",
          ],
        ],
        "Formuliere zuerst, was die Leserinnen und Leser erkennen sollen.",
      ),
      casework: file(
        "Eine Folie für das Schulfest",
        "Euer Publikum möchte verstehen, ob Radklar über drei Jahre mehr Gewinn erwirtschaftet hat.",
        [
          decide(
            "Welche Werte gehören in die Datenreihe?",
            "Der Gewinn jedes der drei Jahre",
            "Nur die drei höchsten Einzelumsätze",
            "Die drei Jahresergebnisse beantworten die Frage.",
          ),
          decide(
            "Welche Beschriftung macht die Wertachse eindeutig?",
            "Jahresgewinn in Euro",
            "Zahlen",
            "Die Bezeichnung enthält Größe und Einheit.",
          ),
        ],
        "Für die Präsentation reichen ein passender Titel und überprüfbare, verständliche Daten.",
      ),
      tasks: {
        1: write(
          "Importiere die CSV in eine Tabellenkalkulation (Trennzeichen Semikolon). Erstelle ein Liniendiagramm aus Modelljahr und Ergebnis und beschreibe den Verlauf.",
          ["Wähle nur diese beiden Spalten.", "Prüfe Titel, Achsen und Einheit."],
          "Die waagerechte Achse zeigt Modelljahr 1 bis 3, die senkrechte Ergebnis in Euro. Der Gewinn steigt von 120 € über 200 € auf 360 €.",
          [
            "Linie aus den richtigen Spalten",
            "Verständliche Beschriftung",
            "Verlauf mit Werten beschrieben",
          ],
        ),
        2: write(
          "Vergleiche im dritten Jahr Erträge und Aufwand in einem Säulendiagramm. Begründe die Wahl und notiere den Abstand.",
          ["Vergleiche zwei Werte im selben Jahr.", "Lass die Wertachse bei null beginnen."],
          "Zwei Säulen im selben Zeitraum zeigen 1 800 € Ertrag und 1 440 € Aufwand. Die Achse beginnt bei null und trägt die Einheit Euro. Der Abstand beträgt 360 €.",
          ["Zwei korrekte Werte", "Achse ab null mit Einheit", "Abstand und Diagrammwahl"],
        ),
      },
      lab: "diagramm",
    },
  ],
);
