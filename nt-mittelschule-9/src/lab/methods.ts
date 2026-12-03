/**
 * LB 1: statements on science topics and what kind of statement they are.
 */

export const STATEMENT_KINDS = ["naturwissenschaftliche Sachaussage", "Werturteil (ethisch oder gesellschaftlich)", "unbelegte Behauptung: Quelle prüfen"] as const;

export const STATEMENTS = [
	{ text: "Aussage wählen", kind: -1, why: "" },
	{ text: "Ein Kernkraftwerk stößt im Betrieb kaum Kohlenstoffdioxid aus.", kind: 0, why: "Das lässt sich messen und überprüfen." },
	{ text: "Wir dürfen künftigen Generationen keinen Atommüll hinterlassen.", kind: 1, why: "Hier wird bewertet, was man tun soll; dafür braucht es Werte." },
	{ text: "Bakterien können mit einem eingesetzten Gen menschliches Insulin bilden.", kind: 0, why: "Das ist durch Experimente belegt und wird in der Medizin genutzt." },
	{ text: "Eingriffe in das Erbgut von Pflanzen sind unnatürlich und deshalb falsch.", kind: 1, why: "„falsch“ ist ein Werturteil; Messungen allein entscheiden das nicht." },
	{ text: "Ein Video ohne Quellenangabe behauptet: Handy-Akkus sind radioaktiv.", kind: 2, why: "Keine Quelle, keine Belege: prüfen, z. B. beim Bundesamt für Strahlenschutz. Akkus sind nicht radioaktiv." },
	{ text: "Ein Freund sagt: Alkohol wärmt im Winter von innen.", kind: 2, why: "Alkohol erweitert die Blutgefäße der Haut: Man fühlt Wärme, verliert aber mehr davon." },
] as const;
