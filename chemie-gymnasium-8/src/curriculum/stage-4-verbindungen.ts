import { ANIONS, CATIONS, ionLabel, saltFormula, saltFormulaCounts, saltName, saltRatio } from "../chemistry/model";
import { makeLab } from "../lab/definitions";
import type { Stage } from "../model/types";
import { cases, cc, choiceField, lesson, numberField, withSlips } from "./helpers";

const id = "verbindungen";

export const STAGE_VERBINDUNGEN: Stage = {
  id,
  stageNumber: 4,
  title: "Chemische Verbindungen und ihre Eigenschaften",
  subtitle: "Vom Daltonschen Atommodell zum Kern-Hülle-Modell: Metalle, Moleküle, Salze und Ionen",
  icon: "🧂",
  accent: "#9333ea",
  badgeTitle: "Strukturprofi",
  lehrplanLabel: "C8 LB 4 (NTG)",
  lessons: [
    lesson(id, 1, {
      id: "leitfaehigkeit",
      title: "Reibungselektrizität und elektrische Leitfähigkeit",
      subtitle: "Molekulare Stoffe, Metalle und Salze im Leitfähigkeitstest; Atome, Moleküle und Ionen als Bausteine",
      bindings: { NTG: 4 },
      why: "Warum leitet Salzwasser Strom, Zuckerwasser aber nicht? Die Antwort zeigt, dass Stoffe aus ganz verschiedenen Bausteinen aufgebaut sind.",
      html: "<p><strong>Reibungselektrizität:</strong> Reibt man einen Kunststoffstab mit Wolle, wird er elektrisch geladen. Zwei so geriebene Kunststoffstäbe <strong>stoßen sich ab</strong>, ein Kunststoffstab und ein mit Seide geriebener Glasstab <strong>ziehen sich an</strong>. Es gibt also zwei Arten von Ladung, positive und negative; gleichartige stoßen sich ab, verschiedenartige ziehen sich an. Beim Reiben gehen negativ geladene <strong>Elektronen</strong> von einem Stoff auf den anderen über – Materie enthält elektrische Ladungen. Das kann Daltons Modell ungeladener Atomkugeln nicht erklären.</p><p>Mit einem <strong>Leitfähigkeitsprüfer</strong> unterscheidest du drei Stoffgruppen. <strong>Metalle</strong> leiten fest und flüssig. <strong>Salze</strong> wie Natriumchlorid leiten fest nicht, wohl aber als <strong>Schmelze</strong> oder in <strong>wässriger Lösung</strong>. <strong>Molekulare Stoffe</strong> wie Zucker oder reines Wasser leiten in keinem Zustand. Strom fließt nur, wenn <strong>bewegliche Ladungsträger</strong> vorhanden sind: Die Bausteine der Reinstoffe sind <strong>Atome</strong> (Metalle), <strong>Moleküle</strong> (ungeladen) oder <strong>Ionen</strong> (geladene Teilchen in Salzen). Man unterscheidet die Verbindungsklassen <strong>molekulare Verbindungen</strong> und <strong>Salze</strong>.</p><div class=\"example\"><strong>Beispiel:</strong> Festes Kochsalz: Lampe bleibt dunkel. Kochsalzlösung: Lampe leuchtet. Zuckerlösung: Lampe bleibt dunkel. Deutung: Im Salz gibt es Ionen, die erst in Lösung oder Schmelze beweglich werden; Zucker besteht aus ungeladenen Molekülen.</div>",
      rule: "Gleichartige Ladungen stoßen sich ab, verschiedenartige ziehen sich an · Strom braucht bewegliche Ladungsträger · Metalle leiten fest und flüssig, Salze nur geschmolzen oder gelöst, molekulare Stoffe gar nicht",
      terms: [
        ["Ladungen", "gleichartig → Abstoßung · verschiedenartig → Anziehung", "Reibungselektrizität: Elektronen wechseln den Stoff"],
        ["Leitfähigkeit", "Metall: fest und flüssig · Salz: Schmelze und Lösung · molekularer Stoff: nie", "bewegliche Ladungsträger nötig"],
        ["Bausteine der Reinstoffe", "Atome · Moleküle · Ionen", "Ionen sind elektrisch geladene Teilchen"],
      ],
      quiz: [
        "Eine Zuckerlösung leitet den Strom nicht, eine Kochsalzlösung schon. Wie deutest du das?",
        "Kochsalz besteht aus Ionen, die in Lösung beweglich sind; Zucker besteht aus ungeladenen Molekülen.",
        "Zucker löst sich nicht in Wasser.",
        "Nur bewegliche geladene Teilchen leiten den Strom; Zuckermoleküle sind ungeladen.",
      ],
      lab: makeLab("leitfaehigkeit"),
      exercises: [
        cases(
          "leitfaehigkeit-deuten",
          [
            cc("Welcher Stoff leitet im festen Zustand den Strom?", "Kupfer", ["Kochsalz", "Zucker"], "Metalle leiten auch im festen Zustand.", "Woraus bestehen Kabel?"),
            cc("Zwei mit Wolle geriebene Kunststoffstäbe werden einander genähert. Was beobachtest du?", "Sie stoßen sich ab.", ["Sie ziehen sich an.", "Es passiert nichts."], "Beide tragen gleichartige Ladung.", "Sind die Ladungen gleich oder verschieden?"),
            cc("Wann leitet Natriumchlorid den Strom?", "Als Schmelze oder in wässriger Lösung", ["Nur als fester Kristall", "Nie"], "Erst dann sind die Ionen beweglich.", "Wann können sich die Ionen bewegen?"),
          ],
          [
            cc("Ein unbekannter weißer Feststoff leitet fest nicht, als Lösung aber gut. Zu welcher Stoffgruppe gehört er wahrscheinlich?", "Zu den Salzen", ["Zu den Metallen", "Zu den molekularen Stoffen"], "Dieses Leitfähigkeitsverhalten ist typisch für Ionenverbindungen.", "Welche Stoffgruppe leitet nur gelöst?"),
            cc("Warum zeigt die Reibungselektrizität eine Grenze des Daltonschen Atommodells?", "Beim Reiben werden Ladungen übertragen; Daltons Atome sind aber ungeladene, unteilbare Kugeln.", ["Weil Dalton keine Kunststoffe kannte.", "Weil Reibung Atome zerstört."], "Atome müssen geladene Bestandteile enthalten.", "Was wird beim Reiben übertragen?"),
          ],
        ),
        cases(
          "bausteine",
          [
            cc("Aus welchen Bausteinen bestehen Salze?", "Aus Ionen", ["Aus ungeladenen Molekülen", "Nur aus einer Atomart"], "Salze sind aus positiv und negativ geladenen Ionen aufgebaut.", "Welche Bausteine sind geladen?"),
            cc("Was ist ein Ion?", "Ein elektrisch geladenes Teilchen", ["Ein ungeladenes Molekül", "Ein besonders großes Atom"], "Ionen tragen positive oder negative Ladung.", "Was unterscheidet ein Ion von einem Atom?"),
          ],
          [
            cc("Destilliertes Wasser leitet praktisch nicht, Leitungswasser schon. Warum?", "Leitungswasser enthält gelöste Salze mit beweglichen Ionen.", ["Leitungswasser enthält Metallatome.", "Destilliertes Wasser ist ein Metall."], "Schon kleine Mengen gelöster Ionen machen Wasser leitfähig.", "Was ist im Leitungswasser gelöst?"),
            cc("Ordne zu: ein Stoff, der in keinem Zustand leitet, aus kleinen abgeschlossenen Teilchen.", "Molekularer Stoff", ["Metall", "Salz"], "Moleküle sind ungeladen und tragen keinen Strom.", "Welche Bausteine sind ungeladen und abgeschlossen?"),
          ],
        ),
      ],
    }),
    lesson(id, 2, {
      id: "metallbindung",
      title: "Metalle und das Elektronengasmodell",
      subtitle: "Grenzen des Daltonschen Modells, Metallbindung, Duktilität, Leitfähigkeit und Glanz",
      bindings: { NTG: 4 },
      profil: true,
      why: "Ein Kupferdraht lässt sich biegen, leitet Strom und Wärme und glänzt. Mit massiven Kugeln erklärst du nichts davon – mit dem Elektronengas alles.",
      html: "<p>Metalle sind <strong>verformbar</strong> (duktil), leiten <strong>Wärme</strong> und <strong>elektrischen Strom</strong> gut und haben einen typischen <strong>Glanz</strong>. Daltons Modell aus massiven, ungeladenen Kugeln stößt hier an seine <strong>Grenze</strong>: Es enthält keine beweglichen Ladungsträger, die den Strom leiten könnten.</p><p>Das <strong>Elektronengasmodell</strong> beschreibt ein Metall so: Die Metallatome geben einen Teil ihrer Elektronen ab. Zurück bleiben positiv geladene <strong>Atomrümpfe</strong>, die regelmäßig angeordnet sind. Die abgegebenen Elektronen bewegen sich frei zwischen ihnen als <strong>Elektronengas</strong> und halten die Atomrümpfe zusammen (<strong>Metallbindung</strong>). Damit erklärst du die Eigenschaften: Legt man eine Spannung an, wandern die freien Elektronen – Strom fließt. Verschiebt ein Hammerschlag die Schichten der Atomrümpfe, hält das Elektronengas sie weiter zusammen – das Metall verformt sich, statt zu brechen. Die beweglichen Elektronen werfen Licht zurück (Glanz) und übertragen Wärme schnell.</p><div class=\"example\"><strong>Beispiel:</strong> Gold lässt sich zu Blattgold hämmern, das dünner als ein Haar ist. Die Schichten der Gold-Atomrümpfe gleiten aneinander vorbei, und das Elektronengas hält sie in jeder neuen Lage zusammen.</div>",
      rule: "Elektronengasmodell: positiv geladene Atomrümpfe im Gas frei beweglicher Elektronen · erklärt Leitfähigkeit (Elektronen wandern), Duktilität (Schichten gleiten, Zusammenhalt bleibt), Glanz und Wärmeleitung",
      terms: [
        ["Atomrumpf", "positiv geladener Rest eines Metallatoms", "regelmäßig angeordnet"],
        ["Elektronengas", "frei bewegliche Elektronen zwischen den Atomrümpfen", "Metallbindung hält das Metall zusammen"],
        ["Metalleigenschaften", "duktil · leitet Strom und Wärme · glänzt", "alle durch das Elektronengas erklärt"],
      ],
      quiz: [
        "Warum leiten Metalle den elektrischen Strom?",
        "Sie enthalten frei bewegliche Elektronen, die beim Anlegen einer Spannung wandern.",
        "Ihre Atome sind besonders klein.",
        "Im Elektronengasmodell tragen die freien Elektronen den Strom.",
      ],
      lab: makeLab("elektronengas"),
      exercises: [
        cases(
          "elektronengas",
          [
            cc("Was hält im Elektronengasmodell ein Metall zusammen?", "Die Anziehung zwischen positiven Atomrümpfen und frei beweglichen Elektronen", ["Ungeladene Atome, die sich berühren", "Moleküle, die aneinander kleben"], "Das ist die Metallbindung.", "Welche Ladungen ziehen sich an?"),
            cc("Warum lässt sich ein Metall verformen, ohne zu brechen?", "Die Schichten der Atomrümpfe gleiten aneinander vorbei; das Elektronengas hält sie weiter zusammen.", ["Weil die Atome beim Hämmern weich werden.", "Weil das Metall dabei schmilzt."], "Der Zusammenhalt hängt nicht von festen Partnern ab.", "Bleibt die Anziehung nach dem Verschieben erhalten?"),
            cc("Welche Teilchen bewegen sich, wenn Strom durch einen Kupferdraht fließt?", "Elektronen", ["Kupfer-Atomrümpfe", "Moleküle"], "Die Atomrümpfe bleiben an ihren Plätzen.", "Welche Teilchen sind frei beweglich?"),
          ],
          [
            cc("Warum reicht Daltons Atommodell nicht aus, um die elektrische Leitfähigkeit von Metallen zu erklären?", "Daltons Atome sind ungeladene, massive Kugeln ohne bewegliche Ladungsträger.", ["Weil Dalton Metalle für Nichtmetalle hielt.", "Weil Daltons Atome zu schwer sind."], "Für Stromleitung braucht man bewegliche Ladungen.", "Was fehlt Daltons Kugeln?"),
            cc("Warum fühlt sich ein Metallgeländer im Winter kälter an als ein Holzgeländer, obwohl beide gleich kalt sind?", "Metall leitet Wärme besser und entzieht der Hand schneller Wärme.", ["Weil Metall tatsächlich kälter ist.", "Weil Holz selbst Wärme erzeugt."], "Die beweglichen Elektronen transportieren Wärme schnell.", "Welches Material leitet Wärme besser?"),
          ],
        ),
        cases(
          "metalleigenschaften",
          [
            cc("Welche Eigenschaft haben alle Metalle?", "Sie leiten Strom gut.", ["Sie sind bei 20 °C alle fest.", "Sie sind alle magnetisch."], "Quecksilber ist flüssig, nur wenige Metalle sind magnetisch; leiten tun alle.", "Welche Eigenschaft erklärt das Elektronengas für jedes Metall?"),
            cc("Was bedeutet „duktil“?", "Verformbar, ohne zu brechen", ["Spröde und leicht zerbrechlich", "Durchsichtig"], "Metalle lassen sich walzen, hämmern und zu Drähten ziehen.", "Was passiert beim Hämmern von Kupfer?"),
          ],
          [
            cc("Ein Stoff glänzt metallisch, ist aber spröde und leitet nur schwach. Wie ordnest du ihn ein?", "Als Halbmetall, z. B. Silicium", ["Als typisches Metall", "Als Salz"], "Halbmetalle zeigen nur einen Teil der Metalleigenschaften.", "Passt er ganz zum Elektronengasmodell?"),
            cc("Warum sind Kochtöpfe aus Metall, die Griffe aber oft aus Kunststoff?", "Metall leitet Wärme gut zum Essen, Kunststoff leitet schlecht und schützt die Hand.", ["Weil Kunststoff schwerer ist.", "Weil Metall keine Wärme leitet."], "Hier nutzt man Wärmeleitung und Wärmedämmung gezielt.", "Was soll der Griff verhindern?"),
          ],
        ),
      ],
    }),
    lesson(id, 3, {
      id: "molekuel-ionengitter",
      title: "Molekulare und ionogene Verbindungen",
      subtitle: "Nichtmetall + Nichtmetall oder Metall + Nichtmetall, gerichtete und ungerichtete Anziehung, Molekül- und Verhältnisformel",
      bindings: { NTG: 4 },
      why: "Wasser und Kochsalz sind beide Verbindungen – trotzdem schmilzt das eine bei 0 °C und das andere erst bei 801 °C. Der Unterschied liegt im Bau.",
      html: "<p>Reagiert ein <strong>Nichtmetall mit einem Nichtmetall</strong>, entsteht eine <strong>molekulare Verbindung</strong>: Ungeladene Nichtmetallatome sind <strong>gerichtet</strong> aneinander gebunden und bilden abgeschlossene <strong>Moleküle</strong>, z. B. H<sub>2</sub>O, CO<sub>2</sub>, HCl. Ihre <strong>Molekülformel</strong> gibt die Atome eines Moleküls an.</p><p>Reagiert ein <strong>Metall mit einem Nichtmetall</strong>, entsteht ein <strong>Salz</strong> (ionogene Verbindung): Es besteht aus positiv geladenen <strong>Metall-Kationen</strong> und negativ geladenen <strong>Nichtmetall-Anionen</strong>. Jedes Ion zieht alle umgebenden Ionen entgegengesetzter Ladung gleichmäßig in alle Richtungen an – <strong>ungerichtet</strong>. So entsteht ein <strong>Ionengitter</strong>, das man sich als dichte <strong>Kugelpackung</strong> großer Anionen und kleinerer Kationen vorstellen kann (Ionenbindung). Ein Ionengitter enthält keine abgeschlossenen Moleküle; die <strong>Verhältnisformel</strong> gibt nur das <strong>Zahlenverhältnis</strong> der Ionen an: NaCl bedeutet Na<sup>+</sup> : Cl<sup>−</sup> = 1 : 1, MgCl<sub>2</sub> bedeutet Mg<sup>2+</sup> : Cl<sup>−</sup> = 1 : 2.</p><div class=\"example\"><strong>Beispiel:</strong> Natrium (Metall) + Chlor (Nichtmetall) → Natriumchlorid, ein Salz aus Na<sup>+</sup>- und Cl<sup>−</sup>-Ionen. Wasserstoff + Chlor (zwei Nichtmetalle) → Chlorwasserstoff, ein Molekül HCl.</div>",
      rule: "Nichtmetall + Nichtmetall → molekulare Verbindung: Moleküle, gerichtete Bindung, Molekülformel · Metall + Nichtmetall → Salz: Ionengitter, ungerichtete Anziehung, Verhältnisformel",
      terms: [
        ["Molekulare Verbindung", "Nichtmetall + Nichtmetall", "Moleküle mit gerichteter Bindung; Molekülformel"],
        ["Salz (ionogene Verbindung)", "Metall + Nichtmetall", "Ionengitter mit ungerichteter Anziehung; Verhältnisformel"],
        ["Ionenbindung", "Anziehung zwischen Kationen und Anionen", "Modell der Kugelpackung"],
      ],
      quiz: [
        "Warum schreibt man für Natriumchlorid eine Verhältnisformel und keine Molekülformel?",
        "Es gibt keine abgeschlossenen NaCl-Moleküle; im Ionengitter stehen Na⁺ und Cl⁻ im Verhältnis 1 : 1.",
        "Weil Natriumchlorid aus nur einer Atomart besteht.",
        "Jedes Ion ist von mehreren Gegenionen umgeben; die Formel gibt nur das Zahlenverhältnis an.",
      ],
      lab: makeLab("teilchenverbaende"),
      exercises: [
        cases(
          "verbindungsklasse",
          [
            cc("Magnesium reagiert mit Sauerstoff. Welche Verbindungsklasse entsteht?", "Ein Salz (Magnesiumoxid)", ["Eine molekulare Verbindung", "Ein Gemisch"], "Metall + Nichtmetall → Salz.", "Ist Magnesium ein Metall?"),
            cc("Kohlenstoff reagiert mit Sauerstoff zu Kohlenstoffdioxid. Welche Verbindungsklasse ist das?", "Eine molekulare Verbindung", ["Ein Salz", "Eine Legierung"], "Nichtmetall + Nichtmetall → Moleküle.", "Sind beide Elemente Nichtmetalle?"),
            cc("Wie wirkt die Anziehung im Ionengitter?", "Ungerichtet, gleichmäßig in alle Richtungen", ["Gerichtet zwischen zwei bestimmten Partnern", "Gar nicht, die Ionen berühren sich nur"], "Jedes Ion zieht alle umgebenden Gegenionen an.", "Hat ein Ion einen festen Partner?"),
          ],
          [
            cc("Was bedeutet die Verhältnisformel CaCl₂?", "Im Ionengitter kommen auf ein Calcium-Ion zwei Chlorid-Ionen.", ["Ein Molekül aus einem Ca-Atom und zwei Cl-Atomen.", "Calcium und Chlor im Massenverhältnis 1 : 2."], "Verhältnisformeln geben das Zahlenverhältnis der Ionen an.", "Gibt es CaCl₂-Moleküle?"),
            cc("Warum schmilzt Natriumchlorid erst bei 801 °C, Wasser schon bei 0 °C?", "Im Ionengitter müssen starke Anziehungen zwischen allen Ionen überwunden werden; zwischen Wassermolekülen wirken nur schwache Kräfte.", ["Weil Natriumchlorid schwerer ist.", "Weil Wasser keine Bindungen hat."], "Beim Schmelzen von Wasser bleiben die Moleküle erhalten; nur der Zusammenhalt zwischen ihnen wird gelöst.", "Was muss beim Schmelzen überwunden werden?"),
          ],
        ),
        cases(
          "formelart",
          [
            cc("Welche Formel ist eine Molekülformel?", "H₂O", ["NaCl", "MgO"], "Wasser besteht aus Molekülen.", "Welcher Stoff ist aus Nichtmetallen aufgebaut?"),
            cc("Welche Teilchen enthält ein Ionengitter?", "Kationen und Anionen", ["Nur ungeladene Atome", "Moleküle"], "Positiv und negativ geladene Ionen ziehen sich an.", "Welche Ladungen haben die Bausteine?"),
          ],
          [
            cc("Ein Mitschüler sagt: „Ein Natriumchlorid-Molekül besteht aus einem Na⁺ und einem Cl⁻.“ Was ist falsch?", "Natriumchlorid bildet kein Molekül, sondern ein Ionengitter; NaCl gibt nur das Verhältnis an.", ["Nichts, das ist richtig.", "Es müsste Na₂Cl heißen."], "Im Gitter ist jedes Na⁺ von sechs Cl⁻ umgeben.", "Gibt es abgeschlossene Teilchen?"),
            cc("Wie modellierst du ein Ionengitter mit Kugeln?", "Große Anionenkugeln dicht gepackt, kleinere Kationen in den Lücken, abwechselnd entgegengesetzt geladen", ["Paare aus je zwei Kugeln mit Abstand", "Eine einzige große Kugel"], "Das Modell der Kugelpackung zeigt die ungerichtete Anziehung.", "Welche Ionen sind größer?"),
          ],
        ),
      ],
    }),
    lesson(id, 4, {
      id: "salzformeln",
      title: "Verhältnisformeln und Namen von Salzen",
      subtitle: "Aus Ionenladungen und Molekül-Ionen Formeln ableiten, Salzname und Formel ineinander übersetzen",
      bindings: { NTG: 4 },
      profil: true,
      why: "Auf Mineralwasser, Dünger und Medikamenten stehen Salznamen wie Calciumcarbonat oder Kaliumnitrat. Mit den Ionenladungen schreibst du ihre Formeln selbst.",
      html: "<p>Ein Salz ist nach außen <strong>elektrisch neutral</strong>: Die Summe der positiven und negativen Ladungen ist null. Aus den <strong>vorgegebenen Ionenladungen</strong> bestimmst du das kleinste ganzzahlige Zahlenverhältnis: Al<sup>3+</sup> und O<sup>2−</sup> → 2 · (+3) + 3 · (−2) = 0 → <strong>Al<sub>2</sub>O<sub>3</sub></strong>. Neben einatomigen Ionen gibt es <strong>Molekül-Ionen</strong>, geladene Teilchen aus mehreren Atomen, z. B. Hydroxid OH<sup>−</sup>, Nitrat NO<sub>3</sub><sup>−</sup>, Carbonat CO<sub>3</sub><sup>2−</sup>, Sulfat SO<sub>4</sub><sup>2−</sup>, Phosphat PO<sub>4</sub><sup>3−</sup> und Ammonium NH<sub>4</sub><sup>+</sup>. Kommt ein Molekül-Ion mehrfach vor, setzt man es in <strong>Klammern</strong>: Ca(NO<sub>3</sub>)<sub>2</sub>.</p><p>Der <strong>Salzname</strong> nennt zuerst das Kation, dann das Anion: Natriumchlorid, Aluminiumoxid, Calciumnitrat, Ammoniumsulfat. Bildet ein Metall Ionen verschiedener Ladung, steht die Ladungszahl als <strong>römische Zahl</strong> in Klammern: Eisen(III)-chlorid FeCl<sub>3</sub>, Blei(IV)-oxid PbO<sub>2</sub>.</p><div class=\"example\"><strong>Beispiel:</strong> Aluminiumsulfat: Al<sup>3+</sup> und SO<sub>4</sub><sup>2−</sup>. Kleinstes gemeinsames Vielfaches der Ladungszahlen 3 und 2 ist 6: 2 Al<sup>3+</sup> (+6) und 3 SO<sub>4</sub><sup>2−</sup> (−6). Formel: Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>.</div>",
      rule: "Summe der Ladungen = 0 · kleinstes ganzzahliges Verhältnis · Molekül-Ionen bei Mehrfachauftreten in Klammern · Name: Kation + Anion, römische Ladungszahl bei Metallen mit mehreren Ionenladungen",
      terms: [
        ["Molekül-Ionen", "OH<sup>−</sup> · NO<sub>3</sub><sup>−</sup> · CO<sub>3</sub><sup>2−</sup> · SO<sub>4</sub><sup>2−</sup> · PO<sub>4</sub><sup>3−</sup> · NH<sub>4</sub><sup>+</sup>", "Hydroxid, Nitrat, Carbonat, Sulfat, Phosphat, Ammonium"],
        ["Einatomige Anionen", "Cl<sup>−</sup> chlorid · Br<sup>−</sup> bromid · O<sup>2−</sup> oxid · S<sup>2−</sup> sulfid", "Endung -id"],
        ["Verhältnisformel", "Al<sub>2</sub>O<sub>3</sub> · Ca(NO<sub>3</sub>)<sub>2</sub> · Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>", "Ladungssumme null"],
      ],
      quiz: [
        "Welche Verhältnisformel hat Calciumnitrat (Ca²⁺, NO₃⁻)?",
        "Ca(NO₃)₂",
        "CaNO₃₂",
        "Zwei Nitrat-Ionen gleichen die Ladung +2 aus; das Molekül-Ion steht in Klammern.",
      ],
      lab: makeLab("salzformel"),
      exercises: [
        {
          id: "salzformel-ableiten",
          make(rng, level) {
            const c = rng.pick(CATIONS);
            const a = rng.pick(ANIONS);
            const [nc, na] = saltRatio(c.charge, a.charge);
            const formula = saltFormula(c, a);
            const name = saltName(c, a);
            const wrongs = new Set<string>();
            wrongs.add(saltFormulaCounts(c, na === nc ? nc + 1 : na, a, nc === na ? 1 : nc));
            wrongs.add(saltFormulaCounts(c, 1, a, 1));
            wrongs.add(saltFormulaCounts(c, nc, a, na + 1));
            wrongs.delete(formula);
            const others = [...wrongs].slice(0, 2);
            if (level === 1) {
              return {
                prompt: `Stelle die Verhältnisformel des Salzes aus den Ionen ${ionLabel(c)} und ${ionLabel(a)} auf.`,
                given: [`Kation: ${ionLabel(c)} (${c.name})`, `Anion: ${ionLabel(a)} (${a.name})`],
                formulaHint: "Ladungen ausgleichen: Anzahl Kationen · Ladung + Anzahl Anionen · Ladung = 0",
                fields: [choiceField(rng, "Formel", formula, others)],
                steps: [
                  `Ladungszahlen ${c.charge} und ${Math.abs(a.charge)} ausgleichen.`,
                  `${nc} · (+${c.charge}) + ${na} · (−${Math.abs(a.charge)}) = 0.`,
                  `<strong>${formula}</strong> (${name})`,
                ],
              };
            }
            return {
              prompt: `Wie lautet die Verhältnisformel von <strong>${name}</strong>? Wie viele Anionen kommen auf ${nc === 1 ? "ein Kation" : `${nc} Kationen`}?`,
              given: [],
              formulaHint: "Ionen aus dem Namen ablesen, Ladungen ausgleichen, Molekül-Ionen bei Bedarf einklammern",
              fields: [choiceField(rng, "Formel", formula, others), withSlips(numberField("Anionen:", na, "", 0), [nc, "Zähle die Anionen, nicht die Kationen."])],
              steps: [
                `Ionen: ${ionLabel(c)} und ${ionLabel(a)}.`,
                `Verhältnis Kationen : Anionen = ${nc} : ${na}.`,
                `<strong>${formula}</strong>`,
              ],
            };
          },
        },
        cases(
          "salzname",
          [
            cc("Wie heißt FeCl₃?", "Eisen(III)-chlorid", ["Eisentrichlorid-Molekül", "Eisen(II)-chlorid"], "Drei Cl⁻ gleichen die Ladung von Fe³⁺ aus.", "Welche Ladung hat das Eisen-Ion?"),
            cc("Welche Formel hat Natriumcarbonat (Na⁺, CO₃²⁻)?", "Na₂CO₃", ["NaCO₃", "Na(CO₃)₂"], "Zwei Na⁺ gleichen die Ladung −2 aus.", "Wie viele Na⁺ brauchst du für −2?"),
            cc("Wofür steht die römische Zahl in Blei(IV)-oxid?", "Für die Ladungszahl des Blei-Ions: Pb⁴⁺", ["Für die Anzahl der Sauerstoff-Ionen", "Für die vierte Spalte im Periodensystem"], "Daraus folgt PbO₂ mit 2 O²⁻.", "Welche Ladung hat das Blei-Ion?"),
          ],
          [
            cc("Ein Dünger enthält Ammoniumnitrat. Welche Ionen und welche Formel?", "NH₄⁺ und NO₃⁻: NH₄NO₃", ["NH₃ und NO₃: NH₃NO₃", "N⁺ und NO₃⁻: NNO₃"], "Beide Molekül-Ionen sind einfach geladen, Verhältnis 1 : 1.", "Welche Ladungen haben Ammonium und Nitrat?"),
            cc("Warum schreibt man Ca(OH)₂ und nicht CaOH₂?", "Zwei ganze Hydroxid-Ionen sind gemeint; ohne Klammer stünden nur zwei H-Atome da.", ["Weil Klammern schöner aussehen.", "Weil Calcium zweiwertig ist und Klammern immer folgen."], "Die Klammer zeigt, dass die 2 für das ganze Molekül-Ion gilt.", "Worauf bezieht sich die tiefgestellte 2?"),
          ],
        ),
      ],
    }),
    lesson(id, 5, {
      id: "salzeigenschaften",
      title: "Eigenschaften von Salzen",
      subtitle: "Kristallinität, Sprödigkeit, Leitfähigkeit von Schmelzen und Lösungen, Ionenwanderung",
      bindings: { NTG: 4 },
      profil: true,
      why: "Ein Salzkristall zerspringt beim Hammerschlag, ein Stück Kupfer verbiegt sich nur. Der Bau aus Ionen erklärt, warum.",
      html: "<p>Die Eigenschaften der Salze folgen aus ihrem <strong>Aufbau aus Ionen</strong>: Salze sind <strong>kristallin</strong> – die regelmäßige Anordnung im Ionengitter zeigt sich in den ebenen Flächen der Kristalle. Sie haben hohe Schmelztemperaturen, weil die starke Anziehung aller Ionen überwunden werden muss. Salze sind <strong>spröde</strong>: Verschiebt ein Schlag eine Schicht des Gitters um einen halben Ionenabstand, liegen gleich geladene Ionen übereinander, stoßen sich ab, und der Kristall zerbricht.</p><p>Im festen Salz sitzen die Ionen fest im Gitter; es leitet nicht. In der <strong>Schmelze</strong> und in <strong>wässriger Lösung</strong> sind die Ionen beweglich, das Salz leitet. Legt man eine Spannung an, wandern die Kationen zum Minuspol und die Anionen zum Pluspol (<strong>Ionenwanderung</strong>). Farbige Ionen machen das sichtbar: Blaue Kupfer-Ionen wandern zum Minuspol.</p><div class=\"example\"><strong>Beispiel:</strong> Ein mit Kupfer(II)-chlorid-Lösung getränkter Filterpapierstreifen wird an eine Spannungsquelle angeschlossen. Nach einigen Minuten hat sich die blaue Farbe zum Minuspol hin verschoben: Die Kupfer-Ionen sind positiv geladen.</div>",
      rule: "Salze: kristallin, hohe Schmelztemperatur, spröde (gleich geladene Ionen stoßen sich nach dem Verschieben ab) · leiten nur als Schmelze oder Lösung · Kationen wandern zum Minuspol, Anionen zum Pluspol",
      terms: [
        ["Sprödigkeit", "Verschiebung um einen halben Ionenabstand → Abstoßung", "der Kristall bricht"],
        ["Leitfähigkeit", "fest: nein · Schmelze und Lösung: ja", "bewegliche Ionen nötig"],
        ["Ionenwanderung", "Kationen → Minuspol · Anionen → Pluspol", "sichtbar mit farbigen Ionen"],
      ],
      quiz: [
        "Warum zerspringt ein Salzkristall beim Hammerschlag?",
        "Verschobene Schichten bringen gleich geladene Ionen nebeneinander, die sich abstoßen.",
        "Weil das Elektronengas fehlt, das die Ionen schmilzt.",
        "Im Ionengitter führt schon eine kleine Verschiebung zur Abstoßung gleichnamiger Ladungen.",
      ],
      lab: makeLab("salzeigenschaften"),
      exercises: [
        cases(
          "salzeigenschaften-deuten",
          [
            cc("Wohin wandern Kupfer-Ionen (Cu²⁺) in einer Lösung, an die eine Spannung angelegt ist?", "Zum Minuspol", ["Zum Pluspol", "Sie bleiben stehen"], "Positiv geladene Ionen werden vom Minuspol angezogen.", "Welche Ladung hat das Kupfer-Ion?"),
            cc("Warum leitet festes Natriumchlorid nicht?", "Die Ionen sitzen fest im Gitter und können sich nicht bewegen.", ["Es enthält keine Ionen.", "Es enthält zu viele Elektronen."], "Leitung braucht bewegliche Ladungsträger.", "Können sich die Ionen im Kristall bewegen?"),
            cc("Welche Eigenschaft zeigt sich in den ebenen Flächen eines Salzkristalls?", "Die regelmäßige Anordnung der Ionen im Gitter", ["Das Elektronengas", "Die Bildung von Molekülen"], "Kristallinität ist die Folge des geordneten Ionengitters.", "Wie sind die Ionen angeordnet?"),
          ],
          [
            cc("Ein Metall verbiegt sich unter dem Hammer, ein Salzkristall bricht. Erkläre den Unterschied.", "Im Metall hält das Elektronengas verschobene Atomrümpfe zusammen; im Salz stoßen sich nach dem Verschieben gleich geladene Ionen ab.", ["Metalle sind härter als Salze.", "Salze enthalten Elektronengas, Metalle nicht."], "Der Unterschied liegt in der Art der Bindung.", "Was passiert nach dem Verschieben in beiden Gittern?"),
            cc("Warum wird Streusalz auf Straßen nicht durch Regen in Strom leitende Pfützen „gefährlich“?", "Salzlösungen leiten zwar besser, aber nur bei angelegter Spannung fließt Strom; die Pfütze selbst erzeugt keine.", ["Weil gelöstes Salz nie leitet.", "Weil Regen das Salz in Moleküle umwandelt."], "Leitfähigkeit heißt: Strom kann fließen, wenn eine Spannung anliegt.", "Was braucht ein Stromkreis außer Ladungsträgern?"),
          ],
        ),
        cases(
          "ionenwanderung",
          [
            cc("Wohin wandern Chlorid-Ionen (Cl⁻)?", "Zum Pluspol", ["Zum Minuspol", "Zu beiden Polen gleichzeitig"], "Negativ geladene Ionen werden vom Pluspol angezogen.", "Welche Ladung hat das Chlorid-Ion?"),
            cc("Warum hat Natriumchlorid eine hohe Schmelztemperatur?", "Im Ionengitter wirken starke Anziehungskräfte zwischen allen Ionen.", ["Weil es aus großen Molekülen besteht.", "Weil Natrium ein Metall mit Elektronengas ist."], "Zum Schmelzen müssen diese Anziehungen überwunden werden.", "Welche Kräfte halten das Gitter zusammen?"),
          ],
          [
            cc("Im Versuch zur Ionenwanderung mit Kupfer(II)-chlorid wandert die blaue Farbe nach links. Wo ist der Minuspol?", "Links", ["Rechts", "Das lässt sich nicht sagen."], "Blaue Cu²⁺-Ionen sind positiv und wandern zum Minuspol.", "Welche Ionen sind blau?"),
            cc("Warum leitet eine Salzschmelze auch ohne Wasser?", "Beim Schmelzen wird das Gitter aufgelöst; die Ionen werden beweglich.", ["Weil beim Schmelzen Elektronengas entsteht.", "Weil sich in der Schmelze Wasser bildet."], "Beweglichkeit der Ionen, nicht das Wasser, ist entscheidend.", "Was ändert sich beim Schmelzen am Gitter?"),
          ],
        ),
      ],
    }),
    lesson(id, 6, {
      id: "ionennachweise",
      title: "Ionen nachweisen und Salze bestimmen",
      subtitle: "Fällungsreaktionen, Farbreaktionen und Flammenfärbung",
      bindings: { NTG: 4 },
      profil: true,
      why: "Was steckt im Mineralwasser oder im Dünger? Mit einigen Tropfen Reagenz und einer Flamme findest du heraus, welche Ionen ein Salz enthält.",
      html: "<p>Ionen in einer Lösung erkennst du an typischen <strong>Nachweisreaktionen</strong>:</p><ul><li><strong>Fällungsreaktionen:</strong> Zwei Ionen bilden ein schwer lösliches Salz, das als <strong>Niederschlag</strong> ausfällt. Halogenid-Ionen (z. B. Cl<sup>−</sup>) mit Silbernitrat-Lösung (angesäuert mit Salpetersäure): weißer Niederschlag (Silberchlorid). Sulfat-Ionen mit Bariumchlorid-Lösung (angesäuert mit Salzsäure): weißer Niederschlag (Bariumsulfat). Umgekehrt weist man Silber-Ionen mit Chlorid-Ionen und Barium-Ionen mit Sulfat-Ionen nach. Calcium-Ionen bilden mit Carbonat-Ionen weißes Calciumcarbonat. Carbonat-Ionen erkennst du daran, dass mit Salzsäure ein Gas entsteht, das Kalkwasser trübt.</li><li><strong>Farbreaktionen:</strong> Kupfer(II)-Ionen ergeben mit Ammoniak-Lösung eine tiefblaue Lösung, Eisen(III)-Ionen mit Kaliumthiocyanat-Lösung eine blutrote Färbung.</li><li><strong>Flammenfärbung:</strong> Natrium gelb, Kalium violett (durch Cobaltglas), Lithium karminrot, Calcium ziegelrot, Barium fahlgrün, Kupfer blaugrün.</li></ul><p>Weil ein Nachweis auch auf andere Ionen ansprechen kann (Barium- und Calcium-Ionen fallen beide mit Carbonat aus), kombiniert man mehrere Nachweise. Bariumverbindungen sind giftig – damit arbeitet nur die Lehrkraft.</p><div class=\"example\"><strong>Beispiel:</strong> Eine Lösung färbt die Flamme ziegelrot und gibt mit Silbernitrat einen weißen Niederschlag. Sie enthält Calcium-Ionen und Chlorid-Ionen: Es ist Calciumchlorid (CaCl<sub>2</sub>).</div>",
      rule: "Cl⁻: Silbernitrat → weiß · SO₄²⁻: Bariumchlorid → weiß · CO₃²⁻: Salzsäure → Gas trübt Kalkwasser · Ca²⁺: Carbonat → weiß · Cu²⁺: Ammoniak → tiefblau · Fe³⁺: Thiocyanat → blutrot · Flammen: Na gelb, K violett, Li karminrot, Ca ziegelrot, Ba fahlgrün, Cu blaugrün",
      terms: [
        ["Fällungsreaktion", "zwei Ionen bilden einen schwer löslichen Niederschlag", "z. B. Ag⁺ + Cl⁻ → AgCl (weiß)"],
        ["Farbreaktion", "Cu<sup>2+</sup> + Ammoniak → tiefblau · Fe<sup>3+</sup> + Thiocyanat → blutrot", "Färbung der Lösung"],
        ["Flammenfärbung", "Na gelb · K violett · Li karminrot · Ca ziegelrot · Ba fahlgrün · Cu blaugrün", "mit Magnesiastäbchen in der nicht leuchtenden Flamme"],
      ],
      quiz: [
        "Eine Lösung gibt mit Bariumchlorid-Lösung (angesäuert) einen weißen Niederschlag. Welche Ionen sind nachgewiesen?",
        "Sulfat-Ionen",
        "Chlorid-Ionen",
        "Barium- und Sulfat-Ionen bilden schwer lösliches, weißes Bariumsulfat.",
      ],
      lab: makeLab("ionennachweis"),
      exercises: [
        cases(
          "nachweis-zuordnen",
          [
            cc("Mit welchem Reagenz weist du Chlorid-Ionen nach?", "Silbernitrat-Lösung (weißer Niederschlag)", ["Bariumchlorid-Lösung", "Kaliumthiocyanat-Lösung"], "Silber- und Chlorid-Ionen bilden weißes Silberchlorid.", "Welches Ion bildet mit Cl⁻ einen Niederschlag?"),
            cc("Welche Flammenfarbe zeigen Natrium-Ionen?", "gelb", ["violett", "karminrot"], "Natrium färbt die Flamme intensiv gelb.", "Welche Farbe hat eine Straßenlaterne mit Natriumdampf?"),
            cc("Wie weist du Eisen(III)-Ionen nach?", "Mit Kaliumthiocyanat-Lösung: blutrote Färbung", ["Mit Silbernitrat: weißer Niederschlag", "Flammenfärbung: violett"], "Eisen(III)- und Thiocyanat-Ionen bilden einen roten Farbstoff.", "Welcher Nachweis ergibt eine rote Lösung?"),
          ],
          [
            cc("Eine Probe gibt mit Natriumcarbonat-Lösung einen weißen Niederschlag. Reicht das, um Calcium-Ionen sicher nachzuweisen?", "Nein, auch Barium-Ionen fallen weiß aus; die Flammenfärbung (ziegelrot oder fahlgrün) entscheidet.", ["Ja, nur Calcium bildet einen Niederschlag.", "Ja, wenn der Niederschlag weiß ist."], "Mehrere Nachweise zusammen machen das Ergebnis sicher.", "Welches andere Ion fällt ebenfalls aus?"),
            cc("Mineralwasser gibt mit Silbernitrat eine leichte weiße Trübung und färbt die Flamme ziegelrot. Was enthält es?", "Chlorid-Ionen und Calcium-Ionen", ["Sulfat-Ionen und Natrium-Ionen", "Eisen(III)-Ionen und Kupfer-Ionen"], "Silbernitrat zeigt Chlorid, die ziegelrote Flamme Calcium.", "Ordne jedem Nachweis ein Ion zu."),
          ],
        ),
        cases(
          "salz-bestimmen",
          [
            cc("Eine blaue Lösung wird mit Ammoniak tiefblau und gibt mit Bariumchlorid einen weißen Niederschlag. Welches Salz liegt vor?", "Kupfer(II)-sulfat", ["Kupfer(II)-chlorid", "Natriumsulfat"], "Tiefblau zeigt Cu²⁺, der Bariumsulfat-Niederschlag SO₄²⁻.", "Welche zwei Ionen sind nachgewiesen?"),
            cc("Eine Lösung färbt die Flamme karminrot. Welches Ion ist enthalten?", "Lithium-Ion (Li⁺)", ["Natrium-Ion (Na⁺)", "Kupfer-Ion (Cu²⁺)"], "Lithium färbt die Flamme karminrot.", "Welches Metall gibt eine tiefrote Flamme?"),
          ],
          [
            cc("Warum säuert man die Probe vor dem Sulfatnachweis mit Salzsäure an?", "Carbonat-Ionen würden mit Barium-Ionen ebenfalls einen weißen Niederschlag geben; die Säure entfernt sie als Gas.", ["Damit die Lösung blau wird.", "Weil Sulfat-Ionen nur in Säure existieren."], "So wird ein falsch positives Ergebnis vermieden.", "Welches andere Ion stört den Nachweis?"),
            cc("Eine Probe zeigt mit Salzsäure Bläschen, das Gas trübt Kalkwasser, die Flamme ist violett. Welches Salz liegt vor?", "Kaliumcarbonat (K₂CO₃)", ["Natriumchlorid (NaCl)", "Calciumsulfat (CaSO₄)"], "Das Gas ist Kohlenstoffdioxid aus Carbonat; violett zeigt Kalium.", "Welches Anion bildet mit Säure Kohlenstoffdioxid?"),
          ],
        ),
      ],
    }),
    lesson(id, 7, {
      id: "kern-huelle",
      title: "Das Kern-Hülle-Modell",
      subtitle: "Rutherfords Streuversuch, Proton, Neutron und Elektron",
      bindings: { NTG: 4 },
      why: "Dalton hielt Atome für massive Kugeln. Ein Versuch mit einer hauchdünnen Goldfolie zeigte, dass sie fast leer sind.",
      html: "<p>Versuche wie die Reibungselektrizität und die Leitfähigkeit zeigten, dass Atome <strong>elektrisch geladene Bausteine</strong> enthalten – Daltons unteilbare, massive Kugeln reichen nicht mehr aus. <strong>Ernest Rutherford</strong> ließ um 1910 positiv geladene <strong>α-Teilchen</strong> auf eine sehr dünne Goldfolie treffen. <strong>Beobachtung:</strong> Fast alle α-Teilchen flogen ungehindert hindurch, einige wurden abgelenkt, sehr wenige prallten zurück.</p><p><strong>Deutung (Kern-Hülle-Modell):</strong> Ein Atom besteht aus einem winzigen, positiv geladenen <strong>Atomkern</strong>, in dem fast die ganze Masse steckt, und einer im Vergleich riesigen, fast leeren <strong>Atomhülle</strong>. Im Kern befinden sich positiv geladene <strong>Protonen (p<sup>+</sup>)</strong> und ungeladene <strong>Neutronen (n)</strong>, beide mit etwa 1 u. In der Hülle bewegen sich die negativ geladenen, sehr leichten <strong>Elektronen (e<sup>−</sup>)</strong>. Ein Atom ist nach außen neutral: Es hat gleich viele Protonen wie Elektronen. Der Kern ist etwa 10 000- bis 100 000-mal kleiner als das Atom.</p><div class=\"example\"><strong>Beispiel:</strong> Ein Natriumatom hat 11 Protonen und 12 Neutronen im Kern und 11 Elektronen in der Hülle. Ein α-Teilchen, das zufällig genau auf den Kern zufliegt, wird von dessen positiver Ladung abgestoßen und prallt zurück.</div>",
      rule: "Streuversuch: fast alle α-Teilchen fliegen durch → Atom fast leer · wenige prallen zurück → winziger, positiver, schwerer Kern · Kern: Protonen (p⁺) und Neutronen (n) · Hülle: Elektronen (e⁻) · neutrales Atom: Anzahl p⁺ = Anzahl e⁻",
      terms: [
        ["Atomkern", "Protonen (p<sup>+</sup>, ≈ 1 u) und Neutronen (n, ≈ 1 u)", "winzig, positiv, fast die ganze Masse"],
        ["Atomhülle", "Elektronen (e<sup>−</sup>, sehr leicht)", "fast leerer Raum"],
        ["Neutrales Atom", "Anzahl Protonen = Anzahl Elektronen", "Ladungen gleichen sich aus"],
      ],
      quiz: [
        "Warum fliegen beim Streuversuch fast alle α-Teilchen ungehindert durch die Goldfolie?",
        "Das Atom besteht fast nur aus leerem Raum; der Kern ist winzig.",
        "Die Goldatome sind durchsichtig.",
        "Nur wer zufällig nahe am winzigen Kern vorbeifliegt, wird abgelenkt.",
      ],
      lab: makeLab("rutherford"),
      exercises: [
        {
          id: "atombausteine",
          make(rng, level) {
            const atoms = [
              { name: "Kohlenstoffatom", p: 6, n: 6 },
              { name: "Sauerstoffatom", p: 8, n: 8 },
              { name: "Natriumatom", p: 11, n: 12 },
              { name: "Magnesiumatom", p: 12, n: 12 },
              { name: "Aluminiumatom", p: 13, n: 14 },
              { name: "Schwefelatom", p: 16, n: 16 },
              { name: "Calciumatom", p: 20, n: 20 },
            ];
            const at = rng.pick(atoms);
            if (level === 1) {
              return {
                prompt: `Ein ${at.name} hat ${at.p} Protonen im Kern. Wie viele Elektronen hat das neutrale Atom in der Hülle?`,
                given: [`${at.p} Protonen (p⁺)`, "Das Atom ist elektrisch neutral."],
                formulaHint: "neutral: Anzahl Elektronen = Anzahl Protonen",
                fields: [withSlips(numberField("Elektronen:", at.p, "", 0), [at.n, "Neutronen sind ungeladen und gleichen keine Ladung aus."], [at.p + at.n, "Nur die Protonen tragen die positive Ladung, die die Elektronen ausgleichen."])],
                steps: ["Protonen sind positiv, Elektronen negativ.", "Gleich viele positive und negative Ladungen ergeben ein neutrales Atom.", `<strong>${at.p} Elektronen</strong>`],
              };
            }
            const mass = at.p + at.n;
            return {
              prompt: `Ein ${at.name} hat ${at.p} Protonen und ${at.n} Neutronen. Schätze seine Masse in u, wenn Protonen und Neutronen je etwa 1 u haben und die Elektronen vernachlässigt werden.`,
              given: [],
              formulaHint: "Masse ≈ Anzahl Protonen · 1 u + Anzahl Neutronen · 1 u",
              fields: [withSlips(numberField("m ≈", mass, "u", 0), [at.p, "Auch die Neutronen tragen zur Masse bei."], [2 * at.p + at.n, "Die Elektronen sind so leicht, dass sie kaum zählen."])],
              steps: ["Fast die ganze Masse steckt im Kern.", `${at.p} · 1 u + ${at.n} · 1 u.`, `<strong>m ≈ ${mass} u</strong>`],
            };
          },
        },
        cases(
          "streuversuch",
          [
            cc("Wo befinden sich im Atom die Elektronen?", "In der Atomhülle", ["Im Atomkern", "Außerhalb des Atoms"], "Kern: Protonen und Neutronen; Hülle: Elektronen.", "Was ist im Kern, was in der Hülle?"),
            cc("Welche Ladung hat ein Neutron?", "Keine", ["Positiv", "Negativ"], "Neutronen sind elektrisch neutral, wie der Name sagt.", "Was steckt im Wort „Neutron“?"),
            cc("Was zeigt der Rückprall weniger α-Teilchen?", "Es gibt einen winzigen, positiv geladenen Kern mit großer Masse.", ["Die Folie ist an diesen Stellen dicker.", "Die α-Teilchen sind negativ geladen."], "Nur ein schwerer, positiver Kern kann ein α-Teilchen zurückwerfen.", "Was stößt ein positives α-Teilchen ab?"),
          ],
          [
            cc("Warum widerlegt der Streuversuch Daltons Vorstellung massiver Atomkugeln?", "Massive Kugeln würden die meisten α-Teilchen aufhalten; tatsächlich fliegen fast alle hindurch.", ["Weil Gold kein Element ist.", "Weil Dalton die Masse falsch gemessen hat."], "Das Atom muss fast leer sein.", "Was würde bei massiven Kugeln passieren?"),
            cc("Ein Atom hat 17 Protonen und 18 Neutronen. Was gilt für das neutrale Atom?", "Es hat 17 Elektronen und eine Masse von etwa 35 u.", ["Es hat 18 Elektronen und 17 u.", "Es hat 35 Elektronen und 17 u."], "Elektronen = Protonen; Masse ≈ Protonen + Neutronen in u.", "Welche Bausteine bestimmen Ladung und Masse?"),
          ],
        ),
      ],
    }),
  ],
};
