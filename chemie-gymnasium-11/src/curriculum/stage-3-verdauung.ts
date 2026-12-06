import { antacid, gastricPh } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const VERDAUUNG = reactionStage(
  "verdauung",
  3,
  "Arzneimittel im Verdauungssystem",
  "Magensäure, Protonenpumpen-Hemmer, Antazida und Verdauungshilfsmittel",
  "#047857",
  "💊",
  "C11 LB 3.1 (NTG): Arzneimittel im Verdauungssystem",
  3,
  "Magenexperte",
);

reactionLesson(VERDAUUNG, {
  id: "magensaeure-ppi",
  title: "Magensäure und Protonenpumpen-Hemmer",
  why: "Sodbrennen ist häufig; wer weiß, wie der Magen Säure bildet, versteht, wie Protonenpumpen-Hemmer wirken und wo ihre Grenzen liegen.",
  explanation: [
    "Die Belegzellen der Magenschleimhaut pumpen Protonen gegen ein großes Konzentrationsgefälle in den Magen. Dieses Transportprotein, die Protonenpumpe (H⁺/K⁺-ATPase), tauscht unter Verbrauch von ATP Wasserstoff-Ionen gegen Kalium-Ionen aus. Chlorid-Ionen folgen nach: Im Magen entsteht Salzsäure mit einem pH-Wert von etwa 1 bis 2. Eine Schleimschicht mit Hydrogencarbonat-Ionen schützt die Magenwand.",
    "Bei Sodbrennen fließt saurer Mageninhalt in die Speiseröhre zurück, deren Schleimhaut nicht geschützt ist. Ursachen sind zum Beispiel ein schwacher Schließmuskel am Mageneingang, große und fettreiche Mahlzeiten, Alkohol, Nikotin, Stress oder Liegen direkt nach dem Essen.",
    "Protonenpumpen-Hemmer wie Omeprazol oder Pantoprazol werden in den Belegzellen aktiviert und binden fest an die Protonenpumpe. Es werden weniger Protonen in den Magen gepumpt, der pH-Wert steigt. Die volle Wirkung setzt erst nach Stunden bis Tagen ein, hält dann aber lange an. Bei Daueranwendung kann die Aufnahme einiger Mikronährstoffe sinken; nach dem Absetzen bildet der Magen vorübergehend oft mehr Säure.",
  ],
  example: "Magensaft mit c(H₃O⁺) = 0,1 mol/L = 10⁻¹ mol/L hat pH 1. Sinkt die Konzentration durch einen Protonenpumpen-Hemmer auf ein Hundertstel, 10⁻³ mol/L, steigt der pH-Wert um 2 auf pH 3.",
  rule: "Protonenpumpe (H⁺/K⁺-ATPase) der Belegzellen → HCl, pH 1 bis 2. Protonenpumpen-Hemmer blockieren die Pumpe: weniger H₃O⁺, höherer pH. Wirkung langsam, aber lang anhaltend.",
  terms: [
    ["Protonenpumpe", "H⁺/K⁺-ATPase", "pumpt H⁺ unter ATP-Verbrauch in den Magen"],
    ["pH-Wert", "pH = −lg c(H₃O⁺)", "Faktor 10 weniger H₃O⁺ → pH + 1"],
    ["Protonenpumpen-Hemmer", "z. B. Omeprazol, Pantoprazol", "hemmen die Säurebildung an der Quelle"],
  ],
  scenes: [
    ["Belegzelle", "ATP", "Protonenpumpe", "H⁺ in den Magen", q("Warum braucht die Protonenpumpe Energie in Form von ATP?", "Sie pumpt Protonen gegen ein sehr großes Konzentrationsgefälle.", "Protonen sind zu groß für die Membran.", "ATP ist selbst eine Säure, die in den Magen gelangt.", "Transport gegen das Gefälle ist aktiver Transport.", "In welche Richtung ist die H⁺-Konzentration höher?")],
    ["Sodbrennen", "Magensaft", "Rückfluss", "Speiseröhre gereizt", q("Warum schmerzt Magensäure in der Speiseröhre, aber nicht im Magen?", "Der Magen ist durch Schleim und Hydrogencarbonat geschützt, die Speiseröhre nicht.", "In der Speiseröhre ist die Säure konzentrierter.", "Magensäure ist im Magen neutral.", "Nur die Magenwand trägt eine Schutzschicht.", "Was schützt die Magenwand?")],
    ["Hemmer", "Protonenpumpe blockiert", "weniger H₃O⁺", "pH steigt", q("Warum wirkt ein Protonenpumpen-Hemmer nicht sofort?", "Er muss erst aufgenommen, in den Belegzellen aktiviert und an die Pumpen gebunden werden; bereits vorhandene Säure bleibt.", "Er neutralisiert erst alle Säure im Magen.", "Er wirkt nur nachts.", "Er verhindert neue Säurebildung, entfernt aber keine vorhandene.", "Neutralisiert er Säure oder verhindert er sie?")],
  ],
  check: q("Wie verändert sich der pH-Wert, wenn c(H₃O⁺) im Magen auf ein Zehntel sinkt?", "Er steigt um 1.", "Er sinkt um 1.", "Er steigt um 10.", "pH = −lg c(H₃O⁺); ein Faktor 10 entspricht einer pH-Stufe.", "Denke an den Logarithmus."),
  transfer: [
    q("Warum ist ein Protonenpumpen-Hemmer bei häufigem, starkem Sodbrennen oft sinnvoller als ein Antazidum?", "Er senkt die Säurebildung lang anhaltend, statt nur vorhandene Säure kurz zu neutralisieren.", "Er wirkt schneller als jedes Antazidum.", "Er enthält Calciumcarbonat.", "Antazida wirken schnell, aber kurz; Hemmer langsam, aber lang.", "Was ist die Ursache, was das Symptom?"),
    q("Welche Lebensgewohnheit kann Sodbrennen vermindern, ganz ohne Arzneimittel?", "Kleinere Mahlzeiten und nicht direkt nach dem Essen hinlegen.", "Vor dem Schlafen eine große, fettreiche Mahlzeit.", "Mehr Kaffee und Alkohol.", "Volle Mägen und Liegen erleichtern den Rückfluss.", "Was fördert den Rückfluss?"),
  ],
  lab: makeLab("magensaeure"),
  practice: gastricPh,
});

reactionLesson(VERDAUUNG, {
  id: "antazida",
  title: "Antazida gegen Sodbrennen",
  why: "Antazida gibt es als Kautablette oder Gel ohne Rezept; ihre Zusammensetzung entscheidet über Wirkung und Nebenwirkungen.",
  explanation: [
    "Antazida sind schwache Basen, die überschüssige Oxonium-Ionen im Magen neutralisieren. Calciumcarbonat und Natriumhydrogencarbonat reagieren unter Bildung von Kohlenstoffdioxid; Magnesium- und Aluminiumhydroxid reagieren zu Metall-Ionen und Wasser. Aus der Reaktionsgleichung liest du ab, wie viele Oxonium-Ionen eine Formeleinheit aufnimmt.",
    "Antazida wirken schnell, aber nur, solange sie im Magen sind, und die Säurebildung geht weiter. Nebenwirkungen hängen vom Wirkstoff ab: Kohlenstoffdioxid verursacht Völlegefühl und Aufstoßen, Magnesium-Ionen wirken abführend, Aluminium-Ionen verstopfend. Kombinationspräparate und Schichtgitter-Antazida wie Hydrotalcit gleichen diese Wirkungen teilweise aus.",
    "Zur Bewertung der Behandlungsmöglichkeiten gehören Wirkungseintritt, Wirkungsdauer, Nebenwirkungen und die Frage nach der Ursache. Gelegentliches Sodbrennen lässt sich oft mit Antazida oder Verhaltensänderungen lindern; häufige Beschwerden gehören in ärztliche Behandlung.",
  ],
  example: "Eine Kautablette enthält 500 mg Calciumcarbonat. n(CaCO₃) = 500 mg ÷ 100,09 g/mol = 5,00 mmol. Nach CaCO₃ + 2 H₃O⁺ → Ca²⁺ + 3 H₂O + CO₂ neutralisiert sie 2 · 5,00 mmol = 10,0 mmol Oxonium-Ionen und setzt 5,00 mmol Kohlenstoffdioxid frei.",
  rule: "Antazidum + H₃O⁺ → Neutralisation. n(H₃O⁺) = Faktor aus der Gleichung · m ÷ M. Carbonate bilden CO₂ (Völlegefühl), Mg²⁺ wirkt abführend, Al³⁺ verstopfend.",
  terms: [
    ["Calciumcarbonat", "CaCO₃ + 2 H₃O⁺ → Ca²⁺ + 3 H₂O + CO₂", "schnell, Gasbildung"],
    ["Magnesiumhydroxid", "Mg(OH)₂ + 2 H₃O⁺ → Mg²⁺ + 4 H₂O", "kein Gas, abführend"],
    ["Aluminiumhydroxid", "Al(OH)₃ + 3 H₃O⁺ → Al³⁺ + 6 H₂O", "kein Gas, verstopfend"],
  ],
  scenes: [
    ["Calciumcarbonat", "CaCO₃", "+ 2 H₃O⁺", "Ca²⁺ + CO₂", q("Warum kann Calciumcarbonat Völlegefühl verursachen?", "Bei der Neutralisation entsteht gasförmiges Kohlenstoffdioxid.", "Es bildet Wasserstoff.", "Es macht den Magen basisch bis pH 14.", "Carbonate setzen mit Säure CO₂ frei.", "Was entsteht aus Carbonat und Säure?")],
    ["Magnesiumhydroxid", "Mg(OH)₂", "+ 2 H₃O⁺", "Mg²⁺ + 4 H₂O", q("Welche typische Nebenwirkung haben magnesiumhaltige Antazida?", "Sie können abführend wirken.", "Sie bilden viel Gas.", "Sie verstopfen immer.", "Magnesium-Ionen ziehen Wasser in den Darm.", "Was wirkt Aluminium entgegen?")],
    ["Aluminiumhydroxid", "Al(OH)₃", "+ 3 H₃O⁺", "Al³⁺ + 6 H₂O", q("Warum werden Aluminium- und Magnesiumhydroxid oft kombiniert?", "Ihre Nebenwirkungen auf den Darm (verstopfend und abführend) gleichen sich teilweise aus.", "Sie reagieren miteinander zu Kohlenstoffdioxid.", "Aluminium macht Magnesium löslicher im Fett.", "Die Kombination mindert unerwünschte Wirkungen.", "Welche Nebenwirkungen haben sie jeweils?")],
  ],
  check: q("Wie viele Oxonium-Ionen nimmt eine Formeleinheit Aluminiumhydroxid auf?", "Drei.", "Eins.", "Zwei.", "Al(OH)₃ + 3 H₃O⁺ → Al³⁺ + 6 H₂O.", "Zähle die Hydroxid-Ionen."),
  transfer: [
    q("Warum ist Natriumhydrogencarbonat für die Dauerbehandlung von Sodbrennen ungeeignet?", "Es liefert viel Natrium-Ionen und Gas und wirkt nur kurz.", "Es neutralisiert gar keine Säure.", "Es ist ein Protonenpumpen-Hemmer.", "Kurze Wirkung, CO₂ und Natriumbelastung sprechen gegen Dauergebrauch.", "Welche Stoffe entstehen bei der Reaktion?"),
    q("Eine Person nimmt seit Wochen täglich Antazida. Was ist die fachlich beste Empfehlung?", "Die Ursache ärztlich abklären lassen, statt dauerhaft nur zu neutralisieren.", "Die Dosis verdoppeln.", "Auf Natron umsteigen.", "Antazida behandeln das Symptom, nicht die Ursache.", "Was behandelt ein Antazidum?"),
  ],
  lab: makeLab("antazida"),
  practice: antacid,
});

reactionLesson(VERDAUUNG, {
  id: "verdauungshilfen",
  title: "Verdauungshilfsmittel bewerten",
  why: "Lactase-Tabletten, Entschäumer, Präbiotika und Probiotika werden viel beworben; ob sie helfen, hängt von ihrem Wirkprinzip und der Ursache der Beschwerden ab.",
  explanation: [
    "Verdauungsenzyme ersetzen fehlende körpereigene Enzyme. Lactase-Tabletten spalten Lactose durch enzymatische Hydrolyse in Glucose und Galactose, wenn man sie zur Mahlzeit nimmt. Präparate mit Lipase und anderen Enzymen aus der Bauchspeicheldrüse helfen, wenn diese zu wenig Verdauungssaft bildet; hier wirkt die Hydrolyse der Fette wie im gesunden Darm.",
    "Entschäumer wie Simeticon setzen die Oberflächenspannung der Gasbläschen im Darm herab. Viele kleine Bläschen eines Schaums vereinigen sich zu größeren, das Gas kann leichter entweichen. Simeticon wird nicht resorbiert und unverändert ausgeschieden.",
    "Präbiotika sind unverdauliche Ballaststoffe wie Inulin, die erwünschte Darmbakterien als Nahrung nutzen. Probiotika enthalten lebende Mikroorganismen, zum Beispiel Milchsäurebakterien. Bei der Bewertung fragst du: Liegt ein nachgewiesener Mangel vor? Ist die Wirkung in Studien belegt? Für gesunde Menschen ist der Nutzen vieler Präparate nicht belegt.",
  ],
  example: "Eine Schülerin mit nachgewiesener Lactoseintoleranz möchte Pizza mit Käse essen. Eine Lactase-Tablette zur Mahlzeit spaltet einen Teil der Lactose im Dünndarm; weniger Lactose erreicht den Dickdarm, die Beschwerden werden geringer. Ein Probiotikum würde den Enzymmangel dagegen nicht gezielt beheben.",
  rule: "Verdauungsenzyme: Hydrolyse (Lactase, Lipase) bei Enzymmangel. Entschäumer: senken die Oberflächenspannung, Bläschen vereinigen sich. Präbiotika: Ballaststoffe als Futter, Probiotika: lebende Bakterien. Bewerten: Ursache, Wirkprinzip, Belege.",
  terms: [
    ["Lactase-Präparat", "Lactose + H₂O → Glucose + Galactose", "ersetzt ein fehlendes Enzym"],
    ["Entschäumer", "Simeticon senkt die Oberflächenspannung", "Gasbläschen vereinigen sich"],
    ["Prä- und Probiotika", "Ballaststoffe · lebende Mikroorganismen", "wirken über das Darmmikrobiom"],
  ],
  scenes: [
    ["Lactase", "Milchprodukt", "Enzymhydrolyse", "Glucose + Galactose", q("Warum muss eine Lactase-Tablette zur Mahlzeit eingenommen werden?", "Das Enzym muss gleichzeitig mit der Lactose im Darm sein, um sie zu spalten.", "Lactase wirkt nur nachts.", "Sie bildet im Körper neue Lactase-Gene.", "Das Enzym wirkt nur, solange es auf sein Substrat trifft.", "Wann ist das Substrat im Darm?")],
    ["Entschäumer", "Schaum im Darm", "Oberflächenspannung sinkt", "große Gasblasen", q("Wie wirkt Simeticon gegen Blähungen?", "Es setzt die Oberflächenspannung herab; kleine Bläschen vereinigen sich und das Gas entweicht leichter.", "Es spaltet Lactose.", "Es neutralisiert Magensäure.", "Ein Entschäumer wirkt physikalisch an der Grenzfläche.", "Wo greift ein Entschäumer an?")],
    ["Präbiotikum", "Inulin", "Futter für Bakterien", "Mikrobiom verändert", q("Was unterscheidet ein Präbiotikum von einem Probiotikum?", "Ein Präbiotikum ist ein Ballaststoff als Futter, ein Probiotikum enthält lebende Bakterien.", "Beide enthalten lebende Bakterien.", "Ein Präbiotikum ist ein Verdauungsenzym.", "Prä: Nahrung für die Bakterien. Pro: die Bakterien selbst.", "Was heißt Inulin für die Darmbakterien?")],
  ],
  check: q("Für wen ist ein Lipase-Präparat fachlich begründet?", "Für Menschen, deren Bauchspeicheldrüse zu wenig Verdauungsenzyme bildet.", "Für alle, die abnehmen möchten.", "Für Menschen mit Sodbrennen.", "Ein Enzympräparat ersetzt, was fehlt.", "Welcher Mangel wird ausgeglichen?"),
  transfer: [
    q("Ein Werbetext verspricht, ein Probiotikum stärke bei allen Menschen die Abwehrkräfte. Wie bewertest du das?", "Ich prüfe, ob Studien die Wirkung für gesunde Menschen belegen; ohne Beleg ist die Aussage fragwürdig.", "Ich glaube es, weil Bakterien immer helfen.", "Ich lehne alle Bakterien in Lebensmitteln ab.", "Belege entscheiden, nicht Werbung.", "Was ist ein guter Beleg?"),
    q("Warum ist ein Entschäumer bei Lactoseintoleranz höchstens eine Hilfe gegen das Symptom?", "Er löst nur Gasbläschen auf; die Lactose bleibt ungespalten und wird weiter vergoren.", "Er bildet Lactase.", "Er verhindert die Gasbildung vollständig.", "Die Ursache ist der Enzymmangel.", "Was ist die Ursache der Gasbildung?"),
  ],
});
