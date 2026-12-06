import { esc } from "./workshop";

type Step = [label: string, detail: string];

const sequences: Record<string, { title: string; steps: Step[] }> = {
  "erinnern-und-orientieren": {
    title: "Vom Zeugnis zur Darstellung",
    steps: [
      ["Quelle", "Dokument, Bild oder Objekt mit Herkunft und Entstehungszweck"],
      ["Auswahl", "Eine Darstellung wählt Zeit, Personen und Perspektiven"],
      ["Narration", "Befunde werden verbunden und erklärt"],
      ["Prüfung", "Belege, Lücken und alternative Deutungen bleiben sichtbar"],
    ],
  },
  "digitale-geschichtsnarrationen": {
    title: "Vier Fragen an eine digitale Darstellung",
    steps: [
      ["Herkunft", "Wer hat Urheberrechte, Daten und Kontext veröffentlicht?"],
      ["Ausschnitt", "Was beginnt davor, was folgt danach?"],
      ["Belege", "Führen Links und Signaturen zu Originalen?"],
      ["Ziel", "Welche Wirkung oder politische Absicht wird angestrebt?"],
    ],
  },
  "mittelalter-im-heute": {
    title: "Mittelalterbild und Forschung",
    steps: [
      ["Populäre Form", "Spiel, Film, Fest oder Roman"],
      ["Funktion", "Heute Spannung, Identifikation oder Gemeinschaft erzeugen"],
      ["Forschungsfrage", "Region, Zeit, soziale Gruppe und Quellenlage klären"],
      ["Vergleich", "Gesicherte Befunde und Fantasie ausdrücklich trennen"],
    ],
  },
  "koloniale-erinnerung": {
    title: "Vom Objekt zur verantwortlichen Entscheidung",
    steps: [
      ["Provenienz", "Entstehung und Erwerb untersuchen"],
      ["Perspektiven", "Kolonisierte Gesellschaften und heutige Anspruchsträger beteiligen"],
      ["Gegenwart", "Wirkung im öffentlichen Raum erklären"],
      ["Maßnahme", "Kontext, Rückgabe oder Änderung begründet entscheiden"],
    ],
  },
  "holocaust-erinnern": {
    title: "Erinnerungsformen im Vergleich",
    steps: [
      ["Biografie", "Name, Ort und Leben einer verfolgten Person"],
      ["Gemeinsamer Ort", "Öffentliches Mahnen und gemeinsames Gedenken"],
      ["Film und Digitales", "Zeugnis zugänglich machen, Rekonstruktion kennzeichnen"],
      ["Verantwortung", "Täter, Strukturen und Folgen historisch genau einordnen"],
    ],
  },
  "holocaustleugnung": {
    title: "Falschbehauptung nicht verstärken, sondern prüfen",
    steps: [
      ["Behauptung", "Knapp benennen, ohne Wiederholungen zu vervielfachen"],
      ["Methode", "Ausschnitt, Zahlenmanipulation oder erfundene Quelle erkennen"],
      ["Beleg", "Unabhängige Quellenarten und Provenienz vergleichen"],
      ["Reaktion", "Sachlich korrigieren, Betroffene schützen, wenn nötig melden"],
    ],
  },
  "ddr-zeitzeugnisse": {
    title: "Erinnerung im Quellenvergleich",
    steps: [
      ["Interview", "Individuelle Wahrnehmung und spätere Deutung"],
      ["Bericht", "Institutionelle Perspektive und Dokumentationszweck"],
      ["Kontext", "Biografie, Entstehungszeit und politische Lage"],
      ["Zusammenspiel", "Erleben und Ereignisverlauf mit verschiedenen Quellen verbinden"],
    ],
  },
  "individuelles-kollektives-gedaechtnis": {
    title: "Zwei Formen des Gedächtnisses",
    steps: [
      ["Individuell", "Eigene Erlebnisse werden erzählt und verändert"],
      ["Kollektiv", "Gruppen wählen gemeinsame Bezugspunkte und Rituale"],
      ["Einfluss", "Schulen, Medien, Vereine und Institutionen steuern Sichtbarkeit"],
      ["Prüfung", "Erinnerung mit dokumentierten Befunden vergleichen"],
    ],
  },
  "grunddaten-erinnern": {
    title: "Daten werden zu Orientierung",
    steps: [
      ["Datum", "Ereignis und Zeitraum korrekt benennen"],
      ["Akteure", "Handelnde und Betroffene unterscheiden"],
      ["Folgen", "Kurzfristige und langfristige Wirkungen prüfen"],
      ["Erinnerung", "Heutige Bedeutung und öffentliche Auswahl diskutieren"],
    ],
  },
  "migration-grundlagen": {
    title: "Migration als mehrdimensionaler Prozess",
    steps: [
      ["Ursachen", "Arbeit, Politik, Religion, Familie, Sicherheit und Umwelt"],
      ["Form", "Binnen-, internationale, dauerhafte oder zeitweise Bewegung"],
      ["Weg", "Routen, Grenzen, Netzwerke und Regeln"],
      ["Folgen", "Veränderungen in Herkunft, unterwegs und bei der Aufnahme"],
    ],
  },
  "migration-glaubensflucht": {
    title: "Glaubensflucht und Aufnahme",
    steps: [
      ["Druck", "Religiöse und politische Verfolgung im Herkunftsterritorium"],
      ["Route", "Wege über Grenzen und Vermittlungsnetzwerke"],
      ["Aufnahme", "Fürsten und Gemeinden verfolgen eigene Interessen"],
      ["Veränderung", "Gewerbe, Siedlung und religiöses Leben im Aufnahmeort"],
    ],
  },
  "bayern-19-jahrhundert": {
    title: "Drei Orte eines Migrationsweges",
    steps: [
      ["Herkunft", "Familien, Arbeit und politische Lage verändern sich"],
      ["Unterwegs", "Informationen, Transport, Kosten und Grenzen bestimmen den Weg"],
      ["Aufnahme", "Arbeit und Infrastruktur werden neu geordnet"],
      ["Verbindung", "Briefe, Geld, Besuche und Rückkehr halten Beziehungen"],
    ],
  },
  "biografien-gewaltmigration": {
    title: "Biografie im Quellenvergleich",
    steps: [
      ["Lage", "Verfolgung, Zwang und verfügbare Handlungswege"],
      ["Verwaltung", "Registrierung und Kontrolle aus Behördenperspektive"],
      ["Person", "Brief oder Zeugnis zu Erleben, Beziehungen und Verlust"],
      ["Lücken", "Fehlende Informationen niemals mit Spekulation füllen"],
    ],
  },
  "integration-nach-1945": {
    title: "Bedingungen von Teilhabe",
    steps: [
      ["Recht", "Sicherer Status, Gleichbehandlung und politische Beteiligung"],
      ["Alltag", "Arbeit, Wohnung, Bildung und Gesundheit"],
      ["Sprache", "Zugang und Verständigung als gemeinsame Aufgabe"],
      ["Anerkennung", "Selbstorganisation, Begegnung und veränderbare Institutionen"],
    ],
  },
  "migrationsdaten-begriffe": {
    title: "Daten und Begriffe zusammenführen",
    steps: [
      ["Zeit", "Datum oder Zeitraum präzise bestimmen"],
      ["Begriff", "Rechtliche und historische Bedeutung unterscheiden"],
      ["Handlung", "Freiwilligkeit, Flucht und Zwang nicht vermischen"],
      ["Folge", "Herkunft, Weg und Aufnahme gemeinsam betrachten"],
    ],
  },
};

export const hasVisual = (id: string): boolean => id in sequences;

export function renderVisual(id: string, _selected = 0): string {
  const sequence = sequences[id];
  if (!sequence) return "";
  return `<figure class="history-visual"><figcaption><strong>${esc(sequence.title)}</strong></figcaption>
    <ol class="history-steps">${sequence.steps.map(([label, detail]) =>
      `<li><strong>${esc(label)}</strong><span>${esc(detail)}</span></li>`,
    ).join("")}</ol>
  </figure>`;
}
