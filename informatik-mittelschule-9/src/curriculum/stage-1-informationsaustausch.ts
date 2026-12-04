import type { ExerciseGenerator, Stage } from "../model/types";
import { anonymityLab, ipLab, topologyLab, webFlowLab } from "../lab/network-labs";
import { cases, cc, choiceField, explain, lesson, numberField } from "./helpers";

const id = "stage-1-informationsaustausch";

const netRule =
  "Switch verbindet verkabelte Geräte im LAN, ein Accesspoint spannt das WLAN auf und der Router verbindet das lokale Netz mit dem Internet.";
const ipRule =
  "Eine IPv4-Adresse besteht aus vier Blöcken von 0 bis 255 und muss im selben Netz eindeutig sein. Nach außen nutzt der Router die öffentliche IP des Anschlusses.";
const anonRule =
  "Im Internet gibt es nur eine vermeintliche Anonymität: Öffentliche IP-Adresse, Zeitstempel und Server-Logs bleiben auch bei Inkognito-Tab oder Fantasienamen nachvollziehbar.";
const webRule =
  "Nach der URL-Eingabe liefert DNS die Ziel-IP. Der Browser sendet einen HTTP-Request und erhält eine HTTP-Response – mit HTTPS verschlüsselt und per Zertifikat authentifiziert.";

// ─── Generators Etappe 1 ────────────────────────────────────────────────────

const planSwitchPorts: ExerciseGenerator = {
  id: "ports-planen",
  make(rng, level) {
    const totalPorts = rng.pick([8, 12, 16]);
    if (level === 1) {
      const pcs = rng.int(3, totalPorts - 2);
      const free = totalPorts - pcs - 1;
      return {
        prompt:
          "Im Computerraum werden mehrere PCs und die Leitung zum Router per LAN-Kabel an denselben Switch angeschlossen. Wie viele freie LAN-Anschlüsse bleiben übrig?",
        given: [
          `Anschlüsse am Switch: ${totalPorts}`,
          `Verkabelte PCs: ${pcs}`,
          "Zusätzlich angeschlossen: 1 Router (1 Anschluss)",
        ],
        formulaHint: "Ziehe alle angeschlossenen PCs und den einen Router-Anschluss von der Gesamtzahl ab.",
        fields: [
          numberField("Freie Anschlüsse", free, "", 0, {
            tolerance: 0,
            slips: [
              {
                value: totalPorts - pcs,
                hint: "Denke auch an den Anschluss für das Kabel zum Router.",
              },
            ],
          }),
        ],
        steps: [
          `Belegt sind ${pcs} Anschlüsse für die PCs plus 1 Anschluss für den Router = ${pcs + 1} Anschlüsse.`,
          `Rechne ${totalPorts} − ${pcs + 1} = <strong>${free} freie Anschlüsse</strong>.`,
        ],
      };
    }
    const level2Ports = rng.pick([10, 12, 16]);
    const pcs = rng.int(2, level2Ports - 6);
    const printers = rng.pick([1, 2]);
    // 1 router + 1 accesspoint + printers + pcs (guarantees free >= 3 so free - 3 >= 0)
    const used = pcs + printers + 2;
    const free = level2Ports - used;
    return {
      prompt:
        "Im Klassennetz hängen PCs, Netzwerkdrucker, 1 Accesspoint und 1 Router per Kabel am Switch. Bestimme die freien Switch-Anschlüsse und entscheide, wie sich 3 neue Schultablets verbinden.",
      given: [
        `Switch-Anschlüsse gesamt: ${level2Ports}`,
        `Verkabelt: ${pcs} PCs, ${printers} Drucker, 1 Accesspoint, 1 Router`,
        "Neu im Raum: 3 Tablets (ohne LAN-Buchse)",
      ],
      fields: [
        numberField("Freie Switch-Anschlüsse", free, "", 0, {
          tolerance: 0,
          slips: [
            {
              value: level2Ports - pcs - printers,
              hint: "Auch Accesspoint und Router belegen je einen Anschluss am Switch.",
            },
            {
              value: free - 3,
              hint: "Tablets nutzen WLAN über den Accesspoint und belegen keine eigenen Switch-Ports.",
            },
          ],
        }),
        choiceField(rng, "Verbindung der 3 Tablets", "Drahtlos per WLAN über den Accesspoint", [
          "Mit 3 weiteren LAN-Kabeln direkt am Switch",
          "Ohne Netzwerkkomponente direkt am Drucker",
        ]),
      ],
      steps: [
        `Verkabelt am Switch sind ${pcs} + ${printers} + 1 (Accesspoint) + 1 (Router) = ${used} Anschlüsse.`,
        `Frei bleiben ${level2Ports} − ${used} = ${free} Anschlüsse.`,
        `Die 3 Tablets verbinden sich drahtlos über den Accesspoint: <strong>${free} freie Anschlüsse · WLAN über den Accesspoint</strong>.`,
      ],
    };
  },
};

const checkIpv4: ExerciseGenerator = {
  id: "ip-pruefen",
  make(rng, level) {
    const hostA = rng.int(10, 40);
    const hostBad = rng.int(256, 310);
    const hostOk = hostA + rng.int(5, 25);
    if (level === 1) {
      const validIp = `192.168.1.${hostOk}`;
      const bad1 = `192.168.1.${hostBad}`;
      const bad2 = `192.168.${hostA}`;
      return {
        prompt:
          "Welche dieser Angaben ist eine formal gültige IPv4-Adresse für ein Gerät im lokalen Netzwerk (ohne Subnetz)?",
        given: [
          "Regel: 4 ganze Zahlen von 0 bis 255, getrennt durch Punkte.",
        ],
        formulaHint: "Zähle die Blöcke (genau 4) und prüfe, ob jede Zahl zwischen 0 und 255 liegt.",
        fields: [choiceField(rng, "Gültige IPv4-Adresse", validIp, [bad1, bad2])],
        steps: [
          `<code>${bad1}</code> ist ungültig, weil ${hostBad} größer als 255 ist.`,
          `<code>${bad2}</code> hat nur 3 Blöcke statt 4.`,
          `<strong>${validIp}</strong> hat 4 Blöcke, alle zwischen 0 und 255.`,
        ],
      };
    }
    const conflict = rng.pick([true, false]);
    const pcBIp = conflict ? `192.168.1.${hostA}` : `192.168.1.${hostBad}`;
    const answer = conflict
      ? "Adresskonflikt: PC A und PC B haben dieselbe IP-Adresse"
      : `Ungültige IP-Adresse: Der Block ${hostBad} ist größer als 255`;
    const others = conflict
      ? [
          "Kein Fehler: Im LAN dürfen zwei PCs dieselbe IP nutzen",
          "Ungültige IP-Adresse: Ein Block liegt über 255",
        ]
      : [
          "Adresskonflikt: Die Adresse gehört schon dem Router",
          "Kein Fehler: IPv4-Blöcke reichen bis 999",
        ];
    return {
      prompt:
        "Im Computerraum kann PC B keine Daten empfangen. Prüfe die Adresstabelle des lokalen Netzes, bestimme die Fehlerursache und nenne den größten erlaubten Zahlenwert in einem IPv4-Block.",
      given: [
        "Router (LAN): <code>192.168.1.1</code>",
        `PC A: <code>192.168.1.${hostA}</code>`,
        `PC B: <code>${pcBIp}</code>`,
        "Drucker: <code>192.168.1.90</code>",
      ],
      fields: [
        choiceField(rng, "Fehlerursache bei PC B", answer, others),
        numberField("Größter erlaubter Blockwert", 255, "", 0, {
          tolerance: 0,
          slips: [
            { value: 256, hint: "Da die Zählung bei 0 beginnt, ist 255 der größte Wert (nicht 256)." },
            { value: 999, hint: "Ein IPv4-Block ist 1 Byte groß und reicht nur von 0 bis 255." },
          ],
        }),
      ],
      steps: [
        conflict
          ? `Vergleiche PC A (<code>192.168.1.${hostA}</code>) und PC B (<code>${pcBIp}</code>): beide tragen dieselbe Adresse.`
          : `Im letzten Block von PC B steht ${hostBad}. Erlaubt sind nur Werte von 0 bis 255.`,
        `<strong>${answer} · Maximum je Block: 255</strong>.`,
      ],
    };
  },
};

const matchServerLog: ExerciseGenerator = {
  id: "log-zuordnen",
  make(rng, level) {
    const ip1 = `198.51.100.${rng.int(11, 39)}`;
    const ip2 = `198.51.100.${rng.int(41, 69)}`;
    const ip3 = `198.51.100.${rng.int(71, 99)}`;
    const hour = rng.int(14, 19);
    const min = rng.int(10, 49);
    const time = `${hour}:${min}`;
    const targetIdx = rng.int(0, 2);
    const entries = [
      { name: "Anschluss Familie Bauer", ip: ip1 },
      { name: "Anschluss Schulnetz Ost", ip: ip2 },
      { name: "Anschluss Jugendtreff", ip: ip3 },
    ];
    const target = entries[targetIdx];
    const others = entries.filter((_, i) => i !== targetIdx).map((e) => e.name);

    if (level === 1) {
      return {
        prompt:
          "Im Server-Log steht ein Forumsbeitrag mit öffentlicher IP und Uhrzeit. Ordne mithilfe der Provider-Tabelle den passenden Anschluss zu.",
        given: [
          `Server-Log: <code>${time} Uhr | IP ${target.ip} | Beitrag von „Gast99“</code>`,
          `Provider (${time} Uhr): ${entries.map((e) => `${e.ip} → ${e.name}`).join(" · ")}`,
        ],
        formulaHint: "Vergleiche die öffentliche IP-Adresse im Server-Log mit der Zuordnungstabelle des Providers.",
        fields: [choiceField(rng, "Zugeordneter Anschluss", target.name, others)],
        steps: [
          `Suche <code>${target.ip}</code> in der Provider-Liste zur Uhrzeit ${time} Uhr.`,
          `Die Adresse war in diesem Zeitraum <strong>${target.name}</strong> zugewiesen.`,
        ],
      };
    }

    const wanIp = `198.51.100.${rng.int(20, 88)}`;
    return {
      prompt:
        "Im selben Haushalt nutzen Laptop A und Smartphone B gleichzeitig das WLAN hinter einem Heimrouter und öffnen im Inkognito-Tab eine fremde Website. Welche IP-Adresse erscheint im Log des Webservers – und warum genügt der Inkognito-Tab nicht für Anonymität?",
      given: [
        "Laptop A (lokal): <code>192.168.1.12</code>",
        "Smartphone B (lokal): <code>192.168.1.19</code>",
        `Heimrouter (öffentlich im Internet): <code>${wanIp}</code>`,
      ],
      fields: [
        choiceField(rng, "IP im Log des externen Webservers", wanIp, [
          "192.168.1.12 und 192.168.1.19 direkt ohne Router",
          "Keine IP, weil der Inkognito-Tab aktiv ist",
        ]),
        choiceField(
          rng,
          "Wirkung des Inkognito-Tabs",
          "Löscht nur lokale Spuren am Gerät; Router, Provider und Server sehen die Anfrage weiterhin.",
          [
            "Verbirgt die öffentliche IP-Adresse vor dem Webserver und dem Provider.",
            "Verhindert, dass der Webserver einen Zeitstempel speichert.",
          ],
        ),
      ],
      steps: [
        `Nach außen senden alle Geräte im Haushalt über die öffentliche Router-Adresse <code>${wanIp}</code>.`,
        "Der Inkognito-Tab verhindert nur das dauerhafte Speichern im lokalen Browser-Verlauf.",
        `<strong>Server-Log: ${wanIp} · Inkognito wirkt nur lokal am eigenen Gerät.</strong>`,
      ],
    };
  },
};

// ─── 4 Lektionen Etappe 1 ───────────────────────────────────────────────────

const lessons = [
  lesson(id, "1", 1, {
    id: "ms9-lokales-netzwerk",
    title: "Lokale Netzwerke aufbauen",
    subtitle: "Router, Switch, Accesspoint und Endgeräte sinnvoll verbinden",
    why: "Ob im Computerraum oder zu Hause: Nur wenn Kabel, WLAN und Internetübergang passend verbunden sind, erreichen Geräte einander und das Internet.",
    figureId: "fig-lokales-netzwerk",
    html: explain(
      [
        "In einem <strong>lokalen Netzwerk (LAN)</strong> sind Computer, Drucker, Tablets und Server innerhalb eines Gebäudes oder einer Wohnung miteinander verbunden. Damit Daten gezielt ankommen, übernehmen verschiedene Netzwerkkomponenten klare Aufgaben.",
        "Ein <strong>Switch</strong> verbindet mehrere Geräte per LAN-Kabel und leitet jedes Datenpaket gezielt an den passenden Anschluss weiter. Ein <strong>Accesspoint</strong> spannt ein drahtloses Funknetz (WLAN) auf, damit mobile Geräte ohne Kabelanschluss teilnehmen können. Ein <strong>Router</strong> verbindet schließlich das lokale Netzwerk mit dem Internet. Ein typischer Heimrouter vereint alle drei Funktionen in einem Gehäuse.",
      ],
      "Im Computerraum sind 8 PCs und 1 Drucker per Kabel an einen Switch angeschlossen. Für die Schultablets hängt ein Accesspoint am selben Switch. Über ein weiteres Kabel verbindet der Router das gesamte Schulnetz mit dem Internet.",
      netRule,
    ),
    rule: netRule,
    terms: [
      ["Switch", "Verteiler für verkabelte Geräte im LAN.", "Leitet Datenpakete gezielt an den richtigen Anschluss."],
      ["Accesspoint", "Funk-Zugangspunkt für WLAN-Geräte.", "Bindet Tablets, Laptops und Smartphones drahtlos ein."],
      ["Router", "Verbindung zwischen LAN und Internet.", "Vermittelt Datenpakete zwischen verschiedenen Netzen."],
    ],
    quiz: [
      "Du möchtest vier PCs im selben Raum per Kabel verbinden und zusätzlich Tablets drahtlos einbinden. Welche Kombination passt?",
      "Switch für die verkabelten PCs und Accesspoint fürs WLAN",
      "Nur ein direktes Kabel zwischen zwei PCs",
      "Vier einzelne Drucker ohne Switch",
      "Der Switch vernetzt die verkabelten PCs im LAN, der Accesspoint stellt das WLAN für die Tablets bereit.",
    ],
    lab: topologyLab,
    exercises: [
      planSwitchPorts,
      cases(
        "komponenten-wahl",
        [
          cc(
            "In einem Klassenraum sollen Tablets ohne Kabelanschluss ins Schulnetz kommen. Welche Komponente brauchst du?",
            "Einen Accesspoint (WLAN)",
            ["Nur ein längeres Stromkabel", "Einen einzelnen Netzwerkdrucker"],
            "Ein Accesspoint erzeugt das WLAN für mobile Endgeräte.",
            "Welches Gerät stellt ein Funknetz bereit?",
          ),
          cc(
            "Sechs feste Arbeitsplatz-PCs im Informatikraum sollen schnell per LAN-Kabel vernetzt werden.",
            "Einen Switch",
            ["Einen USB-Stick", "Einen Bildschirm-Splitter"],
            "Ein Switch verbindet mehrere verkabelte Geräte gezielt im lokalen Netzwerk.",
            "Welcher Verteiler besitzt viele LAN-Buchsen?",
          ),
          cc(
            "Das lokale Schulnetz soll mit dem Internet verbunden werden. Welche Komponente übernimmt diesen Übergang?",
            "Ein Router",
            ["Ein Drucker", "Ein einfacher Monitor"],
            "Ein Router vermittelt Datenpakete zwischen dem lokalen Netz (LAN) und dem Internet.",
            "Welches Gerät verbindet zwei getrennte Netze?",
          ),
          cc(
            "Welche Verbindungsart eignet sich am besten für fest stehende Computer im Computerraum mit stabiler Geschwindigkeit?",
            "LAN-Kabel über einen Switch",
            ["Infrarot-Fernbedienung", "Bluetooth-Lautsprecher"],
            "Verkabelte LAN-Verbindungen über einen Switch sind störungsarm und zuverlässig.",
            "Denke an feste Arbeitsplätze mit Netzwerkbuchse.",
          ),
        ],
        [
          cc(
            "Die Internetleitung der Schule ist kurz gestört. Können zwei verkabelte PCs im selben Raum trotzdem noch eine Datei an den lokalen Netzwerkdrucker am selben Switch schicken?",
            "Ja, weil der Datenverkehr im lokalen Netz über den Switch ohne Internet auskommt.",
            [
              "Nein, jedes Dokument im LAN muss immer über das Internet laufen.",
              "Nur wenn der Drucker eine eigene Telefonleitung hat.",
            ],
            "Lokale Kommunikation innerhalb des LAN braucht nur Switch und lokale Adressen, nicht die Internetverbindung.",
            "Welche Komponente übernimmt den Verkehr innerhalb des Raums?",
          ),
          cc(
            "Zu Hause steht nur eine einzige kleine Box an der Telefondose, obwohl sowohl ein PC per Kabel als auch zwei Handys per WLAN im Internet sind. Wie ist das möglich?",
            "Ein typischer Heimrouter vereint Router, Switch und Accesspoint in einem Gehäuse.",
            [
              "Handys brauchen kein lokales Netz, sondern drucken direkt über den PC.",
              "Das Internetkabel steckt direkt in beiden Handys.",
            ],
            "Heimgeräte kombinieren die drei logischen Komponenten in einem Kombigerät.",
            "Überlege, welche drei Funktionen zu Hause gleichzeitig gebraucht werden.",
          ),
          cc(
            "Im obersten Stockwerk der Schule ist das WLAN zu schwach, aber dort liegt ein LAN-Kabel vom Schulswitch. Was solltest du anschließen?",
            "Einen zusätzlichen Accesspoint am LAN-Kabel",
            [
              "Einen zweiten Drucker ohne Netzwerkkabel",
              "Ein reines Verlängerungskabel für den Bildschirm",
            ],
            "Ein am LAN angeschlossener Accesspoint spannt im oberen Stockwerk ein stabiles Funknetz auf.",
            "Welche Komponente macht aus einem LAN-Anschluss ein WLAN?",
          ),
          cc(
            "Warum reicht ein direktes Kabel zwischen zwei PCs im Informatikraum mit 12 Rechnern nicht aus?",
            "Ein Direktkabel verbindet nur zwei Geräte; für viele PCs verteilt ein Switch die Pakete gezielt an jeden Port.",
            [
              "Weil LAN-Kabel grundsätzlich keine Daten übertragen können.",
              "Weil ein PC im lokalen Netz nur per Internet mit dem Nachbar-PC sprechen darf.",
            ],
            "Erst ein Switch vernetzt alle 12 PCs sternförmig in einem gemeinsamen LAN.",
            "Vergleiche eine 1-zu-1-Verbindung mit einem Sternnetz am Switch.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "1", 2, {
    id: "ms9-ip-adressen",
    title: "IP-Adressen und Netzverbindungen",
    subtitle: "Eindeutige Adressen im LAN und am Übergang zum Internet (ohne Subnetz)",
    why: "Wie Briefe eine Hausnummer brauchen, benötigt jedes Gerät im Netzwerk eine eindeutige IP-Adresse, damit Datenpakete ihr Ziel finden.",
    figureId: "fig-ip-adressen",
    html: explain(
      [
        "Jedes Gerät in einem Netzwerk erhält eine <strong>IP-Adresse</strong> (hier betrachten wir IPv4 ohne Subnetz). Sie besteht aus vier ganzen Zahlenblöcken von <strong>0 bis 255</strong>, die durch Punkte getrennt sind, zum Beispiel <code>192.168.1.20</code>. Zahlen über 255 oder weniger als vier Blöcke sind ungültig.",
        "Innerhalb desselben lokalen Netzwerks muss jede IP-Adresse <strong>eindeutig</strong> sein. Tragen zwei Geräte versehentlich dieselbe Adresse, entsteht ein <strong>Adresskonflikt</strong> und Daten kommen nicht zuverlässig an. Nach außen ins Internet besitzt dein Anschluss eine <strong>öffentliche IP-Adresse</strong> am Router (z. B. <code>198.51.100.7</code>). Der Router vermittelt zwischen den lokalen Adressen im LAN und der öffentlichen Adresse im Internet.",
      ],
      "Im Heimnetz haben der Router <code>192.168.1.1</code>, PC A <code>192.168.1.10</code>, PC B <code>192.168.1.20</code> und der Drucker <code>192.168.1.30</code>. Sendet PC B an den Drucker, bleibt das Paket im LAN. Fragt PC B einen Webserver (<code>203.0.113.50</code>), leitet der Router die Anfrage mit seiner öffentlichen IP <code>198.51.100.7</code> weiter.",
      ipRule,
    ),
    rule: ipRule,
    terms: [
      ["IPv4-Adresse", "4 Blöcke von 0 bis 255 mit Punkten.", "Beispiel: 192.168.1.20 (ohne Subnetz betrachtet)."],
      ["Adresskonflikt", "Zwei Geräte im selben LAN haben dieselbe IP.", "Verhindert eine eindeutige Zustellung der Pakete."],
      ["Öffentliche IP", "Adresse des Routers nach außen ins Internet.", "Vom Internetanbieter (Provider) vergeben."],
    ],
    quiz: [
      "Warum ist die Angabe 192.168.1.256 keine gültige IPv4-Adresse?",
      "Weil jeder der vier Zahlenblöcke höchstens 255 betragen darf.",
      "Weil IPv4-Adressen immer aus fünf Blöcken bestehen müssen.",
      "Weil im letzten Block keine geraden Zahlen stehen dürfen.",
      "Jeder IPv4-Block liegt zwischen 0 und 255; 256 überschreitet diese Grenze.",
    ],
    lab: ipLab,
    exercises: [
      checkIpv4,
      cases(
        "lan-wan-weg",
        [
          cc(
            "Ein Gerät im LAN sendet einen Druckauftrag an den Netzwerkdrucker im selben Raum. Muss das Datenpaket dafür ins Internet?",
            "Nein, es bleibt im lokalen Netzwerk und läuft über den Switch zum Drucker.",
            [
              "Ja, jeder Druckauftrag wird erst an einen Webserver im Internet geschickt.",
              "Ja, ohne öffentliche IP funktioniert kein Switch.",
            ],
            "Für Ziele im eigenen LAN genügt der Weg über die lokalen IP-Adressen und den Switch.",
            "Prüfe, ob Absender und Ziel im selben lokalen Netz liegen.",
          ),
          cc(
            "Welche Komponente besitzt gleichzeitig eine lokale IP für das Heimnetz und eine öffentliche IP für das Internet?",
            "Der Router",
            ["Der Drucker", "Ein reines LAN-Kabel"],
            "Der Router bildet die Brücke zwischen dem lokalen Netz (LAN) und dem Internet.",
            "Welches Gerät verbindet zwei verschiedene Netze?",
          ),
          cc(
            "Was entsteht, wenn zwei Computer im selben lokalen Netzwerk versehentlich beide die IP-Adresse 192.168.1.15 erhalten?",
            "Ein Adresskonflikt, sodass Datenpakete nicht eindeutig zugestellt werden können.",
            [
              "Die Internetgeschwindigkeit verdoppelt sich automatisch.",
              "Einer der Computer wird selbst zum DNS-Server.",
            ],
            "Innerhalb desselben LAN muss jedes Gerät eine eindeutige IP-Adresse tragen.",
            "Vergleiche doppelte IP-Adressen mit zwei Häusern, die dieselbe Hausnummer haben.",
          ),
          cc(
            "Welcher Zahlenbereich ist in jedem der vier Blöcke einer IPv4-Adresse erlaubt?",
            "Ganze Zahlen von 0 bis 255",
            ["Zahlen von 1 bis 1000", "Nur gerade Zahlen von 2 bis 99"],
            "Eine IPv4-Adresse besteht aus vier Blöcken mit jeweils ganzen Zahlen zwischen 0 und 255.",
            "Prüfe die Ober- und Untergrenze jedes Zahlenblocks.",
          ),
        ],
        [
          cc(
            "Zwei verschiedene Familien in derselben Straße nutzen zu Hause beide die lokale Adresse 192.168.1.10 für ihren Laptop. Warum entsteht dabei kein Adresskonflikt?",
            "Beide Adressen gelten nur in getrennten lokalen Netzen; nach außen nutzt jeder Router seine eigene öffentliche IP.",
            [
              "Weil im Internet alle Geräte dieselbe IP-Adresse teilen dürfen.",
              "Weil Laptops keine IP-Adresse benötigen.",
            ],
            "Private lokale IP-Adressen müssen nur innerhalb desselben LAN eindeutig sein.",
            "Unterscheide das eigene lokale Netz vom öffentlichen Internet.",
          ),
          cc(
            "PC B (192.168.1.20) öffnet eine Webseite auf einem externen Server (203.0.113.50). Welche Absender-IP sieht der externe Webserver?",
            "Die öffentliche IP-Adresse des Routers",
            [
              "Die lokale LAN-Adresse 192.168.1.20 ohne Router",
              "Die IP-Adresse des Druckers im selben LAN",
            ],
            "Beim Übergang ins Internet tritt der Router mit der öffentlichen Anschluss-IP nach außen auf.",
            "Welche Adresse ist außerhalb des lokalen Netzes gültig?",
          ),
          cc(
            "Ein neuer PC erhält im Schulnetz 192.168.1.1 – genau die lokale Adresse des Routers. Welche Störung ist am wahrscheinlichsten?",
            "Adresskonflikt mit dem Router: Verbindungen ins Internet brechen ab oder schlagen fehl.",
            [
              "Der PC bekommt automatisch eine zweite Tastatur.",
              "Alle Drucker wechseln sofort auf WLAN.",
            ],
            "Die lokale Router-Adresse muss eindeutig für den Router reserviert bleiben.",
            "Prüfe, welches Gerät im Heim- oder Schulnetz üblicherweise .1 trägt.",
          ),
          cc(
            "Warum kann ein Webserver im Internet einen Antwortbrief nicht direkt an 192.168.1.20 schicken?",
            "192.168.1.20 ist nur eine lokale Adresse und existiert in Millionen Heimnetzen gleichzeitig; der Server antwortet an die öffentliche IP des Routers.",
            [
              "Weil Webserver grundsätzlich keine Zahlen mit Punkten verstehen.",
              "Weil 20 größer als 255 ist.",
            ],
            "Im Internet sind nur öffentliche IP-Adressen eindeutig erreichbar; der Router ordnet die Antwort intern PC B zu.",
            "Überlege, wie oft es 192.168.1.20 weltweit gibt.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "1", 3, {
    id: "ms9-vermeintliche-anonymitaet",
    title: "Vermeintliche Anonymität im Netz",
    subtitle: "Warum Datenspuren beim Weg vom lokalen Netz ins Internet entstehen",
    why: "Viele glauben, ein Inkognito-Tab oder ein Fantasiename mache sie unsichtbar – das Netzwerk speichert jedoch technische Spuren.",
    figureId: "fig-anonymitaet",
    html: explain(
      [
        "Als Wiederholung aus Klasse 8 weißt du bereits, wie wichtig Datenschutz bei Internetdiensten ist. Die Netzwerksimulation zeigt nun den technischen Grund, warum es im Netz nur eine <strong>vermeintliche Anonymität</strong> gibt: Sobald dein Gerät eine Verbindung über den Router ins Internet aufbaut, trägt jede Anfrage die <strong>öffentliche IP-Adresse</strong> deines Anschlusses.",
        "Der aufgerufene Webserver speichert häufig eine <strong>Logdatei (Server-Log)</strong> mit Zeitpunkt, öffentlicher IP-Adresse, aufgerufener Seite und Browserangaben. Der <strong>Internetanbieter (Provider)</strong> weiß wiederum, welchem Anschluss diese öffentliche IP-Adresse zu genau dieser Uhrzeit zugeteilt war. Ein <strong>Inkognito-Tab</strong> löscht nach dem Schließen nur den Verlauf auf deinem eigenen Gerät – Router, Provider und Zielserver sehen die Anfrage genauso wie im normalen Browser.",
      ],
      "Jemand postet im Inkognito-Tab unter dem Fantasienamen „Gast42“ um 15:14 Uhr einen beleidigenden Kommentar. Im Server-Log stehen Uhrzeit, Beitrag und die öffentliche IP <code>198.51.100.24</code>. Über rechtliche Auskunft beim Provider lässt sich der zugehörige Anschluss ermitteln.",
      anonRule,
    ),
    rule: anonRule,
    terms: [
      ["Vermeintliche Anonymität", "Scheinbare Unsichtbarkeit trotz technischer Spuren.", "IP-Adresse und Zeitstempel bleiben im Netz wirksam."],
      ["Server-Logdatei", "Protokoll auf dem Zielserver über Zugriffe.", "Enthält oft Uhrzeit, öffentliche IP und aufgerufene Seite."],
      ["Inkognito-Modus", "Privates Browserfenster ohne lokalen Verlauf.", "Verbirgt deine IP nicht vor Router, Provider oder Server."],
    ],
    quiz: [
      "Was bewirkt der Inkognito-Modus im Browser tatsächlich?",
      "Verlauf und Cookies werden nach dem Schließen lokal auf deinem Gerät nicht dauerhaft gespeichert.",
      "Der Zielserver erfährt keine IP-Adresse und keinen Zeitpunkt deines Aufrufs.",
      "Der Internetanbieter kann nicht erkennen, dass dein Anschluss online war.",
      "Der Inkognito-Modus wirkt nur lokal am eigenen Gerät, nicht gegenüber Router, Provider und Zielserver.",
    ],
    lab: anonymityLab,
    exercises: [
      matchServerLog,
      cases(
        "spuren-lesen",
        [
          cc(
            "Welche Daten stehen typischerweise in der Logdatei eines Webservers, wenn du eine Seite aufrufst?",
            "Zeitpunkt, öffentliche IP-Adresse des Anschlusses und aufgerufene Adresse",
            [
              "Deine Hausnummer und dein Ausweis direkt aus dem Router",
              "Gar keine Daten, sobald du dich nicht anmeldest",
            ],
            "Für den technischen Betrieb und die Fehlersuche protokollieren Server meist Zeit, öffentliche IP und angeforderte Seite.",
            "Welche technischen Daten braucht der Server für die Antwort?",
          ),
          cc(
            "Du meldest dich in einem öffentlichen Forum unter dem Spitznamen „Schatten7“ an. Bist du dadurch technisch vollständig anonym?",
            "Nein, weil deine Anfrage weiterhin über die öffentliche IP-Adresse deines Anschlusses läuft.",
            [
              "Ja, ein Spitzname verhindert die Übertragung jeder IP-Adresse.",
              "Ja, solange du keinen echten Vornamen in den Beitrag schreibst.",
            ],
            "Ohne Rücksende-IP könnte der Server dir keine Antwort schicken.",
            "Trenne den angezeigten Benutzernamen von den technischen Verbindungsdaten.",
          ),
          cc(
            "Welche Stelle weiß, welchem Internetanschluss eine öffentliche IP-Adresse zu einer bestimmten Uhrzeit zugeteilt war?",
            "Der Internetanbieter (Provider)",
            ["Der lokale Drucker", "Der Inkognito-Tab im Browser"],
            "Der Provider vergibt die öffentlichen IP-Adressen an seine Anschlüsse.",
            "Wer stellt deinen Internetanschluss bereit?",
          ),
          cc(
            "Was verschwindet nach dem Schließen eines Inkognito-Fensters im Browser tatsächlich?",
            "Der lokale Browserverlauf und Cookies dieses Fensters auf deinem Gerät",
            [
              "Die Server-Logdatei auf dem fremden Webserver",
              "Die Zuordnung deiner öffentlichen IP beim Provider",
            ],
            "Das private Fenster verhindert nur lokale Spuren auf dem eigenen Computer.",
            "Prüfe, worauf dein Browser überhaupt Einfluss hat.",
          ),
        ],
        [
          cc(
            "Ein Mitschüler meint: „Im privaten Fenster kann niemand nachvollziehen, dass ich diesen beleidigenden Kommentar gepostet habe.“ Welche Begründung widerlegt das treffend?",
            "Der Zielserver protokolliert Beitrag, Zeitpunkt und öffentliche IP; der Provider kennt den Anschluss zu dieser IP.",
            [
              "Das private Fenster schickt automatisch deinen Klarnamen an alle Webseiten.",
              "Der Switch speichert alle Passwörter öffentlich im Internet.",
            ],
            "Die Kette aus Server-Log (IP + Zeit) und Provider-Zuordnung bleibt vom Inkognito-Modus unberührt.",
            "Verfolge die Stationen Gerät → Router → Provider → Webserver.",
          ),
          cc(
            "Warum hilft der Inkognito-Modus an einem geteilten Schulcomputer trotzdem in einer bestimmten Situation?",
            "Die nächste Person an demselben PC sieht deinen lokalen Verlauf und deine offene Anmeldung nicht.",
            [
              "Er schaltet die öffentliche IP-Adresse des Schulrouters ab.",
              "Er verhindert, dass Webseiten überhaupt Daten an deinen Browser senden.",
            ],
            "Lokal am geteilten Gerät verhindert ein privates Fenster gespeicherte Sitzungen und Verlaufseinträge.",
            "Unterscheide lokale Spuren auf dem Gerät von Spuren im Netzwerk.",
          ),
          cc(
            "Warum brauchst du zur Zuordnung eines Server-Logs neben der öffentlichen IP-Adresse fast immer auch die genaue Uhrzeit?",
            "Weil Provider öffentliche IP-Adressen oft dynamisch neu vergeben und derselbe Zahlenwert später einem anderen Anschluss gehören kann.",
            [
              "Weil IP-Adressen nur tagsüber gültig sind.",
              "Weil ohne Uhrzeit kein Browser eine Webseite anzeigen kann.",
            ],
            "Erst die Kombination aus öffentlicher IP und exaktem Zeitstempel ordnet den Anschluss eindeutig zu.",
            "Überlege, ob jeder Hausanschluss für immer dieselbe öffentliche IP behält.",
          ),
          cc(
            "Ein Webserver zeigt in seinem Log 198.51.100.24 – die öffentliche IP der Schule. Warum kennt der Betreiber der Webseite trotzdem nicht sofort deinen Namen?",
            "Der Webserver sieht nur die öffentliche IP des Schulanschlusses; persönliche Daten kennt der Betreiber nicht ohne Konto oder rechtliche Auskunft.",
            [
              "Weil die Schule gar keine IP-Adresse hat.",
              "Weil alle Schüler dieselbe E-Mail-Adresse teilen müssen.",
            ],
            "Anonymität ist zwar nur vermeintlich, aber ein fremder Server sieht zunächst nur die Anschluss-IP, nicht direkt deinen Ausweis.",
            "Trenne das Wissen des Webservers vom Wissen des Providers.",
          ),
        ],
      ),
    ],
  }),

  lesson(id, "1", 4, {
    id: "ms9-url-dns-http-https",
    title: "Von der URL zur Webseite: DNS, HTTP und HTTPS",
    subtitle: "Namensauflösung, Anfrage/Antwort im Browser und Schutz durch HTTPS",
    why: "Jeden Tag tippst du Webadressen ein – wer DNS, HTTP und HTTPS kennt, erkennt auch Risiken im offenen WLAN.",
    figureId: "fig-url-dns-http",
    html: explain(
      [
        "Wenn du eine <strong>URL</strong> wie <code>https://schule-beispiel.de/plan</code> in den Browser eingibst, zerlegt der Browser sie in Protokoll (<code>https</code>), Domain (<code>schule-beispiel.de</code>) und Pfad (<code>/plan</code>). Da Computer im Netz über IP-Adressen kommunizieren, fragt der Browser zuerst einen <strong>DNS-Server (Namensauflösung)</strong> nach der passenden IP-Adresse – ähnlich wie in einem Telefonbuch.",
        "Mit dieser IP-Adresse schickt der Browser eine Anfrage (<strong>HTTP-Request</strong>) an den Webserver. Der Server sendet die angeforderten Daten (z. B. HTML-Code und Bilder) als Antwort (<strong>HTTP-Response</strong>) zurück, und der Browser stellt die fertige Webseite dar.",
        "Bei unverschlüsseltem <strong>HTTP</strong> laufen Daten im Klartext durchs Netz und können etwa in einem offenen WLAN mitgelesen werden. <strong>HTTPS</strong> schützt die Verbindung doppelt: durch <strong>Verschlüsselung</strong> (Inhalte sind unterwegs unlesbar) und durch <strong>Authentifizierung</strong> per digitalem Zertifikat (der Browser prüft, ob er wirklich mit dem Server der angegebenen Domain spricht).",
      ],
      "Für <code>https://shop-beispiel.de/login</code> liefert der DNS-Server die IP <code>203.0.113.88</code>. Über HTTPS prüft der Browser das Zertifikat von <code>shop-beispiel.de</code> und verschlüsselt den Login-Request, sodass ein Mitleser im offenen WLAN das Passwort nicht lesen kann.",
      webRule,
    ),
    rule: webRule,
    terms: [
      ["DNS (Namensauflösung)", "Übersetzt Domainnamen in IP-Adressen.", "Beispiel: schule-beispiel.de → 203.0.113.50."],
      ["HTTP-Request / Response", "Anfrage des Browsers und Antwort des Webservers.", "Unverschlüsseltes HTTP überträgt Daten im Klartext."],
      ["HTTPS", "Sichere Webverbindung durch Verschlüsselung + Authentifizierung.", "Schützt vor Mitlesen und prüft die Server-Echtheit per Zertifikat."],
    ],
    quiz: [
      "Welche Aufgabe übernimmt ein DNS-Server beim Aufrufen einer Webseite?",
      "Er liefert die passende IP-Adresse zu einem Domainnamen.",
      "Er zeichnet die Webseite anstelle des Browsers auf den Bildschirm.",
      "Er ersetzt den Router im lokalen Netzwerk.",
      "DNS steht für die Namensauflösung: Aus einem lesbaren Domainnamen wird die numerische IP-Adresse des Zielservers.",
    ],
    lab: webFlowLab,
    exercises: [
      cases(
        "url-dns-ablauf",
        [
          cc(
            "In der URL https://schule-beispiel.de/plan – welcher Teil ist die Domain?",
            "schule-beispiel.de",
            ["https://", "/plan"],
            "https ist das Protokoll, schule-beispiel.de die Domain und /plan der Pfad.",
            "Welcher Abschnitt nennt den gesuchten Servernamen?",
          ),
          cc(
            "Was sendet der Webserver nach einem erfolgreichen HTTP-Request an den Browser zurück?",
            "Eine HTTP-Response mit den Daten der Webseite (z. B. HTML)",
            [
              "Eine neue URL ohne Inhalt",
              "Die lokale IP-Adresse des Druckers",
            ],
            "Auf den Request (Anfrage) folgt die Response (Antwort) des Webservers.",
            "Request heißt Anfrage, Response heißt Antwort.",
          ),
          cc(
            "Wofür fragt der Browser nach deiner URL-Eingabe zuerst einen DNS-Server?",
            "Um die passende IP-Adresse zum Domainnamen zu erfahren",
            [
              "Um die Schriftart der Webseite zu ändern",
              "Um den lokalen Switch auszuschalten",
            ],
            "DNS übersetzt menschenlesbare Domainnamen in numerische IP-Adressen.",
            "Vergleiche DNS mit einem Telefonbuch für das Internet.",
          ),
          cc(
            "In der URL https://schule-beispiel.de/plan – welcher Teil gibt an, welche einzelne Seite auf dem Server angefordert wird?",
            "Der Pfad /plan",
            ["Das Protokoll https://", "Der Punkt in .de"],
            "Nach der Domain bezeichnet der Pfad die konkrete Ressource auf dem Webserver.",
            "Schau dir den letzten Teil hinter dem Schrägstrich an.",
          ),
        ],
        [
          cc(
            "In welcher Reihenfolge laufen die Schritte von der URL-Eingabe bis zur fertigen Webseite ab?",
            "URL zerlegen → DNS-Namensauflösung → Request senden → Response erhalten → Seite im Browser darstellen",
            [
              "Response erhalten → DNS-Namensauflösung → URL eingeben → Request senden",
              "Seite darstellen → HTTP-Request → DNS-Anfrage → Router abschalten",
            ],
            "Ohne DNS-IP kennt der Browser das Ziel nicht; erst nach Request und Response kann er die Seite rendern.",
            "Ordne Start, Adresssuche, Anfrage, Antwort und Anzeige zeitlich.",
          ),
          cc(
            "Du kannst eine Seite über ihre direkte IP-Adresse erreichen, aber über ihren Domainnamen erscheint „Server nicht gefunden“. Welche Stelle ist am ehesten gestört?",
            "Die DNS-Namensauflösung",
            [
              "Der Monitor deines Computers",
              "Die Darstellung von HTML im Browser",
            ],
            "Wenn die direkte IP funktioniert, steht die Verbindung zum Server – nur die Übersetzung von Name zu IP fehlt.",
            "Welcher Dienst übersetzt Namen in IP-Adressen?",
          ),
          cc(
            "Ein Webserver schickt HTML-Code und Bilder in der HTTP-Response zurück. Welches Programm macht daraus die sichtbare Webseite mit Layout und Links?",
            "Der Webbrowser auf deinem Gerät",
            [
              "Der DNS-Server",
              "Der Switch im Schulnetz",
            ],
            "Der Browser interpretiert HTML, Styles und Bilder und zeichnet die fertige Seite.",
            "Überlege, welches Programm auf deinem Gerät den Code darstellt.",
          ),
          cc(
            "Warum tippen Menschen im Alltag schule-beispiel.de statt 203.0.113.50 ein, obwohl Computer intern mit IP-Adressen arbeiten?",
            "Domainnamen sind leicht merkbar und bleiben gleich, selbst wenn sich die IP-Adresse des Servers im DNS ändert.",
            [
              "Weil Browser überhaupt keine IP-Adressen verbinden können.",
              "Weil IP-Adressen nur für E-Mails, nicht für Webseiten gelten.",
            ],
            "DNS entkoppelt den merkbaren Namen von der technischen Server-IP.",
            "Denke an Merkbarkeit und Austauschbarkeit eines Servers.",
          ),
        ],
      ),
      cases(
        "http-https-schutz",
        [
          cc(
            "Welche zwei Sicherheitsziele erfüllt HTTPS im Unterschied zu einfachem HTTP?",
            "Verschlüsselung der Daten und Authentifizierung des Servers per Zertifikat",
            [
              "Automatische Löschung des Browser-Verlaufs und höhere Bildschirmauflösung",
              "Kostenloses WLAN und Verbergen der öffentlichen IP vor dem Provider",
            ],
            "HTTPS verschlüsselt den Datenverkehr und bestätigt über ein Zertifikat die Identität des Servers.",
            "Achte auf die beiden Fachbegriffe im Merksatz.",
          ),
          cc(
            "Du willst dich im offenen Café-WLAN bei einem Konto anmelden. Woran erkennst du zuerst, dass die Verbindung verschlüsselt ist?",
            "An https:// in der Adresszeile und dem gültigen Zertifikat für die echte Domain",
            [
              "An einem bunten Logo auf der Webseite",
              "Daran, dass die Adresse mit http:// beginnt",
            ],
            "Nur HTTPS schützt Zugangsdaten vor dem Mitlesen im offenen Funknetz.",
            "Vergleiche http:// und https://.",
          ),
          cc(
            "Was bestätigt das digitale Zertifikat eines Webservers bei HTTPS?",
            "Die Echtheit des Servers für die aufgerufene Domain (Authentifizierung)",
            [
              "Dass der Download genau 1 Sekunde dauert",
              "Dass kein Provider deine öffentliche IP kennt",
            ],
            "Die Authentifizierung prüft, ob der antwortende Server wirklich zur angezeigten Domain gehört.",
            "Wofür steht das Wort Authentifizierung?",
          ),
          cc(
            "Welche Datenübertragung lässt sich in einem ungesicherten öffentlichen WLAN am leichtesten im Klartext mitlesen?",
            "Ein Login-Formular über unverschlüsseltes HTTP",
            [
              "Ein Login-Formular über HTTPS mit gültigem Zertifikat",
              "Eine gespeicherte Textdatei ohne Netzwerkverbindung",
            ],
            "Unverschlüsseltes HTTP überträgt Benutzernamen und Passwort lesbar im Klartext.",
            "Prüfe, welches Protokoll Daten unverschlüsselt sendet.",
          ),
        ],
        [
          cc(
            "Eine gefälschte Phishing-Seite unter https://schu1e-login.example zeigt ebenfalls HTTPS an. Was bedeutet das?",
            "Die Verbindung zur gefälschten Domain ist zwar verschlüsselt, aber die Domain selbst gehört nicht der echten Schule.",
            [
              "HTTPS beweist automatisch, dass jede Seite vertrauenswürdig und echt ist.",
              "HTTPS verhindert, dass der Betreiber der gefälschten Seite deine Eingaben erhält.",
            ],
            "HTTPS authentifiziert nur die tatsächlich aufgerufene Domain – du musst die Schreibweise der Domain selbst prüfen.",
            "Prüfe genau, wofür das Zertifikat ausgestellt ist.",
          ),
          cc(
            "Bei unverschlüsseltem HTTP sendet dein Browser ein Formular über ein offenes WLAN. Wer kann den Inhalt unterwegs lesen?",
            "Ein Mitleser im selben offenen WLAN oder auf Zwischenstationen im Netz",
            [
              "Niemand, weil HTTP bereits automatisch alle Daten verschlüsselt",
              "Nur der DNS-Server, niemals ein Mitleser im WLAN",
            ],
            "Bei HTTP werden Request und Response im Klartext übertragen.",
            "Was fehlt bei HTTP im Vergleich zu HTTPS?",
          ),
          cc(
            "Dein Browser zeigt beim Aufruf einer HTTPS-Seite eine rote Warnung wegen eines abgelaufenen oder fremden Zertifikats. Wie verhältst du dich richtig?",
            "Die Seite abbrechen und dort keine Zugangsdaten eingeben, weil die Echtheit nicht gesichert ist.",
            [
              "Die Warnung sofort ignorieren und das Passwort zweimal eintippen.",
              "Von https:// auf http:// wechseln, damit die Warnung verschwindet.",
            ],
            "Ein ungültiges Zertifikat kann auf eine Fehlkonfiguration oder einen Angriff hinweisen.",
            "Welche der beiden HTTPS-Aufgaben schlägt bei einer Zertifikatswarnung fehl?",
          ),
          cc(
            "Schützt HTTPS auch vor der Aufzeichnung deiner öffentlichen IP-Adresse beim Webserver?",
            "Nein: HTTPS verschlüsselt die Inhalte auf dem Weg, aber der Zielserver benötigt deine öffentliche IP weiterhin für die Verbindung.",
            [
              "Ja, HTTPS ersetzt die IP-Adresse vollständig durch ein Zertifikat.",
              "Ja, mit HTTPS sieht weder Router noch Provider, dass du online bist.",
            ],
            "HTTPS schützt Vertraulichkeit und Server-Echtheit, macht dich aber nicht anonym.",
            "Unterscheide Inhaltsschutz (HTTPS) von Adressierung (IP).",
          ),
        ],
      ),
    ],
  }),
];

export const STAGE_INFORMATIONSAUSTAUSCH: Stage = {
  id,
  stageNumber: 1,
  title: "Digitaler Informationsaustausch",
  subtitle: "Lokale Netzwerke, IP-Adressen, vermeintliche Anonymität und Webabläufe",
  icon: "network",
  accent: "teal",
  badgeTitle: "Netzwerkprofi",
  lehrplanLabel: "R9 und M9 · Inf9 LB 1",
  module: "1",
  lessons,
};
