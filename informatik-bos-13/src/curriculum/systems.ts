import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { fmt } from "../exercises/format";
import { badge, cable, chain, device, lines, node, wrapLines } from "../lab/draw";
import { ipLab, moore, topologieLab, zeitleisteLab } from "../lab/labs-systems";
import { arrow, rect, text } from "../lab/svg";

/*
 * Lernbereiche „Technische Grundlagen“ (W LB 3, T LB 7) and „Netzwerke
 * realisieren“ (W LB 4, T LB 8).
 */

function verdict(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

// ─── Entwicklung der Computertechnik ─────────────────────────────────────

export const computergeschichte = topic({
  id: "computergeschichte",
  title: "Entwicklung der Computertechnik",
  subtitle: "Von der Z3 zum Smartphone, Moore'sches Gesetz und Perspektiven",
  why: "Wer die großen Entwicklungsschritte kennt, kann neue Technologien einordnen und Versprechen über die Zukunft kritisch prüfen.",
  workshop: "Werkstatt: Zeitleiste und Moore'sches Gesetz",
  paragraphs: [
    "Mechanische Rechenmaschinen gab es schon im 17. Jahrhundert (Schickard, Pascal, Leibniz). 1941 stellte <strong>Konrad Zuse</strong> in Berlin die <strong>Z3</strong> fertig, den ersten funktionsfähigen programmgesteuerten Digitalrechner; er rechnete im Dualsystem mit Relais. Danach folgen die Rechnergenerationen: <strong>Elektronenröhren</strong> (ENIAC, 1946), <strong>Transistoren</strong> (ab Mitte der 1950er Jahre), <strong>integrierte Schaltkreise</strong> (ab den 1960er Jahren) und <strong>Mikroprozessoren</strong> (Intel 4004, 1971). Jede Generation war kleiner, schneller, sparsamer und billiger.",
    "Mit dem Personal Computer (IBM PC, 1981) kam der Rechner ins Büro, mit grafischen Oberflächen in den Alltag. Das World Wide Web (öffentlich seit 1991) vernetzte die Rechner, Smartphones (ab 2007) machten sie mobil. Heute prägen Cloud-Dienste, Mehrkernprozessoren, spezialisierte Chips für künstliche Intelligenz und das Internet der Dinge die Entwicklung.",
    "Gordon Moore beobachtete, dass sich die Zahl der Transistoren auf einem Chip etwa alle zwei Jahre verdoppelt (<strong>Moore'sches Gesetz</strong>). Es ist keine Naturgesetzmäßigkeit, sondern eine empirische Regel. Weil Strukturen inzwischen nur noch wenige Nanometer groß sind, stößt die Verkleinerung an physikalische und wirtschaftliche Grenzen; Fortschritt kommt zunehmend aus neuen Architekturen, Spezialchips und Software. Quantencomputer sind ein Forschungsfeld, das für bestimmte Aufgaben große Sprünge verspricht.",
  ],
  example:
    "<p>Intel 4004 (1971): 2 300 Transistoren. Nach Moores Regel verdoppelt sich die Zahl alle zwei Jahre, nach 18 Jahren also 9-mal: 2 300 · 2<sup>9</sup> = 1 177 600. Tatsächlich hatte der Intel 486 von 1989 rund 1,2 Millionen Transistoren.</p>",
  rule:
    "Rechnergenerationen: Röhre, Transistor, integrierter Schaltkreis, Mikroprozessor. Moores Regel: Verdopplung der Transistoren je Chip etwa alle zwei Jahre, also N = N₀ · 2<sup>t : 2</sup> mit t in Jahren.",
  terms: [
    ["Z3 (1941)", "Konrad Zuses programmgesteuerter Digitalrechner mit Relais im Dualsystem."],
    ["Moore'sches Gesetz", "Transistorzahl je Chip verdoppelt sich etwa alle zwei Jahre."],
    ["Rechnergenerationen", "Röhre · Transistor · integrierter Schaltkreis · Mikroprozessor."],
  ],
  quiz: [
    "Ein Chip hat heute 4 Milliarden Transistoren. Was sagt Moores Regel für sechs Jahre später voraus?",
    "32 Milliarden",
    "24 Milliarden",
    "12 Milliarden",
    "Sechs Jahre sind drei Verdopplungen: 4 · 2 · 2 · 2 = 32 Milliarden.",
  ],
  lab: zeitleisteLab(),
  numeric: [
    numeric("moore", (rng, level) => {
      if (level === 1) {
        const start = rng.pick([1, 2, 3, 5]);
        const jahre = rng.pick([2, 4, 6, 8]);
        const ergebnis = start * 2 ** (jahre / 2);
        return {
          prompt: `Ein Chip hat ${start} Milliarden Transistoren. Wie viele sagt Moores Regel nach ${jahre} Jahren voraus?`,
          given: [`Start: ${start} Milliarden`, `Zeitraum: ${jahre} Jahre`, "Verdopplung alle 2 Jahre"],
          formulaHint: "Zähle die Verdopplungen: Jahre : 2. Dann so oft mit 2 multiplizieren.",
          fields: [numberField("Transistoren =", ergebnis, "Milliarden", 0, [{ value: start * 2 * (jahre / 2), hint: "Verdoppeln heißt mal 2 nehmen, und das bei jeder Verdopplung erneut, nicht einmal mal die Anzahl." }])],
          steps: [`${jahre} : 2 = ${jahre / 2} Verdopplungen`, `${start} · 2^${jahre / 2}`, `<strong>${ergebnis} Milliarden</strong>`],
        };
      }
      const jahr = rng.pick([1975, 1979, 1983, 1987, 1991]);
      const n = moore(jahr);
      return {
        prompt: `Der Intel 4004 von 1971 hatte 2 300 Transistoren. Welche Transistorzahl sagt Moores Regel für einen Prozessor aus dem Jahr ${jahr} voraus?`,
        given: [],
        fields: [numberField("Transistoren =", n, "", 0, [{ value: 2300 * 2 * ((jahr - 1971) / 2), hint: "Moore beschreibt exponentielles Wachstum: 2 hoch Zahl der Verdopplungen." }])],
        steps: [`${jahr} − 1971 = ${jahr - 1971} Jahre, also ${(jahr - 1971) / 2} Verdopplungen.`, `2 300 · 2^${(jahr - 1971) / 2}`, `<strong>${fmt(n, 0)} Transistoren</strong>`],
      };
    }),
  ],
  guided: [
    ["Womit rechnete Zuses Z3?", "mit Relais im Dualsystem", "mit Elektronenröhren im Dezimalsystem", "mit Mikroprozessoren", "Die Z3 arbeitete elektromechanisch mit Relais.", "Elektromechanisch …"],
    ["Welche Bauteile kennzeichnen die erste Rechnergeneration?", "Elektronenröhren", "Transistoren", "Mikroprozessoren", "ENIAC und andere frühe Rechner nutzten Röhren.", "Groß, heiß, störanfällig …"],
    ["Was beschreibt das Moore'sche Gesetz?", "Die Zahl der Transistoren je Chip verdoppelt sich etwa alle zwei Jahre.", "Die Rechengeschwindigkeit halbiert sich jedes Jahr.", "Die Preise für Computer steigen jährlich um 10 %.", "Moore beobachtete das Wachstum der Transistorzahl.", "Was wird gezählt?"],
    ["Welche Erfindung von 1971 brachte einen ganzen Prozessor auf einen Chip?", "der Mikroprozessor (Intel 4004)", "der Transistor", "die Festplatte", "Der Intel 4004 war der erste Mikroprozessor.", "Ein Chip, ein Prozessor …"],
  ],
  transfer: [
    ["Ein Hersteller kündigt an, dass sich die Chip-Leistung „wie seit 50 Jahren“ weiter alle zwei Jahre verdoppelt. Wie bewertest du das?", "kritisch: Die Verkleinerung stößt an physikalische Grenzen; Fortschritt kommt zunehmend aus Architektur und Spezialchips.", "zutreffend, weil Moore ein Naturgesetz ist", "falsch, weil es nie Fortschritt gab", "Moore ist eine empirische Regel, kein Naturgesetz.", "Ist das ein Naturgesetz?"],
    ["Warum hat jede Rechnergeneration den Stromverbrauch je Rechenoperation gesenkt?", "Kleinere Bauteile schalten mit weniger Energie.", "Röhren brauchten keinen Strom.", "Weil die Rechner langsamer wurden.", "Miniaturisierung senkt Energie je Schaltvorgang.", "Vergleiche Röhre und Transistor."],
    ["Welche aktuelle Entwicklung passt zur Beobachtung, dass einzelne Prozessorkerne kaum noch schneller werden?", "Mehrkernprozessoren und Spezialchips für KI", "Rückkehr zu Röhren", "Abschaffung der Software", "Leistung kommt aus Parallelität und Spezialisierung.", "Wie wird ein Chip trotzdem leistungsfähiger?"],
    ["Ein Startup verspricht, dass Quantencomputer bald alle Büro-PCs ersetzen. Was ist eine begründete Einschätzung?", "Quantencomputer versprechen Sprünge bei bestimmten Aufgaben, sind aber Forschung und kein Ersatz für Büro-PCs.", "Quantencomputer sind schon in jedem Smartphone.", "Quantencomputer sind nur ein Werbebegriff.", "Perspektiven ableiten heißt Möglichkeiten und Grenzen benennen.", "Für welche Aufgaben sind sie gedacht?"],
  ],
});

// ─── Rechnerarchitektur und Systemsoftware ───────────────────────────────

function vonNeumann(active: string): string {
  const tone = (k: string) => (k === active ? "lab-fill-ok" : "lab-fill-a");
  let svg = rect(16, 10, 240, 110, "lab-plot-bg", 'rx="10"') + text(28, 30, "CPU", "lab-text-small lab-text-strong");
  svg += node(28, 40, 104, 70, "Steuerwerk", tone("steuer"), "Befehle holen");
  svg += node(140, 40, 104, 70, "Rechenwerk", tone("alu"), "ALU, Register");
  svg += node(290, 10, 210, 50, "Arbeitsspeicher", tone("ram"), "Programm und Daten");
  svg += node(290, 70, 210, 50, "Ein- und Ausgabe", tone("io"), "Tastatur, Bildschirm, SSD");
  const bus = (y: number, label: string, key: string) =>
    rect(16, y, 488, 16, key === active ? "lab-bar-ok" : "lab-shape", 'rx="4"') + text(24, y + 12, label, "lab-text-small");
  svg += bus(140, "Adressbus: Wo? (Adresse der Speicherzelle)", "adresse");
  svg += bus(162, "Datenbus: Was? (Befehle und Daten)", "daten");
  svg += bus(184, "Steuerbus: Wie? (Lesen, Schreiben, Takt)", "steuer-bus");
  svg += arrow(136, 120, 136, 140, "lab-axis") + arrow(395, 120, 395, 140, "lab-axis");
  return svg;
}

export const rechnerarchitektur = topic({
  id: "rechnerarchitektur",
  title: "Rechnerarchitektur und Systemsoftware",
  subtitle: "Von-Neumann-Architektur, Hardwarekomponenten, EVA, BIOS, Betriebssystem, Treiber",
  why: "Wer weiß, wie CPU, Speicher, Busse und Systemsoftware zusammenspielen, kann Rechner sinnvoll auswählen, aufrüsten und Fehler eingrenzen.",
  workshop: "Werkstatt: Was passiert im Rechner?",
  paragraphs: [
    "Fast alle Computer folgen dem <strong>EVA-Prinzip</strong>: Eingabe, Verarbeitung, Ausgabe, ergänzt um die Speicherung. Die <strong>Von-Neumann-Architektur</strong> beschreibt den Aufbau: Die <strong>CPU</strong> besteht aus <strong>Steuerwerk</strong> (holt und entschlüsselt Befehle) und <strong>Rechenwerk</strong> (ALU, rechnet und vergleicht, mit Registern als schnellsten Speicherplätzen). Programm und Daten liegen gemeinsam im <strong>Arbeitsspeicher</strong>. Das <strong>Ein- und Ausgabewerk</strong> verbindet mit Geräten. Ein <strong>Bussystem</strong> überträgt Adressen (Adressbus), Daten und Befehle (Datenbus) und Steuersignale (Steuerbus). Weil alles über denselben Bus läuft, bremst der Speicherzugriff (Von-Neumann-Flaschenhals); Caches mildern das.",
    "<strong>Hardwarekomponenten</strong> eines PCs: Mainboard mit Sockel und Chipsatz, Prozessor mit Kühler, Arbeitsspeicher (RAM, schnell, aber flüchtig), Massenspeicher (SSD oder Festplatte, nicht flüchtig), Grafikkarte, Netzteil und Schnittstellen wie USB, HDMI und Netzwerk. Ein Adressbus mit n Leitungen kann 2<sup>n</sup> Speicherzellen unterscheiden.",
    "Die <strong>Systemsoftware</strong> macht die Hardware nutzbar. Die Firmware <strong>BIOS</strong> bzw. heute <strong>UEFI</strong> prüft beim Einschalten die Hardware (Selbsttest) und startet den Bootloader. Das <strong>Betriebssystem</strong> verwaltet Prozesse, Speicher, Dateien, Geräte und Benutzer. <strong>Treiber</strong> übersetzen zwischen Betriebssystem und einem bestimmten Gerät. Beim Zusammenbau eines PCs im Unterricht erlebt man, wie die Teile zusammenpassen: Erdung gegen statische Entladung, Prozessor, Wärmeleitpaste und Kühler, RAM, SSD, Netzteil, dann Betriebssystem und Treiber installieren.",
  ],
  example:
    "<p>Du tippst in einer Tabellenkalkulation „=2+3“ (Eingabe über die Tastatur), die CPU holt Befehl für Befehl aus dem Arbeitsspeicher und rechnet im Rechenwerk (Verarbeitung), das Ergebnis 5 erscheint am Bildschirm (Ausgabe). Beim Speichern landet die Datei auf der SSD, denn der Inhalt des RAM wäre nach dem Ausschalten verloren. Ein Adressbus mit 32 Leitungen unterscheidet 2<sup>32</sup> ≈ 4,3 Milliarden Adressen.</p>",
  rule:
    "Von-Neumann-Rechner: Steuerwerk und Rechenwerk (CPU), gemeinsamer Speicher für Programm und Daten, Ein- und Ausgabe, verbunden über Adress-, Daten- und Steuerbus. UEFI startet, das Betriebssystem verwaltet, Treiber vermitteln zu den Geräten.",
  terms: [
    ["EVA-Prinzip", "Eingabe, Verarbeitung, Ausgabe (plus Speicherung)."],
    ["Bussystem", "Adressbus (wo?), Datenbus (was?), Steuerbus (wie?)."],
    ["Treiber", "Software, die zwischen Betriebssystem und einem Gerät vermittelt."],
  ],
  quiz: [
    "Was geht beim Ausschalten des Rechners verloren?",
    "der Inhalt des Arbeitsspeichers (RAM)",
    "die Dateien auf der SSD",
    "die Firmware UEFI",
    "RAM ist flüchtig; SSD und die Firmware behalten ihre Daten ohne Strom.",
  ],
  stations: [
    {
      goal: "Die CPU will die nächste Speicherzelle lesen. Welcher Bus überträgt, wo sie liegt?",
      options: ["Datenbus", "Adressbus", "Steuerbus"],
      outcomes: [
        "Der Datenbus bringt erst danach den Inhalt der Zelle.",
        "Richtig: Der Adressbus überträgt die Adresse der Speicherzelle.",
        "Der Steuerbus meldet nur „lesen“ oder „schreiben“ und den Takt.",
      ],
      success: 1,
      draw: (choice) => vonNeumann(["daten", "adresse", "steuer-bus"][choice]) + verdict(210, ["Inhalt, nicht Ort.", "Ort der Speicherzelle.", "Art des Zugriffs."][choice], choice === 1),
    },
    {
      goal: "Ein Referat soll einen Stromausfall überstehen. Wo muss es liegen?",
      options: ["im Arbeitsspeicher", "in einem Register der CPU", "auf der SSD"],
      outcomes: [
        "Flüchtig: Ohne Strom ist der Inhalt weg.",
        "Flüchtig und winzig: Register halten nur einzelne Werte.",
        "Richtig: Die SSD speichert dauerhaft.",
      ],
      success: 2,
      draw: (choice) =>
        ["Register", "Arbeitsspeicher", "SSD"].map((name, i) => node(16 + i * 168, 30, 150, 60, name, [1, 0, 2][choice] === i ? (choice === 2 ? "lab-fill-ok" : "lab-fill-b") : "lab-shape", ["sehr schnell, flüchtig", "schnell, flüchtig", "langsamer, dauerhaft"][i])).join("") +
        arrow(16, 110, 500, 110, "lab-axis") + text(258, 130, "schneller ← → größer und dauerhaft", "lab-text-small", "middle") +
        verdict(160, ["Weg nach dem Stromausfall.", "Weg nach dem Stromausfall.", "Bleibt erhalten."][choice], choice === 2),
    },
    {
      goal: "Bringe den Start des Rechners in die richtige Reihenfolge.",
      options: ["Betriebssystem → UEFI → Treiber → Anmeldung", "UEFI-Selbsttest → Bootloader → Betriebssystem mit Treibern → Anmeldung", "Treiber → Anmeldung → UEFI → Betriebssystem"],
      outcomes: [
        "Das Betriebssystem kann sich nicht selbst laden; zuerst läuft die Firmware.",
        "Richtig: Firmware prüft und startet den Bootloader, der das Betriebssystem lädt.",
        "Treiber gehören zum Betriebssystem und laufen nicht vor ihm.",
      ],
      success: 1,
      draw: (choice) =>
        chain(16, 30, [["Betriebssystem", "UEFI", "Treiber", "Anmeldung"], ["UEFI-Selbsttest", "Bootloader", "Betriebssystem + Treiber", "Anmeldung"], ["Treiber", "Anmeldung", "UEFI", "Betriebssystem"]][choice], -1, 488, choice === 1 ? 3 : -1) +
        verdict(110, ["Falscher Start.", "Richtige Startkette.", "Falscher Start."][choice], choice === 1),
    },
  ],
  numeric: [
    numeric("adressbus", (rng, level) => {
      if (level === 1) {
        const n = rng.pick([8, 10, 12, 16, 20]);
        return {
          prompt: `Wie viele Speicherzellen kann ein Adressbus mit ${n} Leitungen unterscheiden?`,
          given: [`Adressleitungen: ${n}`],
          formulaHint: "Jede Leitung führt 0 oder 1: Anzahl = 2 hoch Zahl der Leitungen.",
          fields: [numberField("Adressen =", 2 ** n, "", 0, [{ value: 2 * n, hint: "Nicht 2 mal n, sondern 2 hoch n." }])],
          steps: [`Jede der ${n} Leitungen hat 2 Zustände.`, `2^${n}`, `<strong>${fmt(2 ** n, 0)} Adressen</strong>`],
        };
      }
      const [groesse, n] = rng.pick([["64 KiB", 16], ["1 MiB", 20], ["16 MiB", 24], ["4 GiB", 32]] as const);
      return {
        prompt: `Ein Speicher mit ${groesse} soll byteweise adressiert werden. Wie viele Adressleitungen braucht der Adressbus mindestens?`,
        given: ["1 KiB = 2^10 Byte, 1 MiB = 2^20 Byte, 1 GiB = 2^30 Byte"],
        fields: [numberField("Leitungen =", n, "", 0)],
        steps: [`${groesse} als Zweierpotenz schreiben.`, `${groesse} = 2^${n} Byte`, `<strong>${n} Leitungen</strong>`],
      };
    }),
  ],
  guided: [
    ["Wofür steht EVA?", "Eingabe, Verarbeitung, Ausgabe", "Eingabe, Verbindung, Anzeige", "Energie, Volumen, Arbeit", "Das Grundprinzip der Datenverarbeitung.", "Was passiert mit Daten im Rechner?"],
    ["Welches Bauteil holt und entschlüsselt die Befehle eines Programms?", "das Steuerwerk", "das Rechenwerk", "die Grafikkarte", "Das Steuerwerk steuert den Befehlsablauf, das Rechenwerk rechnet.", "Wer steuert?"],
    ["Was ist die Aufgabe eines Treibers?", "zwischen Betriebssystem und einem bestimmten Gerät vermitteln", "den Rechner einschalten", "Viren entfernen", "Ohne passenden Treiber kann das Betriebssystem ein Gerät nicht ansprechen.", "Wer übersetzt für den Drucker?"],
    ["Wo liegen bei der Von-Neumann-Architektur Programm und Daten?", "gemeinsam im Arbeitsspeicher", "Programm im Prozessor, Daten auf der SSD", "in zwei getrennten Speichern", "Gemeinsamer Speicher ist das Kennzeichen; getrennte Speicher heißen Harvard-Architektur.", "Ein Speicher oder zwei?"],
  ],
  transfer: [
    ["Nach dem Anschließen einer neuen Webcam erscheint „Gerät nicht erkannt“. Was ist die wahrscheinlichste Lösung?", "den passenden Treiber installieren", "das BIOS löschen", "mehr Arbeitsspeicher einbauen", "Das Betriebssystem braucht einen Treiber für das Gerät.", "Wer vermittelt zwischen System und Gerät?"],
    ["Ein Rechner piept beim Einschalten und zeigt kein Bild, noch bevor das Betriebssystem startet. Wo liegt der Fehler vermutlich?", "bei der Hardware, die der Selbsttest der Firmware prüft", "bei einem Treiber", "in einem Anwendungsprogramm", "Der Selbsttest läuft vor dem Betriebssystem und meldet Hardwarefehler.", "Was läuft vor dem Betriebssystem?"],
    ["Warum hilft mehr Arbeitsspeicher, wenn viele Programme gleichzeitig offen sind?", "Die Programme und Daten müssen nicht auf die langsamere SSD ausgelagert werden.", "Mehr RAM erhöht die Taktfrequenz der CPU.", "RAM speichert Daten dauerhaft.", "Fehlt RAM, lagert das Betriebssystem auf den Massenspeicher aus.", "Was passiert, wenn der RAM voll ist?"],
    ["Beim PC-Zusammenbau: Was muss vor dem Berühren von Bauteilen geschehen?", "sich erden, um statische Entladung zu vermeiden", "das Netzteil einschalten", "das Betriebssystem installieren", "Elektrostatische Entladung kann Bauteile zerstören.", "Was kann Chips beschädigen?"],
  ],
});

// ─── Topologien, Hardware und Planung ────────────────────────────────────

export const topologien = topic({
  id: "topologien",
  title: "Topologien, Netzwerkhardware und Planung",
  subtitle: "Bus, Stern, Baum, Masche; Switch, Router, Hub, Server, Verkabelung, Stromverbrauch",
  why: "Ein Netz, das falsch geplant ist, fällt im ungünstigsten Moment aus oder kostet jahrelang unnötig Strom.",
  workshop: "Werkstatt: Topologien und Ausfälle",
  paragraphs: [
    "Die <strong>Topologie</strong> beschreibt, wie Geräte verbunden sind. Beim <strong>Bus</strong> hängen alle an einer gemeinsamen Leitung; eine Unterbrechung legt alles lahm. Beim <strong>Stern</strong> ist jedes Gerät einzeln mit einem zentralen Switch verbunden: Ein defektes Kabel trennt nur ein Gerät, ein defekter Switch alle. Der <strong>Baum</strong> verbindet mehrere Sterne hierarchisch, etwa je Stockwerk ein Switch. In der <strong>Masche</strong> gibt es mehrere Wege; vollständig vermascht braucht man bei n Geräten n · (n − 1) : 2 Leitungen. Heute sind Stern und Baum in Gebäuden üblich, Maschen im Kern großer Netze und im Internet.",
    "<strong>Netzwerkhardware</strong>: Die <strong>Netzwerkkarte</strong> verbindet ein Gerät mit dem Netz. Der <strong>Switch</strong> leitet Daten im lokalen Netz gezielt an das Zielgerät weiter, ein <strong>Hub</strong> sendet jedes Paket an alle angeschlossenen Geräte und ist deshalb veraltet. Der <strong>Router</strong> verbindet verschiedene Netze, etwa das Schulnetz mit dem Internet; ein <strong>Access Point</strong> bindet WLAN-Geräte an. Ein <strong>Server</strong> stellt Dienste wie Dateispeicher oder Webseiten für andere Geräte bereit. Man wählt Hardware nach technischen (Geschwindigkeit, Anschlüsse, PoE), wirtschaftlichen (Anschaffung, Betrieb) und ökologischen Kriterien (Stromverbrauch, Lebensdauer).",
    "Die <strong>strukturierte Verkabelung</strong> gliedert ein Gebäudenetz: Primärbereich (zwischen Gebäuden, meist Glasfaser), Sekundärbereich (zwischen den Stockwerken) und Tertiärbereich (vom Etagenverteiler zur Anschlussdose, Kupferkabel; eine Kupferstrecke ist höchstens 100 m lang). Bei der <strong>Planung</strong> zählt man Anschlüsse mit Reserve, legt Verteiler fest und schätzt den Stromverbrauch: Energie in kWh = Leistung in W · Betriebsstunden : 1 000. Ein Gerät im Dauerbetrieb läuft 8 760 Stunden im Jahr.",
  ],
  example:
    "<p>Ein Klassenzimmer mit 6 Rechnern: Vollvermascht wären 6 · 5 : 2 = 15 Kabel nötig, im Stern nur 6 und ein Switch. Ein Switch mit 18 W im Dauerbetrieb braucht 18 W · 8 760 h : 1 000 = 157,68 kWh im Jahr; bei 30 ct/kWh kostet das 47,30 €.</p>",
  rule:
    "Stern und Baum: ein defektes Kabel trennt ein Gerät, ein zentraler Ausfall viele. Vollvermascht: n · (n − 1) : 2 Leitungen. Switch leitet im lokalen Netz gezielt weiter, Hub sendet an alle; Router verbindet Netze, Server stellt Dienste bereit. Energie (kWh) = Leistung (W) · Stunden : 1 000.",
  terms: [
    ["Stern", "alle Geräte an einem zentralen Switch; Standard in Gebäuden."],
    ["Switch und Router", "Switch: leitet im lokalen Netz gezielt weiter; Router: verbindet Netze."],
    ["Hub und Server", "Hub: sendet jedes Paket an alle Geräte (veraltet); Server: stellt Dienste bereit."],
    ["Strukturierte Verkabelung", "Primär-, Sekundär- und Tertiärbereich eines Gebäudenetzes."],
  ],
  quiz: [
    "Wie viele Leitungen braucht ein vollständig vermaschtes Netz aus 5 Geräten?",
    "10",
    "20",
    "5",
    "n · (n − 1) : 2 = 5 · 4 : 2 = 10; jede Verbindung zwischen zwei Geräten wird nur einmal gezählt.",
  ],
  lab: topologieLab(),
  numeric: [
    numeric("netzplanung", (rng, level) => {
      if (level === 1) {
        const n = rng.int(4, 12);
        return {
          prompt: `Wie viele Leitungen braucht ein vollständig vermaschtes Netz aus ${n} Geräten?`,
          given: [`Geräte: ${n}`],
          formulaHint: "Jedes Gerät wird mit jedem anderen verbunden: n · (n − 1) : 2.",
          fields: [numberField("Leitungen =", (n * (n - 1)) / 2, "", 0, [{ value: n * (n - 1), hint: "Jede Leitung verbindet zwei Geräte; teile durch 2, sonst zählst du sie doppelt." }])],
          steps: [`n = ${n}`, `${n} · ${n - 1} : 2`, `<strong>${(n * (n - 1)) / 2} Leitungen</strong>`],
        };
      }
      const watt = rng.pick([12, 18, 25, 40]);
      const anzahl = rng.int(2, 6);
      const cent = rng.pick([28, 30, 32, 35]);
      const kwh = (watt * anzahl * 8760) / 1000;
      const euro = Math.round(kwh * cent) / 100;
      return {
        prompt: `Eine Schule betreibt ${anzahl} Switches mit je ${watt} W rund um die Uhr. Der Strompreis beträgt ${cent} ct/kWh. Wie hoch sind die Stromkosten im Jahr?`,
        given: [],
        fields: [numberField("Kosten =", euro, "€", 2, [{ value: Math.round(((watt * anzahl * 8760) * cent) / 100) / 100, hint: "Teile die Wattstunden durch 1 000, um kWh zu erhalten." }], 0.5)],
        steps: [`Leistung: ${anzahl} · ${watt} W = ${anzahl * watt} W`, `Energie: ${anzahl * watt} W · 8 760 h : 1 000 = ${fmt(kwh, 2)} kWh`, `<strong>${fmt(euro, 2)} €</strong>`],
      };
    }),
  ],
  guided: [
    ["Welche Topologie ist in Gebäuden heute Standard?", "Stern bzw. Baum aus Sternen", "Bus", "Ring", "Jedes Gerät hat seine eigene Leitung zum Switch.", "Wo hängen alle an einem zentralen Gerät?"],
    ["Welches Gerät verbindet das Schulnetz mit dem Internet?", "der Router", "der Switch", "die Netzwerkkarte", "Der Router verbindet verschiedene Netze.", "Zwischen Netzen oder innerhalb eines Netzes?"],
    ["Wie lang darf eine Kupferstrecke vom Switch zur Anschlussdose höchstens sein?", "100 m", "10 m", "1 000 m", "Twisted-Pair-Strecken sind auf 100 m begrenzt; für längere Strecken nutzt man Glasfaser.", "Darüber hinaus nimmt man Glasfaser."],
    ["Was passiert im Stern, wenn ein einzelnes Anschlusskabel defekt ist?", "Nur das angeschlossene Gerät ist getrennt.", "Das ganze Netz fällt aus.", "Der Switch startet neu.", "Jedes Gerät hat im Stern seine eigene Leitung.", "Wie viele Geräte hängen an diesem Kabel?"],
    ["Welches Gerät sendet Daten an alle angeschlossenen Geräte, statt nur an das Zielgerät?", "der Hub", "der Switch", "der Server", "Ein Hub verteilt jedes Paket an alle Ports; ein Switch leitet gezielt weiter.", "Alle oder nur das Ziel?"],
  ],
  transfer: [
    ["Ein Betrieb mit drei Stockwerken plant sein Netz. Welche Struktur passt?", "Baum: je Stockwerk ein Switch, verbunden mit einem zentralen Switch", "Bus über alle Stockwerke", "vollständige Masche aller Rechner", "Ein Baum aus Sternen passt zu Etagen und ist erweiterbar.", "Wie gliedert man nach Stockwerken?"],
    ["Zwei Switches leisten dasselbe; A kostet 20 € mehr, braucht aber 10 W weniger. Strom: 30 ct/kWh, Dauerbetrieb. Lohnt sich A?", "Ja, 10 W sparen rund 26 € im Jahr; nach etwa einem Jahr hat sich A bezahlt gemacht.", "Nein, der höhere Preis lohnt sich nie.", "Das lässt sich ohne Lebensdauer gar nicht abschätzen.", "10 W · 8 760 h = 87,6 kWh; mal 0,30 € ≈ 26 €.", "Rechne die Ersparnis pro Jahr aus."],
    ["Zwei Gebäude einer Schule sind 300 m voneinander entfernt. Welches Kabel verbindet sie?", "Glasfaser", "Twisted-Pair-Kupferkabel", "ein USB-Kabel", "Kupfer ist auf 100 m begrenzt; Glasfaser überbrückt lange Strecken störungsfrei.", "Wie lang darf Kupfer sein?"],
    ["Warum plant man bei der Zahl der Anschlussdosen eine Reserve ein?", "Spätere Geräte lassen sich ohne neue Verkabelung anschließen.", "Weil Switches nur mit leeren Ports laufen.", "Weil Reserven Strom sparen.", "Nachverkabeln ist teuer; Reserve macht das Netz zukunftsfähig.", "Was kostet eine nachträgliche Verkabelung?"],
    ["Eine Schule will Dateien und eine Intranet-Seite zentral bereitstellen. Welche Komponente braucht sie?", "einen Server im Schulnetz", "einen Hub als Verteiler", "einen Access Point ohne Anbindung", "Ein Server stellt Dienste wie Dateispeicher und Webseiten bereit.", "Welches Gerät stellt Dienste bereit?"],
  ],
});

// ─── Protokolle und IP-Adressen ──────────────────────────────────────────

export const protokolle = topic({
  id: "protokolle",
  title: "Protokolle und IP-Adressen",
  subtitle: "TCP/IP, DNS, DHCP, HTTPS und statische Adressen",
  why: "Wer Protokolle und Adressen versteht, kann Geräte richtig einbinden und Fehler wie „kein Internet“ systematisch eingrenzen.",
  workshop: "Werkstatt: Feste IP-Adresse für den Drucker",
  paragraphs: [
    "Ein <strong>Protokoll</strong> legt Regeln für die Kommunikation fest. Das Internet nutzt das <strong>TCP/IP-Modell</strong> mit vier Schichten: Anwendungsschicht (z. B. <strong>HTTP/HTTPS</strong> für Webseiten, <strong>SMTP</strong> und <strong>IMAP</strong> für E-Mail, <strong>DNS</strong> für Namen, <strong>DHCP</strong> für die automatische Adressvergabe), Transportschicht (<strong>TCP</strong> zuverlässig mit Bestätigung, <strong>UDP</strong> schnell ohne Bestätigung), Internetschicht (<strong>IP</strong>, Adressierung und Weiterleitung) und Netzzugangsschicht (Ethernet, WLAN).",
    "Eine <strong>IPv4-Adresse</strong> hat 32 Bit, geschrieben als vier Zahlen von 0 bis 255, z. B. <code>192.168.10.23</code>. Die <strong>Subnetzmaske</strong> trennt Netzanteil und Hostanteil: Bei <code>/24</code> (<code>255.255.255.0</code>) bilden die ersten drei Zahlen das Netz, die letzte das Gerät. Geräte im selben Netz erreichen sich direkt, andere Netze nur über einen Router (Gateway). Im /24-Netz sind 2<sup>8</sup> − 2 = 254 Geräteadressen möglich, weil die Netzadresse (.0) und die Broadcast-Adresse (.255) wegfallen. IPv6 nutzt 128 Bit.",
    "Clients bekommen ihre Adresse meist automatisch per DHCP aus einem Bereich. Server, Drucker und Router erhalten eine <strong>statische IP</strong>, damit sie immer unter derselben Adresse erreichbar sind; sie muss im richtigen Netz, eindeutig und außerhalb des DHCP-Bereichs liegen. DNS übersetzt Namen wie <code>www.example.org</code> in IP-Adressen.",
  ],
  example:
    "<p>Netz <code>192.168.10.0/24</code>, Router <code>.1</code>, DHCP-Bereich <code>.100</code> bis <code>.199</code>. Der Drucker bekommt <code>192.168.10.50</code>: gleiches Netz, kein anderes Gerät, nicht im DHCP-Bereich. Mit <code>192.168.20.50/24</code> läge er in einem anderen Netz und wäre ohne Router nicht erreichbar.</p>",
  rule:
    "Protokolle regeln die Kommunikation in Schichten. Geräte im selben Netz haben denselben Netzanteil der IP-Adresse; ein /p-Netz bietet 2<sup>32 − p</sup> − 2 Geräteadressen. Statische Adressen liegen im Netz, sind eindeutig und außerhalb des DHCP-Bereichs.",
  terms: [
    ["DHCP und DNS", "DHCP vergibt Adressen automatisch, DNS übersetzt Namen in IP-Adressen."],
    ["Subnetzmaske", "trennt Netzanteil und Hostanteil, z. B. /24 = 255.255.255.0."],
    ["TCP und UDP", "TCP: zuverlässig mit Bestätigung; UDP: schnell ohne Bestätigung."],
  ],
  quiz: [
    "Welches Protokoll übersetzt www.example.org in eine IP-Adresse?",
    "DNS",
    "DHCP",
    "SMTP",
    "Das Domain Name System löst Namen in Adressen auf; DHCP vergibt Adressen, SMTP versendet E-Mails.",
  ],
  lab: ipLab(),
  numeric: [
    numeric("subnetz", (rng, level) => {
      if (level === 1) {
        const p = rng.pick([24, 25, 26, 27, 28]);
        const hosts = 2 ** (32 - p) - 2;
        return {
          prompt: `Wie viele Geräteadressen bietet ein Netz mit der Präfixlänge /${p}?`,
          given: [`Präfix: /${p}`, "IPv4-Adresse: 32 Bit"],
          formulaHint: "Hostteil = 32 − Präfix Bit; Anzahl = 2 hoch Hostteil minus 2 (Netz- und Broadcast-Adresse).",
          fields: [numberField("Geräte =", hosts, "", 0, [{ value: hosts + 2, hint: "Netzadresse und Broadcast-Adresse sind für Geräte nicht nutzbar: minus 2." }])],
          steps: [`Hostteil: 32 − ${p} = ${32 - p} Bit`, `2^${32 - p} − 2`, `<strong>${hosts} Geräte</strong>`],
        };
      }
      const bedarf = rng.pick([20, 50, 100, 200]);
      const p = bedarf <= 30 ? 27 : bedarf <= 62 ? 26 : bedarf <= 126 ? 25 : 24;
      return {
        prompt: `Eine Abteilung braucht ${bedarf} Geräteadressen in einem eigenen Netz. Welche Präfixlänge ist die größte, die noch reicht?`,
        given: [],
        fields: [numberField("Präfix / ", p, "", 0, [{ value: p - 1, hint: "Das reicht auch, verschenkt aber Adressen. Gesucht ist das kleinste passende Netz." }])],
        steps: [`Gesucht: 2^h − 2 ≥ ${bedarf}`, `h = ${32 - p}: 2^${32 - p} − 2 = ${2 ** (32 - p) - 2}`, `<strong>/${p}</strong>`],
      };
    }),
  ],
  guided: [
    ["Welches Protokoll vergibt IP-Adressen automatisch?", "DHCP", "DNS", "HTTP", "Dynamic Host Configuration Protocol.", "Automatisch konfigurieren …"],
    ["Wie viele Bit hat eine IPv4-Adresse?", "32", "64", "128", "Vier Zahlen zu je 8 Bit; IPv6 hat 128 Bit.", "4 · 8 = ?"],
    ["Welches Protokoll der Transportschicht bestätigt den Empfang und sorgt für die richtige Reihenfolge?", "TCP", "UDP", "IP", "TCP ist verbindungsorientiert und zuverlässig.", "Zuverlässig oder schnell?"],
    ["Warum bekommt ein Netzwerkdrucker eine statische IP-Adresse?", "damit er immer unter derselben Adresse erreichbar ist", "damit er schneller druckt", "weil Drucker DHCP verbieten", "Rechner finden den Drucker sonst nach einer neuen Vergabe nicht mehr.", "Was passiert, wenn sich die Adresse ändert?"],
  ],
  transfer: [
    ["Ein PC hat 192.168.10.70/24, ein Drucker 192.168.11.70/24. Warum druckt der PC nicht direkt?", "Die Geräte liegen in verschiedenen Netzen.", "Der Drucker braucht IPv6.", "Die Hostteile sind gleich.", "Bei /24 muss die dritte Zahl übereinstimmen.", "Vergleiche den Netzanteil."],
    ["Webseiten laufen über IP-Adressen, aber nicht über Namen. Welcher Dienst ist vermutlich gestört?", "DNS", "DHCP", "TCP", "Ohne DNS werden Namen nicht in Adressen übersetzt.", "Was übersetzt Namen?"],
    ["Bei einem Videoanruf ist es besser, ein verlorenes Bild zu überspringen als es neu zu senden. Welches Transportprotokoll passt?", "UDP", "TCP", "SMTP", "UDP verzichtet auf Wiederholungen und Bestätigungen; das spart Zeit.", "Zuverlässig oder schnell?"],
    ["Ein Admin gibt einem Server die Adresse 192.168.10.150, der DHCP-Bereich ist .100 bis .199. Was kann passieren?", "Der DHCP-Server vergibt dieselbe Adresse an einen Client: Adresskonflikt.", "Nichts, statische Adressen haben Vorrang im ganzen Netz.", "Der Server wird schneller.", "Statische Adressen gehören außerhalb des DHCP-Bereichs.", "Wer vergibt Adressen aus diesem Bereich?"],
  ],
});

// ─── Schutzmaßnahmen im Netz ─────────────────────────────────────────────

function netz(choice: number, station: number): string {
  let svg = device(60, 60, "cloud", "Internet");
  if (station === 0) {
    svg += cable(90, 60, 170, 60, "lab-ink") + device(200, 60, "firewall", "Firewall") + cable(220, 60, 300, 60, "lab-ink");
    svg += device(330, 40, "server", "Webserver") + device(440, 90, "pc", "Verwaltung");
    svg += cable(330, 60, 440, 90, "lab-thin");
    const regeln = [["erlaube alles", "lab-fill-b"], ["erlaube 443 → Webserver, sonst verbiete", "lab-fill-ok"], ["verbiete alles", "lab-fill-b"]][choice];
    svg += rect(110, 110, 300, 30, regeln[1], 'rx="6"') + text(260, 130, `Regel: ${regeln[0]}`, "lab-text-small", "middle");
  } else if (station === 1) {
    const rollen = [["alle: Administrator", "lab-fill-b"], ["Schüler: Kursordner · Lehrkräfte: Noten · Admin: System", "lab-fill-ok"], ["ein gemeinsames Konto für alle", "lab-fill-b"]][choice];
    svg = ["Schülerin", "Lehrkraft", "Admin"].map((r, i) => node(16 + i * 168, 20, 150, 44, r, "lab-fill-a")).join("");
    svg += rect(16, 84, 488, 34, rollen[1], 'rx="6"') + text(260, 106, rollen[0], "lab-text-small", "middle");
  } else {
    svg += cable(90, 60, 170, 60, "lab-ink") + device(200, 60, "router", "Router");
    svg += device(330, 30, "ap", choice === 2 ? "WLAN offen" : "Gast-WLAN", choice === 1 ? "lab-fill-ok" : "lab-fill-b");
    svg += device(440, 90, "pc", "Buchhaltung");
    svg += cable(215, 60, 330, 30, "lab-ink");
    svg += cable(215, 60, 440, 90, choice === 1 ? "lab-thin" : "lab-bad-stroke");
    svg += text(260, 140, ["Gäste im selben Netz wie die Buchhaltung", "Gäste nur ins Internet, eigenes Netz", "Jeder in Funkreichweite im Firmennetz"][choice], "lab-text-small", "middle");
  }
  return svg;
}

export const netzsicherheit = topic({
  id: "netzsicherheit",
  title: "Schutzmaßnahmen in Netzwerken",
  subtitle: "Firewall, Proxy, statische IP und Rollenvergabe bewerten",
  why: "Jedes Netz mit Internetanschluss wird angegriffen. Gute Schutzmaßnahmen sind wirksam und trotzdem im Alltag umsetzbar.",
  workshop: "Werkstatt: Ein Firmennetz absichern",
  paragraphs: [
    "Netze brauchen Schutz, weil Angreifer Daten stehlen, verschlüsseln (Ransomware) oder Dienste lahmlegen wollen, und weil Fehler im Inneren genauso schaden. Schutzmaßnahmen bewertet man nach <strong>Wirksamkeit</strong> (Wie viel Risiko verringern sie?) und <strong>Umsetzbarkeit</strong> (Kosten, Aufwand, Bedienbarkeit).",
    "Eine <strong>Firewall</strong> prüft den Datenverkehr zwischen Netzen nach Regeln, etwa nach Absender, Ziel und Port. Sicher ist der Grundsatz „alles verbieten, was nicht ausdrücklich erlaubt ist“. Ein <strong>Proxy</strong> stellt als Stellvertreter Verbindungen ins Internet her: Er kann Inhalte filtern, zwischenspeichern und verbirgt die internen Adressen. <strong>Statische IP-Adressen</strong> für Server und Drucker machen Firewall-Regeln eindeutig.",
    "Die <strong>Rollenvergabe</strong> regelt, wer was darf: Benutzer werden Gruppen wie „Schüler“, „Lehrkraft“ oder „Administrator“ zugeordnet, und jede Rolle bekommt nur die Rechte, die sie braucht (Prinzip der minimalen Rechte). Weitere Maßnahmen: getrenntes Gastnetz, WLAN-Verschlüsselung mit WPA3 oder WPA2, regelmäßige Updates und Datensicherungen, die vom Netz getrennt aufbewahrt werden.",
  ],
  example:
    "<p>Ein Betrieb mit Webserver: Die Firewall erlaubt aus dem Internet nur HTTPS (Port 443) zum Webserver, alles andere wird verworfen. Die Verwaltungs-PCs dürfen über den Proxy ins Internet. Auszubildende erhalten die Rolle „Mitarbeiter“ ohne Zugriff auf die Lohnbuchhaltung.</p>",
  rule:
    "Firewall: nur ausdrücklich Erlaubtes durchlassen. Proxy: Stellvertreter, der filtert und interne Adressen verbirgt. Rollen: jedem nur die nötigen Rechte. Maßnahmen bewertet man nach Wirksamkeit und Umsetzbarkeit.",
  terms: [
    ["Firewall", "prüft Datenverkehr nach Regeln (Absender, Ziel, Port) und lässt nur Erlaubtes durch."],
    ["Proxy", "Stellvertreter für Verbindungen ins Internet; filtert und verbirgt interne Adressen."],
    ["Prinzip der minimalen Rechte", "Jede Rolle bekommt nur die Rechte, die sie für ihre Aufgabe braucht."],
  ],
  quiz: [
    "Welche Grundregel macht eine Firewall am sichersten?",
    "Alles verbieten, was nicht ausdrücklich erlaubt ist.",
    "Alles erlauben, was nicht ausdrücklich verboten ist.",
    "Nur nachts filtern.",
    "Unbekannter Verkehr wird so automatisch abgewiesen; vergessene Verbote öffnen keine Lücke.",
  ],
  stations: [
    {
      goal: "Mache den Webserver aus dem Internet erreichbar, ohne die Verwaltungs-PCs zu öffnen.",
      options: ["Regel: alles erlauben", "Regel: nur Port 443 zum Webserver erlauben, sonst verbieten", "Regel: alles verbieten"],
      outcomes: [
        "Unwirksam: Jeder Dienst der Verwaltungs-PCs ist aus dem Internet erreichbar.",
        "Wirksam und umsetzbar: Kunden erreichen die Website, sonst nichts.",
        "Sicher, aber nicht umsetzbar: Die Website ist nicht mehr erreichbar.",
      ],
      success: 1,
      draw: (choice) => netz(choice, 0) + verdict(170, ["Zu offen.", "Gezielt geöffnet.", "Zu geschlossen."][choice], choice === 1),
    },
    {
      goal: "Vergib im Schulnetz Rechte so, dass niemand mehr darf als nötig.",
      options: ["Alle bekommen Administratorrechte", "Rollen mit minimalen Rechten", "Ein gemeinsames Konto für alle"],
      outcomes: [
        "Jeder kann Software installieren und Einstellungen ändern; Schadsoftware hat leichtes Spiel.",
        "Wirksam: Schäden bleiben auf die Rechte einer Rolle begrenzt.",
        "Niemand ist verantwortlich, und jeder sieht alles.",
      ],
      success: 1,
      draw: (choice) => netz(choice, 1) + verdict(140, ["Zu viele Rechte.", "Minimale Rechte je Rolle.", "Keine Zuordnung."][choice], choice === 1),
    },
    {
      goal: "Biete Kunden im Wartebereich WLAN an, ohne das Firmennetz zu gefährden.",
      options: ["Gäste ins Firmen-WLAN", "Getrenntes Gastnetz mit Zugang nur zum Internet", "Offenes WLAN ohne Passwort im Firmennetz"],
      outcomes: [
        "Gäste erreichen die Buchhaltung im selben Netz.",
        "Wirksam: Das Gastnetz ist vom Firmennetz getrennt.",
        "Jeder in Funkreichweite ist im Firmennetz.",
      ],
      success: 1,
      draw: (choice) => netz(choice, 2) + verdict(170, ["Firmennetz offen für Gäste.", "Getrennt und trotzdem nützlich.", "Völlig ungeschützt."][choice], choice === 1),
    },
  ],
  guided: [
    ["Was prüft eine Firewall?", "den Datenverkehr nach Regeln wie Absender, Ziel und Port", "die Rechtschreibung in E-Mails", "die Temperatur des Servers", "Die Firewall filtert Verbindungen zwischen Netzen.", "Wo steht sie im Netz?"],
    ["Was macht ein Proxy?", "Er stellt als Stellvertreter Verbindungen ins Internet her.", "Er vergibt IP-Adressen.", "Er verbindet Geräte über WLAN.", "Interne Rechner sprechen über den Proxy mit dem Internet.", "Wer handelt stellvertretend?"],
    ["Was bedeutet das Prinzip der minimalen Rechte?", "Jeder bekommt nur die Rechte, die er braucht.", "Jeder bekommt möglichst wenige Dateien.", "Nur der Chef hat Rechte.", "Weniger Rechte bedeuten weniger möglichen Schaden.", "Wie viel darf eine Rolle?"],
    ["Warum gehören Datensicherungen getrennt vom Netz aufbewahrt?", "damit Ransomware sie nicht mitverschlüsseln kann", "damit sie schneller kopiert werden", "weil das Netz sonst zu voll wird", "Eine erreichbare Sicherung kann mit angegriffen werden.", "Was greift Ransomware an?"],
  ],
  transfer: [
    ["Eine Schule will verhindern, dass Schüler im Unterricht Spieleseiten aufrufen. Welche Maßnahme passt am besten?", "Proxy mit Inhaltsfilter", "statische IP für alle Schülerrechner", "Firewall-Regel „alles verbieten“", "Der Proxy kann gezielt Inhalte filtern, ohne das Internet ganz zu sperren.", "Gezielt filtern statt alles sperren."],
    ["Ein Mitarbeiter verlässt die Firma. Was ist bei der Rollenvergabe sofort zu tun?", "sein Konto sperren und seine Rechte entziehen", "sein Passwort an den Nachfolger weitergeben", "nichts, das Konto läuft automatisch aus", "Nicht mehr benötigte Rechte sind ein Risiko.", "Wer braucht das Konto noch?"],
    ["Vergleiche: (A) tägliche Schulung aller Mitarbeitenden zu Phishing, (B) zentrale Updates und eine Firewall. Welche Aussage ist begründet?", "Beide verringern das Risiko; B ist technisch einfacher umzusetzen, A wirkt gegen Täuschung, die Technik nicht erkennt.", "Nur A ist wirksam.", "Nur B ist wirksam.", "Maßnahmen ergänzen sich; bewerte Wirksamkeit und Umsetzbarkeit.", "Gegen welche Angriffe hilft jede Maßnahme?"],
    ["Warum erleichtert eine statische IP-Adresse des Webservers die Firewall-Konfiguration?", "Die Regel kann sich auf genau eine feste Zieladresse beziehen.", "Statische Adressen verschlüsseln den Verkehr.", "Ohne statische IP gibt es keine Firewall.", "Feste Adressen ändern sich nicht; Regeln bleiben gültig.", "Was passiert mit einer Regel, wenn sich die Adresse ändert?"],
  ],
});
