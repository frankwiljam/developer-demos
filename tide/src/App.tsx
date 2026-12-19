import { useState } from "react";
import { sales, stores, allLocations } from "./data/sales.ts";
import { dashboard } from "./lib/analytics.ts";
import { exportYear } from "./lib/csv.ts";
import { MonthlyTable } from "./components/MonthlyTable";
import { RevenueChart } from "./components/RevenueChart";
import { Metrics } from "./components/Metrics";
export function App() {
  const [store, setStore] = useState(allLocations);
  const { past, current, monthly } = dashboard(sales, store);
  return (
    <>
      <header>
        <nav>
          <strong>
            <i>≋</i> Tide
          </strong>
          <small>Retail analytics · Demo data</small>
        </nav>
      </header>
      <main>
        <div className="row lead">
          <div>
            <h1>Sales overview</h1>
            <small>Jul – Dec 2025 · compared with Jan – Jun</small>
          </div>
          <div className="filters">
            <select
              aria-label="Location"
              value={store}
              onChange={(e) => setStore(e.target.value)}
            >
              {[allLocations, ...stores].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button onClick={() => exportYear(monthly, store)}>↓ Export 2025 CSV</button>
          </div>
        </div>

        <Metrics past={past} current={current} />
        <RevenueChart monthly={monthly} />
        <MonthlyTable monthly={monthly} store={store} />
      </main>
    </>
  );
}
