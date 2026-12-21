import type { LabGoalStatus } from "./flow-lab";

export type BackupStrategy = "none" | "local-usb-attached" | "cloud-sync-only" | "3-2-1-offline";
export type PasswordStrategy = "reuse" | "weak-list" | "manager-unique";
export type AuthStrategy = "password-only" | "sms-2fa" | "totp-app" | "passkeys";
export type RecoveryStrategy = "none" | "same-device" | "separate-offline";

export interface ResilienceLabInput {
  readonly backup: BackupStrategy;
  readonly passwords: PasswordStrategy;
  readonly auth: AuthStrategy;
  readonly recovery: RecoveryStrategy;
}

export interface ResilienceLabResult {
  readonly hardwareSafe: boolean;
  readonly ransomwareSafe: boolean;
  readonly phishingSafe: boolean;
  readonly deviceLossSafe: boolean;
  readonly allSafe: boolean;
  readonly singlePointsOfFailure: number;
  readonly issues: readonly string[];
  readonly notes: readonly string[];
}

export const INITIAL_RESILIENCE_INPUT: ResilienceLabInput = {
  backup: "cloud-sync-only",
  passwords: "reuse",
  auth: "password-only",
  recovery: "same-device",
};

/**
 * Fictional device-resilience and single-point-of-failure checker for the
 * Alex & Sam household (strictly fictional settings — never stores personal
 * security details). Evaluates 4 concrete failure scenarios independently:
 * 1) Hardware failure (SSD defect) of main laptop
 * 2) Ransomware encryption attack / sync deletion
 * 3) Credential leak & real-time phishing attack (BSI 2FA evaluation)
 * 4) Smartphone loss / account lockout
 */
export function evaluateResilience(input: ResilienceLabInput): ResilienceLabResult {
  const issues: string[] = [];
  const notes: string[] = [];

  // 1. Hardware failure (SSD defect) of main laptop
  const hardwareSafe =
    input.backup === "3-2-1-offline" ||
    input.backup === "cloud-sync-only" ||
    input.backup === "local-usb-attached";
  if (input.backup === "none") {
    issues.push(
      "Ohne Datensicherung führt ein einzelner SSD-Defekt, Wasserschaden oder Laptop-Diebstahl zum vollständigen Verlust aller Dokumente und Fotos (BSI).",
    );
  }

  // 2. Ransomware / accidental sync deletion (requires offline/disconnected and spatially separate copy)
  const ransomwareSafe = input.backup === "3-2-1-offline";
  if (input.backup === "cloud-sync-only") {
    issues.push(
      "Reine Cloud-Synchronisation ist kein vollständiges Backup gegen Ransomware oder versehentliches Löschen: Synchronisationsdienste spiegeln Änderungen — auch Löschungen oder Verschlüsselungen — meist automatisch auf die Cloud-Kopie.",
    );
  } else if (input.backup === "local-usb-attached") {
    issues.push(
      "Eine dauerhaft am Rechner angesteckte USB-Festplatte schützt zwar vor einem isolierten SSD-Defekt, wird aber bei Ransomware mitverschlüsselt und schützt nicht bei Wohnungseinbruch oder Brand — es fehlt die vom Netz und räumlich getrennte Kopie (BSI „Datensicherung – wie geht das?“; 3-2-1-Prinzip).",
    );
  }

  // 3. Real-time phishing & credential stuffing protection (BSI Bewertung gängiger 2FA-Verfahren)
  const phishingSafe = input.passwords === "manager-unique" && input.auth === "passkeys";
  if (input.passwords === "reuse") {
    issues.push(
      "Passwort-Wiederverwendung (Credential Stuffing): Ein einzelnes Datenleck bei einem Online-Shop gefährdet sofort E-Mail, Banking und Cloud (BSI empfiehlt Passwortmanager mit langen, einmaligen Passwörtern).",
    );
  } else if (input.passwords === "weak-list") {
    issues.push(
      "Kurze, leicht erratbare Muster-Passwörter bieten keinen soliden Schutz — ein Passwortmanager erzeugt lange, zufällige Einzelpasswörter für jedes Konto (BSI).",
    );
  }

  if (input.auth === "password-only") {
    issues.push(
      "Anmeldung nur mit Passwort hat keinen zweiten Schutzwall: Aktiviere mindestens 2FA — und für Schutz gegen Echtzeit-Phishing wo verfügbar Passkeys (BSI).",
    );
  } else if (input.auth === "sms-2fa") {
    issues.push(
      "SMS-TAN schützt laut BSI-Bewertung gängiger 2FA-Verfahren nicht gegen Echtzeit-Phishing (Realtime-Proxy) und ist anfällig bei SIM-/Geräteverlust. Wo verfügbar auf Passkeys umsteigen!",
    );
  } else if (input.auth === "totp-app") {
    issues.push(
      "Eine Authenticator-App (TOTP) ist ein wichtiger Schritt bei Passwortlecks — schützt laut BSI-Bewertung gängiger 2FA-Verfahren aber ebenfalls nicht gegen Echtzeit-Phishing (Angreifer können den Einmalcode über einen Proxy in Echtzeit weiterleiten). Resistent gegen übliche Phishing-Angriffe sind Passkeys (FIDO2).",
    );
  }

  // 4. Smartphone theft / loss without locking yourself out of critical accounts (evaluated independently)
  const deviceLossSafe = input.recovery === "separate-offline";

  if (input.recovery === "none") {
    issues.push(
      "Ohne getrennt gesichertes Backup, zweiten FIDO2-Stick (BSI Passkeys) oder offline verwahrte Notfall-/Wiederherstellungscodes droht nach Smartphone-Verlust eine dauerhafte Kontosperre!",
    );
  } else if (input.recovery === "same-device") {
    issues.push(
      "Single Point of Failure: Liegen Notfallcodes oder Passkey-Sicherungen nur auf demselben Smartphone, gehen sie beim Verlust zusammen mit dem Gerät verloren — getrennt verwahren (z. B. zweiter FIDO2-Stick / gesichertes Backup laut BSI sowie offline verwahrte Wiederherstellungscodes).",
    );
  }

  const checks = [hardwareSafe, ransomwareSafe, phishingSafe, deviceLossSafe];
  const singlePointsOfFailure = checks.filter((ok) => !ok).length;
  const allSafe = singlePointsOfFailure === 0;

  if (allSafe) {
    notes.push(
      "Alle vier Verlustszenarien abgesichert: räumlich & vom Netz getrenntes Backup (BSI / 3-2-1), einmalige Passwörter im Passwortmanager, phishingresistente Passkeys (BSI-2FA-Bewertung) sowie getrennt gesicherte Wiederherstellung — ohne Single Point of Failure.",
    );
  } else {
    notes.push(
      "Tipp: Vergleiche besonders TOTP-App vs. Passkeys (Echtzeit-Phishing laut BSI) sowie Cloud-Sync vs. abgesteckte Offline-Kopie (Ransomware).",
    );
  }

  return {
    hardwareSafe,
    ransomwareSafe,
    phishingSafe,
    deviceLossSafe,
    allSafe,
    singlePointsOfFailure,
    issues,
    notes,
  };
}

export function evaluateResilienceGoals(input: ResilienceLabInput): readonly LabGoalStatus[] {
  const ev = evaluateResilience(input);
  return [
    {
      id: "stop-ransomware-sync",
      label:
        "Ransomware-Lücke schließen: Eine Sicherungsstrategie mit räumlich und vom Netz getrennter Offline-Kopie (BSI / 3-2-1-Prinzip) einstellen.",
      reached: input.backup === "3-2-1-offline" && ev.hardwareSafe && ev.ransomwareSafe,
    },
    {
      id: "phishing-defense",
      label:
        "Echtzeit-Phishing & Passwort-Leaks abwehren: Einmalige Passwörter im Passwortmanager mit phishingresistenten Passkeys (BSI-2FA-Bewertung) kombinieren.",
      reached:
        input.passwords === "manager-unique" &&
        input.auth === "passkeys" &&
        ev.phishingSafe,
    },
    {
      id: "no-spof-complete",
      label:
        "Alle Single Points of Failure beseitigen: Auch den Smartphone-Verlust über getrennt gesicherte Wiederherstellung (2. FIDO2-Stick / Backup / Offline-Codes) absichern (0 offene Lücken).",
      reached: ev.allSafe && ev.singlePointsOfFailure === 0,
    },
  ];
}
