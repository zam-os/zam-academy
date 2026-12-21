import type { LabGoalStatus } from "./flow-lab";

export type BackupStrategy = "none" | "local-usb-attached" | "cloud-sync-only" | "3-2-1-offline";
export type PasswordStrategy = "reuse" | "weak-list" | "manager-unique";
export type AuthStrategy = "password-only" | "sms-2fa" | "app-2fa-passkeys";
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
 * 1) Hardware failure / theft of laptop
 * 2) Ransomware encryption attack
 * 3) Credential leak / phishing attack
 * 4) Smartphone loss / account lockout
 */
export function evaluateResilience(input: ResilienceLabInput): ResilienceLabResult {
  const issues: string[] = [];
  const notes: string[] = [];

  // 1. Hardware failure or theft of main laptop/phone
  const hardwareSafe = input.backup === "3-2-1-offline" || input.backup === "cloud-sync-only" || input.backup === "local-usb-attached";
  if (input.backup === "none") {
    issues.push(
      "Ohne Datensicherung führt ein einzelner SSD-Defekt, Wasserschaden oder Laptop-Diebstahl zum vollständigen Verlust aller Dokumente und Fotos (BSI).",
    );
  }

  // 2. Ransomware / accidental sync deletion (requires offline/disconnected or immutable copy!)
  const ransomwareSafe = input.backup === "3-2-1-offline";
  if (input.backup === "cloud-sync-only") {
    issues.push(
      "Reine Cloud-Synchronisation ist kein vollständiges Backup gegen Ransomware oder versehentliches Löschen: Verschlüsselte oder gelöschte Dateien werden oft sofort mit der Cloud synchronisiert!",
    );
  } else if (input.backup === "local-usb-attached") {
    issues.push(
      "Eine dauerhaft am Rechner angesteckte USB-Festplatte wird bei Ransomware mitverschlüsselt und schützt zudem nicht bei Wohnungseinbruch oder Brand — es fehlt die vom Netz getrennte, räumlich getrennte Kopie (BSI; 3-2-1-Prinzip).",
    );
  }

  // 3. Phishing & credential stuffing protection
  const phishingSafe = input.passwords === "manager-unique" && input.auth === "app-2fa-passkeys";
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
      "Anmeldung nur mit Passwort hat keinen zweiten Schutzwall: Aktiviere Zwei-Faktor-Authentifizierung (2FA) oder noch besser phishingresistente Passkeys (BSI).",
    );
  } else if (input.auth === "sms-2fa") {
    issues.push(
      "SMS-Codes sind besser als nichts, aber anfälliger gegen Phishing und SIM-/Geräteverlust als Authenticator-Apps oder phishingresistente Passkeys (BSI).",
    );
  }

  // 4. Smartphone theft / loss without locking yourself out of critical accounts (evaluated independently)
  const deviceLossSafe = input.recovery === "separate-offline";

  if (input.recovery === "none") {
    issues.push(
      "Ohne Wiederherstellungscodes oder Zweitgerät (bzw. zweiten FIDO2-Stick / gesicherten Passkey-Zugang laut BSI) droht nach Smartphone-Verlust eine dauerhafte Kontosperre!",
    );
  } else if (input.recovery === "same-device") {
    issues.push(
      "Single Point of Failure: Liegen Notfallcodes oder Passkey-Backups nur auf demselben Smartphone, gehen sie beim Diebstahl zusammen mit dem Gerät verloren — getrennt und offline verwahren!",
    );
  }

  const checks = [hardwareSafe, ransomwareSafe, phishingSafe, deviceLossSafe];
  const singlePointsOfFailure = checks.filter((ok) => !ok).length;
  const allSafe = singlePointsOfFailure === 0;

  if (allSafe) {
    notes.push(
      "Alle vier Verlustszenarien abgesichert: räumlich & vom Netz getrenntes Backup (3-2-1), einmalige Passwörter im Passwortmanager, 2FA/Passkeys sowie getrennt verwahrte Wiederherstellungscodes — ganz ohne Single Point of Failure.",
    );
  } else {
    notes.push(
      "Tipp: Teste jedes Szenario einzeln — besonders die Kombination aus Ransomware (Offline-Backup) und Smartphone-Diebstahl (getrennte Wiederherstellung).",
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
        "Ransomware-Lücke schließen: Eine Sicherungsstrategie mit mindestens einer vom Netz und räumlich getrennten Kopie (3-2-1-Prinzip inkl. Offline-Kopie) einstellen.",
      reached: input.backup === "3-2-1-offline" && ev.hardwareSafe && ev.ransomwareSafe,
    },
    {
      id: "phishing-defense",
      label:
        "Phishing & Passwort-Leaks abwehren: Einmalige Passwörter im Passwortmanager mit 2FA-App / phishingresistenten Passkeys (BSI) kombinieren.",
      reached:
        input.passwords === "manager-unique" &&
        input.auth === "app-2fa-passkeys" &&
        ev.phishingSafe,
    },
    {
      id: "no-spof-complete",
      label:
        "Alle Single Points of Failure beseitigen: Auch den Smartphone-Verlust über getrennt verwahrte Notfall-/Wiederherstellungscodes absichern (0 offene Lücken).",
      reached: ev.allSafe && ev.singlePointsOfFailure === 0,
    },
  ];
}
