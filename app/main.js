// Bargain Beacon: hash routes, controls, and the board's totals. The deals live in
// data.js, so the site needs no network to show them; each deal links out to its store.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its evidence
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.
import { deals, stores, categories } from "./data.js";
import { deal, list, missing } from "./views.js";
import { boardStats, filterDeals, money, sortDeals } from "./filters.js";

const app = document.getElementById("app");
const stats = document.getElementById("stats");
const q = document.getElementById("q");
const category = document.getElementById("category");
const store = document.getElementById("store");
const mindiscount = document.getElementById("mindiscount");
const sort = document.getElementById("sort");

for (const c of categories) category.add(new Option(c, c));
for (const s of stores) store.add(new Option(s, s));

const totals = boardStats(deals);
stats.innerHTML =
  `<b>${totals.count} deals</b> across ${stores.length} stores · ` +
  `<b>${money(totals.totalSaved)}</b> total savings · ` +
  `<b>${totals.newLows} all-time lows</b> · best cut ${totals.best}% off`;

function state() {
  return {
    q: q.value,
    category: category.value,
    store: store.value,
    mindiscount: Number(mindiscount.value),
    sort: sort.value,
  };
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Beacon`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = "Bargain Beacon — Black Friday deals, checked live";
    const shown = sortDeals(filterDeals(deals, state()), sort.value);
    stats.textContent = `${shown.length} of ${deals.length} deals · ${money(totals.totalSaved)} total savings · ${totals.newLows} all-time lows`;
    app.innerHTML = list(shown);
  }
  window.__shotReady = true;
}

for (const el of [q, category, store, mindiscount, sort]) {
  el.addEventListener("input", render);
}
window.addEventListener("hashchange", render);
render();
