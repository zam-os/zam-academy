import { ionChargeTask, nucleons, unpaired, valence } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const ATOMBAU = reactionStage(
  "atombau",
  2,
  "Aufbau des Periodensystems",
  "Atomkern, Isotope, Energiestufen, Orbitale und Ionenladungen",
  "#1d4ed8",
  "⚛",
  { T: 2, ABU: 2, GH: 2 },
  "Atomarchitekt",
);

reactionLesson(ATOMBAU, {
  id: "atombau-isotope",
  title: "Atomkern, Atomhülle und Isotope",
  why: "Die C-14-Methode datiert Mumien, Deuterium steckt in schwerem Wasser. Beides sind Kohlenstoff und Wasserstoff, nur mit anderen Kernen. Das Periodensystem verrät dir, was in jedem Atom steckt.",
  explanation: [
    "Ein Atom besteht aus dem Atomkern mit positiv geladenen Protonen und ungeladenen Neutronen und aus der Atomhülle mit negativ geladenen Elektronen. Protonen und Neutronen (Nukleonen) haben fast dieselbe Masse, etwa 1 u; ein Elektron ist rund 1800-mal leichter. Fast die ganze Masse sitzt also im winzigen Kern.",
    "Die Kernladungszahl Z (Protonenzahl) legt das Element fest und ist seine Ordnungszahl im Periodensystem. Im neutralen Atom ist die Zahl der Elektronen gleich Z. Die Nukleonenzahl A ist die Summe aus Protonen und Neutronen; die Neutronenzahl ist also N = A − Z. Man schreibt A oben und Z unten links vor das Elementsymbol: ¹²₆C.",
    "Isotope sind Atome desselben Elements mit verschiedener Neutronenzahl. Sie verhalten sich chemisch gleich, weil die Elektronenhülle gleich ist, unterscheiden sich aber in der Masse und manche in der Stabilität. Die Atommasse im Periodensystem ist ein Mittelwert über die natürliche Isotopenmischung: Chlor besteht zu rund drei Vierteln aus Chlor-35 und zu einem Viertel aus Chlor-37, deshalb steht dort 35,45 u.",
  ],
  example: "Kohlenstoff-14: Z = 6, also 6 Protonen und im neutralen Atom 6 Elektronen. A = 14, also N = 14 − 6 = 8 Neutronen. Kohlenstoff-12 hat nur 6 Neutronen. Beide bilden Kohlenstoffdioxid, aber C-14 zerfällt radioaktiv.",
  rule: "Z = Protonenzahl = Ordnungszahl; A = Z + N. Isotope: gleiches Z, verschiedenes N.",
  terms: [
    ["Neutronenzahl", "N = A − Z", "A Nukleonenzahl, Z Kernladungszahl"],
    ["Isotopenschreibweise", "³⁷₁₇Cl: Chlor-37", "Nukleonenzahl A oben, Kernladungszahl Z unten links vor dem Symbol"],
    ["Elementarteilchen", "Proton (+1, etwa 1 u) · Neutron (0, etwa 1 u) · Elektron (−1, fast masselos)", "Ladung und Masse"],
  ],
  scenes: [
    ["Element bestimmen", "17 Protonen", "Periodensystem", "Chlor", q("Was legt fest, dass ein Atom ein Chlor-Atom ist?", "Die Zahl der Protonen: 17.", "Die Zahl der Neutronen: 18 oder 20.", "Die Masse von 35,45 u.", "Die Kernladungszahl bestimmt das Element; die Neutronenzahl kann variieren.", "Was ist bei allen Chlor-Isotopen gleich?")],
    ["Isotop", "¹H und ²H", "Unterschied", "ein Neutron", q("Worin unterscheiden sich Wasserstoff-1 und Deuterium?", "In der Zahl der Neutronen.", "In der Zahl der Protonen.", "In der Zahl der Elektronen im neutralen Atom.", "Isotope haben gleich viele Protonen und Elektronen, aber verschieden viele Neutronen.", "Was bedeutet „gleiches Element“?")],
    ["Atommasse", "Chlor: 35,45 u", "Mittelwert", "Isotopenmischung", q("Warum ist die Atommasse von Chlor keine ganze Zahl?", "Sie mittelt über die natürliche Mischung von Chlor-35 und Chlor-37.", "Ein Chlor-Atom hat ein halbes Neutron.", "Elektronen haben genau 0,45 u.", "Kein Atom hat halbe Nukleonen; der Wert ist ein gewichteter Mittelwert.", "Gibt es halbe Teilchen?")],
  ],
  check: q("Wie viele Neutronen hat ein Atom ³⁷₁₇Cl?", "20", "17", "37", "N = A − Z = 37 − 17.", "Ziehe die Protonen von den Nukleonen ab."),
  transfer: [
    q("Warum reagieren Chlor-35 und Chlor-37 chemisch gleich?", "Sie haben dieselbe Elektronenhülle.", "Sie haben dieselbe Masse.", "Neutronen bestimmen das Reaktionsverhalten.", "Chemische Reaktionen spielen sich in der Elektronenhülle ab.", "Welcher Teil des Atoms reagiert?"),
    q("Ein Teilchen hat 12 Protonen, 12 Neutronen und 10 Elektronen. Was ist es?", "Ein Magnesium-Ion Mg²⁺.", "Ein neutrales Magnesium-Atom.", "Ein Neon-Atom.", "12 Protonen heißt Magnesium; zwei Elektronen fehlen, also Ladung 2+.", "Vergleiche Protonen und Elektronen."),
  ],
  lab: makeLab("atomkern"),
  practice: nucleons,
});

reactionLesson(ATOMBAU, {
  id: "energiestufen-pse",
  title: "Energiestufenmodell und Aufbau des Periodensystems",
  why: "Warum stehen Natrium und Kalium untereinander und reagieren beide heftig mit Wasser? Die Antwort steckt in der Verteilung ihrer Elektronen auf Energiestufen.",
  explanation: [
    "Im Energiestufenmodell befinden sich die Elektronen auf Energiestufen (Schalen) um den Kern. Je weiter außen eine Stufe liegt, desto energiereicher sind ihre Elektronen und desto leichter lassen sie sich abtrennen. Die erste Stufe fasst höchstens 2 Elektronen; für die Elemente bis Calcium fassen die zweite und dritte Stufe je 8, dann beginnt die vierte.",
    "Die Elektronen der äußersten Stufe heißen Valenzelektronen. Sie bestimmen, wie ein Atom reagiert. Atome mit gleich vielen Valenzelektronen verhalten sich ähnlich und stehen im Periodensystem in derselben Hauptgruppe: Die Hauptgruppennummer ist die Zahl der Valenzelektronen. Die Periode (Zeile) gibt an, wie viele Energiestufen besetzt sind.",
    "So erklärt das Modell den Aufbau des Periodensystems: Mit jeder Periode kommt eine Stufe hinzu, innerhalb der Periode wächst die Zahl der Valenzelektronen von 1 bis 8. Die Edelgase in der VIII. Hauptgruppe haben eine voll besetzte äußerste Stufe (Helium mit 2); sie reagieren kaum.",
  ],
  example: "Natrium (Z = 11): 2 · 8 · 1. Drei Stufen, also 3. Periode; ein Valenzelektron, also I. Hauptgruppe. Kalium (Z = 19): 2 · 8 · 8 · 1, ebenfalls ein Valenzelektron, eine Periode tiefer. Beide geben ihr Valenzelektron leicht ab.",
  rule: "Hauptgruppe = Zahl der Valenzelektronen, Periode = Zahl der besetzten Energiestufen. Gleiche Valenzelektronenzahl bedeutet ähnliches chemisches Verhalten.",
  terms: [
    ["Besetzung bis Z = 20", "1. Stufe 2 · 2. Stufe 8 · 3. Stufe 8 · 4. Stufe 2", "Elektronen je Energiestufe"],
    ["Valenzelektronen", "Elektronen der äußersten Energiestufe", "bestimmen das Reaktionsverhalten"],
  ],
  scenes: [
    ["Besetzung", "Schwefel, Z = 16", "verteilen", "2 · 8 · 6", q("Wie viele Valenzelektronen hat ein Schwefel-Atom?", "6", "16", "8", "Besetzung 2 · 8 · 6: Auf der äußersten Stufe stehen 6 Elektronen.", "Verteile 16 Elektronen auf die Stufen.")],
    ["Periode", "3 Stufen besetzt", "Zeile", "3. Periode", q("In welcher Periode steht ein Atom mit drei besetzten Energiestufen?", "In der 3. Periode.", "In der III. Hauptgruppe.", "In der 8. Periode.", "Die Periodennummer zählt die besetzten Stufen.", "Zeile oder Spalte?")],
    ["Edelgas", "Argon: 2 · 8 · 8", "äußerste Stufe", "voll besetzt", q("Warum reagiert Argon kaum?", "Seine äußerste Stufe ist mit 8 Elektronen voll besetzt.", "Es hat keine Elektronen.", "Es ist ein Metall.", "Eine volle Außenstufe (Edelgaskonfiguration) ist energetisch günstig.", "Was haben alle Edelgase gemeinsam?")],
  ],
  check: q("Welche Elemente verhalten sich chemisch ähnlich?", "Lithium und Natrium, beide mit einem Valenzelektron.", "Lithium und Beryllium, beide in der 2. Periode.", "Natrium und Magnesium, beide mit drei Stufen.", "Ähnliches Verhalten folgt aus gleicher Valenzelektronenzahl, also gleicher Hauptgruppe.", "Spalte oder Zeile?"),
  transfer: [
    q("Ein Element steht in der 2. Periode und der V. Hauptgruppe. Welches ist es?", "Stickstoff (2 · 5).", "Phosphor (2 · 8 · 5).", "Bor (2 · 3).", "Zwei Stufen, fünf Valenzelektronen: Z = 7.", "Zähle 2 + 5."),
    q("Warum lassen sich Valenzelektronen leichter abtrennen als innere Elektronen?", "Sie liegen auf einer energiereicheren Stufe weiter vom Kern entfernt.", "Sie haben eine positive Ladung.", "Sie sind schwerer als innere Elektronen.", "Je weiter außen, desto schwächer werden sie vom Kern gehalten.", "Wo sind die Elektronen am energiereichsten?"),
  ],
  lab: makeLab("schalenmodell"),
  practice: valence,
});

reactionLesson(ATOMBAU, {
  id: "orbitale-kaestchen",
  title: "Orbitalmodell und Kästchenschreibweise",
  why: "Warum bildet Stickstoff drei Bindungen und Sauerstoff zwei? Das Energiestufenmodell sagt es nicht genau; das Orbitalmodell zeigt, wie viele Elektronen ungepaart sind.",
  explanation: [
    "Im Orbitalmodell sind Elektronen keine Kügelchen auf Bahnen. Ein Orbital ist ein Raum, in dem sich ein Elektron mit großer Wahrscheinlichkeit aufhält. s-Orbitale sind kugelförmig, p-Orbitale hantelförmig; ab der zweiten Energiestufe gibt es zu einem s-Orbital drei gleichwertige p-Orbitale. In der Kästchenschreibweise ist jedes Orbital ein Kästchen und jedes Elektron ein Pfeil.",
    "Drei Regeln legen die Besetzung fest. Energieprinzip: Orbitale niedrigster Energie werden zuerst besetzt (1s, 2s, 2p, 3s, 3p, dann 4s). Pauli-Prinzip: Ein Orbital nimmt höchstens zwei Elektronen auf, und diese haben entgegengesetzten Spin (↑↓). Hund'sche Regel: Gleichwertige Orbitale werden erst einzeln mit parallelem Spin besetzt, bevor sich Paare bilden.",
    "Die Elektronenkonfiguration fasst die Besetzung zusammen, zum Beispiel 1s² 2s² 2p³ für Stickstoff. Bei Stickstoff, Sauerstoff, den Halogenen und ihren Homologen zeigt die Zahl der ungepaarten Valenzelektronen, wie viele Elektronenpaarbindungen ein Atom eingeht. Kohlenstoff hat im Grundzustand zwei ungepaarte Elektronen, bildet aber vier Bindungen: Ein 2s-Elektron wird in das leere 2p-Orbital angehoben (2s¹ 2p³), dann sind vier Elektronen ungepaart. Edelgase haben nur gepaarte Elektronen und voll besetzte s- und p-Orbitale der äußersten Stufe.",
  ],
  example: "Sauerstoff (Z = 8): 1s² 2s² 2p⁴. Die vier 2p-Elektronen verteilen sich so: zuerst je eines in die drei p-Kästchen, das vierte paart sich im ersten. Ergebnis: ein Paar und zwei ungepaarte Elektronen, deshalb bildet Sauerstoff im Wasser-Molekül zwei Bindungen.",
  rule: "Energieprinzip: von unten nach oben füllen. Pauli: höchstens zwei Elektronen je Orbital, entgegengesetzter Spin. Hund: gleichwertige Orbitale erst einzeln besetzen.",
  terms: [
    ["Reihenfolge der Besetzung", "1s → 2s → 2p → 3s → 3p → 4s", "bis Calcium (Z = 20)"],
    ["Orbitalformen", "s: kugelförmig · p: hantelförmig, drei je Stufe", "je Orbital höchstens 2 Elektronen"],
    ["Elektronenkonfiguration", "N: 1s² 2s² 2p³", "Hochzahl = Elektronen im Orbital-Niveau"],
  ],
  scenes: [
    ["Pauli-Prinzip", "1s mit ↑↑", "Regelverstoß", "↑↓", q("Was ist an einem Kästchen mit zwei parallelen Pfeilen ↑↑ falsch?", "Zwei Elektronen in einem Orbital müssen entgegengesetzten Spin haben.", "Ein Orbital darf nur ein Elektron haben.", "Nichts, parallele Spins sind Pflicht.", "Das Pauli-Prinzip verlangt ↑↓ im selben Orbital.", "Was besagt das Pauli-Prinzip?")],
    ["Hund'sche Regel", "Stickstoff 2p³", "besetzen", "↑ ↑ ↑", q("Wie verteilen sich drei Elektronen auf die drei 2p-Orbitale?", "Jedes Orbital bekommt ein Elektron mit parallelem Spin.", "Zwei paaren sich, eines bleibt allein.", "Alle drei gehen in ein Orbital.", "Gleichwertige Orbitale werden erst einzeln besetzt.", "Erst einzeln, dann paaren.")],
    ["Energieprinzip", "Kalium, Z = 19", "nächstes Orbital", "4s", q("In welches Orbital kommt das 19. Elektron des Kaliums?", "In das 4s-Orbital.", "In ein 3p-Orbital.", "In das 1s-Orbital.", "Nach 3p (voll bei Argon) folgt 4s als energieärmstes freies Orbital.", "Welche Orbitale sind bei Argon schon voll?")],
  ],
  check: q("Wie viele ungepaarte Elektronen hat ein Kohlenstoff-Atom im Grundzustand (1s² 2s² 2p²)?", "2", "4", "0", "Die zwei 2p-Elektronen besetzen nach Hund zwei verschiedene Orbitale. Vier Bindungen bildet Kohlenstoff erst, wenn ein 2s-Elektron in das leere 2p-Orbital angehoben wird.", "Verteile zwei Elektronen auf drei p-Kästchen."),
  transfer: [
    q("Warum zeigt die Konfiguration 1s² 2s² 2p⁶ eine Edelgaskonfiguration?", "Alle s- und p-Orbitale der äußersten Stufe sind voll besetzt.", "Es gibt genau ein ungepaartes Elektron.", "Das 3s-Orbital ist besetzt.", "Neon hat acht gepaarte Valenzelektronen.", "Zähle die Elektronen der zweiten Stufe."),
    q("Fluor hat 2p⁵. Wie viele Bindungen erwartest du nach der Zahl der ungepaarten Elektronen?", "Eine.", "Fünf.", "Drei.", "Fünf Elektronen auf drei Orbitale: zwei Paare und ein ungepaartes Elektron.", "Fülle erst einzeln, dann paaren."),
  ],
  lab: makeLab("kaestchen"),
  practice: unpaired,
});

reactionLesson(ATOMBAU, {
  id: "edelgas-ionenladung",
  title: "Edelgaskonfiguration und Ladung von Atom-Ionen",
  why: "Auf einer Mineralwasserflasche stehen Na⁺, Ca²⁺ und Cl⁻. Warum hat Natrium immer die Ladung +1 und Chlor −1? Das Periodensystem verrät es.",
  explanation: [
    "Atome der Hauptgruppen erreichen durch Abgabe oder Aufnahme von Elektronen die Elektronenkonfiguration des nächsten Edelgases. Dabei entstehen Atom-Ionen. Metallatome der I. bis III. Hauptgruppe geben ihre Valenzelektronen ab und bilden positiv geladene Kationen. Nichtmetallatome der V. bis VII. Hauptgruppe nehmen Elektronen auf, bis sie acht Valenzelektronen haben, und bilden negativ geladene Anionen.",
    "Die Ladungszahl ergibt sich aus dem Vergleich: Protonenzahl minus Elektronenzahl. Ein Natrium-Atom (11 Protonen) gibt ein Elektron ab, das Natrium-Ion hat 10 Elektronen und die Ladung 1+. Ein Sauerstoff-Atom (6 Valenzelektronen) nimmt 2 Elektronen auf, das Oxid-Ion hat die Ladung 2−. Die Protonenzahl ändert sich dabei nie.",
    "Daraus folgt eine Faustregel: Hauptgruppe I bis III ergibt die Ladung +1 bis +3, Hauptgruppe V bis VII ergibt −3 bis −1. Ionen haben andere Eigenschaften als die Atome: Natrium-Ionen in Kochsalz sind harmlos, Natrium-Metall reagiert heftig mit Wasser.",
  ],
  example: "Aluminium steht in der III. Hauptgruppe (2 · 8 · 3). Es gibt drei Valenzelektronen ab und erreicht 2 · 8 wie Neon: Al³⁺. Chlor steht in der VII. Hauptgruppe (2 · 8 · 7); es nimmt ein Elektron auf und erreicht 2 · 8 · 8 wie Argon: Cl⁻.",
  rule: "Ladungszahl = Protonen − Elektronen. Metalle der I. bis III. Hauptgruppe bilden Kationen (+1 bis +3), Nichtmetalle der V. bis VII. Hauptgruppe Anionen (−3 bis −1).",
  terms: [
    ["Ionenladung", "Ladungszahl = Z − Zahl der Elektronen", "Protonenzahl bleibt gleich"],
    ["Faustregel", "I: +1 · II: +2 · III: +3 · V: −3 · VI: −2 · VII: −1", "Hauptgruppe und Ionenladung"],
  ],
  scenes: [
    ["Kation", "Mg: 2 · 8 · 2", "2 e⁻ abgeben", "Mg²⁺", q("Welches Edelgas erreicht Magnesium als Ion?", "Neon (2 · 8).", "Argon (2 · 8 · 8).", "Helium (2).", "Nach Abgabe der zwei Valenzelektronen bleibt die Besetzung 2 · 8.", "Was bleibt nach der Abgabe übrig?")],
    ["Anion", "S: 2 · 8 · 6", "2 e⁻ aufnehmen", "S²⁻", q("Warum ist das Sulfid-Ion zweifach negativ?", "Schwefel nimmt zwei Elektronen auf, behält aber 16 Protonen.", "Schwefel gibt zwei Protonen ab.", "Schwefel gibt zwei Elektronen ab.", "16 Protonen und 18 Elektronen ergeben die Ladung 2−.", "Was ändert sich: Protonen oder Elektronen?")],
    ["Stoffe unterscheiden", "Natrium-Metall", "anderes Teilchen", "Na⁺ in Salz", q("Warum ist Na⁺ in Kochsalz harmlos, Natrium-Metall aber gefährlich?", "Ionen haben andere Eigenschaften als die Atome des Elements.", "Kochsalz enthält gar kein Natrium.", "Na⁺ ist radioaktiv abgeschirmt.", "Das Ion hat Edelgaskonfiguration und reagiert nicht mehr wie das Metall.", "Vergleiche die Elektronenhülle.")],
  ],
  check: q("Welche Ladung hat das Ion, das Stickstoff (V. Hauptgruppe) nach der Edelgasregel bildet?", "3−", "5+", "3+", "Stickstoff nimmt drei Elektronen auf, um acht Valenzelektronen zu erreichen.", "Abgeben oder aufnehmen: Was ist kürzer?"),
  transfer: [
    q("Kalium und Chlor bilden Ionen mit derselben Elektronenkonfiguration. Welcher?", "Der des Argons (2 · 8 · 8).", "Der des Neons (2 · 8).", "Der des Kryptons.", "K⁺ und Cl⁻ haben beide 18 Elektronen.", "Zähle die Elektronen der Ionen."),
    q("Warum bildet Kohlenstoff (IV. Hauptgruppe) üblicherweise keine einfachen Atom-Ionen?", "Vier Elektronen abzugeben oder aufzunehmen kostet zu viel Energie; Kohlenstoff bildet Elektronenpaarbindungen.", "Kohlenstoff hat keine Valenzelektronen.", "Kohlenstoff ist ein Edelgas.", "In der Mitte der Periode ist der Weg zur Edelgaskonfiguration über Ionen zu weit.", "Wie viele Elektronen müssten wandern?"),
  ],
  lab: makeLab("ionenladung"),
  practice: ionChargeTask,
});
