import { EN_ELEMENTS, bondPolarity } from "../chemistry/model";
import { makeLab } from "../lab/definitions";
import type { Lesson } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, withSlips } from "./helpers";

const id = "wechselwirkungen";

export const LESSONS_5A: Lesson[] = [
  lesson(id, 1, {
    id: "elektronegativitaet-bindungspolaritaet",
    title: "Elektronegativität und Bindungspolarität",
    subtitle: "Polare vs. unpolare Elektronenpaarbindung und Partialladungen δ⁺ / δ⁻",
    bindings: { NTG: 5 },
    why: "Nicht alle Atome teilen sich ein gemeinsames Elektronenpaar gleichberechtigt: Fluor, Sauerstoff und Chlor ziehen Elektronen stark zu sich herüber und prägen damit jedes Molekül.",
    html: "<p>Die <strong>Elektronegativität (EN)</strong> ist ein Maß dafür, wie stark ein Atom in einer chemischen Bindung die bindenden Elektronenpaare an sich zieht. Im Periodensystem steigt sie innerhalb einer Periode von links nach rechts und nimmt innerhalb einer Hauptgruppe von oben nach unten ab. Den höchsten Wert besitzt <strong>Fluor (EN = 4,0)</strong>, gefolgt von Sauerstoff (3,5) sowie Stickstoff und Chlor (je 3,0).</p><p>Aus der Elektronegativitätsdifferenz <strong>ΔEN = |EN(A) − EN(B)|</strong> schließt du auf den Charakter der Bindung:</p><ul><li><strong>ΔEN = 0 bis 0,4: unpolare Elektronenpaarbindung</strong> (z. B. H–H mit ΔEN = 0 oder C–H mit ΔEN = 0,4) – die Elektronendichte ist nahezu gleichmäßig verteilt.</li><li><strong>0,4 &lt; ΔEN &lt; 1,7: polare Elektronenpaarbindung</strong> (z. B. O–H mit ΔEN = 1,4 oder H–Cl mit ΔEN = 0,9). Das elektronegativere Atom trägt eine negative <strong>Partialladung (δ⁻)</strong>, der Partner eine positive (<strong>δ⁺</strong>).</li><li><strong>Ab ca. ΔEN ≥ 1,7: Übergang zur Ionenbindung</strong> (Elektronenübergang bei Metall + Nichtmetall). Die Grenzen sind fließend.</li></ul><div class=\"example\"><strong>Beispiel:</strong> In Chlorwasserstoff (HCl) gilt EN(Cl) = 3,0 und EN(H) = 2,1 → ΔEN = 3,0 − 2,1 = 0,9 (polar). Die Bindungselektronen sind zum Chloratom verschoben: H trägt δ⁺, Cl trägt δ⁻.</div>",
    diagram: DIAGRAMS["elektronegativitaet-bindungspolaritaet"],
    rule: "ΔEN = |EN_A − EN_B| · ΔEN ≤ 0,4 unpolar · 0,4 < ΔEN < 1,7 polare Elektronenpaarbindung (δ⁺ / δ⁻) · Fluor hat mit EN = 4,0 den höchsten Wert",
    terms: [
      ["Elektronegativität (EN)", "Anziehungskraft auf Bindungselektronen (F = 4,0)", "steigt im PSE nach rechts und oben"],
      ["Bindungspolarität", "ΔEN ≤ 0,4 unpolar · > 0,4 polar", "Übergang zur Ionenbindung ab ~1,7 fließend"],
      ["Partialladungen", "δ⁺ (elektronendichteärmer) · δ⁻ (elektronendichtereicher)", "keine vollen Ionenladungen"],
    ],
    quiz: [
      "Welches Element des Periodensystems besitzt den höchsten Elektronegativitätswert (EN = 4,0) und zieht Bindungselektronen am stärksten an?",
      "Fluor (F)",
      "Natrium (Na)",
      "Kohlenstoff (C)",
      "Fluor steht ganz rechts oben vor den Edelgasen: geringe Atomgröße und hohe effektive Kernladung ergeben EN = 4,0.",
    ],
    lab: makeLab("bindungspolaritaet"),
    exercises: [
      {
        id: "delta-en-rechnen",
        make(rng, level) {
          const pairs = [
            [3, 10], // H - O: 1.4
            [3, 9], // H - Cl: 0.9
            [4, 10], // C - O: 1.0
            [4, 8], // C - N: 0.5
            [3, 4], // H - C: 0.4
            [3, 11], // H - F: 1.9
            [4, 9], // C - Cl: 0.5
          ];
          const [ia, ib] = rng.pick(pairs);
          const ea = EN_ELEMENTS[ia];
          const eb = EN_ELEMENTS[ib];
          const res = bondPolarity(ea.en, eb.en);
          return {
            prompt:
              level === 1
                ? `Berechne die Elektronegativitätsdifferenz ΔEN der Bindung ${ea.symbol}–${eb.symbol} (EN(${ea.symbol}) = ${ea.en.toFixed(1).replace(".", ",")}, EN(${eb.symbol}) = ${eb.en.toFixed(1).replace(".", ",")}).`
                : `Bestimme ΔEN für eine ${ea.symbol}–${eb.symbol}‑Bindung mithilfe bekannter Pauling-Werte (EN(${ea.symbol}) = ${ea.en.toFixed(1).replace(".", ",")}, EN(${eb.symbol}) = ${eb.en.toFixed(1).replace(".", ",")}).`,
            given:
              level === 1
                ? [
                    `EN(${ea.symbol}) = ${ea.en.toFixed(1).replace(".", ",")}`,
                    `EN(${eb.symbol}) = ${eb.en.toFixed(1).replace(".", ",")}`,
                  ]
                : [],
            formulaHint: "ΔEN = |EN(größerer Wert) − EN(kleinerer Wert)|",
            fields: [
              withSlips(
                numberField("ΔEN =", res.deltaEn, "", 1),
                [ea.en + eb.en, "Du hast beide EN‑Werte addiert statt ihre Differenz zu bilden."],
                [ea.en - eb.en, "Eine Elektronegativitätsdifferenz ΔEN wird als Betrag stets positiv angegeben!"],
              ),
            ],
            steps: [
              `Differenz bilden: |${eb.en.toFixed(1).replace(".", ",")} − ${ea.en.toFixed(1).replace(".", ",")}|`,
              `Einordnung: ${res.kind}.`,
              `<strong>${res.deltaEn.toFixed(1).replace(".", ",")}</strong>`,
            ],
          };
        },
      },
      cases(
        "en-partiell",
        [
          cc(
            "Welche Partialladung trägt das Wasserstoffatom in einer C–H‑ oder O–H‑Bindung?",
            "Bei O–H trägt H eine deutliche positive Partialladung δ⁺; bei C–H ist die Bindung nahezu unpolar (ΔEN = 0,4).",
            ["Bei O–H trägt H die negative Ladung δ⁻.", "O und H tragen jeweils die volle Ionenladung +1 und −1."],
            "Sauerstoff (EN = 3,5) zieht Bindungselektronen viel stärker an als Wasserstoff (EN = 2,1).",
            "Vergleiche die Elektronegativität von O (3,5) und H (2,1)!",
          ),
          cc(
            "Wie verändert sich die Elektronegativität im Periodensystem von Fluor zu Iod (7. Hauptgruppe abwärts)?",
            "Sie nimmt ab (F 4,0 > Cl 3,0 > Br 2,8 > I 2,5), da die Valenzelektronen weiter vom Kern entfernt sind.",
            ["Sie nimmt zu, weil Iod größer ist.", "Sie bleibt bei allen Halogenen 4,0."],
            "Mit steigender Energiestufenzahl nimmt die Kernanziehung auf Bindungselektronen ab.",
            "Wie ändert sich der Abstand der Außenelektronen vom Kern von oben nach unten?",
          ),
        ],
        [
          cc(
            "Warum führt ΔEN = 1,9 bei HF (Fluorwasserstoff) trotzdem nicht zu einem festen Salzkristall bei Raumtemperatur?",
            "Wasserstoff gibt sein einziges Elektron nicht vollständig wie ein Metall ab – HF bildet polare Moleküle.",
            ["Weil Fluor ein Metall ist.", "Weil die Grenze ΔEN = 1,7 immer ohne Ausnahme ein Salz erzwingt."],
            "Der Übergang zwischen polarer Elektronenpaarbindung und Ionenbindung ist fließend (Bezug Nichtmetall + Nichtmetall → Molekül).",
            "Aus welchen Elementklassen besteht HF (Nichtmetall + Nichtmetall)?",
          ),
          cc(
            "Sortiere folgende Bindungen nach steigender Polarität: C–C, C–N, O–H.",
            "C–C (ΔEN = 0) < C–N (ΔEN = 0,5) < O–H (ΔEN = 1,4)",
            ["O–H < C–N < C–C", "C–N < C–C < O–H"],
            "Die Polarität wächst direkt mit der Differenz ΔEN.",
            "Je größer ΔEN, desto stärker die Polarität!",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 2, {
    id: "molekuelpolaritaet-dipol",
    title: "Molekülpolarität, Dipole und Elektronendichteoberflächen",
    subtitle: "Aus Bindungspolarität und Molekülgeometrie Dipole voraussagen und ESP-Karten deuten",
    bindings: { NTG: 5 },
    why: "Kohlenstoffdioxid hat stark polare C=O‑Bindungen und ist trotzdem kein Dipol – Wasser dagegen schon. Erst Geometrie und Polarität gemeinsam erklären dieses Phänomen.",
    html: "<p>Ob ein ganzes Molekül nach außen elektrisch polar ist – also einen <strong>permanenten Dipol</strong> (<strong>Dipolmolekül</strong>) bildet –, hängt von <strong>zwei Bedingungen</strong> ab:</p><ol><li>Das Molekül muss <strong>polare Elektronenpaarbindungen</strong> enthalten (ΔEN &gt; 0,4).</li><li>Durch die <strong>räumliche Molekülgeometrie</strong> (EPA‑Modell!) dürfen sich die einzelnen Bindungspolaritäten <strong>nicht gegenseitig aufheben</strong>: Der Schwerpunkt aller negativen Partialladungen (δ⁻) und der Schwerpunkt aller positiven Partialladungen (δ⁺) müssen räumlich auseinanderfallen.</li></ol><p>Im <strong>gewinkelten Wasser-Molekül (104,5°)</strong> zeigen beide O–H‑Polaritäten schräg in Richtung O → Ladungsschwerpunkte getrennt → starker Dipol. Im <strong>linearen CO₂‑Molekül (180°)</strong> ziehen beide O‑Atome gleich stark in entgegengesetzte Richtungen → beide Schwerpunkte fallen auf dem C‑Atom zusammen → <strong>kein Dipol</strong>! Auf einer <strong>ladungscodierten Elektronendichteoberfläche (ESP)</strong> siehst du das direkt: Rot zeigt negative Regionen (hohe Elektronendichte, δ⁻), Blau positive Regionen (δ⁺), Grün neutrale Bereiche.</p><div class=\"example\"><strong>Beispiel:</strong> Tetrachlormethan (CCl₄) hat vier polare C–Cl‑Bindungen (ΔEN = 0,5), liegt aber streng symmetrisch tetraedrisch vor → unpolar (kein Dipol). Ersetzt man ein Cl durch H zu Trichlormethan (CHCl₃), bricht die Symmetrie → Dipol!</div>",
    diagram: DIAGRAMS["molekuelpolaritaet-dipol"],
    rule: "Dipolmolekül erfordert polare Bindungen UND asymmetrische Geometrie (getrennte Ladungsschwerpunkte) · Lineares CO₂ und symmetrisches CCl₄ sind nach außen unpolar",
    terms: [
      ["Dipolmolekül", "räumlich getrennte Schwerpunkte von δ⁺ und δ⁻", "z. B. H₂O, NH₃, HCl, CHCl₃"],
      ["Kein Dipol trotz polarer Bindung", "CO₂ (linear 180°) · CCl₄ (symm. Tetraeder)", "Polaritäten heben sich vektoriell auf"],
      ["ESP‑Oberfläche", "ladungscodierte Elektronendichteoberfläche", "rot = elektronenreich (δ⁻) · blau = elektronenarm (δ⁺)"],
    ],
    quiz: [
      "Sowohl H₂O als auch CO₂ enthalten stark polare Bindungen (ΔEN ≥ 1,0). Warum ist H₂O ein Dipolmolekül, CO₂ aber nicht?",
      "H₂O ist gewinkelt gebaut (Ladungsschwerpunkte getrennt), CO₂ dagegen symmetrisch linear (Polaritäten heben sich auf).",
      "Weil CO₂ nur aus Nichtmetallen besteht, Wasser aber aus Ionen.",
      "Weil Kohlenstoff elektronegativer ist als Sauerstoff.",
      "Die 180°-Symmetrie des CO₂‑Moleküls lässt die beiden O=C‑Bindungspolaritäten exakt aufheben.",
    ],
    lab: makeLab("molekuelpolaritaet-dipol"),
    exercises: [
      cases(
        "dipol-entscheiden",
        [
          cc(
            "Ist ein Ammoniak-Molekül (NH₃, trigonal-pyramidal 107°, ΔEN = 0,9) ein Dipolmolekül?",
            "Ja – alle drei polaren N–H‑Bindungen weisen zusammen zur Stickstoffspitze (δ⁻ dort, δ⁺ an den H‑Atomen).",
            ["Nein, weil Stickstoff dreibindig ist.", "Nein, weil es drei gleiche H‑Atome hat und deshalb flach ist."],
            "Durch das freie Elektronenpaar am N ist NH₃ nicht flach, sondern pyramidal – die Ladungsschwerpunkte fallen auseinander.",
            "Ist NH₃ flach trigonal-planar oder eine Pyramide?",
          ),
          cc(
            "Was zeigt ein geladener Kunststoffstab neben einem feinen Wasserstrahl?",
            "Der Wasserstrahl wird stark angezogen und abgelenkt, weil Wassermoleküle permanente Dipole sind.",
            ["Der Wasserstrahl wird abgestoßen.", "Gar nichts, Wasser ist völlig unpolar."],
            "Im inhomogenen elektrischen Feld richten sich die Dipole aus und werden zum Stab hingezogen.",
            "Ist Wasser ein Dipolmolekül?",
          ),
        ],
        [
          cc(
            "Auf einer ladungscodierten Elektronendichteoberfläche ist ein stabförmiges Molekül am linken Ende tiefrot und am rechten Ende tiefblau gefärbt. Welcher Befund liegt vor?",
            "Ein eindeutiges Dipolmolekül mit hoher Elektronendichte (δ⁻) links und geringer Elektronendichte (δ⁺) rechts.",
            ["Ein vollkommen unpolares Alkan wie Methan.", "Ein symmetrisches Molekül wie CO₂."],
            "Rot (δ⁻) und Blau (δ⁺) an entgegengesetzten Polen zeigen einen starken Gesamtdipol.",
            "Welche Farben zeigen getrennte Ladungsschwerpunkte in einer ESP‑Grafik?",
          ),
          cc(
            "Warum bleibt ein Strahl von Heptan (C₇H₁₆) neben einem geriebenen Kunststoffstab völlig gerade?",
            "Heptan-Moleküle bestehen nur aus unpolaren C–C‑ und fast unpolaren C–H‑Bindungen in symmetrischer Umgebung – keine Dipole.",
            ["Weil Heptan bei Raumtemperatur fest ist.", "Weil Heptan aus Kationen besteht."],
            "Unpolare Moleküle haben keine permanenten Ladungsschwerpunkte, die sich im Feld ausrichten könnten.",
            "Besitzt ein Alkan polare funktionelle Gruppen?",
          ),
        ],
      ),
      cases(
        "geometrie-polaritaet",
        [
          cc(
            "Welches der folgenden Moleküle besitzt zwar polare Bindungen, ist insgesamt aber KEIN Dipol?",
            "Tetrachlormethan (CCl₄)",
            ["Chlorwasserstoff (HCl)", "Trichlormethan (CHCl₃)"],
            "Vier gleiche Cl‑Atome im regelmäßigen Tetraeder heben sich symmetrisch auf.",
            "Bei welchem Molekül ziehen alle Bindungen symmetrisch in jede Tetraeder-Ecke?",
          ),
          cc(
            "Wie sieht die Elektronendichteverteilung in einem H₂‑ oder Cl₂‑Molekül aus?",
            "Völlig symmetrisch gleichmäßig um beide identischen Atome (ΔEN = 0, unpolar).",
            ["Stark auf eines der beiden Atome verschoben.", "Getrennt in ein Kation und ein Anion."],
            "Bei zwei gleichen Atomen ziehen beide Kerne exakt gleich stark an den Bindungselektronen.",
            "Wie groß ist ΔEN zwischen zwei gleichen Atomen?",
          ),
        ],
        [
          cc(
            "Ein Molekül hat die Geometrie trigonal-planar (120°) mit drei identischen polaren X–F‑Bindungen (z. B. BF₃). Ist es ein Dipol?",
            "Nein – die drei im 120°‑Winkel symmetrisch nach außen weisenden Polaritäten heben sich vollständig auf.",
            ["Ja, weil drei Fluoratome besonders elektronegativ sind.", "Ja, weil 120° immer ein Dipol ist."],
            "Drei gleiche Kräfte im 120°‑Winkel ergeben genau null Gesamtdipol.",
            "Addieren sich drei symmetrische 120°‑Vektoren zu null?",
          ),
          cc(
            "Was passiert, wenn bei Schwefeldioxid (SO₂, gewinkelt ~118°) polare S=O‑Bindungen vorliegen?",
            "SO₂ ist ein Dipolmolekül, da die gewinkelte Form die Polaritäten nicht aufhebt.",
            ["SO₂ hat keinen Dipol, genau wie CO₂.", "SO₂ ist ein Salz."],
            "Anders als lineares CO₂ besitzt SO₂ am Schwefel ein freies Elektronenpaar und ist gewinkelt.",
            "Ist SO₂ linear (180°) oder gewinkelt (~118°)?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 3, {
    id: "funktionelle-gruppen",
    title: "Sauerstoffhaltige Stoffklassen: funktionelle Gruppen und Alltag",
    subtitle: "Alkohole, Aldehyde, Ketone und Carbonsäuren anhand funktioneller Gruppen erkennen",
    bindings: { NTG: 5 },
    why: "Desinfektionsmittel, Nagellackentferner, Essig und Milchsäure haben alle dasselbe Grundgerüst aus Kohlenstoff und Wasserstoff – erst eine kleine Atomgruppe mit Sauerstoff macht aus jedem einen völlig anderen Stoff.",
    html: "<p>Die charakteristische Atomgruppe, die einem organischen Molekül seine typischen chemischen und physikalischen Eigenschaften verleiht, heißt <strong>funktionelle Gruppe</strong>. In Jahrgangsstufe 9 lernst du vier sauerstoffhaltige Verbindungsklassen kennen:</p><ul><li><strong>Alkohole (Alkanole):</strong> <strong>Hydroxygruppe (–OH)</strong> an einem gesättigten C‑Atom (z. B. Ethanol in Desinfektions- und Lösemitteln; Glycerin mit drei –OH‑Gruppen als Feuchthaltemittel in Cremes).</li><li><strong>Aldehyde (Alkanale):</strong> <strong>Aldehydgruppe (–CHO)</strong>, also eine C=O‑Doppelbindung (Carbonylgruppe) am <strong>Kettenende</strong> mit einem H‑Atom (z. B. Ethanal, Vanillin/Zimtaldehyd als Aromastoffe).</li><li><strong>Ketone (Alkanone):</strong> <strong>Ketogruppe (–CO–)</strong>, also eine C=O‑Gruppe <strong>zwischen zwei C‑Atomen</strong> (z. B. Propanon / Aceton als Nagellackentferner und Lösemittel).</li><li><strong>Carbonsäuren (Alkansäuren):</strong> <strong>Carboxygruppe (–COOH)</strong>, vereint C=O und –OH an einem C‑Atom (z. B. Ethansäure / Essigsäure in Speiseessig und Entkalker; Methansäure / Ameisensäure).</li></ul><p>Manche Moleküle tragen sogar <strong>mehrere funktionelle Gruppen</strong> gleichzeitig, etwa die Milchsäure (eine Hydroxygruppe und eine Carboxygruppe) oder die Zitronensäure (drei Carboxygruppen und eine Hydroxygruppe).</p><div class=\"example\"><strong>Beispiel:</strong> Propanon (CH₃–CO–CH₃) und Propanal (CH₃–CH₂–CHO) haben beide die Molekülformel C₃H₆O – Propanon ist aber ein Keton (C=O in der Mitte), Propanal ein Aldehyd (C=O am Ende).</div>",
    diagram: DIAGRAMS["funktionelle-gruppen"],
    rule: "Alkohole: –OH (Hydroxy) · Aldehyde: –CHO (endständig) · Ketone: –CO– (mittelständig) · Carbonsäuren: –COOH (Carboxy) · Auch mehrere Gruppen in einem Molekül sind möglich",
    terms: [
      ["Alkohole (–OH)", "Hydroxygruppe", "Ethanol (Lösemittel), Glycerin (Kosmetik)"],
      ["Aldehyde (–CHO) & Ketone (–CO–)", "endständige vs. mittelständige Carbonylgruppe", "Aromastoffe bzw. Aceton (Propanon)"],
      ["Carbonsäuren (–COOH)", "Carboxygruppe (C=O + –OH)", "Ethansäure (Essigsäure), Zitronensäure"],
    ],
    quiz: [
      "Worin unterscheiden sich Aldehyde (z. B. Propanal) und Ketone (z. B. Propanon) strukturell?",
      "Bei Aldehyden sitzt die C=O‑Gruppe am Kettenende (mit einem H‑Atom: –CHO); bei Ketonen sitzt sie zwischen zwei C‑Atomen.",
      "Aldehyde enthalten eine –OH‑Gruppe, Ketone eine –COOH‑Gruppe.",
      "Ketone besitzen gar kein Sauerstoffatom.",
      "Beide tragen eine Carbonylgruppe C=O; erst ihre Stellung am Ende bzw. innerhalb der Kette unterscheidet Aldehyd und Keton.",
    ],
    lab: makeLab("funktionsgruppen-scanner"),
    exercises: [
      cases(
        "gruppen-erkennen",
        [
          cc(
            "Zu welcher Verbindungsklasse gehört CH₃–CO–CH₂–CH₃?",
            "Keton (mittelständige Carbonylgruppe –CO– zwischen zwei C‑Atomen)",
            ["Aldehyd", "Carbonsäure"],
            "Da die C=O‑Gruppe an C‑2 zwischen C‑1 und C‑3 liegt, ist es ein Keton (Butanon).",
            "Sitzt die C=O‑Gruppe am Kettenende oder zwischen zwei C‑Atomen?",
          ),
          cc(
            "Welche funktionelle Gruppe verleiht Ethansäure (CH₃–COOH) ihren sauren Charakter im Speiseessig?",
            "Die Carboxygruppe (–COOH)",
            ["Die Hydroxygruppe allein", "Eine C=C‑Doppelbindung"],
            "Die –COOH‑Gruppe charakterisiert alle Carbonsäuren.",
            "Welche Kombination aus =O und –OH sitzt am Ende von Essigsäure?",
          ),
        ],
        [
          cc(
            "Milchsäure aus Joghurt besitzt die Struktur CH₃–CH(OH)–COOH. Welche zwei funktionellen Gruppen liegen in diesem Molekül gemeinsam vor?",
            "Eine Hydroxygruppe (–OH) und eine Carboxygruppe (–COOH)",
            ["Eine Aldehyd- und eine Ketogruppe", "Zwei Ketogruppen"],
            "An C‑2 sitzt eine –OH‑Gruppe, an C‑1 eine –COOH‑Gruppe.",
            "Lies die Gruppen in CH₃–CH(OH)–COOH einzeln ab!",
          ),
          cc(
            "Ein Schüler nennt Ethanol eine „Säure, weil es doch auch eine –OH‑Gruppe hat wie –COOH“. Was übersieht er?",
            "Für eine Carbonsäure müssen C=O und –OH am selben C‑Atom zur Carboxygruppe –COOH zusammentreten; ein einfaches –OH bildet einen neutralen Alkohol.",
            ["Ethanol enthält überhaupt kein Sauerstoffatom.", "Alle Alkohole reagieren genauso sauer wie Essigsäure."],
            "Die elektronische Wirkung der C=O‑Gruppe in –COOH unterscheidet Carbonsäuren grundlegend von Alkoholen.",
            "Steht in Ethanol eine C=O‑Doppelbindung am selben C wie –OH?",
          ),
        ],
      ),
      cases(
        "alltagsvertreter",
        [
          cc(
            "Welcher Stoff aus der Klasse der Ketone dient im Alltag häufig als Nagellackentferner und Lösemittel?",
            "Propanon (Aceton)",
            ["Methanal", "Ethansäure"],
            "Aceton ist der wichtigste einfache Vertreter der Ketone.",
            "Welches kleinste Keton kennt jeder aus der Drogerie?",
          ),
          cc(
            "Welcher Vertreter der Alkohole wird dank seiner drei –OH‑Gruppen als Feuchthaltemittel in Cremes verwendet?",
            "Glycerin (Propan-1,2,3-triol)",
            ["Methanol", "Aceton"],
            "Drei Hydroxygruppen binden Wasser besonders gut und machen Glycerin zähflüssig.",
            "Welcher dreiwertige Alkohol steckt in Salben und Cremes?",
          ),
        ],
        [
          cc(
            "Ameisen nutzen zur Verteidigung Methansäure (HCOOH). Wie heißt die in dieser Säure vorkommende Gruppe, obwohl das Molekül nur ein einziges C‑Atom hat?",
            "Carboxygruppe (–COOH) am H‑Atom gebunden",
            ["Aldehydgruppe allein", "Hydroxygruppe eines Alkohols"],
            "Die Struktur H–C(=O)–OH trägt eine echte Carboxygruppe –COOH.",
            "Welche Atome bilden H–COOH?",
          ),
          cc(
            "Warum werden Vanillin und Zimtaldehyd in der Lebensmittelindustrie geschätzt?",
            "Als Aromastoffe aus der Gruppe der Aldehyde mit charakteristischem angenehmen Duft.",
            ["Weil sie starke Entkalker sind.", "Weil sie aus reinen Alkanen ohne Sauerstoff bestehen."],
            "Viele mittelgroße Aldehyde tragen typische pflanzliche Geruchsnoten.",
            "Welche Stoffklasse verrät schon der Name Zimtaldehyd?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 4, {
    id: "iupac-sauerstoffverbindungen",
    title: "IUPAC-Nomenklatur von Alkoholen, Aldehyden, Ketonen und Carbonsäuren",
    subtitle: "Typische Moleküle mit einer oder mehreren funktionellen Gruppen eindeutig benennen",
    bindings: { NTG: 5 },
    why: "Trivialnamen wie Aceton, Ameisensäure oder Glycerin verraten nicht, wie das Molekül gebaut ist. Die IUPAC‑Regeln liefern für jedes Sauerstoff-Molekül einen eindeutigen Bauplan im Namen.",
    html: "<p>Die systematische <strong>IUPAC‑Nomenklatur</strong> benennt sauerstoffhaltige Moleküle nach der längsten Kohlenstoffkette, die das C‑Atom mit der funktionellen Hauptgruppe trägt:</p><ul><li><strong>Alkohole:</strong> Alkanname + <strong>‑ol</strong> (Position ab Propan als Lokant vor der Endung, vom näheren Ende gezählt: <strong>Propan‑2‑ol</strong>; mehrere OH‑Gruppen mit Di‑/Tri‑: <strong>Propan‑1,2‑diol</strong>).</li><li><strong>Aldehyde:</strong> Alkanname + <strong>‑al</strong> (z. B. <strong>Methanal, Ethanal, Propanal</strong>). Da –CHO immer an C‑1 sitzt, entfällt die Ziffer 1.</li><li><strong>Ketone:</strong> Alkanname + <strong>‑on</strong> (erst ab 3 C‑Atomen möglich: <strong>Propanon, Butanon, Pentan‑2‑on vs. Pentan‑3‑on</strong>).</li><li><strong>Carbonsäuren:</strong> Alkanname + <strong>‑säure</strong> (z. B. <strong>Methansäure, Ethansäure, Propansäure</strong>; –COOH steht stets an C‑1).</li></ul><p>Enthält ein Molekül neben einer Hauptgruppe (z. B. –COOH) eine weitere Gruppe (z. B. –OH), erhält die Hauptgruppe die Endung und die Nebengruppe das Präfix: z. B. <strong>2‑Hydroxypropansäure</strong> (Milchsäure) oder <strong>3‑Oxobutansäure</strong>.</p><div class=\"example\"><strong>Beispiel:</strong> CH₃–CH(OH)–CH₂–CH₃: Kette mit 4 C‑Atomen (Butan), von rechts gezählt sitzt –OH an C‑2 (kleiner als C‑3 von links) → <strong>Butan‑2‑ol</strong>.</div>",
    diagram: DIAGRAMS["iupac-sauerstoffverbindungen"],
    rule: "Suffixe: ‑ol (Alkohol), ‑al (Aldehyd, stets C‑1), ‑on (Keton, mittelständig), ‑säure (Carbonsäure, stets C‑1) · Kleinster Lokant an der Hauptgruppe",
    terms: [
      ["Suffixe", "‑ol · ‑al · ‑on · ‑säure", "bezeichnen die funktionelle Hauptgruppe"],
      ["Lokant", "möglichst kleine Nummer an Hauptgruppe", "bei ‑al und ‑säure immer C‑1 (weggelassen)"],
      ["Mehrere Gruppen", "Präfixe: Hydroxy‑ (–OH), Oxo‑ (C=O)", "z. B. 2‑Hydroxypropansäure"],
    ],
    quiz: [
      "Wie heißt das Keton mit 5 Kohlenstoffatomen, bei dem die C=O‑Gruppe exakt in der Kettenmitte sitzt (CH₃–CH₂–CO–CH₂–CH₃)?",
      "Pentan-3-on",
      "Pentan-2-on",
      "Pentanal",
      "Die Kette hat 5 C‑Atome (Pentan); in der Mitte sitzt die Ketogruppe am 3. C‑Atom → Pentan‑3‑on.",
    ],
    lab: makeLab("iupac-baukasten"),
    exercises: [
      cases(
        "iupac-benennen",
        [
          cc(
            "Wie heißt CH₃–CH₂–CH₂–OH systematisch nach IUPAC?",
            "Propan‑1‑ol",
            ["Propan‑3‑ol", "Propanal"],
            "Kette mit 3 C (Propan), –OH am endständigen C‑1 → Propan‑1‑ol.",
            "Von welchem Ende zählt man los, damit –OH die kleinste Nummer erhält?",
          ),
          cc(
            "Wie lautet der IUPAC‑Name für Essigsäure (CH₃–COOH)?",
            "Ethansäure",
            ["Methansäure", "Ethanal"],
            "2 Kohlenstoffatome (inklusive des Carboxy‑C) → Ethan + säure.",
            "Zähle alle C‑Atome inklusive dem in –COOH!",
          ),
        ],
        [
          cc(
            "Warum braucht „Butanon“ keinen Zahlen-Lokanten, „Pentanon“ aber schon?",
            "Bei einer 4er‑Kette sind C‑2 und C‑3 symmetrisch gleichwertig (beide Position 2); bei Pentan gibt es Pentan‑2‑on und Pentan‑3‑on.",
            ["Weil Butanon eine Carbonsäure ist.", "Weil C‑1 bei Butanon auch ein Keton bildet."],
            "C‑1 und C‑4 wären Aldehyde; die zwei Mittelpositionen von Butan sind spiegelsymmetrisch identisch.",
            "Überlege, an welchen Stellen einer 4er‑ vs. 5er‑Kette eine mittelständige C=O liegen kann!",
          ),
          cc(
            "Wie benennst du HO–CH₂–CH₂–COOH systematisch, wenn –COOH die Hauptgruppe ist?",
            "3‑Hydroxypropansäure",
            ["1‑Hydroxypropansäure", "Propansäure-3-ol"],
            "C‑1 ist immer das –COOH‑Kohlenstoffatom; daher sitzt –OH an C‑3 und bekommt das Präfix Hydroxy‑.",
            "Welches C‑Atom erhält bei Carbonsäuren immer die Nummer 1?",
          ),
        ],
      ),
      cases(
        "iupac-struktur-aus-name",
        [
          cc(
            "Welche funktionelle Gruppe und Kettenlänge hat Butanal?",
            "4 C‑Atome und eine endständige Aldehydgruppe (–CHO) an C‑1",
            ["4 C‑Atome und eine –OH‑Gruppe", "5 C‑Atome mit Ketogruppe"],
            "Butan = 4 C‑Atome, Endung ‑al = Aldehydgruppe an C‑1.",
            "Zerlege „Butan“ + „‑al“!",
          ),
          cc(
            "Wie viele –OH‑Gruppen stecken in Butan‑1,4‑diol?",
            "Genau 2 Hydroxygruppen (an C‑1 und C‑4)",
            ["Nur 1 Hydroxygruppe", "4 Hydroxygruppen"],
            "Die Vorsilbe „di‑“ vor „‑ol“ zeigt zwei Hydroxygruppen an.",
            "Was bedeutet „diol“?",
          ),
        ],
        [
          cc(
            "Ein Schüler benennt CH₃–CH(CH₃)–CH₂–OH als „2‑Methylpropan‑3‑ol“. Was ist korrekt?",
            "2‑Methylpropan‑1‑ol (die Hauptgruppe –OH erhält Vorrang mit Nummer 1!).",
            ["2‑Methylbutanol", "3‑Methylpropan‑1‑ol"],
            "Bei der Nummerierung bekommt die funktionelle Hauptgruppe –OH die kleinstmögliche Zahl (C‑1), nicht der Methylrest.",
            "Wer hat bei der Nummerierung Vorrang: die –OH‑Gruppe oder ein Methylrest?",
          ),
          cc(
            "Warum ist der Name „Propan‑1‑on“ fachlich unmöglich?",
            "Eine C=O‑Gruppe an C‑1 trägt dort auch ein H‑Atom und ist somit ein Aldehyd (Propanal), kein Keton.",
            ["Weil Propan nur zwei C‑Atome besitzt.", "Weil Ketone immer an C‑1 stehen."],
            "Eine Ketogruppe liegt per Definition zwischen zwei C‑Atomen.",
            "Was entsteht, wenn C=O am Kettenende C‑1 sitzt?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 5, {
    id: "nachweise-funktionsgruppen",
    title: "Nachweisreaktionen für funktionelle Gruppen",
    subtitle: "Alkohole (CAN), Carbonsäuren (BTB), Carbonylverbindungen (DNPH) und Aldehyde (Schiff)",
    bindings: { NTG: 5 },
    profil: true,
    why: "Vier Flaschen ohne Etikett im Labor: Propan-1-ol, Propanal, Propanon und Propansäure. Mit gezielten Nachweisreagenzien trennst du alle vier Stoffklassen zuverlässig.",
    html: "<p>Jede der vier sauerstoffhaltigen Stoffklassen zeigt im Reagenzglas charakteristische Reaktionen:</p><ul><li><strong>Carbonsäuren (–COOH):</strong> Der Säure-Base-Indikator <strong>Bromthymolblau (BTB)</strong> schlägt von grün nach <strong>gelb</strong> um (saure Reaktion). Alkohole, Aldehyde und Ketone lassen neutrales BTB grün.</li><li><strong>Alkohole (–OH):</strong> Zugabe von <strong>Cer(IV)‑ammoniumnitrat‑Lösung (CAN)</strong> führt zu einem intensiven Farbumschlag nach <strong>tiefrot</strong>.</li><li><strong>Aldehyde &amp; Ketone (Carbonylgruppe C=O):</strong> <strong>2,4‑Dinitrophenylhydrazin‑Lösung (DNPH)</strong> bildet sowohl mit Aldehyden als auch mit Ketonen einen auffälligen <strong>gelb‑orangen Niederschlag</strong>.</li><li><strong>Nur Aldehyde (–CHO):</strong> <strong>Schiffsches Reagenz</strong> (farblos) färbt sich ausschließlich bei Aldehyden intensiv <strong>violettrot</strong>; Ketone reagieren mit Schiffschem Reagenz nicht!</li></ul><div class=\"example\"><strong>Beispiel:</strong> Eine Probe reagiert mit BTB neutral (grün), gibt mit DNPH einen orangen Niederschlag und färbt Schiffsches Reagenz violettrot → sicher ein Aldehyd (z. B. Propanal)!</div>",
    diagram: DIAGRAMS["nachweise-funktionsgruppen"],
    rule: "BTB gelb → Carbonsäure · CAN tiefrot → Alkohol · DNPH orange Fällung → Aldehyd oder Keton · Schiffsches Reagenz violettrot → nur Aldehyd",
    terms: [
      ["BTB (Bromthymolblau)", "grün → gelb", "weist Carbonsäuren (–COOH) nach"],
      ["CAN (Cer(IV)-ammoniumnitrat)", "gelb → tiefrot", "weist Alkohole (–OH) nach"],
      ["DNPH & Schiffsches Reagenz", "DNPH: Aldehyd & Keton · Schiff: nur Aldehyd", "trennt Ketone eindeutig von Aldehyden"],
    ],
    quiz: [
      "Eine unbekannte Flüssigkeit liefert mit DNPH einen gelb-orangen Niederschlag, aber Schiffsches Reagenz bleibt farblos und BTB bleibt grün. Um welche Stoffklasse handelt es sich?",
      "Um ein Keton (z. B. Propanon)",
      "Um einen Aldehyd (z. B. Propanal)",
      "Um eine Carbonsäure",
      "DNPH reagiert mit beiden Carbonylklassen (Aldehyd & Keton); das negative Schiffsche Reagenz schließt einen Aldehyd aus.",
    ],
    lab: makeLab("gruppen-nachweis"),
    exercises: [
      cases(
        "nachweis-planen",
        [
          cc(
            "Mit welchem Reagenz weist du eine Hydroxygruppe (–OH) in Propan-1-ol durch Tiefrotfärbung nach?",
            "Cer(IV)‑ammoniumnitrat‑Lösung (CAN)",
            ["Schiffsches Reagenz", "Bromwasser"],
            "CAN bildet mit Alkoholen einen tiefroten Farbkomplex.",
            "Welcher Nachweis ist für Alkohole charakteristisch?",
          ),
          cc(
            "Welche Kombination zweier Tests unterscheidet sicher zwischen Propanal (Aldehyd) und Propanon (Keton)?",
            "Schiffsches Reagenz: violettrot nur bei Propanal, farblos bei Propanon (beide geben zuvor mit DNPH eine Fällung).",
            ["Bromthymolblau allein", "Beide mit CAN prüfen"],
            "DNPH reagiert auf alle Carbonyle; erst Schiffsches Reagenz trennt Aldehyd und Keton.",
            "Welches Reagenz schlägt selektiv beim Aldehyd nach violettrot um?",
          ),
        ],
        [
          cc(
            "Du hast nur BTB, CAN, DNPH und Schiffsches Reagenz. Eine Substanz färbt BTB gelb und gibt mit CAN keine Tiefrotfärbung. Was liegt vor?",
            "Eine Carbonsäure (–COOH): Sie reagiert sauer mit BTB; die –OH‑Gruppe innerhalb der Carboxygruppe gibt keinen Alkohol‑CAN‑Test.",
            ["Ein neutraler Alkohol", "Ein reines Alkan"],
            "Die saure Reaktion mit BTB zeigt die Carboxygruppe an.",
            "Welcher Farbstoff schlägt bei Säuren nach gelb um?",
          ),
          cc(
            "Eine Flüssigkeit mit mehreren funktionellen Gruppen reagiert sowohl mit BTB gelb als auch schwach auf –OH bzw. mit einem Carbonyltest negativ. Warum hilft hier genaues Protokollieren mehrerer Proben?",
            "Weil jede Nachweisreaktion eine spezifische funktionelle Gruppe prüft und erst die Kombination alle Gruppen eindeutig belegt.",
            ["Weil man immer alle vier Lösungen zusammenschütten muss.", "Weil Reagenzien im selben Glas neutralisiert werden."],
            "Getrennte Einzelproben verhindern Überlagerungen der Farbreaktionen.",
            "Prüft man Nachweise nacheinander im selben Reagenzglas oder getrennt in Einzelproben?",
          ),
        ],
      ),
      cases(
        "nachweis-auswerten",
        [
          cc(
            "Welcher positive Befund tritt bei 2,4‑Dinitrophenylhydrazin (DNPH) mit Aldehyden und Ketonen auf?",
            "Ein deutlich sichtbarer gelb- bis orange-roter Niederschlag",
            ["Eine spontane Entfärbung im Dunkeln", "Eine smaragdgrüne Flamme"],
            "DNPH bildet mit Carbonylgruppen schwerlösliche, kräftig gefärbte Hydrazone.",
            "Färbung, Gas oder Niederschlag bei DNPH?",
          ),
          cc(
            "Warum bleiben sowohl Propanon als auch Propanal bei BTB grün?",
            "Beide verhalten sich in wässriger Lösung neutral (weder sauer wie Carbonsäuren noch basisch).",
            ["Weil BTB kaputt ist.", "Weil beide Stoffe gar keinen Sauerstoff enthalten."],
            "Neutral reagierende organische Stoffklassen verändern neutrales grünes BTB nicht.",
            "Welche der vier Klassen reagiert mit BTB sauer?",
          ),
        ],
        [
          cc(
            "Warum ist bei der Arbeit mit DNPH höchste Vorsicht (Abzug, Handschuhe, Sonderabfall) geboten?",
            "DNPH ist giftig und umweltgefährlich und darf weder eingeatmet werden noch ins Abwasser gelangen.",
            ["Weil es sich an der Luft von selbst in Zucker verwandelt.", "Weil es nur aus reinem Kochsalz besteht."],
            "Gefahrstoffrecherche in LB 1 sichert den verantwortungsvollen Umgang bei Organik-Nachweisen.",
            "Welche Regel aus LB 1 gilt für giftige Nachweisreagenzien?",
          ),
          cc(
            "Ethanol in einem offenen Gefäß stand monatelang an der Luft. Nun reagiert eine Probe mit BTB gelb! Was ist chemisch geschehen?",
            "Ethanol ist teilweise zu Ethansäure (Essigsäure) oxidiert worden.",
            ["Ethanol hat sich in Propanon umgewandelt.", "Wasser hat sich in Salzsäure verwandelt."],
            "Aus dem primären Alkohol entsteht langsam Essigsäure – bekannt vom Sauerwerden offenen Weins.",
            "Welche saure Verbindungsklasse entsteht aus Wein bzw. Ethanol an der Luft?",
          ),
        ],
      ),
    ],
  }),
];
