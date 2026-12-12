import { makeLab } from "../lab/definitions";
import {
  elektronenmenge,
  elektrischearbeit,
  metallsaeure,
  oxidationszahlen,
  redoxgleichungen,
  zellspannung,
} from "../exercises/gen-lb4";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";
import { arrow, circle, line, open, rect, text } from "../lab/svg";

export const REDOX = reactionStage(
  "redox",
  4,
  "Redoxreaktionen und Elektrochemie",
  "Oxidationszahlen, Teilgleichungen, Nachweise, Korrosion, Spannungsreihe und galvanische Zellen",
  "#1d4ed8",
  "⚡",
  { T: 4, ABU: 4 },
  "Elektrochemiker",
);

// ─── Zeichnungen der Fall-Labore ─────────────────────────────────────────

/** Das Fall-Labor des Korrosionsschutzes: Ursache, passiver und aktiver Schutz. */
const korrosionsschutzZeichnung = (example: number): string => {
  let out = open("Korrosionsschutz");
  if (example === 0) {
    out += rect(110, 168, 300, 26, "lab-atom-fe", 'rx="4"');
    out += text(260, 156, "Stahl im Freien", "lab-text-small", "middle");
    out += circle(170, 132, 9, "lab-water");
    out += circle(236, 110, 7, "lab-water");
    out += circle(330, 122, 8, "lab-water");
    out += circle(180, 74, 13, "lab-atom-o") + text(180, 79, "O₂", "lab-atom-label", "middle");
    out += circle(342, 64, 13, "lab-atom-o") + text(342, 69, "O₂", "lab-atom-label", "middle");
    out += arrow(180, 92, 200, 164, "lab-side-a");
    out += arrow(342, 82, 320, 164, "lab-side-a");
    out += text(260, 226, "Fe → Fe²⁺ + 2 e⁻", "lab-text", "middle");
    out += text(260, 254, "Der Sauerstoff nimmt die Elektronen auf.", "lab-text-small", "middle");
  }
  if (example === 1) {
    out += rect(110, 168, 300, 26, "lab-atom-fe", 'rx="4"');
    out += rect(110, 146, 300, 20, "lab-fill-a-strong", 'rx="6"');
    out += text(260, 134, "Lackschicht", "lab-text-small", "middle");
    out += circle(170, 108, 9, "lab-water");
    out += circle(250, 92, 7, "lab-water");
    out += circle(340, 106, 8, "lab-water");
    out += text(260, 226, "Kein Kontakt mit Wasser und Sauerstoff.", "lab-text", "middle");
    out += text(260, 254, "Der Überzug wirkt als Barriere.", "lab-text-small", "middle");
  }
  if (example === 2) {
    out += rect(96, 168, 200, 26, "lab-atom-fe", 'rx="4"');
    out += text(196, 156, "Stahl (zu schützen)", "lab-text-small", "middle");
    out += rect(336, 168, 84, 58, "lab-atom-zn", 'rx="6"');
    out += text(400, 156, "Zink", "lab-text-small", "middle");
    out += line(280, 168, 378, 120, "lab-wire");
    out += line(378, 120, 378, 168, "lab-wire");
    out += arrow(350, 120, 230, 120, "lab-side-a");
    out += text(290, 108, "e⁻", "lab-text-small", "middle");
    out += text(260, 252, "Das Zink opfert sich für den Stahl.", "lab-text", "middle");
  }
  return out + "</svg>";
};

/** Das Fall-Labor der mobilen Spannungsquellen: Entladen, Laden, Vergleich. */
const spannungsquelleZeichnung = (example: number): string => {
  let out = open("Mobile Spannungsquelle");
  if (example === 0) {
    out += rect(88, 152, 96, 96, "lab-glass", 'rx="10"');
    out += rect(92, 190, 88, 54, "lab-sol-clear");
    out += rect(336, 152, 96, 96, "lab-glass", 'rx="10"');
    out += rect(340, 190, 88, 54, "lab-sol-clear");
    out += rect(116, 122, 10, 76, "lab-atom-zn", 'rx="3"');
    out += text(106, 114, "−", "lab-text", "middle");
    out += rect(376, 122, 10, 76, "lab-atom-cu", 'rx="3"');
    out += text(396, 114, "+", "lab-text", "middle");
    out += line(121, 122, 121, 74, "lab-wire");
    out += line(381, 122, 381, 74, "lab-wire");
    out += line(121, 74, 381, 74, "lab-wire");
    out += circle(251, 74, 16, "lab-lamp-on");
    out += arrow(158, 74, 228, 74, "lab-side-a");
    out += text(193, 62, "e⁻", "lab-text-small", "middle");
    out += text(260, 292, "Anode (−): Oxidation · Kathode (+): Reduktion", "lab-text-small", "middle");
  }
  if (example === 1) {
    out += rect(88, 152, 96, 96, "lab-glass", 'rx="10"');
    out += rect(92, 190, 88, 54, "lab-sol-clear");
    out += rect(336, 152, 96, 96, "lab-glass", 'rx="10"');
    out += rect(340, 190, 88, 54, "lab-sol-clear");
    out += rect(116, 122, 10, 76, "lab-atom-zn", 'rx="3"');
    out += rect(376, 122, 10, 76, "lab-atom-cu", 'rx="3"');
    out += line(121, 122, 121, 74, "lab-wire");
    out += line(381, 122, 381, 74, "lab-wire");
    out += line(121, 74, 381, 74, "lab-wire");
    out += rect(222, 52, 58, 44, "lab-box", 'rx="8"');
    out += text(251, 79, "Ladegerät", "lab-text-small", "middle");
    out += arrow(336, 74, 288, 74, "lab-side-a");
    out += text(312, 62, "e⁻", "lab-text-small", "middle");
    out += text(260, 292, "Das Ladegerät erzwingt die Rückreaktion.", "lab-text-small", "middle");
  }
  if (example === 2) {
    out += rect(50, 96, 200, 120, "lab-box", 'rx="12"');
    out += text(150, 126, "Batterie", "lab-text-big", "middle");
    out += text(150, 156, "nur Entladen", "lab-text", "middle");
    out += text(150, 184, "einmaliger Elektronenfluss", "lab-text-small", "middle");
    out += rect(270, 96, 200, 120, "lab-box", 'rx="12"');
    out += text(370, 126, "Akku", "lab-text-big", "middle");
    out += text(370, 156, "Entladen und Laden", "lab-text", "middle");
    out += text(370, 184, "Elektrolyse kehrt die Reaktion um", "lab-text-small", "middle");
    out += arrow(250, 156, 268, 156, "lab-side-a");
    out += text(260, 262, "Gleiche Elektrodenreaktion, nur die Richtung wechselt.", "lab-text-small", "middle");
  }
  return out + "</svg>";
};

// ─── Lektion 1: Oxidationszahlen ─────────────────────────────────────────

reactionLesson(REDOX, {
  id: "oxidationszahlen",
  title: "Oxidationszahlen ermitteln",
  why: "Warum rostet ein Nagel, ein Silberlöffel aber nicht? Die Oxidationszahl verrät dir, ob ein Stoff Elektronen abgibt oder aufnimmt — und damit, ob eine Redoxreaktion abläuft.",
  explanation: [
    "Die Oxidationszahl (OZ) ist die Ladung, die ein Atom in einem Teilchen hätte, wenn du alle Bindungen als ionische Bindungen deutest. Sie ist eine Rechengröße und keine echte Ladung: In einem Molekül sind alle Atome neutral. Elementare Stoffe haben die Oxidationszahl 0; in Verbindungen ist sie fast immer von null verschieden.",
    "Für anorganische Teilchen gelten feste Regeln: In elementaren Stoffen ist die OZ 0. Die Ionenladung ist die Summe der Oxidationszahlen (SO₄²⁻: S +6, viermal O −2). Wasserstoff hat +1, nur in Hydriden wie NaH −1. Sauerstoff hat −2, nur in Peroxiden wie H₂O₂ −1. Halogene haben −1 in Verbindungen mit Metallen. Alle übrigen Oxidationszahlen rechnest du aus der Ladungsbilanz aus.",
    "In organischen Teilchen liest du die Oxidationszahl am C-Atom aus den Bindungen ab: Jede C–H-Bindung senkt sie um 1, jede C–O-Einfachbindung hebt sie um 1, jede C=O-Doppelbindung hebt sie um 2; Bindungen zwischen zwei C-Atomen zählen nicht. Ob eine Redoxreaktion abläuft, erkennst du an der Änderung: Steigt die OZ eines Atoms, wird es oxidiert (Elektronendonator), sinkt sie, wird es reduziert (Elektronenakzeptor).",
  ],
  example: "Kaliumpermanganat KMnO₄: Kalium hat +1, Sauerstoff −2, also gilt 1 · (+1) + x + 4 · (−2) = 0 und damit x = +7. Wird das Mangan zu Mn²⁺ umgewandelt, sinkt die OZ von +7 auf +2: Das Mn-Atom nimmt 5 Elektronen auf und wird reduziert.",
  rule: "Elementare Stoffe: OZ 0. Ionenladung = Summe der Oxidationszahlen. H +1 (Hydride −1), O −2 (Peroxide −1), Halogene −1. Steigt die OZ, wird oxidiert, sinkt sie, wird reduziert.",
  terms: [
    ["Oxidationszahl (OZ)", "H: +1 · O: −2 · Halogene: −1", "Rechengröße, keine echte Ladung"],
    ["Ladungsbilanz", "Σ OZ = Ladung des Ions", "z. B. NO₃⁻: x + 3 · (−2) = −1"],
    ["Donator und Akzeptor", "OZ steigt: Oxidation · OZ sinkt: Reduktion", "gibt oder nimmt Elektronen"],
  ],
  scenes: [
    ["Elementare Stoffe", "Fe, O₂, Cl₂", "OZ", "0", q("Welche Oxidationszahl hat ein Chlor-Atom im elementaren Chlor (Cl₂)?", "0", "+1", "−1", "In elementaren Stoffen ist die Oxidationszahl 0: Es gibt keine Bindung, die Elektronen zu einem Partner verschiebt.", "Was gilt für einen Stoff ohne Bindung?")],
    ["Ionenladung", "NO₃⁻", "Bilanz", "N: +5, O: −2", q("Wie hoch ist die Oxidationszahl von Stickstoff im Nitrat-Ion?", "+5", "+1", "+7", "Die Ladung ist −1: x + 3 · (−2) = −1, also x = +5.", "Wie viele Sauerstoffatome trägt das Ion?")],
    ["C-Atom im Alkohol", "CH₃OH", "am C-Atom", "−2", q("Welche Oxidationszahl hat das C-Atom in Methanol?", "−2", "0", "+2", "Drei C–H-Bindungen senken die OZ um 3, die C–O-Bindung hebt sie um 1: −3 + 1 = −2.", "Wie viele H-Atome hängen am C-Atom?")],
  ],
  check: q("In K₂Cr₂O₇ hat Chrom die Oxidationszahl +6. Woran erkennst du daran eine Redoxreaktion?", "An der Änderung der Oxidationszahl beim Reagieren: Ein Atom wechselt seine OZ und gibt oder nimmt Elektronen auf.", "Daran, dass die Verbindung eine hohe molare Masse hat.", "Daran, dass zwei Elemente in der Verbindung vorkommen.", "Ohne Änderung einer Oxidationszahl gibt es keinen Elektronenübergang.", "Was ändert sich beim Reagieren?"),
  transfer: [
    q("Ein Metallatom geht von der Oxidationszahl 0 in die Ladung +2 über. Was passiert?", "Es gibt 2 Elektronen ab und wird oxidiert.", "Es nimmt 2 Elektronen auf und wird reduziert.", "Es bleibt neutral.", "Von 0 auf +2 heißt: zwei Elektronen abgegeben.", "In welche Richtung läuft die OZ?"),
    q("Wie bestimmst du die Oxidationszahl von Stickstoff in NO₃⁻, ohne die Struktur zu zeichnen?", "Über die Ladungsbilanz: Die drei O-Atome tragen −6, das Ion hat −1, also hat N die OZ +5.", "Über die Zahl der Bindungen am N-Atom.", "Über die Elektronegativität von N und O.", "Die Ladungsbilanz nutzt die bekannten Regeln für O und die Ladung des Ions.", "Welche Regel hilft hier?"),
    q("Ein Hydrid wie NaH wird gebildet. Welche Oxidationszahlen haben Na und H?", "Na +1 und H −1.", "Na +1 und H +1.", "Na 0 und H 0.", "In Hydriden ist der Wasserstoff −1, weil er das Elektronenpaar des Natriums übernimmt.", "Wann ist Wasserstoff −1?"),
  ],
  lab: makeLab("oxidationszahlen"),
  practice: oxidationszahlen,
});

// ─── Lektion 2: Redoxteilgleichungen ────────────────────────────────────

reactionLesson(REDOX, {
  id: "redoxteilgleichungen",
  title: "Redoxteilgleichungen und Gesamtgleichung",
  why: "Viele Redoxgleichungen lassen sich nur lösen, wenn du Oxidation und Reduktion getrennt aufstellst. Diese Technik verlangt die Abschlussprüfung immer wieder.",
  explanation: [
    "In wässrigen Lösungen reagieren gelöste Ionen und Moleküle. Für die Reduktion eines Oxidationsmittels wie MnO₄⁻ brauchst du zwei Bilanzen: die Elektronenbilanz und die Stoff- und Ladungsbilanz. Beide Halbreaktionen stellst du getrennt auf und führst sie erst danach zusammen.",
    "Du gehst in fünf Schritten vor. Erstens: Oxidations- und Reduktions-Halbreaktion getrennt aufstellen, noch ohne Elektronen. Zweitens: In der Reduktions-Halbreaktion den Sauerstoff mit Wasser ausgleichen. Drittens: Den Wasserstoff mit H₃O⁺-Ionen in saurer Lösung beziehungsweise OH⁻-Ionen in basischer Lösung ausgleichen. Viertens: Die Ladung mit Elektronen ausgleichen: In der Oxidation stehen die Elektronen rechts, in der Reduktion links. Fünftens: Beide Halbreaktionen so vervielfachen, dass die Elektronenzahlen gleich sind, und dann addieren; die Elektronen kürzen sich weg.",
    "Nach dem Zusammenführen kontrollierst du die Gesamtgleichung: Jedes Atom steht links und rechts gleich oft, die Ladung ist auf beiden Seiten gleich, und die Koeffizienten sind die kleinsten möglichen ganzen Zahlen. In saurer Lösung arbeitest du mit H₃O⁺ und Wasser, in neutraler oder basischer Lösung mit OH⁻ und Wasser; die beiden Ausgleichsmittel mischst du nicht.",
  ],
  example: "Permanganat reduziert Eisen(II)-Ionen in saurer Lösung. Oxidation: Fe²⁺ → Fe³⁺ + e⁻. Reduktion: MnO₄⁻ + 8 H₃O⁺ + 5 e⁻ → Mn²⁺ + 12 H₂O. Beide Halbreaktionen auf 5 Elektronen bringen und addieren: MnO₄⁻ + 5 Fe²⁺ + 8 H₃O⁺ → Mn²⁺ + 5 Fe³⁺ + 12 H₂O. Kontrolle der Ladung: links −1 + 10 + 8 = +17, rechts +2 + 15 = +17. Kontrolle der Atome: links 12 O- und 24 H-Atome, rechts ebenfalls 12 O- und 24 H-Atome.",
  rule: "Oxidation und Reduktion getrennt ohne Elektronen aufstellen, den Sauerstoff mit Wasser und den Wasserstoff mit H₃O⁺ (saure Lösung) oder OH⁻ (basische Lösung) ausgleichen, die Ladung mit Elektronen ausgleichen, Elektronenzahlen angleichen, addieren, dann kontrollieren.",
  terms: [
    ["Elektronenbilanz", "Oxidation: e⁻ rechts · Reduktion: e⁻ links", "beide Halbreaktionen auf gleiche Elektronenzahl bringen"],
    ["Ladungsbilanz", "Σ Ladungen links = Σ Ladungen rechts", "mit H₃O⁺, OH⁻ und Wasser ausgleichen"],
    ["Gesamtgleichung", "Halbreaktionen addieren, e⁻ kürzen", "kleinste ganzzahlige Koeffizienten"],
  ],
  scenes: [
    ["Elektronenseite", "Fe²⁺ → Fe³⁺", "Elektronen", "rechts", q("Auf welcher Seite stehen die Elektronen in einer Oxidations-Halbreaktion?", "Rechts: Der Elektronendonator gibt die Elektronen ab.", "Links: Sie stehen immer links.", "Sie entfallen beim Addieren.", "In der Oxidation werden Elektronen abgegeben, in der Reduktion aufgenommen.", "Was tut der Donator?")],
    ["Ausgleich in saurer Lösung", "MnO₄⁻ → Mn²⁺", "Ausgleich", "8 H₃O⁺, 12 H₂O", q("Mit welchen Teilchen gleichst du die Reduktions-Halbreaktion von MnO₄⁻ zu Mn²⁺ in saurer Lösung aus?", "Mit H₃O⁺-Ionen und Wasser: 8 H₃O⁺ links, 12 H₂O rechts.", "Mit OH⁻-Ionen links und H₃O⁺ rechts.", "Mit O₂ und H₂.", "In saurer Lösung liefern H₃O⁺ den Sauerstoff- und Wasserstoffausgleich.", "Was steht in saurer Lösung zur Verfügung?")],
    ["Addieren", "beide Halbreaktionen", "Ergebnis", "e⁻ fallen weg", q("Was passiert beim Addieren der beiden Halbreaktionen mit den Elektronen?", "Sie kürzen sich weg, weil auf beiden Seiten gleich viele stehen.", "Die Elektronen verdoppeln sich.", "Die Elektronen bleiben stehen.", "Gleiche Elektronenzahlen heben sich beim Addieren auf.", "Was passiert mit gleichen Teilchen auf beiden Seiten?")],
  ],
  check: q("Warum ist die Gesamtgleichung 2 Al + 6 HCl → 2 AlCl₃ + 3 H₂ richtig und Al + 3 HCl → AlCl₃ + H₂ falsch?", "Weil die Atome auf beiden Seiten gleich oft stehen müssen: Links und rechts stehen 2 Al, 6 H und 6 Cl. In Al + 3 HCl → AlCl₃ + H₂ stehen links 3 H-Atome, rechts nur 2.", "Weil man die Koeffizienten möglichst klein machen will.", "Weil Aluminium dreiwertig ist und Chlor zweierwertig wäre.", "Ausgeglichen heißt: Jedes Atom steht links und rechts gleich oft. Erst wenn die H-Atome stimmen, ergibt sich die kleinste ganzzahlige Form 2 Al + 6 HCl → 2 AlCl₃ + 3 H₂.", "Wie viele H-Atome stehen auf beiden Seiten?"),
  transfer: [
    q("In welcher Lösung benutzt du zum Ausgleichen OH⁻-Ionen statt H₃O⁺-Ionen, und warum?", "In basischer Lösung, weil dort OH⁻-Ionen im Überschuss sind und der Ladungsausgleich damit aufgeht.", "In saurer Lösung, weil dort mehr OH⁻-Ionen vorhanden sind.", "Das hängt nicht von der Lösung ab.", "Der Ausgleich richtet sich nach der Umgebung, in der die Reaktion abläuft.", "Welche Ionen passen zur Umgebung?"),
    q("Nach dem Aufstellen einer Halbreaktion stimmen die Atome, aber die Ladung nicht. Woran liegt das?", "Dann fehlen noch H₃O⁺-Ionen (saure Lösung) oder OH⁻-Ionen (basische Lösung) oder Wasser zum Ausgleich.", "Dann ist die Oxidationszahl falsch berechnet.", "Dann muss die Gleichung gekürzt werden.", "Die Ladung wird durch die Säure- oder Base-Ionen ausgeglichen, nicht durch die Elektronen allein.", "Was fehlt in der Halbreaktion?"),
    q("Ein Oxidationsmittel MnO₄⁻ reagiert mit Fe²⁺ in saurer Lösung. Welche Stoffe stehen links in der Gesamtgleichung?", "MnO₄⁻, Fe²⁺ und H₃O⁺.", "Nur MnO₄⁻ und Fe²⁺.", "MnO₄⁻, Fe²⁺ und H₂O.", "In saurer Lösung stehen die H₃O⁺-Ionen links, das Wasser steht rechts.", "Womit wird in saurer Lösung ausgeglichen?"),
  ],
  lab: makeLab("redoxausgleich"),
  practice: redoxgleichungen,
});

// ─── Lektion 3: Redox- oder Säure-Base-Reaktion? ────────────────────────

reactionLesson(REDOX, {
  id: "redox-vs-saeure-base",
  title: "Redoxreaktion oder Säure-Base-Reaktion?",
  why: "Zink in Salzsäure und Kalk in Salzsäure sehen ähnlich aus, sind aber grundverschieden. Wer die Teilchen betrachtet, erkennt: einmal wechseln Elektronen den Besitzer, einmal Protonen.",
  explanation: [
    "Nicht jede Reaktion, bei der ein Stoff sich löst oder ein Gas entsteht, ist eine Redoxreaktion. Es gibt zwei große Typen: Redoxreaktionen, bei denen Elektronen übertragen werden, und Säure-Base-Reaktionen, bei denen Protonen übertragen werden. Entscheidend ist der Teilchenübergang, nicht die beteiligte Säure.",
    "Unedle Metalle reagieren mit Säuren unter Elektronenübergang: Zink gibt Elektronen ab (OZ 0 → +2), die H₃O⁺-Ionen nehmen sie auf (H +1 → 0), dabei entsteht Wasserstoff. Carbonate reagieren mit Säuren durch Protonenübergang: CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O. Dabei ändert sich keine Oxidationszahl, das Kohlenstoffatom behält +4.",
    "Das Donator-Akzeptor-Prinzip aus dem Chemie 11 hilft dir bei beiden Typen: Ein Stoff, der einem Partner Elektronen gibt, ist Elektronendonator (Reduktionsmittel); nimmt er Elektronen auf, ist er Elektronenakzeptor (Oxidationsmittel). Bei der Säure-Base-Reaktion ist das Proton der übertragene Teilchen; die Säure ist der Protonendonator, die Base der Protonenakzeptor. Beides kann in einer Reaktion vorkommen: Bei Zink in Salpetersäure werden Elektronen übertragen und zugleich Nitrat-Ionen reduziert.",
  ],
  example: "Zink in Salzsäure: Zn + 2 HCl → ZnCl₂ + H₂. Das Zink wird oxidiert (OZ 0 → +2), die H₃O⁺-Ionen werden reduziert (H +1 → 0): Elektronenübergang, also eine Redoxreaktion. Kalk in Salzsäure: CaCO₃ + 2 HCl → CaCl₂ + CO₂ + H₂O. Hier wechselt kein Elektron den Besitzer; das Carbonat-Ion nimmt zwei Protonen auf: eine Säure-Base-Reaktion.",
  rule: "Elektronenübergang = Redoxreaktion, Protonenübergang = Säure-Base-Reaktion. Das sicherste Prüfmittel: Ändern sich die Oxidationszahlen?",
  terms: [
    ["Elektronendonator", "Zn → Zn²⁺ + 2 e⁻", "Reduktionsmittel, gibt Elektronen ab"],
    ["Elektronenakzeptor", "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O", "Oxidationsmittel, nimmt Elektronen auf"],
    ["Protonenübergang", "CO₃²⁻ + 2 H₃O⁺ → CO₂ + 3 H₂O", "Säure-Base-Reaktion, die OZ bleiben gleich"],
  ],
  scenes: [
    ["Zink in Säure", "Zn + 2 H₃O⁺", "Teilchenübergang", "Elektronen", q("Welcher Teilchenübergang liegt bei Zink in Salzsäure vor?", "Elektronen: Das Zink gibt sie ab, die H₃O⁺-Ionen nehmen sie auf.", "Protonen: Die H₃O⁺-Ionen geben ein Proton ab.", "Wasserstoff wird frei.", "Die OZ des Zinks steigt von 0 auf +2, die des Wasserstoffs sinkt von +1 auf 0.", "Was ändert sich an den Oxidationszahlen?")],
    ["Carbonat in Säure", "CO₃²⁻ + 2 H₃O⁺", "Teilchenübergang", "Protonen", q("Welcher Teilchenübergang liegt bei Carbonat und Salzsäure vor?", "Protonen: Das Carbonat-Ion nimmt zwei Protonen auf, es entsteht CO₂.", "Elektronen: Das Carbonat-Ion gibt Elektronen ab.", "Wasserstoff wird frei.", "Die Oxidationszahl des Kohlenstoffs bleibt +4, also findet kein Elektronenübergang statt.", "Bleibt die OZ des Kohlenstoffs gleich?")],
    ["Prüfkriterium", "OZ vor und nach", "Vergleich", "unverändert: Säure-Base", q("Woran erkennst du am zuverlässigsten, ob eine Reaktion eine Redoxreaktion ist?", "Daran, ob sich eine Oxidationszahl ändert: Nur dann wechseln Elektronen den Besitzer.", "Daran, ob ein Gas entsteht.", "Daran, ob eine Säure beteiligt ist.", "Der Elektronenübergang ist genau die Änderung einer Oxidationszahl.", "Was ist die Definition der Oxidation?")],
  ],
  check: q("Bei einer Reaktion ändert sich keine Oxidationszahl, ein Gas entsteht aber. Wie heißt sie?", "Eine Säure-Base-Reaktion, hier ein Protonenübergang mit Gasentwicklung.", "Eine Redoxreaktion, weil ein Gas entsteht.", "Keine chemische Reaktion.", "Ohne Elektronenübergang gibt es keine Redoxreaktion; Gasentwicklung kann auch bei Säure-Base-Reaktionen auftreten.", "Was macht eine Redoxreaktion aus?"),
  transfer: [
    q("Warum reagiert Magnesium mit Salzsäure, Natriumhydroxid aber nicht mit Salzsäure unter Gasentwicklung?", "Magnesium ist unedel und gibt Elektronen ab; die H₃O⁺-Ionen werden zu H₂ reduziert. Natriumhydroxid liefert nur OH⁻-Ionen, die keinen Wasserstoff freisetzen.", "Weil Natriumhydroxid im Wasser löslich ist.", "Weil Magnesium Gas bildet.", "Der Elektronendonator entscheidet: Nur unedle Metalle reduzieren H₃O⁺ zu H₂.", "Wer gibt hier die Elektronen ab?"),
    q("Ein Schüler sagt: Alles, was sich in Säure löst, ist eine Redoxreaktion. Was entgegnest du ihm?", "Calciumcarbonat löst sich in Säure durch Protonenübergang, ohne dass sich eine Oxidationszahl ändert.", "Das stimmt, denn es entsteht CO₂.", "Nur Edelmetalle lösen sich in Säure.", "Maßgeblich ist der Elektronenübergang, nicht das Lösen.", "Was löst sich in Säure, ohne Elektronen zu übertragen?"),
    q("In einer Lösung trifft ein Zinkblech auf Silber-Ionen in Lösung. Um welchen Reaktionstyp handelt es sich?", "Um eine Redoxreaktion: Das Zink gibt Elektronen ab, die Silber-Ionen nehmen sie auf; es entsteht Silber und Zn²⁺.", "Um eine Säure-Base-Reaktion, weil Silber-Ionen Protonen aufnehmen.", "Um keine Reaktion, weil Silber edel ist.", "Metall und Metall-Ion tauschen Elektronen: Das ist ein Redoxvorgang.", "Wer gibt die Elektronen ab?"),
  ],
  lab: makeLab("redox-vs-saeurebase"),
});

// ─── Lektion 4: Alkohole oxidieren ───────────────────────────────────────

reactionLesson(REDOX, {
  id: "alkohole-oxidieren",
  title: "Alkohole oxidieren: Aldehyde, Ketone, Carbonsäuren",
  why: "Warum lässt sich Ethanol zu Essigsäure oxidieren, tertiärer Butylalkohol aber nicht? Am C-Atom mit der OH-Gruppe entscheiden die Zahl der C-Atome und die Zahl der H-Atome darüber, welches Produkt entsteht.",
  explanation: [
    "Oxidation bedeutet, dass ein Teilchen Elektronen abgibt. Bei organischen Stoffen zeigt sich das meist daran, dass ein C-Atom eine zusätzliche Bindung zu Sauerstoff bekommt: Die Oxidationszahl am C-Atom steigt von Stufe zu Stufe um 2. Alkohole eignen sich dafür besonders gut, weil die Sauerstoffatome der Hydroxygruppe zu einer Carbonylgruppe (C=O) umgewandelt werden können.",
    "Welches Produkt entsteht, hängt von der Art des Alkohols ab: Primäre Alkohole (das C-Atom mit der OH-Gruppe trägt zwei H-Atome, bei Methanol drei) liefern bei milder Oxidation Aldehyde (C=O mit einem H-Atom daneben) und bei kräftiger Oxidation Carbonsäuren (C=O mit einer OH-Gruppe). Sekundäre Alkohole (das C-Atom mit der OH-Gruppe trägt zwei C-Atome und ein H-Atom) liefern Ketone (C=O zwischen zwei C-Atomen). Tertiäre Alkohole (drei C-Atome am OH-C-Atom) können nicht zu Carbonylverbindungen oxidiert werden, weil dort kein H-Atom zum Umwandeln vorhanden ist.",
    "Die Bedingungen sind entscheidend: Primäre Alkohole geben bei milder Oxidation, etwa mit Kupfer(II)-oxid, Aldehyde; bei kräftiger Oxidation, etwa mit Kaliumpermanganat oder Salpetersäure, entstehen Carbonsäuren. Ketone lassen sich unter normalen Bedingungen nicht weiter oxidieren. Merke: Die Oxidationszahl am C-Atom der funktionellen Gruppe zeigt dir, auf welcher Stufe du bist.",
  ],
  example: "Ethanol C₂H₅OH wird zu Ethanal CH₃CHO oxidiert: Das C-Atom mit der OH-Gruppe hat vorher die OZ −1, im Ethanal +1, in der Ethansäure CH₃COOH +3. Propan-2-ol (sekundär) hat am OH-C-Atom die OZ 0 und wird zu Propanon (Aceton) mit der OZ +2 oxidiert; eine weitere Oxidation ist nicht möglich. 2-Methylpropan-2-ol (tertiär) bleibt unverändert.",
  rule: "Primärer Alkohol: Aldehyd, dann Carbonsäure. Sekundärer Alkohol: Keton, danach nichts mehr. Tertiärer Alkohol: keine Carbonylverbindung. Pro Stufe steigt die OZ am C-Atom um 2.",
  terms: [
    ["Primärer Alkohol", "CH₃CH₂OH → CH₃CHO → CH₃COOH", "Aldehyd bei milder, Carbonsäure bei kräftiger Oxidation"],
    ["Sekundärer Alkohol", "CH₃CH(OH)CH₃ → CH₃COCH₃", "nur Keton, keine weitere Oxidation"],
    ["Tertiärer Alkohol", "(CH₃)₃COH", "kein H-Atom am OH-C-Atom: keine Carbonylverbindung"],
  ],
  figure: "<table class='mini'><thead><tr><th>Alkohol</th><th>Art</th><th>OZ am C-Atom mit OH</th><th>milde Oxidation</th><th>kräftige Oxidation</th></tr></thead><tbody><tr><td>Methanol CH₃OH</td><td>primär</td><td>−2</td><td>Methanal HCHO</td><td>Methansäure HCOOH</td></tr><tr><td>Ethanol C₂H₅OH</td><td>primär</td><td>−1</td><td>Ethanal CH₃CHO</td><td>Ethansäure CH₃COOH</td></tr><tr><td>Propan-1-ol</td><td>primär</td><td>−1</td><td>Propanal</td><td>Propansäure</td></tr><tr><td>Propan-2-ol</td><td>sekundär</td><td>0</td><td>Propanon (Aceton)</td><td>keine weitere Oxidation</td></tr><tr><td>2-Methylpropan-2-ol</td><td>tertiär</td><td>+1</td><td>keine Carbonylverbindung</td><td>keine Carbonylverbindung</td></tr></tbody></table>",
  scenes: [
    ["Primärer Alkohol", "Ethanol", "milde Oxidation", "Ethanal", q("Welches Produkt entsteht bei milder Oxidation von Ethanol?", "Ethanal CH₃CHO: Ethanol ist ein primärer Alkohol, also entsteht zuerst ein Aldehyd.", "Propanon (Aceton)", "Methansäure.", "Ein primärer Alkohol liefert bei milder Oxidation den Aldehyd.", "Wie viele C-Atome sitzen am OH-C-Atom?")],
    ["Sekundärer Alkohol", "Propan-2-ol", "Oxidation", "Propanon (Aceton)", q("Warum liefert Propan-2-ol bei der Oxidation ein Keton und kein Aldehyd?", "Weil das C-Atom mit der OH-Gruppe zwei C-Atome trägt: Die Carbonylgruppe entsteht zwischen zwei C-Atomen, das ist ein Keton.", "Weil Ketone leichter zu oxidierten sind.", "Weil Propan-2-ol ein primärer Alkohol ist.", "Ob ein Aldehyd oder ein Keton entsteht, entscheidet die Zahl der C-Atome am C-Atom mit der OH-Gruppe: höchstens ein C-Atom ergibt ein Aldehyd, zwei C-Atome ein Keton.", "Wie viele C-Atome sitzen am OH-C-Atom?")],
    ["Tertiärer Alkohol", "2-Methylpropan-2-ol", "Oxidation", "keine Carbonylverbindung", q("Was passiert bei der Oxidation von 2-Methylpropan-2-ol?", "Es entsteht keine Carbonylverbindung, weil am C-Atom mit der OH-Gruppe kein H-Atom sitzt.", "Es entsteht ein Aldehyd.", "Es entsteht ein Keton.", "Tertiäre Alkohole lassen sich nicht zu Aldehyden oder Ketonen oxidieren.", "Was fehlt am OH-C-Atom?")],
  ],
  check: q("Warum entsteht aus einem tertiären Alkohol bei der Oxidation kein Aldehyd und kein Keton?", "Weil am C-Atom mit der OH-Gruppe kein H-Atom sitzt; für die Umwandlung zur Carbonylgruppe wird aber ein H-Atom benötigt.", "Weil tertiäre Alkohole zu giftig sind.", "Weil tertiäre Alkohole keine OH-Gruppe haben.", "Bei der Oxidation zur C=O-Gruppe wird eine C–H-Bindung umgewandelt.", "Wie viele C-Atome sitzen am OH-C-Atom?"),
  transfer: [
    q("Du oxidierst Propanal (ein Aldehyd) weiter. Welches Produkt entsteht?", "Propansäure: Der Aldehyd wird zur Carbonsäure oxidiert.", "Propanon: Es entsteht ein Keton.", "Propan-2-ol: Der Aldehyd wird zum Alkohol reduziert.", "Die zweite Oxidationsstufe eines primären Alkohols führt zur Carbonsäure.", "Welche Stufe folgt auf den Aldehyd?"),
    q("Ein Alkohol liefert bei milder Oxidation ein Keton. Um welche Art von Alkohol handelt es sich?", "Um einen sekundären Alkohol.", "Um einen primären Alkohol.", "Um einen tertiären Alkohol.", "Nur sekundäre Alkohole ergeben bei Oxidation Ketone.", "Wie viele C-Atome sitzen am OH-C-Atom?"),
    q("Die Oxidationszahl am C-Atom mit der OH-Gruppe eines primären Alkohols beträgt −1. Welche OZ hat das C-Atom im zugehörigen Aldehyd?", "+1: Pro Oxidationsstufe steigt die OZ um 2.", "−1: Sie bleibt gleich.", "+3: Sie steigt um 4.", "Der Übergang vom Alkohol zum Aldehyd ist eine Stufe, also +2.", "Wie groß ist der Sprung pro Stufe?"),
  ],
  lab: makeLab("alkoholoxidation"),
});

// ─── Lektion 5: Aldehyde und Ketone nachweisen ───────────────────────────

reactionLesson(REDOX, {
  id: "aldehyde-ketone-nachweis",
  title: "Aldehyde und Ketone nachweisen",
  why: "Aceton und Ethanal riechen ähnlich und enthalten beide die Gruppe C=O. Erst ein Nachweis zeigt, ob du einen Aldehyd oder ein Keton vor dir hast — und Aceton ist nicht harmlos.",
  explanation: [
    "Aldehyde und Ketone sind beides Carbonylverbindungen: Sie enthalten die Gruppe C=O. Am Geruch allein kannst du sie nicht unterscheiden. Der Nachweis prüft die Reaktivität: Aldehyde lassen sich leicht oxidieren, Ketone nicht — unter normalen Bedingungen.",
    "Drei Nachweise sind in der Schule üblich. Bei der Fehling-Probe wird die Probe mit Fehlingscher Lösung (Kupfer(II)-tartrat in alkalischer Lösung) erhitzt: Aus der blauen Lösung entsteht ein rotbrauner Niederschlag aus Kupfer(I)-oxid, weil die Probe das Kupfer(II) zu Kupfer(I) reduziert. Bei der Tollens-Probe wird Silbernitrat in ammoniakalischer Lösung (Tollens-Reagenz) zugesetzt: Die Probe reduziert die Silber-Ionen zu metallischem Silber, das sich als Silberspiegel an der Glaswand absetzt. Bei der Schiff-Probe färbt sich das Reagenz mit Aldehyden rotviolett.",
    "Alle drei Proben sind Nachweise für Aldehyde. Bei Ketonen bleibt die Probe unverändert: Die Tollens-Probe liefert keinen Silberspiegel, die Fehling-Probe keinen Niederschlag, die Schiff-Probe keine Färbung. Beachte beim Umgang: Silbernitrat und Ammoniak-Lösung sind Gefahrstoffe, Tollens-Reagenz wird frisch angesetzt; die Proben gehören in den Unterricht und nicht in die Hausapotheke. Aceton ist leichtflüchtig und reizt die Atemwege: Die Dämpfe nicht einatmen, nur kurz unter dem Abzug arbeiten.",
  ],
  example: "Propanon (Aceton) mit Tollens-Reagenz: Es entsteht kein Silberspiegel, die Lösung bleibt farblos, also ist die Probe ein Keton. Ethanal mit Fehlingscher Lösung: Beim Erhitzen entsteht ein rotbrauner Niederschlag aus Kupfer(I)-oxid, also ein Aldehyd. Wichtig: Ein negatives Ergebnis beweist nur, dass kein Aldehyd vorliegt — unter bestimmten Bedingungen können auch andere Stoffe reagieren.",
  rule: "Aldehyde sind leicht oxidierbar und zeigen daher alle drei Nachweise: Fehling (rotbrauner Niederschlag), Tollens (Silberspiegel), Schiff (rotviolett). Ketone reagieren nicht.",
  terms: [
    ["Fehling-Probe", "Cu²⁺ (blau) → Cu₂O (rotbrauner Niederschlag)", "Aldehydnachweis nach dem Erhitzen"],
    ["Tollens-Probe", "Ag⁺ → Ag (Silberspiegel)", "Aldehydnachweis an der Glaswand"],
    ["Schiff-Probe", "rotviolette Färbung", "Aldehydnachweis ohne Erhitzen"],
  ],
  scenes: [
    ["Fehling-Probe", "blau", "Erhitzen", "rotbrauner Niederschlag", q("Was beobachtest du bei der Fehling-Probe mit einem Aldehyd?", "Beim Erhitzen entsteht ein rotbrauner Niederschlag aus Kupfer(I)-oxid.", "Die Lösung wird grün.", "Ein Silberspiegel bildet sich.", "Das Kupfer(II) wird zu Kupfer(I) reduziert und fällt als Cu₂O aus.", "Was passiert mit dem Kupfer(II)?")],
    ["Tollens-Probe", "Silbernitrat + Ammoniak", "Reduktion", "Silberspiegel", q("Wie entsteht beim Tollens-Test der Silberspiegel?", "Das Aldehyd reduziert die Silber-Ionen zu metallischem Silber, das sich an der Glaswand absetzt.", "Das Silber wird zu Silber-Ionen oxidiert.", "Das Ammoniak färbt die Lösung blau.", "Silber-Ionen nehmen Elektronen auf: Das ist eine Reduktion.", "Welche Ionen werden reduziert?")],
    ["Ketone", "Propanon", "Probe", "keine Reaktion", q("Wie reagieren Ketone bei den drei Nachweisreaktionen?", "Sie reagieren nicht: Die Proben bleiben unverändert.", "Sie färben sich rotviolett.", "Sie bilden einen Silberspiegel.", "Ketone sind nicht leicht oxidierbar, die Nachweise sprechen nur auf Aldehyde an.", "Wer ist leicht oxidierbar?")],
  ],
  check: q("Welche Beobachtung spricht für ein Keton?", "Die Tollens-Probe bleibt ohne Silberspiegel und die Fehling-Probe ohne Niederschlag.", "Ein Silberspiegel an der Glaswand.", "Ein rotbrauner Niederschlag nach dem Erhitzen.", "Nur Aldehyde werden von diesen Reagenzien umgesetzt; Ketone nicht.", "Was erwartest du bei einem Keton?"),
  transfer: [
    q("Eine Probe liefert bei der Tollens-Probe einen Silberspiegel. Was kannst du aussagen?", "Die Probe enthält einen Aldehyd oder einen anderen leicht oxidierbaren Stoff, etwa Glucose oder Formaldehyd.", "Die Probe ist ein Keton.", "Die Probe enthält Silber.", "Der Silberspiegel entsteht, wenn Silber-Ionen reduziert werden, was Aldehyde tun.", "Was reduziert Silber-Ionen?"),
    q("Warum muss die Fehling-Probe erhitzt werden?", "Weil die Reaktion in alkalischer Lösung langsam abläuft und erst beim Erhitzen sichtbar wird.", "Weil die Lösung sonst gefriert.", "Weil das Kupfer(I)-oxid sonst flüchtig ist.", "Der Aldehyd muss bei erhöhter Temperatur oxidiert werden.", "Was änderst du am Versuch?"),
    q("Welcher Nachweis eignet sich besonders, um einen Aldehyd neben einem Keton nachzuweisen?", "Die Tollens-Probe, weil nur der Aldehyd Silber-Ionen reduziert und der Silberspiegel eindeutig sichtbar ist.", "Alle drei sind ungeeignet.", "Die Fehling-Probe, weil sie empfindlicher ist.", "Jeder der drei Nachweise unterscheidet Aldehyd und Keton; die Tollens-Probe macht es durch den Silberspiegel am deutlichsten.", "Welche Probe ist am eindeutigsten?"),
  ],
  lab: makeLab("aldehyd-keton-nachweis"),
});

// ─── Lektion 6: Edle und unedle Metalle ─────────────────────────────────

reactionLesson(REDOX, {
  id: "edle-unedle-metalle",
  title: "Edle und unedle Metalle",
  why: "Warum wird eine Wasserleitung aus Kupfer und ein Geländer aus Eisen gebaut, ein Werkzeug aber aus Stahl? Unedle Metalle lassen sich schützen, edle sind es von Natur aus — aber teuer.",
  explanation: [
    "Metalle werden danach eingeteilt, wie sie auf Säuren reagieren: Unedle Metalle (Zink, Magnesium, Eisen, Aluminium) lösen sich in verdünnten Salzsäure- und Schwefelsäuren unter Wasserstoffentwicklung, edle Metalle (Kupfer, Silber, Gold, Platin) bleiben dort unverändert. Grundregel: Je höher das Standardpotential, desto edler das Metall.",
    "Metalle kommen in der Natur fast nie rein vor, sondern als Erze (Zinkblende ZnS, Bleiglanz PbS, Kupferkies CuFeS₂, Hämatit Fe₂O₃, Bauxit) oder gediegen (Gold, Silber, Kupfer). Aus den Erzen gewinnt man die Metalle durch Reduktion: Die Metall-Ionen nehmen Elektronen auf, etwa Cu²⁺ + 2 e⁻ → Cu. Dafür braucht man Reduktionsmittel wie Kohlenstoff, Wasserstoff oder Aluminium.",
    "Das Reaktionsverhalten bestimmt die Verwendung. Unedle Metalle sind billig und fest, müssen aber vor Korrosion geschützt werden: Sie werden zu Rohren, Behältern, Maschinenteilen und Verpackungen verarbeitet. Edle Metalle sind korrosionsbeständig und gut leitend, werden für elektrische Leitungen (Kupfer), Schmuck (Gold, Silber) und Geräte und Katalysatoren (Platin) genutzt, kosten aber mehr und sind selten. Aluminium schützt sich selbst mit einer dünnen, dichten Oxidschicht.",
  ],
  example: "Kupfer in verdünnter Salzsäure: Es passiert nichts, das Metall bleibt unverändert, also ist Kupfer edel. Zink in verdünnter Salzsäure: Zn + 2 HCl → ZnCl₂ + H₂; das Zink wird oxidiert (OZ 0 → +2), die H₃O⁺-Ionen werden reduziert (H +1 → 0), also ist Zink unedel. Bauxit enthält Aluminium nur als Oxid; um daraus Metall zu gewinnen, schmilzt man das Aluminiumoxid und gewinnt das Aluminium durch Schmelzflusselektrolyse. Eine Reduktion mit Kohlenstoff gelingt nicht, weil das Aluminiumoxid dafür zu stabil ist.",
  rule: "Unedle Metalle reagieren mit verdünnten Säuren unter H₂-Entwicklung, edle nicht. Natürliches Vorkommen: als Erz oder gediegen; Metalle aus Erzen durch Reduktion.",
  terms: [
    ["Unedles Metall", "Zn + 2 HCl → ZnCl₂ + H₂", "Die OZ des Metalls steigt, es wird oxidiert"],
    ["Edles Metall", "Cu in verdünnter HCl: keine Reaktion", "Es wird nichts oxidiert, nichts übertragen"],
    ["Erz und gediegen", "Zinkblende ZnS · Bleiglanz PbS · Bauxit · Gold gediegen", "Aus Erzen gewinnt man Metalle durch Reduktion"],
  ],
  scenes: [
    ["Zink in Säure", "Zn + 2 HCl", "Beobachtung", "H₂-Entwicklung", q("Was beobachtest du, wenn du Zink in verdünnte Salzsäure legst?", "Das Zink löst sich unter Gasentwicklung (Wasserstoff); die Lösung bleibt farblos.", "Nichts passiert, das Metall bleibt unverändert.", "Das Zink löst sich und die Lösung wird blau.", "Zink ist unedel: Es wird oxidiert, die H₃O⁺-Ionen werden zu H₂ reduziert.", "Reagiert Zink mit verdünnter Säure?")],
    ["Kupfer in Säure", "Cu + verdünnte HCl", "Beobachtung", "keine Reaktion", q("Wie reagiert Kupfer mit verdünnter Salzsäure?", "Gar nicht: Kupfer bleibt unverändert, weil es edel ist.", "Es löst sich unter Gasentwicklung.", "Es bildet eine blaue Lösung.", "Edle Metalle werden von verdünnten Halogen- und Schwefelsäuren nicht angegriffen.", "Was gilt für edle Metalle?")],
    ["Vorkommen", "Kupfer", "in der Natur", "gediegen oder als Erz", q("Wie kommt Kupfer in der Natur vor?", "Gediegen, aber auch als Erz, etwa im Kupferkies CuFeS₂.", "Immer nur gediegen.", "Nur als Chlorid im Meerwasser.", "Metalle findet man gediegen oder gebunden in Erzen.", "Zwei Vorkommen, ein Metall.")],
  ],
  check: q("Ein Metall reagiert nicht mit verdünnter Salzsäure. Wie stufst du es ein und wozu brauchst du diese Information?", "Als edles Metall; die Information hilft bei der Auswahl von Werkstoffen, weil edle Metalle kaum korrodieren, aber teuer sind.", "Als unedles Metall, weil es nicht reagiert.", "Die Information ist nicht wichtig.", "Das Reaktionsverhalten ist das Kriterium für edel und unedel.", "Wie definiert man edel?"),
  transfer: [
    q("Warum wird Kupfer für elektrische Leitungen verwendet, Eisen aber nur mit Beschichtung?", "Kupfer ist edel und bleibt blank; Eisen ist unedel und würde ohne Beschichtung korrodieren.", "Kupfer ist leichter als Eisen.", "Weil Eisen keine Elektronen leiten kann.", "Edle Metalle korrodieren nicht, unedle brauchen Schutz.", "Woran liegt der Unterschied?"),
    q("Aus einem Erz soll Kupfer gewonnen werden. Welcher Vorgang ist nötig?", "Die Reduktion: Cu²⁺ + 2 e⁻ → Cu, etwa mit Kohlenstoff als Reduktionsmittel.", "Die Oxidation von Kupfer zu Kupfer(II)-oxid.", "Eine Säure-Base-Reaktion mit Salzsäure.", "Aus Kupfer-Ionen entsteht Kupfer nur, wenn sie Elektronen aufnehmen.", "Wie heißt die passende Halbreaktion?"),
    q("Warum ist Aluminium trotz seiner Unedelheit im Alltag sehr robust?", "Es bildet sofort eine dünne, dichte Oxidschicht, die das Metall vor weiterem Angriff schützt.", "Weil es leichter ist als Stahl.", "Weil es in Säuren nicht löslich ist.", "Die Passivschicht trennt das Metall vom Sauerstoff und Wasser.", "Was schützt das Aluminium?"),
  ],
  lab: makeLab("metall-saeure"),
  practice: metallsaeure,
});

// ─── Lektion 7: Korrosion und Kontaktkorrosion (ABU) ─────────────────────

reactionLesson(REDOX, {
  id: "korrosion-kontaktkorrosion",
  title: "Korrosion und Kontaktkorrosion",
  why: "An einer Weidezaunsäule aus Eisen siehst du braune Flecken, an einer Aluminiumschiene dagegen nicht. Die Vorgänge auf der Teilchenebene erklären, warum Eisen bei Feuchtigkeit rostet und warum ein falsch montiertes Zinkblech sich selbst opfert.",
  explanation: [
    "Korrosion ist die chemische Reaktion eines Metalls mit seiner Umgebung; bei Eisen führt sie zum Rost. Der Vorgang ist immer ein Redoxprozess auf der Teilchenebene: Das Metall wird oxidiert und gibt Elektronen ab, ein Stoff aus der Umgebung nimmt sie auf. Bei der Sauerstoffkorrosion in feuchter, neutraler Umgebung ist der Sauerstoff der Elektronenakzeptor: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻, während das Eisen die Elektronen liefert: Fe → Fe²⁺ + 2 e⁻. Aus dem entstehenden Eisen(II)-hydroxid entsteht durch weitere Oxidation der Rost (Fe₂O₃ · n H₂O).",
    "Bei der Säurekorrosion, etwa durch sauren Regen oder säurehaltigen Boden, übernimmt das Oxonium-Ion die Rolle des Akzeptors: 2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O. Auch hier ist das Metall der Elektronendonator. Das Donator-Akzeptor-Konzept beschreibt beide Vorgänge: Das Metall gibt Elektronen ab, die Umgebung nimmt sie auf. Weil beide Vorgänge Wasser brauchen, hilft Trockenhalten gegen Rost.",
    "Bei der Kontaktkorrosion liegen zwei Metalle mit leitendem Kontakt in derselben Feuchtigkeit nebeneinander. Dann wird das unedlere Metall zur Anode und korrodiert, das edlere zur Kathode: Die Elektronen fließen vom unedleren zum edleren Metall und werden dort aufgenommen. Steht Eisen mit Kupfer in Verbindung, rostet das Eisen, während das Kupfer geschützt bleibt. Aluminium steht in der Spannungsreihe vor Eisen, bildet aber eine dichte Oxidschicht, die den Angriff stark bremst.",
  ],
  example: "Ein Stahlgeländer an einem Bauernhof bekommt Braunrost, weil es ungeschützt im Freien steht: Der Regen liefert Wasser und Sauerstoff, das Eisen wird zu Fe²⁺ oxidiert, und aus Fe(OH)₂ entsteht Rost. Ein verzinktes Blech daneben ist geschützt: Solange die Zinkschicht intakt ist, wirkt sie als Barriere; wird sie verletzt, oxidiert das Zink und schützt das Eisen in der Umgebung der Schadensstelle, und dort kann sich weißer Rost aus Zinkhydroxid und Zinkcarbonat bilden. Kupfer neben Eisen zu montieren ist falsch: Das Eisen wird zur Anode und rostet schneller, als es allein gerostet wäre.",
  rule: "Korrosion ist ein Elektronenübergang: Das Metall ist der Donator, Sauerstoff oder H₃O⁺ der Akzeptor. Bei Kontakt korrodiert das unedlere Metall; es zu schützen ist der sichere Weg.",
  terms: [
    ["Sauerstoffkorrosion", "Fe → Fe²⁺ + 2 e⁻ · O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻", "Anode und Kathode in feuchter Umgebung"],
    ["Säurekorrosion", "Fe → Fe²⁺ + 2 e⁻ · 2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O", "Das Oxonium-Ion ist der Elektronenakzeptor"],
    ["Kontaktkorrosion", "Verdrängungsreaktion: Fe + Cu²⁺ → Fe²⁺ + Cu", "Das unedlere Metall opfert sich"],
  ],
  scenes: [
    ["Sauerstoffkorrosion", "Fe in feuchter Luft", "Anode", "Fe → Fe²⁺ + 2 e⁻", q("Welcher Vorgang läuft am Eisen in feuchter Luft ab?", "Das Eisen wird oxidiert: Fe → Fe²⁺ + 2 e⁻; der Sauerstoff nimmt die Elektronen auf.", "Der Sauerstoff wird oxidiert und das Eisen reduziert.", "Das Eisen nimmt Wasserstoff auf.", "Das Metall ist in der feuchten Umgebung der Elektronendonator.", "Wer gibt die Elektronen ab?")],
    ["Säurekorrosion", "saurer Regen", "Akzeptor", "2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O", q("Was ist bei der Säurekorrosion der Elektronenakzeptor?", "Das Oxonium-Ion: 2 H₃O⁺ + 2 e⁻ → H₂ + 2 H₂O.", "Der Sauerstoff.", "Das Wasser.", "In saurer Umgebung übernimmt das Oxonium-Ion die Rolle des Akzeptors.", "Welches Teilchen liegt in der Säure vor?")],
    ["Kontaktkorrosion", "Eisen neben Kupfer", "Anode", "Eisen (unedler)", q("Welches Metall korrodiert, wenn Eisen mit Kupfer in Kontakt steht?", "Das Eisen: Es ist das unedlere Metall und wird zur Anode.", "Das Kupfer, weil es den Kontakt verursacht.", "Beide gleich stark.", "In der Redoxreihe steht das edlere Metall weiter oben; das unedlere gibt die Elektronen ab.", "Welches Metall wird zur Anode?")],
  ],
  check: q("Ein eisernes Gitterrohr steht in feuchter Erde neben einer Kupferleitung. Wo setzt der Angriff an?", "Am Eisen: Es ist das unedlere Metall, gibt in der Kontaktkorrosion die Elektronen ab und rostet.", "Am Kupfer, weil Kupfer edler ist.", "An beiden gleich stark, weil beide Metalle leiten.", "In der Redoxreihe der Metalle steht das edlere Metall weiter oben; das unedlere wird zur Anode und korrodiert.", "Welches Metall wird zur Anode?"),
  transfer: [
    q("Warum rostet ein Eisenblech in trockener Halle kaum, obwohl es dort auch Sauerstoff gibt?", "Weil zur Korrosion neben Sauerstoff auch Feuchtigkeit nötig ist; ohne Wasser läuft der Vorgang nicht ab.", "Weil Sauerstoff Eisen nicht angreift.", "Weil trockene Luft keinen Sauerstoff enthält.", "Die Elektrodenreaktion braucht den Elektrolyten Wasser.", "Welche Bedingung fehlt?"),
    q("Ein Techniker soll ein Kupferrohr an ein Eisengebinde anschließen. Was empfiehlt der Korrosionsschutz?", "Zwischen die Metalle eine isolierende Manschette setzen oder das unedlere Metall (Eisen) schützen, damit sie nicht direkt Kontakt haben.", "Nichts, beides ist unbedenklich.", "Das Kupfer mit einer Kupferschicht überziehen.", "Getrennte Metalle können sich nicht gegenseitig beeinflussen.", "Was verhindert die Kontaktkorrosion?"),
    q("Welche Aussage zum Donator-Akzeptor-Konzept bei der Korrosion ist richtig?", "Das Metall ist der Elektronendonator, Sauerstoff oder das Oxonium-Ion ist der Elektronenakzeptor.", "Das Metall ist der Elektronenakzeptor, weil es oxidiert wird.", "Bei der Korrosion werden keine Elektronen übertragen.", "Oxidation und Reduktion sind dasselbe.", "Oxidation heißt: Elektronen abgeben."),
  ],
  lab: makeLab("korrosion"),
  bindings: { ABU: 4 },
});

// ─── Lektion 8: Korrosionsschutz (ABU) ───────────────────────────────────

reactionLesson(REDOX, {
  id: "korrosionsschutz",
  title: "Korrosionsschutz: passiv und aktiv",
  why: "Ein durchgerosteter Traktorrahmen wird ersetzt statt repariert. Passive und aktive Schutzmaßnahmen entscheiden deshalb über die Betriebskosten eines Betriebs.",
  explanation: [
    "Der passive Korrosionsschutz trennt das Metall von der angreifenden Umgebung: Lack, Kunststoffbeschichtung, Emaillierung, Verzinkung, Verchromung oder Aufbringen von Aluminium. Der Überzug muss lückenlos und fest haften. Ein Kratzer in der Beschichtung wird zur Angriffsstelle, weil dort das Metall wieder mit Sauerstoff und Wasser in Kontakt kommt.",
    "Der aktive Korrosionsschutz sorgt dafür, dass ein unedles Metall selbst bewusst oxidiert wird. Bei der Opferanode wird ein unedleres Metall, etwa Zink an einem Stahlbauteil, angeschlossen: Es ist die Anode, korrodiert zuerst und schützt das Stahlbauteil, solange die Opferanode vorhanden ist. Beim kathodischen Korrosionsschutz wird das zu schützende Metall mit einem äußeren Stromgenerator zur Kathode gemacht, sodass es gar nicht erst oxidiert. Eine Zinkschicht wirkt übrigens doppelt: als Barriere und als Opferanode, solange das Zink vorhanden ist.",
    "Die Wahl muss ökonomisch begründet werden. Ein Überzug ist günstig, hält aber nur so lange wie die Beschichtung; eine Opferanode schützt große unbeschichtete Flächen wie Schiffe, Rohrleitungen oder Wassertanks, muss aber in festen Abständen erneuert werden. Nicht der Anschaffungspreis allein entscheidet, sondern die erwartete Lebensdauer, die aggressive Umgebung und die Kontrolle der Anlage. In der Abschlussprüfung wird eine solche Bewertung mit Kriterien, Alternativen und Begründung verlangt.",
  ],
  example: "Ein verzinktes Blech an einem Zaunpfosten: Solange die Zinkschicht intakt ist, schützt sie passiv als Barriere; wird sie verletzt, schützt das Zink in der Umgebung das Eisen aktiv, sodass der Schaden mit der Zeit über das Zink wandert. An einem Wassertank mit Innenbeschichtung ist die Beschichtung nach einigen Jahren porös — hier ist eine Opferanode die bessere Wahl: Sie wird in festen Abständen erneuert, während ein durchgerosteter Tank jedes Jahr repariert werden müsste.",
  rule: "Passiver Schutz trennt ab (Überzug), aktiver Schutz opfert ein unedles Metall (Opferanode) oder erzwingt die Kathode (Fremdstrom). Die Wahl begründet man mit Lebensdauer, Umgebung und Kosten.",
  terms: [
    ["Passiver Korrosionsschutz", "Lack · Emaillierung · Verzinkung · Verchromung", "trennt das Metall vom Elektrolyten"],
    ["Opferanode", "Zn → Zn²⁺ + 2 e⁻", "schützt das edlere Bauteil, solange sie vorhanden ist"],
    ["Kathodischer Korrosionsschutz", "Fremdstrom: Das Bauteil wird zur Kathode", "das Metall wird gar nicht oxidiert"],
  ],
  scenes: [
    ["Ursache", "feuchte, saure Umgebung", "Vorgang", "Metall wird oxidiert", q("Was ist die Ursache der Korrosion an einem ungeschützten Stahlteil im Freien?", "Feuchtigkeit und Sauerstoff (oder Säure) greifen das Metall an; es wird oxidiert.", "Nur die Sonne wärmt das Metall auf.", "Die Luftdruckänderung.", "Korrosion braucht den Elektrolyten Wasser und einen Elektronenakzeptor.", "Welche Bedingungen braucht der Vorgang?")],
    ["Passiver Schutz", "Lack auf Stahl", "Wirkung", "Metall vom Wasser getrennt", q("Wie wirkt eine intakte Lackschicht?", "Sie trennt das Metall von Wasser und Sauerstoff, sodass kein Elektronenübergang stattfindet.", "Sie macht das Metall edel.", "Sie beschleunigt die Oxidation.", "Ohne Kontakt mit dem Elektrolyten kann das Metall nicht korrodieren.", "Was verhindert die Beschichtung?")],
    ["Aktiver Schutz", "Zink als Opferanode", "Wirkung", "Zink oxidiert zuerst", q("Wie schützt eine Opferanode aus Zink ein Stahlbauteil?", "Das Zink ist das unedlere Metall, es wird zur Anode oxidiert und schützt das Stahlbauteil, solange Zink vorhanden ist.", "Das Zink macht den Stahl edel.", "Das Zink gibt dem Stahl Elektronen.", "Die Opferanode opfert sich für das Bauteil.", "Welches Metall opfert sich?")],
  ],
  check: q("Ein Wasserbehälter aus Stahl ist innen beschichtet, die Beschichtung wird aber porös. Welche Schutzart passt besser?", "Der aktive Korrosionsschutz mit Opferanoden, weil er auch am blanken Metall wirkt und regelmäßig erneuert werden kann.", "Eine dickere Lackschicht, weil sie poröser ist.", "Kein weiterer Schutz, weil die Anlage ohnehin bald ersetzt wird.", "Der aktive Schutz wirkt auch dort, wo die Barriere fehlt; er verlangt aber Wartung.", "Was wirkt auch ohne intakte Barriere?"),
  transfer: [
    q("Warum wirkt eine Zinkschicht sowohl passiv als auch aktiv?", "Sie trennt das Eisen von Wasser und Sauerstoff ab und oxidiert selbst, sobald sie verletzt ist.", "Weil Zink ein edles Metall ist.", "Weil Verzinkung billiger ist als Lack.", "Die Schicht wirkt als Barriere und zugleich als Opferanode.", "Zwei Wirkungen, ein Stoff?"),
    q("Ein Farmer vergleicht zwei Zaunanlagen: eine verzinkte, eine lackierte. Welche Frage muss er für die Wirtschaftlichkeit klären?", "Wie lange hält die Beschichtung im jeweiligen Boden, und wie oft muss erneuert werden, also Lebensdauer und Folgekosten.", "Welche Anlage ist schwerer.", "Welche Anlage ist heller.", "Die Bewertung braucht Kriterien wie Lebensdauer, Wartung und Kosten.", "Was macht eine Wirtschaftlichkeitsentscheidung?"),
    q("Beim kathodischen Korrosionsschutz wird das Bauteil an einen äußeren Stromgenerator angeschlossen. Welche Vorgänge finden am Bauteil statt?", "Keine Oxidation: Das Bauteil wird zur Kathode, an ihm werden Elektronen aufgenommen statt abgegeben.", "Es wird wie immer oxidiert, nur schneller.", "Es oxidiert und reduziert gleichzeitig.", "Als Kathode nimmt das Bauteil Elektronen auf und bleibt unverändert.", "Was macht eine Kathode?"),
  ],
  draw: korrosionsschutzZeichnung,
  bindings: { ABU: 4 },
});

// ─── Lektion 9: Elektrochemische Spannungsreihe ──────────────────────────

reactionLesson(REDOX, {
  id: "spannungsreihe",
  title: "Elektrochemische Spannungsreihe",
  why: "Eine Batterie liefert 1,5 V, ein Daniell-Element 1,10 V. Aus der Spannungsreihe kannst du vorhersagen, welche Reaktion abläuft und welche Spannung dabei herauskommt — auch für Metalle, die du nie im Labor getestet hast.",
  explanation: [
    "Die elektrochemische Spannungsreihe ordnet die Redoxpaare nach ihrem Standardpotential E°. Sie ist nach der Spannung geordnet, nicht nach dem Element: Ein Redoxpaar mit hohem E° nimmt leichter Elektronen auf (starker Elektronenakzeptor, edler), ein Redoxpaar mit niedrigem E° gibt leichter Elektronen ab (starker Elektronendonator, unedler).",
    "Aus der Spannungsreihe liest du Reaktionsgleichungen ab: Zwei Redoxpaare, die einander Elektronen übertragen können, bilden eine Redoxreaktion. Das Paar mit dem höheren Potential wird reduziert (Kathode), das mit dem niedrigeren Potential wird oxidiert (Anode). Die Zellspannung ist die Differenz der Standardpotentiale: U = E°(Kathode) − E°(Anode). Je weiter die Potentiale auseinanderliegen, desto größer ist U.",
    "Die Werte gelten für 25 °C und Standardbedingungen mit einer Konzentration von 1 mol/L; in der Praxis können Konzentration und Temperatur das Ergebnis verschieben. Die gerundeten Schulwerte reichen für die Rechnung: Zink (−0,76 V) und Kupfer (+0,34 V) liefern 1,10 V, Magnesium (−2,37 V) und Kupfer sogar 2,71 V. Wichtig ist außerdem, dass die Elektronenzahlen passen: Für Zink und Kupfer liefert jedes Atom zwei Elektronen, die Bilanz stimmt also ohne Brüche.",
  ],
  example: "Zink-Kupfer-Zelle: Die Anode ist Zink (E° = −0,76 V), weil es das niedrigere Potential hat; dort läuft Zn → Zn²⁺ + 2 e⁻ ab. Die Kathode ist Kupfer (E° = +0,34 V): Cu²⁺ + 2 e⁻ → Cu. Die Zellspannung ist U = 0,34 V − (−0,76 V) = 1,10 V. Silber (+0,80 V) und Zink (−0,76 V) liefern U = 0,80 V − (−0,76 V) = 1,56 V.",
  rule: "U = E°(Kathode) − E°(Anode). Das Redoxpaar mit dem höheren E° wird reduziert, das mit dem niedrigeren wird oxidiert.",
  terms: [
    ["Standardpotential E°", "Zn²⁺/Zn −0,76 V · Cu²⁺/Cu +0,34 V · Ag⁺/Ag +0,80 V", "gerundete Schulwerte bei 25 °C"],
    ["Zellspannung", "U = E°(Kathode) − E°(Anode)", "Differenz der Standardpotentiale"],
    ["Anode und Kathode", "Anode: Oxidation (−) · Kathode: Reduktion (+)", "in der galvanischen Zelle"],
  ],
  scenes: [
    ["Reaktion ableiten", "Zn und Cu²⁺", "E°", "Zn oxidiert, Cu²⁺ reduziert", q("Welche Reaktion läuft in einer Zelle aus Zink und Kupfer(II)-Ionen ab, wenn beide Potentiale bekannt sind?", "Zn + Cu²⁺ → Zn²⁺ + Cu: Das Zink hat das niedrigere Potential und wird oxidiert.", "Cu + Zn²⁺ → Cu²⁺ + Zn", "Beide Reaktionen laufen gleichzeitig ab.", "Das Redoxpaar mit dem höheren Potential nimmt die Elektronen auf; hier ist es Cu²⁺/Cu.", "Welches Potential ist höher?")],
    ["Zellspannung", "E°(Cu) = +0,34 V", "Differenz", "1,10 V", q("Wie hoch ist die Zellspannung einer Zelle aus Zink (−0,76 V) und Kupfer (+0,34 V)?", "1,10 V, denn U = 0,34 V − (−0,76 V).", "0,42 V, weil du das negative Vorzeichen des Zinkpotentials vergessen hast.", "1,56 V, weil du statt des Kupferpotentials das Silberpotential (+0,80 V) eingesetzt hast.", "Die Zellspannung ist die Differenz der Standardpotentiale: U = 0,34 V − (−0,76 V) = 1,10 V.", "Plus oder Minus?")],
    ["Einordnung", "Ag⁺/Ag: +0,80 V", "edel?", "ja, edel", q("Wie stufst du Silber nach seiner Stellung in der Spannungsreihe ein?", "Als edles Metall: Es hat ein hohes Standardpotential und nimmt deshalb leicht Elektronen auf.", "Als unedles Metall, weil es teuer ist.", "Als unedel, weil es in der Reihe weit oben steht.", "Ein hohes Standardpotential bedeutet: leicht Elektronenakzeptor, also edel.", "Was bedeutet ein hohes Potential?")],
  ],
  check: q("In einer Zelle liegt ein Redoxpaar mit dem Potential −0,44 V und eines mit +0,34 V. Welche Aussage ist richtig?", "Das Paar mit −0,44 V ist die Anode (Oxidation), das mit +0,34 V die Kathode (Reduktion); U = 0,78 V.", "Das Paar mit +0,34 V wird oxidiert.", "Beide Paare werden gleichzeitig reduziert.", "Das niedrigere Potential gibt die Elektronen ab, das höhere nimmt sie auf.", "Wer gibt die Elektronen ab?"),
  transfer: [
    q("Warum liefert eine Zelle aus Magnesium und Kupfer eine größere Spannung als eine aus Eisen und Kupfer?", "Weil das Magnesiumpotential (−2,37 V) weiter vom Kupferpotential (+0,34 V) entfernt ist als das Eisenpotential (−0,44 V).", "Weil Magnesium mehr Protonen hat.", "Weil Magnesium leichter ist.", "Die Zellspannung ist die Differenz der Potentiale; je größer der Abstand, desto größer U.", "Wie hängt U von den Potentialen ab?"),
    q("Du sollst aus der Spannungsreihe eine Reaktionsgleichung formulieren. Worauf achtest du zusätzlich zu den Potentialen?", "Auf die Elektronenzahlen: Beide Halbreaktionen müssen gleich viele Elektronen übertragen.", "Auf die Farbe der Metalle.", "Auf die Atommassen.", "Nur Potentialgleichungen sind nicht genug; die Elektronenbilanz muss passen.", "Was muss noch stimmen?"),
    q("Die Spannungsreihe ist nach Standardpotentialen geordnet. Was bedeutet das für die Reaktionsrichtung?", "Ein Redoxpaar kann nur mit einem Paar reagieren, das ein höheres Potential hat; die Richtung ergibt sich aus der Potentialdifferenz.", "Alle Reaktionen verlaufen in beide Richtungen gleich gut.", "Die Richtung hängt von der Konzentration ab, nicht vom Potential.", "Die Potentialdifferenz entscheidet über die Richtung.", "Was gibt die Differenz an?"),
  ],
  lab: makeLab("spannungsreihe"),
  practice: zellspannung,
});

// ─── Lektion 10: Galvanische Zelle ───────────────────────────────────────

reactionLesson(REDOX, {
  id: "galvanische-zelle",
  title: "Galvanische Zelle: Trennung von Oxidation und Reduktion",
  why: "Im Daniell-Element laufen zwei Reaktionen an zwei Orten ab, und dazwischen fließen Elektronen durch dein Messgerät. Genau diese Trennung macht aus chemischer Energie elektrische.",
  explanation: [
    "Eine galvanische Zelle trennt die beiden Vorgänge räumlich: In der Anode wird oxidiert, der Elektronendonator gibt seine Elektronen ab; in der Kathode wird reduziert, der Elektronenakzeptor nimmt sie auf. Beide Halbzellen sind durch einen Ionenleiter verbunden (Prinzip der galvanischen Zelle, meist eine Salzbrücke), der den Ladungsausgleich herstellt, ohne dass die Elektronen durch ihn fließen. Der äußere Stromkreis verbindet Anode und Kathode über den Verbraucher.",
    "Die Elektronen fließen im äußeren Stromkreis von der Anode zur Kathode. Im Elektrolyten wandern die Anionen zur Anode und die Kationen zur Kathode, damit sich in beiden Halbzellen keine Ladung staut. Ohne diese Ionenwanderung wäre der Stromfluss nach kurzer Zeit unterbrochen. Weil die beiden Vorgänge räumlich getrennt ablaufen, kann der Elektronenstrom genutzt werden: Die chemische Reaktionsenergie wird in elektrische Energie umgewandelt.",
    "Die Zellspannung U misst du mit einem Voltmeter zwischen den beiden Elektroden. Die gelieferte elektrische Arbeit berechnet sich aus Spannung, Stromstärke und Betriebsdauer: W = U · I · t, wobei t in Sekunden einzusetzen ist; das Ergebnis ist die geleistete Arbeit in Joule. Je größer die Stromstärke und je länger die Betriebsdauer, desto mehr elektrische Arbeit steht zur Verfügung — solange die Zelle nicht erschöpft ist.",
  ],
  example: "Daniell-Element aus Zink und Kupfer: U = 1,10 V. Bei einer Stromstärke von 0,50 A läuft es 900 s (15 min): W = 1,10 V · 0,50 A · 900 s = 495 J. In der Anode löst sich Zink zu Zn²⁺, an der Kathode schlägt sich Kupfer ab; die Salzbrücke transportiert die Ionen, damit die Ladung in beiden Bechern ausgeglichen bleibt.",
  rule: "Anode: Oxidation, Elektronen fließen ab. Kathode: Reduktion. Im Elektrolyten wandern die Anionen zur Anode und die Kationen zur Kathode. W = U · I · t.",
  terms: [
    ["Salzbrücke", "Kationen und Anionen wandern", "Ladungsausgleich, keine Elektronen"],
    ["Zellspannung", "U = E°(Kathode) − E°(Anode)", "mit dem Voltmeter messbar"],
    ["Elektrische Arbeit", "W = U · I · t", "t in Sekunden, W in Joule"],
  ],
  scenes: [
    ["Elektronenfluss", "Anode (Zn)", "Stromkreis", "Kathode (Cu)", q("In welche Richtung fließen die Elektronen im äußeren Stromkreis?", "Von der Anode zur Kathode, also vom Zink zum Kupfer.", "Von der Kathode zur Anode.", "Sie fließen durch die Salzbrücke.", "Nur die Anode gibt Elektronen ab; im äußeren Kreis laufen sie zur Kathode.", "Woher kommen die Elektronen?")],
    ["Ionenfluss", "Salzbrücke", "Zweck", "Ladungsausgleich", q("Warum braucht die galvanische Zelle eine Salzbrücke?", "Damit die Ladung in beiden Halbzellen ausgeglichen wird und der Stromfluss nicht durch Ladungsstau endet.", "Damit die Elektronen schneller fließen.", "Damit die Säure nicht verdünnt wird.", "Der Ionenleiter verhindert, dass sich an den Elektroden Ladungen aufbauen.", "Was passiert ohne Ionenleiter?")],
    ["Elektrische Arbeit", "U = 1,10 V, I = 0,50 A", "t = 900 s", "W = 495 J", q("Wie viel elektrische Arbeit liefert eine Zelle mit 1,10 V und 0,50 A in 900 s?", "495 J, denn W = U · I · t = 1,10 V · 0,50 A · 900 s.", "49,5 J, weil du mit 90 s statt 900 s gerechnet hast.", "495 W, weil du die Einheiten vertauscht hast.", "Spannung mal Stromstärke mal Zeit ergibt die Arbeit in Joule.", "Wie lautet die Formel?")],
  ],
  check: q("Warum ist die räumliche Trennung von Oxidation und Reduktion die Voraussetzung für die Nutzung der Reaktionsenergie?", "Weil nur bei getrennten Elektroden die Elektronen durch den äußeren Stromkreis fließen und als elektrische Energie genutzt werden können.", "Weil getrennte Elektroden die Reaktion schneller machen.", "Weil die Trennung die Spannung verringert.", "Getrennte Vorgänge erlauben den Elektronenfluss durch den Verbraucher.", "Wo fließen die Elektronen?"),
  transfer: [
    q("In einer Zelle wird der Stromfluss plötzlich schwächer, obwohl die Spannung gleich bleibt. Woran kann das liegen?", "An einer nachlassenden Ionenbeweglichkeit im Elektrolyten, etwa durch eine dichte Salzkruste in der Salzbrücke.", "Daran, dass die Elektronen langsamer werden.", "Daran, dass die Spannung absinkt.", "Der Ionenleiter ist der Engpass: Ladungsstau bremst den Strom.", "Welcher Vorgang hängt am Ionenleiter?"),
    q("Du misst an einer Zelle U = 1,24 V und I = 0,40 A und lässt sie 30 min laufen. Wie viel elektrische Arbeit wurde geliefert?", "892,8 J, denn W = 1,24 V · 0,40 A · 1800 s.", "892,8 W.", "2232 J, weil du die Zeit falsch umrechnen musst.", "U · I · t mit t = 1800 s ergibt die Arbeit in Joule.", "Wie rechnest du?"),
    q("Eine Zelle wird stärker belastet: Die Stromstärke steigt, und zugleich sinkt die Zellspannung. Warum wächst die elektrische Leistung P = U · I dabei nicht proportional mit der Stromstärke?", "Weil die Zellspannung unter der stärkeren Last sinkt: P = U · I ist das Produkt aus beiden Größen, und weil U fällt, wächst P langsamer als I.", "Weil die Stromstärke für die Leistung gar keine Rolle spielt.", "Weil die fallende Spannung die steigende Stromstärke genau ausgleicht, sodass die Leistung gleich bleibt.", "Die Leistung ist P = U · I: Steigt die Stromstärke, während die Zellspannung fällt, wächst P nur unterproportional, also langsamer als die Stromstärke.", "Wie wirken Spannung und Stromstärke auf P zusammen?"),
  ],
  lab: makeLab("galvanische-zelle"),
  practice: elektrischearbeit,
  extra: [elektronenmenge],
});

// ─── Lektion 11: Mobile Spannungsquellen ────────────────────────────────

reactionLesson(REDOX, {
  id: "batterien-akkus",
  title: "Mobile Spannungsquellen: Batterien und Akkus",
  why: "Dein Smartphone-Akku, der Traktorakku auf dem Hof und die Batterie im Rauchmelder arbeiten nach demselben Prinzip wie das Daniell-Element: Anode, Kathode, Ionenleiter — nur mit dem Unterschied, dass ein Akku wieder aufladbar ist.",
  explanation: [
    "Eine mobile Spannungsquelle ist eine galvanische Zelle, die als Verbraucher Energie liefert. Beim Entladen läuft die freiwillige Redoxreaktion ab: An der Anode wird oxidiert, an der Kathode reduziert, und die Elektronen fließen durch das angeschlossene Gerät. Die chemische Reaktionsenergie wird dabei in elektrische Energie umgewandelt — dieselbe Umwandlung wie im Daniell-Element.",
    "Der Unterschied zwischen Batterie und Akku liegt in der Umkehrbarkeit: Bei einer Batterie (Primärzelle) läuft die Reaktion nur in eine Richtung; die entladene Zelle wird entsorgt. Bei einem Akkumulator lässt sich die Rückreaktion erzwingen: Beim Aufladen wird mit einer äußeren Stromquelle die Gegenreaktion erzwungen, sodass die beim Entladen entstandenen Produkte wieder in die Ausgangsstoffe zurückgeführt werden. Das ist die Elektrolyse, die im Chemie 11 schon vorkam: Laden ist eine erzwungene Redoxreaktion, Entladen die freiwillige.",
    "Schulbeispiel für einen Akkumulator ist der Bleiakkumulator: Beim Entladen wird an der negativen Elektrode Blei oxidiert (Pb + SO₄²⁻ → PbSO₄ + 2 e⁻) und an der positiven Elektrode Bleioxid reduziert (PbO₂ + 4 H₃O⁺ + SO₄²⁻ + 2 e⁻ → PbSO₄ + 6 H₂O); die Gesamtreaktion lautet Pb + PbO₂ + 2 SO₄²⁻ + 4 H₃O⁺ → 2 PbSO₄ + 6 H₂O, in der Schwefelsäure geschrieben Pb + PbO₂ + 2 H₂SO₄ → 2 PbSO₄ + 2 H₂O: Die 4 H₃O⁺ und die 2 SO₄²⁻ ergeben zusammen 2 H₂SO₄ + 4 H₂O, und diese vier Wassermoleküle kürzt man auf beiden Seiten weg — deshalb stehen rechts 2 statt 6 H₂O. Beim Aufladen laufen beide Vorgänge rückwärts. Für den Einsatz entscheidend sind Spannung, Kapazität und Belastbarkeit; beim Arbeiten mit Zellen gelten außerdem die Sicherheitsregeln, denn beschädigte oder überhitzte Lithiumzellen können einen Brand verursachen.",
  ],
  example: "Beim Entladen eines Bleiakkumulators sinkt die Spannung, weil die Edukte Pb und PbO₂ zu PbSO₄ umgesetzt werden und die aktive Masse abnimmt. Beim Laden wird mit einem Ladegerät die Rückreaktion erzwungen; die Spannung steigt wieder, weil PbSO₄ zu Pb und PbO₂ zurückgeführt wird. Am Akku ändert sich also nichts an der Elektrodenreaktion — nur die Richtung.",
  rule: "Entladen ist die freiwillige Redoxreaktion (chemische → elektrische Energie), Laden ist die erzwungene Gegenreaktion (elektrische → chemische Energie). Anode und Kathode wechseln dabei ihre Rollen.",
  terms: [
    ["Entladen", "Zn → Zn²⁺ + 2 e⁻ (Anode)", "freiwillige Redoxreaktion, liefert Energie"],
    ["Laden", "Zn²⁺ + 2 e⁻ → Zn (Kathode)", "Elektrolyse, erzwingt die Rückreaktion"],
    ["Bleiakkumulator", "Pb + PbO₂ + 2 H₂SO₄ → 2 PbSO₄ + 2 H₂O", "beim Entladen; beim Laden rückwärts"],
  ],
  scenes: [
    ["Entladen", "galvanische Zelle", "Elektronenfluss", "Anode → Kathode", q("Was passiert beim Entladen einer Batterie an den Elektroden?", "An der Anode wird oxidiert, an der Kathode reduziert; die Elektronen fließen durch das Gerät.", "Beide Elektroden werden oxidiert.", "Die Elektronen fließen von der Kathode zur Anode.", "Beim Entladen läuft die freiwillige Redoxreaktion ab.", "Welche Richtung hat der Elektronenfluss?")],
    ["Laden", "äußere Stromquelle", "Vorgang", "erzwungene Rückreaktion", q("Wie entsteht beim Laden der Ausgangsstoff zurück?", "Das Ladegerät erzwingt die Rückreaktion der Redoxreaktion, also eine Elektrolyse.", "Der Ausgangsstoff bildet sich von selbst.", "Durch Erhitzen des Akkus.", "Laden ist die erzwungene Gegenrichtung der Redoxreaktion.", "Wer liefert die Energie für das Laden?")],
    ["Batterie oder Akku", "Primärzelle", "Rückreaktion", "nicht möglich", q("Warum wird eine Batterie nach dem Entladen entsorgt, ein Akku aber wieder geladen?", "Bei der Batterie lässt sich die Reaktion nicht umkehren, beim Akku kann die Rückreaktion erzwungen werden.", "Weil Akkus mehr Energie speichern.", "Weil Batterien leichter sind.", "Nur der Akkumulator lässt sich durch Elektrolyse aufladen.", "Was unterscheidet beide?")],
  ],
  check: q("Eine Batterie liefert beim Entladen 1,5 V. Was passiert mit den Elektronen am Pluspol?", "Sie werden dort aufgenommen: Am Pluspol (Kathode) findet die Reduktion statt.", "Sie werden dort abgegeben, es findet die Oxidation statt.", "Sie bleiben im Gerät gespeichert.", "Der Pluspol ist die Kathode, also der Elektronenakzeptor.", "Welche Rolle hat der Pluspol?"),
  transfer: [
    q("Warum nennt man das Ladegerät eine Quelle für eine erzwungene Reaktion und die Batterie eine Quelle für eine freiwillige?", "Weil beim Laden eine äußere Spannung die Richtung der Redoxreaktion umkehrt, beim Entladen die freiwillige Richtung abläuft.", "Weil Batterien eine größere Spannung liefern.", "Weil Akkus keine Elektronen transportieren.", "Laden ist Elektrolyse, Entladen ist die spontane Gegenrichtung.", "Was unterscheidet die beiden Richtungen?"),
    q("In einer Tabelle steht: Akku entladen 12 V, laden 13,8 V. Was bedeutet die höhere Ladespannung?", "Sie muss höher sein, damit die Rückreaktion erzwungen werden kann; beim Entladen sinkt die Spannung, weil die Edukte verbraucht werden.", "Der Akku ist beim Laden kaputt.", "Der Akku liefert beim Laden mehr Energie als beim Entladen.", "Die Ladespannung muss über der Spannung der Zelle liegen, damit die Rückreaktion abläuft.", "Warum lädt man mit höherer Spannung?"),
    q("Welche Vorgänge laufen beim Entladen eines Bleiakkumulators an den beiden Elektroden ab, und was entsteht dabei?", "An der negativen Elektrode wird Blei zu Blei(II)-sulfat oxidiert, an der positiven wird Bleioxid zu Blei(II)-sulfat reduziert; die Schwefelsäure wird verbraucht.", "An beiden Elektroden entsteht Wasserstoff.", "Es entstehen Blei(II)-oxid und Schwefeldioxid.", "Beim Entladen werden die Edukte Pb und PbO₂ zu PbSO₄ umgesetzt.", "Welche Produkte entstehen?"),
  ],
  draw: spannungsquelleZeichnung,
});

