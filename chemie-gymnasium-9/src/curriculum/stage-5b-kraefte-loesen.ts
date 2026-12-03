import { C_WATER_J_PER_GK, SALT_SOLUTION_DATA, solutionDeltaT } from "../chemistry/model";
import { round } from "../exercises/format";
import { makeLab } from "../lab/definitions";
import type { Lesson, Stage } from "../model/types";
import { DIAGRAMS } from "./diagrams";
import { cases, cc, lesson, numberField, signed, withSlips } from "./helpers";
import { LESSONS_5A } from "./stage-5a-polaritaet-gruppen";

const id = "wechselwirkungen";

const ICON_SVG = `<svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
  <circle cx="9" cy="16" r="4.5" stroke="currentColor" stroke-width="1.8"/>
  <circle cx="23" cy="16" r="4.5" stroke="currentColor" stroke-width="1.8"/>
  <path d="M14.5 16h3" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2"/>
</svg>`;

const LESSONS_5B: Lesson[] = [
  lesson(id, 6, {
    id: "zwischenmolekulare-kraefte",
    title: "Zwischenmolekulare Wechselwirkungen: Van-der-Waals und Wasserstoffbrücken",
    subtitle: "London-Dispersion, Dipol-Dipol-Anziehung, Wasserstoffbrücken und Ion-Dipol-Kräfte",
    bindings: { NTG: 5 },
    why: "Zwischen einzelnen Molekülen wirken keine starken Elektronenpaarbindungen, sondern deutlich schwächere Anziehungskräfte. Sie entscheiden darüber, ob ein Stoff bei Raumtemperatur Gas, Flüssigkeit oder Wachs ist.",
    html: "<p>Beim Schmelzen oder Sieden molekularer Stoffe werden die Bindungen <em>im</em> Molekül nicht gespalten – überwunden werden die <strong>zwischenmolekularen Wechselwirkungen</strong> <em>zwischen</em> den Molekülen. Man unterscheidet:</p><ul><li><strong>Van-der-Waals-Wechselwirkungen</strong> (Überbegriff für zwei Kräfte):<br>1. <strong>London-Dispersionswechselwirkungen:</strong> entstehen durch kurzzeitige, zufällige Ladungsverschiebungen der Elektronenhülle (temporäre Dipole → induzierte Dipole). Sie wirken <strong>zwischen allen Teilchen</strong>, sind bei kleinen unpolaren Molekülen aber die einzige Anziehung und steigen mit Elektronenzahl und Moleküloberfläche.<br>2. <strong>Dipol-Dipol-Wechselwirkungen:</strong> elektrostatische Anziehung zwischen den permanenten δ⁺‑ und δ⁻‑Enden von Dipolmolekülen (z. B. Propanon, HCl).</li><li><strong>Wasserstoffbrücken:</strong> besonders starke gerichtete Wechselwirkung zwischen einem positiv polarisierten H‑Atom (das direkt an ein sehr elektronegatives <strong>F, O oder N</strong> gebunden ist) und einem freien Elektronenpaar eines benachbarten F‑, O‑ oder N‑Atoms (z. B. Wasser, Alkohole, Carbonsäuren, NH₃).</li><li><strong>Ion-Dipol-Wechselwirkungen:</strong> Anziehung zwischen geladenen Ionen und den entgegengesetzten Enden polarer Dipolmoleküle (wichtig beim Lösen von Salzen in Wasser).</li></ul><div class=\"example\"><strong>Beispiel:</strong> Propanon (M = 58 g/mol) hat Dipol-Dipol-Kräfte und siedet bei 56 °C; Propan-1-ol (M = 60 g/mol) bildet zusätzlich Wasserstoffbrücken über seine –OH‑Gruppe und siedet erst bei 97 °C!</div>",
    diagram: DIAGRAMS["zwischenmolekulare-kraefte"],
    rule: "Van-der-Waals = Überbegriff für London-Dispersion (alle Moleküle, wächst mit Oberfläche) + Dipol-Dipol (permanente Dipole) · Wasserstoffbrücken: H an N/O/F zu freiem Paar an N/O/F",
    terms: [
      ["Van-der-Waals-Wechselwirkungen", "Überbegriff für London-Dispersion + Dipol-Dipol", "beide wachsen mit Molekülgröße bzw. Polarität"],
      ["Wasserstoffbrücken", "zwischen H (an F, O, N) und freiem Paar (F, O, N)", "deutlich stärker als reine Van-der-Waals-Kräfte"],
      ["Ion-Dipol-Wechselwirkungen", "zwischen Kation/Anion und polarem Molekül", "Grundlage der Hydratation von Salzen"],
    ],
    quiz: [
      "Welche drei Elemente können direkt gebundene H‑Atome und freie Elektronenpaare für echte Wasserstoffbrücken bereitstellen?",
      "Fluor (F), Sauerstoff (O) und Stickstoff (N)",
      "Kohlenstoff (C), Wasserstoff (H) und Natrium (Na)",
      "Chlor (Cl), Schwefel (S) und Silicium (Si)",
      "Nur F, O und N sind klein genug und besitzen eine ausreichend hohe Elektronegativität für starke Wasserstoffbrücken.",
    ],
    lab: makeLab("wechselwirkungen-modell"),
    exercises: [
      cases(
        "kraefte-erkennen",
        [
          cc(
            "Welche stärkste zwischenmolekulare Wechselwirkung wirkt zwischen reinen Butan-Molekülen (C₄H₁₀)?",
            "London-Dispersionswechselwirkungen (Teil der Van-der-Waals-Wechselwirkungen)",
            ["Wasserstoffbrücken", "Dipol-Dipol-Wechselwirkungen"],
            "Butan ist unpolar – hier wirken ausschließlich London-Dispersionswechselwirkungen.",
            "Hat ein Alkan permanente Dipole oder –OH/–NH‑Gruppen?",
          ),
          cc(
            "Warum bildet reines Propanon (CH₃–CO–CH₃) untereinander KEINE Wasserstoffbrücken aus, obwohl es ein Sauerstoffatom enthält?",
            "Es fehlt ein direkt an O, N oder F gebundenes H‑Atom (alle H sitzen an C‑Atomen).",
            ["Weil Sauerstoff im Propanon keine freien Paare hat.", "Weil Propanon ein unpolares Gas ist."],
            "Für Wasserstoffbrücken braucht es ein H an N/O/F – Propanon wirkt nur als H‑Brücken-Akzeptor für Wasser, nicht unter sich.",
            "An welches Atom sind die H‑Atome in Propanon gebunden?",
          ),
        ],
        [
          cc(
            "Zwischen welchen zwei Molekülen einer Mischung kann sich eine Wasserstoffbrücke ausbilden: Propanon + Wasser?",
            "Ja: Ein H‑Atom des Wassers (an O gebunden) bildet eine H‑Brücke zum freien Elektronenpaar der C=O‑Gruppe des Propanons.",
            ["Nein, Propanon mischt sich gar nicht mit Wasser.", "Nur über Ion-Dipol-Kräfte."],
            "Wasser liefert das δ⁺‑H‑Atom, Propanon das freie Elektronenpaar am O → deshalb ist Aceton hervorragend wasserlöslich!",
            "Was braucht eine H‑Brücke als zwei Partner?",
          ),
          cc(
            "Warum gehört sowohl die London-Dispersions- als auch die Dipol-Dipol-Anziehung unter denselben Überbegriff?",
            "Beide fassen schwache, nicht-kovalente elektrostatische Anziehungen zwischen dauerhaften oder kurzzeitig induzierten Dipolen zusammen (Van-der-Waals-Wechselwirkungen).",
            ["Weil beide stärker sind als Ionenbindungen.", "Weil beide nur bei Metallen auftreten."],
            "In moderner Schulsystematik umfasst der Oberbegriff Van-der-Waals sowohl London-Dispersion als auch Dipol-Dipol.",
            "Wie lautet der Oberbegriff in deinem Lehrplan?",
          ),
        ],
      ),
      cases(
        "kraefte-vergleichen",
        [
          cc(
            "Wie wächst die Stärke von London-Dispersionswechselwirkungen in der homologen Reihe der Alkane von Methan bis Octan?",
            "Sie nimmt deutlich zu, weil Kettenlänge, Elektronenzahl und Moleküloberfläche wachsen.",
            ["Sie nimmt mit zunehmender Größe ab.", "Sie bleibt exakt gleich."],
            "Größere Elektronenhüllen sind leichter verschiebbar und berühren sich über eine größere Fläche.",
            "Wovon hängen temporäre Dipole ab?",
          ),
          cc(
            "Welche Wechselwirkung ist typisch, wenn sich Kochsalz (NaCl) in Wasser auflöst?",
            "Ion-Dipol-Wechselwirkungen zwischen Na⁺ / Cl⁻ und polaren Wasser-Molekülen",
            ["Reine London-Dispersionswechselwirkungen", "Metallbindung"],
            "Ionen ziehen die entgegengesetzten Pole der Wasser-Dipole elektrostatisch an.",
            "Welche zwei Teilchenarten treffen beim Salzlösen aufeinander?",
          ),
        ],
        [
          cc(
            "Warum siedet Fluorwasserstoff (HF, 19,5 °C) fast 100 K höher als Chlorwasserstoff (HCl, −85 °C), obwohl Cl viel mehr Elektronen besitzt als F?",
            "Zwischen HF‑Molekülen wirken starke Wasserstoffbrücken, zwischen HCl‑Molekülen nur deutlich schwächere Dipol-Dipol- und London-Kräfte.",
            ["Weil HF ein Ionengitter bildet.", "Weil F eine geringere Elektronegativität hat als Cl."],
            "Wasserstoffbrücken übertrumpfen den geringeren Massen-Effekt deutlich.",
            "Welches der beiden Halogene F oder Cl bildet echte Wasserstoffbrücken?",
          ),
          cc(
            "Warum schmelzen Salze wie NaCl (801 °C) weit höher als molekulare Stoffe wie Zucker oder Ethanol?",
            "Im Salz müssen echte Ionenbindungen zwischen vollen Ionenladungen im Gitter überwunden werden – viel stärker als zwischenmolekulare Kräfte.",
            ["Weil Salzmoleküle sehr groß sind.", "Weil Wasser zwischen den Salzionen stört."],
            "Volle Ladungen (z. B. 1+/1−) ziehen sich um ein Vielfaches stärker an als Partialladungen.",
            "Wie unterscheiden sich volle Ionenladungen von Partialladungen?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 7, {
    id: "siedetemperatur-viskositaet",
    title: "Siedetemperatur, Viskosität und Einfluss der Isomerie",
    subtitle: "Physikalische Eigenschaften molekularer Stoffe aus ihrer Struktur hypothesengeleitet voraussagen",
    bindings: { NTG: 5 },
    profil: true,
    why: "Warum fließt Glycerin zäh wie Honig, während Propan-1-ol wie Wasser plätschert – und warum siedet kugeliges 2,2‑Dimethylpropan 26 Grad tiefer als gestrecktes Pentan?",
    html: "<p>Mithilfe der zwischenmolekularen Wechselwirkungen sagst du drei wichtige physikalische Eigenschaften direkt aus der Molekülstruktur voraus:</p><ul><li><strong>Siedetemperatur:</strong> Je stärker die Anziehung zwischen den Molekülen, desto mehr thermische Energie wird zum Verdampfen benötigt. Bei ähnlicher Molekülmasse (M ≈ 60 g/mol) steigen die Siedepunkte in der Reihenfolge: <strong>Alkan</strong> (Butan −0,5 °C, nur London) &lt; <strong>Aldehyd/Keton</strong> (Propanon 56 °C, + Dipol‑Dipol) &lt; <strong>Alkohol</strong> (Propan‑1‑ol 97 °C, + Wasserstoffbrücken) &lt; <strong>Carbonsäure</strong> (Ethansäure 118 °C, sehr starke H‑Brücken‑Dimere).</li><li><strong>Einfluss der Isomerie (Moleküloberfläche):</strong> Bei Konstitutionsisomeren sinkt die Siedetemperatur mit zunehmender Verzweigung! Ein gestrecktes Pentan-Molekül (36 °C) bietet eine große Kontaktfläche für London-Kräfte; das kugelig verzweigte 2,2‑Dimethylpropan (9,5 °C) berührt Nachbarn nur punktuell.</li><li><strong>Viskosität (Zähflüssigkeit):</strong> Mehrere <strong>–OH‑Gruppen</strong> in einem Molekül (z. B. Propan‑1‑ol → Propan‑1,2‑diol → Glycerin mit drei –OH) verknüpfen ein dreidimensionales Netz aus Wasserstoffbrücken – die Moleküle verhaken beim Fließen, die Viskosität steigt massiv!</li></ul><div class=\"example\"><strong>Beispiel:</strong> Glycerin (3 × –OH, M = 92 g/mol) ist rund 600-mal zähflüssiger als Propan-1-ol (1 × –OH), weil sich die Moleküle gegenseitig über mehrfache Wasserstoffbrücken festhalten.</div>",
    diagram: DIAGRAMS["siedetemperatur-viskositaet"],
    rule: "Stärkere Wechselwirkungen & größere Oberfläche erhöhen Siedepunkt · Verzweigung verkleinert Kontaktfläche → tieferer Siedepunkt · Mehr –OH‑Gruppen → höhere Viskosität",
    terms: [
      ["Siedetrend (M ≈ 60)", "Butan (−0,5 °C) < Propanon (56 °C) < Propan‑1‑ol (97 °C) < Ethansäure (118 °C)", "Spiegel der Wechselwirkungen"],
      ["Isomerie-Effekt", "unverzweigt > einfach verzweigt > stark verzweigt", "Pentan (36 °C) vs. 2,2‑Dimethylpropan (9,5 °C)"],
      ["Viskosität", "steigt stark mit Zahl der –OH‑Gruppen", "Propan‑1‑ol < Propandiol < Glycerin"],
    ],
    quiz: [
      "Ordne die drei Konstitutionsisomere der Summenformel C₅H₁₂ nach steigender Siedetemperatur!",
      "2,2‑Dimethylpropan (9,5 °C) < 2‑Methylbutan (28 °C) < Pentan (36 °C)",
      "Pentan < 2‑Methylbutan < 2,2‑Dimethylpropan",
      "Alle drei haben exakt dieselbe Siedetemperatur von 36 °C, weil ihre Masse identisch ist.",
      "Mit jeder Verzweigung wird die Molekülform kugeliger, die Kontaktfläche kleiner und die London-Anziehung schwächer.",
    ],
    lab: makeLab("eigenschaften-vergleich"),
    exercises: [
      cases(
        "siedepunkt-vorhersage",
        [
          cc(
            "Welcher Stoff hat bei vergleichbarer Molekülmasse (ca. 60 g/mol) die deutlich höhere Siedetemperatur: Butan oder Propan-1-ol?",
            "Propan-1-ol (97 °C vs. −0,5 °C), weil es Wasserstoffbrücken zwischen seinen –OH‑Gruppen ausbildet.",
            ["Butan, weil es vier C‑Atome besitzt.", "Beide sieden bei etwa 50 °C."],
            "Wasserstoffbrücken benötigen weit mehr Energie zum Trennen als reine London-Kräfte.",
            "Welche Anziehung wirkt jeweils zwischen den Molekülen?",
          ),
          cc(
            "Wie verändert sich die Viskosität (Zähflüssigkeit) von Propan-1-ol über Propan-1,2-diol hin zu Glycerin (Propan-1,2,3-triol)?",
            "Sie nimmt von 1 nach 3 Hydroxygruppen extrem stark zu.",
            ["Sie nimmt ab, weil mehr Sauerstoff dünnflüssiger macht.", "Sie bleibt unverändert."],
            "Mehr –OH‑Gruppen pro Molekül knüpfen ein dichtes Netz aus Wasserstoffbrücken.",
            "Wie verändert die Zahl der –OH‑Gruppen den Zusammenhalt beim Vorbeigleiten?",
          ),
        ],
        [
          cc(
            "Ethansäure (M = 60 g/mol) siedet sogar 21 K höher als Propan-1-ol (gleiche Molmasse 60 g/mol). Woran liegt das?",
            "Zwei Ethansäure-Moleküle verbinden sich über zwei gleichzeitige Wasserstoffbrücken besonders fest zu stabilen Paaren (Dimeren).",
            ["Weil Ethansäure eine Dreifachbindung besitzt.", "Weil Propan-1-ol keine H‑Brücken bilden kann."],
            "Sowohl das =O als auch die –OH‑Gruppe der Carboxygruppe verstärken gegenseitig die Wasserstoffbrücken.",
            "Welche Gruppen sitzen an der Carboxygruppe –COOH?",
          ),
          cc(
            "Hexan siedet bei 69 °C, Heptan bei 98 °C, 2,2,3‑Trimethylbutan (ebenfalls C₇H₁₆!) aber schon bei 81 °C. Bestätigt das die Modellvorhersage?",
            "Ja – mit dem längeren C₇‑Gerüst steigen die London-Kräfte (98 °C vs. 69 °C), aber starke Verzweigung drückt den Siedepunkt auf 81 °C herab.",
            ["Nein, Verzweigung müsste den Siedepunkt auf 130 °C treiben.", "Nein, C₇‑Isomere müssen alle exakt bei 98 °C sieden."],
            "Zwei Effekte wirken zusammen: Kettenlänge (Elektronenzahl) nach oben, kugelige Verzweigung nach unten.",
            "Wie wirken Kettenlänge und Verzweigung auf die Kontaktfläche?",
          ),
        ],
      ),
      cases(
        "isomerie-viskositaet",
        [
          cc(
            "Warum sinkt die Viskosität von Schmieröl oder Glycerin beim Erwärmen spürbar?",
            "Bei höherer Temperatur bewegen sich die Moleküle schneller und überwinden die zwischenmolekularen Kräfte leichter.",
            ["Weil die Moleküle dabei zerfallen.", "Weil sich neue Wasserstoffbrücken bilden."],
            "Thermische Eigenbewegung lockert den Zusammenhalt zwischen benachbarten Molekülen.",
            "Was passiert mit der Teilchenbewegung bei steigender Temperatur?",
          ),
          cc(
            "Welcher Stoff ist bei 20 °C eindeutig bereits gasförmig: Pentan (36 °C), Butan (−0,5 °C) oder Ethanol (78 °C)?",
            "Butan (Siedetemperatur −0,5 °C liegt unter 20 °C)",
            ["Pentan", "Ethanol"],
            "Oberhalb seiner Siedetemperatur liegt ein Stoff als Gas vor.",
            "Vergleiche 20 °C mit den drei Siedepunkten!",
          ),
        ],
        [
          cc(
            "Welche der drei Verbindungen löst sich am besten in Wasser: Pentan, Pentan‑1‑ol oder Glycerin (Propan‑1,2,3‑triol)?",
            "Glycerin (drei –OH‑Gruppen machen es in jedem Verhältnis mit Wasser mischbar).",
            ["Pentan (völlig unpolar)", "Alle drei lösen sich gleich schlecht."],
            "Viele polare Hydroxygruppen bilden viele Wasserstoffbrücken zu Wasser aus.",
            "Welcher Stoff hat das größte Verhältnis polarer –OH‑Gruppen?",
          ),
          cc(
            "Du beobachtest zwei Flaschen gleicher Tropfengröße im Labor: Flüssigkeit A tropft träge und klebrig, Flüssigkeit B fließt blitzschnell und verdunstet kalt auf der Hand. Welche ist Glycerin, welche Aceton?",
            "A = Glycerin (starke H‑Brückennetze → hochviskos, kaum flüchtig); B = Aceton (nur Dipol‑Dipol → dünnflüssig, verdunstet schnell).",
            ["A = Aceton, B = Glycerin", "Beide müssen Alkane sein."],
            "Starke intermolekulare Kräfte hemmen sowohl Fließen (Viskosität) als auch Verdunsten.",
            "Welcher Stoff hat drei –OH‑Gruppen, welcher nur eine C=O‑Gruppe?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 8, {
    id: "erdoelprodukte-umwelt",
    title: "Erdölprodukte als Schmierstoffe und Lösemittel",
    subtitle: "Einsatzbereiche von Kohlenwasserstoffen aus Erdöl und Abschätzung der Umweltfolgen",
    bindings: { NTG: 5 },
    why: "Waschbenzin auf dem Fleck, Motoröl im Getriebe und Kunststoffrohre im Haus stammen fast alle aus derselben begrenzten Quelle: Erdöl. Was sind die Stärken und Schattenseiten dieser Stoffe?",
    html: "<p>Rohöl besteht aus hunderten verschiedener Kohlenwasserstoffe mit unterschiedlicher Kettenlänge. Durch fraktionierte Destillation trennt man es nach Siedebereichen in Nutzfraktionen:</p><ul><li><strong>Kurze bis mittlere Alkane (ca. C₅–C₁₀, z. B. Leichtbenzin / Waschbenzin):</strong> Dünnflüssig, leicht verdunstend und völlig unpolar. Sie lösen über London‑Dispersionswechselwirkungen Fette, Öle, Harze und Teer hervorragend und dienen als <strong>Lösemittel</strong> (Fleckentfernung, Entfetter, Farben).</li><li><strong>Langkettige Alkane (&gt; C₂₀, Schmieröl-Fraktion):</strong> Große Moleküle mit starken London‑Kräften und hoher Siedetemperatur. Sie sind zähflüssig (viskos), wasserabweisend (schützen vor Rost) und bleiben als <strong>Schmierstoffe</strong> stabil zwischen bewegten Metallteilen.</li></ul><p><strong>Umweltaspekte:</strong> Erdöl ist ein <strong>endlicher fossiler Rohstoff</strong>. Flüchtige Lösemitteldämpfe belasten Raumluft, Gesundheit und Atmosphäre; ausgelaufenes Schmier- oder Altöl bildet wasserundurchlässige Filme und verschmutzt riesige Mengen Grundwasser schon bei kleinsten Tropfen. Deshalb sind geschlossene Kreisläufe, Altöl-Recycling und umweltfreundlichere Ersatzstoffe wichtig.</p><div class=\"example\"><strong>Beispiel:</strong> Ein einzelner Liter Altöl kann hunderttausende Liter Trinkwasser ungenießbar machen – deshalb gehört gebrauchtes Motoröl strikt in die Altölsammlung statt in Kanalisation oder Boden.</div>",
    diagram: DIAGRAMS["erdoelprodukte-umwelt"],
    rule: "Kurzkettige Erdöl-Alkane → flüchtige unpolare Lösemittel · Langkettige Alkane → zähe Schmierstoffe (starke London‑Kräfte) · Schutz vor Altöl und Dämpfen wegen hoher Umweltgefahr",
    terms: [
      ["Waschbenzin / Naphtha", "C₅–C₁₀‑Alkane, unpolar, flüchtig", "Lösemittel für Fette, Harze und Lacke"],
      ["Schmieröle", "langkettige Kohlenwasserstoffe (> C₂₀)", "hohe Viskosität und Siedetemperatur durch London-Kräfte"],
      ["Umweltaspekte", "begrenzte Ressource · Grundwasserschutz · VOC‑Dämpfe", "Recycling von Altöl und sparsame Nutzung"],
    ],
    quiz: [
      "Warum eignet sich die langkettige Schmieröl-Fraktion des Erdöls gut als Motoröl, die Leichtbenzin-Fraktion aber nicht?",
      "Lange Ketten bilden starke London‑Kräfte → hohe Viskosität und hohe Siedetemperatur; Leichtbenzin ist zu dünnflüssig und würde sofort verdampfen.",
      "Weil Schmieröl aus polaren Salzen besteht.",
      "Weil Leichtbenzin wasserlöslich ist.",
      "Längere unpolare Moleküle verhaken sich stärker und verdampfen bei Betriebstemperatur des Motors nicht.",
    ],
    lab: makeLab("erdoel-fraktionen"),
    exercises: [
      cases(
        "erdoel-nutzen",
        [
          cc(
            "Warum löst Waschbenzin (kurzkettige Alkane) ölige Fahrradkettenschmiere mühelos, reines Wasser dagegen nicht?",
            "Beide sind unpolar: Benzin und Öl wechselwirken über London-Dispersionskräfte, Wasser bleibt über H‑Brücken unter sich.",
            ["Weil Waschbenzin eine Carbonsäure ist.", "Weil Wasser schwerer ist als Öl."],
            "„Gleiches löst Gleiches“ – unpolare Lösemittel lösen unpolare Fette und Öle.",
            "Welche Polarität haben Alkane und Schmieröle?",
          ),
          cc(
            "Warum müssen Werkstätten mit großen Mengen Leichtbenzin oder organischen Verdünnern gut lüften und offene Funken meiden?",
            "Kurzkettige Kohlenwasserstoffe verdunsten schnell (hoher Dampfdruck), bilden entzündliche Gasgemische und belasten Atemwege sowie Umwelt.",
            ["Weil Benzin bei Zimmertemperatur gefriert.", "Weil Benzin sonst mit Sauerstoff zu Wasser reagiert."],
            "Flüchtige organische Dämpfe (VOC) sind entzündbar und gesundheitsschädlich.",
            "Welche zwei Risiken gehen von leicht verdunstenden organischen Lösemitteln aus?",
          ),
        ],
        [
          cc(
            "Ein Hersteller bewirbt biologisch abbaubares Kettensägeöl auf Pflanzenölbasis als Ersatz für Mineralöl. Welchen Vorteil bringt das besonders im Wald?",
            "Austretende Öltropfen schädigen Boden und Grundwasser nicht dauerhaft und sparen fossiles Erdöl.",
            ["Es verdampft schon bei 0 °C.", "Es löst alle Metalle auf."],
            "Bei Verlustschmierung im Freien gelangt immer etwas Öl in den Boden – biologische Abbaubarkeit verhindert Langzeitschäden.",
            "Was passiert mit Tropfen von Kettensägeöl in der Forstwirtschaft?",
          ),
          cc(
            "Warum wird Altöl nicht einfach als Brennstoff in privaten Holzöfen verbrannt, sondern speziell wiederaufbereitet?",
            "Altöl enthält Schwermetallabrieb und Additive, die giftige Abgase und Feinstaub freisetzen; Raffinerien können daraus neues Basisöl recyceln.",
            ["Weil Altöl unbrennbar ist.", "Weil Altöl sofort zu Eis erstarrt."],
            "Geordnete Entsorgung verhindert Luftschadstoffe und erhält wertvolle langkettige Kohlenwasserstoffe.",
            "Welche Stoffe reichern sich im gebrauchten Motoröl an?",
          ),
        ],
      ),
      cases(
        "erdoel-struktur",
        [
          cc(
            "Welche Aussage zu Schmierstoffen aus Erdöl stimmt auf der Teilchenebene?",
            "Die langen Kohlenwasserstoffketten ziehen sich über viele London‑Dispersionswechselwirkungen an und bilden stabile Schmierfilme.",
            ["Sie bestehen aus kleinen, kugeligen Dipolen.", "Sie bilden starke Wasserstoffbrücken."],
            "Reine Alkane sind unpolar; ihre Zähigkeit beruht allein auf Kettenlänge und London‑Kräften.",
            "Welche Kräfte wirken in reinen langkettigen Alkanen?",
          ),
          cc(
            "Welche Konsequenz hat die Verbrennung statt stofflicher Nutzung von Erdölprodukten für den Kohlenstoffhaushalt?",
            "Gebundener fossiler Kohlenstoff wird zusätzlich als CO₂ in die Atmosphäre freigesetzt und steht nicht mehr als Chemierohstoff zur Verfügung.",
            ["Es wird neuer fossiler Kohlenstoff erzeugt.", "CO₂ kühlt die Atmosphäre ab."],
            "Recycling von Kunststoffen und Ölen hält Kohlenstoff länger im Wertstoffkreislauf.",
            "Was entsteht bei der vollständigen Verbrennung jedes Kohlenwasserstoffs?",
          ),
        ],
        [
          cc(
            "Für das Reinigen eines feinen Uhrwerks sucht ein Uhrmacher ein Mittel, das Fett löst und danach rückstandsfrei schnell verdunstet. Welche Fraktion passt besser?",
            "Leichtbenzin (kurzkettige, leicht siedende Alkane) statt schwerem Schmieröl",
            ["Bitumen", "Destilliertes Wasser"],
            "Leichtbenzin verbindet unpolares Lösevermögen mit niedrigem Siedepunkt.",
            "Welche Eigenschaft sorgt für schnelles, rückstandsfreies Verdunsten?",
          ),
          cc(
            "Warum dringt Mineralöl auf Metallteilen zuverlässig in feine Spalten und schützt vor Korrosion durch Regenwasser?",
            "Es ist dünn benetzend auf unpolaren/metallischen Flächen und weist polares Wasser als hydrophobe Sperrschicht ab.",
            ["Es löst Wasser vollständig auf.", "Es reagiert zu Natriumchlorid."],
            "Hydrophobe Kohlenwasserstoffe bilden eine wasserundurchlässige Schutzbarriere.",
            "Mischen sich Wasser und unpolare Öle?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 9, {
    id: "wasser-loesemittel",
    title: "Besonderheiten des Wassers und Löslichkeit",
    subtitle: "Dichteanomalie, Oberflächenspannung und Lösemittel (hydrophil, hydrophob, lipophil, amphiphil)",
    bindings: { NTG: 5 },
    profil: true,
    why: "Ohne die Wasserstoffbrücken des Wassers würden Seen im Winter vom Grund her durchfrieren und es gäbe kein Leben auf der Erde – gleichzeitig erklärt genau dieses Netzwerk, warum Öl auf Wasser schwimmt und Ethanol beides verbindet.",
    html: "<p>Das gewinkelte <strong>Wasser-Molekül (H₂O)</strong> bildet ein dichtes Netz aus vier möglichen <strong>Wasserstoffbrücken</strong> pro Molekül. Daraus folgen drei außergewöhnliche Eigenschaften:</p><ul><li><strong>Hohe Schmelz- und Siedetemperatur (0 °C / 100 °C):</strong> Viel höher als bei vergleichbar leichten Molekülen wie Methan (−162 °C).</li><li><strong>Dichteanomalie des Wassers:</strong> Flüssiges Wasser hat seine größte Dichte bei <strong>4 °C (1,0000 g/cm³)</strong>. Beim Gefrieren ordnen sich die Moleküle über Wasserstoffbrücken in ein weitmaschiges Kristallgitter mit größeren Hohlräumen – <strong>Eis (0,917 g/cm³) schwimmt</strong> auf flüssigem Wasser! Seen frieren nur oben zu; am Grund bleibt 4 °C warmes Wasser für Fische.</li><li><strong>Große Oberflächenspannung:</strong> Moleküle an der Oberfläche werden nur nach innen und zur Seite gezogen → Wasser bildet stabile Tropfen und eine tragfähige Haut für Wasserläufer.</li></ul><p><strong>Löslichkeit („Gleiches löst Gleiches“):</strong> Stoffe mit polaren Gruppen oder Ionen sind <strong>hydrophil</strong> (wasserliebend) und lösen sich in Wasser; unpolare Stoffe wie Öle und Wachse sind <strong>hydrophob</strong> bzw. <strong>lipophil</strong> (fettliebend) und lösen sich in unpolarem <strong>Benzin</strong>. <strong>Ethanol</strong> besitzt eine polare –OH‑Gruppe und einen unpolaren Ethylrest – es ist <strong>amphiphil</strong> und mischt sich sowohl mit Wasser als auch mit Benzin!</p><div class=\"example\"><strong>Beispiel:</strong> Ein Fettfleck auf Baumwolle weicht reinem Wasser aus (lipophil/hydrophob). Mit Benzin oder einem amphiphilen Lösemittel wie Ethanol löst sich das Fett, weil auch der unpolare Molekülteil mit dem Fett wechselwirkt.</div>",
    diagram: DIAGRAMS["wasser-loesemittel"],
    rule: "H‑Brücken machen Wasser besonders: Siedepunkt 100 °C, Oberflächenspannung, Dichteanomalie (Dichtemaximum 4 °C, Eis schwimmt) · Hydrophil in Wasser, lipophil in Benzin, amphiphil (Ethanol) in beiden",
    terms: [
      ["Dichteanomalie", "Maximum bei 4 °C (1,000 g/cm³) · Eis 0,917 g/cm³", "Hohlräume im Eiskristall lassen Eis schwimmen"],
      ["Hydrophil / Lipophil", "hydrophil = polar/wasserliebend · lipophil/hydrophob = unpolar", "Grundprinzip: Gleiches löst Gleiches"],
      ["Amphiphil", "sowohl polar als auch unpolar (z. B. Ethanol)", "vermittelt zwischen Wasser und Fetten"],
    ],
    quiz: [
      "Warum friert ein tiefer Teich im Winter nicht vom Boden her vollständig zu?",
      "Weil Wasser bei 4 °C seine größte Dichte hat und zum Grund sinkt, während kälteres Wasser und Eis oben bleiben und isolieren.",
      "Weil Eis schwerer ist als flüssiges Wasser und am Boden schmilzt.",
      "Weil Wasser unter 0 °C keine Wasserstoffbrücken mehr bildet.",
      "Das Dichtemaximum bei 4 °C hält das Tiefenwasser am Grund relativ warm, während das leichtere Eis eine schützende Decke oben bildet.",
    ],
    lab: makeLab("wasser-loeslichkeit"),
    exercises: [
      cases(
        "wasser-anomalie",
        [
          cc(
            "Bei welcher Temperatur besitzt flüssiges Wasser seine höchste Dichte?",
            "Bei 4 °C (etwa 1,0000 g/cm³)",
            ["Bei −10 °C als festes Eis", "Bei 100 °C kurz vor dem Sieden"],
            "Unterhalb von 4 °C bilden sich bereits erste geordnete H‑Brücken‑Strukturen mit größerem Raumbedarf.",
            "Wo liegt der Scheitelpunkt im Dichte-Temperatur-Diagramm?",
          ),
          cc(
            "Warum bleibt ein vorsichtig aufgelegtes Rasierklingen-Plättchen oder ein Wasserläufer auf sauberem Wasser liegen?",
            "Wegen der großen Oberflächenspannung durch nach innen gerichtete Wasserstoffbrücken an der Wasseroberfläche.",
            ["Weil Stahl leichter ist als Wasser.", "Weil das Metall in Wasser sofort schmilzt."],
            "Die Oberflächenschicht wirkt wie eine gespannte elastische Haut.",
            "Welche Kraft hält die Wassermoleküle an der Grenzfläche zur Luft zusammen?",
          ),
        ],
        [
          cc(
            "Warum platzen ungeheizte, wassergefüllte Glasflaschen oder Wasserrohre bei starkem Frost?",
            "Beim Gefrieren dehnt sich Wasser um rund 9 % aus, weil das H‑Brücken‑Kristallgitter im Eis mehr Platz beansprucht als flüssiges Wasser.",
            ["Weil Glas sich im Kalten plötzlich um das Doppelte vergrößert.", "Weil Eis höhere Dichte hat als Wasser."],
            "Kleinere Dichte bei gleicher Masse bedeutet größeres Volumen (V = m / ρ).",
            "Wird das Volumen beim Gefrieren von Wasser größer oder kleiner?",
          ),
          cc(
            "Welche Auswirkung hat ein Tropfen Spülmittel auf Wasser mit einem schwimmenden Wasserläufer?",
            "Die amphiphilen Teilchen lagern sich an der Oberfläche ein, senken die Oberflächenspannung drastisch ab – der Wasserläufer geht unter.",
            ["Die Oberflächenspannung steigt auf das Dreifache.", "Das Wasser gefriert sofort."],
            "Tenside unterbrechen das geschlossene H‑Brückennetz an der Wasseroberfläche.",
            "Was machen amphiphile Stoffe an der Wasseroberfläche?",
          ),
        ],
      ),
      cases(
        "loesemittel-wahl",
        [
          cc(
            "Welcher Fachbegriff beschreibt einen Stoff, der sich gut in Fetten und Benzin löst, aber von Wasser abgestoßen wird?",
            "Lipophil (bzw. hydrophob)",
            ["Hydrophil", "Amphiphil"],
            "Lipophil = fettliebend, hydrophob = wasserabweisend.",
            "Was bedeuten die griechischen Wortteile „lipos“ und „phobos“?",
          ),
          cc(
            "Warum mischt sich Ethanol (CH₃–CH₂–OH) problemlos mit Wasser UND in begrenztem Maße auch mit Benzin?",
            "Ethanol ist amphiphil: Es besitzt eine polare –OH‑Gruppe (H‑Brücken zu Wasser) und einen unpolaren Ethylrest (London‑Kräfte zu Benzin).",
            ["Weil Ethanol ein Ionengitter bildet.", "Weil Benzin und Wasser sich sowieso immer direkt mischen."],
            "Ein kleiner unpolarer Rest zusammen mit –OH verbindet beide Welten.",
            "Welche zwei Molekülteile trägt Ethanol?",
          ),
        ],
        [
          cc(
            "Iod (I₂) löst sich in Wasser nur winzig (hellbraun), in Benzin aber kräftig violett. Welcher Schluss über I₂ ist richtig?",
            "I₂‑Moleküle sind unpolar und lipophil.",
            ["I₂ besteht aus geladenen Ionen.", "I₂ bildet starke Wasserstoffbrücken mit Wasser."],
            "Da sich I₂ besonders gut im unpolaren Benzin löst, muss es selbst unpolar sein.",
            "Woraus besteht ein I₂‑Molekül (ΔEN = 0)?",
          ),
          cc(
            "Auf einer Jacke ist ein Fleck aus wasserlöslichem Kirschsaft UND fettigem Salatöl. Warum schafft ein kombiniertes Reinigen (erst Wasser/Seife bzw. Ethanol) mehr als reines Wasser?",
            "Reines Wasser entfernt nur die hydrophilen Zucker/Farbstoffe; für das hydrophobe Fett braucht man einen lipophilen bzw. amphiphilen Lösevermittler.",
            ["Weil Kirschsaft nur in Benzin löslich ist.", "Weil Wasser Fett sofort spaltet."],
            "Unterschiedliche Bestandteile eines Flecks erfordern abgestimmte Lösemittel.",
            "Welche Stoffe im Fleck sind hydrophil, welche lipophil?",
          ),
        ],
      ),
    ],
  }),

  lesson(id, 10, {
    id: "salze-loesen-hydratation",
    title: "Lösen von Salzen: Hydratation und Lösungsenergie",
    subtitle: "Vorgänge auf der Teilchenebene und quantitative Energiebeteiligung beim Lösen",
    bindings: { NTG: 5 },
    profil: true,
    why: "Sofort-Kältepacks bei Sportverletzungen werden eiskalt, sobald sich ein Salzbeutel im Wasser auflöst – andere Salze erwärmen das Wasser spürbar. Die Bilanz aus Gitterenergie und Hydratationsenergie entscheidet.",
    html: "<p>Wenn ein Salz wie Kochsalz oder Calciumchlorid in Wasser fällt, greifen die polaren <strong>Wasser-Dipole</strong> an der Kristalloberfläche an. Sie umhüllen die positiven Kationen mit ihren negativen Sauerstoff-Polen (δ⁻) und die negativen Anionen mit ihren positiven Wasserstoff-Polen (δ⁺) – diesen Vorgang nennt man <strong>Hydratation</strong> (Aufbau einer <strong>Hydrathülle</strong> durch <strong>Ion-Dipol-Wechselwirkungen</strong>).</p><p>Energetisch konkurrieren dabei zwei gegenläufige Beträge:</p><ol><li><strong>Gitterenergie aufwenden (+, endotherm):</strong> Das feste Ionengitter muss aufgebrochen werden.</li><li><strong>Hydratationsenergie freisetzen (−, exotherm):</strong> Durch Bildung der Ion-Dipol-Hüllen um jedes Ion wird Energie frei.</li></ol><p>Überwiegt die Hydratationsenergie (z. B. <strong>CaCl₂</strong>: ΔE_Lösung = −81 kJ/mol), erwärmt sich die Lösung (<strong>exotherm</strong>). Überwiegt die aufzuwendende Gitterenergie (z. B. <strong>KNO₃</strong>: +35 kJ/mol oder <strong>NH₄NO₃</strong>: +26 kJ/mol), entzieht der Vorgang der Umgebung Wärme und die Lösung kühlt stark ab (<strong>endotherm</strong>) – solche Salze lösen sich trotzdem gut, weil die vorher geordneten Ionen sich frei im Wasser verteilen (Zunahme der Teilchen-Unordnung). Bei <strong>schwerlöslichen Salzen</strong> wie <strong>Bariumsulfat (BaSO₄)</strong> reicht die reine Energiebilanz allein nicht als Erklärung: Obwohl die Differenz aus Gitter- und Hydratationsenergie (+26 kJ/mol) ähnlich groß ist wie bei NH₄NO₃, binden die zweifach geladenen Ba²⁺- und SO₄²⁻-Ionen sehr feste, stark geordnete Hydrathüllen aus Wassermolekülen. Der fehlende Gewinn an Teilchen-Unordnung und die positive Lösungsenergie verhindern zusammen das Lösen.</p><p>Quantitativ berechnest du aus der übertragenen Wärme <strong>Q = −n · Eₘ</strong> (mit Stoffmenge n = m / M) und der Wärmekapazität von Wasser (c = 4,19 J/(g·K)) die Temperaturänderung: <strong>Δϑ = Q / (c · m_Lösung)</strong>.</p><div class=\"example\"><strong>Beispiel:</strong> 11,1 g CaCl₂ (M = 111 g/mol → n = 0,10 mol) lösen sich in 100 g Wasser (m_Lösung = 111,1 g): Q = +0,10 mol · 81 kJ/mol = 8100 J → Δϑ = 8100 / (4,19 · 111,1) ≈ +17,4 K Erwärmung!</div>",
    diagram: DIAGRAMS["salze-loesen-hydratation"],
    rule: "Hydratation = Ion-Dipol-Hülle um gelöste Ionen · ΔE_Lösung = Gitterenergie (+) + Hydratationsenergie (−) · Q = c · m_Lösung · Δϑ",
    terms: [
      ["Hydratation", "Umhüllung der Ionen durch H₂O‑Dipole", "Kation von δ⁻ (O), Anion von δ⁺ (H) umgeben"],
      ["Lösungsenergie", "Gitterenergie (Aufwand) vs. Hydratation (Gewinn)", "exotherm (Erwärmung) oder endotherm (Abkühlung)"],
      ["Kalorimetrie", "Q = −n · Eₘ = c · m · Δϑ", "c(H₂O) = 4,19 J/(g · K)"],
    ],
    quiz: [
      "Wie lagern sich Wasser-Moleküle beim Auflösen eines Salzes an ein positiv geladenes Calcium-Ion (Ca²⁺) an?",
      "Mit ihrem negativ polarisierten Sauerstoff-Ende (δ⁻) zum Ca²⁺‑Ion hin.",
      "Mit ihren positiv polarisierten Wasserstoff-Atomen (δ⁺) zum Ca²⁺‑Ion hin.",
      "Sie berühren nur andere Wasser-Moleküle und umgehen das Ca²⁺‑Ion völlig.",
      "Gegensätzliche Ladungen ziehen sich an: Das negative Ende δ⁻ am O‑Atom richtet sich zum positiven Kation.",
    ],
    lab: makeLab("loesungskalorimeter"),
    exercises: [
      {
        id: "loesungsenergie-quantitativ",
        make(rng, level) {
          const salt = rng.pick(SALT_SOLUTION_DATA.filter((s) => s.soluble && Math.abs(s.solutionEnergyKjPerMol) >= 20));
          const mass = rng.pick([5, 10, 15, 20]);
          const water = rng.pick([100, 150, 200]);
          const dt = round(solutionDeltaT(salt, mass, water), 1);
          const moles = mass / salt.molarMass;
          const qJ = -moles * salt.solutionEnergyKjPerMol * 1000;
          const wrongWaterOnly = round(qJ / (C_WATER_J_PER_GK * water), 1);
          if (level === 1) {
            return {
              prompt: `Du löst ${mass} g ${salt.name} (${salt.formula}, M = ${salt.molarMass.toFixed(1).replace(".", ",")} g/mol, Lösungsenergie ${salt.solutionEnergyKjPerMol > 0 ? `+${salt.solutionEnergyKjPerMol}` : String(salt.solutionEnergyKjPerMol).replace("-", "−")} kJ/mol) in ${water} g Wasser. Berechne die Temperaturänderung Δϑ der gesamten Lösung (c = 4,19 J/(g·K)).`,
              given: [
                `m(${salt.formula}) = ${mass} g · M = ${salt.molarMass.toFixed(1).replace(".", ",")} g/mol`,
                `Eₘ = ${salt.solutionEnergyKjPerMol > 0 ? `+${salt.solutionEnergyKjPerMol}` : String(salt.solutionEnergyKjPerMol).replace("-", "−")} kJ/mol`,
                `m_Lösung = ${water + mass} g`,
              ],
              formulaHint: "n = m / M · Q = −n · Eₘ · 1000 J/kJ · Δϑ = Q / (4,19 · m_Lösung)",
              fields: [
                withSlips(
                  numberField("Δϑ =", dt, "K", 1),
                  [-dt, "Prüfe das Vorzeichen: exotherm (Eₘ < 0) erwärmt (+Δϑ), endotherm (Eₘ > 0) kühlt ab (−Δϑ)!"],
                  [wrongWaterOnly, "Achte auf die Gesamtmasse der Lösung m_Lösung = m(H₂O) + m(Salz)."],
                ),
              ],
              steps: [
                `Stoffmenge n = ${mass} / ${salt.molarMass.toFixed(1).replace(".", ",")} = ${moles.toFixed(3).replace(".", ",")} mol.`,
                `Abgegebene/aufgenommene Wärme Q = ${signed(Math.round(qJ))} J; m_Lösung = ${water + mass} g.`,
                `<strong>${dt > 0 ? `+${dt.toFixed(1).replace(".", ",")}` : dt.toFixed(1).replace(".", ",").replace("-", "−")} K</strong>`,
              ],
            };
          }
          return {
            prompt: `Für ein ${salt.solutionEnergyKjPerMol < 0 ? "Wärmepad" : "Kältepack"} lösen sich ${mass} g ${salt.name} (M = ${salt.molarMass.toFixed(1).replace(".", ",")} g/mol, Eₘ = ${salt.solutionEnergyKjPerMol > 0 ? `+${salt.solutionEnergyKjPerMol}` : String(salt.solutionEnergyKjPerMol).replace("-", "−")} kJ/mol) vollständig in ${water} g Wasser. Berechne die Temperaturänderung Δϑ (mit Vorzeichen, c = 4,19 J/(g·K), Gesamtmasse der Lösung verwenden).`,
            given: [],
            fields: [
              withSlips(
                numberField("Δϑ =", dt, "K", 1),
                [-dt, "Vorzeichen prüfen: Erwärmung ergibt positives Δϑ, Abkühlung negatives Δϑ!"],
              ),
            ],
            steps: [
              `n = ${mass} / ${salt.molarMass.toFixed(1).replace(".", ",")} ≈ ${moles.toFixed(3).replace(".", ",")} mol → Q ≈ ${signed(Math.round(qJ))} J.`,
              `Δϑ = Q / (4,19 · ${water + mass})`,
              `<strong>${dt > 0 ? `+${dt.toFixed(1).replace(".", ",")}` : dt.toFixed(1).replace(".", ",").replace("-", "−")} K</strong>`,
            ],
          };
        },
      },
      cases(
        "hydratation-deuten",
        [
          cc(
            "Warum erwärmt sich Wasser beim Auflösen von Calciumchlorid (CaCl₂)?",
            "Die bei der Hydratation von Ca²⁺ und Cl⁻ freiwerdende Energie übertrifft die zum Aufbrechen des Gitters nötige Gitterenergie.",
            ["Weil die Gitterenergie größer ist als die Hydratation.", "Weil CaCl₂ dabei metallisch wird."],
            "Hydratationsenergie < 0 (freigesetzt) dominiert über Gitterenergie > 0 (Aufwand).",
            "Welche der beiden Teilenergien muss betragsmäßig größer sein für ein exothermes Lösen?",
          ),
          cc(
            "Warum ist Bariumsulfat (BaSO₄, ΔE_Lösung ≈ +26 kJ/mol) schwerlöslich, obwohl Ammoniumnitrat (ebenfalls +26 kJ/mol) sich gut löst?",
            "Die endotherme Bilanz wird nicht durch einen Unordnungsgewinn ausgeglichen, weil die zweifach geladenen Ba²⁺- und SO₄²⁻-Ionen Wassermoleküle in dichten Hydrathüllen stark ordnen.",
            ["Weil BaSO₄ aus unpolaren Alkanmolekülen besteht.", "Weil BaSO₄ bei 20 °C gasförmig ist."],
            "Schwerlöslichkeit folgt nicht allein aus +26 kJ/mol Energiedifferenz: Bei zweifach geladenen Ionen verhindern die endotherme Bilanz und die stark geordneten Hydrathüllen (fehlende Entropiezunahme) zusammen das Lösen.",
            "Vergleiche die Ordnung der Hydrathüllen bei einfach geladenen Ionen (NH₄⁺/NO₃⁻) und zweifach geladenen Ionen (Ba²⁺/SO₄²⁻)!",
          ),
        ],
        [
          cc(
            "Wenn sich Ammoniumnitrat (NH₄NO₃) endotherm löst und die Lösung kalt wird – warum läuft der Lösevorgang trotzdem freiwillig ab?",
            "Durch die Verteilung vieler zuvor starr geordneter Ionen im gesamten Wasser steigt die Unordnung (Durchmischungsbestreben der Teilchen).",
            ["Weil gar keine Gitterenergie aufgewendet werden muss.", "Weil Ammoniumnitrat mit Glas reagiert."],
            "Die Natur strebt nicht nur zu geringerer Energie, sondern auch zu stärkerer Teilchenverteilung (Entropiezunahme).",
            "Vergleiche die Ordnung der Ionen im Kristall mit der frei beweglichen Lösung!",
          ),
          cc(
            "Welche Beobachtung beweist dir bei einem weißen Pulver sofort, dass der Lösevorgang insgesamt endotherm verläuft?",
            "Die Temperatur des Wassers sinkt messbar unter die Ausgangstemperatur.",
            ["Das Thermometer steigt um 10 K.", "Es entsteht eine gelbe Flamme."],
            "Für das Aufbrechen des Gitters wird dem Lösungsmittel Wasser Wärme entzogen → Δϑ < 0.",
            "Woher nimmt ein endothermer Lösevorgang die fehlende Energie?",
          ),
        ],
      ),
    ],
  }),
];

export const STAGE_WECHSELWIRKUNGEN: Stage = {
  id,
  stageNumber: 5,
  title: "Wechselwirkungskonzept: Anziehung zwischen Teilchen",
  subtitle: "Elektronegativität, Dipole, funktionelle Gruppen, zwischenmolekulare Kräfte, Wasser und Salzlösen",
  icon: "💧",
  iconSvg: ICON_SVG,
  accent: "#047857",
  badgeTitle: "Wechselwirkungs-Profi",
  lehrplanLabel: "C9 LB 5 (NTG)",
  lessons: [...LESSONS_5A, ...LESSONS_5B],
};
