// Filtering, sorting and the board's totals. All pure functions over the deals array:
// the page state is just { q, category, store, mindiscount, sort } and these turn it
// into the rows the shopper sees.
export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return deal.was - deal.price;
}

export function filterDeals(all, state) {
  const q = (state.q || "").trim().toLowerCase();
  return all.filter((d) => {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (discountPct(d) < (state.mindiscount || 0)) return false;
    if (q) {
      const hay = `${d.title} ${d.store} ${d.category} ${d.signal}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function sortDeals(rows, sort) {
  const sorted = [...rows];
  if (sort === "saved") sorted.sort((a, b) => dollarsSaved(b) - dollarsSaved(a) || discountPct(b) - discountPct(a));
  else if (sort === "price") sorted.sort((a, b) => a.price - b.price || discountPct(b) - discountPct(a));
  else if (sort === "az") sorted.sort((a, b) => a.title.localeCompare(b.title));
  else sorted.sort((a, b) => discountPct(b) - discountPct(a) || dollarsSaved(b) - dollarsSaved(a));
  return sorted;
}

export function boardStats(all) {
  const totalSaved = all.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const best = Math.max(...all.map(discountPct));
  const newLows = all.filter((d) => d.signal === "new-low").length;
  return { count: all.length, totalSaved, best, newLows };
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: "UTC" });
}
