import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";

export const ARBEITEN = stage(
  1,
  "arbeiten",
  "Wie Chemiker denken und arbeiten",
  "Vom Etikett zur begründeten Entscheidung",
  STAGE_ICONS.arbeiten,
  [
    {
      id: "sicherheit",
      title: "Gefahren erkennen und Abfälle trennen",
      why: "Woran erkennst du, welche Schutzmaßnahmen nötig sind?",
      explanation:
        "Lies Piktogramm, Signalwort und die H- und P-Sätze zusammen. H beschreibt eine Gefahr, P nennt Vorsichtsmaßnahmen. Die tatsächliche Gefährdung hängt auch von Menge, Konzentration und Exposition ab. Arbeite nur nach Unterweisung mit Schutzbrille und der vorgeschriebenen Schutzausrüstung.",
      example:
        "Bei der Biuret-Probe bleibt ein kupferhaltiger Rest. Auch nach dem Verdünnen ist das Kupfer noch da. Prüfe den schulischen Entsorgungsplan und nutze unter Anleitung das vorgesehene Sammelgefäß. Unklare Abfälle bleiben getrennt.",
      rule: "Lies vor dem Versuch die Betriebsanweisung und kläre auch die Entsorgung.",
      question: "Welcher Hinweis ist hier entscheidend?",
      cases: [
        [
          "H314",
          "H-Satz",
          "Verätzungsgefahr",
          "Der Satz warnt vor schweren Schäden an Haut und Augen.",
          "Das Etikett warnt vor schweren Verätzungen und Augenschäden.",
        ],
        [
          "P280",
          "P-Satz",
          "Schutzausrüstung",
          "Der Satz nennt zu tragende Schutzmittel.",
          "Du suchst die Angabe zum Tragen geeigneter Schutzhandschuhe.",
        ],
        [
          "Kupferrest",
          "Abfall",
          "Entsorgungsplan",
          "Gelöste Metallionen bleiben auch in einer klaren Lösung enthalten.",
          "Nach einer Nachweisreaktion musst du den Sammelweg für eine metallhaltige Lösung bestimmen.",
        ],
      ],
    },
    {
      id: "versuch",
      title: "Enzymaktivität fair vergleichen",
      why: "Wie trennst du den Einfluss der Wärme von anderen Ursachen?",
      explanation:
        "Eine veränderte Faltung könnte die Bindung eines Substrats stören. Hypothese: Nach starker Erwärmung und Abkühlung bleibt die Aktivität geringer. Vergleiche gleich große vorbehandelte und unbehandelte Enzymproben bei identischer Messtemperatur, gleichem pH und gleicher Substratmenge. Erfasse Produkt pro Minute und wiederhole die Messung.",
      example:
        "Die Modellwerte in µmol pro Minute liegen für die Kontrolle bei 8, 9, 7 und für die vorbehandelte Probe bei 2, 3, 1. Die Mittelwerte sind 8 und 2. Der Rückgang um 6 von 8 entspricht 75 %. Das stützt die Hypothese für diese Bedingungen. Ein falsch kalibriertes Gerät kann alle Werte systematisch verschieben.",
      rule: "Ändere einen Faktor und vergleiche Wiederholungen mit einer Kontrolle.",
      question: "Wie beurteilst du den Befund zur Hypothese?",
      cases: [
        [
          "8 gegen 2",
          "Kontrolle → Test",
          "gestützt",
          "Der Umsatz bleibt nach der Vorbehandlung deutlich kleiner.",
          "Bei sonst gleichem Ansatz sinkt der Mittelwert von 12 auf 3.",
        ],
        [
          "8 gegen 10",
          "Kontrolle → Test",
          "Vorhersage verfehlt",
          "Der Testwert liegt über dem Kontrollwert.",
          "Alle vorbehandelten Proben setzen mehr Substrat um als die Kontrollen.",
        ],
        [
          "Auch pH geändert",
          "zwei Faktoren",
          "nicht isoliert prüfbar",
          "Der pH kann die Aktivität unabhängig von der Wärme verändern.",
          "Die warme Probe wurde zusätzlich angesäuert und zeigt geringere Aktivität.",
        ],
      ],
    },
    {
      id: "modell",
      title: "Das passende Molekülmodell",
      why: "Welche Information geht beim Zeichnen verloren?",
      explanation:
        "Ein Kugel-Stab-Modell verdeutlicht räumliche Anordnung und Winkel. Die Kugeln bilden die Raumausfüllung nur grob ab. Eine Elektronendichtekarte zeigt die Verteilung der Elektronen, eine Strukturformel die Verknüpfungen. Wähle die Darstellung nach der Frage und benenne ihre Grenze.",
      example:
        "Eine Folie lässt sich dehnen. Für deine Klasse zeichnest du verschiebbare Ketten. Im Fachgespräch erklärst du, dass zwischenmolekulare Kräfte dem Gleiten entgegenwirken und kovalente Quervernetzung es begrenzt. Ein einzelnes Molekül zeigt diese Kontakte nur unvollständig.",
      rule: "Verknüpfe die Beobachtung am Stoff mit einem passenden Teilchenmodell.",
      question: "Welche Darstellung hilft am meisten?",
      cases: [
        [
          "Bindungswinkel",
          "Raum",
          "Kugel-Stab-Modell",
          "Die räumliche Ausrichtung der Bindungen ist direkt sichtbar.",
          "Du willst zwei spiegelbildliche Anordnungen durch Drehen vergleichen.",
        ],
        [
          "Elektronenverteilung",
          "Dichte",
          "Elektronendichtekarte",
          "Eine räumliche Dichte macht die Ausdehnung einer Elektronenwolke sichtbar.",
          "Du suchst Bereiche erhöhter Elektronendichte oberhalb eines Rings.",
        ],
        [
          "Kettenbeweglichkeit",
          "Netz",
          "Kettenskizze",
          "Verschiedene Stränge und ihre Verknüpfungen sind gemeinsam zu sehen.",
          "Du erklärst einer Werkstatt, warum ein vernetztes Material nicht fließt.",
        ],
      ],
    },
    {
      id: "pfeile",
      title: "Elektronenbewegungen lesen",
      why: "Wo beginnt ein Reaktionspfeil im Mechanismus?",
      explanation:
        "Erinnere dich an die Esterbildung aus C12. Nukleophile stellen ein Elektronenpaar bereit, Elektrophile nehmen es auf. Ein gebogener Pfeil beginnt am freien Paar oder an einer Bindung. Eine volle Spitze bewegt ein Paar, ein halber Pfeilkopf ein Elektron. Prüfe nach jedem Schritt Ladung und Bindungszahl.",
      example:
        "Beim Angriff auf eine Carbonylgruppe zeichnest du einen Paarpfeil vom Nukleophil zum Carbonyl-C und gleichzeitig einen von der π-Bindung zum O. So bleibt das Oktett am C erhalten. Beim homolytischen Zerfall zeichnest du dagegen zwei Einzelpfeile aus derselben Bindung.",
      rule: "Starte an der Elektronenquelle und verfolge jedes Elektron bis zum Ziel.",
      question: "Welche Bewegung passt?",
      cases: [
        [
          "Homolyse",
          "A–B → A• + •B",
          "zwei Einzelpfeile",
          "Jedes Fragment erhält ein Bindungselektron.",
          "Ein Initiator zerfällt in zwei neutrale Radikale.",
        ],
        [
          "Heterolyse",
          "A–B → A⁺ + B⁻",
          "Paarpfeil zu B",
          "Beide Bindungselektronen bleiben beim selben Partner.",
          "In der Bindung A–B nimmt B bei der Spaltung das ganze Paar mit.",
        ],
        [
          "Nukleophiler Angriff",
          "Nu → C",
          "Paar zur neuen Bindung",
          "Das freie Paar knüpft die Bindung zum elektrophilen Zentrum.",
          "Ein Alkohol-O bindet mit seinem freien Elektronenpaar an ein positiv polarisiertes C.",
        ],
      ],
    },
    {
      id: "bilanz",
      title: "Eine Werkstoffwahl begründen",
      why: "Wann ist eine Mehrwegbox die bessere Wahl?",
      explanation:
        "Lege zuerst die gleiche Leistung fest, etwa den Transport von 100 Essen. Trenne Daten von Werturteilen. Berücksichtige Material, Spülenergie, Rückwege, Kosten und Arbeitsbedingungen. Prüfe Interessen der Datenquelle und ändere probeweise die Gewichtung.",
      example:
        "Modellrechnung in Energieeinheiten: Herstellung 60, Spülen je 1, Einweg je 4. Bei 20 Nutzungen benötigen beide 80 Einheiten, bei 30 braucht Mehrweg 90 statt 120. Zusätzliche Rückfahrten verschieben die Grenze. Eine Entscheidung für Mehrweg kann deshalb von kurzen Wegen abhängen.",
      rule: "Vergleiche den ganzen Lebensweg pro gleicher Leistung und nenne deine Annahmen.",
      question: "Wer braucht im Modell weniger Energie?",
      cases: [
        [
          "10 Nutzungen",
          "60 + n oder 4 · n",
          "Einweg",
          "Die Herstellung verteilt sich erst auf wenige Einsätze.",
          "Eine Box geht nach 15 Essen verloren. Rechne mit 60 plus einer Einheit je Essen gegenüber vier je Einwegbox.",
        ],
        [
          "20 Nutzungen",
          "60 + n oder 4 · n",
          "Gleichstand",
          "Beide Wege brauchen hier gleich viel Energie.",
          "Nach 20 Lieferungen kosten die Spülgänge zusammen 20 Einheiten zusätzlich zu 60 für die Box. Einweg kostet vier je Lieferung.",
        ],
        [
          "30 Nutzungen",
          "60 + n oder 4 · n",
          "Mehrweg",
          "Die Einsparung pro Umlauf übersteigt zusammen den Herstellungsaufwand.",
          "Die Kantine schafft 40 Umläufe. Die Box kostet einmal 60 und je Nutzung eine Einheit, Einweg vier.",
        ],
      ],
    },
  ],
);
