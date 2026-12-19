import type { Monthly } from "./analytics.ts";
export function toCsv(rows: Monthly) {
  return [
    "Month,Orders,Revenue EUR,Average order EUR",
    ...rows.map(({ month, orders, revenue, average }) =>
      [month, orders, revenue, average.toFixed(2)].join(","),
    ),
  ].join("\r\n");
}
export function exportYear(rows: Monthly, store: string) {
  const link = document.createElement("a");
  link.href = "data:text/csv;charset=utf-8," + encodeURIComponent(toCsv(rows));
  link.download = "Tide-2025-" + store + ".csv";
  link.click();
}
