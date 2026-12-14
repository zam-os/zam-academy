import { topic } from "./topic";

export const schutzziele = topic({
  "id": "schutzziele",
  "title": "Schutzziele und Gefährdungen",
  "subtitle": "Eine Schulbücherei auf Daten- und Dienstausfälle prüfen",
  "paragraphs": [
    "Vertraulichkeit schützt vor unbefugtem Lesen, Integrität vor unbemerkter Veränderung, Verfügbarkeit hält Daten und Dienste nutzbar und Authentizität prüft Echtheit von Identitäten oder Nachrichten. Für jedes Ziel prüfst du eine konkrete Bedrohung und die Wirkung einer Maßnahme.",
    "Gefährdungen entstehen durch höhere Gewalt wie Blitzschlag, organisatorische Mängel wie fehlende Vertretung, menschliche Fehler wie Passwortpreisgabe, technisches Versagen oder vorsätzliche Handlungen wie Schadprogramme und DDoS. Organisatorische Regeln, technische Maßnahmen und physische Zugangskontrolle greifen ineinander. Firewalls begrenzen Netzwerkverkehr; Verschlüsselung, Virenschutz und Sandbox übernehmen andere Aufgaben."
  ],
  "example": "<p>Die Ausleihe erhält eine gefälschte Rückgabenachricht. Eine Identitäts- und Herkunftsprüfung unterstützt die Authentizität. Ein Wiederherstellungstest prüft Verfügbarkeit nach einem Ausfall. Backups brauchen Zeit und Platz; ein erreichbares Backup kann durch denselben Vorfall betroffen sein.</p>",
  "rule": "Beschreibe erst Ziel und Bedrohung, prüfe dann Maßnahme, Kosten und Restrisiko.",
  "terms": [
    [
      "Integrität",
      "Daten bleiben korrekt und unerlaubte Änderungen fallen auf."
    ],
    [
      "Authentizität",
      "Die vorgebliche Identität oder Herkunft erweist sich als echt."
    ]
  ],
  "quiz": [
    "Welches Ziel betrifft eine Nachricht von einem falschen Absender unmittelbar?",
    "Authentizität",
    "Verfügbarkeit",
    "Speicherkapazität",
    "Geprüft wird die Echtheit des Absenders."
  ],
  "diagram": "shield",
  "experiments": [
    [
      "Stelle ein Wiederanlaufkonzept für Plattenausfall zusammen.",
      [
        "Bildschirm sperren",
        "Nur Protokoll ablegen",
        "Backup zurückspielen und testen"
      ],
      [
        "Bedient nur lokalen Zugriff",
        "Der Datenbestand bleibt verloren",
        "Die Wiederherstellung wird nachgewiesen"
      ]
    ],
    [
      "Verhindere Einsicht durch unbeaufsichtigte Besucher.",
      [
        "Backup testen",
        "CPU tauschen",
        "Bildschirm sperren und Raumzugang regeln"
      ],
      [
        "Die Einsicht bleibt möglich",
        "Die Ursache ändert sich nicht",
        "Die Maßnahme schützt Vertraulichkeit"
      ]
    ],
    [
      "Erkenne eine gefälschte Rückgabemeldung.",
      [
        "Nur freien Speicher prüfen",
        "Schriftart kontrollieren",
        "Herkunft authentifizieren"
      ],
      [
        "Die Nachricht bleibt ungeprüft",
        "Aussehen belegt keine Echtheit",
        "Die vorgesehene Absenderidentität wird geprüft"
      ]
    ]
  ],
  "guided": [
    [
      "Welches Ziel ist bei unbemerktem Ändern von Leihfristen verletzt?",
      "Integrität",
      "Verfügbarkeit",
      "Nur physischer Zugang",
      "Der Dateninhalt wurde unerlaubt verändert.",
      "Prüfe, was mit den Daten passiert ist."
    ],
    [
      "Zu welcher Kategorie gehört der Ausfall einer SSD ohne Fremdeinwirkung?",
      "Technisches Versagen",
      "Menschliche Fehlhandlung",
      "Vorsätzliche Handlung",
      "Ein Bauteil ist ungeplant ausgefallen.",
      "Suche die unmittelbare Gefährdungsursache."
    ]
  ],
  "transfer": [
    [
      "Ein Dienst weist viele Lastfehler auf, Anmeldungen bleiben echt. Welches Ziel hat bei der Störung Vorrang?",
      "Verfügbarkeit",
      "Authentizität",
      "Keines der Schutzziele",
      "Berechtigte Personen können den Dienst nicht zuverlässig nutzen.",
      "Frage, ob der Dienst erreichbar ist."
    ],
    [
      "Ein Anbieter erhält eine Meldung über einen Produktfehler. Welche Abwägung passt zur koordinierten Offenlegung?",
      "Zeit für Abhilfe und rechtzeitige Information der Betroffenen abwägen",
      "Immer alle Einzelheiten sofort veröffentlichen",
      "Jede Information dauerhaft zurückhalten",
      "Frühwarnung und Zeit für eine Korrektur berühren unterschiedliche Interessen.",
      "Beziehe mögliche Schäden und Schutzmöglichkeiten ein."
    ]
  ]
});

export const datenschutz = topic({
  "id": "datenschutz",
  "title": "Datenschutz und Interessenabwägung",
  "subtitle": "Welche Angaben braucht eine Schulveranstaltung wirklich?",
  "paragraphs": [
    "Für personenbezogene Daten gilt im Anwendungsbereich der DSGVO: Verarbeitung braucht eine Rechtsgrundlage. Einwilligung ist eine mögliche Grundlage. Zweckbindung begrenzt die Verwendung; Datenminimierung beschränkt sie auf erforderliche Angaben. Betroffene können etwa Auskunft und Berichtigung verlangen; Löschung hat Bedingungen und Ausnahmen.",
    "Datenschutz wägt Personenrechte gegen legitime wirtschaftliche oder öffentliche Interessen ab. Prüfe Zweck, Erforderlichkeit, Alternativen, Zugriffskreis und Speicherdauer. Vertraulichkeit und Integrität stützen diese Regeln, ersetzen aber die Prüfung der Rechtmäßigkeit nicht."
  ],
  "example": "<p>Für die Platzverteilung einer Veranstaltung wird ein Name und eine Kontaktmöglichkeit benötigt. Eine Veröffentlichung privater Kontakte bräuchte eine getrennte Rechtfertigung. In einer Fahndungs-Diskussion kannst du Nutzen, Reichweite, Dauer, Gefahr einer Fehlzuordnung und Möglichkeiten zur Rücknahme gegeneinander abwägen.</p><p>Zum Nachlesen in der BfDI-Ausgabe „DSGVO – BDSG“: <a href=\"https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile&amp;v=18#page=148\" target=\"_blank\" rel=\"noopener\">Art. 5 und 6 (PDF)</a> und <a href=\"https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile&amp;v=18#page=161\" target=\"_blank\" rel=\"noopener\">Art. 15 bis 17 (PDF)</a>.</p>",
  "rule": "Kläre Zweck und Rechtsgrundlage. Beschränke Daten, Zugriffe und Speicherdauer auf das, was für den Zweck erforderlich ist.",
  "terms": [
    [
      "Datenminimierung",
      "Erhebe und nutze nur die erforderlichen personenbezogenen Angaben."
    ],
    [
      "Zweckbindung",
      "Eine Erhebung dient festgelegten legitimen Zwecken."
    ]
  ],
  "quiz": [
    "Was gehört zur Datenminimierung?",
    "Für den konkreten Zweck erforderliche Angaben erheben.",
    "Vorsorglich alle denkbaren Angaben sammeln.",
    "Jede Angabe verschlüsseln und dauerhaft speichern.",
    "Ein sicherer Speicher allein erklärt noch keinen Bedarf."
  ],
  "diagram": "shield",
  "experiments": [
    [
      "Plane eine Platzreservierung mit minimalen Daten.",
      [
        "Gesundheitsdaten anfordern",
        "Adressen aller Familien abfragen",
        "Name und nötiger Kontakt"
      ],
      [
        "Die Zusatzdaten brauchen eine eigene Begründung",
        "Die Zusatzdaten sind hier nicht nötig",
        "Die gewählten Daten passen zur Reservierung"
      ]
    ],
    [
      "Gib einer Person eine Möglichkeit zur Korrektur.",
      [
        "Falsche Angabe stehen lassen",
        "Angabe öffentlich aushängen",
        "Berichtigungsweg anbieten"
      ],
      [
        "Unrichtige Daten bestehen fort",
        "Zugriff wird ausgeweitet",
        "Betroffene können Berichtigung verlangen"
      ]
    ],
    [
      "Wäge den Zweck eines öffentlichen Aufrufs ab.",
      [
        "Nur Reichweite maximieren",
        "Nur Technik bewerten",
        "Nutzen, Eingriff und Dauer abwägen"
      ],
      [
        "Die Folgen für Betroffene bleiben offen",
        "Die Rechtsfrage bleibt offen",
        "Beide Interessen werden nachvollziehbar"
      ]
    ]
  ],
  "guided": [
    [
      "Welcher Begriff erklärt, warum Anmeldedaten nicht automatisch in einen Werbeverteiler wandern?",
      "Zweckbindung",
      "Portabilität",
      "Nebenläufigkeit",
      "Die ursprüngliche Verarbeitung hatte einen anderen Zweck.",
      "Vergleiche ursprünglichen und neuen Zweck."
    ],
    [
      "Welches Recht passt zu einem falsch gespeicherten Namen?",
      "Berichtigung",
      "Unbegrenzte Speicherung",
      "Öffentliche Einsicht aller",
      "Die betroffene Person kann die Korrektur verlangen.",
      "Suche das Recht für unrichtige Daten."
    ]
  ],
  "transfer": [
    [
      "Eine Firma braucht aggregierte Besuchszahlen. Welche Fassung senkt den Eingriff?",
      "Tageszahlen ohne Personenzuordnung",
      "Vollständige Namen auf Vorrat",
      "Offene Veröffentlichung der Rohdaten",
      "Die Tageszahl erfüllt den Zweck ohne identifizierende Rohdaten im Bericht.",
      "Frage, welche Datenform genügt."
    ],
    [
      "Genügt Verschlüsselung allein, um personenbezogene Daten für beliebige Zwecke zu verwenden?",
      "Nein, die Rechtsgrundlage und der Zweck bleiben zu prüfen.",
      "Ja, weil Verschlüsselung die Daten immer anonym macht.",
      "Ja, sobald Dateien verfügbar sind.",
      "Schutz und Rechtmäßigkeit beantworten verschiedene Fragen.",
      "Vertraulichkeit ist ein technisches Schutzziel."
    ]
  ]
});

export const mvc = topic({
  "id": "mvc",
  "title": "Bibliotheken, Oberfläche und MVC",
  "subtitle": "Einen Verleihzähler mit sichtbarer Rückmeldung entwerfen",
  "paragraphs": [
    "Bei Model–View–Controller verwaltet das Modell Zustand und Fachregeln. Die View stellt den Zustand dar. Der Controller setzt Eingaben in Modelloperationen um. Das Observer-Muster meldet Änderungen an registrierte Beobachter; beispielsweise aktualisiert eine View ihre Anzeige.",
    "Programmbibliotheken liefern Bausteine für Listen, Oberflächen, Taktgeber und dauerhafte Speicherung. Die Dokumentation zeigt erwartete Parameter, Rückgabewert und Fehlerfälle. Prüfe eine Oberfläche auf Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit und Erwartungskonformität. Ein klar beschrifteter Button und ein sichtbarer Status helfen dabei."
  ],
  "example": "<pre><code>button.addEventListener(\"click\", () =&gt; {\n  model.ausleihen();\n  bildschirm.textContent = model.status();\n});</code></pre><p>Das Ereignis stammt vom DOM-Button. Das Modell prüft die Ausleihe; der sichtbare Status folgt dem neuen Zustand. Ein Observer könnte mehrere Anzeigen nach derselben Änderung benachrichtigen.</p>",
  "rule": "Ein Klick löst eine geprüfte Modelloperation aus. Anzeige und Modellzustand bleiben im Gleichlauf.",
  "terms": [
    [
      "MVC",
      "Trennung von Daten und Regeln, Darstellung und Eingabesteuerung."
    ],
    [
      "Observer",
      "Registrierte Beobachter werden bei einer Änderung benachrichtigt."
    ]
  ],
  "quiz": [
    "Wohin gehört die Regel „Bestand darf nie unter null fallen“?",
    "Ins Modell",
    "Ausschließlich in die View",
    "In die Beschriftung des Buttons",
    "Die Fachregel muss unabhängig von der Oberfläche gelten."
  ],
  "diagram": "project",
  "experiments": [
    [
      "Ordne eine Eingabe korrekt zu.",
      [
        "View verringert Bestand direkt",
        "Modell interpretiert die Mausposition",
        "Controller ruft die Modelloperation"
      ],
      [
        "Fachregel wanderte in die View",
        "Das Modell wäre an das Gerät gekoppelt",
        "Die Eingabe führt zu einer Modellaktion"
      ]
    ],
    [
      "Halte zwei Anzeigen nach einer Änderung aktuell.",
      [
        "Nur eine Anzeige per Zufall ändern",
        "Zwei getrennte Bestände führen",
        "Beide Views über Zustand informieren"
      ],
      [
        "Eine View kann veralten",
        "Die Anzeigen können auseinanderlaufen",
        "Beide Anzeigen zeigen denselben Zustand"
      ]
    ],
    [
      "Mache fehlgeschlagene Ausleihe verständlich.",
      [
        "Button ohne Rückmeldung",
        "Nur Farbe ändern",
        "Meldung „Kein Rad frei“ zeigen"
      ],
      [
        "Der Ausgang bleibt unklar",
        "Die Bedeutung bleibt schwer erkennbar",
        "Der sichtbare Text erklärt das Ergebnis"
      ]
    ]
  ],
  "guided": [
    [
      "Welcher Baustein zeigt die Leihzahl an?",
      "View",
      "Modellregel",
      "Dateisystem",
      "Die View macht den Modellzustand sichtbar.",
      "Trenne Darstellung und Daten."
    ],
    [
      "Was liest du vor dem Aufruf einer Bibliotheksmethode?",
      "Signatur und Verhalten in der Dokumentation",
      "Nur den Klassennamen",
      "Die Farbe der Entwicklungsumgebung",
      "Die Dokumentation nennt Parameter und Fehlerfälle.",
      "Prüfe den Vertrag der Methode."
    ]
  ],
  "transfer": [
    [
      "Welche Änderung hält die Regel „Bestand darf nie negativ sein“ auch bei Tastaturbedienung ein?",
      "Dieselbe Modelloperation aufrufen",
      "Regel zweimal separat in Schaltflächen schreiben",
      "Nur den Mauspfad prüfen",
      "Beide Eingabewege verwenden die gemeinsame Prüfung.",
      "Ordne die Fachregel dem Modell zu."
    ],
    [
      "Ein lokales Inventar verschwindet nach dem Schließen. Welcher Bibliotheksbaustein fehlt möglicherweise?",
      "Persistente Speicherung",
      "Ein Farbthema",
      "Ein weiterer Event-Listener ohne Speicherung",
      "Zustand im Arbeitsspeicher allein bleibt nicht erhalten.",
      "Prüfe die Lebensdauer der Daten."
    ]
  ]
});

export const qualitaet = topic({
  "id": "qualitaet",
  "title": "Softwarequalität, Tests und Refaktorierung",
  "subtitle": "Einen Grenzfall absichern und Code verständlicher machen",
  "paragraphs": [
    "Äußere Qualitätsmerkmale sind etwa Funktionalität, Zuverlässigkeit, Effizienz und Benutzbarkeit. Innere Merkmale wie Änderbarkeit und Übertragbarkeit betreffen die Struktur. Wähle beobachtbare Kriterien. Eine Anmeldung kann funktional korrekt und für Nutzer dennoch schwer verständlich sein.",
    "Ein Komponententest prüft eine Einheit, ein Integrationstest das Zusammenspiel. Manuelle Tests eignen sich etwa für Verständlichkeit, automatisierte Tests für wiederholbare Erwartungen. Beim Debuggen beobachtest du das Programm Schritt für Schritt, um eine Ursache zu finden. Refaktorieren verbessert die interne Struktur bei gleichbleibendem Verhalten."
  ],
  "example": "<p>Im Verleih soll ein Klick bei Bestand 1 zu 0 führen; ein weiterer Klick muss verständlich abgelehnt werden. Prüfe die Regel als Komponententest und Klick, Anzeige und Speicherung gemeinsam als Integrationstest. Extrahiere anschließend doppelte Validierung in eine gemeinsame Methode und führe dieselben Tests erneut aus.</p>",
  "rule": "Ein Test nennt Ausgangslage, Aktion und erwartetes Ergebnis. Refaktorierung erhält das geprüfte Verhalten.",
  "terms": [
    [
      "Integrationstest",
      "Prüft, ob mehrere Komponenten zusammen korrekt arbeiten."
    ],
    [
      "Refaktorierung",
      "Ändert die interne Struktur bei erhaltenem beobachtbarem Verhalten."
    ]
  ],
  "quiz": [
    "Welche Änderung ist eine Refaktorierung?",
    "Zwei gleiche Validierungen zusammenführen bei gleicher Wirkung.",
    "Die Grenze von 0 auf −10 ändern.",
    "Die Ausleihfunktion entfernen.",
    "Die gemeinsame Methode verbessert die Struktur, ohne die Regel zu ändern."
  ],
  "diagram": "project",
  "experiments": [
    [
      "Finde einen Fehler an der unteren Bestandsgrenze.",
      [
        "Nur hohen Bestand prüfen",
        "Keinen Klick ausführen",
        "Bei Bestand 0 ausleihen"
      ],
      [
        "Der Grenzfall bleibt offen",
        "Die Regel wird nicht ausgelöst",
        "Ein negativer Bestand muss verhindert werden"
      ]
    ],
    [
      "Prüfe Zusammenspiel von Button und Anzeige.",
      [
        "Nur eine Funktion isoliert prüfen",
        "Farbdatei lesen",
        "Klick und sichtbares Ergebnis prüfen"
      ],
      [
        "Die Verbindung der Teile bleibt offen",
        "Die Fachaktion wird nicht geprüft",
        "Ein Integrationstest erfasst beide Seiten"
      ]
    ],
    [
      "Verbessere Lesbarkeit bei gleicher Wirkung.",
      [
        "Regel lockern",
        "Test löschen",
        "Validierung als Methode benennen"
      ],
      [
        "Das Verhalten ändert sich",
        "Ein Rückschritt könnte unentdeckt bleiben",
        "Der Aufruf erklärt die Absicht, die Regel bleibt"
      ]
    ]
  ],
  "guided": [
    [
      "Welche Qualitätsfrage betrifft die Nutzeroberfläche?",
      "Ist die Fehlermeldung verständlich?",
      "Ist der Code in drei Module geteilt?",
      "Sind alle internen Namen englisch?",
      "Die Meldung ist Teil der beobachtbaren Benutzbarkeit.",
      "Betrachte die Sicht der Anwender."
    ],
    [
      "Was gibt einen wiederholbaren Nachweis für denselben Grenzfall?",
      "Ein automatisierter Test",
      "Ein Screenshot ohne Ausgangslage",
      "Die Anzahl der Programmzeilen",
      "Er führt dieselbe Aktion mit derselben Erwartung aus.",
      "Achte auf Reproduzierbarkeit."
    ]
  ],
  "transfer": [
    [
      "Ein Fehler tritt nur nach Speichern und erneutem Laden auf. Welche Prüfung ist besonders passend?",
      "Ein Integrationstest von Schreiben und Lesen mit demselben Datensatz",
      "Nur eine Sichtprüfung der Farben",
      "Ein isolierter Test der Button-Beschriftung",
      "Der Fehler liegt im Zusammenspiel entlang des Speicherwegs.",
      "Teste die beteiligten Komponenten gemeinsam."
    ],
    [
      "Eine Umbenennung verbessert Lesbarkeit, bisherige Ergebnisse bleiben gleich. Wie überprüfst du das?",
      "Vorhandene Tests vor und nach der Umbenennung ausführen",
      "Alle erwarteten Werte an den neuen Code anpassen",
      "Nur neue Namen zählen",
      "Dieselben Erwartungen bilden einen Verhaltensvergleich.",
      "Ändere nicht die Soll-Ergebnisse."
    ]
  ]
});

export const projekt = topic({
  "id": "projekt",
  "title": "Vorgehensmodelle und Versionsverwaltung",
  "subtitle": "Ein Inventarprojekt planen, teilen und überprüfen",
  "paragraphs": [
    "Im Wasserfallmodell folgen Analyse, Entwurf, Implementierung, Test, Abnahme, Betrieb und Wartung als Phasen aufeinander. Iterativ-inkrementell bedeutet, dass nutzbare Teile entstehen und Feedback in weitere Runden eingeht. Die agile Idee betont Zusammenarbeit und Reaktion auf Änderungen; User Stories, Aufgaben, Board, Sprints und Retrospektiven unterstützen das.",
    "Entscheide mit Blick auf die Qualität: stabile Anforderungen lassen sich als Phasen und Abnahmen planen; unscharfe Wünsche profitieren von einem frühen testbaren Ausschnitt. Teile Arbeit nach Schnittstellen auf, definiere Meilensteine, halte Entscheidungen und Testnachweise fest und prüfe sowohl Produkt als auch Ablauf.",
    "Mit Versionsverwaltung dokumentiert ein Commit einen zusammengehörigen Schritt; ein Zweig erlaubt parallele Arbeit; ein Merge integriert sie. Kläre vor Übernahme von Medien ihre Nutzungsrechte. Nutze erfundene Datensätze für öffentliche Projektdemos und beschränke tatsächliche Daten auf ihren vorgesehenen Zweck."
  ],
  "example": "<p>Ein Team erstellt die Inventarsuche und die Entnahme getrennt. Es vereinbart eine gemeinsame Schnittstelle für Artikel, integriert mit Testdaten, lässt Mitschüler die Oberfläche ausprobieren und plant nach der Retrospektive eine verständlichere Fehlermeldung.</p>",
  "rule": "Aufgaben, Schnittstellen und überprüfbare Meilensteine machen Zusammenarbeit konkret. Feedback entscheidet über die nächsten Schritte.",
  "terms": [
    [
      "Inkrement",
      "Nutzbarer neuer Teil des Produkts."
    ],
    [
      "Retrospektive",
      "Rückblick auf die Zusammenarbeit, der Verbesserungen für die nächste Runde ableitet."
    ]
  ],
  "quiz": [
    "Was ist ein überprüfbarer Meilenstein?",
    "Ein Artikel lässt sich anlegen, speichern und wiederfinden.",
    "Das Projekt läuft schon eine Weile.",
    "Alle waren einmal im Meeting.",
    "Eine konkrete Fähigkeit lässt sich vorführen und testen."
  ],
  "diagram": "project",
  "experiments": [
    [
      "Liefere früh etwas Nutzbares für Rückmeldungen.",
      [
        "Alles erst am Schluss zeigen",
        "Nur den Namen wählen",
        "Kleines funktionsfähiges Inkrement vorführen"
      ],
      [
        "Rückmeldung kommt spät",
        "Die Bedienung ist nicht prüfbar",
        "Ein kleiner Ablauf lässt sich bereits ausprobieren"
      ]
    ],
    [
      "Integriere zwei parallele Änderungen nachvollziehbar.",
      [
        "Dateien ohne Versionsstand ersetzen",
        "Änderungen in einem fremden Konto ablegen",
        "Zweige zusammenführen und testen"
      ],
      [
        "Arbeit kann verloren gehen",
        "Die Prozessspur fehlt",
        "Commit und Test dokumentieren die Integration"
      ]
    ],
    [
      "Begrenze reale Personendaten in der öffentlichen Demo.",
      [
        "Originaldaten vollständig übernehmen",
        "Kontakte in Kommentare schreiben",
        "Erfundene Testdaten nutzen"
      ],
      [
        "Der Projektzweck rechtfertigt das nicht automatisch",
        "Die Daten bleiben sichtbar",
        "Der Ablauf lässt sich ohne reale Daten zeigen"
      ]
    ]
  ],
  "guided": [
    [
      "Wann betrachtet ein Team in der Retrospektive seinen Prozess?",
      "Nach einer Arbeitsrunde",
      "Nur beim Anlegen eines Benutzers",
      "Nur beim Wechsel des Editors",
      "Der Rückblick liefert konkrete Ideen für die nächste Runde.",
      "Unterscheide Produktdemo und Prozessgespräch."
    ],
    [
      "Was beschreibt eine User Story?",
      "Ein Vorhaben aus Sicht eines Nutzers",
      "Einen Schaltplan",
      "Die Hashes aller Commits",
      "Sie verbindet Rolle, Bedarf und Nutzen.",
      "Beginne mit der Person und ihrem Ziel."
    ]
  ],
  "transfer": [
    [
      "Anforderungen ändern sich nach einem Pilotversuch. Welche Planung nimmt das Feedback zeitnah auf?",
      "Kleine nutzbare Schritte mit erneuter Priorisierung",
      "Plan unverändert bis zur Schlussabnahme",
      "Auf Tests verzichten",
      "Ein nächster Zyklus kann die Prioritäten anpassen.",
      "Plane eine Stelle für Rückmeldung ein."
    ],
    [
      "Mergetests schlagen nach einer Änderung trotz grüner Einzeltests fehl. Was hilft dem Team?",
      "Schnittstellen gemeinsam prüfen und einen Integrationstest festhalten",
      "Die Tests löschen",
      "Eine zufällige frühere Version veröffentlichen",
      "Die Schnittstelle ist ein plausibler Ort für den gemeinsamen Fehler.",
      "Prüfe die Änderungen im Zusammenspiel."
    ]
  ]
});
