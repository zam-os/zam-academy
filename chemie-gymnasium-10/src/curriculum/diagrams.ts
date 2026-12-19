import type { DiagramPart, LessonDiagram } from "../model/types";

const dText = (x: number, y: number, txt: string, cls = "lab-text-small") =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="middle">${txt}</text>`;

const dCircle = (cx: number, cy: number, r: number, cls: string, label?: string) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" class="${cls}" />` +
  (label ? `<text x="${cx}" y="${cy + 4}" class="lab-atom-label" text-anchor="middle">${label}</text>` : "");

const dRect = (x: number, y: number, w: number, h: number, cls: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="${cls}" />`;

const dLine = (x1: number, y1: number, x2: number, y2: number, cls = "lab-bond") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}" />`;

const part = (badge: string, label: string, detail: string, svg: string): DiagramPart => ({
  badge,
  label,
  detail,
  svg,
});

const dia = (
  title: string,
  ariaLabel: string,
  p1: DiagramPart,
  p2: DiagramPart,
  p3: DiagramPart,
): LessonDiagram => ({
  title,
  ariaLabel,
  parts: [p1, p2, p3],
});

export const DIAGRAMS: Record<string, LessonDiagram> = {
  // ─── LB 1 ───────────────────────────────────────────────────────────────
  "gefahrstoffe-sicherheit": dia(
    "Vom Gefahrstoff zum sicheren Handeln",
    "Dreiteiliges Schaubild: Piktogramm prüfen, Schutzmaßnahme wählen, getrennt entsorgen",
    part(
      "Schritt 1",
      "Kennzeichen lesen",
      "GHS-Piktogramme, Signalwort und H‑Sätze zeigen vor dem Versuch, welche Gefahr von einem Stoff ausgeht.",
      dRect(18, 12, 114, 52, "lab-fill-b") + dText(75, 34, "GHS02 / GHS05", "lab-text") + dText(75, 52, "H‑ & P‑Sätze"),
    ),
    part(
      "Schritt 2",
      "Schutz wählen",
      "Schutzbrille, Handschuhe, Abzug oder Verzicht auf offene Flammen senken das Risiko beim Experimentieren.",
      dCircle(50, 36, 18, "lab-fill-a") + dText(50, 40, "Brille", "lab-text-small") + dCircle(100, 36, 18, "lab-fill-ok") + dText(100, 40, "Abzug", "lab-text-small"),
    ),
    part(
      "Schritt 3",
      "Richtig entsorgen",
      "Schwermetalle (GHS09) und organische Lösemittel kommen getrennt in Sammelbehälter – niemals in den Ausguss.",
      dRect(14, 18, 56, 42, "lab-chip") + dText(42, 43, "Ausguss", "lab-text-bad") + dRect(80, 18, 56, 42, "lab-fill-ok") + dText(108, 43, "Sammel", "lab-text-ok"),
    ),
  ),

  "erkenntnisweg-fehler": dia(
    "Erkenntnisweg und Fehlerquellen",
    "Dreiteiliges Schaubild: Fragestellung und Hypothese, kontrollierte Messung, Fehlerkritik",
    part(
      "Schritt 1",
      "Messbare Frage",
      "Eine naturwissenschaftliche Fragestellung führt zu einer prüfbaren Wenn‑dann‑Hypothese mit klaren Variablen.",
      dRect(14, 14, 122, 48, "lab-fill-a") + dText(75, 35, "Wenn Δm steigt,", "lab-text-small") + dText(75, 52, "dann steigt Δϑ", "lab-text-small"),
    ),
    part(
      "Schritt 2",
      "Variablenkontrolle",
      "Nur eine unabhängige Variable wird verändert; alle Störgrößen bleiben konstant und eine Blindprobe dient als Vergleich.",
      dRect(18, 14, 50, 46, "lab-fill-ok") + dText(43, 42, "Probe", "lab-text-small") + dRect(82, 14, 50, 46, "lab-chip") + dText(107, 42, "Blind", "lab-text-small"),
    ),
    part(
      "Schritt 3",
      "Fehler trennen",
      "Zufällige Streuung verringert man durch Wiederholung; systematische Fehler verschieben jeden Messwert in eine Richtung.",
      dLine(18, 52, 132, 52, "lab-side-ok") + dLine(18, 30, 132, 30, "lab-side-b") + dText(75, 22, "systematisch verschoben", "lab-text-small"),
    ),
  ),

  "modelle-formelsprache": dia(
    "Ebenen und chemische Formelsprache",
    "Dreiteiliges Schaubild: Stoffebene, Teilchenebene, passende Formeldarstellung",
    part(
      "Ebene 1",
      "Stoffebene",
      "Auf der Stoffebene beschreibst du Beobachtbares: Zustand, Farbe, Geruch und Siedetemperatur einer Stoffportion.",
      dRect(24, 12, 102, 52, "lab-glass-box") + dRect(28, 36, 94, 24, "lab-sol-blue") + dText(75, 28, "Ethanol (fl., 78 °C)", "lab-text-small"),
    ),
    part(
      "Ebene 2",
      "Teilchenebene",
      "Auf der Teilchenebene betrachtest du Atome, Moleküle oder Ionen sowie ihre Partialladungen und Wechselwirkungen.",
      dCircle(42, 38, 12, "lab-atom-c", "C") + dCircle(68, 38, 12, "lab-atom-c", "C") + dCircle(94, 38, 12, "lab-atom-o", "O") + dCircle(114, 28, 8, "lab-atom-h", "H"),
    ),
    part(
      "Ebene 3",
      "Formelsprache",
      "Je nach Fragestellung wählst du Molekülformel (C₂H₆O), Halbstruktur- (CH₃CH₂OH), Skelett- oder Keilstrichformel.",
      dLine(30, 46, 62, 28) + dLine(62, 28, 94, 46) + dText(114, 50, "OH", "lab-text-b") + dText(75, 68, "Skelettformel", "lab-text-small"),
    ),
  ),


  // ─── LB 2 ───────────────────────────────────────────────────────────────
  "orbitalmodell-valenzstrich": dia(
    "Einfaches Orbitalmodell und Valenzstrichschreibweise",
    "Dreiteiliges Schaubild: Orbitale als Aufenthaltsräume, Besetzungsregel, Übersetzung in Valenzstriche",
    part(
      "Modell",
      "Orbitale",
      "Ein Orbital ist ein räumlicher Aufenthaltsbereich für maximal zwei Elektronen (in 2./3. Periode: 4 Valenzorbitale).",
      dCircle(52, 38, 20, "lab-orbital") + dCircle(98, 38, 20, "lab-orbital-pair") + dCircle(92, 38, 4, "lab-electron") + dCircle(104, 38, 4, "lab-electron") + dText(75, 72, "max. 2 e⁻ je Orbital", "lab-text-small"),
    ),
    part(
      "Regel",
      "Erst einzeln markieren",
      "In der Valenzstrichskizze markierst du zuerst vier Plätze einzeln. Ab fünf Elektronen zeichnest du Paare.",
      dCircle(32, 36, 12, "lab-orbital") + dCircle(60, 36, 12, "lab-orbital") + dCircle(88, 36, 12, "lab-orbital") + dCircle(116, 36, 12, "lab-orbital") + dText(75, 68, "Einzelpunkte und Paare", "lab-text-small"),
    ),
    part(
      "Schreibweise",
      "Punkte & Striche",
      "Ein ungepaartes Elektron wird als Punkt geschrieben (Bindungsstelle), ein Elektronenpaar als Strich.",
      dText(50, 42, "· C ·", "lab-text-big") + dText(104, 42, "| O |", "lab-text-big") + dText(75, 68, "Bindungs- vs. freies Paar", "lab-text-small"),
    ),
  ),

  "elektronenpaarbindung-mo": dia(
    "Elektronenpaarbindung im Molekülorbital-Modell",
    "Dreiteiliges Schaubild: Kräftegleichgewicht, MO-Schema von H₂, Bindungsenergie",
    part(
      "Kräfte",
      "Anziehung & Abstoßung",
      "Zwischen zwei Atomen wirken Kern‑Elektron‑Anziehung und Kern‑Kern‑Abstoßung – bei 74 pm herrscht Kräftegleichgewicht.",
      dCircle(56, 38, 22, "lab-orbital") + dCircle(94, 38, 22, "lab-orbital") + dCircle(75, 38, 5, "lab-electron") + dText(75, 74, "Überlappung", "lab-text-small"),
    ),
    part(
      "MO-Schema",
      "Bindendes σ‑MO",
      "Beim H₂-Molekül besetzen die beiden Elektronen das energieärmere, bindende Molekülorbital; σ* bleibt leer.",
      dLine(34, 22, 116, 22, "lab-orbital-anti") + dText(124, 26, "σ*", "lab-text-small") + dLine(34, 54, 116, 54, "lab-side-a") + dCircle(66, 54, 4, "lab-electron") + dCircle(84, 54, 4, "lab-electron") + dText(124, 58, "σ", "lab-text-small"),
    ),
    part(
      "Bilanz",
      "Bindungsenergie",
      "Weil das bindende MO energetisch tiefer liegt als die zwei H‑Atomorbitale, wird bei H₂‑Bildung Energie frei (436 kJ/mol).",
      dText(75, 32, "H₂ stabil (−436)", "lab-text-ok") + dText(75, 56, "He₂ zerfällt (σ* voll)", "lab-text-bad"),
    ),
  ),

  "bindigkeit-valenzstrichformeln": dia(
    "Von der Bindigkeit zur Valenzstrichformel",
    "Dreiteiliges Schaubild: Valenzelektronen bestimmen Bindigkeit, Mehrfachbindungen, Edelgaskonfiguration prüfen",
    part(
      "Schritt 1",
      "Bindigkeit ablesen",
      "Bindigkeit = Zahl der fehlenden Elektronen bis zum Edelgas: H = 1, O = 2, N = 3, C = 4.",
      dText(75, 28, "H: 1 · O: 2 · N: 3 · C: 4", "lab-text") + dText(75, 54, "Bindungsarme je Atom", "lab-text-small"),
    ),
    part(
      "Schritt 2",
      "Mehrfachbindungen",
      "Reichen die Bindungspartner nicht für Einfachbindungen, teilen sich zwei Atome zwei (C=O) oder drei Paare (N≡N).",
      dText(48, 38, "O=C=O", "lab-text") + dText(108, 38, "|N≡N|", "lab-text") + dText(75, 68, "Doppel- & Dreifachbindung", "lab-text-small"),
    ),
    part(
      "Schritt 3",
      "Oktett prüfen",
      "Zum Schluss zählst du um jedes Nichtmetallatom (außer H: 2) acht Valenzelektronen aus bindenden und freien Paaren.",
      dCircle(75, 38, 22, "lab-fill-ok") + dText(75, 42, "4 Striche = 8 e⁻", "lab-text-small") + dText(75, 72, "Edelgasregel erfüllt", "lab-text-ok"),
    ),
  ),

  "formalladung-mesomerie": dia(
    "Formalladungen und Mesomerie",
    "Dreiteiliges Schaubild: Formalladung berechnen, Grenzstrukturen zeichnen, echter Zwischenzustand",
    part(
      "Schritt 1",
      "Formalladung FL",
      "FL = Valenzelektronen − freie Elektronen − Bindungszahl. Die Summe aller FL ergibt die Teilchenladung.",
      dText(75, 30, "FL = V − E_frei − B", "lab-text") + dText(75, 54, "z. B. NH₄⁺: N trägt +1", "lab-text-small"),
    ),
    part(
      "Schritt 2",
      "Grenzstrukturen",
      "Reicht eine einzelne Valenzstrichformel nicht (z. B. CO₃²⁻, NO₃⁻, SO₂, O₃), zeichnet man mehrere Grenzstrukturen mit ↔.",
      dText(40, 38, "O=S–O", "lab-text-small") + dText(75, 38, "↔", "lab-text-big") + dText(110, 38, "O–S=O", "lab-text-small") + dText(75, 68, "Mesomeriepfeil ↔", "lab-text-small"),
    ),
    part(
      "Schritt 3",
      "Delokalisation",
      "In Wirklichkeit springen keine Elektronen hin und her: Das reale Molekül liegt als stabiler Zwischenzustand dazwischen.",
      dCircle(75, 38, 22, "lab-orbital-pair") + dText(75, 42, "gleichwertig", "lab-text-small") + dText(75, 72, "gleiche Bindungslängen", "lab-text-ok"),
    ),
  ),

  "epa-molekuelbau": dia(
    "Elektronenpaarabstoßungsmodell (EPA)",
    "Dreiteiliges Schaubild: Elektronengruppen zählen, maximale Abstoßung, räumliche Form und Winkel",
    part(
      "Schritt 1",
      "Gruppen zählen",
      "Jeder Bindungspartner (auch Doppel-/Dreifachbindung als ein Bereich!) und jedes freie Paar am Zentralatom zählt als Gruppe.",
      dCircle(75, 34, 18, "lab-fill-a") + dText(75, 38, "2–4", "lab-text") + dText(75, 68, "Elektronengruppen", "lab-text-small"),
    ),
    part(
      "Schritt 2",
      "Abstoßung",
      "Die gleich negativ geladenen Elektronenwolken stoßen sich maximal ab → linear (180°), trigonal-planar (120°) oder Tetraeder (109,5°).",
      dLine(75, 38, 75, 14) + dLine(75, 38, 46, 56) + dLine(75, 38, 104, 56) + dCircle(75, 38, 7, "lab-atom-c") + dText(75, 72, "maximaler Abstand", "lab-text-small"),
    ),
    part(
      "Schritt 3",
      "Freie Paare drücken",
      "Freie Elektronenpaare sind breiter als bindende: NH₃ hat 107° (pyramidal), H₂O hat 104,5° (gewinkelt).",
      dText(75, 30, "CH₄: 109,5°", "lab-text-small") + dText(75, 46, "NH₃: 107°", "lab-text-small") + dText(75, 62, "H₂O: 104,5°", "lab-text-a"),
    ),
  ),

  "formeldarstellungen": dia(
    "Fünf Formeldarstellungen im Vergleich",
    "Dreiteiliges Schaubild: Summen- und Valenzstrichformel, Halbstruktur- und Skelettformel, Keilstrichformel",
    part(
      "Detailreich",
      "Valenzstrichformel",
      "Zeigt jedes Atom, jede Bindung und alle freien Elektronenpaare – unverzichtbar bei Mechanismen und Ladungen.",
      dText(75, 34, "H – C – O – H", "lab-text") + dText(75, 56, "alle Paare sichtbar", "lab-text-small"),
    ),
    part(
      "Kompakt",
      "Halbstruktur & Skelett",
      "Halbstruktur (CH₃–CH₂–OH) und Skelettformel (Zickzack) sparen Zeit und machen funktionelle Gruppen sofort erkennbar.",
      dLine(24, 46, 56, 26) + dLine(56, 26, 88, 46) + dText(110, 50, "OH", "lab-text-b") + dText(75, 70, "C‑Atome an Ecken", "lab-text-small"),
    ),
    part(
      "3D",
      "Keilstrichformel",
      "Ausgefüllter Keil zeigt nach vorn, gestrichelter Keil nach hinten – ideal für räumliche Tetraeder.",
      dLine(75, 40, 114, 40) + `<polygon points="75,40 44,58 54,66" class="lab-wedge" />` + `<line x1="75" y1="40" x2="48" y2="20" class="lab-dash" />` + dText(75, 75, "vorn (Keil) · hinten (Striche)", "lab-text-small"),
    ),
  ),

  "verzweigte-zyklische-kw": dia(
    "Konstitutionsisomerie und Cycloalkane",
    "Dreiteiliges Schaubild: Gleiche Molekülformel, andere Verknüpfung, systematische IUPAC-Namen",
    part(
      "Konstitution",
      "Verzweigung",
      "Konstitutionsisomere besitzen exakt dieselbe Molekülformel (z. B. C₄H₁₀), aber eine andere Verknüpfung der C‑Atome.",
      dLine(24, 38, 126, 38) + dText(75, 24, "Butan", "lab-text-small") + dLine(42, 56, 108, 56) + dLine(75, 56, 75, 72) + dText(118, 68, "Iso", "lab-text-small"),
    ),
    part(
      "Ringe",
      "Cycloalkane (CₙH₂ₙ)",
      "Beim Ringschluss entfallen zwei H‑Atome gegenüber der offenen Kette: Cyclopentan hat die Formel C₅H₁₀.",
      dCircle(75, 36, 20, "lab-ink") + dText(75, 40, "Ring", "lab-text-small") + dText(75, 72, "CₙH₂ₙ (z. B. C₆H₁₂)", "lab-text-small"),
    ),
    part(
      "IUPAC",
      "Systematisch benennen",
      "1. Längste C‑Kette suchen → 2. So nummerieren, dass Verzweigungen möglichst kleine Nummern tragen → 3. Alphabetisch ordnen.",
      dText(75, 32, "2‑Methylpropan", "lab-text") + dText(75, 56, "kleinster Lokant gewinnt", "lab-text-small"),
    ),
  ),

  "alkene-alkine-ez": dia(
    "Alkene, Alkine und E/Z‑Isomerie",
    "Dreiteiliges Schaubild: Mehrfachbindung verhindert Drehung, Alkine linear, (Z)usammen vs. (E)ntgegen",
    part(
      "Unterschied",
      "Alken & Alkin",
      "Alkene (CₙH₂ₙ) enthalten eine C=C‑Doppelbindung (~120°), Alkine (CₙH₂ₙ₋₂) eine C≡C‑Dreifachbindung (linear, 180°).",
      dText(75, 32, "C=C (Alken, 120°)", "lab-text-a") + dText(75, 54, "C≡C (Alkin, 180°)", "lab-text-b"),
    ),
    part(
      "Grund",
      "Keine freie Drehung",
      "Um eine C=C‑Doppelbindung können die Molekülteile nicht frei rotieren – deshalb entstehen räumliche Stereoisomere.",
      dLine(48, 36, 102, 36) + dLine(48, 42, 102, 42) + dText(75, 68, "starr → zwei Anordnungen", "lab-text-small"),
    ),
    part(
      "E vs. Z",
      "(Z)usammen vs. (E)ntgegen",
      "Liegen die Gruppen höherer Priorität auf derselben Seite: (Z); auf gegenüberliegenden Seiten: (E).",
      dText(75, 30, "(Z) = selbe Seite", "lab-text-ok") + dText(75, 54, "(E) = gegenüber", "lab-text-b"),
    ),
  ),


  // ─── LB 5 ───────────────────────────────────────────────────────────────
  "elektronegativitaet-bindungspolaritaet": dia(
    "Elektronegativität und Bindungspolarität",
    "Dreiteiliges Schaubild: EN vergleichen, Differenz ΔEN bilden, Partialladungen eintragen",
    part(
      "Maß",
      "Elektronegativität",
      "Die Elektronegativität misst, wie stark ein Atom bindende Elektronenpaare anzieht (Fluor: höchster Wert EN = 4,0).",
      dText(75, 30, "F = 4,0 · O = 3,5", "lab-text-b") + dText(75, 52, "H = 2,1 · Na = 0,9", "lab-text-a"),
    ),
    part(
      "Rechnung",
      "Differenz ΔEN",
      "ΔEN ≤ 0,4: unpolare Bindung; 0,4 < ΔEN < 1,7: polare Elektronenpaarbindung; sehr großes ΔEN: Übergang zur Ionenbindung.",
      dRect(16, 24, 38, 22, "lab-esp-mid") + dRect(56, 24, 38, 22, "lab-esp-pos") + dRect(96, 24, 38, 22, "lab-esp-neg") + dText(75, 64, "unpolar → polar → ionisch", "lab-text-small"),
    ),
    part(
      "Folge",
      "Partialladungen δ⁺ / δ⁻",
      "Das elektronegativere Atom trägt eine negative Partialladung (δ⁻), der Partner eine positive (δ⁺).",
      dCircle(46, 36, 14, "lab-esp-pos", "δ⁺") + dLine(62, 36, 88, 36) + dCircle(104, 36, 14, "lab-esp-neg", "δ⁻") + dText(75, 70, "Elektronendichte verschoben", "lab-text-small"),
    ),
  ),

  "molekuelpolaritaet-dipol": dia(
    "Von polaren Bindungen zum Dipolmolekül",
    "Dreiteiliges Schaubild: Bindungspolarität, Molekülgeometrie entscheidet, Elektronendichteoberfläche",
    part(
      "Schritt 1",
      "Polare Bindungen?",
      "Ohne polare Bindungen gibt es keinen Dipol. Aber: Auch Moleküle mit polaren Bindungen können nach außen unpolar sein!",
      dCircle(52, 36, 12, "lab-atom-o", "O") + dCircle(98, 36, 12, "lab-atom-c", "C") + dText(75, 68, "C=O ist polar (ΔEN = 1,0)", "lab-text-small"),
    ),
    part(
      "Schritt 2",
      "Symmetrie prüft",
      "Im linearen CO₂ heben sich die zwei entgegengesetzten Polaritäten auf. Im gewinkelten H₂O bleibt ein Gesamtdipol!",
      dText(75, 30, "O=C=O → unpolar", "lab-text-muted") + dText(75, 52, "H₂O → Dipol!", "lab-text-ok"),
    ),
    part(
      "Schritt 3",
      "ESP‑Oberfläche",
      "Auf einer ladungscodierten Elektronendichteoberfläche erscheinen negative Regionen (δ⁻) rot und positive (δ⁺) blau.",
      dCircle(58, 38, 18, "lab-esp-neg", "δ⁻") + dCircle(92, 40, 16, "lab-esp-pos", "δ⁺") + dText(75, 72, "getrennte Schwerpunkte", "lab-text-small"),
    ),
  ),

  "funktionelle-gruppen": dia(
    "Vier sauerstoffhaltige Verbindungsklassen",
    "Dreiteiliges Schaubild: Hydroxygruppe, Carbonylgruppen (Aldehyd & Keton), Carboxygruppe",
    part(
      "Klasse 1",
      "Alkohole (–OH)",
      "Die Hydroxygruppe (–OH) an einem gesättigten C‑Atom kennzeichnet Alkohole (z. B. Ethanol als Desinfektionsmittel).",
      dText(75, 34, "R – O – H", "lab-text-a") + dText(75, 58, "Hydroxygruppe", "lab-text-small"),
    ),
    part(
      "Klasse 2 & 3",
      "Aldehyde & Ketone",
      "Steht die C=O‑Gruppe am Kettenende (–CHO), ist es ein Aldehyd; steht sie zwischen zwei C‑Atomen (–CO–), ist es ein Keton.",
      dText(75, 30, "–CHO: Aldehyd", "lab-text-b") + dText(75, 54, "–CO–: Keton (z. B. Aceton)", "lab-text-c"),
    ),
    part(
      "Klasse 4",
      "Carbonsäuren (–COOH)",
      "Die Carboxygruppe vereint C=O und –OH an einem C‑Atom und macht den Stoff sauer (z. B. Ethansäure / Essigsäure).",
      dText(75, 34, "R – COOH", "lab-text-bad") + dText(75, 58, "Carboxygruppe (sauer)", "lab-text-small"),
    ),
  ),

  "iupac-sauerstoffverbindungen": dia(
    "IUPAC‑Nomenklatur sauerstoffhaltiger Moleküle",
    "Dreiteiliges Schaubild: Stammkette zählen, Gruppe als Endung wählen, kleinste Nummer vergeben",
    part(
      "Schritt 1",
      "Längste Kette",
      "Suche die längste Kohlenstoffkette, die das C‑Atom mit der funktionellen Gruppe enthält (Eth-, Prop-, But-, Pent-).",
      dCircle(36, 36, 10, "lab-atom-c") + dCircle(62, 36, 10, "lab-atom-c") + dCircle(88, 36, 10, "lab-atom-c") + dCircle(114, 36, 10, "lab-atom-o") + dText(75, 68, "Propan‑…", "lab-text-small"),
    ),
    part(
      "Schritt 2",
      "Endung wählen",
      "–OH → -ol · –CHO → -al · –CO– → -on · –COOH → -säure.",
      dText(75, 28, "-ol · -al · -on · -säure", "lab-text-a") + dText(75, 54, "bei Mehrfachgruppen: Präfix", "lab-text-small"),
    ),
    part(
      "Schritt 3",
      "Lokant vergeben",
      "Zähle vom Ende her so, dass die Hauptgruppe den kleinsten Lokanten erhält (-al und -säure sitzen stets an C‑1 ohne Zahl).",
      dText(75, 32, "Butan‑2‑ol", "lab-text-ok") + dText(75, 54, "Butanal (immer C‑1)", "lab-text-small"),
    ),
  ),


  "zwischenmolekulare-kraefte": dia(
    "Hierarchie der zwischenmolekularen Kräfte",
    "Dreiteiliges Schaubild: London-Dispersion, Dipol-Dipol (beide Van-der-Waals), Wasserstoffbrücken",
    part(
      "Schwach",
      "London‑Dispersion",
      "Temporäre Ladungsverschiebungen wirken zwischen ALLEN Molekülen und wachsen mit Elektronenzahl und Kontaktfläche.",
      dCircle(44, 36, 16, "lab-atom-c") + dLine(62, 36, 88, 36, "lab-vdw") + dCircle(106, 36, 16, "lab-atom-c") + dText(75, 70, "Van‑der‑Waals (unpolar)", "lab-text-small"),
    ),
    part(
      "Mittel",
      "Dipol‑Dipol",
      "Permanente Dipole ziehen sich elektrostatisch mit ihren entgegengesetzten Enden an (gehört ebenfalls zu Van‑der‑Waals).",
      dCircle(42, 36, 15, "lab-esp-pos", "δ⁺") + dLine(58, 36, 92, 36, "lab-vdw") + dCircle(108, 36, 15, "lab-esp-neg", "δ⁻") + dText(75, 70, "Van‑der‑Waals (polar)", "lab-text-small"),
    ),
    part(
      "Stark",
      "Wasserstoffbrücken",
      "Zwischen H (an F, O oder N gebunden) und einem freien Elektronenpaar von F, O oder N wirken besonders starke Brücken.",
      dCircle(42, 36, 13, "lab-atom-h", "H") + dLine(56, 36, 92, 36, "lab-hbond") + dCircle(106, 36, 15, "lab-atom-o", "O") + dText(75, 70, "H an N, O oder F", "lab-text-a"),
    ),
  ),

  "siedetemperatur-viskositaet": dia(
    "Struktur bestimmt Siedepunkt und Viskosität",
    "Dreiteiliges Schaubild: Wechselwirkungstyp, Moleküloberfläche bei Isomeren, Zahl der OH‑Gruppen",
    part(
      "Einfluss 1",
      "Krafttyp (M ≈ 60)",
      "Bei ähnlicher Masse siedet Butan bei −0,5 °C, Propanon bei 56 °C, Propan‑1‑ol bei 97 °C – je nach stärkster Kraft.",
      dRect(24, 48, 22, 16, "lab-bar-ghost") + dRect(64, 32, 22, 32, "lab-bar-b") + dRect(104, 14, 22, 50, "lab-bar-ok") + dText(75, 75, "vdW < Dipol < H‑Brücke", "lab-text-small"),
    ),
    part(
      "Einfluss 2",
      "Oberfläche / Verzweigung",
      "Stark verzweigte Moleküle sind kugeliger und berühren sich weniger → schwächere London‑Kräfte → tieferer Siedepunkt.",
      dLine(20, 26, 130, 26, "lab-side-a") + dCircle(75, 52, 16, "lab-fill-b") + dText(75, 75, "gestreckt > kugelig", "lab-text-small"),
    ),
    part(
      "Einfluss 3",
      "Mehrere –OH → zäh",
      "Mehrere Hydroxygruppen (wie im Glycerin) knüpfen ein dreidimensionales H‑Brückennetz → hohe Viskosität!",
      dText(75, 32, "1 × –OH: dünnflüssig", "lab-text-small") + dText(75, 54, "3 × –OH: sehr zäh", "lab-text-c"),
    ),
  ),

  "erdoelprodukte-umwelt": dia(
    "Erdölprodukte und Nachhaltigkeit",
    "Dreiteiliges Schaubild: Fraktionen nach Kettenlänge, Lösemittel & Schmierstoffe, Umweltbewertung",
    part(
      "Stoffklasse",
      "Kettenlänge entscheidet",
      "Erdöl liefert Alkangemische unterschiedlicher Kettenlänge – getrennt durch fraktionierte Destillation nach Siedetemperatur.",
      dRect(46, 12, 58, 16, "lab-fill-a") + dRect(46, 30, 58, 16, "lab-fill-ok") + dRect(46, 48, 58, 16, "lab-fill-b") + dText(75, 75, "kurz (oben) → lang (unten)", "lab-text-small"),
    ),
    part(
      "Einsatz",
      "Lösemittel & Schmieröl",
      "Leichtbenzin (C₅–C₁₀) löst unpolare Fette; langkettige Alkane (> C₂₀) bleiben flüssig/zäh und schmieren Lager.",
      dText(75, 32, "Benzin: Lösemittel", "lab-text-ok") + dText(75, 52, "Schweröl: Schmierstoff", "lab-text-b"),
    ),
    part(
      "Umwelt",
      "Folgen & Schutz",
      "Erdöl ist begrenzt; austretende Öle schädigen Böden und Gewässer, flüchtige Lösemittel belasten die Luft.",
      dRect(24, 18, 102, 42, "lab-fill-bad") + dText(75, 42, "Altöl sammeln, sparen!", "lab-text-bad"),
    ),
  ),

  "wasser-loesemittel": dia(
    "Wasser, Dichteanomalie und „Gleiches löst Gleiches“",
    "Dreiteiliges Schaubild: Dichteanomalie bei 4 °C, Oberflächenspannung, hydrophil vs. hydrophob vs. amphiphil",
    part(
      "Anomalie",
      "Eis schwimmt (4 °C)",
      "Im Eis bilden Wasser-Moleküle durch starre H‑Brücken ein weitmaschiges Gitter mit kleinerer Dichte als flüssiges Wasser.",
      dRect(24, 16, 102, 44, "lab-sol-blue") + dRect(46, 10, 58, 14, "lab-crystal") + dText(75, 48, "4 °C: dichtestes Wasser", "lab-text-small"),
    ),
    part(
      "Grenze",
      "Oberflächenspannung",
      "Im Inneren ziehen H‑Brücken nach allen Seiten; an der Oberfläche nach innen → Wasserhaut und hohe Siedetemperatur.",
      dLine(18, 28, 132, 28, "lab-side-a") + dCircle(46, 46, 7, "lab-atom-o") + dCircle(104, 46, 7, "lab-atom-o") + dText(75, 70, "starke H‑Brücken", "lab-text-small"),
    ),
    part(
      "Lösemittel",
      "Polar vs. unpolar",
      "Polare Stoffe sind hydrophil (wasserliebend), unpolare lipophil/hydrophob (fettliebend); Ethanol ist amphiphil!",
      dText(75, 28, "Wasser: hydrophil", "lab-text-a") + dText(75, 46, "Benzin: lipophil", "lab-text-b") + dText(75, 64, "Ethanol: amphiphil!", "lab-text-ok"),
    ),
  ),

};
