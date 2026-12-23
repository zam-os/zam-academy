import { R } from "../data/rechtsstand";
import type { SafetyNote } from "../model/types";

/**
 * The nine binding notes of the concept (section 5.2). The start page shows all of them; every lesson shows the ones
 * that concern it, above its text. They live here once, so a correction reaches every place.
 */
export const SAFETY = {
  sudden: {
    title: `Neu und plötzlich verwirrt, teilnahmslos oder nicht weckbar: ${R.notruf}`,
    body: "Das gilt auch bei einseitiger Schwäche, hängendem Mundwinkel, plötzlicher Sprach- oder Sehstörung, und auch, wenn es wieder vergeht. Reagiert die Person nicht, prüf die Atmung und tu, was die Leitstelle sagt. Sonst bleib bei ihr, merk dir die Uhrzeit und leg die Medikamentenliste bereit.",
    refs: ["delir-leitlinie", "gb-schlaganfall", "gb-tia", "drk-bewusstlos"],
  },
  headFall: {
    title: "Sturz mit Stoß auf den Kopf",
    body: `${R.notruf} bei Bewusstlosigkeit, auch kurzer, bei Gedächtnislücken, stärker werdenden Kopfschmerzen, wiederholtem Erbrechen, starker Müdigkeit, Benommenheit, Verwirrtheit, Unruhe oder ungewohntem Verhalten, Seh- oder Sprechstörung, ungleich großen Pupillen, Krampfanfall, Blut oder Flüssigkeit aus Ohr oder Nase und bei einer stark blutenden Kopfwunde. Wer Blutverdünner nimmt, holt auch ohne solche Zeichen gleich ärztlichen Rat, außerhalb der Sprechzeiten über ${R.bereitschaft}. Ältere Menschen sollten nach dem Stoß 24 Stunden lang nicht allein sein, denn Zeichen können verzögert kommen.`,
    refs: ["iqwig-kopf", "hirnstiftung-kopf", "patientenservice"],
  },
  lifeWeary: {
    title: "Jemand spricht davon, nicht mehr leben zu wollen",
    body: `Nimm es ernst und frag ruhig nach. Bei akuter Gefahr, oder wenn du unsicher bist: ${R.notruf}, und lass die Person nicht allein. Sonst hol so schnell wie möglich einen Termin in der Hausarzt-, psychiatrischen oder psychotherapeutischen Praxis, auch über ${R.bereitschaft}. Zum Reden rund um die Uhr und kostenlos: TelefonSeelsorge ${R.seelsorge1}, ${R.seelsorge2} oder ${R.seelsorge3}. Das gilt auch, wenn es dir selbst so geht.`,
    refs: ["dh-suizid", "telefonseelsorge", "patientenservice"],
  },
  losingControl: {
    title: "Du merkst, dass du gleich zuschlägst oder grob wirst",
    body: `Verlass kurz den Raum, wenn die Person allein sein kann. Sonst geh auf Abstand, atme durch und ruf jemanden dazu. Wird jemand verletzt oder bedroht, auch du selbst: ${R.notruf} oder ${R.polizei}. Danach hilft das Pflegetelefon ${R.pflegetelefon} (${R.pflegetelefonZeiten}) oder ein Krisentelefon aus der Übersicht der Stiftung ZQP, zu allen anderen Zeiten die TelefonSeelsorge.`,
    refs: ["pflegetelefon", "zqp-krise", "telefonseelsorge"],
  },
  shockCall: {
    title: "Anruf mit Schock, Eile und Geldforderung: auflegen",
    body: `Ruf selbst unter der bekannten Nummer zurück, übergib nie Geld oder Wertsachen, und melde den Anruf unter ${R.polizei}. Ist schon etwas übergeben oder überwiesen, ruf sofort die ${R.polizei} und die Bank an. Karten und Onlinebanking sperrt ${R.sperrnotruf}.`,
    refs: ["polizei-schockanrufe", "polizei-enkeltrick", "sperr-notruf"],
  },
  medicines: {
    title: "Medikamente und Hitze",
    body: `Setz nichts eigenmächtig ab, teil und ergänz nichts. Fragen klärt die Praxis oder Apotheke. Falsch oder zu viel genommen: gleich beim Giftnotruf der Region anrufen. Bei Lebensgefahr, etwa Bewusstlosigkeit oder Atemnot, sofort ${R.notruf}. An heißen Tagen frag täglich nach, ob genug getrunken wird. Überhitzt und verwirrt, benommen oder bewusstlos: Das kann ein Hitzschlag sein. Ruf zuerst die ${R.notruf}, bring die Person in den Schatten und kühl sie mit feuchten Tüchern. Zu trinken gibst du nur, wenn sie ganz wach ist.`,
    refs: ["bvl-giftnotruf", "gb-notfallnummern", "gb-hitze", "drk-hitzschlag"],
  },
  driving: {
    title: "Autofahren",
    body: `Zweifelst du, ob deine Eltern noch sicher fahren, lasst es bald ärztlich klären. Ab mittelschwerer Demenz geht Fahren nicht mehr. Bei unmittelbarer Gefahr auf der Straße: ${R.polizei}.`,
    refs: ["dalzg-autofahren"],
  },
  restraint: {
    title: "Einsperren, Festbinden, Ruhigstellen sind keine Notlösung",
    body: "In Klinik und Heim muss ein Gericht länger dauernde oder regelmäßige Maßnahmen genehmigen. Zu Hause heißt es: Hilfe holen.",
    refs: ["bgb-1831"],
  },
  onCall: {
    title: "Nicht lebensbedrohlich, aber nicht bis morgen aufschiebbar",
    body: `Der ärztliche Bereitschaftsdienst hat die Nummer ${R.bereitschaft}. Bist du unsicher, ob Lebensgefahr besteht, ruf die ${R.notruf}.`,
    refs: ["patientenservice", "gb-notfallnummern"],
  },
} as const satisfies Readonly<Record<string, SafetyNote>>;

export type SafetyKey = keyof typeof SAFETY;

export const safety = (...keys: readonly SafetyKey[]): readonly SafetyNote[] => keys.map((key) => SAFETY[key]);

/** All nine in the order of the concept, for the start page. */
export const ALL_SAFETY: readonly SafetyNote[] = Object.values(SAFETY);
