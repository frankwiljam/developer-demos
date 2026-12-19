import type { Monthly } from "../lib/analytics.ts";
import { euro } from "../lib/format.ts";
import { months } from "../data/sales.ts";
import { useCompact } from "../hooks/useCompact";
function Chart({ series }: { series: number[][] }) {
  const compact = useCompact();
  const width = compact ? 390 : 980,
    height = compact ? 235 : 220;
  const max = Math.ceil(Math.max(1, ...series.flat()) / 4000) * 4000;
  const x = (i: number) => 52 + (i * (width - 83)) / 5,
    y = (v: number) => height - 36 - (v * (height - 60)) / max;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Monthly revenue in euros by selected location. Values are in the table below."
    >
      <defs>
        <linearGradient id="wash" x2="0" y2="1">
          <stop stopColor="#3767dc" stopOpacity=".17" />
          <stop offset="1" stopColor="#3767dc" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <line
            x1="48"
            x2={width - 14}
            y1={y((i * max) / 4)}
            y2={y((i * max) / 4)}
            stroke="#e5eaf2"
          />
          <text x="0" y={y((i * max) / 4) + 5} fill="#60718c" fontSize="13">
            €{(i * max) / 4000}k
          </text>
        </g>
      ))}
      {series.map((values, k) => {
        const path = values.map((v, i) => (i ? "L" : "M") + x(i) + " " + y(v)).join(" ");
        const color = k ? "#0c9383" : "#3160cd";
        return (
          <g key={k}>
            {!k && <path d={path + " V" + y(0) + " H52 Z"} fill="url(#wash)" />}
            <path
              d={path}
              fill="none"
              stroke={color}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {values.map((v, i) => (
              <g key={i}>
                <circle
                  cx={x(i)}
                  cy={y(v)}
                  r="5"
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                >
                  <title>
                    {months[i + 6 - k * 6]} · {euro(v)}
                  </title>
                </circle>
                {!k && (
                  <text
                    x={x(i)}
                    y={height - 9}
                    textAnchor="middle"
                    fill="#60718c"
                    fontSize="14"
                  >
                    {months[i + 6]}
                  </text>
                )}
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function RevenueChart({ monthly }: { monthly: Monthly }) {
  return (
    <article>
      <div className="row">
        <h2>Revenue by month</h2>
        <small>
          <span className="key" style={{ background: "#3160cd" }} />
          Jul – Dec　
          <span className="key" style={{ background: "#0c9383" }} />
          Jan – Jun
        </small>
      </div>
      <Chart
        series={[monthly.slice(6), monthly.slice(0, 6)].map((half) =>
          half.map((r) => r.revenue),
        )}
      />
    </article>
  );
}
