import { advanced, defineLesson as lesson, straf } from "./lesson";

const stgb = (section: string, ref: string, text: string) => ({
  ref,
  text,
  url: `https://www.gesetze-im-internet.de/stgb/__${section}.html`,
});

export const STRAFRECHT = [
  lesson("owi-straftat", {
    title: "Ordnungswidrigkeit oder Straftat?",
    places: advanced("1.3"),
    hook: "Falschparken kostet ein Bußgeld, Ladendiebstahl kann vor Gericht enden. Wo verläuft die Grenze?",
    explanation: [
      "Eine **Ordnungswidrigkeit** ist eine rechtswidrige und vorwerfbare Handlung, die ein Gesetz mit einer **Geldbuße** bedroht (§ 1 OWiG). Ordnungswidrigkeiten sind weniger schweres Unrecht, etwa Verstöße gegen Verkehrsregeln oder Lärmschutz. Meist ahndet sie eine **Verwaltungsbehörde** mit einem Bußgeldbescheid. Die Geldbuße beträgt in der Regel 5 € bis 1 000 €, wenn das Gesetz nichts anderes bestimmt (§ 17 OWiG).",
      "Eine **Straftat** ist ein Verhalten, das ein Strafgesetz mit **Strafe** bedroht. Strafen verhängt nur ein **Gericht**: die **Geldstrafe** in Tagessätzen oder die **Freiheitsstrafe**. Eine Strafe enthält einen sozialethischen Vorwurf und kann ins Bundeszentralregister eingetragen werden. Nach § 12 StGB sind **Verbrechen** Taten mit einer Mindeststrafe von einem Jahr Freiheitsstrafe, alle übrigen sind **Vergehen**.",
      "Der Gesetzgeber stuft also nach dem Gewicht des Unrechts ab: Für Bagatellverstöße reicht eine spürbare Geldbuße ohne Strafverfahren; schweres Unrecht verlangt den Ausspruch einer Strafe durch ein Gericht.",
    ],
    example:
      "Lea fährt innerorts 20 km/h zu schnell: Ordnungswidrigkeit, die Bußgeldstelle verhängt eine Geldbuße. Sie steckt im Supermarkt eine Packung Kopfhörer ein: Diebstahl nach § 242 StGB, eine Straftat. Hier kann das Gericht eine Geldstrafe oder Freiheitsstrafe aussprechen; weil die Mindeststrafe unter einem Jahr liegt, ist der Diebstahl ein Vergehen.",
    terms: [
      ["Ordnungswidrigkeit", "Rechtswidrige, vorwerfbare Handlung, die mit Geldbuße bedroht ist (§ 1 OWiG)."],
      ["Geldbuße", "Sanktion für Ordnungswidrigkeiten, meist durch eine Verwaltungsbehörde verhängt."],
      ["Verbrechen und Vergehen", "Verbrechen: Mindeststrafe ein Jahr Freiheitsstrafe; Vergehen: geringere Mindeststrafe oder Geldstrafe (§ 12 StGB)."],
    ],
    takeaway:
      "Ordnungswidrigkeiten werden mit Geldbußen geahndet, meist durch Behörden; Straftaten werden von Gerichten mit Geld- oder Freiheitsstrafe bestraft.",
    diagram: [
      "Abstufung nach dem Gewicht des Unrechts",
      "Ordnungswidrigkeit: Geldbuße durch die Behörde",
      "Vergehen: Geld- oder Freiheitsstrafe durch das Gericht",
      "Verbrechen: Mindeststrafe ein Jahr Freiheitsstrafe",
    ],
    check: [
      "Welche Rechtsfolge ist typisch für eine Ordnungswidrigkeit?",
      "Eine Geldbuße, oft durch eine Verwaltungsbehörde festgesetzt.",
      "Eine Geldstrafe in Tagessätzen durch ein Strafgericht.",
      "Eine Freiheitsstrafe auf Bewährung.",
      "Geldstrafe und Freiheitsstrafe sind Strafen für Straftaten. Für Ordnungswidrigkeiten gibt es Geldbußen.",
    ],
    sort: [
      ["Ordnungswidrigkeit", "Ein Radfahrer fährt nachts ohne Licht.", "Ein Verkehrsverstoß wird mit Bußgeld geahndet."],
      ["Vergehen", "Eine Person zerkratzt absichtlich ein fremdes Auto.", "Sachbeschädigung nach § 303 StGB ist eine Straftat mit geringer Mindeststrafe."],
      ["Verbrechen", "Ein Raub mit Waffe.", "Die Mindeststrafe liegt bei mindestens einem Jahr Freiheitsstrafe."],
    ],
    case: [
      "Ben parkt seit Wochen immer wieder im absoluten Halteverbot vor der Schule und sagt: „Dann bin ich eben vorbestraft.“",
      "Stimmt seine Einschätzung?",
      "Nein, Falschparken ist eine Ordnungswidrigkeit; er erhält Geldbußen, aber keine Strafe.",
      "Ja, jeder wiederholte Verstoß wird automatisch zur Straftat.",
      "Ja, weil jede Geldbuße eine Vorstrafe begründet.",
      "Geldbußen sind keine Strafen. Vorstrafen entstehen erst durch die Verurteilung wegen einer Straftat.",
    ],
    guided: [
      "Ordne zu und begründe: zu laute Musik nachts in der Wohnung, Schwarzfahren in der U-Bahn, Handy am Steuer.",
      "Nächtlicher Lärm und Handy am Steuer sind Ordnungswidrigkeiten, die mit Geldbuße geahndet werden. Schwarzfahren kann als Erschleichen von Leistungen nach § 265a StGB eine Straftat sein, über die ein Gericht entscheidet.",
    ],
    transfer: [
      "Erörtere, warum der Gesetzgeber nicht jeden Regelverstoß als Straftat behandelt.",
      "Strafe ist das schärfste Mittel des Staates und enthält einen sozialethischen Vorwurf. Nach dem Grundsatz der Verhältnismäßigkeit soll sie nur schweres Unrecht treffen. Bagatellverstöße lassen sich mit Geldbußen wirksam und schnell ahnden, ohne Gerichte zu belasten und ohne Menschen als Straftäter zu stigmatisieren. Die Abstufung schützt damit die Betroffenen und die Funktionsfähigkeit der Justiz.",
    ],
    cues: [
      "Unterscheide Geldbuße und Strafe.",
      "Nenne die zuständige Stelle.",
      "Begründe mit dem Gewicht des Unrechts.",
    ],
    sources: ["stgb", "owig"],
    law: [
      { ref: "§ 1 Abs. 1 OWiG", text: "Eine Ordnungswidrigkeit ist eine rechtswidrige, vorwerfbare Handlung, die mit Geldbuße geahndet werden kann.", url: "https://www.gesetze-im-internet.de/owig_1968/__1.html" },
      stgb("12", "§ 12 Abs. 1 und 2 StGB", "Verbrechen sind Taten mit einer Mindeststrafe von einem Jahr Freiheitsstrafe, die übrigen Straftaten sind Vergehen."),
    ],
  }),
  lesson("straftataufbau", {
    title: "Der Aufbau einer Straftat",
    places: straf(),
    hook: "Ein Neunjähriger wirft einen Stein und verletzt einen Passanten. Hat er eine Straftat begangen?",
    explanation: [
      "Ob sich jemand strafbar gemacht hat, prüft man in drei Stufen. Zuerst die **Tatbestandsmäßigkeit**: Der **objektive Tatbestand** fragt nach dem äußeren Geschehen, also Täter, Handlung, Erfolg und **Kausalität**. Der **subjektive Tatbestand** fragt nach dem **Vorsatz**, dem Wissen und Wollen der Tatumstände. Strafbar ist nur vorsätzliches Handeln, wenn das Gesetz nicht ausdrücklich auch Fahrlässigkeit bestraft (§ 15 StGB).",
      "Dann die **Rechtswidrigkeit**: Wer einen Tatbestand erfüllt, handelt in der Regel rechtswidrig, es sei denn, ein **Rechtfertigungsgrund** wie Notwehr greift. Zuletzt die **Schuld**: Der Täter muss persönlich vorwerfbar gehandelt haben. Kinder unter 14 Jahren sind schuldunfähig (§ 19 StGB), ebenso Menschen, die wegen einer schweren seelischen Störung das Unrecht nicht einsehen können (§ 20 StGB).",
      "Nur wenn alle drei Stufen erfüllt sind, ist die Tat strafbar. Hinter diesem Aufbau steht der Grundsatz „keine Strafe ohne Schuld“: Bestraft wird nicht schon der Schaden, sondern die vorwerfbare Entscheidung gegen das Recht.",
    ],
    example:
      "Max schlägt einem Mitschüler absichtlich ins Gesicht, der Mitschüler blutet. Objektiver Tatbestand der Körperverletzung (§ 223 StGB): Max hat den Mitschüler körperlich misshandelt, der Schlag war ursächlich. Subjektiv handelte er vorsätzlich. Ein Rechtfertigungsgrund fehlt, Max ist 16 und schuldfähig. Er hat sich strafbar gemacht; als Jugendlicher wird er nach dem Jugendstrafrecht behandelt.",
    terms: [
      ["Objektiver Tatbestand", "Äußere Merkmale der Tat: Handlung, Erfolg, Kausalität."],
      ["Vorsatz", "Wissen und Wollen der Tatbestandsverwirklichung."],
      ["Rechtswidrigkeit", "Widerspruch der Tat zur Rechtsordnung; entfällt bei Rechtfertigungsgründen."],
      ["Schuld", "Persönliche Vorwerfbarkeit; fehlt etwa bei Kindern unter 14 Jahren (§ 19 StGB)."],
    ],
    takeaway:
      "Strafbar ist eine Tat erst, wenn objektiver und subjektiver Tatbestand, Rechtswidrigkeit und Schuld vorliegen. Fehlt eine Stufe, entfällt die Strafbarkeit.",
    diagram: [
      "Dreistufiger Aufbau der Straftat",
      "Tatbestand: objektiv (Handlung, Erfolg, Kausalität) und subjektiv (Vorsatz)",
      "Rechtswidrigkeit: kein Rechtfertigungsgrund",
      "Schuld: schuldfähig, kein Entschuldigungsgrund",
    ],
    check: [
      "Ein Zwölfjähriger zerkratzt vorsätzlich ein Auto. Warum ist er nicht strafbar?",
      "Weil er nach § 19 StGB ohne Schuld handelt.",
      "Weil der objektive Tatbestand der Sachbeschädigung fehlt.",
      "Weil die Tat durch sein Alter gerechtfertigt ist.",
      "Tatbestand und Rechtswidrigkeit liegen vor; auf der Stufe der Schuld scheitert die Strafbarkeit an der Altersgrenze.",
    ],
    sort: [
      ["Objektiver Tatbestand", "Der Schlag verursachte eine Platzwunde.", "Handlung, Erfolg und Kausalität gehören zum äußeren Geschehen."],
      ["Subjektiver Tatbestand", "Die Täterin wollte den anderen verletzen.", "Es geht um Wissen und Wollen."],
      ["Schuld", "Der Täter war zur Tatzeit 13 Jahre alt.", "Die Schuldfähigkeit setzt 14 Jahre voraus."],
    ],
    case: [
      "Sara stößt im vollen Bus aus Versehen gegen einen älteren Mann, der stürzt und sich leicht verletzt. Sie wollte niemanden verletzen und hat den Mann nicht bemerkt.",
      "Ist Sara wegen vorsätzlicher Körperverletzung strafbar?",
      "Nein, es fehlt der Vorsatz; zu prüfen bliebe nur eine fahrlässige Körperverletzung.",
      "Ja, weil der Mann verletzt wurde und Sara den Stoß verursacht hat.",
      "Nein, weil Verletzungen im Bus nie strafbar sind.",
      "Der objektive Tatbestand ist erfüllt, aber der subjektive fehlt. Fahrlässigkeit ist nur strafbar, wenn das Gesetz es ausdrücklich vorsieht, wie § 229 StGB.",
    ],
    guided: [
      "Prüfe in drei Stufen: Tim wirft absichtlich einen Schneeball mit Stein gegen ein Fenster der Nachbarin; die Scheibe zerspringt. Tim ist 15.",
      "Tatbestand der Sachbeschädigung (§ 303 StGB): Tim hat eine fremde Sache zerstört, der Wurf war ursächlich, er handelte vorsätzlich. Rechtswidrigkeit: Ein Rechtfertigungsgrund ist nicht ersichtlich. Schuld: Tim ist 15 und damit nicht nach § 19 StGB schuldunfähig. Er hat sich strafbar gemacht; als Jugendlicher wird er nach Jugendstrafrecht behandelt.",
    ],
    transfer: [
      "Erkläre, warum das Strafrecht zwischen Rechtswidrigkeit und Schuld unterscheidet. Nutze ein Beispiel eines schuldunfähigen Täters.",
      "Die Rechtswidrigkeit bewertet die Tat: Sie widerspricht der Rechtsordnung. Die Schuld bewertet den Täter: Kann man ihm die Tat persönlich vorwerfen? Greift ein Zwölfjähriger einen anderen an, ist der Angriff rechtswidrig; der Angegriffene darf sich daher mit Notwehr verteidigen. Bestraft wird das Kind aber nicht, weil ihm nach § 19 StGB die Schuldfähigkeit fehlt. Die Trennung erlaubt also Schutz vor dem Angriff, ohne jemanden ohne Schuld zu bestrafen.",
    ],
    cues: [
      "Prüfe alle drei Stufen in der richtigen Reihenfolge.",
      "Trenne objektiven und subjektiven Tatbestand.",
      "Benenne die Vorschrift, an der die Strafbarkeit scheitern könnte.",
    ],
    sources: ["stgb"],
    law: [
      stgb("15", "§ 15 StGB", "Strafbar ist nur vorsätzliches Handeln, wenn das Gesetz nicht ausdrücklich fahrlässiges Handeln bestraft."),
      stgb("19", "§ 19 StGB", "Schuldunfähig ist, wer bei der Tat noch nicht 14 Jahre alt ist."),
      stgb("223", "§ 223 Abs. 1 StGB", "Wer eine andere Person körperlich misshandelt oder an der Gesundheit schädigt, wird bestraft."),
    ],
    lab: "straftat",
  }),
  lesson("diebstahl", {
    title: "Tatbestand prüfen am Beispiel Diebstahl",
    places: straf(),
    hook: "Du nimmst den Taschenrechner deiner Banknachbarin für die Klausur und legst ihn danach zurück. Diebstahl?",
    explanation: [
      "Der **Diebstahl** (§ 242 StGB) zeigt besonders gut, wie objektiver und subjektiver Tatbestand zusammenspielen. **Objektiv** braucht es eine **fremde bewegliche Sache** und ihre **Wegnahme**. Wegnahme bedeutet den Bruch fremden und die Begründung neuen Gewahrsams, also: Jemand verliert gegen seinen Willen die tatsächliche Sachherrschaft, der Täter erlangt sie.",
      "**Subjektiv** braucht es **Vorsatz** bezüglich dieser Merkmale und zusätzlich die **Absicht rechtswidriger Zueignung**. Zueignung heißt: Der Täter will den Eigentümer **dauerhaft** aus seiner Position verdrängen (**Enteignung**) und die Sache zumindest vorübergehend wie ein Eigentümer nutzen (**Aneignung**).",
      "Wer eine Sache nur kurz benutzen und dann zurückgeben will, hat keinen Enteignungswillen. Eine solche **Gebrauchsanmaßung** ist in der Regel kein Diebstahl; nur bei Fahrzeugen und Fahrrädern ist sie gesondert strafbar (§ 248b StGB).",
    ],
    example:
      "Jonas steckt im Kaufhaus eine Sonnenbrille ein, um sie zu behalten. Objektiv: Die Brille ist für ihn fremd und beweglich; er bricht den Gewahrsam des Kaufhauses, indem er sie in seine Jacke steckt, und begründet eigenen Gewahrsam. Subjektiv: Er weiß das und will es; er will das Kaufhaus dauerhaft verdrängen und die Brille wie ein Eigentümer behalten. Der Tatbestand des § 242 StGB ist erfüllt.",
    terms: [
      ["Wegnahme", "Bruch fremden und Begründung neuen Gewahrsams."],
      ["Zueignungsabsicht", "Absicht, den Eigentümer dauerhaft zu enteignen und sich die Sache zumindest vorübergehend anzueignen."],
      ["Gebrauchsanmaßung", "Nur vorübergehende Nutzung mit Rückgabewillen; in der Regel kein Diebstahl."],
    ],
    takeaway:
      "Diebstahl verlangt objektiv die Wegnahme einer fremden beweglichen Sache und subjektiv Vorsatz sowie die Absicht dauerhafter Enteignung und zumindest vorübergehender Aneignung.",
    diagram: [
      "Tatbestand des § 242 StGB",
      "Fremde bewegliche Sache",
      "Wegnahme: Gewahrsam gebrochen, neuer begründet",
      "Vorsatz bezüglich dieser Merkmale",
      "Absicht rechtswidriger Zueignung: Enteignung und Aneignung",
    ],
    check: [
      "Warum ist das kurze Ausleihen eines Taschenrechners ohne Erlaubnis in der Regel kein Diebstahl?",
      "Weil der Wille fehlt, die Eigentümerin dauerhaft zu enteignen.",
      "Weil ein Taschenrechner keine bewegliche Sache ist.",
      "Weil Diebstahl nur in Geschäften möglich ist.",
      "Wer zurückgeben will, will nicht dauerhaft verdrängen. Es fehlt die Zueignungsabsicht.",
    ],
    sort: [
      ["Objektiver Tatbestand", "Die Täterin steckt das Handy des Opfers in ihre Tasche.", "Das ist die Wegnahme einer fremden beweglichen Sache."],
      ["Zueignungsabsicht", "Er will das Rad behalten und weiterverkaufen.", "Er will dauerhaft enteignen und sich die Sache aneignen."],
      ["Gebrauchsanmaßung", "Sie leiht sich ungefragt das Ladekabel und legt es abends zurück.", "Rückgabewille schließt die Enteignung aus."],
    ],
    case: [
      "Mila nimmt in der Pause heimlich die Kopfhörer ihres Bruders aus dessen Zimmer, um sie für immer zu behalten. Sie glaubt, sie gehörten ohnehin ihr, weil sie sie vor Jahren geschenkt bekommen habe. In Wahrheit hat der Bruder sie gekauft.",
      "Woran könnte der Diebstahl scheitern?",
      "Am Vorsatz bezüglich der Fremdheit, weil Mila die Kopfhörer für ihre eigenen hält.",
      "An der Wegnahme, weil Geschwister keinen Gewahrsam haben.",
      "An der Beweglichkeit der Kopfhörer.",
      "Wer einen Tatumstand nicht kennt, handelt nach § 16 StGB nicht vorsätzlich. Mila kennt die Fremdheit der Sache nicht.",
    ],
    guided: [
      "Prüfe den objektiven Tatbestand des § 242 StGB: Leon nimmt im Supermarkt eine Tafel Schokolade aus dem Regal und steckt sie in seine Hosentasche.",
      "Die Schokolade ist eine bewegliche Sache und für Leon fremd, weil sie dem Supermarkt gehört. Mit dem Einstecken in die Hosentasche bricht er den Gewahrsam des Supermarkts gegen dessen Willen und begründet eigenen Gewahrsam, denn die Hosentasche ist seine persönliche Sphäre. Der objektive Tatbestand ist erfüllt.",
    ],
    transfer: [
      "Emil nimmt das Fahrrad seines Nachbarn ohne zu fragen, fährt damit zum Bahnhof und will es abends zurückbringen. Erörtere, ob Diebstahl vorliegt, und nenne die Vorschrift, die stattdessen in Betracht kommt.",
      "Objektiv nimmt Emil ein fremdes bewegliches Fahrrad weg. Subjektiv handelt er zwar vorsätzlich, aber ohne Absicht rechtswidriger Zueignung, denn er will das Rad zurückgeben und den Nachbarn nicht dauerhaft enteignen. § 242 StGB scheidet daher aus. Für Fahrzeuge und Fahrräder bestraft § 248b StGB aber den unbefugten Gebrauch, sodass Emil sich danach strafbar machen kann.",
    ],
    cues: [
      "Prüfe die objektiven Merkmale einzeln.",
      "Trenne Vorsatz und Zueignungsabsicht.",
      "Unterscheide Enteignung und vorübergehende Nutzung.",
    ],
    sources: ["stgb"],
    law: [
      stgb("242", "§ 242 Abs. 1 StGB", "Wer eine fremde bewegliche Sache wegnimmt, um sie sich oder einem Dritten rechtswidrig zuzueignen, wird bestraft."),
      stgb("16", "§ 16 Abs. 1 StGB", "Wer einen Tatumstand nicht kennt, handelt nicht vorsätzlich."),
    ],
  }),
  lesson("rechtfertigung", {
    title: "Rechtfertigung: Notwehr und Notstand",
    places: advanced("1.3"),
    hook: "Wer angegriffen wird, darf sich wehren. Aber darf man auch die Autoscheibe einschlagen, um einen Hund aus der Hitze zu retten?",
    explanation: [
      "Ein **Rechtfertigungsgrund** nimmt der tatbestandsmäßigen Tat die **Rechtswidrigkeit**: Das Recht erlaubt sie ausnahmsweise. Die zwei wichtigsten Gründe im Strafrecht sind Notwehr und rechtfertigender Notstand.",
      "**Notwehr** (§ 32 StGB) setzt eine **Notwehrlage** voraus, also einen **gegenwärtigen, rechtswidrigen Angriff** auf ein Rechtsgut. Die **Verteidigung** muss **erforderlich** sein: geeignet, den Angriff abzuwehren, und das mildeste von mehreren gleich wirksamen Mitteln. Der Verteidiger muss mit Verteidigungswillen handeln. Eine Güterabwägung findet grundsätzlich nicht statt, denn „das Recht braucht dem Unrecht nicht zu weichen“. Bei krassem Missverhältnis oder Angriffen von Kindern ist die Notwehr aber eingeschränkt (Gebotenheit).",
      "Der **rechtfertigende Notstand** (§ 34 StGB) erlaubt Eingriffe in Rechtsgüter Unbeteiligter, wenn eine **gegenwärtige, nicht anders abwendbare Gefahr** besteht und das geschützte Interesse das beeinträchtigte **wesentlich überwiegt**. Die Tat muss zudem ein angemessenes Mittel sein. Leben und Gesundheit wiegen dabei schwerer als Sachwerte.",
    ],
    example:
      "An einem heißen Tag sieht Aylin ein Kleinkind, das apathisch in einem verschlossenen Auto sitzt; die Eltern sind nicht auffindbar. Sie schlägt die Scheibe ein. Die Sachbeschädigung (§ 303 StGB) ist nach § 34 StGB gerechtfertigt: Die Gefahr für das Leben des Kindes ist gegenwärtig und nicht anders abwendbar, und das Leben überwiegt die Scheibe wesentlich.",
    terms: [
      ["Notwehrlage", "Gegenwärtiger, rechtswidriger Angriff auf ein Rechtsgut (§ 32 Abs. 2 StGB)."],
      ["Erforderlichkeit", "Die Verteidigung ist geeignet und das mildeste gleich wirksame Mittel."],
      ["Rechtfertigender Notstand", "Gefahrabwendung bei wesentlich überwiegendem Interesse (§ 34 StGB)."],
    ],
    takeaway:
      "Notwehr erlaubt die erforderliche Abwehr eines gegenwärtigen rechtswidrigen Angriffs; der Notstand erlaubt Eingriffe nur, wenn das geschützte Interesse wesentlich überwiegt.",
    diagram: [
      "Rechtfertigungsgründe im Vergleich",
      "Notwehr: Angriff durch einen Menschen, keine Güterabwägung",
      "Notstand: jede Gefahr, Interessen müssen wesentlich überwiegen",
      "Folge: Die Tat ist nicht rechtswidrig",
    ],
    layout: "comparison",
    check: [
      "Ein Angreifer schlägt bereits zu; die Verteidigerin wehrt ihn mit einem Stoß ab, obwohl sie auch hätte fliehen können. Ist das Notwehr?",
      "Ja, eine Pflicht zur Flucht besteht grundsätzlich nicht; der Stoß ist eine erforderliche Abwehr.",
      "Nein, wer fliehen kann, muss immer fliehen.",
      "Nein, weil eine Abwägung zeigt, dass der Angreifer verletzt werden könnte.",
      "Notwehr verlangt das mildeste gleich wirksame Abwehrmittel, aber keine Flucht. Eine Güterabwägung findet im Grundsatz nicht statt.",
    ],
    sort: [
      ["Notwehr", "Ein Mann hält einen Taschendieb fest, der ihm gerade die Geldbörse entreißt.", "Abwehr eines gegenwärtigen rechtswidrigen Angriffs."],
      ["Rechtfertigender Notstand", "Ein Wanderer bricht bei einem Unwetter in eine leere Hütte ein, um nicht zu erfrieren.", "Gefahr für Leben gegenüber einer Sache eines Unbeteiligten."],
      ["Keine Rechtfertigung", "Eine Frau schlägt den Dieb, der ihr gestern das Rad gestohlen hat.", "Der Angriff ist nicht mehr gegenwärtig."],
    ],
    case: [
      "Ein Jugendlicher bewirft Paul mit Wasserbomben. Paul zieht ein Messer und verletzt ihn schwer, obwohl ein lautes Anschreien oder Weggehen gereicht hätte.",
      "Ist Paul durch Notwehr gerechtfertigt?",
      "Nein, die Verteidigung war nicht erforderlich, weil mildere, gleich wirksame Mittel bereitstanden.",
      "Ja, gegen jeden Angriff ist jedes Mittel erlaubt.",
      "Ja, weil Notwehr niemals Grenzen kennt.",
      "Die Notwehr deckt nur die erforderliche Verteidigung. Ein Messer gegen Wasserbomben geht weit über das mildeste wirksame Mittel hinaus.",
    ],
    guided: [
      "Prüfe die Notwehr: Nachts versucht ein Einbrecher, Lenas Fahrrad aus dem Hof zu tragen. Lena reißt es ihm aus der Hand und stößt ihn dabei zur Seite; er stürzt und schürft sich das Knie auf.",
      "Notwehrlage: Der Einbrecher greift gegenwärtig und rechtswidrig Lenas Eigentum an. Notwehrhandlung: Das Entreißen mit einem Stoß ist geeignet und ein mildes Mittel; ein milderes, gleich wirksames ist nicht ersichtlich. Lena handelt, um ihr Rad zu verteidigen. Die Körperverletzung ist nach § 32 StGB gerechtfertigt.",
    ],
    transfer: [
      "Begründe, warum das Gesetz bei der Notwehr keine Güterabwägung verlangt, beim Notstand aber schon. Beziehe dich auf Gerechtigkeit und allgemeine Wertvorstellungen.",
      "Bei der Notwehr geht die Bedrohung von einem rechtswidrig handelnden Angreifer aus. Er hat die Lage selbst geschaffen, und das Recht soll dem Unrecht nicht weichen müssen; sonst würde der Rechtsbrecher belohnt. Beim Notstand trifft der Eingriff dagegen oft einen Unbeteiligten. Ihm Lasten aufzuerlegen, ist nur gerecht, wenn das gerettete Interesse wesentlich überwiegt. So spiegelt die Abstufung die allgemeine Vorstellung, dass Verantwortung für eine Gefahr auch die Last ihrer Abwehr bestimmt.",
    ],
    cues: [
      "Prüfe Notwehrlage und Notwehrhandlung getrennt.",
      "Beim Notstand: gegenwärtige Gefahr und wesentliches Überwiegen.",
      "Beziehe Gerechtigkeitsargumente ein.",
    ],
    sources: ["stgb"],
    law: [
      stgb("32", "§ 32 StGB", "Wer in Notwehr handelt, handelt nicht rechtswidrig; Notwehr ist die erforderliche Abwehr eines gegenwärtigen rechtswidrigen Angriffs."),
      stgb("34", "§ 34 StGB", "Wer eine gegenwärtige, nicht anders abwendbare Gefahr abwendet, handelt nicht rechtswidrig, wenn das geschützte Interesse wesentlich überwiegt."),
    ],
  }),
  lesson("entschuldigung", {
    title: "Entschuldigung: Notstand und Notwehrüberschreitung",
    places: advanced("1.3"),
    hook: "Zwei Schiffbrüchige, ein Brett, das nur einen trägt. Darf das Recht jemanden bestrafen, der in Todesangst sein eigenes Leben rettet?",
    explanation: [
      "**Entschuldigungsgründe** lassen die Rechtswidrigkeit bestehen, nehmen dem Täter aber die **Schuld**. Die Tat bleibt Unrecht, doch das Recht verzichtet auf den Vorwurf, weil in der Ausnahmelage normgemäßes Verhalten kaum zu erwarten war.",
      "Der **entschuldigende Notstand** (§ 35 StGB) greift bei einer gegenwärtigen, nicht anders abwendbaren Gefahr für **Leben, Leib oder Freiheit** des Täters, eines Angehörigen oder einer nahestehenden Person. Anders als beim rechtfertigenden Notstand muss das gerettete Interesse nicht überwiegen; es dürfen sogar gleichwertige Güter wie Leben gegen Leben stehen. Wer die Gefahr selbst verursacht hat oder beruflich Gefahren hinnehmen muss, etwa die Feuerwehr, wird nicht entschuldigt.",
      "Die **Notwehrüberschreitung** (§ 33 StGB) entschuldigt, wer die Grenzen der Notwehr aus **Verwirrung, Furcht oder Schrecken** überschreitet. Weil die Tat rechtswidrig bleibt, darf sich der Betroffene gegen sie selbst mit Notwehr wehren. Das unterscheidet Entschuldigung von Rechtfertigung.",
    ],
    example:
      "Bei einem Bootsunglück stößt Ida in Todesangst einen anderen Schiffbrüchigen von einem Holzbrett, das nur eine Person trägt. Der andere ertrinkt. Leben steht gegen Leben; § 34 StGB rechtfertigt das nicht, weil kein Interesse wesentlich überwiegt. Ida handelt aber nach § 35 StGB ohne Schuld: Die Gefahr für ihr Leben war gegenwärtig und nicht anders abwendbar.",
    terms: [
      ["Entschuldigungsgrund", "Lässt die Rechtswidrigkeit bestehen, beseitigt aber die Schuld."],
      ["Entschuldigender Notstand", "Gefahr für Leben, Leib oder Freiheit des Täters oder Nahestehender (§ 35 StGB)."],
      ["Notwehrexzess", "Überschreitung der Notwehrgrenzen aus Verwirrung, Furcht oder Schrecken (§ 33 StGB)."],
    ],
    takeaway:
      "Entschuldigungsgründe beseitigen die Schuld, nicht das Unrecht; deshalb bleibt gegen die entschuldigte Tat Notwehr möglich.",
    diagram: [
      "Rechtfertigung oder Entschuldigung?",
      "Rechtfertigung: Die Tat ist erlaubt, keine Notwehr gegen sie",
      "Entschuldigung: Die Tat bleibt Unrecht, nur der Vorwurf entfällt",
      "Folge in beiden Fällen: keine Strafe",
    ],
    layout: "comparison",
    check: [
      "Was unterscheidet den entschuldigenden Notstand (§ 35 StGB) vom rechtfertigenden Notstand (§ 34 StGB)?",
      "Bei § 35 muss das gerettete Gut nicht überwiegen; die Tat bleibt rechtswidrig, nur die Schuld entfällt.",
      "§ 35 erlaubt die Rettung jedes beliebigen Sachwerts.",
      "§ 35 macht die Tat rechtmäßig, sodass niemand sich gegen sie wehren darf.",
      "§ 35 betrifft nur Leben, Leib und Freiheit, verlangt kein Überwiegen und wirkt erst auf der Stufe der Schuld.",
    ],
    sort: [
      ["Entschuldigender Notstand", "Ein Vater rettet sein Kind aus einem Brand und stößt dabei einen Fremden die Treppe hinunter.", "Gefahr für das Leben eines Angehörigen; die Abwägung ist offen."],
      ["Notwehrexzess", "Eine Angegriffene schlägt vor Schreck härter zu als nötig.", "Überschreitung aus Furcht oder Schrecken (§ 33 StGB)."],
      ["Rechtfertigender Notstand", "Ein Arzt bricht eine Tür auf, um einen bewusstlosen Menschen zu retten.", "Leben überwiegt die Tür wesentlich (§ 34 StGB)."],
    ],
    case: [
      "Ein Feuerwehrmann flieht bei einem Wohnungsbrand vor der Gefahr und stößt dabei eine eingeschlossene Bewohnerin zur Seite, die dadurch schwer verletzt wird.",
      "Kann er sich auf § 35 StGB berufen?",
      "Nein, wegen seines besonderen Rechtsverhältnisses muss er die berufstypische Gefahr hinnehmen.",
      "Ja, jede Gefahr für das eigene Leben entschuldigt immer.",
      "Ja, weil Feuerwehrleute grundsätzlich nicht bestraft werden.",
      "§ 35 Abs. 1 Satz 2 StGB schließt die Entschuldigung aus, wenn dem Täter wegen eines besonderen Rechtsverhältnisses zuzumuten war, die Gefahr hinzunehmen.",
    ],
    guided: [
      "Erkläre, warum gegen eine nur entschuldigte Tat Notwehr möglich ist, gegen eine gerechtfertigte aber nicht.",
      "Notwehr setzt einen rechtswidrigen Angriff voraus. Eine gerechtfertigte Tat ist erlaubt, also nicht rechtswidrig; gegen sie gibt es keine Notwehr. Eine entschuldigte Tat bleibt dagegen rechtswidrig; nur dem Täter wird kein Vorwurf gemacht. Deshalb darf sich das Opfer gegen sie verteidigen.",
    ],
    transfer: [
      "Beurteile vor dem Hintergrund von Gerechtigkeit und allgemeinen Wertvorstellungen, ob es richtig ist, dass das Recht im Brett-Fall nicht straft, die Tat aber auch nicht erlaubt.",
      "Das Recht kann die Tötung eines Unschuldigen nicht erlauben, weil jedes Leben gleich viel wert ist; deshalb bleibt die Tat Unrecht, und der Gestoßene hätte sich wehren dürfen. Zugleich wäre es ungerecht, jemanden zu bestrafen, der in Todesangst handelt, wo das Recht nichts Übermenschliches verlangen kann. Die Entschuldigung verbindet beides: Sie hält am Wert jedes Lebens fest und berücksichtigt die menschliche Ausnahmelage. Ich halte diese Lösung für überzeugend.",
    ],
    cues: [
      "Unterscheide Unrecht und Schuld.",
      "Prüfe die Voraussetzungen von § 33 oder § 35 StGB.",
      "Beziehe Gerechtigkeit und Wertvorstellungen ein.",
    ],
    sources: ["stgb"],
    law: [
      stgb("35", "§ 35 Abs. 1 StGB", "Wer eine gegenwärtige Gefahr für Leben, Leib oder Freiheit von sich oder Nahestehenden durch eine rechtswidrige Tat abwendet, handelt ohne Schuld."),
      stgb("33", "§ 33 StGB", "Wer die Grenzen der Notwehr aus Verwirrung, Furcht oder Schrecken überschreitet, wird nicht bestraft."),
    ],
  }),
  lesson("radbruch", {
    title: "Gesetz und Gerechtigkeit: die Radbruchsche Formel",
    places: advanced("1.3"),
    hook: "Ein Grenzsoldat schießt auf Befehl und nach dem Gesetz seines Staates auf einen Flüchtenden. Rechtfertigt ihn dieses Gesetz?",
    explanation: [
      "Aus der 11. Jahrgangsstufe kennst du die **Radbruchsche Formel** des Rechtsphilosophen Gustav Radbruch (1946): Grundsätzlich hat das gesetzte Recht Vorrang, auch wenn es ungerecht ist. Erreicht der Widerspruch zur Gerechtigkeit aber ein **unerträgliches Maß**, muss das Gesetz als „unrichtiges Recht“ der Gerechtigkeit weichen.",
      "Im Strafrecht wurde die Formel nach 1990 in den **Mauerschützen-Prozessen** bedeutsam. Grenzsoldaten der DDR beriefen sich darauf, dass das DDR-Grenzgesetz den Schusswaffengebrauch erlaubt habe. Der Bundesgerichtshof und das Bundesverfassungsgericht ließen diesen Rechtfertigungsgrund nicht gelten: Das vorsätzliche Töten unbewaffneter Flüchtender, um das Verlassen des Landes zu verhindern, verletzte elementare Menschenrechte offensichtlich und unerträglich.",
      "Dabei musste ein **rechtsstaatliches Prinzip** abgewogen werden: das **Rückwirkungsverbot** (Art. 103 Abs. 2 GG, § 1 StGB). Es schützt das Vertrauen darauf, nur nach dem zur Tatzeit geltenden Recht bestraft zu werden. Das Bundesverfassungsgericht entschied, dass dieser Vertrauensschutz nicht für einen Staat gilt, der schwerstes Unrecht durch Rechtfertigungsgründe deckt.",
    ],
    example:
      "Ein Grenzsoldat schoss 1984 gezielt auf einen unbewaffneten jungen Mann, der über die Mauer klettern wollte. Nach DDR-Recht galt der Schuss als erlaubt. Die Gerichte wendeten die Radbruchsche Formel an: Ein Rechtfertigungsgrund, der die Tötung von Menschen allein wegen ihres Ausreisewunsches erlaubt, ist unerträglich ungerecht und daher unbeachtlich. Der Soldat handelte rechtswidrig.",
    terms: [
      ["Radbruchsche Formel", "Gesetzliches Unrecht muss der Gerechtigkeit weichen, wenn der Widerspruch unerträglich ist."],
      ["Rückwirkungsverbot", "Strafbarkeit muss gesetzlich bestimmt sein, bevor die Tat begangen wurde (Art. 103 Abs. 2 GG)."],
      ["Rechtspositivismus", "Auffassung, dass gilt, was ordnungsgemäß gesetzt wurde, unabhängig vom Inhalt."],
    ],
    takeaway:
      "Ein Rechtfertigungsgrund, der schwerste Menschenrechtsverletzungen deckt, ist nach der Radbruchschen Formel unbeachtlich; das Rückwirkungsverbot schützt kein Vertrauen in staatliches Unrecht.",
    diagram: [
      "Abwägung zwischen Rechtssicherheit und Gerechtigkeit",
      "Regel: Das geltende Gesetz gilt, auch wenn es ungerecht ist",
      "Ausnahme: unerträglicher Widerspruch zur Gerechtigkeit",
      "Folge: Der Rechtfertigungsgrund ist unbeachtlich",
    ],
    check: [
      "Wann muss ein Gesetz nach der Radbruchschen Formel der Gerechtigkeit weichen?",
      "Wenn sein Widerspruch zur Gerechtigkeit ein unerträgliches Maß erreicht.",
      "Immer dann, wenn eine Mehrheit es für ungerecht hält.",
      "Nie, weil Gesetze immer Vorrang vor Gerechtigkeit haben.",
      "Die Formel betont die Rechtssicherheit als Regel und lässt nur extremes Unrecht als Ausnahme zu.",
    ],
    sort: [
      ["Rechtssicherheit", "Bürger müssen vorher wissen können, was strafbar ist.", "Das schützt das Rückwirkungsverbot."],
      ["Gerechtigkeit", "Die Tötung Flüchtender verletzt elementare Menschenrechte.", "Darauf stützt sich die Ausnahme der Formel."],
      ["Rechtspositivismus", "Ein Gesetz gilt, weil es ordnungsgemäß erlassen wurde.", "Der Inhalt spielt für die Geltung keine Rolle."],
    ],
    case: [
      "Eine Schülerin meint: „Wenn Gerichte nach der Radbruchschen Formel Gesetze nicht anwenden dürfen, kann jeder Richter ein Gesetz ignorieren, das er unfair findet.“",
      "Welche Antwort trifft die Formel?",
      "Nein, sie gilt nur bei unerträglichem, offensichtlichem Unrecht; im Normalfall bleibt der Richter an das Gesetz gebunden.",
      "Ja, die Formel erlaubt jedem Richter, nach eigenem Gerechtigkeitsgefühl zu entscheiden.",
      "Ja, aber nur im Zivilrecht.",
      "Die Formel ist eine enge Ausnahme. Sonst würde sie die Rechtssicherheit aufheben, die sie selbst als Regel anerkennt.",
    ],
    guided: [
      "Erkläre in eigenen Worten, worin der Konflikt zwischen der Radbruchschen Formel und dem Rückwirkungsverbot besteht.",
      "Das Rückwirkungsverbot verlangt, dass jemand nur bestraft wird, wenn sein Verhalten zur Tatzeit strafbar war. Nach DDR-Recht war der Schuss erlaubt. Wendet ein Gericht die Radbruchsche Formel an und erklärt den Rechtfertigungsgrund für unbeachtlich, wird das Verhalten nachträglich rechtswidrig. Damit steht der Vertrauensschutz gegen die Gerechtigkeit für die Opfer.",
    ],
    transfer: [
      "Beurteile die Entscheidung der Gerichte in den Mauerschützen-Prozessen vor dem Hintergrund rechtsstaatlicher Prinzipien.",
      "Für die Entscheidung spricht: Der Rechtsstaat schützt Vertrauen, aber kein Vertrauen darauf, schwerstes Unrecht ungestraft begehen zu dürfen. Das Lebensrecht war auch nach den von der DDR anerkannten Menschenrechtsabkommen geschützt. Gegen sie spricht, dass das Rückwirkungsverbot ein absolut formuliertes Grundrecht ist und Soldaten in einem Befehlssystem standen. Die Gerichte berücksichtigten das teils bei der Strafe. Ich halte die Entscheidung für überzeugend, weil sie die Ausnahme eng hält und die Opfer nicht rechtlos stellt.",
    ],
    cues: [
      "Nenne Regel und Ausnahme der Radbruchschen Formel.",
      "Beziehe das Rückwirkungsverbot ein.",
      "Urteile begründet mit Gerechtigkeit und Rechtssicherheit.",
    ],
    sources: ["stgb"],
    law: [
      stgb("1", "§ 1 StGB", "Eine Tat kann nur bestraft werden, wenn die Strafbarkeit gesetzlich bestimmt war, bevor die Tat begangen wurde."),
      { ref: "Art. 103 Abs. 2 GG", text: "Das Grundgesetz enthält dasselbe Rückwirkungsverbot als grundrechtsgleiches Recht.", url: "https://www.gesetze-im-internet.de/gg/art_103.html" },
    ],
  }),
  lesson("strafzwecke", {
    title: "Wozu strafen? Strafzwecktheorien",
    places: straf(),
    hook: "Soll Strafe vergelten, abschrecken oder bessern? Die Antwort entscheidet mit darüber, wie hoch eine Strafe ausfällt.",
    explanation: [
      "Die **absoluten Theorien** sehen den Zweck der Strafe in ihr selbst: Strafe ist **Vergeltung** und **Schuldausgleich**. Sie wird verhängt, weil Unrecht geschehen ist, unabhängig davon, ob sie künftig etwas bewirkt. Bekannte Vertreter sind Kant und Hegel.",
      "Die **relativen Theorien** fragen nach der Wirkung für die Zukunft. Die **Generalprävention** zielt auf die Allgemeinheit: **negativ** durch **Abschreckung** möglicher Täter, **positiv** durch die **Stärkung des Vertrauens** in die Geltung des Rechts. Die **Spezialprävention** zielt auf den Täter: **negativ** durch **Sicherung** der Allgemeinheit vor ihm, **positiv** durch **Resozialisierung**.",
      "Das deutsche Recht folgt einer **Vereinigungstheorie**. Nach § 46 Abs. 1 StGB ist die **Schuld Grundlage** der Strafe; zugleich sind die Wirkungen der Strafe für das künftige Leben des Täters zu berücksichtigen. Die Schuld begrenzt die Strafe nach oben: Auch aus präventiven Gründen darf sie nicht über das schuldangemessene Maß hinausgehen.",
    ],
    example:
      "Ein Ladendieb wird zu einer Geldstrafe verurteilt. Vergeltung: Er soll für sein Unrecht einstehen. Negative Generalprävention: Andere sollen sehen, dass Diebstahl Folgen hat. Positive Generalprävention: Die Ehrlichen sollen erfahren, dass sich Rechtstreue lohnt. Positive Spezialprävention: Er soll lernen, künftig ohne Straftaten zu leben, etwa durch eine Bewährungsauflage.",
    terms: [
      ["Vergeltung", "Strafe als gerechter Ausgleich der Schuld (absolute Theorie)."],
      ["Generalprävention", "Einwirkung auf die Allgemeinheit durch Abschreckung oder Stärkung des Rechtsvertrauens."],
      ["Spezialprävention", "Einwirkung auf den Täter durch Sicherung oder Resozialisierung."],
      ["Vereinigungstheorie", "Verbindet Schuldausgleich und Prävention; die Schuld begrenzt die Strafe."],
    ],
    takeaway:
      "Strafe soll Schuld ausgleichen und zugleich vorbeugen: durch Wirkung auf die Allgemeinheit und auf den Täter. Die Schuld bildet dabei die Obergrenze.",
    diagram: [
      "Strafzwecke im Überblick",
      "Absolut: Vergeltung und Schuldausgleich",
      "Generalprävention: Abschreckung und Rechtsvertrauen",
      "Spezialprävention: Sicherung und Resozialisierung",
      "Vereinigungstheorie: Schuld als Grundlage und Grenze",
    ],
    check: [
      "Welcher Strafzweck steht im Vordergrund, wenn eine Strafe vor allem anderen zeigen soll, dass sich Straftaten nicht lohnen?",
      "Die negative Generalprävention.",
      "Die positive Spezialprävention.",
      "Die absolute Vergeltungstheorie.",
      "Abschreckung der Allgemeinheit ist negative Generalprävention. Spezialprävention zielt auf den Täter selbst.",
    ],
    sort: [
      ["Vergeltung", "Wer schweres Leid zufügt, verdient eine entsprechende Strafe.", "Es geht um gerechten Schuldausgleich."],
      ["Generalprävention", "Hohe Strafen für Raser sollen alle Autofahrer warnen.", "Ziel ist die Wirkung auf die Allgemeinheit."],
      ["Spezialprävention", "Im Vollzug macht der Täter eine Ausbildung, um später Arbeit zu finden.", "Ziel ist die Resozialisierung des Täters."],
    ],
    case: [
      "Ein Politiker fordert, die Strafe für einen Ersttäter weit über das schuldangemessene Maß zu erhöhen, „um ein Exempel zu statuieren“.",
      "Wie ist das nach der Vereinigungstheorie zu bewerten?",
      "Unzulässig, denn die Schuld begrenzt die Strafe; Abschreckung darf sie nicht übersteigen.",
      "Zulässig, weil die Abschreckung der wichtigste Strafzweck ist.",
      "Zulässig, wenn die Öffentlichkeit es verlangt.",
      "Nach § 46 Abs. 1 StGB ist die Schuld Grundlage der Strafe. Wer nur zur Abschreckung anderer bestraft wird, würde zum bloßen Mittel gemacht.",
    ],
    guided: [
      "Ordne jedem Strafzweck einen Satz aus einer Urteilsbegründung zu, den du selbst formulierst.",
      "Vergeltung: „Die Strafe entspricht dem Gewicht der Schuld des Angeklagten.“ Negative Generalprävention: „Die Strafe soll andere von gleichartigen Taten abhalten.“ Positive Generalprävention: „Die Rechtsordnung muss sich gegenüber solchen Taten bewähren.“ Spezialprävention: „Die Bewährungsauflagen sollen dem Angeklagten helfen, künftig straffrei zu leben.“",
    ],
    transfer: [
      "Beurteile, ob die Resozialisierung im Vordergrund stehen sollte. Berücksichtige Opfer, Allgemeinheit und Täter.",
      "Für die Resozialisierung spricht, dass fast alle Gefangenen einmal entlassen werden; gelingt ein straffreies Leben, schützt das künftige Opfer am wirksamsten. Dagegen steht das Bedürfnis der Opfer und der Allgemeinheit nach gerechtem Ausgleich, und bei manchen Tätern gelingt Resozialisierung nicht, sodass Sicherung nötig bleibt. Überzeugend ist daher die Vereinigungstheorie: Die Schuld bestimmt den Rahmen, innerhalb dessen die Resozialisierung Vorrang haben sollte.",
    ],
    cues: [
      "Nenne absolute und relative Theorien korrekt.",
      "Unterscheide General- und Spezialprävention.",
      "Beziehe dich auf § 46 StGB und die Schuld als Grenze.",
    ],
    sources: ["stgb"],
    law: [
      stgb("46", "§ 46 Abs. 1 StGB", "Die Schuld des Täters ist Grundlage der Strafzumessung; die Wirkungen der Strafe auf sein künftiges Leben sind zu berücksichtigen."),
    ],
  }),
  lesson("strafzumessung", {
    title: "Strafzumessung: Tagessätze, Freiheitsstrafe, Bewährung",
    places: straf(),
    hook: "Zwei Menschen begehen dieselbe Tat und erhalten 60 Tagessätze. Die eine zahlt 1 200 €, der andere 6 000 €. Ist das gerecht?",
    explanation: [
      "Jeder Straftatbestand nennt einen **Strafrahmen**, beim Diebstahl etwa Geldstrafe oder Freiheitsstrafe bis zu fünf Jahren. Innerhalb des Rahmens bestimmt das Gericht die Strafe nach § 46 StGB: Grundlage ist die **Schuld**. Es wägt die Umstände ab, die **für und gegen** den Täter sprechen: Beweggründe, Art der Ausführung, verschuldete Folgen, Vorleben, Verhalten nach der Tat, insbesondere Wiedergutmachung. Umstände, die schon zum Tatbestand gehören, dürfen nicht nochmals zählen.",
      "Die **Geldstrafe** wird in **Tagessätzen** verhängt (§ 40 StGB): Die **Zahl** (5 bis 360) spiegelt die Schuld, die **Höhe** (1 € bis 30 000 €) die wirtschaftlichen Verhältnisse, in der Regel das Nettoeinkommen eines Tages. So trifft dieselbe Schuld Arme und Reiche gleich spürbar. Ist die Geldstrafe uneinbringlich, ersetzt sie eine **Ersatzfreiheitsstrafe**: zwei Tagessätze entsprechen einem Tag (§ 43 StGB).",
      "Die **Freiheitsstrafe** reicht von einem Monat bis zu 15 Jahren oder ist lebenslang (§ 38 StGB). Unter sechs Monaten wird sie nur ausnahmsweise verhängt (§ 47 StGB). Freiheitsstrafen bis zu einem Jahr werden bei günstiger Prognose zur **Bewährung** ausgesetzt, bis zu zwei Jahren kann das Gericht dies bei besonderen Umständen tun (§ 56 StGB).",
    ],
    example:
      "Für einen Diebstahl verhängt das Gericht 60 Tagessätze. Die Angeklagte verdient netto 1 200 € im Monat, also 40 € am Tag: 60 · 40 € = 2 400 €. Der zweite Angeklagte verdient netto 6 000 € im Monat, also 200 € am Tag: 60 · 200 € = 12 000 €. Die Zahl der Tagessätze ist gleich, weil die Schuld gleich ist; die Summe unterscheidet sich, damit die Strafe beide gleich stark trifft.",
    terms: [
      ["Strafrahmen", "Vom Tatbestand vorgegebene Mindest- und Höchststrafe."],
      ["Tagessatz", "Einheit der Geldstrafe; die Höhe richtet sich nach dem täglichen Nettoeinkommen (§ 40 StGB)."],
      ["Ersatzfreiheitsstrafe", "Tritt an die Stelle einer uneinbringlichen Geldstrafe; zwei Tagessätze entsprechen einem Tag (§ 43 StGB)."],
      ["Strafaussetzung zur Bewährung", "Vollstreckung einer Freiheitsstrafe bis zu zwei Jahren kann ausgesetzt werden (§ 56 StGB)."],
    ],
    advanced: {
      title: "Schuldabhängige und schuldunabhängige Rechtsfolgen",
      paragraphs: [
        "Das StGB kennt eine **Zweispurigkeit**: **Strafen** setzen Schuld voraus und sind durch sie begrenzt. **Maßregeln der Besserung und Sicherung** (§ 61 StGB) knüpfen dagegen an die **Gefährlichkeit** des Täters an und sind deshalb auch bei Schuldunfähigen möglich, etwa die Unterbringung in einem psychiatrischen Krankenhaus, die Entziehung der Fahrerlaubnis oder das Berufsverbot. Auch die **Einziehung** von Taterträgen (§ 73 StGB) setzt nur eine rechtswidrige Tat voraus.",
        "Rechtsstaatliche Prinzipien setzen allen Rechtsfolgen Grenzen: **Keine Strafe ohne Gesetz** (Art. 103 Abs. 2 GG), **keine doppelte Bestrafung** (Art. 103 Abs. 3 GG), das **Schuldprinzip** für Strafen und die **Verhältnismäßigkeit** für Maßregeln. Wie Gerichte diese Grundsätze anwenden, kannst du bei einer öffentlichen Gerichtsverhandlung beobachten.",
      ],
      terms: [
        ["Maßregel der Besserung und Sicherung", "Schuldunabhängige Rechtsfolge wegen Gefährlichkeit des Täters (§ 61 StGB)."],
        ["Einziehung", "Abschöpfung dessen, was durch oder für eine rechtswidrige Tat erlangt wurde (§ 73 StGB)."],
      ],
    },
    takeaway:
      "Die Zahl der Tagessätze bemisst die Schuld, ihre Höhe das Einkommen; Freiheitsstrafen bis zwei Jahre können zur Bewährung ausgesetzt werden.",
    diagram: [
      "Von der Tat zur Strafe",
      "Strafrahmen des Tatbestands",
      "Abwägung nach § 46 StGB: Schuld, Umstände für und gegen",
      "Geldstrafe: Zahl der Tagessätze mal Tagessatzhöhe",
      "Freiheitsstrafe: gegebenenfalls Bewährung",
    ],
    check: [
      "Was bestimmt nach § 40 StGB die Zahl der Tagessätze, was ihre Höhe?",
      "Die Zahl richtet sich nach der Schuld, die Höhe nach den wirtschaftlichen Verhältnissen.",
      "Die Zahl richtet sich nach dem Einkommen, die Höhe nach der Schwere der Tat.",
      "Beide richten sich allein nach dem Schaden des Opfers.",
      "So entspricht die Geldstrafe der Schuld und trifft Arme und Reiche gleich stark.",
    ],
    sort: [
      ["Strafmildernd", "Der Täter entschuldigt sich und ersetzt den gesamten Schaden.", "Verhalten nach der Tat, besonders Wiedergutmachung, zählt nach § 46 Abs. 2 StGB."],
      ["Strafschärfend", "Die Tat war aus rassistischen Beweggründen motiviert.", "Menschenverachtende Beweggründe nennt § 46 Abs. 2 StGB ausdrücklich."],
      ["Nicht verwertbar", "Beim Diebstahl wird der Täterin vorgehalten, dass sie eine fremde Sache weggenommen hat.", "Tatbestandsmerkmale dürfen nicht doppelt zählen (§ 46 Abs. 3 StGB)."],
    ],
    case: [
      "Ein Angeklagter wird zu einer Freiheitsstrafe von zehn Monaten verurteilt. Er ist nicht vorbestraft, hat Arbeit und eine Familie, und das Gericht erwartet, dass er keine Straftaten mehr begeht.",
      "Was gilt für die Vollstreckung?",
      "Das Gericht setzt die Strafe zur Bewährung aus.",
      "Er muss die Strafe in jedem Fall verbüßen.",
      "Die Freiheitsstrafe wird automatisch in eine Geldbuße umgewandelt.",
      "Nach § 56 Abs. 1 StGB setzt das Gericht eine Freiheitsstrafe bis zu einem Jahr bei günstiger Prognose zur Bewährung aus.",
    ],
    guided: [
      "Berechne: 50 Tagessätze, monatliches Nettoeinkommen 1 800 €. Wie hoch sind Tagessatz und Geldstrafe, und wie viele Tage Ersatzfreiheitsstrafe drohen, wenn nichts gezahlt wird?",
      "Tagessatz: 1 800 € : 30 = 60 €. Geldstrafe: 50 · 60 € = 3 000 €. Ersatzfreiheitsstrafe: Zwei Tagessätze entsprechen einem Tag, also 50 : 2 = 25 Tage. Das Tagessatzsystem passt die Summe dem Einkommen an, die Zahl der Tagessätze bleibt an die Schuld gebunden.",
    ],
    transfer: [
      "Beurteile, ob das Tagessatzsystem gerechter ist als feste Geldbeträge für bestimmte Taten.",
      "Feste Beträge wären einfach und transparent, träfen aber Menschen mit wenig Geld viel härter als Wohlhabende; für Reiche verlöre die Strafe ihre Wirkung. Das Tagessatzsystem trennt die Schuld (Zahl) von der Belastbarkeit (Höhe) und verwirklicht so Gleichheit im Opfer, nicht im Betrag. Schwierig ist die Ermittlung des Einkommens, die das Gericht teils schätzen muss. Insgesamt halte ich das Tagessatzsystem für gerechter.",
    ],
    cues: [
      "Trenne Zahl und Höhe der Tagessätze.",
      "Beziehe die Umstände aus § 46 StGB ein.",
      "Rechne nachvollziehbar mit Einheiten.",
    ],
    sources: ["stgb"],
    law: [
      stgb("40", "§ 40 Abs. 1 und 2 StGB", "Die Geldstrafe umfasst 5 bis 360 Tagessätze; ein Tagessatz beträgt 1 € bis 30 000 € und richtet sich in der Regel nach dem täglichen Nettoeinkommen."),
      stgb("43", "§ 43 StGB", "Ist die Geldstrafe uneinbringlich, entsprechen zwei Tagessätze einem Tag Ersatzfreiheitsstrafe."),
      stgb("56", "§ 56 Abs. 1 und 2 StGB", "Freiheitsstrafen bis zu einem Jahr werden bei günstiger Prognose zur Bewährung ausgesetzt, bis zu zwei Jahren unter besonderen Umständen."),
    ],
    lab: "geldstrafe",
    practice: "tagessatz",
  }),
];
