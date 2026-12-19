import { check, compare, decide, place, sequence, sort, term, write } from "./lesson-parts";

/** Adapted from Wirtschaft und Recht 8 (WWG), whose LB 1 teaches the same contents. */
export const HOUSEHOLD = place({ andere: "1" }, [
  {
    id: "ko-knappheit",
    title: "Knappheit, Bedürfnisse und das ökonomische Prinzip",
    intro: "Du möchtest viel, aber Geld und Zeit reichen nie für alles. Genau hier beginnt Wirtschaften.",
    paragraphs: [
      "Ein **Bedürfnis** ist das Gefühl eines Mangels, verbunden mit dem Wunsch, ihn zu beseitigen: Hunger, der Wunsch nach neuen Kopfhörern oder nach Anerkennung. Man unterscheidet **Existenzbedürfnisse** wie Essen, Kleidung und Wohnen, ohne die man nicht leben kann, von **Kultur- und Luxusbedürfnissen** wie Kino, Markenkleidung oder Fernreisen. Die Bedürfnisse eines Menschen sind praktisch unbegrenzt: Ist ein Wunsch erfüllt, taucht der nächste auf.",
      "Die Mittel, um Bedürfnisse zu befriedigen, sind dagegen begrenzt. Dein Taschengeld reicht nur für einen Teil deiner Wünsche, und auch deine Zeit ist **knapp**: Ein Nachmittag lässt sich nur einmal verbringen. Diese **Knappheit** zwingt zu Entscheidungen. Wer seine Wünsche mit Geld erfüllen will und kann, äußert einen **Bedarf**, also ein kaufkraftgedecktes Bedürfnis. Kommt er damit auf den Markt, wird daraus Nachfrage.",
      "Damit die knappen Mittel möglichst viel bewirken, handeln Menschen nach dem **ökonomischen Prinzip**, auch Wirtschaftlichkeitsprinzip genannt. Es hat zwei Formen. Beim **Maximalprinzip** ist das Mittel fest vorgegeben und man holt das bestmögliche Ergebnis heraus: Mit 30 Euro Budget kaufst du die beste Sporthose, die du dafür findest. Beim **Minimalprinzip** ist das Ziel fest vorgegeben und man setzt so wenig Mittel wie möglich ein: Du willst genau diese Sporthose und suchst den günstigsten Anbieter.",
      "Wichtig ist, dass immer nur eine Größe festliegt. Die Aussage „mit möglichst wenig Geld möglichst viel kaufen“ klingt klug, ist aber unmöglich: Wer gar kein Geld ausgibt, bekommt nichts. Das ökonomische Prinzip sagt außerdem nichts darüber, ob ein Wunsch sinnvoll ist. Ob du eine Hose überhaupt brauchst, musst du vorher selbst entscheiden.",
    ],
    terms: [
      term("Bedürfnis", "Gefühl eines Mangels, verbunden mit dem Wunsch, ihn zu beseitigen."),
      term("Bedarf", "Bedürfnis, für das jemand genug Geld hat und das er am Markt erfüllen will."),
      term("Knappheit", "Die Mittel wie Geld und Zeit reichen nicht aus, um alle Bedürfnisse zu befriedigen."),
      term("Maximalprinzip", "Mit festen Mitteln ein möglichst großes Ergebnis erreichen."),
      term("Minimalprinzip", "Ein festes Ziel mit möglichst geringem Mitteleinsatz erreichen."),
    ],
    takeaway:
      "Bedürfnisse sind unbegrenzt, Mittel sind knapp. Nach dem ökonomischen Prinzip holst du entweder aus festen Mitteln das Beste heraus (Maximalprinzip) oder erreichst ein festes Ziel mit möglichst wenig Mitteln (Minimalprinzip).",
    visual: sequence(
      "Vom Bedürfnis zur wirtschaftlichen Entscheidung",
      "Bedürfnis: Ich empfinde einen Mangel.",
      "Bedarf: Ich habe Kaufkraft, um ihn zu beheben.",
      "Knappheit: Meine Mittel reichen nicht für alles.",
      "Ökonomisches Prinzip: Ich hole das Beste aus meinen Mitteln heraus.",
    ),
    sourceIds: [],
    quiz: check(
      "Ella will genau ein bestimmtes Paar Laufschuhe und vergleicht fünf Onlineshops, um den niedrigsten Preis zu finden. Nach welchem Prinzip handelt sie?",
      "Nach dem Minimalprinzip: Das Ziel steht fest, der Geldeinsatz soll möglichst klein sein.",
      [
        "Nach dem Maximalprinzip: Das Budget steht fest, das Ergebnis soll möglichst groß sein.",
        "Nach keinem Prinzip, denn wer vergleicht, verschwendet nur seine knappe Zeit.",
      ],
      "Das gewünschte Ergebnis, die bestimmten Schuhe, ist vorgegeben. Ella minimiert den Mitteleinsatz. Beim Maximalprinzip wäre der Betrag fest und das Ergebnis offen.",
    ),
    workshop: sort(
      "Maximal oder minimal?",
      "Ordne jede Entscheidung dem Maximal- oder dem Minimalprinzip zu.",
      ["Maximalprinzip", "Minimalprinzip"],
      [
        ["Mit 20 Euro Geburtstagsgeld möchte Nils so viele Comics wie möglich kaufen.", 0, "Das Budget ist fest, das Ergebnis soll möglichst groß sein."],
        ["Anna braucht ein bestimmtes Ladekabel und sucht den günstigsten Laden.", 1, "Das Ziel ist fest, der Geldeinsatz soll klein sein."],
        ["Für die Klassenfahrt sollen 600 Kilometer mit möglichst wenig Fahrtkosten zurückgelegt werden.", 1, "Strecke und Ziel stehen fest, gesucht ist der geringste Aufwand."],
        ["In zwei Stunden Lernzeit will Malik möglichst viele Vokabeln wiederholen.", 0, "Die Zeit ist das feste Mittel, das Ergebnis soll möglichst groß sein."],
        ["Eine Familie will ihr Bad renovieren lassen und holt drei Angebote für genau diese Arbeit ein.", 1, "Die Leistung ist festgelegt, das günstigste Angebot wird gesucht."],
      ],
      "Prüfe immer, was feststeht: das Mittel oder das Ziel.",
    ),
    casework: {
      title: "Ein Samstag, 25 Euro",
      story:
        "**Lina** hat am Samstag **25 Euro** und **einen freien Nachmittag**. Sie möchte ins Kino (12 Euro), eine neue Handyhülle (15 Euro) und mit Freunden Pizza essen (10 Euro). Ihre Schwester sagt: „Kauf einfach möglichst viel mit möglichst wenig Geld.“",
      steps: [
        decide("Was zwingt Lina zu einer Entscheidung?", "Ihre Mittel Geld und Zeit sind knapp: Alle drei Wünsche kosten 37 Euro.", "Ihre Bedürfnisse sind zu klein, um alle zu erfüllen.", "37 Euro übersteigen ihr Budget von 25 Euro, und der Nachmittag reicht nicht für alles. Das ist Knappheit."),
        decide("Was ist am Rat der Schwester falsch?", "Man kann nicht zugleich das Ergebnis maximieren und den Einsatz minimieren.", "Nichts, das ist genau das ökonomische Prinzip.", "Beim ökonomischen Prinzip liegt immer eine Größe fest. Beides gleichzeitig zu optimieren ist unmöglich."),
        decide("Lina legt die 25 Euro fest und sucht die beste Kombination. Welches Prinzip ist das?", "Das Maximalprinzip", "Das Minimalprinzip", "Das Budget steht fest, sie sucht den größten Nutzen daraus."),
      ],
      verdict: "Knappheit zwingt Lina zur Auswahl. Mit dem Maximalprinzip wählt sie aus ihren 25 Euro die Kombination mit dem größten Nutzen, etwa Kino und Pizza.",
    },
    tasks: {
      1: write(
        "Erkläre an einem eigenen Beispiel den Unterschied zwischen Bedürfnis und Bedarf und zeige, warum Knappheit dich zu einer Entscheidung zwingt.",
        ["Was wünschst du dir gerade, und was davon kannst du bezahlen?", "Welche Mittel sind bei dir knapp: Geld, Zeit oder beides?"],
        "Ich habe das Bedürfnis nach einer Spielkonsole und nach einem neuen Fahrrad. Für die Konsole habe ich gespart, für sie habe ich also einen Bedarf. Für das Fahrrad reicht mein Geld nicht, es bleibt ein Bedürfnis. Weil mein Geld knapp ist, muss ich mich entscheiden: Kaufe ich die Konsole, verzichte ich noch länger auf das Fahrrad.",
        ["Unterscheidet Bedürfnis und Bedarf richtig", "Nennt ein knappes Mittel", "Zeigt die Entscheidung, die daraus folgt"],
      ),
      2: write(
        "Ein Werbeslogan lautet: „Bei uns bekommst du maximale Leistung zum minimalen Preis!“ Beurteile den Slogan mithilfe des ökonomischen Prinzips.",
        ["Was müsste beim Maximal- und was beim Minimalprinzip festliegen?", "Was will die Werbung bei dir auslösen?"],
        "Der Slogan verlangt zwei Dinge gleichzeitig: das größte Ergebnis und den kleinsten Einsatz. Nach dem ökonomischen Prinzip liegt aber immer eine Größe fest, entweder das Budget (Maximalprinzip) oder das Ziel (Minimalprinzip). Wer nichts zahlt, bekommt nichts, deshalb ist das Versprechen unmöglich. Es soll nur den Eindruck eines besonders guten Angebots erzeugen. Ich prüfe besser, ob ein konkretes Produkt zu meinem Ziel oder meinem Budget passt.",
        ["Erklärt beide Formen des ökonomischen Prinzips", "Zeigt, warum beides zugleich unmöglich ist", "Beurteilt die Absicht des Slogans"],
      ),
    },
  },
  {
    id: "ko-opportunitaetskosten",
    title: "Opportunitätskosten und Kosten-Nutzen-Analyse",
    intro: "Jede Entscheidung hat einen Preis, den kein Kassenzettel zeigt: das, worauf du verzichtest.",
    paragraphs: [
      "Wer sich für etwas entscheidet, entscheidet sich zugleich gegen etwas anderes. Den Nutzen der besten Alternative, auf die man verzichtet, nennt man **Opportunitätskosten**. Gibt Tom 60 Euro für ein Konzertticket aus, kann er das Geld nicht mehr für die neue Jacke verwenden: Die Jacke sind seine Opportunitätskosten. Auch Zeit hat Opportunitätskosten. Wer am Samstag sechs Stunden zockt, kann in dieser Zeit nicht im Café jobben und 72 Euro verdienen.",
      "Eine **Kosten-Nutzen-Analyse** hilft, solche Entscheidungen bewusst zu treffen. Auf der einen Seite stehen die **Kosten**: der Preis, aber auch Zeit, Folgekosten wie ein Abo oder Strom und die Opportunitätskosten. Auf der anderen Seite steht der **Nutzen**: wie stark und wie lange ein Kauf dein Bedürfnis befriedigt. Lohnend ist eine Entscheidung, wenn der erwartete Nutzen die gesamten Kosten übersteigt.",
      "Was dir nützt, hängt auch von deinen **Anreizen** ab. Anreize sind Umstände, die ein Verhalten belohnen oder bestrafen und dadurch beeinflussen. Ein Rabatt, Treuepunkte, Lob von Freunden oder das Gefühl, dazuzugehören, wirken als Anreiz zum Kauf. Eine Pfandflasche dagegen belohnt das Zurückbringen. Wer seine persönlichen Anreize kennt, merkt eher, wann er etwas kauft, weil andere es haben oder weil ein Angebot gerade lockt, und nicht, weil er es wirklich braucht.",
      "Ein Beispiel: Sara überlegt, ob sie ein Streaming-Abo für 13 Euro im Monat abschließt. Im Jahr kostet es 156 Euro. Dafür könnte sie sich zwei Konzertbesuche leisten. Sie schaut etwa vier Stunden pro Woche. Sie fragt sich: Ist mir das Abo mehr wert als die Konzerte? Erst diese Frage macht die Opportunitätskosten sichtbar, und erst dann ist die Entscheidung überlegt.",
    ],
    terms: [
      term("Opportunitätskosten", "Der entgangene Nutzen der besten Alternative, auf die man durch eine Entscheidung verzichtet."),
      term("Kosten-Nutzen-Analyse", "Gegenüberstellung aller Kosten und des erwarteten Nutzens einer Entscheidung."),
      term("Anreiz", "Umstand, der ein bestimmtes Verhalten belohnt oder bestraft und es dadurch wahrscheinlicher macht."),
    ],
    takeaway:
      "Die wahren Kosten einer Entscheidung umfassen auch den entgangenen Nutzen der besten Alternative. Wer Kosten und Nutzen ehrlich gegenüberstellt und seine Anreize kennt, entscheidet überlegter.",
    visual: compare(
      "Was eine Entscheidung wirklich kostet",
      "Gewählt: Tom kauft für 60 Euro ein Konzertticket.",
      "Nicht gewählt: die neue Jacke für dasselbe Geld",
      "Opportunitätskosten: die Jacke, der Nutzen der besten Alternative",
    ),
    sourceIds: ["vz"],
    quiz: check(
      "Jana könnte am Samstag fünf Stunden babysitten und 60 Euro verdienen. Sie geht stattdessen mit Freunden ins Freibad, Eintritt 5 Euro. Wie hoch sind ihre Opportunitätskosten?",
      "Die 60 Euro, die sie beim Babysitten verdient hätte, also der Nutzen der besten Alternative.",
      ["Nur die 5 Euro Eintritt, denn nur dieses Geld gibt sie wirklich aus.", "Keine, denn ein schöner Tag im Freibad kostet einen nichts."],
      "Opportunitätskosten sind der entgangene Nutzen der besten Alternative. Der Eintritt sind die direkten Kosten; dazu kommt der Lohn, auf den sie verzichtet.",
    ),
    workshop: sort(
      "Kosten, Nutzen oder Anreiz?",
      "Ordne jede Überlegung vor dem Kauf einer Spielkonsole zu.",
      ["Kosten", "Nutzen", "Anreiz"],
      [
        ["Für die Spiele fällt monatlich eine Abo-Gebühr von 9 Euro an.", 0, "Folgekosten gehören zu den Kosten einer Entscheidung."],
        ["Mit dem Geld könnte ich stattdessen den Kletterkurs bezahlen.", 0, "Der Kletterkurs ist die entgangene Alternative, also Opportunitätskosten."],
        ["Ich kann abends online mit meinen Freunden spielen.", 1, "Das beschreibt, wie der Kauf ein Bedürfnis befriedigt."],
        ["Diese Woche gibt es die Konsole mit einem Spiel gratis dazu.", 2, "Die Zugabe lockt zum schnellen Kauf: Sie ist ein Anreiz."],
        ["Alle in meiner Klasse haben schon eine, ich will nicht außen vor sein.", 2, "Gruppenzugehörigkeit ist ein starker persönlicher Anreiz."],
      ],
      "Wer Anreize erkennt, kann prüfen, ob der Nutzen wirklich die Kosten übersteigt.",
    ),
    casework: {
      title: "Ferienjob oder Sprachreise?",
      story:
        "**Deniz** hat in den Sommerferien zwei Möglichkeiten: Er kann **drei Wochen** im Supermarkt jobben und **900 Euro** verdienen oder an einer **Sprachreise** nach England teilnehmen, die seine Eltern bezahlen. Er kann nur eines davon machen.",
      steps: [
        decide("Was sind die Opportunitätskosten der Sprachreise?", "Die 900 Euro Lohn aus dem Ferienjob, auf die er verzichtet.", "Nichts, weil die Eltern die Reise bezahlen.", "Auch wenn andere zahlen, verzichtet Deniz auf den Lohn: Das sind seine Opportunitätskosten."),
        decide("Was gehört auf die Nutzenseite der Sprachreise?", "Bessere Englischkenntnisse und neue Erfahrungen", "Der Lohn aus dem Supermarkt", "Der Nutzen beschreibt, was die Reise ihm bringt. Der Lohn ist der Nutzen der Alternative."),
        decide("Wann ist die Sprachreise für Deniz die bessere Wahl?", "Wenn ihm ihr Nutzen mehr wert ist als die 900 Euro und die Arbeitserfahrung.", "Immer, weil eine Reise teurer ist als ein Job.", "Entscheidend ist der Vergleich von Nutzen und allen Kosten, nicht der Preis allein."),
      ],
      verdict: "Auch eine bezahlte Reise hat Kosten: den entgangenen Lohn. Deniz entscheidet überlegt, wenn er diesen Verzicht ehrlich mit dem Nutzen der Reise vergleicht.",
    },
    tasks: {
      1: write(
        "Beschreibe eine Entscheidung aus deinem Alltag und nenne ihre Opportunitätskosten. Erkläre, warum sie auf keinem Kassenzettel stehen.",
        ["Wofür hast du zuletzt Geld oder Zeit eingesetzt?", "Was hättest du stattdessen tun oder kaufen können?"],
        "Letzte Woche habe ich 40 Euro für ein Videospiel ausgegeben. Mit dem Geld hätte ich auch den Eintritt für ein Fußballspiel mit meinem Vater bezahlen können. Dieses Spiel ist meine beste Alternative und damit meine Opportunitätskosten. Auf dem Kassenzettel steht nur der Preis von 40 Euro, denn der Verzicht auf die Alternative findet nur in meinem Kopf statt.",
        ["Beschreibt eine konkrete Entscheidung", "Nennt die beste Alternative als Opportunitätskosten", "Erklärt, warum diese Kosten unsichtbar bleiben"],
      ),
      2: write(
        "Ein Mobilfunkanbieter lockt Jugendliche mit einem Gratis-Smartphone, wenn sie einen Vertrag über 24 Monate zu 30 Euro im Monat abschließen. Führe eine Kosten-Nutzen-Analyse durch und beurteile das Angebot.",
        ["Rechne aus, was der Vertrag insgesamt kostet.", "Welcher Anreiz soll dich zum Abschluss bewegen?"],
        "Der Vertrag kostet 24 · 30 Euro = 720 Euro. Das Smartphone ist also nicht gratis, sein Preis steckt in der Grundgebühr. Der Nutzen ist ein neues Gerät und eine Flatrate. Als Kosten kommen die lange Bindung und die Opportunitätskosten hinzu: Mit einem günstigeren Tarif und einem gebrauchten Handy bliebe vielleicht Geld für anderes übrig. Das Wort gratis ist ein Anreiz, der die Gesamtkosten verdeckt. Das Angebot lohnt sich nur, wenn ein vergleichbares Gerät mit günstigem Tarif zusammen mehr kosten würde.",
        ["Berechnet die Gesamtkosten", "Erkennt das Gratis-Angebot als Anreiz", "Kommt zu einem begründeten Urteil mit Vergleich"],
      ),
    },
  },
  {
    id: "ko-entscheidungsmatrix",
    title: "Mit der Entscheidungsmatrix wählen",
    intro: "Drei Angebote, vier Kriterien, kein klarer Sieger? Eine Entscheidungsmatrix ordnet deine Gedanken.",
    paragraphs: [
      "Bei wichtigen Käufen spielen mehrere Kriterien eine Rolle: Preis, Qualität, Nachhaltigkeit, Design. Die **Entscheidungsmatrix**, auch Nutzwertanalyse genannt, macht eine solche Entscheidung nachvollziehbar. Du gehst in vier Schritten vor. Erstens legst du die **Kriterien** fest, die dir wichtig sind. Zweitens **gewichtest** du sie, etwa in Prozent oder mit Punkten von 1 bis 5. Drittens **bewertest** du jede Alternative bei jedem Kriterium. Viertens berechnest du den **Nutzwert**.",
      "Den Nutzwert bekommst du, indem du jede Bewertung mit dem Gewicht ihres Kriteriums multiplizierst und die Produkte addierst. Beispiel: Preis zählt 50 %, Qualität 30 % und Nachhaltigkeit 20 %. Rucksack A erhält 4, 3 und 2 Punkte, also 0,5 · 4 + 0,3 · 3 + 0,2 · 2 = 3,3. Rucksack B erhält 2, 5 und 4 Punkte, also 0,5 · 2 + 0,3 · 5 + 0,2 · 4 = 3,3. Gleichstand! Würdest du Nachhaltigkeit stärker gewichten, läge B vorne.",
      "Das Beispiel zeigt die Stärke und die Grenze der Methode. Sie zwingt dich, deine Kriterien offenzulegen, und macht die Entscheidung überprüfbar, auch für andere. Aber die Gewichte und Bewertungen sind **subjektiv**: Sie spiegeln deine persönlichen Anreize und Werte. Wer die Gewichte verändert, verändert das Ergebnis. Die Matrix rechnet deshalb nicht die eine richtige Antwort aus, sondern zeigt, welche Alternative zu deinen eigenen Prioritäten passt.",
      "Achte darauf, dass sich Kriterien nicht überschneiden, sonst zählst du etwas doppelt, etwa Haltbarkeit und Qualität. Lege außerdem Mindestanforderungen vorher fest: Ein Fahrradhelm ohne Prüfnorm scheidet aus, egal wie viele Punkte er sonst bekommt. Prüfe am Ende, ob das Ergebnis deinem Bauchgefühl widerspricht. Wenn ja, fehlt vielleicht ein Kriterium.",
    ],
    terms: [
      term("Entscheidungsmatrix", "Tabelle, in der Alternativen nach gewichteten Kriterien bewertet und verglichen werden."),
      term("Gewichtung", "Festlegung, wie wichtig ein Kriterium im Verhältnis zu den anderen ist."),
      term("Nutzwert", "Summe der mit ihren Gewichten multiplizierten Bewertungen einer Alternative."),
    ],
    takeaway:
      "Die Entscheidungsmatrix gewichtet Kriterien, bewertet Alternativen und berechnet daraus Nutzwerte. Sie macht deine Entscheidung nachvollziehbar, bleibt aber so subjektiv wie deine Gewichte.",
    visual: sequence(
      "In vier Schritten zur Entscheidungsmatrix",
      "Kriterien festlegen",
      "Kriterien gewichten, zusammen 100 %",
      "Jede Alternative je Kriterium bewerten",
      "Punkte mal Gewicht addieren: Der höchste Nutzwert gewinnt.",
    ),
    sourceIds: ["test"],
    quiz: check(
      "Zwei Handys liegen in der Entscheidungsmatrix gleichauf. Was ändert das Ergebnis am wahrscheinlichsten?",
      "Eine andere Gewichtung der Kriterien, die zeigt, was dir besonders wichtig ist.",
      ["Eine größere Tabelle mit mehr Zeilen, auch wenn die Kriterien dieselben bleiben.", "Nichts, denn bei Gleichstand sind beide Handys objektiv gleich gut."],
      "Gewichte bestimmen, welche Stärken zählen. Schon eine kleine Verschiebung kann einen klaren Sieger ergeben. Objektiv gleich gut sind die Handys deshalb noch nicht.",
    ),
    workshop: {
      kind: "timeline",
      title: "Schritte der Entscheidungsmatrix",
      instruction: "Bringe die Schritte in die richtige Reihenfolge.",
      categories: [],
      entries: [
        { text: "Kriterien festlegen, die für die Entscheidung wichtig sind", target: 0, feedback: "Ohne Kriterien gibt es nichts zu bewerten." },
        { text: "Kriterien gewichten, etwa in Prozent, die zusammen 100 % ergeben", target: 1, feedback: "Die Gewichte zeigen deine Prioritäten." },
        { text: "Jede Alternative bei jedem Kriterium mit Punkten bewerten", target: 2, feedback: "Erst jetzt kommen die Angebote ins Spiel." },
        { text: "Bewertung mal Gewicht rechnen und je Alternative addieren", target: 3, feedback: "Daraus entsteht der Nutzwert." },
        { text: "Ergebnis prüfen und die Alternative mit dem höchsten Nutzwert wählen", target: 4, feedback: "Zum Schluss steht eine begründete Entscheidung." },
      ],
      conclusion: "Wer diese Reihenfolge einhält, entscheidet transparent und überprüfbar.",
    },
    casework: {
      title: "Welcher Rucksack für die Klassenfahrt?",
      story:
        "**Ben** vergleicht zwei Rucksäcke. Gewichte: **Preis 50 %**, **Qualität 30 %**, **Nachhaltigkeit 20 %**. Rucksack A bekommt die Punkte **4, 3, 2**, Rucksack B **2, 5, 4** (von 1 bis 5).",
      steps: [
        decide("Welchen Nutzwert hat Rucksack A?", "3,3", "9", "0,5 · 4 + 0,3 · 3 + 0,2 · 2 = 2 + 0,9 + 0,4 = 3,3. Die 9 entsteht, wenn man die Punkte ohne Gewichte addiert."),
        decide("Welchen Nutzwert hat Rucksack B?", "3,3", "3,9", "0,5 · 2 + 0,3 · 5 + 0,2 · 4 = 1 + 1,5 + 0,8 = 3,3."),
        decide("Ben gewichtet Nachhaltigkeit nun mit 30 % und den Preis mit 40 %. Wer liegt vorne?", "Rucksack B", "Rucksack A", "A: 0,4 · 4 + 0,3 · 3 + 0,3 · 2 = 3,1. B: 0,4 · 2 + 0,3 · 5 + 0,3 · 4 = 3,5."),
      ],
      verdict: "Bei der ersten Gewichtung herrscht Gleichstand. Erst als Ben Nachhaltigkeit stärker gewichtet, liegt Rucksack B vorne. Die Gewichte entscheiden.",
    },
    tasks: {
      1: write(
        "Erstelle in Worten eine kleine Entscheidungsmatrix für eine eigene Kaufentscheidung mit zwei Alternativen und drei gewichteten Kriterien. Berechne die Nutzwerte.",
        ["Wähle Kriterien, die sich nicht überschneiden.", "Achte darauf, dass die Gewichte zusammen 100 % ergeben."],
        "Ich vergleiche zwei Fahrradschlösser. Kriterien: Sicherheit 50 %, Preis 30 %, Gewicht 20 %. Schloss A erhält 5, 2 und 2 Punkte, Nutzwert 0,5 · 5 + 0,3 · 2 + 0,2 · 2 = 3,5. Schloss B erhält 3, 4 und 4 Punkte, Nutzwert 0,5 · 3 + 0,3 · 4 + 0,2 · 4 = 3,5. Gleichstand. Da mir ein gestohlenes Fahrrad am meisten schaden würde, erhöhe ich die Sicherheit auf 60 %: Dann liegt A mit 3,8 vor B mit 3,4.",
        ["Nennt zwei Alternativen und drei Kriterien mit Gewichten", "Rechnet die Nutzwerte richtig aus", "Begründet die Entscheidung"],
      ),
      2: write(
        "Ein Freund sagt: „Die Entscheidungsmatrix ist objektiv, weil sie rechnet.“ Beurteile diese Aussage.",
        ["Wer legt Kriterien, Gewichte und Punkte fest?", "Was zeigt dir das Labor, wenn du ein Gewicht veränderst?"],
        "Die Aussage stimmt nicht. Die Rechnung selbst ist zwar eindeutig, aber Kriterien, Gewichte und Bewertungen legt man selbst fest. Sie spiegeln persönliche Werte und Anreize. Im Labor hat schon ein einziges geändertes Gewicht einen anderen Sieger ergeben. Der Vorteil der Matrix ist nicht Objektivität, sondern Transparenz: Jeder kann sehen, warum ich mich so entschieden habe, und meine Gewichte hinterfragen. Damit wird die Entscheidung überlegter, aber nicht neutral.",
        ["Unterscheidet Rechnung und subjektive Eingaben", "Nennt das Beispiel der veränderten Gewichte", "Zeigt den eigentlichen Vorteil der Methode"],
      ),
    },
    lab: "nutzwert",
    practice: "nutzwert",
  },
  {
    id: "ko-nachhaltigkeit",
    title: "Nachhaltig konsumieren: drei Dimensionen",
    intro: "Ein T-Shirt für 5 Euro ist billig, aber für wen? Nachhaltigkeit fragt nach allen Folgen eines Kaufs.",
    paragraphs: [
      "Das **Prinzip der Nachhaltigkeit** stammt aus der Forstwirtschaft: Man soll nur so viel Holz schlagen, wie nachwächst. Heute meint es, so zu wirtschaften, dass die Bedürfnisse der heute lebenden Menschen befriedigt werden, ohne die Möglichkeiten künftiger Generationen zu gefährden. Nachhaltigkeit hat drei Dimensionen, die man oft als Säulen darstellt: eine **ökonomische**, eine **ökologische** und eine **soziale**.",
      "Die **ökologische Dimension** fragt nach der Natur: Wie viel Energie, Wasser und Rohstoffe verbraucht ein Produkt, wie viel CO₂ entsteht bei Herstellung und Transport, lässt es sich reparieren oder recyceln? Die **soziale Dimension** fragt nach den Menschen: Bekommen die Näherinnen einen Lohn, von dem sie leben können? Gibt es Kinderarbeit, sind die Arbeitsplätze sicher? Die **ökonomische Dimension** fragt, ob sich etwas auf Dauer rechnet, für Unternehmen ebenso wie für dich: Ein haltbarer Schuh, der dreimal so lange hält, kann auf Dauer günstiger sein als ein billiger.",
      "Die drei Dimensionen geraten oft in Konflikt. Bio-Baumwolle und faire Löhne machen ein Shirt teurer, und nicht jeder kann oder will das bezahlen. Ein günstiger Flug in den Urlaub schont den Geldbeutel, belastet aber das Klima. Nachhaltig zu konsumieren heißt deshalb nicht, immer das teuerste Produkt zu kaufen, sondern die Folgen abzuwägen. Oft ist der nachhaltigste Kauf der, den man gar nicht tätigt, weil man etwas leiht, gebraucht kauft oder repariert.",
      "Beispiel: Für eine Party braucht Mila ein Kleid, das sie wohl nur einmal trägt. Neu kostet es 45 Euro. Sie könnte es auch gebraucht für 15 Euro kaufen oder von ihrer Cousine leihen. Ökologisch ist Leihen am besten, ökonomisch auch. Sozial ist schwer zu beurteilen, weil sie nicht weiß, wie das neue Kleid hergestellt wurde. Ihre Entscheidung wird bewusster, wenn sie alle drei Fragen stellt.",
    ],
    terms: [
      term("Nachhaltigkeit", "Wirtschaften, das heutige Bedürfnisse befriedigt, ohne künftigen Generationen die Lebensgrundlagen zu nehmen."),
      term("Ökologische Dimension", "Folgen für Umwelt und Klima, etwa Rohstoffverbrauch, Emissionen und Abfall."),
      term("Soziale Dimension", "Folgen für Menschen, etwa faire Löhne, sichere Arbeitsplätze und keine Kinderarbeit."),
      term("Ökonomische Dimension", "Ob sich eine Entscheidung auf Dauer wirtschaftlich trägt, für Haushalte und Unternehmen."),
    ],
    takeaway:
      "Nachhaltig konsumieren heißt, die ökonomischen, ökologischen und sozialen Folgen eines Kaufs abzuwägen. Die drei Dimensionen stehen oft in Konflikt; manchmal ist Leihen, Reparieren oder Verzichten die beste Lösung.",
    visual: compare(
      "Drei Dimensionen eines Kaufs",
      "Ökonomisch: Was kostet es, auch über die Nutzungsdauer?",
      "Ökologisch: Welche Rohstoffe, Energie und Abfälle entstehen?",
      "Sozial: Unter welchen Bedingungen wird es hergestellt?",
    ),
    sourceIds: ["uba", "vz"],
    quiz: check(
      "Ein Smartphone-Hersteller bietet Ersatzteile und Reparaturanleitungen an, damit Geräte länger halten. Welche Dimension der Nachhaltigkeit spricht das vor allem an?",
      "Die ökologische, weil weniger Rohstoffe verbraucht und weniger Altgeräte entsorgt werden.",
      [
        "Die soziale, weil die Beschäftigten in den Fabriken dadurch einen höheren Lohn bekommen.",
        "Keine, denn Reparaturen schaden dem Unternehmen und haben mit Nachhaltigkeit nichts zu tun.",
      ],
      "Längere Nutzung spart Rohstoffe und Abfall, das ist der Kern der ökologischen Dimension. Löhne in der Fabrik betreffen die soziale Dimension; sie ändern sich durch Reparierbarkeit nicht automatisch.",
    ),
    workshop: sort(
      "Welche Dimension ist gemeint?",
      "Ordne jede Frage vor dem Kauf einer Jeans der passenden Dimension zu.",
      ["Ökonomisch", "Ökologisch", "Sozial"],
      [
        ["Wie viel Wasser wurde für den Anbau der Baumwolle verbraucht?", 1, "Der Wasserverbrauch betrifft die Umwelt."],
        ["Erhalten die Arbeiterinnen in der Näherei einen existenzsichernden Lohn?", 2, "Lohn und Arbeitsbedingungen betreffen die Menschen."],
        ["Hält die teurere Jeans so lange, dass sie mich pro Jahr weniger kostet?", 0, "Die Kosten über die Nutzungsdauer sind eine wirtschaftliche Frage."],
        ["Wurde die Jeans mit gefährlichen Chemikalien gefärbt, die ins Abwasser gelangen?", 1, "Chemikalien im Abwasser schaden der Natur."],
        ["Gibt es in der Lieferkette Kinderarbeit?", 2, "Kinderarbeit ist eine Frage der sozialen Gerechtigkeit."],
      ],
      "Erst alle drei Fragen zusammen zeigen, wie nachhaltig ein Kauf ist.",
    ),
    casework: {
      title: "Das Fünf-Euro-Shirt",
      story:
        "Ein Modegeschäft verkauft T-Shirts für **5 Euro**. Ein anderes bietet ein **fair gehandeltes Bio-Shirt** für **25 Euro** an. **Paul** hat 30 Euro und braucht zwei Shirts für den Sportunterricht.",
      steps: [
        decide("Welche Dimension spricht für das 5-Euro-Shirt?", "Die ökonomische: Paul kann mit seinem Geld beide Shirts kaufen.", "Die soziale: Bei so niedrigen Preisen sind die Löhne sicher fair.", "Der niedrige Preis schont sein Budget. Über faire Löhne sagt er nichts, eher im Gegenteil."),
        decide("Welche Frage sollte Paul zum Bio-Shirt stellen?", "Ob ein Siegel die Herstellungsbedingungen unabhängig prüft.", "Ob es teurer ist als das andere Shirt.", "Ein glaubwürdiges Siegel zeigt, ob ökologische und soziale Versprechen kontrolliert werden."),
        decide("Was wäre ein Kompromiss, der alle drei Dimensionen beachtet?", "Ein faires Shirt kaufen und ein zweites gebraucht oder geliehen besorgen.", "Zehn billige Shirts kaufen, damit er nie wieder einkaufen muss.", "So bleibt Paul im Budget, und er senkt Rohstoffverbrauch und Risiken für die Beschäftigten."),
      ],
      verdict: "Der Preis allein sagt nicht, wie nachhaltig ein Kauf ist. Paul wägt Budget, Umwelt und Arbeitsbedingungen ab und findet einen Kompromiss.",
    },
    tasks: {
      1: write(
        "Wähle ein Produkt, das du oft kaufst, und stelle zu jeder der drei Dimensionen der Nachhaltigkeit eine Frage, die du dir vor dem Kauf stellen könntest.",
        ["Denke an Herstellung, Transport, Nutzung und Entsorgung.", "Wer ist alles an der Herstellung beteiligt?"],
        "Ich kaufe oft Turnschuhe. Ökonomisch frage ich: Wie lange halten sie, und was kosten sie mich pro Jahr? Ökologisch frage ich: Aus welchem Material sind sie, wie weit wurden sie transportiert, und kann man sie reparieren oder recyceln? Sozial frage ich: Unter welchen Bedingungen und zu welchem Lohn arbeiten die Menschen in der Schuhfabrik? Wenn ich alle drei Fragen stelle, sehe ich mehr als nur den Preis.",
        ["Nennt ein konkretes Produkt", "Stellt zu jeder Dimension eine passende Frage", "Zeigt, was die Fragen zusätzlich zum Preis sichtbar machen"],
      ),
      2: write(
        "„Nachhaltig einkaufen können sich nur Reiche leisten.“ Nimm Stellung zu dieser Aussage und beziehe die drei Dimensionen der Nachhaltigkeit ein.",
        ["Welche nachhaltigen Möglichkeiten kosten wenig oder nichts?", "Ist ein billiges Produkt auf Dauer wirklich billig?"],
        "Die Aussage stimmt nur zum Teil. Fair und ökologisch hergestellte Produkte sind oft teurer, und Menschen mit wenig Geld können sie sich seltener leisten; das ist ein echter Konflikt zwischen ökonomischer und sozialer oder ökologischer Dimension. Nachhaltig handeln heißt aber nicht nur teuer kaufen. Gebraucht kaufen, leihen, reparieren und auf unnötige Käufe verzichten spart Geld und Rohstoffe zugleich. Außerdem sind haltbare Produkte über ihre Nutzungsdauer oft günstiger. Mein Urteil: Geld erleichtert nachhaltigen Konsum, ist aber keine Voraussetzung dafür.",
        ["Bezieht klar Stellung", "Nennt den Zielkonflikt zwischen den Dimensionen", "Zeigt günstige nachhaltige Alternativen auf"],
      ),
    },
  },
  {
    id: "ko-werbung",
    title: "Werbung und Verkaufspsychologie",
    intro: "Werbung will auffallen, Wünsche wecken und zum Kauf bewegen. Der Laden selbst arbeitet mit.",
    paragraphs: [
      "**Werbung** soll Aufmerksamkeit erregen und zum Kauf bewegen. Ein bekanntes Modell beschreibt ihre Wirkung in vier Stufen, die **AIDA-Formel**: **A**ttention (Aufmerksamkeit wecken, etwa durch einen schrillen Clip), **I**nterest (Interesse erzeugen, etwa durch eine Geschichte), **D**esire (den Wunsch wecken, das Produkt zu besitzen) und **A**ction (zum Handeln auffordern: „Nur heute bestellen!“). **Informative Werbung** nennt Eigenschaften und Preise. **Emotionale Werbung** verknüpft ein Produkt mit Gefühlen wie Freiheit, Freundschaft oder Erfolg, die mit dem Produkt selbst wenig zu tun haben.",
      "Besonders wirksam ist Werbung, die nicht wie Werbung aussieht. **Influencer** empfehlen Produkte, als wären es persönliche Tipps; beim **Product Placement** taucht eine Marke wie zufällig in einem Film oder Video auf. Bezahlte Beiträge müssen deshalb als Werbung oder Anzeige gekennzeichnet sein; das Gesetz gegen den unlauteren Wettbewerb verbietet es, den kommerziellen Zweck zu verschleiern.",
      "Auch im Geschäft wirken **verkaufspsychologische Maßnahmen**. Teure Markenartikel stehen in der **Sichtzone** auf Augenhöhe, günstige Eigenmarken in der Bückzone weiter unten. Grundnahrungsmittel wie Milch liegen oft weit hinten, damit Kunden an vielen anderen Waren vorbeigehen. An der Kasse warten **Quengelwaren** wie Süßigkeiten, die Kinder in der Wartezeit entdecken. Ruhige Musik verlangsamt das Tempo, der Duft frischer Brötchen weckt Appetit, und Sonderangebote auf Aktionsflächen wirken wie Schnäppchen, auch wenn sie es nicht sind.",
      "Werbung ist nicht verboten oder grundsätzlich schlecht: Sie informiert über neue Produkte und ermöglicht kostenlose Angebote wie werbefinanzierte Apps. Problematisch wird sie, wenn sie Unsicherheiten ausnutzt oder Bedürfnisse erst schafft, die man ohne sie nicht hätte. Wer die Techniken kennt, kann innehalten und fragen: Will ich das wirklich, oder wurde mir der Wunsch gerade eingepflanzt?",
      "Beispiel: Ein Clip für einen Energydrink beginnt mit einem Sprung von einer Klippe (Attention). Dann erzählt er, wie eine Gruppe Freunde eine schwierige Mountainbike-Tour schafft (Interest). Am Ende stoßen alle mit der Dose an und wirken frei und stark (Desire), und eingeblendet wird „Jetzt im Kühlregal, nur für kurze Zeit 2 Dosen für 3 €“ (Action). Über Inhaltsstoffe und Zucker sagt der Clip nichts: Das ist emotionale, keine informative Werbung.",
    ],
    terms: [
      term("AIDA-Formel", "Werbemodell mit den Stufen Aufmerksamkeit, Interesse, Wunsch und Handlung."),
      term("Emotionale Werbung", "Werbung, die ein Produkt mit Gefühlen und Lebensstilen statt mit Sachinformationen verbindet."),
      term("Quengelware", "Kleine, verlockende Artikel im Kassenbereich, die zu Spontankäufen verleiten."),
      term("Sichtzone", "Regalbereich auf Augenhöhe, in dem besonders gewinnbringende Waren stehen."),
    ],
    takeaway:
      "Werbung folgt oft der AIDA-Formel und arbeitet mit Gefühlen. Im Laden lenken Regalplatzierung, Laufwege und Quengelware das Verhalten. Wer die Techniken kennt, kann seine Wünsche prüfen.",
    visual: sequence(
      "Die AIDA-Formel der Werbung",
      "Attention: Aufmerksamkeit wecken",
      "Interest: Interesse am Produkt erzeugen",
      "Desire: den Wunsch wecken, es zu besitzen",
      "Action: zum Kauf bewegen",
    ),
    sourceIds: ["vz", "uwg"],
    quiz: check(
      "In einem Video schwärmt eine Influencerin von einem Energydrink. Unten steht klein „Anzeige“. Was bedeutet das?",
      "Sie wurde für den Beitrag bezahlt oder belohnt, der Beitrag ist also Werbung.",
      ["Der Drink wurde von einer unabhängigen Stelle getestet und für gut befunden.", "Die Influencerin kauft den Drink regelmäßig selbst und empfiehlt ihn deshalb."],
      "Die Kennzeichnung zeigt einen kommerziellen Zweck. Sie sagt nichts über Qualität oder über die persönliche Meinung der Influencerin.",
    ),
    workshop: sort(
      "Welche Stufe der AIDA-Formel?",
      "Ordne jede Maßnahme eines Werbespots für Sportschuhe der passenden Stufe zu.",
      ["Attention", "Interest", "Desire", "Action"],
      [
        ["Der Spot beginnt mit einem lauten Knall und einem Sprung in Zeitlupe.", 0, "Ein überraschender Einstieg soll Aufmerksamkeit wecken."],
        ["Eine Läuferin erzählt, wie sie trotz Verletzung ihr erstes Rennen gewann.", 1, "Die Geschichte erzeugt Interesse am Produkt."],
        ["Man sieht, wie alle Freunde die Läuferin für ihre Schuhe bewundern.", 2, "Der Wunsch nach Anerkennung wird mit dem Schuh verknüpft."],
        ["Zum Schluss: „Nur bis Sonntag 20 % Rabatt, jetzt im Shop sichern!“", 3, "Ein Zeitdruck fordert zum sofortigen Kauf auf."],
      ],
      "Jede Stufe hat eine eigene Aufgabe auf dem Weg zum Kauf.",
    ),
    casework: {
      title: "Ein Gang durch den Supermarkt",
      story:
        "**Frau Wagner** will nur schnell **Milch** kaufen. Am Eingang duftet es nach frischen Brötchen. Die Milch steht ganz hinten im Laden. Auf Augenhöhe stehen teure Marken, unten die Eigenmarke. An der Kasse greift ihr **Sohn** nach einem Überraschungsei.",
      steps: [
        decide("Warum steht die Milch ganz hinten?", "Kunden sollen an möglichst vielen anderen Waren vorbeigehen.", "Milch muss aus hygienischen Gründen immer hinten stehen.", "Lange Laufwege erhöhen die Zahl der Spontankäufe."),
        decide("Was bezweckt die Platzierung auf Augenhöhe?", "Die Waren mit dem höchsten Gewinn sollen zuerst ins Auge fallen.", "Ältere Kunden sollen die Produkte leichter erreichen.", "Die Sichtzone ist der wertvollste Platz im Regal."),
        decide("Welche Maßnahme ist das Überraschungsei an der Kasse?", "Quengelware", "Informative Werbung", "Die Ware wartet dort, wo Kinder in der Schlange Zeit haben und quengeln."),
      ],
      verdict: "Der ganze Laden ist auf Spontankäufe ausgelegt. Wer die Maßnahmen erkennt, kauft eher nur, was er wirklich braucht.",
    },
    tasks: {
      1: write(
        "Beschreibe einen Werbespot oder Beitrag, den du kennst, und erkläre, wie er die vier Stufen der AIDA-Formel umsetzt.",
        ["Womit beginnt die Werbung, und womit endet sie?", "Welches Gefühl soll das Produkt auslösen?"],
        "Ein Spot für ein Handyspiel beginnt mit einer Explosion auf dem Bildschirm: Das weckt meine Aufmerksamkeit. Dann sieht man, wie ein Spieler eine schwierige Stufe meistert, das macht mich neugierig. Seine Freunde jubeln ihm zu, und ich wünsche mir, auch so gut zu sein. Zum Schluss erscheint der Hinweis, dass das Spiel heute kostenlos ist und ich es sofort herunterladen soll. So durchläuft der Spot alle vier Stufen bis zur Handlung.",
        ["Nennt einen konkreten Spot", "Ordnet alle vier Stufen richtig zu", "Benennt das angesprochene Gefühl"],
      ),
      2: write(
        "Sollten Quengelwaren an Supermarktkassen verboten werden? Erörtere die Frage aus Sicht von Eltern und Händlern und komme zu einem Urteil.",
        ["Was gewinnt der Händler, was verlieren Eltern?", "Welche Freiheit hätte ein Verbot, welche Nachteile?"],
        "Aus Sicht vieler Eltern sind Quengelwaren ein Ärgernis: Ihre Kinder sehen in der Wartezeit Süßigkeiten, und es kommt zu Streit oder zu Käufen, die gar nicht geplant waren. Aus Sicht der Händler bringen gerade diese Artikel hohe Gewinne, und sie berufen sich darauf, dass niemand zum Kauf gezwungen wird. Ein Verbot würde Kinder vor Verführung und ungesunder Ernährung schützen, schränkt aber die Freiheit der Händler ein. Ich halte ein Verbot für unnötig, aber Kassen ohne Süßwaren als Angebot für Familien für sinnvoll.",
        ["Stellt die Sicht der Eltern dar", "Stellt die Sicht der Händler dar", "Kommt zu einem begründeten Urteil"],
      ),
    },
  },
  {
    id: "ko-verhaltensoekonomie",
    title: "Verhaltensökonomie: Wie Preise uns täuschen",
    intro: "19,99 € wirkt billiger als 20 €. Die Verhaltensökonomie erklärt, warum wir nicht immer rational entscheiden.",
    paragraphs: [
      "Klassische Wirtschaftsmodelle gehen davon aus, dass Menschen alle Informationen abwägen und rational entscheiden. Die **Verhaltensökonomie** untersucht, wie Menschen sich tatsächlich verhalten. Sie zeigt: Wir nutzen Faustregeln, lassen uns von Gefühlen und vom ersten Eindruck leiten und machen dabei typische, vorhersagbare Fehler. Unternehmen kennen diese **verhaltensökonomischen Effekte** und nutzen sie gezielt.",
      "Der **Schwelleneffekt** ist der bekannteste. Wir lesen von links nach rechts, und die erste Ziffer prägt unseren Eindruck. Ein Preis von 19,99 € wirkt deutlich billiger als 20,00 €, obwohl nur ein Cent fehlt. Deshalb enden so viele Preise auf ,99 oder ,95. Der **Ankereffekt** wirkt ähnlich: Ein durchgestrichener früherer Preis von 49 € setzt einen Vergleichsmaßstab, und der neue Preis von 29 € wirkt wie ein Schnäppchen, auch wenn andere Händler das Produkt immer für 25 € verkaufen.",
      "Bei der **Preis-Qualitäts-Illusion** schließen Käufer vom Preis auf die Qualität: Was teurer ist, muss besser sein. Tests zeigen oft das Gegenteil, etwa wenn ein günstiges Sonnenspray genauso gut schützt wie ein teures Markenprodukt. Weitere Effekte sind die **künstliche Verknappung** („Nur noch 2 Zimmer verfügbar!“), die Angst auslöst, etwas zu verpassen, und **Voreinstellungen**: Ist bei einer Bestellung die Versicherung schon angekreuzt, behalten viele sie einfach bei.",
      "Diese Effekte wirken auch bei Menschen, die von ihnen wissen. Helfen kann eine einfache Gegenstrategie: Preise auf eine runde Zahl aufrunden, Streichpreise ignorieren und stattdessen bei mehreren Händlern vergleichen, Testberichte lesen statt vom Preis auf die Qualität zu schließen und bei Zeitdruck eine Nacht über den Kauf schlafen.",
    ],
    terms: [
      term("Schwelleneffekt", "Preise knapp unter einer runden Zahl wirken deutlich günstiger, weil die erste Ziffer den Eindruck prägt."),
      term("Ankereffekt", "Eine zuerst gesehene Zahl, etwa ein Streichpreis, beeinflusst, wie wir spätere Zahlen bewerten."),
      term("Preis-Qualitäts-Illusion", "Der Fehlschluss, ein teureres Produkt sei automatisch von höherer Qualität."),
      term("Künstliche Verknappung", "Hinweise auf geringe Mengen oder knappe Zeit, die zu schnellen Käufen drängen."),
    ],
    takeaway:
      "Menschen entscheiden nicht immer rational. Schwellenpreise, Streichpreise als Anker, die Preis-Qualitäts-Illusion und künstliche Verknappung lenken Kaufentscheidungen. Aufrunden, vergleichen und Zeit lassen hilft dagegen.",
    visual: compare(
      "Preistricks und Gegenmittel",
      "Schwellenpreis 9,99 €: aufrunden auf 10 €",
      "Streichpreis als Anker: mit anderen Anbietern vergleichen",
      "„Nur noch heute“: eine Nacht darüber schlafen",
    ),
    sourceIds: ["vz", "test", "pangv"],
    lab: "preisschild",
    quiz: check(
      "Ein Laden verlangt für einen Rucksack 39,90 € statt 40 €. Welchen Effekt nutzt er?",
      "Den Schwelleneffekt: Die 3 vorne lässt den Preis deutlich niedriger wirken.",
      ["Den Ankereffekt: Der alte Preis von 40 € steht durchgestrichen daneben.", "Die Preis-Qualitäts-Illusion: Ein so genauer Preis wirkt besonders hochwertig."],
      "Der Preis liegt knapp unter der runden Schwelle von 40 €. Einen Streichpreis gibt es im Beispiel nicht, und die Illusion schließt von einem hohen Preis auf hohe Qualität.",
    ),
    workshop: sort(
      "Welcher Effekt steckt dahinter?",
      "Ordne jede Verkaufsmaßnahme dem passenden verhaltensökonomischen Effekt zu.",
      ["Schwelleneffekt", "Ankereffekt", "Preis-Qualitäts-Illusion", "Künstliche Verknappung"],
      [
        ["Ein Kopfhörer kostet 99,95 € statt 100 €.", 0, "Die erste Ziffer wechselt von 1 auf 9."],
        ["Statt 79 € nur 49 €: Der alte Preis steht groß und durchgestrichen daneben.", 1, "Der Streichpreis setzt den Vergleichsmaßstab."],
        ["Ein Hotelportal blinkt: „Nur noch 1 Zimmer zu diesem Preis!“", 3, "Der Hinweis auf knappe Mengen erzeugt Zeitdruck."],
        ["Ein Kunde nimmt das teuerste Olivenöl, weil teuer bestimmt besser schmeckt.", 2, "Er schließt vom Preis auf die Qualität."],
        ["Ein Spiel kostet 9,99 € und wirkt dadurch billiger als eines für 10 €.", 0, "Wieder entscheidet die erste Ziffer."],
      ],
      "Wer den Effekt benennen kann, lässt sich weniger leicht steuern.",
    ),
    casework: {
      title: "Der Black-Friday-Deal",
      story:
        "Ein Onlineshop zeigt Kopfhörer: **„statt 149 € nur 89,99 €“**, dazu ein Countdown **„Angebot endet in 02:59 Minuten“**. **Selin** findet in einem Preisvergleich, dass die Kopfhörer seit Monaten bei mehreren Händlern **um 85 €** kosten.",
      steps: [
        decide("Welche Funktion hat der Preis von 149 €?", "Er ist ein Anker, der den Rabatt größer erscheinen lässt.", "Er beweist, dass die Kopfhörer besonders hochwertig sind.", "Der Streichpreis setzt einen Maßstab. Der Vergleich zeigt, dass kaum jemand 149 € verlangt."),
        decide("Welcher Effekt steckt im Countdown?", "Künstliche Verknappung von Zeit", "Der Schwelleneffekt", "Der Zeitdruck soll verhindern, dass Selin vergleicht."),
        decide("Ist das Angebot ein Schnäppchen?", "Nein, es ist sogar teurer als der übliche Preis anderer Händler.", "Ja, denn 89,99 € sind 40 % weniger als 149 €.", "Entscheidend ist der Vergleich mit dem Marktpreis von etwa 85 €, nicht mit dem Anker."),
      ],
      verdict: "Anker und Countdown erzeugen den Eindruck eines Schnäppchens. Erst der Preisvergleich zeigt, dass Selin bei anderen Händlern günstiger kauft.",
    },
    tasks: {
      1: write(
        "Erkläre den Schwelleneffekt und den Ankereffekt jeweils an einem eigenen Beispiel aus einem Laden oder Onlineshop.",
        ["Achte auf die Endziffern von Preisen.", "Wo hast du schon einmal einen durchgestrichenen Preis gesehen?"],
        "Beim Schwelleneffekt wirkt ein Preis knapp unter einer runden Zahl viel günstiger. Im Sportgeschäft kostet ein Ball 29,99 €; ich nehme ihn als „irgendwas mit zwanzig“ wahr, obwohl er fast 30 € kostet. Beim Ankereffekt beeinflusst eine zuerst gesehene Zahl mein Urteil. In einem Onlineshop stand bei einer Jacke „statt 120 € nur 70 €“. Durch die 120 wirkten 70 € billig, obwohl ich nicht wusste, ob die Jacke je 120 € gekostet hat.",
        ["Erklärt beide Effekte richtig", "Gibt je ein konkretes Beispiel", "Zeigt, wie der Effekt die Wahrnehmung verändert"],
      ),
      2: write(
        "Entwickle drei Regeln, mit denen du dich beim Onlineshopping gegen verhaltensökonomische Effekte schützen kannst, und begründe jede Regel.",
        ["Gegen welchen Effekt hilft welche Regel?", "Was ändert eine Pause vor dem Kauf?"],
        "Erstens runde ich jeden Preis auf die nächste runde Zahl auf, denn so verliert der Schwelleneffekt seine Wirkung. Zweitens ignoriere ich Streichpreise und vergleiche stattdessen den Preis bei mindestens zwei anderen Händlern, weil der Anker sonst mein Urteil verzerrt. Drittens kaufe ich bei Countdowns oder Hinweisen wie „nur noch zwei verfügbar“ nicht sofort, sondern warte einen Tag, denn künstliche Verknappung soll genau das Nachdenken verhindern. Diese Regeln kosten wenig Zeit und schützen mein Budget.",
        ["Nennt drei konkrete Regeln", "Ordnet jeder Regel einen Effekt zu", "Begründet, warum die Regel wirkt"],
      ),
    },
  },
  {
    id: "ge-ueberschuldung",
    title: "Überschuldung: Ursachen, Folgen und Hilfe",
    intro: "Schulden zu haben ist nicht dasselbe wie überschuldet zu sein. Der Unterschied kann ein Leben verändern.",
    paragraphs: [
      "**Schulden** hat, wer Geld zurückzahlen muss, etwa für einen Kredit oder einen Ratenkauf. Das ist nicht automatisch schlimm, wenn die Raten sicher aus dem Einkommen bezahlt werden können. **Überschuldet** ist ein Haushalt erst, wenn die Einnahmen und das Vermögen über längere Zeit nicht ausreichen, um alle Zahlungsverpflichtungen zu erfüllen, obwohl er seine Lebenshaltung schon eingeschränkt hat.",
      "Die häufigsten **Ursachen** sind Ereignisse, die man nicht planen kann: **Arbeitslosigkeit**, **Krankheit**, **Trennung** oder eine gescheiterte Selbstständigkeit. Dazu kommen eine unwirtschaftliche Haushaltsführung und ein **Konsumverhalten**, das über die Verhältnisse geht. Bei jungen Menschen spielen Handyverträge, Ratenkäufe, Kreditkarten, In-App-Käufe und Angebote wie „Jetzt kaufen, später bezahlen“ eine große Rolle. Viele kleine Verpflichtungen sehen einzeln harmlos aus, binden aber zusammen einen großen Teil des Einkommens.",
      "Die **Folgen** sind schwer. Auf unbezahlte Rechnungen folgen Mahnungen und Mahngebühren, dann oft ein **Inkassounternehmen** und schließlich ein gerichtlicher Mahnbescheid. Mit einem Vollstreckungstitel kann ein Gerichtsvollzieher pfänden, auch ein Teil des Lohns. Ein negativer Eintrag bei einer **Auskunftei** wie der SCHUFA erschwert Mietverträge, Handyverträge und Kredite. Hinzu kommen Stress, Scham und Streit in der Familie.",
      "Wer in Schwierigkeiten gerät, sollte früh handeln: Post öffnen, alle Schulden auflisten und sich an eine kostenlose **Schuldnerberatung** wenden, etwa bei Verbraucherzentralen, Wohlfahrtsverbänden oder Kommunen. Als letzter Ausweg gibt es das Verbraucherinsolvenzverfahren, nach dem Restschulden erlassen werden können. Am besten ist Vorbeugung: Ratenkäufe auf das Nötigste beschränken, Gesamtkosten statt Monatsraten vergleichen und mit einem Haushaltsplan einen Puffer aufbauen.",
      "Beispiel: Jonas, 19, bekommt in der Ausbildung 1100 € netto. Miete und Lebenshaltung kosten 850 €. Dazu kommen 45 € für den Handyvertrag, 60 € Rate für eine Spielkonsole und 70 € für zwei Käufe mit „Später bezahlen“. Es bleiben 1100 € − 850 € − 45 € − 60 € − 70 € = 75 €. Geht die Waschmaschine kaputt oder kommt eine Nachzahlung, reicht das nicht. Jonas ist noch nicht überschuldet, aber gefährdet: Er sollte keine neuen Raten eingehen und einen Puffer aufbauen.",
    ],
    terms: [
      term("Überschuldung", "Einkommen und Vermögen reichen dauerhaft nicht aus, um alle fälligen Zahlungen zu leisten."),
      term("Ratenkauf", "Kauf, bei dem der Preis in Teilbeträgen bezahlt wird, meist mit Zinsen und Gebühren."),
      term("Schuldnerberatung", "Kostenlose Beratung, die überschuldeten Menschen hilft, einen Weg aus den Schulden zu finden."),
      term("Auskunftei", "Unternehmen, das Daten über die Zahlungsfähigkeit von Personen sammelt und weitergibt, etwa die SCHUFA."),
    ],
    takeaway:
      "Überschuldet ist, wer seine Zahlungen dauerhaft nicht mehr leisten kann. Häufige Ursachen sind Arbeitslosigkeit, Krankheit und Trennung, aber auch Ratenkäufe und Verträge. Früh handeln, Schuldnerberatung nutzen und Gesamtkosten statt Raten vergleichen schützt.",
    visual: sequence(
      "Wie Überschuldung entstehen kann",
      "Ein Ereignis: Jobverlust, Krankheit oder Trennung",
      "Die Einnahmen sinken, feste Raten bleiben.",
      "Neue Kredite decken alte Schulden.",
      "Ausweg: früh zur Schuldnerberatung gehen",
    ),
    sourceIds: ["vz-schulden", "schuldnerberatung"],
    lab: "kredit",
    practice: "ratenkauf",
    quiz: check(
      "Ab wann gilt ein Haushalt als überschuldet?",
      "Wenn Einkommen und Vermögen dauerhaft nicht ausreichen, um alle fälligen Zahlungen zu leisten.",
      ["Sobald er überhaupt einen Kredit aufgenommen hat, egal wie hoch er ist.", "Wenn er in einem Monat einmal eine Rechnung zu spät bezahlt hat."],
      "Schulden allein sind keine Überschuldung, solange die Raten sicher bezahlt werden. Eine einzelne verspätete Zahlung ist noch keine dauerhafte Zahlungsunfähigkeit.",
    ),
    workshop: sort(
      "Ursache, Folge oder Hilfe?",
      "Ordne jede Aussage zum Thema Überschuldung ein.",
      ["Ursache", "Folge", "Hilfe"],
      [
        ["Nach einem Unfall kann Herr Brandt monatelang nicht arbeiten.", 0, "Krankheit gehört zu den häufigsten Auslösern."],
        ["Ein Inkassobüro schreibt und verlangt zusätzliche Gebühren.", 1, "Inkasso folgt auf unbezahlte Rechnungen."],
        ["Eine Beraterin der Verbraucherzentrale listet mit Jana alle Schulden auf.", 2, "Schuldnerberatung verschafft Überblick und einen Plan."],
        ["Tim schließt drei Ratenkäufe und zwei Handyverträge gleichzeitig ab.", 0, "Viele Verpflichtungen zusammen überfordern das Budget."],
        ["Wegen eines negativen Eintrags bekommt Frau Lenz keinen Mietvertrag.", 1, "Auskunfteien beeinflussen Verträge und Kredite."],
      ],
      "Wer Ursachen kennt und Hilfe früh nutzt, verhindert die schweren Folgen.",
    ),
    casework: {
      title: "Viele kleine Raten",
      story:
        "**Kevin (19)** verdient als Azubi **900 € netto**. Er zahlt **60 €** für den Handyvertrag, **45 €** Rate für einen Fernseher, **35 €** für eine Spielkonsole, **80 €** Rate für ein Motorrad und hat **„später bezahlen“-Käufe** über 300 € offen. Dazu kommen **450 €** für Miete und Fahrkarte.",
      steps: [
        decide("Wie viel Geld bleibt Kevin nach den festen Zahlungen für Essen und alles andere?", "230 €", "530 €", "900 − 60 − 45 − 35 − 80 − 450 = 230 €; davon müssen auch die offenen 300 € bezahlt werden."),
        decide("Was ist das größte Risiko in Kevins Lage?", "Ein unerwartetes Ereignis, etwa eine Reparatur, bringt ihn in Zahlungsverzug.", "Dass seine Raten im Laufe der Zeit von selbst kleiner werden.", "Ohne Puffer reicht schon eine kleine Störung, um eine Rate nicht mehr zahlen zu können."),
        decide("Was sollte Kevin als Erstes tun?", "Alle Verpflichtungen auflisten und sich bei einer Schuldnerberatung beraten lassen.", "Einen neuen Kredit aufnehmen, um alle Raten auf einmal zu bezahlen.", "Ein neuer Kredit verschiebt das Problem meist nur; eine Beratung hilft, einen Plan zu machen."),
      ],
      verdict: "Kevin ist noch nicht überschuldet, aber gefährdet. Viele kleine Raten haben seinen Spielraum aufgezehrt. Ein Überblick und frühe Beratung helfen ihm, gegenzusteuern.",
    },
    tasks: {
      1: write(
        "Erkläre den Unterschied zwischen Verschuldung und Überschuldung und nenne drei häufige Ursachen für Überschuldung.",
        ["Wann sind Schulden noch kein Problem?", "Welche Ereignisse kann man nicht planen?"],
        "Verschuldet ist man, sobald man Geld zurückzahlen muss, etwa für einen Ratenkauf. Das ist kein Problem, solange man die Raten sicher aus dem Einkommen zahlen kann. Überschuldet ist man erst, wenn Einkommen und Vermögen dauerhaft nicht mehr ausreichen, um alle Zahlungen zu leisten. Häufige Ursachen sind Arbeitslosigkeit, Krankheit und Trennung. Bei jungen Menschen kommen viele gleichzeitige Ratenkäufe und Verträge dazu.",
        ["Unterscheidet beide Begriffe richtig", "Nennt drei Ursachen", "Bezieht das Konsumverhalten ein"],
      ),
      2: write(
        "Ein Elektronikmarkt wirbt: „Kaufe jetzt, zahle in 30 Tagen, oder in bequemen Raten!“ Beurteile die finanziellen Konsequenzen eines solchen Angebots für Jugendliche und junge Erwachsene.",
        ["Was passiert, wenn man in 30 Tagen nicht zahlen kann?", "Was zeigt dir das Labor über lange Laufzeiten?"],
        "Das Angebot ist bequem, verschiebt die Zahlung aber nur. Wer in 30 Tagen nicht zahlen kann, rutscht oft in eine Ratenzahlung mit Zinsen oder in Mahngebühren. Wer mehrere solcher Angebote nebeneinander nutzt, verliert leicht den Überblick, und der Spielraum im Budget schrumpft. Das Labor zeigt, dass eine lange Laufzeit die Monatsrate senkt, die Gesamtkosten aber erhöht. Für junge Menschen mit kleinem Einkommen ist das riskant, weil schon eine unerwartete Ausgabe zum Zahlungsverzug und zu einem Eintrag bei einer Auskunftei führen kann. Ich würde nur kaufen, was ich auch sofort bezahlen könnte.",
        ["Erklärt den Aufschub und seine Folgen", "Bezieht Gesamtkosten und Laufzeit ein", "Kommt zu einem begründeten Urteil"],
      ),
    },
  },
  {
    id: "ge-zahlungsarten",
    title: "Zahlungsarten im Überblick und richtig wählen",
    intro: "Bar, mit Karte, per Überweisung oder Lastschrift: Jede Zahlungsart passt zu anderen Situationen.",
    paragraphs: [
      "Bei der **Barzahlung** wechseln Münzen und Banknoten den Besitzer. Sie ist schnell, du behältst den Überblick, und niemand speichert, was du kaufst. Dafür kann Bargeld verloren gehen oder gestohlen werden, und für große Beträge oder Käufe im Internet ist es unpraktisch. Bei **unbaren Zahlungen** wird Buchgeld von einem Girokonto auf ein anderes übertragen. Dafür brauchst du ein **Girokonto**; Jugendliche können meist mit Zustimmung der Eltern ein Konto ohne Überziehungsmöglichkeit eröffnen.",
      "Mit einer **Überweisung** beauftragst du deine Bank, einen Betrag auf das Konto des Empfängers zu buchen; du brauchst dafür seine IBAN. Bei der **Echtzeitüberweisung** ist das Geld innerhalb von Sekunden da. Ein **Dauerauftrag** überweist regelmäßig denselben Betrag, etwa die Miete. Bei der **SEPA-Lastschrift** erteilst du dem Empfänger ein Mandat, den Betrag von deinem Konto einzuziehen; das passt zu wechselnden Beträgen wie der Stromrechnung. Eine berechtigte Lastschrift kannst du innerhalb von acht Wochen zurückbuchen lassen.",
      "Mit der **Debitkarte**, in Deutschland oft die Girocard, zahlst du im Geschäft; der Betrag wird sofort oder nach wenigen Tagen von deinem Konto abgebucht. Bei der **Kreditkarte** sammelt die Bank die Zahlungen eines Monats und bucht sie gesammelt ab. Du bekommst also einen kurzen Kredit; wer die Abrechnung nicht vollständig bezahlt, zahlt oft hohe Zinsen. Kreditkarten erhalten in der Regel nur Volljährige, für Jugendliche gibt es Prepaid-Karten mit vorher aufgeladenem Guthaben.",
      "Welche Zahlungsart passt, hängt von drei **Kriterien** ab. Die **Sicherheit** fragt, wie gut du vor Verlust, Betrug und Fehlbuchungen geschützt bist. Die **Kosten** fragen nach Kontoführungs- oder Kartengebühren. Die **Zweckmäßigkeit** fragt, ob die Zahlungsart zur Situation passt: Ein Kaugummi am Kiosk bezahlt man anders als die monatliche Handyrechnung oder eine Bestellung in einem unbekannten Onlineshop.",
      "Beispiel: Ela zahlt ihr Eis am Kiosk bar: schnell, kostenlos, und sie sieht, wie viel im Geldbeutel bleibt. Die Handyrechnung mit wechselndem Betrag zieht der Anbieter per SEPA-Lastschrift ein; innerhalb von acht Wochen kann Ela sie ohne Begründung zurückbuchen lassen. Den Vereinsbeitrag von 15 € im Monat überweist ein Dauerauftrag. Bei einem unbekannten Onlineshop wählt sie den Kauf auf Rechnung, damit sie erst zahlt, wenn die Ware angekommen ist.",
    ],
    terms: [
      term("Girokonto", "Bankkonto für den täglichen Zahlungsverkehr, über das Überweisungen, Lastschriften und Kartenzahlungen laufen."),
      term("Dauerauftrag", "Auftrag an die Bank, regelmäßig einen gleichen Betrag an denselben Empfänger zu überweisen."),
      term("SEPA-Lastschrift", "Der Empfänger zieht mit deinem Mandat einen Betrag von deinem Konto ein."),
      term("Debitkarte", "Bankkarte, mit der Zahlungen direkt vom Girokonto abgebucht werden."),
      term("Kreditkarte", "Karte, bei der Zahlungen gesammelt und später abgerechnet werden; die Bank gewährt kurzfristig Kredit."),
    ],
    takeaway:
      "Bargeld, Überweisung, Dauerauftrag, Lastschrift, Debit- und Kreditkarte haben je eigene Stärken. Wähle die Zahlungsart nach Sicherheit, Kosten und Zweckmäßigkeit für die konkrete Situation.",
    visual: compare(
      "Welche Zahlungsart passt?",
      "Bargeld: kleine Beträge, guter Überblick",
      "Dauerauftrag: gleicher Betrag, fester Termin, etwa die Miete",
      "Lastschrift: wechselnde Beträge, etwa die Handyrechnung",
      "Debitkarte: direkt vom Girokonto im Geschäft",
    ),
    sourceIds: ["bbk-zahlungsverkehr", "bbk-bargeld", "vz"],
    quiz: check(
      "Welche Zahlungsart eignet sich am besten für den monatlichen Beitrag im Sportverein, der immer gleich hoch ist?",
      "Ein Dauerauftrag, weil er denselben Betrag regelmäßig und automatisch überweist.",
      ["Eine Kreditkarte, weil dann alle Beiträge erst am Ende des Jahres bezahlt werden.", "Barzahlung beim Training, weil Bargeld die sicherste Zahlungsart überhaupt ist."],
      "Für gleichbleibende, regelmäßige Beträge ist der Dauerauftrag gemacht. Eine Kreditkarte rechnet monatlich ab, und Bargeld ist nicht in jeder Lage am sichersten.",
    ),
    workshop: sort(
      "Welche Zahlungsart passt?",
      "Ordne jeder Situation die zweckmäßigste Zahlungsart zu.",
      ["Barzahlung", "Dauerauftrag", "SEPA-Lastschrift", "Debitkarte"],
      [
        ["Du kaufst auf dem Flohmarkt ein gebrauchtes Buch für 2 €.", 0, "Kleine Beträge unter Privatleuten zahlt man am einfachsten bar."],
        ["Die Eltern zahlen jeden Monat 650 € Miete an den Vermieter.", 1, "Gleicher Betrag, gleicher Empfänger, jeden Monat: ein Dauerauftrag."],
        ["Die Stromrechnung ist jeden Monat ein wenig anders hoch.", 2, "Bei wechselnden Beträgen zieht der Anbieter mit Mandat den richtigen Betrag ein."],
        ["Im Elektronikmarkt bezahlst du Kopfhörer für 89 €.", 3, "Im Geschäft ist die Kartenzahlung schnell und sicher."],
      ],
      "Die beste Zahlungsart hängt vom Betrag, vom Empfänger und von der Regelmäßigkeit ab.",
    ),
    casework: {
      title: "Der erste Monat mit eigenem Konto",
      story:
        "**Jonas (15)** hat ein **Jugendkonto mit Debitkarte** bekommen. Er zahlt **jeden Monat 10 €** für sein Handy-Prepaid-Guthaben, kauft **täglich** in der Pause etwas für **2 €** und möchte einmalig einen **Fußballschuh online** für 70 € bestellen.",
      steps: [
        decide("Wie bezahlt Jonas sein Pausenbrot am zweckmäßigsten?", "Bar oder mit der Debitkarte, je nachdem, was der Kiosk annimmt.", "Per Überweisung, weil sie am sichersten ist.", "Für kleine, spontane Beträge sind Bargeld und Karte praktisch."),
        decide("Was ist für die monatlichen 10 € Handyguthaben sinnvoll?", "Ein Dauerauftrag oder eine automatische Aufladung", "Eine Kreditkarte mit hohem Verfügungsrahmen", "Regelmäßige, gleiche Beträge lassen sich automatisieren; eine Kreditkarte bekommt Jonas in der Regel nicht."),
        decide("Warum kann Jonas sein Konto nicht überziehen?", "Jugendkonten werden meist nur auf Guthabenbasis geführt.", "Weil Debitkarten grundsätzlich nur Bargeld auszahlen.", "Minderjährige sollen sich nicht verschulden; deshalb gibt es keinen Dispositionskredit."),
      ],
      verdict: "Jonas kombiniert Zahlungsarten: bar oder Karte für den Alltag, Automatik für Regelmäßiges. Das Guthabenkonto schützt ihn vor Schulden.",
    },
    tasks: {
      1: write(
        "Vergleiche Barzahlung und Zahlung mit der Debitkarte anhand der Kriterien Sicherheit, Kosten und Zweckmäßigkeit.",
        ["Was passiert, wenn du dein Portemonnaie oder deine Karte verlierst?", "Wo kannst du nur mit Karte zahlen?"],
        "Bei der Sicherheit hat die Karte Vorteile: Verliere ich sie, kann ich sie sperren lassen, verlorenes Bargeld ist dagegen weg. Dafür hinterlässt die Karte Datenspuren, Bargeld nicht. Bei den Kosten fallen für Bargeld meist keine Gebühren an, für ein Konto mit Karte eventuell Kontoführungsgebühren, Jugendkonten sind aber oft kostenlos. Zweckmäßig ist Bargeld für kleine Beträge auf dem Flohmarkt, die Karte für größere Beträge im Geschäft. Ich nutze beides je nach Situation.",
        ["Vergleicht die Sicherheit", "Vergleicht die Kosten", "Beurteilt die Zweckmäßigkeit in Situationen"],
      ),
      2: write(
        "Du bestellst zum ersten Mal in einem Onlineshop, den du nicht kennst. Begründe, welche Zahlungsart du wählen würdest und welche du vermeiden solltest.",
        ["Bei welcher Zahlungsart kannst du dein Geld zurückholen?", "Was bedeutet Vorkasse per Überweisung für dich?"],
        "Bei einem unbekannten Shop würde ich möglichst auf Rechnung zahlen, denn dann bezahle ich erst, wenn die Ware angekommen ist. Geht das nicht, wähle ich die SEPA-Lastschrift, weil ich eine Lastschrift innerhalb von acht Wochen zurückbuchen lassen kann. Vermeiden würde ich Vorkasse per Überweisung, denn eine ausgeführte Überweisung kann ich nicht einfach zurückholen; bei einem Fake-Shop wäre das Geld verloren. Sicherheit geht bei unbekannten Händlern vor Bequemlichkeit.",
        ["Nennt eine geeignete Zahlungsart mit Begründung", "Nennt eine ungeeignete Zahlungsart mit Begründung", "Bezieht das Kriterium Sicherheit ein"],
      ),
    },
  },
  {
    id: "ge-digital",
    title: "Digital bezahlen: Möglichkeiten und Risiken",
    intro: "Handy an das Terminal halten, fertig. Digitales Bezahlen ist bequem, aber nicht ohne Risiken.",
    paragraphs: [
      "Der Zahlungsverkehr verändert sich schnell. Beim **mobilen Bezahlen** speichert man eine Karte digital im Smartphone oder in der Smartwatch und hält das Gerät an das Kassenterminal; die Daten werden per Funk über kurze Distanz übertragen. **Online-Bezahldienste** verknüpfen ein Nutzerkonto mit Bankkonto oder Karte, sodass man im Internet mit E-Mail-Adresse und Passwort zahlen kann. Bei **Echtzeitüberweisungen** ist das Geld in Sekunden beim Empfänger, auch zwischen Freunden per App.",
      "Diese Verfahren bieten echte **Möglichkeiten**: Sie sind schnell und bequem, funktionieren rund um die Uhr, und man braucht kein Bargeld. Viele Apps zeigen sofort jede Ausgabe an, was den Überblick erleichtern kann. Banken müssen bei Onlinezahlungen eine **starke Kundenauthentifizierung** verlangen: Man bestätigt eine Zahlung mit zwei unabhängigen Merkmalen, etwa dem Handy und einem Fingerabdruck oder einer PIN.",
      "Den Chancen stehen **Risiken** gegenüber. Beim **Phishing** versuchen Betrüger mit gefälschten E-Mails, Nachrichten oder Webseiten, Passwörter und Zugangsdaten abzugreifen. Seriöse Banken fragen nie per Mail oder Telefon nach PIN oder TAN. Digitale Zahlungen hinterlassen **Daten**: Anbieter erfahren, was, wann und wo du kaufst. Und weil man das Geld nicht mehr sieht, verliert man leichter den **Überblick**. Besonders verführerisch sind Angebote wie „Jetzt kaufen, später bezahlen“, bei denen sich kleine Beträge unbemerkt zu Schulden summieren.",
      "Sicher bezahlst du digital mit einigen Regeln: starke, unterschiedliche Passwörter und Zwei-Faktor-Bestätigung nutzen, Apps nur aus offiziellen Stores laden, Links in unerwarteten Nachrichten nicht anklicken, Kontoauszüge regelmäßig prüfen und Ausgabenlimits setzen. Wird eine Karte gestohlen oder ein Zugang missbraucht, solltest du ihn sofort sperren lassen.",
      "Beispiel: Sara bekommt eine SMS: „Ihr Paket konnte nicht zugestellt werden, bitte bestätigen Sie Ihre Daten“, dazu ein Link. Die Seite sieht aus wie die eines Paketdienstes und fragt nach Kartennummer und Prüfnummer. Sara erwartet kein Paket, die Adresse im Link ist seltsam, und kein seriöser Paketdienst verlangt Kartendaten per SMS. Sie klickt nicht weiter und löscht die Nachricht. Hätte sie ihre Daten schon eingegeben, müsste sie die Karte sofort sperren lassen, etwa über den Sperr-Notruf 116 116.",
    ],
    terms: [
      term("Mobiles Bezahlen", "Bezahlen mit Smartphone oder Smartwatch, in denen eine Karte digital gespeichert ist."),
      term("Phishing", "Betrugsversuch, bei dem Täter mit gefälschten Nachrichten oder Seiten Zugangsdaten abfangen."),
      term("Starke Kundenauthentifizierung", "Bestätigung einer Zahlung mit zwei unabhängigen Merkmalen, etwa Gerät und PIN oder Fingerabdruck."),
    ],
    takeaway:
      "Digitales Bezahlen ist schnell und bequem, birgt aber Risiken wie Phishing, Datenspuren und den Verlust des Überblicks. Zwei-Faktor-Bestätigung, Vorsicht bei Links und regelmäßige Kontrolle machen es sicherer.",
    visual: sequence(
      "Sicher digital bezahlen",
      "Nur über die echte App oder Seite einloggen, keine Links aus Nachrichten",
      "Zahlungen mit zwei Faktoren bestätigen",
      "Kontoauszüge regelmäßig prüfen",
      "Verdacht: Karte sofort sperren lassen",
    ),
    sourceIds: ["bsi-phishing", "bbk-zahlungsverkehr", "vz"],
    quiz: check(
      "Du bekommst eine SMS: „Ihr Konto wird gesperrt. Bestätigen Sie hier Ihre Zugangsdaten.“ Was solltest du tun?",
      "Den Link nicht öffnen und bei Zweifel die Bank über die bekannte offizielle Nummer anrufen.",
      ["Schnell die Daten eingeben, damit das Konto nicht gesperrt und die Karte nicht ungültig wird.", "Auf die SMS antworten und nachfragen, ob die Nachricht wirklich von der Bank stammt."],
      "Das ist ein typischer Phishing-Versuch mit Zeitdruck. Banken fragen nie per SMS nach Zugangsdaten. Eine Antwort bestätigt den Betrügern nur, dass die Nummer aktiv ist.",
    ),
    workshop: sort(
      "Chance oder Risiko?",
      "Ordne jede Eigenschaft digitaler Zahlungsverfahren ein.",
      ["Chance", "Risiko"],
      [
        ["Eine App zeigt sofort nach dem Bezahlen an, wie viel Geld noch auf dem Konto ist.", 0, "Sofortige Übersicht hilft beim Planen."],
        ["Ein Anbieter speichert, wann und wo du was gekauft hast.", 1, "Die Daten verraten viel über dein Leben."],
        ["Freunde schicken sich das Kinogeld per Echtzeitüberweisung in Sekunden.", 0, "Schnelle Zahlungen ohne Bargeld sind bequem."],
        ["Eine gefälschte Seite sieht aus wie dein Bezahldienst und fragt nach dem Passwort.", 1, "Phishing zielt auf deine Zugangsdaten."],
        ["„Jetzt kaufen, später zahlen“ lockt mit vielen kleinen Beträgen.", 1, "Viele kleine Raten summieren sich leicht zu Schulden."],
      ],
      "Digitale Verfahren sind Werkzeuge: Ihre Sicherheit hängt auch von deinem Verhalten ab.",
    ),
    casework: {
      title: "Der verlockende Link",
      story:
        "**Amira** bekommt eine E-Mail, die genau wie die ihres **Bezahldienstes** aussieht: „Ungewöhnliche Aktivität entdeckt! Melden Sie sich **innerhalb von 24 Stunden** an, sonst wird Ihr Konto gesperrt.“ Der Link führt zu einer Seite mit fast gleicher Adresse.",
      steps: [
        decide("Woran erkennt Amira den Betrugsversuch?", "Am künstlichen Zeitdruck und an der leicht veränderten Adresse.", "Daran, dass die E-Mail das richtige Logo zeigt.", "Logos lassen sich leicht kopieren. Zeitdruck und falsche Adressen sind typische Phishing-Merkmale."),
        decide("Was sollte sie tun?", "Die Mail nicht beantworten und die App oder Seite selbst direkt aufrufen.", "Sich über den Link anmelden, um nachzusehen, was los ist.", "Wer selbst die bekannte Adresse eingibt, landet sicher beim echten Anbieter."),
        decide("Was schützt Amira zusätzlich, falls ihr Passwort doch gestohlen wird?", "Die Zwei-Faktor-Bestätigung mit einem zweiten Merkmal", "Ein besonders kurzes, leicht zu merkendes Passwort", "Mit einem zweiten Merkmal kommt ein Täter trotz Passwort nicht weiter."),
      ],
      verdict: "Amira fällt nicht auf das Phishing herein. Sie prüft Absender und Adresse, nutzt den direkten Weg und hat zusätzlich einen zweiten Faktor eingerichtet.",
    },
    tasks: {
      1: write(
        "Erkläre zwei Möglichkeiten und zwei Risiken digitaler Zahlungsverfahren an Beispielen aus deinem Alltag.",
        ["Wie bezahlen deine Eltern oder du heute im Geschäft und online?", "Was könnte schiefgehen?"],
        "Eine Möglichkeit ist die Schnelligkeit: Mit dem Handy bezahle ich an der Kasse in einer Sekunde, ohne Kleingeld zu suchen. Eine zweite ist der Überblick, weil die App jede Ausgabe sofort anzeigt. Ein Risiko ist Phishing: Eine gefälschte Nachricht könnte mein Passwort abgreifen. Ein zweites Risiko ist, dass ich das Geld nicht mehr sehe und deshalb mehr ausgebe, besonders bei Angeboten wie später bezahlen.",
        ["Nennt zwei Möglichkeiten mit Beispiel", "Nennt zwei Risiken mit Beispiel", "Bezieht sich auf den eigenen Alltag"],
      ),
      2: write(
        "Deine jüngere Schwester bekommt ihr erstes Handy mit Bezahlfunktion. Formuliere für sie fünf Sicherheitsregeln und begründe jeweils kurz.",
        ["Denke an Passwörter, Links, Apps, Kontrolle und Limits.", "Was tut man, wenn etwas schiefgeht?"],
        "Erstens: Nutze ein eigenes, langes Passwort und die Zwei-Faktor-Bestätigung, damit ein gestohlenes Passwort allein nicht reicht. Zweitens: Klicke nie auf Links in unerwarteten Nachrichten, denn so arbeiten Phishing-Betrüger. Drittens: Lade Apps nur aus dem offiziellen Store, weil gefälschte Apps Daten stehlen können. Viertens: Schau einmal pro Woche in die Kontoübersicht, damit du Fehlbuchungen schnell bemerkst. Fünftens: Setze ein Ausgabenlimit und lass Karte oder Zugang bei Verlust sofort sperren, damit der Schaden klein bleibt.",
        ["Nennt fünf verständliche Regeln", "Begründet jede Regel", "Berücksichtigt das Vorgehen im Notfall"],
      ),
    },
  },
  {
    id: "ge-geldfunktionen",
    title: "Wozu wir Geld brauchen: die Funktionen des Geldes",
    intro: "Stell dir vor, du müsstest dein Pausenbrot gegen Mathe-Nachhilfe tauschen. Geld macht das Leben einfacher.",
    paragraphs: [
      "Ohne Geld müssten Menschen Waren direkt gegeneinander tauschen, das nennt man **Naturaltausch**. Das ist mühsam: Wer Äpfel hat und Schuhe will, muss jemanden finden, der Schuhe hat und gerade Äpfel möchte. Geld löst dieses Problem, weil es drei **Funktionen** erfüllt.",
      "Erstens ist Geld **Tausch- und Zahlungsmittel**: Alle nehmen es im Tausch gegen Waren und Dienstleistungen an, und man kann damit Schulden begleichen. Zweitens ist Geld **Recheneinheit** oder Wertmaßstab: Weil alle Preise in Euro angegeben sind, kann man ein Fahrrad mit einem Handy oder einem Monatslohn vergleichen. Drittens ist Geld **Wertaufbewahrungsmittel**: Man kann es sparen und später ausgeben, anders als Äpfel, die verderben.",
      "Alle drei Funktionen hängen davon ab, dass die Menschen dem Geld **vertrauen**. Euro-Banknoten haben keinen nennenswerten Materialwert; sie gelten, weil alle sie annehmen und weil die Europäische Zentralbank für ihren Wert verantwortlich ist. Banknoten sind in Deutschland das einzige unbeschränkte gesetzliche Zahlungsmittel. Daneben gibt es **Buchgeld**, also Guthaben auf Konten, das man per Überweisung oder Karte bewegt. Heute ist der größte Teil des Geldes Buchgeld.",
      "Die Funktionen geraten in Gefahr, wenn Geld seinen Wert verliert. Steigen die Preise stark, taugt Geld schlecht zur Wertaufbewahrung, denn das Ersparte kauft später weniger. Steigen sie sehr schnell, wie in Deutschland 1923, versagt auch die Recheneinheit: Preise ändern sich stündlich, und Menschen kehren zum Tausch zurück. Deshalb ist ein stabiler Geldwert so wichtig, wie die nächste Lektion zeigt.",
    ],
    terms: [
      term("Tauschmittel", "Geld wird von allen im Austausch gegen Güter angenommen und dient zum Bezahlen."),
      term("Recheneinheit", "In Geld lassen sich die Werte aller Güter ausdrücken und vergleichen."),
      term("Wertaufbewahrungsmittel", "Geld lässt sich sparen, um später damit etwas zu kaufen."),
      term("Buchgeld", "Guthaben auf Bankkonten, über das man unbar verfügt, etwa per Überweisung oder Karte."),
    ],
    takeaway:
      "Geld ist Tauschmittel, Recheneinheit und Wertaufbewahrungsmittel. Alle drei Funktionen beruhen auf Vertrauen und funktionieren nur, solange der Geldwert stabil bleibt.",
    visual: compare(
      "Drei Funktionen des Geldes",
      "Tauschmittel: Ich bezahle damit beim Bäcker.",
      "Recheneinheit: Ich vergleiche Preise in Euro.",
      "Wertaufbewahrungsmittel: Ich spare für später.",
    ),
    sourceIds: ["bbk-bargeld", "bbk-geldpolitik"],
    quiz: check(
      "Leonie vergleicht: Ein Konzertticket kostet 60 €, ein Paar Sneaker 120 €. Welche Funktion des Geldes nutzt sie dabei?",
      "Die Funktion als Recheneinheit, weil sich beide Preise in Euro vergleichen lassen.",
      ["Die Funktion als Wertaufbewahrungsmittel, weil sie das Geld erst sparen muss.", "Die Funktion als Tauschmittel, weil sie die Sneaker gegen Tickets tauschen will."],
      "Beim Vergleichen dient Geld als gemeinsamer Wertmaßstab. Gespart oder gezahlt wird in diesem Moment noch nichts.",
    ),
    workshop: sort(
      "Welche Funktion erfüllt das Geld?",
      "Ordne jede Situation der passenden Funktion des Geldes zu.",
      ["Tauschmittel", "Recheneinheit", "Wertaufbewahrung"],
      [
        ["Tarek bezahlt im Kiosk ein Getränk mit einer Zwei-Euro-Münze.", 0, "Er gibt Geld im Tausch gegen eine Ware."],
        ["Eine Speisekarte nennt für jedes Gericht einen Preis in Euro.", 1, "Die Preise machen die Gerichte vergleichbar."],
        ["Sophie legt jeden Monat 10 € für den Führerschein zurück.", 2, "Sie bewahrt Kaufkraft für später auf."],
        ["Ein Verkäufer berechnet, dass ein Fahrrad so viel kostet wie vier Paar Schuhe.", 1, "Er nutzt den Euro als Wertmaßstab."],
        ["Oma schenkt dir 50 €, die du erst in einem Jahr ausgibst.", 2, "Das Geld dient bis dahin als Wertspeicher."],
      ],
      "Oft erfüllt dasselbe Geld nacheinander mehrere Funktionen.",
    ),
    casework: {
      title: "Ein Dorf ohne Geld",
      story:
        "In einem ausgedachten Dorf gibt es **kein Geld**. **Bauer Huber** hat Kartoffeln und braucht neue Stiefel. Der **Schuster** braucht keine Kartoffeln, sondern Holz. Die **Försterin** hat Holz und möchte Kartoffeln.",
      steps: [
        decide("Warum kommt kein direkter Tausch zwischen Huber und dem Schuster zustande?", "Der Schuster braucht keine Kartoffeln, ihre Wünsche passen nicht zusammen.", "Kartoffeln sind weniger wert als Stiefel.", "Beim Naturaltausch müssen beide genau das wollen, was der andere hat."),
        decide("Wie könnte Huber trotzdem an Stiefel kommen?", "Über einen Ringtausch: Kartoffeln an die Försterin, Holz an den Schuster.", "Gar nicht, ohne Geld ist jeder Tausch unmöglich.", "Ein Ringtausch ist möglich, aber aufwendig, weil man erst alle passenden Partner finden muss."),
        decide("Welche Funktion des Geldes würde das Problem am direktesten lösen?", "Die Funktion als Tauschmittel", "Die Funktion als Wertaufbewahrungsmittel", "Wenn alle Geld annehmen, kann Huber Kartoffeln verkaufen und mit dem Geld Stiefel kaufen."),
      ],
      verdict: "Ohne Geld müssen die Wünsche der Tauschpartner zusammenpassen. Als allgemein anerkanntes Tauschmittel trennt Geld Verkauf und Kauf und spart so Zeit.",
    },
    tasks: {
      1: write(
        "Erkläre die drei Funktionen des Geldes an je einem Beispiel aus deinem Alltag.",
        ["Wann bezahlst du, wann vergleichst du Preise, wann sparst du?", "Was wäre ohne Geld schwieriger?"],
        "Als Tauschmittel nutze ich Geld, wenn ich in der Mensa mein Essen bezahle. Als Recheneinheit dient es mir, wenn ich zwei Handytarife vergleiche, weil beide in Euro pro Monat angegeben sind. Als Wertaufbewahrungsmittel nutze ich es, wenn ich mein Geburtstagsgeld auf das Sparkonto lege, um später ein Fahrrad zu kaufen. Ohne Geld müsste ich für jeden Einkauf jemanden finden, der genau das will, was ich anbieten kann.",
        ["Nennt alle drei Funktionen", "Gibt zu jeder ein passendes Beispiel", "Erklärt den Vorteil gegenüber dem Naturaltausch"],
      ),
      2: write(
        "Erkläre, warum Euro-Banknoten Geld sind, obwohl ihr Papier kaum etwas wert ist, und was passiert, wenn das Vertrauen in eine Währung schwindet.",
        ["Worauf beruht die Annahme von Geld?", "Welche Funktion leidet zuerst, wenn die Preise stark steigen?"],
        "Banknoten sind Geld, weil alle sie als Zahlungsmittel annehmen und darauf vertrauen, dass sie auch morgen noch etwas wert sind. Dieses Vertrauen stützt sich darauf, dass die Europäische Zentralbank für einen stabilen Geldwert sorgt. Schwindet das Vertrauen, weil die Preise stark steigen, will niemand mehr Geld sparen, und die Wertaufbewahrung versagt zuerst. Wird die Inflation extrem, wie 1923 in Deutschland, ändern sich Preise so schnell, dass auch die Recheneinheit versagt und die Menschen wieder tauschen.",
        ["Erklärt die Bedeutung des Vertrauens", "Nennt die Rolle der Zentralbank", "Beschreibt die Folgen für die Funktionen des Geldes"],
      ),
    },
  },
  {
    id: "ge-geldwert",
    title: "Geldwertstabilität: Inflation und Deflation",
    intro: "Wenn die Preise steigen, kauft dein Geld weniger. Wer gewinnt und wer verliert dabei?",
    paragraphs: [
      "Der Wert des Geldes zeigt sich in seiner **Kaufkraft**: Wie viele Waren und Dienstleistungen bekommst du für einen Euro? Steigt das allgemeine Preisniveau über längere Zeit, spricht man von **Inflation**; die Kaufkraft sinkt. Sinkt das Preisniveau, spricht man von **Deflation**. Das Statistische Bundesamt misst die Entwicklung mit dem **Verbraucherpreisindex**: Es beobachtet die Preise eines Warenkorbs aus vielen Gütern, die Haushalte typischerweise kaufen. Die prozentuale Veränderung gegenüber dem Vorjahr ist die **Inflationsrate**.",
      "Ein Beispiel: Der Warenkorb kostet 200 €, im nächsten Jahr bei 4 % Inflation 208 €. Für 200 € bekommst du dann nur noch etwa 96 % der früheren Menge, denn 200 : 1,04 ≈ 192,31 €. Die Europäische Zentralbank hat deshalb die Aufgabe, für **Preisstabilität** zu sorgen. Sie strebt mittelfristig eine Inflationsrate von 2 % an. Eine leichte, gut vorhersehbare Inflation gilt als unschädlich, eine hohe oder eine Deflation als gefährlich.",
      "Inflation trifft die **Wirtschaftssubjekte** unterschiedlich. **Sparer** verlieren, wenn die Zinsen unter der Inflationsrate liegen. **Schuldner** gewinnen, weil ihre Schulden real weniger wert werden. **Arbeitnehmer** verlieren Kaufkraft, wenn ihre Löhne langsamer steigen als die Preise: Ihr **Reallohn** sinkt. **Unternehmen** können schlechter planen, weil Kosten und Preise schwanken. Der **Staat** ist meist ein großer Schuldner und profitiert real, muss aber oft höhere Sozialleistungen zahlen und verliert bei hoher Inflation das Vertrauen der Bürger.",
      "Auch Deflation ist gefährlich. Wenn alle erwarten, dass Waren morgen billiger sind, schieben sie Käufe auf. Unternehmen verkaufen weniger, senken Preise und Löhne oder entlassen Beschäftigte, und die Nachfrage sinkt weiter. Diese **Abwärtsspirale** ist schwer zu stoppen. Ein stabiler Geldwert schützt also alle: Er macht Preise verlässlich, Sparen sinnvoll und Planen möglich.",
    ],
    terms: [
      term("Kaufkraft", "Menge an Gütern, die man für einen bestimmten Geldbetrag kaufen kann."),
      term("Inflation", "Anhaltender Anstieg des allgemeinen Preisniveaus; die Kaufkraft des Geldes sinkt."),
      term("Deflation", "Anhaltender Rückgang des allgemeinen Preisniveaus, oft verbunden mit Kaufzurückhaltung."),
      term("Verbraucherpreisindex", "Kennzahl, die die Preisentwicklung eines typischen Warenkorbs privater Haushalte misst."),
      term("Reallohn", "Lohn gemessen an seiner Kaufkraft, also unter Berücksichtigung der Preisentwicklung."),
    ],
    takeaway:
      "Geldwertstabilität sichert die Kaufkraft. Inflation schadet vor allem Sparern und Arbeitnehmern, deren Einkommen langsamer steigen, und nützt Schuldnern. Deflation kann eine Abwärtsspirale auslösen. Die EZB strebt mittelfristig 2 % Inflation an.",
    visual: compare(
      "Inflation und Deflation",
      "Inflation: Preise steigen, die Kaufkraft sinkt; Sparer verlieren.",
      "Preisstabilität: Die EZB strebt mittelfristig 2 % an.",
      "Deflation: Preise sinken, Käufe werden aufgeschoben; die Wirtschaft kann schrumpfen.",
    ),
    sourceIds: ["destatis-vpi", "ezb", "bbk-geldpolitik"],
    lab: "kaufkraft",
    practice: "kaufkraft",
    quiz: check(
      "Herr Kaya bekommt 3 % mehr Lohn, die Inflationsrate beträgt 5 %. Was passiert mit seinem Reallohn?",
      "Er sinkt, weil die Preise schneller steigen als sein Lohn.",
      ["Er steigt, weil Herr Kaya jetzt mehr Euro auf dem Konto hat als vorher.", "Er bleibt gleich, weil sich Lohnerhöhung und Preissteigerung gegenseitig aufheben."],
      "Der Reallohn misst die Kaufkraft. Mehr Euro bringen nichts, wenn die Preise noch stärker steigen. Gleich bliebe er nur, wenn Lohn und Preise gleich schnell stiegen.",
    ),
    workshop: sort(
      "Wer gewinnt, wer verliert bei Inflation?",
      "Ordne ein, wie sich eine hohe Inflation auf die jeweilige Person oder Einrichtung auswirkt.",
      ["Eher Nachteil", "Eher Vorteil"],
      [
        ["Eine Rentnerin hat 20.000 € auf einem Sparbuch, das fast keine Zinsen bringt.", 0, "Ihr Erspartes verliert real an Wert."],
        ["Eine Familie hat für ihr Haus einen Kredit mit festem Zins aufgenommen.", 1, "Ihre Schulden werden real weniger wert."],
        ["Ein Azubi bekommt seit zwei Jahren dieselbe Vergütung.", 0, "Seine Kaufkraft sinkt, sein Reallohn fällt."],
        ["Ein Staat mit hohen Schulden, deren Zinsen fest vereinbart sind.", 1, "Auch der Staat profitiert real als Schuldner."],
        ["Ein Unternehmen, das langfristige Verträge zu festen Preisen abgeschlossen hat.", 0, "Seine Kosten steigen, die Einnahmen bleiben gleich."],
      ],
      "Inflation verteilt Kaufkraft um: von Gläubigern zu Schuldnern.",
    ),
    casework: {
      title: "Das Sparbuch der Großeltern",
      story:
        "Die Großeltern schenken **Mia** zur Geburt **1.000 €** auf ein Sparbuch. Das Konto bringt **kaum Zinsen**. In den folgenden Jahren steigen die Preise im Schnitt um **2 % im Jahr**, in einigen Jahren deutlich stärker.",
      steps: [
        decide("Was passiert mit der Kaufkraft der 1.000 €?", "Sie sinkt, weil die Preise steigen und das Geld kaum Zinsen bringt.", "Sie bleibt gleich, weil auf dem Konto weiterhin 1.000 € stehen.", "Entscheidend ist, was man für das Geld kaufen kann, nicht der Kontostand."),
        decide("Welche Funktion des Geldes leidet vor allem?", "Die Wertaufbewahrung", "Die Recheneinheit", "Geld, das an Kaufkraft verliert, eignet sich schlechter zum Sparen."),
        decide("Wann würde die Kaufkraft gleich bleiben?", "Wenn der Zinssatz so hoch ist wie die Inflationsrate.", "Wenn Mia das Geld als Bargeld zu Hause aufbewahrt.", "Bargeld bringt gar keine Zinsen. Nur ein Zins in Höhe der Inflation gleicht den Verlust aus."),
      ],
      verdict: "Der Kontostand bleibt, die Kaufkraft schrumpft. Wer spart, sollte Zinsen und Inflationsrate vergleichen.",
    },
    tasks: {
      1: write(
        "Erkläre an einem Rechenbeispiel, was eine Inflationsrate von 5 % für dein Erspartes von 500 € bedeutet, wenn du keine Zinsen bekommst.",
        ["Wie viel kostet ein Warenkorb von 500 € ein Jahr später?", "Was kannst du mit deinen 500 € dann noch kaufen?"],
        "Bei 5 % Inflation kostet ein Warenkorb, der heute 500 € kostet, in einem Jahr 525 €. Meine 500 € reichen dann nicht mehr für den ganzen Korb. In heutigen Preisen sind sie nur noch etwa 500 : 1,05 ≈ 476,19 € wert. Ich habe also rund 24 € Kaufkraft verloren, obwohl auf meinem Konto weiterhin 500 € stehen.",
        ["Rechnet den neuen Preis richtig aus", "Erklärt den Verlust an Kaufkraft", "Unterscheidet Kontostand und Kaufkraft"],
      ),
      2: write(
        "Schätze die Bedeutung der Geldwertstabilität aus der Sicht von zwei verschiedenen Wirtschaftssubjekten ein und begründe, warum die EZB weder Inflation noch Deflation will.",
        ["Wähle zum Beispiel einen Sparer, einen Arbeitnehmer, ein Unternehmen oder den Staat.", "Was passiert bei Deflation mit dem Kaufverhalten?"],
        "Für einen Arbeitnehmer ist Geldwertstabilität sehr wichtig: Steigen die Preise schneller als sein Lohn, sinkt sein Reallohn, und er kann sich weniger leisten. Für ein Unternehmen ist sie wichtig, weil es nur mit stabilen Preisen Kosten und Einnahmen verlässlich planen kann. Die EZB will keine hohe Inflation, weil sie Sparer und Lohnempfänger trifft und das Vertrauen ins Geld zerstört. Sie will aber auch keine Deflation, weil die Menschen dann Käufe aufschieben, Unternehmen weniger verkaufen und Arbeitsplätze verloren gehen. Deshalb strebt sie mittelfristig eine niedrige, stabile Rate von 2 % an.",
        ["Betrachtet zwei Wirtschaftssubjekte", "Begründet die Ablehnung hoher Inflation", "Begründet die Ablehnung von Deflation"],
      ),
    },
  },
]);
