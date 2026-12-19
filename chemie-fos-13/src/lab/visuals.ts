import type { LabKind } from "../model/types";
import { open, text, type LabView } from "./svg";

const REGISTRY = new Map<LabKind, LabView>();

export function registerLabView(kind: LabKind, view: LabView): void {
  REGISTRY.set(kind, view);
}

export function labView(kind: LabKind): LabView {
  return (
    REGISTRY.get(kind) ?? {
      render() {
        return `${open(kind)}${text(260, 170, kind, "lab-text-muted", "middle")}</svg>`;
      },
    }
  );
}
