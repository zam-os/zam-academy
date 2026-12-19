import { nutrition, peptide } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { fatDrawing, lockKeyDrawing } from "../lab/structures";
import { q, reactionLesson } from "./reaction-lesson";
import { LEBENSMITTEL } from "./stage-2-lebensmittel";

/**
 * Second half of LB 2: fats, proteins, solubility of nutrients, digestion,
 * enzymes and the assessment of a diet. The lessons join the same stage as
 * stage-2-lebensmittel.ts; index.ts imports this file after it, so the order
 * of the learning path follows the curriculum.
 */

const figure = (svg: string) => `<div class="lab-visual lesson-figure">${svg}</div>`;

reactionLesson(LEBENSMITTEL, {
  id: "fette-oele",
  title: "Fette und fette Öle",
  why: "Butter, Olivenöl, Leinöl und gehärtetes Fett unterscheiden sich im Bau ihrer Fettsäurereste; davon hängen Konsistenz und gesundheitlicher Wert ab.",
  explanation: [
    "Ein Fettmolekül ist ein Triester: Die drei Hydroxygruppen des Glycerins (Propan-1,2,3-triol) sind mit drei Fettsäuren verestert. Fettsäuren sind langkettige, unverzweigte Monocarbonsäuren mit meist gerader Zahl an C-Atomen, zum Beispiel 16 oder 18.",
    "Gesättigte Fettsäurereste sind gestreckt und lagern sich dicht aneinander; zwischen den langen Ketten wirken viele London-Kräfte. Fette mit vielen gesättigten Resten sind bei Raumtemperatur fest. Eine cis-Doppelbindung knickt die Kette, die Moleküle packen lockerer: Fette Öle mit vielen ungesättigten Resten sind flüssig.",
    "Fette sind der energiereichste Nährstoff (37 kJ pro Gramm) und der wichtigste Energiespeicher des Körpers; beim Abbau werden sie zuerst zu Glycerin und Fettsäuren hydrolysiert. Linolsäure (ω-6) und α-Linolensäure (ω-3) sind essenziell: Der Körper kann sie nicht selbst bilden. Bei der Fetthärtung wird an Doppelbindungen Wasserstoff addiert; bei teilweiser Härtung können trans-Fettsäuren entstehen, die als gesundheitlich ungünstig gelten.",
  ],
  figure: figure(fatDrawing(0)),
  example: "Leinöl enthält viele Reste der dreifach ungesättigten α-Linolensäure und ist flüssig; Kokosfett enthält vor allem gesättigte Reste und ist fest. Das Fettsäuremuster eines Speisefetts gibt an, welche Anteile gesättigter, einfach und mehrfach ungesättigter Fettsäuren es enthält.",
  rule: "Fett = Triester aus Glycerin und drei Fettsäuren. Gesättigt: gestreckt, dicht gepackt, fest. cis-ungesättigt: geknickt, flüssig. Essenziell: Linolsäure (ω-6) und α-Linolensäure (ω-3).",
  terms: [
    ["Fettmolekül", "Glycerin + 3 Fettsäuren → Triester + 3 H₂O", "Kondensation zu drei Estergruppen"],
    ["Ungesättigte Fettsäure", "C=C-Doppelbindung, meist cis", "Knick in der Kette, niedrigere Schmelztemperatur"],
    ["Essenzielle Fettsäuren", "Linolsäure C18:2 · α-Linolensäure C18:3", "müssen mit der Nahrung aufgenommen werden"],
  ],
  scenes: [
    ["Stearinsäure", "C18:0", "gestreckt", "fest", q("Warum ist ein Fett mit vielen Stearinsäureresten bei Raumtemperatur fest?", "Die gestreckten Ketten lagern sich dicht an, viele London-Kräfte wirken.", "Stearinsäure bildet Wasserstoffbrücken zwischen allen C-Atomen.", "Stearinsäure enthält viele Doppelbindungen.", "Dichte Packung bedeutet starke zwischenmolekulare Kräfte und hohe Schmelztemperatur.", "Wie gut passen gerade Ketten aneinander?")],
    ["Ölsäure", "C18:1 cis", "Knick", "flüssig", q("Was bewirkt die cis-Doppelbindung in der Ölsäure?", "Sie knickt die Kette, die Moleküle packen lockerer: Olivenöl ist flüssig.", "Sie macht das Molekül wasserlöslich.", "Sie erhöht die Schmelztemperatur.", "Der Knick verringert die Kontaktfläche zwischen den Ketten.", "Stell dir eine geknickte Kette in einem Stapel vor.")],
    ["Elaidinsäure", "C18:1 trans", "gestreckt", "fest", q("Warum ist Elaidinsäure trotz Doppelbindung bei 20 °C fest?", "Die trans-Doppelbindung knickt die Kette kaum; sie packt fast wie eine gesättigte.", "Sie hat mehr C-Atome als Ölsäure.", "trans-Fettsäuren bilden Ionenbindungen.", "Nur cis-Doppelbindungen erzeugen den deutlichen Knick.", "Vergleiche cis und trans an derselben Stelle.")],
  ],
  check: q("Welche Fettsäure muss der Mensch mit der Nahrung aufnehmen?", "α-Linolensäure (ω-3).", "Stearinsäure.", "Ölsäure.", "Linolsäure und α-Linolensäure kann der Körper nicht selbst bilden; sie sind essenziell.", "Welche Fettsäuren heißen essenziell?"),
  transfer: [
    q("Warum liefert 1 g Fett mehr Energie als 1 g Glucose?", "Fettsäurereste bestehen fast nur aus C–H- und C–C-Bindungen; der Kohlenstoff ist kaum oxidiert, beim Abbau wird mehr Energie frei.", "Fett ist schwerer als Glucose.", "Fett wird im Körper gar nicht abgebaut.", "Glucose enthält bereits viele C–O-Bindungen, ist also teilweise oxidiert.", "Vergleiche die Oxidationsstufen des Kohlenstoffs."),
    q("Eine Margarine wird aus Pflanzenöl durch teilweise Härtung hergestellt. Welches Problem kann dabei entstehen?", "Es können trans-Fettsäuren entstehen, die als gesundheitlich ungünstig gelten.", "Es entstehen Proteine.", "Alle Doppelbindungen werden zu cis-Doppelbindungen.", "Bei teilweiser Hydrierung lagern sich Doppelbindungen teilweise in die trans-Konfiguration um.", "Was kann mit verbleibenden Doppelbindungen passieren?"),
  ],
  lab: makeLab("fettsaeuren"),
});

reactionLesson(LEBENSMITTEL, {
  id: "aminosaeuren-proteine",
  title: "2-Aminocarbonsäuren und Proteine",
  why: "Muskeln, Haare, Hormone und Enzyme bestehen aus Proteinen; ihr Bau aus 2-Aminocarbonsäuren erklärt, warum wir Eiweiß in der Nahrung brauchen.",
  explanation: [
    "Eine L-2-Aminocarbonsäure trägt am C-Atom 2 (dem α-C-Atom) eine Aminogruppe (–NH₂), eine Carboxygruppe (–COOH), ein H-Atom und einen Rest R. Außer beim Glycin (R = H) ist dieses C-Atom ein Stereozentrum. In der Fischer-Projektion mit der Carboxygruppe oben steht die Aminogruppe der L-Form links. Proteine des Menschen enthalten 20 verschiedene, fast nur L-konfigurierte Bausteine.",
    "Die Carboxygruppe eines Bausteins reagiert mit der Aminogruppe des nächsten unter Abspaltung von Wasser zu einer Peptidbindung (Amidbindung –CO–NH–). So entstehen Dipeptide, Polypeptide und Proteine. Die Abfolge der Bausteine heißt Primärstruktur. Wasserstoffbrücken zwischen den Peptidgruppen falten die Kette, Wechselwirkungen der Reste und Disulfidbrücken zwischen zwei Cystein-Resten stabilisieren die räumliche Gestalt.",
    "Proteine sind Baustoffe (Kollagen, Keratin, Muskelproteine), Enzyme, Transportproteine (Hämoglobin) und Hormone (Insulin). Einige 2-Aminocarbonsäuren sind essenziell, zum Beispiel Leucin, Valin und Phenylalanin: Der Körper kann sie nicht selbst bilden, sie müssen mit der Nahrung aufgenommen werden. Hitze, Säuren oder Schwermetall-Ionen zerstören die Raumstruktur (Denaturierung), die Peptidbindungen bleiben dabei erhalten.",
  ],
  example: "Glycin (75,07 g/mol) und Alanin (89,09 g/mol) kondensieren zum Dipeptid Gly-Ala. Ein Wassermolekül (18,02 g/mol) wird frei: M(Gly-Ala) = 75,07 g/mol + 89,09 g/mol − 18,02 g/mol = 146,14 g/mol.",
  rule: "L-2-Aminocarbonsäure: H₂N–CHR–COOH. Peptidbindung –CO–NH– entsteht durch Kondensation. Essenzielle 2-Aminocarbonsäuren müssen mit der Nahrung aufgenommen werden.",
  terms: [
    ["L-2-Aminocarbonsäure", "H₂N–CHR–COOH, NH₂ in der Fischer-Projektion links", "Baustein der Proteine"],
    ["Peptidbindung", "–CO–NH–", "Amidbindung, Kondensation unter Abspaltung von H₂O"],
    ["Disulfidbrücke", "–S–S– zwischen zwei Cystein-Resten", "kovalente Bindung, stabilisiert die Raumstruktur"],
  ],
  scenes: [
    ["Glycin", "R = H", "kein Stereozentrum", "achiral", q("Warum ist Glycin als einzige proteinogene 2-Aminocarbonsäure nicht chiral?", "Am C-Atom 2 sitzen zwei H-Atome, es ist kein Stereozentrum.", "Glycin hat keine Carboxygruppe.", "Glycin ist ein Fett.", "Ein Stereozentrum braucht vier verschiedene Substituenten.", "Welche vier Gruppen trägt das C-Atom 2 beim Glycin?")],
    ["Dipeptid", "Gly + Ala", "Kondensation", "Gly-Ala + H₂O", q("Welche funktionellen Gruppen reagieren bei der Bildung einer Peptidbindung?", "Die Carboxygruppe des einen und die Aminogruppe des anderen Bausteins.", "Zwei Aminogruppen.", "Zwei Reste R.", "Es entsteht eine Amidbindung, Wasser wird abgespalten.", "Welche Gruppen enthalten C=O und N–H?")],
    ["Cystein", "–SH + HS–", "Oxidation", "–S–S–", q("Welche Bindung entsteht zwischen zwei Cystein-Resten?", "Eine Disulfidbrücke, eine kovalente Bindung.", "Eine Wasserstoffbrücke.", "Eine Ionenbindung.", "Zwei Thiolgruppen werden zu –S–S– oxidiert; die Brücke stabilisiert die Raumstruktur.", "Welches Element enthält der Rest des Cysteins?")],
  ],
  check: q("Was bleibt bei der Denaturierung eines Proteins durch Hitze erhalten?", "Die Peptidbindungen und damit die Abfolge der Bausteine.", "Die Raumstruktur.", "Die biologische Funktion.", "Denaturierung zerstört die Faltung, nicht die Primärstruktur.", "Welche Bindungen sind stabile kovalente Bindungen?"),
  transfer: [
    q("Warum muss eine vegane Ernährung auf die Kombination von Proteinquellen achten?", "Einzelne Pflanzenproteine enthalten manche essenzielle 2-Aminocarbonsäuren nur wenig; Kombinationen wie Getreide und Hülsenfrüchte gleichen das aus.", "Pflanzen enthalten keine Proteine.", "Der Körper bildet alle 2-Aminocarbonsäuren selbst.", "Essenzielle Bausteine müssen in ausreichender Menge mit der Nahrung kommen.", "Was bedeutet essenziell?"),
    q("Warum spaltet Magensäure allein ein Steak nicht in 2-Aminocarbonsäuren?", "Säure denaturiert die Proteine; die Peptidbindungen spalten erst Enzyme wie Pepsin und Trypsin.", "Magensäure löst Fleisch vollständig auf.", "Proteine werden im Magen zu Glucose.", "Denaturierung entfaltet; die Hydrolyse übernehmen Proteasen.", "Was macht Säure mit der Raumstruktur?"),
  ],
  lab: makeLab("peptid-baukasten"),
  practice: peptide,
});

reactionLesson(LEBENSMITTEL, {
  id: "hydrophil-lipophil-vitamine",
  title: "Hydrophil, lipophil, amphiphil: Vitamine und Mineralsalze",
  why: "Warum Möhren mit etwas Öl gesünder sind und warum zu viel Vitamin A schaden kann, folgt aus der Polarität der Moleküle.",
  explanation: [
    "Hydrophile Stoffe haben polare Gruppen oder sind Ionen; sie lösen sich gut in Wasser. Beispiele sind Zucker, Mineralsalze und Vitamin C (Ascorbinsäure) mit vielen Hydroxygruppen. Lipophile Stoffe bestehen vor allem aus unpolaren Kohlenwasserstoffteilen; sie lösen sich in Fett. Dazu gehören Fette und die Vitamine A, D, E und K. Amphiphile Stoffe wie Lecithin oder Gallensäuren haben einen polaren und einen unpolaren Teil.",
    "Wasserlösliche Vitamine gelangen mit dem Wasser durch die Darmwand ins Blut. Ein Überschuss wird über die Nieren ausgeschieden; sie werden kaum gespeichert und müssen regelmäßig aufgenommen werden. Fettlösliche Vitamine werden zusammen mit Fett aufgenommen und in Leber und Fettgewebe gespeichert. Sie bleiben lange im Körper; eine Überdosierung, etwa durch Nahrungsergänzungsmittel, ist möglich.",
    "Mikronährstoffe haben feste Aufgaben: Vitamin C braucht der Körper zum Aufbau von Kollagen; ein lang dauernder Mangel führt zu Skorbut. Eisen-Ionen sind Bestandteil des Hämoglobins und transportieren Sauerstoff; Eisenmangel führt zu Blutarmut. Für die Zubereitung folgt: Fettlösliche Vitamine brauchen etwas Fett, wasserlösliche gehen beim langen Kochen ins Kochwasser über.",
  ],
  example: "β-Carotin aus Möhren ist eine Vorstufe von Vitamin A und lipophil. Isst man geraspelte Möhren mit etwas Öl, löst es sich im Fett und wird besser aufgenommen. Brokkoli dagegen dämpft man kurz, damit möglichst wenig Vitamin C ins Kochwasser übergeht.",
  rule: "Hydrophil: wasserlöslich (Vitamin C, Mineralsalze), kaum gespeichert. Lipophil: fettlöslich (Vitamine A, D, E, K), gespeichert in Leber und Fettgewebe. Amphiphil: polarer und unpolarer Teil (Lecithin, Gallensäuren).",
  terms: [
    ["Hydrophil", "polare Gruppen oder Ionen", "Vitamin C, B-Vitamine, Mineralsalze"],
    ["Lipophil", "große unpolare Molekülteile", "Fette, Vitamine A, D, E, K"],
    ["Amphiphil", "polarer Kopf + unpolarer Schwanz", "Lecithin, Gallensäuren, Emulgatoren"],
  ],
  scenes: [
    ["Vitamin C", "viele OH-Gruppen", "hydrophil", "Ausscheidung über die Niere", q("Warum muss Vitamin C regelmäßig aufgenommen werden?", "Es ist wasserlöslich, ein Überschuss wird ausgeschieden und kaum gespeichert.", "Es wird im Fettgewebe gespeichert.", "Der Körper bildet es aus Fett.", "Hydrophile Vitamine verweilen nur kurz im Körper.", "Wohin gelangt ein wasserlöslicher Überschuss?")],
    ["Vitamin A", "lange C-Kette", "lipophil", "Speicher in der Leber", q("Warum kann Vitamin A überdosiert werden, Vitamin C kaum?", "Vitamin A ist fettlöslich und wird in der Leber gespeichert.", "Vitamin A ist ein Mineralsalz.", "Vitamin C wird nie ausgeschieden.", "Lipophile Vitamine reichern sich an.", "Wo bleibt ein fettlösliches Vitamin?")],
    ["Lecithin", "polarer Kopf + Fettsäurereste", "amphiphil", "Emulgator", q("Warum kann Lecithin Öl und Wasser in Mayonnaise vermischen?", "Es ist amphiphil: Der unpolare Teil löst sich im Öl, der polare Teil im Wasser.", "Es ist rein hydrophil.", "Es reagiert mit Öl zu Wasser.", "Amphiphile Moleküle sitzen an der Grenzfläche und stabilisieren Tröpfchen.", "Wie viele Teile hat das Molekül?")],
  ],
  check: q("Welche Zubereitung von Möhren nutzt das β-Carotin am besten?", "Mit etwas Öl, weil β-Carotin lipophil ist.", "Lange in viel Wasser kochen und das Wasser wegschütten.", "Ohne jedes Fett, weil Fett das Vitamin zerstört.", "Ein lipophiler Stoff löst sich im Fett und wird mit ihm aufgenommen.", "Ist β-Carotin hydrophil oder lipophil?"),
  transfer: [
    q("Warum verliert Gemüse beim langen Kochen Vitamin C, aber kaum Vitamin E?", "Vitamin C ist hydrophil und geht ins Kochwasser über; Vitamin E ist lipophil.", "Vitamin E ist hitzeempfindlicher.", "Vitamin C ist fettlöslich.", "Was sich in Wasser löst, wird mit dem Kochwasser weggeschüttet.", "Welches Vitamin löst sich in Wasser?"),
    q("Ein Jugendlicher nimmt hoch dosierte Vitamin-D-Kapseln über Monate ein. Warum ist das bedenklicher als ein Glas Orangensaft zu viel?", "Vitamin D ist fettlöslich und wird gespeichert; es kann sich anreichern.", "Orangensaft enthält mehr Vitamin D.", "Vitamin D ist wasserlöslich.", "Fettlösliche Vitamine bleiben lange im Körper.", "Welche Vitamine sind fettlöslich?"),
  ],
});

reactionLesson(LEBENSMITTEL, {
  id: "verdauungssaefte",
  title: "Verdauungssäfte aus chemischer Sicht",
  why: "Von der Mundhöhle bis zum Dünndarm wirken unterschiedliche Säfte; jeder hat eine chemische Aufgabe.",
  explanation: [
    "Verdauung ist vor allem enzymatische Hydrolyse: Große Moleküle werden unter Aufnahme von Wasser in kleine, resorbierbare Bausteine gespalten. Stärke wird zu Glucose, Proteine zu 2-Aminocarbonsäuren, Fette zu Glycerin und Fettsäuren. Erst diese Bausteine gelangen durch die Darmwand ins Blut oder in die Lymphe.",
    "Speichel enthält Amylase, die mit der Stärkespaltung beginnt. Magensaft enthält Salzsäure (pH 1 bis 2): Sie tötet Keime, denaturiert Proteine und vergrößert so die Angriffsfläche für das Enzym Pepsin. Im Dünndarm neutralisieren Hydrogencarbonat-Ionen aus der Bauchspeicheldrüse den sauren Speisebrei; der Bauchspeichel liefert Amylase, Lipase und Proteasen wie Trypsin.",
    "Die Gallenflüssigkeit enthält keine Enzyme, aber amphiphile Gallensäuren. Sie emulgieren Fett zu feinen Tröpfchen. Damit wird die Oberfläche viel größer, und die wasserlösliche Lipase kann an der Grenzfläche angreifen. Denaturierung im Magen und Emulgierung durch Galle folgen demselben Prinzip: der Oberflächenvergrößerung.",
  ],
  example: "Ein Käsebrot: Im Mund beginnt die Amylase des Speichels mit der Stärke; im Magen denaturiert die Salzsäure das Milcheiweiß und Pepsin spaltet es an; im Dünndarm emulgiert die Galle das Milchfett, Lipase spaltet es in Glycerin und Fettsäuren, Trypsin und Amylase setzen die Spaltung von Protein und Stärke fort.",
  rule: "Verdauung = enzymatische Hydrolyse. Speichel: Amylase. Magen: HCl denaturiert, Pepsin. Bauchspeichel: HCO₃⁻, Amylase, Lipase, Trypsin. Galle: Emulgierung, Oberflächenvergrößerung.",
  terms: [
    ["Enzymatische Hydrolyse", "Makromolekül + H₂O → Bausteine", "durch Verdauungsenzyme"],
    ["Magensäure", "HCl, pH 1 bis 2", "denaturiert Proteine, tötet Keime"],
    ["Gallensäuren", "amphiphil", "emulgieren Fett, vergrößern die Oberfläche"],
  ],
  scenes: [
    ["Mund", "Stärke + Speichel", "Amylase", "Maltose", q("Warum schmeckt Brot nach langem Kauen süßlich?", "Amylase im Speichel spaltet Stärke zu Maltose.", "Speichel enthält Zucker.", "Brot wird im Mund zu Fett.", "Die Hydrolyse der Stärke beginnt schon im Mund.", "Welches Enzym enthält der Speichel?")],
    ["Magen", "Protein + HCl", "Denaturierung", "Pepsin greift an", q("Welche Rolle spielt die Salzsäure bei der Eiweißverdauung?", "Sie denaturiert die Proteine und vergrößert die Angriffsfläche für Pepsin.", "Sie spaltet alle Peptidbindungen selbst.", "Sie verwandelt Proteine in Fette.", "Entfaltete Ketten sind für Proteasen besser zugänglich.", "Was macht Säure mit der Raumstruktur?")],
    ["Dünndarm", "Fett + Galle", "Emulgierung", "Lipase greift an", q("Warum ist die Galle für die Fettverdauung wichtig, obwohl sie kein Enzym enthält?", "Gallensäuren emulgieren Fett zu kleinen Tröpfchen; die Lipase findet eine viel größere Oberfläche.", "Die Galle spaltet Fett selbst in Glycerin.", "Die Galle macht Fett wasserlöslich, indem sie es oxidiert.", "Emulgierung vergrößert die Grenzfläche zwischen Fett und Wasser.", "Wo greift die wasserlösliche Lipase an?")],
  ],
  check: q("Warum müssen Hydrogencarbonat-Ionen den Speisebrei im Dünndarm neutralisieren?", "Die Enzyme des Bauchspeichels arbeiten im schwach basischen Bereich, nicht bei pH 1 bis 2.", "Hydrogencarbonat spaltet Fette.", "Damit der Magen weiter Säure bilden kann.", "Jedes Enzym hat einen pH-Bereich, in dem es am besten arbeitet.", "Bei welchem pH arbeiten Trypsin und Lipase?"),
  transfer: [
    q("Nach einer Entfernung der Gallenblase vertragen manche Menschen sehr fette Mahlzeiten schlechter. Erkläre.", "Bei großen Fettmengen steht weniger Galle auf einmal zur Emulgierung bereit; die Fettverdauung wird langsamer.", "Ohne Gallenblase gibt es kein Pepsin.", "Fett wird dann im Mund verdaut.", "Die Leber bildet weiter Galle, aber der Speicher für große Mengen fehlt.", "Welche Aufgabe hat die gespeicherte Galle?"),
    q("Warum wird Stärke nicht im Magen weiter gespalten, obwohl sie dort lange bleibt?", "Die Speichel-Amylase wird bei pH 1 bis 2 inaktiv.", "Im Magen gibt es keine Stärke.", "Magensäure verwandelt Stärke in Protein.", "Starke Säure denaturiert auch das Enzym Amylase.", "Was macht die Magensäure mit Proteinen, also auch mit Enzymen?"),
  ],
});

reactionLesson(LEBENSMITTEL, {
  id: "enzyme-hemmung",
  title: "Enzyme und ihre Hemmung",
  why: "Enzyme beschleunigen die Verdauung um ein Vielfaches; Hemmstoffe können sie bremsen, gewollt als Arzneistoff oder ungewollt als Gift.",
  explanation: [
    "Enzyme sind Proteine, die als Biokatalysatoren wirken: Sie senken die Aktivierungsenergie einer Reaktion und gehen unverändert aus ihr hervor. Das Substrat bindet im aktiven Zentrum, einer Tasche mit passender Form und passenden Wechselwirkungen. Nach dem Schlüssel-Schloss-Prinzip passt nur ein bestimmtes Substrat (Substratspezifität), und das Enzym katalysiert nur eine bestimmte Reaktion (Wirkungsspezifität).",
    "Mit steigender Substratkonzentration steigt die Reaktionsgeschwindigkeit, bis alle aktiven Zentren besetzt sind; dann ist die Höchstgeschwindigkeit erreicht. Hitze und extreme pH-Werte denaturieren das Enzym und zerstören das aktive Zentrum.",
    "Bei der reversiblen Hemmung bindet ein Hemmstoff nur vorübergehend. Ein kompetitiver Hemmstoff ähnelt dem Substrat und besetzt das aktive Zentrum; viel Substrat verdrängt ihn wieder. Ein nicht-kompetitiver Hemmstoff bindet an einer anderen Stelle des Enzyms (allosterisch) und verformt das aktive Zentrum; mehr Substrat hilft dann nicht, die Höchstgeschwindigkeit sinkt.",
  ],
  figure: figure(lockKeyDrawing(0)),
  example: "Lactase spaltet nur Lactose, nicht Saccharose (Substratspezifität), und zwar nur durch Hydrolyse der β-1,4-glykosidischen Bindung (Wirkungsspezifität). Galactose, ein Produkt der Spaltung, ähnelt dem Substrat und kann die Lactase kompetitiv hemmen.",
  rule: "Enzym + Substrat ⇌ Enzym-Substrat-Komplex → Enzym + Produkte. Kompetitive Hemmung: Hemmstoff im aktiven Zentrum, durch viel Substrat überwindbar. Nicht-kompetitive Hemmung: Bindung an anderer Stelle, Höchstgeschwindigkeit sinkt.",
  terms: [
    ["Schlüssel-Schloss-Prinzip", "Substrat passt ins aktive Zentrum", "Substrat- und Wirkungsspezifität"],
    ["Kompetitive Hemmung", "Hemmstoff konkurriert ums aktive Zentrum", "durch viel Substrat überwindbar"],
    ["Nicht-kompetitive Hemmung", "Hemmstoff bindet an anderer Stelle", "Höchstgeschwindigkeit sinkt"],
  ],
  scenes: [
    ["Ohne Hemmstoff", "viel Substrat", "alle Zentren besetzt", "Höchstgeschwindigkeit", q("Warum steigt die Geschwindigkeit bei sehr viel Substrat nicht weiter?", "Alle aktiven Zentren sind besetzt; die Enzyme arbeiten an der Grenze.", "Das Substrat hemmt das Enzym.", "Das Enzym wird verbraucht.", "Die Zahl der Enzymmoleküle begrenzt die Geschwindigkeit.", "Wie viele Zentren sind noch frei?")],
    ["Kompetitiv", "Hemmstoff ähnelt dem Substrat", "besetzt das Zentrum", "durch Substrat verdrängbar", q("Woran erkennst du eine kompetitive Hemmung im Experiment?", "Mit sehr viel Substrat wird fast wieder die Höchstgeschwindigkeit erreicht.", "Die Geschwindigkeit sinkt auch bei viel Substrat dauerhaft.", "Das Enzym wird zerstört.", "Substrat und Hemmstoff konkurrieren um denselben Platz.", "Was passiert, wenn das Substrat den Hemmstoff übertrifft?")],
    ["Nicht-kompetitiv", "Hemmstoff an anderer Stelle", "Zentrum verformt", "niedrigere Höchstgeschwindigkeit", q("Warum hilft bei nicht-kompetitiver Hemmung mehr Substrat nicht?", "Der Hemmstoff bindet nicht im aktiven Zentrum, sondern verformt es von außen.", "Das Substrat bindet an den Hemmstoff.", "Mehr Substrat denaturiert das Enzym.", "Gehemmte Enzyme bleiben unbrauchbar, egal wie viel Substrat da ist.", "Wo sitzt der Hemmstoff?")],
  ],
  check: q("Was bedeutet Substratspezifität?", "Ein Enzym setzt nur ein bestimmtes Substrat oder wenige ähnliche Substrate um.", "Ein Enzym katalysiert jede Reaktion.", "Das Substrat bestimmt die Temperatur.", "Form und Wechselwirkungen des aktiven Zentrums passen nur zu bestimmten Molekülen.", "Denk an Schlüssel und Schloss."),
  transfer: [
    q("Ein Arzneistoff ähnelt dem Substrat eines Enzyms. Welche Hemmung ist zu erwarten?", "Eine kompetitive Hemmung im aktiven Zentrum.", "Eine Denaturierung.", "Keine Wirkung, weil Ähnlichkeit keine Rolle spielt.", "Substratähnliche Moleküle passen ins aktive Zentrum.", "Wo bindet ein substratähnlicher Stoff?"),
    q("Warum verdaut Pepsin im Magen Proteine, aber nicht im Dünndarm?", "Pepsin arbeitet im stark sauren Bereich; im neutralen Dünndarm ist es kaum aktiv.", "Im Dünndarm gibt es keine Proteine.", "Pepsin wird im Dünndarm zu Stärke.", "Enzyme haben ein pH-Optimum; außerhalb sinkt ihre Aktivität.", "Bei welchem pH arbeitet Pepsin?"),
    q("Du erhöhst die Substratkonzentration stark. Was erwartest du bei kompetitiver, was bei nicht-kompetitiver Hemmung?", "Kompetitiv: Die Geschwindigkeit nähert sich wieder der Höchstgeschwindigkeit. Nicht-kompetitiv: Sie bleibt darunter.", "In beiden Fällen wird die Höchstgeschwindigkeit wieder erreicht.", "In beiden Fällen sinkt die Geschwindigkeit auf null.", "Viel Substrat verdrängt nur einen Hemmstoff, der im aktiven Zentrum bindet.", "Wo bindet der Hemmstoff jeweils?"),
  ],
  lab: makeLab("enzymhemmung"),
});

reactionLesson(LEBENSMITTEL, {
  id: "verdauung-individuell",
  title: "Individuelle Unterschiede bei der Verdauung",
  why: "Manche vertragen keine Milch, andere keine Äpfel in Mengen; die Ursachen liegen in Enzymen, Transportern und dem Darmmikrobiom.",
  explanation: [
    "Bei Lactoseintoleranz bildet der Dünndarm zu wenig Lactase. Lactose gelangt ungespalten in den Dickdarm; Bakterien vergären sie zu Gasen und kurzkettigen Säuren. Es kommt zu Blähungen, Bauchschmerzen und Durchfall. Bei vielen Menschen nimmt die Lactasebildung nach dem Säuglingsalter genetisch bedingt ab; andere tragen eine Genvariante, die Lactase lebenslang bildet (Lactasepersistenz). Ein Lactasemangel kann auch erworben sein, zum Beispiel vorübergehend nach einer Darmentzündung.",
    "Bei der Fructose-Malabsorption arbeitet das Transportprotein, das Fructose durch die Darmwand schleust, nur eingeschränkt. Auch hier gelangt der Zucker in den Dickdarm und wird dort von Bakterien vergoren. Nicht die Spaltung, sondern die Resorption ist gestört.",
    "Das Darmmikrobiom, die Gemeinschaft der Bakterien im Dickdarm, baut Ballaststoffe ab, die unsere Enzyme nicht spalten, und bildet daraus unter anderem kurzkettige Fettsäuren. Seine Zusammensetzung unterscheidet sich von Mensch zu Mensch und ändert sich mit der Ernährung oder nach einer Antibiotika-Behandlung.",
  ],
  example: "Zwei Freunde trinken je ein Glas Milch. Der eine bildet genug Lactase und hat keine Beschwerden; beim anderen gelangt Lactose in den Dickdarm, er bekommt Blähungen. Laktosefreie Milch enthält schon gespaltene Lactose (Glucose und Galactose) und wird von beiden vertragen.",
  rule: "Unverträglichkeit: Ein Enzym (Lactase) oder ein Transporter (Fructose) fehlt oder arbeitet schwach; ungespaltene oder nicht resorbierte Zucker werden im Dickdarm vergoren. Ursachen genetisch bedingt oder erworben.",
  terms: [
    ["Lactoseintoleranz", "zu wenig Lactase", "genetisch bedingt oder erworben"],
    ["Fructose-Malabsorption", "Transporter in der Darmwand eingeschränkt", "Resorption gestört"],
    ["Darmmikrobiom", "Bakterien im Dickdarm", "bauen Ballaststoffe ab"],
  ],
  scenes: [
    ["Lactasepersistenz", "Genvariante", "Lactase lebenslang", "Milch verträglich", q("Warum vertragen manche Erwachsene Milch gut, andere nicht?", "Eine Genvariante lässt bei manchen die Lactasebildung lebenslang bestehen.", "Milch enthält bei manchen Menschen keine Lactose.", "Lactose wird im Magen von Säure gespalten.", "Ob Lactase gebildet wird, ist genetisch bedingt.", "Welches Enzym spaltet Lactose?")],
    ["Darminfekt", "entzündete Schleimhaut", "weniger Lactase", "vorübergehend unverträglich", q("Ein Mädchen verträgt nach einer Darmentzündung für einige Wochen keine Milch. Welche Art von Ursache liegt vor?", "Eine erworbene: Die geschädigte Schleimhaut bildet vorübergehend zu wenig Lactase.", "Eine genetische, die sich plötzlich ändert.", "Eine Allergie gegen Glucose.", "Erworbene Unterschiede entstehen durch Krankheit oder Umwelt.", "Hat sich ihr Erbgut geändert?")],
    ["Fructose", "Apfelsaft", "Transporter schwach", "Vergärung im Dickdarm", q("Was ist bei der Fructose-Malabsorption gestört?", "Die Aufnahme der Fructose durch die Darmwand.", "Die Spaltung der Fructose durch Lactase.", "Die Bildung von Magensäure.", "Fructose ist schon ein Monosaccharid; das Problem liegt beim Transport.", "Muss Fructose noch gespalten werden?")],
  ],
  check: q("Warum führt unverdaute Lactose zu Blähungen?", "Bakterien im Dickdarm vergären sie unter Bildung von Gasen.", "Lactose zerfällt im Magen zu Kohlenstoffdioxid.", "Lactose ist ein Fett.", "Was der Dünndarm nicht aufnimmt, wird im Dickdarm mikrobiell abgebaut.", "Wer lebt im Dickdarm?"),
  transfer: [
    q("Warum vertragen viele Menschen mit Lactoseintoleranz Hartkäse, aber keine Milch?", "Im Hartkäse ist bei der Reifung fast alle Lactose abgebaut.", "Hartkäse enthält mehr Lactase-Hemmstoffe.", "Hartkäse besteht nur aus Stärke.", "Bakterien bauen bei der Reifung die Lactose ab.", "Was passiert mit der Lactose bei der Käsereifung?"),
    q("Warum können Ballaststoffe bei verschiedenen Menschen unterschiedlich starke Blähungen verursachen?", "Die Zusammensetzung des Darmmikrobioms ist individuell verschieden.", "Ballaststoffe werden bei manchen im Magen verdaut.", "Ballaststoffe enthalten Lactose.", "Verschiedene Bakterien bauen Ballaststoffe unterschiedlich ab.", "Wer baut Ballaststoffe ab?"),
  ],
});

reactionLesson(LEBENSMITTEL, {
  id: "ernaehrung-bewerten",
  title: "Ernährung bewerten: ausgewogen und nachhaltig",
  why: "Mit Nährwerttabellen, Energiebilanz und ökologischem Fußabdruck vergleichst du Ernährungsweisen sachlich, statt einem Trend zu folgen.",
  explanation: [
    "Eine ausgeglichene Energiebilanz liegt vor, wenn die aufgenommene Energie dem Verbrauch entspricht. Aus der Nährwerttabelle berechnest du die Energie: 17 kJ pro Gramm Kohlenhydrate oder Protein, 37 kJ pro Gramm Fett. Der Massenanteil eines Nährstoffs ist nicht sein Energieanteil: Fett liefert pro Gramm mehr als doppelt so viel Energie. Die Energiedichte (kJ pro Gramm Lebensmittel) ist bei wasser- und ballaststoffreichen Lebensmitteln niedrig.",
    "Ausgewogen ist eine Ernährung, die alle essenziellen Bestandteile liefert: Wasser, essenzielle Fettsäuren und 2-Aminocarbonsäuren, Vitamine, Mineralsalze und Ballaststoffe. Mit einer Tabellenkalkulation lassen sich Tagespläne schnell durchrechnen und vergleichen.",
    "Nachhaltigkeit bewertest du zum Beispiel mit dem ökologischen Fußabdruck oder den Treibhausgas-Emissionen pro Kilogramm Lebensmittel; tierische Lebensmittel wie Rindfleisch verursachen meist ein Vielfaches der Emissionen von Hülsenfrüchten. Aktuelle Zahlen recherchierst du bei einer amtlichen oder wissenschaftlichen Quelle. Bewerte Ernährungstrends und tradiertes Wissen daran, was wissenschaftlich belegt ist.",
  ],
  example: "100 g Haferflocken enthalten etwa 59 g Kohlenhydrate, 7 g Fett und 13 g Protein. E = 17 kJ/g · 59 g + 37 kJ/g · 7 g + 17 kJ/g · 13 g = 1003 kJ + 259 kJ + 221 kJ = 1483 kJ. Der Massenanteil des Fetts beträgt 7 %, sein Energieanteil 259 kJ ÷ 1483 kJ ≈ 17 %.",
  rule: "E = 17 kJ/g · m(KH) + 37 kJ/g · m(Fett) + 17 kJ/g · m(Protein). Energieanteil ≠ Massenanteil. Bewerten nach Ausgewogenheit (Energiebilanz, essenzielle Bestandteile) und Nachhaltigkeit (Fußabdruck).",
  terms: [
    ["Energiebilanz", "Zufuhr − Verbrauch", "ausgeglichen: Körpermasse bleibt gleich"],
    ["Energiedichte", "kJ pro Gramm Lebensmittel", "niedrig bei viel Wasser und Ballaststoffen"],
    ["Ökologischer Fußabdruck", "Fläche bzw. Emissionen pro Produkt", "Maß für Nachhaltigkeit"],
  ],
  scenes: [
    ["Energieanteil", "10 g Fett in 100 g", "× 37 kJ/g", "370 kJ", q("Ein Joghurt enthält 10 % Fett. Warum stammt mehr als 10 % seiner Energie aus Fett?", "Fett liefert pro Gramm mehr als doppelt so viel Energie wie Kohlenhydrate oder Protein.", "Fett enthält Wasser.", "Der Energieanteil ist immer gleich dem Massenanteil.", "Energieanteil = Energie aus Fett ÷ Gesamtenergie.", "Vergleiche 37 kJ/g mit 17 kJ/g.")],
    ["Energiedichte", "Gurke: viel Wasser", "wenig kJ pro g", "sättigt mit wenig Energie", q("Warum hat Gemüse eine niedrige Energiedichte?", "Es besteht überwiegend aus Wasser und enthält Ballaststoffe.", "Es enthält viel Fett.", "Gemüse liefert gar keine Energie.", "Wasser liefert keine Energie, nimmt aber Masse und Volumen ein.", "Woraus besteht eine Gurke vor allem?")],
    ["Fußabdruck", "Rindfleisch ↔ Linsen", "Emissionen pro kg", "Linsen viel geringer", q("Warum ist der Treibhausgas-Fußabdruck von Rindfleisch meist viel höher als der von Linsen?", "Für Fleisch müssen Tiere über lange Zeit gefüttert werden; Rinder bilden zudem Methan.", "Linsen werden nie transportiert.", "Rindfleisch enthält mehr Kohlenstoffdioxid.", "Über das Futter geht viel Energie verloren, und Methan ist ein starkes Treibhausgas.", "Was frisst ein Rind, bevor es Fleisch liefert?")],
  ],
  check: q("Ein Ernährungstrend verspricht, „Entgiftungssäfte“ reinigten den Körper. Wie gehst du fachlich vor?", "Ich prüfe, ob wissenschaftliche Studien die Wirkung belegen, und vergleiche mit dem bekannten Stoffwechsel.", "Ich glaube es, weil viele es teilen.", "Ich lehne jeden Saft ab.", "Bewertung heißt: Behauptungen an Belegen messen.", "Welche Quelle gilt als belastbar?"),
  transfer: [
    q("Zwei Tagespläne liefern beide 9000 kJ. Woran erkennst du, welcher ausgewogener ist?", "Am Anteil der Nährstoffe und daran, ob alle essenziellen Bestandteile in ausreichender Menge enthalten sind.", "An der Farbe der Lebensmittel.", "Gleiche Energie bedeutet gleiche Qualität.", "Energie allein sagt nichts über Vitamine, Ballaststoffe oder essenzielle Bausteine.", "Was braucht der Körper außer Energie?"),
    q("Warum ist Wasser ein essenzieller Nahrungsbestandteil, obwohl es keine Energie liefert?", "Der Körper verliert ständig Wasser und kann es nicht in ausreichender Menge selbst bilden.", "Wasser liefert 17 kJ pro Gramm.", "Wasser ist ein Vitamin.", "Essenziell heißt: muss zugeführt werden.", "Was bedeutet essenziell?"),
  ],
  lab: makeLab("energiebilanz"),
  practice: nutrition,
});
