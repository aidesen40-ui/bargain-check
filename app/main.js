// Routing and controls: hash routes for the list and each deal, and the
// search / filter / sort controls on the list page. The deals are in
// data.js, so the site needs no network to run; each deal links out to
// its store.
//
//   #/            the list, with search and filters
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { applyFilters, applySort, categories, stores } from './filters.js';
import { deal, list, missing, rows } from './views.js';

const app = document.getElementById('app');
const lists = { categories: categories(deals), stores: stores(deals) };
const state = { query: '', category: '', store: '', minOff: '0', sort: 'discount' };

// A filtered view is shareable: ?category=TV, ?store=Amazon, ?q=dyson,
// ?minOff=50 and ?sort=price all seed the controls on first load.
for (const [key, param] of [['query', 'q'], ['category', 'category'], ['store', 'store'], ['minOff', 'minOff'], ['sort', 'sort']]) {
  const value = new URLSearchParams(location.search).get(param);
  if (value !== null) state[key] = value;
}

function visible() {
  const filtered = applyFilters(deals, { ...state, minOff: Number(state.minOff) });
  return applySort(filtered, state.sort);
}

function paintList() {
  const shown = visible();
  const listEl = document.getElementById('deals');
  const countEl = document.getElementById('count');
  if (listEl) listEl.innerHTML = rows(shown);
  if (countEl) {
    countEl.textContent =
      shown.length === deals.length
        ? `Showing all ${deals.length} deals.`
        : `Showing ${shown.length} of ${deals.length} deals.`;
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Bargain Check`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Bargain Check: Black Friday 2026';
    app.innerHTML = list(visible(), state, lists, deals.length);
    const form = document.getElementById('controls');
    form.addEventListener('input', (event) => {
      state[event.target.name] = event.target.value;
      paintList();
    });
    form.addEventListener('change', (event) => {
      state[event.target.name] = event.target.value;
      paintList();
    });
    form.addEventListener('submit', (event) => event.preventDefault());
    paintList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
