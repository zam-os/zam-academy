import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

/** WWG LB 5 only: institutional economics and game theory. */
export const INSTITUTIONS = place({ WWG: "5" }, [
  {
    id: "institutionen",
    title: "Institutionen: die Spielregeln der Wirtschaft",
    intro: "Warum zahlt fast jeder an der Supermarktkasse, obwohl niemand jeden kontrolliert?",
    paragraphs: [
      "Die **Institutionenökonomik** fragt, wie Regeln das Verhalten von Menschen lenken. **Institutionen** sind Regeln mitsamt den Mechanismen, die sie durchsetzen; der Ökonom Douglass North nannte sie die „Spielregeln einer Gesellschaft“. Sie machen das Verhalten anderer berechenbar, senken Unsicherheit und setzen Anreize. Ohne Eigentumsrechte, Verträge und Vertrauen könnten Märkte kaum funktionieren.",
      "Man unterscheidet **interne Institutionen**, die in der Gesellschaft entstehen und von ihr selbst durchgesetzt werden, und **externe Institutionen**, die der Staat setzt und mit staatlicher Gewalt durchsetzt. Interne Institutionen sind etwa **Konventionen** wie das Anstehen an der Kasse, **ethische Regeln** wie Ehrlichkeit, deren Verletzung ein schlechtes Gewissen auslöst, **Sitten** wie Pünktlichkeit, deren Verletzung andere missbilligen, und **formelle private Regeln** wie Vereinssatzungen oder die Regeln einer Handelsplattform. Externe Institutionen sind Gesetze und Verordnungen, etwa das BGB oder das Steuerrecht; bei Verstößen drohen Strafe, Bußgeld oder Zwangsvollstreckung.",
      "Die institutionenökonomische Sicht **erweitert** bekanntes Wissen. Beispiel: Das Gewährleistungsrecht beim Kauf kennst du als Schutz des Käufers. Institutionenökonomisch betrachtet senkt es auch Kosten: Weil der Verkäufer für Mängel haftet, muss nicht jeder Käufer jede Ware selbst aufwendig prüfen. Ebenso lässt sich die Soziale Marktwirtschaft als Bündel von Institutionen verstehen: Eigentumsrechte, Vertragsfreiheit, Wettbewerbsrecht und Sozialversicherung. Wer politische Vorschläge beurteilt, fragt deshalb auch: Welche Anreize setzt die neue Regel, und wie verändert sie das Verhalten?",
    ],
    terms: [
      term("Institution", "Regel samt Durchsetzungsmechanismus, die menschliches Verhalten lenkt."),
      term("Interne Institution", "In der Gesellschaft entstandene Regel, die ohne staatliche Gewalt durchgesetzt wird, etwa eine Konvention oder Sitte."),
      term("Externe Institution", "Vom Staat gesetzte Regel, die mit staatlicher Gewalt durchgesetzt wird, etwa ein Gesetz."),
    ],
    visual: compare(
      "Interne und externe Institutionen",
      "Konvention: Anstehen an der Kasse · Durchsetzung: Unverständnis der anderen",
      "Ethische Regel: nicht lügen · Durchsetzung: eigenes Gewissen",
      "Formelle private Regel: Satzung eines Vereins · Durchsetzung: Ausschluss",
      "Externe Institution: Gesetz · Durchsetzung: Staat mit Bußgeld, Strafe, Vollstreckung",
    ),
    takeaway:
      "Institutionen sind Regeln mit Durchsetzung; sie senken Unsicherheit und setzen Anreize. Interne Institutionen setzt die Gesellschaft selbst durch, externe der Staat. Die institutionenökonomische Sicht fragt bei jeder Regel nach ihren Anreizen.",
    quiz: check(
      "Ein Sportverein schließt ein Mitglied aus, weil es wiederholt seine Beiträge nicht bezahlt hat. Um welche Art von Institution handelt es sich?",
      "Eine interne Institution: eine formelle private Regel, die der Verein selbst durchsetzt",
      ["Eine externe Institution, weil Vereine vom Staat gegründet werden", "Gar keine Institution, weil kein Gesetz betroffen ist"],
      "Satzungen sind private Regeln; durchgesetzt werden sie vom Verein, nicht vom Staat.",
    ),
    workshop: sort(
      "Intern oder extern?",
      "Ordne jede Regel zu.",
      ["Interne Institution", "Externe Institution"],
      [
        ["Man begrüßt sich bei einem Vorstellungsgespräch mit Handschlag.", 0, "Eine Konvention, ohne staatliche Durchsetzung."],
        ["Wer bei Rot über die Ampel fährt, zahlt ein Bußgeld.", 1, "Ein Gesetz, staatlich durchgesetzt."],
        ["Eine Onlineplattform sperrt Verkäufer mit vielen schlechten Bewertungen.", 0, "Eine formelle private Regel der Plattform."],
        ["Arbeitgeber müssen den Mindestlohn zahlen.", 1, "Gesetzliche Pflicht mit staatlicher Kontrolle."],
        ["Man gibt geliehene Bücher pünktlich zurück, sonst verliert man das Vertrauen der Freunde.", 0, "Eine Sitte, durchgesetzt durch soziale Kontrolle."],
        ["Eine Steuerhinterziehung wird strafrechtlich verfolgt.", 1, "Staatliches Strafrecht."],
      ],
      "Entscheidend ist nicht die Wichtigkeit der Regel, sondern wer sie setzt und wer sie durchsetzt.",
    ),
    casework: file(
      "Die Kasse des Vertrauens",
      "Ein Bauer stellt an der Straße einen Stand mit Erdbeeren und eine offene Kasse auf. Ein Schild bittet: „3 € pro Schale. Bitte in die Kasse.“ Fast alle zahlen.",
      [
        decide(
          "Welche Institution sorgt hier vor allem dafür, dass gezahlt wird?",
          "Eine interne Institution: die ethische Regel, nicht zu stehlen, und die Sorge um den Ruf",
          "Eine externe Institution: Die Polizei kontrolliert jeden Kunden.",
          "Kontrolle fehlt; es wirken Gewissen und soziale Normen.",
        ),
        decide(
          "Was würde der Bauer vermutlich tun, wenn immer mehr Kunden nicht zahlen?",
          "Er würde eine Kamera aufstellen oder den Stand besetzen: Er ersetzt Vertrauen durch Kontrolle, was Kosten verursacht.",
          "Nichts, weil Institutionen keine Rolle spielen.",
          "Wenn interne Institutionen versagen, werden teurere Durchsetzungsmechanismen nötig.",
        ),
      ],
      "Vertrauen ist eine billige Institution. Wo es fehlt, braucht es Kontrolle, Verträge und Gerichte, die Kosten verursachen.",
    ),
    tasks: {
      1: write(
        "Erkläre den Begriff Institution und den Unterschied zwischen internen und externen Institutionen an je einem Beispiel.",
        ["Wer setzt die Regel, wer setzt sie durch?", "Welche Folgen hat ein Verstoß?"],
        "Eine Institution ist eine Regel, die zusammen mit ihrer Durchsetzung das Verhalten von Menschen lenkt. Interne Institutionen entstehen in der Gesellschaft und werden von ihr durchgesetzt, etwa die Sitte, pünktlich zu sein; wer ständig zu spät kommt, wird von anderen missbilligt. Externe Institutionen setzt der Staat und setzt sie mit Gewalt durch, etwa die Steuerpflicht; wer nicht zahlt, muss mit Zwangsvollstreckung oder Strafe rechnen.",
        ["Definiert Institution", "Unterscheidet intern und extern nach Setzung und Durchsetzung", "Nennt passende Beispiele"],
      ),
      2: write(
        "Analysiere den gesetzlichen Mindestlohn aus institutionenökonomischer Sicht: Welche Anreize setzt diese Institution für Beschäftigte, Unternehmen und den Staat?",
        ["Wie ändert sich das Verhalten jeder Gruppe?", "Welche internen Institutionen könnten ihn umgehen?"],
        "Der Mindestlohn ist eine externe Institution. Für Beschäftigte setzt er einen Anreiz, auch einfache Arbeit aufzunehmen, weil sie sich mehr lohnt. Unternehmen haben einen Anreiz, Arbeit produktiver zu machen oder einfache Tätigkeiten zu automatisieren, und manche versuchen, ihn durch unbezahlte Überstunden zu umgehen. Der Staat muss kontrollieren, was Kosten verursacht, spart aber Ausgaben für aufstockende Sozialleistungen. Die Sicht zeigt, dass eine Regel nur so gut wirkt wie ihre Durchsetzung.",
        ["Ordnet den Mindestlohn als externe Institution ein", "Analysiert Anreize für mindestens zwei Gruppen", "Bezieht Durchsetzung und Umgehung ein"],
      ),
    },
    sourceIds: ["bgb", "bpb-lexikon"],
  },
  {
    id: "transaktionskosten",
    title: "Beschränkte Rationalität und Transaktionskosten",
    intro: "Ein gebrauchtes Fahrrad kostet 200 €. Was kostet es wirklich, wenn man Suche, Fahrt und Ärger mitzählt?",
    paragraphs: [
      "Die klassische Ökonomik nimmt oft an, dass Menschen vollständig informiert sind und stets die beste Wahl treffen. Die Institutionenökonomik geht von **beschränkter Rationalität** aus: Menschen wollen vernünftig entscheiden, haben aber nur begrenzte Informationen, begrenzte Zeit und begrenzte Fähigkeiten, alles zu durchdenken. Statt der besten Lösung wählen sie oft eine zufriedenstellende. Der Ökonom Herbert Simon hat diesen Gedanken geprägt.",
      "Deshalb ist jeder Tausch mit **Transaktionskosten** verbunden, also Kosten, die beim Austausch über den Markt neben dem Preis entstehen. **Such- und Informationskosten**: Wer bietet was zu welchem Preis und in welcher Qualität? **Verhandlungs- und Vertragskosten**: Bedingungen aushandeln, Verträge prüfen. **Kontroll- und Durchsetzungskosten**: prüfen, ob geliefert wird, Mängel reklamieren, notfalls klagen. Beispiel: Für ein gebrauchtes Fahrrad zu 200 € vergleichst du zwei Stunden Anzeigen, fährst für 8 € zur Besichtigung, prüfst Bremsen und Rahmen und handelst den Preis aus. Ist das Rad defekt, kosten Reklamation und Streit weitere Zeit und Nerven.",
      "Institutionen können Transaktionskosten senken. Gesetzliche Gewährleistung erspart aufwendige Einzelverträge, Bewertungssysteme auf Plattformen senken Suchkosten, Normen und Gütesiegel machen Qualität erkennbar, und Gerichte sorgen dafür, dass Verträge durchsetzbar sind. Der Ökonom Ronald Coase erklärte mit Transaktionskosten sogar, warum es Unternehmen gibt: Manche Aufgaben erledigt man günstiger im eigenen Betrieb, statt sie jedes Mal über den Markt einzukaufen. Ob ein Unternehmen selbst herstellt oder zukauft, hängt deshalb auch von den Transaktionskosten ab.",
    ],
    terms: [
      term("Beschränkte Rationalität", "Menschen wollen vernünftig entscheiden, sind aber durch Informationen, Zeit und Denkvermögen begrenzt."),
      term("Transaktionskosten", "Kosten, die neben dem Preis bei einem Austausch über den Markt entstehen, etwa für Suche, Verhandlung und Kontrolle."),
      term("Gütesiegel", "Kennzeichen, das bestimmte geprüfte Eigenschaften eines Produkts bestätigt und so Informationskosten senkt."),
    ],
    visual: sequence(
      "Transaktionskosten eines Kaufs",
      "Vor dem Kauf: suchen und vergleichen",
      "Beim Kauf: verhandeln und Vertrag schließen",
      "Nach dem Kauf: Lieferung und Qualität kontrollieren",
      "Bei Problemen: reklamieren und durchsetzen",
    ),
    takeaway:
      "Menschen sind nur beschränkt rational. Deshalb verursacht jeder Tausch Transaktionskosten für Suche, Verhandlung und Kontrolle. Institutionen wie Gewährleistungsrecht, Bewertungen und Gütesiegel senken sie.",
    quiz: check(
      "Du liest vor dem Kauf eines Laptops eine Stunde lang Testberichte. Welche Kosten entstehen dir?",
      "Such- und Informationskosten",
      ["Durchsetzungskosten", "Produktionskosten des Herstellers"],
      "Die Zeit für Vergleich und Information vor dem Kauf gehört zu den Such- und Informationskosten.",
    ),
    workshop: sort(
      "Welche Transaktionskosten?",
      "Ordne jede Tätigkeit zu.",
      ["Such- und Informationskosten", "Verhandlungs- und Vertragskosten", "Kontroll- und Durchsetzungskosten"],
      [
        ["Eine Firma lässt einen Liefervertrag von einer Anwältin prüfen.", 1, "Kosten, um den Vertrag zu schließen."],
        ["Ein Käufer vergleicht die Preise von zehn Onlineshops.", 0, "Kosten, um Informationen zu gewinnen."],
        ["Ein Kunde reklamiert eine defekte Kaffeemaschine und schreibt mehrere E-Mails.", 2, "Kosten, um seine Rechte durchzusetzen."],
        ["Ein Wareneingangskontrolleur prüft jede Lieferung auf Mängel.", 2, "Kontrolle nach Vertragsschluss."],
        ["Eine Studentin besichtigt fünf Wohnungen, bevor sie einen Mietvertrag unterschreibt.", 0, "Suche und Information vor der Entscheidung."],
        ["Zwei Unternehmen handeln wochenlang über Preis und Liefertermin.", 1, "Verhandlung vor Vertragsschluss."],
      ],
      "Transaktionskosten entstehen vor, während und nach einem Austausch.",
    ),
    casework: file(
      "Selbst machen oder einkaufen?",
      "Eine Bäckereikette braucht jede Woche neue Plakate für Angebote. Eine Agentur verlangt je Plakat 80 €; jedes Mal muss aber ein Auftrag abgestimmt, kontrolliert und oft nachgebessert werden. Eine eigene Grafikerin würde 3 500 € im Monat kosten.",
      [
        decide(
          "Welche Kosten übersieht man, wenn man nur die 80 € betrachtet?",
          "Die Transaktionskosten für Abstimmung, Kontrolle und Nachbesserung",
          "Die Kosten für Mehl und Butter",
          "Neben dem Preis entstehen bei jedem Auftrag Kosten der Zusammenarbeit über den Markt.",
        ),
        decide(
          "Wann lohnt sich die eigene Grafikerin eher?",
          "Wenn viele Aufträge anfallen und die Abstimmung mit der Agentur aufwendig ist",
          "Wenn kaum Plakate gebraucht werden",
          "Hohe Transaktionskosten bei häufigem Bedarf sprechen für Eigenfertigung.",
        ),
      ],
      "Die Entscheidung zwischen Eigenfertigung und Zukauf hängt nicht nur vom Preis, sondern auch von den Transaktionskosten ab.",
    ),
    tasks: {
      1: write(
        "Erkläre am Kauf eines gebrauchten Fahrrads die drei Arten von Transaktionskosten.",
        ["Was tust du vor, beim und nach dem Kauf?", "Welche Kosten entstehen dabei außer dem Preis?"],
        "Vor dem Kauf entstehen Such- und Informationskosten: Ich vergleiche Anzeigen und fahre zur Besichtigung. Beim Kauf entstehen Verhandlungs- und Vertragskosten: Ich handle den Preis aus und setze einen kurzen Kaufvertrag auf. Nach dem Kauf entstehen Kontroll- und Durchsetzungskosten: Ist das Rad defekt, muss ich den Verkäufer kontaktieren und meine Rechte durchsetzen. All das kostet Zeit und Geld zusätzlich zu den 200 €.",
        ["Nennt alle drei Arten", "Ordnet jeder eine Tätigkeit zu", "Grenzt sie vom Preis ab"],
      ),
      2: write(
        "Analysiere, wie Bewertungssysteme auf Onlineplattformen Transaktionskosten senken, und beurteile ihre Grenzen vor dem Hintergrund beschränkter Rationalität.",
        ["Welche Kosten sparen Käufer?", "Wie gut können Menschen Bewertungen einschätzen?"],
        "Bewertungen senken Such- und Informationskosten, weil Käufer nicht jeden Verkäufer selbst prüfen müssen. Sie senken auch Durchsetzungskosten, weil Verkäufer um ihren Ruf fürchten und sich deshalb an Absprachen halten. Grenzen: Bewertungen können gefälscht sein, und Menschen achten wegen beschränkter Rationalität oft nur auf die Sternezahl, ohne die Texte zu lesen. Bewertungssysteme sind daher eine nützliche Institution, brauchen aber Regeln gegen Fälschungen.",
        ["Erklärt die gesenkten Kosten", "Bezieht beschränkte Rationalität ein", "Beurteilt Grenzen begründet"],
      ),
    },
    sourceIds: ["bgb"],
  },
  {
    id: "informationsasymmetrien",
    title: "Informationsasymmetrien: Prinzipal und Agent",
    intro: "Der Verkäufer weiß, dass der Wagen ölt. Der Käufer weiß es nicht. Was macht das mit einem Markt?",
    paragraphs: [
      "Oft weiß eine Seite mehr als die andere: Es besteht eine **Informationsasymmetrie**. Die **Prinzipal-Agent-Theorie** beschreibt Beziehungen, in denen ein **Prinzipal** (Auftraggeber) einen **Agenten** (Beauftragten) einsetzt, der besser informiert ist und eigene Interessen verfolgen kann: Arbeitgeber und Beschäftigte, Versicherung und Versicherte, Patient und Ärztin, Aktionäre und Management.",
      "Vor Vertragsschluss können Eigenschaften verborgen sein. Das führt zu **adverser Selektion**, also einer Negativauslese. Der Ökonom George Akerlof zeigte das am Gebrauchtwagenmarkt. Beispiel: Ein guter Wagen ist Käufern 10 000 € wert, ein mangelhafter nur 4 000 €. Wissen Käufer nicht, welcher Wagen gut ist, zahlen sie höchstens den Durchschnittswert. Sind nur die Hälfte der Wagen gut, sind das 7 000 €. Wer einen guten Wagen hat und ihn nicht unter 8 000 € abgeben will, zieht sich zurück. Übrig bleiben mangelhafte Wagen, und der Preis fällt auf 4 000 €: Schlechte Qualität verdrängt gute. Nach Vertragsschluss können Handlungen verborgen sein. Dann droht **moralisches Risiko** (moral hazard): Wer versichert ist, passt womöglich weniger auf.",
      "Gegen beide Probleme helfen Institutionen und Vertragsgestaltung. Die besser informierte Seite kann **Signale** senden, etwa Zeugnisse, Garantien oder ein unabhängiges Gutachten. Die schlechter informierte Seite kann **prüfen** (Screening), etwa mit Probezeit oder Gesundheitsfragen. **Anreize** wie eine Selbstbeteiligung bei der Versicherung oder eine Erfolgsbeteiligung für Manager richten die Interessen des Agenten an denen des Prinzipals aus. Auch der Staat greift ein: mit Gewährleistungsrecht, Informationspflichten oder einer Versicherungspflicht, die verhindert, dass nur die Risikoreichen sich versichern.",
    ],
    terms: [
      term("Informationsasymmetrie", "Eine Marktseite weiß mehr über Eigenschaften oder Verhalten als die andere."),
      term("Adverse Selektion", "Negativauslese vor Vertragsschluss: Wegen verborgener Eigenschaften ziehen sich gute Anbieter oder Kunden zurück."),
      term("Moralisches Risiko", "Nach Vertragsschluss verhält sich der Agent riskanter oder nachlässiger, weil der Prinzipal sein Verhalten nicht sieht."),
    ],
    visual: compare(
      "Zwei Probleme, verschiedene Lösungen",
      "Vor Vertragsschluss: verborgene Eigenschaften führen zu adverser Selektion",
      "Lösungen: Signale wie Gutachten und Garantien, Prüfung, Versicherungspflicht",
      "Nach Vertragsschluss: verborgenes Handeln führt zu moralischem Risiko",
      "Lösungen: Selbstbeteiligung, Erfolgsbeteiligung, Kontrolle",
    ),
    takeaway:
      "Informationsasymmetrien führen vor Vertragsschluss zu adverser Selektion und danach zu moralischem Risiko. Signale, Prüfung, Anreizverträge und staatliche Regeln wie Gewährleistung oder Versicherungspflicht mildern sie.",
    quiz: check(
      "Nach Abschluss einer Vollkaskoversicherung parkt jemand sein Auto sorgloser in engen Gassen. Wie nennt man das?",
      "Moralisches Risiko",
      ["Adverse Selektion", "Beschränkte Rationalität"],
      "Das riskantere Verhalten zeigt sich erst nach Vertragsschluss und ist für die Versicherung nicht sichtbar.",
    ),
    workshop: sort(
      "Adverse Selektion oder moralisches Risiko?",
      "Ordne jeden Fall zu.",
      ["Adverse Selektion", "Moralisches Risiko"],
      [
        ["Eine Zahnzusatzversicherung ohne Wartezeit wird vor allem von Menschen abgeschlossen, die schon wissen, dass sie Behandlungen brauchen.", 0, "Die Risikoreichen wählen sich vor Vertragsschluss selbst aus."],
        ["Ein Angestellter im Homeoffice arbeitet weniger, weil niemand es sieht.", 1, "Verborgenes Handeln nach Vertragsschluss."],
        ["Ein Bewerber verschweigt im Vorstellungsgespräch, dass er oft unzuverlässig ist.", 0, "Eine verborgene Eigenschaft vor Vertragsschluss."],
        ["Ein Manager geht riskante Geschäfte ein, weil Verluste die Aktionäre tragen, Gewinne aber seinen Bonus erhöhen.", 1, "Seine Interessen weichen nach Vertragsschluss von denen der Eigentümer ab."],
        ["Auf einem Gebrauchtwagenmarkt ohne Gutachten verkaufen Besitzer guter Wagen privat statt dort.", 0, "Gute Qualität verschwindet vom Markt."],
      ],
      "Die Unterscheidung bestimmt die Lösung: Vor Vertragsschluss helfen Signale und Prüfung, danach Anreize und Kontrolle.",
    ),
    casework: file(
      "Die Fahrradversicherung",
      "Eine Versicherung bietet Schülern eine Diebstahlversicherung für Fahrräder an, ohne Selbstbeteiligung. Nach einem Jahr stellt sie fest: Viele Versicherte schließen ihr Rad nicht mehr ab, und vor allem Schüler aus Gegenden mit vielen Diebstählen haben abgeschlossen.",
      [
        decide(
          "Welches Problem zeigt sich darin, dass Versicherte ihr Rad nicht mehr abschließen?",
          "Moralisches Risiko",
          "Adverse Selektion",
          "Das Verhalten ändert sich nach Vertragsschluss, weil der Schaden versichert ist.",
        ),
        decide(
          "Welches Problem zeigt die Zusammensetzung der Kunden?",
          "Adverse Selektion: Vor allem Risikoreiche haben sich versichert.",
          "Moralisches Risiko, weil die Kunden schon vorher Räder hatten.",
          "Wer sein Risiko besser kennt, entscheidet vor Vertragsschluss.",
        ),
        decide(
          "Welche Vertragsänderung hilft gegen das erste Problem?",
          "Eine Selbstbeteiligung und die Pflicht, ein geprüftes Schloss zu nutzen",
          "Ein noch niedrigerer Beitrag für alle",
          "Die Selbstbeteiligung gibt Versicherten wieder einen Anreiz, aufzupassen.",
        ),
      ],
      "Gute Verträge berücksichtigen Informationsasymmetrien: Sie setzen Anreize und prüfen Risiken, bevor der Schaden eintritt.",
    ),
    tasks: {
      1: write(
        "Erkläre am Gebrauchtwagenmarkt, wie adverse Selektion entsteht.",
        ["Was wissen Käufer und Verkäufer?", "Warum ziehen sich Besitzer guter Wagen zurück?"],
        "Verkäufer wissen, ob ihr Wagen gut oder mangelhaft ist, Käufer nicht. Käufer zahlen deshalb nur den Durchschnittswert, etwa 7 000 €, wenn die Hälfte der Wagen gut ist. Besitzer guter Wagen, die mindestens 8 000 € wollen, verkaufen zu diesem Preis nicht. Es bleiben vor allem mangelhafte Wagen, der Durchschnittswert sinkt weiter, bis nur noch schlechte Wagen zu 4 000 € gehandelt werden.",
        ["Beschreibt die Informationsasymmetrie", "Erklärt den Rückzug guter Anbieter", "Zeigt die Abwärtsspirale"],
      ),
      2: write(
        "Analysiere die gesetzliche Krankenversicherungspflicht als Antwort auf eine Informationsasymmetrie und beurteile, ob sie zugleich moralisches Risiko erzeugen kann.",
        ["Wer würde sich ohne Pflicht versichern?", "Wie verhalten sich Versicherte, wenn Arztbesuche nichts kosten?"],
        "Ohne Pflicht würden sich vor allem Menschen versichern, die ihr hohes Krankheitsrisiko kennen; die Beiträge stiegen, Gesunde stiegen aus, und die Versicherung bräche zusammen. Die Pflicht verhindert diese adverse Selektion, weil alle einzahlen. Sie kann aber moralisches Risiko erzeugen, wenn Versicherte Leistungen nutzen, die sie selbst bezahlt nicht in Anspruch nähmen. Zuzahlungen sollen das begrenzen. Ich halte die Pflicht für richtig, weil ohne sie gerade Kranke ohne Schutz blieben.",
        ["Erklärt die adverse Selektion ohne Pflicht", "Analysiert moralisches Risiko", "Begründet ein Urteil"],
      ),
    },
    lab: "lemons",
    sourceIds: ["bgb", "bafin"],
  },
  {
    id: "gefangenendilemma",
    title: "Das Gefangenendilemma: wenn Klugheit allen schadet",
    intro: "Zwei Tankstellen könnten beide gut verdienen. Warum unterbieten sie sich trotzdem?",
    paragraphs: [
      "Die **Spieltheorie** untersucht Entscheidungen, deren Ergebnis auch davon abhängt, was andere tun. Ein **Spiel** besteht aus Spielern, ihren Strategien und den Auszahlungen. Für zwei Spieler mit je zwei Strategien stellt man es in einer **2x2-Matrix** dar: Die Zeilen sind die Strategien von A, die Spalten die von B, in jedem Feld steht links die Auszahlung von A und rechts die von B.",
      "Beispiel: Zwei Tankstellen am selben Ort können den Preis halten oder unterbieten. Halten beide, verdient jede 3 Einheiten. Unterbietet eine, während die andere hält, bekommt sie 5, die andere 0. Unterbieten beide, verdient jede 1. Für Tankstelle A gilt: Hält B den Preis, bringt Unterbieten 5 statt 3; unterbietet B, bringt Unterbieten 1 statt 0. Unterbieten ist also immer besser: eine **dominante Strategie**; Preishalten ist **dominiert**. Für B gilt dasselbe. Beide unterbieten und erhalten je 1. Dieses Ergebnis ist ein **Nash-Gleichgewicht**: Keiner kann sich verbessern, indem er allein seine Strategie ändert. Es ist aber nicht **pareto-optimal**, denn beim gemeinsamen Preishalten stünden beide besser da.",
      "Das ist das **Gefangenendilemma**: Jeder handelt für sich klug, und gemeinsam stehen alle schlechter da. Es steckt in vielen realen Situationen: beim Klimaschutz, wo jedes Land hofft, dass die anderen Emissionen senken; bei Rüstungswettläufen; beim Doping im Sport. Institutionen können das Dilemma lösen, etwa verbindliche Abkommen mit Sanktionen. Manchmal soll es aber bestehen bleiben: Das Kartellverbot verhindert, dass Unternehmen durch Absprachen aus dem Dilemma fliehen, denn ihre „Kooperation“ ginge zulasten der Kunden.",
    ],
    terms: [
      term("Dominante Strategie", "Strategie, die für einen Spieler besser ist, egal was der andere tut."),
      term("Nash-Gleichgewicht", "Strategienkombination, bei der kein Spieler sich verbessern kann, indem er allein seine Strategie ändert."),
      term("Pareto-Optimum", "Zustand, in dem niemand bessergestellt werden kann, ohne einen anderen schlechterzustellen."),
    ],
    visual: compare(
      "Die Tankstellen-Matrix (Auszahlungen A | B)",
      "Beide halten den Preis: 3 | 3 (pareto-optimal)",
      "A hält, B unterbietet: 0 | 5",
      "A unterbietet, B hält: 5 | 0",
      "Beide unterbieten: 1 | 1 (Nash-Gleichgewicht)",
    ),
    takeaway:
      "Im Gefangenendilemma hat jeder Spieler eine dominante Strategie. Das Nash-Gleichgewicht ist nicht pareto-optimal: Alle stünden mit Kooperation besser da. Institutionen mit verbindlichen Regeln und Sanktionen können das Dilemma lösen oder es, wie beim Kartellverbot, bewusst erhalten.",
    quiz: check(
      "Warum ist das Nash-Gleichgewicht im Gefangenendilemma nicht pareto-optimal?",
      "Weil beide besser dastünden, wenn sie kooperierten, keiner aber allein den Anreiz dazu hat",
      ["Weil es in diesem Spiel gar kein Nash-Gleichgewicht gibt", "Weil einer der beiden Spieler immer verliert"],
      "Gemeinsames Preishalten (3 | 3) stellt beide besser als das Gleichgewicht (1 | 1), ist aber nicht stabil.",
    ),
    workshop: sort(
      "Steckt ein Gefangenendilemma dahinter?",
      "Ordne jeden Fall zu.",
      ["Gefangenendilemma", "Kein Gefangenendilemma"],
      [
        ["Jedes Land würde vom Klimaschutz aller profitieren, spart aber selbst lieber Kosten.", 0, "Individuell lohnt Nichtstun, gemeinsam lohnt Klimaschutz."],
        ["Zwei Sportler könnten fair antreten, greifen aber aus Angst vor dem anderen zu Doping.", 0, "Doping ist für jeden dominant, beide stünden ohne besser da."],
        ["Zwei Freunde verabreden sich und wollen beide ins selbe Kino.", 1, "Ihre Interessen stimmen überein; es geht nur um Abstimmung."],
        ["Bei einer Gruppenarbeit hofft jeder, dass die anderen die Arbeit machen.", 0, "Trittbrettfahren ist für jeden verlockend, das Ergebnis leidet."],
        ["Ein Käufer und ein Verkäufer einigen sich auf einen Preis, der beiden passt.", 1, "Ein freiwilliger Tausch zum beiderseitigen Vorteil."],
      ],
      "Typisch für das Dilemma: Was für jeden einzeln klug ist, ist für alle zusammen schlecht.",
    ),
    casework: file(
      "Die zwei Tankstellen",
      "Für die beiden Tankstellen gilt die Matrix aus der Erklärung: Beide halten den Preis 3 | 3, einer unterbietet 5 | 0 bzw. 0 | 5, beide unterbieten 1 | 1.",
      [
        decide(
          "Was ist für Tankstelle A die beste Antwort, wenn B den Preis hält?",
          "Unterbieten, denn 5 ist mehr als 3",
          "Preis halten, denn Fairness lohnt sich immer",
          "A vergleicht nur die eigenen Auszahlungen in der Spalte von B.",
        ),
        decide(
          "Warum ist „beide halten den Preis“ kein Nash-Gleichgewicht?",
          "Jede Tankstelle könnte sich allein durch Unterbieten von 3 auf 5 verbessern.",
          "Weil die Auszahlungen dort am niedrigsten sind",
          "Ein Nash-Gleichgewicht verlangt, dass keiner einseitig abweichen will.",
        ),
        decide(
          "Dürfen die Tankstellen das Dilemma durch eine Preisabsprache lösen?",
          "Nein, Preisabsprachen sind nach dem Kartellrecht verboten.",
          "Ja, Absprachen sind immer erlaubt, wenn beide zustimmen.",
          "Das Kartellverbot hält das Dilemma bewusst aufrecht, damit Kunden niedrige Preise zahlen.",
        ),
      ],
      "Spieltheorie erklärt, warum Konkurrenten unterbieten, und warum die Rechtsordnung das zum Schutz der Kunden so haben will.",
    ),
    tasks: {
      1: write(
        "Erkläre an der Tankstellen-Matrix die Begriffe dominante Strategie, Nash-Gleichgewicht und Pareto-Optimum.",
        ["Was ist für A besser, egal was B tut?", "Welches Feld ist stabil, welches für beide am besten?"],
        "Unterbieten ist für A dominant: Hält B den Preis, bringt es 5 statt 3, unterbietet B, bringt es 1 statt 0. Für B gilt dasselbe. Das Feld „beide unterbieten“ (1 | 1) ist ein Nash-Gleichgewicht, weil keiner sich allein verbessern kann. Pareto-optimal ist „beide halten den Preis“ (3 | 3), denn dort stehen beide besser da. Es ist aber nicht stabil, weil jeder durch Unterbieten 5 erreichen könnte.",
        ["Erklärt die dominante Strategie mit Zahlen", "Bestimmt das Nash-Gleichgewicht", "Bestimmt das Pareto-Optimum und den Widerspruch"],
      ),
      2: write(
        "Ordne den internationalen Klimaschutz dem Gefangenendilemma zu und beurteile, wie Klimaabkommen die Institutionen der Weltwirtschaft gestalten sollten.",
        ["Was ist für jedes Land einzeln, was für alle zusammen am besten?", "Wie lässt sich Abweichen unattraktiv machen?"],
        "Jedes Land spart kurzfristig Kosten, wenn es keine Emissionen senkt, profitiert aber vom Klimaschutz der anderen. Nichtstun ist deshalb für jedes einzelne Land verlockend; tun es alle, verschlechtert sich das Klima für alle. Abkommen sollten das Abweichen unattraktiv machen: mit überprüfbaren Zielen, Transparenz und Sanktionen oder Ausgleichszöllen auf Waren aus Ländern ohne Klimaschutz. Freiwillige Zusagen allein reichen nach dieser Logik nicht; nötig sind Regeln, die Kooperation belohnen.",
        ["Begründet die Zuordnung zum Dilemma", "Leitet institutionelle Lösungen ab", "Beurteilt Wirksamkeit begründet"],
      ),
    },
    lab: "spiel",
    labGoals: ["pd-nash", "pd-pareto"],
    practice: "spiel",
    sourceIds: ["gwb", "bkarta"],
  },
  {
    id: "koordination-taube-falke",
    title: "Koordinationsspiele und Taube-Falke-Spiele",
    intro: "Links- oder Rechtsverkehr, USB-C oder ein anderer Stecker: Manchmal ist egal, was man wählt, solange alle dasselbe wählen.",
    paragraphs: [
      "Nicht jedes Spiel ist ein Dilemma. In **Koordinationsspielen** haben die Spieler gemeinsame Interessen: Am besten ist es, dasselbe zu wählen. Beispiel: Zwei Firmen entscheiden sich für einen Ladestecker. Wählen beide Stecker X, verdient jede 3; wählen beide Stecker Y, je 2; wählen sie verschieden, verkauft keine ihr Zubehör, beide bekommen 0. Es gibt zwei **Nash-Gleichgewichte**: beide X und beide Y. Das Problem ist, sich auf eines zu einigen, am besten auf das pareto-überlegene X. Hier helfen **Konventionen**, Normen oder Gesetze; die EU hat etwa einen einheitlichen Ladeanschluss für viele Geräte vorgeschrieben.",
      "Im **Taube-Falke-Spiel** streiten zwei Spieler um einen Gewinn. Jeder kann nachgeben (Taube) oder kämpfen (Falke). Geben beide nach, teilen sie. Kämpft einer und gibt der andere nach, bekommt der Kämpfer alles. Kämpfen beide, ist der Schaden größer als der Gewinn. Mit einem Gewinn von 4 und Kampfkosten von 6 ergibt sich: beide Taube 2 | 2, Falke gegen Taube 4 | 0, beide Falke −1 | −1. Keiner hat eine dominante Strategie. Die Gleichgewichte sind „einer kämpft, einer gibt nach“. Wer glaubhaft macht, dass er immer kämpft, setzt sich durch, aber treffen zwei solche Spieler aufeinander, verlieren beide.",
      "Beide Spieltypen helfen, reale Situationen zu ordnen und Strategien abzuleiten. Preiskämpfe von Lieferdiensten, Tarifkonflikte oder Streit unter Nachbarn haben oft die Struktur des Taube-Falke-Spiels. Institutionen entschärfen sie: Klare **Eigentumsrechte** legen fest, wem etwas gehört, sodass nicht gekämpft werden muss, und **Gerichte** oder **Schlichter** entscheiden Konflikte, bevor beide Seiten durch einen Kampf verlieren.",
    ],
    terms: [
      term("Koordinationsspiel", "Spiel mit gemeinsamen Interessen und mehreren Gleichgewichten; entscheidend ist, dass alle dieselbe Strategie wählen."),
      term("Taube-Falke-Spiel", "Spiel um einen Gewinn, bei dem gegenseitiges Kämpfen am schlechtesten ist; Gleichgewichte entstehen, wenn einer nachgibt."),
      term("Glaubwürdige Selbstbindung", "Ein Spieler legt sich so fest, dass er von einer Strategie nicht mehr abweichen kann, und beeinflusst damit die anderen."),
    ],
    visual: compare(
      "Drei Grundmodelle im Überblick",
      "Gefangenendilemma: dominante Strategie, Gleichgewicht nicht pareto-optimal",
      "Koordinationsspiel: zwei Gleichgewichte, Einigung entscheidend",
      "Taube-Falke-Spiel: keine dominante Strategie, Gleichgewichte mit einem Nachgebenden",
      "Institutionen: Abkommen, Normen, Eigentumsrechte, Gerichte",
    ),
    takeaway:
      "Koordinationsspiele haben mehrere Gleichgewichte; Konventionen und Normen helfen bei der Einigung. Im Taube-Falke-Spiel liegt das Gleichgewicht darin, dass einer nachgibt; Eigentumsrechte und Gerichte verhindern verlustreiche Kämpfe.",
    quiz: check(
      "Wie viele Nash-Gleichgewichte hat das Koordinationsspiel mit den Steckern X und Y?",
      "Zwei: beide wählen X oder beide wählen Y",
      ["Keines, weil die Firmen sich nicht absprechen können", "Eines: nur beide X"],
      "In beiden Feldern mit gleicher Wahl verliert jeder, der allein abweicht.",
    ),
    workshop: sort(
      "Welches Grundmodell passt?",
      "Ordne jede Situation zu.",
      ["Gefangenendilemma", "Koordinationsspiel", "Taube-Falke-Spiel"],
      [
        ["Alle Länder einigen sich, auf derselben Straßenseite zu fahren.", 1, "Wichtig ist nur, dass alle dieselbe Regel wählen."],
        ["Zwei Nachbarn streiten um einen Parkplatz; wer nachgibt, verliert ihn, eine Klage kostet beide viel.", 2, "Kampf ist für beide am teuersten; einer muss nachgeben."],
        ["Zwei Firmen sparen beide an der Sicherheit, obwohl beide mit hohen Standards besser dastünden.", 0, "Sparen ist dominant, das Ergebnis schlecht für beide."],
        ["Freunde wollen sich in der Stadt treffen, haben aber vergessen, wo.", 1, "Beide wollen sich am selben Ort treffen."],
        ["Zwei Lieferdienste drohen sich gegenseitig mit einem ruinösen Preiskrieg um ein Viertel.", 2, "Wer glaubhaft droht, gewinnt; kämpfen beide, verlieren beide."],
      ],
      "Das Modell entscheidet, welche Strategie und welche Institution hilft.",
    ),
    casework: file(
      "Der Streit um das Viertel",
      "Zwei Lieferdienste wollen dasselbe Stadtviertel beliefern, das 4 Mio. € Gewinn bringt. Kämpfen beide mit Rabatten, kostet sie das zusammen 6 Mio. €, und sie teilen den Gewinn. Gibt einer nach, bekommt der andere alles; geben beide nach, teilen sie.",
      [
        decide(
          "Was erhält jeder, wenn beide kämpfen?",
          "−1 Mio. €, also einen Verlust",
          "2 Mio. €",
          "(4 − 6) : 2 = −1. Der Kampf vernichtet mehr, als er bringt.",
        ),
        decide(
          "Was ist die beste Antwort, wenn der andere sicher kämpft?",
          "Nachgeben, denn 0 ist besser als −1",
          "Ebenfalls kämpfen, denn Nachgeben ist immer schwach",
          "Gegen einen Falken lohnt sich die Taube: ein Nash-Gleichgewicht.",
        ),
      ],
      "Im Taube-Falke-Spiel zählt Glaubwürdigkeit. Für die Gesellschaft ist ein Kampf teuer; Schlichtung oder klare Regeln vermeiden ihn.",
    ),
    tasks: {
      1: write(
        "Vergleiche Koordinationsspiel und Taube-Falke-Spiel an je einem Beispiel.",
        ["Wie viele Gleichgewichte gibt es, und wo liegen sie?", "Sind die Interessen gemeinsam oder gegensätzlich?"],
        "Im Koordinationsspiel haben die Spieler gemeinsame Interessen: Zwei Firmen wollen beide denselben Stecker, egal welchen. Gleichgewichte sind beide X oder beide Y. Im Taube-Falke-Spiel sind die Interessen gegensätzlich: Zwei Lieferdienste streiten um ein Viertel. Gleichgewichte entstehen, wenn einer kämpft und der andere nachgibt; kämpfen beide, verlieren beide.",
        ["Beschreibt das Koordinationsspiel richtig", "Beschreibt das Taube-Falke-Spiel richtig", "Vergleicht Interessen und Gleichgewichte"],
      ),
      2: write(
        "Entwickle für einen Streit mit deinen Mitbewohnern über die Nutzung der Küche eine Strategie, die die Struktur des Taube-Falke-Spiels berücksichtigt, und zeige, welche Institution den Konflikt dauerhaft entschärft.",
        ["Was passiert, wenn alle auf ihrem Recht bestehen?", "Welche Regel macht Kampf überflüssig?"],
        "Bestehen alle auf der Küche zur selben Zeit, entsteht Streit, der allen den Abend verdirbt: beide Falken verlieren. Gibt immer derselbe nach, ist das ungerecht und auf Dauer nicht stabil. Meine Strategie: Ich schlage einen festen Küchenplan mit Zeitfenstern vor und halte mich verlässlich daran. Der Plan ist eine Institution, die festlegt, wem die Küche wann „gehört“; so muss niemand kämpfen, und jeder weiß, woran er ist.",
        ["Erkennt die Struktur des Spiels", "Entwickelt eine begründete Strategie", "Nennt eine passende Institution"],
      ),
    },
    lab: "spiel",
    labGoals: ["koordination", "falke"],
    practice: "spiel",
  },
  {
    id: "spieltheorie-institutionen",
    title: "Spieltheorie, Institutionen und eigene Strategien",
    intro: "Im einmaligen Spiel lohnt Betrügen. Warum kooperieren Menschen trotzdem so oft?",
    paragraphs: [
      "Viele Spiele werden nicht nur einmal, sondern **wiederholt** gespielt: Kunden kaufen immer wieder beim selben Händler, Kollegen arbeiten jahrelang zusammen. Dann zählt die Zukunft. Wer heute betrügt, wird morgen bestraft und verliert seinen **Ruf**. In Computerturnieren, die der Politikwissenschaftler Robert Axelrod in den 1980er-Jahren veranstaltete, schnitt eine einfache Strategie besonders gut ab: **Tit for Tat**. Sie kooperiert im ersten Zug und macht danach, was der andere zuletzt getan hat. Sie ist freundlich, vergeltend, nachsichtig und leicht zu durchschauen.",
      "Spieltheoretische Überlegungen prägen die **Gestaltung von Institutionen**. Verträge und Gerichte machen Versprechen durchsetzbar und verwandeln ein Dilemma in ein Spiel, in dem Kooperation sich lohnt. Bewertungssysteme machen aus einmaligen Käufen wiederholte Spiele, weil der Ruf zählt. Die **Kronzeugenregelung** im Kartellrecht nutzt das Gefangenendilemma gezielt: Wer ein Kartell als Erster meldet, kann straffrei ausgehen. Beispiel: Drei Unternehmen haben Preise abgesprochen. Jedes muss fürchten, dass ein anderes zuerst zum Bundeskartellamt geht. Für jedes einzelne wird es attraktiv, selbst auszupacken; das macht Kartelle instabil.",
      "Die Modelle helfen auch beim **eigenen Handeln**. In wiederholten Beziehungen lohnt es, verlässlich zu kooperieren, auf Unfairness klar zu reagieren und Fehler zu verzeihen. Bei Gruppenarbeiten verhindern klare Aufgaben und gegenseitige Rückmeldung das Trittbrettfahren. In Verhandlungen hilft es, die Lage als Spiel zu analysieren: Wer sind die Spieler, welche Strategien haben sie, und wie lässt sich die Auszahlungsstruktur verändern, damit Kooperation für alle attraktiv wird?",
    ],
    terms: [
      term("Wiederholtes Spiel", "Dasselbe Spiel wird mehrfach mit denselben Spielern gespielt; künftige Reaktionen beeinflussen heutige Entscheidungen."),
      term("Tit for Tat", "Strategie, die zuerst kooperiert und danach den letzten Zug des Gegenübers wiederholt."),
      term("Kronzeugenregelung", "Regel im Kartellrecht, nach der ein Kartellmitglied, das als Erstes die Absprache aufdeckt, auf den Erlass des Bußgelds hoffen kann."),
    ],
    visual: sequence(
      "Wie Institutionen Kooperation ermöglichen",
      "Einmaliges Spiel: Betrügen ist verlockend",
      "Wiederholung und Ruf: Betrug wird später bestraft",
      "Verträge und Gerichte: Versprechen werden durchsetzbar",
      "Sanktionen: Abweichen lohnt sich nicht mehr",
      "Kooperation wird zur besten Antwort",
    ),
    takeaway:
      "In wiederholten Spielen lohnt Kooperation, weil der Ruf zählt; Tit for Tat ist dafür eine erfolgreiche Strategie. Institutionen wie Verträge, Gerichte und Bewertungen verändern Auszahlungen, die Kronzeugenregelung nutzt das Dilemma gegen Kartelle.",
    quiz: check(
      "Wie funktioniert die Strategie Tit for Tat?",
      "Sie kooperiert zuerst und wiederholt danach den letzten Zug des Gegenübers.",
      ["Sie betrügt immer, weil das im einmaligen Spiel dominant ist.", "Sie kooperiert immer, egal was der andere tut."],
      "Tit for Tat ist freundlich, vergeltend und nachsichtig; das macht sie in wiederholten Spielen erfolgreich.",
    ),
    workshop: sort(
      "Was stärkt Kooperation?",
      "Ordne jede Regel zu: Macht sie Kooperation wahrscheinlicher oder unwahrscheinlicher?",
      ["Stärkt Kooperation", "Schwächt Kooperation"],
      [
        ["Ein Onlinehändler kann nach jedem Kauf bewertet werden.", 0, "Der Ruf wird sichtbar; Betrug kostet künftige Kunden."],
        ["Ein Vertrag ist vor keinem Gericht durchsetzbar.", 1, "Versprechen werden unglaubwürdig."],
        ["Eine Gruppe vereinbart feste Aufgaben und gegenseitige Rückmeldung.", 0, "Trittbrettfahren fällt auf."],
        ["Ein Verkäufer weiß, dass er den Käufer nie wiedersieht und keine Bewertung droht.", 1, "Im einmaligen Spiel ohne Folgen lohnt Betrug."],
        ["Staaten vereinbaren Kontrollen und Sanktionen in einem Abrüstungsvertrag.", 0, "Abweichen wird entdeckt und bestraft."],
      ],
      "Institutionen wirken, indem sie die Auszahlungen verändern: Kooperation wird belohnt, Abweichen bestraft.",
    ),
    casework: file(
      "Das Kartell und der Kronzeuge",
      "Drei Hersteller von Feuerwehrschläuchen haben jahrelang Preise abgesprochen. Nach dem Kartellrecht kann das Unternehmen, das als Erstes auspackt und umfassend kooperiert, ohne Bußgeld bleiben; die anderen drohen hohe Strafen.",
      [
        decide(
          "Welche Struktur entsteht für die drei Unternehmen?",
          "Ein Gefangenendilemma: Für jedes lohnt es sich, zuerst auszupacken.",
          "Ein Koordinationsspiel: Alle wollen gemeinsam schweigen.",
          "Schweigen nützt allen, Auspacken jedem einzelnen: das klassische Dilemma.",
        ),
        decide(
          "Was ist der Zweck dieser Regel?",
          "Kartelle instabil zu machen, weil jedes Mitglied den Verrat der anderen fürchtet",
          "Den Unternehmen Absprachen zu erleichtern",
          "Der Gesetzgeber nutzt die Spieltheorie, um Absprachen zum Schutz der Kunden aufzubrechen.",
        ),
      ],
      "Spieltheoretisches Denken hat das Kartellrecht geprägt: Die Institution macht das Dilemma zur Waffe gegen Kartelle.",
    ),
    tasks: {
      1: write(
        "Erkläre, warum Kooperation in wiederholten Spielen eher entsteht als in einmaligen, und beschreibe die Strategie Tit for Tat.",
        ["Was passiert mit dem Ruf eines Betrügers?", "Wie reagiert Tit for Tat auf Betrug und auf Kooperation?"],
        "Im einmaligen Spiel gibt es keine Folgen; Betrug lohnt sich. Wird wiederholt gespielt, kann der andere später mit Nichtkooperation antworten, und der Betrüger verliert seinen Ruf und künftige Gewinne. Deshalb lohnt sich Kooperation. Tit for Tat beginnt kooperativ und wiederholt danach den letzten Zug des Gegenübers: Kooperation wird belohnt, Betrug bestraft, und nach einer Rückkehr zur Kooperation wird verziehen.",
        ["Vergleicht einmaliges und wiederholtes Spiel", "Erklärt die Rolle des Rufs", "Beschreibt Tit for Tat zutreffend"],
      ),
      2: write(
        "Entwickle für eine Projektarbeit mit vier Personen eine Strategie gegen Trittbrettfahren. Begründe sie spieltheoretisch und nenne eine Regel, die du als Institution vorschlagen würdest.",
        ["Welche Struktur hat die Gruppenarbeit für jeden Einzelnen?", "Wie lassen sich die Auszahlungen verändern?"],
        "Für jedes Mitglied ist es verlockend, wenig beizutragen und trotzdem dieselbe Note zu bekommen: ein Gefangenendilemma. Ich würde zu Beginn klare Aufgaben verteilen und schriftlich festhalten. Wir geben uns nach jeder Woche Rückmeldung, sodass das Spiel wiederholt wird und Beiträge sichtbar werden. Als Regel schlage ich vor, dass jeder seinen Teil der Präsentation selbst hält und einzeln bewertet wird. Dann lohnt sich Trittbrettfahren nicht mehr, und Kooperation wird zur besten Strategie.",
        ["Ordnet die Situation spieltheoretisch ein", "Entwickelt eine konkrete Strategie", "Schlägt eine passende Institution vor"],
      ),
    },
    sourceIds: ["gwb", "bkarta"],
  },
]);
