import { advanced, defineLesson as lesson, shared } from "./lesson";

const bgb = (section: number, ref: string, text: string) => ({
  ref,
  text,
  url: `https://www.gesetze-im-internet.de/bgb/__${section}.html`,
});

export const RECHT = [
  lesson("kaufhandlung", {
    title: "Kaufvertrag, Übergabe und Eigentum",
    places: shared("3.1"),
    hook: "Du kaufst eine Kamera und holst sie erst am nächsten Tag ab. Ab wann bist du Eigentümerin oder Eigentümer?",
    explanation: [
      "Das BGB hat fünf Bücher: Allgemeiner Teil, Schuldrecht, Sachenrecht, Familienrecht und Erbrecht. Der Allgemeine Teil enthält unter anderem Regeln zu Willenserklärungen. Im Schuldrecht stehen Vertragspflichten, im Sachenrecht Besitz und Eigentum.",
      "Beim Kauf entstehen durch Vertrag Pflichten, etwa Übergabe und Eigentumsverschaffung gegen Zahlung. Bei beweglichen Sachen gehen Eigentum und Besitz im üblichen Fall durch dingliche Einigung und Übergabe über, wenn der Veräußerer berechtigt ist. Das Trennungsprinzip verlangt, Verpflichtung und Verfügung getrennt zu prüfen. Besitz ist die tatsächliche Sachherrschaft, Eigentum die rechtliche Zuordnung.",
    ],
    example:
      "Jana und Sami schließen am Dienstag einen Kaufvertrag über ein Fahrrad. Am Mittwoch einigen sie sich bei Abholung über den Eigentumsübergang und Sami übergibt das Rad. Jana hat am Dienstag einen vertraglichen Anspruch und erwirbt unter den genannten Voraussetzungen am Mittwoch Eigentum.",
    terms: [
      ["Verpflichtungsgeschäft", "Begründet Leistungspflichten, etwa der Kaufvertrag."],
      ["Verfügungsgeschäft", "Verändert unmittelbar ein Recht, etwa durch Eigentumsübertragung."],
      ["Besitz", "Tatsächliche Herrschaft über eine Sache."],
    ],
    takeaway: "Prüfe Kaufvertrag, Übereignung der Kaufsache und Zahlung als getrennte Vorgänge.",
    diagram: [
      "Kauf und Übereignung im Zeitverlauf",
      "Angebot und Annahme → Kaufpflichten",
      "Einigung und Übergabe → Eigentum an der Sache",
      "Zahlung → Erfüllung der Kaufpreisforderung",
    ],
    check: [
      "Was bewirkt ein wirksamer Kaufvertrag für eine bewegliche Sache unmittelbar?",
      "Er begründet Leistungspflichten.",
      "Er verschiebt ohne weitere Handlung den Besitz.",
      "Er macht den Käufer in jedem Fall sofort zum Eigentümer.",
      "Die Übereignung ist ein eigenes Verfügungsgeschäft.",
    ],
    sort: [
      [
        "Schuldrecht",
        "Anspruch auf Übergabe aus dem Kaufvertrag",
        "Hier geht es um eine Leistungspflicht.",
      ],
      [
        "Sachenrecht",
        "Übereignung eines Fahrrads durch Einigung und Übergabe",
        "Hier wechselt ein dingliches Recht.",
      ],
      [
        "Tatsächlicher Besitz",
        "Jemand hält das geliehene Fahrrad bei sich",
        "Auch ohne Eigentum ist tatsächliche Sachherrschaft möglich.",
      ],
    ],
    case: [
      "Ein Händler hat sich mit Lee über den Kauf einer Kamera geeinigt, behält sie aber bis zur Abholung. Eine Übereignung hat noch nicht stattgefunden.",
      "Kann Lee bereits Zahlung und Eigentumsübertragung getrennt prüfen?",
      "Ja. Kaufpflichten bestehen, Eigentum setzt ein eigenes Verfügungsgeschäft voraus.",
      "Nein. Der Kaufvertrag ersetzt jede Prüfung der Übereignung.",
      "Nur die Kaufpreiszahlung zählt. Bis dahin kann auch kein Anspruch bestehen.",
      "Pflichten aus § 433 BGB sind von Eigentumsübertragung nach Sachenrecht zu unterscheiden.",
    ],
    guided: [
      "Unterscheide am Kauf einer gebrauchten Lampe jeweils Pflicht und Erfüllung.",
      "Der Kaufvertrag verpflichtet zur Übergabe und Übereignung der Lampe und zur Zahlung des Preises. Bei späterer Einigung und Übergabe geht unter den genannten Voraussetzungen das Eigentum an der Lampe über. Die Zahlung erfüllt die Kaufpreisforderung.",
    ],
    transfer: [
      "Eine Person bezahlt online für ein konkretes gebrauchtes Buch. Der Verkäufer bleibt zunächst in Besitz. Erkläre in Gutachtenform, ob allein die Überweisung Eigentum verschafft.",
      "Fraglich ist, ob der Käufer durch die Überweisung Eigentum am Buch nach § 929 Satz 1 BGB erworben hat. Dazu braucht es im Regelfall dingliche Einigung und Übergabe. Beides ergibt sich aus der bloßen Zahlung nicht. Die Zahlung kann die Kaufpreisforderung erfüllen, überträgt für sich aber kein Eigentum am Buch.",
    ],
    cues: [
      "Bestimme die geprüfte Rechtsfolge.",
      "Ordne Vorgänge den passenden Vorschriften zu.",
      "Wende die Voraussetzungen auf den Zeitpunkt im Fall an.",
    ],
    sources: ["bgb"],
    law: [
      bgb(433, "§ 433 Abs. 1 und 2 BGB", "Regelt die Hauptpflichten von Käufer und Verkäufer."),
      bgb(
        929,
        "§ 929 Satz 1 BGB",
        "Im Grundfall sind Übergabe und Einigung über den Eigentumsübergang nötig.",
      ),
    ],
  }),
  lesson("gutachtenstil", {
    title: "Anspruch und Gutachtenstil",
    places: shared("3.1"),
    hook: "Ein Fall wirkt eindeutig. In einem Gutachten musst du trotzdem zeigen, weshalb die Norm ihn erfasst.",
    explanation: [
      "Formuliere als Obersatz, wer von wem was aus welcher Vorschrift verlangen könnte. Zerlege den Tatbestand in Merkmale und erläutere, was sie bedeuten. Unter der Subsumtion ordnest du die konkreten Sachverhaltsangaben diesen Merkmalen zu. Daraus folgt das Ergebnis.",
      "Zitiere präzise, etwa § 433 Abs. 2 BGB oder § 929 Satz 1 BGB. Verknüpfe Normen, wenn eine Vorschrift zur Voraussetzung einer anderen beiträgt. Bei einem Anspruch kann zusätzlich zu prüfen sein, ob er erloschen ist oder einer Durchsetzung eine Einrede entgegensteht.",
    ],
    example:
      "Kim könnte von Noa Zahlung aus § 433 Abs. 2 BGB verlangen. Voraussetzung ist ein Kaufvertrag. Kim bot das Buch für 20 € an, Noa erklärte sich einverstanden. Damit liegt ein Vertrag vor. Soweit noch nicht gezahlt wurde und keine Einrede greift, besteht der Anspruch.",
    terms: [
      ["Tatbestand", "Voraussetzungen, die vorliegen müssen, damit die Norm greift."],
      ["Subsumtion", "Abgleich der konkreten Tatsachen mit dem definierten Merkmal."],
      ["Rechtsfolge", "Was sich bei Vorliegen der Voraussetzungen ergibt."],
    ],
    takeaway: "Obersatz, Maßstab, Anwendung und Ergebnis machen die Begründung überprüfbar.",
    diagram: ["Gutachten in vier Schritten", "Obersatz", "Begriffe und Norm", "Subsumtion", "Ergebnis"],
    check: [
      "Welcher Satz ist Subsumtion?",
      "Noa nahm Kims Angebot an, indem sie dem Preis von 20 € zustimmte.",
      "Zu prüfen ist ein Anspruch auf Zahlung.",
      "§ 433 Abs. 2 BGB nennt die Pflicht zur Kaufpreiszahlung.",
      "Die Subsumtion verbindet ein Merkmal mit einem konkreten Sachverhaltsdetail.",
    ],
    sort: [
      [
        "Obersatz",
        "Kim könnte von Noa Zahlung verlangen.",
        "Das nennt Beteiligte und Ziel der Prüfung.",
      ],
      [
        "Subsumtion",
        "Noa sagte zum konkreten Preis ausdrücklich ja.",
        "Ein tatsächliches Ereignis wird auf das Merkmal der Annahme bezogen.",
      ],
      ["Ergebnis", "Der Tatbestand ist damit erfüllt.", "Das fasst die Folgen der Prüfung zusammen."],
    ],
    case: [
      "Eine Lösung sagt nur: Die Sache gehört Kim, weil das gerecht ist.",
      "Was fehlt?",
      "Anspruchsgrundlage und Begründung anhand konkreter Merkmale.",
      "Nur die Umformulierung in die Vergangenheitsform.",
      "Ein genaueres Gerechtigkeitsurteil reicht aus, wenn die Anspruchsgrundlage fehlt.",
      "Gerechtigkeitsabwägung ersetzt keine Subsumtion unter geltende Vorschriften.",
    ],
    guided: [
      "Formuliere einen Obersatz für einen Anspruch des Verkäufers auf 40 € Kaufpreis.",
      "Der Verkäufer könnte vom Käufer Zahlung von 40 € aus § 433 Abs. 2 BGB verlangen. Anschließend prüft man den Kaufvertrag und den Stand der Zahlung.",
    ],
    transfer: [
      "Zwei Parteien haben sich über Preis und Sache geeinigt. Der Käufer hat noch nicht gezahlt. Formuliere eine kurze juristisch fundierte Zahlungsaufforderung und begründe sie.",
      "Aus dem Kaufvertrag vom vereinbarten Datum steht mir nach § 433 Abs. 2 BGB der Kaufpreis zu. Sie haben meinem Angebot über die bezeichnete Sache zum vereinbarten Preis zugestimmt. Ich bitte um Zahlung des fälligen Betrags. Die Begründung verbindet die Annahme mit dem vertraglichen Anspruch und setzt Fälligkeit voraus.",
    ],
    cues: [
      "Nenne Anspruchsteller, Gegner, Ziel und Norm.",
      "Definiere das entscheidende Merkmal.",
      "Wende den Sachverhalt an und formuliere die Rechtsfolge.",
    ],
    sources: ["bgb"],
  }),
  lesson("herausgabe", {
    title: "Eigentum und Herausgabeanspruch",
    places: shared("3.2"),
    hook: "Ein verliehener Beamer bleibt nach Ablauf der Leihzeit bei der anderen Person. Wer darf ihn behalten?",
    explanation: [
      "§ 985 BGB gewährt dem Eigentümer einen Herausgabeanspruch gegen den Besitzer. Prüfe das Eigentum des Anspruchstellers, den Besitz beim Gegner und Einwendungen. Nach § 986 BGB kann der Besitzer die Herausgabe verweigern, wenn ihm ein Recht zum Besitz zusteht, etwa aus einem noch laufenden Leihvertrag gegenüber dem Eigentümer.",
      "Vertragliche Rückgabeansprüche können daneben bestehen. Im Fall entscheidest du, welche Grundlage gefragt ist. Eigentum schützt die rechtliche Zuordnung, ein wirksames Besitzrecht schützt das vereinbarte Nutzungsinteresse.",
    ],
    example:
      "Anja bleibt Eigentümerin, Ben hat den Beamer tatsächlich. Vor Fristablauf kann er sich im Fall auf die Leihe berufen. Nach Fristablauf und ohne sonstiges Besitzrecht greift § 985 BGB.",
    terms: [
      [
        "Eigentümer-Besitzer-Verhältnis",
        "Für § 985 BGB muss der Anspruchsteller Eigentümer und der Gegner Besitzer sein.",
      ],
      ["Recht zum Besitz", "Kann den Herausgabeanspruch nach § 986 BGB abwehren."],
    ],
    takeaway: "Prüfe Eigentum, Besitz und Besitzrecht in dieser Reihenfolge.",
    diagram: [
      "Prüfkette für die Herausgabe",
      "Anspruchsteller ist Eigentümer",
      "Gegner ist Besitzer",
      "Besitzrecht nach § 986 BGB prüfen",
    ],
    check: [
      "Wer kann regelmäßig Herausgabe aus § 985 BGB verlangen?",
      "Der Eigentümer vom Besitzer, soweit kein entgegenstehendes Recht zum Besitz besteht.",
      "Jeder frühere Besitzer vom Eigentümer.",
      "Jeder Käufer schon durch Abschluss des Kaufvertrags.",
      "§ 985 BGB schützt das Eigentum, § 986 BGB kann die Herausgabe ausschließen.",
    ],
    sort: [
      ["Eigentum", "Anja hat die Kamera wirksam erworben", "Die Sache ist ihr rechtlich zugeordnet."],
      [
        "Besitz",
        "Ben hält die Kamera tatsächlich in seinem Zimmer",
        "Er hat tatsächliche Sachherrschaft.",
      ],
      [
        "Besitzrecht",
        "Die wirksam vereinbarte Leihfrist läuft noch",
        "§ 986 BGB kann die sofortige Herausgabe hindern.",
      ],
    ],
    case: [
      "Nils leiht einen Projektor für ein Wochenende. Die Eigentümerin verlangt ihn bereits Freitag zurück. Kündigungsgründe fehlen.",
      "Welche Prüfung ist entscheidend?",
      "Das vereinbarte Besitzrecht kann die sofortige Herausgabe hindern.",
      "Eigentum verdrängt jede noch laufende Leihe automatisch.",
      "Besitz allein genügt, um jede spätere Rückgabe dauerhaft zu verweigern.",
      "Ein wirksamer Leihvertrag kann gegenüber der Eigentümerin ein Besitzrecht vermitteln.",
    ],
    guided: [
      "Prüfe § 985 BGB am Tag nach Ende der Leihfrist, wenn Nils den Projektor noch besitzt.",
      "Die Verleiherin ist Eigentümerin, Nils Besitzer. Die Leihfrist ist abgelaufen, ein weiteres Besitzrecht ist nicht genannt. Damit besteht im Fall der Herausgabeanspruch.",
    ],
    transfer: [
      "Formuliere nach Ablauf der Leihfrist eine juristisch begründete Aufforderung zur Herausgabe. Beurteile kurz den Interessenausgleich.",
      "Ich bin Eigentümerin des beschriebenen Projektors. Sie besitzen ihn noch, obwohl die vereinbarte Leihfrist abgelaufen ist. Daher fordere ich Sie gemäß § 985 BGB zur Herausgabe auf. Die vereinbarte Nutzung wurde bis zum Fristende über § 986 BGB geschützt.",
    ],
    cues: [
      "Ordne Eigentum und Besitz den Beteiligten zu.",
      "Prüfe das mögliche Recht zum Besitz.",
      "Formuliere das Ergebnis und begründe den Interessenausgleich.",
    ],
    sources: ["bgb"],
    law: [
      bgb(985, "§ 985 BGB", "Der Eigentümer kann grundsätzlich vom Besitzer Herausgabe verlangen."),
      bgb(986, "§ 986 BGB", "Ein Recht zum Besitz kann die Herausgabe verwehren."),
    ],
  }),
  lesson("gutglaeubiger-erwerb", {
    title: "Gutgläubiger Erwerb und Erlösherausgabe",
    places: shared("3.2"),
    hook: "Ein Bekannter verkauft einen geliehenen Gegenstand an eine unbeteiligte Käuferin. Wem gehört er danach?",
    explanation: [
      "§ 932 BGB kann beim Erwerb nach § 929 BGB fehlende Berechtigung ersetzen. Die Käuferin muss hinsichtlich des Eigentums des Veräußerers gutgläubig sein: Schädlich sind Kenntnis und grob fahrlässige Unkenntnis. Nach § 935 BGB scheitert gutgläubiger Erwerb regelmäßig, wenn die Sache gestohlen, verloren oder sonst abhandengekommen ist. Gesetzliche Ausnahmen betreffen etwa Geld, Inhaberpapiere und bestimmte Versteigerungen.",
      "Hat ein Nichtberechtigter entgeltlich verfügt und wirkt die Verfügung gegen den Berechtigten, kann § 816 Abs. 1 Satz 1 BGB die Herausgabe des Erlangten verlangen. Der frühere Eigentümer hält sich dann etwa an den unbefugten Verkäufer. Bei unwirksamer Übereignung kann § 985 BGB gegen den Besitzer geprüft werden.",
    ],
    example:
      "Eva leiht Leo eine Kamera. Leo verkauft und übergibt sie Kim als seine eigene; es gibt keine Warnzeichen. Wenn Kim gutgläubig ist, kann Eigentum an sie übergehen, weil Eva Leo freiwillig den unmittelbaren Besitz überlassen hat. Eva kann den Erlös von Leo aus § 816 Abs. 1 Satz 1 BGB verlangen.",
    terms: [
      [
        "Gutgläubigkeit",
        "Weder Kenntnis noch grob fahrlässige Unkenntnis des fehlenden Eigentums des Veräußerers.",
      ],
      [
        "Abhandenkommen",
        "Unfreiwilliger Verlust des unmittelbaren Besitzes, etwa durch Diebstahl oder Verlieren.",
      ],
    ],
    takeaway:
      "Freiwilliger Besitzwechsel oder Abhandenkommen und Gutgläubigkeit entscheiden, an wen Ansprüche zu richten sind.",
    diagram: [
      "Prüfpfad beim Erwerb vom Nichtberechtigten",
      "Einigung und Übergabe prüfen",
      "Gutgläubigkeit und Abhandenkommen prüfen",
      "Eigentum und möglichen Anspruch bestimmen",
    ],
    check: [
      "Welche Tatsache sperrt bei einem gewöhnlichen Fahrradverkauf den gutgläubigen Erwerb regelmäßig?",
      "Das Fahrrad wurde dem Eigentümer gestohlen.",
      "Der Eigentümer hatte es zuvor freiwillig verliehen und der Entleiher verkauft es.",
      "Die Käuferin zahlt bar.",
      "Diebstahl ist ein Abhandenkommen im Sinne des § 935 BGB.",
    ],
    sort: [
      [
        "Abhandengekommen",
        "Das Fahrrad wird aus einem verschlossenen Keller gestohlen",
        "Der unmittelbare Besitz ging unfreiwillig verloren.",
      ],
      [
        "Freiwillig überlassen",
        "Die Eigentümerin gibt das Fahrrad zur Leihe heraus",
        "Der Besitz wurde mit ihrem Willen überlassen.",
      ],
      [
        "Warnzeichen",
        "Extrem niedriger Preis und entfernte Rahmennummer",
        "Die Umstände können auf grob fahrlässige Unkenntnis hindeuten.",
      ],
    ],
    case: [
      "Ein Entleiher verkauft die geliehene Kamera entgeltlich; die Käuferin erwirbt wirksam gutgläubig.",
      "Gegen wen richtet sich die Forderung nach Erlösherausgabe?",
      "Gegen den Nichtberechtigten, der verkauft und den Erlös erhalten hat.",
      "Gegen die Käuferin allein wegen ihres wirksamen Erwerbs.",
      "Gegen den Nichtberechtigten auf Rückgabe der Kamera, auch wenn dieser sie nicht mehr besitzt.",
      "§ 816 Abs. 1 Satz 1 BGB schöpft beim nichtberechtigt Verfügenden das durch die wirksame Verfügung Erlangte ab.",
    ],
    guided: [
      "Vergleiche den Weiterverkauf eines geliehenen mit einem gestohlenen Standardfahrrad in einem normalen Privatverkauf.",
      "Bei freiwilliger Leihe kann der gutgläubige Erwerb bei Einigung und Übergabe gelingen. Bei einem gestohlenen Fahrrad sperrt § 935 BGB im Privatverkauf den gutgläubigen Erwerb. Dann kommt Herausgabe gegen den Besitzer in Betracht.",
    ],
    transfer: [
      "Ein fast neues E-Bike kostet ein Zehntel des üblichen Preises, Nummer und Kaufbeleg fehlen. Die Besitzerin hatte es dem Verkäufer geliehen. Prüfe den Interessenausgleich.",
      "Das Rad ist durch die freiwillige Leihe regelmäßig nicht abhandengekommen. Die massiven Warnzeichen sprechen für grob fahrlässige Unkenntnis, sofern die Käuferin ihnen nicht nachgeht. Scheitert der Eigentumserwerb, bleibt die Eigentümerin bei fehlendem Besitzrecht bei § 985 BGB. Guter Glaube schützt den Verkehr nur bei hinreichender Sorgfalt.",
    ],
    cues: [
      "Prüfe Übergabe und Status des Veräußerers.",
      "Wende Gutgläubigkeit und Abhandenkommen auf konkrete Indizien an.",
      "Bestimme die passende Anspruchsgrundlage und den Gegner.",
    ],
    lab: "eigentum",
    sources: ["bgb"],
    law: [
      bgb(
        932,
        "§ 932 BGB",
        "Regelt bei beweglichen Sachen den Erwerb bei gutem Glauben an das Eigentum des Veräußerers.",
      ),
      bgb(
        935,
        "§ 935 BGB",
        "Sperrt gutgläubigen Erwerb bei abhandengekommenen Sachen vorbehaltlich der gesetzlichen Ausnahmen.",
      ),
      bgb(
        816,
        "§ 816 Abs. 1 Satz 1 BGB",
        "Bei wirksamer Verfügung eines Nichtberechtigten kann der Berechtigte das Erlangte herausverlangen.",
      ),
    ],
  }),
  lesson("delikt", {
    title: "Schadensersatz nach § 823 Abs. 1 BGB",
    places: shared("3.2"),
    hook: "Ein fremdes Tablet fällt zu Boden, weil jemand im Klassenzimmer unachtsam mit einer Tasche hantiert.",
    explanation: [
      "§ 823 Abs. 1 BGB schützt Leben, Körper, Gesundheit, Freiheit, Eigentum und sonstige absolute Rechte. Prüfe Handlung, Rechtsgutsverletzung und Ursächlichkeit, Rechtswidrigkeit und Vorsatz oder Fahrlässigkeit. Dann frage, welcher Schaden gerade aus der Verletzung entstanden ist.",
      "Nach § 249 BGB ist grundsätzlich der frühere Zustand wiederherzustellen. Bei Sachbeschädigung kann grundsätzlich der erforderliche Geldbetrag verlangt werden. Ein allgemeiner Vermögensnachteil ohne Verletzung eines geschützten Rechtsguts genügt für § 823 Abs. 1 BGB allein nicht.",
    ],
    example:
      "Mara stößt aus Unachtsamkeit gegen Nils’ abgestellte Kamera, das Objektiv bricht. Die vermeidbare Handlung verletzt sein Eigentum. Fehlt ein Rechtfertigungsgrund und war der Schaden vorhersehbar und zurechenbar, kommen notwendige Reparaturkosten als Ersatz in Betracht.",
    terms: [
      ["Fahrlässigkeit", "Außerachtlassen der im Verkehr erforderlichen Sorgfalt."],
      [
        "Kausalität",
        "Die Handlung muss für die Verletzung und die Verletzung für den geltend gemachten Schaden ursächlich sein.",
      ],
    ],
    takeaway:
      "Prüfe das verletzte Rechtsgut und die Ursachenkette, bevor du über die Ersatzhöhe entscheidest.",
    diagram: [
      "Vom Verhalten zur Rechtsfolge",
      "Handlung und Rechtsgutsverletzung",
      "Kausalität, Rechtswidrigkeit und Verschulden",
      "Konkreter Schaden und Ersatz",
    ],
    check: [
      "Was kommt bei einer fahrlässig zerbrochenen fremden Kamera als verletztes Recht in Betracht?",
      "Das Eigentum an der Kamera.",
      "Immer nur das allgemeine Vermögen.",
      "Ein Anspruch auf Eigentumsübertragung der beschädigten Kamera.",
      "Die Sachbeschädigung greift in das bestehende Eigentum ein.",
    ],
    sort: [
      [
        "Rechtsgutsverletzung",
        "Ein fremdes Objektiv wird zerstört",
        "Das Eigentum wird in seiner Substanz verletzt.",
      ],
      [
        "Verschulden",
        "Die Gefahr war bei erforderlicher Sorgfalt vermeidbar",
        "Das spricht für Fahrlässigkeit.",
      ],
      [
        "Schaden",
        "Eine notwendige Reparatur kostet 180 €",
        "Dieser Aufwand kann aus der Verletzung entstanden sein.",
      ],
    ],
    case: [
      "Nach dem Stoß an einen Tisch zerbricht das Display. Ein zweiter Kratzer bestand bereits vorher.",
      "Welche Kosten sind zu prüfen?",
      "Nur der zurechenbar durch den Stoß entstandene Schaden.",
      "Jeder Mangel des Tablets unabhängig vom Entstehungszeitpunkt.",
      "Nur der ältere Kratzer, wenn seine Reparatur günstiger ist.",
      "Der Ersatz stellt den Zustand ohne das schädigende Ereignis her.",
    ],
    guided: [
      "Formuliere den Obersatz und die Rechtsgutsverletzung beim fahrlässig beschädigten Tablet.",
      "Der Eigentümer könnte von der handelnden Person Ersatz der Reparaturkosten aus § 823 Abs. 1 BGB verlangen. Die durch den Stoß verursachte Beschädigung verletzt sein Eigentum.",
    ],
    transfer: [
      "Jemand kippt trotz deutlicher Warnung Wasser auf den Laptop eines Mitschülers. Formuliere eine begründete Ersatzforderung. Prüfe den Einwand, das Gerät sei ohnehin alt.",
      "Durch die vermeidbare Handlung wurde das Eigentum am Laptop verletzt. Ohne Rechtfertigung kommt bei fahrlässigem Verhalten Ersatz nach § 823 Abs. 1 BGB in Betracht. § 249 BGB zielt auf den Zustand ohne den Vorfall; Alter und Vorschäden können für den erforderlichen Betrag erheblich sein.",
    ],
    cues: [
      "Prüfe Rechtsgut, Handlung und Kausalität.",
      "Begründe Rechtswidrigkeit und Verschulden anhand des Sachverhalts.",
      "Beschränke die Forderung auf den verursachten Schaden.",
    ],
    sources: ["bgb"],
    law: [
      bgb(
        823,
        "§ 823 Abs. 1 BGB",
        "Regelt den Schadensersatz bei widerrechtlicher vorsätzlicher oder fahrlässiger Verletzung bestimmter Rechtsgüter.",
      ),
      bgb(
        249,
        "§ 249 BGB",
        "Bestimmt Art und Umfang der Wiederherstellung und in bestimmten Fällen Geldersatz.",
      ),
    ],
  }),
  lesson("gefaehrdungshaftung", {
    title: "Gefährdungshaftung und Abwägung",
    places: advanced("3.2"),
    hook: "Ein Schaden entsteht durch ein Tier oder beim Betrieb eines Kraftfahrzeugs, ohne dass jemand unachtsam war.",
    explanation: [
      "Bei Gefährdungshaftung knüpft die Norm an ein besonderes Risiko an. § 833 Satz 1 BGB betrifft Schäden durch die spezifische Tiergefahr. Für ein Haustier, das dem Beruf, der Erwerbstätigkeit oder dem Unterhalt des Halters dient, sieht Satz 2 unter bestimmten Voraussetzungen eine Entlastungsmöglichkeit vor.",
      "§ 7 Abs. 1 StVG betrifft die Haftung des Halters für Schäden bei Betrieb eines Kraftfahrzeugs. Prüfe den konkreten Zusammenhang mit der Betriebsgefahr und Ausnahmen, etwa höhere Gewalt nach Absatz 2. Die Gefährdungshaftung kann neben einer Verschuldenshaftung nach § 823 Abs. 1 BGB geprüft werden, beide haben eigene Voraussetzungen.",
    ],
    example:
      "Ein privat gehaltener Hund reißt sich plötzlich los und verletzt einen Passanten. Die impulsive Bewegung kann die typische Tiergefahr verwirklichen. Der Halter eines solchen Hundes kann nach § 833 Satz 1 BGB auch haften, wenn ihm keine Fahrlässigkeit nachgewiesen wird.",
    terms: [
      [
        "Gefährdungshaftung",
        "Haftung für ein gesetzlich erfasstes besonderes Risiko, grundsätzlich ohne Verschuldensnachweis.",
      ],
      ["Verschuldenshaftung", "Vorsatz oder Fahrlässigkeit ist Voraussetzung der geprüften Norm."],
    ],
    takeaway:
      "Benennen und belegen musst du den konkreten Zusammenhang mit der Gefahr, auch wenn Verschulden entbehrlich ist.",
    diagram: [
      "Zwei Grundlagen im selben Fall",
      "§ 823 BGB: Rechtsgutsverletzung und Verschulden",
      "§ 833 BGB oder § 7 StVG: die gesetzlich erfasste Gefahr",
    ],
    layout: "comparison",
    check: [
      "Was muss für § 7 Abs. 1 StVG neben einem erfassten Schaden vorliegen?",
      "Ein Zusammenhang mit dem Betrieb des Kraftfahrzeugs.",
      "Immer nachgewiesener Vorsatz des Halters.",
      "Nur der Besitz eines beliebigen Kraftfahrzeugs durch den Anspruchsgegner.",
      "Die Halterhaftung knüpft an die Betriebsgefahr und deren Zusammenhang mit dem Schaden an.",
    ],
    sort: [
      [
        "Typische Tiergefahr",
        "Privathund springt plötzlich auf ein Rad und verursacht einen Sturz",
        "Die selbstständige Tierbewegung ist ein Anhaltspunkt.",
      ],
      [
        "Betriebsgefahr",
        "Ein fahrendes Auto beschädigt beim Ausparken ein Fahrrad",
        "Das Fahrmanöver steht im Zusammenhang mit dem Betrieb.",
      ],
      [
        "Verschulden",
        "Fahrer missachtet vermeidbar einen Sicherheitsabstand",
        "Das kann eine Sorgfaltspflichtverletzung sein.",
      ],
    ],
    case: [
      "Ein Beifahrer öffnet nach dem Anhalten die Autotür in den Radweg; ein Radfahrer stürzt.",
      "Welches Merkmal ist vertieft zu prüfen?",
      "Ob sich beim Aussteigen noch eine dem Fahrzeugbetrieb zurechenbare Gefahr verwirklicht hat.",
      "Ob der Halter den Sturz ausdrücklich wollte.",
      "Ob allein der Kaufvertrag über das Fahrzeug die Haftung des Halters auslöst.",
      "Das Aussteigen kann noch mit dem Betrieb zusammenhängen. Ort, Zeitpunkt und Zusammenhang sind zu begründen.",
    ],
    guided: [
      "Erkläre § 833 Satz 1 BGB am Beispiel des privat gehaltenen Hundes, der einen Menschen beißt.",
      "Ein Biss kann die spezifische Tiergefahr verwirklichen und den Körper verletzen. Wenn er den Schaden verursacht, kommt ein Anspruch gegen den Halter aus § 833 Satz 1 BGB auch ohne dessen Verschulden in Betracht.",
    ],
    transfer: [
      "Eine Person stolpert über einen seit Tagen abgestellten Pkw und schildert widersprüchliche Details zur Abstellposition. Erörtere, welche Sachverhaltsdetails für § 7 StVG bedeutsam wären.",
      "Zu klären sind insbesondere Haltereigenschaft sowie der konkrete Betriebszusammenhang. Eine verkehrsbezogene gefährliche Abstellposition spricht eher dafür, ein bloß räumlicher Kontakt auf einem abgeschlossenen Platz reicht für sich nicht. Prüfe zusätzlich, ob eine konkrete Sorgfaltspflichtverletzung einen Anspruch nach § 823 Abs. 1 BGB begründen kann.",
    ],
    cues: [
      "Wähle die Norm nach dem betroffenen Risiko.",
      "Erörtere das offene Tatbestandsmerkmal mit Argumenten aus dem Fall.",
      "Prüfe Ausnahmen oder eine zweite Anspruchsgrundlage getrennt.",
    ],
    sources: ["bgb", "stvg"],
    law: [
      bgb(833, "§ 833 BGB", "Tierhalterhaftung und Entlastungsmöglichkeit für bestimmte Haustiere."),
    ],
  }),
];
