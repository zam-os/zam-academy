import { esterMass, nutrition, petrolCo2 } from "../exercises/generators";
import { makeLab } from "../lab/definitions";
import { q, reactionLesson, reactionStage } from "./reaction-lesson";

export const ORGANIK = reactionStage(
  "organik",
  6,
  "Funktionelle Gruppen, Ester und Biomoleküle",
  "Stoffklassen, IUPAC-Nomenklatur, Lösungsmittel, Erdöl, Ester (T, ABU) sowie Kondensation und Biomoleküle (GH)",
  "#047857",
  "C=O",
  { T: 6, ABU: 6, GH: 6 },
  "Organikprofi",
);

reactionLesson(ORGANIK, {
  id: "funktionelle-gruppen",
  title: "Funktionelle Gruppen und organische Stoffklassen",
  why: "Ethan ist ein brennbares Gas, Ethanol löst sich in Wasser und Ethansäure schmeckt sauer – alle drei haben zwei C-Atome. Der Unterschied steckt in der funktionellen Gruppe.",
  bindings: { T: 6, ABU: 6, GH: 6 },
  explanation: [
    "Eine funktionelle Gruppe ist eine bestimmte Atomgruppe in einem organischen Molekül, die dessen physikalische Eigenschaften (Siedetemperatur, Löslichkeit) und chemisches Reaktionsverhalten prägt. Kohlenwasserstoffe besitzen nur unpolare C–C- und C–H-Bindungen; erst Sauerstoff- oder Stickstoff-Atome machen ein Molekül polar.",
    "Die wichtigsten sauerstoffhaltigen funktionellen Gruppen sind die Hydroxygruppe (–OH, Alkohole), die endständige Carbonylgruppe (–CHO, Aldehyde), die innenständige Carbonylgruppe (–CO–, Ketone), die Carboxygruppe (–COOH, Carbonsäuren) und die Estergruppe (–COO–, Ester). In ABU kommt die Aminogruppe (–NH₂, Amine) hinzu, deren Stickstoff-Atom ein freies Elektronenpaar trägt und deshalb basisch reagiert.",
    "Zwischen Molekülen mit –OH, –COOH oder –NH₂ wirken Wasserstoffbrücken – ihre Siedetemperaturen liegen deutlich über denen gleich großer Alkane. Aldehyde, Ketone und Ester können untereinander keine Wasserstoffbrücken ausbilden; hier wirken Dipol-Dipol- und London-Wechselwirkungen. Mit Wasser können jedoch auch sie über freie Elektronenpaare am Sauerstoff Wasserstoffbrücken knüpfen.",
  ],
  example: "Vergleich bei zwei C-Atomen: Ethan (CH₃–CH₃) siedet bei −89 °C (nur London-Kräfte), Ethanal (CH₃–CHO) bei 20 °C (Dipol-Dipol), Ethanol (CH₃–CH₂–OH) bei 78 °C (Wasserstoffbrücken) und Ethansäure (CH₃–COOH) bei 118 °C (starke Wasserstoffbrücken-Dimere).",
  rule: "Funktionelle Gruppen bestimmen Stoffklasse, Wechselwirkungen und Verwendung: –OH Alkohol, –CHO Aldehyd, –CO– Keton, –COOH Carbonsäure, –COO– Ester, –NH₂ Amin (ABU).",
  terms: [
    ["Hydroxygruppe", "R–OH (Alkohole)", "Wasserstoffbrücken, z. B. Ethanol (Desinfektion)"],
    ["Carbonylgruppe", "R–CHO (Aldehyd) · R–CO–R′ (Keton)", "Dipol-Dipol, z. B. Aceton (Lösemittel)"],
    ["Carboxy- & Estergruppe", "R–COOH (Säure) · R–COO–R′ (Ester)", "Säuren bilden H-Brücken, Ester keine untereinander"],
    ["Aminogruppe (ABU)", "R–NH₂ (Amine)", "H-Brücken möglich, basisch durch freies Elektronenpaar am N"],
  ],
  scenes: [
    ["Aldehyd vs. Keton", "C=O: Rand vs. Mitte", "Lage der Gruppe", "–CHO vs. –CO–", q("Wodurch unterscheiden sich ein Aldehyd und ein Keton?", "Beim Aldehyd steht die Carbonylgruppe am Kettenende, beim Keton zwischen zwei C-Atomen.", "Ketone enthalten keinen Sauerstoff.", "Aldehyde haben immer eine OH-Gruppe.", "Beide besitzen eine C=O-Gruppe, aber an unterschiedlicher Stelle.", "Wo liegt das C=O-Atom?")],
    ["Siedepunkt", "Ethansäure / Ethanal", "Wechselwirkung", "Wasserstoffbrücken", q("Warum siedet Ethansäure fast 100 K höher als Ethanal?", "Carbonsäure-Moleküle bilden untereinander starke Wasserstoffbrücken, Aldehyde nur Dipol-Dipol-Kräfte.", "Ethansäure ist unpolar.", "Ethanal hat kein Sauerstoff-Atom.", "Für eigene H-Brücken braucht ein Molekül ein H-Atom an O oder N.", "Hat Ethanal eine O–H-Bindung?")],
    ["Ester vs. Säure", "Ester (77 °C)", "keine O–H-Gruppe", "niedrigerer Sdp.", q("Warum siedet Ethansäureethylester niedriger als Ethansäure, obwohl er schwerer ist?", "Ester haben kein an O gebundenes H-Atom und bilden untereinander keine Wasserstoffbrücken.", "Ester bestehen nur aus C und H.", "Ester sind Ionen.", "Ohne O–H-Gruppe fehlen eigene Wasserstoffbrücken.", "Welches Atom fehlt für eigene H-Brücken?")],
  ],
  check: q("Welche funktionelle Gruppe kennzeichnet eine Carbonsäure?", "Die Carboxygruppe –COOH.", "Die Hydroxygruppe –OH allein.", "Die Estergruppe –COO–.", "Die Carboxygruppe vereint C=O und O–H an demselben C-Atom.", "Suche nach Carbonyl- und Hydroxygruppe am selben C."),
  transfer: [
    q("Propanon (Aceton) löst sich sehr gut in Wasser, siedet aber schon bei 56 °C. Wie passt das zusammen?", "Untereinander bildet Aceton keine H-Brücken (niedriger Sdp.), mit Wasser kann sein O-Atom aber H-Brücken eingehen.", "Aceton ist ein Salz.", "Aceton hat eine Carboxygruppe.", "Als H-Brücken-Akzeptor mischt sich Aceton mit Wasser, ohne selbst H-Brücken-Donator zu sein.", "Hat Wasser O–H-Bindungen und Aceton freie Elektronenpaare am O?"),
    q("Warum reagiert Ethanamin (CH₃–CH₂–NH₂) mit Wasser basisch?", "Das Stickstoff-Atom besitzt ein freies Elektronenpaar und kann ein Proton von Wasser aufnehmen.", "Es gibt Hydroxid-Ionen direkt aus dem Molekül ab.", "Es hat eine Carboxygruppe.", "Wie Ammoniak wirkt die Aminogruppe als Protonenakzeptor nach Brönsted.", "Woran erkennst du eine Brönsted-Base?"),
  ],
  lab: makeLab("funktionsgruppen"),
});

reactionLesson(ORGANIK, {
  id: "organik-nomenklatur",
  title: "Organische Moleküle mit funktionellen Gruppen benennen",
  why: "Ob „Propan-2-on“, „Butansäure“ oder „Ethansäureethylester“: Wer die IUPAC-Endungen kennt, kann aus dem Namen sofort die Strukturformel zeichnen – und umgekehrt.",
  bindings: { T: 6, ABU: 6, GH: 6 },
  explanation: [
    "Bei der IUPAC-Nomenklatur suchst du zuerst die längste Kohlenstoffkette, die das C-Atom der Hauptfunktion enthält, und bildest den Stammnamen des entsprechenden Alkans (Methan, Ethan, Propan, Butan, Pentan …). Das C-Atom einer Aldehydgruppe (–CHO) oder Carboxygruppe (–COOH) zählt dabei immer mit und erhält die Nummer 1.",
    "An den Stammnamen hängst du die charakteristische Endung an: „-ol“ für Alkohole, „-al“ für Aldehyde, „-on“ für Ketone, „-säure“ für Carbonsäuren und „-amin“ für Amine (ABU). Muss die Stellung der Gruppe angegeben werden (etwa ab Pentan-2-on oder Propan-2-ol), steht der kleinstmögliche Lokant direkt vor der Endung.",
    "Carbonsäureester tragen zweiteilige Namen nach dem Muster „Alkansäure-alkylester“: Der erste Teil nennt die Carbonsäure (mit C=O), der zweite Teil den Alkylrest aus dem Alkohol (über –O– gebunden). Aus Propansäure und Methanol entsteht so Propansäuremethylester.",
  ],
  example: "CH₃–CH₂–CH₂–COOH enthält vier C-Atome einschließlich des Carboxy-C-Atoms: Butansäure (Trivialname: Buttersäure). CH₃–CO–CH₂–CH₃ hat vier C-Atome mit innenständiger Carbonylgruppe: Butanon. H–COO–CH₂–CH₃ stammt aus Methansäure und Ethanol: Methansäureethylester.",
  rule: "Längste Kette mit der funktionellen Gruppe zählen, Endung anhängen (−ol, −al, −on, −säure, −amin) und kleinsten Lokanten wählen. Ester: Säurerest + Alkylrest + „ester“.",
  terms: [
    ["Aldehyde & Ketone", "−al (C1) · −on (innenständig, ab C₃)", "z. B. Ethanal, Propanon, Pentan-2-on"],
    ["Carbonsäuren", "Alkan + −säure (Carboxy-C zählt mit!)", "Methan-, Ethan-, Propan-, Butansäure"],
    ["Ester", "Alkansäure + Alkyl + ester", "z. B. Ethansäureethylester (CH₃COOC₂H₅)"],
  ],
  scenes: [
    ["Carbonsäure", "CH₃–CH₂–COOH", "3 C zählen", "Propansäure", q("Wie heißt CH₃–CH₂–COOH nach IUPAC?", "Propansäure.", "Ethansäure.", "Propanal.", "Das C-Atom der Carboxygruppe zählt als C1 zur Hauptkette mit dazu.", "Zähle alle C-Atome einschließlich COOH.")],
    ["Keton", "CH₃–CO–CH₃", "3 C, innen C=O", "Propanon", q("Wie lautet der IUPAC-Name von Aceton (CH₃–CO–CH₃)?", "Propanon.", "Propanal.", "Propanol.", "Drei C-Atome mit innenständiger Carbonylgruppe ergeben Propanon.", "Steht C=O am Rand oder innen?")],
    ["Ester", "CH₃–COO–CH₃", "Säure C₂ + Alkohol C₁", "Ethansäuremethylester", q("Wie heißt der Ester CH₃–COO–CH₃ nach IUPAC?", "Ethansäuremethylester.", "Methansäureethylester.", "Ethansäureethylester.", "CH₃–COO– stammt aus Ethansäure (2 C), –CH₃ aus Methanol (Methyl).", "Welcher Teil trägt die C=O-Gruppe?")],
  ],
  check: q("Warum gibt es weder Methanon noch Ethanon?", "Eine Keton-Carbonylgruppe muss zwischen zwei C-Atomen stehen; dafür braucht man mindestens drei C-Atome.", "Weil Methan und Ethan keinen Sauerstoff binden.", "Weil diese Stoffe Carbonsäuren heißen.", "Erst ab Propanon (C₃) liegt ein C-Atom innen zwischen zwei Nachbar-C-Atomen.", "Wie viele Nachbar-C-Atome braucht eine Ketogruppe?"),
  transfer: [
    q("Ein Schüler nennt CH₃–CH₂–COOH „Ethancarbonsäure“. Welcher Fehler liegt bei der üblichen IUPAC-Alkansäure-Regel vor?", "Das C-Atom der Carboxygruppe wurde nicht zur Hauptkette gezählt; korrekt ist Propansäure.", "Die Endung müsste -ol heißen.", "Es fehlen zwei H-Atome.", "Bei der Benennung als Alkansäure zählt das Carboxy-C immer mit.", "Wie viele C-Atome hat das Molekül insgesamt?"),
    q("Aus Butansäure und Propan-1-ol entsteht ein Ester. Wie lautet sein systematischer Name?", "Butansäurepropylester.", "Propansäurebutylester.", "Butanolpropansäure.", "Der Säureteil (Butansäure) steht vorn, der Alkoholrest (propyl) dahinter.", "Welcher Teil kommt zuerst im Namen?"),
  ],
  lab: makeLab("organik-nomenklatur"),
});

reactionLesson(ORGANIK, {
  id: "loesungsmittel-organik",
  title: "Organische Lösungsmittel: hydrophil, hydrophob, amphiphil",
  why: "Warum entfernt Waschbenzin einen Ölfleck, Wasser aber nicht – und warum hilft Ethanol oft bei beiden? Die Antwort liegt im Verhältnis von polarem und unpolarem Molekülteil.",
  bindings: { T: 6, ABU: 6 },
  explanation: [
    "Die Faustregel „Gleiches löst sich in Gleichem“ beruht auf den zwischenmolekularen Wechselwirkungen. Ein Stoff löst sich gut, wenn die neuen Wechselwirkungen zwischen Lösungsmittel- und Stoffteilchen ähnlich stark sind wie die ursprünglichen Kräfte in den Reinstoffen.",
    "Wasser ist stark polar und bildet ein dichtes Netz aus Wasserstoffbrücken: Es ist hydrophil (wasserliebend) und löst Salze sowie polare Moleküle wie kurzkettige Alkohole oder Carbonsäuren. Benzin besteht aus unpolaren Alkanen mit reinen London-Wechselwirkungen: Es ist hydrophob (wasserabweisend) bzw. lipophil (fettliebend) und löst Fette, Öle, Wachse und unpolares Iod.",
    "Ethanol (CH₃–CH₂–OH) vereint beides: die polare, hydrophile Hydroxygruppe (–OH) und den unpolaren, hydrophoben Ethylrest (–CH₂–CH₃). Deshalb ist Ethanol amphiphil: Es mischt sich mit Wasser ebenso wie mit Benzin und löst viele organische Stoffe, die in reinem Wasser unlöslich sind.",
  ],
  example: "Gibst du Iod (I₂, unpolar) in Wasser, löst es sich kaum (hellgelb). In Benzin entsteht eine intensiv violette Lösung, weil zwischen I₂ und Alkanen passende London-Kräfte wirken. Auch in Ethanol löst sich Iod gut (Jodtinktur) dank des unpolaren Ethylrests.",
  rule: "Hydrophil (polar, z. B. Wasser) löst polare Stoffe und Ionen; hydrophob/lipophil (unpolar, z. B. Benzin) löst unpolare Stoffe; amphiphil (z. B. Ethanol) vermittelt zwischen beiden.",
  terms: [
    ["Hydrophil", "polar, oft H-Brücken (Wasser)", "löst Salze, Zucker, kurzkettige Alkohole"],
    ["Hydrophob / lipophil", "unpolar, London-Kräfte (Benzin)", "löst Fette, Öle, Wachse, Iod"],
    ["Amphiphil", "polarer + unpolarer Molekülteil (Ethanol)", "mischt sich mit Wasser und vielen unpolaren Stoffen"],
  ],
  scenes: [
    ["Wasser", "stark polar, H-Brücken", "löst", "Salze, Essigsäure", q("Warum mischen sich Wasser und Speiseöl nicht?", "Wasser-Moleküle halten über starke Wasserstoffbrücken zusammen und schließen unpolare Ölmoleküle aus.", "Öl hat eine größere Dichte als Wasser.", "Wasser hat keine Elektronenpaare.", "Die starken H-Brücken im Wasser würden durch unpolare Ölmoleküle unterbrochen, ohne gleichwertigen Ersatz.", "Welche Kräfte wirken im Wasser?")],
    ["Benzin", "unpolare Alkane", "löst", "Öle, Fette, Iod", q("Warum löst Waschbenzin Schmierfett von einem Fahrradritzel?", "Beide bestehen aus unpolaren Kohlenwasserstoffketten mit passenden London-Wechselwirkungen.", "Benzin bildet Wasserstoffbrücken mit Fett.", "Benzin spaltet Fett in Ionen.", "Unpolar löst unpolar über London-Kräfte.", "Welche Wechselwirkungen herrschen in Alkanen und Fetten?")],
    ["Ethanol", "–OH und –C₂H₅", "amphiphil", "vermittelt", q("Warum mischt sich Ethanol sowohl mit Wasser als auch mit Benzin?", "Die Hydroxygruppe ist hydrophil (H-Brücken zu Wasser), der Ethylrest hydrophob (London-Kräfte zu Benzin).", "Ethanol zerfällt in Wasser und Benzin.", "Ethanol ist ein Salz.", "Ein amphiphiles Molekül trägt einen polaren und einen unpolaren Teil.", "Welche beiden Molekülteile hat Ethanol?")],
  ],
  check: q("Welcher Begriff beschreibt ein Molekül mit sowohl einem hydrophilen als auch einem hydrophoben Teil?", "Amphiphil.", "Hydrophob.", "Isomer.", "Amphiphil heißt „beides liebend“ – typisch für Ethanol oder Seifen-Anionen.", "Was bedeutet „amphi“ (beide)?"),
  transfer: [
    q("Vergleiche Methanol, Butan-1-ol und Octan-1-ol in Wasser. Warum sinkt die Wasserlöslichkeit stark?", "Der unpolare Alkylrest wird immer länger, sodass der hydrophobe Anteil die einzelne OH-Gruppe überwiegt.", "Die OH-Gruppe verschwindet ab Butanol.", "Octan-1-ol hat keine London-Kräfte.", "Mit wachsender Kettenlänge dominiert der hydrophobe Charakter.", "Was wächst von C₁ bis C₈, und was bleibt gleich?"),
    q("In einer Werkstatt soll ein wasserunlöslicher Klebstoff (Ester/Harz) entfernt werden. Welches Lösemittel prüfst du zuerst?", "Ein organisches Lösemittel wie Ethanol oder Aceton bzw. Benzin statt reinem Wasser.", "Destilliertes Wasser.", "Kochsalzlösung.", "Unpolare bis schwach polare Stoffe lösen sich nicht in reinem Wasser, wohl aber in passenden organischen Lösemitteln.", "Gleiches löst sich in Gleichem."),
  ],
  lab: makeLab("loesungsmittel-organik"),
});

reactionLesson(ORGANIK, {
  id: "erdoel-produkte",
  title: "Erdölverarbeitung, Einsatzbereiche und Umweltfolgen",
  why: "Kraftstoff, Schmieröl, Lösemittel und der Rohstoff für fast jeden Kunststoff stammen aus Erdöl. Doch Verbrennung setzt Millionen Jahre alten Kohlenstoff als CO₂ frei.",
  bindings: { T: 6, ABU: 6 },
  explanation: [
    "Rohöl ist ein Gemisch aus hunderten Kohlenwasserstoffen verschiedener Kettenlänge. In der Raffinerie wird es durch fraktionierte Destillation nach Siedebereichen getrennt: Kurze Ketten mit schwachen London-Kräften steigen bis oben in den Fraktionierturm (Raffineriegas, Rohbenzin/Naphtha), längere Ketten kondensieren weiter unten (Kerosin, Diesel) oder bleiben als Rückstand (Schmieröl, Bitumen).",
    "Weil der Bedarf an Benzin und kleinen Alkenen größer ist als ihr Anteil im Rohöl, werden langkettige Fraktionen verarbeitet (in ABU im Detail): Beim Cracken spaltet man lange Alkane durch Hitze und Katalysatoren in kürzere Alkane und Alkene (z. B. C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆). Beim Reformieren wandelt man unverzweigte Alkane in verzweigte Alkane oder ringförmige Verbindungen um, um die Klopffestigkeit von Kraftstoffen zu erhöhen.",
    "Erdölprodukte sind vielseitig als Kraftstoffe, Schmierstoffe, Lösemittel und Chemierohstoffe. Zugleich ist Erdöl eine endliche Ressource, und die Verbrennung von Kohlenwasserstoffen setzt große Mengen Kohlenstoffdioxid frei (rund 2,28 kg CO₂ je Liter Benzin), was den Treibhauseffekt verstärkt. Auch Ölverschmutzungen und langlebige Abfälle erfordern sparsamen Umgang, Recycling und erneuerbare Alternativen.",
  ],
  example: "Vollständige Verbrennung von Octan (Benzin-Modell): 2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O. Ein Liter Benzin wiegt etwa 0,74 kg und erzeugt beim Verbrennen rund 2,28 kg CO₂ – mehr als das Dreifache seiner eigenen Masse, weil Sauerstoff aus der Luft hinzukommt.",
  rule: "Fraktionierte Destillation trennt Erdöl nach Siedebereichen (London-Kräfte). Cracken verkürzt lange Ketten, Reformieren verzweigt sie. Verbrennung fossiler Kohlenwasserstoffe setzt zusätzliches CO₂ frei.",
  terms: [
    ["Fraktionierte Destillation", "Gas · Benzin · Kerosin · Diesel · Rückstand", "Trennung nach Kettenlänge und Siedetemperatur"],
    ["Cracken & Reformieren", "C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆ · Verzweigung", "mehr Kraftstoff und Chemie-Rohstoffe (ABU)"],
    ["CO₂-Bilanz Benzin", "ca. 2,28 kg CO₂ pro Liter Benzin", "fossiler Kohlenstoff verstärkt den Klimawandel"],
  ],
  scenes: [
    ["Destillation", "Rohöl erhitzen", "nach Sdp.", "Fraktionen", q("Wo im Fraktionierturm kondensieren die kürzesten Kohlenwasserstoffe?", "Ganz oben, weil sie wegen schwacher London-Kräfte die niedrigste Siedetemperatur haben.", "Ganz unten im heißen Sumpf.", "Alle Fraktionen kondensieren auf derselben Höhe.", "Je kürzer die Kette, desto niedriger die Siedetemperatur.", "Wo ist der Turm am kältesten?")],
    ["Cracken", "C₁₆H₃₄ spalten", "Hitze, Kat.", "C₈H₁₈ + C₈H₁₆", q("Wozu dient das Cracken in der Erdölraffinerie?", "Es spaltet überschüssige langkettige Alkane in kürzere Alkane und reaktive Alkene.", "Es verbindet kleine Gase zu Bitumen.", "Es trennt Wasser vom Öl.", "Cracken erhöht die Ausbeute an Benzin und Alkenen für die Kunststoffherstellung.", "Was bedeutet „to crack“?")],
    ["Umwelt", "1 L Benzin (0,74 kg)", "Verbrennung", "2,28 kg CO₂", q("Warum entsteht beim Verbrennen von 0,74 kg Benzin über 2,2 kg CO₂?", "Jedes Kohlenstoff-Atom verbindet sich mit zwei schweren Sauerstoff-Atomen aus der Luft.", "Weil das Gesetz der Massenerhaltung nicht gilt.", "Weil Benzin schwerer ist als Wasser.", "Die Masse des Luftsauerstoffs steckt im entstehenden CO₂ mit drin.", "Woher stammen die O-Atome im CO₂?")],
  ],
  check: q("Welche Eigenschaft der Kohlenwasserstoffe nutzt die fraktionierte Destillation von Erdöl?", "Die mit der Kettenlänge steigende Siedetemperatur.", "Die unterschiedliche Wasserlöslichkeit.", "Die elektrische Leitfähigkeit.", "Längere Ketten haben stärkere London-Wechselwirkungen und sieden höher.", "Wovon hängt die Trennung im Destillationsturm ab?"),
  transfer: [
    q("Warum ist es ökologisch problematisch, Erdöl einfach zu verbrennen statt sparsam stofflich zu nutzen?", "Der begrenzte Rohstoff geht unwiederbringlich verloren und erhöht den fossilen CO₂-Gehalt der Atmosphäre.", "Erdöl wächst innerhalb weniger Jahre nach.", "Verbrennung verbraucht kein O₂.", "Fossile Kohlenwasserstoffe sind endlich und klimawirksam.", "Denke an Ressourcen und Treibhausgase."),
    q("Warum werden beim Reformieren unverzweigte Alkane in verzweigte umgewandelt?", "Verzweigte Alkane zünden im Motor kontrollierter (höhere Klopffestigkeit / Oktanzahl).", "Verzweigte Alkane enthalten keinen Kohlenstoff.", "Unverzweigte Alkane brennen überhaupt nicht.", "Verzweigung verhindert unerwünschte Selbstzündung im Ottomotor.", "Wofür steht die Oktanzahl?"),
  ],
  lab: makeLab("erdoel-destillation"),
  practice: petrolCo2,
});

reactionLesson(ORGANIK, {
  id: "esterkondensation",
  title: "Säurekatalysierte Esterkondensation und Estereigenschaften",
  why: "Essigsäure riecht stechend, Ethanol nach Desinfektionsmittel – doch zusammen mit einem Tropfen Schwefelsäure entsteht ein fruchtiger Klebstoff- und Obstduft: ein Ester.",
  bindings: { T: 6, ABU: 6 },
  explanation: [
    "Erhitzt man eine Carbonsäure mit einem Alkohol in Gegenwart einer starken Säure als Katalysator (meist konzentrierte Schwefelsäure), entsteht ein Carbonsäureester und Wasser: Carbonsäure + Alkohol ⇌ Ester + Wasser. Weil sich zwei Moleküle unter Abspaltung eines kleinen Moleküls (H₂O) verbinden, nennt man diese Reaktion eine Kondensationsreaktion (Esterkondensation).",
    "Der Säurekatalysator (H⁺-Ionen) beschleunigt die Reaktion entscheidend: Durch Protonierung des Carbonyl-Sauerstoff-Atoms wird das Carboxy-C-Atom stärker positiv polarisiert, sodass der Alkohol leichter angreifen kann. Der Katalysator wird am Ende wieder freigesetzt und nicht verbraucht.",
    "Ester besitzen andere Eigenschaften als ihre Ausgangsstoffe: Da sie kein H-Atom an einem Sauerstoff-Atom tragen, bilden sie untereinander keine Wasserstoffbrücken, sondern nur Dipol-Dipol- und London-Wechselwirkungen. Deshalb sind kurzkettige Ester leicht flüchtig (niedrigerer Siedepunkt als die Carbonsäure), riechen fruchtig und lösen sich kaum in Wasser – beim Schütteln mit Wasser scheidet sich der Ester meist als obere Phase ab.",
  ],
  example: "CH₃–COOH + HO–CH₂–CH₃ ⇌ CH₃–COO–CH₂–CH₃ + H₂O (H⁺-Katalysator). Ethansäure (Sdp. 118 °C) und Ethanol (Sdp. 78 °C) bilden Ethansäureethylester (Sdp. 77 °C) und Wasser.",
  rule: "Esterkondensation: Carbonsäure + Alkohol ⇌ Ester + Wasser (säurekatalysiert). Ester bilden untereinander keine Wasserstoffbrücken → niedrigerer Siedepunkt, geringe Wasserlöslichkeit, fruchtiger Geruch.",
  terms: [
    ["Esterkondensation", "R–COOH + HO–R′ ⇌ R–COO–R′ + H₂O", "Kondensation unter Wasserabspaltung (H⁺-Katalysator)"],
    ["Katalysator", "konz. H₂SO₄ (liefert H⁺)", "beschleunigt die Einstellung, wird nicht verbraucht"],
    ["Estereigenschaften", "Dipol-Dipol + London, keine eigenen H-Brücken", "flüchtig, fruchtig, wenig wasserlöslich"],
  ],
  scenes: [
    ["Kondensation", "Säure + Alkohol", "− H₂O (H⁺)", "Ester + Wasser", q("Was wird bei jeder Esterkondensation neben dem Ester abgespalten?", "Ein Wasser-Molekül H₂O.", "Wasserstoffgas H₂.", "Kohlenstoffdioxid CO₂.", "Die OH-Gruppe und ein H-Atom bilden gemeinsam ein Wasser-Molekül.", "Warum heißt es Kondensation?")],
    ["Katalysator", "ohne / mit H₂SO₄", "H⁺ beschleunigt", "schnelle Bildung", q("Welche Aufgabe hat die konzentrierte Schwefelsäure bei der Esterbildung?", "Sie wirkt als Katalysator (und bindet zudem Wasser) und beschleunigt die Reaktion.", "Sie wird als Hauptprodukt in den Ester eingebaut.", "Sie neutralisiert den Alkohol.", "H⁺-Ionen senken die Aktivierungsenergie der Veresterung.", "Wird ein Katalysator verbraucht?")],
    ["Siedepunkt", "Essigsäure 118 °C → Ester 77 °C", "keine O–H-Gruppe", "flüchtig", q("Warum riecht man Ethansäureethylester sofort, obwohl seine Molekülmasse größer ist als die von Essigsäure?", "Ohne eigene Wasserstoffbrücken verdunstet der Ester leicht und gelangt in die Nase.", "Weil Ester leichter sind als Wasserstoff.", "Weil Ester Ionen sind.", "Schwächere zwischenmolekulare Kräfte führen zu höherer Flüchtigkeit.", "Welche Wechselwirkung fällt weg?")],
  ],
  check: q("Welche Produkte entstehen bei der säurekatalysierten Reaktion von Propansäure mit Ethanol?", "Propansäureethylester und Wasser.", "Ethansäurepropylester und Wasserstoff.", "Propanon und Wasser.", "Carbonsäure + Alkohol → Ester + Wasser; der Säureteil bestimmt den ersten Namensteil.", "Ordne Säure- und Alkoholteil richtig zu."),
  transfer: [
    q("Im Schülerversuch gibst du das Reaktionsgemisch nach dem Erhitzen in Wasser. Warum schwimmt der Ester als Schicht obenauf?", "Er ist kaum wasserlöslich (überwiegend unpolare Reste, keine eigenen H-Brücken) und hat eine geringere Dichte als Wasser.", "Er reagiert sofort zu Salz.", "Er ist schwerer als Wasser.", "Unmischbarkeit durch Polaritätsunterschied + geringere Dichte ergeben eine obere Phase.", "Warum trennen sich zwei Phasen?"),
    q("Warum spaltet ein Molekül Ethansäureethylester im Unterschied zu Ethansäure in Wasser keine Protonen ab?", "Es besitzt kein acides H-Atom an einem Sauerstoff-Atom.", "Es enthält keine Sauerstoff-Atome.", "Es ist ein festes Salz.", "Die O–H-Gruppe der Säure wurde durch –O–R′ ersetzt.", "Was braucht eine Brönsted-Säure?"),
  ],
  lab: makeLab("esterkondensation"),
  practice: esterMass,
});

reactionLesson(ORGANIK, {
  id: "esterhydrolyse-verseifung",
  title: "Reversibilität bei Estern: Hydrolyse und Verseifung",
  why: "Warum werden alte Fette ranzig und wie stellt man aus Öl und Natronlauge Kernseife her? Beides beruht auf der Rückreaktion der Esterbildung – der Esterhydrolyse.",
  bindings: { ABU: 6 },
  explanation: [
    "Die säurekatalysierte Esterkondensation ist eine umkehrbare (reversible) Reaktion: Ester reagieren mit Wasser in Gegenwart von H⁺-Ionen wieder zu Carbonsäure und Alkohol zurück (säurekatalysierte Esterhydrolyse). Weil Hin- und Rückreaktion gleichzeitig ablaufen, bleibt immer ein Gemisch aus Edukten und Produkten im Gleichgewicht übrig.",
    "Im Alltag erklärt diese Reversibilität vieles: Fette sind Ester aus Glycerin und Fettsäuren. Werden sie mit Feuchtigkeit und Enzymen (Lipasen) gespalten, entstehen freie kurzkettige Carbonsäuren wie Butansäure – Butter wird ranzig. Auch Fruchtaromen in sauren Getränken verlieren mit der Zeit an Intensität, weil der Ester langsam hydrolysiert.",
    "Anders verläuft die baseninduzierte Esterhydrolyse (Verseifung) mit Natronlauge oder Kalilauge: Ester + OH⁻ → Carboxylat-Anion + Alkohol. Da die Hydroxid-Ionen die frei werdende Carbonsäure sofort irreversibel zum negativ geladenen Carboxylat-Ion deprotonieren, ist die Rückreaktion blockiert – der Ester wird praktisch vollständig gespalten. Genau so entstehen aus Fetten und Lauge Seifen (Natrium- bzw. Kaliumsalze der Fettsäuren).",
  ],
  example: "Verseifung von Ethansäureethylester mit Natronlauge: CH₃–COO–C₂H₅ + OH⁻ → CH₃–COO⁻ + C₂H₅OH. Die Natrium-Ionen bleiben als Gegenionen (Natriumethanoat); bei Fetten entstehen Glycerin und Seifen-Anionen.",
  rule: "Säurekatalysierte Esterhydrolyse ist reversibel (Gleichgewicht mit Carbonsäure + Alkohol). Baseninduzierte Esterhydrolyse (Verseifung) ist irreversibel, weil Carboxylat-Ionen gebildet werden.",
  terms: [
    ["Säurehydrolyse", "R–COO–R′ + H₂O ⇌ R–COOH + R′–OH", "reversibel, führt zum Gleichgewicht"],
    ["Verseifung (basisch)", "R–COO–R′ + OH⁻ → R–COO⁻ + R′–OH", "irreversibel, vollständige Spaltung"],
    ["Alltagsbezug", "Ranzigwerden von Butter · Seifensieden", "Esterspaltung bei Fetten (Triglyceriden)"],
  ],
  scenes: [
    ["Säurehydrolyse", "Ester + H₂O (H⁺)", "reversibel", "Säure + Alkohol", q("Warum bleibt bei der säurekatalysierten Esterhydrolyse immer Ester übrig?", "Weil Hin- und Rückreaktion (Hydrolyse und Kondensation) zu einem Gleichgewicht führen.", "Weil Wasser nicht mit Estern reagiert.", "Weil die Säure den Ester schützt.", "Beide Reaktionsrichtungen laufen parallel ab.", "Was bedeutet der Doppelpfeil ⇌?")],
    ["Verseifung", "Ester + NaOH", "irreversibel", "Carboxylat⁻ + Alkohol", q("Warum verläuft die baseninduzierte Esterhydrolyse praktisch vollständig?", "Die Carbonsäure wird sofort zum Carboxylat-Ion deprotoniert, das nicht mehr verestert.", "Weil Natronlauge als Katalysator unverbraucht bleibt.", "Weil Wasser dabei entsteht.", "Die Säure-Base-Reaktion entzieht die Carbonsäure dem Gleichgewicht.", "Welches Ion entsteht aus der Carbonsäure?")],
    ["Ranzige Butter", "Fett + Wasser", "Hydrolyse", "Butansäure (Geruch)", q("Wie entsteht der stechende Geruch ranziger Butter?", "Durch Hydrolyse von Fettestern wird unter anderem Butansäure (Buttersäure) freigesetzt.", "Butter verdampft zu Methan.", "Butter oxidiert zu Kochsalz.", "Fette sind Ester; ihre Spaltung setzt freie Fettsäuren frei.", "Welche Stoffklasse sind Fette?")],
  ],
  check: q("Worin besteht der entscheidende Unterschied zwischen säurekatalysierter und baseninduzierter Esterhydrolyse?", "Die säurekatalysierte Hydrolyse ist umkehrbar (Katalysator H⁺), die baseninduzierte verbraucht OH⁻ und läuft praktisch vollständig ab.", "Bei der basischen Hydrolyse entsteht kein Alkohol.", "Die saure Hydrolyse liefert Seife.", "OH⁻ wird stöchiometrisch verbraucht und bildet das stabile Carboxylat-Ion.", "Wird OH⁻ verbraucht oder katalytisch zurückgebildet?"),
  transfer: [
    q("Wie kannst du die Ausbeute bei der säurekatalysierten Esterkondensation erhöhen?", "Einen Ausgangsstoff (z. B. Alkohol) im Überschuss einsetzen oder entstehendes Wasser entfernen.", "Viel Wasser hinzufügen.", "Die Temperatur auf 0 °C senken.", "Wird Wasser entfernt oder ein Edukt im Überschuss eingesetzt, wird die Rückreaktion zurückgedrängt.", "Wie beeinflusst man ein reversibles Gleichgewicht?"),
    q("Welche beiden Produkte entstehen beim Kochen eines pflanzlichen Öls mit Natronlauge?", "Glycerin und Natriumsalze der Fettsäuren (Kernseife).", "Glucose und Essigsäure.", "Ethanol und Wasser.", "Fette sind Ester aus Glycerin und drei Fettsäuren; mit NaOH entstehen Glycerin und Fettsäure-Natriumsalze.", "Aus welchen Bausteinen besteht ein Fettmolekül?"),
  ],
  lab: makeLab("esterhydrolyse"),
});

// ─── GH LB 6: Kondensation und Biomoleküle ──────────────────────────────

reactionLesson(ORGANIK, {
  id: "kondensation-fette",
  title: "Kondensationsreaktion und Bau von Fettmolekülen",
  why: "Butter ist fest, Olivenöl flüssig – doch beide gehören zu derselben Stoffklasse: Carbonsäureester aus dem dreiwertigen Alkohol Glycerin und drei Fettsäuren.",
  bindings: { GH: 6 },
  explanation: [
    "Bei einer Kondensationsreaktion verknüpfen sich zwei Moleküle unter Abspaltung eines kleinen Moleküls, meist Wasser (H₂O). Dieses Grundprinzip verbindet alle drei großen Biomolekülklassen: Fette entstehen über Esterbindungen, Proteine über Peptidbindungen und Di- sowie Polysaccharide über glykosidische Bindungen.",
    "Ein Fettmolekül (Triacylglycerin / Triglycerid) entsteht durch dreifache Veresterung des dreiwertigen Alkohols Glycerin (Propan-1,2,3-triol) mit drei langkettigen Carbonsäuren (Fettsäuren). Dabei werden drei Wasser-Moleküle abgespalten, und es entstehen drei charakteristische Estergruppen (–COO–) im Fettmolekül.",
    "Ob ein Fett bei Raumtemperatur fest oder flüssig (Öl) ist, hängt von den Fettsäuren ab: Gesättigte Fettsäuren (z. B. Stearinsäure) haben gerade Ketten, lagern sich dicht zusammen und bilden starke London-Wechselwirkungen → hohe Schmelztemperatur (fest). Einfach oder mehrfach ungesättigte cis-Fettsäuren (z. B. Ölsäure, Linolsäure) haben Knicke in der Kette, liegen lockerer und sind daher flüssig. Mehrfach ungesättigte Fettsäuren wie Linol- und α-Linolensäure sind essenziell.",
  ],
  example: "Glycerin (C₃H₈O₃) + 3 Fettsäuren (R–COOH) ⇌ Fettmolekül (Triglycerid mit 3 Estergruppen) + 3 H₂O. Stearinsäure (C18:0) schmilzt bei 69 °C, Ölsäure (C18:1 cis) schon bei 13 °C.",
  rule: "Kondensation = Verknüpfung unter Wasserabspaltung. Fette sind Dreifachester aus Glycerin und drei Fettsäuren (Strukturmerkmal: drei Estergruppen –COO–). Mehr cis-Doppelbindungen → niedrigere Schmelztemperatur.",
  terms: [
    ["Kondensationsreaktion", "Monomere → größeres Molekül + H₂O", "Grundprinzip von Fetten, Proteinen, Kohlenhydraten"],
    ["Fettmolekül (Triglycerid)", "1 Glycerin + 3 Fettsäuren → Fett + 3 H₂O", "Strukturmerkmal: 3 Estergruppen –COO–"],
    ["Fettsäuren", "gesättigt (fest) · ungesättigt cis (flüssig, Knick)", "Linol- und α-Linolensäure sind essenziell"],
  ],
  scenes: [
    ["Veresterung", "Glycerin + 3 Fettsäuren", "− 3 H₂O", "Fettmolekül", q("Wie viele Wasser-Moleküle werden bei der Bildung eines Fettmoleküls abgespalten?", "Drei – eines an jeder der drei Hydroxygruppen des Glycerins.", "Eines.", "Sechs.", "Glycerin trägt drei OH-Gruppen, die jeweils mit einer Fettsäure eine Esterbindung eingehen.", "Wie viele OH-Gruppen hat Glycerin?")],
    ["Strukturmerkmal", "Fettmolekül", "erkennen an", "3 Estergruppen", q("An welchem Strukturmerkmal erkennst du ein Fettmolekül?", "An drei Estergruppen (–COO–), die ein Glycerin-Gerüst mit langen Alkylketten verbinden.", "An Peptidbindungen (–CO–NH–).", "An Glucose-Ringen.", "Fette sind Carbonsäureester des Glycerins.", "Welche funktionelle Gruppe verbindet Glycerin und Fettsäure?")],
    ["Schmelzpunkt", "Ölsäure (13 °C) vs. Stearinsäure (69 °C)", "cis-Knick", "schwächer gepackt", q("Warum ist Olivenöl bei 20 °C flüssig, Kokosfett aber fest?", "Olivenöl enthält viele ungesättigte cis-Fettsäuren mit Knicken, sodass die London-Kräfte schwächer sind.", "Olivenöl enthält keine Esterbindungen.", "Kokosfett besteht aus Proteinen.", "Knicke verhindern eine dichte Packung der Kohlenwasserstoffketten.", "Wie beeinflusst ein Knick den Abstand der Ketten?")],
  ],
  check: q("Aus welchen Bausteinen ist ein Fettmolekül aufgebaut?", "Aus einem Glycerin-Baustein und drei Fettsäure-Resten, verknüpft über Esterbindungen.", "Aus Glucose-Ringen.", "Aus Aminosäuren über Peptidbindungen.", "Fette sind Triacylglycerine (Carbonsäureester des Glycerins).", "Welche beiden Stoffklassen reagieren zur Esterbindung?"),
  transfer: [
    q("Warum sind Fette praktisch unlöslich in Wasser?", "Die drei langen unpolaren Kohlenwasserstoffketten dominieren; sie bilden keine Wasserstoffbrücken mit Wasser.", "Fette enthalten zu viele Ionen.", "Fette bestehen nur aus Sauerstoff.", "Wegen der langen hydrophoben Ketten sind Fette lipophil und hydrophob.", "Welche Molekülteile machen den Großteil eines Fettmoleküls aus?"),
    q("Warum müssen wir Linolsäure und α-Linolensäure mit der Nahrung aufnehmen?", "Sie sind essenzielle Fettsäuren, die der menschliche Körper nicht selbst herstellen kann.", "Sie liefern mehr Energie als alle anderen Fette.", "Sie sind die einzigen gesättigten Fettsäuren.", "Der Körper kann Doppelbindungen an ω-3- und ω-6-Position nicht einbauen.", "Was bedeutet „essenziell“ in der Ernährung?"),
  ],
  lab: makeLab("fettsaeuren"),
});

reactionLesson(ORGANIK, {
  id: "proteine-peptidbindung",
  title: "Proteine: Aminosäuren und Peptidbindung",
  why: "Muskeln, Antikörper, Hämoglobin und Verdauungsenzyme bestehen aus Proteinen. Ihr gemeinsames Bauprinzip ist eine einzige Verknüpfung: die Peptidbindung.",
  bindings: { GH: 6 },
  explanation: [
    "Proteine (Eiweiße) sind Makromoleküle aus vielen Aminosäuren. Jede Aminosäure besitzt am zentralen Kohlenstoff-Atom sowohl eine Aminogruppe (–NH₂) als auch eine Carboxygruppe (–COOH) sowie einen charakteristischen Rest R, der bestimmt, ob der Baustein polar, unpolar, sauer oder basisch ist.",
    "Reagiert die Carboxygruppe einer Aminosäure mit der Aminogruppe einer zweiten Aminosäure, spaltet sich ein Wasser-Molekül ab (Kondensation). Es entsteht eine Peptidbindung (–CO–NH–). Zwei Aminosäuren bilden ein Dipeptid, drei ein Tripeptid, viele hundert ein Polypeptid bzw. Protein. Bei n Aminosäuren entstehen (n − 1) Peptidbindungen und (n − 1) Wasser-Moleküle.",
    "Die Abfolge der Aminosäuren legt fest, wie sich die Kette über Wasserstoffbrücken, Ionenbindungen und Wechselwirkungen der Reste dreidimensional faltet. Diese Raumstruktur ist entscheidend für die biologische Funktion (z. B. als Enzym oder Antikörper). Durch Hitze, starke Säuren oder Schwermetall-Ionen wird die Faltung zerstört (Denaturierung) – die Peptidbindungen selbst bleiben dabei erhalten.",
  ],
  example: "Glycin + Alanin → Gly-Ala (Dipeptid) + H₂O. Die neue Verknüpfung –CO–NH– ist die Peptidbindung. Beim Kochen eines Eis gerinnt das Eiklar durch Hitze-Denaturierung.",
  rule: "Proteine entstehen durch Kondensation von Aminosäuren unter Wasserabspaltung. Ihr charakteristisches Strukturmerkmal ist die Peptidbindung (–CO–NH–). Denaturierung zerstört die Raumstruktur, nicht die Peptidbindungen.",
  terms: [
    ["Aminosäure", "H₂N–CH(R)–COOH", "Aminogruppe + Carboxygruppe + Rest R"],
    ["Peptidbindung", "–COOH + H₂N– → –CO–NH– + H₂O", "Strukturmerkmal aller Peptide und Proteine"],
    ["Denaturierung", "Hitze · starke Säure · Schwermetalle", "Funktionsverlust durch zerstörte Raumstruktur"],
  ],
  scenes: [
    ["Kondensation", "2 Aminosäuren", "− H₂O", "Dipeptid (–CO–NH–)", q("Welche beiden Gruppen reagieren bei der Bildung einer Peptidbindung?", "Die Carboxygruppe der einen und die Aminogruppe der anderen Aminosäure.", "Zwei Hydroxygruppen.", "Zwei Alkylreste.", "–COOH und H₂N– verbinden sich unter Abspaltung von H₂O zur Peptidbindung –CO–NH–.", "Welche zwei funktionellen Gruppen trägt jede Aminosäure?")],
    ["Kettenzahl", "10 Aminosäuren", "verknüpfen", "9 Peptidbindungen", q("Wie viele Wasser-Moleküle werden abgespalten, wenn 10 Aminosäuren zu einer Kette kondensieren?", "9 Wasser-Moleküle.", "10 Wasser-Moleküle.", "20 Wasser-Moleküle.", "Zwischen 10 Kettengliedern liegen 9 Verknüpfungen, also 9 Peptidbindungen und 9 H₂O.", "Zähle die Zwischenräume in einer Kette.")],
    ["Denaturierung", "Eiklar erhitzen", "Faltung bricht", "gerinnt weiß", q("Was geschieht beim Kochen eines Hühnereis auf Teilchenebene?", "Die räumliche Faltung der Proteine wird zerstört; die Peptidbindungen bleiben aber intakt.", "Die Proteine zerfallen in Kohlenstoff und Wasser.", "Die Proteine verwandeln sich in Fette.", "Hitze löst die schwächeren Kräfte der Raumstruktur, nicht die kovalenten Peptidbindungen.", "Bleibt die Kette als solche bestehen?")],
  ],
  check: q("An welchem Strukturmerkmal erkennst du ein Protein bzw. Peptid?", "An der Peptidbindung –CO–NH– zwischen den Aminosäure-Bausteinen.", "An drei Estergruppen am Glycerin.", "An glykosidischen Bindungen zwischen Glucose-Ringen.", "Die Peptidbindung ist das eindeutige Erkennungszeichen von Peptiden und Proteinen.", "Vergleiche Ester-, Peptid- und glykosidische Bindung."),
  transfer: [
    q("Warum ist hohes Fieber über 41 °C für den Menschen lebensgefährlich?", "Körpereigene Enzyme (Proteine) können denaturieren und ihre Funktion verlieren.", "Die Peptidbindungen verwandeln sich in Zucker.", "Alle Fette werden sofort fest.", "Ohne intakte Raumstruktur arbeiten lebenswichtige Enzyme nicht mehr.", "Aus welcher Stoffklasse bestehen Enzyme?"),
    q("Warum bleiben nach dem Kochen von Fleisch die Aminosäuren als Nährstoffe erhalten?", "Die Denaturierung löst nur die Faltung, zerstört aber nicht die Aminosäuren und Peptidbindungen.", "Kochen erzeugt neue Aminosäuren aus Wasser.", "Proteine werden durch Hitze zu Stärke.", "Die Verdauung spaltet die Kette ohnehin in Aminosäuren auf.", "Werden die Bausteine selbst beim Denaturieren zerstört?"),
  ],
  lab: makeLab("peptidbindung"),
});

reactionLesson(ORGANIK, {
  id: "kohlenhydrate-zucker",
  title: "Kohlenhydrate: Mono-, Di- und Polysaccharide",
  why: "Traubenzucker gibt sofort Energie, Malzzucker steckt im Getreide und Stärke in Kartoffeln – alle bestehen aus demselben Grundbaustein: Glucose.",
  bindings: { GH: 6 },
  explanation: [
    "Kohlenhydrate (Saccharide) bestehen aus Kohlenstoff, Wasserstoff und Sauerstoff. Der wichtigste Einfachzucker (Monosaccharid) ist Traubenzucker (Glucose, C₆H₁₂O₆). In wässriger Lösung liegt Glucose überwiegend als Sechsring vor (Ringform der Glucose), der fünf Hydroxygruppen trägt – deshalb ist Glucose sehr gut wasserlöslich.",
    "Verknüpfen sich zwei Monosaccharide durch eine Kondensationsreaktion unter Abspaltung eines Wasser-Moleküls, entsteht ein Zweifachzucker (Disaccharid) mit einer charakteristischen glykosidischen Bindung (Sauerstoffbrücke –O– zwischen zwei Zuckerringen). So bilden zwei Glucose-Moleküle Malzzucker (Maltose, C₁₂H₂₂O₁₁); Glucose und Fructose bilden Haushaltszucker (Saccharose).",
    "Werden hunderte bis tausende Glucose-Bausteine über glykosidische Bindungen verknüpft, entstehen Vielfachzucker (Polysaccharide) wie Stärke (Energiespeicher in Kartoffeln, Reis, Getreide) oder Cellulose (Gerüststoff pflanzlicher Zellwände, für den Menschen unverdaulicher Ballaststoff). Durch ihre vielen Ringe sind Polysaccharide nicht süß und kaum wasserlöslich, lassen sich aber im Körper (Stärke) enzymatisch wieder zu Glucose spalten.",
  ],
  example: "2 C₆H₁₂O₆ (Glucose) → C₁₂H₂₂O₁₁ (Maltose) + H₂O. Durch die Wasserabspaltung hat Maltose zwei H-Atome und ein O-Atom weniger als zwei einzelne Glucose-Moleküle zusammen.",
  rule: "Kohlenhydrate werden nach der Anzahl ihrer Zuckerbausteine eingeteilt: Mono- (Glucose), Di- (Maltose, Saccharose) und Polysaccharide (Stärke, Cellulose). Strukturmerkmal verknüpfter Zucker ist die glykosidische Bindung (–O– zwischen Zuckerringen).",
  terms: [
    ["Monosaccharid", "Glucose (C₆H₁₂O₆), Ringform", "Einfachzucker, süß, sehr gut wasserlöslich"],
    ["Disaccharid", "2 C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O (Maltose)", "glykosidische Bindung zwischen zwei Ringen"],
    ["Polysaccharid", "(C₆H₁₀O₅)ₙ (Stärke, Cellulose)", "viele Glucose-Ringe, nicht süß, Speicher-/Gerüststoff"],
  ],
  scenes: [
    ["Monosaccharid", "Glucose (Ringform)", "1 Baustein", "C₆H₁₂O₆", q("Warum löst sich Glucose (Traubenzucker) sehr gut in Wasser?", "Jeder Glucose-Ring trägt fünf polare Hydroxygruppen, die Wasserstoffbrücken zu Wasser bilden.", "Glucose besteht aus Ionen.", "Glucose ist unpolar.", "Viele OH-Gruppen machen das Molekül stark hydrophil.", "Welche funktionelle Gruppe tritt an Glucose mehrfach auf?")],
    ["Disaccharid", "2 Glucose-Ringe", "− H₂O", "Maltose", q("Welche Bindung verbindet die beiden Glucose-Ringe in der Maltose?", "Eine glykosidische Bindung (–O–-Brücke).", "Eine Peptidbindung (–CO–NH–).", "Eine Esterbindung (–COO–).", "Verknüpfte Kohlenhydrate erkennt man an der glykosidischen Bindung.", "Vergleiche Fette, Proteine und Zucker.")],
    ["Polysaccharid", "Stärke in Kartoffeln", "viele Glucose-Ringe", "Speicherstoff", q("Warum schmeckt ein Stück trockenes Brot nach langem Kauen leicht süß?", "Enzyme im Speichel (Amylase) spalten die Stärke-Polysaccharide in süße Maltose- und Glucose-Stücke.", "Stärke wandelt sich durch Luft in Fett um.", "Im Speichel ist Kochsalz.", "Durch Hydrolyse der glykosidischen Bindungen entstehen kürzere, süß schmeckende Zucker.", "Aus welchem Baustein besteht Stärke?")],
  ],
  check: q("Warum hat das Disaccharid Maltose die Summenformel C₁₂H₂₂O₁₁ und nicht C₁₂H₂₄O₁₂?", "Bei der Kondensation zweier Glucose-Moleküle wird ein Wasser-Molekül (H₂O) abgespalten.", "Weil zwei O-Atome verloren gehen.", "Weil Maltose nur elf C-Atome hat.", "2 · C₆H₁₂O₆ − H₂O = C₁₂H₂₂O₁₁.", "Was wird bei einer Kondensation abgespalten?"),
  transfer: [
    q("Vergleiche Stärke und Cellulose: Beide bestehen aus Glucose. Warum kann der Mensch Stärke verdauen, Cellulose aber nicht?", "Die räumliche Verknüpfung der glykosidischen Bindungen unterscheidet sich; unsere Enzyme spalten nur die Bindungsart der Stärke.", "Cellulose enthält Stickstoff.", "Stärke hat keine glykosidischen Bindungen.", "Enzyme arbeiten hochspezifisch; Cellulose wirkt als wertvoller Ballaststoff.", "Woran liegt es, ob ein Enzym eine Bindung spalten kann?"),
    q("Du sollst im Labor eine unbekannte Strukturformel als Fett, Protein oder Disaccharid einordnen. Sie zeigt zwei Sechsringe über eine –O–-Brücke. Worum handelt es sich?", "Um ein Disaccharid (Kohlenhydrat) mit glykosidischer Bindung.", "Um ein Fett.", "Um ein Protein.", "Zwei Zuckerringe mit –O–-Brücke kennzeichnen ein Disaccharid.", "Welches Strukturmerkmal gehört zu welcher Klasse?"),
  ],
  lab: makeLab("kohlenhydrate"),
});

reactionLesson(ORGANIK, {
  id: "ernaehrung-biomolekuele",
  title: "Ernährungsphysiologische Bedeutung von Biomolekülen",
  why: "Ein Schokoriegel und ein Vollkornbrot liefern beide Energie – aber sie wirken im Körper ganz verschieden. Wer Energiedichte, Baustoffe und essenzielle Bestandteile kennt, bewertet Lebensmittel fundiert.",
  bindings: { GH: 6 },
  explanation: [
    "Fette, Kohlenhydrate und Proteine erfüllen im Körper unterschiedliche ernährungsphysiologische Aufgaben: Kohlenhydrate (17 kJ/g) sind die schnell verfügbaren Hauptenergielieferanten, besonders für Gehirn und Muskeln. Komplexe Polysaccharide (Stärke aus Vollkorn) lassen den Blutzuckerspiegel langsamer und gleichmäßiger steigen als reiner Traubenzucker.",
    "Fette liefern mit 37 kJ/g mehr als doppelt so viel Energie pro Gramm wie Kohlenhydrate oder Proteine. Sie dienen als langfristige Energiereserve, Wärmeschutz, Organpolster, Lösungsmittel für fettlösliche Vitamine (A, D, E, K) und Quelle essenzieller ungesättigter Fettsäuren. Zugleich erhöhen sehr fettreiche Produkte die Energiedichte stark.",
    "Proteine (17 kJ/g) sind vor allem Baustoffe für Zellen, Muskeln, Enzyme, Hormone und Antikörper; sie liefern die essenziellen Aminosäuren, die der Körper nicht selbst bilden kann. Eine ausgewogene Ernährung betrachtet deshalb nicht nur die Gesamtenergie (kJ), sondern auch Nährstoffqualität, Ballaststoffe, ungesättigte Fettsäuren und ausreichende Proteinzufuhr.",
  ],
  example: "100 g eines Snacks enthalten 50 g Kohlenhydrate, 30 g Fett und 6 g Protein: E = 50 · 17 + 30 · 37 + 6 · 17 = 850 + 1110 + 102 = 2062 kJ. Obwohl Fett nur 30 % der Masse ausmacht, liefert es über 53 % der gesamten Energie!",
  rule: "Energiefaktoren: Kohlenhydrate 17 kJ/g, Proteine 17 kJ/g, Fette 37 kJ/g. Kohlenhydrate = schnelle Energie, Fette = Energiespeicher & fettlösliche Vitamine, Proteine = Baustoffe & Enzyme.",
  terms: [
    ["Energiefaktoren (LMIV)", "KH 17 kJ/g · Protein 17 kJ/g · Fett 37 kJ/g", "Fett liefert mehr als doppelt so viel Energie je Gramm"],
    ["Baustoffe & Schutz", "Proteine (Enzyme, Muskeln) · Fette (Vitamine A, D, E, K)", "essenzielle Aminosäuren und Fettsäuren nötig"],
    ["Energiedichte", "E / m in kJ/g", "unterscheidet leichte von sehr energiereichen Speisen"],
  ],
  scenes: [
    ["Energiefaktor", "1 g Fett vs. 1 g Zucker", "Vergleich", "37 kJ vs. 17 kJ", q("Warum steigt die Energiedichte eines Lebensmittels besonders stark mit dem Fettgehalt?", "Fett liefert 37 kJ pro Gramm – mehr als doppelt so viel wie Kohlenhydrate oder Proteine (17 kJ/g).", "Fett bindet besonders viel Wasser.", "Kohlenhydrate liefern keine Energie.", "Der hohe Energiefaktor von 37 kJ/g macht Fett zum energiereichsten Makronährstoff.", "Vergleiche 37 und 17 kJ/g.")],
    ["Baustoff", "Proteine", "Aufgabe", "Zellen, Enzyme", q("Was ist die Hauptaufgabe von Nahrungsproteinen im Körper?", "Sie liefern Aminosäuren als Baustoffe für Körperproteine, Muskeln, Enzyme und Antikörper.", "Sie speichern nur Wärme unter der Haut.", "Sie sind ausschließlich unverdauliche Ballaststoffe.", "Proteine sind primär Baustoffe, erst nachrangig Energielieferanten.", "Wofür braucht der Körper Aminosäuren?")],
    ["Blutzucker", "Stärke vs. Glucose", "Verdauung", "langsam vs. schnell", q("Warum sättigt Vollkornbrot länger als Traubenzucker?", "Stärke muss erst schrittweise enzymatisch gespalten werden, und Ballaststoffe verzögern die Aufnahme.", "Traubenzucker hat keine Energie.", "Vollkornbrot besteht aus reinem Fett.", "Polysaccharide geben Glucose nach und nach ins Blut ab.", "Muss Glucose noch gespalten werden?")],
  ],
  check: q("Warum gehören etwas pflanzliches Öl oder Nüsse auch zu einem Salat?", "Fette ermöglichen die Aufnahme fettlöslicher Vitamine (A, D, E, K) und liefern essenzielle Fettsäuren.", "Weil Salat ohne Öl keine Kohlenhydrate enthält.", "Weil Öl Proteine in Stärke umwandelt.", "Fettlösliche Vitamine brauchen eine lipophile Phase zur Aufnahme im Darm.", "Welche Vitamine lösen sich nur in Fett?"),
  transfer: [
    q("Ein Müsliriegel enthält 20 g Fett und 60 g Kohlenhydrate (pro 100 g). Welche Aussage stimmt?", "Fett macht nur ein Fünftel der Masse aus, liefert aber mit 740 kJ fast 42 % der Energie aus Fett und Kohlenhydraten.", "Fett liefert genau 20 % der Energie.", "Kohlenhydrate liefern 37 kJ/g.", "Massenanteil und Energieanteil unterscheiden sich wegen des Faktors 37 zu 17 deutlich.", "Rechne 20 · 37 und 60 · 17."),
    q("Warum ist eine einseitige Diät ganz ohne Fette und mit zu wenig Protein gesundheitlich riskant?", "Es fehlen essenzielle Fettsäuren, fettlösliche Vitamine und essenzielle Aminosäuren für den Zellaufbau.", "Der Körper braucht ausschließlich Glucose.", "Ohne Fett kann man kein Wasser trinken.", "Alle drei Makronährstoffgruppen erfüllen spezifische lebenswichtige Aufgaben.", "Welche Stoffe kann der Körper nicht selbst bilden?"),
  ],
  lab: makeLab("energiebilanz"),
  practice: nutrition,
});
