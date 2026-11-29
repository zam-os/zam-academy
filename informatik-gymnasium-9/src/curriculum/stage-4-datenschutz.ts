import { miningLab, permissionLab, rightsLab } from "../lab/privacy-labs";
import type { ExerciseGenerator, Stage } from "../model/types";
import { cases, cc, choiceField, explain, lesson, task } from "./helpers";

const id = "datenschutz";
const module = "4";

// ─── Generators ───────────────────────────────────────────────────────────

const RIGHTS = ["Recht auf Auskunft", "Recht auf Berichtigung", "Recht auf Löschung", "Widerruf der Einwilligung"] as const;

const RIGHT_CASES_GUIDED: Array<[string, number]> = [
  ["Du möchtest wissen, welche Daten ein Onlineshop über dich gespeichert hat.", 0],
  ["In deinem Vereinsprofil ist dein Geburtsdatum falsch eingetragen.", 1],
  ["Du hast dein Konto bei einer Lernplattform gekündigt und willst, dass deine Daten verschwinden.", 2],
  ["Du willst den Newsletter, den du einmal bestellt hast, nicht mehr bekommen.", 3],
];

const RIGHT_CASES_TRANSFER: Array<[string, number, string]> = [
  [
    "Eine Fitness-App zeigt dir Werbung für Laufschuhe, obwohl du nie über Schuhe geschrieben hast. Du willst herausfinden, worauf sich das stützt.",
    0,
    "Erst die Auskunft zeigt, welche Daten gespeichert sind und woher sie stammen.",
  ],
  [
    "Eine Auskunftei führt dich wegen einer Verwechslung als säumigen Zahler. Deine Rechnungen hast du aber bezahlt.",
    1,
    "Falsche Daten müssen korrigiert werden.",
  ],
  [
    "Ein Foto aus der Grundschulzeit steht noch auf der Website eines Vereins, dem du längst nicht mehr angehörst.",
    2,
    "Daten, die für den Zweck nicht mehr nötig sind, müssen gelöscht werden. Bei Fotos zählt außerdem deine Zustimmung.",
  ],
  [
    "Du hattest einer App erlaubt, deinen Standort für ein Gewinnspiel zu nutzen. Das Gewinnspiel ist vorbei, die App fragt weiter ab.",
    3,
    "Eine Einwilligung kannst du jederzeit für die Zukunft zurücknehmen.",
  ],
];

const subjectRights: ExerciseGenerator = {
  id: "betroffenenrechte",
  make(rng, level) {
    if (level === 1) {
      const [situation, right] = rng.pick(RIGHT_CASES_GUIDED);
      const answer = RIGHTS[right];
      return task({
        prompt: `${situation} Welches Recht nutzt du?`,
        hint: "Auskunft: wissen, was gespeichert ist. Berichtigung: Falsches korrigieren. Löschung: Daten entfernen. Widerruf: eine Erlaubnis zurücknehmen.",
        steps: [`Du willst: ${["wissen, was gespeichert ist", "Falsches korrigieren", "Daten entfernen lassen", "eine Erlaubnis zurücknehmen"][right]}.`],
        result: answer,
        fields: [choiceField(rng, "Recht", answer, RIGHTS.filter((r) => r !== answer))],
      });
    }
    const [situation, right, why] = rng.pick(RIGHT_CASES_TRANSFER);
    const answer = RIGHTS[right];
    return task({
      prompt: `${situation} Welches Recht aus den Datenschutzgesetzen hilft dir hier zuerst?`,
      hint: "Überlege, was du als Erstes erreichen willst.",
      steps: [why],
      result: answer,
      fields: [choiceField(rng, "Recht", answer, RIGHTS.filter((r) => r !== answer))],
    });
  },
};

const permission = cases(
  "erlaubnis",
  [
    cc(
      "Was sind personenbezogene Daten?",
      "Alle Angaben, die sich einer bestimmten Person zuordnen lassen",
      ["Nur Name und Adresse", "Nur Daten, die geheim sind"],
      "Auch Fotos, Standorte, Noten oder Kennnummern gehören dazu.",
      "Kann man die Angabe einer Person zuordnen?",
    ),
    cc(
      "Ein Verein will die Handynummern seiner Mitglieder auch an einen Sportartikelhändler weitergeben. Welcher Grundsatz steht dem entgegen?",
      "Zweckbindung: Die Nummern wurden für die Vereinsarbeit erhoben.",
      ["Datenminimierung: Handynummern sind zu kurz.", "Es gibt keinen, Vereine dürfen das."],
      "Daten dürfen nur für den Zweck verwendet werden, für den sie erhoben wurden. Für Werbung bräuchte es eine Einwilligung.",
      "Wofür wurden die Nummern ursprünglich erhoben?",
    ),
    cc(
      "Wer wird durch Datenschutz eigentlich geschützt?",
      "Die Menschen, um deren Daten es geht",
      ["Die Computer, auf denen Daten liegen", "Die Firmen, die Daten sammeln"],
      "Datenschutz schützt das Persönlichkeitsrecht, also das Recht, selbst über die eigenen Daten zu bestimmen.",
      "Um wessen Rechte geht es?",
    ),
  ],
  [
    cc(
      "Nach einem Banküberfall veröffentlicht die Polizei mit richterlicher Erlaubnis ein Kamerabild des Täters. Wie bewertest du das?",
      "Ein Gesetz erlaubt den Eingriff, weil das öffentliche Interesse an der Aufklärung schwerer Straftaten überwiegt.",
      ["Unzulässig, weil Fotos immer eine Einwilligung brauchen.", "Zulässig, weil die Polizei alle Daten veröffentlichen darf."],
      "Hier stehen Persönlichkeitsrecht und öffentliches Interesse gegeneinander. Ein Gesetz legt fest, wann und wie weit der Eingriff erlaubt ist.",
      "Welche Erlaubnis gibt es, und wie weit reicht sie?",
    ),
    cc(
      "Ein Onlineshop fragt bei der Bestellung eines Buches auch nach Beruf und Einkommen, als Pflichtfeld. Welcher Grundsatz wird verletzt?",
      "Datenminimierung: Für die Lieferung braucht der Shop diese Angaben nicht.",
      ["Zweckbindung: Der Shop darf keine Bücher verkaufen.", "Keiner, Pflichtfelder sind immer erlaubt."],
      "Es dürfen nur so viele Daten erhoben werden, wie für den Zweck nötig sind.",
      "Braucht der Shop die Angaben, um zu liefern?",
    ),
    cc(
      "Ein Unternehmen möchte möglichst viele Kundendaten für Werbung nutzen, die Kundinnen wollen möglichst wenig preisgeben. Wie lösen Datenschutzgesetze diesen Konflikt?",
      "Sie erlauben Verarbeitung nur mit Rechtsgrundlage, etwa einer freiwilligen Einwilligung, und geben Betroffenen Rechte.",
      ["Sie verbieten Werbung vollständig.", "Sie überlassen es dem Unternehmen, weil es die Daten bezahlt."],
      "Das Verbot mit Erlaubnisvorbehalt und die Rechte von Betroffenen gleichen wirtschaftliche Interessen und Persönlichkeitsrechte aus.",
      "Welcher Grundsatz gilt, und welche Rechte haben Betroffene?",
    ),
  ],
);

const ACCESS = ["kein Zugriff", "nur eigene Daten", "Daten aller Personen"] as const;

const ACCESS_GUIDED: Array<[string, number, string]> = [
  ["Ein Vereinsmitglied will die eigene Adresse prüfen.", 1, "Für die eigene Prüfung genügen die eigenen Daten."],
  ["Der Kassenwart zieht von allen Mitgliedern die Beiträge ein und braucht dafür die Bankverbindungen.", 2, "Die Aufgabe betrifft alle Mitglieder."],
  ["Die Trainerin sagt Trainings telefonisch ab. Braucht sie Zugriff auf die Bankverbindungen?", 0, "Für Absagen sind Bankverbindungen nicht nötig."],
];

const ACCESS_TRANSFER: Array<[string, number, string]> = [
  [
    "In der Schulbibliothek trägt eine Hilfskraft Ausleihen ein. Soll sie die Noten der Schülerinnen und Schüler sehen?",
    0,
    "Noten haben mit der Ausleihe nichts zu tun. Datenminimierung heißt: kein Zugriff.",
  ],
  [
    "Eine Lernplattform zeigt jedem Schüler seine Ergebnisse. Welche Ergebnisse darf ein Schüler einsehen?",
    1,
    "Ergebnisse anderer gehen ihn nichts an.",
  ],
  [
    "Die Ärztin einer Praxis behandelt alle Patientinnen und Patienten und braucht deren Befunde. Welches Leserecht braucht sie für die Befunde?",
    2,
    "Für die Behandlung braucht sie die Befunde aller ihrer Patientinnen und Patienten.",
  ],
  [
    "Ein Praktikant am Empfang einer Arztpraxis vergibt Termine. Braucht er Zugriff auf die Befunde?",
    0,
    "Für die Terminvergabe reichen Name und Kontaktdaten, Befunde sind besonders schutzwürdig.",
  ],
];

const accessRights: ExerciseGenerator = {
  id: "zugriffsrecht",
  make(rng, level) {
    const [situation, access, why] = rng.pick(level === 1 ? ACCESS_GUIDED : ACCESS_TRANSFER);
    const answer = ACCESS[access];
    return task({
      prompt: level === 1 ? `${situation} Welches Zugriffsrecht passt?` : `${situation} Welches Zugriffsrecht vergibst du im Datenbanksystem?`,
      hint: "Gib jeder Rolle genau die Rechte, die ihre Aufgabe verlangt, nicht mehr.",
      steps: [why],
      result: answer,
      fields: [choiceField(rng, "Zugriffsrecht", answer, ACCESS.filter((a) => a !== answer))],
    });
  },
};

const safeOnline = cases(
  "sicher-im-netz",
  [
    cc(
      "Welches Passwortverhalten schützt am besten vor Identitätsdiebstahl?",
      "Für jeden Dienst ein eigenes, langes Passwort und wo möglich Zwei-Faktor-Anmeldung",
      ["Ein einziges gutes Passwort für alle Dienste", "Das Geburtsdatum, weil man es nicht vergisst"],
      "Wird ein Dienst gehackt, sind die anderen Konten weiter geschützt. Der zweite Faktor hilft zusätzlich.",
      "Was passiert, wenn ein Passwort bekannt wird?",
    ),
    cc(
      "Du bekommst eine Nachricht: „Dein Konto wird gesperrt, melde dich sofort über diesen Link an.“ Was tust du?",
      "Den Link nicht öffnen und den Dienst selbst über die bekannte Adresse aufrufen",
      ["Sofort über den Link anmelden, damit nichts gesperrt wird", "Die Nachricht an alle Freunde weiterleiten"],
      "Solche Nachrichten sollen oft Zugangsdaten abgreifen (Phishing).",
      "Wer könnte hinter dem Link stecken?",
    ),
    cc(
      "Was ist ein datenbankgestützter Dienst?",
      "Ein Angebot wie ein soziales Netzwerk, das Eingaben und Klicks in einer Datenbank speichert",
      ["Ein Programm, das ohne gespeicherte Daten auskommt", "Ein Kabel, das Datenbanken verbindet"],
      "Profile, Nachrichten und Likes werden als Datensätze gespeichert und ausgewertet.",
      "Wo landen deine Eingaben?",
    ),
  ],
  [
    cc(
      "Eine kostenlose Messenger-App verlangt Zugriff auf alle Kontakte, Fotos und den Standort. Wie gehst du kriteriengeleitet vor?",
      "Prüfen, welche Daten für die Funktion nötig sind, und unnötige Berechtigungen ablehnen oder eine sparsamere App wählen",
      ["Alles erlauben, weil die App kostenlos ist", "Die App sofort löschen, weil alle Messenger gleich schlecht sind"],
      "Kriterien sind Zweck, Umfang, Weitergabe und Löschbarkeit der Daten.",
      "Welche Daten braucht ein Messenger wirklich?",
    ),
    cc(
      "Jemand legt mit Fotos und Namen einer Mitschülerin ein falsches Profil an und schreibt in ihrem Namen. Wie nennt man das?",
      "Identitätsdiebstahl",
      ["Data-Mining", "Datenminimierung"],
      "Fremde Daten werden missbraucht, um im Namen einer anderen Person zu handeln. Melde so etwas dem Dienst und vertrauten Erwachsenen.",
      "Wessen Identität wird benutzt?",
    ),
    cc(
      "Eine Video-App zeigt dir immer mehr Clips zum selben Thema, je länger du schaust. Welche Medienwirkung ist dabei zu bedenken?",
      "Personalisierte Inhalte können Zeit binden und die Sicht auf ein Thema einseitig machen.",
      ["Die App zeigt allen Menschen genau dieselben Inhalte.", "Personalisierung wirkt sich nie auf Meinungen aus."],
      "Die Auswahl beruht auf deinen gespeicherten Daten und soll dich möglichst lange halten.",
      "Wer wählt die Inhalte aus, und mit welchem Ziel?",
    ),
  ],
);

const COMBOS_GUIDED: Array<[string, string]> = [
  ["Standortverlauf des Handys", "Wohnort und Schule"],
  ["Likes in sozialen Netzwerken", "Interessen und politische Einstellung"],
  ["Einkäufe mit Kundenkarte", "Ernährung und mögliche Krankheiten"],
  ["Uhrzeiten der App-Nutzung", "Schlafrhythmus"],
];

const COMBOS_TRANSFER: Array<[string, string]> = [
  ["Standortverlauf und Uhrzeiten der App-Nutzung", "wann niemand zu Hause ist"],
  ["Likes und Einkäufe mit Kundenkarte", "welchen Preis jemand gerade noch zahlen würde"],
];

const INFERENCE_OPTIONS = [
  "Wohnort und Schule",
  "Interessen und politische Einstellung",
  "Ernährung und mögliche Krankheiten",
  "Schlafrhythmus",
  "wann niemand zu Hause ist",
  "welchen Preis jemand gerade noch zahlen würde",
];

const inference: ExerciseGenerator = {
  id: "rueckschluss",
  make(rng, level) {
    const [source, answer] = rng.pick(level === 1 ? COMBOS_GUIDED : COMBOS_TRANSFER);
    const others = rng.shuffle(INFERENCE_OPTIONS.filter((o) => o !== answer)).slice(0, 2);
    return task({
      prompt:
        level === 1
          ? `Eine Analyse wertet nur diese Datenquelle einer Person aus: ${source}. Welcher Rückschluss liegt am nächsten?`
          : `Data-Mining kombiniert ${source} einer Person. Welche neue Information entsteht erst durch die Kombination?`,
      hint: "Überlege, was die Daten über Orte, Zeiten, Vorlieben oder Ausgaben verraten.",
      steps: [level === 1 ? "Eine einzelne Quelle verrät schon einiges." : "Erst die Kombination verknüpft zwei Spuren zu einer neuen Information."],
      result: answer,
      fields: [choiceField(rng, "Rückschluss", answer, others)],
    });
  },
};

const chanceRisk = cases(
  "chance-risiko",
  [
    cc(
      "Was ist Data-Mining?",
      "Die automatisierte Analyse großer Datenbestände, um Muster zu finden",
      ["Das Löschen alter Daten", "Das Verschlüsseln von Passwörtern"],
      "Programme durchsuchen viele Daten nach Zusammenhängen.",
      "Es geht um große Datenmengen und Muster.",
    ),
    cc(
      "Welcher Einsatz von Data-Mining ist eine Chance für viele?",
      "Verkehrsbetriebe planen mit zusammengefassten Fahrgastzahlen bessere Fahrpläne.",
      ["Eine Firma erstellt heimlich Profile einzelner Jugendlicher.", "Ein Shop zeigt jedem einen anderen Preis je nach Profil."],
      "Zusammengefasste Daten nützen allen, ohne Einzelne zu erkennen.",
      "Wer hat einen Nutzen, und wird jemand erkennbar?",
    ),
    cc(
      "Warum sind kombinierte Daten riskanter als einzelne Angaben?",
      "Aus der Kombination entsteht ein genaues Profil einer Person.",
      ["Kombinierte Daten sind automatisch anonym.", "Kombinierte Daten werden sofort gelöscht."],
      "Erst die Verknüpfung verrät etwa Tagesablauf oder Gesundheit.",
      "Was weiß man mehr, wenn man zwei Spuren verbindet?",
    ),
  ],
  [
    cc(
      "Eine Versicherung möchte Fitness-App-Daten nutzen, um Beiträge pro Person festzulegen. Welche gesellschaftliche Auswirkung ist zu bedenken?",
      "Menschen mit Krankheiten oder ohne App könnten benachteiligt werden.",
      ["Alle zahlen dadurch sicher weniger.", "Es gibt keine Auswirkungen, weil Fitness privat ist."],
      "Data-Mining kann zu Ungleichbehandlung führen. Das betrifft nicht nur Einzelne, sondern das Zusammenleben.",
      "Wer könnte einen Nachteil haben?",
    ),
    cc(
      "Eine Bank erkennt mit Data-Mining ungewöhnliche Kartenzahlungen und sperrt die Karte vorsorglich. Wie bewertest du das?",
      "Eine Chance für Kundinnen und Kunden, solange nur die nötigen Daten für diesen Zweck genutzt werden",
      ["Immer unzulässig, weil Daten ausgewertet werden", "Unbedenklich, auch wenn die Bank die Daten verkauft"],
      "Bewerte nach Zweck, Nutzen, Personenbezug und Weitergabe.",
      "Welcher Zweck, welcher Nutzen, welche Grenzen?",
    ),
    cc(
      "Eine Stadt will Bewegungsdaten aller Handys dauerhaft personenbezogen speichern, um Straftaten vorherzusagen. Was spricht dagegen?",
      "Alle würden ohne Anlass überwacht; das greift stark in die Persönlichkeitsrechte ein.",
      ["Nichts, mehr Daten machen Vorhersagen immer richtig.", "Handys erzeugen keine Bewegungsdaten."],
      "Hier stehen öffentliches Interesse und Persönlichkeitsrechte gegeneinander. Eine anlasslose Massenspeicherung wiegt besonders schwer.",
      "Wen betrifft die Speicherung, und gibt es einen Anlass?",
    ),
  ],
);

// ─── Stage ────────────────────────────────────────────────────────────────

const lawRule =
  "Personenbezogene Daten zu verarbeiten ist verboten, außer eine Einwilligung, ein Vertrag oder ein Gesetz erlaubt es. Betroffene haben unter anderem das Recht auf Auskunft, Berichtigung und Löschung.";
const everydayRule =
  "In einer Datenbank mit vielen Benutzern bekommt jede Rolle nur die Zugriffsrechte, die ihre Aufgabe verlangt. Prüfe vor der Nutzung eines Dienstes, welche Daten er wozu verlangt.";
const miningRule =
  "Data-Mining findet Muster in großen Datenbeständen. Zusammengefasst kann es allen nutzen. Werden die Daten einer Person kombiniert, entstehen genaue Profile mit Risiken für Einzelne und die Gesellschaft.";

export const STAGE_DATENSCHUTZ: Stage = {
  id,
  module,
  stageNumber: 4,
  icon: "🔐",
  accent: "#be123c",
  title: "Datenschutz",
  subtitle: "Persönliche Daten schützen und Datennutzung bewerten",
  badgeTitle: "Datenschutzprofi",
  lehrplanLabel: "Inf9 LB 4 · ca. 6 Std.",
  lessons: [
    lesson(id, module, 1, {
      id: "inf9-datenschutzrecht",
      title: "Datenschutz: Zweck, Grundsätze und Rechte",
      subtitle: "Persönlichkeitsrechte zwischen privaten, wirtschaftlichen und öffentlichen Interessen",
      why: "Über dich werden ständig Daten gespeichert. Datenschutzgesetze legen fest, wer was darf und welche Rechte du hast.",
      html: explain(
        [
          "<strong>Datenschutz</strong> schützt nicht die Daten selbst, sondern die Menschen, um die es geht. Jede Person soll grundsätzlich selbst bestimmen, wer was über sie weiß. <strong>Personenbezogene Daten</strong> sind alle Angaben, die sich einer Person zuordnen lassen, etwa Name, Adresse, Fotos, Standort oder Noten. Geregelt wird das in der EU durch die Datenschutz-Grundverordnung (DSGVO), ergänzt durch deutsche und bayerische Datenschutzgesetze.",
          "Ein zentraler Grundsatz ist das <strong>Verbotsprinzip mit Erlaubnisvorbehalt</strong>: Personenbezogene Daten zu verarbeiten ist verboten, außer es gibt eine Erlaubnis, etwa eine freiwillige Einwilligung, einen Vertrag oder ein Gesetz. Weitere Grundsätze sind die <strong>Zweckbindung</strong> (Daten nur für den angegebenen Zweck verwenden) und die <strong>Datenminimierung</strong> (nur so viele Daten wie nötig erheben).",
          "Betroffene haben Rechte: Sie können <strong>Auskunft</strong> verlangen, welche Daten über sie gespeichert sind, falsche Daten <strong>berichtigen</strong> und nicht mehr benötigte <strong>löschen</strong> lassen, eine Einwilligung widerrufen und der Verarbeitung widersprechen. Persönlichkeitsrechte stehen oft in einem Spannungsfeld mit wirtschaftlichen Interessen von Firmen oder mit öffentlichen Interessen wie der Fahndung nach Straftätern. Gesetze wägen diese Interessen ab und erlauben Eingriffe nur in festgelegten Grenzen.",
        ],
        "<p>Eine Fahndung zeigt das Spannungsfeld: Die Polizei darf auf Grundlage eines Gesetzes Daten über Verdächtige erheben und bei schweren Straftaten unter strengen Voraussetzungen sogar ein Foto veröffentlichen, weil die Sicherheit aller ein wichtiges öffentliches Interesse ist. Daten unbeteiligter Personen darf sie dabei nicht beliebig sammeln und speichern.</p>",
        lawRule,
      ),
      rule: lawRule,
      terms: [
        ["Datenschutz", "Schutz der Menschen vor Missbrauch ihrer personenbezogenen Daten", "Jede Person soll selbst bestimmen, wer was über sie weiß."],
        ["Verbotsprinzip mit Erlaubnisvorbehalt", "Verarbeitung verboten, außer Einwilligung, Vertrag oder Gesetz erlauben sie", "Zentraler Grundsatz der Datenschutzgesetze"],
        ["Rechte von Betroffenen", "Auskunft, Berichtigung, Löschung, Widerruf, Widerspruch", "Gelten gegenüber Firmen, Vereinen und Behörden."],
      ],
      quiz: [
        "Was besagt das Verbotsprinzip mit Erlaubnisvorbehalt?",
        "Personenbezogene Daten dürfen nur verarbeitet werden, wenn eine Erlaubnis vorliegt.",
        "Alles ist erlaubt, bis es ausdrücklich verboten wird.",
        "Personenbezogene Daten dürfen nie verarbeitet werden.",
        "Grundsätzlich gilt ein Verbot. Eine Einwilligung, ein Vertrag oder ein Gesetz kann die Verarbeitung erlauben.",
      ],
      lab: permissionLab(),
      exercises: [subjectRights, permission],
    }),
    lesson(id, module, 2, {
      id: "inf9-datenschutz-alltag",
      title: "Verantwortungsvoll im Netz",
      subtitle: "Datenbankgestützte Dienste, viele Benutzer und Identitätsdiebstahl",
      why: "Hinter jedem Konto in einem Portal oder Messenger steht eine Datenbank. Wer weiß, wie sie arbeitet, kann die eigenen Daten besser schützen.",
      html: explain(
        [
          "Soziale Netzwerke, Messenger, Onlineshops und Lernplattformen sind <strong>datenbankgestützte Dienste</strong>: Alles, was du einträgst, hochlädst oder anklickst, landet als Datensatz in Tabellen. Viele Dienste sind kostenlos, weil sie mit diesen Daten Geld verdienen, etwa durch gezielte Werbung. Wäge deshalb nach Kriterien ab: Welche Daten verlangt der Dienst? Wozu? Wer kann sie sehen? Kann ich sie wieder löschen?",
          "Mit einer Datenbank arbeiten oft viele Menschen gleichzeitig. Bei dieser <strong>Mehrbenutzerproblematik</strong> muss geregelt sein, wer welche Daten lesen oder ändern darf. Das Datenbankmanagementsystem vergibt dazu <strong>Zugriffsrechte</strong>. Nach dem Grundsatz der Datenminimierung bekommt jede Rolle nur die Rechte, die sie für ihre Aufgabe braucht.",
          "Werden Daten missbraucht, kann es zum <strong>Identitätsdiebstahl</strong> kommen: Jemand nutzt deinen Namen, deine Zugangsdaten oder Fotos, um in deinem Namen einzukaufen, Nachrichten zu schicken oder dich bloßzustellen. Schütze dich mit langen, unterschiedlichen Passwörtern, Zwei-Faktor-Anmeldung, sparsamen Profilangaben und Vorsicht bei Links in Nachrichten. Digitale Medien wirken auch auf dich und die Gesellschaft: Ständige Erreichbarkeit, Vergleiche mit anderen und personalisierte Inhalte beeinflussen Stimmung, Meinungen und deine Zeit.",
        ],
        "<p>In der Vereinsdatenbank arbeiten Mitglieder, eine Trainerin und der Kassenwart. Die Trainerin braucht für Absagen die Telefonnummern, aber keine Bankverbindungen. Der Kassenwart braucht die Bankverbindungen für die Lastschrift, aber keine Telefonnummern. Jedes Mitglied sieht nur die eigenen Daten.</p>",
        everydayRule,
      ),
      rule: everydayRule,
      terms: [
        ["Datenbankgestützter Dienst", "Portal, Netzwerk oder Messenger mit Datenbank im Hintergrund", "Speichert Eingaben, Uploads und Klicks."],
        ["Zugriffsrechte", "Wer darf welche Daten lesen oder ändern?", "Werden vom Datenbankmanagementsystem verwaltet."],
        ["Identitätsdiebstahl", "Missbrauch fremder Daten, um in deren Namen zu handeln", "Schutz: eigene Passwörter je Dienst, Zwei-Faktor-Anmeldung"],
      ],
      quiz: [
        "Warum sollte in einer Schuldatenbank nicht jede Lehrkraft die Gesundheitsdaten aller Schülerinnen und Schüler sehen?",
        "Jede Rolle soll nur die Daten sehen, die sie für ihre Aufgabe braucht.",
        "Weil eine Datenbank immer nur eine Person gleichzeitig zulässt.",
        "Weil Lehrkräfte keine Datenbanken benutzen dürfen.",
        "Das ist der Grundsatz der Datenminimierung, umgesetzt durch Zugriffsrechte im Datenbanksystem.",
      ],
      lab: rightsLab(),
      exercises: [accessRights, safeOnline],
    }),
    lesson(id, module, 3, {
      id: "inf9-data-mining",
      title: "Data-Mining: Chancen und Risiken",
      subtitle: "Was große Datenbestände über uns verraten",
      why: "Aus vielen harmlosen Daten kann eine automatische Analyse überraschend genaue Schlüsse ziehen, zum Nutzen oder zum Schaden.",
      html: explain(
        [
          "<strong>Data-Mining</strong> ist die automatisierte Analyse großer Datenbestände, um darin Muster und Zusammenhänge zu finden. Programme durchsuchen etwa Millionen von Einkäufen, Standorten oder Klicks und erkennen, was häufig zusammen vorkommt.",
          "Das bietet <strong>Chancen</strong>: Verkehrsbetriebe planen Fahrpläne nach der tatsächlichen Auslastung, Forschende erkennen Krankheitsmuster früher, Banken entdecken verdächtige Kartenzahlungen. Oft genügen dafür zusammengefasste, anonymisierte Daten.",
          "Es birgt aber auch <strong>Risiken</strong>: Kombiniert man einzelne, harmlos wirkende Daten einer Person, entsteht ein genaues Profil, etwa über Wohnort, Tagesablauf, Gesundheit oder politische Einstellung. Solche Profile können für Werbung, unterschiedliche Preise oder Benachteiligung genutzt werden und lassen sich kaum zurückholen. Gesellschaftlich stellt sich die Frage, wie viel Überwachung und Vorhersage wir zulassen wollen. Bewerte jeden Einsatz nach Zweck, Nutzen, Personenbezug und den Folgen für Einzelne und die Gesellschaft.",
        ],
        "<p>Eine Fitness-App zeichnet Laufstrecken auf. Zusammengefasst und anonymisiert zeigen die Daten einer Stadt, wo Radwege fehlen. Werden dieselben Daten pro Person ausgewertet und mit Uhrzeiten verknüpft, verraten sie, wo jemand wohnt und wann die Wohnung leer ist.</p>",
        miningRule,
      ),
      rule: miningRule,
      terms: [
        ["Data-Mining", "Automatisierte Analyse großer Datenbestände", "Sucht Muster und Zusammenhänge."],
        ["Profilbildung", "Kombination vieler Daten einer Person", "Verrät mehr als jede einzelne Angabe."],
        ["Anonymisierung", "Daten so zusammenfassen, dass keine Person erkennbar ist", "Senkt das Risiko, wenn sie wirklich gelingt."],
      ],
      quiz: [
        "Warum ist die Kombination von Standortdaten und Nutzungszeiten riskanter als jede Quelle allein?",
        "Zusammen verraten sie den Tagesablauf, etwa wann niemand zu Hause ist.",
        "Zwei Quellen zusammen sind immer anonym.",
        "Kombinierte Daten werden automatisch gelöscht.",
        "Data-Mining gewinnt gerade aus Kombinationen neue Informationen, die keine Quelle allein enthält.",
      ],
      lab: miningLab(),
      exercises: [inference, chanceRisk],
    }),
  ],
};
