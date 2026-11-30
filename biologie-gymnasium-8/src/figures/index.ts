import { esc } from "../workshop";
import { ear, eyeScene, neuron, placenta, receptors } from "./body";
import { flow, lineChart, table } from "./draw";
import { fish, riverScene, successionScene } from "./field";

interface FigureDef {
  title: string;
  caption: string;
  draw: () => string;
}

const fig = (title: string, caption: string, draw: () => string): FigureDef => ({
  title,
  caption,
  draw,
});

export const investigation: Array<[string, string]> = [
  ["Beobachtung", "Asseln sitzen unter der Hecke."],
  ["Frage", "Spielt Feuchtigkeit eine Rolle?"],
  ["Hypothese", "Asseln bevorzugen feuchte Plätze."],
  ["Vergleich", "Nur Feuchtigkeit verändern."],
  ["Auswertung", "Daten mit der Vorhersage vergleichen."],
];
export const pollinatorDays = ["Tag 1", "Tag 2", "Tag 3"];
export const pollinatorCounts = [4, 7, 6];

export const cycleHeadings = ["Abschnitt", "Signal", "Eierstock", "Gebärmutter"];
export const cycle: string[][] = [
  [
    "Blutung und Reifung",
    "FSH nimmt zu",
    "Ein Follikel beginnt zu reifen",
    "Ein Teil der Schleimhaut wird abgestoßen",
  ],
  ["Reifer Follikel", "Östrogene nehmen zu", "Der Follikel wächst", "Die Schleimhaut wächst"],
  [
    "Eisprung",
    "LH steigt stark an",
    "Die Eizelle gelangt in den Eileiter",
    "Die Schleimhaut ist aufgebaut",
  ],
  [
    "Gelbkörper",
    "Progesteron steigt",
    "Der Gelbkörper bildet sich",
    "Die Schleimhaut bleibt vorbereitet",
  ],
  [
    "Ohne Schwangerschaft",
    "Östrogene und Progesteron sinken",
    "Der Gelbkörper bildet sich zurück",
    "Eine neue Blutung beginnt",
  ],
];

export const contraception: string[][] = [
  [
    "Kondom",
    "Barriere für Spermien",
    "Senkt das Risiko vieler STI",
    "Bei jedem Kontakt korrekt anwenden",
  ],
  ["Viele Pillen", "Hemmen hormonell den Eisprung", "Kein STI-Schutz", "Regelmäßige Einnahme"],
  [
    "Kupferspirale",
    "Kupfer beeinträchtigt Spermien",
    "Kein STI-Schutz",
    "Langfristig, ärztlich eingesetzt",
  ],
];

export const reflex: Array<[string, string]> = [
  ["Reiz", "Heiße Oberfläche"],
  ["Aufnahme", "Sinneszelle in der Haut"],
  ["Afferent", "Signal zum Rückenmark"],
  ["Verschaltung", "Signal wird im Rückenmark übertragen"],
  ["Efferent", "Signal zum Muskel"],
  ["Reaktion", "Hand wird zurückgezogen"],
];

export const addiction: Array<[string, string]> = [
  ["Auslöser", "Zum Beispiel Streit"],
  ["Verlangen", "Erwartete Entlastung"],
  ["Verhalten", "Ein vertrautes Muster"],
  ["Kurze Wirkung", "Vorübergehende Erleichterung"],
  ["Spätere Folgen", "Neue Belastung kann zum Auslöser werden"],
];

export const materialFlow: Array<[string, string]> = [
  ["Rohstoffgewinnung", "Metalle und weitere Rohstoffe gewinnen"],
  ["Produktion", "Bauteile und Geräte herstellen"],
  ["Transport", "Produktionsorte und Handel verbinden"],
  ["Nutzung", "Pflegen, reparieren, weitergeben"],
  ["Rücknahme", "Funktionierende Geräte und Materialien zurückgewinnen"],
];

export const FIGURES: Record<string, FigureDef> = {
  forschungsfrage: fig(
    "Der Weg zur Erklärung",
    "Beobachtungen können eine neue Frage auslösen. Mehrere vergleichbare Durchgänge machen den Schluss prüfbar.",
    () => flow(investigation),
  ),
  bestimmen: fig(
    "Ausschnitt eines Bestimmungsschlüssels",
    "Der Ausschnitt unterscheidet drei Beispielgruppen. Für eine genaue Artbestimmung brauchst du weitere Merkmale.",
    () =>
      table(
        "Beispiele vom Teich",
        ["Start", "Nächstes Merkmal", "Zuordnung"],
        [
          ["Sechs Beine", "Läuft auf der Wasseroberfläche", "Wasserläufer"],
          ["Sechs Beine", "Schwimmt meist mit dem Rücken nach unten", "Rückenschwimmer"],
          ["Keine Beine", "Weicher Fuß und Gehäuse", "Wasserschnecke"],
        ],
      ),
  ),
  daten: fig(
    "Dieselben Werte in einer Tabelle",
    "Die Zeitspanne pro Zählung war gleich. Die Werte sind erfunden und eignen sich zum Vergleichen der Darstellungen.",
    () =>
      table(
        "Blütenbesuche",
        ["Zählung", "Besuche pro 10 min"],
        pollinatorDays.map((day, i) => [day, String(pollinatorCounts[i])]),
      ),
  ),
  "modelle-quellen": fig(
    "Drei Darstellungen eines Auges",
    "Wähle das Modell anhand der Frage und achte darauf, welche Teile es weglässt.",
    () =>
      table(
        "Modelle zum Auge",
        ["Darstellung", "Geeignet für", "Grenze"],
        [
          [
            "Schnittzeichnung",
            "Lage von Linse und Netzhaut",
            "Keine Veränderungen im Lauf der Zeit",
          ],
          ["Linse und Schirm", "Lage des scharfen Bilds", "Keine Nervensignale"],
          [
            "Flussdiagramm",
            "Reihenfolge vom Reiz zur Wahrnehmung",
            "Keine genauen Formen und Entfernungen",
          ],
        ],
      ),
  ),
  abwaegen: fig(
    "Eine Entscheidung für das Schulfest",
    "Die beste Option hängt davon ab, welche Folgen vor Ort wie stark ins Gewicht fallen.",
    () =>
      table(
        "Handlungsoptionen für das Schulfest",
        ["Option", "Nutzen", "Aufwand"],
        [
          [
            "Boxen leiser einstellen",
            "Geringerer Pegel im ganzen Raum",
            "Ton einstellen und prüfen",
          ],
          [
            "Ruhebereich einrichten",
            "Rückzug für empfindliche Personen",
            "Platz abseits der Boxen",
          ],
          ["Pausen ankündigen", "Kürzere ununterbrochene Belastung", "Programm abstimmen"],
        ],
      ),
  ),
  reizreaktion: fig(
    "Bau einer Nervenzelle",
    "Dendriten empfangen Signale. Entlang des Axons laufen elektrische Impulse zu den Endknöpfchen.",
    neuron,
  ),
  auge: fig(
    "Scharfstellen in der Nähe",
    "Im Modell bündelt die stärker gekrümmte Augenlinse das Licht eines nahen Gegenstands auf der Netzhaut.",
    () => eyeScene("normal", "kein", true, 2),
  ),
  wahrnehmung: fig(
    "Vom Licht zur Wahrnehmung",
    "Die Netzhaut verarbeitet Signale bereits, bevor sie über den Sehnerv das Gehirn erreichen.",
    () =>
      flow([
        ["Licht", "Trifft auf die Netzhaut"],
        ["Netzhaut", "Stäbchen und Zapfen reagieren auf Licht"],
        ["Sehnerv", "Leitet elektrische Impulse weiter"],
        ["Gehirn", "Verarbeitet Signale im Kontext"],
      ]),
  ),
  gehoer: fig(
    "Der Weg des Schalls durch das Ohr",
    "Gehörgang und Gehörknöchelchen übertragen Schwingungen; Haarzellen in der Hörschnecke reagieren darauf.",
    ear,
  ),
  hormone: fig(
    "Ein Blutstrom, unterschiedliche Zielzellen",
    "Im Schlüssel-Schloss-Modell passt Hormon A nur in Rezeptoren mit der passenden Form.",
    () => receptors("a"),
  ),
  blutzucker: fig(
    "Zwei Rückkopplungen",
    "Die Reaktion wirkt jeweils der Änderung des Blutzuckerspiegels entgegen.",
    () =>
      table(
        "Hormonelle Blutzuckerregulation",
        ["Änderung", "Signal", "Wirkung"],
        [
          ["Blutzucker steigt", "Insulin", "Aufnahme und Speicherung ↑ · Blutzucker sinkt"],
          ["Blutzucker sinkt", "Glukagon", "Glukoseabgabe aus der Leber ↑ · Blutzucker steigt"],
        ],
      ),
  ),
  stress: fig(
    "Nervensignale und Hormone wirken zusammen",
    "Das Modell zeigt einen möglichen Verlauf. Körperreaktionen und Erholungsdauer unterscheiden sich.",
    () =>
      flow([
        ["Reiz und Bewertung", "Eine Situation wirkt herausfordernd"],
        ["Sympathikus", "Rasche Aktivierung über Nerven"],
        ["Adrenalin", "Aus dem Nebennierenmark ins Blut"],
        ["Organe reagieren", "Herzschlag und Atmung beschleunigen sich"],
        ["Erholung", "Der Parasympathikus unterstützt die Rückkehr zur Ruhe"],
      ]),
  ),
  pubertaet: fig(
    "Veränderungen auf verschiedenen Ebenen",
    "Die Beispiele bilden keinen Zeitplan. Körper und Erleben entwickeln sich unterschiedlich.",
    () =>
      table(
        "Pubertät und Selbstbild",
        ["Ebene", "Beispiele", "Einfluss"],
        [
          ["Körper", "Wachstum, Stimme, Menstruation", "Hormonelle Signale"],
          [
            "Erleben",
            "Gefühle, Freundschaften, Selbstständigkeit",
            "Hormone, Erfahrungen und Umgebung",
          ],
          [
            "Selbstbild",
            "Vorstellungen vom eigenen Aussehen",
            "Persönliche Erfahrungen und Medien",
          ],
        ],
      ),
  ),
  zyklus: fig(
    "Eierstock und Gebärmutter im Vergleich",
    "Eine vereinfachte Folge ohne feste Tageszahlen. Die tatsächliche Dauer der Phasen kann abweichen.",
    () => table("Phasen und Hormone", cycleHeadings, cycle),
  ),
  schwangerschaft: fig(
    "Stoffaustausch an der Plazenta",
    "Die Nabelschnur verbindet die kindlichen Gefäße mit dem Kind. Die Darstellung zeigt Richtungen, keine Stoffmengen.",
    () => placenta(),
  ),
  verhuetung: fig(
    "Unterschiedliche Eigenschaften im Vergleich",
    "Die drei Beispiele unterscheiden sich in Mechanismus, Anwendung und zusätzlichem STI-Schutz.",
    () =>
      table(
        "Vergleich der Methoden",
        ["Methode", "Wirkung", "STI-Schutz", "Anwendung"],
        contraception,
      ),
  ),
  sti: fig(
    "Übertragungsweg und Schutz zusammen betrachten",
    "Mehrere Maßnahmen können sich ergänzen. Ein Test kann eine Infektion abklären.",
    () =>
      table(
        "Übertragungswege und Schutz",
        ["Beispiel", "Möglicher Weg", "Schutzbeispiel"],
        [
          ["HIV", "Bestimmte infektiöse Körperflüssigkeiten", "Kondom als Barriere"],
          ["HPV", "Enger Haut- oder Schleimhautkontakt", "Impfung gegen viele relevante HPV-Typen"],
          ["Hepatitis B", "Unter anderem infektiöse Körperflüssigkeit", "Impfung"],
        ],
      ),
  ),
  selbstbestimmung: fig(
    "Auf Grenzverletzungen im Chat reagieren",
    "Unterstütze die betroffene Person darin, die nächsten Schritte selbst zu entscheiden.",
    () =>
      flow([
        ["Wahrnehmen", "Abwertende Nachricht oder Druck erkennen"],
        ["Unterstützen", "Betroffene Person fragen, was sie braucht"],
        ["Handeln", "Blockieren oder melden und vertraute Person hinzuholen"],
      ]),
  ),
  attrappen: fig(
    "Ein verändertes Merkmal",
    "Im Vergleich behält die graue Attrappe dieselbe Form und Größe. So lässt sich die Bauchfarbe getrennt untersuchen.",
    () => fish(true),
  ),
  praegung: fig(
    "Bereitschaft und Erfahrung",
    "Frühes Folgen und die Wahl eines vertrauten Objekts geben Hinweise auf verschiedene Anteile.",
    () =>
      flow([
        ["Ausgangslage", "Jungtiere bringen eine Bereitschaft zum Folgen mit"],
        ["Frühe Erfahrung", "Gruppen erleben unterschiedliche bewegte Objekte"],
        ["Vergleich", "Welche Objekte ziehen später welche Gruppen an?"],
      ]),
  ),
  konditionierung: fig(
    "Zwei Arten von Verknüpfung",
    "Die gelernte Vorhersage kann einen Reflex auslösen. Die Folge einer Handlung kann verändern, wie oft sie auftritt.",
    () =>
      table(
        "Klassische und operante Konditionierung",
        ["Lernform", "Wird verknüpft", "Beobachtbares Ergebnis"],
        [
          ["Klassisch", "Ton und Futter", "Ton kann Speichelfluss auslösen"],
          ["Operant", "Hinsetzen und Belohnung", "Hund setzt sich häufiger"],
        ],
      ),
  ),
  "genuss-abhaengigkeit": fig(
    "Merkmale aus zwei fiktiven Fällen",
    "Hinweise können sich überlagern. Eine Einschätzung stützt sich auf mehrere Beobachtungen und ihre Folgen.",
    () =>
      table(
        "Genuss und wiederholter Kontrollverlust",
        ["Merkmal", "Person A", "Person B"],
        [
          ["Stopp", "Kann wie geplant aufhören", "Scheitert wiederholt am Aufhören"],
          ["Andere Interessen", "Bleiben Teil des Alltags", "Wichtige Termine fallen häufig weg"],
          ["Umgang mit Folgen", "Reagiert auf Probleme", "Setzt trotz Problemen fort"],
        ],
      ),
  ),
  suchtkreislauf: fig(
    "Mögliche Folgen auf drei Ebenen",
    "Die Ebenen beeinflussen sich gegenseitig. Ausprägung und Verlauf sind individuell.",
    () =>
      table(
        "Mögliche Suchtfolgen",
        ["Ebene", "Beispiel"],
        [
          ["Körperlich", "Schlafprobleme oder Organschäden"],
          ["Psychisch", "Belastung durch starkes Verlangen"],
          ["Sozial", "Konflikte, Rückzug und verpasste Termine"],
        ],
      ),
  ),
  lebenskompetenzen: fig(
    "Aus einer Drucksituation herausfinden",
    "Die Schritte können sich wiederholen. Rückhalt hilft auch schon vor dem nächsten schwierigen Moment.",
    () =>
      flow([
        ["Spüren", "Eigene Grenzen und Gefühle bemerken"],
        ["Benennen", "»Ich möchte das nicht.«"],
        ["Optionen finden", "Pausieren, gehen oder Hilfe holen"],
        ["Rückhalt nutzen", "Mit einer vertrauten Person sprechen"],
      ]),
  ),
  sukzession: fig(
    "Ein späterer Zustand der Kiesbank",
    "Pioniere und Weiden können unter geeigneten Bedingungen gemeinsam wachsen. Hochwasser kann neue offene Stellen schaffen.",
    () => successionScene("weiden"),
  ),
  renaturierung: fig(
    "Der eng eingefasste Fluss",
    "Deiche nahe am Bett lassen wenig Raum für flächige Überflutung. Die Skizze rechnet keine Abflussmengen aus.",
    () => riverScene("eng", true),
  ),
  stoffstroeme: fig(
    "Vom Erz zum Altgerät",
    "Persönliche Entscheidungen wirken bei Nutzung und Rückgabe. Politische und gemeinsame Entscheidungen können auch Gewinnung und Produktion beeinflussen.",
    () => flow(materialFlow),
  ),
};

export function pollinatorChart(mode: "line" | "dots" | "bars"): string {
  return lineChart(
    "Übungsdaten zu Blütenbesuchen",
    "Zähltag",
    "Besuche je 10 min",
    pollinatorDays,
    pollinatorCounts,
    [0, 2, 4, 6, 8],
    mode,
  );
}

export function renderFigure(id: string): string {
  const figure = FIGURES[id];
  if (!figure) return "";
  return `<figure class="lesson-figure">${figure.draw()}<figcaption><strong>${esc(figure.title)}</strong> ${esc(figure.caption)}</figcaption></figure>`;
}
