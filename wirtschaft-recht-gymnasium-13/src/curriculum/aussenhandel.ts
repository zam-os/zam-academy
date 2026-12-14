import { advanced, defineLesson as lesson, shared } from "./lesson";

export const AUSSENHANDEL = [
  lesson("leistungsbilanz", {
    title: "Die Leistungsbilanz lesen",
    places: shared("2.2"),
    hook: "Ein Land exportiert mehr Autos, als es importiert. Hat es deshalb automatisch einen Überschuss mit dem Ausland?",
    explanation: [
      "Die **Zahlungsbilanz** erfasst alle wirtschaftlichen Transaktionen eines Landes mit dem Ausland in einem Zeitraum. Ihr wichtigster Teil ist die **Leistungsbilanz**. Sie besteht aus vier Teilbilanzen: dem **Warenhandel** (Exporte und Importe von Gütern), den **Dienstleistungen** (etwa Reisen, Transport, Lizenzen), den **Primäreinkommen** (Erwerbs- und Vermögenseinkommen wie Löhne von Grenzpendlern, Zinsen, Dividenden) und den **Sekundäreinkommen** (Zahlungen ohne Gegenleistung, etwa Überweisungen von Beschäftigten in ihre Heimatländer oder Beiträge an internationale Organisationen).",
      "Der **Leistungsbilanzsaldo** ist die Summe der vier Teilsalden. Ein **Überschuss** bedeutet, dass ein Land mehr Einnahmen aus dem Ausland erzielt, als es dorthin zahlt; ein **Defizit** das Gegenteil. Ein hoher Warenhandelsüberschuss kann durch Defizite bei Dienstleistungen, etwa durch viele Urlaubsreisen ins Ausland, oder bei den Sekundäreinkommen teilweise ausgeglichen werden.",
      "Um Länder verschiedener Größe zu vergleichen, setzt man den Saldo ins Verhältnis zum **Bruttoinlandsprodukt**. Die EU beobachtet im Verfahren gegen makroökonomische Ungleichgewichte unter anderem, ob der Saldo im Dreijahresdurchschnitt über 6 % des BIP oder unter −4 % des BIP liegt. Aktuelle Werte für Deutschland veröffentlicht die Bundesbank.",
    ],
    example:
      "Ein Modellland hat Warenexporte von 180 Mrd. € und Warenimporte von 150 Mrd. €: Warenhandel +30 Mrd. €. Dienstleistungen −12 Mrd. €, Primäreinkommen +8 Mrd. €, Sekundäreinkommen −6 Mrd. €. Leistungsbilanzsaldo: 30 − 12 + 8 − 6 = 20 Mrd. €. Bei einem BIP von 800 Mrd. € sind das 2,5 % des BIP.",
    terms: [
      ["Leistungsbilanz", "Teil der Zahlungsbilanz mit Warenhandel, Dienstleistungen, Primär- und Sekundäreinkommen."],
      ["Primäreinkommen", "Grenzüberschreitende Erwerbs- und Vermögenseinkommen, etwa Zinsen und Dividenden."],
      ["Sekundäreinkommen", "Laufende Übertragungen ohne Gegenleistung, etwa Heimatüberweisungen."],
    ],
    advanced: {
      title: "Kapitalbilanz: die Kehrseite der Leistungsbilanz",
      paragraphs: [
        "Die **Kapitalbilanz** erfasst die Veränderung der Forderungen und Verbindlichkeiten gegenüber dem Ausland: Direktinvestitionen, Wertpapiere, Kredite und Währungsreserven. In der Systematik der Bundesbank gilt: Leistungsbilanz + Vermögensänderungsbilanz − Kapitalbilanz + statistisch nicht aufgliederbare Transaktionen = 0.",
        "Ein **Leistungsbilanzüberschuss** geht deshalb mit einem **Nettokapitalexport** einher: Das Land baut Forderungen gegenüber dem Ausland auf, es verleiht gewissermaßen seine Ersparnisse. Ein **Defizit** wird durch **Kapitalimporte** finanziert, das Land verschuldet sich gegenüber dem Ausland oder verkauft Vermögen. Ob das ein Problem ist, hängt davon ab, wofür das Kapital verwendet wird: für Investitionen, die später Erträge bringen, oder für Konsum.",
      ],
      terms: [
        ["Kapitalbilanz", "Erfasst die Veränderung der Auslandsforderungen und -verbindlichkeiten."],
        ["Nettokapitalexport", "Ein Land erwirbt per saldo mehr Forderungen gegenüber dem Ausland, als es Verbindlichkeiten eingeht."],
      ],
    },
    takeaway:
      "Der Leistungsbilanzsaldo ist die Summe aus Warenhandel, Dienstleistungen, Primär- und Sekundäreinkommen; für Vergleiche setzt man ihn ins Verhältnis zum BIP.",
    diagram: [
      "Aufbau der Leistungsbilanz",
      "Warenhandel",
      "Dienstleistungen",
      "Primäreinkommen",
      "Sekundäreinkommen",
      "Summe: Leistungsbilanzsaldo",
    ],
    check: [
      "Ein Land hat einen Überschuss im Warenhandel von 40 Mrd. €, aber ein Defizit bei Dienstleistungen von 45 Mrd. €; Primär- und Sekundäreinkommen gleichen sich aus. Wie ist der Leistungsbilanzsaldo?",
      "Er ist negativ: −5 Mrd. €.",
      "Er ist positiv, weil der Warenhandel entscheidet.",
      "Er beträgt +85 Mrd. €, weil man die Beträge addiert.",
      "40 − 45 + 0 = −5 Mrd. €. Alle Teilbilanzen zählen.",
    ],
    sort: [
      ["Warenhandel", "Ein Maschinenbauer liefert Anlagen nach Indien.", "Export eines Gutes."],
      ["Dienstleistungen", "Eine Familie aus Bayern macht Urlaub in Italien.", "Reiseverkehr ist ein Dienstleistungsimport."],
      ["Sekundäreinkommen", "Eine Pflegekraft überweist monatlich Geld an ihre Familie im Ausland.", "Übertragung ohne Gegenleistung."],
    ],
    case: [
      "In einer Zeitung steht: „Unser Land hat wieder einen Exportüberschuss bei Waren, also verdient es am Ausland.“ Im selben Jahr hat das Land hohe Zinszahlungen an ausländische Gläubiger und ein großes Defizit bei Reisen.",
      "Was sollte man vor einem Urteil prüfen?",
      "Den gesamten Leistungsbilanzsaldo einschließlich Dienstleistungen, Primär- und Sekundäreinkommen.",
      "Nichts, denn der Warenhandel entspricht der Leistungsbilanz.",
      "Nur die Zinszahlungen, weil sie zur Kapitalbilanz gehören.",
      "Zinsen gehören zu den Primäreinkommen, Reisen zu den Dienstleistungen. Beide können den Warenüberschuss aufzehren.",
    ],
    guided: [
      "Berechne den Leistungsbilanzsaldo: Warenhandel +25 Mrd. €, Dienstleistungen −18 Mrd. €, Primäreinkommen +10 Mrd. €, Sekundäreinkommen −9 Mrd. €. Deute das Ergebnis.",
      "25 − 18 + 10 − 9 = 8 Mrd. €. Das Land hat einen leichten Leistungsbilanzüberschuss: Es nimmt aus dem Ausland mehr ein, als es dorthin zahlt. Der Warenüberschuss wird durch die Defizite bei Dienstleistungen und Sekundäreinkommen größtenteils ausgeglichen.",
    ],
    transfer: [
      "Ein Land hat seit Jahren einen Leistungsbilanzüberschuss von 7 % des BIP. Interpretiere diesen Wert vor dem Hintergrund des Ziels eines außenwirtschaftlichen Gleichgewichts.",
      "Ein Überschuss von 7 % liegt deutlich über der Schwelle von 6 %, die die EU beobachtet. Das Land exportiert mehr Leistungen, als es importiert, und baut Forderungen gegenüber dem Ausland auf. Das spricht für hohe Wettbewerbsfähigkeit, kann aber auf eine schwache Binnennachfrage hinweisen. Spiegelbildlich müssen andere Länder Defizite haben und sich verschulden; das kann Ungleichgewichte und Handelskonflikte verursachen. Ein außenwirtschaftliches Gleichgewicht ist also nicht erreicht.",
    ],
    cues: [
      "Rechne alle vier Teilbilanzen ein.",
      "Setze den Saldo ins Verhältnis zum BIP.",
      "Deute ihn mit Blick auf das Gleichgewichtsziel.",
    ],
    sources: ["zahlungsbilanz"],
    lab: "zahlungsbilanz",
    practice: "leistungsbilanz",
  }),
  lesson("aussenwirtschaftliches-gleichgewicht", {
    title: "Außenwirtschaftliches Gleichgewicht und seine Störungen",
    places: shared("2.2"),
    hook: "Ist ein Exportüberschuss nicht einfach ein Erfolg? Warum nennt das Stabilitätsgesetz ein „Gleichgewicht“ als Ziel?",
    explanation: [
      "Das **außenwirtschaftliche Gleichgewicht** gehört zum magischen Viereck des Stabilitätsgesetzes, das du aus der 12. Jahrgangsstufe kennst. Gemeint ist meist eine **ausgeglichene oder auf Dauer tragfähige Leistungsbilanz**. Begründet wird das Ziel damit, dass dauerhafte Ungleichgewichte in beide Richtungen Probleme verursachen.",
      "**Dauerhafte Defizite** bedeuten, dass ein Land mehr verbraucht, als es produziert, und sich gegenüber dem Ausland **verschuldet**. Steigt die Auslandsschuld stark, können Kapitalgeber das Vertrauen verlieren; dann drohen Abwertung, steigende Zinsen und eine Krise. Fließt Nachfrage dauerhaft ins Ausland, kann im Inland **Unterbeschäftigung** entstehen.",
      "**Dauerhafte Überschüsse** bedeuten, dass ein Land Ersparnisse ins Ausland verleiht. Die Forderungen können an Wert verlieren, wenn Schuldner nicht zahlen. Starke Auslandsnachfrage kann zudem Preise treiben; bei festen Wechselkursen strömt Geld ins Land. Man spricht von **importierter Inflation**, die auch durch steigende Importpreise entsteht, etwa nach einer Abwertung oder bei teurer Energie. Überschüsse des einen sind Defizite anderer; das kann Handelskonflikte auslösen.",
    ],
    example:
      "Ein Land importiert seit Jahren deutlich mehr, als es exportiert, und finanziert das mit Krediten aus dem Ausland. Als Anleger zweifeln, ob es die Kredite bedienen kann, ziehen sie Kapital ab. Die Währung wertet stark ab, Importe von Energie werden teurer, und die Inflation steigt: Verschuldung und importierte Inflation treffen zusammen.",
    terms: [
      ["Außenwirtschaftliches Gleichgewicht", "Ausgeglichene oder dauerhaft tragfähige Leistungsbilanz."],
      ["Importierte Inflation", "Preisanstieg, der vom Ausland ausgeht, etwa über Importpreise oder starke Auslandsnachfrage."],
      ["Auslandsverschuldung", "Netto-Verbindlichkeiten eines Landes gegenüber dem Ausland."],
    ],
    takeaway:
      "Dauerhafte Defizite führen zu Auslandsverschuldung und können Arbeitsplätze kosten; dauerhafte Überschüsse bergen importierte Inflation, Forderungsrisiken und Konflikte mit Handelspartnern.",
    diagram: [
      "Probleme dauerhafter Ungleichgewichte",
      "Defizit: Auslandsverschuldung, Vertrauensverlust, Unterbeschäftigung",
      "Überschuss: importierte Inflation, Forderungsrisiken, Handelskonflikte",
      "Ziel: tragfähige, annähernd ausgeglichene Leistungsbilanz",
    ],
    layout: "comparison",
    check: [
      "Welches Problem ist typisch für ein Land mit dauerhaftem Leistungsbilanzdefizit?",
      "Eine wachsende Verschuldung gegenüber dem Ausland.",
      "Eine zu hohe Ersparnis, die im Ausland angelegt wird.",
      "Eine dauerhafte Aufwertung durch Kapitalzuflüsse ohne jede Gegenbuchung.",
      "Ein Defizit muss durch Kapitalimporte finanziert werden, also durch Verschuldung oder den Verkauf von Vermögen.",
    ],
    sort: [
      ["Folge eines Defizits", "Ausländische Kreditgeber verlangen höhere Zinsen, weil die Auslandsschuld steigt.", "Das Defizit wird mit Kapitalimporten finanziert."],
      ["Folge eines Überschusses", "Handelspartner drohen mit Zöllen, weil ihre Defizite wachsen.", "Überschüsse des einen sind Defizite des anderen."],
      ["Importierte Inflation", "Nach einer Abwertung steigen die Preise für importiertes Öl.", "Die Teuerung kommt über Importpreise ins Land."],
    ],
    case: [
      "Ein Politiker sagt: „Je höher unser Exportüberschuss, desto besser für alle.“",
      "Welche Gegenposition ist am besten begründet?",
      "Hohe Dauerüberschüsse können auf schwache Binnennachfrage hindeuten, Forderungsrisiken schaffen und Konflikte mit Defizitländern auslösen.",
      "Exportüberschüsse sind immer schädlich, weil Exporte Arbeitsplätze vernichten.",
      "Exportüberschüsse sind ohne Bedeutung, weil nur der Binnenmarkt zählt.",
      "Ein Gleichgewichtsziel bedeutet nicht, Exporte zu bremsen, sondern dauerhafte Ungleichgewichte zu vermeiden.",
    ],
    guided: [
      "Erkläre, wie über die Importpreise importierte Inflation entstehen kann. Nutze ein Beispiel.",
      "Werden Importgüter teurer, etwa weil der Ölpreis steigt oder die eigene Währung abwertet, steigen die Kosten von Unternehmen und die Preise für Verbraucher im Inland. Kostet ein Barrel Öl in US-Dollar gleich viel, der Euro wertet aber ab, müssen Raffinerien mehr Euro zahlen. Höhere Energiepreise fließen in viele andere Preise ein.",
    ],
    transfer: [
      "Leite ab, welche Probleme einem Land drohen, dessen Leistungsbilanzdefizit über Jahre bei 6 % des BIP liegt und vor allem durch kurzfristige Kredite aus dem Ausland finanziert wird.",
      "Das Land verschuldet sich jedes Jahr stark gegenüber dem Ausland. Kurzfristige Kredite müssen ständig erneuert werden; wenn Anleger das Vertrauen verlieren, ziehen sie Kapital ab. Die Währung wertet dann ab, Importe und Auslandsschulden in fremder Währung werden teurer, und es droht importierte Inflation. Um Kapital zu halten, muss die Zentralbank eventuell die Zinsen erhöhen, was Investitionen und Beschäftigung belastet. Fließt Nachfrage dauerhaft ins Ausland, kann zudem Unterbeschäftigung entstehen.",
    ],
    cues: [
      "Begründe das Ziel eines Gleichgewichts.",
      "Unterscheide Folgen von Defiziten und Überschüssen.",
      "Nenne Verschuldung, Unterbeschäftigung und importierte Inflation.",
    ],
    sources: ["zahlungsbilanz"],
  }),
  lesson("devisenmarkt", {
    title: "Wechselkursbildung im Marktmodell",
    places: shared("2.2"),
    hook: "Gestern kostete ein Euro 1,10 US-Dollar, heute 1,12. Wer bestimmt eigentlich diesen Preis?",
    explanation: [
      "Ein **Wechselkurs** ist der Preis einer Währung in einer anderen. Im Euroraum wird er meist als **Mengennotierung** angegeben: 1 € = 1,10 US-$. Bei **flexiblen Wechselkursen**, wie zwischen Euro und US-Dollar, bildet er sich am **Devisenmarkt** durch Angebot und Nachfrage; aus der 11. Jahrgangsstufe kennst du das Marktmodell.",
      "**Nachfrage nach Euro** entsteht, wenn Menschen außerhalb des Euroraums Güter und Dienstleistungen aus dem Euroraum kaufen oder dort Geld anlegen, etwa weil die Zinsen höher sind. **Angebot an Euro** entsteht, wenn Menschen im Euroraum Güter importieren oder im Ausland investieren; sie tauschen dafür Euro in Fremdwährung.",
      "Steigt die Nachfrage nach Euro, verschiebt sich die Nachfragekurve nach rechts, der Euro **wertet auf**: Für 1 € bekommt man mehr Dollar. Steigt das Angebot an Euro, **wertet er ab**. Im Schnittpunkt liegt der **Gleichgewichtskurs**. Bei **festen Wechselkursen** muss die Zentralbank dagegen durch Käufe und Verkäufe von Devisen eingreifen, um den Kurs zu halten.",
    ],
    example:
      "US-Firmen bestellen mehr Maschinen aus Deutschland. Um zu bezahlen, tauschen sie Dollar in Euro: Die Nachfrage nach Euro steigt, der Kurs steigt etwa von 1,10 US-$ auf 1,15 US-$ je Euro. Kaufen gleichzeitig mehr Europäer Laptops aus den USA, steigt auch das Angebot an Euro; der Kurs kann dann nahezu unverändert bleiben, obwohl mehr Euro gehandelt werden.",
    terms: [
      ["Mengennotierung", "Gibt an, wie viele Einheiten der Fremdwährung man für 1 € erhält."],
      ["Aufwertung", "Die eigene Währung wird teurer: Für 1 € erhält man mehr Fremdwährung."],
      ["Abwertung", "Die eigene Währung wird billiger: Für 1 € erhält man weniger Fremdwährung."],
      ["Flexibler Wechselkurs", "Kurs, der sich frei am Devisenmarkt bildet."],
    ],
    takeaway:
      "Der Wechselkurs bildet sich am Devisenmarkt aus Nachfrage nach Euro (Exporte, Kapitalzuflüsse) und Angebot an Euro (Importe, Kapitalabflüsse); mehr Nachfrage wertet den Euro auf.",
    diagram: [
      "Devisenmarkt für Euro",
      "Nachfrage nach Euro: Käufe aus dem Euroraum, Anlagen im Euroraum",
      "Angebot an Euro: Importe in den Euroraum, Anlagen im Ausland",
      "Schnittpunkt: Gleichgewichtskurs",
    ],
    check: [
      "Die Zinsen im Euroraum steigen deutlich stärker als in den USA. Was passiert im Modell tendenziell?",
      "Die Nachfrage nach Euro steigt, der Euro wertet auf.",
      "Das Angebot an Euro steigt, der Euro wertet ab.",
      "Der Wechselkurs bleibt gleich, weil Zinsen ihn nicht beeinflussen.",
      "Höhere Zinsen ziehen Kapital an. Anleger brauchen Euro, um im Euroraum anzulegen.",
    ],
    sort: [
      ["Nachfrage nach Euro steigt", "Touristen aus den USA reisen vermehrt nach Spanien.", "Sie tauschen Dollar in Euro."],
      ["Angebot an Euro steigt", "Europäische Firmen kaufen mehr Flüssiggas in den USA.", "Sie tauschen Euro in Dollar."],
      ["Eingriff bei festem Kurs", "Eine Zentralbank kauft die eigene Währung mit Devisenreserven.", "Bei festen Kursen hält die Zentralbank den Kurs durch Interventionen."],
    ],
    case: [
      "Ein Unternehmen aus dem Euroraum erwartet, dass der Euro aufwertet, weil die USA ihre Zinsen senken und die EZB ihre Zinsen hält.",
      "Wie begründet das Marktmodell diese Erwartung?",
      "Der Zinsvorsprung des Euroraums lockt Kapital an; die Nachfrage nach Euro steigt.",
      "Sinkende US-Zinsen erhöhen das Angebot an Euro.",
      "Zinsunterschiede wirken nur auf feste Wechselkurse.",
      "Anleger suchen höhere Renditen und fragen dafür Euro nach.",
    ],
    guided: [
      "Beschreibe mit dem Marktmodell, wie sich der Kurs des Euro verändert, wenn Europäer deutlich mehr US-Aktien kaufen.",
      "Um US-Aktien zu kaufen, tauschen Europäer Euro in Dollar. Das Angebot an Euro am Devisenmarkt steigt, die Angebotskurve verschiebt sich nach rechts. Beim alten Kurs gibt es ein Überangebot an Euro, der Kurs sinkt: Der Euro wertet ab, für 1 € gibt es weniger Dollar.",
    ],
    transfer: [
      "Stelle an einem konkreten Beispiel dar, wie sich eine Rezession in den USA über den Außenhandel auf den Kurs des Euro auswirken kann.",
      "In einer Rezession kaufen US-Unternehmen und -Haushalte weniger Güter aus dem Euroraum, etwa Autos und Maschinen. Damit sinkt die Nachfrage nach Euro, die Nachfragekurve verschiebt sich nach links. Im Modell wertet der Euro ab. Gleichzeitig kann die US-Notenbank die Zinsen senken, was Kapital in den Euroraum lenkt und dem Effekt entgegenwirkt. Das Ergebnis hängt also davon ab, welcher Einfluss überwiegt.",
    ],
    cues: [
      "Benenne, ob Angebot oder Nachfrage nach Euro betroffen ist.",
      "Beschreibe die Verschiebung der Kurve.",
      "Leite Auf- oder Abwertung ab.",
    ],
    sources: ["referenzkurse"],
    lab: "devisenmarkt",
  }),
  lesson("wechselkurs-wirkungen", {
    title: "Wechselkurse und Außenhandel: Ursachen und Folgen",
    places: shared("2.2"),
    hook: "Ein starker Euro macht Urlaub in New York billiger. Warum klagen dann manche Exportunternehmen?",
    explanation: [
      "**Ursachen** von Wechselkursschwankungen sind vor allem: Unterschiede bei den **Zinsen**, die Kapital lenken; Unterschiede bei der **Inflation**, weil eine Währung mit hoher Inflation an Kaufkraft verliert; die **Konjunktur** und damit die Nachfrage nach Exporten; **Erwartungen** und Spekulation; politische Unsicherheit, bei der Anleger in als sicher geltende Währungen fliehen.",
      "**Folgen einer Aufwertung des Euro**: Für Käufer außerhalb des Euroraums werden Güter aus dem Euroraum teurer, die **Exporte** sinken tendenziell. Importe werden in Euro billiger, die **Importe** steigen, und niedrigere Importpreise dämpfen die **Inflation**. Exportorientierte Unternehmen und ihre Beschäftigten werden belastet, Verbraucher und Unternehmen, die Rohstoffe importieren, entlastet.",
      "**Folgen einer Abwertung** sind spiegelbildlich: Exporte werden günstiger, die Exportindustrie gewinnt, Importe und damit Energie werden teurer, es droht **importierte Inflation**. Umgekehrt wirkt der Außenhandel auf die Kurse zurück: Steigende Exporte erhöhen die Nachfrage nach Euro. Diese **Wechselwirkung** macht Wechselkurse zu einem Bindeglied zwischen den Volkswirtschaften.",
    ],
    example:
      "Eine Maschine kostet 100 000 €. Bei 1 € = 1,10 US-$ zahlt ein US-Kunde 110 000 US-$. Wertet der Euro auf 1,25 US-$ auf, zahlt er 125 000 US-$, also rund 13,6 % mehr. Umgekehrt kostet eine US-Software für 55 000 US-$ einen europäischen Kunden zuerst 50 000 €, danach nur noch 44 000 €.",
    terms: [
      ["Kaufkraftparität", "Langfristige Tendenz, dass Wechselkurse Unterschiede in der Inflation ausgleichen."],
      ["Exportpreis in Fremdwährung", "Preis in Euro mal Wechselkurs in Mengennotierung."],
      ["Importpreis in Euro", "Preis in Fremdwährung geteilt durch den Wechselkurs in Mengennotierung."],
    ],
    advanced: {
      title: "Theoretischer Leistungsbilanzausgleich bei freien Wechselkursen",
      paragraphs: [
        "Im Modell gleichen **freie Wechselkurse** eine Leistungsbilanz von selbst aus: Hat der Euroraum ein Defizit, bieten Importeure mehr Euro an, als Exporteure nachfragen. Der Euro wertet ab, Exporte werden billiger, Importe teurer, das Defizit schrumpft. Bei einem Überschuss läuft der Mechanismus umgekehrt über eine Aufwertung.",
        "In der Wirklichkeit funktioniert das nur eingeschränkt. Die **Kapitalströme** sind viel größer als die Handelsströme und bestimmen die Kurse oft stärker. Nach einer Abwertung verschlechtert sich die Leistungsbilanz zunächst sogar, weil bestehende Verträge noch zu alten Mengen laufen, Importe aber sofort teurer werden (**J-Kurven-Effekt**). Reagieren Exporte und Importe nur schwach auf Preise, bleibt der Ausgleich klein.",
      ],
      terms: [
        ["J-Kurven-Effekt", "Kurzfristige Verschlechterung der Leistungsbilanz nach einer Abwertung, bevor die Mengen reagieren."],
      ],
    },
    takeaway:
      "Eine Aufwertung verteuert Exporte und verbilligt Importe, eine Abwertung umgekehrt; der Außenhandel wirkt zugleich über Angebot und Nachfrage am Devisenmarkt auf den Kurs zurück.",
    diagram: [
      "Wirkung einer Aufwertung des Euro",
      "Euro wertet auf",
      "Exporte werden im Ausland teurer, Importe in Euro billiger",
      "Exportmenge sinkt, Importmenge steigt, Inflation sinkt",
      "Weniger Nachfrage nach Euro bremst die Aufwertung",
    ],
    check: [
      "Der Euro wertet gegenüber dem Dollar ab. Welche Folge ist typisch?",
      "Güter aus dem Euroraum werden für US-Kunden günstiger, Importe aus den USA werden in Euro teurer.",
      "Exporte aus dem Euroraum werden in den USA teurer.",
      "Die Inflation im Euroraum sinkt, weil Importe billiger werden.",
      "Bei einer Abwertung bekommt man für 1 € weniger Dollar. Der Dollarpreis eines Euro-Guts sinkt, der Europreis eines Dollar-Guts steigt.",
    ],
    sort: [
      ["Profitiert von Aufwertung", "Eine Fluggesellschaft, die Kerosin in Dollar einkauft.", "Ihre Importkosten in Euro sinken."],
      ["Leidet unter Aufwertung", "Ein Maschinenbauer, der 70 % seiner Produktion in die USA verkauft.", "Seine Produkte werden dort teurer."],
      ["Ursache einer Abwertung", "Die Inflation im Euroraum ist dauerhaft höher als in den USA.", "Der Euro verliert an Kaufkraft."],
    ],
    case: [
      "Der Euro wertet innerhalb eines Jahres von 1,05 US-$ auf 1,20 US-$ auf. Ein Weingut exportiert vor allem in die USA, eine Bäckerei kauft Weizen auf dem Weltmarkt in Dollar.",
      "Wie wirkt die Aufwertung auf die beiden Betriebe?",
      "Das Weingut wird belastet, weil sein Wein in den USA teurer wird; die Bäckerei wird entlastet, weil Weizen in Euro billiger wird.",
      "Beide werden gleich belastet, weil jede Kursänderung schadet.",
      "Das Weingut profitiert, weil es für jede Flasche mehr Dollar verlangen kann, ohne Kunden zu verlieren.",
      "Eine Aufwertung verschiebt Vorteile von Exporteuren zu Importeuren.",
    ],
    guided: [
      "Ein Fahrrad kostet 800 €. Berechne den Preis in US-Dollar bei 1 € = 1,10 US-$ und bei 1 € = 1,20 US-$ und deute die Änderung.",
      "Bei 1,10 US-$: 800 · 1,10 = 880 US-$. Bei 1,20 US-$: 800 · 1,20 = 960 US-$. Das Fahrrad wird für US-Kunden um 80 US-$ teurer, obwohl sich der Europreis nicht geändert hat. Die Aufwertung erschwert den Export.",
    ],
    transfer: [
      "Stelle die Wechselwirkungen zwischen Außenhandel und Wechselkurs an einem selbst gewählten Beispiel dar, einschließlich einer Rückwirkung auf den Kurs.",
      "Steigt die Nachfrage aus Asien nach europäischen Autos, kaufen asiatische Händler mehr Euro, der Euro wertet auf. Die Aufwertung macht die Autos in Asien teurer, und europäische Kunden kaufen mehr günstige Importe. Damit sinkt die Nachfrage nach Euro, und das Angebot an Euro steigt: Die Aufwertung bremst sich selbst. Außenhandel bestimmt also den Kurs, und der Kurs wirkt auf den Außenhandel zurück.",
    ],
    cues: [
      "Nenne die Ursache der Kursänderung.",
      "Rechne Export- und Importpreise um.",
      "Beschreibe Wirkung und Rückwirkung.",
    ],
    sources: ["referenzkurse"],
    practice: "wechselkurs",
  }),
  lesson("handelspolitik", {
    title: "Außenhandels- und währungspolitische Maßnahmen",
    places: shared("2.2"),
    hook: "Ein Land erhebt Zölle auf importierte Elektroautos. Wer profitiert, wer zahlt, und wie reagieren die anderen?",
    explanation: [
      "**Außenhandelspolitische Maßnahmen** greifen in den Handel ein. **Zölle** verteuern Importe; **Kontingente** begrenzen ihre Menge; **Subventionen** verbilligen heimische Produkte; **nichttarifäre Handelshemmnisse** wie besondere Normen oder aufwendige Zulassungen erschweren den Marktzugang. Umgekehrt senken **Freihandelsabkommen** Zölle und Hemmnisse. In der EU ist die Handelspolitik eine gemeinsame Aufgabe der Union; Regeln für den Welthandel setzt die **WTO**.",
      "**Währungspolitische Maßnahmen** beeinflussen den Wechselkurs: **Devisenmarktinterventionen**, bei denen eine Zentralbank Währungen kauft oder verkauft, die Bindung an eine andere Währung (fester Wechselkurs) oder **Kapitalverkehrskontrollen**. Länder, die ihre Währung künstlich niedrig halten, verschaffen ihren Exporteuren Vorteile und werden dafür kritisiert.",
      "Diskutiere solche Maßnahmen aus **unterschiedlichen Perspektiven**: **Verbraucher** zahlen bei Zöllen höhere Preise. **Heimische Produzenten**, die mit Importen konkurrieren, gewinnen Schutz. **Exporteure** fürchten Gegenzölle und teurere Vorprodukte. Der **Staat** erhält Zolleinnahmen, verliert aber Effizienz. **Handelspartner** reagieren womöglich mit Vergeltung. Aus der 11. Jahrgangsstufe kennst du die Gründe für Freihandel; hier geht es um aktuelle Maßnahmen und ihre Folgen.",
    ],
    example:
      "Als die USA 2025 ihre Zölle auf Importe aus vielen Ländern deutlich anhoben, wurden importierte Güter für US-Verbraucher teurer, und US-Hersteller mit Konkurrenz aus dem Ausland gewannen Spielraum für Preiserhöhungen. Handelspartner wie die EU standen vor der Frage, ob sie mit Gegenzöllen antworten oder verhandeln. Ein Modellbeispiel: Bei einem Weltmarktpreis von 10 € und einem Zoll von 4 € steigt der Inlandspreis auf 14 €.",
    terms: [
      ["Zoll", "Abgabe auf eingeführte Güter; verteuert Importe."],
      ["Nichttarifäres Handelshemmnis", "Handelsbeschränkung ohne Zoll, etwa durch Normen oder Zulassungsverfahren."],
      ["Devisenmarktintervention", "Kauf oder Verkauf von Währungen durch eine Zentralbank, um den Kurs zu beeinflussen."],
    ],
    takeaway:
      "Zölle schützen einzelne Branchen und bringen Einnahmen, verteuern aber Güter für Verbraucher und Unternehmen und riskieren Gegenmaßnahmen; jede Maßnahme muss aus mehreren Perspektiven beurteilt werden.",
    diagram: [
      "Wirkungen eines Zolls im Inland",
      "Inlandspreis steigt um den Zoll",
      "Heimische Produktion steigt, Nachfrage sinkt",
      "Importe sinken, der Staat nimmt Zoll ein",
      "Effizienzverlust und mögliche Gegenzölle",
    ],
    check: [
      "Welche Gruppe verliert in der Regel durch einen Importzoll auf Waschmaschinen?",
      "Die Verbraucher, die höhere Preise zahlen.",
      "Die heimischen Waschmaschinenhersteller.",
      "Der Staat, weil er keine Einnahmen erzielt.",
      "Der Zoll verteuert Importe und erlaubt auch heimischen Anbietern höhere Preise.",
    ],
    sort: [
      ["Tarifäre Maßnahme", "Ein Land erhebt 25 % auf importierten Stahl.", "Ein Zoll ist eine Abgabe auf Importe."],
      ["Nichttarifäre Maßnahme", "Importierte Lebensmittel brauchen eine aufwendige zusätzliche Zulassung.", "Hemmnis ohne Zoll."],
      ["Währungspolitische Maßnahme", "Eine Zentralbank verkauft eigene Währung, um eine Aufwertung zu bremsen.", "Eingriff in den Devisenmarkt."],
    ],
    case: [
      "Ein Land führt hohe Zölle auf Solarmodule ein, um seine heimische Industrie zu schützen. Der wichtigste Handelspartner kündigt Gegenzölle auf Maschinen an.",
      "Welche Folge ist aus Sicht der Maschinenbauer des Landes zu erwarten?",
      "Ihre Exporte werden teurer und ihr Absatz im Partnerland sinkt.",
      "Sie profitieren, weil der Zoll auf Solarmodule auch sie schützt.",
      "Für sie ändert sich nichts, weil Zölle nur einzelne Branchen betreffen.",
      "Vergeltungszölle treffen oft Branchen, die mit dem ursprünglichen Zoll nichts zu tun haben.",
    ],
    guided: [
      "Diskutiere einen Zoll auf importierte Fahrräder aus der Sicht von Verbrauchern, heimischen Fahrradherstellern und dem Staat.",
      "Verbraucher zahlen mehr und haben weniger Auswahl. Heimische Hersteller können mehr absetzen und höhere Preise verlangen, was Arbeitsplätze sichern kann. Der Staat nimmt Zölle ein, verliert aber an Effizienz, und seine Exporteure riskieren Gegenmaßnahmen. Ob der Zoll sinnvoll ist, hängt davon ab, welche Interessen man stärker gewichtet.",
    ],
    transfer: [
      "Die EU erwägt Zölle auf subventionierte Elektroautos aus einem Drittland. Diskutiere die Maßnahme aus mindestens vier Perspektiven und urteile begründet.",
      "Verbraucher verlieren günstige Angebote. Europäische Hersteller und ihre Beschäftigten werden vor Konkurrenz geschützt, die durch staatliche Subventionen verzerrt ist. Exportorientierte Branchen der EU fürchten Gegenzölle des Drittlands. Für den Klimaschutz verteuern Zölle den Umstieg auf Elektroautos. Weil die Subventionen den fairen Wettbewerb verzerren und WTO-Regeln Ausgleichszölle zulassen, halte ich maßvolle, befristete Zölle für vertretbar, verbunden mit Verhandlungen, um einen Handelskonflikt zu vermeiden.",
    ],
    cues: [
      "Nenne die Maßnahme und ihre unmittelbare Wirkung.",
      "Diskutiere aus mehreren Perspektiven.",
      "Berücksichtige Reaktionen der Handelspartner und urteile.",
    ],
    sources: ["wto"],
    lab: "zoll",
    practice: "zoll",
  }),
  lesson("spieltheorie", {
    title: "Handelskonflikte spieltheoretisch beurteilen",
    places: advanced("2.2"),
    hook: "Beide Länder wären mit Freihandel besser dran. Warum landen sie trotzdem im Zollkrieg?",
    explanation: [
      "Die **Spieltheorie** untersucht Entscheidungen, deren Ergebnis auch von den Entscheidungen anderer abhängt. Zwei Länder wählen zwischen **Freihandel** und **Zoll**. Die Ergebnisse stehen in einer **Auszahlungsmatrix**.",
      "Eine Strategie ist **dominant**, wenn sie unabhängig davon, was der andere tut, besser ist. Ein **Nash-Gleichgewicht** liegt vor, wenn keiner durch einen einseitigen Wechsel besser abschneiden kann. Ein Ergebnis ist **Pareto-optimal**, wenn sich niemand verbessern kann, ohne dass ein anderer sich verschlechtert.",
      "Im **Gefangenendilemma** ist „Zoll“ für jedes Land dominant: Erhebt der andere keinen Zoll, gewinnt man durch einen eigenen Zoll; erhebt er einen, schützt man sich. Das Nash-Gleichgewicht ist der beiderseitige Zoll. Für beide besser und Pareto-optimal wäre beiderseitiger Freihandel. Auswege sind **verbindliche Regeln** wie die der WTO, **wiederholtes Spiel**, in dem Vertrauen und Vergeltung zählen (etwa „Wie du mir, so ich dir“), und Abkommen mit Sanktionen bei Verstößen.",
    ],
    example:
      "Auszahlungen (Land A, Land B): Freihandel/Freihandel (3, 3), Zoll/Freihandel (4, 1), Freihandel/Zoll (1, 4), Zoll/Zoll (2, 2). Für A ist Zoll besser, wenn B Freihandel wählt (4 > 3), und auch, wenn B Zoll wählt (2 > 1). Zoll ist dominant, für B ebenso. Nash-Gleichgewicht: (2, 2). Beide stünden mit (3, 3) besser da.",
    terms: [
      ["Dominante Strategie", "Strategie, die unabhängig von der Wahl des Gegenübers das beste Ergebnis bringt."],
      ["Nash-Gleichgewicht", "Strategiekombination, bei der keiner durch einseitiges Abweichen gewinnt."],
      ["Pareto-Optimum", "Zustand, in dem sich niemand verbessern kann, ohne einen anderen schlechterzustellen."],
      ["Gefangenendilemma", "Spiel, in dem individuell rationales Verhalten zu einem für alle schlechteren Ergebnis führt."],
    ],
    takeaway:
      "Im Gefangenendilemma ist Zoll für jedes Land dominant und das Nash-Gleichgewicht schlechter als das Pareto-optimale Freihandelsergebnis; verbindliche Regeln und wiederholte Spiele können das Dilemma entschärfen.",
    diagram: [
      "Zollkrieg als Gefangenendilemma",
      "Jedes Land prüft seine beste Antwort",
      "Zoll ist dominant",
      "Nash-Gleichgewicht: beide erheben Zölle",
      "Pareto-besser: beide wählen Freihandel",
    ],
    check: [
      "Wann ist ein Ergebnis ein Nash-Gleichgewicht?",
      "Wenn keiner der Spieler durch einseitiges Abweichen ein besseres Ergebnis erzielt.",
      "Wenn beide Spieler gemeinsam das höchste mögliche Ergebnis erzielen.",
      "Wenn ein Spieler eine dominante Strategie hat, egal was der andere tut.",
      "Ein Nash-Gleichgewicht muss nicht Pareto-optimal sein, wie das Gefangenendilemma zeigt.",
    ],
    sort: [
      ["Dominante Strategie", "Land A erhebt Zölle, egal ob B Zölle erhebt oder nicht, weil es jeweils besser abschneidet.", "Sie ist in jeder Lage die beste Antwort."],
      ["Nash-Gleichgewicht", "Beide erheben Zölle, und keiner gewinnt, wenn er allein darauf verzichtet.", "Keiner hat einen Anreiz zum Abweichen."],
      ["Pareto-Optimum", "Beide wählen Freihandel, und keiner kann sich verbessern, ohne dem anderen zu schaden.", "Kein Spieler kann gewinnen, ohne dass der andere verliert."],
    ],
    case: [
      "Zwei Länder spielen das Zollspiel nicht einmal, sondern jedes Jahr wieder. Beide wissen, dass der andere auf einen Zoll im nächsten Jahr mit einem eigenen Zoll antworten wird.",
      "Warum kann dauerhafter Freihandel dann stabil sein?",
      "Weil der kurzfristige Gewinn eines Zolls durch künftige Vergeltung aufgezehrt wird.",
      "Weil Zölle in wiederholten Spielen verboten sind.",
      "Weil Freihandel im wiederholten Spiel immer dominant ist, unabhängig von den Auszahlungen.",
      "In wiederholten Spielen zählen künftige Reaktionen. Glaubwürdige Vergeltung macht Kooperation lohnend.",
    ],
    guided: [
      "Prüfe in der Matrix (A, B): Frei/Frei (5, 5), Zoll/Frei (6, 2), Frei/Zoll (2, 6), Zoll/Zoll (3, 3), ob A eine dominante Strategie hat und wo das Nash-Gleichgewicht liegt.",
      "Wählt B Frei, erhält A mit Zoll 6 statt 5; wählt B Zoll, erhält A mit Zoll 3 statt 2. Zoll ist für A dominant, wegen der Symmetrie auch für B. Das Nash-Gleichgewicht ist Zoll/Zoll mit (3, 3). Frei/Frei mit (5, 5) wäre für beide besser: ein Gefangenendilemma.",
    ],
    transfer: [
      "Beurteile die Rolle der WTO aus spieltheoretischer Sicht. Wie kann eine Organisation das Gefangenendilemma im Welthandel entschärfen?",
      "Die WTO verändert die Spielregeln: Zollsenkungen werden verbindlich festgeschrieben, Verstöße können in einem Streitbeilegungsverfahren festgestellt werden, und Vergeltung wird geregelt. Damit sinkt der Gewinn eines einseitigen Zolls, und die Länder spielen ein wiederholtes Spiel mit bekannten Folgen. Kooperation wird stabiler. Funktioniert die Streitbeilegung aber nicht oder halten sich große Länder nicht an die Regeln, fällt das Spiel in das Dilemma zurück.",
    ],
    cues: [
      "Prüfe die besten Antworten jedes Spielers.",
      "Bestimme dominante Strategie, Nash-Gleichgewicht und Pareto-Optimum.",
      "Leite Auswege aus dem Dilemma ab.",
    ],
    sources: ["wto"],
    lab: "zollspiel",
  }),
  lesson("vernetzte-probleme", {
    title: "Gesamtwirtschaftliche Probleme vernetzt lösen",
    places: advanced("2.3"),
    hook: "Hohe Energiepreise, schwaches Wachstum, steigende Staatsschulden: Ein Problem hängt am anderen. Wie entwickelst du einen Lösungsvorschlag?",
    explanation: [
      "Aktuelle gesamtwirtschaftliche Probleme betreffen fast immer mehrere Ziele zugleich. Du verknüpfst dazu dein Wissen aus allen Bereichen: **volkswirtschaftliche Ziele und gesamtwirtschaftliche Lage**, **Wachstum und Beschäftigung**, **Einkommen und soziale Sicherung**, **Geld und Preisniveau** sowie **Außenhandel und Währung**.",
      "Ein bewährtes Vorgehen: **Problem und Ziele** benennen, **Ursachen** analysieren, mögliche **Maßnahmen** sammeln, ihre **Wirkungen und Nebenwirkungen** auf Ziele und Gruppen abschätzen, dann **begründet entscheiden**. Achte besonders auf **Wechselwirkungen zwischen Geld- und Fiskalpolitik**: Erhöht der Staat seine Ausgaben, während die EZB gegen Inflation kämpft, arbeiten beide gegeneinander; hohe Staatsschulden machen steigende Zinsen teurer.",
      "Viele Entscheidungen sind Abwägungen zwischen **Effizienz und Gerechtigkeit**: Eine Maßnahme kann Märkte wenig verzerren, aber Gruppen ungleich belasten, oder gezielt helfen, aber teuer und bürokratisch sein. Nenne deine Wertmaßstäbe offen. Aktuelle Daten recherchierst du in offiziellen Quellen wie Statistischem Bundesamt, Bundesbank und EZB.",
    ],
    example:
      "Problem: Energiepreise steigen stark, die Inflation liegt bei 6 %, Haushalte mit geringem Einkommen geraten in Not. Maßnahme A: Preisdeckel für alle. Wirkung: schnelle Entlastung, aber auch Wohlhabende profitieren, der Sparanreiz sinkt, die Kosten für den Staat sind hoch, und die Nachfrage bleibt hoch, was der EZB die Inflationsbekämpfung erschwert. Maßnahme B: gezielte Zahlungen an einkommensschwache Haushalte. Wirkung: gerechter verteilt und günstiger, die Preissignale bleiben erhalten, aber die Auszahlung ist aufwendig. Eine begründete Empfehlung gewichtet diese Folgen.",
    terms: [
      ["Policy-Mix", "Zusammenspiel von Geld- und Fiskalpolitik."],
      ["Zielkonflikt", "Eine Maßnahme fördert ein Ziel und gefährdet ein anderes."],
      ["Effizienz und Gerechtigkeit", "Abwägung zwischen möglichst geringer Verzerrung und fairer Verteilung von Lasten."],
    ],
    takeaway:
      "Löse komplexe Probleme schrittweise: Ziele und Ursachen klären, Maßnahmen sammeln, Wirkungen auf Ziele und Gruppen abwägen, auch zwischen Geld- und Fiskalpolitik, und dann mit offen gelegten Wertmaßstäben entscheiden.",
    diagram: [
      "Problemlösung in fünf Schritten",
      "Problem und betroffene Ziele",
      "Ursachen analysieren",
      "Maßnahmen sammeln",
      "Wirkungen auf Ziele und Gruppen abwägen",
      "Begründet entscheiden",
    ],
    check: [
      "Warum kann eine stark expansive Fiskalpolitik die Inflationsbekämpfung der EZB erschweren?",
      "Weil sie die Nachfrage erhöht, während die EZB sie mit höheren Zinsen dämpfen will.",
      "Weil die EZB Staatsausgaben genehmigen muss.",
      "Weil Fiskalpolitik nie auf die Nachfrage wirkt.",
      "Wenn beide Politiken in entgegengesetzte Richtungen wirken, braucht die EZB stärkere Zinserhöhungen.",
    ],
    sort: [
      ["Effizienzargument", "Ein Preisdeckel schwächt den Anreiz, Energie zu sparen.", "Preissignale steuern knappe Güter."],
      ["Gerechtigkeitsargument", "Haushalte mit geringem Einkommen geben einen größeren Anteil für Energie aus.", "Lasten sind ungleich verteilt."],
      ["Wechselwirkung Geld- und Fiskalpolitik", "Steigende Zinsen erhöhen die Zinslast eines hoch verschuldeten Staats.", "Geldpolitik wirkt auf den Spielraum der Fiskalpolitik."],
    ],
    case: [
      "Ein Land hat hohe Inflation und hohe Staatsschulden. Die Regierung will die Inflation mit großzügigen Zuschüssen an alle Haushalte abfedern.",
      "Welche Einschätzung berücksichtigt die Wechselwirkungen am besten?",
      "Breite Zuschüsse halten die Nachfrage hoch und können die Inflation verlängern; gezielte Hilfen für Bedürftige wären günstiger und störten die Geldpolitik weniger.",
      "Zuschüsse senken immer die Inflation, weil Haushalte mehr Geld haben.",
      "Die Staatsschulden spielen keine Rolle, weil die EZB sie finanziert.",
      "Die EZB darf Staaten nicht finanzieren, und mehr Nachfrage treibt die Preise. Gezielte Hilfen verbinden Gerechtigkeit mit Effizienz.",
    ],
    guided: [
      "Wende die fünf Schritte auf ein Problem an: Die Jugendarbeitslosigkeit in einer Region steigt, weil ein großer Arbeitgeber schließt.",
      "Problem: Arbeitslosigkeit gefährdet das Beschäftigungsziel und die Einkommen junger Menschen. Ursache: struktureller Wandel, die Stellen fallen dauerhaft weg. Maßnahmen: Umschulungen, Förderung neuer Ansiedlungen, Mobilitätshilfen. Wirkungen: Umschulungen wirken langsam, aber nachhaltig; Ansiedlungsförderung ist teuer und unsicher. Entscheidung: vor allem Qualifizierung, ergänzt um gezielte Ansiedlungsförderung, weil strukturelle Arbeitslosigkeit nicht mit Nachfragepolitik zu lösen ist.",
    ],
    transfer: [
      "Entwickle und erörtere einen Lösungsvorschlag für ein aktuelles gesamtwirtschaftliches Problem deiner Wahl. Recherchiere aktuelle Daten in einer offiziellen Quelle und berücksichtige mindestens zwei Ziele, zwei Gruppen und die Wechselwirkung zwischen Geld- und Fiskalpolitik.",
      "Ein gelungener Vorschlag benennt das Problem mit belegten Daten und Quelle, ordnet es den betroffenen Zielen zu und analysiert die Ursachen. Er vergleicht mindestens zwei Maßnahmen, schätzt ihre Wirkungen auf Ziele und Gruppen ab, prüft, ob Geld- und Fiskalpolitik zusammen- oder gegeneinander wirken, und wägt Effizienz und Gerechtigkeit ab. Am Ende steht eine begründete Empfehlung mit offen gelegten Wertmaßstäben und den Grenzen der eigenen Analyse.",
    ],
    cues: [
      "Benenne Ziele, Ursachen und Maßnahmen.",
      "Verknüpfe mindestens zwei Bereiche der Volkswirtschaftslehre.",
      "Wäge Effizienz und Gerechtigkeit ab und urteile begründet.",
    ],
    sources: ["vpi", "zahlungsbilanz", "ezb-geldpolitik"],
  }),
];
