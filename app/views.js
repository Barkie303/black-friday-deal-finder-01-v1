// Rendering: the deal list and one deal's page. Everything is escaped before it reaches
// the page, and the signal wording is fixed copy — no deal can inject markup.
import { deals } from "./data.js";
import { discountPct, money, checkedLabel } from "./filters.js";

const SIGNAL_LABEL = { "new-low": "New low", strong: "Strong deal", routine: "Routine sale" };

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function card(d) {
  const pct = discountPct(d);
  return `<li class="deal">
    <div class="chips"><span class="chip store">${esc(d.store)}</span><span class="chip">${esc(d.category)}</span></div>
    <h2><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h2>
    <div class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${pct}% off</span></div>
    <p class="signal ${esc(d.signal)}">${SIGNAL_LABEL[d.signal]} — save ${money(d.was - d.price)}</p>
    <p class="meta">Checked ${esc(checkedLabel(d.checked))} · ${esc(d.source)}</p>
    <div class="actions">
      <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
      <a class="details" href="#/deal/${esc(d.id)}">Details</a>
    </div>
  </li>`;
}

export function rows(shown) {
  if (shown.length === 0) {
    return `<div class="empty"><h2>No deals match that search</h2><p>Try a different word, or clear a filter — every deal on the board is listed above.</p></div>`;
  }
  return `<ul class="deals">${shown.map(card).join("")}</ul>`;
}

export function list(shown) {
  return rows(shown);
}

export function deal(d) {
  const pct = discountPct(d);
  return `<article class="detail">
    <a class="back" href="#/">&larr; All deals</a>
    <div class="chips"><span class="chip store">${esc(d.store)}</span><span class="chip">${esc(d.category)}</span></div>
    <h1>${esc(d.title)}</h1>
    <div class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">${pct}% off</span></div>
    <p class="signal ${esc(d.signal)}">${SIGNAL_LABEL[d.signal]} — you save ${money(d.was - d.price)}</p>
    <p class="evidence">${esc(d.evidence)}</p>
    <dl>
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Sale price</dt><dd>${money(d.price)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Discount</dt><dd>${pct}% off (${money(d.was - d.price)} saved)</dd>
      <dt>Price checked</dt><dd>${esc(checkedLabel(d.checked))}</dd>
      <dt>Checked in</dt><dd>${esc(d.source)}</dd>
    </dl>
    <div class="actions">
      <a class="btn" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
      <a class="details" href="#/">Back to all deals</a>
    </div>
  </article>`;
}

export function missing() {
  return `<div class="empty"><h2>That deal is not on the board</h2><p><a href="#/">Back to all deals</a></p></div>`;
}

export { deals };
