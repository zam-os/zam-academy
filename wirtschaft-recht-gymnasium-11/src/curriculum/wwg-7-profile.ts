import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

/** WWG LB 7: the Profilbereich. The class chooses among 7.1 to 7.7; 7.7 is a project in class. */
export const PROFILE = [
  ...place({ WWG: "7.1" }, [
    {
      id: "profil-wirtschaftsordnungen",
      title: "Profil: Alternative Wirtschaftsordnungen und andere Länder",
      intro: "Muss ein Unternehmen vor allem Gewinn machen? Und wie wirtschaften die USA, Schweden oder China?",
      paragraphs: [
        "Die **Gemeinwohl-Ökonomie**, angestoßen von dem österreichischen Publizisten Christian Felber, will den Zweck des Wirtschaftens neu bestimmen: Unternehmen sollen nicht vor allem am Gewinn, sondern an ihrem Beitrag zum **Gemeinwohl** gemessen werden. In einer **Gemeinwohl-Bilanz** bewerten sie, wie sie mit Menschenwürde, Solidarität und Gerechtigkeit, ökologischer Nachhaltigkeit sowie Transparenz und Mitentscheidung umgehen, gegenüber Lieferanten, Geldgebern, Beschäftigten, Kunden und dem gesellschaftlichen Umfeld. Befürworter sehen darin einen Weg, soziale und ökologische Ziele sichtbar zu machen. Kritiker fragen, wer die Maßstäbe festlegt, und warnen, dass Gewinne als Signal für knappe Mittel nicht ersetzt werden können.",
        "Auch reale Marktwirtschaften unterscheiden sich stark. Die **USA** setzen stärker auf Markt und Eigenverantwortung: Die Abgaben sind vergleichsweise niedrig, der Kündigungsschutz schwach, die soziale Absicherung geringer, etwa bei der Krankenversicherung. Die **skandinavischen Länder** wie Schweden verbinden offene, wettbewerbsfähige Märkte mit hohen Steuern und einem umfassenden Sozialstaat; Arbeitsmärkte sind flexibel, Arbeitslose werden intensiv weitergebildet. **China** bezeichnet seine Ordnung als „sozialistische Marktwirtschaft“: Es gibt Märkte und private Unternehmen, aber die Kommunistische Partei lenkt die Wirtschaft stark, und Staatsunternehmen beherrschen Schlüsselbranchen.",
        "Die **Soziale Marktwirtschaft** entwickelt sich ebenfalls weiter. Beispiel: Die Forderung nach einer **ökosozialen Marktwirtschaft** will den Umweltschutz als dritte Säule neben Freiheit und sozialem Ausgleich verankern, etwa durch CO₂-Preise. Der demografische Wandel stellt die umlagefinanzierte Rente vor Herausforderungen, und die Digitalisierung wirft Fragen zum Wettbewerb großer Plattformen auf. Für den Vergleich von Ordnungen lohnt es, immer dieselben Fragen zu stellen: Wem gehört das Kapital, wer plant, wie werden Einkommen verteilt, und wie werden Umwelt und künftige Generationen berücksichtigt?",
      ],
      terms: [
        term("Gemeinwohl-Ökonomie", "Wirtschaftsmodell, das den Erfolg von Unternehmen an ihrem Beitrag zum Gemeinwohl statt vor allem am Gewinn misst."),
        term("Gemeinwohl-Bilanz", "Bewertung eines Unternehmens danach, wie es Werte wie Menschenwürde und Nachhaltigkeit gegenüber seinen Berührungsgruppen umsetzt."),
        term("Ökosoziale Marktwirtschaft", "Weiterentwicklung der Sozialen Marktwirtschaft, die Umweltschutz als gleichrangiges Ziel einbezieht."),
      ],
      visual: compare(
        "Ordnungen im Vergleich",
        "USA: viel Markt, niedrige Abgaben, geringere soziale Absicherung",
        "Schweden: offene Märkte, hohe Steuern, umfassender Sozialstaat",
        "China: Märkte unter starker Lenkung durch Partei und Staatsunternehmen",
        "Gemeinwohl-Ökonomie: Erfolg gemessen am Beitrag zum Gemeinwohl",
      ),
      takeaway:
        "Die Gemeinwohl-Ökonomie misst Unternehmen an ihrem Beitrag zum Gemeinwohl. Reale Ordnungen mischen Markt und Staat sehr unterschiedlich. Die Soziale Marktwirtschaft entwickelt sich weiter, etwa zur ökosozialen Marktwirtschaft.",
      quiz: check(
        "Woran misst die Gemeinwohl-Ökonomie den Erfolg eines Unternehmens vor allem?",
        "An seinem Beitrag zum Gemeinwohl, festgehalten in einer Gemeinwohl-Bilanz",
        ["Am Börsenwert", "An der Zahl seiner Filialen"],
        "Die Gemeinwohl-Bilanz bewertet Werte wie Menschenwürde, Gerechtigkeit, Nachhaltigkeit und Mitbestimmung.",
      ),
      workshop: sort(
        "Welche Ordnung passt?",
        "Ordne jedes Merkmal der Ordnung zu, für die es besonders typisch ist.",
        ["USA", "Schweden", "China"],
        [
          ["Hohe Steuern finanzieren kostenlose Kinderbetreuung und umfangreiche Weiterbildung für Arbeitslose.", 1, "Typisch für den skandinavischen Sozialstaat."],
          ["Staatsunternehmen dominieren Banken und Energie, die Partei gibt Fünfjahrespläne vor.", 2, "Starke staatliche Lenkung."],
          ["Viele Beschäftigte sind über ihren Arbeitgeber krankenversichert, eine allgemeine Pflichtversicherung gibt es nicht.", 0, "Geringere staatliche Absicherung."],
          ["Arbeitgeber können Beschäftigten vergleichsweise leicht kündigen.", 0, "Schwacher Kündigungsschutz."],
          ["Offene Märkte und Freihandel verbinden sich mit einem hohen Anteil der Staatsausgaben an der Wirtschaftsleistung.", 1, "Markt und starker Sozialstaat zugleich."],
        ],
        "Kein Land ist ein reines Modell; die Unterschiede liegen in der Mischung von Markt und Staat.",
      ),
      casework: file(
        "Eine Bäckerei erstellt eine Gemeinwohl-Bilanz",
        "Eine Biobäckerei mit 25 Beschäftigten erstellt eine Gemeinwohl-Bilanz. Sie zahlt über Tarif, bezieht Mehl von regionalen Mühlen und lässt Beschäftigte über Investitionen mitentscheiden. Ihr Gewinn ist geringer als der einer Discounter-Bäckerei.",
        [
          decide(
            "Wie schneidet die Bäckerei in der Gemeinwohl-Bilanz voraussichtlich ab?",
            "Gut, weil sie Gerechtigkeit, Nachhaltigkeit und Mitentscheidung fördert",
            "Schlecht, weil ihr Gewinn niedriger ist",
            "Die Bilanz misst nicht den Gewinn, sondern den Beitrag zu Werten.",
          ),
          decide(
            "Welchen Einwand erheben Kritiker?",
            "Wer die Maßstäbe festlegt, ist umstritten, und ohne Gewinn fehlt ein Signal für effizienten Mitteleinsatz.",
            "Gemeinwohl-Bilanzen sind gesetzlich verboten.",
            "Die Kritik zielt auf die Bewertungsmaßstäbe und die Rolle des Gewinns.",
          ),
        ],
        "Die Gemeinwohl-Ökonomie macht soziale und ökologische Leistungen sichtbar. Ob sie den Gewinn als Lenkungssignal ersetzen kann, ist umstritten.",
      ),
      tasks: {
        1: write(
          "Vergleiche die Wirtschaftsordnungen der USA und Schwedens mit der Sozialen Marktwirtschaft an zwei Merkmalen.",
          ["Wie stark ist der soziale Ausgleich?", "Wie frei ist der Arbeitsmarkt?"],
          "Sozialer Ausgleich: Die USA verteilen weniger um und sichern Krankheit und Arbeitslosigkeit schwächer ab; Schweden verteilt stärker um als Deutschland und bietet umfassende Leistungen. Die Soziale Marktwirtschaft liegt dazwischen. Arbeitsmarkt: In den USA ist der Kündigungsschutz schwach, in Schweden ist der Arbeitsmarkt flexibel, verbunden mit intensiver Weiterbildung; in Deutschland ist der Kündigungsschutz vergleichsweise stark.",
          ["Vergleicht den sozialen Ausgleich", "Vergleicht den Arbeitsmarkt", "Ordnet die Soziale Marktwirtschaft ein"],
        ),
        2: write(
          "Beurteile, ob eine verpflichtende Gemeinwohl-Bilanz für große Unternehmen die Soziale Marktwirtschaft sinnvoll weiterentwickeln würde.",
          ["Was würde sichtbar, was würde teurer?", "Wie wirkt sich das auf Wettbewerb und Gewinnsignal aus?"],
          "Eine Pflicht würde soziale und ökologische Leistungen vergleichbar machen, und Kunden und Anleger könnten danach entscheiden; das stärkt den sozialen Ausgleich und den Umweltschutz. Sie kostet aber Aufwand, und die Maßstäbe wären politisch umstritten. Wird die Bilanz mit Steuervorteilen verbunden, könnte sie den Wettbewerb verzerren. Ich halte eine Berichtspflicht über Nachhaltigkeit für sinnvoll, die Gewinn als Signal aber nicht ersetzt; das passt zur Idee einer ökosozialen Marktwirtschaft.",
          ["Nennt Nutzen", "Nennt Kosten und Kritik", "Begründet ein Urteil mit Bezug zur Sozialen Marktwirtschaft"],
        ),
      },
    },
  ], ["gwoe", "bpb-lexikon"]),
  ...place({ WWG: "7.2" }, [
    {
      id: "profil-gerichte-eu",
      title: "Profil: Gerichtsbarkeit, EU-Recht und Eingriffe ins Eigentum",
      intro: "Wo klagt man gegen einen Steuerbescheid, und warum gilt eine Regel aus Brüssel auch in Bayern?",
      paragraphs: [
        "In Deutschland gibt es fünf **Gerichtsbarkeiten**, jede mit mehreren Instanzen. Die **ordentliche Gerichtsbarkeit** entscheidet Zivilsachen wie Streit aus Verträgen und Strafsachen; ihre Gerichte sind Amtsgericht, Landgericht, Oberlandesgericht und Bundesgerichtshof. Daneben stehen die **Arbeitsgerichte** für Streit aus Arbeitsverhältnissen, die **Verwaltungsgerichte** für Streit mit Behörden (in Bayern mit dem Bayerischen Verwaltungsgerichtshof), die **Sozialgerichte** etwa für Renten- und Krankenversicherung und die **Finanzgerichte** für Steuersachen. Das **Bundesverfassungsgericht** wacht über das Grundgesetz; mit der Verfassungsbeschwerde kann sich jeder an es wenden, der sich durch die öffentliche Gewalt in seinen Grundrechten verletzt sieht.",
        "Das Recht der **Europäischen Union** beeinflusst das nationale Recht stark. **Verordnungen** wie die Datenschutz-Grundverordnung gelten unmittelbar in allen Mitgliedstaaten. **Richtlinien** geben Ziele vor, die jeder Staat in eigene Gesetze umsetzen muss, etwa beim Verbraucherschutz. Widerspricht nationales Recht dem Unionsrecht, hat das Unionsrecht **Anwendungsvorrang**. Haben deutsche Gerichte Zweifel, wie Unionsrecht auszulegen ist, legen sie die Frage dem **Europäischen Gerichtshof** in Luxemburg vor.",
        "Staatliche **Eingriffe in das Eigentum** reichen von Beschränkungen bis zur Enteignung. Der **Denkmalschutz** bestimmt Inhalt und Schranken des Eigentums: Wer ein Baudenkmal besitzt, braucht für Veränderungen eine Erlaubnis; werden die Lasten unzumutbar, kann ein Ausgleich nötig werden. Bei **Infrastrukturprojekten** wie Straßen, Bahnstrecken oder Stromtrassen wird in einem Planfeststellungsverfahren abgewogen; notfalls wird Grund enteignet, aber nur zum Wohl der Allgemeinheit und gegen Entschädigung. Beispiel: Für eine neue Stromleitung braucht ein Netzbetreiber einen Streifen eines Ackers. Kommt keine Einigung zustande, kann die Behörde das Grundstück gegen Entschädigung enteignen; der Landwirt kann dagegen vor dem Verwaltungsgericht klagen.",
      ],
      terms: [
        term("Gerichtsbarkeit", "Zweig der Rechtsprechung für bestimmte Streitigkeiten, etwa die Verwaltungs- oder Arbeitsgerichtsbarkeit."),
        term("EU-Verordnung", "Rechtsakt der EU, der unmittelbar in allen Mitgliedstaaten gilt."),
        term("EU-Richtlinie", "Rechtsakt der EU, der Ziele vorgibt, die die Mitgliedstaaten in nationales Recht umsetzen müssen."),
      ],
      visual: compare(
        "Wer ist zuständig?",
        "Kaufvertrag, Straftat: ordentliche Gerichte bis zum Bundesgerichtshof",
        "Kündigung: Arbeitsgerichte",
        "Baugenehmigung, Enteignung: Verwaltungsgerichte",
        "Rente, Krankenkasse: Sozialgerichte · Steuerbescheid: Finanzgerichte",
        "Grundrechte: Bundesverfassungsgericht · Unionsrecht: Europäischer Gerichtshof",
      ),
      takeaway:
        "Es gibt fünf Gerichtsbarkeiten, dazu das Bundesverfassungsgericht und den Europäischen Gerichtshof. EU-Verordnungen gelten unmittelbar, Richtlinien werden umgesetzt; Unionsrecht hat Anwendungsvorrang. Eingriffe ins Eigentum reichen vom Denkmalschutz bis zur Enteignung gegen Entschädigung.",
      quiz: check(
        "Welches Gericht ist für die Klage gegen einen Steuerbescheid zuständig?",
        "Das Finanzgericht",
        ["Das Amtsgericht", "Das Arbeitsgericht"],
        "Steuersachen gehören zur Finanzgerichtsbarkeit; höchste Instanz ist der Bundesfinanzhof.",
      ),
      workshop: sort(
        "Welche Gerichtsbarkeit?",
        "Ordne jeden Streit zu.",
        ["Ordentliche Gerichtsbarkeit", "Arbeitsgerichtsbarkeit", "Verwaltungsgerichtsbarkeit", "Sozialgerichtsbarkeit"],
        [
          ["Ein Käufer verlangt sein Geld für ein defektes Handy zurück.", 0, "Ein zivilrechtlicher Streit aus einem Kaufvertrag."],
          ["Eine Kassiererin wehrt sich gegen ihre Kündigung.", 1, "Streit aus einem Arbeitsverhältnis."],
          ["Ein Landwirt klagt gegen die Enteignung eines Ackerstreifens.", 2, "Streit mit einer Behörde über eine hoheitliche Maßnahme."],
          ["Ein Rentner streitet mit der Rentenversicherung über die Höhe seiner Rente.", 3, "Sozialversicherungsrecht."],
          ["Ein Ladendieb wird angeklagt.", 0, "Strafsachen gehören ebenfalls zur ordentlichen Gerichtsbarkeit."],
        ],
        "Die Zuständigkeit folgt dem Rechtsgebiet des Streits.",
      ),
      casework: file(
        "Die Stromtrasse über den Acker",
        "Für eine neue Stromleitung braucht ein Netzbetreiber einen Streifen des Ackers von Landwirt Maier. Maier will nicht verkaufen. Nach einem Planfeststellungsverfahren beantragt der Netzbetreiber die Enteignung.",
        [
          decide(
            "Unter welchen Voraussetzungen ist die Enteignung zulässig?",
            "Zum Wohl der Allgemeinheit, auf gesetzlicher Grundlage und gegen Entschädigung",
            "Immer, wenn ein Unternehmen ein Grundstück braucht",
            "Art. 14 Abs. 3 GG setzt enge Grenzen.",
          ),
          decide(
            "Wo kann Maier dagegen vorgehen?",
            "Vor dem Verwaltungsgericht",
            "Vor dem Arbeitsgericht",
            "Die Enteignung ist eine hoheitliche Maßnahme; zuständig sind die Verwaltungsgerichte, über die Höhe der Entschädigung können auch die ordentlichen Gerichte entscheiden.",
          ),
        ],
        "Eigentum ist geschützt, aber nicht unantastbar. Das Verfahren und der Rechtsschutz sorgen für einen fairen Ausgleich.",
      ),
      tasks: {
        1: write(
          "Erkläre den Unterschied zwischen einer EU-Verordnung und einer EU-Richtlinie an je einem Beispiel.",
          ["Gilt der Rechtsakt sofort oder muss er umgesetzt werden?", "Welche Spielräume bleiben den Staaten?"],
          "Eine Verordnung gilt unmittelbar in allen Mitgliedstaaten, ohne dass ein nationales Gesetz nötig ist, zum Beispiel die Datenschutz-Grundverordnung. Eine Richtlinie gibt Ziele vor, die jeder Staat in eigene Gesetze umsetzen muss; dabei hat er Spielraum bei Form und Mitteln. Ein Beispiel sind Richtlinien zum Verbraucherschutz, die Deutschland im BGB umgesetzt hat.",
          ["Erklärt die Verordnung", "Erklärt die Richtlinie", "Nennt passende Beispiele"],
        ),
        2: write(
          "Beurteile, ob die Pflicht, ein denkmalgeschütztes Haus zu erhalten, ein gerechter Eingriff in das Eigentum ist.",
          ["Welches Interesse der Allgemeinheit steht dahinter?", "Wann wird die Last für den Eigentümer unzumutbar?"],
          "Der Denkmalschutz bewahrt Zeugnisse der Geschichte, die allen gehören und künftigen Generationen erhalten bleiben sollen; das ist ein berechtigtes Gemeinwohlinteresse und Ausdruck der Sozialbindung. Der Eigentümer darf das Haus weiter nutzen, muss aber bei Veränderungen Auflagen beachten und trägt oft höhere Kosten. Gerecht ist der Eingriff, solange die Last zumutbar bleibt; dafür gibt es Zuschüsse und Steuervorteile. Wird der Erhalt wirtschaftlich unzumutbar, muss ein Ausgleich gezahlt werden.",
          ["Nennt das Gemeinwohlinteresse", "Wägt die Last des Eigentümers ab", "Begründet ein Urteil mit Bezug zur Zumutbarkeit"],
        ),
      },
    },
  ], ["gg", "justiz-bayern", "bverfg", "curia", "baydschg", "blfd"]),
  ...place({ WWG: "7.3" }, [
    {
      id: "profil-handelstheorien",
      title: "Profil: Weitere Handelstheorien und Entwicklungstheorien",
      intro: "Warum exportiert Deutschland Maschinen und Bangladesch T-Shirts? Und warum holen manche Länder auf und andere nicht?",
      paragraphs: [
        "Die **Faktorproportionentheorie** nach Eli Heckscher und Bertil Ohlin erklärt Handel mit der Ausstattung an Produktionsfaktoren. Ein Land exportiert Güter, für die es den Faktor intensiv braucht, den es reichlich besitzt. Länder mit viel Kapital und gut ausgebildeten Fachkräften exportieren kapital- und wissensintensive Güter wie Maschinen; Länder mit vielen Arbeitskräften und niedrigen Löhnen exportieren arbeitsintensive Güter wie Textilien. Die **Produktlebenszyklustheorie** nach Raymond Vernon erklärt, warum sich das im Zeitablauf ändert. Neue Produkte entstehen in reichen, innovativen Ländern und werden zunächst von dort exportiert. Wird das Produkt ausgereift und standardisiert, wandert die Produktion in Länder mit niedrigeren Kosten. Beispiel: Fernseher wurden zuerst in Industrieländern entwickelt und gebaut, heute kommen die meisten aus Asien.",
        "**Entwicklungstheorien** fragen, warum manche Länder arm bleiben. **Modernisierungstheorien** sehen die Ursachen vor allem im Inneren: fehlendes Kapital, wenig Bildung, traditionelle Strukturen. Mit Investitionen, Bildung und Öffnung zum Weltmarkt könnten Länder schrittweise aufholen. **Dependenztheorien** sehen die Ursachen in der Abhängigkeit von Industrieländern: Wer nur Rohstoffe exportiert und verarbeitete Güter importiert, bleibt am unteren Ende der Wertschöpfung. Neuere Ansätze betonen **Institutionen**: Rechtssicherheit, Eigentumsrechte und wenig Korruption gelten als wichtige Voraussetzungen für Entwicklung.",
        "**Aktuelle Entwicklungen** verändern die Verflechtung: Unternehmen verteilen Lieferketten auf mehr Länder, um weniger abhängig zu sein, Zollkonflikte nehmen zu, und Gesetze in Deutschland und der EU verpflichten große Unternehmen, auf Menschenrechte und Umweltstandards in ihren Lieferketten zu achten; ihr Umfang ist politisch umstritten. Zugleich bauen Schwellenländer wie China und Indien eigene Hochtechnologiebranchen auf und rücken im Produktlebenszyklus nach vorn.",
      ],
      terms: [
        term("Faktorproportionentheorie", "Handelstheorie, nach der Länder Güter exportieren, die ihren reichlich vorhandenen Produktionsfaktor intensiv nutzen."),
        term("Produktlebenszyklustheorie", "Handelstheorie, nach der die Produktion eines Gutes mit zunehmender Reife in Länder mit niedrigeren Kosten wandert."),
        term("Dependenztheorie", "Entwicklungstheorie, die Armut vor allem mit der Abhängigkeit von Industrieländern erklärt."),
      ],
      visual: sequence(
        "Der Produktlebenszyklus im Außenhandel",
        "Einführung: Entwicklung und Produktion im innovativen Land",
        "Wachstum: Export in andere Industrieländer",
        "Reife: Produktion wandert in Länder mit niedrigeren Kosten",
        "Standardisierung: Das Ursprungsland importiert das Produkt",
      ),
      takeaway:
        "Die Faktorproportionentheorie erklärt Handel mit der Ausstattung an Produktionsfaktoren, die Produktlebenszyklustheorie mit der Reife eines Produkts. Modernisierungs- und Dependenztheorien erklären Entwicklung von innen bzw. aus Abhängigkeiten; neuere Ansätze betonen Institutionen.",
      quiz: check(
        "Warum exportiert ein Land mit vielen Arbeitskräften und niedrigen Löhnen nach der Faktorproportionentheorie vor allem Textilien?",
        "Weil Textilien arbeitsintensiv sind und das Land Arbeit reichlich besitzt",
        ["Weil Textilien dort erfunden wurden", "Weil Textilien keine Rohstoffe brauchen"],
        "Länder exportieren Güter, die ihren reichlich vorhandenen Faktor intensiv nutzen.",
      ),
      workshop: sort(
        "Welche Theorie erklärt es am besten?",
        "Ordne jede Beobachtung zu.",
        ["Faktorproportionentheorie", "Produktlebenszyklustheorie", "Dependenztheorie"],
        [
          ["Ein Land mit großen Ölvorkommen exportiert vor allem Rohöl und importiert Raffinerieprodukte.", 2, "Es bleibt am unteren Ende der Wertschöpfungskette."],
          ["Smartphones wurden zuerst in den USA entwickelt, heute werden die meisten in Asien montiert.", 1, "Ausgereifte Produkte wandern in Länder mit niedrigeren Kosten."],
          ["Kanada mit viel Ackerland exportiert Weizen.", 0, "Der reichlich vorhandene Faktor Boden wird intensiv genutzt."],
          ["Deutschland mit vielen Ingenieuren exportiert Spezialmaschinen.", 0, "Wissen und Kapital sind reichlich vorhanden."],
          ["Ein afrikanisches Land exportiert Kakaobohnen, während die Schokolade in Europa hergestellt wird.", 2, "Die Verarbeitung und der Gewinn bleiben im Ausland."],
        ],
        "Jede Theorie beleuchtet einen anderen Ausschnitt der Wirklichkeit.",
      ),
      casework: file(
        "Kakao und Schokolade",
        "Ein westafrikanisches Land produziert einen großen Teil des weltweiten Kakaos. Die Bohnen werden roh exportiert; Schokolade wird vor allem in Europa hergestellt und verkauft. Die Regierung erwägt, eigene Schokoladenfabriken zu fördern.",
        [
          decide(
            "Wie erklärt die Dependenztheorie die Lage?",
            "Das Land bleibt abhängig, weil es nur Rohstoffe liefert und die Wertschöpfung im Ausland stattfindet.",
            "Das Land ist arm, weil es zu viel Schokolade herstellt.",
            "Rohstoffexport ohne Verarbeitung hält Länder am unteren Ende der Wertschöpfung.",
          ),
          decide(
            "Welche Voraussetzung betonen institutionelle Ansätze für eigene Fabriken?",
            "Rechtssicherheit und verlässliche Eigentumsrechte, damit Investoren Vertrauen haben",
            "Möglichst hohe Exportzölle auf alle Waren",
            "Investitionen brauchen verlässliche Regeln.",
          ),
        ],
        "Entwicklung braucht Wertschöpfung im Land und verlässliche Institutionen; Theorien helfen, die Ursachen zu ordnen.",
      ),
      tasks: {
        1: write(
          "Erkläre die Produktlebenszyklustheorie am Beispiel eines Produkts deiner Wahl.",
          ["Wo entstand das Produkt?", "Wohin wanderte die Produktion, als es ausgereift war?"],
          "Flachbildfernseher wurden zunächst in Industrieländern mit hohem Forschungsaufwand entwickelt und gebaut und von dort exportiert. Als die Technik ausgereift und standardisiert war, kam es auf niedrige Kosten an; die Produktion wanderte nach Asien. Heute importieren die Länder, in denen die Geräte erfunden wurden, die meisten Fernseher.",
          ["Wählt ein passendes Produkt", "Beschreibt die Phasen", "Erklärt die Verlagerung mit Kosten und Standardisierung"],
        ),
        2: write(
          "Vergleiche Modernisierungs- und Dependenztheorie und beurteile, welche Strategie ein rohstoffreiches Entwicklungsland verfolgen sollte.",
          ["Wo sieht jede Theorie die Ursache der Armut?", "Welche Maßnahmen folgen daraus?"],
          "Die Modernisierungstheorie sieht die Ursachen im Land selbst und empfiehlt Investitionen, Bildung und Öffnung zum Weltmarkt. Die Dependenztheorie sieht die Ursache in der Abhängigkeit von Industrieländern und empfiehlt, eigene Verarbeitung aufzubauen und Abhängigkeiten zu verringern. Ich halte eine Verbindung für sinnvoll: in Bildung und verlässliche Institutionen investieren und schrittweise Rohstoffe im Land verarbeiten, ohne sich vom Weltmarkt abzuschotten.",
          ["Stellt beide Theorien zutreffend dar", "Leitet Strategien ab", "Begründet eine eigene Empfehlung"],
        ),
      },
    },
  ], ["worldbank", "bmz", "wto"]),
  ...place({ WWG: "7.4" }, [
    {
      id: "profil-portfolio",
      title: "Profil: Portfoliotheorie, Wertpapieranalyse und Ratingagenturen",
      intro: "Warum ist „nicht alle Eier in einen Korb legen“ mehr als eine Bauernweisheit?",
      paragraphs: [
        "Die **Portfoliotheorie** von Harry Markowitz zeigt, wie man Rendite und Risiko eines Depots gemeinsam betrachtet. Das Risiko misst man an der **Schwankung** der Renditen. Mischt man Anlagen, deren Kurse sich nicht völlig gleich entwickeln, gleichen sich Verluste und Gewinne teilweise aus: Die Schwankung des Depots ist kleiner als der Durchschnitt der Einzelschwankungen. Das ist die **Diversifikation**. Beispiel: Ein Aktienfonds erwartet 7 % Rendite bei 18 % Schwankung, ein Anleihefonds 3 % bei 6 %. Bei unabhängigen Kursen hat eine Mischung aus 10 % Aktien und 90 % Anleihen eine erwartete Rendite von 3,4 % und eine Schwankung von nur rund 5,7 %, also weniger als der Anleihefonds allein. Wer breit streut, beseitigt das Risiko einzelner Unternehmen; das Risiko des ganzen Marktes bleibt.",
        "Die **Wertpapieranalyse** soll helfen, Kurse einzuschätzen. Die **Fundamentalanalyse** untersucht Zahlen des Unternehmens wie Umsatz, Gewinn und Verschuldung sowie Kennzahlen wie das **Kurs-Gewinn-Verhältnis** (KGV): Kurs geteilt durch Gewinn je Aktie. Eine Aktie zu 60 € mit 4 € Gewinn je Aktie hat ein KGV von 15. Die **technische Analyse** versucht, aus vergangenen Kursverläufen auf künftige zu schließen; ihre Treffsicherheit ist umstritten. Viele Studien zeigen, dass es auch Profis selten dauerhaft gelingt, den Markt zu schlagen.",
        "**Ratingagenturen** wie Standard & Poor's, Moody's und Fitch bewerten die **Bonität** von Staaten und Unternehmen, also die Fähigkeit, Schulden zurückzuzahlen. Die beste Note ist AAA; Anleihen unterhalb einer bestimmten Stufe gelten als spekulativ. Ein schlechteres Rating erhöht die Zinsen, die ein Schuldner zahlen muss. Kritik: Die Agenturen werden oft von denen bezahlt, die sie bewerten, und sie hatten vor der Finanzkrise 2007/08 vielen riskanten Wertpapieren Bestnoten gegeben. Seitdem werden sie in der EU von der Wertpapieraufsicht ESMA beaufsichtigt.",
      ],
      terms: [
        term("Diversifikation", "Streuung des Vermögens auf Anlagen, die sich nicht völlig gleich entwickeln, um das Risiko zu senken."),
        term("Kurs-Gewinn-Verhältnis", "Aktienkurs geteilt durch den Gewinn je Aktie; zeigt, wie viele Jahresgewinne der Kurs entspricht."),
        term("Rating", "Bewertung der Bonität eines Schuldners durch eine Ratingagentur, etwa von AAA bis D."),
      ],
      visual: compare(
        "Drei Werkzeuge der Anleger",
        "Portfoliotheorie: Risiko durch Streuung senken",
        "Fundamentalanalyse: Unternehmenszahlen und Kennzahlen wie das KGV",
        "Technische Analyse: Muster in Kursverläufen, umstritten",
        "Rating: Bonität von Schuldnern, beeinflusst die Zinsen",
      ),
      takeaway:
        "Diversifikation senkt das Risiko eines Depots, solange die Anlagen nicht völlig gleich schwanken. Fundamentalanalyse nutzt Kennzahlen wie das KGV; technische Analyse ist umstritten. Ratingagenturen bewerten die Bonität, stehen aber wegen Interessenkonflikten in der Kritik.",
      quiz: check(
        "Eine Aktie kostet 90 €, der Gewinn je Aktie beträgt 6 €. Wie hoch ist das KGV?",
        "15",
        ["540", "6,67"],
        "KGV = Kurs : Gewinn je Aktie = 90 : 6 = 15.",
      ),
      workshop: sort(
        "Senkt das Risiko oder nicht?",
        "Ordne jede Entscheidung zu.",
        ["Senkt das Risiko durch Streuung", "Senkt das Risiko kaum"],
        [
          ["Ein Anleger verteilt sein Geld auf einen weltweiten Aktienfonds und Anleihen.", 0, "Verschiedene Anlageklassen schwanken unterschiedlich."],
          ["Eine Anlegerin kauft Aktien von fünf Autoherstellern.", 1, "Die Kurse einer Branche schwanken stark gemeinsam."],
          ["Ein Sparer verteilt sein Geld auf Unternehmen aus vielen Branchen und Ländern.", 0, "Einzelrisiken gleichen sich aus."],
          ["Ein Anleger investiert alles in die Aktie seines Arbeitgebers.", 1, "Bei einer Krise verliert er Job und Ersparnis zugleich."],
        ],
        "Streuung wirkt nur, wenn die Anlagen sich nicht im Gleichschritt bewegen.",
      ),
      casework: file(
        "Herabgestuft",
        "Eine Ratingagentur stuft die Anleihen eines Staates von A auf BBB herab. Der Staat muss demnächst neue Anleihen ausgeben, um alte Schulden zu bezahlen.",
        [
          decide(
            "Was ist für die neuen Anleihen zu erwarten?",
            "Der Staat muss höhere Zinsen bieten, weil Anleger mehr Risiko sehen.",
            "Die Zinsen sinken, weil BBB mehr Buchstaben hat.",
            "Ein schlechteres Rating bedeutet höheres Ausfallrisiko; Anleger verlangen dafür Ausgleich.",
          ),
          decide(
            "Welche Kritik an Ratingagenturen ist berechtigt?",
            "Ihre Bewertungen waren vor der Finanzkrise teils zu gut, und sie werden oft von den Bewerteten bezahlt.",
            "Sie dürfen keine Staaten bewerten.",
            "Interessenkonflikte und Fehleinschätzungen haben das Vertrauen beschädigt.",
          ),
        ],
        "Ratings beeinflussen Zinsen und damit Staatshaushalte. Deshalb sind ihre Unabhängigkeit und Aufsicht so wichtig.",
      ),
      tasks: {
        1: write(
          "Erkläre den Diversifikationseffekt am Beispiel aus der Erklärung.",
          ["Wie hoch sind die Schwankungen der beiden Fonds?", "Warum ist die Mischung weniger riskant als der Anleihefonds allein?"],
          "Der Aktienfonds schwankt mit 18 %, der Anleihefonds mit 6 %. Mischt man 10 % Aktien mit 90 % Anleihen und entwickeln sich beide unabhängig, gleichen sich Verluste des einen und Gewinne des anderen teilweise aus. Die Schwankung sinkt auf rund 5,7 %, weniger als beim Anleihefonds allein, obwohl die erwartete Rendite auf 3,4 % steigt. Das ist der Diversifikationseffekt.",
          ["Nennt die Ausgangswerte", "Erklärt den Ausgleich von Schwankungen", "Zieht die richtige Schlussfolgerung"],
        ),
        2: write(
          "Beurteile die Bedeutung von Ratingagenturen für Staaten und Anleger und schlage eine Verbesserung vor.",
          ["Welche Information liefern Ratings?", "Welche Interessenkonflikte gibt es?"],
          "Ratings geben Anlegern eine schnelle Einschätzung der Bonität und senken Informationskosten. Für Staaten und Unternehmen bestimmen sie mit, wie viel Zinsen sie zahlen. Weil die Agenturen oft von den Bewerteten bezahlt werden, besteht ein Interessenkonflikt, und vor der Finanzkrise lagen sie bei vielen Wertpapieren falsch. Ich schlage vor, dass Anleger sich nicht allein auf Ratings verlassen und die Aufsicht die Methoden der Agenturen offenlegt und prüft.",
          ["Beschreibt Nutzen", "Benennt Interessenkonflikte", "Begründet einen Verbesserungsvorschlag"],
        ),
      },
      lab: "portfolio",
    },
  ], ["esma", "bafin", "boerse"]),
  ...place({ WWG: "7.5" }, [
    {
      id: "profil-institutionen-experimente",
      title: "Profil: Interessengruppen, Institutionen und Wohlstand, Experimente",
      intro: "Warum ist ein Land reich und das Nachbarland arm, obwohl Klima und Bodenschätze ähnlich sind?",
      paragraphs: [
        "**Interessengruppen** wie Unternehmens- und Arbeitgeberverbände, Gewerkschaften oder Berufsverbände sowie **Nichtregierungsorganisationen** (NGOs) wie Umwelt- oder Verbraucherorganisationen wirken auf Institutionen ein. Sie liefern Fachwissen, organisieren Kampagnen, ziehen vor Gericht und sprechen mit Abgeordneten und Ministerien (**Lobbyismus**). Das kann Entscheidungen besser machen, birgt aber die Gefahr, dass gut organisierte Gruppen Regeln zu ihren Gunsten durchsetzen. Seit 2022 müssen sich Interessenvertreter, die beim Bundestag und bei der Bundesregierung Einfluss nehmen, im **Lobbyregister** eintragen.",
        "Externe Institutionen sind eine Grundlage für **Wohlstand und Wachstum**. Die Ökonomen Daron Acemoglu, Simon Johnson und James Robinson erhielten 2024 den Wirtschaftsnobelpreis für Studien dazu, wie Institutionen entstehen und den Wohlstand beeinflussen. Sie unterscheiden **inklusive Institutionen**, die Eigentum schützen, Wettbewerb und Teilhabe ermöglichen, von **extraktiven Institutionen**, die einer kleinen Elite erlauben, sich auf Kosten der Mehrheit zu bereichern. Beispiel: Nord- und Südkorea hatten 1945 ähnliche Voraussetzungen; unter sehr unterschiedlichen Institutionen entwickelte sich der Süden zu einem reichen Industrieland, während der Norden arm blieb.",
        "**Spieltheoretische Experimente** prüfen, wie Menschen tatsächlich entscheiden. Im **Ultimatumspiel** teilt Spieler A einen Betrag, Spieler B kann annehmen oder ablehnen; lehnt er ab, bekommen beide nichts. Nach dem Modell des rein eigennützigen Menschen müsste B jeden Betrag über null annehmen. In Experimenten lehnen viele Menschen aber sehr niedrige Angebote ab, und die meisten Angebote liegen deutlich darüber. Im **Öffentliches-Gut-Spiel** zahlen Teilnehmer in einen gemeinsamen Topf, der vermehrt und gleichmäßig verteilt wird. Die Beiträge sinken über mehrere Runden meist, weil Trittbrettfahrer die Kooperativen enttäuschen. Dürfen Teilnehmer Trittbrettfahrer bestrafen, bleibt die Kooperation oft hoch: ein Hinweis, warum Sanktionen als Institution wichtig sind.",
      ],
      terms: [
        term("Lobbyismus", "Versuch von Interessengruppen, politische Entscheidungen durch Information und Kontakte zu beeinflussen."),
        term("Inklusive Institutionen", "Regeln, die Eigentum schützen und breiten Teilen der Bevölkerung Teilhabe an Wirtschaft und Politik ermöglichen."),
        term("Ultimatumspiel", "Experiment, in dem einer einen Betrag aufteilt und der andere annehmen oder ablehnen kann; bei Ablehnung erhalten beide nichts."),
      ],
      visual: compare(
        "Was Wohlstand fördert und was ihn hemmt",
        "Inklusiv: sichere Eigentumsrechte, unabhängige Gerichte, freier Marktzutritt",
        "Inklusiv: breite politische Teilhabe, Kontrolle der Macht",
        "Extraktiv: Enteignung durch Eliten, Korruption, Monopole der Mächtigen",
        "Extraktiv: wenige entscheiden, die Mehrheit trägt die Lasten",
      ),
      takeaway:
        "Interessengruppen und NGOs beeinflussen Institutionen; Transparenz wie das Lobbyregister soll Einfluss sichtbar machen. Inklusive Institutionen fördern Wohlstand, extraktive hemmen ihn. Experimente zeigen, dass Fairness und Sanktionen Kooperation stützen.",
      quiz: check(
        "Was zeigen Ultimatumspiele in Experimenten typischerweise?",
        "Viele lehnen sehr niedrige Angebote ab, obwohl sie dadurch auf Geld verzichten.",
        ["Alle nehmen jedes Angebot an, weil mehr Geld immer besser ist.", "Alle teilen immer exakt halb und halb."],
        "Fairnessvorstellungen beeinflussen Entscheidungen; das Modell des rein eigennützigen Menschen greift zu kurz.",
      ),
      workshop: sort(
        "Inklusiv oder extraktiv?",
        "Ordne jede Institution zu.",
        ["Inklusiv", "Extraktiv"],
        [
          ["Jeder kann ein Unternehmen gründen, ohne Beziehungen zur Regierung zu brauchen.", 0, "Offener Marktzutritt für alle."],
          ["Nur Freunde des Präsidenten erhalten Lizenzen für den Bergbau.", 1, "Eine Elite eignet sich Einnahmen an."],
          ["Unabhängige Gerichte schützen Eigentum auch gegen den Staat.", 0, "Sicherheit für Investitionen."],
          ["Bauern müssen ihre Ernte zu staatlich festgesetzten Niedrigpreisen abgeben.", 1, "Erträge fließen an die Herrschenden."],
          ["Regelmäßige freie Wahlen kontrollieren die Regierung.", 0, "Breite politische Teilhabe."],
        ],
        "Inklusive Institutionen setzen Anreize zu investieren und zu arbeiten, extraktive nehmen sie.",
      ),
      casework: file(
        "Das Klassenexperiment",
        "Eine Klasse spielt ein Öffentliches-Gut-Spiel über zehn Runden. In jeder Runde kann jeder bis zu 10 Punkte in einen Topf legen; der Topf wird verdoppelt und gleichmäßig verteilt. In den ersten Runden zahlen viele etwa die Hälfte ein, später immer weniger.",
        [
          decide(
            "Warum sinken die Beiträge über die Runden?",
            "Kooperative fühlen sich von Trittbrettfahrern ausgenutzt und zahlen weniger.",
            "Weil der Topf in späteren Runden kleiner verdoppelt wird.",
            "Enttäuschte Erwartungen lassen die Kooperation zerfallen.",
          ),
          decide(
            "Was ändert sich vermutlich, wenn die Klasse Trittbrettfahrer mit Punktabzug bestrafen darf?",
            "Die Beiträge bleiben höher, weil Trittbrettfahren nun etwas kostet.",
            "Nichts, weil Strafen Menschen nicht beeinflussen.",
            "Sanktionen verändern die Auszahlungen und stützen Kooperation.",
          ),
        ],
        "Das Experiment zeigt im Kleinen, warum Gesellschaften Institutionen mit Sanktionen entwickeln.",
      ),
      tasks: {
        1: write(
          "Erkläre den Unterschied zwischen inklusiven und extraktiven Institutionen am Beispiel von Nord- und Südkorea.",
          ["Welche Rechte haben Bürger und Unternehmen jeweils?", "Wie wirkt das auf Investitionen und Arbeit?"],
          "Südkorea entwickelte Institutionen, die Eigentum schützen und Unternehmensgründungen ermöglichen; später kamen freie Wahlen hinzu. Menschen hatten Anreize, zu investieren und zu lernen; das Land wurde reich. In Nordkorea bestimmt eine kleine Führung über Wirtschaft und Eigentum, Erträge fließen an die Elite. Die Anreize zu investieren fehlen, und das Land blieb arm. Bei ähnlichen Voraussetzungen erklären die Institutionen den Unterschied.",
          ["Beschreibt inklusive Institutionen im Süden", "Beschreibt extraktive Institutionen im Norden", "Verknüpft sie mit Anreizen und Wohlstand"],
        ),
        2: write(
          "Recherchiere im Lobbyregister des Bundestages einen Eintrag einer Interessengruppe oder NGO zu einem wirtschaftspolitischen Thema. Beurteile, ob ihr Einfluss auf Institutionen die Demokratie bereichert oder gefährdet.",
          ["Welche Ziele und Mittel nennt der Eintrag?", "Welche Gruppen sind schwächer organisiert?"],
          "Ein Verband von Windenergieunternehmen nennt im Lobbyregister das Ziel, Genehmigungsverfahren zu beschleunigen, und gibt seine Ausgaben für Interessenvertretung an. Er liefert Fachwissen über Technik und Verfahren, das der Politik nützt. Gefährlich wird Einfluss, wenn gut finanzierte Gruppen gehört werden, schwach organisierte wie Anwohner aber nicht. Ich halte Lobbyismus für einen legitimen Teil der Demokratie, solange er transparent ist und die Politik alle Seiten anhört; das Lobbyregister ist dafür ein wichtiger Schritt.",
          ["Gibt einen recherchierten Eintrag mit Quelle wieder", "Wägt Nutzen und Gefahren ab", "Begründet ein Urteil"],
        ),
      },
    },
  ], ["lobbyregister", "nobel-2024"]),
  ...place({ WWG: "7.6" }, [
    {
      id: "profil-globale-herausforderungen",
      title: "Profil: Klimawandel, Ressourcen und Zukunftsforschung",
      intro: "Die Erde erwärmt sich, Rohstoffe werden knapp. Was kann die Ökonomie dazu beitragen?",
      paragraphs: [
        "Der **Klimawandel** ist ökonomisch betrachtet ein gewaltiger **negativer externer Effekt**: Wer Treibhausgase ausstößt, trägt die Folgekosten kaum selbst. Zugleich ist ein stabiles Klima ein **globales öffentliches Gut**: Niemand kann von ihm ausgeschlossen werden, und jedes Land profitiert vom Klimaschutz der anderen. Daraus entsteht ein Trittbrettfahrerproblem zwischen Staaten. Im Pariser Abkommen von 2015 haben sich die Staaten verpflichtet, die Erderwärmung deutlich unter 2 Grad zu halten und Anstrengungen für 1,5 Grad zu unternehmen; jedes Land legt seine Beiträge selbst fest. Instrumente wie CO₂-Preise, Emissionshandel und Ausgleichsabgaben an Grenzen sollen die Kosten einpreisen.",
        "**Ressourcenverknappung** betrifft Wasser, fruchtbaren Boden, Metalle wie Lithium und Kupfer oder seltene Erden. Knappheit zeigt sich in steigenden Preisen, die Anreize zum Sparen, zum Recycling und zur Suche nach Ersatz setzen. Die **Kreislaufwirtschaft** will Rohstoffe möglichst lange nutzen: Produkte reparieren, wiederverwenden und Materialien zurückgewinnen. Wo Rohstoffe nur in wenigen Ländern vorkommen, entstehen Abhängigkeiten, die zu politischen Konflikten führen können.",
        "Die **Zukunftsforschung** untersucht mögliche Entwicklungen mit wissenschaftlichen Methoden. Sie beschreibt **Megatrends** wie Digitalisierung, demografischen Wandel, Urbanisierung und Klimawandel, nutzt Szenarien und Expertenbefragungen (etwa die Delphi-Methode, bei der Fachleute in mehreren Runden ihre Einschätzungen abgleichen) und rechnet mit **Wildcards**, also seltenen Ereignissen mit großer Wirkung wie einer Pandemie. Beispiel: Eine Delphi-Befragung fragt 40 Fachleute, wann E-Lkw im Fernverkehr günstiger sind als Diesel-Lkw; nach drei Runden nähern sich ihre Schätzungen an, bleiben aber eine Spanne, keine sichere Vorhersage.",
      ],
      terms: [
        term("Globales öffentliches Gut", "Gut, von dem weltweit niemand ausgeschlossen werden kann und das alle zugleich nutzen, etwa ein stabiles Klima."),
        term("Kreislaufwirtschaft", "Wirtschaftsweise, die Produkte und Materialien möglichst lange nutzt und Abfälle als Rohstoffe zurückgewinnt."),
        term("Wildcard", "Seltenes, schwer vorhersehbares Ereignis mit großer Wirkung, das die Zukunftsforschung mitbedenkt."),
      ],
      visual: sequence(
        "Vom Problem zur Lösung beim Klimaschutz",
        "Emissionen schaden allen, kosten den Verursacher wenig",
        "Jedes Land hofft auf den Klimaschutz der anderen",
        "Abkommen setzen gemeinsame Ziele",
        "CO₂-Preise rechnen die Kosten den Verursachern zu",
        "Investitionen in klimafreundliche Technik lohnen sich",
      ),
      takeaway:
        "Der Klimawandel ist ein globaler externer Effekt, ein stabiles Klima ein globales öffentliches Gut; Abkommen und CO₂-Preise sollen das Trittbrettfahrerproblem lösen. Ressourcenknappheit zeigt sich in Preisen und fördert Kreislaufwirtschaft. Zukunftsforschung arbeitet mit Megatrends, Szenarien, Expertenbefragungen und Wildcards.",
      quiz: check(
        "Warum ist Klimaschutz zwischen Staaten so schwer zu erreichen?",
        "Ein stabiles Klima ist ein globales öffentliches Gut: Jedes Land profitiert vom Klimaschutz der anderen, auch ohne selbst zu zahlen.",
        ["Weil Klimaschutz für kein Land einen Nutzen hat", "Weil CO₂ ein privates Gut ist, das man kaufen kann"],
        "Das Trittbrettfahrerproblem besteht auch zwischen Staaten.",
      ),
      workshop: sort(
        "Welche Antwort auf welche Herausforderung?",
        "Ordne jede Maßnahme der Herausforderung zu, gegen die sie vor allem wirkt.",
        ["Klimawandel", "Ressourcenverknappung"],
        [
          ["Ein Preis für jede ausgestoßene Tonne CO₂", 0, "Verursacher zahlen für Treibhausgase."],
          ["Ein Recht auf Reparatur für Elektrogeräte", 1, "Produkte werden länger genutzt, Rohstoffe gespart."],
          ["Rückgewinnung von Lithium aus alten Batterien", 1, "Kreislaufwirtschaft bei knappen Metallen."],
          ["Ausbau von Wind- und Solarenergie", 0, "Strom ohne fossile Brennstoffe."],
          ["Wasserpreise, die mit dem Verbrauch steigen", 1, "Preise setzen Anreize zum Sparen eines knappen Guts."],
        ],
        "Viele Maßnahmen wirken auf beide Herausforderungen; die Zuordnung zeigt den Schwerpunkt.",
      ),
      casework: file(
        "Die Delphi-Runde",
        "Ein Forschungsinstitut befragt 40 Fachleute in drei Runden, ab wann Elektro-Lkw im Fernverkehr günstiger sind als Diesel-Lkw. In der ersten Runde reichen die Schätzungen von 2028 bis 2045, nach der dritten Runde von 2030 bis 2036.",
        [
          decide(
            "Was ist das Ziel der mehreren Runden?",
            "Die Fachleute sehen die Einschätzungen der anderen und können ihre eigene begründet anpassen.",
            "Die Fachleute sollen sich auf eine Jahreszahl einigen, die dann sicher eintritt.",
            "Die Delphi-Methode bündelt Expertenwissen, ohne Sicherheit zu versprechen.",
          ),
          decide(
            "Wie sollte ein Unternehmen das Ergebnis nutzen?",
            "Als Spanne für die Planung, mit Szenarien für frühe und späte Entwicklung",
            "Als feste Vorhersage, auf die es alle Investitionen ausrichtet",
            "Zukunftsforschung liefert Spannen und Szenarien, keine Gewissheiten.",
          ),
        ],
        "Zukunftsforschung macht Unsicherheit handhabbar. Wer plant, rechnet mit Spannen und bedenkt auch Wildcards.",
      ),
      tasks: {
        1: write(
          "Erkläre, warum der Klimawandel aus ökonomischer Sicht sowohl ein externer Effekt als auch ein Problem öffentlicher Güter ist.",
          ["Wer trägt die Kosten von Emissionen?", "Kann man ein Land vom stabilen Klima ausschließen?"],
          "Wer Treibhausgase ausstößt, trägt die Folgekosten wie Dürren und Überschwemmungen kaum selbst; sie treffen andere Länder und künftige Generationen. Das ist ein negativer externer Effekt. Ein stabiles Klima nützt allen gleichzeitig, und niemand kann davon ausgeschlossen werden; es ist ein globales öffentliches Gut. Deshalb hofft jedes Land, dass die anderen die Kosten des Klimaschutzes tragen.",
          ["Erklärt den externen Effekt", "Erklärt das öffentliche Gut", "Verknüpft beides mit dem Trittbrettfahrerproblem"],
        ),
        2: write(
          "Beurteile, ob eine CO₂-Ausgleichsabgabe an den EU-Grenzen auf Importe aus Ländern ohne vergleichbaren CO₂-Preis ein geeignetes Mittel gegen das Trittbrettfahrerproblem ist.",
          ["Welchen Anreiz setzt die Abgabe für andere Länder?", "Welche Nebenwirkungen auf Handel und Beziehungen sind möglich?"],
          "Die Abgabe verhindert, dass Produktion in Länder ohne CO₂-Preis abwandert, und schützt so den Klimaschutz in der EU. Sie setzt anderen Ländern einen Anreiz, selbst CO₂-Preise einzuführen, weil ihre Exporteure sonst zahlen. Allerdings kann sie als Protektionismus empfunden werden und Gegenmaßnahmen auslösen; ärmere Länder werden besonders belastet. Ich halte sie für geeignet, wenn die Einnahmen auch Klimaschutz in ärmeren Ländern unterstützen.",
          ["Erklärt die Anreizwirkung", "Nennt Nebenwirkungen", "Begründet ein Urteil"],
        ),
      },
    },
  ], ["uba-klima", "dehst", "uba-kosten"]),
];
