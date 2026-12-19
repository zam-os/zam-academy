import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

export const COMPANIES = place({ WWG: "1" }, [
  {
    id: "unternehmerpersoenlichkeit",
    title: "Unternehmerpersönlichkeit und was Betriebe erwarten",
    intro: "Gründen oder angestellt arbeiten: Was wird jeweils von dir erwartet, und was bringst du mit?",
    paragraphs: [
      "Unternehmerinnen und Unternehmer gründen oder führen ein Unternehmen auf eigenes Risiko. Häufig genannte **Anforderungen an die Unternehmerpersönlichkeit** sind Eigeninitiative, Risikobereitschaft, Durchhaltevermögen, Entscheidungsfreude und Verantwortungsbewusstsein. Dazu kommt Fachwissen, etwa über Buchführung, Recht und die eigene Branche. Es gibt keinen einzigen richtigen Typ: Wer im Team gründet, kann Schwächen mit den Stärken anderer ausgleichen.",
      "Betriebe erwarten von ihren Mitarbeitenden **Hardskills** und **Softskills**. Hardskills sind fachliche Kenntnisse und Fertigkeiten, die sich prüfen und mit Zeugnissen belegen lassen, etwa eine Fremdsprache, Programmieren oder der Umgang mit einer Tabellenkalkulation. Softskills sind persönliche und soziale Fähigkeiten wie Teamfähigkeit, Zuverlässigkeit und Kommunikationsfähigkeit. **Schlüsselqualifikationen** sind überfachliche Fähigkeiten, die in vielen Berufen nützen und helfen, sich auf neue Aufgaben einzustellen, zum Beispiel Lernbereitschaft, Problemlösefähigkeit und Medienkompetenz.",
      "Für deine berufliche Orientierung gleichst du dein Profil mit einem **Anforderungsprofil** ab. Eine Selbsteinschätzung wird verlässlicher, wenn du sie mit Rückmeldungen anderer vergleichst, etwa aus einem Praktikum. Anforderungen findest du in Stellenanzeigen und Berufsbeschreibungen. Eine Lücke ist kein Ausschluss: Viele Fähigkeiten lassen sich in Schülerfirma, Ehrenamt oder Nebenjob trainieren.",
    ],
    terms: [
      term("Hardskills", "Fachliche Kenntnisse und Fertigkeiten, die sich prüfen und belegen lassen."),
      term("Softskills", "Persönliche und soziale Fähigkeiten, etwa Teamfähigkeit oder Zuverlässigkeit."),
      term("Schlüsselqualifikationen", "Überfachliche Fähigkeiten, die in vielen Berufen nützen, etwa Lernbereitschaft."),
      term("Anforderungsprofil", "Zusammenstellung der Fähigkeiten, die eine Aufgabe oder Stelle verlangt."),
    ],
    visual: compare(
      "Was Betriebe erwarten",
      "Hardskills: Fremdsprache, Buchführung, Programmieren, Tabellenkalkulation",
      "Softskills: Teamfähigkeit, Zuverlässigkeit, Kommunikation, Kritikfähigkeit",
      "Schlüsselqualifikationen: Lernbereitschaft, Problemlösen, Medienkompetenz",
    ),
    takeaway:
      "Gründen verlangt vor allem Eigeninitiative, Risikobereitschaft und Durchhaltevermögen. Betriebe erwarten Hard- und Softskills. Ein ehrlicher Abgleich mit dem Anforderungsprofil zeigt Stärken und lernbare Lücken.",
    quiz: check(
      "Welche Fähigkeit ist ein Hardskill?",
      "Sicherer Umgang mit einem Tabellenkalkulationsprogramm",
      ["Zuverlässigkeit bei Absprachen", "Freundliches Auftreten gegenüber Kundschaft"],
      "Eine Software sicher zu bedienen ist eine fachliche Fertigkeit, die sich prüfen und belegen lässt.",
    ),
    workshop: sort(
      "Hardskill oder Softskill?",
      "Ordne jede Fähigkeit zu.",
      ["Hardskill", "Softskill"],
      [
        ["Englisch sicher in Wort und Schrift", 0, "Sprachkenntnisse lassen sich prüfen und mit Zertifikaten belegen."],
        ["Konflikte im Team ruhig lösen", 1, "Das ist eine soziale Fähigkeit."],
        ["Buchungssätze richtig bilden", 0, "Das ist kaufmännisches Fachwissen."],
        ["Kritik annehmen und umsetzen", 1, "Das ist eine persönliche Fähigkeit."],
        ["Eine Website mit HTML erstellen", 0, "Das ist eine technische Fertigkeit."],
        ["Termine zuverlässig einhalten", 1, "Zuverlässigkeit ist ein Softskill."],
      ],
      "Für die meisten Stellen braucht man beides: fachliches Können und persönliche Stärken.",
    ),
    casework: file(
      "Mara gründet ein Lastenrad-Café",
      "Mara, 19, will mit einer Freundin ein mobiles Café auf einem Lastenrad gründen. Die erste Bank lehnt einen Kredit ab, Mara überarbeitet ihren Plan und fragt bei zwei weiteren Banken an. Von Buchführung hat sie bisher keine Ahnung.",
      [
        decide(
          "Welche Anforderung an eine Unternehmerpersönlichkeit zeigt Mara nach der Absage?",
          "Durchhaltevermögen",
          "Fachwissen in Buchführung",
          "Sie gibt nach einem Rückschlag nicht auf, sondern verbessert den Plan.",
        ),
        decide(
          "Wie geht Mara am sinnvollsten mit ihrer Lücke um?",
          "Sie besucht einen Gründungskurs oder gewinnt eine Partnerin mit Buchführungskenntnissen.",
          "Sie lässt die Buchführung weg, weil Begeisterung wichtiger ist.",
          "Eine Lücke lässt sich schließen oder im Team ausgleichen; ohne Buchführung fehlt der Überblick über das Geschäft.",
        ),
      ],
      "Niemand bringt alle Anforderungen mit. Entscheidend ist, die eigenen Lücken zu kennen und zu schließen.",
    ),
    tasks: {
      1: write(
        "Vergleiche zwei deiner Stärken und eine Schwäche mit den Anforderungen an eine Unternehmerpersönlichkeit.",
        ["Woran erkennst du deine Stärke im Alltag?", "Wie könntest du die Schwäche trainieren?"],
        "Ich bin zuverlässig und arbeite gern im Team; das hilft, wenn man mit anderen gründet. Risikobereitschaft fällt mir dagegen schwer: Ich spare lieber, statt Geld einzusetzen. Diese Schwäche könnte ich in einer Schülerfirma trainieren, in der wir mit kleinen Beträgen Entscheidungen treffen und daraus lernen.",
        ["Nennt zwei Stärken mit Beleg", "Bezieht sie auf Anforderungen", "Plant einen Schritt für die Schwäche"],
      ),
      2: write(
        "Werte eine Stellenanzeige für einen Ausbildungsberuf deiner Wahl aus. Ordne die Anforderungen Hard- und Softskills zu, gleiche sie mit deinem Profil ab und begründe einen nächsten Schritt.",
        ["Welche Anforderungen sind fachlich, welche persönlich?", "Wie belegst du deine Stärken?"],
        "Für die Ausbildung zur Industriekauffrau werden gute Noten in Mathematik und Englisch sowie sicherer Umgang mit Tabellenkalkulation verlangt, das sind Hardskills. Teamfähigkeit, Sorgfalt und Kommunikationsstärke sind Softskills. Mathematik und Teamarbeit kann ich mit Zeugnis und Schülerfirma belegen; bei der Tabellenkalkulation habe ich eine Lücke. Ich lege deshalb einen Haushaltsplan in einer Tabellenkalkulation an und frage nach einem Praktikum.",
        ["Ordnet Anforderungen richtig zu", "Gleicht ehrlich mit Belegen ab", "Begründet einen konkreten Schritt"],
      ),
    },
    lab: "profil",
  },
  {
    id: "unternehmenslandschaft",
    title: "Die Unternehmenslandschaft mit Daten beschreiben",
    intro: "Viele kleine oder wenige große Unternehmen? Kennzahlen und Diagramme zeigen die Struktur.",
    paragraphs: [
      "Die Struktur der Unternehmenslandschaft beschreibst du mit **Kriterien**: Zahl der **Beschäftigten**, **Umsatz**, **Wertschöpfung** und **Steueraufkommen**. Die Wertschöpfung ist der Wert der erzeugten Güter abzüglich der Vorleistungen, also das, was ein Unternehmen selbst hinzufügt. Außerdem ordnest du Unternehmen **Wirtschaftsbereichen** zu: dem primären Sektor (Land- und Forstwirtschaft, Fischerei), dem sekundären Sektor (Industrie, Bau, Energie) und dem tertiären Sektor (Dienstleistungen wie Handel, Gesundheit oder Software).",
      "Nach der Empfehlung der EU-Kommission gilt ein Unternehmen als **klein oder mittel (KMU)**, wenn es weniger als 250 Beschäftigte hat und höchstens 50 Mio. € Jahresumsatz oder höchstens 43 Mio. € Bilanzsumme erreicht. In Deutschland ist die große Mehrheit der Unternehmen klein oder mittel. Wie viele es genau sind und welchen Anteil sie an Beschäftigten und Umsatz haben, veröffentlicht das Statistische Bundesamt. Recherchiere aktuelle Werte dort, statt Zahlen aus dem Gedächtnis zu übernehmen.",
      "Mit einem **Tabellenkalkulationsprogramm** stellst du mehrere Datenreihen in einem Diagramm dar. Gruppierte Säulen vergleichen mehrere Kriterien je Größenklasse, gestapelte 100-%-Säulen zeigen Anteile. Ein gutes Diagramm hat einen Titel, beschriftete Achsen mit Einheit, eine Legende und eine Quellenangabe. Für deine Berufswahl kann wichtig sein, ob du lieber in einem kleinen Betrieb mit kurzen Wegen oder in einem Großunternehmen mit vielen Spezialabteilungen arbeiten möchtest.",
      "Beispiel: Eine Bäckerei mit 40 Beschäftigten erzielt 3 Mio. € Umsatz und kauft für 1,2 Mio. € Mehl, Energie und andere Vorleistungen ein. Ihre Wertschöpfung beträgt 3 Mio. € − 1,2 Mio. € = 1,8 Mio. €. Mit weniger als 250 Beschäftigten und höchstens 50 Mio. € Umsatz ist sie ein KMU, genauer ein kleines Unternehmen. Weil sie Lebensmittel herstellt, gehört sie zum sekundären Sektor.",
    ],
    terms: [
      term("Wertschöpfung", "Wert der erzeugten Güter abzüglich der zugekauften Vorleistungen."),
      term("KMU", "Kleine und mittlere Unternehmen mit weniger als 250 Beschäftigten und begrenztem Umsatz oder begrenzter Bilanzsumme."),
      term("Datenreihe", "Zusammengehörige Werte eines Kriteriums, die ein Diagramm als eine Farbe oder Linie zeigt."),
    ],
    visual: sequence(
      "Vom Datensatz zum Diagramm",
      "Frage festlegen",
      "Daten mit Quelle und Stand sammeln",
      "Tabelle mit Kriterien als Spalten anlegen",
      "Diagrammtyp passend zur Frage wählen",
      "Titel, Achsen, Legende und Quelle ergänzen",
    ),
    takeaway:
      "Beschäftigte, Umsatz, Wertschöpfung, Steueraufkommen und Wirtschaftsbereich beschreiben die Unternehmenslandschaft. Mehrere Datenreihen vergleichst du in gruppierten Säulen, Anteile in gestapelten 100-%-Säulen.",
    quiz: check(
      "Ein Unternehmen hat 180 Beschäftigte und 30 Mio. € Jahresumsatz. Wie ist es nach der EU-Empfehlung einzuordnen?",
      "Als mittleres Unternehmen (KMU)",
      ["Als Großunternehmen, weil es über 100 Beschäftigte hat", "Als Kleinstunternehmen, weil es unter 250 Beschäftigte hat"],
      "Unter 250 Beschäftigten und höchstens 50 Mio. € Umsatz gilt es als KMU. Kleinstunternehmen haben weniger als 10 Beschäftigte.",
    ),
    workshop: sort(
      "Welches Kriterium wird beschrieben?",
      "Ordne jede Angabe dem passenden Kriterium zu.",
      ["Beschäftigte", "Umsatz", "Wertschöpfung", "Wirtschaftsbereich"],
      [
        ["Eine Bäckerei verkauft im Jahr Waren für 900 000 €.", 1, "Das ist der Wert der verkauften Leistungen."],
        ["Ein Software-Unternehmen zählt zum tertiären Sektor.", 3, "Es erbringt Dienstleistungen."],
        ["Eine Schreinerei verkauft Möbel für 500 000 €, Holz und Beschläge kosten 200 000 €.", 2, "Der eigene Beitrag beträgt 300 000 €."],
        ["Ein Autozulieferer hat 1 200 Mitarbeitende.", 0, "Das ist die Zahl der Beschäftigten."],
        ["Ein Milchviehbetrieb gehört zur Landwirtschaft.", 3, "Er zählt zum primären Sektor."],
      ],
      "Erst mehrere Kriterien zusammen ergeben ein Bild der Unternehmenslandschaft.",
    ),
    casework: file(
      "Ein Diagramm für das Referat",
      "Emil will zeigen, dass in einer Modellregion die meisten Unternehmen klein sind, große Unternehmen aber einen großen Teil des Umsatzes erzielen. Er hat für vier Größenklassen die Anteile an Unternehmen, Beschäftigten und Umsatz in einer Tabelle.",
      [
        decide(
          "Welche Darstellung zeigt den Vergleich der drei Kriterien je Größenklasse am besten?",
          "Gruppierte Säulen mit drei Datenreihen und Legende",
          "Ein Kreisdiagramm nur für die Unternehmenszahl",
          "Mit drei Datenreihen werden Unterschiede zwischen den Kriterien in jeder Größenklasse sichtbar.",
        ),
        decide(
          "Was fehlt, wenn unter dem Diagramm nur „Anteile“ steht?",
          "Einheit, Quelle mit Stand und eine Legende",
          "Nichts, die Säulen sprechen für sich",
          "Ohne Einheit, Quelle und Legende kann niemand die Werte prüfen oder richtig lesen.",
        ),
      ],
      "Die Frage bestimmt den Diagrammtyp; Beschriftung und Quelle machen die Aussage überprüfbar.",
    ),
    tasks: {
      1: write(
        "Erkläre, warum man die Bedeutung kleiner und großer Unternehmen nicht nur an ihrer Anzahl messen sollte.",
        ["Welche weiteren Kriterien kennst du?", "Was zeigt das Modelldiagramm im Labor?"],
        "Die Anzahl zeigt nur, wie viele Unternehmen es gibt. In der Modellregion sind die meisten Unternehmen sehr klein, große Unternehmen erzielen aber den größten Teil des Umsatzes und beschäftigen viele Menschen. Erst Beschäftigte, Umsatz und Wertschöpfung zusammen zeigen, welche Rolle eine Größenklasse für Arbeitsplätze und Wirtschaftsleistung spielt.",
        ["Nennt mindestens zwei weitere Kriterien", "Bezieht sich auf das Modell", "Zieht eine begründete Folgerung"],
      ),
      2: write(
        "Recherchiere beim Statistischen Bundesamt aktuelle Anteile der KMU an Unternehmen, Beschäftigten und Umsatz. Erstelle daraus in einer Tabellenkalkulation ein Diagramm mit mehreren Datenreihen und beschreibe, was das Ergebnis für deine Berufswahl bedeutet.",
        ["Notiere Quelle und Berichtsjahr.", "Welcher Diagrammtyp passt zu Anteilen?"],
        "Ich habe die Anteile der KMU und der großen Unternehmen für Unternehmen, Beschäftigte und Umsatz mit Berichtsjahr aus dem Unternehmensregister übernommen und als gestapelte 100-%-Säulen dargestellt. Das Diagramm zeigt, dass fast alle Unternehmen KMU sind, die großen Unternehmen aber beim Umsatz deutlich mehr Gewicht haben als bei der Anzahl. Für meine Berufswahl heißt das: Viele Ausbildungsplätze gibt es in kleinen und mittleren Betrieben; dort hätte ich oft vielfältige Aufgaben.",
        ["Nennt Quelle und Stand", "Wählt einen passenden Diagrammtyp", "Deutet das Ergebnis für die Berufswahl"],
      ),
    },
    lab: "landschaft",
    practice: "anteile",
    sourceIds: ["destatis-ur", "destatis-kmu"],
  },
  {
    id: "arbeitswelt",
    title: "Arbeitswelt im Wandel: Chancen und Risiken",
    intro: "Künstliche Intelligenz, Homeoffice, Plattformarbeit: Was bedeutet das für deinen künftigen Beruf?",
    paragraphs: [
      "Die Arbeitswelt verändert sich durch die **Digitalisierung**. Programme und Roboter übernehmen zunehmend Routinetätigkeiten, also Aufgaben, die nach festen Regeln ablaufen, etwa das Prüfen von Formularen oder das Sortieren von Paketen. Künstliche Intelligenz kann inzwischen auch Texte entwerfen oder Bilder auswerten. Neue Berufe entstehen, zum Beispiel in der Datenanalyse oder IT-Sicherheit, und bestehende Berufe verändern sich.",
      "**Mobiles Arbeiten** und Homeoffice ermöglichen freiere Zeiteinteilung und sparen Fahrtwege, können aber Arbeit und Freizeit verschwimmen lassen, wenn man ständig erreichbar ist. Über **Plattformen** werden Aufträge an Selbstständige vergeben, etwa Lieferfahrten oder Übersetzungen. Das schafft flexible Verdienstmöglichkeiten, aber oft ohne feste Arbeitszeiten, Kündigungsschutz oder Absicherung durch den Arbeitgeber. Gleichzeitig suchen viele Betriebe Fachkräfte, weil mehr Ältere in Rente gehen als Junge nachkommen.",
      "Für deine berufliche Orientierung heißt das: Tätigkeiten, die Einfühlungsvermögen, Kreativität, handwerkliches Geschick in wechselnden Situationen oder komplexe Entscheidungen verlangen, lassen sich schwerer automatisieren. **Lebenslanges Lernen** wird wichtiger, weil sich Anforderungen im Laufe eines Berufslebens mehrfach ändern. Chancen und Risiken hängen davon ab, wie Betriebe, Beschäftigte und Staat den Wandel gestalten.",
    ],
    terms: [
      term("Routinetätigkeit", "Aufgabe, die nach festen Regeln abläuft und sich deshalb leichter automatisieren lässt."),
      term("Plattformarbeit", "Arbeit, die über eine digitale Plattform an meist selbstständige Personen vergeben wird."),
      term("Lebenslanges Lernen", "Weiterlernen über das ganze Berufsleben, um mit neuen Anforderungen Schritt zu halten."),
    ],
    visual: compare(
      "Chancen und Risiken des Wandels",
      "Automatisierung: Entlastung von Routine · Wegfall bestimmter Tätigkeiten",
      "Mobiles Arbeiten: freie Zeiteinteilung · ständige Erreichbarkeit",
      "Plattformarbeit: flexible Aufträge · geringe Absicherung",
      "Neue Berufe: neue Chancen · ständiger Lernbedarf",
    ),
    takeaway:
      "Digitalisierung automatisiert Routine, verändert Berufe und schafft neue. Wer flexibel bleibt und weiterlernt, kann die Chancen nutzen; Absicherung und Erreichbarkeit sind Risiken.",
    quiz: check(
      "Welche Tätigkeit lässt sich nach heutigem Stand am leichtesten automatisieren?",
      "Eingehende Rechnungen nach festen Regeln prüfen und verbuchen",
      ["Eine verunsicherte Patientin vor einer Operation beraten", "Eine Heizung in einem alten Haus mit unbekannten Leitungen reparieren"],
      "Regelbasierte, wiederkehrende Tätigkeiten können Programme gut übernehmen; Einfühlung und wechselnde Situationen sind schwerer.",
    ),
    workshop: sort(
      "Chance oder Risiko für Beschäftigte?",
      "Ordne jede Entwicklung aus Sicht der Beschäftigten ein.",
      ["Eher Chance", "Eher Risiko"],
      [
        ["Ein Programm übernimmt das Abtippen von Lieferscheinen, die Mitarbeiterin berät dafür mehr Kunden.", 0, "Routine fällt weg, anspruchsvollere Aufgaben bleiben."],
        ["Nach Feierabend kommen ständig dienstliche Nachrichten aufs Handy.", 1, "Arbeit und Freizeit verschwimmen."],
        ["Ein Lieferfahrer arbeitet als Selbstständiger ohne Lohnfortzahlung bei Krankheit.", 1, "Ihm fehlt die Absicherung eines Arbeitsverhältnisses."],
        ["Durch Homeoffice entfällt eine Stunde Pendeln pro Tag.", 0, "Zeit und Fahrtkosten werden gespart."],
        ["Eine Weiterbildung zur Datenanalyse eröffnet einen neuen Beruf.", 0, "Neue Berufe entstehen durch den Wandel."],
      ],
      "Ob eine Entwicklung Chance oder Risiko ist, hängt oft von ihrer Gestaltung ab.",
    ),
    casework: file(
      "Die Versicherung führt eine KI ein",
      "In einer Versicherung prüft eine KI künftig einfache Schadensmeldungen automatisch. Sachbearbeiterin Frau Yilmaz hat bisher vor allem solche Fälle bearbeitet. Der Betrieb bietet eine Weiterbildung für schwierige Schadensfälle und Kundengespräche an.",
      [
        decide(
          "Welche Aufgaben übernimmt die KI vor allem?",
          "Regelbasierte Routinefälle",
          "Gespräche mit verunsicherten Kunden",
          "Einfache Fälle folgen festen Regeln und lassen sich automatisieren.",
        ),
        decide(
          "Was ist für Frau Yilmaz die beste Reaktion?",
          "Die Weiterbildung nutzen und sich auf anspruchsvolle Fälle spezialisieren",
          "Abwarten, weil sich an ihrer Stelle sicher nichts ändert",
          "Lebenslanges Lernen hilft, die Chance des Wandels zu nutzen.",
        ),
      ],
      "Der Wandel nimmt Aufgaben weg und schafft neue; Weiterbildung entscheidet mit, wer profitiert.",
    ),
    tasks: {
      1: write(
        "Beschreibe eine Chance und ein Risiko der Digitalisierung für einen Beruf, der dich interessiert.",
        ["Welche Aufgaben sind Routine?", "Was bleibt menschliche Arbeit?"],
        "Mich interessiert der Beruf der Steuerfachangestellten. Eine Chance ist, dass Programme Belege automatisch einlesen und ich mehr Zeit für die Beratung der Mandanten habe. Ein Risiko ist, dass für reine Buchungsarbeit weniger Personal gebraucht wird. Ich sollte mich deshalb früh mit Software und Beratung beschäftigen.",
        ["Nennt einen konkreten Beruf", "Beschreibt Chance und Risiko", "Zieht eine Folgerung für sich"],
      ),
      2: write(
        "Beurteile, ob Plattformarbeit für Studierende eine gute Möglichkeit ist, Geld zu verdienen. Wäge Chancen und Risiken ab.",
        ["Was gewinnt man an Flexibilität?", "Welche Absicherung fehlt?"],
        "Für Studierende ist Plattformarbeit attraktiv, weil sie Aufträge flexibel neben Vorlesungen annehmen können. Als Selbstständige haben sie aber meist keinen Anspruch auf Lohnfortzahlung bei Krankheit und keinen Kündigungsschutz, und das Einkommen schwankt. Als Nebenverdienst für begrenzte Zeit kann sie sinnvoll sein, wenn man die Bedingungen der Plattform kennt und Rücklagen bildet. Als einzige Einkommensquelle halte ich sie für riskant.",
        ["Nennt Chancen", "Nennt fehlende Absicherung", "Kommt zu einem differenzierten Urteil"],
      ),
    },
  },
  {
    id: "staatliche-rahmenbedingungen",
    title: "Wie der Staat unternehmerisches Handeln beeinflusst",
    intro: "Steuern, Sozialabgaben, Subventionen und Umweltauflagen verändern Gewinne und Entscheidungen.",
    paragraphs: [
      "Unternehmen handeln innerhalb **staatlicher Rahmenbedingungen**. **Steuern** wie die Einkommensteuer von Einzelunternehmern oder die Körperschaft- und Gewerbesteuer von Kapitalgesellschaften verringern den Gewinn, der bleibt. Für Beschäftigte zahlen Arbeitgeber **Sozialabgaben**: Die Beiträge zur Renten-, Kranken-, Pflege- und Arbeitslosenversicherung tragen sie im Grundsatz etwa zur Hälfte, die gesetzliche Unfallversicherung allein. Ein Arbeitsplatz kostet den Betrieb deshalb mehr als den Bruttolohn.",
      "**Subventionen** sind finanzielle Hilfen des Staates, etwa Zuschüsse oder Steuervergünstigungen. Sie sollen Verhalten lenken, zum Beispiel Investitionen in klimafreundliche Anlagen fördern. **Umweltauflagen** wie Grenzwerte, Filterpflichten oder Genehmigungsverfahren schützen Gesundheit und Natur, verursachen aber Kosten. Diese Rahmenbedingungen beeinflussen, wo ein Unternehmen produziert, ob es investiert und welche Preise es verlangt.",
      "Beispiel im Modell: Eine Werkstatt erzielt 240 000 € Gewinn vor Steuern. Bei einem Steuersatz von 30 % im Modell bleiben 168 000 €. Eine neue Filterpflicht kostet 40 000 € im Jahr; ohne Ausgleich sinkt der Gewinn nach Steuern auf 140 000 €. Eine Subvention von 40 000 € würde diese Kosten vor Steuern ausgleichen. Der Staat finanziert mit Steuern aber auch Straßen, Schulen und Gerichte, auf die Unternehmen angewiesen sind.",
    ],
    terms: [
      term("Subvention", "Finanzielle Hilfe des Staates an Unternehmen, etwa als Zuschuss oder Steuervergünstigung."),
      term("Umweltauflage", "Staatliche Vorgabe zum Schutz der Umwelt, etwa ein Grenzwert oder eine Filterpflicht."),
      term("Lohnnebenkosten", "Kosten eines Arbeitsplatzes zusätzlich zum Bruttolohn, vor allem Arbeitgeberbeiträge zur Sozialversicherung."),
    ],
    visual: sequence(
      "Vom Umsatz zum Gewinn nach Steuern",
      "Umsatz",
      "minus Material und Löhne",
      "minus Arbeitgeberbeiträge und Auflagenkosten",
      "plus Subvention",
      "minus Steuern auf den Gewinn",
    ),
    takeaway:
      "Steuern und Sozialabgaben erhöhen Kosten oder senken Gewinne, Subventionen setzen Anreize, Auflagen schützen Allgemeingüter. Unternehmen beziehen all das in Standort-, Investitions- und Preisentscheidungen ein.",
    quiz: check(
      "Warum kostet ein Arbeitsplatz einen Betrieb mehr als den Bruttolohn?",
      "Weil der Arbeitgeber zusätzlich Beiträge zur Sozialversicherung zahlt",
      ["Weil der Betrieb die Einkommensteuer des Beschäftigten zusätzlich übernimmt", "Weil Subventionen den Lohn erhöhen"],
      "Arbeitgeber tragen etwa die Hälfte der meisten Sozialversicherungsbeiträge und die Unfallversicherung allein. Die Lohnsteuer wird vom Bruttolohn abgezogen.",
    ),
    workshop: sort(
      "Welche Rahmenbedingung wirkt hier?",
      "Ordne jedes Beispiel zu.",
      ["Besteuerung", "Sozialabgaben", "Subvention", "Umweltauflage"],
      [
        ["Ein Betrieb erhält einen Zuschuss für eine Wärmepumpe.", 2, "Der Staat fördert eine gewünschte Investition."],
        ["Eine Lackiererei muss eine Abluftreinigung einbauen.", 3, "Die Vorgabe schützt Luft und Gesundheit."],
        ["Eine GmbH zahlt Körperschaftsteuer auf ihren Gewinn.", 0, "Der Gewinn wird besteuert."],
        ["Für eine neue Mitarbeiterin zahlt der Betrieb Beiträge zur Rentenversicherung.", 1, "Das sind Arbeitgeberbeiträge."],
        ["Eine Gemeinde senkt den Hebesatz der Gewerbesteuer, um Betriebe anzulocken.", 0, "Die Steuerlast beeinflusst die Standortwahl."],
      ],
      "Jede Rahmenbedingung verfolgt ein Ziel und verändert zugleich Kosten oder Anreize.",
    ),
    casework: file(
      "Filterpflicht für die Werkstatt",
      "Eine Werkstatt muss wegen einer neuen Umweltauflage eine Filteranlage betreiben, die im Modell 40 000 € im Jahr kostet. Gewinn vor Steuern bisher: 240 000 €, Steuersatz im Modell: 30 %.",
      [
        decide(
          "Wie hoch ist der Gewinn nach Steuern mit Filterpflicht und ohne Ausgleich?",
          "140 000 €",
          "168 000 €",
          "(240 000 € − 40 000 €) · 0,7 = 140 000 €. Die 168 000 € galten ohne Auflage.",
        ),
        decide(
          "Welches staatliche Mittel würde die Kosten der Auflage gezielt ausgleichen?",
          "Eine Subvention für die Filteranlage",
          "Höhere Sozialabgaben",
          "Ein Zuschuss senkt die Belastung, ohne das Umweltziel aufzugeben.",
        ),
      ],
      "Auflagen und Subventionen können zusammenwirken: Das Ziel bleibt, die Last wird geteilt.",
    ),
    tasks: {
      1: write(
        "Erkläre an einem Beispiel, wie eine Subvention das Handeln eines Unternehmens verändern kann.",
        ["Was soll gefördert werden?", "Wie verändert sich die Rechnung des Unternehmens?"],
        "Eine Bäckerei überlegt, ihren alten Ofen durch einen sparsamen Elektroofen zu ersetzen. Ohne Förderung ist die Investition zu teuer. Ein staatlicher Zuschuss senkt die Kosten, sodass sich der Austausch durch die geringeren Energiekosten schneller lohnt. Die Subvention lenkt die Entscheidung in Richtung Klimaschutz.",
        ["Nennt ein konkretes Unternehmen", "Erklärt die veränderte Rechnung", "Nennt das Ziel der Subvention"],
      ),
      2: write(
        "Ein Unternehmen droht, ins Ausland zu verlagern, wenn eine strengere Umweltauflage kommt. Beurteile aus Sicht von Staat, Beschäftigten und Anwohnern, ob die Auflage trotzdem eingeführt werden sollte.",
        ["Welche Kosten entstehen wem?", "Gibt es mildere Mittel oder einen Ausgleich?"],
        "Für Anwohner verbessert die Auflage Luft und Gesundheit. Beschäftigte fürchten um ihre Arbeitsplätze, und der Staat könnte Steuereinnahmen verlieren. Eine Verlagerung ist aber selbst teuer, und im Ausland gelten oft ähnliche Regeln. Ich halte die Auflage für richtig, wenn sie mit einer Übergangsfrist und einer Förderung für die Umrüstung kommt; so bleibt der Schutz erhalten, ohne den Standort zu gefährden.",
        ["Betrachtet drei Perspektiven", "Wägt Kosten und Nutzen ab", "Begründet ein Urteil mit Vorschlag"],
      ),
    },
    lab: "rahmen",
    practice: "rahmen",
  },
  {
    id: "stakeholder-csr",
    title: "Interessengruppen und unternehmerische Verantwortung",
    intro: "Gewinn für die Eigentümer, sichere Jobs, saubere Lieferketten: Wem ist ein Unternehmen verpflichtet?",
    paragraphs: [
      "Die Eigentümer eines Unternehmens, bei einer Aktiengesellschaft die Aktionäre, nennt man **Shareholder**. Sie erwarten Gewinne und eine Wertsteigerung ihres Anteils. **Stakeholder** sind alle Gruppen, die vom Unternehmen betroffen sind oder es beeinflussen: Beschäftigte wollen sichere, gut bezahlte Arbeit, Kunden gute Produkte zu fairen Preisen, Lieferanten pünktliche Zahlung, Banken die Rückzahlung ihrer Kredite, Gemeinde und Staat Steuern und Arbeitsplätze, Anwohner Ruhe und saubere Luft. Diese Interessen können sich widersprechen.",
      "Unternehmerisches Handeln hat **ökonomische, soziale und ökologische Auswirkungen**. Ein neues Werk schafft Einkommen und Steuereinnahmen, verändert das Leben im Ort und verbraucht Fläche und Energie. Unternehmen sind für die Gesellschaft wichtig: Sie versorgen uns mit Gütern, bieten Arbeit und Ausbildung, zahlen Steuern und entwickeln Neues.",
      "**Corporate Social Responsibility (CSR)** meint die Verantwortung eines Unternehmens für die Folgen seines Handelns, die über gesetzliche Pflichten hinausgeht. Beispiele sind faire Bedingungen bei Lieferanten, Ausbildungsplätze über Bedarf oder Projekte für den Klimaschutz. Kritiker warnen vor **Greenwashing**: Ein Unternehmen stellt sich umweltfreundlicher dar, als es ist. Prüfe deshalb, ob Versprechen messbar sind und von unabhängiger Stelle kontrolliert werden.",
      "Beispiel: Ein Möbelhersteller will sein Werk in einer Kleinstadt um eine Halle erweitern. Die Eigentümer erwarten mehr Gewinn, die Gemeinde 80 neue Arbeitsplätze und mehr Gewerbesteuer. Anwohner fürchten Lärm und Lkw-Verkehr, Naturschützer den Verlust einer Wiese. Das Unternehmen kann die Konflikte mildern, etwa mit einer Zufahrt außerhalb des Wohngebiets und einer Ausgleichsfläche. Lässt es zusätzlich die Arbeitsbedingungen bei seinen Holzlieferanten von einer unabhängigen Stelle prüfen, ist das CSR. Wirbt es dagegen mit „klimaneutralen Möbeln“, ohne das belegen zu können, spricht das für Greenwashing.",
    ],
    terms: [
      term("Shareholder", "Eigentümer eines Unternehmens, die Gewinn und Wertsteigerung erwarten."),
      term("Stakeholder", "Gruppen, die vom Unternehmen betroffen sind oder es beeinflussen."),
      term("Corporate Social Responsibility", "Freiwillige Verantwortung eines Unternehmens für soziale und ökologische Folgen, über das Gesetz hinaus."),
      term("Greenwashing", "Ein Unternehmen stellt sich umweltfreundlicher dar, als es tatsächlich handelt."),
    ],
    visual: compare(
      "Wer erwartet was?",
      "Shareholder: Gewinn und Wertsteigerung",
      "Beschäftigte: sichere Arbeit und fairer Lohn",
      "Kunden: gute Qualität zu fairen Preisen",
      "Gemeinde und Staat: Steuern und Arbeitsplätze",
      "Anwohner und Umwelt: wenig Lärm, saubere Luft",
    ),
    takeaway:
      "Unternehmen stehen zwischen Shareholder- und Stakeholder-Interessen. Ihr Handeln wirkt ökonomisch, sozial und ökologisch; CSR ist glaubwürdig, wenn sie messbar und überprüfbar ist.",
    quiz: check(
      "Ein Unternehmen verlagert seine Produktion in ein Land mit niedrigeren Löhnen. Welche Gruppe profitiert kurzfristig am ehesten?",
      "Die Shareholder durch einen höheren Gewinn",
      ["Die Beschäftigten am bisherigen Standort", "Die Gemeinde durch höhere Gewerbesteuer"],
      "Niedrigere Kosten erhöhen den Gewinn; am alten Standort gehen Arbeitsplätze und Steuereinnahmen verloren.",
    ),
    workshop: sort(
      "Welche Auswirkung steht im Vordergrund?",
      "Ordne jede Folge eines neuen Logistikzentrums zu.",
      ["Ökonomisch", "Sozial", "Ökologisch"],
      [
        ["300 neue Arbeitsplätze und Gewerbesteuer für die Gemeinde", 0, "Einkommen und Steuern sind wirtschaftliche Folgen."],
        ["20 Hektar Wiese werden versiegelt.", 2, "Fläche und Lebensraum gehen verloren."],
        ["Schichtarbeit erschwert Familien das Zusammenleben.", 1, "Es geht um das Leben der Menschen."],
        ["Mehr Lkw-Verkehr erhöht Lärm und Abgase.", 2, "Lärm und Abgase belasten die Umwelt."],
        ["Ein Betriebskindergarten entsteht.", 1, "Er verbessert die Vereinbarkeit von Familie und Beruf."],
      ],
      "Viele Entscheidungen wirken in allen drei Dimensionen zugleich.",
    ),
    casework: file(
      "Das Modelabel und die Zulieferer",
      "Ein Modelabel wirbt mit „fair produziert“. Eine Reportage zeigt, dass ein Zulieferer Überstunden nicht bezahlt. Das Label hatte nur eine Selbstauskunft des Zulieferers eingeholt.",
      [
        decide(
          "Welche Stakeholder sind hier direkt betroffen?",
          "Die Beschäftigten beim Zulieferer und die Kundschaft, die dem Versprechen vertraut",
          "Nur die Aktionäre des Labels",
          "Die Arbeiterinnen tragen die Folgen, die Kundschaft wurde mit dem Werbeversprechen getäuscht.",
        ),
        decide(
          "Was macht das CSR-Versprechen künftig glaubwürdiger?",
          "Unabhängige Kontrollen beim Zulieferer und veröffentlichte Ergebnisse",
          "Ein größeres Logo „fair“ auf dem Etikett",
          "Messbare, unabhängig geprüfte Angaben unterscheiden Verantwortung von Greenwashing.",
        ),
      ],
      "Verantwortung zeigt sich in der Lieferkette, nicht im Werbeslogan.",
    ),
    tasks: {
      1: write(
        "Erkläre den Unterschied zwischen Shareholder- und Stakeholder-Interessen an einem Unternehmen aus deiner Region.",
        ["Wer sind die Eigentümer?", "Welche anderen Gruppen sind betroffen?"],
        "Die Brauerei in unserem Ort gehört einer Familie, die als Shareholder Gewinn erwartet. Stakeholder sind außerdem die Beschäftigten, die sichere Arbeit wollen, die Gaststätten als Kunden, die Landwirte als Gerstenlieferanten und die Anwohner, die wenig Lkw-Verkehr wünschen. Wenn die Brauerei die Preise erhöht, freut das die Eigentümer, aber nicht die Gaststätten.",
        ["Nennt Shareholder", "Nennt mindestens drei Stakeholder mit Interessen", "Zeigt einen Interessenkonflikt"],
      ),
      2: write(
        "Beurteile die Aussage: „Die soziale Verantwortung eines Unternehmens besteht darin, seinen Gewinn zu steigern.“",
        ["Was spricht aus Sicht der Eigentümer dafür?", "Welche Folgen hätte reine Gewinnorientierung für Stakeholder?"],
        "Für die Aussage spricht, dass gewinnstarke Unternehmen Arbeitsplätze sichern, Steuern zahlen und investieren. Wer nur auf Gewinn achtet, kann aber Kosten auf andere abwälzen, etwa durch Umweltschäden oder schlechte Arbeitsbedingungen bei Zulieferern. Langfristig schadet das oft auch dem Ruf und damit dem Gewinn. Ich halte die Aussage deshalb für zu eng: Gewinn ist notwendig, Verantwortung umfasst aber auch soziale und ökologische Folgen.",
        ["Nennt ein Argument dafür", "Nennt Folgen für Stakeholder", "Begründet ein eigenes Urteil"],
      ),
    },
  },
]);
