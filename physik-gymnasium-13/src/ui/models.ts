import { fmt } from "../exercises/format";
import type { Lesson, ModelKind } from "../model/types";
import {
  ABSORBER_MATERIALS,
  absorberData,
  alphaBarrier,
  applyScenario,
  BINDING_TABLE,
  bb84,
  bremsSpectrum,
  c14Age,
  calibrationState,
  chainReaction,
  chartStep,
  conservationCheck,
  dbFit,
  decayEuler,
  decaySimulation,
  decoherenceState,
  doseState,
  ebeamRing,
  ehUncertainty,
  entangledPairs,
  eraserState,
  everydayRate,
  excitation,
  finiteWell,
  franckHertzState,
  gegenfeldData,
  gmState,
  hadron,
  hydrogenLike,
  hydrogenLine,
  initialModelState,
  LEVEL_ATOMS,
  malusState,
  MODEL_SCENARIOS,
  modelReady,
  type ModelState,
  modelValues,
  mziState,
  nucleusWell,
  optLink,
  orbitalState,
  PARAMS,
  pauliFilling,
  photoEffect,
  photonMomentum,
  polarMeasurement,
  probeState,
  PROBES,
  qValue,
  QVALUE_PROCESSES,
  recoilState,
  RESEARCH_CRITERIA,
  RESEARCH_OPTIONS,
  researchScore,
  shootingSolve,
  slitExperiment,
  spectrumState,
  superposition,
  visibilityFromD,
  wavePacket,
  wellState,
  xrdRings,
} from "../models";
import { esc } from "../workshop";
import { fmtFrac, fmtSci, renderFigure } from "./figures";

export { applyScenario, initialModelState, type ModelState };

const table = (heads: string[], rows: (string | number)[][], caption: string) =>
  `<div class="table-scroll"><table><caption>${esc(caption)}</caption><thead><tr>${heads.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((c, i) => `<${i === 0 ? 'th scope="row"' : "td"}>${esc(typeof c === "number" ? fmt(c, 3) : c)}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const kv = (rows: (string | number)[][], caption: string) =>
  `<div class="readouts"><p class="readout-caption">${esc(caption)}</p><dl>${rows.map(([label, value]) => `<div><dt>${esc(String(label))}</dt><dd>${esc(typeof value === "number" ? fmt(value, 3) : value)}</dd></div>`).join("")}</dl></div>`;

const note = (text: string) => `<p class="small model-note">${esc(text)}</p>`;

function modelBody(kind: ModelKind, v: Record<string, number>): string {
  switch (kind) {
    case "ebeam": {
      const r = ebeamRing(v.U, v.ring);
      return (
        kv(
          [
            ["Wellenlänge λ in pm", r.lambdaPm],
            ["Glanzwinkel ϑ in °", r.thetaDeg],
            ["Ringradius r in mm", r.rMm],
            ["Impuls p in 10⁻²³ N·s", r.p * 1e23],
          ],
          "Elektronenbeugung an Graphit (Schirmabstand L = 13,5 cm)",
        ) +
        note("Größere Spannung bedeutet größeren Impuls, kleinere Wellenlänge und damit kleinere Ringe. Bei 8 kV ist die relativistische Korrektur noch kleiner als 0,4 %.")
      );
    }
    case "dbfit": {
      const r = dbFit(v.noise, v.dr, v.ring);
      return (
        table(
          ["U_B in kV", "r in mm", "1/p in 10²² (N·s)⁻¹", "λ in pm"],
          r.rows.map((row) => [fmt(row.u, 0), row.rMm, row.invP / 1e22, row.lambdaPm]),
          "Nachgebildete Messreihe am inneren oder äußeren Ring",
        ) +
        kv(
          [
            ["h aus der Steigung in 10⁻³⁴ J·s", r.h * 1e34],
            ["Abweichung vom Literaturwert in %", r.devPct],
            ["Abgeschätzte Unsicherheit Δh in 10⁻³⁴ J·s", r.hUnc * 1e34],
          ],
          "Auswertung als Ursprungsgerade λ = h · (1/p)",
        ) +
        note("Liegt der Literaturwert innerhalb von h ± Δh, sind Messung und de-Broglie-Beziehung miteinander verträglich.")
      );
    }
    case "qslit":
    case "photonslit": {
      const mode = kind === "qslit" ? v.mode : v.mode === 1 ? 2 : 0;
      const r = slitExperiment(v.n, mode, kind === "photonslit" && v.particle ? 11 : 3);
      return (
        kv(
          [
            ["Nachgewiesene Quantenobjekte", r.hits.length],
            ["Sichtbarkeit V des Musters", r.hits.length >= 1000 ? fmt(r.visibility, 2) : "zu wenige Nachweise"],
            ["Interferenzstreifen deutlich?", r.fringes ? "ja" : "nein"],
          ],
          "Doppelspalt mit einzelnen Quantenobjekten",
        ) +
        note("Jedes Quantenobjekt wird an genau einem Ort nachgewiesen. Erst viele Nachweise zeigen die Verteilung, die das Betragsquadrat der Wellenfunktion vorhersagt.")
      );
    }
    case "photonmomentum": {
      const r = photonMomentum(10 ** v.lambda);
      return (
        kv(
          [
            ["Wellenlänge λ in m", fmtSci(10 ** v.lambda)],
            ["Photonenenergie E in eV", fmtSci(r.eEv)],
            ["Photonenimpuls p in N·s", fmtSci(r.p)],
            ["E_kin eines Elektrons mit gleichem Impuls in eV", fmtSci(r.electronKinEv)],
          ],
          "Energie und Impuls des Photons",
        ) +
        note("Für ein Teilchen ohne Ruhemasse folgt aus E² = (p·c)² + (m·c²)² die Beziehung p = E / c = h / λ.")
      );
    }
    case "bremsspektrum": {
      const r = bremsSpectrum(v.U, v.anode);
      return (
        kv(
          [
            ["Grenzwellenlänge λ_min in pm", r.lambdaMinPm],
            ["Grenzfrequenz f_max in 10¹⁸ Hz", r.fMax / 1e18],
            ["h = e·U·λ_min / c in 10⁻³⁴ J·s", r.hFromData * 1e34],
            ["Charakteristische Linien sichtbar?", r.lines ? "ja" : "nein"],
          ],
          "Röntgenbremsspektrum",
        ) +
        note("Ein Elektron gibt höchstens seine ganze Energie e·U_B an ein Photon ab. Diese Grenze hängt nicht vom Anodenmaterial ab.")
      );
    }
    case "mzi": {
      const r = mziState(v.phi, v.block, v.n);
      return (
        kv(
          [
            ["Wahrscheinlichkeit D1", r.p1],
            ["Wahrscheinlichkeit D2", r.p2],
            ["Zählung D1 / D2", `${r.c1} / ${r.c2}`],
            ["Am Hindernis absorbiert", fmt(r.pAbs * 100, 0) + " %"],
          ],
          "Mach-Zehnder-Interferometer mit einzelnen Photonen",
        ) +
        note("Sind beide Wege offen und ununterscheidbar, hängen die Wahrscheinlichkeiten vom Phasenunterschied ab. Mit blockiertem Weg verschwindet die Interferenz.")
      );
    }
    case "photoeffect": {
      const r = photoEffect(v.f, v.mat, v.I);
      return (
        kv(
          [
            ["Photonenenergie h·f in eV", r.photonEv],
            ["Austrittsarbeit W_A in eV", r.w],
            ["E_kin,max in eV", r.ekin],
            ["Gegenspannung U_G in V", r.uG],
            ["Photostrom (relativ)", r.current],
          ],
          "Photoeffekt an der Kathode (Austrittsarbeiten als gerundete Tabellenwerte)",
        ) +
        note("Die Intensität ändert nur die Zahl der Photonen und damit den Strom, nicht die maximale Energie der Elektronen.")
      );
    }
    case "psi": {
      const r = superposition(v.ratio, v.dphi);
      return (
        kv(
          [
            ["|ψ₁ + ψ₂|² (relativ)", r.quantum],
            ["|ψ₁|² + |ψ₂|² (relativ)", r.classical],
            ["Interferenzterm", r.interference],
          ],
          "Superposition der Wellenfunktion",
        ) +
        note("Wahrscheinlichkeiten addieren sich nicht einfach: Erst werden die Anteile der Wellenfunktion addiert, dann wird quadriert.")
      );
    }
    case "whichpath": {
      const V = visibilityFromD(v.D);
      return (
        kv(
          [
            ["Weginformation D", v.D],
            ["Sichtbarkeit V", V],
            ["V² + D²", V * V + v.D * v.D],
          ],
          "Komplementarität von Weginformation und Interferenz",
        ) +
        note("Ergänzung über den Lehrplan hinaus: Die Beziehung V² + D² ≤ 1 fasst die Komplementarität quantitativ.")
      );
    }
    case "measurement": {
      const r = polarMeasurement(v.alpha, v.beta, v.n);
      return (
        kv(
          [
            ["Wahrscheinlichkeit cos²(α − β)", r.prob],
            ["Durchgelassen", `${r.passed} von ${r.n}`],
            ["Polarisation danach", `${fmt(v.beta, 0)}° (für jedes durchgelassene Photon)`],
          ],
          "Messung an einzelnen Photonen",
        ) +
        note("Vor der Messung steht nur die Wahrscheinlichkeit fest. Das einzelne Ergebnis ist zufällig, danach ist der Zustand festgelegt.")
      );
    }
    case "entangled": {
      const r = entangledPairs(v.a, v.b, v.n);
      return (
        kv(
          [
            ["Erwarteter Anteil gleicher Ergebnisse", r.same],
            ["Gleiche Ergebnisse", `${r.matches} von ${r.n}`],
            ["Alice: Photon durchgelassen", `${r.aliceUp} von ${r.n}`],
          ],
          "Verschränkte Photonenpaare",
        ) +
        note("Jede Seite allein sieht reinen Zufall (etwa 50 %). Erst der Vergleich zeigt die Korrelation; Informationen lassen sich so nicht schneller als Licht senden.")
      );
    }
    case "wavepacket": {
      const r = wavePacket(v.dk, v.waves);
      return (
        kv(
          [
            ["Impulsbreite Δp in N·s", fmtSci(r.dp)],
            ["Ortsbreite Δx in nm", Number.isFinite(r.dx) ? fmt(r.dx * 1e9, 3) : "unbegrenzt"],
            ["Δx · Δp in 10⁻³⁵ J·s", Number.isFinite(r.product) ? fmt(r.product * 1e35, 3) : "unbegrenzt"],
            ["h / (4π) in 10⁻³⁵ J·s", r.bound * 1e35],
          ],
          "Wellenpaket und Unbestimmtheitsrelation",
        ) +
        note("Ein Gauß-Paket erreicht genau die Grenze Δx · Δp = h/(4π); jedes andere Paket liegt darüber.")
      );
    }
    case "eraser": {
      const r = eraserState(v.mark, v.theta, v.phi);
      return (
        kv(
          [
            ["P(D1)", r.p1],
            ["Sichtbarkeit V", r.visibility],
            ["Durchgelassener Anteil", r.transmitted],
          ],
          "Quantenradierer im Mach-Zehnder-Interferometer",
        ) +
        note("Der Radierer unter 45° macht die Polarisationsmarkierung ununterscheidbar: Für die durchgelassenen Photonen kehrt die Interferenz zurück.")
      );
    }
    case "decoherence": {
      const r = decoherenceState(v.obj, v.rate);
      return (
        kv(
          [
            ["Masse in kg", fmtSci(r.mass)],
            ["Geschwindigkeit in m/s", fmtSci(r.v)],
            ["De-Broglie-Wellenlänge in m", fmtSci(r.lambda)],
            ["Stöße in 1 ms", fmtSci(r.collisions)],
            ["Verbleibende Sichtbarkeit", r.visibility],
          ],
          "Dekohärenz durch Wechselwirkung mit der Umgebung",
        ) +
        note("Jeder Stoß trägt Weginformation in die Umgebung. Bei großen Objekten geschieht das so oft, dass keine Interferenz übrig bleibt.")
      );
    }
    case "qkd": {
      const r = bb84(v.eve, v.n);
      return (
        kv(
          [
            ["Gesiebte Bits (etwa)", r.sifted],
            ["Erwartete Fehlerrate", fmt(r.qber * 100, 1) + " %"],
            ["Erwartete Fehler", r.errors],
          ],
          "Quantenschlüsselverteilung nach BB84",
        ) +
        note("Ein Lauscher muss messen und verändert dabei die Zustände. Alice und Bob vergleichen eine Stichprobe und erkennen ihn an der Fehlerrate.")
      );
    }
    case "well": {
      const r = wellState(v.L, v.n);
      return (
        kv(
          [
            ["E₁ in eV", r.e1],
            ["E_n in eV", r.en],
            ["Knoten von ψ_n", r.nodes],
            ["Photon beim Übergang n → n − 1 in nm", Number.isFinite(r.lambdaDownNm) ? fmt(r.lambdaDownNm, 1) : "kein tieferer Zustand"],
          ],
          "Elektron im unendlich hohen Potentialtopf",
        ) +
        note("Nur stehende Wellen mit L = n · λ/2 passen in den Topf. Halbe Breite bedeutet vierfache Energie.")
      );
    }
    case "shooting": {
      const r = shootingSolve(v.e);
      return (
        kv(
          [
            ["Probeenergie E / E₁", v.e],
            ["Randwert ψ(L), normiert", r.end],
            ["Randbedingung erfüllt?", r.ok ? "ja: Eigenzustand" : "nein"],
          ],
          "Stationäre Schrödinger-Gleichung, schrittweise gelöst",
        ) +
        note("Nur für E = n² · E₁ endet die Lösung bei x = L wieder auf null. Deshalb sind die Energien diskret.")
      );
    }
    case "finitewell": {
      const r = finiteWell(v.V0, v.L, v.b);
      return (
        kv(
          [
            ["Gebundene Zustände", r.count],
            ["E₁ (endliche Wände) in eV", r.e1],
            ["E₁ (unendliche Wände) in eV", r.eInf],
            ["Eindringtiefe δ in pm", r.deltaPm],
            ["Tunnelwahrscheinlichkeit T ≈ e^(−2b/δ)", fmtSci(r.tunnel)],
          ],
          "Potentialtopf mit endlich hohen Wänden",
        ) +
        note("Weil die Welle in die Wand eindringt, ist sie effektiv länger: Die Energien liegen tiefer als im unendlich hohen Topf.")
      );
    }
    case "orbital": {
      const r = orbitalState(v.n, v.l, v.m);
      return (
        kv(
          [
            ["Orbital", r.valid ? r.name : "nicht erlaubt"],
            ["Energie E_n in eV", r.energy],
            ["Kugelförmige Knotenflächen", r.radialNodes],
            ["Winkelabhängige Knotenflächen", r.angularNodes],
            ["Zustände in der Schale (2n²)", r.shellStates],
          ],
          "Orbitale des Wasserstoffatoms",
        ) +
        note("Im Wasserstoffatom hängt die Energie nur von n ab; l und m bestimmen die Form und die Ausrichtung des Orbitals.")
      );
    }
    case "hspec": {
      const r = hydrogenLine(v.upper, v.lower);
      return (
        kv(
          [
            ["E_n₂ in eV", -13.6057 / v.upper ** 2],
            ["E_n₁ in eV", -13.6057 / v.lower ** 2],
            ["Photonenenergie ΔE in eV", r.valid ? fmt(r.dE, 3) : "kein Übergang"],
            ["Wellenlänge λ in nm", r.valid ? fmt(r.lambdaNm, 1) : "kein Übergang"],
            ["Serie", r.series],
          ],
          "Linienspektrum des Wasserstoffs",
        ) +
        note("Gemessene Linien und Energieniveaus aus dem Modell passen genau zusammen: So wird das Energieniveauschema bestätigt.")
      );
    }
    case "hlike": {
      const r = hydrogenLike(v.Z, v.mode);
      return (
        kv(
          [
            ["Wirksame Kernladung", r.zEff],
            ["Grundzustandsenergie in eV", r.ground],
            ["ΔE (2 → 1) in eV", r.dE],
            ["Wellenlänge in nm", Number.isFinite(r.lambdaNm) ? fmt(r.lambdaNm, 4) : "keine Linie"],
          ],
          v.mode === 0 ? "Wasserstoffähnliches System mit einem Elektron" : "K_α-Linie nach Moseley",
        ) +
        note(v.mode === 0 ? "Das Modell gilt exakt nur für Systeme mit einem Elektron (H, He⁺, Li²⁺ …)." : "Das verbliebene 1s-Elektron schirmt etwa eine Kernladung ab; deshalb rechnet Moseley mit Z − 1. Das ist eine Näherung.")
      );
    }
    case "levels": {
      const a = LEVEL_ATOMS[v.atom];
      const r = excitation(v.atom, v.E, v.how);
      return (
        kv(
          [
            ["Angeregt?", r.excited ? "ja" : "nein"],
            ["Erreichtes Niveau in eV", r.level === null ? "keins" : fmt(r.level, 2)],
            [v.how === 0 ? "Restenergie nach Ionisierung in eV" : "Restenergie des Elektrons in eV", r.rest],
            ["Rechnerisch mögliche Linien laut Schema in nm", r.lines.map((l) => fmt(l, 0)).join(", ")],
          ],
          `${a.name}: Energieniveauschema der Atomhülle`,
        ) +
        note("Ein Photon wird nur absorbiert, wenn seine Energie genau zu einem Übergang passt. Ein Elektron kann dagegen einen Teil seiner Energie abgeben und mit dem Rest weiterfliegen. Nicht jede rechnerisch mögliche Linie tritt im realen Spektrum auf (Auswahlregeln, nicht Lehrplan).")
      );
    }
    case "pauli": {
      const r = pauliFilling(v.Z);
      return (
        kv(
          [
            ["Element", r.symbol],
            ["Konfiguration", r.config],
            ["Elektronen in der äußersten Schale", r.valence],
            ["Abgeschlossene Schale?", r.closed ? "ja (Edelgas)" : "nein"],
          ],
          "Besetzung nach dem Pauli-Prinzip",
        ) +
        note("Jeder Zustand (n, l, m, Spin) wird höchstens von einem Elektron besetzt. Das Einelektronen-Bild ist eine Näherung; das Schema der Hülle als Ganzes beschreibt die gemessenen Spektren.")
      );
    }
    case "franckhertz": {
      const r = franckHertzState(v.U, v.UG);
      return (
        kv(
          [
            ["Anodenstrom (relativ)", r.current],
            ["Mögliche unelastische Stöße", r.collisions],
            ["Wellenlänge des emittierten Lichts in nm", r.lambdaNm],
            ["Elektronengeschwindigkeit bei 4,9 eV in 10⁶ m/s", r.vBefore / 1e6],
          ],
          "Franck-Hertz-Versuch mit Quecksilberdampf",
        ) +
        note("In realen Röhren sind die Maxima durch die Kontaktspannung verschoben; ihr Abstand bleibt 4,9 V.")
      );
    }
    case "probe": {
      const r = probeState(v.probe, v.logE);
      return (
        kv(
          [
            ["Sonde", PROBES[v.probe].name],
            ["Kinetische Energie in eV", fmtSci(10 ** v.logE)],
            ["Wellenlänge λ in m", fmtSci(r.lambda)],
            ["Auflösbare Strukturen", r.target],
          ],
          "Sonden für die Strukturuntersuchung",
        ) +
        note("Eine Struktur lässt sich nur auflösen, wenn die Wellenlänge der Sonde nicht größer als die Struktur ist. Kleinere Strukturen verlangen höhere Energien.")
      );
    }
    case "quarks": {
      const r = hadron(v.q1, v.q2, v.q3);
      return (
        kv(
          [
            ["Art", r.kind],
            ["Name", r.name || "ohne eigenen Namen"],
            ["Ladung in e", fmtFrac(r.charge)],
            ["Baryonenzahl", fmtFrac(r.baryon)],
            ["Strangeness", r.strange],
          ],
          "Hadronen aus Quarks",
        ) +
        note("Beobachtbar sind nur farbneutrale Kombinationen: drei Quarks (Baryon), drei Antiquarks oder ein Quark mit einem Antiquark (Meson).")
      );
    }
    case "research": {
      const weights = [v.w1, v.w2, v.w3, v.w4];
      const scores = RESEARCH_OPTIONS.map((o) => researchScore(weights, o.scores));
      return (
        table(
          ["Kriterium", "Gewicht", ...RESEARCH_OPTIONS.map((o) => o.name)],
          [
            ...RESEARCH_CRITERIA.map((c, i) => [c, weights[i], ...RESEARCH_OPTIONS.map((o) => o.scores[i])]),
            ["Nutzwert", weights.reduce((a, w) => a + w, 0), ...scores],
          ],
          "Nutzwertanalyse · frei gewählte Beispielbewertungen von 1 (ungünstig) bis 5 (günstig)",
        ) +
        note("Die Bewertungen sind Beispielwerte zum Üben. Kosten und Nutzen realer Anlagen recherchierst du bei den Forschungseinrichtungen selbst.")
      );
    }
    case "xrd": {
      const r = xrdRings(v.tube, v.a);
      return (
        table(
          ["Netzebenen", "d in pm", "Glanzwinkel ϑ in °", "Ablenkwinkel 2ϑ in °"],
          r.map((x) => [x.hkl, x.d, x.theta === null ? "kein Reflex" : fmt(x.theta, 2), x.twoTheta === null ? "kein Reflex" : fmt(x.twoTheta, 2)]),
          "Debye-Scherrer-Verfahren (kubisch primitives Gitter)",
        ) +
        note("Kürzere Wellenlängen führen zu kleineren Winkeln. Reflexe gibt es nur, solange λ / (2d) ≤ 1 bleibt.")
      );
    }
    case "binding": {
      const cur = BINDING_TABLE[v.i];
      return (
        kv(
          [
            ["Nuklid", cur.name],
            ["Nukleonenzahl A", cur.A],
            ["E_B / A in MeV", cur.ba],
            ["Gesamte Bindungsenergie E_B in MeV", cur.ba * cur.A],
          ],
          "Mittlere Bindungsenergie je Nukleon (Tabellenwerte)",
        ) +
        note("Energie wird frei, wenn Nukleonen in Kerne mit größerer Bindungsenergie je Nukleon übergehen: durch Fusion leichter und Spaltung schwerer Kerne.")
      );
    }
    case "qvalue": {
      const r = qValue(v.proc);
      return (
        kv(
          [
            ["Vorgang", QVALUE_PROCESSES[v.proc].name],
            ["Massen vorher in u", fmt(r.before, 6)],
            ["Massen nachher in u", fmt(r.after, 6)],
            ["Massendefekt Δm in u", fmt(r.dm, 6)],
            ["Q = Δm · c² in MeV", r.q],
          ],
          "Energiebilanz mit Atommassen (1 u · c² = 931,494 MeV)",
        ) +
        note("Beim β⁺-Zerfall werden mit Atommassen zusätzlich zwei Elektronenmassen abgezogen, weil das Tochteratom ein Elektron weniger braucht und ein Positron entsteht.")
      );
    }
    case "recoil": {
      const r = recoilState(v.mode, v.E, v.Eout, v.A);
      return v.mode === 0
        ? kv(
            [
              ["E_α in MeV", r.eAlpha],
              ["Rückstoßenergie des Kerns in keV", r.eRecoil * 1000],
              ["Anteil des α-Teilchens an Q", `${fmt((r.eAlpha / v.E) * 100, 1)} %`],
            ],
            "Impulserhaltung beim α-Zerfall (Massen ≈ A · u)",
          ) + note("Weil beide Impulse gleich groß sind, erhält das leichtere α-Teilchen fast die gesamte Energie.")
        : kv(
            [
              ["Rückstoßenergie in MeV", r.eRecoil],
              ["Anregungsenergie E* in MeV", r.excitation],
              ["Physikalisch möglich?", r.possible ? "ja" : "nein"],
            ],
            "Inelastische Rückstreuung um 180° (nicht relativistisch)",
          ) + note("Energie- und Impulssatz zusammen ergeben E* = E − E′ − E_Rückstoß. Die gemessenen E* gehören zu Energieniveaus des Kerns.");
    }
    case "nucleuswell": {
      const r = nucleusWell(v.Z, v.N);
      return (
        kv(
          [
            ["Massenzahl A", r.A],
            ["Besetzte Neutronenniveaus", r.nLevels],
            ["Besetzte Protonenniveaus", r.pLevels],
            ["Modellprognose", r.verdict === "stabil" ? "stabil" : `${r.verdict}-Zerfall`],
          ],
          "Getrennte Potentialtöpfe für Protonen und Neutronen",
        ) +
        note("Die Prognose stammt aus einer Energiebilanz mit der Weizsäcker-Näherung (Ergänzung, nicht Lehrplan). Für sehr leichte und sehr exotische Kerne versagt sie.")
      );
    }
    case "barrier": {
      const r = alphaBarrier(v.Z, v.E);
      return (
        kv(
          [
            ["Kernradius-Summe R in fm", r.R],
            ["Barrierenhöhe E_C in MeV", r.eC],
            ["Klassischer Umkehrpunkt r_t in fm", r.rT],
            ["Zu durchtunnelnde Breite in fm", r.width],
          ],
          "Tunneleffekt beim α-Zerfall",
        ) +
        note("Größere α-Energie bedeutet eine dünnere Barriere und eine viel größere Tunnelwahrscheinlichkeit, also eine kürzere Halbwertszeit.")
      );
    }
    case "spectra": {
      const r = spectrumState(v.type, v.E);
      return (
        kv(
          [
            ["Spektrum", r.discrete ? "diskret (Linien)" : "kontinuierlich"],
            ["Abgelesene Energie in MeV", v.E],
            [v.type === 1 ? "Energie des Antineutrinos in MeV" : "Linie getroffen?", v.type === 1 ? (r.inRange ? fmt(r.neutrino, 3) : "außerhalb des Spektrums") : r.line !== null ? `ja (${fmt(r.line, 3)} MeV)` : "nein"],
          ],
          "Energiespektren radioaktiver Strahlung",
        ) +
        note("Diskrete α- und γ-Linien zeigen diskrete Energieniveaus im Kern. Das kontinuierliche β-Spektrum erklärt erst ein drittes Teilchen, das (Anti-)Neutrino.")
      );
    }
    case "chart": {
      const r = chartStep(v.step);
      return (
        kv(
          [
            ["Nuklid", r.name],
            ["Z / N", `${r.Z} / ${r.N}`],
            ["Zerfallsart", r.decay],
            ["Halbwertszeit", r.half],
            ["Bisher α / β⁻", `${r.alphas} / ${r.betas}`],
          ],
          "Uran-Radium-Reihe (Halbwertszeiten gerundet)",
        ) +
        note("Prüfe Halbwertszeiten und weitere Zerfallswege in einer digitalen Nuklidkarte; dort stehen auch seltene Verzweigungen.")
      );
    }
    case "conservation": {
      const c = conservationCheck(v.r);
      return (
        kv(
          [
            ["Ladung", c.charge ? "erhalten" : "verletzt"],
            ["Baryonenzahl", c.baryon ? "erhalten" : "verletzt"],
            ["Leptonenzahl", c.lepton ? "erhalten" : "verletzt"],
            ["Energie reicht?", c.energy ? "ja" : "nein"],
          ],
          `Reaktion ${c.text}`,
        ) +
        note("Im Kern kann ein Proton durchaus in ein Neutron übergehen (β⁺-Zerfall): Die fehlende Energie stammt aus der Bindungsenergie des Kerns.")
      );
    }
    case "gm": {
      const r = gmState(v.U, v.n);
      return (
        kv(
          [
            ["Arbeitsbereich", r.regime],
            ["Gemessene Zählrate in 1/s", r.discharge ? "keine Zählung möglich" : fmt(r.measured, 0)],
            ["Totzeitverlust", r.counting ? `${fmt(r.loss * 100, 1)} %` : "nicht im Plateau"],
          ],
          "Geiger-Müller-Zählrohr (Totzeit τ = 100 µs)",
        ) +
        note("Im Plateau löst jedes ionisierende Teilchen eine ganze Entladungslawine aus. Während der Totzeit bleibt ein zweites Teilchen ungezählt.")
      );
    }
    case "decay": {
      const r = decaySimulation(v.n0, v.T, v.t);
      return (
        kv(
          [
            ["N(t) nach dem Zerfallsgesetz", r.theory],
            ["Simulierte Anzahl", r.sim],
            ["Aktivität A = λ · N in Bq", r.activity],
            ["Typische relative Streuung 1/√N", `${fmt(r.relScatter * 100, 1)} %`],
          ],
          "Radioaktiver Zerfall",
        ) +
        note("Wann ein einzelner Kern zerfällt, ist zufällig. Je kleiner N, desto stärker streuen die Messwerte relativ um das Zerfallsgesetz.")
      );
    }
    case "decayeuler": {
      const r = decayEuler(v.lambda, v.dt);
      return (
        kv(
          [
            ["Mittlere Lebensdauer τ = 1/λ in s", r.tau],
            ["Halbwertszeit T½ = ln 2 / λ in s", r.half],
            ["Abweichung des Euler-Verfahrens nach 3τ", `${fmt(r.errorPct, 1)} %`],
          ],
          "Differentialgleichung dN/dt = −λ · N",
        ) +
        note("Das Euler-Verfahren ersetzt dN/dt durch ΔN/Δt. Je kleiner der Zeitschritt, desto näher liegt es an der exakten Lösung.")
      );
    }
    case "c14": {
      const r = c14Age(v.ratio);
      return (
        kv(
          [
            ["Anteil der Anfangsaktivität", `${fmt(v.ratio, 0)} %`],
            ["Vergangene Halbwertszeiten", r.halves],
            ["Alter in Jahren", r.age],
          ],
          "Altersbestimmung mit C-14 (T½ = 5730 a)",
        ) +
        note("Die Methode setzt voraus, dass der C-14-Anteil zur Lebenszeit bekannt war. Bei sehr kleinen Aktivitäten werden die Unsicherheiten groß.")
      );
    }
    case "dose": {
      const r = doseState(v.A, v.r, v.t, v.hvl);
      return (
        kv(
          [
            ["Dosisleistung in µSv/h", r.rateUsv],
            ["Dosis in µSv", r.doseUsv],
            ["Abschirmfaktor", `1/${2 ** v.hvl}`],
          ],
          "Strahlenschutz: Abstand, Zeit, Abschirmung",
        ) +
        note("Modellwert Γ = 0,1 mSv·m²/(h·GBq) für eine Gammaquelle. Reale Werte und Grenzwerte stehen im Strahlenschutzgesetz und bei den Fachbehörden.")
      );
    }
    case "chain": {
      const r = chainReaction(v.k, v.g);
      return (
        kv(
          [
            ["Zustand", r.state],
            ["Neutronen nach g Generationen (Start 1000)", fmt(r.n, 0)],
          ],
          "Kettenreaktion im Reaktor",
        ) +
        note("Im Leistungsbetrieb wird k = 1 gehalten. Möglich wird die Regelung durch verzögerte Neutronen, die erst Sekunden nach der Spaltung frei werden.")
      );
    }
    case "malus": {
      const r = malusState(v.alpha, v.noise);
      return (
        kv(
          [
            ["Erwartet I / I₀ in %", r.ideal],
            ["Gemessen I / I₀ in %", r.measured],
          ],
          "Zwei Linearpolarisationsfilter",
        ) +
        note("Der kleine Restwert bei 90° stammt von nicht idealen Filtern und Streulicht: eine systematische Messabweichung.")
      );
    }
    case "optlink": {
      const r = optLink(v.bias, v.amp, v.ch);
      return (
        kv(
          [
            ["Modulationsgrad ΔI / I₀", fmt(r.depth * 100, 0) + " %"],
            ["Größte unverzerrte Amplitude in mA", r.maxAmp],
            ["Übertragung", r.clipped ? "verzerrt" : "unverzerrt"],
            ["Kanäle", r.channels],
          ],
          "Audiosignal mit Licht übertragen",
        ) +
        note("Zwei Farben lassen sich mit Farbfiltern am Empfänger trennen: ein einfacher Modellversuch zum Wellenlängen-Multiplexing.")
      );
    }
    case "ehunc": {
      const r = ehUncertainty(v.U, v.dr, v.du);
      return (
        kv(
          [
            ["Ringradius r in mm", r.rMm],
            ["h in 10⁻³⁴ J·s", r.h * 1e34],
            ["Relative Unsicherheit Δh / h", `${fmt(r.rel * 100, 2)} %`],
            ["Δh in 10⁻³⁴ J·s", r.dh * 1e34],
          ],
          "h aus der Elektronenbeugung (Größtunsicherheit)",
        ) +
        note("Annahmen: ΔL = 2 mm, Δd vernachlässigt. Weil U unter der Wurzel steht, geht ΔU/U nur zur Hälfte ein.")
      );
    }
    case "gegenfeld": {
      const r = gegenfeldData(v.noise, v.offset, v.mat);
      return (
        table(
          ["λ in nm", "f in 10¹⁴ Hz", "U_G in V"],
          r.rows.map((row) => [fmt(row.lam, 1), row.f / 1e14, row.u]),
          "Gegenspannungen für Quecksilberlinien",
        ) +
        kv(
          [
            ["h = e · Steigung in 10⁻³⁴ J·s", r.h * 1e34],
            ["Abweichung vom Literaturwert", `${fmt(r.devPct, 1)} %`],
            ["W aus dem Achsenabschnitt in eV", r.wFit],
          ],
          "Lineare Regression",
        ) +
        note("Eine Kontaktspannung verschiebt alle Werte gleich: Sie verfälscht den Achsenabschnitt, nicht aber die Steigung und damit nicht h.")
      );
    }
    case "calibration": {
      const r = calibrationState(v.x, v.cal);
      return (
        kv(
          [
            ["λ aus der Kalibrierung in nm", r.fitted],
            ["λ aus der Gittergleichung in nm", r.truth],
            ["Abweichung in nm", r.dev],
            ["Verfahren", r.inside ? "Interpolation" : "Extrapolation"],
          ],
          `Gitterspektrometer mit ${r.lines} Linien/mm (Schirmabstand 30 cm)`,
        ) +
        note("Die lineare Kalibrierung ist eine Näherung: Außerhalb der Kalibrierlinien wächst die Abweichung schnell.")
      );
    }
    case "absorber": {
      const r = absorberData(v.mat, v.d, v.bg);
      return (
        kv(
          [
            ["Material", ABSORBER_MATERIALS[v.mat].name],
            ["Schwächungskoeffizient μ in 1/cm", r.mu],
            ["Halbwertsdicke d½ in cm", r.half],
            ["Brutto-Zählrate in 1/min", r.gross],
            ["Netto-Zählrate in 1/min", r.net],
          ],
          "Absorption von Gammastrahlung (Modellwerte für 662 keV)",
        ) +
        note("Den Nulleffekt misst du vorher ohne Präparat und ziehst ihn ab. Die Streuung der Zählraten ist eine Messunsicherheit, ein vergessener Nulleffekt eine Messabweichung.")
      );
    }
    case "everyday": {
      const r = everydayRate(v.sample, v.abs);
      return (
        kv(
          [
            ["Brutto-Zählrate in 1/min", r.gross],
            ["Nulleffekt in 1/min", r.background],
            ["Netto-Zählrate in 1/min", r.net],
          ],
          "Radioaktive Alltagsmaterialien (Modellwerte)",
        ) +
        note("Was ein Absorber zurückhält, verrät die Strahlungsart: Papier stoppt α, wenige Millimeter Aluminium β, γ wird nur geschwächt.")
      );
    }
  }
}

export function renderModelOutput(
  kind: ModelKind,
  v: Record<string, number>,
  playing = false,
): string {
  return `<div class="model-output">${renderFigure(kind, v, playing)}${modelBody(kind, v)}</div>`;
}

export const controlValue = (kind: ModelKind, key: string, value: number) => {
  const param = PARAMS[kind].find((pm) => pm.key === key);
  if (kind === "photonmomentum" && key === "lambda") return `10${value < 0 ? "⁻" : ""}${String(Math.abs(value)).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("")} m`;
  if (key === "logE") return `10${String(value).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("")} eV`;
  if (key === "rate") return `10${String(value).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("")} 1/s`;
  if (kind === "binding" && key === "i") return BINDING_TABLE[value]?.name ?? "";
  return `${fmt(value)}${param?.unit ? ` ${param.unit}` : ""}`;
};

export function renderModel(
  lesson: Lesson,
  seen: string[],
  state: ModelState,
  playing = false,
): string {
  const kind = lesson.model!;
  const v = modelValues(kind, state);
  return `<section class="panel exploration"><div class="panel-heading"><span class="eyebrow">MODELLLABOR</span><span class="done-mark">${modelReady(kind, seen) ? "✓ Vergleiche geöffnet" : `${seen.length} / ${MODEL_SCENARIOS[kind].length} Vergleiche geöffnet`}</span></div><h2>Verändern, vergleichen, erklären</h2><p>Öffne die Vergleichssituationen. Verändere danach eine Größe und begründe die Wirkung. Geöffnete Vergleiche sind noch kein Verständnisnachweis.</p><div class="scenario-buttons">${MODEL_SCENARIOS[kind].map((sc) => `<button type="button" class="button secondary${seen.includes(sc.id) ? " seen" : ""}" data-scenario="${sc.id}" aria-pressed="${state.selected === sc.id}">${seen.includes(sc.id) ? "✓ " : ""}${esc(sc.label)}</button>`).join("")}</div><div class="model-controls">${PARAMS[kind]
    .map((pm) =>
      pm.options
        ? `<fieldset class="control"><legend>${esc(pm.label)}</legend><div class="segmented">${pm.options.map((option, i) => `<button type="button" data-model-choice="${pm.key}" data-value="${pm.min + i * pm.step}" aria-pressed="${v[pm.key] === pm.min + i * pm.step}">${esc(option)}</button>`).join("")}</div></fieldset>`
        : `<label class="control"><span class="control-head"><span>${esc(pm.label)}</span><output data-value-for="${pm.key}">${esc(controlValue(kind, pm.key, v[pm.key]))}</output></span><input type="range" data-model-range="${pm.key}" min="${pm.min}" max="${pm.max}" step="${pm.step}" value="${v[pm.key]}"></label>`,
    )
    .join("")}</div>${renderModelOutput(kind, v, playing)}</section>`;
}
