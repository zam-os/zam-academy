import { check, compare, decide, file, place, sequence, sort, term, write } from "./lesson-parts";

/** WWG LB 2 and LB 2 of the other plan: the same competences and contents, word for word. */
export const LAW = place(
  { WWG: "2", andere: "2" },
  [
    {
      id: "recht-gerechtigkeit",
      title: "Wozu Recht? Funktionen des Rechts und Gerechtigkeit",
      intro: "Recht soll Frieden stiften, Schwache schützen und gerecht sein. Gelingt das immer gleichzeitig?",
      paragraphs: [
        "Das Recht erfüllt mehrere **Funktionen**. Die **Ordnungsfunktion**: Klare Regeln machen das Verhalten anderer berechenbar, etwa im Straßenverkehr oder bei Verträgen. Die **Friedensfunktion**: Konflikte werden vor Gericht statt mit Gewalt gelöst; der Staat besitzt das Gewaltmonopol. Die **Schutzfunktion**: Das Recht schützt Schwächere, zum Beispiel Minderjährige, Mieter, Verbraucher oder Beschäftigte. Die **Freiheitssicherungsfunktion**: Grundrechte begrenzen die Macht des Staates. Die **Gestaltungsfunktion**: Mit Gesetzen steuert der Staat gesellschaftliche Entwicklungen, etwa beim Klimaschutz.",
        "Recht soll **gerecht** sein, doch Gerechtigkeit hat mehrere Seiten. Schon Aristoteles unterschied die **ausgleichende Gerechtigkeit**, nach der Leistung und Gegenleistung gleich viel wert sein sollen, etwa beim Kauf oder beim Schadensersatz, von der **austeilenden Gerechtigkeit**, nach der Güter und Lasten nach einem Maßstab verteilt werden. Solche Maßstäbe sind **Leistungsgerechtigkeit** (wer mehr leistet, bekommt mehr), **Bedarfsgerechtigkeit** (wer mehr braucht, bekommt mehr) und **Chancengerechtigkeit** (alle haben vergleichbare Startbedingungen).",
        "Oft muss das Recht gegensätzliche Interessen **ausgleichen**. Beispiel: Ein Vermieter will seine Wohnung teurer vermieten, die Mieterin will bleiben und nicht mehr zahlen. Das Mietrecht erlaubt Mieterhöhungen, begrenzt sie aber, und es schützt Mieter vor grundloser Kündigung. Beide Seiten bekommen nicht alles, was sie wollen; das Recht sucht einen Ausgleich, den beide als fair hinnehmen können. Ob eine Regelung gerecht ist, beurteilt man deshalb daran, welche Interessen sie wie gewichtet und welche Funktion sie erfüllt.",
      ],
      terms: [
        term("Friedensfunktion", "Das Recht ersetzt Selbsthilfe und Gewalt durch geregelte Verfahren vor Gericht."),
        term("Ausgleichende Gerechtigkeit", "Leistung und Gegenleistung sollen gleichwertig sein, etwa beim Tausch oder beim Schadensersatz."),
        term("Austeilende Gerechtigkeit", "Güter und Lasten werden nach einem Maßstab wie Leistung oder Bedarf verteilt."),
      ],
      visual: compare(
        "Fünf Funktionen des Rechts",
        "Ordnung: Verhalten wird berechenbar",
        "Frieden: Gericht statt Gewalt",
        "Schutz: Schwächere werden geschützt",
        "Freiheit: Grundrechte begrenzen den Staat",
        "Gestaltung: Gesetze steuern Entwicklungen",
      ),
      takeaway:
        "Recht ordnet, befriedet, schützt, sichert Freiheit und gestaltet. Gerechtigkeit kann ausgleichend oder austeilend sein und sich an Leistung, Bedarf oder Chancen orientieren. Das Recht sucht einen Ausgleich gegensätzlicher Interessen.",
      quiz: check(
        "Ein Gesetz verbietet, dass Jugendliche unter 16 Jahren in Gaststätten ohne Begleitung Alkohol kaufen. Welche Funktion des Rechts steht im Vordergrund?",
        "Die Schutzfunktion",
        ["Die Gestaltungsfunktion für die Gastronomie", "Die ausgleichende Gerechtigkeit beim Kauf"],
        "Das Gesetz schützt Jugendliche vor Gefahren, die sie selbst noch nicht sicher einschätzen.",
      ),
      workshop: sort(
        "Welche Gerechtigkeit?",
        "Ordne jede Regelung dem Maßstab zu, der im Vordergrund steht.",
        ["Leistungsgerechtigkeit", "Bedarfsgerechtigkeit", "Chancengerechtigkeit"],
        [
          ["Wer länger in die Rentenversicherung eingezahlt hat, bekommt eine höhere Rente.", 0, "Die Leistung richtet sich nach den eingezahlten Beiträgen."],
          ["Familien mit mehr Kindern erhalten mehr Kindergeld.", 1, "Der Bedarf steigt mit der Zahl der Kinder."],
          ["BAföG ermöglicht ein Studium unabhängig vom Einkommen der Eltern.", 2, "Gleiche Startbedingungen für alle."],
          ["Eine Verkäuferin mit höherem Umsatz erhält eine höhere Provision.", 0, "Mehr Leistung, mehr Lohn."],
          ["Menschen ohne Einkommen erhalten eine Grundsicherung.", 1, "Das Existenzminimum wird nach Bedarf gesichert."],
          ["Kostenlose Kitaplätze sollen allen Kindern gute Bildung ermöglichen.", 2, "Herkunft soll weniger über Chancen entscheiden."],
        ],
        "Die drei Maßstäbe widersprechen sich teilweise. Eine gute Regelung macht offen, welchen sie bevorzugt.",
      ),
      casework: file(
        "Die Mieterhöhung",
        "Herr Ates vermietet eine Wohnung in einer Großstadt. Er möchte die Miete deutlich erhöhen, weil Nachbarwohnungen teurer vermietet werden. Die Mieterin, eine Krankenpflegerin, wohnt seit zwölf Jahren dort und könnte sich eine viel höhere Miete nicht leisten.",
        [
          decide(
            "Welche Interessen stehen sich gegenüber?",
            "Das Interesse des Eigentümers an Erträgen und das Interesse der Mieterin an ihrer Wohnung",
            "Nur das Interesse des Staates an Steuereinnahmen",
            "Das Mietrecht muss Eigentum und Wohnbedürfnis gegeneinander abwägen.",
          ),
          decide(
            "Wie löst das Mietrecht den Konflikt grundsätzlich?",
            "Es erlaubt Mieterhöhungen, begrenzt aber Höhe und Tempo.",
            "Es verbietet jede Mieterhöhung für immer.",
            "Ein Ausgleich: Der Eigentümer erhält mehr, die Mieterin wird vor plötzlicher Überforderung geschützt.",
          ),
        ],
        "Recht schafft hier keinen Sieger, sondern einen Ausgleich, der die Schutzfunktion mit dem Eigentumsrecht verbindet.",
      ),
      tasks: {
        1: write(
          "Erkläre drei Funktionen des Rechts jeweils an einem Beispiel aus deinem Alltag.",
          ["Wo macht dir das Recht das Verhalten anderer berechenbar?", "Wo schützt es dich?"],
          "Ordnungsfunktion: Weil im Straßenverkehr rechts vor links gilt, weiß ich an Kreuzungen, wer fahren darf. Schutzfunktion: Als Minderjähriger kann ich keine teuren Verträge ohne meine Eltern wirksam schließen. Friedensfunktion: Wenn ein Händler mein defektes Handy nicht repariert, kann ich vor Gericht klagen, statt mich selbst zu wehren.",
          ["Nennt drei Funktionen", "Ordnet jeder ein passendes Beispiel zu", "Erklärt die Wirkung"],
        ),
        2: write(
          "Beurteile die Mietpreisbremse, nach der die Miete bei Neuvermietung in angespannten Wohnungsmärkten die ortsübliche Vergleichsmiete nur begrenzt übersteigen darf, im Hinblick auf Funktionen des Rechts und Gerechtigkeit.",
          ["Wen schützt die Regelung, wessen Freiheit begrenzt sie?", "Welcher Gerechtigkeitsmaßstab steht dahinter?"],
          "Die Mietpreisbremse erfüllt die Schutzfunktion: Wohnungssuchende werden vor sehr hohen Mieten geschützt. Sie gestaltet den Wohnungsmarkt und orientiert sich an Bedarfsgerechtigkeit, weil Wohnen ein Grundbedürfnis ist. Zugleich begrenzt sie die Freiheit der Eigentümer und kann den Anreiz senken, neue Wohnungen zu bauen. Ein gerechter Interessenausgleich gelingt nur, wenn zugleich mehr gebaut wird; als befristetes Mittel halte ich sie für vertretbar.",
          ["Ordnet Funktionen des Rechts zu", "Nennt den Gerechtigkeitsmaßstab", "Wägt die Interessen ab und urteilt"],
        ),
      },
    },
    {
      id: "rechtsstaat",
      sourceIds: ["bverfg"],
      title: "Der Rechtsstaat und seine Prinzipien",
      intro: "Die Stadt verweigert dir eine Genehmigung. Was kannst du tun, und warum muss sich auch der Staat an Regeln halten?",
      paragraphs: [
        "Im **Rechtsstaat** ist alle staatliche Macht an Recht und Gesetz gebunden. Das Grundgesetz bestimmt, dass die Gesetzgebung an die Verfassung und Verwaltung und Rechtsprechung an Gesetz und Recht gebunden sind. Daraus folgen fünf Prinzipien. **Rechtssicherheit**: Gesetze sind klar und öffentlich, Bürger können sich auf sie verlassen; im Strafrecht darf niemand für eine Tat bestraft werden, die zur Tatzeit nicht strafbar war. **Rechtsgleichheit**: Alle Menschen sind vor dem Gesetz gleich. **Rechtsschutz**: Wer durch die öffentliche Gewalt in seinen Rechten verletzt wird, kann vor Gericht ziehen.",
        "**Unabhängigkeit der Gerichte**: Richterinnen und Richter sind nur dem Gesetz unterworfen; weder Regierung noch Parteien dürfen ihnen Weisungen geben. **Achtung der Grundrechte**: Grundrechte wie Menschenwürde, Meinungsfreiheit oder Berufsfreiheit binden Gesetzgeber, Verwaltung und Gerichte; über ihre Einhaltung wacht das Bundesverfassungsgericht. Hinzu kommt die **Gewaltenteilung** in Gesetzgebung, vollziehende Gewalt und Rechtsprechung, die sich gegenseitig kontrollieren.",
        "Beispiel: Die Stadt lehnt den Antrag von Frau Kaya ab, vor ihrem Café Tische auf den Gehweg zu stellen. Sie kann zunächst bei der Behörde widersprechen oder direkt beim Verwaltungsgericht klagen, je nach Landesrecht. Die Richterin prüft unabhängig, ob die Stadt das Gesetz richtig angewandt und Frau Kaya gleich behandelt hat wie andere Cafés. Gibt das Gericht ihr recht, muss die Stadt die Erlaubnis erteilen. Gerade gegenüber dem mächtigen Staat zeigt sich, ob ein Rechtsstaat funktioniert.",
      ],
      terms: [
        term("Rechtsstaat", "Staat, dessen gesamte Macht an Verfassung und Gesetze gebunden ist und von unabhängigen Gerichten kontrolliert wird."),
        term("Rechtssicherheit", "Bürger können sich auf klare, öffentliche und beständige Gesetze verlassen."),
        term("Rechtsschutz", "Garantie, gegen Maßnahmen der öffentlichen Gewalt vor Gericht vorgehen zu können."),
      ],
      law: [
        { ref: "Art. 20 Abs. 3 GG", text: "Die Gesetzgebung ist an die verfassungsmäßige Ordnung gebunden, vollziehende Gewalt und Rechtsprechung an Gesetz und Recht.", url: "https://www.gesetze-im-internet.de/gg/art_20.html" },
        { ref: "Art. 19 Abs. 4 GG", text: "Wer durch die öffentliche Gewalt in seinen Rechten verletzt wird, kann den Rechtsweg beschreiten.", url: "https://www.gesetze-im-internet.de/gg/art_19.html" },
        { ref: "Art. 97 Abs. 1 GG", text: "Richterinnen und Richter sind unabhängig und nur an das Gesetz gebunden.", url: "https://www.gesetze-im-internet.de/gg/art_97.html" },
      ],
      visual: compare(
        "Prinzipien des Rechtsstaats",
        "Rechtssicherheit: klare Gesetze, keine rückwirkende Strafbarkeit",
        "Rechtsgleichheit: alle sind vor dem Gesetz gleich",
        "Rechtsschutz: Klage gegen den Staat möglich",
        "Unabhängige Gerichte: nur dem Gesetz unterworfen",
        "Grundrechte: binden alle Staatsgewalt",
      ),
      takeaway:
        "Im Rechtsstaat ist alle staatliche Macht an Recht gebunden. Seine Prinzipien sind Rechtssicherheit, Rechtsgleichheit, Rechtsschutz, Unabhängigkeit der Gerichte und Achtung der Grundrechte.",
      quiz: check(
        "Ein neues Gesetz bestraft eine Handlung, die bis gestern erlaubt war, auch rückwirkend. Welches Prinzip wird verletzt?",
        "Die Rechtssicherheit, weil niemand für eine zur Tatzeit erlaubte Handlung bestraft werden darf",
        ["Die Unabhängigkeit der Gerichte", "Die Gewaltenteilung zwischen Bund und Ländern"],
        "Das Rückwirkungsverbot im Strafrecht schützt das Vertrauen in die geltenden Regeln.",
      ),
      workshop: sort(
        "Welches Prinzip ist betroffen?",
        "Ordne jeden Fall dem Prinzip zu, das er schützt oder verletzt.",
        ["Rechtssicherheit", "Rechtsgleichheit", "Rechtsschutz", "Unabhängigkeit der Gerichte"],
        [
          ["Ein Minister ruft eine Richterin an und verlangt ein bestimmtes Urteil.", 3, "Richter dürfen keine Weisungen erhalten."],
          ["Gegen einen Bußgeldbescheid kann man Einspruch einlegen und ein Gericht entscheiden lassen.", 2, "Der Weg zum Gericht gegen staatliche Maßnahmen steht offen."],
          ["Ein Gesetz gilt erst, nachdem es im Bundesgesetzblatt verkündet wurde.", 0, "Bürger müssen die Regeln kennen können."],
          ["Eine Behörde erteilt Baugenehmigungen nur Bewerbern, die einer bestimmten Partei angehören.", 1, "Gleiche Fälle müssen gleich behandelt werden."],
          ["Ein Urteil wird rechtskräftig und kann dann nicht beliebig neu aufgerollt werden.", 0, "Rechtskraft schafft Verlässlichkeit."],
        ],
        "Die Prinzipien greifen ineinander: Ohne unabhängige Gerichte wäre auch der Rechtsschutz wertlos.",
      ),
      casework: file(
        "Tische vor dem Café",
        "Frau Kaya betreibt ein Café. Die Stadt erlaubt allen Cafés derselben Straße Tische auf dem Gehweg, nur ihr nicht. Eine Begründung erhält sie nicht. Der Bürgermeister ist mit dem Café gegenüber befreundet.",
        [
          decide(
            "Welches Prinzip ist besonders berührt?",
            "Die Rechtsgleichheit, weil gleiche Fälle ungleich behandelt werden",
            "Die Unabhängigkeit der Gerichte, weil ein Gericht schon entschieden hat",
            "Ohne sachlichen Grund darf die Behörde Frau Kaya nicht anders behandeln als die anderen.",
          ),
          decide(
            "Was kann Frau Kaya tun?",
            "Rechtsschutz suchen: Widerspruch einlegen oder beim Verwaltungsgericht klagen",
            "Nichts, weil Entscheidungen einer Behörde endgültig sind",
            "Gegen die öffentliche Gewalt steht der Rechtsweg offen.",
          ),
        ],
        "Das Verwaltungsgericht prüft unabhängig. Fehlt ein sachlicher Grund für die Ungleichbehandlung, muss die Stadt neu entscheiden.",
      ),
      tasks: {
        1: write(
          "Erkläre die fünf Prinzipien des Rechtsstaats jeweils in einem Satz.",
          ["Was dürfen Bürger von Gesetzen erwarten?", "Wer kontrolliert den Staat?"],
          "Rechtssicherheit: Gesetze sind klar und öffentlich, und niemand wird rückwirkend bestraft. Rechtsgleichheit: Alle werden vor dem Gesetz gleich behandelt. Rechtsschutz: Wer sich vom Staat in seinen Rechten verletzt fühlt, kann klagen. Unabhängigkeit der Gerichte: Richter entscheiden nur nach dem Gesetz, ohne Weisungen. Achtung der Grundrechte: Alle staatliche Gewalt ist an die Grundrechte gebunden.",
          ["Nennt alle fünf Prinzipien", "Erklärt jedes zutreffend", "Bleibt knapp und präzise"],
        ),
        2: write(
          "In einem Land darf die Regierung Richter jederzeit entlassen. Beurteile, welche Folgen das für die übrigen Prinzipien des Rechtsstaats hat.",
          ["Wie entscheiden Richter, die um ihre Stelle fürchten?", "Was nützt dann eine Klage gegen den Staat?"],
          "Richter, die jederzeit entlassen werden können, sind faktisch abhängig. Sie werden im Zweifel im Sinne der Regierung entscheiden. Dann ist der Rechtsschutz gegen den Staat wertlos, Grundrechte lassen sich nicht durchsetzen, und Bürger können nicht mehr darauf vertrauen, gleich behandelt zu werden. Die Unabhängigkeit der Gerichte ist deshalb die Voraussetzung dafür, dass die anderen Prinzipien wirken.",
          ["Erkennt die faktische Abhängigkeit", "Zeigt Folgen für mindestens zwei weitere Prinzipien", "Begründet ein Urteil"],
        ),
      },
    },
    {
      id: "oeffentliches-privatrecht",
      sourceIds: ["bgb", "justiz-bayern"],
      title: "Öffentliches Recht und Privatrecht",
      intro: "Die Stadt kauft Stühle beim Möbelhändler und schickt dir einen Bußgeldbescheid. Ist das dasselbe Recht?",
      paragraphs: [
        "Das deutsche Recht gliedert sich in zwei große Bereiche. Das **Privatrecht** regelt die Beziehungen zwischen gleichberechtigten Personen, die ihre Angelegenheiten selbst gestalten: Kauf, Miete, Arbeitsvertrag, Erbschaft oder Unternehmensgründung. Kernstück ist das Bürgerliche Gesetzbuch (BGB), daneben stehen etwa das Handelsgesetzbuch und das Arbeitsrecht. Es gilt die **Privatautonomie**: Wer einen Vertrag schließt, entscheidet selbst, mit wem und worüber.",
        "Das **öffentliche Recht** regelt die Beziehungen zwischen dem Staat als Träger hoheitlicher Gewalt und den Bürgern sowie die Organisation des Staates. Hier stehen sich die Beteiligten nicht gleich gegenüber: Der Staat kann einseitig anordnen, etwa einen Steuerbescheid erlassen oder eine Baugenehmigung verweigern (**Über- und Unterordnung**). Zum öffentlichen Recht gehören Verfassungsrecht, Verwaltungsrecht, Steuerrecht und Strafrecht.",
        "Entscheidend ist nicht, **wer** handelt, sondern **wie**. Beispiel: Kauft die Stadt Stühle für ihr Rathaus bei einem Möbelhändler, schließt sie einen gewöhnlichen Kaufvertrag nach dem BGB: Privatrecht. Schickt sie dir einen Bußgeldbescheid, weil du falsch geparkt hast, handelt sie hoheitlich: öffentliches Recht. Die Unterscheidung bestimmt auch, welches Gericht zuständig ist: für Streit aus Privatrecht die Zivilgerichte, für Streit mit Behörden meist die Verwaltungsgerichte, für Straftaten die Strafgerichte.",
      ],
      terms: [
        term("Privatrecht", "Recht der Beziehungen zwischen gleichgeordneten Personen, etwa beim Kauf oder bei der Miete."),
        term("Öffentliches Recht", "Recht der Beziehungen zwischen Staat und Bürgern, in denen der Staat hoheitlich handelt, und der Organisation des Staates."),
        term("Privatautonomie", "Freiheit, die eigenen Rechtsbeziehungen selbst zu gestalten, vor allem durch Verträge."),
      ],
      visual: compare(
        "Zwei Rechtsgebiete",
        "Privatrecht: Gleichordnung, Verträge, Privatautonomie",
        "Beispiele: Kauf, Miete, Arbeitsvertrag, Erbrecht",
        "Öffentliches Recht: Über- und Unterordnung, Bescheide, Gesetze",
        "Beispiele: Steuern, Baurecht, Strafrecht, Verfassungsrecht",
      ),
      takeaway:
        "Privatrecht regelt Beziehungen zwischen Gleichgeordneten, öffentliches Recht das hoheitliche Verhältnis zwischen Staat und Bürger. Es kommt darauf an, wie gehandelt wird, nicht wer handelt.",
      quiz: check(
        "Das Finanzamt fordert mit einem Bescheid Einkommensteuer nach. Zu welchem Rechtsgebiet gehört das?",
        "Zum öffentlichen Recht, weil der Staat hoheitlich gegenüber dem Bürger handelt",
        ["Zum Privatrecht, weil es um Geld geht", "Zum Privatrecht, weil Steuern auf Verträgen beruhen"],
        "Der Bescheid ist eine einseitige, hoheitliche Anordnung: Über- und Unterordnung.",
      ),
      workshop: sort(
        "Privatrecht oder öffentliches Recht?",
        "Ordne jeden Fall zu.",
        ["Privatrecht", "Öffentliches Recht"],
        [
          ["Eine Schülerin kauft ein gebrauchtes Fahrrad von ihrem Nachbarn.", 0, "Ein Kaufvertrag zwischen Gleichgeordneten."],
          ["Die Polizei nimmt einen mutmaßlichen Dieb fest.", 1, "Hoheitliches Handeln im Strafverfahren."],
          ["Ein Landratsamt lehnt einen Bauantrag ab.", 1, "Der Staat entscheidet einseitig über eine Genehmigung."],
          ["Eine Firma kündigt einem Mitarbeiter.", 0, "Das Arbeitsverhältnis beruht auf einem Vertrag."],
          ["Der Freistaat Bayern kauft Laptops für Schulen bei einem Händler.", 0, "Der Staat handelt wie ein privater Käufer."],
          ["Ein Gericht verurteilt einen Autofahrer wegen fahrlässiger Körperverletzung.", 1, "Strafrecht ist öffentliches Recht."],
        ],
        "Auch der Staat kann privatrechtlich handeln; hoheitlich wird es erst, wenn er anordnet.",
      ),
      casework: file(
        "Ein Tag im Rathaus",
        "Die Stadt Musterhausen bestellt für ihr Rathaus 40 neue Bürostühle bei einem Möbelhändler. Am selben Tag erlässt sie gegen eine Bürgerin einen Bescheid über Müllgebühren.",
        [
          decide(
            "Nach welchem Recht richtet sich die Stuhlbestellung?",
            "Nach dem Privatrecht, weil die Stadt einen normalen Kaufvertrag schließt",
            "Nach dem öffentlichen Recht, weil eine Stadt beteiligt ist",
            "Beim Kauf stehen sich Stadt und Händler gleichgeordnet gegenüber.",
          ),
          decide(
            "Vor welchem Gericht müsste die Bürgerin gegen den Gebührenbescheid klagen?",
            "Vor dem Verwaltungsgericht",
            "Vor dem Zivilgericht, weil es um Geld geht",
            "Gebührenbescheide sind hoheitliche Maßnahmen; Streit darüber gehört vor die Verwaltungsgerichte.",
          ),
        ],
        "Dieselbe Behörde kann privatrechtlich und öffentlich-rechtlich handeln. Die Art des Handelns entscheidet über Rechtsgebiet und Gericht.",
      ),
      tasks: {
        1: write(
          "Erkläre den Unterschied zwischen Privatrecht und öffentlichem Recht an je einem Beispiel.",
          ["Wie stehen sich die Beteiligten gegenüber?", "Wer kann einseitig entscheiden?"],
          "Im Privatrecht stehen sich die Beteiligten gleichgeordnet gegenüber, zum Beispiel beim Kauf eines Handys: Käufer und Verkäufer müssen sich einigen. Im öffentlichen Recht handelt der Staat hoheitlich und kann einseitig anordnen, zum Beispiel wenn das Finanzamt einen Steuerbescheid erlässt. Der Bürger muss ihn befolgen, kann aber dagegen vorgehen.",
          ["Beschreibt Gleich- und Überordnung", "Nennt ein Beispiel je Rechtsgebiet", "Ordnet richtig zu"],
        ),
        2: write(
          "Die Stadt betreibt ein Freibad. Prüfe, ob der Kauf einer Eintrittskarte und ein Hausverbot wegen wiederholten Fehlverhaltens zum selben Rechtsgebiet gehören, und begründe, warum die Zuordnung wichtig ist.",
          ["Wie handelt die Stadt beim Kartenverkauf?", "Kann ein Hausverbot hoheitlich sein?"],
          "Der Kauf der Eintrittskarte ist meist ein privatrechtlicher Vertrag: Die Stadt bietet eine Leistung an wie ein privater Betreiber. Ein Hausverbot kann dagegen je nach Ausgestaltung hoheitlich sein, wenn die Stadt es als Behörde einseitig anordnet; dann gehört es zum öffentlichen Recht. Die Zuordnung ist wichtig, weil sie bestimmt, welche Regeln gelten, welche Rechte der Bürger hat und ob er vor dem Zivil- oder dem Verwaltungsgericht klagen muss.",
          ["Ordnet den Kartenkauf zu", "Prüft das Hausverbot differenziert", "Begründet die Bedeutung der Zuordnung"],
        ),
      },
    },
    {
      id: "naturrecht-positivismus",
      title: "Naturrecht und Rechtspositivismus: Was macht Recht zu Recht?",
      intro: "Ein Gesetz befiehlt Unrecht. Muss man es trotzdem befolgen?",
      paragraphs: [
        "Zwei Denkrichtungen antworten auf die Frage, was Recht gültig macht. Der **Rechtspositivismus** sagt: Recht ist, was der zuständige Gesetzgeber im vorgeschriebenen Verfahren beschlossen hat, unabhängig von seinem Inhalt. Das schafft **Rechtssicherheit**: Jeder kann nachprüfen, was gilt. Das **Naturrecht** sagt dagegen: Es gibt Rechte, die dem Menschen allein aufgrund seines Menschseins zukommen und die vor jedem Gesetz gelten, etwa Würde, Leben und Freiheit. Ein Gesetz, das ihnen grob widerspricht, ist kein wirkliches Recht.",
        "Die Frage wurde nach der Zeit des Nationalsozialismus drängend: Viele Verbrechen waren nach den damaligen Gesetzen erlaubt oder sogar befohlen. Der Rechtsphilosoph Gustav Radbruch formulierte 1946 die **Radbruchsche Formel**: Grundsätzlich hat das gesetzte Recht Vorrang, auch wenn es ungerecht ist. Erreicht der Widerspruch zur Gerechtigkeit aber ein unerträgliches Maß, muss das Gesetz der Gerechtigkeit weichen. Beispiel: In den Mauerschützenprozessen nach der Wiedervereinigung beriefen sich Grenzsoldaten der DDR darauf, das Schießen auf Flüchtlinge sei nach DDR-Recht erlaubt gewesen. Der Bundesgerichtshof wandte die Radbruchsche Formel an und hielt diese Rechtfertigung wegen offensichtlicher, unerträglicher Verletzung der Menschenrechte für unbeachtlich.",
        "Das **Grundgesetz** verbindet beide Ansätze. Es ist gesetztes Recht, beginnt aber mit dem Bekenntnis zur unantastbaren Menschenwürde und zu unverletzlichen Menschenrechten. Die **Ewigkeitsklausel** verbietet, die Menschenwürde und die Grundsätze von Demokratie, Rechts- und Sozialstaat selbst durch eine Verfassungsänderung abzuschaffen. Verwaltung und Gerichte sind an „Gesetz und Recht“ gebunden: an die Gesetze, aber auch an die Gerechtigkeit, auf die sie zielen.",
      ],
      terms: [
        term("Rechtspositivismus", "Auffassung, dass Recht ist, was in einem ordnungsgemäßen Verfahren gesetzt wurde, unabhängig vom Inhalt."),
        term("Naturrecht", "Auffassung, dass es dem Menschen vorgegebene Rechte gibt, an denen sich jedes Gesetz messen lassen muss."),
        term("Radbruchsche Formel", "Gesetztes Recht hat Vorrang, außer sein Widerspruch zur Gerechtigkeit ist unerträglich."),
      ],
      law: [
        { ref: "Art. 1 GG", text: "Die Würde des Menschen ist unantastbar; das deutsche Volk bekennt sich zu unverletzlichen und unveräußerlichen Menschenrechten.", url: "https://www.gesetze-im-internet.de/gg/art_1.html" },
        { ref: "Art. 79 Abs. 3 GG", text: "Eine Verfassungsänderung, die die Grundsätze der Art. 1 und 20 berührt, ist unzulässig (Ewigkeitsklausel).", url: "https://www.gesetze-im-internet.de/gg/art_79.html" },
      ],
      visual: compare(
        "Zwei Antworten auf eine Frage",
        "Positivismus: gültig ist, was ordnungsgemäß gesetzt wurde",
        "Stärke: Rechtssicherheit · Schwäche: schützt nicht vor Unrecht im Gesetz",
        "Naturrecht: gültig ist nur, was vorgegebene Menschenrechte achtet",
        "Stärke: Maßstab gegen Unrecht · Schwäche: wer bestimmt, was gerecht ist?",
      ),
      takeaway:
        "Der Rechtspositivismus stellt Rechtssicherheit in den Vordergrund, das Naturrecht vorgegebene Menschenrechte. Die Radbruchsche Formel lässt unerträglich ungerechtes Recht weichen. Das Grundgesetz verbindet beide Ansätze.",
      quiz: check(
        "Was besagt die Radbruchsche Formel?",
        "Gesetztes Recht gilt grundsätzlich, muss aber bei unerträglichem Widerspruch zur Gerechtigkeit weichen.",
        ["Jedes Gesetz gilt, egal wie ungerecht es ist.", "Richter dürfen jedes Gesetz verwerfen, das sie für ungerecht halten."],
        "Radbruch wollte Rechtssicherheit bewahren und nur extremes Unrecht ausnehmen.",
      ),
      workshop: sort(
        "Positivismus oder Naturrecht?",
        "Ordne jede Aussage der Denkrichtung zu, die sie vertritt.",
        ["Rechtspositivismus", "Naturrecht"],
        [
          ["„Ein Gesetz ist gültig, wenn das Parlament es ordnungsgemäß beschlossen hat.“", 0, "Gültigkeit folgt aus dem Verfahren."],
          ["„Jeder Mensch hat Rechte, die ihm kein Staat nehmen darf.“", 1, "Rechte, die vor dem Staat bestehen."],
          ["„Richter sollen nicht ihre Moral über das Gesetz stellen.“", 0, "Recht und Moral bleiben getrennt."],
          ["„Ein Befehl, Unschuldige zu töten, kann niemals Recht sein.“", 1, "Der Inhalt entscheidet über die Gültigkeit."],
          ["„Nur geschriebene Gesetze schaffen Sicherheit, weil jeder sie nachlesen kann.“", 0, "Rechtssicherheit steht im Vordergrund."],
        ],
        "Beide Richtungen haben ein berechtigtes Anliegen; das Grundgesetz versucht, sie zu verbinden.",
      ),
      casework: file(
        "Der Mauerschützenprozess",
        "Ein ehemaliger Grenzsoldat der DDR ist angeklagt, 1984 einen unbewaffneten Flüchtling an der Mauer erschossen zu haben. Er beruft sich darauf, dass das Grenzgesetz der DDR und Befehle den Schusswaffeneinsatz erlaubt hätten.",
        [
          decide(
            "Wie hätte ein strenger Rechtspositivist argumentiert?",
            "Die Tat war nach dem damals geltenden DDR-Recht gerechtfertigt.",
            "Die Tat war schon immer verboten, weil sie unmoralisch ist.",
            "Für den Positivisten zählt, was das zuständige Recht damals erlaubte.",
          ),
          decide(
            "Wie entschied der Bundesgerichtshof mit der Radbruchschen Formel?",
            "Die Rechtfertigung ist wegen offensichtlicher, unerträglicher Menschenrechtsverletzung unbeachtlich.",
            "Der Soldat ist freizusprechen, weil Recht immer Recht bleibt.",
            "Das Recht auf Leben wiegt schwerer als eine Regel, die die Tötung Wehrloser erlaubt.",
          ),
        ],
        "Der Fall zeigt die Spannung zwischen Rechtssicherheit und Gerechtigkeit. Die Gerichte ließen die Rechtssicherheit nur bei extremem Unrecht zurücktreten.",
      ),
      tasks: {
        1: write(
          "Stelle Rechtspositivismus und Naturrecht gegenüber und nenne je eine Stärke.",
          ["Woran misst jede Richtung die Gültigkeit eines Gesetzes?", "Was leistet jede für die Bürger?"],
          "Der Rechtspositivismus misst die Gültigkeit am ordnungsgemäßen Verfahren: Was der Gesetzgeber beschlossen hat, gilt. Seine Stärke ist die Rechtssicherheit, weil jeder nachprüfen kann, was gilt. Das Naturrecht misst die Gültigkeit am Inhalt: Gesetze müssen vorgegebene Menschenrechte achten. Seine Stärke ist, dass es einen Maßstab gegen Unrecht bietet, das in Gesetzesform daherkommt.",
          ["Beschreibt beide Maßstäbe", "Nennt je eine Stärke", "Stellt sie klar gegenüber"],
        ),
        2: write(
          "Beurteile, ob es sinnvoll ist, dass Gerichte Gesetze wegen Ungerechtigkeit für unbeachtlich erklären dürfen. Beziehe die Radbruchsche Formel und das Grundgesetz ein.",
          ["Was droht, wenn jeder Richter nach eigenem Gerechtigkeitsgefühl urteilt?", "Was droht, wenn niemand Unrecht im Gesetz stoppen kann?"],
          "Dürfte jeder Richter Gesetze nach eigenem Empfinden verwerfen, ginge die Rechtssicherheit verloren, und demokratisch beschlossene Gesetze verlören ihre Bindung. Könnte aber niemand Unrecht im Gesetz stoppen, wären Verbrechen wie im Nationalsozialismus rechtlich gedeckt. Die Radbruchsche Formel begrenzt das Verwerfen auf unerträgliches Unrecht. Das Grundgesetz löst das Problem heute vor allem über das Bundesverfassungsgericht, das Gesetze an Grundrechten misst. Diesen Weg halte ich für überzeugend, weil er Gerechtigkeit sichert, ohne die Rechtssicherheit aufzugeben.",
          ["Nennt Gefahren beider Extreme", "Bezieht die Radbruchsche Formel ein", "Bezieht das Grundgesetz ein und urteilt"],
        ),
      },
    },
    {
      id: "recht-digitalisierung",
      sourceIds: ["dsgvo", "dsa", "ki-vo", "curia"],
      title: "Recht im Wandel: Antworten auf die Digitalisierung",
      intro: "Gesetze aus dem 20. Jahrhundert kannten weder Apps noch künstliche Intelligenz. Wie hält das Recht Schritt?",
      paragraphs: [
        "Recht ist nicht starr. Es entwickelt sich fort, wenn sich Gesellschaft und Technik ändern. Das geschieht auf zwei Wegen: Der **Gesetzgeber** beschließt neue oder geänderte Gesetze, und die **Gerichte** legen bestehende Gesetze für neue Fälle aus. Beispiel: Seit 2012 beriet die EU über eine Datenschutz-Grundverordnung, die schon im Entwurf ein Recht auf Löschung vorsah. 2014 legte der Europäische Gerichtshof das damals geltende Datenschutzrecht so aus, dass Suchmaschinen Links zu veralteten persönlichen Informationen auf Antrag unter bestimmten Umständen entfernen müssen. Seit 2018 regelt die Datenschutz-Grundverordnung dieses Recht ausdrücklich („Recht auf Vergessenwerden“, Art. 17); das Urteil hat die Regel mitgeprägt.",
        "Die Digitalisierung hat besonders viel neues Recht hervorgebracht, häufig auf Ebene der Europäischen Union. Die **Datenschutz-Grundverordnung** (DSGVO) gilt seit 2018: Personenbezogene Daten dürfen nur für festgelegte Zwecke und auf rechtlicher Grundlage verarbeitet werden, und Betroffene haben Rechte auf Auskunft, Berichtigung und Löschung. Das **Gesetz über digitale Dienste** (Digital Services Act) verpflichtet Plattformen, gemeldete illegale Inhalte zu prüfen und Werbung transparent zu machen. Die **KI-Verordnung** der EU teilt Anwendungen künstlicher Intelligenz nach ihrem Risiko ein: Manche Praktiken sind verboten, Hochrisiko-Anwendungen müssen strenge Anforderungen erfüllen, und künstlich erzeugte Inhalte müssen in bestimmten Fällen gekennzeichnet werden. Auch das BGB regelt inzwischen Verträge über digitale Produkte wie Apps und Streamingdienste.",
        "Neues Recht muss dieselben Prüfsteine bestehen wie altes: Erfüllt es die Funktionen des Rechts, achtet es die Grundrechte und schafft es einen gerechten Ausgleich? Beim Datenschutz etwa stehen das Recht auf informationelle Selbstbestimmung und die Interessen von Unternehmen an Daten gegeneinander. Kritiker bemängeln zu viel Bürokratie für kleine Firmen, Befürworter betonen den Schutz der Nutzer. Das Recht hinkt der Technik oft hinterher; zu frühe Regeln können aber Innovation behindern.",
      ],
      terms: [
        term("Rechtsfortbildung", "Weiterentwicklung des Rechts durch neue Gesetze oder durch die Auslegung von Gerichten."),
        term("Datenschutz-Grundverordnung", "EU-Verordnung, die die Verarbeitung personenbezogener Daten regelt und Betroffenen Rechte gibt."),
        term("Informationelle Selbstbestimmung", "Recht jedes Menschen, grundsätzlich selbst über die Preisgabe und Verwendung seiner persönlichen Daten zu entscheiden."),
      ],
      visual: sequence(
        "Wie neues Recht entsteht",
        "Neue Technik schafft neue Konflikte",
        "Gerichte legen bestehende Gesetze für neue Fälle aus",
        "Der Gesetzgeber regelt das Problem ausdrücklich",
        "Das neue Recht wird an Grundrechten und Funktionen gemessen",
      ),
      takeaway:
        "Recht entwickelt sich durch Gesetzgebung und Rechtsprechung fort. Auf die Digitalisierung antworten vor allem EU-Regeln wie DSGVO, Digital Services Act und KI-Verordnung. Neues Recht muss Grundrechte achten und Interessen ausgleichen.",
      quiz: check(
        "Welches Recht gibt dir die DSGVO gegenüber einem Unternehmen, das deine Daten speichert?",
        "Du kannst Auskunft verlangen, welche Daten es über dich gespeichert hat.",
        ["Du darfst die Daten anderer Kunden einsehen.", "Du kannst verlangen, dass das Unternehmen dir für deine Daten Geld zahlt."],
        "Das Auskunftsrecht ist ein Kernrecht der Betroffenen; daneben gibt es Rechte auf Berichtigung und Löschung.",
      ),
      workshop: sort(
        "Welche Regel greift?",
        "Ordne jeden Fall der EU-Regelung zu, die ihn vor allem betrifft.",
        ["Datenschutz-Grundverordnung", "Gesetz über digitale Dienste", "KI-Verordnung"],
        [
          ["Ein Onlineshop soll dir mitteilen, welche Daten er über dich gespeichert hat.", 0, "Das Auskunftsrecht steht in der DSGVO."],
          ["Eine große Plattform muss gemeldete Hassbotschaften prüfen.", 1, "Pflichten der Plattformen beim Umgang mit illegalen Inhalten."],
          ["Ein Unternehmen setzt eine Software ein, die Bewerbungen automatisch vorsortiert.", 2, "KI im Personalbereich gilt als Hochrisiko-Anwendung."],
          ["Ein Fitnessstudio speichert Fotos seiner Mitglieder ohne deren Wissen.", 0, "Verarbeitung personenbezogener Daten ohne Grundlage."],
          ["Eine Plattform muss offenlegen, warum dir eine bestimmte Werbung angezeigt wird.", 1, "Transparenzpflichten für Werbung auf Plattformen."],
        ],
        "Die drei Regelwerke ergänzen sich: Daten, Plattformen und künstliche Intelligenz.",
      ),
      casework: file(
        "Das alte Partyfoto",
        "Lena findet über eine Suchmaschine ein peinliches Foto von sich, das vor sechs Jahren auf einer längst geschlossenen Website erschien. Sie bewirbt sich gerade um einen Ausbildungsplatz.",
        [
          decide(
            "Was kann Lena verlangen?",
            "Die Löschung des Links bei der Suchmaschine, gestützt auf ihr Recht auf Löschung",
            "Dass die Suchmaschine allen Bewerbern einen Ausgleich zahlt",
            "Art. 17 DSGVO regelt das Recht auf Löschung („Recht auf Vergessenwerden“); schon 2014 hatte der EuGH Betroffenen einen solchen Anspruch gegen Suchmaschinen zugesprochen.",
          ),
          decide(
            "Wie ist dieses Recht entstanden?",
            "Durch ein Urteil des Europäischen Gerichtshofs und durch die Datenschutz-Grundverordnung der EU",
            "Durch eine Volksabstimmung in Deutschland",
            "Rechtsprechung und Gesetzgebung haben das Recht hier gemeinsam fortentwickelt: Der EuGH legte 2014 das alte Recht aus, die DSGVO regelt es seit 2018 ausdrücklich.",
          ),
        ],
        "Das Recht hat auf ein neues Problem reagiert. Abzuwägen bleibt im Einzelfall das öffentliche Interesse an Information gegen Lenas Persönlichkeitsrecht.",
      ),
      tasks: {
        1: write(
          "Erkläre an einem Beispiel, wie sich Recht infolge der Digitalisierung weiterentwickelt hat.",
          ["Welches Problem gab es vorher?", "Wer hat darauf reagiert: Gericht oder Gesetzgeber?"],
          "Früher konnten Suchmaschinen alte persönliche Informationen unbegrenzt auffindbar machen. 2014 legte der Europäische Gerichtshof das damalige Datenschutzrecht so aus, dass Betroffene unter bestimmten Umständen die Entfernung solcher Links verlangen können. Die Datenschutz-Grundverordnung, über die die EU seit 2012 beriet, regelt das Recht auf Löschung seit 2018 ausdrücklich. So haben Rechtsprechung und Gesetzgebung das Recht gemeinsam fortentwickelt.",
          ["Beschreibt das neue Problem", "Nennt die rechtliche Reaktion", "Unterscheidet Rechtsprechung und Gesetzgebung"],
        ),
        2: write(
          "Beurteile die Pflicht, künstlich erzeugte Bilder und Videos in bestimmten Fällen zu kennzeichnen, im Hinblick auf Funktionen des Rechts und Grundrechte.",
          ["Wen schützt die Kennzeichnung?", "Welche Freiheiten könnte sie begrenzen?"],
          "Die Kennzeichnung erfüllt die Schutzfunktion: Menschen sollen nicht durch täuschend echte Fälschungen in die Irre geführt oder bloßgestellt werden. Sie schützt Persönlichkeitsrechte und die freie Meinungsbildung in der Demokratie. Sie begrenzt etwas die Freiheit der Anbieter und verursacht Aufwand. Weil die Täuschung großen Schaden anrichten kann, halte ich die Pflicht für einen gerechten Interessenausgleich, solange Satire und Kunst erkennbar bleiben dürfen.",
          ["Ordnet Funktionen des Rechts zu", "Bezieht Grundrechte ein", "Wägt ab und urteilt"],
        ),
      },
    },
    {
      id: "eigentum",
      sourceIds: ["bgb", "baydschg"],
      title: "Eigentum: Freiheit mit Verantwortung",
      intro: "Darf ich mit meinem Haus machen, was ich will? Und darf der Staat es mir wegnehmen?",
      paragraphs: [
        "**Eigentum** ist die rechtliche Herrschaft über eine Sache. Der Eigentümer kann mit ihr nach Belieben verfahren und andere von ihr ausschließen, soweit nicht Gesetze oder Rechte Dritter entgegenstehen. Davon zu unterscheiden ist der **Besitz**, die tatsächliche Herrschaft: Wer eine Wohnung mietet, ist Besitzer, der Vermieter bleibt Eigentümer. Das Grundgesetz gewährleistet Eigentum und Erbrecht als Grundrecht.",
        "In der Sozialen Marktwirtschaft ist Privateigentum ein **institutionelles Element**: Wer die Früchte seiner Arbeit und seiner Investitionen behalten darf, hat einen Anreiz, zu arbeiten, zu sparen, zu investieren und Dinge pfleglich zu behandeln. Ohne gesichertes Eigentum gäbe es keinen Tausch und keine Verträge. Eigentum schafft außerdem einen Freiheitsraum gegenüber dem Staat.",
        "Zugleich gilt: **Eigentum verpflichtet**. Sein Gebrauch soll auch dem Wohl der Allgemeinheit dienen. Gesetze bestimmen Inhalt und **Schranken** des Eigentums, etwa Bau- und Nachbarrecht, Mieterschutz, Natur- und Denkmalschutz. Beispiel: Wer ein denkmalgeschütztes Bauernhaus besitzt, darf die alten Fenster nicht einfach durch Kunststofffenster ersetzen, sondern braucht eine Erlaubnis. Als äußerste Grenze erlaubt das Grundgesetz die **Enteignung**, aber nur zum Wohl der Allgemeinheit, auf gesetzlicher Grundlage und gegen Entschädigung, etwa für den Bau einer Bahnstrecke. Wo die Grenze zwischen zulässiger Beschränkung und Enteignung verläuft, ist häufig umstritten.",
      ],
      terms: [
        term("Eigentum", "Rechtliche Herrschaft über eine Sache; der Eigentümer kann über sie verfügen und andere ausschließen."),
        term("Besitz", "Tatsächliche Herrschaft über eine Sache, etwa die des Mieters über die Wohnung."),
        term("Sozialbindung des Eigentums", "Grundsatz, dass der Gebrauch des Eigentums auch dem Wohl der Allgemeinheit dienen soll."),
      ],
      law: [
        { ref: "Art. 14 GG", text: "Eigentum und Erbrecht werden gewährleistet; Inhalt und Schranken bestimmen die Gesetze. Eigentum verpflichtet. Eine Enteignung ist nur zum Wohl der Allgemeinheit, durch oder auf Grund eines Gesetzes und gegen Entschädigung zulässig.", url: "https://www.gesetze-im-internet.de/gg/art_14.html" },
        { ref: "§ 903 BGB", text: "Der Eigentümer kann mit seiner Sache nach Belieben verfahren und andere von jeder Einwirkung ausschließen, soweit nicht Gesetz oder Rechte Dritter entgegenstehen.", url: "https://www.gesetze-im-internet.de/bgb/__903.html" },
      ],
      visual: sequence(
        "Vom Recht zur Grenze",
        "Eigentum ist gewährleistet",
        "Der Eigentümer verfügt frei über seine Sache",
        "Gesetze bestimmen Inhalt und Schranken",
        "Eigentum verpflichtet gegenüber der Allgemeinheit",
        "Enteignung nur zum Gemeinwohl, per Gesetz, gegen Entschädigung",
      ),
      takeaway:
        "Eigentum ist rechtliche Herrschaft, Besitz tatsächliche. Als Grundrecht und institutionelles Element der Sozialen Marktwirtschaft setzt es Anreize und schafft Freiheit. Es ist sozial gebunden; Enteignungen sind nur zum Gemeinwohl und gegen Entschädigung zulässig.",
      quiz: check(
        "Ein Student mietet ein Zimmer. Wer ist Eigentümer, wer Besitzer?",
        "Der Vermieter ist Eigentümer, der Student Besitzer.",
        ["Der Student wird mit dem Mietvertrag Eigentümer.", "Beide sind gemeinsam Eigentümer und Besitzer."],
        "Eigentum ist die rechtliche, Besitz die tatsächliche Herrschaft; der Mietvertrag überträgt nur den Besitz.",
      ),
      workshop: sort(
        "Freiheit oder Schranke?",
        "Ordne jede Regel zu: Sichert sie die Freiheit des Eigentümers oder beschränkt sie sein Eigentum?",
        ["Sichert die Freiheit des Eigentümers", "Beschränkt das Eigentum"],
        [
          ["Ein Eigentümer darf Fremde von seinem Grundstück verweisen.", 0, "Ausschluss anderer gehört zum Kern des Eigentums."],
          ["Ein Hausbesitzer muss sein denkmalgeschütztes Gebäude erhalten.", 1, "Der Denkmalschutz bestimmt Schranken des Eigentums."],
          ["Ein Erbe erhält das Haus seiner Eltern.", 0, "Das Erbrecht ist mit dem Eigentum gewährleistet."],
          ["Ein Vermieter darf einer Mieterin nur aus gesetzlich anerkanntem Grund kündigen.", 1, "Mieterschutz begrenzt die Verfügungsfreiheit."],
          ["Für eine Autobahn wird ein Acker gegen Entschädigung enteignet.", 1, "Die äußerste Schranke: Enteignung zum Wohl der Allgemeinheit."],
        ],
        "Eigentum ist frei und zugleich gebunden; die Gesetze ziehen die Grenze.",
      ),
      casework: file(
        "Das Bauernhaus und die Bahnstrecke",
        "Familie Huber besitzt ein denkmalgeschütztes Bauernhaus. Sie will die Holzfenster durch billige Kunststofffenster ersetzen. Außerdem soll über einen Teil ihrer Wiese eine neue Bahnstrecke führen.",
        [
          decide(
            "Dürfen die Hubers die Fenster einfach austauschen?",
            "Nein, sie brauchen eine denkmalschutzrechtliche Erlaubnis.",
            "Ja, als Eigentümer dürfen sie mit ihrem Haus alles machen.",
            "Das Eigentum ist durch das Denkmalschutzgesetz beschränkt; das ist eine Inhalts- und Schrankenbestimmung.",
          ),
          decide(
            "Unter welchen Voraussetzungen kann ihnen der Teil der Wiese genommen werden?",
            "Zum Wohl der Allgemeinheit, auf gesetzlicher Grundlage und gegen Entschädigung",
            "Jederzeit und ohne Entschädigung, weil Bahnstrecken wichtig sind",
            "Art. 14 Abs. 3 GG setzt der Enteignung enge Grenzen.",
          ),
        ],
        "Beide Fälle zeigen die Sozialbindung: Das Eigentum der Hubers bleibt geschützt, aber nicht schrankenlos.",
      ),
      tasks: {
        1: write(
          "Erkläre, warum Privateigentum ein wichtiges Element der Sozialen Marktwirtschaft ist, und nenne eine gesetzliche Grenze.",
          ["Welche Anreize setzt Eigentum?", "Was bedeutet „Eigentum verpflichtet“?"],
          "Wer Eigentum erwerben und behalten darf, hat einen Anreiz zu arbeiten, zu sparen und zu investieren und geht sorgfältig mit seinen Sachen um. Ohne gesichertes Eigentum gäbe es keinen Tausch und keine Verträge. Eigentum ist aber sozial gebunden: Ein Vermieter darf zum Beispiel nicht ohne gesetzlichen Grund kündigen.",
          ["Erklärt die Anreizwirkung", "Bezieht Tausch oder Freiheit ein", "Nennt eine zutreffende Grenze"],
        ),
        2: write(
          "Eine Initiative fordert, große Wohnungsunternehmen gegen Entschädigung zu vergesellschaften, um Mieten zu senken. Analysiere die Forderung vor dem Hintergrund der Eigentumsordnung und beurteile sie.",
          ["Welche Wertvorstellungen stehen sich gegenüber?", "Welche Folgen hätte die Maßnahme für Investitionen und Staatshaushalt?"],
          "Die Forderung beruft sich auf die Sozialbindung des Eigentums und auf das Bedürfnis nach bezahlbarem Wohnraum; das Grundgesetz erlaubt eine Vergesellschaftung gegen Entschädigung grundsätzlich. Dagegen steht der Schutz des Eigentums als Anreiz zu Investitionen. Die Entschädigung würde den Staat sehr viel Geld kosten, das dann für den Neubau fehlt, und private Investoren könnten abgeschreckt werden. Weil durch die Maßnahme keine einzige neue Wohnung entsteht, halte ich mehr Neubau und gezielte Mieterhilfen für wirksamer.",
          ["Nennt beide Wertvorstellungen", "Analysiert Folgen", "Begründet ein Urteil"],
        ),
      },
    },
  ],
  ["gg"],
);

