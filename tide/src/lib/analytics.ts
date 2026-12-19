import { allLocations, months, type Sale } from "../data/sales.ts";
export function totals(rows: readonly Pick<Sale, "orders" | "revenue">[]) {
  const revenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  const orders = rows.reduce((sum, row) => sum + row.orders, 0);
  return { revenue, orders, average: orders ? revenue / orders : 0 };
}
export type Summary = ReturnType<typeof totals>;
export function dashboard(sales: readonly Sale[], store: string) {
  const rows = sales.filter((row) => store === allLocations || row.city === store);
  const monthly = months.map((month) => ({
    month,
    ...totals(rows.filter((row) => row.month === month)),
  }));
  return {
    monthly,
    past: totals(monthly.slice(0, 6)),
    current: totals(monthly.slice(6)),
  };
}
export type Monthly = ReturnType<typeof dashboard>["monthly"];
