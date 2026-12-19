export const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
export const stores = ["Vaasa", "Turku", "Helsinki"];
export const sales = stores.flatMap((city, i) =>
  months.map((month, m) => {
    const orders =
      [89, 115, 98, 137, 156, 132, 195, 173, 149, 189, 211, 239][m] +
      i * 39 +
      (((m + 3) * 17 * (i + 1)) % 43);
    return { city, month, orders, revenue: orders * (38 + ((i * 7 + m * 9) % 21)) };
  }),
);

export type Sale = (typeof sales)[number];
export const allLocations = "All locations";
