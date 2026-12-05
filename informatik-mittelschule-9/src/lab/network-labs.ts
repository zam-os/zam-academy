import { esc } from "../exercises/format";
import type { LabDefinition, LabValues } from "../model/types";
import { action, goal, readout, select } from "./workbench";

function svgWrap(aria: string, body: string, height = 270): string {
  return `<svg class="lab-svg" viewBox="0 0 580 ${height}" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

function box(
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  sub = "",
  cls = "svg-node",
): string {
  return `<g class="${cls}">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>
    <text x="${x + w / 2}" y="${sub ? y + h / 2 - 4 : y + h / 2 + 4}" text-anchor="middle" class="svg-title">${esc(title)}</text>
    ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" class="svg-sub">${esc(sub)}</text>` : ""}
  </g>`;
}

function wire(x1: number, y1: number, x2: number, y2: number, cls = "svg-wire"): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
}

// ─── 1 · Lokales Netzwerk (Router, Switch, Accesspoint) ─────────────────────

const TOPOLOGY_JOBS = [
  {
    label: "3 PCs im Raum per Kabel verbinden",
    needDevice: 1,
    needMedium: 0,
    hint: "Für mehrere verkabelte Endgeräte im LAN brauchst du einen Switch und LAN-Kabel.",
  },
  {
    label: "Tablet drahtlos ins Schulnetz einbinden",
    needDevice: 2,
    needMedium: 1,
    hint: "Für mobile Geräte ohne Kabelanschluss spannt ein Accesspoint ein WLAN auf.",
  },
  {
    label: "PC und Tablet zusammen ins Internet bringen",
    needDevice: 3,
    needMedium: 2,
    hint: "Switch (LAN), Accesspoint (WLAN) und Router (Internetübergang) arbeiten zusammen.",
  },
] as const;

function topologyOk(v: LabValues): boolean {
  const job = TOPOLOGY_JOBS[v.auftrag];
  return v.geraet === job.needDevice && v.medium === job.needMedium;
}

export const topologyLab: LabDefinition = {
  kind: "netzwerk-aufbau",
  title: "Netzwerk-Baukasten",
  intro: "Wähle Auftrag, Netzwerkkomponente und Verbindungsart. Prüfe deinen Aufbau im Schaubild.",
  params: [
    select(
      "auftrag",
      "Auftrag",
      TOPOLOGY_JOBS.map((j) => j.label),
    ),
    select("geraet", "Komponente", [
      "Nur direktes Kabel",
      "Switch",
      "Accesspoint",
      "Switch + Accesspoint + Router",
    ]),
    select("medium", "Verbindung", ["LAN-Kabel", "WLAN-Funk", "LAN-Kabel + WLAN"]),
    { type: "state", key: "tested", value: 0, resetOnChange: true },
  ],
  actions: [action("test", "Aufbau prüfen", (v) => ({ ...v, tested: 1 }))],
  readouts: [
    readout("status", "Prüfergebnis", (v) =>
      v.tested
        ? topologyOk(v)
          ? "Aufbau passt zum Auftrag"
          : "Aufbau unvollständig oder unpassend"
        : "Noch nicht geprüft",
    ),
    readout("hinweis", "Erklärung", (v) =>
      v.tested
        ? topologyOk(v)
          ? TOPOLOGY_JOBS[v.auftrag].hint
          : `Prüfe Komponente und Verbindung: ${TOPOLOGY_JOBS[v.auftrag].hint}`
        : "Stelle Komponente und Verbindung passend zum Auftrag ein.",
    ),
  ],
  goals: [
    goal(
      "lan-switch",
      "Verbinde drei PCs im Raum per LAN-Kabel über einen Switch.",
      (v) => v.tested === 1 && v.auftrag === 0 && topologyOk(v),
    ),
    goal(
      "wlan-ap",
      "Binde das Tablet über einen Accesspoint per WLAN ein.",
      (v) => v.tested === 1 && v.auftrag === 1 && topologyOk(v),
    ),
    goal(
      "kombi-router",
      "Bringe PC und Tablet über Switch, Accesspoint und Router ins Internet.",
      (v) => v.tested === 1 && v.auftrag === 2 && topologyOk(v),
    ),
  ],
  view: {
    render(v) {
      const ok = topologyOk(v);
      const lineCls = v.tested
        ? ok
          ? "svg-wire is-ok"
          : "svg-wire is-bad"
        : "svg-wire";
      const wifiCls = `${lineCls} is-dashed`;
      let body = `<rect x="12" y="12" width="556" height="246" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="34" class="svg-kicker">LOKALES NETZWERK (LAN)</text>`;

      if (v.auftrag === 0) {
        body += box(28, 56, 112, 46, "PC 1", "LAN-Port");
        body += box(28, 116, 112, 46, "PC 2", "LAN-Port");
        body += box(28, 176, 112, 46, "PC 3", "LAN-Port");
      } else if (v.auftrag === 1) {
        body += box(28, 108, 120, 56, "Schultablet", "WLAN-Gerät");
      } else {
        body += box(28, 70, 116, 48, "PC 1", "LAN-Kabel");
        body += box(28, 152, 116, 48, "Tablet", "WLAN");
      }

      const centerTitle = [
        "Direktkabel",
        "Switch",
        "Accesspoint",
        "Switch + AP",
      ][v.geraet];
      const centerSub = [
        "Nur 2 Geräte",
        "Verteilt LAN",
        "Spannt WLAN auf",
        "LAN + WLAN",
      ][v.geraet];
      const centerCls = v.tested ? (ok ? "svg-node is-ok" : "svg-node is-bad") : "svg-node is-accent";

      if (v.auftrag === 0) {
        body += wire(140, 79, 232, 134, v.medium === 1 ? wifiCls : lineCls);
        body += wire(140, 139, 232, 139, v.medium === 1 ? wifiCls : lineCls);
        body += wire(140, 199, 232, 144, v.medium === 1 ? wifiCls : lineCls);
      } else if (v.auftrag === 1) {
        body += wire(148, 136, 232, 136, v.medium === 0 ? lineCls : wifiCls);
      } else {
        body += wire(144, 94, 232, 126, v.medium === 1 ? wifiCls : lineCls);
        body += wire(144, 176, 232, 150, v.medium === 0 ? lineCls : wifiCls);
      }

      body += box(232, 108, 138, 62, centerTitle, centerSub, centerCls);

      if (v.geraet === 3) {
        body += `<path d="M370 139 H391 V100 H412" class="${lineCls}"/>`;
        body += box(412, 74, 138, 52, "Router", "LAN ⇄ Internet", centerCls);
        body += wire(481, 126, 481, 160, lineCls);
        body += box(412, 160, 138, 54, "Internet", "Webserver", "svg-node");
      } else if (v.auftrag === 2) {
        body += wire(370, 139, 424, 139, "svg-wire is-bad is-dashed");
        body += box(424, 110, 126, 56, "Internet", "Router fehlt!", "svg-node is-bad");
      } else {
        body += wire(370, 139, 424, 139, lineCls);
        body += box(424, 110, 126, 56, "Schulserver", "Im LAN", "svg-node");
      }

      const badgeText = !v.tested
        ? "Klicke auf „Aufbau prüfen“"
        : ok
          ? "✓ Alle Verbindungen funktionieren"
          : "✕ Komponente oder Verbindung prüfen";
      const badgeCls = !v.tested ? "svg-pill" : ok ? "svg-pill is-ok" : "svg-pill is-bad";
      body += `<g class="${badgeCls}"><rect x="196" y="220" width="290" height="26" rx="13"/><text x="341" y="237" text-anchor="middle">${esc(badgeText)}</text></g>`;
      return svgWrap("Schaltbild des lokalen Netzwerks", body);
    },
  },
};

// ─── 2 · IP-Adressen (ohne Subnetz) & Router-Übergang ───────────────────────

const PCB_IPS = [
  { ip: "192.168.1.256", valid: false, reason: "Ungültig: 256 liegt über 255." },
  { ip: "192.168.1.10", valid: false, reason: "Adresskonflikt: PC A nutzt 192.168.1.10 schon." },
  { ip: "192.168.1.20", valid: true, reason: "Gültige und freie lokale IP-Adresse im LAN." },
  { ip: "192.168.1.1", valid: false, reason: "Adresskonflikt: Der Router nutzt 192.168.1.1." },
] as const;

export const ipLab: LabDefinition = {
  kind: "ip-simulator",
  title: "IP-Adress-Prüfer und Paketweg",
  intro: "Vergib eine IP-Adresse für PC B (ohne Subnetz) und sende ein Datenpaket ins LAN oder ins Internet.",
  params: [
    select(
      "pcB",
      "IP-Adresse für PC B",
      PCB_IPS.map((entry) => entry.ip),
      0,
    ),
    select("ziel", "Ziel des Pakets", [
      "Drucker im LAN (192.168.1.30)",
      "Webserver im Internet (203.0.113.50)",
    ]),
    { type: "state", key: "sent", value: 0, resetOnChange: true },
  ],
  actions: [action("send", "Paket senden", (v) => ({ ...v, sent: 1 }))],
  readouts: [
    readout("pruefung", "IP-Status PC B", (v) => PCB_IPS[v.pcB].reason),
    readout("absender", "Sichtbare Absender-IP am Ziel", (v) => {
      if (!v.sent) return "Noch kein Paket gesendet";
      if (!PCB_IPS[v.pcB].valid) return "Kein Versand wegen IP-Fehler";
      return v.ziel === 0 ? "192.168.1.20 (lokale LAN-IP)" : "198.51.100.7 (öffentliche Router-IP)";
    }),
  ],
  goals: [
    goal(
      "fix-lan",
      "Vergib für PC B die gültige, freie IP 192.168.1.20 und sende ein Paket an den Drucker im LAN.",
      (v) => v.sent === 1 && v.pcB === 2 && v.ziel === 0,
    ),
    goal(
      "conflict",
      "Stelle 192.168.1.10 ein und löse den Adresskonflikt mit PC A beim Senden aus.",
      (v) => v.sent === 1 && v.pcB === 1,
    ),
    goal(
      "wan-route",
      "Sende von PC B mit gültiger IP ein Paket über den Router an den Webserver im Internet.",
      (v) => v.sent === 1 && v.pcB === 2 && v.ziel === 1,
    ),
  ],
  view: {
    render(v) {
      const cfg = PCB_IPS[v.pcB];
      const okSend = v.sent === 1 && cfg.valid;
      const badSend = v.sent === 1 && !cfg.valid;
      let body = `<rect x="12" y="12" width="556" height="256" rx="14" class="svg-canvas"/>`;
      body += `<rect x="24" y="26" width="320" height="202" rx="10" class="svg-zone"/>`;
      body += `<text x="36" y="44" class="svg-kicker">LOKALES NETZ (192.168.1.x)</text>`;

      body += box(36, 56, 128, 46, "PC A", "192.168.1.10", badSend && v.pcB === 1 ? "svg-node is-bad" : "svg-node");
      body += box(
        36,
        118,
        128,
        46,
        "PC B (dein Gerät)",
        cfg.ip,
        badSend ? "svg-node is-bad" : okSend ? "svg-node is-ok" : "svg-node is-accent",
      );
      body += box(36, 174, 128, 44, "Drucker", "192.168.1.30", okSend && v.ziel === 0 ? "svg-node is-ok" : "svg-node");

      body += box(214, 114, 114, 54, "Switch", "Verteilt im LAN");
      body += wire(164, 79, 214, 130, "svg-wire");
      body += wire(164, 141, 214, 141, okSend ? "svg-wire is-ok" : badSend ? "svg-wire is-bad" : "svg-wire");
      body += wire(164, 196, 214, 152, okSend && v.ziel === 0 ? "svg-wire is-ok" : "svg-wire");

      body += `<path d="M328 141 H348 V85 H368" class="${okSend && v.ziel === 1 ? "svg-wire is-ok" : "svg-wire"}"/>`;
      body += box(
        368,
        52,
        184,
        66,
        "Router",
        "LAN .1  |  WAN 198.51.100.7",
        badSend && v.pcB === 3
          ? "svg-node is-bad"
          : okSend && v.ziel === 1
            ? "svg-node is-ok"
            : "svg-node",
      );
      body += wire(460, 118, 460, 154, okSend && v.ziel === 1 ? "svg-wire is-ok" : "svg-wire");
      body += box(
        368,
        154,
        184,
        62,
        "Webserver (Internet)",
        "203.0.113.50",
        okSend && v.ziel === 1 ? "svg-node is-ok" : "svg-node",
      );

      const banner = !v.sent
        ? "Klicke auf „Paket senden“, um den Weg zu prüfen."
        : !cfg.valid
          ? `✕ ${cfg.reason}`
          : v.ziel === 0
            ? "✓ Im LAN direkt über Switch: Absender 192.168.1.20 → Drucker"
            : "✓ Über Router ins Internet: Außen sichtbar ist 198.51.100.7";
      const cls = !v.sent ? "svg-pill" : cfg.valid ? "svg-pill is-ok" : "svg-pill is-bad";
      body += `<g class="${cls}"><rect x="28" y="236" width="524" height="24" rx="12"/><text x="290" y="252" text-anchor="middle">${esc(banner)}</text></g>`;
      return svgWrap("Simulation von IP-Adressen im LAN und über den Router ins Internet", body, 280);
    },
  },
};

// ─── 3 · Vermeintliche Anonymität im Netzwerk ───────────────────────────────

export const anonymityLab: LabDefinition = {
  kind: "anonymitaet-sim",
  title: "Spuren-Simulator im Netzwerk",
  intro: "Teste normalen Browser, Inkognito-Tab und Fantasienamen. Vergleiche deinen lokalen Verlauf mit dem Server-Log.",
  params: [
    select("modus", "Browser-Modus", ["Normaler Browser", "Inkognito-Tab"]),
    select("name", "Angezeigter Name", ["Klarname (Mia K.)", "Fantasiename (Gast42)"]),
    select("aktion", "Aktion im Internet", ["Schulwebsite öffnen", "Forumsbeitrag posten"]),
    { type: "state", key: "traced", value: 0, resetOnChange: true },
  ],
  actions: [action("trace", "Anfrage simulieren", (v) => ({ ...v, traced: 1 }))],
  readouts: [
    readout("lokal", "Lokaler Browser-Verlauf", (v) =>
      !v.traced
        ? "Noch keine Anfrage"
        : v.modus === 0
          ? "Gespeichert auf deinem Gerät"
          : "Wird nach dem Schließen lokal gelöscht",
    ),
    readout("extern", "Server-Logdatei & Provider", (v) =>
      !v.traced
        ? "Noch keine Anfrage"
        : "Öffentliche IP 198.51.100.24 + Zeitstempel 15:14 gespeichert!",
    ),
  ],
  goals: [
    goal(
      "normal",
      "Simuliere den normalen Aufruf der Schulwebsite und vergleiche alle Stationen.",
      (v) => v.traced === 1 && v.modus === 0 && v.aktion === 0,
    ),
    goal(
      "incognito",
      "Schalte auf Inkognito-Tab um, sende eine Anfrage und prüfe das Server-Log.",
      (v) => v.traced === 1 && v.modus === 1,
    ),
    goal(
      "pseudonym",
      "Poste einen Forumsbeitrag mit Fantasienamen und verfolge die IP-Spur bis zum Server.",
      (v) => v.traced === 1 && v.name === 1 && v.aktion === 1,
    ),
  ],
  view: {
    render(v) {
      const active = v.traced === 1;
      const lineCls = active ? "svg-wire is-accent" : "svg-wire";
      const pathStr = v.aktion === 0 ? "/vertretungsplan" : "/forum/beitrag";
      const userStr = v.name === 0 ? "Mia K." : "Gast42";
      let body = `<rect x="12" y="12" width="556" height="266" rx="14" class="svg-canvas"/>`;
      body += `<text x="28" y="34" class="svg-kicker">VERBINDUNG VOM LOKALEN NETZ INS INTERNET</text>`;

      body += box(24, 52, 114, 58, "Dein Gerät", v.modus === 1 ? "Inkognito-Tab" : "Normal-Tab", active ? "svg-node is-accent" : "svg-node");
      body += wire(138, 81, 162, 81, lineCls);
      body += box(162, 52, 118, 58, "Heimrouter", "198.51.100.24", active ? "svg-node is-accent" : "svg-node");
      body += wire(280, 81, 304, 81, lineCls);
      body += box(304, 52, 118, 58, "Provider", "Kennt Anschluss", active ? "svg-node is-warn" : "svg-node");
      body += wire(422, 81, 446, 81, lineCls);
      body += box(446, 52, 110, 58, "Webserver", "Logdatei", active ? "svg-node is-bad" : "svg-node");

      // Bottom comparison cards: Local device vs Server Log
      body += `<rect x="24" y="132" width="256" height="128" rx="10" class="svg-log-box"/>`;
      body += `<text x="38" y="154" class="svg-title">Auf deinem Gerät (lokal)</text>`;
      if (!active) {
        body += `<text x="38" y="182" class="svg-sub">Starte die Simulation, um lokale</text>`;
        body += `<text x="38" y="200" class="svg-sub">und fremde Spuren zu vergleichen.</text>`;
      } else if (v.modus === 1) {
        body += `<text x="38" y="180" class="svg-sub">Verlauf: wird lokal gelöscht</text>`;
        body += `<text x="38" y="199" class="svg-sub">Cookies: nur für diese Sitzung</text>`;
        body += `<text x="38" y="226" class="svg-sub-ok">Schützt nur vor Mitbenutzern am</text>`;
        body += `<text x="38" y="242" class="svg-sub-ok">selben Gerät – nicht im Netz!</text>`;
      } else {
        body += `<text x="38" y="180" class="svg-sub">Verlauf: ${esc(pathStr)} gespeichert</text>`;
        body += `<text x="38" y="199" class="svg-sub">Name im Formular: ${esc(userStr)}</text>`;
        body += `<text x="38" y="226" class="svg-sub">Auch lokal auf dem Gerät sichtbar.</text>`;
      }

      body += `<rect x="296" y="132" width="260" height="128" rx="10" class="svg-log-box${active ? " is-alert" : ""}"/>`;
      body += `<text x="310" y="154" class="svg-title">Im Server-Log &amp; beim Provider</text>`;
      if (!active) {
        body += `<text x="310" y="182" class="svg-sub">Noch kein Eintrag empfangen.</text>`;
      } else {
        body += `<text x="310" y="178" class="svg-mono">15:14:08 | IP 198.51.100.24</text>`;
        body += `<text x="310" y="196" class="svg-mono">Pfad: ${esc(pathStr)} (${esc(userStr)})</text>`;
        body += `<text x="310" y="218" class="svg-sub-bad">Öffentliche IP + Uhrzeit bleiben</text>`;
        body += `<text x="310" y="234" class="svg-sub-bad">trotz ${v.modus === 1 ? "Inkognito" : "Normalmodus"} &amp; ${v.name === 1 ? "Fantasiename" : "Name"}!</text>`;
        body += `<text x="310" y="250" class="svg-sub">Provider ordnet IP dem Anschluss zu.</text>`;
      }

      return svgWrap("Simulation von Datenspuren beim Internetzugriff", body, 290);
    },
  },
};

// ─── 4 · URL → DNS → HTTP-Request/Response & HTTPS ──────────────────────────

const WEB_SITES = [
  {
    domain: "schule-beispiel.de",
    path: "/plan",
    ip: "203.0.113.50",
    plain: "GET /plan · klasse=9b",
    cipher: "TLS 1.3 · 7a9f#c02e4b...",
  },
  {
    domain: "shop-beispiel.de",
    path: "/login",
    ip: "203.0.113.88",
    plain: "POST /login · pw=geheim9",
    cipher: "TLS 1.3 · 4d1c#98ae7f...",
  },
] as const;

const WEB_STEPS = [
  "Start: URL im Browser eingegeben",
  "1 · URL zerlegen (Protokoll, Domain, Pfad)",
  "2 · DNS-Anfrage: Welche IP hat die Domain?",
  "3 · DNS-Antwort: IP-Adresse erhalten",
  "4 · Request an Webserver senden",
  "5 · Response erhalten & Webseite anzeigen",
] as const;

export const webFlowLab: LabDefinition = {
  kind: "web-ablauf",
  title: "Von der URL zur Webseite (DNS · HTTP · HTTPS)",
  intro: "Verfolge Schritt für Schritt, was zwischen Browser, DNS-Server und Webserver passiert – mit und ohne HTTPS.",
  params: [
    select("proto", "Protokoll", ["HTTP (unverschlüsselt)", "HTTPS (verschlüsselt + Zertifikat)"]),
    select("seite", "Webadresse (URL)", ["schule-beispiel.de/plan", "shop-beispiel.de/login"]),
    select("mitleser", "Offenes WLAN", ["Kein Mitleser", "Mitleser im WLAN"]),
    { type: "state", key: "step", value: 0, resetOnChange: true },
  ],
  actions: [
    action("step", "Nächster Schritt", (v) => ({ ...v, step: Math.min(v.step + 1, 5) })),
    action("run", "Bis zur Anzeige", (v) => ({ ...v, step: 5 })),
    action("restart", "Zurücksetzen", (v) => ({ ...v, step: 0 })),
  ],
  readouts: [
    readout("phase", "Aktueller Schritt", (v) => WEB_STEPS[v.step]),
    readout("ip", "Aufgelöste IP (DNS)", (v) =>
      v.step >= 3 ? WEB_SITES[v.seite].ip : "Noch nicht per DNS aufgelöst",
    ),
    readout("schutz", "Schutz unterwegs", (v) => {
      if (v.step < 4) return "Verbindung zum Webserver startet ab Schritt 4";
      return v.proto === 1
        ? "Verschlüsselt + Server per Zertifikat authentifiziert"
        : "Klartext! Ein Mitleser im WLAN kann Inhalte lesen";
    }),
  ],
  goals: [
    goal(
      "dns-ip",
      "Halte genau bei Schritt 3 (DNS-Antwort) an und lies die gelieferte IP-Adresse ab.",
      (v) => v.step === 3,
    ),
    goal(
      "http-leak",
      "Beobachte beim Login über HTTP mit Mitleser im WLAN, dass Daten im Klartext sichtbar sind.",
      (v) => v.proto === 0 && v.seite === 1 && v.mitleser === 1 && v.step >= 4,
    ),
    goal(
      "https-safe",
      "Wechsle für den Login auf HTTPS mit Mitleser und führe den Ablauf bis zur Anzeige (Schritt 5) aus.",
      (v) => v.proto === 1 && v.seite === 1 && v.mitleser === 1 && v.step === 5,
    ),
  ],
  view: {
    render(v) {
      const site = WEB_SITES[v.seite];
      const scheme = v.proto === 1 ? "https://" : "http://";
      const https = v.proto === 1;
      let body = `<rect x="12" y="12" width="556" height="292" rx="14" class="svg-canvas"/>`;
      // URL bar
      body += `<rect x="28" y="24" width="524" height="28" rx="8" class="svg-urlbar"/>`;
      body += `<text x="42" y="42" class="svg-mono">${esc(
        `${https ? "[HTTPS ✓] " : "[HTTP !] "}${scheme}${site.domain}${site.path}`,
      )}</text>`;

      // 3 participants
      body += box(28, 66, 134, 44, "Browser", "Dein Gerät", v.step === 1 || v.step === 5 ? "svg-node is-accent" : "svg-node");
      body += box(223, 66, 134, 44, "DNS-Server", "Telefonbuch", v.step === 2 || v.step === 3 ? "svg-node is-accent" : "svg-node");
      body += box(418, 66, 134, 44, "Webserver", site.ip, v.step >= 4 ? (https ? "svg-node is-ok" : "svg-node is-warn") : "svg-node");

      // Vertical lifelines
      body += `<line x1="95" y1="110" x2="95" y2="250" class="svg-lifeline"/>`;
      body += `<line x1="290" y1="110" x2="290" y2="250" class="svg-lifeline"/>`;
      body += `<line x1="485" y1="110" x2="485" y2="250" class="svg-lifeline"/>`;

      const seqArrow = (
        y: number,
        x1: number,
        x2: number,
        lbl: string,
        visible: boolean,
        current: boolean,
        tone = "",
      ) => {
        if (!visible) return "";
        const dir = x2 > x1 ? 1 : -1;
        const cls = `svg-seq${current ? " is-current" : ""}${tone ? ` ${tone}` : ""}`;
        return `<g class="${cls}">
          <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>
          <polygon points="${x2},${y} ${x2 - dir * 8},${y - 4} ${x2 - dir * 8},${y + 4}"/>
          <text x="${(x1 + x2) / 2}" y="${y - 6}" text-anchor="middle">${esc(lbl)}</text>
        </g>`;
      };

      body += seqArrow(136, 95, 290, `2 · DNS-Anfrage: ${site.domain}?`, v.step >= 2, v.step === 2);
      body += seqArrow(166, 290, 95, `3 · DNS-Antwort: ${site.ip}`, v.step >= 3, v.step === 3);
      body += seqArrow(
        200,
        95,
        485,
        https ? `4 · HTTPS-Request (Zertifikat ✓ + verschlüsselt)` : `4 · HTTP-Request: ${site.plain}`,
        v.step >= 4,
        v.step === 4,
        https ? "is-ok" : v.mitleser ? "is-bad" : "",
      );
      body += seqArrow(
        234,
        485,
        95,
        https ? "5 · HTTPS-Response: 200 OK (verschlüsselt)" : "5 · HTTP-Response: 200 OK · HTML-Seite",
        v.step >= 5,
        v.step === 5,
        https ? "is-ok" : "",
      );

      // Eavesdropper / status strip
      let footerText = "Klicke auf „Nächster Schritt“, um den Ablauf zu verfolgen.";
      let footerCls = "svg-pill";
      if (v.step === 1) {
        footerText = `Zerlegt: Protokoll=${https ? "https" : "http"} · Domain=${site.domain} · Pfad=${site.path}`;
      } else if (v.mitleser === 1 && v.step >= 4) {
        footerText = https
          ? `Mitleser sieht nur: ${site.cipher} · Echtheit per Zertifikat geprüft`
          : `ACHTUNG Mitleser liest Klartext: ${site.plain}`;
        footerCls = https ? "svg-pill is-ok" : "svg-pill is-bad";
      } else if (v.step === 5) {
        footerText = "✓ Browser wertet HTML-Antwort aus und zeigt die fertige Webseite an.";
        footerCls = "svg-pill is-ok";
      } else if (v.step >= 2) {
        footerText = WEB_STEPS[v.step];
      }
      body += `<g class="${footerCls}"><rect x="28" y="264" width="524" height="28" rx="14"/><text x="290" y="282" text-anchor="middle">${esc(footerText)}</text></g>`;
      return svgWrap("Sequenzdiagramm von URL-Eingabe über DNS bis HTTP und HTTPS", body, 304);
    },
  },
};
