import test from "node:test";
import assert from "node:assert/strict";
import { dashboard, totals } from "../src/lib/analytics.ts";
import { sales, allLocations, stores } from "../src/data/sales.ts";
import { toCsv } from "../src/lib/csv.ts";
test("averages use total orders as weights", () => {
  assert.deepEqual(
    totals([
      { revenue: 30, orders: 1 },
      { revenue: 90, orders: 9 },
    ]),
    { orders: 10, revenue: 120, average: 12 },
  );
  assert.equal(totals([]).average, 0);
});
test("combined figures include each location once", () => {
  const all = dashboard(sales, allLocations);
  const locations = stores.map((city) => dashboard(sales, city));
  for (const half of ["past", "current"])
    assert.deepEqual(all[half], totals(locations.map((location) => location[half])));
  assert.equal(all.monthly.length, 12);
  assert.deepEqual(
    all.current,
    totals(
      sales.filter((row) =>
        ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].includes(row.month),
      ),
    ),
  );
});
test("CSV contains the selected store in calendar order", () => {
  const lines = toCsv(dashboard(sales, "Vaasa").monthly).split("\r\n");
  assert.equal(lines.length, 13);
  assert.equal(lines[1], "Jan,97,3686,38.00");
  assert.match(lines.at(-1), /^Dec,/);
});
