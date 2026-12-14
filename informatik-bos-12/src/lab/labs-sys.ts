import { fmt } from "../exercises/format";
import type { LabDefinition } from "../model/types";
import { buildHistogram, networkAnnualEnergyKwh, topologyEdgeCount, wcagContrastRatio } from "./computing";
import { arrow, cardBox, circle, hBar, line, open, rect, text } from "./svg";

// ─── Lab 15 · Gesellschaft, soziale Netzwerke und Netiquette ────────────────

export const labSozialeNetze: LabDefinition = {
  kind: "ges-soziale-netze",
  title: "Digitaler Wirkungs- und Netiquette-Kompass",
  intro: "Untersuche, wie IT verschiedene Lebensbereiche verändert, und prüfe Kommunikationssituationen anhand der Netiquette.",
  params: [
    {
      type: "choice",
      key: "bereich",
      label: "Lebensbereich",
      value: 0,
      options: [
        { value: 0, label: "Privates Umfeld & soziale Netzwerke" },
        { value: 1, label: "Künftiger Arbeitsplatz" },
        { value: 2, label: "Politik & öffentliche Meinungsbildung" },
      ],
    },
    {
      type: "choice",
      key: "ton",
      label: "Kommunikationsstil im digitalen Raum",
      value: 0,
      options: [
        { value: 0, label: "Ungefiltert: ALL-CAPS, Vorwurf, kein Betreff" },
        { value: 1, label: "Adressatengerecht: klarer Betreff, sachlich, respektvoll" },
      ],
    },
  ],
  readouts: [
    {
      key: "wirkung",
      label: "Spannungsfeld Chance vs. Risiko",
      emphasis: true,
      compute: (v) =>
        v.bereich === 0
          ? "Schneller Austausch weltweit ↔ Datensammlung, Zeitfresser, Cybermobbing"
          : v.bereich === 1
            ? "Effizienz & ortsunabhängiges Arbeiten ↔ ständige Erreichbarkeit & Automatisierung"
            : "Bürgerbeteiligung & Transparenz ↔ Filterblasen, Desinformation & Polarisierung",
    },
    {
      key: "netiquette",
      label: "Netiquette-Bewertung",
      compute: (v) => (v.ton === 1 ? "Respektvoll und adressatengerecht (Bestanden)" : "Verstoß gegen Netiquette (eskaliert Missverständnisse)"),
    },
  ],
  goals: [
    {
      id: "arbeitsplatz",
      text: "Analysiere Chancen und Risiken von IT am künftigen Arbeitsplatz",
      check: (v) => v.bereich === 1,
    },
    {
      id: "politik",
      text: "Untersuche den Einfluss sozialer Netzwerke auf Politik und Meinungsbildung",
      check: (v) => v.bereich === 2,
    },
    {
      id: "netiquette-ok",
      text: "Wähle den adressatengerechten, respektvollen Kommunikationsstil nach Netiquette",
      check: (v) => v.ton === 1,
    },
  ],
  witnesses: {
    arbeitsplatz: { bereich: 1, ton: 0 },
    politik: { bereich: 2, ton: 0 },
    "netiquette-ok": { bereich: 0, ton: 1 },
  },
  view: {
    render(v) {
      const chancen = [
        ["Direkter Kontakt über große Entfernungen", "Interessengruppen & schneller Wissenszugang"],
        ["Automatisierung von Routineaufgaben", "Kollaboration in Echtzeit & flexibles Arbeiten"],
        ["Schnelle Information & politische Teilhabe", "Niedrigschwellige Organisation von Initiativen"],
      ];
      const risiken = [
        ["Tracking, Profiling & psychischer Druck", "Verlust der Privatsphäre bei unbedachten Posts"],
        ["Arbeitsverdichtung & Überwachungsrisiken", "Hoher Anpassungsdruck durch Softwarewechsel"],
        ["Algorithmische Verstärkung von Empörung", "Desinformation, Bots & Echokammern"],
      ];
      const titles = ["Privates Umfeld", "Arbeitsplatz", "Politik & Öffentlichkeit"];
      let out = open("Chancen und Risiken digitaler Systeme sowie Netiquette-Prüfung");
      out += cardBox(16, 14, 236, 134, `Chancen (${titles[v.bereich]})`, chancen[v.bereich], "lab-fill-ok");
      out += cardBox(268, 14, 236, 134, `Risiken (${titles[v.bereich]})`, risiken[v.bereich], "lab-fill-c");

      out += cardBox(
        16,
        166,
        488,
        154,
        v.ton === 1 ? "Beispiel-Nachricht (Netiquette erfüllt ✓)" : "Beispiel-Nachricht (Netiquette verletzt ✗)",
        v.ton === 1
          ? [
              "Betreff: Rückfrage zur Projektpräsentation am Freitag",
              "„Hallo Frau Weber, könnten Sie uns bitte kurz bestätigen, ob der",
              "Beamer in Raum 204 bereitsteht? Vielen Dank und freundliche Grüße!“",
              "→ Klare Anrede, präziser Betreff, sachlicher Ton, keine Großschrift.",
            ]
          : [
              "Betreff: (leer)",
              "„HALLO??? WARUM FUNKTIONIERT DAS SCHON WIEDER NICHT!!!“",
              "→ Fehlende Mimik im Netz verstärkt Schärfe; ALL-CAPS wirkt wie Schreien.",
              "→ Besser: sachlich bleiben, Kontext nennen, Gegenüber respektieren.",
            ],
        v.ton === 1 ? "lab-fill-ok" : "lab-fill-c",
      );
      return out + "</svg>";
    },
  },
};

// ─── Lab 16 · Urheberrecht, Persönlichkeitsrecht & Verschlüsselung ──────────

export const labRechtDatenschutz: LabDefinition = {
  kind: "ges-recht-datenschutz",
  title: "Lizenz- und Verschlüsselungs-Prüfer",
  intro: "Prüfe, unter welchen Bedingungen fremde Bilder/Texte genutzt werden dürfen und wie Transport- bzw. Ende-zu-Ende-Verschlüsselung Daten im Netz schützt.",
  params: [
    {
      type: "choice",
      key: "lizenz",
      label: "Materialquelle für eine Präsentation",
      value: 0,
      options: [
        { value: 0, label: "Foto von Website ohne Lizenzhinweis" },
        { value: 1, label: "Grafik mit CC BY-SA 4.0 + Namensnennung" },
        { value: 2, label: "Klassenfoto (Personen erkennbar) ohne Einwilligung" },
      ],
    },
    {
      type: "choice",
      key: "schutz",
      label: "Schutz privater Daten im Internet",
      value: 0,
      options: [
        { value: 0, label: "Klartext (HTTP / unverschlüsseltes WLAN)" },
        { value: 1, label: "Transportverschlüsselung (HTTPS / TLS)" },
        { value: 2, label: "Ende-zu-Ende-Verschlüsselung (E2EE)" },
      ],
    },
  ],
  readouts: [
    {
      key: "recht",
      label: "Rechtliche Einschätzung",
      emphasis: true,
      compute: (v) =>
        v.lizenz === 0
          ? "Unzulässig: Urheberrecht gilt automatisch auch ohne ©-Zeichen!"
          : v.lizenz === 1
            ? "Zulässig bei Nennung von Urheber, Lizenz (BY) und gleicher Weitergabe (SA)."
            : "Unzulässig: Verletzt das Recht am eigenen Bild (§ 22 KunstUrhG / Persönlichkeitsrecht).",
    },
    {
      key: "daten",
      label: "Wer kann mitlesen?",
      compute: (v) =>
        v.schutz === 0
          ? "Jeder im WLAN und jeder Router unterwegs (Klartext!)."
          : v.schutz === 1
            ? "Unterwegs geschützt; nur der Zielserver sieht den Inhalt."
            : "Nur Sender und Empfänger besitzen die Schlüssel – nicht einmal der Server!",
    },
  ],
  goals: [
    {
      id: "cc-lizenz",
      text: "Wähle eine rechtskonforme Creative-Commons-Nutzung (CC BY-SA)",
      check: (v) => v.lizenz === 1,
    },
    {
      id: "bildrecht",
      text: "Erkenne die Verletzung des Rechts am eigenen Bild",
      check: (v) => v.lizenz === 2,
    },
    {
      id: "e2ee-schutz",
      text: "Aktiviere Ende-zu-Ende-Verschlüsselung (E2EE) für maximalen Datenschutz",
      check: (v) => v.schutz === 2,
    },
  ],
  witnesses: {
    "cc-lizenz": { lizenz: 1, schutz: 0 },
    bildrecht: { lizenz: 2, schutz: 0 },
    "e2ee-schutz": { lizenz: 0, schutz: 2 },
  },
  view: {
    render(v) {
      let out = open("Prüfung von Urheberrecht, Persönlichkeitsrecht und Internet-Verschlüsselung");
      const licTitles = ["Urheberrecht (Standard)", "Creative Commons (CC BY-SA)", "Recht am eigenen Bild"];
      const licLines = [
        ["Alle Rechte liegen automatisch beim Urheber (§ 2 UrhG).", "Ohne Erlaubnis oder Schranke (z. B. Zitat) nicht veröffentlichen!"],
        ["Nutzung erlaubt, wenn Urheber genannt (BY) und Änderungen", "unter gleicher Lizenz weitergegeben werden (SA)."],
        ["Personen dürfen nur mit Einwilligung abgebildet/veröffentlicht werden.", "Ausnahmen (z. B. Beiwerk, Zeitgeschichte) gelten eng begrenzt."],
      ];
      out += cardBox(16, 14, 488, 114, `Rechte Dritter: ${licTitles[v.lizenz]}`, licLines[v.lizenz], v.lizenz === 1 ? "lab-fill-ok" : "lab-fill-c");

      // Encryption path diagram
      out += text(20, 154, "Datenübertragung im Internet:", "lab-text-small lab-text-strong");
      out += cardBox(16, 166, 126, 76, "Sender", ["Klartext:", "„Passwort…“"], "lab-fill-a");
      out += cardBox(196, 166, 128, 76, "Netz / Server", [
        v.schutz === 0 ? "Liest Klartext!" : v.schutz === 1 ? "Server entschlüsselt" : "Sieht nur Chiffrat",
        v.schutz === 0 ? "HTTP (offen)" : v.schutz === 1 ? "TLS (HTTPS)" : "E2EE (sicher)",
      ], v.schutz === 2 ? "lab-fill-ok" : v.schutz === 1 ? "lab-fill-a" : "lab-fill-c");
      out += cardBox(378, 166, 126, 76, "Empfänger", ["Entschlüsselt", "Klartext sicher"], "lab-fill-ok");

      out += arrow(142, 204, 196, 204, "lab-axis");
      out += arrow(324, 204, 378, 204, "lab-axis");
      out += text(169, 194, v.schutz === 0 ? "offen" : "🔒", "lab-text-small", "middle");
      out += text(351, 194, v.schutz === 0 ? "offen" : "🔒", "lab-text-small", "middle");

      out += hBar(
        16,
        282,
        488,
        22,
        v.schutz === 0 ? 0.15 : v.schutz === 1 ? 0.65 : 1,
        "Schutzniveau gegen unbefugtes Mitlesen",
        v.schutz === 0 ? "Kein Schutz" : v.schutz === 1 ? "Transportweg geschützt" : "Ende-zu-Ende geschützt",
        v.schutz === 2 ? "lab-fill-ok" : v.schutz === 1 ? "lab-fill-a" : "lab-fill-c",
      );
      return out + "</svg>";
    },
  },
};

// ─── Lab 17 · Entwicklungsgeschichte & Von-Neumann-Architektur ───────────────

export const labVonNeumann: LabDefinition = {
  kind: "tech-von-neumann",
  title: "Von-Neumann-Architektur & Befehlszyklus",
  intro: "Durchlaufe die vier Phasen eines Maschinenbefehls im Von-Neumann-Rechner und beobachte, welche Werke und Busse aktiv sind.",
  params: [
    {
      type: "choice",
      key: "phase",
      label: "Phase im Befehlszyklus",
      value: 0,
      options: [
        { value: 0, label: "1. Fetch: Befehl aus Hauptspeicher holen" },
        { value: 1, label: "2. Decode: Steuerwerk entschlüsselt Befehl" },
        { value: 2, label: "3. Execute: Rechenwerk (ALU) führt Addition aus" },
        { value: 3, label: "4. Store: Ergebnis in Speicher / Ausgabe schreiben" },
      ],
    },
    {
      type: "choice",
      key: "epoche",
      label: "Meilenstein der Computertechnik",
      value: 0,
      options: [
        { value: 0, label: "1941–1955: Relais & Röhren (Z3, ENIAC)" },
        { value: 1, label: "1955–1971: Transistor & integrierter Schaltkreis (IC)" },
        { value: 2, label: "Ab 1971: Mikroprozessor, PC, Smartphone & Cloud" },
      ],
    },
  ],
  readouts: [
    {
      key: "aktiv",
      label: "Aktive Komponente & Bus",
      emphasis: true,
      compute: (v) =>
        [
          "Speicher → Datenbus → Steuerwerk (Befehlszähler + 1)",
          "Steuerwerk (CU) decodiert Opcode ADD R1, R2",
          "Rechenwerk (ALU) berechnet Summe & setzt Statusflags",
          "ALU → Datenbus → Hauptspeicher (Von-Neumann-Flaschenhals)",
        ][v.phase],
    },
    {
      key: "trend",
      label: "Technologischer Sprung",
      compute: (v) =>
        [
          "Raumgroß, hoher Stromverbrauch; erste Rechenautomaten (Z3 binär, ENIAC dezimal).",
          "Miniaturisierung, höhere Zuverlässigkeit, sinkende Kosten.",
          "Milliarden Transistoren pro Chip, weltweite Vernetzung.",
        ][v.epoche],
    },
  ],
  goals: [
    {
      id: "decode-phase",
      text: "Untersuche Phase 2 (Decode) im Steuerwerk",
      check: (v) => v.phase === 1,
    },
    {
      id: "execute-alu",
      text: "Führe den Befehl in Phase 3 (Execute) im Rechenwerk (ALU) aus",
      check: (v) => v.phase === 2,
    },
    {
      id: "mikroprozessor",
      text: "Wähle die Epoche ab 1971 (Mikroprozessor & Vernetzung)",
      check: (v) => v.epoche === 2,
    },
  ],
  witnesses: {
    "decode-phase": { phase: 1, epoche: 0 },
    "execute-alu": { phase: 2, epoche: 0 },
    mikroprozessor: { phase: 0, epoche: 2 },
  },
  view: {
    render(v) {
      let out = open("Von-Neumann-Architektur mit Steuerwerk, Rechenwerk, Hauptspeicher, E/A und Bussystem");
      // CPU frame
      out += rect(16, 12, 272, 146, "lab-fill-a", 'rx="10"');
      out += text(28, 32, "Prozessor (CPU)", "lab-text-small lab-text-strong");
      out += cardBox(28, 44, 118, 98, "Steuerwerk", ["CU + PC", "holt & steuert", v.phase <= 1 ? "● AKTIV" : "bereit"], v.phase <= 1 ? "lab-fill-ok" : "lab-fill-a");
      out += cardBox(158, 44, 118, 98, "Rechenwerk", ["ALU + Register", "rechnet & prüft", v.phase === 2 ? "● AKTIV" : "bereit"], v.phase === 2 ? "lab-fill-ok" : "lab-fill-a");

      // Memory & I/O
      out += cardBox(322, 12, 182, 86, "Hauptspeicher (RAM)", ["Befehle UND Daten", "gemeinsam gespeichert", v.phase === 0 || v.phase === 3 ? "● AKTIV" : "bereit"], v.phase === 0 || v.phase === 3 ? "lab-fill-ok" : "lab-fill-a");
      out += cardBox(322, 112, 182, 72, "Ein- / Ausgabewerk", ["Tastatur, Monitor, Netz", v.phase === 3 ? "Ergebnis ausgeben" : "bereit"], "lab-fill-a");

      // Shared Bus
      out += rect(16, 174, 272, 34, v.phase === 0 || v.phase === 3 ? "lab-fill-c" : "lab-fill-a", 'rx="6"');
      out += text(152, 196, "Bussystem (Daten-, Adress-, Steuerbus)", "lab-text-small lab-text-strong", "middle");
      out += arrow(288, 191, 322, 150, "lab-axis");
      out += arrow(288, 186, 322, 60, "lab-axis");

      // Timeline at bottom
      const eps = ["1941–55: Relais/Röhren", "1955–71: Transistor/IC", "Ab 1971: Mikroprozessor"];
      out += text(20, 238, "Entwicklung der Computertechnik (Miniaturisierung & Leistungsanstieg):", "lab-text-small lab-text-strong");
      eps.forEach((lbl, idx) => {
        const x = 16 + idx * 166;
        out += rect(x, 248, 156, 72, v.epoche === idx ? "lab-fill-ok" : "lab-fill-a", 'rx="8"');
        out += text(x + 78, 274, lbl.split(":")[0], "lab-text-small lab-text-strong", "middle");
        out += text(x + 78, 294, lbl.split(":")[1].trim(), "lab-text-small", "middle");
      });
      return out + "</svg>";
    },
  },
};

// ─── Lab 18 · Hardwarekomponenten, EVA & Systemsoftware ─────────────────────

export const labHardwareSystemsoftware: LabDefinition = {
  kind: "tech-hardware-systemsoftware",
  title: "PC-Aufbau- und Startvorgang-Labor (EVA & Systemsoftware)",
  intro: "Verfolge, wie Hardwarekomponenten, BIOS/UEFI, Betriebssystem und Treiber beim Einschalten eines Computers ineinandergreifen.",
  params: [
    {
      type: "choice",
      key: "schritt",
      label: "Startphase / Betriebsschicht",
      value: 0,
      options: [
        { value: 0, label: "1. Hardware & Netzteil (Strom + Mainboard)" },
        { value: 1, label: "2. BIOS / UEFI (Hardware-Selbsttest POST)" },
        { value: 2, label: "3. Betriebssystem-Kern (Speicher- & Prozessverwaltung)" },
        { value: 3, label: "4. Treibersoftware & Anwendungen (EVA im Alltag)" },
      ],
    },
    {
      type: "choice",
      key: "fehler",
      label: "Fehlersimulation (Diagnose)",
      value: 0,
      options: [
        { value: 0, label: "Alle Komponenten korrekt eingebaut" },
        { value: 1, label: "RAM-Riegel fehlt / nicht eingerastet" },
        { value: 2, label: "Grafik-/Druckertreiber fehlt" },
      ],
    },
  ],
  readouts: [
    {
      key: "status",
      label: "Systemdiagnose",
      emphasis: true,
      compute: (v) => {
        if (v.fehler === 1) return "POST-Fehler im BIOS/UEFI: Rechner startet nicht ohne Arbeitsspeicher (RAM)!";
        if (v.fehler === 2) return "Betriebssystem läuft, aber Gerät bleibt ohne passenden Treiber funktionslos/eingeschränkt.";
        return [
          "Mainboard verbindet CPU, RAM, SSD, Grafikkarte und Schnittstellen.",
          "Firmware (BIOS/UEFI) prüft Hardware (POST) und startet den Bootloader.",
          "Betriebssystem verwaltet CPU-Zeit, RAM, Dateien und Benutzerrechte.",
          "Treiber übersetzen zwischen Betriebssystem und konkreter Hardware.",
        ][v.schritt];
      },
    },
    {
      key: "eva",
      label: "EVA-Zuordnung",
      compute: () => "Eingabe (Tastatur/Sensor) → Verarbeitung (CPU/RAM) → Ausgabe (Monitor/Drucker)",
    },
  ],
  goals: [
    {
      id: "bios-uefi",
      text: "Untersuche die Rolle von BIOS/UEFI beim Systemstart",
      check: (v) => v.schritt === 1 && v.fehler === 0,
    },
    {
      id: "ram-fehler",
      text: "Simuliere einen fehlenden RAM-Riegel und lies die Diagnose ab",
      check: (v) => v.fehler === 1,
    },
    {
      id: "treiber-schicht",
      text: "Prüfe den Effekt eines fehlenden Gerätetreibers auf Schicht 4",
      check: (v) => v.schritt === 3 && v.fehler === 2,
    },
  ],
  witnesses: {
    "bios-uefi": { schritt: 1, fehler: 0 },
    "ram-fehler": { schritt: 1, fehler: 1 },
    "treiber-schicht": { schritt: 3, fehler: 2 },
  },
  view: {
    render(v) {
      let out = open("Schichtenmodell eines Rechnersystems von Hardware über BIOS und Betriebssystem bis Treiber");
      const layers = [
        { name: "4. Anwendungen & Treibersoftware", desc: "Übersetzt OS-Aufrufe für GPU, Drucker, WLAN-Chip", err: v.fehler === 2 },
        { name: "3. Betriebssystem (OS)", desc: "Prozess-, Speicher-, Datei- und Rechteverwaltung", err: false },
        { name: "2. Firmware (BIOS / UEFI)", desc: "Selbsttest (POST) & Laden des Betriebssystems von SSD", err: v.fehler === 1 },
        { name: "1. Hardwarekomponenten", desc: "Mainboard, CPU, RAM (flüchtig), SSD (dauerhaft), Netzteil", err: v.fehler === 1 },
      ];
      layers.forEach((layer, idx) => {
        const layerIdx = 3 - idx;
        const y = 14 + idx * 58;
        const cls = layer.err ? "lab-fill-c" : v.schritt === layerIdx ? "lab-fill-ok" : "lab-fill-a";
        out += rect(20, y, 480, 48, cls, 'rx="8"');
        out += text(34, y + 20, layer.name, "lab-text-small lab-text-strong");
        out += text(34, y + 38, layer.err ? "⚠ STÖRUNG: " + layer.desc : layer.desc, "lab-text-small");
      });

      // EVA bar at bottom
      out += text(20, 264, "EVA-Prinzip im laufenden Betrieb:", "lab-text-small lab-text-strong");
      out += rect(20, 274, 144, 48, "lab-fill-a", 'rx="8"');
      out += text(92, 294, "Eingabe (E)", "lab-text-small lab-text-strong", "middle");
      out += text(92, 311, "Tastatur, Maus, Mikro", "lab-text-small", "middle");
      out += arrow(164, 298, 188, 298, "lab-axis");
      out += rect(188, 274, 144, 48, "lab-fill-ok", 'rx="8"');
      out += text(260, 294, "Verarbeitung (V)", "lab-text-small lab-text-strong", "middle");
      out += text(260, 311, "CPU + RAM", "lab-text-small", "middle");
      out += arrow(332, 298, 356, 298, "lab-axis");
      out += rect(356, 274, 144, 48, "lab-fill-a", 'rx="8"');
      out += text(428, 294, "Ausgabe (A)", "lab-text-small lab-text-strong", "middle");
      out += text(428, 311, "Monitor, Drucker, Ton", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Lab 19 · Netzwerktopologien, Verkabelung und Hardware ──────────────────

export const labNetzTopologien: LabDefinition = {
  kind: "netz-topologien",
  title: "Topologie- und Ausfall-Simulator",
  intro: "Vergleiche Bus-, Stern-, Baum- und Maschentopologie, teste den Ausfall einer Leitung oder des zentralen Verteilers und zähle die Verbindungen.",
  params: [
    {
      type: "choice",
      key: "topo",
      label: "Netzwerktopologie",
      value: 0,
      options: [
        { value: 0, label: "Bus (gemeinsames Medium)" },
        { value: 1, label: "Stern (zentraler Switch)" },
        { value: 2, label: "Baum (hierarchische Switches)" },
        { value: 3, label: "Vollmasche (jeder mit jedem)" },
      ],
    },
    {
      type: "choice",
      key: "stoerung",
      label: "Störung simulieren",
      value: 0,
      options: [
        { value: 0, label: "Normalbetrieb" },
        { value: 1, label: "Ausfall einer einzelnen Leitung" },
        { value: 2, label: "Ausfall des zentralen Verteilers" },
      ],
    },
    { type: "range", key: "knoten", label: "Anzahl Knoten im Netz (n)", unit: "", min: 4, max: 8, step: 1, value: 5 },
  ],
  readouts: [
    {
      key: "kanten",
      label: "Leitungen / Verbindungen",
      emphasis: true,
      compute: (v) => {
        const names = ["bus", "stern", "baum", "masche"] as const;
        const c = topologyEdgeCount(names[v.topo], v.knoten);
        return v.topo === 0 ? "1 gemeinsames Buskabel" : `${c} Direktverbindungen`;
      },
    },
    {
      key: "ausfall",
      label: "Ausfallsicherheit",
      compute: (v) => {
        if (v.stoerung === 0) return "Alle Stationen erreichbar.";
        if (v.topo === 0) {
          return v.stoerung === 1
            ? "Kritisch: Kabelbruch legt das gesamte Busnetz lahm!"
            : "Bus hat keinen zentralen Verteiler (Ausfall nur bei Bruch der Hauptleitung).";
        }
        if (v.topo === 1) {
          return v.stoerung === 1
            ? "Nur 1 Endgerät betroffen – übriger Stern läuft weiter."
            : "Kritisch: Fällt der zentrale Switch aus, steht der Stern!";
        }
        if (v.topo === 2) {
          return v.stoerung === 1
            ? "Nur betroffener Teilzweig fällt aus."
            : "Ausfall des Wurzel-Routers trennt die Teilbäume voneinander.";
        }
        return v.stoerung === 1
          ? "Sehr hoch: Verkehr weicht automatisch über andere Maschen-Pfade aus!"
          : "Kein zentraler Verteiler vorhanden: Vollmasche bleibt vollständig erreichbar!";
      },
    },
  ],
  goals: [
    {
      id: "stern-ausfall",
      text: "Teste in der Sterntopologie den Ausfall des zentralen Switches",
      check: (v) => v.topo === 1 && v.stoerung === 2,
    },
    {
      id: "vollmasche-resilienz",
      text: "Prüfe die Ausfallsicherheit der Vollmasche bei Leitungsausfall",
      check: (v) => v.topo === 3 && v.stoerung === 1,
    },
    {
      id: "masche-8",
      text: "Berechne die Verbindungszahl einer Vollmasche für n = 8 Knoten (28 Leitungen)",
      check: (v) => v.topo === 3 && v.knoten === 8,
    },
  ],
  witnesses: {
    "stern-ausfall": { topo: 1, stoerung: 2, knoten: 5 },
    "vollmasche-resilienz": { topo: 3, stoerung: 1, knoten: 5 },
    "masche-8": { topo: 3, stoerung: 0, knoten: 8 },
  },
  view: {
    render(v) {
      const n = v.knoten;
      const names = ["bus", "stern", "baum", "masche"] as const;
      const edges = topologyEdgeCount(names[v.topo], n);
      let out = open("Schematische Darstellung von Bus-, Stern-, Baum- und Maschentopologie");
      out += rect(16, 12, 488, 224, "lab-fill-a", 'rx="10"');
      const titles = [
        `Bus-Topologie · n = ${n} Stationen am gemeinsamen Kabel`,
        `Stern-Topologie · n = ${n} Knoten (1 Switch + ${n - 1} Endgeräte → ${edges} Leitungen)`,
        `Baum-Topologie · n = ${n} Knoten (1 Router, 2 Switches, ${n - 3} Endgeräte → ${edges} Leitungen)`,
        `Vollmasche · n = ${n} Knoten → ${edges} Direktverbindungen`,
      ];
      out += text(28, 34, titles[v.topo], "lab-text-small lab-text-strong");

      if (v.topo === 0) {
        const fail = v.stoerung === 1;
        out += line(44, 140, 476, 140, fail ? "lab-curve-secondary" : "lab-curve-primary");
        for (let i = 0; i < n; i++) {
          const x = 68 + (i * (452 - 68)) / Math.max(1, n - 1);
          const cy = 82;
          const r = 13;
          out += line(x, cy + r, x, 140, "lab-axis");
          out += circle(x, cy, r, fail ? "lab-fill-c" : "lab-fill-ok");
          out += text(x, cy + 4, `P${i + 1}`, "lab-text-small", "middle");
        }
        if (fail) {
          out += text(260, 178, "✗ Bus-Unterbrechung: gesamtes Netz gestört", "lab-text-small lab-text-strong", "middle");
        } else if (v.stoerung === 2) {
          out += text(260, 178, "Kein zentraler Verteiler im Busnetz vorhanden (Hauptleitung intakt).", "lab-text-small", "middle");
        }
      } else if (v.topo === 1) {
        const cx = 260;
        const cy = 136;
        const spokes = n - 1;
        const rx = 166;
        const ry = 72;
        for (let i = 0; i < spokes; i++) {
          const angle = -Math.PI / 2 + (2 * Math.PI * i) / spokes;
          const x = cx + rx * Math.cos(angle);
          const y = cy + ry * Math.sin(angle);
          const broken = (v.stoerung === 1 && i === 0) || v.stoerung === 2;
          out += line(cx, cy, x, y, broken ? "lab-curve-secondary" : "lab-axis");
          out += circle(x, y, 13, broken ? "lab-fill-c" : "lab-fill-ok");
          out += text(x, y + 4, `P${i + 1}`, "lab-text-small", "middle");
        }
        out += rect(cx - 28, cy - 15, 56, 30, v.stoerung === 2 ? "lab-fill-c" : "lab-fill-ok", 'rx="6"');
        out += text(cx, cy + 4, "Switch", "lab-text-small lab-text-strong", "middle");
      } else if (v.topo === 2) {
        const leaves = n - 3; // 1..5 leaves so Router + 2 Switches + leaves = n nodes
        const leftCount = Math.ceil(leaves / 2);
        const rightCount = leaves - leftCount;
        out += line(260, 74, 146, 118, v.stoerung === 2 ? "lab-curve-secondary" : "lab-axis");
        out += line(260, 74, 374, 118, v.stoerung === 2 ? "lab-curve-secondary" : "lab-axis");

        const leftXs =
          leftCount === 1 ? [146] : leftCount === 2 ? [94, 198] : [68, 146, 224];
        const rightXs =
          rightCount === 0 ? [] : rightCount === 1 ? [374] : [322, 426];

        leftXs.forEach((x, idx) => {
          const broken = (v.stoerung === 1 && idx === 0) || v.stoerung === 2;
          out += line(146, 134, x, 185, broken ? "lab-curve-secondary" : "lab-axis");
          out += circle(x, 198, 13, broken ? "lab-fill-c" : "lab-fill-ok");
          out += text(x, 202, `P${idx + 1}`, "lab-text-small", "middle");
        });
        rightXs.forEach((x, idx) => {
          const down = v.stoerung === 2;
          out += line(374, 134, x, 185, down ? "lab-curve-secondary" : "lab-axis");
          out += circle(x, 198, 13, down ? "lab-fill-c" : "lab-fill-ok");
          out += text(x, 202, `P${leftCount + idx + 1}`, "lab-text-small", "middle");
        });

        out += rect(226, 48, 68, 26, v.stoerung === 2 ? "lab-fill-c" : "lab-fill-ok", 'rx="6"');
        out += text(260, 65, "Router", "lab-text-small lab-text-strong", "middle");
        out += rect(114, 110, 64, 24, v.stoerung === 2 ? "lab-fill-c" : "lab-fill-a", 'rx="5"');
        out += text(146, 126, "Sw 1", "lab-text-small", "middle");
        out += rect(342, 110, 64, 24, v.stoerung === 2 ? "lab-fill-c" : "lab-fill-a", 'rx="5"');
        out += text(374, 126, "Sw 2", "lab-text-small", "middle");
      } else {
        const cx = 260;
        const cy = 136;
        const rx = 166;
        const ry = 74;
        const pts: Array<[number, number]> = Array.from({ length: n }, (_, i) => {
          const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
          return [cx + rx * Math.cos(angle), cy + ry * Math.sin(angle)];
        });
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const broken = v.stoerung === 1 && i === 0 && j === 1;
            out += line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], broken ? "lab-curve-secondary" : "lab-axis");
          }
        }
        pts.forEach(([x, y], i) => {
          out += circle(x, y, 12, "lab-fill-ok");
          out += text(x, y + 4, `K${i + 1}`, "lab-text-small", "middle");
        });
        if (v.stoerung === 2) {
          out += text(260, 228, "Kein zentraler Verteiler vorhanden → kein Ausfall!", "lab-text-small lab-text-strong", "middle");
        }
      }

      // Proportional bar of edges vs max (28 for n=8 full mesh)
      out += hBar(16, 274, 488, 22, edges / 28, "Verkabelungsaufwand (Verbindungen bei n Knoten)", `${edges} / max. 28`, edges > 12 ? "lab-fill-c" : "lab-fill-ok");
      out += text(16, 322, "Switch (MAC, gezielt) statt Hub (Broadcast) · Router verbindet IP-Netze.", "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Lab 20 · Schutzmaßnahmen & nachhaltige Netzplanung ─────────────────────

export const labNetzSchutzNachhaltigkeit: LabDefinition = {
  kind: "netz-schutz-nachhaltigkeit",
  title: "Netzwerkschutz- und Energiebilanz-Planer",
  intro: "Konfiguriere Schutzmaßnahmen (Firewall, Proxy, statische IP, Rollen) sowie Betriebszeiten der Netzwerkhardware und vergleiche Sicherheit und Stromverbrauch.",
  params: [
    {
      type: "choice",
      key: "firewall",
      label: "Perimeter-Schutz",
      value: 0,
      options: [
        { value: 0, label: "Kein Paketfilter / offene Ports" },
        { value: 1, label: "Firewall + Proxy-Server aktiv" },
      ],
    },
    {
      type: "choice",
      key: "rollen",
      label: "Adressierung & Rechte",
      value: 0,
      options: [
        { value: 0, label: "Alle Nutzer mit Admin-Rechten" },
        { value: 1, label: "Statische IP für Server + Rollenvergabe (Least Privilege)" },
      ],
    },
    { type: "range", key: "stunden", label: "Betriebsdauer (Switch/WLAN-APs je Tag)", unit: "h", min: 8, max: 24, step: 4, value: 24 },
  ],
  readouts: [
    {
      key: "strom",
      label: "Jahresverbrauch (10 Geräte · 20 W)",
      emphasis: true,
      compute: (v) => `${fmt(networkAnnualEnergyKwh(20, 10, v.stunden), 1)} kWh/Jahr`,
    },
    {
      key: "sicherheit",
      label: "Sicherheitsstufe",
      compute: (v) =>
        v.firewall === 1 && v.rollen === 1
          ? "Hoch: Filterung + klare Server-IP + minimale Rechte"
          : v.firewall === 1 || v.rollen === 1
            ? "Mittel: Eine wichtige Schutzschicht fehlt noch"
            : "Niedrig: Ungeschützter Zugriff & überhöhte Rechte!",
    },
  ],
  goals: [
    {
      id: "firewall-proxy",
      text: "Aktiviere Firewall und Proxy-Server zum Schutz des Schul-/Firmennetzes",
      check: (v) => v.firewall === 1,
    },
    {
      id: "rollen-ip",
      text: "Konfiguriere statische Server-IPs und Rollenvergabe",
      check: (v) => v.rollen === 1,
    },
    {
      id: "energie-sparen",
      text: "Senke den Stromverbrauch durch Nachtabschaltung auf höchstens 12 Std./Tag",
      check: (v) => v.stunden <= 12,
    },
  ],
  witnesses: {
    "firewall-proxy": { firewall: 1, rollen: 0, stunden: 24 },
    "rollen-ip": { firewall: 0, rollen: 1, stunden: 24 },
    "energie-sparen": { firewall: 1, rollen: 1, stunden: 12 },
  },
  view: {
    render(v) {
      const kwhNow = networkAnnualEnergyKwh(20, 10, v.stunden);
      const kwhFull = networkAnnualEnergyKwh(20, 10, 24);
      const savedPct = Math.round(((kwhFull - kwhNow) / kwhFull) * 100);
      let out = open("Netzwerk-Schutzarchitektur mit Firewall, Proxy, Rollen und maßstäblicher Energiebilanz");

      // Security pipeline
      out += cardBox(16, 14, 110, 82, "Internet", ["TCP/IP", "HTTP/HTTPS", "DNS"], "lab-fill-a");
      out += arrow(126, 55, 152, 55, "lab-axis");
      out += cardBox(154, 14, 154, 82, v.firewall === 1 ? "Firewall + Proxy ✓" : "Kein Schutz ✗", [
        v.firewall === 1 ? "Filtert Ports & Pakete" : "Alle Ports offen!",
        v.firewall === 1 ? "Proxy cacht & prüft" : "Direkter Durchgriff",
      ], v.firewall === 1 ? "lab-fill-ok" : "lab-fill-c");
      out += arrow(308, 55, 334, 55, "lab-axis");
      out += cardBox(336, 14, 168, 82, "Internes Netz", [
        v.rollen === 1 ? "Server: 10.0.0.10 (fest)" : "DHCP-Wechsel-IP",
        v.rollen === 1 ? "Rollen: Admin / Gast" : "Alle sind Admin!",
      ], v.rollen === 1 ? "lab-fill-ok" : "lab-fill-c");

      // Energy bars
      out += rect(16, 118, 488, 204, "lab-fill-a", 'rx="10"');
      out += text(28, 142, "Nachhaltigkeit: Stromverbrauch & Emissionen (10 Switches/APs zu je 20 W)", "lab-text-small lab-text-strong");
      out += hBar(28, 174, 464, 22, 1, "Dauerbetrieb 24 h/Tag (365 Tage)", `${fmt(kwhFull, 1)} kWh/Jahr`, "lab-fill-c");
      out += hBar(28, 224, 464, 22, kwhNow / kwhFull, `Geplanter Betrieb (${v.stunden} h/Tag)`, `${fmt(kwhNow, 1)} kWh/Jahr (−${savedPct} %)`, savedPct >= 50 ? "lab-fill-ok" : "lab-fill-a");
      out += text(28, 276, `Einsparung: ${fmt(kwhFull - kwhNow, 1)} kWh/Jahr · Weniger Strom = geringere CO₂-Emissionen & Kosten.`, "lab-text-small");
      out += text(28, 298, "Weitere Hebel: PoE-Zeitpläne, langlebige Geräte, effiziente Server-Virtualisierung.", "lab-text-small");
      return out + "</svg>";
    },
  },
};

// ─── Lab 21 · Visualisierung von Daten (Aufbereitung & Histogramm) ───────────

const MESSWERTE = [12, 18, 22, 24, 27, 29, 31, 33, 35, 38, 41, 44, 47, 52, 58, 63, 71, 88];

export const labDatenVisualisierung: LabDefinition = {
  kind: "vis-daten-histogramm",
  title: "Datenaufbereitungs- und Histogramm-Labor",
  intro: "Filtere Ausreißer, ändere die Klassenbreite des Histogramms und vergleiche, wie die Aufbereitung die Aussagekraft der Grafik beeinflusst.",
  params: [
    {
      type: "choice",
      key: "filter",
      label: "Datenaufbereitung (Filterung)",
      value: 0,
      options: [
        { value: 0, label: "Rohdaten (alle 18 Messwerte inkl. Ausreißer 88)" },
        { value: 1, label: "Bereinigt (Ausreißer über 75 ausgefiltert → 17 Werte)" },
      ],
    },
    {
      type: "choice",
      key: "breite",
      label: "Klassenbreite im Histogramm",
      value: 15,
      options: [
        { value: 10, label: "10 Einheiten (fein, 9 gleiche Klassen)" },
        { value: 15, label: "15 Einheiten (ausgewogen, 6 gleiche Klassen)" },
        { value: 30, label: "30 Einheiten (grob, 3 gleiche Klassen)" },
      ],
    },
  ],
  readouts: [
    {
      key: "mittel",
      label: "Aggregation (Mittelwert & Anzahl)",
      emphasis: true,
      compute: (v) => {
        const data = v.filter === 1 ? MESSWERTE.filter((x) => x <= 75) : MESSWERTE;
        const avg = data.reduce((s, x) => s + x, 0) / data.length;
        return `n = ${data.length} · Ø = ${fmt(avg, 1)} · Min ${Math.min(...data)} / Max ${Math.max(...data)}`;
      },
    },
    {
      key: "klassen",
      label: "Stärkste Klasse",
      compute: (v) => {
        const data = v.filter === 1 ? MESSWERTE.filter((x) => x <= 75) : MESSWERTE;
        const bins = buildHistogram(data, 10, 100, v.breite);
        const top = bins.reduce((best, b) => (b.count > best.count ? b : best), bins[0]);
        return `[${top.from}; ${top.to}) mit ${top.count} Werten`;
      },
    },
  ],
  goals: [
    {
      id: "ausreisser-filtern",
      text: "Bereinige den Datensatz durch Herausfiltern des Ausreißers (über 75)",
      check: (v) => v.filter === 1,
    },
    {
      id: "feine-klassen",
      text: "Stelle eine feine Klassenbreite von 10 ein und beobachte die Verteilung",
      check: (v) => v.breite === 10,
    },
    {
      id: "grobe-klassen",
      text: "Prüfe, wie bei grober Klassenbreite (30) Details der Verteilung verloren gehen",
      check: (v) => v.breite === 30,
    },
  ],
  witnesses: {
    "ausreisser-filtern": { filter: 1, breite: 15 },
    "feine-klassen": { filter: 0, breite: 10 },
    "grobe-klassen": { filter: 0, breite: 30 },
  },
  view: {
    render(v) {
      const data = v.filter === 1 ? MESSWERTE.filter((x) => x <= 75) : MESSWERTE;
      const minX = 10;
      const maxX = 100;
      const span = maxX - minX;
      const bins = buildHistogram(data, minX, maxX, v.breite);
      const maxCount = Math.max(1, ...bins.map((b) => b.count));

      let out = open("Maßstäbliches Histogramm zur Datenaufbereitung und Visualisierung");
      out += cardBox(16, 10, 488, 56, "Datenpipeline: Filterung → Sortierung → Aggregation → Histogramm", [
        `Aktiv: ${v.filter === 1 ? "Filter ≤ 75 aktiv (17 Werte)" : "Ungefiltert (18 Werte)"} · Klassenbreite = ${v.breite}`,
      ], "lab-fill-c");

      // Chart frame
      out += rect(16, 76, 488, 248, "lab-fill-a", 'rx="10"');
      const left = 56;
      const right = 486;
      const top = 104;
      const bottom = 276;
      out += line(left, top, left, bottom, "lab-axis");
      out += line(left, bottom, right, bottom, "lab-axis");
      out += text(left, top - 10, "Häufigkeit", "lab-text-small", "start");

      const barAreaW = right - left;
      bins.forEach((b) => {
        const h = (b.count / maxCount) * (bottom - top - 16);
        const x = left + ((b.from - minX) / span) * barAreaW;
        const bw = ((b.to - b.from) / span) * barAreaW;
        const y = bottom - h;
        // Zero gap between adjacent bins ("lückenlose Säulen"), width proportional to interval width
        out += rect(x, y, bw, h, b.count > 0 ? "lab-fill-ok" : "lab-ghost-cell");
        if (b.count > 0) {
          out += text(x + bw / 2, y - 5, String(b.count), "lab-text-small lab-text-strong", "middle");
        }
        out += text(x, bottom + 15, `${b.from}`, "lab-text-small", "middle");
      });
      out += text(right, bottom + 15, `${maxX}`, "lab-text-small", "end");
      out += text(270, 312, "Klassenintervalle [10; 100] · maßstäbliche, lückenlose Säulen", "lab-text-small", "middle");
      return out + "</svg>";
    },
  },
};

// ─── Lab 22 · Softwareergonomie & Barrierefreiheit (WCAG-Kontrast) ──────────

export const labErgonomieBarrierefreiheit: LabDefinition = {
  kind: "ui-ergonomie-barrierefreiheit",
  title: "Barrierefreiheits- und Kontrast-Labor (WCAG)",
  intro: "Verändere Texthelligkeit, Hintergrundhelligkeit und Schriftgröße und prüfe live das WCAG-Kontrastverhältnis (Mindestziel AA: 4,5 : 1).",
  params: [
    { type: "range", key: "fg", label: "Text-Grauwert (0 = Schwarz, 255 = Weiß)", unit: "", min: 0, max: 200, step: 20, value: 120 },
    { type: "range", key: "bg", label: "Hintergrund-Grauwert", unit: "", min: 160, max: 255, step: 15, value: 205 },
    { type: "range", key: "schrift", label: "Schriftgröße", unit: "px", min: 12, max: 22, step: 2, value: 14 },
  ],
  readouts: [
    {
      key: "kontrast",
      label: "WCAG-Kontrastverhältnis",
      emphasis: true,
      compute: (v) => {
        const cr = wcagContrastRatio(v.fg, v.bg);
        const level = cr >= 7 ? "AAA (sehr gut)" : cr >= 4.5 ? "AA (erfüllt)" : "Nicht ausreichend (< 4,5 : 1)";
        return `${fmt(cr, 2)} : 1 — ${level}`;
      },
    },
    {
      key: "ergonomie",
      label: "Lesbarkeit",
      compute: (v) => (v.schrift >= 16 && wcagContrastRatio(v.fg, v.bg) >= 4.5 ? "Gut lesbar für alle Benutzergruppen" : "Zu geringer Kontrast oder kleine Schrift"),
    },
  ],
  goals: [
    {
      id: "wcag-aa",
      text: "Erreiche mindestens WCAG AA (Kontrast ≥ 4,5 : 1)",
      check: (v) => wcagContrastRatio(v.fg, v.bg) >= 4.5,
    },
    {
      id: "wcag-aaa",
      text: "Erreiche sogar WCAG AAA (Kontrast ≥ 7,0 : 1)",
      check: (v) => wcagContrastRatio(v.fg, v.bg) >= 7.0,
    },
    {
      id: "komfort-schrift",
      text: "Wähle eine angenehme Schriftgröße von mindestens 18 px bei WCAG AA",
      check: (v) => v.schrift >= 18 && wcagContrastRatio(v.fg, v.bg) >= 4.5,
    },
  ],
  witnesses: {
    "wcag-aa": { fg: 60, bg: 220, schrift: 14 },
    "wcag-aaa": { fg: 20, bg: 250, schrift: 14 },
    "komfort-schrift": { fg: 20, bg: 250, schrift: 18 },
  },
  view: {
    render(v) {
      const cr = wcagContrastRatio(v.fg, v.bg);
      const fgRgb = `rgb(${v.fg},${v.fg},${v.fg})`;
      const bgRgb = `rgb(${v.bg},${v.bg},${v.bg})`;
      const okAA = cr >= 4.5;
      const okAAA = cr >= 7;

      let out = open("Live-Vorschau von Textkontrast und Schriftgröße nach WCAG-Barrierefreiheit");
      // Live preview card with explicit simulated fg/bg colors
      out += `<rect x="20" y="16" width="480" height="148" rx="10" fill="${bgRgb}" stroke="var(--line)" stroke-width="1.5" />`;
      out += `<text x="38" y="54" fill="${fgRgb}" font-size="${v.schrift}" font-weight="700">Live-Ansicht: Barrierefreie Oberfläche (${v.schrift} px)</text>`;
      out += `<text x="38" y="88" fill="${fgRgb}" font-size="${Math.min(18, v.schrift)}">Hoher Kontrast hilft allen — besonders bei Blendung</text>`;
      out += `<text x="38" y="112" fill="${fgRgb}" font-size="${Math.min(18, v.schrift)}">oder Sehschwäche. Tastaturfokus + Alt-Texte ergänzen ihn.</text>`;
      out += `<rect x="38" y="124" width="160" height="28" rx="6" fill="none" stroke="${fgRgb}" stroke-width="2" />`;
      out += `<text x="118" y="142" fill="${fgRgb}" font-size="13" font-weight="600" text-anchor="middle">Absenden (Tab-Fokus)</text>`;

      // Proportional contrast bar (scale 0..21 with explicit AA 4.5 and AAA 7.0 markers)
      out += rect(20, 180, 480, 146, "lab-fill-a", 'rx="10"');
      const barX = 32;
      const barW = 456;
      const barY = 208;
      const barH = 22;
      out += hBar(barX, barY, barW, barH, Math.min(1, cr / 21), "WCAG-Kontrastverhältnis (Skala bis 21 : 1)", `${fmt(cr, 2)} : 1`, okAA ? "lab-fill-ok" : "lab-fill-c");
      const xAA = barX + (4.5 / 21) * barW;
      const xAAA = barX + (7 / 21) * barW;
      out += line(xAA, barY - 2, xAA, barY + barH + 4, "lab-axis");
      out += text(xAA, barY + barH + 15, "AA 4,5", "lab-text-small", "middle");
      out += line(xAAA, barY - 2, xAAA, barY + barH + 4, "lab-axis");
      out += text(xAAA + 10, barY + barH + 15, "AAA 7,0", "lab-text-small", "start");
      out += text(barX + barW, barY + barH + 15, "21 : 1", "lab-text-small", "end");
      out += text(32, 268, `AA-Prüfung (4,5 : 1): ${okAA ? "✓ erfüllt" : "✗ zu schwach"}   ·   AAA-Prüfung (7,0 : 1): ${okAAA ? "✓ erfüllt" : "○ offen"}`, "lab-text-small lab-text-strong");
      out += text(32, 294, "ISO 9241-110: Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit,", "lab-text-small");
      out += text(32, 312, "Erwartungskonformität, Erlernbarkeit, Steuerbarkeit, Fehlerrobustheit, Bindung.", "lab-text-small");
      return out + "</svg>";
    },
  },
};
