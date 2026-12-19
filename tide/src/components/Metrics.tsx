import type { Summary } from "../lib/analytics.ts";
import { euro } from "../lib/format.ts";
export function Metrics({ past, current }: { past: Summary; current: Summary }) {
  const labels = { revenue: "Revenue", orders: "Orders", average: "Average order" };
  return (
    <div className="grid" aria-live="polite">
      {(Object.keys(labels) as (keyof Summary)[]).map((key) => {
        const change = past[key] ? (current[key] / past[key] - 1) * 100 : null;
        return (
          <article key={key}>
            <small>{labels[key]}</small>
            <b>
              {key === "orders"
                ? current[key].toLocaleString("en-US")
                : euro(current[key])}
            </b>
            <em className={change !== null && change < 0 ? "down" : ""}>
              {change === null ? "—" : (change >= 0 ? "+" : "") + change.toFixed(1) + "%"}
            </em>{" "}
            <small>vs first half</small>
          </article>
        );
      })}
    </div>
  );
}
