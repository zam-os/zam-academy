import type { Lesson } from "../model/types";

/** LB 5 · Feierabend & Abend (concept, section 5.3). Lesson ids are a public contract. */
export const LB5_LESSONS: readonly Lesson[] = [
  {
    id: "feierabend-uebergang",
    lb: 5,
    title: "Wirklich Feierabend machen",
    subtitle: "Übergang, Erreichbarkeit und elf Stunden Ruhezeit",
    intro:
      "Tonis Spätdienst endet um 21:30 Uhr, und um 6 Uhr beginnt der nächste Dienst. Alex arbeitet zu Hause, klappt den Laptop um 17:30 Uhr zu und liest um 21:30 Uhr doch noch eine Nachricht aus dem Büro. Beide sagen: „Feierabend? Den merke ich kaum.“",
    paragraphs: [
      {
        text: "Der Feierabend braucht ein Zeichen, das du merkst. Wer im Betrieb arbeitet, hat den Weg nach Hause. Im Homeoffice fehlt er, also baust du dir einen: offene Punkte notieren, Laptop in die Schublade, einmal um den Block. Ein oder zwei Handgriffe reichen, am besten jeden Tag dieselben.",
        claims: [
          {
            statement: "Beende die Arbeit jeden Tag mit demselben kurzen Handgriff.",
            kind: "recommendation",
            refs: ["hahn-2011", "karabinski-2021"],
          },
          {
            statement: "Wer nach der Arbeit besser abschaltet, ist im Schnitt weniger erschöpft.",
            kind: "association",
            refs: ["wendsche-2017"],
          },
        ],
      },
      {
        text: "Dann ist da das Telefon. Eine Auswertung von 117 Stichproben mit 131 872 Personen zeigt: Wer in der Freizeit für die Arbeit erreichbar ist, erholt sich im Schnitt schlechter und fühlt sich weniger wohl. Besonders gilt das für Menschen, die Arbeit und Privates lieber trennen. Bei manchen Fragen rund um die Arbeit zeigten sich auch Vorteile. Ob die Erreichbarkeit die Ursache ist, lässt sich daran nicht ablesen.",
        claims: [
          {
            statement: "Erreichbarkeit in der Freizeit geht mit schlechterer Erholung einher.",
            kind: "association",
            refs: ["thoerel-2022"],
          },
        ],
      },
      {
        text: "Regelt Erreichbarkeit deshalb gemeinsam. Drei Fragen genügen: Was ist wirklich dringend? Auf welchem Weg kommt es an? Wer ist an welchem Abend zuständig? Alles andere wartet bis zum nächsten Arbeitstag. Gibt es noch keine Absprache, sagst du deinem Team, wann du wieder liest, und schaltest Dienstmails auf dem Handy stumm.",
        claims: [
          {
            statement: "Klärt im Team, was dringend ist, auf welchem Weg es kommt und wer zuständig ist.",
            kind: "recommendation",
            refs: ["vbg-erreichbarkeit", "dguv-erholungszeiten"],
          },
        ],
      },
      {
        text: "Zwischen zwei Arbeitstagen liegt in der Regel eine ununterbrochene Ruhezeit von mindestens elf Stunden. Sie beginnt, wenn die tägliche Arbeitszeit endet. Endet Tonis Dienst um 21:30 Uhr, sind elf Stunden um 8:30 Uhr um. Der Weg zwischen Wohnung und Betrieb gehört grundsätzlich zur Ruhezeit. Bei 45 Minuten je Strecke bleiben von elf Stunden also neuneinhalb.",
        claims: [
          {
            statement: "Nach der täglichen Arbeitszeit folgen in der Regel mindestens elf Stunden Ruhezeit (§ 5 Abs. 1 ArbZG).",
            kind: "law",
            refs: ["arbzg-5"],
          },
          {
            statement: "Der Arbeitsweg gehört grundsätzlich zur Ruhezeit.",
            kind: "recommendation",
            refs: ["komnet-fahrzeit"],
          },
        ],
      },
      {
        text: "Das Gesetz kennt Ausnahmen. In der Pflege, in Gaststätten, im Verkehr und in einigen anderen Bereichen darf die Ruhezeit um bis zu eine Stunde kürzer sein, wenn dafür innerhalb von vier Wochen oder eines Kalendermonats eine andere mindestens zwölf Stunden dauert. Tarifverträge können unter Bedingungen um bis zu zwei Stunden kürzen, und für Rufbereitschaft und Pflege gibt es weitere Regeln. Ob ein kurzer Wechsel erlaubt ist, kannst du deshalb oft nicht allein beurteilen. Frag den Betriebs- oder Personalrat oder die Arbeitsschutzbehörde deines Landes.",
        claims: [
          {
            statement: "Kürzere Ruhezeiten sind in bestimmten Bereichen erlaubt, müssen aber ausgeglichen werden.",
            kind: "law",
            refs: ["arbzg-5", "arbzg-7"],
          },
          {
            statement: "Über das Arbeitszeitgesetz wachen die Behörden der Länder.",
            kind: "law",
            refs: ["arbzg-17"],
          },
        ],
      },
      {
        text: "Und die Nachricht am Abend? 2023 entschied das Bundesarbeitsgericht über einen Notfallsanitäter, der nach den Regeln seines Betriebs eine SMS mit dem Dienstbeginn lesen musste. Das kurze Lesen unterbrach seine Ruhezeit nicht. Entschieden wurde nur über das Lesen. Was bei einer Antwort oder einem Anruf gilt, lässt du im Zweifel ebenfalls klären.",
        claims: [
          {
            statement: "Das kurze Lesen einer Dienstplan-SMS unterbrach in einem Fall die Ruhezeit nicht.",
            kind: "law",
            refs: ["bag-2023"],
          },
        ],
      },
    ],
    takeaway:
      "Beende die Arbeit mit einem festen Handgriff und klärt im Team, was dringend ist. Zwischen zwei Arbeitstagen liegen in der Regel elf Stunden Ruhezeit. Ob eine Ausnahme gilt, klären Betriebsrat oder Behörde.",
    safetyNotes: [
      {
        title: "Für wen gilt das Arbeitszeitgesetz?",
        body: "Es gilt für Arbeiterinnen und Arbeiter, Angestellte und Auszubildende ab 18 Jahren. Nicht darunter fallen zum Beispiel leitende Angestellte und Selbstständige. Beamtinnen und Beamte haben eigene Regeln, und für Jugendliche gilt das Jugendarbeitsschutzgesetz. Das hier sind Hinweise, keine Rechtsberatung.",
        refs: ["arbzg-2", "arbzg-18", "bmas-arbeitszeit"],
      },
    ],
    figureId: "after-work-gate",
    lab: "rest-planner",
    quiz: {
      question: "Tonis Dienst endet um 21:30 Uhr. Wann sind elf Stunden Ruhezeit um, und was ist mit dem Heimweg?",
      answer: "Um 8:30 Uhr, und der Heimweg zählt grundsätzlich zur Ruhezeit.",
      wrong: [
        "Um 9:15 Uhr, denn die Zeit läuft erst ab der eigenen Haustür.",
        "Um 7:30 Uhr, denn in der Pflege genügen immer zehn Stunden.",
      ],
      explanation:
        "Die Ruhezeit beginnt mit dem Ende der täglichen Arbeitszeit. Zehn Stunden sind in der Pflege nur mit Ausgleich möglich, und der Heimweg verkürzt nicht die Ruhezeit, sondern das, was dir davon bleibt.",
    },
    workshop: {
      kind: "classify",
      title: "Was darf am Abend noch durch?",
      instruction: "Stell dir das Tor zwischen Arbeit und Zuhause vor. Entscheide bei jedem Fall, wohin er gehört.",
      categories: ["Kommt heute noch durch", "Wartet bis zum nächsten Arbeitstag", "Muss erst geregelt werden"],
      entries: [
        {
          text: "Alex hat heute wie abgesprochen Rufbereitschaft, und wegen eines Serverausfalls klingelt das Telefon.",
          target: 0,
          feedback: "Vereinbarter Abend, vereinbarter Weg: Dafür ist die Absprache da.",
        },
        {
          text: "Laut Betriebsregel liest Toni am Vortag kurz nach, wann der Dienst beginnt.",
          target: 0,
          feedback: "Kurz lesen, und dann ist wieder Feierabend.",
        },
        {
          text: "Eine Kollegin fragt per Mail, welche Farbe das neue Logo bekommen soll.",
          target: 1,
          feedback: "Morgen ist die Antwort genauso gut.",
        },
        {
          text: "Um 22 Uhr schickt der Chef eine Idee mit dem Zusatz „nur zur Info“.",
          target: 1,
          feedback: "Eine Information ohne Eile muss niemand am Abend lesen.",
        },
        {
          text: "Die Leitung schreibt jeden Abend in die Gruppe und erwartet Antworten. Abgesprochen ist nichts.",
          target: 2,
          feedback: "Hier fehlt eine Regel: Was ist dringend, und wer ist zuständig?",
        },
        {
          text: "Auf Spätdienst folgt immer wieder Frühdienst, mit nur acht Stunden dazwischen.",
          target: 2,
          feedback: "Ob dafür eine Ausnahme gilt, klären Betriebsrat oder Arbeitsschutzbehörde.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Alex arbeitet am Küchentisch. Der Laptop bleibt nach der Arbeit offen stehen, und beim Kochen liest Alex noch Mails. Bau für Alex einen Übergang in den Feierabend mit höchstens drei Handgriffen.",
        hints: [
          "Was soll morgen nicht vergessen werden?",
          "Was erinnert Alex am Abend an die Arbeit?",
          "Was könnte den Heimweg ersetzen?",
        ],
        model:
          "Um 17:20 Uhr schreibt Alex die offenen Punkte für morgen auf. Dann klappt Alex den Laptop zu und legt ihn in den Schrank, und die Dienstmails auf dem Handy sind stumm. Zum Schluss geht Alex einmal um den Block und kommt sozusagen nach Hause. Das dauert eine Viertelstunde und ist jeden Tag gleich.",
        criteria: [
          "Offene Punkte werden notiert.",
          "Laptop und Mails sind am Abend aus dem Blick.",
          "Der Übergang ist kurz und lässt sich täglich wiederholen.",
        ],
      },
      2: {
        prompt:
          "Im Dienstplan steht: Spätdienst bis 21:30 Uhr, Frühdienst ab 6 Uhr. Für eine Strecke braucht Toni 45 Minuten. Rechne aus, wie lang die Ruhezeit ist und was davon bleibt. Was kann Toni tun, ohne vorschnell von einem Verstoß zu reden?",
        hints: [
          "Wie viele Stunden liegen zwischen 21:30 Uhr und 6 Uhr?",
          "Welche Wege gehen davon noch ab?",
          "Wer weiß, ob eine Ausnahme gilt?",
        ],
        model:
          "Von 21:30 bis 6 Uhr sind es achteinhalb Stunden Ruhezeit. Zieht Toni zweimal 45 Minuten Weg ab, bleiben sieben Stunden für Essen, Duschen und Schlafen. Das liegt unter elf Stunden, und auch eine Kürzung um eine oder zwei Stunden würde nicht reichen. Weil es für die Pflege weitere Sonderregeln gibt, fragt Toni den Betriebsrat oder die Arbeitsschutzbehörde, was hier gilt. Der Leitung schlägt Toni vor, einen der beiden Dienste zu tauschen.",
        criteria: [
          "Achteinhalb Stunden Ruhezeit und sieben Stunden, die bleiben, sind richtig ausgerechnet.",
          "Du nennst mögliche Ausnahmen statt eines sicheren Verstoßes.",
          "Du sagst, wer das klärt, und machst einen Vorschlag.",
        ],
      },
    },
  },
  {
    id: "offene-aufgaben-gruebeln",
    lb: 5,
    title: "Offenes parken, Grübeln unterbrechen",
    subtitle: "Nächster Handgriff, fester Zeitpunkt, ruhigerer Kopf",
    intro:
      "Freitag, 18 Uhr. Kim ist zu Hause, aber im Kopf läuft es weiter: das Angebot für Herrn Yilmaz, der Elternabend, die kaputte Waschmaschine. „Ich arbeite nicht mehr“, sagt Kim, „aber fertig bin ich auch nicht.“",
    paragraphs: [
      {
        text: "Unerledigtes meldet sich, auch wenn du gerade etwas ganz anderes tust. In einer Versuchsreihe störten unfertige Vorhaben beim Lesen und beim Rätseln. Ein Teil der Leute durfte vorher einen genauen Plan dafür aufschreiben. Bei ihnen verschwand die Störung, obwohl noch nichts erledigt war.",
        claims: [
          {
            statement: "Ein genauer Plan nahm unfertigen Vorhaben in Versuchen die störende Wirkung.",
            kind: "experiment",
            refs: ["masicampo-2011", "smit-2016"],
          },
        ],
      },
      {
        text: "Im Berufsalltag klappt das nicht bei allen gleich gut. 103 Beschäftigte hielten fest, was am Ende des Arbeitstags offen blieb. Einige schrieben dazu, wo, wann und wie sie weitermachen. Beim Abschalten half das vor allem denen, die sonst schlecht von der Arbeit loskommen.",
        claims: [
          {
            statement: "Pläne für offene Aufgaben halfen beim Abschalten, vor allem Menschen, denen es sonst schwerfällt.",
            kind: "experiment",
            refs: ["smit-2016"],
          },
        ],
      },
      {
        text: "Daraus wird dein Parkplatz. Schreib jede offene Sache auf, dahinter den nächsten Handgriff und einen Zeitpunkt. „Waschmaschine“ kreist weiter. „Samstag um 10 Uhr den Kundendienst anrufen“ steht. Fünf Minuten genügen, am besten noch vor dem Feierabend. Auch kurz vor dem Schlafen kann das gehen: In einem Schlaflabor schliefen junge Erwachsene schneller ein, wenn sie fünf Minuten lang Aufgaben für die nächsten Tage notierten statt Erledigtes.",
        claims: [
          {
            statement: "Notiere zu jeder offenen Sache den nächsten Handgriff und einen Zeitpunkt.",
            kind: "recommendation",
            refs: ["smit-2016", "masicampo-2011"],
          },
          {
            statement: "57 junge Erwachsene, eine Nacht im Labor: Nach einer Aufgabenliste kam der Schlaf schneller.",
            kind: "experiment",
            refs: ["scullin-2018"],
          },
        ],
      },
      {
        text: "Nachdenken ist nicht gleich Grübeln. Beim Lösen suchst du einen nächsten Schritt, und irgendwann hast du ihn. Beim Grübeln drehen sich dieselben Sätze im Kreis: „Warum habe ich das bloß gesagt?“ 59 Beschäftigte beantworteten zwölf Wochen lang jeden Freitag und Montag Fragen dazu. Blieb viel liegen, schliefen sie am Wochenende schlechter, und zwar über das sorgenvolle Grübeln. Das Nachdenken über Lösungen hing nicht mit schlechterem Schlaf zusammen.",
        claims: [
          {
            statement: "Unerledigtes ging über sorgenvolles Grübeln mit schlechterem Schlaf am Wochenende einher.",
            kind: "association",
            refs: ["syrek-2017"],
          },
        ],
      },
      {
        text: "Merkst du, dass du kreist, dann frag dich: Kann ich heute Abend noch etwas daran tun? Wenn ja, erledige es oder schreib den nächsten Handgriff auf. Wenn nein, bekommt die Sache einen Zeitpunkt, und du tust etwas, das dich ganz beansprucht. Kommt der Gedanke wieder, sagst du dir: „Steht auf dem Zettel.“ Das klappt nicht an jedem Abend, und das ist normal.",
        claims: [
          {
            statement: "Frag beim Kreisen, ob du heute noch etwas tun kannst. Sonst bekommt die Sache einen Zeitpunkt.",
            kind: "recommendation",
            refs: ["smit-2016", "syrek-2017"],
          },
        ],
      },
    ],
    takeaway:
      "Schreib zu jeder offenen Sache den nächsten Handgriff und einen Zeitpunkt auf. Kreist ein Gedanke trotzdem, frag dich, ob du heute noch etwas tun kannst. Wenn nicht, wartet er auf dem Zettel.",
    safetyNotes: [
      {
        title: "Das Grübeln hört nicht auf?",
        body: "Grübelst du seit Wochen, schläfst deshalb schlecht oder hast kaum noch Freude, dann reicht ein Zettel nicht. Mach einen Termin in der Hausarztpraxis oder in einer psychotherapeutischen Sprechstunde, die 116 117 vermittelt. Denkst du daran, dir das Leben zu nehmen, dann hol dir noch heute Hilfe: in einer Praxis, einer psychiatrischen Klinik oder beim Krisendienst. Bei akuter Gefahr rufst du die 112. Zum Reden ist die TelefonSeelsorge Tag und Nacht da: 0800 1110111.",
        refs: ["iqwig-schlaf", "iqwig-depression", "116117", "sdd-akut", "telefonseelsorge"],
      },
    ],
    figureId: "thought-parking",
    quiz: {
      question: "Kim denkt auch am Abend noch an die kaputte Waschmaschine. Was macht den Kopf am ehesten frei?",
      answer: "Aufschreiben: „Samstag um 10 Uhr den Kundendienst anrufen.“",
      wrong: [
        "Sich fest vornehmen, bis morgen nicht mehr daran zu denken.",
        "Alles aufzählen, was in dieser Woche schon erledigt wurde.",
      ],
      explanation:
        "Ein Handgriff mit Zeitpunkt macht aus der kreisenden Sorge einen Plan. Nur daran nicht denken zu wollen, lässt die Sache offen, und eine Liste mit Erledigtem sagt nichts über die Waschmaschine.",
    },
    workshop: {
      kind: "classify",
      title: "Lösen, grübeln oder schon geparkt?",
      instruction: "Gibt es einen nächsten Schritt? Steht er schon mit Zeitpunkt fest? Oder dreht sich der Gedanke im Kreis?",
      categories: ["Lösen", "Grübeln", "Geparkt"],
      entries: [
        {
          text: "Kim überlegt, wer die Waschmaschine reparieren könnte, und sucht eine Nummer heraus.",
          target: 0,
          feedback: "Kim sucht einen nächsten Schritt und findet ihn.",
        },
        {
          text: "Toni vergleicht zwei Dienstpläne und streicht den ungünstigeren.",
          target: 0,
          feedback: "Am Ende steht eine Entscheidung.",
        },
        {
          text: "„Warum passiert so etwas immer mir?“ Kim denkt es heute zum zehnten Mal.",
          target: 1,
          feedback: "Auf diese Frage gibt es keinen nächsten Schritt.",
        },
        {
          text: "Alex spielt das Gespräch mit der Chefin immer wieder durch und findet kein Ende.",
          target: 1,
          feedback: "Derselbe Film läuft von vorn, ohne dass etwas herauskommt.",
        },
        {
          text: "„Angebot: Montag um 9 Uhr die Zahlen heraussuchen.“ Der Zettel liegt in der Tasche.",
          target: 2,
          feedback: "Handgriff und Zeitpunkt stehen fest.",
        },
        {
          text: "„Elternabend: Donnerstag in der Mittagspause absagen.“ So steht es im Kalender.",
          target: 2,
          feedback: "Der Kalender merkt es sich, der Kopf darf loslassen.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim nimmt drei offene Sachen mit in den Abend: das Angebot für Herrn Yilmaz, den Elternabend am Donnerstag und die kaputte Waschmaschine. Leg für jede einen Parkplatz an.",
        hints: [
          "Was ist jeweils der nächste Handgriff, nicht die ganze Aufgabe?",
          "Wann genau passt er in Kims Woche?",
          "Woran merkt Kim, dass der Zettel vollständig ist?",
        ],
        model:
          "Angebot: Montag um 9 Uhr die Zahlen heraussuchen. Elternabend: Mittwoch in der Mittagspause eine andere Familie bitten, mitzuschreiben. Waschmaschine: Samstag um 10 Uhr den Kundendienst anrufen. Der Zettel hängt am Kühlschrank. Bei jeder Sache stehen ein Handgriff und ein Zeitpunkt, mehr muss Kim heute nicht wissen.",
        criteria: [
          "Jede der drei Sachen hat einen kleinen nächsten Handgriff.",
          "Bei jeder steht ein Zeitpunkt.",
          "Die Aufgaben selbst müssen heute nicht fertig werden.",
        ],
      },
      2: {
        prompt:
          "Den dritten Abend in Folge liegt Alex wach und denkt: „Warum habe ich das in der Besprechung bloß gesagt?“ Ist das Lösen oder Grübeln? Was könnte Alex jetzt tun, und ab wann wäre Hilfe sinnvoll?",
        hints: [
          "Führt die Frage zu einem nächsten Schritt?",
          "Was lässt sich heute Nacht noch ändern?",
          "Wie lange dürfte das so weitergehen?",
        ],
        model:
          "Das ist Grübeln, denn die Frage führt zu keinem nächsten Schritt. Alex kann heute Nacht nichts daran ändern. Also kommt auf den Zettel: „Morgen um 10 Uhr kurz mit der Chefin sprechen und den Satz richtigstellen.“ Danach hört Alex zum Beispiel ein ruhiges Hörbuch, das den Kopf beschäftigt. Geht das Grübeln über Wochen so weiter oder kostet es regelmäßig Schlaf, macht Alex einen Termin in der Hausarztpraxis.",
        criteria: [
          "Du erkennst das Grübeln und begründest es.",
          "Aus der Sorge wird ein Handgriff mit Zeitpunkt.",
          "Du sagst, wann ärztliche Hilfe sinnvoll ist.",
        ],
      },
    },
  },
  {
    id: "zubettgehen-sekundenschlaf",
    lb: 5,
    title: "Zu spät ins Bett, zu müde am Steuer",
    subtitle: "Drei Muster am Abend und eine klare Regel für die Fahrt",
    intro:
      "Alex wollte um 23 Uhr schlafen, und jetzt ist es halb eins. Toni sitzt nach dem Spätdienst im Auto, und die Augen fallen zu. Müde sind beide. Bei Toni geht es aber in den nächsten Minuten um Leben und Tod.",
    paragraphs: [
      {
        text: "Viele gehen später ins Bett, als sie wollten, obwohl nichts sie aufhält. Wer das Schlafengehen oft aufschiebt, berichtet im Schnitt häufiger von zu wenig Schlaf. Nicht jede kurze Nacht ist aber selbst gemacht. Schichtdienst, kleine Kinder und Pflege lassen oft keine Wahl.",
        claims: [
          {
            statement: "Wer das Schlafengehen aufschiebt, berichtet häufiger von zu wenig Schlaf.",
            kind: "association",
            refs: ["kroese-2014"],
          },
        ],
      },
      {
        text: "In 17 ausführlichen Gesprächen fanden Forschende drei Muster. Erstens die Zeit für dich: Der Tag gehörte den anderen, also holst du dir die Nacht. Zweitens die vergessene Zeit: Eine Serie oder ein Spiel hält dich fest, und plötzlich ist es eins. Drittens das Warten auf den Schlaf: Du bleibst absichtlich auf, weil du sonst wach liegst.",
        claims: [
          {
            statement: "Gespräche ordnen das späte Zubettgehen in drei Muster. Wie häufig sie sind, zeigen sie nicht.",
            kind: "recommendation",
            refs: ["nauts-2019", "nauts-2016"],
          },
        ],
      },
      {
        text: "Jedes Muster braucht etwas anderes. Fehlt dir Zeit für dich, such sie schon tagsüber oder am frühen Abend, und seien es zwanzig Minuten. Vergisst du die Zeit, stell einen Wecker fürs Aufhören, bevor du anfängst. Dazu passt ein Wenn-Dann-Plan: „Wenn der Wecker um 22:30 Uhr klingelt, putze ich die Zähne.“ Die Belege sind gemischt. In einem Versuch mit 69 Lehrkräften schlief die Gruppe mit solchen Plänen länger als die Vergleichsgruppe. Eingeteilt wurde dort nach Schulen, nicht per Los. In einem Versuch mit 80 Hochschulbeschäftigten brachte eine ähnliche Methode nichts zusätzlich.",
        claims: [
          {
            statement: "Schaff dir früher am Tag Zeit für dich, und lass dich von einem Wecker ans Weglegen erinnern.",
            kind: "recommendation",
            refs: ["spektrum-bett", "cleveland-bett"],
          },
          {
            statement: "Wenn-Dann-Pläne für den Schlaf halfen in einem Versuch und brachten in einem anderen keinen Vorteil.",
            kind: "experiment",
            refs: ["schmidt-2023-lehrkraefte", "schmidt-2023-mcii"],
          },
        ],
      },
      {
        text: "Beim dritten Muster hilft Disziplin nicht. Bleibst du auf, weil du sonst lange wach liegst, kann eine Schlafstörung dahinterstecken. Davon spricht man, wenn der Schlaf in mindestens drei Nächten pro Woche und länger als einen Monat so schlecht ist, dass die Lebensqualität leidet. Dann ist die Hausarztpraxis die richtige Adresse. Oft wird eine kognitive Verhaltenstherapie empfohlen. Verschreibungspflichtige Schlafmittel können schnell abhängig machen.",
        claims: [
          {
            statement: "Schlechter Schlaf in drei Nächten pro Woche über mehr als einen Monat gehört ärztlich abgeklärt.",
            kind: "recommendation",
            refs: ["iqwig-schlaf"],
          },
        ],
      },
      {
        text: "Am Steuer gibt es nichts abzuwägen. Nach 17 Stunden ohne Schlaf reagierst du etwa so schlecht wie mit 0,5 Promille. Fallen dir die Augen zu, hältst du am nächsten sicheren Platz an und schläfst 10 bis 20 Minuten. Bist du danach noch schläfrig, fährst du nicht weiter und gibst die Fahrt ab. Offene Fenster und laute Musik helfen nicht. Ein Kaffee vor dem Kurzschlaf ist in Ordnung, ersetzen kann er den Schlaf nicht.",
        claims: [
          {
            statement: "Gegen Müdigkeit am Steuer hilft Schlaf. Fenster, Musik oder Kaffee allein genügen nicht.",
            kind: "recommendation",
            refs: ["dvr-hellwach", "dguv-muedigkeit", "adac-sekundenschlaf"],
          },
        ],
      },
      {
        text: "Noch besser entscheidest du vor der Fahrt. Nach einer kurzen Nacht und einem langen Dienst nimmst du den Bus, fährst bei jemandem mit, lässt dich abholen oder schläfst erst. Wer zu müde ist, um sicher zu fahren, und dadurch andere gefährdet, kann sich strafbar machen.",
        claims: [
          {
            statement: "Schichtarbeit und Fahrten zur Schlafenszeit erhöhen die Gefahr von Sekundenschlaf.",
            kind: "recommendation",
            refs: ["runter-vom-gas"],
          },
          {
            statement: "Fahren trotz körperlicher Mängel kann strafbar sein, wenn andere dadurch gefährdet werden (§ 315c StGB).",
            kind: "law",
            refs: ["stgb-315c"],
          },
        ],
      },
    ],
    takeaway:
      "Frag dich, warum du spät ins Bett gehst: Zeit für dich, Zeit vergessen oder Angst vor dem Wachliegen. Jedes Muster braucht etwas anderes. Am Steuer gilt immer: Fallen die Augen zu, hältst du sofort sicher an.",
    safetyNotes: [
      {
        title: "Schläfrig am Steuer: sofort sicher anhalten",
        body: "Kämpfst du gegen den Schlaf, hältst du sofort sicher an oder fährst gar nicht erst los. Dann 10 bis 20 Minuten schlafen. Bist du danach noch schläfrig, gibst du die Fahrt ab.",
        refs: ["dvr-hellwach", "dguv-muedigkeit", "adac-sekundenschlaf"],
      },
    ],
    figureId: "late-bedtime-and-drive",
    quiz: {
      question: "Toni hat auf dem Parkplatz 15 Minuten geschlafen, und die Augen fallen immer noch zu. Was jetzt?",
      answer: "Nicht weiterfahren, sondern sich abholen lassen oder ein Taxi rufen.",
      wrong: [
        "Einen starken Kaffee trinken und die letzten Kilometer langsam fahren.",
        "Das Fenster öffnen, laute Musik anmachen und vorsichtig weiterfahren.",
      ],
      explanation:
        "Der Kurzschlaf hat nicht gereicht, also ist die Fahrt für Toni vorbei. Kaffee, frische Luft und Musik verhindern Sekundenschlaf nicht, auch nicht auf den letzten Kilometern.",
    },
    workshop: {
      kind: "classify",
      title: "Welches Muster steckt dahinter?",
      instruction: "Warum geht die Person so spät ins Bett? Achte auf den Grund, nicht auf die Uhrzeit.",
      categories: ["Zeit für sich nehmen", "Die Zeit vergessen", "Auf den Schlaf warten"],
      entries: [
        {
          text: "Das Kind schläft endlich. „Jetzt bin ich dran“, sagt Kim und bleibt bis Mitternacht auf.",
          target: 0,
          feedback: "Kim holt sich nachts, was am Tag gefehlt hat.",
        },
        {
          text: "Nach zwölf Stunden für andere will Toni wenigstens eine Stunde selbst bestimmen.",
          target: 0,
          feedback: "Es geht um eigene Zeit. Früher am Abend täte sie genauso gut.",
        },
        {
          text: "Sam schaut auf und erschrickt: Das Spiel läuft schon seit drei Stunden.",
          target: 1,
          feedback: "Hier hilft ein Wecker, der vor dem Spiel gestellt wird.",
        },
        {
          text: "Alex klickt von Video zu Video und hat keine Uhr im Blick.",
          target: 1,
          feedback: "Niemand hat sich für halb zwei entschieden, es ist passiert.",
        },
        {
          text: "Alex bleibt auf, bis die Augen zufallen, weil das Wachliegen im Bett so quält.",
          target: 2,
          feedback: "Der Grund ist das Einschlafen, nicht das Vergnügen.",
        },
        {
          text: "Eine Nachbarin geht seit Wochen erst um zwei ins Bett, weil vorher kein Schlaf kommt.",
          target: 2,
          feedback: "Über Wochen gehört das in die Hausarztpraxis.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Kim sitzt fast jeden Abend bis ein Uhr auf dem Sofa und sagt: „Das ist die einzige Zeit, die mir gehört.“ Morgens ist Kim todmüde. Welches Muster ist das, und welche Gegenmaßnahme passt dazu?",
        hints: [
          "Was bekommt Kim in diesen Stunden, das am Tag fehlt?",
          "Würde ein strenger Wecker das Problem lösen?",
          "Wo am früheren Abend wäre Platz für eigene Zeit?",
        ],
        model:
          "Kim nimmt sich nachts Zeit für sich. Ein Wecker allein würde diese Zeit nur wegnehmen. Besser kommt sie nach vorn: Sobald das Kind schläft, gehören die ersten dreißig Minuten Kim, und die Wäsche wartet. Mittwochs kommt Toni und bleibt eine Stunde beim Kind, damit Kim spazieren gehen kann. Dann fällt es leichter, um elf Schluss zu machen.",
        criteria: [
          "Du erkennst das Muster: Zeit für sich nehmen.",
          "Kim bekommt eigene Zeit am früheren Abend.",
          "Du verlangst nicht einfach mehr Disziplin.",
        ],
      },
      2: {
        prompt:
          "Nach einem Doppeldienst will Toni um 23 Uhr noch 40 Kilometer nach Hause fahren und hat schon zweimal die Augen zugehabt. Eine Kollegin sagt: „Mach das Fenster auf, dann geht das schon.“ Was antwortest du, was tut Toni heute, und was ändert Toni für die nächsten Wochen?",
        hints: [
          "Was hilft gegen Sekundenschlaf und was nicht?",
          "Welche Wege nach Hause gibt es ohne eigenes Fahren?",
          "Was müsste sich am Dienstplan oder am Heimweg ändern?",
        ],
        model:
          "Ein offenes Fenster verhindert keinen Sekundenschlaf. Toni fährt heute nicht selbst, sondern nimmt den Bus oder ein Taxi oder lässt sich abholen. Wäre Toni schon unterwegs, hieße es: am nächsten sicheren Platz anhalten, 10 bis 20 Minuten schlafen und die Fahrt abgeben, wenn die Müdigkeit bleibt. Für die nächsten Wochen verabredet Toni nach Spätdiensten eine Fahrgemeinschaft und spricht die Doppeldienste bei der Leitung an.",
        criteria: [
          "Du widersprichst dem Rat mit dem Fenster.",
          "Toni fährt heute nicht selbst.",
          "Du planst etwas für die nächsten Wochen.",
        ],
      },
    },
  },
];
