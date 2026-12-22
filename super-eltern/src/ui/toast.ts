export function showToast(message: string, tone: "info" | "warning" | "success" = "info"): void {
  const stack = document.getElementById("toast-stack");
  if (!stack) return;
  const item = document.createElement("div");
  item.className = `toast toast-${tone}`;
  item.textContent = message;
  stack.append(item);
  window.setTimeout(() => item.remove(), 4200);
}
