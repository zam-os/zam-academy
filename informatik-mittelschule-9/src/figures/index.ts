/**
 * Interactive three-part inline-SVG explorer diagrams for every lesson of
 * Informatik 9 Mittelschule. Every diagram uses theme CSS tokens so light mode,
 * dark mode and the per-Lernbereich accent colour apply automatically.
 */
import { arrow, badge, label, labels, panel, part, svg } from "./draw";

export interface FigureDef {
  title: string;
  caption: string;
  defaultPartTitle: string;
  defaultPartInfo: string;
  draw: () => string;
}

function threeColumnFigure(
  ariaTitle: string,
  cols: [
    { id: string; num: string; cls: string; title: string; info: string; body: string },
    { id: string; num: string; cls: string; title: string; info: string; body: string },
    { id: string; num: string; cls: string; title: string; info: string; body: string },
  ],
  connect = true,
): string {
  const xs = [16, 224, 432];
  const w = 182;
  const h = 156;
  const boxes = cols
    .map((col, i) => {
      const x = xs[i];
      return part(
        col.id,
        col.title,
        col.info,
        `${panel(x, 22, w, h, col.cls)}${badge(x + 22, 44, col.num)}${labels(x + 42, 42, col.title, "fig-lbl fig-strong", "start", 15)}${col.body}`,
        i === 0,
      );
    })
    .join("");
  const arrows = connect
    ? `${arrow(200, 100, 222, 100)}${arrow(408, 100, 430, 100)}`
    : "";
  return svg(630, 198, ariaTitle, `${boxes}${arrows}`);
}

export const FIGURES: Record<string, FigureDef> = {
  // ─── Etappe 1 · Digitaler Informationsaustausch ─────────────────────────

  "fig-lokales-netzwerk": {
    title: "Entdeckerbild: Bausteine eines lokalen Netzwerks",
    caption: "Klicke oder tippe auf einen der drei Bausteine, um seine Aufgabe im lokalen Netz zu sehen.",
    defaultPartTitle: "1 · Switch (Kabelverteiler)",
    defaultPartInfo: "Ein Switch verbindet mehrere verkabelte Geräte im LAN (z. B. PCs und Drucker) und leitet Datenpakete gezielt an den richtigen Anschluss weiter.",
    draw: () =>
      threeColumnFigure("Aufbau eines lokalen Netzwerks mit Switch, Accesspoint und Router", [
        {
          id: "switch",
          num: "1",
          cls: "fig-box-teal",
          title: "Switch",
          info: "Ein Switch verbindet mehrere verkabelte Geräte im LAN (z. B. PCs und Drucker) und leitet Datenpakete gezielt an den richtigen Anschluss weiter.",
          body: `
            <rect x="44" y="76" width="126" height="28" rx="6" class="fig-chip"/>
            <circle cx="64" cy="90" r="4" class="fig-dot-ok"/><circle cx="84" cy="90" r="4" class="fig-dot-ok"/>
            <circle cx="104" cy="90" r="4" class="fig-dot-ok"/><circle cx="124" cy="90" r="4" class="fig-dot-ok"/>
            <circle cx="144" cy="90" r="4" class="fig-dot-muted"/>
            ${labels(107, 128, "Verbindet PCs &\nDrucker per LAN-Kabel", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "accesspoint",
          num: "2",
          cls: "fig-box-blue",
          title: "Accesspoint",
          info: "Ein Accesspoint erzeugt ein Funknetz (WLAN), über das Tablets, Smartphones und Laptops drahtlos mit dem lokalen Netzwerk verbunden werden.",
          body: `
            <circle cx="315" cy="96" r="5" class="fig-dot-accent"/>
            <path d="M303 86A16 16 0 0 1 327 86M295 78A26 26 0 0 1 335 78" class="fig-wave"/>
            ${labels(315, 128, "Bindet Tablets &\nLaptops per WLAN ein", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "router",
          num: "3",
          cls: "fig-box-violet",
          title: "Router",
          info: "Ein Router verbindet das lokale Netzwerk (LAN) mit dem Internet und vermittelt Datenpakete zwischen beiden Netzen. Heimrouter vereinen oft alle drei Geräte.",
          body: `
            <rect x="466" y="76" width="114" height="28" rx="6" class="fig-chip"/>
            ${label(523, 94, "LAN  ⇄  Internet", "fig-lbl fig-mono fig-small")}
            ${labels(523, 128, "Verbindet lokales Netz\nmit dem Internet", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  "fig-ip-adressen": {
    title: "Entdeckerbild: Aufbau und Rolle einer IP-Adresse (ohne Subnetz)",
    caption: "Erkunde die drei Regeln zur IPv4-Adresse in lokalen Netzen und am Übergang ins Internet.",
    defaultPartTitle: "1 · Vier Zahlenblöcke (0 bis 255)",
    defaultPartInfo: "Eine IPv4-Adresse besteht aus vier ganzen Zahlen zwischen 0 und 255, getrennt durch Punkte (z. B. 192.168.1.24). Ein Block wie 256 ist ungültig.",
    draw: () =>
      threeColumnFigure("IPv4-Adresse: Aufbau, Eindeutigkeit im LAN und Router-Übergang", [
        {
          id: "bloecke",
          num: "1",
          cls: "fig-box-teal",
          title: "4 Blöcke (0–255)",
          info: "Eine IPv4-Adresse besteht aus vier ganzen Zahlen zwischen 0 und 255, getrennt durch Punkte (z. B. 192.168.1.24). Ein Block wie 256 ist ungültig.",
          body: `
            <rect x="30" y="76" width="154" height="30" rx="7" class="fig-chip"/>
            ${label(107, 96, "192.168.1.24", "fig-lbl fig-mono fig-strong")}
            ${labels(107, 130, "4 Zahlen mit Punkten\nJeder Block: 0 bis 255", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "eindeutig",
          num: "2",
          cls: "fig-box-amber",
          title: "Eindeutig im LAN",
          info: "Im selben lokalen Netz braucht jedes Gerät eine eigene IP-Adresse (z. B. .10 und .20). Nutzen zwei Geräte dieselbe IP, entsteht ein Adresskonflikt.",
          body: `
            <rect x="240" y="72" width="150" height="22" rx="5" class="fig-chip"/>
            ${label(315, 87, "PC A: 192.168.1.10", "fig-lbl fig-mono fig-small")}
            <rect x="240" y="100" width="150" height="22" rx="5" class="fig-chip"/>
            ${label(315, 115, "PC B: 192.168.1.20", "fig-lbl fig-mono fig-small")}
            ${label(315, 146, "Doppelte IP = Konflikt", "fig-lbl fig-small")}`,
        },
        {
          id: "uebergang",
          num: "3",
          cls: "fig-box-violet",
          title: "Lokal & öffentlich",
          info: "Nach innen nutzt der Router eine lokale Adresse (z. B. 192.168.1.1), nach außen ins Internet eine öffentliche Adresse seines Anschlusses (z. B. 198.51.100.7).",
          body: `
            <rect x="448" y="72" width="150" height="22" rx="5" class="fig-chip"/>
            ${label(523, 87, "LAN: 192.168.1.1", "fig-lbl fig-mono fig-small")}
            <rect x="448" y="100" width="150" height="22" rx="5" class="fig-chip"/>
            ${label(523, 115, "WAN: 198.51.100.7", "fig-lbl fig-mono fig-small")}
            ${label(523, 146, "Router übersetzt Adresse", "fig-lbl fig-small")}`,
        },
      ]),
  },

  "fig-anonymitaet": {
    title: "Entdeckerbild: Warum Anonymität im Netz nur vermeintlich ist",
    caption: "Verfolge in drei Stationen, welche Spuren bei jeder Anfrage trotz Inkognito-Tab oder Spitzname entstehen.",
    defaultPartTitle: "1 · Router & Anschluss-IP",
    defaultPartInfo: "Auch im Inkognito-Modus oder unter einem Fantasienamen verlässt jede Anfrage das lokale Netz mit der öffentlichen IP-Adresse deines Routers.",
    draw: () =>
      threeColumnFigure("Datenspuren vom lokalen Netz über den Internetanbieter zum Webserver", [
        {
          id: "router-spur",
          num: "1",
          cls: "fig-box-teal",
          title: "Dein Router",
          info: "Auch im Inkognito-Modus oder unter einem Fantasienamen verlässt jede Anfrage das lokale Netz mit der öffentlichen IP-Adresse deines Routers.",
          body: `
            <rect x="30" y="76" width="154" height="30" rx="7" class="fig-chip"/>
            ${label(107, 95, "IP: 198.51.100.24", "fig-lbl fig-mono fig-small")}
            ${labels(107, 130, "Inkognito löscht nur\nden lokalen Verlauf", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "provider-spur",
          num: "2",
          cls: "fig-box-amber",
          title: "Provider",
          info: "Der Internetanbieter vergibt die öffentliche IP-Adresse an deinen Anschluss und kennt die Zuordnung zwischen Anschluss, IP-Adresse und Zeitpunkt.",
          body: `
            <rect x="240" y="76" width="150" height="30" rx="7" class="fig-chip"/>
            ${label(315, 95, "15:10 → Anschluss 9b", "fig-lbl fig-mono fig-small")}
            ${labels(315, 130, "Verbindet öffentliche IP\nmit dem Vertrag/Anschluss", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "server-log",
          num: "3",
          cls: "fig-box-red",
          title: "Server-Log",
          info: "Der Zielserver protokolliert meist Zeitpunkt, öffentliche IP-Adresse, aufgerufene Seite und Browserangaben – damit bleibt der Aufruf technisch nachvollziehbar.",
          body: `
            <rect x="448" y="76" width="150" height="30" rx="7" class="fig-chip"/>
            ${label(523, 95, "Zeit · IP · Seite", "fig-lbl fig-mono fig-small")}
            ${labels(523, 130, "Beitrag + Zeit + IP\nlassen sich verknüpfen", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  "fig-url-dns-http": {
    title: "Entdeckerbild: Von der URL zur angezeigten Webseite",
    caption: "Klicke auf die drei Schritte, um Namensauflösung (DNS), HTTP-Austausch und HTTPS zu erkunden.",
    defaultPartTitle: "1 · URL & DNS-Namensauflösung",
    defaultPartInfo: "Du gibst eine URL wie https://schule-beispiel.de/plan ein. Der Browser fragt einen DNS-Server nach der passenden IP-Adresse zur Domain.",
    draw: () =>
      threeColumnFigure("Ablauf einer Webanfrage über DNS, HTTP-Request/Response und HTTPS", [
        {
          id: "dns",
          num: "1",
          cls: "fig-box-teal",
          title: "URL & DNS",
          info: "Du gibst eine URL wie https://schule-beispiel.de/plan ein. Der Browser fragt einen DNS-Server nach der passenden IP-Adresse zur Domain.",
          body: `
            <rect x="28" y="76" width="158" height="30" rx="7" class="fig-chip"/>
            ${label(107, 95, "DNS → 203.0.113.50", "fig-lbl fig-mono fig-small")}
            ${labels(107, 130, "DNS übersetzt Namen\nin die Ziel-IP-Adresse", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "http",
          num: "2",
          cls: "fig-box-blue",
          title: "Request/Response",
          info: "Der Browser sendet einen HTTP-Request (Anfrage) an den Webserver. Dieser antwortet mit einer HTTP-Response (HTML, Bilder), die der Browser anzeigt.",
          body: `
            <rect x="238" y="72" width="154" height="22" rx="5" class="fig-chip"/>
            ${label(315, 87, "Request: GET /plan", "fig-lbl fig-mono fig-small")}
            <rect x="238" y="100" width="154" height="22" rx="5" class="fig-chip"/>
            ${label(315, 115, "Response: 200 OK", "fig-lbl fig-mono fig-small")}
            ${label(315, 146, "Browser rendert Seite", "fig-lbl fig-small")}`,
        },
        {
          id: "https",
          num: "3",
          cls: "fig-box-green",
          title: "Schutz: HTTPS",
          info: "HTTPS sichert die Verbindung doppelt: Verschlüsselung verhindert das Mitlesen unterwegs, und das Zertifikat (Authentifizierung) bestätigt die Echtheit des Servers.",
          body: `
            <rect x="448" y="76" width="150" height="30" rx="7" class="fig-chip"/>
            ${label(523, 95, "Verschlüsselt + Echtheit", "fig-lbl fig-small fig-strong")}
            ${labels(523, 130, "Schützt vor Mitlesen &\nprüft das Zertifikat", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  // ─── Etappe 2 · Datenverarbeitung ───────────────────────────────────────

  "fig-tabellen-funktionen": {
    title: "Entdeckerbild: Aufbau einer Funktion in der Tabellenkalkulation",
    caption: "Erkunde die drei Bestandteile jeder Tabellenfunktion: Startzeichen, Zellbezüge und Argumente.",
    defaultPartTitle: "1 · Gleichheitszeichen & Funktionsname",
    defaultPartInfo: "Jede Formel beginnt mit einem Gleichheitszeichen (=). Danach folgt der Name der vordefinierten Funktion wie SUMME, PRODUKT, QUOTIENT oder RUNDEN.",
    draw: () =>
      threeColumnFigure("Aufbau einer Funktion in der Tabellenkalkulation", [
        {
          id: "fn-name",
          num: "1",
          cls: "fig-box-amber",
          title: "Start & Name",
          info: "Jede Formel beginnt mit einem Gleichheitszeichen (=). Danach folgt der Name der vordefinierten Funktion wie SUMME, PRODUKT, QUOTIENT oder RUNDEN.",
          body: `
            <rect x="34" y="76" width="146" height="30" rx="7" class="fig-chip"/>
            ${label(107, 96, "=SUMME(...)", "fig-lbl fig-mono fig-strong")}
            ${labels(107, 130, "Ohne „=“ bleibt die\nEingabe bloßer Text", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "fn-bezug",
          num: "2",
          cls: "fig-box-teal",
          title: "Zellbezüge",
          info: "Statt fester Zahlen stehen Zelladressen wie B2; C2 oder Bereiche wie D2:D4 in den Klammern. Ändert sich ein Eingabewert, rechnet die Tabelle automatisch neu.",
          body: `
            <rect x="242" y="76" width="146" height="30" rx="7" class="fig-chip"/>
            ${label(315, 96, "D2:D4  oder  B2; C2", "fig-lbl fig-mono fig-small")}
            ${labels(315, 130, "Doppelpunkt = Bereich\nSemikolon = Einzelwerte", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "fn-arg",
          num: "3",
          cls: "fig-box-green",
          title: "Zusatz-Argument",
          info: "Manche Funktionen brauchen zwei Angaben, getrennt durch ein Semikolon: =RUNDEN(D5/3; 2) rundet auf 2 Nachkommastellen, =QUOTIENT(17; 5) liefert den ganzzahligen Anteil 3.",
          body: `
            <rect x="446" y="76" width="154" height="30" rx="7" class="fig-chip"/>
            ${label(523, 96, "=RUNDEN(D5/3; 2)", "fig-lbl fig-mono fig-small")}
            ${labels(523, 130, "Zweiter Wert steuert\nz. B. Nachkommastellen", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  "fig-prozent-geometrie": {
    title: "Entdeckerbild: Prozent, relative Häufigkeit und Geometrie",
    caption: "Vergleiche drei typische Rechenmodelle aus Mathematik und Alltag in der Tabellenkalkulation.",
    defaultPartTitle: "1 · Prozentrechnung mit absolutem Bezug",
    defaultPartInfo: "Im Prozentformat speichert Zelle C1 den Dezimalwert (z. B. 0,25 für 25 %). Mit Dollarzeichen ($C$1) bleibt der Bezug beim Kopieren fest, sodass =B2*(1-$C$1) den Endpreis und =B2*$C$1 den Rabatt liefert.",
    draw: () =>
      threeColumnFigure("Drei Rechenmodelle: Prozentrechnung, relative Häufigkeit und Geometrie mit WURZEL", [
        {
          id: "prozent",
          num: "1",
          cls: "fig-box-amber",
          title: "Prozent & Rabatt",
          info: "Im Prozentformat speichert Zelle C1 den Dezimalwert (z. B. 0,25 für 25 %). Mit Dollarzeichen ($C$1) bleibt der Bezug beim Kopieren fest, sodass =B2*(1-$C$1) den Endpreis und =B2*$C$1 den Rabatt liefert.",
          body: `
            <rect x="28" y="76" width="158" height="30" rx="7" class="fig-chip"/>
            ${label(107, 96, "=B2*(1-$C$1)", "fig-lbl fig-mono fig-small")}
            ${labels(107, 130, "C1 = 0,25 (Format 25 %)\n80 € → Endpreis 60 €", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "haeufigkeit",
          num: "2",
          cls: "fig-box-teal",
          title: "Rel. Häufigkeit",
          info: "Die relative Häufigkeit teilt die absolute Anzahl einer Gruppe durch die Gesamtzahl (=B2/$B$5). Alle relativen Häufigkeiten zusammen ergeben 1 beziehungsweise 100 %.",
          body: `
            <rect x="242" y="76" width="146" height="30" rx="7" class="fig-chip"/>
            ${label(315, 96, "=B2/$B$5", "fig-lbl fig-mono fig-small")}
            ${labels(315, 130, "10 von 20 Stimmen\n→ 0,50 bzw. 50 %", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "geometrie",
          num: "3",
          cls: "fig-box-violet",
          title: "Fläche & WURZEL",
          info: "Mit WURZEL bestimmst du zum Beispiel aus einem Quadratinhalt die Seitenlänge (=WURZEL(A2)) oder mit dem Satz des Pythagoras eine Diagonale (=WURZEL(B2^2+C2^2)).",
          body: `
            <rect x="444" y="76" width="158" height="30" rx="7" class="fig-chip"/>
            ${label(523, 96, "=WURZEL(B2^2+C2^2)", "fig-lbl fig-mono fig-small")}
            ${labels(523, 130, "Rechteck 3 cm · 4 cm\n→ Diagonale 5 cm", "fig-lbl fig-small", "middle", 16)}`,
        },
      ], false),
  },

  "fig-wenn-funktion": {
    title: "Entdeckerbild: Die drei Teile der WENN-Funktion",
    caption: "Eine WENN-Funktion prüft eine Bedingung und gibt je nach Ergebnis einen von zwei Werten aus.",
    defaultPartTitle: "1 · Prüfung (Bedingung)",
    defaultPartInfo: "Der erste Teil vergleicht Werte mit Operatoren wie >=, >, <=, < oder = (z. B. B2>=50). Das Ergebnis der Prüfung ist immer entweder WAHR oder FALSCH.",
    draw: () =>
      threeColumnFigure("Aufbau der WENN-Funktion: Prüfung, Dann-Wert und Sonst-Wert", [
        {
          id: "wenn-test",
          num: "1",
          cls: "fig-box-amber",
          title: "Prüfung",
          info: "Der erste Teil vergleicht Werte mit Operatoren wie >=, >, <=, < oder = (z. B. B2>=50). Das Ergebnis der Prüfung ist immer entweder WAHR oder FALSCH.",
          body: `
            <rect x="34" y="76" width="146" height="30" rx="7" class="fig-chip"/>
            ${label(107, 96, "B2 >= 50", "fig-lbl fig-mono fig-strong")}
            ${labels(107, 130, "Liefert genau eins:\nWAHR oder FALSCH", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "wenn-dann",
          num: "2",
          cls: "fig-box-green",
          title: "Dann-Wert",
          info: "Ist die Prüfung WAHR, zeigt die Zelle den zweiten Teil an. Das kann eine Zahl (0), eine Rechnung (B2*0,9) oder Text in Anführungszeichen (\"gratis\") sein.",
          body: `
            <rect x="242" y="76" width="146" height="30" rx="7" class="fig-chip"/>
            ${label(315, 96, "0  oder  \"gratis\"", "fig-lbl fig-mono fig-small")}
            ${labels(315, 130, "Gilt bei WAHR\nText mit „…“ setzen", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "wenn-sonst",
          num: "3",
          cls: "fig-box-red",
          title: "Sonst-Wert",
          info: "Ist die Prüfung FALSCH, wird stattdessen der dritte Teil ausgegeben. Auch hier sind Zahlen, Formeln oder Texte in Anführungszeichen erlaubt.",
          body: `
            <rect x="448" y="76" width="150" height="30" rx="7" class="fig-chip"/>
            ${label(523, 96, "4,90  oder  \"üben\"", "fig-lbl fig-mono fig-small")}
            ${labels(523, 130, "Gilt bei FALSCH\nimmer nach dem 2. „;“", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  "fig-diagramme": {
    title: "Entdeckerbild: Den passenden Diagrammtyp auswählen",
    caption: "Vergleiche die drei großen Diagrammgruppen: Größenvergleich, Anteile am Ganzen und zeitlicher Verlauf.",
    defaultPartTitle: "1 · Vergleichen (Säulen & Balken)",
    defaultPartInfo: "Säulen- und Balkendiagramme vergleichen einzelne Werte klar nebeneinander. Balken (waagerecht) bieten viel Platz für lange Beschriftungen. Die Achse beginnt fair bei 0.",
    draw: () =>
      threeColumnFigure("Diagrammtypen im Überblick: Säulen/Balken, Kreis/Streifen und Linie", [
        {
          id: "diag-vergleich",
          num: "1",
          cls: "fig-box-amber",
          title: "Säulen & Balken",
          info: "Säulen- und Balkendiagramme vergleichen einzelne Werte klar nebeneinander. Balken (waagerecht) bieten viel Platz für lange Beschriftungen. Die Achse beginnt fair bei 0.",
          body: `
            <rect x="64" y="88" width="18" height="24" rx="2" class="fig-bar-1"/>
            <rect x="92" y="72" width="18" height="40" rx="2" class="fig-bar-2"/>
            <rect x="120" y="80" width="18" height="32" rx="2" class="fig-bar-3"/>
            <line x1="54" y1="112" x2="152" y2="112" class="fig-axis"/>
            ${labels(107, 136, "Einzelwerte vergleichen\nBalken bei langen Namen", "fig-lbl fig-small", "middle", 15)}`,
        },
        {
          id: "diag-anteile",
          num: "2",
          cls: "fig-box-teal",
          title: "Kreis & Streifen",
          info: "Kreis- und Streifendiagramme zeigen Anteile an einem Ganzen (Summe = 100 %). 50 % entsprechen genau der Hälfte (180° im Kreis bzw. 5 cm auf einem 10-cm-Streifen).",
          body: `
            <circle cx="290" cy="92" r="20" class="fig-bar-2"/>
            <path d="M290 92L290 72A20 20 0 0 1 290 112Z" class="fig-bar-1"/>
            <rect x="322" y="84" width="32" height="16" class="fig-bar-1"/>
            <rect x="354" y="84" width="20" height="16" class="fig-bar-2"/>
            <rect x="374" y="84" width="12" height="16" class="fig-bar-3"/>
            ${labels(315, 136, "Anteile am Ganzen\nSumme immer 100 %", "fig-lbl fig-small", "middle", 15)}`,
        },
        {
          id: "diag-linie",
          num: "3",
          cls: "fig-box-violet",
          title: "Linie (M9)",
          info: "Ein Liniendiagramm stellt zeitliche Verläufe (z. B. Temperaturen über Tage oder Monate) dar, sodass Steigen, Fallen und Trends auf einen Blick erkennbar sind.",
          body: `
            <line x1="468" y1="112" x2="578" y2="112" class="fig-axis"/>
            <polyline points="474,104 498,92 522,96 546,78 570,72" fill="none" class="fig-line-chart"/>
            <circle cx="474" cy="104" r="3" class="fig-dot-accent"/><circle cx="498" cy="92" r="3" class="fig-dot-accent"/>
            <circle cx="522" cy="96" r="3" class="fig-dot-accent"/><circle cx="546" cy="78" r="3" class="fig-dot-accent"/>
            <circle cx="570" cy="72" r="3" class="fig-dot-accent"/>
            ${labels(523, 136, "Zeitliche Entwicklung\nTrends klar ablesen", "fig-lbl fig-small", "middle", 15)}`,
        },
      ], false),
  },

  // ─── Etappe 3 · Programmieren ───────────────────────────────────────────

  "fig-objekte-bausteine": {
    title: "Entdeckerbild: Objekt, Methode und algorithmische Bausteine",
    caption: "Klicke die drei Bausteine an, um objektorientierte Steuerung im Programm zu überblicken.",
    defaultPartTitle: "1 · Objekt & Attribute",
    defaultPartInfo: "Ein Objekt (z. B. drohne) besitzt Attribute wie Position (x | y) und gesammelte Sterne. Die aktuellen Attributwerte bilden den Zustand des Objekts.",
    draw: () =>
      threeColumnFigure("Objektorientiertes Steuern mit Objekten, Methoden und Kontrollstrukturen", [
        {
          id: "obj-zustand",
          num: "1",
          cls: "fig-box-violet",
          title: "Objekt & Zustand",
          info: "Ein Objekt (z. B. drohne) besitzt Attribute wie Position (x | y) und gesammelte Sterne. Die aktuellen Attributwerte bilden den Zustand des Objekts.",
          body: `
            <rect x="30" y="72" width="154" height="46" rx="7" class="fig-chip"/>
            ${labels(107, 90, "drohne\n(0 | 0) · sterne = 0", "fig-lbl fig-mono fig-small", "middle", 16)}
            ${label(107, 144, "Speichert eigene Werte", "fig-lbl fig-small")}`,
        },
        {
          id: "obj-methode",
          num: "2",
          cls: "fig-box-teal",
          title: "Methodenaufruf",
          info: "Mit der Punktnotation (z. B. drohne.fliegeRechts()) rufst du eine Aktion genau dieses Objekts auf. Dabei ändern sich seine Attribute.",
          body: `
            <rect x="236" y="76" width="158" height="30" rx="7" class="fig-chip"/>
            ${label(315, 95, "drohne.fliegeRechts()", "fig-lbl fig-mono fig-small")}
            ${labels(315, 130, "Zielobjekt vor dem Punkt\nAktion nach dem Punkt", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "obj-struktur",
          num: "3",
          cls: "fig-box-amber",
          title: "Steuerbausteine",
          info: "Sequenz, Alternative (Wenn/Sonst), Wiederholung (Schleife) und ihre Schachtelung bestimmen, in welcher Reihenfolge und unter welcher Bedingung Methoden laufen.",
          body: `
            <rect x="448" y="72" width="150" height="46" rx="7" class="fig-chip"/>
            ${labels(523, 90, "Wiederhole 4×\nWenn Stern: sammle()", "fig-lbl fig-mono fig-small", "middle", 16)}
            ${label(523, 144, "Schachtelung im Block", "fig-lbl fig-small")}`,
        },
      ]),
  },

  "fig-eva-variablen": {
    title: "Entdeckerbild: Ein- und Ausgabe mit Variablen (EVA-Prinzip)",
    caption: "Erkunde, wie Eingabe, Verarbeitung mit Variablen und Ausgabe in einer Anwendung zusammenspielen.",
    defaultPartTitle: "1 · Eingabe (E)",
    defaultPartInfo: "Die Nutzerin oder der Nutzer gibt Daten ein (z. B. einen Zahlentipp). Eine Wertzuweisung speichert diesen Wert unter einem sprechenden Bezeichner wie tipp.",
    draw: () =>
      threeColumnFigure("EVA-Prinzip mit Variablen, Datentypen und Wertzuweisung", [
        {
          id: "eva-e",
          num: "1",
          cls: "fig-box-teal",
          title: "Eingabe (E)",
          info: "Die Nutzerin oder der Nutzer gibt Daten ein (z. B. einen Zahlentipp). Eine Wertzuweisung speichert diesen Wert unter einem sprechenden Bezeichner wie tipp.",
          body: `
            <rect x="34" y="76" width="146" height="30" rx="7" class="fig-chip"/>
            ${label(107, 95, "tipp ← eingabe()", "fig-lbl fig-mono fig-small")}
            ${labels(107, 130, "Bezeichner: tipp\nDatentyp: Ganzzahl", "fig-lbl fig-small", "middle", 16)}`,
        },
        {
          id: "eva-v",
          num: "2",
          cls: "fig-box-violet",
          title: "Verarbeitung (V)",
          info: "Das Programm rechnet und vergleicht mit den gespeicherten Variablen. Bei versuche ← versuche + 1 wird rechts der alte Wert gelesen und links das Ergebnis gespeichert.",
          body: `
            <rect x="236" y="72" width="158" height="44" rx="7" class="fig-chip"/>
            ${labels(315, 90, "versuche ← versuche + 1\ngefunden ← (tipp = 12)", "fig-lbl fig-mono fig-small", "middle", 16)}
            ${label(315, 144, "Wahrheitswert: wahr/falsch", "fig-lbl fig-small")}`,
        },
        {
          id: "eva-a",
          num: "3",
          cls: "fig-box-green",
          title: "Ausgabe (A)",
          info: "Das Ergebnis wird als Text-Variable (z. B. hinweis ← \"Treffer!\") verständlich zurückgegeben, sodass die spielende Person direkt reagieren kann.",
          body: `
            <rect x="446" y="76" width="154" height="30" rx="7" class="fig-chip"/>
            ${label(523, 95, "ausgabe(hinweis)", "fig-lbl fig-mono fig-small")}
            ${labels(523, 130, "Datentyp: Text\nKlare Rückmeldung", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  "fig-teilmethoden": {
    title: "Entdeckerbild: Abläufe mit Teilmethoden strukturieren",
    caption: "Sieh dir an, wie Teilmethoden ein Spielprojekt übersichtlich und leicht veränderbar machen.",
    defaultPartTitle: "1 · Hauptmethode (Überblick)",
    defaultPartInfo: "Die Hauptmethode (z. B. spielStarten()) ruft sprechend benannte Teilmethoden nacheinander auf und liest sich dadurch wie ein klarer Ablaufplan.",
    draw: () =>
      threeColumnFigure("Zerlegung einer Anwendung in Hauptmethode und wiederverwendbare Teilmethoden", [
        {
          id: "tm-haupt",
          num: "1",
          cls: "fig-box-violet",
          title: "Hauptmethode",
          info: "Die Hauptmethode (z. B. spielStarten()) ruft sprechend benannte Teilmethoden nacheinander auf und liest sich dadurch wie ein klarer Ablaufplan.",
          body: `
            <rect x="30" y="72" width="154" height="46" rx="7" class="fig-chip"/>
            ${labels(107, 90, "spielStarten():\n  rundeSpielen() × 3", "fig-lbl fig-mono fig-small", "middle", 16)}
            ${label(107, 144, "Kurz & gut lesbar", "fig-lbl fig-small")}`,
        },
        {
          id: "tm-teile",
          num: "2",
          cls: "fig-box-teal",
          title: "Teilmethoden",
          info: "Jede Teilmethode übernimmt genau eine abgegrenzte Aufgabe, etwa eingabePruefen(), punkteAktualisieren() oder anzeigeZeigen(). Nach dem Ende kehrt der Ablauf zurück.",
          body: `
            <rect x="236" y="70" width="158" height="22" rx="5" class="fig-chip"/>
            ${label(315, 85, "punkteAktualisieren()", "fig-lbl fig-mono fig-small")}
            <rect x="236" y="98" width="158" height="22" rx="5" class="fig-chip"/>
            ${label(315, 113, "anzeigeZeigen()", "fig-lbl fig-mono fig-small")}
            ${label(315, 144, "1 Methode = 1 Aufgabe", "fig-lbl fig-small")}`,
        },
        {
          id: "tm-wartung",
          num: "3",
          cls: "fig-box-green",
          title: "Einmal ändern",
          info: "Statt denselben Code dreimal zu kopieren, steht die Regel nur in einer Teilmethode. Eine Korrektur oder Bonusregel wirkt automatisch in allen Runden.",
          body: `
            <rect x="448" y="76" width="150" height="30" rx="7" class="fig-chip"/>
            ${label(523, 95, "1 Stelle statt 3 Kopien", "fig-lbl fig-small fig-strong")}
            ${labels(523, 130, "Weniger Fehler &\nschneller optimieren", "fig-lbl fig-small", "middle", 16)}`,
        },
      ]),
  },

  "fig-testen-optimieren": {
    title: "Entdeckerbild: Testen, Debuggen und Optimieren im Projekt",
    caption: "Erkunde die drei Schritte, mit denen du ein selbstgestaltetes Spiel zuverlässig machst.",
    defaultPartTitle: "1 · Testplan erstellen",
    defaultPartInfo: "Ein guter Testplan umfasst normale Eingaben, Grenzwerte (darunter, genau darauf, darüber) sowie Fehleingaben – jeweils mit vorab festgelegtem Soll-Ergebnis.",
    draw: () =>
      threeColumnFigure("Projektkreislauf: Testplan, Fehlersuche (Debuggen) und Optimieren", [
        {
          id: "opt-plan",
          num: "1",
          cls: "fig-box-blue",
          title: "Testplan",
          info: "Ein guter Testplan umfasst normale Eingaben, Grenzwerte (darunter, genau darauf, darüber) sowie Fehleingaben – jeweils mit vorab festgelegtem Soll-Ergebnis.",
          body: `
            <rect x="30" y="72" width="154" height="46" rx="7" class="fig-chip"/>
            ${labels(107, 90, "Normal: 5 · Grenze: 3\nFehler: −2 · Neustart", "fig-lbl fig-mono fig-small", "middle", 16)}
            ${label(107, 144, "Soll-Wert vorab notieren", "fig-lbl fig-small")}`,
        },
        {
          id: "opt-debug",
          num: "2",
          cls: "fig-box-red",
          title: "Debuggen",
          info: "Weicht der beobachtete Ist-Wert vom erwarteten Soll-Wert ab, prüfst du Schritt für Schritt Bedingung, Variablenwerte und Initialisierung, um die Ursache zu finden.",
          body: `
            <rect x="236" y="72" width="158" height="46" rx="7" class="fig-chip"/>
            ${labels(315, 90, "Soll: „Gewonnen“\nIst: „Weiter“ (Bug: >)", "fig-lbl fig-mono fig-small", "middle", 16)}
            ${label(315, 144, "Ursache gezielt beheben", "fig-lbl fig-small")}`,
        },
        {
          id: "opt-refine",
          num: "3",
          cls: "fig-box-green",
          title: "Optimieren",
          info: "Nach der Korrektur wiederholst du alle bisherigen Tests (Regressionstest), damit kein neuer Fehler entsteht, und verbesserst Struktur und Benutzerführung.",
          body: `
            <rect x="448" y="72" width="150" height="46" rx="7" class="fig-chip"/>
            ${labels(523, 90, "Alle Tests grün ✓\nKlare Hinweise & Code", "fig-lbl fig-small fig-strong", "middle", 16)}
            ${label(523, 144, "Alte Tests erneut prüfen", "fig-lbl fig-small")}`,
        },
      ]),
  },
};
