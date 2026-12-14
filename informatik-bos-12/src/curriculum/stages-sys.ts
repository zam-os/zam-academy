import { fmt } from "../exercises/format";
import { TRACKS, type ExerciseGenerator, type Stage } from "../model/types";
import { STAGE_ICONS } from "../ui/icons";
import { networkAnnualEnergyKwh, topologyEdgeCount } from "../lab/computing";
import {
  labDatenVisualisierung,
  labErgonomieBarrierefreiheit,
  labHardwareSystemsoftware,
  labNetzSchutzNachhaltigkeit,
  labNetzTopologien,
  labRechtDatenschutz,
  labSozialeNetze,
  labVonNeumann,
} from "../lab/labs-sys";
import { buildLesson, cases, cc, explain, numberField } from "./helpers";

const ALL_TRACKS = [...TRACKS.W, ...TRACKS.T];

// ─── Exercise Generators for Stages 5, 6, 7, 8, 11 ──────────────────────────

const exMascheKanten: ExerciseGenerator = {
  id: "netz-masche-kanten",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let n = 6;
    for (let i = 0; i < 8; i++) {
      n = level === 1 ? rng.int(4, 7) : rng.int(6, 10);
      prompt =
        level === 1
          ? `Ein Standortnetz verbindet n = ${n} Standorte als Vollmasche (jeder direkt mit jedem). Berechne die Anzahl der benötigten Direktverbindungen mit n · (n − 1) / 2.`
          : `Im Rechenzentrum sollen ${n} Kern-Switches redundant vollvermascht werden (jeder direkt mit jedem). Berechne die benötigte Anzahl an Direktkabeln für diese Vollmasche.`;
      if (prompt !== previousPrompt) break;
    }
    const ans = topologyEdgeCount("masche", n);
    return {
      prompt,
      given: [`Anzahl Knoten n = ${n}`, "Formel Vollmasche: K = n · (n − 1) / 2"],
      formulaHint: `K = ${n} · ${n - 1} / 2`,
      fields: [
        numberField("Verbindungen =", ans, "Leitungen", 0, {
          slips: [
            { value: n * (n - 1), hint: "Du hast jede Verbindung doppelt gezählt (A→B und B→A) – teile durch 2." },
            { value: n - 1, hint: "Das ist die Leitungszahl eines Baums/Sterns aus insgesamt n Knoten (ohne zusätzlichen Switch), nicht der Vollmasche." },
          ],
        }),
      ],
      steps: [
        `Jeder der ${n} Knoten verbindet sich mit den ${n - 1} anderen Knoten → ${n * (n - 1)} gerichtete Paare.`,
        `Da jede Leitung in beide Richtungen arbeitet, halbieren: ${n * (n - 1)} / 2.`,
        `Anzahl Direktverbindungen: <strong>${ans}</strong>.`,
      ],
    };
  },
};

const exNetzStrom: ExerciseGenerator = {
  id: "netz-stromverbrauch",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let watt = 20;
    let geraete = 10;
    let stunden = 10;
    let tage = 250;
    for (let i = 0; i < 8; i++) {
      watt = rng.pick([15, 20, 25]);
      geraete = rng.pick([4, 8, 10]);
      stunden = level === 1 ? 10 : rng.pick([12, 16]);
      tage = level === 1 ? 200 : 250;
      prompt =
        level === 1
          ? `Eine Schule betreibt ${geraete} Switches mit je ${watt} W an ${tage} Tagen für ${stunden} Stunden pro Tag. Berechne den Energiebedarf in kWh.`
          : `Im Rahmen einer nachhaltigen Netzplanung laufen ${geraete} Access Points (je ${watt} W) dank Zeitschaltuhr nur ${stunden} Stunden täglich an ${tage} Arbeitstagen statt im Dauerbetrieb. Wie viele kWh verbrauchen sie pro Jahr?`;
      if (prompt !== previousPrompt) break;
    }
    const kwh = networkAnnualEnergyKwh(watt, geraete, stunden, tage);
    return {
      prompt,
      given: [`Geräte: ${geraete} zu je ${watt} W`, `Betriebszeit: ${stunden} h/Tag an ${tage} Tagen`],
      formulaHint: "E (kWh) = Leistung (W) · Geräte · Stunden · Tage / 1.000",
      fields: [
        numberField("Energiebedarf =", kwh, "kWh", 1, {
          absTolerance: 0.1,
          slips: [
            { value: kwh * 1000, hint: "Das Ergebnis ist noch in Wattstunden (Wh) – teile durch 1.000 für kWh." },
          ],
        }),
      ],
      steps: [
        `Gesamtleistung: ${geraete} · ${watt} W = ${geraete * watt} W.`,
        `Gesamtstunden: ${stunden} · ${tage} = ${stunden * tage} h.`,
        `Energie in kWh: (${geraete * watt} · ${stunden * tage}) / 1.000 = <strong>${fmt(kwh, 1)} kWh</strong>.`,
      ],
    };
  },
};

const exAggregationMittel: ExerciseGenerator = {
  id: "vis-aggregation-mittel",
  make(rng, level, previousPrompt) {
    let prompt = "";
    let werte: number[] = [10, 20, 30, 40];
    let filterMax = 50;
    for (let i = 0; i < 8; i++) {
      const base = rng.int(10, 30);
      const clean = [base, base + 4, base + 8, base + 12];
      const outlier = base + 90;
      werte = level === 1 ? clean : [...clean, outlier];
      filterMax = base + 30;
      prompt =
        level === 1
          ? `Zur Datenaufbereitung aggregierst du die vier Messwerte ${clean.join(", ")} zum arithmetischen Mittelwert. Welcher Mittelwert ergibt sich?`
          : `Ein Sensordatensatz enthält die Werte ${werte.join(", ")}. Vor der Visualisierung filterst du alle Messfehler über ${filterMax} heraus. Berechne das arithmetische Mittel der bereinigten Daten.`;
      if (prompt !== previousPrompt) break;
    }
    const valid = werte.filter((x) => x <= filterMax);
    const sum = valid.reduce((a, b) => a + b, 0);
    const avg = sum / valid.length;
    return {
      prompt,
      given: [`Werte: ${werte.join(", ")}`, level === 2 ? `Filter: nur Werte ≤ ${filterMax}` : "Ohne Ausreißer"],
      formulaHint: "Mittelwert = Summe der gültigen Werte / Anzahl der gültigen Werte.",
      fields: [
        numberField("Mittelwert =", avg, "", 1, {
          slips: level === 2 ? [{ value: Math.round((werte.reduce((a, b) => a + b, 0) / werte.length) * 10) / 10, hint: "Du hast den Ausreißer nicht herausgefiltert!" }] : [],
        }),
      ],
      steps: [
        `Gültige Werte: ${valid.join(", ")} (n = ${valid.length}).`,
        `Summe: ${sum}.`,
        `Arithmetisches Mittel: ${sum} / ${valid.length} = <strong>${fmt(avg, 1)}</strong>.`,
      ],
    };
  },
};

// ─── Stages 5, 6, 7, 8, 11 Definitions ──────────────────────────────────────

export const STAGES_SYS: Stage[] = [
  {
    id: "gesellschaft",
    stageNumber: 5,
    module: "5",
    title: "Gesellschaft und Informatik",
    subtitle: "Auswirkungen auf Alltag & Politik, Rechte Dritter, Netiquette und Datenschutz",
    icon: STAGE_ICONS.gesellschaft,
    badgeTitle: "Gesellschaft & IT",
    hours: 8,
    lbByPath: { W: "4", T: "5" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("gesellschaft", "5", 1, {
        id: "inf12-ges-soziale-netze",
        tracks: ALL_TRACKS,
        lbByPath: { W: "4", T: "5" },
        lehrplan: "Inf12 LB 4 (W, IW, S, ABU, GH · optional) · LB 5 (T · optional): Gesellschaft und Informatik",
        title: "Informatik, soziale Netzwerke und Netiquette",
        subtitle: "IT-Einfluss auf Privatleben, Beruf und Politik analysieren und respektvoll kommunizieren",
        why: "Algorithmen sozialer Netzwerke prägen heute Nachrichten, Arbeitswelt und demokratische Debatten – wer ihre Wirkungsweise kennt und die Netiquette beherrscht, bewegt sich souverän im digitalen Raum.",
        conceptDiagram: {
          title: "Drei Lebensbereiche im digitalen Wandel",
          caption: "Informationstechnologie eröffnet überall Chancen, verlangt aber bewussten Umgang mit Risiken.",
          layout: "hub",
          parts: [
            {
              id: "privat",
              shortLabel: "Privates Umfeld",
              title: "Alltag & soziale Netzwerke",
              summary: "Sofortige weltweite Vernetzung und Wissenszugang stehen Datenspur, algorithmischer Aufmerksamkeitssteuerung und Cybermobbing gegenüber.",
              example: "Empfehlungsfeeds halten Nutzer möglichst lange in der App.",
            },
            {
              id: "beruf",
              shortLabel: "Arbeitsplatz",
              title: "Wandel von Beruf & Zusammenarbeit",
              summary: "Digitale Werkzeuge beschleunigen Abläufe und ermöglichen ortsunabhängiges Arbeiten, erfordern aber lebenslanges Lernen und klare Grenzen zur Erreichbarkeit.",
              example: "Cloud-Kollaboration, Automatisierung und ERP-Systeme im Betrieb.",
            },
            {
              id: "politik",
              shortLabel: "Politik & Gesellschaft",
              title: "Öffentlichkeit & demokratische Debatte",
              summary: "Soziale Medien senken Hürden für politische Teilhabe, begünstigen aber bei unkritischer Nutzung Echokammern, Polarisierung und Desinformation.",
              example: "Quellenprüfung schützt vor gezielten Falschmeldungen (Fake News).",
            },
          ],
        },
        html: explain(
          [
            "Die <strong>Informatik</strong> durchdringt heute nahezu alle Lebensbereiche: Im <em>privaten Umfeld</em> erleichtern Messenger, Navigation und Lernplattformen den Alltag; am <em>künftigen Arbeitsplatz</em> verändern Automatisierung, digitale Kommunikation und datengestützte Entscheidungen die Berufsbilder; in <em>Politik und Gesellschaft</em> prägen <strong>soziale Netzwerke</strong> maßgeblich, welche Themen Sichtbarkeit erhalten.",
            "Weil viele Plattformen auf maximale Verweildauer optimieren, bevorzugen Empfehlungsalgorithmen oft emotionale oder zugespitzte Beiträge. Das kann <em>Filterblasen</em>, Polarisierung und die schnelle Verbreitung von Desinformation fördern – gleichzeitig ermöglichen soziale Netzwerke aber auch schnelle Information, Vernetzung und bürgerschaftliches Engagement.",
            "Für den respektvollen Austausch im digitalen Raum hilft eine verbindliche <strong>Netiquette</strong>: Da Mimik, Gestik und Tonfall fehlen, gelten klare Regeln – adressatengerechte Anrede (z. B. geschäftliche E-Mail vs. Klassenchat), aussagekräftiger Betreff, Sachlichkeit statt persönlicher Angriffe, kein dauerhaftes Großschreiben (wirkt wie Schreien) und sorgfältiges Prüfen vor dem Absenden.",
          ],
          "Eine E-Mail an einen Praktikumsbetrieb braucht einen klaren Betreff (<code>Bewerbung Praktikum IT – Name</code>), formelle Anrede, kurze sachliche Absätze und Grußformel – anders als eine kurze Absprache im Lerngruppenchat.",
          "IT beeinflusst Privatleben, Beruf und Politik mit Chancen und Risiken. Adressatengerechte Kommunikation und Netiquette sichern einen respektvollen Austausch im digitalen Raum.",
        ),
        rule: "Soziale Netzwerke beeinflussen Alltag, Beruf und Politik ambivalent (Chancen vs. Risiken); Netiquette wahrt Sachlichkeit, Respekt und Adressatenbezug.",
        terms: [
          ["Netiquette", "Verhaltensregeln für digitale Kommunikation", "adressatengerecht, sachlich, respektvoll, ohne ALL-CAPS"],
          ["Filterblase / Echokammer", "Algorithmische Vorselektion ähnlicher Inhalte", "kann Vielfalt der Meinungen einschränken"],
          ["Adressatengerecht", "Tonfall und Form an Empfänger anpassen", "z. B. formelle E-Mail an Betrieb vs. informeller Chat"],
        ],
        quiz: [
          "Warum ist eine bewusste Netiquette bei schriftlicher Online-Kommunikation besonders wichtig?",
          "Weil Mimik, Gestik und Tonfall fehlen und kurze Nachrichten leicht missverstanden oder verletzend aufgenommen werden",
          "Weil E-Mail-Server sonst Nachrichten mit mehr als 50 Zeichen ablehnen",
          "Weil Netiquette ein gesetzliches Verschlüsselungsprotokoll ist",
          "Ohne nonverbale Signale entscheidet eine klare, sachliche und respektvolle Formulierung darüber, ob Kommunikation gelingt.",
        ],
        lab: labSozialeNetze,
        exercises: [
          cases(
            "gesellschaft-analyse",
            [
              cc("Warum verbreiten sich stark empörende oder zugespitzte politische Beiträge in sozialen Netzwerken oft schneller als nüchterne Fakten?", "Weil Empfehlungsalgorithmen starke Reaktionen (Klicks, Kommentare, Teilen) mit zusätzlicher Reichweite belohnen", ["Weil soziale Netzwerke sachliche Beiträge technisch blockieren", "Weil kurze Beiträge weniger Strom verbrauchen"], "Hohes Engagement steigert Verweildauer und Werbeeinnahmen – dadurch gewinnen emotionale Inhalte an Sichtbarkeit.", "Wonach optimieren werbefinanzierte Plattformen ihre Feeds?"),
              cc("Was kennzeichnet eine gelungene Netiquette in einer sachlichen Diskussion in einem Kursforum?", "Argumente auf die Sache beziehen, Gegenüber respektvoll ansprechen und Kritik konstruktiv begründen", ["Durchgehende Großbuchstaben und ironische Beleidigungen nutzen", "Beiträge anderer ohne Begründung als ‚Blödsinn‘ abtun"], "Sachlichkeit und Respekt halten den Austausch auch bei unterschiedlichen Meinungen produktiv.", "Wie bleibt Kritik im digitalen Raum konstruktiv?"),
            ],
            [
              cc("Ein Unternehmen führt digitale Projekttools und mobile Erreichbarkeit ein. Welche differenzierte Bewertung trifft am besten zu?", "Sie steigern Flexibilität und Transparenz, erfordern aber klare Regeln gegen ständige Erreichbarkeit und Leistungsüberwachung", ["Sie haben ausschließlich Vorteile ohne jedes Risiko", "Sie sollten grundsätzlich verboten werden, da Papier immer schneller ist"], "Eine tragfähige Bewertung stellt Chancen und Risiken ausgewogen gegenüber und leitet Schutzregeln ab.", "Betrachte sowohl Nutzen als auch mögliche Belastungen am Arbeitsplatz."),
              cc("Du entdeckst in deinem Feed eine schockierende politische Meldung kurz vor einer Wahl. Welche Reaktion zeigt digitale Urteilskraft?", "Vor dem Teilen Originalquelle prüfen, mit unabhängigen Medien abgleichen und Entstehungskontext hinterfragen", ["Sofort an alle Kontakte weiterleiten, damit sie schnell gewarnt sind", "Den Beitrag automatisch glauben, weil er viele Likes hat"], "Hohe Reichweite und viele Likes sind kein Wahrheitsbeweis; Quellenprüfung stoppt Desinformation.", "Wie erkennst und stoppst du Desinformation?"),
            ],
          ),
          cases(
            "netiquette-transfer",
            [
              cc("Welche E-Mail-Gestaltung passt für eine Rückfrage an eine Lehrkraft oder Ausbilderin?", "Aussagekräftiger Betreff, höfliche Anrede, präzise Frage und vollständiger Name in der Grußformel", ["Leerer Betreff und Text ‚Hey, wann ist nochmal Abgabe??‘", "Die komplette Frage in den Betreff schreiben und das Textfeld leer lassen"], "Adressatengerechte E-Mails sparen Rückfragen und zeigen Respekt.", "Was gehört zu einer professionellen E-Mail?"),
              cc("Warum solltest du in Gruppenchats private Fotos oder Daten von Mitschülerinnen nicht einfach weiterleiten?", "Weil das sowohl gegen die Netiquette als auch gegen Persönlichkeitsrechte verstößt", ["Weil Messenger nur Text übertragen dürfen", "Weil sonst der Akku doppelt so schnell leer wird"], "Respektvoller Umgang schützt auch die Privatsphäre Dritter.", "Welche Rechte anderer sind beim Weiterleiten berührt?"),
            ],
            [
              cc("Im Projektchat entsteht ein Missverständnis und der Ton wird gereizt. Welche Handlung deeskaliert am wirksamsten?", "Sachlich nachfragen, Missverständnisse klären und das Thema bei Bedarf kurz mündlich oder per Videocall besprechen", ["Mit noch schärferen Vorwürfen antworten, um Recht zu behalten", "Kommentarlos den Chat verlassen und die Arbeit einstellen"], "Ein kurzer Wechsel in ein direktes Gespräch bringt Mimik und Tonfall zurück und löst Konflikte rasch.", "Wie durchbricht man Eskalation im Textchat?"),
              cc("Eine Schülerin möchte ihre Präsentation für ein öffentliches Schulportal hochladen. Welche gesellschaftliche Verantwortung gehört dazu?", "Fakten sorgfältig belegen, respektvolle Sprache wählen und Rechte Dritter an Texten und Bildern beachten", ["Möglichst reißerische Behauptungen ohne Quellenangabe nutzen", "Klarnamen und Handynummern der gesamten Klasse auf der Titelfolie nennen"], "Öffentliche digitale Dokumente bleiben dauerhaft auffindbar und verlangen Sorgfalt sowie Rücksicht auf Dritte.", "Was gilt, sobald ein Dokument öffentlich im Netz steht?"),
            ],
          ),
        ],
      }),
      buildLesson("gesellschaft", "5", 2, {
        id: "inf12-ges-recht-datenschutz",
        tracks: ALL_TRACKS,
        lbByPath: { W: "4", T: "5" },
        lehrplan: "Inf12 LB 4 (W, IW, S, ABU, GH · optional) · LB 5 (T · optional): Gesellschaft und Informatik",
        title: "Urheberrecht, Persönlichkeitsrecht und Verschlüsselung",
        subtitle: "Rechte Dritter (UrhG, CC, Bildrecht) einhalten und private Daten wirksam schützen",
        why: "Schon ein unbedacht kopiertes Foto in einem Referat oder ein unverschlüsseltes Passwort im offenen WLAN kann rechtliche Folgen oder Identitätsdiebstahl auslösen.",
        conceptDiagram: {
          title: "Drei Schutzpfeiler im digitalen Raum",
          caption: "Fremde Werke achten, Persönlichkeitsrechte wahren und eigene Daten verschlüsseln.",
          layout: "balance",
          parts: [
            {
              id: "urhg",
              shortLabel: "Urheberrecht & CC",
              title: "Deutsches Urheberrecht & Creative Commons",
              summary: "Werke (Texte, Fotos, Code, Musik) sind automatisch ab Erstellung geschützt. Creative-Commons-Lizenzen (z. B. CC BY-SA) erlauben Nutzung unter klaren Bedingungen.",
              example: "CC BY = Namensnennung; SA = Weitergabe unter gleicher Lizenz; NC = nicht kommerziell.",
            },
            {
              id: "bild",
              shortLabel: "Persönlichkeitsrecht",
              title: "Recht am eigenen Bild",
              summary: "Jeder Mensch entscheidet selbst, ob Aufnahmen von ihm veröffentlicht werden dürfen (Einwilligung erforderlich; enge gesetzliche Ausnahmen).",
              example: "Kein Gruppenfoto ohne Einwilligung der Abgebildeten ins Netz stellen.",
            },
            {
              id: "crypto",
              shortLabel: "Datenschutz & Krypto",
              title: "Verschlüsselung & Datensparsamkeit",
              summary: "Starke Passwörter, 2FA, HTTPS/TLS (Transportverschlüsselung) und Ende-zu-Ende-Verschlüsselung (E2EE) schützen private Daten vor Unbefugten.",
              example: "HTTPS verschlüsselt den Weg zum Server; E2EE schützt Inhalte sogar vor dem Anbieter.",
            },
          ],
        },
        html: explain(
          [
            "Beim Erstellen eigener Dokumente, Webseiten oder Präsentationen musst du die <strong>Rechte Dritter</strong> beachten: Nach dem <strong>deutschen Urheberrecht (UrhG)</strong> sind geistige Schöpfungen wie Texte, Fotos, Grafiken, Musik und Programme automatisch geschützt – auch ohne Copyright-Symbol. Fremde Werke darfst du nur mit Erlaubnis, im Rahmen enger gesetzlicher Schranken (z. B. wissenschaftlich begründetes Zitat mit Quellenangabe) oder unter freien Lizenzen wie <strong>Creative Commons (CC)</strong> nutzen.",
            "Bei Creative-Commons-Lizenzen bestimmen Kürzel die Bedingungen: <code>BY</code> (Namensnennung des Urhebers), <code>SA</code> (Weitergabe unter derselben Lizenz), <code>NC</code> (nicht kommerziell) und <code>ND</code> (keine Bearbeitung). Zusätzlich schützt das <strong>Persönlichkeitsrecht</strong> – insbesondere das <strong>Recht am eigenen Bild</strong> (§ 22 KunstUrhG): Personenfotos dürfen grundsätzlich nur mit Einwilligung der abgebildeten Personen verbreitet werden.",
            "Zum <strong>Schutz deiner privaten Daten</strong> kombinierst du Datensparsamkeit, starke individuelle Passwörter mit Zwei-Faktor-Authentifizierung und <strong>Verschlüsselung im Internet</strong>: <em>HTTPS/TLS</em> verschlüsselt den Transportweg zwischen Browser und Server (Schutz im öffentlichen WLAN), während <em>Ende-zu-Ende-Verschlüsselung (E2EE)</em> Nachrichten so schützt, dass nur Sender und Empfänger sie lesen können – nicht einmal der Dienstbetreiber.",
          ],
          "Du findest eine Grafik unter <code>CC BY-SA 4.0</code> von ‚M. Beispiel‘. Du darfst sie in deiner Präsentation verwenden und anpassen, wenn du Urheber, Titel, Lizenz und Link angibst (<code>BY</code>) und deine bearbeitete Grafik wieder unter <code>CC BY-SA</code> teilst (<code>SA</code>).",
          "Urheberrecht gilt automatisch; CC-Lizenzen verlangen genaue Einhaltung ihrer Module (BY, SA, NC, ND); Personenfotos brauchen Einwilligung; TLS schützt den Transportweg, E2EE schützt bis zum Empfänger.",
        ),
        rule: "Urheberrecht gilt automatisch; CC-Bedingungen einhalten; Recht am eigenen Bild braucht Einwilligung; HTTPS/TLS sichert den Transport, E2EE sichert Ende-zu-Ende.",
        terms: [
          ["Creative Commons", "BY (Name), SA (gleich teilen), NC (nicht komm.), ND (unverändert)", "standardisierte freie Nutzungs-Lizenzen"],
          ["Recht am eigenen Bild", "Veröffentlichung von Personenfotos nur mit Einwilligung", "Teil des allgemeinen Persönlichkeitsrechts"],
          ["TLS vs. E2EE", "Transport- vs. Ende-zu-Ende-Verschlüsselung", "bei E2EE kann auch der Anbieter nicht mitlesen"],
        ],
        quiz: [
          "Was bedeutet das Modul „BY“ in einer Creative-Commons-Lizenz wie CC BY-SA?",
          "Der Name des Urhebers (sowie Lizenzhinweis) muss angegeben werden",
          "Das Werk darf nur in Bayern genutzt werden",
          "Das Werk darf nicht verändert werden",
          "BY steht für ‚Attribution‘ (Namensnennung); ‚keine Bearbeitung‘ wäre ND (NoDerivatives).",
        ],
        lab: labRechtDatenschutz,
        exercises: [
          cases(
            "recht-faelle",
            [
              cc("Du lädst ein Foto aus einer Bildersuche ohne Lizenzangabe herunter und bindest es in eine öffentliche Projekt-Website ein. Ist das zulässig?", "Nein – das Urheberrecht greift automatisch auch ohne ©-Vermerk; ohne Erlaubnis liegt eine Rechtsverletzung vor", ["Ja, denn alles im öffentlichen Internet ist automatisch gemeinfrei", "Ja, solange man das Bild um 10 % verkleinert"], "Die bloße Auffindbarkeit im Netz hebt das Urheberrecht nicht auf.", "Gilt das Urheberrecht nur mit einem ©-Symbol?"),
              cc("Ein Bild steht unter der Lizenz CC BY-ND. Was darfst du damit NICHT tun?", "Das Bild bearbeiten (z. B. zuschneiden oder übermalen) und in bearbeiteter Form weiterverbreiten", ["Den Namen des Urhebers angeben", "Das unveränderte Bild unter Namensnennung nutzen"], "ND (NoDerivatives) untersagt die Weitergabe von Bearbeitungen.", "Wofür steht das Kürzel ND?"),
            ],
            [
              cc("Nach einem Schulausflug will ein Schüler ein Gruppenfoto mit 15 klar erkennbaren Mitschülerinnen auf seinem öffentlichen Social-Media-Profil posten. Zwei Personen sind nicht einverstanden. Was gilt?", "Das Foto darf nicht veröffentlicht werden, da das Recht am eigenen Bild die Einwilligung der abgebildeten Personen verlangt", ["Es darf gepostet werden, weil die Mehrheit zugestimmt hat", "Es darf gepostet werden, weil der Schüler selbst fotografiert hat"], "Das Urheberrecht des Fotografen bricht nicht das Persönlichkeitsrecht der Abgebildeten – beide Rechte gelten nebeneinander.", "Welches Recht hat jede erkennbar abgebildete Person?"),
              cc("Worin liegt der Sicherheitsunterschied zwischen einer normalen HTTPS-Verbindung zu einem Cloud-Anbieter und echter Ende-zu-Ende-Verschlüsselung?", "Bei reinem HTTPS kann der Cloud-Server die Daten im Klartext verarbeiten; bei E2EE liegen die Schlüssel nur auf den Endgeräten von Sender und Empfänger", ["HTTPS verschlüsselt gar nichts, E2EE verschlüsselt nur Dateinamen", "Beide Verfahren sind technisch identisch"], "HTTPS schützt gegen Mitlauschen unterwegs, E2EE schützt zusätzlich vor Zugriff auf dem Server.", "Wer besitzt jeweils den Schlüssel zum Entschlüsseln?"),
            ],
          ),
          cases(
            "datenschutz-schutz",
            [
              cc("Du meldest dich in einem öffentlichen Café-WLAN bei einem Online-Dienst an. Woran erkennst du eine transportverschlüsselte Verbindung im Browser?", "An https:// und einem gültigen TLS-Zertifikat für die richtige Domain", ["An der Farbe des Website-Logos", "Daran, dass die URL mit http:// beginnt"], "HTTPS nutzt TLS zur Verschlüsselung und Authentifizierung des Zielservers.", "Welches Protokoll sichert Webverbindungen?"),
              cc("Welche Kombination schützt dein Online-Konto am zuverlässigsten gegen unbefugten Zugriff?", "Ein einzigartiges, langes Passwort (z. B. aus Passwortmanager) plus Zwei-Faktor-Authentifizierung (2FA)", ["Dasselbe kurze Passwort für alle Konten, damit man es nicht vergisst", "Geburtsdatum und Vorname als Passwort"], "Einzigartige Passwörter verhindern Folgeangriffe nach Datenlecks, 2FA blockiert Missbrauch selbst bei gestohlenem Passwort.", "Was schützt selbst dann, wenn ein Passwort irgendwo geleakt wird?"),
            ],
            [
              cc("Eine App fordert für eine einfache Taschenlampen-Funktion Zugriff auf Kontakte, Standort und Mikrofon. Welches Datenschutzprinzip ist verletzt?", "Datenminimierung / Zweckbindung – Berechtigungen verweigern oder datensparsame Alternative wählen", ["Das Recht auf freie Namensnennung (CC BY)", "Die 2. Normalform"], "Nur wirklich für den Zweck nötige Daten sollten freigegeben werden.", "Braucht eine Taschenlampe deine Kontakte?"),
              cc("Warum reicht eine symmetrische Verschlüsselung allein für den sicheren Erstkontakt zweier Fremder im Internet nicht aus?", "Weil der gemeinsame geheime Schlüssel zunächst sicher über das unsichere Netz ausgetauscht werden muss (dafür nutzt TLS asymmetrische Verfahren)", ["Weil symmetrische Verschlüsselung nur Zahlen verschlüsseln kann", "Weil symmetrische Verfahren langsamer als asymmetrische sind"], "Deshalb kombiniert das Internet asymmetrischen Schlüsselaustausch mit schneller symmetrischer Datenverschlüsselung (Hybridverfahren).", "Wie gelangt ein geheimer Schlüssel sicher zum Gegenüber?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "technik",
    stageNumber: 6,
    module: "6",
    title: "Technische Grundlagen",
    subtitle: "Geschichte der Computertechnik, Rechnerarchitektur, Hardware und Systemsoftware",
    icon: STAGE_ICONS.technik,
    badgeTitle: "Technik & Hardware",
    hours: 8,
    lbByPath: { W: "5", T: "6" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("technik", "6", 1, {
        id: "inf12-tech-geschichte-architektur",
        tracks: ALL_TRACKS,
        lbByPath: { W: "5", T: "6" },
        lehrplan: "Inf12 LB 5 (W, IW, S, ABU, GH · optional) · LB 6 (T · optional): Technische Grundlagen",
        title: "Entwicklung der Computertechnik und Rechnerarchitektur",
        subtitle: "Von Z3 und Transistor zur Von-Neumann-Architektur und künftigen Trends",
        why: "Wer versteht, wie Steuerwerk, Rechenwerk, Speicher und Busse zusammenarbeiten, kann aktuelle Entwicklungen wie Mehrkernprozessoren, KI-Beschleuniger oder Energieeffizienz fundiert einordnen.",
        conceptDiagram: {
          title: "Die Von-Neumann-Architektur",
          caption: "Programme und Daten teilen sich denselben Hauptspeicher und dasselbe Bussystem.",
          layout: "hub",
          parts: [
            {
              id: "cpu",
              shortLabel: "Steuer- & Rechenwerk",
              title: "CPU: Steuerwerk (CU) & Rechenwerk (ALU)",
              summary: "Das Steuerwerk holt und decodiert Befehle (Fetch/Decode); das Rechenwerk führt arithmetische und logische Operationen aus (Execute).",
              example: "ADD R1, R2 addiert zwei Registerwerte in der ALU.",
            },
            {
              id: "speicher",
              shortLabel: "Hauptspeicher (RAM)",
              title: "Gemeinsamer Speicher für Code & Daten",
              summary: "Sowohl das laufende Programm als auch seine Daten liegen binär codiert im adressierbaren Hauptspeicher (Stored-Program-Konzept).",
              example: "Dadurch kann derselbe Computer ohne Umverkabelung beliebige Programme ausführen.",
            },
            {
              id: "bus",
              shortLabel: "Bussystem & E/A",
              title: "Daten-, Adress- und Steuerbus",
              summary: "Leiten Adressen, Befehle und Daten zwischen CPU, Speicher und Ein-/Ausgabewerk weiter; die gemeinsame Leitung bildet den Von-Neumann-Flaschenhals.",
              example: "Caches in modernen CPUs mildern diesen Engpass deutlich.",
            },
          ],
        },
        html: explain(
          [
            "Die <strong>Entwicklungsgeschichte der Computertechnik</strong> zeigt eine rasante Miniaturisierung und Leistungssteigerung: Von elektromechanischen Relais (Konrad Zuses <em>Z3</em>, 1941) und Elektronenröhren (<em>ENIAC</em>) über den <strong>Transistor</strong> und integrierte Schaltkreise (ICs) bis zum <strong>Mikroprozessor</strong> (ab 1971), Personal Computern, Smartphones und vernetzten Rechenzentren. Heute prägen Mehrkernprozessoren, spezialisierte KI-Chips und Energieeffizienz die Perspektiven.",
            "Die klassische <strong>Von-Neumann-Architektur</strong> (1945) prägt bis heute fast alle Universalrechner. Sie besteht aus fünf Funktionseinheiten: <strong>Steuerwerk (CU)</strong>, <strong>Rechenwerk (ALU)</strong>, <strong>Hauptspeicher</strong>, <strong>Ein-/Ausgabewerk</strong> und dem verbindenden <strong>Bussystem</strong> (Adress-, Daten- und Steuerbus).",
            "Ihr Schlüsselprinzip ist das <em>Speicherprogrammierungsprinzip</em>: Befehle und Daten liegen gemeinsam im selben Hauptspeicher. Im <strong>Befehlszyklus</strong> (<em>Fetch → Decode → Execute → Store</em>) holt das Steuerwerk Befehl für Befehl über den Bus. Weil sich Befehle und Daten denselben Bus teilen, entsteht der sogenannte <em>Von-Neumann-Flaschenhals</em> – moderne CPUs federn ihn durch schnelle Pufferspeicher (Caches) und Mehrkern-Architekturen ab.",
          ],
          "Im Befehlszyklus liest das Steuerwerk den Befehl an der Adresse des Befehlszählers (Fetch), entschlüsselt den Operationscode <code>ADD</code> (Decode), lässt die ALU die Addition ausführen (Execute) und schreibt das Ergebnis zurück (Store).",
          "Die Von-Neumann-Architektur vereint Steuerwerk, Rechenwerk, gemeinsamen Hauptspeicher für Code und Daten, E/A-Werk und Bussystem. Sie bildet das Fundament moderner Universalrechner.",
        ),
        rule: "Von-Neumann-Prinzip: Steuerwerk + Rechenwerk + gemeinsamer Speicher (Code & Daten) + E/A + Bus; Befehlszyklus: Fetch → Decode → Execute → Store.",
        terms: [
          ["Steuerwerk & Rechenwerk", "CU steuert Ablauf, ALU rechnet & vergleicht", "bilden zusammen den Kern der CPU"],
          ["Bussystem", "Adress-, Daten- und Steuerbus", "verbindet CPU, Hauptspeicher und E/A"],
          ["Von-Neumann-Flaschenhals", "Gemeinsamer Bus für Befehle und Daten", "durch CPU-Caches und Parallelisierung gemildert"],
        ],
        quiz: [
          "Was ist das entscheidende Merkmal des Speicherprogrammierungsprinzips der Von-Neumann-Architektur?",
          "Sowohl Programmbefehle als auch zu verarbeitende Daten liegen gemeinsam im selben Hauptspeicher",
          "Für jedes neue Programm muss der Computer physisch neu verkabelt werden",
          "Die CPU arbeitet völlig ohne Hauptspeicher",
          "Durch die gemeinsame Speicherung von Code und Daten kann ein Von-Neumann-Rechner beliebige Programme laden und ausführen.",
        ],
        lab: labVonNeumann,
        exercises: [
          cases(
            "architektur-zuordnen",
            [
              cc("Welches Werk innerhalb der CPU führt die eigentliche Addition zweier Zahlen und logische Vergleiche aus?", "Rechenwerk (ALU – Arithmetic Logic Unit)", ["Ein-/Ausgabewerk", "Adressbus"], "Die ALU übernimmt alle arithmetischen und logischen Operationen.", "Welcher CPU-Teil steht für ‚Arithmetic Logic‘?"),
              cc("Welche Rolle übernimmt der Befehlszähler (Program Counter) im Steuerwerk?", "Er speichert die Speicheradresse des als Nächstes auszuführenden Befehls", ["Er zählt, wie oft der Computer seit dem Kauf eingeschaltet wurde", "Er misst die Temperatur des Netzteils"], "Der Befehlszähler zeigt immer auf die nächste Anweisung im Hauptspeicher.", "Woher weiß das Steuerwerk, welchen Befehl es als Nächstes holen muss?"),
            ],
            [
              cc("Warum sind moderne Prozessoren trotz stagnierender Einzeltaktraten (ca. 3–5 GHz) um ein Vielfaches schneller als Prozessoren vor 20 Jahren?", "Durch mehrere Rechenkerne (Parallelisierung), größere schnelle Caches gegen den Bus-Engpass und spezialisierte Recheneinheiten", ["Weil sie wieder auf Elektronenröhren umgestellt haben", "Weil sie keinen Hauptspeicher mehr verwenden"], "Physikalische Grenzen bei Abwärme und Takt führten zu Parallelität und Hierarchien aus Caches.", "Wie umgehen moderne CPUs Taktgrenzen und den Von-Neumann-Flaschenhals?"),
              cc("Warum löste der Übergang von Röhren zu Transistoren und integrierten Schaltkreisen (ICs) eine gesellschaftliche Revolution aus?", "Computer wurden drastisch kleiner, zuverlässiger, stromsparender und bezahlbar für Büros und Haushalte", ["Weil Transistoren ausschließlich Textverarbeitung erlaubten", "Weil damit das EVA-Prinzip abgeschafft wurde"], "Miniaturisierung und Kostensenkung machten Computer vom Großforschungsgerät zum Alltags- und Arbeitsmittel.", "Welche praktischen Eigenschaften verbesserten sich durch Transistoren und ICs?"),
            ],
          ),
          cases(
            "befehlszyklus-faelle",
            [
              cc("In welcher Reihenfolge läuft ein einzelner Maschinenbefehl in der Von-Neumann-Architektur ab?", "Fetch (Holen) → Decode (Entschlüsseln) → Execute (Ausführen) → Store (Zurückschreiben)", ["Store → Execute → Fetch → Decode", "Decode → Store → Fetch → Execute"], "Erst muss ein Befehl aus dem Speicher geholt und verstanden werden, bevor die ALU ihn ausführen kann.", "Was muss passieren, bevor die ALU rechnen kann?"),
              cc("Über welche drei Busarten kommuniziert die CPU mit dem Hauptspeicher?", "Adressbus (wo?), Datenbus (was?) und Steuerbus (lesen/schreiben?)", ["USB-Bus, HDMI-Bus und Audio-Bus", "Nur ein einzelner Strombus"], "Adress-, Daten- und Steuerleitungen koordinieren jeden Speicherzugriff.", "Welche drei Informationen sind für einen Speicherzugriff nötig?"),
            ],
            [
              cc("Warum verwendet man in manchen eingebetteten Mikrocontrollern statt Von-Neumann die Harvard-Architektur (getrennte Speicher und Busse für Code und Daten)?", "Um Befehle und Daten gleichzeitig über getrennte Busse zu laden und den Von-Neumann-Flaschenhals zu umgehen", ["Weil Harvard-Rechner ohne Strom auskommen", "Weil dort keine Programme gespeichert werden können"], "Getrennte Busse erlauben parallelen Befehls- und Datenzugriff, ideal für feste Steuerungsaufgaben.", "Welchen Engpass vermeidet die Trennung von Befehls- und Datenbus?"),
              cc("Welche Zukunftsfrage ergibt sich direkt aus dem rasanten Wachstum von Rechenzentren und KI-Hardware?", "Hoher Energie- und Ressourcenbedarf erfordert effizientere Architekturen, langlebige Hardware und nachhaltigen Betrieb", ["Es werden künftig keine Betriebssysteme mehr benötigt", "Daten müssen künftig nicht mehr binär codiert werden"], "Technologischer Fortschritt muss stets auch ökologisch und wirtschaftlich bewertet werden.", "Welcher Engpass wächst mit immer leistungsfähigeren Rechenzentren?"),
            ],
          ),
        ],
      }),
      buildLesson("technik", "6", 2, {
        id: "inf12-tech-hardware-systemsoftware",
        tracks: ALL_TRACKS,
        lbByPath: { W: "5", T: "6" },
        lehrplan: "Inf12 LB 5 (W, IW, S, ABU, GH · optional) · LB 6 (T · optional): Technische Grundlagen",
        title: "Hardwarekomponenten, EVA-Prinzip und Systemsoftware",
        subtitle: "Zusammenspiel von Mainboard, CPU, RAM, SSD sowie BIOS/UEFI, Betriebssystem und Treibern",
        why: "Wer die Aufgaben jeder PC-Komponente und der Systemsoftware kennt, kann Rechner sicher zusammenbauen, ein Betriebssystem installieren und typische Start- oder Gerätefehler gezielt diagnostizieren.",
        conceptDiagram: {
          title: "Schichten im Rechnersystem",
          caption: "Hardware, Firmware, Betriebssystem und Treiber bauen nahtlos aufeinander auf.",
          layout: "layers",
          parts: [
            {
              id: "hw",
              shortLabel: "Hardwarekomponenten",
              title: "Physische Bauteile (EVA-Prinzip)",
              summary: "Mainboard, Netzteil, CPU, flüchtiger Arbeitsspeicher (RAM), dauerhafte SSD/HDD sowie Eingabe- und Ausgabegeräte.",
              example: "Ohne RAM verliert der PC seinen schnellen Arbeitsspeicher und startet nicht.",
            },
            {
              id: "firmware",
              shortLabel: "BIOS / UEFI",
              title: "Systemnahe Firmware auf dem Mainboard",
              summary: "Initialisiert nach dem Einschalten die Hardware, führt den Selbsttest (POST) durch und startet den Bootloader des Betriebssystems.",
              example: "Startreihenfolge (USB-Installationsstick vs. SSD) wird im UEFI eingestellt.",
            },
            {
              id: "os",
              shortLabel: "Betriebssystem & Treiber",
              title: "Verwaltung & Geräteübersetzung",
              summary: "Das Betriebssystem verwaltet CPU, RAM, Dateien und Rechte; Treibersoftware übersetzt allgemeine OS-Aufrufe für konkrete Hardwaremodelle.",
              example: "Ohne passenden Grafik- oder Druckertreiber fehlt volle Gerätefunktion.",
            },
          ],
        },
        html: explain(
          [
            "Jedes Rechnersystem arbeitet nach dem <strong>EVA-Prinzip</strong>: <em>Eingabe</em> (Tastatur, Maus, Scanner, Sensor) → <em>Verarbeitung</em> (CPU + Arbeitsspeicher) → <em>Ausgabe</em> (Monitor, Drucker, Lautsprecher). Zentrales Verbindungsstück im Gehäuse ist das <strong>Mainboard</strong> (Hauptplatine): Es verbindet Prozessor (CPU mit Kühler), <strong>RAM</strong> (schneller, aber flüchtiger Arbeitsspeicher), <strong>SSD/HDD</strong> (dauerhafter Massenspeicher), Netzteil, Grafikkarte und Schnittstellen.",
            "Damit aus bloßer Hardware ein nutzbarer Computer wird, greift die <strong>Systemsoftware</strong> in drei Stufen ein: Direkt nach dem Einschalten läuft die Firmware <strong>BIOS bzw. UEFI</strong> vom Mainboard-Chip, prüft die Grundhardware (POST – Power-On Self-Test) und übergibt an das <strong>Betriebssystem</strong> (z. B. Linux oder Windows). Das Betriebssystem verwaltet laufende Prozesse, Arbeitsspeicher, Dateisystem und Benutzerkonten.",
            "<strong>Treibersoftware</strong> bildet die Brücke zwischen Betriebssystem und spezifischer Hardware (z. B. Grafikkarte, Netzwerkkarte, Drucker): So müssen Anwendungsprogramme nicht wissen, welches konkrete Druckermodell angeschlossen ist. Beim praktischen PC-Aufbau im Unterricht sind Schutz vor elektrostatischer Entladung (ESD), richtige Steckplätze und das sichere Einrichten des Betriebssystems entscheidend.",
          ],
          "Du baust einen PC zusammen und drückst den Einschaltknopf: Zuerst liefert das Netzteil Strom → UEFI meldet sich mit POST → du wählst den USB-Stick als Startmedium → installierst das Betriebssystem auf der SSD → anschließend bindet das Betriebssystem passende Treiber für Netzwerk und Grafik ein.",
          "Mainboard, CPU, flüchtiger RAM und dauerhafte SSD bilden die Hardwarebasis; BIOS/UEFI startet das System, das Betriebssystem verwaltet Ressourcen, und Treiber steuern einzelne Geräte.",
        ),
        rule: "Hardware (EVA: CPU, RAM flüchtig, SSD dauerhaft) ← BIOS/UEFI (POST & Boot) ← Betriebssystem (Ressourcen) ← Treibersoftware (Gerätebrücke).",
        terms: [
          ["RAM vs. SSD", "Flüchtiger Arbeitsspeicher vs. dauerhafter Massenspeicher", "RAM verliert Daten beim Abschalten, SSD behält sie"],
          ["BIOS / UEFI", "Firmware auf dem Mainboard", "prüft Hardware (POST) und startet das Betriebssystem"],
          ["Treibersoftware", "Übersetzer zwischen Betriebssystem und Hardware", "ermöglicht einheitliche Nutzung verschiedener Geräte"],
        ],
        quiz: [
          "Was passiert mit ungespeicherten Daten im Arbeitsspeicher (RAM), wenn der Strom plötzlich ausfällt?",
          "Sie gehen verloren, weil der RAM ein flüchtiger Speicher ist",
          "Sie bleiben dauerhaft im RAM erhalten, da RAM ein Massenspeicher ist",
          "Sie werden vom BIOS automatisch ausgedruckt",
          "RAM (Random Access Memory) benötigt dauerhaft Strom; erst das Speichern auf einer SSD oder Festplatte sichert Daten dauerhaft.",
        ],
        lab: labHardwareSystemsoftware,
        exercises: [
          cases(
            "hardware-system-faelle",
            [
              cc("Beim Einschalten eines neu zusammengebauten PCs piept das Mainboard beim POST und der Bildschirm bleibt schwarz; ein RAM-Modul war nicht vollständig eingerastet. Welche Software hat diesen Hardwarefehler erkannt?", "BIOS / UEFI", ["Ein Textverarbeitungsprogramm", "Der Druckertreiber"], "BIOS/UEFI führt unmittelbar nach dem Einschalten den Hardware-Selbsttest (POST) aus – noch bevor ein Betriebssystem lädt.", "Welche Software läuft als Allererstes nach dem Einschalten?"),
              cc("Nach der Neuinstallation eines Betriebssystems funktioniert der Monitor nur in grober Auflösung und der neue Netzwerkdrucker wird nicht erkannt. Was fehlt typischerweise?", "Die passenden Gerätetreiber (Treibersoftware)", ["Ein größeres Netzteil", "Eine zweite CPU"], "Treiber übersetzen allgemeine Betriebssystembefehle in gerätespezifische Steuerbefehle.", "Welche Schicht vermittelt zwischen Betriebssystem und konkreter Hardware?"),
            ],
            [
              cc("Ein PC startet extrem langsam, Programme laden zäh, und eine alte mechanische Festplatte (HDD) ist dauerhaft zu 100 % ausgelastet. Welche Hardware-Aufrüstung wirkt hier am stärksten?", "Wechsel des Systemlaufwerks auf eine schnelle SSD (und bei Bedarf ausreichend RAM)", ["Austausch der Tastatur gegen ein Modell mit Beleuchtung", "Vergrößerung des Monitor-Standfußes"], "SSDs bieten um ein Vielfaches kürzere Zugriffszeiten und höhere Datenraten beim Laden von Betriebssystem und Programmen.", "Welche Komponente ist hier der gemessene Engpass?"),
              cc("Warum ist beim Öffnen eines PC-Gehäuses und beim Einbau von RAM oder Mainboard der Schutz vor elektrostatischer Entladung (ESD) wichtig?", "Weil selbst unbemerkte Spannungsspitzen empfindliche Mikroelektronik auf Chips dauerhaft beschädigen können", ["Weil sonst das Betriebssystem gelöscht wird", "Weil RAM-Module magnetisch sind"], "Kurzes Erden (z. B. an einem geerdeten Metallteil oder ESD-Armband) schützt Halbleiter zuverlässig.", "Was gefährdet ungeschützte Halbleiterbauteile beim Anfassen?"),
            ],
          ),
          cases(
            "os-aufgaben",
            [
              cc("Welche Aufgabe gehört NICHT zu den Kernaufgaben eines Betriebssystems?", "Erstellen eines ER-Diagramms für eine Firmen-Datenbank", ["Verwalten von Arbeitsspeicher und CPU-Rechenzeit (Multitasking)", "Bereitstellen eines Dateisystems und von Benutzerrechten"], "Anwendungsaufgaben wie Datenbankmodellierung erledigen Fachprogramme, nicht das Betriebssystem.", "Unterscheide Systemsoftware von Anwendungssoftware."),
              cc("Ordne die Komponenten ‚Barcode-Scanner‘, ‚CPU‘ und ‚Bon-Drucker‘ an einer Supermarktkasse dem EVA-Prinzip zu.", "Eingabe: Scanner · Verarbeitung: CPU · Ausgabe: Bon-Drucker", ["Eingabe: Bon-Drucker · Verarbeitung: Scanner · Ausgabe: CPU", "Alle drei sind reine Ausgabegeräte"], "Der Scanner erfasst Daten (E), die CPU ermittelt Preis und Summe (V), der Drucker gibt den Beleg aus (A).", "Wo kommen Daten rein, wo wird gerechnet, wo erscheint das Ergebnis?"),
            ],
            [
              cc("Du willst ein Betriebssystem von einem USB-Installationsstick auf einer leeren SSD installieren, aber der PC meldet ‚No Bootable Device‘. Wo musst du ansetzen?", "Im UEFI/BIOS die Boot-Reihenfolge prüfen und den USB-Stick als Startmedium auswählen", ["Die SSD ausbauen und den PC ohne Datenträger installieren", "Den Drucker anschließen"], "Das UEFI bestimmt, von welchem Medium der Bootloader geladen wird.", "Welche Systemsoftware legt das Startlaufwerk fest?"),
              cc("Warum trennen moderne Rechnerarchitekturen und Betriebssysteme zwischen Anwendungen, Betriebssystem und Treibern?", "Weil Anwendungen geräteunabhängig bleiben und neue Hardware allein durch einen passenden Treiber nutzbar wird", ["Weil sonst keine Dateien gespeichert werden können", "Weil Anwendungen schneller ohne Betriebssystem laufen würden"], "Schichtenbildung kapselt Hardware-Details und macht das gesamte System modular und wartbar.", "Welchen Vorteil bringt die Schichtenarchitektur beim Gerätewechsel?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "netzwerke",
    stageNumber: 7,
    module: "7",
    title: "Netzwerke realisieren",
    subtitle: "Topologien, Hardware, Protokolle, Schutzmaßnahmen und nachhaltige Netzplanung",
    icon: STAGE_ICONS.netzwerke,
    badgeTitle: "Netzwerke",
    hours: 16,
    lbByPath: { W: "6", T: "7" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 16 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("netzwerke", "7", 1, {
        id: "inf12-netz-topologien-hardware",
        tracks: ALL_TRACKS,
        lbByPath: { W: "6", T: "7" },
        lehrplan: "Inf12 LB 6 (W, IW, S, ABU, GH · optional) · LB 7 (T · optional): Netzwerke realisieren",
        title: "Netzwerktopologien, Verkabelung und Hardware",
        subtitle: "Bus, Stern, Baum und Masche sowie Router, Switch, Hub, LAN/WLAN und Server bewerten",
        why: "Ob Schulgebäude oder Mittelstandsbetrieb – die Wahl der richtigen Topologie, Verkabelung und Netzwerkhardware entscheidet über Geschwindigkeit, Kosten, Erweiterbarkeit und Ausfallsicherheit.",
        conceptDiagram: {
          title: "Kernelemente eines lokalen Netzwerks",
          caption: "Topologie, strukturierte Verkabelung und aktive Koppelgeräte bilden das Netz.",
          layout: "flow",
          parts: [
            {
              id: "topo",
              shortLabel: "Topologien",
              title: "Bus, Stern, Baum und Masche",
              summary: "Stern (Switch) ist im LAN Standard, Baum verbindet Stockwerke/Gebäude, Masche sichert kritische Kernnetze durch redundante Pfade.",
              example: "Vollmasche mit n Knoten benötigt n · (n − 1) / 2 Direktverbindungen.",
            },
            {
              id: "hardware",
              shortLabel: "Aktive Hardware",
              title: "Hub, Switch, Router, WLAN-AP & Server",
              summary: "Ein Hub sendet blind an alle Ports (veraltet); ein Switch leitet gezielt anhand von MAC-Adressen weiter; ein Router verbindet verschiedene Netze anhand von IP-Adressen.",
              example: "Switch im Klassenraum, Router am Übergang zum Internet.",
            },
            {
              id: "kabel",
              shortLabel: "Verkabelung",
              title: "Strukturierte Verkabelung (LAN & WLAN)",
              summary: "Kupfer-Twisted-Pair (z. B. Cat 6a) zu den Arbeitsplätzen, Glasfaser (LWL) zwischen Gebäudeverteilern, WLAN für mobile Endgeräte.",
              example: "Glasfaser überbrückt lange Strecken störungsfrei und mit hoher Datenrate.",
            },
          ],
        },
        html: explain(
          [
            "Die <strong>Netzwerktopologie</strong> beschreibt die logische oder physische Anordnung der Verbindungen: Bei der <em>Bustopologie</em> teilen sich alle ein Kabel (günstig, aber ein Kabelbruch stoppt alles). Bei der <em>Sterntopologie</em> hängt jedes Gerät einzeln an einem zentralen Switch (Ausfall einer Leitung trifft nur ein Gerät; Schwachstelle ist der Switch selbst). Die <em>Baumtopologie</em> verknüpft mehrere Sterne hierarchisch (ideal für Stockwerke/Gebäude). Die <em>Maschentopologie</em> bietet mehrere Wege und höchste Ausfallsicherheit, braucht bei Vollvermaschung aber <code>n · (n − 1) / 2</code> Leitungen.",
            "Bei der <strong>Netzwerkhardware</strong> unterscheidest du genau: Ein <strong>Hub</strong> verteilt jedes Signal an alle Ports (Kollisionen, Sicherheitsrisiko – heute überholt). Ein <strong>Switch</strong> merkt sich die MAC-Adressen je Port und sendet Daten gezielt nur an den Empfänger-Port. Ein <strong>Router</strong> koppelt unterschiedliche Netze (z. B. Firmen-LAN und Internet) mithilfe von IP-Adressen. <strong>WLAN-Access-Points</strong> binden mobile Geräte per Funk an, während <strong>Server</strong> zentrale Dienste (Dateien, Datenbanken, Druck) bereitstellen.",
            "Eine <strong>strukturierte Verkabelung</strong> trennt Primärbereich (zwischen Gebäuden, meist Glasfaser), Sekundärbereich (Etagenverteiler) und Tertiärbereich (Patchfeld zur Netzwerkdose am Arbeitsplatz, meist Twisted-Pair). So lassen sich Störungen rasch eingrenzen und Netze wirtschaftlich wie ökologisch sinnvoll erweitern.",
          ],
          "In einem Büro mit 6 Arbeitsplätzen braucht ein Stern genau 6 Leitungen zum Switch; eine Vollmasche bräuchte <code>6 · 5 / 2 = 15</code> Direktleitungen. Fällt im Stern eine Arbeitsplatzleitung aus, arbeiten die anderen 5 Plätze ungestört weiter.",
          "Im LAN dominieren Stern- und Baumtopologie mit Switches und strukturierter Verkabelung; Router verbinden Netze per IP; Maschen erhöhen die Ausfallsicherheit bei steigendem Verkabelungsaufwand.",
        ),
        rule: "Switch leitet gezielt im LAN (MAC), Hub verteilt blind, Router verbindet Netze (IP); Vollmasche braucht n·(n−1)/2 Leitungen; strukturierte Verkabelung sichert Wartbarkeit.",
        terms: [
          ["Switch vs. Hub", "Gezielte Weiterleitung (MAC) vs. Broadcast an alle", "Switch verhindert unnötigen Datenverkehr und Kollisionen"],
          ["Router", "Verbindet unterschiedliche IP-Netze", "steuert Paketwege (Routing), z. B. LAN ↔ Internet"],
          ["Strukturierte Verkabelung", "Primär- (Gebäude), Sekundär- (Etage), Tertiärbereich", "erleichtert Fehlersuche und spätere Erweiterungen"],
        ],
        quiz: [
          "Worin besteht der entscheidende technische Vorteil eines Switches gegenüber einem alten Hub?",
          "Der Switch sendet Datenpakete gezielt nur an den Ziel-Port (anhand der MAC-Adresse) statt an alle angeschlossenen Geräte",
          "Der Switch benötigt keine Stromversorgung",
          "Der Switch ersetzt die IP-Adressierung im gesamten Internet",
          "Durch das gezielte Weiterleiten vermeidet der Switch Kollisionen, steigert den Durchsatz und verhindert einfaches Mitlauschen an Nachbarports.",
        ],
        lab: labNetzTopologien,
        exercises: [
          exMascheKanten,
          cases(
            "netz-hardware-wahl",
            [
              cc("Ein Unternehmen möchte zwei Etagen mit je 20 PCs über ein zentrales Glasfaserkabel verbinden und an das Internet anbinden. Welche Kombination aus Topologie und Geräten passt?", "Baumtopologie: je Etage ein Switch (Stern), verbunden über Glasfaser mit zentralem Switch und Router zum Internet", ["Ein einziger Hub für alle 40 PCs in einer Bustopologie", "Vollmasche zwischen sämtlichen 40 Arbeitsplatz-PCs"], "Die hierarchische Baumstruktur mit Switches je Etage und Router am Übergang ist Standard für strukturierte Gebäudenetze.", "Welche Topologie kombiniert mehrere Etagen-Sterne sinnvoll?"),
              cc("Welche Aussage zur Wahl zwischen LAN-Kabel und WLAN ist technisch und wirtschaftlich zutreffend?", "Kabelgebundenes LAN bietet stabile hohe Bandbreite und geringe Störanfälligkeit für feste Arbeitsplätze/Server; WLAN ergänzt flexibel für mobile Geräte", ["WLAN ist grundsätzlich schneller und störungsfreier als Glasfaser", "LAN-Kabel funktionieren nicht mit Switches"], "In der Praxis kombiniert man feste strukturierte Verkabelung für Server/Desktops mit WLAN-Access-Points für Laptops und Tablets.", "Wo liegen die Stärken von Kabel vs. Funk?"),
            ],
            [
              cc("In einer Sterntopologie können plötzlich alle 24 Arbeitsplätze eines Raums weder den Server noch das Internet erreichen; die Kontroll-LEDs am zentralen Switch sind alle aus. Welche Diagnose ist richtig?", "Single Point of Failure: Der zentrale Switch (oder seine Stromversorgung) ist ausgefallen", ["Ein einzelnes Patchkabel an PC 12 ist defekt", "Es liegt eine Vollmasche vor"], "Im Stern legt nur der Ausfall des zentralen Koppelgeräts alle angeschlossenen Stationen gleichzeitig lahm.", "Was ist die zentrale Schwachstelle der Sterntopologie?"),
              cc("Warum wählt man im Gebäudebestand bei der Verbindung zweier 250 m entfernter Werkhallen Glasfaser (LWL) statt normalem Kupfer-Twisted-Pair?", "Weil Kupfer-Ethernet bei 100 m begrenzt und störanfälliger gegen elektromagnetische Einflüsse ist, während Glasfaser große Distanzen verlustarm überbrückt", ["Weil Glasfaser ohne Switch funktioniert", "Weil Kupferkabel keine IP-Pakete übertragen können"], "LWL überbrückt hunderte Meter bis Kilometer galvanisch getrennt und extrem bandbreitenstark.", "Welche physikalische Grenze hat Standard-Twisted-Pair-Kabel?"),
            ],
          ),
        ],
      }),
      buildLesson("netzwerke", "7", 2, {
        id: "inf12-netz-schutz-nachhaltigkeit",
        tracks: ALL_TRACKS,
        lbByPath: { W: "6", T: "7" },
        lehrplan: "Inf12 LB 6 (W, IW, S, ABU, GH · optional) · LB 7 (T · optional): Netzwerke realisieren",
        title: "Protokolle, Netzwerkschutz und nachhaltige Netzplanung",
        subtitle: "TCP/IP, Firewall, Proxy, statische IP, Rollenvergabe sowie Stromverbrauch und Emissionen",
        why: "Ein gutes Netzwerk ist nicht nur funktionsfähig, sondern schützt Daten vor Angriffen und vermeidet unnötigen Dauerstromverbrauch über Jahre hinweg.",
        conceptDiagram: {
          title: "Drei Säulen einer soliden Netzplanung",
          caption: "Protokolle, gestaffelte Schutzmaßnahmen und Nachhaltigkeit gehören zusammen.",
          layout: "balance",
          parts: [
            {
              id: "protokolle",
              shortLabel: "Grundlegende Protokolle",
              title: "IP, TCP, DNS, DHCP und HTTPS",
              summary: "IP adressiert Netze und Endgeräte, TCP sichert vollständige Übertragung, DNS löst Namen in IPs auf, DHCP vergibt Adressen, HTTPS schützt Webinhalte.",
              example: "Browser fragt DNS nach IP → baut TCP+TLS-Verbindung auf → lädt Seite per HTTPS.",
            },
            {
              id: "schutz",
              shortLabel: "Schutzmaßnahmen",
              title: "Firewall, Proxy, statische IP & Rollen",
              summary: "Firewalls filtern unerlaubten Datenverkehr, Proxys vermitteln/prüfen Webzugriffe, statische IPs stabilisieren Serverdienste, Rollen begrenzen Rechte.",
              example: "Gast-WLAN strikt vom internen Firmennetz trennen.",
            },
            {
              id: "oeko",
              shortLabel: "Nachhaltigkeit",
              title: "Stromverbrauch & Emissionen senken",
              summary: "Effiziente Hardware, Zeitpläne für WLAN/Switches außerhalb der Arbeitszeit, lange Nutzungsdauer und Server-Konsolidierung sparen kWh und CO₂.",
              example: "Nachtabschaltung von 24 h auf 12 h halbiert den Jahresverbrauch der APs.",
            },
          ],
        },
        html: explain(
          [
            "Damit unterschiedliche Geräte zuverlässig kommunizieren, nutzen Netzwerke standardisierte <strong>Protokolle</strong>: <strong>IP</strong> (Internet Protocol) sorgt für Adressierung und Wegwahl, <strong>TCP</strong> für fehlerfreie, geordnete Paketzustellung, <strong>DNS</strong> übersetzt Domainnamen in IP-Adressen, <strong>DHCP</strong> verteilt IP-Einstellungen automatisch an Clients, und <strong>HTTPS</strong> verschlüsselt Webanfragen.",
            "Weil jedes vernetzte System Angriffen und Fehlbedienungen ausgesetzt ist, brauchst du abgestufte <strong>Schutzmaßnahmen</strong>: Eine <strong>Firewall</strong> filtert Datenpakete nach Regeln (IP, Port, Protokoll) und blockt unerwünschte Zugriffe. Ein <strong>Proxy-Server</strong> steht als Vermittler zwischen internem Netz und Internet, verbirgt interne Adressen und kann Inhalte prüfen oder zwischenspeichern. <strong>Statische IP-Adressen</strong> (z. B. <code>10.0.0.10</code> für einen Dateiserver) halten zentrale Dienste und Firewall-Regeln stabil, während eine klare <strong>Rollenvergabe</strong> (z. B. Administrator, Sachbearbeitung, Gast nach dem Prinzip minimaler Rechte) Schäden begrenzt.",
            "Bei der <strong>Planung eines Netzwerks</strong> prüfst du neben Funktion und Kosten auch <strong>Nachhaltigkeit</strong>: Netzwerkgeräte laufen oft rund um die Uhr. Schon 10 Geräte zu je 20 W verbrauchen im 24-Stunden-Dauerbetrieb <code>200 W · 24 h · 365 / 1.000 = 1.752 kWh</code> pro Jahr. Durch energieeffiziente Geräte, PoE-Zeitpläne (Nachtabschaltung), Virtualisierung und lange Lebensdauer sinken Stromkosten und CO₂-Emissionen spürbar.",
          ],
          "Schaltet eine Schule 10 WLAN-Access-Points (je 20 W) nachts ab, sodass sie statt 24 h nur 12 h pro Tag laufen, sinkt der Jahresverbrauch von <code>1.752,0 kWh</code> auf <code>876,0 kWh</code> – eine Einsparung von genau 50 %.",
          "Netzwerke verbinden standardisierte Protokolle (IP, TCP, DNS, DHCP, HTTPS) mit gestaffeltem Schutz (Firewall, Proxy, statische Server-IP, Rollenvergabe) und nachhaltiger Energieplanung.",
        ),
        rule: "Protokolle (IP/TCP/DNS/DHCP/HTTPS) ermöglichen Kommunikation; Firewall, Proxy, statische Server-IP und Rollen sichern das Netz; Zeitpläne und Effizienz senken Strom & Emissionen.",
        terms: [
          ["Firewall & Proxy", "Paketfilter vs. vermittelnder Stellvertreter-Server", "schützen das interne Netz am Übergang zum Internet"],
          ["Statische IP & Rollen", "Feste Serveradresse & Prinzip minimaler Rechte", "stabilisiert Dienste und begrenzt Schadensumfang"],
          ["Netzwerk-Nachhaltigkeit", "Energiebedarf (kWh), Emissionen, Nutzungsdauer", "zentrales Bewertungskriterium bei der Netzplanung"],
        ],
        quiz: [
          "Warum erhalten zentrale Server und Netzwerkdrucker im Betrieb meist eine statische IP-Adresse statt einer ständig wechselnden Adresse?",
          "Damit Clients, DNS-Einträge und Firewall-Regeln den Server jederzeit zuverlässig unter derselben Adresse erreichen",
          "Weil statische IP-Adressen automatisch alle Daten verschlüsseln",
          "Weil Server das TCP/IP-Protokoll sonst nicht unterstützen",
          "Wechselnde Adressen würden feste Dienste und Firewall-Freigaben stören; für normale Arbeitsplätze hingegen spart DHCP Pflegeaufwand.",
        ],
        lab: labNetzSchutzNachhaltigkeit,
        exercises: [
          exNetzStrom,
          cases(
            "netz-schutz-bewerten",
            [
              cc("In einem kleinen Betrieb sollen Gäste WLAN nutzen, dürfen aber keinesfalls auf den internen Buchhaltungsserver zugreifen. Welche Maßnahme ist am wirksamsten?", "Eigenes isoliertes Gastnetz (VLAN) plus Firewall-Regeln, die Zugriffe ins interne Netz sperren", ["Allen Gästen dasselbe WLAN-Passwort und Admin-Zugang geben", "Einfach mündlich bitten, den Server nicht anzuklicken"], "Netzsegmentierung und Firewall setzen die Trennung technisch zuverlässig durch.", "Welche Schutzmaßnahme trennt Netzzonen technisch?"),
              cc("Welche Rolle übernimmt das Protokoll DNS beim Aufruf einer Website?", "Es übersetzt den lesbaren Domainnamen in die zugehörige numerische IP-Adresse", ["Es verschlüsselt das WLAN-Passwort", "Es vergibt MAC-Adressen an neue Switches"], "DNS fungiert als ‚Telefonbuch‘ des Internets.", "Was muss der Browser wissen, bevor er Pakete an einen Namen schicken kann?"),
            ],
            [
              cc("Ein Betrieb vergibt allen 15 Mitarbeitenden volle Administratorrechte auf Server und Firewall, ‚damit niemand warten muss‘. Wie bewertest du das nach Wirksamkeit und Risiko?", "Ungeeignet: Ein einziger Phishing-Klick oder Bedienfehler kann das gesamte Netz kompromittieren; besser Rollenvergabe nach dem Prinzip minimaler Rechte", ["Optimal, weil so keine Firewall mehr nötig ist", "Unproblematisch, solange alle Kabel der Kategorie Cat 6a entsprechen"], "Rollenvergabe (Least Privilege) begrenzt die Auswirkung von Fehlern und Schadsoftware drastisch.", "Welches Risiko entsteht ohne Rollenvergabe?"),
              cc("Bei der Ausschreibung für ein neues Schulnetz kostet Switch-Modell A 80 € weniger als Modell B, verbraucht aber dauerhaft 15 W mehr Strom und hat keine Zeitplan-Abschaltung. Wie bewertest du beide Ansätze nachhaltig?", "Gesamtkosten (TCO) und CO₂-Emissionen über mehrere Betriebsjahre vergleichen: das sparsamere Modell B amortisiert sich oft rasch und ist ökologisch überlegen", ["Immer ausschließlich den niedrigsten Anschaffungspreis wählen", "Stromverbrauch spielt bei Netzwerkhardware keine Rolle"], "Nachhaltige Netzplanung berücksichtigt Anschaffung, laufenden Energiebedarf, Emissionen und Lebensdauer gemeinsam.", "Welche Kriterien gehören zu einer nachhaltigen Bewertung?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "visualisierung",
    stageNumber: 8,
    module: "8",
    title: "Visualisierung von Daten",
    subtitle: "Daten filtern, sortieren, aggregieren und zielgruppenorientiert darstellen",
    icon: STAGE_ICONS.visualisierung,
    badgeTitle: "Datenvisualisierung",
    hours: 8,
    lbByPath: { W: "7", T: "8" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("visualisierung", "8", 1, {
        id: "inf12-vis-aufbereitung-diagramme",
        tracks: ALL_TRACKS,
        lbByPath: { W: "7", T: "8" },
        lehrplan: "Inf12 LB 7 (W, IW, S, ABU, GH · optional) · LB 8 (T · optional): Visualisierung von Daten",
        title: "Daten aufbereiten und zielgruppenorientiert visualisieren",
        subtitle: "Filterung, Sortierung, Aggregation und passende Diagrammtypen (z. B. Histogramm)",
        why: "Rohe Zahlentabellen mit hunderten Zeilen lassen Muster kaum erkennen – erst saubere Aufbereitung und eine ehrliche, passende Grafik machen Zusammenhänge auf einen Blick sichtbar.",
        conceptDiagram: {
          title: "Von Rohdaten zur aussagekräftigen Grafik",
          caption: "Jede gute Visualisierung durchläuft Aufbereitung, Wahl der Darstellung und kritische Prüfung.",
          layout: "flow",
          parts: [
            {
              id: "aufbereiten",
              shortLabel: "Aufbereiten",
              title: "Filterung, Sortierung & Bereinigung",
              summary: "Messfehler, Duplikate und irrelevante Zeilen werden gezielt gefiltert und dokumentiert; Sortierung zeigt Extremwerte sofort.",
              example: "Defekten Sensorwert 88 (über 75) erkennen und dokumentiert herausfiltern.",
            },
            {
              id: "aggregieren",
              shortLabel: "Aggregieren",
              title: "Zusammenfassen in Kennzahlen & Klassen",
              summary: "Summe, Mittelwert, Median, Minimum/Maximum oder Häufigkeitsklassen verdichten Einzelwerte zu überschaubaren Größen.",
              example: "18 Einzelwerte in gleich breite Klassen der Breite 15 zu Häufigkeiten bündeln.",
            },
            {
              id: "darstellen",
              shortLabel: "Visualisieren",
              title: "Passender Diagrammtyp & ehrliche Achsen",
              summary: "Histogramm für Verteilungen, Liniendiagramm für Zeitverläufe, Balken für Kategorienvergleich – stets mit klaren Achsen, Einheiten und Nulllinie.",
              example: "Abgeschnittene y-Achsen verzerren Unterschiede optisch stark!",
            },
          ],
        },
        html: explain(
          [
            "Bevor aus Rohdaten ein Diagramm entsteht, bereitest du die Daten systematisch auf: Durch <strong>Filterung</strong> grenzt du relevante Teilmengen ein oder entfernst nachweisliche Messfehler (stets dokumentiert!), durch <strong>Sortierung</strong> erkennst du Rangfolgen und Ausreißer, und durch <strong>Aggregation</strong> fasst du viele Einzelwerte zu Summen, Mittelwerten oder Klassenhäufigkeiten zusammen.",
            "Danach wählst du eine <strong>zielgruppenorientierte Visualisierung</strong>: Ein <strong>Histogramm</strong> stellt die Häufigkeitsverteilung stetiger bzw. klassierter Messwerte in lückenlos aneinandergrenzenden Säulen dar – die gewählte <em>Klassenbreite</em> beeinflusst stark, ob du Muster klar siehst oder Details verlierst. Ein <em>Liniendiagramm</em> eignet sich für zeitliche Entwicklungen, ein <em>Säulen-/Balkendiagramm</em> für den Vergleich getrennter Kategorien, und ein <em>Streudiagramm</em> für Zusammenhänge zweier Größen.",
            "Gute Visualisierungen bleiben ehrlich und verständlich: aussagekräftiger Titel, beschriftete Achsen mit Einheiten, sinnvolle Skalierung (bei Balken/Säulen Beginn bei 0, damit Längen maßstäblich bleiben) und passende Verdichtung für die jeweilige Zielgruppe.",
          ],
          "Bei unseren 18 Messwerten (12 bis 88) hebt der Ausreißer 88 das arithmetische Mittel von <code>37,9</code> auf <code>40,7</code>. Im Histogramm mit gleich breiten Klassen der Breite 15 erkennst du sofort den Schwerpunkt im Bereich <code>[25; 40)</code> (6 Werte); bei zu grober Breite (30) verschwimmt diese Struktur.",
          "Daten erst filtern, sortieren und aggregieren, dann den passenden Diagrammtyp (z. B. Histogramm für Verteilungen) mit klaren Achsen, Einheiten und unverzerrter Skala wählen.",
        ),
        rule: "Datenpipeline: Filtern → Sortieren → Aggregieren → passend Visualisieren (Histogramm = lückenlose Klassenverteilung; Balken stets maßstäblich ab 0).",
        terms: [
          ["Aggregation", "Verdichten zu Summe, Mittelwert, Anzahl, Klassen", "macht große Datensätze überblickbar"],
          ["Histogramm", "Lückenloses Säulendiagramm über Werteklassen", "zeigt Schwerpunkt, Streuung und Ausreißer einer Verteilung"],
          ["Achsenmanipulation", "Abgeschnittene y-Achse verzerrt Größenverhältnisse", "widerspricht fairer, maßstäblicher Darstellung"],
        ],
        quiz: [
          "Wodurch unterscheidet sich ein Histogramm von einem gewöhnlichen Säulendiagramm für Kategorien?",
          "Das Histogramm zeigt Häufigkeiten angrenzender Zahlenintervalle (Klassen) ohne Lücken zwischen den Säulen",
          "Das Histogramm darf maximal drei Datenpunkte enthalten",
          "Im Histogramm stehen immer Wörter ohne Reihenfolge auf der x-Achse",
          "Lückenlose Säulen verdeutlichen im Histogramm, dass eine durchgängige Zahlenskala in aneinandergrenzende Klassen unterteilt wurde.",
        ],
        lab: labDatenVisualisierung,
        exercises: [
          exAggregationMittel,
          cases(
            "diagramm-wahl",
            [
              cc("Du willst die Entwicklung des monatlichen Stromverbrauchs einer Schule über 12 Monate darstellen. Welcher Diagrammtyp passt am besten?", "Liniendiagramm (Zeit auf der x-Achse, Verbrauch in kWh auf der y-Achse)", ["Kreisdiagramm mit 12 unbeschrifteten Segmenten", "Ungeordnete Punktwolke ohne Zeitachse"], "Zeitliche Verläufe und Trends liest du im Liniendiagramm sofort ab.", "Welcher Diagrammtyp zeigt zeitliche Entwicklungen am klarsten?"),
              cc("Ein Balkendiagramm vergleicht Umsätze von 980 € und 1.000 €, beginnt auf der y-Achse aber erst bei 970 €, sodass der zweite Balken dreimal so hoch wirkt. Welcher Fehler liegt vor?", "Verzerrte Darstellung durch abgeschnittene y-Achse (nicht maßstäblich)", ["Zu feine Klassenbreite", "Fehlende Sortierung"], "Bei Balken und Säulen liest das Auge die Höhe als Anteil; eine abgeschnittene Achse täuscht enorme Unterschiede vor.", "Warum sollte die Wertachse bei Säulen bei 0 starten?"),
            ],
            [
              cc("Du analysierst die Prüfungszeiten von 120 Schülerinnen (zwischen 25 und 90 Minuten) und willst erkennen, wo sich die Zeiten häufen. Welche Aufbereitung und Grafik wählst du?", "In sinnvolle Zeitklassen (z. B. 10-Minuten-Intervalle) aggregieren und als Histogramm darstellen", ["Jede der 120 Personen als eigenes Tortenstück in ein Kreisdiagramm zeichnen", "Alle 120 Werte alphabetisch sortieren"], "Klassierung und Histogramm machen Verteilungen vieler Messwerte auf einen Blick sichtbar.", "Wie visualisierst du die Verteilung vieler stetiger Messwerte?"),
              cc("Ein Diagramm soll der Geschäftsführung in 30 Sekunden zeigen, welche drei Artikelgruppen 80 % des Umsatzes bringen. Welche Aufbereitung hilft der Zielgruppe am meisten?", "Nach Umsatz aggregieren, absteigend sortieren und übersichtliche Balken mit Prozentwerten anzeigen", ["Alle 5.000 Einzelrechnungen chronologisch als Rohliste drucken", "Die Kategorien zufällig anordnen und die y-Achse ohne Einheiten lassen"], "Zielgruppenorientierte Visualisierung verdichtet Details auf die entscheidende Aussage.", "Was braucht eine Entscheidungsträgerin auf einen Blick?"),
            ],
          ),
        ],
      }),
    ],
  },
  {
    id: "ergonomie",
    stageNumber: 11,
    module: "11",
    title: "Gestaltung von IT-Anwendungen",
    subtitle: "Softwareergonomie, Barrierefreiheit und individuelle Anpassung von Oberflächen",
    icon: STAGE_ICONS.ergonomie,
    badgeTitle: "IT-Ergonomie",
    hours: 8,
    lbByPath: { W: "11", T: "11" },
    compulsoryPaths: [],
    lehrplanLabel: "ca. 8 Std. · optional (alle Ausprägungen)",
    lessons: [
      buildLesson("ergonomie", "11", 1, {
        id: "inf12-ui-ergonomie-barrierefreiheit",
        tracks: ALL_TRACKS,
        lbByPath: { W: "11", T: "11" },
        lehrplan: "Inf12 LB 11 (W, IW, S, ABU, GH · optional) · LB 11 (T · optional): Gestaltung von IT-Anwendungen",
        title: "Softwareergonomie, Barrierefreiheit und Individualisierung",
        subtitle: "Oberflächen kritisch beurteilen, barrierefrei verbessern und ergonomisch einrichten",
        why: "Schlecht gestaltete Apps und Websites kosten täglich Nerven, verursachen Bedienfehler und schließen Menschen mit Einschränkungen aus – gute Softwareergonomie entlastet alle.",
        conceptDiagram: {
          title: "Drei Dimensionen guter IT-Gestaltung",
          caption: "Ergonomie, Barrierefreiheit und individuelle Anpassung machen Software für alle nutzbar.",
          layout: "balance",
          parts: [
            {
              id: "ergo",
              shortLabel: "Softwareergonomie",
              title: "Interaktionsprinzipien (DIN EN ISO 9241-110)",
              summary: "Die sieben Prinzipien: Aufgabenangemessenheit, Selbstbeschreibungsfähigkeit, Erwartungskonformität, Erlernbarkeit, Steuerbarkeit, Robustheit gegen Benutzungsfehler (früher: Fehlertoleranz) und Benutzerbindung.",
              example: "Speichern liegt erwartungskonform auf Strg+S; Löschen fragt vorher nach.",
            },
            {
              id: "a11y",
              shortLabel: "Barrierefreiheit (WCAG)",
              title: "Zugänglich für alle Benutzergruppen",
              summary: "Hoher Farbkontrast (≥ 4,5 : 1), volle Tastaturbedienbarkeit mit sichtbarem Fokus, Alternativtexte für Bilder, klare Überschriftenstruktur, Info nie nur über Farbe.",
              example: "Fehlermeldung mit Symbol + Text + Rahmen statt nur rotem Rand.",
            },
            {
              id: "indiv",
              shortLabel: "Individualisierung",
              title: "Anpassung an persönliche Präferenzen",
              summary: "Hell-/Dunkelmodus, Schriftgröße/Zoom, eigene Dokumentvorlagen, angepasste Symbolleisten und Startseiten unterstützen ermüdungsarmes Arbeiten.",
              example: "Standardvorlage für Facharbeiten mit voreingestellten Formatvorlagen.",
            },
          ],
        },
        html: explain(
          [
            "<strong>Softwareergonomie</strong> verfolgt das Ziel, IT-Anwendungen an den Menschen anzupassen – nicht umgekehrt. Die aktuelle Norm <strong>DIN EN ISO 9241-110</strong> nennt sieben Interaktionsprinzipien: <em>Aufgabenangemessenheit</em>, <em>Selbstbeschreibungsfähigkeit</em>, <em>Erwartungskonformität</em>, <em>Erlernbarkeit</em>, <em>Steuerbarkeit</em>, <em>Robustheit gegen Benutzungsfehler</em> (in älteren Lehrbüchern: <em>Fehlertoleranz</em>) und <em>Benutzerbindung</em> (ergänzt durch <em>Individualisierbarkeit</em> bei persönlichen Voreinstellungen).",
            "<strong>Barrierefreiheit</strong> sorgt dafür, dass Webseiten und Apps auch von Menschen mit Seh-, Hör- oder motorischen Einschränkungen uneingeschränkt genutzt werden können – und verbessert den Komfort zugleich für alle (z. B. bei Sonnenlicht auf dem Smartphone). Konkrete Prüfregeln nach <strong>WCAG</strong> sind: Textkontrast mindestens <code>4,5 : 1</code> (Stufe AA) bzw. <code>7,0 : 1</code> (AAA), vollständige Bedienbarkeit per Tastatur mit sichtbarem Fokusrahmen, Alternativtexte für Bilder und die Regel, Statusinformationen niemals ausschließlich über Farbe (Rot/Grün) zu vermitteln.",
            "Über die <strong>individuelle Gestaltung</strong> von IT-Anwendungen – etwa Programm-Grundeinstellungen (Dunkelmodus, Schriftgröße, Standard-Speicherort), Dokumentvorlagen, Tastaturkürzel oder übersichtliche Startseiten – richtest du deine eigene Arbeitsumgebung gesundheits- und konzentrationsfördernd ein.",
          ],
          "Hellgrauer Text (Grauwert 120) auf grauem Hintergrund (Grauwert 205) erreicht nur einen Kontrast von <code>2,78 : 1</code> – zu schwach für WCAG AA. Dunkler Text (Grauwert 20) auf sehr hellem Hintergrund (Grauwert 250) erreicht dagegen <code>17,65 : 1</code> (weit über AAA).",
          "Softwareergonomie (ISO 9241-110) reduziert Fehler und Belastung; Barrierefreiheit (Kontrast ≥ 4,5 : 1, Tastaturfokus, Alt-Texte, nicht nur Farbe) öffnet IT für alle; individuelle Voreinstellungen fördern komfortables Arbeiten.",
        ),
        rule: "Ergonomie (ISO 9241-110: 7 Interaktionsprinzipien) + Barrierefreiheit (WCAG ≥ 4,5 : 1, Tastatur, Alt-Texte, nie nur Farbe) + Individualisierung.",
        terms: [
          ["WCAG-Kontrast", "Mindestens 4,5 : 1 (AA) bzw. 7,0 : 1 (AAA)", "sichert Lesbarkeit für normalen Text"],
          ["Fehlertoleranz", "Fehler verhindern oder leicht rückgängig machen", "z. B. Sicherheitsabfrage vor Löschen, Undo"],
          ["Individualisierbarkeit", "Vorlagen, Zoom, Hell-/Dunkelmodus, Startseite", "Anpassung an persönliche Arbeitsweisen"],
        ],
        quiz: [
          "Ein Online-Formular markiert fehlerhafte Felder ausschließlich durch einen dünnen roten Rahmen, ohne Text oder Symbol. Welcher Grundsatz der Barrierefreiheit ist verletzt?",
          "Informationen dürfen niemals allein über Farbe vermittelt werden (z. B. für Menschen mit Rot-Grün-Sehschwäche oder Screenreader)",
          "Formulare dürfen grundsätzlich keine Rahmen anzeigen",
          "Rot ist in Webbrowsern technisch nicht zulässig",
          "Ein eindeutiger Fehlertext mit Symbol und Fokusführung stellt sicher, dass alle Benutzergruppen den Fehler sofort erkennen.",
        ],
        lab: labErgonomieBarrierefreiheit,
        exercises: [
          cases(
            "ergonomie-barrierefreiheit",
            [
              cc("Eine Website enthält ein wichtiges Diagramm ohne Alternativtext (alt-Attribut) und lässt sich nur mit der Maus, nicht mit der Tab-Taste bedienen. Welche zwei Zielgruppen werden konkret ausgeschlossen?", "Blinde/sehbehinderte Menschen mit Screenreader sowie Personen mit motorischen Einschränkungen, die per Tastatur navigieren", ["Ausschließlich Nutzer mit schnellem Glasfaseranschluss", "Niemand, da Bilder keine Informationen tragen"], "Alt-Texte machen Grafiken vorlesbar; Tastaturfokus ermöglicht Bedienung ohne Maus.", "Wer braucht Vorlesetexte und wer steuert per Tastatur?"),
              cc("Ein Button mit einem Disketten-Symbol löscht in einer App unerwartet das gesamte Dokument statt es zu speichern. Gegen welchen Grundsatz der Softwareergonomie verstößt das?", "Erwartungskonformität (und Fehlertoleranz)", ["Normalisierung (3NF)", "Transportverschlüsselung"], "Bekannte Symbole und Konventionen müssen das Erwartete auslösen; destruktive Aktionen brauchen eindeutige Warnung.", "Welcher Ergonomiegrundsatz schützt vor bösen Überraschungen bei vertrauten Symbolen?"),
            ],
            [
              cc("In einer Lern-App liegt der Kontrast kleiner Hinweistexte bei 2,8 : 1 und die Schaltflächen sind winzig eng nebeneinander. Welche theoretischen Verbesserungen lösen beide Mängel nach Ergonomie und Barrierefreiheit?", "Text-/Hintergrundkontrast auf mindestens 4,5 : 1 anheben, Schrift vergrößern und ausreichende Klick-/Tippflächen mit Abstand vorsehen", ["Blinkende Animationen hinzufügen, um Aufmerksamkeit zu wecken", "Die Hinweistexte ganz ausblenden"], "Hoher Kontrast und großzügige Bedienelemente senken Seh- und Feinmotorik-Hürden für alle Nutzergruppen.", "Welche zwei konkreten Designparameter beheben Kontrast- und Zielgrößenmängel?"),
              cc("Eine Schülerin schreibt regelmäßig Projektberichte und Protokolle. Welche individuelle Anpassung der IT-Anwendung spart dauerhaft Zeit und reduziert Stress?", "Eigene Dokumentvorlagen mit abgestimmten Formatvorlagen, passendem Zoom/Farbschema und Schnellzugriffsleiste einrichten", ["Vor jedem neuen Dokument alle Schriftarten und Ränder neu per Hand umstellen", "Alle Tastenkürzel deaktivieren"], "Vorlagen und ergonomische Grundeinstellungen sind praktische Beispiele für Individualisierung im Alltag.", "Wie passt du Standardsoftware an wiederkehrende Arbeitsaufgaben an?"),
            ],
          ),
          cases(
            "ergonomie-kriterien",
            [
              cc("Was bedeutet ‚Selbstbeschreibungsfähigkeit‘ bei einer grafischen Benutzeroberfläche?", "Der Nutzer erkennt jederzeit, wo er sich befindet, welche Aktion möglich ist und was nach einem Klick passiert", ["Das Programm schreibt seine eigene Biografie", "Die Anwendung funktioniert nur nach einem dreitägigen Lehrgang"], "Klare Überschriften, Statusmeldungen und sprechende Schaltflächen machen Anwendungen intuitiv verständlich.", "Woran erkennst du, dass eine Oberfläche ohne langes Handbuch verständlich ist?"),
              cc("Warum profitieren auch Menschen ohne Behinderung von barrierefreien Oberflächen?", "Z. B. durch gute Lesbarkeit bei hellem Sonnenlicht, schnelle Tastatursteuerung und klar strukturierte Inhalte", ["Sie profitieren überhaupt nicht davon", "Nur weil barrierefreie Seiten keine Bilder enthalten dürfen"], "Barrierefreiheit verbessert die Gebrauchstauglichkeit (Usability) für sämtliche Nutzungssituationen.", "Denke an den Curb-Cut-Effekt (abgesenkter Bordstein hilft auch Kinderwagen und Koffern)."),
            ],
            [
              cc("Ein Bestellformular löscht beim kleinsten Tippfehler in der Postleitzahl alle bereits ausgefüllten 12 Felder kommentarlos. Welcher Ergonomiegrundsatz ist grob verletzt – und wie verbesserst du das?", "Robustheit gegen Benutzungsfehler (Fehlertoleranz) – Eingaben erhalten, nur das fehlerhafte Feld klar markieren und konkret benennen, wie das Format aussehen muss", ["Individualisierbarkeit – das Formular sollte mehr Farben verwenden", "Datenunabhängigkeit – die Postleitzahl als int speichern"], "Fehlerrobuste Systeme bewahren die Arbeit der Nutzer und helfen gezielt bei der Korrektur.", "Wie reagiert eine fehlerrobuste Anwendung auf eine Fehleingabe?"),
              cc("Eine Web-App unterstützt Zoom bis 200 % ohne horizontales Scrollen und respektiert die System-Einstellung ‚Hell/Dunkel‘. Welche beiden Aspekte verbindet sie damit?", "Barrierefreiheit (für Sehbehinderte) und individuelle Ergonomie nach persönlichen Präferenzen", ["Redundanz und Inkonsistenz", "Kapselung und Vererbung"], "Skalierbares Layout und Farbschema-Anpassung vereinen Zugänglichkeit und Arbeitskomfort.", "Welche beiden Ziele aus LB 11 werden gleichzeitig erreicht?"),
            ],
          ),
        ],
      }),
    ],
  },
];
