import { q, reactionLesson } from "./reaction-lesson";
import { round } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Stage } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, withSlips } from "./helpers";

const id = "arbeiten";

const ICON_SVG = `<svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
  <path d="M12 5h8M13 5v6l-6 13a2.5 2.5 0 0 0 2.3 3.5h13.4A2.5 2.5 0 0 0 25 24l-6-13V5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <path d="M8.5 21h15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

export const ARBEITEN: Stage = {
  id,
  stageNumber: 1,
  title: "Wie Chemiker denken und arbeiten",
  subtitle: "Gefahrstoffe, quantitative Versuchsplanung, Formelsprache und Entscheidungen",
  icon: "⚗",
  iconSvg: ICON_SVG,
  accent: "#0f766e",
  badgeTitle: "Methodenprofi",
  lehrplanLabel: "C10 LB 1 (NTG · HG–SWG)",
  lessons: [
    lesson(id, 1, {
      id: "gefahrstoffe-sicherheit",
      title: "Gefahrstoffe recherchieren und sicher handeln",
      subtitle: "Gefahrstoffkennzeichnung, H‑ und P‑Sätze, Schutzmaßnahmen und Entsorgung",
      bindings: { NTG: 1, CH: 1 },
      why: "Aus der Kennzeichnung einer Probe leitest du ab, welche Gefahren und Schutzmaßnahmen du vor dem Schulversuch mit der Lehrkraft klärst.",
      html: '<p>Wenn ein Stoff oder Gemisch als gefährlich eingestuft ist, zeigen Piktogramme und H-Sätze seine Gefahren. P-Sätze geben Sicherheitshinweise. Die tatsächliche Einstufung kann von der Konzentration und Zusammensetzung abhängen.</p><p>Vor einem Schulversuch wertest du das Kennzeichnungsetikett und das Sicherheitsdatenblatt aus. Die Gefährdungsbeurteilung und Unterweisung der Lehrkraft nennen die zulässigen Arbeitsweisen, geeignete Schutzmaßnahmen und den vorgesehenen Abfallweg.</p><div class="example"><strong>Beispiel</strong><p>Bei einem entzündbaren Lösemittel begründet die Flamme auf dem Etikett das Fernhalten von Zündquellen. Die Hinweise zum Rückstand stehen im Sicherheitsdatenblatt und in der Entsorgungsanweisung der Schule.</p></div>',
      diagram: DIAGRAMS["gefahrstoffe-sicherheit"],
      rule: "Erst recherchieren (Piktogramm, Signalwort, H‑/P‑Sätze), dann Schutzmaßnahme wählen (Brille, Abzug, keine Flamme), am Ende getrennt entsorgen",
      terms: [
        ["H‑Sätze & P‑Sätze", "Hazard Statements (Gefahr) · Precautionary Statements (Schutz)", "stehen auf Flasche und im Sicherheitsdatenblatt"],
        ["GHS02 & GHS05", "Flamme (entzündbar) · Ätzwirkung (Haut/Augen)", "Brenner aus bzw. Brille und Handschuhe"],
        ["GHS09", "Gewässergefährdung", "Entsorgungsanweisung und Datenblatt prüfen"],
      ],
      quiz: [
        "Vor dir stehen Hexan (GHS02, GHS09) und Kupfersulfatlösung (GHS09). Welche Entsorgung ist fachgerecht?",
        "Hexan in den Sammelbehälter für organische Lösemittel und Kupfersulfatlösung in den Schwermetall-Sammelbehälter geben.",
        "Beide mit viel Leitungswasser verdünnt in den Ausguss gießen.",
        "Hexan einfach im offenen Becherglas verdunsten lassen und Kupfersulfat im Hausmüll entsorgen.",
        "Organische Lösemittel und Schwermetallsalze schädigen Gewässer (GHS09) und gehören getrennt in die jeweiligen Sammelbehälter.",
      ],
      lab: makeLab("ghs-recherche"),
      exercises: [
        cases(
          "ghs-schutz",
          [
            cc(
              "Ein Sicherheitsdatenblatt zeigt für Ethanol GHS02 („Flamme“) und das Signalwort „Gefahr“.",
              "Zündquellen und offene Gasbrenner entfernen, Gefäß verschlossen halten.",
              ["Nur Handschuhe anziehen, ein Brenner daneben stört nicht.", "In den Ausguss kippen und anzünden."],
              "Entzündbare Dämpfe können sich sonst entzünden oder verpuffen.",
              "Wovor warnt das Piktogramm Flamme (GHS02)?",
            ),
            cc(
              "Auf einer Flasche Propansäure steht GHS05 („Ätzwirkung“).",
              "Schutzbrille und Chemikalienschutzhandschuhe tragen, Hautkontakt vermeiden.",
              ["Ohne Brille arbeiten, solange man nicht riecht.", "Mit Hexan auf der Haut abwaschen."],
              "GHS05 warnt vor schweren Verätzungen an Augen und Haut.",
              "Welches Körperteil muss bei ätzenden Flüssigkeiten besonders geschützt werden?",
            ),
            cc(
              "Welcher Satz auf einem Etikett beschreibt konkrete Vorsichts- und Entsorgungsmaßnahmen?",
              "Der P‑Satz (Precautionary Statement)",
              ["Nur das Atomgewicht", "Der H‑Satz allein beschreibt die Gefahr"],
              "P‑Sätze geben konkrete Verhaltens- und Sicherheitsregeln an.",
              "Wofür steht das P im GHS‑System?",
            ),
          ],
          [
            cc(
              "Beim Nachweis von Aldehyden fällt eine braun-violette Lösung mit Schwermetallresten und organischem Lösemittel an. Wie entsorgst du sie?",
              "Nach Laboranweisung im vorgesehenen Sammelbehälter für gemischte/giftige Laborabfälle entsorgen.",
              ["Abkühlen lassen und ins Waschbecken gießen.", "Mit einem Papiertuch aufsaugen und in den Papierkorb werfen."],
              "Weder Schwermetalle noch giftige organische Reagenzien dürfen ins Abwasser oder den Hausmüll.",
              "Warum trennt man Laborabfälle streng nach Stoffgruppen?",
            ),
            cc(
              "Du möchtest im Unterricht erstmals ein unbekanntes organisches Lösemittel verwenden. Was steht am Anfang?",
              "Gefahrstoffkennzeichnung (Piktogramme, H‑/P‑Sätze) recherchieren und Schutzmaßnahmen festlegen.",
              ["Sofort eine Probe auf dem Brenner erhitzen.", "Ohne Etikettenprüfung in ein Reagenzglas umfüllen."],
              "Erst nach der Gefährdungsbeurteilung weiß man, ob Abzug oder Flammenverbot nötig sind.",
              "Was gehört zu einer Unterweisung vor jedem Experiment?",
            ),
          ],
        ),
        cases(
          "ghs-entsorgung",
          [
            cc(
              "Welche Gefahr beschreibt das Piktogramm GHS09 (toter Fisch und Baum)?",
              "Gewässer- und Umweltgefährdung",
              ["Explosionsgefahr", "Radioaktive Strahlung"],
              "GHS09 kennzeichnet umweltgefährliche Stoffe.",
              "Was zeigt das Symbol mit Baum und Fisch?",
            ),
            cc(
              "Welche Aufgabe hat ein Laborabzug bei der Arbeit mit gefährlichen Dämpfen?",
              "Damit giftige, gesundheitsgefährdende oder reizende Gase sicher abgesaugt und nicht eingeatmet werden.",
              ["Damit das Experiment schneller abkühlt.", "Weil sonst die Waage nicht funktioniert."],
              "Der Abzug schützt die Atemwege vor giftigen oder stechend riechenden Dämpfen.",
              "Wie schützt man sich vor gasförmigen Gefahrstoffen?",
            ),
          ],
          [
            cc(
              "Im Haushalt zeigt ein WC‑Reiniger GHS05, ein Entkalker GHS07 und ein Fleckentferner auf Benzinbasis GHS02 + GHS08 + GHS09. Welcher darf keinesfalls neben einer Kerze stehen?",
              "Der Fleckentferner (GHS02: leicht entzündbare Dämpfe)",
              ["Der WC‑Reiniger, weil er ätzend ist.", "Keiner davon ist brennbar."],
              "Dämpfe von Benzin-Kohlenwasserstoffen bilden mit Luft explosive Gemische.",
              "Welches Piktogramm steht für Entzündbarkeit?",
            ),
            cc(
              "Nach dem Auskristallisieren von Kupfer(II)-sulfat bleibt blaue Restlösung übrig. Wohin damit?",
              "In den Sammelbehälter für schwermetallhaltige Abfälle",
              ["Über das Spülbecken verdünnen", "In den Altglas-Container"],
              "Kupfer-Ionen schädigen Wasserlebewesen und dürfen nicht in die Kanalisation.",
              "Warum ist GHS09 bei Kupfersalzen wichtig?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 2, {
      id: "erkenntnisweg-fehler",
      title: "Erkenntnisweg, quantitative Planung und Fehlerquellen",
      subtitle: "Quantitative Fragestellungen, Variablenkontrolle und Bewertung möglicher Fehlerquellen",
      bindings: { NTG: 1, CH: 1 },
      why: "Ein Experiment beweist nur dann etwas, wenn Frage, Versuchsaufbau und Auswertung zusammenpassen – sonst misst man am eigenen Ziel vorbei.",
      html: "<p>Der <strong>naturwissenschaftliche Erkenntnisweg</strong> beginnt mit einer Beobachtung im Alltag, führt zu einer <strong>chemischen Fragestellung</strong> und einer prüfbaren <strong>Hypothese</strong>. In Jahrgangsstufe 10 planst du auch <strong>quantitative Experimente</strong>, also Versuche mit genauen Messgrößen (Masse, Volumen, Temperaturänderung, Leitfähigkeit oder Zeit).</p><p>Bei der Auswertung suchst du gezielt nach <strong>Fehlerquellen</strong> und unterscheidest drei Ebenen:</p><ul><li><strong>Falsche Fragestellung:</strong> Nicht naturwissenschaftlich prüfbar (z. B. Geschmacksurteile oder Wertfragen ohne Messgröße).</li><li><strong>Falsches Untersuchungsdesign:</strong> Es fehlt die <strong>Variablenkontrolle</strong> (zwei Größen gleichzeitig verändert) oder eine <strong>Blindprobe</strong>; ein offener Becher verliert z. B. beim Kalorimetrie-Versuch unkontrolliert Wärme an die Luft.</li><li><strong>Messfehler:</strong> <em>Zufällige Fehler</em> (Ableseschwankungen) verkleinert man durch Wiederholung und Mittelwert; <em>systematische Fehler</em> (z. B. unkalibriertes Thermometer, Verdunstung) verschieben alle Werte in dieselbe Richtung.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Hypothese: „Je mehr Calciumchlorid sich in 100 g Wasser löst, desto stärker steigt die Temperatur.“ Unabhängige Variable: m(CaCl₂); abhängige Variable: Δϑ; konstante Größen: m(H₂O) = 100 g, isolierter Becher. Fehlende Isolierung erzeugt einen systematischen Wärmeverlust nach unten.</div>",
      diagram: DIAGRAMS["erkenntnisweg-fehler"],
      rule: "Prüfbare Hypothese + Variablenkontrolle + Blindprobe · Zufällige Fehler streuen (wiederholen), systematische Fehler verschieben alle Messwerte (Aufbau verbessern)",
      terms: [
        ["Variablenkontrolle", "1 Größe variieren, alle anderen konstant", "unabhängige vs. abhängige Variable"],
        ["Systematischer Fehler", "verschiebt alle Werte gleichsinnig", "z. B. Wärmeverlust im offenen Gefäß"],
        ["Zufälliger Fehler", "streut um den wahren Wert", "verringert sich durch Wiederholungsmessungen"],
      ],
      quiz: [
        "Bei der Lösungswärme von KNO₃ misst eine Gruppe im offenen dünnwandigen Glas immer 2 °C zu geringe Abkühlung gegenüber dem Tabellenwert. Welcher Fehler liegt vor?",
        "Ein systematischer Fehler durch Wärmeaufnahme aus der Umgebung im ungenügend isolierten Gefäß.",
        "Ein reiner Zufallsfehler, der bei zweimaligem Messen vollständig verschwindet.",
        "Eine falsche chemische Fragestellung, weil man Temperaturen nicht messen kann.",
        "Da Wärme kontinuierlich von außen ins kalte Glas strömt, verschieben sich alle Messwerte systematisch in dieselbe Richtung.",
      ],
      lab: makeLab("fehlerquellen"),
      exercises: [
        cases(
          "fehler-erkennen",
          [
            cc(
              "Eine Gruppe will prüfen, ob Propan-1-ol eine höhere Siedetemperatur hat als Propanon. Sie verwendet für Propan-1-ol 50 ml im weiten Becherglas und für Propanon 20 ml im Reagenzglas. Was ist fehlerhaft?",
              "Fehlendes Untersuchungsdesign (keine Variablenkontrolle bei Gefäß und Menge).",
              ["Die Stoffe haben keinen Siedepunkt.", "Man hätte überhaupt kein Thermometer verwenden dürfen."],
              "Es müssen vergleichbare Apparaturen und Bedingungen gewählt werden.",
              "Wie viele Größen dürfen sich beim fairen Vergleich unterscheiden?",
            ),
            cc(
              "Welche Frage lässt sich mit quantitativen chemischen Methoden direkt beantworten?",
              "„Wie stark sinkt die Wassertemperatur beim Lösen von 10 g Ammoniumnitrat in 100 g Wasser?“",
              ["„Welches Element sieht am schönsten aus?“", "„Sollten Batterien verboten werden?“"],
              "Temperaturänderung und Masse sind objektiv messbar.",
              "Wann ist eine Frage chemisch-experimentell prüfbar?",
            ),
          ],
          [
            cc(
              "Vier Gruppen messen die Siedetemperatur von Ethanol mit demselben Aufbau: 78,2 °C · 77,9 °C · 78,1 °C · 78,0 °C. Welcher Fehlertyp zeigt sich hier?",
              "Geringe zufällige Messschwankungen um den wahren Wert.",
              ["Ein massiver systematischer Verschiebungsfehler von 20 °C.", "Eine ungültige Fragestellung."],
              "Die Werte streuen eng nach oben und unten um 78,05 °C.",
              "Streuen die Werte nach beiden Seiten oder sind alle verschoben?",
            ),
            cc(
              "Beim Nachweis von Doppelbindungen mit Bromwasser führt eine Gruppe zusätzlich ein Reagenzglas mit reinem Wasser und Bromwasser im Hellen mit. Wozu dient das?",
              "Als Kontroll- / Blindprobe, um Lichteinfluss oder Verdünnungseffekt auszuschließen.",
              ["Um die Ausbeute zu verdoppeln.", "Nur um mehr Chemikalien zu verbrauchen."],
              "Kontrollansätze prüfen, ob wirklich der untersuchte Stoff die Farbänderung auslöst.",
              "Warum testet man ohne den eigentlich untersuchten Stoff?",
            ),
          ],
        ),
        {
          id: "fehler-mittelwert",
          make(rng, level) {
            const trueVal = rng.pick([4.0, 5.0, 6.0]);
            const bias = rng.pick([1.0, -1.0, 1.5, -1.5]);
            const measured = round(trueVal + bias, 1);
            return {
              prompt:
                level === 1
                  ? `Der Referenzwert einer Lösungsabkühlung beträgt Δϑ_Soll = ${trueVal.toFixed(1).replace(".", ",")} °C. Durch einen systematischen Gerätefehler misst du Δϑ_Mess = ${measured.toFixed(1).replace(".", ",")} °C. Wie groß ist die systematische Abweichung (Δϑ_Mess − Δϑ_Soll)?`
                  : `Eine Kalorimeter-Gruppe bestimmt die Temperaturänderung beim Lösen zu ${measured.toFixed(1).replace(".", ",")} °C; ein gedämmtes Kontrollkalorimeter liefert ${trueVal.toFixed(1).replace(".", ",")} °C. Berechne die systematische Abweichung der offenen Messung.`,
              given:
                level === 1
                  ? [
                      `Δϑ_Mess = ${measured.toFixed(1).replace(".", ",")} °C`,
                      `Δϑ_Soll = ${trueVal.toFixed(1).replace(".", ",")} °C`,
                    ]
                  : [],
              formulaHint: "Abweichung = Δϑ_Mess − Δϑ_Soll (Vorzeichen beachten!)",
              fields: [
                withSlips(
                  numberField("Abweichung =", bias, "°C", 1),
                  [-bias, "Prüfe das Vorzeichen: Messwert minus Sollwert."],
                  [measured + trueVal, "Du hast beide Temperaturen addiert statt ihre Differenz zu bilden."],
                ),
              ],
              steps: [
                `Formel: Abweichung = Δϑ_Mess − Δϑ_Soll`,
                `${measured.toFixed(1).replace(".", ",")} °C − ${trueVal.toFixed(1).replace(".", ",")} °C`,
                `<strong>${bias > 0 ? `+${bias.toFixed(1).replace(".", ",")}` : bias.toFixed(1).replace(".", ",").replace("-", "−")} °C</strong>`,
              ],
            };
          },
        },
      ],
    }),

    lesson(id, 3, {
      id: "modelle-formelsprache",
      title: "Modelle, Elektronendichte und Formeldarstellungen",
      subtitle: "Grenzen von Modellen, Stoff- vs. Teilchenebene und Formelsprache im Überblick",
      bindings: { NTG: 1, CH: 1 },
      why: "Von Daltons Kugeln über Orbitale bis zur ladungscodierten Elektronendichteoberfläche: Jedes chemische Modell beantwortet andere Fragen – und die passende Formel macht den Unterschied sichtbar.",
      html: "<p>Chemische <strong>Modelle</strong> sind vereinfachte Abbilder der Wirklichkeit. Sie erklären Eigenschaften und Reaktionen, stoßen aber immer wieder an <strong>Grenzen</strong> und werden dann weiterentwickelt: Das Teilchenmodell erklärt Aggregatzustände, das Kern-Hülle-Modell Atomladungen, das Energiestufenmodell Ionisierungsenergien und das <strong>Elektronendichtemodell</strong> (ladungscodierte Elektronendichteoberfläche) die Polarität ganzer Moleküle.</p><p>In deiner Fachsprache trennst du exakt zwischen <strong>Stoffebene</strong> (z. B. „Wasser siedet bei 100 °C“) und <strong>Teilchenebene</strong> (z. B. „Wasser-Moleküle bilden untereinander Wasserstoffbrücken aus“). Bei organischen Stoffen nutzt du unterschiedliche <strong>Formeldarstellungen</strong> je nach Ziel: <strong>Molekülformel</strong> (Atomzahlen), <strong>Valenzstrichformel</strong> (alle Elektronenpaare), <strong>Halbstrukturformel</strong> (Gruppen entlang der Kette), <strong>Skelettformel</strong> (Zickzack-Gerüst) und <strong>Keilstrichformel</strong> (3D‑Raum) sowie Ladungssymbole (<strong>Ionenladung</strong> +, <strong>Formalladung</strong> −1/+1, <strong>Partialladung</strong> δ⁺/δ⁻).</p><div class=\"example\"><strong>Beispiel:</strong> Falsch: „Ein Ethanol-Molekül siedet bei 78 °C.“ Richtig: „Ethanol (Stoffebene) siedet bei 78 °C, weil zwischen den Ethanol-Molekülen (Teilchenebene) Wasserstoffbrücken wirken.“</div>",
      diagram: DIAGRAMS["modelle-formelsprache"],
      rule: "Stoff- und Teilchenebene niemals vermischen · Modelle haben Gültigkeitsgrenzen · Molekül-, Valenzstrich-, Halbstruktur-, Skelett- und Keilstrichformel gezielt auswählen",
      terms: [
        ["Partialladung δ⁺ / δ⁻", "Teilladung in polaren Bindungen", "nicht zu verwechseln mit voller Ionenladung"],
        ["Formalladung", "rechnerische Ladung in Valenzstrichformeln", "z. B. +1 bei N in NH₄⁺"],
        ["Elektronendichteoberfläche", "Farbkarte der Ladungsverteilung eines Moleküls", "rot: hohe Dichte (δ⁻) · blau: geringe Dichte (δ⁺)"],
      ],
      quiz: [
        "Welcher Satz trennt Stoff- und Teilchenebene fachsprachlich sauber?",
        "„Flüssiges Wasser leitet kaum Strom, weil Wasser-Moleküle ungeladen sind.“",
        "„Ein Wasser-Molekül ist flüssig und siedet bei 100 °C.“",
        "„Chlorwasserstoff besteht aus gasförmigen Ionen, die bei Raumtemperatur fließen.“",
        "Siedepunkt und Aggregatzustand gehören zur Stoffebene; Moleküle und ihre Ladung zur Teilchenebene.",
      ],
      lab: makeLab("formel-uebersetzer"),
      exercises: [
        cases(
          "ebenen-trennen",
          [
            cc(
              "Welcher Ausdruck gehört eindeutig zur Teilchenebene?",
              "„zwischen den Ethanol-Molekülen wirken Wasserstoffbrücken“",
              ["„Ethanol brennt mit schwach blauer Flamme“", "„Ethanol hat die Dichte 0,79 g/cm³“"],
              "Moleküle und zwischenmolekulare Wechselwirkungen beschreiben die submikroskopische Teilchenebene.",
              "Welche Aussage spricht über einzelne Moleküle?",
            ),
            cc(
              "Welche Ladungsart kennzeichnet eine polare Elektronenpaarbindung im Wasser-Molekül?",
              "Partialladung (δ⁺ und δ⁻)",
              ["Ganze Ionenladung (+1 und −1)", "Kernladungszahl Z"],
              "In Molekülen werden die Elektronen nur verschoben, nicht vollständig übertragen.",
              "Werden Elektronen im Wasser-Molekül ganz abgegeben oder nur verschoben?",
            ),
          ],
          [
            cc(
              "Ein Schüler schreibt: „Das Molekül Essigsäure schmeckt sauer und hat eine Dichte von 1,05 g/cm³.“ Was stimmt fachsprachlich nicht?",
              "Ein einzelnes Molekül hat weder Geschmack noch Dichte – beides sind Eigenschaften der Stoffebene.",
              ["Essigsäure besteht aus Ionen statt Molekülen.", "Die Dichte eines Moleküls ist immer null."],
              "Geschmack und Dichte entstehen erst durch sehr viele Teilchen als Stoffeigenschaft.",
              "Kann ein einzelnes Molekül eine Dichte in g/cm³ besitzen?",
            ),
            cc(
              "Wofür eignet sich eine Skelettformel im Vergleich zur Molekülformel besonders gut?",
              "Sie zeigt sofort die Kohlenstoffkette, Verzweigungen und funktionellen Gruppen großer Moleküle.",
              ["Sie zeigt die Siedetemperatur des Stoffes.", "Sie zählt jedes H‑Atom einzeln als Zahl auf."],
              "Ecken und Enden stehen für C‑Atome; funktionelle Gruppen springen sofort ins Auge.",
              "Was liest man aus einer Skelettformel auf einen Blick ab?",
            ),
          ],
        ),
        cases(
          "ladungsarten",
          [
            cc(
              "Welche Formel zeigt dir alle freien Elektronenpaare am Sauerstoffatom von Ethanol?",
              "Valenzstrichformel",
              ["Molekülformel C₂H₆O", "Reine Skelettformel ohne Paare"],
              "Nur die Valenzstrichformel zeichnet bindende und nicht-bindende Elektronenpaare als Striche.",
              "In welcher Formel sind alle Elektronenpaare sichtbar?",
            ),
            cc(
              "Wofür steht die rote Färbung auf einer klassischen ladungscodierten Elektronendichteoberfläche?",
              "Hohe Elektronendichte / negative Partialladung (δ⁻)",
              ["Atomkern ohne Elektronen", "Neutraler Kohlenwasserstoffrest"],
              "Rot kennzeichnet elektronenreiche, negativ polarisierte Bereiche; Blau steht für δ⁺.",
              "Welche Farbe steht in ESP‑Darstellungen für negative Bereiche?",
            ),
          ],
          [
            cc(
              "Du willst die räumliche Tetraeder-Umgebung eines C‑Atoms zeichnen. Welche Darstellung wählst du?",
              "Keilstrichformel",
              ["Molekülformel", "Wortgleichung"],
              "Ausgefüllte Keile (nach vorn) und gestrichelte Keile (nach hinten) bilden 3D‑Geometrie ab.",
              "Wie zeichnet man Bindungen vor und hinter der Zeichenebene?",
            ),
            cc(
              "Warum braucht man neben Daltons Atommodell für die Erklärung chemischer Bindungen das Orbital- und Elektronendichtemodell?",
              "Daltons starre Kugeln erklären weder Bindungswinkel noch Elektronenwolken oder Polarität.",
              ["Weil Daltons Atome nicht für Reaktionsgleichungen taugen.", "Weil Atome gar keine Masse haben."],
              "Jedes Modell reicht nur bis zu seiner Grenze; neue Befunde verlangen genauere Modelle.",
              "Was können Daltons Kugeln bei Molekülen nicht erklären?",
            ),
          ],
        ),
      ],
    }),

  ],
};

reactionLesson(ARBEITEN, {
  id: "daten-quellen-entscheidung",
  title: "Daten prüfen und entscheiden",
  bindings: { NTG: 1, CH: 1 },
  why: "Eine begründete Entscheidung über Waschmittel braucht Daten, nachvollziehbare Maßstäbe und einen Blick auf die Grenzen der Untersuchung.",
  explanation: [
    "Fragestellung: Welches Verfahren entfernt in einem Modell gleich große Fettflecken bei gleicher Temperatur und Wasserhärte besser? Halte dabei Stoff, Fleckgröße, Zeit und Stoffmengen fest. Ändere nur das zu vergleichende Mittel. Wiederhole die Messung. Eine Kontrollprobe mit Wasser zeigt, was ohne Wirkstoff geschieht.",
    "Vergleiche bei einem Diagramm die Einheiten, Achsen und Bezugsgrößen. Eine Produktwerbung belegt für sich keine Wirksamkeit. In einem Versuchsbericht kannst du Methode, Wiederholungen und Unsicherheiten prüfen. Eine Messung bei einer einzigen Wasserhärte hat einen begrenzten Gültigkeitsbereich.",
    "Für eine Entscheidung gewichtest du Kriterien wie Waschleistung, Energieverbrauch, Kosten und Einträge ins Abwasser. Frage nach den betroffenen Menschen und Ökosystemen. Begründe die Wahl und prüfe, ob sie sich bei anderen Prioritäten ändern würde.",
  ],
  example: "Modellmessung in drei Wiederholungen: A entfernt 6, 7 und 8 von 10 Flächeneinheiten. B entfernt 8, 8 und 9. B liegt bei dieser Messung vorn. Ob B insgesamt vorzuziehen ist, hängt auch von Dosierung, Abwasserwirkung und Messunsicherheit ab.",
  rule: "Trenne Beobachtung, Schlussfolgerung und Bewertung. Lege Bedingungen und Gewichtung offen.",
  terms: [["Kontrollprobe", "Vergleich ohne Wirkstoff", "Schätzt die Wirkung der anderen Bedingungen ab."], ["Gültigkeitsbereich", "Aussage für die geprüften Bedingungen", "Bei anderen Bedingungen kann das Ergebnis abweichen."]],
  scenes: [
    ["Versuchsplanung", "Gleiche Flecken", "Eine Größe variieren", "Mittel A oder B", q("Was hältst du gleich?", "Temperatur, Wasserhärte und Zeit.", "Nur die Bezeichnung der Mittel.", "Keine Größe.", "Ein fairer Vergleich trennt die Wirkung der veränderten Größe.", "Suche mögliche Störgrößen.")],
    ["Daten prüfen", "Drei Messungen", "Streuung betrachten", "6, 7, 8 von 10", q("Was zeigt die Streuung?", "Die Messungen ergeben unterschiedliche Werte.", "Die Unsicherheit ist null.", "Alle späteren Messungen liefern exakt sieben.", "Wiederholungen machen Schwankungen sichtbar.", "Vergleiche die drei Werte.")],
    ["Entscheiden", "Leistung und Abwasser", "Kriterien abwägen", "Begründete Wahl", q("Wie gehst du mit einem Zielkonflikt um?", "Du legst offen, welches Kriterium du warum höher gewichtest.", "Du verschweigst einen Nachteil.", "Du entscheidest nur nach der Farbe.", "Gewichtete Kriterien machen die Entscheidung nachvollziehbar.", "Trenne Messwert und Wertentscheidung.")],
  ],
  check: q("Welche Quelle hilft, eine Aussage zur Wirksamkeit nachzuprüfen?", "Ein Bericht mit Versuchsbedingungen, Daten und Wiederholungen.", "Ein Foto der Verpackung.", "Eine Werbeaussage ohne Messdaten.", "Ein dokumentiertes Verfahren erlaubt eine fachliche Prüfung.", "Suche nach überprüfbaren Daten."),
  transfer: [
    q("Ein Diagramm zeigt die Werte 95 und 96. Die Achse beginnt bei 94, der Unterschied sieht riesig aus. Was hilft?", "Werte und Skalen vergleichen und den Unterschied als einen Punkt angeben.", "Die Balken ohne Achsenlängen vergleichen.", "Den kleineren Wert als null behandeln.", "Die Darstellung vergrößert den visuellen Unterschied.", "Unterscheide Balkenhöhe und Messwert."),
    q("Mittel A gewinnt nur bei weichem Wasser. Was darfst du folgern?", "Die Empfehlung gilt unter diesen Bedingungen; für hartes Wasser brauchst du weitere Daten.", "A gewinnt unter allen Bedingungen.", "Die Wasserhärte ist ohne Einfluss.", "Die Versuchsdaten belegen nur den geprüften Bereich.", "Nenne die Bedingung, unter der das Ergebnis gemessen wurde."),
  ],
});
