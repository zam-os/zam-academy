import { STEMS, sub } from "../chemistry/model";
import { deltaEnTask, totalValence } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import type { ExerciseGenerator } from "../model/types";
import { choiceField, numberField, withSlips } from "./helpers";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const MOLEKUELE = reactionStage(
  "molekuele",
  4,
  "Molekulare Stoffe und Elektronenpaarbindung",
  "Valenzstrichformeln, Nomenklatur, räumlicher Bau, Polarität und zwischenmolekulare Wechselwirkungen",
  "#6b3db2",
  "⌬",
  { T: 4, ABU: 4, GH: 4 },
  "Molekülbauer",
);

const CLASSES = [
  { name: "Alkan", ending: "an", h: (n: number) => 2 * n + 2, general: "CₙH₂ₙ₊₂" },
  { name: "Alken", ending: "en", h: (n: number) => 2 * n, general: "CₙH₂ₙ" },
  { name: "Alkin", ending: "in", h: (n: number) => 2 * n - 2, general: "CₙH₂ₙ₋₂" },
];

/** Hydrogen atoms from the general formula (Level 1) and the class from a formula (Level 2). */
const hydrogens: ExerciseGenerator = {
  id: "kw-formeln",
  make(rng, level) {
    const k = rng.int(0, 2);
    const cls = CLASSES[k];
    const n = rng.int(2, 8);
    const name = n <= 3 || k === 0 ? `${STEMS[n - 1]}${cls.ending}` : `${STEMS[n - 1]}-1-${cls.ending}`;
    if (level === 1) {
      return {
        prompt: `Wie viele Wasserstoff-Atome hat ein Molekül ${name}?`,
        given: [`Stoffklasse: ${cls.name}`, `allgemeine Formel: ${cls.general}`, `C-Atome: n = ${n}`],
        formulaHint: "Setze n in die allgemeine Formel ein.",
        fields: [withSlips(numberField("H-Atome:", cls.h(n), "", 0), [2 * n + 2, "Das gilt nur für Alkane. Jede Mehrfachbindung kostet zwei H-Atome."])],
        steps: [`${cls.general} mit n = ${n}`, `H = ${cls.h(n)}`, `<strong>C${sub(n)}H${sub(cls.h(n))}</strong>`],
      };
    }
    return {
      prompt: `Ein kettenförmiger, unverzweigter Kohlenwasserstoff hat die Summenformel C${sub(n)}H${sub(cls.h(n))} und höchstens eine Mehrfachbindung. Zu welcher Stoffklasse gehört er, und wie viele C-Atome hat seine Hauptkette?`,
      given: [],
      fields: [
        choiceField(rng, "Stoffklasse", cls.name, CLASSES.filter((c) => c !== cls).map((c) => c.name)),
        numberField("C-Atome:", n, "", 0),
      ],
      steps: [`Vergleiche: Alkan C${sub(n)}H${sub(2 * n + 2)}, Alken C${sub(n)}H${sub(2 * n)}, Alkin C${sub(n)}H${sub(2 * n - 2)}.`, `C${sub(n)}H${sub(cls.h(n))} passt zu ${cls.general}.`, `<strong>${cls.name} mit ${n} C-Atomen, z. B. ${name}</strong>`],
    };
  },
};

reactionLesson(MOLEKUELE, {
  id: "elektronenpaarbindung",
  title: "Moleküle durch gemeinsame Elektronenpaare",
  why: "Sauerstoff, Stickstoff und Wasser bestehen aus Molekülen, nicht aus Ionen. Nichtmetallatome erreichen die Edelgaskonfiguration auf andere Weise: Sie teilen Elektronen.",
  explanation: [
    "Treffen zwei Nichtmetallatome aufeinander, kann keines dem anderen Elektronen abnehmen. Stattdessen überlappen ihre Orbitale mit je einem ungepaarten Elektron, und die Atome nutzen das entstehende Elektronenpaar gemeinsam. Dieses bindende Elektronenpaar zählt für beide Atome. So erreichen beide die Edelgaskonfiguration: acht Elektronen um jedes Atom, beim Wasserstoff zwei.",
    "Teilen zwei Atome ein Elektronenpaar, entsteht eine Einfachbindung (H–H, Cl–Cl). Reicht das nicht für die Edelgaskonfiguration, bilden sich Mehrfachbindungen: zwei gemeinsame Paare in einer Doppelbindung (O=O), drei in einer Dreifachbindung (N≡N). Mehrfachbindungen sind kürzer und stärker als Einfachbindungen.",
    "Die Zahl der Bindungen, die ein Atom eingeht, entspricht meist der Zahl seiner ungepaarten Valenzelektronen: Wasserstoff eine, Sauerstoff zwei, Stickstoff drei. Kohlenstoff bildet vier, weil ein 2s-Elektron in das leere 2p-Orbital angehoben wird; dann hat er vier ungepaarte Elektronen. Die nicht an Bindungen beteiligten Elektronenpaare heißen nichtbindende oder freie Elektronenpaare.",
  ],
  example: "Stickstoff hat fünf Valenzelektronen. Mit einer Einfachbindung hätte jedes N-Atom nur 6 Elektronen, mit einer Doppelbindung 7. Erst drei gemeinsame Elektronenpaare (N≡N) geben jedem Atom 8 Elektronen: drei bindende Paare plus ein freies Paar.",
  rule: "Elektronenpaarbindung: Nichtmetallatome teilen Elektronenpaare, bis jedes Atom Edelgaskonfiguration erreicht (8 Elektronen, Wasserstoff 2). Gemeinsame Elektronen zählen für beide Atome.",
  terms: [
    ["Einfach-, Doppel-, Dreifachbindung", "H–H · O=O · N≡N", "ein, zwei oder drei bindende Elektronenpaare"],
    ["Bindigkeit", "H 1 · O 2 · N 3 · C 4", "Zahl der Bindungen eines Atoms"],
  ],
  scenes: [
    ["Wasserstoff", "H· + ·H", "ein Paar teilen", "H–H", q("Warum reicht beim Wasserstoff-Molekül eine Einfachbindung?", "Jedes H-Atom hat damit zwei Elektronen wie Helium.", "Wasserstoff braucht acht Elektronen.", "Wasserstoff bildet nie Bindungen.", "Für die erste Energiestufe ist die Edelgaskonfiguration mit 2 Elektronen erreicht.", "Welches Edelgas ist das Ziel?")],
    ["Sauerstoff", "zwei O-Atome", "zwei Paare teilen", "O=O", q("Wie viele Elektronen hat jedes O-Atom im O₂-Molekül um sich?", "Acht: vier bindende und vier aus zwei freien Paaren.", "Sechs: nur die eigenen Valenzelektronen.", "Zwölf: alle Elektronen beider Atome.", "Die vier bindenden Elektronen zählen für beide Atome.", "Gemeinsame Elektronen zählen doppelt.")],
    ["Wasser", "O und 2 H", "zwei Einfachbindungen", "H–O–H", q("Warum bindet ein Sauerstoff-Atom genau zwei Wasserstoff-Atome?", "Es hat zwei ungepaarte Valenzelektronen und braucht zwei Elektronen bis zur Achterschale.", "Weil Wasser zwei Wasserstoff-Atome enthalten muss.", "Weil Sauerstoff zwei Protonen abgibt.", "Die Bindigkeit folgt aus den ungepaarten Elektronen.", "Wie viele Elektronen fehlen dem O-Atom?")],
  ],
  check: q("Welche Bindung liegt im Stickstoff-Molekül vor?", "Eine Dreifachbindung mit drei gemeinsamen Elektronenpaaren.", "Eine Ionenbindung zwischen N⁺ und N⁻.", "Eine Einfachbindung mit drei freien Paaren je Atom.", "Nur drei gemeinsame Paare geben jedem N-Atom acht Elektronen.", "Zähle die Elektronen um jedes Atom."),
  transfer: [
    q("Warum bilden Natrium und Chlor eine Ionenbindung, Chlor und Chlor aber eine Elektronenpaarbindung?", "Zwischen zwei Nichtmetallatomen kann keines dem anderen ein Elektron ganz abnehmen.", "Chlor kann keine Ionen bilden.", "Natrium hat keine Valenzelektronen.", "Elektronenpaarbindungen entstehen zwischen Nichtmetallatomen mit ähnlicher Anziehung auf Elektronen.", "Wer gibt ab, wer nimmt auf?"),
    q("Kohlenstoff bildet im Methan-Molekül CH₄ vier Bindungen. Wie viele freie Elektronenpaare hat das C-Atom?", "Keines.", "Zwei.", "Vier.", "Alle vier Valenzelektronen sind in Bindungen; 4 bindende Paare ergeben 8 Elektronen.", "Wie viele Valenzelektronen hat C?"),
  ],
  lab: makeLab("bindungsbaukasten"),
});

reactionLesson(MOLEKUELE, {
  id: "valenzstrichformeln",
  title: "Valenzstrichformeln, Formalladung und Mesomerie",
  why: "Ozon in der Stratosphäre, Ammonium im Dünger und Schwefeltrioxid bei der Schwefelsäureherstellung: Für jedes Teilchen findest du mit einem festen Verfahren die richtige Valenzstrichformel.",
  explanation: [
    "So stellst du eine Valenzstrichformel auf: 1. Valenzelektronen aller Atome addieren; bei Anionen die Ladung addieren, bei Kationen abziehen. 2. Durch zwei teilen: So viele Striche (Elektronenpaare) hat die Formel. 3. Das Zentralatom mit Einfachbindungen mit den Nachbaratomen verbinden. 4. Die restlichen Paare als freie Elektronenpaare so verteilen, dass jedes Atom die Edelgasregel erfüllt. 5. Fehlen Elektronen am Zentralatom, freie Paare der Nachbarn zu Mehrfachbindungen machen.",
    "Die Formalladung zeigt, wie die Elektronen in der Formel verteilt sind: Formalladung = Valenzelektronen des freien Atoms − Elektronen der freien Paare − Zahl der Bindungsstriche. Im Ammonium-Ion NH₄⁺ trägt das N-Atom die Formalladung +1 (5 − 0 − 4). Die Summe der Formalladungen ergibt die Gesamtladung des Teilchens.",
    "Manche Teilchen lassen sich mit einer Formel nicht korrekt beschreiben. Beim Schwefeltrioxid SO₃ kann die Doppelbindung zu jedem der drei O-Atome gezeichnet werden. Diese mesomeren Grenzformeln (verbunden durch ↔) sind nur Hilfsdarstellungen; das tatsächliche Molekül liegt dazwischen, alle drei S–O-Bindungen sind gleich lang.",
  ],
  example: "Kohlenstoffdioxid CO₂: 4 + 2 · 6 = 16 Valenzelektronen, also 8 Striche. Gerüst O–C–O braucht 2; die restlichen 6 Paare kommen zuerst an die O-Atome. Dann hat C nur 4 Elektronen; je ein freies Paar jedes O-Atoms wird zur Bindung: O=C=O mit zwei freien Paaren an jedem O-Atom.",
  rule: "Valenzelektronen zählen, halbieren, Gerüst mit Einfachbindungen, freie Paare verteilen, bei Elektronenmangel Mehrfachbindungen bilden. Formalladung = Valenzelektronen − freie Elektronen − Bindungsstriche.",
  terms: [
    ["Gesamtvalenzelektronen", "Summe der Valenzelektronen ± Ladung", "Kation: minus, Anion: plus"],
    ["Formalladung", "FL = VE − freie Elektronen − Bindungen", "Summe = Gesamtladung des Teilchens"],
    ["Mesomerie", "Grenzformel ↔ Grenzformel", "z. B. SO₃: wahres Molekül liegt dazwischen"],
  ],
  scenes: [
    ["Zählen", "H₃O⁺", "6 + 3 · 1 − 1", "8 Elektronen", q("Warum hat das Oxonium-Ion H₃O⁺ 8 und nicht 9 Valenzelektronen?", "Die positive Ladung bedeutet ein Elektron weniger.", "Wasserstoff hat zwei Valenzelektronen.", "Sauerstoff hat nur fünf Valenzelektronen.", "Bei Kationen wird die Ladung abgezogen.", "Was bedeutet das Plus?")],
    ["Formalladung", "N in NH₄⁺", "5 − 0 − 4", "+1", q("Welche Formalladung hat das N-Atom im Ammonium-Ion?", "+1", "0", "−1", "5 Valenzelektronen, keine freien Elektronen, 4 Bindungen: 5 − 0 − 4 = +1.", "Setze in die Formel ein.")],
    ["Mesomerie", "SO₃", "Doppelbindung wandert", "drei Grenzformeln", q("Was bedeuten die drei Grenzformeln des SO₃?", "Keine allein beschreibt das Molekül; das echte Molekül liegt dazwischen.", "Das Molekül wechselt schnell zwischen drei Formen.", "Es gibt drei verschiedene Stoffe SO₃.", "Mesomere Grenzformeln sind Darstellungen eines einzigen Zustands.", "Sind alle S–O-Bindungen gleich lang?")],
  ],
  check: q("Wie viele Elektronenpaare (Striche) hat die Valenzstrichformel des Hydroxid-Ions OH⁻?", "4", "3", "7", "6 + 1 + 1 = 8 Elektronen, also 4 Paare: eine Bindung und drei freie Paare am O.", "Die negative Ladung zählt als zusätzliches Elektron."),
  transfer: [
    q("In einer Formel trägt ein O-Atom mit einer Bindung und drei freien Paaren die Formalladung …", "−1", "0", "+1", "6 − 6 − 1 = −1.", "Setze VE = 6, freie Elektronen = 6, Bindungen = 1 ein."),
    q("Warum zeichnest du CO₂ nicht als O–C–O mit nur Einfachbindungen?", "Das C-Atom hätte dann nur vier Elektronen; die Edelgasregel wäre verletzt.", "Weil Sauerstoff keine Einfachbindungen bildet.", "Weil CO₂ ein Ion ist.", "Freie Paare der O-Atome werden zu Doppelbindungen.", "Zähle die Elektronen um das C-Atom."),
  ],
  lab: makeLab("valenzstrich"),
  practice: totalValence,
});

reactionLesson(MOLEKUELE, {
  id: "molekuele-benennen",
  title: "Anorganische Moleküle benennen",
  why: "Lachgas, Schwefeldioxid im Wein, Kohlenstoffmonooxid aus dem Ofen: Der systematische Name verrät die Formel, und umgekehrt.",
  explanation: [
    "Moleküle aus zwei Nichtmetallen benennst du in der Reihenfolge der Formel: zuerst das Element, das im Periodensystem weiter links steht (bei gleicher Gruppe das untere), dann das andere mit der Endung -id: Oxid, Chlorid, Sulfid, Nitrid. Wasserstoff und Sauerstoff tauschen in bekannten Fällen nicht die Rolle: H₂O heißt Wasser, NH₃ Ammoniak.",
    "Griechische Zahlwörter geben die Anzahl der Atome an: mono (1), di (2), tri (3), tetra (4), penta (5). Beim ersten Element entfällt „mono“: CO heißt Kohlenstoffmonooxid, nicht Monokohlenstoffmonooxid. Im Alltag sind Kurzformen üblich: Kohlenmonoxid, Kohlendioxid.",
    "Aus dem Namen liest du die Formel ab: Distickstofftetraoxid ist N₂O₄, Phosphorpentachlorid ist PCl₅. Der Name unterscheidet Stoffe mit denselben Elementen: NO, NO₂ und N₂O sind drei verschiedene Gase mit ganz unterschiedlichen Wirkungen.",
  ],
  example: "Lachgas hat die Formel N₂O: zwei Stickstoff-Atome (di) und ein Sauerstoff-Atom (mono). Name: Distickstoffmonooxid. Stickstoffdioxid NO₂ dagegen ist ein giftiges, braunes Gas aus Autoabgasen.",
  rule: "Name = (Zahlwort) erstes Element + Zahlwort + Stamm des zweiten Elements + -id. „Mono“ entfällt beim ersten Element.",
  terms: [
    ["Zahlwörter", "mono 1 · di 2 · tri 3 · tetra 4 · penta 5", "geben die Atomanzahl an"],
    ["Beispiele", "CO₂ Kohlenstoffdioxid · SO₃ Schwefeltrioxid · PCl₃ Phosphortrichlorid", "Formel und Name"],
  ],
  scenes: [
    ["Name → Formel", "Schwefeltrioxid", "tri = 3", "SO₃", q("Welche Formel hat Schwefeltrioxid?", "SO₃", "S₃O", "SO₂", "„tri“ steht vor „oxid“ und gilt für den Sauerstoff.", "Worauf bezieht sich das Zahlwort?")],
    ["Formel → Name", "N₂O₄", "di, tetra", "Distickstofftetraoxid", q("Wie heißt N₂O₄?", "Distickstofftetraoxid", "Stickstofftetraoxid", "Tetrastickstoffdioxid", "Zwei N (di) und vier O (tetra).", "Zähle beide Atomsorten.")],
    ["Mono", "CO", "erstes Element ohne mono", "Kohlenstoffmonooxid", q("Warum heißt CO nicht Monokohlenstoffmonooxid?", "Beim ersten Element entfällt das Zahlwort mono.", "Weil Kohlenstoff nie einzeln vorkommt.", "Weil CO ein Ion ist.", "Ein fehlendes Zahlwort beim ersten Element bedeutet ein Atom.", "Welche Regel gilt für das erste Element?")],
  ],
  check: q("Welcher Name gehört zu PCl₅?", "Phosphorpentachlorid", "Pentaphosphorchlorid", "Phosphortrichlorid", "Ein P-Atom, fünf Cl-Atome.", "Penta bedeutet fünf."),
  transfer: [
    q("Eine Abgasmessung meldet „NO₂“. Wie heißt der Stoff systematisch?", "Stickstoffdioxid", "Distickstoffoxid", "Stickstoffmonooxid", "Ein N-Atom, zwei O-Atome.", "Lies die Indizes."),
    q("Warum ist der Alltagsbegriff „Stickoxide“ ungenau?", "Er fasst mehrere verschiedene Moleküle wie NO und NO₂ zusammen.", "Weil Stickstoff keine Oxide bildet.", "Weil Oxide immer Salze sind.", "Erst der systematische Name sagt, welcher Stoff gemeint ist.", "Wie viele Stickstoffoxide kennst du?"),
  ],
  lab: makeLab("nomenklatur-anorganisch"),
});

reactionLesson(MOLEKUELE, {
  id: "kohlenwasserstoffe-iupac",
  title: "Alkane, Alkene und Alkine nach IUPAC",
  why: "Propan im Campingkocher, Ethen zum Reifen von Bananen, Ethin im Schweißbrenner: Die Namen der Kohlenwasserstoffe folgen festen Regeln, die du überall wiederfindest.",
  explanation: [
    "Kohlenwasserstoffe bestehen nur aus Kohlenstoff und Wasserstoff. Alkane haben nur Einfachbindungen (allgemeine Formel CₙH₂ₙ₊₂), Alkene eine C=C-Doppelbindung (CₙH₂ₙ), Alkine eine C≡C-Dreifachbindung (CₙH₂ₙ₋₂). Glieder einer homologen Reihe unterscheiden sich um eine CH₂-Gruppe.",
    "Der Name besteht aus dem Stamm für die Zahl der C-Atome der längsten Kette (Meth-, Eth-, Prop-, But-, Pent-, Hex-, Hept-, Oct-) und der Endung -an, -en oder -in. Die Kette wird so nummeriert, dass die Mehrfachbindung die kleinste Zahl (Lokant) bekommt: But-1-en, But-2-en, Pent-2-in. Bei Ethen, Propen, Ethin und Propin ist der Lokant eindeutig und entfällt.",
    "Verzweigte Moleküle: Die längste Kette gibt den Stamm, Seitenketten heißen Alkyl-Gruppen (Methyl-, Ethyl-) und stehen mit ihrem Lokant vor dem Stamm: 2-Methylpropan. Gleiche Seitenketten fasst ein Zahlwort zusammen: 2,2-Dimethylpropan.",
  ],
  example: "CH₃–CH=CH–CH₂–CH₃: fünf C-Atome, also Pent-; eine Doppelbindung, also -en. Von links beginnt sie an C 2, von rechts an C 3; der kleinere Lokant gilt: Pent-2-en, Summenformel C₅H₁₀.",
  rule: "Stamm (längste Kette) + Endung (-an, -en, -in). Nummerieren, sodass die Mehrfachbindung den kleinsten Lokanten erhält; Seitenketten mit Lokant voranstellen.",
  terms: [
    ["Allgemeine Formeln", "Alkane CₙH₂ₙ₊₂ · Alkene CₙH₂ₙ · Alkine CₙH₂ₙ₋₂", "für unverzweigte und verzweigte Moleküle mit einer Mehrfachbindung"],
    ["Stämme", "Meth 1 · Eth 2 · Prop 3 · But 4 · Pent 5 · Hex 6 · Hept 7 · Oct 8", "Zahl der C-Atome der Hauptkette"],
  ],
  scenes: [
    ["Alkan", "C₆H₁₄", "nur Einfachbindungen", "Hexan", q("Wie heißt das unverzweigte Alkan C₆H₁₄?", "Hexan", "Hexen", "Pentan", "Sechs C-Atome, nur Einfachbindungen: Hex- + -an.", "Zähle die C-Atome.")],
    ["Lokant", "C=C zwischen C 4 und C 5", "von rechts zählen", "Hex-2-en", q("Eine Doppelbindung liegt in einer Sechserkette zwischen C 4 und C 5 (von links). Wie heißt das Molekül?", "Hex-2-en", "Hex-4-en", "Hex-5-en", "Von rechts gezählt beginnt die Doppelbindung an C 2; der kleinere Lokant gilt.", "Nummeriere von der anderen Seite.")],
    ["Verzweigung", "CH₃–CH(CH₃)–CH₃", "längste Kette 3", "2-Methylpropan", q("Wie heißt CH₃–CH(CH₃)–CH₃?", "2-Methylpropan", "Butan", "1-Methylpropan", "Längste Kette: drei C-Atome; eine Methylgruppe an C 2.", "Suche die längste Kette und die Seitenkette.")],
  ],
  check: q("Welche Summenformel hat Propin?", "C₃H₄", "C₃H₆", "C₃H₈", "Alkin: CₙH₂ₙ₋₂ mit n = 3.", "Dreifachbindung kostet vier H-Atome gegenüber dem Alkan."),
  transfer: [
    q("Warum gibt es kein „Methen“?", "Ein einzelnes C-Atom kann keine C=C-Doppelbindung bilden.", "Weil Methan zu klein ist, um zu reagieren.", "Weil Methen nur verzweigt vorkommt.", "Eine C=C-Bindung braucht mindestens zwei C-Atome.", "Zwischen welchen Atomen liegt eine C=C-Bindung?"),
    q("But-1-en und But-2-en haben dieselbe Summenformel. Was unterscheidet sie?", "Die Lage der Doppelbindung in der Kette.", "Die Zahl der C-Atome.", "Die Zahl der H-Atome.", "Sie sind Isomere: gleiche Summenformel, andere Struktur.", "Vergleiche die Lokanten."),
  ],
  lab: makeLab("kw-baukasten"),
  practice: hydrogens,
});

reactionLesson(MOLEKUELE, {
  id: "alkohole",
  title: "Alkohole: Hydroxygruppe und Nomenklatur",
  why: "Ethanol im Desinfektionsmittel, Propan-2-ol im Brillenreiniger, Glycerin in der Hautcreme: Alle tragen die Hydroxygruppe, und ihr Name sagt, wo sie sitzt.",
  explanation: [
    "Alkohole sind Kohlenwasserstoffe, in denen ein H-Atom durch eine Hydroxygruppe –OH ersetzt ist. Die Hydroxygruppe ist die funktionelle Gruppe der Alkohole: Sie bestimmt ihre typischen Eigenschaften. Sie ist kovalent an ein C-Atom gebunden und kein Hydroxid-Ion; Alkohole sind deshalb keine Laugen.",
    "Benennung nach IUPAC: Stammname des Alkans der längsten Kette, die die OH-Gruppe trägt, plus Endung -ol. Ein Lokant vor der Endung gibt die Position der OH-Gruppe an; die Kette wird so nummeriert, dass sie den kleinsten Lokanten bekommt: Propan-1-ol, Propan-2-ol, Butan-2-ol. Bei Methanol und Ethanol entfällt der Lokant.",
    "Mehrwertige Alkohole tragen mehrere OH-Gruppen an verschiedenen C-Atomen. Ein Zahlwort vor -ol zeigt ihre Anzahl: Ethan-1,2-diol (Frostschutzmittel) und Propan-1,2,3-triol (Glycerin). Die allgemeine Formel der einwertigen, kettenförmigen Alkohole ist CₙH₂ₙ₊₁OH.",
  ],
  example: "CH₃–CH(OH)–CH₃: drei C-Atome, OH an C 2. Name: Propan-2-ol (Isopropanol), Summenformel C₃H₈O. Es steht in Desinfektionsmitteln und Brillenreinigern.",
  rule: "Alkohol = Alkan + Hydroxygruppe –OH. Name: Stamm + an + Lokant + ol; mehrere OH-Gruppen mit di, tri.",
  terms: [
    ["Hydroxygruppe", "–OH, kovalent gebunden", "funktionelle Gruppe der Alkohole"],
    ["Einwertige Alkohole", "CₙH₂ₙ₊₁OH", "Methanol, Ethanol, Propan-1-ol, …"],
    ["Mehrwertige Alkohole", "Ethan-1,2-diol · Propan-1,2,3-triol", "mehrere OH-Gruppen"],
  ],
  scenes: [
    ["Name", "CH₃–CH₂–CH₂–OH", "OH an C 1", "Propan-1-ol", q("Wie heißt CH₃–CH₂–CH₂–OH?", "Propan-1-ol", "Propan-3-ol", "Propanol-1", "Die Kette wird von der OH-Seite her nummeriert: kleinster Lokant 1.", "Nummeriere so, dass OH die kleinste Zahl bekommt.")],
    ["Funktionelle Gruppe", "Ethanol", "–OH", "kein Hydroxid", q("Warum reagiert eine Ethanol-Lösung nicht basisch?", "Die OH-Gruppe ist kovalent gebunden und spaltet keine Hydroxid-Ionen ab.", "Weil Ethanol kein Sauerstoff-Atom enthält.", "Weil Ethanol eine Säure ist.", "Nur Hydroxide wie NaOH enthalten OH⁻-Ionen.", "Ion oder Atomgruppe?")],
    ["Mehrwertig", "Glycerin", "drei OH-Gruppen", "Propan-1,2,3-triol", q("Was sagt der Name Propan-1,2,3-triol aus?", "Drei C-Atome, an jedem eine OH-Gruppe.", "Drei Moleküle Propanol.", "Eine OH-Gruppe an C 3.", "„tri“ zählt die OH-Gruppen, die Lokanten nennen ihre Plätze.", "Was zählt das Zahlwort?")],
  ],
  check: q("Welche Formel hat Butan-2-ol?", "CH₃–CH(OH)–CH₂–CH₃", "CH₃–CH₂–CH₂–CH₂–OH", "CH₃–CH(OH)–CH₃", "Vier C-Atome, OH am zweiten C-Atom.", "But- heißt vier C-Atome."),
  transfer: [
    q("Ein Molekül heißt „Butan-3-ol“. Was ist falsch?", "Von der anderen Seite gezählt sitzt die OH-Gruppe an C 2; richtig ist Butan-2-ol.", "Butan kann keine OH-Gruppe tragen.", "Nichts, der Name ist korrekt.", "Der Lokant muss so klein wie möglich sein.", "Nummeriere von der anderen Seite."),
    q("Welche Summenformel haben alle einwertigen Alkohole mit fünf C-Atomen?", "C₅H₁₂O", "C₅H₁₀O", "C₅H₁₁O", "CₙH₂ₙ₊₁OH mit n = 5 ergibt C₅H₁₁OH = C₅H₁₂O.", "Zähle das H der OH-Gruppe mit."),
  ],
  lab: makeLab("alkohol-baukasten"),
});

reactionLesson(MOLEKUELE, {
  id: "epa-raeumlicher-bau",
  title: "Räumlicher Bau mit dem Elektronenpaarabstoßungsmodell",
  why: "Wasser ist gewinkelt, Kohlenstoffdioxid gestreckt. Dieser kleine Unterschied entscheidet darüber, ob ein Stoff Salz löst oder nicht. Mit einem einfachen Modell sagst du die Form jedes kleinen Moleküls voraus.",
  explanation: [
    "Das Elektronenpaarabstoßungsmodell (EPA-Modell) geht von der Valenzstrichformel aus. Alle Elektronenpaare um das Zentralatom stoßen sich ab und ordnen sich so an, dass sie möglichst weit voneinander entfernt sind. Eine Mehrfachbindung zählt dabei wie eine Einfachbindung als eine Richtung.",
    "Zwei Richtungen ergeben einen linearen Bau (180°, CO₂), drei einen trigonal-planaren (120°, SO₃), vier einen Tetraeder (109,5°, CH₄). Sind Richtungen mit freien Elektronenpaaren besetzt, sieht man nur die Atome: Ammoniak (drei Bindungen, ein freies Paar) ist trigonal-pyramidal mit etwa 107°, Wasser (zwei Bindungen, zwei freie Paare) gewinkelt mit etwa 104,5°. Freie Elektronenpaare brauchen mehr Platz und drücken die Bindungen etwas zusammen.",
    "Den räumlichen Bau zeigst du in der Keilstrichformel, mit dem Molekülbaukasten oder in einem Programm zur Moleküldarstellung. Er ist die Grundlage, um die Polarität eines Moleküls zu beurteilen.",
  ],
  example: "Ammoniak NH₃: Am N-Atom sitzen drei Bindungen und ein freies Elektronenpaar, also vier Elektronenpaare in Tetraederrichtung. Da das freie Paar nicht als Atom erscheint, ist das Molekül eine dreiseitige Pyramide mit dem N-Atom an der Spitze; der H–N–H-Winkel beträgt etwa 107°.",
  rule: "Elektronenpaare am Zentralatom stoßen sich ab und gehen auf größtmöglichen Abstand. Mehrfachbindungen zählen als eine Richtung; freie Paare bestimmen die Richtung mit, sind aber in der Molekülgestalt unsichtbar.",
  terms: [
    ["Molekülgestalten", "linear 180° · trigonal-planar 120° · tetraedrisch 109,5°", "ohne freie Paare am Zentralatom"],
    ["Mit freien Paaren", "trigonal-pyramidal etwa 107° (NH₃) · gewinkelt etwa 104,5° (H₂O)", "freie Paare drücken die Bindungen zusammen"],
  ],
  scenes: [
    ["Linear", "O=C=O", "2 Richtungen", "180°", q("Warum ist CO₂ linear, obwohl es Doppelbindungen hat?", "Jede Doppelbindung zählt als eine Richtung; zwei Richtungen liegen gegenüber.", "Doppelbindungen sind immer gerade.", "Weil Kohlenstoff keine Elektronen hat.", "Zwei Elektronenpaar-Richtungen stehen bei 180°.", "Zähle Richtungen, nicht Elektronenpaare.")],
    ["Tetraeder", "CH₄", "4 Richtungen", "109,5°", q("Warum ist Methan nicht flach mit 90°-Winkeln?", "Im Raum sind die vier Paare im Tetraeder mit 109,5° weiter voneinander entfernt.", "Weil Wasserstoff-Atome sich anziehen.", "Methan ist doch flach.", "Die Abstoßung führt zur räumlich günstigsten Anordnung.", "Denke dreidimensional.")],
    ["Gewinkelt", "H₂O", "2 Bindungen, 2 freie Paare", "104,5°", q("Warum ist das Wasser-Molekül gewinkelt?", "Zwei freie Elektronenpaare am O-Atom besetzen zwei der vier Richtungen.", "Weil die H-Atome sich gegenseitig anziehen.", "Weil Sauerstoff eine Dreifachbindung bildet.", "Vier Paare in Tetraederrichtung, nur zwei davon mit Atomen.", "Zähle die freien Paare am O-Atom.")],
  ],
  check: q("Welche Gestalt hat das Ammonium-Ion NH₄⁺?", "Tetraedrisch, wie Methan.", "Trigonal-pyramidal, wie Ammoniak.", "Quadratisch-planar.", "Vier Bindungen, kein freies Paar am N-Atom.", "Das freie Paar des Ammoniaks ist zur Bindung geworden."),
  transfer: [
    q("Warum ist der Winkel im Wasser-Molekül kleiner als 109,5°?", "Freie Elektronenpaare brauchen mehr Platz und drücken die Bindungen zusammen.", "Weil Wasserstoff-Atome sehr groß sind.", "Weil Wasser polar ist.", "Die Abstoßung zwischen freien Paaren ist stärker.", "Welche Paare brauchen mehr Raum?"),
    q("Ein Molekül AX₃ ohne freies Paar am Zentralatom ist …", "trigonal-planar mit 120°.", "trigonal-pyramidal mit 107°.", "linear mit 180°.", "Drei Richtungen in einer Ebene: 120°.", "Wie viele Richtungen, wie viele freie Paare?"),
  ],
  lab: makeLab("epa"),
});

reactionLesson(MOLEKUELE, {
  id: "polaritaet-dipol",
  title: "Elektronegativität, polare Bindung und Dipolmoleküle",
  why: "Ein geriebener Kunststoffstab lenkt einen dünnen Wasserstrahl ab, einen Strahl Benzin aber nicht. Der Grund ist die ungleiche Verteilung der Elektronen in den Molekülen.",
  explanation: [
    "Die Elektronegativität (EN) beschreibt, wie stark ein Atom in einer Bindung das gemeinsame Elektronenpaar anzieht. Sie steigt im Periodensystem nach rechts und nach oben; Fluor hat den größten Wert (4,0). Bei gleichen Atomen (Cl–Cl) ist das Paar gleich verteilt: unpolare Elektronenpaarbindung. Bei verschiedenen Atomen zieht das elektronegativere Atom das Paar näher zu sich und erhält eine negative Partialladung δ−, der Partner δ+: polare Elektronenpaarbindung.",
    "Die EN-Differenz ΔEN ist ein Maß für die Bindungspolarität. Faustregel: Unter 0,5 gilt die Bindung als unpolar, zwischen 0,5 und 1,7 als polar, ab 1,7 überwiegt der Ionencharakter. C–H (ΔEN 0,4) ist praktisch unpolar, O–H (1,4) deutlich polar.",
    "Ob ein ganzes Molekül ein Dipol ist, hängt von Bindungspolarität und Gestalt ab. Fallen die Schwerpunkte der positiven und negativen Partialladungen nicht zusammen, ist das Molekül ein Dipol (H₂O, gewinkelt). Heben sich die polaren Bindungen durch eine symmetrische Gestalt auf, ist das Molekül unpolar (CO₂, linear). Dipole richten sich im elektrischen Feld aus und werden von einem geladenen Stab angezogen.",
  ],
  example: "Wasser: O–H mit ΔEN = 3,5 − 2,1 = 1,4, polar; δ− am O, δ+ an den H. Das Molekül ist gewinkelt, die negative Seite liegt am O, die positive zwischen den H-Atomen: ein Dipol. Kohlenstoffdioxid: C=O ist polar (ΔEN 1,0), aber die zwei Bindungen zeigen in entgegengesetzte Richtungen; ihre Wirkungen heben sich auf.",
  rule: "ΔEN bestimmt die Bindungspolarität, die Molekülgestalt entscheidet, ob ein Dipol entsteht: Ladungsschwerpunkte getrennt → Dipolmolekül.",
  terms: [
    ["Elektronegativitätsdifferenz", "ΔEN = |EN(A) − EN(B)|", "unter 0,5 unpolar · 0,5 bis 1,7 polar · ab 1,7 ionisch"],
    ["Partialladungen", "δ+ und δ−", "am weniger bzw. stärker elektronegativen Atom"],
    ["Dipolmolekül", "getrennte Ladungsschwerpunkte", "H₂O, NH₃, HCl; nicht CO₂, CH₄"],
  ],
  scenes: [
    ["Bindung", "H–Cl", "ΔEN = 0,9", "polar", q("Welches Atom trägt in H–Cl die negative Partialladung?", "Das Chlor-Atom, weil es elektronegativer ist.", "Das Wasserstoff-Atom.", "Keines, die Bindung ist unpolar.", "Das Elektronenpaar ist zum Cl verschoben.", "Vergleiche die EN-Werte.")],
    ["Symmetrie", "O=C=O", "polare Bindungen", "kein Dipol", q("Warum ist CO₂ kein Dipolmolekül?", "Die Molekülgestalt ist linear; die Bindungspolaritäten heben sich auf.", "Die C=O-Bindungen sind unpolar.", "CO₂ ist ein Ion.", "Bei symmetrischem Bau fallen die Ladungsschwerpunkte zusammen.", "Wo liegen die Ladungsschwerpunkte?")],
    ["Wasserstrahl", "Wasser", "geladener Stab", "Ablenkung", q("Warum wird ein Wasserstrahl von einem geladenen Stab abgelenkt?", "Wasser-Moleküle sind Dipole und richten sich im elektrischen Feld aus.", "Wasser ist elektrisch geladen.", "Der Stab erwärmt das Wasser.", "Ausgerichtete Dipole werden zum Stab hin gezogen.", "Was haben Wasser-Moleküle, was Heptan-Moleküle nicht haben?")],
  ],
  check: q("Welches Molekül ist ein Dipol?", "NH₃", "CH₄", "CO₂", "NH₃ ist trigonal-pyramidal; die polaren N–H-Bindungen heben sich nicht auf.", "Prüfe Polarität und Gestalt."),
  transfer: [
    q("Heptan wird nicht abgelenkt. Was folgt daraus für seine Moleküle?", "Sie sind praktisch unpolar.", "Sie sind Ionen.", "Sie sind besonders stark polar.", "C–H- und C–C-Bindungen sind (nahezu) unpolar.", "Was müsste ein Molekül haben, um abgelenkt zu werden?"),
    q("Welche Bindung ist am stärksten polar?", "O–H (ΔEN 1,4)", "C–H (ΔEN 0,4)", "N–H (ΔEN 0,9)", "Je größer ΔEN, desto polarer die Bindung.", "Vergleiche die ΔEN-Werte."),
  ],
  lab: makeLab("dipol-wasserstrahl"),
  practice: deltaEnTask,
});

reactionLesson(MOLEKUELE, {
  id: "zwischenmolekulare-wechselwirkungen",
  title: "Zwischenmolekulare Wechselwirkungen und Siedetemperatur",
  why: "Methan ist ein Gas, Wasser bei Raumtemperatur flüssig, obwohl beide Moleküle ähnlich klein sind. Was die Moleküle zusammenhält, erklärt Siedetemperaturen und Zähigkeit.",
  explanation: [
    "Zwischen Molekülen wirken Anziehungskräfte, die zwischenmolekularen Wechselwirkungen. London-Wechselwirkungen (Van-der-Waals-Kräfte) wirken zwischen allen Molekülen: Durch die Bewegung der Elektronen entstehen kurzzeitige Dipole, die benachbarte Moleküle anziehen. Sie werden mit der Größe und der Oberfläche der Moleküle stärker, zum Beispiel mit der Kettenlänge der Alkane.",
    "Dipol-Dipol-Wechselwirkungen wirken zusätzlich zwischen Dipolmolekülen: Die δ+-Seite eines Moleküls zieht die δ−-Seite des nächsten an. Am stärksten sind Wasserstoffbrücken. Sie entstehen, wenn ein H-Atom an ein sehr elektronegatives Atom (N, O, F) gebunden ist und ein freies Elektronenpaar eines N-, O- oder F-Atoms im Nachbarmolekül anzieht.",
    "Je stärker die Wechselwirkungen, desto mehr Energie braucht es, die Moleküle zu trennen: Siedetemperatur und Viskosität (Zähflüssigkeit) steigen. Pentan siedet bei 36 °C, Octan bei 126 °C; Ethanol (78 °C) siedet viel höher als das ähnlich schwere Propan (−42 °C), weil Ethanol-Moleküle Wasserstoffbrücken bilden. Glycerin mit drei OH-Gruppen ist sehr zähflüssig.",
  ],
  example: "Butan (C₄H₁₀, 58 g/mol) siedet bei −1 °C, Butan-1-ol (C₄H₉OH, 74 g/mol) bei 118 °C. Die etwas größere Masse erklärt den Unterschied nicht; entscheidend sind die Wasserstoffbrücken zwischen den OH-Gruppen der Butanol-Moleküle.",
  rule: "London-Wechselwirkungen (alle Moleküle, wachsen mit der Kettenlänge) < Dipol-Dipol-Wechselwirkungen < Wasserstoffbrücken (H an N, O, F). Stärkere Wechselwirkungen → höhere Siedetemperatur, größere Viskosität.",
  terms: [
    ["London-Wechselwirkungen", "kurzzeitige Dipole", "zwischen allen Molekülen; stärker mit größerer Oberfläche"],
    ["Wasserstoffbrücke", "O–H ··· |O", "H an N, O, F und freies Paar am Nachbarmolekül"],
    ["Siedetemperatur", "Alkane: Methan −162 °C … Octan 126 °C", "steigt mit den Wechselwirkungen"],
  ],
  scenes: [
    ["Kettenlänge", "Pentan 36 °C", "längere Kette", "Octan 126 °C", q("Warum siedet Octan höher als Pentan?", "Die längeren Moleküle haben mehr Oberfläche und stärkere London-Wechselwirkungen.", "Octan bildet Wasserstoffbrücken.", "Octan ist ein Dipol.", "Alkane wechselwirken nur über London-Kräfte; die wachsen mit der Kettenlänge.", "Welche Kräfte wirken zwischen Alkanen?")],
    ["Wasserstoffbrücke", "Ethanol 78 °C", "Vergleich", "Propan −42 °C", q("Warum siedet Ethanol viel höher als das ähnlich schwere Propan?", "Ethanol-Moleküle bilden Wasserstoffbrücken über ihre OH-Gruppen.", "Ethanol ist ein Salz.", "Propan hat längere Ketten.", "Wasserstoffbrücken sind deutlich stärker als London-Kräfte.", "Welche Gruppe hat Ethanol zusätzlich?")],
    ["Viskosität", "Glycerin", "drei OH-Gruppen", "zähflüssig", q("Warum ist Glycerin zähflüssig wie Honig?", "Jedes Molekül bildet über drei OH-Gruppen viele Wasserstoffbrücken.", "Glycerin enthält Zucker.", "Glycerin ist ein Feststoff.", "Viele Wasserstoffbrücken lassen die Moleküle schwer aneinander vorbeigleiten.", "Zähle die OH-Gruppen.")],
  ],
  check: q("Zwischen welchen Molekülen bilden sich Wasserstoffbrücken?", "Zwischen Wasser-Molekülen.", "Zwischen Methan-Molekülen.", "Zwischen Heptan-Molekülen.", "Nur Wasser hat H an O und freie Elektronenpaare am O.", "Wo ist H an ein O-, N- oder F-Atom gebunden?"),
  transfer: [
    q("Warum ist Methanol bei 20 °C flüssig, Methan aber ein Gas?", "Methanol-Moleküle bilden Wasserstoffbrücken, Methan-Moleküle nur schwache London-Wechselwirkungen.", "Methanol ist viel schwerer als Methan.", "Methan bildet Ionen.", "Die OH-Gruppe macht den Unterschied.", "Vergleiche die funktionellen Gruppen."),
    q("Motoröl soll auch bei Hitze nicht zu dünnflüssig werden. Welche Moleküle eignen sich?", "Langkettige Alkane mit starken London-Wechselwirkungen.", "Kurzkettige Alkane wie Pentan.", "Methan.", "Lange Ketten ergeben hohe Viskosität und hohe Siedetemperatur.", "Welche Kettenlänge macht zähflüssig?"),
  ],
  lab: makeLab("siedetemperatur"),
});

reactionLesson(MOLEKUELE, {
  id: "loeslichkeit",
  title: "Löslichkeit: Gleiches löst sich in Gleichem",
  why: "Salz löst sich in Wasser, Fett nicht; Ethanol mischt sich mit Wasser, Speiseöl schwimmt oben. Mit Polarität und Wechselwirkungen sagst du voraus, was sich mit was mischt.",
  explanation: [
    "Ein Stoff löst sich gut in einem Lösungsmittel, wenn zwischen den Teilchen beider Stoffe ähnliche Wechselwirkungen möglich sind: polare Stoffe lösen sich in polaren Lösungsmitteln, unpolare in unpolaren. Wasser mit seinen Wasserstoffbrücken ist hydrophil (wasserliebend) gegenüber; Alkane, Fette und Öle sind lipophil (fettliebend) und hydrophob.",
    "Alkohole haben beides: eine hydrophile OH-Gruppe und einen lipophilen Kohlenwasserstoffrest. Bei Methanol, Ethanol und Propanol überwiegt die OH-Gruppe; sie mischen sich mit Wasser in jedem Verhältnis. Mit wachsender Kettenlänge überwiegt der lipophile Teil: Butan-1-ol löst sich nur noch begrenzt (etwa 8 g in 100 g Wasser), Octan-1-ol fast gar nicht. In Heptan dagegen lösen sich die längeren Alkohole gut.",
    "Das erklärt Alltagsbeobachtungen: Fettflecken gehen mit Wasser allein nicht heraus, wohl aber mit Waschbenzin. Essig und Öl im Salatdressing trennen sich wieder. Im Versuch prüfst du die wechselseitige Löslichkeit, indem du gleiche Volumina mischst, schüttelst und auf eine oder zwei Phasen achtest.",
  ],
  example: "Hexan-1-ol und Wasser bilden nach dem Schütteln zwei Phasen; oben schwimmt der Alkohol. Der lange Hexylrest ist lipophil, die eine OH-Gruppe reicht nicht aus, um genug Wasserstoffbrücken zum Wasser zu bilden. Mit Heptan mischt sich Hexan-1-ol dagegen vollständig.",
  rule: "Gleiches löst sich in Gleichem: Polare und hydrophile Stoffe in Wasser, unpolare und lipophile in unpolaren Lösungsmitteln. Bei Alkoholen entscheidet das Verhältnis von OH-Gruppe zu Kettenlänge.",
  terms: [
    ["hydrophil / lipophil", "wasserliebend / fettliebend", "OH-Gruppe hydrophil, Alkylrest lipophil"],
    ["Löslichkeit der Alkan-1-ole in Wasser", "Methanol bis Propanol: unbegrenzt · Butanol: etwa 8 g/100 g · Octanol: fast unlöslich", "bei 20 °C"],
  ],
  scenes: [
    ["Kurzkettig", "Ethanol + Wasser", "mischen", "eine Phase", q("Warum mischt sich Ethanol in jedem Verhältnis mit Wasser?", "Die OH-Gruppe bildet Wasserstoffbrücken zum Wasser; der kurze Rest stört kaum.", "Ethanol ist ein Salz.", "Ethanol ist unpolar.", "Der hydrophile Anteil überwiegt.", "Vergleiche OH-Gruppe und Kettenlänge.")],
    ["Langkettig", "Octan-1-ol + Wasser", "mischen", "zwei Phasen", q("Warum löst sich Octan-1-ol kaum in Wasser?", "Der lange lipophile Rest überwiegt die eine hydrophile OH-Gruppe.", "Octanol hat keine OH-Gruppe.", "Octanol ist schwerer als Wasser.", "Mit der Kettenlänge wächst der lipophile Anteil.", "Was überwiegt im Molekül?")],
    ["Unpolar", "Fettfleck", "Lösungsmittel", "Waschbenzin", q("Warum löst Waschbenzin einen Fettfleck, Wasser aber nicht?", "Fett und Benzin sind beide unpolar und wechselwirken über London-Kräfte.", "Benzin ist ein Dipol.", "Wasser ist zu heiß.", "Gleiches löst sich in Gleichem.", "Polar oder unpolar?")],
  ],
  check: q("Welches Paar mischt sich vollständig?", "Propan-1-ol und Wasser", "Hexan und Wasser", "Octan-1-ol und Wasser", "Bis zum Propanol überwiegt die hydrophile OH-Gruppe.", "Welcher Stoff hat die kürzeste Kette?"),
  transfer: [
    q("Ein Salatdressing aus Essig und Öl trennt sich wieder. Warum?", "Essig ist eine wässrige, polare Lösung, Öl ist unpolar.", "Weil Essig schwerer als Wasser ist.", "Weil Öl Wasserstoffbrücken bildet.", "Polare und unpolare Flüssigkeiten bilden zwei Phasen.", "Gleiches löst sich in Gleichem."),
    q("Warum löst sich Kochsalz in Wasser, aber nicht in Heptan?", "Wasser-Dipole umhüllen die Ionen; Heptan-Moleküle können das nicht.", "Heptan ist zu kalt.", "Kochsalz ist unpolar.", "Ionen brauchen polare Lösungsmittel, die sie umhüllen.", "Welche Moleküle können Ionen umhüllen?"),
  ],
  lab: makeLab("loeslichkeit"),
});

reactionLesson(MOLEKUELE, {
  id: "destillation",
  title: "Destillation eines Ethanol-Wasser-Gemischs",
  why: "Aus vergorener Maische wird Obstbrand, aus Rohalkohol Desinfektionsmittel. Die Destillation trennt Ethanol und Wasser, weil ihre Moleküle unterschiedlich stark zusammenhalten.",
  bindings: { T: 4, ABU: 4, GH: 4 },
  explanation: [
    "Ethanol siedet bei 78 °C, Wasser bei 100 °C. Beide Moleküle bilden Wasserstoffbrücken, aber ein Wasser-Molekül kann über zwei H-Atome und zwei freie Elektronenpaare mehr Wasserstoffbrücken bilden als ein Ethanol-Molekül mit seiner einen OH-Gruppe. Wasser-Moleküle halten daher stärker zusammen und brauchen mehr Energie, um in die Gasphase überzugehen.",
    "Ein Gemisch aus Ethanol und Wasser siedet zwischen 78 °C und 100 °C, je nach Zusammensetzung: eine Maische mit etwa 10 % Ethanol bei rund 92 °C, ein Gemisch mit 40 % Ethanol bei rund 84 °C. Der entstehende Dampf enthält mehr Ethanol als die Flüssigkeit, weil Ethanol leichter verdampft. Im Kühler kondensiert er, das Destillat in der Vorlage ist ethanolreicher als das Ausgangsgemisch.",
    "Während der Destillation verarmt die Flüssigkeit im Kolben an Ethanol; ihre Siedetemperatur steigt langsam an. Durch mehrfaches Destillieren wird das Ethanol weiter angereichert, reines Ethanol erhält man so aber nicht: Bei etwa 96 % Ethanol siedet das Gemisch mit gleich zusammengesetztem Dampf. Ethanol ist leicht entzündbar; geheizt wird mit Heizhaube oder Wasserbad, nicht mit offener Flamme.",
  ],
  example: "Eine Maische (10 % Ethanol) wird erhitzt. Bei etwa 92 °C beginnt sie zu sieden; das erste Destillat enthält deutlich mehr Ethanol als die Maische und brennt in einer Porzellanschale mit blauer Flamme. Steigt die Temperatur am Thermometer gegen 100 °C, geht fast nur noch Wasser über.",
  rule: "Destillation trennt nach Siedetemperaturen: Ethanol (78 °C, weniger Wasserstoffbrücken) verdampft leichter als Wasser (100 °C). Das Gemisch siedet dazwischen; der Dampf ist ethanolreicher als die Flüssigkeit.",
  terms: [
    ["Siedetemperaturen", "Ethanol 78 °C · Wasser 100 °C", "Gemische sieden dazwischen"],
    ["Destillat", "ethanolreicher als das Ausgangsgemisch", "Grenze bei etwa 96 % Ethanol"],
  ],
  scenes: [
    ["Ursache", "Wasser 100 °C, Ethanol 78 °C", "Vergleich", "mehr Wasserstoffbrücken", q("Warum siedet Wasser höher als Ethanol?", "Wasser-Moleküle bilden mehr Wasserstoffbrücken pro Molekül.", "Wasser-Moleküle sind größer.", "Ethanol bildet gar keine Wasserstoffbrücken.", "Zwei H-Atome und zwei freie Paare pro Wasser-Molekül gegenüber einer OH-Gruppe beim Ethanol.", "Zähle die möglichen Wasserstoffbrücken.")],
    ["Sieden", "Maische, 10 % Ethanol", "erhitzen", "siedet bei 92 °C", q("Warum siedet die Maische nicht schon bei 78 °C?", "Sie ist ein Gemisch, das überwiegend aus Wasser besteht; seine Siedetemperatur liegt dazwischen.", "Weil Ethanol in Wasser nicht verdampfen kann.", "Weil das Thermometer falsch misst.", "Gemische sieden zwischen den Siedetemperaturen der Reinstoffe.", "Reinstoff oder Gemisch?")],
    ["Destillat", "Dampf", "Kühler", "ethanolreich", q("Warum ist das Destillat ethanolreicher als die Maische?", "Ethanol verdampft leichter; der Dampf enthält anteilig mehr Ethanol.", "Weil Wasser im Kühler bleibt.", "Weil Ethanol schwerer ist.", "Der leichter flüchtige Stoff ist im Dampf angereichert.", "Welcher Stoff verdampft leichter?")],
  ],
  check: q("Was beobachtest du am Thermometer, während eine Maische destilliert wird?", "Die Temperatur steigt langsam, weil der Ethanolanteil im Kolben sinkt.", "Die Temperatur bleibt genau bei 78 °C.", "Die Temperatur sinkt.", "Mit sinkendem Ethanolanteil nähert sich die Siedetemperatur 100 °C.", "Wie ändert sich das Gemisch im Kolben?"),
  transfer: [
    q("Warum erhitzt man beim Destillieren von Ethanol mit einer Heizhaube statt mit dem Brenner?", "Ethanoldampf ist leicht entzündbar; offene Flammen sind zu vermeiden.", "Weil der Brenner zu kalt ist.", "Weil Heizhauben schneller kochen.", "Ethanol trägt GHS02.", "Welche Gefahr hat Ethanol?"),
    q("Warum erhält man durch einfache Destillation kein reines Ethanol?", "Bei etwa 96 % Ethanol hat der Dampf dieselbe Zusammensetzung wie die Flüssigkeit.", "Weil Ethanol sich beim Sieden zersetzt.", "Weil Wasser leichter verdampft als Ethanol.", "Ab dieser Zusammensetzung reichert die Destillation nicht weiter an.", "Was passiert, wenn Dampf und Flüssigkeit gleich zusammengesetzt sind?"),
  ],
  lab: makeLab("destillation"),
});

reactionLesson(MOLEKUELE, {
  id: "schmier-loesemittel",
  title: "Eignung von Stoffen: Schmiermittel und Lösungsmittel",
  why: "Ein Türschloss braucht Grafit, eine Fahrradkette Öl, ein Düngersalz Wasser und ein öliges Werkzeug Waschbenzin. Die Teilchenstruktur entscheidet, welcher Stoff für welche Aufgabe taugt.",
  bindings: { T: 4, ABU: 4 },
  explanation: [
    "Ein Schmiermittel soll Reibung verringern: Es bildet einen Film zwischen zwei Oberflächen, der haftet, aber leicht in sich gleitet. Langkettige Alkane (Paraffinöl, Motoröl) sind dafür gut geeignet: Starke London-Wechselwirkungen machen sie zähflüssig und schwer flüchtig, als unpolare Stoffe werden sie von Wasser nicht abgewaschen. Grafit ist aus Schichten von Kohlenstoff-Atomen aufgebaut; zwischen den Schichten wirken nur schwache Kräfte, sodass die Schichten aufeinander gleiten. Grafit schmiert auch dort, wo Öl verharzen oder Staub binden würde, etwa in Schlössern.",
    "Ein Lösungsmittel soll einen Stoff lösen, ohne mit ihm zu reagieren. Wasser ist das Lösungsmittel für Salze und polare Stoffe: Seine Dipolmoleküle umhüllen Ionen und bilden Wasserstoffbrücken. Für Fette, Öle und Harze braucht man unpolare Lösungsmittel wie Alkane (Waschbenzin); in der Agrar- und Umwelttechnik verwendet man sie zum Beispiel, um Fette aus Proben zu extrahieren.",
    "Beim Beurteilen gehst du in drei Schritten vor: Welche Teilchen und Wechselwirkungen hat der Stoff? Welche Eigenschaften folgen daraus (Viskosität, Flüchtigkeit, Polarität)? Passen diese zur Aufgabe? Auch Sicherheit und Umwelt zählen: Kurzkettige Alkane sind leicht entzündbar, Wasser nicht.",
  ],
  example: "Fahrradkette: Wasser wäre schnell verdunstet und würde Rost fördern. Kurzkettiges Pentan verdampft sofort. Ein langkettiges Paraffinöl bleibt als zäher, wasserabweisender Film in den Gelenken: Die starken London-Wechselwirkungen der langen Ketten halten es fest.",
  rule: "Eignung folgt aus der Teilchenstruktur: lange unpolare Ketten → zäher, wasserfester Schmierfilm; Schichtgitter → Schichten gleiten (Grafit); Dipolmoleküle → Lösungsmittel für Salze; unpolare Moleküle → Lösungsmittel für Fette.",
  terms: [
    ["Schmiermittel", "langkettige Alkane · Grafit", "zäher Film bzw. gleitende Schichten"],
    ["Lösungsmittel", "Wasser für Salze · Alkane für Fette", "Gleiches löst sich in Gleichem"],
  ],
  scenes: [
    ["Schloss", "Grafitpulver", "Schichten gleiten", "schmiert trocken", q("Warum schmiert Grafit, obwohl es ein Feststoff ist?", "Seine Kohlenstoffschichten halten nur schwach zusammen und gleiten aufeinander.", "Grafit schmilzt bei Reibung.", "Grafit ist ein Öl.", "Innerhalb der Schichten sind die Atome fest gebunden, zwischen ihnen kaum.", "Wie ist Grafit aufgebaut?")],
    ["Kette", "Paraffinöl", "lange Ketten", "zäher Film", q("Warum ist Paraffinöl besser für die Fahrradkette als Pentan?", "Lange Ketten haben starke London-Wechselwirkungen; das Öl ist zäh und verdunstet nicht.", "Pentan ist zu zähflüssig.", "Paraffinöl ist polar und löst Rost.", "Kurze Ketten sind dünnflüssig und flüchtig.", "Vergleiche die Kettenlängen.")],
    ["Dünger", "Düngersalz", "Lösungsmittel", "Wasser", q("Warum löst man ein Düngersalz in Wasser und nicht in Benzin?", "Wasser-Dipole umhüllen die Ionen des Salzes.", "Benzin ist zu teuer.", "Salz reagiert mit Wasser zu einem neuen Stoff.", "Ionen brauchen ein polares Lösungsmittel.", "Polar oder unpolar?")],
  ],
  check: q("Welcher Stoff eignet sich, um Fett von einem Werkzeug zu lösen?", "Waschbenzin (kurzkettige Alkane).", "Leitungswasser.", "Kochsalzlösung.", "Fett ist unpolar; es löst sich in unpolaren Lösungsmitteln.", "Gleiches löst sich in Gleichem."),
  transfer: [
    q("Warum ist ein Schmieröl auf Wasserbasis für eine Kette im Regen ungeeignet?", "Es wird vom Regen ausgewaschen; ein unpolarer Film bleibt haften.", "Wasser ist zu zähflüssig.", "Wasser leitet keinen Strom.", "Polare Stoffe mischen sich mit Regenwasser.", "Was macht Regen mit polaren Stoffen?"),
    q("Welche Gefahr ist bei Waschbenzin als Lösungsmittel zu beachten?", "Es ist leicht entzündbar; keine Zündquellen in der Nähe.", "Es ist radioaktiv.", "Es ist ätzend wie Natronlauge.", "Kurzkettige Alkane sind flüchtig und entzündbar (GHS02).", "Welches Piktogramm tragen Alkane?"),
  ],
  lab: makeLab("schmier-loesemittel"),
});
