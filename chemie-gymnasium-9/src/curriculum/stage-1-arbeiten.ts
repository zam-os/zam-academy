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

export const STAGE_ARBEITEN: Stage = {
  id,
  stageNumber: 1,
  title: "Wie Chemiker denken und arbeiten",
  subtitle: "Gefahrstoffe, quantitative Versuchsplanung, Formelsprache und Berufsfelder",
  icon: "⚗",
  iconSvg: ICON_SVG,
  accent: "#0f766e",
  badgeTitle: "Methodenprofi",
  lehrplanLabel: "C9 LB 1 (NTG · HG–SWG)",
  lessons: [
    lesson(id, 1, {
      id: "gefahrstoffe-sicherheit",
      title: "Gefahrstoffe recherchieren und sicher handeln",
      subtitle: "Gefahrstoffkennzeichnung, H‑ und P‑Sätze, Schutzmaßnahmen und Entsorgung",
      bindings: { NTG: 1 },
      why: "In Jahrgangsstufe 9 arbeitest du mit flüchtigen Lösemitteln, konzentrierten Säuren und Schwermetallsalzen. Wer Gefahrstoffdaten selbst recherchiert, schützt Gesundheit und Umwelt.",
      html: "<p>Jede Chemikalie trägt ein Etikett nach dem weltweit einheitlichen <strong>GHS‑System</strong>. Es zeigt ein oder mehrere <strong>Gefahrenpiktogramme</strong> (rote Raute), ein <strong>Signalwort</strong> („Gefahr“ oder „Achtung“), <strong>H‑Sätze</strong> (Gefahrenhinweise, z. B. H225: Flüssigkeit und Dampf leicht entzündbar) sowie <strong>P‑Sätze</strong> (Sicherheitshinweise zur Handhabung und Lagerung).</p><p>In der Schule recherchierst du vor einem Versuch die Kennzeichnung wichtiger Haushalts- und Laborchemikalien (z. B. in Gefahrstoffdatenbanken) und leitest daraus konkrete <strong>Schutzmaßnahmen</strong> ab: Bei <strong>GHS02 (Flamme)</strong> bleiben alle offenen Flammen und Funken aus; bei <strong>GHS05 (Ätzwirkung)</strong> sind Schutzbrille und geeignete Handschuhe Pflicht; bei <strong>GHS06 / GHS08 (akut giftig / Gesundheitsgefahr)</strong> arbeitet nur die Lehrkraft oder der Versuch findet im eingeschalteten Abzug statt. Nach dem Versuch gilt strikt <strong>umweltgerechte Entsorgung</strong>: Organische Lösemittel und Schwermetallsalze (<strong>GHS09</strong>) gehören in getrennte Sammelbehälter und niemals in den Ausguss.</p><div class=\"example\"><strong>Beispiel:</strong> Für das Nachweisreagenz Dinitrophenylhydrazin (DNPH) ergibt die Recherche Giftigkeit und Umweltgefahr: Arbeiten unter dem Abzug, Handschuhe und Schutzbrille tragen, Reste im Sammelbehälter für giftige organische Abfälle entsorgen.</div>",
      diagram: DIAGRAMS["gefahrstoffe-sicherheit"],
      rule: "Erst recherchieren (Piktogramm, Signalwort, H‑/P‑Sätze), dann Schutzmaßnahme wählen (Brille, Abzug, keine Flamme), am Ende getrennt entsorgen",
      terms: [
        ["H‑Sätze & P‑Sätze", "Hazard Statements (Gefahr) · Precautionary Statements (Schutz)", "stehen auf Flasche und im Sicherheitsdatenblatt"],
        ["GHS02 & GHS05", "Flamme (entzündbar) · Ätzwirkung (Haut/Augen)", "Brenner aus bzw. Brille und Handschuhe"],
        ["GHS09", "Umweltgefährlich (z. B. Cu²⁺, Hexan)", "getrennt sammeln, niemals in den Ausguss"],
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
              "Warum schaltet man bei Versuchen mit Chlorgas oder Dämpfen von Aldehyden den Abzug ein?",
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
      bindings: { NTG: 1 },
      why: "Ein Experiment beweist nur dann etwas, wenn Frage, Versuchsaufbau und Auswertung zusammenpassen – sonst misst man am eigenen Ziel vorbei.",
      html: "<p>Der <strong>naturwissenschaftliche Erkenntnisweg</strong> beginnt mit einer Beobachtung im Alltag, führt zu einer <strong>chemischen Fragestellung</strong> und einer prüfbaren <strong>Hypothese</strong>. In Jahrgangsstufe 9 planst du vermehrt auch <strong>quantitative Experimente</strong>, also Versuche mit genauen Messgrößen (Masse, Volumen, Temperaturänderung, Leitfähigkeit oder Zeit).</p><p>Bei der Auswertung suchst du gezielt nach <strong>Fehlerquellen</strong> und unterscheidest drei Ebenen:</p><ul><li><strong>Falsche Fragestellung:</strong> Nicht naturwissenschaftlich prüfbar (z. B. Geschmacksurteile oder Wertfragen ohne Messgröße).</li><li><strong>Falsches Untersuchungsdesign:</strong> Es fehlt die <strong>Variablenkontrolle</strong> (zwei Größen gleichzeitig verändert) oder eine <strong>Blindprobe</strong>; ein offener Becher verliert z. B. beim Kalorimetrie-Versuch unkontrolliert Wärme an die Luft.</li><li><strong>Messfehler:</strong> <em>Zufällige Fehler</em> (Ableseschwankungen) verkleinert man durch Wiederholung und Mittelwert; <em>systematische Fehler</em> (z. B. unkalibriertes Thermometer, Verdunstung) verschieben alle Werte in dieselbe Richtung.</li></ul><div class=\"example\"><strong>Beispiel:</strong> Hypothese: „Je mehr Calciumchlorid sich in 100 g Wasser löst, desto stärker steigt die Temperatur.“ Unabhängige Variable: m(CaCl₂); abhängige Variable: Δϑ; konstante Größen: m(H₂O) = 100 g, isolierter Becher. Fehlende Isolierung erzeugt einen systematischen Wärmeverlust nach unten.</div>",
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
      bindings: { NTG: 1 },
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
              "Warum braucht man neben Daltons Atommodell für Chemie 9 das Orbital- und Elektronendichtemodell?",
              "Daltons starre Kugeln erklären weder Bindungswinkel noch Elektronenwolken oder Polarität.",
              ["Weil Daltons Atome nicht für Reaktionsgleichungen taugen.", "Weil Atome gar keine Masse haben."],
              "Jedes Modell reicht nur bis zu seiner Grenze; neue Befunde verlangen genauere Modelle.",
              "Was können Daltons Kugeln bei Molekülen nicht erklären?",
            ),
          ],
        ),
      ],
    }),

    lesson(id, 4, {
      id: "quellen-berufe",
      title: "Quellen auswerten, bewerten und Berufsfelder der Chemie",
      subtitle: "Adressatenbewusste Quellenarbeit, Datenmanipulation erkennen und chemische Berufe kennen",
      bindings: { NTG: 1, CH: 1 },
      why: "Chemie begegnet dir täglich in Nachrichten, Werbung und Produkten – vom Trinkwasser bis zum Akku. Wer Zahlen kritisch prüft, entscheidet klug und kennt spannende Berufe.",
      html: "<p>Wenn du eine <strong>chemische Quelle</strong> (Schulbuch, Fachartikel, Internetseite oder Produktwerbung) auswertest, fragst du zuerst: <strong>Wer</strong> schreibt für wen, mit welcher <strong>Absicht</strong>, und worauf stützen sich die Daten? Werbeaussagen oder Grafiken mit abgeschnittener y‑Achse vergrößern kleine Effekte optisch, um zu überzeugen. Auch Schlagworte wie „chemiefrei“ sind fachlich unsinnig, denn alle Stoffe bestehen aus Atomen, Molekülen oder Ionen.</p><p>Bei gesellschaftlichen Themen wie dem Einsatz von Erdölprodukten oder Recycling von Akkus gibt es keine einfache Richtig‑Falsch‑Antwort: Du sammelst <strong>Pro‑ und Kontra‑Argumente</strong> und bewertest nach ökologischen, ökonomischen und sozialen Kriterien. Gleichzeitig zeigt dir die Chemie vielfältige <strong>Berufsfelder</strong>: <strong>Chemielaboranten / CTA</strong> analysieren Stoffe und Umweltproben, <strong>Chemikanten</strong> steuern moderne Produktionsanlagen, und <strong>Chemieingenieure oder Chemiker</strong> entwickeln nachhaltige Batterien, Werkstoffe und Arzneimittel.</p><div class=\"example\"><strong>Beispiel:</strong> Ein Zeitungsartikel vergleicht Batterietypen mit einem Balkendiagramm ohne Nullpunkt. Bevor du bewertest, prüfst du die Originalskalen, vergleichst Rohstoffbedarf, Recyclingquote (ökologisch) und Kosten (ökonomisch).</div>",
      diagram: DIAGRAMS["quellen-berufe"],
      rule: "Quellen auf Autor, Absicht, Achsenskalierung und Belege prüfen · Gesellschaftliche Fragen mit Pro & Kontra bewerten · Chemie verbindet Forschung, Labor, Umwelttechnik und Produktion",
      terms: [
        ["Quellenkritik", "Autor · Zielgruppe · Belege · Achsenprüfung", "schützt vor Meinungsbeeinflussung"],
        ["Bewertungskriterien", "ökologisch · ökonomisch · sozial", "Basis für begründete Pro/Kontra‑Abwägung"],
        ["Chemische Berufe", "Chemielaborant · Chemikant · Chemieingenieur · Chemiker", "Analytik, Produktion, Forschung und Umweltschutz"],
      ],
      quiz: [
        "Ein Diagramm stellt zwei Recyclingquoten (96 % und 98 %) dar, indem die y‑Achse erst bei 95 % startet. Was bewirkt das?",
        "Der winzige Unterschied von 2 Prozentpunkten sieht optisch dreimal so groß aus – die Darstellung beeinflusst die Meinung.",
        "Das Diagramm ist mathematisch unmöglich und enthält falsche Prozentzahlen.",
        "Die x‑Achse wird dadurch in eine logarithmische Skala umgewandelt.",
        "Durch den abgeschnittenen Nullpunkt wirken kleine Abstände übertrieben groß.",
      ],
      lab: makeLab("berufe-quellen"),
      exercises: [
        cases(
          "quellen-check",
          [
            cc(
              "Eine Anzeige wirbt: „Unser Putzmittel enthält garantiert 0 % Chemie!“ Wie beurteilst du das fachlich?",
              "Fachlich falsch: Jeder Stoff – auch Wasser oder Zitronensäure – ist ein chemischer Stoff.",
              ["Richtig, natürliche Stoffe bestehen nicht aus Teilchen.", "Richtig, nur Stoffe aus dem Labor sind Chemie."],
              "Chemie beschreibt alle Stoffe der Natur und Technik, nicht nur synthetische Substanzen.",
              "Woraus bestehen natürliche Reinigungsmittel auf Teilchenebene?",
            ),
            cc(
              "Welches Kriterium gehört zur ökologischen Bewertung eines neuen Lösemittels?",
              "Auswirkung auf Gewässer, biologische Abbaubarkeit und Energiebedarf bei Herstellung und Entsorgung.",
              ["Nur der Verkaufspreis im Supermarkt.", "Die Farbe des Firmenlogos."],
              "Ökologische Kriterien betreffen Umwelt, Ressourcen und Emissionen.",
              "Wofür steht „ökologisch“?",
            ),
          ],
          [
            cc(
              "Du sollst für Schüler der 6. Klasse erklären, warum man Altöl nicht in den Garten gießt. Worauf achtest du adressatenbewusst?",
              "Anschauliche Alltagssprache ohne komplizierte Fachbegriffe, aber fachlich korrekt zu Grundwasser und Ölfilm.",
              ["Nur komplexe Skelettformeln ohne Erklärung abdrucken.", "Fachbegriffe wie London-Dispersion unkommentiert verwenden."],
              "Adressatenbewusst schreiben heißt: Vorwissen der Zielgruppe beachten und trotzdem korrekt bleiben.",
              "Was bedeutet „zielgruppen- und adressatenbewusst“?",
            ),
            cc(
              "Warum reichen einzelne Datenpunkte eines Herstellers für eine sachliche Bewertung meist nicht aus?",
              "Hersteller haben Verkaufsinteressen; man braucht unabhängige Vergleichsdaten und Gegenargumente.",
              ["Weil Hersteller keine Zahlen messen dürfen.", "Weil nur alte Bücher aus dem 19. Jahrhundert zuverlässig sind."],
              "Interessenskonflikte können zur selektiven Auswahl günstiger Messwerte führen.",
              "Welche Absicht hat ein Werbetext gegenüber einem Fachbericht?",
            ),
          ],
        ),
        cases(
          "berufsfelder",
          [
            cc(
              "Welche Aufgabe passt am besten zum Beruf Chemielaborant / Chemielaborantin?",
              "Proben im Labor präzise analysieren, Nachweise durchführen und Messreihen dokumentieren.",
              ["Nur Lkw über die Autobahn fahren.", "Ausschließlich Werbeplakate entwerfen."],
              "Chemielaboranten arbeiten analytisch und experimentell im Labor.",
              "Wo liegt der Schwerpunkt eines Laboranten?",
            ),
            cc(
              "Welche Aufgabe beschreibt die Arbeit von Chemikantinnen und Chemikanten in der Industrie?",
              "Großtechnische Produktions- und Trennanlagen steuern, überwachen und sicher betreiben.",
              ["Einzelne Moleküle von Hand mit der Pinzette sortieren.", "Nur historische Texte übersetzen."],
              "Chemikanten sind Spezialisten für industrielle Verfahrenstechnik und Anlagen.",
              "Wer steuert Reaktoren und Destillationskolonnen in Betrieben?",
            ),
          ],
          [
            cc(
              "Eine Kommune sucht eine Fachkraft, die Recyclingverfahren für Lithium-Akkus effizient und umweltgerecht entwickelt. Welches Berufsfeld passt?",
              "Chemieingenieurwesen / Technische Chemie",
              ["Ausschließlich Sprachwissenschaft", "Kunstgeschichte"],
              "Chemieingenieure verbinden Chemie, Verfahrenstechnik und Nachhaltigkeit.",
              "Welches Feld verbindet chemische Reaktionen mit Anlagenplanung?",
            ),
            cc(
              "In welcher Branche arbeitet die Chemie direkt für die Gesundheit?",
              "Pharmazie, Medizintechnik und Wasseranalytik (z. B. Wirkstoffsynthese und Qualitätskontrolle)",
              ["Ausschließlich im Straßenbau ohne Stoffprüfung", "Nur im Buchdruck"],
              "Chemie liefert Wirkstoffe, Diagnostika und saubere Trinkwasserkontrolle.",
              "Wo spielen Molekülstrukturen für Medizin eine zentrale Rolle?",
            ),
          ],
        ),
      ],
    }),
  ],
};
