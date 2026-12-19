import type { Lesson } from "../model/types";
import { makeLesson, type LessonSpec } from "./lesson";

const specs: LessonSpec[] = [
  {
    id: "frfos11-donnees-heures-quantites",
    lb: 2,
    unit: "1.2.2",
    covers: ["G-1.2.2.5"],
    title: "Zahlen, Zeit, Datum und Mengen sicher angeben",
    intro:
      "Im Alltag hängt eine gute Information oft an einer Zahl, einer Uhrzeit, einem Datum oder einer Mengenangabe.",
    explanation:
      "Grundzahlen benennen eine Menge oder einen Preis, Ordnungszahlen eine Position. Uhrzeiten bildest du mit heure und gegebenenfalls h oder heures, Minuten werden angehängt; ein Datum steht mit Grundzahl und Monat, nur der erste Tag ist le premier. Bei Mengen arbeitest du mit Zahl plus Nomen oder mit du, de la, de l’ und des; nach viel, wenig und genug steht häufig de.",
    takeaway:
      "Zahl, Einheit, Uhrzeit, Datum und Mengenangabe müssen zur Situation passen. Prüfe deshalb nicht nur die Form, sondern auch Reihenfolge, Präposition und Bezug.",
    terms: [
      {
        term: "nombre cardinal",
        text: "eine Grundzahl wie trois oder vingt, die eine Anzahl oder einen Betrag angibt",
      },
      {
        term: "nombre ordinal",
        text: "eine Ordnungszahl wie premier oder deuxième, die eine Position in einer Reihenfolge angibt",
      },
      {
        term: "expression de quantité",
        text: "eine Angabe wie beaucoup de, un kilo de oder trois personnes, die die Menge eines Gegenstands bestimmt",
      },
    ],
    example: {
      title: "Termin und Bestellung",
      text:
        "Le stage commence le 2 septembre à 8 h 30. Pour la pause, achète 500 grammes de fromage, deux kilos de pommes et assez d’eau.",
      analysis:
        "Das Datum verwendet le 2 septembre, die Uhrzeit 8 h 30. Bei 500 grammes de und deux kilos de schließt sich de an, weil die Menge die Bezugsgröße präzise bestimmt.",
    },
    quiz: {
      question: "Welche Formulierung passt zu einem Termin am ersten September?",
      answer: "Le rendez-vous est le premier septembre.",
      wrong: [
        "Le rendez-vous est le une septembre.",
        "Le rendez-vous est programmé pour premier septembre.",
      ],
      explanation:
        "Bei Daten steht die Grundzahl, der erste Tag ist die Ausnahme premier. Der Monat folgt direkt; bei Uhrzeiten verwendest du à.",
    },
    steps: [
      "Bestimme, ob eine Anzahl, eine Position, ein Zeitpunkt oder eine Menge verlangt ist.",
      "Wähle Grund- oder Ordnungszahl und notiere zu einer Uhrzeit Stunde und Minute.",
      "Prüfe bei Mengen die Einheit sowie du, de la, de l’, des oder de.",
      "Lies die fertige Information laut und kontrolliere Datum, Uhrzeit und Bezugswort.",
    ],
    casework: {
      title: "Ein französischer Arbeitsplan",
      story:
        "Eine Praktikumszusage nennt le 1er octobre, une réunion à 9 h 45, une pause à midi et 250 grammes de café pour l’équipe. Im ersten Entwurf stehen heure au lieu de h und la date wird als une octobre notiert.",
    },
    tasks: {
      guided:
        "Schreibe fünf Sätze zu einem Schul- oder Arbeitstag: ein Datum, eine Uhrzeit, ein Preis, eine Grundzahl und eine Mengenangabe. Markiere jeweils die passende Einheit.",
      transfer:
        "Überarbeite eine Veranstaltungsmitteilung mit zwei widersprüchlichen Terminen, drei Mengenangaben und einer Ordnungszahl; formuliere anschließend eine fehlerfreie Kurzfassung.",
      guidedModel:
        "Le rendez-vous est le 3 mai à 14 h 30. Le billet coûte 12 euros. Huit personnes participent. Nous achetons un kilo de pommes et assez d’eau. Le premier groupe commence à 14 h 30.",
      transferModel:
        "Ich stelle zuerst Datum und Uhrzeit in zwei getrennte Zeilen: samedi 3 mai à 9 h, dimanche 4 mai à 14 h. Danach prüfe ich jede Menge mit ihrer Einheit, z. B. 200 grammes de fromage und beaucoup de pain. Die Anweisung « deuxième groupe » verweist auf die Position, nicht auf die Anzahl der Gruppen. Die Kurzfassung nennt nur eindeutig bestätigte Angaben.",
    },
    sourceIds: ["lp"],
  },
];

export const S2F: Lesson[] = specs.map(makeLesson);
