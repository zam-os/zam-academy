# Meister der Klarheit und Ordnung — Wissenschaftliche Grundlegung, Horizontweitung, Wirksamkeitsmodell und Stoffauswahlplan

**Stand:** 2026-12-20 (Revision nach interdisziplinärer Review-Runde auf PR #393)
**Status:** Abgestimmter Konzept- und Umsetzungsplan für den Start der gestuften Modul-Implementierung (**Variante B**, beginnend mit **Stufe 1: LB 1 & LB 3, 8 Lektionen**; dieser PR enthält noch keinen App-Code und keine Änderung an `academy.json`)
**Ziel-Lernpfad im Atlas:** `https://academy.zam-os.org/#/welt/lebensfuehrung/klarheit-ordnung/meister-klarheit-ordnung`
**Systembezug:** [Erwachsenen-Lernpfade im Weltwissen-Atlas](../erwachsenen-lernpfade.md) · [Package-Standard (`AGENTS.md`)](../../AGENTS.md) · [Shared-Knowledge-Regeln](../2026-12-03-shared-knowledge-learning-paths.md)

---

## Abstract (Zusammenfassung)

Der geplante Erwachsenen-Lernpfad **„Meister der Klarheit und Ordnung“** (`meister-klarheit-ordnung`) ging aus einem pragmatischen Ausgangsimpuls hervor: den eigenen Lebensraum mit weniger Zeit und Mühe dauerhaft frei von Unrat und Unordnung zu halten sowie Kleidung fachgerecht zu waschen und zu pflegen, damit sie sauber und formstabil bleibt. Eine bloße Umsetzung dieses ersten Geistesblitzes als Ratgeber für Aufräumen und Wäschepflege würde jedoch zentrale kausale Engpässe moderner erwachsener Lebensführung verfehlen.

Dieses Konzept weitet den Horizont systematisch auf **sieben wissenschaftliche Bezugsdisziplinen** — Kognitions- und Umweltpsychologie, Verhaltens- und Gewohnheitsforschung, Operations- und Qualitätsmanagement, Haushaltsmikrobiologie und Innenraumhygiene (IEQ), Textil- und Waschmittelwissenschaft, Informations- und Verwaltungsökologie sowie Familiensoziologie (*Mental Load*) — und identifiziert **16 zusammenhängende Themenfelder** in sechs Domänen. Alle herangezogenen peer-reviewten Fachpublikationen (53 Artikel plus DIN EN ISO 3758) wurden bibliografisch über CrossRef (DOIs) und hinsichtlich ihrer Kernbefunde geprüft; empirische Replikations- und Übertragungsgrenzen populärer Konzepte (*Ego Depletion*, *Enclothed Cognition*, *Smartphone Brain Drain*, *Thin-Slice*-Anzugstudien, reines $\text{CO}_2$ vs. Bioeffluenten) werden ausdrücklich offengelegt.

Auf Grundlage einer mehrdimensionalen Operationalisierung eines „erfolgreichen Lebens“ (u. a. Carol Ryffs *Environmental Mastery*, subjektives Wohlbefinden, gesundheitliche Resilienz, Zeitsouveränität und Beziehungsstabilität) ordnet eine transparente, mehrkriterielle Entscheidungsanalyse (MCDA) mit drei Sensitivitätsprofilen (Standard, Familie mit Kindern, Niedrigenergie/Neurodivergenz) alle 16 Themenfelder heuristisch nach ihrer erwarteten Lebenswirksamkeit und ihrem didaktischen Eignungsgrad für das ZAM-Format. Die Rangliste dient dabei ausdrücklich als **strukturierte Denkhilfe und Cluster-Orientierung**, nicht als mechanische Entscheidungsautomatik (da die mittleren Ränge 3–9 rechnerisch innerhalb von 0,20 Punkten liegen). Zentrale Befunde sind:

1. **Systemarchitektur schlägt Einzeltechnik:** Fluss- und Engpass-Steuerung (`T02`, $W_{\text{Leben}} = 4{,}25$) sowie visuelle Ruhe und Umgebungsreibung (`T01`, $4{,}15$) bilden über alle drei Gewichtungsprofile hinweg die Spitzengruppe.
2. **Unterschätzte Hochhebel jenseits des Ausgangsimpulses:** Digitale Ruhe, Benachrichtigungs-Hygiene und Datensicherung (`T11`, $3{,}98$; ZAM-Kombipriorität $4{,}23$), sichtbare Standards gegen unsichtbaren *Mental Load* (`T15`, $3{,}98$; im Familienprofil $4{,}13$), Raumklima und Schimmelprävention (`T04`, $3{,}90$; ZAM-Priorität $4{,}18$) sowie gezielte Hygiene und Chemiesicherheit (`T05`, $3{,}85$; ZAM-Priorität $4{,}14$) besitzen eine erheblich höhere gesundheitliche, kognitive oder familiäre Wirksamkeit als klassisches „Perfektions-Aufräumen“.
3. **Der Textil- und Kleidungskern bleibt unverzichtbar — aber eingebettet:** Textil- und Waschchemie nach DIN EN ISO 3758 (`T07`, $3{,}58$) sowie Flecken-Triage und Formstabilität (`T08`, $3{,}30$) erreichen gemeinsam mit `T04`, `T05`, `T10` und `T11` die höchste ZAM-Didaktik-Eignung (`5,0`) und folgen unmittelbar aus dem Zielbild des Lernpfads. Ihre volle Alltagswirkung entfalten sie im Verbund mit Fluss-, Reibungs- und Raumklima-Kompetenzen.

Darauf aufbauend legt dieser Plan die **Variante B** (6 Lernbereiche, 22 Lektionen, verbunden durch einen wiederkehrenden Beispielhaushalt *Alex & Sam*, mit je einem eigenen interaktiven Übungselement pro Lektion plus 6 übergreifenden Hauptlaboren und prüfbaren `coverage.json`-Kompetenzen) als Zielarchitektur fest und konkretisiert in Einklang mit `docs/erwachsenen-lernpfade.md` (Abschnitt 5) die **gestufte Umsetzung** beginnend mit **Stufe 1 (LB 1 + LB 3, 8 Lektionen)**.

---

## Inhaltsverzeichnis

1. [Problemstellung, Begriffsklärung und Zielhorizont](#1-problemstellung-begriffsklärung-und-zielhorizont)
2. [Interdisziplinärer Forschungsstand und Methodenkritik](#2-interdisziplinärer-forschungsstand-und-methodenkritik)
3. [Horizontweitung: Die vollständige Systemlandkarte (6 Domänen, 16 Themenfelder)](#3-horizontweitung-die-vollständige-systemlandkarte-6-domänen-16-themenfelder)
4. [Gewichtetes Wirksamkeitsmodell für ein erfolgreiches Leben](#4-gewichtetes-wirksamkeitsmodell-für-ein-erfolgreiches-leben)
5. [Stoffauswahl: Vier-Stufen-Klassifikation, Zuschnitt-Varianten und Curriculums-Entwurf](#5-stoffauswahl-vier-stufen-klassifikation-zuschnitt-varianten-und-curriculums-entwurf)
6. [Entscheidungsmatrix und abgestimmte Umsetzungsroute](#6-entscheidungsmatrix-und-abgestimmte-umsetzungsroute)
7. [Verifiziertes Literatur- und Primärquellenverzeichnis](#7-verifiziertes-literatur--und-primärquellenverzeichnis)

---

## 1. Problemstellung, Begriffsklärung und Zielhorizont

### 1.1 Vom Ausgangsimpuls zur systemischen Fragestellung

Erwachsene im Erwerbs- und Familienleben stehen vor einem strukturellen Ressourcenproblem, das in schulischen Lehrplänen kaum systematisch behandelt wird: Neben der Erwerbsarbeit fällt ein erheblicher, dauerhaft wiederkehrender Aufwand für die Erhaltung des physischen Lebensraums, der Kleidung, der Ernährung, der Verwaltung sowie der familiären Fürsorge an. Nach der **Zeitverwendungserhebung (ZVE) 2022** des Statistischen Bundesamtes in der revidierten Fassung vom 6. Juni 2025 (Destatis, 2025a) wenden Erwachsene ab 18 Jahren in Deutschland durchschnittlich **44 Stunden 59 Minuten pro Woche** für bezahlte und unbezahlte Arbeit zusammen auf — davon **20 Stunden 01 Minute** für Erwerbsarbeit und **24 Stunden 58 Minuten** für unbezahlte Arbeit (Frauen 29 Stunden 18 Minuten, Männer 20 Stunden 26 Minuten). Allein auf die Kategorie **„Putzen/Waschen“** (Wohnungspflege, Waschen, Trocknen, Bügeln) entfallen im Mittel **4 Stunden 36 Minuten pro Woche** (Frauen 6 Stunden 20 Minuten, Männer 2 Stunden 47 Minuten); hinzu kommen **5 Stunden 09 Minuten pro Woche** für die **Küche** (Zubereitung, Geschirr, Abräumen). Über ein Jahr summieren sich allein Putzen/Waschen und Küche im Bevölkerungsdurchschnitt auf **9 Stunden 45 Minuten pro Woche bzw. rund 507 Stunden pro Jahr**. In Haushalten mit Kindern (Paare mit Kindern und Alleinerziehende; Destatis, 2025b) steigt diese Last besonders bei Müttern auf **6 Stunden 49 Minuten** für Putzen/Waschen (Väter: 2 Stunden 48 Minuten) plus **6 Stunden 43 Minuten** für die Küche (Väter: 3 Stunden 26 Minuten) — zusammen **13 Stunden 32 Minuten pro Woche bzw. rund 704 Stunden pro Jahr**.

Der ursprüngliche Entwurfsimpuls für `meister-klarheit-ordnung` benannte zwei unmittelbar erfahrbare Symptome dieses Alltagsdrucks:

1. **Verwahrlosung oder Überforderung im Lebensraum:** Unordnung und Unrat häufen sich an; fehlende Systeme erzwingen zeitraubende, erschöpfende Kraftakte, die nach einem anstrengenden Arbeitstag immer weiter aufgeschoben werden.
2. **Verschleiß der Alltagskleidung:** Durch fehlendes Wissen über Fasern, Pflegesymbole, Waschmittelchemie, Fleckenbehandlung und Trocknung verliert Kleidung rasch Passform, Farbe und Frische — sie „verlumpt“, verursacht Ersatzkosten und mindert das eigene Auftreten.

Wissenschaftlich betrachtet sind beide Phänomene jedoch keine isolierten Hauswirtschaftsprobleme, sondern **sichtbare Oberflächen einer umfassenderen Systemfrage**: *Wie hält ein erwachsener Mensch — allein oder im Familienverbund — die Entropie seiner materiellen, hygienischen, informationellen und digitalen Alltagsumgebung so niedrig, dass kognitive Energie, Gesundheit, Zeit, finanzielle Mittel und Beziehungen gestärkt statt aufgezehrt werden?*

### 1.2 Operative Definition von „Klarheit“, „Ordnung“ und „erfolgreichem Leben“

Eine wissenschaftlich tragfähige Curriculumsplanung setzt präzise Begriffsbestimmungen voraus, die den Gegenstand zugleich gegen normative Ideologien (Perfektionismus, ästhetischen Minimalismus-Kult, moralische Verurteilung von Erschöpfung) absichern:

- **Funktionale Ordnung** bezeichnet nicht die Abwesenheit von Gebrauchsspuren oder eine „Katalog-Wohnung“, sondern einen **stabilen, mit geringem laufendem Energie- und Reibungseinsatz reproduzierbaren Systemzustand** der eigenen Umwelt. Operational zeigt sich funktionale Ordnung an vier Messgrößen: (a) kurze Such- und Zugriffszeiten auf benötigte Gegenstände und Dokumente, (b) freie Funktionsflächen für Kernaktivitäten (Kochen, Arbeiten, Spielen, Erholen), (c) verlässliche hygienische und materielle Instandhaltung (Raumluft, Küche, Textilien, Geräte) und (d) transparente Zuständigkeiten ohne chronischen Koordinationsstress.
- **Kognitive und informationelle Klarheit** bezeichnet den Zustand geringer vermeidbarer Hintergrundbelastung des Arbeitsgedächtnisses: wenige ungeschlossene Aufmerksamkeits-Schleifen (*open loops*), kontrollierte Unterbrechungskanäle, eindeutige Ablageorte für verpflichtende Unterlagen und geschützte Datenbestände.
- **„Erfolgreiches Leben“ (Zielgröße des Wirksamkeitsmodells)** wird in diesem Konzept ausdrücklich **nicht** eindimensional als Einkommens- oder Statusmaximierung definiert, sondern entlang empirisch validierter Konstrukte der Lebenslauf-, Gesundheits- und Wohlbefindensforschung operationalisiert:
  1. **Eudämonische Umweltbeherrschung (*Environmental Mastery*):** In Carol Ryffs sechsdimensionalem Modell psychologischen Wohlbefindens (*Psychological Well-Being*, Ryff, 2014) ist *Environmental Mastery* — das Gefühl und die Kompetenz, die komplexe Alltagsumgebung wirksam zu steuern und passend zu den eigenen Bedürfnissen und Werten zu gestalten — eine eigenständige, empirisch mit Gesundheit und Lebenszufriedenheit verknüpfte Kerndimension.
  2. **Kontrollerleben und subjektives Wohlbefinden:** Ein stabiles Kontrollerleben (*Sense of Control*) puffert gesundheitliche und sozioökonomische Belastungen messbar ab (Lachman & Weaver, 1998); subjektives Wohlbefinden korreliert über die Lebensspanne hinweg mit geringerer Morbidität und höherer Überlebenswahrscheinlichkeit (Steptoe, Deaton & Stone, 2015).
  3. **Selbststeuerung und langfristige Lebensstabilität:** Längsschnittdaten der Dunedin-Geburtskohorte ($N = 1\,037$, verfolgt bis zum Alter von 32 Jahren) zeigen einen kontinuierlichen Gradienten, über den Selbststeuerungs-Kompetenzen Gesundheit, finanzielle Absicherung und soziale Stabilität im Erwachsenenalter vorhersagen (Moffitt et al., 2011).
  4. **Ressourcen-, Zeit- und Beziehungssouveränität:** Ein erfolgreiches Erwachsenenleben erfordert geschützte kognitive Bandbreite (Mani, Mullainathan, Shafir & Zhao, 2013), körperliche Leistungsfähigkeit, finanzielle Robustheit (Lusardi & Mitchell, 2014) sowie tragfähige familiäre und soziale Bindungen (Perry-Jenkins & Gerstel, 2020).

### 1.3 Zentrale Leitfragen dieses Konzepts

1. **F1 (Horizontweitung):** Welche über Aufräumen und Wäschepflege hinausgehenden materiellen, kognitiven, hygienischen, textilen, informationellen, digitalen und sozialen Themenfelder gehören sachlogisch zum Wirkungsbereich „Klarheit und Ordnung“?
2. **F2 (Evidenz und Grenzen):** Welche kausalen bzw. korrelativen Wirkungsmechanismen sind empirisch belegt — und wo müssen populäre Alltagsmythen wegen fehlender Replikation oder fehlender Übertragbarkeit korrigiert werden?
3. **F3 (Wirksamkeitsrangfolge):** Wie ordnen sich die identifizierten Themenfelder heuristisch nach ihrer gewichteten Wirksamkeit für ein erfolgreiches Leben — und wie empfindlich reagiert diese Rangfolge auf Gewichtungs- und Bewertungsänderungen?
4. **F4 (Curriculums-Selektion):** Welche Themen bilden den verbindlichen Kern von `meister-klarheit-ordnung`, wie erfolgt die gestufte Umsetzung, welche Schnittstellen verweisen auf die fünf Schwester-Lernpfade und was bleibt bewusst außerhalb der ZAM Academy?

---

## 2. Interdisziplinärer Forschungsstand und Methodenkritik

Eine nachhaltige Didaktik für Erwachsene darf nicht auf anekdotischen Lebenshilfe-Slogans aufbauen. Nachfolgend werden die sieben zentralen Bezugsdisziplinen zusammengeführt — jeweils unter expliziter Trennung zwischen robust belegten Mechanismen, korrelativen Befunden und kontroversen bzw. nicht replizierten Effekten.

### 2.1 Kognitions-, Neuro- und Umweltpsychologie des Lebensraums

Die physische Gestaltung der unmittelbaren Wohnumgebung wirkt nicht erst über bewusste ästhetische Urteile, sondern bereits auf frühen Stufen der visuellen Verarbeitung und der psychophysiologischen Stressregulation:

- **Visuelle Reizkonkurrenz (*Biased Competition*):** Funktionelle Bildgebungsstudien am menschlichen visuellen Kortex zeigen, dass mehrere gleichzeitig im Gesichtsfeld präsentierte Objekte wechselseitig um neuronale Repräsentation konkurrieren und einander unterdrücken (McMains & Kastner, 2011). Eine visuell überladene Umgebung erhöht den notwendigen Top-down-Aufmerksamkeitsaufwand, um irrelevante Reize auszublenden und fokussiert zu handeln.
- **Häusliche Unordnung, Stimmung und Cortisol-Tagesprofil:** In der naturalistischen UCLA-CELF-Studie (Center on Everyday Lives of Families; $N = 60$ Ehepartner aus 30 Doppelverdiener-Familien) analysierten Saxbe und Repetti (2010) sprachliche Beschreibungen selbstgeführter Hausrundgänge zusammen mit Speichel-Cortisol-Tagesprofilen und Stimmungsprotokollen über drei Werktage. Frauen, die ihr Zuhause stärker mit Begriffen von Unordnung und unfertigen Baustellen beschrieben, zeigten ein signifikant abgeflachteres diurnales Cortisolprofil — einen Marker chronischer Belastung — sowie zunehmende depressive Stimmung im Tagesverlauf, selbst nach statistischer Kontrolle für Ehezufriedenheit und Neurotizismus. Umgekehrt gingen Beschreibungen eines erholsamen Zuhauses mit steileren (physiologisch günstigeren) Cortisolabfällen einher. *Kritische Einordnung:* Bei den Männern der Stichprobe zeigte sich derselbe Effekt nicht signifikant — ein deutlicher Hinweis darauf, dass nicht das bloße Vorhandensein von Gegenständen allein wirkt, sondern die **subjektiv erlebte Zuständigkeit und Verantwortung** für deren Beseitigung (vgl. Abschnitt 2.7).
- **Besitzüberfluss, „Psychological Home“ und Prokrastination:** In einer Strukturgleichungsanalyse mit über 1\,300 Erwachsenen wiesen Roster, Ferrari und Jurkat (2016) nach, dass chronische Überfülle an Besitz (*clutter*) als direkter Antagonist zum Gefühl eines psychologischen Zuhauses (*psychological home*) wirkt und das subjektive Wohlbefinden deutlich senkt. Nachfolgende Analysen verbinden chronisches Aufschieben (*procrastination*) über verschiedene Altersgruppen hinweg signifikant mit problematischer Besitzanhäufung und geringerer Lebenszufriedenheit (Ferrari, Roster, Crum & Pardo, 2018; grundlegend zur Prokrastination: Steel, 2007).
- **Wohnung als Regulations- und Erholungsraum:** Umweltpsychologische Übersichtsarbeiten zeigen, dass Wohnräume Emotionen, Identität und soziale Interaktion fortlaufend mitregulieren (Graham, Gosling & Travis, 2015). Im Rahmen der *Attention Restoration Theory* (Kaplan, 1995; systematische Übersicht: Stevenson, Schilhab & Bentsen, 2018) benötigen erschöpfte exekutive Aufmerksamkeitsressourcen reizarme bzw. „sanft faszinierende“ Erholungsbedingungen, die eine überladene, dauerhaft unerledigte Aufgaben signalisierende Umgebung gerade verhindert.

**Methodenkritische Bewertung:** Während die neurokognitive Reizkonkurrenz experimentell gesichert ist (McMains & Kastner, 2011), stützt sich die häusliche Clutter-Literatur überwiegend auf Querschnitts- und Beobachtungsdesigns (daher in Abschnitt 4 als Evidenzstufe **Mittel (B)** bewertet). Kausal ist von einer **Bidirektionalität** auszugehen: Erschöpfung und Aufschieben erzeugen Unordnung, und sichtbare Unordnung erhöht wiederum Stress und Ausweichverhalten.

### 2.2 Verhaltenswissenschaft, Exekutive Entlastung und Gewohnheitsarchitektur

Populäre Ordnungsratgeber appellieren häufig an „Disziplin“, „Willenskraft“ oder pauschale „21-Tage-Challenges“. Die neuere Verhaltenswissenschaft korrigiert beide Annahmen grundlegend:

- **Replikationskritik an *Ego Depletion*:** Das klassische Modell der Willenskraft als kurzfristig erschöpfbarem Energiespeicher (*Ego Depletion*) geriet in großangelegten präregistrierten Multilab-Replikationen massiv unter Druck (Hagger et al., 2016: 23 Labore, $N = 2\,141$, gepoolte Effektgröße $d = 0{,}04$ mit Konfidenzintervall um Null). Eine umfassende methodische Synthese von Friese, Loschelder, Gieseler, Frankenbach und Inzlicht (2019) kommt zu dem Schluss, dass die Existenz eines einfachen kurzfristigen Erschöpfungseffekts im Labor empirisch nicht gesichert ist. Für ein Erwachsenen-Lernpaket folgt daraus gerade **kein** Argument für heroische Disziplin, sondern das Gegenteil: *Verhaltenssysteme dürfen nicht auf abendliche Willenskraft bauen, sondern müssen über Kontextreize, niedrige Startreibung und klare Standards funktionieren.*
- **Kontextgekoppelte Gewohnheiten und realistische Zeiträume:** Übersichtsarbeiten zur Gewohnheitspsychologie zeigen, dass ein großer Teil alltäglicher Handlungen nicht über bewusste Entscheidungen, sondern über stabile Kontext-Reaktions-Assoziationen gesteuert wird — und genau deshalb auch unter Stress, Zeitdruck und Müdigkeit stabil bleibt (Wood & Rünger, 2016; Gardner, Lally & Wardle, 2012). In der Feldstudie von Lally, van Jaarsveld, Potts und Wardle (2010, Tabelle 2) wurde die Zeit bis zum Erreichen von 95 % der individuellen Automatizitäts-Asymptote aus 84 Beobachtungstagen für jene **39 Teilnehmenden** modelliert, deren Daten eine gute Kurvenanpassung für tägliche Ess-, Trink- oder Bewegungsgewohnheiten zeigten: der **Median lag bei 66 Tagen** (Spannweite **18 bis 254 Tage**). Entscheidend für die Rückfallprävention: **Ein einzelner ausgelassener Tag beeinträchtigte den langfristigen Gewohnheitsaufbau nicht wesentlich.** Didaktisch folgt daraus: Lernende üben das **Wiederanknüpfen nach einem verpassten Auslöser** — die Zahl 66 wird aber niemals als starres Abschlusskriterium eingesetzt.
- **Wenn-Dann-Pläne (*Implementation Intentions*) und zeitliche Anker:** In der klassischen Meta-Analyse über 94 unabhängige Tests ermittelten Gollwitzer und Sheeran (2006) für konkrete Wenn-Dann-Pläne eine mittlere Effektstärke von $d = 0{,}65$ gegenüber bloßen Zielabsichten. Eine aktuelle Groß-Meta-Analyse über **642 unabhängige Tests** differenziert dieses Bild und bestätigt robuste, je nach Ziel- und Planungskomponente variierende Effekte im Bereich von **$d = 0{,}27$ bis $0{,}66$** (Sheeran, Listrom & Gollwitzer, 2025). Zeitliche Übergangsmarken (*temporal landmarks*, z. B. Wochen- oder Monatsbeginn) wirken zudem als messbare Einstiegsfenster für neue Routinen (*Fresh Start Effect*; Dai, Milkman & Riis, 2014).
- **Kognitive Auslagerung (*Cognitive Offloading*) und Entscheidungsüberlastung:** Risko und Gilbert (2016) systematisieren, wie Menschen ihr begrenztes Arbeitsgedächtnis entlasten, indem sie Erinnerungs- und Entscheidungsanforderungen in die physische Umgebung auslagern (feste Ablagen, sichtbare Checkpunkte, klare Behälter). Gleichzeitig belegt die Meta-Analyse von Chernev, Böckenholt und Goodman (2015), dass **Choice Overload** besonders dann auftritt, wenn viele ungeordnete Optionen auf hohe Aufgabenkomplexität und fehlende Entscheidungsregeln treffen — genau die Situation vor einem überfüllten Kleiderschrank oder einem gemischten Papierstapel.

### 2.3 Operations Management, Warteschlangentheorie und Flussprinzip im Privathaushalt

Die industrielle Prozess- und Qualitätsforschung liefert präzise, auf materielle Haushaltsflüsse übertragbare Gesetze — vorausgesetzt, ihre mathematischen Begriffe und Grenzen werden sauber angewendet:

- **Little’s Law im Alltag ($L = \lambda \cdot W$) — Trennung von Intervall $T$ und Wartezeit $W$:** Das grundlegende Gesetz der Warteschlangentheorie (Little, 1961) besagt, dass der mittlere Bestand im System ($L$, etwa Schmutzwäsche, ungeöffnete Post oder Geschirr auf der Arbeitsfläche) gleich dem Produkt aus mittlerer Ankunftsrate ($\lambda$) und mittlerer Verweildauer ($W$) im System ist:
  $$L = \lambda \cdot W$$
  Bei gleichmäßigem Zustrom $\lambda$ und vollständiger Leerung in einem festen Rücksetz-Intervall $T$ beträgt die mittlere Verweildauer eines Gegenstands **$W = T / 2$**, sodass der mittlere sichtbare Bestand $L = \lambda \cdot T / 2$ und der Spitzenbestand kurz vor dem Aufräumen $L_{\max} = \lambda \cdot T$ ist. Beispiel bei $\lambda = 6\,\text{Teile/Tag}$:
  - Täglicher Reset ($T = 1\,\text{d}$, $W = 0{,}5\,\text{d}$): mittlerer Bestand $L = 3\,\text{Teile}$, Spitze $6\,\text{Teile}$.
  - Wöchentlicher Großputz ($T = 7\,\text{d}$, $W = 3{,}5\,\text{d}$): mittlerer Bestand $L = 21\,\text{Teile}$, Spitze $42\,\text{Teile}$.
  Der **Faktor 7** gilt damit exakt für den **mittleren und maximalen Rückstau ($L$ bzw. $L_{\max}$)** — *nicht* automatisch für die reine Gesamtarbeitszeit! Denn jeder Reset verursacht auch kleine Rüstzeiten (*setup costs*). Der praktische Nutzen kurzer Rücksetz-Routinen liegt vielmehr darin, **nichtlineare Sekundärkosten** zu vermeiden: blockierte Arbeitsflächen (erst freiräumen, bevor man kochen kann), verlorene Suchzeit, eingetrockneten Schmutz und psychische Einstiegshürden.
- **Ausfalltage und Pufferkapazität:** Fällt ein Tag aus (z. B. Krankheit oder Überstunden), bestimmt die Tageskapazität $c$ im Verhältnis zum Zustrom $\lambda$, ob sich ein Stau wieder abbaut (`Restbestand = max(0, Vortag + Zugang − Kapazität)`). Wer an normalen Tagen exakt so viel wegräumt wie neu hinzukommt ($c = \lambda$), trägt einen einmal entstandenen Rückstau dauerhaft vor sich her; erst ein gezielter kleiner Überhang ($c > \lambda$) löst den Stau planbar in wenigen Tagen auf.
- **Batching-Zielkonflikt:** Kurze Durchlaufzeiten sprechen für kleine Mengen und sofortiges Weglegen; energie- und kosteneffizientes **Maschinenwaschen und Geschirrspülen** verlangt jedoch **volle Trommeln bzw. volle Maschinen** (UBA, 2025c). Die Kunst der Haushaltslogistik besteht genau darin, beide Prinzipien sauber zu trennen: *sofortiges Vorsortieren am Zielort* (Wäsche direkt in sortierte Körbe, Geschirr direkt in die Maschine statt auf die Fläche) verbindet niedrige sichtbare Unordnung mit voller Chargen-Effizienz.
- **5S, Poka-Yoke und WIP-Limits:** Eine systematische Übersichtsarbeit zu **5S** (*Seiri* — Aussortieren, *Seiton* — Feste Heimatplätze, *Seiso* — Reinigen als Inspektion, *Seiketsu* — Standardisieren, *Shitsuke* — Aufrechterhalten) dokumentiert konsistente Verbesserungen bei Suchzeiten, Sicherheit, Fehlerquoten und Flächeneffizienz (Randhawa & Ahuja, 2017). Übertragen auf Wohnräume entsprechen physisch begrenzte Behälter einem visuellen **Work-in-Progress-Limit (WIP-Limit)**, *Point-of-Use*-Ablagen minimieren Wege-Reibung (mit **zwingender Sicherheitsgrenze**: Reinigungsmittel gehören immer kindersicher außer Reichweite, auch wenn das einen Handgriff mehr kostet; UBA, 2025b), und eindeutige Rückgabezonen wirken als **Poka-Yoke**.
- **Verteilte Kognition im Informations- und Aufgabenfluss:** Heylighen und Vidal (2008) zeigen aus Perspektive der *Distributed Cognition* und *Situated Action*, warum externe Erfassung (*Capture*), konsequente Klärung des nächsten konkreten Handgriffs (*Clarify*), kontextbezogene Ablage (*Organize*) und regelmäßige kurze Durchsicht (*Review*) Stress senken: Das Arbeitsgedächtnis muss offene Verpflichtungen nicht länger intern wachhalten.

### 2.4 Haushaltshygiene, Reinigungschemie, Raumklima und Gefahrenschutz

Im Unterschied zu weichen Ordnungs-Trends verfügt der Bereich Hygiene, Chemie und Innenraumluftqualität (*Indoor Environmental Quality*, IEQ) über **harte naturwissenschaftliche, toxikologische und epidemiologische Evidenz**:

- **Sinnerscher Kreis der Reinigung (Sinner, 1960):** Jeder Wasch- und Reinigungsprozess wird durch vier gekoppelte Wirkfaktoren bestimmt: **Chemie, Mechanik, Temperatur und Zeit**. Wird ein Faktor reduziert (z. B. niedrigere Temperatur zum Energie- und Faserschutz oder mildere Chemie für Gesundheit und Umwelt), lässt sich dieselbe Reinigungsleistung gezielt durch Erhöhung der anderen Faktoren (längere Einwirkzeit, passende Mechanik wie Mikrofaser oder Einweichen) ausgleichen.
- **Gezielte Hygiene (*Targeted Hygiene*) statt pauschaler Desinfektion:** Die internationale Haushaltshygieneforschung (Bloomfield, 2003; Bloomfield, Rook, Scott & Shanahan, 2016) zeigt, dass pauschale Flächendesinfektion im Normalhaushalt mikrobiologisch unnötig und ökologisch belastend ist. Stattdessen greift **gezielte, risikobasierte Hygiene** an den realen Übertragungs-Knotenpunkten: Hände, Kontaktflächen roher tierischer Lebensmittel (Kreuzkontamination vermeiden; BfR, 2020), Spüllappen/Schwämme, Sanitär-Kontaktpunkte und keimbelastete Wäsche (BZgA/BIÖG, *infektionsschutz.de*; UBA, 2025b).
- **Mikrobiologie von Küchenschwämmen:** Cardinale, Kaiser, Lueders, Schnell und Egert (2017) wiesen in gebrauchten Küchenschwämmen mittels FISH-CLSM und 16S-rRNA-Sequenzierung lokale Bakteriendichten von bis zu **$5{,}4 \times 10^{10}\,\text{Zellen/cm}^3$** nach — darunter opportunistische Erreger der Risikogruppe 2 (*Acinetobacter*, *Moraxella*, *Chryseobacterium*). *Methodische Einordnung:* Beobachtet wurden zudem höhere Anteile einzelner RG2-verwandter Gruppen in Schwämmen, deren Nutzende regelmäßig selbstberichtete Sanitierungsversuche (z. B. Mikrowelle oder Abkochen) angaben; die Autorinnen und Autoren fordern hierzu explizit kontrollierte Versuche. Als robuste, risikominimierende Haushaltsregel gilt daher: Spülschwämme regelmäßig austauschen, waschbare Spültücher nach Gebrauch rasch trocknen lassen und bei mindestens **60 °C mit bleichmittelhaltigem Vollwaschpulver** waschen (BfR, 2020; UBA, 2025c; BZgA/BIÖG).
- **Chemische Haushaltssicherheit und pH-Logik:** Das Umweltbundesamt (UBA, 2025a) und das Bundesinstitut für Risikobewertung (BfR, 2023) warnen eindringlich vor dem Mischen unverträglicher Reinigungsmittel. Insbesondere die Reaktion von **Natriumhypochlorit ($\text{NaOCl}$, Aktivchlor)** mit **Säuren** (Essig, Zitronensäure, saure WC- oder Kalkreiniger) setzt unmittelbar giftiges **Chlorgas ($\text{Cl}_2$)** frei — auch dann, wenn beide Mittel **nacheinander** im selben WC-Becken oder über Rückstände im selben Schwamm aufeinandertreffen! Ebenso gefährlich ist die Reaktion mit Ammoniak (Chloramine). Im Notfall gelten sofortiges Verlassen des Raums, Lüften sowie bei Beschwerden **Notruf 112** bzw. **Giftinformationszentrum**. Für den Normalhaushalt empfiehlt das UBA (2025b) eine **minimalistische pH-Grundausstattung** (Allzweck-/Neutralreiniger, Handspülmittel, milde Säure wie Zitronensäure gegen Kalk — mit Materialgrenzen auf Marmor/Naturstein/Aluminium — plus gute Mechanik) sowie eine stets **kindersichere Aufbewahrung** außer Reichweite.
- **Raumklima, Feuchte, Schimmel und Raumluft-Kognition:** Die Weltgesundheitsorganisation (WHO, 2009) und die Meta-Analyse von Fisk, Lei-Gomez und Mendell (2007) belegen konsistent eine **Erhöhung von Atemwegs- und Asthmabeschwerden um 30 bis 50 %** in feuchten oder schimmelbelasteten Wohnungen. Das Umweltbundesamt (UBA, 2024a, 2024b) zeigt bauphysikalisch, dass **Wäschetrocknen in unzureichend gelüfteten Wohnräumen** erhebliche Feuchtelasten einträgt und kurzes **Stoßlüften** dauerhaft gekippten Fenstern (Auskühlung der Wandlaibungen → Taupunktunterschreitung → Schimmel) überlegen ist. Hinsichtlich der **kognitiven Wirkung schlechter Raumluft** ist eine saubere wissenschaftliche Differenzierung nötig: Während Allen et al. (2016) bei $N = 24$ Bürobeschäftigten niedrigere kognitive Entscheidungswerte unter erhöhtem $\text{CO}_2$ und VOCs maßen, fanden Zhang, Wargocki, Lian und Thyregod (2017) für *reines* $\text{CO}_2$ bis 3\,000 ppm keinen Leistungseinbruch, wohl aber messbare Beeinträchtigungen bei **schlecht gelüfteter Luft mit menschlichen Bioeffluenten**; ein kritisches Review von Du, Tandoc, Mack und Siegel (2020) stuft die isolierte $\text{CO}_2$-Evidenz als uneinheitlich ein. Die belastbare Alltagsregel lautet daher: **Schlecht gelüftete, verbrauchte Raumluft** (mit $\text{CO}_2$ als praxistauglichem Lüftungsindikator) mindert Wohlbefinden und Konzentrationsfähigkeit — regelmäßiges Stoßlüften schützt Gesundheit, Bausubstanz und Klarheit zugleich.

### 2.5 Textilwissenschaft, Waschchemie, Kleidungsmikrobiologie und psychosoziale Wirkung

Der zweite Schwerpunkt des Ausgangsimpulses — Kleidung so zu pflegen, dass sie sauber, geruchsfrei, farbtreu und formstabil bleibt — ruht auf einem präzisen naturwissenschaftlich-normativen Fundament:

- **Normative Grundlage (`DIN EN ISO 3758:2024-04` / GINETEX):** Die Norm *Textilien — Pflegekennzeichnungs-Code mit Symbolen (ISO 3758:2023)* ordnet fünf Symbolfamilien in verbindlicher Reihenfolge (**Waschen, Bleichen, Trocknen, Bügeln, professionelle Textilpflege**) nach dem **Obergrenzen-Prinzip** (GINETEX Germany, 2026a). *Rechtlicher Gestaltungshinweis für die spätere App:* Die GINETEX-Pflegesymbole sind markenrechtlich geschützt (GINETEX, 2026b); vor einer grafischen Nachzeichnung in Quellcode, GitHub Pages oder Offline-ZIP sind die Nutzungs- und Lizenzbedingungen verbindlich zu klären (bis dahin können Textbeschreibungen und eigene Trommel-/Textil-Diagramme genutzt werden).
- **Faserphysik und Waschmittelchemie:**
  - **Zellulosefasern** (Baumwolle, Leinen, Viskose/Lyocell) vertragen alkalischere Waschlaugen, quellen jedoch nass (Viskose verliert nass an Reißfestigkeit und neigt zu Verzug); hohe Waschtemperaturen und starke Mechanik fördern Farb- und Festigkeitsverlust.
  - **Proteinfasern** (Wolle, Seide) bestehen aus Keratin bzw. Fibroin. **Viele** (produktabhängig — stets Deklaration prüfen!) Voll- und Colorwaschmittel enthalten **Proteasen** (eiweißspaltende Enzyme), höhere Alkalität und ggf. Bleiche, die Proteinfasern angreifen; Wärme und starke Trommelmechanik verhaken zudem die Schuppenschicht der Wolle irreversibel (**Verfilzen**). **Wichtige Korrektur gegen einen verbreiteten Alltagsirrtum:** Ein pauschales „Feinwaschmittel“ ist für Wolle und Seide *nicht* automatisch sicher — laut Stiftung Warentest (2025) warnen die meisten getesteten Feinwaschmittel selbst vor der Anwendung auf Wolle und Seide! Die eindeutige Handlungsregel lautet daher: **Wollwaschmittel oder ein ausdrücklich für Wolle und Seide freigegebenes Produkt** verwenden, im Woll-/Kaltprogramm waschen und **liegend trocknen**.
  - **Synthetik- und Elastanfasern** (Polyester, Polyamid, Elastan) sind thermisch empfindlich (hohe Trockner- und Bügeltemperaturen schädigen Elastan → Ausleiern) und vertragen bei Funktionsmembranen keinen Weichspüler.
  - **Waschmittel-Typologie, Beladung und Hygiene (UBA, 2025c; Forum Waschen; BZgA/BIÖG):** **Vollwaschpulver** enthält Sauerstoffbleiche (Natriumpercarbonat + Aktivator TAED) und optische Aufheller — wirksam für weiße Baumwolle, **60-°C-Hygienewäsche** (Handtücher, Bettwäsche, Unterwäsche, Putztücher) sowie die monatliche 60-°C-Maschinenpflege gegen Biofilme, aber farbausbleichend auf Bunt- und Dunkelwäsche. **Colorwaschmittel** verzichtet auf Bleiche und optische Aufheller und enthält Farbübertragungsinhibitoren — für Alltagskleidung genügen in der Regel **20–40 °C** bei korrekter Dosierung nach **lokaler Wasserhärte**, Verschmutzungsgrad und Programmbeladung (Normal-, Pflegeleicht- und Wollprogramme haben unterschiedliche Maximalbeladungen; UBA, 2025c). Chemische Weich- und Hygienespüler sind im gesunden Normalhaushalt laut UBA und BZgA/BIÖG (*infektionsschutz.de*) überflüssig.
- **Flecken-Biochemie (mit Nassbehandlungs-Vorbehalt):** Bei **waschbaren / nass behandelbaren Textilien** müssen **Eiweißflecken** (Blut, Ei, Milch) stets **kalt** vorbehandelt werden, da Wärme Eiweiße denaturiert und dauerhaft an die Faser bindet. Bei Textilien mit dem Symbol **„Nicht waschen“** ist jedoch vor jeder Nassbehandlung das Etikett zu prüfen, weil bereits Wasser zu Verzug, Rändern oder Faserschäden führen kann! **Fettflecken** erfordern Tenside; **Tannin-/Farbstoffflecken** (Kaffee, Obst, Rotwein) reagieren auf Sauerstoffbleiche **nur**, wenn das Bleichen-Dreieck sie ausdrücklich zulässt (leeres Dreieck oder zwei schräge Linien — niemals bei durchgestrichenem Dreieck).
- **Mikrobiologie des Kleidungsgeruchs:** Callewaert et al. (2014) wiesen experimentell nach, dass sich nach körperlicher Aktivität auf **Polyester** selektiv stark geruchsbildende *Micrococcus*-Spezies anreichern, während **Baumwolle** signifikant weniger Geruchsintensität entwickelt. Materialwahl, rasches Trocknen/Lüften nach dem Tragen und rückstandsfreies Waschen durchbrechen den Kreislauf „sauber gewaschener, beim Tragen sofort wieder riechender Synthetik-Shirts“.
- **Lebensdauer, Faserverschleiß und Ökologie:** Empirische Wasch- und Lebenszyklusstudien belegen, dass Waschen bei **20–40 °C** gegenüber 60 °C Energie spart und **Farb- sowie Festigkeitsverluste deutlich mindert** (Laitala, Boks & Klepp, 2011), und dass die Nutzungs- und Pflegephase maßgeblich die Gesamtlebensdauer von Kleidung bestimmt (Laitala, Klepp & Henry, 2018). Napper und Thompson (2016) zeigen zudem, dass die Freisetzung synthetischer Mikrofasern stark von der **Stoffart** abhängt und **komplexen Wechselwirkungen** zwischen Temperatur, Waschmittel und Weichspüler unterliegt (sie belegen jedoch *nicht* isoliert, dass niedrigere Temperatur allein stets weniger Fasern freisetzt). Mechanischer Schutz (Reißverschlüsse schließen, auf links drehen, Wäschenetz, maßvolle Schleuderdrehzahl, Lufttrocknen) schont die Faserstruktur nachweislich.
- **Psychosoziale Wirkung von Kleidung — strenge wissenschaftliche Redlichkeit:**
  - **Grenzen der *Thin-Slice*-Anzugstudie:** Howlett, Pine, Orakçıoğlu und Fletcher (2013) zeigten ($N = 274$), dass ein **Maßanzug** im Vergleich zu einem **Anzug von der Stange** innerhalb von drei Sekunden positiver hinsichtlich Selbstsicherheit, Erfolg, Einkommen und Flexibilität beurteilt wurde — **Vertrauenswürdigkeit** war das *einzige* Merkmal ohne signifikanten Vorteil. Die Studie belegt damit eine schnelle Erstbewertung der **Passform**, ist jedoch **kein direkter Beleg** für Wasch- und Pflegezustand alltäglicher Freizeit- oder Berufskleidung.
  - **Replikationsgrenzen von *Enclothed Cognition*:** Die vielzitierte Arbeit von Adam und Galinsky (2012) postulierte eine Aufmerksamkeitssteigerung im Stroop-Test durch symbolisch aufgeladene Kleidung (Arztkittel). Eine präregistrierte Direktreplikation im selben Journal (Burns, Fox, Greenstein, Olbright & Montgomery, 2019) konnte diesen Stroop-Effekt jedoch **nicht replizieren**.
  - **Konsequenz für ZAM:** Wir versprechen *keine* unbelegten kognitiven oder sozialen Wunderwirkungen von Kleidung, sondern begründen Kleiderpflege sachlich über **belegte Effekte**: materiellen und finanziellen Werterhalt (Laitala et al., 2011, 2018), Geruchsfreiheit und Hygiene (Callewaert et al., 2014; UBA, 2025c), geringere morgendliche Entscheidungsreibung (Chernev et al., 2015) sowie die Erhaltung einer gepflegten, sitzenden Passform.

### 2.6 Informations-, Papier-, Vertrags- und Digitale Ordnung

Eine Horizontweitung für das Erwachsenenleben im 21. Jahrhundert zeigt rasch, dass ein erheblicher Teil der alltäglichen Unordnung in Posteingängen, Papierstapeln, Benachrichtigungsströmen und ungesicherten Endgeräten entsteht:

- **Unterbrechungs- und Wechselkosten:** Experimentelle Studien zeigen, dass häufige Unterbrechungen **Stress, Frustration, Zeitdruck und empfundene Anstrengung signifikant erhöhen** (Mark, Gudith & Klocke, 2008).
- **Benachrichtigungen vs. Smartphone-Präsenz — und Triage nach Konsequenz und Frist:** Im randomisierten Feldexperiment von Kushlev, Proulx und Dunn (2016; $N = 221$) wurden Benachrichtigungen und räumliche Gerätenähe gemeinsam variiert; aktivierte Benachrichtigungen in Reichweite erhöhten selbstberichtete **Unaufmerksamkeit** ($d = 0{,}44$, $t(189) = 3{,}02$, $p = .003$) und **Hyperaktivitätssymptome** ($d = 0{,}45$). Demgegenüber relativiert die Meta-Analyse von Parry (2024; $k = 56$, $n = 7\,093$) den populären *Brain-Drain*-Effekt der bloßen passiven Smartphone-Präsenz (Ward, Duke, Gneezy & Bos, 2017; Skowronek, Seifert & Lindberg, 2023): Über alle kognitiven Domänen hinweg ist kein robuster Gesamteffekt belegt, allenfalls kleine Effekte im Arbeitsgedächtnis. **Wichtige Korrektur für die Praxis-Regel:** Kushlev et al. verglichen *keine* Absendertypen. Eine pauschale Regel „menschlich-dringend vs. maschinell-stumm“ wäre sogar gefährlich, weil sie amtliche Bevölkerungsschutz-Warnungen wie die **BBK-Warn-App NINA** (BBK, 2026) stummschalten und belanglose Gruppenchats durchlassen würde! Die belastbare Triage-Regel für digitale *und* physische Eingänge lautet daher: **Priorisierung nach Konsequenz und Frist** (*„Was passiert, wenn ich bis Sonntag warte?“*).
- **Kognitive Bandbreitensteuer von Finanz- und Verwaltungschaos — und saubere rechtliche Fristentrennung:** Mani, Mullainathan, Shafir und Zhao (2013) zeigen in *Science*, wie akute finanzielle Belastungen kognitive Bandbreite binden; Lusardi und Mitchell (2014) belegen den langfristigen ökonomischen Nutzen grundlegender Finanzübersicht. Im deutschen Alltag müssen für private Unterlagen **drei rechtlich verschiedene Größen sauber getrennt** werden (niemals in eine pauschale Binärregel vermischen!):
  1. **Gesetzliche Aufbewahrungspflicht:** Nach **§ 14b Abs. 1 Satz 5 UStG** sind Nichtunternehmer (bzw. Unternehmer im nichtunternehmerischen Bereich) verpflichtet, Rechnungen oder Zahlungsbelege über steuerpflichtige Werklieferungen oder sonstige Leistungen im Zusammenhang mit einem Grundstück **2 Jahre** aufzubewahren (Fristbeginn: Schluss des Kalenderjahres der Rechnungsstellung). *Abgrenzung Vermieter:* Dauerhafte Wohnungsvermietung gilt auch bei steuerfreien Umsätzen umsatzsteuerlich als unternehmerische Tätigkeit (§ 2 UStG; BMF FAQ E-Rechnung, Fragen 3 und 13) — hier greift die **8-jährige** gesetzliche Pflicht nach **§ 14b Abs. 1 Satz 1 UStG**.
  2. **Zivilrechtliche Verjährungs- und Gewährleistungsfristen:** Regelmäßige Verjährungsfrist **3 Jahre** ab Schluss des Jahres (§§ 195, 199 Abs. 1 BGB); kaufrechtliche Mängelansprüche regelmäßig **2 Jahre** bzw. **5 Jahre bei Bauwerken** ab Ablieferung (**§ 438 BGB**); werkvertragliche Mängelansprüche (Handwerker-/Bauarbeiten) **2 Jahre** bei Arbeiten an einer Sache bzw. **5 Jahre bei Bauwerken** ab **Abnahme** (**§ 634a Abs. 1 Nr. 1–2, Abs. 2 BGB**).
  3. **Praxisempfehlungen der Verbraucherzentrale** (Verbraucherzentrale, 2025): Handwerkerrechnungen für Privatpersonen mindestens **2 Jahre**, für **selbst nutzende Eigentümer:innen 6 Jahre** (Vermieter: 8 Jahre Pflicht, s. o.); Kontoauszüge mindestens **3 Jahre**; Personenstandsurkunden, Erbscheine, Renten-, Sozialversicherungs- und Immobiliendokumente **„dauerhaft aufbewahren“** (für Abschlusszeugnisse nennt die VZ mindestens **30 Jahre**).
- **Digitale Grundordnung, Kontenschutz und Datensicherung:** Das **Bundesamt für Sicherheit in der Informationstechnik (BSI)** empfiehlt Verbraucherinnen und Verbrauchern klar **regelmäßige, externe, räumlich getrennte Datensicherungen** (BSI, 2026a), einen **Passwortmanager** für lange, einmalige Passwörter, **Zwei-Faktor-Authentifizierung (2FA)** (BSI, 2026b) sowie zunehmend **Passkeys** als phishingresistente Anmeldung ohne Passwort (BSI, 2026c). Die bekannte **3-2-1-Backup-Regel** (3 Kopien, 2 Medien, 1 externer Ort — ergänzt um eine vom Netz getrennte Offline-Kopie gegen Ransomware) wird als etablierte Continuity-Praxis vermittelt (im BSI-Kontext u. a. in den Hilfsmitteln zum **BSI-Standard 200-4 BCM** für Organisationen dokumentiert; BSI, 2023), jedoch ausdrücklich *nicht* falsch als Wortlaut der BSI-Verbraucherseite ausgewiesen.

### 2.7 Soziale Haushaltsökologie (*Mental Load*), Lebensmittelökologie und klinisch-ethische Grenzen

- **Unsichtbare kognitive Hausarbeit (*Mental Load*):** Daminger (2019) zerlegte kognitive Hausarbeit auf Basis qualitativer Interviews ($N = 70$ Personen / 35 Paare) in vier Phasen: **Antizipieren, Identifizieren, Entscheiden und Überwachen** (*Monitoring*). Neuere Querschnittsdaten von Aviv, Waizman, Kim, Liu und Rodsky (2025; $N = 322$ Mütter über 30 Haushaltsaufgaben) trennen empirisch zwischen kognitiver Planung und physischer Ausführung und belegen signifikante Zusammenhänge zwischen kognitiver Haushaltslast und selbstberichtetem Stress bzw. psychischem Wohlbefinden (während Carlson, Miller, Sassler & Hanson, 2016, spezifisch den Zusammenhang zwischen Hausarbeitsteilung und Partnerschafts-/Sexualzufriedenheit untersuchen; breite Übersicht: Perry-Jenkins & Gerstel, 2020). *Methodische Redlichkeit:* Querschnitts- und Interviewstudien belegen die Belastung, erlauben aber keine exakte quantitative Vorhersage, wie viel Stress eine einzelne Umverteilung abbaut — daher bewertet das Modell `T15` mit Evidenzstufe **Mittel (B)**, und Labor 6 simuliert **unbesetzte Verantwortungs- und Erinnerungslücken** statt künstlicher Stress-Punkte!
- **Ressourcen- und Lebensmittelökologie:** Nach der revidierten amtlichen Berichterstattung des **Umweltbundesamtes (UBA, 2026)** fielen in deutschen Privathaushalten im Jahr **2024** rund **56,7 kg Lebensmittelabfälle pro Kopf** an (insgesamt **4,74 Mio. Tonnen**; gegenüber **64,1 kg/Kopf** im Jahr 2023 und einem Rückgang um **10,5 kg/Kopf** seit 2020 nach rückwirkender Neuberechnung der Jahre 2020–2023; ältere unrevidierte Reihen sind damit nicht vergleichbar). Ordnung im Kühlschrank und Vorrat (Sichtbarkeit, FIFO) ist ein wirksamer Hebel — mit einer **wichtigen lebensmittelhygienischen Ausnahme** nach dem **Bundeszentrum für Ernährung (BZfE, 2025)**: Ein später gekauftes Produkt kann ein früheres **Verbrauchsdatum („zu verbrauchen bis“)** tragen als ein älteres Produkt mit Mindesthaltbarkeitsdatum; das Datum schlägt dann strikt das Kaufdatum!
- **Klinisch-ethische Grenzen (Nicht-Therapie-Prinzip):** Ein seriöses Erwachsenen-Lernpaket grenzt alltägliche Überforderung sauber von drei klinischen Konstellationen ab — ohne Lernende zu pathologisieren oder hohe Hürden für Hilfesuchende aufzubauen:
  1. **Pathologisches Horten (*Hoarding Disorder*, ICD-11 6B24 / DSM-5):** Kernmerkmal ist anhaltende Schwierigkeit, sich von Gegenständen zu trennen, verbunden mit Leidensdruck oder eingeschränkter Nutzbarkeit wichtiger Wohnbereiche (Frost & Hartl, 1996; Mataix-Cols et al., 2010; APA, 2026). Unterstützung ist sinnvoll, **lange bevor** eine Wohnung gesundheitsgefährdend wird — z. B. niedrigschwellig über die eigene Hausarztpraxis oder psychotherapeutische Sprechstunden.
  2. **ADHS und exekutive Funktionsunterschiede:** Das internationale Konsenspapier der *World Federation of ADHD* (Faraone et al., 2021) dokumentiert dauerhafte Unterschiede in Organisation, Zeitabschätzung und Arbeitsgedächtnis. Visuell transparente, schrittarme Systeme (offene Behälter, Ablagen am Entstehungsort, kurze Timer-Resets) helfen allen Lernenden und sind für neurodivergente Erwachsene besonders tragfähig.
  3. **Depressive Erschöpfung und chronische Überlastung:** Der **3-Minuten-Niedrigenergie-Modus** steht **allen** Lernenden offen — benannt nach verfügbarer Zeit und Tagesenergie, niemals nach einer Diagnose. Bei anhaltender Erschöpfung nennt das Modul sachlich offizielle Anlaufstellen (Hausarztpraxis, Psychotherapie, Familien-/Schuldnerberatung).

---

## 3. Horizontweitung: Die vollständige Systemlandkarte (6 Domänen, 16 Themenfelder)

Weitet man den Blick vom ursprünglichen Impuls („Lebensraum sauber + Kleidung formstabil“) auf das gesamte wissenschaftliche Wirkungsfeld, ergibt sich eine zusammenhängende **Systemlandkarte aus 6 Domänen und 16 Themenfeldern (`T01`–`T16`)**.

```mermaid
flowchart TB
  subgraph A["Domäne A: Kognitive & Verhaltensarchitektur"]
    T01["T01 Visuelle Ruhe & Umgebungsreibung"]
    T02["T02 Fluss- & Engpass-Steuerung (5S, WIP, Resets)"]
    T03["T03 Gewohnheitsstabilisierung & Niedrigenergie"]
  end

  subgraph B["Domäne B: Physischer Lebensraum & Gesundheit"]
    T04["T04 Raumklima, Lüften, Feuchte & Schimmel"]
    T05["T05 Gezielte Hygiene, Reinigungschemie & Sicherheit"]
    T06["T06 Entrümpeln, Besitz-Ökologie & Zufluss-Filter"]
  end

  subgraph C["Domäne C: Textil- & Kleidungsmeisterschaft"]
    T07["T07 Textil- & Waschchemie, ISO 3758 & Faserkunde"]
    T08["T08 Flecken-Triage, Trocknen & Formstabilität"]
    T09["T09 Modulare Garderoben-Architektur"]
  end

  subgraph D["Domäne D: Informations-, Papier- & Digitalklarheit"]
    T10["T10 Papier-, Post-, Vertrags- & Fristenordnung"]
    T11["T11 Digitale Ruhe, Push-Hygiene & Konten-/Datenschutz"]
    T12["T12 Aufgaben- & Open-Loop-System"]
  end

  subgraph E["Domäne E: Vorrats-, Küchen- & Geräte-Ökologie"]
    T13["T13 Kühl-, Vorrats- & Küchenlogistik (FIFO)"]
    T14["T14 Wartung, Instandhaltung & Reparatur"]
  end

  subgraph F["Domäne F: Soziale & Psychische Haushalts-Ökologie"]
    T15["T15 Geteilte Ordnung & Mental-Load-Abbau"]
    T16["T16 Ergonomie, Schlaf- & Erholungszonen"]
  end

  T01 --> T02
  T06 --> T01
  T02 --> T05
  T02 --> T07
  T02 --> T13
  T07 --> T04
  T07 --> T08
  T08 --> T09
  T01 --> T11
  T10 --> T12
  T11 --> T12
  T02 --> T15
  T03 --> T02
  T04 --> T16
  T01 --> T16
```

### Systematischer Katalog aller 16 entdeckten Themenfelder

| ID | Domäne | Themenfeld | Zentrale Alltags- und Forschungsfrage | Primäre Bezugsdisziplinen |
| --- | --- | --- | --- | --- |
| `T01` | A | **Visuelle Ruhe & Umgebungsreibung (*Choice & Friction Architecture*)** | Wie gestalte ich Räume und Ablagen so, dass gute Handlungen minimalen Aufwand erfordern und Chaos/Ablenkung aktiv gebremst wird? | Neuro-/Umweltpsychologie, Verhaltensökonomie |
| `T02` | A | **Fluss- & Engpass-Steuerung (5S, Heimatplätze, WIP-Limits, Mikro-Resets)** | Warum versagen seltene Großputze ($L = \lambda \cdot T / 2$), wie löse ich den Batching-Konflikt und wie halten Kurz-Resets Flächen dauerhaft frei? | Operations Management, Warteschlangentheorie, 5S |
| `T03` | A | **Gewohnheitsstabilisierung & Niedrigenergie-Protokolle** | Wie verankere ich Ordnungsroutinen über Kontextreize und Wenn-Dann-Pläne — inklusive Wiederanknüpfen nach Aussetzern und 3-Minuten-Modus? | Gewohnheitspsychologie, Selbstregulation |
| `T04` | B | **Raumklima, Lüften, Feuchte & Schimmelprävention (IEQ)** | Wie schütze ich Atemwege, Bausubstanz und Konzentrationsfähigkeit durch Stoßlüften, Feuchtekontrolle (inkl. Wäschetrocknen) und Frischluft? | Bauphysik, Umweltmedizin, IEQ |
| `T05` | B | **Gezielte Haushaltshygiene, Reinigungschemie & Gefahrenschutz** | Wo ist Hygiene wirklich kritisch (Schwämme, Küche, Bad), wie wirkt der Sinnersche Kreis auf der pH-Skala und wie vermeide ich Chlorgas-, Kinder- und Materialgefahren? | Haushaltsmikrobiologie, Chemie, Toxikologie |
| `T06` | B | **Entrümpeln, Besitz-Ökologie & Zufluss-Kontrolle (*Inbound Filtering*)** | Wie reduziere ich Überbestand ohne Schuldgefühle und unterbinde neuen Unrat bereits vor dem Kauf bzw. an der Haustür? | Umwelt-/Konsumpsychologie, Lebenszyklusdenken |
| `T07` | C | **Textil- & Waschchemie, DIN EN ISO 3758 & Faserkunde** | Wie sortiere und wasche ich Zellulose-, Protein- und Synthetikfasern hygienisch, sparsam und zerstörungsfrei (inkl. Beladung, Wasserhärte, Wollwaschmittel-Regel)? | Textiltechnik, Waschmittelchemie, Normung |
| `T08` | C | **Flecken-Triage, Trocknen, Formstabilität & Kleidungs-Langlebigkeit** | Wie verhindere ich irreversibel fixierte Flecken (unter Beachtung der Nassbehandlungs-Erlaubnis), Geruchsbiofilme auf Synthetik, Einlaufen, Verfilzen und Ausleiern? | Biochemie, Textilmikrobiologie, Hauswirtschaft |
| `T09` | C | **Modulare Garderoben-Architektur & Pflege-Workflow** | Wie senkt eine aufeinander abgestimmte, kapazitätsbegrenzte Garderobe morgendliche Entscheidungsreibung, Wäschestau und Fehlkäufe? | Entscheidungspsychologie, Konsumforschung |
| `T10` | D | **Papier-, Post-, Vertrags- & Fristenordnung (inkl. Notfall-Basis)** | Wie verhindere ich Papierstapel, Mahnungen und verlorene Nachweise — unter sauberer Trennung von gesetzlicher Pflicht (§ 14b UStG), Verjährung und VZ-Empfehlung? | Verbraucherrecht, Verwaltungsökologie |
| `T11` | D | **Digitale Ruhe, Push-Hygiene & Konten-/Datenschutz (BSI, Passkeys, 3-2-1)** | Wie priorisiere ich Meldungen nach Konsequenz/Frist (inkl. NINA) und schütze Daten & Konten (externe Backups / 3-2-1, Passwortmanager, 2FA, Passkeys)? | HCI, Kognitionspsychologie, IT-Sicherheit |
| `T12` | D | **Persönliches Aufgaben- & Open-Loop-System (*Capture–Clarify–Review*)** | Wie lagere ich offene Verpflichtungen, Termine und Kleinkram so aus dem Arbeitsgedächtnis aus, dass nichts durchrutscht und der Kopf abends frei bleibt? | Verteilte Kognition, Arbeitspsychologie |
| `T13` | E | **Kühl-, Vorrats- & Küchenlogistik (FIFO + Datumsausnahme, Food-Waste-Stopp)** | Wie verhindern klare Kühl-/Vorratszonen, Sichtbarkeit und datumsbewusstes FIFO Zeitverlust beim Kochen, Doppelkäufe und Lebensmittelabfälle? | Haushaltslogistik, Ernährungsökologie |
| `T14` | E | **Wartung, Instandhaltung & Reparatur-Kultur (Geräte & Wohnung)** | Wie verlängern kleine zyklische Wartungsroutinen (Flusensieb, 60-°C-Maschinenpflege, Dichtungen, Textil-Kleinreparatur) die Lebensdauer teurer Haushaltsgüter? | Technik-/Instandhaltungskunde, Ökonomie |
| `T15` | F | **Geteilte Ordnung & Abbau von unsichtbarem *Mental Load* im Haushalt** | Wie werden Antizipation, Planung, Entscheidung und Überwachung in Partnerschaft, Familie oder WG sichtbar geteilt und ausfallsicher geregelt? | Familiensoziologie, Arbeits-/Organisationspsychologie |
| `T16` | F | **Ergonomie, Schlaf-/Arbeitsplatz-Klarheit & Erholungszonen** | Wie trennen räumliche Zonen und klare Übergänge Erwerbsarbeit (Homeoffice), Familienalltag und Schlaf-/Erholungsqualität? | Arbeits-/Schlafpsychologie, Umweltpsychologie |

---

## 4. Gewichtetes Wirksamkeitsmodell für ein erfolgreiches Leben

### 4.1 Methodik, Bewertungskriterien und epistemische Grenzen

Um die 16 Themenfelder begründet und nachprüfbar nach ihrer **Wirksamkeit für ein erfolgreiches Leben** zu strukturieren, wird eine **transparente mehrkriterielle Entscheidungsanalyse (MCDA)** eingesetzt.

> **Methodische Einordnung (Heuristik statt Entscheidungsautomatik):** Die Einzelnoten ($s_i \in [1{,}0;\,5{,}0]$ in 0,5-Schritten) bilden keine statistische Meta-Analyse auf einer gemeinsamen Effektgrößenskala — dafür sind die Disziplinen (etwa Asthma-Risikoverhältnisse bei Schimmel, Cohen’s $d$ bei Benachrichtigungen und qualitative Soziologie beim *Mental Load*) strukturell zu heterogen. Zudem liegen die mittleren Ränge 3 bis 9 rechnerisch innerhalb von nur `0,20` Punkten; Sensitivitätstests zeigen, dass bereits $\pm 0{,}5$-Verschiebungen bei Einzelnoten oder eine Verschiebung des ZAM-Gewichts um 1 Prozentpunkt (`25 % → 26 %`) benachbarte Ränge tauschen (etwa `T11` vor `T01`). **Die Tabelle ist deshalb als transparente Priorisierungs- und Cluster-Heuristik zu lesen** — die tatsächliche Modulauswahl kombiniert diese Heuristik bewusst mit dem **Zielbild-Auftrag des Lernpfads** und den **Grenzen der Schwester-Pakete**.

#### Bewertungsdimensionen der Lebenswirksamkeit ($W_{\text{Leben}}$, $\sum_{i=1}^{6} w_i = 1{,}00$)

| Kürzel | Dimension | Gewicht $w_i$ | Verankerung der Skala (1 = gering · 3 = spürbar · 5 = hochwirksam) |
| --- | --- | ---: | --- |
| `Kog` | **Kognitive & Stress-Entlastung** | `0,25` | 1: kaum Einfluss auf Kopf/Stress · 3: spürbare Erleichterung in einzelnen Situationen · 5: tägliche, breite Entlastung von Grundstress, Reizlast oder Arbeitsgedächtnis |
| `Zeit` | **Laufender Zeit- & Reibungs-ROI** | `0,20` | 1: einmaliger kleiner Effekt · 3: spürbare Erleichterung wiederkehrender Abläufe · 5: strukturelle Entropie- und Reibungsbremse, die Suchzeiten, blockierte Flächen und akute Wochenend-Kraftakte dauerhaft abfedert *(ohne pauschal mehrere Stunden absolute Zeitersparnis zu versprechen)* |
| `Ges` | **Körperliche Gesundheit & Sicherheit** | `0,20` | 1: kein direkter Gesundheitsbezug · 3: indirekter Schutz (z. B. Hygiene/Schlaf) · 5: direkter Schutz vor nachgewiesenen Gesundheits- oder Unfallrisiken (Atemwege, Infektionen, Chlorgas) |
| `Soz` | **Soziale, familiäre & berufliche Wirkung** | `0,15` | 1: rein individuell · 3: verbessert Alltagskomfort im Umfeld · 5: starker Hebel für Partnerschaft, Familienklima, Kindervorbild oder gepflegtes Auftreten |
| `Ökon` | **Wirtschaftlicher & materieller Werterhalt** | `0,10` | 1: kaum Geldwert · 3: moderate Ersparnis (Verbrauch/Fehlkäufe) · 5: hoher Schutz vor Ersatzkosten, Mahn-/Verlustschäden oder Wertverlust (Bausubstanz, Daten, Kleidung, Lebensmittel) |
| `Sys` | **Systemische Hebelwirkung** | `0,10` | 1: isolierte Einzelfähigkeit · 3: stützt 1–2 andere Lebensbereiche · 5: Multiplikator, der fast alle anderen Erwachsenen-Lernpfade (Ernährung, Bewegung, Elternschaft, Erholung) ermöglicht |

$$W_{\text{Leben}} = 0{,}25\,\text{Kog} + 0{,}20\,\text{Zeit} + 0{,}20\,\text{Ges} + 0{,}15\,\text{Soz} + 0{,}10\,\text{Ökon} + 0{,}10\,\text{Sys}$$

#### Getrennt ausgewiesene Entscheidungsgrößen (nicht in $W_{\text{Leben}}$ vermischt)

1. **Evidenzstärke (GRADE-angelehnt, streng an das Studiendesign gebunden):**
   - **Hoch (A):** Meta-Analysen, randomisierte Feldexperimente, kontrollierte Expositionsstudien oder harte naturwissenschaftlich-toxikologische/normative Befunde.
   - **Mittel (B):** Überwiegend querschnittliche, qualitative oder beobachtende Haushaltsstudien (z. B. Clutter-Wohlbefinden in `T01`, Mental-Load-Interviews/-Surveys in `T15`), amtliche Mengendaten ohne direkte Haushalts-RCT (`T13`) sowie betriebswirtschaftlich-ingenieurwissenschaftliche Übersichtsarbeiten mit Übertragungsbedarf (`T02`, `T12`, `T14`).
   - **Moderat / Indirekt (C):** Überwiegend theoretische Ableitung aus verwandten Konstrukten ohne direkte Feldstudien zum konkreten Alltagskonzept (`T09`).
2. **ZAM-Didaktik-Fit (`ZAM`, Skala 1–5):** Misst, wie gut sich ein Themenfeld über **dauerhaftes Handlungs- und Entscheidungswissen (Spaced Repetition)** und **interaktive SVG-Labore** vermitteln lässt.
3. **Kombinierte ZAM-Modul-Priorität ($P_{\text{ZAM}}$):**
   $$P_{\text{ZAM}} = 0{,}75\,W_{\text{Leben}} + 0{,}25\,\text{ZAM}$$

#### Sensitivitätsprofile zur Robustheitsprüfung

- **Profil „Familie mit Kindern“ (`Fam`):** `Kog = 0,20`, `Zeit = 0,20`, `Ges = 0,20`, `Soz = 0,25`, `Ökon = 0,05`, `Sys = 0,10`.
- **Profil „Hohe Erschöpfung / Neurodivergenz (ADHS)“ (`NiedrE`):** `Kog = 0,35`, `Zeit = 0,25`, `Ges = 0,15`, `Soz = 0,05`, `Ökon = 0,05`, `Sys = 0,15`.

### 4.2 Gesamtrangliste aller 16 Themenfelder nach Lebenswirksamkeit

*(Sortiert primär nach exaktem ungerundetem $W_{\text{Leben}}$, bei Gleichstand nach $P_{\text{ZAM}}$; kaufmännische Rundung `ROUND_HALF_UP` auf zwei Nachkommastellen.)*

| Rang | ID | Themenfeld | Kog (`0,25`) | Zeit (`0,20`) | Ges (`0,20`) | Soz (`0,15`) | Ökon (`0,10`) | Sys (`0,10`) | **$W_{\text{Leben}}$** | Evidenz | ZAM-Fit | **$P_{\text{ZAM}}$** | Profil Fam | Profil NiedrE | Einordnung |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| 1 | `T02` | Fluss- & Engpass-Steuerung (5S, Heimatplätze, WIP-Limits, Mikro-Resets) | 4,5 | 5,0 | 3,0 | 4,5 | 3,5 | 5,0 | **4,25** | Mittel (B) | 4,5 | **4,31** | 4,30 | 4,43 | Tier 1 (Kern) |
| 2 | `T01` | Visuelle Ruhe & Umgebungsreibung (Choice & Friction Architecture) | 5,0 | 4,5 | 3,0 | 4,0 | 3,0 | 5,0 | **4,15** | Mittel (B) | 4,5 | **4,24** | 4,15 | 4,43 | Tier 1 (Kern) |
| 3 | `T13` | Kühl-, Vorrats- & Küchenlogistik (FIFO, Sichtbarkeit, Food-Waste-Stopp) | 3,5 | 4,5 | 4,5 | 3,5 | 4,5 | 4,0 | **4,05** | Mittel (B) | 4,5 | **4,16** | 4,00 | 4,03 | Tier 3 (→ Ernährung) |
| 4 | `T11` | Digitale Ruhe, Push-Hygiene & Konten-/Datenschutz (BSI, Passkeys, 3-2-1) | 5,0 | 4,0 | 2,5 | 3,5 | 4,5 | 4,5 | **3,98** | Hoch (A) | 5,0 | **4,23** | 3,85 | 4,20 | Tier 2 (in Var. B) |
| 5 | `T15` | Geteilte Ordnung & Abbau von unsichtbarem Mental Load im Haushalt | 4,5 | 4,0 | 3,0 | 5,0 | 2,5 | 4,5 | **3,98** | Mittel (B) | 4,0 | **3,98** | 4,13 | 4,08 | Tier 2 (in Var. B) |
| 6 | `T12` | Persönliches Aufgaben- & Open-Loop-System (Capture–Clarify–Review) | 5,0 | 4,5 | 2,0 | 4,0 | 3,5 | 4,5 | **3,95** | Mittel (B) | 4,0 | **3,96** | 3,93 | 4,23 | Tier 2 / → Trägheit |
| 7 | `T04` | Raumklima, Lüften, Feuchte & Schimmelprävention (IEQ) | 4,0 | 3,0 | 5,0 | 3,0 | 4,5 | 4,0 | **3,90** | Hoch (A) | 5,0 | **4,18** | 3,78 | 3,88 | Tier 1 (Kern) |
| 8 | `T03` | Gewohnheitsstabilisierung & Niedrigenergie-Protokolle | 4,5 | 4,5 | 3,0 | 3,5 | 2,5 | 5,0 | **3,90** | Hoch (A) | 4,0 | **3,93** | 3,90 | 4,20 | Tier 3 (→ Trägheit) |
| 9 | `T05` | Gezielte Haushaltshygiene, Reinigungschemie & Gefahrenschutz | 3,0 | 4,0 | 5,0 | 4,0 | 3,5 | 3,5 | **3,85** | Hoch (A) | 5,0 | **4,14** | 3,93 | 3,70 | Tier 1 (Kern) |
| 10 | `T06` | Entrümpeln, Besitz-Ökologie & Zufluss-Kontrolle (Inbound Filtering) | 4,5 | 4,0 | 2,5 | 3,5 | 4,0 | 3,5 | **3,70** | Mittel (B) | 4,0 | **3,78** | 3,63 | 3,85 | Tier 1 (Kern) |
| 11 | `T16` | Ergonomie, Schlaf-/Arbeitsplatz-Klarheit & Erholungszonen | 4,0 | 3,0 | 4,5 | 3,0 | 2,0 | 4,5 | **3,60** | Mittel (B) | 3,5 | **3,58** | 3,60 | 3,75 | Tier 3 (→ Körper) |
| 12 | `T07` | Textil- & Waschchemie, DIN EN ISO 3758 & Faserkunde | 2,5 | 4,0 | 4,0 | 4,0 | 4,5 | 3,0 | **3,58** | Hoch (A) | 5,0 | **3,93** | 3,63 | 3,35 | Tier 1 (Kern) |
| 13 | `T10` | Papier-, Post-, Vertrags- & Fristenordnung (inkl. Notfall-Basis) | 4,5 | 3,5 | 1,5 | 3,5 | 5,0 | 4,0 | **3,55** | Mittel (B) | 5,0 | **3,91** | 3,43 | 3,70 | Tier 1/2 (in Var. B) |
| 14 | `T08` | Flecken-Triage, Trocknen, Formstabilität & Kleidungs-Langlebigkeit | 2,5 | 3,5 | 3,0 | 4,5 | 4,5 | 2,5 | **3,30** | Hoch (A) | 5,0 | **3,73** | 3,40 | 3,03 | Tier 1 (Kern) |
| 15 | `T09` | Modulare Garderoben-Architektur & Pflege-Workflow | 3,5 | 4,0 | 1,5 | 4,0 | 4,0 | 2,5 | **3,23** | Moderat (C) | 3,5 | **3,29** | 3,25 | 3,23 | Tier 2 (Optional) |
| 16 | `T14` | Wartung, Instandhaltung & Reparatur-Kultur (Geräte & Wohnung) | 2,0 | 2,5 | 3,0 | 2,0 | 5,0 | 2,5 | **2,65** | Mittel (B) | 4,5 | **3,11** | 2,50 | 2,50 | Tier 2 (Optional) |

### 4.3 Zentrale Cluster-Befunde und Sensitivitätsanalyse

Statt einzelne Nachkommastellen zu überinterpretieren, liefert die MCDA **fünf robuste strategische Cluster-Befunde**:

1. **Stabile Spitzengruppe für Systemarchitektur (`T02`, `T01`):** *Fluss- & Engpass-Steuerung* (`4,25`) und *Visuelle Ruhe & Umgebungsreibung* (`4,15`) liegen im Standard-, Familien- (`4,30` / `4,15`) und Niedrigenergie-Profil (`4,43` / `4,43`) durchweg ganz oben. Ordnung muss daher als **Fluss- und Reibungsdesign** starten — erst danach folgen die konkreten Material-, Hygiene- und Textiltechniken.
2. **Dichtes oberes Cluster jenseits des Ausgangsimpulses (`T11`, `T15`, `T04`, `T05`):**
   - `T11` (*Digitale Ruhe, Push-Hygiene & Konten-/Datenschutz*, $W_{\text{Leben}} = 3{,}98$, $P_{\text{ZAM}} = 4{,}23$) und `T15` (*Geteilte Ordnung & Mental Load*, $3{,}98$; im Familienprofil mit `4,13` in der Spitzengruppe) bilden zentrale moderne Alltagshebel.
   - `T04` (*Raumklima & Schimmel*, $3{,}90$, $P_{\text{ZAM}} = 4{,}18$) und `T05` (*Gezielte Hygiene & Chemiesicherheit*, $3{,}85$, $P_{\text{ZAM}} = 4{,}14$) kombinieren hohe gesundheitliche Evidenz (`Hoch A`) mit erstklassiger ZAM-Lehrbarkeit (`5,0`).
   - Im Familienprofil liegen `T05` und `T12` exakt gleichauf bei ungerundet `3,925` (gerundet `3,93`).
3. **Schnittstellen-Klarheit zu den Schwester-Lernpfaden (`T13`, `T03`, `T16`):** Drei sehr wirksame Felder — `T13` (*Kühl-/Vorratslogistik*, `4,05`), `T03` (*Gewohnheitsaufbau*, `3,90`) und `T16` (*Schlaf-/Ergonomie-Zonen*, `3,60`) — gehören mit ihrem Schwerpunkt in `gesunde-ernaehrung`, `traegheit-besiegen` und `gesunder-koerper`. In `meister-klarheit-ordnung` werden nur ihre unmittelbaren Ordnungs-Schnittstellen verankert (freie Küchenfläche & datumsbewusste FIFO-Ausnahme, 3-Minuten-Notfall-Reset, reizarme Schlaf-/Arbeitsfläche).
4. **Ehrliche Begründung des Textil-Kerns (`T07`, `T08`, `T09`):** Rein nach allgemeiner Lebenswirksamkeit rangieren Waschchemie (`T07`: Rang 12, `3,58`), Flecken/Form (`T08`: Rang 14, `3,30`) und Garderobe (`T09`: Rang 15, `3,23`) im unteren Mittelfeld; durch den hohen ZAM-Fit (`5,0`) verbessern sich `T07` auf `P_ZAM`-Rang 9 (`3,93`) und `T08` auf `P_ZAM`-Rang 13 (`3,73`). Dass `T07` und `T08` dennoch zu **Tier 1 (Kern)** gehören, wird bewusst **nicht** durch eine Zahlenmanipulation begründet, sondern offen durch die **Kombination aus Kernauftrag des Lernpfads (`klarheit-ordnung`), sehr hoher ZAM-Didaktik-Eignung und starkem materiellem/alltagspraktischem Nutzen**. `T09` (Evidenz Moderat C) bleibt entsprechend eine kompakte Synthese-Lektion statt eines eigenen großen Lernbereichs.
5. **Sensitivitäts-Übersicht (Cluster-Konstanz):**
   - **Oberes Feld Familie (`Fam`):** `T02` (`4,30`), `T01` (`4,15`), `T15` (`4,13`), `T13` (`4,00`), `T05` (`3,93`), `T12` (`3,93`).
   - **Oberes Feld Niedrigenergie/ADHS (`NiedrE`):** `T02` (`4,43`), `T01` (`4,43`), `T12` (`4,23`), `T11` (`4,20`), `T03` (`4,20`), `T15` (`4,08`).
   - **Oberes Feld ZAM-Kombipriorität ($P_{\text{ZAM}}$):** `T02` (`4,31`), `T01` (`4,24`), `T11` (`4,23`), `T04` (`4,18`), `T13` (`4,16`), `T05` (`4,14`), `T15` (`3,98`), `T12` (`3,96`).

---

## 5. Stoffauswahl: Vier-Stufen-Klassifikation, Zuschnitt-Varianten und Curriculums-Entwurf

### 5.1 Vier-Stufen-Klassifikation (Tier 1 bis Tier 4)

| Stufe | Rolle im Ökosystem | Zugeordnete Themenfelder | Begründung |
| --- | --- | --- | --- |
| **Tier 1 — Verbindlicher Kern** | Zwingender Bestandteil von `meister-klarheit-ordnung` | `T02`, `T01`, `T04`, `T05`, `T06`, `T07`, `T08` | Verbindet das kognitive/prozessuale Fundament (Fluss, Reibung, Zufluss) mit gesundem Wohnraum (Raumklima, gezielte Hygiene, Chemiesicherheit) und dem Kernauftrag Textil-/Kleidungsmeisterschaft. |
| **Tier 2 — Strategische Erweiterung (in Variante B integriert)** | Hebt das Modul auf ganzheitliche Alltags-Klarheit | `T10` (Papier/Fristen), `T11` (Digitale Ruhe & Konten-/Datenschutz), `T15` (Geteilte Ordnung & Mental Load), kompakt: `T12` (Open-Loop), `T09` (Garderobe), `T14` (Maschinenpflege) | Schließt die wirksamsten modernen Chaos- und Konfliktquellen (Push-Fragmentierung, Datenverlust, Fristen, Mental Load) ohne eigenen siebten Lernpfad ein. |
| **Tier 3 — Schnittstellen zu Schwester-Lernpfaden** | Hier nur als knapper Brückenbaustein; Vertiefung im Zielpaket | `T03` (→ `traegheit-besiegen`), `T13` (→ `gesunde-ernaehrung`), `T16` (→ `gesunder-koerper`), Kinder-Mitmachen (→ `super-eltern`), Vorsorgemappe/Vollmachten (→ `alternde-eltern`) | Vermeidet Doppelungen über die sechs Erwachsenen-Lernpfade und stärkt die Kohärenz des Weltwissen-Atlas. |
| **Tier 4 — Bewusst ausgeschlossen** | Kein Inhalt der ZAM Academy | Pathologisches Horten / Psychotherapie, Interior-Ästhetik-Trends, Extrem-Minimalismus als Ideologie, Steuer-/Anlageberatung, Rechtsberatung | Wahrt wissenschaftliche Redlichkeit, Nicht-Therapie-Grenze und Zeitlosigkeit des Wissens. |

### 5.2 Vergleich der drei Zuschnitt-Varianten und gestufte Lieferstrategie

| Kriterium | **Variante A: Fokussierter Kern „Lebensraum & Kleidung“** | **Variante B: Ganzheitliche „Alltags-Klarheit“ *(Gewähltes Zielbild)*** | **Variante C: Zweiteilung in zwei Weltwissen-Pakete** |
| --- | --- | --- | --- |
| **Umfang** | 4 Lernbereiche (LB 1–4) · **15 Lektionen** · 4 Hauptlabore (+ 15 Lektions-Werkstätten) | **6 Lernbereiche (LB 1–6) · 22 Lektionen** · 6 Hauptlabore (+ 22 Lektions-Werkstätten) | Paket 1 (LB 1–4: 15 Lekt.) + künftiges Paket 2 `digitale-klarheit` (17 Zeichen ≤ 32-Zeichen-Kataloglimit, ~12–14 Lekt.) |
| **Enthaltene Themen** | `T01`, `T02`, `T04`, `T05`, `T06`, `T07`, `T08` + kompakte Garderobe (`T09`) | Alle Inhalte aus A **plus** LB 5 (`T10`, `T11`, Brücke `T12`) und LB 6 (`T15`, Brücken `T13`/`T16`) — also **+7 Lektionen / +2 LB** gegenüber A | Wie A in Paket 1; `T10`, `T11`, `T12` in separatem Paket 2 |
| **Einordnung der Paketgröße** | Sehr schlank | Bewusst kompaktes, sauber prüfbares Erwachsenenpaket *(zum Vergleich: über alle 256 bestehenden Schulpakete liegt der Median bei 39 Lektionen, Spanne 7–87; `mathematik-realschule-9` hat 32 Lektionen)* | Scharfe Trennung, aber 7. Lernpfad im Atlas nötig |
| **Stärken / Risiken** | Eng am Ausgangsimpuls, lässt aber moderne Hochhebel (Benachrichtigungen, Datensicherung, Fristen, Mental Load) aus | Deckt alle Top-Hebel unter dem Titel *„Meister der Klarheit und Ordnung“* ab; gestuft umsetzbar ohne Qualitätsverlust | Erfordert neue Atlas-Struktur und zerreißt zusammengehörige Klarheits-Routinen |

#### Gestufte Umsetzung von Variante B (im Einklang mit `docs/erwachsenen-lernpfade.md`, Abschnitt 5)

Da `meister-klarheit-ordnung` das **erste Erwachsenen-Lernpaket** ist und zugleich als **Referenz-Template für fünf weitere Pakete** dient, folgt die Umsetzung der ausdrücklichen Empfehlung aus `docs/erwachsenen-lernpfade.md` (Abschnitt 5) sowie dem einstimmigen Review-Votum (**E5 = gestuft**):

1. **Stufe 1 (Referenz-Erst-PR): LB 1 + LB 3 = 8 Lektionen**
   - Deckt sofort **beide Hälften des Zielbilds** ab — Raum-/Flussordnung (LB 1) und Textil-/Wasch- inkl. Trocknungsentscheidung (LB 3) — und erprobt beide Labor-Archetypen (**dynamische Simulation** in LB 1 und **normative Regel-/Dosierprüfung** in LB 3) mit vollständigem ZAM-Kartenzyklus, `coverage.json`, SVG-Visualisierungen und Tests.
2. **Stufe 2 (Ausbau-PR 1): + LB 2 (Raumklima, Hygiene & Chemiesicherheit) + LB 4 (Flecken, Form & Garderobe) = +7 Lektionen (gesamt 15).**
3. **Stufe 3 (Ausbau-PR 2): + LB 5 (Papier, Fristen & Digitale Resilienz) + LB 6 (Geteilte Ordnung & Mental Load) = +7 Lektionen (gesamt 22).**

**Verbindliche Stabilitäts- und Release-Verträge für den gestuften Ausbau:**
- **Stabile semantische Lektions-IDs (keine Nummern!):** Nach Erstveröffentlichung sind Lektions-IDs, Slugs und Atom-/Item-IDs unveränderliche Verträge (`AGENTS.md`, Regel 6). Alle IDs sind semantisch benannt (z. B. `visuelle-ruhe`, `pflegeetikett-iso-3758`) — niemals `l01`–`l22`.
- **ZAM-Zellmetadaten:** `typical_age_min: 18`, echte ULIDs, `curricula` mit `provider: "zam-academy"`, `subject: "meister-klarheit-ordnung"`, `topic_code: "etappe-<n>"` (gemäß `docs/erwachsenen-lernpfade.md`, Abschnitt 3.4).
- **Versionierung bei Ausbaustufen:** Jede neue Stufe hebt sowohl die Paketversion (`node scripts/package-version.mjs bump meister-klarheit-ordnung`) als auch die `version` in `cell.json` an, damit bestehende ZAM-Lernende die neuen Lektionen und Karten zuverlässig erhalten.
- **Release-Abhängigkeit in `zam-os/zam`:** Tests gegen die reale ZAM-Funktion `parseAcademyIndex` + `enrichAcademyCells` zeigen, dass bestehende ZAM-Clients das Paket über Titelsuche finden, `resolveFacet` in `zam-os/zam` (`src/kernel/library/academy-browse.ts`) jedoch `world_subjects` noch ignoriert und das Paket aktuell unter `other` (Weltwissen) bzw. `uebergreifend` (Schulsicht) einordnet. Zum ersten Live-Release ist daher ein begleitender Companion-PR in `zam-os/zam` einzuplanen, der `world_subjects` in der Facetten-Auflösung unterstützt (Testziel: Treffer unter `lebensfuehrung → klarheit-ordnung`, kein Treffer in Schulsicht).

### 5.3 Ausgearbeiteter Curriculums-Entwurf für Variante B (6 Lernbereiche, 22 Lektionen)

**Durchgängige Architektur-Standards (`AGENTS.md` §3 & Erwachsenenstandard):**
- **Wiederkehrender Beispielhaushalt (*Alex & Sam*):** Ein fiktiver Alltagshaushalt mit Erwerbsarbeit und wechselnder Tagesenergie verbindet alle sechs Lernbereiche (ein fehlendes sauberes Hemd am Morgen verknüpft Rückstau, Pflegeetikett und unklare Zuständigkeit). Insbesondere in LB 5 und LB 6 arbeiten alle Übungen ausschließlich mit **fiktiven Beispielfällen**, sodass niemals persönliche Sicherheitslücken oder reale Familienkonflikte im `localStorage` gespeichert werden.
- **Interaktivität in jeder Lektion (22/22):** Neben den **6 übergreifenden Hauptlaboren** erhält **jede einzelne der 22 Lektionen** ein eigenes interaktives SVG-Schaubild bzw. eine kompakte Lektions-Werkstatt mit **3 erreichbaren, per Test belegten Zielen** (analog zum Referenzmuster `bwr-realschule-9`) sowie Aufgaben auf Stufe 1 (geführt) und Stufe 2 (Alltags-Transfer mit Zielkonflikten).
- **Prüfbare `coverage.json`-Kompetenzen:** Jede Lektion trägt unten bereits einen prüfbaren Kompetenzsatz; Handlungen, die real zu Hause stattfinden (z. B. eigenen Eingangskorb einrichten oder Kleiderschrank aussortieren), werden sauber als `status: "supported"` statt `implemented` geführt.

#### LB 1 · Klarheit als System: Visuelle Ruhe, Fluss und Reibung *(Stufe 1 · Akzent: Klar-Türkis · 4 Lektionen)*

| Stabile Lektions-ID | Titel | Prüfbare Kernkompetenz (`coverage.json`) | Lektions-Interaktion |
| --- | --- | --- | --- |
| `visuelle-ruhe` | Warum Chaos erschöpft (und Willenskraft allein nicht reicht) | Du erklärst die Wirkung visueller Reizkonkurrenz und kognitiver Auslagerung und wählst Umgebungs- statt Willenskraft-Hebel für erschöpfte Feierabende (`implemented`). | Interaktives SVG-Wohnzimmer (Reizdichte & Ablage-Reibung umschalten) |
| `fluss-und-wip` | Ordnung als Fluss ($L = \lambda \cdot T / 2$), 5S und Sicherheitsgrenzen | Du wendest feste Heimatplätze, WIP-Limits und den Unterschied zwischen sofortigem Vorsortieren und voller Maschinenbeladung auf Haushaltsengpässe an — und stellst kindersichere Lagerung von Reinigern vor Griffnähe (`implemented`). | Hauptlabor 1 (Fluss-, WIP- & Ausfalltag-Simulator) |
| `tagesreset-notfall` | Der 12-Minuten-Tagesreset und der 3-Minuten-Niedrigenergie-Modus | Du formulierst auslösergekoppelte Wenn-Dann-Resets, wählst für Tage mit wenig Zeit/Energie den 3-Minuten-Minimalmodus und setzt Routinen nach einem Aussetzer sachlich fort (`implemented`; reale Umsetzung `supported`). | Interaktiver Reset- & Wiederanknüpf-Baukasten (Stufe 1/2) |
| `entruempeln-zufluss` | Entrümpeln ohne Schuldgefühl und Zufluss-Kontrolle | Du wendest klare Entscheidungsregeln für Überbestand und Zufluss-Filter an und erkennst, wann bei starker Trennungsschwierigkeit frühzeitig externe Unterstützung (z. B. Hausarztpraxis) sinnvoll ist (`implemented`; eigenes Entrümpeln `supported`). | Zufluss- & Entscheidungs-Triage (3-Körbe-Fallwerkstatt) |

- **Hauptlabor 1 — *Fluss-, WIP- & Ausfalltag-Simulator*:** Trennt sauber zwischen **Rücksetz-Intervall $T$**, **mittlerer Wartezeit $W = T/2$**, mittlerem/maximalem **Bestand $L$ / $L_{\max}$** und **aktiven Minuten** (mit explizit ausgewiesenen Rüstkosten pro Reset). **Stufe-2-Modus:** Simuliert einen Ausfalltag (z. B. Tag 3 übersprungen) nach `Restbestand = max(0, Vortag + Zugang − Kapazität)` (zeigt z. B., warum Kapazität 6 bei Zugang 6 den Stau endlos fortschreibt, während Kapazität 8 ihn bis Tag 6 auf `0, 0, 6, 4, 2, 0, 0` abbaut) sowie den **Batching-Zielkonflikt** (Wäsche vorsortieren vs. volle Waschtrommel).

#### LB 2 · Gesunder Lebensraum: Raumklima, Hygiene und sichere Reinigungschemie *(Stufe 2 · Akzent: Frisch-Grün · 4 Lektionen)*

| Stabile Lektions-ID | Titel | Prüfbare Kernkompetenz (`coverage.json`) | Lektions-Interaktion |
| --- | --- | --- | --- |
| `raumklima-schimmel` | Raumklima, Stoßlüften und Schimmelprävention | Du begründest bauphysikalisch, warum Stoßlüften Kippfenstern überlegen ist, steuerst Feuchtelasten (inkl. Wäschetrocknen) und ordnest verbrauchte Raumluft als Gesundheits- und Konzentrationsfaktor ein (`implemented`). | Hauptlabor 2a (Feuchte-/Taupunkt- & Lüftungs-Simulator) |
| `sinner-ph-reiniger` | Sinnerscher Kreis und Putzmittel-Minimalismus | Du kompensierst mildere Chemie oder niedrigere Temperatur gezielt über Zeit und Mechanik und ordnest Neutral-, Säure- und Fett-Reiniger sicher passenden Oberflächen zu (`implemented`). | Interaktiver Sinnerscher-Kreis- & Oberflächen-Explorer |
| `chemie-sicherheit` | Chemische Gefahrensicherheit im Haushalt | Du erkennst gefährliche Reiniger-Kombinationen (Chlorreiniger + Säure → $\text{Cl}_2$, Chlor + Ammoniak → Chloramine) einschließlich Rückstands-Verschleppung im Schwamm/Becken, stoppst rechtzeitig und kennst die Notfallkette (Raum verlassen, lüften, 112 / Giftinformationszentrum) (`implemented`). | Hauptlabor 2b (Reiniger- & Rückstands-Prüfstand) |
| `gezielte-hygiene` | Gezielte Hygiene (*Targeted Hygiene*) in Küche und Bad | Du unterscheidest kritische Übertragungsknoten (Hände, rohe Lebensmittel, Spüllappen/Schwämme, Sanitär) von unkritischen Flächen und wendest Wechsel-/60-°C-Regeln gegen Keimverschleppung an (`implemented`). | Küchen- & Bad-Risiko-Zonen-Scanner (SVG) |

- **Hauptlabor 2 — *Raumklima-, pH- & Sicherheits-Werkstatt*:** (a) Feuchte-/Taupunkt-Profil bei Stoßlüften vs. Kippfenster mit/ohne Wäscheständer; (b) Reiniger-Prüfstand mit **Pflicht-Eingabe „Vorheriges Mittel / Rückstand (Schwamm oder Becken)“**: Bei unverträglichem oder unbekanntem Rückstand ist **„Stopp — kein weiteres Mittel anwenden / erst gründlich spülen oder Tuch wechseln“** die zielerfüllende Antwort; eine gefährliche Kombination kann das Ziel unabhängig von der Reinigungsleistung niemals erreichen.

#### LB 3 · Textil- und Waschmeisterschaft: Fasern, ISO 3758, Waschchemie und Trocknen *(Stufe 1 · Akzent: Indigo-Blau · 4 Lektionen)*

| Stabile Lektions-ID | Titel | Prüfbare Kernkompetenz (`coverage.json`) | Lektions-Interaktion |
| --- | --- | --- | --- |
| `faserkunde-alltag` | Faserkunde für den Alltag (Zellulose, Protein, Synthetik) | Du ordnest Alltagstextilien ihrer Faserklasse zu und erklärst typische Schadens- und Geruchsmechanismen (Keratin-Verfilzung, Viskose-Nassverzug, Elastan-Hitze, *Micrococcus*-Geruch auf Polyester) (`implemented`). | Interaktiver Faser-Querschnitt- & Reaktions-Explorer (SVG) |
| `pflegeetikett-iso-3758` | DIN EN ISO 3758 sicher lesen (inkl. Trocknungs-Entscheidung) | Du entschlüsselst alle fünf Gruppen des Pflegekennzeichens nach dem Obergrenzen-Prinzip und triffst zu einem festen Textiletikett die passende Wasch-, Bleich- und Trocknungs-Entscheidung (`implemented`). | Interaktiver Etikett-Decoder mit Hervorhebung der einschränkendsten Vorgabe |
| `waschmittel-dosierung` | Waschmittel-Chemie, Beladung und Dosierung nach Wasserhärte | Du wählst passend zu Farbe, Faser und Etikett zwischen Voll-, Color- und ausdrücklich für Wolle/Seide freigegebenem Waschmittel, bestimmst anhand einer Dosiertabelle (Härtebereich, Verschmutzung, Programmbeladung) die korrekte Menge und begründest den Verzicht auf unnötige Weich-/Hygienespüler (`implemented`). | Hauptlabor 3 (Etikett-, Programm- & Dosier-Prüfstand) |
| `sortieren-temperatur-maschine` | Sortieren, 20–40/60-°C-Strategie und Maschinenpflege | Du trennst Alltagswäsche (20–40 °C für Farb- und Festigkeitsschutz) von Hygienetextilien (60 °C mit Vollwaschpulver), berücksichtigst volle Trommeln und wendest die monatliche 60-°C-Maschinenpflege plus Flusensieb-/Tür-Trocknung an (`implemented`; reale Umsetzung `supported`). | Wäschekorb-Sortier- & Maschinenpflege-Werkstatt |

- **Hauptlabor 3 — *Etikett-, Programm-, Dosier- & Trocknungs-Prüfstand*:** Startet stets mit einem **festen Pflegeetikett** (hebt die entscheidende Einschränkung — z. B. durchgestrichenes Bleichdreieck oder „nicht trocknergeeignet“ — im SVG hervor), stellt **Programmkapazität, tatsächliche Beladung und eine Beispiel-Dosiertabelle** bereit und bewertet objektiv **Verträglichkeit, Trocknungswahl und Dosiergenauigkeit** (ohne ungedeckte exakte kWh- oder Keimzahlen vorzutäuschen). *(Hinweis: GINETEX-Markenlizenz vor Zeichnung exakter Symbole klären; bis zur Freigabe klare Text-/Diagramm-Notation nutzen.)*

#### LB 4 · Kleidung dauerhaft in Form halten: Flecken, Pflege und Garderobe *(Stufe 2 · Akzent: Warm-Bernstein · 3 Lektionen)*

| Stabile Lektions-ID | Titel | Prüfbare Kernkompetenz (`coverage.json`) | Lektions-Interaktion |
| --- | --- | --- | --- |
| `flecken-triage` | Flecken-Triage nach Stoffklasse und Etikett | Du prüfst zuerst, ob das Textil nass behandelbar ist, und wählst für Eiweiß-, Fett- und Tanninflecken Reihenfolge, Temperatur und Bleichzulässigkeit ohne Faser- oder Farbschaden (`implemented`). | Hauptlabor 4 (Flecken- & Formstabilitäts-Triage) |
| `mechanik-trocknen-lagern` | Mechanik, Trocknen, Lüften, Dämpfen und Lagern | Du verhinderst Verzug, Pilling, Ausleiern und Mottenbefall durch Wäschevorbereitung (Reißverschlüsse, auf links, Wäschenetz), passende Trocknungsart (liegend vs. hängend), Lüften statt Überwaschen und richtige Bügeltemperatur (`implemented`). | Interaktive Pflege- & Trocknungs-Fallwerkstatt |
| `garderoben-workflow` | Modulare Garderoben-Architektur und Wäsche-Kreislauf | Du erkennst, wie überfüllte Kleiderschränke Entscheidungsreibung und Wäschestau verstärken, und strukturierst einen schlanken Saison-Kern mit schnellem Rücklauf vom Wäscheständer in den Schrank (`implemented`; eigene Umsetzung `supported`). | Garderoben-Bestands- & Entscheidungs-Check (Beispiel *Alex & Sam*) |

- **Hauptlabor 4 — *Flecken- & Formstabilitäts-Triage*:** 12 realistische Fälle (inkl. Kontrastpaare mit identischem Fleck, aber geändertem Bleich-Dreieck oder „Nicht waschen“-Symbol!) mit direkter SVG-Rückmeldung zu Faser- und Farbrisiko.

#### LB 5 · Informations-, Papier- und Digitale Grundordnung *(Stufe 3 · Akzent: Schiefer-Violett · 4 Lektionen)*

| Stabile Lektions-ID | Titel | Prüfbare Kernkompetenz (`coverage.json`) | Lektions-Interaktion |
| --- | --- | --- | --- |
| `post-und-open-loops` | Papier-, Post- und Open-Loop-Fluss nach Konsequenz und Frist | Du wendest das Ein-Eingang-Prinzip und die Frist-Frage (*„Was passiert, wenn ich bis Sonntag warte?“*) auf eingehende Briefe und Zusagen an (`implemented`; eigene Umsetzung `supported`). | Posteingangs-Triage (fiktive Wochenpost *Alex & Sam*) |
| `aufbewahrungsfristen` | Aufbewahrungs-, Verjährungs- und Gewährleistungsfristen in Deutschland | Du trennst gesetzliche Pflicht (§ 14b UStG), Verjährung/Gewährleistung (§§ 195, 438 BGB) und Verbraucherzentrale-Empfehlungen (inkl. Eigentümer/Vermieter 6 Jahre, dauerhaft aufbewahrte Urkunden) und grenzt die allgemeine Ablage von der Vorsorgemappe (`alternde-eltern`) ab (`implemented`). | Hauptlabor 5a (Dokumenten- & Fristen-Triage) |
| `digitale-ruhe-triage` | Digitale Ruhe, Benachrichtigungs-Triage und Dateiordnung | Du steuerst Benachrichtigungen nach Konsequenz und Dringlichkeit (behältst Warn-Apps wie NINA aktiv, bündelst Unwichtiges) und benennst Dateien konsistent (`JJJJ-MM-TT_Thema_Absender`) (`implemented`). | Benachrichtigungs- & Datei-Triage-Werkstatt |
| `digitale-resilienz` | Digitale Resilienz: Backups, Passwortmanager, 2FA und Passkeys | Du prüfst eine fiktive Gerätesicherung auf Single-Points-of-Failure (Diebstahl, Defekt, Ransomware, Kontoverlust) und wendest externe/getrennte Sicherungen (3-2-1 inkl. Offline-Kopie), Passwortmanager, 2FA und Passkeys korrekt an (`implemented`). | Hauptlabor 5b (Fiktiver Gerätesicherungs- & Verlust-Check) |

- **Hauptlabor 5 — *Fristen-Triage & Fiktiver 3-2-1-Verlust-Prüfstand*:** Arbeitet strikt am fiktiven Beispielhaushalt *Alex & Sam* (kein Speichern persönlicher Sicherheitslücken im `localStorage`!).

#### LB 6 · Gemeinsame Ordnung im Alltag: Mental Load, Zonen und Langzeit-Stabilität *(Stufe 3 · Akzent: Korallen-Rot · 3 Lektionen)*

| Stabile Lektions-ID | Titel | Prüfbare Kernkompetenz (`coverage.json`) | Lektions-Interaktion |
| --- | --- | --- | --- |
| `mental-load-sichtbar` | Unsichtbaren *Mental Load* erkennen und ausfallsicher teilen | Du ordnest Haushaltsaufgaben den vier Phasen kognitiver Arbeit (Antizipieren, Identifizieren, Entscheiden, Überwachen) zu, entdeckst unbesetzte Erinnerungslücken bei Abwesenheit einer Person und formulierst vollständige Zuständigkeiten (`implemented`). | Hauptlabor 6 (4-Phasen-Lücken- & Vertretungs-Diagramm) |
| `zonen-kueche-familie` | Sichtbare Zonen: Brücken zu Küche, Erholung und Familie | Du hältst Küchenflächen frei, wendest FIFO mit der Datums-Ausnahme (*Verbrauchsdatum vor Kaufdatum* nach BZfE) an und gestaltest reizarme Schlaf-/Arbeits- und kindgerechte Rückgabezonen (`implemented`). | Zonen- & Kühlschrank-Datums-Check (SVG) |
| `wochen-quartals-rhythmus` | Wochen- und Quartalsrhythmus ohne Rückfall-Drama | Du verbindest wöchentliche, monatliche und halbjährliche Wartungsanker (Post, Wäsche, Kühlschrank, 60-°C-Maschinenpflege, Saisoncheck) mit sachlicher Rückfall-Korrektur (`implemented`; reale Umsetzung `supported`). | Jahres- & Wochenrhythmus-Planer (Beispielhaushalt) |

- **Hauptlabor 6 — *4-Phasen-Verantwortungs- & Ausfall-Diagramm (Beispiel Alex & Sam)*:** Hält reine Ausführungsstunden konstant, zeigt aber, wer noch an Waschmittel-Nachkauf, Terminkontrolle oder Abholung denken muss — und blendet im Szenario „Sam ist eine Woche unterwegs“ die unbesetzten Planungs- und Überwachungsschritte direkt im SVG auf (ohne künstlichen Stress- oder Fairness-Score und ohne Speicherung realer Beziehungsdaten im `localStorage`).

### 5.4 ZAM-Kartenprinzipien und Abgrenzung zu bestehenden Schulpaketen

Jede Lektion wird in genau **ein ZAM-Atom** mit **3–4 kurzen, strikt atomaren Karten** überführt (Stufe 1: 8 Atome / ca. 28–32 Karten; Vollausbau Variante B: 22 Atome / ca. 70–85 Karten; `typical_age_min: 18`, echte ULIDs, `topic_code: "etappe-<n>"`).

- **Grundregel für ZAM-Karten:** Eine Karte prüft genau **eine** abrufbare Alltags-Entscheidung oder Wirkregel — niemals zwei Fragen gleichzeitig, niemals bloßes Namen-Auswendiglernen („nach Daminger 2019“), niemals tägliche Gewissensfragen.
- **Präzisierte Beispielkarten:**
  - *Chemie/Sicherheit:* „Du hast das Waschbecken mit Zitronensäure entkalkt und willst mit demselben Schwamm Chlorreiniger auftragen. Was ist die richtige Sofort-Entscheidung — und warum?“ → *Stopp, nicht anwenden: Säure + Natriumhypochlorit setzen giftiges Chlorgas ($\text{Cl}_2$) frei.*
  - *Textil/Waschmittel:* „Woran erkennst du vor dem Waschen eines Wollpullovers, dass ein Waschmittel geeignet ist?“ → *Es ist ein Wollwaschmittel oder ausdrücklich auf der Packung für Wolle und Seide freigegeben (viele Universal-, Color- und auch Feinwaschmittel greifen Proteinfasern an).*
  - *Biochemie/Flecken:* „Frischer Blutfleck auf einem waschbaren Baumwollhemd: Mit welcher Temperatur beginnst du — und warum?“ → *Sofort kalt ausspülen; Wärme lässt Eiweiß gerinnen und fixiert den Fleck dauerhaft in der Faser.*
  - *Fristen (§ 14b UStG):* „Du lässt als Privatperson dein Bad reparieren. Wie lange gilt die gesetzliche Aufbewahrungspflicht für die Handwerkerrechnung nach § 14b UStG?“ → *2 Jahre ab Schluss des Kalenderjahres der Rechnungsstellung (für Eigentümer/private Vermieter empfiehlt die Verbraucherzentrale 6 Jahre).*
  - *Digitale Resilienz:* „Welcher Teil einer Backup-Strategie schützt deine Sicherung zusätzlich gegen Erpressungstrojaner (Ransomware)?“ → *Mindestens eine vom Netz getrennte (Offline-) oder unveränderbare Kopie, die Schadsoftware auf dem Rechner nicht verschlüsseln kann.*
  - *Mental Load (Entscheidungsfall):* „Alex bedient die Waschmaschine, aber Sam merkt immer, wann Waschmittel leer ist, und bestellt nach. Welcher unsichtbare Anteil der Arbeit liegt noch bei Sam?“ → *Das Antizipieren und Überwachen (kognitive Planungs- und Kontrollarbeit).*
- **Bewusste Abgrenzung zu bestehenden Schulpaket-Karten:** In der ZAM Academy existieren bereits schulische Karten zu Teilaspekten — u. a. Mischverbot/Gefahrstoffe (`nt-mittelschule-8`), Stoßlüften (`gpg-mittelschule-5`), Datensicherung (`informatik-realschule-8`) und Passwörter (`informatik-mittelschule-6`). Die Karten von `meister-klarheit-ordnung` wiederholen keinen Schulstoff, sondern prüfen gezielt die **erwachsene Haushalts- und Entscheidungsanwendung** (z. B. Rückstands-Verschleppung im Küchenschwamm, Wäschetrocknungs-Feuchtelast, Wiederherstellung nach fiktivem Smartphone-Verlust inkl. Passkeys).

---

## 6. Entscheidungsmatrix und abgestimmte Umsetzungsroute

Die Review-Runde über vier unabhängige Agenten-Reviews auf PR #393 ergab ein außergewöhnlich klares, geschlossenes Bild für die sechs Leitentscheidungen:

| Nr. | Entscheidungsfrage | Review-Konsens | Festgelegte Umsetzungsroute |
| --- | --- | --- | --- |
| **E1** | **Modul-Zuschnitt (Scope)** | Einstimmig **Variante B** (6 LB, 22 Lektionen, verbunden über Beispielhaushalt *Alex & Sam*) | **Variante B** als Zielarchitektur; `docs/erwachsenen-lernpfade.md` §4.2 ist synchronisiert. |
| **E2** | **Rolle des MCDA-Gewichtungsprofils** | **Standardprofil als heuristische Orientierung**, ohne starre Automatik; Niedrigenergie-Option durchgängig anbieten | Heuristische Nutzung offen dokumentiert (§4.1); 3-Minuten-Niedrigenergie-Option für alle verfügbar. |
| **E3** | **Tiefe von `T11` (Digitale Klarheit)** | Einstimmig **(1) kompakt in LB 5**, ergänzt um **Passkeys** und **Triage nach Konsequenz/Frist (inkl. NINA)** sowie korrekte 3-2-1-Quellenzuordnung | In LB 5 (Stufe 3) exakt so verankert. |
| **E4** | **Schnittstelle Küche & Vorrat (`T13`)** | Einstimmig **(1) saubere Grenze zu `gesunde-ernaehrung`**, ergänzt um **FIFO-Ausnahme (Verbrauchsdatum nach BZfE)** | Arbeitsfläche, Schwammhygiene & Datums-Ausnahme hier; Ernährungs-/Vorratsplanung in `gesunde-ernaehrung`. |
| **E5** | **Lieferstrategie für den App-Start** | Einstimmig **(2) gestuft** im Einklang mit `docs/erwachsenen-lernpfade.md` §5 | **Stufe 1 (erster App-PR):** **LB 1 + LB 3 = 8 Lektionen** (Raumordnung + Textil-/Wasch- & Trocknungspflege, 8 Lektions-Interaktionen + 2 Hauptlabore + `coverage.json` + `cell.json`). Danach **Stufe 2** (LB 2 & 4) und **Stufe 3** (LB 5 & 6) mit stabilen IDs und Cell-/Paketversions-Bump. |
| **E6** | **`academy.json` & ZAM-Companion** | Einstimmig **(1) Umzug nach `pakete` erst beim App-PR** (mit geliefertem Umfang); **ZAM-Companion-PR** für `world_subjects`-Facetten einplanen | `academy.json` bleibt in diesem Plan-PR unberührt; beim Erst-App-PR wird `planned_packages` ersetzt und das Begleit-Ticket für `zam-os/zam` (`academy-browse.ts`) nachgezogen. |

---

## 7. Verifiziertes Literatur- und Primärquellenverzeichnis

Alle 53 peer-reviewten Fachpublikationen sowie die Norm DIN EN ISO 3758:2024-04 wurden am **2026-12-20** über die offizielle CrossRef-API (Titel, Autorenschaft, Zeitschrift, Jahrgang, Seiten und DOI) geprüft; sämtliche Web- und PDF-Primärquellen in Abschnitt 7.2 wurden am selben Tag per `curl` auf **HTTP 200 ohne Startseiten-Redirect** und inhaltlich passenden Seitentitel bzw. Dateityp verifiziert.

### 7.1 Peer-reviewte Fachliteratur (53 Artikel, alle DOIs verifiziert)

- **Adam, H., & Galinsky, A. D. (2012).** Enclothed cognition. *Journal of Experimental Social Psychology*, 48(4), 918–925. https://doi.org/10.1016/j.jesp.2012.02.008
- **Allen, J. G., MacNaughton, P., Satish, U., Santanam, S., Vallarino, J., & Spengler, J. D. (2016).** Associations of Cognitive Function Scores with Carbon Dioxide, Ventilation, and Volatile Organic Compound Exposures in Office Workers: A Controlled Exposure Study of Green and Conventional Office Environments. *Environmental Health Perspectives*, 124(6), 805–812. https://doi.org/10.1289/ehp.1510037
- **Aviv, E., Waizman, Y., Kim, E., Liu, J., & Rodsky, E. (2025).** Cognitive household labor: gender disparities and consequences for maternal mental health and wellbeing. *Archives of Women's Mental Health*, 28(1), 5–14. https://doi.org/10.1007/s00737-024-01490-w
- **Bloomfield, S. F. (2003).** Home hygiene: a risk approach. *International Journal of Hygiene and Environmental Health*, 206(1), 1–8. https://doi.org/10.1078/1438-4639-00193
- **Bloomfield, S. F., Rook, G. A. W., Scott, E. A., Shanahan, F., Stanwell-Smith, R., & Turner, P. (2016).** Time to abandon the hygiene hypothesis: new perspectives on allergic disease, the human microbiome, infectious disease prevention and the role of targeted hygiene. *Perspectives in Public Health*, 136(4), 213–224. https://doi.org/10.1177/1757913916650225
- **Burns, D. M., Fox, E., Greenstein, M., Olbright, G., & Montgomery, D. A. (2019).** An old task in new clothes: A preregistered direct replication attempt of enclothed cognition effects on Stroop performance. *Journal of Experimental Social Psychology*, 83, 150–156. https://doi.org/10.1016/j.jesp.2018.10.001
- **Callewaert, C., De Maeseneire, E., Kerckhof, F.-M., Verliefde, A., Van de Wiele, T., & Boon, N. (2014).** Microbial Odor Profile of Polyester and Cotton Clothes after a Fitness Session. *Applied and Environmental Microbiology*, 80(21), 6611–6619. https://doi.org/10.1128/aem.01422-14
- **Cardinale, M., Kaiser, D., Lueders, T., Schnell, S., & Egert, M. (2017).** Microbiome analysis and confocal microscopy of used kitchen sponges reveal massive colonization by *Acinetobacter*, *Moraxella* and *Chryseobacterium* species. *Scientific Reports*, 7(1). https://doi.org/10.1038/s41598-017-06055-9
- **Carlson, D. L., Miller, A. J., Sassler, S., & Hanson, S. (2016).** The Gendered Division of Housework and Couples' Sexual Relationships: A Reexamination. *Journal of Marriage and Family*, 78(4), 975–995. https://doi.org/10.1111/jomf.12313
- **Chernev, A., Böckenholt, U., & Goodman, J. (2015).** Choice overload: A conceptual review and meta-analysis. *Journal of Consumer Psychology*, 25(2), 333–358. https://doi.org/10.1016/j.jcps.2014.08.002
- **Dai, H., Milkman, K. L., & Riis, J. (2014).** The Fresh Start Effect: Temporal Landmarks Motivate Aspirational Behavior. *Management Science*, 60(10), 2563–2582. https://doi.org/10.1287/mnsc.2014.1901
- **Daminger, A. (2019).** The Cognitive Dimension of Household Labor. *American Sociological Review*, 84(4), 609–633. https://doi.org/10.1177/0003122419859007
- **Du, B., Tandoc, M. C., Mack, M. L., & Siegel, J. A. (2020).** Indoor $\text{CO}_2$ concentrations and cognitive function: A critical review. *Indoor Air*, 30(6), 1067–1082. https://doi.org/10.1111/ina.12706
- **Faraone, S. V., Banaschewski, T., Coghill, D., et al. (2021).** The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder. *Neuroscience & Biobehavioral Reviews*, 128, 789–818. https://doi.org/10.1016/j.neubiorev.2021.01.022
- **Ferrari, J. R., Roster, C. A., Crum, K. P., & Pardo, M. A. (2018).** Procrastinators and Clutter: An Ecological View of Living with Excessive “Stuff”. *Current Psychology*, 37(2), 441–444. https://doi.org/10.1007/s12144-017-9682-9
- **Fisk, W. J., Lei-Gomez, Q., & Mendell, M. J. (2007).** Meta-analyses of the associations of respiratory health effects with dampness and mold in homes. *Indoor Air*, 17(4), 284–296. https://doi.org/10.1111/j.1600-0668.2007.00475.x
- **Friese, M., Loschelder, D. D., Gieseler, K., Frankenbach, J., & Inzlicht, M. (2019).** Is Ego Depletion Real? An Analysis of Arguments. *Personality and Social Psychology Review*, 23(2), 107–131. https://doi.org/10.1177/1088868318762183
- **Frost, R. O., & Hartl, T. L. (1996).** A cognitive-behavioral model of compulsive hoarding. *Behaviour Research and Therapy*, 34(4), 341–350. https://doi.org/10.1016/0005-7967(95)00071-2
- **Gardner, B., Lally, P., & Wardle, J. (2012).** Making health habitual: the psychology of ‘habit-formation’ and general practice. *British Journal of General Practice*, 62(605), 664–666. https://doi.org/10.3399/bjgp12x659466
- **Gollwitzer, P. M., & Sheeran, P. (2006).** Implementation Intentions and Goal Achievement: A Meta-analysis of Effects and Processes. *Advances in Experimental Social Psychology*, 38, 69–119. https://doi.org/10.1016/s0065-2601(06)38002-1
- **Graham, L. T., Gosling, S. D., & Travis, C. K. (2015).** The Psychology of Home Environments. *Perspectives on Psychological Science*, 10(3), 346–356. https://doi.org/10.1177/1745691615576761
- **Hagger, M. S., Chatzisarantis, N. L. D., Alberts, H., et al. (2016).** A Multilab Preregistered Replication of the Ego-Depletion Effect. *Perspectives on Psychological Science*, 11(4), 546–573. https://doi.org/10.1177/1745691616652873
- **Heylighen, F., & Vidal, C. (2008).** Getting Things Done: The Science behind Stress-Free Productivity. *Long Range Planning*, 41(6), 585–605. https://doi.org/10.1016/j.lrp.2008.09.004
- **Howlett, N., Pine, K., Orakçıoğlu, I., & Fletcher, B. (2013).** The influence of clothing on first impressions. *Journal of Fashion Marketing and Management: An International Journal*, 17(1), 38–48. https://doi.org/10.1108/13612021311305128
- **Kaplan, S. (1995).** The restorative benefits of nature: Toward an integrative framework. *Journal of Environmental Psychology*, 15(3), 169–182. https://doi.org/10.1016/0272-4944(95)90001-2
- **Kushlev, K., Proulx, J., & Dunn, E. W. (2016).** “Silence Your Phones”: Smartphone Notifications Increase Inattention and Hyperactivity Symptoms. *Proceedings of the 2016 CHI Conference on Human Factors in Computing Systems*, 1011–1020. https://doi.org/10.1145/2858036.2858359
- **Lachman, M. E., & Weaver, S. L. (1998).** The sense of control as a moderator of social class differences in health and well-being. *Journal of Personality and Social Psychology*, 74(3), 763–773. https://doi.org/10.1037/0022-3514.74.3.763
- **Laitala, K., Boks, C., & Klepp, I. G. (2011).** Potential for environmental improvements in laundering. *International Journal of Consumer Studies*, 35(2), 254–264. https://doi.org/10.1111/j.1470-6431.2010.00968.x
- **Laitala, K., Klepp, I., & Henry, B. (2018).** Does Use Matter? Comparison of Environmental Impacts of Clothing Based on Fiber Type. *Sustainability*, 10(7), 2524. https://doi.org/10.3390/su10072524
- **Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010).** How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology*, 40(6), 998–1009. https://doi.org/10.1002/ejsp.674
- **Little, J. D. C. (1961).** A Proof for the Queuing Formula: $L = \lambda W$. *Operations Research*, 9(3), 383–387. https://doi.org/10.1287/opre.9.3.383
- **Lusardi, A., & Mitchell, O. S. (2014).** The Economic Importance of Financial Literacy: Theory and Evidence. *Journal of Economic Literature*, 52(1), 5–44. https://doi.org/10.1257/jel.52.1.5
- **Mani, A., Mullainathan, S., Shafir, E., & Zhao, J. (2013).** Poverty Impedes Cognitive Function. *Science*, 341(6149), 976–980. https://doi.org/10.1126/science.1238041
- **Mark, G., Gudith, D., & Klocke, U. (2008).** The cost of interrupted work: More speed and stress. *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*, 107–110. https://doi.org/10.1145/1357054.1357072
- **Mataix-Cols, D., Frost, R. O., Pertusa, A., Clark, L. A., et al. (2010).** Hoarding disorder: a new diagnosis for DSM-V? *Depression and Anxiety*, 27(6), 556–572. https://doi.org/10.1002/da.20693
- **McMains, S., & Kastner, S. (2011).** Interactions of Top-Down and Bottom-Up Mechanisms in Human Visual Cortex. *The Journal of Neuroscience*, 31(2), 587–597. https://doi.org/10.1523/jneurosci.3766-10.2011
- **Moffitt, T. E., Arseneault, L., Belsky, D., Dickson, N., Hancox, R. J., Harrington, H., et al. (2011).** A gradient of childhood self-control predicts health, wealth, and public safety. *Proceedings of the National Academy of Sciences*, 108(7), 2693–2698. https://doi.org/10.1073/pnas.1010076108
- **Napper, I. E., & Thompson, R. C. (2016).** Release of synthetic microplastic plastic fibres from domestic washing machines: Effects of fabric type and washing conditions. *Marine Pollution Bulletin*, 112(1-2), 39–45. https://doi.org/10.1016/j.marpolbul.2016.09.025
- **Parry, D. A. (2024).** Does the Mere Presence of a Smartphone Impact Cognitive Performance? A Meta-Analysis of the “Brain Drain Effect”. *Media Psychology*, 27(5), 737–762. https://doi.org/10.1080/15213269.2023.2286647
- **Perry-Jenkins, M., & Gerstel, N. (2020).** Work and Family in the Second Decade of the 21st Century. *Journal of Marriage and Family*, 82(1), 420–453. https://doi.org/10.1111/jomf.12636
- **Randhawa, J. S., & Ahuja, I. S. (2017).** 5S – a quality improvement tool for sustainable performance: literature review and directions. *International Journal of Quality & Reliability Management*, 34(3), 334–361. https://doi.org/10.1108/ijqrm-03-2015-0045
- **Risko, E. F., & Gilbert, S. J. (2016).** Cognitive Offloading. *Trends in Cognitive Sciences*, 20(9), 676–688. https://doi.org/10.1016/j.tics.2016.07.002
- **Roster, C. A., Ferrari, J. R., & Jurkat, M. P. (2016).** The dark side of home: Assessing possession ‘clutter’ on subjective well-being. *Journal of Environmental Psychology*, 46, 32–41. https://doi.org/10.1016/j.jenvp.2016.03.003
- **Ryff, C. D. (2014).** Psychological Well-Being Revisited: Advances in the Science and Practice of Eudaimonia. *Psychotherapy and Psychosomatics*, 83(1), 10–28. https://doi.org/10.1159/000353263
- **Saxbe, D. E., & Repetti, R. (2010).** No Place Like Home: Home Tours Correlate With Daily Patterns of Mood and Cortisol. *Personality and Social Psychology Bulletin*, 36(1), 71–81. https://doi.org/10.1177/0146167209352864
- **Sheeran, P., Listrom, O., & Gollwitzer, P. M. (2025).** The when and how of planning: Meta-analysis of the scope and components of implementation intentions in 642 tests. *European Review of Social Psychology*, 36(1), 162–194. https://doi.org/10.1080/10463283.2024.2334563
- **Skowronek, J., Seifert, A., & Lindberg, S. (2023).** The mere presence of a smartphone reduces basal attentional performance. *Scientific Reports*, 13(1). https://doi.org/10.1038/s41598-023-36256-4
- **Steel, P. (2007).** The nature of procrastination: A meta-analytic and theoretical review of quintessential self-regulatory failure. *Psychological Bulletin*, 133(1), 65–94. https://doi.org/10.1037/0033-2909.133.1.65
- **Steptoe, A., Deaton, A., & Stone, A. A. (2015).** Subjective wellbeing, health, and ageing. *The Lancet*, 385(9968), 640–648. https://doi.org/10.1016/s0140-6736(13)61489-0
- **Stevenson, M. P., Schilhab, T., & Bentsen, P. (2018).** Attention Restoration Theory II: a systematic review to clarify attention processes affected by exposure to natural environments. *Journal of Toxicology and Environmental Health, Part B*, 21(4), 227–268. https://doi.org/10.1080/10937404.2018.1505571
- **Ward, A. F., Duke, K., Gneezy, A., & Bos, M. W. (2017).** Brain Drain: The Mere Presence of One’s Own Smartphone Reduces Available Cognitive Capacity. *Journal of the Association for Consumer Research*, 2(2), 140–154. https://doi.org/10.1086/691462
- **Wood, W., & Rünger, D. (2016).** Psychology of Habit. *Annual Review of Psychology*, 67(1), 289–314. https://doi.org/10.1146/annurev-psych-122414-033417
- **Zhang, X., Wargocki, P., Lian, Z., & Thyregod, C. (2017).** Effects of exposure to carbon dioxide and bioeffluents on perceived air quality, self-assessed acute health symptoms, and cognitive performance. *Indoor Air*, 27(1), 47–64. https://doi.org/10.1111/ina.12284

### 7.2 Normen, Gesetze, historische Monografie und behördliche Primärquellen

- **Sinner, H. (1960).** *Ueber das Waschen mit Haushaltwaschmaschinen: in welchem Umfange erleichtern Haushaltwaschmaschinen und -geräte das Wäschehaben im Haushalt?* Hamburg: Haus und Heim-Verlag, 69 S. *(Historische Fachmonografie ohne DOI/Online-Volltext; Grundlage des in der Reinigungstechnik breit tradierten Sinnerschen Kreises.)*
- **DIN EN ISO 3758:2024-04.** *Textilien — Pflegekennzeichnungs-Code mit Symbolen (ISO 3758:2023); Deutsche Fassung EN ISO 3758:2023*. https://doi.org/10.31030/3516077
- **GINETEX Germany (2026a).** *Pflegesymbole*. https://ginetex.de/pflegekennzeichnung/pflegesymbole/ (geprüft 2026-12-20, Titel: *Pflegesymbole - GINETEX GERMANY*).
- **GINETEX (2026b).** *Care Labelling & Licensing*. https://www.ginetex.net/en/care-labelling/ (geprüft 2026-12-20, Titel: *GINETEX > Labelling*).
- **World Health Organization (WHO, 2009).** *WHO guidelines for indoor air quality: dampness and mould*. Kopenhagen: WHO Regional Office for Europe. https://www.who.int/publications/i/item/9789289041683 (geprüft 2026-12-20, Titel: *WHO guidelines for indoor air quality : dampness and mould*).
- **Statistisches Bundesamt (Destatis, 2025a).** *Zeitverwendungserhebung (ZVE) 2022 — Erwerbsarbeit und unbezahlte Arbeit nach Geschlecht* (revidierte Ergebnisse vom 6. Juni 2025). https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/erwerbsarbeit-unbezahlte-arbeit-geschlecht-zve.html (geprüft 2026-12-20, Titel: *Zeitverwendungserhebung (ZVE) 2022 - Statistisches Bundesamt*).
- **Statistisches Bundesamt (Destatis, 2025b).** *Zeitverwendungserhebung (ZVE) 2022 — Erwerbsarbeit und unbezahlte Arbeit von Müttern und Vätern (Paare mit Kindern und Alleinerziehende)* (revidierte Ergebnisse vom 6. Juni 2025). https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Einkommen-Konsum-Lebensbedingungen/Zeitverwendung/Tabellen/arbeit-muetter-vaeter-zve.html (geprüft 2026-12-20, Titel: *Zeitverwendungserhebung (ZVE) 2022 - Statistisches Bundesamt*).
- **Umweltbundesamt (UBA, 2024a).** *Wie lüfte ich richtig? – Tipps und Tricks zur Schimmelvermeidung*. https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/wie-luefte-ich-richtig-tipps-tricks-zur (geprüft 2026-12-20, Titel: *Wie lüfte ich richtig? – Tipps und Tricks zur Schimmelvermeidung | Umweltbundesamt*).
- **Umweltbundesamt (UBA, 2024b).** *Leitfaden zur Vorbeugung, Erfassung und Sanierung von Schimmelbefall in Gebäuden (Schimmelleitfaden 2024)*. https://www.umweltbundesamt.de/system/files/medien/4031/publikationen/240513_uba_fb_schimmelleitfaden_0.pdf (geprüft 2026-12-20, PDF, 8,8 MB).
- **Umweltbundesamt (UBA, 2025a).** *Inhaltsstoffe in Wasch- und Reinigungsmitteln* (u. a. Natriumhypochlorit / Chlorgas-Warnung). https://www.umweltbundesamt.de/themen/chemikalien/wasch-reinigungsmittel/inhaltsstoffe (geprüft 2026-12-20, Titel: *Inhaltsstoffe | Umweltbundesamt*).
- **Umweltbundesamt (UBA, 2025b).** *Weniger ist mehr: umweltfreundlich reinigen* (inkl. kindersicherer Aufbewahrung). https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/reinigung-im-haushalt (geprüft 2026-12-20, Titel: *Weniger ist mehr: umweltfreundlich reinigen | Umweltbundesamt*).
- **Umweltbundesamt (UBA, 2025c).** *Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten*. https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel (geprüft 2026-12-20, Titel: *Klimabewusstes Wäschewaschen entlastet die Umwelt und spart Kosten | Umweltbundesamt*).
- **Umweltbundesamt (UBA, 2026).** *Lebensmittelabfälle* (amtliche Berichterstattung inkl. revidierter Reihe 2020–2024). https://www.umweltbundesamt.de/themen/abfall-ressourcen/abfallwirtschaft/abfallvermeidung/lebensmittelabfaelle (geprüft 2026-12-20, Titel: *Lebensmittelabfälle | Umweltbundesamt*).
- **Bundesinstitut für Risikobewertung (BfR, 2020).** *Verbrauchertipps: Schutz vor Lebensmittelinfektionen im Privathaushalt*. https://www.bfr.bund.de/cm/350/verbrauchertipps_schutz_vor_lebensmittelinfektionen_im_privathaushalt.pdf (geprüft 2026-12-20, PDF, 378 KB).
- **Bundesinstitut für Risikobewertung (BfR, 2023).** *Risiko Vergiftungsunfälle bei Kindern* (inkl. Gefahren durch Haushaltsreiniger und Mischverbot). https://www.bfr.bund.de/cm/350/risiko-vergiftungsunfaelle-bei-kindern.pdf (geprüft 2026-12-20, PDF, 1,4 MB).
- **Bundeszentrale für gesundheitliche Aufklärung (BZgA) / Bundesinstitut für Öffentliche Gesundheit (BIÖG).** *Haushaltshygiene*. https://www.infektionsschutz.de/hygienetipps/haushaltshygiene/ (geprüft 2026-12-20, Titel: *Haushaltshygiene*).
- **Bundeszentrum für Ernährung (BZfE, 2025).** *Haltbarkeit von Lebensmitteln* (Mindesthaltbarkeits- vs. Verbrauchsdatum). https://www.bzfe.de/kueche-und-alltag/kochen/haltbarkeit-von-lebensmitteln (geprüft 2026-12-20, Titel: *Haltbarkeit von Lebensmitteln | Bundeszentrum für Ernährung (BZfE)*).
- **Forum Waschen.** *Empfehlungen zum nachhaltigen Waschen und Reinigen*. https://www.forum-waschen.de/ (geprüft 2026-12-20, Titel: *Home - Forum Waschen*).
- **Stiftung Warentest (2025).** *Wäsche waschen: Was, wie, womit – ein Ratgeber (Feinwaschmittel-Test)*. https://www.test.de/Feinwaschmittel-im-Test-4494903-4494880/ (geprüft 2026-12-20, Titel: *Wäsche waschen: Was, wie, womit – ein Ratgeber | Stiftung Warentest*).
- **Umsatzsteuergesetz (§ 14b UStG).** *Aufbewahrung von Rechnungen*. https://www.gesetze-im-internet.de/ustg_1980/__14b.html (geprüft 2026-12-20, Titel: *§ 14b UStG - Einzelnorm*).
- **Bürgerliches Gesetzbuch (§ 195 BGB & § 438 BGB).** *Regelmäßige Verjährungsfrist* & *Verjährung der Mängelansprüche*. https://www.gesetze-im-internet.de/bgb/__195.html · https://www.gesetze-im-internet.de/bgb/__438.html (geprüft 2026-12-20, Titel: *§ 195 BGB - Einzelnorm* / *§ 438 BGB - Einzelnorm*).
- **Verbraucherzentrale (2025).** *Aufbewahrungspflichten: Welche Unterlagen muss ich wie lange behalten?* https://www.verbraucherzentrale.de/wissen/digitale-welt/datenschutz/aufbewahrungspflichten-welche-unterlagen-muss-ich-wie-lange-behalten-84296 (geprüft 2026-12-20, Titel: *Aufbewahrungspflichten: Welche Unterlagen muss ich wie lange behalten? | Verbraucherzentrale.de*).
- **Bundesamt für Sicherheit in der Informationstechnik (BSI, 2026a).** *Datensicherung und Datenverlust*. https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Daten-sichern-verschluesseln-und-loeschen/Datensicherung-und-Datenverlust/datensicherung-und-datenverlust_node.html (geprüft 2026-12-20, Titel: *BSI - Datensicherung und Datenverlust*).
- **Bundesamt für Sicherheit in der Informationstechnik (BSI, 2026b).** *Sichere Passwörter erstellen* (inkl. Passwortmanager & 2FA). https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Sichere-Passwoerter-erstellen/sichere-passwoerter-erstellen_node.html (geprüft 2026-12-20, Titel: *BSI - Sichere Passwörter erstellen*).
- **Bundesamt für Sicherheit in der Informationstechnik (BSI, 2026c).** *Passkeys – anmelden ohne Passwort*. https://www.bsi.bund.de/DE/Themen/Verbraucherinnen-und-Verbraucher/Informationen-und-Empfehlungen/Cyber-Sicherheitsempfehlungen/Accountschutz/Passkeys/passkeys-anmelden-ohne-passwort_node.html (geprüft 2026-12-20, Titel: *BSI - Passkeys - anmelden ohne Passwort*).
- **Bundesamt für Sicherheit in der Informationstechnik (BSI, 2023).** *Hilfsmittel zu BSI-Standard 200-4 BCM: Vorschläge zu BC-Strategien* (dokumentiert u. a. die 3-2-1-Backup-Regel im Organisationskontext). https://www.bsi.bund.de/SharedDocs/Downloads/DE/BSI/Grundschutz/Hilfsmittel/Standard200_4_BCM/Standard_200-4_Vorschlaege_zu_BC_Strategien.pdf?__blob=publicationFile&v=5 (geprüft 2026-12-20, PDF, 719 KB).
- **Bundesamt für Bevölkerungsschutz und Katastrophenhilfe (BBK, 2026).** *Warn-App NINA: Funktionen und Inhalte*. https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/Funktion-Inhalt/funktion-inhalt_node.html (geprüft 2026-12-20, Titel: *NINA Funktionen und Inhalte - BBK*).
- **American Psychiatric Association (APA, 2026).** *What is Hoarding Disorder?* https://www.psychiatry.org/patients-families/hoarding-disorder/what-is-hoarding-disorder (geprüft 2026-12-20, Titel: *Psychiatry.org - What is Hoarding Disorder?*).
