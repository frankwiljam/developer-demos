import type { Monthly } from "../lib/analytics.ts";
import { euro } from "../lib/format.ts";
export function MonthlyTable({ monthly, store }: { monthly: Monthly; store: string }) {
  return (
    <article>
      <div className="row">
        <h2>Monthly breakdown</h2>
        <small>{store} · 2025</small>
      </div>
      <table>
        <thead>
          <tr>
            {["Month", "Orders", "Revenue", "Avg. order"].map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthly
            .slice()
            .reverse()
            .map(({ month, orders, revenue, average }) => (
              <tr key={month}>
                <td>{month}</td>
                <td>{orders}</td>
                <td>{euro(revenue)}</td>
                <td>{euro(average)}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </article>
  );
}
