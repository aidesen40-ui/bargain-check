// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page, and every link to a store is a plain
// <a href> — the site itself loads nothing from the network.

import { percentOff, saved } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const VERDICTS = {
  'new-low': { label: 'New low', title: 'A new low price, or matching the lowest ever recorded' },
  strong: { label: 'Strong price', title: 'A genuinely good price, well below the usual price' },
  routine: { label: 'Routine sale', title: 'A real discount, but a modest one — check the note before buying' },
};

const verdictBadge = (d) => {
  const v = VERDICTS[d.verdict] ?? VERDICTS.routine;
  return `<span class="verdict verdict-${escape(d.verdict)}" title="${escape(v.title)}">${escape(v.label)}</span>`;
};

const option = (value, label, selected) =>
  `<option value="${escape(value)}"${selected === value ? ' selected' : ''}>${escape(label)}</option>`;

export function dealCard(d) {
  return `<li class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <span class="card-store">${escape(d.store)} · ${escape(d.category)}</span>
  <span class="card-price">${usd(d.price)} <s>${usd(d.was)}</s> <b>${percentOff(d)}% off</b></span>
  <span class="card-save">Save ${usd(saved(d))}</span>
  ${verdictBadge(d)}
  <span class="card-checked">Checked ${day(d.checked)}</span>
</li>`;
}

export function rows(deals) {
  if (deals.length === 0) return '<li class="empty">No deal matches those filters. Try clearing one.</li>';
  return deals.map(dealCard).join('');
}

// The list page: search, three filters and a sort, all working in the
// browser with no network. `state` is the current filter state; `lists`
// are the category/store options built from the data.
export function list(deals, state, lists, total = deals.length) {
  const { query, category, store, minOff, sort } = state;
  return `<h1>Black Friday 2026, checked today</h1>
<p class="lede">${total} deals, each with its store, sale price, usual price and check time. Biggest discounts first — and every deal carries an honest verdict, so a routine sale never dresses up as a bargain.</p>
<form class="controls" id="controls">
  <label>Search <input type="search" name="query" value="${escape(query)}" placeholder="AirPods, TV, Dyson…"></label>
  <label>Category <select name="category">${option('', 'All categories', category)}${lists.categories
    .map((c) => option(c, c, category))
    .join('')}</select></label>
  <label>Store <select name="store">${option('', 'All stores', store)}${lists.stores
    .map((s) => option(s, s, store))
    .join('')}</select></label>
  <label>Discount <select name="minOff">${option('0', 'Any discount', String(minOff))}${option(
    '30',
    '30% off or more',
    String(minOff),
  )}${option('40', '40% off or more', String(minOff))}${option('50', '50% off or more', String(minOff))}</select></label>
  <label>Sort <select name="sort">${Object.entries({
    discount: 'Biggest discount first',
    saving: 'Biggest saving ($) first',
    price: 'Lowest price first',
  })
    .map(([k, label]) => option(k, label, sort))
    .join('')}</select></label>
</form>
<p class="count" id="count"></p>
<ul class="deals" id="deals">${rows(deals)}</ul>
<p class="fineprint">Prices were read on Nov 27, 2026 from the source named on each deal. Prices move fast on Black Friday — confirm the price at the store before you pay.</p>`;
}

export function deal(d) {
  const v = VERDICTS[d.verdict] ?? VERDICTS.routine;
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p>${verdictBadge(d)} <span class="verdict-note">${escape(v.label)}: ${escape(v.title.toLowerCase())}.</span></p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price</dt><dd>${usd(d.price)}, usually ${usd(d.was)} — ${percentOff(d)}% off, save ${usd(saved(d))}</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
  <dt>Why this verdict</dt><dd>${escape(d.note)}</dd>
</dl>
<p><a class="buy" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
<p class="fineprint">The link goes to the store’s own search for this product. Price checked Nov 27, 2026 — confirm it at checkout, it can move.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
