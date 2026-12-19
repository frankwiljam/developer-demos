import { useSyncExternalStore } from "react";
const narrow = window.matchMedia("(max-width: 649px)");
function subscribe(update: () => void) {
  narrow.addEventListener("change", update);
  return () => narrow.removeEventListener("change", update);
}
export function useCompact() {
  return useSyncExternalStore(subscribe, () => narrow.matches);
}
