import { topic } from "./topic";
import { badge, lines, table, tableHeight, wrapLines } from "../lab/draw";
import { arrow, line, polygon, rect, text } from "../lab/svg";

/*
 * Lernbereich „Entwicklung relationaler Datenbanken“ (W LB 1, T LB 2): from a
 * flat list with anomalies to an ER model, its tables and the normal forms.
 * One shop scenario runs through the module: Kunde, Bestellung, Artikel.
 */

const LISTE_KOPF = ["BNr", "KNr", "Name", "Ort", "Artikel"];
const LISTE = [
  ["101", "K1", "Huber", "Augsburg", "Maus"],
  ["102", "K2", "Kaya", "Ingolstadt", "Headset"],
  ["103", "K1", "Huber", "Augsburg", "Tastatur"],
  ["104", "K3", "Weiß", "Regensburg", "Monitor"],
];

const W5 = [40, 40, 62, 84, 74];

function note(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

function liste(rows: string[][], style: Parameters<typeof table>[5] = {}): string {
  return table(16, 10, "Bestellliste (eine Tabelle)", LISTE_KOPF, rows, { widths: W5, ...style });
}

function getrennt(kunden: string[][], bestellungen: string[][], mark: Array<[number, number]> = []): string {
  return (
    table(16, 10, "Kunde", ["KNr", "Name", "Ort"], kunden, { widths: [40, 62, 84], keys: [0], mark }) +
    table(232, 10, "Bestellung", ["BNr", "KNr", "Artikel"], bestellungen, { widths: [44, 44, 84], keys: [0], foreign: [1] }) +
    arrow(232, 58, 204, 58, "lab-axis", 1.4)
  );
}

const KUNDEN = [["K1", "Huber", "Augsburg"], ["K2", "Kaya", "Ingolstadt"], ["K3", "Weiß", "Regensburg"]];
const BESTELLUNGEN = [["101", "K1", "Maus"], ["102", "K2", "Headset"], ["103", "K1", "Tastatur"], ["104", "K3", "Monitor"]];

export const anomalien = topic({
  id: "anomalien",
  title: "Von der Liste zur Datenbank",
  subtitle: "Redundanz, Inkonsistenz, Anomalien und die drei Ebenen",
  why: "Wer versteht, warum eine einzige große Liste Fehler erzeugt, entwirft Datenbanken, die beim Einfügen, Ändern und Löschen verlässlich bleiben.",
  workshop: "Werkstatt: Bestellliste oder getrennte Tabellen",
  paragraphs: [
    "Viele Betriebe starten mit einer Liste in der Tabellenkalkulation: Jede Bestellung ist eine Zeile, und in jeder Zeile stehen auch Name und Ort der Kundin oder des Kunden. Bestellt jemand fünfmal, steht seine Adresse fünfmal da. Mehrfach gespeicherte gleiche Daten heißen <strong>Redundanz</strong>.",
    "Redundanz führt zu <strong>Anomalien</strong>. Eine <strong>Einfügeanomalie</strong> liegt vor, wenn sich eine Tatsache nicht speichern lässt, ohne eine andere zu erfinden: Ein neuer Kunde ohne Bestellung passt nicht in die Liste, weil die Bestellnummer jede Zeile kennzeichnet. Eine <strong>Änderungsanomalie</strong> entsteht, wenn eine Änderung an vielen Stellen nötig ist: Wird eine Zeile vergessen, widersprechen sich die Daten. Dieser Widerspruch heißt <strong>Inkonsistenz</strong>. Eine <strong>Löschanomalie</strong> liegt vor, wenn mit einer Zeile ungewollt weitere Tatsachen verschwinden: Mit der einzigen Bestellung geht die Adresse verloren.",
    "Eine <strong>relationale Datenbank</strong> verteilt die Daten auf mehrere Tabellen, die über Schlüssel verbunden sind: Jede Tatsache steht nur einmal. Ein Datenbankmanagementsystem (DBMS) verwaltet sie und bietet verschiedenen Benutzergruppen passende Sichten an.",
    "Die klassische <strong>Drei-Ebenen-Architektur</strong> (ANSI-SPARC) trennt drei Ebenen: Die <strong>externe Ebene</strong> zeigt jeder Benutzergruppe ihre Sicht, etwa dem Lager Artikel und Bestände, der Buchhaltung Rechnungen. Die <strong>konzeptionelle Ebene</strong> beschreibt das logische Gesamtschema mit allen Tabellen und Beziehungen. Die <strong>interne Ebene</strong> legt fest, wie die Daten physisch gespeichert werden, etwa in Dateien mit Indizes. Weil die Ebenen getrennt sind, kann man die Speicherung ändern, ohne die Anwendungen der Benutzer umzuschreiben (Datenunabhängigkeit).",
  ],
  example:
    "<p>In der Bestellliste steht Huber aus Augsburg in den Bestellungen 101 und 103. Zieht er nach Ulm und wird nur Zeile 101 geändert, steht er einmal mit Ulm und einmal mit Augsburg da: eine Inkonsistenz. Getrennt in <code>Kunde(KNr, Name, Ort)</code> und <code>Bestellung(BNr, KNr, Artikel)</code> steht der Ort nur einmal; die Bestellungen verweisen über <code>K1</code> darauf.</p>",
  rule:
    "Jede Tatsache gehört genau einmal in die Datenbank. Redundanz verursacht Einfüge-, Änderungs- und Löschanomalien; die Drei-Ebenen-Architektur trennt Benutzersichten, logisches Gesamtschema und physische Speicherung.",
  terms: [
    ["Redundanz", "Dieselbe Information ist mehrfach gespeichert."],
    ["Inkonsistenz", "Gespeicherte Daten widersprechen sich, z. B. zwei verschiedene Orte für denselben Kunden."],
    ["Externe, konzeptionelle, interne Ebene", "Sicht einer Benutzergruppe · logisches Gesamtschema · physische Speicherung."],
  ],
  quiz: [
    "Frau Kaya zieht um. In der Bestellliste wird ihre Adresse in einer von drei Zeilen nicht geändert. Was ist entstanden?",
    "eine Inkonsistenz als Folge einer Änderungsanomalie",
    "eine Einfügeanomalie, weil eine Bestellnummer fehlt",
    "eine Löschanomalie, weil eine Zeile verloren geht",
    "Die Adresse stand dreimal in der Liste (Redundanz). Die Änderung war an drei Stellen nötig; weil eine vergessen wurde, widersprechen sich jetzt die Daten.",
  ],
  stations: [
    {
      goal: "Erfasse den neuen Kunden Lenz aus Ulm, der noch nichts bestellt hat.",
      options: ["Zeile ohne Bestellnummer in die Liste", "Kunde in eine eigene Tabelle Kunde", "Lenz erst bei seiner ersten Bestellung eintragen"],
      outcomes: [
        "Einfügeanomalie: Die Bestellnummer kennzeichnet jede Zeile und darf nicht leer sein. Die Zeile wird abgelehnt.",
        "Lenz steht als K4 in der Tabelle Kunde, ganz ohne Bestellung.",
        "Bis zur ersten Bestellung fehlt Lenz in den Daten; die Adresse muss irgendwo anders notiert werden.",
      ],
      success: 1,
      draw: (choice) =>
        choice === 1
          ? getrennt([...KUNDEN, ["K4", "Lenz", "Ulm"]], BESTELLUNGEN, [[3, 0], [3, 1], [3, 2]]) + note(210, "Eine Tatsache (neuer Kunde) braucht keine zweite (Bestellung).", true)
          : liste(choice === 0 ? [...LISTE, ["?", "K4", "Lenz", "Ulm", "?"]] : LISTE, choice === 0 ? { bad: [[4, 0], [4, 4]] } : {}) +
            note(150, choice === 0 ? "Einfügeanomalie: Ohne Bestellung gibt es keine gültige Zeile." : "Lenz fehlt in den Daten, bis er bestellt.", false),
    },
    {
      goal: "Ändere den Ort von Huber auf Ulm, sodass keine Inkonsistenz entstehen kann.",
      options: ["Nur Zeile 101 ändern", "Alle Huber-Zeilen der Liste ändern", "Den Ort einmal in der Tabelle Kunde ändern"],
      outcomes: [
        "Inkonsistenz: Huber wohnt in Zeile 101 in Ulm, in Zeile 103 in Augsburg.",
        "Im Moment stimmt es, aber jede neue Bestellung erhöht die Zahl der Stellen, die man nicht vergessen darf.",
        "Eine einzige Änderung; beide Bestellungen verweisen über K1 auf den neuen Ort.",
      ],
      success: 2,
      draw: (choice) => {
        if (choice === 2) {
          return getrennt([["K1", "Huber", "Ulm"], KUNDEN[1], KUNDEN[2]], BESTELLUNGEN, [[0, 2]]) + note(210, "Der Ort steht nur einmal. Redundanz und Änderungsanomalie sind beseitigt.", true);
        }
        const rows = LISTE.map((row) => [...row]);
        rows[0][3] = "Ulm";
        if (choice === 1) rows[2][3] = "Ulm";
        return liste(rows, choice === 0 ? { bad: [[0, 3], [2, 3]] } : { mark: [[0, 3], [2, 3]] }) +
          note(150, choice === 0 ? "Inkonsistenz: zwei Orte für K1." : "Zwei Änderungen nötig; die Redundanz bleibt.", false);
      },
    },
    {
      goal: "Storniere die einzige Bestellung von Kaya, ohne ihre Adresse zu verlieren.",
      options: ["Zeile 102 aus der Liste löschen", "Bestellung 102 in der Tabelle Bestellung löschen", "Artikel in Zeile 102 leeren"],
      outcomes: [
        "Löschanomalie: Mit Zeile 102 verschwinden auch Name und Ort von Kaya.",
        "Kaya bleibt als K2 in der Tabelle Kunde, nur die Bestellung ist weg.",
        "Eine Bestellung ohne Artikel bleibt stehen; die Liste enthält jetzt einen unvollständigen Datensatz.",
      ],
      success: 1,
      draw: (choice) =>
        choice === 1
          ? getrennt(KUNDEN, BESTELLUNGEN.filter((row) => row[0] !== "102")) + note(210, "Die Kundendaten bleiben erhalten.", true)
          : choice === 0
            ? liste(LISTE.filter((row) => row[0] !== "102")) + note(130, "Löschanomalie: Kaya ist aus den Daten verschwunden.", false)
            : liste(LISTE.map((row) => (row[0] === "102" ? [...row.slice(0, 4), ""] : row)), { bad: [[1, 4]] }) + note(150, "Unvollständiger Datensatz statt sauberer Stornierung.", false),
    },
  ],
  guided: [
    ["In einer Liste steht die Telefonnummer eines Lieferanten in 40 Zeilen. Wie heißt das?", "Redundanz", "Integrität", "Normalform", "Dieselbe Information ist mehrfach gespeichert.", "Wie oft steht dieselbe Nummer da?"],
    ["Ein neuer Artikel kann erst gespeichert werden, wenn ihn jemand bestellt hat. Welche Anomalie ist das?", "Einfügeanomalie", "Löschanomalie", "Änderungsanomalie", "Die neue Tatsache (Artikel) lässt sich nicht ohne eine zweite (Bestellung) speichern.", "Was soll hier neu hinein?"],
    ["Welche Ebene der Drei-Ebenen-Architektur beschreibt alle Tabellen und Beziehungen der Datenbank?", "die konzeptionelle Ebene", "die externe Ebene", "die interne Ebene", "Die konzeptionelle Ebene ist das logische Gesamtschema.", "Gesucht ist das Gesamtbild, nicht eine Sicht."],
    ["Mit der letzten Buchung eines Kurses verschwindet auch der Name der Kursleiterin. Welche Anomalie ist das?", "Löschanomalie", "Einfügeanomalie", "Redundanz ohne Anomalie", "Beim Löschen geht ungewollt eine weitere Tatsache verloren.", "Was passiert beim Löschen?"],
  ],
  transfer: [
    ["Die Personalabteilung soll Gehälter sehen, das Lager nicht. Auf welcher Ebene legt man das fest?", "auf der externen Ebene durch eigene Sichten", "auf der internen Ebene durch andere Dateien", "auf der konzeptionellen Ebene durch eine zweite Datenbank", "Externe Sichten zeigen jeder Benutzergruppe nur ihren Ausschnitt.", "Es geht um die Sicht einer Benutzergruppe."],
    ["Ein Verein führt eine Liste mit Mitglied, Adresse und Sportart; manche Mitglieder haben drei Sportarten. Welche Folge ist am wahrscheinlichsten?", "Änderungsanomalien beim Umzug eines Mitglieds", "keine, weil Listen immer konsistent sind", "eine Löschanomalie beim Einfügen einer Sportart", "Die Adresse steht pro Sportart einmal; ein Umzug verlangt mehrere Änderungen.", "Wie oft steht die Adresse eines Mitglieds mit drei Sportarten da?"],
    ["Ein Betrieb wechselt den Datenbankserver und speichert die Tabellen in neuen Dateien. Warum müssen die Formulare nicht geändert werden?", "Die Ebenen sind getrennt (physische Datenunabhängigkeit).", "Formulare speichern ihre Daten selbst.", "Die externe Ebene ist dasselbe wie die interne.", "Änderungen der internen Ebene wirken nicht auf die externen Sichten.", "Welche Ebene hat sich geändert?"],
    ["In einer Kundenliste steht für denselben Kunden einmal „Hauptstr. 4“, einmal „Hauptstr. 14“. Wie heißt dieser Zustand?", "Inkonsistenz", "Redundanzfreiheit", "referentielle Integrität", "Gespeicherte Daten widersprechen sich.", "Passen die beiden Angaben zusammen?"],
  ],
});

// ─── ER-Modell ───────────────────────────────────────────────────────────

function entity(x: number, y: number, name: string, tone = "lab-fill-a"): string {
  return rect(x, y, 110, 34, tone, 'rx="3"') + text(x + 55, y + 22, name, "lab-text-small lab-text-strong", "middle");
}

function diamond(cx: number, cy: number, name: string, tone = "lab-fill-c"): string {
  return polygon([{ x: cx, y: cy - 22 }, { x: cx + 52, y: cy }, { x: cx, y: cy + 22 }, { x: cx - 52, y: cy }], tone) +
    text(cx, cy + 4, name, "lab-text-small", "middle");
}

function attribute(cx: number, cy: number, name: string, key = false, tone = "lab-plot-bg"): string {
  const w = Math.max(44, name.length * 7 + 14);
  return `<ellipse cx="${cx}" cy="${cy}" rx="${w / 2}" ry="13" class="${tone} lab-cell" />` +
    text(cx, cy + 4, name, "lab-text-small", "middle") +
    (key ? line(cx - name.length * 3.2, cy + 7, cx + name.length * 3.2, cy + 7, "lab-ink") : "");
}

function er(left: string, rel: string, right: string, c1: string, c2: string, ok: boolean, extra = ""): string {
  return (
    line(126, 80, 208, 80, "lab-ink") + line(312, 80, 394, 80, "lab-ink") +
    entity(16, 63, left) + diamond(260, 80, rel) + entity(394, 63, right) +
    text(140, 72, c1, `lab-text-small lab-text-strong ${ok ? "lab-text-ok" : "lab-text-bad"}`) +
    text(380, 72, c2, `lab-text-small lab-text-strong ${ok ? "lab-text-ok" : "lab-text-bad"}`, "end") +
    extra
  );
}

export const erModell = topic({
  id: "er-modell",
  title: "Daten modellieren mit dem ER-Diagramm",
  subtitle: "Entwicklungsschritte, Entitäten, Beziehungen, Kardinalitäten",
  why: "Das semantische Modell ist der Bauplan der Datenbank: Was hier fehlt oder falsch verbunden ist, wird später teuer.",
  workshop: "Werkstatt: ER-Diagramm für den Online-Shop",
  paragraphs: [
    "Eine Datenbank entsteht in <strong>Entwicklungsschritten</strong>: Zuerst wird die <strong>Anforderungsbeschreibung</strong> analysiert, oft mit einer Skizze des vorhandenen Datenbestands. Daraus entsteht das <strong>semantische Modell</strong> (Entity-Relationship-Modell), dann das <strong>relationale Modell</strong> mit Tabellen. Es wird normalisiert, in einer Datenbanksoftware implementiert und mit Testdaten geprüft.",
    "Im <strong>ER-Diagramm</strong> steht ein <strong>Entitätstyp</strong> als Rechteck: eine Gruppe gleichartiger Objekte wie Kunde oder Artikel. Seine <strong>Attribute</strong> stehen in Ellipsen; das <strong>Schlüsselattribut</strong>, das jedes Objekt eindeutig kennzeichnet, wird unterstrichen. Ein <strong>Beziehungstyp</strong> steht als Raute zwischen den Entitätstypen.",
    "Die <strong>Kardinalität</strong> gibt an, mit wie vielen Objekten der anderen Seite ein Objekt höchstens verbunden ist. Bei <strong>1:1</strong> gehört zu einem Objekt höchstens eines (Mitarbeiter – Dienstwagen), bei <strong>1:n</strong> gehören zu einem Objekt viele, aber zu jedem dieser vielen nur eines (Kunde – Bestellung), bei <strong>n:m</strong> sind auf beiden Seiten viele möglich (Bestellung – Artikel). Man prüft jede Richtung einzeln: „Ein Kunde erteilt wie viele Bestellungen? Eine Bestellung stammt von wie vielen Kunden?“",
    "Ein Attribut, das erst durch die Verbindung zweier Objekte Sinn ergibt, gehört an den Beziehungstyp: Die bestellte <code>Menge</code> hängt von der Bestellung und vom Artikel ab, also an „enthält“.",
  ],
  example:
    "<p>Anforderung: „Kunden erteilen Bestellungen. Eine Bestellung enthält mehrere Artikel in einer bestimmten Menge; jeder Artikel kann in vielen Bestellungen vorkommen.“ Modell: <code>Kunde 1 — erteilt — n Bestellung</code> und <code>Bestellung n — enthält — m Artikel</code> mit dem Attribut <code>Menge</code> an „enthält“. Schlüssel: KNr, BNr, ANr.</p>",
  rule:
    "Entitätstypen sind Rechtecke, Beziehungstypen Rauten, Attribute Ellipsen; der Schlüssel wird unterstrichen. Die Kardinalität (1:1, 1:n, n:m) prüft man in beiden Richtungen.",
  terms: [
    ["Entitätstyp", "Gruppe gleichartiger Objekte mit denselben Attributen, z. B. Kunde."],
    ["Kardinalität", "Höchstzahl der verbundenen Objekte je Seite: 1:1, 1:n oder n:m."],
    ["Entwicklungsschritte", "Anforderungsanalyse · semantisches Modell · relationales Modell · Normalisierung · Implementierung · Test."],
  ],
  quiz: [
    "Ein Kurs hat viele Teilnehmende, und jede Person kann viele Kurse belegen. Welche Kardinalität hat „belegt“?",
    "n:m",
    "1:n",
    "1:1",
    "In beiden Richtungen sind viele möglich: ein Kurs – viele Personen, eine Person – viele Kurse.",
  ],
  stations: [
    {
      goal: "Wähle die Kardinalität zwischen Kunde und Bestellung.",
      options: ["1:1", "1:n", "n:m"],
      outcomes: [
        "Zu eng: Ein Kunde dürfte nur eine einzige Bestellung erteilen.",
        "Richtig: Ein Kunde erteilt viele Bestellungen, jede Bestellung stammt von genau einem Kunden.",
        "Zu weit: Eine Bestellung hätte mehrere Kunden; wer bezahlt dann?",
      ],
      success: 1,
      draw: (choice) => er("Kunde", "erteilt", "Bestellung", ["1", "1", "n"][choice], ["1", "n", "m"][choice], choice === 1,
        attribute(50, 150, "KNr", true) + attribute(120, 190, "Name") + line(50, 137, 60, 97, "lab-ink") + line(110, 177, 80, 97, "lab-ink") +
        attribute(420, 150, "BNr", true) + attribute(480, 190, "Datum") + line(425, 137, 435, 97, "lab-ink") + line(470, 177, 470, 97, "lab-ink")),
    },
    {
      goal: "Wähle die Kardinalität zwischen Bestellung und Artikel.",
      options: ["1:1", "1:n", "n:m"],
      outcomes: [
        "Zu eng: Jede Bestellung hätte nur einen Artikel, und jeder Artikel ließe sich nur einmal verkaufen.",
        "Zu eng: Ein Artikel könnte nur in einer einzigen Bestellung vorkommen.",
        "Richtig: Eine Bestellung enthält viele Artikel, ein Artikel kommt in vielen Bestellungen vor.",
      ],
      success: 2,
      draw: (choice) => er("Bestellung", "enthält", "Artikel", ["1", "1", "n"][choice], ["1", "n", "m"][choice], choice === 2,
        attribute(420, 150, "ANr", true) + attribute(470, 190, "Preis") + line(425, 137, 435, 97, "lab-ink") + line(465, 177, 470, 97, "lab-ink")),
    },
    {
      goal: "Ordne das Attribut Menge richtig zu.",
      options: ["an den Entitätstyp Artikel", "an den Entitätstyp Bestellung", "an den Beziehungstyp enthält"],
      outcomes: [
        "Falsch: Dann hätte ein Artikel eine einzige Menge, egal in welcher Bestellung.",
        "Falsch: Dann hätte eine Bestellung eine Menge für alle Artikel zusammen.",
        "Richtig: Die Menge gilt für genau ein Paar aus Bestellung und Artikel.",
      ],
      success: 2,
      draw: (choice) => {
        const spots = [[450, 170], [70, 170], [260, 150]];
        const [cx, cy] = spots[choice];
        const anchor = [[449, 97], [71, 97], [260, 102]][choice];
        return er("Bestellung", "enthält", "Artikel", "n", "m", true,
          attribute(cx, cy, "Menge", false, choice === 2 ? "lab-fill-ok" : "lab-fill-b") + line(cx, cy - 13, anchor[0], anchor[1], "lab-ink") +
          lines(16, 225, wrapLines(choice === 2 ? "Menge gehört zum Paar (Bestellung, Artikel)." : "Die Menge hängt von beiden Seiten ab.", 70)));
      },
    },
  ],
  guided: [
    ["Wie stellt man im ER-Diagramm einen Entitätstyp dar?", "als Rechteck", "als Raute", "als Ellipse", "Rechteck = Entitätstyp, Raute = Beziehungstyp, Ellipse = Attribut.", "Denke an die drei Grundformen."],
    ["Ein Mitarbeiter fährt höchstens einen Dienstwagen, ein Dienstwagen gehört höchstens einem Mitarbeiter. Kardinalität?", "1:1", "1:n", "n:m", "In beiden Richtungen höchstens eins.", "Prüfe beide Richtungen."],
    ["Welcher Schritt kommt nach der Analyse der Anforderungsbeschreibung?", "das semantische Modell (ER-Diagramm) erstellen", "die Tabellen in der Datenbanksoftware anlegen", "Abfragen schreiben", "Erst modellieren, dann umsetzen.", "Ordne: Analyse, Modell, Tabellen, Implementierung."],
    ["Eine Abteilung hat viele Mitarbeitende, jede Person arbeitet in genau einer Abteilung. Kardinalität?", "1:n", "n:m", "1:1", "Eine Abteilung – viele Personen, eine Person – eine Abteilung.", "Wie viele Abteilungen hat eine Person?"],
  ],
  transfer: [
    ["Eine Arztpraxis vergibt Termine: Ein Patient hat viele Termine, eine Ärztin hat viele Termine, jeder Termin gehört zu einem Patienten und einer Ärztin. Wo steht die Uhrzeit des Termins?", "an der Beziehung zwischen Patient und Ärztin (oder als eigener Entitätstyp Termin)", "beim Patienten", "bei der Ärztin", "Die Uhrzeit gehört zu genau einem Paar aus Patient und Ärztin.", "Von welchen Objekten hängt die Uhrzeit ab?"],
    ["Eine Bibliothek: Ein Buch kann mehrfach als Exemplar vorhanden sein, jedes Exemplar gehört zu genau einem Buch. Kardinalität Buch – Exemplar?", "1:n", "n:m", "1:1", "Ein Buch – viele Exemplare, ein Exemplar – ein Buch.", "Wie viele Bücher hat ein Exemplar?"],
    ["Warum skizziert man vor dem ER-Diagramm den vorhandenen Datenbestand?", "um einen Grobüberblick über Daten und Zusammenhänge zu bekommen", "weil die Skizze die Tabellen bereits ersetzt", "damit keine Schlüssel mehr nötig sind", "Die Skizze zeigt, welche Daten anfallen und wie sie zusammenhängen.", "Wozu dient eine Analyse?"],
    ["Ein Lieferant liefert viele Artikel, ein Artikel wird von mehreren Lieferanten zu verschiedenen Preisen geliefert. Wo steht der Einkaufspreis?", "an der Beziehung „liefert“", "beim Artikel", "beim Lieferanten", "Der Preis hängt vom Paar aus Lieferant und Artikel ab.", "Wer bestimmt den Preis: Artikel, Lieferant oder beide?"],
  ],
});

// ─── Relationenmodell und Integrität ─────────────────────────────────────

export const relationenmodell = topic({
  id: "relationenmodell",
  title: "Relationenmodell, Schlüssel und Integrität",
  subtitle: "Abbildungsregeln und Integritätsbedingungen",
  why: "Erst die richtigen Schlüssel und Integritätsbedingungen machen aus Tabellen eine Datenbank, die Fehler von selbst abweist.",
  workshop: "Werkstatt: Tabellen aus dem ER-Diagramm ableiten",
  paragraphs: [
    "Im <strong>relationalen Modell</strong> ist jede Relation eine Tabelle: Spalten sind Attribute, Zeilen sind Datensätze (Tupel). Der <strong>Primärschlüssel</strong> kennzeichnet jeden Datensatz eindeutig. Ein <strong>Fremdschlüssel</strong> ist ein Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist. In der Kurzschreibweise wird der Primärschlüssel unterstrichen und der Fremdschlüssel mit ↑ markiert: <code>Bestellung(<u>BNr</u>, Datum, ↑KNr)</code>.",
    "<strong>Abbildungsregeln</strong>: Jeder Entitätstyp wird eine Tabelle. Bei <strong>1:n</strong> wandert der Primärschlüssel der 1-Seite als Fremdschlüssel in die Tabelle der n-Seite. Bei <strong>n:m</strong> entsteht eine eigene Tabelle (Zwischentabelle) mit beiden Fremdschlüsseln; zusammen bilden sie ihren Primärschlüssel, dazu kommen Attribute der Beziehung. Bei <strong>1:1</strong> nimmt eine der beiden Tabellen den Fremdschlüssel auf.",
    "<strong>Integritätsbedingungen</strong> halten die Daten korrekt: Die <strong>Entitätsintegrität</strong> verlangt einen eindeutigen, nie leeren Primärschlüssel. Die <strong>referentielle Integrität</strong> verlangt, dass jeder Fremdschlüssel auf einen vorhandenen Datensatz zeigt; Löschen eines Kunden mit Bestellungen wird dann verweigert oder (Löschweitergabe) mit seinen Bestellungen ausgeführt. Die <strong>Wertebereichsintegrität</strong> legt Datentyp, Pflichtfelder und Gültigkeitsregeln fest, etwa <code>Menge &gt; 0</code>.",
  ],
  example:
    "<p>Aus dem ER-Modell des Shops entstehen vier Tabellen: <code>Kunde(<u>KNr</u>, Name, Ort)</code>, <code>Bestellung(<u>BNr</u>, Datum, ↑KNr)</code>, <code>Artikel(<u>ANr</u>, Bezeichnung, Preis)</code> und die Zwischentabelle <code>Position(<u>↑BNr, ↑ANr</u>, Menge)</code>. Eine Bestellung mit KNr K9 wird abgewiesen, wenn es keinen Kunden K9 gibt.</p>",
  rule:
    "1:n: Fremdschlüssel auf die n-Seite. n:m: eigene Tabelle mit beiden Fremdschlüsseln als zusammengesetztem Primärschlüssel. Integritätsbedingungen sichern eindeutige Schlüssel, gültige Verweise und erlaubte Werte.",
  terms: [
    ["Primärschlüssel", "Attribut(e), das jeden Datensatz eindeutig kennzeichnet; nie leer."],
    ["Fremdschlüssel", "Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist."],
    ["Referentielle Integrität", "Jeder Fremdschlüsselwert gehört zu einem vorhandenen Datensatz."],
  ],
  quiz: [
    "Kunde 1 — n Bestellung. Wohin kommt der Fremdschlüssel?",
    "KNr als Fremdschlüssel in die Tabelle Bestellung",
    "BNr als Fremdschlüssel in die Tabelle Kunde",
    "in eine neue Zwischentabelle KundeBestellung",
    "Bei 1:n wandert der Primärschlüssel der 1-Seite in die Tabelle der n-Seite; jede Bestellung nennt so ihren einen Kunden.",
  ],
  stations: [
    {
      goal: "Bilde die Beziehung Kunde 1 — n Bestellung auf Tabellen ab.",
      options: ["BNr in die Tabelle Kunde", "KNr in die Tabelle Bestellung", "Zwischentabelle mit KNr und BNr"],
      outcomes: [
        "Falsch: Ein Kunde mit drei Bestellungen bräuchte drei BNr-Werte in einem Feld.",
        "Richtig: Jede Bestellung nennt genau ihren einen Kunden.",
        "Möglich, aber unnötig: Die Zwischentabelle ist nur bei n:m nötig.",
      ],
      success: 1,
      draw: (choice) =>
        choice === 0
          ? table(16, 10, "Kunde", ["KNr", "Name", "BNr"], [["K1", "Huber", "101, 103"], ["K2", "Kaya", "102"]], { widths: [44, 70, 86], keys: [0], foreign: [2], bad: [[0, 2]] }) +
            table(260, 10, "Bestellung", ["BNr", "Datum"], [["101", "2026-02-03"], ["102", "2026-02-05"], ["103", "2026-02-09"]], { widths: [50, 110], keys: [0] }) +
            note(140, "Ein Feld mit mehreren Werten ist nicht atomar.", false)
          : choice === 1
            ? table(16, 10, "Kunde", ["KNr", "Name"], [["K1", "Huber"], ["K2", "Kaya"]], { widths: [50, 100], keys: [0] }) +
              table(220, 10, "Bestellung", ["BNr", "Datum", "KNr"], [["101", "2026-02-03", "K1"], ["102", "2026-02-05", "K2"], ["103", "2026-02-09", "K1"]], { widths: [50, 110, 50], keys: [0], foreign: [2], mark: [[0, 2], [1, 2], [2, 2]] }) +
              arrow(220, 58, 168, 50, "lab-axis", 1.4) + note(140, "Fremdschlüssel KNr auf der n-Seite.", true)
            : table(16, 10, "KundeBestellung", ["KNr", "BNr"], [["K1", "101"], ["K2", "102"], ["K1", "103"]], { widths: [60, 60], keys: [0, 1], foreign: [0, 1] }) +
              note(140, "Funktioniert, kostet aber eine Tabelle und einen Verbund mehr. Bei 1:n genügt ein Fremdschlüssel.", false),
    },
    {
      goal: "Bilde die Beziehung Bestellung n — m Artikel mit dem Attribut Menge ab.",
      options: ["ANr und Menge in die Tabelle Bestellung", "Tabelle Position(↑BNr, ↑ANr, Menge)", "BNr und Menge in die Tabelle Artikel"],
      outcomes: [
        "Falsch: Eine Bestellung mit drei Artikeln bräuchte drei Zeilen mit derselben BNr; BNr wäre kein Schlüssel mehr.",
        "Richtig: Jede Zeile ist ein Paar aus Bestellung und Artikel; BNr und ANr bilden zusammen den Primärschlüssel.",
        "Falsch: Ein Artikel in vielen Bestellungen bräuchte viele BNr-Werte.",
      ],
      success: 1,
      draw: (choice) =>
        choice === 1
          ? table(16, 10, "Position", ["BNr", "ANr", "Menge"], [["101", "A7", "1"], ["101", "A3", "2"], ["103", "A7", "4"]], { widths: [60, 60, 70], keys: [0, 1], foreign: [0, 1] }) +
            note(140, "Zusammengesetzter Primärschlüssel (BNr, ANr) und das Beziehungsattribut Menge.", true)
          : table(16, 10, choice === 0 ? "Bestellung" : "Artikel", choice === 0 ? ["BNr", "ANr", "Menge"] : ["ANr", "BNr", "Menge"],
              choice === 0 ? [["101", "A7", "1"], ["101", "A3", "2"]] : [["A7", "101", "1"], ["A7", "103", "4"]], { widths: [60, 60, 70], keys: [0], bad: [[0, 0], [1, 0]] }) +
            note(120, "Der Primärschlüssel kommt doppelt vor: Entitätsintegrität verletzt.", false),
    },
    {
      goal: "Kunde K1 hat noch Bestellungen. Sorge dafür, dass keine Bestellung ins Leere verweist und keine verloren geht.",
      options: ["K1 ohne Prüfung löschen", "Löschen mit Löschweitergabe", "Referentielle Integrität: Löschen verweigern"],
      outcomes: [
        "Bestellungen 101 und 103 verweisen auf einen Kunden, den es nicht mehr gibt.",
        "Keine verwaisten Verweise, aber die Bestellungen 101 und 103 sind mitgelöscht.",
        "Das DBMS lehnt das Löschen ab, solange Bestellungen auf K1 verweisen.",
      ],
      success: 2,
      draw: (choice) => {
        const kunden = choice === 2 ? [["K1", "Huber"], ["K2", "Kaya"]] : [["K2", "Kaya"]];
        const best = choice === 1 ? [["102", "K2"]] : [["101", "K1"], ["102", "K2"], ["103", "K1"]];
        return table(16, 10, "Kunde", ["KNr", "Name"], kunden, { widths: [50, 100], keys: [0] }) +
          table(250, 10, "Bestellung", ["BNr", "KNr"], best, { widths: [60, 60], keys: [0], foreign: [1], bad: choice === 0 ? [[0, 1], [2, 1]] : [] }) +
          note(tableHeight(3) + 30, ["Verwaiste Fremdschlüssel: Verweis ins Leere.", "Datenverlust: Bestellungen gelöscht.", "Löschen abgelehnt: Die Daten bleiben vollständig und korrekt."][choice], choice === 2);
      },
    },
  ],
  guided: [
    ["Welche Eigenschaft muss ein Primärschlüssel haben?", "Er ist eindeutig und nie leer.", "Er ist immer eine Zahl.", "Er kommt in jeder Tabelle vor.", "Entitätsintegrität: eindeutig und nicht leer; auch Text ist erlaubt.", "Wozu dient ein Schlüssel?"],
    ["Bei einer n:m-Beziehung zwischen Schüler und Kurs entsteht …", "eine Zwischentabelle mit beiden Fremdschlüsseln", "ein Fremdschlüssel in der Tabelle Schüler", "eine einzige gemeinsame Tabelle", "n:m wird über eine eigene Tabelle aufgelöst.", "Wie viele Kurse müsste ein Schülerdatensatz sonst aufnehmen?"],
    ["Eine Bestellung nennt die KNr K9, die es nicht gibt. Welche Integrität ist verletzt?", "referentielle Integrität", "Entitätsintegrität", "Wertebereichsintegrität", "Der Fremdschlüssel zeigt auf keinen vorhandenen Datensatz.", "Worauf verweist der Wert?"],
    ["Die Menge −2 wird eingegeben. Welche Bedingung verhindert das?", "eine Gültigkeitsregel im Wertebereich, z. B. Menge > 0", "ein zweiter Primärschlüssel", "eine Löschweitergabe", "Wertebereichsintegrität legt erlaubte Werte fest.", "Welche Werte sind für eine Menge sinnvoll?"],
  ],
  transfer: [
    ["Ein Schulverwaltungssystem: Lehrkraft 1 — n Klasse (Klassenleitung). Wie sieht die Tabelle Klasse aus?", "Klasse(KlassenNr, Raum, ↑LehrerNr)", "Klasse(KlassenNr, Raum) und Lehrkraft(LehrerNr, ↑KlassenNr)", "Klasse(↑LehrerNr, ↑KlassenNr)", "Der Fremdschlüssel der 1-Seite (Lehrkraft) kommt in die n-Seite (Klasse).", "Wer ist die n-Seite?"],
    ["Warum ist in Position(↑BNr, ↑ANr, Menge) weder BNr noch ANr allein ein passender Primärschlüssel?", "Beide Werte wiederholen sich; erst das Paar ist eindeutig.", "Weil Fremdschlüssel nie Teil eines Schlüssels sein dürfen.", "Weil Menge der Schlüssel ist.", "Eine Bestellung hat mehrere Artikel, ein Artikel mehrere Bestellungen.", "Kommt BNr 101 mehrmals vor?"],
    ["Ein Kunde soll gelöscht werden; seine alten Rechnungen müssen zehn Jahre aufbewahrt werden. Welche Einstellung passt?", "Löschen verweigern, solange Rechnungen auf ihn verweisen", "Löschweitergabe einschalten", "referentielle Integrität ausschalten", "Die Rechnungen dürfen nicht verloren gehen und nicht ins Leere zeigen.", "Was darf auf keinen Fall passieren?"],
    ["Ein Mitarbeiter hat höchstens einen Firmenlaptop, jeder Laptop gehört höchstens einem Mitarbeiter. Wie bildet man ab?", "Fremdschlüssel in einer der beiden Tabellen, mit eindeutigen Werten", "immer eine Zwischentabelle", "beide Tabellen zu einer zusammenlegen ist Pflicht", "Bei 1:1 nimmt eine Tabelle den Fremdschlüssel auf.", "Welche Regel gilt für 1:1?"],
  ],
});

// ─── Normalformen ────────────────────────────────────────────────────────

export const normalformen = topic({
  id: "normalformen",
  title: "Normalformen 1 bis 3",
  subtitle: "Tabellen schrittweise von Redundanz befreien",
  why: "Die Normalformen sind eine Prüfliste: Wer sie abarbeitet, findet Redundanz, bevor sie zu Anomalien führt.",
  workshop: "Werkstatt: Normalisieren in drei Schritten",
  paragraphs: [
    "<strong>Normalisierung</strong> zerlegt Tabellen, bis jede Tatsache nur einmal gespeichert ist. Dazu prüft man die <strong>funktionalen Abhängigkeiten</strong>: Ein Attribut B hängt von A ab (A → B), wenn zu jedem Wert von A genau ein Wert von B gehört, z. B. ANr → Bezeichnung.",
    "<strong>1. Normalform</strong>: Jedes Feld enthält nur einen (atomaren) Wert, und es gibt keine Wiederholungsgruppen wie Artikel1, Artikel2, Artikel3. <strong>2. Normalform</strong>: Die Tabelle ist in 1. NF, und jedes Nichtschlüsselattribut hängt vom <em>ganzen</em> Primärschlüssel ab, nicht nur von einem Teil davon. Das ist nur bei zusammengesetzten Schlüsseln zu prüfen. <strong>3. Normalform</strong>: Die Tabelle ist in 2. NF, und kein Nichtschlüsselattribut hängt von einem anderen Nichtschlüsselattribut ab (keine <strong>transitive Abhängigkeit</strong>).",
    "Jeder Verstoß wird durch Auslagern behoben: Die abhängigen Attribute kommen mit ihrem bestimmenden Attribut in eine eigene Tabelle; in der alten Tabelle bleibt das bestimmende Attribut als Fremdschlüssel stehen.",
  ],
  example:
    "<p><code>Position(<u>BNr, ANr</u>, Menge, Bezeichnung, Preis)</code> verletzt die 2. NF: Bezeichnung und Preis hängen nur von ANr ab. Lösung: <code>Position(<u>↑BNr, ↑ANr</u>, Menge)</code> und <code>Artikel(<u>ANr</u>, Bezeichnung, Preis)</code>. <code>Artikel(<u>ANr</u>, Bezeichnung, KatNr, Kategoriename)</code> verletzt die 3. NF: ANr → KatNr → Kategoriename. Lösung: <code>Kategorie(<u>KatNr</u>, Kategoriename)</code> auslagern.</p>",
  rule:
    "1. NF: atomare Werte, keine Wiederholungsgruppen. 2. NF: zusätzlich hängt jedes Nichtschlüsselattribut vom ganzen Schlüssel ab. 3. NF: zusätzlich keine Abhängigkeit zwischen Nichtschlüsselattributen.",
  terms: [
    ["Funktionale Abhängigkeit", "A → B: Zu jedem Wert von A gehört genau ein Wert von B."],
    ["Teilabhängigkeit", "Ein Attribut hängt nur von einem Teil eines zusammengesetzten Schlüssels ab (verletzt 2. NF)."],
    ["Transitive Abhängigkeit", "Schlüssel → Nichtschlüssel → Nichtschlüssel (verletzt 3. NF)."],
  ],
  quiz: [
    "In Position(BNr, ANr, Menge, Preis) mit Schlüssel (BNr, ANr) hängt Preis nur von ANr ab. Welche Normalform ist verletzt?",
    "die 2. Normalform",
    "die 1. Normalform",
    "die 3. Normalform",
    "Preis hängt nur von einem Teil des zusammengesetzten Schlüssels ab: eine Teilabhängigkeit.",
  ],
  stations: [
    {
      goal: "Bringe die Bestellung mit mehreren Artikeln in die 1. Normalform.",
      options: ["Artikel „Maus, Tastatur“ in einem Feld", "Spalten Artikel1, Artikel2, Artikel3", "Eine Zeile je Artikel der Bestellung"],
      outcomes: [
        "Nicht atomar: Man kann nicht nach „Tastatur“ filtern oder zählen.",
        "Wiederholungsgruppe: Bei vier Artikeln fehlt eine Spalte, bei einem bleiben zwei leer.",
        "1. NF: Jedes Feld enthält einen einzigen Wert.",
      ],
      success: 2,
      draw: (choice) =>
        choice === 0
          ? table(16, 20, "Bestellung", ["BNr", "KNr", "Artikel"], [["101", "K1", "Maus, Tastatur"], ["102", "K2", "Headset"]], { widths: [60, 60, 180], keys: [0], bad: [[0, 2]] }) + note(130, "Ein Feld, zwei Werte.", false)
          : choice === 1
            ? table(16, 20, "Bestellung", ["BNr", "KNr", "Artikel1", "Artikel2", "Artikel3"], [["101", "K1", "Maus", "Tastatur", ""], ["102", "K2", "Headset", "", ""]], { widths: [50, 50, 90, 90, 90], keys: [0], bad: [[0, 4], [1, 3], [1, 4]] }) + note(130, "Wiederholungsgruppe mit leeren Feldern.", false)
            : table(16, 20, "Bestellung", ["BNr", "ANr", "KNr", "Artikel"], [["101", "A7", "K1", "Maus"], ["101", "A3", "K1", "Tastatur"], ["102", "A5", "K2", "Headset"]], { widths: [60, 60, 60, 120], keys: [0, 1], mark: [[0, 3], [1, 3], [2, 3]] }) + note(130, "1. NF erreicht; der Schlüssel ist jetzt (BNr, ANr).", true),
    },
    {
      goal: "Beseitige die Teilabhängigkeit in Position(BNr, ANr, Menge, Bezeichnung, Preis).",
      options: ["Bezeichnung und Preis in Artikel(ANr, …) auslagern", "Menge in Artikel auslagern", "Alles in einer Tabelle lassen"],
      outcomes: [
        "2. NF: Bezeichnung und Preis stehen je Artikel nur einmal.",
        "Falsch: Die Menge hängt vom ganzen Schlüssel ab und gehört in Position.",
        "Teilabhängigkeit bleibt: Der Preis von A7 steht in jeder Bestellung mit A7 erneut.",
      ],
      success: 0,
      draw: (choice) =>
        choice === 0
          ? table(16, 20, "Position", ["BNr", "ANr", "Menge"], [["101", "A7", "1"], ["103", "A7", "4"]], { widths: [50, 50, 60], keys: [0, 1], foreign: [0, 1] }) +
            table(220, 20, "Artikel", ["ANr", "Bezeichnung", "Preis"], [["A7", "Maus", "19,90"], ["A3", "Tastatur", "39,00"]], { widths: [50, 110, 70], keys: [0], mark: [[0, 2], [1, 2]] }) +
            note(130, "Jeder Preis steht genau einmal.", true)
          : table(16, 20, "Position", ["BNr", "ANr", "Menge", "Bezeichnung", "Preis"], [["101", "A7", "1", "Maus", "19,90"], ["103", "A7", "4", "Maus", "19,90"]], { widths: [50, 50, 60, 110, 70], keys: [0, 1], bad: [[0, 3], [0, 4], [1, 3], [1, 4]] }) +
            note(130, choice === 1 ? "Die Menge gehört zum Paar (BNr, ANr) und bleibt in Position." : "Bezeichnung und Preis von A7 stehen doppelt.", false),
    },
    {
      goal: "Beseitige die transitive Abhängigkeit in Artikel(ANr, Bezeichnung, KatNr, Kategoriename).",
      options: ["Bezeichnung auslagern", "Alles in einer Tabelle lassen", "Kategorie(KatNr, Kategoriename) auslagern"],
      outcomes: [
        "Falsch: Die Bezeichnung hängt direkt von ANr ab.",
        "Transitive Abhängigkeit bleibt: Der Kategoriename steht bei jedem Artikel der Kategorie.",
        "3. NF: Kategoriename steht einmal je Kategorie; Artikel behält KatNr als Fremdschlüssel.",
      ],
      success: 2,
      draw: (choice) =>
        choice === 2
          ? table(16, 20, "Artikel", ["ANr", "Bezeichnung", "KatNr"], [["A7", "Maus", "C2"], ["A3", "Tastatur", "C2"], ["A5", "Headset", "C4"]], { widths: [50, 100, 60], keys: [0], foreign: [2] }) +
            table(260, 20, "Kategorie", ["KatNr", "Kategoriename"], [["C2", "Eingabegeräte"], ["C4", "Audio"]], { widths: [60, 140], keys: [0], mark: [[0, 1], [1, 1]] }) +
            note(140, "ANr → KatNr und KatNr → Kategoriename stehen in getrennten Tabellen.", true)
          : table(16, 20, "Artikel", ["ANr", "Bezeichnung", "KatNr", "Kategoriename"], [["A7", "Maus", "C2", "Eingabegeräte"], ["A3", "Tastatur", "C2", "Eingabegeräte"], ["A5", "Headset", "C4", "Audio"]], { widths: [50, 100, 60, 140], keys: [0], bad: [[0, 3], [1, 3]] }) +
            note(140, choice === 0 ? "Die Bezeichnung ist nicht das Problem." : "Kategoriename steht für C2 zweimal.", false),
    },
  ],
  guided: [
    ["Ein Feld „Telefon“ enthält „0821 1234, 0170 5678“. Welche Normalform ist verletzt?", "die 1. Normalform", "die 2. Normalform", "die 3. Normalform", "Das Feld enthält zwei Werte und ist nicht atomar.", "Wie viele Werte stehen im Feld?"],
    ["Mitarbeiter(PNr, Name, AbtNr, Abteilungsname). Welche Normalform ist verletzt?", "die 3. Normalform", "die 1. Normalform", "die 2. Normalform", "PNr → AbtNr → Abteilungsname ist transitiv.", "Hängt Abteilungsname direkt von PNr ab?"],
    ["Wann muss man die 2. Normalform überhaupt prüfen?", "nur bei zusammengesetzten Primärschlüsseln", "bei jeder Tabelle mit Fremdschlüssel", "nur bei Tabellen mit Zahlen", "Teilabhängigkeit gibt es nur, wenn der Schlüssel aus mehreren Attributen besteht.", "Von welchem Teil kann etwas abhängen?"],
    ["Belegung(SchülerNr, KursNr, Note, Kursname): Kursname hängt nur von KursNr ab. Was tust du?", "Kurs(KursNr, Kursname) auslagern", "Note auslagern", "SchülerNr streichen", "Teilabhängigkeit: Kursname mit KursNr in eine eigene Tabelle.", "Welches Attribut hängt nur von einem Schlüsselteil ab?"],
  ],
  transfer: [
    ["Rechnung(RNr, Datum, KNr, Kundenname, Kundenort). Wie lautet die Zerlegung in die 3. NF?", "Rechnung(RNr, Datum, ↑KNr) und Kunde(KNr, Kundenname, Kundenort)", "Rechnung(RNr, Kundenname) und Kunde(KNr, Datum)", "Rechnung bleibt, weil sie schon einen Schlüssel hat", "Kundenname und Kundenort hängen von KNr ab, nicht direkt von RNr.", "Wovon hängt der Kundenname ab?"],
    ["Ein Sportverein speichert Mannschaft(MannschaftNr, Trainername, Spieler1, Spieler2, …). Welcher Schritt zuerst?", "Wiederholungsgruppe auflösen: eine Zeile je Spieler bzw. eigene Tabelle", "Trainername in eine eigene Tabelle", "Primärschlüssel löschen", "Spieler1, Spieler2 ist eine Wiederholungsgruppe: Verstoß gegen die 1. NF.", "Welche Normalform prüft man zuerst?"],
    ["Ausleihe(ExemplarNr, Datum, LeserNr, Titel), Schlüssel (ExemplarNr, Datum). Titel hängt von ExemplarNr ab. Welche Normalform ist verletzt?", "die 2. Normalform", "die 1. Normalform", "keine", "Titel hängt nur von einem Teil des Schlüssels ab.", "Hängt der Titel vom Datum ab?"],
    ["Warum wird nach dem Auslagern ein Fremdschlüssel in der alten Tabelle gebraucht?", "damit die Daten über einen Verbund wieder zusammengeführt werden können", "damit die Tabelle mehr Spalten hat", "weil jede Tabelle zwei Schlüssel braucht", "Über den Fremdschlüssel findet man die ausgelagerten Daten wieder.", "Wie kommen die Daten wieder zusammen?"],
  ],
});
