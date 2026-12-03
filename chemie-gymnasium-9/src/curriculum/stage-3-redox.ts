import { METAL_REDOX_SERIES, SALT_FORMATION_ENERGIES, balancedMetalRedox, saltTotalReactionEnergy } from "../chemistry/model";
import { makeLab } from "../lab/definitions";
import type { Stage } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, signed, withSlips } from "./helpers";

const id = "redox";

const ICON_SVG = `<svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
  <circle cx="9" cy="16" r="5" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="23" cy="16" r="5" stroke="currentColor" stroke-width="1.8"/>
  <path d="M12 10c3-3 5-3 8 0" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
  <path d="M18 10h2.5V7.5" stroke="#facc15" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export const STAGE_REDOX: Stage = {
  id,
  stageNumber: 3,
  title: "Donator-Akzeptor-Konzept: Elektronenübergänge",
  subtitle: "Elektrolyse, Salzbildung, Redoxteilgleichungen, Metallreihe, Batterien und Akkus",
  icon: "⚡",
  iconSvg: ICON_SVG,
  accent: "#b45309",
  badgeTitle: "Redox-Stratege",
  lehrplanLabel: "C9 LB 3 (NTG) · C9 LB 6 (HG–SWG)",
  lessons: [
    lesson(id, 1, {
      id: "elektrolyse-loesungen",
      title: "Elektrolyse von Salzlösungen und Salzschmelzen",
      subtitle: "Entladen von Kationen und Anionen zur Herstellung von Metallen und Nichtmetallen",
      bindings: { NTG: 3, CH: 6 },
      profil: true,
      why: "Wie gewinnt man reines Aluminium, Natrium oder elementares Chlor aus Salzen? Durch Gleichstrom zwingst du Ionen in die entgegengesetzte Richtung.",
      html: "<p>Legt man an zwei Elektroden in einer <strong>Salzlösung</strong> oder <strong>Salzschmelze</strong> eine genügend hohe Gleichspannung an, wandern die frei beweglichen Ionen zu den Polen und werden entladen – das ist die <strong>Elektrolyse</strong>.</p><ul><li>Die positiv geladenen <strong>Metall-Kationen</strong> wandern zum <strong>Minuspol (Kathode)</strong>, nehmen dort Elektronen auf und scheiden sich als elementares <strong>Metall</strong> ab (z. B. Zn²⁺ + 2 e⁻ → Zn).</li><li>Die negativ geladenen <strong>Nichtmetall-Anionen</strong> wandern zum <strong>Pluspol (Anode)</strong>, geben Elektronen ab und bilden <strong>Nichtmetall-Moleküle</strong> (z. B. 2 I⁻ → I₂ + 2 e⁻ oder 2 Cl⁻ → Cl₂ + 2 e⁻).</li></ul><p>Unedle Metalle wie Natrium oder Aluminium lassen sich nicht aus wässriger Lösung gewinnen (Wasser reagiert vorher); sie werden großtechnisch durch <strong>Schmelzflusselektrolyse</strong> hergestellt – mit sehr hohem Strombedarf und entsprechend großen ökologischen Herausforderungen (Stromherkunft, Anodenabbrand, Recycling).</p><div class=\"example\"><strong>Beispiel:</strong> Bei der Elektrolyse einer Zinkiodid-Lösung (ZnI₂) wachsen am Minuspol graue Zinknadeln (Zn²⁺ + 2 e⁻ → Zn), während am Pluspol braune Iod-Schlieren absinken (2 I⁻ → I₂ + 2 e⁻).</div>",
      diagram: DIAGRAMS["elektrolyse-loesungen"],
      rule: "Elektrolyse = durch Gleichstrom erzwungene Zerlegung · Minuspol (Kathode): Kationen nehmen e⁻ auf (Metall) · Pluspol (Anode): Anionen geben e⁻ ab (Nichtmetall)",
      terms: [
        ["Kathode (−)", "Kation + z e⁻ → Metall", "Elektronenaufnahme an der negativen Elektrode"],
        ["Anode (+)", "Anion → Nichtmetall + z e⁻", "Elektronenabgabe an der positiven Elektrode"],
        ["Schmelzflusselektrolyse", "Elektrolyse geschmolzener Salze (z. B. NaCl)", "nötig für sehr unedle Metalle wie Na oder Al"],
      ],
      quiz: [
        "Eine wässrige Kupfer(II)-chlorid-Lösung (CuCl₂) wird elektrolysiert. Was entsteht an Kathode (−) und Anode (+)?",
        "An der Kathode (−) scheidet sich rotes Kupfer ab; an der Anode (+) entsteht Chlorgas.",
        "An der Kathode (−) entsteht Chlorgas; an der Anode (+) scheidet sich Kupfer ab.",
        "An beiden Polen scheidet sich unverändertes Kupferchlorid ab.",
        "Cu²⁺-Ionen wandern zum Minuspol und nehmen Elektronen zu Cu auf; Cl⁻-Ionen geben am Pluspol Elektronen zu Cl₂ ab.",
      ],
      lab: makeLab("elektrolyse"),
      exercises: [
        cases(
          "elektrolyse-pole",
          [
            cc(
              "Wohin wandern Kationen (z. B. Cu²⁺, Zn²⁺) während der Elektrolyse?",
              "Zum Minuspol (Kathode), wo sie Elektronen aufnehmen",
              ["Zum Pluspol (Anode), wo sie Elektronen abgeben", "Sie bleiben unbeweglich in der Mitte"],
              "Entgegengesetzte Ladungen ziehen sich an: positive Kationen wandern zum Minuspol.",
              "Welche Ladung tragen Kationen und welcher Pol zieht sie an?",
            ),
            cc(
              "Welcher Vorgang läuft bei der Elektrolyse einer Zinkiodid-Lösung an der Anode (+) ab?",
              "2 I⁻ → I₂ + 2 e⁻ (Iodid-Ionen geben Elektronen ab)",
              ["Zn²⁺ + 2 e⁻ → Zn", "I₂ + 2 e⁻ → 2 I⁻"],
              "Am Pluspol geben negative Iodid-Ionen Elektronen ab und werden zu elementarem Iod.",
              "Welches Ion ist negativ geladen und wandert zum Pluspol?",
            ),
          ],
          [
            cc(
              "Warum gewinnt man metallisches Natrium technisch aus geschmolzenem NaCl(l) statt aus wässriger Kochsalzlösung?",
              "In wässriger Lösung entsteht am Minuspol Wasserstoff aus Wasser statt Natrium; in der Schmelze sind nur Na⁺ und Cl⁻ vorhanden.",
              ["Weil festes Natrium in Wasser schmilzt.", "Weil NaCl in Wasser keine Ionen bildet."],
              "Sehr unedle Metalle reagieren mit Wasser sofort; die Schmelze schließt Wasser aus.",
              "Welche Teilchen fehlen in einer reinen Salzschmelze im Vergleich zur Lösung?",
            ),
            cc(
              "Aluminium-Recycling spart bis zu 95 % Energie gegenüber der Neuherstellung aus Erz. Warum ist die Neuherstellung per Elektrolyse so energieintensiv?",
              "Das Schmelzen und das erzwungene Übertragen von je 3 Elektronen pro Al³⁺-Ion gegen große Anziehungskräfte benötigen enorme elektrische Energie.",
              ["Weil Aluminium in der Schmelze magnetisch wird.", "Weil Aluminiumatome im Erz keine Protonen haben."],
              "Die Schmelzflusselektrolyse erfordert hohe Temperaturen und hohe Stromstärken.",
              "Wozu dient die zugeführte elektrische Energie bei der Aluminiumherstellung?",
            ),
          ],
        ),
        cases(
          "elektrolyse-produkte",
          [
            cc(
              "Welches Produkt entsteht bei der Elektrolyse von geschmolzenem Natriumchlorid am Minuspol?",
              "Elementares Natrium (Na⁺ + e⁻ → Na)",
              ["Chlorgas (Cl₂)", "Sauerstoffgas (O₂)"],
              "Natrium-Ionen nehmen Elektronen auf und werden zu flüssigem Natrium.",
              "Welche Ionenart trägt positive Ladung?",
            ),
            cc(
              "Warum muss man bei einer Elektrolyse eine Mindestspannung überschreiten?",
              "Die Reaktion ist nicht freiwillig: Es muss genügend Energie zugeführt werden, um den Elektronenübergang zu erzwingen.",
              ["Weil das Thermometer sonst einfriert.", "Weil sich Salzlösungen unter 1 V verfestigen."],
              "Erst oberhalb der Zersetzungsspannung überwindet die Quelle die chemische Triebkraft der Rückreaktion.",
              "Läuft die Zerlegung eines Salzes in seine Elemente von selbst ab?",
            ),
          ],
          [
            cc(
              "Ein Schüler verwechselt die Pole und findet am vermeintlichen Pluspol einen rotbraunen Metallbelag aus CuCl₂-Lösung. Was ist passiert?",
              "Die rote Klemme war fälschlich am Minuspol angeschlossen – Kupfer entsteht immer an der Kathode (−).",
              ["Kupfer-Ionen sind negativ geladen.", "Chlorgas sieht rotbraun aus wie Metall."],
              "Cu²⁺-Ionen werden ausschließlich durch Elektronenaufnahme am Minuspol zu Kupfer.",
              "An welchem Pol werden Metall-Kationen entladen?",
            ),
            cc(
              "Wie viele Elektronen werden bei der Elektrolyse von NaCl(l) für 1 mol Cl₂‑Moleküle übertragen?",
              "2 mol Elektronen (2 Cl⁻ → Cl₂ + 2 e⁻)",
              ["1 mol Elektronen", "4 mol Elektronen"],
              "Jedes der beiden Chlorid-Ionen gibt 1 Elektron ab.",
              "Wie viele Chlorid-Ionen bilden ein Cl₂‑Molekül?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 2, {
      id: "salzbildung-gitterenergie",
      title: "Salzbildung aus den Elementen und Gitterenergie",
      subtitle: "Entstehung von Atom-Ionen und Gitterenergie als Triebkraft der exothermen Salzbildung",
      bindings: { NTG: 3, CH: 6 },
      profil: true,
      why: "Natrium und giftiges Chlorgas reagieren mit greller Flamme zu Kochsalz. Warum wird dabei riesige Energie frei, obwohl das Herauslösen von Elektronen aus Natrium zuerst Energie kostet?",
      html: "<p>Reagiert ein unedles Metall wie Natrium mit einem Nichtmetall wie Chlor, entsteht ein <strong>Salz</strong> (hier NaCl) unter starker Wärme- und Lichtabgabe (stark <strong>exotherm</strong>). Betrachtet man die Einzelschritte mithilfe des <strong>Energiestufenmodells</strong>, überrascht das zunächst:</p><ol><li>Die Elemente müssen in freie Atome getrennt werden (<strong>endotherm</strong>, +229 kJ/mol).</li><li>Natrium gibt ein Valenzelektron ab – das kostet die 1. Ionisierungsenergie (<strong>+496 kJ/mol</strong>). Chlor nimmt das Elektron auf und setzt dabei Energie frei (−349 kJ/mol). <strong>Allein die Ionenbildung bleibt mit +147 kJ/mol noch endotherm!</strong></li><li>Erst wenn die unzähligen gebildeten Na⁺‑Kationen und Cl⁻‑Anionen durch starke ungerichtete elektrostatische Anziehung zum <strong>Ionengitter</strong> zusammenrücken, wird die enorme <strong>Gitterenergie</strong> frei (−787 kJ/mol).</li></ol><p>Damit überkompensiert die Gitterenergie alle vorherigen Energieaufwendungen deutlich: Insgesamt werden −411 kJ/mol frei. Die <strong>Gitterenergie</strong> ist daher die eigentliche <strong>Triebkraft der Salzbildung</strong>.</p><div class=\"example\"><strong>Beispiel:</strong> Für 1 mol NaCl: Aufwand (+229 + 496) kJ/mol − Elektronenaffinität (349 kJ/mol) − Gitterenergie (787 kJ/mol) = −411 kJ/mol. Ohne den Bau des Ionengitters würde sich kein Kochsalz freiwillig aus den Elementen bilden!</div>",
      diagram: DIAGRAMS["salzbildung-gitterenergie"],
      rule: "Ionenbildung allein (IE + Elektronenaufnahme) wäre oft endotherm · Erst die stark exotherme Gitterenergie beim Bilden des Ionengitters treibt die Salzbildung an",
      terms: [
        ["Gitterenergie", "freiwerdende Energie bei Bildung des Ionengitters", "Triebkraft der Salzbildung"],
        ["Ionenbildung", "IE (Aufwand) + Elektronenaufnahme (meist frei)", "erklärt Bildung stabiler Edelgas-Ionen"],
        ["Gesamtbilanz ΔEᵢ", "Summe aller Teilschritte < 0 (exotherm)", "bei NaCl rund −411 kJ/mol"],
      ],
      quiz: [
        "Warum verläuft die Reaktion 2 Na + Cl₂ → 2 NaCl stark exotherm, obwohl die Ionisierung von Natrium viel Energie erfordert?",
        "Die beim Zusammentreten der Na⁺- und Cl⁻-Ionen zum Ionengitter freiwerdende Gitterenergie ist weit größer als alle Aufwendungen.",
        "Weil Natrium-Atome bei der Elektronenabgabe spontan Energie freisetzen.",
        "Weil die Spaltung des Cl₂-Moleküls stark exotherm verläuft.",
        "Sowohl Spaltung von Cl₂ als auch Ionisierung von Na kosten Energie; erst die Gitterenergie macht die Bilanz stark exotherm.",
      ],
      lab: makeLab("salzbildung-energie"),
      exercises: [
        {
          id: "salzbildung-bilanz",
          make(rng, level) {
            const s = rng.pick(SALT_FORMATION_ENERGIES);
            const total = saltTotalReactionEnergy(s);
            const ionOnly = s.ionizationEnergy + s.electronGainEnergy;
            if (level === 1) {
              return {
                prompt: `Berechne die gesamte Reaktionsenergie ΔEᵢ für 1 mol ${s.name} (${s.formula}) aus den vier Teilschritten.`,
                given: [
                  `Zerlegung in freie Atome: +${s.atomizationAndDissociation} kJ/mol`,
                  `Ionisierungsenergie: +${s.ionizationEnergy} kJ/mol`,
                  `Elektronenaufnahme: ${signed(s.electronGainEnergy)} kJ/mol`,
                  `Gitterenergie: ${signed(s.latticeEnergy)} kJ/mol`,
                ],
                formulaHint: "ΔEᵢ = Zerlegung + Ionisierungsenergie + Elektronenaufnahme + Gitterenergie",
                fields: [
                  withSlips(
                    numberField("ΔEᵢ =", total, "kJ/mol", 0),
                    [-total, "Prüfe das Vorzeichen: die exotherme Gesamtenergie ist negativ!"],
                    [total - s.latticeEnergy, "Du hast die Gitterenergie vergessen – genau sie treibt die Reaktion an!"],
                  ),
                ],
                steps: [
                  `Alle vier Energieumsätze vorzeichenrichtig addieren:`,
                  `${s.atomizationAndDissociation} + ${s.ionizationEnergy} + (${signed(s.electronGainEnergy)}) + (${signed(s.latticeEnergy)}) kJ/mol`,
                  `<strong>${signed(total)} kJ/mol</strong>`,
                ],
              };
            }
            return {
              prompt: `Bei der Bildung von 1 mol ${s.name} (${s.formula}) betragen Zerlegung und Ionisierung zusammen +${s.atomizationAndDissociation + s.ionizationEnergy} kJ/mol, die Elektronenaufnahme ${signed(s.electronGainEnergy)} kJ/mol und die gemessene Gesamtreaktionsenergie ${signed(total)} kJ/mol. Wie groß ist die freiwerdende Gitterenergie (mit Vorzeichen)?`,
              given: [],
              fields: [
                withSlips(
                  numberField("Gitterenergie =", s.latticeEnergy, "kJ/mol", 0),
                  [-s.latticeEnergy, "Die Bildung des Ionengitters setzt Energie frei → negatives Vorzeichen!"],
                  [ionOnly, "Das ist nur die Summe der Ionenbildung, nicht die Gitterenergie."],
                ),
              ],
              steps: [
                `Gitterenergie = ΔEᵢ − (Zerlegung + Ionisierung + Elektronenaufnahme)`,
                `${signed(total)} − (${s.atomizationAndDissociation + s.ionizationEnergy} + (${signed(s.electronGainEnergy)})) kJ/mol`,
                `<strong>${signed(s.latticeEnergy)} kJ/mol</strong>`,
              ],
            };
          },
        },
        cases(
          "gitterenergie-deuten",
          [
            cc(
              "Was geschieht energetisch, wenn man nur ein einzelnes Na-Atom und ein einzelnes Cl-Atom in der Gasphase Elektronen austauschen lässt?",
              "Der Vorgang bleibt insgesamt endotherm (+147 kJ/mol), da die Ionisierungsenergie von Na größer ist als der Gewinn beim Cl.",
              ["Es wird sofort so viel Wärme frei wie bei der Kristallbildung.", "Es entsteht sofort ein fester Salzkristall aus zwei Atomen."],
              "Erst viele Ionen gemeinsam bauen ein Kristallgitter auf und setzen Gitterenergie frei.",
              "Wie viele Ionen braucht es für Gitterenergie?",
            ),
            cc(
              "Wovon hängt die Größe der Gitterenergie eines Salzes vor allem ab?",
              "Von den Ionenladungszahlen (z. B. 2+/2− bei MgO deutlich stärker als 1+/1− bei NaCl) und dem Ionenabstand.",
              ["Nur von der Raumtemperatur.", "Nur von der Farbe des Salzes."],
              "Höhere Ladungen und kleinere Radien führen zu stärkerer elektrostatischer Anziehung.",
              "Warum hat MgO eine rund fünfmal größere Gitterenergie als NaCl?",
            ),
          ],
          [
            cc(
              "Magnesiumoxid (MgO) besitzt eine extrem große Gitterenergie (−3791 kJ/mol). Welche Alltagseigenschaft folgt daraus direkt?",
              "Ein extrem hoher Schmelzpunkt (über 2800 °C) – ideal für feuerfeste Steine in Schmelzöfen.",
              ["Dass MgO bereits bei Raumtemperatur schmilzt.", "Dass MgO aus ungeladenen Molekülen besteht."],
              "Je größer die Gitterenergie, desto schwerer lassen sich die Ionen aus dem Gitter lösen.",
              "Was muss beim Schmelzen eines Salzes überwunden werden?",
            ),
            cc(
              "Warum zerfällt ein Kochsalzkristall bei Zimmertemperatur nicht einfach wieder in Natrium und Chlorgas?",
              "Die Rückreaktion müsste die gesamte Gitterenergie überwinden und ist stark endotherm.",
              ["Weil NaCl keine Elektronen enthält.", "Weil Chlorgas schwerer ist als Natrium."],
              "Der Salzkristall liegt energetisch tief in einer stabilen Senke.",
              "Vergleiche das Energieniveau des Kristalls mit dem der Elemente!",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 3, {
      id: "redox-donator-akzeptor",
      title: "Redoxreaktionen als Elektronenübergang (Donator-Akzeptor-Konzept)",
      subtitle: "Oxidation, Reduktion, Reduktionsmittel (Donator) und Oxidationsmittel (Akzeptor)",
      bindings: { NTG: 3, CH: 6 },
      why: "Früher bedeutete „Oxidation“ nur Reaktion mit Sauerstoff. Jetzt erkennst du: Auch Salzbildung, Verdrängungsreaktionen und Elektrolyse folgen demselben Prinzip – dem Austausch von Elektronen.",
      html: "<p>Beim Verbrennen von Magnesium, bei der Salzbildung aus Natrium und Chlor und bei der Elektrolyse passiert im Kern dasselbe: Elektronen wechseln von einem Teilchen auf ein anderes. Dieses gemeinsame Muster heißt <strong>Donator-Akzeptor-Konzept</strong> der <strong>Redoxreaktionen</strong>:</p><ul><li><strong>Oxidation = Elektronenabgabe</strong> (z. B. Zn → Zn²⁺ + 2 e⁻ oder 2 Cl⁻ → Cl₂ + 2 e⁻).</li><li><strong>Reduktion = Elektronenaufnahme</strong> (z. B. Cu²⁺ + 2 e⁻ → Cu oder I₂ + 2 e⁻ → 2 I⁻).</li><li><strong>Reduktionsmittel = Elektronendonator:</strong> Es <em>gibt</em> Elektronen ab, reduziert dadurch den Partner und wird selbst oxidiert.</li><li><strong>Oxidationsmittel = Elektronenakzeptor:</strong> Es <em>nimmt</em> Elektronen auf, oxidiert dadurch den Partner und wird selbst reduziert.</li></ul><p>Oxidation und Reduktion laufen immer gekoppelt ab: Ohne Akzeptor kann kein Donator seine Elektronen abgeben.</p><div class=\"example\"><strong>Beispiel:</strong> Bei Zn + I₂ → ZnI₂ gibt Zink Elektronen ab (Oxidation; Zn ist der Elektronendonator / das Reduktionsmittel). Iod nimmt die Elektronen auf (Reduktion; I₂ ist der Elektronenakzeptor / das Oxidationsmittel).</div>",
      diagram: DIAGRAMS["redox-donator-akzeptor"],
      rule: "Oxidation = Elektronenabgabe (Donator = Reduktionsmittel) · Reduktion = Elektronenaufnahme (Akzeptor = Oxidationsmittel) · Beide laufen stets gekoppelt ab",
      terms: [
        ["Oxidation / Reduktion", "Oxidation: e⁻‑Abgabe · Reduktion: e⁻‑Aufnahme", "Merke: Donator gibt, Akzeptor nimmt"],
        ["Reduktionsmittel", "Elektronendonator (wird selbst oxidiert)", "z. B. unedle Metalle Mg, Zn, Fe"],
        ["Oxidationsmittel", "Elektronenakzeptor (wird selbst reduziert)", "z. B. Cl₂, I₂, O₂, Cu²⁺, Ag⁺"],
      ],
      quiz: [
        "Bei der Reaktion 2 Mg + O₂ → 2 MgO gibt Magnesium Elektronen an Sauerstoff ab. Welche Rolle hat Magnesium?",
        "Magnesium wird oxidiert und wirkt als Elektronendonator (Reduktionsmittel).",
        "Magnesium wird reduziert und wirkt als Oxidationsmittel.",
        "Magnesium nimmt Elektronen auf und wirkt als Elektronendonator.",
        "Wer Elektronen abgibt, wird oxidiert und ist gleichzeitig der Elektronendonator (das Reduktionsmittel für den Partner).",
      ],
      lab: makeLab("donator-akzeptor"),
      exercises: [
        cases(
          "donator-rollen",
          [
            cc(
              "Was ist ein Elektronenakzeptor bei einer Redoxreaktion?",
              "Das Oxidationsmittel – es nimmt Elektronen auf und wird dabei reduziert.",
              ["Das Reduktionsmittel – es gibt Elektronen ab.", "Ein unbeteiligter Katalysator."],
              "Akzeptor (lat. accipere = annehmen) nimmt Elektronen auf.",
              "Wird der Akzeptor selbst oxidiert oder reduziert?",
            ),
            cc(
              "Bestimme die Teilreaktion: Cl₂ + 2 e⁻ → 2 Cl⁻",
              "Reduktion (Elektronenaufnahme durch Cl₂)",
              ["Oxidation (Elektronenabgabe)", "Physikalische Verflüssigung"],
              "Elektronen stehen auf der linken Seite → sie werden aufgenommen.",
              "Auf welcher Seite des Pfeils stehen die Elektronen?",
            ),
          ],
          [
            cc(
              "Bei der Reaktion Fe + Cu²⁺ → Fe²⁺ + Cu ist Cu²⁺ der Reaktionspartner von Eisen. Welches Teilchen wirkt als Oxidationsmittel?",
              "Cu²⁺ (es nimmt 2 Elektronen von Fe auf und oxidiert so das Eisen).",
              ["Fe (es gibt Elektronen ab).", "Fe²⁺ (es entsteht erst am Ende)."],
              "Oxidationsmittel ist der Stoff auf Eduktseite, der Elektronen aufnimmt.",
              "Welches Edukt nimmt die Elektronen auf?",
            ),
            cc(
              "Warum kann es in einem abgeschlossenen Reagenzglas keine isolierte Oxidation ohne gleichzeitige Reduktion geben?",
              "Freie Elektronen können sich nicht in einer Lösung ansammeln; abgegebene Elektronen müssen direkt von einem Akzeptor aufgenommen werden.",
              ["Weil Sauerstoff immer schwerer ist als Metalle.", "Weil sich Atome sonst in Ionen auflösen."],
              "Elektronenerhaltung koppelt Donator und Akzeptor untrennbar.",
              "Wo bleiben die abgegebenen Elektronen einer Oxidation?",
            ),
          ],
        ),
        cases(
          "redox-klassifizieren",
          [
            cc(
              "Welcher Vorgang ist eine Redoxreaktion?",
              "2 Na + Cl₂ → 2 NaCl (Elektronenübergang von Na auf Cl)",
              ["NaCl(s) → Na⁺(aq) + Cl⁻(aq) (Lösen von Kochsalz in Wasser)", "H₂O(l) → H₂O(g) (Sieden von Wasser)"],
              "Beim Lösen und Sieden sind bereits Ionen oder Moleküle da – kein Elektron wechselt den Partner.",
              "Bei welcher Reaktion wechseln Elektronen von einem Element auf ein anderes?",
            ),
            cc(
              "Was gilt bei der Reaktion 2 Al + 3 Cl₂ → 2 AlCl₃?",
              "Al ist der Elektronendonator, Cl₂ der Elektronenakzeptor.",
              ["Cl₂ ist der Elektronendonator.", "Es werden gar keine Elektronen übertragen."],
              "Aluminium gibt je 3 Valenzelektronen ab; Chlor nimmt je 1 auf.",
              "Welcher Partner wird zum Kation?",
            ),
          ],
          [
            cc(
              "Bei der Elektrolyse von ZnI₂ gilt am Pluspol: 2 I⁻ → I₂ + 2 e⁻. Ist das Iodid-Ion hier Donator oder Akzeptor?",
              "Elektronendonator (es gibt am Pluspol Elektronen ab und wird oxidiert).",
              ["Elektronenakzeptor", "Es nimmt am Pluspol Elektronen auf"],
              "An der Anode findet stets die Oxidation (Elektronenabgabe) statt.",
              "Verliert oder gewinnt I⁻ Elektronen, wenn I₂ entsteht?",
            ),
            cc(
              "Aus ökologischer Sicht verbraucht die Elektrolyse große Mengen Strom, ermöglicht aber auch Metallgewinnung ohne Kohle-Reduktionsmittel. Was spart dabei CO₂?",
              "Der Betrieb von Elektrolysen mit Strom aus erneuerbaren Energien vermeidet direkte CO₂‑Emissionen fossiler Reduktionsmittel.",
              ["Elektrolyse benötigt keinerlei Energie.", "Bei der Elektrolyse verschwinden Kohlenstoffatome."],
              "Grüner Strom ersetzt fossile Reduktionsmittel und mindert Treibhausgase.",
              "Welcher Faktor entscheidet über die Klimabilanz einer Elektrolyse?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 4, {
      id: "metalle-salzloesungen",
      title: "Metalle in Metallsalzlösungen und Redoxteilgleichungen",
      subtitle: "Abscheidung von Metallen auf der Teilchenebene deuten und Teilgleichungen ausgleichen",
      bindings: { NTG: 3, CH: 6 },
      why: "Taucht man einen blanken Eisennagel in blaue Kupfersulfatlösung, überzieht er sich sofort rotbraun und die Lösung entfärbt sich. Mit Redoxteilgleichungen bilanzierst du genau, wie viele Elektronen wechseln.",
      html: "<p>Gibt man ein unedleres Metall in die Salzlösung eines edleren Metalls, läuft freiwillig ein <strong>Elektronenübergang</strong> ab: Das unedlere Metall gibt Elektronen ab (<strong>Oxidation</strong>) und geht als farbloses oder andersfarbiges Kation in Lösung; die edleren Metall-Kationen aus der Lösung nehmen diese Elektronen auf (<strong>Reduktion</strong>) und scheiden sich als fester Metallbelag ab.</p><p>Um solche Vorgänge exakt zu beschreiben, stellst du zuerst getrennte <strong>Redoxteilgleichungen</strong> auf und bringst danach die Anzahl der abgegebenen und aufgenommenen Elektronen auf das kleinste gemeinsame Vielfache (<strong>Elektronenbilanz</strong>):</p><ul><li><em>Oxidation:</em> Al → Al³⁺ + 3 e⁻ (× 2)</li><li><em>Reduktion:</em> Cu²⁺ + 2 e⁻ → Cu (× 3)</li><li><em>Gesamtgleichung (6 e⁻ übertragen):</em> <strong>2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu</strong></li></ul><div class=\"example\"><strong>Beispiel:</strong> Taucht ein Kupferdraht in farblose Silbernitratlösung (Ag⁺), glitzern schnell feine Silbernadeln, während sich die Lösung durch gebildete Cu²⁺-Ionen hellblau färbt: Cu → Cu²⁺ + 2 e⁻ und 2 Ag⁺ + 2 e⁻ → 2 Ag → Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag.</div>",
      diagram: DIAGRAMS["metalle-salzloesungen"],
      rule: "Teilgleichungen für Oxidation und Reduktion getrennt aufstellen · Durch Vervielfachen auf dieselbe Elektronenzahl bringen · Erst dann zur Gesamtgleichung addieren",
      terms: [
        ["Teilgleichung", "Oxidation oder Reduktion einzeln mit e⁻", "zeigt exakt Elektronenabgabe bzw. ‑aufnahme"],
        ["Elektronenbilanz", "abgegebene e⁻ = aufgenommene e⁻", "sichert Ladungs- und Atomerhaltung"],
        ["Beobachtungszeichen", "Metallbelag + Farbänderung der Lösung", "z. B. Cu²⁺ blau → blasser; Fe²⁺ blassgrün"],
      ],
      quiz: [
        "Magnesium (bildet Mg²⁺) reagiert mit einer Silbernitratlösung (enthält Ag⁺). Wie lautet die ausgeglichene Gesamtgleichung?",
        "Mg + 2 Ag⁺ → Mg²⁺ + 2 Ag",
        "Mg + Ag⁺ → Mg²⁺ + Ag",
        "2 Mg + Ag⁺ → 2 Mg²⁺ + Ag",
        "Ein Mg‑Atom gibt 2 Elektronen ab; dafür müssen genau zwei Ag⁺‑Ionen je 1 Elektron aufnehmen.",
      ],
      lab: makeLab("metall-tauchversuch"),
      exercises: [
        {
          id: "elektronen-bilanz",
          make(rng, level) {
            const pairs: Array<[number, number]> = [
              [1, 4], // Al + Cu2+ -> 6 e-, 2 Al + 3 Cu2+
              [1, 5], // Al + Ag+ -> 3 e-, 1 Al + 3 Ag+
              [2, 5], // Zn + Ag+ -> 2 e-, 1 Zn + 2 Ag+
              [0, 5], // Mg + Ag+ -> 2 e-, 1 Mg + 2 Ag+
              [4, 5], // Cu + Ag+ -> 2 e-, 1 Cu + 2 Ag+
              [3, 4], // Fe + Cu2+ -> 2 e-, 1 Fe + 1 Cu2+
            ];
            const [mIdx, iIdx] = rng.pick(pairs);
            const m = METAL_REDOX_SERIES[mIdx];
            const ion = METAL_REDOX_SERIES[iIdx];
            const res = balancedMetalRedox(mIdx, iIdx);
            if (level === 1) {
              return {
                prompt: `${m.name} (${m.symbol} → ${m.ionFormula}) reagiert mit einer ${ion.ionFormula}-Lösung (${ion.ionFormula} → ${ion.symbol}). Wie viele Elektronen werden im kleinsten ganzzahligen Umsatz übertragen, und wie viele ${ion.ionFormula}-Ionen werden benötigt?`,
                given: [`Oxidation: ${m.symbol} → ${m.ionFormula} + ${m.charge} e⁻`, `Reduktion: ${ion.ionFormula} + ${ion.charge === 1 ? "" : `${ion.charge} `}e⁻ → ${ion.symbol}`],
                formulaHint: "Suche das kleinste gemeinsame Vielfache (kgV) der Ladungszahlen!",
                fields: [
                  withSlips(
                    numberField("Übertragene e⁻ =", res.electronsTransferred, "", 0),
                    [m.charge + ion.charge, "Du hast die Elektronen addiert statt das kleinste gemeinsame Vielfache zu bilden."],
                  ),
                  withSlips(
                    numberField(`Anzahl ${ion.ionFormula} =`, res.ionCoeff, "", 0),
                    [res.metalCoeff, `Das ist der Koeffizient von ${m.symbol}, nicht von ${ion.ionFormula}.`],
                  ),
                ],
                steps: [
                  `kgV(${m.charge}, ${ion.charge}) = ${res.electronsTransferred} Elektronen.`,
                  `Für ${res.electronsTransferred} e⁻ braucht man ${res.metalCoeff} ${m.symbol} und ${res.ionCoeff} ${ion.ionFormula}.`,
                  `<strong>${res.electronsTransferred} Elektronen, ${res.ionCoeff} ${ion.ionFormula}</strong>`,
                ],
              };
            }
            return {
              prompt: `Ein Blankblech aus ${m.name} (bildet ${m.ionFormula}) taucht in eine ${ion.name}-Salzlösung (mit ${ion.ionFormula}). Bestimme die kleinsten ganzzahligen Koeffizienten a und b in: a ${m.symbol} + b ${ion.ionFormula} → a ${m.ionFormula} + b ${ion.symbol}.`,
              given: [],
              fields: [
                withSlips(
                  numberField(`a (${m.symbol}) =`, res.metalCoeff, "", 0),
                  [m.charge, "Prüfe das Verhältnis über die ausgetauschten Elektronen!"],
                ),
                withSlips(
                  numberField(`b (${ion.ionFormula}) =`, res.ionCoeff, "", 0),
                  [1, "Die Gesamtladung muss auf beiden Seiten gleich sein!"],
                ),
              ],
              steps: [
                `Oxidation: ${res.oxidationHalf}`,
                `Reduktion: ${res.reductionHalf}`,
                `<strong>a = ${res.metalCoeff}, b = ${res.ionCoeff} (${res.overall})</strong>`,
              ],
            };
          },
        },
        cases(
          "tauchversuch-deuten",
          [
            cc(
              "Was beobachtest du, wenn ein Zinkstreifen in eine blaue Kupfer(II)-sulfatlösung gestellt wird?",
              "Dunkler bzw. rotbrauner Kupferbelag auf dem Zink; die blaue Farbe der Lösung blasst ab.",
              ["Die Lösung wird tiefdunkelblau und das Zink bleibt glänzend.", "Es bildet sich ein weißer Belag aus Zinksulfat ohne Elektronenübergang."],
              "Cu²⁺-Ionen (blau) werden zu festem Cu reduziert und verlassen die Lösung; farblose Zn²⁺-Ionen gehen in Lösung.",
              "Welches Ion verursacht die blaue Farbe?",
            ),
            cc(
              "Warum bleibt ein Silberlöffel in Zinksulfatlösung völlig unverändert?",
              "Silber ist edler als Zink und gibt keine Elektronen an Zn²⁺ ab.",
              ["Weil Zinksulfat gar keine Ionen enthält.", "Weil Silber keine Elektronen besitzt."],
              "Der Elektronendonator müsste unedler sein als der Partner in Lösung.",
              "Welches der beiden Metalle ist edler: Silber oder Zink?",
            ),
          ],
          [
            cc(
              "In einem Reagenzglas liegt eine blassgrüne Eisen(II)-Lösung vor; nach Zugabe von Magnesiumspänen entfärbt sich die Lösung und graues Metall scheidet sich ab. Was ist passiert?",
              "Magnesium (unedler) reduziert Fe²⁺-Ionen zu Eisen und geht selbst als farbloses Mg²⁺ in Lösung.",
              ["Eisen hat Magnesium aufgelöst.", "Die grüne Farbe kam von Magnesium-Ionen."],
              "Mg ist unedler als Fe: Mg + Fe²⁺ → Mg²⁺ + Fe.",
              "Welches Metall steht weiter oben in der Redoxreihe?",
            ),
            cc(
              "Warum dürfen Salzlösungen mit Kupfer-Ionen nicht über alte verzinkte Stahlrohre entsorgt werden?",
              "Kupfer-Ionen oxidieren Zink und Eisen der Rohre zu löslichen Ionen – die Rohre werden zerfressen!",
              ["Weil Kupfer-Ionen die Rohre verstärken.", "Weil Zink edler ist als Kupfer."],
              "Unedlere Rohrmetalle lösen sich durch Redoxkorrosion auf.",
              "Wie reagieren unedle Metalle mit Cu²⁺-Ionen?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 5, {
      id: "redoxreihe-metalle",
      title: "Redoxreihe der Metallatome und Metall-Ionen",
      subtitle: "Reduktions- und Oxidationskraft ordnen und Reaktionen vorhersagen",
      bindings: { NTG: 3 },
      profil: true,
      why: "Muss man jedes Paar aus Metall und Salzlösung neu ausprobieren? Nein – eine einzige Rangliste, die Redoxreihe, sagt jede Kombination sofort voraus.",
      html: "<p>Aus systematischen Tauchversuchen ergibt sich die <strong>Redoxreihe der Metalle</strong> (geordnet von sehr unedel nach edel):</p><p class=\"formula-line\"><strong>Mg &gt; Al &gt; Zn &gt; Fe &gt; Cu &gt; Ag</strong> (Bestreben zur Elektronenabgabe)</p><p>Je weiter links ein <strong>Metallatom</strong> steht, desto leichter gibt es Elektronen ab (stärkstes <strong>Reduktionsmittel</strong> / Elektronendonator). Für die dazugehörigen <strong>Metall-Ionen</strong> gilt genau die umgekehrte Reihenfolge:</p><p class=\"formula-line\"><strong>Mg²⁺ &lt; Al³⁺ &lt; Zn²⁺ &lt; Fe²⁺ &lt; Cu²⁺ &lt; Ag⁺</strong> (Bestreben zur Elektronenaufnahme)</p><p>Je weiter rechts ein Kation steht, desto begieriger nimmt es Elektronen auf (stärkstes <strong>Oxidationsmittel</strong> / Elektronenakzeptor). Eine freiwillige Redoxreaktion läuft genau dann ab, wenn der Elektronendonator weiter links (unedler) steht als das Kation des Partners.</p><div class=\"example\"><strong>Beispiel:</strong> Reagiert Eisen (Fe) mit Al³⁺-Ionen? Nein – Aluminium steht links von Eisen; Al³⁺ hält seine Elektronen fest bzw. Fe ist edler als Al. Dagegen reagiert Fe mit Cu²⁺ und Ag⁺ sofort!</div>",
      diagram: DIAGRAMS["redoxreihe-metalle"],
      rule: "Unedle Metallatome geben leicht Elektronen ab · Edle Metall-Kationen nehmen leicht Elektronen auf · Reaktion läuft nur von „unedleres Metall“ → „edleres Kation“",
      terms: [
        ["Redoxreihe (Metalle)", "Mg > Al > Zn > Fe > Cu > Ag", "Abnahme der Reduktionskraft von links nach rechts"],
        ["Redoxreihe (Ionen)", "Ag⁺ > Cu²⁺ > Fe²⁺ > Zn²⁺ > Al³⁺ > Mg²⁺", "Zunahme der Oxidationskraft"],
        ["Edelmetalle", "z. B. Silber, Gold", "geben kaum Elektronen ab, bleiben blank"],
      ],
      quiz: [
        "Welches der vier Metall-Ionen ist nach der Redoxreihe das stärkste Oxidationsmittel (nimmt am leichtesten Elektronen auf)?",
        "Ag⁺ (Silber-Ion)",
        "Mg²⁺ (Magnesium-Ion)",
        "Zn²⁺ (Zink-Ion)",
        "Silber ist das edelste dieser Metalle – deshalb nimmt sein Kation Ag⁺ am stärksten Elektronen auf, um wieder metallisches Silber zu bilden.",
      ],
      lab: makeLab("redoxreihe"),
      exercises: [
        cases(
          "redoxreihe-vorhersage",
          [
            cc(
              "Du mischst Zink mit je einer Lösung von Mg²⁺, Fe²⁺ und Ag⁺. In welchen Lösungen läuft eine Reaktion ab?",
              "In der Fe²⁺- und der Ag⁺-Lösung (beide Metalle sind edler als Zink).",
              ["In allen drei Lösungen", "Nur in der Mg²⁺-Lösung"],
              "Zink steht in der Redoxreihe vor Fe und Ag, aber hinter Mg.",
              "Vergleiche die Position von Zn in der Reihe Mg > Al > Zn > Fe > Cu > Ag!",
            ),
            cc(
              "Welches Metall hat die größere Elektronenabgabebereitschaft: Aluminium oder Kupfer?",
              "Aluminium (es steht weiter auf der unedlen Seite der Redoxreihe).",
              ["Kupfer", "Beide sind exakt gleich edel."],
              "Aluminium gibt leichter Elektronen ab als Kupfer.",
              "Welches Metall reagiert heftiger, Al oder Cu?",
            ),
          ],
          [
            cc(
              "Ein unbekanntes Metall X überzieht sich in Cu²⁺-Lösung mit Kupfer, reagiert aber in Fe²⁺-Lösung nicht. Wo steht X in der Redoxreihe?",
              "Zwischen Eisen und Kupfer (unedler als Cu, aber edler als Fe).",
              ["Noch unedler als Magnesium", "Noch edler als Silber"],
              "Reaktion mit Cu²⁺ bedeutet unedler als Cu; keine Reaktion mit Fe²⁺ bedeutet edler als Fe.",
              "Grenze X durch beide Versuche von oben und unten ein!",
            ),
            cc(
              "Warum kommen Gold und Silber in der Natur gediegen (als reine Metalle) vor, Magnesium und Natrium aber ausschließlich als Salze/Minerale?",
              "Edelmetalle geben kaum Elektronen ab; unedle Metalle oxidieren mit Sauerstoff und Wasser sofort zu Kationen.",
              ["Weil Gold keine Elektronen in der Hülle hat.", "Weil Natrium schon vor Millionen Jahren verdampft ist."],
              "Sehr unedle Metalle sind als reine Elemente thermodynamisch extrem reaktiv.",
              "Wie stark ist das Bestreben zur Elektronenabgabe bei Mg vs. Au/Ag?",
            ),
          ],
        ),
        cases(
          "redoxreihe-batterie",
          [
            cc(
              "Du willst aus zwei Metallen und ihren Salzlösungen eine möglichst kräftige Batterie bauen. Welche Kombination der Reihe Mg, Zn, Fe, Cu wählst du?",
              "Magnesium (Minuspol) und Kupfer/Cu²⁺ (Pluspol) – größter Abstand in der Redoxreihe.",
              ["Eisen und Zink – sie stehen dicht nebeneinander.", "Zwei identische Kupferbleche in derselben Lösung."],
              "Je größer der Unterschied der Elektronendonator-Stärke, desto höher die Spannung.",
              "Welche zwei Partner liegen am weitesten auseinander?",
            ),
            cc(
              "Welches Ion in einer Lösung lässt sich selbst von Kupfer noch zu Metall reduzieren?",
              "Ag⁺ (Silber-Ion)",
              ["Zn²⁺ (Zink-Ion)", "Fe²⁺ (Eisen-Ion)"],
              "Nur Kationen edlerer Metalle rechts von Cu (wie Ag⁺) nehmen Elektronen von Cu auf.",
              "Welches Metall steht rechts von Kupfer?",
            ),
          ],
          [
            cc(
              "Warum schützt eine dünne Zinkschicht (Verzinken) einen Eisenzaun sogar dann vor Rost, wenn die Schicht leicht zerkratzt ist?",
              "Zink ist unedler als Eisen und gibt im Kontakt bevorzugt Elektronen ab („Opferanode“).",
              ["Zink ist edler als Eisen und überzieht Eisen nur wie Lack.", "Zink verhindert jeglichen Kontakt mit Luft durch Magnetismus."],
              "Das unedlere Metall oxidiert zuerst und schützt so das Eisen.",
              "Welches Metall ist der stärkere Elektronendonator: Zn oder Fe?",
            ),
            cc(
              "Warum gilt bei einer Batterie aus Al und Ag⁺ die Formel: das edlere Metall bildet den Pluspol?",
              "Die Kationen des edleren Metalls nehmen am Pluspol Elektronen auf; das unedlere Metall gibt am Minuspol Elektronen ab.",
              ["Weil das edlere Metall mehr Elektronen an den Draht abgibt.", "Weil Silber-Ionen immer negativ geladen sind."],
              "Der Elektronenfluss richtet sich immer vom unedleren Donator zum edleren Akzeptor.",
              "Welcher Pol gibt Elektronen in den äußeren Stromkreis ab?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 6, {
      id: "galvanische-elemente",
      title: "Elektrochemische Stromerzeugung: Batterien und Daniell-Element",
      subtitle: "Räumlich getrennte Redoxreaktion liefert nutzbaren elektrischen Strom",
      bindings: { NTG: 3, CH: 6 },
      profil: true,
      why: "Beim direkten Eintauchen von Zink in Iodlösung oder Cu²⁺ entsteht nur Wärme. Erst wenn du Donator und Akzeptor räumlich trennst, fließen die Elektronen durch ein Kabel und betreiben dein Handy.",
      html: "<p>In einem <strong>galvanischen Element</strong> (einer Batterie) läuft eine freiwillige Redoxreaktion räumlich getrennt in zwei Halbzellen ab. Statt die Elektronen direkt am Metallblech zu übergeben, wandern sie durch einen äußeren metallischen Leiter von Pol zu Pol und leisten dabei elektrische Arbeit.</p><ul><li><strong>Minuspol (Anode):</strong> Hier findet die <strong>Oxidation</strong> statt. Atome des unedleren Metalls (z. B. Zink in der Zink-Iod-Batterie oder im Daniell-Element, bzw. Magnesium in der Magnesium-Iod-Batterie) geben Elektronen an die Elektrode ab und gehen als Kationen in Lösung.</li><li><strong>Pluspol (Kathode):</strong> Hier findet die <strong>Reduktion</strong> statt. Die über das Kabel ankommenden Elektronen werden vom Akzeptor aufgenommen (z. B. I₂ + 2 e⁻ → 2 I⁻ oder Cu²⁺ + 2 e⁻ → Cu).</li><li><strong>Ionenleiter (Diaphragma / Stromschlüssel):</strong> Er verhindert das direkte Mischen der Partner, lässt aber Ionen wandern, damit die Lösungen elektrisch neutral bleiben und der Stromkreis geschlossen ist.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Im Daniell-Element taucht Zink in Zinksulfatlösung (Anode/Minuspol: Zn → Zn²⁺ + 2 e⁻) und Kupfer in Kupfersulfatlösung (Kathode/Pluspol: Cu²⁺ + 2 e⁻ → Cu). Elektronen fließen außen von Zink zu Kupfer!</div>",
      diagram: DIAGRAMS["galvanische-elemente"],
      rule: "Galvanisches Element = räumlich getrennte freiwillige Redoxreaktion · Minuspol (Anode) = Oxidation · Pluspol (Kathode) = Reduktion · Stromschlüssel schließt Ionenkreis",
      terms: [
        ["Anode / Minuspol", "Ort der Oxidation im galvanischen Element", "hier entstehen Elektronen am unedleren Metall"],
        ["Kathode / Pluspol", "Ort der Reduktion im galvanischen Element", "hier werden Elektronen aufgenommen"],
        ["Stromschlüssel / Diaphragma", "ermöglicht Ionenausgleich", "verhindert Raumladung und direkte Reaktion"],
      ],
      quiz: [
        "Wozu braucht eine Zink-Iod-Batterie bzw. ein Daniell-Element einen Stromschlüssel oder ein Diaphragma?",
        "Er schließt den Stromkreis durch Ionenwanderung zum Ladungsausgleich, verhindert aber den direkten Kontakt der Reaktanten.",
        "Er leitet selbst Elektronen durch die Flüssigkeit von Plus nach Minus.",
        "Er verhindert, dass das Zinkblech nass wird.",
        "Ohne Ionenausgleich käme der Elektronenfluss nach Sekundenbruchteilen durch Ladungsstau zum Erliegen.",
      ],
      lab: makeLab("batterie-labor"),
      exercises: [
        cases(
          "galvanisch-pole",
          [
            cc(
              "Was geschieht in einer Magnesium-Iod-Batterie am Minuspol?",
              "Oxidation: Magnesium-Atome geben je 2 Elektronen an die Elektrode ab (Mg → Mg²⁺ + 2 e⁻).",
              ["Reduktion: Iod-Moleküle nehmen Elektronen auf.", "Es wandern positive Mg²⁺-Ionen durch das Kupferkabel."],
              "Am Minuspol einer Batterie sitzt der Elektronendonator (Oxidation).",
              "Welches Teilchen in Mg + I₂ ist der Donator?",
            ),
            cc(
              "In welche Richtung fließen die Elektronen im äußeren Leiterkabel einer Zink-Iod-Batterie?",
              "Von der Zink-Elektrode (Minuspol) zur Graphit-Elektrode in der Iodlösung (Pluspol).",
              ["Von der Iodlösung zur Zink-Elektrode.", "Gar nicht, im Kabel wandern nur I⁻-Ionen."],
              "Elektronen fließen im Metalldraht vom Ort der Abgabe (Minuspol) zum Ort der Aufnahme (Pluspol).",
              "Wo entsteht ein Elektronenüberschuss, wo Elektronenmangel?",
            ),
          ],
          [
            cc(
              "Warum fließt bei direktem Hineinwerfen von Zinkpulver in Kupfersulfatlösung kein Strom durch ein angeschlossenes Kabel?",
              "Die Elektronen wechseln mikroskopisch direkt am Zinkkorn auf Cu²⁺ – es wird nur Wärme frei.",
              ["Weil Zinkpulver nicht leitet.", "Weil Cu²⁺ nicht mit Zink reagiert."],
              "Für elektrischen Strom braucht man räumlich getrennte Halbzellen und äußeren Elektronenweg.",
              "Was unterscheidet den Tauchversuch von einer Batterie?",
            ),
            cc(
              "In welchem Zustand bleibt der Minuspol eines Daniell-Elements nach stundenlangem Betrieb?",
              "Die Zink-Elektrode wird dünner und leichter, weil ständig Zn → Zn²⁺ + 2 e⁻ in Lösung geht.",
              ["Die Zink-Elektrode wird dicker durch Kupferbelag.", "Sie bleibt massenkonstant."],
              "Durch fortlaufende Oxidation lösen sich Zinkatome als Kationen ab.",
              "Was passiert mit der Anode bei Zn → Zn²⁺ + 2 e⁻?",
            ),
          ],
        ),
        cases(
          "galvanisch-vergleich",
          [
            cc(
              "Welcher Teilchenfluss schließt den Stromkreis zwischen den zwei Halbzellen im Inneren der Zelle?",
              "Ionenwanderung (Kationen und Anionen durch Stromschlüssel / Membran)",
              ["Freie Elektronen schwimmen durch das Wasser.", "Neutrale Metallatome wandern durch das Glas."],
              "In wässrigen Elektrolyten leiten ausschließlich bewegliche Ionen den Strom.",
              "Was leitet in Salzlösungen den elektrischen Strom?",
            ),
            cc(
              "Wie unterscheidet sich die Batterie aus Mg/I₂ von der aus Zn/I₂?",
              "Magnesium ist noch unedler als Zink und liefert deshalb eine höhere Spannung.",
              ["Magnesium bildet den Pluspol statt den Minuspol.", "Bei Mg/I₂ werden keine Elektronen ausgetauscht."],
              "Stärkerer Elektronendonator → höhere Zellspannung (ca. 1,9 V vs. 1,3 V).",
              "Steht Mg links oder rechts von Zn in der Redoxreihe?",
            ),
          ],
          [
            cc(
              "Wenn man bei einem Daniell-Element den Stromschlüssel herauszieht, fällt die Spannung sofort auf 0 V. Warum?",
              "Der innere Ionenstromkreis ist unterbrochen; es fließen keine weiteren Elektronen mehr.",
              ["Weil dann die Kupferelektrode schmilzt.", "Weil Zink kein Metall mehr ist."],
              "Jeder Stromkreis erfordert einen geschlossenen Hin- und Rückweg für Ladungsträger.",
              "Bleibt der Stromkreis ohne Stromschlüssel geschlossen?",
            ),
            cc(
              "Warum eignet sich Graphit (Kohlenstoff) als Elektrode in der Iod-Halbzelle?",
              "Graphit leitet Strom gut und wird von Iod nicht selbst oxidiert (inerte Elektrode).",
              ["Graphit ist ein sehr unedles Metall.", "Graphit löst sich in Iodlösung als C⁴⁺ auf."],
              "Die Elektrode liefert nur Elektronen an das Iod, ohne selbst zu reagieren.",
              "Soll die Elektrode in der Plus-Halbzelle selbst mit Iod reagieren?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 7, {
      id: "reversibilitaet-akkus",
      title: "Reversibilität von Redoxreaktionen: Batterie, Akku und Alltagssprache",
      subtitle: "Zusammenhang zwischen freiwilligem Entladen und erzwungenem Laden im Alltag",
      bindings: { NTG: 3, CH: 6 },
      why: "Im Alltag sagt man „meine Batterie ist leer“ oder „Strom wird verbraucht“. Aus chemischer Sicht stimmt das so gar nicht – und genau das erklärt, warum ein Akku wieder geladen werden kann.",
      html: "<p>Viele Redoxreaktionen sind <strong>reversibel</strong> (umkehrbar): Beim Betrieb einer <strong>Zink-Iod-Zelle</strong> als Stromquelle läuft die Reaktion <strong>freiwillig</strong> ab: <strong>Zn + I₂ → Zn²⁺ + 2 I⁻</strong> (galvanisches Element). Schließt man statt eines Verbrauchers eine Gleichspannungsquelle (Netzteil) richtig gepolt an die Zelle an, läuft die <strong>Elektrolyse</strong> in die umgekehrte Richtung ab: <strong>Zn²⁺ + 2 I⁻ → Zn + I₂</strong> (<strong>Ladevorgang eines Akkumulators</strong>).</p><p>Damit kannst du Alltagsformulierungen kritisch bewerten:</p><ul><li><strong>„Leere Batterie“:</strong> Keine Teilchen sind verschwunden (Massenerhaltung!). Die Batterie wiegt leer exakt so viel wie voll. Aufgebraucht sind lediglich die Ausgangsstoffe (Edukte) im Inneren bzw. ihre nutzbare chemische Energie – sie liegen nun als Reaktionsprodukte vor.</li><li><strong>„Geladener Akku“:</strong> Im Akku ist keine fertige Elektrizität „eingefüllt“, sondern durch Elektrolyse wurden wieder energiereiche Ausgangsstoffe (z. B. Zink und Iod bzw. Elektrodenmaterialien) regeneriert.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Ein Lithium-Ionen-Akku wird beim Telefonieren zum galvanischen Element (freiwillige Redoxreaktion gibt Energie ab) und am Ladegerät zur Elektrolysezelle (erzwungene Rückreaktion stellt Ausgangszustand wieder her).</div>",
      diagram: DIAGRAMS["reversibilitaet-akkus"],
      rule: "Freiwillige Redoxreaktion (Entladen, galvanisches Element) ⇌ erzwungene Rückreaktion (Laden, Elektrolyse) · Eine „leere“ Batterie behält ihre volle Masse",
      terms: [
        ["Reversibilität", "Entladen (freiwillig) ⇌ Laden (Elektrolyse)", "Grundprinzip jedes Akkus"],
        ["„Leere Batterie“", "Reaktanten vollständig zu Produkten umgesetzt", "Masse bleibt exakt gleich"],
        ["„Geladener Akku“", "Ausgangsstoffe durch Elektrolyse wiederhergestellt", "Energie als chemische Energie gespeichert"],
      ],
      quiz: [
        "Eine Smartphone-Batterie ist „leer“, obwohl kein Gramm Material entwichen ist. Was trifft chemisch zu?",
        "Die Masse ist gleich geblieben; die chemischen Ausgangsstoffe haben sich in energieärmere Produkte umgewandelt.",
        "Die Elektronen haben die Batterie verlassen, weshalb der Akku deutlich leichter geworden ist.",
        "Ein Akku kann niemals durch eine Elektrolyse wieder geladen werden.",
        "Nach dem Gesetz der Massenerhaltung bleiben alle Atome im geschlossenen Gehäuse erhalten; verbraucht ist nur der Stoffvorrat an Reaktanten.",
      ],
      lab: makeLab("akku-zyklus"),
      exercises: [
        cases(
          "reversibel-alltag",
          [
            cc(
              "Was bedeutet die Aussage „Der Akku ist voll geladen“ fachlich genau?",
              "Durch eine erzwungene Elektrolyse liegen die energiereichen Ausgangsstoffe der Redoxreaktion wieder getrennt vor.",
              ["Der Akku enthält tausende zusätzliche Elektronen als reine Masse.", "Im Akku drehen sich permanente Zahnräder."],
              "Laden speichert Energie als chemische Energie durch Umkehr der Redoxreaktion.",
              "Wie wird die Energie beim Laden chemisch gespeichert?",
            ),
            cc(
              "Welche Umkehrung gilt beim Laden eines Zink-Iod-Akkus im Vergleich zum Entladen?",
              "Beim Entladen wird Zn zu Zn²⁺ oxidiert; beim Laden werden Zn²⁺-Ionen wieder zu Zn reduziert.",
              ["Beim Laden entsteht noch mehr Zn²⁺ durch weitere Oxidation von Zn.", "Es laufen exakt dieselben Vorgänge in derselben Richtung ab."],
              "Laden erzwingt die genaue Rückreaktion der Entladung.",
              "Wie verhält sich die Elektrolyse zur freiwilligen Zellreaktion?",
            ),
          ],
          [
            cc(
              "Warum lassen sich Primärbatterien (z. B. einfache Zink-Kohle-Haushaltsbatterien) nicht sicher wiederaufladen?",
              "Nebenreaktionen und ungleichmäßige Abscheidungen bzw. Gasbildung zerstören den Zellaufbau oder können die Zelle zum Platzen bringen.",
              ["Weil darin keine Redoxreaktionen stattfinden.", "Weil Primärbatterien nach dem Entladen keine Atome mehr enthalten."],
              "Nur konstruktiv reversible Zellen (Akkus) führen die Teilreaktionen sauber rückwärts.",
              "Sind alle Redoxzellen im Alltag technisch reversibel aufgebaut?",
            ),
            cc(
              "Eine Schülerantwort lautet: „Beim Entladen fließen Elektronen heraus, bis keine Elektronen mehr im Akku sind.“ Wie korrigierst du das?",
              "Für jedes abgeflossene Elektron am Minuspol fließt am Pluspol genau ein Elektron wieder in die Zelle hinein – nur die Reaktionspartner verbrauchen sich.",
              ["Richtig, am Ende besitzt der Akku gar keine Elektronen mehr.", "Nur Protonen verlassen den Akku über das Ladekabel."],
              "Im geschlossenen Stromkreis bleibt die Gesamtzahl aller Elektronen in der Zelle jederzeit gleich.",
              "Ist ein geschlossener Stromkreis eine Einbahnstraße ohne Rückfluss?",
            ),
          ],
        ),
        cases(
          "akku-bilanz",
          [
            cc(
              "Welcher Energietyp wird beim Laden eines Akkus in chemische Energie umgewandelt?",
              "Elektrische Energie aus der Steckdose",
              ["Ausschließlich Kernenergie im Akku", "Schallenergie"],
              "Beim Laden treibt elektrische Energie die endotherme/erzwungene Elektrolyse an.",
              "Welche Energie liefert das Ladegerät?",
            ),
            cc(
              "Wie verändert sich die Gesamtmasse eines luftdicht verschlossenen Akkus zwischen 0 % und 100 % Ladezustand auf einer normalen Laborwaage?",
              "Sie bleibt konstant (keine Stoffe treten ein oder aus).",
              ["Der geladene Akku ist 50 g schwerer.", "Der leere Akku verliert die Hälfte seiner Masse."],
              "Alle Atome bleiben im geschlossenen System enthalten.",
              "Gilt die Massenerhaltung beim Laden und Entladen?",
            ),
          ],
          [
            cc(
              "Warum nimmt die Zinkelektrode einer Zn/I₂-Zelle beim Entladen an Masse ab, beim Laden aber wieder zu?",
              "Entladen löst Zn als Zn²⁺ auf; Laden scheidet Zn²⁺ durch Elektrolyse wieder als festes Zn an der Elektrode ab.",
              ["Weil beim Laden Zink von außen durch das Kabel kommt.", "Weil Iod in die Zinkelektrode eindringt."],
              "Nur die innere Verteilung zwischen Metall und Lösung kehrt sich um.",
              "Wohin wandern Zn²⁺-Ionen beim Laden durch die Lösung?",
            ),
            cc(
              "Warum sollte man alte Batterien und defekte Akkus zu Sammelstellen statt in den Restmüll bringen?",
              "Sie enthalten wertvolle Rohstoffe (z. B. Zink, Lithium, Metalle) für Recycling und umwelt- bzw. brandgefährliche Stoffe.",
              ["Damit sie schneller verbrennen.", "Weil leere Batterien sonst explodieren durch Schwerkraft."],
              "Sammelsysteme gewinnen Rohstoffe zurück und schützen Umwelt vor Schwermetallen.",
              "Was schont Umwelt und Ressourcen bei Altbatterien?",
            ),
          ],
        ),
      ],
    }),
  ],
};
