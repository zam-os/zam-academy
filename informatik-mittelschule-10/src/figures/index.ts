import { arrow, label, panel, part, svg } from "./draw";

type Node = [title: string, detail: string, description: string];

interface Figure {
  title: string;
  caption: string;
  draw: () => string;
  defaultPartTitle: string;
  defaultPartInfo: string;
}

const colors = ["fig-box-teal", "fig-box-amber", "fig-box-violet"];

function node(x: number, y: number, index: number, content: Node): string {
  const [title, detail, description] = content;
  return part(`node-${index}`, title, description,
    panel(x, y, 122, 60, colors[index]) +
    label(x + 61, y + 24, title, "fig-lbl fig-strong") +
    label(x + 61, y + 43, detail, "fig-lbl fig-small"),
    index === 0,
  );
}

function diagram(title: string, nodes: [Node, Node, Node], layout: "sequence" | "relation" | "choice" = "sequence"): Figure {
  return {
    title,
    caption: "Wähle einen Teil der Grafik.",
    defaultPartTitle: nodes[0][0],
    defaultPartInfo: nodes[0][2],
    draw: () => {
      if (layout === "relation") {
        return svg(440, 152, title,
          arrow(137, 40, 295, 64) +
          arrow(137, 112, 295, 88) +
          label(152, 34, "1") + label(279, 54, "n") +
          label(152, 127, "1") + label(279, 105, "n") +
          node(12, 10, 0, nodes[0]) + node(12, 82, 1, nodes[1]) + node(302, 46, 2, nodes[2]),
        );
      }
      if (layout === "choice") {
        return svg(440, 152, title,
          arrow(137, 71, 295, 44) + arrow(137, 81, 295, 108) +
          node(12, 46, 0, nodes[0]) + node(302, 10, 1, nodes[1]) + node(302, 82, 2, nodes[2]),
        );
      }
      return svg(440, 94, title,
        arrow(130, 47, 157, 47) + arrow(283, 47, 310, 47) +
        node(6, 17, 0, nodes[0]) + node(159, 17, 1, nodes[1]) + node(312, 17, 2, nodes[2]),
      );
    },
  };
}

export const FIGURES: Record<string, Figure> = {
  bestand: diagram("Von Daten zur Auskunft", [
    ["Datenbank", "Bücher · Ausleihen", "Der Buchbestand enthält auch Bücher, zu denen es noch keinen Ausleihvorgang gibt."],
    ["DBMS", "speichern · abfragen", "Die Software verwaltet die Daten und beantwortet mit einer Abfrage eine konkrete Frage."],
    ["Auskunft", "z. B. offene Ausleihen", "Das Ergebnis zeigt genau die Zeilen und Spalten, die für die Frage gebraucht werden."],
  ]),
  beziehung: diagram("ER-Diagramm der Bücherei", [
    ["BUCH", "Titel · Kategorie", "Ein Buch kann in keiner, einer oder mehreren Ausleihen vorkommen."],
    ["PERSON", "Personen-ID · Name", "Eine Person kann mehrere Ausleihen haben."],
    ["AUSLEIHE", "Ausleih-ID · Status", "Jeder Ausleihvorgang verbindet genau ein Buch und eine Person."],
  ], "relation"),
  schluessel: diagram("Welcher Schlüssel gehört wohin?", [
    ["BUCH", "PK · buch_id = 4", "Primärschlüssel der Tabelle BUCH. Im Buchbestand steht die 4 genau einmal."],
    ["Verweis", "4 → Buch 4", "SQLite prüft beim Eintragen, ob es zum Fremdschlüssel einen passenden Primärschlüssel gibt."],
    ["AUSLEIHE", "FK · buch_id = 4", "Die Buch-ID in der Ausleihtabelle ist ein Fremdschlüssel. Bei mehreren Ausleihen kann sie sich wiederholen."],
  ]),
  abfrage: diagram("Drei Entscheidungen in einer Abfrage", [
    ["JOIN", "Buch + Vorgang", "Die Buch-ID führt Ausleihe und Buchtitel in einer Ergebniszeile zusammen."],
    ["WHERE", "Sachbuch UND offen", "Die Zeile muss beide Bedingungen erfüllen. Mit ODER würde mindestens eine genügen."],
    ["SELECT", "Titel · Status", "Die Ausgabe enthält die Spalten, die du im SELECT-Teil nennst."],
  ]),
  formular: diagram("Vom Formularfeld zum Parameter", [
    ["Formular", "Kategorie: Sachbuch", "Das Feld bietet Kategorien in verständlicher Sprache zur Auswahl an."],
    ["Bindung", "$kategorie", "Die Anwendung übergibt den gewählten Suchwert getrennt von der Abfrage."],
    ["Treffer", "passende Ausleihen", "Mit „Roman“ kannst du dieselbe Abfrage mit einem anderen Wert ausführen."],
  ]),
  vergleich: diagram("Vom Auftrag zum Werkzeug", [
    ["Auftrag", "Was möchtest du tun?", "Prüfe, ob eine Berechnung auf einer Liste genügt oder mehrere Bestände dauerhaft verknüpft werden sollen."],
    ["Tabelle", "rechnen · darstellen", "Bei der Auswertung einer einzelnen Umfrage unterstützen Zellformeln und Diagramme."],
    ["Datenbank", "verknüpfen · abfragen", "Bei laufenden Ausleihen helfen geprüfte Verweise und Abfragen über mehrere zusammengehörige Tabellen."],
  ], "choice"),
  anwendung: diagram("Datenfluss in der Bücherei-Auskunft", [
    ["Eingabe", "Kategorie: Roman", "Beim Start liest die App die ausgewählte Kategorie."],
    ["Verarbeitung", "Abfrage in SQLite", "Das DBMS verknüpft Buch und Ausleihe und filtert nach der Kategorie und dem Status."],
    ["Ausgabe", "2 offene Romane", "Die App kann in der Kurzansicht die zwei Treffer zählen oder die passenden Titel als Liste anzeigen."],
  ]),
};
