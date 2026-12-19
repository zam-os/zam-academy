import { advanced, defineLesson as lesson, kauf, system } from "./lesson";

/** A paraphrased rule with a link to the statute; `section` may carry a letter, for example "475b". */
const bgb = (section: string, ref: string, text: string) => ({
  ref,
  text,
  url: `https://www.gesetze-im-internet.de/bgb/__${section}.html`,
});

export const ZIVILRECHT = [
  lesson("vertragstypen", {
    title: "Werkvertrag, Dienstvertrag und Kauf unterscheiden",
    places: advanced("1.1"),
    hook: "Eine Schneiderin näht dir ein Kleid nach Maß, ein Nachhilfelehrer übt mit dir Mathe. Schuldet jede von ihnen dasselbe?",
    explanation: [
      "Beim **Kaufvertrag** (§ 433 BGB) schuldet der Verkäufer, dem Käufer eine Sache frei von Mängeln zu übergeben und ihm das Eigentum zu verschaffen. Der Käufer schuldet den Kaufpreis und die Abnahme der Sache. Die Sache gibt es in der Regel schon oder sie wird serienmäßig hergestellt.",
      "Beim **Werkvertrag** (§ 631 BGB) schuldet der Unternehmer einen **Erfolg**: ein hergestelltes oder verändertes Werk, etwa eine reparierte Heizung oder ein Gutachten. Der Besteller zahlt die Vergütung. Beim **Dienstvertrag** (§ 611 BGB) wird nur das **Tätigwerden** geschuldet, nicht der Erfolg. Eine Ärztin schuldet eine sorgfältige Behandlung, aber keine Heilung.",
      "Der **Werklieferungsvertrag** (§ 650 BGB) betrifft die Lieferung beweglicher Sachen, die erst hergestellt werden. Auf ihn ist im Grundsatz das Kaufrecht anzuwenden. Wer den Vertragstyp bestimmt, weiß, welche Pflichten bestehen und welche Vorschriften bei einer Störung greifen.",
    ],
    example:
      "Lena lässt in einer Werkstatt ihr Fahrrad reparieren: Werkvertrag, denn geschuldet ist das funktionierende Rad. Sie nimmt eine Nachhilfestunde: Dienstvertrag, denn geschuldet ist der Unterricht, nicht die gute Note. Eine Schreinerei fertigt ihr ein Regal und liefert es: Werklieferungsvertrag über eine herzustellende bewegliche Sache, also gilt Kaufrecht.",
    terms: [
      ["Werkvertrag", "Vertrag über einen geschuldeten Erfolg gegen Vergütung (§ 631 BGB)."],
      ["Dienstvertrag", "Vertrag über ein Tätigwerden ohne Erfolgsgarantie (§ 611 BGB)."],
      [
        "Werklieferungsvertrag",
        "Lieferung herzustellender beweglicher Sachen; es gilt im Grundsatz Kaufrecht (§ 650 BGB).",
      ],
    ],
    takeaway:
      "Frage zuerst, was geschuldet ist: eine Sache (Kauf), ein Erfolg (Werk) oder ein Tätigwerden (Dienst). Davon hängen die Pflichten ab.",
    diagram: [
      "Was schuldet die leistende Seite?",
      "Kauf: Übergabe und Übereignung einer mangelfreien Sache",
      "Werkvertrag: Herstellung des versprochenen Erfolgs",
      "Dienstvertrag: sorgfältiges Tätigwerden",
      "Werklieferung: herzustellende bewegliche Sache, Kaufrecht",
    ],
    layout: "comparison",
    check: [
      "Eine Ärztin behandelt eine Verletzung sorgfältig, die Heilung bleibt aus. Welcher Vertragstyp liegt typischerweise vor?",
      "Ein Dienstvertrag, weil die Behandlung und nicht der Heilerfolg geschuldet ist.",
      "Ein Werkvertrag, weil die Heilung der geschuldete Erfolg ist.",
      "Ein Kaufvertrag, weil die Patientin für eine Leistung bezahlt.",
      "Beim Dienstvertrag wird das Tätigwerden geschuldet. Einen Heilerfolg kann niemand sicher versprechen.",
    ],
    sort: [
      ["Kaufvertrag", "Ein Laden verkauft ein Smartphone aus dem Lager.", "Die Sache existiert bereits."],
      [
        "Werkvertrag",
        "Ein Malerbetrieb streicht die Wohnung neu.",
        "Geschuldet ist der Erfolg: die gestrichene Wohnung.",
      ],
      [
        "Dienstvertrag",
        "Ein Tennistrainer gibt zehn Trainingsstunden.",
        "Geschuldet ist das Training, nicht der Turniersieg.",
      ],
    ],
    case: [
      "Ein Kfz-Betrieb soll die defekte Bremse von Miras Auto reparieren. Nach der Reparatur quietscht und zieht die Bremse weiter.",
      "Welche Pflicht hat der Betrieb nicht erfüllt?",
      "Er schuldet aus einem Werkvertrag eine funktionierende Bremse, also den Reparaturerfolg.",
      "Er schuldet nur Arbeitsstunden. Ob die Bremse danach funktioniert, ist nicht seine Sache.",
      "Er hat Mira eine neue Bremse verkauft und muss deshalb nur Eigentum verschaffen.",
      "Die Reparatur ist ein Werkvertrag nach § 631 BGB. Geschuldet ist der Erfolg, nicht bloß die aufgewendete Zeit.",
    ],
    guided: [
      "Ordne drei Verträge zu: Haarschnitt beim Friseur, Kauf eines Fahrrads im Laden, Unterricht in der Fahrschule. Nenne jeweils die geschuldete Leistung.",
      "Haarschnitt: Werkvertrag, geschuldet ist der vereinbarte Schnitt als Erfolg. Fahrradkauf: Kaufvertrag, geschuldet sind Übergabe und Übereignung eines mangelfreien Rads. Fahrschulunterricht: Dienstvertrag, geschuldet ist der Unterricht, nicht das Bestehen der Prüfung.",
    ],
    transfer: [
      "Ein Möbelbetrieb fertigt für Jonas einen Tisch nach dessen Maßen und liefert ihn. Erkläre, welches Recht anzuwenden ist und warum der Vertrag nicht einfach ein Werkvertrag ist.",
      "Der Betrieb liefert eine bewegliche Sache, die er erst herstellt. Nach § 650 BGB ist das ein Werklieferungsvertrag, auf den im Grundsatz Kaufrecht anzuwenden ist. Dass eine Herstellung vorausgeht, macht ihn nicht zum reinen Werkvertrag, weil am Ende die Lieferung einer Sache steht.",
    ],
    cues: [
      "Nenne die geschuldete Leistung beider Seiten.",
      "Unterscheide Sache, Erfolg und Tätigwerden.",
      "Ordne die passende Vorschrift zu.",
    ],
    sources: ["bgb"],
    law: [
      bgb("631", "§ 631 Abs. 1 BGB", "Der Unternehmer schuldet die Herstellung des versprochenen Werks, der Besteller die Vergütung."),
      bgb("611", "§ 611 Abs. 1 BGB", "Wer Dienste zusagt, schuldet die versprochenen Dienste; der andere Teil die Vergütung."),
      bgb("650", "§ 650 Abs. 1 BGB", "Für die Lieferung herzustellender beweglicher Sachen gilt im Grundsatz Kaufrecht."),
    ],
  }),
  lesson("leistungsstoerungen", {
    title: "Das System der Leistungsstörungen",
    places: system(),
    hook: "Die Ware kommt zu spät, kaputt oder gar nicht, oder der Lieferant beschädigt beim Liefern deine Tür. Das BGB ordnet all diese Fälle nach demselben Muster.",
    explanation: [
      "Eine **Leistungsstörung** liegt vor, wenn eine Seite ihre Pflicht aus einem Schuldverhältnis verletzt. Typische Fälle sind die verspätete Leistung, die mangelhafte Leistung, die unmögliche Leistung und die Verletzung einer Nebenpflicht, etwa der Pflicht zur Rücksicht auf das Eigentum des anderen.",
      "Die Prüfung folgt immer denselben **Tatbestandsvoraussetzungen**: Es gibt ein **Schuldverhältnis**, etwa einen Kaufvertrag. Eine Seite begeht eine **Pflichtverletzung**. Für manche Rechte muss eine **Frist** gesetzt worden und erfolglos abgelaufen sein. Für Schadensersatz muss der Schuldner die Pflichtverletzung **zu vertreten** haben, also vorsätzlich oder fahrlässig gehandelt haben (§ 276 BGB). § 280 Abs. 1 Satz 2 BGB vermutet das Vertretenmüssen; der Schuldner muss sich entlasten.",
      "Daraus ergeben sich die **Rechtsfolgen**: Der **Rücktritt** (§ 323 BGB) löst den Vertrag und verlangt eine erfolglose Frist, aber kein Vertretenmüssen. **Schadensersatz neben der Leistung** (§ 280 Abs. 1 BGB) gleicht Schäden aus, die neben der weiter geschuldeten Leistung entstehen. **Schadensersatz statt der Leistung** (§§ 280 Abs. 1 und 3, 281 BGB) ersetzt die Leistung selbst und verlangt Frist und Vertretenmüssen. Rücktritt und Schadensersatz schließen sich nicht aus (§ 325 BGB).",
      "Hinter der Fristsetzung steht die Absicht des Gesetzgebers, die Interessen auszugleichen: Der Gläubiger soll bekommen, was ihm zusteht, der Schuldner aber eine zweite Chance erhalten, bevor der Vertrag scheitert.",
    ],
    example:
      "Ein Onlinehändler liefert Paulas Drucker trotz einer Frist von zehn Tagen nicht. Paula kann zurücktreten, auch wenn den Händler keine Schuld trifft. War der Lieferengpass vom Händler verschuldet, etwa weil er die Bestellung vergessen hat, kann sie zusätzlich Schadensersatz statt der Leistung verlangen, zum Beispiel den Mehrpreis eines anderswo gekauften Druckers.",
    terms: [
      ["Pflichtverletzung", "Eine Seite erfüllt eine Pflicht aus dem Schuldverhältnis nicht oder nicht wie geschuldet."],
      ["Vertretenmüssen", "Der Schuldner haftet für Vorsatz und Fahrlässigkeit (§ 276 BGB); § 280 Abs. 1 Satz 2 BGB vermutet es."],
      ["Rücktritt", "Löst den Vertrag auf; empfangene Leistungen werden zurückgewährt. Kein Vertretenmüssen nötig."],
      ["Schadensersatz statt der Leistung", "Ersetzt das Interesse an der ausgebliebenen oder mangelhaften Leistung; braucht Frist und Vertretenmüssen."],
    ],
    takeaway:
      "Prüfe bei jeder Störung Schuldverhältnis, Pflichtverletzung, Frist und Vertretenmüssen. Rücktritt braucht kein Verschulden, Schadensersatz schon.",
    diagram: [
      "Prüfschema der Leistungsstörung",
      "Schuldverhältnis",
      "Pflichtverletzung",
      "Erfolglose Frist (für Rücktritt und Schadensersatz statt der Leistung)",
      "Vertretenmüssen (nur für Schadensersatz)",
      "Rechtsfolge wählen",
    ],
    check: [
      "Welche Voraussetzung braucht der Rücktritt nach § 323 BGB nicht?",
      "Dass der Schuldner die Pflichtverletzung zu vertreten hat.",
      "Dass eine fällige Leistung nicht oder nicht vertragsgemäß erbracht wurde.",
      "Dass im Regelfall eine angemessene Frist erfolglos abgelaufen ist.",
      "Der Rücktritt soll den Gläubiger aus einem gestörten Vertrag lösen, unabhängig davon, wen die Schuld trifft.",
    ],
    sort: [
      ["Rücktritt", "Ich will den Vertrag rückgängig machen und mein Geld zurück.", "Der Rücktritt löst den Vertrag auf."],
      [
        "Schadensersatz neben der Leistung",
        "Ich will die Ware weiterhin, aber der beim Liefern zerkratzte Boden soll bezahlt werden.",
        "Der Schaden tritt neben die weiter geschuldete Leistung.",
      ],
      [
        "Schadensersatz statt der Leistung",
        "Ich kaufe nach Fristablauf anderswo teurer und will die Differenz.",
        "Ersetzt wird das Interesse an der ausgebliebenen Leistung.",
      ],
    ],
    case: [
      "Ein Händler liefert ein bestelltes Sofa nicht. Ihn trifft keine Schuld, weil der Hersteller unvorhersehbar abgebrannt ist. Die Käuferin hat erfolglos eine angemessene Frist gesetzt.",
      "Welches Recht hat die Käuferin sicher?",
      "Sie kann zurücktreten, denn dafür kommt es auf ein Verschulden nicht an.",
      "Sie kann Schadensersatz statt der Leistung verlangen, weil die Frist abgelaufen ist.",
      "Sie hat keine Rechte, weil den Händler keine Schuld trifft.",
      "Der Rücktritt nach § 323 BGB verlangt eine erfolglose Frist, aber kein Vertretenmüssen. Für Schadensersatz fehlt es am Vertretenmüssen.",
    ],
    guided: [
      "Ein Händler liefert eine bestellte Jacke trotz Frist nicht. Nenne die Voraussetzungen für Rücktritt und für Schadensersatz statt der Leistung und zeige den Unterschied.",
      "Für beide Rechte braucht es einen gegenseitigen Vertrag, eine fällige, nicht erbrachte Leistung und eine erfolglos abgelaufene angemessene Frist. Für den Schadensersatz statt der Leistung muss der Händler die Pflichtverletzung zusätzlich zu vertreten haben (§§ 280, 281 BGB). Der Rücktritt verlangt das nicht.",
    ],
    transfer: [
      "Begründe, warum das BGB für Rücktritt und Schadensersatz statt der Leistung in der Regel eine Fristsetzung verlangt. Gehe auf die Interessen beider Seiten ein.",
      "Die Frist schützt den Schuldner: Er erhält eine zweite Chance, den Vertrag noch zu erfüllen und seinen Anspruch auf die Gegenleistung zu behalten. Der Gläubiger bekommt dadurch zuerst, was er eigentlich wollte. Erst wenn auch die Frist erfolglos bleibt, darf er sich vom Vertrag lösen oder Ersatz verlangen. So gleicht das Gesetz das Interesse am Bestand des Vertrags und das Interesse an einer verlässlichen Leistung aus.",
    ],
    cues: [
      "Nenne die Tatbestandsvoraussetzungen in der richtigen Reihenfolge.",
      "Unterscheide Rechtsfolgen mit und ohne Vertretenmüssen.",
      "Begründe mit dem Interessenausgleich.",
    ],
    sources: ["bgb"],
    law: [
      bgb("280", "§ 280 Abs. 1 BGB", "Bei einer Pflichtverletzung kann der Gläubiger Schadensersatz verlangen, es sei denn, der Schuldner hat sie nicht zu vertreten."),
      bgb("323", "§ 323 Abs. 1 BGB", "Bei einem gegenseitigen Vertrag kann der Gläubiger nach erfolgloser angemessener Frist zurücktreten."),
      bgb("276", "§ 276 Abs. 1 und 2 BGB", "Der Schuldner hat Vorsatz und Fahrlässigkeit zu vertreten; fahrlässig handelt, wer die erforderliche Sorgfalt außer Acht lässt."),
    ],
    lab: "leistungsstoerung",
  }),
  lesson("nebenpflicht", {
    title: "Nebenpflicht verletzt: Schadensersatz neben der Leistung",
    places: kauf(),
    hook: "Der neue Kühlschrank ist einwandfrei. Doch der Lieferfahrer hat beim Hereintragen die Haustür beschädigt.",
    explanation: [
      "Ein Kaufvertrag verpflichtet nicht nur zur Hauptleistung. Nach § 241 Abs. 2 BGB muss jede Seite auch auf die **Rechte, Rechtsgüter und Interessen** des anderen Rücksicht nehmen. Diese **Nebenpflichten** (Schutzpflichten) betreffen etwa das Eigentum und die Gesundheit des Vertragspartners.",
      "Wird eine Nebenpflicht verletzt, kann der Gläubiger nach § 280 Abs. 1 BGB **Schadensersatz neben der Leistung** verlangen. Voraussetzungen: ein Schuldverhältnis, eine Pflichtverletzung, ein dadurch entstandener Schaden und Vertretenmüssen. Eine Frist ist nicht nötig, weil es nicht um die Leistung selbst geht, sondern um einen zusätzlichen Schaden.",
      "Der Verkäufer haftet nach § 278 BGB auch für das Verschulden von Personen, die er zur Erfüllung einsetzt, etwa seinen Lieferfahrer. Erst wenn ihm die Leistung nicht mehr zuzumuten ist, kann der Gläubiger ausnahmsweise zurücktreten (§ 324 BGB) oder Schadensersatz statt der Leistung verlangen (§ 282 BGB).",
    ],
    example:
      "Ein Elektromarkt liefert Ben einen Kühlschrank. Der Fahrer rammt die Haustür, weil er unachtsam rückwärts geht. Ben kann vom Elektromarkt nach § 280 Abs. 1 in Verbindung mit § 241 Abs. 2 BGB die Reparatur der Tür ersetzt verlangen. Das Verschulden des Fahrers wird dem Markt nach § 278 BGB zugerechnet. Den Kühlschrank behält Ben.",
    terms: [
      ["Nebenpflicht", "Pflicht zur Rücksicht auf Rechte, Rechtsgüter und Interessen des Vertragspartners (§ 241 Abs. 2 BGB)."],
      ["Schadensersatz neben der Leistung", "Ersatz eines Schadens, der zusätzlich zur weiter geschuldeten Leistung entsteht."],
      ["Erfüllungsgehilfe", "Person, die der Schuldner zur Erfüllung einsetzt; ihr Verschulden wird ihm zugerechnet (§ 278 BGB)."],
    ],
    takeaway:
      "Beschädigt der Verkäufer oder sein Gehilfe bei der Erfüllung andere Rechtsgüter des Käufers, gilt § 280 Abs. 1 BGB, und zwar ohne Fristsetzung.",
    diagram: [
      "Anspruch aus § 280 Abs. 1 in Verbindung mit § 241 Abs. 2 BGB",
      "Kaufvertrag als Schuldverhältnis",
      "Verletzung der Rücksichtnahmepflicht",
      "Schaden an einem anderen Rechtsgut",
      "Vertretenmüssen, auch über § 278 BGB",
    ],
    check: [
      "Warum braucht ein Anspruch auf Schadensersatz neben der Leistung keine Fristsetzung?",
      "Weil der Schaden nicht durch eine Nacherfüllung oder spätere Leistung beseitigt werden kann.",
      "Weil Nebenpflichten nur zwischen Unternehmern gelten.",
      "Weil § 280 BGB nie ein Vertretenmüssen verlangt.",
      "Die beschädigte Tür wird durch eine spätere Lieferung des Kühlschranks nicht wieder ganz. Eine zweite Chance zur Leistung hilft hier nicht.",
    ],
    sort: [
      [
        "Nebenpflichtverletzung",
        "Der Monteur verschüttet Farbe auf den Teppich der Kundin.",
        "Ein anderes Rechtsgut des Käufers wird verletzt.",
      ],
      ["Mangelhafte Leistung", "Der gelieferte Fernseher zeigt kein Bild.", "Die Kaufsache selbst ist fehlerhaft."],
      ["Verspätete Leistung", "Die Ware kommt erst drei Wochen nach dem vereinbarten Termin.", "Es geht um den Zeitpunkt der Leistung."],
    ],
    case: [
      "Eine Fahrradhändlerin liefert ein E-Bike. Ihr Mitarbeiter stellt es so ungeschickt im Flur ab, dass es umkippt und einen Spiegel zerstört. Das E-Bike selbst ist unbeschädigt.",
      "Wie kann der Käufer den Spiegel ersetzt bekommen?",
      "Über § 280 Abs. 1 in Verbindung mit § 241 Abs. 2 BGB; das Verschulden des Mitarbeiters wird über § 278 BGB zugerechnet.",
      "Nur durch Rücktritt vom Kaufvertrag über das E-Bike.",
      "Gar nicht, weil die Händlerin den Spiegel nicht selbst zerstört hat.",
      "Der Spiegel ist ein anderes Rechtsgut. Für das Verschulden ihres Mitarbeiters haftet die Händlerin wie für eigenes.",
    ],
    guided: [
      "Prüfe kurz: Ein Lieferant zerkratzt beim Aufbau eines Schranks das Parkett. Welche Anspruchsgrundlage, welche Voraussetzungen?",
      "Anspruchsgrundlage ist § 280 Abs. 1 in Verbindung mit § 241 Abs. 2 BGB. Ein Kaufvertrag besteht. Der Lieferant hat die Pflicht zur Rücksicht auf das Eigentum des Käufers verletzt. Der Schaden ist das zerkratzte Parkett. Das Verschulden des Lieferanten wird dem Verkäufer über § 278 BGB zugerechnet; § 280 Abs. 1 Satz 2 BGB vermutet es. Eine Frist ist nicht nötig.",
    ],
    transfer: [
      "Formuliere ein kurzes Schreiben an den Verkäufer, in dem du Schadensersatz für eine beim Liefern beschädigte Tür verlangst. Begründe den Anspruch juristisch fundiert.",
      "Sehr geehrte Damen und Herren, bei der Lieferung des Kühlschranks am vereinbarten Tag hat Ihr Fahrer meine Haustür beschädigt. Damit wurde die Pflicht zur Rücksichtnahme aus dem Kaufvertrag verletzt (§ 241 Abs. 2 BGB). Für das Verschulden Ihres Fahrers haften Sie nach § 278 BGB. Ich verlange nach § 280 Abs. 1 BGB Ersatz der Reparaturkosten laut beigefügtem Kostenvoranschlag und bitte um Zahlung bis zu einem genannten Datum.",
    ],
    cues: [
      "Nenne Anspruchsgrundlage und Schuldverhältnis.",
      "Ordne die Pflichtverletzung als Nebenpflicht ein.",
      "Begründe das Vertretenmüssen, auch über Gehilfen.",
    ],
    sources: ["bgb"],
    law: [
      bgb("241", "§ 241 Abs. 2 BGB", "Ein Schuldverhältnis kann jede Seite zur Rücksicht auf Rechte, Rechtsgüter und Interessen der anderen verpflichten."),
      bgb("278", "§ 278 Satz 1 BGB", "Der Schuldner hat das Verschulden seiner Erfüllungsgehilfen wie eigenes zu vertreten."),
      bgb("280", "§ 280 Abs. 1 BGB", "Verletzt der Schuldner eine Pflicht, kann der Gläubiger Schadensersatz verlangen, außer der Schuldner hat sie nicht zu vertreten."),
    ],
  }),
  lesson("verzug", {
    title: "Verspätete Leistung: Verzug und seine Folgen",
    places: kauf(),
    hook: "Die Konzertbühne ist gebucht, doch die bestellte Lautsprecheranlage kommt nicht. Ab wann haftet der Verkäufer für die Verspätung?",
    explanation: [
      "Kommt eine Leistung zu spät, ist zuerst zu prüfen, ob der Schuldner in **Verzug** ist (§ 286 BGB). Voraussetzungen: Die Leistung ist **fällig** und durchsetzbar, sie bleibt aus, der Gläubiger hat nach Fälligkeit **gemahnt**, und der Schuldner hat die Verspätung **zu vertreten** (§ 286 Abs. 4 BGB).",
      "Eine **Mahnung ist entbehrlich**, wenn die Leistungszeit nach dem Kalender bestimmt ist, etwa „Lieferung am 15. März“, oder wenn der Schuldner die Leistung ernsthaft und endgültig verweigert (§ 286 Abs. 2 BGB). Wer eine Rechnung nicht bezahlt, kommt spätestens 30 Tage nach Fälligkeit und Zugang der Rechnung in Verzug; gegenüber Verbrauchern nur, wenn die Rechnung darauf hinweist (§ 286 Abs. 3 BGB).",
      "Die **Rechtsfolgen**: Der Gläubiger kann den **Verzögerungsschaden** ersetzt verlangen (§§ 280 Abs. 1 und 2, 286 BGB), etwa die Miete für ein Ersatzgerät. Bei Geldschulden fallen **Verzugszinsen** an: fünf Prozentpunkte über dem Basiszinssatz, bei Entgeltforderungen ohne Beteiligung eines Verbrauchers neun Prozentpunkte (§ 288 BGB). Den aktuellen Basiszinssatz veröffentlicht die Bundesbank zweimal im Jahr.",
      "Will der Gläubiger die Leistung gar nicht mehr, setzt er eine angemessene **Frist**. Läuft sie erfolglos ab, kann er zurücktreten (§ 323 BGB) und bei Vertretenmüssen Schadensersatz statt der Leistung verlangen (§ 281 BGB).",
    ],
    example:
      "Ein Musikgeschäft sagt Lieferung „am 2. Mai“ zu und liefert schuldhaft nicht. Ohne Mahnung ist es ab dem 3. Mai in Verzug, weil der Termin nach dem Kalender bestimmt ist. Die Veranstalterin mietet für 300 € eine Ersatzanlage; diesen Verzögerungsschaden muss das Geschäft ersetzen. Setzt sie danach eine Frist von einer Woche, die ebenfalls verstreicht, kann sie zurücktreten.",
    terms: [
      ["Verzug", "Schuldhafte Nichtleistung trotz Fälligkeit und Mahnung oder entbehrlicher Mahnung (§ 286 BGB)."],
      ["Mahnung", "Eindeutige Aufforderung des Gläubigers an den Schuldner, nach Fälligkeit zu leisten."],
      ["Verzögerungsschaden", "Schaden, der gerade durch die verspätete Leistung entsteht (§§ 280 Abs. 1 und 2, 286 BGB)."],
      ["Verzugszinsen", "Zinsen auf eine verspätet gezahlte Geldschuld: 5 oder 9 Prozentpunkte über dem Basiszinssatz (§ 288 BGB)."],
    ],
    takeaway:
      "Verzug braucht Fälligkeit, Mahnung oder einen Kalendertermin und Vertretenmüssen. Er führt zu Verzögerungsschaden und Verzugszinsen; erst eine erfolglose Frist öffnet Rücktritt und Schadensersatz statt der Leistung.",
    diagram: [
      "Vom Termin zur Rechtsfolge",
      "Fälligkeit",
      "Mahnung oder Kalendertermin",
      "Verzug, wenn zu vertreten: Verzögerungsschaden und Zinsen",
      "Frist gesetzt und abgelaufen: Rücktritt oder Schadensersatz statt der Leistung",
    ],
    check: [
      "Ein Händler sollte „im Laufe der nächsten Wochen“ liefern und liefert nicht. Wann kommt er in Verzug?",
      "Erst nach einer Mahnung, denn eine Leistungszeit nach dem Kalender fehlt.",
      "Sofort mit Vertragsschluss, weil die Ware geschuldet ist.",
      "Nie, solange keine Frist zum Rücktritt gesetzt wurde.",
      "Ohne kalendermäßige Bestimmung ist nach § 286 Abs. 1 BGB eine Mahnung nach Fälligkeit nötig.",
    ],
    sort: [
      ["Mahnung nötig", "Lieferung „sobald wie möglich“ vereinbart.", "Ohne Kalendertermin muss gemahnt werden."],
      ["Mahnung entbehrlich", "Lieferung „spätestens am 30. Juni“ vereinbart.", "Die Leistungszeit ist nach dem Kalender bestimmt."],
      [
        "Kein Verzug",
        "Ein Unwetter sperrt alle Zufahrten, der Verkäufer kann nachweislich nicht liefern.",
        "Was der Schuldner nicht zu vertreten hat, begründet keinen Verzug (§ 286 Abs. 4 BGB).",
      ],
    ],
    case: [
      "Tom bestellt für sein Café eine Kaffeemaschine, Liefertermin am 1. Juli. Der Händler hat die Bestellung schlicht vergessen und liefert nicht. Tom leiht sich ab dem 2. Juli eine Maschine für 20 € pro Tag.",
      "Was kann Tom vom Händler verlangen?",
      "Ersatz der Leihkosten als Verzögerungsschaden, weil der Händler ohne Mahnung in Verzug ist.",
      "Nichts, weil Tom den Händler nicht zuerst gemahnt hat.",
      "Sofort Schadensersatz statt der Leistung, ohne eine Frist zu setzen.",
      "Der Termin war nach dem Kalender bestimmt, die Mahnung also entbehrlich. Das Vergessen ist fahrlässig. Damit greifen §§ 280 Abs. 1 und 2, 286 BGB.",
    ],
    guided: [
      "Prüfe in vier Schritten, ob ein Verkäufer in Verzug ist: Liefertermin „Ende Mai“ vereinbart, am 10. Juni gemahnt, keine Lieferung, der Verkäufer hat die Bestellung verlegt.",
      "Die Leistung war Ende Mai fällig. „Ende Mai“ ist kein eindeutiger Kalendertag, deshalb wurde am 10. Juni nach Fälligkeit wirksam gemahnt. Der Verkäufer leistet trotzdem nicht. Das Verlegen der Bestellung ist fahrlässig, also hat er die Verspätung zu vertreten. Er ist seit der Mahnung in Verzug.",
    ],
    transfer: [
      "Formuliere für eine Käuferin ein kurzes Schreiben an den säumigen Verkäufer, das die Lieferung anmahnt und eine angemessene Frist setzt. Erkläre, welche Rechte sie sich damit sichert.",
      "Sehr geehrte Damen und Herren, die am 3. März bestellte Lautsprecheranlage war zum 20. März fällig und ist nicht eingetroffen. Ich fordere Sie auf, bis zum 3. April zu liefern. Andernfalls behalte ich mir vor, vom Vertrag zurückzutreten und Schadensersatz zu verlangen. Mit der Mahnung tritt Verzug ein, soweit der Verkäufer die Verspätung zu vertreten hat; der Verzögerungsschaden ist dann zu ersetzen. Läuft die Frist erfolglos ab, kann sie nach § 323 BGB zurücktreten und bei Vertretenmüssen nach § 281 BGB Schadensersatz statt der Leistung verlangen.",
    ],
    cues: [
      "Prüfe Fälligkeit, Mahnung und Vertretenmüssen.",
      "Unterscheide Verzögerungsschaden und Schadensersatz statt der Leistung.",
      "Nenne die Vorschriften, auf die sich das Schreiben stützt.",
    ],
    sources: ["bgb", "basiszins"],
    law: [
      bgb("286", "§ 286 Abs. 1, 2 und 4 BGB", "Verzug tritt durch Mahnung nach Fälligkeit ein; bei einem Kalendertermin ist keine Mahnung nötig. Ohne Vertretenmüssen kein Verzug."),
      bgb("288", "§ 288 Abs. 1 und 2 BGB", "Geldschulden sind im Verzug mit fünf, bei Entgeltforderungen ohne Verbraucher mit neun Prozentpunkten über dem Basiszinssatz zu verzinsen."),
      bgb("281", "§ 281 Abs. 1 BGB", "Schadensersatz statt der Leistung setzt eine erfolglose angemessene Frist voraus."),
    ],
    lab: "verzug",
    practice: "verzugszinsen",
  }),
  lesson("unmoeglichkeit", {
    title: "Unmöglichkeit: wenn niemand mehr leisten kann",
    places: advanced("1.2"),
    hook: "Der verkaufte Oldtimer brennt vor der Übergabe aus. Muss der Käufer trotzdem zahlen?",
    explanation: [
      "Ist die Leistung für den Schuldner oder für jedermann **unmöglich**, ist der Anspruch auf die Leistung ausgeschlossen (§ 275 Abs. 1 BGB). Das betrifft vor allem den **Stückkauf** einer bestimmten, einzigartigen Sache. Bei einer **Gattungsschuld** bleibt die Leistung meist möglich, solange Sachen dieser Art beschafft werden können (§ 243 BGB).",
      "Im gegenseitigen Vertrag entfällt dann auch der Anspruch auf die **Gegenleistung** (§ 326 Abs. 1 BGB): Wer die Sache nicht bekommt, muss nicht zahlen. Bereits Gezahltes kann zurückgefordert werden (§ 326 Abs. 4 BGB). Der Gläubiger kann außerdem ohne Fristsetzung zurücktreten (§ 326 Abs. 5 BGB), denn eine Frist wäre sinnlos.",
      "Hat der Schuldner die Unmöglichkeit **zu vertreten**, kann der Gläubiger zusätzlich **Schadensersatz statt der Leistung** verlangen: bei nachträglicher Unmöglichkeit nach §§ 280 Abs. 1 und 3, 283 BGB, bei schon anfänglicher Unmöglichkeit nach § 311a Abs. 2 BGB. Hat der Schuldner für die zerstörte Sache Ersatz erlangt, etwa eine Versicherungsleistung, kann der Gläubiger dessen Herausgabe verlangen (§ 285 BGB); dann bleibt er aber zur Gegenleistung verpflichtet (§ 326 Abs. 3 BGB).",
    ],
    example:
      "Herr Kaya verkauft Nora seinen Oldtimer für 18 000 €, Übergabe in einer Woche. Zwei Tage später brennt die Garage ab, weil Herr Kaya einen Heizlüfter unbeaufsichtigt laufen ließ. Der Wagen ist zerstört. Nora muss nichts zahlen (§ 326 Abs. 1 BGB). War der Wagen 21 000 € wert, kann sie wegen des fahrlässigen Verhaltens zusätzlich 3 000 € Schadensersatz statt der Leistung verlangen (§§ 280 Abs. 1 und 3, 283 BGB).",
    terms: [
      ["Unmöglichkeit", "Die Leistung kann vom Schuldner oder von niemandem mehr erbracht werden (§ 275 Abs. 1 BGB)."],
      ["Stückschuld", "Geschuldet ist eine bestimmte, einzelne Sache."],
      ["Gattungsschuld", "Geschuldet ist eine Sache mittlerer Art und Güte aus einer Gattung (§ 243 Abs. 1 BGB)."],
      ["Surrogat", "Ersatz, den der Schuldner für den zerstörten Gegenstand erlangt hat (§ 285 BGB)."],
    ],
    takeaway:
      "Bei Unmöglichkeit entfallen Leistung und Gegenleistung. Schadensersatz statt der Leistung gibt es nur, wenn der Schuldner die Unmöglichkeit zu vertreten hat.",
    diagram: [
      "Unmöglichkeit im gegenseitigen Vertrag",
      "Leistungspflicht entfällt (§ 275 BGB)",
      "Gegenleistung entfällt (§ 326 Abs. 1 BGB)",
      "Rücktritt ohne Frist (§ 326 Abs. 5 BGB)",
      "Bei Vertretenmüssen: Schadensersatz statt der Leistung",
    ],
    check: [
      "Ein Händler schuldet zehn Packungen eines gängigen Druckerpapiers; sein Lager brennt ab. Warum ist die Leistung meist nicht unmöglich?",
      "Weil es sich um eine Gattungsschuld handelt und gleichartiges Papier weiter beschafft werden kann.",
      "Weil bei Bränden das Unmöglichkeitsrecht nie greift.",
      "Weil der Käufer zuerst eine Frist setzen muss, bevor Unmöglichkeit eintreten kann.",
      "Der Händler schuldet Papier mittlerer Art und Güte. Solange solches Papier am Markt erhältlich ist, kann er leisten.",
    ],
    sort: [
      ["Unmöglichkeit", "Das verkaufte Originalgemälde verbrennt vor der Übergabe.", "Eine einzigartige Sache ist zerstört."],
      ["Verzug", "Die Serienware kommt zwei Wochen zu spät, ist aber lieferbar.", "Die Leistung ist noch möglich, nur verspätet."],
      ["Mangel", "Der gelieferte Laptop startet nicht.", "Geleistet wurde, aber nicht vertragsgemäß."],
    ],
    case: [
      "Lia kauft von Privatperson Sven dessen gebrauchtes Rennrad für 900 €, Übergabe am Wochenende. Am Freitag wird es ohne jedes Verschulden Svens aus dem verschlossenen Keller gestohlen und bleibt verschwunden.",
      "Was gilt für Kaufpreis und Schadensersatz?",
      "Lia muss nicht zahlen; Schadensersatz kann sie nicht verlangen, weil Sven die Unmöglichkeit nicht zu vertreten hat.",
      "Lia muss zahlen, weil der Vertrag wirksam geschlossen wurde.",
      "Lia kann Schadensersatz statt der Leistung verlangen, weil das Rad nicht mehr geliefert werden kann.",
      "Nach § 275 Abs. 1 BGB entfällt die Leistung, nach § 326 Abs. 1 BGB die Gegenleistung. Ohne Vertretenmüssen scheidet § 283 BGB aus.",
    ],
    guided: [
      "Erkläre, warum bei Unmöglichkeit keine Frist gesetzt werden muss, bevor der Gläubiger zurücktritt.",
      "Eine Frist gibt dem Schuldner eine zweite Chance zu leisten. Ist die Leistung unmöglich, kann er sie auch in der Frist nicht erbringen. Deshalb erklärt § 326 Abs. 5 BGB die Fristsetzung für entbehrlich; sie wäre bloße Formalität.",
    ],
    transfer: [
      "Der Verkäufer eines Oldtimers hat für das ohne sein Verschulden zerstörte Fahrzeug 20 000 € von seiner Versicherung erhalten. Das Fahrzeug war 20 000 € wert, der vereinbarte Kaufpreis betrug 18 000 €. Erörtere, ob die Käuferin die Versicherungssumme verlangen sollte.",
      "Nach § 285 Abs. 1 BGB kann die Käuferin die 20 000 € herausverlangen. Dann bleibt sie nach § 326 Abs. 3 BGB zur Zahlung des Kaufpreises verpflichtet; da der Ersatz genau dem Wert des Fahrzeugs entspricht, mindert sich der Preis nicht. Rechnerisch gewinnt sie 2 000 €. Verlangt sie den Ersatz nicht, muss sie nichts zahlen und erhält nichts. Ob sie den Ersatz wählt, hängt also davon ab, ob er höher ist als der Kaufpreis.",
    ],
    cues: [
      "Unterscheide Leistung, Gegenleistung und Schadensersatz.",
      "Prüfe das Vertretenmüssen gesondert.",
      "Wäge die Wahl des Gläubigers mit Zahlen ab.",
    ],
    sources: ["bgb"],
    law: [
      bgb("275", "§ 275 Abs. 1 BGB", "Der Anspruch auf Leistung ist ausgeschlossen, soweit sie für den Schuldner oder für jedermann unmöglich ist."),
      bgb("326", "§ 326 Abs. 1 und 5 BGB", "Entfällt die Leistung nach § 275 BGB, entfällt auch die Gegenleistung; der Gläubiger kann ohne Frist zurücktreten."),
      bgb("283", "§ 283 BGB", "Muss der Schuldner nach § 275 BGB nicht leisten, ist unter den Voraussetzungen des § 280 Abs. 1 BGB Schadensersatz statt der Leistung möglich."),
    ],
  }),
  lesson("mangelbegriff", {
    title: "Wann ist eine Kaufsache mangelhaft?",
    places: kauf(),
    hook: "Die neue Smartwatch misst den Puls, bekommt aber nie ein Update und ist nach einem Jahr nicht mehr mit dem Handy kompatibel. Ist das ein Mangel?",
    explanation: [
      "Nach § 434 Abs. 1 BGB ist eine Sache frei von Sachmängeln, wenn sie bei **Gefahrübergang** drei Anforderungen erfüllt: die **subjektiven**, die **objektiven** und die **Montageanforderungen**. Fehlt eine davon, liegt ein Mangel vor.",
      "**Subjektiv** (§ 434 Abs. 2 BGB) zählt, was vereinbart wurde: die Beschaffenheit, die Eignung für die vorausgesetzte Verwendung und das vereinbarte Zubehör samt Anleitungen. **Objektiv** (§ 434 Abs. 3 BGB) muss sich die Sache für die gewöhnliche Verwendung eignen und die übliche Beschaffenheit haben, die der Käufer erwarten kann. Dazu zählen auch Aussagen aus der Werbung oder auf dem Etikett.",
      "Eine **Montage** muss sachgemäß sein; eine falsche Montage ist auch dann ein Mangel, wenn sie auf einer fehlerhaften Anleitung beruht (§ 434 Abs. 4 BGB). Liefert der Verkäufer eine **andere Sache** als die geschuldete, steht das einem Sachmangel gleich (**Aliud-Lieferung**, § 434 Abs. 5 BGB).",
      "Für **Waren mit digitalen Elementen** wie Smartwatches gilt beim Verbrauchsgüterkauf ergänzend § 475b BGB: Der Unternehmer muss für einen zu erwartenden Zeitraum **Aktualisierungen** bereitstellen, die die Vertragsmäßigkeit erhalten (**Aktualisierungspflicht**), und die Installation muss die **Installationsanforderungen** erfüllen.",
    ],
    example:
      "Ein Laden verkauft Samira einen Kinderwagen als „wasserdicht“. Beim ersten Regen dringt Wasser ein. Die öffentlich beworbene Beschaffenheit fehlt: objektiver Mangel nach § 434 Abs. 3 Satz 1 Nr. 2 BGB. Liefert der Laden statt des bestellten Modells ein anderes Modell, liegt eine Aliud-Lieferung vor, die wie ein Sachmangel behandelt wird.",
    terms: [
      ["Subjektive Anforderungen", "Vereinbarte Beschaffenheit, vorausgesetzte Verwendung, vereinbartes Zubehör und Anleitungen (§ 434 Abs. 2 BGB)."],
      ["Objektive Anforderungen", "Eignung zur gewöhnlichen Verwendung und übliche, zu erwartende Beschaffenheit (§ 434 Abs. 3 BGB)."],
      ["Aliud-Lieferung", "Lieferung einer anderen als der geschuldeten Sache; sie steht einem Sachmangel gleich (§ 434 Abs. 5 BGB)."],
      ["Aktualisierungspflicht", "Pflicht, bei Waren mit digitalen Elementen nötige Updates bereitzustellen (§ 475b BGB)."],
    ],
    takeaway:
      "Ein Sachmangel liegt vor, wenn bei Gefahrübergang subjektive, objektive oder Montageanforderungen verfehlt werden; Aliud und fehlende Updates stehen dem gleich.",
    diagram: [
      "Mangelfreiheit nach § 434 BGB",
      "Subjektiv: Was wurde vereinbart?",
      "Objektiv: Was ist üblich und darf erwartet werden?",
      "Montage: Wurde richtig montiert, war die Anleitung korrekt?",
      "Gleichgestellt: Aliud; bei digitalen Elementen Updates und Installation",
    ],
    check: [
      "Ein Fahrradhelm wird mit „geprüft nach Norm“ beworben, erfüllt diese aber nicht. Welche Anforderung ist verfehlt?",
      "Die objektive, weil öffentliche Werbeaussagen die übliche Beschaffenheit prägen.",
      "Keine, weil Werbung nie Vertragsinhalt wird.",
      "Nur die Montageanforderung, weil Helme aufgesetzt werden müssen.",
      "Nach § 434 Abs. 3 Satz 1 Nr. 2 Buchstabe b BGB zählen Aussagen in der Werbung zu dem, was der Käufer erwarten darf.",
    ],
    sort: [
      ["Subjektiver Mangel", "Vereinbart war ein Laptop mit 16 GB Speicher, geliefert wird einer mit 8 GB.", "Die vereinbarte Beschaffenheit fehlt."],
      ["Montagemangel", "Der Verkäufer baut das Regal schief auf, es kippt.", "Die Montage wurde unsachgemäß durchgeführt."],
      ["Aliud-Lieferung", "Bestellt ist ein rotes Sofa Modell A, geliefert wird Modell B.", "Eine andere als die geschuldete Sache steht einem Mangel gleich."],
    ],
    case: [
      "Noah kauft im Elektromarkt einen Saugroboter mit App-Steuerung. Nach acht Monaten funktioniert die App nicht mehr mit seinem Handy, weil der Hersteller keine Updates mehr bereitstellt. Ein Update wäre für die Funktion nötig.",
      "Wie ist der Fall einzuordnen?",
      "Als Mangel wegen Verletzung der Aktualisierungspflicht bei einer Ware mit digitalen Elementen.",
      "Als kein Mangel, weil der Roboter bei Übergabe funktionierte.",
      "Als Nebenpflichtverletzung, für die nur Schadensersatz neben der Leistung in Betracht kommt.",
      "§ 475b BGB verlangt beim Verbrauchsgüterkauf Updates für einen zu erwartenden Zeitraum. Fehlen sie, ist die Ware mangelhaft, auch wenn sie bei Übergabe einwandfrei war.",
    ],
    guided: [
      "Prüfe, ob ein Mangel vorliegt: Eine Jacke wurde als „atmungsaktiv und wasserdicht“ verkauft. Nach dem ersten Regen ist sie innen nass. Gehe die drei Anforderungen durch.",
      "Subjektiv: Falls die Wasserdichtigkeit vereinbart wurde, fehlt die vereinbarte Beschaffenheit. Objektiv: Eine als wasserdicht verkaufte Regenjacke muss Regen abhalten; das ist zu erwarten, zumal es beworben wurde. Montage spielt keine Rolle. Damit liegt jedenfalls ein objektiver Sachmangel vor, wenn der Fehler schon bei Übergabe angelegt war.",
    ],
    transfer: [
      "Ein Verkäufer liefert ein Bücherregal mit einer fehlerhaften Aufbauanleitung. Die Käuferin baut es danach falsch auf, es wird instabil. Erörtere, ob ein Mangel vorliegt, obwohl die Käuferin selbst montiert hat.",
      "Nach § 434 Abs. 4 BGB entspricht die Sache den Montageanforderungen auch dann nicht, wenn die unsachgemäße Montage auf einem Mangel der vom Verkäufer übergebenen Anleitung beruht. Die Käuferin hat sich an die fehlerhafte Anleitung gehalten. Die Ursache liegt also beim Verkäufer; es liegt ein Sachmangel vor. Anders wäre es, wenn sie die korrekte Anleitung ignoriert hätte.",
    ],
    cues: [
      "Prüfe subjektive, objektive und Montageanforderungen.",
      "Beziehe dich auf den Zeitpunkt des Gefahrübergangs.",
      "Nenne den passenden Absatz des § 434 BGB.",
    ],
    sources: ["bgb"],
    law: [
      bgb("434", "§ 434 Abs. 1 BGB", "Frei von Sachmängeln ist die Sache, wenn sie bei Gefahrübergang den subjektiven, objektiven und Montageanforderungen entspricht."),
      bgb("434", "§ 434 Abs. 5 BGB", "Die Lieferung einer anderen als der geschuldeten Sache steht einem Sachmangel gleich."),
      bgb("475b", "§ 475b Abs. 4 BGB", "Bei Waren mit digitalen Elementen gehören erforderliche Aktualisierungen zu den objektiven Anforderungen."),
    ],
  }),
  lesson("gewaehrleistung", {
    title: "Rechte des Käufers bei Mängeln",
    places: kauf(),
    hook: "Der neue Laptop hat einen Pixelfehler. Darfst du sofort dein Geld zurückverlangen?",
    explanation: [
      "Ist die Sache mangelhaft, gibt § 437 BGB dem Käufer ein System von Rechten. An erster Stelle steht die **Nacherfüllung** (§ 439 BGB): Der Käufer wählt zwischen **Nachbesserung** (Reparatur) und **Nachlieferung** (neue mangelfreie Sache). Die Kosten trägt der Verkäufer. Unverhältnismäßig teure Varianten darf er verweigern.",
      "Erst wenn die Nacherfüllung scheitert, kommen die weiteren Rechte: **Rücktritt** (§§ 440, 323 BGB) oder **Minderung** des Kaufpreises (§ 441 BGB) sowie **Schadensersatz** (§§ 280, 281 BGB). In der Regel muss der Käufer dazu erfolglos eine angemessene Frist zur Nacherfüllung setzen. Die Frist ist entbehrlich, wenn der Verkäufer verweigert oder die Nacherfüllung fehlgeschlagen ist; eine Nachbesserung gilt nach dem zweiten erfolglosen Versuch als fehlgeschlagen (§ 440 BGB).",
      "Bei einem **unerheblichen** Mangel ist der Rücktritt ausgeschlossen (§ 323 Abs. 5 Satz 2 BGB), die Minderung aber möglich (§ 441 Abs. 1 Satz 2 BGB). Bei der Minderung sinkt der Preis im Verhältnis des wirklichen Werts zum Wert ohne Mangel (§ 441 Abs. 3 BGB). Schadensersatz statt der Leistung verlangt zusätzlich Vertretenmüssen.",
      "Die Ansprüche verjähren bei beweglichen Sachen in der Regel in **zwei Jahren ab Ablieferung** (§ 438 Abs. 1 Nr. 3 und Abs. 2 BGB). Die Reihenfolge schützt beide Seiten: Der Käufer bekommt eine mangelfreie Sache, der Verkäufer die Chance, den Vertrag zu retten.",
    ],
    example:
      "Ein Kühlschrank für 800 € kühlt nur schwach. Die Käuferin verlangt Reparatur; zwei Versuche scheitern. Nun kann sie ohne weitere Frist zurücktreten oder mindern. Wäre der Kühlschrank ohne Mangel 800 € wert, mit Mangel 600 €, ergibt die Minderung 800 € · 600 € : 800 € = 600 € Kaufpreis. Sie bekommt also 200 € zurück.",
    terms: [
      ["Nacherfüllung", "Nachbesserung oder Nachlieferung nach Wahl des Käufers (§ 439 BGB)."],
      ["Minderung", "Herabsetzung des Kaufpreises im Verhältnis von wirklichem Wert zu mangelfreiem Wert (§ 441 Abs. 3 BGB)."],
      ["Vorrang der Nacherfüllung", "Rücktritt, Minderung und Schadensersatz statt der Leistung setzen in der Regel eine erfolglose Frist zur Nacherfüllung voraus."],
    ],
    takeaway:
      "Bei Mängeln gilt zuerst Nacherfüllung; erst nach erfolgloser Frist oder Fehlschlagen folgen Rücktritt, Minderung oder Schadensersatz. Bei unerheblichen Mängeln bleibt nur die Minderung statt des Rücktritts.",
    diagram: [
      "Mängelrechte nach § 437 BGB",
      "Mangel bei Gefahrübergang",
      "Nacherfüllung verlangen: Reparatur oder neue Sache",
      "Frist erfolglos oder Nacherfüllung fehlgeschlagen",
      "Rücktritt oder Minderung, bei Vertretenmüssen Schadensersatz",
    ],
    check: [
      "Ein neues Auto hat einen kleinen Kratzer, Reparaturkosten 60 € bei 25 000 € Kaufpreis. Die Nachbesserung ist zweimal gescheitert. Was kann der Käufer?",
      "Mindern, aber nicht zurücktreten, weil der Mangel unerheblich ist.",
      "Zurücktreten, weil jeder Mangel zum Rücktritt berechtigt.",
      "Nichts mehr, weil er die Nacherfüllung bereits verlangt hat.",
      "§ 323 Abs. 5 Satz 2 BGB schließt den Rücktritt bei unerheblicher Pflichtverletzung aus. § 441 Abs. 1 Satz 2 BGB lässt die Minderung trotzdem zu.",
    ],
    sort: [
      ["Nacherfüllung", "Die Käuferin verlangt, dass das defekte Display ausgetauscht wird.", "Das ist das vorrangige Recht."],
      ["Minderung", "Der Käufer behält die Jacke mit Farbfehler und zahlt weniger.", "Der Preis wird im Wertverhältnis herabgesetzt."],
      ["Rücktritt", "Nach zwei gescheiterten Reparaturen gibt der Käufer das Rad zurück und verlangt den Preis zurück.", "Der Vertrag wird rückabgewickelt."],
    ],
    case: [
      "Ella kauft für 600 € ein Handy. Nach drei Wochen fällt die Kamera aus. Sie schreibt dem Händler sofort: „Ich trete zurück.“ Eine Reparatur hat sie nicht verlangt, der Händler hat nichts verweigert.",
      "Ist der Rücktritt wirksam?",
      "Nein, sie muss zuerst Nacherfüllung verlangen und eine angemessene Frist abwarten.",
      "Ja, weil jeder Mangel sofort zum Rücktritt berechtigt.",
      "Ja, weil Elektronik grundsätzlich nicht repariert werden muss.",
      "Der Vorrang der Nacherfüllung gibt dem Händler die Chance zur Reparatur oder Ersatzlieferung. Gründe für eine Entbehrlichkeit liegen nicht vor.",
    ],
    guided: [
      "Ein Fahrrad für 1 200 € hat einen Schaltungsfehler. Ohne Mangel ist es 1 200 € wert, mit Mangel 1 050 €. Berechne den geminderten Preis und erkläre die Formel.",
      "Nach § 441 Abs. 3 BGB gilt: geminderter Preis = Kaufpreis · wirklicher Wert : Wert ohne Mangel = 1 200 € · 1 050 € : 1 200 € = 1 050 €. Der Käufer kann 150 € zurückverlangen. Die Formel hält das Verhältnis von Preis und Wert aus dem Vertrag fest.",
    ],
    transfer: [
      "Formuliere ein Schreiben an einen Händler, der eine mangelhafte Waschmaschine geliefert hat. Verlange Nacherfüllung, setze eine Frist und erkläre, welche Rechte nach Fristablauf folgen.",
      "Sehr geehrte Damen und Herren, die am 4. Februar gelieferte Waschmaschine schleudert nicht. Damit ist sie mangelhaft (§ 434 BGB). Ich verlange nach §§ 437 Nr. 1, 439 BGB die Lieferung einer mangelfreien Maschine und setze Ihnen dafür eine Frist bis zum 20. Februar. Nach erfolglosem Fristablauf werde ich vom Vertrag zurücktreten oder den Kaufpreis mindern; Schadensersatz behalte ich mir vor. Die Frist sichert den Vorrang der Nacherfüllung und öffnet danach die weiteren Rechte aus § 437 Nr. 2 und 3 BGB.",
    ],
    cues: [
      "Beginne mit der Nacherfüllung und begründe ihren Vorrang.",
      "Prüfe Frist, Fehlschlagen und Erheblichkeit.",
      "Rechne die Minderung mit der Verhältnisformel nach.",
    ],
    sources: ["bgb"],
    law: [
      bgb("437", "§ 437 BGB", "Bei Mängeln kann der Käufer Nacherfüllung verlangen, zurücktreten oder mindern und Schadensersatz verlangen."),
      bgb("440", "§ 440 Satz 2 BGB", "Eine Nachbesserung gilt im Regelfall nach dem zweiten erfolglosen Versuch als fehlgeschlagen."),
      bgb("441", "§ 441 Abs. 3 BGB", "Der Preis sinkt im Verhältnis, in dem der Wert ohne Mangel zum wirklichen Wert gestanden hätte."),
    ],
    lab: "gewaehrleistung",
    practice: "minderung",
  }),
  lesson("verbrauchsgueterkauf", {
    title: "Verbrauchsgüterkauf: Beweislast und Versandrisiko",
    places: kauf(),
    hook: "Dein Kopfhörer geht nach fünf Monaten kaputt. Musst du beweisen, dass er schon beim Kauf fehlerhaft war?",
    explanation: [
      "Ein **Verbrauchsgüterkauf** liegt vor, wenn ein Verbraucher (§ 13 BGB) von einem Unternehmer (§ 14 BGB) eine Ware kauft (§ 474 BGB). Für ihn gelten Sonderregeln, von denen zum Nachteil des Verbrauchers nicht abgewichen werden darf (§ 476 BGB). Der Gesetzgeber will so das Ungleichgewicht an Wissen und Verhandlungsmacht ausgleichen.",
      "**Beweislastumkehr** (§ 477 BGB): Zeigt sich innerhalb eines Jahres nach Gefahrübergang ein vertragswidriger Zustand, wird vermutet, dass die Ware schon bei Gefahrübergang mangelhaft war. Bei lebenden Tieren gilt die Vermutung sechs Monate. Danach muss der Käufer den Mangel bei Gefahrübergang beweisen; seine Rechte verjähren aber erst nach zwei Jahren ab Ablieferung.",
      "**Gefahrübergang beim Versendungskauf** (§ 475 Abs. 2 BGB): Geht die Ware auf dem Versandweg verloren, trägt beim Verbrauchsgüterkauf grundsätzlich der Unternehmer das Risiko. Die Gefahr geht erst mit der Übergabe an den Verbraucher über, außer der Verbraucher hat selbst den Transporteur beauftragt, ohne dass ihn der Unternehmer zuvor benannt hat.",
      "**Sonderregeln zur Fristsetzung** (§ 475d BGB): Für Rücktritt und Schadensersatz muss der Verbraucher nicht ausdrücklich eine Frist setzen. Es genügt, dass eine angemessene Frist ab der Mitteilung des Mangels verstrichen ist, ohne dass der Unternehmer nacherfüllt hat.",
    ],
    example:
      "Kim kauft im Onlineshop eine Kamera. Das Paket geht beim Paketdienst verloren, den der Shop ausgesucht hat. Der Shop muss eine neue Kamera schicken, ohne nochmals Geld zu verlangen. Zeigt sich nach vier Monaten ein Sensorfehler, wird vermutet, dass er schon bei Übergabe angelegt war. Der Shop müsste das Gegenteil beweisen.",
    terms: [
      ["Verbrauchsgüterkauf", "Kauf einer Ware durch einen Verbraucher von einem Unternehmer (§ 474 BGB)."],
      ["Beweislastumkehr", "Vermutung, dass ein im ersten Jahr auftretender Mangel schon bei Gefahrübergang vorlag (§ 477 BGB)."],
      ["Gefahrübergang", "Zeitpunkt, ab dem der Käufer das Risiko von zufälligem Untergang und Verschlechterung trägt."],
    ],
    takeaway:
      "Beim Verbrauchsgüterkauf schützt das Gesetz den Verbraucher: Mängelvermutung im ersten Jahr, Versandrisiko beim Unternehmer und keine ausdrückliche Fristsetzung nötig.",
    diagram: [
      "Schutz beim Verbrauchsgüterkauf",
      "Verbraucher kauft Ware vom Unternehmer",
      "Versand: Risiko bleibt bis zur Übergabe beim Unternehmer",
      "Erstes Jahr: Mangel wird für den Gefahrübergang vermutet",
      "Bis zwei Jahre: Rechte bestehen, Käufer muss beweisen",
    ],
    check: [
      "Eine Schülerin kauft im Laden eine Konsole. Nach 14 Monaten zeigt sich ein Defekt. Was gilt?",
      "Die Vermutung des § 477 BGB greift nicht mehr; sie muss beweisen, dass der Mangel schon beim Kauf bestand.",
      "Ihre Rechte sind verjährt, weil ein Jahr vergangen ist.",
      "Der Händler muss weiterhin beweisen, dass die Konsole bei Übergabe einwandfrei war.",
      "Die Vermutung gilt ein Jahr, die Verjährung beträgt zwei Jahre. Dazwischen hat der Käufer Rechte, trägt aber die Beweislast.",
    ],
    sort: [
      ["Verbrauchsgüterkauf", "Eine Studentin kauft im Elektromarkt einen Laptop für ihr Studium.", "Verbraucherin kauft Ware vom Unternehmer."],
      ["Privatkauf", "Ein Schüler kauft auf dem Flohmarkt das Fahrrad seiner Nachbarin.", "Beide handeln privat; die Sonderregeln gelten nicht."],
      ["Kauf unter Unternehmern", "Eine Bäckerei kauft beim Großhändler einen Ofen.", "Beide handeln gewerblich."],
    ],
    case: [
      "Jan bestellt bei einem Onlinehändler Schuhe. Der Händler verschickt sie mit seinem Vertragspaketdienst. Das Paket kommt nie an. Der Händler meint, mit der Übergabe an den Paketdienst sei das Risiko auf Jan übergegangen.",
      "Wer trägt das Versandrisiko?",
      "Der Händler, weil beim Verbrauchsgüterkauf die Gefahr erst mit Übergabe an Jan übergeht.",
      "Jan, weil § 447 BGB das Risiko mit Übergabe an den Paketdienst auf den Käufer verlagert.",
      "Beide je zur Hälfte, weil keiner den Verlust verschuldet hat.",
      "§ 475 Abs. 2 BGB schränkt § 447 BGB ein. Jan hat den Paketdienst nicht selbst beauftragt.",
    ],
    guided: [
      "Erkläre an einem eigenen Beispiel, wie die Beweislastumkehr nach § 477 BGB einem Verbraucher hilft.",
      "Ein Verbraucher kauft einen Wasserkocher. Nach drei Monaten fällt das Heizelement aus. Ob der Fehler schon beim Kauf angelegt war, kann er kaum beweisen. Weil sich der Mangel im ersten Jahr zeigt, wird vermutet, dass er bei Gefahrübergang vorlag. Der Händler müsste etwa nachweisen, dass das Gerät falsch benutzt wurde.",
    ],
    transfer: [
      "Erörtere, warum der Gesetzgeber beim Verbrauchsgüterkauf strengere Regeln aufstellt als beim Kauf zwischen zwei Unternehmern.",
      "Verbraucher kennen die Technik und den Herstellungsprozess meist nicht und haben weniger Verhandlungsmacht. Ohne Beweislastumkehr müssten sie einen Fehler beweisen, den nur Fachleute erkennen. Unternehmer können Risiken dagegen einpreisen, versichern und beim Hersteller weitergeben. Deshalb verlagert das Gesetz Beweis- und Versandrisiko auf die Seite, die sie besser tragen kann. Der Preis dieser Schutzregeln sind höhere Kosten, die teils über die Preise an alle Kunden weitergegeben werden.",
    ],
    cues: [
      "Prüfe, ob Verbraucher und Unternehmer beteiligt sind.",
      "Nenne die passende Schutzvorschrift.",
      "Begründe mit der Absicht des Gesetzgebers.",
    ],
    sources: ["bgb"],
    law: [
      bgb("474", "§ 474 Abs. 1 BGB", "Verbrauchsgüterkäufe sind Verträge, durch die ein Verbraucher von einem Unternehmer eine Ware kauft."),
      bgb("477", "§ 477 Abs. 1 BGB", "Zeigt sich im ersten Jahr ein Mangel, wird vermutet, dass er schon bei Gefahrübergang vorlag; bei lebenden Tieren sechs Monate."),
      bgb("475", "§ 475 Abs. 2 BGB", "Beim Versendungskauf geht die Gefahr nur über, wenn der Verbraucher den Transporteur selbst beauftragt hat."),
      bgb("475d", "§ 475d Abs. 1 Nr. 1 BGB", "Eine Fristsetzung zur Nacherfüllung ist entbehrlich, wenn eine angemessene Frist ab Mitteilung des Mangels verstrichen ist."),
    ],
    lab: "beweislast",
  }),
  lesson("widerruf", {
    title: "Widerrufsrecht bei Fernabsatzverträgen",
    places: kauf(),
    hook: "Die online bestellte Jacke sitzt nicht. Musst du einen Grund angeben, um sie zurückzuschicken?",
    explanation: [
      "Ein **Fernabsatzvertrag** wird ausschließlich mit Fernkommunikationsmitteln geschlossen, etwa über einen Onlineshop, per E-Mail oder Telefon (§ 312c BGB). Bei ihm steht Verbrauchern ein **Widerrufsrecht** zu (§ 312g Abs. 1 BGB). Sie können die Ware vorher nicht prüfen; das Widerrufsrecht gleicht diesen Nachteil aus.",
      "Der Widerruf wird gegenüber dem Unternehmer erklärt und braucht **keine Begründung** (§ 355 Abs. 1 BGB). Die **Widerrufsfrist beträgt 14 Tage** und beginnt beim Warenkauf, sobald der Verbraucher die Ware erhalten hat. Sie beginnt nicht, bevor er ordnungsgemäß über sein Widerrufsrecht belehrt wurde (§ 356 Abs. 2 und 3 BGB). Ohne Belehrung erlischt das Recht spätestens zwölf Monate und 14 Tage nach dem regulären Fristbeginn (§ 356 Abs. 4 BGB). Zur Fristwahrung genügt die rechtzeitige Absendung.",
      "Nach dem Widerruf sind die Leistungen spätestens nach **14 Tagen** zurückzugewähren (§ 357 Abs. 1 BGB). Die Kosten der Rücksendung trägt der Verbraucher nur, wenn er darüber informiert wurde. Ausgenommen vom Widerrufsrecht sind unter anderem Maßanfertigungen, schnell verderbliche Waren und entsiegelte Hygieneartikel (§ 312g Abs. 2 BGB).",
    ],
    example:
      "Mia bestellt am 3. Mai online Sneaker; sie kommen am 6. Mai, die Belehrung liegt bei. Die Frist läuft 14 Tage ab Erhalt, also bis einschließlich 20. Mai. Schickt sie am 20. Mai eine Widerrufs-E-Mail ab, ist die Frist gewahrt. Hätte der Shop nicht belehrt, könnte sie noch bis zu zwölf Monate und 14 Tage nach Erhalt widerrufen.",
    terms: [
      ["Fernabsatzvertrag", "Vertrag, bei dem Verhandlung und Abschluss nur über Fernkommunikationsmittel laufen (§ 312c BGB)."],
      ["Widerrufsfrist", "14 Tage, beim Warenkauf ab Erhalt der Ware und nicht vor ordnungsgemäßer Belehrung (§§ 355, 356 BGB)."],
      ["Ausnahmen", "Kein Widerrufsrecht etwa bei Maßanfertigungen, verderblichen Waren und entsiegelten Hygieneartikeln (§ 312g Abs. 2 BGB)."],
    ],
    takeaway:
      "Bei Fernabsatzverträgen können Verbraucher binnen 14 Tagen ab Erhalt der Ware ohne Begründung widerrufen; fehlt die Belehrung, verlängert sich die Frist auf höchstens zwölf Monate und 14 Tage.",
    diagram: [
      "Widerruf im Onlinehandel",
      "Verbraucher bestellt per Fernkommunikation",
      "Ware erhalten und belehrt: 14 Tage laufen",
      "Widerruf ohne Begründung absenden",
      "Rückgewähr binnen 14 Tagen",
    ],
    check: [
      "Ab wann läuft die Widerrufsfrist bei einer online bestellten Ware, wenn ordnungsgemäß belehrt wurde?",
      "Ab dem Tag, an dem der Verbraucher die Ware erhalten hat.",
      "Ab dem Tag der Bestellung im Onlineshop.",
      "Ab dem Tag, an dem der Shop die Ware verschickt hat.",
      "Beim Verbrauchsgüterkauf beginnt die Frist nach § 356 Abs. 2 Nr. 1 Buchstabe a BGB mit dem Erhalt der Ware.",
    ],
    sort: [
      ["Widerruf möglich", "Online bestellte Turnschuhe in Standardgröße.", "Typischer Fernabsatzvertrag ohne Ausnahme."],
      ["Ausnahme: Maßanfertigung", "Online bestellte T-Shirts mit eigenem Namen bedruckt.", "Die Ware ist auf persönliche Bedürfnisse zugeschnitten."],
      ["Kein Fernabsatz", "Eine Jacke wird im Laden anprobiert und gekauft.", "Beide Seiten waren gleichzeitig anwesend."],
    ],
    case: [
      "Lukas bestellt online einen Rucksack, erhält ihn am 10. März mit Belehrung und meldet sich am 30. März: „Gefällt mir nicht, ich widerrufe.“",
      "Ist der Widerruf wirksam?",
      "Nein, die 14-tägige Frist ist am 24. März abgelaufen.",
      "Ja, weil Verbraucher online bestellte Ware immer zurückgeben dürfen.",
      "Ja, weil er einen Grund genannt hat.",
      "Die Frist begann mit Erhalt am 10. März und endete mit Ablauf des 24. März. Eine Begründung ändert daran nichts.",
    ],
    guided: [
      "Prüfe in drei Schritten, ob ein Widerrufsrecht besteht: Eine Verbraucherin bestellt per Telefon bei einem Versandhändler eine Lampe.",
      "Erstens schließt eine Verbraucherin mit einem Unternehmer einen Vertrag. Zweitens werden dafür nur Fernkommunikationsmittel genutzt, also liegt ein Fernabsatzvertrag nach § 312c BGB vor. Drittens greift keine Ausnahme nach § 312g Abs. 2 BGB. Sie hat ein Widerrufsrecht und kann binnen 14 Tagen ab Erhalt ohne Begründung widerrufen.",
    ],
    transfer: [
      "Formuliere eine knappe Widerrufserklärung an einen Onlineshop und erkläre, worauf es für die Wirksamkeit ankommt.",
      "Hiermit widerrufe ich den von mir abgeschlossenen Vertrag über den Kauf eines Rucksacks, bestellt am 3. März, erhalten am 6. März. Wirksam ist die Erklärung, wenn der Entschluss zum Widerruf eindeutig hervorgeht und sie innerhalb von 14 Tagen nach Erhalt abgesendet wird. Eine Begründung ist nicht erforderlich; die bloße Rücksendung ohne Erklärung reicht dagegen nicht.",
    ],
    cues: [
      "Prüfe Verbraucher, Unternehmer und Fernabsatz.",
      "Berechne Beginn und Ende der Frist.",
      "Prüfe Ausnahmen und Belehrung.",
    ],
    sources: ["bgb"],
    law: [
      bgb("312g", "§ 312g Abs. 1 BGB", "Bei Fernabsatzverträgen steht dem Verbraucher ein Widerrufsrecht nach § 355 BGB zu."),
      bgb("355", "§ 355 Abs. 1 und 2 BGB", "Der Widerruf braucht keine Begründung; die Frist beträgt 14 Tage, rechtzeitige Absendung genügt."),
      bgb("356", "§ 356 Abs. 4 BGB", "Das Widerrufsrecht erlischt spätestens zwölf Monate und 14 Tage nach dem regulären Fristbeginn."),
    ],
    lab: "widerruf",
  }),
  lesson("agb", {
    title: "Allgemeine Geschäftsbedingungen kontrollieren",
    places: advanced("1.2"),
    hook: "„Mit dem Kauf akzeptieren Sie unsere AGB.“ Was steht im Kleingedruckten, und gilt das wirklich alles?",
    explanation: [
      "**Allgemeine Geschäftsbedingungen** sind für viele Verträge vorformulierte Bedingungen, die eine Seite, der **Verwender**, der anderen stellt (§ 305 Abs. 1 BGB). Im Einzelnen ausgehandelte Klauseln sind keine AGB. AGB sparen Zeit, verschieben aber oft Risiken auf die Seite, die sie nicht liest.",
      "AGB werden nur Vertragsbestandteil, wenn der Verwender bei Vertragsschluss **ausdrücklich auf sie hinweist**, die andere Seite **zumutbar Kenntnis nehmen** kann und sie **einverstanden** ist (§ 305 Abs. 2 BGB). **Individuelle Absprachen haben Vorrang** (§ 305b BGB). **Überraschende Klauseln**, mit denen niemand rechnen muss, werden nicht Vertragsinhalt; Unklarheiten gehen zulasten des Verwenders (§ 305c BGB).",
      "Danach folgt die **Inhaltskontrolle**: § 309 BGB zählt Klauseln auf, die gegenüber Verbrauchern stets unwirksam sind, § 308 BGB Klauseln mit Wertungsspielraum, und § 307 BGB verbietet allgemein eine **unangemessene Benachteiligung**. Ist eine Klausel unwirksam, bleibt der Vertrag im Übrigen bestehen; an ihre Stelle tritt das Gesetz (§ 306 BGB).",
    ],
    example:
      "Ein Onlineshop schreibt in seine AGB: „Bei Mängeln ist nur ein Gutschein möglich.“ Gegenüber einer Verbraucherin weicht das zu ihrem Nachteil von §§ 437, 439 BGB ab; darauf kann sich der Shop nach § 476 BGB nicht berufen, und die Klausel benachteiligt sie unangemessen. Die Verbraucherin hat die gesetzlichen Mängelrechte; der Kaufvertrag selbst bleibt wirksam.",
    terms: [
      ["AGB", "Für eine Vielzahl von Verträgen vorformulierte Bedingungen, die der Verwender stellt (§ 305 Abs. 1 BGB)."],
      ["Einbeziehung", "Hinweis, zumutbare Kenntnisnahme und Einverständnis (§ 305 Abs. 2 BGB)."],
      ["Inhaltskontrolle", "Prüfung nach §§ 307 bis 309 BGB, ob eine Klausel unangemessen benachteiligt."],
    ],
    takeaway:
      "Prüfe AGB in drei Stufen: Liegen AGB vor, sind sie einbezogen, halten sie der Inhaltskontrolle stand? Unwirksame Klauseln ersetzt das Gesetz, der Vertrag bleibt bestehen.",
    diagram: [
      "AGB-Prüfung",
      "AGB im Sinne von § 305 Abs. 1 BGB?",
      "Wirksam einbezogen, nicht überraschend, kein Vorrang einer Absprache?",
      "Inhaltskontrolle: §§ 309, 308, 307 BGB",
      "Folge: Klausel entfällt, Gesetz gilt, Vertrag bleibt",
    ],
    check: [
      "Ein Händler sagt im Laden mündlich zwei Jahre Rückgaberecht zu, seine AGB nennen 14 Tage. Was gilt?",
      "Die mündliche Zusage, weil individuelle Absprachen Vorrang haben.",
      "Die AGB, weil sie schriftlich formuliert sind.",
      "Nichts von beidem, weil sich die Regeln widersprechen.",
      "Nach § 305b BGB geht die Individualabrede den AGB vor.",
    ],
    sort: [
      ["Nicht einbezogen", "Die AGB werden erst mit der Rechnung nach Vertragsschluss geschickt.", "Der Hinweis kam zu spät (§ 305 Abs. 2 BGB)."],
      ["Überraschende Klausel", "In den AGB eines Handyshops steht versteckt ein Zeitschriftenabo.", "Damit muss niemand rechnen (§ 305c Abs. 1 BGB)."],
      ["Unangemessene Benachteiligung", "Die AGB schließen Mängelrechte von Verbrauchern komplett aus.", "Das weicht von wesentlichen Grundgedanken des Gesetzes ab."],
    ],
    case: [
      "Ein Fitnessstudio lässt Mitglieder am Tresen einen Vertrag unterschreiben, der auf die aushängenden AGB verweist. Darin steht auf Seite 4: „Bei Umzug zahlt das Mitglied eine Bearbeitungsgebühr von 500 €.“",
      "Wie ist die Klausel zu beurteilen?",
      "Sie ist als überraschende oder unangemessen benachteiligende Klausel nicht wirksam; der Vertrag gilt im Übrigen.",
      "Sie gilt, weil das Mitglied unterschrieben hat.",
      "Der ganze Vertrag ist nichtig, weil eine Klausel unwirksam ist.",
      "Eine so hohe, versteckte Gebühr ist ungewöhnlich (§ 305c BGB) und benachteiligt unangemessen (§ 307 BGB). Nach § 306 BGB bleibt der Vertrag sonst bestehen.",
    ],
    guided: [
      "Nenne die drei Voraussetzungen, unter denen AGB nach § 305 Abs. 2 BGB Vertragsbestandteil werden, und gib je ein Beispiel.",
      "Erstens muss der Verwender ausdrücklich auf die AGB hinweisen, etwa mit einem Satz über dem Bestellknopf. Zweitens muss der Kunde zumutbar Kenntnis nehmen können, etwa über einen Link zum vollständigen Text. Drittens muss er einverstanden sein, etwa indem er nach dem Hinweis bestellt.",
    ],
    transfer: [
      "Erörtere, warum das Gesetz AGB einer Inhaltskontrolle unterwirft, obwohl die Kunden zugestimmt haben.",
      "Bei AGB verhandelt der Kunde nicht; er kann nur ganz zustimmen oder verzichten. Kaum jemand liest seitenlange Bedingungen, und der Verwender kann Risiken einseitig verschieben. Die Inhaltskontrolle stellt das Gleichgewicht her, das sonst durch Verhandeln entstünde. Sie schränkt die Vertragsfreiheit des Verwenders ein, um die tatsächliche Entscheidungsfreiheit des Kunden zu schützen.",
    ],
    cues: [
      "Prüfe die drei Stufen der AGB-Kontrolle.",
      "Nenne die genaue Vorschrift.",
      "Begründe mit fehlender Verhandlungsmacht.",
    ],
    sources: ["bgb"],
    law: [
      bgb("305", "§ 305 Abs. 2 BGB", "AGB werden nur Vertragsbestandteil nach Hinweis, zumutbarer Kenntnisnahme und Einverständnis."),
      bgb("305c", "§ 305c Abs. 1 BGB", "Überraschende Klauseln werden nicht Vertragsbestandteil."),
      bgb("307", "§ 307 Abs. 1 BGB", "Klauseln, die den Vertragspartner unangemessen benachteiligen, sind unwirksam."),
      bgb("306", "§ 306 Abs. 1 und 2 BGB", "Fällt eine Klausel weg, bleibt der Vertrag wirksam; es gilt das Gesetz."),
    ],
  }),
  lesson("auslegung", {
    title: "Subsumtion mit Abwägung: unbestimmte Tatbestandsmerkmale",
    places: advanced("1.2"),
    hook: "Was ist eine „angemessene“ Frist, wann ist ein Mangel „unerheblich“? Das Gesetz sagt es nicht in Zahlen.",
    explanation: [
      "Viele Tatbestandsmerkmale sind **unbestimmte Rechtsbegriffe**: „angemessene Frist“, „unerhebliche Pflichtverletzung“, „gewöhnliche Verwendung“. Der Gesetzgeber lässt sie offen, damit die Norm auf viele verschiedene Fälle passt. Bei der **Subsumtion** muss man sie deshalb auslegen und die Umstände des Falls abwägen.",
      "Zur **Auslegung** dienen vier klassische Methoden: der **Wortlaut**, die **Systematik** (Zusammenhang mit anderen Normen), die **Entstehungsgeschichte** und der **Sinn und Zweck** der Norm. Ergänzend orientiert man sich an der Rechtsprechung. Nach dem Bundesgerichtshof ist ein behebbarer Mangel in der Regel erheblich, wenn die Beseitigung mehr als 5 % des Kaufpreises kostet.",
      "In der Klausur zeigt sich das im **Gutachtenstil**: Merkmal nennen, Definition oder Maßstab herleiten, die für und gegen sprechenden Sachverhaltsangaben gegenüberstellen und dann begründet entscheiden. Beide Ergebnisse können vertretbar sein; entscheidend ist die Begründung.",
    ],
    example:
      "Eine Käuferin setzt dem Händler für die Reparatur eines Kühlschranks im Hochsommer eine Frist von drei Tagen. Für „angemessen“ spricht, dass Lebensmittel verderben und ein Kühlschrank im Alltag unverzichtbar ist. Dagegen spricht, dass Ersatzteile Lieferzeit brauchen. Wer die Dringlichkeit stark gewichtet, hält drei Tage für angemessen; wer die Ersatzteile betont, eher eine Woche. Eine zu kurze Frist ist übrigens nicht unwirksam, sondern setzt eine angemessene Frist in Gang.",
    terms: [
      ["Unbestimmter Rechtsbegriff", "Tatbestandsmerkmal mit offenem Inhalt, das im Einzelfall auszulegen ist."],
      ["Teleologische Auslegung", "Auslegung nach Sinn und Zweck der Norm."],
      ["Systematische Auslegung", "Auslegung aus dem Zusammenhang mit anderen Vorschriften."],
    ],
    takeaway:
      "Bei offenen Tatbestandsmerkmalen legst du den Begriff aus, sammelst Argumente aus dem Sachverhalt für und gegen und entscheidest begründet; vertretbar ist, was überzeugend begründet ist.",
    diagram: [
      "Abwägung im Gutachten",
      "Merkmal und Maßstab nennen",
      "Argumente dafür aus dem Sachverhalt",
      "Argumente dagegen aus dem Sachverhalt",
      "Gewichten und begründet entscheiden",
    ],
    check: [
      "Warum verwendet der Gesetzgeber Begriffe wie „angemessene Frist“ statt fester Zahlen?",
      "Damit die Norm auf sehr unterschiedliche Fälle passt und die Umstände berücksichtigt werden können.",
      "Weil feste Fristen im Zivilrecht verboten sind.",
      "Damit die Gerichte frei und ohne Begründung entscheiden können.",
      "Eine Woche kann für ein Sofa angemessen und für einen Kühlschrank im Sommer zu lang sein. Offene Begriffe erlauben Einzelfallgerechtigkeit.",
    ],
    sort: [
      ["Wortlaut", "„Unerheblich“ bedeutet sprachlich: nicht ins Gewicht fallend.", "Ausgangspunkt ist die Bedeutung des Wortes."],
      ["Systematik", "§ 441 BGB erlaubt die Minderung auch bei unerheblichen Mängeln, § 323 BGB den Rücktritt nicht.", "Der Zusammenhang der Normen erklärt die Abstufung."],
      ["Sinn und Zweck", "Der Verkäufer soll nicht wegen einer Kleinigkeit den ganzen Vertrag verlieren.", "Die Auslegung fragt nach dem Ziel der Norm."],
    ],
    case: [
      "Ein E-Bike für 3 000 € hat eine lose Kabelverbindung; die Reparatur kostet 90 €. Nach zwei erfolglosen Reparaturversuchen will der Käufer zurücktreten.",
      "Wie ist die Erheblichkeit nach dem Maßstab der Rechtsprechung zu beurteilen?",
      "Die Kosten liegen bei 3 % des Preises; nach der Regel ist der Mangel eher unerheblich, der Rücktritt also ausgeschlossen. Die Minderung bleibt möglich.",
      "Jeder Mangel nach zwei Reparaturversuchen ist erheblich, also ist der Rücktritt sicher möglich.",
      "Die Erheblichkeit ist ohne Bedeutung, weil die Nacherfüllung fehlgeschlagen ist.",
      "90 € von 3 000 € sind 3 %. Das liegt unter der Schwelle von 5 %. Besondere Umstände, etwa ein Sicherheitsrisiko, könnten anders gewichtet werden.",
    ],
    guided: [
      "Prüfe im Gutachtenstil, ob eine Frist von zwei Tagen für die Reparatur eines Laptops angemessen ist, den eine Schülerin dringend für ihre Abiturprüfungen braucht.",
      "Fraglich ist, ob zwei Tage angemessen sind. Angemessen ist eine Frist, in der ein redlicher Verkäufer die Reparatur bei zügigem Vorgehen schaffen kann. Für eine kurze Frist spricht die Dringlichkeit vor den Prüfungen. Dagegen spricht, dass Diagnose und Ersatzteile Zeit brauchen. Zwei Tage dürften zu kurz sein; die Frist setzt aber eine angemessene Frist von etwa einer Woche in Gang.",
    ],
    transfer: [
      "Erörtere, ob bei einem Neuwagen ein falsch lackiertes, aber funktionsfähiges Bauteil einen erheblichen Mangel darstellt. Wäge Argumente ab und triff eine begründete Entscheidung.",
      "Für Unerheblichkeit spricht, dass das Auto voll nutzbar ist und die Lackierung vielleicht günstig zu korrigieren ist. Für Erheblichkeit spricht, dass ein Neuwagenkäufer einwandfreie Optik erwarten darf und der Wiederverkaufswert sinkt; zudem kommt es auf die Kosten im Verhältnis zum Kaufpreis an. Liegen die Kosten unter 5 % des Preises, ist der Mangel nach der Regel unerheblich, sodass nur die Minderung bleibt. Eine abweichende Bewertung ist vertretbar, wenn die vereinbarte Farbe ausdrücklich wichtig war.",
    ],
    cues: [
      "Nenne Merkmal und Maßstab.",
      "Stelle Argumente beider Seiten aus dem Sachverhalt gegenüber.",
      "Gewichte sie und entscheide begründet.",
    ],
    sources: ["bgb"],
    law: [
      bgb("323", "§ 323 Abs. 5 Satz 2 BGB", "Bei einer unerheblichen Pflichtverletzung ist der Rücktritt ausgeschlossen."),
      bgb("441", "§ 441 Abs. 1 Satz 2 BGB", "Die Minderung ist auch bei unerheblichen Mängeln möglich."),
    ],
  }),
  lesson("vertragsfreiheit", {
    title: "Vertragsfreiheit und Schutzrecht in der Sozialen Marktwirtschaft",
    places: advanced("1.2"),
    hook: "Wer frei verhandeln kann, sollte frei entscheiden dürfen. Aber wie frei ist man, wenn man die AGB nicht lesen und nicht verhandeln kann?",
    explanation: [
      "Die **Vertragsfreiheit** ist ein Kern der Privatautonomie und der Marktwirtschaft. Sie umfasst die **Abschlussfreiheit** (ob und mit wem), die **Inhaltsfreiheit** (was) und weitgehend die **Formfreiheit** (wie). Im Grundgesetz ist sie über die allgemeine Handlungsfreiheit aus Art. 2 Abs. 1 GG geschützt.",
      "Vertragsfreiheit funktioniert gut, wenn beide Seiten ähnlich gut informiert und ähnlich stark sind. Ist das nicht so, kann der Stärkere die Bedingungen diktieren. Die **Soziale Marktwirtschaft** verbindet deshalb Marktfreiheit mit sozialem Ausgleich: **Schutzvorschriften** sollen die tatsächliche Freiheit der schwächeren Seite sichern.",
      "Beispiele sind das Widerrufsrecht im Fernabsatz, die Beweislastumkehr beim Verbrauchsgüterkauf, die AGB-Kontrolle und das Verbot, Mängelrechte zum Nachteil von Verbrauchern abzubedingen (§ 476 BGB). Das **Spannungsverhältnis**: Jede Schutzregel engt die Freiheit des anderen ein, verursacht Kosten und kann Preise erhöhen; zu wenig Schutz lässt Marktmacht ungebremst.",
    ],
    example:
      "Ein Onlinehändler würde gern das Widerrufsrecht ausschließen, weil Rücksendungen teuer sind. Das Gesetz verbietet es: Der Kunde kann die Ware vorher nicht prüfen. Der Händler preist die Kosten der Rücksendungen ein. Alle Kunden zahlen damit ein wenig mehr, auch jene, die nie widerrufen. Das ist der Preis für den Schutz.",
    terms: [
      ["Vertragsfreiheit", "Freiheit, über Abschluss, Partner, Inhalt und Form eines Vertrags selbst zu entscheiden."],
      ["Zwingendes Recht", "Vorschriften, von denen durch Vertrag nicht abgewichen werden kann, etwa § 476 BGB zugunsten von Verbrauchern."],
      ["Strukturelle Unterlegenheit", "Typisch schwächere Verhandlungsposition, etwa wegen Informationsnachteilen."],
    ],
    takeaway:
      "Schutzvorschriften begrenzen die Vertragsfreiheit des Stärkeren, um die tatsächliche Freiheit des Schwächeren zu sichern; sie haben Kosten und müssen abgewogen werden.",
    diagram: [
      "Zwei Ziele im Spannungsverhältnis",
      "Vertragsfreiheit: Selbstbestimmung, Effizienz, Wettbewerb",
      "Schutzfunktion: Ausgleich von Informations- und Machtgefälle",
      "Abwägung: so viel Freiheit wie möglich, so viel Schutz wie nötig",
    ],
    layout: "comparison",
    check: [
      "Warum widerspricht zwingender Verbraucherschutz nicht grundsätzlich dem Gedanken der Sozialen Marktwirtschaft?",
      "Weil sie Marktfreiheit mit sozialem Ausgleich verbindet und funktionierende Märkte informierte Entscheidungen voraussetzen.",
      "Weil die Soziale Marktwirtschaft Verträge grundsätzlich durch staatliche Zuteilung ersetzt.",
      "Weil Vertragsfreiheit im Grundgesetz nicht geschützt ist.",
      "Schutzregeln sollen die Voraussetzungen echter Freiheit sichern, nicht den Markt abschaffen.",
    ],
    sort: [
      ["Schutzfunktion", "Ein Verbraucher kann Mängelrechte vor einer Mängelmeldung nicht wirksam abbedingen.", "Zwingendes Recht schützt die schwächere Seite."],
      ["Vertragsfreiheit", "Zwei Unternehmen vereinbaren frei einen Preis für eine Maschine.", "Gleichstarke Partner regeln ihre Angelegenheiten selbst."],
      ["Kosten des Schutzes", "Händler kalkulieren Rücksendekosten in ihre Preise ein.", "Schutz verteilt Lasten auf alle Kunden."],
    ],
    case: [
      "Eine Partei fordert, alle Verbraucherschutzregeln beim Onlinekauf abzuschaffen, damit Preise sinken.",
      "Welche Einschätzung trifft das Spannungsverhältnis am besten?",
      "Preise könnten sinken, aber Verbraucher trügen Risiken, die sie kaum einschätzen können; das kann Vertrauen und Nachfrage im Onlinehandel senken.",
      "Ohne Schutzregeln steigen in jedem Fall alle Preise.",
      "Verbraucherschutz hat keinerlei Kosten, deshalb gibt es kein Gegenargument.",
      "Eine Abwägung nennt Vorteile und Nachteile. Schutz kostet etwas, schafft aber auch Vertrauen, das Märkte erst funktionieren lässt.",
    ],
    guided: [
      "Nenne je ein Argument für mehr Vertragsfreiheit und für mehr Schutzregeln beim Onlinekauf.",
      "Für mehr Vertragsfreiheit: Händler könnten günstigere Angebote ohne Widerrufsrecht machen, und Kunden könnten selbst wählen. Für mehr Schutz: Kunden können die Ware vor dem Kauf nicht prüfen und sind gegenüber großen Händlern unterlegen; das Widerrufsrecht gleicht dies aus und stärkt das Vertrauen in den Onlinehandel.",
    ],
    transfer: [
      "Erörtere an einem selbst gewählten Beispiel, ob eine bestehende Schutzregel des Kaufrechts gerechtfertigt ist.",
      "Beispiel Beweislastumkehr: Sie schützt Verbraucher, die versteckte Produktionsfehler nicht beweisen können, und setzt Anreize für Qualität. Sie belastet Händler mit Prozessrisiken und Kosten, die sich in Preisen niederschlagen, und kann Missbrauch durch falsche Behandlung der Ware begünstigen. Weil der Händler Risiken besser streuen und beim Hersteller weitergeben kann, überwiegen die Vorteile. Die zeitliche Begrenzung auf ein Jahr hält die Last zugleich in Grenzen.",
    ],
    cues: [
      "Nenne den Schutzzweck der Regel.",
      "Nenne die Einschränkung der Vertragsfreiheit und ihre Kosten.",
      "Wäge ab und urteile begründet.",
    ],
    sources: ["bgb"],
    law: [
      bgb("476", "§ 476 Abs. 1 BGB", "Von den Mängelrechten darf vor einer Mängelmeldung nicht zum Nachteil des Verbrauchers abgewichen werden."),
    ],
  }),
];
