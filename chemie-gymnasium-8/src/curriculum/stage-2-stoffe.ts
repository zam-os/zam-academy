import { CONTENT_SAMPLES } from "../chemistry/model";
import { fmt, round } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Stage } from "../model/types";
import { cases, cc, lesson, numberField, withSlips } from "./helpers";

const id = "stoffe";

/** Solids for density tasks: name and rounded table density in g/cm³. */
const DENSITY_SAMPLES = [
  { name: "Aluminium", rho: 2.7 },
  { name: "Eisen", rho: 7.87 },
  { name: "Kupfer", rho: 8.96 },
  { name: "Blei", rho: 11.3 },
  { name: "Zink", rho: 7.13 },
  { name: "Silber", rho: 10.5 },
] as const;

export const STAGE_STOFFE: Stage = {
  id,
  stageNumber: 2,
  title: "Stoffe und ihre Eigenschaften",
  subtitle: "Kenneigenschaften, Teilchenmodell, Gemische, Trennverfahren, Nachweise und Gehalt",
  icon: "🧪",
  accent: "#2563eb",
  badgeTitle: "Stoffdetektiv",
  lehrplanLabel: "C8 LB 2 (NTG)",
  lessons: [
    lesson(id, 1, {
      id: "stoffeigenschaften",
      title: "Stoffe ordnen und an Kenneigenschaften erkennen",
      subtitle: "Stoffart und Stoffportion, Ordnungskriterien, Schmelz- und Siedetemperatur, Dichte",
      bindings: { NTG: 2 },
      why: "Weißes Pulver kann Zucker, Kochsalz oder Gips sein. Erst Kenneigenschaften verraten zuverlässig, welcher Stoff vorliegt.",
      html: "<p>Ein <strong>Stoff</strong> ist durch seine Eigenschaften gekennzeichnet, unabhängig von Form und Größe des Gegenstands: Ein Löffel und ein Topf können beide aus Edelstahl sein. Eine bestimmte Menge eines Stoffes heißt <strong>Stoffportion</strong>; sie wird durch ihre <strong>Quantität</strong> beschrieben, etwa Masse m oder Volumen V. Du kannst Stoffe nach verschiedenen <strong>Kriterien</strong> ordnen: Aggregatzustand, Farbe, Löslichkeit in Wasser, elektrische Leitfähigkeit oder magnetische Eigenschaft.</p><p>Viele Eigenschaften teilen mehrere Stoffe – Wasser, Ethanol und Benzin sind alle farblose Flüssigkeiten. Zum sicheren <strong>Identifizieren eines Reinstoffes</strong> brauchst du deshalb <strong>Kenneigenschaften</strong>, die man messen kann und die für jeden Reinstoff typisch sind: <strong>Schmelztemperatur ϑ<sub>s</sub></strong>, <strong>Siedetemperatur ϑ<sub>b</sub></strong> (bei Normdruck) und <strong>Dichte ρ = m / V</strong>. Die Dichte hängt nicht von der Größe der Stoffportion ab: Verdoppelt sich das Volumen, verdoppelt sich auch die Masse (Wiederholung aus NT 7).</p><div class=\"example\"><strong>Beispiel:</strong> Ein silbrig glänzender Würfel hat m = 54,0 g und V = 20,0 cm³. Dichte: ρ = 54,0 g / 20,0 cm³ = 2,70 g/cm³. Er wird nicht vom Magneten angezogen – zusammen passt das zu Aluminium, nicht zu Eisen (7,87 g/cm³, magnetisch).</div>",
      rule: "Kenneigenschaften eines Reinstoffes: Schmelztemperatur, Siedetemperatur und Dichte ρ = m / V – unabhängig von der Größe der Stoffportion",
      terms: [
        ["Dichte", "ρ = m / V", "ρ Dichte in g/cm³, m Masse in g, V Volumen in cm³"],
        ["Kenneigenschaften", "Schmelztemperatur ϑ<sub>s</sub> · Siedetemperatur ϑ<sub>b</sub> · Dichte ρ", "messbar und typisch für jeden Reinstoff"],
        ["Weitere Eigenschaften", "Löslichkeit · Leitfähigkeit · magnetische Eigenschaft · Farbe", "zum Ordnen von Stoffen"],
      ],
      quiz: [
        "Warum reicht „farblose Flüssigkeit“ nicht, um Ethanol von Wasser zu unterscheiden?",
        "Viele Stoffe teilen diese Eigenschaften; erst Kenneigenschaften wie Siedetemperatur oder Dichte unterscheiden sie.",
        "Weil Ethanol und Wasser derselbe Stoff sind.",
        "Ethanol siedet bei 78 °C und hat ρ = 0,79 g/cm³, Wasser siedet bei 100 °C und hat ρ = 1,00 g/cm³.",
      ],
      lab: makeLab("kenngroessen"),
      exercises: [
        {
          id: "dichte-berechnen",
          make(rng, level) {
            const sample = rng.pick(DENSITY_SAMPLES);
            const volume = rng.int(8, 30);
            const mass = round(sample.rho * volume, 1);
            if (level === 1) {
              const rho = round(mass / volume, 2);
              return {
                prompt: `Ein Metallstück hat die Masse m = ${fmt(mass, 1)} g und verdrängt im Messzylinder V = ${volume} cm³ Wasser. Berechne die Dichte ρ auf zwei Nachkommastellen.`,
                given: [`m = ${fmt(mass, 1)} g`, `V = ${volume} cm³`],
                formulaHint: "ρ = m / V",
                fields: [
                  withSlips(
                    numberField("ρ =", rho, "g/cm³", 2),
                    [round(volume / mass, 2), "Du hast V / m gerechnet. Die Dichte ist Masse durch Volumen."],
                    [round(mass * volume, 2), "Teile die Masse durch das Volumen, statt zu multiplizieren."],
                  ),
                ],
                steps: [
                  "Formel: ρ = m / V.",
                  `ρ = ${fmt(mass, 1)} g / ${volume} cm³ = ${fmt(rho, 2)} g/cm³.`,
                  `<strong>ρ = ${fmt(rho, 2)} g/cm³</strong> – das passt zu ${sample.name}.`,
                ],
              };
            }
            const need = round(mass / sample.rho, 1);
            return {
              prompt: `Ein Werkstück aus ${sample.name} (ρ = ${fmt(sample.rho, 2)} g/cm³) hat die Masse ${fmt(mass, 1)} g. Welches Volumen in cm³ wird es im Messzylinder verdrängen? Runde auf eine Nachkommastelle.`,
              given: [],
              formulaHint: "ρ = m / V nach V umstellen: V = m / ρ",
              fields: [
                withSlips(
                  numberField("V =", need, "cm³", 1),
                  [round(mass * sample.rho, 1), "Stelle ρ = m / V nach V um: V = m / ρ – teilen, nicht multiplizieren."],
                  [round(sample.rho / mass, 2), "Teile die Masse durch die Dichte, nicht umgekehrt."],
                ),
              ],
              steps: [
                "Aus ρ = m / V folgt V = m / ρ.",
                `V = ${fmt(mass, 1)} g / ${fmt(sample.rho, 2)} g/cm³ = ${fmt(need, 1)} cm³.`,
                `<strong>V = ${fmt(need, 1)} cm³</strong>`,
              ],
            };
          },
        },
        cases(
          "kenneigenschaften",
          [
            cc("Welche Eigenschaft ist eine Kenneigenschaft eines Reinstoffes?", "Die Siedetemperatur bei Normdruck", ["Die Masse der Stoffportion", "Die Form des Gegenstands"], "Masse und Form hängen von der Stoffportion ab, die Siedetemperatur nicht.", "Was bleibt gleich, wenn du die Portion halbierst?"),
            cc("Nach welchem Kriterium trennst du Eisenspäne von Kupferspänen am einfachsten?", "Magnetische Eigenschaft", ["Farbe der Späne bei Nacht", "Masse eines einzelnen Spans"], "Nur Eisen wird vom Magneten angezogen.", "Welcher Stoff reagiert auf einen Magneten?"),
            cc("Ein Stoff hat V = 10 cm³ und m = 27 g. Wie groß ist seine Dichte?", "2,7 g/cm³", ["270 g/cm³", "0,37 g/cm³"], "ρ = 27 g / 10 cm³ = 2,7 g/cm³.", "Teile die Masse durch das Volumen."),
          ],
          [
            cc("Ein Ring soll aus Silber (ρ = 10,5 g/cm³) sein. Er hat m = 10,8 g und V = 4,0 cm³. Was folgt?", "ρ = 2,7 g/cm³: Der Ring besteht nicht aus Silber.", ["Der Ring ist aus Silber, weil er silbrig glänzt.", "Die Dichte lässt sich ohne Einschmelzen nicht bestimmen."], "10,8 g / 4,0 cm³ = 2,7 g/cm³ – typisch für Aluminium.", "Berechne ρ und vergleiche mit 10,5 g/cm³."),
            cc("Zwei farblose Flüssigkeiten sieden bei 78 °C und bei 100 °C. Welche Aussage stimmt?", "Es sind verschiedene Reinstoffe, vermutlich Ethanol und Wasser.", ["Es ist derselbe Stoff, nur verschieden viel.", "Siedetemperaturen sagen nichts über den Stoff aus."], "Die Siedetemperatur ist für jeden Reinstoff typisch und hängt nicht von der Menge ab.", "Hängt die Siedetemperatur von der Menge ab?"),
          ],
        ),
      ],
    }),
    lesson(id, 2, {
      id: "kenneigenschaften-messen",
      title: "Kenneigenschaften messen",
      subtitle: "Dichte bestimmen, Schmelz- und Siedetemperatur ermitteln, Haltepunkt und Siedebereich",
      bindings: { NTG: 2 },
      profil: true,
      why: "Mit Thermometer, Waage und Messzylinder findest du heraus, ob eine Probe rein ist – so arbeiten auch Labore in der Lebensmittelkontrolle.",
      html: "<p>Die <strong>Dichte</strong> eines Feststoffes bestimmst du mit Waage und Messzylinder: Masse m wiegen, Volumen V über die <strong>Verdrängung</strong> von Wasser messen (Wasserstand vorher und nachher), dann ρ = m / V berechnen. Für Flüssigkeiten wiegst du einen Messzylinder leer und gefüllt.</p><p>Beim Erhitzen eines Reinstoffes misst du die Temperatur in festen Zeitabständen und zeichnest ein <strong>Temperatur-Zeit-Diagramm</strong>. Während des Siedens bleibt die Temperatur eines Reinstoffes konstant: Es entsteht ein waagrechter <strong>Haltepunkt</strong> bei der Siedetemperatur. Ein <strong>Gemisch</strong> wie Salzwasser zeigt dagegen einen <strong>Siedebereich</strong>: Es beginnt über 100 °C zu sieden, und die Temperatur steigt weiter, weil das Wasser verdampft und die Lösung konzentrierter wird. Mit <strong>digitaler Messwerterfassung</strong> nimmt ein Sensor die Messwerte automatisch auf. Das Thermometer muss frei in der Flüssigkeit hängen und darf den Gefäßboden nicht berühren, sonst misst du zu hohe Werte.</p><div class=\"example\"><strong>Beispiel:</strong> Destilliertes Wasser: Nach 6 Minuten erreicht die Temperatur 100 °C und bleibt dort, solange Wasser siedet. Salzwasser (w = 10 %): Es siedet ab etwa 103,5 °C, nach 12 Minuten zeigt das Thermometer über 107 °C (Modellwerte).</div>",
      rule: "Reinstoff: Haltepunkt (konstante Siede- bzw. Schmelztemperatur) · Gemisch: Siedebereich · Dichte: Masse wiegen, Volumen durch Verdrängung messen, ρ = m / V",
      terms: [
        ["Verdrängungsmethode", "V(Körper) = V(nachher) − V(vorher)", "Wasserstand im Messzylinder ablesen"],
        ["Haltepunkt", "waagrechter Abschnitt im ϑ-t-Diagramm", "zeigt die Siede- oder Schmelztemperatur eines Reinstoffes"],
        ["Siedebereich", "Temperatur steigt beim Sieden weiter", "Kennzeichen eines Gemischs"],
      ],
      quiz: [
        "Im Temperatur-Zeit-Diagramm steigt die Temperatur einer Probe beim Sieden weiter an. Was schließt du?",
        "Die Probe ist ein Gemisch.",
        "Die Probe ist ein besonders reiner Stoff.",
        "Nur ein Reinstoff hat einen Haltepunkt; ein Siedebereich zeigt ein Gemisch.",
      ],
      lab: makeLab("siedekurve"),
      exercises: [
        {
          id: "verdraengung",
          make(rng, level) {
            const sample = rng.pick(DENSITY_SAMPLES);
            const before = rng.pick([40, 50, 60]);
            const vBody = rng.int(5, 20);
            const after = before + vBody;
            const mass = round(sample.rho * vBody, 1);
            const rho = round(mass / vBody, 2);
            if (level === 1) {
              return {
                prompt: `Im Messzylinder stehen ${before} ml Wasser. Nach dem Eintauchen eines Metallstücks (m = ${fmt(mass, 1)} g) zeigt er ${after} ml. Berechne die Dichte des Metalls in g/cm³ (zwei Nachkommastellen).`,
                given: [`V(vorher) = ${before} ml`, `V(nachher) = ${after} ml`, `m = ${fmt(mass, 1)} g`, "1 ml = 1 cm³"],
                formulaHint: "V = V(nachher) − V(vorher), dann ρ = m / V",
                fields: [
                  withSlips(
                    numberField("ρ =", rho, "g/cm³", 2),
                    [round(mass / after, 2), "Das Volumen des Körpers ist die Differenz der Wasserstände, nicht der Endstand."],
                    [round(vBody / mass, 2), "Die Dichte ist Masse durch Volumen."],
                  ),
                ],
                steps: [
                  `V = ${after} ml − ${before} ml = ${vBody} ml = ${vBody} cm³.`,
                  `ρ = ${fmt(mass, 1)} g / ${vBody} cm³ = ${fmt(rho, 2)} g/cm³.`,
                  `<strong>ρ = ${fmt(rho, 2)} g/cm³</strong> (${sample.name})`,
                ],
              };
            }
            const liquid = rng.pick([
              { name: "Ethanol", rho: 0.79 },
              { name: "Olivenöl", rho: 0.91 },
              { name: "Glycerin", rho: 1.26 },
            ]);
            const v = rng.pick([20, 25, 40, 50]);
            const empty = rng.pick([62.4, 70.8, 85.2]);
            const full = round(empty + liquid.rho * v, 1);
            const r = round((full - empty) / v, 2);
            return {
              prompt: `Ein leerer Messzylinder wiegt ${fmt(empty, 1)} g. Mit ${v} ml einer Flüssigkeit gefüllt wiegt er ${fmt(full, 1)} g. Bestimme die Dichte der Flüssigkeit in g/cm³ (zwei Nachkommastellen).`,
              given: [],
              formulaHint: "m(Flüssigkeit) = m(voll) − m(leer); ρ = m / V",
              fields: [
                withSlips(
                  numberField("ρ =", r, "g/cm³", 2),
                  [round(full / v, 2), "Ziehe zuerst die Masse des leeren Messzylinders ab."],
                  [round(v / (full - empty), 2), "Rechne Masse durch Volumen, nicht umgekehrt."],
                ),
              ],
              steps: [
                `m = ${fmt(full, 1)} g − ${fmt(empty, 1)} g = ${fmt(full - empty, 1)} g.`,
                `ρ = ${fmt(full - empty, 1)} g / ${v} cm³ = ${fmt(r, 2)} g/cm³.`,
                `<strong>ρ = ${fmt(r, 2)} g/cm³</strong> – das passt zu ${liquid.name}.`,
              ],
            };
          },
        },
        cases(
          "haltepunkt",
          [
            cc("Was zeigt ein waagrechter Abschnitt im Temperatur-Zeit-Diagramm beim Erhitzen von Wasser?", "Die Siedetemperatur: Die zugeführte Energie verdampft das Wasser, die Temperatur bleibt gleich.", ["Dass der Brenner ausgegangen ist.", "Dass das Thermometer defekt ist."], "Am Haltepunkt ändert sich der Aggregatzustand, nicht die Temperatur.", "Was passiert mit dem Wasser während des Siedens?"),
            cc("Warum darf das Thermometer den Boden des Becherglases nicht berühren?", "Der Boden ist heißer als die Flüssigkeit; man würde zu hohe Werte messen.", ["Weil das Thermometer sonst schwimmt.", "Weil der Boden kälter ist als die Flüssigkeit."], "Gemessen werden soll die Temperatur der Flüssigkeit selbst.", "Wo ist es direkt über der Flamme am heißesten?"),
          ],
          [
            cc("Eine Probe schmilzt zwischen 70 °C und 78 °C. Der Reinstoff schmilzt laut Tabelle bei 80 °C. Was folgt?", "Die Probe ist verunreinigt: Sie schmilzt in einem Bereich und zu tief.", ["Die Probe ist besonders rein.", "Das Thermometer muss falsch sein, weil Tabellen immer recht haben."], "Verunreinigungen senken die Schmelztemperatur und erzeugen einen Schmelzbereich.", "Hat ein Reinstoff einen Schmelzbereich?"),
            cc("Mit einem digitalen Sensor nimmst du alle 2 Sekunden einen Messwert auf. Welcher Vorteil ergibt sich?", "Viele genaue Messwerte und ein Diagramm ohne Ablesefehler.", ["Man braucht keine Wärmequelle mehr.", "Die Siedetemperatur wird dadurch höher."], "Digitale Messwerterfassung liefert dichte Messreihen und vermeidet Ablesefehler.", "Was ändert sich an der Zahl der Messwerte?"),
          ],
        ),
      ],
    }),
    lesson(id, 3, {
      id: "teilchenmodell",
      title: "Teilchenmodell und Aggregatzustände",
      subtitle: "Aufbau der Materie aus Teilchen, Aggregatzustandsänderungen und Diffusion",
      bindings: { NTG: 2 },
      why: "Warum riecht man Kuchen im ganzen Haus und warum dehnen sich Gase aus? Das Teilchenmodell erklärt es mit wenigen Regeln.",
      html: "<p>Nach dem <strong>Teilchenmodell</strong> bestehen alle Stoffe aus kleinsten <strong>Teilchen</strong>, die man nicht sehen kann. Die Teilchen eines Reinstoffes sind untereinander gleich, die Teilchen verschiedener Stoffe unterscheiden sich. Die Teilchen sind in <strong>ständiger Bewegung</strong>; je höher die Temperatur, desto schneller bewegen sie sich. Zwischen den Teilchen ist leerer Raum, und sie ziehen sich gegenseitig an.</p><p>Damit erklärst du die <strong>Aggregatzustände</strong>: Im <strong>festen</strong> Zustand schwingen die Teilchen an festen Plätzen, im <strong>flüssigen</strong> gleiten sie dicht aneinander vorbei, im <strong>gasförmigen</strong> bewegen sie sich frei mit großen Abständen. Die Übergänge heißen <strong>Schmelzen</strong> und <strong>Erstarren</strong>, <strong>Verdampfen</strong> und <strong>Kondensieren</strong>, <strong>Sublimieren</strong> (fest → gasförmig) und <strong>Resublimieren</strong> (gasförmig → fest). Auch die <strong>Diffusion</strong>, das selbstständige Vermischen von Stoffen, folgt aus der Eigenbewegung der Teilchen. Achtung: Das einzelne Teilchen ist weder fest noch flüssig – das sind Eigenschaften des Stoffes.</p><div class=\"example\"><strong>Beispiel:</strong> Iod sublimiert beim Erhitzen im offenen Gefäß: Aus den grauschwarzen Kristallen steigt violetter Dampf auf, ohne dass eine Flüssigkeit entsteht. An einer kalten Fläche resublimiert der Dampf wieder zu Kristallen.</div>",
      rule: "Alle Stoffe bestehen aus Teilchen in ständiger Bewegung · Temperatur ↑ → Bewegung ↑ · fest: feste Plätze · flüssig: verschiebbar · gasförmig: frei beweglich mit großem Abstand",
      terms: [
        ["Übergänge", "Schmelzen ↔ Erstarren · Verdampfen ↔ Kondensieren · Sublimieren ↔ Resublimieren", "fest ↔ flüssig ↔ gasförmig, fest ↔ gasförmig"],
        ["Diffusion", "selbstständige Durchmischung durch Teilchenbewegung", "schneller bei höherer Temperatur"],
        ["Teilchenmodell", "kleinste Teilchen · ständige Bewegung · Anziehung · leerer Raum dazwischen", "Modell für die Teilchenebene"],
      ],
      quiz: [
        "Warum verteilt sich ein Tropfen Tinte in heißem Wasser schneller als in kaltem?",
        "Die Teilchen bewegen sich bei höherer Temperatur schneller und durchmischen sich rascher.",
        "Die Tinte wird im heißen Wasser leichter und schwimmt nach oben.",
        "Diffusion beruht auf der Eigenbewegung der Teilchen, die mit der Temperatur zunimmt.",
      ],
      lab: makeLab("teilchenmodell"),
      exercises: [
        cases(
          "aggregatzustaende",
          [
            cc("Wie heißt der Übergang von gasförmig zu flüssig?", "Kondensieren", ["Verdampfen", "Sublimieren"], "Wasserdampf kondensiert an einer kalten Scheibe zu Tropfen.", "Was passiert am kalten Badezimmerspiegel?"),
            cc("Wie heißt der direkte Übergang von fest zu gasförmig?", "Sublimieren", ["Schmelzen", "Resublimieren"], "Iod und Trockeneis sublimieren bei Normdruck.", "Welcher Zustand wird übersprungen?"),
            cc("Wie bewegen sich die Teilchen in einem Feststoff?", "Sie schwingen an festen Plätzen.", ["Sie fliegen frei im ganzen Raum umher.", "Sie stehen völlig still."], "Auch im Feststoff bewegen sich die Teilchen – aber nur um ihren Platz.", "Stehen Teilchen jemals ganz still?"),
          ],
          [
            cc("Warum lässt sich Luft in einer Spritze zusammendrücken, Wasser kaum?", "Zwischen den Gasteilchen sind große Abstände, zwischen den Wasserteilchen kaum.", ["Luftteilchen werden beim Drücken kleiner.", "Wasserteilchen sind härter als Luftteilchen."], "Beim Zusammendrücken verkleinert sich der leere Raum zwischen den Teilchen.", "Wo ist mehr leerer Raum?"),
            cc("Im Winter bildet sich an kalten Tagen Raureif direkt aus dem Wasserdampf der Luft. Wie heißt der Vorgang?", "Resublimieren", ["Kondensieren", "Erstarren"], "Der Wasserdampf geht direkt in den festen Zustand über.", "Entsteht zwischendurch flüssiges Wasser?"),
          ],
        ),
        cases(
          "teilchenebene",
          [
            cc("Was ändert sich beim Schmelzen von Eis auf der Teilchenebene?", "Die Wassermoleküle verlassen ihre festen Plätze und werden gegeneinander verschiebbar.", ["Die Wassermoleküle schmelzen selbst.", "Aus Wassermolekülen entstehen neue Teilchen."], "Die Teilchen bleiben dieselben; nur ihre Anordnung und Bewegung ändern sich.", "Bleiben die Teilchen dieselben?"),
            cc("Warum riecht man frisch gebackenen Kuchen im ganzen Haus?", "Duftteilchen verteilen sich durch Diffusion in der Luft.", ["Der Kuchen wird immer größer.", "Luftteilchen nehmen den Geruch mit Absicht mit."], "Die Duftteilchen bewegen sich selbstständig zwischen den Luftteilchen.", "Was bewegt die Duftteilchen?"),
          ],
          [
            cc("Ein Mitschüler sagt: „Beim Erhitzen dehnen sich die Teilchen aus.“ Wie korrigierst du?", "Die Teilchen bleiben gleich groß, aber ihre Abstände werden größer, weil sie sich schneller bewegen.", ["Er hat recht, Teilchen wachsen mit der Temperatur.", "Die Teilchen schrumpfen beim Erhitzen."], "Die Ausdehnung des Stoffes entsteht durch größere Abstände, nicht durch größere Teilchen.", "Ändert sich die Größe oder der Abstand?"),
            cc("Warum verdunstet Wasser auch unterhalb von 100 °C aus einer Pfütze?", "Einige Teilchen an der Oberfläche sind schnell genug, um sich zu lösen.", ["Weil die Pfütze immer 100 °C heiß ist.", "Weil Wasser im Sonnenlicht zu Luft zerfällt."], "Die Teilchen bewegen sich verschieden schnell; die schnellsten verlassen die Flüssigkeit.", "Bewegen sich alle Teilchen gleich schnell?"),
          ],
        ),
      ],
    }),
    lesson(id, 4, {
      id: "reinstoffe-gemische",
      title: "Reinstoffe und Stoffgemische",
      subtitle: "Homogene und heterogene Gemische: Legierung, Gasgemisch, Lösung, Suspension, Emulsion, Rauch, Nebel, Schaum, Gemenge",
      bindings: { NTG: 2 },
      why: "Milch, Luft, Messing, Nebel: Fast alles um dich herum ist ein Gemisch. Wer die Gemischart kennt, findet das passende Trennverfahren.",
      html: "<p>Ein <strong>Reinstoff</strong> besteht aus nur einem Stoff und hat feste Kenneigenschaften. Ein <strong>Stoffgemisch</strong> besteht aus mindestens zwei Reinstoffen in beliebigem Mischungsverhältnis; seine Eigenschaften hängen von der Zusammensetzung ab. Ist ein Gemisch <strong>einheitlich</strong>, auch unter dem Mikroskop, nennt man es <strong>homogen</strong>; sind die Bestandteile erkennbar, <strong>heterogen</strong>.</p><ul><li><strong>Homogen:</strong> <em>Legierung</em> (fest in fest, z. B. Messing), <em>Lösung</em> (z. B. Salzwasser, Ethanol in Wasser, Kohlenstoffdioxid in Mineralwasser), <em>Gasgemisch</em> (Luft).</li><li><strong>Heterogen:</strong> <em>Gemenge</em> (fest in fest, z. B. Granit, Müsli), <em>Suspension</em> (fest in flüssig, z. B. Schlammwasser), <em>Emulsion</em> (flüssig in flüssig, z. B. Milch), <em>Rauch</em> (fest in gasförmig), <em>Nebel</em> (flüssig in gasförmig), <em>Schaum</em> (gasförmig in flüssig oder fest, z. B. Seifenschaum, Bauschaum).</li></ul><div class=\"example\"><strong>Beispiel:</strong> Milch sieht einheitlich weiß aus. Unter dem Mikroskop erkennst du aber kleine Fetttröpfchen im Wasser: Milch ist eine Emulsion und damit ein heterogenes Gemisch.</div>",
      rule: "Reinstoff: ein Stoff, feste Kenneigenschaften · Gemisch: mehrere Stoffe · homogen (einheitlich): Lösung, Legierung, Gasgemisch · heterogen: Gemenge, Suspension, Emulsion, Rauch, Nebel, Schaum",
      terms: [
        ["Homogene Gemische", "Lösung · Legierung · Gasgemisch", "auch unter dem Mikroskop einheitlich"],
        ["Heterogene Gemische", "Gemenge · Suspension · Emulsion · Rauch · Nebel · Schaum", "Bestandteile erkennbar"],
        ["Benennung", "verteilter Stoff in Stoff: fest in flüssig = Suspension, flüssig in flüssig = Emulsion", "Aggregatzustände bestimmen den Namen"],
      ],
      quiz: [
        "Warum ist Milch ein heterogenes Gemisch, obwohl sie einheitlich aussieht?",
        "Unter dem Mikroskop sind Fetttröpfchen im Wasser zu erkennen; sie ist eine Emulsion.",
        "Milch ist ein Reinstoff, weil sie weiß ist.",
        "Für homogen muss ein Gemisch auch unter dem Mikroskop einheitlich sein.",
      ],
      lab: makeLab("gemischarten"),
      exercises: [
        cases(
          "gemischart",
          [
            cc("Welche Gemischart ist Schlammwasser?", "Suspension", ["Emulsion", "Lösung"], "Feste Teilchen sind in einer Flüssigkeit verteilt.", "Welcher Aggregatzustand ist in welchem verteilt?"),
            cc("Welche Gemischart ist Messing aus Kupfer und Zink?", "Legierung", ["Gemenge", "Suspension"], "Eine Legierung ist ein homogenes Gemisch aus Metallen.", "Sind die Bestandteile erkennbar?"),
            cc("Welche Gemischart ist Rauch?", "Fester Stoff fein in einem Gas verteilt", ["Flüssigkeit in einem Gas verteilt", "Gas in einer Flüssigkeit verteilt"], "Rauch enthält feste Rußteilchen in Luft; Nebel enthält Tröpfchen.", "Was steigt aus einem Lagerfeuer auf?"),
          ],
          [
            cc("Ist klares Leitungswasser ein Reinstoff?", "Nein, es ist eine Lösung mit gelösten Salzen und Gasen.", ["Ja, weil es klar ist.", "Ja, weil es aus der Leitung kommt."], "Beim Eindampfen bleibt ein Rückstand (Kalk) – Leitungswasser ist ein homogenes Gemisch.", "Was bleibt im Wasserkocher zurück?"),
            cc("Warum muss man eine Salatsoße aus Öl und Essig vor dem Servieren schütteln?", "Sie ist eine Emulsion, die sich wieder in Öl und Essig trennt.", ["Weil sie eine Lösung ist, die sonst gefriert.", "Weil Öl und Essig sonst zu einem neuen Stoff reagieren."], "Die beiden Flüssigkeiten mischen sich nicht dauerhaft; die Tröpfchen setzen sich ab.", "Mischen sich Öl und Wasser von selbst?"),
          ],
        ),
        cases(
          "reinstoff-gemisch",
          [
            cc("Woran erkennst du im Experiment einen Reinstoff?", "An festen Kenneigenschaften, z. B. einer konstanten Siedetemperatur", ["Daran, dass er farblos ist", "Daran, dass er sich gut anfassen lässt"], "Gemische sieden in einem Bereich, Reinstoffe bei fester Temperatur.", "Was zeigt das Temperatur-Zeit-Diagramm?"),
            cc("Ist Luft ein Reinstoff oder ein Gemisch?", "Ein homogenes Gasgemisch", ["Ein Reinstoff", "Ein heterogenes Gemenge"], "Luft besteht vor allem aus Stickstoff und Sauerstoff.", "Aus welchen Gasen besteht Luft?"),
          ],
          [
            cc("Sahne wird zu Schlagsahne geschlagen. Wie ändert sich die Gemischart?", "Aus einer Emulsion wird zusätzlich ein Schaum mit eingeschlossener Luft.", ["Aus einem Gemisch wird ein Reinstoff.", "Aus einer Lösung wird eine Legierung."], "Beim Schlagen wird Luft fein in der Sahne verteilt.", "Was wird beim Schlagen hineingemischt?"),
            cc("Eine Mitschülerin behauptet: „Zuckerwasser ist heterogen, denn es besteht aus zwei Stoffen.“ Was stimmt?", "Zuckerwasser ist ein Gemisch, aber homogen, da es einheitlich ist.", ["Sie hat recht, jedes Gemisch ist heterogen.", "Zuckerwasser ist ein Reinstoff."], "Homogen und heterogen beschreiben das Erscheinungsbild, nicht die Zahl der Stoffe.", "Siehst du die Zuckerteilchen?"),
          ],
        ),
      ],
    }),
    lesson(id, 5, {
      id: "trennverfahren",
      title: "Trennverfahren aus Alltag und Technik",
      subtitle: "Destillation, Papierchromatographie, Extraktion sowie Filtrieren und Eindampfen",
      bindings: { NTG: 2 },
      why: "Kaffee kochen, Schnaps brennen, Farbstoffe untersuchen: Jedes Trennverfahren nutzt einen Unterschied in den Stoffeigenschaften.",
      html: "<p>Gemische trennst du, indem du einen <strong>Unterschied in den Stoffeigenschaften</strong> nutzt. Bei der <strong>Destillation</strong> wird ein Flüssigkeitsgemisch erhitzt; der Stoff mit der niedrigeren Siedetemperatur verdampft zuerst, wird im Kühler kondensiert und als <strong>Destillat</strong> aufgefangen (Ethanol 78 °C, Wasser 100 °C). Bei der <strong>Papierchromatographie</strong> wandert ein <strong>Laufmittel</strong> durch das Papier und nimmt die Farbstoffe verschieden weit mit, weil sie unterschiedlich gut am Papier haften und sich unterschiedlich gut im Laufmittel lösen. Bei der <strong>Extraktion</strong> löst ein <strong>Extraktionsmittel</strong> einen Stoff aus einem Gemisch heraus, z. B. heißes Wasser die Aroma- und Farbstoffe aus Tee oder Kaffee.</p><p>Weitere Verfahren: <strong>Filtrieren</strong> trennt Feststoffe nach der Teilchengröße aus einer Suspension (Rückstand und Filtrat), <strong>Eindampfen</strong> gewinnt einen gelösten Feststoff zurück, <strong>Magnettrennung</strong> nutzt die magnetische Eigenschaft von Eisen.</p><div class=\"example\"><strong>Beispiel:</strong> Ein Tropfen schwarze Filzstiftfarbe wird auf einen Papierstreifen getupft, das Ende steht in Wasser. Nach einigen Minuten erscheinen getrennte gelbe, rote und blaue Flecken: Die schwarze Farbe ist ein Gemisch aus mehreren Farbstoffen.</div>",
      rule: "Destillation: Siedetemperatur · Papierchromatographie: Haften am Papier und Löslichkeit im Laufmittel · Extraktion: Löslichkeit im Extraktionsmittel · Filtrieren: Teilchengröße · Eindampfen: nur das Lösungsmittel verdampft",
      terms: [
        ["Destillation", "Verdampfen und Kondensieren", "trennt Flüssigkeiten mit verschiedenen Siedetemperaturen"],
        ["Papierchromatographie", "Laufmittel nimmt Farbstoffe verschieden weit mit", "trennt gelöste Farbstoffe"],
        ["Extraktion", "Herauslösen mit einem Extraktionsmittel", "Tee, Kaffee, Duftöle"],
      ],
      quiz: [
        "Welches Verfahren trennt Ethanol aus Wein, sodass beide Flüssigkeiten erhalten bleiben?",
        "Destillation, weil Ethanol eine niedrigere Siedetemperatur hat als Wasser.",
        "Filtrieren, weil Ethanolteilchen größer sind als Wasserteilchen.",
        "Ethanol siedet bei 78 °C und verdampft vor dem Wasser; im Kühler wird es wieder flüssig.",
      ],
      lab: makeLab("trennwerkstatt"),
      exercises: [
        cases(
          "verfahren-wahl",
          [
            cc("Mit welchem Verfahren kochst du Kaffee?", "Extraktion", ["Destillation", "Chromatographie"], "Heißes Wasser löst Aroma- und Farbstoffe aus dem Kaffeepulver.", "Was macht das heiße Wasser mit dem Pulver?"),
            cc("Welches Verfahren zeigt, dass eine Filzstiftfarbe aus mehreren Farbstoffen besteht?", "Papierchromatographie", ["Filtrieren", "Eindampfen"], "Das Laufmittel trägt die Farbstoffe verschieden weit.", "Welches Verfahren trennt Farben auf einem Papierstreifen?"),
            cc("Wie gewinnst du Kochsalz aus Salzwasser zurück?", "Eindampfen", ["Filtrieren", "Magnettrennung"], "Nur das Wasser verdampft, das Salz bleibt zurück.", "Was passiert beim Erhitzen mit dem Wasser?"),
          ],
          [
            cc("Ein Gemisch aus Sand, Salz und Wasser soll vollständig getrennt werden. Welche Reihenfolge ist sinnvoll?", "Erst filtrieren (Sand bleibt zurück), dann das Filtrat eindampfen (Salz bleibt zurück).", ["Erst eindampfen, dann filtrieren.", "Nur filtrieren genügt für alle drei Stoffe."], "Filtrieren trennt den ungelösten Sand, Eindampfen das gelöste Salz.", "Welcher Stoff ist gelöst, welcher nicht?"),
            cc("Warum kann man Ethanol und Wasser nicht durch Filtrieren trennen?", "Beide sind Flüssigkeiten, die homogen gemischt sind und gemeinsam durch den Filter laufen.", ["Weil Ethanol den Filter auflöst.", "Weil Wasser im Filter hängen bleibt."], "Filtrieren trennt nur nach Teilchengröße, hier braucht man die Siedetemperatur.", "Welche Eigenschaft unterscheidet die beiden?"),
          ],
        ),
        cases(
          "trennprinzip",
          [
            cc("Welche Stoffeigenschaft nutzt die Destillation?", "Unterschiedliche Siedetemperaturen", ["Unterschiedliche Farben", "Unterschiedliche Magnetisierbarkeit"], "Der leichter siedende Stoff verdampft zuerst.", "Was misst das Thermometer am Kühler?"),
            cc("Was ist bei der Papierchromatographie das Laufmittel?", "Die Flüssigkeit, die durch das Papier wandert und die Farbstoffe mitnimmt", ["Der Bleistiftstrich auf dem Papier", "Der getrocknete Farbfleck"], "Das Laufmittel steigt im Papier auf und trägt die Farbstoffe verschieden weit.", "Was steigt im Papier nach oben?"),
          ],
          [
            cc("Warum zeichnet man die Startlinie bei der Chromatographie mit Bleistift und nicht mit Kugelschreiber?", "Kugelschreiberfarbe würde sich im Laufmittel lösen und mitwandern.", ["Bleistift ist billiger.", "Kugelschreiber verhindert, dass das Laufmittel aufsteigt."], "Graphit löst sich nicht im Laufmittel und stört die Trennung nicht.", "Welche Farbe würde mitwandern?"),
            cc("In einer Chromatographie wandern zwei Farbstoffe gleich weit. Was kannst du vermuten?", "Es könnte sich um denselben Farbstoff handeln.", ["Die Chromatographie ist sicher fehlgeschlagen.", "Die Farbstoffe sind zu einem neuen Stoff reagiert."], "Unter gleichen Bedingungen wandert derselbe Farbstoff gleich weit.", "Was bedeutet gleiche Laufstrecke?"),
          ],
        ),
      ],
    }),
    lesson(id, 6, {
      id: "gasnachweise",
      title: "Nachweis von Sauerstoff, Kohlenstoffdioxid und Wasserstoff",
      subtitle: "Glimmspanprobe, Kalkwasserprobe und Knallgasprobe",
      bindings: { NTG: 2 },
      why: "Sauerstoff, Kohlenstoffdioxid und Wasserstoff sind farblos und geruchlos. Erst eine Nachweisreaktion zeigt, welches Gas entstanden ist.",
      html: "<p>Farblose Gase unterscheidest du mit einfachen <strong>Nachweisreaktionen</strong>:</p><ul><li><strong>Sauerstoff – Glimmspanprobe:</strong> Ein glimmender Holzspan wird in das Gas gehalten und <strong>flammt hell auf</strong>, weil Sauerstoff die Verbrennung fördert.</li><li><strong>Kohlenstoffdioxid – Kalkwasserprobe:</strong> Das Gas wird in klares <strong>Kalkwasser</strong> geleitet; es entsteht eine <strong>weiße Trübung</strong>.</li><li><strong>Wasserstoff – Knallgasprobe:</strong> Das Gas wird im Reagenzglas mit der Öffnung nach unten aufgefangen (Wasserstoff hat eine viel geringere Dichte als Luft) und an eine Flamme gehalten. Ein <strong>pfeifendes Geräusch</strong> zeigt ein Gemisch aus Wasserstoff und Luft (Knallgas), ein leises „Plopp“ fast reinen Wasserstoff.</li></ul><p>Fällt eine Probe negativ aus, weißt du nur, dass dieses Gas nicht nachweisbar ist. In Stickstoff erlischt der Glimmspan zum Beispiel ebenfalls, das Kalkwasser bleibt aber klar.</p><div class=\"example\"><strong>Beispiel:</strong> Atmest du durch einen Trinkhalm in Kalkwasser aus, trübt es sich weiß: Ausatemluft enthält Kohlenstoffdioxid. Leitest du stattdessen Raumluft hindurch (negative Blindprobe), bleibt es fast klar.</div>",
      rule: "Sauerstoff: Glimmspan flammt auf · Kohlenstoffdioxid: Kalkwasser trübt sich weiß · Wasserstoff: Knallgasprobe pfeift oder ploppt",
      terms: [
        ["Glimmspanprobe", "glimmender Span flammt auf", "Nachweis für Sauerstoff (O₂)"],
        ["Kalkwasserprobe", "klares Kalkwasser wird weiß trüb", "Nachweis für Kohlenstoffdioxid (CO₂)"],
        ["Knallgasprobe", "Pfeifen oder „Plopp“ an der Flamme", "Nachweis für Wasserstoff (H₂)"],
      ],
      quiz: [
        "Warum hältst du das Reagenzglas beim Auffangen von Wasserstoff mit der Öffnung nach unten?",
        "Wasserstoff hat eine viel geringere Dichte als Luft und steigt nach oben ins Glas.",
        "Wasserstoff ist schwerer als Luft und würde sonst herausfließen.",
        "Wasserstoff ist das Gas mit der geringsten Dichte; es sammelt sich oben im umgedrehten Glas.",
      ],
      lab: makeLab("nachweise"),
      exercises: [
        cases(
          "gasnachweis",
          [
            cc("Ein glimmender Span flammt im Reagenzglas hell auf. Welches Gas ist nachgewiesen?", "Sauerstoff", ["Kohlenstoffdioxid", "Wasserstoff"], "Sauerstoff fördert die Verbrennung.", "Welches Gas fördert die Verbrennung?"),
            cc("Wie weist du Kohlenstoffdioxid nach?", "Gas in klares Kalkwasser leiten: Es trübt sich weiß.", ["Glimmenden Span hineinhalten: Er flammt auf.", "Gas an eine Flamme halten: Es pfeift."], "Die weiße Trübung ist typisch für Kohlenstoffdioxid.", "Welches Reagenz wird trüb?"),
            cc("Das Gas aus einem Versuch pfeift an der Flamme. Was liegt vor?", "Ein Gemisch aus Wasserstoff und Luft", ["Reiner Sauerstoff", "Reines Kohlenstoffdioxid"], "Das Pfeifen ist die positive Knallgasprobe.", "Bei welchem Gas gibt es ein Geräusch?"),
          ],
          [
            cc("In einem Gas erlischt ein glimmender Span. Darfst du daraus schließen, dass es Kohlenstoffdioxid ist?", "Nein, auch in Stickstoff erlischt er; erst die Kalkwasserprobe weist Kohlenstoffdioxid nach.", ["Ja, nur in Kohlenstoffdioxid erlischt ein Span.", "Ja, denn in Kohlenstoffdioxid flammt er immer auf."], "Das Erlöschen zeigt nur, dass kein Sauerstoff in großer Menge vorliegt.", "Welches Gas der Luft erstickt eine Flamme ebenfalls?"),
            cc("Drei Standzylinder enthalten Luft, Sauerstoff und Kohlenstoffdioxid. Wie findest du alle drei mit zwei Proben?", "Glimmspanprobe (flammt in Sauerstoff auf), danach Kalkwasserprobe für die beiden anderen.", ["Knallgasprobe in allen drei Zylindern.", "Die Zylinder wiegen und den schwersten nehmen."], "Glimmspan findet Sauerstoff, Kalkwasser unterscheidet Kohlenstoffdioxid von Luft.", "Welche Probe trennt Luft von Kohlenstoffdioxid?"),
          ],
        ),
        cases(
          "nachweis-deutung",
          [
            cc("Warum trübt sich Kalkwasser mit Ausatemluft stärker als mit Raumluft?", "Ausatemluft enthält mehr Kohlenstoffdioxid.", ["Ausatemluft enthält mehr Sauerstoff.", "Raumluft enthält Wasserstoff."], "Beim Atmen gibt der Körper Kohlenstoffdioxid ab.", "Was gibt dein Körper beim Ausatmen ab?"),
            cc("Wozu dient Raumluft beim Kalkwassertest?", "Als negative Blindprobe zum Vergleich", ["Als positive Blindprobe", "Als Nachweis für Wasserstoff"], "Raumluft enthält nur wenig Kohlenstoffdioxid; das Kalkwasser bleibt fast klar.", "Womit vergleichst du die Ausatemluft?"),
          ],
          [
            cc("Bei einer Reaktion entsteht ein Gas, das an der Flamme nur leise „ploppt“. Was bedeutet das?", "Es ist fast reiner Wasserstoff, kaum mit Luft gemischt.", ["Es ist reiner Sauerstoff.", "Die Probe ist negativ, es entstand kein Wasserstoff."], "Ein Pfeifen zeigt viel Luftbeimischung, ein leises „Plopp“ fast reinen Wasserstoff.", "Wovon hängt die Lautstärke ab?"),
            cc("Warum führt man die Knallgasprobe nur mit kleinen Gasmengen im Reagenzglas durch?", "Ein Wasserstoff-Luft-Gemisch reagiert explosionsartig; kleine Mengen sind ungefährlich.", ["Weil Wasserstoff sehr teuer ist.", "Weil die Probe mit großen Mengen nicht funktioniert."], "Größere Mengen Knallgas können gefährlich explodieren.", "Was bedeutet der Name „Knallgas“?"),
          ],
        ),
      ],
    }),
    lesson(id, 7, {
      id: "luft-gasverfluessigung",
      title: "Luft als Stoffgemisch und Gasverflüssigung",
      subtitle: "Zusammensetzung der Luft und Prinzip des Linde-Verfahrens",
      bindings: { NTG: 2 },
      profil: true,
      why: "Sauerstoff im Krankenhaus und Stickstoff zum Kühlen werden aus Luft gewonnen – mit einem Trick, der Gase so stark abkühlt, dass sie flüssig werden.",
      html: "<p>Saubere, trockene <strong>Luft</strong> ist ein homogenes <strong>Gasgemisch</strong>: etwa 78 % <strong>Stickstoff</strong>, 21 % <strong>Sauerstoff</strong>, knapp 1 % <strong>Argon</strong> sowie Spuren von Kohlenstoffdioxid und anderen Gasen (Volumenanteile). Dazu kommt je nach Wetter Wasserdampf.</p><p>Beim <strong>Linde-Verfahren</strong> wird Luft zunächst gereinigt (Wasserdampf und Kohlenstoffdioxid würden später festfrieren und Rohre verstopfen). Dann wird sie <strong>verdichtet</strong>, die entstehende Wärme durch <strong>Kühlen</strong> abgeführt und die Luft anschließend <strong>entspannt</strong>; dabei kühlt sie sich ab. Mit der kalten Luft wird die nachströmende Luft vorgekühlt (Gegenstrom). Nach vielen Durchläufen sinkt die Temperatur unter etwa −194 °C, und die Luft wird <strong>flüssig</strong>. Die flüssige Luft wird anschließend durch Destillation getrennt: Stickstoff siedet bei −196 °C, Argon bei −186 °C, Sauerstoff bei −183 °C.</p><div class=\"example\"><strong>Beispiel:</strong> Erwärmt man flüssige Luft langsam, verdampft zuerst vor allem Stickstoff (niedrigste Siedetemperatur). Zurück bleibt eine bläuliche Flüssigkeit, die reich an Sauerstoff ist.</div>",
      rule: "Luft: Gasgemisch aus etwa 78 % Stickstoff, 21 % Sauerstoff, 1 % Argon · Linde: reinigen → verdichten → kühlen → entspannen (wiederholt) → flüssige Luft → Destillation",
      terms: [
        ["Zusammensetzung der Luft", "N<sub>2</sub> ≈ 78 % · O<sub>2</sub> ≈ 21 % · Ar ≈ 1 %", "Volumenanteile in trockener Luft"],
        ["Linde-Verfahren", "verdichten · kühlen · entspannen (Gegenstrom)", "Abkühlung beim Entspannen bis zur Verflüssigung"],
        ["Siedetemperaturen", "N<sub>2</sub> −196 °C · Ar −186 °C · O<sub>2</sub> −183 °C", "Trennung flüssiger Luft durch Destillation"],
      ],
      quiz: [
        "Warum wird die Luft vor dem Linde-Verfahren getrocknet und von Kohlenstoffdioxid befreit?",
        "Wasser und Kohlenstoffdioxid würden bei den tiefen Temperaturen festfrieren und die Rohre verstopfen.",
        "Weil Wasser und Kohlenstoffdioxid die Luft schwerer machen.",
        "Wasser erstarrt bei 0 °C, Kohlenstoffdioxid resublimiert bei −78,5 °C – lange vor der Verflüssigung der Luft.",
      ],
      lab: makeLab("linde"),
      exercises: [
        cases(
          "luft",
          [
            cc("Welches Gas hat den größten Anteil an der Luft?", "Stickstoff", ["Sauerstoff", "Kohlenstoffdioxid"], "Etwa 78 % der Luft sind Stickstoff.", "Atmen wir vor allem Sauerstoff ein?"),
            cc("Was geschieht mit der Luft beim Entspannen im Linde-Verfahren?", "Sie kühlt sich ab.", ["Sie erwärmt sich stark.", "Sie wird zu Kohlenstoffdioxid."], "Das Entspannen nach dem Verdichten und Kühlen senkt die Temperatur.", "Wie fühlt sich ein Spraystoß aus einer Dose an?"),
            cc("Welches Gas verdampft beim Erwärmen flüssiger Luft zuerst?", "Stickstoff (−196 °C)", ["Sauerstoff (−183 °C)", "Argon (−186 °C)"], "Der Stoff mit der niedrigsten Siedetemperatur verdampft zuerst.", "Welche Siedetemperatur ist am niedrigsten?"),
          ],
          [
            cc("Warum muss im Linde-Verfahren mehrmals verdichtet, gekühlt und entspannt werden?", "Jeder Durchlauf kühlt die Luft nur um ein Stück ab; erst viele Durchläufe erreichen −194 °C.", ["Weil die Luft nach dem ersten Durchlauf verschmutzt ist.", "Weil der Sauerstoff sonst verbrennt."], "Die gekühlte Luft kühlt im Gegenstrom die nachströmende Luft vor.", "Wie tief sinkt die Temperatur bei einem Durchlauf?"),
            cc("Warum ist Luft ein Gemisch und keine Verbindung?", "Ihre Bestandteile behalten ihre Eigenschaften und lassen sich physikalisch trennen.", ["Weil Luft unsichtbar ist.", "Weil Luft immer genau 21 % Sauerstoff enthält."], "Die Destillation flüssiger Luft trennt die Bestandteile ohne Reaktion.", "Lassen sich die Bestandteile durch Destillation trennen?"),
          ],
        ),
        cases(
          "linde-technik",
          [
            cc("Wozu wird flüssiger Stickstoff verwendet?", "Zum starken Kühlen, z. B. von Proben in der Medizin", ["Als Brennstoff für Heizungen", "Zum Auffüllen von Getränken"], "Flüssiger Stickstoff hat −196 °C und ist reaktionsträge.", "Wie kalt ist flüssiger Stickstoff?"),
            cc("Was bedeutet „Gegenstrom“ im Linde-Verfahren?", "Die bereits abgekühlte Luft kühlt die nachströmende Luft vor.", ["Die Luft fließt rückwärts aus der Anlage.", "Zwei Gase reagieren miteinander."], "So wird die Kälte genutzt, und jede Runde startet kälter.", "Wohin fließt die kalte Luft?"),
          ],
          [
            cc("In der Trennkolonne herrschen −184 °C. Welche Bestandteile sind gasförmig, welche flüssig?", "Stickstoff und Argon sind gasförmig, Sauerstoff ist flüssig.", ["Alle drei sind flüssig.", "Nur Sauerstoff ist gasförmig."], "−184 °C liegt über den Siedetemperaturen von N₂ (−196 °C) und Ar (−186 °C), aber unter der von O₂ (−183 °C).", "Vergleiche −184 °C mit den drei Siedetemperaturen."),
            cc("Warum verwendet man für flüssigen Sauerstoff besondere Sicherheitsregeln?", "Er fördert Verbrennungen stark; brennbare Stoffe können heftig reagieren.", ["Weil er giftig riecht.", "Weil er Metalle magnetisch macht."], "Sauerstoff ist brandfördernd (GHS03).", "Welches GHS-Piktogramm trägt Sauerstoff?"),
          ],
        ),
      ],
    }),
    lesson(id, 8, {
      id: "gehalt-bestimmen",
      title: "Gehalt eines Stoffes im Gemisch bestimmen",
      subtitle: "Massenanteil, Volumenanteil und Massenkonzentration experimentell und rechnerisch ermitteln, Zuverlässigkeit bewerten",
      bindings: { NTG: 2 },
      why: "Wie viel Zucker steckt in der Limonade, wie viel Salz im Meerwasser? Mit Waage und einer Gehaltsgröße findest du es heraus – und weißt, wie genau dein Ergebnis ist.",
      html: "<p>Der <strong>Gehalt</strong> gibt an, wie viel eines Reinstoffes in einem Gemisch steckt. Der <strong>Massenanteil</strong> ist der Quotient aus der Masse des Reinstoffes und der Masse des Gemischs: <strong>w(X) = m(X) / m(Gemisch)</strong>, oft in Prozent angegeben. Für Flüssigkeiten nutzt man auch den <strong>Volumenanteil</strong> φ(X) = V(X) / V(Gemisch), etwa bei Alkohol in Getränken („% vol“), oder die <strong>Massenkonzentration</strong> β(X) = m(X) / V(Lösung) in g/l.</p><p>Experimentell bestimmst du den Salz- oder Zuckeranteil einer Lösung zum Beispiel durch <strong>Eindampfen</strong>: Masse der Probe wiegen, Wasser verdampfen, Rückstand wiegen, w berechnen. Wie <strong>zuverlässig</strong> das Ergebnis ist, hängt von der Messmethode ab: Eine Waage mit Anzeige auf 1 g ist für 0,35 g Rückstand ungeeignet. Größere Proben, genauere Waagen und <strong>Wiederholungsmessungen</strong> machen das Ergebnis zuverlässiger; Fehlerquellen sind zum Beispiel Spritzverluste oder Restwasser im Rückstand.</p><div class=\"example\"><strong>Beispiel:</strong> 50,00 g Meerwasser hinterlassen nach dem Eindampfen 1,75 g Salze. Massenanteil: w = 1,75 g / 50,00 g = 0,035 = 3,5 %. Eine Küchenwaage mit Anzeige auf 1 g hätte 2 g angezeigt; daraus folgt w = 4 % – zu ungenau.</div>",
      rule: "Massenanteil w(X) = m(X) / m(Gemisch) · Volumenanteil φ(X) = V(X) / V(Gemisch) · Massenkonzentration β(X) = m(X) / V(Lösung) · Zuverlässigkeit: genaue Waage, große Probe, Wiederholungen",
      terms: [
        ["Massenanteil", "w(X) = m(X) / m(Gemisch)", "ohne Einheit oder in %"],
        ["Volumenanteil", "φ(X) = V(X) / V(Gemisch)", "z. B. Alkoholgehalt in % vol"],
        ["Massenkonzentration", "β(X) = m(X) / V(Lösung)", "in g/l"],
      ],
      quiz: [
        "10,0 g Meerwasser hinterlassen 0,35 g Salz. Warum ist eine Küchenwaage mit Anzeige auf 1 g dafür ungeeignet?",
        "Sie zeigt den Rückstand als 0 g an; die Messgenauigkeit ist viel zu gering für die kleine Masse.",
        "Weil Salz auf einer Küchenwaage schmilzt.",
        "0,35 g wird auf 0 g gerundet – der berechnete Massenanteil wäre 0 %.",
      ],
      lab: makeLab("gehalt"),
      exercises: [
        {
          id: "massenanteil",
          make(rng, level) {
            const sample = rng.pick(CONTENT_SAMPLES);
            const mMix = rng.pick([20, 25, 40, 50, 80, 100, 120, 150]);
            const mSolute = round((sample.wPercent / 100) * mMix, 2);
            const w = round((mSolute / mMix) * 100, 1);
            if (level === 1) {
              return {
                prompt: `${mMix} g ${sample.name} werden eingedampft. Zurück bleiben ${fmt(mSolute, 2)} g ${sample.solute}. Berechne den Massenanteil w in Prozent (eine Nachkommastelle).`,
                given: [`m(Gemisch) = ${mMix} g`, `m(${sample.solute}) = ${fmt(mSolute, 2)} g`],
                formulaHint: "w = m(Reinstoff) / m(Gemisch) · 100 %",
                fields: [
                  withSlips(
                    numberField("w =", w, "%", 1),
                    [round((mMix / mSolute) * 100, 1), "Teile die Masse des Reinstoffes durch die Masse des Gemischs, nicht umgekehrt."],
                    [round(mSolute / mMix, 3), "Gefragt ist w in Prozent: Multipliziere den Quotienten mit 100 %."],
                  ),
                ],
                steps: [
                  "w = m(Reinstoff) / m(Gemisch).",
                  `w = ${fmt(mSolute, 2)} g / ${mMix} g = ${fmt(mSolute / mMix, 4)} = ${fmt(w, 1)} %.`,
                  `<strong>w = ${fmt(w, 1)} %</strong>`,
                ],
              };
            }
            const drink = rng.pick([
              { name: "Apfelschorle", w: 5 },
              { name: "Limonade", w: 10 },
              { name: "Fruchtsaft", w: 12 },
              { name: "Eistee", w: 8 },
            ]);
            const mDrink = rng.pick([250, 330, 500]);
            const sugar = round((drink.w / 100) * mDrink, 1);
            return {
              prompt: `Eine Flasche ${drink.name} enthält ${mDrink} g Getränk mit dem Massenanteil w(Zucker) = ${drink.w} %. Wie viel Gramm Zucker sind enthalten? Ein Würfelzucker wiegt etwa 3 g – runde die Zuckermasse auf eine Nachkommastelle.`,
              given: [],
              formulaHint: "w = m(Zucker) / m(Getränk) ⇒ m(Zucker) = w · m(Getränk)",
              fields: [
                withSlips(
                  numberField("m(Zucker) =", sugar, "g", 1),
                  [round(drink.w * mDrink, 1), "Rechne den Prozentwert vorher in eine Dezimalzahl um: 10 % = 0,10."],
                  [round(mDrink / drink.w, 1), "Stelle w = m(Zucker) / m(Getränk) nach m(Zucker) um: multiplizieren, nicht teilen."],
                ),
              ],
              steps: [
                "m(Zucker) = w · m(Getränk).",
                `m(Zucker) = ${fmt(drink.w / 100, 2)} · ${mDrink} g = ${fmt(sugar, 1)} g.`,
                `<strong>m(Zucker) = ${fmt(sugar, 1)} g</strong> – das sind etwa ${Math.round(sugar / 3)} Würfelzucker.`,
              ],
            };
          },
        },
        cases(
          "zuverlaessigkeit",
          [
            cc("Wie machst du eine Gehaltsbestimmung durch Eindampfen zuverlässiger?", "Größere Probe, genauere Waage und mehrere Wiederholungsmessungen", ["Möglichst wenig Probe verwenden", "Nur einmal messen und das Ergebnis aufrunden"], "Je größer die gewogenen Massen im Vergleich zur Waagengenauigkeit, desto kleiner der Fehler.", "Wie wirkt sich die Waagengenauigkeit aus?"),
            cc("Ein Getränk enthält 5 % vol Alkohol. Welche Gehaltsgröße ist das?", "Volumenanteil", ["Massenanteil", "Massenkonzentration"], "„% vol“ bezieht das Volumen des Alkohols auf das Volumen des Getränks.", "Wofür steht „vol“?"),
          ],
          [
            cc("Beim Eindampfen spritzt etwas Lösung aus der Schale. Wie wirkt sich das auf den berechneten Massenanteil aus?", "Er wird zu klein, weil weniger Rückstand gewogen wird.", ["Er wird zu groß.", "Er bleibt gleich, weil nur Wasser verloren geht."], "Mit der Lösung geht auch gelöster Stoff verloren.", "Enthält die verspritzte Lösung Salz?"),
            cc("Der Rückstand ist nach dem Eindampfen noch feucht. Wie wirkt sich das aus?", "Der Massenanteil wird zu groß, weil Restwasser mitgewogen wird.", ["Er wird zu klein.", "Das spielt keine Rolle."], "Restwasser erhöht die gewogene Masse des Rückstands.", "Was wird zusätzlich mitgewogen?"),
          ],
        ),
      ],
    }),
    lesson(id, 9, {
      id: "indikatoren",
      title: "Saure, neutrale und basische Lösungen erkennen",
      subtitle: "Indikatoren wie Rotkohlsaft (Blaukraut) im Experiment",
      bindings: { NTG: 2 },
      profil: true,
      why: "Ob Essig, Seife oder Rohrreiniger: Mit dem Saft aus Blaukraut erkennst du in der Küche, ob eine Lösung sauer, neutral oder basisch ist.",
      html: "<p>Viele Lösungen sind farblos und sehen gleich aus. Ein <strong>Indikator</strong> ist ein Farbstoff, der seine Farbe je nach Lösung ändert und so zeigt, ob diese <strong>sauer</strong>, <strong>neutral</strong> oder <strong>basisch</strong> ist. Ein Indikator aus der Küche ist <strong>Rotkohlsaft</strong> (Blaukraut): In sauren Lösungen wird er <strong>rot bis rosa</strong>, in neutralen bleibt er <strong>violett</strong>, in basischen wird er <strong>blau, grün</strong> und in stark basischen <strong>gelb</strong>.</p><p>Sauer sind zum Beispiel Zitronensaft und Essig, neutral reines Wasser und Kochsalzlösung, basisch Seifenlösung und Natronlösung. Stark saure und stark basische Lösungen sind <strong>ätzend</strong> (GHS05) – etwa Rohrreiniger. Mit ihnen arbeitet nur die Lehrkraft, mit Schutzbrille.</p><div class=\"example\"><strong>Beispiel:</strong> Du gibst Rotkohlsaft zu drei farblosen Proben: Probe A wird rot, Probe B bleibt violett, Probe C wird grün. A ist sauer (z. B. Essig), B neutral (z. B. Leitungswasser), C basisch (z. B. Seifenlösung).</div>",
      rule: "Indikator = Farbstoff, der sauer, neutral und basisch anzeigt · Rotkohlsaft: rot/rosa = sauer, violett = neutral, blau/grün = basisch, gelb = stark basisch",
      terms: [
        ["Indikator", "Farbstoff mit Farbwechsel", "zeigt sauer, neutral oder basisch an"],
        ["Rotkohlsaft", "rot · violett · blau/grün · gelb", "sauer · neutral · basisch · stark basisch"],
        ["Sicherheit", "stark sauer oder stark basisch = ätzend (GHS05)", "Schutzbrille, nur Lehrkraft"],
      ],
      quiz: [
        "Rotkohlsaft färbt sich in einer Probe grün. Was folgt?",
        "Die Lösung ist basisch.",
        "Die Lösung ist sauer.",
        "Grün und Blau zeigen beim Rotkohlsaft basische Lösungen, Rot zeigt saure.",
      ],
      lab: makeLab("indikator"),
      exercises: [
        cases(
          "indikatorfarbe",
          [
            cc("Welche Farbe zeigt Rotkohlsaft in Essig?", "rot bis rosa", ["violett", "grün"], "Essig ist sauer.", "Ist Essig sauer oder basisch?"),
            cc("Welche Farbe zeigt Rotkohlsaft in neutralem Leitungswasser?", "violett", ["rot", "gelb"], "In neutralen Lösungen behält Rotkohlsaft seine violette Farbe.", "Wie sieht der Saft selbst aus?"),
            cc("Rotkohlsaft wird in einer Probe rot. Wie ist die Probe?", "sauer", ["neutral", "basisch"], "Rot zeigt eine saure Lösung.", "Welche Farbe hat Rotkohlsaft in Zitronensaft?"),
          ],
          [
            cc("Warum färbt sich Blaukraut beim Kochen mit Apfelstücken und Essig rötlich (Rotkohl)?", "Die Säure aus Apfel und Essig färbt den Farbstoff rot.", ["Weil der Kohl beim Kochen verbrennt.", "Weil der Kohl dabei basisch wird."], "Der Farbstoff im Kohl ist selbst ein Indikator.", "Was enthalten Apfel und Essig?"),
            cc("Eine farblose Reinigungslösung färbt Rotkohlsaft gelb. Was bedeutet das für den Umgang?", "Sie ist stark basisch und wahrscheinlich ätzend: Schutzbrille und Handschuhe.", ["Sie ist neutral und ungefährlich.", "Sie ist sauer, darf aber getrunken werden."], "Gelb zeigt stark basische Lösungen wie Rohrreiniger (GHS05).", "Welche Farbe zeigt stark basische Lösungen?"),
          ],
        ),
        cases(
          "sauer-basisch",
          [
            cc("Welche Lösung ist basisch?", "Seifenlösung", ["Zitronensaft", "Essig"], "Seifenlösung färbt Rotkohlsaft grün.", "Welche Probe macht Rotkohlsaft grün?"),
            cc("Warum benutzt man einen Indikator statt einer Geschmacksprobe?", "Kosten ist im Labor verboten und gefährlich; der Indikator zeigt es gefahrlos an.", ["Weil saure Lösungen nach nichts schmecken.", "Weil Indikatoren besser schmecken."], "Viele saure und basische Lösungen sind ätzend.", "Welche Laborregel gilt für Geschmacksproben?"),
          ],
          [
            cc("Du mischst eine Probe, die Rotkohlsaft rot färbt, nach und nach mit einer, die ihn grün färbt. Was kannst du beobachten?", "Die Farbe ändert sich schrittweise über Violett hin zu Blau und Grün.", ["Die Farbe bleibt immer rot.", "Die Lösung wird sofort farblos."], "Saure und basische Eigenschaften können sich gegenseitig aufheben.", "Was liegt zwischen sauer und basisch?"),
            cc("Kann man mit Rotkohlsaft feststellen, ob eine Lösung giftig ist?", "Nein, er zeigt nur, ob sie sauer, neutral oder basisch ist.", ["Ja, giftige Lösungen färben ihn immer schwarz.", "Ja, wenn er violett bleibt, ist die Lösung ungiftig."], "Auch neutrale Lösungen können giftig sein; das zeigt das Etikett, nicht der Indikator.", "Was genau zeigt ein Indikator an?"),
          ],
        ),
      ],
    }),
  ],
};

