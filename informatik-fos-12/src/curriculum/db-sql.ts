import { topic } from "./topic";
import { numberField, numeric } from "./helpers";
import { badge, lines, node, table, wrapLines } from "../lab/draw";
import { codePanel, groupLab, joinLab, selectLab } from "../lab/labs-db";
import { ARTIKEL, euro } from "../lab/shop";
import { arrow, rect, text } from "../lab/svg";

/*
 * Lernbereiche „Implementierung und Nutzung relationaler Datenbanken“
 * (W LB 2, T LB 3) and „Datenmanagement in relationalen Datenbanken“
 * (W LB 3, T LB 4): SQL in the shop database, forms and reports.
 */

function note(y: number, content: string, ok: boolean): string {
  return badge(16, y, ok ? "passt" : "Problem", ok) + lines(96, y + 15, wrapLines(content, 64));
}

// ─── Tabellen anlegen und Daten eingeben ─────────────────────────────────

export const sqlTabellen = topic({
  id: "sql-tabellen",
  title: "Tabellen anlegen und Daten eingeben",
  subtitle: "Datentypen, Schlüssel und Beziehungen in der Datenbanksoftware",
  why: "Das beste Modell nützt nichts, solange es nicht mit passenden Datentypen, Schlüsseln und Beziehungen in der Datenbanksoftware steht.",
  workshop: "Werkstatt: Tabellen in der Datenbanksoftware",
  paragraphs: [
    "Eine Datenbanksoftware bietet zwei Wege, Tabellen anzulegen: die <strong>Entwurfsansicht</strong>, in der man Feldnamen, Datentypen, Primärschlüssel und Eigenschaften wie Pflichtfeld oder Gültigkeitsregel einträgt, und die Datendefinitionssprache von <strong>SQL</strong>. Im <strong>Beziehungsfenster</strong> verbindet man Primär- und Fremdschlüssel und schaltet die referentielle Integrität ein. In der <strong>Datenblattansicht</strong> gibt man Daten ein.",
    "Jedes Attribut braucht einen passenden <strong>Datentyp</strong>: <code>INTEGER</code> für ganze Zahlen, <code>DECIMAL(6,2)</code> für Geldbeträge mit zwei Nachkommastellen, <code>VARCHAR(40)</code> für Text bis 40 Zeichen, <code>DATE</code> für ein Datum. Eine Postleitzahl ist Text, denn sie kann mit 0 beginnen und man rechnet nicht mit ihr.",
    "Mit <code>PRIMARY KEY</code>, <code>FOREIGN KEY … REFERENCES …</code>, <code>NOT NULL</code> und <code>CHECK</code> legt man die Integritätsbedingungen fest. Daten kommen mit <code>INSERT INTO … VALUES …</code> in die Tabelle. Weil das DBMS die referentielle Integrität prüft, muss ein Kunde vor seiner ersten Bestellung existieren.",
  ],
  example:
    "<pre><code>CREATE TABLE Bestellung (\n  BNr   INTEGER PRIMARY KEY,\n  Datum DATE NOT NULL,\n  KNr   VARCHAR(5) NOT NULL,\n  FOREIGN KEY (KNr) REFERENCES Kunde(KNr)\n);\nINSERT INTO Kunde VALUES ('K4', 'Lenz', 'Ulm');\nINSERT INTO Bestellung VALUES (106, '2026-03-02', 'K4');</code></pre><p>Die zweite Zeile wäre ohne die erste abgewiesen worden: K4 hätte es noch nicht gegeben.</p>",
  rule:
    "Jedes Attribut bekommt einen passenden Datentyp; Primärschlüssel, Fremdschlüssel, Pflichtfelder und Gültigkeitsregeln legt man beim Anlegen fest. Datensätze, auf die verwiesen wird, müssen zuerst eingegeben werden.",
  terms: [
    ["CREATE TABLE", "legt eine Tabelle mit Feldern, Datentypen und Bedingungen an."],
    ["INSERT INTO … VALUES", "fügt einen Datensatz ein."],
    ["Datentypen", "INTEGER, DECIMAL(p,s), VARCHAR(n), DATE, BOOLEAN."],
  ],
  quiz: [
    "Welcher Datentyp passt für die Postleitzahl 08056?",
    "VARCHAR(5)",
    "INTEGER",
    "DECIMAL(5,0)",
    "Als Zahl ginge die führende 0 verloren, und mit Postleitzahlen rechnet man nicht. Deshalb ist Text richtig.",
  ],
  stations: [
    {
      goal: "Wähle den Datentyp für den Artikelpreis.",
      options: ["VARCHAR(10)", "INTEGER", "DECIMAL(6,2)"],
      outcomes: [
        "Text: Man kann nicht summieren und „9,90“ wird vor „19,90“ sortiert.",
        "Ganze Zahl: Aus 19,90 € wird 20 € oder 19 €; die Cent gehen verloren.",
        "Dezimalzahl mit zwei Nachkommastellen: Rechnen, Sortieren und Runden stimmen.",
      ],
      success: 2,
      draw: (choice) =>
        codePanel(16, 10, 488, ["CREATE TABLE Artikel (", "  ANr VARCHAR(5) PRIMARY KEY,", "  Bezeichnung VARCHAR(40) NOT NULL,", `  Preis ${["VARCHAR(10)", "INTEGER", "DECIMAL(6,2)"][choice]}`, ");"]) +
        table(16, 110, "Artikel (Datenblattansicht)", ["ANr", "Bezeichnung", "Preis"],
          [["A1", "Maus", ["19,90", "20", "19,90"][choice]], ["A2", "Tastatur", ["39,00", "39", "39,00"][choice]]], { widths: [60, 120, 90], bad: choice === 2 ? [] : [[0, 2]] }) +
        note(200, ["Text-Preise lassen sich nicht berechnen.", "Die Cent fehlen.", "Passender Datentyp für Geldbeträge."][choice], choice === 2),
    },
    {
      goal: "Gib den neuen Kunden K4 und seine erste Bestellung 106 ein.",
      options: ["Erst Bestellung 106, dann Kunde K4", "Erst Kunde K4, dann Bestellung 106", "Nur die Bestellung, der Kunde folgt später"],
      outcomes: [
        "Abgewiesen: Beim Einfügen von 106 gibt es K4 noch nicht (referentielle Integrität).",
        "Beide Datensätze werden angenommen; 106 verweist auf den vorhandenen Kunden K4.",
        "Abgewiesen: Der Fremdschlüssel K4 zeigt ins Leere.",
      ],
      success: 1,
      draw: (choice) => {
        const steps = choice === 1 ? ["INSERT Kunde K4 ✓", "INSERT Bestellung 106 ✓"] : choice === 0 ? ["INSERT Bestellung 106 ✗", "INSERT Kunde K4 ✓"] : ["INSERT Bestellung 106 ✗"];
        return steps.map((s, i) => node(16 + i * 250, 30, 230, 44, s, s.endsWith("✓") ? "lab-fill-ok" : "lab-fill-b")).join("") +
          (steps.length > 1 ? arrow(248, 52, 264, 52, "lab-axis") : "") +
          note(110, choice === 1 ? "Der Fremdschlüssel findet seinen Datensatz." : "Fremdschlüssel ohne passenden Datensatz.", choice === 1);
      },
    },
    {
      goal: "Verhindere, dass eine Menge von 0 oder weniger gespeichert wird.",
      options: ["Menge INTEGER", "Menge INTEGER NOT NULL", "Menge INTEGER CHECK (Menge > 0)"],
      outcomes: [
        "Jede ganze Zahl ist erlaubt, auch 0 und −3.",
        "Die Menge darf nicht fehlen, aber 0 und −3 sind weiter erlaubt.",
        "Gültigkeitsregel: Nur positive Mengen werden angenommen.",
      ],
      success: 2,
      draw: (choice) =>
        codePanel(16, 10, 488, ["CREATE TABLE Position (", "  BNr INTEGER, ANr VARCHAR(5),", `  ${["Menge INTEGER", "Menge INTEGER NOT NULL", "Menge INTEGER CHECK (Menge > 0)"][choice]},`, "  PRIMARY KEY (BNr, ANr)", ");"]) +
        table(16, 110, "Eingabeversuche", ["BNr", "ANr", "Menge", "Ergebnis"],
          [["106", "A1", "2", "angenommen"], ["106", "A2", "0", choice === 2 ? "abgewiesen" : "angenommen"], ["106", "A3", "", choice === 0 ? "angenommen" : "abgewiesen"]],
          { widths: [60, 60, 70, 120], bad: choice === 2 ? [] : [[1, 3]], mark: choice === 2 ? [[1, 3]] : [] }),
    },
  ],
  guided: [
    ["Welcher Befehl legt eine neue Tabelle an?", "CREATE TABLE", "INSERT INTO", "SELECT", "CREATE TABLE gehört zur Datendefinition, INSERT fügt Daten ein.", "Neu anlegen heißt auf Englisch …"],
    ["Welcher Datentyp passt für das Bestelldatum?", "DATE", "VARCHAR(10)", "INTEGER", "Mit DATE kann man nach Datum sortieren und Zeiträume vergleichen.", "Was will man mit einem Datum später tun?"],
    ["Wo verbindet man in einer Datenbanksoftware Primär- und Fremdschlüssel und schaltet die referentielle Integrität ein?", "im Beziehungsfenster", "in der Datenblattansicht", "im Bericht", "Beziehungen werden im Beziehungsfenster angelegt.", "Wo stehen die Tabellen nebeneinander mit Linien?"],
    ["Was bewirkt NOT NULL bei einem Feld?", "Das Feld darf nicht leer bleiben.", "Das Feld darf nicht 0 sein.", "Das Feld wird zum Primärschlüssel.", "NOT NULL macht das Feld zum Pflichtfeld.", "NULL bedeutet „kein Wert“."],
  ],
  transfer: [
    ["Eine Telefonnummer +49 821 1234 soll gespeichert werden. Welcher Datentyp?", "VARCHAR(20)", "INTEGER", "DECIMAL(12,0)", "Das Pluszeichen, Leerzeichen und führende Nullen gehen nur als Text; gerechnet wird nicht.", "Rechnet man mit Telefonnummern?"],
    ["Die Tabelle Position verweist auf Bestellung und Artikel. In welcher Reihenfolge legt man die Tabellen an?", "Bestellung und Artikel zuerst, dann Position", "Position zuerst", "Die Reihenfolge ist bei Fremdschlüsseln beliebig.", "Ein Fremdschlüssel kann nur auf eine bereits vorhandene Tabelle verweisen.", "Worauf zeigen die Fremdschlüssel?"],
    ["Ein Rabatt in Prozent darf nur zwischen 0 und 30 liegen. Welche Bedingung?", "CHECK (Rabatt BETWEEN 0 AND 30)", "NOT NULL", "PRIMARY KEY", "Eine Gültigkeitsregel begrenzt den Wertebereich.", "Welche Bedingung prüft einen Bereich?"],
    ["Beim Import von 500 Bestellungen werden 12 abgewiesen. Was ist die wahrscheinlichste Ursache?", "Ihre Kundennummern fehlen in der Tabelle Kunde.", "Die Tabelle hat zu viele Spalten.", "Das Datum ist als DATE gespeichert.", "Die referentielle Integrität weist Bestellungen ohne passenden Kunden ab.", "Welche Bedingung prüft das DBMS beim Einfügen?"],
  ],
});

// ─── Einfache Abfragen ───────────────────────────────────────────────────

function artikelGiven(): string[] {
  return ARTIKEL.map((a) => `${a.anr} · ${a.bezeichnung} · ${a.kategorie} · ${euro(a.preis)} €`);
}

export const sqlAbfragen = topic({
  id: "sql-abfragen",
  title: "Abfragen mit SELECT, WHERE und ORDER BY",
  subtitle: "Spalten auswählen, Datensätze filtern, sortieren und berechnen",
  why: "Abfragen machen aus gespeicherten Daten Antworten: Welche Artikel sind günstig? Wer wohnt in Augsburg?",
  workshop: "Werkstatt: Abfragen auf die Tabelle Artikel",
  paragraphs: [
    "Eine Abfrage in SQL hat die Grundform <code>SELECT Spalten FROM Tabelle WHERE Bedingung ORDER BY Spalte</code>. <code>SELECT</code> wählt die Spalten (Projektion, <code>*</code> = alle), <code>WHERE</code> die Datensätze (Selektion), <code>ORDER BY</code> sortiert aufsteigend, mit <code>DESC</code> absteigend.",
    "In Bedingungen stehen Vergleiche wie <code>=</code>, <code>&lt;&gt;</code> (ungleich), <code>&lt;</code>, <code>&gt;=</code>, Bereiche mit <code>BETWEEN 20 AND 50</code>, Muster mit <code>LIKE 'M%'</code> (<code>%</code> steht für beliebig viele Zeichen) und Lücken mit <code>IS NULL</code>. Mehrere Kriterien verbindet man mit <code>AND</code> und <code>OR</code>; Klammern legen fest, was zuerst gilt. Text steht in einfachen Anführungszeichen.",
    "Eine <strong>Parameterabfrage</strong> fragt beim Ausführen nach einem Wert, statt ihn fest einzutragen: In vielen Datenbankprogrammen schreibt man <code>WHERE Ort = [Welcher Ort?]</code>. Ein <strong>berechnetes Feld</strong> entsteht aus einer Formel, z. B. <code>Preis * 1.19 AS Brutto</code>; SQL schreibt Dezimalzahlen mit Punkt.",
  ],
  example:
    "<pre><code>SELECT Bezeichnung, Preis\nFROM Artikel\nWHERE Preis &lt; 40\nORDER BY Preis;</code></pre><p>Ergebnis: Maus (19,90 €), Lautsprecher (29,90 €), Tastatur (39,00 €). Das Headset (49,90 €) fällt durch die Bedingung, die Kategorie wird nicht ausgegeben.</p>",
  rule:
    "SELECT wählt Spalten, WHERE wählt Datensätze, ORDER BY sortiert. Bedingungen verbindet man mit AND und OR; Text steht in einfachen Anführungszeichen.",
  terms: [
    ["Projektion und Selektion", "SELECT wählt Spalten aus, WHERE wählt Zeilen aus."],
    ["LIKE 'M%'", "Muster: Text, der mit M beginnt; % steht für beliebig viele Zeichen."],
    ["Parameterabfrage", "fragt den Vergleichswert erst beim Ausführen ab."],
  ],
  quiz: [
    "Welche Abfrage liefert die Namen aller Kunden aus Ulm, alphabetisch sortiert?",
    "SELECT Name FROM Kunde WHERE Ort = 'Ulm' ORDER BY Name",
    "SELECT * FROM Kunde ORDER BY Ort = 'Ulm'",
    "SELECT Name FROM Kunde WHERE Name = 'Ulm' ORDER BY Ort",
    "Die Bedingung gehört in WHERE und vergleicht die Spalte Ort; sortiert wird nach Name.",
  ],
  lab: selectLab(),
  numeric: [
    numeric("zaehlen", (rng, level) => {
      if (level === 1) {
        const grenze = rng.pick([25, 35, 45, 55, 100, 200]);
        const rows = ARTIKEL.filter((a) => a.preis < grenze);
        return {
          prompt: `Wie viele Datensätze liefert <code>SELECT * FROM Artikel WHERE Preis &lt; ${grenze}</code>?`,
          given: ["Artikel: ANr · Bezeichnung · Kategorie · Preis", ...artikelGiven()],
          formulaHint: "Gehe Zeile für Zeile durch und prüfe, ob der Preis kleiner als die Grenze ist. Gleich große Preise zählen nicht.",
          fields: [numberField("Anzahl =", rows.length, "Datensätze", 0, [{ value: ARTIKEL.length, hint: "Das ist die ganze Tabelle; WHERE filtert Zeilen heraus." }])],
          steps: [
            `Bedingung: Preis kleiner als ${grenze} €.`,
            rows.length ? `Erfüllt: ${rows.map((a) => `${a.bezeichnung} (${euro(a.preis)} €)`).join(", ")}.` : "Kein Preis ist kleiner.",
            `<strong>${rows.length} Datensätze</strong>`,
          ],
        };
      }
      const grenze = rng.pick([30, 40, 50, 60]);
      const kategorie = rng.pick(["Audio", "Eingabe"]);
      const und = rng.next() < 0.5;
      const rows = ARTIKEL.filter((a) => (und ? a.kategorie === kategorie && a.preis > grenze : a.kategorie === kategorie || a.preis > grenze));
      const op = und ? "AND" : "OR";
      return {
        prompt: `Der Shop prüft sein Sortiment mit <code>SELECT Bezeichnung FROM Artikel WHERE Kategorie = '${kategorie}' ${op} Preis &gt; ${grenze}</code>. Wie viele Bezeichnungen erscheinen?`,
        given: ["Artikel: ANr · Bezeichnung · Kategorie · Preis", ...artikelGiven()],
        fields: [numberField("Anzahl =", rows.length, "Datensätze", 0)],
        steps: [
          und ? "Bei AND müssen beide Teilbedingungen erfüllt sein." : "Bei OR genügt eine der beiden Teilbedingungen.",
          rows.length ? `Erfüllt: ${rows.map((a) => a.bezeichnung).join(", ")}.` : "Kein Artikel erfüllt die Bedingung.",
          `<strong>${rows.length} Datensätze</strong>`,
        ],
      };
    }),
  ],
  guided: [
    ["Welcher Teil einer Abfrage wählt die Datensätze aus?", "WHERE", "SELECT", "ORDER BY", "WHERE filtert Zeilen, SELECT wählt Spalten.", "Zeilen oder Spalten?"],
    ["Wie sortiert man absteigend nach Preis?", "ORDER BY Preis DESC", "ORDER BY Preis ASC", "WHERE Preis DESC", "DESC = descending = absteigend.", "Welches Schlüsselwort steht für absteigend?"],
    ["Welche Bedingung findet alle Namen, die mit „Ka“ beginnen?", "Name LIKE 'Ka%'", "Name = 'Ka'", "Name LIKE '%Ka'", "% steht hinter „Ka“ für beliebig viele weitere Zeichen.", "Wo steht das Platzhalterzeichen?"],
    ["Was liefert SELECT * FROM Kunde?", "alle Spalten aller Kunden", "nur die erste Spalte", "nur Kunden ohne Bestellung", "* steht für alle Spalten; ohne WHERE kommen alle Zeilen.", "Was bedeutet der Stern?"],
  ],
  transfer: [
    ["Die Buchhaltung möchte bei jedem Aufruf selbst eingeben, für welchen Ort sie Kunden sehen will. Was baust du?", "eine Parameterabfrage mit WHERE Ort = [Welcher Ort?]", "für jeden Ort eine eigene Tabelle", "eine Abfrage ohne WHERE", "Die Parameterabfrage fragt den Wert beim Ausführen ab.", "Wer gibt den Ort an und wann?"],
    ["Gesucht sind Artikel der Kategorie Audio, die weniger als 40 € kosten. Welche Bedingung?", "Kategorie = 'Audio' AND Preis < 40", "Kategorie = 'Audio' OR Preis < 40", "Kategorie LIKE 'Audio' OR Preis > 40", "Beide Bedingungen müssen gleichzeitig gelten.", "„und“ oder „oder“?"],
    ["Eine Abfrage soll zu jedem Artikel den Bruttopreis mit 19 % USt zeigen. Was ergänzt du in SELECT?", "Preis * 1.19 AS Brutto", "WHERE Preis = Brutto", "ORDER BY Brutto", "Ein berechnetes Feld entsteht im SELECT-Teil durch eine Formel.", "Wo stehen die ausgegebenen Spalten?"],
    ["Welche Kunden haben keine E-Mail-Adresse hinterlegt?", "WHERE EMail IS NULL", "WHERE EMail = 0", "WHERE EMail = 'NULL'", "Ein fehlender Wert ist NULL und wird mit IS NULL geprüft.", "Wie prüft SQL auf „kein Wert“?"],
  ],
});

// ─── Verbund ─────────────────────────────────────────────────────────────

export const sqlJoin = topic({
  id: "sql-join",
  title: "Daten aus mehreren Tabellen verbinden",
  subtitle: "Verbund über Primär- und Fremdschlüssel",
  why: "Normalisierte Daten liegen in vielen Tabellen. Erst der Verbund setzt sie zu Antworten wie „Wer hat was bestellt?“ zusammen.",
  workshop: "Werkstatt: Kunde und Bestellung verbinden",
  paragraphs: [
    "Nennt man zwei Tabellen ohne Verbundbedingung, entsteht das <strong>kartesische Produkt</strong>: Jede Zeile der einen wird mit jeder Zeile der anderen kombiniert. Bei 5 Kunden und 5 Bestellungen sind das 25 Zeilen, die meisten davon unsinnig.",
    "Der <strong>Verbund (Join)</strong> behält nur die Paare, bei denen der Fremdschlüssel zum Primärschlüssel passt: <code>FROM Kunde INNER JOIN Bestellung ON Kunde.KNr = Bestellung.KNr</code>. Gleichwertig ist die ältere Schreibweise <code>FROM Kunde, Bestellung WHERE Kunde.KNr = Bestellung.KNr</code>. Kommen Spaltennamen in beiden Tabellen vor, setzt man den Tabellennamen davor.",
    "Der <code>INNER JOIN</code> lässt Datensätze ohne Partner weg. Der <code>LEFT JOIN</code> behält alle Datensätze der linken Tabelle; fehlt der Partner, stehen dessen Spalten auf <code>NULL</code>. So findet man z. B. Kunden ohne Bestellung. Bei drei Tabellen verbindet man Schritt für Schritt: Kunde mit Bestellung, das Ergebnis mit Position.",
  ],
  example:
    "<pre><code>SELECT Kunde.Name, Bestellung.BNr\nFROM Kunde INNER JOIN Bestellung\n  ON Kunde.KNr = Bestellung.KNr\nWHERE Kunde.Ort = 'Augsburg';</code></pre><p>Ergebnis: Huber 101, Huber 103, Brandl 105. Ohne <code>ON</code>-Bedingung, aber mit derselben <code>WHERE</code>-Bedingung kämen 2 · 5 = 10 Zeilen heraus, 7 davon mit fremden Bestellungen; ohne beide Bedingungen wären es alle 25 Paare.</p>",
  rule:
    "Tabellen verbindet man über Primär- und Fremdschlüssel. Ohne Verbundbedingung entsteht das kartesische Produkt; INNER JOIN behält nur passende Paare, LEFT JOIN zusätzlich alle Zeilen der linken Tabelle.",
  terms: [
    ["Kartesisches Produkt", "jede Zeile von A mit jeder Zeile von B; Anzahl = Zeilen A · Zeilen B."],
    ["INNER JOIN … ON", "verbindet nur Zeilen mit passenden Schlüsselwerten."],
    ["LEFT JOIN", "behält alle Zeilen der linken Tabelle; fehlende Partner werden NULL."],
  ],
  quiz: [
    "Die Tabelle Kunde hat 5, die Tabelle Bestellung 5 Zeilen. Wie viele Zeilen liefert SELECT * FROM Kunde, Bestellung ohne WHERE?",
    "25",
    "5",
    "10",
    "Ohne Verbundbedingung wird jede der 5 Kundenzeilen mit jeder der 5 Bestellungen kombiniert: 5 · 5 = 25.",
  ],
  lab: joinLab(),
  numeric: [
    numeric("zeilen", (rng, level) => {
      if (level === 1) {
        const n = rng.int(3, 9);
        const m = rng.int(4, 12);
        return {
          prompt: `Die Tabelle Kunde hat ${n} Datensätze, die Tabelle Bestellung ${m}. Wie viele Zeilen liefert <code>SELECT * FROM Kunde, Bestellung</code> ohne WHERE?`,
          given: [`Kunde: ${n} Zeilen`, `Bestellung: ${m} Zeilen`],
          formulaHint: "Ohne Verbundbedingung wird jede Zeile der einen Tabelle mit jeder Zeile der anderen kombiniert.",
          fields: [numberField("Zeilen =", n * m, "", 0, [{ value: n + m, hint: "Die Zeilen werden nicht addiert, sondern jede mit jeder kombiniert." }])],
          steps: ["Kartesisches Produkt: Zeilen A · Zeilen B.", `${n} · ${m} = ${n * m}`, `<strong>${n * m} Zeilen</strong>`],
        };
      }
      const n = rng.int(6, 12);
      const k = rng.int(2, n - 2);
      const b = rng.int(2, 4);
      const rows = k * b + (n - k);
      return {
        prompt: `Ein Fahrradverleih hat ${n} Kunden. ${k} von ihnen haben je ${b} Ausleihen, die anderen noch keine. Wie viele Zeilen liefert <code>Kunde LEFT JOIN Ausleihe ON Kunde.KNr = Ausleihe.KNr</code>?`,
        given: [],
        fields: [numberField("Zeilen =", rows, "", 0, [
          { value: k * b, hint: "Das wäre der INNER JOIN. Der LEFT JOIN behält auch die Kunden ohne Ausleihe." },
          { value: n * k * b, hint: "Mit Verbundbedingung entsteht kein kartesisches Produkt." },
        ])],
        steps: [
          `Kunden mit Ausleihen: ${k} · ${b} = ${k * b} Zeilen.`,
          `Kunden ohne Ausleihe erscheinen einmal mit NULL: ${n} − ${k} = ${n - k} Zeilen.`,
          `<strong>${rows} Zeilen</strong>`,
        ],
      };
    }),
  ],
  guided: [
    ["Welche Spalten verbindet man beim Verbund von Kunde und Bestellung?", "Kunde.KNr und Bestellung.KNr", "Kunde.Name und Bestellung.BNr", "Kunde.Ort und Bestellung.Datum", "Primärschlüssel und passender Fremdschlüssel.", "Welche Spalte steht in beiden Tabellen?"],
    ["Was liefert ein INNER JOIN für einen Kunden ohne Bestellung?", "keine Zeile", "eine Zeile mit NULL bei den Bestellspalten", "eine Fehlermeldung", "INNER JOIN lässt Datensätze ohne Partner weg.", "Gibt es für ihn ein passendes Paar?"],
    ["Wann schreibt man Kunde.KNr statt nur KNr?", "wenn KNr in mehreren beteiligten Tabellen vorkommt", "immer bei Zahlen", "nur bei ORDER BY", "Der Tabellenname macht die Spalte eindeutig.", "Was ist, wenn zwei Tabellen eine Spalte KNr haben?"],
    ["Welcher Verbund zeigt auch Kunden ohne Bestellung?", "Kunde LEFT JOIN Bestellung", "Kunde INNER JOIN Bestellung", "Bestellung INNER JOIN Kunde", "LEFT JOIN behält alle Zeilen der linken Tabelle.", "Welche Tabelle soll vollständig bleiben?"],
  ],
  transfer: [
    ["Gesucht: Bezeichnungen aller Artikel, die Huber bestellt hat. Welche Tabellen braucht die Abfrage?", "Kunde, Bestellung, Position und Artikel", "nur Kunde und Artikel", "nur Bestellung", "Von Huber führt der Weg über Bestellung und Position zum Artikel.", "Folge den Fremdschlüsseln von Kunde bis Artikel."],
    ["Eine Abfrage liefert 25 Zeilen, obwohl es nur 5 Bestellungen gibt. Was fehlt?", "die Verbundbedingung Kunde.KNr = Bestellung.KNr", "ein ORDER BY", "ein zweites SELECT", "Ohne Verbundbedingung entsteht das kartesische Produkt.", "Wie viele Zeilen hat das kartesische Produkt?"],
    ["Welche Artikel wurden noch nie bestellt?", "Artikel LEFT JOIN Position … WHERE Position.ANr IS NULL", "Artikel INNER JOIN Position … WHERE Menge = 0", "SELECT * FROM Position WHERE ANr IS NULL", "Nur der LEFT JOIN behält Artikel ohne Position; bei ihnen sind die Positionsspalten NULL.", "Wie bleiben Artikel ohne Partner im Ergebnis?"],
    ["Eine Bestellung hat die KNr K9, die es in Kunde nicht gibt. Was zeigt der INNER JOIN?", "Die Bestellung fehlt im Ergebnis.", "Die Bestellung erscheint mit dem Kunden K1.", "Der Kunde K9 wird automatisch angelegt.", "Ohne passenden Partner fällt die Zeile beim INNER JOIN weg; referentielle Integrität hätte das verhindert.", "Gibt es einen passenden Kundendatensatz?"],
  ],
});

// ─── Funktionen, Gruppen, Unterabfragen, Aktionen ────────────────────────

export const sqlGruppen = topic({
  id: "sql-gruppen",
  title: "Funktionen, Gruppen und Aktionsabfragen",
  subtitle: "COUNT, SUM, AVG, GROUP BY, HAVING, Unterabfragen, UPDATE und DELETE",
  why: "Komplexere Abfragen beantworten Fragen wie „Welche Kategorie bringt den meisten Umsatz?“ und ändern viele Datensätze auf einmal.",
  workshop: "Werkstatt: Funktionen, Gruppen und HAVING",
  paragraphs: [
    "<strong>Aggregatfunktionen</strong> fassen viele Zeilen zu einem Wert zusammen: <code>COUNT(*)</code> zählt, <code>SUM</code> summiert, <code>AVG</code> bildet den Durchschnitt, <code>MIN</code> und <code>MAX</code> liefern Extremwerte. Mit <code>GROUP BY</code> entsteht ein Wert je Gruppe, z. B. je Kategorie. Jede Spalte im SELECT, die nicht in einer Funktion steht, muss im GROUP BY stehen.",
    "<code>WHERE</code> filtert Zeilen <em>vor</em> dem Gruppieren, <code>HAVING</code> filtert Gruppen <em>nach</em> dem Gruppieren, z. B. <code>HAVING SUM(Menge) &gt;= 3</code>. Eine <strong>Unterabfrage</strong> liefert einen Wert oder eine Liste für die äußere Abfrage: <code>WHERE Preis &gt; (SELECT AVG(Preis) FROM Artikel)</code>.",
    "<strong>Aktionsabfragen</strong> ändern Daten: <code>UPDATE Artikel SET Preis = Preis * 1.05 WHERE Kategorie = 'Audio'</code> erhöht Preise, <code>DELETE FROM Bestellung WHERE …</code> löscht Datensätze. Ohne <code>WHERE</code> treffen sie <em>alle</em> Zeilen; deshalb prüft man die Bedingung vorher mit einem SELECT.",
  ],
  example:
    "<pre><code>SELECT Kategorie, SUM(Menge * Preis) AS Umsatz\nFROM Position INNER JOIN Artikel\n  ON Position.ANr = Artikel.ANr\nGROUP BY Kategorie\nORDER BY Umsatz DESC;</code></pre><p>Ergebnis: Anzeige 189,00 €, Audio 159,60 €, Eingabe 118,60 €, Video 59,00 €. Audio: 2 · 49,90 + 2 · 29,90 = 159,60.</p>",
  rule:
    "Aggregatfunktionen fassen Zeilen zusammen, GROUP BY bildet Gruppen. WHERE filtert Zeilen vor, HAVING Gruppen nach dem Gruppieren. UPDATE und DELETE wirken auf alle Zeilen, die WHERE trifft.",
  terms: [
    ["COUNT, SUM, AVG, MIN, MAX", "Aggregatfunktionen: Anzahl, Summe, Mittelwert, kleinster, größter Wert."],
    ["HAVING", "Bedingung für Gruppen nach GROUP BY."],
    ["UPDATE … SET … WHERE", "Aktionsabfrage, die vorhandene Datensätze ändert."],
  ],
  quiz: [
    "Gesucht sind Kategorien mit mehr als zwei Artikeln. Wohin gehört COUNT(*) > 2?",
    "in HAVING nach GROUP BY Kategorie",
    "in WHERE vor GROUP BY",
    "in ORDER BY",
    "Die Anzahl gibt es erst nach dem Gruppieren; Bedingungen an Gruppen stehen in HAVING.",
  ],
  lab: groupLab(),
  numeric: [
    numeric("aggregat", (rng, level) => {
      if (level === 1) {
        const preise = [rng.pick([12, 18, 24]), rng.pick([30, 36, 42]), rng.pick([48, 54, 60]), rng.pick([6, 66, 72])];
        const avg = preise.reduce((a, b) => a + b, 0) / preise.length;
        return {
          prompt: "Welchen Wert liefert <code>SELECT AVG(Preis) FROM Zubehoer</code>?",
          given: [`Preise in der Tabelle Zubehoer: ${preise.map((p) => `${p} €`).join(", ")}`],
          formulaHint: "AVG addiert alle Werte und teilt durch ihre Anzahl.",
          fields: [numberField("AVG(Preis) =", avg, "€", 2, [{ value: preise.reduce((a, b) => a + b, 0), hint: "Das ist SUM(Preis). AVG teilt noch durch die Anzahl." }])],
          steps: [`Summe: ${preise.join(" + ")} = ${preise.reduce((a, b) => a + b, 0)}`, `Anzahl: ${preise.length}`, `<strong>${euro(avg)} €</strong>`],
        };
      }
      const orte = ["Augsburg", "Ulm", "Passau", "Kempten"];
      const liste = Array.from({ length: 7 }, () => rng.pick(orte));
      const counts = orte.map((o) => liste.filter((x) => x === o).length);
      const groups = counts.filter((c) => c >= 2).length;
      return {
        prompt: "Ein Lieferdienst wertet aus: <code>SELECT Ort, COUNT(*) FROM Kunde GROUP BY Ort HAVING COUNT(*) &gt;= 2</code>. Wie viele Zeilen hat das Ergebnis?",
        given: [`Orte der sieben Kunden: ${liste.join(", ")}`],
        fields: [numberField("Zeilen =", groups, "", 0, [{ value: counts.filter((c) => c > 0).length, hint: "So viele Gruppen gibt es ohne HAVING. HAVING behält nur Orte mit mindestens zwei Kunden." }])],
        steps: [
          `Gruppen: ${orte.filter((_, i) => counts[i] > 0).map((o) => `${o} ${counts[orte.indexOf(o)]}`).join(", ")}.`,
          "HAVING behält nur Gruppen mit COUNT(*) ≥ 2.",
          `<strong>${groups} Zeilen</strong>`,
        ],
      };
    }),
  ],
  guided: [
    ["Welche Funktion zählt die Datensätze?", "COUNT(*)", "SUM(*)", "MAX(*)", "COUNT zählt Zeilen, SUM addiert Werte.", "Zählen heißt auf Englisch …"],
    ["Wofür steht GROUP BY Kategorie?", "Es entsteht ein Ergebniswert je Kategorie.", "Die Tabelle wird nach Kategorie sortiert.", "Nur die erste Kategorie wird ausgegeben.", "GROUP BY bildet Gruppen; Funktionen rechnen je Gruppe.", "Was passiert mit gleichen Kategorien?"],
    ["Welche Abfrage erhöht alle Preise der Kategorie Audio um 5 %?", "UPDATE Artikel SET Preis = Preis * 1.05 WHERE Kategorie = 'Audio'", "SELECT Preis * 1.05 FROM Artikel", "DELETE FROM Artikel WHERE Kategorie = 'Audio'", "UPDATE ändert gespeicherte Werte; SELECT zeigt sie nur an.", "Welche Abfrage ändert Daten?"],
    ["Was liefert MAX(Preis)?", "den höchsten Preis", "die Anzahl der Preise", "den Durchschnitt", "MAX liefert den größten Wert.", "Maximum heißt …"],
  ],
  transfer: [
    ["Gesucht sind Artikel, die teurer als der Durchschnitt sind. Was brauchst du?", "eine Unterabfrage: WHERE Preis > (SELECT AVG(Preis) FROM Artikel)", "WHERE Preis > AVG", "HAVING Preis > 50", "Der Durchschnitt wird in einer eigenen Abfrage berechnet und dann verglichen.", "Woher kommt der Vergleichswert?"],
    ["Jemand führt DELETE FROM Bestellung ohne WHERE aus. Was passiert?", "Alle Bestellungen werden gelöscht.", "Nur die letzte Bestellung wird gelöscht.", "Nichts, weil WHERE fehlt.", "Ohne WHERE gilt die Aktion für alle Zeilen; vorher mit SELECT prüfen.", "Welche Zeilen trifft die Abfrage ohne Bedingung?"],
    ["Der Shop will den Umsatz je Kunde, aber nur Bestellungen aus 2026. Wo steht die Datumsbedingung?", "in WHERE, also vor dem Gruppieren", "in HAVING", "in GROUP BY", "Die Bedingung betrifft einzelne Zeilen und wirkt vor dem Gruppieren.", "Zeilen oder Gruppen?"],
    ["Eine Abfrage mit SELECT Kategorie, Bezeichnung, COUNT(*) … GROUP BY Kategorie wird abgewiesen. Warum?", "Bezeichnung steht weder in GROUP BY noch in einer Funktion.", "COUNT darf nie mit GROUP BY stehen.", "Kategorie ist kein Schlüssel.", "Jede Spalte im SELECT muss gruppiert oder aggregiert sein.", "Welche Bezeichnung soll für eine ganze Gruppe erscheinen?"],
  ],
});

// ─── Formulare ───────────────────────────────────────────────────────────

function formMock(choice: number, kind: "link" | "input" | "nav"): string {
  let svg = rect(16, 8, 488, 196, "lab-plot-bg", 'rx="10"') + rect(16, 8, 488, 26, "lab-fill-c", 'rx="10"');
  if (kind === "nav") {
    svg += text(30, 26, "Start", "lab-text-small lab-text-strong");
    if (choice === 1) {
      ["Kunden verwalten", "Bestellung erfassen", "Rechnung drucken", "Artikel pflegen"].forEach((b, i) => {
        svg += node(40 + (i % 2) * 230, 50 + Math.floor(i / 2) * 60, 210, 40, b, "lab-fill-a");
      });
    } else if (choice === 0) {
      ["Kunde", "Bestellung", "Position", "Artikel", "Kategorie", "MSysObjects"].forEach((b, i) => {
        svg += text(40, 56 + i * 22, `▦ ${b}`, "lab-text-small");
      });
    } else {
      svg += text(40, 60, "Abfrage1 · Abfrage2 · Formular_alt · Test_neu", "lab-text-small");
    }
    return svg;
  }
  svg += text(30, 26, kind === "link" ? "Kunde (Hauptformular)" : "Artikel erfassen", "lab-text-small lab-text-strong");
  if (kind === "link") {
    svg += text(30, 56, "KNr: K1", "lab-text-small") + text(170, 56, "Name: Huber", "lab-text-small") + text(330, 56, "Ort: Augsburg", "lab-text-small");
    const rows = choice === 0 ? [["101", "2026-02-03"], ["103", "2026-02-09"]] : choice === 1 ? [["101", "2026-02-03"]] : [["101", "2026-02-03"], ["102", "2026-02-05"], ["103", "2026-02-09"], ["104", "2026-02-12"]];
    svg += table(30, 70, "Bestellungen (Unterformular)", ["BNr", "Datum"], rows, { widths: [80, 140], bad: choice === 2 ? [[1, 0], [3, 0]] : [] });
    svg += text(290, 100, ["Verknüpft über KNr", "Verknüpft über Name", "Nicht verknüpft"][choice], "lab-text-small");
    svg += text(290, 120, "◀ ▶ Datensatz 1 von 5", "lab-text-small");
    return svg;
  }
  svg += text(30, 60, "Bezeichnung: Mauspad", "lab-text-small");
  if (choice === 0) svg += text(30, 90, "Kategorie: [ Eingabe          ] (frei tippen)", "lab-text-small") + text(30, 112, "Bisher getippt: Eingabe, eingabe, Eingabegerät", "lab-text-small lab-text-bad");
  if (choice === 1) svg += text(30, 90, "Kategorie: [ Eingabe ▼ ]", "lab-text-small") + lines(60, 110, ["Anzeige", "Audio", "Eingabe", "Video"], "lab-text-small", 16);
  if (choice === 2) svg += text(30, 90, "Kategorie: ○ Eingabe  ○ Audio (fest eingebaut)", "lab-text-small") + text(30, 112, "Neue Kategorie? Formular muss umgebaut werden.", "lab-text-small lab-text-bad");
  return svg;
}

export const formulare = topic({
  id: "formulare",
  title: "Formulare zur Datenverwaltung",
  subtitle: "Haupt- und Unterformulare, Steuerelemente, Navigation",
  why: "Im Betrieb tippt niemand in Tabellen: Gute Formulare führen durch die Eingabe und verhindern Fehler.",
  workshop: "Werkstatt: Formulare planen",
  paragraphs: [
    "Ein <strong>Formular</strong> ist eine grafische Benutzeroberfläche für eine Tabelle oder Abfrage. Es zeigt einen Datensatz übersichtlich an, nimmt Eingaben entgegen und blättert mit Navigationsschaltflächen von Datensatz zu Datensatz. Formulare auf Grundlage einer Abfrage zeigen genau die Felder, die eine Benutzergruppe braucht.",
    "Für 1:n-Beziehungen gibt es <strong>Haupt- und Unterformulare</strong>: Das Hauptformular zeigt einen Kunden, das Unterformular alle seine Bestellungen. Beide sind über das Schlüsselfeld verknüpft (KNr); blättert man zum nächsten Kunden, zeigt das Unterformular dessen Bestellungen.",
    "<strong>Steuerelemente</strong> helfen gegen Fehler: Ein <strong>Kombinationsfeld</strong> bietet die erlaubten Werte aus einer Tabelle an, statt sie frei tippen zu lassen; Kontrollkästchen passen für ja/nein; Schaltflächen lösen Aktionen aus. Ein <strong>Startformular</strong> (Navigationsformular) führt mit klar beschrifteten Schaltflächen zu den Aufgaben. Ergonomisch ist ein Formular, wenn die Felder in der Reihenfolge der Arbeit stehen, die Tabulatorreihenfolge stimmt und Pflichtfelder erkennbar sind.",
  ],
  example:
    "<p>Formular „Kunde“ mit dem Unterformular „Bestellungen“: Verknüpft über <code>KNr</code> zeigt es bei Huber (K1) die Bestellungen 101 und 103. Die Kategorie eines neuen Artikels wählt man aus einem Kombinationsfeld mit der Datensatzherkunft <code>SELECT Kategoriename FROM Kategorie</code>; Tippfehler wie „eingabe“ entstehen so gar nicht.</p>",
  rule:
    "Formulare bauen auf Abfragen auf. Hauptformular und Unterformular verknüpft man über den Schlüssel der 1:n-Beziehung; Kombinationsfelder, eine sinnvolle Feldreihenfolge und ein Startformular machen die Eingabe sicher und bequem.",
  terms: [
    ["Haupt- und Unterformular", "zeigen einen Datensatz der 1-Seite und die zugehörigen Datensätze der n-Seite."],
    ["Kombinationsfeld", "Auswahlliste mit erlaubten Werten, oft aus einer Tabelle oder Abfrage."],
    ["Startformular", "Navigationsformular mit Schaltflächen zu den Arbeitsschritten."],
  ],
  quiz: [
    "Ein Hauptformular zeigt Kunden, ein Unterformular ihre Bestellungen. Über welches Feld verknüpft man sie?",
    "KNr",
    "BNr",
    "Name",
    "Die Bestellungen tragen die KNr als Fremdschlüssel; über sie gehören sie zum Kunden im Hauptformular.",
  ],
  stations: [
    {
      goal: "Verknüpfe Haupt- und Unterformular so, dass bei Huber genau seine Bestellungen erscheinen.",
      options: ["über KNr", "über Name", "gar nicht verknüpfen"],
      outcomes: [
        "Richtig: Bestellungen 101 und 103 von K1.",
        "Unsicher: Bestellungen tragen keinen Namen, und zwei Kunden können gleich heißen.",
        "Das Unterformular zeigt alle Bestellungen aller Kunden.",
      ],
      success: 0,
      draw: (choice) => formMock(choice, "link"),
    },
    {
      goal: "Gestalte die Eingabe der Kategorie so, dass keine Tippfehler entstehen und neue Kategorien möglich bleiben.",
      options: ["Textfeld zum freien Tippen", "Kombinationsfeld aus der Tabelle Kategorie", "fest eingebaute Optionsfelder"],
      outcomes: [
        "Tippfehler wie „eingabe“ führen zu neuen, falschen Kategorien.",
        "Richtig: Erlaubte Werte kommen aus der Tabelle; eine neue Kategorie erscheint automatisch.",
        "Keine Tippfehler, aber jede neue Kategorie verlangt einen Umbau des Formulars.",
      ],
      success: 1,
      draw: (choice) => formMock(choice, "input"),
    },
    {
      goal: "Plane den Einstieg für Mitarbeitende ohne Datenbankkenntnisse.",
      options: ["Navigationsbereich mit allen Tabellen", "Startformular mit beschrifteten Schaltflächen", "Liste aller Abfragen und Formulare"],
      outcomes: [
        "Überfordernd und riskant: Man kann direkt in Tabellen und Systemobjekte gelangen.",
        "Richtig: Jede Aufgabe ist ein klarer Schritt.",
        "Unübersichtlich: Namen wie „Abfrage1“ sagen nichts über die Aufgabe.",
      ],
      success: 1,
      draw: (choice) => formMock(choice, "nav"),
    },
  ],
  guided: [
    ["Worauf baut ein Formular, das nur Kunden aus Bayern zeigen soll, am besten auf?", "auf einer Abfrage mit passender Bedingung", "auf einem Bericht", "auf einer leeren Tabelle", "Formulare können eine Abfrage als Datenquelle haben.", "Woher kommen die gefilterten Datensätze?"],
    ["Welches Steuerelement passt für „Newsletter: ja/nein“?", "Kontrollkästchen", "Kombinationsfeld mit 200 Einträgen", "Unterformular", "Für ja/nein passt ein Kontrollkästchen.", "Wie viele Werte gibt es?"],
    ["Was zeigt ein Unterformular?", "die zugehörigen Datensätze der n-Seite", "eine zweite Kopie des Hauptformulars", "den Ausdruck einer Rechnung", "Das Unterformular zeigt z. B. alle Bestellungen des Kunden im Hauptformular.", "Denke an 1:n."],
    ["Warum ordnet man die Felder in der Reihenfolge eines Bestellscheins?", "damit die Eingabe dem Arbeitsablauf folgt", "damit das Formular kleiner wird", "weil es die Datenbank verlangt", "Eine passende Reihenfolge und Tabulatorreihenfolge sparen Zeit und Fehler.", "Wie arbeitet jemand am Telefon eine Bestellung ab?"],
  ],
  transfer: [
    ["In einem Bestellformular soll man den Artikel per Bezeichnung wählen, gespeichert wird die ANr. Was baust du?", "ein Kombinationsfeld, das Bezeichnungen zeigt und die ANr speichert", "ein Textfeld für die ANr", "ein Bericht mit allen Artikeln", "Das Kombinationsfeld zeigt Lesbares und speichert den Schlüssel.", "Was soll man sehen, was speichern?"],
    ["Eine Kollegin blättert im Hauptformular zu Kaya, aber das Unterformular zeigt weiter Hubers Bestellungen. Was ist falsch?", "Die Verknüpfung über KNr fehlt.", "Kaya hat keine Bestellungen.", "Das Unterformular braucht einen Primärschlüssel.", "Ohne Verknüpfungsfeld folgt das Unterformular dem Hauptformular nicht.", "Wie weiß das Unterformular, welcher Kunde gerade gezeigt wird?"],
    ["Der Shop will Kunden mit offenen Rechnungen schnell finden. Welche Lösung ist am ergonomischsten?", "eine Schaltfläche im Startformular, die ein Formular auf Grundlage einer Abfrage „offene Rechnungen“ öffnet", "die Tabelle Rechnung öffnen und von Hand suchen", "jedes Mal eine neue Abfrage schreiben", "Ein Klick führt zur gefilterten Ansicht.", "Was spart den meisten Aufwand bei jedem Aufruf?"],
    ["Zwei Lösungen für ein Kundenformular werden verglichen. Welches Kriterium ist für den Praxiseinsatz am wichtigsten?", "ob typische Eingabefehler verhindert werden", "welches Formular mehr Farben hat", "welches Formular mehr Felder zeigt", "Fehlervermeidung und Bedienbarkeit entscheiden im Alltag.", "Was kostet im Betrieb Zeit und Geld?"],
  ],
});

// ─── Berichte ────────────────────────────────────────────────────────────

interface Pos { bez: string; menge: number; preis: number }

function rechnung(positionen: Pos[]): { netto: number; ust: number; brutto: number } {
  const netto = Math.round(positionen.reduce((s, p) => s + p.menge * p.preis, 0) * 100) / 100;
  const ust = Math.round(netto * 19) / 100;
  return { netto, ust, brutto: Math.round((netto + ust) * 100) / 100 };
}

function berichtMock(choice: number, station: number): string {
  const bereiche = ["Berichtskopf", "Seitenkopf", "Gruppenkopf BNr", "Detailbereich", "Gruppenfuß BNr", "Seitenfuß", "Berichtsfuß"];
  let svg = "";
  bereiche.forEach((b, i) => {
    const y = 10 + i * 31;
    const target = station === 0 ? [3, 4, 5][choice] : station === 1 ? 3 : -1;
    const tone = i === target ? (station === 0 && choice !== 1 ? "lab-fill-b" : "lab-fill-ok") : "lab-shape";
    svg += rect(16, y, 160, 27, tone, 'rx="4"') + text(24, y + 18, b, "lab-text-small");
  });
  if (station === 0) {
    svg += text(196, 30, "Rechnung 104 · Weiß, Regensburg", "lab-text-small lab-text-strong");
    svg += lines(196, 54, ["Maus          3 · 19,90 =  59,70", "Lautsprecher  2 · 29,90 =  59,80"], "lab-text-small lab-code");
    svg += text(196, 110, ["Summe nach jeder Position: 59,70 / 59,80", "Netto 119,50 · USt 22,71 · Brutto 142,21", "Summe aller Rechnungen der Seite"][choice], `lab-text-small ${choice === 1 ? "lab-text-ok" : "lab-text-bad"}`);
  } else if (station === 1) {
    svg += text(196, 30, "Steuerelement im Detailbereich:", "lab-text-small lab-text-strong");
    svg += text(196, 56, ["=[Menge]*[Preis]", "=Summe([Preis])", "=[Preis]"][choice], "lab-text-small lab-code");
    svg += lines(196, 84, ["Maus 3 · 19,90 → " + ["59,70", "Summe aller Preise", "19,90"][choice]], `lab-text-small ${choice === 0 ? "lab-text-ok" : "lab-text-bad"}`);
  } else {
    svg = table(16, 10, "Kriterien für den Praxiseinsatz", ["Kriterium", "Lösung A", "Lösung B"],
      [["Fehler bei Eingabe verhindert", "ja", "nein"], ["Rechnung druckfertig, gegliedert", "ja", "ja"], ["Mehrere Nutzer gleichzeitig", "ja", "ja"], ["Gesamturteil", choice === 2 ? "–" : "besser", choice === 2 ? "–" : "schlechter"]],
      { widths: [230, 120, 120], mark: choice === 1 ? [[3, 1]] : [], bad: choice === 0 ? [[3, 1]] : [] });
    svg += lines(16, 150, wrapLines(["„Lösung B ist schlecht.“ Ohne Begründung hilft das niemandem.", "„Lösung A verhindert Eingabefehler durch Kombinationsfelder; bei B könnten Kategorien falsch getippt werden. Beide Rechnungen sind gut gegliedert.“", "Ohne Vergleich bleibt offen, welche Lösung eingesetzt wird."][choice], 78));
  }
  return svg;
}

export const berichte = topic({
  id: "berichte",
  title: "Berichte und Druckausgaben",
  subtitle: "Rechnungen gliedern, berechnen und Lösungen bewerten",
  why: "Rechnungen, Lieferscheine und Listen verlassen das Haus: Sie müssen klar gegliedert und korrekt berechnet sein.",
  workshop: "Werkstatt: Eine Rechnung als Bericht",
  paragraphs: [
    "Ein <strong>Bericht</strong> ist eine Druckausgabe auf Grundlage einer Tabelle oder Abfrage. Er besteht aus <strong>Bereichen</strong>: Berichtskopf und -fuß erscheinen einmal, Seitenkopf und -fuß auf jeder Seite, der <strong>Detailbereich</strong> einmal je Datensatz. Mit einer <strong>Gruppierung</strong> (z. B. nach Rechnungsnummer) kommen Gruppenkopf und Gruppenfuß hinzu; so beginnt jede Rechnung mit Anschrift und endet mit ihrer Summe.",
    "<strong>Berechnete Steuerelemente</strong> rechnen im Bericht: im Detailbereich <code>=[Menge]*[Preis]</code> für den Positionsbetrag, im Gruppenfuß <code>=Summe([Menge]*[Preis])</code> für den Nettobetrag der Rechnung. Daraus folgen Umsatzsteuer (19 % des Nettobetrags) und Bruttobetrag. Eine Rechnung braucht außerdem Pflichtangaben wie Rechnungsnummer, Datum, Anschrift und die Steuer.",
    "Im Praxiseinsatz vergleicht man Lösungen anhand von <strong>Kriterien</strong>: Sind Eingabefehler ausgeschlossen? Ist die Druckausgabe klar gegliedert? Kommen mehrere Benutzer gleichzeitig zurecht? Sind die Daten gesichert und vor Unbefugten geschützt? Rückmeldungen an andere Gruppen sind sachlich, nennen Stärken zuerst und begründen Verbesserungsvorschläge.",
  ],
  example:
    "<p>Rechnung 104 für Weiß: Maus 3 · 19,90 € = 59,70 €, Lautsprecher 2 · 29,90 € = 59,80 €. Netto: 119,50 €. USt 19 %: 119,50 € · 0,19 = 22,705 € ≈ 22,71 €. Brutto: 142,21 €.</p>",
  rule:
    "Ein Bericht beruht auf einer Abfrage. Detailbereich: einmal je Datensatz; Gruppenfuß: Summen je Gruppe, z. B. je Rechnung. Brutto = Netto + 19 % Umsatzsteuer.",
  terms: [
    ["Detailbereich", "wird für jeden Datensatz einmal gedruckt."],
    ["Gruppenkopf und Gruppenfuß", "stehen vor und nach jeder Gruppe, z. B. jeder Rechnung."],
    ["Brutto", "Netto · 1,19 bei 19 % Umsatzsteuer."],
  ],
  quiz: [
    "In welchem Bereich steht die Summe einer einzelnen Rechnung, wenn der Bericht nach Rechnungsnummer gruppiert ist?",
    "im Gruppenfuß der Rechnungsnummer",
    "im Detailbereich",
    "im Seitenkopf",
    "Der Gruppenfuß erscheint einmal am Ende jeder Gruppe, also nach den Positionen einer Rechnung.",
  ],
  stations: [
    {
      goal: "Setze die Rechnungssumme (Netto, USt, Brutto) in den richtigen Bereich.",
      options: ["Detailbereich", "Gruppenfuß BNr", "Seitenfuß"],
      outcomes: [
        "Die „Summe“ steht nach jeder Position und enthält nur diese.",
        "Richtig: Nach den Positionen von Rechnung 104 stehen 119,50 € netto, 22,71 € USt, 142,21 € brutto.",
        "Die Summe mischt alle Rechnungen, die zufällig auf derselben Seite stehen.",
      ],
      success: 1,
      draw: (choice) => berichtMock(choice, 0),
    },
    {
      goal: "Berechne im Detailbereich den Positionsbetrag.",
      options: ["=[Menge]*[Preis]", "=Summe([Preis])", "=[Preis]"],
      outcomes: [
        "Richtig: Maus 3 · 19,90 € = 59,70 €.",
        "Eine Summe gehört in einen Gruppen- oder Berichtsfuß.",
        "Der Einzelpreis ist kein Positionsbetrag, wenn mehr als ein Stück bestellt ist.",
      ],
      success: 0,
      draw: (choice) => berichtMock(choice, 1),
    },
    {
      goal: "Gib einer anderen Gruppe eine hilfreiche Rückmeldung zu ihren Lösungen.",
      options: ["„Lösung B ist schlecht.“", "Kriterien vergleichen, Stärken nennen, Vorschlag begründen", "Keine Rückmeldung geben"],
      outcomes: [
        "Ein Urteil ohne Begründung hilft beim Verbessern nicht.",
        "Richtig: Die Rückmeldung ist sachlich, wertschätzend und nachvollziehbar.",
        "Die Chance zur Verbesserung bleibt ungenutzt.",
      ],
      success: 1,
      draw: (choice) => berichtMock(choice, 2),
    },
  ],
  numeric: [
    numeric("rechnung", (rng, level) => {
      if (level === 1) {
        const netto = rng.pick([80, 120, 250, 99.5, 410, 64.2]);
        const { ust, brutto } = rechnung([{ bez: "Summe", menge: 1, preis: netto }]);
        return {
          prompt: `Eine Rechnung hat den Nettobetrag ${euro(netto)} €. Wie hoch ist der Bruttobetrag bei 19 % Umsatzsteuer?`,
          given: [`Netto: ${euro(netto)} €`, "Umsatzsteuersatz: 19 %"],
          formulaHint: "USt = Netto · 0,19; Brutto = Netto + USt (oder Netto · 1,19).",
          fields: [numberField("Brutto =", brutto, "€", 2, [{ value: ust, hint: "Das ist nur die Umsatzsteuer. Brutto ist Netto plus Umsatzsteuer." }])],
          steps: [`USt: ${euro(netto)} € · 0,19 = ${euro(ust)} €`, `Brutto: ${euro(netto)} € + ${euro(ust)} €`, `<strong>${euro(brutto)} €</strong>`],
        };
      }
      const pool = ARTIKEL.map((a) => ({ bez: a.bezeichnung, preis: a.preis }));
      const a = rng.pick(pool);
      const b = rng.pick(pool.filter((p) => p.bez !== a.bez));
      const positionen = [{ ...a, menge: rng.int(2, 5) }, { ...b, menge: rng.int(1, 3) }];
      const { netto, ust, brutto } = rechnung(positionen);
      return {
        prompt: `Ein Bericht soll die Rechnung für ${positionen.map((p) => `${p.menge} · ${p.bez} (${euro(p.preis)} € netto)`).join(" und ")} drucken. Welcher Bruttobetrag steht im Gruppenfuß?`,
        given: [],
        fields: [numberField("Brutto =", brutto, "€", 2, [{ value: netto, hint: "Das ist der Nettobetrag; die Umsatzsteuer fehlt noch." }])],
        steps: [
          `Positionen: ${positionen.map((p) => `${p.menge} · ${euro(p.preis)} = ${euro(p.menge * p.preis)}`).join("; ")}; Netto ${euro(netto)} €.`,
          `USt 19 %: ${euro(ust)} €.`,
          `<strong>${euro(brutto)} €</strong>`,
        ],
      };
    }),
  ],
  guided: [
    ["Welcher Bereich wird für jeden Datensatz einmal gedruckt?", "der Detailbereich", "der Berichtskopf", "der Seitenfuß", "Der Detailbereich wiederholt sich je Datensatz.", "Was ist bei 5 Positionen 5-mal da?"],
    ["Wo steht der Firmenname, der auf jeder Seite oben erscheinen soll?", "im Seitenkopf", "im Detailbereich", "im Gruppenfuß", "Der Seitenkopf erscheint auf jeder Seite oben.", "Was wiederholt sich je Seite?"],
    ["Worauf beruht ein Bericht, der nur offene Rechnungen druckt?", "auf einer Abfrage mit passender Bedingung", "auf einem Formular", "auf dem Beziehungsfenster", "Die Abfrage liefert genau die gewünschten Datensätze.", "Woher kommen gefilterte Daten?"],
    ["Wie berechnet man aus dem Nettobetrag den Bruttobetrag bei 19 % USt?", "Netto · 1,19", "Netto · 0,19", "Netto : 1,19", "Brutto = Netto + 0,19 · Netto = 1,19 · Netto.", "Netto plus Steuer …"],
  ],
  transfer: [
    ["Ein Lieferschein soll je Kunde eine neue Seite beginnen. Was stellst du ein?", "Gruppierung nach Kunde mit Seitenumbruch im Gruppenkopf oder -fuß", "eine Sortierung nach Preis", "einen zweiten Detailbereich", "Gruppierung trennt die Kunden; der Seitenumbruch sorgt für je eine Seite.", "Wie trennt ein Bericht Kunden voneinander?"],
    ["Eine Rechnung zeigt den Bruttobetrag 119,00 €. Wie hoch war der Nettobetrag bei 19 % USt?", "100,00 €", "96,39 €", "119,00 €", "Netto = Brutto : 1,19 = 100 €.", "Rechne die Steuer heraus, nicht ab."],
    ["Zwei Gruppen haben Rechnungsberichte gebaut. Welche Rückmeldung ist hilfreich?", "„Die Gruppierung nach BNr ist klar. Die Summe steht aber im Seitenfuß; im Gruppenfuß gilt sie je Rechnung.“", "„Gefällt mir nicht.“", "„Macht es wie wir.“", "Hilfreich ist sachlich, konkret und begründet.", "Woran erkennt man eine hilfreiche Rückmeldung?"],
    ["Ein Bericht über alle Bestellungen soll am Ende den Gesamtumsatz zeigen. Welcher Bereich?", "der Berichtsfuß", "der Gruppenkopf", "der Detailbereich", "Der Berichtsfuß erscheint einmal am Ende des Berichts.", "Wo steht etwas einmal am Schluss?"],
  ],
});
