import { explorer, trial } from "../lab/explorer";
import { arrow, rect, text } from "../lab/svg";
import { cc } from "./helpers";
import { topic } from "./topic";

export const networks = [
  topic({
    id: "adressen", title: "Adressen auf dem Weg durchs Internet", subtitle: "DNS, IP, MAC, Port und Router",
    why: "Eine Webanfrage braucht eine Adresse für das Ziel und eine Zustellung auf jedem Teilstück.",
    paragraphs: [
      "Das Internet verbindet viele Netze. Router leiten Pakete anhand der Ziel-IP an einen nächsten Netzknoten weiter. DNS übersetzt einen Namen wie fahrplan.example in eine passende IP-Adresse.",
      "Die IP-Adresse ist für die Weiterleitung zwischen Netzen wichtig. Eine MAC-Adresse identifiziert auf einem Ethernet-Teilstück eine Schnittstelle. Beim nächsten Router wird der lokale Rahmen neu gebildet. Der Zielport ordnet die Verbindung am Ziel einer Anwendung zu, bei HTTPS üblicherweise 443.",
    ],
    example: "<p>Der Browser fragt DNS nach fahrplan.example. Für eine Verbindung mit 192.0.2.10:443 schickt der Rechner einen lokalen Rahmen an die MAC-Adresse seines Routers. Der Router liest die Ziel-IP und leitet weiter.</p>",
    rule: "Name, Ziel-IP, lokale MAC-Adresse und Port beantworten unterschiedliche Fragen.",
    terms: [["DNS", "Name → IP-Adresse", "Der Port bezeichnet den Dienst am Ziel."]],
    quiz: ["Welche Adresse liest ein Router für die Weiterleitung zwischen Netzen?", "Die Ziel-IP", "Nur die MAC des ursprünglichen Clients", "Nur den Zielport", "Der Router entscheidet auf der Vermittlungsschicht."],
    lab: explorer("adressen", "Adressetiketten verfolgen", "Feld", [
      {
        goal: "Finde eine IP zum Namen", options: ["MAC-Adresse", "DNS"], start: 0, success: 1,
        scene: (value) => ({
          input: ["Webname", "fahrplan.example"],
          process: ["Namensauflösung", value ? "DNS fragen" : "MAC-Adresse suchen"],
          output: ["Ziel-IP", value ? "192.0.2.10" : "Offen"],
          summary: value ? "DNS liefert die Testadresse 192.0.2.10." : "Eine MAC-Adresse löst keinen Webnamen auf.",
          drawing: rect(25, 72, 132, 65, "lab-fill-a", 'rx="10"') +
            rect(352, 72, 142, 65, value ? "lab-fill-ok" : "lab-fill-b", 'rx="10"') +
            arrow(159, 96, 348, 96, "lab-axis") +
            (value ? arrow(349, 124, 160, 124, "lab-axis") : "") +
            text(91, 109, "Browser", "lab-text", "middle") +
            text(423, 109, value ? "DNS" : "Lokales Netz", "lab-text", "middle") +
            text(255, 83, value ? "fahrplan.example" : "MAC gesucht", "lab-text-small", "middle") +
            (value ? text(255, 146, "192.0.2.10", "lab-text-small", "middle") : ""),
        }),
      },
      trial("Wähle das nächste lokale Ziel", ["MAC des entfernten Servers", "MAC des lokalen Routers"], "Server liegt in einem anderen Netz.", "Erstes lokales Teilstück", ["Die entfernte Schnittstelle liegt außerhalb des Teilstücks.", "Der Rahmen erreicht das lokale Gateway."], 1),
      trial("Wähle den üblichen HTTPS-Dienst", ["Port 80", "Port 443"], "Ziel-IP steht fest.", "Dienst am Ziel", ["80 ist der übliche HTTP-Port.", "443 ist der übliche HTTPS-Port."], 1),
    ]),
    variants: {
      guided: [
        cc("Welches Feld unterscheidet zwei Dienste an derselben Ziel-IP?", "Der Zielport", ["Der DNS-Anbieter", "Der WLAN-Kanal"], "Dienste können an verschiedenen Transportendpunkten lauschen.", "Suche die Angabe nach dem Doppelpunkt."),
        cc("Was ist die Rolle eines Routers zwischen zwei Netzen?", "IP-Pakete weiterleiten", ["HTML-Quelltext darstellen", "Statische Farben in RGB wandeln"], "Der Router vermittelt zwischen Netzen.", "Er stellt keine Webseite dar."),
      ],
      transfer: [
        cc("Ein Name bleibt gleich, seine Server-IP ändert sich. Welche Zuordnung muss aktualisiert werden?", "Der DNS-Eintrag", ["Jede MAC-Adresse im Internet", "Der Port aller Computer"], "DNS verknüpft den Namen mit aktuellen Zieladressen.", "Trenne Ressourcennamen und momentane Adresse."),
        cc("Ein WLAN-Gerät sendet an einen entfernten Webserver. Wo ist die MAC des ersten Empfängers wichtig?", "Auf dem aktuellen Funkabschnitt.", ["Auf jeder Strecke bis zum Webserver.", "Nur innerhalb des HTML-Dokuments."], "Sie dient der Zustellung innerhalb des lokalen Teilstücks.", "Prüfe, ob die Adresse lokal oder netzübergreifend wirkt."),
      ],
    },
    guided: [
      cc("Was liefert eine DNS-Abfrage für einen Webnamen typischerweise?", "Eine IP-Adresse", ["Ein Cookie", "Den Inhalt der Webseite"], "Der Name dient als Ausgangspunkt für die Verbindung.", "Denke an die Namensauflösung."),
      cc("Auf welchem Teilstück wirkt eine Ethernet-MAC-Adresse?", "Im lokalen Netzabschnitt", ["Zwischen allen Internet-Routern gleichzeitig", "Nur innerhalb des Webbrowsers"], "Der lokale Rahmen gilt pro Teilstück.", "Trenne IP-Paket und Rahmen."),
    ],
    transfer: [
      cc("Zwei Dienste laufen unter derselben IP. Wodurch kann der Client sie beim Verbindungsaufbau unterscheiden?", "Durch unterschiedliche Zielports", ["Durch unterschiedliche MAC-Adressen auf dem ganzen Weg", "Durch den Dateinamen der Webseite"], "Der Port kennzeichnet den Transportendpunkt.", "Betrachte die Angaben neben der IP."),
      cc("Nach dem Router ändert sich die lokale Rahmenadresse, die Ziel-IP bleibt gleich. Was zeigt das?", "Der lokale Empfänger wechselt, das Ziel bleibt.", ["Der Webdienst wurde ausgetauscht.", "DNS muss bei jedem Schritt erneut gefragt werden."], "Jedes Teilstück hat eine eigene Zustellung.", "Vergleiche lokale und netzübergreifende Ebene."),
    ],
  }),
  topic({
    id: "schichten", title: "Ein Paket durch vier Schichten", subtitle: "Anwendung, Transport, Vermittlung und Netzzugang",
    why: "Schichten helfen dir, eine Störung einzugrenzen, ohne den ganzen Ablauf auf einmal untersuchen zu müssen.",
    paragraphs: [
      "Die Anwendungsschicht legt etwa mit HTTP fest, was Anfrage und Antwort bedeuten. Die Transportschicht ordnet Daten einem Dienst zu; TCP überträgt einen geordneten Bytestrom und sendet fehlende Daten erneut.",
      "Die Vermittlungsschicht nutzt IP zur Zustellung über Netze hinweg. Die Netzzugangsschicht transportiert Rahmen über das jeweilige Medium, zum Beispiel Ethernet oder WLAN. Jede Schicht verwendet Regeln, die beide beteiligten Seiten verstehen müssen.",
    ],
    example: "<p>Eine HTTP-Anfrage wird bei HTTPS geschützt übertragen, hier über TCP. TCP-Daten werden in IP-Pakete verpackt, auf dem lokalen Kabel in Ethernet-Rahmen. Am Ziel werden die Informationen in umgekehrter Reihenfolge verarbeitet.</p>",
    rule: "Protokolle legen für eine Schicht fest, wie Nachrichten aufgebaut und verarbeitet werden.",
    terms: [["Kapselung", "Die niedrigere Schicht verpackt Daten der höheren.", "Das Modell hier verwendet HTTP über TCP."]],
    quiz: ["Welcher Schicht ordnest du IP zu?", "Vermittlung", "Anwendung", "Netzzugang", "IP adressiert und vermittelt Pakete zwischen Netzen."],
    lab: explorer("schichten", "Vom Auftrag zum Rahmen", "Schicht", [
      trial("Finde das Format der Anfrage", ["Netzzugang", "Anwendung"], "Der Browser fragt einen Fahrplan ab.", "Welche Schicht versteht GET?", ["Ethernet transportiert Rahmen.", "HTTP beschreibt die Anfrage."], 1),
      trial("Finde die geordnete Zustellung", ["Vermittlung", "Transport"], "Ein Abschnitt fehlt.", "TCP in diesem Modell", ["IP verspricht keine geordnete Zustellung.", "TCP erkennt Lücken und sendet fehlende Daten erneut."], 1),
      trial("Übergib Daten an das lokale Kabel", ["Anwendung", "Netzzugang"], "Das IP-Paket ist fertig.", "Lokale Übertragung", ["HTTP erzeugt keine Ethernet-Rahmen.", "Ethernet verpackt es als Rahmen."], 1),
    ]),
    variants: {
      guided: [
        cc("Auf welcher Schicht legt HTTP die Bedeutung von GET fest?", "Auf der Anwendungsschicht", ["Auf der Vermittlungsschicht", "Auf der Netzzugangsschicht"], "GET ist Bestandteil der Anwendungsnachricht.", "Frage, welche Schicht den Auftrag versteht."),
        cc("Welche Schicht trägt den Ethernet-Rahmen über ein lokales Kabel?", "Netzzugang", ["Transport", "Anwendung"], "Der Rahmen gehört zur Übertragung auf dem Teilstück.", "Ordne das physische Medium der untersten Schicht zu."),
      ],
      transfer: [
        cc("Ein Browser zeigt eine vom Server gelieferte Fehlerseite. Wo entsteht diese Meldung im Modell?", "Auf der Anwendungsschicht", ["Auf der reinen Netzzugangsschicht", "Durch die MAC-Adresse"], "Der Server hat eine Anwendungsnachricht zurückgegeben.", "Unterscheide übertragene Meldung und Übertragungsverfahren."),
        cc("Beim Wechsel zur nächsten Routerverbindung ändern sich die lokalen Rahmen. Was wird weitervermittelt?", "Das IP-Paket zur Zieladresse.", ["Der Ethernet-Rahmen unverändert.", "Nur der Text der HTML-Seite."], "Der Netzzugang passt den Rahmen pro Teilstück an.", "Trenne den Inhalt des Rahmens vom Rahmen selbst."),
      ],
    },
    guided: [
      cc("Was ist im Schichtenmodell höher: TCP oder IP?", "TCP", ["IP", "Beide sind dieselbe Schicht."], "TCP nutzt IP zur Übertragung.", "Ordne Transport und Vermittlung."),
      cc("Was verpackt ein Ethernet-Rahmen in diesem Modell?", "Ein IP-Paket", ["Den DNS-Namen allein", "Eine gerenderte Browseransicht"], "Der Netzzugang befördert das Paket für den nächsten Abschnitt.", "Lies die Schichten von unten."),
    ],
    transfer: [
      cc("Der Server antwortet mit HTTP 404. Welche Schicht meldet das?", "Anwendung", ["Vermittlung", "Netzzugang"], "Der Server hat die Anfrage gelesen und den Status als HTTP-Antwort gesendet.", "Trenne Antwortinhalt und Übertragung."),
      cc("Ein IP-Paket geht verloren. Welches Protokoll kann im gezeigten Modell fehlende Bytes erneut senden lassen?", "TCP", ["DNS", "HTML"], "TCP verwaltet die zuverlässige Übertragung seines Bytestroms.", "Suche die Aufgabe der Transportschicht."),
    ],
  }),
  topic({
    id: "web-datenschutz", title: "Webanfrage, Cookies und Datenschutz", subtitle: "Client, Server und Datensparsamkeit",
    why: "Du kannst beim Teilen von Daten unterscheiden, was ein Dienst benötigt und was zusätzlich gesammelt wird.",
    paragraphs: [
      "Der Browser ist der Client. Er schickt eine HTTP-Anfrage an den Server. Der Server verarbeitet sie und antwortet etwa mit Statuscode und HTML. Der Browser interpretiert HTML und kann weitere Dateien anfragen. Das Web ist ein Dienst des Internets.",
      "Ein Server kann einen Cookie setzen. Der Browser sendet passende Cookies bei späteren Anfragen mit. Damit lässt sich etwa eine Sitzung wiedererkennen, es kann aber auch zur Beobachtung des Nutzungsverhaltens beitragen. Wähle sparsame Freigaben und prüfe, ob eine Anwendung Standort oder Konto wirklich braucht.",
    ],
    example: "<p>Für die Fahrplanauskunft genügen Start, Ziel und Zeit. Der Server antwortet mit Verbindungen. Wer die Startstation eintippt, kann meist auf eine dauerhafte Standortfreigabe verzichten. HTTPS schützt während des Transports; der Dienst sieht die Angaben trotzdem.</p>",
    rule: "Gib nur die Daten frei, die der Dienst für deine konkrete Aufgabe braucht.",
    terms: [["Cookie", "Vom Browser gespeicherter Wert zu einer Website", "Kann einen Folgerequest einer Sitzung zuordnen."]],
    quiz: ["Wer beginnt eine typische Webanfrage?", "Der Client", "Der Router als Webserver", "Der Cookie", "Der Browser schickt die Anfrage an den Server."],
    lab: explorer("web-datenschutz", "Fahrplan mit wenigen Daten", "Wahl", [
      trial("Verzichte auf dauerhaften Standortzugriff", ["GPS immer erlauben", "Station eintippen"], "Abfahrt ab Bahnhof", "Start und Ziel übertragen", ["Zusätzlich ist die Standortfreigabe aktiv.", "Der Plan braucht nur die eingegebene Station."], 1),
      trial("Setze eine bestehende Sitzung fort", ["Kein passender Cookie", "Passenden Sitzungs-Cookie senden"], "Eine frühere Anfrage hat eine Sitzung begonnen.", "Folgeanfrage", ["Der Server kann sie darüber nicht zuordnen.", "Der Server erkennt die Sitzung wieder."], 1),
      trial("Zeige das Antwortformat", ["DNS-Liste", "HTML"], "Server liefert die Fahrplanseite.", "Browser verarbeitet die Antwort.", ["Eine DNS-Liste zeigt keine Seite.", "HTML strukturiert die Anzeige."], 1),
    ]),
    variants: {
      guided: [
        cc("Welche Rolle hat der Browser bei einer typischen Anfrage?", "Client", ["Router", "Zertifikat"], "Der Browser fordert Daten beim Server an.", "Bestimme, wer anfragt."),
        cc("Für welche Funktion kann ein Server einen Cookie nutzen?", "Eine Sitzung wiedererkennen.", ["Das IP-Paket im Router weiterleiten.", "Eine Hexziffer in vier Bits verwandeln."], "Ein gesteuerter Wert kann Folgeanfragen zuordnen.", "Denke an mehrere Anfragen desselben Browsers."),
      ],
      transfer: [
        cc("Ein Kursportal braucht eine Kursnummer. Muss es dafür dauerhaften GPS-Zugriff haben?", "Die Kursnummer reicht für diese Abfrage.", ["Ja, sonst kann es die Nummer nicht lesen.", "Ja, jeder HTTPS-Dienst benötigt Standortdaten."], "Die Standortfreigabe trägt für diesen Zweck nichts bei.", "Ermittle die kleinste nötige Eingabe."),
        cc("Was leistet HTTPS in einem Fahrplanportal?", "Es schützt die übermittelten Daten auf dem Transport.", ["Es verhindert generell Cookies.", "Es verheimlicht die Daten vor dem empfangenden Dienst."], "Der Dienst kann die Angaben für die Auskunft auswerten.", "Suche die Stelle, an der der Schutz endet."),
      ],
    },
    guided: [
      cc("Wozu dient HTML in einer Webantwort?", "Es beschreibt die Struktur einer Seite.", ["Es leitet IP-Pakete weiter.", "Es vergibt MAC-Adressen."], "Der Browser interpretiert die Struktur.", "Denke an Überschriften, Absätze und Tabellen."),
      cc("Was sendet ein Browser bei einer passenden späteren Anfrage mit?", "Den zugehörigen Cookie", ["Alle Cookies aller Websites", "Das private Kennwort des Servers"], "Cookies werden passend zur Anfrage ausgewählt.", "Beachte, welcher Dienst die Anfrage erhält."),
    ],
    transfer: [
      cc("Ein Lernportal bietet Empfehlungen und fragt nach Kontakten. Welche Prüfung ist sinnvoll?", "Braucht die Empfehlung wirklich das Adressbuch?", ["Ist die Schaltfläche blau?", "Hat der Browser mehrere Tabs?"], "Frage nach Zweck, Umfang und weniger eingreifenden Alternativen.", "Vergleiche Nutzen und Datenfreigabe."),
      cc("Die Anfrage läuft über HTTPS. Wer kann die übermittelten Suchbegriffe weiterhin verarbeiten?", "Der empfangende Dienst", ["Jeder Router automatisch im Klartext", "Grundsätzlich niemand"], "HTTPS schützt den Transport bis zur Gegenstelle.", "Überlege, wo die Daten ausgewertet werden."),
    ],
  }),
  topic({
    id: "http-client", title: "Einen einfachen HTTP-Client schreiben", subtitle: "Anfrage, Status und Fehlerfälle", ntgOnly: true,
    why: "Ein Client muss Antwortdaten und Fehlschläge unterscheiden, bevor er etwas anzeigt.",
    paragraphs: [
      "Ein GET fordert eine Ressource an. Die Schnittstelle fetch liefert in JavaScript ein Versprechen für eine Antwort. await wartet darauf. response.ok ist bei Status 200 bis 299 wahr; bei einem Verbindungsfehler wird das Versprechen verworfen.",
      "Die Werkstatt verwendet einen lokalen Antwortsimulator. Im Programmierunterricht kannst du dieselbe Funktion mit der relativ adressierten Datei fahrplan.html in einem lokalen Schulprojekt verwenden. Lege die Datei dazu neben das Skript und stelle beide über denselben lokalen Entwicklungsserver bereit.",
    ],
    example: "<pre><code>async function ladePlan(anfragen = fetch) {\n  const antwort = await anfragen('./fahrplan.html');\n  if (!antwort.ok) return 'Seite fehlt (' + antwort.status + ')';\n  return await antwort.text();\n}\n// Aufruf mit Fehlerbehandlung:\nladePlan().then(console.log).catch(() => console.log('Verbindung fehlgeschlagen'));</code></pre><p>Beim simulierten Status 404 wird die Meldung Seite fehlt (404) zurückgegeben.</p>",
    rule: "Prüfe erst den Status, lies dann den Inhalt; behandle Verbindungsfehler getrennt.",
    terms: [["HTTP-Status", "200: Anfrage erfolgreich; 404: Ressource nicht gefunden", "Eine fehlgeschlagene Verbindung liefert gar keine HTTP-Antwort."]],
    quiz: ["Was sagt der Status 404?", "Der Server findet die Ressource nicht.", "Der Rechner hat keinen Strom.", "Die Anfrage war erfolgreich.", "404 ist eine empfangene HTTP-Antwort."],
    lab: explorer("http-client", "Den Client lokal testen", "Simulierte Antwort", [
      trial("Liefere den Inhalt der Seite", ["404", "200"], "GET ./fahrplan.html", "antwort.ok und antwort.text()", ["Pfad konnte nicht gefunden werden.", "Der Client liest den Antworttext."], 1),
      trial("Unterscheide einen Verbindungsfehler", ["HTTP 404", "Keine Verbindung"], "GET ./fahrplan.html", "Abgewiesenes Versprechen", ["Der Server hat geantwortet.", "Die Fehlerbehandlung übernimmt."], 1),
      trial("Prüfe einen serverseitigen Fehler", ["200", "500"], "GET ./fahrplan.html", "antwort.ok", ["Der Erfolgszweig wird ausgeführt.", "Der Client zeigt die Statusmeldung."], 1),
    ]),
    variants: {
      guided: [
        cc("Ein Server gibt Status 201 zurück. Was meldet response.ok?", "true", ["false", "404"], "201 liegt im Erfolgsbereich 200 bis 299.", "Prüfe den Statusbereich."),
        cc("Eine Antwort hat Status 500. Was macht der Beispielclient?", "Er gibt die Statusmeldung zurück.", ["Er liest zuerst die Seite als Erfolg.", "Er meldet, dass DNS eine Seite geparst hat."], "antwort.ok ist bei 500 falsch.", "Lies die Verzweigung vor antwort.text()."),
      ],
      transfer: [
        cc("Wie prüfst du den Erfolgspfad ohne einen laufenden Schulserver?", "Übergebe eine simulierte Antwort mit Status 200 und Text.", ["Entferne die Prüfung des Status.", "Setze den Zielport auf 0."], "Der Client kann die Anfragefunktion als Parameter erhalten.", "Ersetze nur die Abhängigkeit vom Server."),
        cc("Ein Verbindungsfehler meldet keine Antwort. Wo landet er bei fetch?", "Im Fehlerpfad für das abgewiesene Versprechen.", ["Bei antwort.ok mit Status 404.", "Im gelesenen HTML-Feld."], "Der Client erhält bei einem Verbindungsfehler kein Antwortobjekt.", "Unterscheide Fehlerantwort und fehlende Antwort."),
      ],
    },
    guided: [
      cc("Bei welchem Status liest der Beispielclient den Inhalt?", "200", ["404", "500"], "Nur beim Erfolgsbereich 200 bis 299 ist antwort.ok wahr.", "Prüfe den Status vor dem Leseschritt."),
      cc("Was liest antwort.text()?", "Den Antwortkörper als Text", ["Die IP-Adresse", "Den Quellcode des Servers"], "Für eine HTML-Datei liefert es den dargestellten Inhalt als Text zur weiteren Verarbeitung.", "Unterscheide Kopf und Körper."),
    ],
    transfer: [
      cc("Ein Test soll 404 prüfen, obwohl der Schulserver gerade aus ist. Wie testest du die Funktion?", "Übergebe eine simulierte Anfrage mit Status 404.", ["Nutze einen größeren Monitor.", "Warte, bis DNS einen 404-Code liefert."], "Die Funktion bekommt die Anfrage als Parameter und kann mit einer Testantwort laufen.", "Welche Abhängigkeit ist austauschbar?"),
      cc("Ein Programm meldet bei 404 erfolgreich geladen. Welche Prüfung fehlt?", "antwort.ok vor der Inhaltsanzeige", ["Eine erneute MAC-Suche", "HTML in Binär umwandeln"], "Ein HTTP-Fehler verwirft fetch nicht automatisch.", "Zerlege HTTP-Status und Verbindungsfehler."),
    ],
  }),
];
