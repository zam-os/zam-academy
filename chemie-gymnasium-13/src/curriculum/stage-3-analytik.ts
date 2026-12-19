import { stage } from "./workshop";
import { STAGE_ICONS } from "./stage-icons";
export const ANALYTIK = stage(
  3,
  "analytik",
  "Säure-Base-Gleichgewichte",
  "Vom Protonentransfer zur quantitativen Analyse",
  STAGE_ICONS.analytik,
  "#0369a1",
  [
    {
      id: "protolyse",
      title: "Protonenübertragung und Wasser",
      why: "Wie kann Wasser auf beiden Seiten eines Säure-Base-Paares stehen?",
      advanced: false,
      explanation:
        "Nach Brønsted überträgt eine Säure ein Proton auf eine Base. Für HA + H₂O ⇌ A⁻ + H₃O⁺ liefert das Massenwirkungsgesetz Kₛ = c(A⁻) · c(H₃O⁺) / c(HA), da die Wasserkonzentration praktisch konstant bleibt. Analog entsteht aus B und Wasser BH⁺ und OH⁻. Für den Vergleich nutzt du pKₛ = −lg Kₛ und pKᵦ = −lg Kᵦ mit den üblichen Standardzuständen. Je größer Kₛ oder Kᵦ, desto stärker der jeweilige Partner als Säure oder Base.",
      example:
        "Bei der Autoprotolyse gilt 2 H₂O ⇌ H₃O⁺ + OH⁻. Bei 25 °C ist das Produkt der beiden Ionenkonzentrationen näherungsweise 10⁻¹⁴ mol²/L². In neutralem Wasser sind beide gleich, also jeweils 10⁻⁷ mol/L.",
      rule: "Konjugierte Partner unterscheiden sich um ein Proton. Bei 25 °C gilt für das Paar pKₛ + pKᵦ ≈ 14.",
      question: "Welche Rolle hat Wasser in der Hinreaktion?",
      cases: [
        [
          "HCl in Wasser",
          "H⁺ → H₂O",
          "nur Akzeptor",
          "Chlorwasserstoff liefert das Proton für das Oxonium-Ion.",
          "Eine Entkalkersäure HA bildet mit Wasser A⁻ und H₃O⁺.",
        ],
        [
          "NH₃ in Wasser",
          "H₂O → H⁺",
          "nur Donator",
          "Ammoniak nimmt von Wasser ein Proton auf, OH⁻ bleibt zurück.",
          "Ein Amin wird durch Wasser zum Alkylammonium-Ion protoniert.",
        ],
        [
          "Reines Wasser",
          "H₂O ⇄ H₂O",
          "beide Rollen",
          "Zwei Wassermoleküle bilden durch Protonenübertragung ein Ionenpaar.",
          "Ohne gelösten Fremdstoff entstehen zugleich Oxonium- und Hydroxid-Ionen.",
        ],
      ],
    },
    {
      id: "ph",
      title: "pH und pOH berechnen",
      why: "Warum haben gleich konzentrierte Säuren verschiedene pH-Werte?",
      advanced: false,
      explanation:
        "Für verdünnte Lösungen bei 25 °C gilt pH ≈ −lg c(H₃O⁺) und pOH ≈ −lg c(OH⁻) mit Zahlenwerten in mol/L. Bei praktisch vollständiger Protolyse entspricht die Ionenkonzentration der eingesetzten einprotonigen Konzentration. Sonst gilt für x umgesetzte Konzentration Kₛ = x² / (c₀ − x). Nur für x viel kleiner als c₀ darfst du den Nenner durch c₀ ersetzen.",
      example:
        "Für c₀ = 0,1 mol/L und pKₛ = 5 folgt x ≈ √(10⁻⁵ · 0,1) = 0,001 mol/L. Das sind 1 % Umsatz, also passt pH ≈ 3. Für eine schwache Base berechnest du analog pOH und ziehst ihn von 14 ab. Vergleiche Messabweichungen mit Temperatur und Kalibrierung.",
      rule: "Schwach und wenig umgesetzt ergibt pH ≈ (pKₛ − lg c₀) / 2. Bei merklichem Umsatz löst du die quadratische Gleichung.",
      question: "Welcher pH folgt im Modell bei 25 °C?",
      cases: [
        [
          "HCl 0,01 mol/L",
          "10⁻² M H₃O⁺",
          "pH 2",
          "Die starke Säure liefert praktisch ein Oxonium-Ion je Molekül.",
          "Eine sehr starke einprotonige Säure enthält 10 mmol pro Liter.",
        ],
        [
          "NaOH 0,01 mol/L",
          "10⁻² M OH⁻",
          "pH 12",
          "Der pOH beträgt 2. Die Ergänzung zu 14 ergibt den pH.",
          "Ein starker Reiniger liefert 10 mmol Hydroxid je Liter.",
        ],
        [
          "HA 0,1 M, pKₛ 5",
          "10⁻³ M H₃O⁺",
          "pH etwa 3",
          "Die Wurzelnäherung liefert ein Hundertstel der Ausgangskonzentration.",
          "In einem Liter bilden 100 mmol einer Säure zu rund einem Prozent Oxonium-Ionen.",
        ],
      ],
    },
    {
      id: "struktur",
      title: "Struktur und Säurestärke",
      why: "Warum ist Chloressigsäure stärker als Essigsäure?",
      advanced: false,
      explanation:
        "Je stabiler die konjugierte Base im Vergleich zur Säure ist, desto leichter geht das Proton ab. Im Carboxylat teilen zwei O-Atome die negative Ladung durch Mesomerie. Elektronegative Substituenten wie Chlor oder eine nahe OH-Gruppe ziehen über σ-Bindungen Elektronendichte ab. Alkylreste schieben sie tendenziell zum Zentrum.",
      example:
        "Vergleiche bei gleicher Temperatur pKₛ ≈ 2,9 für Chloressigsäure mit 4,8 für Essigsäure. Das nahe Chlor stabilisiert das Anion induktiv. Der Effekt fällt mit der Entfernung ab. Recherchiere Messbedingungen vor dem Vergleich.",
      rule: "Ein kleinerer pKₛ bedeutet eine stärkere Säure. Prüfe, wo nach Protonenabgabe die Ladung sitzt.",
      question: "Welcher elektronische Effekt liegt vor?",
      cases: [
        [
          "Cl am Nachbar-C",
          "Cl ← C",
          "−I-Effekt",
          "Elektronegative Atome polarisieren das σ-Gerüst zum Substituenten hin.",
          "Ein Wasserstoff am Nachbarkohlenstoff wird durch Fluor ersetzt.",
        ],
        [
          "Alkylrest",
          "CH₃ → C",
          "+I-Effekt",
          "Ein Alkylrest schiebt über σ-Bindungen Elektronendichte zum Zentrum.",
          "Ein Methylrest erhöht im einfachen induktiven Modell die Elektronendichte am Amin-Stickstoff.",
        ],
        [
          "Zwei gleiche C–O",
          "O ⋯ C ⋯ O",
          "Mesomerie",
          "Die Grenzstrukturen unterscheiden sich nur in der Elektronenverteilung.",
          "Im Acetat liegen beide Bindungslängen zwischen Einfach- und Doppelbindung.",
        ],
      ],
    },
    {
      id: "titration",
      title: "Titration und Äquivalenz",
      why: "Wie bestimmst du eine unbekannte Konzentration aus einem Volumen?",
      advanced: false,
      explanation:
        "Pipettiere im Versuchsplan ein definiertes Probevolumen, protokolliere Anfangs- und Endstand der Bürette und trage pH gegen zugegebenes Volumen auf. Am Äquivalenzpunkt stimmen die Protonenäquivalente überein. Wähle einen Indikator mit Umschlagsbereich im steilen Kurvenabschnitt. Der sichtbare Endpunkt nähert den Äquivalenzpunkt an.",
      example:
        "20 mL Salzsäure brauchen 15 mL Natronlauge mit 0,1 mol/L. 1,5 mmol OH⁻ neutralisieren 1,5 mmol H₃O⁺. Geteilt durch 20 mL ergibt das 0,075 mol/L. Für eine Laugenprobe vertauschst du Maßlösung und Probe.",
      rule: "Bei 1 ∶ 1 gilt c₁ · V₁ = c₂ · V₂ am Äquivalenzpunkt. Für den pH bei Überschuss zählt das Gesamtvolumen.",
      question:
        "20 mL HCl und NaOH mit jeweils 0,1 mol/L bei 25 °C. Was liegt nach der Zugabe vor?",
      cases: [
        [
          "10 mL NaOH",
          "½ Vₑ",
          "Säureüberschuss",
          "Erst die Hälfte der Oxonium-Ionen ist neutralisiert.",
          "Die Bürette liefert 1 mmol OH⁻ zu anfangs 2 mmol HCl.",
        ],
        [
          "20 mL NaOH",
          "Vₑ",
          "neutrale Lösung",
          "Bei dieser starken Säure und starken Base bleibt am Äquivalenzpunkt Kochsalz in Wasser.",
          "2 mmol HCl treffen auf genau 2 mmol NaOH.",
        ],
        [
          "30 mL NaOH",
          "1½ Vₑ",
          "Basenüberschuss",
          "Nach der Neutralisation verbleiben Hydroxid-Ionen.",
          "Die Maßlösung liefert 3 mmol OH⁻ für 2 mmol HCl.",
        ],
      ],
    },
    {
      id: "halbtitration",
      title: "Schwache Partner und Halbtitration",
      why: "Wie liest du die Säurestärke aus der Kurve ab?",
      advanced: false,
      explanation:
        "Bei einer schwachen einprotonigen Säure und starker Maßbase sind auf halbem Weg zur Äquivalenz die Konzentrationen von HA und A⁻ nahezu gleich. Im Ausdruck für Kₛ kürzen sie sich. Somit ist pH ≈ pKₛ. Für die schwache Base mit starker Säure gilt entsprechend pOH ≈ pKᵦ.",
      example:
        "Liegt der Wendepunkt des Sprungs bei 24 mL, lies bei 12 mL ab. Ein pH von 4,8 ergibt pKₛ ≈ 4,8. Am Äquivalenzpunkt wirkt Acetat basisch. Phenolphthalein passt bei einem Sprung durch seinen Umschlagsbereich um pH 8 bis 10.",
      rule: "Halbiere das Äquivalenzvolumen, nicht den pH-Wert.",
      question: "Welcher Abschnitt der Essigsäuretitration mit NaOH ist erreicht?",
      cases: [
        [
          "0 mL",
          "HA",
          "Startpunkt",
          "Die schwache Säure bestimmt den Anfangs-pH durch partielle Protolyse.",
          "Eine Probe enthält nur die in Wasser gelöste Essigsäure vor jeder Zugabe.",
        ],
        [
          "12 von 24 mL",
          "HA ≈ A⁻",
          "Halbäquivalenz",
          "Die gebildete Acetatmenge entspricht der verbliebenen Säuremenge.",
          "Der pH entspricht ungefähr dem pKₛ und beide Partner liegen gleich konzentriert vor.",
        ],
        [
          "24 von 24 mL",
          "A⁻",
          "Äquivalenz",
          "Acetat nimmt teilweise Protonen von Wasser auf, dadurch wird die Lösung basisch.",
          "Die gesamte vorgelegte Säure ist stöchiometrisch umgesetzt, ohne Laugenüberschuss.",
        ],
      ],
    },
    {
      id: "puffer",
      title: "Acetatpuffer und Kapazität",
      why: "Warum bleibt der pH bei kleinen Zugaben fast konstant?",
      advanced: false,
      explanation:
        "Acetat fängt Oxonium-Ionen ab. Essigsäure neutralisiert Hydroxid. Umstellen des Massenwirkungsgesetzes und Logarithmieren ergibt Henderson-Hasselbalch für hinreichend konzentrierte Puffer. Rechne nach einer Zugabe zuerst die Stoffmengen um. Bei gleichem Endvolumen kannst du ihr Verhältnis einsetzen.",
      example:
        "Aus je 10 mmol HA und A⁻ werden mit 2 mmol starker Säure 12 mmol HA und 8 mmol A⁻. Bei pKₛ = 4,8 folgt 4,8 + lg(8/12) ≈ 4,62. Bei nur je 1 mmol wäre die Base erschöpft.",
      rule: "pH ≈ pKₛ + lg(c(A⁻)/c(HA)). Das Verhältnis bestimmt den pH, die verfügbaren Mengen begrenzen die Kapazität.",
      question: "Wie liegt der pH relativ zum pKₛ?",
      cases: [
        [
          "9 HA und 1 A⁻",
          "9 ∶ 1",
          "darunter",
          "Der Logarithmus eines Verhältnisses kleiner als eins ist negativ.",
          "Von je 5 mmol beider Partner werden 4 mmol Acetat protoniert.",
        ],
        [
          "5 HA und 5 A⁻",
          "5 ∶ 5",
          "etwa gleich",
          "Der Logarithmus von eins ist null.",
          "Eine schwache Säure wurde zur Hälfte neutralisiert.",
        ],
        [
          "1 HA und 9 A⁻",
          "1 ∶ 9",
          "darüber",
          "Ein Überschuss an Pufferbase ergibt einen positiven Logarithmus.",
          "Von 5 mmol HA werden 4 mmol durch Lauge in A⁻ überführt, anfangs waren schon 5 mmol A⁻ da.",
        ],
      ],
    },
    {
      id: "stufen",
      title: "Mehrprotonige Systeme und Pufferwahl",
      why: "Warum kann eine Titrationskurve mehrere Sprünge haben?",
      advanced: true,
      explanation:
        "Jede Protonenabgabe besitzt eine eigene Konstante. Bei hinreichend getrennten pKₛ-Werten und ausreichender Konzentration erkennst du einzelne Sprünge. Zwischen zwei Äquivalenzpunkten liegt auf halber Strecke der nächste pKₛ-Wert. Bei mehrprotonigen Basen liest du analog den pOH ab. Auch der Molekülbau zählt bei der Wahl eines Paars. Phenolat verteilt negative Ladung bis in den Ring, daher ist Phenol saurer als ein aliphatischer Alkohol. Bei Anilin ist das freie Elektronenpaar des Stickstoffs in den Ring delokalisiert und für die Protonierung schlechter verfügbar als bei einem Alkylamin.",
      example:
        "Eine zweiprotonige Säure zeigt Sprünge bei 10 und 20 mL. Bei 5 und 15 mL liest du die beiden pKₛ-Werte ab. Wähle für eine Probe um pH 7,2 das Phosphatpaar H₂PO₄⁻/HPO₄²⁻. In offenen Carbonatsystemen beeinflusst auch der CO₂-Austausch den pH.",
      rule: "Wähle unter verträglichen Paaren den pKₛ nahe am Ziel-pH und prüfe die Kapazität.",
      question: "Welches der drei Paare passt nach dem pKₛ am besten?",
      cases: [
        [
          "Ziel-pH 4,8",
          "pKₛ ≈ 4,8",
          "Essigsäure / Acetat",
          "Die Carbonsäure puffert nahe ihrem Halbäquivalenzpunkt im Sauren.",
          "Ein technisches Bad soll bei pH 5 bleiben.",
        ],
        [
          "Ziel-pH 7,2",
          "pKₛ ≈ 7,2",
          "Dihydrogenphosphat / Hydrogenphosphat",
          "Die zweite Phosphorsäurestufe liegt nahe am Neutralbereich.",
          "Eine Enzymprobe im Labor braucht pH 7,3.",
        ],
        [
          "Ziel-pH 10,3",
          "pKₛ ≈ 10,3",
          "Hydrogencarbonat / Carbonat",
          "Die zweite Kohlensäurestufe puffert deutlich im Basischen.",
          "Eine alkalische Wasserprobe soll bei pH 10 gehalten werden.",
        ],
      ],
    },
  ],
);
