import { R } from "../data/rechtsstand";
import type { Lesson } from "../model/types";
import { safety } from "./safety";

/** Lernbereich 4 · Das Pflegesystem nutzen (concept, section 5.3). Amounts, periods and thresholds come from `R` only. */
export const LB4_LESSONS: readonly Lesson[] = [
  {
    id: "pflegegrad-beantragen",
    lb: 4,
    title: "Den Pflegegrad beantragen",
    subtitle: "Was gemessen wird und wie ihr euch vorbereitet",
    intro:
      "Hilde, 91, lebt allein. Morgens hilft eine Nachbarin beim Waschen und Anziehen. „Einen Pflegegrad bekommt man doch nur, wenn man richtig krank ist“, sagt Hilde. Renate hat Hildes Vollmacht, ruft bei der Pflegekasse an und sagt einen einzigen Satz. Damit ist der Antrag gestellt.",
    paragraphs: [
      {
        text: `Ein Pflegegrad richtet sich nicht nach der Diagnose. Gefragt wird, was jemand ohne Hilfe einer anderen Person schafft. Zwei Menschen mit derselben Krankheit können deshalb verschiedene Pflegegrade haben. Die Einschränkung muss gesundheitliche Gründe haben und voraussichtlich mindestens ${R.pflegeMindestdauer} dauern. Diese Prognose soll ab dem ${R.stichtag} strenger werden, mehr dazu weiter unten.`,
        claims: [
          {
            statement: `Pflegebedürftig ist, wer aus gesundheitlichen Gründen in der Selbständigkeit beeinträchtigt ist und deshalb Hilfe durch andere braucht, voraussichtlich für mindestens ${R.pflegeMindestdauer} (Fassung bis zum ${R.letzterAlterTag}).`,
            kind: "law",
            refs: ["sgb11-14"],
          },
        ],
      },
      {
        text: "Für den Antrag genügt ein Anruf oder eine E-Mail bei der Pflegekasse. Sie gehört zur Krankenkasse deiner Eltern. Schieb es nicht auf, denn Leistungen gibt es frühestens ab dem Monat des Antrags. Rufst du für deine Eltern an, brauchst du eine Vollmacht. Bei privat Versicherten ist die private Pflegeversicherung zuständig.",
        claims: [
          {
            statement: "Leistungen gibt es nur auf Antrag. Wird er erst in einem späteren Monat als dem Eintritt der Pflegebedürftigkeit gestellt, beginnen sie mit dem Monat des Antrags.",
            kind: "law",
            refs: ["sgb11-33"],
          },
          {
            statement: "Eine formlose Mitteilung per Anruf oder E-Mail reicht als Antrag. Angehörige brauchen dafür eine Vollmacht.",
            kind: "recommendation",
            refs: ["gb-begutachtung", "md-begutachtung"],
          },
        ],
      },
      {
        text: `Danach meldet sich der Medizinische Dienst und kommt meist nach Hause. Er sieht sich sechs Bereiche an und vergibt Punkte. Die Bereiche zählen verschieden viel: ${R.gewichte}. Bei Verstehen und Verhalten zählt nur der höhere Wert. Nach Einkaufen, Putzen und Wegen außer Haus wird auch gefragt. Für den Pflegegrad zählt das aber nicht.`,
        claims: [
          {
            statement: `Die Gewichtung der Bereiche: ${R.gewichte}. Haushaltsführung und Aktivitäten außer Haus gehen nicht in die Rechnung ein.`,
            kind: "law",
            refs: ["sgb11-anlage2", "sgb11-15"],
          },
        ],
      },
      {
        text: "Bereite den Termin vor. Schreib vorher über längere Zeit auf, wobei Hilde Hilfe braucht, wie oft und von wem. Nicht „Hilde hat Arthrose“, sondern „Beim Anziehen der Strümpfe hilft jeden Morgen die Nachbarin“. Räumt nicht extra auf, beschönigt nichts und übertreibt nichts. Viele Menschen zeigen sich an diesem Tag von ihrer besten Seite. Deshalb sollte dabei sein, wer am meisten hilft.",
        claims: [
          {
            statement: "Empfohlen werden ein Pflegetagebuch, eine wahrheitsgemäße Schilderung ohne Beschönigen und die Anwesenheit der Person, die hauptsächlich pflegt.",
            kind: "recommendation",
            refs: ["gb-begutachtung", "md-begutachtung"],
          },
        ],
      },
      {
        text: `Die Pflegekasse schickt den Bescheid samt Gutachten. In der Regel muss sie das innerhalb von ${R.bescheidFrist} tun. Von ${R.bescheidAusnahme} soll diese Frist nicht gelten, außer die Entscheidung ist besonders dringend. Passt der Bescheid nicht zu eurem Alltag, vergleicht das Gutachten mit euren Notizen. Ihr könnt innerhalb ${R.widerspruchFrist} Widerspruch einlegen, und zwar schriftlich. Eine einfache E-Mail reicht nicht. Die Begründung dürft ihr nachreichen.`,
        claims: [
          {
            statement: `Die Pflegekasse teilt ihre Entscheidung spätestens ${R.bescheidFristAkk} nach Eingang des Antrags schriftlich mit.`,
            kind: "law",
            refs: ["sgb11-18c"],
          },
          {
            statement: `Nach dem Gesetzesbeschluss ist diese Frist von ${R.bescheidAusnahme} unbeachtlich, außer bei besonders dringlichem Entscheidungsbedarf.`,
            kind: "law",
            refs: ["pnog-727"],
          },
          {
            statement: `Der Widerspruch ist innerhalb ${R.widerspruchFrist} nach Bekanntgabe des Bescheids schriftlich oder zur Niederschrift bei der Pflegekasse einzulegen.`,
            kind: "law",
            refs: ["sgg-84", "gb-widerspruch"],
          },
        ],
      },
      {
        text: `Zum ${R.stichtag} sollen sich die Punktgrenzen ändern. ${R.pnogStand} Es zählt der Tag des Antrags: Bis zum ${R.letzterAlterTag} gelten die bisherigen Grenzen, danach die neuen. Mit demselben Hilfebedarf kann dann ein niedrigerer Pflegegrad herauskommen. Wird ein Pflegegrad später noch einmal überprüft, zählt der Tag dieser Begutachtung. Wer schon einen Pflegegrad hat, verliert ihn nicht allein wegen der neuen Grenzen. Auch die Prognose soll strenger werden: Dass die Hilfe mindestens ${R.pflegeMindestdauer} nötig ist, muss dann mit hoher Wahrscheinlichkeit zu erwarten sein, nicht mehr nur voraussichtlich. Im Labor vergleichst du beide Fassungen.`,
        claims: [
          {
            statement: "Nach dem Gesetzesbeschluss richtet sich die Einstufung nach dem Recht am Tag des Antrags, bei Wiederholungsbegutachtungen nach dem Recht am Tag der Begutachtung. Ein bestehender Pflegegrad geht nicht allein wegen der geänderten Schwellen und Punktbereiche verloren.",
            kind: "law",
            refs: ["pnog-727"],
          },
          {
            statement: `Nach dem Gesetzesbeschluss genügt es ab ${R.stichtag} nicht mehr, dass die Pflegebedürftigkeit voraussichtlich mindestens ${R.pflegeMindestdauer} dauert. Es muss mit hoher Wahrscheinlichkeit zu erwarten sein.`,
            kind: "law",
            refs: ["pnog-727"],
          },
        ],
      },
    ],
    takeaway:
      "Der Pflegegrad misst, wobei jemand Hilfe braucht, nicht die Diagnose. Ruft früh bei der Pflegekasse an, führt ein Pflegetagebuch, beschönigt nichts und prüft den Bescheid. Die Selbstversorgung zählt am meisten.",
    safetyNotes: safety("losingControl", "onCall"),
    safetyFirst: true,
    figureId: "care-day",
    lab: "grade-lab",
    quiz: {
      question: "Der Medizinische Dienst fragt, wie es Hilde geht. Welche Antwort hilft bei der Einstufung am meisten?",
      answer: "„Beim Waschen und Anziehen hilft jeden Morgen jemand, essen kann Hilde allein.“",
      wrong: [
        "„Hilde hat Arthrose, Bluthochdruck und Osteoporose, das steht in jedem Arztbrief.“",
        "„Eigentlich geht es ganz gut, heute früh hat Hilde sich allein fertig gemacht.“",
      ],
      explanation:
        "Die Antwort sagt genau, wobei Hilfe nötig ist, wie oft und wobei nicht. Eine Liste von Diagnosen sagt darüber nichts. Und ein guter Tag darf den gewöhnlichen Alltag nicht verdecken.",
    },
    workshop: {
      kind: "classify",
      title: "Was zählt für den Pflegegrad?",
      instruction: "Ordne jede Beobachtung dem passenden Bereich zu.",
      categories: ["Selbstversorgung", "Ein anderer Bereich, der zählt", "Zählt für den Pflegegrad nicht"],
      entries: [
        {
          text: "Beim Duschen muss jemand Hilde den Rücken waschen und beim Aussteigen helfen.",
          target: 0,
          feedback: "Körperpflege gehört zur Selbstversorgung, dem Bereich mit dem größten Gewicht.",
        },
        {
          text: "Bei Mehmet muss das Essen klein geschnitten auf dem Teller liegen.",
          target: 0,
          feedback: "Auch Essen und Trinken gehören zur Selbstversorgung.",
        },
        {
          text: "Die Tabletten legt die Nachbarin bereit und achtet darauf, dass Hilde sie nimmt.",
          target: 1,
          feedback: "Das ist der Umgang mit Krankheit und Behandlung. Auch er bringt Punkte.",
        },
        {
          text: "Hilde weiß am Nachmittag oft nicht, welcher Tag ist und ob schon gegessen wurde.",
          target: 1,
          feedback: "Das gehört zum Verstehen und Erinnern.",
        },
        {
          text: "Die Fenster putzt seit Jahren die Nachbarin.",
          target: 2,
          feedback: "Haushaltsführung wird erfragt, geht aber nicht in die Rechnung ein.",
        },
        {
          text: "In drei Arztbriefen steht „Arthrose“.",
          target: 2,
          feedback: "Eine Diagnose allein bringt keine Punkte. Wichtig ist, wobei Hilde deshalb Hilfe braucht.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Renate hat notiert: „Hilde hat Arthrose in den Händen und schläft schlecht.“ Mach daraus zwei Einträge für das Pflegetagebuch. Erfinde passende Einzelheiten.",
        hints: [
          "Was kann Hilde wegen der Hände nicht allein?",
          "Wer hilft, wann und wie oft?",
          "Muss nachts jemand kommen, und wozu?",
        ],
        model:
          "Morgens um halb acht: Knöpfe und Strümpfe gehen nicht, die Nachbarin zieht Hilde an, jeden Tag, etwa zwanzig Minuten. Nachts gegen zwei: Hilde ist wach und unruhig und ruft Renate an, in dieser Woche dreimal, jedes Mal etwa zehn Minuten.",
        criteria: [
          "Beide Einträge sagen, wobei Hilde Hilfe braucht.",
          "Es steht dabei, wann und wie oft das vorkommt.",
          "Keiner der Einträge besteht nur aus einer Diagnose.",
        ],
      },
      2: {
        prompt:
          "Im Bescheid steht: „Anziehen: überwiegend selbständig.“ Im Tagebuch steht, dass Hilde jeden Morgen beim Anziehen Hilfe hat. Schreib einen kurzen Widerspruch mit Begründung und nenn, was du beilegst.",
        hints: [
          "Der erste Satz muss klar sagen, dass du Widerspruch einlegst, und wogegen.",
          "Welche Stelle im Gutachten passt nicht zu welcher Stelle im Tagebuch?",
          "Auf welchem Weg schickst du das Schreiben?",
        ],
        model:
          "Hiermit lege ich für Hilde, deren Vollmacht beiliegt, Widerspruch gegen den Bescheid vom 4. März ein. Das Gutachten nennt das Anziehen „überwiegend selbständig“. Das stimmt nicht mit dem Alltag überein: Laut Pflegetagebuch zieht die Nachbarin Hilde jeden Morgen Strümpfe, Hose und Bluse an. Ich bitte um eine neue Prüfung. Anlagen: Vollmacht, Kopie des Pflegetagebuchs, Bestätigung der Nachbarin. Ich schicke den Brief unterschrieben als Einschreiben und notiere die Frist.",
        criteria: [
          "Der Widerspruch ist eindeutig und nennt den Bescheid.",
          "Du stellst das Gutachten einer genauen Beobachtung gegenüber.",
          "Du wählst einen schriftlichen Weg und achtest auf die Frist.",
        ],
      },
    },
  },
  {
    id: "leistungen-kombinieren",
    lb: 4,
    title: "Leistungen kombinieren",
    subtitle: "Geld, Pflegedienst, Tagespflege, Entlastung und Vertretung",
    intro:
      "Ayşe pflegt Mehmet, Pflegegrad 3. Jeden Monat kommt Pflegegeld. Dass die Kasse daneben auch Tagespflege bezahlt, ohne das Geld zu kürzen, hat in der Familie noch niemand gehört. „Dann hätte ich ja einen Tag für mich“, sagt Ayşe.",
    paragraphs: [
      {
        text: `Ab Pflegegrad 2 gibt es zwei Grundformen. Pflegegeld bekommt Mehmet, wenn Ayşe und Toni die Pflege selbst übernehmen: bei Pflegegrad 3 sind das ${R.geld3} im Monat. Für einen Pflegedienst zahlt die Kasse bis zu ${R.dienst3}. Beides lässt sich mischen. Braucht ihr 40 % des Betrags für den Dienst auf, bleiben 60 % des Pflegegelds. An die Aufteilung seid ihr ${R.kombiBindung} gebunden.`,
        claims: [
          {
            statement: `Pflegegeld im Monat: Pflegegrad 2 ${R.geld2}, Pflegegrad 3 ${R.geld3}, Pflegegrad 4 ${R.geld4}, Pflegegrad 5 ${R.geld5}.`,
            kind: "law",
            refs: ["sgb11-37"],
          },
          {
            statement: `Pflegedienst (Sachleistung) im Monat: Pflegegrad 2 bis zu ${R.dienst2}, Pflegegrad 3 bis zu ${R.dienst3}, Pflegegrad 4 bis zu ${R.dienst4}, Pflegegrad 5 bis zu ${R.dienst5}.`,
            kind: "law",
            refs: ["sgb11-36", "bmg-leistungen"],
          },
          {
            statement: "Wer den Betrag für den Pflegedienst nur teilweise nutzt, bekommt anteilig Pflegegeld.",
            kind: "law",
            refs: ["sgb11-38"],
          },
        ],
      },
      {
        text: `Die Tagespflege kommt obendrauf. Mehmet wird morgens abgeholt, verbringt den Tag mit anderen und ist am Abend wieder zu Hause. Bei Pflegegrad 3 zahlt die Kasse dafür bis zu ${R.tag3} im Monat, Fahrdienst eingeschlossen. Pflegegeld und Pflegedienst werden deswegen nicht gekürzt. Fragt die Einrichtung, was ihr selbst zahlt, zum Beispiel für das Essen.`,
        claims: [
          {
            statement: `Tagespflege gibt es ab Pflegegrad 2 zusätzlich zu Pflegegeld und Pflegedienst, ohne Anrechnung: bis zu ${R.tag2}, ${R.tag3}, ${R.tag4} oder ${R.tag5} im Monat (Pflegegrad 2 bis 5). Die Beförderung gehört dazu.`,
            kind: "law",
            refs: ["sgb11-41"],
          },
        ],
      },
      {
        text: `Der Entlastungsbetrag ist kein Geld auf das Konto. Ihr reicht Rechnungen ein, zum Beispiel für eine anerkannte Alltagshilfe oder eine Betreuungsgruppe. Bis zum ${R.letzterAlterTag} sind es bis zu ${R.entlastungAlt}, für alle Pflegegrade zu Hause. Ab dem ${R.stichtag} sind für Pflegegrad 2 bis 5 bis zu ${R.entlastungNeu} vorgesehen. Wer am letzten Tag des alten Rechts schon Pflegegrad 1 hatte, darf den Betrag bis zum ${R.entlastungGrad1Bis} weiter nutzen. ${R.pnogStand}`,
        claims: [
          {
            statement: `Bis zum ${R.letzterAlterTag} gilt: bis zu ${R.entlastungAlt}, zweckgebunden und gegen Belege, für alle Pflegegrade in häuslicher Pflege.`,
            kind: "law",
            refs: ["sgb11-45b"],
          },
          {
            statement: `Nach dem Gesetzesbeschluss gilt ab ${R.stichtag}: bis zu ${R.entlastungNeu} für Pflegegrad 2 bis 5, mit einer Übergangsregel für Pflegegrad 1.`,
            kind: "law",
            refs: ["pnog-727"],
          },
        ],
      },
      {
        text: `Auch Ayşe braucht Urlaub, und auch Ayşe wird einmal krank. Dafür gibt es ab Pflegegrad 2 bis zu ${R.vertretung}, für Ersatzpflege zu Hause, auch stundenweise, oder für Kurzzeitpflege in einer Einrichtung. Springen nahe Verwandte ein, zahlt die Kasse meist weniger. Ab dem ${R.stichtag} soll der Topf Überbrückungsbetrag heißen. Für Ersatzpflege zu Hause steht dann nur ein Teil bereit, je nach Pflegegrad bis zu ${R.vertretungNeu2} bis ${R.vertretungNeu5}. Bei tage- oder wochenweiser Vertretung läuft die Hälfte des Pflegegelds weiter, für bis zu ${R.vertretungDauer} im Jahr. Fällt Ayşe an einem Tag für weniger als ${R.vertretungStundenweise} aus, wird das Pflegegeld nicht gekürzt.`,
        claims: [
          {
            statement: `Für Verhinderungs- und Kurzzeitpflege steht ab Pflegegrad 2 ein Gemeinsamer Jahresbetrag bereit: bis zu ${R.vertretung}.`,
            kind: "law",
            refs: ["sgb11-42a", "sgb11-39", "gb-verhinderung"],
          },
          {
            statement: `Während Verhinderungs- und Kurzzeitpflege wird die Hälfte des bisherigen Pflegegelds weitergezahlt, jeweils für bis zu ${R.vertretungDauer} im Kalenderjahr.`,
            kind: "law",
            refs: ["sgb11-37"],
          },
          {
            statement: `Ist die Pflegeperson nur stundenweise und weniger als ${R.vertretungStundenweise} am Tag verhindert, wird das Pflegegeld nicht gekürzt.`,
            kind: "recommendation",
            refs: ["gb-verhinderung"],
          },
          {
            statement: `Nach dem Gesetzesbeschluss tritt ab ${R.stichtag} ein Überbrückungsbetrag in gleicher Höhe an diese Stelle. Für die Verhinderungspflege darf davon nur ein Teil verwendet werden.`,
            kind: "law",
            refs: ["pnog-727"],
          },
        ],
      },
      {
        text: `Niemand muss das allein sortieren. Wer Leistungen bekommt, hat Anspruch auf kostenlose Pflegeberatung, auf Wunsch zu Hause und auch zusammen mit Angehörigen. Stellen in eurer Nähe zeigt die Datenbank der Stiftung ZQP. Pflegekurse für Angehörige kosten ebenfalls nichts. Und eine Pflicht gibt es: Wer ab Pflegegrad 2 Pflegegeld bekommt, muss ${R.beratungTakt} einen Beratungsbesuch abrufen. Sonst kürzt die Kasse das Geld.`,
        claims: [
          {
            statement: "Wer Leistungen der Pflegeversicherung erhält, hat Anspruch auf individuelle Pflegeberatung.",
            kind: "law",
            refs: ["sgb11-7a", "gkv-beratung", "zqp-beratung"],
          },
          {
            statement: "Die Pflegekassen führen für Angehörige unentgeltlich Pflegekurse durch, auf Wunsch auch zu Hause.",
            kind: "law",
            refs: ["sgb11-45"],
          },
          {
            statement: `Bei Pflegegeld ab Pflegegrad 2 ist ${R.beratungTakt} ein Beratungsbesuch abzurufen. Unterbleibt er, wird das Pflegegeld angemessen gekürzt.`,
            kind: "law",
            refs: ["sgb11-37"],
          },
        ],
      },
    ],
    takeaway:
      "Pflegegeld und Pflegedienst lassen sich mischen, Tagespflege kommt ohne Kürzung dazu. Für Urlaub und Krankheit gibt es Vertretung, für Alltagshilfe den Entlastungsbetrag. Holt euch Pflegeberatung, sie ist kostenlos.",
    safetyNotes: safety("losingControl", "onCall"),
    safetyFirst: true,
    figureId: "week-bricks",
    quiz: {
      question: "Mehmet bekommt Pflegegeld. Ayşe möchte, dass Mehmet dienstags in die Tagespflege geht. Was passiert mit dem Pflegegeld?",
      answer: "Es bleibt gleich, denn die Tagespflege wird aus einem eigenen Topf bezahlt.",
      wrong: [
        "Es wird anteilig gekürzt, so wie beim Einsatz eines Pflegedienstes zu Hause.",
        "Es fällt ganz weg, sobald Mehmet regelmäßig außer Haus betreut wird.",
      ],
      explanation:
        "Tagespflege gibt es zusätzlich zu Pflegegeld und Pflegedienst, ohne Anrechnung. Anteilig weniger Pflegegeld gibt es nur, wenn ihr den Betrag für den Pflegedienst nutzt.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Baustein passt?",
      instruction: "Ordne jedem Wunsch den passenden Baustein zu.",
      categories: ["Pflegedienst", "Tagespflege", "Entlastungsbetrag", "Ersatz- oder Kurzzeitpflege"],
      entries: [
        {
          text: "Das Duschen schafft Ayşe mit Mehmet nicht mehr allein. Morgens soll eine Fachkraft kommen.",
          target: 0,
          feedback: "Körperpflege zu Hause übernimmt der Pflegedienst. Das Pflegegeld wird dann anteilig weniger.",
        },
        {
          text: "Dienstags und donnerstags soll Mehmet abgeholt werden und unter Menschen sein.",
          target: 1,
          feedback: "Das leistet die Tagespflege, samt Fahrt hin und zurück.",
        },
        {
          text: "Eine anerkannte Alltagsbegleitung geht freitags mit Mehmet spazieren.",
          target: 2,
          feedback: "Dafür reicht ihr die Rechnung beim Entlastungsbetrag ein.",
        },
        {
          text: "Ayşe fährt im Juni eine Woche ans Meer.",
          target: 3,
          feedback: "Urlaub ist ein anerkannter Grund für eine Vertretung.",
        },
        {
          text: "Ayşe liegt mit Grippe im Bett und kann nicht helfen.",
          target: 3,
          feedback: `Auch bei Krankheit zahlt die Kasse eine Vertretung. Der Antrag geht noch nachträglich mit den Belegen, ${R.vertretungAntrag}.`,
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Ayşe sagt: „Tagespflege können wir uns nicht leisten, dann ist ja das Pflegegeld weg.“ Erklär Ayşe in einfachen Worten, wie es wirklich ist und was ihr noch fragen müsst.",
        hints: [
          "Wird das Pflegegeld durch Tagespflege weniger?",
          "Welche Kosten bleiben trotzdem bei der Familie?",
          "Wer rechnet das mit euch kostenlos durch?",
        ],
        model:
          "Das Pflegegeld bleibt. Für die Tagespflege gibt es einen eigenen Betrag, der dazukommt, und die Fahrt ist mit drin. Selbst zahlen müssen wir wahrscheinlich das Essen und einen Teil der Kosten für das Haus. Wie viel das ist, fragen wir bei der Einrichtung. Am Montag rufe ich bei der Pflegeberatung an. Die rechnet das mit uns durch und kostet nichts.",
        criteria: [
          "Du sagst klar, dass das Pflegegeld nicht gekürzt wird.",
          "Du nennst, dass ein Eigenanteil bleiben kann.",
          "Du nennst eine Stelle, die kostenlos berät.",
        ],
      },
      2: {
        prompt:
          "Bau eine Woche für Mehmet: Ayşe braucht zwei freie Vormittage, Toni hat Schichtdienst und am Wochenende manchmal frei. Verwende drei oder mehr Bausteine und schreib dazu, wer den Plan prüft, wenn etwas ausfällt.",
        hints: [
          "Fang mit dem an, was Ayşe am meisten erschöpft.",
          "Welcher Baustein kürzt das Pflegegeld, welcher nicht?",
          "Was passiert, wenn Ayşe krank wird?",
        ],
        model:
          "Montag, Mittwoch, Freitag morgens: Pflegedienst zum Duschen. Dienstag und Donnerstag: Tagespflege, da hat Ayşe die Vormittage frei. Freitagnachmittag: Alltagsbegleitung über den Entlastungsbetrag. Sonntag, wenn frei ist: Toni kocht und bleibt bis abends. Wird Ayşe krank, ruft Toni zuerst den Pflegedienst an und dann die Einrichtung für Kurzzeitpflege, die Nummern hängen am Kühlschrank. Nach vier Wochen gehen wir den Plan mit der Pflegeberatung durch.",
        criteria: [
          "Mindestens drei Bausteine stehen an bestimmten Tagen.",
          "Ayşe hat zwei freie Vormittage.",
          "Es gibt einen Plan für den Ausfall und einen Zeitpunkt zum Prüfen.",
        ],
      },
    },
  },
  {
    id: "beruf-und-pflege",
    lb: 4,
    title: "Im Beruf bleiben",
    subtitle: "Auszeit, Teilzeit und Schutz für die Rente",
    intro:
      "Walter ist gestürzt und soll am Freitag aus der Klinik nach Hause. Kim arbeitet in einem Betrieb mit zwölf Beschäftigten, vierhundert Kilometer entfernt. „Dann kündige ich eben“, denkt Kim in der ersten Nacht. Am Morgen fragt eine Kollegin: „Weißt du, was dir zusteht?“",
    paragraphs: [
      {
        text: "Kündigen lässt sich schwer rückgängig machen. Frauen in Deutschland, die Angehörige pflegten, arbeiteten seltener in Vollzeit, um etwa 4 Prozentpunkte. Der Abstand blieb über Jahre bestehen, und auf lange Sicht war ihr Stundenlohn niedriger. Eine europäische Auswertung fand einen größeren Rückgang der Berufstätigkeit, statistisch gesichert ist er nicht. Prüf deshalb zuerst die Wege, bei denen dein Arbeitsplatz bleibt.",
        claims: [
          {
            statement: "Frauen, die pflegten, arbeiteten um 4 Prozentpunkte seltener in Vollzeit und verdienten langfristig weniger pro Stunde. Eine europäische Schätzung (−14 Prozentpunkte Berufstätigkeit) ist statistisch nicht gesichert.",
            kind: "association",
            refs: ["schmitz-2017", "kolodziej-2018"],
          },
        ],
      },
      {
        text: `Für den plötzlichen Fall gibt es die kurze Auszeit. Kim darf bis zu ${R.akutTage} fehlen, um Walters Pflege zu organisieren. Dieses Recht gibt es nur für nahe Angehörige, etwa Eltern oder Schwiegereltern. Es gilt in jedem Betrieb, auch in einem kleinen, und auch, wenn der Pflegegrad noch nicht feststeht. Kim muss sofort Bescheid geben und auf Verlangen eine Bescheinigung vorlegen. Zahlt der Betrieb in dieser Zeit nicht weiter, gibt es auf Antrag Pflegeunterstützungsgeld von Walters Pflegekasse, für bis zu ${R.unterstuetzungsgeld}. Bei diesem Geld zählen die Tage aller Geschwister zusammen.`,
        claims: [
          {
            statement: `Für nahe Angehörige dürfen Beschäftigte in einer akuten Pflegesituation bis zu ${R.akutTage} fehlen, unabhängig von der Größe des Betriebs. Es genügt, dass die Pflegebedürftigkeit voraussichtlich besteht.`,
            kind: "law",
            refs: ["pflegezg-2", "pflegezg-7"],
          },
          {
            statement: `Pflegeunterstützungsgeld gleicht den Verdienst für bis zu ${R.unterstuetzungsgeld} aus, wenn der Arbeitgeber nicht weiterzahlt. Mehrere Beschäftigte teilen sich diese Tage je pflegebedürftiger Person.`,
            kind: "law",
            refs: ["sgb11-44a"],
          },
        ],
      },
      {
        text: `Für länger gibt es zwei Modelle. In der Pflegezeit steigst du bis zu ${R.pflegezeitDauer} ganz oder teilweise aus, in Betrieben mit ${R.pflegezeitAb}. In der Familienpflegezeit arbeitest du bis zu ${R.familienpflegezeitDauer} kürzer, mindestens ${R.familienpflegezeitStunden} in der Woche, in Betrieben mit ${R.familienpflegezeitAb}. Auszubildende zählen dabei nicht mit. Beides zusammen darf höchstens ${R.familienpflegezeitDauer} dauern. Ist dein Betrieb kleiner, hast du keinen Anspruch, darfst aber eine Vereinbarung beantragen. Der Betrieb muss innerhalb von ${R.antwortKleinbetrieb} antworten und ein Nein begründen.`,
        claims: [
          {
            statement: `Pflegezeit: bis zu ${R.pflegezeitDauer}, bei Arbeitgebern mit ${R.pflegezeitAb}. Ankündigung in Textform mindestens ${R.pflegezeitVorlauf} vorher.`,
            kind: "law",
            refs: ["pflegezg-3", "pflegezg-4"],
          },
          {
            statement: `Familienpflegezeit: bis zu ${R.familienpflegezeitDauer} in Teilzeit mit mindestens ${R.familienpflegezeitStunden} in der Woche, bei Arbeitgebern mit ${R.familienpflegezeitAb} ohne Auszubildende. Ankündigung mindestens ${R.familienpflegezeitVorlauf} vorher.`,
            kind: "law",
            refs: ["fpfzg-2", "fpfzg-2a"],
          },
          {
            statement: `In kleineren Betrieben können Beschäftigte eine Vereinbarung beantragen. Die Antwort muss innerhalb von ${R.antwortKleinbetrieb} kommen, eine Ablehnung ist zu begründen.`,
            kind: "law",
            refs: ["pflegezg-3", "fpfzg-2a"],
          },
        ],
      },
      {
        text: "Die kurze Auszeit und beide Modelle gibt es nur für nahe Angehörige. Dazu zählen Eltern, Schwiegereltern, Großeltern, Geschwister und Ehe- oder Lebenspartner. Tanten, Onkel, Nachbarn und Freunde gehören nicht dazu. Eine Nichte, die für Hilde fehlen oder kürzer arbeiten möchte, muss sich also mit dem Betrieb einigen. Für die beiden Modelle kommt noch etwas hinzu: Du pflegst zu Hause und legst dem Betrieb einen Nachweis der Pflegekasse oder des Medizinischen Dienstes vor, dass die Person pflegebedürftig ist. Stellt den Antrag auf einen Pflegegrad deshalb früh.",
        claims: [
          {
            statement: "Zu den nahen Angehörigen gehören unter anderem Eltern, Schwiegereltern, Großeltern, Geschwister, Ehe- und Lebenspartner und Kinder. Tanten und Onkel nennt das Gesetz nicht.",
            kind: "law",
            refs: ["pflegezg-7"],
          },
          {
            statement: "Für Pflegezeit und Familienpflegezeit ist die Pflegebedürftigkeit durch eine Bescheinigung der Pflegekasse oder des Medizinischen Dienstes nachzuweisen, bei privat Versicherten durch einen entsprechenden Nachweis.",
            kind: "law",
            refs: ["pflegezg-3", "fpfzg-2a"],
          },
        ],
      },
      {
        text: `Sobald du die Auszeit ankündigst und bis sie endet, darf dir der Betrieb grundsätzlich nicht kündigen. Dieser Schutz beginnt höchstens ${R.kuendigungsschutz} vor dem ersten Tag, bei einer Vereinbarung im Kleinbetrieb erst mit dem ersten Tag. Das fehlende Gehalt kannst du zum Teil mit einem zinslosen Darlehen überbrücken.`,
        claims: [
          {
            statement: `Von der Ankündigung an, höchstens ${R.kuendigungsschutz} vor Beginn, bis zum Ende der Freistellung darf der Arbeitgeber nur in besonderen, behördlich zugelassenen Fällen kündigen. Bei einer Vereinbarung im Kleinbetrieb beginnt der Schutz mit der Freistellung.`,
            kind: "law",
            refs: ["pflegezg-5"],
          },
          {
            statement: "Für die Zeit der Freistellung gibt es auf Antrag ein zinsloses Darlehen in monatlichen Raten.",
            kind: "law",
            refs: ["fpfzg-3", "wzp-freistellung"],
          },
        ],
      },
      {
        text: `Wer pflegt, kann Rentenansprüche sammeln, ohne selbst einzuzahlen. Dafür müssen drei Dinge stimmen: mindestens Pflegegrad 2, wenigstens ${R.rentePflege} Pflege in der Woche, verteilt auf mindestens ${R.renteTage}, und höchstens ${R.renteErwerb} Erwerbsarbeit. Dann zahlt die Pflegekasse Beiträge an die Rentenversicherung. Bei der Pflege bist du außerdem unfallversichert. Frag die Pflegekasse danach, wenn sie dich nicht von sich aus anschreibt. Wer selbst schon eine Altersrente bekommt, lässt sich dazu beraten, denn dann gelten andere Regeln.`,
        claims: [
          {
            statement: `Die Pflegekasse zahlt Rentenbeiträge für Menschen, die jemanden mit mindestens Pflegegrad 2 zu Hause pflegen, wenigstens ${R.rentePflege} in der Woche an regelmäßig mindestens ${R.renteTageDativ}, und nicht mehr als ${R.renteErwerb} erwerbstätig sind.`,
            kind: "law",
            refs: ["sgb11-44", "sgb11-19", "bmg-pflegeperson"],
          },
          {
            statement: "Während der Pflege sind solche Pflegepersonen gesetzlich unfallversichert.",
            kind: "law",
            refs: ["sgb7-2", "sgb11-44"],
          },
        ],
      },
    ],
    takeaway:
      "Kündige nicht als Erstes. Im Akutfall darfst du für nahe Angehörige kurz fehlen, in jedem Betrieb. Für länger gibt es Pflegezeit und Familienpflegezeit, im kleinen Betrieb eine Vereinbarung. Frag die Pflegekasse nach Beiträgen für deine Rente.",
    safetyNotes: safety("losingControl", "lifeWeary"),
    safetyFirst: true,
    figureId: "leave-timeline",
    lab: "leave-lab",
    quiz: {
      question: "Kims Betrieb hat zwölf Beschäftigte. Walter kommt am Freitag aus der Klinik und braucht plötzlich Pflege. Was kann Kim tun?",
      answer: "Dem Betrieb gleich Bescheid geben und die kurze Auszeit nehmen, um alles zu organisieren.",
      wrong: [
        "Unbezahlten Urlaub erbitten, weil es Rechte für Pflegende nur in großen Betrieben gibt.",
        "Abwarten, bis der Pflegegrad im Bescheid steht, denn vorher darf Kim nicht fehlen.",
      ],
      explanation:
        "Walter ist Kims Vater, also ein naher Angehöriger. Für nahe Angehörige gilt die kurze Auszeit im Akutfall in jedem Betrieb, und es genügt, dass Walter voraussichtlich pflegebedürftig ist. Erst für die langen Modelle kommt es auf die Größe des Betriebs an.",
    },
    workshop: {
      kind: "classify",
      title: "Welcher Weg steht offen?",
      instruction: "Ordne jeder Lage den passenden Weg zu.",
      categories: ["Kurze Auszeit im Akutfall", "Pflegezeit oder Familienpflegezeit", "Kein Anspruch, aber fragen lohnt sich"],
      entries: [
        {
          text: "Walter braucht ab morgen Pflege. Kims Betrieb hat zwölf Beschäftigte.",
          target: 0,
          feedback: "Für Kims Vater gilt diese Auszeit, denn Eltern sind nahe Angehörige. Die Größe des Betriebs spielt keine Rolle.",
        },
        {
          text: "Toni will ein Jahr lang nur noch halbe Schichten arbeiten und Mehmet zu Hause pflegen. Die Klinik hat 900 Beschäftigte.",
          target: 1,
          feedback: "Das passt zur Familienpflegezeit: Teilzeit über längere Zeit in einem großen Betrieb.",
        },
        {
          text: "Kim möchte ein Vierteljahr aussteigen und Walter zu Hause pflegen. Der Betrieb hat zwölf Beschäftigte.",
          target: 2,
          feedback: "Für die Pflegezeit ist der Betrieb zu klein. Kim kann aber eine Vereinbarung beantragen, und der Betrieb muss antworten.",
        },
        {
          text: "Alex will vier Monate ganz aussteigen, um Gerda zu Hause zu pflegen. Der Betrieb hat 40 Beschäftigte.",
          target: 1,
          feedback: "Das passt zur Pflegezeit. Alex muss sie rechtzeitig in Textform ankündigen und Gerdas Pflegebedürftigkeit nachweisen.",
        },
        {
          text: "Eine Nichte möchte für Tante Hilde kürzer arbeiten. Der Betrieb hat 300 Beschäftigte.",
          target: 2,
          feedback: "Tanten gehören im Gesetz nicht zu den nahen Angehörigen, auch nicht bei der kurzen Auszeit. Es bleibt der Weg über eine Einigung oder allgemeine Teilzeitregeln.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Schreib Kims Nachricht an den Betrieb: Walter kommt am Freitag nach Hause und braucht plötzlich Pflege. Was muss drinstehen?",
        hints: [
          "Was ist der Grund, und auf welches Recht beruft sich Kim?",
          "Wie lange wird Kim voraussichtlich fehlen?",
          "Welche Bescheinigung kann Kim anbieten?",
        ],
        model:
          "Guten Morgen, mein Vater wird am Freitag aus der Klinik entlassen und braucht plötzlich Pflege. Ich nehme deshalb ab morgen die kurzzeitige Arbeitsverhinderung nach dem Pflegezeitgesetz in Anspruch, voraussichtlich bis zum 14. März. Eine ärztliche Bescheinigung reiche ich nach, wenn Sie sie brauchen. Bitte sagen Sie mir auch, ob mein Gehalt weiterläuft. Falls nicht, beantrage ich Pflegeunterstützungsgeld. Die dringenden Aufgaben habe ich heute übergeben.",
        criteria: [
          "Der Grund und der Beginn sind klar.",
          "Die voraussichtliche Dauer steht dabei.",
          "Kim bietet eine Bescheinigung an oder fragt nach dem Gehalt.",
        ],
      },
      2: {
        prompt:
          "Toni arbeitet Vollzeit in einer Klinik mit 900 Beschäftigten und möchte Mehmet, Pflegegrad 3, ein Jahr lang an mehreren Tagen in der Woche zu Hause mitpflegen. Welche Schritte geht Toni der Reihe nach, damit Arbeitsplatz und Rente geschützt sind?",
        hints: [
          "Welches Modell erlaubt Teilzeit über ein ganzes Jahr?",
          "Wie viele Stunden Arbeit und wie viele Stunden Pflege müssen es für die Rente sein?",
          "Wer muss wann Bescheid wissen: Klinik, Pflegekasse, Familie?",
        ],
        model:
          "Zuerst rechne ich durch, was mit weniger Gehalt geht, und lasse mich zum Darlehen beraten. Dann wähle ich die Familienpflegezeit, denn ein Jahr ist für die Pflegezeit zu lang. Ich kündige sie der Klinik rechtzeitig in Textform an, mit Beginn, Dauer und den gewünschten Arbeitstagen, und lege den Nachweis der Pflegekasse über den Pflegegrad bei. Meine Arbeitszeit lege ich so, dass sie unter der Grenze für die Rentenbeiträge bleibt und über der Mindestzeit der Familienpflegezeit. Der Pflegekasse melde ich mich als Pflegeperson und nenne Stunden und Tage. Am Ende prüfe ich, ob die Beiträge bei der Rentenversicherung ankommen.",
        criteria: [
          "Du wählst ein Modell, das zu Dauer und Betriebsgröße passt.",
          "Du denkst an Ankündigung, Nachweis und Beratung.",
          "Du sagst, wie die Rentenbeiträge zustande kommen.",
        ],
      },
    },
  },
  {
    id: "klinik-und-entlassung",
    lb: 4,
    title: "Vom Krankenhaus nach Hause",
    subtitle: "Aufnahme vorbereiten, Delir vorbeugen, Entlassung planen",
    intro:
      "Gerda, 79, bekommt am Montag eine neue Hüfte. Alex packt Nachthemd und Zahnbürste ein. Sam fragt: „Und das Hörgerät? Weiß die Klinik von den Schlaftabletten? Und wer ist da, wenn Gerda wieder nach Hause kommt?“",
    paragraphs: [
      {
        text: "Ein Krankenhausaufenthalt kostet alte Menschen Kraft. In einer Auswertung mit 7 375 Menschen ab 65 konnten danach etwa drei von zehn im Alltag weniger allein als vorher. Dazu kommt das Risiko für ein Delir. Beides lässt sich nicht sicher vermeiden. Ihr könnt aber einiges tun, und das meiste davon ist einfach.",
        claims: [
          {
            statement: "Nach einer akuten Krankenhausbehandlung waren etwa 30 % der Menschen ab 65 im Alltag weniger selbständig als zuvor (95-%-KI 24 bis 33).",
            kind: "association",
            refs: ["loyd-2020"],
          },
        ],
      },
      {
        text: "Vor der Aufnahme: Nehmt den vollständigen Medikationsplan mit, auch mit Schlafmitteln und allem ohne Rezept. Packt Brille, Hörgerät samt Batterien und Zahnprothese ein, dazu eine Uhr, einen kleinen Kalender und ein vertrautes Foto. Kopien von Vollmacht und Patientenverfügung gehören dazu. Sagt dem Team, wenn Gerda schon einmal ein Delir hatte. Bei Demenz fragt ihr, ob jemand mit in der Klinik übernachten darf.",
        claims: [
          {
            statement: "Die Leitlinie zum Delir rät, alle Medikamente einschließlich Schlafmitteln anzugeben, frühere Delirien zu nennen, Seh- und Hörhilfen mitzunehmen und bei Demenz nach Rooming-in zu fragen.",
            kind: "recommendation",
            refs: ["delir-leitlinie", "gb-krankenhaus"],
          },
        ],
      },
      {
        text: "Während des Aufenthalts: Kommt lieber oft und kurz, höchstens zu zweit. Achtet darauf, dass Gerda Brille und Hörgerät trägt, bis kurz vor der Operation und gleich danach. Sprecht über Vertrautes und nennt den Tag. Fragt das Team, wann Gerda aufstehen und was Gerda trinken darf. Solche Bausteine zusammen verringerten in Studien die Zahl neuer Delirien deutlich. Wirkt Gerda plötzlich verwirrt oder ungewohnt still, sagt es sofort dem Personal.",
        claims: [
          {
            statement: "Mehrere Bausteine ohne Medikamente senkten die Zahl neuer Delirien im Krankenhaus um 43 %. Ein Unterschied bei den Todesfällen zeigte sich nicht.",
            kind: "experiment",
            refs: ["burton-2021"],
          },
          {
            statement: "Für Angehörige empfiehlt die Leitlinie mehrere kurze Besuche mit höchstens zwei Personen und Hilfe bei der Orientierung.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
      {
        text: "Die Entlassung beginnt am ersten Tag. Die Klinik muss den Übergang vorbereiten, das heißt Entlassmanagement. Fragt gleich nach der Aufnahme nach dem Sozialdienst und sagt ehrlich, was zu Hause geht und was nicht. Ein auf die Person zugeschnittener Entlassplan bringt wahrscheinlich ein wenig: Ältere Menschen, die wegen einer Krankheit und nicht für eine Operation in der Klinik waren, lagen in Studien etwas kürzer dort und kamen etwas seltener wieder. Ob das nach einer Hüftoperation genauso ist, lässt sich daraus nicht ablesen.",
        claims: [
          {
            statement: "Zur Krankenhausbehandlung gehört ein Entlassmanagement. Versicherte haben gegenüber der Krankenkasse Anspruch auf Unterstützung dabei.",
            kind: "law",
            refs: ["sgb5-39", "gb-entlassung"],
          },
          {
            statement: "Bei Menschen, die wegen einer Krankheit und nicht für eine Operation in der Klinik waren, verkürzte ein individueller Entlassplan den Aufenthalt wahrscheinlich um durchschnittlich 0,73 Tage (11 Studien) und senkte das Risiko einer Wiederaufnahme leicht (17 Studien; RR 0,89; 95-%-KI 0,81 bis 0,97).",
            kind: "experiment",
            refs: ["goncalves-2022"],
          },
        ],
      },
      {
        text: `Ist absehbar, dass Gerda länger Hilfe braucht, stellt den Antrag auf einen Pflegegrad noch in der Klinik. Der Sozialdienst hilft dabei. Hängt die Versorgung danach davon ab, muss die Begutachtung dort spätestens am ${R.eilBegutachtung} nach dem Antrag stattfinden. Geht es noch nicht nach Hause, fragt nach einer Brücke: Kurzzeitpflege in einer Einrichtung oder Übergangspflege in einer Klinik für bis zu ${R.uebergangspflege}, wenn Pflege sonst nicht rechtzeitig zu organisieren ist.`,
        claims: [
          {
            statement: `Liegt jemand im Krankenhaus und ist die Begutachtung für die weitere Versorgung nötig, findet sie spätestens am ${R.eilBegutachtung} nach Eingang des Antrags statt.`,
            kind: "law",
            refs: ["sgb11-18a"],
          },
          {
            statement: `Übergangspflege gibt es im Anschluss an eine Krankenhausbehandlung für längstens ${R.uebergangspflege}, wenn häusliche Krankenpflege, Kurzzeitpflege, Reha oder Pflege nicht oder nur mit erheblichem Aufwand möglich sind.`,
            kind: "law",
            refs: ["sgb5-39e"],
          },
        ],
      },
      {
        text: "In den ersten Tagen zu Hause vergleicht ihr den neuen Medikationsplan mit dem alten. Fehlt etwas oder ist etwas doppelt, fragt in der Praxis oder Apotheke nach und ändert nichts selbst. Klärt, wer in der ersten Nacht da ist, wann der Termin in der Praxis ist und ob die Hilfsmittel schon stehen. Gab es ein Delir, sagt es der Praxis und jeder Einrichtung, in die Gerda danach kommt.",
        claims: [
          {
            statement: "Der Hinweis auf ein durchgemachtes Delir soll an die weiterbehandelnden Stellen gehen, etwa Hausarztpraxis, Reha oder Pflegeheim.",
            kind: "recommendation",
            refs: ["delir-leitlinie"],
          },
        ],
      },
    ],
    takeaway:
      "Medikationsplan, Brille und Hörgerät gehören in jede Kliniktasche. Besucht kurz und oft. Fragt schon am ersten Tag nach dem Sozialdienst und klärt, wer nach der Entlassung hilft. Plötzliche Verwirrtheit meldet ihr sofort.",
    safetyNotes: safety("sudden", "medicines", "onCall"),
    safetyFirst: true,
    figureId: "discharge-path",
    quiz: {
      question: "Gerda soll überraschend morgen entlassen werden und kann noch nicht allein aufstehen. Zu Hause ist niemand. Was tun Alex und Sam zuerst?",
      answer: "Heute noch den Sozialdienst anrufen und sagen, dass die Versorgung nicht geklärt ist.",
      wrong: [
        "Gerda abholen und in der nächsten Woche in Ruhe nach einem Pflegedienst suchen.",
        "Einen Pflegegrad beantragen und bis zum Bescheid der Pflegekasse jede Entlassung ablehnen.",
      ],
      explanation:
        "Der Sozialdienst kann Hilfe zu Hause, Kurzzeitpflege oder Übergangspflege anstoßen und den Antrag auf einen Pflegegrad begleiten. Erst abholen und dann suchen lässt Gerda allein. Ein Bescheid allein organisiert noch keine Hilfe.",
    },
    workshop: {
      kind: "timeline",
      title: "Von Tag 1 bis nach Hause",
      instruction: "Bring die Schritte in eine sinnvolle Reihenfolge.",
      entries: [
        {
          text: "Medikationsplan ausdrucken, Schlaftabletten eintragen, Brille und Hörgerät einpacken.",
          target: 0,
          feedback: "Das geht am besten zu Hause, bevor die Tasche geschlossen wird.",
        },
        {
          text: "Beim Aufnahmegespräch das frühere Delir nennen und nach dem Sozialdienst fragen.",
          target: 1,
          feedback: "So kann das Team von Anfang an vorbeugen und planen.",
        },
        {
          text: "Nach der Operation kurz und oft besuchen und darauf achten, dass das Hörgerät sitzt.",
          target: 2,
          feedback: "Nach einer großen Operation ist das Delirrisiko zunächst hoch.",
        },
        {
          text: "Mit dem Sozialdienst festlegen, wer zu Hause hilft und welches Hilfsmittel fehlt.",
          target: 3,
          feedback: "Das braucht Vorlauf und gehört vor den Tag der Entlassung.",
        },
        {
          text: "Zu Hause den neuen Medikationsplan mit dem alten vergleichen und Fragen in der Praxis klären.",
          target: 4,
          feedback: "Nach einer Klinik ändern sich Medikamente oft. Eigenmächtig absetzen oder ergänzen sollt ihr nichts.",
        },
      ],
    },
    tasks: {
      1: {
        prompt:
          "Schreib einen Zettel für die Station über Gerda. Er soll in einer halben Minute gelesen sein und helfen, ein Delir zu vermeiden oder früh zu erkennen.",
        hints: [
          "Was muss das Team über Hören, Sehen und Schlafen wissen?",
          "Wie ist Gerda sonst, damit eine Veränderung auffällt?",
          "Wen soll die Station anrufen, auch nachts?",
        ],
        model:
          "Gerda, 79. Hört nur mit Hörgerät (Batterien in der Schublade), liest mit Brille. Nimmt seit Jahren abends eine Schlaftablette, siehe Plan. War nach der Operation vor drei Jahren zwei Nächte verwirrt. Ist sonst klar im Kopf und gesprächig: Wenn Gerda still wird, stimmt etwas nicht. Anrufen dürfen Sie jederzeit: Alex, Nummer auf der Rückseite.",
        criteria: [
          "Hörgerät oder Brille und die Medikamente kommen vor.",
          "Es steht da, wie Gerda sich sonst verhält.",
          "Es gibt eine Person, die erreichbar ist.",
        ],
      },
      2: {
        prompt:
          "Gerda wird am Donnerstag entlassen und kann mit zwei Stützen gehen, aber nicht allein duschen und keine Treppe steigen. Das Bad liegt im ersten Stock. Plant die ersten sieben Tage: Wer macht was, und welche drei Fragen stellt ihr vorher dem Sozialdienst?",
        hints: [
          "Welche Handgriffe braucht Gerda morgens, mittags, abends und nachts?",
          "Was muss vor Donnerstag im Haus stehen?",
          "Was ist euer zweiter Plan, wenn es zu Hause nicht geht?",
        ],
        model:
          "Vorher fragen wir den Sozialdienst: Wer verordnet Toilettenstuhl und Haltegriffe? Kommt ein Pflegedienst schon ab Freitag? Welche Kurzzeitpflege hat Platz, falls es nicht geht? Das Bett kommt ins Wohnzimmer. Von Donnerstag bis Sonntag schläft Alex dort, von Montag bis Mittwoch Sam. Morgens hilft der Pflegedienst beim Waschen am Becken. Freitag vergleichen wir den Medikationsplan mit dem alten und rufen in der Praxis an. Am Dienstag ist dort der Termin. Mittwochabend entscheiden wir, was bleibt und was wir ändern.",
        criteria: [
          "Für Nacht, Körperpflege und Medikamente ist jemand zuständig.",
          "Es gibt drei klare Fragen an den Sozialdienst.",
          "Ein zweiter Plan steht bereit, falls es zu Hause nicht geht.",
        ],
      },
    },
  },
];
